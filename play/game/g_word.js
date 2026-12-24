/* Joychest: «Слово дня». Отдельный файл: грузится только при входе в игру (g=word).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC, LANG, shareText.
   Угадать слово из 5 букв за 6 попыток. После попытки буквы подсвечиваются: на месте (зелёная, галочка),
   есть в слове (жёлтая, кружок), нет в слове (серая). Значки дублируют цвет.
   Словари — w_ru.js и w_en.js (tools/games/words/build.py), грузятся вместе с игрой; переключатель РУ / EN в игре.
   Задача дня — одно слово для всех по дате. «Ё» считается как «Е». */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{word_t:"Word of the Day",word_tag:"Guess the 5-letter word in 6 tries",word_help:"Guess the word in six tries. After each try the letters light up: green with a check — right place, yellow with a ring — in the word but elsewhere, gray — not in the word.",word_try:"Try {0} of {1}",word_bad:"Not in the word list",word_short:"Not enough letters",word_was:"The word was {0}",word_more:"7th try",word_ok:"on the spot",word_in:"in the word",word_share:"Share",word_tip:"Type a 5-letter word and press ↵"},
    ru:{word_t:"Слово дня",word_tag:"Угадай слово из 5 букв за 6 попыток",word_help:"Угадайте слово за шесть попыток. После каждой буквы подсвечиваются: зелёная с галочкой — на своём месте, жёлтая с кружком — есть в слове, но в другом месте, серая — нет в слове.",word_try:"Попытка {0} из {1}",word_bad:"Такого слова нет в словаре",word_short:"Не хватает букв",word_was:"Слово было: {0}",word_more:"7-я попытка",word_ok:"на месте",word_in:"есть в слове",word_share:"Поделиться",word_tip:"Набери слово из 5 букв и нажми ↵"},
    uz:{word_t:"Kun so‘zi",word_tag:"5 harfli so‘zni 6 urinishda top",word_help:"So‘zni olti urinishda toping. Har urinishdan keyin harflar yonadi: yashil va belgili — o‘z joyida, sariq va doirali — so‘zda bor, lekin boshqa joyda, kulrang — so‘zda yo‘q. Hozircha so‘zlar rus va ingliz tilida.",word_try:"Urinish {0} / {1}",word_bad:"Bunday so‘z lug‘atda yo‘q",word_short:"Harflar yetmaydi",word_was:"So‘z: {0}",word_more:"7-urinish",word_ok:"joyida",word_in:"so‘zda bor",word_share:"Ulashish",word_tip:"5 harfli so‘z yozing va ↵ bosing"},
    es:{word_t:"Palabra del día",word_tag:"Adivina la palabra de 5 letras en 6 intentos",word_help:"Adivina la palabra en seis intentos. Tras cada intento: verde con ✓ — en su sitio, amarilla con ○ — está en la palabra pero en otro sitio, gris — no está. Las palabras son en inglés o ruso.",word_try:"Intento {0} de {1}",word_bad:"No está en la lista",word_short:"Faltan letras",word_was:"La palabra era {0}",word_more:"7.º intento",word_ok:"en su sitio",word_in:"en la palabra",word_share:"Compartir",word_tip:"Escribe una palabra de 5 letras y pulsa ↵"},
    pt:{word_t:"Palavra do dia",word_tag:"Adivinhe a palavra de 5 letras em 6 tentativas",word_help:"Adivinhe a palavra em seis tentativas. Depois de cada uma: verde com ✓ — no lugar certo, amarela com ○ — está na palavra em outro lugar, cinza — não está. As palavras são em inglês ou russo.",word_try:"Tentativa {0} de {1}",word_bad:"Não está na lista",word_short:"Faltam letras",word_was:"A palavra era {0}",word_more:"7ª tentativa",word_ok:"no lugar",word_in:"na palavra",word_share:"Compartilhar",word_tip:"Digite uma palavra de 5 letras e toque ↵"},
    tr:{word_t:"Günün Kelimesi",word_tag:"5 harfli kelimeyi 6 denemede bul",word_help:"Kelimeyi altı denemede bul. Her denemeden sonra: yeşil ✓ — doğru yerde, sarı ○ — kelimede var ama başka yerde, gri — kelimede yok. Kelimeler İngilizce veya Rusça.",word_try:"Deneme {0} / {1}",word_bad:"Listede yok",word_short:"Harf eksik",word_was:"Kelime: {0}",word_more:"7. deneme",word_ok:"yerinde",word_in:"kelimede var",word_share:"Paylaş",word_tip:"5 harfli bir kelime yaz ve ↵ bas"},
    de:{word_t:"Wort des Tages",word_tag:"Errate das Wort aus 5 Buchstaben in 6 Versuchen",word_help:"Errate das Wort in sechs Versuchen. Danach: grün mit ✓ — richtige Stelle, gelb mit ○ — im Wort, aber woanders, grau — nicht im Wort. Die Wörter sind Englisch oder Russisch.",word_try:"Versuch {0} von {1}",word_bad:"Nicht in der Wortliste",word_short:"Zu wenige Buchstaben",word_was:"Das Wort war {0}",word_more:"7. Versuch",word_ok:"richtig",word_in:"im Wort",word_share:"Teilen",word_tip:"Tippe ein Wort aus 5 Buchstaben und drücke ↵"},
    fr:{word_t:"Mot du jour",word_tag:"Devinez le mot de 5 lettres en 6 essais",word_help:"Devinez le mot en six essais. Après chaque essai : vert avec ✓ — bien placé, jaune avec ○ — dans le mot mais ailleurs, gris — absent. Les mots sont en anglais ou en russe.",word_try:"Essai {0} sur {1}",word_bad:"Pas dans la liste",word_short:"Lettres manquantes",word_was:"Le mot était {0}",word_more:"7e essai",word_ok:"bien placée",word_in:"dans le mot",word_share:"Partager",word_tip:"Tapez un mot de 5 lettres puis ↵"},
    id:{word_t:"Kata Hari Ini",word_tag:"Tebak kata 5 huruf dalam 6 percobaan",word_help:"Tebak kata dalam enam percobaan. Setelahnya: hijau ✓ — posisi benar, kuning ○ — ada di kata tapi di posisi lain, abu-abu — tidak ada. Kata dalam bahasa Inggris atau Rusia.",word_try:"Percobaan {0} dari {1}",word_bad:"Tidak ada di daftar",word_short:"Huruf kurang",word_was:"Katanya: {0}",word_more:"Percobaan ke-7",word_ok:"tepat",word_in:"ada di kata",word_share:"Bagikan",word_tip:"Ketik kata 5 huruf lalu tekan ↵"},
    it:{word_t:"Parola del giorno",word_tag:"Indovina la parola di 5 lettere in 6 tentativi",word_help:"Indovina la parola in sei tentativi. Dopo ognuno: verde con ✓ — al posto giusto, gialla con ○ — nella parola ma altrove, grigia — assente. Le parole sono in inglese o russo.",word_try:"Tentativo {0} di {1}",word_bad:"Non è nella lista",word_short:"Mancano lettere",word_was:"La parola era {0}",word_more:"7° tentativo",word_ok:"al posto giusto",word_in:"nella parola",word_share:"Condividi",word_tip:"Scrivi una parola di 5 lettere e premi ↵"},
    nl:{word_t:"Woord van de dag",word_tag:"Raad het woord van 5 letters in 6 pogingen",word_help:"Raad het woord in zes pogingen. Daarna: groen met ✓ — goede plek, geel met ○ — in het woord maar elders, grijs — niet in het woord. De woorden zijn Engels of Russisch.",word_try:"Poging {0} van {1}",word_bad:"Niet in de woordenlijst",word_short:"Te weinig letters",word_was:"Het woord was {0}",word_more:"7e poging",word_ok:"goede plek",word_in:"in het woord",word_share:"Delen",word_tip:"Typ een woord van 5 letters en druk ↵"},
    pl:{word_t:"Słowo dnia",word_tag:"Odgadnij słowo z 5 liter w 6 próbach",word_help:"Odgadnij słowo w sześciu próbach. Potem: zielona z ✓ — na miejscu, żółta z ○ — jest w słowie, ale gdzie indziej, szara — brak. Słowa są po angielsku lub rosyjsku.",word_try:"Próba {0} z {1}",word_bad:"Nie ma na liście",word_short:"Za mało liter",word_was:"Słowo: {0}",word_more:"7. próba",word_ok:"na miejscu",word_in:"w słowie",word_share:"Udostępnij",word_tip:"Wpisz słowo z 5 liter i naciśnij ↵"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#8fcfe6" stroke="#fff" stroke-width="3"/>'+
    '<rect x="8" y="22" width="14" height="16" rx="3" fill="#ffc533"/><rect x="25" y="22" width="14" height="16" rx="3" fill="#5b6072"/><rect x="42" y="22" width="14" height="16" rx="3" fill="#1a7f45"/>'+
    '<circle cx="15" cy="30" r="3.6" fill="none" stroke="#0e1016" stroke-width="2.2"/><path d="M45 30l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>'+
    '<rect x="8" y="42" width="14" height="5" rx="2" fill="#c9b48f"/><rect x="25" y="42" width="14" height="5" rx="2" fill="#c9b48f"/><rect x="42" y="42" width="14" height="5" rx="2" fill="#c9b48f"/></svg>';

  // ───────── Словари ─────────
  // Язык игры: русский — для русского интерфейса (и узбекского: там тоже читают по-русски), иначе английский.
  function defLang(){var l=(typeof LANG!=="undefined"?LANG:"en");try{var s=store.get("word_lang","");if(s)return s}catch(x){}return l==="ru"||l==="uz"||l==="kk"||l==="ky"||l==="be"||l==="uk"?"ru":"en"}
  var DL=defLang();
  if(!(window.JCW&&window.JCW[DL]))document.write('<script src="w_'+DL+'.js"><\/script>');
  function loadDict(lang,cb){if(window.JCW&&window.JCW[lang])return cb();var s=document.createElement("script");s.src="w_"+lang+".js";s.onload=function(){cb()};s.onerror=function(){cb()};document.head.appendChild(s)}
  var cache={};
  function dict(lang){if(cache[lang])return cache[lang];var J=window.JCW&&window.JCW[lang];if(!J)return null;
    var g={},a=J.a5.split(" ");for(var i=0;i+5<=J.g5.length;i+=5)g[J.g5.substr(i,5)]=1;a.forEach(function(w){g[w]=1});
    return cache[lang]={answers:a,valid:g}}
  var KB={ru:["йцукенгшщзхъ","фывапролджэ","\u21b5ячсмитьбю\u232b"],en:["qwertyuiop","asdfghjkl","\u21b5zxcvbnm\u232b"]};

  // Уровень: номер слова в перемешанном списке загадываемых слов. 1-й — первая буква уже открыта, попыток 8.
  function gen(l,seed){return {l:l,seed:seed,daily:seed!=null&&!window.jcMode,demo:l===1&&seed==null}}
  function pickWord(D,d){var n=D.answers.length;return D.answers[d.seed!=null?(d.seed>>>0)%n:(d.l*37+11)%n]}

  // Подсветка попытки, как принято в жанре: сначала совпадения на месте, потом остальные буквы по числу вхождений.
  function score(guess,ans){var res=[0,0,0,0,0],left={};for(var i=0;i<5;i++){if(guess[i]===ans[i])res[i]=2;else left[ans[i]]=(left[ans[i]]||0)+1}
    for(var j=0;j<5;j++){if(res[j])continue;if(left[guess[j]]){res[j]=1;left[guess[j]]--}}return res}

  function create(st,api,d){
    var lang=defLang(),D=null,ans="",rows=[],cur="",lock={},done=false,dead=false,timers=[],extra=false,startAt=Date.now(),maxTry=d.demo?8:6;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var KW=Math.min(innerWidth,520)-10,W=Math.min(KW-24,380),tile=Math.min(56,Math.floor((W-60)/5));
    st.innerHTML='<div class="jwd" style="width:'+W+'px;--tile:'+tile+'px">'+
      '<div class="jwd-tray"><div class="jwd-grid"></div></div><div class="jwd-leg"><span>✓ '+T("word_ok")+'</span><span>○ '+T("word_in")+'</span></div></div>';
    var root=st.firstChild,grid=root.querySelector(".jwd-grid");
    // Клавиатура — отдельная панель между полем и кнопками: поле масштабируется под оставшееся место, клавиши — нет.
    var kb=document.createElement("div");kb.className="jwd-kb";st.parentNode.insertBefore(kb,st.nextSibling);
    function start(){D=dict(lang);if(!D){api.toast("…",1500);return}
      ans=pickWord(D,d);rows=[];cur="";lock={};
      var sv=api.load();if(sv&&sv.lang===lang&&sv.rows){rows=sv.rows;lock=sv.lock||{};extra=!!sv.x;maxTry=sv.m||maxTry}
      if(d.demo&&!rows.length)lock[0]=ans[0];
      buildKb();render()}
    function save(){api.save({lang:lang,rows:rows,lock:lock,x:extra,m:maxTry})}
    function buildKb(){var h="";KB[lang].forEach(function(r,ri){h+='<div class="jwd-kr'+(ri===1?" mid":"")+'">';r.split("").forEach(function(ch){var wide=ch==="\u21b5"||ch==="\u232b";
        h+='<button data-k="'+ch+'" class="'+(wide?"wide "+(ch==="\u21b5"?"ent":"del"):"")+'" aria-label="'+(ch==="\u21b5"?"Enter":ch==="\u232b"?"Backspace":ch)+'">'+ch.toUpperCase()+"</button>"});h+="</div>"});kb.innerHTML=h}
    function letterState(){var st0={};rows.forEach(function(w){var s=score(w,ans);for(var i=0;i<5;i++){var c=w[i];st0[c]=Math.max(st0[c]==null?-1:st0[c],s[i])}});return st0}
    // Текущая строка: введённые буквы заполняют свободные клетки по порядку, открытые подсказкой стоят на месте.
    function curWord(){var w="",k=0;for(var i=0;i<5;i++){if(lock[i])w+=lock[i];else w+=cur[k++]||""}return w}
    function freeCount(){var n=0;for(var i=0;i<5;i++)if(!lock[i])n++;return n}
    function render(){var h="";
      for(var r=0;r<maxTry;r++){h+='<div class="jwd-row">';var w=r<rows.length?rows[r]:r===rows.length?curWord():"",s=r<rows.length?score(w,ans):null;
        for(var i=0;i<5;i++){var ch=r===rows.length&&!done?(lock[i]?lock[i]:""):"";var c=w[i]||"",cls="t";
          if(s)cls+=s[i]===2?" ok":s[i]===1?" in":" no";else if(r===rows.length&&!done&&c)cls+=lock[i]?" lk":" ty";else cls+=" em";
          h+='<div class="'+cls+'">'+(c?c.toUpperCase():"")+(s&&s[i]===2?'<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7.5 5.5 11 12 3.5"/></svg>':s&&s[i]===1?"<i></i>":"")+"</div>"}
        h+="</div>"}
      grid.innerHTML=h;var ls=letterState();
      kb.querySelectorAll("button").forEach(function(b){var k=b.dataset.k,v=ls[k];b.classList.toggle("ok",v===2);b.classList.toggle("in",v===1);b.classList.toggle("no",v===0)});
      api.status(T("word_try","<b>"+Math.min(rows.length+1,maxTry)+"</b>",maxTry))}
    function key(k){if(done||!D)return;api.play();
      if(k==="\u232b"){cur=cur.slice(0,-1);api.sfx("tap");render();return}
      if(k==="\u21b5"){submit();return}
      if(cur.length>=freeCount())return;cur+=k;api.sfx("tap");render()}
    function shake(msg){var row=grid.children[rows.length];row&&(row.classList.remove("shake"),void row.offsetWidth,row.classList.add("shake"));api.toast(msg,1600);api.sfx("err");api.buzz(25)}
    function submit(){var w=curWord();if(w.length<5)return shake(T("word_short"));
      if(!D.valid[w])return shake(T("word_bad"));
      rows.push(w);cur="";lock={};var s=score(w,ans);api.sfx("note",s.filter(function(x){return x===2}).length+1);api.buzz(10);render();save();
      var rr=grid.children[rows.length-1];rr&&rr.classList.add("flip");
      window.jcEv&&jcEv("word_try",{level:api.level,lang:lang,n:rows.length,hit:s.filter(function(x){return x===2}).length});
      if(w===ans)return win();if(rows.length>=maxTry)return lose()}
    function grid2(){return rows.map(function(w){return score(w,ans).map(function(x){return x===2?"🟩":x===1?"🟨":"⬜"}).join("")}).join("\n")}
    function share(){if(typeof shareText!=="function")return;shareText(T("word_t")+" "+rows.length+"/"+maxTry+"\n"+grid2())}
    function win(){done=true;root.classList.add("win");api.sfx("win");end("win");var n=rows.length;
      api.arm(n<=3?3:n===4?2:1);later(function(){api.win(n<=3?3:n===4?2:1)},900)}
    function lose(){done=true;end("lose");later(function(){api.lose(T("word_was",ans.toUpperCase()),{revive:extra?null:function(){extra=true;done=false;maxTry++;render();save()},reviveLabel:T("word_more")})},700)}
    function end(kind){window.jcEv&&jcEv("word_end",{level:api.level,lang:lang,result:kind,tries:rows.length,seconds:Math.round((Date.now()-startAt)/1000)});
      if(d.daily){var b=api.button("share");b&&(b.disabled=false)}}
    // Подсказка: открыть одну букву на её месте (из тех, что ещё не угаданы на месте).
    function hint(){if(done||!D)return;var known={};rows.forEach(function(w){var s=score(w,ans);for(var i=0;i<5;i++)if(s[i]===2)known[i]=1});
      for(var i=0;i<5;i++){if(!known[i]&&!lock[i]){lock[i]=ans[i];cur=cur.slice(0,Math.max(0,freeCount()));render();save();return}}}
    kb.addEventListener("click",function(e){var b=e.target.closest("button");b&&key(b.dataset.k)});
    // Язык слов поменяли в настройках паузы: начинаем это слово заново на новом языке.
    window.jcWordLang=function(l){if(dead||l===lang)return;lang=l;done=false;api.save(null);loadDict(lang,start)};
    function kd(e){if(e.ctrlKey||e.metaKey||e.altKey)return;var k=e.key;if(k==="Enter")k="\u21b5";else if(k==="Backspace")k="\u232b";else{k=(k||"").toLowerCase().replace("ё","е");if(KB[lang].join("").indexOf(k)<0||k.length!==1)return}
      e.preventDefault();key(k)}
    window.addEventListener("keydown",kd);
    var ctl=[api.hintBtn(),{label:IC.restart,onClick:api.restart}];
    if(d.daily)ctl.push({label:T("word_share"),id:"share",onClick:share});
    api.controls(ctl);if(d.daily){var sb=api.button("share");sb&&(sb.disabled=true)}
    loadDict(lang,start);
    api.guided&&later(function(){api.toast(window.jcTip?jcTip("word"):T("word_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);window.removeEventListener("keydown",kd);kb.remove()}};
  }

  var css=document.createElement("style");css.textContent=[
".jwd{display:flex;flex-direction:column;align-items:center;gap:10px;perspective:900px;user-select:none;-webkit-user-select:none}",
".jwd-lang{display:flex;padding:3px;border-radius:16px;background:#ffffffbf}.jwd-lang button{height:40px;min-width:52px;border:0;border-radius:13px;background:transparent;color:#0E1016;font:800 13px Manrope,system-ui,sans-serif;cursor:pointer}.jwd-lang button[aria-pressed=true]{background:#0E1016;color:#fff}",
".jwd-tray{padding:12px;border-radius:20px;background:#E6D3AE;box-shadow:0 16px 0 #A8926B,0 34px 24px #0e101640;transform:rotateX(18deg);transform-origin:50% 100%}",
".jwd-grid{display:flex;flex-direction:column;gap:9px}.jwd-row{display:flex;gap:7px}",
".jwd-row .t{position:relative;width:var(--tile);height:var(--tile);border-radius:10px;display:flex;align-items:center;justify-content:center;font:800 calc(var(--tile)*.5)/1 Manrope,system-ui,sans-serif}",
".jwd-row .em{background:#C9B48F;box-shadow:inset 0 5px 0 #A8926B}",
".jwd-row .ty,.jwd-row .lk,.jwd-row .ok,.jwd-row .in,.jwd-row .no{transform:translateY(-5px)}",
".jwd-row .ty{background:#fff;color:#0E1016;box-shadow:0 7px 0 #B9BED0}.jwd-row .lk{background:#CFE0FF;color:#1C46C2;box-shadow:0 7px 0 #8FA8E0}",
".jwd-row .ok{background:#1A7F45;color:#fff;box-shadow:0 7px 0 #0F5A30}.jwd-row .in{background:#FFC533;color:#0E1016;box-shadow:0 7px 0 #C9960F}.jwd-row .no{background:#5B6072;color:#fff;box-shadow:0 7px 0 #3D4150}",
".jwd-row .t svg{position:absolute;right:4px;top:4px;width:12px;height:12px;fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}",
".jwd-row .t i{position:absolute;right:5px;top:5px;width:10px;height:10px;border-radius:50%;border:2.5px solid #0E1016;box-sizing:border-box}",
".jwd-row.flip .t{animation:jwdFlip .45s ease-out both}.jwd-row.flip .t:nth-child(2){animation-delay:.08s}.jwd-row.flip .t:nth-child(3){animation-delay:.16s}.jwd-row.flip .t:nth-child(4){animation-delay:.24s}.jwd-row.flip .t:nth-child(5){animation-delay:.32s}",
"@keyframes jwdFlip{0%{transform:translateY(-5px) rotateX(0)}50%{transform:translateY(-5px) rotateX(90deg)}100%{transform:translateY(-5px) rotateX(0)}}",
".jwd-row.shake{animation:jwdShake .35s}@keyframes jwdShake{25%,75%{transform:translateX(-6px)}50%{transform:translateX(6px)}}",
".jwd-leg{display:flex;gap:14px;font:800 12px Manrope,system-ui,sans-serif;color:#0E1016;margin-top:8px}",
".jwd-kb{box-sizing:border-box;width:100%;max-width:560px;margin:0 auto;padding:4px 4px 2px;display:flex;flex-direction:column;gap:8px;user-select:none;-webkit-user-select:none}",
".jwd-kr{display:flex;gap:4px}.jwd-kr.mid{padding:0 12px}",
".jwd-kb button{flex:1 1 0;min-width:0;height:min(52px,6.4vh);border:0;border-radius:8px;background:#fff;color:#0E1016;font:800 17px Manrope,system-ui,sans-serif;box-shadow:0 4px 0 #B9BED0;cursor:pointer;padding:0}",
".jwd-kb button.wide{flex:1.7 1 0;font-size:18px}.jwd-kb button.ent{background:#FFC533;box-shadow:0 4px 0 #C9960F}.jwd-kb button.del{background:#FF7A1A;box-shadow:0 4px 0 #C2550A}",
".jwd-kb button.ok{background:#1A7F45;color:#fff;box-shadow:0 4px 0 #0F5A30}.jwd-kb button.in{background:#FFC533;box-shadow:0 4px 0 #C9960F}.jwd-kb button.no{background:#5B6072;color:#fff;box-shadow:0 4px 0 #3D4150}",
".jwd-kb button:active{transform:translateY(3px);box-shadow:0 1px 0 #B9BED0}",
".jwd.win .jwd-row .ok{animation:jwdWin .6s ease-out}@keyframes jwdWin{50%{transform:translateY(-14px)}}",
"@media (prefers-reduced-motion:reduce){.jwd-row.flip .t,.jwd-row.shake,.jwd.win .jwd-row .ok{animation:none}}"
  ].join("");document.head.appendChild(css);

  (function(){
    function cloud(x,y,w){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w/3)+'" rx="'+(w/6)+'" fill="#fff" opacity=".85"/>'}
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#BFE6F5"/>'+
      cloud(24,84,80)+cloud(300,120,70)+'<rect x="0" y="520" width="390" height="324" fill="#8FCFE6"/><rect x="0" y="632" width="390" height="212" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.word=svg}catch(e){}
  })();

  // Пункт в настройках паузы: язык слов (по умолчанию — язык приложения).
  function langItem(){var cur=defLang();return {label:"🔤 "+(cur==="ru"?"Русские слова":"English words"),keep:true,onClick:function(btn){var n=defLang()==="ru"?"en":"ru";try{store.set("word_lang",n)}catch(x){}
    btn.innerHTML="🔤 "+(n==="ru"?"Русские слова":"English words");if(!(window.JCW&&window.JCW[n])){var sc=document.createElement("script");sc.src="w_"+n+".js";sc.onload=function(){window.jcWordLang&&jcWordLang(n)};document.head.appendChild(sc)}else window.jcWordLang&&jcWordLang(n)}}}
  var Game={id:"word",accent:"#1a7f45",icon:ICON,gen:gen,create:create,settings:function(a){a.push(langItem())}};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.word=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="word"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcWord={score:score,dict:dict,pickWord:pickWord};
})();
