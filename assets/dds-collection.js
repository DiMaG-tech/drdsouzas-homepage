/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
/* =====================================================================
   DATA: client content doc "Pain Therapy Collection" (one block to edit)
   ===================================================================== */
let PRODUCTS=[
  {id:'roll',fmt:'Roll',cat:'On the move',n:'Pain Relief Roll-On',tl:'Instant, targeted comfort for life on the move.',
   d:'Designed for quick application whenever discomfort interrupts your day, our Roll-On is ideal for neck stiffness, shoulder tension, wrist strain and everyday muscular aches.',
   best:['Office professionals','Frequent travellers','Students','Everyday muscle discomfort','On-the-go relief'],
   when:'Neck pain during work',img:A('product-rollon-v2.webp'),shot:'Reference render'},
  {id:'oil',fmt:'Massage',cat:'Massage',n:'Pain Relief Oil',tl:'Traditional Ayurvedic massage for deeper comfort.',
   d:'Created for massage, our Pain Relief Oil helps support daily care for tired muscles and joints while complementing your recovery routine.',
   best:['Joint discomfort','Muscle stiffness','Recovery after physical activity','Daily self-massage','Long-standing aches'],
   when:'Sore muscles after activity',img:A('product-oil-v2.webp'),shot:'Reference render',pdp:true},
  {id:'balm',fmt:'Balm',cat:'Pinpoint care',n:'Pain Relief Balm',tl:'Focused comfort. No spill.',
   d:"A firm, travel-friendly balm for pinpoint application. Comfort exactly where you press it, nothing where you don't.",
   best:['A specific joint','Active days on your feet','Pinpoint application','Out and about'],
   when:'A knee or joint asking for attention',img:A('product-balm-v2.webp'),shot:'Reference render'},
  {id:'spray',fmt:'Spray',cat:'Reach more',n:'Pain Relief Spray',tl:'Reach more. Rub less.',
   d:'For broader or hard-to-reach areas. A light mist that covers more ground with none of the effort.',
   best:['Broad muscle areas','Hard-to-reach areas','After exercise','At the gym'],
   when:'Back and shoulders after a workout',img:A('product-spray-v2.webp'),shot:'Reference render'},
  {id:'patch',fmt:'Patch',cat:'Hands-free',n:'Pain Relief Patch',tl:'Hands-free care that keeps up.',
   d:'Apply, forget, carry on. Steady, low-effort comfort that stays with you through the day.',
   best:['Hands-free care','Long days ahead','Steady comfort through the day'],
   when:'A long day ahead',img:A('product-patch-v2.webp'),shot:'Reference render'}
];
PRODUCTS=DDS.launching(PRODUCTS,p=>p.id);PRODUCTS.forEach(p=>{p.img=DDS.img(p.id,p.img);});
/* Testimonial slots: one per format. Replace slot text with verified reviews after launch. */
const TESTIMONIALS=['oil','roll','balm','spray','patch'].filter(id=>PRODUCTS.some(p=>p.id===id));
/* Brand palette only: alternate clay and amber */
const TCOL=[{acc:'#B4562F',tint:'#F3DCCF'},{acc:'#E0912F',tint:'#F8E6CC'}];

/* =====================================================================
   RENDER
   ===================================================================== */
