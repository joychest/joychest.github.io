/* Joychest: «Пузырьки» — стрельба шариками. Отдельный файл: грузится только при входе в игру (g=bubbles).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Шарики висят на соте под потолком. Игрок ведёт пальцем, чтобы прицелиться, и отпускает: шарик летит,
   отскакивает от стенок и прилипает. Три и больше одного цвета лопаются, всё, что висело только на них,
   падает. Цель — очистить поле за данное число шариков. Цвета выстрелов берутся из оставшихся на поле.
   Поле и выстрелы задаёт генератор уровня, поэтому у всех игроков один и тот же уровень.
   Вид — стеклянные шары на тёмном поле в рамке, по макету «Новые игры: дизайн» (вариант A). */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{bubbles_t:"Bubble Pop",bubbles_tag:"Aim, shoot, pop three of a colour",bubbles_help:"Drag to aim and release to shoot. The ball bounces off the walls and sticks to the others. Three or more of one colour pop, and everything that hung on them falls. Clear the field before you run out of balls.",bubbles_tip:"Drag to aim, release to shoot",bb_left:"balls",bb_next:"Next",bb_goal:"Pop all the bubbles",bb_out:"Out of balls",bb_more:"+5 balls",bb_low:"The bubbles reached the bottom",bb_clear:"Clear 3 rows",bb_swap:"Swap ball"},
    ru:{bubbles_t:"Пузырьки",bubbles_tag:"Целься, стреляй, лопай три одного цвета",bubbles_help:"Ведите пальцем, чтобы прицелиться, и отпустите. Шарик отскакивает от стенок и прилипает к остальным. Три одного цвета и больше лопаются, а всё, что висело на них, падает. Очистите поле, пока не кончились шарики.",bubbles_tip:"Веди пальцем, чтобы прицелиться, и отпусти",bb_left:"шариков",bb_next:"Дальше",bb_goal:"Сбей все шарики",bb_out:"Шарики закончились",bb_more:"+5 шариков",bb_low:"Шарики дошли до низа",bb_clear:"Убрать 3 ряда",bb_swap:"Поменять шарик"},
    uz:{bubbles_t:"Pufakchalar",bubbles_tag:"Mo‘ljalla, ot, bir xil uchtasini yor",bubbles_help:"Mo‘ljal olish uchun barmog‘ingizni suring va qo‘yib yuboring. Shar devorlardan qaytib, boshqalarga yopishadi. Bir xil rangdagi uch va undan ko‘p shar yoriladi, ularga osilganlari tushadi. Sharlar tugamasdan maydonni tozalang.",bubbles_tip:"Mo‘ljal olish uchun suring va qo‘yib yuboring",bb_left:"shar",bb_next:"Keyingi",bb_goal:"Hamma sharlarni urib tushir",bb_out:"Sharlar tugadi",bb_more:"+5 shar",bb_low:"Sharlar pastga yetdi",bb_clear:"3 qatorni olib tashlash",bb_swap:"Sharni almashtirish"},
    es:{bubbles_t:"Burbujas",bubbles_tag:"Apunta, dispara, revienta tres",bubbles_help:"Arrastra para apuntar y suelta para disparar. La bola rebota en las paredes y se pega a las demás. Tres o más del mismo color revientan y cae todo lo que colgaba de ellas. Limpia el campo antes de quedarte sin bolas.",bubbles_tip:"Arrastra para apuntar y suelta",bb_left:"bolas",bb_next:"Siguiente",bb_goal:"Revienta todas las burbujas",bb_out:"Sin bolas",bb_more:"+5 bolas",bb_low:"Las burbujas llegaron abajo",bb_clear:"Quitar 3 filas",bb_swap:"Cambiar bola"},
    pt:{bubbles_t:"Bolhas",bubbles_tag:"Mire, atire, estoure três",bubbles_help:"Arraste para mirar e solte para atirar. A bola quica nas paredes e gruda nas outras. Três ou mais da mesma cor estouram e tudo o que pendia delas cai. Limpe o campo antes de acabarem as bolas.",bubbles_tip:"Arraste para mirar e solte",bb_left:"bolas",bb_next:"Próxima",bb_goal:"Estoure todas as bolhas",bb_out:"Acabaram as bolas",bb_more:"+5 bolas",bb_low:"As bolhas chegaram embaixo",bb_clear:"Tirar 3 fileiras",bb_swap:"Trocar bola"},
    tr:{bubbles_t:"Balon Patlat",bubbles_tag:"Nişan al, at, üç aynı rengi patlat",bubbles_help:"Nişan almak için sürükle, atmak için bırak. Top duvarlardan seker ve diğerlerine yapışır. Aynı renkten üç ve fazlası patlar, onlara asılı her şey düşer. Toplar bitmeden alanı temizle.",bubbles_tip:"Nişan için sürükle, bırak",bb_left:"top",bb_next:"Sonraki",bb_goal:"Tüm balonları patlat",bb_out:"Toplar bitti",bb_more:"+5 top",bb_low:"Balonlar aşağıya ulaştı",bb_clear:"3 sırayı kaldır",bb_swap:"Topu değiştir"},
    id:{bubbles_t:"Pecah Gelembung",bubbles_tag:"Bidik, tembak, pecahkan tiga warna sama",bubbles_help:"Geser untuk membidik dan lepaskan untuk menembak. Bola memantul dari dinding dan menempel pada yang lain. Tiga atau lebih warna sama pecah, dan semua yang tergantung padanya jatuh. Bersihkan papan sebelum bola habis.",bubbles_tip:"Geser untuk membidik, lalu lepas",bb_left:"bola",bb_next:"Berikutnya",bb_goal:"Pecahkan semua gelembung",bb_out:"Bola habis",bb_more:"+5 bola",bb_low:"Gelembung sampai bawah",bb_clear:"Hapus 3 baris",bb_swap:"Tukar bola"},
    de:{bubbles_t:"Blasen",bubbles_tag:"Zielen, schießen, drei gleiche platzen",bubbles_help:"Ziehe zum Zielen und lass los zum Schießen. Die Kugel prallt von den Wänden ab und bleibt an den anderen haften. Drei oder mehr gleiche platzen, und alles, was an ihnen hing, fällt. Räume das Feld, bevor die Kugeln ausgehen.",bubbles_tip:"Ziehen zum Zielen, loslassen",bb_left:"Kugeln",bb_next:"Nächste",bb_goal:"Lass alle Blasen platzen",bb_out:"Keine Kugeln mehr",bb_more:"+5 Kugeln",bb_low:"Die Blasen sind unten angekommen",bb_clear:"3 Reihen entfernen",bb_swap:"Kugel tauschen"},
    fr:{bubbles_t:"Bulles",bubbles_tag:"Visez, tirez, éclatez trois bulles",bubbles_help:"Glissez pour viser et relâchez pour tirer. La boule rebondit sur les bords et colle aux autres. Trois ou plus de la même couleur éclatent, et tout ce qui y était accroché tombe. Videz le plateau avant d’être à court de boules.",bubbles_tip:"Glissez pour viser, relâchez",bb_left:"boules",bb_next:"Suivante",bb_goal:"Éclatez toutes les bulles",bb_out:"Plus de boules",bb_more:"+5 boules",bb_low:"Les bulles ont atteint le bas",bb_clear:"Retirer 3 rangées",bb_swap:"Échanger la boule"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  // Цвета как у варианта A: красный, синий, жёлтый, зелёный, фиолетовый, оранжевый.
  var CA=["#FF4D6A","#3B9BFF","#FFC42E","#2FD37A","#B46CFF","#FF8A2B"];
  function mix(h,f,to){var n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,t=to?255:0;return "rgb("+Math.round(r+(t-r)*f)+","+Math.round(g+(t-g)*f)+","+Math.round(b+(t-b)*f)+")"}

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#2a2f7a" stroke="#fff" stroke-width="3"/>'+
    '<rect x="8" y="8" width="48" height="4" rx="2" fill="#ffc533"/><circle cx="20" cy="21" r="8" fill="#ff4d6a"/><circle cx="36" cy="21" r="8" fill="#3b9bff"/><circle cx="28" cy="34" r="8" fill="#ffc42e"/>'+
    '<circle cx="44" cy="34" r="8" fill="#2fd37a"/><circle cx="32" cy="52" r="7" fill="#b46cff"/><circle cx="17" cy="18" r="2.5" fill="#fff" opacity=".8"/><circle cx="33" cy="18" r="2.5" fill="#fff" opacity=".8"/></svg>';

  // ───────── Поле ─────────
  // Соты: чётный ряд — COLS шариков, нечётный — COLS-1 со сдвигом на радиус.
  var COLS=9,W=346,H=480,D=W/COLS,R=D/2,RH=D*0.866,TOP=10,ROWS=11,SH_Y=H-44;
  function rowLen(r){return r%2?COLS-1:COLS}
  function cx(r,c){return (r%2?D:R)+c*D}
  function cy(r){return TOP+R+r*RH}
  function nbrs(r,c){var o=r%2?[[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]]:[[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]],out=[];
    o.forEach(function(d){var rr=r+d[0],cc=c+d[1];if(rr>=0&&rr<ROWS+2&&cc>=0&&cc<rowLen(rr))out.push([rr,cc])});return out}
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

  // ───────── Генератор ─────────
  // Подобранные поля уровней 2–200: «номер поля:шаров». Каждое проиграл бот с рукой живого игрока
  // (tools/games/balance/bubbles.c): поле проходимо, а шаров хватает с небольшим запасом.
  var BAL="0:14,0:12,5:15,4:23,0:20,5:20,0:15,0:26,2:27,0:26,1:43,3:20,8:26,0:24,1:23,3:22,0:18,0:16,0:31,0:23,1:17,6:22,0:18,4:21,3:29,2:24,0:19,3:30,3:35,7:26,0:31,14:26,0:30,0:22,0:24,6:21,17:31,2:27,3:23,4:33,10:31,4:30,0:26,1:27,12:30,15:28,3:26,1:28,15:35,1:29,3:28,15:25,3:20,3:32,11:29,0:18,13:25,4:21,12:25,7:28,1:24,0:33,4:32,2:17,2:31,2:32,1:26,2:25,2:23,0:21,1:26,0:26,0:26,13:33,3:45,1:32,1:27,7:20,3:33,1:29,1:45,0:28,4:38,0:32,3:24,2:24,2:26,3:30,0:32,1:26,1:19,4:27,0:30,2:21,4:29,0:25,1:31,0:27,1:30,2:36,6:33,0:26,2:31,2:30,10:33,15:23,10:29,1:23,1:32,4:27,0:24,18:22,0:27,3:29,2:21,4:29,6:21,0:32,0:29,1:24,7:25,1:25,2:29,3:26,4:30,3:29,7:20,2:24,4:24,1:36,1:24,5:23,0:25,5:29,8:27,16:23,6:28,0:28,0:23,5:29,0:23,5:31,5:20,4:19,3:31,0:29,4:29,8:25,8:28,3:29,1:34,11:26,9:33,6:25,1:38,4:27,1:25,2:32,1:22,2:32,7:29,5:24,3:26,6:32,0:21,6:28,5:32,2:26,0:36,9:21,0:30,3:25,8:28,1:32,9:22,1:31,1:26,0:45,2:34,2:24,3:33,0:23,6:22,2:27,1:25,1:26,2:25,4:34,0:25,5:36,4:26,7:29,10:22,11:28,1:30,1:19,3:32,3:21,3:31".split(",").map(function(x){return x.split(":").map(Number)});
  // Задачи дня, режимы и уровни дальше 200 берут поле из той же таблицы (через раз — зеркально).
  function gen(l,seed){
    var lv=l,flip=false;
    if(seed!=null){var a=l<=8?4:l<=25?9:26,m=l<=8?8:l<=25?17:175,q=(seed>>>0)%(m*2);lv=a+q%m;flip=q>=m}
    else if(l>200){lv=26+(l-26)%168;flip=Math.floor((l-26)/168)%2===1}
    var d=board(lv);if(flip)d.g.forEach(function(row){row.reverse()});
    d.demo=l===1&&seed==null;return d}
  function board(l){
    var bal=BAL[l-2],s0=(l*2246822519+101+(bal?bal[0]*7919:0))>>>0,r=mulberry(s0),Lv=l;
    var hard=typeof isHard==="function"&&isHard(l)&&l>4;
    var nc=Lv<=2?3:Lv<=8?4:Lv<=25?5:6,rows=Lv===1?3:Lv<=3?4:Lv<=6?5:Lv<=12?6:Lv<=25?7:8;if(hard)rows++;
    var g=[];for(var y=0;y<rows;y++){g.push([]);for(var x=0;x<rowLen(y);x++){var c;
      // Цвета кучками: чаще повторяем соседа слева или сверху — так появляются цепочки и обвалы.
      var keep=Lv<=3?0.6:Lv<=10?0.45:0.38;
      if(x>0&&r()<keep)c=g[y][x-1];else if(y>0&&r()<keep)c=g[y-1][Math.min(x,rowLen(y-1)-1)];else c=Math.floor(r()*nc);
      g[y].push(c)}}
    if(Lv===1){g=[[0,0,0,1,1,1,2,2,2],[0,0,1,1,1,2,2,2],[0,0,0,1,1,1,2,2,2]]}
    var n=0;g.forEach(function(row){n+=row.length});
    var shots=Math.ceil(n*(Lv<=3?0.5:Lv<=10?0.38:0.32))+(Lv<=2?6:4);if(hard)shots-=3;if(bal)shots=bal[1];
    return {g:g,nc:nc,shots:shots,seed:s0}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var grid=[],shots=d.shots,busy=false,done=false,dead=false,timers=[],R0=null,rs=0,cur=0,nxt=0,swapped=0,raf=0,fx=[],ball=null,aim=null,hintAim=null,startAt=Date.now(),popped=0;
    function later(fn,ms){var t=setTimeout(function(){if(!dead)fn()},ms);timers.push(t);return t}
    for(var y=0;y<ROWS+2;y++){grid.push([]);for(var x=0;x<rowLen(y);x++)grid[y].push(-1)}
    d.g.forEach(function(row,y){row.forEach(function(c,x){grid[y][x]=c})});
    function rngAt(n){R0=mulberry((d.seed^0x9e3779b9)>>>0);for(var i=0;i<n;i++)R0();rs=n}
    function rnd(){rs++;return R0()}
    rngAt(0);
    function present(){var s={},a=[];for(var y=0;y<ROWS+2;y++)for(var x=0;x<grid[y].length;x++){var c=grid[y][x];if(c>=0&&!s[c]){s[c]=1;a.push(c)}}a.sort();return a}
    function draw1(){var p=present();if(!p.length)return 0;return p[Math.floor(rnd()*p.length)]}
    cur=draw1();nxt=draw1();
    var sv=api.load();if(sv&&sv.g&&sv.g.length===grid.length){grid=sv.g;shots=sv.s;rngAt(sv.n||0);cur=sv.c;nxt=sv.x}
    function save(){api.save({g:grid,s:shots,n:rs,c:cur,x:nxt})}
    var cb=document.body.classList.contains("cb");

    st.innerHTML='<div class="jbb"><div class="jbb-fr"><div class="jbb-in"><canvas class="jbb-c"></canvas>'+
      '<div class="jbb-cnt"><b></b><span>'+T("bb_left")+'</span></div>'+
      '<button class="jbb-nx" aria-label="'+T("bb_swap")+'"><span>'+T("bb_next")+'</span><canvas width="64" height="64"></canvas></button></div></div></div>';
    var root=st.firstChild,cv=root.querySelector(".jbb-c"),ctx=cv.getContext("2d"),cntEl=root.querySelector(".jbb-cnt b"),nxBtn=root.querySelector(".jbb-nx"),nxCv=nxBtn.querySelector("canvas");
    var dpr=Math.min(window.jcCalm&&jcCalm()?1.5:3,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px";ctx.scale(dpr,dpr);

    // Спрайты шариков: стекло с бликом и подсветкой снизу (один раз на цвет).
    var SYM=["M0-5a5 5 0 1 0 .1 0Z","M-4.5-4.5h9v9h-9Z","M0-6 6 5h-12Z","M0-6 6 0 0 6-6 0Z","M0-6l1.8 4h4.2l-3.4 2.6 1.3 4.3L0 2.4-3.9 4.9l1.3-4.3L-6-2h4.2Z","M-3-6h6l3 6-3 6h-6l-3-6Z"];
    var spr=CA.map(function(c,i){var s=document.createElement("canvas"),z=Math.ceil(D*dpr*1.2);s.width=s.height=z;var g=s.getContext("2d"),r=z/2/1.2,o=z/2;
      g.save();g.beginPath();g.arc(o,o+r*0.08,r,0,7);g.fillStyle="rgba(0,0,0,.35)";g.fill();g.restore();
      var gr=g.createRadialGradient(o-r*0.32,o-r*0.44,r*0.05,o,o,r);gr.addColorStop(0,mix(c,0.45,1));gr.addColorStop(0.46,c);gr.addColorStop(1,mix(c,0.4,0));
      g.beginPath();g.arc(o,o,r*0.97,0,7);g.fillStyle=gr;g.fill();
      var gl=g.createRadialGradient(o,o+r*1.18,0,o,o+r*1.18,r*0.95);gl.addColorStop(0,mix(c,0.55,1));gl.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gl;g.beginPath();g.arc(o,o,r*0.97,0,7);g.fill();
      g.save();g.translate(o-r*0.22,o-r*0.5);g.rotate(-0.42);var hl=g.createLinearGradient(0,-r*0.26,0,r*0.26);hl.addColorStop(0,"rgba(255,255,255,.95)");hl.addColorStop(1,"rgba(255,255,255,.12)");
      g.fillStyle=hl;g.beginPath();g.ellipse(0,0,r*0.44,r*0.24,0,0,7);g.fill();g.restore();
      g.beginPath();g.arc(o+r*0.46,o+r*0.36,r*0.12,0,7);g.fillStyle="rgba(255,255,255,.7)";g.fill();
      if(cb){g.save();g.translate(o,o+r*0.1);g.scale(r/11,r/11);g.fillStyle="rgba(255,255,255,.92)";g.fill(new Path2D(SYM[i]));g.restore()}
      return s});
    function blob(x,y,c,sc,a){var s=spr[c],z=D*1.2*(sc||1);ctx.globalAlpha=a==null?1:a;ctx.drawImage(s,x-z/2,y-z/2,z,z);ctx.globalAlpha=1}

    // ───── Логика ─────
    function count(){var n=0;for(var y=0;y<grid.length;y++)for(var x=0;x<grid[y].length;x++)if(grid[y][x]>=0)n++;return n}
    function cluster(r,c,same){var col=grid[r][c],seen={},out=[],st2=[[r,c]];seen[r+","+c]=1;
      while(st2.length){var p=st2.pop();out.push(p);nbrs(p[0],p[1]).forEach(function(q){var k=q[0]+","+q[1];if(seen[k])return;var v=grid[q[0]][q[1]];if(v<0||(same&&v!==col))return;seen[k]=1;st2.push(q)})}
      return out}
    function floating(){var seen={},st2=[];for(var x=0;x<grid[0].length;x++)if(grid[0][x]>=0){seen["0,"+x]=1;st2.push([0,x])}
      while(st2.length){var p=st2.pop();nbrs(p[0],p[1]).forEach(function(q){var k=q[0]+","+q[1];if(seen[k]||grid[q[0]][q[1]]<0)return;seen[k]=1;st2.push(q)})}
      var out=[];for(var y=0;y<grid.length;y++)for(var x2=0;x2<grid[y].length;x2++)if(grid[y][x2]>=0&&!seen[y+","+x2])out.push([y,x2]);return out}
    // Полёт: шаги по 2 px, отскок от стенок, прилипание к потолку или к шарику.
    function trace(ang,maxLen){var x=W/2,y=SH_Y,dx=Math.cos(ang),dy=-Math.sin(ang),pts=[],len=0,step=2;
      while(len<(maxLen||2400)){x+=dx*step;y+=dy*step;len+=step;
        if(x<R){x=R;dx=-dx}else if(x>W-R){x=W-R;dx=-dx}
        if(len%14<step)pts.push([x,y]);
        if(y<=TOP+R)return {x:x,y:y,pts:pts};
        var rr=Math.round((y-TOP-R)/RH);for(var ry=Math.max(0,rr-1);ry<=Math.min(grid.length-1,rr+1);ry++)for(var c=0;c<grid[ry].length;c++){if(grid[ry][c]<0)continue;
          var ex=cx(ry,c)-x,ey=cy(ry)-y;if(ex*ex+ey*ey<(D*0.84)*(D*0.84))return {x:x,y:y,pts:pts}}}
      return {x:x,y:y,pts:pts}}
    function landCell(p){var best=null,bd=1e9;
      for(var y=0;y<grid.length;y++)for(var x=0;x<grid[y].length;x++){if(grid[y][x]>=0)continue;
        var ok=y===0;if(!ok)nbrs(y,x).forEach(function(q){if(grid[q[0]][q[1]]>=0)ok=true});if(!ok)continue;
        var ex=cx(y,x)-p.x,ey=cy(y)-p.y,dd=ex*ex+ey*ey;if(dd<bd){bd=dd;best=[y,x]}}
      return best}
    function clampAng(a){return Math.max(0.17,Math.min(Math.PI-0.17,a))}
    function shoot(ang){if(busy||done||shots<=0)return;hideHand();api.play();busy=true;shots--;hintAim=null;aim=null;api.sfx("move");
      var path=trace(ang),pts=[[W/2,SH_Y]].concat(path.pts,[[path.x,path.y]]);ball={c:cur,pts:pts,i:0};cur=nxt;nxt=draw1();hud();loop()}
    function land(p,c){var cell=landCell(p);if(!cell){settle();return}grid[cell[0]][cell[1]]=c;
      var cl=cluster(cell[0],cell[1],true);
      if(cl.length>=3){cl.forEach(function(q){fx.push({k:"pop",x:cx(q[0],q[1]),y:cy(q[0]),c:grid[q[0]][q[1]],t:0});grid[q[0]][q[1]]=-1});
        var fl=floating();fl.forEach(function(q,i){fx.push({k:"fall",x:cx(q[0],q[1]),y:cy(q[0]),c:grid[q[0]][q[1]],vy:-60-Math.random()*80,vx:(Math.random()-0.5)*80,t:0});grid[q[0]][q[1]]=-1});
        popped+=cl.length+fl.length;api.sfx("note",Math.min(7,2+Math.floor((cl.length+fl.length)/2)));api.buzz(fl.length?[20,30,20]:15);
        fx.push({k:"num",x:Math.max(40,Math.min(W-40,cx(cell[0],cell[1]))),y:cy(cell[0]),n:"+"+(cl.length+fl.length),t:0});
        // Новые выстрелы — только из оставшихся цветов.
        var pr=present();if(pr.length){if(pr.indexOf(cur)<0)cur=pr[Math.floor(rnd()*pr.length)];if(pr.indexOf(nxt)<0)nxt=pr[Math.floor(rnd()*pr.length)]}}
      else{api.sfx("tap");fx.push({k:"bump",x:cx(cell[0],cell[1]),y:cy(cell[0]),t:0})}
      settle()}
    function lowest(){for(var y=grid.length-1;y>=0;y--)for(var x=0;x<grid[y].length;x++)if(grid[y][x]>=0)return y;return -1}
    function settle(){busy=false;hud();save();
      if(!count()){done=true;root.classList.add("win");api.sfx("win");
        window.jcEv&&jcEv("bubbles_end",{level:api.level,shots_left:shots,popped:popped});
        var part=shots/d.shots;api.arm(part>=0.3?3:part>=0.12?2:1);later(function(){api.win(part>=0.3?3:part>=0.12?2:1)},700);return}
      if(lowest()>=ROWS){later(function(){api.lose(T("bb_low"),{revive:clearBottom,reviveLabel:"🫧 "+T("bb_clear")})},400);return}
      if(shots<=0){later(function(){api.lose(T("bb_out"),{revive:function(){shots+=5;hud();save()},reviveLabel:T("bb_more")})},400)}}
    function clearBottom(){var lo=lowest();for(var y=Math.max(0,lo-2);y<=lo;y++)for(var x=0;x<grid[y].length;x++)if(grid[y][x]>=0){fx.push({k:"pop",x:cx(y,x),y:cy(y),c:grid[y][x],t:0});grid[y][x]=-1}
      floating().forEach(function(q){grid[q[0]][q[1]]=-1});shots=Math.max(shots,5);hud();save();loop()}
    function swap(){if(busy||done)return;var t=cur;cur=nxt;nxt=t;swapped++;api.sfx("tap");hud();render()}
    // Подсказка: перебирает направления и показывает выстрел, после которого упадёт больше всего шариков.
    function hint(){if(busy||done)return false;var best=null,bv=-1;
      for(var i=0;i<=120;i++){var a=0.17+(Math.PI-0.34)*i/120,p=trace(a),cell=landCell(p);if(!cell)continue;
        grid[cell[0]][cell[1]]=cur;var cl=cluster(cell[0],cell[1],true),v=0;
        if(cl.length>=3){cl.forEach(function(q){grid[q[0]][q[1]]=-1});v=cl.length+floating().length*1.5;cl.forEach(function(q){grid[q[0]][q[1]]=cur})}
        else v=nbrs(cell[0],cell[1]).filter(function(q){return grid[q[0]][q[1]]===cur}).length*0.3;
        grid[cell[0]][cell[1]]=-1;if(v>bv+0.01){bv=v;best=a}}
      if(best==null)return false;hintAim=best;render();later(function(){hintAim=null;render()},2600)}

    // ───── Рисование ─────
    function dots(ang,col){var p=trace(ang,900);p.pts.forEach(function(q,i){if(i%2)return;ctx.globalAlpha=Math.max(0.15,1-i*0.025);ctx.fillStyle=col;ctx.beginPath();ctx.arc(q[0],q[1],3.4,0,7);ctx.fill()});ctx.globalAlpha=1;
      var cell=landCell(p);if(cell){ctx.save();ctx.setLineDash([5,4]);ctx.lineWidth=3;ctx.strokeStyle=col;ctx.beginPath();ctx.arc(cx(cell[0],cell[1]),cy(cell[0]),R-2,0,7);ctx.stroke();ctx.restore()}}
    function render(){ctx.clearRect(0,0,W,H);
      var bg=ctx.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#1B1560");bg.addColorStop(1,"#2B2390");ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);
      ctx.fillStyle="#FFC533";ctx.fillRect(0,0,W,8);
      // Линия опасности — ряд, ниже которого шарикам нельзя.
      ctx.fillStyle="rgba(255,255,255,.08)";ctx.fillRect(0,cy(ROWS)-R,W,2);
      ctx.fillStyle="#150F4D";ctx.fillRect(0,H-82,W,82);ctx.fillStyle="#4B3BB8";ctx.fillRect(0,H-82,W,2);
      for(var y=0;y<grid.length;y++)for(var x=0;x<grid[y].length;x++){var c=grid[y][x];if(c>=0)blob(cx(y,x),cy(y),c)}
      if(aim!=null&&!busy)dots(aim,"#FFFFFF");
      if(hintAim!=null&&!busy)dots(hintAim,"#FFC533");
      // Пусковое гнездо и текущий шарик.
      ctx.beginPath();ctx.arc(W/2,SH_Y,34,0,7);ctx.fillStyle="#4B3BB8";ctx.fill();ctx.lineWidth=5;ctx.strokeStyle="#7C5CE6";ctx.stroke();
      // Стрелка на гнезде смотрит туда, куда полетит шарик.
      var av=aim!=null?aim:hintAim!=null?hintAim:Math.PI/2;ctx.save();ctx.translate(W/2,SH_Y);ctx.rotate(Math.PI/2-av);ctx.fillStyle="#FFC533";ctx.beginPath();ctx.moveTo(0,-52);ctx.lineTo(11,-37);ctx.lineTo(-11,-37);ctx.closePath();ctx.fill();ctx.restore();
      if(!ball)blob(W/2,SH_Y,cur,1.25);
      if(ball){var q=ball.pts[Math.min(ball.i,ball.pts.length-1)];blob(q[0],q[1],ball.c)}
      fx.forEach(function(f){if(f.k==="pop"){var k=Math.min(1,f.t/.3);blob(f.x,f.y,f.c,1+f.t*2.2,Math.max(0,1-f.t*5));
          // Брызги: лучи и капли цвета шарика
          ctx.lineCap="round";ctx.lineWidth=3.4*(1-k)+.4;for(var a=0;a<9;a++){var an=a*.698+f.x,r1=R*(.7+k*.9),r2=R*(1+k*1.5);ctx.globalAlpha=1-k;ctx.strokeStyle=a%2?CA[f.c]:"#EAF4FF";ctx.beginPath();ctx.moveTo(f.x+Math.cos(an)*r1,f.y+Math.sin(an)*r1);ctx.lineTo(f.x+Math.cos(an)*r2,f.y+Math.sin(an)*r2);ctx.stroke()}ctx.globalAlpha=1}
        else if(f.k==="num"){var z=f.t/.8;ctx.globalAlpha=Math.max(0,1-z*z);ctx.font="900 30px Manrope,system-ui,sans-serif";ctx.textAlign="center";ctx.lineJoin="round";ctx.lineWidth=7;ctx.strokeStyle="#1B1560";ctx.strokeText(f.n,f.x,f.y-z*30);ctx.fillStyle="#fff";ctx.fillText(f.n,f.x,f.y-z*30);ctx.globalAlpha=1}
        else if(f.k==="fall")blob(f.x,f.y,f.c,1,Math.max(0,1-f.t*1.4));
        else if(f.k==="bump"){ctx.globalAlpha=Math.max(0,0.6-f.t*3);ctx.strokeStyle="#fff";ctx.lineWidth=3;ctx.beginPath();ctx.arc(f.x,f.y,R+f.t*40,0,7);ctx.stroke();ctx.globalAlpha=1}})}
    var last=0;
    function loop(){if(raf)return;last=performance.now();raf=requestAnimationFrame(tick)}
    function tick(now){raf=0;if(dead)return;var dt=Math.min(0.05,(now-last)/1000);last=now;
      if(ball){ball.i+=Math.max(1,Math.round(dt*1000/14));if(ball.i>=ball.pts.length-1){var p=ball.pts[ball.pts.length-1],c=ball.c;ball=null;land({x:p[0],y:p[1]},c)}}
      fx.forEach(function(f){f.t+=dt;if(f.k==="fall"){f.vy+=1400*dt;f.y+=f.vy*dt;f.x+=f.vx*dt}});
      fx=fx.filter(function(f){return f.k==="fall"?f.y<H+40&&f.t<1:f.t<(f.k==="num"?0.8:0.3)});
      render();if(ball||fx.length)raf=requestAnimationFrame(tick)}
    function hud(){cntEl.textContent=shots;root.querySelector(".jbb-cnt").classList.toggle("low",shots<=3);
      var g=nxCv.getContext("2d");g.clearRect(0,0,64,64);g.drawImage(spr[nxt],2,2,60,60);
      api.status(T("bb_goal"))}

    // ───── Управление ─────
    function toLocal(e){var rc=cv.getBoundingClientRect(),s=rc.width/W;return [(e.clientX-rc.left)/s,(e.clientY-rc.top)/s]}
    function angTo(p){return clampAng(Math.atan2(SH_Y-p[1],p[0]-W/2))}
    var down=false;
    cv.addEventListener("pointerdown",function(e){if(busy||done)return;var p=toLocal(e);if(p[1]>SH_Y-20&&Math.abs(p[0]-W/2)<40){swap();return}
      down=true;aim=angTo(p);try{cv.setPointerCapture(e.pointerId)}catch(x){}hideHand();render()});
    cv.addEventListener("pointermove",function(e){if(!down)return;aim=angTo(toLocal(e));render()});
    cv.addEventListener("pointerup",function(e){if(!down)return;down=false;var p=toLocal(e);if(p[1]>H-70){aim=null;render();return}var a=angTo(p);aim=null;shoot(a)});
    cv.addEventListener("pointercancel",function(){down=false;aim=null;render()});
    nxBtn.addEventListener("click",swap);
    // Обучение: рука ведёт прицел к нужному месту.
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo){hand=document.createElement("div");hand.className="jbb-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';
      root.querySelector(".jbb-in").appendChild(hand);aim=Math.PI*0.62}
    api.controls([{label:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/></svg>',id:"swap",onClick:swap},api.hintBtn(),{label:IC.restart,onClick:function(){api.restart()}}]);
    var sb=api.button("swap");sb&&sb.setAttribute("aria-label",T("bb_swap"));
    root.__bb={shoot:shoot,busy:function(){return busy},best:function(){hint();var a=hintAim;hintAim=null;return a},count:count};// для автотестов
    hud();render();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("bubbles"):T("bubbles_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done&&!busy},destroy:function(){dead=true;timers.forEach(clearTimeout);raf&&cancelAnimationFrame(raf);hideHand()}};
  }

  var css=document.createElement("style");css.textContent=[
".jbb{flex:none;width:max-content;display:flex;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}",
".jbb-fr{flex:none;padding:10px;border-radius:34px;background:#7C5CE6;box-shadow:0 12px 0 #120D47,0 28px 26px #0a072e88}",
".jbb-in{position:relative;border-radius:22px;overflow:hidden;box-shadow:inset 0 6px 0 #14163F;line-height:0}",
".jbb-c{display:block;touch-action:none;cursor:crosshair}",
".jbb-cnt{position:absolute;left:14px;bottom:16px;min-width:64px;padding:0 8px;box-sizing:border-box;height:52px;border-radius:26px;background:#FFC533;box-shadow:0 6px 0 #C9960F;color:#0E1016;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;font-family:Manrope,system-ui,sans-serif;pointer-events:none}",
".jbb-cnt b{font-size:20px;font-weight:800}.jbb-cnt span{font-size:12px;font-weight:700;margin-top:2px}.jbb-cnt.low{background:#FF4D6A;box-shadow:0 6px 0 #B3263F;color:#fff}",
".jbb-nx{position:absolute;right:12px;bottom:20px;display:flex;align-items:center;gap:6px;height:44px;padding:0 6px 0 14px;border:0;border-radius:22px;background:#4B3BB8;color:#fff;font:800 13px Manrope,system-ui,sans-serif;cursor:pointer;line-height:1}",
".jbb-nx canvas{width:32px;height:32px}",
".jbb.win .jbb-fr{animation:jbbWin .6s ease-out}@keyframes jbbWin{50%{transform:translateY(-10px)}}",
".jbb-hand{position:absolute;left:58%;top:48%;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;animation:jbbAim 1.8s ease-in-out infinite}",
"@keyframes jbbAim{0%{transform:translate(0,40px)}50%{transform:translate(-30px,-10px)}100%{transform:translate(0,40px)}}",
"@media (prefers-reduced-motion:reduce){.jbb-hand,.jbb.win .jbb-fr{animation:none!important}}"
  ].join("");document.head.appendChild(css);

  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.bubbles='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="buB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5B3FD0"/><stop offset="1" stop-color="#1A1458"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#buB)"/><circle cx="0" cy="0" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="71" cy="137" r="12" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="142" cy="274" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="213" cy="411" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="284" cy="548" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="355" cy="685" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="36" cy="822" r="12" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="107" cy="115" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="178" cy="252" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="249" cy="389" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="320" cy="526" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="1" cy="663" r="12" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="72" cy="800" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="143" cy="93" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="214" cy="230" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="285" cy="367" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="356" cy="504" r="12" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="37" cy="641" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="108" cy="778" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="179" cy="71" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="250" cy="208" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="321" cy="345" r="12" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="2" cy="482" r="18" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="73" cy="619" r="24" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="144" cy="756" r="30" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/><circle cx="215" cy="49" r="6" fill="none" stroke="#fff" stroke-width="2" opacity=".18"/></svg>'}catch(e){}

  var Game={id:"bubbles",accent:"#6c5bc9",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.bubbles=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="bubbles"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcBubbles={gen:gen};
})();
