'use strict';
(()=>{
const $=id=>document.getElementById(id),stage=$('stage'),top=$('top'),film=$('film'),scene=$('scene'),dialog=$('dialog'),root=$('set');
const path=p=>window.CTMEDIA?.[p]||p, pic=n=>path('media/'+n+'.jpg'), movie=n=>path('media/'+n+'.mp4'), productImg=i=>path('produkte/p'+i+'.webp');
const icons={
 play:'<path fill="currentColor" stroke="none" d="M5 3.8a1.7 1.7 0 0 1 2.6-1.42L21 10.6a1.65 1.65 0 0 1 0 2.8L7.6 21.62A1.7 1.7 0 0 1 5 20.2Z"/>',
 sound:'M11 4 5.8 8H2.5v8h3.3l5.2 4zM15 8a6 6 0 0 1 0 8m3.3-11.3a10 10 0 0 1 0 14.6',
 muted:'M11 4 5.8 8H2.5v8h3.3l5.2 4zM16 9l6 6m0-6-6 6',
 expand:'M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5',
 shrink:'M3 8h5V3m8 0v5h5M8 21v-5H3m18 0h-5v5',
 info:'<circle cx="12" cy="12" r="9.4"/><path d="M12 11v5m0-9v.4"/>',
 cube:'m12 2 9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1zm0 0v14',
 pause:'<path d="M7.5 5v14M16.5 5v14" stroke-width="4"/>',
 close:'M6 6l12 12M6 18 18 6',
 replay:'M3 10a9 9 0 1 1 1.2 6M3 4v6h6',
 tick:'<path d="M4.5 12.5 10 18l10-12" stroke-width="2.7"/>',
 skip:'m4 5 11 7-11 7zM19 5v14',
 camera:'<rect x="2" y="6" width="20" height="15" rx="3"/><circle cx="12" cy="13" r="4.3"/><path d="m7 6 2-3h6l2 3"/>',
 phone:'<rect x="5" y="2" rx="3" width="14" height="20"/><path d="M11 18h2"/>',
 home:'m2 11 10-8 10 8M5 9v12h5v-6h4v6h5V9',
 docs:'<rect x="5" y="2" width="14" height="20" rx="2"/><path d="M9 8h6M9 12h6m-6 4h3"/>',
 edit:'M5 17 18 4l3 3L8 20l-5 1zM15.5 6.5l3 3',
 media:'<rect x="2" y="4" width="20" height="16" rx="3"/><circle cx="8" cy="9" r="1.5"/><path d="M3 18l6-5 3 3 5-6 5 6"/>',
 price:'M3 4v16h18M6 14l5-6 4 4 6-7',
 bag:'M4 8h16l1 13H3zM8 10V7a4 4 0 0 1 8 0v3',
 save:'M3 16v4h18v-4M7 11l5 5 5-5M12 16V3',
 spin:'<path d="M5 16c-6-3-3-9 7-9s13 6 7 9m-3 1 4-1-1 4"/><circle cx="12" cy="12" r="2"/>',
 cup:'M3 7h14v5a7 7 0 0 1-14 0zM17 8h1a3 3 0 0 1 0 6h-1M7 2v2m6-2v2M2 22h17',
 clock:'<circle cx="12" cy="13" r="8.5"/><path d="M10 1h4m-2 4V1m0 7v5l3 2"/>'
};
const ico=(k,n=20)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]?.startsWith('<')?icons[k]:'<path d="'+(icons[k]||'')+'"/>'}</svg>`;
const logo=`<span class="brand"><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="0" y="14" width="16" height="16" rx="4.6" fill="#8441f3"/><rect x="11.5" y="7" width="12.6" height="12.6" rx="3.7" fill="#ff2e93"/><rect x="20.6" y="1" width="9.2" height="9.2" rx="2.8" fill="#c6ff3d"/></svg>Certoro</span>`;
const glyphs={
 W:[89,'M0 0H24L26 64 36 0H54L63 64 65 0H89L79 100H53L45 49 36 100H10Z'],
 A:[66,'M0 100L17 0H49L66 100H42L40 82H26L24 100ZM33 24L28 63H38Z'],
 R:[62,'M0 0H49L60 11V51L50 61 63 100H38L28 65H23V100H0ZM23 19V46H34L37 43V22L34 19Z'],
 E:[52,'M0 0H52V20H23V39H47V59H23V80H52V100H0Z'],
 H:[62,'M0 0H23V39H39V0H62V100H39V60H23V100H0Z'],
 O:[62,'M11 0H51L62 11V89L51 100H11L0 89V11ZM26 20L23 23V77L26 80H36L39 77V23L36 20Z'],
 U:[62,'M0 0H23V77L26 80H36L39 77V0H62V89L51 100H11L0 89Z'],
 S:[59,'M11 0H48L59 11V34H36V22L33 19H26L23 22V33L59 55V89L48 100H11L0 89V66H23V78L26 81H33L36 78V67L0 45V11Z'],
 C:[61,'M11 0H50L61 11V37H38V23L35 20H26L23 23V77L26 80H35L38 77V63H61V89L50 100H11L0 89V11Z'],
 L:[50,'M0 0H23V79H50V100H0Z'],
 N:[65,'M0 0H23L44 55 42 0H65V100H42L21 45 23 100H0Z'],
 G:[63,'M11 0H52L63 11V33H40V23L37 20H26L23 23V77L26 80H37L40 77V61H31V43H63V89L52 100H11L0 89V11Z']
};
function lettering(line,y,color){
 let x=0,out='';
 for(const c of line){let [w,d]=glyphs[c];out+=`<path fill-rule="evenodd" transform="translate(${x} 0)" d="${d}"/>`;x+=w+6}
 return `<g transform="translate(12 ${y}) skewX(-7) scale(${580/(x-6)} 1)" fill="${color}">${out}</g>`;
}
const mast=`<svg class="titleArt" viewBox="0 0 596 209" role="img" aria-label="Warehouse Challenge">${lettering('WAREHOUSE',0,'white')}${lettering('CHALLENGE',109,'#c6ff3d')}</svg>`;
const read=(k)=>{try{return localStorage.getItem('ct6.'+k)}catch{return null}},write=(k,v)=>{try{localStorage.setItem('ct6.'+k,v)}catch{}};
let silent=read('sound')==='off',paused=false,sceneId='',resumeMedia=false,tickTimer=0,noteTimer=0,t0=0,spent=0;
let state;
const fresh=()=>({role:null,page:'start',item:0,tab:0,phase:0,done:[],addons:['editor','prices'],channels:['eBay'],angles:Array(10).fill(0),saved:[],scanned:false,seconds:0,errors:0,viewed:[],prices:[],manual:{},started:false});
state=fresh();
const esc=s=>String(s??'').replace(/[<>"'&]/g,c=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[c]));
const money=p=>Number(p).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const time=t=>[Math.floor(t/60),Math.floor(t%60)].map(n=>String(n).padStart(2,'0')).join(':');
const btn=(a,t,i='',cls='primary')=>`<button type="button" class="${cls}" data-go="${a}">${i?ico(i):''}${t}</button>`;
const rd=(a,t,i)=>`<button type="button" class="round" data-go="${a}" aria-label="${t}" title="${t}">${ico(i)}</button>`;
const full=()=>Boolean(document.fullscreenElement||document.webkitFullscreenElement);
function elapsed(){return spent+(t0?performance.now()-t0:0)/1000}
function stopTime(){spent=elapsed();t0=0}
function startTime(){if(state.role&&!t0&&!paused&&state.page!=='result'&&state.page!=='end')t0=performance.now()}
function keep(){if(state.role&&state.page!=='result'){state.seconds=elapsed();write('run',JSON.stringify(state))}}
function restore(){try{const s=JSON.parse(read('run'));return (s&&['cert','manual'].includes(s.role)&&s.angles.length===10&&s.page!=='result')?s:null}catch{return null}}
function toast(t){clearTimeout(noteTimer);$('note').textContent=t;$('note').classList.add('visible');noteTimer=setTimeout(()=>$('note').classList.remove('visible'),2700)}
function header(){
 const home=sceneId==='home',hasRole=state.role&&sceneId!=='result';
 const prog=state.role==='manual'?state.done.length:state.scanned?10:0;
 const tools=rd('sound',silent?'Ton einschalten':'Ton ausschalten',silent?'muted':'sound')+((document.fullscreenEnabled||document.webkitFullscreenEnabled)?rd('fullscreen',full()?'Vollbild beenden':'Vollbild',full()?'shrink':'expand'):'');
 top.innerHTML=logo+(hasRole?`<div class="hud"><span class="player">${state.role==='cert'?'Certoro':'Lagerleiter'}</span><span class="sep"></span>${ico('clock',16)}<span id="clock">${time(elapsed())}</span><span class="sep"></span><span class="progress">${Array.from({length:10},(_,i)=>'<i class="'+(i<prog?'on':'')+'"></i>').join('')}</span><span>${prog}/10</span></div>`:'')+`<div class="tools">${!home&&!state.role&&sceneId!=='roles'?btn('roles','<span>Einweisung überspringen</span>','skip','textcontrol skip'):''}${tools}${home?'':rd('pause','Spielmenü öffnen','pause')}</div>`;
 const sk=top.querySelector('.skip');if(sk)sk.setAttribute('aria-label','Einweisung überspringen')
}
setInterval(()=>{if($('clock'))$('clock').textContent=time(elapsed())},500);
function frame(mode,art,html,focus='50% 50%'){
 stopClip();sceneId=mode;root.dataset.mode=mode;root.dataset.art=art;delete root.dataset.capture;scene.style.backgroundImage='url("'+pic(art)+'")';scene.style.backgroundPosition=focus;
 stage.innerHTML=html;stage.scrollTop=0;stage.focus({preventScroll:true});header();$('note').classList.remove('visible');connectSpin();
}
function home(){
 stopTime();spent=0;state=fresh();
 const back=restore();
 frame('home','hero',`<section class="entry"><div class="entryBox enter"><h1>${mast}</h1><p>Zehn Produkte. Wer stellt sie schneller online?</p>
 <div class="row">${btn(back?'resume':'start',back?'Weiterspielen':'Spiel starten','play')}${back?btn('restart','Neu starten','','secondary'):''}</div></div>
 <div class="entryFoot">${btn('instructions','Spielregeln','book','textcontrol')}<a class="textcontrol" href="${window.CTCLASSIC||'klassik.html?character=tripo'}">${ico('cube')}3D-Modus</a></div></section>`,'66% 40%')
}
function flash(){
 $('flash').classList.remove('flash');void $('flash').offsetWidth;$('flash').classList.add('flash');
 if(silent)return;
 try{const ctx=new AudioContext(),b=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.15),ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++){let x=i/ctx.sampleRate;d[i]=(Math.random()-.5)*(.36*Math.exp(-x*88)+(x>.068?.46*Math.exp(-(x-.068)*102):0))}let node=ctx.createBufferSource();node.buffer=b;node.connect(ctx.destination);node.start();node.onended=()=>ctx.close()}catch{}
}
const clips={
 start:['start','Lagerleiter','Willkommen, Certoro! Ich zeig dir, wie wir hier Artikel anlegen.','Einarbeitung starten','look','halle'],
 look:['kamera','Lagerleiter','Zuerst fotografieren wir jedes Produkt einzeln.','Zur Kamera','trainFoto','halle'],
 id:['etikett','Lagerleiter','Dann suchen wir die Artikelnummer und die Produktdaten.','Etikett prüfen','trainId','halle'],
 copy:['beschreibung','Lagerleiter','Jetzt schreiben wir Titel und Beschreibung.','Angebot auswählen','trainOffer','halle'],
 idea:['idee','Certoro','Ich hab’s verstanden. Aber das geht doch viel einfacher. Gib mir ’ne ganze Palette!','Herausforderung annehmen','duel','duo'],
 duel:['wette','Lagerleiter','Jeder bekommt zehn Produkte. Wer hat zuerst alle Angebote fertig?','Figur wählen','roles','palette'],
 phone:['handy','Certoro','Ich mach ein Foto.','Kamera öffnen','scan','palette'],
 captured:['foto','','Alle zehn Produkte sind im Kasten.','Zur Lounge','coffee','palette'],
 coffee:['pause','','Kaffee für dich. Die Arbeit übernimmt Certoro.','Auftrag festlegen','options','lounge'],
 lookup:['suche','Lagerleiter','Artikelnummer suchen. Datenblatt finden. Wie viel Watt hat der denn?','Datenblatt öffnen','manual','halle'],
 again:['aufwand','Lagerleiter','Pflichtfelder ausfüllen, Bilder bearbeiten, Preise vergleichen, das Angebot anlegen.','Weiter zur Palette','pick','duo'],
 confirmation:['pruefen','Certoro','Ich prüfe es und exportiere es zu eBay.','Zum Kollegen','end','lounge'],
 end:['kaffee','Certoro','Ich bin fertig. Wie weit bist du?','Ergebnis ansehen','result','duo']
};
let seq=0,activeClip=null;
function stopClip(){
 seq++;cancelAnimationFrame(tickTimer);film.pause();film.onplaying=film.onended=film.onloadeddata=film.onerror=null;film.className='';film.removeAttribute('src');film.load();activeClip=null;delete root.dataset.clip
}
function playClip(name,x='50%'){
 const v=++seq;activeClip=name;root.dataset.clip=name;film.className='';film.style.objectPosition=x+' 44%';film.muted=silent;film.src=movie(name);
 const current=()=>v===seq;
 function update(){
  if(!current())return;
  const bar=$('clipLine');if(bar&&film.duration)bar.style.transform='scaleX('+Math.min(1,film.currentTime/film.duration)+')';
  if(name==='kaffee'&&$('speechText')){let m=film.currentTime>3.64;$('speaker').className='speaker '+(m?'trainer':'');$('speaker').textContent=m?'Lagerleiter':'Certoro';$('speechText').textContent=m?'Ich bin noch dabei, die Artikel einzeln anzulegen.':'Ich bin fertig. Wie weit bist du?'}
  if(name==='aufwand'&&$('speechText'))$('speechText').textContent=film.currentTime>5.85?'Und das war erst der Erste!':clips.again[2];
  if(!film.ended&&!film.paused)tickTimer=requestAnimationFrame(update)
 }
 film.onplaying=()=>{if(current()){if(paused){film.pause();return}film.classList.add('ready');cancelAnimationFrame(tickTimer);update()}};
 film.onended=()=>{if(current()){update();if($('voicePlay'))$('voicePlay').classList.add('ready')}};
 film.onerror=()=>{if(current()&&film.getAttribute('src')){film.className='';toast('Die Szene lädt nicht. Du kannst direkt weiterspielen.')}};
 film.play().catch(()=>{if(!current()||paused)return;if(!film.muted){film.muted=true;film.play().then(()=>{if(current())toast('Mit „Wiederholen“ kannst du die Szene mit Ton starten.')}).catch(()=>{})}})
}
function cinema(key){
 let [name,person,line,label,next,art]=clips[key];
 if(key==='end'){stopTime();state.seconds=spent}
 frame('cinema',art,`<div class="cinema"><div class="speech enter"><div><div class="speaker ${person==='Lagerleiter'?'trainer':''}" id="speaker">${person||'Certoro · 10 von 10'}</div><h1 id="speechText">${line}</h1></div><div class="row"><span id="voicePlay">${rd('replay','Wiederholen','replay')}</span>${btn(next,label,key==='coffee'?'cup':'')}</div></div><div class="rail"><i id="clipLine"></i></div></div>`);
 playClip(name);
}
function roles(){
 frame('roles','palette',`<section class="roles enter"><div class="sectionLabel">Zehn Produkte pro Person</div><h1>Wen spielst du?</h1><div class="roleChoices">${[['cert','Der Neue','Certoro','Mit der Certoro-App','phone'],['man','Der Ausbilder','Lagerleiter','Mit Kamera und Computer','camera']].map(([a,b,c,d,i])=>`<button data-go="${a}" class="role ${a==='man'?'m':''}"><img draggable="false" class="rolePic" aria-hidden="true" alt="" src="${pic('details')}"><span class="rolecopy"><span><span class="label">${b}</span><strong>${c}</strong><span class="muted">${d}</span></span><span class="pickmark">${ico(i,26)}</span></span></button>`).join('')}</div></section>`)
}
function camera(all){
 const label=all?'Palette fotografieren':'Foto aufnehmen';
 frame('camera',all?'palette':'halle',`<section class="capturePage"><button type="button" class="focus ${all?'all':''}" aria-label="${all?'Alle Produkte erfassen':'Standmixer fotografieren'}" data-go="snap"><i></i><i></i><i></i><i></i></button><h1>${all?'Alle zehn Produkte auf einem Foto':'Fotografiere den Standmixer.'}</h1>${btn('snap',label,'camera')}</section>`,all?'48% center':'52% center');root.dataset.capture=all?'all':'one'
}
function panel(art,label,heading,detail,body,focus){
 frame('task',art,`<section class="shelf"><div class="panel enter"><span class="sectionLabel">${label}</span><h1>${heading}</h1>${detail?'<p>'+detail+'</p>':''}${body}<div role="alert" id="error"></div></div></section>`,focus||'28% center')
}
function label(j){return `<div class="tag">${j.name} · Artikelnummer<div class="barcode"></div><strong>${j.id}</strong></div>`}
let correctOption='',correctAction='',retry='';
function options(labels,answer,action,fail){
 correctOption=String(answer);correctAction=action;retry=fail;
 return `<div class="oplist">${labels.map((t,i)=>`<button class="choice" data-go="answer" data-value="${esc(t)}"><span class="letter">${'ABC'[i]}</span>${esc(t)}</button>`).join('')}</div>`
}
const products=[
 ['Standmixer','Küchengeräte',49,'Leistung','800 W','Glasbehälter mit 1,5 Litern','Zwei Stufen und eine Impulsfunktion für Smoothies und Suppen.'],
 ['Kopfhörer','Audio',69,'Akkulaufzeit','30 Stunden','Bluetooth, Over-Ear','Gepolsterte Ohrmuscheln und ein verstellbarer Bügel für langen Hörkomfort.'],
 ['Akkuschrauber','Werkzeug',89,'Spannung','18 V','Zwei Gänge, Akku inklusive','Die Drehmomentstufen helfen beim Schrauben in Holz und Metall.'],
 ['Wasserkocher','Küchengeräte',29,'Volumen','1,7 Liter','Edelstahl, 2.200 W','Die Füllstandsanzeige zeigt, wie viel Wasser im Behälter ist.'],
 ['Kaffeemaschine','Küchengeräte',119,'Kapazität','10 Tassen','Glaskanne und Dauerfilter','Die Warmhalteplatte hält den Filterkaffee nach dem Brühen warm.'],
 ['LED-Leuchte','Beleuchtung',24,'Lichtstrom','800 lm','Warmweiß, dimmbar','Die Helligkeit lässt sich an den Arbeitsplatz anpassen.'],
 ['Lautsprecher','Audio',59,'Leistung','20 W','Kabellose Verbindung','Zwei Treiber geben Musik und Sprache in Stereo wieder.'],
 ['Pflegeset','Körperpflege',19,'Inhalt','3 Teile','Duschgel, Lotion und Shampoo','Drei Pflegeprodukte für die tägliche Routine.'],
 ['Toaster','Küchengeräte',39,'Kapazität','2 Scheiben','Sechs Bräunungsstufen','Die herausnehmbare Krümelschublade erleichtert die Reinigung.'],
 ['Maus & Tastatur','Computer',49,'Verbindung','2,4 GHz','Deutsches Tastenlayout','Beide Geräte verbinden sich über einen einzigen USB-Empfänger.']
].map(([name,cat,price,attr,value,extra,desc],i)=>({name,cat,price,attr,value,extra,desc,i,id:String(426010000100+i),title:name+' · '+value+' · Neu'}));
function trainId(){panel('halle','Einarbeitung · 2 von 3','Welche Nummer gehört zum Mixer?','Vergleiche das Etikett mit der Artikelliste.',label(products[0])+options([products[2].id,products[0].id,products[8].id],products[0].id,'copy','Schau auf die letzten drei Ziffern des Etiketts.'))}
function trainOffer(){panel('duo','Einarbeitung · 3 von 3','Welches Angebot passt?','Der Standmixer hat 800 Watt und ist neu.',options(['Standmixer · 600 W · Neu','Standmixer · 800 W · Gebraucht',products[0].title],products[0].title,'idea','Prüfe Leistung und Zustand noch einmal.'))}
const addons=[['editor','Bildbearbeitung'],['prices','Preisvergleich'],['social','Social Media'],['video','360°-Ansicht'],['print','Produktblatt'],['banner','eBay-Banner'],['check','Pflichtangaben']];
const channels=[['eBay','eBay'],['Shopify','Shopify'],['JTL-Wawi','JTL-Wawi'],['CSV','CSV-Datei']];
function choices(arr,field){
 return `<div class="optiongrid">${arr.map(([k,t])=>`<button data-go="toggle" data-field="${field}" data-key="${k}" class="selectTile" aria-pressed="${state[field].includes(k)}">${t}<span class="check">${state[field].includes(k)?ico('tick',15):''}</span></button>`).join('')}</div>`
}
function extras(){
 panel('lounge','Dein Auftrag · 10 Artikel','Was brauchst du zusätzlich?','Certoro befüllt Titel und Merkmale. Wähle die Extras für deine Angebote.',choices(addons,'addons')+btn('build','Angebote erstellen','phone'))
}
function shipping(){
 panel(state.role==='cert'?'lounge':'lagerleiter','Kontrolle abgeschlossen','Wohin mit den Angeboten?','Wähle mindestens ein Ziel. Die Übertragung an Shops wird im Spiel simuliert. Deine CSV-Datei kannst du anschließend herunterladen.',choices(channels,'channels')+btn('send','10 Angebote exportieren','bag')+btn('backReview','Zurück zur Prüfung','','textcontrol'));
 stage.querySelector('[data-go=send]').disabled=!state.channels.length
}
const tabs=['Daten','Media','Markt','Angebot'],iconsTabs=['docs','media','price','bag'],tabScenes=['daten','media','markt','angebot'];
function proof(){
 const i=state.phase,j=products[0],texts=['Certoro befüllt Titel und Merkmale.','Certoro erstellt Produktbilder und Videos.','Certoro vergleicht die Marktpreise.','Certoro bereitet dein Angebot vor.'];
 const blocks=[`<div class="fact"><strong>${j.title}</strong><span>${j.extra}</span></div>`,miniProduct(0,true),chart(j),`<div class="fact lineitem">${thumb(0)}<span><b>Standmixer</b><br>${money(j.price)} · Neu</span>${ico('tick')}</div>`];
 frame('proof','lounge',`<section class="shelf"><div class="panel enter proof"><div class="row spread"><span class="sectionLabel">Schritt ${i+1} von 4</span>${rd('replay','Wiederholen','replay')}</div>
 <div class="steps">${tabs.map((t,k)=>`<span class="${k<=i?'lit':''}">${ico(k<i?'tick':iconsTabs[k],21)}${t}</span>`).join('')}</div>
 <h1>${texts[i]}</h1>${blocks[i]}<span class="meta">Spielbeispiel · Artikel 1 von 10</span>${btn('phase',i===3?'Alle 10 Angebote prüfen':tabs[i+1]+' ansehen',i===3?'tick':'')}</div></section>`,'30% center');
 playClip(tabScenes[i],i>1?'54%':'66%')
}
function thumb(i){return `<span class="thumb" aria-hidden="true" style="background-image:url('${productImg(i)}');background-position:${anglePos(state.angles[i])}"></span>`}
function anglePos(n){return (n%6)*20+'% '+(Math.floor(n/6)/3*100)+'%'}
function miniProduct(i,auto=false,studio=false){
 return `<div class="turntable ${studio?'studio':''}"><div role="slider" aria-label="${esc(products[i].name)} drehen" tabindex="0" aria-valuemin="0" aria-valuemax="345" aria-valuenow="${state.angles[i]*15}" class="spin" data-item="${i}" data-auto="${+auto}" style="background-image:url('${productImg(i)}');background-position:${anglePos(state.angles[i])}"></div><span class="angleTip">${ico('spin',17)} Zum Drehen ziehen</span></div>`
}
function connectSpin(){
 stage.querySelectorAll('.spin').forEach(el=>{
  const i=+el.dataset.item;let n=state.angles[i],prev=0,raf,drag=false,origin=0,base=0;
  function paint(x){n=((x%24)+24)%24;el.style.backgroundPosition=anglePos(n);el.setAttribute('aria-valuenow',n*15)}
  function remember(){state.angles[i]=n;keep()}
  function loop(now){if(!el.isConnected||drag||el.dataset.auto==='0')return;if(!paused&&now-prev>122){paint(n+1);prev=now}raf=requestAnimationFrame(loop)}
  el.onpointerdown=e=>{drag=true;origin=e.clientX;base=n;el.setPointerCapture(e.pointerId);el.dataset.auto='0';cancelAnimationFrame(raf)};
  el.onpointermove=e=>{if(drag)paint(base+Math.round((e.clientX-origin)/Math.max(6,el.offsetWidth/22)))};
  el.onlostpointercapture=el.onpointercancel=()=>{drag=false;remember()};
  el.onkeydown=e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();el.dataset.auto='0';paint(n+(e.key==='ArrowRight'?1:-1));remember()}};
  if(el.dataset.auto==='1'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)raf=requestAnimationFrame(loop)
 })
}
function values(j){return [j.price,j.price+4,j.price+10]}
function charge(j){return state.prices[j.i]||j.price}
function chart(j){
 return `<div class="chart">${values(j).map((p,i)=>`<div><span>Shop ${'ABC'[i]}</span><div class="track"><i style="width:${p/(j.price+10)*100}%"></i></div><b>${money(p)}</b></div>`).join('')}<small>Simulierte Vergleichspreise</small></div>`
}
function productData(j){
 return `<div class="facts">${[['Artikelnummer',j.id],['Kategorie',j.cat],[j.attr,j.value],['Ausstattung',j.extra],['Zustand','Neu']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>`
}
function row(j,mode){
 const active=mode==='record'&&j.i===state.item,done=state.done.includes(j.i);
 return `<button type="button" class="listrow ${active?'active':''}" aria-pressed="${active}" data-go="${mode}" data-id="${j.i}">${thumb(j.i)}<span>${j.name}<small>${money(charge(j))}</small></span>${(done||state.viewed.includes(j.i))?ico('tick',17):''}</button>`
}
function review(change=false){
 const idx=state.item,j=products[idx],tab=state.tab,isCert=state.role==='cert',extra=k=>isCert&&state.addons.includes(k),title=state.manual[idx]?.title||j.title,desc=state.manual[idx]?.desc||j.desc;
 let inner='';
 if(!state.viewed.includes(idx))state.viewed.push(idx);
 if(tab===0)inner=`<h3>${esc(title)}</h3>${productData(j)}<p class="muted">${esc(desc)}</p>${extra('check')?'<div class="fact"><strong>Pflichtangaben prüfen</strong>Artikelnummer, Titel und Zustand sind erfasst. Hersteller- und Sicherheitshinweise vor dem Verkauf am Produkt prüfen.</div>':''}`;
 if(tab===1)inner=`${miniProduct(idx,extra('video'),extra('editor'))}<div class="row spread">${btn('spin',extra('video')?'Drehung umschalten':'Produkt drehen','spin','secondary')}${btn('useImage','Ansicht übernehmen','tick','secondary')}</div>
 ${extra('social')?`<div class="fact"><strong>Social Media</strong>${j.name} für ${money(charge(j))} entdecken. ${j.desc}</div>`:''}
 ${extra('banner')?`<div class="banner">${thumb(idx)}<span>${j.name}<small>${j.extra}</small></span><b>${money(charge(j))}</b></div>`:''}
 ${extra('print')?btn('print','Produktblatt drucken','docs','textcontrol'):''}`;
 if(tab===2)inner=`<h3>${extra('prices')?'Marktpreise im Vergleich':'Preis festlegen'}</h3>${chart(j)}<p class="muted">Wähle deinen Verkaufspreis.</p><div class="prices">${values(j).map(p=>`<button class="selectTile" data-go="price" data-value="${p}" aria-pressed="${p===charge(j)}">${money(p)}</button>`).join('')}</div>${extra('prices')?`<small>Preisspanne im Spiel · ${money(j.price)} bis ${money(j.price+10)}</small>`:''}`;
 if(tab===3)inner=`<div class="listing">${thumb(idx)}<div><span class="label">Verkaufsangebot</span><h3>${esc(title)}</h3><span>${money(charge(j))}</span></div></div><p>${esc(desc)}</p><p class="muted">${j.extra}</p><div class="state">${ico('tick')} Bereit zur Prüfung</div>${btn('edit','Angebot bearbeiten','edit','secondary')}`;
 const scroll=$('all')?.scrollTop||0;
 frame('work',isCert?'lounge':'lagerleiter',`<section class="workShell"><div class="workspace ${change?'':'enter'}">
 <div class="workspaceTop"><div><div class="sectionLabel">${isCert?'Certoro':'Lagerleiter'} · 10 von 10</div><h1>Angebote prüfen</h1></div>${btn('shipping','Alle geprüft – fertig','tick')}</div>
 <div class="columns"><div class="list" id="all" aria-label="Alle zehn Produkte">${products.map(j=>row(j,'record')).join('')}</div><div class="inspect"><div class="productHeading">${thumb(idx)}<div><h2>${j.name}</h2><span class="muted small">${money(charge(j))} · Artikel ${idx+1} von 10</span></div></div><div class="tabs">${tabs.map((t,i)=>`<button data-go="tab" data-id="${i}" aria-pressed="${i===tab}" class="tab ${tab===i?'active':''}">${ico(iconsTabs[i],18)}${t}</button>`).join('')}</div><div class="inspectBody">${inner}</div></div></div></div></section>`,isCert?'13% 48%':'45% 44%');
 $('all').scrollTop=scroll;if(change||idx)$('all').querySelector('.active')?.scrollIntoView({block:'nearest',inline:'nearest'});keep()
}
function editForm(j,manual=false){
 return `<form id="editForm" class="oplist"><label>Titel<input name="title" value="${esc(state.manual[j.i]?.title||(!manual?j.title:''))}" placeholder="${j.name} · ${j.value} · Neu" required minlength="4" maxlength="85"></label><label>Beschreibung<textarea name="desc" placeholder="Zustand und Ausstattung" required minlength="5" maxlength="240">${esc(state.manual[j.i]?.desc||(!manual?j.desc:''))}</textarea></label><div class="row spread">${btn('fill','Textbaustein einsetzen','docs','textcontrol')}<button class="primary" type="submit">Speichern</button></div></form>`
}
function pick(){
 panel('palette','Lagerleiter · '+state.done.length+' von 10','Welcher Artikel ist dran?','Wähle ein Produkt für die Einzelanlage.',`<div class="picklist">${products.filter(j=>!state.done.includes(j.i)).map(j=>row(j,'product')).join('')}</div>`,'44% 47%')
}
function manual(){
 const j=products[state.item],step=state.phase,lead='Artikel '+(state.done.length+1)+' von 10 · '+j.name;
 let title='',desc='',html='';
 if(step===0){title='Produktfoto';desc='Drehe den Artikel in die gewünschte Position.';html=miniProduct(j.i)+btn('shoot','Foto aufnehmen','camera')}
 if(step===1){title='Artikel identifizieren';desc='Welche Nummer steht auf dem Karton?';html=label(j)+options([j.id,products[(j.i+4)%10].id,products[(j.i+1)%10].id].sort().reverse(),j.id,'nextManual','Die Nummer muss mit dem Etikett übereinstimmen.')}
 if(step===2){
  title='Datenblatt prüfen';desc='Welcher Wert gehört ins Feld „'+j.attr+'“?';
  let v=[j.value, ...[['500 W','1.200 W'],['8 Stunden','12 Stunden'],['12 V','24 V'],['0,8 Liter','1,2 Liter'],['8 Tassen','4 Tassen'],['520 lm','1.200 lm'],['15 W','40 W'],['4 Teile','5 Teile'],['1 Scheibe','4 Scheiben'],['Bluetooth','USB-Kabel']][j.i]];
  html=`<details class="fact" open><summary>Datenblatt · ${j.name}</summary><p>${j.extra}<br>${j.attr} · <strong>${j.value}</strong></p></details>`+options([v[(j.i+1)%3],v[(j.i+2)%3],v[j.i%3]],j.value,'nextManual','Vergleiche den Wert mit dem Datenblatt.')
 }
 if(step===3){title='Kategorie auswählen';desc='Wo finden Käufer diesen Artikel?';html=options([...new Set([j.cat,'Spielzeug','Möbel'])].sort(),j.cat,'nextManual','Diese Kategorie passt nicht zu dem Artikel.')}
 if(step===4){title='Angebot schreiben';desc=j.name+' · '+j.value+' · Neu. '+j.extra+'.';html=editForm(j,true)}
 if(step===5){title='Marktpreise vergleichen';desc='Übernimm den günstigsten Preis aus den drei Shops.';html=chart(j)+options([money(j.price+10),money(j.price),money(j.price+4)],money(j.price),'nextManual','Vergleiche die drei Eurobeträge.')}
 if(step===6){title='Angebotsbild wählen';desc='Welche Ansicht soll im Shop erscheinen?';html=miniProduct(j.i,false,true)+btn('nextManual','Ansicht übernehmen','media')}
 if(step===7){title='Vor dem Export';desc='Kontrolliere die Angaben des Spielartikels.';html=`<div class="lineitem fact">${thumb(j.i)}<span><b>${esc(state.manual[j.i]?.title)}</b><br>${money(j.price)}</span></div><label class="verify"><input type="checkbox" id="checkDone"> Produktdaten und Pflichtangaben geprüft</label>`+btn('complete','Angebot anlegen','tick')}
 panel('lagerleiter',lead,title,desc,`<div class="progress manualProgress" aria-label="Schritt ${step+1} von 8">${Array.from({length:8},(_,i)=>`<i class="${i<=step?'on':''}"></i>`).join('')}</div>`+html,'62% center')
}
function results(){
 stopTime();write('run','');
 const cert=state.role==='cert';
 panel('duo','Zehn Angebote fertig',cert?'Zeit für Kaffee.':'Palette geschafft!',cert?'Du hast alle zehn Angebote exportiert. Dein Kollege war noch mit der Einzelanlage beschäftigt.':'Du hast jeden Artikel selbst angelegt. Certoro hatte Zeit, dir Kaffee zu bringen.',
 `<div class="results"><span class="label">Simulierter Aufwand für 10 Artikel</span><div><span>Mit Certoro</span><b class="acid">1:30 Min.</b></div><div class="track"><i style="width:5%"></i></div><div><span>Von Hand</span><b>30:00 Min.</b></div><div class="track"><i style="width:100%"></i></div><strong>28:30 Minuten gespart</strong></div><span class="small muted">Deine Spielzeit · ${time(spent)} &nbsp;·&nbsp; ${state.channels.join(', ')}<br>Fiktive Spielwerte. Kein echter Shop-Export.</span>
 <div class="endactions"><a href="https://certoro.de/" target="_blank" rel="noopener" class="primary">Certoro entdecken</a>${btn('csv','CSV speichern','save','secondary')}</div>
 <div class="row spread">${btn('againRole','Rolle wechseln','replay','textcontrol')}${btn('home','Hauptmenü','home','textcontrol')}</div>`,'25% center');root.dataset.mode='result';sceneId='result';header()
}
function csv(){
 const line=arr=>arr.map(x=>{let s=String(x).replace(/[\r\n]+/g,' ');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(';');
 const rows=[line(['Spielartikel','Titel','Kategorie','Merkmal','Wert','Beschreibung','Preis (EUR)','Zustand','Bildwinkel','Simulierte Kanäle']),...products.map(j=>line([j.id,state.manual[j.i]?.title||j.title,j.cat,j.attr,j.value,state.manual[j.i]?.desc||j.desc,charge(j).toFixed(2).replace('.',','),'Neu',state.angles[j.i]*15,state.channels.join(', ')]))];
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));a.download='Certoro-Spielangebote.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),15000)
}
function display(name){
 state.page=name;
 if(clips[name])cinema(name);
 else switch(name){
 case 'roles':roles();break;case 'scan':camera(true);break;case 'trainFoto':camera(false);break;
 case 'trainId':trainId();break;case 'trainOffer':trainOffer();break;case 'options':extras();break;
 case 'proof':proof();break;case 'review':review();break;case 'shipping':shipping();break;
 case 'pick':pick();break;case 'manual':manual();break;case 'edit':edit();break;
 case 'result':results();break;default:home();return
 }
 startTime();keep()
}
function edit(){
 const j=products[state.item];
 panel('lounge','Angebot bearbeiten',j.name,'Passe Titel und Beschreibung für diese Spielrunde an.',editForm(j)+btn('review','Abbrechen','','textcontrol'))
}
function pause(help=false){
 if(dialog.open)return;
 paused=true;resumeMedia=!film.paused&&!film.ended;film.pause();stopTime();keep();
 const guide=`<ol><li>Dein Ausbilder zeigt dir an einem Standmixer, wie ein Angebot entsteht.</li><li>Wähle Certoro oder den Lagerleiter. Ihr bekommt je zehn Produkte.</li><li>Fotografiere die Ware, prüfe die Angaben und wähle den Export. Du kannst die Produkte mit Maus oder Finger drehen.</li></ol><p>Leertaste für die Hauptaktion, Esc für das Spielmenü. Die Zeiten und Produktdaten sind simuliert.</p>`;
 dialog.innerHTML=`<div class="row spread"><h2 id="boxTitle">${help?'Spielregeln':'Pause'}</h2>${rd('continue','Schließen','close')}</div>${help?guide:'<p>Dein Spielstand bleibt auf diesem Gerät gespeichert, sobald du eine Rolle gewählt hast.</p>'}<div class="oplist">${btn('continue',help?'Verstanden':'Weiterspielen',help?'tick':'play')}${help?'':btn('instructions','Spielregeln','book','secondary')+btn('home','Hauptmenü','home','secondary')}</div>`;
 dialog.showModal();
}
function closeBox(back=true){
 if(dialog.open)dialog.close();paused=false;
 if(back){startTime();if(resumeMedia)film.play().catch(()=>{});resumeMedia=false}
}
dialog.addEventListener('cancel',e=>{e.preventDefault();closeBox()});
dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeBox()}};
function action(a,b){
 if(dialog.open&&!dialog.contains(b))return;
 switch(a){
 case 'instructions':if(dialog.open){const wasPlaying=resumeMedia;dialog.close();paused=false;pause(true);resumeMedia=wasPlaying;return}pause(true);return;
 case 'sound':silent=!silent;write('sound',silent?'off':'on');film.muted=silent;header();return;
 case 'fullscreen':try{let p=full()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen).call(document.documentElement);p?.catch(()=>toast('Vollbild ist in dieser Ansicht nicht verfügbar.'))}catch{toast('Vollbild ist in dieser Ansicht nicht verfügbar.')}return;
 case 'continue':closeBox();return;case 'pause':pause();return;
 case 'home':closeBox(false);home();return;
 case 'resume':{const s=restore();if(!s)return home();state=s;spent=state.seconds;display(state.page);return}
 case 'restart':write('run','');state=fresh();display('start');return;
 case 'againRole':state=fresh();spent=0;t0=0;display('roles');return;
 case 'replay':if(activeClip)playClip(activeClip,film.style.objectPosition.split(' ')[0]);return;
 case 'cert':case 'man':state=fresh();state.role=a==='cert'?'cert':'manual';spent=0;display(a==='cert'?'phone':'pick');return;
 case 'snap':{let scanning=state.page==='scan';if(scanning)state.scanned=true;flash();display(scanning?'captured':'id');return}
 case 'answer':if(b.dataset.value===correctOption)action(correctAction,b);else{state.errors++;b.classList.add('wrong');$('error').textContent=retry;keep()}return;
 case 'toggle':{const field=b.dataset.field,k=b.dataset.key,arr=state[field],idx=arr.indexOf(k);if(idx===-1)arr.push(k);else arr.splice(idx,1);
 b.setAttribute('aria-pressed',idx===-1);b.querySelector('.check').innerHTML=idx===-1?ico('tick',15):'';
 if(field==='channels')stage.querySelector('[data-go=send]').disabled=!arr.length;keep();return}
 case 'build':state.phase=0;display('proof');return;
 case 'phase':if(state.phase<3){state.phase++;display('proof')}else{state.item=state.tab=0;display('review')}return;
 case 'record':state.item=+b.dataset.id;review(true);return;
 case 'tab':state.tab=+b.dataset.id;review(true);return;
 case 'price':state.prices[state.item]=+b.dataset.value;review(true);return;
 case 'spin':{const el=stage.querySelector('.spin');if(el.dataset.auto==='1'){el.dataset.auto='0';state.angles[state.item]=Math.round(el.getAttribute('aria-valuenow')/15);keep()}else{el.dataset.auto='1';connectSpin()}return}
 case 'useImage':{const el=stage.querySelector('.spin');state.angles[state.item]=Math.round(el.getAttribute('aria-valuenow')/15);state.tab=3;review(true);toast('Ansicht übernommen');return}
 case 'print':{const j=products[state.item],z=document.createElement('article');z.id='sheet';z.innerHTML=`<h1>${esc(state.manual[j.i]?.title||j.title)}</h1>${thumb(j.i)}<h2>${money(charge(j))}</h2><p>${esc(state.manual[j.i]?.desc||j.desc)}</p>${productData(j)}<p>Certoro Warehouse Challenge · Spielbeispiel</p>`;document.body.append(z);window.print();setTimeout(()=>z.remove(),1000);return}
 case 'backReview':display('review');return;
 case 'product':state.item=+b.dataset.id;state.phase=0;display('manual');return;
 case 'shoot':flash();state.phase=1;display('manual');return;
 case 'nextManual':state.phase++;display(state.phase===2&&state.item===0?'lookup':'manual');return;
 case 'fill':{let j=products[state.item],f=$('editForm');f.elements.title.value=j.title;f.elements.desc.value=j.desc;return}
 case 'complete':if(!$('checkDone').checked){$('error').textContent='Bestätige die Prüfung, bevor du das Angebot anlegst.';return}
 if(!state.done.includes(state.item))state.done.push(state.item);
 if(state.done.length===10){state.item=state.tab=0;display('review')}else display(state.done.length===1?'again':'pick');return;
 case 'send':if(!state.channels.length)return;display(state.role==='cert'&&state.channels.length===1&&state.channels[0]==='eBay'?'confirmation':'end');return;
 case 'csv':csv();return;
 default:display(a)
 }
}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(!b||b.disabled)return;e.preventDefault();action(b.dataset.go,b)});
document.addEventListener('submit',e=>{
 e.preventDefault();const title=e.target.elements.title.value.trim(),desc=e.target.elements.desc.value.trim();
 if(title.length<4||desc.length<5){$('error').textContent='Bitte fülle beide Felder aus.';return}
 state.manual[state.item]={title,desc};
 if(state.page==='edit')display('review');else action('nextManual')
});
document.addEventListener('keydown',e=>{
 if(e.repeat||dialog.open)return;
 if(e.key==='Escape'){if(sceneId!=='home'){e.preventDefault();pause()}return}
 if(e.target.closest('button,a,input,textarea,select,summary,[role=slider]'))return;
 if(e.code==='Space'||e.code==='Enter'){const main=stage.querySelector('button.primary:not(:disabled)');if(main){e.preventDefault();main.click()}}
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&sceneId!=='home'&&sceneId!=='result'&&!dialog.open)pause()});
window.addEventListener('pagehide',keep);document.addEventListener('fullscreenchange',header);document.addEventListener('webkitfullscreenchange',header);
home();
})();
