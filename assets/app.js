/* Site logic shared by index.html and publications.html.
   Content lives in papers.js — you normally don't need to touch this file. */

const AREAS=['Efficient Architectures','Few-Shot','Meta-Learning','Diffusion','Medical Imaging','Vision-Language','Scaling Laws','Tracking','Robotics'];
const VENUES=['NeurIPS','ICLR','ICML','TPAMI','TMLR'];
const TOP_HOME_VENUES=['NeurIPS','ICLR','ICML','TPAMI','TMLR'];
function withinLast12Months(dateStr){
  if(!dateStr)return false;
  const [y,m]=dateStr.split('-').map(Number);
  const paperDate=new Date(y,(m||1)-1,1);
  const now=new Date();
  const cutoff=new Date(now.getFullYear(),now.getMonth()-12,now.getDate());
  return paperDate>=cutoff;
}
// Home "Selected & Recent Works": top-tier ML venue papers always show (they don't age out);
// arXiv preprints and non-primary-venue (robotics conference) papers only show within the last 12 months.
const HOME=PAPERS.filter(p=>{
  if(p.tier==='top')return TOP_HOME_VENUES.includes(p.venue);
  if(p.tier==='pre'||p.tier==='robo')return withinLast12Months(p.date);
  return false;
});
let fHome={type:'all',val:null};
let fAll={type:'all',val:null};

function tierClass(t){return t==='top'?'top':t==='pre'?'pre':t==='robo'?'robo':'other'}
function nameHL(a){return a.replace('Markus Hiller','<span class="hl-name">Markus Hiller</span>')}
function matchArea(p,val){return p.areas.includes(val)}
function passesF(p,f){if(f.type==='all')return true;if(f.type==='venue')return p.venue===f.val;return matchArea(p,f.val)}

function chipsHTML(papers,f,cb){
  let h=`<span class="chips-label">Filter</span>`;
  h+=`<button class="chip ${f.type==='all'?'active':''}" onclick="${cb}('all',null)">All</button>`;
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
  const linkTypes=[['arxiv','arXiv'],['paper','Paper'],['pdf','PDF'],['code','Code']];
  linkTypes.forEach(([key,label])=>{
    if(p.links[key])ml.push(`<a class="btn btn-ghost" href="${p.links[key]}" target="_blank" rel="noopener">${label} ↗</a>`);
  });
  const venueKind=p.kind||(p.tier==='pre'?'PREPRINT':p.venue==='TPAMI'?'JOURNAL ARTICLE':p.venue==='Thesis'?'DOCTORAL THESIS':p.venue==='Report'?'PROJECT REPORT':'CONFERENCE PAPER');
  const teaser=p.img
    ? `<div class="teaser" style="background:linear-gradient(140deg,${p.c1},${p.c2})"><img src="${p.img}" alt="${p.title} — teaser figure" loading="lazy"></div>`
    : `<div class="teaser fallback" style="--venue-1:${p.c1};--venue-2:${p.c2}">
        <div class="fallback-mark${p.venue.length>5?' long':''}">${p.venue}</div>
        <div class="fallback-copy"><span>${venueKind}</span><strong>${p.venue}</strong><small>${p.venueName||p.venueFull}</small></div>
      </div>`;
  document.getElementById('modal').innerHTML=`
    ${teaser}
    <button class="close" onclick="closeModal()">×</button>
    <div class="modal-body">
      <div class="tags"><span class="vtag ${tierClass(p.tier)}">${p.venueFull}</span>${at}</div>
      <h3>${p.title}</h3>
      <div class="auth">${nameHL(p.authors)}</div>
      <div class="tldr-box"><div class="k">TL;DR</div><p>${p.tldr}</p></div>
      <div class="sum-k">Abstract</div><p class="sum">${p.abstract}</p>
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
