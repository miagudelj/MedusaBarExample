/* Bei Seitenlade nach oben scrollen ───────────────────────── */
if(history.scrollRestoration)history.scrollRestoration='manual';
window.scrollTo(0,0);

/* Loader ausblenden wenn Seite komplett geladen ───────────── */
const loader=document.getElementById('loader');
function hideLoader(){
  document.documentElement.classList.remove('loading');
  if(loader){loader.classList.add('hide');setTimeout(()=>loader.remove(),500);}
}
if(document.readyState==='complete')hideLoader();
else window.addEventListener('load',hideLoader);

/* Scroll reveal ────────────────────────────────────────────── */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

/* Mobile hover via scroll ─────────────────────────────────── */
if('ontouchstart' in window){
  let activeDC=null,activeEV=null;
  const mobIO=new IntersectionObserver(es=>{
    es.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target;
      if(el.classList.contains('dc')){
        if(activeDC&&activeDC!==el)activeDC.classList.remove('active');
        el.classList.add('active');activeDC=el;
      } else {
        if(activeEV&&activeEV!==el)activeEV.classList.remove('active');
        el.classList.add('active');activeEV=el;
      }
    });
  },{rootMargin:'-45% 0px -45% 0px'});
  document.querySelectorAll('.ev-item,.dc').forEach(el=>mobIO.observe(el));
}

/* Lazy fade-in ────────────────────────────────────────────── */
document.querySelectorAll('.lazy-img').forEach(img=>{
  if(img.complete){img.classList.add('loaded');}
  else{img.addEventListener('load',()=>img.classList.add('loaded'),{once:true});}
});
