/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
/* ---------- data ---------- */

const TYPEOF={ROLL:'roll',MASSAGE:'oil',APPLY:'balm',SPRAY:'spray',STAY:'patch'};
function prodSVG(t){
  const A='#E0912F',C='#B4562F',D='#2A1710',L='#F3EBDD';
  const wrap=s=>'<svg viewBox="0 0 200 300" class="psvg" xmlns="http://www.w3.org/2000/svg">'+s+'</svg>';
  if(t==='roll')  return wrap('<circle cx="100" cy="44" r="15" fill="'+L+'"/><rect x="89" y="52" width="22" height="16" rx="3" fill="'+D+'"/><rect x="76" y="68" width="48" height="184" rx="16" fill="'+A+'"/><rect x="76" y="150" width="48" height="52" fill="'+L+'" opacity=".92"/>');
  if(t==='oil')   return wrap('<rect x="90" y="28" width="20" height="26" rx="2" fill="'+D+'"/><path d="M82 54 h36 v6 l-6 12 h-24 l-6-12 z" fill="'+D+'"/><rect x="68" y="80" width="64" height="176" rx="14" fill="'+A+'"/><rect x="68" y="150" width="64" height="56" fill="'+L+'" opacity=".92"/>');
  if(t==='balm')  return wrap('<rect x="60" y="118" width="80" height="128" rx="14" fill="'+A+'"/><rect x="54" y="92" width="92" height="34" rx="10" fill="'+D+'"/><rect x="60" y="168" width="80" height="48" fill="'+L+'" opacity=".92"/>');
  if(t==='spray') return wrap('<rect x="86" y="22" width="32" height="18" rx="3" fill="'+D+'"/><rect x="78" y="40" width="16" height="22" fill="'+D+'"/><rect x="70" y="62" width="60" height="192" rx="14" fill="'+C+'"/><rect x="70" y="150" width="60" height="56" fill="'+L+'" opacity=".92"/>');
  if(t==='patch') return wrap('<rect x="52" y="66" width="96" height="164" rx="18" fill="'+C+'"/><rect x="52" y="124" width="96" height="56" fill="'+L+'" opacity=".92"/><circle cx="100" cy="94" r="11" fill="'+A+'"/>');
  return '';
}

