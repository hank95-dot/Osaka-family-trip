(() => {
 'use strict';
 const T=window.Trip, data=window.HOTEL_DATA;
 const esc=T.esc,money=T.money;
 const price=d=>d.base===null?'해당 조건 재고 확인 필요':money(d.base);
 const yenText=text=>esc(text).replace(/¥([\d,]+)/g,(_,n)=>money(Number(n.replace(/,/g,''))));
 const pic=d=>'<img src="'+esc(d.image)+'" alt="'+esc(d.name+' '+d.imageCaption)+'" loading="lazy" decoding="async" class="clickable" referrerpolicy="no-referrer">';
 const src=d=>'<a href="'+esc(d.imageSource)+'" class="source-link" target="_blank" rel="noopener">'+esc(d.imageCaption)+' · 사진 출처</a>';
 const shop=d=>d.agodaDate?'<a class="btn agoda" href="'+esc(d.agodaDate)+'" target="_blank" rel="noopener">아고다에서 보기</a>':'<a class="btn primary" href="'+esc(d.official)+'" target="_blank" rel="noopener">공식 예약</a>';
 let selected='fareast', filter='all', sort='rank', map=null;
 const nankai={id:'nankai',name:'난카이 난바역 (공항급행)',short:'난카이 난바역',lat:34.6638639,lng:135.5008083,kind:'station',symbol:'南海'};
 const stations=[nankai,{id:'shinsaibashi',name:'신사이바시역',short:'신사이바시역',lat:34.67505166,lng:135.50037254,kind:'station',symbol:'M19'},{id:'glico',name:'도톤보리 글리코 간판',short:'글리코상',lat:34.66893882,lng:135.5010843,kind:'landmark',symbol:'観光'},{id:'kuromon',name:'구로몬 시장',short:'구로몬시장',lat:34.665719,lng:135.506994,kind:'landmark',symbol:'市場'}];
 const stateClass=d=>d.state==='ok'?'':'warn';
 function top(){
  document.getElementById('topHotels').innerHTML=['fareast','richmond','henn'].map((id,i)=>{
   const d=data.find(x=>x.id===id);const labels=['가격 우선','객실·주변 환경','조식 포함 · 심야 확인'];
   return '<article class="card feature-card"><div class="photo">'+pic(d)+'<span class="tag '+(i===2?'warn':'')+'">'+labels[i]+'</span></div><div class="pad"><h3>'+esc(d.name)+'</h3><div class="price">'+price(d)+'</div><p class="small">4인·2박 기본가'+(d.discount?' · 할인 시 '+money(d.discount):'')+'</p><p>'+yenText(d.room)+'</p><p class="muted">'+yenText(d.detail)+'</p>'+src(d)+'<div class="btnrow"><button type="button" class="btn outline" data-hotel-focus="'+id+'">지도·상세 보기</button>'+shop(d)+'</div></div></article>';
  }).join('');
 }
 function filtered(){let a=data.filter(d=>filter==='all'||d.area===filter||(filter==='good'&&d.state==='ok'));return a.sort((a,b)=>sort==='price'?(a.base??Infinity)-(b.base??Infinity):sort==='distance'?parseFloat(a.walkingKm)-parseFloat(b.walkingKm):a.rank-b.rank)}
 function cards(){
  document.getElementById('hotelCards').innerHTML=filtered().map(d=>'<article class="card hotel-card '+(d.id===selected?'selected':'')+'" id="hotel-'+d.id+'"><div class="image-wrap">'+pic(d)+'<span class="pin '+(d.area==='신사이바시'?'shin':'')+'">'+d.num+'</span></div><div class="pad"><div class="hotel-top"><h3>'+esc(d.name)+'</h3><span class="tag '+stateClass(d)+'">'+esc(d.area)+'</span></div><div><span class="tag '+stateClass(d)+'">'+esc(d.stateText)+'</span></div><div><div class="price">'+price(d)+'</div><p class="price-note">'+esc(d.priceSource)+' · 4인 2박 '+(d.base!==null?'기본가':'')+(d.discount?' · 조건부 할인 시 '+money(d.discount):'')+'</p></div><div class="meta-lines"><div><strong>객실</strong><br>'+yenText(d.room)+'</div><div><strong>도보</strong><br>난카이 난바역 '+d.walkingKm+' / 약 '+d.walkingTime+' · '+esc(d.dist)+'</div><div><strong>체크인</strong><br>'+esc(d.check)+'</div><div><strong>주변 환경</strong><br>'+esc(d.safety)+'</div><div><strong>청결</strong><br>'+esc(d.bugs)+'</div></div>'+src(d)+'<div class="btnrow"><button class="btn outline" type="button" data-hotel-focus="'+d.id+'">상세 지도</button>'+shop(d)+'</div><a class="source-link" href="'+esc(d.book)+'" target="_blank" rel="noopener">조회 요금 출처 ('+esc(d.priceSource)+')</a>'+(d.id==='monday'?'<p class="small">이 호텔의 정확한 아고다 등록 페이지는 확인하지 못해 공식몰을 연결했습니다.</p>':'')+'</div></article>').join('');
  T.apply();
 }
 function detail(){
  const d=data.find(x=>x.id===selected);
  const origin=nankai.lat+','+nankai.lng,dest=d.lat+','+d.lng;
  document.getElementById('hotelDetail').innerHTML='<div class="detail-media"><img src="'+esc(d.image)+'" alt="'+esc(d.name+' '+d.imageCaption)+'" class="gallery-main clickable" referrerpolicy="no-referrer"></div><div class="detail-copy"><span class="tag '+stateClass(d)+'">'+esc(d.stateText)+'</span><h3 style="margin-top:8px">'+d.num+'. '+esc(d.name)+'</h3><p class="muted">'+esc(d.dist)+'</p><div class="price">'+price(d)+'</div><p class="small">4인 2박 기본가 · '+esc(d.priceSource)+(d.discount?' · 할인 시 '+money(d.discount):'')+'</p><p><b>객실:</b> '+yenText(d.room)+'</p><p><b>도보:</b> 난카이 난바역 '+d.walkingKm+' / 약 '+d.walkingTime+'</p><p><b>체크인:</b> '+esc(d.check)+'</p><p><b>특징:</b> '+yenText(d.detail)+'</p>'+src(d)+'<div class="btnrow"><a class="btn" href="'+T.google(d.lat,d.lng)+'" target="_blank" rel="noopener">Google 지도</a><a class="btn" href="'+T.directions(origin,dest)+'" target="_blank" rel="noopener">난바역에서 길찾기</a>'+shop(d)+'</div></div>';
  const f=document.getElementById('hotelEmbed');f.src=T.embed(d.lat,d.lng);
  T.apply();
 }
 function select(id,scroll=false){
   selected=id;detail();document.querySelectorAll('.hotel-card').forEach(c=>c.classList.toggle('selected',c.id==='hotel-'+id));if(map)map.select(id,true);if(scroll)document.getElementById('location').scrollIntoView({behavior:'smooth',block:'start'});
 }
 top();cards();detail();
 map=T.mapInit('osakaMap',[...data,...stations],{defaultId:selected,onSelect:(id)=>select(id,false),zoom:15});
 document.getElementById('resetMap').onclick=()=>map?.fit();
 document.addEventListener('click',e=>{const focus=e.target.closest('[data-hotel-focus]');if(focus)select(focus.dataset.hotelFocus,true);const chip=e.target.closest('[data-filter]');if(chip){filter=chip.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===chip)));cards()}});
 document.getElementById('hotelSort').addEventListener('change',e=>{sort=e.target.value;cards()});
 T.apply();
})();
