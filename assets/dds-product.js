/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
/* =====================================================================
   DATA (edit here: swapping the product line-up is a one-block change)
   ===================================================================== */
const CUR=DDS.current||'oil';
let GALLERY=[
  {src:A('product-oil-v2.webp'),label:'Reference render · pack shot pending',alt:'Pain Relief Oil bottle'},
  {src:A('label-front.webp'),label:'Label artwork · front panel',alt:'Pain Relief Oil label artwork',contain:true},
  {src:A('massage-1.webp'),label:'Texture',alt:'Warm oil poured into hands'},
  {src:A('massage-2.webp'),label:'In use',alt:'Shoulder massage'},
  {src:A('range-v2.webp'),label:'The Pain Therapy range',alt:'The range'}
];
if(DDS.gallery&&DDS.gallery.length)GALLERY=DDS.gallery;
const MOMENTS=[
  {time:'21:10',label:'09:10 PM',h:'Home. Quiet at last.',ctx:'A slow massage becomes the close of the day.',fit:'Muscle stiffness',img:A('day-night.webp')},
  {time:'18:25',label:'06:25 PM',h:'After everything has worked.',ctx:'Muscles are warm and spent. Recovery deserves more than a quick pass.',fit:'Recovery after physical activity',img:A('day-evening.webp')},
  {time:'10:10',label:'Any day, every day',h:'A daily self-massage ritual.',ctx:'For aches that have stayed a while, and ask for steady, unhurried care.',fit:'Daily self-massage · Long-standing aches',img:A('massage-2.webp')}
];
const INGREDIENTS=[
  {name:'AJWAIN',bot:'Yavani',ctx:'A warming seed long used in Ayurvedic practice for its soothing, carminative character.',role:'Lends the formulation its gentle heat.',img:A('ing-ajwain.webp')},
  {name:'TILA',bot:'Sesamum indicum',ctx:'Sesame, the classical Ayurvedic base oil.',role:'Carries the other herbs deep and steady, the quiet foundation of a good massage oil.',img:A('ing-tila.webp')},
  {name:'NIRGUNDI',bot:'Vitex negundo',ctx:'A revered herb in traditional joint and muscle care.',role:'Chosen for its long-standing role in comforting formulations.',img:A('ing-nirgundi.webp')},
  {name:'KARPURA',bot:'Cinnamomum camphora',ctx:'Camphor, a familiar presence in classical Ayurvedic preparations.',role:'That unmistakable cooling lift. It signals, on the skin, that care has arrived.',img:A('ing-karpura.webp')}
];
const FITS=['Joint discomfort','Muscle stiffness','Recovery after physical activity','Daily self-massage','Long-standing aches'];
/* Line-up from the client content doc "Pain Therapy Collection" */
let FORMATS=[
  {id:'roll',n:'Pain Relief Roll-On',cat:'On the move',tl:'Instant, targeted comfort for life on the move.',when:'Neck pain during work',img:A('product-rollon-v2.webp')},
  {id:'oil',n:'Pain Relief Oil',cat:'Massage',tl:'Traditional Ayurvedic massage for deeper comfort.',when:'Sore muscles after activity',img:A('product-oil-v2.webp')},
  {id:'balm',n:'Pain Relief Balm',cat:'Pinpoint care',tl:'Focused comfort. No spill.',when:'A knee or joint asking for attention',img:A('product-balm-v2.webp')},
  {id:'spray',n:'Pain Relief Spray',cat:'Reach more',tl:'Reach more. Rub less.',when:'Back and shoulders after a workout',img:A('product-spray-v2.webp')},
  {id:'patch',n:'Pain Relief Patch',cat:'Hands-free',tl:'Hands-free care that keeps up.',when:'A long day ahead',img:A('product-patch-v2.webp')}
];
FORMATS=DDS.launching(FORMATS,f=>f.id);FORMATS.forEach(f=>{f.here=f.id===CUR;f.img=DDS.img(f.id,f.img);});
let FAQS=[
  {q:'Who is Pain Relief Oil best suited for?',a:'It is made for joint discomfort, muscle stiffness, recovery after physical activity, daily self-massage and long-standing aches. It suits anyone who can give their care a few unhurried minutes.'},
  {q:'How is the Oil different from the Roll-On?',a:'The Roll-On is designed for quick, targeted comfort on the move. The Oil is created for massage, when there is time for a slower, deeper ritual. Between meetings, reach for the Roll-On. When the day is done, reach for the Oil.'},
  {q:'How often can I use it?',a:'Directions for use and frequency will appear here exactly as approved on the product label.',tbc:true},
  {q:"What's in it?",a:'The full ingredient list will be published here from the approved formulation. Every ingredient is selected for its traditional role, its therapeutic purpose and its contribution to the formulation as a whole.',tbc:true},
  {q:'Where is it made?',a:'Every Dr. D’Souza’s formulation is manufactured at an AYUSH GMP-certified facility. The certification is held by our manufacturing partner.'},
  {q:'When should I see a doctor instead?',a:'If your pain persists despite rest, frequently returns, is severe or worsening, limits your movement or comes with swelling or numbness, please consult a qualified healthcare professional. Our products support everyday comfort, they do not replace medical assessment.'},
  {q:'Do you ship across India?',a:'Yes, Dr. D’Souza’s ships within India. Shipping is free on a product value of ₹500 or more, and a flat ₹50 applies below that. Your estimated delivery timeline is shown at checkout.'}
];
if(CUR!=='oil')FAQS=FAQS.filter(f=>!/Pain Relief Oil|is the Oil/.test(f.q));
let JOURNAL=[
  {cat:'Ritual',t:'What makes massage different from quick application',e:'Two ways to care for the same ache, and when each one earns its place.',img:A('journal-2.webp')},
  {cat:'The Body',t:'Why your neck feels different after eight hours at a desk',e:'The quiet mechanics of posture, and what your muscles are actually asking for.',img:A('journal-1.webp')},
  {cat:'Ayurveda',t:'What Ayurveda means when it talks about pain',e:'Beyond the symptom, toward the root. A gentle primer, minus the jargon.',img:A('journal-3.webp')}
];

