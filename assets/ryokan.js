(() => {
 const T=window.Trip, base={id:'ry',num:'宿',name:'토게츠테이 료칸',short:'토게츠테이',kind:'hotel',lat:35.0110258,lng:135.6774162,info:'1/15~16 예약 확정 · 도게츠교 바로 옆'};
 const list=[base,{id:'bridge',num:1,name:'도게츠교',short:'도게츠교',kind:'sight',lat:35.01278,lng:135.67776,info:'료칸에서 0.2km · 도보 약 2분 · 무료'},{id:'ten',num:2,name:'덴류지',short:'덴류지',kind:'sight',lat:35.01617,lng:135.67462,info:'료칸에서 0.9km · 도보 약 11분 · 정원 08:30~17:00'},{id:'bamboo',num:3,name:'아라시야마 대나무숲',short:'대나무숲',kind:'sight',lat:35.01701,lng:135.67169,info:'료칸에서 1.2km · 도보 약 16분 · 무료'}];
 let map;
 function select(id,scroll=false){const s=list.find(x=>x.id===id);if(!s)return;
   document.getElementById('sightSelected').innerHTML='<div><strong>'+T.esc(s.name)+'</strong><p class="muted">'+T.esc(s.info)+'</p></div><div class="btnrow"><a class="btn" href="'+T.google(s.lat,s.lng)+'" target="_blank" rel="noopener">Google 지도에서 보기</a>'+(id!=='ry'?'<a class="btn primary" href="'+T.directions(base.lat+','+base.lng,s.lat+','+s.lng)+'" target="_blank" rel="noopener">료칸에서 길찾기</a>':'')+'</div>';
   document.getElementById('kyotoEmbed').src=T.embed(s.lat,s.lng);if(map)map.select(id,true);if(scroll)document.getElementById('kyotoMap').scrollIntoView({behavior:'smooth',block:'start'});
 }
 map=T.mapInit('kyotoMap',list,{defaultId:'ry',onSelect:id=>select(id,false),zoom:16});
 document.getElementById('resetKyotoMap').onclick=()=>map?.fit();
 document.addEventListener('click',e=>{const b=e.target.closest('[data-sight]');if(b)select(b.dataset.sight,true)});
 select('ry');
})();
