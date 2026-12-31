/* Joychest: «Стопка». Отдельный файл: грузится только при входе в игру (g=stack).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, rng, DAILY_L, IC.
   Блок ездит над башней, касание роняет его, всё, что свисает, отрезается. Цель уровня — башня высотой N.
   Вид — объёмные блоки (передняя, верхняя и боковая грани) по макету «Новые игры: дизайн».
   Движение считается по времени, а не по кадрам: на медленном телефоне блок там же, где на быстром. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{stack_t:"Stack",stack_tag:"Tap to drop, build the tower",stack_help:"A block slides above the tower. Tap anywhere to drop it: whatever hangs over the edge is cut off. Land it exactly to keep its width. Reach the target height.",stack_floor:"Floor {0} / {1}",stack_perfect:"Perfect ×{0}",stack_miss:"Missed the tower",stack_revive:"Half a block back",stack_slow:"Slower for 3 blocks",stack_tip:"Tap the screen — the block drops onto the tower"},
    ru:{stack_t:"Стопка",stack_tag:"Коснись — блок упадёт, строй башню",stack_help:"Блок ездит над башней. Коснись экрана — блок упадёт, всё, что свисает, отрежется. Попадёшь точно — ширина сохранится. Построй башню нужной высоты.",stack_floor:"Этаж {0} / {1}",stack_perfect:"Идеально ×{0}",stack_miss:"Мимо башни",stack_revive:"Вернуть полблока",stack_slow:"Медленнее на 3 блока",stack_tip:"Коснись экрана — блок упадёт на башню"},
    uz:{stack_t:"Minora",stack_tag:"Bos — blok tushadi, minora qur",stack_help:"Blok minora ustida yuradi. Ekranga bosing — blok tushadi, chetdan oshgani kesiladi. Aniq tushirsangiz, eni saqlanadi. Kerakli balandlikdagi minorani quring.",stack_floor:"Qavat {0} / {1}",stack_perfect:"Aniq ×{0}",stack_miss:"Minoradan o‘tib ketdi",stack_revive:"Yarim blokni qaytarish",stack_slow:"3 blok sekinroq",stack_tip:"Ekranga bosing — blok minoraga tushadi"},
    es:{stack_t:"Torre",stack_tag:"Toca para soltar, construye la torre",stack_help:"Un bloque se desliza sobre la torre. Toca para soltarlo: lo que sobresale se corta. Si aciertas justo, conserva su ancho. Llega a la altura objetivo.",stack_floor:"Piso {0} / {1}",stack_perfect:"Perfecto ×{0}",stack_miss:"Fuera de la torre",stack_revive:"Recuperar medio bloque",stack_slow:"Más lento 3 bloques",stack_tip:"Toca la pantalla: el bloque cae sobre la torre"},
    pt:{stack_t:"Torre",stack_tag:"Toque para soltar, monte a torre",stack_help:"Um bloco desliza sobre a torre. Toque para soltá-lo: o que sobra para fora é cortado. Acertando em cheio, a largura se mantém. Alcance a altura pedida.",stack_floor:"Andar {0} / {1}",stack_perfect:"Perfeito ×{0}",stack_miss:"Fora da torre",stack_revive:"Recuperar meio bloco",stack_slow:"Mais devagar por 3 blocos",stack_tip:"Toque na tela: o bloco cai na torre"},
    tr:{stack_t:"Kule",stack_tag:"Dokun, bırak, kuleyi yükselt",stack_help:"Bir blok kulenin üstünde kayar. Bırakmak için dokun: taşan kısım kesilir. Tam isabette genişlik korunur. Hedef yüksekliğe ulaş.",stack_floor:"Kat {0} / {1}",stack_perfect:"Kusursuz ×{0}",stack_miss:"Kuleyi ıskaladın",stack_revive:"Yarım bloğu geri al",stack_slow:"3 blok yavaş",stack_tip:"Ekrana dokun — blok kuleye düşer"},
    de:{stack_t:"Stapel",stack_tag:"Tippen, fallen lassen, Turm bauen",stack_help:"Ein Block gleitet über dem Turm. Tippe, um ihn fallen zu lassen: Was übersteht, wird abgeschnitten. Genau getroffen bleibt die Breite. Erreiche die Zielhöhe.",stack_floor:"Etage {0} / {1}",stack_perfect:"Perfekt ×{0}",stack_miss:"Turm verfehlt",stack_revive:"Halben Block zurück",stack_slow:"3 Blöcke langsamer",stack_tip:"Tippe auf den Bildschirm — der Block fällt auf den Turm"},
    fr:{stack_t:"Pile",stack_tag:"Touchez pour lâcher, montez la tour",stack_help:"Un bloc glisse au-dessus de la tour. Touchez pour le lâcher : ce qui dépasse est coupé. Pile au bon endroit, il garde sa largeur. Atteignez la hauteur visée.",stack_floor:"Étage {0} / {1}",stack_perfect:"Parfait ×{0}",stack_miss:"À côté de la tour",stack_revive:"Récupérer un demi-bloc",stack_slow:"Plus lent sur 3 blocs",stack_tip:"Touchez l’écran : le bloc tombe sur la tour"},
    id:{stack_t:"Tumpuk",stack_tag:"Ketuk untuk jatuhkan, bangun menara",stack_help:"Balok bergeser di atas menara. Ketuk untuk menjatuhkannya: bagian yang menjorok terpotong. Tepat sasaran, lebarnya tetap. Capai tinggi target.",stack_floor:"Lantai {0} / {1}",stack_perfect:"Sempurna ×{0}",stack_miss:"Meleset dari menara",stack_revive:"Kembalikan setengah balok",stack_slow:"Lebih lambat 3 balok",stack_tip:"Ketuk layar — balok jatuh ke menara"},
    it:{stack_t:"Pila",stack_tag:"Tocca per far cadere, alza la torre",stack_help:"Un blocco scorre sopra la torre. Tocca per farlo cadere: ciò che sporge viene tagliato. Se centri, la larghezza resta. Raggiungi l’altezza richiesta.",stack_floor:"Piano {0} / {1}",stack_perfect:"Perfetto ×{0}",stack_miss:"Fuori dalla torre",stack_revive:"Recupera mezzo blocco",stack_slow:"Più lento per 3 blocchi",stack_tip:"Tocca lo schermo: il blocco cade sulla torre"},
    nl:{stack_t:"Stapel",stack_tag:"Tik om te laten vallen, bouw de toren",stack_help:"Een blok schuift boven de toren. Tik om het te laten vallen: wat uitsteekt wordt afgesneden. Precies raak houdt de breedte. Haal de doelhoogte.",stack_floor:"Verdieping {0} / {1}",stack_perfect:"Perfect ×{0}",stack_miss:"Naast de toren",stack_revive:"Half blok terug",stack_slow:"3 blokken trager",stack_tip:"Tik op het scherm — het blok valt op de toren"},
    pl:{stack_t:"Wieża",stack_tag:"Dotknij, upuść, buduj wieżę",stack_help:"Klocek sunie nad wieżą. Dotknij, aby go upuścić: to, co wystaje, zostaje odcięte. Trafisz idealnie — szerokość zostaje. Osiągnij wymaganą wysokość.",stack_floor:"Piętro {0} / {1}",stack_perfect:"Idealnie ×{0}",stack_miss:"Obok wieży",stack_revive:"Odzyskaj pół klocka",stack_slow:"Wolniej przez 3 klocki",stack_tip:"Dotknij ekranu — klocek spadnie na wieżę"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#8fcfe6" stroke="#fff" stroke-width="3"/>'+
    '<path d="M14 46h30l6-6H20z" fill="#9ccbff"/><rect x="14" y="46" width="30" height="8" fill="#2457e6"/><path d="M44 46l6-6v8l-6 6z" fill="#16389a"/>'+
    '<path d="M17 37h26l6-6H23z" fill="#ffe08a"/><rect x="17" y="37" width="26" height="9" fill="#ffc533"/><path d="M43 37l6-6v9l-6 6z" fill="#c9960f"/>'+
    '<path d="M19 28h22l6-6H25z" fill="#ff9d94"/><rect x="19" y="28" width="22" height="9" fill="#ff5a4e"/><path d="M41 28l6-6v9l-6 6z" fill="#d9433a"/>'+
    '<rect x="8" y="12" width="20" height="8" fill="#ff7a1a"/><path d="M8 12l5-5h20l-5 5z" fill="#ffb27a"/><path d="M28 12l5-5v8l-5 5z" fill="#d9600a"/></svg>';

  // Палитра блоков: лицо, верх (светлее), бок (темнее) — как на макете.
  var PAL=[["#2457E6","#7C9CF2","#16389A"],["#FFC533","#FFE08A","#C08A0C"],["#FF5A4E","#FF9D94","#B8332A"],["#5FBF33","#A9DF86","#3E7A1C"],["#FF7A1A","#FFB27A","#B14D08"],["#8450E0","#B99AF5","#4F2AA0"],["#17AFC9","#8FE8F2","#0B6E82"]];

  // ───────── Уровни ─────────
  // Скорость — доля ширины поля в секунду. Цель — высота башни.
  function plan(l){
    var d={goal:5,speed:0.45,width:0.62,wind:0,alt:false,demo:l===1};
    if(l===1)return d;
    if(l<=10){d.goal=6+Math.round((l-1)*1.5);d.speed=0.5+(l-2)*0.045;return d}
    d.goal=Math.min(30,16+Math.floor((l-10)/2));d.speed=Math.min(1.25,0.88+(l-10)*0.012);
    d.alt=l>=11;                                         // блок выезжает то слева, то справа
    if(l>=14&&l%3===2)d.wind=0.35;                       // «ветер»: скорость меняется на ходу
    if(l>=18&&l%4===0)d.width=0.46;                      // узкий стартовый блок
    return d;
  }
  function gen(l,seed){
    var d=plan(l);
    if(seed!=null&&!window.jcMode){                      // задача дня: одинаковые скорости для всех, цель — 15 этажей
      var r=rng(seed>>>0);d.goal=15;d.speed=0.7+r()*0.2;d.alt=true;d.wind=r()<0.5?0.25:0;d.width=0.6;d.demo=false;
      if(l<=8){d.goal=12;d.speed-=0.15;d.wind=0;d.width=0.62}   // с 1.0.8 задача дня легче
    }else if(typeof isHard==="function"&&isHard(l)&&l>1){d.speed*=1.12}
    d.seed=(seed!=null?seed:l*7919+31)>>>0;
    return d;
  }

  // ───────── Игра ─────────
  function create(st,api,d){
    var calm=false;try{calm=matchMedia("(prefers-reduced-motion:reduce)").matches||/[?&]rm=1(&|$)/.test(location.search)}catch(x){}
    var W=Math.min(Math.min(innerWidth,520)-40,340),H=Math.round(W*1.5),BH=Math.round(W*0.1),DEP=Math.round(BH*0.48);
    var base=Math.round(W*0.78),bx=(W-base)/2-DEP/2;
    // Башня: [{x,w}] в пикселях поля, снизу вверх. Нулевой — плита.
    var tower=[{x:bx,w:base,c:-1}],cur=null,perfect=0,streak=0,best=0,done=false,dead=false,slowLeft=0,revived=false,startAt=Date.now();
    var frames=0,frameT0=0,fps=60,raf=0,timers=[];
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    // Верхний блок не у́же доли k от стартового; не выезжает за края стартового.
    function widen(k){var a=tower[1]||tower[0],top=tower[tower.length-1],w=Math.min(a.w,Math.max(top.w,a.w*k));if(tower.length<2||w<=top.w)return;
      top.x=Math.max(a.x,Math.min(a.x+a.w-w,top.x+top.w/2-w/2));top.w=w}
    var sv=api.load();
    // Башня сохранена в точках экрана: на экране другой ширины пересчитываем, испорченную (нулевое окно) не берём.
    if(sv&&sv.t){var zk=sv.W>0?W/sv.W:1;if(Math.abs(zk-1)>0.002)sv.t.forEach(function(b){b.x*=zk;b.w*=zk});
      if(!sv.t.every(function(b,i){return b&&isFinite(b.x)&&b.w>=1&&b.w<=W&&b.x>-W/2&&b.x<W}))sv=null}
    if(sv&&sv.t&&sv.t.length>1){tower=sv.t;perfect=sv.p||0;streak=sv.s||0;revived=!!sv.r;
      // Сохранение с почти исчезнувшим верхом на первых уровнях (до 1.0.7 промах возвращал его же) — расширяем.
      if(api.level<=3&&!api.daily&&!window.jcMode)widen(0.3)}
    else{var w0=Math.round(W*d.width);tower.push({x:(W-w0)/2-DEP/2,w:w0,c:0})}
    st.innerHTML='<div class="jcs" style="width:'+W+'px;height:'+H+'px"><div class="jcs-cam"></div><div class="jcs-badge"></div></div>';
    var root=st.firstChild,cam=root.firstChild,badge=root.lastChild;
    function face(b,i){var p=b.c<0?["#8B93A1","#B5BCC8","#5E6673"]:PAL[b.c%PAL.length];
      return '<div class="jcs-b'+(b.c<0?" base":"")+(b.pf&&i===tower.length-1?" pf":"")+'" style="--n:'+(b.c%3===1?"#0000002e":"#FFF1B0")+';left:'+b.x+'px;bottom:'+(i*BH)+'px;width:'+b.w+'px;height:'+BH+'px;--f:'+p[0]+';--t:'+p[1]+';--s:'+p[2]+';--d:'+DEP+'px"><i class="t"></i><i class="s"></i></div>'}
    function camY(){return Math.max(0,(tower.length+1)*BH-H*0.62)}
    function draw(){cam.innerHTML=tower.map(face).join("");cam.style.transform="translateY("+camY()+"px)";moverEl=null}
    var moverEl=null;
    function newBlock(){
      var top=tower[tower.length-1],n=tower.length,fromRight=d.alt&&n%2===0;
      cur={x:fromRight?W-top.w*0.15:-top.w*0.85,w:top.w,c:(n-1),dir:fromRight?-1:1,t0:performance.now()};cur.x0=cur.x;
      moverEl=document.createElement("div");moverEl.innerHTML=face(cur,n);moverEl=moverEl.firstChild;moverEl.classList.add("mv");moverEl.insertAdjacentHTML("beforeend",'<em></em>');cam.appendChild(moverEl);
    }
    // Положение блока в момент t: туда-обратно между краями, скорость — доля ширины в секунду.
    function posAt(t){
      var sp=d.speed*W*(slowLeft>0?0.55:1),dt=(t-cur.t0)/1000,lo=-cur.w*0.85,hi=W-cur.w*0.15,span=hi-lo;
      var s=sp*dt;if(d.wind)s+=d.wind*W*0.18*Math.sin(dt*2.1+cur.c);
      s=Math.max(0,s);var m=s%(2*span),off=m<span?m:2*span-m;
      return cur.dir>0?lo+off:hi-off;
    }
    // Пока открыто окно (пауза, правила), блок стоит на месте и потом едет с той же точки.
    var overs=document.getElementsByClassName("overlay"),lastT=0,rafN=0,intN=0,tapN=0,tapAt=0,idleT=0,why="";
    function covered(){for(var i=0;i<overs.length;i++)if(overs[i].isConnected&&overs[i].getClientRects().length)return true;return false}
    // Блок двигаем сдвигом слоя, а не координатой: его ведёт видеочип, поле не перерисовывается.
    function put(x){cur.x=x;moverEl.style.transform="translate3d("+(x-cur.x0).toFixed(2)+"px,0,0)"}
    function move(t){
      var dt=lastT?t-lastT:0;lastT=t;if(done)return;
      // Блока нет дольше полутора секунд, хотя уровень идёт, — ставим новый: игра не должна ждать вечно.
      if(!cur||!moverEl||!moverEl.isConnected){idleT+=Math.min(dt,200);if(idleT>1500){idleT=0;why="respawn";if(moverEl)moverEl.remove();moverEl=null;newBlock()}return}
      idleT=0;
      if(dt>1000||covered()){cur.t0+=dt;return}
      put(posAt(t));
    }
    // Запасной ход: если телефон перестал присылать кадры (энергосбережение, возврат из рекламы), блок двигает таймер.
    var guard=setInterval(function(){intN++;var t=performance.now();if(!dead&&t-lastT>120)move(t)},33);
    function tick(t){
      if(dead)return;raf=requestAnimationFrame(tick);rafN++;t=performance.now();
      frames++;if(!frameT0)frameT0=t;else if(t-frameT0>1000){fps=frames*1000/(t-frameT0);frames=0;frameT0=t}
      move(t);
    }
    function status(){api.status(T("stack_floor","<b>"+(tower.length-1)+"</b>",d.goal)+(streak>1?' · <span class="jcs-pf">'+T("stack_perfect",streak)+"</span>":""))}
    function save(){api.save({t:tower,p:perfect,s:streak,r:revived,W:W})}
    function flash(text){badge.textContent=text;badge.classList.remove("on");void badge.offsetWidth;badge.classList.add("on")}
    function chip(x,w,i,side){ // отрезанный кусок падает и крутится
      if(calm||w<2)return;var b=document.createElement("div");b.innerHTML=face({x:x,w:w,c:cur.c},i);b=b.firstChild;b.classList.add("cut",side<0?"l":"r");cam.appendChild(b);later(function(){b.remove()},900)}
    function drop(t){
      if(done||!cur)return;hideHand();
      cur.x=posAt(t||performance.now());
      var top=tower[tower.length-1],l=Math.max(cur.x,top.x),r=Math.min(cur.x+cur.w,top.x+top.w),ov=r-l,i=tower.length;
      if(moverEl){moverEl.remove();moverEl=null}
      // Полоска тоньше 3% поля — уже промах: по ней всё равно не попасть.
      if(ov<=W*0.03){
        // Обучение: первые промахи прощаются — блок едет заново.
        if(d.demo){api.toast(T("stack_tip"),1800);newBlock();return}
        chip(cur.x,cur.w,i,cur.x<top.x?-1:1);cur=null;api.sfx("lose");return miss();
      }
      var tol=W*(fps<40?0.06:0.04),nb;
      if(Math.abs(cur.x-top.x)<tol){
        nb={x:top.x,w:top.w,c:cur.c,pf:1};perfect++;streak++;best=Math.max(best,streak);
        var full=tower[1].w;if(streak%5===0&&nb.w<full){var g=Math.min(full-nb.w,W*0.06);nb.x-=g/2;nb.w+=g}
        api.sfx("note",Math.min(7,streak));api.buzz(12);flash(T("stack_perfect",streak));
        window.jcEv&&jcEv("stack_perfect",{level:api.level,floor:i,streak:streak});
      }else{
        nb={x:l,w:ov,c:cur.c};streak=0;api.sfx("tap");api.buzz(6);
        if(cur.x<l)chip(cur.x,l-cur.x,i,-1);if(cur.x+cur.w>r)chip(r,cur.x+cur.w-r,i,1);
      }
      if(slowLeft>0)slowLeft--;
      tower.push(nb);cur=null;draw();status();save();
      if(tower.length-1>=d.goal)return win();
      later(newBlock,calm?60:180);
    }
    function finish(kind){
      var floors=tower.length-1;
      window.jcEv&&jcEv("stack_end",{level:api.level,result:kind,height:floors,perfect:perfect,best:best,seconds:Math.round((Date.now()-startAt)/1000),fps:Math.round(fps)});
    }
    function win(){done=true;finish("win");root.classList.add("win");api.sfx("win");
      var placed=Math.max(1,tower.length-2),share=perfect/placed;
      api.arm(share>=0.5?3:share>=0.25?2:1);later(function(){api.win(share>=0.5?3:share>=0.25?2:1)},700)}
    function miss(){var soft=api.level<=3&&!api.daily&&!window.jcMode;done=true;finish("miss");root.classList.add("shake");
      later(function(){api.lose(T("stack_miss"),{near:tower.length-1>=d.goal-2?T("stack_miss"):null,
        revive:revived&&!soft?null:function(){done=false;root.classList.remove("shake");
          // Первые уровни: верх снова широкий, продолжать можно сколько угодно. Дальше — один раз, и этаж в подарок.
          if(soft)widen(0.6);else{revived=true;var top=tower[tower.length-1];tower.push({x:top.x,w:top.w,c:tower.length-1});widen(0.5)}draw();status();save();if(tower.length-1>=d.goal)return win();later(newBlock,200)},
        reviveLabel:T("stack_revive")})},450)}
    // Касание в любом месте экрана игры, кроме кнопок. Момент касания — по времени события, а не по кадру.
    var area=st.closest(".screen")||st;
    // На айфоне pointerdown изредка не приходит (жест забрала система) — тогда касание ловит touchstart; дважды одно касание не считаем.
    function pd(e){if(e.target.closest&&e.target.closest("button,.jcmodal,.modal,.overlay"))return;var n=performance.now();if(n-tapAt<90)return;tapAt=n;tapN++;if(done)return;if(e.cancelable)e.preventDefault();
      try{api.play()}catch(x){}drop(n)}
    function kd(e){if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();drop(performance.now())}}
    area.addEventListener("pointerdown",pd);area.addEventListener("touchstart",pd,{passive:false});window.addEventListener("keydown",kd);
    // Обучение: рука касается экрана над башней.
    var hand=null;
    function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo&&tower.length<=2){hand=document.createElement("div");hand.className="jcs-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';root.appendChild(hand)}
    function hint(){if(done)return false;slowLeft=3;flash(T("stack_slow"))}
    api.controls([api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    var hb=api.button("hint");hb&&(hb.innerHTML=hb.innerHTML.replace(/^(<svg[\s\S]*?<\/svg>)/,'$1 '));
    // Тестовая сборка: строка состояния внизу. По скриншоту видно, что встало: кадры, таймер, касания или сама игра.
    var dbg=null,dbgT=0,E=window.JoychestEnv;if(E&&E.test){var r0=0,i0=0;dbg=document.createElement("div");dbg.className="jcs-dbg";document.body.appendChild(dbg);
      dbgT=setInterval(function(){dbg.textContent="кадры "+(rafN-r0)+" · таймер "+(intN-i0)+" · касания "+tapN+" · x "+(cur?Math.round(cur.x):"нет")+" · блок "+(moverEl?moverEl.isConnected?1:"снят":0)+" · конец "+(done?1:0)+" · окно "+(covered()?1:0)+" · скрыт "+(document.hidden?1:0)+(why?" · "+why:"")+" · "+new Date().toTimeString().slice(0,8);r0=rafN;i0=intN},1000)}
    draw();status();if(tower.length-1>=d.goal)win();else newBlock();raf=requestAnimationFrame(tick);
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("stack"):T("stack_tag"),3200)},500);
    function nudge(cb){if(done)return;var r=root.getBoundingClientRect();cb([[r.left+r.width/2,r.top+r.height*.62]])}
    return {fitEl:root,hint:hint,nudge:nudge,canHint:function(){return !done&&slowLeft===0},destroy:function(){dead=true;clearInterval(guard);cancelAnimationFrame(raf);timers.forEach(clearTimeout);hideHand();
      area.removeEventListener("pointerdown",pd);area.removeEventListener("touchstart",pd);clearInterval(dbgT);dbg&&dbg.remove();window.removeEventListener("keydown",kd)}};
  }

  var css=document.createElement("style");css.textContent=[
// Трос крана уходит вверх за экран — под шапкой, а не поверх неё.
".hud,.status{position:relative;z-index:3}",
".jcs{position:relative;clip-path:inset(-400px -80px -240px -80px);touch-action:none;user-select:none;-webkit-user-select:none}",
".jcs-cam{position:absolute;left:0;right:0;bottom:0;height:100%;transition:transform .35s cubic-bezier(.25,.8,.35,1)}",
".jcs-b{position:absolute;background:var(--f);box-shadow:inset 0 -6px 0 #0000001f}",
// Этажи дома: окна на лицевой грани. Обрезанный этаж сохраняет окна целыми — рисунок повторяется от левого края.
".jcs-b::before{content:'';position:absolute;left:0;right:0;top:24%;height:44%;background:linear-gradient(90deg,transparent 7px,var(--n) 7px 19px,transparent 19px) 0 0/26px 100%}",
".jcs-b.base::before{left:50%;right:auto;top:18%;width:26px;height:82%;margin-left:-13px;border-radius:13px 13px 0 0;background:#FFD37A;box-shadow:0 0 0 4px #3D1B4F}",
// Под входом — цоколь: дом стоит на земле, а не висит над городом.
".jcs-b.base::after{content:'';position:absolute;left:0;top:100%;width:calc(100% + var(--d));height:220px;background:linear-gradient(90deg,transparent calc(100% - var(--d)),#4A5160 calc(100% - var(--d))),linear-gradient(90deg,transparent 12px,#5C6474 12px 32px,transparent 32px) 0 14px/44px 40px,linear-gradient(#7E8797,#6F7787)}",
".jcs-b.pf{animation:jcsPf 1s ease-out}@keyframes jcsPf{0%{box-shadow:0 0 0 4px #FFF1B0,0 0 26px 10px #FFE27A}100%{box-shadow:0 0 0 0 #FFF1B000,0 0 26px 10px #FFE27A00}}",
// Кран: трос и растяжки над едущим этажом.
".jcs-b em{position:absolute;left:50%;bottom:calc(100% + var(--d));width:min(150px,86%);height:46px;transform:translateX(-50%);background:linear-gradient(to top left,transparent calc(50% - 1.5px),#FFE9BD calc(50% - 1.5px) calc(50% + 1.5px),transparent calc(50% + 1.5px)) 0 0/50% 100% no-repeat,linear-gradient(to top right,transparent calc(50% - 1.5px),#FFE9BD calc(50% - 1.5px) calc(50% + 1.5px),transparent calc(50% + 1.5px)) 100% 0/50% 100% no-repeat}",
".jcs-b em::after{content:'';position:absolute;left:50%;bottom:100%;width:4px;margin-left:-2px;height:600px;background:#FFE9BD}",
".jcs-b .t{position:absolute;left:0;bottom:100%;width:100%;height:var(--d);background:var(--t);transform:skewX(-45deg);transform-origin:0 100%}",
".jcs-b .s{position:absolute;left:100%;bottom:0;width:var(--d);height:100%;background:var(--s);transform:skewY(-45deg);transform-origin:0 100%}",
".jcs-b.mv{z-index:2;will-change:transform;box-shadow:inset 0 -6px 0 #0000001f,0 12px 10px -2px #0e101640}.jcs-dbg{position:fixed;left:6px;right:6px;bottom:4px;z-index:30;font:600 10px/1.25 ui-monospace,monospace;color:#fff;background:#000a;border-radius:6px;padding:3px 6px;pointer-events:none;text-align:center}",
".jcs-b.cut{z-index:1;transition:none;animation:jcsCutR .85s ease-in forwards}.jcs-b.cut.l{animation-name:jcsCutL}",
"@keyframes jcsCutR{to{transform:translate(40px,260px) rotate(38deg);opacity:0}}@keyframes jcsCutL{to{transform:translate(-40px,260px) rotate(-38deg);opacity:0}}",
".jcs-badge{position:absolute;left:50%;top:14%;transform:translateX(-50%);padding:8px 14px;border-radius:18px;background:#0E1016;color:#FFC533;font-weight:800;font-size:15px;white-space:nowrap;box-shadow:0 5px 0 #3A3E4E;opacity:0;pointer-events:none}",
".jcs-badge.on{animation:jcsBadge 1.1s ease-out}@keyframes jcsBadge{0%{opacity:0;transform:translate(-50%,8px) scale(.9)}15%{opacity:1;transform:translate(-50%,0) scale(1.05)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-10px)}}",
".jcs-pf{color:#b45309;font-weight:800}",
".jcs.win .jcs-cam{animation:jcsWin .6s ease-out}@keyframes jcsWin{50%{filter:brightness(1.15)}}",
".jcs.shake{animation:jcsShake .4s}@keyframes jcsShake{20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}",
".jcs-hand{position:absolute;left:50%;top:22%;font-size:40px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:3;animation:jcsTap 1.1s ease-in-out infinite}",
"@keyframes jcsTap{0%,100%{transform:translate(-50%,0) scale(1)}45%{transform:translate(-50%,10px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jcs-cam{transition:none}.jcs-badge.on,.jcs,.jcs-hand,.jcs-b.cut{animation:none!important}.jcs-badge.on{opacity:1}}"
  ].join("");document.head.appendChild(css);

  // Фон: небо с облаками, объёмные дома, внизу тёмная полоса под кнопками — как на макете.
  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.stack='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="stB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#231A5E"/><stop offset="0.4" stop-color="#5B2E8E"/><stop offset="0.66" stop-color="#D9527F"/><stop offset="1" stop-color="#FF9E57"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#stB)"/><circle cx="17" cy="0" r="1" fill="#fff" opacity="0.4"/><circle cx="78" cy="47" r="1.7" fill="#fff" opacity="0.6"/><circle cx="139" cy="94" r="2.4" fill="#fff" opacity="0.8"/><circle cx="200" cy="141" r="1" fill="#fff" opacity="0.4"/><circle cx="261" cy="188" r="1.7" fill="#fff" opacity="0.6"/><circle cx="322" cy="235" r="2.4" fill="#fff" opacity="0.8"/><circle cx="383" cy="282" r="1" fill="#fff" opacity="0.4"/><circle cx="54" cy="329" r="1.7" fill="#fff" opacity="0.6"/><circle cx="115" cy="46" r="2.4" fill="#fff" opacity="0.8"/><circle cx="176" cy="93" r="1" fill="#fff" opacity="0.4"/><circle cx="237" cy="140" r="1.7" fill="#fff" opacity="0.6"/><circle cx="298" cy="187" r="2.4" fill="#fff" opacity="0.8"/><circle cx="359" cy="234" r="1" fill="#fff" opacity="0.4"/><circle cx="30" cy="281" r="1.7" fill="#fff" opacity="0.6"/><circle cx="91" cy="328" r="2.4" fill="#fff" opacity="0.8"/><circle cx="152" cy="45" r="1" fill="#fff" opacity="0.4"/><circle cx="213" cy="92" r="1.7" fill="#fff" opacity="0.6"/><circle cx="274" cy="139" r="2.4" fill="#fff" opacity="0.8"/><circle cx="335" cy="186" r="1" fill="#fff" opacity="0.4"/><circle cx="6" cy="233" r="1.7" fill="#fff" opacity="0.6"/><circle cx="67" cy="280" r="2.4" fill="#fff" opacity="0.8"/><circle cx="128" cy="327" r="1" fill="#fff" opacity="0.4"/><circle cx="189" cy="44" r="1.7" fill="#fff" opacity="0.6"/><circle cx="250" cy="91" r="2.4" fill="#fff" opacity="0.8"/><circle cx="311" cy="138" r="1" fill="#fff" opacity="0.4"/><circle cx="372" cy="185" r="1.7" fill="#fff" opacity="0.6"/><circle cx="92" cy="570" r="120" fill="#FFD37A" opacity=".28"/><circle cx="92" cy="570" r="80" fill="#FFE3A0" opacity=".4"/><circle cx="92" cy="570" r="40" fill="#FFF0C0"/><rect x="40" y="624" width="38" height="220" fill="#8E4C86" opacity=".8"/><rect x="300" y="604" width="32" height="240" fill="#8E4C86" opacity=".8"/><rect x="250" y="674" width="44" height="170" fill="#A2578A" opacity=".8"/><rect x="130" y="694" width="40" height="150" fill="#A2578A" opacity=".8"/><rect x="-6" y="714" width="64" height="130" fill="#3D1B4F"/><rect x="37" y="728" width="7" height="9" fill="#FFD37A"/><rect x="37" y="776" width="7" height="9" fill="#FFD37A"/><rect x="20" y="800" width="7" height="9" fill="#FFD37A"/><rect x="20" y="824" width="7" height="9" fill="#FFD37A"/><rect x="37" y="824" width="7" height="9" fill="#FFD37A"/><rect x="58" y="674" width="46" height="170" fill="#3D1B4F"/><rect x="67" y="712" width="7" height="9" fill="#FFD37A"/><rect x="84" y="712" width="7" height="9" fill="#FFD37A"/><rect x="67" y="736" width="7" height="9" fill="#FFD37A"/><rect x="84" y="760" width="7" height="9" fill="#FFD37A"/><rect x="84" y="808" width="7" height="9" fill="#FFD37A"/><rect x="104" y="740" width="60" height="104" fill="#3D1B4F"/><rect x="130" y="754" width="7" height="9" fill="#FFD37A"/><rect x="147" y="754" width="7" height="9" fill="#FFD37A"/><rect x="216" y="734" width="54" height="110" fill="#3D1B4F"/><rect x="242" y="748" width="7" height="9" fill="#FFD37A"/><rect x="259" y="748" width="7" height="9" fill="#FFD37A"/><rect x="225" y="772" width="7" height="9" fill="#FFD37A"/><rect x="242" y="772" width="7" height="9" fill="#FFD37A"/><rect x="225" y="796" width="7" height="9" fill="#FFD37A"/><rect x="242" y="796" width="7" height="9" fill="#FFD37A"/><rect x="259" y="796" width="7" height="9" fill="#FFD37A"/><rect x="242" y="820" width="7" height="9" fill="#FFD37A"/><rect x="262" y="668" width="48" height="176" fill="#3D1B4F"/><rect x="288" y="754" width="7" height="9" fill="#FFD37A"/><rect x="288" y="778" width="7" height="9" fill="#FFD37A"/><rect x="271" y="802" width="7" height="9" fill="#FFD37A"/><rect x="310" y="714" width="90" height="130" fill="#3D1B4F"/><rect x="319" y="728" width="7" height="9" fill="#FFD37A"/><rect x="387" y="728" width="7" height="9" fill="#FFD37A"/><rect x="370" y="752" width="7" height="9" fill="#FFD37A"/><rect x="319" y="776" width="7" height="9" fill="#FFD37A"/><rect x="336" y="776" width="7" height="9" fill="#FFD37A"/><g transform="translate(-20 330) scale(1)" ><path d="M0 34q2-22 26-22 12-18 36-10 22-6 28 12 24 0 24 20z" fill="#F3C4D6" opacity=".55"/></g><g transform="translate(286 420) scale(0.9)" ><path d="M0 34q2-22 26-22 12-18 36-10 22-6 28 12 24 0 24 20z" fill="#F3C4D6" opacity=".55"/></g><g transform="translate(-10 640) scale(1.2)" ><path d="M0 34q2-22 26-22 12-18 36-10 22-6 28 12 24 0 24 20z" fill="#F3C4D6" opacity=".55"/></g><rect x="0" y="822" width="390" height="22" fill="#2A1038"/></svg>'}catch(e){}

  var Game={id:"stack",accent:"#2457e6",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.stack=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="stack"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcStack={gen:gen,plan:plan};
})();
