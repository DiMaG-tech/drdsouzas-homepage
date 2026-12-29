/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
/* =====================================================================
   DATA (client "Why We Exist" copy + homepage heritage facts)
   No invented dates: milestones without a confirmed year say so.
   ===================================================================== */
const PLP_URL='/collections/pain-therapy';
const CHAPTERS=[
  {mark:'1998',yr:'1998',title:'Clinical practice begins.',body:'Where it began, one patient at a time.',img:A('heritage-1998.webp'),shot:'Archive photo pending',past:true,bg:'#22150F'},
  {mark:'Since then',yr:'Since then',word:true,title:'Thousands of patient interactions.',body:'Formulations are refined through practice. Patterns emerge, and every consultation teaches something no textbook can.',img:A('massage-1.webp'),shot:'Reference visual',past:true,bg:'#26170F'},
  {mark:'Evidence',yr:'Evidence',word:true,title:'If it claimed to heal, it deserved to prove it.',body:'A pioneer of evidence-based Ayurveda, Dr. Saji pairs classical therapy with modern diagnostic investigation, documenting outcomes through objective before-and-after medical reports.',img:A('journal-2.webp'),shot:'Reference visual',bg:'#2B1910'},
  {mark:'KSAC',yr:'KSAC Hospitals',word:true,tbc:true,title:'Founding KSAC Hospitals.',body:'Dr. Saji works across spine, neuro, joint and chronic pain, and treats only where Ayurveda can make a measurable difference.',img:A('journal-1.webp'),shot:'Hospital photo pending',bg:'#311C12'},
  {mark:'Decades on',yr:'Decades on',word:true,title:'Experience becomes something that can travel beyond our hospital.',body:'Dr. D’Souza’s was never created because the world needed another healthcare brand. The world has enough brands. It needs institutions willing to raise the standard by which healthcare is measured.',img:A('journal-3.webp'),shot:'Reference visual',bg:'#3A2016'},
  {mark:'Today',yr:'Today',word:true,title:'Dr. D’Souza’s leaves our hospital. And comes home with you.',body:'The formulations refined through years of practice become Dr. D’Souza’s, starting with the Pain Therapy Collection.',img:A('range-v2.webp'),shot:'Reference visual',link:true,bg:'#4A2618'},
  {mark:'Next',coda:true,bg:'#5A2E1E'}
];
const VALUES=[
  {w:'evidence',q:'If it deserved the trust of millions, it deserved the discipline of evidence.'},
  {w:'discipline',q:'The work of proving that discipline and tradition are not opponents, but partners.'},
  {w:'accountability',q:'Trust is not built by what is promised, but by what is practised, every day, for decades.'},
  {w:'curiosity',q:'Every great advancement began with a question that others had stopped asking.'},
  {w:'courage',q:'A tradition becomes extraordinary when every generation has the courage to make it stronger than the one they inherited.'}
];

const $=s=>document.querySelector(s)||document.createElement('div'), $$=s=>[...document.querySelectorAll(s)];
const isDesk=()=>window.innerWidth>900;

// Hero kinetic lines
requestAnimationFrame(()=>setTimeout(()=>$('.hero').classList.add('go'),120));

// Word-by-word highlight for the manifesto
$$('.hl').forEach(el=>{el.innerHTML=el.textContent.trim().split(/\s+/).map(w=>'<span class="w">'+w+'</span> ').join('');});
function updateHL(){const vh=window.innerHeight;
  $$('.hl').forEach(el=>{const r=el.getBoundingClientRect();const p=Math.min(1,Math.max(0,(vh*.82-r.top)/(r.height+vh*.3)));
    const ws=el.querySelectorAll('.w');const n=Math.round(p*ws.length);ws.forEach((w,i)=>w.classList.toggle('lit',i<n));});}

// Journey
const rail=$('#jRail'),marks=$('#jMarks'),pin=$('#jPin'),jSec=$('#journey');
CHAPTERS.forEach((c,i)=>{
  const el=document.createElement('article');el.className='chap'+(c.past?' past':'')+(c.coda?' coda':'');el.dataset.i=i;
  if(c.coda){el.innerHTML='<div class="ctext"><p class="big">The greatest chapter in Ayurveda’s story has not already been written. <em>It is still waiting to be built.</em></p><p style="margin-top:24px">This responsibility will not end with one lifetime. It will continue through generations.</p></div>';}
  else{el.innerHTML='<div class="cimg"><img src="'+c.img+'" alt="" loading="lazy"><span class="shot">'+c.shot+'</span></div>'+
    '<div class="ctext"><div class="yr'+(c.word?' word':'')+'">'+c.yr+'</div>'+(c.tbc?'<span class="tbc">Year TBC</span>':'')+
    '<h3>'+c.title+'</h3><p>'+c.body+'</p>'+(c.link?'<a class="tlink" href="'+PLP_URL+'">Explore the collection &rarr;</a>':'')+'</div>';}
  rail.appendChild(el);
  const m=document.createElement('button');m.type='button';m.textContent=c.mark;m.onclick=()=>goChap(i);marks.appendChild(m);
});
$('#jTotal').textContent=String(CHAPTERS.length).padStart(2,'0');
const chaps=$$('.chap');
let jMax=0,jIdx=-1;
function layoutJourney(){
  if(isDesk()){jMax=Math.max(0,rail.scrollWidth-window.innerWidth);pin.style.height=(window.innerHeight+jMax)+'px';}
  else{pin.style.height='auto';rail.style.transform='none';}
}
function setChap(i){if(i===jIdx)return;jIdx=i;
  chaps.forEach((c,k)=>c.classList.toggle('on',k===i));[...marks.children].forEach((m,k)=>m.classList.toggle('on',k<=i));
  $('#jNow').textContent=String(i+1).padStart(2,'0');jSec.style.setProperty('--jbg',CHAPTERS[i].bg);}