const LINK_PLP='/collections/pain-therapy';
const PRODIMG={roll:A('home-prodimg-1.jpg'),oil:A('home-prodimg-2.jpg'),balm:A('home-prodimg-3.jpg'),spray:A('home-prodimg-4.jpg'),patch:A('home-prodimg-5.jpg')};
function prodIMG(t){return '<img class="pfill" alt="Dr. D\'Souza\'s product" src="'+PRODIMG[t]+'">';}
for(const k in PRODIMG)PRODIMG[k]=DDS.img(k,PRODIMG[k]);
let THERAPIES=[
 {seg:'ROLL',name:"Pain Relief Roll-On",lead:"Quick. Precise. Made to move.",desc:"Targeted relief you can carry in a pocket. Glide it exactly where it is needed and get back to your day.",cta:"Explore the Roll-On",glyph:"/",bg:"#271611"},
 {seg:'MASSAGE',name:"Pain Relief Oil",lead:"For when care deserves time.",desc:"A traditional Ayurvedic massage oil for slower evenings and deeper care. Warm it, and let the ritual do its work.",cta:"Explore the Oil",glyph:"~",bg:"#3A2318"},
 {seg:'APPLY',name:"Pain Relief Balm",lead:"Focused comfort. No spill.",desc:"A firm, travel-friendly balm for pinpoint application. Comfort exactly where you press it, nothing where you don't.",cta:"Explore the Balm",glyph:"•",bg:"#4A2E20"},
 {seg:'SPRAY',name:"Pain Relief Spray",lead:"Reach more. Rub less.",desc:"For broader or hard-to-reach areas. A light mist that covers more ground with none of the effort.",cta:"Explore the Spray",glyph:":",bg:"#B4562F"},
 {seg:'STAY',name:"Pain Relief Patch",lead:"Hands-free care that keeps up.",desc:"Apply, forget, carry on. Steady, low-effort comfort that stays with you through the day.",cta:"Explore the Patch",glyph:"▢",bg:"#8f4526"}
];
const HURT=[
 {time:'09:14',label:'09:14 AM',h:'Desk. Long working posture.',ctx:'Neck and shoulders quietly tighten while the hours pass.',prod:'ROLL',pname:'Pain Relief Roll-On',pline:'Quick. Targeted. Back to your day.',img:A('home-hurt-6.jpg')},
 {time:'13:40',label:'01:40 PM',h:'On your feet. An active day.',ctx:'A knee or a local joint starts asking for attention.',prod:'APPLY',pname:'Pain Relief Balm',pline:'Focused care where you need it.',img:A('home-hurt-7.jpg')},
 {time:'18:25',label:'06:25 PM',h:'Post-workout. Everything worked.',ctx:'Back, shoulders and larger muscles are warm and spent.',prod:'SPRAY',pname:'Pain Relief Spray',pline:'Reach more. Rub less.',img:A('home-hurt-8.jpg')},
 {time:'21:10',label:'09:10 PM',h:'Home. Quiet at last.',ctx:'A slow massage becomes the close of the day.',prod:'MASSAGE',pname:'Pain Relief Oil',pline:'For when care deserves time.',img:A('home-hurt-9.jpg')},
 {time:'07:30',label:'Tomorrow, 07:30 AM',h:'Another long one ahead.',ctx:'Care that carries over, before the day even begins.',prod:'STAY',pname:'Pain Relief Patch',pline:'Targeted care that stays with you.',img:A('home-hurt-10.jpg')}
];
const INGREDIENTS=[
 {name:'AJWAIN',bot:'Yavani',p:'A warming seed long used in Ayurvedic practice for its soothing, carminative character. Here it lends the formulation its gentle heat.',img:A('home-ingredients-11.jpg')},
 {name:'TILA',bot:'Sesamum indicum',p:'Sesame, the classical Ayurvedic base oil. It carries the other herbs deep and steady, the quiet foundation of a good massage oil.',img:A('home-ingredients-12.jpg')},
 {name:'NIRGUNDI',bot:'Vitex negundo',p:'A revered herb in traditional joint and muscle care, chosen for its long-standing role in comforting formulations.',img:A('home-ingredients-13.jpg')},
 {name:'KARPURA',bot:'Cinnamomum camphora',p:'Camphor, for that unmistakable cooling lift. It signals, on the skin, that care has arrived.',img:A('home-ingredients-14.jpg')}
];
const QUESTIONS=[
 {q:"Where do you feel discomfort most?",opts:[["Neck & shoulders","ROLL"],["A specific joint","APPLY"],["A broad muscle area","SPRAY"],["All over, end of day","MASSAGE"]]},
 {q:"When do you notice it?",opts:[["During work hours","ROLL"],["While moving around","APPLY"],["After exercise","SPRAY"],["At night","MASSAGE"]]},
 {q:"How much time do you usually have?",opts:[["Seconds","ROLL"],["A minute","APPLY"],["A quick pass","SPRAY"],["A slow ritual","MASSAGE"]]},
 {q:"Massage something in, or apply and go?",opts:[["Apply and go","ROLL"],["Press and go","APPLY"],["Spray and go","SPRAY"],["Massage it in","MASSAGE"]]},
 {q:"At home or on the move?",opts:[["On the move","ROLL"],["Out and about","APPLY"],["At the gym","SPRAY"],["At home","MASSAGE"]]},
 {q:"Want something hands-free?",opts:[["Yes, completely","STAY"],["Mostly","APPLY"],["Not fussed","SPRAY"],["No, I like the ritual","MASSAGE"]]}
];
const RESULTS={
 ROLL:{n:"This sounds like a Roll-On day.",w:"Quick, precise and pocket-sized. The Pain Relief Roll-On keeps up with a moving day."},
 APPLY:{n:"The Balm fits your routine.",w:"Focused, no-spill comfort you can press exactly where it is needed."},
 SPRAY:{n:"Reach for the Spray.",w:"Broad coverage with none of the effort. Reach more, rub less."},
 MASSAGE:{n:"Make tonight an Oil night.",w:"For when care deserves time. A slower, deeper Ayurvedic massage ritual."},
 STAY:{n:"The Patch is your match.",w:"Hands-free, steady comfort that stays with you through the day."}
};
let PRODUCTS=[
 {tag:"ROLL",n:"Pain Relief Roll-On",use:"Quick, targeted relief on the move",cat:"On the go",badge:"NEW",qty:"Roll-on"},
 {tag:"MASSAGE",n:"Pain Relief Oil",use:"A slower, deeper massage ritual",cat:"Evening ritual",badge:"NEW",qty:"Oil"},
 {tag:"APPLY",n:"Pain Relief Balm",use:"Focused, no-spill comfort",cat:"Pinpoint care",badge:"NEW",qty:"Balm"},
 {tag:"SPRAY",n:"Pain Relief Spray",use:"Broad coverage, hard-to-reach areas",cat:"Reach more",badge:"NEW",qty:"Spray"},
 {tag:"STAY",n:"Pain Relief Patch",use:"Hands-free care that keeps up",cat:"Hands-free",badge:"NEW",qty:"Patch"}
];
THERAPIES=DDS.launching(THERAPIES,t=>TYPEOF[t.seg]);PRODUCTS=DDS.launching(PRODUCTS,p=>TYPEOF[p.tag]);
let JOURNAL=[
 {cat:'The Body',t:'Why your neck feels different after eight hours at a desk',e:'The quiet mechanics of posture, and what your muscles are actually asking for.',img:A('home-hurt-6.jpg')},
 {cat:'Ritual',t:'What makes massage different from quick application',e:'Two ways to care for the same ache, and when each one earns its place.',img:A('home-journal-15.jpg')},
 {cat:'Ayurveda',t:'What Ayurveda means when it talks about pain',e:'Beyond the symptom, toward the root. A gentle primer, minus the jargon.',img:A('home-journal-16.jpg')}
];

