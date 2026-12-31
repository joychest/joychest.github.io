/* Joychest: «Кокобум» — обезьянка и цепочка кокосов. Отдельный файл: грузится только при входе в игру (g=coco).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Раскрашенные кокосы катятся по жёлобу через джунгли к каменному идолу. Обезьянка на пне в центре бросает
   кокос туда, куда показал палец: он встаёт в цепочку, три и больше одного цвета разлетаются. Если края
   разрыва одного цвета, цепочка стягивается и может разлететься ещё раз (серия). Цель — убрать все кокосы,
   пока первый не докатился до идола. Дорожку, число кокосов и цвета задаёт генератор уровня, поэтому
   у всех игроков один и тот же уровень. Механика жанра «цепочка шаров» общая; вид, тема и уровни свои. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{cc_goal:"Clear all the coconuts",cc_ch0:"Jungle",cc_ch1:"Lagoon",cc_ch2:"Volcano",cc_ch3:"Night",coco_t:"Coco Boom",coco_tag:"Toss coconuts, match three, guard the idol",coco_help:"Painted coconuts roll along the track towards the stone idol. Tap or drag to aim, release to throw. Three or more of one colour burst. If the ends of a gap match, the chain snaps together and can burst again. Clear the chain before it reaches the idol.",coco_tip:"Tap where you want to throw",cc_left:"left",cc_low:"The coconuts reached the idol",cc_back:"Roll the chain back",cc_swap:"Swap coconut",cc_combo:"Combo"},
    ru:{cc_goal:"Убери все кокосы",cc_ch0:"Джунгли",cc_ch1:"Лагуна",cc_ch2:"Вулкан",cc_ch3:"Ночь",coco_t:"Кокобум",coco_tag:"Бросай кокосы, собирай три, береги идола",coco_help:"Раскрашенные кокосы катятся по жёлобу к каменному идолу. Коснитесь или ведите пальцем, чтобы прицелиться, и отпустите. Три одного цвета и больше разлетаются. Если края разрыва одного цвета, цепочка стягивается и может разлететься ещё раз. Уберите все кокосы, пока они не докатились до идола.",coco_tip:"Коснись там, куда бросать",cc_left:"осталось",cc_low:"Кокосы докатились до идола",cc_back:"Откатить цепочку",cc_swap:"Поменять кокос",cc_combo:"Серия"},
    uz:{cc_goal:"Barcha kokoslarni yo‘q qil",cc_ch0:"Jungli",cc_ch1:"Laguna",cc_ch2:"Vulqon",cc_ch3:"Tun",coco_t:"Kokobum",coco_tag:"Kokos ot, uchtasini yig‘, butni asra",coco_help:"Bo‘yalgan kokoslar yo‘lakdan tosh butga qarab dumalaydi. Mo‘ljal olish uchun teging yoki suring va qo‘yib yuboring. Bir xil rangdagi uch va undan ko‘p kokos yoriladi. Uzilish chetlari bir xil rangda bo‘lsa, zanjir tortilib, yana yorilishi mumkin. Kokoslar butga yetmasdan hammasini yo‘q qiling.",coco_tip:"Otmoqchi bo‘lgan joyga teging",cc_left:"qoldi",cc_low:"Kokoslar butga yetdi",cc_back:"Zanjirni orqaga surish",cc_swap:"Kokosni almashtirish",cc_combo:"Seriya"},
    es:{cc_goal:"Elimina todos los cocos",cc_ch0:"Selva",cc_ch1:"Laguna",cc_ch2:"Volcán",cc_ch3:"Noche",coco_t:"Coco Boom",coco_tag:"Lanza cocos, une tres, protege al ídolo",coco_help:"Los cocos pintados ruedan por el canal hacia el ídolo de piedra. Toca o arrastra para apuntar y suelta. Tres o más del mismo color estallan. Si los extremos de un hueco coinciden, la cadena se junta y puede estallar otra vez. Limpia la cadena antes de que llegue al ídolo.",coco_tip:"Toca donde quieras lanzar",cc_left:"quedan",cc_low:"Los cocos llegaron al ídolo",cc_back:"Hacer retroceder la cadena",cc_swap:"Cambiar coco",cc_combo:"Combo"},
    pt:{cc_goal:"Elimine todos os cocos",cc_ch0:"Selva",cc_ch1:"Lagoa",cc_ch2:"Vulcão",cc_ch3:"Noite",coco_t:"Coco Boom",coco_tag:"Jogue cocos, junte três, proteja o ídolo",coco_help:"Os cocos pintados rolam pela canaleta até o ídolo de pedra. Toque ou arraste para mirar e solte. Três ou mais da mesma cor estouram. Se as pontas de um vão combinam, a corrente se junta e pode estourar de novo. Limpe a corrente antes que chegue ao ídolo.",coco_tip:"Toque onde quer jogar",cc_left:"restam",cc_low:"Os cocos chegaram ao ídolo",cc_back:"Recuar a corrente",cc_swap:"Trocar coco",cc_combo:"Combo"},
    tr:{cc_goal:"Tüm hindistancevizlerini temizle",cc_ch0:"Orman",cc_ch1:"Lagün",cc_ch2:"Yanardağ",cc_ch3:"Gece",coco_t:"Koko Bum",coco_tag:"Hindistancevizi at, üçle, putu koru",coco_help:"Boyalı hindistancevizleri oluktan taş puta doğru yuvarlanır. Nişan almak için dokun veya sürükle, bırak. Aynı renkten üç ve fazlası patlar. Boşluğun uçları aynı renkse zincir birleşir ve yeniden patlayabilir. Zincir puta ulaşmadan hepsini temizle.",coco_tip:"Atmak istediğin yere dokun",cc_left:"kaldı",cc_low:"Hindistancevizleri puta ulaştı",cc_back:"Zinciri geri it",cc_swap:"Değiştir",cc_combo:"Kombo"},
    id:{cc_goal:"Bersihkan semua kelapa",cc_ch0:"Hutan",cc_ch1:"Laguna",cc_ch2:"Gunung Api",cc_ch3:"Malam",coco_t:"Koko Bum",coco_tag:"Lempar kelapa, cocokkan tiga, jaga arca",coco_help:"Kelapa berwarna menggelinding di jalur menuju arca batu. Ketuk atau geser untuk membidik, lalu lepas. Tiga atau lebih warna sama pecah. Jika ujung celah berwarna sama, rantai merapat dan bisa pecah lagi. Bersihkan rantai sebelum sampai ke arca.",coco_tip:"Ketuk tempat yang ingin dilempar",cc_left:"tersisa",cc_low:"Kelapa sampai ke arca",cc_back:"Mundurkan rantai",cc_swap:"Tukar kelapa",cc_combo:"Kombo"},
    hi:{cc_goal:"सारे नारियल हटाओ",cc_ch0:"जंगल",cc_ch1:"लैगून",cc_ch2:"ज्वालामुखी",cc_ch3:"रात",coco_t:"कोको बूम",coco_tag:"नारियल फेंको, तीन मिलाओ, मूर्ति बचाओ",coco_help:"रंगे हुए नारियल नाली से पत्थर की मूर्ति की ओर लुढ़कते हैं। निशाना लगाने के लिए टैप करें या खींचें और छोड़ें। एक रंग के तीन या ज़्यादा नारियल फूट जाते हैं। अगर खाली जगह के दोनों सिरे एक रंग के हों, तो चेन जुड़कर फिर फूट सकती है। चेन मूर्ति तक पहुँचने से पहले सब साफ़ करें।",coco_tip:"जहाँ फेंकना है वहाँ टैप करें",cc_left:"बाकी",cc_low:"नारियल मूर्ति तक पहुँच गए",cc_back:"चेन पीछे करें",cc_swap:"नारियल बदलें",cc_combo:"कॉम्बो"},
    fil:{cc_goal:"Ubusin ang lahat ng niyog",cc_ch0:"Gubat",cc_ch1:"Laguna",cc_ch2:"Bulkan",cc_ch3:"Gabi",coco_t:"Coco Boom",coco_tag:"Ihagis ang niyog, pagtugmain ang tatlo, bantayan ang idolo",coco_help:"Gumugulong ang mga pininturahang niyog sa kanal papunta sa batong idolo. I-tap o i-drag para umasinta, saka bitawan. Pumuputok ang tatlo o higit pang magkakulay. Kapag magkakulay ang dulo ng puwang, nagdidikit ang kadena at puwedeng pumutok ulit. Ubusin ang kadena bago ito umabot sa idolo.",coco_tip:"I-tap kung saan ihahagis",cc_left:"natitira",cc_low:"Umabot ang mga niyog sa idolo",cc_back:"Iatras ang kadena",cc_swap:"Palitan ang niyog",cc_combo:"Combo"},
    vi:{cc_goal:"Dọn hết dừa",cc_ch0:"Rừng rậm",cc_ch1:"Đầm phá",cc_ch2:"Núi lửa",cc_ch3:"Đêm",coco_t:"Dừa Bùm",coco_tag:"Ném dừa, ghép ba, giữ tượng đá",coco_help:"Những quả dừa sơn màu lăn theo máng về phía tượng đá. Chạm hoặc kéo để ngắm rồi thả. Ba quả cùng màu trở lên sẽ nổ. Nếu hai đầu khoảng trống cùng màu, chuỗi sẽ khép lại và có thể nổ tiếp. Dọn hết chuỗi trước khi nó tới tượng đá.",coco_tip:"Chạm vào nơi muốn ném",cc_left:"còn lại",cc_low:"Chuỗi dừa đã tới tượng đá",cc_back:"Đẩy lùi chuỗi",cc_swap:"Đổi dừa",cc_combo:"Combo"},
    de:{cc_goal:"Räume alle Kokosnüsse ab",cc_ch0:"Dschungel",cc_ch1:"Lagune",cc_ch2:"Vulkan",cc_ch3:"Nacht",coco_t:"Koko Bumm",coco_tag:"Kokosnüsse werfen, drei treffen, Götzen schützen",coco_help:"Bemalte Kokosnüsse rollen durch die Rinne zum Steingötzen. Tippe oder ziehe zum Zielen und lass los. Drei oder mehr gleiche platzen. Passen die Enden einer Lücke zusammen, schließt sich die Kette und kann erneut platzen. Räume die Kette ab, bevor sie den Götzen erreicht.",coco_tip:"Tippe dorthin, wohin du werfen willst",cc_left:"übrig",cc_low:"Die Kokosnüsse haben den Götzen erreicht",cc_back:"Kette zurückrollen",cc_swap:"Tauschen",cc_combo:"Kombo"},
    fr:{cc_goal:"Éliminez toutes les noix de coco",cc_ch0:"Jungle",cc_ch1:"Lagon",cc_ch2:"Volcan",cc_ch3:"Nuit",coco_t:"Coco Boum",coco_tag:"Lancez des noix de coco, alignez-en trois",coco_help:"Les noix de coco peintes roulent dans la rigole vers l’idole de pierre. Touchez ou glissez pour viser, puis relâchez. Trois noix ou plus de la même couleur éclatent. Si les bords d’un trou sont assortis, la chaîne se resserre et peut éclater encore. Videz la chaîne avant qu’elle n’atteigne l’idole.",coco_tip:"Touchez l’endroit à viser",cc_left:"restants",cc_low:"Les noix de coco ont atteint l’idole",cc_back:"Faire reculer la chaîne",cc_swap:"Échanger",cc_combo:"Combo"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  // Сочные цвета кокосов: красный, оранжевый, жёлтый, синий, фиолетовый, розовый (зелёного нет — он у джунглей).
  var CA=["#FF3B4E","#FF8A1F","#FFD426","#2E9BFF","#A45CFF","#FF5FB2"];
  function mix(h,f,to){var n=parseInt(h.slice(1),16),r=n>>16,g=(n>>8)&255,b=n&255,t=to?255:0;return "rgb("+Math.round(r+(t-r)*f)+","+Math.round(g+(t-g)*f)+","+Math.round(b+(t-b)*f)+")"}

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#12805c" stroke="#fff" stroke-width="3"/>'+
    '<path d="M9 50C9 26 24 12 46 12" fill="none" stroke="#7a4a21" stroke-width="15" stroke-linecap="round"/><path d="M9 50C9 26 24 12 46 12" fill="none" stroke="#f1d49a" stroke-width="10" stroke-linecap="round"/>'+
    '<circle cx="10" cy="46" r="6.5" fill="#ff3b4e"/><circle cx="13" cy="33" r="6.5" fill="#ff3b4e"/><circle cx="21" cy="22" r="6.5" fill="#ffd426"/><circle cx="33" cy="15" r="6.5" fill="#2e9bff"/><circle cx="46" cy="12" r="6.5" fill="#2e9bff"/>'+
    '<circle cx="31" cy="42" r="5" fill="#7a4a21"/><circle cx="53" cy="42" r="5" fill="#7a4a21"/><circle cx="42" cy="42" r="13" fill="#8a5527"/><ellipse cx="42" cy="45" rx="9" ry="8" fill="#f3cf9c"/>'+
    '<circle cx="38" cy="40" r="2.6" fill="#fff"/><circle cx="46" cy="40" r="2.6" fill="#fff"/><circle cx="38.5" cy="40.4" r="1.3" fill="#0e1016"/><circle cx="46.5" cy="40.4" r="1.3" fill="#0e1016"/><path d="M38 47q4 3.5 8 0" fill="none" stroke="#5a3215" stroke-width="1.8" stroke-linecap="round"/></svg>';

  // Главы: каждые десять уровней — новое место со своими красками (джунгли, лагуна, вулкан, ночь).
  var LANDS=[
    {g0:"#22B07A",g1:"#0C6A50",sun:"190,255,170",la:"#3FE08D",lb:"#17A465",lc:"#2FCB7E",ld:"#128A55",tuft:"170,255,150",fl:["#FF7EB6","#FFFFFF","#FFB02E"],frame:["#C98A3E","#9A5F22","#6B3F14"]},
    {g0:"#2CC7D8",g1:"#0F7C9E",sun:"200,255,255",la:"#5BE3A0",lb:"#1FA36E",lc:"#43D08B",ld:"#178A5B",tuft:"220,255,255",fl:["#FFFFFF","#FFE36B","#FF9EC4"],frame:["#E3C07A","#B88A3E","#7D5A1E"],wave:1},
    {g0:"#8A2F2A",g1:"#3B1418",sun:"255,170,90",la:"#E07A3F",lb:"#A4421C",lc:"#C95F2A",ld:"#7A2E12",tuft:"255,150,80",fl:["#FFB02E","#FF5A3C","#FFE36B"],frame:["#8C8F98","#5C6068","#3A3D44"],lava:1},
    {g0:"#2A2F7A",g1:"#11143F",sun:"160,180,255",la:"#3FBF9A",lb:"#1B7D6A",lc:"#2FA585",ld:"#12604F",tuft:"150,170,255",fl:["#FFFFFF","#BBD0FF","#FFE36B"],frame:["#7A63C9",'#4E3C99',"#2F2466"],stars:1}
  ];

  // ───────── Поле и дорожки ─────────
  var W=346,H=480,D=26,R=D/2,SX=173,SY=258,STEP=2,MZ=34;
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  // Спираль вокруг снеговика: turns оборотов, от края к центру; dir — по или против часовой.
  function spiral(a0,turns,dir,rx0,ry0,rx1,ry1){var p=[],n=90;for(var i=0;i<=n;i++){var t=i/n,a=a0+dir*t*turns*6.2832,e=t*t*0.25+t*0.75;
      p.push([SX+(rx0+(rx1-rx0)*e)*Math.cos(a),SY+(ry0+(ry1-ry0)*e)*Math.sin(a)])}
    // Заход из-за края поля: от первой точки наружу и немного назад по ходу.
    var f=p[0],g=p[1],tx=f[0]-g[0],ty=f[1]-g[1],tl=Math.sqrt(tx*tx+ty*ty),ox=f[0]-SX,oy=f[1]-SY,ol=Math.sqrt(ox*ox+oy*oy);
    p.unshift([f[0]+ox/ol*70+tx/tl*50,f[1]+oy/ol*70+ty/tl*50]);p.unshift([f[0]+ox/ol*210+tx/tl*90,f[1]+oy/ol*210+ty/tl*90]);return p}
  var SHAPES=[
    function(){return spiral(-2.5,1.75,1,150,203,66,84)},
    function(){return spiral(-0.6,1.75,-1,150,203,66,84)},
    // Змейка: два прохода сверху, спуск слева, два прохода снизу.
    function(){return [[-60,34],[40,34],[290,34],[318,66],[290,98],[70,98],[30,130],[30,350],[58,392],[290,392],[318,360],[318,200],[296,166],[250,158]]},
    function(){return spiral(0.35,1.75,1,150,203,66,84)},
    function(){return spiral(2.45,1.75,-1,150,203,66,84)}
  ];
  function catmull(p){var out=[];for(var i=0;i<p.length-1;i++){var a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];
      for(var k=0;k<16;k++){var t=k/16,t2=t*t,t3=t2*t;
        out.push([0.5*(2*b[0]+(c[0]-a[0])*t+(2*a[0]-5*b[0]+4*c[0]-d[0])*t2+(3*b[0]-a[0]-3*c[0]+d[0])*t3),0.5*(2*b[1]+(c[1]-a[1])*t+(2*a[1]-5*b[1]+4*c[1]-d[1])*t2+(3*b[1]-a[1]-3*c[1]+d[1])*t3)])}}
    out.push(p[p.length-1]);return out}
  // Дорожка точками через STEP px: по ним шар находит место по пройденному пути.
  var PATHS={};
  function path(k){if(PATHS[k])return PATHS[k];var raw=catmull(SHAPES[k]()),pts=[raw[0]],acc=0;
    for(var i=1;i<raw.length;i++){var a=raw[i-1],b=raw[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.sqrt(dx*dx+dy*dy);if(!l)continue;
      var done=0;while(acc+(l-done)>=STEP){var need=STEP-acc;done+=need;pts.push([a[0]+dx*done/l,a[1]+dy*done/l]);acc=0}acc+=l-done}
    return PATHS[k]={pts:pts,len:(pts.length-1)*STEP}}
  function at(P,s){var pts=P.pts;if(s<=0){var a=pts[0],b=pts[1];return [a[0]+(a[0]-b[0])/STEP*-s,a[1]+(a[1]-b[1])/STEP*-s]}
    var i=s/STEP,i0=Math.min(pts.length-2,Math.floor(i)),f=Math.min(1,i-i0),p=pts[i0],q=pts[i0+1];return [p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f]}

  // ───────── Генератор ─────────
  function gen(l,seed){
    var s0=(seed!=null?seed:l*2654435761+977)>>>0,r=mulberry(s0),Lv=seed!=null&&!window.jcMode&&l>8?Math.max(l,10):l;
    var hard=typeof isHard==="function"&&isHard(l)&&seed==null&&l>4;
    var nc=Lv<=2?3:Lv<=9?4:Lv<=28?5:6,n=Math.min(78,Math.round(16+Lv*1.7))+(hard?8:0);
    var speed=(Lv<=1?11:Lv<=3?13:14+Math.min(Lv,40)*0.3)*(hard?1.12:1);
    var shape=Lv<=1?0:Math.floor(r()*SHAPES.length);
    // Цвета кучками по одному-два: пары просят третьего, но готовых троек нет.
    var q=[],prev=-1;while(q.length<n){var c=Math.floor(r()*nc);if(c===prev)continue;var run=r()<(Lv<=3?0.7:0.5)?2:1;for(var i=0;i<run&&q.length<n;i++)q.push(c);prev=c}
    return {q:q,nc:nc,speed:speed,shape:shape,seed:s0,demo:l===1&&seed==null,land:seed!=null?(s0>>>3)%LANDS.length:Math.floor((l-1)/10)%LANDS.length,first:seed==null&&(l-1)%10===0}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var P=path(d.shape),LEN=P.len,balls=[],pending=d.q.slice(),R0=mulberry((d.seed^0x9e3779b9)>>>0);
    var cur=0,nxt=0,shot=null,aim=null,hintAim=null,fx=[],parts=[],done=false,dead=false,lost=false,timers=[],raf=0,last=0;
    var combo=0,comboMax=0,popped=0,maxProg=0,rush=true,back=0,shotsN=0,startAt=Date.now(),down=false;
    // Настроение обезьянки: 0 — спокойна, 1 — радуется, 2 — испугана; kick — отдача после броска, shake — тряска поля.
    var mood=0,moodT=0,shake=0,kick=0,score=0,lastAng=-Math.PI/2,clock=0;
    var calm=!!(window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches);
    function later(fn,ms){var t=setTimeout(function(){if(!dead)fn()},ms);timers.push(t);return t}
    function present(){var s={},a=[];balls.forEach(function(b){if(!s[b.c]){s[b.c]=1;a.push(b.c)}});pending.forEach(function(c){if(!s[c]){s[c]=1;a.push(c)}});a.sort();return a}
    function draw1(){var p=present();return p.length?p[Math.floor(R0()*p.length)]:0}
    cur=draw1();nxt=draw1();
    var cb=document.body.classList.contains("cb"),LD=LANDS[d.land||0];

    st.innerHTML='<div class="jcc"><div class="jcc-fr"><div class="jcc-in"><canvas class="jcc-c"></canvas>'+
      '<div class="jcc-cnt"><b></b><span>'+T("cc_left")+'</span></div>'+
      '<button class="jcc-nx" aria-label="'+T("cc_swap")+'"><canvas width="96" height="96"></canvas></button></div></div></div>';
    var root=st.firstChild;root.querySelector(".jcc-fr").style.cssText="background:linear-gradient(180deg,"+LD.frame[0]+","+LD.frame[1]+");box-shadow:0 14px 0 "+LD.frame[2]+",0 30px 26px #0e10164d,inset 0 2px 0 #ffffff55";
    var cv=root.querySelector(".jcc-c"),ctx=cv.getContext("2d"),cntEl=root.querySelector(".jcc-cnt b"),nxBtn=root.querySelector(".jcc-nx"),nxCv=nxBtn.querySelector("canvas");
    var dpr=Math.min(window.jcCalm&&jcCalm()?1.5:3,window.devicePixelRatio||1);cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+"px";cv.style.height=H+"px";ctx.scale(dpr,dpr);

    // ───── Спрайты кокосов ─────
    // Тело с тремя «глазками» кокоса крутится при качении; блик и тень по краю лежат поверх и не крутятся.
    var SYM=["M0-5a5 5 0 1 0 .1 0Z","M-4.5-4.5h9v9h-9Z","M0-6 6 5h-12Z","M0-6 6 0 0 6-6 0Z","M0-6l1.8 4h4.2l-3.4 2.6 1.3 4.3L0 2.4-3.9 4.9l1.3-4.3L-6-2h4.2Z","M-3-6h6l3 6-3 6h-6l-3-6Z"];
    var Z=Math.ceil(D*dpr*1.12),ZR=Z/2/1.12;
    function cvs(z){var c=document.createElement("canvas");c.width=c.height=z;return c}
    var body=CA.map(function(c){var s=cvs(Z),g=s.getContext("2d"),o=Z/2,r=ZR;
      var gr=g.createRadialGradient(o-r*0.3,o-r*0.36,r*0.05,o,o,r);gr.addColorStop(0,mix(c,0.5,1));gr.addColorStop(0.42,c);gr.addColorStop(1,mix(c,0.42,0));
      g.beginPath();g.arc(o,o,r,0,7);g.fillStyle=gr;g.fill();
      g.save();g.beginPath();g.arc(o,o,r,0,7);g.clip();
      g.strokeStyle=mix(c,0.34,0);g.globalAlpha=0.5;g.lineWidth=r*0.07;g.lineCap="round";
      [[-0.95,0.55],[0.2,1.05],[1.9,0.6],[3.0,0.95]].forEach(function(f){g.beginPath();g.arc(o+Math.cos(f[0])*r*1.5,o+Math.sin(f[0])*r*1.5,r*(1.05+f[1]*0.3),0,7);g.stroke()});
      g.globalAlpha=1;g.restore();
      g.fillStyle=mix(c,0.62,0);[[-0.24,-0.08],[0.24,-0.08],[0,0.3]].forEach(function(p){g.beginPath();g.ellipse(o+p[0]*r,o+p[1]*r,r*0.13,r*0.15,0,0,7);g.fill()});
      g.fillStyle="rgba(255,255,255,.35)";[[-0.27,-0.12],[0.21,-0.12],[-0.03,0.26]].forEach(function(p){g.beginPath();g.arc(o+p[0]*r,o+p[1]*r,r*0.045,0,7);g.fill()});
      return s});
    var gloss=(function(){var s=cvs(Z),g=s.getContext("2d"),o=Z/2,r=ZR;
      var rim=g.createRadialGradient(o,o,r*0.62,o,o,r);rim.addColorStop(0,"rgba(0,0,0,0)");rim.addColorStop(1,"rgba(20,8,0,.42)");g.fillStyle=rim;g.beginPath();g.arc(o,o,r,0,7);g.fill();
      var bl=g.createRadialGradient(o+r*0.15,o+r*0.75,0,o+r*0.15,o+r*0.75,r*0.7);bl.addColorStop(0,"rgba(255,255,255,.34)");bl.addColorStop(1,"rgba(255,255,255,0)");g.save();g.beginPath();g.arc(o,o,r*0.97,0,7);g.clip();g.fillStyle=bl;g.fillRect(0,0,Z,Z);g.restore();
      g.save();g.translate(o-r*0.3,o-r*0.5);g.rotate(-0.55);var hl=g.createLinearGradient(0,-r*0.22,0,r*0.22);hl.addColorStop(0,"rgba(255,255,255,.98)");hl.addColorStop(1,"rgba(255,255,255,.25)");g.fillStyle=hl;g.beginPath();g.ellipse(0,0,r*0.42,r*0.2,0,0,7);g.fill();g.restore();
      g.fillStyle="rgba(255,255,255,.85)";g.beginPath();g.arc(o+r*0.45,o-r*0.5,r*0.07,0,7);g.fill();
      g.strokeStyle="rgba(40,16,0,.55)";g.lineWidth=Math.max(1,r*0.07);g.beginPath();g.arc(o,o,r-g.lineWidth/2,0,7);g.stroke();
      return s})();
    var shadow=(function(){var s=cvs(Z),g=s.getContext("2d"),o=Z/2,gr=g.createRadialGradient(o,o,ZR*0.3,o,o,ZR*1.1);gr.addColorStop(0,"rgba(30,14,0,.55)");gr.addColorStop(1,"rgba(30,14,0,0)");g.fillStyle=gr;g.fillRect(0,0,Z,Z);return s})();
    var badge=cb?CA.map(function(c,i){var s=cvs(Z),g=s.getContext("2d");g.translate(Z/2,Z/2);g.scale(ZR/12,ZR/12);g.fillStyle="rgba(255,255,255,.95)";g.strokeStyle="rgba(0,0,0,.4)";g.lineWidth=1;var p=new Path2D(SYM[i]);g.fill(p);g.stroke(p);return s}):null;
    function orb(x,y,c,sc,a,rot,noSh){var z=D*1.12*(sc||1),h=z/2;ctx.globalAlpha=a==null?1:a;
      if(!noSh)ctx.drawImage(shadow,x-h+2.5,y-h+5,z,z);
      if(rot&&!cb){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.drawImage(body[c],-h,-h,z,z);ctx.restore()}else ctx.drawImage(body[c],x-h,y-h,z,z);
      ctx.drawImage(gloss,x-h,y-h,z,z);if(badge)ctx.drawImage(badge[c],x-h,y-h,z,z);ctx.globalAlpha=1}

    // ───── Фон: объёмная поляна — свет слева сверху, тени вправо вниз (рисуем один раз) ─────
    // Жёлоб утоплен в землю (видна дальняя стенка), у борта есть толщина, камни и кусты отбрасывают тени,
    // пальмы по углам лежат поверх кокосов (отдельный слой) и качаются.
    var bg=cvs(1),palms=[],flatReady=false;
    function buildFlat(){if(flatReady)return;flatReady=true;bg.width=W*dpr;bg.height=H*dpr;
    function free(x,y,r){if((x-SX)*(x-SX)+(y-SY)*(y-SY)<(r+44)*(r+44))return false;for(var s2=0;s2<=LEN;s2+=10){var pp=at(P,s2);if((pp[0]-x)*(pp[0]-x)+(pp[1]-y)*(pp[1]-y)<(r+26)*(r+26))return false}return x>r&&x<W-r&&y>r&&y<H-r}
    (function(){var g=bg.getContext("2d"),rs=mulberry(d.seed^0x51ed);g.scale(dpr,dpr);
      var gr=g.createLinearGradient(0,0,W*0.4,H);gr.addColorStop(0,LD.g0);gr.addColorStop(1,LD.g1);g.fillStyle=gr;g.fillRect(0,0,W,H);
      // пятна земли: светлые бугры и тёмные низины
      for(var i=0;i<46;i++){var bx=rs()*W,by=rs()*H,br=22+rs()*46,lg=g.createRadialGradient(bx-br*0.3,by-br*0.3,2,bx,by,br);
        if(i%2){lg.addColorStop(0,"rgba(255,255,210,.16)");lg.addColorStop(1,"rgba(255,255,210,0)")}else{lg.addColorStop(0,"rgba(0,24,30,.20)");lg.addColorStop(1,"rgba(0,24,30,0)")}g.fillStyle=lg;g.fillRect(bx-br,by-br,br*2,br*2)}
      // трава пучками: тёмное основание, светлые кончики
      for(var t=0;t<260;t++){var tx=rs()*W,ty=rs()*H,th=4+rs()*5;g.lineCap="round";
        if(LD.wave){g.strokeStyle="rgba("+LD.tuft+","+(0.18+rs()*0.25)+")";g.lineWidth=1.3;g.beginPath();g.moveTo(tx-7,ty);g.quadraticCurveTo(tx-3.5,ty-3,tx,ty);g.quadraticCurveTo(tx+3.5,ty+3,tx+7,ty);g.stroke();continue}
        if(LD.lava&&t%3===0){g.strokeStyle="rgba(255,"+(120+Math.floor(rs()*90))+",40,.55)";g.lineWidth=1.5;g.beginPath();g.moveTo(tx,ty);g.lineTo(tx+rs()*12-6,ty+7);g.lineTo(tx+rs()*14-7,ty+13);g.stroke();continue}
        if(LD.stars&&t%4===0){g.fillStyle="rgba(255,255,210,"+(0.3+rs()*0.6)+")";g.beginPath();g.arc(tx,ty,0.7+rs()*1.3,0,7);g.fill();continue}
        g.fillStyle="rgba(0,30,20,.16)";g.beginPath();g.ellipse(tx+1.5,ty+1.5,4.5,1.8,0,0,7);g.fill();
        for(var k=-1;k<=1;k++){g.strokeStyle=k?"rgba(0,40,24,.30)":"rgba("+LD.tuft+",.55)";g.lineWidth=1.5;g.beginPath();g.moveTo(tx+k*1.6,ty);g.quadraticCurveTo(tx+k*3,ty-th*0.6,tx+k*4.4,ty-th);g.stroke()}}
      // солнечные зайчики
      for(var j=0;j<16;j++){var sx0=rs()*W,sy0=rs()*H,sr=12+rs()*26,sg=g.createRadialGradient(sx0,sy0,1,sx0,sy0,sr);sg.addColorStop(0,"rgba("+LD.sun+",.20)");sg.addColorStop(1,"rgba("+LD.sun+",0)");g.fillStyle=sg;g.beginPath();g.ellipse(sx0,sy0,sr,sr*0.7,-0.6,0,7);g.fill()}

      function trace(){g.beginPath();P.pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])})}
      function stroke(c,w,col,dx,dy,dash){c.save();c.translate(dx||0,dy||0);c.beginPath();P.pts.forEach(function(p,i){i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1])});c.lineWidth=w;c.strokeStyle=col;c.lineCap="round";c.lineJoin="round";c.setLineDash(dash||[]);c.stroke();c.restore()}
      // Борт: длинная мягкая тень, тёмный бок (толщина), светлый верх с бликом.
      g.save();g.filter="blur(5px)";stroke(g,D+24,"rgba(0,22,16,.55)",5,11);g.restore();
      stroke(g,D+22,"#3F230A",0,5);stroke(g,D+22,"#6B3F14",0,2.5);stroke(g,D+22,"#A9702F");stroke(g,D+22,"#D9A45C",0,-1.8);stroke(g,D+18.5,"#B77B37");
      stroke(g,D+18.5,"rgba(90,50,14,.35)",0,0,[1.5,13]);
      // Жёлоб: в отдельном слое — стенка, поверх неё сдвинутое вниз дно, так сверху остаётся видна дальняя стенка.
      var off=cvs(1);off.width=W*dpr;off.height=H*dpr;var o=off.getContext("2d");o.scale(dpr,dpr);
      stroke(o,D+9,"#3A1F08");stroke(o,D+9,"rgba(120,70,24,.55)",0,0,[2,5]);
      o.globalCompositeOperation="source-atop";
      // дно: полоса в тени стенки, затем освещённое дно ещё ниже — тень остаётся только под дальней стенкой
      stroke(o,D+9,"#B98F55",0,7);stroke(o,D+9,"#D9B878",0,10);stroke(o,D+9,"#F4DBA4",0,13);stroke(o,D+9,"#E6C583",0,13,[2,12]);stroke(o,D-8,"#FBEAC2",0,13);
      g.drawImage(off,0,0,W,H);
      // заклёпки с бликом
      for(var s=14;s<LEN;s+=40){var p=at(P,s),q=at(P,s+2),nx=-(q[1]-p[1])/2,ny=(q[0]-p[0])/2;[1,-1].forEach(function(k){var rx=p[0]+nx*(R+8)*k,ry=p[1]+ny*(R+8)*k;g.fillStyle="#6B3F14";g.beginPath();g.arc(rx,ry+0.8,2.1,0,7);g.fill();g.fillStyle="#F2C879";g.beginPath();g.arc(rx,ry,1.8,0,7);g.fill();g.fillStyle="#fff";g.globalAlpha=0.7;g.beginPath();g.arc(rx-0.5,ry-0.6,0.6,0,7);g.fill();g.globalAlpha=1})}

      // Мелочи на земле — с тенями: камни, кусты, грибы, цветы.
      function shadow(x,y,rx,ry){var sh=g.createRadialGradient(x,y,1,x,y,rx);sh.addColorStop(0,"rgba(0,20,14,.5)");sh.addColorStop(1,"rgba(0,20,14,0)");g.save();g.translate(x,y);g.scale(1,ry/rx);g.translate(-x,-y);g.fillStyle=sh;g.beginPath();g.arc(x,y,rx,0,7);g.fill();g.restore()}
      function rock(x,y,r){shadow(x+r*0.5,y+r*0.75,r*1.5,r*0.8);var rg=g.createRadialGradient(x-r*0.4,y-r*0.5,1,x,y,r*1.2);rg.addColorStop(0,"#D5DEE5");rg.addColorStop(0.55,"#8F9CA8");rg.addColorStop(1,"#4C5863");g.fillStyle=rg;g.beginPath();g.ellipse(x,y,r,r*0.78,-0.2,0,7);g.fill();
        g.fillStyle="rgba(255,255,255,.35)";g.beginPath();g.ellipse(x-r*0.3,y-r*0.36,r*0.36,r*0.16,-0.4,0,7);g.fill();g.fillStyle="rgba(60,140,90,.5)";g.beginPath();g.ellipse(x+r*0.2,y-r*0.5,r*0.34,r*0.14,0.3,0,7);g.fill()}
      function bush(x,y,r){shadow(x+r*0.6,y+r*0.8,r*1.7,r*0.9);[[0,0,1],[-0.6,0.15,0.72],[0.62,0.2,0.7],[0.1,-0.5,0.66]].forEach(function(b0,i){var bx=x+b0[0]*r,by=y+b0[1]*r,br=r*b0[2],bgr=g.createRadialGradient(bx-br*0.4,by-br*0.45,1,bx,by,br);bgr.addColorStop(0,LD.la);bgr.addColorStop(0.6,LD.lb);bgr.addColorStop(1,LD.ld);g.fillStyle=bgr;g.beginPath();g.arc(bx,by,br,0,7);g.fill()});
        for(var i2=0;i2<7;i2++){g.fillStyle="rgba(255,255,220,.28)";g.beginPath();g.ellipse(x+(rs()-0.6)*r*1.2,y+(rs()-0.7)*r,r*0.16,r*0.08,rs()*3,0,7);g.fill()}}
      function shroom(x,y,r){shadow(x+r*0.5,y+r*0.9,r*1.3,r*0.6);g.fillStyle="#F3E7D0";g.fillRect(x-r*0.22,y-r*0.1,r*0.44,r*0.9);var mg=g.createRadialGradient(x-r*0.3,y-r*0.6,1,x,y-r*0.2,r);mg.addColorStop(0,"#FF8C7A");mg.addColorStop(1,"#C92A2A");g.fillStyle=mg;g.beginPath();g.ellipse(x,y-r*0.2,r,r*0.66,0,3.1416,6.2832);g.fill();g.fillStyle="#fff";[[-0.45,-0.45],[0.1,-0.6],[0.5,-0.36]].forEach(function(q2){g.beginPath();g.arc(x+q2[0]*r,y+q2[1]*r,r*0.13,0,7);g.fill()})}
      function flower(x,y,r,c){g.fillStyle="rgba(0,20,14,.3)";g.beginPath();g.ellipse(x+1.5,y+2.2,r*1.5,r,0,0,7);g.fill();for(var k=0;k<5;k++){var a=k*1.2566;g.fillStyle=c;g.beginPath();g.ellipse(x+Math.cos(a)*r,y+Math.sin(a)*r,r*0.8,r*0.55,a,0,7);g.fill()}g.fillStyle="#FFE36B";g.beginPath();g.arc(x,y,r*0.55,0,7);g.fill()}
      var kinds=[[rock,9,3],[bush,11,4],[rock,6,4],[shroom,5,3]];kinds.forEach(function(kd){var n=0,guard=0;while(n<kd[2]&&guard++<260){var x=14+rs()*(W-28),y=14+rs()*(H-28),r=kd[1]*(0.8+rs()*0.5);if(free(x,y,r)){kd[0](x,y,r);n++}}});
      var fc=LD.fl,placed=0,guard2=0;while(placed<10&&guard2++<300){var fx0=10+rs()*(W-20),fy0=10+rs()*(H-20);if(free(fx0,fy0,2)){flower(fx0,fy0,3.2+rs()*1.6,fc[placed%3]);placed++}}

      // Каменный идол: у него есть высота — видны бок и верхняя грань с пастью.
      var e=at(P,LEN);g.save();g.translate(e[0],e[1]);
      var is=g.createRadialGradient(8,16,2,8,16,40);is.addColorStop(0,"rgba(0,20,14,.6)");is.addColorStop(1,"rgba(0,20,14,0)");g.fillStyle=is;g.fillRect(-40,-30,90,90);
      g.fillStyle="#3D4750";g.beginPath();g.ellipse(0,9,26,24,0,0,7);g.fill();g.fillRect(-26,-3,52,12);
      var sd=g.createLinearGradient(-26,0,26,0);sd.addColorStop(0,"#7B8894");sd.addColorStop(0.5,"#5E6A75");sd.addColorStop(1,"#38424B");g.fillStyle=sd;g.beginPath();g.ellipse(0,8,26,24,0,0,3.1416);g.fill();g.fillRect(-26,-4,52,12);
      var sg2=g.createRadialGradient(-8,-14,3,0,-4,27);sg2.addColorStop(0,"#D7E0E7");sg2.addColorStop(0.6,"#97A4AF");sg2.addColorStop(1,"#6A7783");g.fillStyle=sg2;g.beginPath();g.ellipse(0,-4,26,24,0,0,7);g.fill();
      g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=1.6;g.beginPath();g.ellipse(0,-4,24,22,0,3.4,5.4);g.stroke();
      var mg2=g.createRadialGradient(0,2,1,0,2,15);mg2.addColorStop(0,"#FFC04A");mg2.addColorStop(0.4,"#D4480F");mg2.addColorStop(1,"#1D0B06");g.fillStyle=mg2;g.beginPath();g.ellipse(0,1,14.5,12.5,0,0,7);g.fill();
      g.fillStyle="#F1F4F6";[-8.5,-3,2.5,8].forEach(function(x){g.beginPath();g.moveTo(x-2.7,-9.5);g.lineTo(x+2.7,-9.5);g.lineTo(x,-3);g.closePath();g.fill()});
      g.fillStyle="#C9D2D9";[-5.5,0,5.5].forEach(function(x){g.beginPath();g.moveTo(x-2.4,12.5);g.lineTo(x+2.4,12.5);g.lineTo(x,7);g.closePath();g.fill()});
      g.fillStyle="#FFE36B";g.beginPath();g.ellipse(-9.5,-17,4.2,2.7,0.35,0,7);g.ellipse(9.5,-17,4.2,2.7,-0.35,0,7);g.fill();g.fillStyle="#1D0B06";g.beginPath();g.arc(-9.5,-17,1.4,0,7);g.arc(9.5,-17,1.4,0,7);g.fill();
      g.restore();
      // Пень под обезьянкой: высокий, с корнями и длинной тенью.
      g.save();g.translate(SX,SY);var ps=g.createRadialGradient(10,34,3,10,34,52);ps.addColorStop(0,"rgba(0,20,14,.6)");ps.addColorStop(1,"rgba(0,20,14,0)");g.fillStyle=ps;g.fillRect(-50,-10,120,100);
      g.fillStyle="#4A2A0C";[[-30,30,9,5,0.5],[28,32,10,5,-0.4],[-6,38,9,5,0]].forEach(function(r0){g.beginPath();g.ellipse(r0[0],r0[1],r0[2],r0[3],r0[4],0,7);g.fill()});
      var sdg=g.createLinearGradient(-33,0,33,0);sdg.addColorStop(0,"#7A4A1C");sdg.addColorStop(0.45,"#5A3410");sdg.addColorStop(1,"#35200A");g.fillStyle=sdg;g.beginPath();g.ellipse(0,28,33,17,0,0,7);g.fill();g.fillRect(-33,10,66,18);
      g.strokeStyle="rgba(30,14,0,.35)";g.lineWidth=1.4;[-22,-10,3,16,25].forEach(function(x){g.beginPath();g.moveTo(x,16);g.lineTo(x+1.5,38);g.stroke()});
      var tg=g.createRadialGradient(-8,4,2,0,10,36);tg.addColorStop(0,"#FBE3B4");tg.addColorStop(1,"#C48A45");g.fillStyle=tg;g.beginPath();g.ellipse(0,10,33,17,0,0,7);g.fill();
      g.strokeStyle="rgba(120,70,20,.45)";g.lineWidth=1.3;[0.8,0.56,0.32].forEach(function(k){g.beginPath();g.ellipse(-2,10,33*k,17*k,0,0,7);g.stroke()});
      g.strokeStyle="rgba(255,255,255,.5)";g.lineWidth=1.5;g.beginPath();g.ellipse(0,10,32,16,0,3.5,5.2);g.stroke();
      g.restore();
      // Затемнение к краям: взгляд собирается в центр, поле кажется глубже.
      var vg=g.createRadialGradient(W/2,H/2,H*0.30,W/2,H/2,H*0.78);vg.addColorStop(0,"rgba(0,16,20,0)");vg.addColorStop(1,"rgba(0,16,20,.50)");g.fillStyle=vg;g.fillRect(0,0,W,H);
    })();
    // Пальмы по углам: каждая — свой спрайт (тень рисуем отдельно на поле), рисуются поверх кокосов и качаются.
    (function(){
      function palm(len,seed){var z=Math.ceil(len*2.3),c=cvs(1);c.width=c.height=z*dpr;var g=c.getContext("2d"),rs=mulberry(seed);g.scale(dpr,dpr);g.translate(z/2,z/2);
        for(var i=0;i<9;i++){var a=i*0.698+rs()*0.3,l=len*(0.78+rs()*0.26),w=l*0.2;g.save();g.rotate(a);
          var lg=g.createLinearGradient(0,-w,0,w);lg.addColorStop(0,LD.la);lg.addColorStop(0.5,LD.lc);lg.addColorStop(1,LD.ld);g.fillStyle=lg;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*0.45,-w*1.15,l,0);g.quadraticCurveTo(l*0.45,w*1.15,0,0);g.fill();
          g.strokeStyle="rgba(0,40,24,.45)";g.lineWidth=1.6;g.beginPath();g.moveTo(2,0);g.quadraticCurveTo(l*0.5,-1.5,l-2,0);g.stroke();
          g.strokeStyle="rgba(0,40,24,.28)";g.lineWidth=1;for(var v=1;v<9;v++){var vx=l*v/9.6,vw=w*Math.sin(v/9*3.1416)*0.95;g.beginPath();g.moveTo(vx,0);g.lineTo(vx+l*0.06,-vw);g.moveTo(vx,0);g.lineTo(vx+l*0.06,vw);g.stroke()}
          g.strokeStyle="rgba(255,255,220,.35)";g.lineWidth=1.4;g.beginPath();g.moveTo(l*0.15,-w*0.3);g.quadraticCurveTo(l*0.5,-w*0.75,l*0.85,-w*0.12);g.stroke();g.restore()}
        // гроздь кокосов в середине
        [[-5,-3],[5,-4],[0,5],[-7,6],[7,5]].forEach(function(q,i){var cg=g.createRadialGradient(q[0]-2,q[1]-2.5,0.5,q[0],q[1],6.5);cg.addColorStop(0,"#B98248");cg.addColorStop(1,"#4A2A0C");g.fillStyle=cg;g.beginPath();g.arc(q[0],q[1],6.2-(i>2?1:0),0,7);g.fill()});
        return {c:c,z:z}}
      [[2,2,0.75,86],[W-2,2,2.4,86],[-6,H*0.56,0.1,52],[W+6,H*0.42,3.2,52]].forEach(function(q,i){var pm=palm(q[3],d.seed+i*77);palms.push({x:q[0],y:q[1],a:q[2],s:pm,ph:i*1.7})});
      // тени пальм ложатся на поле и жёлоб
      var g=bg.getContext("2d");g.save();g.globalAlpha=0.30;g.filter="blur(4px)";palms.forEach(function(pm){g.save();g.translate(pm.x+9,pm.y+13);g.rotate(pm.a);g.globalCompositeOperation="source-over";
        var t=cvs(1);t.width=t.height=pm.s.z*dpr;var tg=t.getContext("2d");tg.drawImage(pm.s.c,0,0);tg.globalCompositeOperation="source-in";tg.fillStyle="#00140E";tg.fillRect(0,0,t.width,t.height);
        g.drawImage(t,-pm.s.z/2,-pm.s.z/2,pm.s.z,pm.s.z);g.restore()});g.restore();
    })();
    }
    // ───── Объёмная сцена (jc3d.js). Нет WebGL, бандла или сцена не собралась — остаётся плоский вид. ─────
    var r3=null,inEl=root.querySelector(".jcc-in"),keep3=false;try{keep3=/[?&]3d=1(&|$)/.test(location.search)}catch(x){}
    try{if(window.JC3D&&JC3D.coco&&JC3D.supported()&&!/[?&]3d=0(&|$)/.test(location.search)){
      r3=JC3D.coco(inEl,{W:W,H:H,D:D,SX:SX,SY:SY,MZ:MZ,pts:P.pts,land:LD,landIdx:d.land||0,colors:CA,seed:d.seed,lite:!!window.jc3dLite,cb:cb});
      cv.style.position="relative";root.classList.add("d3");window.jcEv&&jcEv("view3d",{game:"coco",ok:1,lite:window.jc3dLite?1:0})}}
    catch(e){r3=null;try{console.error("coco3d",e);window.jcEv&&jcEv("view3d",{game:"coco",ok:0,err:String(e&&e.message||e).slice(0,80)})}catch(x){}}
    if(!r3)buildFlat();
    // Телефон не тянет сцену: дальше и до завтра — плоский вид.
    var slowN=0,seenN=0,sumDt=0;
    function drop3(){if(!r3)return;try{r3.destroy()}catch(x){}r3=null;root.classList.remove("d3");buildFlat();try{localStorage.setItem("jccoco_flat",String(Date.now()))}catch(x){}window.jcEv&&jcEv("view3d",{game:"coco",ok:0,err:"slow"})}
    function pj(x,y){return r3?r3.project(x,y):[x,y]}

    // ───── Цепочка ─────
    // balls[0] — первый шар (ближе всех к мешку), s — путь от начала дорожки.
    function joined(i){return balls[i].s-balls[i+1].s<=D+0.6}
    function spawn(){while(pending.length&&(!balls.length||balls[balls.length-1].s>=D))balls.push({c:pending.shift(),s:balls.length?balls[balls.length-1].s-D:0,born:0})}
    function popAt(i){if(i<0||i>=balls.length)return false;var c=balls[i].c,a=i,b=i;
      while(a>0&&balls[a-1].c===c&&joined(a-1))a--;while(b<balls.length-1&&balls[b+1].c===c&&joined(b))b++;
      if(b-a+1<3)return false;
      var mid=at(P,balls[Math.round((a+b)/2)].s);for(var k=a;k<=b;k++){var p=at(P,balls[k].s);burst(p[0],p[1],c)}
      var n=b-a+1;balls.splice(a,n);popped+=n;combo++;comboMax=Math.max(comboMax,combo);mood=1;moodT=1.1;score+=n*10*combo;fx.push({k:"txt",x:Math.max(30,Math.min(W-30,mid[0])),y:mid[1],s:"+"+n*10*combo,t:0,sm:1});if(combo>1||n>=5)shake=0.28;
      api.sfx("note",Math.min(7,1+combo+Math.floor(n/2)));api.buzz(combo>1?[20,30,20]:15);
      if(combo>1){back=Math.min(1.2,0.45*combo);var m=at(P,a<balls.length?balls[a].s:(balls.length?balls[balls.length-1].s:0));fx.push({k:"txt",x:Math.max(56,Math.min(W-56,m[0])),y:m[1]-26,s:T("cc_combo")+" ×"+combo,t:0})}
      // Новые выстрелы — только из оставшихся цветов.
      var pr=present();if(pr.length){if(pr.indexOf(cur)<0)cur=draw1();if(pr.indexOf(nxt)<0)nxt=draw1()}
      hud();return true}
    function step(dt){
      spawn();if(!balls.length)return;
      var front=balls[0].s;if(rush&&(front>LEN*0.3||!pending.length&&front>LEN*0.15))rush=false;
      var v=d.speed*(rush?9:1)*(d.demo&&!rush?0.55:1);
      // Последний шар толкает конвейер; после серии цепочка ненадолго откатывается.
      var tail=balls.length-1;
      if(back>0){back-=dt;var j=tail;while(j>0&&joined(j-1))j--;for(var k=j;k<=tail;k++)balls[k].s-=d.speed*2.2*dt}
      else balls[tail].s+=v*dt;
      for(var i2=tail-1;i2>=0;i2--)if(balls[i2].s<balls[i2+1].s+D)balls[i2].s=balls[i2+1].s+D;
      // Разрыв с одинаковыми краями стягивается: передняя часть едет назад до касания.
      for(var g=0;g<balls.length-1;g++){if(joined(g)||balls[g].c!==balls[g+1].c)continue;
        var a=g;while(a>0&&joined(a-1))a--;var gap=balls[g].s-balls[g+1].s-D,mv=Math.min(gap,460*dt);
        for(var k2=a;k2<=g;k2++)balls[k2].s-=mv;
        if(gap-mv<=0.6){if(!popAt(g))api.sfx("tap")}break}
      balls.forEach(function(b){if(b.born<1)b.born=Math.min(1,b.born+dt*7)});
      if(balls.length){maxProg=Math.max(maxProg,balls[0].s/LEN);if(balls[0].s>=LEN)lose()}}

    // ───── Выстрел ─────
    function fire(ang){if(done||lost||shot)return;hideHand();api.play();shotsN++;combo=0;hintAim=null;lastAng=ang;aim=null;kick=0.2;api.sfx("move");
      shot={x:SX+Math.cos(ang)*MZ,y:SY+Math.sin(ang)*MZ,dx:Math.cos(ang),dy:Math.sin(ang),c:cur,rot:0,tr:[]};cur=nxt;nxt=draw1();hud()}
    function hitIndex(x,y){var best=-1,bd=(D*0.86)*(D*0.86);for(var i=0;i<balls.length;i++){if(balls[i].s<-R)continue;var p=at(P,balls[i].s),ex=p[0]-x,ey=p[1]-y,dd=ex*ex+ey*ey;if(dd<bd){bd=dd;best=i}}return best}
    function insert(k,x,y,c){var b=balls[k],f=at(P,b.s+R),r=at(P,b.s-R),df=(f[0]-x)*(f[0]-x)+(f[1]-y)*(f[1]-y),dr=(r[0]-x)*(r[0]-x)+(r[1]-y)*(r[1]-y);
      var idx=df<dr?k:k+1,s=df<dr?b.s+D:b.s;balls.splice(idx,0,{c:c,s:s,born:0.35});
      for(var i=idx-1;i>=0;i--)if(balls[i].s<balls[i+1].s+D)balls[i].s=balls[i+1].s+D;
      if(idx<balls.length-1&&balls[idx].s<balls[idx+1].s+D){balls[idx].s=balls[idx+1].s+D;for(var j=idx-1;j>=0;j--)if(balls[j].s<balls[j+1].s+D)balls[j].s=balls[j+1].s+D}
      if(!popAt(idx)){api.sfx("tap");var p=at(P,balls[idx].s);fx.push({k:"bump",x:p[0],y:p[1],t:0})}}
    function moveShot(dt){if(!shot)return;var left=920*dt;
      shot.rot+=dt*14;shot.tr.push([shot.x,shot.y]);if(shot.tr.length>7)shot.tr.shift();
      while(left>0&&shot){var m=Math.min(6,left);left-=m;shot.x+=shot.dx*m;shot.y+=shot.dy*m;
        var k=hitIndex(shot.x,shot.y);if(k>=0){var s=shot;shot=null;insert(k,s.x,s.y,s.c);break}
        if(shot.x<-R||shot.x>W+R||shot.y<-R||shot.y>H+R){shot=null;combo=0}}}
    function ray(ang,max){var x=SX+Math.cos(ang)*MZ,y=SY+Math.sin(ang)*MZ,dx=Math.cos(ang),dy=Math.sin(ang),pts=[],len=0;
      while(len<(max||700)){x+=dx*6;y+=dy*6;len+=6;if(x<0||x>W||y<0||y>H)break;if(hitIndex(x,y)>=0){pts.push([x,y,1]);break}if(len%18<6)pts.push([x,y])}return pts}

    function win(){if(done)return;done=true;mood=1;moodT=9;root.classList.add("win");api.sfx("win");
      window.jcEv&&jcEv("coco_end",{level:api.level,result:"win",shots:shotsN,combo:comboMax,reach:Math.round(maxProg*100),sec:Math.round((Date.now()-startAt)/1000)});
      api.arm(maxProg<0.55?3:maxProg<0.8?2:1);later(function(){api.win(maxProg<0.55?3:maxProg<0.8?2:1)},700)}
    function lose(){if(lost||done)return;lost=true;mood=2;moodT=9;shake=0.35;api.buzz([30,40,30]);
      window.jcEv&&jcEv("coco_end",{level:api.level,result:"lose",shots:shotsN,combo:comboMax,left:balls.length+pending.length,sec:Math.round((Date.now()-startAt)/1000)});
      later(function(){api.lose(T("cc_low"),{revive:revive,reviveLabel:"🥥 "+T("cc_back")})},450)}
    // Вторая попытка: первые восемь шаров лопаются, цепочка откатывается на треть пути.
    function revive(){var n=Math.min(8,balls.length);for(var i=0;i<n;i++){var p=at(P,Math.min(LEN,balls[i].s));burst(p[0],p[1],balls[i].c)}
      balls.splice(0,n);var sh=LEN*0.34;balls.forEach(function(b){b.s-=sh});lost=false;mood=0;moodT=0;maxProg=Math.min(maxProg,0.79);hud();last=0;loop()}
    function swap(){if(done||lost)return;var t=cur;cur=nxt;nxt=t;api.sfx("tap");hud()}
    // Куда стрелять шаром цвета c: в пару того же цвета (pair) или хотя бы к одиночному шару.
    // Берём только места, до которых выстрел долетает, не задев другой виток.
    function reach(s){if(s<R||s>LEN)return null;var p=at(P,s),a=Math.atan2(p[1]-SY,p[0]-SX),r=ray(a),e=r[r.length-1];
      return e&&e[2]&&Math.abs(e[0]-p[0])<D&&Math.abs(e[1]-p[1])<D?a:null}
    function findAim(c,pair){for(var i=0;i<balls.length;i++){if(balls[i].c!==c)continue;
        if(pair){if(i<balls.length-1&&balls[i+1].c===c&&joined(i)){var a=reach(balls[i].s-R);if(a!=null)return a}}
        else{var b=reach(balls[i].s);if(b!=null)return b}}return null}
    // Подсказка: тройка текущим шаром, иначе тройка следующим (меняем шары), иначе пара.
    function hint(){if(done||lost)return false;var best=findAim(cur,true);
      if(best==null&&findAim(nxt,true)!=null){swap();best=findAim(cur,true)}
      if(best==null)best=findAim(cur,false);
      if(best==null&&balls.length){var p0=at(P,Math.max(R,Math.min(LEN,balls[0].s)));best=Math.atan2(p0[1]-SY,p0[0]-SX)}
      if(best==null)return false;hintAim=best;later(function(){hintAim=null},2600)}

    // ───── Рисование ─────
    function hud(){var n=balls.length+pending.length;cntEl.textContent=n;
      var g=nxCv.getContext("2d");g.clearRect(0,0,96,96);g.drawImage(body[nxt],4,4,88,88);g.drawImage(gloss,4,4,88,88);if(badge)g.drawImage(badge[nxt],4,4,88,88)}
    // Всплеск: цветные брызги, осколки скорлупы и кольцо.
    function burst(x,y,c){fx.push({k:"ring",x:x,y:y,c:c,t:0});if(calm)return;var q0=pj(x,y);x=q0[0];y=q0[1];
      for(var i=0;i<9;i++){var a=Math.random()*6.283,v=70+Math.random()*150;parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-30,r:2+Math.random()*3.2,c:i%3?CA[c]:mix(CA[c],0.5,1),t:0,l:0.45+Math.random()*0.3})}
      for(var j=0;j<3;j++){var a2=Math.random()*6.283,v2=60+Math.random()*90;parts.push({x:x,y:y,vx:Math.cos(a2)*v2,vy:Math.sin(a2)*v2-40,r:2.6,c:"#6B3F14",t:0,l:0.6,sq:1,w:Math.random()*6})}}
    function dots(ang,col){var r=ray(ang);r.forEach(function(q,i){if(r3){var w=pj(q[0],q[1]);q=[w[0],w[1],q[2]]}var a=Math.max(0.25,1-i*0.03),z=q[2]?0:3.1-((clock*8+i)%3)*0.25;
        if(q[2]){ctx.globalAlpha=0.9;ctx.strokeStyle="rgba(20,40,30,.55)";ctx.lineWidth=5;ctx.beginPath();ctx.arc(q[0],q[1],9,0,7);ctx.stroke();ctx.strokeStyle=col;ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(q[0],q[1],9,0,7);ctx.stroke()}
        else{ctx.globalAlpha=a*0.5;ctx.fillStyle="rgba(10,40,30,1)";ctx.beginPath();ctx.arc(q[0],q[1]+1.5,z+0.8,0,7);ctx.fill();ctx.globalAlpha=a;ctx.fillStyle=col;ctx.beginPath();ctx.arc(q[0],q[1],z,0,7);ctx.fill()}});ctx.globalAlpha=1}
    function monkey(ang,dt){var bob=calm?0:Math.sin(clock*3.2)*1.1,sq=kick>0?kick/0.2:0,hx=Math.cos(ang),hy=Math.sin(ang),m=mood;
      ctx.save();ctx.translate(SX,SY-4+bob);
      // хвост
      ctx.strokeStyle="#6B3F14";ctx.lineWidth=5;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-10,17);ctx.bezierCurveTo(-30,22,-34,2,-24,0);ctx.bezierCurveTo(-18,-1,-17,7,-22,8);ctx.stroke();
      // тело
      ctx.fillStyle="#7A4A21";ctx.beginPath();ctx.ellipse(0,13,14,12,0,0,7);ctx.fill();ctx.fillStyle="#F3CF9C";ctx.beginPath();ctx.ellipse(0,15,8,8,0,0,7);ctx.fill();
      // рука тянется туда, куда летит кокос
      var reach=MZ-13-sq*7,ax=hx*reach,ay=hy*reach+4;ctx.strokeStyle="#7A4A21";ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(hx>0?9:-9,9);ctx.quadraticCurveTo((hx>0?12:-12)+ax*0.3,10+ay*0.2,ax,ay);ctx.stroke();
      ctx.fillStyle="#F3CF9C";ctx.beginPath();ctx.arc(ax,ay,4.4,0,7);ctx.fill();
      ctx.strokeStyle="#7A4A21";ctx.beginPath();ctx.moveTo(hx>0?-9:9,9);ctx.lineTo(hx>0?-15:15,m===1?-2:17);ctx.stroke();ctx.fillStyle="#F3CF9C";ctx.beginPath();ctx.arc(hx>0?-15:15,m===1?-2:17,3.8,0,7);ctx.fill();
      // голова
      ctx.translate(hx*1.6,-5+hy*1.2-sq*1.5);
      ctx.fillStyle="#6B3F14";ctx.beginPath();ctx.arc(-17,-1,7.5,0,7);ctx.arc(17,-1,7.5,0,7);ctx.fill();ctx.fillStyle="#F2A98C";ctx.beginPath();ctx.arc(-17,-1,4.2,0,7);ctx.arc(17,-1,4.2,0,7);ctx.fill();
      var hg=ctx.createRadialGradient(-5,-9,2,0,0,19);hg.addColorStop(0,"#A86B33");hg.addColorStop(1,"#70431B");ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,0,17.5,0,7);ctx.fill();
      ctx.fillStyle="#70431B";ctx.beginPath();ctx.moveTo(-4,-16);ctx.lineTo(0,-23);ctx.lineTo(1.5,-17);ctx.lineTo(6,-21);ctx.lineTo(5,-15);ctx.closePath();ctx.fill();
      ctx.fillStyle="#F6D9AE";ctx.beginPath();ctx.arc(-6.2,-2.5,7.6,0,7);ctx.arc(6.2,-2.5,7.6,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,6.5,11.5,8.5,0,0,7);ctx.fill();
      // глаза следят за прицелом
      if(m===1){ctx.strokeStyle="#2A1606";ctx.lineWidth=2.2;ctx.beginPath();ctx.arc(-6.2,-1.5,3.6,3.5,5.9);ctx.stroke();ctx.beginPath();ctx.arc(6.2,-1.5,3.6,3.5,5.9);ctx.stroke()}
      else{var er=m===2?5.2:4.5,pr=m===2?1.7:2.5;ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(-6.2,-3,er,0,7);ctx.arc(6.2,-3,er,0,7);ctx.fill();
        ctx.fillStyle="#1B0F06";ctx.beginPath();ctx.arc(-6.2+hx*1.7,-3+hy*1.7,pr,0,7);ctx.arc(6.2+hx*1.7,-3+hy*1.7,pr,0,7);ctx.fill();
        ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(-7+hx*1.7,-4+hy*1.7,0.9,0,7);ctx.arc(5.4+hx*1.7,-4+hy*1.7,0.9,0,7);ctx.fill()}
      ctx.fillStyle="#8A5A3A";ctx.beginPath();ctx.arc(-1.7,4,0.9,0,7);ctx.arc(1.7,4,0.9,0,7);ctx.fill();
      if(m===1){ctx.fillStyle="#5A1E1E";ctx.beginPath();ctx.moveTo(-6,7.5);ctx.quadraticCurveTo(0,16,6,7.5);ctx.closePath();ctx.fill();ctx.fillStyle="#FF7E8E";ctx.beginPath();ctx.ellipse(0,11,2.6,1.6,0,0,7);ctx.fill()}
      else if(m===2){ctx.fillStyle="#5A1E1E";ctx.beginPath();ctx.ellipse(0,10,2.8,3.4,0,0,7);ctx.fill()}
      else{ctx.strokeStyle="#6B3515";ctx.lineWidth=1.8;ctx.beginPath();ctx.arc(0,6.5,5,0.45,2.7);ctx.stroke()}
      ctx.restore()}
    function render(dt){clock+=dt;if(kick>0)kick-=dt;if(moodT>0){moodT-=dt;if(moodT<=0&&!done&&!lost)mood=0}
      var front=balls.length?balls[0].s/LEN:0;if(!done&&!lost&&moodT<=0)mood=front>0.8?2:0;
      ctx.save();if(shake>0){shake-=dt;if(!calm){var k=shake*14;ctx.translate((Math.random()-0.5)*k,(Math.random()-0.5)*k)}}
      ctx.clearRect(-8,-8,W+16,H+16);
      var a=aim!=null?aim:hintAim,ang=a!=null?a:lastAng;
      if(r3){r3.frame({balls:balls,at:function(s){return at(P,s)},LEN:LEN,shot:shot,cur:cur,ang:ang,held:!done&&!lost&&!shot,kick:kick,mood:mood,front:front,done:done,clock:clock,shake:Math.max(0,shake),calm:calm});
        if(a!=null&&!shot&&!done&&!lost)dots(a,hintAim!=null&&aim==null?"#FFE36B":"#fff")}
      else{ctx.drawImage(bg,0,0,W,H);
      // Идол разгорается, когда цепочка близко.
      if(front>0.6&&!done){var e=at(P,LEN),hot=Math.min(1,(front-0.6)/0.3),pu=0.55+0.45*Math.sin(clock*9);var gg=ctx.createRadialGradient(e[0],e[1]+5,2,e[0],e[1]+5,30+hot*14);gg.addColorStop(0,"rgba(255,170,40,"+(0.75*hot*pu)+")");gg.addColorStop(1,"rgba(255,80,20,0)");ctx.fillStyle=gg;ctx.fillRect(e[0]-50,e[1]-50,100,100)}
      for(var i=balls.length-1;i>=0;i--){var b=balls[i];if(b.s<-R||b.s>LEN+R)continue;var p=at(P,b.s),sc=0.55+0.45*b.born;if(b.s>LEN-R)sc*=Math.max(0.3,(LEN+R-b.s)/D);orb(p[0],p[1],b.c,sc,1,b.s/R)}
      if(a!=null&&!shot&&!done&&!lost)dots(a,hintAim!=null&&aim==null?"#FFE36B":"#fff");
      if(shot){shot.tr.forEach(function(q,i){ctx.globalAlpha=(i+1)/shot.tr.length*0.28;ctx.fillStyle=CA[shot.c];ctx.beginPath();ctx.arc(q[0],q[1],R*(0.4+i*0.07),0,7);ctx.fill()});ctx.globalAlpha=1;orb(shot.x,shot.y,shot.c,1,1,shot.rot)}
      monkey(ang,dt);
      if(!done&&!lost&&!shot){var kz=kick>0?0.6+0.4*(1-kick/0.2):1;orb(SX+Math.cos(ang)*MZ,SY+Math.sin(ang)*MZ,cur,kz,1,0)}
      // Пальмы поверх кокосов: лёгкое покачивание.
      palms.forEach(function(pm){ctx.save();ctx.translate(pm.x,pm.y);ctx.rotate(pm.a+(calm?0:Math.sin(clock*1.1+pm.ph)*0.035));ctx.drawImage(pm.s.c,-pm.s.z/2,-pm.s.z/2,pm.s.z,pm.s.z);ctx.restore()});
      // Косые лучи света сквозь листву и пылинки в них.
      if(!calm){for(var ri=0;ri<3;ri++){var rx=-40+ri*120+Math.sin(clock*0.25+ri)*14,ra=0.05+0.03*Math.sin(clock*0.7+ri*2);ctx.fillStyle="rgba("+LD.sun+","+ra+")";ctx.beginPath();ctx.moveTo(rx,-10);ctx.lineTo(rx+46,-10);ctx.lineTo(rx+250,H+10);ctx.lineTo(rx+150,H+10);ctx.closePath();ctx.fill()}
        for(var mi=0;mi<10;mi++){var mx=(mi*71+clock*(6+mi%4*3))%W,my=(mi*113+Math.sin(clock*0.6+mi)*18+clock*4)%H;ctx.fillStyle="rgba(255,255,220,"+(0.25+0.25*Math.sin(clock*2+mi))+")";ctx.beginPath();ctx.arc(mx,my,1.1+mi%3*0.5,0,7);ctx.fill()}}
      }
      parts=parts.filter(function(q){q.t+=dt;if(q.t>=q.l)return false;q.vx*=0.94;q.vy=q.vy*0.94+260*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;var f=1-q.t/q.l;ctx.globalAlpha=Math.min(1,f*1.6);ctx.fillStyle=q.c;
        if(q.sq){ctx.save();ctx.translate(q.x,q.y);ctx.rotate(q.w+q.t*9);ctx.fillRect(-q.r,-q.r*0.6,q.r*2,q.r*1.2);ctx.restore()}else{ctx.beginPath();ctx.arc(q.x,q.y,q.r*(0.4+f*0.6),0,7);ctx.fill()}return true});ctx.globalAlpha=1;
      fx=fx.filter(function(f0){f0.t+=dt;var f=f0;if(r3&&f0.k!=="txt"||r3&&!f0.big){var w=pj(f0.x,f0.y);f={k:f0.k,x:w[0],y:w[1],c:f0.c,t:f0.t,s:f0.s,sm:f0.sm,big:f0.big};if(f.k==="txt")f.x=Math.max(30,Math.min(W-30,f.x))}
        if(f.k==="ring"){var t=f.t/0.34;if(t>=1)return false;orb(f.x,f.y,f.c,1+t*0.7,(1-t)*0.8,0,1);ctx.strokeStyle="rgba(255,255,255,"+(1-t)+")";ctx.lineWidth=3*(1-t)+0.5;ctx.beginPath();ctx.arc(f.x,f.y,R*(0.9+t*1.5),0,7);ctx.stroke();return true}
        if(f.k==="bump"){var t2=f.t/0.22;if(t2>=1)return false;ctx.strokeStyle="rgba(255,255,255,"+(0.75*(1-t2))+")";ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(f.x,f.y,R*(1+t2*0.55),0,7);ctx.stroke();return true}
        if(f.k==="txt"){if(f.t<0)return true;var L=f.big?2.2:f.sm?0.75:1.05,t3=f.t/L;if(t3>=1)return false;var pop=Math.min(1,f.t/0.12),z=(f.big?30:f.sm?15:21)*(0.6+0.4*pop);ctx.globalAlpha=1-t3*t3*t3;ctx.font="800 "+z+"px Manrope,system-ui,sans-serif";ctx.textAlign="center";ctx.lineJoin="round";ctx.lineWidth=f.sm?4:5.5;ctx.strokeStyle="#4A2206";
          var ty=f.y-(f.sm?10:0)-t3*(f.sm?26:20);ctx.strokeText(f.s,f.x,ty);ctx.fillStyle=f.sm?"#fff":"#FFD426";ctx.fillText(f.s,f.x,ty);ctx.globalAlpha=1;return true}
        return false});
      if(front>0.8&&!done){var va=(front-0.8)/0.2*(0.5+0.25*Math.sin(clock*9)),vg=ctx.createRadialGradient(W/2,H/2,H*0.36,W/2,H/2,H*0.72);vg.addColorStop(0,"rgba(255,40,30,0)");vg.addColorStop(1,"rgba(255,40,30,"+Math.min(0.55,va)+")");ctx.fillStyle=vg;ctx.fillRect(0,0,W,H)}
      ctx.restore()}
    // Пауза: вкладка скрыта или поверх игры открыто окно (меню, победа, проигрыш).
    function paused(){if(document.hidden)return true;var o=document.querySelectorAll(".overlay");for(var i=0;i<o.length;i++)if(!o[i].hidden&&o[i].getClientRects().length)return true;return false}
    function loop(){if(dead||raf)return;raf=requestAnimationFrame(function tick(now){raf=0;if(dead)return;
        var dt=last?Math.min(0.05,(now-last)/1000):0.016;last=now;
        if(paused()){last=0}else{if(!done&&!lost){step(dt);moveShot(dt);if(!balls.length&&!pending.length&&!shot)win()}
          // Замер плавности 3D: после первой секунды каждые 45 кадров; если средний кадр дольше 30 мс или треть кадров
          // дольше 45 мс — переходим на плоский вид и запоминаем это для телефона.
          if(r3&&!keep3&&last&&clock>1){seenN++;sumDt=(sumDt||0)+dt;if(dt>0.05)slowN++;if(seenN>=45){if(slowN*2>seenN)drop3();seenN=0;slowN=0;sumDt=0}}
          render(dt)}
        raf=requestAnimationFrame(tick)})}

    // ───── Управление ─────
    function angAt(e){var b=cv.getBoundingClientRect(),x=(e.clientX-b.left)*W/b.width,y=(e.clientY-b.top)*H/b.height;
      if(r3){var w=r3.unproject(e.clientX,e.clientY);if(!w)return null;x=w[0];y=w[1]}var dx=x-SX,dy=y-SY;return dx*dx+dy*dy<18*18?null:Math.atan2(dy,dx)}
    cv.addEventListener("pointerdown",function(e){if(done||lost)return;down=true;try{cv.setPointerCapture(e.pointerId)}catch(x){}var a=angAt(e);if(a!=null)aim=a;e.preventDefault()});
    cv.addEventListener("pointermove",function(e){if(!down)return;var a=angAt(e);if(a!=null)aim=a});
    cv.addEventListener("pointerup",function(e){if(!down)return;down=false;var a=angAt(e);if(a==null)a=aim;if(a!=null)fire(a);aim=null});
    cv.addEventListener("pointercancel",function(){down=false;aim=null});
    nxBtn.addEventListener("click",swap);
    // Обучение: рука показывает, куда коснуться.
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo){hand=document.createElement("div");hand.className="jcc-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';
      root.querySelector(".jcc-in").appendChild(hand);later(function(){if(hand)hint()},1600)}
    api.status(T("cc_goal"));
    api.controls([{label:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h14M14 4l4 4-4 4M20 16H6M10 12l-4 4 4 4"/></svg>',id:"swap",onClick:swap},api.hintBtn(),{label:IC.restart,onClick:function(){api.restart()}}]);
    var sb=api.button("swap");sb&&sb.setAttribute("aria-label",T("cc_swap"));
    // для автотестов: шаг времени, лучший бросок, состояние
    root.__cc={d3:function(){return !!r3},d3info:function(){return r3&&r3.info?r3.info():null},tap:function(a,dist){var q=pj(SX+Math.cos(a)*(dist||110),SY+Math.sin(a)*(dist||110)),b=cv.getBoundingClientRect();return [b.left+q[0]*b.width/W,b.top+q[1]*b.height/H]},fire:fire,step:function(dt){step(dt);moveShot(dt);if(!balls.length&&!pending.length&&!shot)win()},best:function(){hint();var a=hintAim;hintAim=null;return a},plan:function(){var a=findAim(cur,true);if(a!=null)return {a:a,k:3};if(findAim(nxt,true)!=null){swap();return {a:findAim(cur,true),k:3}}a=findAim(cur,false);return a!=null?{a:a,k:2}:null},left:function(){return balls.length+pending.length},state:function(){return {done:done,lost:lost,front:balls.length?balls[0].s/LEN:0,shot:!!shot,cur:cur,score:score}}};
    if(d.first&&!d.demo)fx.push({k:"txt",x:W/2,y:74,s:T("cc_ch"+(d.land||0)),t:-0.3,big:1});
    hud();loop();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("coco"):T("coco_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done&&!lost},destroy:function(){dead=true;timers.forEach(clearTimeout);raf&&cancelAnimationFrame(raf);hideHand();if(r3){try{r3.destroy()}catch(x){}r3=null}}};
  }

  var css=document.createElement("style");css.textContent=[
".jcc{flex:none;width:max-content;display:flex;justify-content:center;user-select:none;-webkit-user-select:none;touch-action:none}",
".jcc-fr{flex:none;position:relative;padding:11px;border-radius:32px;background:linear-gradient(180deg,#C98A3E,#9A5F22);box-shadow:0 14px 0 #6B3F14,0 30px 26px #0e10164d,inset 0 2px 0 #E8B46A}",
".jcc-in{position:relative;border-radius:22px;overflow:hidden;box-shadow:inset 0 0 0 3px #5E3712,inset 0 9px 0 #0a3b2e55;line-height:0}",
".jcc-c{display:block;touch-action:none;cursor:crosshair}",
".jcc-cnt{position:absolute;left:9px;bottom:11px;min-width:54px;height:46px;padding:0 8px;box-sizing:border-box;border-radius:16px;background:linear-gradient(180deg,#FFE27A,#FFC12B);box-shadow:0 5px 0 #B77C0A,inset 0 2px 0 #FFF3BD;color:#4A2B08;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1;font-family:Manrope,system-ui,sans-serif;pointer-events:none}",
".jcc-cnt b{font-size:19px;font-weight:800}.jcc-cnt span{font-size:12px;font-weight:800;margin-top:2px;opacity:.75}",
".jcc-nx{position:absolute;right:9px;bottom:11px;display:flex;align-items:center;justify-content:center;width:50px;height:50px;padding:0;border:0;border-radius:18px;background:linear-gradient(180deg,#8A5527,#6B3F14);box-shadow:0 5px 0 #44260A,inset 0 2px 0 #B67A3E;cursor:pointer}",
".jcc-nx canvas{width:38px;height:38px}",
".jcc-nx:active{transform:translateY(3px);box-shadow:0 2px 0 #44260A,inset 0 2px 0 #B67A3E}",
".jcc.win .jcc-fr{animation:jccWin .6s ease-out}@keyframes jccWin{50%{transform:translateY(-10px)}}",
".jcc-hand{position:absolute;left:30%;top:22%;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;animation:jccTap 1.3s ease-in-out infinite}",
"@keyframes jccTap{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(0,8px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jcc-hand,.jcc.win .jcc-fr{animation:none!important}}"
  ].join("");document.head.appendChild(css);

  (function(){
    function leaf(x,y,r,rot,c){return '<g transform="translate('+x+' '+y+') rotate('+rot+')"><path d="M0 0C'+(r*0.5)+' '+(-r*0.45)+' '+(r*0.9)+' '+(-r*0.3)+' '+r+' 0C'+(r*0.9)+' '+(r*0.3)+' '+(r*0.5)+' '+(r*0.45)+' 0 0Z" fill="'+c+'"/><path d="M0 0H'+(r*0.95)+'" stroke="#0b5a3f" stroke-opacity=".35" stroke-width="3"/></g>'}
    var svg='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="ccbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FE3C0"/><stop offset=".55" stop-color="#3FBF8C"/><stop offset="1" stop-color="#15805C"/></linearGradient></defs>'+
      '<rect width="390" height="844" fill="url(#ccbg)"/><circle cx="310" cy="90" r="150" fill="#fff" opacity=".18"/><circle cx="60" cy="230" r="90" fill="#fff" opacity=".10"/>'+
      leaf(-10,60,170,20,"#1FA36E")+leaf(-10,120,150,-12,"#17895B")+leaf(400,40,180,160,"#1FA36E")+leaf(400,110,150,195,"#17895B")+
      leaf(-20,800,200,-40,"#0F6E49")+leaf(-20,840,180,-15,"#17895B")+leaf(410,790,200,220,"#0F6E49")+leaf(410,840,180,195,"#17895B")+
      '<rect x="0" y="790" width="390" height="54" fill="#0B5A3F"/></svg>';
    try{if(typeof BG!=="undefined")BG.coco=svg}catch(e){}
  })();

  var Game={id:"coco",accent:"#12805c",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.coco=10;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="coco"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcCoco={gen:gen};
})();
