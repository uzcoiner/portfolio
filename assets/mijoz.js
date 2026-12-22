const stages=t(['Yangi','Muzokara','Yakunlangan'],['New','Negotiation','Won']);
const fields=t(['Mijoz','Aloqa','Buyurtma','Qiymat (UZS)','Bosqich','Keyingi aloqa','Izoh'],['Customer','Contact','Order','Value (UZS)','Stage','Follow-up','Notes']);
const today=new Date().toLocaleDateString('sv-SE');
const data=read({own:[],demo:[
 ['Atlas Studio','Branding',4200000,0],['Orzu Tech','CRM',8200000,0],['Meros','IT support',3300000,1],['Silk Road','ERP',17500000,1],['Zamin','Hosting',2900000,2]
].map(([name,order,value,stage])=>({name,order,value,stage,contact:name.split(' ')[0].toLowerCase()+'@example.com',date:stage===2?'':today,note:''}))});
let deals=data.demo,drag=null;
const save=()=>{store(data);draw();};
function edit(i){
 const d=deals[i]||{stage:0};
 form(i===undefined?t('Yangi bitim','New deal'):t('Bitimni tahrirlash','Edit deal'),
 field('name',fields[0],d.name,'text','required')+field('contact',fields[1],d.contact)+field('order',fields[2],d.order,'text','required')+
 field('value',fields[3],d.value,'number','min="0" max="999999999999" required')+
 select('stage',fields[4],stages,d.stage)+field('date',fields[5],d.date,'date')+field('note',fields[6],d.note)+
 (i===undefined?'':button('remove',t('Bitimni o‘chirish','Delete deal'))),v=>{
  if(!v.name||!v.order)return t('Ism va buyurtmani kiriting.','Enter name and order.');
  v.stage=+v.stage;v.value=+v.value;
  if(i===undefined)deals.unshift(v);else deals[i]=v;
  $('q').value='';save();
 });
 if($('remove'))$('remove').onclick=()=>{
  if(confirm(t('Bitim o‘chirilsinmi?','Delete this deal?'))){deals.splice(i,1);$('modal').close();save();}
 };
}
app.innerHTML=heading(t('Bitimlar','Sales pipeline'),`<select id="mode" aria-label="Mode">${options([t('Namuna','Sample'),t('Shaxsiy bitimlar','Personal deals')])}</select>`+button('add',t('+ Bitim','+ Deal'),true))+
 `<p>${t('Kartani boshqa ustunga suring yoki bosqichni tanlang. Yozuvlar shu brauzerda saqlanadi.','Drag a card or choose a stage. Records are stored in this browser.')}</p>
 <div id="stats"></div><div class="row" style="margin-top:22px"><input type="search" id="q" placeholder="${t('Mijoz yoki buyurtma…','Customer or order…')}">${button('csv','↓ CSV')}</div><div class="columns" id="board"></div>`;
function draw(){
 const filter=$('q').value.toLowerCase().trim();
 const visible=deals.filter(d=>[d.name,d.contact,d.order,d.note].join(' ').toLowerCase().includes(filter));
 const won=visible.filter(d=>d.stage===2);
 $('stats').innerHTML=metrics([[t('Ochiq bitimlar · UZS','Open value · UZS'),num(sum(visible,x=>x.stage<2?x.value:0))],[t('Yakunlangan · UZS','Won · UZS'),num(sum(won,x=>x.value))],[t('Aloqa vaqti keldi','Follow-ups due'),visible.filter(d=>d.stage<2&&d.date&&d.date<=today).length]]);
 $('board').innerHTML=stages.map((name,i)=>{
  const group=visible.filter(d=>d.stage===i);
  return `<section data-stage="${i}"><div class="row"><h2>${name}</h2><small>${group.length}</small></div><p>${num(sum(group,d=>d.value))} UZS</p>${group.map(d=>`<div class="deal" draggable="true" data-id="${deals.indexOf(d)}">
  <div class="row"><h3>${esc(d.name)}</h3><button>${t('Tahrir','Edit')}</button></div><p>${esc(d.order)}<br>${esc(d.contact)}</p>
  <strong class="accent">${num(d.value)} UZS</strong><p>${esc(d.note)}</p>
  ${d.date&&i!==2?`<p class="${d.date<=today?'bad':''}">${fields[5]} · ${esc(d.date)}</p>`:''}
  <select aria-label="${esc(d.name)} · ${fields[4]}">${options(stages,i)}</select></div>`).join('')}</section>`;
 }).join('');
 for(const card of document.querySelectorAll('.deal')){
  const id=+card.dataset.id;
  card.querySelector('button').onclick=()=>edit(id);
  card.querySelector('select').onchange=e=>{deals[id].stage=+e.target.value;save();};
  card.ondragstart=e=>{drag=id;e.dataTransfer.setData('text/plain',String(id));};
  card.ondragend=()=>{drag=null;document.querySelectorAll('.over').forEach(el=>el.classList.remove('over'));};
 }
 for(const col of document.querySelectorAll('[data-stage]')){
  col.ondragover=e=>{e.preventDefault();col.classList.add('over');};
  col.ondragleave=()=>col.classList.remove('over');
  col.ondrop=e=>{e.preventDefault();if(drag!==null){deals[drag].stage=+col.dataset.stage;drag=null;save();}};
 }
 $('csv').onclick=()=>download([fields,...visible.map(d=>[d.name,d.contact,d.order,d.value,stages[d.stage],d.date,d.note])]);
}
$('q').oninput=draw;
$('mode').onchange=e=>{deals=+e.target.value?data.own:data.demo;$('q').value='';draw();};
$('add').onclick=()=>edit();
draw();
