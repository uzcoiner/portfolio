const headers=t(['Sana','Mahsulot','Miqdor','Tushum','Xarajat'],['Date','Product','Quantity','Revenue','Expenses']);
const products=['Monitor','SSD','USB Hub','Mouse'];
const demo=[headers];
for(let m=0;m<12;m++)products.forEach((name,i)=>{
 const quantity=[4,8,12,20][i]+(m*7+i*3)%9+m+(m===8?16:0);
 demo.push([`2025-${String(m+1).padStart(2,'0')}-01`,name,quantity,quantity*[1800000,415000,210000,120000][i],quantity*[1400000,317000,160000,78000][i]]);
});
let rows=[],cols=[],map=[],workbook,revision=0;
app.innerHTML=heading(t('Ma’lumotlar tahlili','Data explorer'),button('sample',t('Namuna','Sample'))+button('csv','↓ CSV')+button('pdf',t('Chop etish / PDF','Print / PDF'),true))+
 `<section class="noprint"><label class="drop" id="drop">${t('Excel yoki CSV tanlang yoki bu yerga tashlang','Choose or drop an Excel or CSV file')}<input type="file" id="file" accept=".xlsx,.csv"></label>
 <p>${t('Birinchi qator — sarlavha. 5 MB, 20 000 qator va 80 ustungacha. Fayl brauzerda tahlil qilinadi.','Header row required. Up to 5 MB, 20,000 rows and 80 columns. Files are processed in this browser.')}</p>
 <p class="bad" role="alert" id="error"></p><div id="sheets"></div></section>
 <section><div class="row"><h2 id="name"></h2><small id="size"></small></div><details class="noprint"><summary>${t('Ustunlarni moslash','Map columns')}</summary><div id="mapping" class="grid"></div></details></section><div id="report"></div>`;