const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];
const imgHTML=p=>p.img?'<img src="'+p.img+'" alt="'+p.n+'" loading="lazy">':'<div class="ph"><span class="glyph">'+p.n.split(' ')[1].charAt(0)+'</span></div>';
const grid=$('#grid');
PRODUCTS.forEach((p,i)=>{
  const c=document.createElement('article');c.className='pcard reveal'+(i%3?' d'+(i%3):'');c.dataset.id=p.id;
  const href=DDS.href(p.id),live=DDS.p(p.id),buy=DDS.buyable(p.id);
  c.innerHTML=
   '<a class="pimg" href="'+href+'" aria-label="'+p.n+'">'+imgHTML(p)+'<span class="fmt-tag">'+p.fmt+'</span>'+(live&&live.image?'':'<span class="shot">'+p.shot+'</span>')+
     '<div class="reveal-panel"><p>'+p.d+'</p><span class="bl">Best suited for</span><ul>'+p.best.map(b=>'<li>'+b+'</li>').join('')+'</ul></div></a>'+
   '<div class="pbody"><div class="pcat">'+p.cat+'</div><h3><a href="'+href+'">'+p.n+'</a></h3><div class="tl">'+p.tl+'</div>'+
     '<button type="button" class="bestfor-toggle" aria-expanded="false">Best suited for<span class="pm"></span></button>'+
     '<div class="mob-best"><div><p>'+p.d+'</p><ul>'+p.best.map(b=>'<li>'+b+'</li>').join('')+'</ul></div></div>'+
     '<div class="pmeta"><div><span class="amt">'+DDS.price(p.id)+'</span><span class="qty">'+DDS.size(p.id,'Net quantity TBC')+'</span></div>'+
     (live?'<a class="view" href="'+href+'">View product &rarr;</a>':'<span class="view soon">Page coming soon</span>')+'</div>'+
     '<div class="pactions"><button type="button" class="btn btn-dark js-add"'+(buy?'':' disabled')+' data-variant="'+(live?live.variant:'')+'" data-n="'+p.n+'">'+(buy?'Add to Bag':(live&&live.price>0?'Sold out':'Coming soon'))+'</button></div></div>';
  grid.appendChild(c);
  c.querySelector('.bestfor-toggle').onclick=e=>{const o=c.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',o);};
});
const help=document.createElement('aside');help.className='helpcard reveal d2';help.id='helpcard';
help.innerHTML='<img class="boat" src="'+A('boat.webp')+'" alt=""><div><div class="eyebrow">Not sure where to start?</div><h3>Find your therapy in under a minute.</h3><p>Tell us where it hurts and how your day runs. We will match you to the format that fits.</p></div><div class="btns"><a href="#match" class="btn btn-dark">Match me</a><a href="/#quiz" class="tlink">Take the full quiz &rarr;</a></div>';
grid.appendChild(help);

// Filters
const FILTERS=[{id:'all',l:'All'}].concat(PRODUCTS.map(p=>({id:p.id,l:p.cat})));
const chips=$('#chips');
FILTERS.forEach((f,i)=>{const b=document.createElement('button');b.type='button';b.className='chip'+(i===0?' on':'');b.textContent=f.l;b.setAttribute('role','tab');b.setAttribute('aria-selected',i===0);b.onclick=()=>filter(f.id);chips.appendChild(b);});
function filter(id){
  [...chips.children].forEach((c,i)=>{const on=FILTERS[i].id===id;c.classList.toggle('on',on);c.setAttribute('aria-selected',on);});
  let n=0;$$('.pcard').forEach(c=>{const show=id==='all'||c.dataset.id===id;c.classList.toggle('hide',!show);if(show){n++;c.classList.add('in');}});
  $('#count').textContent=n+(n===1?' therapy':' therapies');
  const fb=$('#filterbar');if(fb.getBoundingClientRect().top<0||window.scrollY>fb.offsetTop){window.scrollTo({top:$('#shop').offsetTop+fb.offsetTop-80,behavior:'smooth'});}
}
$('#count').textContent=PRODUCTS.length+' therapies';

// Matcher rows (client table)
const mRows=$('#mRows');
PRODUCTS.forEach((p,i)=>{const a=document.createElement('a');a.className='m-row reveal'+(i?' d'+Math.min(i,4):'');a.href='#shop';
  a.innerHTML='<div><div class="if">If you’re experiencing</div><div class="sit">'+p.when+'</div></div><div class="rec"><div class="thumb">'+imgHTML(p)+'</div><div class="who"><span>We recommend</span><b>'+p.n+'</b></div><span class="arrow"><svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></div>';
  a.dataset.id=p.id;a.addEventListener('mouseenter',()=>preview(p.id));a.addEventListener('focus',()=>preview(p.id));
  a.onclick=e=>{e.preventDefault();$$('.m-row').forEach(r=>r.classList.toggle('sel',r===a));filter(p.id);setTimeout(()=>{const c=$('.pcard[data-id="'+p.id+'"]');c.scrollIntoView({behavior:'smooth',block:'center'});},50);};
  mRows.appendChild(a);});

// Matcher preview (desktop): image + caption follow the hovered row
const mPrev=$('#mPrev');
PRODUCTS.forEach(p=>{const d=document.createElement('div');d.innerHTML=imgHTML(p);const el=d.firstElementChild;el.dataset.id=p.id;el.removeAttribute('loading');mPrev.insertBefore(el,mPrev.firstChild);});
function preview(id){const p=PRODUCTS.find(x=>x.id===id);
  [...mPrev.querySelectorAll('img,.ph')].forEach(el=>el.classList.toggle('on',el.dataset.id===id));
  $('#mpCat').textContent=p.cat;$('#mpName').textContent=p.n;$('#mpTl').textContent=p.tl;}
preview(PRODUCTS[0].id);

// Testimonials (placeholder slots, no invented reviews)
const tTrack=$('#tTrack'),tDots=$('#tDots');
const starSVG='<svg viewBox="0 0 24 24"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/></svg>';
TESTIMONIALS.forEach((id,i)=>{const p=PRODUCTS.find(x=>x.id===id),m=TCOL[i%2];const c=document.createElement('article');c.className='tcard';
  c.style.setProperty('--acc',m.acc);c.style.setProperty('--tint',m.tint);
  c.innerHTML='<div class="qm">&ldquo;</div><div class="stars" aria-label="Rating pending">'+starSVG.repeat(5)+'</div>'+
   '<blockquote>A verified customer testimonial for the '+p.n+' will appear here once customers have used it.</blockquote>'+
   '<span class="slot-note">Verified review slot</span>'+
   '<div class="who"><span class="av">'+(i+1)+'</span><div><b>Customer name</b><span>City &middot; Verified buyer</span></div><span class="ptag">'+p.cat+'</span></div>';
  tTrack.appendChild(c);});
const tCards=[...tTrack.children];
tCards.forEach((_,i)=>{const d=document.createElement('i');if(!i)d.className='on';tDots.appendChild(d);});
function tStep(dir){const w=tCards[0].getBoundingClientRect().width+24;tTrack.scrollBy({left:dir*w,behavior:'smooth'});}
$('#tPrev').onclick=()=>tStep(-1);$('#tNext').onclick=()=>tStep(1);
function tSync(){const max=tTrack.scrollWidth-tTrack.clientWidth;$('#tPrev').disabled=tTrack.scrollLeft<4;$('#tNext').disabled=tTrack.scrollLeft>max-4;
  const w=tCards[0].getBoundingClientRect().width;const idx=Math.round(tTrack.scrollLeft/(w+16));[...tDots.children].forEach((d,i)=>d.classList.toggle('on',i===Math.min(idx,tCards.length-1)));}
tTrack.addEventListener('scroll',()=>requestAnimationFrame(tSync),{passive:true});window.addEventListener('resize',tSync);tSync();

/* =====================================================================
   SCROLL BEHAVIOUR
   ===================================================================== */
const nav=$('#nav');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.12});
$$('.reveal').forEach(el=>io.observe(el));
function onScroll(){nav.classList.toggle('solid',window.scrollY>60);}
window.addEventListener('scroll',()=>requestAnimationFrame(onScroll),{passive:true});
onScroll();

// mobile menu
$('#burger').onclick=()=>$('#mobmenu').classList.add('open');
$('#mobclose').onclick=()=>$('#mobmenu').classList.remove('open');
$$('.mobmenu a').forEach(a=>a.onclick=()=>$('#mobmenu').classList.remove('open'));
})();
