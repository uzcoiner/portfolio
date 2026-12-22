const $ = id => document.getElementById(id);
document.querySelectorAll('[data-en]').forEach(el => el.textContent = t(el.textContent,el.dataset.en));
$('back').href='projects.html?lang='+lang;
$('back').textContent=t('← Loyihalar','← Projects');
preferences($('lang'));
$('search').placeholder = t('Izlash…','Search…');
const names = t(['Uy-joy','Oziq-ovqat','Transport','Xizmatlar','Boshqa','Maosh','Qo‘shimcha daromad'],
                ['Housing','Food','Transport','Services','Other','Salary','Side income']);
const colors = ['#c0f870','#b59aff','#74ddec','#ffb578','#f48db1'];
const months = t('Yan Fev Mar Apr May Iyn Iyl Avg Sen Okt Noy Dek','Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec').split(' ');
const money = n => new Intl.NumberFormat('en-US').format(n).replaceAll(',',' ');
const pad = n => String(n).padStart(2,'0');
const now = new Date();
const current = now.getFullYear()+'-'+pad(now.getMonth()+1);
function shift(key, delta) {
  const [year, month] = key.split('-').map(Number);
  const d = new Date(year, month-1+delta, 1);
  return d.getFullYear()+'-'+pad(d.getMonth()+1);
}
const label = key => months[Number(key.slice(5))-1]+' '+key.slice(0,4);
function element(tag,text,cls) {
  const e = document.createElement(tag);
  if(text != null) e.textContent = text;
  if(cls) e.className = cls;
  return e;
}