function numeric(value){
 if(typeof value==='number')return Number.isFinite(value)?value:null;
 let v=String(value??'').trim().replace(/[\s\u00a0$€£]/g,'').replace(/(uzs|so.m|usd)$/i,'');
 if(!v)return null;
 if(/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(v))v=v.replaceAll(',','');
 else if(v.includes(',')&&v.includes('.')&&v.lastIndexOf(',')>v.lastIndexOf('.'))v=v.replaceAll('.','').replace(',','.');
 else v=v.replace(',','.');
 return /^[-+]?\d*\.?\d+$/.test(v)&&Number.isFinite(+v)?+v:null;
}
function period(value){
 const s=String(value??'').trim();
 const ymd=s.match(/^(\d{4})[-/.](\d{1,2})(?:[-/.]\d{1,2})?(?:[ T].*)?$/);
 const dmy=s.match(/^\d{1,2}[-/.](\d{1,2})[-/.](\d{4})$/);
 const y=ymd?.[1]||dmy?.[2],m=ymd?.[2]||dmy?.[1];
 return y&&+m>0&&+m<=12?y+'-'+m.padStart(2,'0'):null;
}
function loadTable(table,name){
 const clean=table.filter(r=>r.some(x=>String(x??'').trim()));
 if(clean.length<2||clean[0].length<2||clean.length>20001||clean.some(r=>r.length>80))throw Error();
 cols=Array.from(clean[0],(x,i)=>String(x??'').trim()||'C'+(i+1));
 rows=clean.slice(1);

 document.querySelector('details').open=map[3]<0;
 $('name').textContent=name;
 $('size').textContent=rows.length+' × '+cols.length;
 $('error').textContent='';
 const matches=[/sana|date|month|datum|monat|^oy$|дата/i,/mahsulot|product|item|category|toifa|name|nomi|товар|продукт|produkt|artikel/i,/qty|quantity|miqdor|dona|units|soni|количество|menge/i,/revenue|income|sales|tushum|daromad|summa|amount|total|sotuv|выручка|umsatz|erlös/i,/cost|expense|xarajat|tannarx|расход|ausgaben|kosten/i];
 map=matches.map(re=>cols.findIndex(x=>re.test(x)));
 const numericCols=cols.map((_,i)=>i).filter(i=>rows.slice(0,100).filter(r=>numeric(r[i])!==null).length>=Math.min(rows.length,100)*.5);
 if(map[3]<0)map[3]=numericCols.find(i=>i!==map[4]&&i!==map[2])??numericCols[0]??-1;
 if(map[1]<0)map[1]=cols.findIndex((_,i)=>!numericCols.includes(i)&&i!==map[0]);
 $('mapping').innerHTML=headers.map((h,i)=>select('c'+i,h+([3,4].includes(i)?t(' · jami',' · total'):''),['—',...cols],map[i]+1)).join('');
 $('mapping').onchange=e=>{map[+e.target.name.slice(1)]=+e.target.value-1;analyze();};
 analyze();
}
function analyze(){
 const [date,group,qty,income,cost]=map;
 const months=new Map(),groups=new Map();
 let sales=0,expenses=0,good=0,costCount=0,skipped=0;
 for(const r of rows){
  const value=numeric(r[income]),expense=numeric(r[cost]),q=numeric(r[qty]);
  if(value!==null){sales+=value;good++;}
  if(expense!==null){expenses+=expense;costCount++;}
  if(group>=0){
   const name=String(r[group]??'').trim()||'—';
   const amount=qty>=0?q:value;
   if(amount!==null)groups.set(name,(groups.get(name)||0)+amount);
  }
  if(date>=0&&value!==null){
   const id=period(r[date]);
   if(id)months.set(id,(months.get(id)||0)+value);else skipped++;
  }
 }
 const sorted=[...months].sort(([a],[b])=>a.localeCompare(b));
 const best=[...groups].sort((a,b)=>b[1]-a[1]).slice(0,6);
 const max=Math.max(1,...best.map(pair=>Math.abs(pair[1])));
 const values=sorted.map(pair=>pair[1]);
 const n=values.length;
 let trend=t('Trend uchun kamida ikki oy kerak.','At least two months are needed.');
 if(n>=2){
  const x=sorted.map(([m])=>Number(m.slice(0,4))*12+Number(m.slice(5)));
  const center=sum(x,v=>v)/n,avg=salesMean(values);
  const slope=sum(values,(v,i)=>(v-avg)*(x[i]-center))/sum(x,v=>(v-center)**2);
  const residual=values.map((v,i)=>v-avg-slope*(x[i]-center));
  const sd=Math.sqrt(sum(residual,r=>r*r)/n);
  const abnormal=sorted.filter((_,i)=>n>=5&&sd>.001&&Math.abs(residual[i])>sd*1.9).map(r=>r[0]);
  trend=t('Chiziqli regressiya · oylik o‘zgarish ','Linear regression · monthly change ')+(slope>0?'+':'')+num(slope)+'.';
  if(abnormal.length)trend+=t(' Trenddan katta og‘ish: ',' Large deviations: ')+abnormal.join(', ');
 }
 const preview=rows.slice(0,20).map(r=>'<tr>'+cols.map((_,i)=>`<td>${esc(r[i])}</td>`).join('')+'</tr>').join('');
 const warnings=[];
 if(income===cost&&cost>=0)warnings.push(t('Tushum va xarajat uchun boshqa-boshqa ustun tanlang.','Choose different revenue and cost columns.'));
 if(good<rows.length)warnings.push(t('Tushum qiymati yo‘q yoki raqam emas','Missing or invalid revenue')+' · '+(rows.length-good));
 if(cost>=0&&costCount<rows.length)warnings.push(t('Xarajat qiymati yo‘q yoki raqam emas','Missing or invalid expenses')+' · '+(rows.length-costCount));
 if(skipped)warnings.push(t('Grafikka kirmagan sanalar','Unrecognized dates')+' · '+skipped);
 $('report').innerHTML=metrics([[headers[3],good?num(sales):'—'],[headers[4],costCount?num(expenses):'—'],[t('Farq','Net'),good===rows.length&&costCount===rows.length&&income!==cost?num(sales-expenses):'—']])+
 `<p class="bad">${warnings.join(' / ')}</p>
 <div class="grid"><section><h2>${t('Oylik tushum','Monthly revenue')}</h2>
 ${n>=2?line(values)+`<div class="row muted"><span>${sorted[0][0]} · ${num(values[0])}</span><span>${sorted[n-1][0]} · ${num(values[n-1])}</span></div><label class="noprint" id="scrub"><strong id="reading"></strong><input aria-label="${t('Oy','Month')}" type="range" min="0" max="${n-1}" value="${n-1}"></label>` :''}<p>${trend}</p>
 ${n?`<p>${t('Eng yuqori','Peak')} · ${esc(sorted[values.indexOf(Math.max(...values))][0])} · ${num(Math.max(...values))}</p>`:''}</section>
 <section><h2>${t('Yetakchilar','Top groups')} · ${qty>=0?headers[2]:headers[3]}</h2>${best.map(([k,v])=>`<div class="row"><span>${esc(k)}</span><b>${num(v)}</b></div><div class="track"><i style="width:${Math.abs(v)/max*100}%"></i></div>`).join('')||`<p>${t('Guruh va qiymatni tanlang.','Select a group and a value.')}</p>`}</section></div>
 <section class="noprint" style="margin-top:18px"><h2>${t('Jadval','Preview')} · ${Math.min(rows.length,20)} / ${rows.length}</h2><div class="scroll"><table><thead><tr>${cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${preview}</tbody></table></div></section>`;
 if(n>=2){
  const slider=$('scrub').querySelector('input');
  const chart=$('report').querySelector('.chart');
  function inspect(i){
   slider.value=i;
   $('reading').textContent=sorted[i][0]+' · '+num(sorted[i][1]);
   chart.style.setProperty('--position', (i/(n-1)*100)+'%');
  }
  slider.oninput=()=>inspect(+slider.value);
  chart.onpointermove=chart.onclick=e=>{
   const bounds=chart.getBoundingClientRect();
   inspect(Math.max(0,Math.min(n-1,Math.round((e.clientX-bounds.left)/bounds.width*(n-1)))));
  };
  inspect(n-1);
 }
}
function salesMean(v){return v.reduce((a,b)=>a+b,0)/v.length;}
function cell(v){
 if(v instanceof Date)return v.toISOString().slice(0,10);
 if(v&&typeof v==='object')return cell(v.result??v.text??v.richText?.map(s=>s.text).join('')??'');
 return v??'';
}
function sheet(index){
 const ws=workbook.worksheets[index];
 if(!ws||ws.rowCount>20001||ws.columnCount>80)throw Error();
 const table=[];
 ws.eachRow(row=>table.push(Array.from(row.values.slice(1),cell)));
 loadTable(table,workbook.sourceName+' / '+ws.name);
}
function failure(){
 $('error').textContent=t('Faylni o‘qib bo‘lmadi. Format, hajm va sarlavhani tekshiring. Oldingi hisobot saqlandi.','Could not read this table. Check format, size and headers. The previous report remains visible.');
}
async function loadFile(file){
 if(!file)return;
 const id=++revision;
 try{
  if(file.size>5*1024*1024)throw Error();
  if(/\.csv$/i.test(file.name)){
   const text=await file.text();
   if(id!==revision)return;
   const result=Papa.parse(text,{skipEmptyLines:'greedy',delimitersToGuess:[',',';','\t','|']});
   if(result.errors.length)throw Error();
   loadTable(result.data,file.name);
   $('sheets').replaceChildren();
  }else if(/\.xlsx$/i.test(file.name)){
   const book=new ExcelJS.Workbook();
   await book.xlsx.load(await file.arrayBuffer());
   if(id!==revision)return;
   workbook=book;workbook.sourceName=file.name;
   $('sheets').innerHTML=select('sheet',t('Varaq','Worksheet'),book.worksheets.map(w=>w.name));
   $('sheets').onchange=e=>{try{sheet(+e.target.value);}catch{failure();}};
   sheet(0);
  }else throw Error();
 }catch{if(id===revision)failure();}
}
$('file').onchange=e=>{loadFile(e.target.files[0]);e.target.value='';};
$('drop').ondragover=e=>e.preventDefault();
$('drop').ondrop=e=>{e.preventDefault();loadFile(e.dataTransfer.files[0]);};
$('sample').onclick=()=>{revision++;workbook=null;$('sheets').replaceChildren();loadTable(demo,t('Savdo namunasi','Sample sales'));};
$('csv').onclick=()=>download([cols,...rows]);
$('pdf').onclick=()=>window.print();
$('sample').onclick();