if(DDS.articles.length)JOURNAL=DDS.articles;
/* ---------- render ---------- */
const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];

// Choose your therapy
const sel=$('#selector');
THERAPIES.forEach((t,i)=>{const b=document.createElement('div');b.className='seg'+(i===0?' active':'');b.textContent=t.seg;b.onclick=()=>setTherapy(i);sel.appendChild(b);});
function setTherapy(i){
  const t=THERAPIES[i];
  $$('.seg').forEach((s,j)=>s.classList.toggle('active',j===i));
  $('#therapy').style.background=t.bg;
  $('#tStep').textContent=t.seg;$('#tName').textContent=t.name;$('#tLead').textContent=t.lead;
  $('#tDesc').textContent=t.desc;$('#tCta').textContent=t.cta;$('#tCta').href=DDS.href(TYPEOF[t.seg]);$('#therapyProduct').innerHTML=prodIMG(TYPEOF[t.seg]);
  $('#therapyVisual').style.background='linear-gradient(135deg,'+shade(t.bg,-14)+','+t.bg+' 130%)';
}
function shade(hex,p){let n=parseInt(hex.slice(1),16),r=(n>>16)+p,g=(n>>8&255)+p,b=(n&255)+p;r=Math.max(0,Math.min(255,r));g=Math.max(0,Math.min(255,g));b=Math.max(0,Math.min(255,b));return'#'+(0x1000000+(r<<16)+(g<<8)+b).toString(16).slice(1);}
setTherapy(0);

