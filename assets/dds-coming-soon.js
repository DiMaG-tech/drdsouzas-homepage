/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
(function(){
  var THERAPIES=[
    {seg:'ROLL',name:"Pain Relief Roll\u2011On",lead:"Quick. Precise. Made to move.",desc:"Targeted relief you can carry in a pocket. Glide it exactly where it is needed and get back to your day.",img:A('t-rollon.webp'),bg:"#271611"},
    {seg:'MASSAGE',name:"Pain Relief Oil",lead:"For when care deserves time.",desc:"A traditional Ayurvedic massage oil for slower evenings and deeper care. Warm it, and let the ritual do its work.",img:A('t-oil.webp'),bg:"#3A2318"},
    {seg:'APPLY',name:"Pain Relief Balm",lead:"Focused comfort. No spill.",desc:"A firm, travel-friendly balm for pinpoint application. Comfort exactly where you press it, nothing where you don't.",img:A('t-balm.webp'),bg:"#4A2E20"},
    {seg:'SPRAY',name:"Pain Relief Spray",lead:"Reach more. Rub less.",desc:"For broader or hard-to-reach areas. A light mist that covers more ground with none of the effort.",img:A('t-spray.webp'),bg:"#B4562F"},
    {seg:'STAY',name:"Pain Relief Patch",lead:"Hands-free care that keeps up.",desc:"Apply, forget, carry on. Steady, low-effort comfort that stays with you through the day.",img:A('t-patch.webp'),bg:"#8f4526"}
  ];
  var $=function(s){return document.querySelector(s)||document.createElement('div')};
  var sel=$('#selector'),vis=$('#therapyVisual'),info=$('#therapyInfo'),sec=$('#therapy'),imgs=[],cur=0;
  THERAPIES.forEach(function(t,i){
    var b=document.createElement('button');b.type='button';b.className='seg'+(i===0?' active':'');b.textContent=t.seg;
    b.setAttribute('role','tab');b.setAttribute('aria-selected',i===0?'true':'false');
    b.onclick=function(){setTherapy(i)};sel.appendChild(b);
    var im=document.createElement('img');im.src=t.img;im.alt="Dr. D'Souza's "+t.name.replace('\u2011','-');if(i===0)im.className='on';else im.loading='lazy';
    vis.appendChild(im);imgs.push(im);
  });
  function setTherapy(i){
    if(i===cur)return;cur=i;var t=THERAPIES[i];
    document.querySelectorAll('.seg').forEach(function(s,j){s.classList.toggle('active',j===i);s.setAttribute('aria-selected',j===i?'true':'false')});
    imgs.forEach(function(im,j){im.classList.toggle('on',j===i)});
    sec.style.background=t.bg;
    info.classList.add('fading');
    setTimeout(function(){
      $('#tStep').textContent=t.seg;$('#tName').textContent=t.name;$('#tLead').textContent=t.lead;$('#tDesc').textContent=t.desc;
      info.classList.remove('fading');
    },300);
  }
  var els=document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{threshold:.12});
  els.forEach(function(e){io.observe(e)});
})();
})();
