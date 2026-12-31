/* Joychest: «Найди отличие». Отдельный файл: грузится только при входе в игру (g=diff).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Две картинки из объёмных фигур на подносах; на нижней несколько фигур другие. Коснитесь отличия на любой
   картинке. Отличие всегда в форме (или фигуры нет совсем), а не только в цвете — его видно и без различения цветов.
   Промахов три: кончились — проигрыш, продолжить можно за ролик. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{diff_t:"Spot the Difference",diff_tag:"Find what changed in the second picture",diff_help:"The two pictures differ in a few places: an item changed or is missing. Tap a difference on either picture. You have three misses.",diff_found:"Found {0} of {1}",diff_out:"Out of misses",diff_more:"+2 misses",diff_tip:"Tap a difference on either picture"},
    ru:{diff_t:"Найди отличие",diff_tag:"Найди, что изменилось на второй картинке",diff_help:"Картинки отличаются в нескольких местах: предмет другой или его нет. Коснитесь отличия на любой картинке. Промахов — три.",diff_found:"Найдено {0} из {1}",diff_out:"Промахи закончились",diff_more:"+2 промаха",diff_tip:"Коснись отличия на любой картинке"},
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
    var p=plan(seed!=null&&!window.jcMode&&l>8?15:l),r=mulberry((seed!=null?seed:l*48271+9)>>>0),N=p.c*p.r;
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>4)p.n=Math.min(N-2,p.n+1);
    var top=[],bot=[];for(var i=0;i<N;i++){var it={s:SH[Math.floor(r()*SH.length)],c:Math.floor(r()*CL.length)};top.push(it);bot.push({s:it.s,c:it.c})}
    var idx=[];for(var k=0;k<N;k++)idx.push(k);for(var j=N-1;j>0;j--){var q=Math.floor(r()*(j+1)),t=idx[j];idx[j]=idx[q];idx[q]=t}
    var diffs=idx.slice(0,p.n).sort(function(a,b){return a-b});
    // На поздних уровнях отличие тоньше: форма меняется на похожую (круг ↔ квадрат с круглыми углами), а не исчезает.
    diffs.forEach(function(k,m){var s=bot[k].s;if(l>=12&&m%2===0){bot[k].s=s==="c"?"s":s==="s"?"c":s==="p"?"c":s==="d"?"t":"d"}
      else if(m%3===2)bot[k].s="n";else{var ns;do{ns=SH[Math.floor(r()*SH.length)]}while(ns===s);bot[k].s=ns}});
    return {cols:p.c,rows:p.r,top:top,bot:bot,diffs:diffs,demo:l===1&&seed==null}}

  function dark(h){var n=parseInt(h.slice(1),16);return "rgb("+[(n>>16)&255,(n>>8)&255,n&255].map(function(v){return Math.round(v*0.66)}).join(",")+")"}
  // Предметы на пляже вместо фигур: c мяч, s надувной круг, p рыба, d морская звезда, t парусник. Правила прежние.
  var OBJ={"c": "<ellipse cx='50' cy='88' rx='30' ry='7' fill='#8A5A34' opacity='.28'/><circle cx='50' cy='50' r='37' fill='#fff'/><path d='M50 13a37 37 0 0 1 35 25L50 50z' fill='var(--c)'/><path d='M80 72a37 37 0 0 1-42 13L50 50z' fill='var(--c)'/><path d='M16 65a37 37 0 0 1 6-39L50 50z' fill='var(--c)'/><circle cx='50' cy='50' r='7' fill='#fff'/><circle cx='50' cy='50' r='37' fill='none' stroke='var(--d)' stroke-width='4'/><ellipse cx='38' cy='28' rx='9' ry='5' fill='#fff' opacity='.85' transform='rotate(-32 38 28)'/>", "s": "<ellipse cx='50' cy='88' rx='32' ry='7' fill='#8A5A34' opacity='.28'/><circle cx='50' cy='50' r='28' fill='none' stroke='var(--d)' stroke-width='24'/><circle cx='50' cy='48' r='28' fill='none' stroke='#fff' stroke-width='19'/><circle cx='50' cy='48' r='28' fill='none' stroke='var(--c)' stroke-width='19' stroke-dasharray='22 22'/><path d='M28 30q8-12 22-13' fill='none' stroke='#fff' stroke-width='4' stroke-linecap='round' opacity='.8'/>", "p": "<ellipse cx='48' cy='80' rx='30' ry='6' fill='#8A5A34' opacity='.28'/><path d='M66 50L94 28q-7 22 0 44z' fill='var(--d)'/><ellipse cx='44' cy='50' rx='36' ry='25' fill='var(--c)'/><path d='M34 27q12-16 26 1-13-4-26-1z' fill='var(--d)'/><path d='M30 71q16 6 30-1-4 13-14 12-9 0-16-11z' fill='var(--d)'/><path d='M56 33q10 17 0 34M68 37q6 13 0 26' fill='none' stroke='#fff' stroke-width='4' stroke-linecap='round' opacity='.55'/><circle cx='26' cy='44' r='7.5' fill='#fff'/><circle cx='24.5' cy='44' r='3.6' fill='#1D2433'/><path d='M13 57q7 4 12 0' fill='none' stroke='var(--d)' stroke-width='3.4' stroke-linecap='round'/>", "d": "<ellipse cx='50' cy='88' rx='30' ry='6' fill='#8A5A34' opacity='.28'/><path d='M50 14l10.500 23 25 3-18.500 17 5 25-22-12.500-22 12.500 5-25L14.500 40l25-3z' fill='var(--d)' stroke='var(--d)' stroke-width='13' stroke-linejoin='round' transform='translate(0 4)'/><path d='M50 14l10.500 23 25 3-18.500 17 5 25-22-12.500-22 12.500 5-25L14.500 40l25-3z' fill='var(--c)' stroke='var(--c)' stroke-width='13' stroke-linejoin='round'/><circle cx='50' cy='20' r='3' fill='#fff' opacity='.7'/><circle cx='50' cy='32' r='3' fill='#fff' opacity='.7'/><circle cx='24' cy='43' r='3' fill='#fff' opacity='.7'/><circle cx='36' cy='47' r='3' fill='#fff' opacity='.7'/><circle cx='76' cy='43' r='3' fill='#fff' opacity='.7'/><circle cx='64' cy='47' r='3' fill='#fff' opacity='.7'/><circle cx='35' cy='72' r='3' fill='#fff' opacity='.7'/><circle cx='65' cy='72' r='3' fill='#fff' opacity='.7'/><circle cx='42' cy='51' r='3.6' fill='#1D2433'/><circle cx='58' cy='51' r='3.6' fill='#1D2433'/><path d='M44 60q6 5 12 0' fill='none' stroke='#1D2433' stroke-width='3' stroke-linecap='round'/>", "t": "<ellipse cx='50' cy='90' rx='34' ry='6' fill='#8A5A34' opacity='.28'/><path d='M48 8v56H16Q40 44 48 8z' fill='var(--c)'/><path d='M54 18q26 20 30 46H54z' fill='#fff'/><path d='M54 18q26 20 30 46H54z' fill='none' stroke='var(--d)' stroke-width='3' stroke-linejoin='round'/><rect x='48.5' y='6' width='5' height='64' rx='2' fill='#6B4423'/><path d='M10 68h80L78 88H24z' fill='var(--d)'/><path d='M10 68h80l-4 7H14z' fill='#fff' opacity='.85'/>"};
  function shape(it){if(it.s==="n")return "";var c=CL[it.c];return '<svg class="jdf-s" viewBox="0 0 100 100" aria-hidden="true" style="--c:'+c+';--d:'+dark(c)+'">'+OBJ[it.s]+'</svg>'}

  function create(st,api,d){
    var W=Math.min(Math.min(innerWidth,520)-28,360),found={},miss=0,lives=3,done=false,dead=false,timers=[],extra=false,startAt=Date.now(),hintK=-1;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.f){found=sv.f;miss=sv.m||0;lives=sv.l||3;extra=!!sv.x}
    function save(){api.save({f:found,m:miss,l:lives,x:extra})}
    var cell=Math.floor((W-24)/d.cols);
    // Пляж рисуем фигурами по размеру поля, углы скруглены в самих фигурах: картинка с обрезкой углов на части
    // видеочипов давала мусор по краям.
    function beach(){var w=d.cols*cell+(d.cols-1)*2+4,h=d.rows*cell+(d.rows-1)*2+12,R=20,y=Math.round(cell*.55),q=w/4,wv="q"+q/2+" -14 "+q+" -2t"+q+" 3 "+q+" -3 "+q+" 2",o="";
      for(var i=0;i<34;i++)o+='<circle cx="'+(8+(i*83)%(w-16))+'" cy="'+(y+18+(i*131)%Math.max(20,h-y-28))+'" r="'+(1+i%3*.6)+'" fill="#D9A24E" opacity=".45"/>';
      return '<svg class="jdf-sea" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" aria-hidden="true"><rect width="'+w+'" height="'+h+'" rx="'+R+'" fill="#F9D793"/>'+o+
        '<path d="M0 '+(y+2)+wv+'V'+R+'Q'+w+' 0 '+(w-R)+' 0H'+R+'Q0 0 0 '+R+'z" fill="#45C3DE"/><path d="M0 '+(y+2)+wv+'" fill="none" stroke="#fff" stroke-width="7" opacity=".92"/></svg>'}
    function tray(items,which){var h="";items.forEach(function(it,k){h+='<button class="jdf-c" data-k="'+k+'" data-t="'+which+'" aria-label="'+(k+1)+'">'+shape(it)+"</button>"});
      return '<div class="jdf-tray"><div class="jdf-g" style="grid-template-columns:repeat('+d.cols+','+cell+'px);--cell:'+cell+'px">'+beach()+h+"</div></div>"}
    st.innerHTML='<div class="jdf" style="width:'+W+'px">'+tray(d.top,"a")+'<div class="jdf-mid"><span class="jdf-lv"></span></div>'+tray(d.bot,"b")+"</div>";
    var root=st.firstChild;
    function render(){var n=Object.keys(found).length; /* одно отличие видно на двух картинках — считаем его один раз */
      root.querySelectorAll(".jdf-c").forEach(function(b){var k=+b.dataset.k;b.classList.toggle("ok",!!found[k]);b.classList.toggle("hint",k===hintK&&!found[k])});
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
".jdf{position:relative;display:flex;flex-direction:column;align-items:center;user-select:none;-webkit-user-select:none}",
".jdf-tray{padding:7px;border-radius:26px;background:#fff;box-shadow:0 7px 0 #B83A6C,0 12px 0 #7a1f4a26}",
".jdf-g{display:grid;gap:2px;padding:6px 2px;position:relative}.jdf-sea{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}",
".jdf-c{position:relative;height:var(--cell);border:0;outline:none;-webkit-tap-highlight-color:transparent;background:transparent;padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:50%}",
".jdf-c::after{content:'';position:absolute;inset:4%;border-radius:50%;border:4px solid transparent;box-sizing:border-box;z-index:2;pointer-events:none}",
".jdf-c.ok::after{border:6px solid #22C55E;box-shadow:0 0 0 2px #fff,inset 0 0 0 2px #fff;background:#B9F27C44}.jdf-c.hint::after{border:4px dashed #0E1016;background:#FFE08A88}",
".jdf-c.no{animation:jdfNo .3s}@keyframes jdfNo{25%,75%{transform:translateX(-4px)}50%{transform:translateX(4px)}}",
".jdf-s{position:relative;z-index:1;display:block;width:88%;height:88%;overflow:visible}",
".jdf-mid{height:40px;display:flex;align-items:center;justify-content:center}",
".jdf-lv{display:flex;gap:6px}.jdf-lv i{width:14px;height:14px;border-radius:50%;border:2.5px solid #C8231A;box-sizing:border-box}.jdf-lv i.on{background:#FFC533;border-color:#C9960F}",
".jdf.win .jdf-c.ok::after{animation:jdfWin .6s ease-out}@keyframes jdfWin{50%{transform:scale(1.15)}}",
".jdf-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;animation:jdfTap 1.1s ease-in-out infinite}",
"@keyframes jdfTap{0%,100%{transform:translateY(0) scale(1)}45%{transform:translateY(8px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jdf-c.no,.jdf.win .jdf-c.ok::after,.jdf-hand{animation:none}}"
  ].join("");document.head.appendChild(css);

  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.diff='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="dfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD9E6"/><stop offset="1" stop-color="#F9A9C6"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#dfB)"/><circle cx="0" cy="0" r="18" fill="#fff" opacity=".2"/><circle cx="97" cy="173" r="30" fill="#fff" opacity=".2"/><circle cx="194" cy="346" r="42" fill="#fff" opacity=".2"/><circle cx="291" cy="519" r="54" fill="#fff" opacity=".2"/><circle cx="388" cy="692" r="18" fill="#fff" opacity=".2"/><circle cx="95" cy="21" r="30" fill="#fff" opacity=".2"/><circle cx="192" cy="194" r="42" fill="#fff" opacity=".2"/><circle cx="289" cy="367" r="54" fill="#fff" opacity=".2"/><circle cx="386" cy="540" r="18" fill="#fff" opacity=".2"/><circle cx="93" cy="713" r="30" fill="#fff" opacity=".2"/><circle cx="190" cy="42" r="42" fill="#fff" opacity=".2"/><circle cx="287" cy="215" r="54" fill="#fff" opacity=".2"/><circle cx="384" cy="388" r="18" fill="#fff" opacity=".2"/><circle cx="91" cy="561" r="30" fill="#fff" opacity=".2"/><circle cx="188" cy="734" r="42" fill="#fff" opacity=".2"/><circle cx="285" cy="63" r="54" fill="#fff" opacity=".2"/><circle cx="382" cy="236" r="18" fill="#fff" opacity=".2"/><circle cx="89" cy="409" r="30" fill="#fff" opacity=".2"/><circle cx="186" cy="582" r="42" fill="#fff" opacity=".2"/><circle cx="283" cy="755" r="54" fill="#fff" opacity=".2"/></svg>'}catch(e){}

  var Game={id:"diff",accent:"#a83e7c",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.diff=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="diff"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcDiff={gen:gen};
})();
