(()=>{
 if(!['holyshyte.com','www.holyshyte.com'].includes(location.hostname)||navigator.doNotTrack==='1'||navigator.globalPrivacyControl)return;
 const path=location.pathname==='/index.html'?'/':location.pathname;
 const send=(name)=>{
  try{
   const result=window.umami?.track(p=>{
    const out={website:p.website,hostname:location.hostname,url:path,title:document.title,language:p.language,screen:p.screen,referrer:''};
    if(document.referrer){const r=new URL(document.referrer);if(/^https?:$/.test(r.protocol))out.referrer=r.origin+'/'}
    if(name)out.name=name;
    return out;
   });
   result?.catch?.(()=>{});
  }catch{}
 };
 const tag=document.createElement('script');
 tag.dataset.websiteId='79aea4a5-8585-4a78-834f-8ee324030a57';
 tag.dataset.autoTrack='false';
 tag.referrerPolicy='no-referrer';
 tag.src='https://cloud.umami.is/script.js';
 tag.onload=()=>{
  send();
  const once=new Set();
  function track(action,piece){
   const label=piece?action+' '+piece.id:action;
   if(!once.has(label)){once.add(label);send(label)}
  }
  const pieces=document.querySelectorAll('.piece');
  const frames=window.IntersectionObserver && new IntersectionObserver(entries=>entries.forEach(e=>{
   if(e.isIntersecting){const el=e.target;if(el.closest('.piece'))track('View',el.closest('.piece'));frames.unobserve(el)}
  }),{threshold:0.5});
  for(const piece of pieces){
   if(piece.matches('details')){
    const view=()=>{if(piece.open)track('Open',piece)};
    piece.addEventListener('toggle',view);view();
   }else frames?.observe(piece.querySelector('h2'));
   piece.querySelectorAll('.response details').forEach((d,i)=>d.addEventListener('toggle',()=>{if(d.open)track(['Hint','Analysis','Verdict'][i],piece)}));
   piece.querySelector('.share')?.addEventListener('click',()=>track('Share click',piece));
   piece.querySelector('video')?.addEventListener('playing',()=>track('Play',piece));
   piece.querySelector('.play')?.addEventListener('click',()=>track('Video link',piece));
   piece.querySelectorAll('.control button').forEach(b=>b.addEventListener('click',()=>track('Interact',piece)));
  }
  document.querySelectorAll('article#bus-stop details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)track('Wisdom analysis',d.closest('article'))}));
  document.addEventListener('hs-sent',e=>send(e.target.closest('.piece')?'Reply '+e.target.closest('.piece').id:e.target.closest('article#bus-stop')?'Wisdom reply bus-stop':'Tip sent'));
 };
 document.head.appendChild(tag);
})();
