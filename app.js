(function(){
'use strict';
var PHONE='917522816094';
var MAP='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Underground Gym & Fitness, Gagar Garh, Dhanghta, Sant Kabir Nagar, Uttar Pradesh');
var FAC=[['🏋️','Modern & Imported Machines'],['🔥','Dedicated Cardio & Strength Zone'],['🎓','Certified & Experienced Trainers'],['🥗','Personal Training & Diet Plans'],['❄️','Fully Air-Conditioned Space'],['🚿','Separate Changing Room'],['✨','Clean & Hygienic Environment'],['🎵','Music System'],['🅿️','Ample Parking Space']];
var PHOTOS=['gym-1.jpg','gym-2.jpg','gym-3.jpg','gym-4.jpg','gym-5.jpg','gym-6.jpg']; // replace files in /gallery with your real photos

function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function toast(m){var t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(function(){t.classList.remove('show')},2600)}
function waLink(msg){return 'https://wa.me/'+PHONE+'?text='+encodeURIComponent(msg)}

// Build facilities and gallery
$('#facList').innerHTML=FAC.map(function(f){return '<div class="card"><div class="ic">'+f[0]+'</div><b>'+f[1]+'</b></div>'}).join('');
$('#galList').innerHTML=PHOTOS.map(function(p,i){return '<img loading="lazy" src="gallery/'+p+'" alt="Underground Gym photo '+(i+1)+'">'}).join('');
$$('[data-map]').forEach(function(a){a.href=MAP});
$$('[data-wa]').forEach(function(a){a.href=waLink(a.getAttribute('data-wa'));a.target='_blank';a.rel='noopener'});

// Router
var drawer=$('#drawer'),scrim=$('#scrim'),btn=$('#menuBtn');
function menu(open){drawer.classList.toggle('open',open);scrim.classList.toggle('open',open);btn.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)}
btn.onclick=function(){menu(!drawer.classList.contains('open'))};scrim.onclick=function(){menu(false)};
function route(){
  var id=(location.hash||'#home').slice(1);if(!$('[data-page="'+id+'"]'))id='home';
  $$('.page').forEach(function(p){p.classList.toggle('active',p.dataset.page===id)});
  $$('.tabs a').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+id)});
  menu(false);window.scrollTo(0,0);
  if(id==='facilities')$$('.fac .card').forEach(function(c,i){c.classList.remove('show');setTimeout(function(){c.classList.add('show')},80*i+60)});
}
window.addEventListener('hashchange',route);route();

// Open/closed status (uses the phone's clock; set to IST for gym timing)
function status(){
  var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kolkata',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());
  var h=+p.find(function(x){return x.type==='hour'}).value%24,m=+p.find(function(x){return x.type==='minute'}).value,t=h*60+m;
  var open=(t>=300&&t<540)||(t>=900&&t<1320),el=$('#status');
  el.className='pill '+(open?'open':'closed');
  el.textContent=open?'Open now':(t<300?'Closed · opens 5 AM':t<900?'Closed · opens 3 PM':'Closed · opens 5 AM');
}
status();setInterval(status,60000);

// Plan buttons preselect plan in form
$$('[data-plan]').forEach(function(a){a.addEventListener('click',function(){$('select[name=plan]').value=a.dataset.plan})});

// Enquiry form -> WhatsApp (no server; this is the real delivery path)
$('#joinForm').addEventListener('submit',function(e){
  e.preventDefault();var f=e.target,n=f.name,ph=f.phone,ok=true;
  [n,ph].forEach(function(i){i.classList.remove('bad')});
  if(!n.value.trim()){n.classList.add('bad');ok=false}
  if(!/^[0-9]{10}$/.test(ph.value.trim())){ph.classList.add('bad');ok=false}
  if(!ok){toast('Please enter your name and a 10-digit phone number');return}
  var msg='New membership enquiry\nName: '+n.value.trim()+'\nPhone: '+ph.value.trim()+(f.age.value?'\nAge: '+f.age.value:'')+'\nPlan: '+f.plan.value+'\nPreferred time: '+f.time.value+'\nGoal: '+f.goal.value;
  window.open(waLink(msg),'_blank');toast('Opening WhatsApp…');
});

// Lightbox
var lb=$('#lightbox');
$('#galList').addEventListener('click',function(e){if(e.target.tagName==='IMG'){$('img',lb).src=e.target.src;lb.classList.add('show')}});
lb.onclick=function(){lb.classList.remove('show')};

// Splash + SW
window.addEventListener('load',function(){setTimeout(function(){$('#splash').classList.add('off')},900)});
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('service-worker.js')});
})();
