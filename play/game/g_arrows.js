/* Joychest: «Стрелки». Отдельный файл: грузится только при входе в игру (g=arrows).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Поле заполнено изогнутыми стрелками. Нажал — стрелка уползает по своему носу, если путь до края свободен.
   Под стрелками спрятана цветная картинка: каждая ушедшая стрелка открывает её кусочек.
   Генератор кладёт стрелки от последней к первой, поэтому решение есть всегда; порядок не важен — убранная
   стрелка никому не мешает, и тупика не бывает. С 6-го уровня — три ошибки, до него ошибаться можно сколько угодно. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{arrows_t:"Arrow Out",arrows_tag:"Send every arrow away and reveal the picture",arrows_help:"Tap an arrow: it slides out if nothing is in front of its tip. Clear them all to reveal the picture.",arrows_left:"Arrows left: {0}",arrows_out:"Too many bumps",arrows_more:"+2 lives",arrows_tip:"Tap an arrow with a clear way ahead"},
    ru:{arrows_t:"Стрелки",arrows_tag:"Выпусти все стрелки и открой картинку",arrows_help:"Нажми на стрелку: она уползёт, если перед её носом свободно. Убери все стрелки, и откроется картинка.",arrows_left:"Осталось стрелок: {0}",arrows_out:"Слишком много столкновений",arrows_more:"+2 жизни",arrows_tip:"Нажми стрелку, у которой путь свободен"},
    uz:{arrows_t:"O‘qlar",arrows_tag:"Barcha o‘qlarni chiqar va rasmni och",arrows_help:"O‘qqa bosing: uchi oldi bo‘sh bo‘lsa, u chiqib ketadi. Hammasini chiqaring — rasm ochiladi.",arrows_left:"Qolgan o‘qlar: {0}",arrows_out:"To‘qnashuvlar ko‘p",arrows_more:"+2 jon",arrows_tip:"Yo‘li bo‘sh o‘qqa bosing"},
    es:{arrows_t:"Flechas fuera",arrows_tag:"Saca todas las flechas y descubre el dibujo",arrows_help:"Toca una flecha: sale si no hay nada delante de su punta. Sácalas todas y aparecerá el dibujo.",arrows_left:"Flechas: {0}",arrows_out:"Demasiados choques",arrows_more:"+2 vidas",arrows_tip:"Toca una flecha con el camino libre"},
    pt:{arrows_t:"Setas fora",arrows_tag:"Solte todas as setas e revele o desenho",arrows_help:"Toque numa seta: ela sai se nada estiver à frente da ponta. Tire todas e o desenho aparece.",arrows_left:"Setas: {0}",arrows_out:"Batidas demais",arrows_more:"+2 vidas",arrows_tip:"Toque numa seta com o caminho livre"},
    tr:{arrows_t:"Oklar Dışarı",arrows_tag:"Tüm okları çıkar, resmi ortaya çıkar",arrows_help:"Bir oka dokun: ucunun önü boşsa çıkıp gider. Hepsini çıkar, resim görünsün.",arrows_left:"Kalan ok: {0}",arrows_out:"Çok fazla çarpışma",arrows_more:"+2 can",arrows_tip:"Önü açık bir oka dokun"},
    de:{arrows_t:"Pfeile raus",arrows_tag:"Schick alle Pfeile fort und enthülle das Bild",arrows_help:"Tippe einen Pfeil an: Er gleitet hinaus, wenn vor seiner Spitze frei ist. Sind alle weg, erscheint das Bild.",arrows_left:"Pfeile übrig: {0}",arrows_out:"Zu viele Zusammenstöße",arrows_more:"+2 Leben",arrows_tip:"Tippe einen Pfeil mit freiem Weg an"},
    fr:{arrows_t:"Flèches dehors",arrows_tag:"Fais sortir les flèches et révèle l’image",arrows_help:"Touchez une flèche : elle sort si rien n’est devant sa pointe. Sortez-les toutes pour révéler l’image.",arrows_left:"Flèches : {0}",arrows_out:"Trop de chocs",arrows_more:"+2 vies",arrows_tip:"Touchez une flèche dont la voie est libre"},
    id:{arrows_t:"Panah Keluar",arrows_tag:"Keluarkan semua panah dan buka gambarnya",arrows_help:"Ketuk panah: ia meluncur keluar jika depan ujungnya kosong. Habiskan semua dan gambarnya terbuka.",arrows_left:"Sisa panah: {0}",arrows_out:"Terlalu banyak tabrakan",arrows_more:"+2 nyawa",arrows_tip:"Ketuk panah yang jalannya kosong"},
    it:{arrows_t:"Frecce via",arrows_tag:"Fai uscire le frecce e scopri il disegno",arrows_help:"Tocca una freccia: esce se davanti alla punta è libero. Falle uscire tutte e appare il disegno.",arrows_left:"Frecce: {0}",arrows_out:"Troppi urti",arrows_more:"+2 vite",arrows_tip:"Tocca una freccia con la via libera"},
    nl:{arrows_t:"Pijlen weg",arrows_tag:"Laat alle pijlen vertrekken en onthul het plaatje",arrows_help:"Tik op een pijl: hij glijdt weg als er niets voor de punt ligt. Zijn ze allemaal weg, dan zie je het plaatje.",arrows_left:"Pijlen over: {0}",arrows_out:"Te veel botsingen",arrows_more:"+2 levens",arrows_tip:"Tik op een pijl met vrije baan"},
    pl:{arrows_t:"Strzałki",arrows_tag:"Wypuść wszystkie strzałki i odkryj obrazek",arrows_help:"Dotknij strzałki: wysunie się, jeśli przed grotem jest wolne. Usuń wszystkie, a pojawi się obrazek.",arrows_left:"Zostało strzałek: {0}",arrows_out:"Za dużo zderzeń",arrows_more:"+2 życia",arrows_tip:"Dotknij strzałki z wolną drogą"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#2B2560" stroke="#fff" stroke-width="3"/>'+
    '<g fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 49V31h12V18" stroke="#FFC94D"/><path d="M28 47h19V33" stroke="#6FD3FF"/></g>'+
    '<path d="M28 9l8 11H20z" fill="#FFC94D"/><path d="M47 23l8 11H39z" fill="#6FD3FF"/></svg>';

  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

  // ───────── Картинки ─────────
  // Рисунок — функция от точки (-1…1): цвет или null, если точка вне силуэта. Поэтому он годится для поля любого размера.
  function el(x,y,cx,cy,rx,ry){var a=(x-cx)/rx,b=(y-cy)/ry;return a*a+b*b<=1}
  function bx(x,y,x1,y1,x2,y2){return x>=x1&&x<=x2&&y>=y1&&y<=y2}
  function tri(x,y,cx,top,bot,half){return y>=top&&y<=bot&&Math.abs(x-cx)<=half*(y-top)/(bot-top)}
  var PICS=[
    {n:"heart",f:function(x,y){var X=x*1.18,Y=-y*1.15+.12,q=X*X+Y*Y-1.05*.72;return q*q*q-X*X*Y*Y*Y*1.1<=0?(el(x,y,-.38,-.42,.2,.17)?"#FFB3C4":"#FF4D6D"):null}},
    {n:"sun",f:function(x,y){var r=Math.hypot(x,y),a=Math.atan2(y,x);return r<=.6?(el(x,y,-.22,-.12,.09,.12)||el(x,y,.22,-.12,.09,.12)?"#7A3E00":"#FFD23F"):r<=.78+.22*Math.cos(a*8)?"#FF9F1C":null}},
    {n:"fish",f:function(x,y){if(el(x,y,-.42,-.12,.1,.1))return "#46508C";if(el(x,y,-.15,0,.82,.55))return Math.floor((x+2)*4)%2&&x>-.15?"#FFF1D6":"#FF8A3D";return x>.5&&Math.abs(y)<=(x-.42)*1.05?"#F26419":null}},
    {n:"house",f:function(x,y){if(tri(x,y,0,-1,-.12,1))return "#E5484D";if(bx(x,y,-.16,.35,.16,1))return "#7A4720";if(bx(x,y,-.6,.05,-.28,.4)||bx(x,y,.28,.05,.6,.4))return "#8FD8FF";return bx(x,y,-.78,-.12,.78,1)?"#FFE0A8":null}},
    {n:"mushroom",f:function(x,y){if(y<=.12&&el(x,y,0,.12,1,1.02))return el(x,y,-.45,-.3,.2,.2)||el(x,y,.32,-.52,.19,.19)||el(x,y,.55,-.06,.15,.13)||el(x,y,-.02,-.12,.14,.14)?"#FFFFFF":"#E5383B";return bx(x,y,-.38,.12,.38,1)?"#FFE9C9":null}},
    {n:"tree",f:function(x,y){if(tri(x,y,0,-1,-.3,.55)||tri(x,y,0,-.6,.25,.78)||tri(x,y,0,-.15,.72,1))return el(x,y,-.25,-.35,.09,.08)||el(x,y,.3,.05,.09,.08)||el(x,y,-.35,.4,.09,.08)||el(x,y,.05,.5,.09,.08)?"#FFD23F":"#2FA866";return bx(x,y,-.17,.72,.17,1)?"#7A4720":null}},
    {n:"cat",f:function(x,y){if(el(x,y,-.33,.02,.12,.16)||el(x,y,.33,.02,.12,.16))return "#46508C";if(el(x,y,0,.34,.13,.09))return "#FF6B8B";if(el(x,y,0,.16,.9,.8))return Math.abs(x)<.12&&y<-.3?"#D97B29":"#F9A03F";return tri(x,y,-.58,-1,-.2,.36)||tri(x,y,.58,-1,-.2,.36)?"#D97B29":null}},
    {n:"boat",f:function(x,y){if(y>=.42&&y<=1&&Math.abs(x)<=1-(y-.42)*.62)return y<.58?"#FFFFFF":"#D7263D";if(bx(x,y,-.06,-1,.06,.42))return "#7A4720";if(x>.06&&y<=.3&&y>=-.95&&x<=.06+(y+.95)*.68)return "#6FD3FF";return x<-.06&&y<=.3&&y>=-.7&&-x<=.06+(y+.7)*.7?"#FFF3C4":null}},
    {n:"star",f:function(x,y){var a=Math.atan2(x,-y),r=Math.hypot(x,y*1.02),k=Math.PI*2/5,t=Math.abs(((a%k)+k*1.5)%k-k/2);var R=.47/Math.cos(t-Math.PI/5>0?0:0);R=1/(Math.cos(t)*1+Math.sin(t)*2.06);return r<=R*1.02?(r<.38?"#FFE680":"#FFC21A"):null}},
    {n:"flower",f:function(x,y){var Y=y+.28;if(Math.hypot(x,Y)<=.24)return "#FFD23F";for(var i=0;i<6;i++){var a=i*Math.PI/3;if(el(x,Y,Math.cos(a)*.44,Math.sin(a)*.44,.28,.28))return i%2?"#FF7AB6":"#FF9CCB"}if(bx(x,y,-.08,.3,.08,1))return "#2FA866";return el(x,y,.36,.72,.32,.15)||el(x,y,-.36,.84,.32,.15)?"#46C37B":null}},
    {n:"rocket",f:function(x,y){if(el(x,y,0,-.32,.17,.17))return "#6FD3FF";if(y>=-1&&y<=.55&&Math.abs(x)<=.42*Math.sqrt(Math.max(0,Math.min(1,(y+1)/.62))))return y<-.62?"#E5484D":"#F4F1FF";if(y>=.08&&y<=.72&&Math.abs(x)<=.42+(y-.08)*.75)return "#E5484D";return y>.55&&y<=1&&Math.abs(x)<=.3*(1.05-y)/.45?"#FF9F1C":null}},
    {n:"chest",f:function(x,y){if(bx(x,y,-.17,-.08,.17,.3))return Math.abs(x)<.06&&y>.04?"#5B3411":"#FFC533";if(el(x,y,-.45,.42,.13,.16)||el(x,y,.45,.42,.13,.16))return Math.hypot(Math.abs(x)-.45,y-.45)<.07?"#46508C":"#FFFFFF";if(bx(x,y,-1,-.08,1,.08))return "#1D49C4";if(bx(x,y,-.95,.08,.95,.9))return "#2F66F0";return y<-.08&&y>=-.85&&Math.abs(x)<=.95-(y<-.6?(-.6-y)*.9:0)?"#FF8A1F":null}},
    {n:"moon",f:function(x,y){if(el(x,y,-.02,0,.98,.98)&&!el(x,y,.48,-.16,.78,.8))return el(x,y,-.6,.1,.12,.12)||el(x,y,-.38,.6,.1,.1)?"#E8C55A":"#FFE37A";return el(x,y,.52,-.2,.17,.17)?"#FFFFFF":null}},
    {n:"cup",f:function(x,y){if(bx(x,y,-.78,-.15,.5,.8)&&!(y>.6&&(x<-.6||x>.34)))return Math.abs(y-.25)<.13?"#FFFFFF":"#E5484D";if(el(x,y,.55,.22,.42,.38)&&!el(x,y,.55,.22,.2,.18)&&x>.4)return "#E5484D";if(bx(x,y,-.95,.8,.7,1))return "#F4C27A";return y<-.15&&y>=-1&&(Math.abs(x+.42-.1*Math.sin(y*8))<.1||Math.abs(x-.02-.1*Math.sin(y*8))<.1)?"#D8D3F5":null}},
    {n:"whale",f:function(x,y){if(el(x,y,-.52,.18,.08,.09))return "#46508C";if(el(x,y,-.2,.3,.8,.62)){return y>.52?"#DDF3FF":"#3E8EF7"}if(x>.4&&y<.35&&y>-.62&&Math.abs(x-.72)<=.12+Math.max(0,-.1-y)*.45)return "#2B6FD6";return y<-.32&&y>=-1&&(Math.abs(x+.2)<.08||(y<-.68&&Math.abs(Math.abs(x+.2)-.24)<.13))?"#8FD8FF":null}},
    {n:"key",f:function(x,y){var r=Math.hypot(x,y+.52);if(r<=.48)return r<.2?null:r<.36?"#FFC21A":"#FFDC66";if(bx(x,y,-.13,-.06,.13,1))return "#FFC21A";return bx(x,y,.13,.42,.46,.6)||bx(x,y,.13,.78,.56,1)?"#F2A900":null}}
  ];

  // ───────── Генератор ─────────
  var DX=[1,0,-1,0],DY=[0,1,0,-1]; // вправо, вниз, влево, вверх
  // Размер поля, самая длинная стрелка и насколько поле должно быть «запутанным» (доля свободных стрелок).
  function plan(l){
    if(l<=2)return {w:8,h:8,max:6,deep:.2};if(l<=4)return {w:9,h:8,max:6,deep:.45};if(l<=7)return {w:8,h:9,max:5,deep:.6};
    if(l<=12)return {w:9,h:10,max:5,deep:.75};if(l<=20)return {w:10,h:12,max:6,deep:.85};if(l<=35)return {w:11,h:13,max:6,deep:.95};
    if(l<=60)return {w:12,h:14,max:7,deep:1};return {w:13,h:15,max:7,deep:1}}
  function mask(p,w,h){var c=[];for(var y=0;y<h;y++)for(var x=0;x<w;x++){
    var u=((x+.5)/w*2-1)*1.02,v=((y+.5)/h*2-1)*1.02,k=Math.min(w/h,1); // картинка не вытягивается сильнее, чем поле
    c.push(p.f(u,v*(k<.8?1:1)))}return c}
  // Луч от носа до края: первая занятая клетка (id) или -1.
  function ray(own,w,h,c,dir,self){var x=c%w,y=(c/w)|0,n=0;for(;;){x+=DX[dir];y+=DY[dir];if(x<0||y<0||x>=w||y>=h)return {id:-1,n:n};var o=own[y*w+x];if(o>=0&&o!==self)return {id:o,n:n};if(o===self)return {id:self,n:n};n++}}
  // Стрелка — клетки от хвоста к носу и направление носа.
  function solvable(A,w,h){var own=new Int16Array(w*h).fill(-1);A.forEach(function(a,i){a.c.forEach(function(c){own[c]=i})});
    var left=A.map(function(_,i){return i}),waves=[];
    while(left.length){var go=left.filter(function(i){var a=A[i];return ray(own,w,h,a.c[a.c.length-1],a.d,i).id<0});if(!go.length)return null;
      waves.push(go.length);go.forEach(function(i){A[i].c.forEach(function(c){own[c]=-1})});left=left.filter(function(i){return go.indexOf(i)<0})}
    return waves}
  // Кладём от последней к первой: у новой стрелки луч не должен задевать уже лежащие (они уйдут позже) и саму себя,
  // а вот пустые клетки на её пути потом займут другие — так и появляются зависимости. deep — как часто мы этого ищем.
  function build(col,w,h,max,deep,r){
    var N=w*h,own=new Int16Array(N).fill(-1),ban=new Int16Array(N).fill(-1),A=[],open=[],i,d,q; // ban: старший номер стрелки, чей луч идёт через клетку
    for(i=0;i<N;i++)if(col[i])open.push(i);var total=open.length,fails=0;
    function ok(c){return col[c]&&own[c]<0}
    function nb(c,d){var x=c%w+DX[d],y=((c/w)|0)+DY[d];return x<0||y<0||x>=w||y>=h?-1:y*w+x}
    function rnd(n){return Math.floor(r()*n)}
    function deg(c){for(var k=0,d=0;d<4;d++){var q=nb(c,d);if(q>=0&&ok(q))k++}return k}
    // Сколько ещё не занятых клеток картинки на пути: столько мест, где стрелку смогут перекрыть. -1 — путь занят.
    function look(c,d,path){var n=0;for(;;){c=nb(c,d);if(c<0)return n;if(own[c]>=0||path.indexOf(c)>=0)return -1;if(col[c])n++}}
    while(fails<160&&open.length){
      var best=null,bs=-1e9;
      for(var t=0;t<9;t++){var c=open[rnd(open.length)],path=[c],want=2+rnd(max-1),dir=-1;
        while(path.length<want){var opt=[];for(d=0;d<4;d++){q=nb(path[path.length-1],d);if(q>=0&&ok(q)&&path.indexOf(q)<0){opt.push(d);if(d===dir)opt.push(d)}}
          if(!opt.length)break;dir=opt[rnd(opt.length)];path.push(nb(path[path.length-1],dir))}
        if(path.length<2)continue;
        for(var side=0;side<2;side++){var p=side?path.slice().reverse():path,a=p[p.length-2],b=p[p.length-1],dd=b-a===1?0:b-a===w?1:b-a===-1?2:3,n=look(b,dd,p);if(n<0)continue;
          // хвост в углу и закоулке ценнее: меньше останется одиночных клеток
          var sc=deep*Math.min(n,5)*1.5-Math.min(deg(p[0]),3)*1.1+p.length*.35+r()*1.5;if(sc>bs){bs=sc;best={c:p.slice(),d:dd}}}}
      if(!best){fails++;continue}
      var id=A.length;A.push(best);best.c.forEach(function(z){own[z]=id});open=open.filter(function(z){return own[z]<0});
      for(c=nb(best.c[best.c.length-1],best.d);c>=0;c=nb(c,best.d))ban[c]=id}
    // Одиночные клетки прирастают к хвосту соседа. Порядок «от новой к старой» остаётся верным, если луч более новых через клетку не идёт.
    for(var ps=0;ps<5&&open.length;ps++)open=open.filter(function(i){for(var d=0;d<4;d++){var q=nb(i,d);if(q<0||own[q]<0)continue;var o=own[q],a=A[o];if(a.c[0]===q&&a.c.length<max+3&&ban[i]<o){a.c.unshift(i);own[i]=o;return false}}return true});
    return {A:A,bare:open.length/total}}
  var HEART=["0110110","1211111","1111111","0111110","0011100","0001000"];
  // Пустые края поля отрезаем: фигура занимает всю рамку, клетки крупнее.
  function crop(p,col){var x1=p.w,x2=0,y1=p.h,y2=0,out=[];col.forEach(function(c,i){if(!c)return;var x=i%p.w,y=(i/p.w)|0;x1=Math.min(x1,x);x2=Math.max(x2,x);y1=Math.min(y1,y);y2=Math.max(y2,y)});
    for(var y=y1;y<=y2;y++)for(var x=x1;x<=x2;x++)out.push(col[y*p.w+x]);p.w=x2-x1+1;p.h=y2-y1+1;return out}
  function picAt(l,seed){return seed!=null?Math.floor(mulberry(seed*31+7)()*PICS.length):(l-1)%PICS.length}
  function gen(l,seed){
    var p=plan(seed!=null&&!window.jcMode&&l>8?16:l),pi=picAt(l,seed),P=PICS[pi];
    var first=l===1&&seed==null;if(first)p={w:7,h:6,max:6,deep:.2}; // первый уровень: сердце из нескольких стрелок
    if(typeof isHard==="function"&&isHard(l)&&seed==null){p.w++;p.h++}
    else if(l>8&&l%4===1&&seed==null){p.deep*=.55} // передышка: уровень попроще после трудных
    var r=mulberry((seed!=null?seed*2654435761:l*48271+29)>>>0),col=first?HEART.join("").split("").map(function(c){return c==="1"?"#FF4D6D":c==="2"?"#FFB3C4":null}):mask(P,p.w,p.h),best=null,bs=-1e9;
    col=crop(p,col);
    for(var t=0;t<12;t++){var g=build(col,p.w,p.h,p.max,p.deep,r),wv=solvable(g.A,p.w,p.h);if(!wv||g.A.length<3)continue;
      // труднее то поле, где мало свободных стрелок в начале и длинная цепочка зависимостей
      var hard=wv.length/Math.sqrt(g.A.length)-wv[0]/g.A.length*2,sc=-g.bare*22+(l<=2&&seed==null?-Math.abs(g.A.length-6-l)*.5:hard*p.deep);if(sc>bs){bs=sc;best=g}}
    // стрелкам одного цвета рядом не лежать
    var own=new Int16Array(p.w*p.h).fill(-1);best.A.forEach(function(a,i){a.c.forEach(function(c){own[c]=i})});
    best.A.forEach(function(a,i){var ban={};a.c.forEach(function(c){for(var d=0;d<4;d++){var x=c%p.w+DX[d],y=((c/p.w)|0)+DY[d];if(x<0||y<0||x>=p.w||y>=p.h)continue;var o=own[y*p.w+x];if(o>=0&&o<i)ban[best.A[o].k]=1}});
      var ks=[0,1,2,3,4,5].map(function(v){return [r(),v]}).sort(function(a,b){return a[0]-b[0]}).map(function(v){return v[1]});a.k=ks.filter(function(k){return !ban[k]})[0];if(a.k==null)a.k=ks[0]});
    return {w:p.w,h:p.h,col:col,A:best.A,pic:P.n,demo:l===1&&seed==null}}

  // ───────── Виды ─────────
  // Вид рисует поле, плитку картинки и стрелку; правила и движение у всех одни. Свечение — широкими
  // полупрозрачными линиями, без shadowBlur: он дорог на слабых телефонах.
  function mix(a,b,k){var p=parseInt(a.slice(1),16),q=parseInt(b.slice(1),16),o=0;for(var i=16;i>=0;i-=8){var x=(p>>i)&255,y=(q>>i)&255;o|=Math.round(x+(y-x)*k)<<i}return "#"+(o+0x1000000).toString(16).slice(1)}
  function dk(c,k){return mix(c,"#000000",k)}function lt(c,k){return mix(c,"#FFFFFF",k)}
  function box(g,x,y,w,h,r){r=Math.min(r,w/2,h/2);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
  function dot(g,x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()}
  // Линия со скруглёнными углами; end — точка, где кончается тело.
  function line(g,p,ex,ey,r){g.beginPath();g.moveTo(p[0][0],p[0][1]);for(var i=1;i<p.length-1;i++){var a=p[i-1],b=p[i],c=i===p.length-2?[ex,ey]:p[i+1],q=Math.min(r,(Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]))/2,(Math.abs(c[0]-b[0])+Math.abs(c[1]-b[1]))/2);g.arcTo(b[0],b[1],c[0],c[1],q)}g.lineTo(ex,ey)}
  function along(p,step){var o=[],rest=0;for(var i=p.length-1;i>0;i--){var a=p[i],b=p[i-1],L=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]),t=rest;for(;t<=L+.01;t+=step)o.push([a[0]+(b[0]-a[0])*(L?t/L:0),a[1]+(b[1]-a[1])*(L?t/L:0)]);rest=t-L}return o} // от носа к хвосту
  function head(g,o,f,w,b){g.beginPath();g.moveTo(o.x+o.dx*f,o.y+o.dy*f);g.lineTo(o.x-o.dx*b-o.dy*w,o.y-o.dy*b+o.dx*w);g.lineTo(o.x-o.dx*b+o.dy*w,o.y-o.dy*b-o.dx*w);g.closePath()}
  function sky(id,stops,body){return '<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1">'+stops.map(function(c,i){return '<stop offset="'+(i/(stops.length-1)).toFixed(2)+'" stop-color="'+c+'"/>'}).join("")+'</linearGradient></defs><rect width="390" height="844" fill="url(#'+id+')"/>'+body+"</svg>"}
  function many(n,seed,f){var r=mulberry(seed),o="";for(var i=0;i<n;i++)o+=f(r()*390,r()*844,r(),i);return o}
  function tray(g,W,H,cs,side,face,rim){g.fillStyle="rgba(0,0,0,.22)";box(g,-2,12,W+4,H+4,cs*.55);g.fill();g.fillStyle=side;box(g,-3,-3,W+6,H+13,cs*.6);g.fill();g.fillStyle=rim;box(g,-3,-3,W+6,H+6,cs*.6);g.fill();g.fillStyle=face;box(g,3,3,W-6,H-6,cs*.48);g.fill()}

  var SKINS={
    // 1. Неон: светящиеся трубки на ночной стене, картинка — световое табло.
    neon:{ink:["#FFC83D","#28E0FF","#FF4FA3","#5CFF9D","#A67BFF","#FF7A45"],spark:"glow",
      bg:function(){return sky("arN",["#0B0722","#1B0D45","#3A1160"],many(46,5,function(x,y,k){return '<circle cx="'+x.toFixed(0)+'" cy="'+(y*.55).toFixed(0)+'" r="'+(.7+k*1.2).toFixed(1)+'" fill="#fff" opacity="'+(.25+k*.6).toFixed(2)+'"/>'})+
        '<circle cx="195" cy="690" r="150" fill="#FF4FA3" opacity=".22"/><circle cx="195" cy="690" r="105" fill="#FF7A45" opacity=".4"/><path d="M0 700h26v-70h34v40h26v-96h40v120h20v-60h42v34h28v-84h36v110h24v-52h38v30h30v-66h46v238H0z" fill="#0D0628"/><g fill="#28E0FF" opacity=".75"><path d="M36 646h5v5h-5zM48 660h5v5h-5zM98 592h6v6h-6zM110 612h6v6h-6zM98 632h6v6h-6zM226 604h6v6h-6zM238 624h6v6h-6zM352 664h6v6h-6z"/></g><path d="M0 760h390M0 784h390M0 816h390M195 744L20 844M195 744L120 844M195 744l75 100M195 744l175 100" stroke="#FF4FA3" stroke-width="1.6" opacity=".55" fill="none"/>')},
      board:function(g,W,H,cs){for(var i=3;i>0;i--){g.strokeStyle="rgba(166,123,255,"+(.09*(4-i))+")";g.lineWidth=i*7;box(g,0,0,W,H,cs*.5);g.stroke()}g.fillStyle="#0C0726";box(g,0,0,W,H,cs*.5);g.fill();g.strokeStyle="#CDB8FF";g.lineWidth=2.4;box(g,1,1,W-2,H-2,cs*.48);g.stroke()},
      hole:function(g,x,y,cs){g.strokeStyle="#2C2060";g.lineWidth=1.4;box(g,x+cs*.12,y+cs*.12,cs*.76,cs*.76,cs*.16);g.stroke()},
      tile:function(g,x,y,cs,c,k){var i=cs*(.07-.05*k);g.fillStyle=mix(c,"#0C0726",.35);box(g,x+i,y+i,cs-2*i,cs-2*i,cs*.2);g.fill();g.fillStyle=lt(c,.12+.4*k);box(g,x+cs*.17,y+cs*.17,cs*.66,cs*.66,cs*.14);g.fill();g.fillStyle="rgba(255,255,255,.55)";box(g,x+cs*.27,y+cs*.24,cs*.46,cs*.1,cs*.05);g.fill()},
      arrow:function(g,o){var cs=o.cs,c=o.hit?"#FF3344":o.c,ex=o.x-o.dx*cs*.06,ey=o.y-o.dy*cs*.06,L=[[.78,.1],[.56,.16],[.38,.3]],b=o.hot?1.7:1;g.lineCap="round";g.lineJoin="round";g.globalCompositeOperation="lighter";
        L.forEach(function(q){g.globalAlpha=Math.min(1,q[1]*b);g.strokeStyle=c;g.lineWidth=cs*q[0];line(g,o.p,ex,ey,cs*.34);g.stroke()});g.globalCompositeOperation="source-over";g.globalAlpha=1;
        function tube(col,w){g.strokeStyle=col;g.lineWidth=cs*w;line(g,o.p,ex,ey,cs*.34);g.stroke();g.beginPath();g.moveTo(ex-o.dx*cs*.1-o.dy*cs*.3,ey-o.dy*cs*.1+o.dx*cs*.3);g.lineTo(o.x+o.dx*cs*.3,o.y+o.dy*cs*.3);g.lineTo(ex-o.dx*cs*.1+o.dy*cs*.3,ey-o.dy*cs*.1-o.dx*cs*.3);g.stroke()}
        line(g,o.p,ex,ey,cs*.34);tube(c,.22);g.beginPath();tube(lt(c,.75),.085)}},

    // 2. Сад: стрелки — живые гусеницы, картинка — клумба.
    garden:{ink:["#FFC21A","#38B6FF","#FF6F91","#8BE04E","#B07BFF","#FF8F3A"],spark:"leaf",alive:1,
      bg:function(){return sky("arG",["#8FE1FF","#D7F6FF","#BDEB8B"],'<circle cx="318" cy="118" r="42" fill="#FFE066"/><circle cx="318" cy="118" r="60" fill="#FFE066" opacity=".3"/><g fill="#fff" opacity=".95"><path d="M40 190a22 22 0 0 1 40-12 18 18 0 0 1 30 12zM214 226a18 18 0 0 1 33-10 15 15 0 0 1 25 10z"/></g><path d="M0 610q90-60 190-24t200-20v278H0z" fill="#8CD35B"/><path d="M0 700q120-46 220-12t170-18v174H0z" fill="#5DB743"/>'+many(16,9,function(x,y,k,i){var Y=714+y*.14,c=["#FF6F91","#fff","#FFD23F","#B07BFF"][i%4];return '<g transform="translate('+x.toFixed(0)+' '+Y.toFixed(0)+') scale('+(.7+k*.7).toFixed(2)+')"><path d="M0 0v16" stroke="#2F7D32" stroke-width="3"/><g fill="'+c+'"><circle cx="-5" cy="-2" r="4.6"/><circle cx="5" cy="-2" r="4.6"/><circle cy="-7" r="4.6"/><circle cy="4" r="4.6"/></g><circle r="3.6" cy="-1" fill="#FF9F1C"/></g>'}))},
      board:function(g,W,H,cs){tray(g,W,H,cs,"#7A4522","#6B4226","#C98A4B");g.fillStyle="#7D5032";for(var y=cs*.7;y<H-cs*.4;y+=cs*.98)for(var x=cs*.55+((y/cs|0)%2)*cs*.5;x<W-cs*.3;x+=cs*1.1)dot(g,x,y,cs*.035,"#855839")},
      hole:function(g,x,y,cs){g.fillStyle="#54321C";box(g,x+cs*.06,y+cs*.06,cs*.88,cs*.88,cs*.28);g.fill();g.fillStyle="#5F3A22";box(g,x+cs*.06,y+cs*.13,cs*.88,cs*.81,cs*.28);g.fill()},
      tile:function(g,x,y,cs,c,k){var X=x+cs/2,Y=y+cs/2-cs*.12*k,R=cs*(.235+.03*k);g.fillStyle="#3F9B3A";box(g,x+cs*.05,y+cs*.05,cs*.9,cs*.9,cs*.26);g.fill();g.fillStyle="#58B94C";box(g,x+cs*.05,y+cs*.05,cs*.9,cs*.8,cs*.26);g.fill();
        for(var i=0;i<5;i++){var a=i*1.2566-1.57+k;dot(g,X+Math.cos(a)*cs*.23,Y+Math.sin(a)*cs*.23+cs*.03,R,dk(c,.18))}for(i=0;i<5;i++){a=i*1.2566-1.57+k;dot(g,X+Math.cos(a)*cs*.23,Y+Math.sin(a)*cs*.23,R,c)}dot(g,X,Y,cs*.13,lt(c,.62))},
      arrow:function(g,o){var cs=o.cs,c=o.hit?"#FF4040":o.c,B=along(o.p,cs*.36),n=B.length,t=o.t,mv=o.mv;
        if(o.hot)B.forEach(function(q){dot(g,q[0],q[1],cs*.46,"rgba(255,255,255,.85)")});
        B.forEach(function(q){dot(g,q[0]+cs*.02,q[1]+cs*.1,cs*.29,"rgba(40,18,4,.35)")});
        for(var i=n-1;i>0;i--){var q=B[i],w=mv?Math.sin(t*26-i*1.3)*cs*.05:Math.sin(t*2.4-i*.8)*cs*.012,r=cs*(i===n-1?.2:.285),b=B[i-1],vx=b[0]-q[0],vy=b[1]-q[1],l=Math.hypot(vx,vy)||1;vx/=l;vy/=l;var X=q[0]-vy*w,Y=q[1]+vx*w;
          dot(g,X-vy*cs*.24,Y+vx*cs*.24,cs*.07,dk(c,.45));dot(g,X+vy*cs*.24,Y-vx*cs*.24,cs*.07,dk(c,.45));dot(g,X,Y,r,dk(c,.3));dot(g,X,Y-cs*.025,r*.92,i%2?c:lt(c,.42));dot(g,X-cs*.07,Y-cs*.12,cs*.055,"rgba(255,255,255,.65)")}
        var hx=o.x+o.dx*cs*.08,hy=o.y+o.dy*cs*.08,px=-o.dy,py=o.dx;g.lineCap="round";g.strokeStyle=dk(c,.5);g.lineWidth=cs*.055;[-1,1].forEach(function(s){var ax=hx+o.dx*cs*.42+px*s*cs*.22,ay=hy+o.dy*cs*.42+py*s*cs*.22;g.beginPath();g.moveTo(hx+px*s*cs*.1,hy+py*s*cs*.1);g.lineTo(ax,ay);g.stroke();dot(g,ax,ay,cs*.07,"#FFE27A")});
        dot(g,hx,hy,cs*.375,dk(c,.32));dot(g,hx,hy-cs*.03,cs*.345,c);dot(g,hx-cs*.11,hy-cs*.19,cs*.07,"rgba(255,255,255,.6)");
        var bl=!mv&&(t*.33+o.i*.37)%1>.965;[-1,1].forEach(function(s){var x=hx+px*s*cs*.145+o.dx*cs*.08,y=hy+py*s*cs*.145+o.dy*cs*.08;if(bl){g.strokeStyle="#2A1608";g.lineWidth=cs*.045;g.beginPath();g.moveTo(x-cs*.08,y);g.lineTo(x+cs*.08,y);g.stroke();return}dot(g,x,y,cs*.125,"#fff");dot(g,x+o.dx*cs*.045,y+o.dy*cs*.045,cs*.068,"#2A1608");dot(g,x+o.dx*cs*.03-cs*.02,y+o.dy*cs*.03-cs*.025,cs*.022,"#fff")})}},

    // 3. Леденцы: глянцевые трубочки и кубики желе на белом подносе.
    candy:{ink:["#FFB300","#12B5E8","#FF3D71","#35C94A","#9B51F5","#FF7220"],spark:"sugar",
      bg:function(){return sky("arC",["#FFB4D9","#FF8CC3","#FFD3A1"],many(24,14,function(x,y,k,i){var c=["#fff","#FFE27A","#8DE8FF","#B8F7A8","#D7B8FF"][i%5];return '<rect x="'+x.toFixed(0)+'" y="'+y.toFixed(0)+'" width="16" height="6" rx="3" fill="'+c+'" opacity=".75" transform="rotate('+(k*180|0)+' '+x.toFixed(0)+' '+y.toFixed(0)+')"/>'})+'<path d="M0 0h390v44q-14 34-32 34t-26-26q-10-14-22 0-6 60-28 60t-26-62q-12-16-26 0-6 34-26 34t-26-32q-12-16-24 0-6 74-30 74T98 50q-12-14-24 0-6 40-28 40T14 52Q8 40 0 44z" fill="#fff" opacity=".9"/><path d="M0 768q60-40 120 0t130 0 140 0v76H0z" fill="#fff" opacity=".85"/>')},
      board:function(g,W,H,cs){tray(g,W,H,cs,"#E0A3C2","#FFE9F3","#FFFFFF")},
      hole:function(g,x,y,cs){g.fillStyle="#EFC2D8";box(g,x+cs*.05,y+cs*.05,cs*.9,cs*.9,cs*.26);g.fill();g.fillStyle="#F9D6E6";box(g,x+cs*.05,y+cs*.12,cs*.9,cs*.83,cs*.26);g.fill()},
      tile:function(g,x,y,cs,c,k){if(c==="#FFFFFF")c="#FFF3FA";var u=cs*.14*k;g.fillStyle=dk(c,.26);box(g,x+cs*.04,y+cs*.1,cs*.92,cs*.88,cs*.24);g.fill();g.fillStyle=c;box(g,x+cs*.04,y+cs*.02-u,cs*.92,cs*.84,cs*.24);g.fill();g.fillStyle=lt(c,.28);box(g,x+cs*.16,y+cs*.14-u,cs*.68,cs*.58,cs*.18);g.fill();g.fillStyle="rgba(255,255,255,.85)";box(g,x+cs*.18,y+cs*.1-u,cs*.36,cs*.13,cs*.07);g.fill();dot(g,x+cs*.66,y+cs*.165-u,cs*.055,"rgba(255,255,255,.85)")},
      arrow:function(g,o){var cs=o.cs,c=o.hit?"#E01030":o.c,ex=o.x-o.dx*cs*.08,ey=o.y-o.dy*cs*.08;g.lineCap="round";g.lineJoin="round";
        function lay(col,w,oy,hw,hf){g.save();g.translate(0,oy);g.strokeStyle=col;g.lineWidth=w;line(g,o.p,ex,ey,cs*.36);g.stroke();g.fillStyle=col;g.lineWidth=cs*.16;head(g,o,cs*hf,cs*hw,cs*.1);g.fill();g.stroke();g.restore()}
        if(o.hot)lay("#FFFFFF",cs*.72,0,.44,.42);
        lay("rgba(150,40,90,.28)",cs*.46,cs*.14,.32,.32);lay(dk(c,.3),cs*.46,cs*.06,.32,.32);lay(c,cs*.46,-cs*.02,.32,.32);
        // полоски леденца
        g.save();line(g,o.p,ex,ey,cs*.36);g.strokeStyle="rgba(255,255,255,.62)";g.lineCap="butt";g.lineWidth=cs*.42;g.setLineDash([cs*.13,cs*.27]);g.translate(0,-cs*.02);g.stroke();g.restore();
        g.save();g.translate(-cs*.07,-cs*.12);g.strokeStyle="rgba(255,255,255,.8)";g.lineWidth=cs*.075;line(g,o.p,ex,ey,cs*.36);g.stroke();g.restore();
        g.fillStyle=c;g.strokeStyle=c;g.lineWidth=cs*.14;g.save();g.translate(0,-cs*.02);head(g,o,cs*.31,cs*.31,cs*.09);g.fill();g.stroke();g.restore();dot(g,o.x-cs*.05,o.y-cs*.1,cs*.075,"rgba(255,255,255,.85)")}},

    // 4. Космос: ракеты с хвостом из звёздной пыли, картинка — планета из огоньков.
    space:{ink:["#FFC93C","#3DD6FF","#FF5C8A","#6BF08E","#B48BFF","#FF8A3D"],spark:"fire",alive:1,
      bg:function(){return sky("arK",["#050B2E","#10205E","#3B2A8C"],many(70,3,function(x,y,k){return '<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(.6+k*1.6).toFixed(1)+'" fill="#fff" opacity="'+(.3+k*.6).toFixed(2)+'"/>'})+'<circle cx="330" cy="150" r="46" fill="#FF8A5C"/><path d="M296 128q34 14 78 4M288 158q40 16 84 6" stroke="#E0663F" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="330" cy="152" rx="78" ry="15" fill="none" stroke="#FFD9A0" stroke-width="6" transform="rotate(-16 330 152)"/><circle cx="60" cy="800" r="150" fill="#5B8DEF"/><circle cx="60" cy="800" r="150" fill="#fff" opacity=".12"/><circle cx="20" cy="720" r="18" fill="#3E6BD0"/><circle cx="110" cy="706" r="12" fill="#3E6BD0"/><circle cx="150" cy="776" r="22" fill="#3E6BD0"/>')},
      board:function(g,W,H,cs){tray(g,W,H,cs,"#5C6A9E","#0B1440","#C9D4F5");[[0,0],[1,0],[0,1],[1,1]].forEach(function(q){dot(g,q[0]?W-cs*.2:cs*.2,q[1]?H-cs*.2:cs*.2,cs*.055,"#7C8BC4")})},
      hole:function(g,x,y,cs){g.fillStyle="#16225C";box(g,x+cs*.05,y+cs*.05,cs*.9,cs*.9,cs*.18);g.fill();dot(g,x+cs*.5,y+cs*.5,cs*.045,"#33439A")},
      tile:function(g,x,y,cs,c,k){g.fillStyle=dk(c,.42);box(g,x+cs*.03,y+cs*.06,cs*.94,cs*.92,cs*.2);g.fill();var q=g.createLinearGradient(x,y,x+cs,y+cs);q.addColorStop(0,lt(c,.45+.3*k));q.addColorStop(.55,c);q.addColorStop(1,dk(c,.15));g.fillStyle=q;box(g,x+cs*.03,y+cs*.02-cs*.1*k,cs*.94,cs*.88,cs*.2);g.fill();g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.moveTo(x+cs*.14,y+cs*.42-cs*.1*k);g.lineTo(x+cs*.46,y+cs*.1-cs*.1*k);g.lineTo(x+cs*.64,y+cs*.1-cs*.1*k);g.lineTo(x+cs*.14,y+cs*.6-cs*.1*k);g.closePath();g.fill()},
      arrow:function(g,o){var cs=o.cs,c=o.hit?"#FF3344":o.c,ex=o.x-o.dx*cs*.2,ey=o.y-o.dy*cs*.2,B=along(o.p,cs*.2),n=B.length;g.lineCap="round";g.lineJoin="round";
        if(o.hot){g.strokeStyle="rgba(255,255,255,.9)";g.lineWidth=cs*.62;line(g,o.p,o.x+o.dx*cs*.2,o.y+o.dy*cs*.2,cs*.34);g.stroke()}
        g.strokeStyle=mix(c,"#0B1440",.45);g.lineWidth=cs*.4;line(g,o.p,ex,ey,cs*.36);g.stroke();
        for(var i=n-1;i>1;i--){var k=1-i/(n+2);dot(g,B[i][0],B[i][1],cs*(.07+.11*k),mix(c,"#FFFFFF",k*.5));}
        for(i=2;i<n;i+=3){var f=(o.t*(o.mv?9:1.6)+i*.37)%1;dot(g,B[i][0],B[i][1],cs*.05*(1.2-f),"#fff")}
        g.save();g.translate(o.x,o.y);g.rotate(Math.atan2(o.dy,o.dx));var z=cs*.5,fl=(o.mv?1.5:.75)+Math.sin(o.t*30+o.i)*.16;
        g.fillStyle="#FF8A1F";g.beginPath();g.moveTo(-z*.55,-z*.3);g.quadraticCurveTo(-z*.6-z*.75*fl,0,-z*.55,z*.3);g.fill();g.fillStyle="#FFE66B";g.beginPath();g.moveTo(-z*.55,-z*.17);g.quadraticCurveTo(-z*.58-z*.42*fl,0,-z*.55,z*.17);g.fill();
        g.fillStyle=dk(c,.22);g.beginPath();g.moveTo(-z*.05,-z*.36);g.lineTo(-z*.72,-z*.86);g.lineTo(-z*.6,-z*.2);g.lineTo(-z*.6,z*.2);g.lineTo(-z*.72,z*.86);g.lineTo(-z*.05,z*.36);g.closePath();g.fill();
        g.fillStyle="#F4F6FF";g.beginPath();g.moveTo(z*.98,0);g.bezierCurveTo(z*.6,-z*.58,-z*.2,-z*.56,-z*.62,-z*.34);g.lineTo(-z*.62,z*.34);g.bezierCurveTo(-z*.2,z*.56,z*.6,z*.58,z*.98,0);g.fill();
        g.fillStyle=c;g.beginPath();g.moveTo(z*.98,0);g.quadraticCurveTo(z*.74,-z*.36,z*.42,-z*.43);g.lineTo(z*.42,z*.43);g.quadraticCurveTo(z*.74,z*.36,z*.98,0);g.fill();dot(g,z*.04,0,z*.235,dk(c,.35));dot(g,z*.04,0,z*.165,"#8DE8FF");dot(g,z*.0,-z*.05,z*.055,"#fff");g.restore()}},

    // 5. Оригами: сложенные ленты и бумажные самолётики на столе, картинка — мозаика из бумаги.
    paper:{ink:["#F6B52C","#2FA8D8","#EF5777","#57B65A","#8E6BD6","#F07C3A"],spark:"scrap",
      bg:function(){return sky("arP",["#1F7A78","#17605F","#114B4B"],'<g stroke="#ffffff" stroke-opacity=".13" fill="none">'+Array.apply(0,Array(20)).map(function(_,i){return '<path d="M'+(i*39-10)+' 0V844"/>'}).join("").slice(0,900)+Array.apply(0,Array(22)).map(function(_,i){return '<path d="M0 '+(i*39+12)+'H390"/>'}).join("")+'</g><path d="M300 96l66 26-40 8-8 24-10-26z" fill="#fff"/><path d="M308 128l58-6-40 8-8 24z" fill="#CFE3EE"/><path d="M20 748l54-34 34 54-54 34z" fill="#EF5777"/><path d="M20 748l54-34-20 88z" fill="#D43F61"/><path d="M300 742l62 14-14 62-62-14z" fill="#F6B52C"/><path d="M300 742l62 14-76 48z" fill="#FFD166"/>')},
      board:function(g,W,H,cs){g.fillStyle="rgba(0,0,0,.28)";box(g,4,10,W,H,cs*.2);g.fill();g.fillStyle="#D9CDB4";box(g,-2,2,W+4,H+4,cs*.2);g.fill();g.fillStyle="#FFF8E8";box(g,-2,-3,W+4,H+4,cs*.2);g.fill()},
      hole:function(g,x,y,cs){g.fillStyle="#EDE2C8";g.fillRect(x+cs*.03,y+cs*.03,cs*.94,cs*.94);g.strokeStyle="#D8CAA8";g.lineWidth=1;g.setLineDash([cs*.1,cs*.08]);g.strokeRect(x+cs*.05,y+cs*.05,cs*.9,cs*.9);g.setLineDash([])},
      tile:function(g,x,y,cs,c,k){if(c==="#FFFFFF")c="#F2F6FB";var u=cs*.13*k,a=x+cs*.02,b=y+cs*.02-u,z=cs*.96;g.fillStyle="rgba(70,50,20,.25)";g.fillRect(a+cs*.03,b+cs*.05+u,z,z);[[0,0,1,0,lt(c,.3)],[1,0,1,1,c],[1,1,0,1,dk(c,.16)],[0,1,0,0,dk(c,.05)]].forEach(function(q){g.fillStyle=q[4];g.beginPath();g.moveTo(a+q[0]*z,b+q[1]*z);g.lineTo(a+q[2]*z,b+q[3]*z);g.lineTo(a+z/2,b+z/2);g.closePath();g.fill()})},
      arrow:function(g,o){var cs=o.cs,c=o.hit?"#D81E3A":o.c,p=o.p,n=p.length,w=cs*.23,q=[];for(var i=0;i<n;i++)q.push(i===n-1?[o.x-o.dx*cs*.1,o.y-o.dy*cs*.1]:p[i]);
        function strip(col,ox,oy,ww){g.strokeStyle=col;g.lineWidth=ww*2;g.lineCap="butt";g.lineJoin="miter";g.beginPath();var a=q[0],b=q[1],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;g.moveTo(a[0]-(b[0]-a[0])/l*cs*.24+ox,a[1]-(b[1]-a[1])/l*cs*.24+oy);for(var i=1;i<n;i++)g.lineTo(q[i][0]+ox,q[i][1]+oy);g.stroke()}
        function plane(ox,oy,k,c1,c2,c3){g.save();g.translate(o.x+ox,o.y+oy);g.rotate(Math.atan2(o.dy,o.dx));g.scale(k,k);g.fillStyle=c1;g.beginPath();g.moveTo(cs*.5,0);g.lineTo(-cs*.34,-cs*.46);g.lineTo(-cs*.17,0);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(cs*.5,0);g.lineTo(-cs*.34,cs*.46);g.lineTo(-cs*.17,0);g.closePath();g.fill();if(c3){g.fillStyle=c3;g.beginPath();g.moveTo(cs*.5,0);g.lineTo(-cs*.28,-cs*.09);g.lineTo(-cs*.28,cs*.09);g.closePath();g.fill()}g.restore()}
        if(o.hot){strip("#FF2E63",0,0,w+cs*.07);plane(0,0,1.25,"#FF2E63","#FF2E63")}
        strip("rgba(70,50,20,.3)",cs*.05,cs*.09,w);plane(cs*.05,cs*.1,1,"rgba(70,50,20,.3)","rgba(70,50,20,.3)");strip(c,0,0,w);
        // сгибы ленты: светлая и тёмная половины угла
        for(i=1;i<n-1;i++){var a=q[i-1],b=q[i],d=q[i+1],ux=Math.sign(b[0]-a[0]),uy=Math.sign(b[1]-a[1]),vx=Math.sign(d[0]-b[0]),vy=Math.sign(d[1]-b[1]);if(ux===vx&&uy===vy||(!ux&&!uy)||(!vx&&!vy))continue;
          var A=[b[0]+(ux-vx)*w,b[1]+(uy-vy)*w],C=[b[0]+(vx-ux)*w,b[1]+(vy-uy)*w];g.fillStyle=dk(c,.24);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(C[0],C[1]);g.lineTo(b[0]+(-ux-vx)*w,b[1]+(-uy-vy)*w);g.closePath();g.fill();g.fillStyle=lt(c,.25);g.beginPath();g.moveTo(A[0],A[1]);g.lineTo(C[0],C[1]);g.lineTo(b[0]+(ux+vx)*w,b[1]+(uy+vy)*w);g.closePath();g.fill()}
        plane(0,0,1,lt(c,.42),c,dk(c,.3))}}
  };
  // ───────── Стиль: выбор игрока ─────────
  // Три стиля бесплатно, остальные за монеты или ролик. Первый вход спрашивает, дальше стиль меняют на паузе.
  // Выбор {s — стиль, t — когда выбран, own — куплено} лежит в хранилище игр и отдельно у приложения (GameSkins):
  // с другого телефона приходит последний выбор, а купленное складывается.
  var FREE=["garden","neon","candy"],PAID=["space","paper"],COST=300,DEF="garden";
  var PV={neon:["#0B0722","#3A1160"],garden:["#8FE1FF","#BDEB8B"],candy:["#FFB4D9","#FFD3A1"],space:["#050B2E","#3B2A8C"],paper:["#1F7A78","#114B4B"]};
  // [выберите стиль, где поменять, «Стиль», гусеницы, неон, леденцы, ракеты, оригами]
  var SX={
    en:["Choose your style","You can change it any time on pause","Style","Caterpillars","Neon","Candy","Rockets","Origami"],
    ru:["Выбери стиль","Поменять можно в любой момент на паузе","Стиль","Гусеницы","Неон","Леденцы","Ракеты","Оригами"],
    uz:["Uslubni tanlang","Istalgan payt pauzada almashtirish mumkin","Uslub","Qurtchalar","Neon","Konfetlar","Raketalar","Origami"],
    es:["Elige tu estilo","Puedes cambiarlo cuando quieras en la pausa","Estilo","Orugas","Neón","Caramelos","Cohetes","Origami"],
    pt:["Escolha seu estilo","Dá para trocar a qualquer hora na pausa","Estilo","Lagartas","Neon","Doces","Foguetes","Origami"],
    tr:["Tarzını seç","Duraklatınca istediğin zaman değiştirebilirsin","Tarz","Tırtıllar","Neon","Şekerler","Roketler","Origami"],
    de:["Wähle deinen Stil","In der Pause jederzeit änderbar","Stil","Raupen","Neon","Bonbons","Raketen","Origami"],
    fr:["Choisis ton style","Tu peux en changer à tout moment en pause","Style","Chenilles","Néon","Bonbons","Fusées","Origami"],
    id:["Pilih gayamu","Bisa diganti kapan saja saat jeda","Gaya","Ulat","Neon","Permen","Roket","Origami"],
    it:["Scegli il tuo stile","Puoi cambiarlo quando vuoi in pausa","Stile","Bruchi","Neon","Caramelle","Razzi","Origami"],
    nl:["Kies je stijl","Je kunt hem altijd wijzigen in de pauze","Stijl","Rupsen","Neon","Snoepjes","Raketten","Origami"],
    pl:["Wybierz styl","Możesz go zmienić w każdej chwili w pauzie","Styl","Gąsienice","Neon","Cukierki","Rakiety","Origami"],
    hi:["अपनी शैली चुनें","इसे कभी भी पॉज़ में बदल सकते हैं","शैली","इल्लियाँ","नियॉन","कैंडी","रॉकेट","ओरिगामी"],
    fil:["Piliin ang estilo mo","Mapapalitan mo ito anumang oras sa pause","Estilo","Mga uod","Neon","Kendi","Mga rocket","Origami"],
    vi:["Chọn phong cách","Có thể đổi bất cứ lúc nào khi tạm dừng","Phong cách","Sâu bướm","Neon","Kẹo","Tên lửa","Origami"]};
  var sl=(new URLSearchParams(location.search).get("lang")||document.documentElement.lang||navigator.language||"en").slice(0,3).replace(/-.*/,"").toLowerCase(),X=SX[sl]||SX.en;
  function nameOf(n){return X[3+["garden","neon","candy","space","paper"].indexOf(n)]}
  function sev(n,p){try{p.game="arrows";window.jcEv&&jcEv(n,p)}catch(e){}}
  function tidy(o){o=o&&typeof o==="object"?o:{};var own=PAID.filter(function(n){return Array.isArray(o.own)&&o.own.indexOf(n)>=0});return {s:FREE.indexOf(o.s)>=0||own.indexOf(o.s)>=0?o.s:null,t:+o.t||0,own:own}}
  function merge(a,b){var n=b.t>a.t&&b.s?b:a;return {s:n.s||a.s||b.s,t:n.t,own:PAID.filter(function(p){return a.own.indexOf(p)>=0||b.own.indexOf(p)>=0})}}
  var ENV=window.JoychestEnv||null,mine=tidy(store.get("skin_arrows",null)),theirs=tidy(ENV&&ENV.skins&&ENV.skins.arrows),SK=merge(mine,theirs),live=null,asked=false;
  function keepSk(){try{store.set("skin_arrows",SK)}catch(e){}try{window.JoychestBridge&&JoychestBridge.post({type:"skin",game:"arrows",s:SK.s,t:SK.t,own:SK.own})}catch(e){}}
  function cur(){return SKINS[window.__arSkin]?window.__arSkin:SK.s||DEF}
  function has(n){return FREE.indexOf(n)>=0||SK.own.indexOf(n)>=0}
  function apply(n){try{BG.arrows=SKINS[n].bg();setBg("arrows");bgAnim(false)}catch(e){}live&&live(n)}
  function pick(n){SK.s=n;SK.t=Math.max(Date.now(),SK.t+1);keepSk();apply(n)}
  if(SK.s&&(JSON.stringify(SK)!==JSON.stringify(mine)||JSON.stringify(SK)!==JSON.stringify(theirs)))setTimeout(keepSk,0);

  // Маленькое поле в выбранном стиле: рисуют те же функции, что и игру.
  function thumb(cv,n,w,h){var k=Math.min(window.devicePixelRatio||1,3),g=cv.getContext("2d"),sk=SKINS[n],cs=Math.min(w/4.95,h/3.95),p=cs*.35,W=cs*4+p*2,H=cs*3+p*2;
    cv.width=Math.round(w*k);cv.height=Math.round(h*k);g.setTransform(k,0,0,k,0,0);var q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,PV[n][0]);q.addColorStop(1,PV[n][1]);g.fillStyle=q;g.fillRect(0,0,w,h);
    g.translate((w-W)/2,(h-H)/2);sk.board(g,W,H,cs);
    for(var i=0;i<12;i++)sk.hole(g,p+i%4*cs,p+(i/4|0)*cs,cs);
    [[1,1,"#FF4D6D"],[2,1,"#FFD23F"],[1,2,"#6FD3FF"],[2,2,"#46C37B"]].forEach(function(t){sk.tile(g,p+t[0]*cs,p+t[1]*cs,cs,t[2],0)});
    [{c:[[0,2],[0,1],[0,0],[1,0],[2,0]],d:[1,0],k:0},{c:[[3,0],[3,1],[3,2]],d:[0,1],k:1}].forEach(function(a,i){var pts=a.c.map(function(c){return [p+(c[0]+.5)*cs,p+(c[1]+.5)*cs]}),e=pts[pts.length-1];
      g.save();sk.arrow(g,{p:pts,x:e[0],y:e[1],dx:a.d[0],dy:a.d[1],cs:cs,c:sk.ink[a.k],i:i,hit:false,hot:false,mv:false,t:.3});g.restore()})}

  function coin(px){return COIN.replace('class="coin"','class="coin" style="width:'+px+"px;height:"+px+'px;display:inline;vertical-align:-3px"')}
  // first — вопрос при первом входе: три бесплатных, выбор вступает в силу по кнопке. Иначе — меню стилей.
  function stylePanel(o){
    var list=o.first?FREE:FREE.concat(PAID),from=cur(),sel=from,t0=Date.now(),
      el=overlay("<h2>"+(o.first?X[0]:X[2])+'</h2><div class="jsk-g" role="radiogroup">'+list.map(function(n){
        return '<button class="jsk" role="radio" data-n="'+n+'"><canvas aria-hidden="true"></canvas><b>'+nameOf(n)+"</b><small></small></button>"}).join("")+"</div>"+(o.first?'<p class="jsk-p">'+X[1]+"</p>":""),
      [{label:o.first?"▶ "+T("play"):T("ok"),cls:"go",onClick:function(){
        if(o.first){pick(sel);sev("skin_pick",{skin:sel,first:true,changed:sel!==DEF,ms:Date.now()-t0})}
        else if(sel!==o.from)sev("skin_pick",{skin:sel,first:false,from:o.from});
        o.done&&o.done()}}]);
    if(!o.first&&!o.from)o.from=from;
    function marks(){el.querySelectorAll(".jsk").forEach(function(b){var n=b.dataset.n,on=n===sel;b.classList.toggle("on",on);b.setAttribute("aria-checked",on);b.lastChild.innerHTML=on?"✓":has(n)?"":coin(15)+" "+COST})}
    el.querySelectorAll(".jsk").forEach(function(b){thumb(b.firstChild,b.dataset.n,132,100);b.onclick=function(){var n=b.dataset.n;sfx("tap");
      if(!has(n)){el.remove();return buyPanel(n,o)}
      sel=n;marks();if(o.first)apply(n);else if(n!==cur())pick(n)}});
    marks();return el}
  function buyPanel(n,o){
    function back(){stylePanel(o)}
    function got(pay){SK.own=PAID.filter(function(p){return p===n||SK.own.indexOf(p)>=0});sev("skin_unlock",{skin:n,pay:pay,cost:pay==="coins"?COST:0});pick(n);back()}
    var bs=[{label:coin(20)+" "+COST,cls:"go",onClick:function(){if(meta.coins<COST){sfx("bad");toastG(T("coins_low"));return back()}addCoins(-COST);sfx("coin");got("coins")}}];
    if(!ENV||ENV.ads)bs.push({label:IC.film+" "+T("unlock_ad"),cls:"ad",onClick:function(){SDK.rewarded("skin").then(function(ok){if(ok)got("ad");else{toastG(T("ad_none"));back()}})}});
    bs.push({label:T("ok"),onClick:back});
    var el=overlay('<canvas class="jsk-big" aria-hidden="true"></canvas><h2>'+nameOf(n)+"</h2>",bs);thumb(el.querySelector("canvas"),n,240,170)}
  // Первый вход: ждём, пока закроются другие окна, и спрашиваем один раз.
  function askStyle(alive,done){asked=true;(function go(){if(!alive())return void(asked=false);if(document.querySelector(".overlay"))return void setTimeout(go,400);sev("skin_ask",{});stylePanel({first:true,done:done})})()}
  function needAsk(){return !asked&&!window.__arSkin&&(ENV&&ENV.askSkin||!SK.s&&(!ENV||(ENV.features||[]).indexOf("arrows_style")>=0))}
  // Кнопка «Стиль» на паузе и вместо общих тем на экране игры.
  // Оборачиваем окна при первом входе в уровень: к этому времени красивое окно паузы уже подключено и считает свои кнопки.
  var hooked=false,PAL='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.600 0 2-1.100 1.500-2.200-.7-1.500.2-2.800 1.800-2.800h2.200a3 3 0 0 0 3-3C20.500 7.500 16.700 3.500 12 3.500z"/><g fill="#fff" stroke="none"><circle cx="8" cy="11" r="1.400"/><circle cx="11.500" cy="7.700" r="1.400"/><circle cx="15.800" cy="9" r="1.400"/></g></svg>';
  function hookPause(){if(hooked)return;hooked=true;var rawOverlay=overlay;
    overlay=function(){var el=rawOverlay.apply(this,arguments);try{var p=el.querySelector(".panel"),h=p.querySelector("h2");
      if(h&&h.textContent===T("pause")&&document.querySelector(".jar")){var b=document.createElement("button"),nice=p.classList.contains("jcz");b.className="btn jsk-b"+(nice?" jcz-t jcz-home":"");
        if(nice)[["--c","#14b8a6"],["--d","#0f766e"],["--b","#14b8a624"],["--e","#14b8a655"]].forEach(function(v){b.style.setProperty(v[0],v[1])});
        function name(){var t=X[2]+": "+nameOf(cur());b.innerHTML=nice?"<i>"+PAL+"</i><span>"+t+"</span>":"🎨 "+t}name();b.onclick=function(){sfx("tap");stylePanel({done:name})};
        p.querySelector(".pbtns .go").insertAdjacentElement("afterend",b)}}catch(e){}return el}}
  var rawThemes=themePanel;
  themePanel=function(e){if(e&&e.id==="arrows")return stylePanel({done:function(){showTitle(e)}});return rawThemes.apply(this,arguments)};

  // ───────── Игра ─────────
  var LIVES=3;
  function create(st,api,d){
    hookPause();
    var w=d.w,h=d.h,A=d.A,N=A.length,calm=window.jcCalm&&jcCalm(),rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
    var sk=SKINS[cur()],bits=[],wakeUntil=performance.now()+6000,idleT=0;
    var gone={},hearts=api.level>5||api.daily?LIVES:0,lives=hearts,miss=0,taps=0,extra=false,done=false,dead=false,timers=[],startAt=Date.now(),row=0;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.g){sv.g.forEach(function(i){gone[i]=1});lives=hearts?sv.l:0;miss=sv.m||0;extra=!!sv.x}
    var own=new Int16Array(w*h).fill(-1);A.forEach(function(a,i){gone[i]||a.c.forEach(function(c){own[c]=i})});
    function save(){api.save({g:Object.keys(gone).map(Number),l:lives,m:miss,x:extra})}
    var maxW=Math.min(innerWidth,520)-20,maxH=Math.max(260,innerHeight-250),cs=Math.floor(Math.min(maxW/(w+.7),maxH/(h+.7),54)),pad=Math.round(cs*.35),W=cs*w+pad*2,H=cs*h+pad*2;
    // Холст шире поля: стрелка уползает за рамку, а не исчезает на её краю.
    var over=Math.round(cs*2.2),dpr=Math.min(window.devicePixelRatio||1,calm?1.5:2.5);
    st.innerHTML='<div class="jar" style="width:'+W+'px;height:'+H+'px"><canvas aria-hidden="true"></canvas><canvas aria-hidden="true"></canvas><div class="jar-hand"></div></div>';
    var root=st.firstChild,still=root.children[0],cv=root.children[1],g=cv.getContext("2d"),handEl=root.lastChild;
    cv.width=Math.round((W+over*2)*dpr);cv.height=Math.round((H+over*2)*dpr);cv.style.cssText="width:"+(W+over*2)+"px;height:"+(H+over*2)+"px;left:"+-over+"px;top:"+-over+"px";
    function cx(c){return pad+(c%w+.5)*cs}function cy(c){return pad+(((c/w)|0)+.5)*cs}
    var lit=new Float32Array(w*h),act={},hintI=-1,raf=0,last=0,flash={},winT=0; // act: стрелки в движении
    for(var i=0;i<w*h;i++)lit[i]=d.col[i]&&own[i]<0?1:0;

    // Путь стрелки вместе с продолжением за край: по нему она ползёт.
    function track(a){var pts=a.c.map(function(c){return [cx(c),cy(c)]}),hd=pts[pts.length-1];return pts.concat([[hd[0]+DX[a.d]*(w+h)*cs,hd[1]+DY[a.d]*(w+h)*cs]])}
    // Кусок пути от s до s+len (в клетках).
    function piece(pts,s,len){var out=[],pos=0,e=s+len;for(var i=0;i<pts.length-1;i++){var p=pts[i],q=pts[i+1],L=(Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1]))/cs,a=Math.max(s,pos),b=Math.min(e,pos+L);
      if(b>=a&&b>s-1e-6){var f=function(t){var k=(t-pos)/L;return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]};if(!out.length)out.push(f(a));out.push(f(b))}pos+=L;if(pos>=e)break}return out}
    function arrow(i,s,al){var a=A[i],pts=piece(track(a),s||0,a.c.length-1),n=pts.length;if(n<2)return;
      var hd=pts[n-1],pv=pts[n-2],dx=Math.sign(Math.round(hd[0]-pv[0])),dy=Math.sign(Math.round(hd[1]-pv[1]));if(!dx===!dy){dx=DX[a.d];dy=DY[a.d]}
      // совсем короткие куски на концах портят скругления
      pts=pts.filter(function(p,k){return !k||k===n-1||Math.hypot(p[0]-pts[k-1][0],p[1]-pts[k-1][1])>.5});
      g.save();g.globalAlpha=al==null?1:al;sk.arrow(g,{p:pts,x:hd[0],y:hd[1],dx:dx,dy:dy,cs:cs,c:sk.ink[a.k],i:i,hit:flash[i]>0,hot:i===hintI&&Math.sin(performance.now()/150)>-.45,mv:!!act[i],t:rm?0:performance.now()/1000});g.restore()}
    // Осколки: свой вид у каждого оформления, не больше 90 штук.
    function burst(x,y,c,n,v){if(rm)return;n=calm?Math.ceil(n/2):n;for(var i=0;i<n&&bits.length<90;i++){var a=Math.random()*6.283,q=v*(.35+Math.random()*.65)*cs;bits.push({x:x,y:y,vx:Math.cos(a)*q,vy:Math.sin(a)*q-(sk.spark==="glow"?0:cs*1.5),t:0,l:.35+Math.random()*.45,c:c,r:cs*(.06+Math.random()*.1),a:a})}}
    function bitsDraw(){bits.forEach(function(b){var k=1-b.t/b.l,r=b.r*(sk.spark==="scrap"||sk.spark==="leaf"?1:k);g.globalAlpha=Math.min(1,k*2);
      if(sk.spark==="scrap"||sk.spark==="leaf"){g.save();g.translate(b.x,b.y);g.rotate(b.a+b.t*7);g.fillStyle=b.c;if(sk.spark==="leaf"){g.beginPath();g.ellipse(0,0,r*1.7,r*.8,0,0,7);g.fill()}else g.fillRect(-r,-r*.7,r*2,r*1.4);g.restore()}
      else{if(sk.spark==="glow"||sk.spark==="fire"){g.globalAlpha*=.3;dot(g,b.x,b.y,r*2.4,b.c);g.globalAlpha=Math.min(1,k*2)}dot(g,b.x,b.y,r,sk.spark==="glow"?lt(b.c,.5):b.c)}g.globalAlpha=1})}
    // Поле и пустые клетки не меняются: они на своём нижнем холсте, он лишь чуть шире рамки (тень и свечение).
    // Оба холста закрашены целиком, пусть и невидимо: там, где холст ни разу не рисовали, видеокарта эмулятора Android
    // показывала мусор из своей памяти.
    var edge=16;still.width=Math.round((W+edge*2)*dpr);still.height=Math.round((H+edge*2)*dpr);
    still.style.cssText="width:"+(W+edge*2)+"px;height:"+(H+edge*2)+"px;left:"+-edge+"px;top:"+-edge+"px";
    function blank(c,x){x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,c.width,c.height);x.fillStyle="rgba(0,0,0,.005)";x.fillRect(0,0,c.width,c.height)}
    function paint(){var g0=g;g=still.getContext("2d");blank(still,g);g.setTransform(dpr,0,0,dpr,edge*dpr,edge*dpr);sk.board(g,W,H,cs);for(var c=0;c<w*h;c++)if(d.col[c])sk.hole(g,pad+(c%w)*cs,pad+((c/w)|0)*cs,cs);g=g0}
    function draw(){blank(cv,g);g.setTransform(dpr,0,0,dpr,over*dpr,over*dpr);
      var now=performance.now();
      for(var c=0;c<w*h;c++){var col=d.col[c],v=lit[c];if(!col||!v)continue;var x=pad+(c%w)*cs,y=pad+((c/w)|0)*cs,k=winT?Math.max(0,Math.sin(Math.min(1,Math.max(0,(now-winT)/520-((c%w)+((c/w)|0))/(w+h)*.9))*Math.PI)):0;
        // плитка выскакивает чуть больше своего размера и садится на место
        if(v<1){var e=1+2.2*Math.pow(v-1,3)+1.2*Math.pow(v-1,2);g.save();g.translate(x+cs/2,y+cs/2);g.scale(e,e);g.translate(-x-cs/2,-y-cs/2);sk.tile(g,x,y,cs,col,1-v);g.restore()}else sk.tile(g,x,y,cs,col,k)}
      A.forEach(function(_,i){if(!gone[i]&&!act[i])arrow(i)});
      Object.keys(act).forEach(function(i){var m=act[i];arrow(+i,m.s,m.al)});bitsDraw()}
    // Кадры идут, только пока что-то движется.
    function busy(){return hintI>=0||bits.length||Object.keys(act).length||Object.keys(flash).length||(winT&&performance.now()-winT<1300)||lit.some(function(v,c){return d.col[c]&&own[c]<0&&v<1})}
    function frame(t){raf=0;if(dead)return;var dt=Math.min(50,t-(last||t))/1000;last=t;
      Object.keys(act).forEach(function(i){var m=act[i];m.t+=dt;
        if(m.out){m.s=rm?m.end*(m.t/.12):7*m.t+60*m.t*m.t;m.al=rm?1-m.t/.12:Math.min(1,Math.max(0,(m.end-m.s)/2));if(m.s>=m.end||m.t>1.2)delete act[i];
          // клетки под хвостом открываются по мере того, как стрелка уползает
          A[i].c.forEach(function(c,k){if(m.s>k&&own[c]<0&&!lit[c]){lit[c]=.01;burst(cx(c),cy(c),d.col[c],3,2.4)}})}
        else{var q=m.t/.26;m.s=q>=1?0:m.far*Math.sin(Math.min(1,q)*Math.PI);if(q>=1)delete act[i]}});
      Object.keys(flash).forEach(function(i){flash[i]-=dt;if(flash[i]<=0)delete flash[i]});
      bits=bits.filter(function(b){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vx*=.96;b.vy+=(sk.spark==="glow"?0:cs*9)*dt;return b.t<b.l});
      for(var c=0;c<w*h;c++)if(lit[c]>0&&lit[c]<1)lit[c]=Math.min(1,lit[c]+dt*(rm?20:5));
      draw();if(busy())wake();else{last=0;idle()}}
    // Живые виды моргают и дышат ещё несколько секунд после касания, 12 кадров в секунду; потом замирают и не греют телефон.
    function idle(){if(!sk.alive||calm||rm||idleT||performance.now()>wakeUntil)return;idleT=setTimeout(function(){idleT=0;if(!dead&&!raf&&!document.hidden){draw();idle()}},83)}
    function wake(){if(!raf&&!dead)raf=requestAnimationFrame(frame)}
    function left(){return N-Object.keys(gone).length}
    function status(){var hs="";for(var i=0;i<Math.max(hearts,lives);i++)hs+='<i class="'+(i<lives?"":"off")+'">♥</i>';
      api.status(T("arrows_left","<b>"+left()+"</b>")+(hearts?' <span class="jar-l" aria-label="'+lives+'">'+hs+"</span>":""))}
    function tap(i){if(done||gone[i]||act[i]||dead)return;wakeUntil=performance.now()+6000;hideHand();api.play();taps++;if(hintI===i||hintI>=0)hintI=-1;
      var a=A[i],hd=a.c[a.c.length-1],hit=ray(own,w,h,hd,a.d,i);
      if(hit.id<0){row++;gone[i]=1;a.c.forEach(function(c){own[c]=-1});act[i]={out:1,t:0,s:0,end:a.c.length+hit.n+2.2};api.sfx("star",Math.min(row-1,5)%3);api.buzz(8);status();save();wake();if(!left())win();return}
      row=0;act[i]={t:0,s:0,far:hit.n+.3};if(hit.id!==i)flash[hit.id]=.45;flash[i]=.3;burst(cx(hd)+DX[a.d]*(hit.n+.5)*cs,cy(hd)+DY[a.d]*(hit.n+.5)*cs,"#FFD23F",9,4.5);api.sfx("err");api.buzz(30);miss++;api.mistake&&api.mistake();if(dead)return;
      if(hearts){lives--;root.classList.remove("shake");void root.offsetWidth;root.classList.add("shake")}status();save();wake();
      if(hearts&&lives<=0){done=true;fin("lose");later(function(){api.lose(T("arrows_out"),{near:left()<=Math.max(3,N*.2)?T("arrows_out"):null,revive:extra?null:function(){extra=true;done=false;lives=2;status();save()},reviveLabel:"♥ "+T("arrows_more")})},450)}}
    function fin(res){window.jcEv&&jcEv("arrows_end",{level:api.level,result:res,arrows:N,left:left(),miss:miss,taps:taps,pic:d.pic,skin:cur(),seconds:Math.round((Date.now()-startAt)/1000)})}
    function win(){done=true;fin("win");var s=miss===0?3:miss<=2?2:1;api.arm(s);later(function(){winT=performance.now();api.sfx("win");for(var c=0;c<w*h;c++)if(d.col[c]&&c%3===0)burst(cx(c),cy(c),d.col[c],2,5);wake()},rm?60:420);later(function(){api.win(s)},rm?500:1650)}
    // Касание: стрелка под пальцем, а если попали мимо — ближайшая в пределах клетки.
    function find(e){var r=root.getBoundingClientRect(),k=r.width/W||1,px=(e.clientX-r.left)/k-pad,py=(e.clientY-r.top)/k-pad,bi=-1,bd=1e9;
      for(var c=0;c<w*h;c++)if(own[c]>=0){var x=Math.max(Math.abs(px-(c%w+.5)*cs)-cs/2,0),y=Math.max(Math.abs(py-(((c/w)|0)+.5)*cs)-cs/2,0),q=Math.hypot(x,y);if(q<bd){bd=q;bi=own[c]}}
      return bd<=cs*.7?bi:-1}
    var down=-1;
    function pd(e){if(e.button)return;e.preventDefault();down=find(e)}
    function pu(e){var i=down;down=-1;if(i>=0&&find(e)===i)tap(i)}
    root.addEventListener("pointerdown",pd);root.addEventListener("pointerup",pu);
    function freeOne(){var best=-1,bn=-1;A.forEach(function(a,i){if(gone[i])return;if(ray(own,w,h,a.c[a.c.length-1],a.d,i).id>=0)return;
      // полезнее та, что держит больше других
      var n=0;A.forEach(function(b,j){if(j!==i&&!gone[j]&&ray(own,w,h,b.c[b.c.length-1],b.d,j).id===i)n++});if(n>bn){bn=n;best=i}});return best}
    function hint(){if(done)return false;var i=freeOne();if(i<0)return false;hintI=i;wake();later(function(){if(hintI===i){hintI=-1;draw()}},3200)}
    // Рука показывает на свободную стрелку: обучение первого уровня и «застрял на 10 секунд».
    var HAND='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';
    function hideHand(){handEl.innerHTML="";handEl.classList.remove("on")}
    function spot(i){var a=A[i],c=a.c[a.c.length-1];return [cx(c),cy(c)]}
    function showHand(){if(done)return;var i=freeOne();if(i<0)return;var p=spot(i);handEl.innerHTML=HAND;handEl.style.left=p[0]-14+"px";handEl.style.top=p[1]-2+"px";handEl.classList.add("on")}
    api.controls([api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    paint();status();draw();idle();
    function teach(){if(d.demo&&!Object.keys(gone).length)later(showHand,350);
      else if(api.guided)later(function(){api.toast(window.jcTip?jcTip("arrows"):T("arrows_tip"),3200)},500)}
    function wear(n){if(dead)return;sk=SKINS[n];bits=[];wakeUntil=performance.now()+6000;paint();draw();idle()}
    live=wear;if(needAsk())later(function(){askStyle(function(){return !dead},function(){if(!dead)teach()})},350);else teach();
    root.__ar={skin:wear,tap:tap,free:freeOne,left:left,A:A,own:own};
    return {fitEl:root,hint:hint,canHint:function(){return !done},
      nudge:function(cb){var i=freeOne();if(i<0)return;var r=root.getBoundingClientRect(),k=r.width/W||1,p=spot(i);cb&&cb([[r.left+p[0]*k,r.top+p[1]*k]])},
      destroy:function(){dead=true;if(live===wear)live=null;clearTimeout(idleT);raf&&cancelAnimationFrame(raf);timers.forEach(clearTimeout);root.removeEventListener("pointerdown",pd);root.removeEventListener("pointerup",pu)}}
  }

  var css=document.createElement("style");css.textContent=[
".jar{position:relative;touch-action:manipulation;user-select:none;-webkit-user-select:none;cursor:pointer}",
".jar canvas{position:absolute;pointer-events:none}",
".jar-l{display:inline-flex;gap:3px;margin-left:8px;vertical-align:-1px}.jar-l i{font-style:normal;color:#FF5470;font-size:1.15em;line-height:1;transition:opacity .2s,transform .2s}.jar-l i.off{opacity:.28;color:#fff;transform:scale(.8)}",
".jar.shake{animation:jarS .3s}@keyframes jarS{25%{transform:translateX(-6px)}50%{transform:translateX(5px)}75%{transform:translateX(-3px)}}",
".jar-hand{position:absolute;font-size:38px;line-height:1;pointer-events:none;z-index:6;filter:drop-shadow(0 3px 4px #0006);opacity:0}.jar-hand.on{opacity:1;animation:jarH .9s ease-in-out infinite}@keyframes jarH{50%{transform:translateY(9px) scale(.94)}}",
".jsk-g{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:12px 0 4px}.jsk{border:0;background:#f1f5f9;border-radius:18px;padding:7px 7px 6px;width:calc(33.333% - 7px);min-width:0;font:inherit;color:inherit;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px}",
".jsk canvas{width:100%;aspect-ratio:132/100;border-radius:12px;display:block}.jsk b{font-size:13px;line-height:1.15;font-weight:800;overflow-wrap:anywhere}.jsk small{font-size:13px;font-weight:800;color:var(--muted);min-height:18px;line-height:18px}.jsk.on{box-shadow:inset 0 0 0 3px var(--green)}.jsk.on small{color:var(--green)}",
"@media (max-width:360px){.jsk-g{gap:7px}.jsk{width:calc(33.333% - 5px);padding:5px 3px}.jsk b{font-size:11px;letter-spacing:-.2px}}",
".jsk-p{font-size:14px;color:var(--muted);margin:8px 0 0}.jsk-big{width:240px;max-width:100%;aspect-ratio:240/170;border-radius:18px;display:block;margin:0 auto 10px}",
"@media (prefers-reduced-motion:reduce){.jar.shake,.jar-hand.on{animation:none}}"
  ].join("");document.head.appendChild(css);

  try{if(typeof BG!=="undefined")BG.arrows=SKINS[cur()].bg()}catch(e){}

  var Game={id:"arrows",accent:"#6D4AC8",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.arrows=16;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="arrows"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcArrows={SKINS:SKINS,gen:gen,solvable:solvable,PICS:PICS};
})();
