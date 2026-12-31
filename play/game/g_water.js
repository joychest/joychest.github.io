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
    var p=plan(seed!=null&&!window.jcMode&&l>8?12:l),r=mulberry((seed!=null?seed:l*7919+3)>>>0);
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
    var tb=d.T.map(function(t){return t.slice()}),hidden={},hist=[],moves=0,sel=-1,done=false,dead=false,timers=[],startAt=Date.now(),extra=false,hintPair=null,flowMs=0;
    d.hid.forEach(function(k){hidden[k]=1});
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.T){tb=sv.T;hidden=sv.h||{};moves=sv.m||0;extra=!!sv.x}
    function save(){api.save({T:tb,h:hidden,m:moves,x:extra})}
    var n=tb.length,W=Math.min(Math.min(innerWidth,520)-24,400),root,row;
    // Колбы стоят на полке: до 5 — в один ряд, больше — в два ряда, у каждого своя полка.
    function layout(){var per=n<=5?n:Math.ceil(n/2),tw=Math.min(58,Math.floor((W-10*(per-1))/per)),lh=Math.round(Math.min(tw*0.8,46));
      st.innerHTML='<div class="jwa" style="width:'+W+'px;--tw:'+tw+'px;--lh:'+lh+'px"></div>';root=st.firstChild;
      for(var r=0;r<(n<=5?1:2);r++){var rw=document.createElement("div");rw.className="jwa-row";root.appendChild(rw);var sh=document.createElement("div");sh.className="jwa-shelf";root.appendChild(sh)}
      row=root;return {per:per,lh:lh}}
    var LY=layout();
    // Слой «скрыт», пока над ним есть другие слои; открывается, оказавшись сверху, и больше не прячется.
    function reveal(){tb.forEach(function(t,i){if(t.length&&hidden[i+":"+(t.length-1)])delete hidden[i+":"+(t.length-1)]})}
    function render(){reveal();
      if(root.querySelectorAll(".jwa-t").length!==tb.length){var hs=["",""];
        tb.forEach(function(t,i){hs[i<LY.per?0:1]+='<button class="jwa-t" data-i="'+i+'" style="height:'+(LY.lh*CAP+14)+'px"></button>'});
        var rows=root.querySelectorAll(".jwa-row");rows[0].innerHTML=hs[0];rows[1]&&(rows[1].innerHTML=hs[1]);sea.place()}
      root.querySelectorAll(".jwa-t").forEach(function(b,i){var t=tb[i];
        b.setAttribute("aria-label",(i+1)+": "+(t.length?t.map(function(c,k){return hidden[i+":"+k]?"?":GLY[c]}).reverse().join(" "):"—"));b.setAttribute("aria-pressed",i===sel)});
      sea.wake();
      api.status(T("water_moves","<b>"+moves+"</b>",Math.ceil(d.opt*1.2)))}
    // ── Рисунок: стекло и вода на холсте под кнопками-колбами ──
    // Поверхность всегда горизонтальна, даже когда колба наклонена: вода «стоит», а стекло поворачивается вокруг неё.
    // Состояние игры меняется сразу; переливание — только картинка: сколько слоёв ещё «в пути», знает pours.
    var sea=(function(){
      var cv=document.createElement("canvas"),g=cv.getContext("2d"),PX=44,PT=64,tubes=[],pours=[],drops=[],raf=0,last=0,cw=0,ch=0,dpr=1,busyTill=0,cost=0,gap=0,costN=0,still=false,winT=0;
      cv.className="jwa-sea";var calm=false;try{calm=matchMedia("(prefers-reduced-motion:reduce)").matches||document.body.classList.contains("rm")||/[?&]rm=1(&|$)/.test(location.search)}catch(x){}
      function tint(hex,k){var n=parseInt(hex.slice(1),16),f=function(v){return Math.round(k<0?v*(1+k):v+(255-v)*k)};return "rgb("+f(n>>16)+","+f(n>>8&255)+","+f(n&255)+")"}
      var HUE=COLORS.map(function(c){return {c:c,hi:tint(c,.34),top:tint(c,.5),lo:tint(c,-.26)}}),HID={c:"#6A6FA8",hi:"#8286bd",top:"#9a9ed0",lo:"#50548a"};
      // Слабый телефон (jcCalm в index.html): в покое вода стоит, холст грубее, без пузырьков и бликов.
      function light(){return !!(window.jcCalm&&jcCalm())}
      function place(){
        if(cv.parentNode!==root)root.insertBefore(cv,root.firstChild);
        cw=root.offsetWidth+PX*2;ch=root.offsetHeight+PT;dpr=light()?Math.min(1.5,window.devicePixelRatio||1):Math.min(3,(window.devicePixelRatio||1)*1.15);if(light())still=true;
        cv.width=Math.round(cw*dpr);cv.height=Math.round(ch*dpr);cv.style.width=cw+"px";cv.style.height=ch+"px";
        tubes=[].map.call(root.querySelectorAll(".jwa-t"),function(b,i){var o=tubes[i]||{lift:0,v:0,slosh:0,ph:i*1.7};
          o.w=b.offsetWidth;o.h=b.offsetHeight;o.x=b.offsetLeft+b.parentNode.offsetLeft+PX+o.w/2;o.y=b.offsetTop+b.parentNode.offsetTop+PT;return o});
        wake()}
      function wake(ms){busyTill=Math.max(busyTill,performance.now()+(ms||900));if(!raf&&!dead)raf=requestAnimationFrame(frame)}
      function outline(w,h,o){var r=w/2;g.beginPath();g.moveTo(-r+o,0);g.lineTo(-r+o,h-r);g.arc(0,h-r,r-o,Math.PI,0,true);g.lineTo(r-o,0)}
      // Слои колбы i с учётом переливаний: [{c,n,hid}], соседние одного цвета слиты.
      function layers(i){var t=tb[i],out=[],minus=0,add=null;
        pours.forEach(function(p){if(p.to===i)minus+=p.n*(1-p.q);if(p.from===i)add=p});
        t.forEach(function(c,k){var hid=!!hidden[i+":"+k]||!!(add&&add.veil===i+":"+k),l=out[out.length-1];if(l&&!hid&&!l.hid&&l.c===c)l.n++;else out.push({c:c,n:1,hid:hid})});
        for(var m=minus;m>1e-3&&out.length;){var l=out[out.length-1],d0=Math.min(l.n,m);l.n-=d0;m-=d0;if(l.n<1e-3)out.pop();else break}
        if(add&&add.q<1){var l2=out[out.length-1],n2=add.n*(1-add.q);if(l2&&!l2.hid&&l2.c===add.c)l2.n+=n2;else out.push({c:add.c,n:n2,hid:false})}
        return out}
      function tube(i,t){
        var o=tubes[i],w=o.w,h=o.h,r=w/2-3,lh=LY.lh,ang=0,x=o.x,y=o.y-o.lift;
        var p=pours.filter(function(q){return q.from===i})[0];
        if(p){x=p.x;y=p.y;ang=p.a}
        if(winT&&!calm){var wk=(t-winT-i*70)/520;if(wk>0&&wk<1)y-=Math.sin(wk*Math.PI)*18}
        var full=!p&&tb[i].length===CAP&&topRun(tb[i])===CAP&&!pours.some(function(q){return q.to===i});
        var hl=hintPair&&(hintPair[0]===i||hintPair[1]===i),on=i===sel||hl;
        g.save();g.translate(x,y);g.rotate(ang);
        if(on){g.save();outline(w,h,-3);g.strokeStyle="#FFC533";g.lineJoin="round";/* свечение — широкие полупрозрачные обводки: shadowBlur на видеочипе давал мусор по краям */[[19,.12],[13,.2],[5,1]].forEach(function(q){g.lineWidth=q[0];g.globalAlpha=q[1];g.stroke()});g.restore()}
        // Готовая колба светится и искрится
        if(full){var hg=g.createRadialGradient(0,h*.5,w*.2,0,h*.5,h*.72);hg.addColorStop(0,"rgba(200,247,144,.55)");hg.addColorStop(1,"rgba(200,247,144,0)");g.fillStyle=hg;g.save();g.scale(.72,1);g.fillRect(-h*.72,-h*.22,h*1.44,h*1.44);g.restore()}
        // задняя стенка стекла
        outline(w,h,1.5);g.closePath();var gl=g.createLinearGradient(-w/2,0,w/2,0);gl.addColorStop(0,"#ffffff66");gl.addColorStop(.35,"#ffffff24");gl.addColorStop(.75,"#ffffff1c");gl.addColorStop(1,"#ffffff52");g.fillStyle=gl;g.fill();
        // вода
        var L=layers(i),sum=0,tops=L.map(function(l){sum+=l.n;return sum*lh}),amp=(calm||still?0:1.1)+o.slosh;
        if(L.length){g.save();outline(w,h,3);g.closePath();g.clip();
          for(var k=L.length-1;k>=0;k--){var l=L[k],C=l.hid?HID:HUE[l.c],topY=h-3-tops[k],botY=k?h-3-tops[k-1]:h+6,isTop=k===L.length-1;
            g.save();g.translate(0,topY);g.rotate(-ang);
            var R=Math.min(260,r/Math.max(.16,Math.cos(ang))+8),A=isTop?amp:amp*.45,f=t/430+o.ph+k,x2;
            var wave=function(px){return Math.sin(px/11+f)*A+Math.sin(px/6.3-f*1.4)*A*.4};
            var cx=Math.cos(ang)*r,cy=Math.sin(ang)*r,gr=g.createLinearGradient(-cx,-cy,cx,cy);gr.addColorStop(0,C.c);gr.addColorStop(.28,C.hi);gr.addColorStop(.62,C.c);gr.addColorStop(1,C.lo);
            if(isTop){g.beginPath();g.ellipse(0,0,R,Math.max(4,5.5*Math.cos(ang)),0,0,Math.PI*2);g.fillStyle=C.top;g.fill()} // дальний край поверхности
            g.beginPath();g.moveTo(-R,320);for(x2=-R;x2<=R;x2+=4)g.lineTo(x2,wave(x2)+(isTop?2:0));g.lineTo(R,320);g.closePath();g.fillStyle=gr;g.fill();
            g.beginPath();for(x2=-R;x2<=R;x2+=4)g.lineTo(x2,wave(x2)+(isTop?2.6:.8));g.strokeStyle=isTop?"#ffffffb0":"#ffffff40";g.lineWidth=isTop?1.8:1.2;g.stroke();
            g.restore();
            var H=botY-topY;
            if(l.hid){g.save();g.beginPath();g.rect(-r,topY,r*2,Math.min(H,lh));g.clip();g.strokeStyle="#ffffff1f";g.lineWidth=5;for(x2=-r-lh;x2<r;x2+=13){g.beginPath();g.moveTo(x2,topY+lh);g.lineTo(x2+lh,topY);g.stroke()}g.restore()}
            else if(H>8){ // переливы света и пузырьки
              g.save();g.beginPath();g.rect(-r,topY+5,r*2,H-5);g.clip();
              for(var s1=0;s1<2;s1++){var sy=topY+H*(s1+.5)/2+(calm?0:Math.sin(t/900+s1*2.4+o.ph)*H*.2);g.beginPath();for(x2=-r;x2<=r;x2+=5)g.lineTo(x2,sy+Math.sin(x2/9+t/620+s1*3+k)*3.4);g.strokeStyle="#ffffff26";g.lineWidth=5;g.lineCap="round";g.stroke()}
              if(!calm&&!still)for(var b1=0;b1<(full?7:3);b1++){var bk=((t/(2600+b1*700)+o.ph*.37+b1*.31+k*.2)%1),bx=((b1*2)%5-2)*r*.32+Math.sin(t/300+b1*2)*2,by=topY+H-bk*(H-6);g.beginPath();g.arc(bx,by,1.3+(b1%3)*(full?1:.6),0,7);g.fillStyle="rgba(255,255,255,"+(.5*Math.sin(bk*Math.PI)).toFixed(2)+")";g.fill()}
              g.restore()}
            // значок цвета: бледный, а с настройкой «значки на цветах» — чёткий
            if(!ang){var cb=document.body.classList.contains("cb");g.fillStyle=l.hid?"#fff":cb?"#0E1016":"#0E10164d";g.font="800 "+Math.round(lh*(l.hid?.44:cb?.38:.32))+"px system-ui,sans-serif";g.textAlign="center";g.textBaseline="middle";
              for(var q1=0;q1<Math.round(l.n)&&H>lh*.6;q1++)g.fillText(l.hid?"?":GLY[l.c],0,botY-(k?0:9)-lh*(q1+.5)+2)}}
          g.restore()}
        // стекло спереди: кромка, блики, горлышко
        outline(w,h,1.5);g.strokeStyle=full?"#C8F790":"#ffffffee";g.lineWidth=3;g.lineCap="butt";g.stroke();
        g.lineCap="round";g.strokeStyle="#ffffff8c";g.lineWidth=Math.max(3,w*.085);g.beginPath();g.moveTo(-w/2+w*.2,16);g.lineTo(-w/2+w*.2,h-w*.62);g.stroke();
        g.strokeStyle="#ffffff40";g.lineWidth=2.5;g.beginPath();g.moveTo(w/2-w*.15,22);g.lineTo(w/2-w*.15,h*.5);g.stroke();
        var ng=g.createLinearGradient(0,-6,0,5);ng.addColorStop(0,"#fff");ng.addColorStop(1,full?"#A6E063":"#cfd6f5");g.fillStyle=hl&&hintPair[1]===i?"#FFC533":ng;g.beginPath();rr(-w/2-4,-6,w+8,10,5);g.fill();
        if(full){g.fillStyle="#A9743A";g.beginPath();rr(-w*.3,-17,w*.6,13,4);g.fill();g.fillStyle="#E0B177";g.beginPath();rr(-w*.3,-17,w*.6,6,3);g.fill();
          [[-.62,-.02,0],[.66,.05,1.7],[.58,.72,3.1],[-.6,.6,4.4]].forEach(function(q2){var z=calm?.7:Math.max(0,Math.sin(t/420+q2[2]+o.ph)),R1=2+z*w*.13,X1=q2[0]*w,Y1=q2[1]*h;g.globalAlpha=z;g.fillStyle="#FFF6C9";g.beginPath();for(var s2=0;s2<8;s2++){var R2=s2%2?R1*.3:R1;g.lineTo(X1+Math.sin(s2*Math.PI/4)*R2,Y1-Math.cos(s2*Math.PI/4)*R2)}g.closePath();g.fill()});g.globalAlpha=1}
        g.restore()}
      function rr(x,y,w,h,r){g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
      function mix(a,b,k){return a+(b-a)*k}function eio(k){return k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2}
      // Угол, при котором вода высотой u слоёв доходит до края горлышка.
      function lean(o,u){return Math.min(1.42,Math.atan2(o.h-3-u*LY.lh,o.w/2-3))}
      function step(p,t){
        var a=tubes[p.from],b=tubes[p.to],k=(t-p.t0)/1000,T1=.26,T2=T1+.14,T3=T2+.16+.13*p.n,T4=T3+.24;
        p.q=Math.max(0,Math.min(1,(k-T2)/(T3-T2)));
        var u=p.base+p.n*(1-p.q),A=lean(a,u)*p.dir,A0=lean(a,p.base+p.n)*p.dir;
        // Опорная точка — край горлышка над серединой цели: колба крутится вокруг него.
        var lx=b.x-p.dir*5,ly=b.y-b.lift-17,ang=k<T1?A0*.55*eio(k/T1):k<T2?mix(A0*.55,A0,(k-T1)/(T2-T1)):k<T3?A:mix(lean(a,p.base)*p.dir,0,eio(Math.min(1,(k-T3)/(T4-T3))));
        var ex=p.dir*a.w/2,px=lx-ex*Math.cos(ang),py=ly-ex*Math.sin(ang),m=k<T1?eio(k/T1):k<T3?1:1-eio(Math.min(1,(k-T3)/(T4-T3)));
        p.a=ang;p.x=mix(a.x,px,m);p.y=mix(k<T1?a.y-30:a.y,py,m);p.lx=lx;p.ly=ly;p.flow=k>T2-.02&&k<T3;
        if(p.flow&&!p.wet){p.wet=1;api.sfx("water")}
        if(p.flow){b.slosh=Math.min(3.2,b.slosh+.35);
          if(Math.random()<.35)drops.push({x:lx+(Math.random()-.5)*8,y:level(p.to),vx:(Math.random()-.5)*50,vy:-50-Math.random()*60,c:p.c,t:t,b:b.y+3})}
        if(k>=T4){a.slosh=2.2;return false}return true}
      function level(i){var n=0;layers(i).forEach(function(l){n+=l.n});var o=tubes[i];return o.y-o.lift+o.h-3-n*LY.lh}
      function stream(p,t){if(!p.flow)return;var C=HUE[p.c],o=tubes[p.to],y1=Math.min(level(p.to)+3,o.y-o.lift+o.h-9),wd=6.5+Math.sin(t/60)*.7;
        g.save();g.lineCap="round";g.beginPath();g.moveTo(p.lx-p.dir*3,p.ly+1);g.quadraticCurveTo(p.lx+p.dir*4,p.ly+2,p.lx+p.dir*5,p.ly+16);
        for(var y=p.ly+16;y<y1;y+=7)g.lineTo(p.lx+p.dir*5+Math.sin(y/9+t/45)*.8,y);g.lineTo(p.lx+p.dir*5,y1);
        g.strokeStyle=C.c;g.lineWidth=wd;g.stroke();g.strokeStyle=C.top;g.globalAlpha=.75;g.lineWidth=2;g.translate(-1.4,0);g.stroke();g.restore()}
      function frame(t){
        raf=0;if(dead||!cv.isConnected)return;t=performance.now();
        var hot=pours.length||drops.length||t<busyTill;
        if(!hot&&(calm||still||t>busyTill+8000))return; // покой: ничего не рисуем; без касаний вода замирает через 8 секунд и не греет телефон
        raf=requestAnimationFrame(frame);if(document.hidden||!hot&&t-last<32)return;
        var dt0=t-last,dt=Math.min(.05,dt0/1000||.016);last=t;
        tubes.forEach(function(o,i){var hl=hintPair&&hintPair[0]===i,go=i===sel?30:hl?22:0;
          if(calm){o.lift=go;return}
          o.v+=((go-o.lift)*420-o.v*26)*dt;o.lift+=o.v*dt;if(Math.abs(o.v)>60)o.slosh=Math.min(3,o.slosh+Math.abs(o.v)*dt*.03);o.slosh*=Math.pow(.18,dt)});
        pours=pours.filter(function(p){return step(p,t)||(p.q=1,false)});
        g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,cw,ch);
        var up=[];tubes.forEach(function(o,i){if(i===sel||pours.some(function(p){return p.from===i}))up.push(i);else tube(i,t)});
        pours.forEach(function(p){stream(p,t)});up.forEach(function(i){tube(i,t)});
        drops=drops.filter(function(q){var k=(t-q.t)/1000;if(k>.45)return false;var y=q.y+q.vy*k+260*k*k;if(y<q.b)y=q.b;g.beginPath();g.arc(q.x+q.vx*k*.35,y,2.1,0,7);g.fillStyle=HUE[q.c].hi;g.globalAlpha=1-k/.45;g.fill();g.globalAlpha=1;return true});
        // Слабому телефону — вода без волн в покое.
        /* Время самого рисования не видит видеочип: смотрим и на промежуток между кадрами покоя (ждём 33 мс). */
        cost+=performance.now()-t;gap+=!hot&&dt0<400?dt0:33;if(++costN===60){if(cost/60>7||gap/60>46){still=true;window.jcCalmOn&&gap/60>60&&jcCalmOn("slow",true)}cost=0;gap=0;costN=0}}
      return {place:place,wake:wake,
        // Перелили n слоёв цвета c; base — сколько осталось в исходной колбе. Возвращает длительность в мс.
        pour:function(i,j,n,c,veil){if(calm){wake();return 0}
          pours=pours.filter(function(p){return p.from!==i&&p.to!==i&&p.from!==j&&p.to!==j});
          var a=tubes[i],b=tubes[j],dir=a.x<b.x-2?1:a.x>b.x+2?-1:b.x>cw/2?1:-1,room=dir>0?b.x-PX:cw-PX-b.x;
          if(room<a.h*.4&&cw-PX*2-room>room)dir=-dir;
          pours.push({from:i,to:j,n:n,c:c,base:tb[i].length,q:0,dir:dir,t0:performance.now(),veil:veil,a:0,x:a.x,y:a.y-a.lift});a.lift=0;a.v=0;var ms=800+130*n;wake(ms+1200);return ms},
        win:function(ms){winT=performance.now()+ms;wake(ms+1500)},drop:function(){pours=[];drops=[]},stop:function(){cancelAnimationFrame(raf)}}})();
    function tap(i){if(done)return;hideHand();api.play();hintPair=null;
      if(sel<0){if(!tb[i].length)return;sel=i;api.sfx("tap");render();return}
      if(sel===i){sel=-1;render();return}
      if(!canPour(tb[sel],tb[i])){api.sfx("err");api.buzz(20);if(tb[i].length){sel=i}else sel=-1;render();return}
      hist.push({T:tb.map(function(t){return t.slice()}),h:JSON.parse(JSON.stringify(hidden)),m:moves});var from=sel,col=tb[from][tb[from].length-1],cnt=pour(tb,from,i),ln=tb[from].length-1,veil=ln>=0&&hidden[from+":"+ln]?from+":"+ln:null;moves++;sel=-1;
      api.sfx("note",Math.min(6,moves%7));api.buzz(10);flowMs=sea.pour(from,i,cnt,col,veil);render();save();
      if(solved(tb))return win();
      if(!anyMove())stuck()}
    function anyMove(){for(var i=0;i<tb.length;i++)for(var j=0;j<tb.length;j++)if(i!==j&&canPour(tb[i],tb[j])&&!(!tb[j].length&&topRun(tb[i])===tb[i].length))return true;return false}
    function stuck(){done=true;var wait=flowMs;flowMs=0;later(function(){api.lose(T("water_stuck"),{undo:hist.length?function(){done=false;undo()}:null,
      revive:extra?null:function(){extra=true;done=false;tb.push([]);n=tb.length;LY=layout();bind();render();save()},reviveLabel:T("water_tube")})},wait+350)}
    function undo(){if(done||!hist.length)return;var h=hist.pop();tb=h.T;hidden=h.h;moves=h.m;n=tb.length;sel=-1;sea.drop();api.sfx("tap");render();save()}
    function win(){done=true;var wait=Math.max(0,flowMs-250);flowMs=0;later(function(){api.sfx("win")},wait);sea.win(wait);
      window.jcEv&&jcEv("water_end",{level:api.level,moves:moves,opt:d.opt,seconds:Math.round((Date.now()-startAt)/1000)});
      api.arm(moves<=Math.ceil(d.opt*1.2)?3:moves<=Math.ceil(d.opt*1.6)?2:1);later(function(){api.win(moves<=Math.ceil(d.opt*1.2)?3:moves<=Math.ceil(d.opt*1.6)?2:1)},wait+700)}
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
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);sea.stop();hideHand()}};
  }

  var css=document.createElement("style");css.textContent=[
".jwa{position:relative;display:flex;flex-direction:column;align-items:center;user-select:none;-webkit-user-select:none}",
".jwa-row{display:flex;justify-content:center;align-items:flex-end;gap:10px;padding-top:44px;position:relative;z-index:2}",
".jwa-sea{position:absolute;left:-44px;top:-64px;z-index:1;pointer-events:none}",
".jwa-t{position:relative;width:var(--tw);border:0;padding:0;background:none;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}",
// Касание ловит и промежуток между колбами, и место над поднятой колбой.
".jwa-t::before{content:'';position:absolute;left:-5px;right:-5px;top:-30px;bottom:-12px}",
".jwa-shelf{width:calc(100% - 4px);height:24px;margin:-10px 0 20px;border-radius:10px;background:linear-gradient(#E0B177 0 5px,#C99A5B 5px);box-shadow:0 13px 0 #7E5124,0 30px 22px #0e101666}",
".jwa-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;transition:left .5s,top .5s}",
"@media (prefers-reduced-motion:reduce){.jwa-hand{transition:none}}"
  ].join("");document.head.appendChild(css);

  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.water='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="waB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5560D8"/><stop offset="1" stop-color="#2A2F86"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#waB)"/><circle cx="195" cy="430" r="255" fill="#6C75DA" opacity=".5"/><circle cx="195" cy="430" r="168" fill="#8790EC" opacity=".45"/><circle cx="0" cy="0" r="3" fill="#fff" opacity=".09"/><circle cx="71" cy="137" r="6" fill="#fff" opacity=".09"/><circle cx="142" cy="274" r="9" fill="#fff" opacity=".09"/><circle cx="213" cy="411" r="12" fill="#fff" opacity=".09"/><circle cx="284" cy="548" r="15" fill="#fff" opacity=".09"/><circle cx="355" cy="685" r="3" fill="#fff" opacity=".09"/><circle cx="36" cy="822" r="6" fill="#fff" opacity=".09"/><circle cx="107" cy="115" r="9" fill="#fff" opacity=".09"/><circle cx="178" cy="252" r="12" fill="#fff" opacity=".09"/><circle cx="249" cy="389" r="15" fill="#fff" opacity=".09"/><circle cx="320" cy="526" r="3" fill="#fff" opacity=".09"/><circle cx="1" cy="663" r="6" fill="#fff" opacity=".09"/><circle cx="72" cy="800" r="9" fill="#fff" opacity=".09"/><circle cx="143" cy="93" r="12" fill="#fff" opacity=".09"/><circle cx="214" cy="230" r="15" fill="#fff" opacity=".09"/><circle cx="285" cy="367" r="3" fill="#fff" opacity=".09"/><circle cx="356" cy="504" r="6" fill="#fff" opacity=".09"/><circle cx="37" cy="641" r="9" fill="#fff" opacity=".09"/><circle cx="108" cy="778" r="12" fill="#fff" opacity=".09"/><circle cx="179" cy="71" r="15" fill="#fff" opacity=".09"/><circle cx="250" cy="208" r="3" fill="#fff" opacity=".09"/><circle cx="321" cy="345" r="6" fill="#fff" opacity=".09"/></svg>'}catch(e){}

  var Game={id:"water",accent:"#3f469e",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.water=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="water"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcWater={gen:gen,solve:solve};
})();
