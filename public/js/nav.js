/* Elemente ─────────────────────────────────────────────────── */
const nav=document.getElementById('nav');
const brgr=document.getElementById('brgr'), nm=document.getElementById('nm');

/* Nav solid on scroll ──────────────────────────────────────── */
let ticking=false;
window.addEventListener('scroll',()=>{
  if(!ticking){
    requestAnimationFrame(()=>{
      const solid=scrollY>40;
      nav.classList.toggle('solid',solid);
      nm.style.background=solid?'#0a0305':'';
      ticking=false;
    });
    ticking=true;
  }
},{passive:true});

/* Burger ───────────────────────────────────────────────────── */
function toggleMenu(){
  const open=nm.classList.toggle('open');
  brgr.classList.toggle('active',open);
  document.body.style.overflow=open?'hidden':'';
}
function closeMenu(){
  nm.classList.remove('open');
  brgr.classList.remove('active');
  document.body.style.overflow='';
}

brgr.addEventListener('click',toggleMenu);
nm.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

/* Active nav link ──────────────────────────────────────────── */
const sio=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){
    nm.querySelectorAll('a').forEach(a=>a.classList.remove('on'));
    const m=nm.querySelector(`a[href="#${e.target.id}"]`);
    if(m)m.classList.add('on');
  }
}),{rootMargin:'-30% 0px -65% 0px'});
document.querySelectorAll('section[id]').forEach(s=>sio.observe(s));
