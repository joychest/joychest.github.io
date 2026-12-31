/* Joychest: «Цепочка слов». Отдельный файл: грузится только при входе в игру (g=chain).
   Превратить одно слово из 4 букв в другое, меняя по одной букве; каждое промежуточное слово должно быть в словаре.
   Управление: тап по клетке текущего слова выбирает букву, тап по клавише ставит новую — если получилось слово,
   оно добавляется в цепочку. «Шаг назад» убирает последнее слово. Подсказка показывает следующее слово кратчайшего пути.
   Словари те же, что у «Слова дня» (w_ru.js, w_en.js), язык общий с ним. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{chain_left:"{0} left",chain_t:"Word Chain",chain_tag:"Change one letter at a time",chain_help:"Turn the top word into the goal word. Each step changes exactly one letter, and every step must be a real word. Tap a letter, then tap a key.",chain_steps:"Steps: {0} · best {1}",chain_bad:"Not a word",chain_back:"Step back",chain_out:"Out of steps",chain_more:"+4 steps",chain_tip:"Tap a letter, then a key",chain_goal:"Goal"},
    ru:{chain_left:"осталось {0}",chain_t:"Цепочка слов",chain_tag:"Меняй по одной букве",chain_help:"Превратите верхнее слово в слово-цель. За шаг меняется ровно одна буква, и каждый шаг — настоящее слово. Нажмите на букву, затем на клавишу.",chain_steps:"Шагов: {0} · лучший путь {1}",chain_bad:"Такого слова нет",chain_back:"Шаг назад",chain_out:"Шаги закончились",chain_more:"+4 шага",chain_tip:"Нажми на букву, потом на клавишу",chain_goal:"Цель"},
    uz:{chain_left:"qoldi {0}",chain_t:"So‘z zanjiri",chain_tag:"Bittadan harf almashtir",chain_help:"Yuqoridagi so‘zni maqsad so‘ziga aylantiring. Har qadamda bitta harf o‘zgaradi va har qadam haqiqiy so‘z bo‘lishi kerak. Hozircha so‘zlar rus va ingliz tilida.",chain_steps:"Qadamlar: {0} · eng yaxshi {1}",chain_bad:"Bunday so‘z yo‘q",chain_back:"Orqaga",chain_out:"Qadamlar tugadi",chain_more:"+4 qadam",chain_tip:"Harfga, keyin tugmaga bosing",chain_goal:"Maqsad"},
    es:{chain_left:"quedan {0}",chain_t:"Cadena de palabras",chain_tag:"Cambia una letra cada vez",chain_help:"Convierte la palabra de arriba en la palabra objetivo. Cada paso cambia una letra y debe ser una palabra real (en inglés o ruso).",chain_steps:"Pasos: {0} · mejor {1}",chain_bad:"No es una palabra",chain_back:"Atrás",chain_out:"Sin pasos",chain_more:"+4 pasos",chain_tip:"Toca una letra y luego una tecla",chain_goal:"Meta"},
    pt:{chain_left:"restam {0}",chain_t:"Corrente de palavras",chain_tag:"Troque uma letra por vez",chain_help:"Transforme a palavra de cima na palavra-alvo. Cada passo troca uma letra e precisa ser uma palavra real (em inglês ou russo).",chain_steps:"Passos: {0} · melhor {1}",chain_bad:"Não é uma palavra",chain_back:"Voltar",chain_out:"Sem passos",chain_more:"+4 passos",chain_tip:"Toque numa letra e depois numa tecla",chain_goal:"Alvo"},
    tr:{chain_left:"{0} kaldı",chain_t:"Kelime Zinciri",chain_tag:"Her seferinde bir harf değiştir",chain_help:"Üstteki kelimeyi hedef kelimeye dönüştür. Her adımda bir harf değişir ve her adım gerçek bir kelime olmalı (İngilizce veya Rusça).",chain_steps:"Adım: {0} · en iyi {1}",chain_bad:"Kelime değil",chain_back:"Geri",chain_out:"Adımlar bitti",chain_more:"+4 adım",chain_tip:"Bir harfe, sonra bir tuşa dokun",chain_goal:"Hedef"},
    de:{chain_left:"noch {0}",chain_t:"Wortkette",chain_tag:"Ändere immer einen Buchstaben",chain_help:"Verwandle das obere Wort in das Zielwort. Jeder Schritt ändert genau einen Buchstaben und muss ein echtes Wort sein (Englisch oder Russisch).",chain_steps:"Schritte: {0} · beste {1}",chain_bad:"Kein Wort",chain_back:"Zurück",chain_out:"Keine Schritte mehr",chain_more:"+4 Schritte",chain_tip:"Tippe einen Buchstaben, dann eine Taste",chain_goal:"Ziel"},
    fr:{chain_left:"reste {0}",chain_t:"Chaîne de mots",chain_tag:"Une lettre à la fois",chain_help:"Transformez le mot du haut en mot cible. Chaque étape change une lettre et doit être un vrai mot (en anglais ou en russe).",chain_steps:"Étapes : {0} · meilleur {1}",chain_bad:"Pas un mot",chain_back:"Retour",chain_out:"Plus d’étapes",chain_more:"+4 étapes",chain_tip:"Touchez une lettre puis une touche",chain_goal:"Cible"},
    id:{chain_left:"sisa {0}",chain_t:"Rantai Kata",chain_tag:"Ganti satu huruf tiap langkah",chain_help:"Ubah kata atas menjadi kata tujuan. Tiap langkah mengganti satu huruf dan harus kata sungguhan (Inggris atau Rusia).",chain_steps:"Langkah: {0} · terbaik {1}",chain_bad:"Bukan kata",chain_back:"Mundur",chain_out:"Langkah habis",chain_more:"+4 langkah",chain_tip:"Ketuk huruf, lalu tombol",chain_goal:"Tujuan"},
    it:{chain_left:"restano {0}",chain_t:"Catena di parole",chain_tag:"Cambia una lettera alla volta",chain_help:"Trasforma la parola in alto nella parola obiettivo. Ogni passo cambia una lettera e deve essere una parola vera (inglese o russo).",chain_steps:"Passi: {0} · migliore {1}",chain_bad:"Non è una parola",chain_back:"Indietro",chain_out:"Passi finiti",chain_more:"+4 passi",chain_tip:"Tocca una lettera, poi un tasto",chain_goal:"Obiettivo"},
    nl:{chain_left:"nog {0}",chain_t:"Woordketting",chain_tag:"Verander één letter per keer",chain_help:"Verander het bovenste woord in het doelwoord. Elke stap verandert één letter en moet een echt woord zijn (Engels of Russisch).",chain_steps:"Stappen: {0} · beste {1}",chain_bad:"Geen woord",chain_back:"Terug",chain_out:"Geen stappen meer",chain_more:"+4 stappen",chain_tip:"Tik een letter, dan een toets",chain_goal:"Doel"},
    pl:{chain_left:"zostało {0}",chain_t:"Łańcuch słów",chain_tag:"Zmieniaj po jednej literze",chain_help:"Zamień górne słowo w słowo docelowe. Każdy krok zmienia jedną literę i musi być prawdziwym słowem (angielskim lub rosyjskim).",chain_steps:"Kroki: {0} · najlepiej {1}",chain_bad:"To nie słowo",chain_back:"Cofnij",chain_out:"Koniec kroków",chain_more:"+4 kroki",chain_tip:"Dotknij litery, potem klawisza",chain_goal:"Cel"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#e6d3ae" stroke="#fff" stroke-width="3"/>'+
    '<rect x="14" y="9" width="36" height="12" rx="3" fill="#fff"/><rect x="14" y="26" width="36" height="12" rx="3" fill="#fff"/><rect x="30" y="26" width="9" height="12" rx="2" fill="#ffc533"/>'+
    '<rect x="14" y="43" width="36" height="12" rx="3" fill="#1a7f45"/><path d="M32 21v5M32 38v5" stroke="#a8926b" stroke-width="3"/></svg>';

  function defLang(){var l=(typeof LANG!=="undefined"?LANG:"en");try{var s=store.get("word_lang","");if(s)return s}catch(x){}return l==="ru"||l==="uz"||l==="kk"||l==="ky"||l==="be"||l==="uk"?"ru":"en"}
  var DL=defLang();
  if(!(window.JCW&&window.JCW[DL]))document.write('<script src="w_'+DL+'.js"><\/script>');
  function loadDict(lang,cb){if(window.JCW&&window.JCW[lang])return cb();var s=document.createElement("script");s.src="w_"+lang+".js";s.onload=function(){cb()};s.onerror=function(){cb()};document.head.appendChild(s)}
  var cache={};
  function dict(lang){if(cache[lang])return cache[lang];var J=window.JCW&&window.JCW[lang];if(!J)return null;
    var v={},i;for(i=0;i+4<=J.g4.length;i+=4)v[J.g4.substr(i,4)]=1;for(i=0;i+4<=J.p4.length;i+=4)v[J.p4.substr(i,4)]=1;
    var byLen={};J.lad.split(" ").forEach(function(s){var p=s.split(":");var d=+p[2];(byLen[d]=byLen[d]||[]).push({a:p[0],b:p[1],d:d})});
    var bk={};Object.keys(v).forEach(function(w){for(var k=0;k<4;k++){var key=w.slice(0,k)+"_"+w.slice(k+1);(bk[key]=bk[key]||[]).push(w)}});
    return cache[lang]={valid:v,lad:byLen,bk:bk}}
  // Кратчайший путь от слова до цели (поиск в ширину по всему словарю допустимых слов).
  function path(D,from,to){if(from===to)return [from];var prev={},q=[from];prev[from]="";
    for(var h=0;h<q.length;h++){var u=q[h];for(var k=0;k<4;k++){var arr=D.bk[u.slice(0,k)+"_"+u.slice(k+1)]||[];
      for(var j=0;j<arr.length;j++){var v=arr[j];if(prev[v]!=null)continue;prev[v]=u;if(v===to){var p=[v];while(prev[p[0]])p.unshift(prev[p[0]]);return p}q.push(v)}}}
    return null}
  var KB={ru:["йцукенгшщзхъ","фывапролджэ","ячсмитьбю"],en:["qwertyuiop","asdfghjkl","zxcvbnm"]};

  function gen(l,seed){return {l:l,seed:seed,daily:seed!=null&&!window.jcMode,demo:l===1&&seed==null}}
  function pickPair(D,d){var len=d.seed!=null?(d.l<=8?(d.seed%2?4:3):d.seed%2?5:4):d.l<=8?3:d.l<=20?4:d.l<=40?5:6;var g=D.lad[len]||D.lad[4]||D.lad[3];
    var i=d.seed!=null?((d.seed>>>0)>>>3)%g.length:(d.l*13+5)%g.length;return g[i]}

  function create(st,api,d){
    var lang=defLang(),D=null,pr=null,chain=[],sel=0,done=false,dead=false,timers=[],limit=0,opt=0,extra=0,helped=false,startAt=Date.now(),changed={};
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var KW=Math.min(innerWidth,520)-10,W=Math.min(KW-24,340),tile=Math.min(54,Math.floor((W-70)/4));
    // Клавиатура — отдельная панель между полем и кнопками; поле занимает всё оставшееся место и прокручивается внутри.
    var kb=document.createElement("div");kb.className="jch-kb";st.parentNode.insertBefore(kb,st.nextSibling);buildKb();
    var SH=Math.max(240,st.clientHeight-24);
    st.innerHTML='<div class="jch" style="width:'+W+'px;height:'+SH+'px;--tile:'+tile+'px;--trw:'+W+'px">'+
      '<div class="jch-tray"><div class="jch-list"></div></div></div>';
    var root=st.firstChild,list=root.querySelector(".jch-list");
    function start(){D=dict(lang);if(!D)return;pr=pickPair(D,d);opt=pr.d;limit=opt+(d.demo?20:6);chain=[pr.a];changed={};extra=0;
      var sv=api.load();if(sv&&sv.lang===lang&&sv.a===pr.a&&sv.chain){chain=sv.chain;changed=sv.ch||{};extra=sv.x||0;limit+=extra*4}
      pickSel();buildKb();render()}
    function save(){api.save({lang:lang,a:pr.a,chain:chain,ch:changed,x:extra})}
    function cur(){return chain[chain.length-1]}
    function pickSel(){var c=cur();for(var k=0;k<4;k++)if(c[k]!==pr.b[k]){sel=k;return}sel=0}
    function buildKb(){var h="";KB[lang].forEach(function(r){h+='<div class="jwd-kr">';r.split("").forEach(function(ch){h+='<button data-k="'+ch+'">'+ch.toUpperCase()+"</button>"});h+="</div>"});kb.innerHTML=h}
    function cell(c,cls,k,act){return '<div class="t '+cls+'"'+(act?' data-p="'+k+'" role="button" aria-label="'+c+'"':"")+">"+c.toUpperCase()+"</div>"}
    function render(){var h="",c=cur();
      chain.forEach(function(w,i){var last=i===chain.length-1&&!done;h+='<div class="jch-row'+(last?" cur":"")+(done&&w===pr.b?" goal":"")+'">';
        for(var k=0;k<4;k++){var cls=(done&&w===pr.b)?"ok":changed[i]===k?"chg":"w";if(last&&k===sel)cls+=" sel";if(w[k]===pr.b[k]&&!(done&&w===pr.b))cls+=" m";h+=cell(w[k],cls,k,last)}
        h+="</div>";if(i<chain.length-1||!done)h+='<div class="jch-link"></div>'});
      if(!done){h+='<div class="jch-row goal-ghost"><span>'+T("chain_goal")+"</span>";for(var k=0;k<4;k++)h+=cell(pr.b[k],"gl"+(c[k]===pr.b[k]?" hit":""),k,false);h+="</div>"}
      list.innerHTML=h;var r=list.querySelector(".jch-row.cur");r&&r.scrollIntoView&&r.scrollIntoView({block:"nearest"});
      api.status(T("chain_steps","<b>"+(chain.length-1)+"</b>",opt)+(limit-(chain.length-1)<=3?" · "+T("chain_left",limit-(chain.length-1)):""));
      var b=api.button("back");b&&(b.disabled=chain.length<2||done)}
    function shake(){var r=list.querySelector(".jch-row.cur");r&&(r.classList.remove("shake"),void r.offsetWidth,r.classList.add("shake"));api.toast(T("chain_bad"),1400);api.sfx("err");api.buzz(25)}
    function put(ch){if(done||!D)return;api.play();var c=cur();if(c[sel]===ch)return;var w=c.slice(0,sel)+ch+c.slice(sel+1);
      if(!D.valid[w]&&w!==pr.b)return shake();
      var back=chain.indexOf(w);if(back>=0){chain=chain.slice(0,back+1);Object.keys(changed).forEach(function(i){if(+i>back)delete changed[i]})}
      else{chain.push(w);changed[chain.length-1]=sel}
      api.sfx("note",Math.min(7,chain.length));api.buzz(8);
      window.jcEv&&jcEv("chain_step",{level:api.level,lang:lang,n:chain.length-1});
      if(w===pr.b)return win();pickSel();render();save();
      if(chain.length-1>=limit)lose()}
    function win(){done=true;render();root.classList.add("win");api.sfx("win");var n=chain.length-1;end("win");
      api.arm(n<=opt&&!helped?3:n<=opt+2?2:1);later(function(){api.win(n<=opt&&!helped?3:n<=opt+2?2:1)},900)}
    function lose(){done=true;end("lose");later(function(){api.lose(T("chain_out"),{undo:function(){done=false;back();},revive:extra>=2?null:function(){extra++;limit+=4;done=false;render();save()},reviveLabel:T("chain_more")})},400)}
    function end(kind){window.jcEv&&jcEv("chain_end",{level:api.level,lang:lang,result:kind,steps:chain.length-1,best:opt,helped:helped,seconds:Math.round((Date.now()-startAt)/1000)})}
    function back(){if(chain.length<2||!D)return;delete changed[chain.length-1];chain.pop();done=false;pickSel();api.sfx("tap");render();save()}
    function hint(){if(done||!D)return;var p=path(D,cur(),pr.b);if(!p||p.length<2)return;var nx=p[1];
      for(var k=0;k<4;k++)if(nx[k]!==cur()[k]){sel=k;helped=true;put(nx[k]);return}}
    list.addEventListener("click",function(e){var c=e.target.closest("[data-p]");if(!c||done)return;sel=+c.dataset.p;api.sfx("tap");render()});
    kb.addEventListener("click",function(e){var b=e.target.closest("button");b&&put(b.dataset.k)});
    window.jcWordLang=function(l){if(dead||l===lang)return;lang=l;done=false;api.save(null);loadDict(lang,start)};
    function kd(e){if(e.ctrlKey||e.metaKey||e.altKey||done)return;var k=e.key;
      if(k==="ArrowLeft"){sel=(sel+3)%4;render();e.preventDefault();return}if(k==="ArrowRight"){sel=(sel+1)%4;render();e.preventDefault();return}
      if(k==="Backspace"){back();e.preventDefault();return}
      k=(k||"").toLowerCase().replace("ё","е");if(k.length!==1||KB[lang].join("").indexOf(k)<0)return;e.preventDefault();put(k)}
    window.addEventListener("keydown",kd);
    api.controls([{label:IC.undo+" "+T("chain_back"),id:"back",onClick:back},api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    loadDict(lang,start);
    api.guided&&later(function(){api.toast(window.jcTip?jcTip("chain"):T("chain_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);window.removeEventListener("keydown",kd);kb.remove()}};
  }

  var css=document.createElement("style");css.textContent=[
".jch{box-sizing:border-box;padding-bottom:18px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;perspective:900px;user-select:none;-webkit-user-select:none}",
".jwd-lang{display:flex;padding:3px;border-radius:16px;background:#ffffffbf}.jwd-lang button{height:40px;min-width:52px;border:0;border-radius:13px;background:transparent;color:#0E1016;font:800 13px Manrope,system-ui,sans-serif;cursor:pointer}.jwd-lang button[aria-pressed=true]{background:#0E1016;color:#fff}",
".jch-tray{width:var(--trw);box-sizing:border-box;padding:14px 12px;border-radius:20px;background:#E6D3AE;box-shadow:0 16px 0 #A8926B,0 34px 24px #0e101640;transform:rotateX(14deg);transform-origin:50% 100%;max-height:100%;min-height:0;overflow-y:auto}",
".jch-list{display:flex;flex-direction:column;align-items:center}",
".jch-row{position:relative;display:flex;gap:6px}.jch-link{width:4px;height:12px;background:#A8926B;border-radius:2px}",
".jch-row .t{width:var(--tile);height:calc(var(--tile)*.9);border-radius:9px;display:flex;align-items:center;justify-content:center;font:800 calc(var(--tile)*.46)/1 Manrope,system-ui,sans-serif;transform:translateY(-4px)}",
".jch-row .w{background:#fff;color:#0E1016;box-shadow:0 6px 0 #B9BED0}.jch-row .chg{background:#FFC533;color:#0E1016;box-shadow:0 6px 0 #C9960F}",
".jch-row .ok{background:#1A7F45;color:#fff;box-shadow:0 6px 0 #0F5A30}",
".jch-row .t.m{text-decoration:underline;text-decoration-color:#1A7F45;text-decoration-thickness:3px;text-underline-offset:4px}",
".jch-row.cur .t{cursor:pointer}.jch-row.cur .t.sel{outline:3px solid #1C46C2;outline-offset:2px;transform:translateY(-8px)}",
".jch-row.goal-ghost{margin-top:4px}.jch-row.goal-ghost span{position:absolute;left:-2px;top:-18px;font:800 11px Manrope,system-ui,sans-serif;color:#1A7F45}",
".jch-row .gl{background:transparent;color:#1A7F45;border:3px dashed #1A7F45;box-sizing:border-box;transform:none}.jch-row .gl.hit{background:#1A7F4526}",
".jch-row.shake{animation:jwdShake .35s}@keyframes jwdShake{25%,75%{transform:translateX(-6px)}50%{transform:translateX(6px)}}",
".jch.win .jch-row.goal .t{animation:jchWin .6s ease-out}@keyframes jchWin{50%{transform:translateY(-14px)}}",
".jch-kb{box-sizing:border-box;width:100%;max-width:560px;margin:0 auto;padding:4px 4px 2px;display:flex;flex-direction:column;gap:8px;user-select:none;-webkit-user-select:none}.jch-kb .jwd-kr{display:flex;gap:4px;justify-content:center}",
".jch-kb button{flex:1 1 0;max-width:48px;min-width:0;height:min(52px,6.4vh);border:0;border-radius:8px;background:#fff;color:#0E1016;font:800 17px Manrope,system-ui,sans-serif;box-shadow:0 4px 0 #B9BED0;cursor:pointer;padding:0}",
".jch-kb button:active{transform:translateY(3px);box-shadow:0 1px 0 #B9BED0}",
"@media (prefers-reduced-motion:reduce){.jch-row.shake,.jch.win .jch-row.goal .t{animation:none}}"
  ].join("");document.head.appendChild(css);

  (function(){
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#F3E6C8"/>'+
      '<rect x="0" y="560" width="390" height="284" fill="#E0CB9E"/><rect x="0" y="650" width="390" height="194" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.chain=svg}catch(e){}
  })();

  // Пункт в настройках паузы: язык слов (по умолчанию — язык приложения).
  function langItem(){var cur=defLang();return {label:"🔤 "+(cur==="ru"?"Русские слова":"English words"),keep:true,onClick:function(btn){var n=defLang()==="ru"?"en":"ru";try{store.set("word_lang",n)}catch(x){}
    btn.innerHTML="🔤 "+(n==="ru"?"Русские слова":"English words");if(!(window.JCW&&window.JCW[n])){var sc=document.createElement("script");sc.src="w_"+n+".js";sc.onload=function(){window.jcWordLang&&jcWordLang(n)};document.head.appendChild(sc)}else window.jcWordLang&&jcWordLang(n)}}}
  var Game={id:"chain",accent:"#1a7f45",icon:ICON,gen:gen,create:create,settings:function(a){a.push(langItem())}};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.chain=14;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="chain"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcChain={dict:dict,path:path,pickPair:pickPair};
})();
