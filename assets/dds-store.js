/* Shared store behaviour: product lookups, bag, menu. */
(function(){
  var D=window.DDS,H={roll:'pain-relief-roll-on',oil:'pain-relief-oil',balm:'pain-relief-balm',spray:'pain-relief-spray',patch:'pain-relief-patch'};
  D.p=function(id){return D.products[id]||null};
  D.any=Object.keys(D.products).length>0;
  D.href=function(id){var p=D.p(id);return p?p.url:'/collections/pain-therapy'};
  D.img=function(id,fallback){var p=D.p(id);return p&&p.image?p.image:fallback};
  D.price=function(id){var p=D.p(id);return p&&p.price>0?(p.varies?'From ':'')+p.money:'Price on confirmation'};
  D.size=function(id,fallback){var p=D.p(id);return p&&p.size?p.size:fallback};
  /* A product without a price can never be added to the bag from the design. */
  D.buyable=function(id){var p=D.p(id);return !!(p&&p.available&&p.price>0)};
  /* Before any product is published show the full approved range, afterwards only what is published. */
  D.launching=function(list,key){return D.any?list.filter(function(x){return D.p(key(x))}):list};

  var toast=document.getElementById('ddsToast'),tt;
  function say(msg,link){
    toast.textContent=msg;
    if(link){var a=document.createElement('a');a.href='/cart';a.textContent='View bag';toast.appendChild(a)}
    toast.classList.add('show');clearTimeout(tt);tt=setTimeout(function(){toast.classList.remove('show')},4200);
  }
  function add(btn){
    var id=btn.dataset.variant;if(!id||btn.disabled)return;
    var q=document.getElementById('pQty'),qty=q&&document.body.classList.contains('t-product')?+q.value||1:1;
    btn.disabled=true;
    fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({items:[{id:+id,quantity:qty}]})})
      .then(function(r){return r.json().then(function(j){if(!r.ok)throw new Error(j.description||j.message);return fetch('/cart.js')})})
      .then(function(r){return r.json()})
      .then(function(c){var n=document.getElementById('cartCount');if(n){n.textContent=c.item_count;n.classList.add('bump');setTimeout(function(){n.classList.remove('bump')},300)}say((btn.dataset.n||'Item')+' added to bag.',true)})
      .catch(function(e){say(e&&e.message&&e.message.length<140?e.message:'Could not add this to your bag. Please try again.')})
      .then(function(){btn.disabled=false});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest('.js-add');if(b){e.preventDefault();add(b);return}
    var c=e.target.closest('.js-cookie-settings');if(c){e.preventDefault();if(window.privacyBanner&&window.privacyBanner.showPreferences)window.privacyBanner.showPreferences();else location.href='/pages/privacy-policy'}
  });

  var m=document.getElementById('mobmenu'),b=document.getElementById('burger'),x=document.getElementById('mobclose');
  function menu(o){if(!m)return;m.classList.toggle('open',o);m.inert=!o;b.setAttribute('aria-expanded',o);(o?x:b).focus()}
  if(m&&b&&x){b.addEventListener('click',function(){menu(true)});x.addEventListener('click',function(){menu(false)});
    m.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open'))menu(false)})}

  /* keep the WhatsApp button above the sticky buy bars */
  var wa=document.getElementById('waFloat');
  if(wa){var place=function(){var off=0;['stickyBuy','mobSticky'].forEach(function(id){var el=document.getElementById(id);if(!el||getComputedStyle(el).display==='none')return;var r=el.getBoundingClientRect();if(r.top<innerHeight-2&&r.bottom>0)off=Math.max(off,innerHeight-r.top)});wa.style.bottom=(off?off+14:(innerWidth<=768?16:20))+'px'};
    addEventListener('scroll',place,{passive:true});addEventListener('resize',place);setInterval(place,600);place()}
})();
