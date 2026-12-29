/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
/* =====================================================================
   DATA: ingredient copy as approved on the homepage; tests and steps
   from the client content doc ("How We Formulate", "Journey of Trust").
   ===================================================================== */
const INGREDIENTS=[
  {n:'Ajwain',bot:'Yavani',ctx:'A warming seed long used in Ayurvedic practice for its soothing, carminative character.',role:'Lends the formulation its gentle heat.',img:A('ing-ajwain.webp'),pos:[50,11]},
  {n:'Tila',bot:'Sesamum indicum',ctx:'Sesame, the classical Ayurvedic base oil.',role:'Carries the other herbs deep and steady, the quiet foundation of a good massage oil.',img:A('ing-tila.webp'),pos:[89,50]},
  {n:'Nirgundi',bot:'Vitex negundo',ctx:'A revered herb in traditional joint and muscle care.',role:'Chosen for its long-standing role in comforting formulations.',img:A('ing-nirgundi.webp'),pos:[50,89]},
  {n:'Karpura',bot:'Cinnamomum camphora',ctx:'Camphor, a familiar presence in classical Ayurvedic preparations.',role:'That unmistakable cooling lift. It signals, on the skin, that care has arrived.',img:A('ing-karpura.webp'),pos:[11,50]}
];
const TESTS=['Its traditional role','Its therapeutic purpose','Its relationship with the other ingredients','Its contribution to the formulation as a whole'];
const CERTS=[
  {h:'AYUSH GMP',p:'Manufactured at an AYUSH GMP-certified facility',ic:'<path d="M2 21h20"/><path d="M4 21v-8l5 3v-3l5 3V8l5 3v7"/>'},
  {h:'ISO 9001:2015',p:'Quality management, held by our manufacturing facility',ic:'<circle cx="12" cy="9" r="5"/><path d="M8.5 13l-1.5 8L12 18.5 17 21l-1.5-8"/>'}
];
const STEPS=[
  {t:'Doctor-led formulation',p:'Built on clinical experience and evidence-based principles.'},
  {t:'Responsible ingredient selection',p:'Each ingredient checked for identity, quality and authenticity.'},
  {t:'Precision manufacturing',p:'Made at an AYUSH GMP-certified facility for consistency from batch to batch.'},
  {t:'Quality verification',p:'Every batch verified for identity, safety and consistency before release.'},
  {t:'Final brand approval',p:'Only then does it carry the Dr. D\u2019Souza\u2019s name.'},
  {t:'Delivered with confidence',p:'From our family to yours.'}
];

const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];
const tick='<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10"/></svg>';

// Hero lines
requestAnimationFrame(()=>setTimeout(()=>$('.hero').classList.add('go'),120));

// Word highlight
$$('.hl').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>'<span class="w">'+w+'</span> ').join('');});
function updateHL(){const vh=window.innerHeight;$$('.hl').forEach(el=>{const r=el.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh*.8-r.top)/(r.height+vh*.25)));const ws=el.querySelectorAll('.w');const n=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('lit',i<n));});}

// ---------- Ingredient ring (desktop) ----------
const ring=$('#ring'),links=$('#links');
links.innerHTML='<circle cx="260" cy="260" r="203"/>';
INGREDIENTS.forEach((g,i)=>{
  const l=document.createElementNS('http://www.w3.org/2000/svg','line');l.setAttribute('x1',g.pos[0]*5.2);l.setAttribute('y1',g.pos[1]*5.2);l.setAttribute('x2',260);l.setAttribute('y2',260);l.dataset.i=i;
  const len=Math.hypot(g.pos[0]*5.2-260,g.pos[1]*5.2-260);l.style.strokeDashoffset=0;links.appendChild(l);
  const b=document.createElement('button');b.type='button';b.className='node';b.style.left=g.pos[0]+'%';b.style.top=g.pos[1]+'%';b.dataset.i=i;
  b.setAttribute('aria-label',g.n);b.innerHTML='<span class="disc"><img src="'+g.img+'" alt=""></span><span class="lbl">'+g.n+'</span>';
  let hv;b.addEventListener('mouseenter',()=>{clearTimeout(hv);hv=setTimeout(()=>pickIng(i),180);});b.addEventListener('mouseleave',()=>clearTimeout(hv));b.addEventListener('focus',()=>pickIng(i));b.addEventListener('click',()=>pickIng(i,true));
  ring.appendChild(b);
});
$('#tests').innerHTML=TESTS.map(t=>'<li><span class="tk">'+tick+'</span>'+t+'</li>').join('');
let ingCur=-1,ingT=[],swapT;
function pickIng(i,force){
  if(i===ingCur&&!force)return;ingCur=i;const g=INGREDIENTS[i];
  ring.classList.add('has');$$('.node').forEach(n=>n.classList.toggle('on',+n.dataset.i===i));
  $$('#links line').forEach(l=>l.classList.toggle('on',+l.dataset.i===i));
  const card=$('#icard');card.classList.add('out');clearTimeout(swapT);ingT.forEach(clearTimeout);ingT=[];
  $$('#tests li').forEach(li=>li.classList.remove('ok'));
  swapT=setTimeout(()=>{
    $('#icPhoto').src=g.img;$('#icPhoto').alt=g.n;$('#lens').style.backgroundImage='url("'+g.img+'")';
    $('#icName').textContent=g.n.toUpperCase();$('#icBot').textContent=g.bot;$('#icCtx').textContent=g.ctx;$('#icRole').textContent=g.role;
    card.classList.remove('out');
    $$('#tests li').forEach((li,k)=>ingT.push(setTimeout(()=>li.classList.add('ok'),380+k*260)));
  },220);
}
pickIng(1);
// Magnifier lens (pointer devices)
const icImg=$('#icImg'),lens=$('#lens');
if(window.matchMedia('(hover:hover)').matches){
  icImg.addEventListener('mousemove',e=>{const r=icImg.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;
    lens.style.left=x+'px';lens.style.top=y+'px';const z=2.6;
    lens.style.backgroundSize=(r.width*z)+'px '+(r.height*z)+'px';
    lens.style.backgroundPosition=(-(x*z-75))+'px '+(-(y*z-75))+'px';icImg.classList.add('zoom');});
  icImg.addEventListener('mouseleave',()=>icImg.classList.remove('zoom'));
}else{$('.lens-tip').style.display='none';}

