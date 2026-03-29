/* Reservation form ─────────────────────────────────────────── */
document.getElementById('resForm').addEventListener('submit',e=>{
  e.preventDefault();
  const b=document.getElementById('resBtn');
  b.textContent='✓ Gesendet!';b.style.background='#6b4d10';b.style.borderColor='#c9a84c';b.disabled=true;
  setTimeout(()=>{b.textContent='Anfrage senden';b.style.background='';b.style.borderColor='';b.disabled=false;},4000);
});

/* Menu modal ──────────────────────────────────────────────── */
const modal=document.getElementById('menuModal');
function openModal(){modal.classList.add('open');document.body.style.overflow='hidden';}
function closeModal(){modal.classList.remove('open');document.body.style.overflow='';}
document.getElementById('openMenu').addEventListener('click',openModal);
document.getElementById('closeMenu').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal();});

/* Lightbox ────────────────────────────────────────────────── */
const lb=document.getElementById('lb'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
let lbList=[], lbIdx=0;

function lbShow(list,i){
  lbList=list;if(!lbList.length)return;
  lbIdx=((i%lbList.length)+lbList.length)%lbList.length;
  lbImg.src=lbList[lbIdx].src;lbCap.textContent=lbList[lbIdx].alt;
  lb.classList.add('open');document.body.style.overflow='hidden';
}
function lbStep(d){lbShow(lbList,lbIdx+d);}
function lbHide(){lb.classList.remove('open');document.body.style.overflow=galOv.classList.contains('open')?'hidden':'';}

/* Galerie-Bilder aus Hauptseite sammeln */
const gcItems=[...document.querySelectorAll('.gc')];
const mainImages=gcItems.map(g=>{
  const img=g.querySelector('img');const lbl=g.querySelector('.gc-lbl');
  return img?{src:img.src,alt:lbl?lbl.textContent:img.alt}:null;
}).filter(Boolean);
gcItems.forEach((g,i)=>g.addEventListener('click',()=>lbShow(mainImages,i)));

document.getElementById('lbClose').addEventListener('click',lbHide);
document.getElementById('lbPrev').addEventListener('click',()=>lbStep(-1));
document.getElementById('lbNext').addEventListener('click',()=>lbStep(1));
lb.addEventListener('click',e=>{if(e.target===lb)lbHide();});

/* Galerie Overlay ─────────────────────────────────────────── */
const galOv=document.getElementById('galOv');
const galOvGrid=document.getElementById('galOvGrid');
const allImages=[
  {src:'gallery/01.jpg',alt:'Medusa Bar'},
  {src:'gallery/02.jpg',alt:'Interior'},
  {src:'gallery/03.jpg',alt:'Cocktails'},
  {src:'gallery/04.jpg',alt:'Lounge'},
  {src:'gallery/05.jpg',alt:'Bar Atmosphäre'},
  {src:'gallery/06.jpg',alt:'Drinks'},
  {src:'gallery/07.jpg',alt:'Abendstimmung'},
  {src:'gallery/08.jpg',alt:'Fumoir'},
  {src:'gallery/09.jpg',alt:'Lounge'},
  {src:'gallery/10.jpg',alt:'Nachtleben'},
  {src:'gallery/11.jpg',alt:'Events'},
  {src:'gallery/12.jpg',alt:'Bar Interior'},
  {src:'gallery/13.jpg',alt:'Cocktailkunst'},
  {src:'gallery/14.jpg',alt:'Abend'},
  {src:'gallery/15.jpg',alt:'Medusa Vibes'},
  {src:'gallery/16.jpg',alt:'Bar Bereich'},
  {src:'gallery/17.jpg',alt:'Stimmung'},
  {src:'gallery/18.jpg',alt:'Ambiente'},
  {src:'gallery/19.jpg',alt:'Gäste'},
  {src:'gallery/20.jpg',alt:'Nightlife'},
];

/* Grid einmal aufbauen */
allImages.forEach((img,i)=>{
  const el=document.createElement('div');
  el.className='gal-ov-item';
  el.innerHTML=`<img src="${img.src}" alt="${img.alt}" loading="lazy" class="lazy-img"/><div class="gal-ov-lbl">${img.alt}</div>`;
  el.addEventListener('click',()=>lbShow(allImages,i));
  galOvGrid.appendChild(el);
});

function galOvOpen(){galOv.classList.add('open');document.body.style.overflow='hidden';}
function galOvClose(){galOv.classList.remove('open');document.body.style.overflow='';}
document.getElementById('openGallery').addEventListener('click',galOvOpen);
document.getElementById('galOvClose').addEventListener('click',galOvClose);

/* Keyboard ────────────────────────────────────────────────── */
document.addEventListener('keydown',e=>{
  if(lb.classList.contains('open')){
    if(e.key==='Escape')lbHide();
    if(e.key==='ArrowLeft')lbStep(-1);
    if(e.key==='ArrowRight')lbStep(1);
  } else if(galOv.classList.contains('open')){
    if(e.key==='Escape')galOvClose();
  } else {
    if(e.key==='Escape')closeModal();
  }
});
