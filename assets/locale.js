const params=new URLSearchParams(location.search);
const locales=['uz','en','ru','de'];
function setting(key){try{return localStorage.getItem('sh-'+key)}catch{return null}}
function remember(key,value){try{localStorage.setItem('sh-'+key,value)}catch{}}
const pref=params.get('lang')||setting('lang');
const lang=locales.includes(pref)?pref:(document.body.id==='top'?'en':'uz');
document.documentElement.lang=lang;
const terms=`Experience|Опыт|Erfahrung
Skills|Навыки|Kenntnisse
Projects|Проекты|Projekte
Contact|Контакты|Kontakt
IT specialist at Unicon Soft|ИТ-специалист в Unicon Soft|IT-Spezialist bei Unicon Soft
Troubleshooting technical issues and helping teams use IT systems effectively in their daily work.|Решение технических проблем и помощь командам в эффективном использовании ИТ-систем в повседневной работе.|Technische Probleme lösen und Teams beim effizienten Einsatz von IT-Systemen im Arbeitsalltag unterstützen.
Download CV|Скачать резюме|Lebenslauf
Get in touch|Связаться|Kontakt
Uzbekistan|Узбекистан|Usbekistan
2026 — Present|С 2026 года|Seit 2026
IT Specialist|ИТ-специалист|IT-Spezialist
Supporting users, diagnosing system faults and helping simplify digital workflows.|Техническая поддержка пользователей, диагностика неисправностей и помощь в упрощении рабочих процессов.|Anwender unterstützen, IT-Störungen analysieren und digitale Arbeitsabläufe vereinfachen.
Sep 2024 — 2025|Сент. 2024 — 2025|Sept. 2024 — 2025
Administrator|Администратор|Administrator
Tracking orders, handling cash transactions and coordinating the team during busy shifts.|Отслеживание заказов, проведение кассовых операций и координация работы команды в часы пик.|Bestellungen verfolgen, Zahlungen abwickeln und das Team in Stoßzeiten koordinieren.
SQL basics|Основы SQL|SQL-Grundlagen
C# basics|Основы C#|C#-Grundlagen
Telegram bots|Telegram-боты|Telegram-Bots
IT support|Техническая поддержка|IT-Support
Information Systems and Technologies|Информационные системы и технологии|Informationssysteme und Technologien
National University of Uzbekistan · Bachelor’s degree|Национальный университет Узбекистана · Степень бакалавра|Nationale Universität Usbekistans · Bachelorabschluss
Business, finance & IT|Бизнес, финансы и ИТ|Wirtschaft, Finanzen und IT
Explore Oqim, Savdo, Mijoz, Nexus and Data AI directly in your browser.|Попробуйте Oqim, Savdo, Mijoz, Nexus и Data AI в браузере.|Testen Sie Oqim, Savdo, Mijoz, Nexus und Data AI direkt im Browser.
Explore all 5 projects →|Все 5 проектов →|Alle 5 Projekte →
Back to top ↑|Наверх ↑|Nach oben ↑
Personal finance|Личные финансы|Persönliche Finanzen
Track income, spending patterns and your monthly savings rate.|Сравните доходы, расходы и долю сбережений за месяц.|Vergleichen Sie Einnahmen, Ausgaben und monatliche Sparquote.
Inventory & sales|Склад и продажи|Lager und Vertrieb
Receive stock, log sales and measure gross profit.|Учитывайте поступления и продажи, рассчитывайте валовую прибыль.|Erfassen Sie Wareneingänge und Verkäufe und berechnen Sie den Rohertrag.
Customer relations|Работа с клиентами|Kundenmanagement
Move customer deals from the first conversation to a closed sale.|Ведите сделки от первого звонка до продажи.|Verfolgen Sie Geschäfte vom Erstkontakt bis zum Abschluss.
System monitoring|Мониторинг систем|Systemüberwachung
Inspect resource trends, uptime and alerts across a fleet of servers.|Следите за нагрузкой, временем работы серверов и оповещениями.|Verfolgen Sie Systemlast, Laufzeiten und Warnmeldungen.
Business intelligence|Бизнес-аналитика|Datenanalyse
Explore trends in Excel or CSV data and print a PDF report.|Анализируйте данные Excel и CSV и сохраняйте отчёт в PDF.|Analysieren Sie Excel- und CSV-Daten und speichern Sie einen PDF-Bericht.
Changes only last for this session.|Изменения сохраняются только на время сеанса.|Änderungen gelten nur für diese Sitzung.
Save|Сохранить|Speichern
Product|Товар|Produkt
Quantity|Количество|Menge
Unit cost|Себестоимость|Stückkosten
Sale price|Цена продажи|Verkaufspreis
Receive|Приход|Zugang
Sell|Продажа|Verkauf
New product|Новый товар|Neues Produkt
Enter a unique name.|Введите уникальное название.|Vergeben Sie einen eindeutigen Namen.
Insufficient stock.|Недостаточно товара.|Nicht genug Bestand.
Sales & inventory|Продажи и склад|Verkauf und Lager
Sample|Пример|Beispiel
Personal inventory|Личный склад|Eigenes Lager
UZS · Weighted average inventory cost. Records stay in this browser.|UZS · Средневзвешенная себестоимость. Записи хранятся в этом браузере.|UZS · Gewichtete Durchschnittskosten. Daten bleiben in diesem Browser.
Gross profit|Валовая прибыль|Rohertrag
Revenue|Выручка|Umsatz
Stock value|Стоимость запасов|Lagerwert
Products|Товары|Produkte
Search…|Поиск…|Suche…
Stock movements|Движение товаров|Lagerbewegungen
↓ Sales · Data AI|↓ Продажи · Data AI|↓ Verkäufe · Data AI
↓ History CSV|↓ История CSV|↓ Verlauf CSV
Profit|Прибыль|Gewinn
pcs|шт.|Stk.
No products found.|Товары не найдены.|Keine Produkte gefunden.
Date|Дата|Datum
Type|Тип|Typ
Rate|Цена|Preis
New|Новые|Neu
Negotiation|Переговоры|Verhandlung
Won|Закрытые|Gewonnen
Customer|Клиент|Kunde
Order|Заказ|Auftrag
Value (UZS)|Сумма (UZS)|Wert (UZS)
Stage|Этап|Phase
Follow-up|Следующий контакт|Wiedervorlage
Notes|Заметки|Notizen
New deal|Новая сделка|Neues Geschäft
Edit deal|Изменить сделку|Geschäft bearbeiten
Delete deal|Удалить сделку|Geschäft löschen
Enter name and order.|Введите имя и заказ.|Name und Auftrag eingeben.
Delete this deal?|Удалить эту сделку?|Geschäft löschen?
Sales pipeline|Сделки|Vertrieb
Personal deals|Личные сделки|Eigene Geschäfte
+ Deal|+ Сделка|+ Geschäft
Drag a card or choose a stage. Records are stored in this browser.|Перетащите карточку или выберите этап. Записи хранятся в браузере.|Ziehen Sie eine Karte oder wählen Sie eine Phase. Daten bleiben in diesem Browser.
Customer or order…|Клиент или заказ…|Kunde oder Auftrag…
Open value · UZS|Открытые сделки · UZS|Offen · UZS
Won · UZS|Закрытые сделки · UZS|Gewonnen · UZS
Follow-ups due|Пора связаться|Fällige Kontakte
Edit|Изменить|Bearbeiten
This computer|Этот компьютер|Dieser Computer
Disk|Диск|Speicher
System health|Состояние системы|Systemstatus
Pause|Пауза|Pause
Alerts|Оповещения|Warnmeldungen
Threshold|Порог|Grenzwert
Threshold reached|Достигнут порог|Grenzwert erreicht
Recovered|В норме|Normal
Disconnected. Check the local server.|Связь потеряна. Проверьте локальный сервер.|Verbindung getrennt. Lokalen Server prüfen.
Local system · live measurements|Локальная система · реальные данные|Lokales System · Live-Daten
Simulation · run nexus_local.py for live local metrics.|Симуляция · запустите nexus_local.py для локальных измерений.|Simulation · nexus_local.py für lokale Messwerte starten.
Paused|Приостановлено|Pausiert
Every 3 seconds|Каждые 3 секунды|Alle 3 Sekunden
Uptime|Время работы|Laufzeit
Active alerts|Активные оповещения|Aktive Warnungen
Last sample|Последний замер|Letzte Messung
No alerts|Нет оповещений|Keine Warnungen
Resume|Продолжить|Fortsetzen
d|д|T
Data explorer|Анализ данных|Datenanalyse
Print / PDF|Печать / PDF|Drucken / PDF
Choose or drop an Excel or CSV file|Выберите или перетащите файл Excel или CSV|Excel- oder CSV-Datei auswählen oder hier ablegen
Header row required. Up to 5 MB, 20,000 rows and 80 columns. Files are processed in this browser.|Первая строка должна содержать заголовки. До 5 МБ, 20 000 строк и 80 столбцов. Файл обрабатывается в браузере.|Kopfzeile erforderlich. Bis zu 5 MB, 20.000 Zeilen und 80 Spalten. Die Verarbeitung erfolgt im Browser.
Map columns|Настроить столбцы|Spalten zuordnen
· total|· итого|· gesamt
At least two months are needed.|Для тренда нужны данные за два месяца.|Für den Trend werden mindestens zwei Monate benötigt.
Linear regression · monthly change|Линейная регрессия · изменение за месяц|Lineare Regression · monatliche Änderung
Large deviations:|Значительные отклонения:|Starke Abweichungen:
Choose different revenue and cost columns.|Выберите разные столбцы выручки и расходов.|Umsatz und Kosten müssen aus verschiedenen Spalten stammen.
Missing or invalid revenue|Нет данных о выручке или неверный формат|Fehlender oder ungültiger Umsatz
Missing or invalid expenses|Нет данных о расходах или неверный формат|Fehlende oder ungültige Kosten
Unrecognized dates|Неизвестный формат даты|Unbekanntes Datumsformat
Net|Разница|Differenz
Monthly revenue|Выручка по месяцам|Monatsumsatz
Month|Месяц|Monat
Peak|Максимум|Spitzenwert
Top groups|Лидеры|Spitzengruppen
Select a group and a value.|Выберите группу и значение.|Gruppe und Wert auswählen.
Preview|Просмотр|Vorschau
Could not read this table. Check format, size and headers. The previous report remains visible.|Проверьте формат, размер и заголовки. Показан предыдущий отчёт.|Format, Größe und Kopfzeile prüfen. Der vorherige Bericht bleibt sichtbar.
Worksheet|Лист|Tabellenblatt
Sample sales|Пример продаж|Beispielumsätze
Financial overview|Обзор финансов|Finanzübersicht
Sample data|Пример|Beispieldaten
Personal records|Личные записи|Eigene Einträge
+ Add entry|+ Добавить|+ Neuer Eintrag
Cash flow|Денежный поток|Geldfluss
6 months|6 месяцев|6 Monate
12 months|12 месяцев|12 Monate
Income|Доходы|Einnahmen
Expenses|Расходы|Ausgaben
Expense breakdown|Структура расходов|Ausgaben nach Kategorie
Transactions|Операции|Buchungen
↓ Export CSV|↓ Скачать CSV|↓ CSV-Export
New entry|Новая запись|Neuer Eintrag
Saved to Personal records in this browser only.|Сохраняется в разделе «Личные записи» только в этом браузере.|Nur unter „Eigene Einträge“ in diesem Browser gespeichert.
Expense|Расход|Ausgabe
Category|Категория|Kategorie
Amount (UZS)|Сумма (UZS)|Betrag (UZS)
Note (optional)|Комментарий (необязательно)|Notiz (optional)
Save entry|Сохранить|Speichern
← Projects|← Проекты|← Projekte
Housing|Жильё|Wohnen
Food|Еда|Essen
Transport|Транспорт|Mobilität
Services|Услуги|Dienste
Other|Прочее|Sonstiges
Salary|Зарплата|Gehalt
Side income|Доп. доход|Nebenverdienst
Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec|Янв Фев Мар Апр Май Июн Июл Авг Сен Окт Ноя Дек|Jan Feb Mär Apr Mai Jun Jul Aug Sep Okt Nov Dez
Sample data. Personal entries are stored separately.|Пример данных. Личные записи хранятся отдельно.|Beispieldaten. Eigene Einträge werden separat gespeichert.
Stored only in this browser. Export a CSV for a backup.|Хранится в браузере. Скачайте CSV для резервной копии.|Nur in diesem Browser gespeichert. CSV zur Sicherung exportieren.
Storage unavailable. Export CSV before leaving.|Хранилище недоступно. Скачайте CSV перед выходом.|Speicher nicht verfügbar. Vor dem Verlassen CSV exportieren.
No comparison available|Нет данных для сравнения|Kein Vergleich möglich
vs last month|к прошлому месяцу|zum Vormonat
Monthly net|Итог месяца|Monatssaldo
Savings rate|Доля сбережений|Sparquote
↙ Income|↙ Доходы|↙ Einnahmen
↗ Expenses|↗ Расходы|↗ Ausgaben
No expenses|Нет расходов|Keine Ausgaben
income|доходы|Einnahmen
expenses|расходы|Ausgaben
entries ·|зап. ·|Einträge ·
Delete|Удалить|Löschen
Delete this entry?|Удалить запись?|Eintrag löschen?
No matching entries.|Записи не найдены.|Keine Einträge gefunden.
All categories|Все категории|Alle Kategorien
Date,Category,Note,UZS|Дата,Категория,Заметка,UZS|Datum,Kategorie,Notiz,UZS
Video guide|Видеоинструкция|Videoanleitung
Open app|Открыть|Öffnen
Watch guide|Смотреть видео|Video ansehen
Author|Автор|Autor
In Uzbek with subtitles|На узбекском с субтитрами|Auf Usbekisch mit Untertiteln
Theme|Тема|Design
Language|Язык|Sprache
Download video|Скачать видео|Video herunterladen`;
const translations=new Map(terms.split('\n').map(row=>{const [k,ru,de]=row.split('|');return [k,{ru,de}]}));
function localize(text){
 const key=text.trim(),s=translations.get(key)?.[lang];
 return s?text.replace(key,s):text;
}
function t(uz,english){
 if(lang==='uz')return uz;
 return Array.isArray(english)?english.map(localize):localize(english);
}
const theme=params.get('theme')||setting('theme')||'dark';
document.documentElement.dataset.theme=theme==='light'?'light':'dark';
function preferences(host){
 host.className='preferences';
 host.innerHTML='<button type="button" aria-label="'+t('Rang rejimi','Theme')+'" id="theme"></button><select aria-label="'+t('Til','Language')+'" id="language">'+locales.map(code=>'<option value="'+code+'">'+code.toUpperCase()+'</option>').join('')+'</select>';
 const picker=host.querySelector('select');
 picker.value=lang;
 picker.onchange=()=>{
  remember('lang',picker.value);
  const url=new URL(location.href);url.searchParams.set('lang',picker.value);url.searchParams.set('theme',document.documentElement.dataset.theme);
  location.replace(url.href);
 };
 const toggle=host.querySelector('button');
 function refresh(){
  const light=document.documentElement.dataset.theme==='light';
  toggle.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">'+(light?'<path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>')+'</svg>';
  document.querySelectorAll('a[href*=".html"]').forEach(a=>{
   const url=new URL(a.href);url.searchParams.set('theme',document.documentElement.dataset.theme);
   url.searchParams.set('lang',lang);a.href=url.href;
  });
 }
 toggle.onclick=()=>{
  const next=document.documentElement.dataset.theme==='light'?'dark':'light';
  document.documentElement.dataset.theme=next;remember('theme',next);refresh();
  try{const u=new URL(location.href);u.searchParams.set('theme',next);history.replaceState(null,'',u);}catch{}
 };
 refresh();
}
document.addEventListener('DOMContentLoaded',()=>{
 const path=document.body.dataset.app||'finance';
 if(path!=='projects'&&document.body.id!=='top'){
  const trigger=document.createElement('button');
  trigger.type='button';trigger.className='guide';
  trigger.dataset.tour=path;
  trigger.textContent='▷ '+t('Videoqo‘llanma','Video guide');
  document.querySelector('header strong').after(trigger);
 }
 const viewer=document.createElement('dialog');
 viewer.className='viewer';document.body.append(viewer);
 const projects={finance:'Oqim',savdo:'Savdo',mijoz:'Mijoz',nexus:'Nexus',data:'Data AI'};
 document.querySelectorAll('[data-tour]').forEach(btn=>btn.onclick=()=>{
  const project=btn.dataset.tour;
  const src='assets/media/'+project;
  viewer.innerHTML=`<div class="viewerhead"><strong>${projects[project]} · ${t('Videoqo‘llanma','Video guide')}</strong><button type="button" aria-label="Close">×</button></div>
  <video controls playsinline preload="metadata" poster="${src}.jpg" src="${src}.mp4"></video>
  <div class="viewerfoot"><span>${t('Muallif','Author')} · Sardor Hoji<br>${t('O‘zbekcha ovoz va subtitrlar','In Uzbek with subtitles')}</span><a download href="${src}.mp4">↓ ${t('Videoni yuklash','Download video')}</a></div>`;
  viewer.querySelector('button').onclick=()=>viewer.close();
  viewer.showModal();
  viewer.querySelector('video').play().catch(()=>{});
 });
 viewer.onclose=()=>{viewer.querySelector('video')?.pause();viewer.replaceChildren();};
 viewer.onclick=e=>{if(e.target===viewer)viewer.close();};
});