/* =====================================================================
   RENDER
   ===================================================================== */
if(DDS.articles.length)JOURNAL=DDS.articles;
const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];

// Gallery
const gMain=$('#gMain'),gThumbs=$('#gThumbs');
GALLERY.forEach((g,i)=>{
  const im=document.createElement('img');im.src=g.src;im.alt=g.alt;if(g.contain)im.classList.add('contain');if(i===0)im.classList.add('on');
  if(i>0)im.loading='lazy';gMain.appendChild(im);
  const t=document.createElement('button');t.type='button';t.className='g-thumb'+(i===0?' on':'');t.setAttribute('aria-label',g.label);
  t.innerHTML='<img src="'+g.src+'" alt="">';t.onclick=()=>showG(i);gThumbs.appendChild(t);
});
const gShot=document.createElement('span');gShot.className='shot';gMain.appendChild(gShot);
let gi=0;
function showG(i){gi=i;[...gMain.querySelectorAll('img')].forEach((im,j)=>im.classList.toggle('on',j===i));
  [...gThumbs.children].forEach((t,j)=>t.classList.toggle('on',j===i));gShot.textContent=GALLERY[i].label||'';gShot.style.display=GALLERY[i].label?'':'none';}
showG(0);
// swipe on main image (mobile)
let sx=null;gMain.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
gMain.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>40)showG((gi+(dx<0?1:-1)+GALLERY.length)%GALLERY.length);sx=null;});

// Hero accordion
$$('.hacc-item').forEach(it=>{const b=it.querySelector('button');b.addEventListener('click',()=>{const o=it.classList.toggle('open');b.setAttribute('aria-expanded',o);});});

// Quantity + variant choice (cart calls live in dds-store.js)
let qv=1;const setQ=n=>{qv=Math.min(99,Math.max(1,n));$('#qVal').textContent=qv;$('#pQty').value=qv;};
$('#qMinus').onclick=()=>setQ(qv-1);$('#qPlus').onclick=()=>setQ(qv+1);
$$('.size-chip[data-variant]').forEach(c=>c.addEventListener('click',()=>{
  $$('.size-chip[data-variant]').forEach(x=>{x.classList.toggle('on',x===c);x.setAttribute('aria-pressed',x===c);});
  $('#pVariant').value=c.dataset.variant;$('#pPrice').textContent=c.dataset.price;$('#sbPrice').textContent=c.dataset.price;
  const ok=c.dataset.available==='true';
  $$('.js-add').forEach(b=>{b.dataset.variant=c.dataset.variant;b.disabled=!ok;b.textContent=ok?'Add to Bag':'Sold out';});
}));

