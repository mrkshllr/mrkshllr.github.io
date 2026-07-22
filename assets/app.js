/* Site logic shared by index.html and publications.html.
   Content lives in papers.js — you normally don't need to touch this file. */

const AREAS=['Efficient Architectures','Few-Shot','Meta-Learning','Diffusion','Medical Imaging','Vision-Language','Scaling Laws','Tracking','Robotics'];
const VENUES=['NeurIPS','ICLR','ICML','TPAMI'];
const HOME=PAPERS.filter(p=>p.tier!=='other');
let fHome={type:'all',val:null};
let fAll={type:'all',val:null};

function tierClass(t){return t==='top'?'top':t==='pre'?'pre':'other'}
function nameHL(a){return a.replace('Markus Hiller','<span class="hl-name">Markus Hiller</span>')}
function matchArea(p,val){return p.areas.includes(val)}
function passesF(p,f){if(f.type==='all')return true;if(f.type==='venue')return p.venue===f.val;return matchArea(p,f.val)}

function chipsHTML(papers,f,cb){
  let h=`<span class="chips-label">Filter</span>`;
  h+=`<button class="chip ${f.type==='all'?'active':''}" onclick="${cb}('all',null)">All <span class="c">${papers.length}</span></button>`;
  VENUES.forEach(v=>{const n=papers.filter(p=>p.venue===v).length;if(n)h+=`<button class="chip ${f.type==='venue'&&f.val===v?'active':''}" onclick="${cb}('venue','${v}')">${v} <span class="c">${n}</span></button>`});
  AREAS.forEach(a=>{const n=papers.filter(p=>matchArea(p,a)).length;if(n)h+=`<button class="chip ${f.type==='area'&&f.val===a?'active':''}" onclick="${cb}('area','${a.replace(/'/g,"\\'")}')">${a} <span class="c">${n}</span></button>`});
  return h;
}
function setHome(type,val){fHome={type,val};renderHome()}
function setAll(type,val){fAll={type,val};renderAll()}

function cardHTML(p){
  const at=p.areas.slice(0,2).map(a=>`<span class="atag">${a}</span>`).join('');
  return `<article class="card" onclick="openModal('${p.id}')">
    <div class="tags"><span class="vtag ${tierClass(p.tier)}">${p.venueFull}</span></div>
    <h3>${p.title}</h3>
    <div class="tags" style="margin:2px 0 0">${at}</div>
    <p class="tldr">${p.tldr}</p>
    <div class="more">Read more <span>→</span></div>
    <div class="auth" style="margin-top:14px">${nameHL(p.authors)}</div>
  </article>`;
}
function rowHTML(p){
  const at=p.areas.map(a=>`<span class="atag">${a}</span>`).join('');
  return `<div class="pub-row" onclick="openModal('${p.id}')">
    <div class="pub-year">${p.year}</div>
    <div>
      <div class="tags"><span class="vtag ${tierClass(p.tier)}">${p.venueFull}</span>${at}</div>
      <h3>${p.title}</h3>
      <div class="auth">${nameHL(p.authors)}</div>
      <p class="tldr">${p.tldr}</p>
    </div>
  </div>`;
}

function renderHome(){
  const g=document.getElementById('cardgrid');if(!g)return;
  const shown=HOME.filter(p=>passesF(p,fHome));
  document.getElementById('toolbar').innerHTML=chipsHTML(HOME,fHome,'setHome');
  g.innerHTML=shown.length?shown.map(cardHTML).join(''):`<div class="empty">No papers match this filter.</div>`;
}
function renderAll(){
  const l=document.getElementById('publist');if(!l)return;
  const shown=PAPERS.filter(p=>passesF(p,fAll));
  document.getElementById('toolbar2').innerHTML=chipsHTML(PAPERS,fAll,'setAll');
  l.innerHTML=shown.length?shown.map(rowHTML).join(''):`<div class="empty">No papers match this filter.</div>`;
}
function themesHTML(){
  const t=document.getElementById('themes');if(!t)return;
  t.innerHTML=THEMES.map(x=>`
    <div class="theme"><div class="ti">${x.n}</div><h3>${x.t}</h3><p>${x.d}</p>
    <ul>${x.tags.map(y=>`<li>${y}</li>`).join('')}</ul></div>`).join('');
}

function openModal(id){
  const p=PAPERS.find(x=>x.id===id);if(!p)return;
  const at=p.areas.map(a=>`<span class="atag">${a}</span>`).join('');
  const ml=[];
  if(p.links.arxiv)ml.push(`<a class="btn btn-ghost" href="${p.links.arxiv}" target="_blank" rel="noopener">arXiv</a>`);
  ml.push(`<a class="btn btn-ghost" href="#" onclick="return false">PDF</a>`);
  ml.push(`<a class="btn btn-ghost" href="#" onclick="return false">Code</a>`);
  document.getElementById('modal').innerHTML=`
    <div class="teaser" style="background:linear-gradient(140deg,${p.c1},${p.c2})">
      <div class="vv">${p.venue}</div><div class="badge">teaser figure · swap in paper image</div>
    </div>
    <button class="close" onclick="closeModal()">×</button>
    <div class="modal-body">
      <div class="tags"><span class="vtag ${tierClass(p.tier)}">${p.venueFull}</span>${at}</div>
      <h3>${p.title}</h3>
      <div class="auth">${nameHL(p.authors)}</div>
      <div class="tldr-box"><div class="k">TL;DR</div><p>${p.tldr}</p></div>
      <div class="sum-k">Summary</div><p class="sum">${p.summary}</p>
      <div class="mlinks">${ml.join('')}</div>
    </div>`;
  document.getElementById('modalbg').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){const b=document.getElementById('modalbg');if(b)b.classList.remove('open');document.body.style.overflow=''}
function toggleBurger(){document.getElementById('navlinks').classList.toggle('show')}
function closeBurger(){const n=document.getElementById('navlinks');if(n)n.classList.remove('show')}

(function(){
  const y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  themesHTML();renderHome();renderAll();
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal()});
})();
