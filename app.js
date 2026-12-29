const KEY='dasdecor';
let db={items:[],events:[]};
try{db=JSON.parse(localStorage.getItem(KEY))||db}catch(e){}
let tab='events';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){alert('መረጃው አልተቀመጠም')}};
const uid=()=>Date.now().toString(36);
const item=id=>db.items.find(i=>i.id===id);
const total=e=>Object.entries(e.qty).reduce((s,[id,q])=>s+q*(item(id)?.price||0),0)+e.transport;
function span(e){const t=x=>Date.parse(e.date+'T'+x)/60000;let a=t(e.start),b=t(e.end);if(b<=a)b+=1440;return[a,b]}
function shortages(e){
 const[a,b]=span(e),over=db.events.filter(x=>{const[c,d]=span(x);return c<b&&a<d});
 return Object.keys(e.qty).map(id=>{const i=item(id);if(!i)return;const need=over.reduce((s,x)=>s+(x.qty[id]||0),0);
  if(need>i.stock)return `${i.name}: ${need-i.stock} ይጎድላል`}).filter(Boolean)}
function listText(e){return `${e.client} | ${e.date} ${e.start}-${e.end}\n${e.venue}\n`+Object.entries(e.qty).map(([id,q])=>`• ${item(id)?.name}: ${q}`).join('\n')}
function send(text){if(navigator.share)navigator.share({text}).catch(()=>{});else navigator.clipboard.writeText(text).then(()=>alert('ተቀድቷል'))}
const field=(n,p,t='text',v='',x='required')=>`<input name="${n}" type="${t}" placeholder="${p}" aria-label="${p}" value="${esc(v)}" ${x}>`;
function render(){
 $('#n').innerHTML=[['events','ዝግጅቶች'],['items','እቃዎች'],['more','ቅንብር']].map(([k,l])=>`<button data-tab="${k}" ${k===tab?'aria-current="page"':''}>${l}</button>`).join('');
 const m=$('#m');
 if(tab==='items')m.innerHTML=`<h2>እቃ ጨምር</h2><form id="itemF">${field('name','የእቃ ስም')}${field('stock','ብዛት','number','','required min="0"')}${field('price','የአንዱ ዋጋ (ብር)','number','','required min="0"')}<button>እቃውን አስቀምጥ</button></form>`+db.items.map(i=>`<article><b>${esc(i.name)}</b><br>${i.stock} ፍሬ፣ ${i.price} ብር<div class="r"><button class="s" data-edit="${i.id}">ቀይር</button></div></article>`).join('');
 else if(tab==='events')m.innerHTML=`<button data-new>አዲስ ዝግጅት</button>`+([...db.events].sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)).map(e=>`<article><b>${esc(e.client)}</b><br>${e.date}፣ ${e.start} እስከ ${e.end}<br>${esc(e.venue)}፣ ${esc(e.phone)}<br>ዋጋ ${total(e)} ብር፣ ቀሪ ${total(e)-e.paid} ብር${shortages(e).map(s=>`<div class="w">${esc(s)}</div>`).join('')}<div class="r"><button class="s" data-open="${e.id}">ቀይር</button><button class="s" data-crew="${e.id}">ለሰራተኛ ላክ</button><button class="s" data-quote="${e.id}">ዋጋ ላክ</button></div></article>`).join('')||'<p>ገና ዝግጅት የለም። መጀመሪያ እቃዎችን መዝግብ።</p>');
 else m.innerHTML=`<h2>መጠባበቂያ</h2><button data-export>መረጃውን አውርድ</button><p>ከፋይል መልስ (አሁን ያለውን ይተካል)</p><input type="file" id="imp" accept=".json">`;
}
function eventForm(e={qty:{}}){
 $('#m').innerHTML=`<form id="eventF" data-id="${e.id||''}">${field('client','የደንበኛ ስም','text',e.client)}${field('phone','ስልክ','tel',e.phone)}${field('venue','ቦታ','text',e.venue)}${field('date','ቀን','date',e.date)}<div class="r">${field('start','መጀመሪያ','time',e.start)}${field('end','መጨረሻ','time',e.end)}</div><h2>እቃዎች (ብዛት)</h2>${db.items.map(i=>`<label class="r">${esc(i.name)}${field('q_'+i.id,'0','number',e.qty[i.id],'min="0"')}</label>`).join('')}<h2>ክፍያ (ብር)</h2>${field('transport','ትራንስፖርት','number',e.transport,'min="0"')}${field('paid','የተከፈለ','number',e.paid,'min="0"')}<button>ዝግጅቱን አስቀምጥ</button>${e.id?'<button type="button" class="s" data-del>ዝግጅቱን ሰርዝ</button>':''}</form>`}
document.addEventListener('submit',ev=>{ev.preventDefault();const f=ev.target,d=Object.fromEntries(new FormData(f));
 if(f.id==='itemF'){const o={id:f.dataset.id||uid(),name:d.name,stock:+d.stock,price:+d.price};const n=db.items.findIndex(i=>i.id===o.id);n<0?db.items.push(o):db.items[n]=o}
 else{const o={id:f.dataset.id||uid(),client:d.client,phone:d.phone,venue:d.venue,date:d.date,start:d.start,end:d.end,transport:+d.transport,paid:+d.paid,qty:{}};
  db.items.forEach(i=>{if(+d['q_'+i.id]>0)o.qty[i.id]=+d['q_'+i.id]});const n=db.events.findIndex(e=>e.id===o.id);n<0?db.events.push(o):db.events[n]=o}
 save();render()});
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset,find=id=>db.events.find(e=>e.id===id);
 if(d.tab){tab=d.tab;render()}
 else if('new' in d)eventForm();
 else if(d.open)eventForm(find(d.open));
 else if(d.edit){const i=item(d.edit),f=$('#itemF');f.dataset.id=i.id;for(const k of['name','stock','price'])f[k].value=i[k];scrollTo(0,0)}
 else if('del' in d){if(confirm('ይሰረዝ?')){db.events=db.events.filter(e=>e.id!==$('#eventF').dataset.id);save();render()}}
 else if(d.crew)send(listText(find(d.crew)));
 else if(d.quote){const e=find(d.quote);send(`Das Decor\n${listText(e)}\nጠቅላላ ዋጋ: ${total(e)} ብር`)}
 else if('export' in d){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(db)],{type:'application/json'}));a.download='das-decor-backup.json';a.click()}
});
document.addEventListener('change',async ev=>{if(ev.target.id!=='imp')return;try{const x=JSON.parse(await ev.target.files[0].text());if(!Array.isArray(x.items)||!Array.isArray(x.events))throw 0;db=x;save();alert('ተመልሷል')}catch(e){alert('ፋይሉ ትክክል አይደለም')}});
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
render();
