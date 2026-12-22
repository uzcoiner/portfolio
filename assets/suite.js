const $=id=>document.getElementById(id);
const page=document.body.dataset.app;
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=x=>Number(x).toLocaleString('en-US',{maximumFractionDigits:2}).replaceAll(',',' ');
const sum=(items,fn)=>items.reduce((a,b,i)=>a+fn(b,i),0);
const apps=[
 ['finance','Oqim','#c0f870',t('Shaxsiy moliya','Personal finance'),t('Kirim va chiqimlarni solishtiring. Jamg‘arma ulushi va xarajatlar tarkibini kuzating.','Track income, spending patterns and your monthly savings rate.')],
 ['savdo','Savdo','#ffb881',t('Ombor va savdo','Inventory & sales'),t('Omborga mahsulot kiriting, sotuvni qayd eting va yalpi foydani hisoblang.','Receive stock, log sales and measure gross profit.')],
 ['mijoz','Mijoz','#b7a1ff',t('Mijozlar va bitimlar','Customer relations'),t('Mijozlar bilan muzokaralarni birinchi aloqadan yakuniy bitimgacha boshqaring.','Move customer deals from the first conversation to a closed sale.')],
 ['nexus','Nexus','#65d9ed',t('Tizim monitoringi','System monitoring'),t('Server yuklamasi, uzluksiz ishlash va ogohlantirishlarni kuzating.','Inspect resource trends, uptime and alerts across a fleet of servers.')],
 ['data','Data AI','#ffa8c9',t('Ma’lumotlar tahlili','Business intelligence'),t('Excel yoki CSV yuklang. Tendensiyalarni toping va PDF hisobot tayyorlang.','Explore trends in Excel or CSV data and print a PDF report.')]
];
const catalog=page==='projects';
const info=apps.find(a=>a[0]===page);
const title=t('Loyihalar','Projects');
const back=catalog?'index.html?lang='+lang+'#projects':'projects.html?lang='+lang;
document.querySelector('header').innerHTML=`<a href="${back}">← ${catalog?'Portfolio':title}</a><strong>${catalog?'Sardor Hoji':info[1]}</strong><div id="prefs"></div>`;
document.title=(catalog?title:info[1])+' · Sardor Hoji';
const app=$('app');
function heading(sub,actions=''){
 return `<div class="row title"><div><small>${info[1].toUpperCase()} / ${info[3]}</small><h1>${sub}</h1></div><div class="tools">${actions}</div></div>`;
}
const metrics=items=>`<div class="metrics">${items.map(([k,v])=>`<section><p>${k}</p><strong>${v}</strong></section>`).join('')}</div>`;
const button=(id,label,primary=false)=>`<button type="button" id="${id}" class="${primary?'primary':''}">${label}</button>`;
const options=(values,selected)=>values.map((v,i)=>`<option value="${i}" ${i===selected?'selected':''}>${esc(v)}</option>`).join('');
const field=(key,label,value='',type='text',attrs='')=>`<label>${label}<input name="${key}" value="${esc(value)}" type="${type}" ${attrs} ${type==='text'?'maxlength="90"':''}></label>`;
const select=(key,label,values,selected=0)=>`<label>${label}<select name="${key}">${options(values,selected)}</select></label>`;
function form(title,fields,save){
 const modal=$('modal');
 modal.innerHTML=`<form><div class="row"><h2>${title}</h2>${button('close','×')}</div>${fields}<p role="alert"></p><button class="primary">${t('Saqlash','Save')}</button></form>`;
 $('close').onclick=()=>modal.close();
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  const values=Object.fromEntries(new FormData(e.target));
  for(const key in values) values[key]=values[key].trim();
  const error=save(values);
  if(error) modal.querySelector('p').textContent=error;
  else modal.close();
 };
 modal.showModal();
}
let timeout;
function toast(message){
 $('toast').textContent=message;clearTimeout(timeout);
 timeout=setTimeout(()=>$('toast').textContent='',4500);
}
const key='sardor-'+page+'-v1';
function read(fallback){
 try{return JSON.parse(localStorage.getItem(key))??fallback;}catch{return fallback;}
}
function store(state){
 try{localStorage.setItem(key,JSON.stringify(state));}
 catch{toast(t('Yozuvlar faqat shu seansda saqlanadi.','Changes only last for this session.'));}
}
function download(rows){
 const lines=rows.map(row=>row.map(v=>'"'+(typeof v==='string'&&/^\s*[=+@-]/.test(v)?"'":"")+String(v).replaceAll('"','""')+'"').join(',')).join('\r\n');
 const a=document.createElement('a');
 a.download=page+'.csv';a.href=URL.createObjectURL(new Blob(['\ufeff'+lines],{type:'text/csv;charset=utf-8'}));a.click();
 setTimeout(()=>URL.revokeObjectURL(a.href),1500);
}
function line(values,cap=Math.max(...values),min=Math.min(0,...values)){
 const points=values.map((v,i)=>`${i*400/Math.max(values.length-1,1)},${105-98*(v-min)/(cap-min||1)}`).join(' ');
 return `<svg class="chart" viewBox="0 0 400 112" preserveAspectRatio="none" aria-hidden="true"><polygon points="0,112 ${points} 400,112" fill="currentColor" opacity=".09"/><polyline points="${points}" fill="none" stroke="currentColor" stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
}
if(catalog){
 const tech=['JavaScript · CSV','ERP · CSV','CRM · Kanban','Python · psutil','ExcelJS · Papa Parse'];
 app.innerHTML=`<div class="title cataloghead"><small>01 — 05 / SARDOR HOJI</small><h1>${title}</h1></div><div class="cases">${apps.map(([url,name,color,cat,desc],i)=>`
 <article style="--accent:${color}">
 <button class="shot" data-tour="${url}" aria-label="${name} · ${t('Videoqo‘llanma','Video guide')}">
 <img width="1280" height="720" src="assets/media/${url}.jpg" alt="${name}"><span>▶ &nbsp; 0:${[49,49,48,48,50][i]}</span></button>
 <div class="description"><small>0${i+1} / ${cat}</small><h2>${name}</h2><p>${desc}</p><div class="stack">${tech[i]}</div>
 <div class="tools"><a class="primary chip" href="${url}.html?lang=${lang}">${t('Ilovani ochish','Open app')} ↗</a><button data-tour="${url}">▷ ${t('Videoqo‘llanma','Watch guide')}</button></div></div></article>`).join('')}</div>`;
}else document.documentElement.style.setProperty('--accent',info[2]);
preferences($('prefs'));
