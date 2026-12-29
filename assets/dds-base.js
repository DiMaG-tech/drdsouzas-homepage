/* Generated from the approved Dr. D'Souza's page design. Product data comes from Shopify (window.DDS). */
(function(){
const A=n=>DDS.assets[n]||'';
const $=s=>document.querySelector(s)||document.createElement('div'),$$=s=>[...document.querySelectorAll(s)];
$$('.qa').forEach(q=>{const b=q.querySelector('button');b.addEventListener('click',()=>{const o=q.classList.toggle('open');b.setAttribute('aria-expanded',o);});});
const fq=document.querySelector('#fq');if(fq){fq.addEventListener('input',()=>{const t=fq.value.trim().toLowerCase();let n=0;
  $$('.f-group').forEach(g=>{let gv=0;g.querySelectorAll('.qa').forEach(q=>{const m=!t||q.textContent.toLowerCase().includes(t);q.style.display=m?'':'none';if(m){gv++;n++;}if(t&&m)q.classList.add('open');if(!t)q.classList.remove('open');});g.style.display=gv?'':'none';});
  $('#fnone').style.display=n?'none':'block';});}
const side=document.querySelector('.side .on');if(side&&window.innerWidth<=900){side.scrollIntoView({inline:'center',block:'nearest'});window.scrollTo(0,0);}
})();
