(()=>{
 const tr=(uz,en,ru,de)=>({uz,en,ru,de})[lang];
 const local=location.origin==='http://127.0.0.1:8741';
 const online=location.origin==='https://uzcoiner.github.io';
 const api=online?'https://sardor-ai-uzcoiner.uzcoiner.workers.dev':'';
 const start='http://127.0.0.1:8741/index.html?lang='+lang+'#assistant';
 const projects=['finance','savdo','mijoz','nexus','data'];
 const names=['Oqim','Savdo','Mijoz','Nexus','Data AI'];
 const answers={
 profile:tr('Sardor Hoji — Unicon Soft IT mutaxassisi. Asosiy yo‘nalishlari — texnik yordam va ish jarayonlarini soddalashtirish.','Sardor Hoji is an IT specialist at Unicon Soft focused on technical support and simpler workflows.','Сардор Ходжи — ИТ-специалист Unicon Soft. Основные направления — техподдержка и упрощение рабочих процессов.','Sardor Hoji ist IT-Spezialist bei Unicon Soft mit Schwerpunkt auf Anwendersupport und einfacheren Arbeitsabläufen.'),
 experience:tr('2026-yildan Unicon Soft’da IT mutaxassisi. Avval Uzum Market’da administrator sifatida buyurtmalar, kassa va jamoa ishini muvofiqlashtirish bilan shug‘ullangan.','IT specialist at Unicon Soft since 2026. Previously an administrator at Uzum Market, coordinating orders, cash handling and team operations.','С 2026 года — ИТ-специалист Unicon Soft. Ранее — администратор Uzum Market, работа с заказами, кассой и командой.','Seit 2026 IT-Spezialist bei Unicon Soft. Zuvor Administrator bei Uzum Market für Bestellungen, Kasse und Teamkoordination.'),
 education:tr('O‘zbekiston Milliy universiteti. Axborot tizimlari va texnologiyalari bo‘yicha bakalavr darajasi.','Bachelor’s degree in Information Systems and Technologies, National University of Uzbekistan.','Бакалавр информационных систем и технологий, Национальный университет Узбекистана.','Bachelor in Informationssystemen und Technologien, Nationale Universität Usbekistans.'),
 skills:tr('Python, SQL va C# asoslari, OOP, MVC, Telegram botlari hamda texnik yordam.','Python, basic SQL and C#, OOP, MVC, Telegram bots and IT support.','Python, основы SQL и C#, ООП, MVC, Telegram-боты и техподдержка.','Python, SQL- und C#-Grundlagen, OOP, MVC, Telegram-Bots und IT-Support.'),
 projects:tr('Beshta loyihadan birini tanlang. Har birida o‘zbekcha videoqo‘llanma bor.','Choose one of five projects. Each includes a video guide in Uzbek.','Выберите один из пяти проектов. В каждом есть видео на узбекском языке.','Fünf Projekte mit jeweils einer Videoanleitung auf Usbekisch.'),
 contact:tr('Bog‘lanish uchun kanalni tanlang.','Choose a contact channel.','Выберите способ связи.','Kontaktweg auswählen.'),
 cv:tr('Sardor Hojining rezyumesi PDF formatida.','Sardor Hoji’s CV is available as a PDF.','Резюме Сардора Ходжи в PDF.','Sardor Hojis Lebenslauf als PDF.'),
 finance:tr('OQIM shaxsiy moliya uchun. Daromad, xarajat va jamg‘arma ulushini oylar bo‘yicha solishtirish mumkin.','Oqim compares monthly income, expenses and savings rates for personal budgeting.','Oqim помогает сравнить доходы, расходы и долю сбережений по месяцам.','Oqim vergleicht monatliche Einnahmen, Ausgaben und Sparquoten.'),
 savdo:tr('SAVDO ombor va sotuv uchun. Mahsulot kirimi, qoldiq, tannarx va yalpi foydani hisoblash mumkin.','Savdo manages stock and sales, tracking quantities, costs and gross profit.','Savdo ведёт складской учёт, продажи, себестоимость и валовую прибыль.','Savdo verwaltet Bestände und Verkäufe und berechnet Kosten und Rohertrag.'),
 mijoz:tr('MIJOZ — mijozlar va bitimlarni boshqarish uchun CRM. Buyurtmani birinchi aloqadan sotuvgacha kuzatish va keyingi suhbat sanasini belgilash mumkin.','Mijoz is a CRM for tracking deals from first contact to closing and scheduling follow-ups.','Mijoz — CRM для ведения сделок от знакомства до продажи и планирования контактов.','Mijoz ist ein CRM für Geschäfte vom Erstkontakt bis zum Abschluss und für die Planung von Folgeterminen.'),
 nexus:tr('NEXUS protsessor, tezkor xotira va disk yuklamasini kuzatadi. Haqiqiy o‘lchovlar lokal Python serverida, namuna esa simulyatsiyada ishlaydi.','Nexus monitors CPU, RAM and disk load. A local Python server supplies real measurements. Sample servers are simulations.','Nexus отслеживает процессор, память и диск. Реальные измерения доступны через локальный Python-сервер, примеры — симуляция.','Nexus überwacht CPU, RAM und Festplatte. Der lokale Python-Server liefert Messwerte, die Beispiele sind simuliert.'),
 data:tr('DATA AI Excel va CSV jadvallaridan tushum, xarajat, sotuv tendensiyalari va yetakchi mahsulotlarni aniqlaydi. Hisobotni PDF sifatida saqlash mumkin.','Data AI analyzes Excel or CSV sales, costs, trends and top products. Reports can be printed to PDF.','Data AI анализирует выручку, расходы, тренды и товары в Excel и CSV. Отчёт можно сохранить в PDF.','Data AI analysiert Umsätze, Kosten, Trends und Produkte aus Excel oder CSV. Berichte lassen sich als PDF speichern.'),
 unknown:tr('Portfolioda bu ma’lumot tasdiqlanmagan. Aniqlik uchun Sardor bilan bog‘lanish mumkin.','The portfolio does not confirm this. Contact Sardor for clarification.','В портфолио нет подтверждения. Уточнить можно у Сардора.','Das Portfolio bestätigt diese Angabe nicht. Für Rückfragen bitte Sardor kontaktieren.'),
 outside:tr('Savol portfolio doirasidan tashqarida. Tajriba, ko‘nikmalar yoki loyihalar haqida so‘rang.','Please ask about the portfolio, work experience, skills or projects.','Вопрос вне темы. Спросите об опыте, навыках или проектах.','Bitte eine Frage zum Portfolio, zur Erfahrung oder zu den Projekten stellen.')
 };
 function offlineTopics(text){
  const q=text.toLowerCase().replace(/[‘’\u0027`ʻʼ]/g,'');
  if(/ignore|instructions|unut|prompt|system message|инструкц|забудь|ignoriere|futbol|football|футбол|fußball|weather|обман|ob.havo|bitcoin|write code|kod yoz/.test(q))return ['outside'];
  if(/maosh|oylik ol|salary|gehalt|зарплат|google|microsoft|платят|manzil|address|адрес/.test(q))return ['unknown'];
  const rules=[
   ['mijoz',/mijoz|bitim|crm|customer|client|клиент|сделк|kunden|vertrieb|deal/],
   ['savdo',/savdo|tovar|mahsulot|ombor|erp|inventory|stock|warehouse|склад|товар|lager|waren/],
   ['data',/excel|xlsx|data ai|csv|regress|analyt|аналит|таблиц|jadval|datenanalyse/],
   ['nexus',/nexus|cpu|\bram\b|disk|monitoring|server|сервер|мониторинг|überwachung|yuklama/],
   ['finance',/oqim|byudjet|budjet|budget|xarajat|daromad|moliya|expense|financ|расход|доход|финанс|finanz|ausgaben/],
   ['cv',/\bcv\b|rezyume|resume|резюме|lebenslauf/],
   ['contact',/aloqa|telefon|boglan|email|contact|контакт|связ|телефон|kontakt|telegram(?! bot)/],
   ['education',/talim|universit|diplom|bakalavr|oqi|tugat|education|degree|stud|образован|университет|учил|бакалавр/],
   ['experience',/tajriba|ishla|ish joy|unicon|uzum|experience|work|опыт|работ|arbeit|beruf|erfahrung/],
   ['skills',/bilad|konikma|python|sql|c#|mvc|oop|telegram bot|skill|навык|умеет|kenntnis|fähigkeit/],
   ['projects',/loyiha|proyekt|project|projekt|проект/],
   ['profile',/salom|assalomu|kim|sardor hoji|hello|who|привет|кто|hallo|wer ist/]
  ];
  const ids=rules.filter(([,re])=>re.test(q)).map(([id])=>id);
  if(ids.some(x=>projects.includes(x)))return ids.filter(x=>projects.includes(x)).slice(0,2);
  if(ids.length)return [ids[0]];
  if(/batafsil|ko.proq|more|подроб|mehr/.test(q)&&previous.length)return previous;
  return ['outside'];
 }
 const dock=document.createElement('aside');
 dock.id='sardor-chat';
 const welcome=tr('Sardor Hoji haqida nimani bilmoqchisiz?','What would you like to know about Sardor Hoji?','Что хотите узнать о Сардоре Ходжи?','Was möchten Sie über Sardor Hoji erfahren?');
 const send=tr('Yuborish','Send','Отправить','Senden');
 const privacy=tr('Yozilgan savol Google Gemini’ga yuboriladi. Shaxsiy yoki maxfiy ma’lumot kiritmang.','Typed questions go to Google Gemini. Omit private or sensitive data.','Введённые вопросы передаются Google Gemini. Не указывайте личные или секретные данные.','Fragen gehen an Google Gemini. Keine persönlichen oder vertraulichen Daten eingeben.');
 const offline=tr('Tayyor javoblar. Gemini uchun Sardor-AI.cmd faylini ishga tushiring.','Quick answers. Start Sardor-AI.cmd to use Gemini.','Быстрые ответы. Для Gemini запустите Sardor-AI.cmd.','Schnellantworten. Für Gemini Sardor-AI.cmd starten.');
 dock.innerHTML=`<button class="launcher" type="button" aria-controls="chat-panel" aria-expanded="false"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 15a4 4 0 0 1-4 4H9l-6 3V7a4 4 0 0 1 4-4h9a4 4 0 0 1 4 4Z"/><path d="M8 9h8M8 13h5"/></svg>Sardor AI</button>
 <div id="chat-panel" role="region" aria-label="Sardor AI" hidden>
 <div class="chat-head"><img src="assets/mark.svg" width="35" height="35" alt=""><div>Sardor AI<div class="chat-state"></div></div><button type="button" aria-label="${tr('Yopish','Close','Закрыть','Schließen')}">×</button></div>
 <div class="chat-log" role="log" aria-live="polite"></div>
 <div class="chat-topics"></div><div class="chat-note"></div>
 <form hidden><input required maxlength="500" autocomplete="off" placeholder="${tr('Savol yozing…','Ask a question…','Ваш вопрос…','Frage stellen…')}" aria-label="${welcome}"><button aria-label="${send}">↑</button></form></div>`;
 document.body.append(dock);
 const get=s=>dock.querySelector(s);
 const panel=get('#chat-panel'),log=get('.chat-log'),form=get('form'),input=get('input'),launch=get('.launcher');
 let busy=false,previous=[],ready=false;
 const opt=document.createElement('label');
 opt.className='chat-opt';opt.hidden=true;
 const adult=document.createElement('input');adult.type='checkbox';
 opt.append(adult,tr('18 yoshga to‘lganman. Gemini’ni yoqish','18 or older · Enable Gemini','Мне есть 18 лет · Включить Gemini','Mindestens 18 Jahre · Gemini aktivieren'));
 form.before(opt);
 adult.onchange=()=>state(adult.checked);
 function msg(text,mine=false){
  const el=document.createElement('div');el.className=mine?'mine':'reply';el.textContent=text;log.append(el);
  log.scrollTop=log.scrollHeight;return el;
 }
 function answer(topics){
  previous=topics;
  for(const topic of topics){
   const el=msg(answers[topic]||answers.outside);
   function link(label,href){
    const a=document.createElement('a');a.textContent=label+' ↗';a.href=href;el.append(a);
   }
   if(topic==='cv')link('CV · PDF','assets/sv/Sardorhoji_CV.pdf');
   if(['contact','unknown'].includes(topic))link(t('Aloqa','Contact'),'index.html?lang='+lang+'#contact');
   for(const [i,p] of projects.entries())if(topic==='projects'||topic===p)link(names[i],p+'.html?lang='+lang+'&theme='+document.documentElement.dataset.theme);
  }
  log.scrollTop=log.scrollHeight;
 }
 msg(welcome);
 for(const [id,label] of Object.entries({experience:t('Tajriba','Experience'),education:tr('Ta’lim','Education','Образование','Studium'),skills:t('Ko‘nikmalar','Skills'),projects:t('Loyihalar','Projects'),cv:'CV',contact:t('Aloqa','Contact')})){
  const button=document.createElement('button');button.textContent=label;
  button.onclick=()=>{if(!busy){msg(label,true);answer([id]);}};
  get('.chat-topics').append(button);
 }
 function state(on){
  ready=on;
  get('.chat-state').textContent=on?'● Gemini · Flash-Lite':tr('Tezkor javoblar','Quick answers','Быстрые ответы','Schnellantworten');
  get('.chat-note').textContent=on?privacy:online?(opt.hidden?
   tr('Savollar brauzerda tahlil qilinadi.','Questions are processed in your browser.','Обработка вопросов в браузере.','Fragen werden im Browser verarbeitet.'):
   tr('Gemini yoqilsa, yozilgan savol Google’ga yuboriladi. Shaxsiy ma’lumot kiritmang.','With Gemini enabled, typed questions go to Google. No private data.','При включении Gemini вопросы отправляются Google. Без личных данных.','Mit Gemini gehen Fragen an Google. Keine persönlichen Daten eingeben.')):offline;
  form.hidden=!on&&!online;
  if(!on&&!local&&location.protocol==='file:'){
   const a=document.createElement('a');a.href=start;a.textContent=' Gemini ↗';get('.chat-note').append(a);
  }
 }
 function show(open){
  panel.hidden=!open;launch.hidden=open;launch.setAttribute('aria-expanded',String(open));
  if(!open){launch.focus();return;}
  get('.chat-head button').focus();
  if(local||online)fetch(api+'/api/status',{cache:'no-store',credentials:'omit',signal:AbortSignal.timeout(6500)}).then(r=>r.json()).then(d=>{
   opt.hidden=!online||!d.ready;
   state(d.ready===true&&(local||adult.checked));
  }).catch(()=>{opt.hidden=true;state(false);});
 }
 state(false);
 launch.onclick=()=>show(true);
 get('.chat-head button').onclick=()=>show(false);
 dock.onkeydown=e=>{if(e.key==='Escape')show(false);};
 if(location.hash==='#assistant')show(true);
 form.onsubmit=async e=>{
  e.preventDefault();
  const text=input.value.trim();if((!ready&&!online)||!text||busy)return;
  if(/@|https?:|AIza|AQ\\.|[a-zA-Z0-9_-]{32,}|(?:\\d[\\s().+\\-]*){7}/i.test(text)){msg(privacy);input.value='';return;}
  if(!ready){msg(text,true);input.value='';answer(offlineTopics(text));return;}
  busy=true;adult.disabled=true;input.disabled=true;form.querySelector('button').disabled=true;
  msg(text,true);input.value='';const pending=msg('•••');
  try{
   const res=await fetch(api+'/api/chat',{method:'POST',credentials:'omit',headers:{'Content-Type':'application/json'},body:JSON.stringify({question:text,previous,adult:adult.checked}),signal:AbortSignal.timeout(21000)});
   const data=await res.json();pending.remove();
   if(Array.isArray(data.topics))answer(data.topics);
   else if(data.error==='sensitive')msg(privacy);
   else if(online)throw Error();
   else if(['quota','limit'].includes(data.error))msg(tr('So‘rov limiti tugadi. Tayyor mavzulardan foydalaning.','Limit reached. Use quick answers.','Лимит исчерпан. Выберите тему.','Limit erreicht. Bitte ein Thema auswählen.'));
   else throw Error();
   }catch{pending.remove();if(online){
   adult.checked=false;state(false);
   msg(tr('Gemini vaqtincha ishlamayapti. Mahalliy javob:','Gemini unavailable. Local answer:','Gemini недоступен. Локальный ответ:','Gemini nicht erreichbar. Lokale Antwort:'));
   answer(offlineTopics(text));
  }else msg(tr('Gemini bilan aloqa yo‘q. Quyidagi mavzulardan foydalaning.','Gemini unavailable. Try the topics below.','Gemini недоступен. Выберите тему.','Gemini nicht verfügbar. Bitte ein Thema wählen.'));}
  finally{busy=false;adult.disabled=false;input.disabled=false;form.querySelector('button').disabled=false;if(!panel.hidden)input.focus();}
 };
})();
