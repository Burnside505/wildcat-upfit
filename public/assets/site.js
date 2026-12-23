(()=>{
'use strict';
const services=[{"title":"Service bodies","q":"Service body","id":"service-bodies","desc":"Lockable storage for your tools, with the center bed open for larger gear.","alt":"White utility truck with side storage compartments and an open cargo bed","long":"Wildcat Upfit installs service bodies on work trucks in San Antonio. Keep hand tools and small parts in lockable side compartments and leave the center bed open for bulky gear.","job":"I make service calls and want my tools within reach from outside the truck.","best":"A service body puts lockable compartments along the sides so you can grab tools from the ground.","option":["Side compartments","Drawers and dividers","Ladder rack","Work lighting"],"detail":"What’s the largest item you need to lock up? Which tools come out at every stop?","vehicle":"2025 F-350, dual rear wheels","idea":"A field mechanic might keep hand tools on the curb side and leave room in the bed for a generator.","fit":"Cab-to-axle length and rear wheel setup, if known.","name":"Service truck bodies","question":"Which tools belong on the curb side?","answer":"List the tools you grab at every stop. For a mobile mechanic, a socket set might need a shallow drawer near the curb, while a generator stays in the center bed. Measure the largest case before choosing a compartment."},{"title":"Van upfits","q":"Van upfit","id":"van-upfits","desc":"Shelves, bins and racks for a van that works like a mobile shop.","alt":"Open cargo van with fitted shelving, drawers and an unobstructed aisle","long":"Wildcat Upfit outfits cargo vans in San Antonio with shelving, partitions, storage and ladder racks. Plan the layout around the door you open most often.","job":"I carry tools and small parts that need to stay organized and out of the weather.","best":"An enclosed van keeps parts covered and leaves room to organize shelves around the tools you reach for most.","option":["Shelving and bins","Cab partition","Ladder rack","Flooring"],"detail":"What trade are you in? Which tools, parts or materials need a dedicated spot?","vehicle":"Transit 250, high roof, 148″","idea":"An HVAC crew might place fittings by the sliding door, with larger cases accessible from the rear.","fit":"Roof height, wheelbase and the doors your team uses most.","name":"Commercial van upfits","question":"What shelving layout works for a service van?","answer":"Walk through the first five minutes of a call. An electrician might reach testers and small fittings through the sliding door, with longer conduit and bulky cases loaded from the rear. Allow room for the largest piece of equipment you roll in."},{"title":"Flatbeds","q":"Flatbed","id":"flatbeds","desc":"An open deck for hauling equipment and loading from the side or rear.","alt":"White work truck with a black steel platform bed and cab guard","long":"Wildcat Upfit builds flatbed trucks in San Antonio for crews hauling equipment and materials. Start with the largest load, how you secure it and whether you need access from the side or rear.","job":"I haul long or oversized materials and need side or rear access for loading.","best":"An open flatbed gives you room for bulky loads and access from more than one side.","option":["Cab guard","Tie-down points","Underbody boxes","Removable sides"],"detail":"What are the dimensions and weight of a typical load? How do you load it?","vehicle":"Ram 4500, regular cab","idea":"A fencing crew might carry long posts on the deck and keep straps and smaller tools in underbody boxes.","fit":"Chassis, preferred deck size and how you load materials.","name":"Flatbed truck bodies","question":"What should I measure for a flatbed?","answer":"Measure the longest and widest loads, then note where a forklift or trailer needs access. A fencing crew may want a clear side edge for bundles of posts and an underbody box for straps. Include your hitch and trailer details when you request a quote."}];
const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)],on=(id,fn)=>$(id)?.addEventListener('click',fn);
const txt=(id,v)=>$(id).textContent=v;
function menu(open){
 $('mainnav').classList.toggle('open',open);
 $('hamb').setAttribute('aria-expanded',String(open))
}
on('hamb',()=>menu(!$('mainnav').classList.contains('open')));
document.addEventListener('click',e=>{if(!e.target.closest('#hamb'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('mainnav').classList.contains('open')){menu(false);$('hamb').focus()}});
function show(id){
 menu(false);
 for(const d of all('dialog[open]'))if(d!==$(id))d.close();
 const trigger=document.activeElement;
 const spot=trigger&&trigger.getBoundingClientRect?trigger.getBoundingClientRect().top+window.scrollY-130:64;
 $(id).style.setProperty('--spot',Math.max(30,Math.min(spot,document.documentElement.scrollHeight-850))+'px');
 if(!$(id).open)$(id).showModal();
 $(id).scrollTop=0
}
all('[data-close]').forEach(x=>x.addEventListener('click',()=>x.closest('dialog').close()));
all('dialog').forEach(d=>d.addEventListener('click',e=>{
 if(e.target!==d)return;
 const b=d.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)d.close()
}));
function details(i){
 const t=services[i];
 $('bigPhoto').className='photo p'+i;
 $('bigPhoto').setAttribute('aria-label',t.alt);
 txt('detailTitle',t.title);txt('summary',t.long);txt('fit',t.fit);txt('example',t.idea);
 $('point').replaceChildren(...t.option.map(a=>{const li=document.createElement('li');li.textContent=a;return li}));
 $('quoteThis').onclick=()=>start(i);
 show('detail')
}
all('[data-detail]').forEach(el=>el.addEventListener('click',()=>details(Number(el.dataset.detail))));
if($('finderBtn'))on('finderBtn',()=>show('finder'));
const choices=all('[data-need]');
choices.forEach(el=>el.addEventListener('click',()=>{
 choices.forEach(x=>{x.classList.toggle('selected',x===el);x.setAttribute('aria-pressed',String(x===el))});
 const i=Number(el.dataset.need),t=services[i];
 $('unsure').hidden=true;$('match').hidden=false;
 txt('suggestion',t.title);txt('matchText',t.best);
 $('matchQuote').onclick=()=>start(i);
 $('matchDetail').onclick=()=>details(i);
 $('match').scrollIntoView({block:'nearest'})
}));
const saved=services.map(()=>new Set());
const draft={};
let current=services.length,previous='',subject='';
function features(){
 draft[current]=$('notes').value;
 current=Number($('type').value);
 const t=services[current];
 $('notes').value=draft[current]||'';
 $('features').hidden=!t;
 txt('hint',t?t.detail:'What do you carry, how do you load it and what would you change about your current setup?');
 $('vehicle').placeholder=t?t.vehicle:'If known';
 $('choices').replaceChildren(...(t?t.option:[]).map(opt=>{
 const box=document.createElement('input'),label=document.createElement('label');
 box.type='checkbox';box.checked=saved[current].has(opt);
 const group=saved[current];
 box.addEventListener('change',()=>box.checked?group.add(opt):group.delete(opt));
 label.append(box,opt);return label
 }))
}
function start(index){
 if(index!==undefined)$('type').value=String(index);
 features();$('compose').hidden=false;$('review').hidden=true;
 txt('status','');$('quoteTitle').innerHTML='Get a quote<span>.</span>';show('quote')
}
all('[data-quote]').forEach(b=>b.addEventListener('click',()=>start(b.dataset.quote===''?undefined:Number(b.dataset.quote))));
$('type').addEventListener('change',features);
const val=id=>$(id).value.trim();
 $('graphics').addEventListener('change',()=>{$('wrapDetails').hidden=!val('graphics')});
 document.querySelectorAll('[data-wrap]').forEach(b=>b.addEventListener('click',()=>{
  if(!val('graphics'))$('graphics').value='Help me choose a wrap';
  $('wrapDetails').hidden=false;
  start(b.dataset.wrap===''?undefined:Number(b.dataset.wrap))
 }));
