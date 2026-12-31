/* Joychest: «Маджонг» — пасьянс из костей маджонга. Отдельный файл: грузится только при входе в игру (g=mahjong).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Кости лежат в несколько слоёв. Кость свободна, если на ней ничего не лежит и открыт левый или правый бок.
   Две свободные одинаковые кости убираются. Генератор раскладывает пары, «разбирая» раскладку с конца,
   поэтому каждая раскладка решается. «Перемешать» раскладывает оставшиеся кости заново тем же способом.
   Вид — классические кости цвета слоновой кости на зелёном сукне по макету «Новые игры: дизайн» (v3). */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{mahjong_t:"Mahjong",mahjong_tag:"Clear the tiles in pairs",mahjong_help:"Remove pairs of identical tiles. A tile is free when nothing lies on it and its left or right side is open. Clear the whole board.",mahjong_tip:"Tap two free matching tiles",mj_left:"Pairs left: {0}",mj_open:"Free pairs: {0}",mj_stuck:"No moves left",mj_shuffle:"Shuffle",mj_auto:"No moves — shuffling",mj_blocked:"This tile is blocked",mj_find:"Find the other «{0}»"},
    ru:{mahjong_t:"Маджонг",mahjong_tag:"Убирай одинаковые кости парами",mahjong_help:"Убирайте пары одинаковых костей. Кость свободна, если на ней ничего не лежит и открыт левый или правый бок. Очистите всё поле.",mahjong_tip:"Нажми на две одинаковые свободные кости",mj_left:"Осталось пар: {0}",mj_open:"Доступных пар: {0}",mj_stuck:"Ходов нет",mj_shuffle:"Перемешать",mj_auto:"Ходов нет — перемешиваю",mj_blocked:"Эта кость закрыта",mj_find:"Найди вторую «{0}»"},
    uz:{mahjong_t:"Mahjong",mahjong_tag:"Bir xil toshlarni juft qilib oling",mahjong_help:"Bir xil toshlar juftini oling. Tosh ustida hech narsa bo‘lmasa va chap yoki o‘ng tomoni ochiq bo‘lsa, u bo‘sh. Butun maydonni tozalang.",mahjong_tip:"Ikkita bir xil bo‘sh toshga bosing",mj_left:"Juftlar qoldi: {0}",mj_open:"Ochiq juftlar: {0}",mj_stuck:"Yurish qolmadi",mj_shuffle:"Aralashtirish",mj_auto:"Yurish yo‘q — aralashtiraman",mj_blocked:"Bu tosh yopiq",mj_find:"Ikkinchi «{0}»ni top"},
    es:{mahjong_t:"Mahjong",mahjong_tag:"Quita las fichas por parejas",mahjong_help:"Quita parejas de fichas iguales. Una ficha está libre si no tiene nada encima y su lado izquierdo o derecho está abierto. Limpia todo el tablero.",mahjong_tip:"Toca dos fichas libres iguales",mj_left:"Parejas: {0}",mj_open:"Parejas libres: {0}",mj_stuck:"No quedan movimientos",mj_shuffle:"Mezclar",mj_auto:"Sin movimientos: mezclando",mj_blocked:"Esta ficha está bloqueada",mj_find:"Busca la otra «{0}»"},
    pt:{mahjong_t:"Mahjong",mahjong_tag:"Tire as peças aos pares",mahjong_help:"Tire pares de peças iguais. Uma peça está livre se nada estiver em cima e o lado esquerdo ou direito estiver aberto. Limpe o tabuleiro todo.",mahjong_tip:"Toque em duas peças livres iguais",mj_left:"Pares: {0}",mj_open:"Pares livres: {0}",mj_stuck:"Sem jogadas",mj_shuffle:"Embaralhar",mj_auto:"Sem jogadas — embaralhando",mj_blocked:"Esta peça está bloqueada",mj_find:"Ache a outra «{0}»"},
    tr:{mahjong_t:"Mahjong",mahjong_tag:"Taşları çift çift kaldır",mahjong_help:"Aynı taşları çift olarak kaldır. Üstünde bir şey yoksa ve sol ya da sağ yanı açıksa taş serbesttir. Tüm alanı temizle.",mahjong_tip:"İki serbest aynı taşa dokun",mj_left:"Kalan çift: {0}",mj_open:"Serbest çift: {0}",mj_stuck:"Hamle kalmadı",mj_shuffle:"Karıştır",mj_auto:"Hamle yok — karıştırıyorum",mj_blocked:"Bu taş kapalı",mj_find:"Diğer «{0}» taşını bul"},
    id:{mahjong_t:"Mahjong",mahjong_tag:"Singkirkan ubin berpasangan",mahjong_help:"Singkirkan pasangan ubin yang sama. Ubin bebas jika tidak ada yang menindihnya dan sisi kiri atau kanannya terbuka. Bersihkan seluruh papan.",mahjong_tip:"Ketuk dua ubin bebas yang sama",mj_left:"Sisa pasangan: {0}",mj_open:"Pasangan bebas: {0}",mj_stuck:"Tidak ada langkah",mj_shuffle:"Acak",mj_auto:"Tidak ada langkah — mengacak",mj_blocked:"Ubin ini terkunci",mj_find:"Cari «{0}» yang lain"},
    de:{mahjong_t:"Mahjong",mahjong_tag:"Räume die Steine paarweise ab",mahjong_help:"Entferne Paare gleicher Steine. Ein Stein ist frei, wenn nichts auf ihm liegt und seine linke oder rechte Seite offen ist. Räume das ganze Feld.",mahjong_tip:"Tippe zwei freie gleiche Steine",mj_left:"Paare übrig: {0}",mj_open:"Freie Paare: {0}",mj_stuck:"Keine Züge mehr",mj_shuffle:"Mischen",mj_auto:"Keine Züge — ich mische",mj_blocked:"Dieser Stein ist blockiert",mj_find:"Finde den anderen «{0}»"},
    fr:{mahjong_t:"Mahjong",mahjong_tag:"Retirez les tuiles par paires",mahjong_help:"Retirez des paires de tuiles identiques. Une tuile est libre si rien n’est posé dessus et si son côté gauche ou droit est dégagé. Videz tout le plateau.",mahjong_tip:"Touchez deux tuiles libres identiques",mj_left:"Paires restantes : {0}",mj_open:"Paires libres : {0}",mj_stuck:"Plus de coups",mj_shuffle:"Mélanger",mj_auto:"Plus de coups — je mélange",mj_blocked:"Cette tuile est bloquée",mj_find:"Trouvez l’autre «{0}»"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#2e9e6b" stroke="#fff" stroke-width="3"/>'+
    '<rect x="15" y="14" width="30" height="38" rx="6" fill="#b9a877"/><rect x="13" y="11" width="30" height="38" rx="6" fill="#fffaf0"/>'+
    '<text x="28" y="39" font-size="24" font-weight="900" text-anchor="middle" font-family="serif" fill="#d23b2e">中</text></svg>';

  // ───────── Кости ─────────
  // 34 вида: 9 «кругов», 9 «бамбуков», 9 «знаков», 4 ветра и 3 дракона. Сначала идут самые различимые.
  var CN=["一","二","三","四","五","六","七","八","九"],WIND=["東","南","西","北"];
  var KINDS=[];(function(){
    var easy=["d0","d1","d2","w0","w1","w2","w3"];easy.forEach(function(k){KINDS.push(k)});
    for(var n=1;n<=9;n++)KINDS.push("c"+n);for(n=1;n<=9;n++)KINDS.push("b"+n);for(n=1;n<=9;n++)KINDS.push("m"+n)})();
  var DOTP={1:[[20,26]],2:[[20,15],[20,37]],3:[[11,12],[20,26],[29,40]],4:[[12,15],[28,15],[12,37],[28,37]],5:[[12,13],[28,13],[20,26],[12,39],[28,39]],
    6:[[13,11],[27,11],[13,26],[27,26],[13,41],[27,41]],7:[[10,9],[20,13],[30,17],[13,30],[27,30],[13,42],[27,42]],
    8:[[13,8],[27,8],[13,20],[27,20],[13,32],[27,32],[13,44],[27,44]],9:[[10,12],[20,12],[30,12],[10,26],[20,26],[30,26],[10,40],[20,40],[30,40]]};
  function dot(x,y,r,col){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#fff" stroke="'+col+'" stroke-width="2.2"/><circle cx="'+x+'" cy="'+y+'" r="'+(r*0.42)+'" fill="'+col+'"/>'}
  function stick(x,y,h,col){return '<rect x="'+(x-2.6)+'" y="'+y+'" width="5.2" height="'+h+'" rx="2.6" fill="'+col+'"/><rect x="'+(x-3.4)+'" y="'+(y+h/2-1)+'" width="6.8" height="2" rx="1" fill="'+col+'" opacity=".75"/>'}
  function face(k){
    var t=k[0],n=+k.slice(1),s="";
    if(t==="c"){var big=n===1,cols=["#1c6fd1","#1a7f45","#d23b2e"];
      DOTP[n].forEach(function(p,i){s+=dot(p[0],p[1],big?10:n>6?4.2:5.2,n===1?"#d23b2e":cols[(i+n)%3])});return s}
    if(t==="b"){if(n===1)return stick(20,8,36,"#1a7f45")+'<circle cx="20" cy="12" r="4" fill="#d23b2e"/>';
      var cols2=n>=7?3:n>=4?3:n,rows=Math.ceil(n/cols2),h=rows===3?12:rows===2?16:30,gap=rows===3?3:4,y0=(52-(rows*h+(rows-1)*gap))/2,i2=0;
      for(var r=0;r<rows;r++){var inRow=Math.min(cols2,n-i2),x0=20-(inRow-1)*6;for(var c=0;c<inRow;c++){s+=stick(x0+c*12,y0+r*(h+gap),h,(n===5||n===9)&&c===1?"#d23b2e":"#1a7f45");i2++}}return s}
    if(t==="m")return '<text x="20" y="22" font-size="17" font-weight="900" text-anchor="middle" font-family="serif" fill="#0e1016">'+CN[n-1]+'</text><text x="20" y="45" font-size="19" font-weight="900" text-anchor="middle" font-family="serif" fill="#d23b2e">萬</text>';
    if(t==="w")return '<text x="20" y="36" font-size="27" font-weight="900" text-anchor="middle" font-family="serif" fill="#0e1016">'+WIND[n]+'</text>';
    if(n===0)return '<text x="20" y="37" font-size="29" font-weight="900" text-anchor="middle" font-family="serif" fill="#d23b2e">中</text>';
    if(n===1)return '<text x="20" y="37" font-size="27" font-weight="900" text-anchor="middle" font-family="serif" fill="#1a7f45">發</text>';
    return '<rect x="8" y="9" width="24" height="34" rx="3" fill="none" stroke="#1c6fd1" stroke-width="3.2"/><rect x="13" y="14" width="14" height="24" rx="2" fill="none" stroke="#1c6fd1" stroke-width="1.6"/>';
  }
  function label(k){var t=k[0],n=+k.slice(1);if(t==="d")return ["中","發","白"][n];if(t==="w")return WIND[n];if(t==="m")return CN[n-1]+"萬";return (t==="c"?"●":"|")+n}

  // ───────── Раскладки и генератор ─────────
  // Координаты в половинах кости: кость занимает [x,x+2)×[y,y+2) в своём слое z.
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  function shuf(a,r){for(var i=a.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
  function over(a,b){return Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2}
  // Свободна ли кость i среди живых (alive[i]).
  function isFree(T,alive,i){var a=T[i],left=false,right=false;
    for(var j=0;j<T.length;j++){if(j===i||!alive[j])continue;var b=T[j];
      if(b.z===a.z+1&&over(a,b))return false;
      if(b.z===a.z&&Math.abs(a.y-b.y)<2){if(b.x===a.x-2)left=true;else if(b.x===a.x+2)right=true}}
    return !(left&&right)}
  // Раскладка уровня: ряды разной ширины по центру (сдвиг на полкости даёт классическую «лесенку»),
  // сверху — один-два слоя поменьше.
  function layout(l,r){
    if(l===1)return [{x:0,y:0,z:0},{x:2,y:0,z:0},{x:4,y:0,z:0},{x:0,y:2,z:0},{x:2,y:2,z:0},{x:4,y:2,z:0}];
    var target=l===2?10:l===3?14:l<=5?20:l<=8?26:l<=12?32:l<=20?38:l<=35?44:48;
    for(var tries=0;tries<60;tries++){
      var C=l<=3?4:l<=8?5+Math.floor(r()*2):6+Math.floor(r()*2),R=l<=3?3:l<=8?4:4+Math.floor(r()*2),T=[];
      for(var y=0;y<R;y++){var w=C-((y===0||y===R-1)&&r()<0.6?1+Math.floor(r()*2):0);if(r()<0.25)w=Math.max(2,w-1);
        var x0=C-w;for(var i=0;i<w;i++)T.push({x:x0+i*2,y:y*2,z:0})}
      var z=1,layers=l<=3?1:l<=12?2:3;
      var bx=1+Math.floor(r()*2),by=1+(r()<0.5?1:0),bw=C-1-Math.floor(r()*2),bh=R-1-(r()<0.5?1:0);
      while(z<=layers&&bw>=1&&bh>=1){
        for(var yy=0;yy<bh;yy++)for(var xx=0;xx<bw;xx++){var t={x:bx+xx*2,y:by+yy*2,z:z};
          // Сверху кладём только на опору: под костью должна быть хотя бы одна кость слоя ниже.
          var sup=false;for(var q=0;q<T.length;q++)if(T[q].z===z-1&&over(T[q],t)){sup=true;break}if(sup)T.push(t)}
        z++;bx+=1+(r()<0.5?1:0);by+=1;bw-=2;bh-=1+(r()<0.4?1:0)}
      // Лишние кости — с краёв нижнего слоя, чтобы число стало чётным и близким к цели.
      while(T.length>target||T.length%2){var cand=[];for(var k=0;k<T.length;k++){var ok=true;for(var m=0;m<T.length;m++)if(T[m].z>T[k].z&&over(T[m],T[k])){ok=false;break}if(ok&&T[k].z===0)cand.push(k)}
        if(!cand.length)break;var e=cand[0];cand.forEach(function(c){var a=T[c],b=T[e];if(Math.abs(a.x-C)+Math.abs(a.y-R)>Math.abs(b.x-C)+Math.abs(b.y-R)||(r()<0.3))e=c});T.splice(e,1)}
      if(T.length%2===0&&T.length<=target&&T.length>=Math.min(target,8)&&T.length>=target-8)return T}
    return layout(1,r);
  }
  // Пары «с конца»: снимаем по две свободные кости, пока поле не опустеет. Если застряли — заново.
  function pairOrder(T,alive0,r){
    for(var attempt=0;attempt<300;attempt++){
      var alive=alive0.slice(),left=0,res=[];for(var i=0;i<alive.length;i++)if(alive[i])left++;
      while(left>0){var free=[];for(var k=0;k<T.length;k++)if(alive[k]&&isFree(T,alive,k))free.push(k);
        if(free.length<2)break;
        // Предпочитаем верхние слои и кости с краёв: так «разбор» похож на настоящую игру.
        /* случайность — заранее, а не в сравнении: иначе порядок зависел от телефона и задача дня расходилась */free=free.map(function(k){return [r(),k]}).sort(function(a,b){return (T[b[1]].z-T[a[1]].z)||(a[0]-b[0])}).map(function(v){return v[1]});
        var a=free[Math.floor(r()*Math.min(free.length,3))],rest=free.filter(function(x){return x!==a}),b=rest[Math.floor(r()*rest.length)];
        alive[a]=alive[b]=0;left-=2;res.push([a,b])}
      if(left===0)return res}
    return null}
  function assign(T,alive,pairs,faces,r){var f=new Array(T.length).fill(null),order=pairOrder(T,alive,r);if(!order)return null;
    shuf(pairs,r);order.forEach(function(p,i){f[p[0]]=f[p[1]]=pairs[i]});return f}
  function gen(l,seed){
    var r=mulberry((seed!=null?seed:l*7919+311)>>>0),L=seed!=null&&!window.jcMode&&l>8?Math.max(l,9):l;
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>4)L=l+6;
    var T=layout(L,r),np=T.length/2;
    // Видов меньше на ранних уровнях; дальше — по два одинаковых вида на пару, как в настоящем маджонге.
    var kinds=Math.min(KINDS.length,L<=3?np:L<=8?Math.max(4,np-2):Math.max(6,Math.ceil(np*0.6))),pool=KINDS.slice(0,Math.min(KINDS.length,Math.max(kinds,L<=6?7:34)));
    shuf(pool,r);pool=pool.slice(0,kinds);var pairs=[];for(var i=0;i<np;i++)pairs.push(pool[i%pool.length]);
    var alive=T.map(function(){return 1}),f=assign(T,alive,pairs,null,r);
    return {T:T,f:f,demo:l===1&&seed==null,shuffles:L<=3?3:2}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var TS=d.T,f=d.f.slice(),alive=TS.map(function(){return 1}),sel=-1,hist=[],done=false,dead=false,timers=[],shLeft=d.shuffles,shUsed=0,hints=0;
    var rr=mulberry(((api.level||1)*131+TS.length*7+Date.now())>>>0);
    function later(fn,ms){var t=setTimeout(function(){if(!dead)fn()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.a&&sv.a.length===TS.length&&sv.f&&sv.f.length===TS.length){alive=sv.a;f=sv.f;shLeft=sv.s!=null?sv.s:shLeft;shUsed=sv.u||0}
    function save(){api.save({a:alive,f:f,s:shLeft,u:shUsed})}
    var maxX=0,maxY=0,maxZ=0;TS.forEach(function(t){maxX=Math.max(maxX,t.x+2);maxY=Math.max(maxY,t.y+2);maxZ=Math.max(maxZ,t.z)});
    var avail=Math.min(Math.min(innerWidth,520)-40,420),TW=Math.max(30,Math.min(52,Math.floor((avail-28)/(maxX/2)))),TH=Math.round(TW*1.3),DX=Math.round(TW*0.09),DY=Math.round(TW*0.12);
    var BW=maxX/2*TW+maxZ*DX+10,BH=maxY/2*TH+maxZ*DY+12;
    // Объёмный вид — кости при свете фонариков. Кнопки костей лежат прозрачными поверх сцены.
    var v3=window.jc3dView?window.jc3dView("mahjong",st,{T:TS}):null;
    var html='<div class="jmj"><div class="jmj-tray"><div class="jmj-b" style="width:'+BW+'px;height:'+BH+'px"></div></div></div>';
    v3?v3.box.insertAdjacentHTML("beforeend",html):st.innerHTML=html;
    var root=v3?v3.box.lastChild:st.firstChild;if(v3){root.classList.add("v3");root.style.cssText="position:absolute;inset:0;padding:0"}
    var board=root.querySelector(".jmj-b"),els=[];
    TS.forEach(function(t,i){var b=document.createElement("button");b.className="jmj-t";b.dataset.i=i;
      b.style.cssText="width:"+TW+"px;height:"+TH+"px;left:"+(t.x/2*TW+(maxZ-t.z)*DX+2)+"px;top:"+(t.y/2*TH+(maxZ-t.z)*DY+2)+"px;z-index:"+(t.z*1000+t.y*20+t.x+1)+";--d:"+Math.max(3,Math.round(TW*0.1))+"px";
      if(v3){var bx=v3.rect(i);b.style.left=bx[0]+"px";b.style.top=bx[1]+"px";b.style.width=bx[2]+"px";b.style.height=bx[3]+"px"}
      els.push(b);board.appendChild(b)});
    if(v3){board.style.width=v3.width+"px";board.style.height=v3.height+"px";TW=parseFloat(els[0].style.width);TH=parseFloat(els[0].style.height)}
    function draw(i){var b=els[i];if(v3){v3.face(i,f[i],'<svg viewBox="0 0 40 52">'+face(f[i])+'</svg>');b.setAttribute("aria-label",label(f[i]));return}b.innerHTML='<svg viewBox="0 0 40 52" aria-hidden="true">'+face(f[i])+'</svg>';b.setAttribute("aria-label",label(f[i]))}
    TS.forEach(function(_,i){draw(i)});
    function freeList(){var a=[];for(var i=0;i<TS.length;i++)if(alive[i]&&isFree(TS,alive,i))a.push(i);return a}
    function openPairs(){var fr=freeList(),n=0,seen={};fr.forEach(function(i){seen[f[i]]=(seen[f[i]]||0)+1});for(var k in seen)n+=Math.floor(seen[k]/2);return n}
    function findPair(){var fr=freeList();for(var a=0;a<fr.length;a++)for(var b=a+1;b<fr.length;b++)if(f[fr[a]]===f[fr[b]])return [fr[a],fr[b]];return null}
    // Пара для подсказки: доигрываем партию наугад и берём первый ход той, что разобрала поле целиком, —
    // подсказка не заводит в тупик, если его можно обойти. Не нашли за 120 мс — самая далёкая из попыток.
    function goodPair(){var t0=Date.now(),best=null,bl=1e9;
      for(var n=0;n<400&&Date.now()-t0<120;n++){var al=alive.slice(),first=null,rest=left();
        while(rest>0){var by={},ps=[];for(var i=0;i<TS.length;i++)if(al[i]&&isFree(TS,al,i))(by[f[i]]=by[f[i]]||[]).push(i);
          for(var k in by)for(var a=0;a<by[k].length;a++)for(var b=a+1;b<by[k].length;b++)ps.push([by[k][a],by[k][b],by[k].length===4?3:TS[by[k][a]].z+TS[by[k][b]].z]);
          if(!ps.length)break;var p=ps[Math.floor(rr()*ps.length)],q=ps[Math.floor(rr()*ps.length)];if(q[2]>p[2])p=q;
          first=first||[p[0],p[1]];al[p[0]]=al[p[1]]=0;rest--}
        if(first&&rest<bl){bl=rest;best=first;if(!rest)break}}
      return best||findPair()}
    function left(){var n=0;for(var i=0;i<TS.length;i++)if(alive[i])n++;return n/2}
    function render(){var fr={};freeList().forEach(function(i){fr[i]=1});
      for(var i=0;i<TS.length;i++){var c="jmj-t";if(!alive[i])c+=" gone";else{if(!fr[i])c+=" lock";if(i===sel)c+=" sel"}if(els[i].classList.contains("hl")&&alive[i])c+=" hl";els[i].className=c}
      v3&&v3.paint(TS.map(function(_,i){return {alive:!!alive[i],free:!!fr[i],sel:i===sel,hl:els[i].classList.contains("hl")}}));
      var op=openPairs();api.status(T("mj_left","<b>"+left()+"</b>")+" · "+T("mj_open","<b>"+op+"</b>"));
      var sb=api.button("shuf");sb&&(sb.querySelector(".jmj-n").textContent=shLeft,sb.classList.toggle("off",shLeft<=0))}
    function clearHl(){els.forEach(function(e){e.classList.remove("hl")})}
    function tap(i){if(done||!alive[i])return;hideHand();api.play();
      if(!isFree(TS,alive,i)){api.sfx("bad");api.buzz(20);v3&&v3.shake(i);els[i].classList.remove("shake");void els[i].offsetWidth;els[i].classList.add("shake");api.toast(T("mj_blocked"),1200);return}
      if(sel===i){sel=-1;api.sfx("tap");render();return}
      if(sel>=0&&f[sel]===f[i]){var a=sel,b=i;sel=-1;clearHl();hist.push([a,b]);alive[a]=alive[b]=0;api.sfx("note",4+left()%5);api.buzz(12);
        els[a].classList.add("pop");els[b].classList.add("pop");later(function(){els[a].classList.remove("pop");els[b].classList.remove("pop");render()},260);
        render();save();check();return}
      sel=i;api.sfx("tap");render()}
    function check(){if(!left()){done=true;root.classList.add("win");api.sfx("win");
        window.jcEv&&jcEv("mahjong_end",{level:api.level,shuffles:shUsed,hints:hints});
        api.arm(shUsed===0?3:shUsed===1?2:1);later(function(){api.win(shUsed===0?3:shUsed===1?2:1)},650);return}
      if(!findPair())later(stuck,450)}
    function shuffle(manual){
      var pairs=[],cnt={};for(var i=0;i<TS.length;i++)if(alive[i])cnt[f[i]]=(cnt[f[i]]||0)+1;
      for(var k in cnt)for(var n=0;n<cnt[k]/2;n++)pairs.push(k);
      var nf=assign(TS,alive,pairs,null,rr);if(!nf)return false;
      for(var j=0;j<TS.length;j++)if(alive[j]){f[j]=nf[j];draw(j)}
      sel=-1;clearHl();hist=[];v3&&v3.mix();root.classList.remove("mix");void root.offsetWidth;root.classList.add("mix");api.sfx("move");render();save();return true}
    function stuck(){if(done||findPair())return;
      if(shLeft>0&&shuffle(false)){shLeft--;shUsed++;api.toast(T("mj_auto"),1600);render();save();return}
      // Перемешать нельзя, когда остались кости одна на другой: тогда только отмена или заново.
      api.lose(T("mj_stuck"),{undo:hist.length?function(){undo();undo();undo()}:null,revive:pairOrder(TS,alive,rr)?function(){shuffle(false)}:null,reviveLabel:"🔀 "+T("mj_shuffle")})}
    function undo(){if(done||!hist.length)return;var p=hist.pop();alive[p[0]]=alive[p[1]]=1;sel=-1;clearHl();api.sfx("tap");render();save()}
    function doShuffle(){if(done)return;if(shLeft<=0||!shuffle(true)){api.sfx("bad");return}shLeft--;shUsed++;render();save()}
    // Подсказка: подсвечивает две свободные одинаковые кости.
    function hint(n){if(done)return false;var p=goodPair();if(!p){stuck();return false}n==="nudge"||hints++;clearHl();els[p[0]].classList.add("hl");els[p[1]].classList.add("hl");sel=-1;render();
      later(function(){clearHl();render()},2600)}
    board.addEventListener("click",function(e){var b=e.target.closest(".jmj-t");if(!b)return;tap(+b.dataset.i)});
    // Обучение: рука показывает первую кость пары, затем вторую.
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo){var p0=findPair();if(p0){hand=document.createElement("div");hand.className="jmj-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';board.appendChild(hand);
      var t0=TS[p0[0]];hand.style.left=(parseFloat(els[p0[0]].style.left)+TW*0.45)+"px";hand.style.top=(parseFloat(els[p0[0]].style.top)+TH*0.5)+"px";
      els[p0[0]].classList.add("hl");els[p0[1]].classList.add("hl")}}
    var mixIc='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h4l10 10h4M3 17h4l3-3M14 10l3-3h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>';
    api.controls([{label:IC.undo,onClick:undo},api.hintBtn(),{label:mixIc+'<span class="jmj-n">'+shLeft+'</span>',id:"shuf",onClick:doShuffle}]);
    var sb0=api.button("shuf");sb0&&sb0.setAttribute("aria-label",T("mj_shuffle"));
    render();if(!findPair())later(stuck,300);
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("mahjong"):T("mahjong_tip"),3200)},500);
    return {fitEl:v3?v3.box:root,hint:hint,canHint:function(){return !done&&!!findPair()},destroy:function(){dead=true;v3&&v3.destroy();timers.forEach(clearTimeout);hideHand()}};
  }

  var css=document.createElement("style");css.textContent=[
".jmj.v3{perspective:none}.jmj.v3 .jmj-tray{padding:0;background:none!important;box-shadow:none!important;border:0!important}.jmj.v3 .jmj-tray::before,.jmj.v3 .jmj-tray::after,.jmj.v3 .jmj-t::before,.jmj.v3 .jmj-t::after{display:none!important}.jmj.v3 .jmj-tray,.jmj.v3 .jmj-b{transform:none!important;animation:none!important}.jmj.v3 .jmj-t{opacity:0!important;animation:none!important;transform:none!important}.jmj.v3 .jmj-t.gone{pointer-events:none}",
".jmj{display:flex;justify-content:center;user-select:none;-webkit-user-select:none;perspective:1000px}",
".jmj-tray{padding:14px;border-radius:26px;background:#2E9E6B;box-shadow:inset 0 0 0 8px #C79A5A,inset 0 0 0 11px #A67B40,0 14px 0 #7A5426,0 30px 26px #0e10164d;transform:rotateX(14deg);transform-origin:50% 100%}",
".jmj-b{position:relative;margin:6px}",
".jmj-t{position:absolute;padding:0;border:0;border-radius:7px;background:linear-gradient(160deg,#FFFDF6,#F5EBD3);cursor:pointer;",
"box-shadow:0 0 0 1px #D8C9A3 inset,var(--d) var(--d) 0 #CDBB8C,calc(var(--d) + 1px) calc(var(--d) + 2px) 0 #A08C5C,calc(var(--d) + 3px) calc(var(--d) + 6px) 6px #0e101640;transition:transform .14s,opacity .22s,filter .2s}",
".jmj-t svg{width:100%;height:100%;display:block;pointer-events:none}",
".jmj-t.lock{filter:brightness(.86) saturate(.8)}",
".jmj-t.sel{background:linear-gradient(160deg,#FFF3C4,#FFE08A);transform:translateY(-4px);box-shadow:0 0 0 3px #FFC533 inset,var(--d) var(--d) 0 #E0B84A,calc(var(--d) + 1px) calc(var(--d) + 2px) 0 #B98A1F,calc(var(--d) + 3px) calc(var(--d) + 8px) 8px #0e101650}",
".jmj-t.hl{animation:jmjHl .8s ease-in-out infinite}@keyframes jmjHl{50%{transform:translateY(-6px);filter:brightness(1.08)}}",
".jmj-t.gone{opacity:0;pointer-events:none;transform:scale(.6) translateY(-14px)}",
".jmj-t.pop{transition:transform .26s ease-out,opacity .26s}",
".jmj-t.shake{animation:jmjShake .32s}@keyframes jmjShake{25%,75%{transform:translateX(-4px)}50%{transform:translateX(4px)}}",
".jmj.mix .jmj-t:not(.gone){animation:jmjMix .45s ease-out}@keyframes jmjMix{40%{transform:scale(.86) rotate(-4deg)}}",
".jmj.win .jmj-tray{animation:jmjWin .6s ease-out}@keyframes jmjWin{50%{transform:rotateX(14deg) translateY(-10px)}}",
".controls [data-id=shuf]{position:relative}.jmj-n{position:absolute;right:3px;top:3px;min-width:17px;height:17px;border-radius:9px;font-size:12px!important;line-height:17px!important;background:#FF7A1A;color:#fff;font:800 12px/20px Manrope,system-ui,sans-serif}",
".controls [data-id=shuf].off{opacity:.5}",
".jmj-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:99999;animation:jmjTap 1.1s ease-in-out infinite}",
"@keyframes jmjTap{0%,100%{transform:translateY(0) scale(1)}45%{transform:translateY(8px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jmj-t,.jmj-hand,.jmj.win .jmj-tray,.jmj.mix .jmj-t{animation:none!important;transition:none}}"
  ].join("");document.head.appendChild(css);

  (function(){
    function cloud(x,y,w){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w/3)+'" rx="'+(w/6)+'" fill="#fff" opacity=".55"/>'}
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#9ED9B8"/>'+
      cloud(30,120,80)+cloud(286,160,64)+'<rect x="0" y="600" width="390" height="244" fill="#5DBB8E"/><rect x="0" y="772" width="390" height="72" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.mahjong=svg}catch(e){}
  })();

  var Game={id:"mahjong",accent:"#2e9e6b",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.mahjong=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="mahjong"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcMahjong={gen:gen,isFree:isFree,pairOrder:pairOrder};
})();