// Fixed sample amounts in UZS, anchored to the visitor's current month.
const sample = [];
[82,91,88,106,95,115,101,122,117,135,124,142,138].forEach((income,i) => {
  const key = shift(current,i-12);
  const amounts = [360, [162,208,180,240,177][i%5], 62+i*4, 98+i*2, [80,134,123,95][i%4], -750, 750-income*10];
  amounts.forEach((amount,k) => sample.push({
    date:key+'-'+pad(Math.min([3,12,15,17,20,1,10][k],i===12?now.getDate():31)),
    kind:k, value:-amount*10000, note:''
  }));
});
const storeKey='oqim-records-v1';
let own=[], saved=true, filtered=[];
try {
  const data=JSON.parse(localStorage.getItem(storeKey)||'[]');
  if(!Array.isArray(data)) throw Error();
  own=data;
} catch { saved=false; }
function persist(){
  try { localStorage.setItem(storeKey,JSON.stringify(own)); saved=true; }
  catch { saved=false; }
}
const demo=()=>$('mode').value==='demo';
const data=()=>demo()?sample:own;
const total=rows=>rows.reduce((sum,r)=>sum+r.value,0);
function stats(key) {
  const rows=data().filter(r=>r.date.startsWith(key));
  return {rows,inc:total(rows.filter(r=>r.value>0)),out:Math.abs(total(rows.filter(r=>r.value<0))),net:total(rows)};
}
function reset(key) {
  try { sessionStorage.setItem('oqim-view', JSON.stringify({mode:$('mode').value,key})); } catch {}
  const keys = new Set([current,key,...data().map(r=>r.date.slice(0,7))]);
  $('month').replaceChildren(...[...keys].sort().reverse().map(m=>new Option(label(m),m)));
  $('month').value=key;
  $('category').value='';
  $('search').value='';
  render();
}
function render(){
  const key=$('month').value;
  const {rows,inc,out,net}=stats(key);
  const prev=stats(shift(key,-1));
  $('notice').textContent=demo()?t('Namuna ma’lumotlari. Shaxsiy yozuvlaringiz alohida saqlanadi.','Sample data. Personal entries are stored separately.'):
    saved?t('Ma’lumotlar faqat shu brauzerda saqlanadi. Zaxira uchun CSV yuklab oling.','Stored only in this browser. Export a CSV for a backup.'):
    t('Saqlash imkoni yo‘q. Sahifani yopishdan oldin CSV yuklab oling.','Storage unavailable. Export CSV before leaving.');
  const change=(n,p)=>!prev.rows.length||!p?t('Taqqoslash uchun ma’lumot yo‘q','No comparison available'):
    ((n>p?'+':'')+((n-p)/p*100).toFixed(1)+'% '+t('· o‘tgan oyga nisbatan','vs last month'));
  const cards=[
    [t('Oylik farq','Monthly net'),net,inc?t('Daromaddan qolgan ulush','Savings rate')+' · '+(net/inc*100).toFixed(1)+'%':'UZS'],
    [t('↙ Daromad','↙ Income'),inc,change(inc,prev.inc)],
    [t('↗ Xarajat','↗ Expenses'),out,change(out,prev.out)]
  ];
  $('metrics').replaceChildren(...cards.map(([title,value,desc])=>{
    const card=element('article');
    card.append(element('b',title),element('strong',(value>0&&title===cards[0][0]?'+':'')+money(value)),element('p',desc));
    return card;
  }));
  drawBars(key);
  const parts=colors.map((color,i)=>({color,name:names[i],amount:-total(rows.filter(r=>r.kind===i))})).filter(p=>p.amount).sort((a,b)=>b.amount-a.amount);
  const ring=element('div',null,'ring');
  const center=element('strong',out?Math.round(parts[0].amount/out*100)+'%':'—');
  center.append(element('p',out?parts[0].name:t('Xarajat yo‘q','No expenses')));
  ring.append(center);
  $('mix').replaceChildren(ring);
  let start=0;
  const stops=parts.map(({color,name,amount})=>{
    const end=start+amount/out*100;
    const part=element('div',null,'part');
    part.style.setProperty('--dot',color);
    part.append(element('span',name),element('b',money(amount)),element('em',Math.round(amount/out*100)+'%'));
    $('mix').append(part);
    const stop=color+' '+start+'% '+end+'%';
    start=end;
    return stop;
  });
  ring.style.background=out?'conic-gradient('+stops.join(',')+')':'#333941';
  list();
}
function drawBars(key) {
  const size=Number($('range').value);
  const series=Array.from({length:size},(_,i)=>{
    const month=shift(key,i-size+1);
    return {month,...stats(month)};
  });
  const max=Math.max(1,...series.flatMap(s=>[s.inc,s.out]));
  $('bars').replaceChildren(...series.map(({month,inc,out},i)=>{
    const bar=element('button');
    const text=label(month)+' · ↙ '+money(inc)+' · ↗ '+money(out);
    bar.setAttribute('aria-label',label(month)+t(' daromad ',' income ')+inc+t(' xarajat ',' expenses ')+out);
    bar.onmouseenter=bar.onfocus=bar.onclick=()=>{$('detail').textContent=text;};
    if(i===size-1) $('detail').textContent=text;
    for(const n of [inc,out]){
      const col=element('i');
      col.style.height=(n/max*100)+'%';
      bar.append(col);
    }
    bar.append(element('span',size===12?month.slice(5):label(month).slice(0,3)));
    return bar;
  }));
}
function list() {
  const q=$('search').value.trim().toLowerCase();
  const cat=$('category').value;
  filtered=stats($('month').value).rows.filter(r=>
    (!cat||String(r.kind)===cat)&&[names[r.kind],r.note,r.date,String(Math.abs(r.value))].join(' ').toLowerCase().includes(q)
  ).sort((a,b)=>b.date.localeCompare(a.date));
  $('count').textContent=filtered.length+t(' ta · ',' entries · ')+money(total(filtered))+' UZS';
  $('csv').disabled=!filtered.length;
  $('records').replaceChildren(...filtered.map(r=>{
    const row=element('div',null,'entry');
    const title=element('div',r.note||names[r.kind]);
    title.append(element('small',r.date+(r.note?' · '+names[r.kind]:'')));
    row.append(title,element('b',(r.value>0?'+':'')+money(r.value),r.value<0?'negative':''));
    if(!demo()){
      const remove=element('button','×');
      remove.setAttribute('aria-label',t('O‘chirish','Delete')+' '+title.textContent);
      remove.onclick=()=>{
        if(!confirm(t('Yozuv o‘chirilsinmi?','Delete this entry?')))return;
        own=own.filter(x=>x!==r);
        persist();
        reset($('month').value);
      };
      row.append(remove);
    }
    return row;
  }));
  if(!filtered.length) $('records').append(element('p',t('Mos yozuv topilmadi.','No matching entries.')));
}
$('category').add(new Option(t('Barcha toifalar','All categories'),''));
names.forEach((name,i)=>$('category').add(new Option(name,i)));
$('search').oninput=$('category').onchange=list;
$('mode').onchange=()=>reset(current);
$('month').onchange=()=>reset($('month').value);
$('range').onchange=()=>drawBars($('month').value);
$('type').onchange=()=>{
  $('kind').replaceChildren();
  names.forEach((name,i)=>{if((i<5)===($('type').value==='out')) $('kind').add(new Option(name,i));});
};
$('add').onclick=()=>{
  $('form').reset();
  $('type').onchange();
  $('date').value=current+'-'+pad(now.getDate());
  $('modal').showModal();
};
$('close').onclick=()=>$('modal').close();
$('form').onsubmit=event=>{
  event.preventDefault();
  const kind=Number($('kind').value);
  const date=$('date').value;
  own.unshift({kind,date,note:$('note').value.trim(),value:Number($('amount').value)*(kind<5?-1:1)});
  persist();
  $('modal').close();
  $('mode').value='own';
  reset(date.slice(0,7));
};
$('csv').onclick=()=>{
  const quote=s=>'"'+String(s).replaceAll('"','""')+'"';
  const lines=[t('Sana,Toifa,Izoh,UZS','Date,Category,Note,UZS'),...filtered.map(r=>
    [r.date,quote(names[r.kind]),quote(/^[=+@-]/.test(r.note)?"'"+r.note:r.note),r.value].join(','))];
  const link=element('a');
  link.download='Oqim-'+$('mode').value+'-'+$('month').value+'.csv';
  link.href=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
};
let initialMonth=current;
try {
  const view=JSON.parse(sessionStorage.getItem('oqim-view'));
  if(view && ['demo','own'].includes(view.mode)){
    $('mode').value=view.mode;
    if(data().some(r=>r.date.startsWith(view.key))) initialMonth=view.key;
  }
} catch {}
reset(initialMonth);