function build(){
 const t=services[current],n=val('count'),name=t?t.q:'Truck or van upfit';
 subject='Quote request – '+name+' ('+n+' vehicle'+(n==='1'?'':'s')+')';
 const rows=['Hi David,','',t?'Could you quote the following upfit?':'Could you help me choose an upfit and provide a quote?','',
 'Upfit: '+(t?name:'Please recommend a setup'),'Vehicles: '+n,'Vehicle source: '+val('owned')];
 if(val('vehicle'))rows.push('Vehicle details: '+val('vehicle'));
 if(t&&saved[current].size)rows.push('Options: '+[...saved[current]].join(', '));
 if(val('graphics'))rows.push('Graphics: '+val('graphics')+(val('art')?' – '+val('art'):''));
 if(val('notes'))rows.push('Job details: '+val('notes'));
 if(val('timing'))rows.push('Timing: '+val('timing'));
 rows.push('','Thank you'+(val('who')?',':'!'));
 if(val('who'))rows.push(val('who'));
 return rows.join('\n')
}
const lead=$('lead'),request=$('request');
const posted=!!lead.querySelector('input[name="form-name"][value="wildcat-quote"]')&&location.protocol==='https:';
if(posted){
 $('reply').disabled=false;$('reply').hidden=false;$('submitBox').hidden=false;
 txt('alternate','Prefer email or need to attach photos? Open the draft in your email app.');
 $('send').classList.add('clear')
}
let pending=false,last='';
function sync(){
 const old=last&&last===JSON.stringify([...new FormData(lead)]);
 request.disabled=!!(pending||old||!val('message'));
 request.textContent=pending?'Sending…':old?'Request received':'Send quote request';
 txt('formNote',old?'Thank you. Your request has been received.':'')
}
lead.addEventListener('input',sync);
lead.addEventListener('submit',async e=>{
 e.preventDefault();
 if(!posted||pending||!val('message'))return;
 const form=new FormData(lead),key=JSON.stringify([...form]);
 if(last===key||form.get('bot-field'))return;
 pending=true;sync();$('edit').disabled=true;
 try{
  const res=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(form).toString()});
  if(!res.ok)throw Error();
  last=key;pending=false;sync()
 }catch(err){
  pending=false;sync();txt('formNote','We could not confirm receipt. Your details are still here. Please email david@wildcatupfit.com using the draft below.')
 }finally{$('edit').disabled=false}
});
function updateLink(){
 const link='mailto:david@wildcatupfit.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(val('message').replace(/\r?\n/g,'\r\n'));
 $('send').href=link;
 $('send').hidden=!val('message');
 if(!posted)txt('status',link.length>1950?'This is a long email. Copy the request first in case your email app shortens it.':'')
}
$('compose').addEventListener('submit',e=>{
 e.preventDefault();
 let body=build();
 if(body!==previous){$('message').value=body;previous=body}
 $('compose').hidden=true;$('review').hidden=false;
 $('quoteTitle').innerHTML='Review request<span>.</span>';
 $('leadName').value=val('who');$('leadSource').value=val('owned');$('leadWrap').value=val('graphics')||'None requested';$('leadService').value=services[current]?.q||'Help me choose';updateLink();if(posted)sync();$('quote').scrollTop=0;$(posted?'email':'message').focus({preventScroll:true});if(!posted)$('message').setSelectionRange(0,0)
});
$('message').addEventListener('input',updateLink);
on('edit',()=>{start();$('type').focus()});
on('copyMsg',async()=>{
 const field=$('message');
 if(!field.value.trim()){txt('status','Enter a message to copy.');return}
 try{await navigator.clipboard.writeText(field.value);txt('status','Request copied. Paste it into an email to David.')}
 catch(err){field.focus();field.select();let ok=false;
 try{ok=document.execCommand('copy')}catch(e){}
 txt('status',ok?'Request copied. Paste it into an email to David.':'Message selected. Use Copy, then paste it into your email.')}
});
})();