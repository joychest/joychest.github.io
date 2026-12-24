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
  var PAL=[["#2457E6","#7C9CF2","#16389A"],["#FFC533","#FFE08A","#C9960F"],["#FF5A4E","#FF9D94","#C8392F"],["#7ACB3F","#B4E38E","#4F8F22"],["#FF7A1A","#FFB27A","#C2550A"]];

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
    var sv=api.load();
    if(sv&&sv.t&&sv.t.length>1){tower=sv.t;perfect=sv.p||0;streak=sv.s||0;revived=!!sv.r}
    else{var w0=Math.round(W*d.width);tower.push({x:(W-w0)/2-DEP/2,w:w0,c:0})}
    st.innerHTML='<div class="jcs" style="width:'+W+'px;height:'+H+'px"><div class="jcs-cam"></div><div class="jcs-badge"></div></div>';
    var root=st.firstChild,cam=root.firstChild,badge=root.lastChild;
    function face(b,i){var p=b.c<0?["#8B93A1","#B5BCC8","#5E6673"]:PAL[b.c%PAL.length];
      return '<div class="jcs-b" style="left:'+b.x+'px;bottom:'+(i*BH)+'px;width:'+b.w+'px;height:'+BH+'px;--f:'+p[0]+';--t:'+p[1]+';--s:'+p[2]+';--d:'+DEP+'px"><i class="t"></i><i class="s"></i></div>'}
    function camY(){return Math.max(0,(tower.length+1)*BH-H*0.62)}
    function draw(){cam.innerHTML=tower.map(face).join("");cam.style.transform="translateY("+camY()+"px)";moverEl=null}
    var moverEl=null;
    function newBlock(){
      var top=tower[tower.length-1],n=tower.length,fromRight=d.alt&&n%2===0;
      cur={x:fromRight?W-top.w*0.15:-top.w*0.85,w:top.w,c:(n-1),dir:fromRight?-1:1,t0:performance.now()};
      moverEl=document.createElement("div");moverEl.innerHTML=face(cur,n);moverEl=moverEl.firstChild;moverEl.classList.add("mv");cam.appendChild(moverEl);
    }
    // Положение блока в момент t: туда-обратно между краями, скорость — доля ширины в секунду.
    function posAt(t){
      var sp=d.speed*W*(slowLeft>0?0.55:1),dt=(t-cur.t0)/1000,lo=-cur.w*0.85,hi=W-cur.w*0.15,span=hi-lo;
      var s=sp*dt;if(d.wind)s+=d.wind*W*0.18*Math.sin(dt*2.1+cur.c);
      s=Math.max(0,s);var m=s%(2*span),off=m<span?m:2*span-m;
      return cur.dir>0?lo+off:hi-off;
    }
    function tick(t){
      if(dead)return;raf=requestAnimationFrame(tick);
      frames++;if(!frameT0)frameT0=t;else if(t-frameT0>1000){fps=frames*1000/(t-frameT0);frames=0;frameT0=t}
      if(!cur||done||!moverEl)return;
      cur.x=posAt(t);moverEl.style.left=cur.x+"px";
    }
    function status(){api.status(T("stack_floor","<b>"+(tower.length-1)+"</b>",d.goal)+(streak>1?' · <span class="jcs-pf">'+T("stack_perfect",streak)+"</span>":""))}
    function save(){api.save({t:tower,p:perfect,s:streak,r:revived})}
    function flash(text){badge.textContent=text;badge.classList.remove("on");void badge.offsetWidth;badge.classList.add("on")}
    function chip(x,w,i,side){ // отрезанный кусок падает и крутится
      if(calm||w<2)return;var b=document.createElement("div");b.innerHTML=face({x:x,w:w,c:cur.c},i);b=b.firstChild;b.classList.add("cut",side<0?"l":"r");cam.appendChild(b);later(function(){b.remove()},900)}
    function drop(t){
      if(done||!cur)return;hideHand();
      cur.x=posAt(t||performance.now());
      var top=tower[tower.length-1],l=Math.max(cur.x,top.x),r=Math.min(cur.x+cur.w,top.x+top.w),ov=r-l,i=tower.length;
      if(moverEl){moverEl.remove();moverEl=null}
      if(ov<=0){
        // Обучение: первые промахи прощаются — блок едет заново.
        if(d.demo){api.toast(T("stack_tip"),1800);newBlock();return}
        chip(cur.x,cur.w,i,cur.x<top.x?-1:1);cur=null;api.sfx("lose");return miss();
      }
      var tol=W*(fps<40?0.06:0.04),nb;
      if(Math.abs(cur.x-top.x)<tol){
        nb={x:top.x,w:top.w,c:cur.c};perfect++;streak++;best=Math.max(best,streak);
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
    function miss(){done=true;finish("miss");root.classList.add("shake");
      later(function(){api.lose(T("stack_miss"),{near:tower.length-1>=d.goal-2?T("stack_miss"):null,
        revive:revived?null:function(){revived=true;done=false;root.classList.remove("shake");var top=tower[tower.length-1],w=Math.max(8,top.w/2);tower.push({x:top.x+top.w/4,w:w,c:tower.length-1});draw();status();save();if(tower.length-1>=d.goal)return win();later(newBlock,200)},
        reviveLabel:T("stack_revive")})},450)}
    // Касание в любом месте экрана игры, кроме кнопок. Момент касания — по времени события, а не по кадру.
    var area=st.closest(".screen")||st;
    function pd(e){if(done||(e.target.closest&&e.target.closest("button,.jcmodal,.modal,.overlay")))return;e.preventDefault();api.play();drop(performance.now())}
    function kd(e){if((e.key===" "||e.key==="Enter")&&!e.repeat){e.preventDefault();drop(performance.now())}}
    area.addEventListener("pointerdown",pd);window.addEventListener("keydown",kd);
    // Обучение: рука касается экрана над башней.
    var hand=null;
    function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo&&tower.length<=2){hand=document.createElement("div");hand.className="jcs-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';root.appendChild(hand)}
    function hint(){if(done)return false;slowLeft=3;flash(T("stack_slow"))}
    api.controls([api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    var hb=api.button("hint");hb&&(hb.innerHTML=hb.innerHTML.replace(/^(<svg[\s\S]*?<\/svg>)/,'$1 '));
    draw();status();newBlock();raf=requestAnimationFrame(tick);
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("stack"):T("stack_tag"),3200)},500);
    function nudge(cb){if(done)return;var r=root.getBoundingClientRect();cb([[r.left+r.width/2,r.top+r.height*.62]])}
    return {fitEl:root,hint:hint,nudge:nudge,canHint:function(){return !done&&slowLeft===0},destroy:function(){dead=true;cancelAnimationFrame(raf);timers.forEach(clearTimeout);hideHand();
      area.removeEventListener("pointerdown",pd);window.removeEventListener("keydown",kd)}};
  }

  var css=document.createElement("style");css.textContent=[
".jcs{position:relative;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none}",
".jcs-cam{position:absolute;left:0;right:0;bottom:0;height:100%;transition:transform .35s cubic-bezier(.25,.8,.35,1)}",
".jcs-b{position:absolute;background:var(--f);box-shadow:inset 0 -6px 0 #0000001f}",
".jcs-b .t{position:absolute;left:0;bottom:100%;width:100%;height:var(--d);background:var(--t);transform:skewX(-45deg);transform-origin:0 100%}",
".jcs-b .s{position:absolute;left:100%;bottom:0;width:var(--d);height:100%;background:var(--s);transform:skewY(-45deg);transform-origin:0 100%}",
".jcs-b.mv{z-index:2;filter:drop-shadow(0 10px 6px #0e101633)}",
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
  (function(){
    function house(x,w,h,c,top,side){var y=772-h;return '<path d="M'+x+' '+y+'l14 -14h'+w+'l-14 14z" fill="'+top+'"/><path d="M'+(x+w)+' '+y+'l14 -14v'+h+'l-14 14z" fill="'+side+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'}
    function cloud(x,y,w){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+(w/3)+'" rx="'+(w/6)+'" fill="#fff" opacity=".85"/>'}
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><rect width="390" height="844" fill="#BFE6F5"/>'+
      cloud(34,150,96)+cloud(270,236,76)+cloud(150,96,60)+'<rect x="0" y="560" width="390" height="284" fill="#8FCFE6"/>'+
      house(-6,60,150,"#7FBBD6","#A9D5E8","#5F9EBB")+house(238,44,110,"#96CCE3","#BEE0EE","#76AFCB")+house(300,64,210,"#7FBBD6","#A9D5E8","#5F9EBB")+
      '<rect x="0" y="772" width="390" height="72" fill="#262A6B"/></svg>';
    try{if(typeof BG!=="undefined")BG.stack=svg}catch(e){}
  })();

  var Game={id:"stack",accent:"#2457e6",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.stack=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="stack"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcStack={gen:gen,plan:plan};
})();
