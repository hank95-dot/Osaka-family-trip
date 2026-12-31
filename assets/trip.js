(() => {
 'use strict';
 const RATE=8.17095;
 let currency='JPY';
 try {if(localStorage.getItem('osaka-currency')==='KRW')currency='KRW'}catch(e){}
 const num=n=>Math.round(n).toLocaleString('ko-KR');
 function format(amount,to){return to==='JPY'?'¥'+num(amount):'₩'+num(amount*RATE)}
 function money(a,b=null){return '<button class="money" type="button" data-yen="'+a+'"'+(b!==null?' data-yen-max="'+b+'"':'')+' aria-label="엔화 원화 전환">'+format(a,currency)+(b!==null?'~'+format(b,currency):'')+'</button>'}
 function apply(){
  document.querySelectorAll('[data-yen]').forEach(el=>{
   const a=Number(el.dataset.yen),b=el.dataset.yenMax;
   el.textContent=format(a,currency)+(b!==undefined?'~'+format(Number(b),currency):'');
   el.title=(currency==='JPY'?'원화로 보기':'엔화로 보기')+' · 1/1 기준 100엔≈817.10원';
   el.setAttribute('aria-label',el.textContent+' · '+(currency==='JPY'?'원화로 전환':'엔화로 전환'));
  });
  document.querySelectorAll('[data-currency]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.currency===currency)));
 }
 function setCurrency(c){currency=c;try{localStorage.setItem('osaka-currency',currency)}catch(e){}apply();document.dispatchEvent(new CustomEvent('trip:currency',{detail:{currency}}))}
 document.addEventListener('click',e=>{let a=e.target.closest('[data-currency]'),m=e.target.closest('.money');if(a)setCurrency(a.dataset.currency);else if(m)setCurrency(currency==='JPY'?'KRW':'JPY')});
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const google=(lat,lng)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(lat+','+lng);
 const embed=(lat,lng)=>'https://maps.google.com/maps?q='+lat.toFixed(6)+','+lng.toFixed(6)+'&z=16&output=embed';
 const directions=(origin,destination,mode='walking')=>'https://www.google.com/maps/dir/?api=1&origin='+encodeURIComponent(origin)+'&destination='+encodeURIComponent(destination)+'&travelmode='+mode;
 function mapInit(id,points,{onSelect,defaultId,zoom=15}={}){
  const target=document.getElementById(id);
  if(!target)return null;
  if(!window.L){target.innerHTML='<div style="padding:22px">지도를 불러오지 못했습니다. 아래 Google 지도 또는 길찾기를 열어주세요.</div>';return null}
  const map=L.map(target,{scrollWheelZoom:false,zoomControl:true});
  const tile=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> 기여자'}).addTo(map);
  tile.on('tileerror',()=>{const fallback=document.getElementById(id+'Status');if(fallback)fallback.textContent='일부 지도가 로딩되지 않으면 아래 Google 지도로 확인해 주세요.'});
  const markers={};const selectable=points.filter(p=>p.kind!=='station'&&p.kind!=='landmark');
  function icon(p,sel=false){const kind=p.kind||'hotel',label=esc(p.num||p.symbol||'●');return L.divIcon({className:'',html:'<div class="map-marker '+esc(kind)+' '+(sel?'selected':'')+'">'+label+'</div>',iconSize:[34,34],iconAnchor:[17,17],popupAnchor:[0,-16]})}
  for(const p of points){const m=L.marker([p.lat,p.lng],{icon:icon(p,p.id===defaultId),title:p.name,keyboard:true,riseOnHover:true,zIndexOffset:p.kind==='station'?300:0}).addTo(map);markers[p.id]={m,p};
    m.bindTooltip(esc(p.short||p.name),{direction:'top',offset:[0,-17],opacity:.94});
    m.bindPopup('<div class="map-popup"><b>'+esc(p.name)+'</b><br><a href="'+google(p.lat,p.lng)+'" target="_blank" rel="noopener">Google 지도</a></div>');
    if(selectable.includes(p))m.on('click',()=>onSelect?.(p.id,false));
  }
  function fit(){map.fitBounds(points.map(p=>[p.lat,p.lng]),{padding:[26,26],maxZoom:zoom+1})}
  function select(id,pan=true){Object.values(markers).forEach(({m,p})=>m.setIcon(icon(p,p.id===id)));const o=markers[id];if(o){o.m.setZIndexOffset(500);if(pan)map.panTo([o.p.lat,o.p.lng]);o.m.openPopup()}}
  fit();setTimeout(()=>map.invalidateSize(),200);
  return {map,fit,select};
 }
 document.addEventListener('click',e=>{const img=e.target.closest('img.clickable');if(!img)return;let d=document.querySelector('.lightbox');if(!d){d=document.createElement('dialog');d.className='lightbox';d.innerHTML='<button type="button" aria-label="닫기">닫기 ×</button><img alt=""><p></p>';document.body.append(d);d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()})}d.querySelector('img').src=img.currentSrc||img.src;d.querySelector('img').alt=img.alt;d.querySelector('p').textContent=img.alt;d.showModal()});
 window.Trip={RATE,money,apply,format,esc,google,embed,directions,mapInit,getCurrency:()=>currency};
 apply();
})();
