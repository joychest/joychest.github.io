/* Joychest: «Цветные блоки». Грузится только при входе в игру (g=cblocks), пользуется функциями общего файла игр.
   Блоки двигают пальцем по полю; блок уходит через ворота своего цвета, если целиком в них помещается.
   Генератор идёт с конца: вводит блоки через их ворота и двигает по полю. Ходы обратимы, а ушедшие блоки только освобождают
   место, поэтому решение есть всегда и тупика не бывает. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;
  var TXT={
    en:{cblocks_t:"Color Exit",cblocks_tag:"Slide each block out through its own color",cblocks_help:"Drag the blocks. A block leaves through the gate of its color.",cblocks_left:"Blocks: {0}",cblocks_mv:"Moves: {0}",cblocks_out:"Out of moves",cblocks_more:"+5 moves",cblocks_tip:"Drag a block to the gate of its color"},
    ru:{cblocks_t:"Цветные блоки",cblocks_tag:"Выведи каждый блок через ворота его цвета",cblocks_help:"Двигай блоки пальцем. Блок уходит через ворота своего цвета.",cblocks_left:"Блоков: {0}",cblocks_mv:"Ходов: {0}",cblocks_out:"Ходы кончились",cblocks_more:"+5 ходов",cblocks_tip:"Тяни блок к воротам его цвета"},
    uz:{cblocks_t:"Rangli bloklar",cblocks_tag:"Har bir blokni o‘z rangidagi darvozadan chiqar",cblocks_help:"Bloklarni barmoq bilan suring. Blok o‘z rangidagi darvozadan chiqadi.",cblocks_left:"Bloklar: {0}",cblocks_mv:"Yurishlar: {0}",cblocks_out:"Yurishlar tugadi",cblocks_more:"+5 yurish",cblocks_tip:"Blokni o‘z rangidagi darvozaga torting"},
    es:{cblocks_t:"Salida de color",cblocks_tag:"Saca cada bloque por la puerta de su color",cblocks_help:"Arrastra los bloques. Cada uno sale por la puerta de su color.",cblocks_left:"Bloques: {0}",cblocks_mv:"Movimientos: {0}",cblocks_out:"Sin movimientos",cblocks_more:"+5 movimientos",cblocks_tip:"Arrastra un bloque a la puerta de su color"},
    pt:{cblocks_t:"Saída das cores",cblocks_tag:"Tire cada bloco pela porta da sua cor",cblocks_help:"Arraste os blocos. Cada um sai pela porta da sua cor.",cblocks_left:"Blocos: {0}",cblocks_mv:"Jogadas: {0}",cblocks_out:"Acabaram as jogadas",cblocks_more:"+5 jogadas",cblocks_tip:"Arraste um bloco até a porta da cor dele"},
    tr:{cblocks_t:"Renkli Çıkış",cblocks_tag:"Her bloğu kendi rengindeki kapıdan çıkar",cblocks_help:"Blokları sürükle. Blok kendi rengindeki kapıdan çıkar.",cblocks_left:"Blok: {0}",cblocks_mv:"Hamle: {0}",cblocks_out:"Hamle kalmadı",cblocks_more:"+5 hamle",cblocks_tip:"Bloğu kendi rengindeki kapıya sürükle"},
    de:{cblocks_t:"Farbtore",cblocks_tag:"Schieb jeden Block durch das Tor seiner Farbe",cblocks_help:"Zieh die Blöcke. Ein Block verlässt das Feld durch das Tor seiner Farbe.",cblocks_left:"Blöcke: {0}",cblocks_mv:"Züge: {0}",cblocks_out:"Keine Züge mehr",cblocks_more:"+5 Züge",cblocks_tip:"Zieh einen Block zum Tor seiner Farbe"},
    fr:{cblocks_t:"Sortie couleur",cblocks_tag:"Faites sortir chaque bloc par la porte de sa couleur",cblocks_help:"Faites glisser les blocs. Chacun sort par la porte de sa couleur.",cblocks_left:"Blocs : {0}",cblocks_mv:"Coups : {0}",cblocks_out:"Plus de coups",cblocks_more:"+5 coups",cblocks_tip:"Glissez un bloc vers la porte de sa couleur"},
    id:{cblocks_t:"Pintu Warna",cblocks_tag:"Keluarkan tiap balok lewat pintu warnanya",cblocks_help:"Geser balok. Balok keluar lewat pintu yang sewarna.",cblocks_left:"Balok: {0}",cblocks_mv:"Langkah: {0}",cblocks_out:"Langkah habis",cblocks_more:"+5 langkah",cblocks_tip:"Geser balok ke pintu yang sewarna"},
    it:{cblocks_t:"Uscite a colori",cblocks_tag:"Fai uscire ogni blocco dalla porta del suo colore",cblocks_help:"Trascina i blocchi. Ognuno esce dalla porta del suo colore.",cblocks_left:"Blocchi: {0}",cblocks_mv:"Mosse: {0}",cblocks_out:"Mosse finite",cblocks_more:"+5 mosse",cblocks_tip:"Trascina un blocco alla porta del suo colore"},
    nl:{cblocks_t:"Kleurpoorten",cblocks_tag:"Schuif elk blok door de poort van zijn kleur",cblocks_help:"Sleep de blokken. Een blok gaat weg door de poort van zijn kleur.",cblocks_left:"Blokken: {0}",cblocks_mv:"Zetten: {0}",cblocks_out:"Geen zetten meer",cblocks_more:"+5 zetten",cblocks_tip:"Sleep een blok naar de poort van zijn kleur"},
    pl:{cblocks_t:"Kolorowe bramy",cblocks_tag:"Wyprowadź każdy klocek bramą w jego kolorze",cblocks_help:"Przesuwaj klocki. Klocek wychodzi bramą w swoim kolorze.",cblocks_left:"Klocki: {0}",cblocks_mv:"Ruchy: {0}",cblocks_out:"Koniec ruchów",cblocks_more:"+5 ruchów",cblocks_tip:"Przeciągnij klocek do bramy w jego kolorze"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);
  // Цвет и знак: знак на блоке и на воротах, чтобы играть можно было и без различения цветов.
  var COL=["#FF4B5C","#2F8CFF","#FFB81C","#2FBF62","#9A5BFF","#FF7A1F","#14B8C4","#F255A8"];
  var SIGN=["M0-5L5 5H-5Z","M-4-4H4V4H-4Z","M0-5L5 0 0 5-5 0Z","M0-5a5 5 0 1 0 .1 0Z","M-5-1.6H5V1.6H-5Z","M-1.6-5H1.6V-1.6H5V1.6H1.6V5H-1.6V1.6H-5V-1.6H-1.6Z","M-5 5V-5L5 5Z","M0 5L-5-1-3-5 0-2 3-5 5-1Z"];
  var SH=[[[0,0]],[[0,0],[1,0]],[[0,0],[0,1]],[[0,0],[1,0],[2,0]],[[0,0],[0,1],[0,2]],[[0,0],[1,0],[0,1]],[[0,0],[1,0],[1,1]],[[0,0],[0,1],[1,1]],[[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[0,1],[0,2],[1,2]],[[0,0],[1,0],[2,0],[1,1]],[[1,0],[0,1],[1,1],[2,1]],[[0,0],[1,0],[2,0],[2,1]]];
  var ICON='<svg viewBox="0 0 64 64"><rect x="4" y="4" width="56" height="56" rx="14" fill="#3A4470"/><rect x="11" y="11" width="42" height="42" rx="8" fill="#232B4D"/><rect x="50" y="15" width="10" height="17" rx="4" fill="#FF4B5C"/><rect x="15" y="50" width="17" height="10" rx="4" fill="#FFB81C"/><path d="M27 15h20v17H27z" fill="#FF4B5C"/><path d="M15 21h9v14h9v13H15z" fill="#FFB81C"/><path d="M36 36h12v12H36z" fill="#2F8CFF"/></svg>';
  function rng(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  var DX=[1,0,-1,0],DY=[0,1,0,-1]; // стороны: справа, снизу, слева, сверху

  // ───────── Правила ─────────
  function dims(c){var w=0,h=0;c.forEach(function(q){w=Math.max(w,q[0]+1);h=Math.max(h,q[1]+1)});return [w,h]}
  function grid(d,B,skip){var g=new Int8Array(d.w*d.h);B.forEach(function(b,i){if(i===skip||b.out)return;b.c.forEach(function(q){g[(b.y+q[1])*d.w+b.x+q[0]]=1})});return g}
  function fits(d,g,c,x,y){for(var i=0;i<c.length;i++){var X=x+c[i][0],Y=y+c[i][1];if(X<0||Y<0||X>=d.w||Y>=d.h||g[Y*d.w+X])return false}return true}
  // Куда блок доедет одним движением пальца.
  function reach(d,g,b){var s={},q=[[b.x,b.y]];s[b.y*20+b.x]=1;for(var i=0;i<q.length;i++)for(var k=0;k<4;k++){var x=q[i][0]+DX[k],y=q[i][1]+DY[k],id=y*20+x;if(x<0||y<0||s[id]||!fits(d,g,b.c,x,y))continue;s[id]=1;q.push([x,y])}return q}
  // Ворота, в которые блок уходит из этого места; -1 — никаких.
  function gate(d,g,b,x,y){var z=dims(b.c);for(var i=0;i<d.G.length;i++){var G=d.G[i];if(G.k!==b.k)continue;var hor=G.s%2===0,a=hor?y:x,l=hor?z[1]:z[0];if(a<G.a||a+l>G.a+G.l)continue;
      if(G.s===0&&x+z[0]!==d.w||G.s===2&&x!==0||G.s===1&&y+z[1]!==d.h||G.s===3&&y!==0)continue;
      var ok=b.c.every(function(q){var X=x+q[0]+DX[G.s],Y=y+q[1]+DY[G.s];while(X>=0&&Y>=0&&X<d.w&&Y<d.h){if(g[Y*d.w+X])return false;X+=DX[G.s];Y+=DY[G.s]}return true});if(ok)return i}return -1}
  function exits(d,B,i){var g=grid(d,B,i),R=reach(d,g,B[i]);for(var j=0;j<R.length;j++){var q=gate(d,g,B[i],R[j][0],R[j][1]);if(q>=0)return {i:i,x:R[j][0],y:R[j][1],g:q}}return null}

  // ───────── Генератор ─────────
  function plan(l){if(l===1)return {w:4,h:4,n:2,k:2,m:0};if(l===2)return {w:4,h:5,n:3,k:3,m:0};if(l<=4)return {w:5,h:5,n:4,k:3,m:1};if(l<=8)return {w:5,h:6,n:5,k:4,m:2};
    if(l<=15)return {w:6,h:6,n:6,k:4,m:3};if(l<=30)return {w:6,h:7,n:8,k:5,m:4};if(l<=60)return {w:7,h:7,n:9,k:6,m:5};return {w:7,h:8,n:11,k:7,m:6}}
  function gates(P,r){var G=[],ks=COL.map(function(_,i){return [r(),i]}).sort(function(a,b){return a[0]-b[0]}).map(function(v){return v[1]}).slice(0,P.k),busy=[[],[],[],[]];
    ks.forEach(function(k,j){for(var t=0;t<60;t++){var s=t<20?(j+(r()*4|0))%4:r()*4|0,len=s%2?P.w:P.h,l=Math.min(len,2+(r()<.45?1:0)),a=Math.floor(r()*(len-l+1)),bad=busy[s].some(function(b){return a<b[1]+(len>5?1:0)&&b[0]<a+l+(len>5?1:0)});if(bad)continue;busy[s].push([a,a+l]);G.push({k:k,s:s,a:a,l:l});return}});return G}
  function tryGen(P,r){
    var d={w:P.w,h:P.h,G:gates(P,r)},B=[],sol=0;if(d.G.length<P.k)return null;
    for(var n=0;n<P.n;n++){var put=false;
      for(var t=0;t<50&&!put;t++){var G=d.G[n<d.G.length?n:r()*d.G.length|0],c=SH[P.n<=2?1+(r()*2|0):r()*SH.length|0],z=dims(c),hor=G.s%2===0,l=hor?z[1]:z[0];if(l>G.l)continue;
        if(c.length===1&&r()<.6)continue;var a=G.a+(r()*(G.l-l+1)|0),b={c:c,k:G.k,x:G.s===0?P.w-z[0]:G.s===2?0:a,y:G.s===1?P.h-z[1]:G.s===3?0:a},g=grid(d,B);
        if(!fits(d,g,c,b.x,b.y)||gate(d,g,b,b.x,b.y)<0)continue;
        // дальше от своих ворот — интереснее
        var R=reach(d,g,b).filter(function(q){return gate(d,g,b,q[0],q[1])<0});if(!R.length)continue;
        R=R.map(function(q){return [q[0],q[1],Math.abs(q[0]-b.x)+Math.abs(q[1]-b.y)+r()*3]}).sort(function(a,b){return b[2]-a[2]});var q=R[Math.floor(r()*r()*R.length)];b.x=q[0];b.y=q[1];B.push(b);sol++;put=true}
      if(!put)return null;
      // сдвигаем уже стоящие: одной очереди выхода мало, часть блоков придётся сначала отодвинуть
      for(var m=0;m<P.m&&B.length>1;m++)if(r()<.5){var i=r()*B.length|0,g2=grid(d,B,i),R2=reach(d,g2,B[i]).filter(function(q){return (q[0]!==B[i].x||q[1]!==B[i].y)&&gate(d,g2,B[i],q[0],q[1])<0});if(R2.length){var w=R2[r()*R2.length|0];B[i].x=w[0];B[i].y=w[1];sol++}}}
    d.B=B;d.sol=sol;return d}
  function gen(l,seed){
    var P=Object.assign({},plan(seed!=null&&!window.jcMode&&l>8?14:l));if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>5)P.n++;
    var r=rng((seed!=null?seed*2654435761:l*40503+11)>>>0),best=null,bs=-1e9;
    for(var t=0,ok=0;t<400&&ok<(l<=2&&seed==null?6:24);t++){var d=tryGen(P,r);if(!d)continue;ok++;
      var go=0;d.B.forEach(function(_,i){if(exits(d,d.B,i))go++});d.go=go;var sc=l<=2&&seed==null?go*3-d.sol:-go/d.B.length*10+(go?0:-1);if(sc>bs){bs=sc;best=d}}
    best.par=play(best);best.demo=l===1&&seed==null;return best}
  // Сколько ходов нужно: сначала уводим всё, что уходит сразу, иначе ищем, что отодвинуть.
  function next(d,B,deep){
    for(var i=0;i<B.length;i++)if(!B[i].out){var e=exits(d,B,i);if(e)return [e]}
    var Q=[{B:B,p:[]}],seen={},n=0;function key(B){return B.map(function(b){return b.out?"-":b.x+"."+b.y}).join()}seen[key(B)]=1;
    while(Q.length&&n<(deep||900)){var S=Q.shift();for(var j=0;j<B.length;j++){if(S.B[j].out)continue;var g=grid(d,S.B,j),R=reach(d,g,S.B[j]);
        for(var q=0;q<R.length;q++){var C=S.B.slice();C[j]=Object.assign({},C[j],{x:R[q][0],y:R[q][1]});var k=key(C);if(seen[k])continue;seen[k]=1;n++;var pth=S.p.concat([{i:j,x:R[q][0],y:R[q][1]}]);
          for(var i2=0;i2<C.length;i2++)if(i2!==j&&!C[i2].out&&exits(d,C,i2))return pth;if(pth.length<4)Q.push({B:C,p:pth})}}}
    return null}
  function play(d){var B=d.B.map(function(b){return Object.assign({},b)}),n=0;while(B.some(function(b){return !b.out})&&n<90){var m=next(d,B);if(!m)return d.sol;m.forEach(function(s){B[s.i].x=s.x;B[s.i].y=s.y;if(s.g!=null)B[s.i].out=1;n++})}return n}

  // ───────── Рисование ─────────
  function shade(h,k){var p=parseInt(h.slice(1),16),o=0;for(var i=16;i>=0;i-=8){var v=(p>>i)&255;v=k<0?v*(1+k):v+(255-v)*k;o|=Math.round(v)<<i}return "#"+(o+0x1000000).toString(16).slice(1)}
  // Контур фигуры со скруглёнными углами: обходим границу клеток.
  function outline(c,u,ins,rad){var has={};c.forEach(function(q){has[q[0]+"_"+q[1]]=1});var next={};
    c.forEach(function(q){var x=q[0],y=q[1];if(!has[x+"_"+(y-1)])next[x+"_"+y+"_0"]=[x+1,y];if(!has[(x+1)+"_"+y])next[(x+1)+"_"+y+"_1"]=[x+1,y+1];if(!has[x+"_"+(y+1)])next[(x+1)+"_"+(y+1)+"_2"]=[x,y+1];if(!has[(x-1)+"_"+y])next[x+"_"+(y+1)+"_3"]=[x,y]});
    var k=Object.keys(next)[0],P=[],a=k.split("_").map(Number),x=a[0],y=a[1],dir=a[2],n=0,x1=x,y1=y,d1=dir;
    do{var e=next[x+"_"+y+"_"+dir],nx=e[0],ny=e[1],nd=[(dir+1)%4,dir,(dir+3)%4].filter(function(t){return next[nx+"_"+ny+"_"+t]})[0];if(nd!==dir)P.push([nx,ny,dir,nd]);x=nx;y=ny;dir=nd}while((x!==x1||y!==y1||dir!==d1)&&++n<60);
    var VX=[1,0,-1,0],VY=[0,1,0,-1],o="";
    P.forEach(function(p,i){// угол сдвигаем внутрь на ins
      var ix=-VY[p[2]]-VY[p[3]],iy=VX[p[2]]+VX[p[3]],X=p[0]*u+ix*ins,Y=p[1]*u+iy*ins,A=[X-VX[p[2]]*rad,Y-VY[p[2]]*rad],C=[X+VX[p[3]]*rad,Y+VY[p[3]]*rad];o+=(i?"L":"M")+A[0].toFixed(1)+" "+A[1].toFixed(1)+"Q"+X.toFixed(1)+" "+Y.toFixed(1)+" "+C[0].toFixed(1)+" "+C[1].toFixed(1)});return o+"Z"}
  function art(b,u){var z=dims(b.c),W=z[0]*u,H=z[1]*u,col=COL[b.k],top=outline(b.c,u,u*.045,u*.2),inn=outline(b.c,u,u*.13,u*.14);
    var studs=b.c.map(function(q){var X=(q[0]+.5)*u,Y=(q[1]+.5)*u-u*.07;return '<ellipse cx="'+X+'" cy="'+(Y+u*.045)+'" rx="'+u*.25+'" ry="'+u*.24+'" fill="'+shade(col,-.24)+'"/><ellipse cx="'+X+'" cy="'+Y+'" rx="'+u*.25+'" ry="'+u*.24+'" fill="'+shade(col,.2)+'"/><path d="'+SIGN[b.k]+'" transform="translate('+X+' '+Y+') scale('+(u*.021).toFixed(2)+')" fill="#fff" opacity=".9"/>'}).join("");
    return '<svg width="'+W+'" height="'+(H+u*.2)+'" viewBox="0 0 '+W+' '+(H+u*.2)+'"><path d="'+top+'" transform="translate(0 '+u*.15+')" fill="rgba(5,10,40,.35)"/><path d="'+top+'" transform="translate(0 '+u*.08+')" fill="'+shade(col,-.38)+'"/><path d="'+top+'" transform="translate(0 '+-u*.05+')" fill="'+shade(col,.34)+'"/><path d="'+inn+'" transform="translate(0 '+-u*.045+')" fill="'+col+'"/>'+studs+"</svg>"}

  // ───────── Игра ─────────
  function create(st,api,d){
    var B=d.B.map(function(b){return Object.assign({},b)}),N=B.length,rm=window.matchMedia&&matchMedia("(prefers-reduced-motion:reduce)").matches,dead=false,done=false,timers=[],t0=Date.now(),hist=[],moves=0,undos=0,extra=0;
    var limit=(api.level>5||api.daily)&&!api.relax?Math.ceil(d.par*1.7)+4:0;
    function later(f,ms){timers.push(setTimeout(function(){if(!dead)f()},ms))}
    var sv=api.load();if(sv&&sv.b){sv.b.forEach(function(q,i){B[i].x=q[0];B[i].y=q[1];if(q[2])B[i].out=1});moves=sv.m;undos=sv.u||0;extra=sv.x||0}
    function state(){return B.map(function(b){return [b.x,b.y,b.out?1:0]})}
    function save(){api.save({b:state(),m:moves,u:undos,x:extra})}
    var fr=17,u=Math.floor(Math.min((Math.min(innerWidth,520)-16-fr*2)/d.w,Math.max(250,innerHeight-265-fr*2)/d.h,70)),W=u*d.w+fr*2,H=u*d.h+fr*2;
    var cells="";for(var y=0;y<d.h;y++)for(var x=0;x<d.w;x++)cells+='<rect x="'+(fr+x*u+1.5)+'" y="'+(fr+y*u+1.5)+'" width="'+(u-3)+'" height="'+(u-3)+'" rx="'+u*.16+'" fill="#2A3359"/>';
    var gs=d.G.map(function(G){var a=fr+G.a*u+2,l=G.l*u-4,hor=G.s%2===0,X=G.s===0?W-fr-1:G.s===2?-3:a,Y=G.s===1?H-fr-1:G.s===3?-3:a,w=hor?fr+4:l,h=hor?l:fr+4,o="";
      for(var j=0;j<G.l;j++){var cxx=hor?X+w/2:fr+(G.a+j+.5)*u,cyy=hor?fr+(G.a+j+.5)*u:Y+h/2;o+='<path d="'+SIGN[G.k]+'" transform="translate('+cxx+' '+cyy+') scale(.95)" fill="#fff"/>'}
      return '<g class="jcb-g"><rect x="'+X+'" y="'+(Y+4)+'" width="'+w+'" height="'+h+'" rx="7" fill="'+shade(COL[G.k],-.4)+'"/><rect x="'+X+'" y="'+Y+'" width="'+w+'" height="'+h+'" rx="7" fill="'+COL[G.k]+'"/><rect x="'+(X+3)+'" y="'+(Y+2.5)+'" width="'+(w-6)+'" height="4" rx="2" fill="#fff" opacity=".45"/>'+o+"</g>"}).join("");
    st.innerHTML='<div class="jcb" style="width:'+W+'px;height:'+(H+10)+'px"><svg class="jcb-b" width="'+W+'" height="'+(H+10)+'" viewBox="0 0 '+W+' '+(H+10)+'"><rect x="0" y="8" width="'+W+'" height="'+H+'" rx="24" fill="#1D2548"/><rect width="'+W+'" height="'+H+'" rx="24" fill="#6D7BC4"/><rect x="2" y="2" width="'+(W-4)+'" height="'+(H/2)+'" rx="22" fill="#8593DA"/><rect x="5" y="6" width="'+(W-10)+'" height="'+(H-10)+'" rx="19" fill="#6D7BC4"/><rect x="'+(fr-3)+'" y="'+(fr-3)+'" width="'+(W-fr*2+6)+'" height="'+(H-fr*2+6)+'" rx="12" fill="#1B2243"/>'+cells+gs+'</svg><div class="jcb-l"></div></div>';
    var root=st.firstChild,lay=root.lastChild,gel=root.querySelectorAll(".jcb-g"),E=B.map(function(b,i){var e=document.createElement("div");e.className="jcb-p";e.innerHTML=art(b,u);e.setAttribute("role","img");lay.appendChild(e);return e});
    lay.style.left=lay.style.top=fr+"px";
    function put(i,ox,oy){var b=B[i];E[i].style.transform="translate("+((b.x+(ox||0))*u).toFixed(1)+"px,"+((b.y+(oy||0))*u).toFixed(1)+"px)"}
    function status(){var n=B.filter(function(b){return !b.out}).length;api.status(T("cblocks_left","<b>"+n+"</b>")+(limit?" · "+T("cblocks_mv","<b"+(limit+extra-moves<=3?' style="color:#FF6B7A"':"")+">"+Math.max(0,limit+extra-moves)+"</b>"):""))}
    function all(){B.forEach(function(b,i){E[i].style.visibility=b.out?"hidden":"";E[i].className="jcb-p";put(i)});status()}
    var drag=null;
    function pt(e){var r=root.getBoundingClientRect(),k=r.width/W||1;return [((e.clientX-r.left)/k-fr)/u,((e.clientY-r.top)/k-fr)/u]}
    function find(p){var bi=-1,bd=.42;B.forEach(function(b,i){if(b.out)return;b.c.forEach(function(q){var x=Math.max(Math.abs(p[0]-b.x-q[0]-.5)-.5,0),y=Math.max(Math.abs(p[1]-b.y-q[1]-.5)-.5,0),h=Math.hypot(x,y);if(h<bd){bd=h;bi=i}})});return bi}
    function down(e){if(done||drag||e.button)return;var p=pt(e),i=find(p);if(i<0)return;e.preventDefault();hideHand();clear();api.play();drag={i:i,id:e.pointerId,px:p[0]-B[i].x,py:p[1]-B[i].y,x:B[i].x,y:B[i].y,g:grid(d,B,i),was:state()};E[i].classList.add("up");try{root.setPointerCapture(e.pointerId)}catch(_){}api.buzz(6)}
    function move(e){if(!drag||e.pointerId!==drag.id)return;var D=drag,b=B[D.i],p=pt(e);slide(D,b,p[0]-D.px,p[1]-D.py)}
    function slide(D,b,tx,ty){
      for(var n=0;n<24;n++){var ex=tx-b.x,ey=ty-b.y,o=Math.abs(ex)>=Math.abs(ey)?[[Math.sign(ex),0,ex],[0,Math.sign(ey),ey]]:[[0,Math.sign(ey),ey],[Math.sign(ex),0,ex]],go=false;
        for(var k=0;k<2;k++)if(Math.abs(o[k][2])>.5&&fits(d,D.g,b.c,b.x+o[k][0],b.y+o[k][1])){b.x+=o[k][0];b.y+=o[k][1];go=true;break}
        if(!go)break;var q=gate(d,D.g,b,b.x,b.y);if(q>=0){leave(D,q);return}}
      // дробный сдвиг виден только туда, где есть место
      var fx=Math.max(-.5,Math.min(.5,tx-b.x)),fy=Math.max(-.5,Math.min(.5,ty-b.y));if(Math.abs(fx)>Math.abs(fy))fy=0;else fx=0;
      if(fx&&!fits(d,D.g,b.c,b.x+Math.sign(fx),b.y))fx=Math.sign(fx)*Math.min(.05,Math.abs(fx));if(fy&&!fits(d,D.g,b.c,b.x,b.y+Math.sign(fy)))fy=Math.sign(fy)*Math.min(.05,Math.abs(fy));put(D.i,fx,fy)}
    function up(e){if(!drag||e&&e.pointerId!==drag.id)return;var D=drag,b=B[D.i],q;drag=null;E[D.i].classList.remove("up");put(D.i);
      if((q=gate(d,D.g,b,b.x,b.y))>=0&&(b.x!==D.x||b.y!==D.y||true)){drag=null;leave(D,q);return}
      if(b.x!==D.x||b.y!==D.y){hist.push(D.was);moves++;api.sfx("tap");status();save();check()}}
    function leave(D,q){drag=null;var i=D.i,b=B[i],G=d.G[q],z=dims(b.c),e=E[i];hist.push(D.was);moves++;b.out=1;e.classList.remove("up");e.classList.add("go");put(i);void e.offsetWidth;
      e.style.transform="translate("+((b.x+DX[G.s]*(z[0]+.6))*u)+"px,"+((b.y+DY[G.s]*(z[1]+.6))*u)+"px)";gel[q].classList.remove("hit");void gel[q].getBoundingClientRect();gel[q].classList.add("hit");
      api.sfx("star",Math.min(2,(N-B.filter(function(b){return !b.out}).length)%3));api.buzz(16);later(function(){if(b.out)e.style.visibility="hidden"},rm?0:330);status();save();
      if(B.every(function(b){return b.out})){done=true;var over=moves+undos-d.par,s=over<=1?3:over<=4?2:1;fin("win");api.arm(s);later(function(){api.sfx("win")},rm?0:320);later(function(){api.win(s)},rm?150:850)}else check()}
    function check(){if(!limit||done||moves<limit+extra)return;done=true;fin("lose");api.mistake&&api.mistake();var n=B.filter(function(b){return !b.out}).length;later(function(){api.lose(T("cblocks_out"),{near:n<=2?T("cblocks_out"):null,revive:extra?null:function(){extra=5;done=false;status();save()},reviveLabel:T("cblocks_more")})},380)}
    function fin(res){window.jcEv&&jcEv("cblocks_end",{level:api.level,result:res,blocks:N,left:B.filter(function(b){return !b.out}).length,moves:moves,par:d.par,seconds:Math.round((Date.now()-t0)/1000)})}
    function undo(){if(done||drag||!hist.length)return;var h=hist.pop();h.forEach(function(q,i){B[i].x=q[0];B[i].y=q[1];if(q[2])B[i].out=1;else delete B[i].out});moves=Math.max(0,moves-1);undos++;clear();all();save();api.sfx("tap")}
    var hot=-1,ghost=null;function clear(){if(hot>=0)E[hot].classList.remove("hot");hot=-1;ghost&&ghost.remove();ghost=null}
    function advise(){var m=next(d,B,2500);return m&&m[0]}
    function hint(){if(done||drag)return false;var a=advise();if(!a){if(hist.length){undo();return}return false}clear();hot=a.i;E[a.i].classList.add("hot");
      ghost=document.createElement("div");ghost.className="jcb-p ghost";ghost.innerHTML=art(B[a.i],u);ghost.style.transform="translate("+a.x*u+"px,"+a.y*u+"px)";lay.appendChild(ghost);if(a.g!=null){gel[a.g].classList.remove("hit");void gel[a.g].getBoundingClientRect();gel[a.g].classList.add("hit")}later(clear,3200)}
    var hand=document.createElement("div");hand.className="jcb-h";lay.appendChild(hand);function hideHand(){hand.innerHTML=""}
    function mid(i,x,y){var b=B[i],q=b.c[0];return [((x==null?b.x:x)+q[0]+.5)*u,((y==null?b.y:y)+q[1]+.5)*u]}
    function showHand(){var a=advise();if(!a||done)return;var f=mid(a.i),t=mid(a.i,a.x,a.y);if(a.g!=null){t[0]+=DX[d.G[a.g].s]*u*.8;t[1]+=DY[d.G[a.g].s]*u*.8}hand.innerHTML='<svg viewBox="0 0 40 48" width="38" height="46"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';hand.style.setProperty("--a","translate("+(f[0]-14)+"px,"+(f[1]-4)+"px)");hand.style.setProperty("--b","translate("+(t[0]-14)+"px,"+(t[1]-4)+"px)")}
    root.addEventListener("pointerdown",down);root.addEventListener("pointermove",move);root.addEventListener("pointerup",up);root.addEventListener("pointercancel",up);
    api.controls([{label:IC.undo||"↶",onClick:undo},api.hintBtn(),{label:IC.restart,onClick:api.restart}]);all();
    if(d.demo&&!moves)later(showHand,500);else if(api.guided)later(function(){api.toast(window.jcTip?jcTip("cblocks"):T("cblocks_tip"),3200)},500);
    root.__c={B:B,advise:advise,d:d,fr:fr,u:u,moves:function(){return moves}};
    return {fitEl:root,hint:hint,canHint:function(){return !done},nudge:function(cb){var a=advise();if(!a||!cb)return;var r=root.getBoundingClientRect(),k=r.width/W||1,f=mid(a.i),t=mid(a.i,a.x,a.y);cb([[r.left+(fr+f[0])*k,r.top+(fr+f[1])*k],[r.left+(fr+t[0])*k,r.top+(fr+t[1])*k]])},destroy:function(){dead=true;timers.forEach(clearTimeout)}}
  }
  var css=document.createElement("style");css.textContent=[
".jcb{position:relative;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}.jcb-b{position:absolute;left:0;top:0}.jcb-l{position:absolute}",
".jcb-p{position:absolute;left:0;top:0;pointer-events:none;transition:transform .09s ease-out;will-change:transform}.jcb-p svg{display:block;transition:transform .12s}.jcb-p.up{z-index:5;transition:none}.jcb-p.up svg{transform:translateY(-4px) scale(1.03);filter:brightness(1.07)}",
".jcb-p.go{z-index:4;transition:transform .32s cubic-bezier(.5,0,.9,.6),opacity .32s;opacity:0}.jcb-p.hot svg{animation:jcbH .6s ease-in-out infinite}@keyframes jcbH{50%{filter:brightness(1.35)}}.jcb-p.ghost{opacity:.42;z-index:3}",
".jcb-g.hit{animation:jcbG .5s}@keyframes jcbG{35%{filter:brightness(1.6)}}",
".jcb-h{position:absolute;left:0;top:0;z-index:9;pointer-events:none;filter:drop-shadow(0 3px 4px #0006);animation:jcbM 1.7s ease-in-out infinite}@keyframes jcbM{0%,12%{transform:var(--a)}65%,85%{transform:var(--b)}100%{transform:var(--b);opacity:0}}",
"@media (prefers-reduced-motion:reduce){.jcb-p{transition:none}.jcb-p.hot svg{animation:none}}"].join("");document.head.appendChild(css);
  try{if(typeof BG!=="undefined")BG.cblocks='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="cbA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FC4FF"/><stop offset="1" stop-color="#4C6BE8"/></linearGradient></defs><rect width="390" height="844" fill="url(#cbA)"/><g fill="#fff" opacity=".1"><rect x="-30" y="80" width="120" height="120" rx="26" transform="rotate(-14 30 140)"/><rect x="300" y="40" width="130" height="130" rx="28" transform="rotate(18 365 105)"/><rect x="-40" y="600" width="150" height="150" rx="32" transform="rotate(16 35 675)"/><rect x="290" y="660" width="140" height="140" rx="30" transform="rotate(-12 360 730)"/></g></svg>'}catch(e){}
  var Game={id:"cblocks",accent:"#4C6BE8",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS.cblocks=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.cblocks=14;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="cblocks"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcCblocks={gen:gen,next:next,play:play,exits:exits};
})();
