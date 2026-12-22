const words=[t('Mahsulot','Product'),t('Miqdor','Quantity'),t('Tannarx','Unit cost'),t('Sotuv narxi','Sale price')];
const [product,quantity,cost,price]=words;
const actions=[t('Kirim','Receive'),t('Sotuv','Sell')];
const stock=()=>({items:[['USB-C Hub',14,145000,215000],['IPS Monitor 24″',5,1420000,1820000],['SSD 512 GB',3,320000,420000],['Bluetooth Mouse',21,79000,120000]].map(([name,qty,unit,sale])=>({name,qty,unit,sale})),log:[]});
const trial=stock();
function record(book,id,sell,qty,rate){
 const item=book.items[id];
 const margin=sell?(rate-item.unit)*qty:0;
 if(!sell) item.unit=(item.unit*item.qty+qty*rate)/(item.qty+qty);
 item.qty+=sell?-qty:qty;
 book.log.unshift({name:item.name,date:new Date().toLocaleDateString('sv-SE'),sell,qty,rate,margin});
}
record(trial,0,true,4,215000);
record(trial,1,true,2,1820000);
record(trial,3,true,7,120000);
const db=read({demo:trial,own:{items:[],log:[]}});
let mode='demo',book=db.demo;
const positive='required min="1" step="1" max="999999999"';
const countLimit='required min="1" step="1" max="100000"';
function save(){store(db);render();}
function add(){
 form(t('Yangi mahsulot','New product'),field('name',product,'','text','required')+
 field('qty',quantity,1,'number',countLimit)+field('unit',cost,'','number',positive)+field('sale',price,'','number',positive),v=>{
 if(!v.name||book.items.some(p=>p.name.toLowerCase()===v.name.toLowerCase()))return t('Noyob nom kiriting.','Enter a unique name.');
 book.items.push({name:v.name,qty:+v.qty,unit:+v.unit,sale:+v.sale});save();
 });
}
function transaction(id,sell){
 const p=book.items[id];
 form(actions[+sell]+' · '+esc(p.name),field('qty',quantity,1,'number',countLimit)+field('rate',sell?price:cost,sell?p.sale:Math.round(p.unit),'number',positive)+'<strong id="subtotal"></strong>',v=>{
 if(sell&&+v.qty>p.qty)return t('Omborda yetarli mahsulot yo‘q.','Insufficient stock.');
 record(book,id,sell,+v.qty,+v.rate);save();
 });
 const f=$('modal').querySelector('form');
 f.oninput=()=>{$('subtotal').textContent=num(f.elements.qty.value*f.elements.rate.value)+' UZS';};
 f.oninput();
}
function render(){
 app.innerHTML=heading(t('Savdo va ombor','Sales & inventory'),`<select aria-label="Mode" id="mode">${options([t('Namuna','Sample'),t('Shaxsiy ombor','Personal inventory')],+(mode==='own'))}</select>`+button('new','+ '+product,true))+
 `<p>${t('UZS · Tannarx o‘rtacha xarid narxi asosida hisoblanadi. Ma’lumotlar shu brauzerda saqlanadi.','UZS · Weighted average inventory cost. Records stay in this browser.')}</p>`+
 metrics([[t('Yalpi foyda','Gross profit'),num(sum(book.log,x=>x.margin))],[t('Tushum','Revenue'),num(sum(book.log,x=>x.sell?x.qty*x.rate:0))],[t('Ombor qiymati','Stock value'),num(sum(book.items,x=>x.qty*x.unit))]])+
 `<section><div class="row"><h2>${t('Mahsulotlar','Products')} · ${book.items.length}</h2><input id="find" type="search" placeholder="${t('Izlash…','Search…')}"></div><div id="products"></div></section>
 <section><div class="row"><h2>${t('Harakatlar tarixi','Stock movements')}</h2><div class="tools">${button('sales',t('↓ Sotuvlar · Data AI','↓ Sales · Data AI'))}${button('export',t('↓ Tarix CSV','↓ History CSV'))}</div></div>
 ${book.log.map(r=>`<div class="item"><div><strong>${esc(r.name)}</strong><p>${r.date} · ${actions[+r.sell]} · ${r.qty} × ${num(r.rate)}</p></div><div>${num(r.qty*r.rate)} UZS<p>${r.sell?t('Foyda','Profit')+': '+num(r.margin):''}</p></div></div>`).join('')||'<p>—</p>'}</section>`;
 $('mode').onchange=e=>{mode=+e.target.value?'own':'demo';book=db[mode];render();};
 $('new').onclick=add;
 $('find').oninput=()=>{
 $('products').innerHTML=book.items.map((p,i)=>p.name.toLowerCase().includes($('find').value.trim().toLowerCase())?
 `<div class="item"><div><h3>${esc(p.name)} · <span class="${p.qty<=3?'bad':'accent'}">${p.qty} ${t('dona','pcs')}</span></h3><p>${cost}: ${num(p.unit)} · ${price}: ${num(p.sale)}</p></div><div class="tools"><button data-in="${i}">+ ${actions[0]}</button><button class="primary" data-out="${i}" ${p.qty?'':'disabled'}>${actions[1]} ↗</button></div></div>`:'').join('')||`<p>${t('Mahsulot topilmadi.','No products found.')}</p>`;
 };
 $('find').oninput();
 $('products').onclick=e=>{
  const d=e.target.dataset;
  if('in' in d||'out' in d)transaction(+(d.in??d.out),'out' in d);
 };
 const sales=book.log.filter(r=>r.sell);
 $('sales').disabled=!sales.length;
 $('sales').onclick=()=>download([t(['Sana','Mahsulot','Miqdor','Tushum','Xarajat'],['Date','Product','Quantity','Revenue','Expenses']),...sales.map(r=>[r.date,r.name,r.qty,r.qty*r.rate,Math.round((r.qty*r.rate-r.margin)*100)/100])]);
 $('export').onclick=()=>download([[t('Sana','Date'),product,t('Turi','Type'),quantity,t('Narx','Rate'),t('Foyda','Profit')],...book.log.map(r=>[r.date,r.name,actions[+r.sell],r.qty,r.rate,r.margin])]);
}
render();
