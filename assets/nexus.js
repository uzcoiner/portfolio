const local=location.origin==='http://127.0.0.1:8741';
const servers=['API • 01','DB • 02','EDGE • 03'];
if(local) servers.unshift(t('Shu kompyuter','This computer'));
const devices=servers.map((name,i)=>({name,live:local&&!i,history:[],logs:[],alarms:new Set()}));
const labels=['CPU','RAM',t('Disk','Disk')];
const keys=['cpu','ram','disk'];
let active=0,paused=false,busy=false,threshold=80;
app.innerHTML=heading(t('Tizim holati','System health'),`<select id="host" aria-label="Server">${options(servers)}</select>`+button('pause',t('To‘xtatish','Pause')))+
 `<p id="source"></p><div id="summary"></div><div id="graphs" class="columns"></div>
 <section><div class="row"><h2>${t('Ogohlantirishlar','Alerts')}</h2>
 <label>${t('Chegara','Threshold')} <select id="limit">${[50,65,80,90,95].map(n=>`<option ${n===80?'selected':''}>${n}%</option>`).join('')}</select></label></div><div id="log"></div></section>`;
function check(d,point){
 keys.forEach((key,i)=>{
  const above=point[key]>=threshold;
  if(d.alarms.has(key)===above)return;
  if(above)d.alarms.add(key);else d.alarms.delete(key);
  d.logs.unshift({time:point.time,msg:labels[i]+' · '+point[key]+'% · '+(above?t('Chegaraga yetdi','Threshold reached'):t('Me’yorda','Recovered')),above});
 });
 d.logs.length=Math.min(40,d.logs.length);
}
function append(d,point,date){
 point.time=new Date(date).toLocaleTimeString('en-GB');
 d.history.push(point);
 if(d.history.length>60)d.history.shift();
 check(d,point);
}
function simulate(i,now){
 const tick=now/3000+i*12;
 return {cpu:Math.round(46+25*Math.sin(tick*.45)+21*Math.sin(tick*1.8)),ram:Math.round(61+10*Math.cos(tick*.32)+4*i),disk:48+i*9,uptime:Math.floor(now/1000)-started+(i+1)*158500};
}
const started=Math.floor(Date.now()/1000);
devices.forEach((d,i)=>{
 if(!d.live)for(let n=59;n>=1;n--){
  const time=Date.now()-3000*n;
  append(d,simulate(i,time),time);
 }
});
function draw(){
 const d=devices[active],h=d.history,p=h.at(-1);
 $('source').textContent=d.error?t('Ulanish uzildi. Lokal serverni tekshiring.','Disconnected. Check the local server.'):
 (d.live?t('Lokal tizim · real o‘lchovlar','Local system · live measurements'):t('Simulyatsiya · real ko‘rsatkichlar uchun nexus_local.py faylini ishga tushiring.','Simulation · run nexus_local.py for live local metrics.'))+
 ' · '+(paused?t('Pauza','Paused'):t('Har 3 soniyada','Every 3 seconds'));
 if(!p){$('summary').textContent=d.error?'—':'…';$('graphs').replaceChildren();$('log').replaceChildren();return;}
 const up=p.uptime;
 $('summary').innerHTML=metrics([[t('Ishlash vaqti','Uptime'),Math.floor(up/86400)+t(' kun ','d ')+Math.floor(up/3600%24)+'h '+Math.floor(up/60%60)+'m'],[t('Faol ogohlantirish','Active alerts'),d.alarms.size],[t('Oxirgi o‘lchov','Last sample'),p.time]]);
 $('graphs').innerHTML=keys.map((k,i)=>`<section><div class="row"><h2>${labels[i]}</h2><strong class="${p[k]>=threshold?'bad':'accent'}">${p[k]}%</strong></div>
 ${line(h.length===1?[p[k],p[k]]:h.map(x=>x[k]),100)}<div class="row muted"><span>${h[0].time}</span><span>Max ${Math.max(...h.map(x=>x[k]))}%</span></div></section>`).join('');
 $('log').innerHTML=d.logs.slice(0,8).map(l=>`<div class="item"><span class="${l.above?'bad':'accent'}">${l.msg}</span>${l.time}</div>`).join('')||`<p>${t('Ogohlantirish yo‘q','No alerts')}</p>`;
}
async function poll(){
 if(paused||busy)return;
 busy=true;
 try{
  const d=devices[0];
  if(d.live){
   try{
    const r=await fetch('/metrics',{cache:'no-store',signal:AbortSignal.timeout(2400)});
    if(!r.ok)throw Error();
    const sample=await r.json();
    if(!paused)append(d,sample,Date.now());
    d.error=false;
   }catch{d.error=true;}
  }
  if(!paused)devices.forEach((d,i)=>{if(!d.live)append(d,simulate(i,Date.now()),Date.now());});
  draw();
 }finally{busy=false;}
}
$('host').onchange=e=>{active=Number(e.target.value);draw();};
$('limit').onchange=e=>{
 threshold=parseInt(e.target.value);
 devices.forEach(d=>{d.alarms.clear();d.logs=[];d.history.forEach(p=>check(d,p));});
 draw();
};
$('pause').onclick=()=>{paused=!paused;$('pause').textContent=paused?t('Davom etish','Resume'):t('To‘xtatish','Pause');draw();if(!paused)poll();};
draw();poll();setInterval(poll,3000);