// ---------- Ingredient flip cards (mobile) ----------
const icm=$('#icardsM');
INGREDIENTS.forEach(g=>{const c=document.createElement('div');c.className='mcard';c.setAttribute('role','button');c.tabIndex=0;c.setAttribute('aria-label',g.n+', tap to see details');
  c.innerHTML='<div class="mcard-in"><div class="mface front"><img src="'+g.img+'" alt="" loading="lazy"><div class="cap"><b>'+g.n.toUpperCase()+'</b><i>'+g.bot+'</i><span>Tap to see why it is here</span></div></div>'+
   '<div class="mface back"><div class="ic-name">'+g.n.toUpperCase()+'</div><div class="ic-bot">'+g.bot+'</div><dl><div><dt>Traditional context</dt><dd>'+g.ctx+'</dd></div><div><dt>Role in the formulation</dt><dd>'+g.role+'</dd></div></dl>'+
   '<ul class="tests">'+TESTS.map(t=>'<li><span class="tk">'+tick+'</span>'+t+'</li>').join('')+'</ul></div></div>';
  const go=()=>{const f=c.classList.toggle('flip');const lis=c.querySelectorAll('.tests li');lis.forEach(li=>li.classList.remove('ok'));if(f)lis.forEach((li,k)=>setTimeout(()=>li.classList.add('ok'),500+k*220));};
  c.addEventListener('click',go);c.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}});
  icm.appendChild(c);});

// ---------- Balance ----------
const bal=$('.balance'),balBtn=$('#balBtn'),balMsg=$('#balMsg');
balBtn.onclick=()=>{const h=bal.classList.toggle('heavy');balBtn.textContent=h?'Restore balance':'Try adding more';
  balMsg.textContent=h?'A longer list is not a better product.':'Balanced again.';};

// ---------- Certifications ----------
$('#certs').innerHTML=CERTS.map((c,i)=>'<div class="cert reveal'+(i%2?' d1':'')+'" tabindex="0"><span class="ci"><svg viewBox="0 0 24 24">'+c.ic+'</svg></span><div class="ct"><h4>'+c.h+'</h4><p>'+c.p+'</p></div></div>').join('');

// ---------- Journey of trust ----------
$('#jSteps').innerHTML=STEPS.map((s,i)=>'<li class="j-step"><div class="n">0'+(i+1)+'</div><div><h3>'+s.t+'</h3><p>'+s.p+'</p>'+(s.k?'<span class="kick">'+s.k+'</span>':'')+'</div></li>').join('');
const jGrid=$('#jGrid'),jSteps=$$('.j-step');
function updateJot(){const r=jGrid.getBoundingClientRect(),vh=window.innerHeight;
  const p=Math.min(1,Math.max(0,(vh*.5-r.top)/r.height));$('#jFill').style.height=(p*100)+'%';
  let a=-1;jSteps.forEach((s,i)=>{if(s.getBoundingClientRect().top<vh*.62)a=i;});jSteps.forEach((s,i)=>s.classList.toggle('on',i<=a&&i>=a-0));}

// ---------- Memorable line: word reveal ----------
const mq=$('#mQuote');let wi=0;
mq.querySelectorAll('span.m1,span.m2').forEach(sp=>{sp.innerHTML=sp.innerHTML.replace(/(<em>.*?<\/em>|[^\s<]+)/g,m=>'<span class="w" style="transition-delay:'+(wi++*0.09)+'s">'+m+'</span>');});

// ---------- Observers + scroll ----------
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.2});
$$('.reveal').forEach(el=>io.observe(el));
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){mq.classList.add('go');o.disconnect();}}),{threshold:.4}).observe(mq);
const nav=$('#nav');
function onScroll(){nav.classList.toggle('solid',window.scrollY>60);updateHL();updateJot();}
let tk=false;window.addEventListener('scroll',()=>{if(!tk){requestAnimationFrame(()=>{onScroll();tk=false;});tk=true;}},{passive:true});
window.addEventListener('resize',onScroll);onScroll();

// mobile menu
$('#burger').onclick=()=>$('#mobmenu').classList.add('open');
$('#mobclose').onclick=()=>$('#mobmenu').classList.remove('open');
$$('.mobmenu a').forEach(a=>a.onclick=()=>$('#mobmenu').classList.remove('open'));
})();
