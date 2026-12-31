/* Joychest: «Мини-судоку» 6×6. Отдельный файл: грузится только при входе в игру (g=sudoku).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC.
   Поле 6×6, блоки 2×3. Каждая задача имеет единственное решение: генератор убирает цифры, пока решатель
   находит ровно одно решение. Чем выше уровень, тем меньше подсказанных цифр.
   Вид — объёмные клетки на наклонной плите по макету «Новые игры: дизайн». */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{sudoku_t:"Mini Sudoku",sudoku_tag:"6×6 sudoku, one solution",sudoku_help:"Fill the grid so that every row, column and 2×3 box has the digits 1 to 6 once. Tap a cell, then a digit.",sudoku_left:"{0} cells left",sudoku_err:"mistakes {0}",sudoku_notes:"Notes",sudoku_erase:"Erase",sudoku_more:"{0} left",sudoku_done:"done",sudoku_tip:"Tap a cell, then a digit"},
    ru:{sudoku_t:"Мини-судоку",sudoku_tag:"Судоку 6×6 с одним решением",sudoku_help:"Заполните поле так, чтобы в каждой строке, столбце и блоке 2×3 цифры от 1 до 6 встречались по одному разу. Коснитесь клетки, затем цифры.",sudoku_left:"Осталось {0} клеток",sudoku_err:"ошибок {0}",sudoku_notes:"Заметки",sudoku_erase:"Стереть",sudoku_more:"ещё {0}",sudoku_done:"готово",sudoku_tip:"Коснись клетки, затем цифры"},
    uz:{sudoku_t:"Mini sudoku",sudoku_tag:"Bitta yechimli 6×6 sudoku",sudoku_help:"Har bir qator, ustun va 2×3 blokda 1 dan 6 gacha raqamlar bir martadan bo‘lsin. Katakka, so‘ng raqamga bosing.",sudoku_left:"{0} katak qoldi",sudoku_err:"xato {0}",sudoku_notes:"Qaydlar",sudoku_erase:"O‘chirish",sudoku_more:"yana {0}",sudoku_done:"tayyor",sudoku_tip:"Katakka, so‘ng raqamga bosing"},
    es:{sudoku_t:"Mini sudoku",sudoku_tag:"Sudoku 6×6 con una solución",sudoku_help:"Completa la cuadrícula para que cada fila, columna y caja de 2×3 tenga los dígitos del 1 al 6 una vez. Toca una casilla y luego un dígito.",sudoku_left:"Quedan {0} casillas",sudoku_err:"errores {0}",sudoku_notes:"Notas",sudoku_erase:"Borrar",sudoku_more:"faltan {0}",sudoku_done:"listo",sudoku_tip:"Toca una casilla y luego un dígito"},
    pt:{sudoku_t:"Mini sudoku",sudoku_tag:"Sudoku 6×6 com uma solução",sudoku_help:"Preencha a grade para que cada linha, coluna e caixa 2×3 tenha os dígitos de 1 a 6 uma vez. Toque numa casa e depois num dígito.",sudoku_left:"Faltam {0} casas",sudoku_err:"erros {0}",sudoku_notes:"Notas",sudoku_erase:"Apagar",sudoku_more:"faltam {0}",sudoku_done:"pronto",sudoku_tip:"Toque numa casa e depois num dígito"},
    tr:{sudoku_t:"Mini Sudoku",sudoku_tag:"Tek çözümlü 6×6 sudoku",sudoku_help:"Her satır, sütun ve 2×3 kutuda 1'den 6'ya rakamlar birer kez olsun. Bir kareye, sonra rakama dokun.",sudoku_left:"{0} kare kaldı",sudoku_err:"hata {0}",sudoku_notes:"Notlar",sudoku_erase:"Sil",sudoku_more:"{0} kaldı",sudoku_done:"tamam",sudoku_tip:"Bir kareye, sonra rakama dokun"},
    de:{sudoku_t:"Mini-Sudoku",sudoku_tag:"6×6-Sudoku mit einer Lösung",sudoku_help:"Fülle das Feld so, dass jede Zeile, Spalte und jeder 2×3-Block die Ziffern 1 bis 6 genau einmal enthält. Tippe ein Feld, dann eine Ziffer.",sudoku_left:"Noch {0} Felder",sudoku_err:"Fehler {0}",sudoku_notes:"Notizen",sudoku_erase:"Löschen",sudoku_more:"noch {0}",sudoku_done:"fertig",sudoku_tip:"Tippe ein Feld, dann eine Ziffer"},
    fr:{sudoku_t:"Mini sudoku",sudoku_tag:"Sudoku 6×6 à solution unique",sudoku_help:"Remplissez la grille pour que chaque ligne, colonne et bloc 2×3 contienne les chiffres de 1 à 6 une fois. Touchez une case, puis un chiffre.",sudoku_left:"{0} cases restantes",sudoku_err:"erreurs {0}",sudoku_notes:"Notes",sudoku_erase:"Effacer",sudoku_more:"encore {0}",sudoku_done:"fini",sudoku_tip:"Touchez une case, puis un chiffre"},
    id:{sudoku_t:"Sudoku Mini",sudoku_tag:"Sudoku 6×6 dengan satu jawaban",sudoku_help:"Isi papan agar setiap baris, kolom, dan kotak 2×3 berisi angka 1 sampai 6 masing-masing sekali. Ketuk sel, lalu angka.",sudoku_left:"Sisa {0} sel",sudoku_err:"salah {0}",sudoku_notes:"Catatan",sudoku_erase:"Hapus",sudoku_more:"sisa {0}",sudoku_done:"selesai",sudoku_tip:"Ketuk sel, lalu angka"},
    it:{sudoku_t:"Mini sudoku",sudoku_tag:"Sudoku 6×6 con una soluzione",sudoku_help:"Riempi la griglia in modo che ogni riga, colonna e blocco 2×3 contenga le cifre da 1 a 6 una volta. Tocca una casella, poi una cifra.",sudoku_left:"Mancano {0} caselle",sudoku_err:"errori {0}",sudoku_notes:"Note",sudoku_erase:"Cancella",sudoku_more:"ancora {0}",sudoku_done:"fatto",sudoku_tip:"Tocca una casella, poi una cifra"},
    nl:{sudoku_t:"Mini-sudoku",sudoku_tag:"6×6-sudoku met één oplossing",sudoku_help:"Vul het rooster zo dat elke rij, kolom en elk 2×3-blok de cijfers 1 tot 6 één keer bevat. Tik op een vakje en dan op een cijfer.",sudoku_left:"Nog {0} vakjes",sudoku_err:"fouten {0}",sudoku_notes:"Notities",sudoku_erase:"Wissen",sudoku_more:"nog {0}",sudoku_done:"klaar",sudoku_tip:"Tik op een vakje, dan op een cijfer"},
    pl:{sudoku_t:"Mini sudoku",sudoku_tag:"Sudoku 6×6 z jednym rozwiązaniem",sudoku_help:"Wypełnij planszę tak, by w każdym wierszu, kolumnie i bloku 2×3 cyfry od 1 do 6 były po razie. Dotknij pola, potem cyfry.",sudoku_left:"Zostało {0} pól",sudoku_err:"błędy {0}",sudoku_notes:"Notatki",sudoku_erase:"Wyczyść",sudoku_more:"jeszcze {0}",sudoku_done:"gotowe",sudoku_tip:"Dotknij pola, potem cyfry"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#6c5bc9" stroke="#fff" stroke-width="3"/>'+
    '<rect x="11" y="11" width="13" height="13" rx="3" fill="#fff"/><rect x="26" y="11" width="13" height="13" rx="3" fill="#4a3c99"/><rect x="41" y="11" width="13" height="13" rx="3" fill="#ffc533"/>'+
    '<rect x="11" y="26" width="13" height="13" rx="3" fill="#cfe0ff"/><rect x="26" y="26" width="13" height="13" rx="3" fill="#fff"/><rect x="41" y="26" width="13" height="13" rx="3" fill="#4a3c99"/>'+
    '<rect x="11" y="41" width="13" height="13" rx="3" fill="#4a3c99"/><rect x="26" y="41" width="13" height="13" rx="3" fill="#ffc533"/><rect x="41" y="41" width="13" height="13" rx="3" fill="#fff"/>'+
    '<text x="17.5" y="21.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#0e1016">1</text><text x="47.5" y="21.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#0e1016">6</text>'+
    '<text x="32.5" y="36.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#0e1016">3</text><text x="17.5" y="36.5" font-size="10" font-weight="800" text-anchor="middle" font-family="system-ui,sans-serif" fill="#1c46c2">5</text></svg>';

  // ───────── Генератор ─────────
  var N=6,BR=2,BC=3;
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  function box(k){var r=(k/N)|0,c=k%N;return ((r/BR)|0)*BR+((c/BC)|0)}
  function ok(g,k,v){var r=(k/N)|0,c=k%N,b=box(k);for(var i=0;i<N*N;i++){if(g[i]!==v||i===k)continue;var ri=(i/N)|0,ci=i%N;if(ri===r||ci===c||box(i)===b)return false}return true}
  // Число решений (до limit): перебор с выбором клетки с наименьшим числом кандидатов.
  function count(g,limit){var best=-1,bc=null;
    for(var k=0;k<N*N;k++){if(g[k])continue;var cs=[];for(var v=1;v<=N;v++)ok(g,k,v)&&cs.push(v);if(!cs.length)return 0;if(!bc||cs.length<bc.length){best=k;bc=cs;if(cs.length===1)break}}
    if(best<0)return 1;var n=0;for(var j=0;j<bc.length;j++){g[best]=bc[j];n+=count(g,limit-n);if(n>=limit)break}g[best]=0;return n}
  function full(r){var g=new Array(N*N).fill(0);
    (function fill(k){if(k===N*N)return true;var vs=[1,2,3,4,5,6];for(var i=5;i>0;i--){var j=Math.floor(r()*(i+1)),t=vs[i];vs[i]=vs[j];vs[j]=t}
      for(var a=0;a<6;a++)if(ok(g,k,vs[a])){g[k]=vs[a];if(fill(k+1))return true}g[k]=0;return false})(0);return g}
  // Сколько цифр оставить: с 1-го уровня (3 пустые клетки) до 11–12 на поздних.
  function clues(l){if(l===1)return 33;if(l<=3)return 26;if(l<=6)return 22;if(l<=10)return 19;if(l<=20)return 16;if(l<=40)return 14;return 12}
  function gen(l,seed){
    var r=mulberry((seed!=null?seed:l*104729+17)>>>0),sol=full(r),g=sol.slice(),target=clues(seed!=null&&!window.jcMode&&l>8?14:l);
    if(typeof isHard==="function"&&isHard(l)&&seed==null&&l>3)target=Math.max(11,target-2);
    var order=[];for(var k=0;k<N*N;k++)order.push(k);for(var i=order.length-1;i>0;i--){var j=Math.floor(r()*(i+1)),t=order[i];order[i]=order[j];order[j]=t}
    var have=N*N;for(var q=0;q<order.length&&have>target;q++){var kk=order[q],v=g[kk];g[kk]=0;if(count(g.slice(),2)!==1)g[kk]=v;else have--}
    return {sol:sol,give:g,demo:l===1&&seed==null}}

  // ───────── Игра ─────────
  function create(st,api,d){
    var W=Math.min(Math.min(innerWidth,520)-32,380),gap=Math.round(W*0.014),cs=Math.floor((W-24-gap*7-8)/6);
    var g=d.give.slice(),notes={},sel=-1,noteMode=false,mist=0,hist=[],done=false,dead=false,timers=[],startAt=Date.now(),hintsUsed=0;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    var sv=api.load();if(sv&&sv.g&&sv.g.length===36){g=sv.g;notes=sv.n||{};mist=sv.m||0}
    function save(){api.save({g:g,n:notes,m:mist})}
    st.innerHTML='<div class="jsu" style="width:'+W+'px;--cs:'+cs+'px"><div class="jsu-in"><div class="jsu-g" style="gap:'+gap+'px"></div></div><div class="jsu-pad"></div></div>';
    var root=st.firstChild,grid=root.querySelector(".jsu-g"),padEl=root.querySelector(".jsu-pad");
    for(var k=0;k<36;k++){var b=document.createElement("button");b.className="jsu-c";b.dataset.k=k;var c=k%6,r=(k/6)|0;
      b.style.gridColumn=String(c<3?c+1:c+2);b.style.gridRow=String(r+1+((r/2)|0));b.dataset.b=((r/2)|0)*2+(c<3?0:1);b.style.setProperty("--w",(r+c)*45+"ms");grid.appendChild(b)}
    for(var v=1;v<=6;v++){var p=document.createElement("button");p.className="jsu-p";p.dataset.v=v;p.setAttribute("aria-label",String(v));padEl.appendChild(p)}
    var cells=grid.children,pads=padEl.children;
    function render(){
      var sv0=sel>=0?g[sel]:0;
      for(var k=0;k<36;k++){var el=cells[k],v=g[k],given=d.give[k]>0,cls="jsu-c";
        if(given)cls+=" giv";else if(v)cls+=v===d.sol[k]?" usr":" err";
        if(k===sel)cls+=" sel";else if(sel>=0&&(((k/6)|0)===((sel/6)|0)||k%6===sel%6||box(k)===box(sel)))cls+=" rel";
        if(sv0&&v===sv0&&k!==sel)cls+=" same";
        el.className=cls;
        if(v)el.innerHTML="<b>"+v+"</b>";else{var ns=notes[k]||[];el.innerHTML=ns.length?'<span class="jsu-n">'+[1,2,3,4,5,6].map(function(x){return '<i>'+(ns.indexOf(x)>=0?x:"")+'</i>'}).join("")+"</span>":""}
        el.setAttribute("aria-label",(v||"·")+"")}
      for(var j=0;j<6;j++){var n=j+1,used=0;for(var q=0;q<36;q++)if(g[q]===n&&g[q]===d.sol[q])used++;var left=6-used;
        pads[j].className="jsu-p"+(left?"":" full")+(sv0===n?" on":"");pads[j].innerHTML="<b>"+n+"</b><small>"+(left?T("sudoku_more",left):T("sudoku_done"))+"</small>"}
      var empty=0;for(var e=0;e<36;e++)if(g[e]!==d.sol[e])empty++;
      api.status(T("sudoku_left","<b>"+empty+"</b>")+(mist?' · <span class="jsu-mi">'+T("sudoku_err",mist)+"</span>":""));
      var nb=api.button("notes");nb&&nb.classList.toggle("on",noteMode)}
    function push(){hist.push({g:g.slice(),n:JSON.parse(JSON.stringify(notes))});if(hist.length>200)hist.shift()}
    function clearNotes(k,v){var r=(k/6)|0,c=k%6,b=box(k);for(var i=0;i<36;i++){if(!notes[i])continue;if(((i/6)|0)===r||i%6===c||box(i)===b){var a=notes[i].indexOf(v);a>=0&&notes[i].splice(a,1)}}}
    function put(v){if(done||sel<0||d.give[sel])return;hideHand();api.play();
      if(noteMode&&!g[sel]){push();var ns=notes[sel]=notes[sel]||[],a=ns.indexOf(v);a>=0?ns.splice(a,1):ns.push(v);api.sfx("tap");render();save();return}
      if(g[sel]===v)return;push();g[sel]=v;delete notes[sel];
      if(v!==d.sol[sel]){mist++;api.mistake();api.sfx("err");api.buzz(30);cells[sel].classList.add("shake");window.jcEv&&jcEv("sudoku_mistake",{level:api.level,mistakes:mist})}
      else{clearNotes(sel,v);api.sfx("note",v);api.buzz(8)}
      render();save();if(v===d.sol[sel])wave(sel);check()}
    // Собран ряд, столбец или блок — по нему пробегает золотая волна.
    function wave(k0){[function(k){return ((k/6)|0)===((k0/6)|0)},function(k){return k%6===k0%6},function(k){return box(k)===box(k0)}].forEach(function(f){
      var a=[];for(var k=0;k<36;k++)if(f(k))a.push(k);if(a.some(function(k){return g[k]!==d.sol[k]}))return;
      a.forEach(function(k,i){var el=cells[k];later(function(){el.classList.add("gold");later(function(){el.classList.remove("gold")},620)},i*55)})})}
    function erase(){if(done||sel<0||d.give[sel])return;if(!g[sel]&&!notes[sel])return;push();g[sel]=0;delete notes[sel];api.sfx("tap");render();save()}
    function undo(){if(done||!hist.length)return;var h=hist.pop();g=h.g;notes=h.n;api.sfx("tap");render();save()}
    function check(){for(var k=0;k<36;k++)if(g[k]!==d.sol[k])return;done=true;root.classList.add("win");api.sfx("win");
      window.jcEv&&jcEv("sudoku_end",{level:api.level,mistakes:mist,hints:hintsUsed,seconds:Math.round((Date.now()-startAt)/1000)});
      api.arm(mist===0?3:mist<=2?2:1);later(function(){api.win(mist===0?3:mist<=2?2:1)},700)}
    // Подсказка: клетка, где осталась одна цифра (или первая пустая), сразу заполняется верно.
    function hint(){if(done)return false;var best=-1,bc=9;
      for(var k=0;k<36;k++){if(g[k]===d.sol[k])continue;var n=0;for(var v=1;v<=6;v++){var t=g.slice();t[k]=0;if(ok(t,k,v))n++}if(n<bc){bc=n;best=k}}
      if(best<0)return;hintsUsed++;sel=best;push();g[best]=d.sol[best];delete notes[best];clearNotes(best,g[best]);render();save();wave(best);
      cells[best].classList.add("hl");later(function(){cells[best]&&cells[best].classList.remove("hl")},1500);check()}
    grid.addEventListener("click",function(e){var b=e.target.closest(".jsu-c");if(!b)return;sel=+b.dataset.k;api.sfx("tap");render()});
    padEl.addEventListener("click",function(e){var b=e.target.closest(".jsu-p");if(!b)return;put(+b.dataset.v)});
    function kd(e){var n=parseInt(e.key,10);if(n>=1&&n<=6){put(n);return}
      if(e.key==="Backspace"||e.key==="Delete"){erase();return}
      var mv={ArrowLeft:-1,ArrowRight:1,ArrowUp:-6,ArrowDown:6}[e.key];if(mv){e.preventDefault();sel=sel<0?0:Math.max(0,Math.min(35,sel+mv));render()}}
    window.addEventListener("keydown",kd);
    // Обучение: рука показывает пустую клетку, потом её цифру.
    var hand=null;function hideHand(){if(hand){hand.remove();hand=null}}
    if(d.demo){var e0=-1;for(var q=0;q<36;q++)if(!g[q]){e0=q;break}
      if(e0>=0){sel=e0;hand=document.createElement("div");hand.className="jsu-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';root.appendChild(hand);
        later(function(){if(!hand)return;var t=pads[d.sol[e0]-1],rr=root.getBoundingClientRect(),tr=t.getBoundingClientRect();hand.style.left=(tr.left-rr.left+tr.width*0.4)+"px";hand.style.top=(tr.top-rr.top+tr.height*0.35)+"px"},80)}}
    api.controls([{label:IC.undo,onClick:undo},{label:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg>',id:"notes",onClick:function(){noteMode=!noteMode;api.sfx("tap");render()}},
      {label:'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 19h11M5 15l8-9 6 6-6 7H9z"/></svg>',id:"erase",onClick:erase},api.hintBtn()]);
    var nb0=api.button("notes");nb0&&nb0.setAttribute("aria-label",T("sudoku_notes"));var eb0=api.button("erase");eb0&&eb0.setAttribute("aria-label",T("sudoku_erase"));
    render();
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("sudoku"):T("sudoku_tip"),3200)},500);
    // Рука: клетка, где вариант один, и её цифра.
    function nudge(cb){if(done)return;var b=-1,bc=9;for(var k=0;k<36;k++){if(g[k])continue;var n=0;for(var v=1;v<=6;v++)if(ok(g,k,v))n++;if(n<bc){bc=n;b=k}}if(b<0)return;
      cb([cells[b],pads[d.sol[b]-1]].map(function(e){var r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}))}
    return {fitEl:root,hint:hint,nudge:nudge,canHint:function(){return !done},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand();window.removeEventListener("keydown",kd)}};
  }

  var css=document.createElement("style");css.textContent=[
".jsu{display:flex;flex-direction:column;align-items:center;gap:34px;user-select:none;-webkit-user-select:none;perspective:900px}",
".jsu-in{padding:12px 12px 14px;border-radius:22px;background:#6D54D3;box-shadow:0 14px 0 #4B34A3,0 30px 26px #2b1f6655;transform:rotateX(10deg);transform-origin:50% 100%}",
".jsu-g{display:grid;grid-template-columns:repeat(3,var(--cs)) 4px repeat(3,var(--cs));grid-template-rows:repeat(2,var(--cs)) 4px repeat(2,var(--cs)) 4px repeat(2,var(--cs))}",
".jsu-c{position:relative;width:var(--cs);height:var(--cs);border-radius:12px;border:0;padding:0;background:var(--h);box-shadow:inset 0 5px 0 var(--d);color:#fff;font:900 calc(var(--cs)*.5)/1 Manrope,system-ui,sans-serif;cursor:pointer;transition:transform .12s}",
".jsu-c b{font-weight:800}",
".jsu-c.giv,.jsu-c.usr,.jsu-c.err{transform:translateY(-5px)}",
".jsu-c[data-b='0']{--l:#FFE2EC;--h:#E3A9BF;--d:#BF8EA0}.jsu-c[data-b='1']{--l:#DCEBFF;--h:#9FBCE6;--d:#869EC1}.jsu-c[data-b='2']{--l:#DFF7E3;--h:#9CCFA6;--d:#83AE8B}.jsu-c[data-b='3']{--l:#FFEFD0;--h:#E0C080;--d:#BCA16C}.jsu-c[data-b='4']{--l:#E9DEFF;--h:#B9A3E6;--d:#9B89C1}.jsu-c[data-b='5']{--l:#D6F6F7;--h:#93CDD0;--d:#7BACAF}",
".jsu-c.giv{background:var(--l);color:#2B1F66;box-shadow:0 6px 0 var(--h)}",
".jsu-c.usr{background:var(--l);color:#1F55E0;box-shadow:0 6px 0 var(--h)}",
".jsu-c.err{background:#FFD3CE;color:#B3261E;box-shadow:0 6px 0 #D98A82;text-decoration:underline 3px}",
".jsu-c.rel{filter:brightness(1.06) saturate(1.25)}.jsu-c.rel.giv,.jsu-c.rel.usr{background:#fff}",
".jsu-c.same{background:#FFE08A!important;color:#0E1016!important;box-shadow:0 6px 0 #C9960F!important}",
".jsu-c.sel{background:#FFC533!important;color:#0E1016!important;box-shadow:inset 0 5px 0 #C9960F;outline:3px solid #fff;outline-offset:1px}",
".jsu-c.sel.giv,.jsu-c.sel.usr,.jsu-c.sel.err{box-shadow:0 6px 0 #C9960F}",
".jsu-c.gold{background:linear-gradient(90deg,#FFF3B8,#FFD24A 50%,#FFB52E)!important;color:#3B2400!important;box-shadow:0 6px 0 #D98A12!important;animation:jsuGold .6s ease-out}@keyframes jsuGold{40%{transform:translateY(-15px)}}",
".jsu-c.hl{animation:jsuHl .9s ease-out 2}@keyframes jsuHl{50%{transform:translateY(-10px)}}",
".jsu-c.shake{animation:jsuShake .35s}@keyframes jsuShake{25%,75%{transform:translate(-4px,-5px)}50%{transform:translate(4px,-5px)}}",
".jsu-n{position:absolute;inset:3px;display:grid;grid-template-columns:repeat(3,1fr);font-size:calc(var(--cs)*.2);line-height:1.3;color:#3B2A7A;font-weight:800}.jsu-n i{font-style:normal}",
".jsu-pad{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px;width:100%}",
".jsu-p{height:62px;border:0;border-radius:15px;background:#fff;color:#2B1F66;box-shadow:0 6px 0 #8E7BD6;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:Manrope,system-ui,sans-serif;cursor:pointer}",
".jsu-p b{font-size:25px;line-height:27px;font-weight:800}.jsu-p small{font-size:12px;line-height:14px;font-weight:700}",
".jsu-p.on{background:#FFC533;box-shadow:0 5px 0 #C9960F}.jsu-p.full{background:#D8D0F5;color:#5A4E94;box-shadow:0 5px 0 #A89BDB}",
".jsu-p:active{transform:translateY(3px);box-shadow:0 2px 0 #B9BED0}",
".jsu-mi{color:#B3261E;font-weight:800}",
".controls [data-id=notes].on{background:#FF7A1A!important;color:#0E1016}",
".jsu.win .jsu-c{animation:jsuWin .6s ease-out}@keyframes jsuWin{50%{transform:translateY(-12px)}}",
".jsu-hand{position:absolute;font-size:36px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;animation:jsuTap 1.1s ease-in-out infinite}",
"@keyframes jsuTap{0%,100%{transform:translateY(0) scale(1)}45%{transform:translateY(8px) scale(.88)}}",
".jsu{position:relative}",
"@media (prefers-reduced-motion:reduce){.jsu-c,.jsu-hand,.jsu.win .jsu-c{animation:none!important;transition:none}}"
  ].join("");document.head.appendChild(css);

  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.sudoku='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="suB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EDE7FF"/><stop offset="1" stop-color="#B7A4F2"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#suB)"/><text x="14" y="130" text-anchor="middle" font-size="60" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">1</text><text x="97" y="261" text-anchor="middle" font-size="86" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">2</text><text x="180" y="392" text-anchor="middle" font-size="112" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">3</text><text x="263" y="523" text-anchor="middle" font-size="60" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">4</text><text x="346" y="654" text-anchor="middle" font-size="86" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">5</text><text x="59" y="785" text-anchor="middle" font-size="112" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">6</text><text x="142" y="226" text-anchor="middle" font-size="60" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">1</text><text x="225" y="357" text-anchor="middle" font-size="86" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">2</text><text x="308" y="488" text-anchor="middle" font-size="112" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">3</text><text x="21" y="619" text-anchor="middle" font-size="60" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">4</text><text x="104" y="750" text-anchor="middle" font-size="86" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">5</text><text x="187" y="191" text-anchor="middle" font-size="112" font-weight="900" fill="#fff" opacity=".3" font-family="system-ui,sans-serif">6</text></svg>'}catch(e){}

  var Game={id:"sudoku",accent:"#6c5bc9",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.sudoku=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="sudoku"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcSudoku={gen:gen,count:count};
})();
