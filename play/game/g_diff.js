/* Joychest: «Найди отличие». Отдельный файл: грузится только при входе в игру (g=diff).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Две картинки из объёмных фигур на подносах; на нижней несколько фигур другие. Коснитесь отличия на любой
   картинке. Отличие всегда в форме (или фигуры нет совсем), а не только в цвете — его видно и без различения цветов.
   Промахов три: кончились — проигрыш, продолжить можно за ролик. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{diff_t:"Spot the Difference",diff_tag:"Find what changed on the second tray",diff_help:"The two trays differ in a few places: a shape changed or is missing. Tap a difference on either tray. You have three misses.",diff_found:"Found {0} of {1}",diff_out:"Out of misses",diff_more:"+2 misses",diff_tip:"Tap a difference on either tray"},
    ru:{diff_t:"Найди отличие",diff_tag:"Найди, что изменилось на втором подносе",diff_help:"Подносы отличаются в нескольких местах: фигура другая или её нет. Коснитесь отличия на любом подносе. Промахов — три.",diff_found:"Найдено {0} из {1}",diff_out:"Промахи закончились",diff_more:"+2 промаха",diff_tip:"Коснись отличия на любой картинке"},
    uz:{diff_t:"Farqini top",diff_tag:"Ikkinchi patnisda nima o‘zgarganini top",diff_help:"Patnislar bir necha joyda farq qiladi: shakl boshqacha yoki yo‘q. Istalgan patnisda farqqa bosing. Xato — uchta.",diff_found:"Topildi {0} / {1}",diff_out:"Xatolar tugadi",diff_more:"+2 xato",diff_tip:"Istalgan rasmda farqqa bosing"},
    es:{diff_t:"Encuentra la diferencia",diff_tag:"Busca qué cambió en la segunda bandeja",diff_help:"Las bandejas difieren en varios lugares: una figura cambió o falta. Toca una diferencia en cualquiera. Tienes tres fallos.",diff_found:"Encontradas {0} de {1}",diff_out:"Sin fallos",diff_more:"+2 fallos",diff_tip:"Toca una diferencia en cualquier bandeja"},
    pt:{diff_t:"Ache a diferença",diff_tag:"Veja o que mudou na segunda bandeja",diff_help:"As bandejas diferem em alguns lugares: uma forma mudou ou falta. Toque numa diferença em qualquer uma. Você tem três erros.",diff_found:"Achadas {0} de {1}",diff_out:"Acabaram os erros",diff_more:"+2 erros",diff_tip:"Toque numa diferença em qualquer bandeja"},
    tr:{diff_t:"Farkı Bul",diff_tag:"İkinci tepside neyin değiştiğini bul",diff_help:"Tepsiler birkaç yerde farklı: bir şekil değişmiş ya da yok. Herhangi bir tepsideki farka dokun. Üç hata hakkın var.",diff_found:"Bulunan {0} / {1}",diff_out:"Hata hakkı bitti",diff_more:"+2 hata",diff_tip:"Herhangi bir tepsideki farka dokun"},
    de:{diff_t:"Finde den Unterschied",diff_tag:"Finde, was sich auf dem zweiten Tablett geändert hat",diff_help:"Die Tabletts unterscheiden sich an einigen Stellen: Eine Form ist anders oder fehlt. Tippe auf einen Unterschied auf einem der Tabletts. Du hast drei Fehlversuche.",diff_found:"Gefunden {0} von {1}",diff_out:"Keine Fehlversuche mehr",diff_more:"+2 Fehlversuche",diff_tip:"Tippe auf einen Unterschied"},
    fr:{diff_t:"Trouvez la différence",diff_tag:"Trouvez ce qui a changé sur le second plateau",diff_help:"Les plateaux diffèrent à quelques endroits : une forme a changé ou manque. Touchez une différence sur l’un ou l’autre. Vous avez trois erreurs.",diff_found:"Trouvées {0} sur {1}",diff_out:"Plus d’erreurs permises",diff_more:"+2 erreurs",diff_tip:"Touchez une différence sur l’un des plateaux"},
    id:{diff_t:"Cari Perbedaan",diff_tag:"Temukan yang berubah di nampan kedua",diff_help:"Kedua nampan berbeda di beberapa tempat: bentuk berubah atau hilang. Ketuk perbedaan di nampan mana saja. Kamu punya tiga kesalahan.",diff_found:"Ketemu {0} dari {1}",diff_out:"Kesempatan habis",diff_more:"+2 kesempatan",diff_tip:"Ketuk perbedaan di nampan mana saja"},
    it:{diff_t:"Trova la differenza",diff_tag:"Trova cosa è cambiato nel secondo vassoio",diff_help:"I vassoi differiscono in alcuni punti: una forma è cambiata o manca. Tocca una differenza su uno dei due. Hai tre errori.",diff_found:"Trovate {0} di {1}",diff_out:"Errori finiti",diff_more:"+2 errori",diff_tip:"Tocca una differenza su uno dei vassoi"},
    nl:{diff_t:"Zoek het verschil",diff_tag:"Zoek wat er veranderde op het tweede dienblad",diff_help:"De dienbladen verschillen op een paar plekken: een vorm is anders of ontbreekt. Tik op een verschil op een van beide. Je hebt drie missers.",diff_found:"Gevonden {0} van {1}",diff_out:"Geen missers meer",diff_more:"+2 missers",diff_tip:"Tik op een verschil op een van de dienbladen"},
    pl:{diff_t:"Znajdź różnicę",diff_tag:"Znajdź, co zmieniło się na drugiej tacy",diff_help:"Tace różnią się w kilku miejscach: kształt jest inny albo go brak. Dotknij różnicy na dowolnej tacy. Masz trzy pomyłki.",diff_found:"Znaleziono {0} z {1}",diff_out:"Koniec pomyłek",diff_more:"+2 pomyłki",diff_tip:"Dotknij różnicy na dowolnej tacy"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#e86fb2" stroke="#fff" stroke-width="3"/>'+
    '<rect x="9" y="10" width="46" height="20" rx="6" fill="#fff6fb"/><rect x="9" y="34" width="46" height="20" rx="6" fill="#fff6fb"/>'+
    '<circle cx="19" cy="20" r="5" fill="#2457e6"/><rect x="28" y="15" width="10" height="10" rx="2" fill="#ff7a1a"/><path d="M47 14l6 11h-12z" fill="#1a7f45"/>'+
    '<circle cx="19" cy="44" r="5" fill="#2457e6"/><circle cx="33" cy="44" r="5.5" fill="#ff7a1a"/><path d="M47 38l6 11h-12z" fill="#1a7f45"/><circle cx="33" cy="44" r="8.5" fill="none" stroke="#0e1016" stroke-width="2.4"/></svg>';

  var SH=["c","s","p","d","t"],CL=["#2457E6","#FF7A1A","#1A7F45","#E5352B","#8A4FD6","#0EA5E9"];
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  function plan(l){if(l<=1)return {c:3,r:2,n:1};if(l<=4)return {c:4,r:3,n:2};if(l<=9)return {c:4,r:4,n:3};if(l<=19)return {c:5,r:4,n:3};if(l<=35)return {c:5,r:5,n:4};return {c:6,r:5,n:5}}
  function gen(l,seed){
    var p=plan(seed!=null&&!window.jcMode?15:l),r=mulberry((seed!=null?seed:l*48271+9)>>>0),N=p.c*p.r;
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>4)p.n=Math.min(N-2,p.n+1);
    var top=[],bot=[];for(var i=0;i<N;i++){var it={s:SH[Math.floor(r()*SH.length)],c:Math.floor(r()*CL.length)};top.push(it);bot.push({s:it.s,c:it.c})}
    var idx=[];for(var k=0;k<N;k++)idx.push(k);for(var j=N-1;j>0;j--){var q=Math.floor(r()*(j+1)),t=idx[j];idx[j]=idx[q];idx[q]=t}
    var diffs=idx.slice(0,p.n).sort(function(a,b){return a-b});
    // На поздних уровнях отличие тоньше: форма меняется на похожую (круг ↔ квадрат с круглыми углами), а не исчезает.
    diffs.forEach(function(k,m){var s=bot[k].s;if(l>=12&&m%2===0){bot[k].s=s==="c"?"s":s==="s"?"c":s==="p"?"c":s==="d"?"t":"d"}
      else if(m%3===2)bot[k].s="n";else{var ns;do{ns=SH[Math.floor(r()*SH.length)]}while(ns===s);bot[k].s=ns}});
    return {cols:p.c,rows:p.r,top:top,bot:bot,diffs:diffs,demo:l===1&&seed==null}}

  function dark(h){var n=parseInt(h.slice(1),16);return "rgb("+[(n>>16)&255,(n>>8)&255,n&255].map(function(v){return Math.round(v*0.66)}).join(",")+")"}
  function shape(it){if(it.s==="n")return "";var c=CL[it.c];return '<i class="jdf-s '+it.s+'" style="--c:'+c+';--d:'+dark(c)+'"></i>'}

  function create(st,api,d){
    var W=Math.min(Math.min(innerWidth,520)-28,360),found={},miss=0,lives=3,done=false,dead=false,timers=[],extra=false,startAt=Date.now(),hintK=-1;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.f){found=sv.f;miss=sv.m||0;lives=sv.l||3;extra=!!sv.x}
    function save(){api.save({f:found,m:miss,l:lives,x:extra})}
    var cell=Math.floor((W-24)/d.cols);
    function tray(items,which){var h="";items.forEach(function(it,k){h+='<button class="jdf-c" data-k="'+k+'" data-t="'+which+'" aria-label="'+(k+1)+'">'+shape(it)+"</button>"});
      return '<div class="jdf-tray"><div class="jdf-g" style="grid-template-columns:repeat('+d.cols+','+cell+'px);--cell:'+cell+'px">'+h+"</div></div>"}
    st.innerHTML='<div class="jdf" style="width:'+W+'px">'+tray(d.top,"a")+'<div class="jdf-mid"><span class="jdf-lv"></span></div>'+tray(d.bot,"b")+"</div>";
    var root=st.firstChild;
    function render(){var n=0;
      root.querySelectorAll(".jdf-c").forEach(function(b){var k=+b.dataset.k;b.classList.toggle("ok",!!found[k]);b.classList.toggle("hint",k===hintK&&!found[k]);if(found[k])n++});
      var lv="";for(var i=0;i<lives;i++)lv+='<i class="'+(i<lives-miss?"on":"")+'"></i>';root.querySelector(".jdf-lv").innerHTML=lv;
      api.status(T("diff_found","<b>"+n+"</b>",d.diffs.length))}
    function tap(b){if(done)return;hideHand();api.play();var k=+b.dataset.k;if(found[k])return;
      if(d.diffs.indexOf(k)>=0){found[k]=1;hintK=-1;api.sfx("note",Object.keys(found).length);api.buzz(12);render();save();
        if(Object.keys(found).length===d.diffs.length)return win();return}
      miss++;api.mistake();api.sfx("err");api.buzz(30);b.classList.remove("no");void b.offsetWidth;b.classList.add("no");render();save();
      window.jcEv&&jcEv("diff_miss",{level:api.level,miss:miss});
      if(miss>=lives)lose()}
    function win(){done=true;root.classList.add("win");api.sfx("win");
      window.jcEv&&jcEv("diff_end",{level:api.level,result:"win",miss:miss,seconds:Math.round((Date.now()-startAt)/1000)});
      api.arm(miss===0?3:miss===1?2:1);later(function(){api.win(miss===0?3:miss===1?2:1)},700)}
    function lose(){done=true;window.jcEv&&jcEv("diff_end",{level:api.level,result:"out",miss:miss,seconds:Math.round((Date.now()-startAt)/1000)});
      later(function(){api.lose(T("diff_out"),{revive:extra?null:function(){extra=true;done=false;lives+=2;render();save()},reviveLabel:T("diff_more")})},400)}
    function hint(){if(done)return false;for(var i=0;i<d.diffs.length;i++)if(!found[d.diffs[i]]){hintK=d.diffs[i];break}render();later(function(){hintK=-1;render()},2200)}
    root.addEventListener("click",function(e){var b=e.target.closest(".jdf-c");b&&tap(b)});
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo){later(function(){var b=root.querySelector('.jdf-c[data-t="b"][data-k="'+d.diffs[0]+'"]');if(!b)return;hand=document.createElement("div");hand.className="jdf-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';
      var rr=root.getBoundingClientRect(),br=b.getBoundingClientRect();hand.style.left=(br.left-rr.left+br.width*0.35)+"px";hand.style.top=(br.top-rr.top+br.height*0.45)+"px";root.appendChild(hand)},150)}
    api.controls([api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    render();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("diff"):T("diff_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand()}};
  }

  var css=document.createElement("style");css.textContent=[
".jdf{position:relative;display:flex;flex-direction:column;align-items:center;perspective:900px;user-select:none;-webkit-user-select:none}",
".jdf-tray{padding:10px;border-radius:20px;background:#E86FB2;box-shadow:0 14px 0 #A83E7C,0 30px 22px #0e101640;transform:rotateX(18deg);transform-origin:50% 100%}",
".jdf-g{display:grid;gap:2px;padding:6px 2px;border-radius:14px;background:#FFF6FB}",
".jdf-c{position:relative;height:var(--cell);border:0;outline:none;-webkit-tap-highlight-color:transparent;background:transparent;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:50%}",
".jdf-c::after{content:'';position:absolute;inset:4%;border-radius:50%;border:4px solid transparent;box-sizing:border-box}",
".jdf-c.ok::after{border-color:#0E1016;background:#B9F27C66}.jdf-c.hint::after{border:4px dashed #0E1016;background:#FFE08A88}",
".jdf-c.no{animation:jdfNo .3s}@keyframes jdfNo{25%,75%{transform:translateX(-4px)}50%{transform:translateX(4px)}}",
".jdf-s{position:relative;z-index:1;display:block;transform:translateY(-4px)}",
".jdf-s.c{width:62%;height:62%;border-radius:50%;background:var(--c);box-shadow:0 6px 0 var(--d)}",
".jdf-s.s{width:56%;height:56%;border-radius:20%;background:var(--c);box-shadow:0 6px 0 var(--d)}",
".jdf-s.p{width:74%;height:34%;border-radius:999px;background:var(--c);box-shadow:0 6px 0 var(--d)}",
".jdf-s.d{width:44%;height:44%;border-radius:12%;background:var(--c);transform:translateY(-4px) rotate(45deg);box-shadow:4px 4px 0 var(--d)}",
".jdf-s.t{width:0;height:0;border-left:calc(var(--cell)*.32) solid transparent;border-right:calc(var(--cell)*.32) solid transparent;border-bottom:calc(var(--cell)*.56) solid var(--c);filter:drop-shadow(0 6px 0 var(--d))}",
".jdf-mid{height:54px;display:flex;align-items:center;justify-content:center}",
".jdf-lv{display:flex;gap:6px}.jdf-lv i{width:14px;height:14px;border-radius:50%;border:2.5px solid #C8231A;box-sizing:border-box}.jdf-lv i.on{background:#FFC533;border-color:#C9960F}",
".jdf.win .jdf-c.ok::after{animation:jdfWin .6s ease-out}@keyframes jdfWin{50%{transform:scale(1.15)}}",
".jdf-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;animation:jdfTap 1.1s ease-in-out infinite}",
"@keyframes jdfTap{0%,100%{transform:translateY(0) scale(1)}45%{transform:translateY(8px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jdf-c.no,.jdf.win .jdf-c.ok::after,.jdf-hand{animation:none}}"
  ].join("");document.head.appendChild(css);

  (function(){
    function cloud(x,y,w){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w/3)+'" rx="'+(w/6)+'" fill="#fff" opacity=".8"/>'}
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#FBD3EA"/>'+
      cloud(20,110,70)+cloud(310,300,60)+'<rect x="0" y="584" width="390" height="260" fill="#F2A9D2"/><rect x="0" y="772" width="390" height="72" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.diff=svg}catch(e){}
  })();

  var Game={id:"diff",accent:"#a83e7c",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.diff=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="diff"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcDiff={gen:gen};
})();
