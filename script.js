
const canvas=document.getElementById('starfield'),ctx=canvas.getContext('2d');let stars=[];
function resizeStars(){const d=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*d;canvas.height=innerHeight*d;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(190,Math.floor(innerWidth/6))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.4+.2,a:Math.random()*.7+.15,s:Math.random()*.006+.002}))}
function drawStars(t=0){ctx.clearRect(0,0,innerWidth,innerHeight);stars.forEach(s=>{const a=s.a*(.65+.35*Math.sin(t*s.s+s.x));ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);ctx.fillStyle=`rgba(224,225,255,${a})`;ctx.fill()});requestAnimationFrame(drawStars)}resizeStars();drawStars();addEventListener('resize',resizeStars);
const revealObserver=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.12});document.querySelectorAll('.reveal').forEach(e=>revealObserver.observe(e));
const sections=[...document.querySelectorAll('header[id],section[id]')],navLinks=[...document.querySelectorAll('.dock a')];const sectionObserver=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navLinks.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{threshold:.3});sections.forEach(s=>sectionObserver.observe(s));
const cvDialog=document.getElementById('cvDialog');document.getElementById('previewCv').onclick=()=>cvDialog.showModal();document.getElementById('closeCv').onclick=()=>cvDialog.close();
const projectDialog=document.getElementById('projectDialog');document.querySelectorAll('[data-project="thesis"]').forEach(btn=>btn.onclick=()=>projectDialog.showModal());document.querySelector('.close-project').onclick=()=>projectDialog.close();
const colors=['#fff3a8','#ffd8e6','#d9f4dc','#d8e9ff','#eadbff'],wall=document.getElementById('stickyWall'),form=document.getElementById('noteForm');const starter=[{name:'Portfolio note',text:'Data becomes valuable when it turns into a clear decision.',color:'#d8e9ff',x:8,y:8,r:-3},{name:'Reminder',text:'Keep the analysis simple, useful, and explainable.',color:'#fff3a8',x:56,y:18,r:3}];let notes=JSON.parse(localStorage.getItem('arzaniel-notes')||'null')||starter;function persist(){localStorage.setItem('arzaniel-notes',JSON.stringify(notes))}function esc(v){return v.replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}function renderNotes(){wall.innerHTML='';notes.forEach((n,i)=>{const e=document.createElement('article');e.className='sticky-note';e.style.cssText=`background:${n.color};left:${n.x}%;top:${n.y}%;--rot:${n.r}deg`;e.innerHTML=`<button title="Remove note">×</button><b>${esc(n.name)}</b><p>${esc(n.text)}</p>`;e.querySelector('button').onclick=()=>{notes.splice(i,1);persist();renderNotes()};wall.appendChild(e)})}form.addEventListener('submit',e=>{e.preventDefault();const name=document.getElementById('noteName').value.trim(),text=document.getElementById('noteText').value.trim();if(!name||!text)return;notes.push({name,text,color:colors[Math.floor(Math.random()*colors.length)],x:Math.floor(Math.random()*65)+3,y:Math.floor(Math.random()*58)+5,r:Math.floor(Math.random()*9)-4});persist();renderNotes();form.reset()});renderNotes();

// Professional v2: loader
window.addEventListener('load',()=>setTimeout(()=>document.getElementById('loader')?.classList.add('hide'),650));

// Custom cursor
const cursorDot=document.getElementById('cursorDot'),cursorRing=document.getElementById('cursorRing');
if(cursorDot&&cursorRing&&matchMedia('(pointer:fine)').matches){
  let mx=0,my=0,rx=0,ry=0;
  addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cursorDot.style.left=mx+'px';cursorDot.style.top=my+'px'});
  const animateCursor=()=>{rx+=(mx-rx)*.16;ry+=(my-ry)*.16;cursorRing.style.left=rx+'px';cursorRing.style.top=ry+'px';requestAnimationFrame(animateCursor)};animateCursor();
  document.querySelectorAll('a,button,input,textarea,.project-card,.repo-card').forEach(el=>{
    el.addEventListener('mouseenter',()=>cursorRing.classList.add('hover'));
    el.addEventListener('mouseleave',()=>cursorRing.classList.remove('hover'));
  });
}

// Copy email fallback
document.querySelectorAll('.copy-email').forEach(btn=>btn.addEventListener('click',async()=>{
  const value=btn.dataset.email;
  try{
    await navigator.clipboard.writeText(value);
    btn.textContent='Copied ✓';btn.classList.add('copied');
    setTimeout(()=>{btn.textContent='Copy email';btn.classList.remove('copied')},1600);
  }catch{
    window.location.href='mailto:'+value;
  }
}));

// 3D portrait tilt
document.querySelectorAll('[data-tilt]').forEach(card=>{
  card.addEventListener('pointermove',e=>{
    const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    card.style.transform=`perspective(900px) rotateY(${x*10}deg) rotateX(${-y*9}deg) translateY(-3px)`;
  });
  card.addEventListener('pointerleave',()=>card.style.transform='perspective(900px) rotateY(0) rotateX(0)');
});

// Stagger reveal cards
['.strength-card','.stack-card','.timeline-item','.project-card','.repo-card'].forEach(sel=>{
  document.querySelectorAll(sel).forEach((el,i)=>el.classList.add('stagger-'+((i%4)+1)));
});

// Subtle scroll parallax
addEventListener('scroll',()=>{
  const y=scrollY;
  const portrait=document.querySelector('.portrait-wrap');
  if(portrait && innerWidth>900) portrait.style.transform=`translateY(${Math.min(y*.035,28)}px)`;
},{passive:true});

// PRO V3: real project screenshot lightbox
const imageLightbox=document.getElementById('imageLightbox'), lightboxImage=document.getElementById('lightboxImage'), lightboxCaption=document.getElementById('lightboxCaption');
document.querySelectorAll('[data-lightbox]').forEach(card=>card.addEventListener('click',()=>{
  if(!imageLightbox)return;
  lightboxImage.src=card.dataset.lightbox;
  lightboxCaption.textContent=card.dataset.caption||'';
  imageLightbox.showModal();
}));
document.querySelector('.lightbox-close')?.addEventListener('click',()=>imageLightbox.close());
imageLightbox?.addEventListener('click',e=>{if(e.target===imageLightbox)imageLightbox.close()});

// PRO V5: certificate preview uses the existing image lightbox
document.querySelectorAll('[data-cert-lightbox]').forEach(btn=>btn.addEventListener('click',()=>{
  if(!imageLightbox)return;
  lightboxImage.src=btn.dataset.certLightbox;
  lightboxCaption.textContent=btn.dataset.certCaption||'';
  imageLightbox.showModal();
}));

// Attach lightbox behaviour to dynamic thesis case figures as well.
document.querySelectorAll('.case-real-gallery [data-lightbox]').forEach(card=>card.addEventListener('click',()=>{
  if(!imageLightbox)return;
  lightboxImage.src=card.dataset.lightbox;
  lightboxCaption.textContent=card.dataset.caption||'';
  imageLightbox.showModal();
}));