// Where does your day hurt
const hurtBody=$('#hurtBody'),hurtDots=$('#hurtDots');
HURT.forEach((s,i)=>{
  const d=document.createElement('div');d.className='hurt-step'+(i===0?' active':'');d.id='hs'+i;
  d.innerHTML=`<div class="time">${s.label}</div><h3>${s.h}</h3><div class="ctx">${s.ctx}</div><div class="prod">${s.prod}<b>${s.pname}</b><span style="color:rgba(243,235,221,.6);font-size:14px">${s.pline}</span></div>`;
  hurtBody.appendChild(d);
  const dot=document.createElement('i');if(i===0)dot.className='on';hurtDots.appendChild(dot);
});
$('#hurtTrack').style.height=(HURT.length*100)+'vh';
(function(){var g=document.querySelector('.cf-ticks');if(g){for(var i=0;i<12;i++){var a=i*30*Math.PI/180,r1=88,r2=(i%3===0?76:82);var ln=document.createElementNS('http://www.w3.org/2000/svg','line');ln.setAttribute('x1',100+r1*Math.sin(a));ln.setAttribute('y1',100-r1*Math.cos(a));ln.setAttribute('x2',100+r2*Math.sin(a));ln.setAttribute('y2',100-r2*Math.cos(a));g.appendChild(ln);}}})();
function updateHurt(){
  const tr=$('#hurtTrack'),r=tr.getBoundingClientRect();
  const total=tr.offsetHeight-window.innerHeight;
  let p=Math.min(1,Math.max(0,(-r.top)/total));
  let idx=Math.min(HURT.length-1,Math.floor(p*HURT.length));
  HURT.forEach((s,i)=>{$('#hs'+i).classList.toggle('active',i===idx);hurtDots.children[i].className=i===idx?'on':'';});
  (function(){var t=HURT[idx].time.split(':'),hh=+t[0],mm=+t[1];var H=$('#cfHour'),M=$('#cfMin');if(H)H.style.transform='rotate('+((hh%12)*30+mm*0.5)+'deg)';if(M)M.style.transform='rotate('+(mm*6)+'deg)';})();var hi=$('#hurtImg');if(hi)hi.src=HURT[idx].img;if(window._lh!==idx){window._lh=idx;var he=$('#hurtEmerge');if(he){he.classList.remove('in');he.innerHTML='<img src="'+PRODIMG[TYPEOF[HURT[idx].prod]]+'" alt="">';void he.offsetWidth;he.classList.add('in');}}
}

// Ingredients
const ingList=$('#ingList');
INGREDIENTS.forEach(g=>{const el=document.createElement('div');el.className='ing-card reveal';
  el.innerHTML=`<div class="ing-visual"><img src="${g.img}" alt="${g.name}"></div><div><div class="name">${g.name}</div><div class="botanical">${g.bot}</div><p>${g.p}</p></div>`;
  ingList.appendChild(el);});

// Quiz
let qi=0;const tally={};
const qText=$('#qText'),qOptions=$('#qOptions'),qCount=$('#qCount'),qFill=$('#qFill');
function renderQ(){
  const q=QUESTIONS[qi];qText.textContent=q.q;qCount.textContent=`Question ${qi+1} of ${QUESTIONS.length}`;
  qFill.style.width=((qi)/QUESTIONS.length*100+16)+'%';qOptions.innerHTML='';
  q.opts.forEach(([label,key])=>{const b=document.createElement('div');b.className='q-opt';b.textContent=label;
    b.onclick=()=>{tally[key]=(tally[key]||0)+1;qi++;if(qi<QUESTIONS.length)renderQ();else showResult();};qOptions.appendChild(b);});
}
function showResult(){
  let best='ROLL',max=-1;for(const k in tally){if(tally[k]>max){max=tally[k];best=k;}}
  const r=RESULTS[best];$('#rName').textContent=r.n;$('#rWhy').textContent=r.w;$('#rCta').href=DDS.href(TYPEOF[best]);
  $('#qStage').style.display='none';$('#qResult').classList.add('show');
}
renderQ();

// Shop
const shopGrid=$('#shopGrid');
PRODUCTS.forEach(p=>{const c=document.createElement('div');c.className='card reveal';
  c.innerHTML=`<div class="card-img"><span class="card-badge">${p.badge}</span>${prodIMG(TYPEOF[p.tag])}</div>
   <div class="card-body"><div class="card-cat">${p.cat}</div><h3>${p.n}</h3><div class="use">${p.use}</div>
   <div class="card-foot"><div><span class="amt">${DDS.price(TYPEOF[p.tag])}</span><span class="qty">${DDS.size(TYPEOF[p.tag],p.qty)}</span></div></div><a class="card-btn" href="${DDS.href(TYPEOF[p.tag])}">View Product</a></div>`;
  shopGrid.appendChild(c);});
