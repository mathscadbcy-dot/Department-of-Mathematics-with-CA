/* Adaptive behaviour: detects device size and input type and adjusts the UI. No dependencies beyond Bootstrap. */
(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
const touch=matchMedia('(hover:none) and (pointer:coarse)').matches;
/* 1. device classes + real viewport height */
const mqM=matchMedia('(max-width:767.98px)'),mqT=matchMedia('(min-width:768px) and (max-width:1199.98px)');
const setDev=()=>{root.classList.toggle('is-mobile',mqM.matches);root.classList.toggle('is-tablet',mqT.matches);root.classList.toggle('is-desktop',!mqM.matches&&!mqT.matches);root.classList.toggle('is-touch',touch);root.style.setProperty('--vh',innerHeight*.01+'px')};
setDev();addEventListener('resize',setDev);addEventListener('orientationchange',()=>setTimeout(setDev,200));
/* 2. bottom dock for phones */
const page=location.pathname.split('/').pop()||'index.html';
const dock=[["index.html","Home","bi-house"],["about.html","About","bi-info-circle"],["academics.html","Academics","bi-book"],["faculty.html","Faculty","bi-people"],["gallery.html","Gallery","bi-images"],["contact.html","Contact","bi-envelope"]];
const nav=document.createElement('nav');nav.className='dock';nav.setAttribute('aria-label','Quick navigation');
nav.innerHTML=dock.map(([h,t,i])=>`<a href="${h}" ${h===page?'aria-current="page"':''}><i class="bi ${i}"></i><span>${t}</span></a>`).join('');
document.body.appendChild(nav);
/* 3. navbar: close after choosing a link or tapping outside; lock scroll while open */
const col=$('#nv');
if(col){const inst=()=>bootstrap.Collapse.getOrCreateInstance(col,{toggle:false});
 col.addEventListener('show.bs.collapse',()=>root.classList.add('nav-open'));col.addEventListener('hidden.bs.collapse',()=>root.classList.remove('nav-open'));
 col.addEventListener('click',e=>{if(e.target.closest('a:not(.dropdown-toggle)')&&col.classList.contains('show'))inst().hide()});
 document.addEventListener('click',e=>{if(col.classList.contains('show')&&!e.target.closest('.site-nav'))inst().hide()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&col.classList.contains('show'))inst().hide()})}
/* 3b. nav turns solid after scrolling */
const sn=$('.site-nav');if(sn){const s=()=>sn.classList.toggle('solid',scrollY>40);s();addEventListener('scroll',s,{passive:true})}
/* 4. scroll progress bar */
const bar=document.createElement('div');bar.className='progress-bar-top';document.body.appendChild(bar);
let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{const d=root.scrollHeight-innerHeight;bar.style.transform=`scaleX(${d>0?scrollY/d:0})`;tick=false})},{passive:true});
/* 5. swipe left/right in the gallery lightbox */
const lb=$('#lb');
if(lb){let x0=null;const go=dir=>{const fs=$$('#gl figure');if(!fs.length)return;const cur=($('#lbi').src.match(/(\d{3})\.jpg/)||[])[1];let i=fs.findIndex(f=>f.dataset.id===cur);i=(i+dir+fs.length)%fs.length;const f=fs[i];$('#lbi').src='assets/images/gallery/'+f.dataset.id+'.jpg';$('#lbi').alt=f.dataset.l;$('#lbc').textContent=f.dataset.l};
 lb.addEventListener('touchstart',e=>{x0=e.touches[0].clientX},{passive:true});
 lb.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50){e.preventDefault();go(dx<0?1:-1)}});
 addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='ArrowRight')go(1);if(e.key==='ArrowLeft')go(-1)})}
/* 6. desktop-only polish: hero spotlight and card tilt (skipped on touch and reduced motion) */
if(!touch&&!reduce){const hero=$('.hero2');if(hero)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--mx',e.clientX-r.left+'px');hero.style.setProperty('--my',e.clientY-r.top+'px')});
 document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('[data-render=faculty] .card-x');$$('.tilt').forEach(x=>{if(x!==c){x.style.transform='';x.classList.remove('tilt')}});if(!c)return;const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;c.classList.add('tilt');c.style.transform=`perspective(800px) rotateY(${px*8}deg) rotateX(${-py*8}deg) translateY(-4px)`})}
})();
