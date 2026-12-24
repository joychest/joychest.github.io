/* Joychest: «Перелей воду». Отдельный файл: грузится только при входе в игру (g=water).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Колбы со слоями цветной воды: коснитесь колбы, затем другой — верхние слои одного цвета переливаются вместе,
   если там пусто или сверху тот же цвет и есть место. Цель — в каждой колбе один цвет.
   На каждом слое значок (для тех, кто путает цвета). С 10-го уровня часть слоёв скрыта, пока не окажется сверху.
   Каждый уровень проверен решателем; звёзды — по ходам относительно его решения. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{water_t:"Water Sort",water_tag:"Pour until each tube is one color",water_help:"Tap a tube, then another: the top layers of one color pour over if the target is empty or has the same color on top and has room. Make every tube a single color. A “?” layer shows its color when it reaches the top.",water_moves:"Moves {0} · 3★ up to {1}",water_stuck:"No moves left",water_tube:"+1 tube",water_tip:"Tap a tube, then where to pour"},
    ru:{water_t:"Перелей воду",water_tag:"Переливай, пока в каждой колбе один цвет",water_help:"Коснитесь колбы, затем другой: верхние слои одного цвета перельются, если там пусто или сверху тот же цвет и есть место. Соберите в каждой колбе один цвет. Слой «?» откроется, когда окажется сверху.",water_moves:"Ходов {0} · три звезды до {1}",water_stuck:"Ходов не осталось",water_tube:"+1 колба",water_tip:"Коснись колбы, потом той, куда перелить"},
    uz:{water_t:"Suv quy",water_tag:"Har kolbada bitta rang qolguncha quy",water_help:"Kolbaga, so‘ng boshqasiga bosing: bir rangdagi ustki qatlamlar, agar u bo‘sh yoki ustida shu rang bo‘lsa va joy bo‘lsa, quyiladi. Har kolbada bitta rang yig‘ing. «?» qatlam ustga chiqqanda ochiladi.",water_moves:"Yurish {0} · uch yulduz {1} gacha",water_stuck:"Yurish qolmadi",water_tube:"+1 kolba",water_tip:"Kolbaga, so‘ng quyiladigan joyga bosing"},
    es:{water_t:"Ordena el agua",water_tag:"Vierte hasta que cada tubo sea de un color",water_help:"Toca un tubo y luego otro: las capas superiores de un color se vierten si el destino está vacío o tiene el mismo color arriba y hay sitio. Deja cada tubo de un solo color. Una capa «?» se revela al quedar arriba.",water_moves:"Movimientos {0} · 3★ hasta {1}",water_stuck:"No quedan movimientos",water_tube:"+1 tubo",water_tip:"Toca un tubo y luego dónde verter"},
    pt:{water_t:"Separe a água",water_tag:"Despeje até cada tubo ter uma cor",water_help:"Toque num tubo e depois em outro: as camadas de cima da mesma cor passam se o destino estiver vazio ou tiver a mesma cor em cima e houver espaço. Deixe cada tubo com uma só cor. A camada «?» aparece quando fica em cima.",water_moves:"Jogadas {0} · 3★ até {1}",water_stuck:"Sem jogadas",water_tube:"+1 tubo",water_tip:"Toque num tubo e depois onde despejar"},
    tr:{water_t:"Su Sıralama",water_tag:"Her tüp tek renk olana dek dök",water_help:"Bir tüpe, sonra diğerine dokun: aynı renkteki üst katmanlar, hedef boşsa ya da üstünde aynı renk varsa ve yer varsa dökülür. Her tüpü tek renk yap. «?» katman üste gelince açılır.",water_moves:"Hamle {0} · 3★ için en fazla {1}",water_stuck:"Hamle kalmadı",water_tube:"+1 tüp",water_tip:"Bir tüpe, sonra dökülecek yere dokun"},
    de:{water_t:"Wasser sortieren",water_tag:"Gieße, bis jedes Röhrchen einfarbig ist",water_help:"Tippe ein Röhrchen und dann ein anderes: Die oberen Schichten einer Farbe fließen hinüber, wenn das Ziel leer ist oder oben dieselbe Farbe hat und Platz ist. Mach jedes Röhrchen einfarbig. Eine „?“-Schicht zeigt sich, wenn sie oben liegt.",water_moves:"Züge {0} · 3★ bis {1}",water_stuck:"Keine Züge mehr",water_tube:"+1 Röhrchen",water_tip:"Tippe ein Röhrchen, dann das Ziel"},
    fr:{water_t:"Tri d’eau",water_tag:"Versez jusqu’à une couleur par tube",water_help:"Touchez un tube puis un autre : les couches du haut d’une même couleur passent si la cible est vide ou a la même couleur en haut et de la place. Chaque tube doit n’avoir qu’une couleur. Une couche « ? » se révèle en arrivant en haut.",water_moves:"Coups {0} · 3★ jusqu’à {1}",water_stuck:"Plus de coups",water_tube:"+1 tube",water_tip:"Touchez un tube, puis où verser"},
    id:{water_t:"Urutkan Air",water_tag:"Tuang sampai tiap tabung satu warna",water_help:"Ketuk tabung lalu tabung lain: lapisan atas berwarna sama dituang jika tujuan kosong atau atasnya warna sama dan masih ada ruang. Buat tiap tabung satu warna. Lapisan «?» terbuka saat berada di atas.",water_moves:"Langkah {0} · 3★ hingga {1}",water_stuck:"Tidak ada langkah",water_tube:"+1 tabung",water_tip:"Ketuk tabung, lalu tempat menuang"},
    it:{water_t:"Ordina l’acqua",water_tag:"Versa finché ogni provetta ha un colore",water_help:"Tocca una provetta e poi un’altra: gli strati in cima dello stesso colore passano se la destinazione è vuota o ha lo stesso colore in cima e c’è spazio. Ogni provetta deve avere un solo colore. Uno strato «?» si svela quando arriva in cima.",water_moves:"Mosse {0} · 3★ fino a {1}",water_stuck:"Nessuna mossa",water_tube:"+1 provetta",water_tip:"Tocca una provetta, poi dove versare"},
    nl:{water_t:"Water sorteren",water_tag:"Giet tot elke buis één kleur is",water_help:"Tik op een buis en dan op een andere: de bovenste lagen van één kleur gaan over als het doel leeg is of bovenaan dezelfde kleur heeft en er plek is. Maak elke buis één kleur. Een “?”-laag wordt zichtbaar als hij bovenaan komt.",water_moves:"Zetten {0} · 3★ tot {1}",water_stuck:"Geen zetten meer",water_tube:"+1 buis",water_tip:"Tik op een buis, dan waarheen"},
    pl:{water_t:"Przelej wodę",water_tag:"Przelewaj, aż każda probówka ma jeden kolor",water_help:"Dotknij probówki, potem innej: górne warstwy jednego koloru przeleją się, jeśli cel jest pusty lub ma ten sam kolor na górze i jest miejsce. Każda probówka ma mieć jeden kolor. Warstwa „?” odsłania się na górze.",water_moves:"Ruchy {0} · 3★ do {1}",water_stuck:"Brak ruchów",water_tube:"+1 probówka",water_tip:"Dotknij probówki, potem miejsca do przelania"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#5b63c9" stroke="#fff" stroke-width="3"/>'+
    '<path d="M14 12v34a7 7 0 0 0 14 0V12" fill="#ffffff30" stroke="#fff" stroke-width="2.6"/><rect x="15.3" y="38" width="11.4" height="10" fill="#ff5a4e"/><path d="M15.3 48a5.7 5.7 0 0 0 11.4 0z" fill="#ff5a4e"/><rect x="15.3" y="28" width="11.4" height="10" fill="#4c7dff"/>'+
    '<path d="M36 12v34a7 7 0 0 0 14 0V12" fill="#ffffff30" stroke="#fff" stroke-width="2.6"/><rect x="37.3" y="30" width="11.4" height="18" fill="#ffc533"/><path d="M37.3 48a5.7 5.7 0 0 0 11.4 0z" fill="#ffc533"/></svg>';

  var COLORS=["#FF5A4E","#4C7DFF","#FFC533","#7ACB3F","#B26BEF","#FF8AC4","#2EC4B6","#FF9A3D"];
  var GLY=["●","■","▲","◆","★","♥","✚","⬟"],CAP=4;
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

  // ───────── Логика и решатель ─────────
  function topRun(t){if(!t.length)return 0;var c=t[t.length-1],n=0;for(var i=t.length-1;i>=0&&t[i]===c;i--)n++;return n}
  function canPour(a,b){if(!a.length||a===b)return false;if(b.length>=CAP)return false;return !b.length||b[b.length-1]===a[a.length-1]}
  function pour(T,i,j){var a=T[i],b=T[j],c=a[a.length-1],n=Math.min(topRun(a),CAP-b.length);for(var k=0;k<n;k++){b.push(a.pop())}return n}
  function solved(T){return T.every(function(t){return !t.length||(t.length===CAP&&topRun(t)===CAP)})}
  function key(T){return T.map(function(t){return t.join("")}).sort().join("|")}
  // Поиск решения: в глубину с запоминанием, ходы, ведущие к целой колбе, — первыми. Возвращает [[i,j]] или null.
  function solve(T0,cap){var seen={},nodes=0,path=[];var T=T0.map(function(t){return t.slice()});
    function rec(depth){if(solved(T))return true;if(++nodes>(cap||40000)||depth>120)return false;var k=key(T);if(seen[k])return false;seen[k]=1;
      var mv=[];for(var i=0;i<T.length;i++){var a=T[i];if(!a.length)continue;var run=topRun(a);if(run===CAP)continue;
        for(var j=0;j<T.length;j++){if(i===j||!canPour(a,T[j]))continue;var b=T[j];
          if(!b.length&&run===a.length)continue;                 // целую одноцветную колбу в пустую — бессмысленно
          var sc=b.length?(b.length+Math.min(run,CAP-b.length)===CAP&&topRun(b)===b.length?3:2):(a.length-run>0?1:0);mv.push([sc,i,j])}}
      mv.sort(function(x,y){return y[0]-x[0]});
      for(var m=0;m<mv.length;m++){var i2=mv[m][1],j2=mv[m][2],n=pour(T,i2,j2);path.push([i2,j2]);if(rec(depth+1))return true;path.pop();for(var q=0;q<n;q++)T[i2].push(T[j2].pop())}
      return false}
    return rec(0)?path:null}

  function plan(l){if(l<=1)return {c:2,e:1,hid:0};if(l<=3)return {c:3,e:2,hid:0};if(l<=6)return {c:4,e:2,hid:0};if(l<=9)return {c:5,e:2,hid:0};
    if(l<=15)return {c:5,e:2,hid:1};if(l<=25)return {c:6,e:2,hid:1};if(l<=40)return {c:7,e:2,hid:2};return {c:8,e:2,hid:2}}
  function gen(l,seed){
    if(l===1&&seed==null)return {T:[[0,0,0,1],[1,1,1,0],[]],hid:[],opt:3,demo:true};
    var p=plan(seed!=null&&!window.jcMode?12:l),r=mulberry((seed!=null?seed:l*7919+3)>>>0);
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>5)p.c=Math.min(8,p.c+1);
    for(var tries=0;tries<60;tries++){
      var all=[];for(var c=0;c<p.c;c++)for(var k=0;k<CAP;k++)all.push(c);
      for(var i=all.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=all[i];all[i]=all[j];all[j]=t}
      var T=[];for(var c2=0;c2<p.c;c2++)T.push(all.slice(c2*CAP,c2*CAP+CAP));for(var e=0;e<p.e;e++)T.push([]);
      if(T.some(function(t){return t.length&&topRun(t)===CAP}))continue;
      var sol=solve(T,60000);if(!sol)continue;
      // скрытые слои: нижние в нескольких колбах (кроме верхнего слоя)
      var hid=[];if(p.hid){for(var q=0;q<p.c;q++){var hn=p.hid>1&&q%2?1:p.hid;for(var h=0;h<hn;h++)hid.push(q+":"+h)}}
      return {T:T,hid:hid,opt:sol.length}}
    return {T:[[0,1,0,1],[1,0,1,0],[],[]],hid:[],opt:6}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var tb=d.T.map(function(t){return t.slice()}),hidden={},hist=[],moves=0,sel=-1,done=false,dead=false,timers=[],startAt=Date.now(),extra=false,hintPair=null;
    d.hid.forEach(function(k){hidden[k]=1});
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.T){tb=sv.T;hidden=sv.h||{};moves=sv.m||0;extra=!!sv.x}
    function save(){api.save({T:tb,h:hidden,m:moves,x:extra})}
    var n=tb.length,W=Math.min(Math.min(innerWidth,520)-24,400),root,row;
    // Колбы стоят на полке: до 8 — в один ряд, больше — в два ряда, у каждого своя полка.
    function layout(){var per=n<=8?n:Math.ceil(n/2),tw=Math.min(58,Math.floor((W-10*(per-1))/per)),lh=Math.round(Math.min(tw*0.8,46));
      st.innerHTML='<div class="jwa" style="width:'+W+'px;--tw:'+tw+'px;--lh:'+lh+'px"></div>';root=st.firstChild;
      for(var r=0;r<(n<=8?1:2);r++){var rw=document.createElement("div");rw.className="jwa-row";root.appendChild(rw);var sh=document.createElement("div");sh.className="jwa-shelf";root.appendChild(sh)}
      row=root;return {per:per,lh:lh}}
    var LY=layout();
    // Слой «скрыт», пока над ним есть другие слои; открывается, оказавшись сверху, и больше не прячется.
    function reveal(){tb.forEach(function(t,i){if(t.length&&hidden[i+":"+(t.length-1)])delete hidden[i+":"+(t.length-1)]})}
    function render(){reveal();var hs=["",""];
      tb.forEach(function(t,i){var ls="";t.forEach(function(c,k){var hide=hidden[i+":"+k],top=k===t.length-1;
          ls+='<i class="'+(hide?"q":"")+(k===0?" b":"")+'" style="background:'+(hide?"#6A6FA8":COLORS[c])+';color:'+(hide?"#fff":"#0E1016")+'">'+(top&&!hide?"<u></u>":"")+(hide?"?":GLY[c])+"</i>"});
        var cls="jwa-t"+(i===sel?" sel":"")+(t.length===CAP&&topRun(t)===CAP?" full":"")+(hintPair&&hintPair[0]===i?" hl from":hintPair&&hintPair[1]===i?" hl to":"");
        hs[i<LY.per?0:1]+='<button class="'+cls+'" data-i="'+i+'" style="height:'+(LY.lh*CAP+14)+'px" aria-label="'+(i+1)+'">'+ls+'</button>'});
      var rows=root.querySelectorAll(".jwa-row");rows[0].innerHTML=hs[0];rows[1]&&(rows[1].innerHTML=hs[1]);
      api.status(T("water_moves","<b>"+moves+"</b>",Math.ceil(d.opt*1.2)))}
    function tap(i){if(done)return;hideHand();api.play();hintPair=null;
      if(sel<0){if(!tb[i].length)return;sel=i;api.sfx("tap");render();return}
      if(sel===i){sel=-1;render();return}
      if(!canPour(tb[sel],tb[i])){api.sfx("err");api.buzz(20);if(tb[i].length){sel=i}else sel=-1;render();return}
      hist.push({T:tb.map(function(t){return t.slice()}),h:JSON.parse(JSON.stringify(hidden)),m:moves});pour(tb,sel,i);moves++;sel=-1;
      api.sfx("note",Math.min(6,moves%7));api.buzz(10);render();save();
      if(solved(tb))return win();
      if(!anyMove())stuck()}
    function anyMove(){for(var i=0;i<tb.length;i++)for(var j=0;j<tb.length;j++)if(i!==j&&canPour(tb[i],tb[j])&&!(!tb[j].length&&topRun(tb[i])===tb[i].length))return true;return false}
    function stuck(){done=true;later(function(){api.lose(T("water_stuck"),{undo:hist.length?function(){done=false;undo()}:null,
      revive:extra?null:function(){extra=true;done=false;tb.push([]);n=tb.length;LY=layout();bind();render();save()},reviveLabel:T("water_tube")})},350)}
    function undo(){if(done||!hist.length)return;var h=hist.pop();tb=h.T;hidden=h.h;moves=h.m;n=tb.length;sel=-1;api.sfx("tap");render();save()}
    function win(){done=true;root.classList.add("win");api.sfx("win");
      window.jcEv&&jcEv("water_end",{level:api.level,moves:moves,opt:d.opt,seconds:Math.round((Date.now()-startAt)/1000)});
      api.arm(moves<=Math.ceil(d.opt*1.2)?3:moves<=Math.ceil(d.opt*1.6)?2:1);later(function(){api.win(moves<=Math.ceil(d.opt*1.2)?3:moves<=Math.ceil(d.opt*1.6)?2:1)},700)}
    // Найденное решение помним для каждого его шага: раньше каждая подсказка искала заново и могла
    // водить по кругу («налей туда — налей обратно»). Нет решения — монеты не берём (false).
    var plan={};function raw(){return tb.map(function(t){return t.join("")}).join("|")}
    function hint(){if(done)return false;var mv=plan[raw()];
      if(!mv){var p=solve(tb,60000);if(!p||!p.length){api.toast(T("nosolve"),2200);return false}
        plan={};var q=tb.map(function(t){return t.slice()});p.forEach(function(m){plan[q.map(function(t){return t.join("")}).join("|")]=m;pour(q,m[0],m[1])});mv=p[0]}
      hintPair=mv;sel=-1;render();later(function(){hintPair=null;render()},2000)}
    function bind(){root.addEventListener("click",function(e){var b=e.target.closest(".jwa-t");b&&tap(+b.dataset.i)})}bind();
    var hand=null,handT=0;function hideHand(){if(hand){clearInterval(handT);hand.remove();hand=null}}
    if(d.demo&&moves===0){later(function(){var rw=root.querySelector(".jwa-row"),a=rw.children[0],b=rw.children[2];if(!a||!b)return;hand=document.createElement("div");hand.className="jwa-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';root.appendChild(hand);
      var rr=root.getBoundingClientRect(),pa=a.getBoundingClientRect(),pb=b.getBoundingClientRect(),ph=0;
      function at(p){hand.style.left=(p.left-rr.left+p.width*0.3)+"px";hand.style.top=(p.top-rr.top+p.height*0.15)+"px"}at(pa);handT=setInterval(function(){ph^=1;at(ph?pb:pa)},800)},120)}
    api.controls([{label:IC.undo,onClick:undo},api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    render();
    // Открыли сохранённое поле, где решать больше нечего: победа или тупик.
    if(moves>0){if(solved(tb))win();else if(!anyMove())stuck()}
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("water"):T("water_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand()}};
  }

  var css=document.createElement("style");css.textContent=[
".jwa{position:relative;display:flex;flex-direction:column;align-items:center;user-select:none;-webkit-user-select:none}",
".jwa-row{display:flex;justify-content:center;align-items:flex-end;gap:10px;padding-top:44px;position:relative;z-index:1}",

".jwa-t{position:relative;width:var(--tw);border:3px solid #fff;border-top:0;border-radius:8px 8px calc(var(--tw)/2) calc(var(--tw)/2);background:#ffffff47;display:flex;flex-direction:column-reverse;padding:0 0 3px;box-sizing:border-box;overflow:visible;cursor:pointer;transition:transform .18s cubic-bezier(.34,1.56,.64,1)}",
".jwa-t::before{content:'';position:absolute;left:-7px;right:-7px;top:-6px;height:10px;border-radius:5px;background:#fff}",
".jwa-t::after{content:'';position:absolute;left:6px;top:10px;width:5px;bottom:18px;border-radius:3px;background:#fff;opacity:.5;pointer-events:none}",
".jwa-t i{position:relative;display:flex;align-items:center;justify-content:center;height:var(--lh);font-style:normal;font-weight:800;font-size:calc(var(--lh)*.36);box-shadow:inset calc(var(--tw)*-.16) 0 0 #00000026}",
".jwa-t i.b{border-radius:0 0 calc(var(--tw)/2 - 3px) calc(var(--tw)/2 - 3px)}",
".jwa-t i u{position:absolute;left:0;right:0;top:-5px;height:10px;border-radius:50%;background:inherit;filter:brightness(1.25)}",
".jwa-t i.q{background-image:repeating-linear-gradient(45deg,#ffffff14 0 6px,transparent 6px 12px)}",
".jwa-t.sel{transform:translateY(-30px) rotate(-6deg);box-shadow:0 0 0 4px #FFC533}",
".jwa-t.hl{box-shadow:0 0 0 4px #FFC533;animation:jwaHl .7s ease-in-out infinite alternate}@keyframes jwaHl{to{transform:translateY(-8px)}}",
".jwa-t.hl.from{animation:none;transform:translateY(-22px) rotate(-5deg)}.jwa-t.hl.to::before{background:#FFC533}",
".jwa-t.full{border-color:#B9F27C}.jwa-t.full::before{background:#B9F27C}",
".jwa-shelf{width:calc(100% - 4px);height:26px;margin:-10px 0 18px;border-radius:10px;background:#C99A5B;box-shadow:0 14px 0 #8A5A2B,0 30px 22px #0e101659}",
".jwa.win .jwa-t{animation:jwaWin .6s ease-out}@keyframes jwaWin{50%{transform:translateY(-16px)}}",
".jwa-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;transition:left .5s,top .5s}",
"@media (prefers-reduced-motion:reduce){.jwa-t{transition:none}.jwa-t.hl,.jwa.win .jwa-t{animation:none}.jwa-hand{transition:none}}"
  ].join("");document.head.appendChild(css);

  (function(){
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#5B63C9"/>'+
      '<rect x="40" y="118" width="96" height="100" rx="12" fill="#8FCFE6" stroke="#fff" stroke-width="7"/><rect x="254" y="118" width="96" height="100" rx="12" fill="#8FCFE6" stroke="#fff" stroke-width="7"/>'+
      '<rect x="0" y="584" width="390" height="260" fill="#3F469E"/><rect x="0" y="772" width="390" height="72" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.water=svg}catch(e){}
  })();

  var Game={id:"water",accent:"#3f469e",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.water=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="water"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcWater={gen:gen,solve:solve};
})();