// When to reach for it (scroll-controlled, same engine as homepage)
const hurtBody=$('#hurtBody'),hurtDots=$('#hurtDots'),hurtVisual=$('#hurtVisual');
MOMENTS.forEach((m,i)=>{
  hurtVisual.insertAdjacentHTML('afterbegin','<img class="hurt-img'+(i===0?' on':'')+'" data-i="'+i+'" src="'+m.img+'" alt="">');
  const d=document.createElement('div');d.className='hurt-step'+(i===0?' active':'');
  d.innerHTML='<div class="time">'+m.label+'</div><h3>'+m.h+'</h3><div class="ctx">'+m.ctx+'</div><div class="prod">Suited for<b>'+m.fit+'</b></div>';
  hurtBody.appendChild(d);
  const dot=document.createElement('i');if(i===0)dot.className='on';hurtDots.appendChild(dot);
});
$('#hurtTrack').style.height=(MOMENTS.length*100)+'vh';
(function(){const g=$('#cfTicks');for(let i=0;i<12;i++){const a=i*30*Math.PI/180,r1=88,r2=(i%3===0?76:82);const ln=document.createElementNS('http://www.w3.org/2000/svg','line');ln.setAttribute('x1',100+r1*Math.sin(a));ln.setAttribute('y1',100-r1*Math.cos(a));ln.setAttribute('x2',100+r2*Math.sin(a));ln.setAttribute('y2',100-r2*Math.cos(a));g.appendChild(ln);}})();
let lastM=-1;
function setClock(t){const p=t.split(':'),hh=+p[0],mm=+p[1];$('#cfHour').style.transform='rotate('+((hh%12)*30+mm*.5)+'deg)';$('#cfMin').style.transform='rotate('+(mm*6)+'deg)';}
function updateMoments(){
  const tr=$('#hurtTrack'),r=tr.getBoundingClientRect(),total=tr.offsetHeight-window.innerHeight;
  const p=Math.min(1,Math.max(0,(-r.top)/total));const idx=Math.min(MOMENTS.length-1,Math.floor(p*MOMENTS.length));
  if(idx===lastM)return;lastM=idx;
  $$('.hurt-step').forEach((s,i)=>s.classList.toggle('active',i===idx));
  [...hurtDots.children].forEach((d,i)=>d.className=i===idx?'on':'');
  $$('.hurt-img').forEach(im=>im.classList.toggle('on',+im.dataset.i===idx));
  setClock(MOMENTS[idx].time);
  const he=$('#hurtEmerge');he.classList.remove('in');void he.offsetWidth;he.classList.add('in');
}

// Ingredients
const ingGrid=$('#ingGrid');
INGREDIENTS.forEach((g,i)=>{const el=document.createElement('div');el.className='ing-card reveal'+(i%2?' d1':'');
  el.innerHTML='<div class="ing-visual"><img src="'+g.img+'" alt="'+g.name+'" loading="lazy"></div><div><div class="name">'+g.name+'</div><div class="botanical">'+g.bot+'</div><dl><div><dt>Traditional context</dt><dd>'+g.ctx+'</dd></div><div><dt>Role in the formulation</dt><dd>'+g.role+'</dd></div></dl></div>';
  ingGrid.appendChild(el);});

// Who this format fits
const fitList=$('#fitList');
FITS.forEach((f,i)=>{const li=document.createElement('li');li.className='reveal'+(i?' d'+Math.min(i,4):'');
  li.innerHTML='<span class="ix">0'+(i+1)+'</span><span class="t">'+f+'</span><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.4 2.4 4.6-5.2"/></svg>';fitList.appendChild(li);});

