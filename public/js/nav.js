/* Nav solid on scroll ──────────────────────────────────────── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('solid',scrollY>40),{passive:true});

/* Burger ───────────────────────────────────────────────────── */
const brgr=document.getElementById('brgr'), nm=document.getElementById('nm');
brgr.addEventListener('click',()=>nm.classList.toggle('open'));
nm.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nm.classList.remove('open')));

/* Active nav link ──────────────────────────────────────────── */
const sio=new IntersectionObserver(es=>es.forEach(e=>{
  if(e.isIntersecting){
    nm.querySelectorAll('a').forEach(a=>a.classList.remove('on'));
    const m=nm.querySelector(`a[href="#${e.target.id}"]`);
    if(m)m.classList.add('on');
  }
}),{rootMargin:'-30% 0px -65% 0px'});
document.querySelectorAll('section[id]').forEach(s=>sio.observe(s));
