/* Telefon: nur Zahlen, automatische Gliederung ────────────── */
const rTel=document.getElementById('rTel');
const rCC=document.getElementById('rCC');
function formatPhone(){
  let d=rTel.value.replace(/\D/g,'');
  const cc=rCC.value;
  if(cc==='+41'||cc==='+43'){
    // XX XXX XX XX
    d=d.replace(/^(\d{2})(\d{0,3})(\d{0,2})(\d{0,2}).*/,'$1 $2 $3 $4');
  } else if(cc==='+49'){
    // XXX XXXXXXXX
    d=d.replace(/^(\d{3})(\d{0,8}).*/,'$1 $2');
  } else {
    // XXX XXX XXXX
    d=d.replace(/^(\d{3})(\d{0,3})(\d{0,4}).*/,'$1 $2 $3');
  }
  rTel.value=d.trim();
}
rTel.addEventListener('input',formatPhone);
rTel.addEventListener('keydown',e=>{
  if(!/[\d\s]/.test(e.key)&&!['Backspace','Delete','Tab','ArrowLeft','ArrowRight'].includes(e.key)&&!e.ctrlKey&&!e.metaKey)e.preventDefault();
});

/* Datum-Feld: min = heute ──────────────────────────────────── */
const rD=document.getElementById('rD');
rD.min=new Date().toISOString().split('T')[0];

/* Reservation form ─────────────────────────────────────────── */
const errColor='#c94c4c';
function markErr(el){el.style.borderColor=errColor;return false;}
function clearErr(el){el.style.borderColor='';}

document.getElementById('resForm').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target, b=document.getElementById('resBtn');
  const fields={
    vn:document.getElementById('rVN'),
    nn:document.getElementById('rNN'),
    email:document.getElementById('rE'),
    tel:document.getElementById('rTel'),
    g:document.getElementById('rG'),
    d:document.getElementById('rD'),
    t:document.getElementById('rT'),
    m:document.getElementById('rM')
  };
  let ok=true, first=null;

  /* Alle Felder zurücksetzen */
  Object.values(fields).forEach(clearErr);

  /* Pflichtfelder prüfen */
  Object.entries(fields).forEach(([k,el])=>{
    if(!el.value.trim()){ok=markErr(el);if(!first)first=el;}
  });

  /* E-Mail Format */
  if(fields.email.value&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(fields.email.value)){
    ok=markErr(fields.email);if(!first)first=fields.email;
  }

  /* Telefon min. 7 Ziffern */
  if(fields.tel.value&&fields.tel.value.replace(/\D/g,'').length<7){
    ok=markErr(fields.tel);if(!first)first=fields.tel;
  }

  /* Datum nicht in Vergangenheit */
  if(fields.d.value&&fields.d.value<new Date().toISOString().split('T')[0]){
    ok=markErr(fields.d);if(!first)first=fields.d;
  }

  if(!ok){first.focus();return;}

  b.textContent='✓ Gesendet!';b.style.background='#6b4d10';b.style.borderColor='#c9a84c';b.disabled=true;
  f.reset();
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

/* Galerie-Bilder aus Hauptseite sammeln — WebP für Lightbox */
const gcItems=[...document.querySelectorAll('.gc')];
const mainImages=gcItems.map(g=>{
  const source=g.querySelector('source[type="image/webp"]');
  const img=g.querySelector('img');const lbl=g.querySelector('.gc-lbl');
  return img?{src:source?source.srcset:img.src,alt:lbl?lbl.textContent:img.alt}:null;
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
  {src:'gallery/webp/01.webp',thumb:'gallery/thumb/01.webp',alt:'Medusa Bar'},
  {src:'gallery/webp/02.webp',thumb:'gallery/thumb/02.webp',alt:'Interior'},
  {src:'gallery/webp/03.webp',thumb:'gallery/thumb/03.webp',alt:'Cocktails'},
  {src:'gallery/webp/04.webp',thumb:'gallery/thumb/04.webp',alt:'Lounge'},
  {src:'gallery/webp/05.webp',thumb:'gallery/thumb/05.webp',alt:'Bar Atmosphäre'},
  {src:'gallery/webp/06.webp',thumb:'gallery/thumb/06.webp',alt:'Drinks'},
  {src:'gallery/webp/07.webp',thumb:'gallery/thumb/07.webp',alt:'Abendstimmung'},
  {src:'gallery/webp/08.webp',thumb:'gallery/thumb/08.webp',alt:'Fumoir'},
  {src:'gallery/webp/09.webp',thumb:'gallery/thumb/09.webp',alt:'Lounge'},
  {src:'gallery/webp/10.webp',thumb:'gallery/thumb/10.webp',alt:'Nachtleben'},
  {src:'gallery/webp/11.webp',thumb:'gallery/thumb/11.webp',alt:'Events'},
  {src:'gallery/webp/12.webp',thumb:'gallery/thumb/12.webp',alt:'Bar Interior'},
  {src:'gallery/webp/13.webp',thumb:'gallery/thumb/13.webp',alt:'Cocktailkunst'},
  {src:'gallery/webp/14.webp',thumb:'gallery/thumb/14.webp',alt:'Abend'},
  {src:'gallery/webp/15.webp',thumb:'gallery/thumb/15.webp',alt:'Medusa Vibes'},
  {src:'gallery/webp/16.webp',thumb:'gallery/thumb/16.webp',alt:'Bar Bereich'},
  {src:'gallery/webp/17.webp',thumb:'gallery/thumb/17.webp',alt:'Stimmung'},
  {src:'gallery/webp/18.webp',thumb:'gallery/thumb/18.webp',alt:'Ambiente'},
  {src:'gallery/webp/19.webp',thumb:'gallery/thumb/19.webp',alt:'Gäste'},
  {src:'gallery/webp/20.webp',thumb:'gallery/thumb/20.webp',alt:'Nightlife'},
];

/* Grid einmal aufbauen */
allImages.forEach((img,i)=>{
  const el=document.createElement('div');
  el.className='gal-ov-item';
  el.innerHTML=`<img src="${img.thumb}" alt="${img.alt}"/><div class="gal-ov-lbl">${img.alt}</div>`;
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