$('#rangeRow').innerHTML='<img class="rangefill" src="'+A('range-v2.webp')+'">';

// Journal
const jg=$('#journalGrid');
JOURNAL.forEach(a=>{const c=document.createElement('div');c.className='jcard reveal';
  c.innerHTML=`<div class="jimg"><img src="${a.img}" alt=""></div><div class="jcat">${a.cat}</div><h3>${a.url?`<a href="${a.url}">${a.t}</a>`:a.t}</h3><p>${a.e}</p>`;
  jg.appendChild(c);});


// difference scroll-controlled
const DIFF=[{n:'01',t:'Refined through practice.',img:A('home-diff-17.jpg')},{n:'02',t:'Made with intention.',img:A('home-diff-18.jpg')},{n:'03',t:'Nothing unnecessary.',img:A('home-diff-19.jpg')},{n:'04',t:"A doctor's name is on it.",img:A('home-diff-20.jpg')}];
const diffVisual=$('#diffVisual'),diffDots=$('#diffDots');
DIFF.forEach((d,i)=>{diffVisual.insertAdjacentHTML('beforeend','<img class="diff-img'+(i===0?' active':'')+'" src="'+d.img+'" alt="">');var dt=document.createElement('i');if(i===0)dt.className='on';diffDots.appendChild(dt);});
$('#diffTrack').style.height=(DIFF.length*100)+'vh';
function updateTimeline(){var t=$('#timeline');if(!t)return;var r=t.getBoundingClientRect();var p=Math.min(1,Math.max(0,(window.innerHeight*0.55-r.top)/r.height));var f=$('#tlFill');if(f)f.style.height=(p*100)+'%';}
function updateDiff(){var tr=$('#diffTrack');if(!tr)return;var r=tr.getBoundingClientRect();var total=tr.offsetHeight-window.innerHeight;var p=Math.min(1,Math.max(0,(-r.top)/total));var idx=Math.min(DIFF.length-1,Math.floor(p*DIFF.length));$('#diffNum').textContent=DIFF[idx].n;$('#diffStatement').textContent=DIFF[idx].t;var im=diffVisual.children;for(var i=0;i<im.length;i++)im[i].classList.toggle('active',i===idx);for(var j=0;j<diffDots.children.length;j++)diffDots.children[j].className=(j===idx?'on':'');}

/* ---------- scroll behaviour ---------- */
const nav=$('#nav');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in');}),{threshold:.16});
$$('.reveal').forEach(el=>io.observe(el));
let ticking=false;
window.addEventListener('scroll',()=>{
  if(!ticking){requestAnimationFrame(()=>{
    nav.classList.toggle('solid',window.scrollY>60);
    updateHurt();updateDiff();updateTimeline();ticking=false;});ticking=true;}
});
updateHurt();updateDiff();updateTimeline();

// mobile menu
$('#burger').onclick=()=>$('#mobmenu').classList.add('open');
$('#mobclose').onclick=()=>$('#mobmenu').classList.remove('open');
$$('.mobmenu a').forEach(a=>a.onclick=()=>$('#mobmenu').classList.remove('open'));


(function(){var b=document.getElementById('mobSticky'),film=document.querySelector('.film'),hide=[document.querySelector('.emotion'),document.querySelector('.consult')];
function vis(el){if(!el)return false;var r=el.getBoundingClientRect();return r.top<window.innerHeight&&r.bottom>0;}
function u(){var past=film?film.getBoundingClientRect().bottom<0:window.scrollY>window.innerHeight;var below=hide[1]&&hide[1].getBoundingClientRect().top<window.innerHeight;b.classList.toggle('show',past&&!below&&!vis(hide[0]));}
window.addEventListener('scroll',u,{passive:true});window.addEventListener('resize',u);u();})();
})();
