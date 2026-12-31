/* Joychest: «Косынка» (пасьянс Клондайк, сдача по одной карте). Отдельный файл: грузится только при входе в игру (g=solitaire).
   Подключается после общего файла игр и пользуется его функциями: GAMES_ALL, ICONS, STR, T, DAILY_L, IC, overlay, SDK.
   Каждый уровень — расклад, который точно решается: зёрна раскладов посчитаны решателем заранее
   (tools/games/solitaire/pre.js), раздача по зерну та же, что в решателе (tools/games/solitaire/solver.js).
   Касание по карте отправляет её на лучшее место; перетаскивание тоже работает. Отмена без ограничений.
   Проигрыша нет: если ходов не осталось, игра предлагает отменить ходы, начать заново или ход-джокер. */
(function(){
  if(typeof GAMES_ALL==="undefined")return;

  var TXT={
    en:{solitaire_t:"Solitaire",solitaire_tag:"Classic Klondike, every deal solvable",solitaire_help:"Build four piles by suit from Ace to King. In the columns, put cards in descending order with alternating colors. Tap a card to send it to the best place, or drag it. Tap the deck for the next card.",sol_moves:"Moves {0} · 3★ up to {1}",sol_stuck:"No moves left",sol_stuck_p:"Undo a few moves, start over, or use a joker: move any card anywhere once.",sol_joker:"Joker move",sol_joker_on:"Joker: drag any card anywhere",sol_undo:"Undo",sol_restart:"Start over",sol_auto:"Finishing…",sol_tip:"Tap a card — it goes to the best place",sol_4c:"4 colors"},
    ru:{solitaire_t:"Косынка",solitaire_tag:"Классический пасьянс, каждый расклад решается",solitaire_help:"Соберите четыре стопки по мастям от туза до короля. В столбцах карты кладутся по убыванию, чередуя красные и чёрные. Коснитесь карты — она уйдёт на лучшее место, или перетащите её. Касание по колоде открывает следующую карту.",sol_moves:"Ходов {0} · три звезды до {1}",sol_stuck:"Ходов не осталось",sol_stuck_p:"Отмените несколько ходов, начните расклад заново или возьмите джокер: один раз переложить любую карту куда угодно.",sol_joker:"Ход-джокер",sol_joker_on:"Джокер: перетащите любую карту куда угодно",sol_undo:"Отменить ход",sol_restart:"Начать заново",sol_auto:"Доигрываю…",sol_tip:"Коснись карты — она сама уйдёт на место",sol_4c:"4 цвета"},
    uz:{solitaire_t:"Kosinka",solitaire_tag:"Klassik pasyans, har bir tarqatma yechiladi",solitaire_help:"To‘rtta dastani tuzdan qirolgacha mast bo‘yicha yig‘ing. Ustunlarda kartalar kamayib boradi, qizil va qora navbatlashadi. Kartaga bosing — u eng yaxshi joyga o‘tadi, yoki suring. Koloda keyingi kartani ochadi.",sol_moves:"Yurishlar {0} · uch yulduz {1} gacha",sol_stuck:"Yurish qolmadi",sol_stuck_p:"Bir necha yurishni bekor qiling, qaytadan boshlang yoki joker oling: istalgan kartani bir marta istalgan joyga qo‘yish.",sol_joker:"Joker yurish",sol_joker_on:"Joker: istalgan kartani istalgan joyga suring",sol_undo:"Bekor qilish",sol_restart:"Qaytadan",sol_auto:"Tugatyapman…",sol_tip:"Kartaga bosing — o‘zi joyiga o‘tadi",sol_4c:"4 rang"},
    es:{solitaire_t:"Solitario",solitaire_tag:"Klondike clásico, todas las partidas tienen solución",solitaire_help:"Forma cuatro pilas por palo del As al Rey. En las columnas, coloca cartas en orden descendente alternando colores. Toca una carta para enviarla al mejor lugar o arrástrala. Toca el mazo para sacar otra.",sol_moves:"Movimientos {0} · 3★ hasta {1}",sol_stuck:"No quedan movimientos",sol_stuck_p:"Deshaz algunos movimientos, empieza de nuevo o usa un comodín: mueve una carta a cualquier sitio una vez.",sol_joker:"Comodín",sol_joker_on:"Comodín: arrastra cualquier carta a cualquier sitio",sol_undo:"Deshacer",sol_restart:"Empezar de nuevo",sol_auto:"Terminando…",sol_tip:"Toca una carta y irá al mejor lugar",sol_4c:"4 colores"},
    pt:{solitaire_t:"Paciência",solitaire_tag:"Klondike clássico, todo jogo tem solução",solitaire_help:"Monte quatro pilhas por naipe do Ás ao Rei. Nas colunas, coloque cartas em ordem decrescente alternando cores. Toque numa carta para mandá-la ao melhor lugar, ou arraste. Toque no monte para a próxima carta.",sol_moves:"Jogadas {0} · 3★ até {1}",sol_stuck:"Sem jogadas",sol_stuck_p:"Desfaça algumas jogadas, recomece ou use um coringa: mova uma carta para qualquer lugar uma vez.",sol_joker:"Coringa",sol_joker_on:"Coringa: arraste qualquer carta para qualquer lugar",sol_undo:"Desfazer",sol_restart:"Recomeçar",sol_auto:"Terminando…",sol_tip:"Toque numa carta e ela vai ao melhor lugar",sol_4c:"4 cores"},
    tr:{solitaire_t:"Klondike",solitaire_tag:"Klasik solitaire, her dağıtım çözülebilir",solitaire_help:"As'tan Papaz'a kadar takım takım dört deste kur. Sütunlarda kartları azalan sırayla, renkleri değiştirerek diz. Karta dokun, en iyi yere gitsin ya da sürükle. Sonraki kart için desteye dokun.",sol_moves:"Hamle {0} · 3★ için en fazla {1}",sol_stuck:"Hamle kalmadı",sol_stuck_p:"Birkaç hamleyi geri al, baştan başla ya da joker kullan: bir kez herhangi bir kartı istediğin yere koy.",sol_joker:"Joker hamle",sol_joker_on:"Joker: herhangi bir kartı istediğin yere sürükle",sol_undo:"Geri al",sol_restart:"Baştan",sol_auto:"Bitiriyorum…",sol_tip:"Karta dokun — kendisi yerine gider",sol_4c:"4 renk"},
    de:{solitaire_t:"Solitär",solitaire_tag:"Klassisches Klondike, jedes Spiel lösbar",solitaire_help:"Lege vier Stapel nach Farbe vom Ass bis zum König. In den Spalten absteigend und abwechselnd rot und schwarz. Tippe eine Karte an, sie geht an den besten Platz, oder ziehe sie. Tippe auf den Stapel für die nächste Karte.",sol_moves:"Züge {0} · 3★ bis {1}",sol_stuck:"Keine Züge mehr",sol_stuck_p:"Nimm ein paar Züge zurück, fang neu an oder nimm einen Joker: einmal eine Karte beliebig verschieben.",sol_joker:"Joker-Zug",sol_joker_on:"Joker: ziehe eine beliebige Karte an einen beliebigen Ort",sol_undo:"Zurück",sol_restart:"Neu beginnen",sol_auto:"Spiele zu Ende…",sol_tip:"Tippe eine Karte an — sie geht von selbst",sol_4c:"4 Farben"},
    fr:{solitaire_t:"Solitaire",solitaire_tag:"Klondike classique, chaque donne est soluble",solitaire_help:"Formez quatre piles par couleur de l’As au Roi. Dans les colonnes, posez les cartes en ordre décroissant en alternant rouge et noir. Touchez une carte pour l’envoyer au meilleur endroit, ou faites-la glisser. Touchez la pioche pour la carte suivante.",sol_moves:"Coups {0} · 3★ jusqu’à {1}",sol_stuck:"Plus de coups",sol_stuck_p:"Annulez quelques coups, recommencez ou utilisez un joker : déplacer une carte n’importe où, une fois.",sol_joker:"Coup joker",sol_joker_on:"Joker : faites glisser n’importe quelle carte n’importe où",sol_undo:"Annuler",sol_restart:"Recommencer",sol_auto:"Je termine…",sol_tip:"Touchez une carte : elle va à la bonne place",sol_4c:"4 couleurs"},
    id:{solitaire_t:"Soliter",solitaire_tag:"Klondike klasik, setiap susunan bisa diselesaikan",solitaire_help:"Susun empat tumpukan per jenis dari As sampai Raja. Di kolom, susun kartu menurun dengan warna berselang. Ketuk kartu agar pindah ke tempat terbaik, atau seret. Ketuk tumpukan untuk kartu berikutnya.",sol_moves:"Langkah {0} · 3★ hingga {1}",sol_stuck:"Tidak ada langkah",sol_stuck_p:"Batalkan beberapa langkah, mulai ulang, atau pakai joker: pindahkan satu kartu ke mana saja sekali.",sol_joker:"Langkah joker",sol_joker_on:"Joker: seret kartu apa pun ke mana saja",sol_undo:"Batal",sol_restart:"Mulai ulang",sol_auto:"Menyelesaikan…",sol_tip:"Ketuk kartu — pindah sendiri ke tempatnya",sol_4c:"4 warna"},
    it:{solitaire_t:"Solitario",solitaire_tag:"Klondike classico, ogni partita risolvibile",solitaire_help:"Forma quattro pile per seme dall’Asso al Re. Nelle colonne metti le carte in ordine decrescente alternando i colori. Tocca una carta per mandarla al posto migliore, o trascinala. Tocca il mazzo per la carta successiva.",sol_moves:"Mosse {0} · 3★ fino a {1}",sol_stuck:"Nessuna mossa",sol_stuck_p:"Annulla qualche mossa, ricomincia o usa un jolly: sposta una carta ovunque una volta.",sol_joker:"Mossa jolly",sol_joker_on:"Jolly: trascina una carta qualsiasi ovunque",sol_undo:"Annulla",sol_restart:"Ricomincia",sol_auto:"Finisco…",sol_tip:"Tocca una carta: va da sola al suo posto",sol_4c:"4 colori"},
    nl:{solitaire_t:"Patience",solitaire_tag:"Klassiek Klondike, elk spel oplosbaar",solitaire_help:"Leg vier stapels per kleur van aas tot koning. In de kolommen aflopend en afwisselend rood en zwart. Tik op een kaart om hem naar de beste plek te sturen, of sleep hem. Tik op de stapel voor de volgende kaart.",sol_moves:"Zetten {0} · 3★ tot {1}",sol_stuck:"Geen zetten meer",sol_stuck_p:"Maak een paar zetten ongedaan, begin opnieuw of gebruik een joker: één keer een kaart overal neerleggen.",sol_joker:"Jokerzet",sol_joker_on:"Joker: sleep een kaart naar elke plek",sol_undo:"Ongedaan",sol_restart:"Opnieuw",sol_auto:"Afmaken…",sol_tip:"Tik op een kaart — hij gaat vanzelf",sol_4c:"4 kleuren"},
    pl:{solitaire_t:"Pasjans",solitaire_tag:"Klasyczny Klondike, każde rozdanie do rozwiązania",solitaire_help:"Ułóż cztery stosy według kolorów od asa do króla. W kolumnach karty malejąco, na przemian czerwone i czarne. Dotknij karty, a trafi na najlepsze miejsce, albo ją przeciągnij. Dotknij talii po kolejną kartę.",sol_moves:"Ruchy {0} · 3★ do {1}",sol_stuck:"Brak ruchów",sol_stuck_p:"Cofnij kilka ruchów, zacznij od nowa albo użyj jokera: raz przełóż dowolną kartę gdziekolwiek.",sol_joker:"Ruch joker",sol_joker_on:"Joker: przeciągnij dowolną kartę gdziekolwiek",sol_undo:"Cofnij",sol_restart:"Od nowa",sol_auto:"Kończę…",sol_tip:"Dotknij karty — sama trafi na miejsce",sol_4c:"4 kolory"}
  };
  for(var L in TXT)if(STR[L])Object.assign(STR[L],TXT[L]);

  var ICON='<svg viewBox="0 0 64 64"><rect x="3" y="3" width="58" height="58" rx="16" fill="#1e8a5a" stroke="#fff" stroke-width="3"/>'+
    '<g transform="rotate(-12 24 36)"><rect x="12" y="18" width="22" height="32" rx="4" fill="#fff"/><path d="M23 28c-3 4-6 6-6 9a3 3 0 0 0 5 2l-1 4h4l-1-4a3 3 0 0 0 5-2c0-3-3-5-6-9z" fill="#0e1016"/></g>'+
    '<g transform="rotate(10 40 34)"><rect x="29" y="14" width="22" height="32" rx="4" fill="#fff"/><path d="M40 37c-6-4-8-7-8-10a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 3-2 6-8 10z" fill="#c8231a"/></g></svg>';

  // ───────── Раздача (как в tools/games/solitaire/solver.js) ─────────
  function mulberry(seed){var a=seed>>>0;return function(){a=(a+0x6d2b79f5)>>>0;var t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
  function deal(seed){var r=mulberry(seed),d=[],i;for(i=0;i<52;i++)d.push(i);for(i=51;i>0;i--){var j=Math.floor(r()*(i+1)),t=d[i];d[i]=d[j];d[j]=t}
    var cols=[[],[],[],[],[],[],[]],k=0;for(var row=0;row<7;row++)for(var c=row;c<7;c++)cols[c].push(d[k++]);
    return {cols:cols,down:[0,1,2,3,4,5,6],talon:d.slice(k)}}
  var rank=function(c){return c%13},suit=function(c){return(c/13)|0},red=function(c){var s=suit(c);return s===1||s===2};
  var fits=function(c,onto){return rank(onto)===rank(c)+1&&red(onto)!==red(c)};

  // Решаемые расклады «зерно:длина решения», по возрастанию длины (tools/games/solitaire/pre.js).
  var SOL_PRE="69:121,577:121,621:123,574:125,590:125,134:127,150:127,255:128,89:130,431:130,174:131,507:131,705:131,114:132,521:132,698:132,710:132,548:133,110:134,140:134,435:134,364:136,538:136,223:137,387:137,627:137,675:137,593:138,642:138,202:139,552:139,605:139,13:140,22:140,457:140,554:140,581:140,702:140,19:141,178:141,277:141,470:141,493:141,565:141,304:142,306:142,350:142,428:142,446:142,598:142,43:143,258:143,276:143,289:143,461:143,495:143,520:143,585:143,599:143,631:143,664:143,687:143,720:143,722:143,207:144,228:144,360:144,549:144,617:144,622:144,668:144,688:144,297:145,362:145,501:145,589:145,694:145,28:146,117:147,182:147,204:147,254:147,341:147,345:147,402:147,463:147,36:148,58:148,281:148,375:148,413:148,425:148,638:148,650:148,75:149,92:149,130:149,389:149,406:149,473:149,498:149,723:149,4:150,283:150,367:150,388:150,569:150,618:150,685:150,31:151,97:151,218:151,259:151,439:151,472:151,624:151,677:151,680:151,727:151,84:152,173:152,224:152,287:152,293:152,421:152,596:152,647:152,707:152,56:153,251:153,265:153,300:153,325:153,443:153,515:153,523:153,529:153,543:153,566:153,645:153,208:154,422:154,433:154,494:154,578:154,610:154,213:155,247:155,268:155,379:155,456:155,471:155,490:155,663:155,155:156,160:156,263:156,314:156,318:156,383:156,384:156,491:156,508:156,606:156,608:156,79:157,105:157,157:157,234:157,301:157,454:157,559:157,33:158,40:158,64:158,142:158,181:158,186:158,212:158,312:158,313:158,372:158,394:158,432:158,502:158,518:158,587:158,640:158,657:158,670:158,11:159,127:159,235:159,351:159,509:159,512:159,539:159,609:159,643:159,701:159,94:160,136:160,346:160,417:160,503:160,634:160,665:160,683:160,48:161,172:161,246:161,271:161,282:161,294:161,315:161,358:161,399:161,525:161,583:161,639:161,380:162,400:162,464:162,718:162,16:163,63:163,382:163,447:163,462:163,522:163,524:163,584:163,661:163,684:163,8:164,220:164,285:164,295:164,307:164,354:164,381:164,405:164,408:164,482:164,600:164,122:165,126:165,151:165,197:165,243:165,316:165,386:165,392:165,396:165,404:165,414:165,418:165,426:165,434:165,474:165,528:165,572:165,592:165,616:165,719:165,730:165,6:166,15:166,38:166,57:166,120:166,184:166,195:166,466:166,602:166,632:166,689:166,44:167,107:167,221:167,253:167,453:167,469:167,480:167,533:167,550:167,678:167,691:167,728:167,102:168,231:168,299:168,309:168,18:169,100:169,104:169,106:169,124:169,230:169,274:169,284:169,547:169,558:169,77:170,303:170,310:170,320:170,409:170,452:170,531:170,535:170,540:170,582:170,611:170,47:171,162:171,169:171,217:171,242:171,264:171,308:171,504:171,556:171,660:171,714:171,46:172,72:172,198:172,209:172,249:172,323:172,391:172,430:172,450:172,571:172,595:172,615:172,662:172,273:173,334:173,365:173,564:173,576:173,580:173,644:173,693:173,5:174,37:174,239:174,637:174,51:175,125:175,176:175,199:175,328:175,424:175,161:176,229:176,233:176,238:176,597:176,696:176,109:177,203:177,338:177,641:177,156:178,330:178,373:178,485:178,489:178,496:178,646:178,653:178,673:178,14:179,78:179,411:179,441:179,455:179,666:179,671:179,690:179,101:180,179:180,280:180,410:180,500:180,672:180,686:180,236:181,257:181,357:181,510:181,534:181,676:181,712:181,205:182,225:182,298:182,333:182,68:183,93:183,168:183,210:183,261:183,326:183,359:183,499:183,697:183,726:183,70:184,121:184,192:184,250:184,635:184,20:185,42:185,143:185,189:185,237:185,262:185,344:185,370:185,403:185,427:185,475:185,478:185,7:186,180:186,267:186,302:186,324:186,366:186,369:186,385:186,487:186,59:187,194:187,200:187,311:187,321:187,629:187,1:188,21:188,87:188,118:188,138:188,139:188,167:188,183:188,256:188,336:188,519:188,630:188,73:189,129:189,291:189,448:189,603:189,655:189,35:190,81:190,171:190,191:190,266:190,505:190,98:191,215:191,353:191,562:191,568:191,62:192,82:192,149:192,154:192,437:192,32:193,71:193,76:193,83:193,66:194,123:194,594:194,692:194,30:195,368:195,244:196,560:196,2:197,241:197,296:197,542:197,49:198,61:198,669:198,54:199,275:199,423:199,699:200,141:202,460:203,349:205,506:205,711:205,232:206,648:206,563:207,620:208,270:209,438:209,513:211,80:213,342:213,260:214,708:216,465:220,322:222,429:223,219:238".split(",");

  // ───────── Уровни ─────────
  // 1 — обучение: в домах уже до десятки, в столбцах по валету, даме и королю — 12 касаний до победы.
  function tutorial(){var cols=[[],[],[],[],[],[],[]],K=12,Q=11,J=10;
    cols[0]=[0*13+K,1*13+Q,3*13+J];cols[2]=[1*13+K,3*13+Q,2*13+J];cols[4]=[3*13+K,2*13+Q,0*13+J];cols[6]=[2*13+K,0*13+Q,1*13+J];
    return {cols:cols,down:[0,0,0,0,0,0,0],talon:[],found:[9,9,9,9],opt:12,demo:true}}
  function gen(l,seed){
    if(l===1&&seed==null)return tutorial();
    var n=SOL_PRE.length,idx;
    if(seed!=null)idx=(seed>>>0)%(l<=8?Math.floor(n/3):n);                                   // задача дня и режимы: один расклад на всех по зерну
    else{idx=l-2;if(idx>=n)idx=(idx*7)%n;if(typeof isHard==="function"&&isHard(l))idx=Math.min(n-1,idx+Math.floor(n/3))}
    var p=SOL_PRE[idx].split(":"),d=deal(+p[0]);d.found=[-1,-1,-1,-1];d.opt=+p[1];d.seed=+p[0];return d}

  // ───────── Решение для подсказки ─────────
  // Тот же перебор, что в tools/games/solitaire/solver.js, но от текущего поля и с путём. Работает в фоновом потоке,
  // чтобы игра не замирала; закрытые карты решателю видны — он ведёт к победе, а не к ходу «лишь бы можно».
  function solPlan(q,limit){
    var cols=q.cols.map(function(c){return c.slice()}),down=q.down.slice(),found=q.found.slice(),talon=q.talon.slice(),p=q.p,nodes=0,seen={},path=[];
    var rank=function(c){return c%13},suit=function(c){return(c/13)|0},red=function(c){var s=suit(c);return s===1||s===2};
    var fits=function(c,o){return rank(o)===rank(c)+1&&red(o)!==red(c)};
    function sig(){return found.join(",")+"|"+cols.map(function(c){return c.join(".")}).join("/")}
    function key(){return found.join(",")+"|"+p+"|"+talon.join(".")+"|"+cols.map(function(c,i){return down[i]+":"+c.join(".")}).sort().join("/")}
    function safe(c){var r=rank(c),s=suit(c);if(found[s]!==r-1)return false;if(r<=1)return true;var o=red(c)?[0,3]:[1,2];return found[o[0]]>=r-1&&found[o[1]]>=r-1}
    function cost(j){return j>=p-1?j-(p-1):(talon.length-(p-1))+j+1}
    function dfs(depth){
      if(++nodes>limit||depth>400)return -1;
      var un=[],n0=path.length,mv=true;
      while(mv){mv=false;
        for(var i=0;i<7;i++){var c=cols[i];if(c.length&&c.length>down[i]&&safe(c[c.length-1])){path.push([sig(),"tf",i]);var cd=c.pop();found[suit(cd)]++;un.push(["t",i,cd]);if(c.length&&down[i]>=c.length){down[i]--;un.push(["u",i])}mv=true}}
        if(p>0&&safe(talon[p-1])){var cw=talon[p-1];path.push([sig(),"w",cw,-1]);talon.splice(p-1,1);p--;found[suit(cw)]++;un.push(["w",p,cw]);mv=true}}
      function back(){for(var k=un.length-1;k>=0;k--){var u=un[k];if(u[0]==="t"){found[suit(u[2])]--;cols[u[1]].push(u[2])}else if(u[0]==="u")down[u[1]]++;else{found[suit(u[2])]--;talon.splice(u[1],0,u[2]);p=u[1]+1}}path.length=n0}
      if(found[0]===12&&found[1]===12&&found[2]===12&&found[3]===12)return 1;
      var k0=key();if(seen[k0]){back();return 0}seen[k0]=1;
      var ms=[];
      for(var i1=0;i1<7;i1++){var c1=cols[i1];if(!c1.length||c1.length<=down[i1])continue;
        for(var a=down[i1];a<c1.length;a++){var card=c1[a],rev=a===down[i1]&&down[i1]>0,emp=a===0,spl=a>down[i1]&&found[suit(c1[a-1])]===rank(c1[a-1])-1;
          if(!(a===down[i1]||spl))continue;
          for(var j=0;j<7;j++){if(j===i1)continue;var t=cols[j];if(t.length?fits(card,t[t.length-1]):(rank(card)===12&&a>0)){ms.push({pr:rev?0:spl?1:emp?2:4,f:0,i:i1,a:a,j:j,cost:0});if(!t.length)break}}}
        var top=c1[c1.length-1];if(found[suit(top)]===rank(top)-1)ms.push({pr:c1.length-1===down[i1]&&down[i1]>0?0:3,f:1,i:i1,cost:0})}
      for(var x=0;x<talon.length;x++){var ct=talon[x],cs=cost(x);if(found[suit(ct)]===rank(ct)-1)ms.push({pr:2,f:2,x:x,j:-1,cost:cs});
        for(var j2=0;j2<7;j2++){var t2=cols[j2];if(t2.length?fits(ct,t2[t2.length-1]):rank(ct)===12){ms.push({pr:3,f:2,x:x,j:j2,cost:cs});if(!t2.length)break}}}
      ms.sort(function(m,n){return m.pr-n.pr||m.cost-n.cost});
      for(var q1=0;q1<ms.length;q1++){var m=ms[q1],r,n1=path.length;
        if(m.f===0){path.push([sig(),"tt",m.i,m.a,m.j]);var src=cols[m.i],run=src.splice(m.a),rv=src.length&&down[m.i]>=src.length;if(rv)down[m.i]--;cols[m.j].push.apply(cols[m.j],run);
          r=dfs(depth+1);if(r)return r;cols[m.j].length-=run.length;if(rv)down[m.i]++;src.push.apply(src,run)}
        else if(m.f===1){path.push([sig(),"tf",m.i]);var s2=cols[m.i],c2=s2.pop(),rv2=s2.length&&down[m.i]>=s2.length;if(rv2)down[m.i]--;found[suit(c2)]++;
          r=dfs(depth+1);if(r)return r;found[suit(c2)]--;if(rv2)down[m.i]++;s2.push(c2)}
        else{var c3=talon[m.x],op=p;path.push([sig(),"w",c3,m.j]);talon.splice(m.x,1);p=m.x;if(m.j<0)found[suit(c3)]++;else cols[m.j].push(c3);
          r=dfs(depth+1);if(r)return r;if(m.j<0)found[suit(c3)]--;else cols[m.j].pop();talon.splice(m.x,0,c3);p=op}
        path.length=n1}
      back();return 0}
    return dfs(0)===1?path:null}
  var solW=null,solCb={},solId=0;
  function solAsk(q,cb){
    if(solW===null)try{solW=new Worker(URL.createObjectURL(new Blob([String(solPlan)+"\nonmessage=function(e){var p=null;try{p=solPlan(e.data.q,300000)}catch(x){}postMessage({id:e.data.id,p:p})}"],{type:"text/javascript"})));
      solW.onmessage=function(e){var c=solCb[e.data.id];delete solCb[e.data.id];c&&c(e.data.p)};
      solW.onerror=function(){solW=false;var cs=solCb;solCb={};for(var k in cs)cs[k](null)}}catch(x){solW=false}
    if(!solW){var p=null;try{p=solPlan(q,30000)}catch(x){}return cb(p)}
    solCb[++solId]=cb;solW.postMessage({id:solId,q:q})}

  // ───────── Игра ─────────
  var GLY=["\u2660\uFE0E","\u2665\uFE0E","\u2666\uFE0E","\u2663\uFE0E"],RK=["A","2","3","4","5","6","7","8","9","10","J","Q","K"];
  function create(st,api,d){
    var four=false;try{four=!!store.get("sol_4c",false)}catch(x){}
    var calm=false;try{calm=matchMedia("(prefers-reduced-motion:reduce)").matches||/[?&]rm=1(&|$)/.test(location.search)}catch(x){}
    var W=Math.min(Math.min(innerWidth,560)-12,420),BR=7,pad=6,gap=Math.max(4,Math.round(W*0.012)),cw=Math.floor((W-BR*2-pad*2-gap*6)/7),ch=Math.round(cw*1.4);
    var TH=Math.max(ch*4.2,Math.min(innerHeight*0.5,ch*6.6));  // высота поля столбцов
    var s,hist=[],done=false,dead=false,timers=[],joker=false,undos=0,passes=0,startAt=Date.now(),auto=false,stuckShown=false;
    function later(f,ms){var t=setTimeout(function(){if(!dead)f()},ms);timers.push(t);return t}
    function fresh(){var x={cols:d.cols.map(function(c){return c.slice()}),down:d.down.slice(),found:d.found.map(function(f,i){var a=[];for(var r=0;r<=f;r++)a.push(i*13+r);return a}),
      stock:d.talon.slice().reverse(),waste:[],moves:0};return x}
    var sv=api.load();s=sv&&sv.cols&&sv.cols.length===7?sv:fresh();
    if(sv&&sv.h)hist=sv.h;delete s.h;
    function snap(){return JSON.parse(JSON.stringify({cols:s.cols,down:s.down,found:s.found,stock:s.stock,waste:s.waste,moves:s.moves}))}
    function save(){var o=snap();o.h=hist.slice(-60);api.save(o)}

    st.innerHTML='<div class="jsol" style="width:'+W+'px;--cw:'+cw+'px;--ch:'+ch+'px"><div class="jsol-in">'+
      '<div class="jsol-top" style="padding:'+pad+'px '+pad+'px 0;gap:'+gap+'px"><div class="jsol-f" style="gap:'+gap+'px"></div><div class="jsol-sp"></div><div class="jsol-w"></div><button class="jsol-stock" aria-label="Deck"></button></div>'+
      '<div class="jsol-cols" style="padding:'+Math.round(ch*0.22)+'px '+pad+'px '+pad+'px;gap:'+gap+'px;height:'+Math.round(TH)+'px"></div></div></div>';
    var root=st.firstChild,fEl=root.querySelector(".jsol-f"),wEl=root.querySelector(".jsol-w"),stEl=root.querySelector(".jsol-stock"),colsEl=root.querySelector(".jsol-cols");
    root.classList.toggle("four",four);
    for(var f=0;f<4;f++){var fe=document.createElement("div");fe.className="jsol-slot";fe.dataset.f=f;fe.innerHTML='<span class="g s'+f+'">'+GLY[f]+'</span>';fEl.appendChild(fe)}
    for(var c=0;c<7;c++){var ce=document.createElement("div");ce.className="jsol-col";ce.dataset.col=c;colsEl.appendChild(ce)}
    var colEls=colsEl.children,fEls=fEl.children;

    function cardHtml(card,up,extra){
      if(!up)return '<div class="jsc down'+(extra||"")+'"></div>';
      var su=suit(card);return '<div class="jsc up s'+su+(extra||"")+'" data-c="'+card+'"><b>'+RK[rank(card)]+'</b><i>'+GLY[su]+'</i><em>'+GLY[su]+'</em></div>'}
    // Сдвиг карт в столбце: закрытые теснее, открытые шире; длинный столбец сжимается, чтобы влезть в поле.
    function offsets(ci){var c=s.cols[ci],dn=s.down[ci],dd=ch*0.2,du=ch*0.36,avail=TH-ch*1.25,need=dn*dd+Math.max(0,c.length-dn-1)*du,k=need>avail&&need>0?avail/need:1,y=0,out=[];
      for(var i=0;i<c.length;i++){out.push(y);y+=(i<dn?dd:du)*k}return out}
    function render(){
      for(var ci=0;ci<7;ci++){var c=s.cols[ci],off=offsets(ci),h="";
        for(var i=0;i<c.length;i++)h+=cardHtml(c[i],i>=s.down[ci],'" style="top:'+off[i].toFixed(1)+'px" data-col="'+ci+'" data-i="'+i);
        colEls[ci].innerHTML=h||'<div class="jsc empty"></div>'}
      for(var fi=0;fi<4;fi++){var pile=s.found[fi],top=pile[pile.length-1];fEls[fi].innerHTML='<span class="g s'+fi+'">'+GLY[fi]+'</span>'+(pile.length?cardHtml(top,true,'" data-f="'+fi):"")}
      var wt=s.waste[s.waste.length-1];wEl.innerHTML=s.waste.length?cardHtml(wt,true,'" data-w="1'):"";
      stEl.innerHTML=s.stock.length?'<span class="n">'+s.stock.length+'</span>':!s.waste.length?'':'<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';
      stEl.classList.toggle("empty",!s.stock.length);
      status()}
    function status(){api.status(T("sol_moves","<b>"+s.moves+"</b>",Math.ceil(d.opt*1.3))+(joker?' · <span class="jsol-jk">'+T("sol_joker")+"</span>":""))}

    // ───────── Ходы ─────────
    function push(){hist.push(snap());if(hist.length>400)hist.shift()}
    function flip(ci){if(s.cols[ci].length&&s.down[ci]>=s.cols[ci].length)s.down[ci]=s.cols[ci].length-1}
    function canFound(card){var p=s.found[suit(card)];return (p.length?rank(p[p.length-1]):-1)===rank(card)-1}
    function canCol(card,ci){var c=s.cols[ci];return c.length?(c.length>s.down[ci]&&fits(card,c[c.length-1])):rank(card)===12}
    // src: {t:"col",ci,i} | {t:"w"} | {t:"f",fi}
    function cardsOf(src){if(src.t==="col")return s.cols[src.ci].slice(src.i);if(src.t==="w")return s.waste.slice(-1);return s.found[src.fi].slice(-1)}
    function take(src){if(src.t==="col"){var r=s.cols[src.ci].splice(src.i);flip(src.ci);return r}if(src.t==="w")return [s.waste.pop()];return [s.found[src.fi].pop()]}
    function moveTo(src,dst,forced){
      var cards=cardsOf(src);if(!cards.length)return false;
      if(dst.t==="f"){if(cards.length!==1||(!forced&&!canFound(cards[0])))return false;if(suit(cards[0])!==dst.fi&&!forced)return false}
      else if(!forced&&!canCol(cards[0],dst.ci))return false;
      if(src.t==="col"&&dst.t==="col"&&src.ci===dst.ci)return false;
      push();var moved=take(src);
      if(dst.t==="f")s.found[suit(moved[0])].push(moved[0]);else s.cols[dst.ci].push.apply(s.cols[dst.ci],moved);
      s.moves++;stuckShown=false;
      api.sfx(dst.t==="f"?"note":"tap",dst.t==="f"?Math.min(6,s.found[suit(moved[0])].length/2|0):0);api.buzz(8);
      after();return true}
    function draw(){if(done||auto)return;hideHand();api.play();
      if(!s.stock.length&&!s.waste.length)return;
      push();if(s.stock.length)s.waste.push(s.stock.pop());else{s.stock=s.waste.reverse();s.waste=[];passes++}
      s.moves++;api.sfx("tap");after()}
    // Лучшее место для карты по касанию: дом, затем столбец с картами, затем пустой столбец для короля.
    function bestDst(src){var cards=cardsOf(src);if(!cards.length)return null;var c0=cards[0];
      if(cards.length===1&&canFound(c0)&&!(src.t==="f"))return {t:"f",fi:suit(c0)};
      var empty=null;for(var ci=0;ci<7;ci++){if(src.t==="col"&&src.ci===ci)continue;var col=s.cols[ci];
        if(col.length&&canCol(c0,ci))return {t:"col",ci:ci};
        if(!col.length&&empty===null&&rank(c0)===12&&!(src.t==="col"&&src.i===0))empty=ci}
      return empty!==null?{t:"col",ci:empty}:null}
    function after(){render();save();
      if(s.found[0].length+s.found[1].length+s.found[2].length+s.found[3].length===52)return win();
      if(!s.stock.length&&!s.waste.length&&s.down.every(function(v,i){return v===0||s.cols[i].length===0})&&!auto)return autoFinish();
      later(checkStuck,250)}
    function win(){done=true;root.classList.add("win");api.sfx("win");end("win");
      var st3=s.moves<=Math.ceil(d.opt*1.3)?3:s.moves<=Math.ceil(d.opt*1.7)?2:1;
      api.arm(st3);if(!calm)cascade();later(function(){api.win(st3)},calm?200:2300)}
    // Победный каскад: карты из домов прыгают по столу и оставляют след. Холст поверх экрана, живёт две секунды.
    function cascade(){
      var cv=document.createElement("canvas"),q=Math.min(2,window.devicePixelRatio||1),vw=innerWidth,vh=innerHeight,x=cv.getContext("2d");cv.width=vw*q;cv.height=vh*q;cv.className="jsol-cas";document.body.appendChild(cv);x.scale(q,q);
      var k=root.getBoundingClientRect().width/root.offsetWidth||1,w=cw*k,h=ch*k,A=[],t0=performance.now(),lastT=t0;
      var imgs=[0,1,2,3].map(function(su){return [12,11,10,9,8,7].map(function(rk){var c=document.createElement("canvas"),z=c.getContext("2d");c.width=Math.ceil((w+4)*q);c.height=Math.ceil((h+4)*q);z.scale(q,q);z.fillStyle="#A9B0C4";z.beginPath();rrc(z,1,1,w+2,h+2,w*.14);z.fill();z.fillStyle="#fff";z.beginPath();rrc(z,2,2,w,h,w*.13);z.fill();
        z.fillStyle=four?["#1D2433","#C8231A","#1C46C2","#0B6B38"][su]:su===1||su===2?"#C8231A":"#1D2433";z.font="900 "+w*.38+"px system-ui,sans-serif";z.textBaseline="top";z.fillText(RK[rk],w*.1,h*.05);z.font=w*.62+"px system-ui,sans-serif";z.textAlign="center";z.fillText(GLY[su],w/2+2,h*.42);return c})});
      function rrc(z,X,Y,W1,H1,r){z.moveTo(X+r,Y);z.arcTo(X+W1,Y,X+W1,Y+H1,r);z.arcTo(X+W1,Y+H1,X,Y+H1,r);z.arcTo(X,Y+H1,X,Y,r);z.arcTo(X,Y,X+W1,Y,r)}
      for(var n=0;n<16;n++){var r=fEls[n%4].getBoundingClientRect();A.push({x:r.left,y:r.top,vx:(n%2?1:-1)*(110+((n*67)%190)),vy:-60-((n*41)%160),im:imgs[n%4][(n/4)|0],at:n*105})}
      (function fr(){if(dead||!cv.isConnected){cv.remove();return}var t=performance.now(),dt=Math.min(.034,(t-lastT)/1000);lastT=t;
        for(var i=0;i<2;i++)A.forEach(function(a){if(t-t0<a.at)return;a.vy+=1500*dt/2;a.x+=a.vx*dt/2;a.y+=a.vy*dt/2;if(a.y>vh-h-8){a.y=vh-h-8;a.vy*=-.74}x.drawImage(a.im,a.x,a.y,w+4,h+4)});
        if(t-t0<2250)requestAnimationFrame(fr);else{cv.style.opacity=0;later(function(){cv.remove()},300)}})()}
    function end(kind){window.jcEv&&jcEv("solitaire_end",{level:api.level,result:kind,moves:s.moves,opt:d.opt,undos:undos,passes:passes,auto:auto,seconds:Math.round((Date.now()-startAt)/1000)})}
    // Все карты открыты, колода пуста — игра доигрывает сама.
    function autoFinish(){auto=true;api.toast(T("sol_auto"),1600);
      function step(){if(dead||done)return;var best=null;
        for(var ci=0;ci<7;ci++){var col=s.cols[ci];if(!col.length)continue;var c0=col[col.length-1];if(canFound(c0)&&(!best||rank(c0)<rank(best.c)))best={c:c0,ci:ci}}
        if(!best){auto=false;return}
        push();s.found[suit(best.c)].push(s.cols[best.ci].pop());s.moves++;api.sfx("note",Math.min(6,rank(best.c)/2|0));render();save();
        if(s.found.every(function(p){return p.length===13}))return win();
        later(step,calm?20:90)}
      later(step,300)}
    // Ходов не осталось: ни одна карта столбцов и ни одна карта колоды никуда не идёт.
    function anyMove(){
      for(var ci=0;ci<7;ci++){var col=s.cols[ci];for(var i=s.down[ci];i<col.length;i++){var src={t:"col",ci:ci,i:i},dst=bestDst(src);
        if(dst&&(dst.t==="f"||i===s.down[ci]&&(i>0||s.cols[dst.ci].length)||i>s.down[ci]&&canFound(col[i-1])))return true}}
      var talon=s.waste.concat(s.stock.slice().reverse());
      for(var k=0;k<talon.length;k++){var cd=talon[k];if(canFound(cd))return true;for(var cj=0;cj<7;cj++)if(canCol(cd,cj))return true}
      return false}
    function checkStuck(){if(done||auto||stuckShown||joker||anyMove())return;stuckShown=true;
      window.jcEv&&jcEv("solitaire_stuck",{level:api.level,moves:s.moves,undos:undos,passes:passes});
      if(typeof overlay!=="function"){api.toast(T("sol_stuck"),2500);return}
      overlay('<div class="big">🃏</div><h2>'+T("sol_stuck")+"</h2><p>"+T("sol_stuck_p")+"</p>",[
        {label:IC.undo+" "+T("sol_undo"),cls:"go",onClick:function(){undo();undo();undo()}},
        {label:IC.film+" "+T("sol_joker"),cls:"ad",keep:true,onClick:function(btn,box){btn.disabled=true;
          var ok=function(){box&&box.remove&&box.remove();joker=true;status();api.toast(T("sol_joker_on"),3000)};
          if(typeof SDK!=="undefined"&&SDK.rewarded)SDK.rewarded("joker").then(function(r){if(r)ok();else{btn.disabled=false;api.toast(T("ad_none"))}});else ok()}},
        {label:IC.restart+" "+T("sol_restart"),onClick:function(){api.restart()}}])}
    function undo(){if(done||auto||!hist.length)return;var h=hist.pop();s.cols=h.cols;s.down=h.down;s.found=h.found;s.stock=h.stock;s.waste=h.waste;s.moves=h.moves;undos++;api.sfx("tap");render();save()}

    // ───────── Касание и перетаскивание ─────────
    var drag=null;
    function srcOf(el){if(!el)return null;var c=el.closest(".jsc.up");if(!c)return null;
      if(c.dataset.col!=null)return {t:"col",ci:+c.dataset.col,i:+c.dataset.i,el:c};
      if(c.dataset.w)return {t:"w",el:c};if(c.dataset.f!=null)return {t:"f",fi:+c.dataset.f,el:c};return null}
    function dstAt(x,y){var el=document.elementFromPoint(x,y);if(!el)return null;var col=el.closest("[data-col]"),fs=el.closest("[data-f]");
      if(fs)return {t:"f",fi:+fs.dataset.f};if(col)return {t:"col",ci:+col.dataset.col};return null}
    function pd(e){if(done||auto)return;var src=srcOf(e.target);if(!src)return;e.preventDefault();api.play();hideHand();
      drag={src:src,x:e.clientX,y:e.clientY,moved:false,ghost:null,els:[]}}
    function pm(e){if(!drag)return;var dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      if(!drag.moved&&Math.abs(dx)+Math.abs(dy)<8)return;
      if(!drag.moved){drag.moved=true;var src=drag.src,els=[];
        if(src.t==="col"){var all=colEls[src.ci].querySelectorAll(".jsc");for(var i=src.i;i<all.length;i++)els.push(all[i])}else els.push(src.el);
        var r0=els[0].getBoundingClientRect(),g=document.createElement("div");g.className="jsol-ghost"+(four?" four":"");g.style.cssText="left:"+r0.left+"px;top:"+r0.top+"px;--cw:"+r0.width+"px;--ch:"+r0.height+"px";
        els.forEach(function(el,k){var cl=el.cloneNode(true);cl.style.top=(k?(el.getBoundingClientRect().top-r0.top):0)+"px";cl.style.width=r0.width+"px";cl.style.height=r0.height+"px";g.appendChild(cl);el.style.visibility="hidden"});
        document.body.appendChild(g);drag.ghost=g;drag.els=els;drag.left=r0.left;drag.top=r0.top}
      drag.ghost.style.transform="translate("+dx+"px,"+dy+"px)"}
    function pu(e){if(!drag)return;var dr=drag;drag=null;
      if(!dr.moved){var dst=joker?null:bestDst(dr.src);if(dst)moveTo(dr.src,dst);else{dr.src.el.classList.remove("no");void dr.src.el.offsetWidth;dr.src.el.classList.add("no");api.sfx("err");api.buzz(20)}return}
      dr.ghost.remove();dr.els.forEach(function(el){el.style.visibility=""});
      var dst=dstAt(e.clientX,e.clientY);
      if(dst){var ok=moveTo(dr.src,dst,joker&&dst.t==="col");if(ok&&joker){joker=false;status()}if(ok)return}
      render()}
    function pc(){if(drag&&drag.ghost){drag.ghost.remove();drag.els.forEach(function(el){el.style.visibility=""})}drag=null}
    root.addEventListener("pointerdown",pd);window.addEventListener("pointermove",pm);window.addEventListener("pointerup",pu);window.addEventListener("pointercancel",pc);
    stEl.addEventListener("click",draw);

    // Подсказка ведёт по найденному решению; решение помним по виду столбцов и домов, пока игрок с него не сошёл.
    var plan={};
    function sigNow(){return s.found.map(function(p){return p.length-1}).join(",")+"|"+s.cols.map(function(c){return c.join(".")}).join("/")}
    function solve(cb){var k=sigNow();if(plan[k])return cb(plan[k]);
      solAsk({cols:s.cols,down:s.down,found:s.found.map(function(p){return p.length-1}),talon:s.waste.concat(s.stock.slice().reverse()),p:s.waste.length},function(path){
        if(dead||done)return;if(path){plan={};path.forEach(function(x){plan[x[0]]=x.slice(1)})}cb(plan[sigNow()]||null)})}
    function glow(mark){mark.forEach(function(el){el.classList.add("hl")});later(function(){mark.forEach(function(el){el.classList.remove("hl")})},1800)}
    function colEnd(ci){return colEls[ci].lastChild||colEls[ci]}
    function hint(){if(done||auto)return false;solve(function(m){if(done||auto)return;
      if(!m)return simple();
      if(m[0]==="tt")return glow([colEls[m[1]].children[m[2]],colEnd(m[3])]);
      if(m[0]==="tf"){var c=s.cols[m[1]];return glow([colEnd(m[1]),fEls[suit(c[c.length-1])]])}
      if(s.waste[s.waste.length-1]!==m[1])return glow([stEl]);
      glow([wEl.firstChild,m[2]<0?fEls[suit(m[1])]:colEnd(m[2])])})}
    later(function(){done||auto||d.demo||solve(function(){})},700);
    // Запасная подсказка: решение не нашлось — показываем допустимый ход или колоду.
    function simple(){var best=null,score=-1;
      for(var ci=0;ci<7;ci++){var col=s.cols[ci];for(var i=s.down[ci];i<col.length;i++){var src={t:"col",ci:ci,i:i},dst=bestDst(src);if(!dst)continue;
        var sc=dst.t==="f"?(i===s.down[ci]&&s.down[ci]>0?6:4):i===s.down[ci]&&s.down[ci]>0?5:i===s.down[ci]&&i>0&&s.cols[dst.ci].length?2:i>s.down[ci]&&canFound(col[i-1])?3:-1;
        if(sc>score){score=sc;best={src:src,dst:dst}}}}
      if(s.waste.length){var wsrc={t:"w"},wd=bestDst(wsrc);if(wd&&3>score){score=3;best={src:wsrc,dst:wd}}}
      var mark=[];
      if(best){var se=best.src.t==="col"?colEls[best.src.ci].children[best.src.i]:wEl.firstChild;se&&mark.push(se);
        var de=best.dst.t==="f"?fEls[best.dst.fi]:colEls[best.dst.ci].lastChild||colEls[best.dst.ci];de&&mark.push(de)}
      else mark.push(stEl);
      glow(mark)}

    // Обучение: рука касается первой карты, которую можно отправить в дом.
    var hand=null,handT=0;
    function hideHand(){if(hand){clearInterval(handT);hand.remove();hand=null}}
    if(d.demo&&s.moves===0){hand=document.createElement("div");hand.className="jsol-hand";hand.innerHTML='<svg viewBox="0 0 40 48" width="1em" height="1.2em" aria-hidden="true"><path d="M14 4a4 4 0 0 1 8 0v16l2-1a4 4 0 0 1 4 1l1 1a4 4 0 0 1 5 2v10c0 8-6 13-13 13h-2c-5 0-8-3-10-7l-6-10a3.5 3.5 0 0 1 6-3l5 6V4Z" fill="#fff" stroke="#262A6B" stroke-width="2.6" stroke-linejoin="round"/></svg>';root.appendChild(hand)}
    function placeHand(){if(!hand)return;var tgt=colEls[0].lastChild;if(!tgt)return;var rr=root.getBoundingClientRect(),tr=tgt.getBoundingClientRect();hand.style.left=(tr.left-rr.left+tr.width*0.45)+"px";hand.style.top=(tr.top-rr.top+tr.height*0.4)+"px"}

    function toggleFour(){four=!four;try{store.set("sol_4c",four)}catch(x){}root.classList.toggle("four",four);api.sfx("tap")}
    api.controls([{label:IC.undo,id:"undo",onClick:undo},api.hintBtn(),{label:'<span class="jsol-4"><i>'+GLY[0]+'</i><i>'+GLY[1]+'</i><i>'+GLY[2]+'</i><i>'+GLY[3]+'</i></span>',id:"four",onClick:toggleFour},{label:IC.restart,onClick:api.restart}]);
    var fb=api.button("four");fb&&fb.setAttribute("aria-label",T("sol_4c"));
    render();later(placeHand,60);
    api.guided&&!d.demo&&later(function(){api.toast(window.jcTip?jcTip("solitaire"):T("sol_tip"),3200)},500);
    return {fitEl:root,hint:hint,canHint:function(){return !done&&!auto},destroy:function(){dead=true;timers.forEach(clearTimeout);hideHand();pc();
      root.removeEventListener("pointerdown",pd);window.removeEventListener("pointermove",pm);window.removeEventListener("pointerup",pu);window.removeEventListener("pointercancel",pc)}};
  }

  var css=document.createElement("style");css.textContent=[
".jsol{perspective:900px;touch-action:none;user-select:none;-webkit-user-select:none}",
".jsol-in{transform:rotateX(9deg);transform-origin:50% 100%;border-radius:22px;background:radial-gradient(ellipse at 50% 42%,#2FA36B,#1C8152 55%,#0C5A3A);border:7px solid #8A5427;box-shadow:0 12px 0 #4A2810,0 30px 26px #2a140566,0 0 0 2px #B77A41,inset 0 5px 12px #06381f}",
".jsol-top{display:flex;align-items:flex-start}.jsol-f{display:flex}.jsol-sp{flex:1}",
".jsol-slot,.jsol-w,.jsol-stock,.jsc{width:var(--cw);height:var(--ch);border-radius:calc(var(--cw)*.13);box-sizing:border-box}",
".jsol-slot{position:relative;background:#146B44;box-shadow:inset 0 4px 0 #0E5535;display:flex;align-items:center;justify-content:center}",
".jsol-slot .g{font-size:calc(var(--cw)*.5);color:#9FE0BD;opacity:.7}.jsol-slot .jsc{position:absolute;left:0;top:0}",
".jsol-w{position:relative}.jsol-w .jsc{position:absolute;left:0;top:0}",
".jsol-stock{position:relative;border:2px solid #fff;background:#2457E6;box-shadow:0 2px 0 #DDE1EC,0 4px 0 #fff,0 6px 0 #DDE1EC,0 9px 0 #146B44;display:flex;align-items:flex-end;justify-content:center;padding:0 0 6px;overflow:hidden}",
".jsol-stock::before{content:'';position:absolute;left:0;right:0;top:0;height:24%;background:#FF7A1A}",
".jsol-stock .n{position:relative;color:#fff;font-weight:800;font-size:calc(var(--cw)*.32)}",
".jsol-stock.empty{background:#146B44;border:2px dashed #9FE0BD;box-shadow:none;align-items:center;padding:0}.jsol-stock.empty::before{display:none}",
".jsol-cols{display:grid;grid-template-columns:repeat(7,var(--cw));box-sizing:border-box}.jsol-col{position:relative}",
".jsc{position:absolute;left:0;background:linear-gradient(160deg,#fff 60%,#EEF1F8);color:#1D2433;box-shadow:0 -1px 0 #A9B0C4,0 2px 0 #B9BED0,0 4px 5px #06281a4d;overflow:hidden;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}",
".jsc.down{background:repeating-linear-gradient(45deg,#2E64F0 0 5px,#2457E6 5px 10px);border:2px solid #fff;box-shadow:0 1px 0 #0E5535}.jsc.down::before{content:'';position:absolute;left:0;right:0;top:0;height:calc(var(--ch)*.1);background:#FF7A1A}",
".jsc.empty{position:relative;background:transparent;box-shadow:inset 0 0 0 2px #ffffff26}",
".jsc b{position:absolute;left:calc(var(--cw)*.09);top:0;font-size:calc(var(--cw)*.36);line-height:1.25;font-weight:900;letter-spacing:-.04em}",
".jsc i{position:absolute;right:calc(var(--cw)*.08);top:calc(var(--cw)*.04);font-style:normal;font-size:calc(var(--cw)*.3);line-height:1.25}",
".jsc em{position:absolute;left:0;right:0;bottom:calc(var(--ch)*.06);text-align:center;font-style:normal;font-size:calc(var(--cw)*.6);line-height:1}",
".jsc.s1,.jsc.s2{color:#C8231A}.four .jsc.s2{color:#1C46C2}.four .jsc.s3{color:#0B6B38}",
".jsol-slot .g.s1,.jsol-slot .g.s2{color:#FFB3AD}",
".jsc.hl,.jsol-slot.hl,.jsol-stock.hl,.jsol-col.hl{box-shadow:0 0 0 3px #FFC533,0 6px 0 #146B44!important;z-index:5}",
".jsc.no{animation:jsolNo .3s}@keyframes jsolNo{25%,75%{transform:translateX(-4px)}50%{transform:translateX(4px)}}",
".jsol-ghost{position:fixed;z-index:50;pointer-events:none;width:var(--cw);filter:drop-shadow(0 12px 10px #0e101659)}.jsol-ghost .jsc{position:absolute;left:0;border-radius:calc(var(--cw)*.13)}",
".jsol-ghost.four .jsc.s2{color:#1C46C2}.jsol-ghost.four .jsc.s3{color:#0B6B38}",
".jsol-jk{color:#b45309;font-weight:800}.jsol-4{display:inline-grid;grid-template-columns:1fr 1fr;font-size:14px;line-height:15px;font-style:normal}.jsol-4 i{font-style:normal}.jsol-4 i:nth-child(1){color:#0E1016}.jsol-4 i:nth-child(2){color:#C8231A}.jsol-4 i:nth-child(3){color:#1C46C2}.jsol-4 i:nth-child(4){color:#0B6B38}",
".jsol-cas{position:fixed;left:0;top:0;width:100%;height:100%;z-index:40;pointer-events:none;transition:opacity .28s}",
".jsol.win .jsol-slot .jsc{animation:jsolWin .6s cubic-bezier(.34,1.56,.64,1)}@keyframes jsolWin{50%{transform:translateY(-14px) rotate(-6deg)}}",
".jsol-hand{position:absolute;font-size:38px;line-height:1;filter:drop-shadow(0 3px 4px #0005);pointer-events:none;z-index:6;animation:jsolTap 1.1s ease-in-out infinite}",
"@keyframes jsolTap{0%,100%{transform:translateY(0) scale(1)}45%{transform:translateY(8px) scale(.88)}}",
"@media (prefers-reduced-motion:reduce){.jsc.no,.jsol.win .jsol-slot .jsc,.jsol-hand{animation:none!important}}"
  ].join("");document.head.appendChild(css);

  // Фон: тёплая комната, картина и часы на стене, внизу пол и тёмная полоса под кнопками — как на макете.
  // Фон во весь экран — по холсту «Joychest: новый вид игр».
  try{if(typeof BG!=="undefined")BG.solitaire='<svg viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><defs><linearGradient id="soB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9A066"/><stop offset="1" stop-color="#9A5F2B"/></linearGradient></defs><rect x="0" y="0" width="390" height="844" fill="url(#soB)"/><path d="M-10 331q100 -3 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.2484890249047782" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 535q100 -12 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.1616342780232596" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 176q100 -9 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.8161287653576241" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 44q100 -14 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.363035837470627" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 86q100 -4 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.0612021279987496" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 738q100 3 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.3565211647941395" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 213q100 -4 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.8739922548678778" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 104q100 10 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="3.3834465320913134" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 393q100 -0 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.2061231877347973" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 86q100 -4 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.6354165401212322" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 700q100 -9 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.0554297305085956" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 803q100 1 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.3518460933578176" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 458q100 -13 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.2674626582519357" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 826q100 10 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.6708722861787244" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 220q100 -4 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.4009008828824072" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 652q100 1 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.869731739211625" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 278q100 -8 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.9476269922566276" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 831q100 10 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.9345886034856017" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 691q100 7 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.5441747760758036" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 437q100 -4 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.069552361779277" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 24q100 -6 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.6220184718426158" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 584q100 13 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.0733464266401365" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 791q100 14 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="3.2920015151711994" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 308q100 -8 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="1.544429984153747" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 166q100 -8 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.4977593538507636" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><path d="M-10 760q100 10 200 0t210 0" fill="none" stroke="#7A4720" stroke-width="2.1507362230276916" stroke-linecap="round" stroke-linejoin="round" opacity=".16"/><rect x="0" y="211" width="390" height="3" fill="#7A4720" opacity=".4"/><rect x="0" y="214" width="390" height="2" fill="#F4CF96" opacity=".35"/><rect x="0" y="422" width="390" height="3" fill="#7A4720" opacity=".4"/><rect x="0" y="425" width="390" height="2" fill="#F4CF96" opacity=".35"/><rect x="0" y="633" width="390" height="3" fill="#7A4720" opacity=".4"/><rect x="0" y="636" width="390" height="2" fill="#F4CF96" opacity=".35"/></svg>'}catch(e){}

  var Game={id:"solitaire",accent:"#1e8a5a",icon:ICON,gen:gen,create:create};
  GAMES_ALL.indexOf(Game)<0&&GAMES_ALL.push(Game);ICONS[Game.id]=ICON;
  if(typeof GAMES!=="undefined"&&GAMES!==GAMES_ALL&&GAMES.indexOf(Game)<0)GAMES.push(Game);
  DAILY_L.solitaire=12;
  var prevGen=window.jcGen;window.jcGen=function(id,l,seed){return id==="solitaire"?gen(l,seed):prevGen?prevGen(id,l,seed):null};
  window.__jcSol={gen:gen,deal:deal,PRE:SOL_PRE};
})();
