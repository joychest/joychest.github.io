/* Joychest: «Три в ряд». Отдельный файл: грузится только при входе в игру (g=match3).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Поле 7×7. Сдвиг камня на соседнюю клетку засчитывается, только если собрался ряд из трёх и больше.
   Четыре в ряд дают камень-ракету (убирает весь ряд или столбец), пять или «уголок» — бомбу (3×3 вокруг).
   Лёд держит камень на месте и тает, когда рядом или в нём что-то собралось. Цель уровня — собрать
   нужные камни и растопить лёд за ограниченное число ходов. Новые камни идут из генератора уровня,
   поэтому у всех игроков один и тот же старт. Вид — по макету «Новые игры: дизайн» (Три в ряд). */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{match3_t:"Match 3",match3_tag:"Swap gems, collect the goals",match3_help:"Swipe a gem to a neighbouring cell to line up three or more of the same colour. Four in a row make a rocket, five make a bomb. Ice melts when a match happens in it or next to it. Reach the goals before you run out of moves.",match3_tip:"Swipe a gem to make three in a row",m3_moves:"moves",m3_goal:"Collect the gems",m3_out:"Out of moves",m3_more:"+5 moves",m3_no:"No match here",m3_mix:"No moves — shuffling",m3_ice:"ice"},
    ru:{match3_t:"Три в ряд",match3_tag:"Меняй камни, собирай цели",match3_help:"Сдвиньте камень на соседнюю клетку, чтобы собрать в ряд три одинаковых и больше. Четыре в ряд дают ракету, пять — бомбу. Лёд тает, когда в нём или рядом что-то собралось. Выполните цели, пока не кончились ходы.",match3_tip:"Сдвинь камень, чтобы собрать три в ряд",m3_moves:"ходов",m3_goal:"Собери камни",m3_out:"Ходы закончились",m3_more:"+5 ходов",m3_no:"Так ряд не собрать",m3_mix:"Ходов нет — перемешиваю",m3_ice:"лёд"},
    uz:{match3_t:"Uchtasi qatorda",match3_tag:"Toshlarni almashtir, maqsadni yig‘",match3_help:"Toshni qo‘shni katakka suring va bir xil uch va undan ko‘p toshni qatorga tering. To‘rttasi raketa, beshtasi bomba beradi. Muz ichida yoki yonida mos kelsa eriydi. Yurishlar tugamasdan maqsadlarni bajaring.",match3_tip:"Uchtasini qatorga terish uchun toshni suring",m3_moves:"yurish",m3_goal:"Toshlarni yig‘",m3_out:"Yurishlar tugadi",m3_more:"+5 yurish",m3_no:"Bunday qator yig‘ilmaydi",m3_mix:"Yurish yo‘q — aralashtiraman",m3_ice:"muz"},
    es:{match3_t:"Tres en raya",match3_tag:"Cambia gemas y cumple metas",match3_help:"Desliza una gema a una casilla vecina para alinear tres o más del mismo color. Cuatro en fila crean un cohete; cinco, una bomba. El hielo se derrite si hay una combinación en él o al lado. Cumple las metas antes de quedarte sin movimientos.",match3_tip:"Desliza una gema para alinear tres",m3_moves:"mov.",m3_goal:"Reúne las gemas",m3_out:"Sin movimientos",m3_more:"+5 movimientos",m3_no:"Así no hay combinación",m3_mix:"Sin jugadas: mezclando",m3_ice:"hielo"},
    pt:{match3_t:"Três em linha",match3_tag:"Troque gemas e cumpra metas",match3_help:"Deslize uma gema para uma casa vizinha para alinhar três ou mais da mesma cor. Quatro em linha criam um foguete; cinco, uma bomba. O gelo derrete quando há combinação nele ou ao lado. Cumpra as metas antes de acabarem os movimentos.",match3_tip:"Deslize uma gema para alinhar três",m3_moves:"mov.",m3_goal:"Junte as gemas",m3_out:"Sem movimentos",m3_more:"+5 movimentos",m3_no:"Assim não forma linha",m3_mix:"Sem jogadas — embaralhando",m3_ice:"gelo"},
    tr:{match3_t:"Üçlü Eşleştir",match3_tag:"Taşları değiştir, hedefleri topla",match3_help:"Aynı renkten üç veya daha fazlasını dizmek için bir taşı komşu kareye kaydır. Dörtlü roket, beşli bomba yapar. Buz, içinde ya da yanında eşleşme olunca erir. Hamlelerin bitmeden hedefleri tamamla.",match3_tip:"Üçlü dizmek için bir taşı kaydır",m3_moves:"hamle",m3_goal:"Taşları topla",m3_out:"Hamleler bitti",m3_more:"+5 hamle",m3_no:"Böyle eşleşme olmaz",m3_mix:"Hamle yok — karıştırıyorum",m3_ice:"buz"},
    id:{match3_t:"Cocok 3",match3_tag:"Tukar permata, capai target",match3_help:"Geser permata ke sel sebelah untuk menjajarkan tiga atau lebih warna yang sama. Empat sejajar jadi roket, lima jadi bom. Es mencair jika ada kecocokan di dalam atau di sebelahnya. Capai target sebelum langkah habis.",match3_tip:"Geser permata untuk membuat tiga sejajar",m3_moves:"langkah",m3_goal:"Kumpulkan permata",m3_out:"Langkah habis",m3_more:"+5 langkah",m3_no:"Tidak ada kecocokan",m3_mix:"Tidak ada langkah — mengacak",m3_ice:"es"},
    de:{match3_t:"Drei gewinnt",match3_tag:"Tausche Steine, erfülle Ziele",match3_help:"Wische einen Stein auf ein Nachbarfeld, um drei oder mehr gleiche in eine Reihe zu bringen. Vier ergeben eine Rakete, fünf eine Bombe. Eis schmilzt, wenn in oder neben ihm etwas verschwindet. Erfülle die Ziele, bevor die Züge ausgehen.",match3_tip:"Wische einen Stein für drei in einer Reihe",m3_moves:"Züge",m3_goal:"Sammle die Steine",m3_out:"Keine Züge mehr",m3_more:"+5 Züge",m3_no:"So entsteht keine Reihe",m3_mix:"Keine Züge — ich mische",m3_ice:"Eis"},
    fr:{match3_t:"Trois en ligne",match3_tag:"Échangez les gemmes, atteignez les objectifs",match3_help:"Glissez une gemme vers une case voisine pour aligner trois gemmes ou plus de la même couleur. Quatre font une fusée, cinq une bombe. La glace fond quand une combinaison a lieu dedans ou à côté. Atteignez les objectifs avant la fin des coups.",match3_tip:"Glissez une gemme pour en aligner trois",m3_moves:"coups",m3_goal:"Récupérez les gemmes",m3_out:"Plus de coups",m3_more:"+5 coups",m3_no:"Pas de ligne ici",m3_mix:"Plus de coups — je mélange",m3_ice:"glace"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  // ───────── Камни ─────────
  var COL=[{n:"red",a:"#FF6B6B",b:"#D7263D",d:"#8E1022"},{n:"blue",a:"#6FB6FF",b:"#1C6FD1",d:"#0F3F84"},{n:"yellow",a:"#FFE37A",b:"#F2B705",d:"#9C6E00"},
    {n:"green",a:"#7BE39A",b:"#1FA64A",d:"#0E5F28"},{n:"purple",a:"#C7A2FF",b:"#8C4BE0",d:"#4F2192"},{n:"orange",a:"#FFB36B",b:"#F2701C",d:"#9A3E05"}];
  // Гранёные камни по холсту: тело, тёмный низ, светлая грань, блик. Формы разные — различаются и без цвета.
  var GEM=['<g transform="translate(20 20.5) scale(.9)"><circle cx="0" cy="2" r="18" fill="#A6293D"/><circle cx="0" cy="0" r="17" fill="#FF3F5E"/><circle cx="0" cy="-1" r="11" fill="#FF657E"/><ellipse cx="-5" cy="-7" rx="6" ry="4" fill="#fff" opacity=".85"/></g>','<g transform="translate(20 20.5) scale(.9)"><rect x="-16" y="-14" width="32" height="32" rx="9" fill="#1F5B9F"/><rect x="-16" y="-16" width="32" height="32" rx="9" fill="#2F8CF5"/><rect x="-10" y="-10" width="20" height="20" rx="5" fill="#5DA5F7"/><path d="M-13-9q0-4 5-4h13l-15 14z" fill="#fff" opacity=".75"/></g>','<g transform="translate(20 20.5) scale(.9)"><path d="M0-15L18 16H-18z" fill="#A67D14" stroke="#A67D14" stroke-width="4" stroke-linejoin="round"/><path d="M0-17L17 13H-17z" fill="#FFC01F" stroke="#FFC01F" stroke-width="4" stroke-linejoin="round"/><path d="M0-11L9 7H-9z" fill="#FFE08F"/></g>','<g transform="translate(20 20.5) scale(.9)"><path d="M0-17L17 2 0 20-17 2z" fill="#167E46" stroke="#167E46" stroke-width="3" stroke-linejoin="round"/><path d="M0-19L17 0 0 18-17 0z" fill="#22C26B" stroke="#22C26B" stroke-width="3" stroke-linejoin="round"/><path d="M0-19L8 0 0 18-8 0z" fill="#64D497"/><path d="M0-19L-17 0h9z" fill="#fff" opacity=".6"/></g>','<g transform="translate(20 20.5) scale(.9)"><path d="M0-19l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#653C95" transform="translate(0 3)" stroke="#653C95" stroke-width="3" stroke-linejoin="round"/><path d="M0-19l6 12 13 2-9 9 2 13-12-6-12 6 2-13-9-9 13-2z" fill="#9B5DE5" stroke="#9B5DE5" stroke-width="3" stroke-linejoin="round"/><path d="M0-14l4 10-8 0z" fill="#fff" opacity=".6"/></g>','<g transform="translate(20 20.5) scale(.9)"><path d="M-9-15H9L18 1 9 17H-9L-18 1z" fill="#A64F11" transform="translate(0 2)" stroke="#A64F11" stroke-width="3" stroke-linejoin="round"/><path d="M-9-16H9L18 0 9 16H-9L-18 0z" fill="#FF7A1A" stroke="#FF7A1A" stroke-width="3" stroke-linejoin="round"/><path d="M-5-9H5L10 0 5 9H-5L-10 0z" fill="#FFBC8C" opacity=".8"/></g>'],SHARD=["#FF3F5E", "#2F8CF5", "#FFC01F", "#22C26B", "#9B5DE5", "#FF7A1A"];
  function gem(c,sp){var g='',s=GEM[c];
    if(sp==="h")s+='<path d="M9 21h22M9 21l5-5M9 21l5 5M31 21l-5-5M31 21l-5 5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    if(sp==="v")s+='<path d="M20 9v24M20 9l-5 5M20 9l5 5M20 33l-5-5M20 33l5-5" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    if(sp==="b")s+='<circle cx="20" cy="21" r="8" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 3"/><circle cx="20" cy="21" r="3" fill="#fff"/>';
    return '<svg viewBox="0 0 40 42" aria-hidden="true">'+g+s+'</svg>'}

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#7b5be0" stroke="#fff" stroke-width="3"/>'+
    '<circle cx="20" cy="22" r="8" fill="#e5484d"/><rect x="36" y="14" width="16" height="16" rx="5" fill="#3b82f6"/>'+
    '<path d="M20 34 L29 49 H11 Z" fill="#fbbf24"/><path d="M44 34 L53 43 L44 52 L35 43 Z" fill="#22c55e"/>'+
    '<circle cx="16" cy="19" r="2.4" fill="#fff" opacity=".7"/></svg>';

  // ───────── Генератор ─────────
  var N=7;
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  // Ходы на уровни 4–200 подобраны ботом (tools/games/balance/match3.js): раньше их число падало с уровнем,
  // а нужное для цели — нет, и после 20-го уровень часто не проходился. Дальше 200-го и в задаче дня — не меньше 25.
  var MV="24,24,23,23,26,23,26,26,31,25,25,22,25,25,21,24,21,24,24,21,23,29,31,23,24,20,21,22,31,27,22,29,21,26,22,21,28,24,25,21,21,20,24,23,21,26,29,27,25,19,21,22,20,20,29,25,19,27,23,25,28,31,19,25,23,31,17,26,33,24,28,21,24,18,21,27,21,29,22,19,21,17,22,23,21,25,27,21,26,22,26,25,24,27,21,20,20,25,20,26,33,17,27,25,23,33,21,32,22,22,17,22,24,24,27,20,16,18,28,22,17,20,24,28,26,20,26,27,32,31,26,21,23,22,25,25,19,19,19,23,29,18,29,21,22,25,27,24,21,20,24,19,36,22,23,22,23,24,29,23,26,21,25,24,18,27,21,17,16,27,28,27,31,23,31,18,15,27,30,26,22,36,25,27,18,23,27,26,27,29,26,14,18,19,21,25,27".split(",");
  function gen(l,seed){
    var s0=(seed!=null?seed:l*15485863+977)>>>0,r=mulberry(s0),L=seed!=null&&!window.jcMode&&l>8?Math.max(l,10):l;
    var hard=typeof isHard==="function"&&isHard(l)&&seed==null&&l>4;
    var nc=L<=2?4:L<=9?5:6,goals=[],ice=[],moves;
    var pick=[0,1,2,3,4,5].slice(0,nc);for(var i=pick.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=pick[i];pick[i]=pick[j];pick[j]=t}
    if(L===1){goals=[{c:pick[0],n:9}];moves=12}
    else if(L===2){goals=[{c:pick[0],n:10},{c:pick[1],n:10}];moves=15}
    else if(L===3){ice=iceSet(r,6,true);moves=16}
    else{var ng=L<6?2:L<15?(r()<0.5?2:3):3,base=8+Math.min(8,Math.floor(L/4));
      for(var g=0;g<ng;g++)goals.push({c:pick[g],n:base+Math.floor(r()*4)});
      if(L>=5&&r()<0.6){ice=iceSet(r,Math.min(14,4+Math.floor(L/4)),r()<0.5);if(goals.length>2)goals.pop()}
      moves=Math.max(14,24-Math.floor(L/6))+(ice.length?3:0);if(hard)moves-=3;
      if(seed==null&&MV[l-4])moves=+MV[l-4];else if(nc===6)moves=Math.max(moves,25);else if(seed!=null)moves=Math.max(moves,26)}
    return {nc:nc,goals:goals,ice:ice,moves:moves,seed:s0,demo:l===1&&seed==null}}
  function iceSet(r,n,sym){var s={};var out=[];var tries=0;while(out.length<n&&tries++<200){var x=Math.floor(r()*N),y=N-1-Math.floor(r()*3);if(r()<0.3)y=Math.floor(r()*N);
      var k=y*N+x;if(!s[k]){s[k]=1;out.push(k)}if(sym&&out.length<n){var k2=y*N+(N-1-x);if(!s[k2]){s[k2]=1;out.push(k2)}}}return out}

  // ───────── Логика поля ─────────
  // Клетка: {c:цвет, s:особый ("h","v","b" или ""), id:номер для анимации}. Пустая — null.
  function runs(g){var res=[];
    for(var y=0;y<N;y++){var x=0;while(x<N){var c=g[y*N+x],e=x+1;if(c)while(e<N&&g[y*N+e]&&g[y*N+e].c===c.c)e++;if(c&&e-x>=3){var cells=[];for(var q=x;q<e;q++)cells.push(y*N+q);res.push({dir:"h",cells:cells})}x=e}}
    for(var x2=0;x2<N;x2++){var y2=0;while(y2<N){var c2=g[y2*N+x2],e2=y2+1;if(c2)while(e2<N&&g[e2*N+x2]&&g[e2*N+x2].c===c2.c)e2++;if(c2&&e2-y2>=3){var cs=[];for(var q2=y2;q2<e2;q2++)cs.push(q2*N+x2);res.push({dir:"v",cells:cs})}y2=e2}}
    return res}
  function swapOk(g,a,b){var t=g[a];g[a]=g[b];g[b]=t;var ok=false,rs=runs(g);for(var i=0;i<rs.length&&!ok;i++)if(rs[i].cells.indexOf(a)>=0||rs[i].cells.indexOf(b)>=0)ok=true;t=g[a];g[a]=g[b];g[b]=t;return ok}
  function anyMove(g,ice){for(var k=0;k<N*N;k++){if(!g[k]||ice[k])continue;var x=k%N;
      if(x<N-1&&g[k+1]&&!ice[k+1]&&swapOk(g,k,k+1))return [k,k+1];if(k+N<N*N&&g[k+N]&&!ice[k+N]&&swapOk(g,k,k+N))return [k,k+N]}return null}

  // ───────── Игра ─────────
  function create(st,api,d){
    var R0=null,rs=0,uid=1,g=new Array(N*N),ice={},goals=d.goals.map(function(x){return {c:x.c,n:x.n,got:0}}),iceLeft=d.ice.length,moves=d.moves,
        busy=false,done=false,dead=false,timers=[],hist=[],undos=3,hints=0,startAt=Date.now();
    d.ice.forEach(function(k){ice[k]=1});
    function later(fn,ms){var t=setTimeout(function(){if(!dead)fn()},ms);timers.push(t);return t}
    // Генератор новых камней: зависит только от уровня и числа уже выпавших камней (для сохранения и отмены).
    function rngAt(n){R0=mulberry((d.seed^0x5bd1e995)>>>0);for(var i=0;i<n;i++)R0();rs=n}
    function r(){rs++;return R0()}
    rngAt(0);
    function rnd(){return Math.floor(r()*d.nc)}
    // Стартовое поле: без готовых рядов и с хотя бы одним ходом.
    function fill(){for(var tries=0;tries<50;tries++){for(var k=0;k<N*N;k++){var c,ok;do{c=rnd();ok=true;var x=k%N,y=(k/N)|0;
          if(x>=2&&g[k-1].c===c&&g[k-2].c===c)ok=false;if(y>=2&&g[k-N].c===c&&g[k-2*N].c===c)ok=false}while(!ok);g[k]={c:c,s:"",id:uid++}}
        if(anyMove(g,ice))return}}
    fill();
    var sv=api.load();if(sv&&sv.g&&sv.g.length===N*N){g=sv.g.map(function(x){return x?{c:x.c,s:x.s||"",id:uid++}:null});ice={};(sv.i||[]).forEach(function(k){ice[k]=1});iceLeft=(sv.i||[]).length;
      goals=sv.o||goals;moves=sv.m!=null?sv.m:moves;rngAt(sv.n||0);undos=sv.u!=null?sv.u:undos}
    function snapshot(){return {g:g.map(function(x){return x?{c:x.c,s:x.s}:null}),i:Object.keys(ice).map(Number),o:JSON.parse(JSON.stringify(goals)),m:moves,n:rs}}
    function save(){var s=snapshot();s.u=undos;api.save(s)}

    var W=Math.min(Math.min(innerWidth,520)-28,400),cs=Math.floor((W-28)/N),BW=cs*N;
    st.innerHTML='<div class="jm3"><div class="jm3-top"><div class="jm3-goals"></div><div class="jm3-mv"><b></b><span>'+T("m3_moves")+'</span></div></div>'+
      '<div class="jm3-tray"><div class="jm3-b" style="width:'+BW+'px;height:'+BW+'px;--cs:'+cs+'px"></div></div></div>';
    var root=st.firstChild,board=root.querySelector(".jm3-b"),goalsEl=root.querySelector(".jm3-goals"),mvEl=root.querySelector(".jm3-mv b"),els={},iceEls={};
    for(var k=0;k<N*N;k++){var slot=document.createElement("div");slot.className="jm3-s";slot.style.left=(k%N)*cs+"px";slot.style.top=((k/N)|0)*cs+"px";board.appendChild(slot)}
    function pos(el,k,row){el.style.transform="translate("+(k%N)*cs+"px,"+(row!=null?row:((k/N)|0))*cs+"px)"}
    // fromRow — ряд, откуда прилетает новый камень (над полем — отрицательный).
    function drawGem(k,fromRow){var c=g[k];if(!c)return;var el=els[c.id];if(!el){el=document.createElement("div");el.className="jm3-g";el.innerHTML=gem(c.c,c.s);els[c.id]=el;
        if(fromRow!=null){el.style.transition="none";pos(el,k,fromRow);board.appendChild(el);void el.offsetWidth;el.style.transition=""}else board.appendChild(el)}
      else if(el.dataset.s!==c.s){el.innerHTML=gem(c.c,c.s)}
      el.dataset.s=c.s;el.dataset.k=k;pos(el,k)}
    function drawIce(){for(var k in iceEls){if(!ice[k]){iceEls[k].classList.add("melt");(function(e){later(function(){e.remove()},300)})(iceEls[k]);delete iceEls[k]}}
      for(var k2 in ice){if(!iceEls[k2]){var e=document.createElement("div");e.className="jm3-ice";e.style.left=(k2%N)*cs+"px";e.style.top=((k2/N)|0)*cs+"px";board.appendChild(e);iceEls[k2]=e}}}
    function drawAll(){for(var id in els){els[id].remove()}els={};for(var k=0;k<N*N;k++)drawGem(k);drawIce();hud()}
    function hud(){var h="";goals.forEach(function(x){var left=Math.max(0,x.n-x.got);h+='<div class="jm3-gl'+(left?"":" ok")+'">'+gem(x.c,"")+'<b>'+(left||"✓")+'</b></div>'});
      if(d.ice.length){h+='<div class="jm3-gl'+(iceLeft?"":" ok")+'"><i class="jm3-ic"></i><b>'+(iceLeft||"✓")+'</b></div>'}
      goalsEl.innerHTML=h;mvEl.textContent=moves;root.querySelector(".jm3-mv").classList.toggle("low",moves<=3);
      api.status(T("m3_goal"));var ub=api.button("undo");ub&&ub.classList.toggle("off",!hist.length||undos<=0)}
    function goalsDone(){for(var i=0;i<goals.length;i++)if(goals[i].got<goals[i].n)return false;return iceLeft<=0}

    // Ход: обмен, затем каскад. Камень во льду не двигается.
    // Свайп во время каскада не теряется: запоминаем два камня и меняем их, когда поле успокоится (не позже полутора секунд).
    var queued=null;
    function runQueued(){var q=queued;queued=null;if(!q||busy||done||Date.now()-q.t>1500)return;var a=-1,b=-1;for(var k=0;k<N*N;k++)if(g[k]){if(g[k].id===q.a)a=k;if(g[k].id===q.b)b=k}
      if(a>=0&&b>=0)trySwap(a,b)}
    function trySwap(a,b){if(busy&&!done&&a!==b&&g[a]&&g[b])queued={a:g[a].id,b:g[b].id,t:Date.now()};if(busy||done||a===b)return;var ax=a%N,bx=b%N,ay=(a/N)|0,by=(b/N)|0;if(Math.abs(ax-bx)+Math.abs(ay-by)!==1)return;
      hideHand();api.play();
      if(ice[a]||ice[b]){api.sfx("bad");shake(ice[a]?a:b);return}
      var A=g[a],B=g[b];if(!A||!B)return;
      var special=A.s&&B.s;
      if(!special&&!swapOk(g,a,b)){busy=true;api.sfx("bad");g[a]=B;g[b]=A;drawGem(a);drawGem(b);later(function(){g[a]=A;g[b]=B;drawGem(a);drawGem(b);busy=false;runQueued()},180);return}
      hist.push(snapshot());if(hist.length>3)hist.shift();
      busy=true;moves--;g[a]=B;g[b]=A;drawGem(a);drawGem(b);api.sfx("move");hud();
      later(function(){
        if(special){var set={};set[a]=1;set[b]=1;clear(set,{},a,null,1)}else resolve(1,{a:a,b:b})},170)}
    // Каскад: находим ряды, создаём особые камни, убираем, роняем и досыпаем.
    function resolve(chain,swap){
      var rs=runs(g);if(!rs.length){settle();return}
      var set={},make={},near={};
      // Пересечения рядов одного цвета дают бомбу («уголок»), длинные ряды — ракету или бомбу.
      var byCell={};rs.forEach(function(run,i){run.cells.forEach(function(k){(byCell[k]=byCell[k]||[]).push(i)})});
      var usedRun={};
      for(var k in byCell)if(byCell[k].length>1){make[k]="b";byCell[k].forEach(function(i){usedRun[i]=1})}
      rs.forEach(function(run,i){run.cells.forEach(function(k){set[k]=1});if(usedRun[i])return;
        if(run.cells.length>=4){var at=run.cells[Math.floor(run.cells.length/2)];if(swap){if(run.cells.indexOf(swap.a)>=0)at=swap.a;else if(run.cells.indexOf(swap.b)>=0)at=swap.b}
          make[at]=run.cells.length>=5?"b":(run.dir==="h"?"v":"h")}});
      clear(set,make,null,null,chain)}
    function clear(set,make,_a,_b,chain){
      // Особые камни в убираемых клетках срабатывают и добавляют клетки (цепочкой).
      var queue=Object.keys(set).map(Number),fired={},burst=[];
      while(queue.length){var k=queue.shift(),c=g[k];if(!c||!c.s||fired[k]||make[k])continue;fired[k]=c.s;burst.push(k);var x=k%N,y=(k/N)|0,add=[];
        if(c.s==="h")for(var i=0;i<N;i++)add.push(y*N+i);
        else if(c.s==="v")for(var j=0;j<N;j++)add.push(j*N+x);
        else for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<N&&yy<N)add.push(yy*N+xx)}
        add.forEach(function(q){if(!set[q]){set[q]=1;queue.push(q)}})}
      // Лёд: тает в убранной клетке и рядом с ней.
      var melt={};for(var s in set){s=+s;melt[s]=1;var sx=s%N;if(sx>0)melt[s-1]=1;if(sx<N-1)melt[s+1]=1;if(s>=N)melt[s-N]=1;if(s<N*N-N)melt[s+N]=1}
      for(var m in melt)if(ice[m]){delete ice[m];iceLeft--}
      var n=0;
      for(var q in set){q=+q;var c2=g[q];if(!c2)continue;
        if(make[q]){c2.s=make[q];drawGem(q);continue}
        countGoal(c2.c);n++;var el=els[c2.id];if(el){shards(q,c2.c);el.classList.add("pop");(function(e){later(function(){e.remove()},200)})(el);delete els[c2.id]}g[q]=null}
      fxChain(chain,set);burst.forEach(function(k){var t=fired[k];beam(k,t)});
      burst.length&&(api.buzz([20,30]),root.classList.remove("boom"),void root.offsetWidth,root.classList.add("boom"));
      api.sfx("note",Math.min(7,chain+2));drawIce();hud();
      later(function(){drop();later(function(){resolve(chain+1,null)},230)},190)}
    // Осколки своего цвета, луч ракеты и множитель каскада. Живут долю секунды и убираются сами.
    var calmFx=false;try{calmFx=matchMedia("(prefers-reduced-motion:reduce)").matches||/[?&]rm=1(&|$)/.test(location.search)}catch(x){}
    function fxEl(cls,x,y,ms){var e=document.createElement("i");e.className=cls;e.style.left=x+"px";e.style.top=y+"px";board.appendChild(e);later(function(){e.remove()},ms);return e}
    function shards(k,c){if(calmFx)return;for(var i=0;i<5;i++){var a=i*1.2566+k,e=fxEl("jm3-sh",(k%N+.5)*cs,(((k/N)|0)+.5)*cs,460);e.style.background=i%2?SHARD[c]:"#fff";e.style.setProperty("--x",Math.cos(a)*cs*.95+"px");e.style.setProperty("--y",Math.sin(a)*cs*.95+"px")}}
    function beam(k,t){if(calmFx)return;var e=fxEl("jm3-bm "+t,t==="v"?(k%N+.5)*cs:t==="h"?0:(k%N+.5)*cs,t==="h"?(((k/N)|0)+.5)*cs:t==="v"?0:(((k/N)|0)+.5)*cs,420);if(t==="h")e.style.width=BW+"px";if(t==="v")e.style.height=BW+"px"}
    function fxChain(chain,set){if(calmFx||chain<2)return;var x=0,y=0,n=0;for(var k in set){x+=k%N;y+=(k/N)|0;n++}if(!n)return;var e=fxEl("jm3-ch",Math.max(cs,Math.min(BW-cs,(x/n+.5)*cs)),(y/n+.5)*cs,800);e.textContent="×"+chain}
    function countGoal(c){goals.forEach(function(x){if(x.c===c&&x.got<x.n)x.got++})}
    // Падение: камни в каждом столбце опускаются вниз, сверху досыпаются новые (лёд остаётся на своей клетке).
    function drop(){for(var x=0;x<N;x++){var w=N-1;
        for(var y=N-1;y>=0;y--){var k=y*N+x;if(g[k]){if(w!==y){g[w*N+x]=g[k];g[k]=null;drawGem(w*N+x)}w--}}
        var empty=w+1;for(var y2=w;y2>=0;y2--){var k2=y2*N+x;g[k2]={c:rnd(),s:"",id:uid++};drawGem(k2,y2-empty)}}}
    function settle(){busy=false;hud();
      if(goalsDone()){done=true;root.classList.add("win");api.sfx("win");
        window.jcEv&&jcEv("match3_end",{level:api.level,moves_left:moves,hints:hints});
        var part=moves/d.moves;api.arm(part>=0.35?3:part>=0.15?2:1);later(function(){api.win(part>=0.35?3:part>=0.15?2:1)},600);save();return}
      if(moves<=0){save();later(function(){api.lose(T("m3_out"),{revive:function(){moves+=5;hud();save()},reviveLabel:T("m3_more")})},300);return}
      if(!anyMove(g,ice)){api.toast(T("m3_mix"),1500);later(reshuffle,500)}
      save();runQueued()}
    function goalsLeft(){var n=iceLeft;goals.forEach(function(x){n+=Math.max(0,x.n-x.got)});return n}
    function reshuffle(){var free=[];for(var k=0;k<N*N;k++)if(g[k]&&!ice[k])free.push(k);
      for(var t=0;t<30;t++){var items=free.map(function(k){return g[k]});for(var i=items.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),x=items[i];items[i]=items[j];items[j]=x}
        free.forEach(function(k,i){g[k]=items[i]});if(!runs(g).length&&anyMove(g,ice))break}
      free.forEach(function(k){drawGem(k)});api.sfx("move");if(runs(g).length){busy=true;resolve(1,null)}}
    function shake(k){var c=g[k];var el=c&&els[c.id];if(!el)return;el.classList.remove("shake");void el.offsetWidth;el.classList.add("shake")}
    function undo(){if(busy||done||!hist.length||undos<=0){api.sfx("bad");return}var h=hist.pop();undos--;
      g=h.g.map(function(x){return x?{c:x.c,s:x.s||"",id:uid++}:null});ice={};h.i.forEach(function(k){ice[k]=1});iceLeft=h.i.length;goals=h.o;moves=h.m;
      // Генератор назад: заново с начала уровня до сохранённого шага.
      rngAt(h.n);
      for(var id in iceEls){iceEls[id].remove()}iceEls={};drawAll();api.sfx("tap");save()}
    // Подсказка: подсвечивает два камня, которые можно поменять.
    // Лучший ход: проигрываем каждый обмен (без новых камней) и считаем, сколько он даёт к цели.
    function worth(a,b){var q=g.map(function(x){return x?{c:x.c,s:x.s}:null}),t=q[a],v=0,need={},ic={},sp=q[a].s&&q[b].s;q[a]=q[b];q[b]=t;for(var k in ice)ic[k]=1;
      goals.forEach(function(x){need[x.c]=x.n-x.got});
      for(var step=0;step<6;step++){var rs=runs(q),set={};if(!step&&sp){set[a]=1;set[b]=1}else if(!rs.length)break;
        rs.forEach(function(run){run.cells.forEach(function(c){set[c]=1});if(run.cells.length>=4)v+=run.cells.length>=5?5:3});
        var qu=Object.keys(set).map(Number),seen={};
        while(qu.length){var k1=qu.shift(),o=q[k1];if(!o||!o.s||seen[k1])continue;seen[k1]=1;var x=k1%N,y=(k1/N)|0,add=[];
          for(var i=0;i<N;i++){if(o.s==="h")add.push(y*N+i);if(o.s==="v")add.push(i*N+x)}
          if(o.s==="b")for(var dy=-1;dy<=1;dy++)for(var dx=-1;dx<=1;dx++){var xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<N&&yy<N)add.push(yy*N+xx)}
          add.forEach(function(z){if(!set[z]){set[z]=1;qu.push(z)}})}
        for(var s in set){s=+s;var c=q[s];if(c){v+=0.1;if(need[c.c]>0){need[c.c]--;v+=1}q[s]=null}
          [s,s%N?s-1:s,s%N<N-1?s+1:s,s-N,s+N].forEach(function(z){if(ic[z]){delete ic[z];v+=1.5}})}
        for(var cx=0;cx<N;cx++){var w=N-1;for(var cy=N-1;cy>=0;cy--){var kk=cy*N+cx;if(q[kk]){if(w!==cy){q[w*N+cx]=q[kk];q[kk]=null}w--}}}}
      return v}
    function bestMove(){var best=null,bv=-1;for(var k=0;k<N*N;k++)[k%N<N-1?k+1:-1,k+N<N*N?k+N:-1].forEach(function(j){
        if(j<0||!g[k]||!g[j]||ice[k]||ice[j]||!((g[k].s&&g[j].s)||swapOk(g,k,j)))return;var v=worth(k,j);if(v>bv){bv=v;best=[k,j]}});return best}
    function hint(n){if(busy||done)return false;var m=bestMove();if(!m)return false;n==="nudge"||hints++;m.forEach(function(k){var el=els[g[k].id];el&&el.classList.add("hl")});
      later(function(){board.querySelectorAll(".jm3-g.hl").forEach(function(e){e.classList.remove("hl")})},2400)}

    // Управление: свайп по камню или два касания соседних камней.
    var start=null,selK=-1;
    function cellAt(e){var rc=board.getBoundingClientRect(),sc=rc.width/BW,x=Math.floor((e.clientX-rc.left)/sc/cs),y=Math.floor((e.clientY-rc.top)/sc/cs);if(x<0||y<0||x>=N||y>=N)return -1;return y*N+x}
    function select(k){board.querySelectorAll(".jm3-g.sel").forEach(function(e){e.classList.remove("sel")});selK=k;if(k>=0&&g[k]&&els[g[k].id])els[g[k].id].classList.add("sel")}
    board.addEventListener("pointerdown",function(e){var k=cellAt(e);if(k<0)return;start={k:k,x:e.clientX,y:e.clientY};try{board.setPointerCapture(e.pointerId)}catch(x){}});
    function swipe(e){if(!start)return;var dx=e.clientX-start.x,dy=e.clientY-start.y,th=cs*0.35*(board.getBoundingClientRect().width/BW);
      if(Math.max(Math.abs(dx),Math.abs(dy))<th)return;var k=start.k,x=k%N,y=(k/N)|0,t;
      if(Math.abs(dx)>Math.abs(dy))t=dx>0?(x<N-1?k+1:-1):(x>0?k-1:-1);else t=dy>0?(y<N-1?k+N:-1):(y>0?k-N:-1);
      start=null;select(-1);if(t>=0)trySwap(k,t)}
    board.addEventListener("pointermove",swipe);board.addEventListener("pointercancel",function(){start=null});
    // Очень быстрый свайп приходит одним отпусканием, без промежуточных движений.
    board.addEventListener("pointerup",function(e){swipe(e);if(!start)return;var k=start.k;start=null;
      if(selK>=0&&selK!==k){var a=selK;select(-1);var ax=a%N,ay=(a/N)|0,bx=k%N,by=(k/N)|0;if(Math.abs(ax-bx)+Math.abs(ay-by)===1){trySwap(a,k);return}}
      if(selK===k){select(-1);return}select(k);api.sfx("tap")});
    // Обучение: рука показывает первый ход.
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null;board.querySelectorAll(".jm3-g.hl").forEach(function(e){e.classList.remove("hl")})}}
    drawAll();
    if(d.demo){var m0=anyMove(g,ice);if(m0){hand=document.createElement("div");hand.className="jm3-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';
      var a0=m0[0],b0=m0[1];hand.style.left=((a0%N)*cs+cs*0.4)+"px";hand.style.top=(((a0/N)|0)*cs+cs*0.5)+"px";hand.style.setProperty("--tx",((b0%N)-(a0%N))*cs+"px");hand.style.setProperty("--ty",(((b0/N)|0)-((a0/N)|0))*cs+"px");board.appendChild(hand);
      m0.forEach(function(k){els[g[k].id].classList.add("hl")})}}
    api.controls([{label:IC.undo,id:"undo",onClick:undo},api.hintBtn()]);
    root.__m3={swap:trySwap,best:bestMove,move:function(){return anyMove(g,ice)},busy:function(){return busy}};// для автотестов
    hud();if(!anyMove(g,ice))later(reshuffle,300);
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("match3"):T("match3_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done&&!busy},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand()}};
  }

  var css=document.createElement("style");css.textContent=[
".jm3{display:flex;flex-direction:column;align-items:center;gap:18px;user-select:none;-webkit-user-select:none;perspective:1000px;touch-action:none}",
".jm3-top{display:flex;align-items:center;gap:10px;width:100%;justify-content:space-between}",
".jm3-goals{display:flex;gap:8px;flex-wrap:wrap}",
".jm3-gl{display:flex;align-items:center;gap:6px;padding:6px 12px 6px 8px;border-radius:18px;background:#fff;box-shadow:0 5px 0 #E3C2D6;font:800 18px Manrope,system-ui,sans-serif;color:#0E1016}",
".jm3-gl svg{width:28px;height:29px}.jm3-gl.ok{background:#D8F5E1;box-shadow:0 5px 0 #8ED3A6;color:#1A7F45}",
".jm3-ic{display:inline-block;width:24px;height:24px;border-radius:7px;background:linear-gradient(150deg,#EAF6FF,#A9D8FF);border:2px solid #fff;box-shadow:0 0 0 1.5px #7FB8E6}",
".jm3-mv{flex:none;width:68px;height:68px;border-radius:24px;background:#0E1016;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 5px 0 #3A3D4A;font-family:Manrope,system-ui,sans-serif}",
".jm3-mv b{font-size:26px;line-height:26px;font-weight:800}.jm3-mv span{font-size:12px;font-weight:700;opacity:.85}.jm3-mv.low{background:#D7263D;box-shadow:0 5px 0 #8E1022}",
".jm3-tray{padding:12px;border-radius:30px;background:#6B3FD4;box-shadow:0 12px 0 #3B1A8C,0 30px 26px #3b1a8c66;transform:rotateX(6deg);transform-origin:50% 100%}",
".jm3-b{position:relative;touch-action:none}",
".jm3-s{position:absolute;width:var(--cs);height:var(--cs);box-sizing:border-box;padding:2px}.jm3-s::before{content:'';display:block;width:100%;height:100%;border-radius:12px;background:#4B25A8;box-shadow:inset 0 4px 0 #3D1C90}.jm3-s:nth-child(even)::before{background:#5630B8;box-shadow:inset 0 4px 0 #4726A0}",
".jm3-g{position:absolute;left:0;top:0;width:var(--cs);height:var(--cs);display:flex;align-items:center;justify-content:center;transition:transform .17s ease-in;will-change:transform}",
".jm3-g svg{width:82%;height:86%;filter:drop-shadow(0 3px 0 #0e101633);transition:transform .15s}",
".jm3-g.sel svg{transform:scale(1.14)}.jm3-g.sel::before{content:'';position:absolute;inset:3px;border-radius:12px;background:#FFE08A}",
".jm3-g.pop svg{transform:scale(0);transition:transform .18s ease-in}",
".jm3-g.hl svg{animation:jm3Hl .7s ease-in-out infinite}@keyframes jm3Hl{50%{transform:scale(1.18)}}",
".jm3-g.shake svg{animation:jm3Shake .3s}@keyframes jm3Shake{25%,75%{transform:translateX(-4px)}50%{transform:translateX(4px)}}",
".jm3-sh{position:absolute;width:11px;height:11px;margin:-5px;z-index:5;pointer-events:none;clip-path:polygon(50% 0,100% 100%,0 78%);animation:jm3Sh .45s ease-out forwards}@keyframes jm3Sh{to{transform:translate(var(--x),var(--y)) rotate(200deg) scale(.3);opacity:0}}",
".jm3-bm{position:absolute;z-index:6;pointer-events:none;border-radius:20px;background:#fff;box-shadow:0 0 14px 7px #FFF3B0,0 0 30px 14px #FFE27A99;animation:jm3Bm .4s ease-out forwards}.jm3-bm.h{height:10px;margin-top:-5px}.jm3-bm.v{width:10px;margin-left:-5px}.jm3-bm.b{width:calc(var(--cs)*3);height:calc(var(--cs)*3);margin:calc(var(--cs)*-1.5);border-radius:50%;background:#FFF3B0}@keyframes jm3Bm{from{transform:scale(.15)}45%{transform:scale(1);opacity:1}to{opacity:0}}",
".jm3-ch{position:absolute;z-index:7;pointer-events:none;font:900 38px/1 Manrope,system-ui,sans-serif;color:#fff;-webkit-text-stroke:8px #C2185B;paint-order:stroke fill;animation:jm3Ch .8s ease-out forwards}@keyframes jm3Ch{0%{transform:translate(-50%,-50%) scale(.4)}25%{transform:translate(-50%,-50%) scale(1.15)}70%{opacity:1}to{transform:translate(-50%,-90%);opacity:0}}",
".jm3-ice{position:absolute;width:var(--cs);height:var(--cs);box-sizing:border-box;padding:2px;pointer-events:none;z-index:3;transition:opacity .3s,transform .3s}",
".jm3-ice::before{content:'';display:block;width:100%;height:100%;border-radius:12px;background:linear-gradient(150deg,#ffffffa6,#cfe9ff80);border:3px solid #fff;box-sizing:border-box;box-shadow:inset 0 0 0 1.5px #9CCBF0}",
".jm3-ice.melt{opacity:0;transform:scale(1.2)}",
".jm3.boom .jm3-tray{animation:jm3Boom .3s}@keyframes jm3Boom{30%{transform:rotateX(6deg) translateY(4px)}}",
".jm3.win .jm3-tray{animation:jm3Win .6s ease-out}@keyframes jm3Win{50%{transform:rotateX(6deg) translateY(-10px)}}",
".controls [data-id=undo].off{opacity:.5}",
".jm3-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:9;animation:jm3Sw 1.4s ease-in-out infinite}",
"@keyframes jm3Sw{0%,15%{transform:translate(0,0)}60%,80%{transform:translate(var(--tx),var(--ty))}100%{transform:translate(0,0)}}",
"@media (prefers-reduced-motion:reduce){.jm3-g,.jm3-g svg,.jm3-hand,.jm3.win .jm3-tray,.jm3.boom .jm3-tray{animation:none!important;transition:none!important}}"
  ].join("");document.head.appendChild(css);

  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.match3='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="m3B" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD3E7"/><stop offset="1" stop-color="#A978EC"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#m3B)"/><circle cx="0" cy="60" r="24" fill="#fff" opacity=".2"/><circle cx="113" cy="157" r="38" fill="#fff" opacity=".2"/><circle cx="226" cy="254" r="52" fill="#fff" opacity=".2"/><circle cx="339" cy="351" r="66" fill="#fff" opacity=".2"/><circle cx="62" cy="448" r="24" fill="#fff" opacity=".2"/><circle cx="175" cy="545" r="38" fill="#fff" opacity=".2"/><circle cx="288" cy="642" r="52" fill="#fff" opacity=".2"/><circle cx="11" cy="739" r="66" fill="#fff" opacity=".2"/><circle cx="124" cy="76" r="24" fill="#fff" opacity=".2"/><circle cx="237" cy="173" r="38" fill="#fff" opacity=".2"/><circle cx="350" cy="270" r="52" fill="#fff" opacity=".2"/><circle cx="73" cy="367" r="66" fill="#fff" opacity=".2"/><circle cx="186" cy="464" r="24" fill="#fff" opacity=".2"/><circle cx="299" cy="561" r="38" fill="#fff" opacity=".2"/></svg>'}catch(e){}

  var Game={id:"match3",accent:"#7b5be0",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.match3=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="match3"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcMatch3={gen:gen,runs:runs,anyMove:anyMove};
})();
