/* Joychest: «Мосты» (хасиваокакэро). Отдельный файл: грузится только при входе в игру (g=bridges).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Число на острове — сколько мостов от него отходит. Мосты прямые, не пересекаются, между двумя островами
   не больше двух; все острова должны соединиться в одну сеть. У каждой задачи одно решение (проверяет решатель).
   Провести мост — провести пальцем от острова к соседнему; ещё раз — двойной; третий раз — убрать. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{bridges_t:"Bridges",bridges_tag:"Connect the islands with bridges",bridges_help:"The number on an island is how many bridges leave it. Swipe from one island to a neighbor to build a bridge; again for a double; a third time removes it. Bridges are straight, don't cross, and all islands must be connected.",bridges_done:"Islands {0} of {1}",bridges_tip:"Number = bridges from the island. Swipe between islands",bridges_net:"All numbers fit, but the islands aren’t one network yet"},
    ru:{bridges_t:"Мосты",bridges_tag:"Соедини острова мостами",bridges_help:"Число на острове — сколько мостов от него отходит. Проведите пальцем от острова к соседнему — появится мост, ещё раз — двойной, третий раз — мост исчезнет. Мосты прямые, не пересекаются, все острова должны соединиться.",bridges_done:"Острова {0} из {1}",bridges_tip:"Число — сколько мостов от острова. Проведи пальцем между островами",bridges_net:"Числа сошлись, но острова ещё не одна сеть"},
    uz:{bridges_t:"Ko‘priklar",bridges_tag:"Orollarni ko‘priklar bilan ula",bridges_help:"Oroldagi son — undan nechta ko‘prik chiqishi. Oroldan qo‘shnisiga barmoq yuriting — ko‘prik, yana — qo‘sh ko‘prik, uchinchi marta — o‘chadi. Ko‘priklar to‘g‘ri, kesishmaydi, barcha orollar ulanishi kerak.",bridges_done:"Orollar {0} / {1}",bridges_tip:"Son — oroldan chiqadigan ko‘priklar. Orollar orasida suring",bridges_net:"Sonlar mos, lekin orollar hali bitta tarmoq emas"},
    es:{bridges_t:"Puentes",bridges_tag:"Une las islas con puentes",bridges_help:"El número de una isla indica cuántos puentes salen de ella. Desliza de una isla a su vecina para un puente; otra vez, doble; una tercera, se quita. Los puentes son rectos, no se cruzan y todas las islas deben quedar unidas.",bridges_done:"Islas {0} de {1}",bridges_tip:"Número = puentes de la isla. Desliza entre islas",bridges_net:"Los números cuadran, pero las islas aún no forman una red"},
    pt:{bridges_t:"Pontes",bridges_tag:"Ligue as ilhas com pontes",bridges_help:"O número na ilha é quantas pontes saem dela. Deslize de uma ilha à vizinha para uma ponte; de novo, dupla; a terceira vez remove. Pontes são retas, não se cruzam e todas as ilhas devem ficar ligadas.",bridges_done:"Ilhas {0} de {1}",bridges_tip:"Número = pontes da ilha. Deslize entre as ilhas",bridges_net:"Os números batem, mas as ilhas ainda não formam uma rede"},
    tr:{bridges_t:"Köprüler",bridges_tag:"Adaları köprülerle bağla",bridges_help:"Adadaki sayı, ondan kaç köprü çıktığıdır. Bir adadan komşusuna kaydır: köprü; tekrar: çift köprü; üçüncü kez: kaldırılır. Köprüler düzdür, kesişmez ve tüm adalar bağlanmalıdır.",bridges_done:"Adalar {0} / {1}",bridges_tip:"Sayı = adadan çıkan köprüler. Adalar arasında kaydır",bridges_net:"Sayılar tuttu ama adalar henüz tek ağ değil"},
    de:{bridges_t:"Brücken",bridges_tag:"Verbinde die Inseln mit Brücken",bridges_help:"Die Zahl auf einer Insel sagt, wie viele Brücken von ihr ausgehen. Wische von einer Insel zur Nachbarin für eine Brücke, nochmal für eine doppelte, ein drittes Mal entfernt sie. Brücken sind gerade, kreuzen sich nicht, alle Inseln müssen verbunden sein.",bridges_done:"Inseln {0} von {1}",bridges_tip:"Zahl = Brücken von der Insel. Wische zwischen Inseln",bridges_net:"Die Zahlen stimmen, aber die Inseln sind noch kein Netz"},
    fr:{bridges_t:"Ponts",bridges_tag:"Reliez les îles par des ponts",bridges_help:"Le nombre sur une île indique combien de ponts en partent. Glissez d’une île à sa voisine pour un pont ; encore une fois, double ; une troisième, il disparaît. Les ponts sont droits, ne se croisent pas et toutes les îles doivent être reliées.",bridges_done:"Îles {0} sur {1}",bridges_tip:"Nombre = ponts de l’île. Glissez entre les îles",bridges_net:"Les nombres collent, mais les îles ne forment pas encore un réseau"},
    id:{bridges_t:"Jembatan",bridges_tag:"Hubungkan pulau dengan jembatan",bridges_help:"Angka di pulau = berapa jembatan keluar darinya. Geser dari pulau ke tetangganya untuk membuat jembatan; lagi untuk ganda; ketiga kalinya dihapus. Jembatan lurus, tidak bersilangan, dan semua pulau harus terhubung.",bridges_done:"Pulau {0} dari {1}",bridges_tip:"Angka = jembatan dari pulau. Geser antar pulau",bridges_net:"Angka sudah pas, tapi pulau belum satu jaringan"},
    it:{bridges_t:"Ponti",bridges_tag:"Collega le isole con i ponti",bridges_help:"Il numero su un’isola indica quanti ponti partono da essa. Scorri da un’isola alla vicina per un ponte; ancora per un doppio; la terza volta si toglie. I ponti sono dritti, non si incrociano e tutte le isole devono essere collegate.",bridges_done:"Isole {0} di {1}",bridges_tip:"Numero = ponti dell’isola. Scorri tra le isole",bridges_net:"I numeri tornano, ma le isole non sono ancora una rete"},
    nl:{bridges_t:"Bruggen",bridges_tag:"Verbind de eilanden met bruggen",bridges_help:"Het getal op een eiland is hoeveel bruggen ervan vertrekken. Veeg van een eiland naar de buur voor een brug; nog eens voor een dubbele; een derde keer haalt hem weg. Bruggen zijn recht, kruisen niet en alle eilanden moeten verbonden zijn.",bridges_done:"Eilanden {0} van {1}",bridges_tip:"Getal = bruggen van het eiland. Veeg tussen eilanden",bridges_net:"De getallen kloppen, maar de eilanden zijn nog geen netwerk"},
    pl:{bridges_t:"Mosty",bridges_tag:"Połącz wyspy mostami",bridges_help:"Liczba na wyspie mówi, ile mostów z niej wychodzi. Przesuń palcem od wyspy do sąsiedniej — most; jeszcze raz — podwójny; trzeci raz — znika. Mosty są proste, nie krzyżują się, a wszystkie wyspy muszą być połączone.",bridges_done:"Wyspy {0} z {1}",bridges_tip:"Liczba = mosty z wyspy. Przesuń między wyspami",bridges_net:"Liczby się zgadzają, ale wyspy nie są jeszcze jedną siecią"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#4fb3dd" stroke="#fff" stroke-width="3"/>'+
    '<rect x="20" y="16" width="26" height="5" rx="2" fill="#b9824a"/><rect x="20" y="24" width="26" height="5" rx="2" fill="#b9824a"/><rect x="13" y="26" width="5" height="22" rx="2" fill="#b9824a"/>'+
    '<circle cx="16" cy="22" r="8" fill="#7acb3f"/><circle cx="48" cy="22" r="8" fill="#f6d58a"/><circle cx="16" cy="48" r="8" fill="#f6d58a"/>'+
    '<text x="16" y="25.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#0e1016">3</text><text x="48" y="25.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#0e1016">2</text><text x="16" y="51.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#0e1016">1</text></svg>';

  // Остров с пальмой; флажок виден, когда мостов хватает.
  var ISLE='<svg class="jbr-l" viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="56" rx="49" ry="42" fill="#C9FBF0" opacity=".45"/><ellipse cx="50" cy="58" rx="41" ry="33" fill="#B98544"/><ellipse cx="50" cy="52" rx="41" ry="33" fill="#F6D898"/><ellipse cx="50" cy="48" rx="33" ry="25" fill="#7CCB4B"/><ellipse cx="45" cy="45" rx="22" ry="16" fill="#98DE66"/><path d="M76 40q5 -13 1 -27" fill="none" stroke="#9A6232" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M77 13q-6.8 -8 -17 2q5.1 -2 17 -2z" fill="#2F9E44"/><path d="M77 13q-4.4 -18 -11 -8q3.3 -2 11 8z" fill="#2F9E44"/><path d="M77 13q2.0 -20 5 -10q-1.5 -2 -5 10z" fill="#2F9E44"/><path d="M77 13q6.8 -13 17 -3q-5.1 -2 -17 3z" fill="#2F9E44"/><path d="M77 13q6.0 -2 15 8q-4.5 -2 -15 -8z" fill="#2F9E44"/><g class="fl"><rect x="14" y="12" width="3.6" height="22" fill="#fff"/><path d="M17 12l15 6-15 7z" fill="#FF5A4E"/></g></svg>';

  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}

  // ───────── Решатель ─────────
  // Острова [{x,y,n}]; рёбра — пары островов, которые видят друг друга по прямой без островов между.
  function edgesOf(isl){var at={},E=[];isl.forEach(function(p,i){at[p.x+","+p.y]=i});
    isl.forEach(function(p,i){[[1,0],[0,1]].forEach(function(dv){for(var s=1;s<20;s++){var j=at[(p.x+dv[0]*s)+","+(p.y+dv[1]*s)];if(j!=null){E.push({a:i,b:j,h:dv[0]===1});break}}})});
    E.forEach(function(e,i){e.cross=[]});
    for(var i=0;i<E.length;i++)for(var j=i+1;j<E.length;j++){var e=E[i],f=E[j];if(e.h===f.h)continue;var H=e.h?e:f,V=e.h?f:e,
      hy=isl[H.a].y,hx1=Math.min(isl[H.a].x,isl[H.b].x),hx2=Math.max(isl[H.a].x,isl[H.b].x),vx=isl[V.a].x,vy1=Math.min(isl[V.a].y,isl[V.b].y),vy2=Math.max(isl[V.a].y,isl[V.b].y);
      if(vx>hx1&&vx<hx2&&hy>vy1&&hy<vy2){E[i].cross.push(j);E[j].cross.push(i)}}
    return E}
  function connected(isl,E,val){var seen=[0],vis={0:1};for(var q=0;q<seen.length;q++){var u=seen[q];E.forEach(function(e,i){if(!val[i])return;var v=e.a===u?e.b:e.b===u?e.a:-1;if(v>=0&&!vis[v]){vis[v]=1;seen.push(v)}})}return seen.length===isl.length}
  // Число решений до limit; nodes — защита от долгого перебора.
  function countSol(isl,E,limit,cap){var val=E.map(function(){return -1}),inc=isl.map(function(){return []}),found=0,nodes=0,sol=null;
    E.forEach(function(e,i){inc[e.a].push(i);inc[e.b].push(i)});
    function room(i){var s=0,free=0;inc[i].forEach(function(k){if(val[k]>0)s+=val[k];else if(val[k]<0){var c=E[k].cross.some(function(x){return val[x]>0});if(!c)free+=2}});return [s,free]}
    function okIsl(i){var r=room(i);return r[0]<=isl[i].n&&r[0]+r[1]>=isl[i].n}
    function rec(){if(++nodes>cap)return;
      var pick=-1,best=9;for(var k=0;k<E.length;k++){if(val[k]>=0)continue;var a=room(E[k].a),b=room(E[k].b),opts=Math.min(isl[E[k].a].n-a[0],isl[E[k].b].n-b[0],2)+1;if(opts<best){best=opts;pick=k;if(opts<=1)break}}
      if(pick<0){if(isl.every(function(p,i){return room(i)[0]===p.n})&&connected(isl,E,val)){found++;if(!sol)sol=val.slice()}return}
      for(var v=2;v>=0;v--){if(v>0&&E[pick].cross.some(function(x){return val[x]>0}))continue;val[pick]=v;
        if(okIsl(E[pick].a)&&okIsl(E[pick].b))rec();if(found>=limit||nodes>cap){val[pick]=-1;return}}
      val[pick]=-1}
    rec();return {n:nodes>cap?-1:found,sol:sol}}

  // ───────── Генератор ─────────
  function plan(l){if(l<=1)return {G:3,K:3};if(l<=3)return {G:5,K:5};if(l<=8)return {G:5,K:7};if(l<=15)return {G:6,K:9};if(l<=30)return {G:7,K:11};return {G:7,K:13}}
  function gen(l,seed){
    if(l===1&&seed==null){var isl0=[{x:0,y:0,n:2},{x:2,y:0,n:3},{x:2,y:2,n:1}];return {G:3,isl:isl0,E:edgesOf(isl0),sol:[2,1],demo:true}}
    var p=plan(seed!=null&&!window.jcMode&&l>8?12:l),r=mulberry((seed!=null?seed:l*15485863+11)>>>0);
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>3)p.K=Math.min(p.G*2,p.K+2);
    for(var tries=0;tries<300;tries++){
      var G=p.G,isl=[],at={},used={},bridges=[];
      function put(x,y){at[x+","+y]=isl.length;isl.push({x:x,y:y,n:0})}
      put(Math.floor(r()*G),Math.floor(r()*G));
      for(var guard=0;isl.length<p.K&&guard<400;guard++){
        var i=Math.floor(r()*isl.length),dv=[[1,0],[-1,0],[0,1],[0,-1]][Math.floor(r()*4)],len=2+Math.floor(r()*(G-1)),s=isl[i],ok=true,path=[];
        for(var t=1;t<=len;t++){var x=s.x+dv[0]*t,y=s.y+dv[1]*t;if(x<0||y<0||x>=G||y>=G||at[x+","+y]!=null){ok=false;break}if(t<len){if(used[x+","+y]){ok=false;break}path.push(x+","+y)}}
        if(!ok)continue;var nx=s.x+dv[0]*len,ny=s.y+dv[1]*len;
        // соседи вплотную делают задачу некрасивой
        if([[1,0],[-1,0],[0,1],[0,-1]].some(function(q){return at[(nx+q[0])+","+(ny+q[1])]!=null&&!(nx+q[0]===s.x&&ny+q[1]===s.y)}))continue;
        put(nx,ny);path.forEach(function(k){used[k]=1});var c=1+(r()<0.45?1:0);bridges.push([i,isl.length-1,c]);isl[i].n+=c;isl[isl.length-1].n+=c}
      if(isl.length<p.K)continue;
      var E=edgesOf(isl),res=countSol(isl,E,2,40000);
      if(res.n!==1)continue;
      return {G:G,isl:isl,E:E,sol:res.sol}}
    var isl1=[{x:0,y:0,n:2},{x:4,y:0,n:3},{x:4,y:4,n:1}];return {G:5,isl:isl1,E:edgesOf(isl1),sol:[2,1]}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var G=d.G,isl=d.isl,E=d.E,W=Math.min(Math.min(innerWidth,520)-18,400),R=Math.min(34,(W-60)/(G-1)*0.42),pad=R+12,step=(W-pad*2)/(G-1);
    var val=E.map(function(){return 0}),hist=[],moves=0,done=false,dead=false,timers=[],hintE=-1,startAt=Date.now(),netWarned=false;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.v&&sv.v.length===E.length){val=sv.v;moves=sv.m||0}
    function save(){api.save({v:val,m:moves})}
    st.innerHTML='<div class="jbr" style="width:'+W+'px"><div class="jbr-in" style="height:'+W+'px"><div class="jbr-br"></div><div class="jbr-is"></div></div></div>';
    var root=st.firstChild,sea=root.firstChild,brEl=sea.children[0],isEl=sea.children[1];
    var X=function(i){return pad+isl[i].x*step},Y=function(i){return pad+isl[i].y*step};
    isl.forEach(function(p,i){var b=document.createElement("button");b.className="jbr-i";b.dataset.i=i;b.style.cssText="left:"+(X(i)-R)+"px;top:"+(Y(i)-R)+"px;width:"+(2*R)+"px;height:"+(2*R)+"px;font-size:"+(R*0.95)+"px";b.innerHTML=ISLE+"<b>"+p.n+"</b>";isEl.appendChild(b)});
    function sum(i){var s=0;E.forEach(function(e,k){if(e.a===i||e.b===i)s+=val[k]});return s}
    function render(){var h="";
      E.forEach(function(e,k){var v=val[k],hint=k===hintE;if(!v&&!hint)return;var x1=X(e.a),y1=Y(e.a),x2=X(e.b),y2=Y(e.b),offs=v===2?[-9,9]:[0];
        if(hint&&!v)offs=[0];
        offs.forEach(function(o){if(e.h)h+='<i class="'+(hint&&!v?"hint ":"")+'h" style="left:'+(Math.min(x1,x2)+R*0.8)+'px;top:'+(y1-7+o)+'px;width:'+(Math.abs(x2-x1)-R*1.6)+'px"></i>';
          else h+='<i class="'+(hint&&!v?"hint ":"")+'v" style="left:'+(x1-7+o)+'px;top:'+(Math.min(y1,y2)+R*0.8)+'px;height:'+(Math.abs(y2-y1)-R*1.6)+'px"></i>'})});
      brEl.innerHTML=h;var good=0;
      isl.forEach(function(p,i){var s=sum(i),el=isEl.children[i];el.classList.toggle("ok",s===p.n);el.classList.toggle("over",s>p.n);s===p.n&&good++});
      api.status(T("bridges_done","<b>"+good+"</b>",isl.length))}
    function cycle(k){if(done)return;hideHand();api.play();
      var next=(val[k]+1)%3;if(next>0&&E[k].cross.some(function(x){return val[x]>0})){api.sfx("err");api.buzz(25);return}
      hist.push({v:val.slice(),m:moves});val[k]=next;moves++;hintE=-1;api.sfx(next?"tap":"undo",0);api.buzz(8);render();save();check()}
    function check(){if(!isl.every(function(p,i){return sum(i)===p.n}))return;
      if(!connected(isl,E,val)){if(!netWarned){netWarned=true;api.toast(T("bridges_net"),2600)}return}
      done=true;root.classList.add("win");api.sfx("win");
      var need=d.sol.filter(function(v){return v>0}).length,taps=d.sol.reduce(function(a,b){return a+b},0); // двойной мост — два касания
      var top3=Math.max(Math.ceil(need*1.6),Math.ceil(taps*1.15)),top2=Math.max(need*3,taps*2);
      window.jcEv&&jcEv("bridges_end",{level:api.level,moves:moves,need:need,seconds:Math.round((Date.now()-startAt)/1000)});
      api.arm(moves<=top3?3:moves<=top2?2:1);later(function(){api.win(moves<=top3?3:moves<=top2?2:1)},700)}
    function undo(){if(done||!hist.length)return;var h=hist.pop();val=h.v;moves=h.m;api.sfx("tap");render();save()}
    // Палец от острова к соседу: направление — по смещению, остров — ближайший по этой прямой.
    var from=-1,sx=0,sy=0;
    function pd(e){var b=e.target.closest(".jbr-i");if(!b||done)return;e.preventDefault();from=+b.dataset.i;sx=e.clientX;sy=e.clientY;b.classList.add("press")}
    function pu(e){if(from<0)return;var i=from;from=-1;var be=isEl.children[i];be&&be.classList.remove("press");
      var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<16){tapIsl(i);return}
      var h=Math.abs(dx)>Math.abs(dy),dir=h?(dx>0?1:-1):(dy>0?1:-1),best=-1;
      E.forEach(function(ed,k){if(ed.h!==h)return;var o=ed.a===i?ed.b:ed.b===i?ed.a:-1;if(o<0)return;var dd=h?isl[o].x-isl[i].x:isl[o].y-isl[i].y;if(dd*dir>0)best=k});
      if(best>=0)cycle(best)}
    // Касание без движения: остров подсвечивается, следующее касание по соседу — мост между ними.
    var picked=-1;
    function tapIsl(i){if(picked<0||picked===i){picked=picked===i?-1:i;Array.prototype.forEach.call(isEl.children,function(c,j){c.classList.toggle("pick",j===picked)});return}
      var k=-1;E.forEach(function(ed,j){if((ed.a===picked&&ed.b===i)||(ed.b===picked&&ed.a===i))k=j});
      picked=-1;Array.prototype.forEach.call(isEl.children,function(c){c.classList.remove("pick")});if(k>=0)cycle(k);else{api.sfx("err")}}
    root.addEventListener("pointerdown",pd);window.addEventListener("pointerup",pu);
    // Подсказка: первый мост решения, которого не хватает или который лишний.
    function hint(){if(done)return false;var k=-1;for(var i=0;i<E.length;i++)if(val[i]!==d.sol[i]){k=i;break}if(k<0)return false;
      if(val[k]>d.sol[k]){hist.push({v:val.slice(),m:moves});val[k]=d.sol[k];render();save();check();return}
      hintE=k;render();later(function(){hintE=-1;render()},2200)}
    // Обучение: рука ведёт от первого острова ко второму.
    var hand=null,handT=0;function hideHand(){if(hand){clearInterval(handT);hand.remove();hand=null}}
    if(d.demo&&moves===0){hand=document.createElement("div");hand.className="jbr-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';sea.appendChild(hand);
      var ph=0;handT=setInterval(function(){ph^=1;hand.style.left=((ph?X(1):X(0))-8)+"px";hand.style.top=(Y(0)+4)+"px";hand.style.opacity=ph?1:.45},700)}
    api.controls([{label:IC.undo,onClick:undo},api.hintBtn(),{label:IC.restart,onClick:api.restart}]);
    render();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("bridges"):T("bridges_tip"),3600)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand();
      root.removeEventListener("pointerdown",pd);window.removeEventListener("pointerup",pu)}};
  }

  var css=document.createElement("style");css.textContent=[
".jbr{touch-action:none;user-select:none;-webkit-user-select:none}",
".jbr-in{position:relative}",
// Мост: доски поперёк, светлые перила, тень на воде.
".jbr-br i{position:absolute;border-radius:3px;box-shadow:0 7px 0 #0B4F7840,inset 0 0 0 1px #7A472055;animation:jbrIn .22s ease-out}.jbr-br i.h{height:14px;background:linear-gradient(#F4CF96 0 2px,transparent 2px 12px,#7A4720 12px),repeating-linear-gradient(90deg,#D9A05F 0 7px,#8A5427 7px 9px,#CC9150 9px 16px,#8A5427 16px 18px)}.jbr-br i.v{width:14px;background:linear-gradient(90deg,#F4CF96 0 2px,transparent 2px 12px,#7A4720 12px),repeating-linear-gradient(#D9A05F 0 7px,#8A5427 7px 9px,#CC9150 9px 16px,#8A5427 16px 18px)}",
"@keyframes jbrIn{from{opacity:0}}",
".jbr-br i.hint{background:transparent;box-shadow:none;border:0 dashed #FFE27A}.jbr-br i.hint.h{border-top-width:9px;height:0}.jbr-br i.hint.v{border-left-width:9px;width:0}",
".jbr-i{position:absolute;border:0;border-radius:50%;background:none;color:#5B3411;font-family:Manrope,system-ui,sans-serif;font-weight:900;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;transition:transform .1s}",
".jbr-l{position:absolute;left:-19%;top:-19%;width:138%;height:138%;overflow:visible;pointer-events:none}.jbr-l .fl{opacity:0;transition:opacity .2s}",
".jbr-i b{position:relative;width:56%;height:56%;margin:0 8% 4% 0;border-radius:50%;background:#fff;box-shadow:0 0 0 3px #E2B25E,0 4px 0 3px #0E3B5440;display:flex;align-items:center;justify-content:center;font-size:.92em;line-height:1}",
".jbr-i.ok .fl{opacity:1}.jbr-i.ok b{background:#15803D;color:#fff;box-shadow:0 0 0 3px #fff,0 4px 0 3px #0E3B5440}",
".jbr-i.over b{background:#D7263D;color:#fff;box-shadow:0 0 0 3px #fff,0 4px 0 3px #0E3B5440}",
".jbr-i.press,.jbr-i.pick{transform:scale(1.08)}.jbr-i.press b,.jbr-i.pick b{outline:4px solid #FFC533;outline-offset:3px}",
".jbr.win .jbr-i{animation:jbrWin .6s ease-out}@keyframes jbrWin{50%{transform:translateY(-14px)}}",
".jbr-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;transition:left .6s,opacity .3s}",
"@media (prefers-reduced-motion:reduce){.jbr.win .jbr-i{animation:none}.jbr-hand{transition:none}}"
  ].join("");document.head.appendChild(css);

  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.bridges='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="brS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FE3E8"/><stop offset="0.45" stop-color="#22B5D4"/><stop offset="1" stop-color="#0B78B4"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#brS)"/><path d="M120 203q6.8 -5 13.5 0t13.5 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M27 492q5.3 -5 10.7 0t10.7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M21 471q3.7 -5 7.4 0t7.4 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M160 142q4.0 -5 7.9 0t7.9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M157 710q4.1 -5 8.2 0t8.2 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M83 561q8.2 -5 16.5 0t16.5 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M214 388q8.4 -5 16.8 0t16.8 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M17 734q4.9 -5 9.9 0t9.9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M53 178q5.0 -5 10.1 0t10.1 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M302 226q6.4 -5 12.8 0t12.8 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M236 369q6.2 -5 12.5 0t12.5 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M23 135q4.5 -5 9.1 0t9.1 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M252 411q5.1 -5 10.1 0t10.1 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M217 430q5.0 -5 10.0 0t10.0 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M294 614q4.7 -5 9.4 0t9.4 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M213 484q7.9 -5 15.8 0t15.8 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M270 306q8.4 -5 16.8 0t16.8 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M44 404q7.3 -5 14.6 0t14.6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M56 457q3.7 -5 7.4 0t7.4 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M247 663q6.4 -5 12.7 0t12.7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M324 325q7.0 -5 14.0 0t14.0 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M220 525q5.8 -5 11.6 0t11.6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M311 799q5.9 -5 11.7 0t11.7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M246 136q7.0 -5 14.0 0t14.0 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M239 835q7.6 -5 15.2 0t15.2 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M105 379q6.8 -5 13.7 0t13.7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M8 436q4.3 -5 8.7 0t8.7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M43 134q7.3 -5 14.7 0t14.7 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M48 276q5.5 -5 10.9 0t10.9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M322 150q5.7 -5 11.5 0t11.5 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M203 753q7.6 -5 15.2 0t15.2 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M320 299q5.6 -5 11.2 0t11.2 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M133 753q8.3 -5 16.6 0t16.6 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M56 222q4.7 -5 9.3 0t9.3 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M86 454q6.4 -5 12.9 0t12.9 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M97 93q5.6 -5 11.2 0t11.2 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M137 515q8.3 -5 16.5 0t16.5 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M255 477q6.6 -5 13.2 0t13.2 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M250 130q8.0 -5 16.0 0t16.0 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><path d="M289 746q7.5 -5 15.0 0t15.0 0" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" opacity=".4"/><g transform="translate(26 664)" ><path d="M0 12h44l-8 14H10z" fill="#B4552D"/><path d="M21 10V-22L42 6z" fill="#fff"/><path d="M18 10V-14L4 6z" fill="#FFE3B0"/></g><path d="M318 690q14-12 28 0-6 2-8 10-10-8-20-10z" fill="#4B7FA8"/><path d="M310 706q16 6 40 0" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/></svg>'}catch(e){}

  var Game={id:"bridges",accent:"#2b7fa6",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.bridges=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="bridges"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcBridges={gen:gen,edgesOf:edgesOf,countSol:countSol};
})();
