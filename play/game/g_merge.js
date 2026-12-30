/* Joychest: «Слияние» (2048). Отдельный файл: грузится только при входе в игру (g=merge).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, rng, DAILY_L, IC.
   Уровень — цель (собрать плитку N), иногда с лимитом ходов, полем 3×3 или 5×5 и камнями.
   Новые плитки берутся из генератора с зерном уровня: у всех игроков одинаковая последовательность. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{merge_t:"Merge",merge_tag:"Swipe, merge, reach the goal",merge_goal:"Goal {0}",merge_moves:"Moves {0}",merge_left:"Moves left {0}",merge_stuck:"No moves left",merge_out:"Out of moves",merge_revive:"Clear 3 small tiles",merge_undo:"Undo",merge_tip:"Swipe: equal numbers merge into one"},
    ru:{merge_t:"Слияние",merge_tag:"Сдвигай, сливай, дойди до цели",merge_goal:"Цель {0}",merge_moves:"Ходы {0}",merge_left:"Осталось ходов {0}",merge_stuck:"Ходов не осталось",merge_out:"Ходы закончились",merge_revive:"Убрать 3 мелкие плитки",merge_undo:"Отмена",merge_tip:"Сдвигайте плитки: одинаковые числа сливаются"},
    uz:{merge_t:"Birlashtir",merge_tag:"Sur, birlashtir, maqsadga yet",merge_goal:"Maqsad {0}",merge_moves:"Yurishlar {0}",merge_left:"Qolgan yurish {0}",merge_stuck:"Yurish qolmadi",merge_out:"Yurishlar tugadi",merge_revive:"3 ta kichik plitkani olib tashla",merge_undo:"Bekor qilish",merge_tip:"Plitkalarni suring: bir xil sonlar birlashadi"},
    es:{merge_t:"Fusión",merge_tag:"Desliza, fusiona, llega a la meta",merge_goal:"Meta {0}",merge_moves:"Movimientos {0}",merge_left:"Quedan {0}",merge_stuck:"No hay movimientos",merge_out:"Sin movimientos",merge_revive:"Quitar 3 fichas pequeñas",merge_undo:"Deshacer",merge_tip:"Desliza: los números iguales se fusionan"},
    pt:{merge_t:"Fusão",merge_tag:"Deslize, junte, alcance a meta",merge_goal:"Meta {0}",merge_moves:"Jogadas {0}",merge_left:"Restam {0}",merge_stuck:"Sem jogadas",merge_out:"Acabaram as jogadas",merge_revive:"Remover 3 peças pequenas",merge_undo:"Desfazer",merge_tip:"Deslize: números iguais se juntam"},
    tr:{merge_t:"Birleştir",merge_tag:"Kaydır, birleştir, hedefe ulaş",merge_goal:"Hedef {0}",merge_moves:"Hamle {0}",merge_left:"Kalan hamle {0}",merge_stuck:"Hamle kalmadı",merge_out:"Hamleler bitti",merge_revive:"3 küçük taşı kaldır",merge_undo:"Geri al",merge_tip:"Kaydır: aynı sayılar birleşir"},
    de:{merge_t:"Verschmelzen",merge_tag:"Wischen, verschmelzen, Ziel erreichen",merge_goal:"Ziel {0}",merge_moves:"Züge {0}",merge_left:"Noch {0} Züge",merge_stuck:"Keine Züge mehr",merge_out:"Keine Züge übrig",merge_revive:"3 kleine Kacheln entfernen",merge_undo:"Zurück",merge_tip:"Wischen: gleiche Zahlen verschmelzen"},
    fr:{merge_t:"Fusion",merge_tag:"Glisse, fusionne, atteins l’objectif",merge_goal:"Objectif {0}",merge_moves:"Coups {0}",merge_left:"Reste {0} coups",merge_stuck:"Plus de coups",merge_out:"Plus de coups",merge_revive:"Retirer 3 petites tuiles",merge_undo:"Annuler",merge_tip:"Glisse : les nombres égaux fusionnent"},
    id:{merge_t:"Gabung",merge_tag:"Geser, gabungkan, capai target",merge_goal:"Target {0}",merge_moves:"Langkah {0}",merge_left:"Sisa {0} langkah",merge_stuck:"Tak ada langkah lagi",merge_out:"Langkah habis",merge_revive:"Hapus 3 ubin kecil",merge_undo:"Batal",merge_tip:"Geser: angka yang sama bergabung"},
    it:{merge_t:"Fusione",merge_tag:"Scorri, unisci, raggiungi l’obiettivo",merge_goal:"Obiettivo {0}",merge_moves:"Mosse {0}",merge_left:"Restano {0} mosse",merge_stuck:"Nessuna mossa possibile",merge_out:"Mosse finite",merge_revive:"Togli 3 tessere piccole",merge_undo:"Annulla",merge_tip:"Scorri: i numeri uguali si uniscono"},
    nl:{merge_t:"Samenvoegen",merge_tag:"Veeg, voeg samen, haal het doel",merge_goal:"Doel {0}",merge_moves:"Zetten {0}",merge_left:"Nog {0} zetten",merge_stuck:"Geen zetten meer",merge_out:"Zetten op",merge_revive:"3 kleine tegels weghalen",merge_undo:"Ongedaan",merge_tip:"Veeg: gelijke getallen smelten samen"},
    pl:{merge_t:"Łączenie",merge_tag:"Przesuwaj, łącz, dojdź do celu",merge_goal:"Cel {0}",merge_moves:"Ruchy {0}",merge_left:"Zostało ruchów: {0}",merge_stuck:"Brak ruchów",merge_out:"Koniec ruchów",merge_revive:"Usuń 3 małe płytki",merge_undo:"Cofnij",merge_tip:"Przesuwaj: takie same liczby się łączą"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);
  // Правила из паузы. Языки без своего текста берут английский.
  var HELP={"en": "Swipe to slide every tile. Two equal numbers merge into one that is twice as big. Reach the goal tile before the board fills up.", "ru": "Свайп сдвигает все плитки сразу. Две одинаковые сливаются в одну, вдвое больше. Соберите нужное число, пока на поле есть место.", "uz": "Svayp barcha plitkalarni birdaniga suradi. Ikkita bir xil son birlashib, ikki baravar katta bo‘ladi. Maydon to‘lib qolmasdan kerakli sonni yig‘ing.", "es": "Desliza para mover todas las fichas. Dos números iguales se fusionan en uno el doble de grande. Llega a la meta antes de que se llene el tablero.", "pt": "Deslize para mover todas as peças. Dois números iguais se juntam em um com o dobro do valor. Alcance a meta antes que o tabuleiro encha.", "id": "Geser untuk menggerakkan semua ubin. Dua angka yang sama bergabung menjadi dua kali lipat. Capai target sebelum papan penuh.", "tr": "Kaydırınca tüm taşlar birlikte hareket eder. İki eşit sayı birleşip iki katına çıkar. Tahta dolmadan hedef sayıya ulaş.", "hi": "स्वाइप से सभी टाइलें एक साथ खिसकती हैं। दो बराबर संख्याएँ मिलकर दोगुनी हो जाती हैं। बोर्ड भरने से पहले लक्ष्य तक पहुँचें।", "fil": "Mag-swipe para igalaw ang lahat ng tile. Nagsasama ang dalawang magkaparehong numero at nadodoble. Abutin ang target bago mapuno ang board.", "vi": "Vuốt để trượt mọi ô cùng lúc. Hai số giống nhau gộp thành một số gấp đôi. Đạt mục tiêu trước khi bàn đầy."};
  for(var H in STR)if(!STR[H].merge_help)STR[H].merge_help=HELP[H]||HELP.en;

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#b45309" stroke="#fff" stroke-width="3"/><rect x="11" y="11" width="19" height="19" rx="5" fill="#fde68a"/><rect x="34" y="11" width="19" height="19" rx="5" fill="#fb923c"/><rect x="11" y="34" width="19" height="19" rx="5" fill="#f97316"/><rect x="34" y="34" width="19" height="19" rx="5" fill="#fff7ed"/><text x="43.5" y="48" font-size="11" font-weight="800" text-anchor="middle" fill="#b45309" font-family="system-ui,sans-serif">2048</text></svg>';

  // Цвета плиток: светлые младшие, тёплые старшие; номер всегда подписан — цвет не единственный признак.
  var TILE={2:["#fff7ed","#7c2d12"],4:["#fde9c4","#7c2d12"],8:["#fdba74","#7c2d12"],16:["#fb923c","#fff"],32:["#f97316","#fff"],64:["#e8590c","#fff"],128:["#facc15","#713f12"],256:["#f59e0b","#fff"],512:["#84cc16","#fff"],1024:["#10b981","#fff"],2048:["#0ea5e9","#fff"],4096:["#6366f1","#fff"],8192:["#a855f7","#fff"]};
  function tileColor(v){return TILE[v]||["#1f2937","#fff"]}

  // ───────── Уровни ─────────
  // Норма ходов — сколько ходов нужно хотя бы, чтобы набрать цель: каждый ход добавляет плитку
  // в среднем на 2,2 (90 % двоек, 10 % четвёрок). Звёзды и лимит ходов считаются от неё.
  function minMoves(goal){return Math.ceil(goal/2.2)}
  var GOALS=[16,32,64,64,128,128,128,128,256,128];
  function plan(l){
    var d={N:4,goal:0,limit:0,rocks:0,demo:l===1};
    if(l<=GOALS.length)d.goal=GOALS[l-1];
    else if(l<=20)d.goal=256;
    else d.goal=l%4===0?256:512;                                       // на поле 4×4 цель не выше 512
    if(l===12||l===17||l===29)d.N=3;                                   // тесное поле
    if(d.N===3)d.goal=128;
    if(l>=15&&l%4===3&&d.N===4){d.rocks=1;d.goal=Math.min(d.goal,256)} // неподвижный камень (не на 3×3), цель не выше 256
    if(l>=25&&l%5===0){d.N=5;d.rocks=2;d.goal=l%20===0?2048:1024}      // большое поле: 1024, каждый 20-й — 2048
    if(l>=6&&l%3===0&&d.N!==5)d.limit=Math.ceil(minMoves(d.goal)*(d.goal>=256?2.1:1.9)); // лимит ходов: каждый третий уровень с 6-го
    return d;
  }
  function gen(l,seed){
    var d=plan(l),r=rng((seed>>>0)||(l*7919+13));
    d.seed=((seed>>>0)||(l*104729+7))>>>0;
    d.rockAt=[];
    // Камни — в углах: камень в середине поля 4×4 делает уровень почти непроходимым (проверено ботом).
    var corners=[0,d.N-1,d.N*(d.N-1),d.N*d.N-1];
    while(d.rockAt.length<d.rocks){var k=corners[Math.floor(r()*4)];if(d.rockAt.indexOf(k)<0)d.rockAt.push(k)}
    if(api_hard(l)&&d.limit)d.limit=Math.ceil(d.limit*0.85);
    return d;
  }
  function api_hard(l){return typeof isHard==="function"&&isHard(l)}

  // ───────── Логика поля ─────────
  // Поле — массив N×N: 0 пусто, -1 камень, иначе значение. Ход возвращает новое поле, очки и признак сдвига.
  function lines(N,dir){var out=[];for(var a=0;a<N;a++){var ln=[];for(var b=0;b<N;b++){var x,y;
    if(dir===0){x=b;y=a}else if(dir===1){x=N-1-b;y=a}else if(dir===2){x=a;y=b}else{x=a;y=N-1-b}ln.push(y*N+x)}out.push(ln)}return out}
  function slide(g,N,dir){
    var ng=g.slice(),moved=false,gain=0,merges=[],moves=[];
    lines(N,dir).forEach(function(ln){
      // камни делят линию на отрезки, внутри отрезка плитки сдвигаются к началу
      var seg=[];
      function flush(){if(!seg.length)return;var vals=seg.map(function(k){return g[k]}).filter(function(v){return v>0}),out=[],src=seg.filter(function(k){return g[k]>0}),i=0,p=0;
        while(i<vals.length){if(i+1<vals.length&&vals[i]===vals[i+1]){out.push(vals[i]*2);gain+=vals[i]*2;merges.push(seg[p]);moves.push([src[i],seg[p]],[src[i+1],seg[p]]);i+=2}else{out.push(vals[i]);moves.push([src[i],seg[p]]);i++}p++}
        seg.forEach(function(k,j){var v=out[j]||0;if(ng[k]!==v)moved=true;ng[k]=v});seg=[]}
      ln.forEach(function(k){if(g[k]===-1){flush()}else seg.push(k)});flush();
    });
    return {g:ng,moved:moved,gain:gain,merges:merges,moves:moves};
  }
  function canMove(g,N){for(var d=0;d<4;d++)if(slide(g,N,d).moved)return true;return false}
  function maxTile(g){var m=0;g.forEach(function(v){v>m&&(m=v)});return m}
  function empties(g){var e=[];g.forEach(function(v,k){v===0&&e.push(k)});return e}
  // Новая плитка: и клетка, и значение зависят от номера хода и зерна уровня — одинаково для всех игроков.
  function spawn(g,seed,step){var e=empties(g);if(!e.length)return -1;var r=rng((seed^(step*2654435761))>>>0);r();var k=e[Math.floor(r()*e.length)];g[k]=r()<0.9?2:4;return k}
  // Подсказка и бот: известная оценка поля для 2048 по линиям (строкам и столбцам): пустые клетки и возможные
  // слияния — плюс, «немонотонность» (крупные плитки не по краю) и сумма высоких степеней — минус. Камень — разрыв линии.
  function lineScore(rk){var sum=0,empty=0,merges=0,prev=0,cnt=0,ml=0,mr=0;
    for(var i=0;i<rk.length;i++){var r=rk[i];sum+=Math.pow(r,3.5);if(r===0)empty++;else{if(prev===r)cnt++;else if(cnt>0){merges+=1+cnt;cnt=0}prev=r}}
    if(cnt>0)merges+=1+cnt;
    for(var j=1;j<rk.length;j++){var a=Math.pow(rk[j-1],4),b=Math.pow(rk[j],4);if(rk[j-1]>rk[j])ml+=a-b;else mr+=b-a}
    return 270*empty+700*merges-47*Math.min(ml,mr)-11*sum}
  function score(g,N){var t=0;
    for(var a=0;a<N;a++){var row=[],col=[];for(var b=0;b<N;b++){var v=g[a*N+b],w=g[b*N+a];row.push(v>0?Math.log2(v):0);col.push(w>0?Math.log2(w):0)}t+=lineScore(row)+lineScore(col)}
    return t}
  // Ход для подсказки и бота: два хода вперёд с усреднением по клеткам, куда может выпасть новая плитка.
  function best(g,N,seed,step){
    function chance(t,depth){var e=empties(t);if(!e.length)return score(t,N);var lim=e.length>6?6:e.length,sum=0;
      for(var i=0;i<lim;i++){var k=e[Math.floor(i*e.length/lim)];t[k]=2;sum+=0.9*maxv(t,depth);t[k]=4;sum+=0.1*maxv(t,depth);t[k]=0}return sum/lim}
    function maxv(t,depth){if(depth<=0)return score(t,N);var b=-1e9;for(var d=0;d<4;d++){var m=slide(t,N,d);if(m.moved){var v=chance(m.g,depth-1);v>b&&(b=v)}}return b>-1e9?b:-1e6}
    var bd=-1,bs=-1e9;for(var d=0;d<4;d++){var m=slide(g,N,d);if(!m.moved)continue;var s=chance(m.g,1);if(s>bs){bs=s;bd=d}}return bd}

  // Анимация хода: плитки едут к месту, потом сливаются и появляется новая.
  var MOVE_MS=110;
  function create(st,api,d){
    var N=d.N,W=Math.min(Math.min(innerWidth,520)-48,420),gap=Math.max(6,Math.round(W*0.025)),cs=Math.floor((W-gap*(N+1))/N);
    var g=new Array(N*N).fill(0),moves=0,step=0,done=false,undoLeft=1,hist=[],reviveUsed=false,maxSeen=0,dead=false,timers=[];
    var calm=false;try{calm=matchMedia("(prefers-reduced-motion:reduce)").matches||/[?&]rm=1(&|$)/.test(location.search)}catch(x){}
    var MS=calm?0:MOVE_MS,lastGo=0;
    // Таймеры гаснут вместе с игрой: после выхода или перезапуска старая игра ничего не сохраняет.
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    d.rockAt.forEach(function(k){g[k]=-1});
    var sv=api.load();
    if(sv&&sv.g&&sv.g.length===N*N){g=sv.g;moves=sv.m||0;step=sv.s||0;undoLeft=sv.u!=null?sv.u:1;reviveUsed=!!sv.r}
    else{spawn(g,d.seed,step++);spawn(g,d.seed,step++)}
    maxSeen=maxTile(g);
    var size=gap+(cs+gap)*N,rad=Math.max(8,Math.round(cs*0.16));
    // Объёмный вид, если телефон тянет: кубики рисует сцена, а разметка остаётся прозрачной — для руки и стрелки подсказки.
    var v3=window.jc3dView?window.jc3dView("merge",st,{N:N,goal:d.goal,rocks:d.rockAt,calm:calm}):null;
    if(v3){size=v3.width;v3.box.insertAdjacentHTML("beforeend",'<div class="jcm v3" style="position:absolute;inset:0"></div>')}
    else st.innerHTML='<div class="jcm" style="width:'+size+'px;height:'+size+'px;--r:'+rad+'px"></div>';
    var root=v3?v3.box.lastChild:st.firstChild;
    var pos=function(k){return [gap+(k%N)*(cs+gap),gap+(k/N|0)*(cs+gap)]};
    for(var k=0;k<N*N;k++){var c=document.createElement("div"),p0=pos(k);c.className="jcm-c"+(g[k]===-1?" rock":"");
      c.style.cssText="left:"+p0[0]+"px;top:"+p0[1]+"px;width:"+cs+"px;height:"+cs+"px";root.appendChild(c)}
    var layer=document.createElement("div");layer.className="jcm-l";root.appendChild(layer);
    // Плитка — внешний слой едет (transform), внутренний пружинит при слиянии и появлении.
    var cellT={},settleT=0;
    function fontFor(v){return cs*(v<100?0.46:v<1000?0.38:v<10000?0.3:0.24)}
    function look(t){var c=tileColor(t.v);t.in.style.backgroundColor=c[0];t.in.style.color=c[1];t.in.style.fontSize=fontFor(t.v)+"px";t.in.textContent=t.v;
      t.in.classList.toggle("dark",c[1]!=="#fff");t.in.classList.toggle("hot",t.v*2===d.goal);t.in.classList.toggle("goal",t.v>=d.goal)}
    function place(t){var p=pos(t.k);t.el.style.transform="translate("+p[0]+"px,"+p[1]+"px)"}
    function mk(v,k,cls){var o=document.createElement("div");o.className="jcm-t";o.style.width=o.style.height=cs+"px";
      var i=document.createElement("div");i.className="jcm-ti"+(cls?" "+cls:"");o.appendChild(i);var t={v:v,k:k,el:o,in:i};look(t);place(t);layer.appendChild(o);return t}
    function bounce(el,cls){el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
    function rebuild(){if(v3){v3.set(g);return}if(settleT){clearTimeout(settleT);settleT=0}layer.innerHTML="";cellT={};g.forEach(function(v,k){v>0&&(cellT[k]=mk(v,k))})}
    function animate(m,fresh){
      if(v3){v3.move(m,g.slice(),fresh,MS);return}
      var next={},dying=[];
      m.moves.forEach(function(mv){var t=cellT[mv[0]];if(!t)return;t.k=mv[1];place(t);if(next[mv[1]]){dying.push(t);t.el.style.zIndex=0}else next[mv[1]]=t});
      cellT=next;
      settleT=setTimeout(function(){settleT=0;if(dead)return;
        dying.forEach(function(t){t.el.remove()});
        m.merges.forEach(function(k){var t=cellT[k];if(t){t.v=g[k];look(t);bounce(t.in,"pop")}});
        if(fresh>=0)cellT[fresh]=mk(g[fresh],fresh,"new");
        // сверка: если что-то разошлось с полем — перерисовываем без анимации
        for(var q=0;q<N*N;q++){var v=g[q]>0?g[q]:0,t=cellT[q];if((t?t.v:0)!==v){rebuild();break}}
      },MS);
    }
    function status(){
      var c=v3?v3.colors(d.goal):tileColor(d.goal),chip='<span class="jcm-g" style="background:'+c[0]+';color:'+c[1]+'">'+d.goal+'</span>',left=d.limit?d.limit-moves:0;
      api.status(T("merge_goal",chip)+" · "+(d.limit?'<span class="'+(left<=5?"jcm-low":"")+'">'+T("merge_left",'<b>'+left+'</b>')+'</span>':T("merge_moves",moves)));
      var ub=api.button("undo");ub&&(ub.disabled=!(undoLeft>0&&hist.length));
    }
    function save(){api.save({g:g,m:moves,s:step,u:undoLeft,r:reviveUsed})}
    function stars(){var mm=minMoves(d.goal);return moves<=Math.ceil(mm*1.25)?3:moves<=Math.ceil(mm*1.6)?2:1}
    function win(){done=true;api.sfx("win");api.buzz([20,30,40]);
      later(function(){if(v3){v3.crown();return}root.classList.add("win");var t=null;for(var q in cellT)if(cellT[q].v>=d.goal)t=cellT[q];t&&bounce(t.in,"crown")},MS+20);
      api.arm(stars());later(function(){api.win(stars())},MS+750)}
    // Обучение: проиграть нельзя — если поле забилось, убираем три младшие плитки.
    function clearSmall(n){var ks=[];g.forEach(function(v,k){v>0&&ks.push(k)});ks.sort(function(a,b){return g[a]-g[b]});ks.slice(0,n).forEach(function(k){g[k]=0})}
    function stuck(){
      if(d.demo){later(function(){clearSmall(3);rebuild();status();save()},MS+250);return}
      done=true;var near=maxTile(g)*2>=d.goal;
      later(function(){bounce(root,"shake");api.sfx("bad");api.buzz(40)},MS+20);
      later(function(){api.lose(d.limit&&moves>=d.limit?T("merge_out"):T("merge_stuck"),{
        near:near?T("merge_stuck"):null,
        undo:undoLeft>0&&hist.length?function(){done=false;doUndo()}:null,
        revive:reviveUsed?null:function(){reviveUsed=true;done=false;clearSmall(3);if(d.limit)moves=Math.max(0,moves-5);rebuild();status();save()},
        reviveLabel:T("merge_revive")})},MS+480);
    }
    function go(dir){
      if(done)return;
      if(settleT||v3&&Date.now()-lastGo<MS+40)rebuild();          // быстрый свайп: прошлый ход дорисовываем сразу
      var m=slide(g,N,dir);if(!m.moved){api.buzz(8);v3&&v3.nudge(dir);root.classList.remove("nudge0","nudge1","nudge2","nudge3","shake");bounce(root,"nudge"+dir);return}
      api.play();
      lastGo=Date.now();
      hist.push({g:g.slice(),m:moves,s:step});if(hist.length>20)hist.shift();
      g=m.g;moves++;
      var fresh=spawn(g,d.seed,step++);
      m.merges.length?(api.sfx("note",Math.min(9,Math.log2(maxTile(g))-1)),api.buzz(10)):api.sfx("move");
      var mx=maxTile(g);
      if(mx>maxSeen){maxSeen=mx;if(mx>=32)window.jcEv&&jcEv("merge_tile",{tile:mx,level:api.level,moves:moves})}
      animate(m,fresh);status();save();
      if(mx>=d.goal)return win();
      if(d.limit&&moves>=d.limit)return stuck();
      if(!canMove(g,N))return stuck();
    }
    function doUndo(){if(done||undoLeft<=0||!hist.length)return;var h=hist.pop();g=h.g;moves=h.m;step=h.s;undoLeft--;api.sfx("tap");rebuild();status();save()}
    // Свайп по всему экрану игры: ход срабатывает уже на ходу пальца, не дожидаясь отпускания. Стрелки и WASD — с клавиатуры.
    var sx=0,sy=0,act=false;
    function dirOf(dx,dy){return Math.abs(dx)>Math.abs(dy)?(dx<0?0:1):(dy<0?2:3)}
    function pd(e){if(done||(e.target.closest&&e.target.closest("button,.jcmodal,.modal")))return;act=true;sx=e.clientX;sy=e.clientY}
    function pm(e){if(!act)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<30)return;act=false;hideHand();go(dirOf(dx,dy))}
    function pu(e){if(!act)return;act=false;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<18)return;hideHand();go(dirOf(dx,dy))}
    function pc(){act=false}
    var area=st.closest(".screen")||st;
    area.addEventListener("pointerdown",pd);window.addEventListener("pointermove",pm);window.addEventListener("pointerup",pu);window.addEventListener("pointercancel",pc);
    function kd(e){var m={ArrowLeft:0,ArrowRight:1,ArrowUp:2,ArrowDown:3,a:0,d:1,w:2,s:3}[e.key];if(m!=null&&!e.repeat){e.preventDefault();hideHand();go(m)}}
    window.addEventListener("keydown",kd);
    // Обучение: рука показывает свайп в сторону, где плитки сольются.
    var hand=null,handT=0;
    function hideHand(){if(hand){clearInterval(handT);hand.remove();hand=null}}
    if(d.demo&&moves===0){hand=document.createElement("div");hand.className="jcm-hand";hand.innerHTML="<svg viewBox=\"0 0 40 48\" width=\"1em\" height=\"1.2em\" aria-hidden=\"true\"><path d=\"M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z\" fill=\"#fff\" stroke=\"#262A6B\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M22 20v8M28 22v7\" stroke=\"#262A6B\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg>";root.appendChild(hand);
      var dir=best(g,N,d.seed,step),dx=[-1,1,0,0][dir<0?0:dir],dy=[0,0,-1,1][dir<0?0:dir],ph=0;
      handT=setInterval(function(){ph=(ph+1)%2;var cx=size/2-16+(ph?dx*size*0.28:0),cy=size/2-12+(ph?dy*size*0.28:0);hand.style.left=cx+"px";hand.style.top=cy+"px";hand.style.opacity=ph?1:.35},600)}
    function hint(){if(done)return false;if(settleT)rebuild();var dir=best(g,N,d.seed,step);if(dir<0)return false;
      var old=root.querySelector(".jcm-arrow");old&&old.remove();
      var ar=document.createElement("div");ar.className="jcm-arrow d"+dir;ar.innerHTML='<span>'+["←","→","↑","↓"][dir]+'</span>';root.appendChild(ar);later(function(){ar.remove()},1600)}
    api.controls([{label:IC.undo+" "+T("merge_undo"),id:"undo",onClick:doUndo},api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    rebuild();status();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("merge"):T("merge_tag"),3200)},500);
    return {fitEl:v3?v3.box:root,hint:hint,canHint:function(){return !done&&canMove(g,N)},destroy:function(){dead=true;timers.forEach(clearTimeout);settleT&&clearTimeout(settleT);hideHand();v3&&v3.destroy();
      area.removeEventListener("pointerdown",pd);window.removeEventListener("pointermove",pm);window.removeEventListener("pointerup",pu);window.removeEventListener("pointercancel",pc);window.removeEventListener("keydown",kd)}};
  }

  var css=document.createElement("style");css.textContent=[
".jcm{position:relative;border-radius:22px;background:linear-gradient(170deg,#b8723a,#8a4a1f 55%,#6f3a17);box-shadow:0 16px 34px #4a1d0a55,0 3px 0 #5a2e10,inset 0 2px 0 #ffffff40,inset 0 -4px 0 #00000030;touch-action:none;user-select:none;-webkit-user-select:none}",
".jcm.v3{background:none;box-shadow:none;animation:none!important}.jcm.v3::before,.jcm.v3 .jcm-c,.jcm.v3 .jcm-l{display:none}",
".jcm::before{content:'';position:absolute;inset:0;border-radius:inherit;background:repeating-linear-gradient(92deg,#ffffff00 0 22px,#ffffff0c 22px 26px,#00000008 26px 40px);pointer-events:none}",
".jcm-c{position:absolute;border-radius:var(--r);background:#3b1a0833;box-shadow:inset 0 3px 6px #00000038,0 1px 0 #ffffff1f}",
".jcm-c.rock{background:radial-gradient(circle at 34% 28%,#a8a29e,#78716c 45%,#44403c 100%);box-shadow:inset 0 -5px 0 #0000004d,inset 0 3px 0 #ffffff33,0 3px 6px #0004}",
".jcm-c.rock::after{content:'';position:absolute;left:22%;top:58%;width:30%;height:8%;border-radius:9px;background:#0000002e;transform:rotate(-14deg)}",
".jcm-l{position:absolute;inset:0}",
".jcm-t{position:absolute;left:0;top:0;z-index:1;transition:transform "+MOVE_MS+"ms cubic-bezier(.25,.8,.35,1);will-change:transform}",
".jcm-ti{width:100%;height:100%;border-radius:var(--r);display:flex;align-items:center;justify-content:center;font-weight:900;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.03em;",
"background-image:linear-gradient(180deg,#ffffff59 0,#ffffff00 46%,#00000000 72%,#0000001f 100%);box-shadow:0 3px 0 #00000033,0 7px 12px #0000002e,inset 0 -3px 0 #00000014,inset 0 2px 0 #ffffff66;text-shadow:0 1px 2px #00000033}",
".jcm-ti.dark{text-shadow:0 1px 0 #ffffff80}",
".jcm-ti.hot{box-shadow:0 3px 0 #00000033,0 7px 12px #0000002e,inset 0 -3px 0 #00000014,inset 0 2px 0 #ffffff66,0 0 0 3px #fff7,0 0 16px 2px #fde04799}",
".jcm-ti.goal{box-shadow:0 3px 0 #00000033,0 0 0 3px #fff,0 0 24px 6px #fde047}",
".jcm-ti.new{animation:jcmNew .18s ease-out both}",".jcm-ti.pop{animation:jcmPop .2s ease-out}",".jcm-ti.crown{animation:jcmCrown .7s cubic-bezier(.34,1.56,.64,1)}",
"@keyframes jcmNew{from{transform:scale(.2);opacity:0}to{transform:scale(1);opacity:1}}",
"@keyframes jcmPop{0%{transform:scale(1)}45%{transform:scale(1.18)}100%{transform:scale(1)}}",
"@keyframes jcmCrown{0%{transform:scale(1)}40%{transform:scale(1.35) rotate(-6deg)}70%{transform:scale(1.1) rotate(3deg)}100%{transform:scale(1.15)}}",
".jcm.win .jcm-ti:not(.goal){opacity:.55;transition:opacity .4s}",
".jcm.shake{animation:jcmShake .4s}","@keyframes jcmShake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}",
".jcm.nudge0{animation:jcmN0 .18s}.jcm.nudge1{animation:jcmN1 .18s}.jcm.nudge2{animation:jcmN2 .18s}.jcm.nudge3{animation:jcmN3 .18s}",
"@keyframes jcmN0{50%{transform:translateX(-4px)}}@keyframes jcmN1{50%{transform:translateX(4px)}}@keyframes jcmN2{50%{transform:translateY(-4px)}}@keyframes jcmN3{50%{transform:translateY(4px)}}",
".jcm-g{display:inline-flex;align-items:center;justify-content:center;min-width:1.9em;padding:0 .35em;height:1.5em;border-radius:.45em;font-weight:900;vertical-align:-.12em;box-shadow:inset 0 -2px 0 #0000001f,0 1px 2px #0003}",
".jcm-low{color:#dc2626;font-weight:800}",
".jcm-hand{position:absolute;line-height:1;filter:drop-shadow(0 3px 4px #0005);font-size:34px;transition:left .5s,top .5s,opacity .3s;pointer-events:none;z-index:3}",
".jcm-arrow{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;z-index:3}",
".jcm-arrow span{display:flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:50%;background:#ffffffe6;color:#c2410c;font-size:60px;font-weight:900;box-shadow:0 8px 24px #0005;animation:jcmArrow .8s ease-in-out 2}",
".jcm-arrow.d0 span{--dx:-14px;--dy:0}.jcm-arrow.d1 span{--dx:14px;--dy:0}.jcm-arrow.d2 span{--dx:0;--dy:-14px}.jcm-arrow.d3 span{--dx:0;--dy:14px}",
"@keyframes jcmArrow{0%,100%{transform:translate(0,0)}50%{transform:translate(var(--dx),var(--dy))}}",
"@media (prefers-reduced-motion:reduce){.jcm-t{transition:none}.jcm-ti,.jcm,.jcm-arrow span{animation:none!important}}"
  ].join("");document.head.appendChild(css);

  // Фон: тёплый вечер над деревянным столом, в воздухе плавают плитки с числами. Портрет 390×844, как у остальных фонов.
  (function(){
    function tile(x,y,s,rot,v,fill,tc,op,dur){
      var a=dur?'<animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -10;0 0" dur="'+dur+'s" repeatCount="indefinite"/>':'';
      return '<g transform="translate('+x+' '+y+') rotate('+rot+')" opacity="'+op+'"><g>'+a+'<rect x="'+(-s/2)+'" y="'+(-s/2+4)+'" width="'+s+'" height="'+s+'" rx="'+(s*0.2)+'" fill="#7c2d12" opacity=".18"/>'+
        '<rect x="'+(-s/2)+'" y="'+(-s/2)+'" width="'+s+'" height="'+s+'" rx="'+(s*0.2)+'" fill="'+fill+'"/><rect x="'+(-s/2)+'" y="'+(-s/2)+'" width="'+s+'" height="'+(s*0.45)+'" rx="'+(s*0.2)+'" fill="#fff" opacity=".22"/>'+
        '<text y="'+(s*0.15)+'" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="'+(s*(String(v).length>2?0.34:0.44))+'" fill="'+tc+'">'+v+'</text></g></g>'}
    var planks="";for(var i=0;i<4;i++)planks+='<rect x="0" y="'+(772+i*19)+'" width="390" height="18" fill="'+(i%2?"#9a5a2c":"#a8653a")+'"/>';
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="mgs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3df"/><stop offset=".55" stop-color="#ffe0b8"/><stop offset="1" stop-color="#fdba74"/></linearGradient>'+
      '<radialGradient id="mgl" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff7ed"/><stop offset="1" stop-color="#fff7ed" stop-opacity="0"/></radialGradient></defs>'+
      '<rect width="390" height="844" fill="url(#mgs)"/><circle cx="300" cy="190" r="120" fill="url(#mgl)"/><circle cx="300" cy="190" r="40" fill="#fde68a" opacity=".75"/>'+
      '<path d="M0 690 Q 100 660 200 684 T 390 672 V844 H0Z" fill="#f59e0b" opacity=".18"/>'+
      tile(42,168,40,-12,2,"#fff7ed","#7c2d12",.75,6)+tile(118,214,28,9,4,"#fde9c4","#7c2d12",.55,0)+tile(348,198,36,-8,8,"#fdba74","#7c2d12",.55,7)+
      tile(44,728,40,10,64,"#e8590c","#fff",.6,8)+tile(340,724,48,-8,128,"#facc15","#713f12",.7,6.5)+tile(196,742,30,4,256,"#f59e0b","#fff",.45,0)+tile(122,698,24,-14,16,"#fb923c","#fff",.4,0)+
      planks+'<rect x="0" y="768" width="390" height="5" fill="#7c4419"/></svg>';
    try{if(typeof BG!=="undefined")BG.merge=svg}catch(e){}
  })();

  var Game={id:"merge",accent:"#ea580c",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.merge=9;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="merge"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  // Для проверки ботом (tools/games/shots): логика без экрана.
  window.__jcMerge={gen:gen,slide:slide,spawn:spawn,best:best,canMove:canMove,maxTile:maxTile,minMoves:minMoves};
})();
