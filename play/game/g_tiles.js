/* Joychest: «Три плитки». Грузится только при входе в игру (g=tiles), пользуется функциями общего файла игр.
   Плитки лежат слоями. Нажал на открытую — она летит в лоток на 7 мест; три одинаковые исчезают. Лоток полон — проигрыш.
   Генератор разыгрывает партию сам: снимает открытые плитки по одной и раздаёт рисунки так, что лоток не переполняется.
   Поэтому решение есть всегда. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;
  var TXT={
    en:{tiles_t:"Triple Tiles",tiles_tag:"Pick three alike and clear the board",tiles_help:"Tap an open tile: it goes to the tray. Three alike disappear. Don’t fill the tray!",tiles_left:"Tiles left: {0}",tiles_out:"The tray is full",tiles_more:"Move 3 tiles aside",tiles_tip:"Collect three alike",tiles_mix:"Shuffle"},
    ru:{tiles_t:"Три плитки",tiles_tag:"Собирай по три одинаковых и очисти поле",tiles_help:"Нажми на открытую плитку: она уйдёт в лоток. Три одинаковые исчезнут. Не переполни лоток!",tiles_left:"Осталось плиток: {0}",tiles_out:"Лоток полон",tiles_more:"Отложить 3 плитки",tiles_tip:"Собери три одинаковые",tiles_mix:"Перемешать"},
    uz:{tiles_t:"Uch plitka",tiles_tag:"Uchta bir xilini yig‘ va maydonni tozala",tiles_help:"Ochiq plitkaga bosing: u patnisga o‘tadi. Uchta bir xili yo‘qoladi. Patnisni to‘ldirib qo‘ymang!",tiles_left:"Qolgan plitkalar: {0}",tiles_out:"Patnis to‘ldi",tiles_more:"3 plitkani chetga olish",tiles_tip:"Uchta bir xilini yig‘ing",tiles_mix:"Aralashtirish"},
    es:{tiles_t:"Triple ficha",tiles_tag:"Junta tres iguales y vacía el tablero",tiles_help:"Toca una ficha libre: va a la bandeja. Tres iguales desaparecen. ¡No llenes la bandeja!",tiles_left:"Fichas: {0}",tiles_out:"La bandeja está llena",tiles_more:"Apartar 3 fichas",tiles_tip:"Junta tres iguales",tiles_mix:"Mezclar"},
    pt:{tiles_t:"Trio de peças",tiles_tag:"Junte três iguais e limpe o tabuleiro",tiles_help:"Toque numa peça livre: ela vai para a bandeja. Três iguais somem. Não encha a bandeja!",tiles_left:"Peças: {0}",tiles_out:"A bandeja encheu",tiles_more:"Separar 3 peças",tiles_tip:"Junte três iguais",tiles_mix:"Embaralhar"},
    tr:{tiles_t:"Üçlü Taş",tiles_tag:"Üç aynı taşı topla, tahtayı temizle",tiles_help:"Açık bir taşa dokun: tepsiye gider. Üç aynı taş kaybolur. Tepsiyi doldurma!",tiles_left:"Kalan taş: {0}",tiles_out:"Tepsi doldu",tiles_more:"3 taşı kenara al",tiles_tip:"Üç aynı taşı topla",tiles_mix:"Karıştır"},
    de:{tiles_t:"Dreier-Steine",tiles_tag:"Sammle drei gleiche und räume das Feld",tiles_help:"Tippe einen freien Stein an: Er wandert in die Ablage. Drei gleiche verschwinden. Lass die Ablage nicht voll werden!",tiles_left:"Steine übrig: {0}",tiles_out:"Die Ablage ist voll",tiles_more:"3 Steine weglegen",tiles_tip:"Sammle drei gleiche",tiles_mix:"Mischen"},
    fr:{tiles_t:"Trio de tuiles",tiles_tag:"Réunissez trois tuiles identiques et videz le plateau",tiles_help:"Touchez une tuile libre : elle va dans le bac. Trois identiques disparaissent. Ne remplissez pas le bac !",tiles_left:"Tuiles : {0}",tiles_out:"Le bac est plein",tiles_more:"Mettre 3 tuiles de côté",tiles_tip:"Réunissez trois tuiles identiques",tiles_mix:"Mélanger"},
    id:{tiles_t:"Tiga Ubin",tiles_tag:"Kumpulkan tiga yang sama dan kosongkan papan",tiles_help:"Ketuk ubin yang terbuka: ia masuk ke baki. Tiga yang sama hilang. Jangan sampai baki penuh!",tiles_left:"Sisa ubin: {0}",tiles_out:"Baki penuh",tiles_more:"Sisihkan 3 ubin",tiles_tip:"Kumpulkan tiga yang sama",tiles_mix:"Acak"},
    it:{tiles_t:"Tris di tessere",tiles_tag:"Raccogli tre uguali e svuota il tavolo",tiles_help:"Tocca una tessera libera: va nel vassoio. Tre uguali spariscono. Non riempire il vassoio!",tiles_left:"Tessere: {0}",tiles_out:"Il vassoio è pieno",tiles_more:"Metti da parte 3 tessere",tiles_tip:"Raccogli tre uguali",tiles_mix:"Mescola"},
    nl:{tiles_t:"Drie tegels",tiles_tag:"Verzamel drie dezelfde en maak het veld leeg",tiles_help:"Tik op een vrije tegel: hij gaat naar het bakje. Drie dezelfde verdwijnen. Laat het bakje niet vollopen!",tiles_left:"Tegels over: {0}",tiles_out:"Het bakje is vol",tiles_more:"3 tegels opzij leggen",tiles_tip:"Verzamel drie dezelfde",tiles_mix:"Schudden"},
    pl:{tiles_t:"Trzy kafelki",tiles_tag:"Zbierz trzy takie same i oczyść planszę",tiles_help:"Dotknij wolnego kafelka: trafi na tackę. Trzy takie same znikają. Nie zapełnij tacki!",tiles_left:"Zostało kafelków: {0}",tiles_out:"Tacka jest pełna",tiles_more:"Odłóż 3 kafelki",tiles_tip:"Zbierz trzy takie same",tiles_mix:"Pomieszaj"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  // ───────── Рисунки: у каждого свой силуэт, не только цвет ─────────
  function p(d,f,x){return '<path d="'+d+'" fill="'+f+'"'+(x||"")+'/>'}
  function c(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"/>'}
  function s(d,col,w){return '<path d="'+d+'" fill="none" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'}
  var ART=[
    s("M24 13q1-6 7-8","#6B3F1D",3)+p("M24 14C13 7 5 15 6 26c1 10 8 17 13 16 3-1 7-1 10 0 5 1 12-6 13-16 1-11-7-19-18-12Z","#E8313F")+p("M29 8c5-4 10-2 11-1-3 5-8 5-11 1Z","#3FAE49")+p("M12 20c1-4 4-5 6-5-3 3-4 6-4 10-2 0-3-2-2-5Z","#FF9DA4"),
    p("M8 12c2 18 14 28 32 24 2-1 3-4 1-5C28 31 19 24 15 9c-1-3-7-2-7 3Z","#FFD028")+p("M8 10l2-5 5 2v4Z","#7A5A12")+s("M13 16c4 11 11 17 22 18","#F0A800",2.5),
    s("M16 28C18 16 26 9 36 6M32 30C32 18 34 11 36 6","#3B8C3A",3)+c(15,33,9.5,"#C3123F")+c(33,34,9.5,"#E0244F")+c(12,30,2.6,"#FF9DB2")+c(30,31,2.6,"#FFB3C4")+p("M36 6c4-4 9-2 9 0-3 4-7 3-9 0Z","#4DB84A"),
    p("M24 44C10 37 5 22 12 14h24c7 8 2 23-12 30Z","#FF3B56")+p("M10 15l6-7 5 4 3-7 3 7 5-4 6 7-6 3-4-2-4 4-4-4-4 2Z","#35A846")+"<g fill='#FFE08A'><circle cx='17' cy='24' r='1.7'/><circle cx='25' cy='23' r='1.7'/><circle cx='32' cy='25' r='1.7'/><circle cx='21' cy='31' r='1.7'/><circle cx='28' cy='32' r='1.7'/><circle cx='24' cy='38' r='1.7'/></g>",
    p("M4 16h40a20 20 0 0 1-40 0Z","#2FA24D")+p("M8 16h32a16 16 0 0 1-32 0Z","#fff")+p("M10 16h28a14 14 0 0 1-28 0Z","#FF4B5C")+"<g fill='#46202A'><ellipse cx='17' cy='21' rx='1.6' ry='2.4'/><ellipse cx='24' cy='24' rx='1.6' ry='2.4'/><ellipse cx='31' cy='21' rx='1.6' ry='2.4'/></g>",
    p("M20 24h8l2 18H18Z","#FFE7C2")+p("M24 5C11 5 4 14 4 23c0 4 40 4 40 0C44 14 37 5 24 5Z","#8A5CF0")+c(15,16,4,"#fff")+c(29,12,3.4,"#fff")+c(36,20,2.8,"#fff"),
    p("M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2Z","#FFC21F")+p("M24 10l3.5 9 9 1-9 3-3.5 9Z","#FFE583"),
    p("M24 43C6 31 3 20 7 13c4-7 13-6 17 2 4-8 13-9 17-2 4 7 1 18-17 30Z","#FF5D9E")+p("M11 17c1-4 4-5 7-4-3 2-4 4-4 8-2 0-4-1-3-4Z","#FFD0E3"),
    p("M24 4c8 11 14 17 14 26a14 14 0 0 1-28 0C10 21 16 15 24 4Z","#2FA8F5")+p("M17 29c0 5 3 8 7 9-6 1-10-3-10-8 0-3 1-5 3-7Z","#BFE8FF"),
    p("M6 41C4 20 15 6 42 6c1 25-11 38-30 35Z","#46B94E")+s("M8 42C15 30 23 21 34 14M18 28l-1-9M24 22l10 0","#1F7A33",2.6),
    p("M10 14h24v20a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7Z","#F28C2E")+"<path d='M34 19h3a5 5 0 0 1 5 5v3a5 5 0 0 1-5 5h-3' fill='none' stroke='#F28C2E' stroke-width='4'/>"+p("M10 20h24v5H10Z","#FFE1B8")+s("M17 10q-3-3 0-6M26 10q-3-3 0-6","#B9A6D8",2.6),
    c(24,24,19,"#D98B45")+c(24,23,18,"#FF8FC2")+c(24,24,6,"#FFF3E0")+s("M12 18l3 3M33 13l-2 4M36 27l-4-1M15 32l3-2M27 36l1-4M20 11l1 3","#fff",3),
    p("M24 3C15 11 13 22 15 33h18c2-11 0-22-9-30Z","#EDF1FF")+p("M24 3c-4 4-6 8-7 12h14c-1-4-3-8-7-12Z","#F0473E")+c(24,22,4.6,"#36B4F0")+p("M15 24L6 37l9-3ZM33 24l9 13-9-3Z","#F0473E")+p("M19 34h10l-5 11Z","#FFB020"),
    p("M8 44V21L24 7l16 14v23Z","#FFE0A3")+p("M3 24L24 5l21 19-4 4L24 12 7 28Z","#D9462F")+p("M19 44V30h10v14Z","#7A4A24")+p("M31 23h5v6h-5Z","#59BFF2"),
    p("M4 24C10 12 24 10 33 20l11-8-2 12 2 12-11-8C24 38 10 36 4 24Z","#18B3A6")+p("M17 14c4 6 4 14 0 20","#0E8479")+c(12,22,2.6,"#fff")+c(12,22,1.4,"#123"),
    p("M24 6c10 0 15 8 15 17l4 10H5l4-10C9 14 14 6 24 6Z","#FFB41F")+c(24,38,5,"#C97800")+p("M7 30h34l2 4H5Z","#E09400")+c(24,5,3,"#E09400"),
    p("M27 3L9 27h12l-4 18 20-26H25Z","#7A5CFF")+p("M25 9l-9 15h8Z","#C9BEFF"),
    c(15,31,11,"#F0473E")+c(15,31,4,"#fff")+p("M22 22L41 3l4 4-5 5 3 3-4 4-3-3-9 10Z","#F0473E")
  ];
  var ICON='<svg viewBox="0 0 64 64"><rect x="4" y="14" width="30" height="34" rx="8" fill="#D9A25F"/><rect x="4" y="10" width="30" height="34" rx="8" fill="#FFF8EA"/><path d="M19 17l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" fill="#FFC21F"/><rect x="28" y="24" width="32" height="36" rx="8" fill="#D9A25F"/><rect x="28" y="20" width="32" height="36" rx="8" fill="#FFF8EA"/><path d="M44 50c-12-8-13-15-10-19 3-4 8-3 10 2 2-5 7-6 10-2 3 4 2 11-10 19z" fill="#FF5D9E"/></svg>';
  function rng(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

  // ───────── Генератор ─────────
  var MIX='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1d2433" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h3.5c5 0 5.500 10 10.500 10H21M3 17h3.500c1.800 0 3-1.300 3.900-3M13 9.500C14 8 15.200 7 17 7h4M18 4l3 3-3 3M18 14l3 3-3 3"/></svg>';
  var CAP=7;
  // n — троек, k — рисунков, z — слоёв, slack — сколько мест лотка занимает партия генератора (больше — труднее).
  function plan(l){
    if(l===1)return {n:3,k:3,z:1,w:3,h:3,s:3};if(l===2)return {n:5,k:4,z:2,w:4,h:3,s:4};if(l===3)return {n:7,k:5,z:2,w:4,h:4,s:4};
    if(l<=6)return {n:9+l-4,k:6,z:3,w:4,h:5,s:4};if(l<=12)return {n:13+((l-6)>>1),k:8,z:3,w:5,h:5,s:5};
    if(l<=25)return {n:17+((l-12)>>2),k:10,z:4,w:5,h:6,s:5};if(l<=50)return {n:21+((l-25)>>3),k:13,z:4,w:6,h:6,s:6};
    return {n:Math.min(30,25+((l-50)>>4)),k:16,z:5,w:6,h:7,s:6}}
  // Плитка занимает 2×2 полуклетки; верхний слой сдвинут, поэтому накрывает нижние частично.
  function over(a,b){return b.z>a.z&&Math.abs(a.x-b.x)<2&&Math.abs(a.y-b.y)<2}
  function layout(P,r){
    var T=[],need=P.n*3;
    for(var t=0;t<60&&T.length<need;t++){T=[];
      for(var z=0;z<P.z&&T.length<need;z++){
        var sh=z%2,W=P.w-sh,H=P.h-sh,cells=[],left=need-T.length,quota=z===P.z-1?left:Math.min(left,Math.ceil(need/P.z*(1.35-z*.7/P.z)));
        for(var y=0;y<H;y++)for(var x=0;x<W;x++){var mx=W-1-x;cells.push({x:x,y:y,k:Math.min(x,mx)+"_"+y,q:Math.hypot(x-(W-1)/2,(y-(H-1)/2)*.9)+r()*1.6})}
        // левая и правая половины похожи: поле выглядит собранным, а не случайным
        var by={};cells.forEach(function(a){(by[a.k]=by[a.k]||[]).push(a)});var G=Object.keys(by).map(function(k){return by[k]}).sort(function(a,b){return a[0].q-b[0].q}),got=0;
        for(var i=0;i<G.length&&got<quota;i++)for(var j=0;j<G[i].length&&got<quota;j++){T.push({x:G[i][j].x*2+sh,y:G[i][j].y*2+sh,z:z});got++}}
      if(T.length<need)P.z++}
    return T.slice(0,need)}
  function covers(T){return T.map(function(a){var o=[];T.forEach(function(b,j){if(over(a,b))o.push(j)});return o})}
  // Раздаём рисунки по ходу воображаемой партии. idx — какие плитки ещё лежат, tray — что уже в лотке.
  function deal(T,cov,idx,types,limit,r,tray){
    var on={},open={},cnt=0,order=[],pool=types.slice();idx.forEach(function(i){on[i]=1});
    (tray||[]).forEach(function(k){open[k]=(open[k]||0)+1;cnt++});
    var rem=idx.length;
    while(rem){
      var free=idx.filter(function(i){return on[i]&&!cov[i].some(function(j){return on[j]})}),i=free[Math.floor(r()*free.length)];
      var ks=Object.keys(open),need=0;ks.forEach(function(k){need+=3-open[k]});
      // уже открытый рисунок второй тройкой не начинаем: иначе счёт свободных мест собьётся
      var fresh=[];pool.forEach(function(t,j){if(!open[t])fresh.push(j)});
      var k,canNew=fresh.length&&cnt+1<=limit&&(!ks.length||cnt<limit-1&&r()<.62)&&rem-need>=3;
      if(!ks.length||canNew)k=pool.splice(fresh[Math.floor(r()*fresh.length)],1)[0];
      else{ks.sort(function(a,b){return open[b]-open[a]});k=cnt>=limit-1?+ks[0]:+ks[Math.floor(r()*ks.length)]}
      if(k==null)return null;
      T[i].t=+k;open[k]=(open[k]||0)+1;cnt++;if(cnt>CAP)return null;if(open[k]===3){delete open[k];cnt-=3}
      on[i]=0;rem--;order.push(i)}
    return cnt?null:order}
  function gen(l,seed){
    var daily=seed!=null&&!window.jcMode,P=Object.assign({},plan(daily&&l>8?14:l));
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>5){P.n+=2;P.k+=1}
    var r=rng((seed!=null?seed*2654435761:l*69069+77)>>>0),T,cov,ord=null;
    for(var t=0;t<40&&!ord;t++){T=layout(P,r);cov=covers(T);var pics=ART.map(function(_,i){return [r(),i]}).sort(function(a,b){return a[0]-b[0]}).map(function(v){return v[1]}).slice(0,P.k),types=[];for(var i=0;i<P.n;i++)types.push(pics[i%P.k]);
      ord=deal(T,cov,T.map(function(_,i){return i}),types,P.s,r)}
    return {T:T,order:ord,demo:l===1&&seed==null}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var T=d.T,N=T.length,cov=covers(T),rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,dead=false,done=false,timers=[],t0=Date.now();
    var gone={},tray=[],shelf=[],hist=[],undos=0,mixes=1,extra=false,taps=0,order=d.order||[];
    function later(f,ms){timers.push(setTimeout(function(){if(!dead)f()},ms))}
    var sv=api.load();if(sv&&sv.t){sv.t.forEach(function(k,i){T[i].t=k});sv.g.forEach(function(i){gone[i]=1});tray=sv.y;shelf=sv.s||[];mixes=sv.m;undos=sv.u||0;extra=!!sv.x;order=sv.o||order}
    function save(){api.save({t:T.map(function(a){return a.t}),g:Object.keys(gone).map(Number),y:tray,s:shelf,m:mixes,u:undos,x:extra,o:order})}
    var mx=0,my=0,x0=99,y0=99;T.forEach(function(a){mx=Math.max(mx,a.x+2);my=Math.max(my,a.y+2);x0=Math.min(x0,a.x);y0=Math.min(y0,a.y)});
    var bw=Math.min(innerWidth,520)-18,low=innerHeight<660,bh=Math.max(230,innerHeight-(low?272:330)),u=Math.min(bw/(mx-x0+.3),bh/(my-y0+1)/1.12,34),tw=u*2,th=u*2.24,ts=Math.min((bw-26)/CAP,54);
    var W=Math.max((mx-x0)*u,ts*CAP+20),bW=(mx-x0)*u,off=(W-bW)/2,BH=(my-y0)*u*1.12+10,shelfH=ts*(low?.2:1.15),TY=BH+shelfH+10,H=TY+ts*1.2+20;
    st.innerHTML='<div class="jtl" style="--jr:'+Math.round(tw*.23)+'px;width:'+W+'px;height:'+H+'px"><div class="jtl-tray" style="top:'+(TY-6)+'px;height:'+(ts*1.16+18)+'px">'+Array(CAP+1).join('<i style="width:'+(ts-5)+'px;height:'+(ts*1.08)+'px"></i>')+"</div></div>";
    var root=st.firstChild,E=T.map(function(a,i){var e=document.createElement("button");e.className="jtl-t";e.style.width=tw-2+"px";e.style.height=th-2+"px";root.appendChild(e);e.__i=i;return e});
    function face(i){E[i].innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true">'+ART[T[i].t]+"</svg>";E[i].setAttribute("aria-label",String(T[i].t+1))}
    T.forEach(function(_,i){face(i)});
    function free(i){return !gone[i]&&!cov[i].some(function(j){return !gone[j]})}
    /* Плитка стоит на left/top, transform с анимацией — только пока она летит. Иначе каждая из 80 перекрытых плиток
       может стать отдельным слоем видеопамяти. Скругление — в px и одинаковое по осям, тени без размытия: 80 плиток с
       овальными углами и размытием эмулятор рисовал с мусором по краям. */
    var P=[],calm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches;
    function put(i,x,y,sc,z){var e=E[i],o=P[i];x=+x.toFixed(1);y=+y.toFixed(1);e.style.zIndex=z;if(o&&o[0]===x&&o[1]===y&&o[2]===sc)return;
      P[i]=[x,y,sc];e.style.left=x+"px";e.style.top=y+"px";e.style.transform=sc===1?"none":"scale("+sc+")";
      if(o&&!calm&&e.animate)e.animate([{transform:"translate("+(o[0]-x)+"px,"+(o[1]-y)+"px) scale("+o[2]+")"},{transform:"scale("+sc+")"}],{duration:260,easing:"cubic-bezier(.3,1.25,.5,1)"})}
    var tk=(ts-5)/(tw-2);
    function place(){
      T.forEach(function(a,i){if(gone[i]){if(tray.indexOf(i)<0&&shelf.indexOf(i)<0)E[i].style.visibility="hidden";return}E[i].style.visibility="";put(i,off+(a.x-x0)*u,(a.y-y0)*u*1.12-a.z*3+8,1,a.z*20+a.y+1);E[i].classList.toggle("shut",!free(i));E[i].classList.remove("in")});
      tray.forEach(function(i,k){E[i].style.visibility="";E[i].classList.remove("shut");E[i].classList.add("in");put(i,(W-ts*CAP)/2+k*ts+2.5,TY+4,tk,400+k)});
      shelf.forEach(function(i,k){E[i].style.visibility="";E[i].classList.remove("shut","in");put(i,(W-ts*shelf.length)/2+k*ts,TY-ts*1.15,tk,390+k)});
      root.querySelector(".jtl-tray").classList.toggle("warn",tray.length>=CAP-1);
      api.status(T_("tiles_left","<b>"+(N-Object.keys(gone).length+shelf.length)+"</b>"))}
    function T_(k,v){return window.T?window.T(k,v):TXT.en[k]}
    function snap(){hist.push({g:Object.keys(gone).map(Number),y:tray.slice(),s:shelf.slice()});if(hist.length>40)hist.shift()}
    function pick(i){if(done||dead)return;var sh=shelf.indexOf(i);if(sh<0&&!free(i)){if(!gone[i]){E[i].classList.remove("no");void E[i].offsetWidth;E[i].classList.add("no");api.sfx("err")}return}
      if(tray.length>=CAP)return;hideHand();clear();api.play();taps++;snap();if(sh>=0)shelf.splice(sh,1);gone[i]=1;
      // одинаковые встают рядом
      var at=-1;tray.forEach(function(j,k){if(T[j].t===T[i].t)at=k});if(at<0)tray.push(i);else tray.splice(at+1,0,i);
      api.buzz(8);api.sfx("tap");var same=tray.filter(function(j){return T[j].t===T[i].t});place();
      if(same.length===3){tray=tray.filter(function(j){return same.indexOf(j)<0});same.forEach(function(j){E[j].classList.add("pop")});
        later(function(){api.sfx("star",Math.min(2,(taps/6)|0));api.buzz(18)},rm?0:170);later(function(){same.forEach(function(j){E[j].classList.remove("pop")});place()},rm?20:430)}
      save();
      if(Object.keys(gone).length===N&&!tray.length&&!shelf.length){done=true;var q=undos+(extra?2:0)+(mixes?0:1),s=q===0?3:q<=2?2:1;end("win");api.arm(s);later(function(){api.sfx("win")},rm?0:350);later(function(){api.win(s)},rm?200:900);return}
      if(tray.length>=CAP){done=true;api.mistake&&api.mistake();end("lose");api.sfx("err");later(function(){var left=N-Object.keys(gone).length;api.lose(T_("tiles_out"),{near:left<=6?T_("tiles_out"):null,revive:extra?null:function(){extra=true;done=false;hist=[];shelf=shelf.concat(tray.splice(0,3));place();save()},reviveLabel:T_("tiles_more")})},500)}}
    function end(res){window.jcEv&&jcEv("tiles_end",{level:api.level,result:res,tiles:N,left:N-Object.keys(gone).length,undos:undos,taps:taps,seconds:Math.round((Date.now()-t0)/1000)})}
    function undo(){if(done||!hist.length)return;var h=hist.pop();gone={};h.g.forEach(function(i){gone[i]=1});tray=h.y;shelf=h.s;undos++;clear();E.forEach(function(e){e.classList.remove("pop")});place();save();api.sfx("tap")}
    // Перемешать: рисунки оставшихся плиток раздаются заново, и решение снова есть.
    function mix(){if(done||!mixes)return false;var idx=T.map(function(_,i){return i}).filter(function(i){return !gone[i]});if(idx.length<4)return false;
      var held=tray.concat(shelf).map(function(i){return T[i].t}),cnt={};idx.forEach(function(i){cnt[T[i].t]=(cnt[T[i].t]||0)+1});held.forEach(function(k){var n=held.filter(function(x){return x===k}).length;cnt[k]=(cnt[k]||0)});
      var old=T.map(function(a){return a.t}),types=[];Object.keys(cnt).forEach(function(k){var h=held.filter(function(x){return x===+k}).length,n=cnt[k]-(h?3-h%3:0)%3;for(var j=0;j<Math.round(n/3);j++)types.push(+k)});
      for(var t=0;t<60;t++){var od=deal(T,cov,idx,types,CAP-1,Math.random,held);if(od){order=od;break}old.forEach(function(k,i){T[i].t=k})}
      if(t===60)return false;mixes--;hist=[];idx.forEach(face);root.classList.add("mix");later(function(){root.classList.remove("mix")},380);place();save();ctl();api.sfx("star",1);return true}
    // Подсказка: пока партия генератора ещё проходит из этого места, ведём по ней — она точно доводит до конца.
    // Игрок ушёл в сторону — короткий перебор вперёд, где лоток не переполнится.
    function known(){var c={},n=0,g=Object.assign({},gone),fst=null;tray.forEach(function(i){c[T[i].t]=(c[T[i].t]||0)+1;n++});
      // отложенные плитки берём в тот момент, когда они закрывают тройку
      var wait=shelf.slice(),rest=order.filter(function(i){return !gone[i]});if(rest.length!==T.length-Object.keys(gone).length)return null;
      function take(i){if(fst==null)fst=i;var t=T[i].t;c[t]=(c[t]||0)+1;n++;if(c[t]===3){delete c[t];n-=3}return n<CAP}
      for(;;){var j=-1;wait.forEach(function(i,k){if(c[T[i].t]===2)j=k});if(j>=0){if(!take(wait.splice(j,1)[0]))return null;continue}
        if(!rest.length){if(!wait.length)break;if(!take(wait.shift()))return null;continue}
        var i=rest.shift();if(cov[i].some(function(q){return !g[q]}))return null;g[i]=1;if(!take(i))return null}
      return n?null:fst}
    function advise(){var kn=known();if(kn!=null)return kn;var cand=T.map(function(_,i){return i}).filter(function(i){return free(i)}).concat(shelf),cnt={};tray.forEach(function(i){cnt[T[i].t]=(cnt[T[i].t]||0)+1});
      var nodes=0,best=null,bs=-1e9;
      function run(g,y,sh,depth,first){if(nodes++>5000)return;var c={},n=y.length;y.forEach(function(k){c[k]=(c[k]||0)+1});
        var fr=[];T.forEach(function(a,i){if(!g[i]&&!cov[i].some(function(j){return !g[j]}))fr.push(i)});fr=fr.concat(sh);
        var pairs=0;Object.keys(c).forEach(function(k){if(c[k]===2)pairs++});var sc=depth*.01-n*1.6+pairs*.8+fr.length*.06+(fr.length?0:50);if(first!=null&&sc>bs){bs=sc;best=first}
        if(depth>=9||!fr.length)return;fr.sort(function(a,b){return (c[T[b].t]||0)-(c[T[a].t]||0)});var seen={},k=0;
        for(var q=0;q<fr.length&&k<4;q++){var i=fr[q],t=T[i].t;if(seen[t]&&(c[t]||0)<1)continue;seen[t]=1;k++;var y2=y.concat([t]);if((c[t]||0)===2)y2=y2.filter(function(x){return x!==t});if(y2.length>=CAP)continue;var g2=Object.assign({},g);g2[i]=1;run(g2,y2,sh.filter(function(x){return x!==i}),depth+1,first==null?i:first)}}
      run(gone,tray.map(function(i){return T[i].t}),shelf,0,null);return best!=null?best:cand[0]}
    var hot=-1;function clear(){if(hot>=0)E[hot].classList.remove("hot");hot=-1}
    function hint(){if(done)return false;var i=advise();if(i==null)return false;clear();hot=i;E[i].classList.add("hot");later(clear,3200)}
    function ctl(){api.controls([{label:IC.undo||"↶",onClick:undo},{label:MIX,onClick:mix,badge:mixes||null},api.hintBtn(),{label:IC.restart,onClick:api.restart}])}
    var hand=document.createElement("div");hand.className="jtl-hand";root.appendChild(hand);
    function hideHand(){hand.innerHTML=""}
    function mid(i){var r=E[i].getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}
    function showHand(){var i=advise();if(i==null||done)return;var r=root.getBoundingClientRect(),k=r.width/W||1,m=mid(i);hand.innerHTML='<svg viewBox="0 0 40 48" width="38" height="46"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';hand.style.left=(m[0]-r.left)/k-14+"px";hand.style.top=(m[1]-r.top)/k-4+"px"}
    root.addEventListener("click",function(e){var b=e.target.closest&&e.target.closest(".jtl-t");if(b)pick(b.__i)});
    ctl();place();if(d.demo&&!Object.keys(gone).length)later(showHand,500);else if(api.guided)later(function(){api.toast(window.jcTip?jcTip("tiles"):T_("tiles_tip"),3200)},500);
    root.__t={pick:pick,T:T,free:free,advise:advise,tray:function(){return tray},undo:undo,mix:mix};
    return {fitEl:root,hint:hint,canHint:function(){return !done},nudge:function(cb){var i=advise();if(i!=null&&cb)cb([mid(i)])},destroy:function(){dead=true;timers.forEach(clearTimeout)}}
  }

  var css=document.createElement("style");css.textContent=[
".jtl{position:relative;user-select:none;-webkit-user-select:none;touch-action:manipulation}",
".jtl-t{position:absolute;left:0;top:0;padding:0;box-sizing:border-box;border:1.5px solid #E3BE87;border-radius:var(--jr,11px);background:#FFF8E9;box-shadow:0 5px 0 #C08A48;transform-origin:0 0;display:flex;align-items:center;justify-content:center;cursor:pointer}",
".jtl-t svg{width:78%;height:78%;pointer-events:none}.jtl-t::after{content:'';position:absolute;inset:-1.5px;border-radius:inherit;pointer-events:none}.jtl-t.shut::after{background:rgba(43,27,61,.46)}",
".jtl-t.hot{box-shadow:0 0 0 4px #FFD23F,0 0 0 8px rgba(255,210,63,.45),0 5px 0 #B9803C;animation:jtlH .7s ease-in-out infinite}@keyframes jtlH{50%{box-shadow:0 0 0 6px #FFD23F,0 0 0 12px rgba(255,210,63,.35),0 5px 0 #B9803C}}",
".jtl-t.no svg{animation:jtlN .28s}@keyframes jtlN{30%{transform:translateX(-5px)}70%{transform:translateX(5px)}}",
".jtl-t.pop svg{animation:jtlP .42s forwards}.jtl-t.pop{animation:jtlQ .42s forwards}@keyframes jtlP{45%{transform:scale(1.3) rotate(8deg)}100%{transform:scale(0)}}@keyframes jtlQ{50%{opacity:1}100%{opacity:0}}",
".jtl.mix svg{transform:rotate(180deg) scale(.4)}",
".jtl-tray{position:absolute;left:0;right:0;border-radius:20px;background:#8A4F22;box-shadow:inset 0 4px 0 #6E3B15,inset 0 0 0 4px #A9662F,0 5px 0 #5E3010,0 10px 16px rgba(60,30,0,.3);display:flex;justify-content:center;gap:5px;padding-top:9px;box-sizing:border-box;transition:background .25s}.jtl-tray i{border-radius:11px;background:rgba(50,22,4,.38);flex:none}.jtl-tray.warn{background:#C23A2B}",
".jtl-hand{position:absolute;z-index:999;pointer-events:none;filter:drop-shadow(0 3px 4px #0006);animation:jtlB .9s ease-in-out infinite}@keyframes jtlB{50%{transform:translateY(9px) scale(.94)}}",
"@media (prefers-reduced-motion:reduce){.jtl-hand,.jtl-t.hot{animation:none}}"].join("");document.head.appendChild(css);
  try{if(typeof BG!=="undefined")BG.tiles='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="tlA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9E4C6"/><stop offset="1" stop-color="#4FB38C"/></linearGradient></defs><rect width="390" height="844" fill="url(#tlA)"/><g fill="#fff" opacity=".13"><path d="M-20 90q90-70 180 0t180 0 120 0v60q-60 60-120 0t-180 0-180 0z"/><path d="M-20 560q90-70 180 0t180 0 120 0v60q-60 60-120 0t-180 0-180 0z"/></g><g fill="#2E8F69" opacity=".5"><path d="M-10 844q10-120 70-150-6 90-10 150zM40 844q30-90 90-96-30 60-40 96zM400 844q-10-140-80-170 10 100 14 170zM350 844q-30-80-90-86 34 50 44 86z"/></g></svg>'}catch(e){}
  var Game={id:"tiles",accent:"#2E8F69",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS.tiles=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.tiles=14;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="tiles"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcTiles={gen:gen,covers:covers,CAP:CAP};
})();