// Comparison + matcher
const fmtRow=$('#fmtRow'),chips=$('#chips'),rec=$('#rec');
FORMATS.forEach(f=>{
  const c=document.createElement('a');c.href=f.here?'#top':DDS.href(f.id);c.className='fcard'+(f.here?' here':'');c.dataset.id=f.id;
  const img=f.img?'<img src="'+f.img+'" alt="'+f.n+'" loading="lazy">':'<div class="ph"><span class="glyph">'+f.n.split(' ').pop().charAt(0)+'</span></div>';
  c.innerHTML='<div class="fimg">'+(f.here?'<span class="fbadge">You are here</span>':(f.img?'':'<span class="fbadge">Pack shot pending</span>'))+img+'</div><div class="fbody"><div class="fcat">'+f.cat+'</div><h3>'+f.n+'</h3><div class="tl">'+f.tl+'</div><div class="when"><span>Reach for it when</span>'+f.when+'</div><span class="view">'+(f.here?'Viewing now':'View &rarr;')+'</span></div>';
  fmtRow.appendChild(c);
  const ch=document.createElement('button');ch.type='button';ch.className='chip';ch.textContent=f.when;ch.onclick=()=>match(f.id);chips.appendChild(ch);
});
function match(id){
  const f=FORMATS.find(x=>x.id===id);if(!f)return;
  [...chips.children].forEach((c,i)=>c.classList.toggle('on',FORMATS[i].id===id));
  [...fmtRow.children].forEach(c=>c.classList.toggle('match',c.dataset.id===id));
  rec.innerHTML='We recommend <b>'+f.n+'</b>'+(f.here?', the one you are looking at.':'.');
  const card=fmtRow.querySelector('[data-id="'+id+'"]');
  if(fmtRow.scrollWidth>fmtRow.clientWidth&&card){fmtRow.scrollTo({left:card.offsetLeft-fmtRow.offsetLeft-22,behavior:'smooth'});}
}
match(CUR);

// FAQs
const faqList=$('#faqList');
FAQS.forEach((f,i)=>{const d=document.createElement('div');d.className='qa'+(i===0?' open':'');
  d.innerHTML='<button type="button" aria-expanded="'+(i===0)+'"><span>'+f.q+(f.tbc?'<span class="tbc">TBC</span>':'')+'</span><span class="pm"></span></button><div class="ans"><div><p>'+f.a+'</p></div></div>';
  d.querySelector('button').onclick=()=>{const o=d.classList.toggle('open');d.querySelector('button').setAttribute('aria-expanded',o);};
  faqList.appendChild(d);});

// Review slots (no fabricated reviews)
const star='<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>';
$('#slots').innerHTML=[0,1].map(i=>'<div class="slot"><div class="stars">'+star.repeat(5)+'</div><div class="bar m"></div><div class="bar'+(i?' s':'')+'"></div><div class="bar s"></div><div class="who"><span>Verified review slot</span><span>Opens after launch</span></div></div>').join('');

// Journal
const jg=$('#journalGrid');
JOURNAL.forEach((a,i)=>{const c=document.createElement('div');c.className='jcard reveal'+(i?' d'+i:'');
  c.innerHTML='<div class="jimg"><img src="'+a.img+'" alt="" loading="lazy"></div><div class="jcat">'+a.cat+'</div><h3>'+(a.url?'<a href="'+a.url+'">'+a.t+'</a>':a.t)+'</h3><p>'+a.e+'</p>';jg.appendChild(c);});

/* =====================================================================
   SCROLL BEHAVIOUR
   ===================================================================== */
const nav=$('#nav'),sticky=$('#stickyBuy'),heroBuy=$('#heroBuy'),footer=$('#footer');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.16});
$$('.reveal').forEach(el=>io.observe(el));
const stepsIO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$('#steps').classList.add('in');}),{threshold:.4});
stepsIO.observe($('#steps'));
function onScroll(){
  nav.classList.toggle('solid',window.scrollY>60);
  const hb=heroBuy.getBoundingClientRect(),fr=footer.getBoundingClientRect();
  const show=hb.bottom<70&&fr.top>window.innerHeight-20;
  sticky.classList.toggle('show',show);sticky.setAttribute('aria-hidden',!show);
  updateMoments();
}
let ticking=false;
window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(()=>{onScroll();ticking=false;});ticking=true;}},{passive:true});
window.addEventListener('resize',onScroll);
onScroll();setClock(MOMENTS[0].time);

// mobile menu
$('#burger').onclick=()=>$('#mobmenu').classList.add('open');
$('#mobclose').onclick=()=>$('#mobmenu').classList.remove('open');
$$('.mobmenu a').forEach(a=>a.onclick=()=>$('#mobmenu').classList.remove('open'));
})();
