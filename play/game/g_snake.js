/* Joychest: «Змейка» — пошаговая головоломка. Отдельный файл: грузится только при входе в игру (g=snake).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Одно касание (стрелка или свайп) — один шаг. Змейка растёт на каждом яблоке. Нужно собрать все яблоки,
   пока хватает шагов, не врезаясь в камни, край поля и себя. Змейка никуда не спешит: это задача, а не реакция.
   Каждый уровень проверен поиском в ширину: лимит шагов = кратчайшее решение + запас. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{snake_t:"Snake Steps",snake_tag:"One tap, one step: eat every apple",snake_help:"Each tap moves the snake one cell. Eat every apple before you run out of steps. Don't hit stones, the edge or yourself — the snake grows with each apple.",snake_steps:"Steps {0} of {1} · apples {2} of {3}",snake_out:"Out of steps",snake_crash:"Bumped into something",snake_undo:"Step back",snake_more:"+5 steps",snake_tip:"One tap — one step. Eat every apple"},
    ru:{snake_t:"Змейка",snake_tag:"Шаг за касание: собери все яблоки",snake_help:"Каждое касание — один шаг змейки. Соберите все яблоки, пока хватает шагов. Не врезайтесь в камни, край поля и в себя — с каждым яблоком змейка растёт.",snake_steps:"Шагов {0} из {1} · яблок {2} из {3}",snake_out:"Шаги закончились",snake_crash:"Змейка врезалась",snake_undo:"Шаг назад",snake_more:"+5 шагов",snake_tip:"Одно касание — один шаг. Собери все яблоки"},
    uz:{snake_t:"Ilon",snake_tag:"Har bosishda bir qadam: barcha olmalarni yig‘",snake_help:"Har bosish — ilonning bir qadami. Qadamlar tugamasdan barcha olmalarni yig‘ing. Toshlarga, chetga va o‘zingizga urilmang — har olmada ilon o‘sadi.",snake_steps:"Qadam {0} / {1} · olma {2} / {3}",snake_out:"Qadamlar tugadi",snake_crash:"Ilon urilib ketdi",snake_undo:"Bir qadam orqaga",snake_more:"+5 qadam",snake_tip:"Bir bosish — bir qadam. Barcha olmalarni yig‘"},
    es:{snake_t:"Serpiente",snake_tag:"Un toque, un paso: cómete todas las manzanas",snake_help:"Cada toque mueve la serpiente una casilla. Cómete todas las manzanas antes de quedarte sin pasos. No choques con piedras, el borde ni contigo: crece con cada manzana.",snake_steps:"Pasos {0} de {1} · manzanas {2} de {3}",snake_out:"Sin pasos",snake_crash:"La serpiente chocó",snake_undo:"Paso atrás",snake_more:"+5 pasos",snake_tip:"Un toque, un paso. Cómete todas las manzanas"},
    pt:{snake_t:"Cobrinha",snake_tag:"Um toque, um passo: coma todas as maçãs",snake_help:"Cada toque move a cobra uma casa. Coma todas as maçãs antes de acabarem os passos. Não bata em pedras, na borda nem em si mesma: ela cresce a cada maçã.",snake_steps:"Passos {0} de {1} · maçãs {2} de {3}",snake_out:"Acabaram os passos",snake_crash:"A cobra bateu",snake_undo:"Voltar um passo",snake_more:"+5 passos",snake_tip:"Um toque, um passo. Coma todas as maçãs"},
    tr:{snake_t:"Yılan",snake_tag:"Her dokunuş bir adım: tüm elmaları ye",snake_help:"Her dokunuş yılanı bir kare ilerletir. Adımlar bitmeden tüm elmaları ye. Taşlara, kenara ve kendine çarpma — yılan her elmada uzar.",snake_steps:"Adım {0} / {1} · elma {2} / {3}",snake_out:"Adımlar bitti",snake_crash:"Yılan çarptı",snake_undo:"Bir adım geri",snake_more:"+5 adım",snake_tip:"Bir dokunuş, bir adım. Tüm elmaları ye"},
    de:{snake_t:"Schlange",snake_tag:"Ein Tipp, ein Schritt: friss alle Äpfel",snake_help:"Jeder Tipp bewegt die Schlange um ein Feld. Friss alle Äpfel, bevor die Schritte ausgehen. Stoß nicht an Steine, den Rand oder dich selbst — mit jedem Apfel wächst sie.",snake_steps:"Schritte {0} von {1} · Äpfel {2} von {3}",snake_out:"Keine Schritte mehr",snake_crash:"Angestoßen",snake_undo:"Schritt zurück",snake_more:"+5 Schritte",snake_tip:"Ein Tipp, ein Schritt. Friss alle Äpfel"},
    fr:{snake_t:"Serpent",snake_tag:"Une touche, un pas : mangez toutes les pommes",snake_help:"Chaque touche avance le serpent d’une case. Mangez toutes les pommes avant d’épuiser vos pas. Évitez les pierres, le bord et vous-même : il grandit à chaque pomme.",snake_steps:"Pas {0} sur {1} · pommes {2} sur {3}",snake_out:"Plus de pas",snake_crash:"Le serpent s’est cogné",snake_undo:"Un pas en arrière",snake_more:"+5 pas",snake_tip:"Une touche, un pas. Mangez toutes les pommes"},
    id:{snake_t:"Ular",snake_tag:"Satu ketuk, satu langkah: makan semua apel",snake_help:"Setiap ketukan menggerakkan ular satu kotak. Makan semua apel sebelum langkah habis. Jangan menabrak batu, tepi, atau diri sendiri — ular bertambah panjang tiap apel.",snake_steps:"Langkah {0} dari {1} · apel {2} dari {3}",snake_out:"Langkah habis",snake_crash:"Ular menabrak",snake_undo:"Mundur selangkah",snake_more:"+5 langkah",snake_tip:"Satu ketuk, satu langkah. Makan semua apel"},
    it:{snake_t:"Serpente",snake_tag:"Un tocco, un passo: mangia tutte le mele",snake_help:"Ogni tocco muove il serpente di una casella. Mangia tutte le mele prima di finire i passi. Non urtare sassi, bordo o te stesso: cresce a ogni mela.",snake_steps:"Passi {0} di {1} · mele {2} di {3}",snake_out:"Passi finiti",snake_crash:"Il serpente ha urtato",snake_undo:"Un passo indietro",snake_more:"+5 passi",snake_tip:"Un tocco, un passo. Mangia tutte le mele"},
    nl:{snake_t:"Slang",snake_tag:"Eén tik, één stap: eet alle appels",snake_help:"Elke tik verplaatst de slang één vakje. Eet alle appels voordat je stappen op zijn. Bots niet tegen stenen, de rand of jezelf — de slang groeit bij elke appel.",snake_steps:"Stappen {0} van {1} · appels {2} van {3}",snake_out:"Geen stappen meer",snake_crash:"De slang botste",snake_undo:"Stap terug",snake_more:"+5 stappen",snake_tip:"Eén tik, één stap. Eet alle appels"},
    pl:{snake_t:"Wąż",snake_tag:"Jedno dotknięcie, jeden krok: zjedz wszystkie jabłka",snake_help:"Każde dotknięcie przesuwa węża o pole. Zjedz wszystkie jabłka, zanim skończą się kroki. Nie wpadaj na kamienie, krawędź ani na siebie — wąż rośnie z każdym jabłkiem.",snake_steps:"Kroki {0} z {1} · jabłka {2} z {3}",snake_out:"Koniec kroków",snake_crash:"Wąż się zderzył",snake_undo:"Krok wstecz",snake_more:"+5 kroków",snake_tip:"Jedno dotknięcie, jeden krok. Zjedz wszystkie jabłka"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#8cd66a" stroke="#fff" stroke-width="3"/>'+
    '<rect x="10" y="34" width="13" height="13" rx="4" fill="#2457e6"/><rect x="10" y="20" width="13" height="13" rx="4" fill="#2457e6"/><rect x="24" y="20" width="13" height="13" rx="4" fill="#2457e6"/><rect x="38" y="20" width="14" height="14" rx="6" fill="#3e6ff2"/>'+
    '<circle cx="46" cy="25" r="2.4" fill="#fff" stroke="#0e1016" stroke-width="1.4"/><circle cx="46" cy="30" r="2.4" fill="#fff" stroke="#0e1016" stroke-width="1.4"/>'+
    '<circle cx="44" cy="46" r="7" fill="#e5352b"/><rect x="43" y="36" width="2.4" height="5" rx="1" fill="#5a3a1a"/></svg>';

  // ───────── Генератор и решатель ─────────
  var DX=[1,0,-1,0],DY=[0,1,0,-1];  // →, ↓, ←, ↑
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  // Шаг: новое тело и признак «съел». null — столкновение.
  function step(N,walls,apples,body,eaten,dir){
    var h=body[0],x=h%N+DX[dir],y=((h/N)|0)+DY[dir];if(x<0||y<0||x>=N||y>=N)return null;var k=y*N+x;if(walls[k])return null;
    var ai=apples.indexOf(k),eat=ai>=0&&!(eaten&(1<<ai));
    var nb=[k].concat(eat?body:body.slice(0,-1));
    for(var i=1;i<nb.length;i++)if(nb[i]===k)return null;
    return {body:nb,eaten:eat?eaten|(1<<ai):eaten}}
  // Кратчайшее решение поиском в ширину: [направления] или null.
  function solve(N,walls,apples,body,eaten,cap){
    var all=(1<<apples.length)-1;if(eaten===all)return [];
    var q=[{b:body,e:eaten}],par=[-1],mv=[-1],seen={};seen[body.join(",")+"|"+eaten]=1;
    for(var i=0;i<q.length;i++){if(q.length>(cap||60000))return null;
      for(var d=0;d<4;d++){var r=step(N,walls,apples,q[i].b,q[i].e,d);if(!r)continue;var key=r.body.join(",")+"|"+r.eaten;if(seen[key])continue;seen[key]=1;
        q.push({b:r.body,e:r.eaten});par.push(i);mv.push(d);
        if(r.eaten===all){var path=[],k=q.length-1;while(k>0){path.unshift(mv[k]);k=par[k]}return path}}}
    return null}
  function plan(l){
    if(l<=1)return {N:5,apples:1,walls:0,len:2,slack:8};
    if(l<=5)return {N:6,apples:2,walls:2,len:3,slack:8};
    if(l<=15)return {N:7,apples:3,walls:4,len:3,slack:5};
    if(l<=30)return {N:7,apples:4,walls:6,len:4,slack:3};
    return {N:7,apples:5,walls:7,len:4,slack:2}}
  function gen(l,seed){
    if(l===1&&seed==null)return {N:5,walls:[],apples:[12+1],body:[11,10],limit:10,opt:2,demo:true};
    var p=plan(seed!=null&&!window.jcMode&&l>8?20:l),r=mulberry((seed!=null?seed:l*7919+5)>>>0);
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>5)p.slack=Math.max(1,p.slack-2);
    for(var tries=0;tries<400;tries++){
      var N=p.N,walls=new Array(N*N).fill(0),free=function(k){return !walls[k]},taken={};
      // змейка горизонтально у края, голова смотрит в поле
      var y=Math.floor(r()*N),x0=Math.floor(r()*(N-p.len)),body=[];for(var i=p.len-1;i>=0;i--)body.push(y*N+x0+i);
      body.forEach(function(k){taken[k]=1});
      var cells=[];for(var k=0;k<N*N;k++)if(!taken[k])cells.push(k);
      for(var j=cells.length-1;j>0;j--){var t=Math.floor(r()*(j+1)),q=cells[j];cells[j]=cells[t];cells[t]=q}
      var wl=cells.slice(0,p.walls),ap=cells.slice(p.walls,p.walls+p.apples);
      // камень прямо перед головой делает старт тупиковым
      wl.forEach(function(k){walls[k]=1});
      var path=solve(N,walls,ap,body,0,80000);if(!path||path.length<p.apples*2)continue;
      return {N:N,walls:wl,apples:ap,body:body,limit:path.length+p.slack,opt:path.length}}
    return {N:5,walls:[],apples:[13],body:[11,10],limit:10,opt:2}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var N=d.N,W=Math.min(Math.min(innerWidth,520)-40,350),gap=4,cs=Math.floor((W-20-gap*(N-1))/N),wallSet={};d.walls.forEach(function(k){wallSet[k]=1});
    var body=d.body.slice(),eaten=0,steps=0,limit=d.limit,hist=[],done=false,dead=false,timers=[],hintK=-1,extra=false,startAt=Date.now(),lastDir=0;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.b){body=sv.b;eaten=sv.e||0;steps=sv.s||0;limit=sv.l||limit;extra=!!sv.x}
    function save(){api.save({b:body,e:eaten,s:steps,l:limit,x:extra})}
    var wallsArr=new Array(N*N).fill(0);d.walls.forEach(function(k){wallsArr[k]=1});
    st.innerHTML='<div class="jsn" style="width:'+W+'px"><div class="jsn-in" style="grid-template-columns:repeat('+N+','+cs+'px);gap:'+gap+'px;--cs:'+cs+'px"></div></div>';
    var root=st.firstChild,grid=root.firstChild;
    for(var k=0;k<N*N;k++){var c=document.createElement("div");c.className="jsn-c"+(((k%N)+((k/N)|0))%2?" b":"");grid.appendChild(c)}
    var cells=grid.children;
    function render(){
      var bset={};body.forEach(function(b,i){bset[b]=i});
      for(var k=0;k<N*N;k++){var el=cells[k],h="";
        if(wallSet[k])h='<i class="jsn-w"></i>';
        else if(bset[k]!=null){var head=bset[k]===0;h='<i class="jsn-s'+(head?" h d"+lastDir:"")+'">'+(head?"<u></u><u></u>":"")+'</i>'}
        else{var ai=d.apples.indexOf(k);if(ai>=0&&!(eaten&(1<<ai)))h='<i class="jsn-a"></i>';else if(k===hintK)h='<i class="jsn-hint"></i>'}
        if(el.innerHTML!==h)el.innerHTML=h}
      var got=0;for(var a=0;a<d.apples.length;a++)if(eaten&(1<<a))got++;
      api.status(T("snake_steps","<b>"+steps+"</b>",limit,got,d.apples.length))}
    function go(dir){if(done)return;hideHand();api.play();hintK=-1;
      var r=step(N,wallsArr,d.apples,body,eaten,dir);
      if(!r){crash(dir);return}
      hist.push({b:body,e:eaten,s:steps});body=r.body;var ate=r.eaten!==eaten;eaten=r.eaten;steps++;lastDir=dir;
      api.sfx(ate?"note":"tap",ate?Math.min(6,steps/2|0):0);api.buzz(ate?16:6);render();save();
      if(ate){var hc=cells[body[0]];hc.classList.remove("eat");void hc.offsetWidth;hc.classList.add("eat")}
      if(eaten===(1<<d.apples.length)-1)return win();
      if(steps>=limit)return fail(T("snake_out"))}
    function crash(dir){api.sfx("err");api.buzz(40);root.classList.remove("shake");void root.offsetWidth;root.classList.add("shake");
      // Столкновение не тратит шаг и не проигрывает: змейка просто не идёт туда.
      window.jcEv&&jcEv("snake_bump",{level:api.level,steps:steps})}
    function undo(){if(done||!hist.length)return;var h=hist.pop();body=h.b;eaten=h.e;steps=h.s;api.sfx("tap");render();save()}
    function win(){done=true;root.classList.add("win");api.sfx("win");
      window.jcEv&&jcEv("snake_end",{level:api.level,result:"win",steps:steps,opt:d.opt,limit:limit,seconds:Math.round((Date.now()-startAt)/1000)});
      api.arm(steps<=d.opt?3:steps<=d.opt+2?2:1);later(function(){api.win(steps<=d.opt?3:steps<=d.opt+2?2:1)},650)}
    function fail(msg){done=true;
      window.jcEv&&jcEv("snake_end",{level:api.level,result:"out",steps:steps,opt:d.opt,limit:limit,seconds:Math.round((Date.now()-startAt)/1000)});
      later(function(){api.lose(msg,{undo:hist.length?function(){done=false;undo();undo();undo()}:null,
        revive:extra?null:function(){extra=true;done=false;limit+=5;render();save()},reviveLabel:T("snake_more")})},400)}
    // Подсказка: следующий шаг кратчайшего решения — жёлтая точка на клетке.
    function hint(){if(done)return;var p=solve(N,wallsArr,d.apples,body,eaten,80000);if(!p||!p.length){api.toast(T("snake_undo"),1500);return}
      var h=body[0];hintK=h+DX[p[0]]+DY[p[0]]*N;render();later(function(){hintK=-1;render()},2200)}
    // Управление: свайп по полю или стрелки, клавиатура.
    var sx=0,sy=0,act=false;
    function pd(e){if(done||(e.target.closest&&e.target.closest("button,.overlay")))return;act=true;sx=e.clientX;sy=e.clientY}
    function pu(e){if(!act)return;act=false;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<20)return;go(Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3))}
    var area=st.closest(".screen")||st;area.addEventListener("pointerdown",pd);window.addEventListener("pointerup",pu);
    function kd(e){var m={ArrowRight:0,ArrowDown:1,ArrowLeft:2,ArrowUp:3,d:0,s:1,a:2,w:3}[e.key];if(m!=null&&!e.repeat){e.preventDefault();go(m)}}
    window.addEventListener("keydown",kd);
    var A=['M5 12h14M13 6l6 6-6 6','M12 5v14M6 13l6 6 6-6','M19 12H5M11 6l-6 6 6 6','M12 19V5M6 11l6-6 6 6'];
    function arrow(dir){return {label:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="'+A[dir]+'"/></svg>',id:"d"+dir,cls:"jsn-arr",onClick:function(){go(dir)}}}
    api.controls([{label:IC.undo,id:"undo",onClick:undo},arrow(2),arrow(3),arrow(1),arrow(0),api.hintBtn()]);
    ["→","↓","←","↑"].forEach(function(n,i){var b=api.button("d"+i);b&&b.setAttribute("aria-label",n)});
    var ctl=st.closest(".screen")&&st.closest(".screen").querySelector(".controls");ctl&&ctl.classList.add("jsn-ctl");
    // Обучение: рука на стрелке, ведущей к яблоку.
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo&&steps===0){later(function(){var b=api.button("d0");if(!b)return;hand=document.createElement("div");hand.className="jsn-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';
      var r=b.getBoundingClientRect();hand.style.left=(r.left+r.width*0.45)+"px";hand.style.top=(r.top+r.height*0.4)+"px";document.body.appendChild(hand)},120)}
    render();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("snake"):T("snake_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand();ctl&&ctl.classList.remove("jsn-ctl");
      area.removeEventListener("pointerdown",pd);window.removeEventListener("pointerup",pu);window.removeEventListener("keydown",kd)}};
  }

  var css=document.createElement("style");css.textContent=[
".jsn{perspective:900px;touch-action:none;user-select:none;-webkit-user-select:none}",
".jsn-in{display:grid;padding:10px;border-radius:20px;background:#6FBF4A;box-shadow:0 22px 0 #8A5A2B,0 44px 26px #0e10164d;transform:rotateX(24deg);transform-origin:50% 100%}",
".jsn-c{position:relative;height:var(--cs);border-radius:8px;background:#8FD66A;display:flex;align-items:center;justify-content:center}.jsn-c.b{background:#7FCB58}",
".jsn-w{position:absolute;inset:0;border-radius:10px;background:#A3ABB8;box-shadow:0 calc(var(--cs)*.2) 0 #6B7380;transform:translateY(calc(var(--cs)*-.18))}",
".jsn-s{position:absolute;inset:0;border-radius:12px;background:#2457E6;box-shadow:0 calc(var(--cs)*.2) 0 #16389A;transform:translateY(calc(var(--cs)*-.18));display:flex;flex-direction:column;align-items:flex-end;justify-content:center;gap:calc(var(--cs)*.2);padding-right:calc(var(--cs)*.14);box-sizing:border-box}",
".jsn-s.h{background:#3E6FF2;border-radius:16px;z-index:2}",
".jsn-s.h u{display:block;width:calc(var(--cs)*.24);height:calc(var(--cs)*.24);border-radius:50%;background:#fff;border:3px solid #0E1016;box-sizing:border-box}",
".jsn-s.h.d1{flex-direction:row;align-items:flex-end;justify-content:center;padding:0 0 calc(var(--cs)*.14)}.jsn-s.h.d2{align-items:flex-start;padding:0 0 0 calc(var(--cs)*.14)}.jsn-s.h.d3{flex-direction:row;align-items:flex-start;justify-content:center;padding:calc(var(--cs)*.14) 0 0}",
".jsn-a{width:64%;height:64%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FF8A80 0 18%,#E5352B 46%,#A81E16 100%);box-shadow:0 7px 5px #0e10164d;transform:translateY(-6px);position:relative}",
".jsn-a::after{content:'';position:absolute;left:46%;top:-24%;width:12%;height:36%;border-radius:2px;background:#5A3A1A}",
".jsn-hint{width:30%;height:30%;border-radius:50%;background:#FFC533;border:3px solid #0E1016;box-sizing:border-box;animation:jsnHint .7s ease-in-out infinite alternate}@keyframes jsnHint{to{transform:scale(1.25)}}",
".jsn-c.eat .jsn-s{animation:jsnEat .3s ease-out}@keyframes jsnEat{50%{transform:translateY(-14px) scale(1.12)}}",
".jsn.shake{animation:jsnShake .35s}@keyframes jsnShake{25%,75%{transform:translateX(-6px)}50%{transform:translateX(6px)}}",
".jsn.win .jsn-s{animation:jsnWin .6s ease-out}@keyframes jsnWin{50%{transform:translateY(-16px)}}",
".controls.jsn-ctl{display:grid!important;grid-template-columns:auto 52px 52px 52px auto;grid-template-rows:52px 52px 52px;justify-content:center;align-items:center;gap:4px 8px}",
".controls.jsn-ctl>*{margin:0!important}",
".controls.jsn-ctl [data-id=undo]{grid-area:2/1}.controls.jsn-ctl [data-id=d2]{grid-area:2/2}.controls.jsn-ctl [data-id=d3]{grid-area:1/3}",
".controls.jsn-ctl [data-id=d1]{grid-area:3/3}.controls.jsn-ctl [data-id=d0]{grid-area:2/4}.controls.jsn-ctl [data-id=hint]{grid-area:2/5}",
".controls.jsn-ctl .jsn-arr{width:52px;height:52px;min-width:0;padding:0;display:flex;align-items:center;justify-content:center}",
".jsn-hand{position:fixed;font-size:34px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:60;animation:jsnTap 1.1s ease-in-out infinite}",
"@keyframes jsnTap{0%,100%{transform:translateY(0) scale(1)}45%{transform:translateY(8px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jsn-hint,.jsn-c.eat .jsn-s,.jsn,.jsn.win .jsn-s,.jsn-hand{animation:none!important}}"
  ].join("");document.head.appendChild(css);

  (function(){
    function cloud(x,y,w){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w/3)+'" rx="'+(w/6)+'" fill="#fff" opacity=".85"/>'}
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#BFE6F5"/>'+
      '<circle cx="70" cy="300" r="110" fill="#A6D98A"/><circle cx="350" cy="330" r="120" fill="#A6D98A"/>'+cloud(250,110,80)+cloud(40,160,60)+
      '<rect x="0" y="540" width="390" height="304" fill="#8CCB6E"/><rect x="0" y="690" width="390" height="154" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.snake=svg}catch(e){}
  })();

  var Game={id:"snake",accent:"#4f8f22",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.snake=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="snake"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcSnake={gen:gen,solve:solve,step:step};
})();
