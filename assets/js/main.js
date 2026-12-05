(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const page=(location.pathname.split('/').pop()||'index.html');
const links=[["index.html","Home"],["about.html","About"],["academics.html","Academics"],["faculty.html","Faculty"],["student-life.html","Student Life"],["activities.html","Activities"],["projects.html","Projects & Research"],["achievements.html","Achievements"],["gallery.html","Gallery"],["contact.html","Contact"]];
const act=h=>(h===page||(h==="projects.html"&&page==="research.html"))?' active" aria-current="page':'';
$('#site-header').innerHTML=`<a class="skip" href="#main">Skip to content</a><nav class="navbar navbar-expand-xl site-nav" aria-label="Main"><div class="container">
<a class="navbar-brand" href="index.html"><img class="logo" src="assets/images/dept-logo.png" alt="Department of Mathematics with Computer Applications logo" width="48" height="48"><span>Mathematics with Computer Applications<br><small class="fw-normal opacity-75">Don Bosco College, Yelagiri Hills</small></span></a>
<button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#nv" aria-controls="nv" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
<div class="collapse navbar-collapse" id="nv"><ul class="navbar-nav ms-auto align-items-xl-center">
${links.map(([h,t])=>t==="Projects & Research"?`<li class="nav-item dropdown"><a class="nav-link dropdown-toggle${act(h)}" href="#" data-bs-toggle="dropdown" role="button">${t}</a><ul class="dropdown-menu"><li><a class="dropdown-item" href="projects.html">Student Projects</a></li><li><a class="dropdown-item" href="research.html">Research & Innovation</a></li></ul></li>`:`<li class="nav-item"><a class="nav-link${act(h)}" href="${h}">${t}</a></li>`).join('')}
<li class="nav-item ms-xl-2"><button class="theme-btn" id="theme" aria-label="Toggle dark mode"><i class="bi bi-moon-stars"></i></button></li></ul></div></div></nav>`;
const col=(t,ls)=>`<div class="col-6 col-lg-2"><h3>${t}</h3><ul>${ls.map(([h,x])=>`<li><a href="${h}">${x}</a></li>`).join('')}</ul></div>`;
$('#site-footer').innerHTML=`<footer><div class="container"><div class="row g-4"><div class="col-lg-4"><img class="logo-f" src="assets/images/dept-logo.png" alt="Department logo" width="72" height="72"><h3 class="mt-3">Mathematics with Computer Applications</h3><p>Don Bosco College (Co-Ed)<br>Guezou Nagar, Yelagiri Hills</p>
<p>${Object.entries(SITE.social).map(([k,v])=>v?`<a href="${esc(v)}" class="me-3" rel="noopener">${k}</a>`:`<span class="me-3 opacity-50" title="Add link in data.js">${k}</span>`).join('')}</p></div>
${col("Quick Links",[["about.html","About"],["academics.html","Academics"],["faculty.html","Faculty"],["activities.html","Activities"],["projects.html","Projects"],["achievements.html","Achievements"],["gallery.html","Gallery"]])}
${col("Academic",[["academics.html","Programme"],["academics.html#curriculum","Curriculum"],["student-life.html#hub","Student Resources"],["research.html","Research"]])}
<div class="col-lg-4"><img class="logo-f" src="assets/images/college-logo.jpeg" alt="Don Bosco College logo" width="64" height="72" style="border-radius:8px"><h3 class="mt-3">College</h3><p>Don Bosco College (Co-Ed)<br>Guezou Nagar, Yelagiri Hills</p></div></div>
<hr class="border-secondary mt-4"><p class="small mb-0">© 2026 Department of Mathematics with Computer Applications, Don Bosco College (Co-Ed). All Rights Reserved.</p></div></footer><button id="top" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
/* theme */
let th=null;try{th=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=th||'light';
$('#theme').onclick=()=>{const d=document.documentElement.dataset.theme==='light'?'dark':'light';document.documentElement.dataset.theme=d;try{localStorage.setItem('theme',d)}catch(e){}};
/* renderers */
const ph=(t,c='')=>`<div class="ph ${c}" role="img" aria-label="Placeholder: ${esc(t)}">${esc(t)}</div>`;
const openFac=idx=>{const f=FACULTY[idx];if(!f)return;$('#facBody').innerHTML=`<img class="fac-img lg" src="assets/images/faculty-${+idx+1}.jpg" alt="Portrait of ${esc(f.name)}"><h2 class="h4">${esc(f.name)}</h2><p><b>${esc(f.role)}</b><br>${esc(f.qual)}<br>Year of appointment: ${f.year}</p><p><b>Specialization:</b> ${esc(f.spec)}</p><h3 class="h6">Areas of responsibility</h3><ul>${f.duties.map(d=>`<li>${esc(d)}</li>`).join('')}</ul>`;new bootstrap.Modal('#facModal').show()};
const R={
faculty:el=>{el.innerHTML=FACULTY.map((f,i)=>`<div class="col-md-6 col-lg-4"><div class="card-x"><img class="fac-img" src="assets/images/faculty-${i+1}.jpg" alt="Portrait of ${esc(f.name)}" loading="lazy" width="96" height="96"><h3 class="h5">${esc(f.name)}</h3><p class="mb-1 fw-bold">${esc(f.role)}</p><p class="muted small mb-2">${esc(f.qual)}</p><p class="small"><b>Specialization:</b> ${esc(f.spec)}</p><button class="btn-x line btn-sm" data-fac="${i}">View profile</button></div></div>`).join('');
 el.onclick=e=>{const b=e.target.closest('[data-fac]');if(b)openFac(b.dataset.fac)}},
facultyHome:el=>{if(!FACULTY.length)return;const hod=FACULTY[0],rest=FACULTY.slice(1);
 el.innerHTML=`<div class="row g-4 align-items-stretch"><div class="col-lg-4"><div class="card-x fac-hod h-100 d-flex flex-column"><div class="d-flex align-items-center gap-3 mb-3"><img class="fac-img-home lg" src="assets/images/faculty-1.jpg" alt="Portrait of ${esc(hod.name)}" loading="lazy" width="88" height="88"><div><span class="chip em mb-1">Head of Department</span><h3 class="h5 mb-1">${esc(hod.name)}</h3><p class="small muted mb-0">${esc(hod.qual)}</p></div></div><p class="small mb-2"><b>Role:</b> ${esc(hod.role)} · Since ${hod.year}</p><p class="small mb-3"><b>Specialization:</b> ${esc(hod.spec)}</p><div class="mt-auto"><button class="btn-x line btn-sm" data-fac="0">View profile</button></div></div></div><div class="col-lg-8"><div class="row g-3 h-100">${rest.map((f,idx)=>`<div class="col-sm-6 col-xl-4"><div class="card-x fac-mini h-100 d-flex flex-column" role="button" tabindex="0" data-fac="${idx+1}"><div class="d-flex align-items-center gap-3 mb-2"><img class="fac-img-home" src="assets/images/faculty-${idx+2}.jpg" alt="Portrait of ${esc(f.name)}" loading="lazy" width="56" height="56"><div class="min-w-0"><h3 class="h6 mb-1">${esc(f.name)}</h3><p class="small muted mb-0 text-truncate">${esc(f.qual)}</p></div></div><p class="small mb-2 flex-grow-1">${esc(f.spec)}</p><span class="fac-link small fw-bold">View profile <i class="bi bi-arrow-right"></i></span></div></div>`).join('')}</div></div></div>`;
 el.onclick=e=>{const b=e.target.closest('[data-fac]');if(b)openFac(b.dataset.fac)};
 el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){const b=e.target.closest('[data-fac]');if(b){e.preventDefault();openFac(b.dataset.fac)}}}},
events:el=>{const cats=['All',...new Set(EVENTS.map(e=>e.cat))];
 const draw=c=>$('#evList',el).innerHTML=EVENTS.filter(e=>c==='All'||e.cat===c).map(e=>`<div class="col-md-6"><div class="card-x">${e.img?`<img class="w-100" style="border-radius:10px;aspect-ratio:4/3;object-fit:cover" src="${e.img}" alt="${esc(e.title)}" loading="lazy">`:ph('Event photo')}<span class="chip em mt-3">${esc(e.cat)}</span><h3 class="h5">${esc(e.title)}</h3><p class="muted small mb-1">${esc(e.date)}</p>${e.note?`<p class="small mb-0">${esc(e.note)}</p>`:''}</div></div>`).join('');
 el.innerHTML=`<div class="filters">${cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('')}</div><div class="hs" id="evList"></div>`;draw('All');
 $('.filters',el).onclick=e=>{if(e.target.tagName!=='BUTTON')return;$$('button',el).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');draw(e.target.textContent)}},
clubs:el=>{el.innerHTML=Object.entries(CLUBS).map(([k,v])=>`<div class="col-md-6"><div class="card-x"><h3 class="h5">${k}</h3><div class="timeline mt-3">${v.map(x=>`<div class="it">${esc(x)}</div>`).join('')}</div><p class="note mb-0">Dates and photos: add from the report.</p></div></div>`).join('')},
projects:el=>{const cats=['All',...new Set(PROJECTS.map(p=>p.cat))];
 const draw=c=>$('#pl',el).innerHTML=PROJECTS.filter(p=>c==='All'||p.cat===c).map(p=>`<div class="col-md-6 col-lg-3"><div class="card-x">${p.img?`<img class="w-100" style="border-radius:10px;aspect-ratio:4/3;object-fit:cover" src="${p.img}" alt="${esc(p.title)}" loading="lazy">`:ph('Project image')}<span class="chip mt-3">${esc(p.cat)}</span><h3 class="h6">${esc(p.title)}</h3><p class="small mb-1">${esc(p.team)}</p><p class="small muted">${esc(p.tech)}</p><p class="small">${esc(p.desc)}</p>${p.link?`<a class="btn-x line btn-sm" href="${esc(p.link)}" rel="noopener">View project</a>`:`<span class="small muted">Link not yet added</span>`}</div></div>`).join('');
 el.innerHTML=`<div class="filters">${cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('')}</div><div class="row g-4" id="pl"></div>`;draw('All');
 $('.filters',el).onclick=e=>{if(e.target.tagName!=='BUTTON')return;$$('button',el).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');draw(e.target.textContent)}},
semesters:el=>{el.innerHTML=`<div class="filters" role="tablist">${SEMESTERS.map((s,i)=>`<button role="tab" class="${i?'':'on'}" data-s="${i}">Semester ${s.sem}</button>`).join('')}</div><div class="card-x" id="sem"></div>`;
 const d=i=>$('#sem').innerHTML=`<h3 class="h5">Semester ${SEMESTERS[i].sem}</h3><ul>${SEMESTERS[i].items.map(x=>`<li>${x}</li>`).join('')}</ul><p class="note mb-0">Syllabus is not in the source report. Add verified details in data.js.</p>`;d(0);
 $('.filters',el).onclick=e=>{if(!e.target.dataset.s)return;$$('button',el).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');d(e.target.dataset.s)}},
tools:el=>{el.innerHTML=TOOLS.map(([n,i])=>`<div class="col-6 col-md-4"><div class="tile"><i class="bi ${i}"></i>${n}</div></div>`).join('')},
notices:el=>{const cats=['All',...new Set(NOTICES.map(n=>n.cat))];
 const draw=(c,q='')=>$('#nl',el).innerHTML=NOTICES.filter(n=>(c==='All'||n.cat===c)&&(n.title+n.desc).toLowerCase().includes(q)).map(n=>`<div class="col-md-4"><div class="card-x"><span class="chip">${esc(n.cat)}</span><h3 class="h6">${esc(n.title)}</h3><p class="small muted">${esc(n.date)}</p><p class="small">${esc(n.desc)}</p>${n.file?`<a class="btn-x line btn-sm" href="${esc(n.file)}" download>Download</a>`:''}</div></div>`).join('')||'<p>No notices found.</p>';
 el.innerHTML=`<input class="form-control mb-3" id="nq" type="search" placeholder="Search notices" aria-label="Search notices"><div class="filters">${cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('')}</div><div class="row g-4" id="nl"></div>`;draw('All');
 let c='All';$('.filters',el).onclick=e=>{if(e.target.tagName!=='BUTTON')return;c=e.target.textContent;$$('button',el).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');draw(c,$('#nq').value.toLowerCase())};$('#nq').oninput=e=>draw(c,e.target.value.toLowerCase())},
gallery:el=>{const cats=['All',...new Set(GALLERY.map(g=>g.cat))];let cur='All',lim=24;
 const draw=()=>{const l=GALLERY.filter(g=>cur==='All'||g.cat===cur);$('#gl',el).innerHTML=l.slice(0,lim).map(g=>`<figure tabindex="0" data-id="${g.id}" data-l="${esc(g.label)}"><img src="assets/images/gallery/t/${g.id}.jpg" alt="${esc(g.label)}" loading="lazy" class="w-100" style="border-radius:10px"></figure>`).join('');$('#more',el).style.display=l.length>lim?'inline-block':'none'};
 el.innerHTML=`<div class="filters">${cats.map((c,i)=>`<button class="${i?'':'on'}">${c}</button>`).join('')}</div><div class="gal" id="gl"></div><div class="text-center"><button class="btn-x line" id="more">Load more photos</button></div><div class="lightbox" id="lb" role="dialog" aria-label="Image viewer"><figure class="m-0 text-center"><img id="lbi" alt="" style="max-width:92vw;max-height:80vh;border-radius:10px"><figcaption class="text-white mt-2" id="lbc"></figcaption></figure></div>`;draw();
 const open=f=>{if(!f)return;$('#lbi').src='assets/images/gallery/'+f.dataset.id+'.jpg';$('#lbi').alt=f.dataset.l;$('#lbc').textContent=f.dataset.l;$('#lb').classList.add('open')};
 el.onclick=e=>{if(e.target.id==='more'){lim+=24;draw()}else if(e.target.tagName==='BUTTON'&&e.target.closest('.filters')){$$('.filters button',el).forEach(b=>b.classList.remove('on'));e.target.classList.add('on');cur=e.target.textContent;lim=24;draw()}else if(e.target.closest('#lb'))$('#lb').classList.remove('open');else open(e.target.closest('figure'))};
 el.onkeydown=e=>{if(e.key==='Enter')open(e.target.closest('figure'));if(e.key==='Escape')$('#lb').classList.remove('open')}}
};
$$('[data-render]').forEach(el=>R[el.dataset.render]&&R[el.dataset.render](el));
/* reveal + counters */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('show');io.unobserve(e.target)}),{threshold:.12});
$$('.reveal').forEach(e=>io.observe(e));
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.count,pad=el.dataset.pad|0;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;let t0;const f=t=>{t0=t0||t;const p=reduce?1:Math.min((t-t0)/1400,1);el.textContent=String(Math.round(end*p)).padStart(pad,'0');if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);cio.unobserve(el)}),{threshold:.5});
$$('[data-count]').forEach(e=>cio.observe(e));
/* back to top */
const tb=$('#top');addEventListener('scroll',()=>tb.style.display=scrollY>600?'block':'none');tb.onclick=()=>scrollTo({top:0});
/* contact form (frontend demo) */
const fm=$('#contactForm');if(fm)fm.onsubmit=e=>{e.preventDefault();let ok=true;$$('[required]',fm).forEach(i=>{const v=i.checkValidity();i.classList.toggle('is-invalid',!v);ok=ok&&v});
 if(ok){$('#formMsg').textContent='Thank you. This form is a frontend demo: connect it to Firebase, Formspree or your server to receive messages.';fm.reset()}};
/* hero graph: wave that follows the cursor */
const cv=$('#heroCanvas');if(cv){const c=cv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)').matches;let w,h,mx=.6,my=.5,t=0,vis=true,running=true;
 const rs=()=>{const r=devicePixelRatio||1;w=cv.offsetWidth;h=cv.offsetHeight;cv.width=w*r;cv.height=h*r;c.setTransform(r,0,0,r,0,0)};rs();addEventListener('resize',rs);
 (cv.closest('section')||cv).addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();mx=(e.clientX-r.left)/r.width;my=(e.clientY-r.top)/r.height});
 const f=x=>{const A=(1-my)*h*.38,k=1.5+mx*3;return h/2-A*Math.sin(k*x/w*6.283+t)*Math.cos(x/w*3)};
 const draw=()=>{const ink=getComputedStyle(cv).color||'#fff';c.clearRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.08)';c.lineWidth=1;
  for(let x=0;x<w;x+=34){c.beginPath();c.moveTo(x,0);c.lineTo(x,h);c.stroke()}for(let y=0;y<h;y+=34){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}
  c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(0,h/2);c.lineTo(w,h/2);c.moveTo(w/2,0);c.lineTo(w/2,h);c.stroke();
  c.strokeStyle='#C8963E';c.lineWidth=3.5;c.beginPath();for(let x=0;x<=w;x+=3){x?c.lineTo(x,f(x)):c.moveTo(x,f(x))}c.stroke();
  const px=mx*w,py=f(px);c.fillStyle='#163A6B';c.strokeStyle='#E8C97A';c.lineWidth=2.5;c.beginPath();c.arc(px,py,7,0,7);c.fill();c.stroke();
  const fx=$('#fx');if(fx)fx.textContent='f('+((px-w/2)/34).toFixed(1)+') = '+((h/2-py)/34).toFixed(2);
  if(!still&&vis&&!document.hidden){t+=.02;requestAnimationFrame(draw)}else if(!still)running=false};draw();if(still)cv.addEventListener('pointermove',draw);new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis&&!running&&!still){running=true;draw()}}).observe(cv);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!running&&!still){running=true;draw()}})}
})();