function updateJourney(){
  if(isDesk()){
    const r=pin.getBoundingClientRect();const p=jMax?Math.min(1,Math.max(0,-r.top/jMax)):0;
    rail.style.transform='translate3d('+(-p*jMax)+'px,0,0)';$('#jLine').style.width=(p*100)+'%';
    const mid=window.innerWidth/2;let best=0,bd=1e9;chaps.forEach((c,k)=>{const b=c.getBoundingClientRect();const d=Math.abs(b.left+b.width/2-mid);if(d<bd){bd=d;best=k;}});if(p>.96)best=chaps.length-1;setChap(best);
  }else{
    const r=rail.getBoundingClientRect();const p=Math.min(1,Math.max(0,(window.innerHeight*.6-r.top)/r.height));$('#jFill').style.height=(p*(r.height-16))+'px';
    let best=0;chaps.forEach((c,k)=>{if(c.getBoundingClientRect().top<window.innerHeight*.6)best=k;});setChap(best);
  }
}
function goChap(i){if(!isDesk()){chaps[i].scrollIntoView({behavior:'smooth',block:'center'});return;}
  const c=chaps[i];const target=Math.min(jMax,Math.max(0,c.offsetLeft+c.offsetWidth/2-window.innerWidth/2));
  window.scrollTo({top:pin.getBoundingClientRect().top+window.scrollY+target,behavior:'smooth'});}

// Founder photo parallax
function updateParallax(){const f=$('#fImg');if(!f)return;const r=f.parentElement.getBoundingClientRect();const p=(r.top+r.height/2-window.innerHeight/2)/window.innerHeight;f.style.transform='translate3d(0,'+Math.max(-8,Math.min(8,p*-12))+'%,0)';}

// Values
const vList=$('#vList');
VALUES.forEach((v,i)=>{const li=document.createElement('li');li.className='v-item';
  li.innerHTML='<button type="button" aria-expanded="false"><span class="vn">0'+(i+1)+'</span><span class="vw">More <i>'+v.w+'.</i></span></button><div class="v-mob"><div><p>'+v.q+'</p></div></div>';
  const b=li.querySelector('button');b.addEventListener('mouseenter',()=>{if(isDesk())setVal(i);});b.addEventListener('click',()=>setVal(i,true));b.addEventListener('focus',()=>setVal(i));
  vList.appendChild(li);});
let vCur=-1,vT;
function setVal(i,click){if(i===vCur&&!click)return;
  if(!isDesk()&&click&&i===vCur){$$('.v-item')[i].classList.remove('on');$$('.v-item')[i].querySelector('button').setAttribute('aria-expanded','false');vCur=-1;return;}
  vCur=i;$$('.v-item').forEach((li,k)=>{li.classList.toggle('on',k===i);li.querySelector('button').setAttribute('aria-expanded',k===i);});
  const pn=$('#vPanel');pn.classList.add('out');clearTimeout(vT);vT=setTimeout(()=>{$('#vQuote').textContent=VALUES[i].q;pn.classList.remove('out');},220);}
setVal(0);

// Reveal + strike + scroll loop
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.2});
$$('.reveal,.f-row').forEach(el=>io.observe(el));
const nav=$('#nav');
function onScroll(){nav.classList.toggle('solid',window.scrollY>60);updateHL();updateJourney();updateParallax();}
let tk=false;window.addEventListener('scroll',()=>{if(!tk){requestAnimationFrame(()=>{onScroll();tk=false;});tk=true;}},{passive:true});
window.addEventListener('resize',()=>{layoutJourney();onScroll();});
window.addEventListener('load',()=>{layoutJourney();onScroll();});
layoutJourney();onScroll();

// mobile menu
$('#burger').onclick=()=>$('#mobmenu').classList.add('open');
$('#mobclose').onclick=()=>$('#mobmenu').classList.remove('open');
$$('.mobmenu a').forEach(a=>a.onclick=()=>$('#mobmenu').classList.remove('open'));
})();
