import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './media'

/**
 * Season 2 and *A Clash of Kings*: the stories of the characters the second
 * stage files (#1462), each at the first episode and the first site chapter
 * by whose end the reader knows all of it, on season 1's rules
 * (`season-1.chronicle.ts`). A returning character's stage-2 stories go in
 * the module that first filed them, so this one holds only the stage's new
 * cast.
 *
 * The Essos and Qarth cast (#1478) comes first. The show and the books part
 * almost everywhere in Qarth: the show has Kovarro and Malakho, a warlock it
 * never names on screen, Xaro's coup and his death in his vault; the books
 * have Pyat Pree, Quaithe, the Pureborn and the port where Strong Belwas and
 * Arstan Whitebeard find Daenerys. So every story is one medium's. A story
 * the books alone tell sits at the episode that adapts its chapter, or at
 * the record's own show gate when that is later: the dragons' are at
 * episodes 40 and 41. A show story sits at the chapter its episode adapts,
 * or at the record's or a linked record's book gate when that is later:
 * every story that links Xaro is at chapter 114 or after.
 *
 * The Stannis, Renly and stormlands cast (#1485) follows, on the same rules.
 * Selyse, Shireen and Mace reach the show only after episode 20, so their
 * stories are the books’, at their show gates; Cortnay is the books’ alone.
 * Matthos opens in the books at chapter 132, so his show stories sit there.
 *
 * The King’s Landing and Blackwater cast (#1484) follows. Daisy is the
 * show’s alone; Jacelyn Bywater, Hallyne, Lollys Stokeworth, Osmund
 * Kettleblack, Alayaya and Garlan Tyrell are the books’, each opening at its
 * record’s own pair, and a story told from a later chapter tells what came
 * before it there.
 */
export const season2Chronicles = {
  'kovarro': [
    onScreen(
      [11, 86],
      { it: 'Un cavaliere di sangue', en: 'A bloodrider' },
      {
        it: 'Kovarro ha giurato fedeltà a [[daenerys-targaryen|Daenerys]] quando lei ha fatto schiudere tre draghi nella pira di Drogo, ed è uno dei tre cavalieri rimasti con lei. Nel Deserto Rosso, con la sua gente alla fame, Daenerys manda lui, [[rakharo|Rakharo]] e [[aggo|Aggo]] a esplorare in tre direzioni con gli ultimi cavalli, Kovarro verso est.',
        en: 'Kovarro swore his loyalty to [[daenerys-targaryen|Daenerys]] when she hatched three dragons in Drogo’s pyre, and he is one of the three riders who stay with her. In the Red Waste, with her people starving, she sends him, [[rakharo|Rakharo]] and [[aggo|Aggo]] to scout in three directions on the last horses, Kovarro to the east.',
      },
    ),
    onScreen(
      [14, 101],
      { it: 'L’invito di Qarth', en: 'Qarth’s invitation' },
      {
        it: 'Dei tre cavalieri di sangue torna solo Kovarro. Ha trovato Qarth, tre giorni più a est, sul mare, e i Tredici che la governano gli hanno dato un cavallo nuovo: hanno saputo dei draghi e invitano [[daenerys-targaryen|Daenerys]] in città. Kovarro guida il khalasar fino alle porte.',
        en: 'Of the three bloodriders only Kovarro comes back. He has found Qarth, three days to the east on the sea, and the Thirteen who rule it have given him a new horse: they have heard of the dragons and invite [[daenerys-targaryen|Daenerys]] to the city. He leads the khalasar to its gates.',
      },
    ),
    onScreen(
      [20, 137],
      { it: 'Di guardia alla khaleesi', en: 'Guarding the khaleesi' },
      {
        it: 'Dopo il furto dei draghi Kovarro fa da scorta a [[daenerys-targaryen|Daenerys]] davanti ai Tredici e la porta fuori quando i doppi dello stregone li uccidono. La accompagna con [[jorah-mormont|ser Jorah]] alla Casa degli Eterni e resta di guardia quando lei sparisce all’interno. Al ritorno di Daenerys è con lei quando trova [[xaro-xhoan-daxos|Xaro]] con [[doreah|Doreah]], e aiuta a prendere l’oro dalla casa di Xaro per pagare una nave.',
        en: 'After the dragons are stolen, Kovarro guards [[daenerys-targaryen|Daenerys]] before the Thirteen and leads her out when the warlock’s doubles kill them. He goes with her and [[jorah-mormont|Ser Jorah]] to the House of the Undying and stands guard when she vanishes inside. Once she is back, he is with her when she finds [[xaro-xhoan-daxos|Xaro]] with [[doreah|Doreah]], and he helps strip Xaro’s house of its gold to pay for a ship.',
      },
    ),
  ],
  'malakho': [
    onScreen(
      [15, 114],
      { it: 'Il pavone d’oro', en: 'The golden peacock' },
      {
        it: 'Malakho è un vecchio guerriero rimasto con [[daenerys-targaryen|Daenerys]]. Alla festa di [[xaro-xhoan-daxos|Xaro]] lui e [[kovarro|Kovarro]] adocchiano un pavone d’oro tempestato di gioielli. Malakho dice che è troppo pesante da portare via, e Kovarro gli dà dell’idiota: basterebbe staccare i gioielli e fare a pezzi l’oro. Daenerys dice loro di non derubare l’uomo che li ha salvati dal Deserto Rosso.',
        en: 'Malakho is an old warrior who stays with [[daenerys-targaryen|Daenerys]]. At [[xaro-xhoan-daxos|Xaro]]’s feast he and [[kovarro|Kovarro]] eye a jeweled golden peacock. Malakho says it is too heavy to carry, and Kovarro calls him an idiot: they could pry out the jewels and chop up the gold. Daenerys tells them not to steal from the man who saved them from the Red Waste.',
      },
    ),
    onScreen(
      [20, 137],
      { it: 'La camera vuota', en: 'The empty vault' },
      {
        it: 'Tornata dalla Casa degli Eterni, [[daenerys-targaryen|Daenerys]] trova [[xaro-xhoan-daxos|Xaro]] a letto con [[doreah|Doreah]]. Quando la camera del tesoro di Xaro si rivela vuota, Malakho ce lo spinge dentro, e Daenerys fa chiudere dentro Xaro e Doreah. La gente di Daenerys spoglia la casa di tutto ciò che ha valore.',
        en: 'Back from the House of the Undying, [[daenerys-targaryen|Daenerys]] finds [[xaro-xhoan-daxos|Xaro]] in bed with [[doreah|Doreah]]. When Xaro’s vault turns out to be empty, Malakho forces him inside, and Daenerys has Xaro and Doreah locked in. Her people strip the house of its valuables.',
      },
    ),
  ],
  'xaro-xhoan-daxos': [
    onScreen(
      [15, 114],
      { it: 'La proposta', en: 'The proposal' },
      {
        it: 'Xaro Xhoan Daxos, uno dei Tredici, ha garantito per [[daenerys-targaryen|Daenerys]] con il Sumai e l’ha accolta nella sua dimora. Dà una festa per lei nei suoi giardini, poi le mostra la sua camera del tesoro, che si apre solo con la chiave che porta al collo, e le offre di dividere la sua ricchezza se lei lo sposerà. Le dice che re Robert è morto e che i Sette Regni sono in guerra.',
        en: 'Xaro Xhoan Daxos, one of the Thirteen, has vouched for [[daenerys-targaryen|Daenerys]] with the Sumai and made her a guest in his mansion. He holds a feast for her in his gardens, then shows her his vault, which opens only with the key he wears at his neck, and offers to share his fortune if she marries him. He tells her that King Robert is dead and the Seven Kingdoms are at war.',
      },
    ),
    inBooks(
      [16, 114],
      { it: 'Il principe mercante', en: 'The merchant prince' },
      {
        it: 'Xaro Xhoan Daxos, principe mercante dei Tredici, è uno dei tre qarthiani venuti a vedere i draghi di [[daenerys-targaryen|Daenerys]]. Ha cavalcato al fianco di lei entrando a Qarth, le ha offerto qualunque cosa vedesse, le ha dato un’ala del suo palazzo e l’ha messa in guardia dagli stregoni. Ora che l’antica nobiltà di Qarth le nega aiuto, le dice di non avere navi da guerra da darle e le chiede di nuovo di sposarlo, ma Daenerys rifiuta ancora. Xaro le sconsiglia di andare dagli stregoni, e di fidarsi di [[quaithe|Quaithe]].',
        en: 'Xaro Xhoan Daxos, a merchant prince of the Thirteen, is one of the three Qartheen who came to see [[daenerys-targaryen|Daenerys]]’s dragons. He rode beside her into Qarth, offered her anything she saw, gave her a wing of his palace and warned her that warlocks are not to be trusted. Now, with the Pureborn refusing her, he tells her he has no warships to give and asks her again to marry him, and again she refuses. He warns her against the warlocks, and against trusting [[quaithe|Quaithe]].',
      },
    ),
    onScreen(
      [17, 114],
      { it: 'Un’alleanza segreta', en: 'A secret alliance' },
      {
        it: 'Xaro si dice affranto per non aver mantenuto la promessa di proteggere [[daenerys-targaryen|Daenerys]], e riunisce i Tredici nella sua dimora per ascoltarla. Lì uno stregone confessa di aver rubato i draghi e proclama Xaro re di Qarth, e i doppi dello stregone uccidono gli altri membri dei Tredici. Xaro si era alleato in segreto con lo stregone per diventare re.',
        en: 'Xaro claims to be distressed at breaking his promise to protect [[daenerys-targaryen|Daenerys]], and gathers the Thirteen in his house to hear her. There a warlock admits to stealing her dragons and proclaims Xaro King of Qarth, and the warlock’s doubles kill the rest of the Thirteen. Xaro had made a secret alliance with the warlock to become king.',
      },
    ),
    onScreen(
      [20, 137],
      { it: 'La chiave al collo', en: 'The key around his neck' },
      {
        it: 'Tornata dalla Casa degli Eterni, [[daenerys-targaryen|Daenerys]] trova Xaro a letto con [[doreah|Doreah]]. Xaro le promette delle navi, ma la sua camera del tesoro, aperta con la chiave che lui porta al collo, è vuota. [[malakho|Malakho]] spinge Xaro nella camera vuota, Daenerys fa chiudere dentro Xaro e Doreah e li lascia lì a morire, e la gente di Daenerys spoglia la casa di tutto ciò che ha valore.',
        en: 'Back from the House of the Undying, [[daenerys-targaryen|Daenerys]] finds Xaro in bed with [[doreah|Doreah]]. He promises her ships, but his vault, opened with the key from his neck, is empty. [[malakho|Malakho]] forces Xaro into the empty vault, Daenerys has him and Doreah locked inside and leaves them to die, and her people strip his house of its valuables.',
      },
    ),
    inBooks(
      [20, 137],
      { it: 'Dieci navi per un drago', en: 'Ten ships for a dragon' },
      {
        it: 'Dopo la Casa degli Eterni, Xaro avverte [[daenerys-targaryen|Daenerys]] che gli stregoni stanno raccogliendo il loro potere contro di lei, e che due delle grandi gilde mercantili della città la vogliono cacciata o morta. Lei rifiuta ancora una volta di sposarlo. Quando Daenerys gli chiede una nave come ultimo dono, Xaro le offre dieci navi in cambio di uno dei draghi, e lei risponde che un drago varrebbe un terzo di tutte le navi del mondo.',
        en: 'After the House of the Undying, Xaro warns [[daenerys-targaryen|Daenerys]] that the warlocks are gathering their power against her, and that two of the city’s great merchant guilds want her expelled or dead. She refuses once more to marry him. When she asks him for a ship as a last gift, he offers ten ships for one of her dragons, and she answers that a dragon would cost a third of all the ships in the world.',
      },
    ),
  ],
  'pyat-pree': [
    inBooks(
      [14, 114],
      { it: 'Lo stregone', en: 'The warlock' },
      {
        it: 'Pyat Pree, stregone di Qarth, è venuto con Xaro Xhoan Daxos e Quaithe a vedere i draghi di [[daenerys-targaryen|Daenerys]]. Mentre lei entrava a Qarth le ha detto che la città era sua e l’ha invitata alla Casa degli Eterni a bere saggezza e verità. Ora che a Qarth non le resta altro aiuto, [[jorah-mormont|ser Jorah]] le consiglia di rivolgersi a Pyat Pree.',
        en: 'Pyat Pree, a warlock of Qarth, came with Xaro Xhoan Daxos and Quaithe to see [[daenerys-targaryen|Daenerys]]’s dragons. As she rode into Qarth he told her the city was hers, and invited her to the House of the Undying to drink wisdom and truth. Now, with no help left for her in Qarth, [[jorah-mormont|Ser Jorah]] urges her to go to Pyat Pree.',
      },
    ),
    inBooks(
      [20, 122],
      { it: 'La porta a destra', en: 'The door on the right' },
      {
        it: 'Pyat Pree accoglie [[daenerys-targaryen|Daenerys]] alla Casa degli Eterni e le dice che deve entrare da sola o non entrare affatto. Le raccomanda di prendere sempre la porta a destra, di prendere solo le scale che salgono e di non entrare in nessuna stanza. Quando lei fugge dalla casa in fiamme, Pyat Pree la aggredisce con un pugnale. La frusta di [[jhogo|Jhogo]] gli fa volare via la lama, e [[rakharo|Rakharo]] lo butta a terra.',
        en: 'Pyat Pree meets [[daenerys-targaryen|Daenerys]] at the House of the Undying and tells her she must enter alone or not at all. He warns her always to take the door on her right, to take only stairs that lead up, and to enter no room. When she flees the burning house, he attacks her with a dagger. [[jhogo|Jhogo]]’s whip knocks the knife aside, and [[rakharo|Rakharo]] strikes him to the ground.',
      },
    ),
  ],
  'quaithe': [
    inBooks(
      [15, 86],
      { it: 'La donna mascherata', en: 'The masked woman' },
      {
        it: 'Il khalasar di [[daenerys-targaryen|Daenerys]] riposa nella città morta quando [[jhogo|Jhogo]], l’ultimo esploratore a tornare, porta da lei tre qarthiani. Una di loro è Quaithe dell’Ombra, una donna mascherata che dice il proprio nome. I tre sono venuti da Qarth in cerca di draghi.',
        en: 'Daenerys’s people are resting in the dead city when [[jhogo|Jhogo]], the last scout to come back, brings three Qartheen to [[daenerys-targaryen|Daenerys]]. One of them is Quaithe of the Shadow, a masked woman who gives her own name. The three have come from Qarth seeking dragons.',
      },
    ),
    inBooks(
      [15, 114],
      { it: 'La scala di fuoco', en: 'The ladder of fire' },
      {
        it: 'Entrata a Qarth, [[daenerys-targaryen|Daenerys]] si sente avvertire da Quaithe di guardarsi da tutti, perché tutti bramano i suoi draghi. Al mercato Quaithe le dice che la scala di fuoco di un mago non è un trucco: il potere del mago è cresciuto grazie ai draghi. Le dice di lasciare presto Qarth, o non le sarà mai più permesso di andarsene, e che ad Asshai troverà la verità. [[xaro-xhoan-daxos|Xaro Xhoan Daxos]] mette in guardia Daenerys dal fidarsi di Quaithe.',
        en: 'Once in Qarth, [[daenerys-targaryen|Daenerys]] hears Quaithe warn her to beware of everyone, for all of them covet her dragons. In the bazaar Quaithe tells her that a firemage’s ladder of fire is no trick: his power has grown because of the dragons. She tells her to leave Qarth soon or never be allowed to leave, and that she will find truth in Asshai. [[xaro-xhoan-daxos|Xaro Xhoan Daxos]] warns Daenerys not to trust Quaithe.',
      },
    ),
  ],
  'drogon': [
    inBooks(
      [40, 86],
      { it: 'Il nome di Drogo', en: 'Named for Drogo' },
      {
        it: 'Nel deserto rosso il drago nero e scarlatto non mangia la carne cruda finché [[daenerys-targaryen|Daenerys]] non la abbrustolisce; da quel momento lui e i suoi fratelli divorano ogni giorno più volte il proprio peso e crescono forti. [[aggo|Aggo]] dice che è Balerion rinato, ma Daenerys lo chiama Drogon, dal nome del marito [[drogo|Drogo]], uno di quelli che gli dèi le hanno portato via.',
        en: 'In the red waste the black-and-scarlet dragon will not eat raw meat until [[daenerys-targaryen|Daenerys]] sears it; from then on he and his brothers eat several times their own weight every day, and thrive. [[aggo|Aggo]] calls him Balerion reborn, but Daenerys names him Drogon, after her husband [[drogo|Drogo]], one of those the gods have taken from her.',
      },
    ),
    inBooks(
      [40, 122],
      { it: 'Il cuore degli Eterni', en: 'The heart of the Undying' },
      {
        it: 'Drogon entra con [[daenerys-targaryen|Daenerys]] nella Casa degli Eterni, soffiando contro quella rovina. Quando gli Eterni cercano di divorarla, Drogon fa a pezzi il loro cuore, e Daenerys fugge dalla casa in fiamme. Fuori distrae [[pyat-pree|Pyat Pree]] quando lo stregone la aggredisce con un pugnale.',
        en: 'Drogon goes with [[daenerys-targaryen|Daenerys]] into the House of the Undying, hissing at the ruin. When the Undying try to consume her, he tears their heart to pieces, and she flees the burning house. Outside he distracts [[pyat-pree|Pyat Pree]] when the warlock attacks her with a dagger.',
      },
    ),
    // The Essos cast of the third stage (#1659): the books', at his show gate.
    inBooks(
      [40, 152],
      { it: 'Il cacciatore', en: 'The hunter' },
      {
        it: 'Durante la navigazione da Qarth Drogon e i suoi fratelli volano sul mare intorno alle navi di [[daenerys-targaryen|Daenerys]]. Rhaegal e Viserion spesso giocano tra loro, ma Drogon preferisce cacciare. [[jorah-mormont|Ser Jorah]] e [[arstan-whitebeard|Arstan Barbabianca]] parlano con Daenerys di come si comportano i draghi e di quanto vivono. Nella sua cabina Daenerys mostra a Jorah che cosa ha insegnato ai draghi: alla parola “dracarys”, fuoco di drago in alto valyriano, sputano fiamme.',
        en: 'On the voyage from Qarth Drogon and his brothers fly over the sea around [[daenerys-targaryen|Daenerys]]’s ships. Rhaegal and Viserion often play together, but Drogon would rather hunt. [[jorah-mormont|Ser Jorah]] and [[arstan-whitebeard|Arstan Whitebeard]] talk with Daenerys about how dragons behave and how long they live. In her cabin she shows Jorah what she has taught her dragons: at the word “dracarys”, High Valyrian for dragonfire, they breathe fire.',
      },
    ),
    inBooks(
      [40, 171],
      { it: 'Dracarys sulla piazza', en: 'Dracarys on the plaza' },
      {
        it: '[[daenerys-targaryen|Daenerys]] offre Drogon agli schiavisti di Astapor, insieme alle sue tre navi, in cambio di tutti gli Immacolati della città. Sulla piazza consegna la sua catena a [[kraznys-mo-nakloz|Kraznys mo Nakloz]], ma Drogon non gli obbedisce. Un drago non è uno schiavo, dice Daenerys. Al suo grido, “Drogon! Dracarys!”, Drogon lancia una vampata in faccia a Kraznys, e la gente di Daenerys si getta sugli schiavisti. Gli Immacolati, ormai suoi, non fanno nulla per salvare i vecchi padroni.',
        en: '[[daenerys-targaryen|Daenerys]] offers Drogon to the slavers of Astapor, with her three ships, for every Unsullied in the city. On the plaza she hands his chain to [[kraznys-mo-nakloz|Kraznys mo Nakloz]], but Drogon will not obey him. A dragon is no slave, Daenerys says. At her cry of “Drogon! Dracarys!” he sends a jet of flame into Kraznys’s face, and her people fall on the slavers. The Unsullied, hers now, do nothing to save their old masters.',
      },
    ),
    inBooks(
      [40, 186],
      {
        it: 'Più difficile che uccidere uno schiavista',
        en: 'Harder than killing a slaver',
      },
      {
        it: 'Fuori Yunkai, [[grazdan-mo-eraz|Grazdan mo Eraz]] minaccia [[daenerys-targaryen|Daenerys]]: se Yunkai vincerà, lei sarà venduta come schiava di piacere. A una parola di Daenerys, “dracarys”, Drogon dà fuoco al tokar di Grazdan. Grazdan protesta che gli era stato promesso un salvacondotto, e avverte che Yunkai riempirà il cielo di frecce se i draghi si avvicineranno alla città: uccidere un drago non è così difficile. Più difficile che uccidere uno schiavista, risponde Daenerys.',
        en: 'Outside Yunkai, [[grazdan-mo-eraz|Grazdan mo Eraz]] threatens [[daenerys-targaryen|Daenerys]]: if Yunkai wins, she will be sold as a bedslave. At her word, “dracarys”, Drogon sets Grazdan’s tokar alight. Grazdan protests that he was promised safe conduct, and warns that Yunkai will fill the air with arrows if the dragons come near the city: killing a dragon is not so hard. Harder than killing a slaver, Daenerys answers.',
      },
    ),
    onScreen(
      [40, 283],
      { it: 'Il drago nero', en: 'The black dragon' },
      {
        it: 'Drogon e i suoi due fratelli sono cresciuti fino a diventare grandi come piccoli cavalli. Quando litigano per un agnello morto in riva al mare, Drogon soffia contro [[daenerys-targaryen|Daenerys]], che cerca di calmarlo. Dopo la presa di Meereen Drogon brucia il gregge di un capraio e si porta via una capra, e Daenerys paga al capraio tre volte il valore degli animali. Poi un altro capraio le porta le ossa bruciate della figlia di tre anni, uccisa da Drogon. Drogon è stato visto l’ultima volta sopra le Scogliere Nere e non si trova più, e Daenerys incatena i suoi due fratelli nelle catacombe sotto la città.',
        en: 'Drogon and his two brothers have grown to the size of small horses. When they fight over a dead lamb by the sea, Drogon snaps at [[daenerys-targaryen|Daenerys]] as she tries to calm him. After she takes Meereen, Drogon burns a goatherd’s flock and carries off a goat, and Daenerys pays the goatherd three times the worth of his animals. Then another goatherd brings her the charred bones of his three-year-old daughter, killed by Drogon. Drogon was last seen over the Black Cliffs and cannot be found, and Daenerys chains his two brothers in the catacombs beneath the city.',
      },
    ),
    // Meereen (#1871). The show's alone: A Feast for Crows has no Meereen
    // chapter, and the books tell this Meereen in A Dance with Dragons, past
    // the stage (#852). Each story is ordered by a Meereen chapter its
    // episode page lists, or by the pair of the step it tells.
    onScreen(
      [42, 215],
      { it: 'Sopra il balcone', en: 'Above the balcony' },
      {
        it: 'Dopo una rivolta a Meereen, [[daenerys-targaryen|Daenerys]] congeda il suo consiglio ed esce sul balcone. Drogon, che non si vedeva da settimane ed è ormai grande come una piccola casa, si è posato proprio sopra di lei. Daenerys tende una mano, e Drogon la annusa. Non la attacca, ma vola via di nuovo, lasciando sola sua madre.',
        en: 'After a riot in Meereen, [[daenerys-targaryen|Daenerys]] dismisses her council and goes out onto her balcony. Drogon, unseen for weeks and now the size of a small house, has landed just above her. Daenerys holds out her hand, and Drogon sniffs it. He does not attack her, but he flies away again, leaving his mother alone.',
      },
    ),
    onScreen(
      [49, 324, 'the-great-pit'],
      { it: 'Dalle fiamme', en: 'Out of the flames' },
      {
        it: 'Nella grande fossa di Meereen i Figli dell’Arpia hanno accerchiato [[daenerys-targaryen|Daenerys]] e i suoi compagni quando Drogon scende da una vampata di fuoco. Brucia, morde e schiaccia gli assalitori più vicini, e molti fuggono atterriti. Gli altri gli scagliano contro lance che gli si conficcano nella pelle. Daenerys gli estrae una lancia, e Drogon ruggisce e si volta contro di lei, ma si ferma e si calma. Daenerys gli sale in groppa, gli ordina di volare, e Drogon la porta fuori dall’arena e lontano da Meereen.',
        en: 'In the great pit of Meereen, the Sons of the Harpy have [[daenerys-targaryen|Daenerys]] and her companions surrounded when Drogon comes down out of a burst of flame. He burns, bites and crushes the nearest attackers, and many flee in terror. The rest throw spears that lodge in his hide. Daenerys pulls out a spear, and Drogon roars and turns on her, but stops short and calms. Daenerys climbs onto his back and bids him fly, and Drogon carries her out of the arena and away from Meereen.',
      },
    ),
    onScreen(
      [50, 343, 'a-sea-of-grass'],
      { it: 'La collina', en: 'The hill' },
      {
        it: 'Drogon ha portato [[daenerys-targaryen|Daenerys]] su una collina del Mare Dothraki, lontano da Meereen. Ancora ferito dalle lance dell’arena, Drogon non vuole riportarla indietro, e quando Daenerys cerca di salirgli in groppa la scrolla via. Drogon non trova nemmeno da mangiare per nessuno dei due, così Daenerys si allontana da sola in cerca di cibo, e presto un khalasar dothraki la circonda.',
        en: 'Drogon has carried [[daenerys-targaryen|Daenerys]] to a hill in the Dothraki Sea, far from Meereen. Still recovering from the wounds he took in the arena, Drogon will not fly her back, and when Daenerys tries to climb onto his back he shakes her off. Nor does Drogon find any food for either of them, so Daenerys wanders off alone to look for some, and a Dothraki khalasar soon surrounds her.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [56, 343, 'all-of-them-bloodriders'],
      { it: 'Sopra il khalasar', en: 'Over the khalasar' },
      {
        it: '[[daenerys-targaryen|Daenerys]] ferma il suo nuovo khalasar nel Mare Dothraki e prosegue da sola. Mentre [[daario-naharis|Daario]] sta per andarla a cercare, l’ombra di Drogon passa sopra i dothraki. Drogon gira lentamente in cerchio sopra il khalasar e atterra, con Daenerys in groppa. Da lassù Daenerys chiede ai dothraki di attraversare con lei il Mare Stretto, e li nomina tutti suoi cavalieri di sangue.',
        en: '[[daenerys-targaryen|Daenerys]] halts her new khalasar in the Dothraki Sea and rides on alone. As [[daario-naharis|Daario]] is about to go after her, Drogon’s shadow passes over the Dothraki. Drogon slowly circles the khalasar and lands, with Daenerys on his back. From there she asks the Dothraki to cross the Narrow Sea with her, and makes every one of them her bloodrider.',
      },
    ),
    onScreen(
      [58, 342, 'back-in-meereen'],
      { it: 'Sul tetto', en: 'On the rooftop' },
      {
        it: 'La flotta degli schiavisti bombarda Meereen con i suoi trabucchi, e [[tyrion-lannister|Tyrion]] affida a [[grey-worm|Verme Grigio]] il comando della difesa. Poi Tyrion, Verme Grigio e [[missandei|Missandei]] sentono un rumore sul tetto della Grande Piramide. Usciti sul balcone trovano Drogon, e con lui [[daenerys-targaryen|Daenerys]], di nuovo in città.',
        en: 'The slavers’ fleet bombards Meereen with its trebuchets, and [[tyrion-lannister|Tyrion]] gives [[grey-worm|Grey Worm]] command of the defence. Then Tyrion, Grey Worm and [[missandei|Missandei]] hear movement on the roof of the Great Pyramid. Out on the balcony they find Drogon, and [[daenerys-targaryen|Daenerys]] with him, back in the city.',
      },
    ),
    onScreen(
      [59, 344, 'terms-of-surrender'],
      { it: 'Sopra la baia', en: 'Over the bay' },
      {
        it: 'Quando tre padroni chiedono gli Immacolati, [[missandei|Missandei]] e la morte dei draghi come prezzo della pace, Drogon arriva in volo da [[daenerys-targaryen|Daenerys]]. Lei lo cavalca sopra la baia, [[rhaegal|Rhaegal]] e [[viserion|Viserion]] si liberano da sotto la Grande Piramide per raggiungerli, e i tre draghi danno fuoco ad alcune navi della flotta degli schiavisti.',
        en: 'When three masters demand the Unsullied, [[missandei|Missandei]] and the death of the dragons as the price of peace, Drogon flies in to meet [[daenerys-targaryen|Daenerys]]. She rides him out over the bay, [[rhaegal|Rhaegal]] and [[viserion|Viserion]] break free from beneath the Great Pyramid to join them, and the three dragons set ships of the slavers’ fleet on fire.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Sopra la flotta', en: 'Over the fleet' },
      {
        it: 'Drogon, [[rhaegal|Rhaegal]] e [[viserion|Viserion]] sorvolano la flotta di [[daenerys-targaryen|Daenerys]] che salpa per Westeros, con a bordo i dothraki, gli uomini di ferro, i dorniani, gli uomini dell’Altopiano e gli Immacolati. Daenerys è sul ponte della sua nave ammiraglia con [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] e [[varys|Varys]].',
        en: 'Drogon, [[rhaegal|Rhaegal]] and [[viserion|Viserion]] fly over the fleet of [[daenerys-targaryen|Daenerys]] as it sails for Westeros, carrying the Dothraki, the ironborn, Dornishmen, men of the Reach and the Unsullied. Daenerys stands on the deck of her flagship with [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] and [[varys|Varys]].',
      },
    ),
    inBooks(
      [58, 324],
      { it: 'Nella fossa', en: 'Into the pit' },
      {
        it: 'Attirato dal sangue e dalle urla, Drogon scende nella grande fossa mentre un cinghiale uccide una combattente. Brucia il cinghiale e lo divora, poi divora la donna. Un uomo gli pianta una lancia nel collo, e Drogon lo uccide. Quando [[hizdahr-zo-loraq|Hizdahr]] manda contro di lui i suoi lancieri, Drogon ne arrostisce due, spezza in due con la coda il maestro dell’arena e ne sventra un altro. [[daenerys-targaryen|Daenerys]] corre nell’arena; Drogon le sputa contro il fuoco, ma lei ci rotola sotto e lo frusta finché lui non la lascia salire in groppa. Lei estrae la lancia, e Drogon vola via con lei.',
        en: 'Drawn by the blood and the screams, Drogon comes down into the great pit as a boar kills a woman fighter. He burns the boar and devours it, then the woman. A man drives a spear into his neck, and Drogon kills him. When [[hizdahr-zo-loraq|Hizdahr]] sends his spearmen against him, Drogon burns two of them, breaks the pitmaster in two with his tail and guts another. [[daenerys-targaryen|Daenerys]] runs into the pit; Drogon breathes fire at her, but she rolls under it and whips him until he lets her climb onto his back. She pulls out the spear, and Drogon flies off with her.',
      },
    ),
    inBooks(
      [56, 343, 'her-own-dragonstone'],
      { it: 'Una collina nell’erba', en: 'A hill in the grass' },
      {
        it: 'Drogon si è fatto la tana in una piccola grotta su una collina del Mare Dothraki, a cui [[daenerys-targaryen|Daenerys]] ha dato il nome di Roccia del Drago. Lei lo ha cavalcato in volo, ma non riesce a farsi riportare a Meereen, e si incammina a piedi verso sud. Un esploratore dothraki le si avvicina, si immobilizza quando arriva Drogon, e fugge. Daenerys chiama Drogon mentre la sorvola, e gli monta in groppa. Drogon cattura e divora un cavallo, e Daenerys mangia con lui. È così che li trova un khal con cinquanta dei suoi cavalieri.',
        en: 'Drogon has made his lair in a small cave on a hill in the Dothraki Sea, which [[daenerys-targaryen|Daenerys]] has named Dragonstone. She has flown him, but cannot make him carry her back to Meereen, and sets out south on foot. A Dothraki scout comes close to her, freezes as Drogon approaches, and flees. Daenerys calls Drogon as he flies over, and mounts him. Drogon catches and devours a horse, and Daenerys eats with him. That is how a khal and fifty of his riders find them.',
      },
    ),
    // Beyond the Wall (#2769).
    onScreen(
      [63, 344],
      { it: 'Radente sulla strada rialzata', en: 'Low over the causeway' },
      {
        it: 'Mentre [[jon-snow|Jon]] e [[davos-seaworth|Davos]] salgono verso il castello di Roccia del Drago con [[tyrion-lannister|Tyrion]] e [[missandei|Missandei]], Drogon e [[viserion|Viserion]] passano in volo radente sopra la strada rialzata. Jon e Davos si gettano a terra, mentre Tyrion e Missandei restano composti. Aiutando Jon a rialzarsi, Tyrion ammette che ai draghi non si abitua nessuno, tranne la loro madre, [[daenerys-targaryen|Daenerys]], che aspetta Jon nel castello. Più tardi Daenerys osserva i suoi draghi, e Jon la raggiunge.',
        en: 'As [[jon-snow|Jon]] and [[davos-seaworth|Davos]] climb towards Dragonstone’s castle with [[tyrion-lannister|Tyrion]] and [[missandei|Missandei]], Drogon and [[viserion|Viserion]] sweep low over the causeway. Jon and Davos throw themselves flat, while Tyrion and Missandei stay composed. Helping Jon up, Tyrion admits that no one gets used to the dragons except their mother, [[daenerys-targaryen|Daenerys]], who is waiting for Jon in the castle. Later Daenerys watches over her dragons, and Jon joins her.',
      },
    ),
    onScreen(
      [64, 344, 'drogons-wound'],
      { it: 'Il dardo dello scorpione', en: 'The scorpion bolt' },
      {
        it: '[[daenerys-targaryen|Daenerys]] porta Drogon in battaglia contro l’esercito Lannister nell’Altopiano, davanti ai dothraki. Al comando di Daenerys, Drogon apre un varco di fuoco tra le file nemiche, e una raffica di frecce rimbalza sulle scaglie del drago. [[bronn|Bronn]] usa lo scorpione di [[qyburn|Qyburn]]: il primo dardo manca il bersaglio, il secondo si pianta nella spalla di Drogon, che precipita prima di riprendersi. Drogon incenerisce lo scorpione e, a terra, lascia che Daenerys provi a estrargli il dardo. Quando [[jaime-lannister|Jaime]] carica Daenerys con una lancia, Drogon le fa scudo e sputa fuoco, e Bronn getta Jaime giù da cavallo, nel fiume.',
        en: '[[daenerys-targaryen|Daenerys]] rides Drogon into battle against the Lannister army in the Reach, ahead of the Dothraki. At Daenerys’s command Drogon burns a lane through the enemy ranks, and a volley of arrows glances off the dragon’s scales. [[bronn|Bronn]] works [[qyburn|Qyburn]]’s scorpion: the first bolt misses, the second sticks in Drogon’s shoulder, and Drogon drops before pulling out of the fall. Drogon burns the scorpion and, grounded, lets Daenerys try to pull out the bolt. When [[jaime-lannister|Jaime]] charges Daenerys with a spear, Drogon shields her and breathes fire, and Bronn knocks Jaime off his horse into the river.',
      },
    ),
    onScreen(
      [65, 344, 'fire-for-the-tarlys'],
      { it: 'Una mano sul muso', en: 'A hand on his snout' },
      {
        it: 'Dopo la battaglia, Drogon sta alle spalle di [[daenerys-targaryen|Daenerys]] mentre i prigionieri dei Lannister e dei Tarly ascoltano le condizioni della regina: inginocchiarsi o morire. Pochi si inginocchiano, finché Drogon non ruggisce contro di loro. Quando lord [[randyll-tarly|Randyll Tarly]] e il figlio [[dickon-tarly|Dickon]] continuano a rifiutare, Drogon li brucia vivi entrambi all’ordine di Daenerys, e gli altri si inginocchiano subito. Tornato con Daenerys a Roccia del Drago, Drogon ruggisce davanti a [[jon-snow|Jon]], poi si lascia accarezzare il muso da Jon, con sorpresa di Daenerys.',
        en: 'After the battle, Drogon looms behind [[daenerys-targaryen|Daenerys]] while the Lannister and Tarly prisoners hear the queen’s terms: kneel or die. Few kneel, until Drogon roars at them. When Lord [[randyll-tarly|Randyll Tarly]] and his son [[dickon-tarly|Dickon]] still refuse, Drogon burns them both alive at Daenerys’s word, and the rest kneel at once. Back on Dragonstone with Daenerys, Drogon roars at [[jon-snow|Jon]], then lets Jon stroke his snout, to Daenerys’s surprise.',
      },
    ),
    onScreen(
      [66, 344, 'the-rescue-on-the-lake'],
      { it: 'Il salvataggio sul lago', en: 'The rescue on the lake' },
      {
        it: '[[daenerys-targaryen|Daenerys]] vola oltre la Barriera in groppa a Drogon, insieme a [[rhaegal|Rhaegal]] e [[viserion|Viserion]], per salvare gli uomini di [[jon-snow|Jon]], bloccati dai morti su un’isola in mezzo a un lago ghiacciato. I draghi bruciano i non morti, e Drogon atterra sull’isola perché gli uomini possano salirgli in groppa con il non morto catturato. Quando la lancia del [[night-king|Re della Notte]] abbatte Viserion, Drogon e Rhaegal gridano, impotenti. Drogon riparte senza Jon, e schiva una seconda lancia. A Forte Orientale Daenerys manda Drogon e Rhaegal a cercare Jon tra le montagne.',
        en: '[[daenerys-targaryen|Daenerys]] flies north of the Wall on Drogon, with [[rhaegal|Rhaegal]] and [[viserion|Viserion]], to rescue [[jon-snow|Jon]]’s party, trapped by the dead on an island in a frozen lake. The dragons burn the wights, and Drogon comes down on the island, where the men scramble onto his back with their captive wight. When the [[night-king|Night King]]’s spear brings Viserion down, Drogon and Rhaegal cry out, helpless. Drogon takes off without Jon, and dodges a second spear. At Eastwatch Daenerys sends Drogon and Rhaegal to search the mountains for Jon.',
      },
    ),
    onScreen(
      [67, 344, 'arrival-at-the-dragonpit'],
      { it: 'L’arrivo alla Fossa del Drago', en: 'Arrival at the Dragonpit' },
      {
        it: 'Alla Fossa del Drago di Approdo del Re tutti aspettano [[daenerys-targaryen|Daenerys]], e [[cersei-lannister|Cersei]] chiede dove sia la sua rivale. Daenerys arriva per ultima, in groppa a Drogon, in una dimostrazione di forza, mentre [[rhaegal|Rhaegal]] volteggia sopra di loro. Drogon atterra tra le rovine della fossa, e Daenerys scende per prendere posto all’incontro con Cersei e [[jon-snow|Jon]].',
        en: 'At the Dragonpit of King’s Landing everyone waits for [[daenerys-targaryen|Daenerys]], and [[cersei-lannister|Cersei]] asks where the other queen has got to. Daenerys comes last, riding Drogon as a show of strength, while [[rhaegal|Rhaegal]] circles above them. Drogon lands among the ruins of the pit, and Daenerys climbs down to take her place at the meeting with Cersei and [[jon-snow|Jon]].',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'above-the-winter-town'],
      { it: 'Sopra il borgo', en: 'Above the winter town' },
      {
        it: 'Drogon sorvola il borgo e Grande Inverno con [[rhaegal|Rhaegal]], spaventando e stupendo la gente del Nord. Il freddo del Nord pesa su entrambi i draghi, che mangiano meno del solito. [[daenerys-targaryen|Daenerys]] li raggiunge fuori dalle mura e sale su Drogon, mentre [[jon-snow|Jon]] monta Rhaegal. I draghi li portano sopra valli e montagne innevate fino a una cascata, e quando lì Daenerys e Jon si baciano, Drogon fissa Jon con ostilità.',
        en: 'Drogon flies over the winter town and Winterfell with [[rhaegal|Rhaegal]], frightening and amazing the northerners below. The cold of the North troubles both dragons, and they are eating less than they should. [[daenerys-targaryen|Daenerys]] comes out to them beyond the walls and mounts Drogon, while [[jon-snow|Jon]] climbs onto Rhaegal. The dragons carry them over snowy valleys and mountains to a waterfall, and when Daenerys and Jon kiss there, Drogon glares at Jon.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344, 'fire-from-the-sky'],
      {
        it: 'Fuoco contro il Re della Notte',
        en: 'Fire against the Night King',
      },
      {
        it: 'Drogon porta [[daenerys-targaryen|Daenerys]] sopra la battaglia di Grande Inverno, e dopo la carica fallita dei dothraki i due bruciano i non morti a migliaia. Nella tormenta il [[night-king|Re della Notte]] li insegue in groppa a [[viserion|Viserion]], e Drogon sfugge. Sopra il castello Drogon si abbatte dall’alto su Viserion, fa cadere a terra il Re della Notte e azzanna Viserion al collo. Al comando di Daenerys, Drogon investe di fuoco il Re della Notte, che ne esce illeso, e Drogon schiva una lancia di ghiaccio. Brucia i non morti intorno a [[jon-snow|Jon]], ma resta a terra troppo a lungo: i morti gli si arrampicano addosso, e quando Drogon si alza in volo per il dolore, Daenerys cade. Dopo la battaglia Drogon torna e si avvolge intorno a Daenerys, che piange su [[jorah-mormont|Jorah]].',
        en: 'Drogon carries [[daenerys-targaryen|Daenerys]] over the battle of Winterfell, and after the Dothraki charge is lost the two of them burn wights by the thousand. In the storm the [[night-king|Night King]] chases them on [[viserion|Viserion]], and Drogon escapes. Over the castle Drogon crashes down on Viserion from above, throwing the Night King to the ground, and bites into Viserion’s neck. At Daenerys’s command Drogon breathes fire on the Night King, who comes out of it unharmed, and Drogon dodges a spear of ice. He burns the wights around [[jon-snow|Jon]], but lingers on the ground too long: the dead swarm over him, and as Drogon takes off in pain, Daenerys falls. After the battle Drogon comes back and curls around Daenerys as she weeps over [[jorah-mormont|Jorah]].',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344, 'two-losses-on-the-way-south'],
      { it: 'Fuori tiro', en: 'Out of range' },
      {
        it: 'Drogon sorvola Grande Inverno con [[rhaegal|Rhaegal]], ancora ferito dalla battaglia. Portando [[daenerys-targaryen|Daenerys]] verso sud sopra la sua flotta, vola accanto a Rhaegal quando appare Roccia del Drago, finché i dardi degli scorpioni delle navi nascoste di [[euron-greyjoy|Euron]] non abbattono Rhaegal in mare. Daenerys lancia Drogon contro le navi, ma una pioggia di dardi costringe il drago a virare, e la flotta di Euron affonda quella di Daenerys. A una porta di Approdo del Re, dove sulle torri sono comparsi nuovi scorpioni, Drogon resta a terra dietro Daenerys, camminando avanti e indietro, mentre [[cersei-lannister|Cersei]] fa decapitare [[missandei|Missandei]] sulle mura.',
        en: 'Drogon flies over Winterfell with [[rhaegal|Rhaegal]], who is still hurt from the battle. Carrying [[daenerys-targaryen|Daenerys]] south above her fleet, he flies beside Rhaegal as Dragonstone comes into view, until scorpion bolts from [[euron-greyjoy|Euron]]’s hidden ships bring Rhaegal down into the sea. Daenerys turns Drogon on the ships, but a hail of bolts forces them to veer away, and Euron’s fleet sinks hers. At a gate of King’s Landing, where new scorpions stand on the towers, Drogon stays back on the ground behind Daenerys, pacing, while [[cersei-lannister|Cersei]] has [[missandei|Missandei]] beheaded on the walls.',
      },
    ),
    onScreen(
      [72, 344, 'the-bells-of-kings-landing'],
      { it: 'Dal sole', en: 'Out of the sun' },
      {
        it: 'Sulla spiaggia di Roccia del Drago Drogon brucia [[varys|Varys]] per ordine di [[daenerys-targaryen|Daenerys]]. Sopra la Baia delle Acque Nere piomba sulla Flotta di Ferro con il sole alle spalle, troppo veloce per gli scorpioni, e dà fuoco alle navi; [[euron-greyjoy|Euron]] si salva gettandosi in mare. Drogon brucia gli scorpioni sulle mura di Approdo del Re e sfonda una porta, disperdendo la Compagnia Dorata, poi si posa sulle mura sopra i soldati Lannister, che gettano le armi. Le campane suonano la resa. Daenerys lo fa alzare di nuovo in volo, e Drogon brucia la città strada dopo strada, facendo esplodere l’altofuoco nascosto e squarciando la Fortezza Rossa, mentre soldati e popolani muoiono tra le fiamme.',
        en: 'On the shore of Dragonstone Drogon burns [[varys|Varys]] at [[daenerys-targaryen|Daenerys]]’s command. Over Blackwater Bay he dives on the Iron Fleet with the sun behind him, too fast for the scorpions, and sets the ships ablaze; [[euron-greyjoy|Euron]] escapes into the sea. Drogon burns the scorpions on the walls of King’s Landing and blasts open a gate, scattering the Golden Company, then lands on the walls above the Lannister soldiers, who throw down their arms. The bells ring in surrender. Daenerys takes him up again, and Drogon burns the city street by street, setting off hidden wildfire and tearing into the Red Keep, while soldiers and common people die in the flames.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344],
      { it: 'Il trono fuso', en: 'The melted throne' },
      {
        it: 'Drogon porta [[daenerys-targaryen|Daenerys]] alle porte di Approdo del Re, dove la regina parla al suo esercito. Più tardi, tra le rovine della Fortezza Rossa, il drago emerge dalla cenere mentre passa [[jon-snow|Jon]], lo fronteggia e torna a dormire. Dopo che Jon ha pugnalato Daenerys nella sala del trono, Drogon raggiunge il corpo di lei e cerca di svegliarla, invano. Si volta verso Jon ruggendo e sputa fuoco, ma risparmia Jon e rivolge le fiamme contro il Trono di Spade, che si fonde. Poi Drogon solleva con delicatezza il corpo di Daenerys e vola via portandolo con sé. Settimane dopo [[samwell-tarly|Sam]] riferisce al concilio ristretto che il drago è stato visto l’ultima volta volare a est, verso Volantis.',
        en: 'Drogon brings [[daenerys-targaryen|Daenerys]] down at the gates of King’s Landing, where she speaks to her army. Later, in the ruins of the Red Keep, he rises out of the ash as [[jon-snow|Jon]] passes, faces Jon, and settles back to sleep. After Jon stabs Daenerys in the throne room, Drogon comes to her body and tries to wake her, in vain. He turns on Jon with a roar and pours out fire, but leaves Jon unharmed and turns the flames on the Iron Throne, which melts away. Then Drogon gently lifts Daenerys’s body and flies off with it. Weeks later [[samwell-tarly|Sam]] tells the small council that the dragon was last seen flying east, towards Volantis.',
      },
    ),
  ],
  'rhaegal': [
    inBooks(
      [41, 86],
      { it: 'Il nome di Rhaegar', en: 'Named for Rhaegar' },
      {
        it: 'Nel deserto rosso il drago verde e bronzo, come i suoi fratelli, mangia solo la carne che [[daenerys-targaryen|Daenerys]] ha abbrustolito. Daenerys lo chiama Rhaegal, in ricordo del fratello Rhaegar. Ogni notte [[irri|Irri]] e [[jhiqui|Jhiqui]] portano due draghi in una gabbia appesa tra i loro cavalli, mentre il terzo viaggia sulla spalla di Daenerys.',
        en: 'In the red waste the green-and-bronze dragon, like his brothers, eats only meat that [[daenerys-targaryen|Daenerys]] has seared. She names him Rhaegal, after her brother Rhaegar. Each night [[irri|Irri]] and [[jhiqui|Jhiqui]] carry two of the dragons in a cage between their horses, while the third rides on her shoulder.',
      },
    ),
    // The Essos cast of the third stage (#1659): the books', at his show gate.
    inBooks(
      [41, 152],
      { it: 'Giochi sul mare', en: 'Play over the sea' },
      {
        it: 'Durante la navigazione da Qarth Rhaegal vola sul mare con i suoi fratelli intorno alle navi di [[daenerys-targaryen|Daenerys]]. Lui e [[viserion|Viserion]] spesso giocano tra loro, mentre [[drogon|Drogon]] preferisce cacciare. [[jorah-mormont|Ser Jorah]] e [[arstan-whitebeard|Arstan Barbabianca]] parlano con Daenerys dei draghi: Balerion visse duecento anni. Nella sua cabina Daenerys mostra di aver insegnato ai suoi draghi a sputare fuoco alla parola “dracarys”.',
        en: 'On the voyage from Qarth Rhaegal flies over the sea with his brothers around [[daenerys-targaryen|Daenerys]]’s ships. He and [[viserion|Viserion]] often play together, while [[drogon|Drogon]] would rather hunt. [[jorah-mormont|Ser Jorah]] and [[arstan-whitebeard|Arstan Whitebeard]] talk with Daenerys about dragons: Balerion lived two hundred years. In her cabin Daenerys shows that she has taught her dragons to breathe fire at the word “dracarys”.',
      },
    ),
    // Meereen (#1871). The show's alone: A Feast for Crows has no Meereen
    // chapter, and the books tell this Meereen in A Dance with Dragons, past
    // the stage (#852). Each story is ordered by a Meereen chapter its
    // episode page lists, or by the pair of the step it tells.
    onScreen(
      [41, 283],
      { it: 'In catene', en: 'In chains' },
      {
        it: 'Rhaegal e [[viserion|Viserion]] sono incatenati nelle catacombe sotto Meereen, dove [[daenerys-targaryen|Daenerys]] li ha rinchiusi perché non uccidessero innocenti e non fuggissero, come ha fatto [[drogon|Drogon]]. In prigionia sono cresciuti ancora. Quando Daenerys scende a trovarli, entrambi i draghi si scagliano contro di lei sputando fuoco, e Daenerys deve uscire in fretta.',
        en: 'Rhaegal and [[viserion|Viserion]] are chained in the catacombs beneath Meereen, where [[daenerys-targaryen|Daenerys]] locked them away so that they could neither kill innocents nor flee, as [[drogon|Drogon]] did. They have grown larger in captivity. When Daenerys comes down to visit them, both dragons lash out and breathe fire at her, and Daenerys has to hurry out.',
      },
    ),
    onScreen(
      [45, 295],
      { it: 'Nel buio', en: 'Out of the dark' },
      {
        it: 'Dopo la morte di [[barristan-selmy|ser Barristan]], [[daenerys-targaryen|Daenerys]] fa portare nelle catacombe dove sono incatenati Rhaegal e [[viserion|Viserion]] i capi delle grandi famiglie di Meereen, tra cui [[hizdahr-zo-loraq|Hizdahr]]. I due draghi ringhiano nel buio mentre gli Immacolati spingono avanti i prigionieri. Quando uno dei capi viene spinto più avanti, Rhaegal gli dà fuoco, e i due draghi fanno a pezzi quell’uomo e lo divorano. Daenerys risparmia gli altri: non vuole, dice, nutrire troppo i suoi draghi.',
        en: 'After [[barristan-selmy|Ser Barristan]]’s death, [[daenerys-targaryen|Daenerys]] has the heads of the great families of Meereen, [[hizdahr-zo-loraq|Hizdahr]] among them, brought down to the catacombs where Rhaegal and [[viserion|Viserion]] are chained. The two dragons growl from the darkness as the Unsullied push the captives toward them. When one of the leaders is pushed further forward, Rhaegal sets him on fire, and the two dragons tear that man apart and eat him. Daenerys spares the rest, saying that she does not want to overfeed her dragons.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [52, 277, 'down-to-the-dragons'],
      { it: 'Liberati dalle catene', en: 'Unchained' },
      {
        it: 'Rhaegal e [[viserion|Viserion]] non mangiano da quando [[daenerys-targaryen|Daenerys]] ha lasciato Meereen. [[tyrion-lannister|Tyrion]] scende da loro sotto la piramide, lascia indietro [[varys|Varys]] e prosegue da solo. I draghi escono dal buio uno dopo l’altro. Tyrion posa la torcia e parla loro con dolcezza, poi sgancia il perno del collare del primo drago. L’altro si avvicina e gira la testa di lato, perché Tyrion liberi anche lui. I due draghi si ritirano, e Tyrion se ne va in fretta.',
        en: 'Rhaegal and [[viserion|Viserion]] have not eaten since [[daenerys-targaryen|Daenerys]] left Meereen. [[tyrion-lannister|Tyrion]] goes down beneath the pyramid to them, leaves [[varys|Varys]] behind and walks on alone. The dragons come out of the darkness one after the other. Tyrion puts down his torch and talks to them gently, then releases the pin on the first dragon’s collar. The other comes close and turns his head aside so that Tyrion can free him too. The two dragons draw back, and Tyrion hurries away.',
      },
    ),
    onScreen(
      [59, 344, 'terms-of-surrender'],
      { it: 'Fuori da sotto la piramide', en: 'Out from under the pyramid' },
      {
        it: 'Mentre [[daenerys-targaryen|Daenerys]] vola su [[drogon|Drogon]] sopra la baia contro la flotta degli schiavisti, Rhaegal e [[viserion|Viserion]] si liberano dalla loro prigione sotto la Grande Piramide e volano a raggiungerli. Insieme i tre draghi danno fuoco ad alcune navi della flotta.',
        en: 'As [[daenerys-targaryen|Daenerys]] rides [[drogon|Drogon]] out over the bay against the slavers’ fleet, Rhaegal and [[viserion|Viserion]] break free from their captivity beneath the Great Pyramid and fly to join them. Together the three dragons set ships of the fleet on fire.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Sopra la flotta', en: 'Over the fleet' },
      {
        it: '[[drogon|Drogon]], Rhaegal e [[viserion|Viserion]] sorvolano la flotta di [[daenerys-targaryen|Daenerys]] che salpa per Westeros, con a bordo i dothraki, gli uomini di ferro, i dorniani, gli uomini dell’Altopiano e gli Immacolati. Daenerys è sul ponte della sua nave ammiraglia con [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] e [[varys|Varys]].',
        en: '[[drogon|Drogon]], Rhaegal and [[viserion|Viserion]] fly over the fleet of [[daenerys-targaryen|Daenerys]] as it sails for Westeros, carrying the Dothraki, the ironborn, Dornishmen, men of the Reach and the Unsullied. Daenerys stands on the deck of her flagship with [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] and [[varys|Varys]].',
      },
    ),
    inBooks(
      [52, 283],
      { it: 'Incatenati nella fossa', en: 'Chained in the pit' },
      {
        it: 'Dopo una giornata a corte, [[daenerys-targaryen|Daenerys]] chiede di vedere i suoi draghi. Da quando è stata uccisa una bambina, le cui ossa sono state portate davanti a Daenerys a corte, Rhaegal e [[viserion|Viserion]] sono incatenati in una fossa. [[drogon|Drogon]] non si è lasciato prendere, ed è stato visto l’ultima volta volare verso nord, verso il Mare Dothraki.',
        en: 'After a day at court, [[daenerys-targaryen|Daenerys]] asks to see her dragons. Since a little girl was killed, her bones brought before Daenerys at court, Rhaegal and [[viserion|Viserion]] have been chained in a pit. [[drogon|Drogon]] could not be taken, and was last seen flying north, toward the Dothraki Sea.',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'I figli della regina', en: 'The queen’s children' },
      {
        it: 'Dopo il banchetto della pace, [[daenerys-targaryen|Daenerys]] porta [[quentyn-martell|Quentyn Martell]] nella fossa a vedere i suoi figli, Rhaegal e [[viserion|Viserion]], e glieli presenta. [[drogon|Drogon]], dice a Quentyn, è lontano a caccia, e lei stessa è un drago. Poi consiglia al principe dorniano di lasciare Meereen, dove non è al sicuro.',
        en: 'After the peace feast, [[daenerys-targaryen|Daenerys]] brings [[quentyn-martell|Quentyn Martell]] down to the pit to see her children, Rhaegal and [[viserion|Viserion]], and introduces them to him. [[drogon|Drogon]], she tells Quentyn, is away hunting, and she is a dragon herself. Then she advises the Dornish prince to leave Meereen, where he is not safe.',
      },
    ),
    inBooks(
      [52, 340],
      { it: 'La frusta', en: 'The whip' },
      {
        it: '[[quentyn-martell|Quentyn Martell]] e i suoi compagni si aprono a forza la strada nella fossa dove sono tenuti Rhaegal e [[viserion|Viserion]]. Rhaegal ha spezzato le catene, e Viserion si è fatto una tana nel soffitto. Viserion è attirato prima da una donna della Compagnia del Vento, perché cerca [[daenerys-targaryen|Daenerys]], poi cerca di uscire dalla fossa. Quentyn prova a dominare i draghi con una frusta, come ha visto fare a Daenerys con [[drogon|Drogon]]. Quando Quentyn colpisce Viserion, Rhaegal sputa il fuoco su Quentyn e lo incendia.',
        en: '[[quentyn-martell|Quentyn Martell]] and his companions fight their way into the pit where Rhaegal and [[viserion|Viserion]] are kept. Rhaegal has broken his chains, and Viserion has made himself a lair in the ceiling. Viserion is drawn first to a woman of the Windblown, as he looks for [[daenerys-targaryen|Daenerys]], then tries to leave the pit. Quentyn tries to master the dragons with a whip, as he saw Daenerys master [[drogon|Drogon]]. When Quentyn strikes Viserion, Rhaegal breathes fire on Quentyn and sets him alight.',
      },
    ),
    inBooks(
      [60, 342],
      { it: 'Liberi in città', en: 'Loose in the city' },
      {
        it: 'Rhaegal e [[viserion|Viserion]] sono liberi per Meereen, e solo la pioggia impedisce che gli incendi della loro furia divorino la città. Le arene vengono riempite di bestiame, e i draghi si nutrono lì; quelli di Yunkai libereranno gli ostaggi solo se entrambi i draghi moriranno.',
        en: 'Rhaegal and [[viserion|Viserion]] are loose in Meereen, and only the rain keeps the fires of their rampage from consuming the city. The pits are filled with livestock, and the dragons feed there; the Yunkai’i will free the hostages only if both dragons die.',
      },
    ),
    // Beyond the Wall (#2769).
    onScreen(
      [66, 344, 'the-rescue-on-the-lake'],
      { it: 'Un fratello nel lago', en: 'A brother in the lake' },
      {
        it: 'Rhaegal vola oltre la Barriera con [[viserion|Viserion]] e con [[drogon|Drogon]], cavalcato da [[daenerys-targaryen|Daenerys]], per salvare gli uomini di [[jon-snow|Jon]] dall’esercito dei morti. Mentre Drogon atterra sull’isola per far salire gli uomini, Rhaegal e Viserion bruciano i non morti dall’alto. Il [[night-king|Re della Notte]] abbatte Viserion con una lancia di ghiaccio; Rhaegal si getta dietro a Viserion, troppo tardi per aiutarlo, e grida mentre Viserion affonda sotto il ghiaccio. A Forte Orientale Daenerys manda Rhaegal e Drogon a cercare Jon tra le montagne.',
        en: 'Rhaegal flies beyond the Wall with [[viserion|Viserion]] and with [[drogon|Drogon]], ridden by [[daenerys-targaryen|Daenerys]], to save [[jon-snow|Jon]]’s party from the army of the dead. While Drogon lands on the island to take the men up, Rhaegal and Viserion burn the wights from above. The [[night-king|Night King]] brings Viserion down with an ice spear; Rhaegal swoops after Viserion, too late to help, and cries out as Viserion sinks under the ice. At Eastwatch Daenerys sends Rhaegal and Drogon to search the mountains for Jon.',
      },
    ),
    onScreen(
      [67, 344, 'arrival-at-the-dragonpit'],
      { it: 'Sopra la Fossa del Drago', en: 'Above the Dragonpit' },
      {
        it: 'Rhaegal vola ad Approdo del Re con [[daenerys-targaryen|Daenerys]], che arriva all’incontro della Fossa del Drago in groppa a [[drogon|Drogon]]. Rhaegal volteggia sopra la fossa mentre Drogon atterra. Vedendo soltanto due draghi, [[cersei-lannister|Cersei]] capisce che al terzo è successo qualcosa, e quando [[jaime-lannister|Jaime]] ipotizza che il terzo drago sia a guardia della flotta, Cersei respinge l’idea.',
        en: 'Rhaegal flies to King’s Landing with [[daenerys-targaryen|Daenerys]], who comes to the meeting at the Dragonpit riding [[drogon|Drogon]]. Rhaegal circles above the pit while Drogon lands. Seeing only two dragons, [[cersei-lannister|Cersei]] works out that something has happened to the third, and when [[jaime-lannister|Jaime]] suggests that the third dragon may be guarding the fleet, Cersei dismisses the idea.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'above-the-winter-town'],
      { it: 'Un nuovo cavaliere', en: 'A new rider' },
      {
        it: 'Rhaegal sorvola il borgo e Grande Inverno accanto a [[drogon|Drogon]]. Come il fratello, nel freddo del Nord mangia poco. Quando [[daenerys-targaryen|Daenerys]] porta fuori i draghi, invita [[jon-snow|Jon]] a montare Rhaegal, e il drago si lascia cavalcare. Jon rischia più volte di cadere mentre Rhaegal segue Drogon tra gole ghiacciate e strapiombi, ma il drago obbedisce quando Jon lo guida giù verso una cascata. Lì entrambi i draghi fissano Jon e Daenerys mentre si baciano.',
        en: 'Rhaegal flies over the winter town and Winterfell beside [[drogon|Drogon]]. Like his brother, he is eating little in the northern cold. When [[daenerys-targaryen|Daenerys]] takes the dragons out, she invites [[jon-snow|Jon]] to ride Rhaegal, and the dragon lets Jon climb on. Jon nearly falls more than once while Rhaegal trails Drogon through frozen gorges and over sheer drops, but the dragon obeys when Jon turns him down towards a waterfall. There both dragons stare at Jon and Daenerys as they kiss.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'Fratello contro fratello', en: 'Brother against brother' },
      {
        it: '[[jon-snow|Jon]] cavalca Rhaegal nella battaglia di Grande Inverno. In attesa lontano dal castello con [[drogon|Drogon]], Rhaegal segue Drogon quando [[daenerys-targaryen|Daenerys]] si alza in volo per bruciare i morti, e i due draghi incendiano i non morti finché una tormenta non li acceca e per poco non li fa scontrare. Sopra Grande Inverno Jon lancia Rhaegal contro il [[night-king|Re della Notte]], e Rhaegal si avvinghia in volo al morto [[viserion|Viserion]]. Viserion lacera il ventre di Rhaegal, e Rhaegal strappa a Viserion parte della mascella. Quando Drogon colpisce Viserion dall’alto, Rhaegal, gravemente ferito, precipita nella neve fuori dalle mura, e Jon viene sbalzato di sella.',
        en: '[[jon-snow|Jon]] rides Rhaegal in the battle of Winterfell. Waiting away from the castle with [[drogon|Drogon]], Rhaegal follows when [[daenerys-targaryen|Daenerys]] takes off to burn the dead, and the two dragons scorch the wights until a blizzard blinds them and nearly sends them into each other. Over Winterfell Jon turns Rhaegal on the [[night-king|Night King]], and Rhaegal grapples with the dead [[viserion|Viserion]] in the air. Viserion tears open Rhaegal’s belly, and Rhaegal bites away part of Viserion’s jaw. When Drogon strikes Viserion from above, the badly wounded Rhaegal comes down hard in the snow outside the walls, and Jon is thrown from his back.',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344],
      { it: 'I dardi di Roccia del Drago', en: 'Bolts off Dragonstone' },
      {
        it: 'Ancora convalescente per le ferite della battaglia, Rhaegal vola incerto sopra Grande Inverno accanto a [[drogon|Drogon]]. Quando [[daenerys-targaryen|Daenerys]] parte per Roccia del Drago, Rhaegal vola con lei e con Drogon sopra la flotta. Appena l’isola compare all’orizzonte, un enorme dardo di scorpione colpisce Rhaegal al petto, un secondo gli squarcia un’ala e un terzo gli trapassa la gola. I dardi vengono dalle navi di [[euron-greyjoy|Euron]], appostate al largo dell’isola. Rhaegal precipita in mare, affonda e annega.',
        en: 'Still healing from the wounds of the battle, Rhaegal flies unsteadily over Winterfell beside [[drogon|Drogon]]. When [[daenerys-targaryen|Daenerys]] leaves for Dragonstone, he flies with her and Drogon above her fleet. As the island comes into view, a huge scorpion bolt strikes Rhaegal in the chest, a second tears through his wing and a third pierces his throat. The bolts come from [[euron-greyjoy|Euron]]’s ships, lying in wait off the island. Rhaegal falls into the sea, sinks and drowns.',
      },
    ),
  ],
  'viserion': [
    inBooks(
      [41, 86],
      { it: 'Il nome di Viserys', en: 'Named for Viserys' },
      {
        it: 'Nel deserto rosso il drago color crema e oro comincia a crescere quando [[daenerys-targaryen|Daenerys]] gli dà carne abbrustolita: si è ricordata che, secondo il fratello [[viserys-targaryen|Viserys]], solo gli uomini e i draghi mangiano la carne cotta. Daenerys dà ai draghi i nomi di chi gli dèi le hanno portato via, e chiama questo Viserion, in ricordo di Viserys.',
        en: 'In the red waste the cream-and-gold dragon begins to thrive once [[daenerys-targaryen|Daenerys]] feeds him seared meat, remembering her brother [[viserys-targaryen|Viserys]]’s words that only men and dragons eat cooked meat. She names her dragons after those the gods have taken from her, and this one Viserion, after Viserys.',
      },
    ),
    // The Essos cast of the third stage (#1659): the books', at his show gate.
    inBooks(
      [41, 152],
      { it: 'Sopra le navi', en: 'Above the ships' },
      {
        it: 'Durante la navigazione da Qarth il drago color crema e oro vola con i suoi fratelli sopra le tre navi di [[daenerys-targaryen|Daenerys]]. Viserion e [[rhaegal|Rhaegal]] spesso giocano insieme in aria, mentre [[drogon|Drogon]] preferisce cacciare. Nella sua cabina Daenerys mostra a [[jorah-mormont|ser Jorah]] che i draghi hanno imparato a sputare fuoco quando lei dice “dracarys”, la parola alto valyriana per il fuoco di drago.',
        en: 'On the voyage from Qarth the cream-and-gold dragon flies with his brothers above [[daenerys-targaryen|Daenerys]]’s three ships. Viserion and [[rhaegal|Rhaegal]] often play together in the air, while [[drogon|Drogon]] would rather hunt. In her cabin Daenerys shows [[jorah-mormont|Ser Jorah]] that the dragons have learned to breathe fire when she says “dracarys”, the High Valyrian word for dragonfire.',
      },
    ),
    // Meereen (#1871). The show's alone: A Feast for Crows has no Meereen
    // chapter, and the books tell this Meereen in A Dance with Dragons, past
    // the stage (#852). Each story is ordered by a Meereen chapter its
    // episode page lists, or by the pair of the step it tells.
    onScreen(
      [41, 283],
      { it: 'In catene', en: 'In chains' },
      {
        it: 'Viserion e [[rhaegal|Rhaegal]] sono incatenati nelle catacombe sotto Meereen, dove [[daenerys-targaryen|Daenerys]] li ha rinchiusi perché non uccidessero innocenti e non fuggissero, come ha fatto [[drogon|Drogon]]. In prigionia sono cresciuti ancora. Quando Daenerys scende a trovarli, entrambi i draghi si scagliano contro di lei sputando fuoco, e Daenerys deve uscire in fretta.',
        en: 'Viserion and [[rhaegal|Rhaegal]] are chained in the catacombs beneath Meereen, where [[daenerys-targaryen|Daenerys]] locked them away so that they could neither kill innocents nor flee, as [[drogon|Drogon]] did. They have grown larger in captivity. When Daenerys comes down to visit them, both dragons lash out and breathe fire at her, and Daenerys has to hurry out.',
      },
    ),
    onScreen(
      [45, 295],
      { it: 'Nel buio', en: 'Out of the dark' },
      {
        it: 'Dopo la morte di [[barristan-selmy|ser Barristan]], [[daenerys-targaryen|Daenerys]] fa portare nelle catacombe dove sono incatenati Viserion e [[rhaegal|Rhaegal]] i capi delle grandi famiglie di Meereen, tra cui [[hizdahr-zo-loraq|Hizdahr]]. I due draghi ringhiano nel buio mentre gli Immacolati spingono avanti i prigionieri. Quando uno dei capi viene spinto più avanti, Rhaegal gli dà fuoco, e Viserion divide il pasto con Rhaegal: i due draghi fanno a pezzi quell’uomo e lo divorano. Daenerys risparmia gli altri: non vuole, dice, nutrire troppo i suoi draghi.',
        en: 'After [[barristan-selmy|Ser Barristan]]’s death, [[daenerys-targaryen|Daenerys]] has the heads of the great families of Meereen, [[hizdahr-zo-loraq|Hizdahr]] among them, brought down to the catacombs where Viserion and [[rhaegal|Rhaegal]] are chained. The two dragons growl from the darkness as the Unsullied push the captives toward them. When one of the leaders is pushed further forward, Rhaegal sets him on fire, and Viserion shares the meal: the two dragons tear that man apart and eat him. Daenerys spares the rest, saying that she does not want to overfeed her dragons.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [52, 277, 'down-to-the-dragons'],
      { it: 'Liberati dalle catene', en: 'Unchained' },
      {
        it: '[[rhaegal|Rhaegal]] e Viserion non mangiano da quando [[daenerys-targaryen|Daenerys]] ha lasciato Meereen. [[tyrion-lannister|Tyrion]] scende da loro sotto la piramide, lascia indietro [[varys|Varys]] e prosegue da solo. I draghi escono dal buio uno dopo l’altro. Tyrion posa la torcia e parla loro con dolcezza, poi sgancia il perno del collare del primo drago. L’altro si avvicina e gira la testa di lato, perché Tyrion liberi anche lui. I due draghi si ritirano, e Tyrion se ne va in fretta.',
        en: '[[rhaegal|Rhaegal]] and Viserion have not eaten since [[daenerys-targaryen|Daenerys]] left Meereen. [[tyrion-lannister|Tyrion]] goes down beneath the pyramid to them, leaves [[varys|Varys]] behind and walks on alone. The dragons come out of the darkness one after the other. Tyrion puts down his torch and talks to them gently, then releases the pin on the first dragon’s collar. The other comes close and turns his head aside so that Tyrion can free him too. The two dragons draw back, and Tyrion hurries away.',
      },
    ),
    onScreen(
      [59, 344, 'terms-of-surrender'],
      { it: 'Fuori da sotto la piramide', en: 'Out from under the pyramid' },
      {
        it: 'Mentre [[daenerys-targaryen|Daenerys]] vola su [[drogon|Drogon]] sopra la baia contro la flotta degli schiavisti, [[rhaegal|Rhaegal]] e Viserion si liberano dalla loro prigione sotto la Grande Piramide e volano a raggiungerli. Insieme i tre draghi danno fuoco ad alcune navi della flotta.',
        en: 'As [[daenerys-targaryen|Daenerys]] rides [[drogon|Drogon]] out over the bay against the slavers’ fleet, [[rhaegal|Rhaegal]] and Viserion break free from their captivity beneath the Great Pyramid and fly to join them. Together the three dragons set ships of the fleet on fire.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Sopra la flotta', en: 'Over the fleet' },
      {
        it: '[[drogon|Drogon]], [[rhaegal|Rhaegal]] e Viserion sorvolano la flotta di [[daenerys-targaryen|Daenerys]] che salpa per Westeros, con a bordo i dothraki, gli uomini di ferro, i dorniani, gli uomini dell’Altopiano e gli Immacolati. Daenerys è sul ponte della sua nave ammiraglia con [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] e [[varys|Varys]].',
        en: '[[drogon|Drogon]], [[rhaegal|Rhaegal]] and Viserion fly over the fleet of [[daenerys-targaryen|Daenerys]] as it sails for Westeros, carrying the Dothraki, the ironborn, Dornishmen, men of the Reach and the Unsullied. Daenerys stands on the deck of her flagship with [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] and [[varys|Varys]].',
      },
    ),
    inBooks(
      [52, 283],
      { it: 'Incatenati nella fossa', en: 'Chained in the pit' },
      {
        it: 'Dopo una giornata a corte, [[daenerys-targaryen|Daenerys]] chiede di vedere i suoi draghi. Da quando è stata uccisa una bambina, le cui ossa sono state portate davanti a Daenerys a corte, [[rhaegal|Rhaegal]] e Viserion sono incatenati in una fossa. [[drogon|Drogon]] non si è lasciato prendere, ed è stato visto l’ultima volta volare verso nord, verso il Mare Dothraki.',
        en: 'After a day at court, [[daenerys-targaryen|Daenerys]] asks to see her dragons. Since a little girl was killed, her bones brought before Daenerys at court, [[rhaegal|Rhaegal]] and Viserion have been chained in a pit. [[drogon|Drogon]] could not be taken, and was last seen flying north, toward the Dothraki Sea.',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'I figli della regina', en: 'The queen’s children' },
      {
        it: 'Dopo il banchetto della pace, [[daenerys-targaryen|Daenerys]] porta [[quentyn-martell|Quentyn Martell]] nella fossa a vedere i suoi figli, [[rhaegal|Rhaegal]] e Viserion, e glieli presenta. [[drogon|Drogon]], dice a Quentyn, è lontano a caccia, e lei stessa è un drago. Poi consiglia al principe dorniano di lasciare Meereen, dove non è al sicuro.',
        en: 'After the peace feast, [[daenerys-targaryen|Daenerys]] brings [[quentyn-martell|Quentyn Martell]] down to the pit to see her children, [[rhaegal|Rhaegal]] and Viserion, and introduces them to him. [[drogon|Drogon]], she tells Quentyn, is away hunting, and she is a dragon herself. Then she advises the Dornish prince to leave Meereen, where he is not safe.',
      },
    ),
    inBooks(
      [52, 340],
      { it: 'La frusta', en: 'The whip' },
      {
        it: '[[quentyn-martell|Quentyn Martell]] e i suoi compagni si aprono a forza la strada nella fossa dove sono tenuti [[rhaegal|Rhaegal]] e Viserion. Rhaegal ha spezzato le catene, e Viserion si è fatto una tana nel soffitto. Viserion è attirato prima da una donna della Compagnia del Vento, perché cerca [[daenerys-targaryen|Daenerys]], poi cerca di uscire dalla fossa. Quentyn prova a dominare i draghi con una frusta, come ha visto fare a Daenerys con [[drogon|Drogon]]. Quando Quentyn colpisce Viserion, Rhaegal sputa il fuoco su Quentyn e lo incendia.',
        en: '[[quentyn-martell|Quentyn Martell]] and his companions fight their way into the pit where [[rhaegal|Rhaegal]] and Viserion are kept. Rhaegal has broken his chains, and Viserion has made himself a lair in the ceiling. Viserion is drawn first to a woman of the Windblown, as he looks for [[daenerys-targaryen|Daenerys]], then tries to leave the pit. Quentyn tries to master the dragons with a whip, as he saw Daenerys master [[drogon|Drogon]]. When Quentyn strikes Viserion, Rhaegal breathes fire on Quentyn and sets him alight.',
      },
    ),
    inBooks(
      [60, 342],
      { it: 'Liberi in città', en: 'Loose in the city' },
      {
        it: '[[rhaegal|Rhaegal]] e Viserion sono liberi per Meereen, e solo la pioggia impedisce che gli incendi della loro furia divorino la città. Le arene vengono riempite di bestiame, e i draghi si nutrono lì; quelli di Yunkai libereranno gli ostaggi solo se entrambi i draghi moriranno.',
        en: '[[rhaegal|Rhaegal]] and Viserion are loose in Meereen, and only the rain keeps the fires of their rampage from consuming the city. The pits are filled with livestock, and the dragons feed there; the Yunkai’i will free the hostages only if both dragons die.',
      },
    ),
    // Beyond the Wall (#2769).
    onScreen(
      [63, 344],
      { it: 'Il nome di un fratello', en: 'A brother’s name' },
      {
        it: 'Mentre [[jon-snow|Jon]] e [[davos-seaworth|Davos]] salgono al castello di Roccia del Drago, Viserion e [[drogon|Drogon]] sorvolano a bassa quota la strada rialzata, e i due uomini si gettano a terra. Più tardi, mentre [[daenerys-targaryen|Daenerys]] osserva i suoi draghi, Jon la raggiunge, e Daenerys racconta a Jon di aver chiamato Viserion e [[rhaegal|Rhaegal]] come i suoi fratelli morti, Viserys e Rhaegar. Daenerys aggiunge che anche Jon ha perso due fratelli, poi gli concede di estrarre il vetro di drago.',
        en: 'As [[jon-snow|Jon]] and [[davos-seaworth|Davos]] climb to Dragonstone’s castle, Viserion and [[drogon|Drogon]] fly low over the causeway, and both men dive to the ground. Later, while [[daenerys-targaryen|Daenerys]] watches over her dragons, Jon joins her, and Daenerys tells Jon that she named Viserion and [[rhaegal|Rhaegal]] after her dead brothers, Viserys and Rhaegar. Daenerys adds that Jon has lost two brothers as well, then lets Jon mine the dragonglass.',
      },
    ),
    onScreen(
      [66, 344],
      { it: 'La lancia del Re della Notte', en: 'The Night King’s spear' },
      {
        it: 'Viserion vola oltre la Barriera con [[drogon|Drogon]] e [[rhaegal|Rhaegal]] quando [[daenerys-targaryen|Daenerys]] va a salvare gli uomini di [[jon-snow|Jon]], e brucia i non morti dall’alto mentre gli uomini salgono su Drogon. Il [[night-king|Re della Notte]] prende una lancia di ghiaccio da un Estraneo e la scaglia. La lancia trafigge il collo di Viserion, che precipita perdendo sangue e fuoco, sfonda il lago ghiacciato e affonda. Più tardi i non morti tirano fuori il corpo dall’acqua con delle catene. Il Re della Notte posa una mano sul muso di Viserion, e Viserion apre gli occhi, di un azzurro gelido.',
        en: 'Viserion flies beyond the Wall with [[drogon|Drogon]] and [[rhaegal|Rhaegal]] when [[daenerys-targaryen|Daenerys]] comes to save [[jon-snow|Jon]]’s party, and burns wights from the air while the men climb onto Drogon. The [[night-king|Night King]] takes an ice spear from a White Walker and hurls it. The spear runs through Viserion’s neck; spilling blood and fire, Viserion falls, smashes through the frozen lake and sinks. Later the wights haul the body out of the water with chains. The Night King lays a hand on Viserion’s snout, and Viserion opens eyes of icy blue.',
      },
    ),
    onScreen(
      [67, 344, 'on-the-walls-of-eastwatch'],
      { it: 'Fuoco azzurro sulla Barriera', en: 'Blue fire on the Wall' },
      {
        it: 'L’esercito dei morti si raduna davanti alla Barriera a Forte Orientale, e si ferma. Poi scende in picchiata Viserion, ormai morto, con il [[night-king|Re della Notte]] in groppa. Il fuoco azzurro di Viserion distrugge le piattaforme in cima alla Barriera, poi si rivolge contro la Barriera stessa, mentre [[tormund|Tormund]] urla a tutti di scappare. L’estremità orientale della Barriera crolla in mare. I morti passano per il varco, e Viserion e il Re della Notte volano sopra di loro.',
        en: 'The army of the dead gathers before the Wall at Eastwatch, and stops short of it. Then Viserion swoops down, dead, with the [[night-king|Night King]] on Viserion’s back. Viserion’s blue flame wrecks the platforms on top of the Wall, then turns on the Wall itself, while [[tormund|Tormund]] shouts at everyone to run. The eastern end of the Wall crashes into the sea. The dead pour through the gap, with Viserion and the Night King flying over them.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'In volo contro Grande Inverno', en: 'Ridden against Winterfell' },
      {
        it: 'Ucciso oltre la Barriera e risvegliato dal Re della Notte, Viserion porta il [[night-king|Re della Notte]] sopra la battaglia di Grande Inverno. Insegue [[daenerys-targaryen|Daenerys]] e [[drogon|Drogon]] nella tormenta, poi squarcia uno dei muri del castello con il suo fuoco azzurro. Sopra Grande Inverno [[rhaegal|Rhaegal]], cavalcato da [[jon-snow|Jon]], lo affronta in volo: Viserion lacera il ventre di Rhaegal, e Rhaegal strappa a Viserion parte della mascella. Drogon piomba dall’alto su Viserion e disarciona il Re della Notte. Senza cavaliere, Viserion si schianta nel castello e continua a bruciare il cortile, con le fiamme che gli escono dalle ferite. Blocca Jon dietro un riparo e spalanca le fauci su di lui, ma nell’istante in cui il Re della Notte muore, Viserion crolla e non si muove più.',
        en: 'Killed beyond the Wall and raised by the Night King, Viserion carries the [[night-king|Night King]] over the battle of Winterfell. Viserion hunts [[daenerys-targaryen|Daenerys]] and [[drogon|Drogon]] through the storm, then tears open one of the castle’s walls with blue fire. Over Winterfell [[rhaegal|Rhaegal]], ridden by [[jon-snow|Jon]], grapples with him in the air: Viserion rakes Rhaegal’s belly, and Rhaegal rips away part of Viserion’s jaw. Drogon slams into Viserion from above and knocks the Night King off. Riderless, Viserion crashes into the castle and goes on burning the courtyard, fire spilling from his wounds. He pins Jon down behind cover and opens his jaws over him, but the moment the Night King dies, Viserion collapses and moves no more.',
      },
    ),
  ],
  'strong-belwas': [
    inBooks(
      [20, 137],
      { it: 'Mandato da Illyrio', en: 'Sent by Illyrio' },
      {
        it: 'Al porto di Qarth un uomo enorme e sfregiato segue [[daenerys-targaryen|Daenerys]] e [[jorah-mormont|ser Jorah]]. Dopo che lo scudiero dell’uomo, [[arstan-whitebeard|Arstan Barbabianca]], ha salvato Daenerys da una manticora, lei scopre che l’uomo è Belwas il Forte, un eunuco ed ex combattente delle arene. Belwas dice che il magistro [[illyrio-mopatis|Illyrio]] lo ha mandato con tre navi per riportarla a Pentos.',
        en: 'At the port of Qarth a huge, scarred man follows [[daenerys-targaryen|Daenerys]] and [[jorah-mormont|Ser Jorah]]. After his squire, [[arstan-whitebeard|Arstan Whitebeard]], saves her from a manticore, she learns that he is Strong Belwas, a eunuch and former pit fighter. He says Magister [[illyrio-mopatis|Illyrio]] has sent him with three ships to bring her back to Pentos.',
      },
    ),
    inBooks(
      [33, 201],
      { it: 'Davanti alle porte', en: 'Before the gates' },
      {
        it: '[[daenerys-targaryen|Daenerys]] manda Belwas contro il campione di Meereen, [[oznak-zo-pahl|Oznak zo Pahl]], che è uscito su un destriero bianco con una lunga lancia e ha insultato per un’ora l’esercito della regina. Belwas schiva tre volte la carica di Oznak; alla quarta ferisce il cavallo. Quando Oznak salta giù e i due incrociano le lame, Belwas si lascia colpire una volta, poi uccide Oznak e gli taglia la testa. Poi Belwas fa i bisogni verso la città e si pulisce con il mantello di Oznak. Le mura di Meereen però restano in piedi.',
        en: '[[daenerys-targaryen|Daenerys]] sends Belwas against the champion of Meereen, [[oznak-zo-pahl|Oznak zo Pahl]], who has ridden out on a white charger with a long lance and insulted her army for an hour. Belwas sidesteps Oznak’s charge three times; on the fourth he wounds the horse. When Oznak leaps clear and the two cross blades, Belwas lets himself be cut once, then kills Oznak and cuts off his head. Then Belwas relieves himself toward the city and wipes himself with Oznak’s cloak. The walls of Meereen still stand.',
      },
    ),
  ],
  'arstan-whitebeard': [
    inBooks(
      [20, 137],
      { it: 'Il vecchio con il bastone', en: 'The old man with the staff' },
      {
        it: 'Al porto di Qarth un vecchio con un bastone segue [[daenerys-targaryen|Daenerys]]. Quando un mercante le porge uno scrigno con dentro una manticora, il vecchio glielo fa cadere dalle mani. Si presenta come Arstan Barbabianca, scudiero di [[strong-belwas|Belwas il Forte]], e dice di venire dai Sette Regni. Dice che il magistro [[illyrio-mopatis|Illyrio]] li ha mandati a riportarla a Pentos.',
        en: 'At the port of Qarth an old man with a staff follows [[daenerys-targaryen|Daenerys]]. When a merchant hands her a box with a manticore inside, the old man knocks it out of her hands. He introduces himself as Arstan Whitebeard, squire to [[strong-belwas|Strong Belwas]], and says he comes from the Seven Kingdoms. He says Magister [[illyrio-mopatis|Illyrio]] has sent them to bring her back to Pentos.',
      },
    ),
    // The Essos cast of the third stage (#1659).
    inBooks(
      [21, 152],
      { it: 'Rhaegar e la pergamena', en: 'Rhaegar and the scroll' },
      {
        it: 'Durante la navigazione da Qarth, Arstan parla di draghi con [[daenerys-targaryen|Daenerys]] e [[jorah-mormont|ser Jorah]]: Balerion aveva duecento anni quando morì. Racconta a Daenerys del fratello Rhaegar, un ragazzo sempre chino sui libri finché qualcosa letto in una pergamena lo spinse ad addestrarsi come guerriero. Rhaegar fu un grande guerriero, dice Arstan, ma non vinse battaglie. Quando Arstan va a servire [[strong-belwas|Belwas il Forte]], Jorah dice a Daenerys di stare attenta a lui.',
        en: 'On the voyage from Qarth, Arstan talks of dragons with [[daenerys-targaryen|Daenerys]] and [[jorah-mormont|Ser Jorah]]: Balerion was two hundred years old when he died. He tells Daenerys of her brother Rhaegar, a bookish boy until something he read in a scroll made him train to be a warrior. Rhaegar was a great warrior, Arstan says, but he won no battles. When Arstan leaves to attend [[strong-belwas|Strong Belwas]], Jorah tells Daenerys to be wary of him.',
      },
    ),
    inBooks(
      [21, 167],
      { it: 'Nessun esercito di schiavi', en: 'No slave army' },
      {
        it: 'Ad Astapor Arstan guarda con [[daenerys-targaryen|Daenerys]] uno schiavista che mostra gli Immacolati, ed è inorridito quanto lei da come vivono e vengono addestrati. Si oppone all’acquisto di schiavi quando nelle Città Libere si possono assoldare mercenari: se Daenerys sbarcherà a Westeros alla testa di un esercito di schiavi, molti le si opporranno solo per questo. Daenerys non vuole tornare a Pentos a mendicare. [[jorah-mormont|Ser Jorah]] sostiene il contrario, ed entrambi continuano a paragonarla a Rhaegar.',
        en: 'In Astapor Arstan watches with [[daenerys-targaryen|Daenerys]] as a slaver shows off the Unsullied, and is as horrified as she is by how they live and are trained. He argues against buying slaves when sellswords can be hired in the Free Cities: if she lands in Westeros at the head of a slave army, many will oppose her for that alone. Daenerys will not go back to Pentos as a beggar. [[jorah-mormont|Ser Jorah]] argues the other way, and both men keep comparing her to Rhaegar.',
      },
    ),
    inBooks(
      [29, 186],
      { it: 'Nato nel dolore', en: 'Born in grief' },
      {
        it: 'Mentre nella notte si combatte per Yunkai, [[daenerys-targaryen|Daenerys]] chiede ad Arstan di parlarle ancora del fratello Rhaegar. Arstan dice che il principe era sempre malinconico, con un senso di sventura addosso: era nato nel dolore, e quell’ombra lo accompagnò per tutta la vita. Daenerys capisce che Arstan parla del dolore di Sala dell’Estate. Arriva la notizia che il suo esercito ha vinto facilmente, con l’aiuto dei Corvi della Tempesta e dei Secondi Figli, troppo ubriachi per combattere.',
        en: 'While the battle for Yunkai is fought in the night, [[daenerys-targaryen|Daenerys]] asks Arstan to tell her more of her brother Rhaegar. Arstan says the prince was always melancholy, with a sense of doom about him: he was born in grief, and that shadow stayed with him all his life. Daenerys knows he means the grief of Summerhall. Word comes that her army has won easily, helped by the Stormcrows and by the Second Sons, too drunk to fight.',
      },
    ),
    inBooks(
      [33, 201],
      { it: 'Il bastone dello scudiero', en: 'The squire’s staff' },
      {
        it: 'Fuori Meereen Arstan accompagna [[daenerys-targaryen|Daenerys]] e [[missandei|Missandei]] a visitare gli accampamenti dei liberti. Lì [[mero|Mero]], il Bastardo del Titano, attacca la regina, e Arstan lo abbatte con il solo bastone. Al padiglione [[jorah-mormont|ser Jorah]] resta sconvolto nel sapere che uno scudiero con un bastone ha battuto Mero con tanta facilità, e Arstan ammette di essere un cavaliere. Jorah lo riconosce: è ser [[barristan-selmy|Barristan Selmy]]. Il vecchio chiede perdono a Daenerys per l’inganno e le giura la propria spada, ma poi rivela che Jorah l’ha spiata, e la regina li allontana entrambi.',
        en: 'Outside Meereen Arstan goes with [[daenerys-targaryen|Daenerys]] and [[missandei|Missandei]] to visit the camps of the freedmen. There [[mero|Mero]], the Titan’s Bastard, attacks the queen, and Arstan strikes him down with his staff alone. At the pavilion [[jorah-mormont|Ser Jorah]] is shocked that a squire with a staff could beat Mero so easily, and Arstan admits that he is a knight. Jorah knows him: he is Ser [[barristan-selmy|Barristan Selmy]]. The old man begs Daenerys’s pardon for the deceit and swears his sword to her, but then reveals that Jorah has spied on her, and the queen sends them both away.',
      },
    ),
  ],
  // Stannis, Renly and the stormlands (#1485).
  'stannis-baratheon': [
    inBooks(
      [11, 74],
      { it: 'Un re con pochi alleati', en: 'A king with few allies' },
      {
        it: 'Stannis si è proclamato re a Roccia del Drago, ma [[davos-seaworth|Davos]] torna con la notizia che i lord delle Terre della Tempesta sono passati con [[renly-baratheon|Renly]]. Stannis chiama Renly un ragazzo ladro. Il maestro [[cressen|Cressen]] gli propone un’alleanza con [[robb-stark|Robb Stark]], e Stannis rifiuta di regnare su metà regno. Accetta invece di mandare la figlia Shireen da [[lysa-arryn|Lysa Arryn]] per un fidanzamento. Arriva la regina Selyse: dice che non deve mendicare aiuto, e che se Renly morisse il suo esercito passerebbe con lui. [[melisandre|Melisandre]] ha visto Renly morto nelle fiamme. Stannis congeda Cressen. Al banchetto affida i suoi compiti a un altro maestro, e Cressen muore per il veleno destinato a Melisandre.',
        en: 'Stannis has declared himself king on Dragonstone, but [[davos-seaworth|Davos]] comes back with word that the storm lords have gone over to [[renly-baratheon|Renly]]. Stannis calls Renly a thieving boy. Maester [[cressen|Cressen]] suggests an alliance with [[robb-stark|Robb Stark]], and Stannis refuses to rule half a kingdom. He does agree to send his daughter Shireen to [[lysa-arryn|Lysa Arryn]] for a betrothal. Queen Selyse arrives: he should not have to beg for help, she says, and if Renly died his army would come over to him. [[melisandre|Melisandre]] has seen Renly dead in the flames. Stannis sends Cressen away. At the feast he gives his duties to another maester, and Cressen dies of the poison meant for Melisandre.',
      },
    ),
    onScreen(
      [11, 84],
      { it: 'La spada nel fuoco', en: 'The sword in the fire' },
      {
        it: 'Stannis si è convertito al Signore della Luce e lascia che [[melisandre|Melisandre]] bruci le statue dei Sette sulla spiaggia di Roccia del Drago. Quando [[cressen|Cressen]] la interrompe, lei lo zittisce. Stannis estrae una spada fiammeggiante dalla statua della Madre, e lei lo proclama l’eroe della profezia. Al consiglio fa leggere una lettera in cui dichiara che [[joffrey-baratheon|Joffrey]] è nato dall’incesto tra [[cersei-lannister|Cersei]] e [[jaime-lannister|Jaime]], e che il trono spetta a lui. [[davos-seaworth|Davos]] lo esorta ad allearsi con [[renly-baratheon|Renly]] o con [[robb-stark|Robb Stark]], ma Stannis li chiama entrambi ladri. Cressen muore per il veleno che aveva preparato per Melisandre.',
        en: 'Stannis has converted to the Lord of Light and lets [[melisandre|Melisandre]] burn the statues of the Seven on the beach of Dragonstone. When [[cressen|Cressen]] interrupts her, she dismisses him. Stannis draws a flaming sword from the statue of the Mother, and she proclaims him the hero of the prophecy. At his council he has a letter read declaring that [[joffrey-baratheon|Joffrey]] was born of incest between [[cersei-lannister|Cersei]] and [[jaime-lannister|Jaime]], and that the throne is his. [[davos-seaworth|Davos]] urges him to ally with [[renly-baratheon|Renly]] or [[robb-stark|Robb Stark]], but Stannis calls them both thieves. Cressen dies of the poison he meant for Melisandre.',
      },
    ),
    onScreen(
      [12, 84],
      { it: 'La promessa di un figlio', en: 'The promise of a son' },
      {
        it: '[[davos-seaworth|Davos]] riferisce di aver convinto il pirata [[salladhor-saan|Salladhor Saan]] a unirsi a loro. Stannis dubita dei pirati, ma promette a Salladhor la sua parte se farà il suo lavoro. Rimasto solo con [[melisandre|Melisandre]], le dice che Renly ha centomila uomini e che senza di loro non può prendere Approdo del Re. Lei dice di aver visto nelle fiamme la via della vittoria e che lui deve darsi tutto. Stannis le ricorda il voto fatto alla moglie. Melisandre risponde che la moglie gli ha dato solo figli nati morti, e gli promette un figlio. Lui la prende sulla Tavola dipinta.',
        en: '[[davos-seaworth|Davos]] reports that he has won over the pirate [[salladhor-saan|Salladhor Saan]]. Stannis doubts pirates, but promises Salladhor his share if he does the job. Alone with [[melisandre|Melisandre]], he tells her that Renly has a hundred thousand men and that without them he cannot take King’s Landing. She says she has seen the path to victory in the flames and that he must give all of himself. Stannis reminds her of his vow to his wife. Melisandre answers that his wife has given him only stillborn sons, and promises him a son. He takes her on the Painted Table.',
      },
    ),
    onScreen(
      [14, 116],
      { it: 'Fino all’alba', en: 'Until dawn' },
      {
        it: 'Sulla costa delle Terre della Tempesta Stannis incontra il fratello [[renly-baratheon|Renly]], venuto con [[catelyn-stark|Catelyn Stark]], [[brienne-of-tarth|Brienne]] e [[loras-tyrell|Loras Tyrell]]. Renly lo deride e gli ricorda che nessuno lo vuole come re. Per amore della loro madre, Stannis gli dà la notte per ripensarci: se ammaina i suoi stendardi prima dell’alba gli restituirà il seggio nel Concilio ristretto e lo nominerà suo erede finché non avrà un figlio. Altrimenti lo distruggerà. Poi ordina a [[davos-seaworth|Davos]] di portare di nascosto [[melisandre|Melisandre]] nelle grotte sotto l’accampamento di Renly, senza dirgli perché e senza che ne parli mai più.',
        en: 'On the coast of the stormlands Stannis meets his brother [[renly-baratheon|Renly]], who comes with [[catelyn-stark|Catelyn Stark]], [[brienne-of-tarth|Brienne]] and [[loras-tyrell|Loras Tyrell]]. Renly mocks him and reminds him that nobody wants him as king. For their mother’s sake, Stannis gives him the night to reconsider: if he strikes his banners before dawn, Stannis will restore his seat on the small council and name him heir until he has a son. Otherwise he will destroy him. Then he orders [[davos-seaworth|Davos]] to smuggle [[melisandre|Melisandre]] into the caves beneath Renly’s camp, without telling him why and without ever speaking of it again.',
      },
    ),
    onScreen(
      [15, 116],
      { it: 'Il comando della flotta', en: 'Command of the fleet' },
      {
        it: '[[renly-baratheon|Renly]] è stato ucciso nella sua tenda, e gran parte del suo esercito giura fedeltà a Stannis. I Tyrell invece tornano a casa con i loro vassalli. Stannis prepara l’attacco ad Approdo del Re. [[davos-seaworth|Davos]] gli chiede di lasciare fuori dalla battaglia [[melisandre|Melisandre]], perché si dice che sia lei a comandarlo. Stannis si infuria perché Davos ha parlato di ciò che gli aveva ordinato di tacere, ma accetta il consiglio e gli affida il comando della flotta. Rimasto solo nella tenda, trattiene a stento le lacrime.',
        en: '[[renly-baratheon|Renly]] has been killed in his tent, and most of his army swears fealty to Stannis. The Tyrells, however, go home with their bannermen. Stannis prepares his attack on King’s Landing. [[davos-seaworth|Davos]] asks him to keep [[melisandre|Melisandre]] out of the battle, because men say she is the one in command. Stannis is angry that Davos has spoken of what he was ordered to keep silent, but takes his advice and gives him command of the fleet. Alone in his tent, he barely holds back his tears.',
      },
    ),
    onScreen(
      [18, 128],
      { it: 'Il Primo Cavaliere', en: 'The Hand' },
      {
        it: 'La flotta di Stannis risale la costa verso Approdo del Re, e [[davos-seaworth|Davos]] calcola che manca un giorno di navigazione. Stannis gli dice di ammirare la sua lealtà e il modo in cui sopporta il disprezzo dei nobili. Ricorda l’assedio di Capo Tempesta, quando la guarnigione mangiava topi e Davos forzò il blocco con una nave carica di cipolle e pesce. Poi gli annuncia che, una volta preso il trono, Davos sarà il suo Primo Cavaliere. Davos ne resta sorpreso.',
        en: 'Stannis’s fleet sails up the coast toward King’s Landing, and [[davos-seaworth|Davos]] reckons they are a day’s sail away. Stannis tells him he admires his loyalty and the way he bears the scorn of the highborn. He recalls the siege of Storm’s End, when the garrison was eating rats and Davos ran the blockade with a ship full of onions and fish. Then he tells him that once he takes the throne, Davos will be his Hand. Davos is taken by surprise.',
      },
    ),
    onScreen(
      [19, 135],
      { it: 'Sotto le mura', en: 'Under the walls' },
      {
        it: 'Davanti ad Approdo del Re l’altofuoco di [[tyrion-lannister|Tyrion]] distrugge molte navi di Stannis, compresa quella di [[davos-seaworth|Davos]]. Stannis ordina di sbarcare lo stesso, e quando un suo cavaliere gli dice che moriranno in centinaia, risponde che saranno migliaia. È il primo a toccare terra e il primo a salire sulle mura, e combatte senza elmo né scudo mentre i suoi uomini attaccano la Porta del Fiume con un ariete. Poi arrivano gli eserciti di [[tywin-lannister|Tywin Lannister]] e di [[loras-tyrell|Loras Tyrell]], e i suoi uomini fuggono. Stannis grida di restare a combattere, ma le sue guardie lo trascinano via.',
        en: 'Before King’s Landing, [[tyrion-lannister|Tyrion]]’s wildfire destroys many of Stannis’s ships, among them [[davos-seaworth|Davos]]’s. Stannis orders the landing anyway, and when one of his knights tells him hundreds will die, he answers that it will be thousands. He is the first ashore and the first onto the walls, fighting without helm or shield while his men batter the River Gate with a ram. Then the armies of [[tywin-lannister|Tywin Lannister]] and [[loras-tyrell|Loras Tyrell]] arrive, and his men run. Stannis shouts at them to stand and fight, but his guards drag him away.',
      },
    ),
    onScreen(
      [20, 139],
      { it: 'Le visioni nel fuoco', en: 'Visions in the fire' },
      {
        it: 'Stannis torna a Roccia del Drago con una parte minima del suo esercito e accusa [[melisandre|Melisandre]] di avergli promesso una vittoria che non è arrivata. Comincia a strangolarla, ma la lascia quando lei gli ricorda l’incantesimo con cui hanno ucciso [[renly-baratheon|Renly]]. Stannis si pente di aver ucciso il fratello. Melisandre gli dice che commetterà tradimenti peggiori prima della fine della guerra, ma che sarà re. Poi gli mostra una visione nelle fiamme, e lui torna a fidarsi di lei.',
        en: 'Stannis returns to Dragonstone with a fraction of his army and accuses [[melisandre|Melisandre]] of promising him a victory that never came. He starts to strangle her, but lets go when she reminds him of the spell they used to kill [[renly-baratheon|Renly]]. Stannis regrets killing his brother. Melisandre tells him he will commit worse betrayals before the war is over, but that he will be king. Then she shows him a vision in the flames, and his faith in her returns.',
      },
    ),
    inBooks(
      [11, 84],
      { it: 'Un falco rosso', en: 'A red hawk' },
      {
        it: 'Davanti a Roccia del Drago [[melisandre|Melisandre]] brucia le statue dei Sette, e Stannis estrae una spada rovente dalla statua della Madre. Lei la chiama Portatrice di Luce e lo proclama Azor Ahai tornato. Stannis manda una lettera in tutto il regno: dichiara che [[joffrey-baratheon|Joffrey]], [[tommen-baratheon|Tommen]] e [[myrcella-baratheon|Myrcella]] sono nati dall’incesto tra [[cersei-lannister|Cersei]] e [[jaime-lannister|Jaime]], e rivendica il trono. Ordina a [[davos-seaworth|Davos]] di portarla verso nord. Davos gli consiglia di togliere dalla lettera il Signore della Luce. Stannis risponde che ha smesso di credere negli dei il giorno in cui vide affondare la nave dei suoi genitori, ma che Melisandre ha potere: i Sette non gli hanno mai dato nulla, ed è ora di provare un altro falco, un falco rosso.',
        en: 'Before Dragonstone [[melisandre|Melisandre]] burns the statues of the Seven, and Stannis draws a red-hot sword from the statue of the Mother. She names it Lightbringer and proclaims him Azor Ahai come again. Stannis sends a letter across the realm: it declares that [[joffrey-baratheon|Joffrey]], [[tommen-baratheon|Tommen]] and [[myrcella-baratheon|Myrcella]] were born of incest between [[cersei-lannister|Cersei]] and [[jaime-lannister|Jaime]], and claims the throne. He orders [[davos-seaworth|Davos]] to carry it north. Davos advises him to take the Lord of Light out of the letter. Stannis answers that he stopped believing in gods the day he saw his parents’ ship sink, but that Melisandre has power: the Seven never gave him anything, and it is time to try another hawk, a red one.',
      },
    ),
    inBooks(
      [14, 105],
      { it: 'Una pesca rifiutata', en: 'A peach refused' },
      {
        it: 'Stannis assedia Capo Tempesta e incontra il fratello [[renly-baratheon|Renly]] davanti al castello, con [[melisandre|Melisandre]] a portare il suo stendardo. A [[catelyn-stark|Catelyn Stark]] porge le condoglianze e promette giustizia, ma dice che anche [[robb-stark|Robb]], il figlio di lei, è un traditore. Renly gli chiede di inginocchiarsi, gli offre una pesca e poi Capo Tempesta, e Stannis rifiuta tutto. Quando Renly deride la moglie di Stannis, Stannis sguaina la spada, e [[brienne-of-tarth|Brienne]] si mette in mezzo. Stannis dà a Renly tempo fino all’alba: se si sottomette avrà Capo Tempesta, un seggio nel concilio e il ruolo di erede finché Stannis non avrà un figlio. Altrimenti lo distruggerà.',
        en: 'Stannis is besieging Storm’s End and meets his brother [[renly-baratheon|Renly]] before the castle, with [[melisandre|Melisandre]] bearing his standard. He offers [[catelyn-stark|Catelyn Stark]] his condolences and promises justice, but says her son [[robb-stark|Robb]] is a traitor too. Renly asks him to kneel, offers him a peach and then Storm’s End, and Stannis refuses it all. When Renly mocks Stannis’s wife, Stannis draws his sword, and [[brienne-of-tarth|Brienne]] steps between them. Stannis gives Renly until dawn: if he submits he will have Storm’s End, a council seat and the place of heir until Stannis has a son. Otherwise Stannis will destroy him.',
      },
    ),
    inBooks(
      [14, 116],
      { it: 'La pesca di Renly', en: 'Renly’s peach' },
      {
        it: '[[renly-baratheon|Renly]] è morto, e molti dei suoi lord sono passati con Stannis. Stannis sembra invecchiato, e dorme solo quando [[melisandre|Melisandre]], che ora divide il suo padiglione, lo calma. Al colloquio ser [[cortnay-penrose|Cortnay Penrose]] rifiuta di consegnare Capo Tempesta e il bastardo di Robert, e lo sfida a duello. Stannis rifiuta. Rimasto solo con [[davos-seaworth|Davos]], dice di sognare la morte di Renly, di avergli voluto bene, e che penserà alla sua pesca fino alla tomba. Non lascerà il castello alle sue spalle, e Melisandre ha visto nelle fiamme la morte di Cortnay. Ordina a Davos di portarla di notte in barca sotto Capo Tempesta.',
        en: '[[renly-baratheon|Renly]] is dead, and many of his lords have come over to Stannis. Stannis looks older, and sleeps only when [[melisandre|Melisandre]], who now shares his pavilion, soothes him. At the parley Ser [[cortnay-penrose|Cortnay Penrose]] refuses to yield Storm’s End and Robert’s bastard, and challenges him to single combat. Stannis refuses. Alone with [[davos-seaworth|Davos]], he says he dreams of Renly’s death, that he loved him, and that he will think of his peach until the grave. He will not leave the castle untaken behind him, and Melisandre has seen Cortnay’s death in her flames. He orders Davos to take her by boat beneath Storm’s End at night.',
      },
    ),
    inBooks(
      [19, 132],
      { it: 'La flotta sulle Acque Nere', en: 'The fleet on the Blackwater' },
      {
        it: 'La grande flotta di Stannis, al comando di ser Imry Florent, entra nella Baia delle Acque Nere. Stannis aspetta con il suo esercito sulla riva sud del fiume. Ha rimandato [[melisandre|Melisandre]] a Roccia del Drago perché temeva che il popolo avrebbe detto che era stata la strega a vincere. Le navi di Stannis risalgono il fiume e combattono quelle del re, finché una nave non sperona una chiatta carica di altofuoco. Il fiume diventa un incendio verde, e la nave di [[davos-seaworth|Davos]] brucia. Alle spalle della flotta, una grande catena si alza e chiude la foce.',
        en: 'Stannis’s great fleet, under the command of Ser Imry Florent, enters Blackwater Bay. Stannis waits with his host on the south bank of the river. He has sent [[melisandre|Melisandre]] back to Dragonstone, fearing the people would say the sorceress had won the battle. His ships fight their way up the river against the king’s, until one rams a barge full of wildfire. The river becomes a green blaze, and [[davos-seaworth|Davos]]’s ship burns. Behind the fleet, a great chain rises and closes the river’s mouth.',
      },
    ),
    inBooks(
      [19, 136],
      { it: 'La battaglia perduta', en: 'The lost battle' },
      {
        it: 'Mezza flotta di Stannis brucia nell’altofuoco. I suoi uomini sbarcano lo stesso e attaccano la Porta del Re, finché una sortita di [[tyrion-lannister|Tyrion]] non li respinge. Più tardi Tyrion vede una grande battaglia sulla riva sud, dove si trovano gli uomini di Stannis. All’alba [[dontos-hollard|Dontos]] porta a [[sansa-stark|Sansa]] la notizia: la battaglia è finita, e la città è stata salvata da lord [[tywin-lannister|Tywin]] e dai Tyrell. Si dice che a guidare l’avanguardia fosse il fantasma di [[renly-baratheon|Renly]].',
        en: 'Half of Stannis’s fleet burns in the wildfire. His men land anyway and attack the King’s Gate, until a sortie led by [[tyrion-lannister|Tyrion]] throws them back. Later Tyrion sees a great battle on the south bank, where Stannis’s men are. At dawn [[dontos-hollard|Dontos]] brings [[sansa-stark|Sansa]] the news: the battle is over, and the city has been saved by Lord [[tywin-lannister|Tywin]] and the Tyrells. Some say the vanguard was led by [[renly-baratheon|Renly]]’s ghost.',
      },
    ),
    onScreen(
      [21, 154],
      { it: 'Solo con la sacerdotessa', en: 'Alone with the priestess' },
      {
        it: 'Dopo le Acque Nere Stannis si chiude a Roccia del Drago e non lascia avvicinare nessuno tranne [[melisandre|Melisandre]]. [[davos-seaworth|Davos]] torna e lo trova abbattuto, solo con lei nella sala della Tavola dipinta. Davos chiama Melisandre sua nemica, la condanna per i roghi di uomini vivi e dice che sta portando Stannis fuori strada. Lei risponde che è stato Davos a convincere Stannis a tenerla lontana dalla battaglia, e che gli uomini bruciati laggiù, suo figlio compreso, pesano su Davos. Davos le punta contro un coltello e le guardie lo bloccano. Stannis lo fa gettare in cella.',
        en: 'After the Blackwater, Stannis shuts himself away on Dragonstone and lets no one near him but [[melisandre|Melisandre]]. [[davos-seaworth|Davos]] comes back and finds him despondent, alone with her in the chamber of the Painted Table. Davos calls Melisandre his enemy, condemns her for burning men alive and says she is leading Stannis astray. She answers that it was Davos who urged Stannis to keep her from the battle, and that the men who burned there, his son among them, are on Davos. Davos draws a knife on her, and the guards seize him. Stannis has him thrown in the dungeon.',
      },
    ),
    onScreen(
      [23, 169],
      { it: 'Un altro figlio', en: 'Another son' },
      {
        it: '[[melisandre|Melisandre]] sta per lasciare Roccia del Drago in barca, e Stannis non vuole che parta. Teme che i suoi nemici lo credano sconfitto e ridano di lui, come rideva [[renly-baratheon|Renly]], e ora perfino lei lo abbandona. Melisandre gli assicura di crederlo ancora il principe promesso, ma deve andare a prendere qualcosa di essenziale per la sua causa. Stannis dice che vuole lei, e vuole morti [[joffrey-baratheon|Joffrey]] e [[robb-stark|Robb]], e le chiede di dargli un altro figlio come l’ombra. Lei rifiuta: un’altra ombra gli toglierebbe troppo del fuoco della vita, e potrebbe ucciderlo. Ciò che cerca è più potente, ma richiede il sangue di un re. E ci sono altri, gli fa notare, che hanno il suo sangue nelle vene.',
        en: '[[melisandre|Melisandre]] is about to leave Dragonstone by boat, and Stannis does not want her to go. He fears his enemies think him beaten and laugh at him, as [[renly-baratheon|Renly]] did, and now even she is leaving him. She assures him she still believes he is the prince that was promised, but she must go and find something vital to his cause. Stannis says he wants her, and wants [[joffrey-baratheon|Joffrey]] and [[robb-stark|Robb]] dead, and asks her to give him another son like the shadow. She refuses: another would drain too much of his life’s fire, and could kill him. What she seeks is more powerful, but it needs a king’s blood. And there are others, she points out, with his blood in their veins.',
      },
    ),
    onScreen(
      [25, 169],
      { it: 'La moglie e la figlia', en: 'His wife and daughter' },
      {
        it: 'Partita [[melisandre|Melisandre]], Stannis va dalla moglie [[selyse-baratheon|Selyse]] per la prima volta dopo la battaglia. Lei prega davanti a un fuoco e gli dice di non disperare. Stannis comincia a confessarle di aver tradito i voti con Melisandre, ma Selyse sa già tutto: gliel’ha detto Melisandre, e nulla di ciò che si fa per il Signore della Luce è peccato. Selyse piange sui loro tre figli nati morti, che tiene in vasi di vetro, e dice di non avergli dato nulla. Stannis risponde che non è vero, e vuole vedere la figlia, anche se Selyse la chiama una distrazione. A [[shireen-baratheon|Shireen]] dice di aver perso la battaglia. Quando lei chiede di Davos, le risponde che è un traditore chiuso in cella, e che deve dimenticarlo.',
        en: 'With [[melisandre|Melisandre]] gone, Stannis visits his wife [[selyse-baratheon|Selyse]] for the first time since the battle. She is praying over a fire, and tells him not to despair. He begins to confess that he broke his vows with Melisandre, but Selyse already knows: Melisandre told her, and nothing done for the Lord of Light is a sin. Selyse weeps over their three stillborn sons, which she keeps in glass jars, and says she has given him nothing. Stannis says that is not true, and insists on seeing their daughter, though Selyse calls her a distraction. He tells [[shireen-baratheon|Shireen]] that he lost the battle. When she asks after Davos, he says the knight is a traitor in the dungeon and she should put him out of her mind.',
      },
    ),
    onScreen(
      [28, 180],
      { it: 'Tre usurpatori', en: 'Three usurpers' },
      {
        it: '[[melisandre|Melisandre]] torna a Roccia del Drago con [[gendry|Gendry]], bastardo del defunto re Robert. Stannis non capisce perché lei faccia nutrire, lavare e vestire un ragazzo che vogliono sacrificare: così il ragazzo resta tranquillo, spiega lei, come un agnello che non deve vedere il coltello. Poi Stannis va da [[davos-seaworth|Davos]] in cella e gli parla del sacrificio. Davos protesta che il ragazzo non gli ha mai fatto alcun torto. Stannis risponde che la sua morte salverà il regno dall’oscurità, e di aver visto una grande battaglia nella neve. Libera Davos, che promette di non alzare mai più la mano contro Melisandre. Insieme trovano Gendry legato a un letto, con le sanguisughe addosso. Su indicazione di Melisandre, Stannis le getta nel fuoco e nomina tre usurpatori: Robb Stark, Balon Greyjoy e Joffrey.',
        en: '[[melisandre|Melisandre]] comes back to Dragonstone with [[gendry|Gendry]], the late King Robert’s bastard. Stannis cannot see why she has a boy they mean to sacrifice fed, bathed and dressed: it keeps him calm, she explains, like a lamb that must not see the knife. Then Stannis visits [[davos-seaworth|Davos]] in his cell and tells him of the sacrifice. Davos protests that the boy has never done him any wrong. Stannis answers that his death will save the realm from the darkness, and that he has seen a great battle in the snow. He frees Davos on his promise never again to raise a hand against Melisandre. Together they find Gendry tied to a bed, with leeches on him. At Melisandre’s direction Stannis throws them into the fire, naming three usurpers: Robb Stark, Balon Greyjoy and Joffrey.',
      },
    ),
    onScreen(
      [30, 207],
      { it: 'La lettera dalla Barriera', en: 'The letter from the Wall' },
      {
        it: '[[robb-stark|Robb Stark]] è stato ucciso alle Torri Gemelle, e [[melisandre|Melisandre]] convince Stannis che sono state le sanguisughe. Ora vuole bruciare [[gendry|Gendry]], e Stannis acconsente nonostante le proteste di [[davos-seaworth|Davos]]. Davos libera il ragazzo. Furioso, Stannis condanna Davos a morte, ma Davos gli mostra una lettera dei Guardiani della notte che chiede aiuto: rispondere è il dovere del re, e per radunare uomini avrà bisogno di lui. Melisandre brucia la lettera e dà ragione a Davos: la guerra dei cinque re non conta, la vera guerra è al Nord, e Davos ha una parte da svolgere. Stannis ride del senso dell’umorismo del Signore della Luce.',
        en: '[[robb-stark|Robb Stark]] has been killed at the Twins, and [[melisandre|Melisandre]] convinces Stannis that the leeches did it. Now she means to burn [[gendry|Gendry]], and Stannis agrees, over [[davos-seaworth|Davos]]’s protests. Davos sets the boy free. Furious, Stannis sentences Davos to death, but Davos shows him a letter from the Night’s Watch asking for help: answering it is the king’s duty, and he will need Davos to rally men. Melisandre burns the letter and agrees with Davos: the war of the five kings does not matter, the true war is in the North, and Davos has a part to play in it. Stannis laughs at the Lord of Light’s sense of humor.',
      },
    ),
    inBooks(
      [28, 180],
      { it: 'Il nuovo Primo Cavaliere', en: 'The new Hand' },
      {
        it: '[[axell-florent|Axell Florent]] porta [[davos-seaworth|Davos]] su dalle segrete, e davanti a Davos Stannis proclama che [[alester-florent|Alester Florent]], il Primo Cavaliere che aveva nominato dopo le Acque Nere, morirà per tradimento. Su ordine del re, Axell espone il proprio piano per attaccare l’isola di un lord che si è piegato a Joffrey. Davos lo definisce una follia, e Stannis congeda Axell, furioso. Poi nomina Davos lord, ammiraglio del Mare Stretto e suo Primo Cavaliere. [[melisandre|Melisandre]] parla della grande battaglia contro il freddo e la notte senza fine, e Stannis ha visto nelle fiamme uomini in nero su una collina innevata. Lei gli chiede di bruciare [[edric-storm|Edric Storm]] per il potere nel sangue di un re. Stannis rifiuta, e getta in un braciere tre sanguisughe piene del sangue del ragazzo, nominando Joffrey, Balon Greyjoy e Robb Stark.',
        en: '[[axell-florent|Axell Florent]] brings [[davos-seaworth|Davos]] up from the dungeon, and before Davos Stannis proclaims that [[alester-florent|Alester Florent]], the Hand he named after the Blackwater, will die for treason. At his bidding, Axell lays out his own plan to attack the island of a lord who has bent the knee to Joffrey. Davos calls it a folly, and Stannis sends the angry Axell out. Then he makes Davos a lord, admiral of the narrow sea and his Hand. [[melisandre|Melisandre]] speaks of the great battle against the cold and the night that never ends, and Stannis has seen men in black on a snowy hill in the flames. She asks him to burn [[edric-storm|Edric Storm]] for the power in a king’s blood. Stannis refuses, and throws three leeches full of the boy’s blood into a brazier, naming Joffrey, Balon Greyjoy and Robb Stark.',
      },
    ),
    onScreen(
      [33, 207],
      { it: 'Il tempo stringe', en: 'Time running out' },
      {
        it: 'A Roccia del Drago Stannis viene a sapere che re [[joffrey-baratheon|Joffrey]] è morto. Avverte [[davos-seaworth|Davos]] che il tempo per reclamare il Trono di Spade sta per scadere, se non troveranno un esercito. Davos comincia a prendere lezioni di lettura dalla principessa [[shireen-baratheon|Shireen]], e leggendo pensa a un alleato al di là del Mare Stretto: la Banca di Ferro di Braavos.',
        en: 'On Dragonstone, Stannis learns that King [[joffrey-baratheon|Joffrey]] is dead. Stannis warns [[davos-seaworth|Davos]] that their time to claim the Iron Throne is running out unless they find an army. Davos begins reading lessons with Princess [[shireen-baratheon|Shireen]], and while reading he thinks of an ally across the Narrow Sea: the Iron Bank of Braavos.',
      },
    ),
    onScreen(
      [36, 281],
      { it: 'La Banca di Ferro', en: 'The Iron Bank' },
      {
        it: 'Stannis e [[davos-seaworth|Davos]] vanno a Braavos a chiedere alla Banca di Ferro l’oro per la guerra. Il rappresentante della banca li respinge. Davos sostiene che appoggiare Stannis è il modo migliore per la banca di riavere l’oro prestato a [[tywin-lannister|Tywin Lannister]], e la banca accetta di fare il prestito. Con quell’oro Davos riporta [[salladhor-saan|Salladhor Saan]] dalla parte di Stannis.',
        en: 'Stannis and [[davos-seaworth|Davos]] go to Braavos to ask the Iron Bank for gold to pay for the war. The bank’s representative turns them down. Davos argues that backing Stannis is the bank’s best chance of getting back the gold it lent to [[tywin-lannister|Tywin Lannister]], and the bank agrees to lend. Davos uses the gold to bring [[salladhor-saan|Salladhor Saan]] back to Stannis’s side.',
      },
    ),
    onScreen(
      [40, 220],
      { it: 'La carica oltre la Barriera', en: 'The charge beyond the Wall' },
      {
        it: 'Stannis e [[davos-seaworth|Davos]] guidano centinaia di cavalieri alla carica contro l’accampamento dei bruti a nord della Barriera, e i bruti, che riposano dopo la battaglia della notte, cedono. [[mance-rayder|Mance]] si arrende ma non si inginocchia. [[jon-snow|Jon]], trovato nell’accampamento, si presenta a Stannis come figlio di [[eddard-stark|Eddard Stark]]. Stannis dice che Eddard era un uomo d’onore e chiede che cosa avrebbe fatto Eddard di Mance. Jon risponde che Eddard lo avrebbe fatto prigioniero e lo avrebbe ascoltato, e insiste perché Stannis bruci i morti.',
        en: 'Stannis and [[davos-seaworth|Davos]] lead hundreds of knights in a charge on the wildling camp north of the Wall, and the wildlings, resting after the night’s battle, break. [[mance-rayder|Mance]] surrenders but will not kneel. [[jon-snow|Jon]], found in the camp, introduces himself to Stannis as the son of [[eddard-stark|Eddard Stark]]. Stannis calls Eddard an honourable man and asks what Eddard would have done with Mance. Jon answers that Eddard would have taken Mance prisoner and heard him out, and urges Stannis to burn the dead.',
      },
    ),
    inBooks(
      [33, 207],
      { it: 'La nave di Edric', en: 'Edric’s ship' },
      {
        it: '[[salladhor-saan|Salladhor Saan]] porta notizia delle Nozze Rosse. [[melisandre|Melisandre]] vuole la vita di [[edric-storm|Edric Storm]] per risvegliare il drago di pietra, ma [[davos-seaworth|Davos]] la incalza di domande, e Stannis non decide. Poi Davos annuncia a Stannis che [[joffrey-baratheon|Joffrey]] è morto. Quando Melisandre chiede di nuovo il ragazzo, Davos rivela di aver mandato via Edric su una nave. Quando Stannis sguaina la spada contro Davos, Davos comincia a leggere ad alta voce una lettera dei Guardiani della notte.',
        en: '[[salladhor-saan|Salladhor Saan]] brings word of the Red Wedding. [[melisandre|Melisandre]] wants [[edric-storm|Edric Storm]]’s life to wake the stone dragon, but [[davos-seaworth|Davos]] questions her, and Stannis does not decide. Then Davos tells Stannis that [[joffrey-baratheon|Joffrey]] is dead. When Melisandre asks again for the boy, Davos reveals that he has sent Edric away on a ship. When Stannis draws his sword on Davos, Davos begins to read out a letter from the Night’s Watch.',
      },
    ),
    inBooks(
      [40, 220],
      { it: 'Un’offerta per Jon', en: 'An offer for Jon' },
      {
        it: 'I cavalieri di Stannis piombano sui bruti da est e da nord, e [[mance-rayder|Mance]] viene catturato. A Castello Nero [[melisandre|Melisandre]] conduce [[jon-snow|Jon]] da Stannis. Stannis non crede che Jon sia un traditore: conosceva sia [[janos-slynt|Janos Slynt]] sia [[eddard-stark|Ned Stark]]. Offre di legittimare Jon e di farlo lord di Grande Inverno, se Jon accetterà il Signore della Luce come suo dio e brucerà il parco degli dèi di Grande Inverno. Stannis intende insediare i bruti nel Dono e dare in sposa [[val|Val]] a Jon. Jon chiede tempo.',
        en: 'Stannis’s knights fall on the wildling host from the east and the north, and [[mance-rayder|Mance]] is captured. At Castle Black, [[melisandre|Melisandre]] brings [[jon-snow|Jon]] before Stannis. Stannis does not believe Jon a traitor, for he knew both [[janos-slynt|Janos Slynt]] and [[eddard-stark|Ned Stark]]. Stannis offers to legitimize Jon and make him Lord of Winterfell, if Jon will take the Lord of Light as his god and burn the godswood of Winterfell. Stannis means to settle the wildlings in the Gift and to marry Jon to [[val|Val]]. Jon asks for time.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [41, 282, 'a-king-on-the-wall'],
      { it: 'Piegare il ginocchio', en: 'Bend the knee' },
      {
        it: 'In cima alla Barriera Stannis dice a [[jon-snow|Jon]] che vuole riprendersi il Nord da [[roose-bolton|Roose Bolton]] e che gli serve un esercito: vuole che il popolo libero combatta per lui. Jon deve convincere [[mance-rayder|Mance Rayder]] a piegare il ginocchio, e in cambio Stannis libererà i bruti e darà loro terre a Westeros. Mance rifiuta e viene condannato al rogo. La notte dell’esecuzione Mance si presenta davanti a Stannis; non può piegare il ginocchio, ma augura a Stannis buona fortuna nelle guerre che verranno. [[melisandre|Melisandre]] accende la pira, e Jon mette fine alle sofferenze di Mance con una freccia.',
        en: 'On top of the Wall, Stannis tells [[jon-snow|Jon]] that he means to take the North back from [[roose-bolton|Roose Bolton]] and needs an army: he wants the free folk to fight for him. Jon must persuade [[mance-rayder|Mance Rayder]] to bend the knee, and in exchange Stannis will free the wildlings and give them land in Westeros. Mance refuses, and is sentenced to burn. On the night of the execution Mance stands before Stannis; he cannot bend the knee, but he wishes Stannis luck in the wars to come. [[melisandre|Melisandre]] lights the pyre, and Jon ends Mance’s suffering with an arrow.',
      },
    ),
    onScreen(
      [42, 223],
      { it: 'Un’offerta a Jon', en: 'An offer to Jon' },
      {
        it: 'Stannis mostra a [[jon-snow|Jon]] la risposta che ha ricevuto dalla signora dell’Isola dell’Orso, una bambina di dieci anni: Casa Mormont non riconosce altro re che il Re del Nord, e il suo nome è Stark. Jon dice a Stannis che gli uomini del Nord, come i bruti, seguiranno solo uno dei loro. Vedendo che è vero, Stannis fa a Jon un’offerta: se Jon lascerà i Guardiani della notte, Stannis userà la sua autorità di re per legittimarlo come Jon Stark, lord di Grande Inverno, perché Jon raduni il Nord per Stannis e combatta i Bolton, i Frey e i Lannister.',
        en: 'Stannis shows [[jon-snow|Jon]] the answer he has had from the ten-year-old lady of Bear Island: House Mormont knows no king but the King in the North, whose name is Stark. Jon tells Stannis that the northerners, like the wildlings, will follow only one of their own. Seeing that this is true, Stannis makes Jon an offer: if Jon leaves the Night’s Watch, Stannis will use his authority as king to legitimize him as Jon Stark, Lord of Winterfell, so that Jon can rally the North to Stannis and fight the Boltons, the Freys and the Lannisters.',
      },
    ),
    onScreen(
      [43, 279, 'the-order-refused'],
      {
        it: 'Un cenno dall’altra parte del cortile',
        en: 'A nod across the yard',
      },
      {
        it: 'Stannis insiste perché il nuovo Lord Comandante, [[jon-snow|Jon Snow]], accetti la sua offerta, e Jon rifiuta: il suo posto è con i Guardiani della notte, che non si schierano nelle faccende del regno. Jon chiede quando Stannis partirà, perché Castello Nero non può sfamare tutti; presto, dice Stannis, per affrontare i Bolton a Grande Inverno prima che la neve blocchi il suo esercito alla Barriera. Lascia a Jon i prigionieri bruti e gli suggerisce di affidare Forte Orientale ad [[alliser-thorne|Alliser Thorne]]. Più tardi, dall’altra parte del cortile, Stannis guarda Jon decapitare [[janos-slynt|Janos Slynt]] per aver rifiutato un ordine, e annuisce in segno di approvazione.',
        en: 'Stannis presses the new Lord Commander, [[jon-snow|Jon Snow]], to accept his offer, and Jon declines: his place is with the Night’s Watch, which takes no side in the affairs of the realm. Jon asks when Stannis will leave, since Castle Black cannot feed everyone; soon, Stannis says, to face the Boltons at Winterfell before the snows trap his army at the Wall. He leaves the wildling prisoners to Jon, and suggests making [[alliser-thorne|Alliser Thorne]] commander of Eastwatch. Later, from across the yard, Stannis watches Jon behead [[janos-slynt|Janos Slynt]] for refusing an order, and nods his approval.',
      },
    ),
    onScreen(
      [44, 279, 'a-doll-from-dorne'],
      { it: 'Una bambola da Dorne', en: 'A doll from Dorne' },
      {
        it: 'Stannis e [[selyse-baratheon|Selyse]] guardano [[jon-snow|Jon Snow]] addestrare le reclute, insieme alla figlia [[shireen-baratheon|Shireen]]. Selyse teme che Stannis vorrebbe Jon come figlio, perché lei gli ha dato solo bambini nati morti; Stannis dice che non è colpa sua. [[melisandre|Melisandre]] chiede se la lascerà indietro per la battaglia di Grande Inverno, come fece alle Acque Nere, e Stannis promette di no. Più tardi Shireen gli chiede se si vergogna di lei. Stannis le racconta come una bambola portata da un mercante dorniano le abbia trasmesso il morbo grigio, e come lui si sia rifiutato di mandarla dagli uomini di pietra a Valyria e abbia chiamato tutti i guaritori che poteva. Shireen lo abbraccia.',
        en: 'Stannis and [[selyse-baratheon|Selyse]] watch [[jon-snow|Jon Snow]] train recruits, with their daughter [[shireen-baratheon|Shireen]]. Selyse fears that Stannis wishes Jon were his son, because she gave him only stillbirths; Stannis says it was not her fault. [[melisandre|Melisandre]] asks whether he will leave her behind for the battle for Winterfell, as he did at the Blackwater, and Stannis promises that he will not. Later Shireen asks him if he is ashamed of her. Stannis tells her how a doll from a Dornish trader gave her greyscale, and how he refused to send her to the Stone Men in Valyria and called in every healer he could. Shireen hugs him.',
      },
    ),
    onScreen(
      [45, 314, 'orders-to-march'],
      { it: 'L’ordine di marcia', en: 'Orders to march' },
      {
        it: 'In biblioteca Stannis trova [[samwell-tarly|Sam]] con [[gilly|Gilly]]. Ricorda come il padre di Sam sconfisse [[robert-baratheon|Robert]] ad Ashford e chiede a Sam come abbia ucciso un Estraneo; con il vetro di drago, risponde Sam. A Roccia del Drago ce n’è in abbondanza, riflette Stannis, e dice a Sam di continuare le ricerche. Più tardi dice a [[davos-seaworth|Davos]] che il mattino dopo marceranno su Grande Inverno. Davos propone di aspettare [[jon-snow|Jon]] e i bruti, ma Stannis non vuole dare tempo ai Bolton, e porterà con sé [[selyse-baratheon|Selyse]] e [[shireen-baratheon|Shireen]], che alla Barriera, tra i criminali, non sono al sicuro. Il mattino dopo Stannis guida fuori l’esercito con [[melisandre|Melisandre]].',
        en: 'In the library Stannis finds [[samwell-tarly|Sam]] with [[gilly|Gilly]]. He recalls how Sam’s father defeated [[robert-baratheon|Robert]] at Ashford and asks how Sam killed a White Walker; with dragonglass, Sam says. There is plenty of it on Dragonstone, Stannis muses, and he tells Sam to keep researching. Later he tells [[davos-seaworth|Davos]] that they will march on Winterfell the next morning. Davos suggests waiting for [[jon-snow|Jon]] and the wildlings, but Stannis will not give the Boltons time, and he will take [[selyse-baratheon|Selyse]] and [[shireen-baratheon|Shireen]], who are not safe among the criminals of the Wall. The next morning Stannis leads his army out with [[melisandre|Melisandre]].',
      },
    ),
    // Winterfell, the fifth stage (#1870).
    onScreen(
      [47, 314, 'no-retreat'],
      { it: 'Nessuna ritirata', en: 'No retreat' },
      {
        it: 'L’esercito di Stannis si accampa in una violenta tempesta di neve. [[davos-seaworth|Davos Seaworth]] riferisce che quaranta cavalli sono morti nella notte e che i Corvi della Tempesta, una compagnia di mercenari, sono fuggiti. Davos vorrebbe tornare al Castello Nero e aspettare che il tempo migliori, ma Stannis non vuole ritirarsi, né rischiare di restare bloccato lì per anni mentre i Bolton si rafforzano. Chiede a [[melisandre|Melisandre]] se è sicura della vittoria. Lei risponde che serve un sacrificio di sangue reale, lasciando intendere la figlia di Stannis, [[shireen-baratheon|Shireen]], e Stannis la caccia infuriato.',
        en: 'Stannis’s army makes camp in a violent snowstorm. [[davos-seaworth|Davos Seaworth]] reports that forty horses died in the night and that the Stormcrows, a sellsword company, have fled. Davos wants to go back to Castle Black and wait out the weather, but Stannis will not retreat, nor risk being stuck there for years while the Boltons regain their strength. He asks [[melisandre|Melisandre]] whether she is sure of victory. She answers that a sacrifice of king’s blood is needed, implying Stannis’s daughter, [[shireen-baratheon|Shireen]], and Stannis angrily orders her out.',
      },
    ),
    onScreen(
      [49, 344, 'the-choice'],
      { it: 'La scelta', en: 'The choice' },
      {
        it: 'Dopo che l’incursione di [[ramsay-snow|Ramsay]] ha bruciato gran parte delle provviste e le macchine d’assedio, Stannis fa giustiziare le sentinelle e macellare i cavalli morti. Manda [[davos-seaworth|Davos]] al Castello Nero a chiedere rifornimenti, perché il suo Primo Cavaliere non sia lì a fermarlo. Stannis va dalla figlia, [[shireen-baratheon|Shireen]], le dice che a volte un uomo è costretto a scegliere, e lei si offre di aiutarlo. Più tardi Shireen viene legata a un rogo davanti all’esercito, e [[melisandre|Melisandre]] lo accende. La moglie di Stannis, [[selyse-baratheon|Selyse]], crolla e implora di fermarsi, ma i soldati la trattengono. Mentre Shireen muore tra le fiamme, nemmeno Stannis riesce più a guardare.',
        en: 'After [[ramsay-snow|Ramsay]]’s raid burns much of the food and the siege weapons, Stannis has the watchmen executed and the dead horses slaughtered for meat. He sends [[davos-seaworth|Davos]] back to Castle Black for supplies, so that his Hand will not be there to stop him. Stannis visits his daughter, [[shireen-baratheon|Shireen]], tells her that sometimes a man must choose, and she offers to help him. Later Shireen is tied to a pyre before the army, and [[melisandre|Melisandre]] lights it. Stannis’s wife, [[selyse-baratheon|Selyse]], breaks down and begs them to stop, but soldiers hold her back. As Shireen burns to death, even Stannis cannot bear to look.',
      },
    ),
    onScreen(
      [50, 344],
      { it: 'Davanti a Grande Inverno', en: 'Before Winterfell' },
      {
        it: 'Mentre la neve si scioglie, Stannis, ancora in lutto, si prepara a marciare su Grande Inverno. Quasi metà dei suoi uomini ha disertato, i mercenari con tutti i cavalli. La moglie, [[selyse-baratheon|Selyse]], si è impiccata per il dolore della morte della figlia, e [[melisandre|Melisandre]] è fuggita. Con meno di metà dell’esercito, Stannis viene affrontato dalla cavalleria dei Bolton prima di poter cingere d’assedio il castello, e i suoi uomini stremati vengono sbaragliati. Ferito, Stannis respinge due soldati e crolla contro un albero. Lì lo trova [[brienne-of-tarth|Brienne]], che gli dice chi è e lo accusa di aver ucciso [[renly-baratheon|Renly]] con un’ombra. Stannis le dice di fare il suo dovere, e dopo un attimo di esitazione Brienne cala la spada e lo uccide.',
        en: 'As the snow melts, Stannis, still grieving, prepares to march on Winterfell. Nearly half his men have deserted, the sellswords with all their horses. His wife, [[selyse-baratheon|Selyse]], has hanged herself out of grief for their daughter, and [[melisandre|Melisandre]] has fled. With less than half his army, Stannis is met by the Bolton horse before he can lay siege, and his tired men are routed. Wounded, he fights off two soldiers and collapses against a tree. There [[brienne-of-tarth|Brienne]] finds him, tells him who she is and accuses him of killing [[renly-baratheon|Renly]] with a shadow. Stannis tells her to do her duty, and after a moment’s hesitation Brienne swings her sword and kills him.',
      },
    ),
    // The sixth stage, the North (#1974).
    inBooks(
      [51, 275],
      { it: 'Oro e castelli', en: 'Gold and castles' },
      {
        it: 'Dalla Torre del Re di Castello Nero, Stannis ha cercato la fedeltà dei lord del Nord, ma solo Casa Karstark si è schierata con lui, e l’ultimo rifiuto arriva dall’Isola dell’Orso. Chiede a [[jon-snow|Jon]] dell’oro per pagare [[salladhor-saan|Salladhor Saan]]. Jon gli suggerisce di prendere invece Porto Bianco, ma Stannis liquida il signore della città come grasso e inutile. Stannis intende bruciare [[mance-rayder|Mance Rayder]] come disertore, e approva il piano di Jon di mandare [[gilly|Gilly]] a sud. Jon gli rifiuta i castelli dei Guardiani, proponendo invece di presidiarli con gli uomini di Stannis al comando di ufficiali dei Guardiani, e Stannis brontola prima di congedarlo.',
        en: 'From the King’s Tower at Castle Black, Stannis has sought the allegiance of the northern lords, but only House Karstark has declared for him, and the latest refusal comes from Bear Island. He asks [[jon-snow|Jon]] for gold to pay [[salladhor-saan|Salladhor Saan]]. Jon suggests taking White Harbor instead, but Stannis dismisses its lord as fat and useless. Stannis means to burn [[mance-rayder|Mance Rayder]] as a deserter, and approves Jon’s plan to send [[gilly|Gilly]] south. Jon refuses him the Watch’s castles, offering instead to garrison them with Stannis’s men under the Watch’s officers, and Stannis grumbles before letting him go.',
      },
    ),
    inBooks(
      [51, 279, 'the-second-refusal'],
      { it: 'Un cenno dalla Torre del Re', en: 'A nod from the King’s Tower' },
      {
        it: 'A Castello Nero [[jon-snow|Jon]] affida a [[janos-slynt|Janos Slynt]] il comando di un castello abbandonato sulla Barriera, e Janos lo maledice e rifiuta. Il mattino dopo Janos rifiuta di nuovo e deride Jon davanti ai suoi uomini e a quelli di Stannis. Jon lo fa trascinare fuori, e lo decapita con la propria spada. Stannis assiste dai gradini della Torre del Re, incrocia lo sguardo di Jon e gli fa un breve cenno di approvazione.',
        en: 'At Castle Black, [[jon-snow|Jon]] gives [[janos-slynt|Janos Slynt]] command of an abandoned castle on the Wall, and Janos curses him and refuses. The next morning Janos refuses again and mocks Jon in front of his men and of Stannis’s. Jon has him dragged out, and beheads him himself with his own sword. Stannis watches from the steps of the King’s Tower, meets Jon’s eyes and gives him a brief nod of approval.',
      },
    ),
    inBooks(
      [52, 282],
      { it: 'Una spada senza calore', en: 'A sword without heat' },
      {
        it: 'A Castello Nero, nonostante [[jon-snow|Jon]] abbia supplicato Stannis di risparmiare [[mance-rayder|Mance Rayder]], [[melisandre|Melisandre]] lo brucia in una gabbia di legno della Foresta Stregata. Proclama Stannis vero re dei bruti, Azor Ahai rinato. Stannis sguaina la spada, che brilla di una luce accecante, e promette cibo, terra e giustizia a chiunque lo serva. Le porte vengono aperte, e quasi tutti i bruti prigionieri passano per inginocchiarsi davanti a Stannis. Più tardi Jon nota che la spada del re emana luce ma non calore.',
        en: 'At Castle Black, despite [[jon-snow|Jon]]’s pleas to Stannis to spare [[mance-rayder|Mance Rayder]], [[melisandre|Melisandre]] burns him in a cage of wood from the haunted forest. She proclaims Stannis the wildlings’ true king, Azor Ahai reborn. Stannis draws his sword, which shines blindingly bright, and promises food, land and justice to all who serve him. The gates are opened, and most of the captive wildlings come through to kneel before Stannis. Jon later notes that the king’s sword gives off light but no heat.',
      },
    ),
    inBooks(
      [53, 289],
      { it: 'Attraverso le montagne', en: 'Through the mountains' },
      {
        it: 'Stannis affida [[lord-of-bones|il Lord delle Ossa]] a [[jon-snow|Jon]] e gli dice di voler attaccare [[ramsay-snow|Ramsay]] a Forte Terrore, come lo esorta a fare [[arnolf-karstark|Arnolf Karstark]]. Jon dice che il piano fallirà: gli Umber farebbero a pezzi il suo esercito, Forte Terrore è troppo forte, e i Bolton sarebbero molti più di loro. Stannis offre di nuovo Grande Inverno a Jon e, quando Jon rifiuta, dice che lo darà ad Arnolf. Jon gli ricorda che i Karstark hanno abbandonato [[robb-stark|Robb]], e gli consiglia di conquistare i clan delle montagne e poi prendere Deepwood Motte agli uomini di ferro. Stannis è d’accordo.',
        en: 'Stannis hands [[lord-of-bones|the Lord of Bones]] to [[jon-snow|Jon]] and tells him that he means to attack [[ramsay-snow|Ramsay]] at the Dreadfort, as [[arnolf-karstark|Arnolf Karstark]] urges. Jon says the plan will fail: the Umbers would cut his host to pieces, the Dreadfort is too strong, and the Boltons would far outnumber him. Stannis offers Winterfell to Jon again, and when Jon refuses, says he will give it to Arnolf. Jon reminds him that the Karstarks abandoned [[robb-stark|Robb]], and advises him to win the mountain clans, then take Deepwood Motte from the ironborn. Stannis agrees.',
      },
    ),
    inBooks(
      [55, 307],
      { it: 'Notizie da Deepwood Motte', en: 'News from Deepwood Motte' },
      {
        it: '[[jon-snow|Jon]] riceve a Castello Nero una lettera di Stannis. Stannis ha preso Deepwood Motte e lungo la strada ha ottenuto l’appoggio di clan e casate del Nord, tra cui alcuni sopravvissuti della battaglia di Grande Inverno. Il suo esercito conta ora cinquemila uomini e cresce ancora. Ha sentito che [[ramsay-snow|Ramsay]] intende sposare [[arya-stark|Arya]] a Grande Inverno, e promette a Jon di salvarla, se potrà. Stannis intende attaccare Grande Inverno con l’aiuto di [[arnolf-karstark|Arnolf Karstark]] e di Mors Umber.',
        en: '[[jon-snow|Jon]] receives a letter from Stannis at Castle Black. Stannis has taken Deepwood Motte and won the support of northern clans and houses on the way, among them survivors of the battle at Winterfell. His host now numbers five thousand and is growing. He has heard that [[ramsay-snow|Ramsay]] means to marry [[arya-stark|Arya]] at Winterfell, and promises Jon to save her if he can. Stannis means to attack Winterfell with the help of [[arnolf-karstark|Arnolf Karstark]] and Mors Umber.',
      },
    ),
    inBooks(
      [57, 314],
      { it: 'La marcia verso Grande Inverno', en: 'The march to Winterfell' },
      {
        it: 'Presa Deepwood Motte, Stannis risparmia gli uomini di ferro che si arrendono e li imprigiona lì. Marcia su Grande Inverno, portando con sé [[asha-greyjoy|Asha Greyjoy]] in catene come segno della propria forza. Quando Asha nomina il fratello del re, [[robert-baratheon|Robert]], Stannis si irrita. Le tempeste di neve rallentano gli uomini del sud, e gli uomini della regina cominciano a parlare di un sacrificio al Signore della Luce, ma Stannis non ascolta né loro né chi gli chiede di accamparsi. Dopo trenta giorni non ha ancora raggiunto Grande Inverno, e l’esercito finisce bloccato in un villaggio di contadini tra i laghi, affamato; Stannis si è fatto scarno.',
        en: 'Having taken Deepwood Motte, Stannis spares the ironborn who surrender and imprisons them there. He marches on Winterfell, bringing [[asha-greyjoy|Asha Greyjoy]] in chains as a sign of his strength. When Asha speaks of his brother [[robert-baratheon|Robert]], it angers him. Snowstorms slow his southern men, and the queen’s men begin to talk of a sacrifice to the Lord of Light, but Stannis refuses to listen to them or to make camp. After thirty days he has still not reached Winterfell, and his host ends up stranded in a crofters’ village between the lakes, starving, and Stannis has grown gaunt.',
      },
    ),
    inBooks(
      [54, 334, 'fire-against-the-snow'],
      { it: 'Fuoco contro la neve', en: 'Fire against the snow' },
      {
        it: 'La neve tiene bloccato l’esercito di Stannis tra i laghi da diciannove giorni, a tre giorni da Grande Inverno. Gli uomini mangiano i cavalli morenti, e quattro di loro vengono sorpresi a mangiare un morto. Stannis ha passato quattro giorni sul tetto di una torre accanto a un fuoco, da quando il suo scudiero è morto di freddo. Torna con [[arnolf-karstark|Arnolf Karstark]], i cui uomini si sono uniti al campo, e autorizza gli uomini della regina a bruciare i quattro cannibali in sacrificio al Signore della Luce. Assiste fino alla fine. Più tardi arrivano dei cavalieri da Grande Inverno, con [[theon-greyjoy|Theon]] e [[jeyne-poole|Jeyne Poole]].',
        en: 'Snow has kept Stannis’s host stranded between the lakes for nineteen days, three days from Winterfell. The men eat their dying horses, and four are caught eating a dead man. Stannis has spent four days on a tower roof beside a fire, since his squire died of cold. He returns with [[arnolf-karstark|Arnolf Karstark]], whose men have joined the camp, and authorises the queen’s men to burn the four cannibals in sacrifice to the Lord of Light. He watches until the end. Later riders come from Winterfell, bringing [[theon-greyjoy|Theon]] and [[jeyne-poole|Jeyne Poole]].',
      },
    ),
  ],
  'melisandre': [
    inBooks(
      [11, 74],
      { it: 'Una coppa per due', en: 'A cup for two' },
      {
        it: 'Al banchetto di Roccia del Drago il vecchio maestro [[cressen|Cressen]] cade, e Melisandre lo aiuta a rialzarsi. Gli dice di stare attento, perché la notte è oscura e piena di terrori, e gli mette in testa l’elmo con le corna del giullare. Siede alla destra di [[stannis-baratheon|Stannis]], al posto d’onore. Cressen le propone di brindare al potere del suo dio con una coppa in cui ha sciolto del veleno. Prima di bere, lei gli lascia la possibilità di tirarsi indietro, poi ne beve quasi tutto. Il rubino che porta alla gola si illumina, e Cressen muore soffocato mentre lei resta illesa.',
        en: 'At the feast on Dragonstone old Maester [[cressen|Cressen]] falls, and Melisandre helps him up. She tells him to mind his step, for the night is dark and full of terrors, and puts the fool’s antlered helm on his head. She sits at [[stannis-baratheon|Stannis]]’s right, in the place of honor. Cressen proposes that they drink to her god’s power from a cup in which he has dissolved poison. Before they drink she gives him the chance to turn back, then drinks most of it. The ruby at her throat glows, and Cressen chokes to death while she stays unharmed.',
      },
    ),
    onScreen(
      [11, 84],
      { it: 'Il rogo dei Sette', en: 'The burning of the Seven' },
      {
        it: 'Sulla spiaggia di Roccia del Drago Melisandre brucia le statue dei Sette in onore del Signore della Luce. Annuncia che dopo la lunga estate calerà il buio, e che i morti si leveranno al nord. Il maestro [[cressen|Cressen]] la interrompe, e lei lo liquida come un vecchio spaventato. Chiama avanti [[stannis-baratheon|Stannis]], che estrae una spada fiammeggiante dalla statua della Madre. Al consiglio dice che a Stannis non servono i lord, perché il Signore della Luce è con lui. Cressen le offre una coppa di vino avvelenato, e lei capisce. Beve lo stesso, e guarda Cressen morire mentre il rubino che porta al collo si illumina.',
        en: 'On the beach of Dragonstone Melisandre burns the statues of the Seven in honor of the Lord of Light. She foretells that darkness will fall after the long summer, and that the dead will rise in the north. Maester [[cressen|Cressen]] interrupts her, and she dismisses him as a frightened old man. She calls [[stannis-baratheon|Stannis]] forward, and he draws a flaming sword from the statue of the Mother. At the council she says Stannis has no need of lords, since the Lord of Light stands behind him. Cressen offers her a cup of poisoned wine, and she understands. She drinks anyway, and watches Cressen die as the ruby at her throat glows.',
      },
    ),
    onScreen(
      [12, 84],
      { it: 'La morte nel fuoco', en: 'Death by fire' },
      {
        it: 'Melisandre ferma Matthos, il figlio di [[davos-seaworth|Davos]], e gli sussurra qualcosa all’orecchio. Poi dice a [[stannis-baratheon|Stannis]] di aver detto a Matthos che la morte nel fuoco è la più pura. Stannis dice che senza i centomila uomini di Renly non può prendere Approdo del Re. Melisandre risponde di aver visto nelle fiamme la via della vittoria, e che lui deve darsi tutto. Gli dice che la moglie lo disgusta e gli ha dato solo figli nati morti, e gli promette un figlio. Lui la prende sulla Tavola dipinta.',
        en: 'Melisandre stops Matthos, [[davos-seaworth|Davos]]’s son, and whispers something in his ear. Then she tells [[stannis-baratheon|Stannis]] that she told Matthos death by fire is the purest death. Stannis says that without Renly’s hundred thousand men he cannot take King’s Landing. Melisandre answers that she has seen the path to victory in the flames, and that he must give all of himself. She tells him his wife disgusts him and has given him only stillborn sons, and promises him a son. He takes her on the Painted Table.',
      },
    ),
    onScreen(
      [14, 116],
      { it: 'L’ombra nella grotta', en: 'The shadow in the cave' },
      {
        it: 'Al colloquio tra [[stannis-baratheon|Stannis]] e [[renly-baratheon|Renly]], Melisandre spiega che il cuore fiammeggiante sullo stendardo è quello del Signore della Luce, e ordina a Renly di inginocchiarsi. Prima di andarsene gli dice di pensare ai suoi peccati, perché la notte è oscura e piena di terrori. Quella notte [[davos-seaworth|Davos]] la porta in barca in una grotta sotto l’accampamento di Renly. Lei gli dice di essere una paladina della luce e della vita, e che le ombre sono serve della luce. Davanti a un cancello sbarrato si apre la veste: è incinta. Si stende e partorisce un’ombra, che passa tra le sbarre.',
        en: 'At the parley between [[stannis-baratheon|Stannis]] and [[renly-baratheon|Renly]], Melisandre explains that the fiery heart on the banner is the Lord of Light’s, and tells Renly to kneel. Before leaving she tells him to look to his sins, for the night is dark and full of terrors. That night [[davos-seaworth|Davos]] rows her to a cave beneath Renly’s camp. She tells him she is a champion of light and life, and that shadows are servants of the light. Before a barred gate she opens her robe: she is with child. She lies down and gives birth to a shadow, which slips between the bars.',
      },
    ),
    onScreen(
      [20, 139],
      { it: 'La fede di Stannis', en: 'Stannis’s faith' },
      {
        it: 'Dopo la sconfitta, [[stannis-baratheon|Stannis]] torna a Roccia del Drago e accusa Melisandre di avergli promesso una vittoria che non è arrivata. Comincia a strangolarla, ma lei gli ricorda l’incantesimo con cui hanno ucciso il fratello [[renly-baratheon|Renly]], e lui la lascia. Melisandre gli dice che commetterà tradimenti peggiori prima della fine della guerra, ma che deve continuare a combattere, perché sarà re. Poi gli mostra una visione nelle fiamme, e Stannis torna a fidarsi di lei.',
        en: 'After his defeat, [[stannis-baratheon|Stannis]] returns to Dragonstone and accuses Melisandre of promising him a victory that never came. He starts to strangle her, but she reminds him of the spell they used to kill his brother [[renly-baratheon|Renly]], and he lets go. Melisandre tells him he will commit worse betrayals before the war is over, but that he must fight on, because he will be king. Then she shows him a vision in the flames, and Stannis trusts her again.',
      },
    ),
    inBooks(
      [11, 84],
      { it: 'Azor Ahai', en: 'Azor Ahai' },
      {
        it: 'Davanti alle porte di Roccia del Drago Melisandre brucia le statue dei Sette e prega il Signore della Luce in tre lingue. Racconta la profezia: alla fine di una lunga estate Azor Ahai rinascerà e trarrà dal fuoco la spada ardente Portatrice di Luce. Poi lo chiama, e [[stannis-baratheon|Stannis]] estrae una spada rovente dalla statua della Madre. Melisandre lo proclama Azor Ahai tornato. Più tardi Stannis dice a [[davos-seaworth|Davos]] che metà dei suoi uomini ha paura perfino di pronunciare il nome di lei, e che vuole scoprire quanto altro sappia fare.',
        en: 'Before the gates of Dragonstone Melisandre burns the statues of the Seven and prays to the Lord of Light in three tongues. She tells the prophecy: at the end of a long summer Azor Ahai will be reborn and draw the burning sword Lightbringer from the fire. Then she calls on him, and [[stannis-baratheon|Stannis]] draws a red-hot sword from the statue of the Mother. Melisandre proclaims him Azor Ahai come again. Later Stannis tells [[davos-seaworth|Davos]] that half his men are afraid even to speak her name, and that he means to find out what more she can do.',
      },
    ),
    inBooks(
      [14, 105],
      { it: 'Lo stendardo del re', en: 'The king’s standard' },
      {
        it: 'Davanti a Capo Tempesta, Melisandre porta lo stendardo di [[stannis-baratheon|Stannis]] al colloquio con il fratello [[renly-baratheon|Renly]]. Quando Renly chiede che emblema sia, lei risponde che è il cuore fiammeggiante del Signore della Luce. Renly dice che è meglio così: con lo stesso stendardo, in battaglia ci sarebbe confusione. Il colloquio finisce male, e Stannis dà al fratello tempo fino all’alba per sottomettersi. [[catelyn-stark|Catelyn Stark]] assiste, venuta a cercare la pace tra i fratelli.',
        en: 'Before Storm’s End, Melisandre bears [[stannis-baratheon|Stannis]]’s standard to the parley with his brother [[renly-baratheon|Renly]]. When Renly asks what the sigil is, she answers that it is the fiery heart of the Lord of Light. Renly says that is just as well: with the same banner, a battle would be confusing. The parley goes badly, and Stannis gives his brother until dawn to submit. [[catelyn-stark|Catelyn Stark]] looks on, having come to make peace between the brothers.',
      },
    ),
    inBooks(
      [14, 116],
      { it: 'Sotto Capo Tempesta', en: 'Beneath Storm’s End' },
      {
        it: 'Melisandre divide il padiglione di [[stannis-baratheon|Stannis]], ed è l’unica che riesce a calmarlo quando ha gli incubi. Di notte [[davos-seaworth|Davos]] la porta in barca sotto Capo Tempesta. Davos le chiede se è buona o malvagia, e lei risponde che è buona, una paladina della luce e della vita. Lui la chiama bugiarda: ha ucciso [[cressen|Cressen]] e [[renly-baratheon|Renly]]. Lei dice che Cressen si è avvelenato da solo, e che le mura del castello sono protette da incantesimi che nessuna ombra può superare da fuori. In una caverna sotto le mura si spoglia, ormai incinta, e partorisce un’ombra che scivola tra le sbarre di una saracinesca.',
        en: 'Melisandre shares [[stannis-baratheon|Stannis]]’s pavilion, and she alone can soothe him when he has nightmares. At night [[davos-seaworth|Davos]] takes her by boat beneath Storm’s End. Davos asks whether she is good or evil, and she answers that she is good, a champion of light and life. He calls her a liar: she killed [[cressen|Cressen]] and [[renly-baratheon|Renly]]. She says Cressen poisoned himself, and that the castle walls are woven with spells no shadow can pass from outside. In a cavern beneath the walls she disrobes, now with child, and gives birth to a shadow that slips between the bars of a portcullis.',
      },
    ),
    onScreen(
      [21, 154],
      { it: 'La colpa di Davos', en: 'On Davos’s head' },
      {
        it: 'Dopo le Acque Nere Melisandre fa bruciare vivo chiunque parli contro di lei, e [[stannis-baratheon|Stannis]] non lascia avvicinare nessun altro. [[davos-seaworth|Davos]] torna a Roccia del Drago e li trova soli nella sala della Tavola dipinta. La chiama sua nemica, la condanna per i sacrifici umani e dice che sta portando Stannis fuori strada. Melisandre gli ricorda che è stato lui a convincere Stannis a tenerla lontana dalla battaglia, e lascia intendere che le migliaia di uomini bruciati, suo figlio compreso, sono morti per questo. Davos le punta contro un coltello e le guardie lo bloccano. Stannis lo fa gettare in cella.',
        en: 'Since the Blackwater, Melisandre has had anyone who speaks against her burned alive, and [[stannis-baratheon|Stannis]] lets no one else near him. [[davos-seaworth|Davos]] comes back to Dragonstone and finds them alone in the chamber of the Painted Table. He calls her his enemy, condemns her human sacrifices and says she is leading Stannis astray. Melisandre reminds him that it was he who urged Stannis to keep her from the battle, and implies that the thousands who burned, his son among them, died for it. Davos draws a knife on her, and the guards seize him. Stannis has him thrown in the dungeon.',
      },
    ),
    onScreen(
      [23, 169],
      { it: 'Il sangue di un re', en: 'A king’s blood' },
      {
        it: 'Melisandre sta per lasciare Roccia del Drago in barca, e [[stannis-baratheon|Stannis]] vuole che resti. Lei gli assicura di crederlo ancora il principe promesso, ma deve andare a prendere qualcosa di essenziale per la sua causa. Stannis le chiede di dargli un altro figlio come l’ombra che ha ucciso [[renly-baratheon|Renly]]. Melisandre rifiuta: crearne una consuma il fuoco della vita di un uomo, e un’altra potrebbe ucciderlo. Ciò che cerca è ancora più potente, e richiede il sangue di un re. Non può usare Stannis stesso, ma ci sono altri che hanno il suo sangue nelle vene.',
        en: 'Melisandre is about to leave Dragonstone by boat, and [[stannis-baratheon|Stannis]] wants her to stay. She assures him she still believes he is the prince that was promised, but she must go and find something vital to his cause. He asks her to give him another son like the shadow that killed [[renly-baratheon|Renly]]. She refuses: making one drains the fire of a man’s life, and another could kill him. What she seeks is more powerful still, and it needs a king’s blood. She cannot use Stannis himself, but there are others with his blood in their veins.',
      },
    ),
    onScreen(
      [26, 180],
      { it: 'Due sacchi d’oro', en: 'Two bags of gold' },
      {
        it: 'Melisandre arriva al rifugio della Fratellanza senza vessilli, nelle Terre dei Fiumi, con alcuni uomini di [[stannis-baratheon|Stannis]]. In alto valyriano chiede a [[thoros-of-myr|Thoros]] che ne è stato della sua missione di convertire il defunto re Robert, e lui risponde senza giri di parole che ha fallito. Melisandre resta sconvolta nello scoprire che le preghiere di Thoros hanno riportato in vita [[beric-dondarrion|Beric Dondarrion]] sei volte: Thoros non dovrebbe avere un simile potere. Beric le dice che dall’altra parte c’è solo oscurità. Lei dice che la Fratellanza ha qualcuno di cui il Signore della Luce ha bisogno, e paga due pesanti sacchi d’oro per [[gendry|Gendry]]. Mentre se ne va, [[arya-stark|Arya]] le dà della strega. Melisandre vede negli occhi di Arya molti altri occhi che la ragazza chiuderà per sempre, e le dice che si rivedranno.',
        en: 'Melisandre comes to the hideout of the Brotherhood Without Banners in the Riverlands with some of [[stannis-baratheon|Stannis]]’s men. In High Valyrian she asks [[thoros-of-myr|Thoros]] what became of his mission to convert the late King Robert, and he bluntly says he failed. She is shocked to learn that his prayers have brought [[beric-dondarrion|Beric Dondarrion]] back from death six times: Thoros should not have that kind of power. Beric tells her there is only darkness on the other side. She says the Brotherhood has someone the Lord of Light needs, and pays two heavy bags of gold for [[gendry|Gendry]]. As she leaves, [[arya-stark|Arya]] calls her a witch. Melisandre sees in Arya’s eyes many other eyes that the girl will shut forever, and tells her they will meet again.',
      },
    ),
    onScreen(
      [27, 180],
      { it: 'Davanti alla Fortezza Rossa', en: 'Past the Red Keep' },
      {
        it: 'Melisandre riporta [[gendry|Gendry]] per mare attraverso la Baia delle Acque Nere. Guardando i relitti della flotta di [[stannis-baratheon|Stannis]], dice che con lei presente la battaglia sarebbe potuta andare diversamente. Racconta a Gendry di essere nata schiava, e si stupisce che lui non sappia chi era suo padre. Mentre passano davanti alla Fortezza Rossa glielo rivela: è un figlio bastardo del defunto re Robert, ed è per questo che la Guardia cittadina gli dava la caccia.',
        en: 'Melisandre sails with [[gendry|Gendry]] across Blackwater Bay. Looking at the wrecks of [[stannis-baratheon|Stannis]]’s fleet, she says her presence might have turned the battle. She tells Gendry she was born a slave, and is surprised that he does not know who his father was. As they pass the Red Keep she tells him: he is a bastard son of the late King Robert, and that is why the City Watch hunted him.',
      },
    ),
    onScreen(
      [28, 180],
      { it: 'Un agnello e le sanguisughe', en: 'A lamb and the leeches' },
      {
        it: 'Melisandre porta [[gendry|Gendry]] a Roccia del Drago. [[stannis-baratheon|Stannis]] non capisce perché lei faccia nutrire, lavare e vestire un ragazzo che vogliono sacrificare, e lei spiega: un agnello che non vede il coltello si sacrifica più facilmente. Sistema Gendry in una stanza sfarzosa e lo seduce, poi lo lega al letto e gli mette addosso delle sanguisughe. Quando Stannis entra con [[davos-seaworth|Davos]], Melisandre dice che Davos voleva una prova del potere nel sangue di un re. Toglie le sanguisughe e accende un braciere, e su sua indicazione Stannis le getta nel fuoco nominando tre usurpatori: Robb Stark, Balon Greyjoy e Joffrey.',
        en: 'Melisandre brings [[gendry|Gendry]] to Dragonstone. [[stannis-baratheon|Stannis]] cannot see why she has a boy they mean to sacrifice fed, bathed and dressed, and she explains: a lamb that does not see the knife is easier to sacrifice. She puts Gendry in a lavish chamber and seduces him, then ties him to the bed and puts leeches on him. When Stannis comes in with [[davos-seaworth|Davos]], she says Davos wanted proof of the power in a king’s blood. She takes off the leeches and lights a brazier, and at her direction Stannis throws them into the fire, naming three usurpers: Robb Stark, Balon Greyjoy and Joffrey.',
      },
    ),
    onScreen(
      [30, 207],
      { it: 'La vera guerra', en: 'The true war' },
      {
        it: 'Dopo che [[robb-stark|Robb Stark]] è stato ucciso alle Torri Gemelle, Melisandre convince [[stannis-baratheon|Stannis]] che sono state le sanguisughe, e si prepara a bruciare [[gendry|Gendry]]. Ma [[davos-seaworth|Davos]] libera il ragazzo. Stannis condanna Davos a morte, e Davos tira fuori una lettera dei Guardiani della notte che chiede aiuto. Melisandre la brucia e gli dà ragione: la guerra dei cinque re non conta nulla, la vera guerra è al Nord, e la morte marcia verso la Barriera. Poi dice a Stannis che Davos non deve morire, perché ha una parte da svolgere in ciò che verrà.',
        en: 'After [[robb-stark|Robb Stark]] is killed at the Twins, Melisandre convinces [[stannis-baratheon|Stannis]] that the leeches did it, and prepares to burn [[gendry|Gendry]]. But [[davos-seaworth|Davos]] sets the boy free. Stannis sentences Davos to death, and Davos brings out a letter from the Night’s Watch asking for help. Melisandre burns it and agrees with him: the war of the five kings is nothing, the true war is in the North, and death is marching on the Wall. Then she tells Stannis that Davos must not die, because he has a part to play in what is coming.',
      },
    ),
    inBooks(
      [23, 169],
      { it: 'Fuoco e ghiaccio', en: 'Fire and ice' },
      {
        it: 'Melisandre va a trovare [[davos-seaworth|Davos]] nella sua cella sotto Roccia del Drago. Il suo scopo, dice, è tenere a bada l’oscurità. Quando lui le chiede dell’ombra che ha partorito, risponde che [[stannis-baratheon|Stannis]] ora è troppo debole: se gli togliesse altra vita, morirebbe. Gli dei sono solo due, R’hllor e il Grande Altro, il cui nome non si può pronunciare: fuoco e ghiaccio, bene e male, in guerra per sempre. Nelle fiamme ha visto che Davos voleva ucciderla, e lui lo ammette, accusandola della morte dei suoi figli. Melisandre gli parla della profezia di Azor Ahai, che rinascerà tra il fumo e il sale per risvegliare draghi dalla pietra, e lei crede che sia Stannis. Andandosene, dice a Davos che ha già servito il Signore della Luce e lo servirà di nuovo.',
        en: 'Melisandre visits [[davos-seaworth|Davos]] in his cell beneath Dragonstone. Her purpose, she says, is to keep the darkness at bay. When he asks about the shadow she gave birth to, she answers that [[stannis-baratheon|Stannis]] is too weak now: if she drew more life from him, he would die. There are only two gods, R’hllor and the Great Other, whose name may not be spoken: fire and ice, good and evil, at war forever. She saw in her flames that Davos meant to murder her, and he admits it, blaming her for the deaths of his sons. She tells him of the prophecy of Azor Ahai, reborn amid smoke and salt to wake dragons out of stone, and she believes Stannis is he. Leaving, she tells Davos that he has served the Lord of Light once and will again.',
      },
    ),
    inBooks(
      [28, 180],
      {
        it: 'Il potere nel sangue di un re',
        en: 'The power in a king’s blood',
      },
      {
        it: '[[stannis-baratheon|Stannis]] ha appena nominato [[davos-seaworth|Davos]] suo Primo Cavaliere e parla di battaglia, quando Melisandre, entrata nella stanza, dice che è la grande battaglia: presto verranno il freddo e la notte senza fine. Westeros deve unirsi sotto Stannis contro colui il cui nome non si può pronunciare. Stannis ha in mano tre sanguisughe gonfie del sangue di [[edric-storm|Edric Storm]]. Melisandre gli dice che quel modo funzionerà e insieme non funzionerà: è meglio dare il ragazzo al fuoco, perché nel sangue di un re c’è potere, e la sua morte risveglierebbe il drago di pietra. Una vita per salvarne migliaia. Stannis non vuole sentirne parlare, e getta le sanguisughe in un braciere una alla volta, nominando Joffrey, Balon Greyjoy e Robb Stark.',
        en: '[[stannis-baratheon|Stannis]] has just named [[davos-seaworth|Davos]] his Hand and speaks of battle when Melisandre, who has come into the room, says it is the great battle: soon comes the cold, and the night that never ends. Westeros must unite under Stannis against the one whose name may not be spoken. Stannis holds three leeches fat with the blood of [[edric-storm|Edric Storm]]. Melisandre tells him this way both will and will not work: the better way is to give the boy to the fire, for there is power in a king’s blood, and his death would wake the stone dragon. One life to save thousands. Stannis will not hear of it, and throws the leeches into a brazier one at a time, naming Joffrey, Balon Greyjoy and Robb Stark.',
      },
    ),
    onScreen(
      [32, 207],
      { it: 'Roghi sulla spiaggia', en: 'Fires on the beach' },
      {
        it: 'Sulla spiaggia di Roccia del Drago Melisandre brucia vive tre persone come offerta al Signore della Luce, tra loro il fratello della regina [[selyse-baratheon|Selyse]], messo a morte per la sua mancanza di fede. [[davos-seaworth|Davos]] guarda disgustato. A cena Selyse suggerisce che Melisandre parli alla principessa [[shireen-baratheon|Shireen]]. Melisandre dice a Shireen che la Fede dei Sette è una menzogna: esistono solo due dèi, il Signore della Luce e il Grande Altro, e l’unico inferno è questo mondo, quello in cui vivono i vivi, adesso.',
        en: 'On the beach of Dragonstone, Melisandre burns three people alive as an offering to the Lord of Light, among them the brother of Queen [[selyse-baratheon|Selyse]], put to death for his lack of faith. [[davos-seaworth|Davos]] watches in disgust. At dinner Selyse suggests that Melisandre speak to Princess [[shireen-baratheon|Shireen]]. Melisandre tells Shireen that the Faith of the Seven is a lie: there are only two gods, the Lord of Light and the Great Other, and the only hell is this world, the one the living are in now.',
      },
    ),
    inBooks(
      [40, 220],
      { it: 'Davanti al re', en: 'Before the king' },
      {
        it: 'Quando [[davos-seaworth|Davos]] annuncia a [[stannis-baratheon|Stannis]] che [[joffrey-baratheon|Joffrey]] è morto, Melisandre dice che sarà incoronato [[tommen-baratheon|Tommen]] e chiede di nuovo a Stannis [[edric-storm|Edric Storm]]. Stannis la avverte che, se si sbaglia, pagherà con la vita. Melisandre è certa che Stannis sia l’eroe di una profezia vecchia di cinquemila anni, ma Edric è partito, e dal volto di Melisandre Davos capisce che le fiamme non lo avevano previsto. A Castello Nero Melisandre va a prendere [[jon-snow|Jon]] nel cortile d’addestramento e lo porta da Stannis, che parla della guerra che Melisandre ha visto nelle fiamme.',
        en: 'When [[davos-seaworth|Davos]] tells [[stannis-baratheon|Stannis]] that [[joffrey-baratheon|Joffrey]] is dead, Melisandre says that [[tommen-baratheon|Tommen]] will be named king, and asks Stannis again for [[edric-storm|Edric Storm]]. Stannis warns that she will pay with her life if she is wrong. Melisandre is sure that Stannis is the hero of a prophecy five thousand years old, but Edric is gone, and her face shows Davos that her flames did not foresee it. At Castle Black, Melisandre fetches [[jon-snow|Jon]] from the training yard and brings him before Stannis, who speaks of the war Melisandre has seen in her flames.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [41, 282, 'a-king-on-the-wall'],
      { it: 'La pira nel cortile', en: 'The pyre in the yard' },
      {
        it: '[[stannis-baratheon|Stannis]] manda Melisandre a chiamare [[jon-snow|Jon Snow]] nel cortile di Castello Nero, e mentre salgono in cima alla Barriera la presenza e le domande di Melisandre mettono Jon a disagio. Stannis vuole che i bruti combattano per lui, ma [[mance-rayder|Mance Rayder]] non piega il ginocchio e viene condannato al rogo. La notte dell’esecuzione Melisandre accende la pira, accusa Mance di essere un re della menzogna e proclama Stannis unico vero re. Mance comincia a bruciare, ma quando inizia a urlare una freccia scoccata da Jon gli trafigge il petto, e Mance muore prima di sentire il peggio delle fiamme.',
        en: '[[stannis-baratheon|Stannis]] sends Melisandre to fetch [[jon-snow|Jon Snow]] from the yard of Castle Black, and on the ride to the top of the Wall her presence and her questions unsettle Jon. Stannis wants the wildlings to fight for him, but [[mance-rayder|Mance Rayder]] will not bend the knee, and is sentenced to burn. On the night of the execution Melisandre lights the pyre, denouncing Mance as a king of lies and proclaiming Stannis the one true king. Mance begins to burn, but as he starts to scream an arrow shot by Jon pierces his chest, and Mance dies before he feels the worst of the flames.',
      },
    ),
    onScreen(
      [44, 279],
      { it: 'La vita o la morte', en: 'Life or death' },
      {
        it: 'Nel cortile Melisandre si schiera con [[stannis-baratheon|Stannis]] contro [[selyse-baratheon|Selyse]]: al Signore della Luce non importa del morbo grigio di [[shireen-baratheon|Shireen]], e Shireen ha il sangue del padre. Uscita Selyse, Melisandre chiede a Stannis se la lascerà indietro come alle Acque Nere; stavolta, dice Stannis, verrà con lui. Poi Melisandre va da [[jon-snow|Jon Snow]] e gli chiede di aiutare Stannis a prendere Grande Inverno, un castello che Jon conosce bene. Chiedendogli se stia dalla parte della vita o della morte, si slaccia la veste, ma Jon rifiuta: ha i suoi voti, e ama ancora [[ygritte|Ygritte]]. Melisandre se ne va dicendo a Jon quello che gli diceva sempre Ygritte: che non sa niente.',
        en: 'In the yard, Melisandre takes [[stannis-baratheon|Stannis]]’s side against [[selyse-baratheon|Selyse]]: the Lord of Light does not care about [[shireen-baratheon|Shireen]]’s greyscale, and Shireen has her father’s blood. Once Selyse leaves, Melisandre asks Stannis whether he will leave her behind as at the Blackwater; this time, he says, she will come. Then she goes to [[jon-snow|Jon Snow]] and asks him to help Stannis take Winterfell, a castle Jon knows well. Asking whether he is on the side of life or of death, she undoes her dress, but Jon refuses: he has his vows, and he still loves [[ygritte|Ygritte]]. Melisandre leaves, telling Jon what Ygritte always told him, that he knows nothing.',
      },
    ),
    onScreen(
      [47, 314, 'no-retreat'],
      { it: 'Sangue di re', en: 'King’s blood' },
      {
        it: 'L’esercito di [[stannis-baratheon|Stannis]] è bloccato nell’accampamento da una tempesta di neve sulla strada per Grande Inverno. Stannis chiede a Melisandre se sia sicura della vittoria. Lei gli ricorda che l’ha vista anche lui nelle fiamme, ma Stannis non è più sicuro di ciò che ha visto. Melisandre gli assicura che le sue visioni si avvereranno, ma dice che per garantire la vittoria serve un sacrificio di sangue di re, e intende la figlia di Stannis, [[shireen-baratheon|Shireen]]. Stannis va su tutte le furie e ordina a Melisandre di andarsene.',
        en: 'The army of [[stannis-baratheon|Stannis]] is held in camp by a snowstorm on the road to Winterfell. Stannis asks Melisandre whether she is sure of their victory. She reminds him that he too saw it in the flames, but Stannis is no longer sure of what he saw. Melisandre assures him that her visions will come true, but says that a sacrifice of king’s blood must be made to ensure the victory, meaning Stannis’s daughter [[shireen-baratheon|Shireen]]. Stannis is infuriated by the suggestion and orders Melisandre to leave.',
      },
    ),
    onScreen(
      [49, 344, 'the-choice'],
      { it: 'La pira nell’accampamento', en: 'The pyre in the camp' },
      {
        it: 'Melisandre sta fissando le fiamme del suo braciere quando gli uomini di [[ramsay-snow|Ramsay]] danno fuoco all’accampamento di [[stannis-baratheon|Stannis]]. Più tardi i soldati si radunano intorno a una pira con un palo, e Melisandre aspetta davanti. Alcuni soldati trascinano [[shireen-baratheon|Shireen]] al palo e ve la legano, e Melisandre le dice che presto sarà tutto finito. Stannis e [[selyse-baratheon|Selyse]] guardano. Melisandre offre la vita della bambina al Signore della Luce, perché faccia cessare la bufera, e accende la pira. Selyse crolla e si slancia in avanti, ma i soldati la trattengono, e Shireen muore bruciata.',
        en: 'Melisandre is gazing into the flames of her brazier when [[ramsay-snow|Ramsay]]’s men set the camp of [[stannis-baratheon|Stannis]] on fire. Later the soldiers gather around a pyre with a stake, and Melisandre waits before it. Soldiers drag [[shireen-baratheon|Shireen]] to the stake and tie her to it, and Melisandre tells her it will soon be over. Stannis and [[selyse-baratheon|Selyse]] watch. Melisandre offers the girl’s life to the Lord of Light, so that he will lift the blizzard, and sets the pyre alight. Selyse breaks down and rushes forward, but soldiers hold her back, and Shireen burns to death.',
      },
    ),
    onScreen(
      [50, 344],
      { it: 'Fuga verso la Barriera', en: 'Flight to the Wall' },
      {
        it: 'Quando la neve comincia a sciogliersi, Melisandre esulta. Poi [[stannis-baratheon|Stannis]] scopre che quasi metà dei suoi uomini ha disertato e che [[selyse-baratheon|Selyse]] si è impiccata, e il suo comandante gli riferisce che Melisandre è fuggita. Melisandre torna a cavallo a Castello Nero, dove [[jon-snow|Jon Snow]] e [[davos-seaworth|Davos]] la vedono arrivare muta e abbattuta. Davos le chiede notizie e domanda di [[shireen-baratheon|Shireen]], ma Melisandre non dice niente, e dopo aver visto il vuoto nei suoi occhi Davos la lascia andare.',
        en: 'As the snow begins to melt, Melisandre is elated. Then [[stannis-baratheon|Stannis]] learns that nearly half his men have deserted, and that [[selyse-baratheon|Selyse]] has hanged herself, and his general reports that Melisandre has fled. She rides back to Castle Black, where [[jon-snow|Jon Snow]] and [[davos-seaworth|Davos]] see her arrive speechless and despondent. Davos presses her for news and asks after [[shireen-baratheon|Shireen]], but Melisandre says nothing, and after seeing the empty look in her eyes Davos lets her go.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    onScreen(
      [51, 344],
      { it: 'Senza la collana', en: 'Without the necklace' },
      {
        it: 'Dopo l’ammutinamento, Melisandre dice a [[davos-seaworth|Davos]] e ai confratelli che vegliano il corpo di [[jon-snow|Jon]] di aver visto Jon nelle fiamme, a combattere a Grande Inverno, ma loro ne dubitano. Sola nella sua stanza, scossa perché le visioni l’hanno ingannata, si spoglia davanti a uno specchio e si toglie la collana, la cui gemma smette di brillare. Lo specchio la mostra com’è davvero: una donna fragile e vecchissima. Si mette a letto.',
        en: 'After the mutiny, Melisandre tells [[davos-seaworth|Davos]] and the brothers guarding [[jon-snow|Jon]]’s body that she saw Jon in the flames, fighting at Winterfell, and they doubt her. Alone in her room, shaken that her visions have led her astray, she undresses before a mirror and takes off her necklace, whose gem stops glowing. The mirror shows her as she truly is: a frail, very old woman. She lies down to sleep.',
      },
    ),
    onScreen(
      [52, 344, 'the-rite'],
      { it: 'Parole sul corpo', en: 'Words over the body' },
      {
        it: 'Melisandre ha ripreso il suo aspetto giovane, ma la sua fede nel Signore della Luce vacilla: ciò che aveva predetto per [[stannis-baratheon|Stannis]] non si è avverato. Quando [[davos-seaworth|Davos]] le chiede se possa riportare in vita [[jon-snow|Jon]], Melisandre ammette di averlo visto fare, ma crede di non esserne capace. Davos le chiede di provarci. Melisandre lava le ferite di Jon, gli brucia i capelli e prega sul corpo in alto valyriano, poi implora nella lingua comune. Non accade nulla, e Melisandre lascia la stanza disperata, senza sapere che Jon si sveglia dopo che lei se n’è andata.',
        en: 'Melisandre has her youthful look back, but her faith in the Lord of Light is shaken: what she foretold for [[stannis-baratheon|Stannis]] has not come true. When [[davos-seaworth|Davos]] asks whether she can bring [[jon-snow|Jon]] back, she admits she has seen it done, but believes she cannot do it herself. Davos asks her to try. She washes Jon’s wounds, burns his hair and prays over him in High Valyrian, then pleads in the Common Tongue. Nothing happens, and she leaves the room in despair, unaware that Jon wakes after she has gone.',
      },
    ),
    onScreen(
      [53, 344],
      { it: 'Una ragione per il ritorno', en: 'A reason for his return' },
      {
        it: 'Melisandre entra, sconvolta dal fatto che [[jon-snow|Jon]] sia vivo. Gli chiede che cosa abbia visto dopo la morte, e Jon risponde di non aver visto nulla. Aggrappata alla speranza, Melisandre dice che il Signore della Luce ha riportato indietro Jon per una ragione: [[stannis-baratheon|Stannis]] non era il Principe Promesso, ma qualcuno deve esserlo. [[davos-seaworth|Davos]] le chiede di lasciarli soli.',
        en: 'Melisandre comes in, shocked that [[jon-snow|Jon]] lives. She asks him what he saw after his death, and he answers that he saw nothing. Clinging to her hope, Melisandre says that the Lord of Light brought Jon back for a reason: [[stannis-baratheon|Stannis]] was not the Prince That Was Promised, but someone must be. [[davos-seaworth|Davos]] asks her to leave them alone.',
      },
    ),
    onScreen(
      [54, 344, 'defeated-in-battle'],
      { it: 'Sconfitto in battaglia', en: 'Defeated in battle' },
      {
        it: 'Melisandre dice a [[davos-seaworth|Davos]] che farà ciò che le ordinerà [[jon-snow|Jon]], perché ora crede che sia lui il Principe Promesso. Davos chiede che ne è stato di [[stannis-baratheon|Stannis]]; Melisandre risponde che è stato sconfitto in battaglia. Quando Davos le chiede di [[shireen-baratheon|Shireen]], non risponde. [[brienne-of-tarth|Brienne]] li interrompe: li riconosce come seguaci di Stannis, e avverte Melisandre che non perdona, perché ha giustiziato Stannis di persona dopo che lui ha confessato di aver ucciso [[renly-baratheon|Renly]] con la magia del sangue.',
        en: 'Melisandre tells [[davos-seaworth|Davos]] that she will do as [[jon-snow|Jon]] commands, for she now believes Jon is the Prince That Was Promised. Davos asks what happened to [[stannis-baratheon|Stannis]]; she says he was defeated in battle. Asked about [[shireen-baratheon|Shireen]], she does not answer. [[brienne-of-tarth|Brienne]] interrupts them, knowing them from Stannis’s camp, and warns Melisandre that she does not forgive: she executed Stannis herself, after he confessed to killing [[renly-baratheon|Renly]] with blood magic.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'Non riportarlo indietro', en: 'Not to bring him back' },
      {
        it: 'Alla vigilia della battaglia, [[jon-snow|Jon]] ordina a Melisandre di non riportarlo in vita se cadrà. Melisandre risponde che ci proverà comunque: non è stato un suo dono a riportarlo indietro, ma quello del Signore della Luce, e solo il dio può decidere il destino di Jon. Si chiede se il Signore della Luce abbia riportato Jon in vita solo perché muoia in questa battaglia. Dopo la vittoria guarda il cortile di Grande Inverno mentre [[davos-seaworth|Davos]] la fissa, con in mano il cervo bruciato di [[shireen-baratheon|Shireen]].',
        en: 'On the eve of the battle, [[jon-snow|Jon]] orders Melisandre not to bring him back if he falls. Melisandre says she will try anyway: it was not her gift but the Lord of Light’s that brought Jon back, and only the god can decide his fate. She wonders whether the Lord of Light returned Jon only to die in this battle. After the victory she looks over the yard of Winterfell while [[davos-seaworth|Davos]] glares at her, holding [[shireen-baratheon|Shireen]]’s burned stag.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Bandita', en: 'Banished' },
      {
        it: 'A Grande Inverno [[davos-seaworth|Davos]] getta ai piedi di Melisandre il cervo bruciato di [[shireen-baratheon|Shireen]]. Melisandre ammette di aver convinto [[stannis-baratheon|Stannis]] a sacrificare la figlia, dice che anche i genitori di Shireen hanno deciso così, e riconosce di essersi sbagliata su Stannis. Dice a [[jon-snow|Jon]] di aver solo seguito il Signore della Luce, che ha riportato in vita Jon, e di poter ancora servire nella guerra contro il [[night-king|Re della Notte]]. Jon le ordina di andare a sud e di non tornare mai più, o la impiccherà come assassina.',
        en: 'At Winterfell, [[davos-seaworth|Davos]] throws [[shireen-baratheon|Shireen]]’s burned stag at Melisandre’s feet. She admits she persuaded [[stannis-baratheon|Stannis]] to sacrifice his daughter, says that Shireen’s parents agreed, and concedes that she was wrong about Stannis. She tells [[jon-snow|Jon]] that she only followed the Lord of Light, who brought Jon back, and that she can still serve in the war against the [[night-king|Night King]]. Jon orders her to ride south and never return, or he will hang her as a murderer.',
      },
    ),
    inBooks(
      [51, 275, 'stanniss-demands'],
      { it: 'Pugnali nel buio', en: 'Daggers in the dark' },
      {
        it: 'Melisandre è accanto a [[stannis-baratheon|Stannis]] quando il re riceve il Lord Comandante [[jon-snow|Jon Snow]] nella Torre del Re. Quando Jon se ne va, Melisandre lo segue. Gli dice di non rifiutare la sua amicizia, perché lo ha visto nelle sue visioni. Sotto la Barriera lo mette in guardia dai nemici alle spalle e dai pugnali nel buio. Jon risponde di sapere di avere nemici tra i Guardiani, e Melisandre gli dice che non sa niente.',
        en: 'Melisandre is at [[stannis-baratheon|Stannis]]’s side when the king meets Lord Commander [[jon-snow|Jon Snow]] in the King’s Tower. When Jon leaves, she follows him out. She tells Jon not to refuse her friendship, for she has seen him in her visions. Beneath the Wall she warns him of foes behind his back and of daggers in the dark. Jon answers that he knows he has enemies in the Watch, and Melisandre tells him that he knows nothing.',
      },
    ),
    inBooks(
      [52, 282, 'arrows-for-the-cage'],
      { it: 'Il vero re', en: 'The true king' },
      {
        it: 'A Castello Nero Melisandre brucia [[mance-rayder|Mance Rayder]] in una gabbia di legno della Foresta Stregata, nonostante il Lord Comandante [[jon-snow|Jon Snow]] abbia supplicato di risparmiarlo. Brucia anche il Corno di Joramun. Poi proclama [[stannis-baratheon|Stannis]] vero re dei bruti, Azor Ahai rinato. Stannis leva una spada splendente, e gran parte dei bruti prigionieri attraversa il cancello e si inginocchia davanti al re.',
        en: 'At Castle Black, Melisandre burns [[mance-rayder|Mance Rayder]] in a cage of wood from the haunted forest, despite the pleas of Lord Commander [[jon-snow|Jon Snow]] to spare him. She burns the Horn of Joramun too. Then she proclaims [[stannis-baratheon|Stannis]] the wildlings’ true king, Azor Ahai reborn. Stannis raises a shining sword, and most of the captive wildlings pass through the gate and kneel to him.',
      },
    ),
    inBooks(
      [54, 300],
      {
        it: 'Una sorella su un cavallo morente',
        en: 'A sister on a dying horse',
      },
      {
        it: 'Melisandre incontra [[jon-snow|Jon]], che sulle prime la scambia per [[ygritte|Ygritte]]. Gli dice di non tormentarsi per le questioni del cuore: nelle fiamme ha visto la sorella di Jon fuggire dalle nozze e cavalcare verso la Barriera su un cavallo morente. Prevede anche che tre degli esploratori mandati da Jon oltre la Barriera moriranno e torneranno senza occhi. Quando i morti torneranno, dice a Jon, lui dovrà prenderle la mano, e lei salverà la sorella di Jon.',
        en: 'Melisandre comes upon [[jon-snow|Jon]], who at first takes her for [[ygritte|Ygritte]]. She tells him not to fret over matters of the heart: in her fires she has seen his sister flee her marriage and ride towards the Wall on a dying horse. She also foresees that three of the rangers Jon has sent out will die and come back without eyes. When the dead men return, she tells Jon, he should take her hand, and she will save his sister.',
      },
    ),
    inBooks(
      [55, 303],
      { it: 'L’incantesimo sciolto', en: 'Lifting the glamour' },
      {
        it: 'Nelle sue stanze Melisandre cerca [[stannis-baratheon|Stannis]] nel fuoco e vede volti senza occhi che piangono sangue; la ragazza sul cavallo morente non riesce più a trovarla. Tiene con sé Devan, il figlio di [[davos-seaworth|Davos]], per risparmiare a Davos la perdita di un altro figlio. Manda a chiamare l’uomo che a Castello Nero tutti credono il [[lord-of-bones|Lord delle Ossa]], e gli chiede di andare a prendere la ragazza; l’uomo pensa che sia a ovest del Lago Lungo. Quando gli esploratori tornano come tre teste infilzate sulle lance, Melisandre porta [[jon-snow|Jon]] nelle sue stanze e scioglie l’incantesimo: l’uomo con le ossa è [[mance-rayder|Mance Rayder]], risparmiato dalle fiamme, e al suo posto è bruciato il Lord delle Ossa.',
        en: 'In her chambers Melisandre searches the fire for [[stannis-baratheon|Stannis]] and sees eyeless faces weeping blood, and she cannot find the girl on the dying horse again. She keeps [[davos-seaworth|Davos]]’s son Devan by her side, to spare Davos the loss of another son. She sends for the man Castle Black takes for the [[lord-of-bones|Lord of Bones]], and asks him to fetch the girl; he guesses she is west of the Long Lake. When the rangers come back as three heads on spears, she brings [[jon-snow|Jon]] to her chambers and lifts the glamour: the man in the bones is [[mance-rayder|Mance Rayder]], spared from the fire, and the Lord of Bones burned in his place.',
      },
    ),
    inBooks(
      [57, 321],
      { it: 'Il fuoco delle nozze', en: 'Fire for a wedding' },
      {
        it: 'Melisandre celebra a Castello Nero le nozze di [[alys-karstark|Alys Karstark]] e [[sigorn|Sigorn]], il nuovo Magnar di Thenn. Chiede a ciascuno dei due di condividere il proprio fuoco con l’altro, e gli sposi saltano insieme un fossato in fiamme. Assistono soltanto pochi confratelli dei Guardiani della notte, la regina [[selyse-baratheon|Selyse]] con gli uomini della regina e i pochi uomini del re che [[stannis-baratheon|Stannis]] ha lasciato indietro. Il matrimonio è un’idea del Lord Comandante [[jon-snow|Jon Snow]].',
        en: 'Melisandre performs the marriage of [[alys-karstark|Alys Karstark]] and [[sigorn|Sigorn]], the new Magnar of Thenn, at Castle Black. She asks each of them to share their fire with the other, and the bride and groom leap together across a burning ditch. Only a few brothers of the Night’s Watch attend, with Queen [[selyse-baratheon|Selyse]], her queen’s men and the few king’s men [[stannis-baratheon|Stannis]] has left behind. The match is Lord Commander [[jon-snow|Jon Snow]]’s plan.',
      },
    ),
    // The seventh stage, Dragonstone (#2765): show-only, ordered at 344.
    onScreen(
      [62, 344],
      { it: 'Il principe promesso', en: 'The prince who was promised' },
      {
        it: 'Melisandre arriva a Roccia del Drago, e [[varys|Varys]] la interroga su come ha servito [[stannis-baratheon|Stannis]]. Melisandre parla a [[daenerys-targaryen|Daenerys]] del principe promesso, che potrebbe essere la regina stessa; [[missandei|Missandei]] spiega che in alto valyriano la parola vale tanto per un principe quanto per una principessa. Quando Daenerys le chiede se ci crede, Melisandre risponde che la profezia può indicare Daenerys, oppure [[jon-snow|Jon Snow]], il Re del Nord, che ha riunito uomini del Nord e bruti contro un nemico condiviso. [[tyrion-lannister|Tyrion]] parla in favore di Jon, e Daenerys lo fa invitare a Roccia del Drago.',
        en: 'Melisandre comes to Dragonstone, and [[varys|Varys]] questions her about her service to [[stannis-baratheon|Stannis]]. She tells [[daenerys-targaryen|Daenerys]] of the prince who was promised, who may be the queen herself; [[missandei|Missandei]] explains that in High Valyrian the word means a prince or a princess alike. Asked whether she believes it, Melisandre answers that the prophecy may point to Daenerys, or to [[jon-snow|Jon Snow]], now King in the North, who has united northerners and wildlings against a shared enemy. [[tyrion-lannister|Tyrion]] speaks up for Jon, and Daenerys has him invited to Dragonstone.',
      },
    ),
    onScreen(
      [63, 344],
      { it: 'In partenza per Volantis', en: 'Bound for Volantis' },
      {
        it: 'Sulla scogliera di Roccia del Drago, [[varys|Varys]] chiede a Melisandre perché non voglia incontrare il Re del Nord. Melisandre risponde che si è separata da [[jon-snow|Jon]] e da [[davos-seaworth|Davos]] in cattivi rapporti, per errori terribili che ha commesso. Ora che ha unito il ghiaccio e il fuoco, dice, smetterà di sussurrare all’orecchio dei re e partirà per Volantis. Varys le consiglia di stare lontana da Westeros per sempre. Melisandre risponde che dovrà tornare ancora una volta, perché è destinata a morire lì, come Varys.',
        en: 'On the cliffs of Dragonstone, [[varys|Varys]] asks Melisandre why she will not meet the King in the North. She answers that she parted badly from [[jon-snow|Jon]] and [[davos-seaworth|Davos]], because of terrible mistakes she made. Her work of uniting ice and fire is done, she says, so she will stop whispering in the ears of kings and leave for Volantis. Varys advises her to stay away from Westeros for good. She answers that she must come back once more, because she is destined to die there, as Varys is.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344, 'before-dawn'],
      { it: 'Prima dell’alba', en: 'Before dawn' },
      {
        it: 'Melisandre arriva a cavallo dal buio fino ai dothraki e chiede a [[jorah-mormont|Jorah]] di far alzare gli arakh ai cavalieri; alla sua preghiera al Signore della Luce, tutte le lame prendono fuoco. Dentro le mura [[davos-seaworth|Davos]] fa per ucciderla, ma Melisandre gli dice di non darsi pena: sarà morta prima dell’alba. Quando il segnale di Davos si perde nella tempesta e le frecce non riescono ad accendere la trincea, Melisandre vi posa le mani e prega finché la trincea non prende fuoco. Nella sala grande, dopo la morte di [[beric-dondarrion|Beric]], dice ad [[arya-stark|Arya]] che il dio aveva riportato in vita Beric per questo, le ricorda gli occhi azzurri e le chiede che cosa si dice al dio della morte. All’alba esce dalle porte, lascia cadere la collana, invecchia e si sgretola in polvere sotto gli occhi di Davos.',
        en: 'Melisandre rides out of the dark to the Dothraki lines and asks [[jorah-mormont|Jorah]] to have the riders raise their arakhs; at her prayer to the Lord of Light, every blade catches fire. Inside the walls [[davos-seaworth|Davos]] comes to kill her, but she tells him not to bother: she will be dead before dawn. When Davos’s signal is lost in the storm and the arrows fail to light the trench, Melisandre lays her hands on it and prays until it bursts into flame. In the great hall, after [[beric-dondarrion|Beric]] dies, she tells [[arya-stark|Arya]] that the god brought Beric back for this, reminds her of the blue eyes, and asks what one says to the god of death. At dawn she walks out of the gates, drops her necklace, turns old, and crumbles to dust as Davos watches.',
      },
    ),
  ],
  'davos-seaworth': [
    inBooks(
      [11, 74],
      { it: 'Il ritorno dell’inviato', en: 'The envoy’s return' },
      {
        it: 'Davos torna di notte a Roccia del Drago: i lord delle Terre della Tempesta non vogliono [[stannis-baratheon|Stannis]] e sono passati con [[renly-baratheon|Renly]]. Sulle scale incontra il maestro [[cressen|Cressen]], che ricorda come Davos, da contrabbandiere, portò cipolle e pesce salato alla guarnigione affamata di Stannis durante un assedio. Stannis lo fece cavaliere e gli accorciò le dita di una mano. Al banchetto è l’unico a offrire un posto a Cressen, e dice che stanno facendo una follia, perché [[melisandre|Melisandre]] ha visto la vittoria nelle sue fiamme. Cressen lascia cadere il veleno proprio nella coppa di Davos. Davos cerca di fermarlo.',
        en: 'Davos returns to Dragonstone in the night: the storm lords will not have [[stannis-baratheon|Stannis]] and have gone over to [[renly-baratheon|Renly]]. On the stairs he meets Maester [[cressen|Cressen]], who recalls how Davos, as a smuggler, brought onions and salt fish to Stannis’s starving garrison during a siege. Stannis knighted him and shortened the fingers of one hand. At the feast he alone offers Cressen a seat, and says they are about fool’s business, because [[melisandre|Melisandre]] has seen victory in her flames. Cressen drops the poison into Davos’s own cup. Davos tries to stop him.',
      },
    ),
    onScreen(
      [11, 84],
      { it: 'Il veleno nella coppa', en: 'The poison in the cup' },
      {
        it: 'Davos guarda bruciare le statue dei Sette accanto al figlio Matthos, che si è convertito al Signore della Luce. Il maestro [[cressen|Cressen]] gli chiede aiuto per allontanare [[stannis-baratheon|Stannis]] da [[melisandre|Melisandre]], ma Davos risponde che non è il momento. Al consiglio esorta Stannis a fare pace con il fratello [[renly-baratheon|Renly]], o ad allearsi con [[robb-stark|Robb Stark]], perché il vero nemico sono i Lannister. Stannis rifiuta. Davos vede Cressen versare qualcosa nella coppa e cerca in silenzio di fermarlo, ma Cressen offre il vino a Melisandre e muore avvelenato.',
        en: 'Davos watches the statues of the Seven burn beside his son Matthos, who has converted to the Lord of Light. Maester [[cressen|Cressen]] asks for his help in turning [[stannis-baratheon|Stannis]] away from [[melisandre|Melisandre]], but Davos answers that this is not the time. At the council he urges Stannis to make peace with his brother [[renly-baratheon|Renly]], or to ally with [[robb-stark|Robb Stark]], since the Lannisters are the true enemy. Stannis refuses. Davos sees Cressen put something in the cup and silently tries to stop him, but Cressen offers the wine to Melisandre and dies of the poison.',
      },
    ),
    onScreen(
      [12, 84],
      { it: 'Un vecchio amico pirata', en: 'An old pirate friend' },
      {
        it: 'Su una spiaggia, Davos e il figlio Matthos incontrano il pirata [[salladhor-saan|Salladhor Saan]], vecchio amico di Davos. Davos gli promette oro e gloria se seguirà [[stannis-baratheon|Stannis]], un comandante provato e l’uomo più onorevole dei Sette Regni. Salladhor vuole anche la regina [[cersei-lannister|Cersei]], e Davos non può prometterla. Alla fine il pirata accetta di salpare con le sue trenta navi. Matthos esorta il padre a imparare a leggere per conoscere i testi del Signore della Luce, ma Davos preferisce avere fede in Stannis. A Stannis dice di conoscere Salladhor da trent’anni, e di non essersi mai fidato di lui.',
        en: 'On a beach, Davos and his son Matthos meet the pirate [[salladhor-saan|Salladhor Saan]], his old friend. Davos promises him gold and glory if he follows [[stannis-baratheon|Stannis]], a proven commander and the most honorable man in the Seven Kingdoms. Salladhor also wants Queen [[cersei-lannister|Cersei]], and Davos cannot promise her. In the end the pirate agrees to sail with his thirty ships. Matthos urges his father to learn to read so he can know the Lord of Light’s holy books, but Davos would rather put his faith in Stannis. He tells Stannis he has known Salladhor for thirty years and never trusted him.',
      },
    ),
    onScreen(
      [14, 116],
      { it: 'La barca nella notte', en: 'The boat in the night' },
      {
        it: 'Davos accompagna [[stannis-baratheon|Stannis]] al colloquio con [[renly-baratheon|Renly]]. Poi Stannis gli ordina di portare di nascosto [[melisandre|Melisandre]] a riva, in una grotta sotto l’accampamento di Renly, senza dirgli perché. Sulla barca lei gli chiede se è un uomo buono, e lui risponde che è un misto di bene e male. Melisandre dice che una cipolla mezza marcia è una cipolla marcia. Nella grotta il passaggio è sbarrato. Lei si apre la veste e si mostra incinta, e Davos, terrorizzato, la guarda partorire un’ombra.',
        en: 'Davos goes with [[stannis-baratheon|Stannis]] to the parley with [[renly-baratheon|Renly]]. Then Stannis orders him to smuggle [[melisandre|Melisandre]] ashore, into a cave beneath Renly’s camp, without telling him why. In the boat she asks whether he is a good man, and he answers that he is a mix of good and bad. Melisandre says that an onion half rotten is a rotten onion. In the cave the way is barred. She opens her robe and shows that she is with child, and Davos, terrified, watches her give birth to a shadow.',
      },
    ),
    onScreen(
      [15, 107],
      { it: 'Il comandante', en: 'The commander' },
      {
        it: 'Dopo la morte di [[renly-baratheon|Renly]], gran parte del suo esercito passa con [[stannis-baratheon|Stannis]], che si prepara ad attaccare Approdo del Re. Davos gli chiede di lasciare [[melisandre|Melisandre]] fuori dalla battaglia, perché si dice che sia lei a comandarlo. Stannis si infuria perché Davos ha parlato della notte nella grotta, ma accetta il consiglio. Poi gli affida il comando della flotta. Davos teme che i vassalli di Stannis non rispetteranno un uomo delle sue origini.',
        en: 'After [[renly-baratheon|Renly]]’s death, most of his army goes over to [[stannis-baratheon|Stannis]], who prepares to attack King’s Landing. Davos asks him to keep [[melisandre|Melisandre]] out of the battle, because men say she is the one in command. Stannis is angry that Davos has spoken of the night in the cave, but takes his advice. Then he gives him command of the fleet. Davos fears that Stannis’s bannermen will not respect a man of his birth.',
      },
    ),
    onScreen(
      [18, 128],
      { it: 'Un’offerta inattesa', en: 'An unexpected offer' },
      {
        it: 'La flotta risale la costa, e Davos calcola che manca un giorno di navigazione ad Approdo del Re. [[stannis-baratheon|Stannis]] gli dice di ammirare la sua lealtà e la sua onestà. Ricorda l’assedio di Capo Tempesta: la guarnigione era ridotta a mangiare topi quando Davos forzò il blocco con una nave carica di cipolle, patate, pesce e un po’ di manzo. Poi gli dice che, una volta preso il Trono di Spade, Davos sarà il suo Primo Cavaliere. Davos ne resta sorpreso.',
        en: 'The fleet sails up the coast, and Davos reckons they are a day’s sail from King’s Landing. [[stannis-baratheon|Stannis]] tells him he admires his loyalty and his honesty. He recalls the siege of Storm’s End: the garrison was down to eating rats when Davos ran the blockade with a ship full of onions, potatoes, fish and some beef. Then he tells him that once he takes the Iron Throne, Davos will be his Hand. Davos is taken by surprise.',
      },
    ),
    onScreen(
      [19, 132],
      { it: 'La trappola nella baia', en: 'The trap in the bay' },
      {
        it: 'Di notte la flotta di Davos entra nella baia davanti ad Approdo del Re. Il piano è distruggere la flotta reale e sbarcare sotto le mura, ma la flotta reale non c’è: da sola, una nave perde altofuoco nell’acqua. Davos capisce troppo tardi che è una trappola e grida alle navi di allontanarsi. Al segnale di [[tyrion-lannister|Tyrion]], [[bronn|Bronn]] scocca una freccia infuocata. L’esplosione distrugge l’avanguardia della flotta e la nave di Davos, e uccide suo figlio [[matthos-seaworth|Matthos]]. Lo scoppio sbalza Davos fuori bordo.',
        en: 'At night Davos’s fleet sweeps into the bay before King’s Landing. The plan is to destroy the royal fleet and land under the walls, but the royal fleet is not there: a lone ship is leaking wildfire into the water. Davos sees too late that it is a trap and shouts at the ships to turn away. At [[tyrion-lannister|Tyrion]]’s signal, [[bronn|Bronn]] looses a flaming arrow. The explosion destroys the vanguard of the fleet and Davos’s ship, and kills his son [[matthos-seaworth|Matthos]]. The blast throws Davos overboard.',
      },
    ),
    inBooks(
      [12, 84],
      { it: 'Il suo dio è il re', en: 'His god is the king' },
      {
        it: 'Davos guarda bruciare i Sette con i suoi figli. In una locanda del porto trova il pirata di Lys [[salladhor-saan|Salladhor Saan]], suo socio dai tempi del contrabbando, che lui stesso ha portato dalla parte di [[stannis-baratheon|Stannis]]. Salladhor vuole oro, non parole, e dice che la spada di Stannis non è la vera Portatrice di Luce. Quando gli chiede quale sia il suo dio, Davos risponde che è re Stannis. Di sera Stannis gli fa leggere la lettera con cui rivendica il trono, e Davos ammette di non saper leggere. Il re gli ordina di portarla verso nord fino a Porto Bianco.',
        en: 'Davos watches the Seven burn with his sons. At an inn in the port he finds the Lysene pirate [[salladhor-saan|Salladhor Saan]], his partner from his smuggling days, whom he himself brought over to [[stannis-baratheon|Stannis]]. Salladhor wants gold, not words, and says Stannis’s sword is not the true Lightbringer. When Salladhor asks who his god is, Davos answers that it is King Stannis. That evening Stannis has him look at the letter claiming the throne, and Davos admits he cannot read. The king orders him to carry it north as far as White Harbor.',
      },
    ),
    inBooks(
      [14, 116],
      { it: 'La nascita dell’ombra', en: 'The birth of the shadow' },
      {
        it: 'Davos torna alla flotta dopo aver portato il messaggio del re in tutto il regno. Al colloquio davanti a Capo Tempesta ser [[cortnay-penrose|Cortnay Penrose]] rifiuta di cedere, e Davos dice a [[stannis-baratheon|Stannis]] che rispetta Cortnay, perché ha mantenuto la sua fede. Gli consiglia di colpire subito Approdo del Re, ma Stannis gli ordina di portare [[melisandre|Melisandre]] in barca sotto il castello, come fece durante l’assedio di quindici anni prima. Sulla barca Davos la chiama bugiarda. Sotto le mura la vede partorire un’ombra, e riconosce l’ombra e l’uomo che la proietta.',
        en: 'Davos returns to the fleet after carrying the king’s message across the realm. At the parley before Storm’s End Ser [[cortnay-penrose|Cortnay Penrose]] refuses to yield, and Davos tells [[stannis-baratheon|Stannis]] he respects Cortnay, who kept his faith. He advises him to strike at King’s Landing at once, but Stannis orders him to take [[melisandre|Melisandre]] by boat beneath the castle, as he did during the siege some fifteen years before. In the boat Davos calls her a liar. Beneath the walls he watches her give birth to a shadow, and recognizes the shadow and the man who cast it.',
      },
    ),
    inBooks(
      [19, 132],
      { it: 'La bocca dell’inferno', en: 'The mouth of hell' },
      {
        it: 'La Black Betha di Davos è nella seconda linea, sul fianco destro, quando la flotta di [[stannis-baratheon|Stannis]] entra nella Baia delle Acque Nere. Davos disapprova l’attacco impetuoso di ser Imry Florent, che la comanda. Vede la catena tra le due torri alla foce del fiume, ma non è alzata. Nel fiume combattono le flotte dei due re, finché una nave non sperona una chiatta piena di altofuoco. L’esplosione distrugge la Black Betha e uccide suo figlio [[matthos-seaworth|Matthos]], e Davos finisce in acqua. Mentre i relitti scendono verso la baia, la catena si alza e chiude il fiume.',
        en: 'Davos’s Black Betha is in the second line, on the right wing, when [[stannis-baratheon|Stannis]]’s fleet enters Blackwater Bay. Davos disapproves of the headlong attack of Ser Imry Florent, who commands it. He sees the chain between the two towers at the river’s mouth, but it is not raised. The two kings’ fleets fight in the river until a ship rams a barge full of wildfire. The explosion destroys the Black Betha and kills his son [[matthos-seaworth|Matthos]], and Davos goes into the water. As the wrecks drift toward the bay, the chain rises and closes the river.',
      },
    ),
    onScreen(
      [21, 154],
      {
        it: 'Un coltello per la sacerdotessa',
        en: 'A knife for the priestess',
      },
      {
        it: '[[salladhor-saan|Salladhor Saan]] ripesca Davos dal mare dopo le Acque Nere. Davos piange il figlio [[matthos-seaworth|Matthos]], e inorridisce quando scopre che [[melisandre|Melisandre]] fa bruciare vivo chiunque parli contro di lei. Convince Salladhor a portarlo a Roccia del Drago. Lì trova [[stannis-baratheon|Stannis]] abbattuto, solo con lei nella sala della Tavola dipinta. Davos la chiama sua nemica e la condanna per i sacrifici. Lei risponde che è stato lui a convincere Stannis a tenerla lontana dalla battaglia, e che gli uomini bruciati, suo figlio compreso, pesano su Davos. Davos le punta contro un coltello e le guardie lo bloccano. Stannis lo fa gettare in cella, mentre Davos grida che lei li porterà tutti alla rovina.',
        en: '[[salladhor-saan|Salladhor Saan]] pulls Davos from the sea after the Blackwater. Grieving for his son [[matthos-seaworth|Matthos]], Davos is horrified to learn that [[melisandre|Melisandre]] has had anyone who speaks against her burned alive. He talks Salladhor into taking him to Dragonstone. There he finds [[stannis-baratheon|Stannis]] despondent, alone with her in the chamber of the Painted Table. Davos calls her his enemy and condemns her sacrifices. She answers that it was he who urged Stannis to keep her from the battle, and that the men who burned there, his son among them, are on Davos. Davos draws a knife on her, and the guards seize him. Stannis has him thrown in the dungeon, while Davos shouts that she will lead them all to ruin.',
      },
    ),
    onScreen(
      [25, 198],
      { it: 'Lezioni in cella', en: 'Lessons in a cell' },
      {
        it: 'Una notte la principessa [[shireen-baratheon|Shireen]] scende di nascosto alla cella di Davos, mentre è di turno il carceriere grasso che beve e si addormenta. Gli chiede se è un traditore, e lui risponde di sì: ha disobbedito al padre di lei. A lei non importa, è suo amico. Gli ha portato un libro su Aegon il Conquistatore e i suoi draghi, ma Davos ammette di non saper leggere. Shireen si offre di insegnarglielo, scendendo da lui quando è di turno lo stesso carceriere. Davos dice che non possono, ma lei chiede cosa potrebbero mai fare le guardie: rinchiuderli in cella? Ridono piano, e Shireen comincia a leggergli il libro.',
        en: 'One night Princess [[shireen-baratheon|Shireen]] sneaks down to Davos’s cell, while the fat guard who drinks and sleeps through his watch is on duty. She asks whether he is a traitor, and he says he is: he disobeyed her father. She does not care; he is her friend. She has brought him a book about Aegon the Conqueror and his dragons, but Davos admits that he cannot read. Shireen offers to teach him, coming down whenever the same guard is on duty. Davos says they cannot, but she asks what the guards could do to them: lock them in cells? They laugh quietly, and Shireen starts reading the book to him.',
      },
    ),
    onScreen(
      [28, 180],
      { it: 'Libero sulla parola', en: 'Free on his word' },
      {
        it: 'Davos ha imparato a leggere quando [[stannis-baratheon|Stannis]] scende nella sua cella. Il re gli dice che [[melisandre|Melisandre]] intende sacrificare [[gendry|Gendry]], bastardo di suo fratello. Davos protesta che il ragazzo non gli ha mai fatto alcun torto, e capisce che Stannis è venuto da lui perché una parte di Stannis sa che è sbagliato. Stannis ha visto una grande battaglia nella neve, e gli chiede come possa dubitare dopo l’ombra che ha visto. Lo libera, se promette di non alzare mai più la mano contro Melisandre. Poi lo porta nella stanza di Gendry, dove Melisandre ha messo le sanguisughe addosso al ragazzo per mostrare il potere nel sangue di un re. Stannis le getta nel fuoco, nominando Robb Stark, Balon Greyjoy e Joffrey.',
        en: 'Davos has learned to read by the time [[stannis-baratheon|Stannis]] comes to his cell. The king tells him that [[melisandre|Melisandre]] means to sacrifice [[gendry|Gendry]], his brother’s bastard. Davos protests that the boy has never done him any wrong, and sees that Stannis has come to him because part of Stannis knows it is wrong. Stannis has seen a great battle in the snow, and asks how Davos can doubt after the shadow he saw. He frees Davos on his promise never again to raise a hand against Melisandre. Then he takes him to Gendry’s room, where Melisandre has put leeches on the boy to show the power in a king’s blood. Stannis throws them into the fire, naming Robb Stark, Balon Greyjoy and Joffrey.',
      },
    ),
    onScreen(
      [30, 207],
      { it: 'Una barca per Gendry', en: 'A rowboat for Gendry' },
      {
        it: 'Ora che sa leggere, Davos esamina la corrispondenza del re invece di leggere altre storie su Aegon con [[shireen-baratheon|Shireen]], e trova una lettera del maestro [[aemon|Aemon]] dei Guardiani della notte. [[robb-stark|Robb Stark]] è stato ucciso, e i corni annunciano che [[melisandre|Melisandre]] sta per sacrificare [[gendry|Gendry]]. Davos discute di nuovo con [[stannis-baratheon|Stannis]], senza convincerlo, e allora Davos libera il ragazzo da sé, con una barca a remi e la strada per Approdo del Re. Stannis condanna Davos a morte. Davos gli mostra la lettera: il Lord Comandante è morto, e [[samwell-tarly|Samwell Tarly]] ha visto l’esercito degli Estranei. Aiutare i Guardiani è dovere del re, e lui avrà bisogno di Davos per radunare uomini. Melisandre brucia la lettera e conferma che Davos ha una parte da svolgere. Stannis ride del senso dell’umorismo del Signore della Luce.',
        en: 'Now that he can read, Davos goes through the king’s letters instead of reading more about Aegon with [[shireen-baratheon|Shireen]], and finds one from Maester [[aemon|Aemon]] of the Night’s Watch. [[robb-stark|Robb Stark]] has been killed, and horns announce that [[melisandre|Melisandre]] is about to sacrifice [[gendry|Gendry]]. Davos argues with [[stannis-baratheon|Stannis]] again and fails, so Davos frees the boy himself, with a rowboat and the way to King’s Landing. Stannis sentences Davos to death. Davos shows him the letter: the Lord Commander is dead, and [[samwell-tarly|Samwell Tarly]] has seen the army of the White Walkers. Helping the Watch is the king’s duty, and he will need Davos to rally men. Melisandre burns the letter and agrees that Davos has a part to play. Stannis laughs at the Lord of Light’s sense of humor.',
      },
    ),
    inBooks(
      [21, 149],
      { it: 'Uno scoglio nella baia', en: 'A rock in the bay' },
      {
        it: 'Davos è approdato su un isolotto tra le lance del re dei tritoni, nella Baia delle Acque Nere. Vive di acqua piovana e di minuscoli granchi, e ricorda di aver nuotato sotto la catena e l’altofuoco. Piange quattro dei suoi figli perduti nella battaglia, e pensa di morire lì. Il sacchetto con le ossa delle sue dita è sparito. Prega la Madre, prima accusando [[melisandre|Melisandre]] di aver bruciato i Sette, poi se stesso per non aver fatto nulla. Quando avvista una vela su uno scafo a strisce, che prende per una delle navi di Lys di [[salladhor-saan|Salladhor Saan]], si arrampica sullo scoglio e chiama. Arriva una barca, e gli uomini a bordo gli chiedono quale re serve. Lui risponde [[stannis-baratheon|Stannis]], e loro dicono di servirlo anche loro.',
        en: 'Davos has washed up on a small island among the spears of the merling king in Blackwater Bay. He lives on rainwater and tiny crabs, and remembers swimming beneath the chain and the wildfire. He grieves for four of his sons, lost in the battle, and thinks of dying there. The pouch with his finger bones is gone. He prays to the Mother, first blaming [[melisandre|Melisandre]] for burning the Seven, then himself for doing nothing. When he sees a sail on a striped hull, which he takes for one of [[salladhor-saan|Salladhor Saan]]’s ships from Lys, he climbs his rock and calls out. A boat comes, and the men in it ask which king he serves. He says [[stannis-baratheon|Stannis]], and they say they serve him too.',
      },
    ),
    inBooks(
      [25, 154],
      { it: 'Arrestato in giardino', en: 'Arrested in the garden' },
      {
        it: 'Davos torna a Roccia del Drago su una galea il cui capitano gli ha raccontato la sconfitta e gli ha regalato un pugnale, con cui Davos vuole uccidere [[melisandre|Melisandre]]. Al porto [[salladhor-saan|Salladhor Saan]] gli dice che Dale e Allard, figli di Davos, sono morti, mentre Devan è vivo. Salladhor gli offre una nave e cerca di dissuaderlo: la regina e Melisandre hanno bruciato come traditori un lord e i figli di un cavaliere. Davos però non vuole lasciare [[stannis-baratheon|Stannis]]. Mentre aspetta in giardino, vede [[shireen-baratheon|Shireen]] giocare con il giullare di lei e con un ragazzo che ha l’aspetto del defunto re Robert. Il ragazzo dice che suo zio Stannis non avrebbe mai dovuto tagliare le dita a Davos. Poi arriva lo zio della regina con gli uomini della regina, e arresta Davos per aver tramato contro la vita di Melisandre.',
        en: 'Davos sails back to Dragonstone on a galley whose captain has told him of the defeat and given him a dagger, with which Davos means to kill [[melisandre|Melisandre]]. In the harbor [[salladhor-saan|Salladhor Saan]] tells him that Davos’s sons Dale and Allard are dead, though Devan lives. Salladhor offers him a ship and tries to talk him out of his plan: the queen and Melisandre have burned a lord and a knight’s sons as traitors. But Davos will not leave [[stannis-baratheon|Stannis]]. At the castle, waiting in the garden, he sees [[shireen-baratheon|Shireen]] playing with her fool and a boy who has the late King Robert’s looks. The boy says his uncle Stannis should never have cut off Davos’s fingers. Then the queen’s uncle comes with the queen’s men and arrests Davos for plotting to kill Melisandre.',
      },
    ),
    inBooks(
      [25, 169],
      { it: 'Un compagno di cella', en: 'A cellmate' },
      {
        it: 'Nelle segrete di Roccia del Drago Davos si ammala di tosse e di febbre, e un maestro lo cura. [[melisandre|Melisandre]] va a trovarlo: nelle fiamme ha visto che voleva ucciderla, e lui lo ammette, accusandola della morte dei suoi figli. Lei gli parla della guerra senza fine del suo dio contro il Grande Altro, e di Azor Ahai, che crede sia [[stannis-baratheon|Stannis]], e gli dice che servirà di nuovo il Signore della Luce. Più tardi lo zio della regina getta nella cella di Davos il proprio fratello, il Primo Cavaliere del re. Il Primo Cavaliere ha scritto a [[tywin-lannister|Tywin Lannister]] offrendo la pace: Stannis si piegherebbe a Joffrey, e [[shireen-baratheon|Shireen]] sposerebbe [[tommen-baratheon|Tommen]]. Davos gli risponde che Stannis preferirebbe morire da re, e che non darebbe mai sua figlia a un figlio dell’incesto.',
        en: 'In a dungeon beneath Dragonstone, Davos falls ill with a cough and fever, and a maester nurses him back to health. [[melisandre|Melisandre]] visits him: she saw in her flames that he meant to kill her, and he admits it, blaming her for the deaths of his sons. She speaks of her god’s endless war with the Great Other, and of Azor Ahai, whom she believes [[stannis-baratheon|Stannis]] to be, and tells him he will serve the Lord of Light again. Later the queen’s uncle throws his own brother, the king’s Hand, into Davos’s cell. The Hand has written to [[tywin-lannister|Tywin Lannister]] offering peace: Stannis would bend the knee to Joffrey, and [[shireen-baratheon|Shireen]] would marry [[tommen-baratheon|Tommen]]. Davos tells him Stannis would rather die a king, and would never give his daughter to a child of incest.',
      },
    ),
    inBooks(
      [28, 180],
      { it: 'Primo Cavaliere del re', en: 'Hand of the King' },
      {
        it: '[[axell-florent|Axell Florent]] porta Davos su dalle segrete, prendendo la torcia e lasciando il fratello [[alester-florent|Alester]] al buio. In privato gli dice di aver visto nelle fiamme la vittoria di [[stannis-baratheon|Stannis]], e che farà uccidere Davos se questi non lo aiuterà a diventare Primo Cavaliere. Stannis proclama che Alester morirà per tradimento, e su suo ordine Axell espone il proprio piano per attaccare l’isola di un lord che si è piegato a Joffrey. Davos lo definisce una follia, e Stannis congeda Axell. Poi nomina Davos lord, ammiraglio del Mare Stretto e Primo Cavaliere del re. [[melisandre|Melisandre]] parla della grande battaglia contro il freddo e la notte senza fine, e chiede a Stannis di bruciare [[edric-storm|Edric Storm]]. Lui rifiuta, e brucia invece tre sanguisughe piene del sangue del ragazzo.',
        en: '[[axell-florent|Axell Florent]] brings Davos up from the dungeon, taking the torch and leaving his brother [[alester-florent|Alester]] in the dark. In private he tells Davos he has seen [[stannis-baratheon|Stannis]]’s victory in the flames, and that Axell will have Davos killed if he does not help Axell become Hand. Stannis proclaims that Alester will die for treason, and at his bidding Axell lays out his own plan to attack the island of a lord who has bent the knee to Joffrey. Davos calls it a folly, and Stannis sends Axell out. Then he makes Davos a lord, admiral of the narrow sea and Hand of the King. [[melisandre|Melisandre]] speaks of the great battle against the cold and the night that never ends, and asks Stannis to burn [[edric-storm|Edric Storm]]. He refuses, and burns three leeches full of the boy’s blood instead.',
      },
    ),
    onScreen(
      [36, 281],
      { it: 'L’oro di Braavos', en: 'Gold from Braavos' },
      {
        it: 'Mentre impara a leggere con la principessa [[shireen-baratheon|Shireen]], Davos ha pensato alla Banca di Ferro di Braavos. Lui e [[stannis-baratheon|Stannis]] vanno a Braavos a chiedere oro. Quando il rappresentante della banca rifiuta, Davos insiste e fa notare che appoggiare Stannis è per la banca la speranza migliore di riavere l’oro prestato a [[tywin-lannister|Tywin Lannister]]. La banca accetta di fare il prestito. Con quell’oro Davos riconquista alla causa di Stannis il proprio vecchio amico [[salladhor-saan|Salladhor Saan]], il pirata.',
        en: 'Learning to read with Princess [[shireen-baratheon|Shireen]], Davos has thought of the Iron Bank of Braavos. Davos and [[stannis-baratheon|Stannis]] go to Braavos to ask for gold. When the bank’s representative refuses, Davos pleads with him and points out that backing Stannis is the bank’s best hope of recovering the gold it lent to [[tywin-lannister|Tywin Lannister]]. The bank agrees to lend. Davos uses the gold to win back his old friend [[salladhor-saan|Salladhor Saan]], the pirate, for Stannis’s cause.',
      },
    ),
    inBooks(
      [33, 207],
      { it: 'Una lettera letta ad alta voce', en: 'A letter read aloud' },
      {
        it: 'Davanti a [[stannis-baratheon|Stannis]], Davos chiede a [[melisandre|Melisandre]] perché le serva la vita di [[edric-storm|Edric Storm]] per risvegliare un drago di pietra, e le fa notare che i re maledetti dalle sue sanguisughe sono morti per altre mani. Maestro Pylos, che insegna a Davos a leggere, gli mostra una lettera della Barriera che avverte che i bruti potrebbero conquistarla; Stannis non l’ha mai vista. Da Primo Cavaliere, Davos fa partire Edric su una delle navi di [[salladhor-saan|Salladhor]]. Poi annuncia a Stannis che [[joffrey-baratheon|Joffrey]] è morto e che Edric è partito. Quando Stannis sguaina la spada contro Davos, Davos comincia a leggere la lettera ad alta voce.',
        en: 'Before [[stannis-baratheon|Stannis]], Davos asks [[melisandre|Melisandre]] why she needs [[edric-storm|Edric Storm]]’s life to wake a stone dragon, and points out that the kings her leeches cursed died by other hands. Maester Pylos, who is teaching Davos to read, shows him a letter from the Wall, warning that the wildlings may take it; Stannis has never seen it. As the King’s Hand, Davos sends Edric away on one of [[salladhor-saan|Salladhor]]’s ships. Then Davos tells Stannis that [[joffrey-baratheon|Joffrey]] is dead and that Edric has been sent away. When Stannis draws his sword on Davos, Davos begins to read out the letter.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [43, 279],
      { it: 'Un verso del giuramento', en: 'A line of the oath' },
      {
        it: 'Mentre si prepara ad andarsene con [[stannis-baratheon|Stannis]], che non è riuscito a convincere il nuovo Lord Comandante, Davos chiede a [[jon-snow|Jon Snow]] di riflettere su un verso vicino alla fine del giuramento dei Guardiani della notte: che i Guardiani sono lo scudo che protegge i regni degli uomini. Davos fa recitare il giuramento a [[olly|Olly]], l’attendente di Jon, e lo ferma a quel verso, che potrebbe voler dire qualcosa di più che difendere i Sette Regni da ciò che c’è oltre la Barriera. Poi assicura a Jon che Stannis gli dà consigli perché il re ha preso Jon in simpatia.',
        en: 'Getting ready to leave with [[stannis-baratheon|Stannis]], who has failed to win over the new Lord Commander, Davos asks [[jon-snow|Jon Snow]] to think about a line near the end of the Night’s Watch oath: that the Watch is the shield that guards the realms of men. Davos has [[olly|Olly]], Jon’s steward, recite the oath and stops him at that line, which may mean more than guarding the Seven Kingdoms from what lies beyond the Wall. He also assures Jon that Stannis gives him advice because the king has taken a liking to him.',
      },
    ),
    onScreen(
      [45, 314, 'orders-to-march'],
      { it: 'Senza aspettare', en: 'No waiting' },
      {
        it: '[[stannis-baratheon|Stannis]] dice a Davos che il mattino dopo marceranno su Grande Inverno. Davos propone di aspettare che [[jon-snow|Jon Snow]] torni con i bruti, ma Stannis rifiuta, perché ogni ritardo favorisce i Bolton. Stannis vuole anche portare con sé [[selyse-baratheon|Selyse]] e [[shireen-baratheon|Shireen]], perché non crede che alla Barriera, circondate da criminali, sarebbero al sicuro. Il mattino dopo l’esercito parte da Castello Nero verso Grande Inverno, con Stannis e [[melisandre|Melisandre]] alla testa.',
        en: '[[stannis-baratheon|Stannis]] tells Davos that they will march on Winterfell the next morning. Davos suggests waiting until [[jon-snow|Jon Snow]] comes back with the wildlings, but Stannis refuses, because any delay helps the Boltons. Stannis also means to take [[selyse-baratheon|Selyse]] and [[shireen-baratheon|Shireen]] with them, since he does not think they will be safe at the Wall, surrounded by criminals. The next morning the army sets out from Castle Black for Winterfell, with Stannis and [[melisandre|Melisandre]] at its head.',
      },
    ),
    onScreen(
      [47, 314],
      { it: 'Bloccati dalla neve', en: 'Snowbound' },
      {
        it: 'L’esercito di [[stannis-baratheon|Stannis]] si accampa in una violenta tempesta di neve sulla strada per Grande Inverno. Davos dice a Stannis che nella notte sono morti quaranta cavalli e che altri moriranno prima del tramonto, e che una compagnia di mercenari è fuggita col buio. Con così poco cibo, dice Davos, dovrebbero tornare a Castello Nero e aspettare che il tempo migliori. Stannis rifiuta: non vuole essere ricordato come il re che fuggì, e a Castello Nero l’inverno potrebbe bloccarli per anni mentre i Bolton si rafforzano. Non vedendo modo di fargli cambiare idea, Davos se ne va.',
        en: '[[stannis-baratheon|Stannis]]’s army makes camp in a violent snowstorm on the road to Winterfell. Davos tells Stannis that forty horses died in the night and more will die by sunset, and that a company of sellswords has fled in the dark. With too little food, Davos says, they should go back to Castle Black and wait out the weather. Stannis refuses: he will not be known as the king who ran, and at Castle Black winter could trap them for years while the Boltons grow stronger. Seeing no way to change Stannis’s mind, Davos leaves.',
      },
    ),
    onScreen(
      [49, 344],
      { it: 'Un cervo intagliato', en: 'A carved stag' },
      {
        it: 'Nella notte [[ramsay-snow|Ramsay]] e venti uomini fanno irruzione nell’accampamento di [[stannis-baratheon|Stannis]] e bruciano gran parte delle provviste e delle macchine d’assedio; muoiono centinaia di cavalli. Davos dice a Stannis che non hanno cibo a sufficienza né per tornare a Castello Nero né per arrivare a Grande Inverno. Stannis ordina a Davos di tornare a Castello Nero a chiedere provviste a [[jon-snow|Jon Snow]], e non vuole mandare un messaggero al suo posto. Prima di partire Davos va da [[shireen-baratheon|Shireen]] e le regala un cervo di legno che ha intagliato. Le dice che insegnandogli a leggere lei lo ha aiutato a fare ciò che suo figlio [[matthos-seaworth|Matthos]], morto in guerra, aveva sempre voluto.',
        en: 'In the night [[ramsay-snow|Ramsay]] and twenty men raid [[stannis-baratheon|Stannis]]’s camp and burn much of the food and the siege engines; hundreds of horses die. Davos tells Stannis they have food enough neither to go back to Castle Black nor to reach Winterfell. Stannis orders Davos back to Castle Black to ask [[jon-snow|Jon Snow]] for supplies, and will not send a messenger instead. Before leaving, Davos visits [[shireen-baratheon|Shireen]] and gives her a wooden stag he has carved. He tells her that by teaching him to read she helped him do what his son [[matthos-seaworth|Matthos]], who died in the war, always wanted.',
      },
    ),
    onScreen(
      [50, 341],
      { it: 'Di ritorno a Castello Nero', en: 'Back at Castle Black' },
      {
        it: 'Rimandato a Castello Nero da [[stannis-baratheon|Stannis]], Davos insiste perché [[jon-snow|Jon Snow]] chieda ai bruti di combattere per Stannis. Jon rifiuta: i bruti non si schiererebbero con Stannis, e non è la loro guerra. Poi entrambi restano sconvolti nel vedere [[melisandre|Melisandre]] tornare alla Barriera, muta e abbattuta. Davos le chiede notizie e domanda di [[shireen-baratheon|Shireen]], ma Melisandre non dice niente. Dopo aver visto il vuoto nei suoi occhi, Davos la lascia andare.',
        en: 'Sent back to Castle Black by [[stannis-baratheon|Stannis]], Davos urges [[jon-snow|Jon Snow]] to ask the wildlings to fight for Stannis. Jon refuses: the wildlings would not side with Stannis, and it is not their fight. Then both are shocked to see [[melisandre|Melisandre]] ride back to the Wall, speechless and despondent. Davos presses her for news and asks after [[shireen-baratheon|Shireen]], but Melisandre says nothing. After seeing the empty look in her eyes, Davos lets her go.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    onScreen(
      [51, 344],
      { it: 'Montone per il viaggio', en: 'Mutton for the road' },
      {
        it: 'Richiamato dagli ululati di [[ghost-direwolf|Spettro]], Davos trova il corpo di [[jon-snow|Jon]] nella neve di Castello Nero e, con [[eddison-tollett|Edd]] e pochi confratelli leali, lo porta al riparo. Davos fa liberare Spettro da Edd, e [[melisandre|Melisandre]] dice di aver visto Jon nelle fiamme, a combattere a Grande Inverno. Poi Davos ricorda ai confratelli che i bruti devono la vita a Jon, ed Edd esce di nascosto a chiamarli. Attraverso la porta sbarrata, [[alliser-thorne|Alliser Thorne]] offre a Davos un cavallo e un passaggio sicuro verso sud se si arrenderanno entro il tramonto, e Davos chiede, beffardo, del montone per il viaggio.',
        en: 'Drawn by [[ghost-direwolf|Ghost]]’s howling, Davos finds [[jon-snow|Jon]]’s body in the snow at Castle Black, and with [[eddison-tollett|Edd]] and a few loyal brothers carries it inside. Davos has Edd bring Ghost in, and [[melisandre|Melisandre]] says she saw Jon in the flames, fighting at Winterfell. Davos then reminds the brothers that the wildlings owe Jon their lives, and Edd slips out to fetch them. Through the barred door, [[alliser-thorne|Alliser Thorne]] offers Davos a horse and safe passage south if they surrender by sundown, and Davos mockingly asks for mutton for the road.',
      },
    ),
    onScreen(
      [52, 341],
      { it: 'Chiederle di provare', en: 'Ask her to try' },
      {
        it: 'Al calar della notte Davos respinge l’ultimo ultimatum di [[alliser-thorne|Alliser Thorne]] sguainando la spada di [[jon-snow|Jon]], Lungo Artiglio, e gli ammutinati cominciano a sfondare la porta. Poi [[eddison-tollett|Edd]] torna con [[tormund|Tormund]] e i bruti, e gli ammutinati si arrendono. Davos va da [[melisandre|Melisandre]], che ha perso la fede dopo la caduta di [[stannis-baratheon|Stannis]]. Melisandre ammette di aver visto riportare in vita dei morti, ma dice di non poterlo fare. Davos le chiede solo di provarci, e lei accetta. Quando il rito sembra fallire, Davos è l’ultimo a lasciare il corpo di Jon.',
        en: 'At nightfall Davos refuses [[alliser-thorne|Alliser Thorne]]’s last ultimatum, drawing [[jon-snow|Jon]]’s sword Longclaw, and the mutineers begin to batter the door. Then [[eddison-tollett|Edd]] returns with [[tormund|Tormund]] and the wildlings, and the mutineers surrender. Davos goes to [[melisandre|Melisandre]], who has lost her faith since [[stannis-baratheon|Stannis]] fell. She admits that she has seen the dead brought back, but says she cannot do it. Davos asks her simply to try, and she agrees. When her rite seems to fail, Davos is the last to leave Jon’s body.',
      },
    ),
    onScreen(
      [53, 344],
      { it: 'Continuare a combattere', en: 'Go on fighting' },
      {
        it: 'Sentendo un rumore, Davos torna nella stanza, trova [[jon-snow|Jon]] vivo e lo aiuta ad alzarsi. Chiede a [[melisandre|Melisandre]] di lasciarli soli. Jon dice di aver cercato di fare la cosa giusta e di essere stato ucciso per questo, e non sa perché sia tornato. Davos gli risponde che non importa: conta continuare a combattere finché si può. Quando Jon dice di aver fallito, Davos risponde che deve andare e riprovarci.',
        en: 'Hearing a noise, Davos comes back into the room, finds [[jon-snow|Jon]] alive and helps him up. He asks [[melisandre|Melisandre]] to leave them. Jon says he tried to do what was right and was murdered for it, and does not know why he has come back. Davos tells him that it does not matter: what matters is to keep fighting for as long as he can. When Jon says that he has failed, Davos answers that he should go and try again.',
      },
    ),
    onScreen(
      [54, 344, 'defeated-in-battle'],
      { it: 'La dama di Tarth', en: 'The lady of Tarth' },
      {
        it: 'Davos chiede a [[melisandre|Melisandre]] se resterà a Castello Nero; lei risponde che farà ciò che le ordinerà [[jon-snow|Jon]], che ora chiama il Principe Promesso. Racconta a Davos che [[stannis-baratheon|Stannis]] è stato sconfitto, ma non vuole parlare di [[shireen-baratheon|Shireen]]. Poi [[brienne-of-tarth|Brienne]], appena arrivata con [[sansa-stark|Sansa]], li riconosce entrambi. Ancora addolorata per [[renly-baratheon|Renly]], Brienne dice loro che non perdona, e che ha giustiziato Stannis con le proprie mani dopo che lui ha ammesso di aver ucciso Renly con la magia del sangue.',
        en: 'Davos asks [[melisandre|Melisandre]] whether she will stay at Castle Black; she answers that she will serve [[jon-snow|Jon]], whom she now calls the Prince That Was Promised. She tells Davos that [[stannis-baratheon|Stannis]] was defeated, but will not speak of [[shireen-baratheon|Shireen]]. Then [[brienne-of-tarth|Brienne]], newly arrived with [[sansa-stark|Sansa]], recognises them both. Still grieving for [[renly-baratheon|Renly]], Brienne tells them that she does not forgive, and that she executed Stannis herself after he admitted killing Renly with blood magic.',
      },
    ),
    onScreen(
      [55, 307],
      { it: 'Al servizio di Jon', en: 'In Jon’s service' },
      {
        it: 'A Castello Nero Davos siede al consiglio di guerra che [[jon-snow|Jon]] riunisce con [[sansa-stark|Sansa]], [[tormund|Tormund]], [[brienne-of-tarth|Brienne]], [[podrick-payne|Podrick]], [[melisandre|Melisandre]] ed [[eddison-tollett|Edd]]. Poiché i Karstark e gli Umber si sono schierati con [[ramsay-snow|Ramsay]], Jon elenca le casate minori che possono radunare. Poi Davos lascia Castello Nero con Jon e Sansa per sollevare il Nord.',
        en: 'At Castle Black, Davos sits at the council of war that [[jon-snow|Jon]] holds with [[sansa-stark|Sansa]], [[tormund|Tormund]], [[brienne-of-tarth|Brienne]], [[podrick-payne|Podrick]], [[melisandre|Melisandre]] and [[eddison-tollett|Edd]]. With the Karstarks and the Umbers sworn to [[ramsay-snow|Ramsay]], Jon names the smaller houses they can rally. Then Davos leaves Castle Black with Jon and Sansa to raise the North.',
      },
    ),
    onScreen(
      [57, 344, 'sixty-two-men'],
      { it: 'Sessantadue uomini', en: 'Sixty-two men' },
      {
        it: 'Prima di partire per l’Isola dell’Orso, Davos mostra a [[jon-snow|Jon]] e [[sansa-stark|Sansa]] la lettera con cui [[lyanna-mormont|Lyanna Mormont]] ha respinto [[stannis-baratheon|Stannis]]. Sull’isola la lady di dieci anni congeda gli Stark, finché Davos non le parla del proprio passato e degli Estranei, che non risparmieranno nessuno. Lyanna promette sessantadue uomini, tutti quelli che ha. Più tardi, all’accampamento, Davos separa bruti e soldati del Nord venuti alle mani.',
        en: 'Before they travel to Bear Island, Davos shows [[jon-snow|Jon]] and [[sansa-stark|Sansa]] the letter in which [[lyanna-mormont|Lyanna Mormont]] refused [[stannis-baratheon|Stannis]]. On the island the ten-year-old lady dismisses the Starks, until Davos speaks to her of his own background and of the White Walkers, who will spare no one. Lyanna pledges sixty-two men, all she has. Later, in the camp, Davos breaks up a brawl between wildlings and northern soldiers.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'Il cervo di Shireen', en: 'Shireen’s stag' },
      {
        it: 'Alla vigilia della battaglia, Davos e [[tormund|Tormund]] parlano dei re che hanno servito, [[stannis-baratheon|Stannis]] e [[mance-rayder|Mance]], e si chiedono se abbiano creduto negli uomini sbagliati. All’alba, camminando, Davos trova i resti di una pira e il cervo di legno che aveva intagliato per [[shireen-baratheon|Shireen]], e capisce come è morta. In battaglia manda la cavalleria dietro a [[jon-snow|Jon]] e trattiene gli arcieri dal tirare nella mischia. Dopo la vittoria fissa [[melisandre|Melisandre]] nel cortile di Grande Inverno, con il cervo bruciato in mano.',
        en: 'On the eve of the battle, Davos and [[tormund|Tormund]] talk of the kings they served, [[stannis-baratheon|Stannis]] and [[mance-rayder|Mance]], and wonder whether they believed in the wrong men. Walking at dawn, Davos comes upon the remains of a pyre and finds the wooden stag he carved for [[shireen-baratheon|Shireen]], and understands how she died. In the battle he sends the cavalry after [[jon-snow|Jon]] and holds the archers back from the melee. After the victory he glares at [[melisandre|Melisandre]] in the yard of Winterfell, the burned stag in his hand.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Giustizia per Shireen', en: 'Justice for Shireen' },
      {
        it: 'A Grande Inverno Davos getta davanti a [[melisandre|Melisandre]] il cervo bruciato di [[shireen-baratheon|Shireen]] e pretende la verità. Melisandre ammette di aver convinto [[stannis-baratheon|Stannis]] a bruciare la figlia, e di essersi sbagliata su di lui. Davos, che amava Shireen come una figlia, chiede a [[jon-snow|Jon]] il permesso di giustiziare Melisandre. Jon invece la bandisce verso sud, e Davos giura che la giustizierà lui stesso se tornerà mai nel Nord. Nella sala grande Davos si unisce ai lord che acclamano Jon Re del Nord.',
        en: 'At Winterfell, Davos throws [[shireen-baratheon|Shireen]]’s burned stag before [[melisandre|Melisandre]] and demands the truth. She admits that she persuaded [[stannis-baratheon|Stannis]] to burn his daughter, and that she was wrong about him. Davos, who loved Shireen as his own daughter, asks [[jon-snow|Jon]] for leave to execute Melisandre. Jon banishes her south instead, and Davos swears to execute Melisandre himself if she ever returns to the North. In the great hall Davos joins the lords who hail Jon as King in the North.',
      },
    ),
    // The sixth stage, the North (#1974).
    inBooks(
      [52, 281],
      { it: 'Il signore di Sweetsister', en: 'Lord of Sweetsister' },
      {
        it: 'Rimasto a Sweetsister dopo che [[salladhor-saan|Salladhor Saan]] ha abbandonato la causa di [[stannis-baratheon|Stannis]], Davos viene catturato dagli uomini di Godric Borrell, signore dell’isola, mentre cerca un passaggio per Porto Bianco. Davos nasconde la diserzione di Salladhor. Borrell gli dice che [[lysa-arryn|Lysa Arryn]] e [[tywin-lannister|Tywin Lannister]] sono morti, e che lord Wyman Manderly ha giurato fedeltà a re Tommen. Borrell ricorda come suo padre avesse lasciato passare [[eddard-stark|Eddard Stark]] da Sisterton durante la ribellione di Robert. Lascia andare Davos allo stesso modo, e Davos accetta di negare di esserci mai stato, se Stannis perderà.',
        en: 'Left on Sweetsister after [[salladhor-saan|Salladhor Saan]] abandons [[stannis-baratheon|Stannis]]’s cause, Davos is caught by the men of Godric Borrell, lord of the island, while seeking passage to White Harbor. Davos hides Salladhor’s desertion. Borrell tells him that [[lysa-arryn|Lysa Arryn]] and [[tywin-lannister|Tywin Lannister]] are dead, and that Lord Wyman Manderly has pledged himself to King Tommen. Borrell recalls how his father let [[eddard-stark|Eddard Stark]] pass through Sisterton during Robert’s Rebellion. He lets Davos go in the same way, and Davos agrees to deny ever having been there if Stannis loses.',
      },
    ),
    inBooks(
      [53, 287],
      { it: 'La Lionstar', en: 'The Lionstar' },
      {
        it: 'Davos arriva a Porto Bianco e trova la città fortificata di recente, con una nave da guerra, la Lionstar, che porta lo stendardo di re Tommen nel porto. In una taverna scopre che i Frey hanno riportato le ossa di [[wendel-manderly|Wendel]], figlio di lord Wyman Manderly, insieme a proposte di matrimonio per le nipoti di Wyman, e che l’altro figlio di Wyman è prigioniero dei Lannister. Un rematore braavosiano racconta di [[daenerys-targaryen|Daenerys]], che cerca un passaggio da Qarth con i suoi draghi. Pur con poche speranze, Davos va al Castello Nuovo e mostra i suoi sigilli di Primo Cavaliere di [[stannis-baratheon|Stannis]].',
        en: 'Davos arrives at White Harbor and finds the city newly fortified, with a warship, the Lionstar, flying King Tommen’s standard in the harbour. At a tavern he learns that the Freys have brought home the bones of Lord Wyman Manderly’s son [[wendel-manderly|Wendel]], with offers of marriage for Wyman’s granddaughters, and that Wyman’s other son is a captive of the Lannisters. A Braavosi oarsman tells of [[daenerys-targaryen|Daenerys]] seeking passage from Qarth with her dragons. Though he has little hope, Davos goes to the New Castle and shows his seals as [[stannis-baratheon|Stannis]]’s Hand.',
      },
    ),
    inBooks(
      [57, 291],
      { it: 'Trascinato nella Tana del Lupo', en: 'Dragged to the Wolf’s Den' },
      {
        it: 'Dopo diciotto giorni trattenuto in una stanza confortevole del Castello Nuovo, Davos viene portato davanti a lord Wyman Manderly nella Corte del Tritone, e gli chiede di allearsi con [[stannis-baratheon|Stannis]]. Ci sono degli inviati dei Frey con i resti di [[wendel-manderly|Wendel]], il figlio di Wyman, che sostengono che alle Nozze Rosse [[robb-stark|Robb Stark]] si sia trasformato in lupo. Davos dubita del loro racconto, e uno dei Frey lo sfida. Una giovane nipote di lord Wyman prende le parti di Stannis, ma Wyman chiede la testa di Davos e lo fa trascinare nella Tana del Lupo come traditore.',
        en: 'After eighteen days held in a comfortable chamber of the New Castle, Davos is brought before Lord Wyman Manderly in the Merman’s Court, and asks him to ally with [[stannis-baratheon|Stannis]]. Frey envoys are there with the remains of Wyman’s son [[wendel-manderly|Wendel]], and claim that [[robb-stark|Robb Stark]] turned into a wolf at the Red Wedding. Davos doubts their tale, and one of the Freys challenges him. A young granddaughter of Lord Wyman speaks out for Stannis, but Wyman calls for Davos’s head and has him dragged off to the Wolf’s Den as a traitor.',
      },
    ),
    inBooks(
      [60, 301],
      { it: 'Un contrabbandiere, non un re', en: 'A smuggler, not a king' },
      {
        it: 'In attesa della morte nella Tana del Lupo, Davos scrive delle lettere ai figli. Poi [[robett-glover|Robett Glover]] lo guida per passaggi segreti fino a lord [[wyman-manderly|Wyman Manderly]], che rivela che al posto di Davos è stato decapitato un altro uomo. Wyman asseconda i Frey solo per liberare il figlio tenuto in ostaggio, e chiama assassinio la morte di [[wendel-manderly|Wendel]]. Giurerà fedeltà a [[stannis-baratheon|Stannis]] con Porto Bianco e le terre a est del Coltello Bianco, a un solo prezzo: non gli serve un re, ma un contrabbandiere, che riporti a casa [[rickon-stark|Rickon Stark]]. [[wex-pyke|Wex]], lo scudiero muto di [[theon-greyjoy|Theon]], lancia un pugnale sul punto della mappa dove è andato Rickon.',
        en: 'Awaiting death in the Wolf’s Den, Davos writes letters to his sons. Then [[robett-glover|Robett Glover]] leads him through secret passages to Lord [[wyman-manderly|Wyman Manderly]], who reveals that another man was beheaded in Davos’s place. Wyman plays along with the Freys only to free his son held hostage, and calls [[wendel-manderly|Wendel]]’s death murder. He will pledge White Harbor and the lands east of the White Knife to [[stannis-baratheon|Stannis]], at one price: he needs not a king but a smuggler, to bring home [[rickon-stark|Rickon Stark]]. [[wex-pyke|Wex]], [[theon-greyjoy|Theon]]’s mute squire, throws a dagger at the spot on the map where Rickon went.',
      },
    ),
    // The seventh stage, Dragonstone (#2765): show-only, ordered at 344.
    onScreen(
      [62, 344, 'a-letter-from-tyrion'],
      {
        it: 'Un invito da Roccia del Drago',
        en: 'An invitation from Dragonstone',
      },
      {
        it: 'A Grande Inverno Davos, [[jon-snow|Jon]] e [[sansa-stark|Sansa]] discutono di una lettera di [[tyrion-lannister|Tyrion]] che invita Jon a Roccia del Drago. Sansa teme una trappola, ma Davos pensa che [[daenerys-targaryen|Daenerys]] sarebbe una buona alleata contro gli Estranei: il fuoco uccide i non morti, e i draghi di Daenerys sputano fuoco. Più tardi, quando una lettera di [[samwell-tarly|Sam]] rivela che sotto Roccia del Drago c’è vetro di drago, Jon annuncia ai lord del Nord che ci andrà per mare con Davos partendo da Porto Bianco, e lascia a Sansa il governo del Nord in sua assenza. Davos parte a cavallo verso sud con Jon.',
        en: 'At Winterfell, Davos, [[jon-snow|Jon]] and [[sansa-stark|Sansa]] discuss a letter from [[tyrion-lannister|Tyrion]] inviting Jon to Dragonstone. Sansa fears a trap, but Davos thinks [[daenerys-targaryen|Daenerys]] would be a good ally against the White Walkers: fire kills the wights, and her dragons breathe fire. Later, when a letter from [[samwell-tarly|Sam]] reveals dragonglass beneath Dragonstone, Jon tells the northern lords that he will sail there with Davos from White Harbor, and leaves Sansa to rule the North in his absence. Davos rides south with Jon.',
      },
    ),
    onScreen(
      [63, 344, 'not-yet-a-prisoner'],
      { it: 'Davanti alla regina dei draghi', en: 'Before the dragon queen' },
      {
        it: 'Davos arriva a Roccia del Drago con [[jon-snow|Jon]]. Mentre salgono al castello, [[missandei|Missandei]] gli racconta di venire da Naath, che Davos conosce per sentito dire come un paradiso pieno di palme, e due draghi passano così bassi che Davos e Jon si gettano a terra. Nella sala del trono Davos presenta Jon semplicemente come Re del Nord. Quando [[daenerys-targaryen|Daenerys]] dubita dell’avvertimento di Jon, Davos le racconta che Jon ha conquistato i bruti e ha combattuto gli Estranei, ma Jon lo interrompe prima che possa parlare dell’ammutinamento al Castello Nero. Non importa chi pieghi il ginocchio, dice Davos: se non affrontano i morti, moriranno tutti.',
        en: 'Davos comes to Dragonstone with [[jon-snow|Jon]]. On the walk up, [[missandei|Missandei]] tells him that she comes from Naath, which Davos has heard is a paradise full of palm trees, and two dragons swoop so low that Davos and Jon throw themselves to the ground. In the throne room Davos presents Jon simply as King in the North. When [[daenerys-targaryen|Daenerys]] doubts Jon’s warning, Davos tells her how Jon won the wildlings to his side and faced the White Walkers, until Jon stops him before he can speak of the mutiny at Castle Black. Whoever bends the knee, Davos says, they will all die if they do not face the dead.',
      },
    ),
    onScreen(
      [64, 344],
      { it: 'La salita dalla spiaggia', en: 'The walk up from the beach' },
      {
        it: 'Risalendo al castello, Davos osserva che [[daenerys-targaryen|Daenerys]] sembra piacere a [[jon-snow|Jon]]. Jon risponde che non ha tempo per queste cose, e che al Nord restano forse meno di diecimila uomini. [[missandei|Missandei]] li raggiunge e chiede a Jon perché si chiami Snow. Davos le chiede di Naath, dove secondo lei il matrimonio non esiste, e del suo servizio presso Daenerys. Quando Davos le chiede che cosa succederebbe se Missandei volesse tornare a casa, Missandei risponde che la regina le darebbe una nave. Poi da una barca degli uomini di ferro sbarca [[theon-greyjoy|Theon]], e Jon lo risparmia soltanto perché Theon ha salvato [[sansa-stark|Sansa]].',
        en: 'On the way back up, Davos says that [[jon-snow|Jon]] seems taken with [[daenerys-targaryen|Daenerys]]. Jon answers that he has no time for that, and that the North may have fewer than ten thousand men left. [[missandei|Missandei]] joins them and asks Jon why he is called Snow. Davos asks her about Naath, where she says there is no marriage, and about her service to Daenerys. When Davos asks what would happen if she wished to go home, Missandei answers that the queen would give her a ship. Then an ironborn boat lands [[theon-greyjoy|Theon]], and Jon spares him only for saving [[sansa-stark|Sansa]].',
      },
    ),
    onScreen(
      [65, 344],
      { it: 'Granchio fermentato', en: 'Fermented crab' },
      {
        it: 'Davos accetta di portare di nascosto [[tyrion-lannister|Tyrion]] ad Approdo del Re. Lì trova [[gendry|Gendry]] in una forgia del Fondo delle Pulci, e Gendry, che si stava preparando a un momento simile, parte subito con un martello da guerra. Sulla riva due cappe dorate li fermano; Davos si spaccia per contrabbandiere e le corrompe con monete e granchio fermentato, ma quando riconoscono Tyrion, Gendry le uccide entrambe con il martello. Tornato a Roccia del Drago, Davos salpa verso nord con [[jon-snow|Jon]]. Al Forte Orientale resta indietro quando gli altri partono oltre la Barriera, perché pensa che, alla sua età e poco abile a combattere, sarebbe solo un peso.',
        en: 'Davos agrees to slip [[tyrion-lannister|Tyrion]] secretly into King’s Landing. There he finds [[gendry|Gendry]] at a forge in Flea Bottom, and Gendry, who has been preparing for such a moment, comes at once with a war hammer. On the shore two gold cloaks stop them; Davos passes himself off as a smuggler and bribes them with coins and fermented crab, but when they recognise Tyrion, Gendry kills both with his hammer. Back on Dragonstone Davos sails north with [[jon-snow|Jon]]. At Eastwatch he stays behind when the others set out beyond the Wall, judging that at his age, and no fighter, he would be a liability.',
      },
    ),
    onScreen(
      [66, 344],
      { it: 'Un corvo dal Forte Orientale', en: 'A raven from Eastwatch' },
      {
        it: 'Al Forte Orientale [[gendry|Gendry]] torna di corsa da oltre la Barriera e crolla davanti alla porta esterna. Davos e le guardie lo soccorrono, e Gendry dice a Davos di preparare un corvo; Davos manda a chiamare il maestro. Più tardi, sulla loro nave, Davos e Gendry tolgono i vestiti congelati a [[jon-snow|Jon]], tornato da oltre la Barriera mezzo morto di freddo, e gli curano le ferite, mentre [[daenerys-targaryen|Daenerys]] vede le cicatrici sul petto di Jon.',
        en: 'At Eastwatch, [[gendry|Gendry]] runs back from beyond the Wall and collapses at the outer gate. Davos and the guards come to him, and Gendry tells Davos to prepare a raven; Davos sends for the maester. Later, aboard their ship, Davos and Gendry strip the frozen clothes off [[jon-snow|Jon]], who has come back from beyond the Wall half dead with cold, and tend his wounds, while [[daenerys-targaryen|Daenerys]] sees the scars on Jon’s chest.',
      },
    ),
    onScreen(
      [67, 344, 'past-eurons-fleet'],
      { it: 'Una torcia per Jon', en: 'A torch for Jon' },
      {
        it: 'Davos arriva in nave ad Approdo del Re con [[jon-snow|Jon]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] e [[missandei|Missandei]], oltre la flotta di [[euron-greyjoy|Euron]]. Alla Fossa del Drago rappresenta il Nord con Jon e [[brienne-of-tarth|Brienne]]. Quando [[sandor-clegane|il Mastino]] taglia in due il non morto, Davos passa a Jon la torcia con cui Jon ne brucia la mano mozzata. [[cersei-lannister|Cersei]] se ne va quando Jon dichiara di aver giurato fedeltà a [[daenerys-targaryen|Daenerys]], poi torna dopo aver parlato con Tyrion, e promette il suo esercito contro i morti.',
        en: 'Davos sails into King’s Landing with [[jon-snow|Jon]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] and [[missandei|Missandei]], past [[euron-greyjoy|Euron]]’s fleet. At the Dragonpit he stands for the North with Jon and [[brienne-of-tarth|Brienne]]. When [[sandor-clegane|the Hound]] cuts the wight in half, Davos hands Jon the torch with which he burns its severed hand. [[cersei-lannister|Cersei]] walks out when Jon says he has pledged himself to [[daenerys-targaryen|Daenerys]], then comes back after Tyrion talks with her, and promises her army against the dead.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'an-old-marriage'],
      { it: 'Un matrimonio per la regina', en: 'A match for the queen' },
      {
        it: 'Davos arriva a Grande Inverno con [[jon-snow|Jon]] e [[daenerys-targaryen|Daenerys]]. Accanto a [[tyrion-lannister|Tyrion]] e [[varys|Varys]] guarda arrivare i Karstark, e avverte i due che la regina dovrà guadagnarsi la fedeltà sia della gente del Nord sia del popolo libero. Quando Jon e Daenerys passano insieme lungo le difese, Davos propone un rimedio: un matrimonio tra loro, che potrebbe portare la pace nei regni. Tyrion conviene che un’unione simile rafforzerebbe l’alleanza.',
        en: 'Davos comes north to Winterfell with [[jon-snow|Jon]] and [[daenerys-targaryen|Daenerys]]. From beside [[tyrion-lannister|Tyrion]] and [[varys|Varys]] he watches the Karstarks ride in, and warns the two men that the queen will have to earn the loyalty of the northerners and the free folk alike. When Jon and Daenerys pass along the defences together, Davos offers a remedy: a marriage between the two, which could bring peace to the kingdoms. Tyrion agrees that such a match would strengthen the alliance.',
      },
    ),
    onScreen(
      [69, 344],
      { it: 'Il segnale per la trincea', en: 'The signal for the trench' },
      {
        it: 'Davos aiuta a preparare Grande Inverno all’assedio e serve da mangiare alla gente che vi trova rifugio. Una bambina gli dice di voler combattere i morti; Davos la osserva a lungo, e insieme a [[gilly|Gilly]] la convince ad aiutare invece a proteggere le cripte. Al consiglio di guerra Davos riceve il compito di dare il segnale per accendere la trincea. Quella notte si unisce a [[tyrion-lannister|Tyrion]], [[jaime-lannister|Jaime]], [[brienne-of-tarth|Brienne]] e [[podrick-payne|Podrick]] davanti al camino per scaldarsi, e dopo di lui arriva [[tormund|Tormund]]. Davos assiste all’investitura di Brienne da parte di Jaime, e rifiuta di cantare, dicendo di essere stonato.',
        en: 'Davos helps ready Winterfell for the siege and serves food to the people sheltering there. A young girl tells him that she wants to fight the dead; Davos studies her, and he and [[gilly|Gilly]] persuade her to help guard the crypts instead. At the war council Davos is given the task of signalling when the trench must be lit. That night he joins [[tyrion-lannister|Tyrion]], [[jaime-lannister|Jaime]], [[brienne-of-tarth|Brienne]] and [[podrick-payne|Podrick]] at the hearth to warm himself, and [[tormund|Tormund]] comes in after him. Davos watches Jaime knight Brienne, and declines to sing, saying that he sings badly.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344, 'before-dawn'],
      { it: 'Il segnale che nessuno vede', en: 'The signal no one sees' },
      {
        it: 'Davos comanda un tratto delle mura di Grande Inverno. Quando arriva [[melisandre|Melisandre]], fa per ucciderla per vendicare [[shireen-baratheon|Shireen]], ma la lascia passare quando lei dice che sarà morta prima dell’alba. Mentre l’esercito ripiega, Davos dà il segnale perché i draghi accendano la trincea, ma la tormenta lo nasconde a [[daenerys-targaryen|Daenerys]]; le frecce infuocate degli arcieri si spengono nel vento, e solo la preghiera di Melisandre incendia la trincea. Sugli spalti Davos guarda stupito [[arya-stark|Arya]] abbattere un non morto dopo l’altro. Sopravvive alla notte. All’alba segue Melisandre fuori dalle porte, pronto a ucciderla, e la vede togliersi la collana, invecchiare e cadere in polvere nella neve.',
        en: 'Davos commands a stretch of Winterfell’s walls. When [[melisandre|Melisandre]] rides in, he moves to kill her for [[shireen-baratheon|Shireen]], but lets her pass when she says she will be dead before dawn. As the army falls back, Davos gives the signal for the dragons to light the trench, but the storm hides it from [[daenerys-targaryen|Daenerys]]; the archers’ burning arrows die in the wind, and only Melisandre’s prayer sets the trench ablaze. On the ramparts he watches, astonished, as [[arya-stark|Arya]] cuts down wight after wight. Davos lives through the night. At dawn he follows Melisandre out of the gates, ready to kill her, and watches her take off her necklace, grow old and fall to dust in the snow.',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344],
      { it: 'Un brindisi al nuovo lord', en: 'A toast to the new lord' },
      {
        it: 'Alla festa dopo la battaglia, quando [[daenerys-targaryen|Daenerys]] fa di [[gendry|Gendry]] un Baratheon legittimo e il lord di Capo Tempesta, Davos, uomo delle terre della tempesta, è il primo a brindare a Gendry, e la sala lo segue. Racconta a [[tyrion-lannister|Tyrion]] che [[melisandre|Melisandre]] è morta prima che Davos potesse ucciderla, e si chiede perché la potenza che lei serviva abbia aiutato i vivi, solo per andarsene appena passato il pericolo. Al consiglio di guerra si stabilisce che Davos e [[jon-snow|Jon]] guideranno verso sud, lungo la Strada del Re, gli eserciti del Nord e gran parte delle truppe di terra della regina, mentre lei salperà per Roccia del Drago. Davos lascia Grande Inverno con Jon.',
        en: 'At the feast after the battle, when [[daenerys-targaryen|Daenerys]] makes [[gendry|Gendry]] a lawful Baratheon and lord of Storm’s End, Davos, a man of the stormlands, is the first to drink to Gendry, and the hall follows. He tells [[tyrion-lannister|Tyrion]] how [[melisandre|Melisandre]] died before Davos could kill her, and wonders why the power she served helped the living only to leave once the danger was past. At the war council it is settled that Davos and [[jon-snow|Jon]] will lead the northern armies and most of the queen’s land forces south by the Kingsroad, while the queen sails for Dragonstone. Davos rides out of Winterfell with Jon.',
      },
    ),
    onScreen(
      [72, 344],
      { it: 'Un favore per Tyrion', en: 'A favour for Tyrion' },
      {
        it: 'Davos sta preparando le truppe del Nord davanti ad Approdo del Re quando arrivano [[tyrion-lannister|Tyrion]] e [[jon-snow|Jon]], e Tyrion chiede a Davos, un vecchio contrabbandiere, di fargli passare di nascosto qualcosa; con l’aiuto di Davos una barca aspetterà [[jaime-lannister|Jaime]] e [[cersei-lannister|Cersei]]. Al mattino, dopo che [[daenerys-targaryen|Daenerys]] ha sfondato una porta con [[drogon|Drogon]], Davos segue Jon in città. I soldati Lannister si arrendono e le campane suonano, ma Daenerys dà fuoco alla città e l’esercito si scaglia su soldati e cittadini. Davos cerca di mettere in salvo la gente. Quando intorno a loro esplodono depositi di altofuoco, Jon ordina agli uomini del Nord di ripiegare, e con Davos porta in fretta la gente fuori dalla città.',
        en: 'Davos is preparing the northern troops before King’s Landing when [[tyrion-lannister|Tyrion]] and [[jon-snow|Jon]] arrive, and Tyrion asks Davos, an old smuggler, to smuggle something for him; with Davos’s help a boat will wait for [[jaime-lannister|Jaime]] and [[cersei-lannister|Cersei]]. In the morning, after [[daenerys-targaryen|Daenerys]] breaks a gate with [[drogon|Drogon]], Davos follows Jon into the city. The Lannister soldiers surrender and the bells ring, but Daenerys sets the city ablaze and the army turns on soldiers and townsfolk. Davos tries to lead people to safety. When caches of wildfire explode around them, Jon orders the northerners back, and he and Davos hurry the people out of the city.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344],
      { it: 'Fondi per la flotta', en: 'Funds for the fleet' },
      {
        it: 'Davos attraversa le ceneri di Approdo del Re con [[jon-snow|Jon]] e [[tyrion-lannister|Tyrion]]. Quando Jon afferra [[grey-worm|Verme Grigio]] per fermare l’esecuzione dei prigionieri Lannister e gli Immacolati puntano le lance contro gli uomini del Nord, Davos placa gli animi e dice a Jon che dovrebbero andare dalla regina. Settimane dopo, alla Fossa del Drago, Davos mette fine al litigio tra [[arya-stark|Arya]] e [[asha-greyjoy|Yara]], riconosce agli Immacolati il loro ruolo nella guerra contro i morti e offre loro terre nell’Altopiano, ma Verme Grigio rifiuta. Davos chiede a Tyrion chi debba essere re. Nel concilio ristretto di re [[bran-stark|Bran]] Davos chiede il denaro per ricostruire la flotta, e [[bronn|Bronn]] obietta.',
        en: 'Davos walks through the ashes of King’s Landing with [[jon-snow|Jon]] and [[tyrion-lannister|Tyrion]]. When Jon grabs [[grey-worm|Grey Worm]] to stop the execution of the Lannister prisoners and the Unsullied turn their spears on the northerners, Davos calms things down and tells Jon they should go to the queen. Weeks later, at the Dragonpit, Davos ends the quarrel between [[arya-stark|Arya]] and [[asha-greyjoy|Yara]], credits the Unsullied with their part in the war against the dead, and offers them land in the Reach, which Grey Worm refuses. Davos asks Tyrion who should be king. On King [[bran-stark|Bran]]’s small council Davos asks for the money to rebuild the fleet, and [[bronn|Bronn]] objects.',
      },
    ),
  ],
  'cressen': [
    onScreen(
      [11, 74],
      { it: 'Alla luce dei Sette', en: 'In the light of the Seven' },
      {
        it: 'Cressen teme l’influenza della sacerdotessa rossa [[melisandre|Melisandre]] su [[stannis-baratheon|Stannis]]. Quando lei brucia le statue dei Sette sulla spiaggia, la interrompe e ricorda a tutti che hanno ricevuto il nome alla luce dei Sette. Lei lo liquida, e lui se ne va a capo chino. Chiede aiuto a [[davos-seaworth|Davos]], che risponde che non è il momento. Al consiglio versa del veleno in una coppa, si scusa con Melisandre e le propone un brindisi. Beve per primo e le passa la coppa. Gli sanguina il naso: lei capisce, beve lo stesso e lo guarda morire, illesa.',
        en: 'Cressen fears the hold of the red priestess [[melisandre|Melisandre]] over [[stannis-baratheon|Stannis]]. When she burns the statues of the Seven on the beach, he interrupts her and reminds everyone that they were named in the light of the Seven. She dismisses him, and he walks away with his head bowed. He asks [[davos-seaworth|Davos]] for help, and Davos answers that this is not the time. At the council he puts poison in a cup, apologizes to Melisandre and proposes a toast. He drinks first and hands her the cup. His nose bleeds: she understands, drinks anyway and watches him die, unharmed.',
      },
    ),
    inBooks(
      [11, 74],
      { it: 'Un brindisi al suo dio', en: 'A toast to her god' },
      {
        it: 'Dal suo balcone il vecchio maestro di Roccia del Drago guarda la cometa rossa, e mostra alla piccola principessa Shireen il corvo bianco che annuncia la fine dell’estate. [[davos-seaworth|Davos]] è tornato senza alleati. Cressen consiglia a [[stannis-baratheon|Stannis]] di allearsi con [[renly-baratheon|Renly]] o con [[robb-stark|Robb Stark]], ma la regina Selyse dice che [[melisandre|Melisandre]] ha visto Renly morto nelle fiamme, e Stannis lo congeda. Cressen decide di avvelenare la sacerdotessa. Al banchetto Stannis affida i suoi compiti a un altro maestro. Cressen lascia cadere il veleno nella coppa di Davos e propone a Melisandre di brindare al suo dio. Lei beve, e muore lui.',
        en: 'From his balcony the old maester of Dragonstone watches the red comet, and shows little Princess Shireen the white raven that announces the end of summer. [[davos-seaworth|Davos]] has come back without allies. Cressen advises [[stannis-baratheon|Stannis]] to ally with [[renly-baratheon|Renly]] or [[robb-stark|Robb Stark]], but Queen Selyse says that [[melisandre|Melisandre]] has seen Renly dead in the flames, and Stannis sends him away. Cressen resolves to poison the priestess. At the feast Stannis gives his duties to another maester. Cressen drops the poison into Davos’s cup and proposes to Melisandre that they drink to her god. She drinks, and he is the one who dies.',
      },
    ),
  ],
  'matthos-seaworth': [
    onScreen(
      [11, 132],
      { it: 'La lettera del re', en: 'The king’s letter' },
      {
        it: 'Matthos assiste al rogo delle statue dei Sette e intona con gli altri le lodi al Signore della Luce. Poi, nella sala della Tavola dipinta di Roccia del Drago, legge al consiglio di guerra la lettera che ha preparato per [[stannis-baratheon|Stannis]]: [[joffrey-baratheon|Joffrey]] è un bastardo nato dall’incesto tra [[cersei-lannister|Cersei]] e [[jaime-lannister|Jaime]], e il trono spetta a Stannis. Stannis non vuole che Robert sia chiamato “amato fratello”, e vuole che Jaime sia chiamato lo Sterminatore di Re ma con il suo titolo di cavaliere. Poi ordina di mandare copie della lettera in ogni angolo del regno.',
        en: 'Matthos attends the burning of the statues of the Seven and joins in the praises to the Lord of Light. Then, in the chamber of the Painted Table on Dragonstone, he reads to the war council the letter he has prepared for [[stannis-baratheon|Stannis]]: [[joffrey-baratheon|Joffrey]] is a bastard born of incest between [[cersei-lannister|Cersei]] and [[jaime-lannister|Jaime]], and the throne is Stannis’s. Stannis objects to calling Robert “beloved brother”, and wants Jaime called the Kingslayer but with his title of knight. Then he orders copies of the letter sent to every corner of the realm.',
      },
    ),
    onScreen(
      [12, 132],
      { it: 'Il pirata e la regina', en: 'The pirate and the queen' },
      {
        it: 'Matthos accompagna il padre [[davos-seaworth|Davos]] a incontrare il pirata [[salladhor-saan|Salladhor Saan]] su una spiaggia. Quando Salladhor dice che vuole la regina [[cersei-lannister|Cersei]], Matthos gli risponde che non combattono perché lui possa violentarla, e che [[stannis-baratheon|Stannis]] regna per diritto divino. Poi esorta il padre a imparare a leggere per conoscere i testi sacri del Signore della Luce. Alla Tavola dipinta, mentre esce, [[melisandre|Melisandre]] lo ferma e gli sussurra all’orecchio che la morte nel fuoco è la più pura.',
        en: 'Matthos goes with his father [[davos-seaworth|Davos]] to meet the pirate [[salladhor-saan|Salladhor Saan]] on a beach. When Salladhor says he wants Queen [[cersei-lannister|Cersei]], Matthos answers that they are not fighting so that he can rape her, and that [[stannis-baratheon|Stannis]] rules by divine right. Then he urges his father to learn to read so he can know the holy books of the Lord of Light. At the Painted Table, as he leaves, [[melisandre|Melisandre]] stops him and whispers in his ear that death by fire is the purest death.',
      },
    ),
    onScreen(
      [19, 132],
      { it: 'Fede nel capitano', en: 'Faith in his captain' },
      {
        it: 'Mentre la flotta di [[stannis-baratheon|Stannis]] si avvicina ad Approdo del Re, Matthos è sicuro della vittoria: le loro navi sono dieci volte quelle del nemico, e i loro soldati cinque volte. Nonostante gli avvertimenti del padre [[davos-seaworth|Davos]], dice di avere fede nel Signore della Luce, nella loro causa e nel suo capitano. Nella baia la flotta reale non c’è. Al segnale di [[tyrion-lannister|Tyrion]], [[bronn|Bronn]] incendia l’altofuoco sparso sull’acqua, e l’esplosione distrugge la nave di Davos. Matthos, sul ponte, resta ucciso.',
        en: 'As [[stannis-baratheon|Stannis]]’s fleet nears King’s Landing, Matthos is sure of victory: their ships outnumber the enemy’s ten to one, and their soldiers five to one. Despite the warnings of his father [[davos-seaworth|Davos]], he says he has faith in the Lord of Light, in their cause and in his captain. In the bay the royal fleet is nowhere to be seen. At [[tyrion-lannister|Tyrion]]’s signal, [[bronn|Bronn]] sets fire to the wildfire spread on the water, and the explosion destroys Davos’s ship. Matthos, on deck, is killed.',
      },
    ),
    inBooks(
      [19, 132],
      { it: 'Il secondo della Black Betha', en: 'Second on the Black Betha' },
      {
        it: 'Matthos è uno dei figli di [[davos-seaworth|Davos]] e il suo secondo a bordo della Black Betha. Prima della battaglia ser Imry Florent, che comanda la flotta di [[stannis-baratheon|Stannis]], assegna alle navi di Davos e dei suoi figli un posto nella seconda linea, sul fianco destro. Un fratello lo chiama un posto d’onore, Davos un posto pericoloso, e Matthos guarda il padre con compassione per la sua inquietudine. Sul fiume delle Acque Nere la Black Betha finisce nell’esplosione dell’altofuoco, che la distrugge e uccide Matthos.',
        en: 'Matthos is one of [[davos-seaworth|Davos]]’s sons and his second aboard the Black Betha. Before the battle Ser Imry Florent, who commands [[stannis-baratheon|Stannis]]’s fleet, gives the ships of Davos and his sons a place in the second line, on the right wing. One brother calls it a place of honor, Davos a place of peril, and Matthos looks at his father with pity for his nervousness. On the Blackwater Rush the Black Betha is caught in the wildfire’s explosion, which destroys the ship and kills Matthos.',
      },
    ),
  ],
  'salladhor-saan': [
    onScreen(
      [12, 84],
      { it: 'Un pirata eccellente', en: 'An excellent pirate' },
      {
        it: 'Su una spiaggia vicino a Roccia del Drago il pirata di Lys incontra il vecchio amico [[davos-seaworth|Davos]] e Matthos, il figlio di Davos. Davos gli promette oro e gloria, e Salladhor osserva che [[stannis-baratheon|Stannis]] ha il più piccolo esercito di tutti i pretendenti, e l’ironia di un contrabbandiere che garantisce per l’onore di un re. Quando Matthos lo chiama pirata, risponde che è un pirata eccellente. Dice di volere la regina [[cersei-lannister|Cersei]], e alla fine accetta di salpare con le sue trenta navi, perché Davos è il contrabbandiere più onesto che abbia mai conosciuto.',
        en: 'On a beach near Dragonstone the pirate from Lys meets his old friend [[davos-seaworth|Davos]] and Davos’s son Matthos. Davos promises him gold and glory, and Salladhor points out that [[stannis-baratheon|Stannis]] has the smallest army of all the claimants, and the irony of a smuggler vouching for a king’s honor. When Matthos calls him a pirate, he answers that he is an excellent one. He says he wants Queen [[cersei-lannister|Cersei]], and in the end agrees to sail with his thirty ships, because Davos is the most honest smuggler he has ever met.',
      },
    ),
    inBooks(
      [12, 84],
      { it: 'Una spada bruciata', en: 'A burnt sword' },
      {
        it: 'Salladhor non va a vedere il rogo dei Sette: a Lys sono cose comuni, e lo annoiano. In una locanda del porto racconta a [[davos-seaworth|Davos]] che [[tyrion-lannister|Tyrion Lannister]] governa la capitale e ha cacciato [[janos-slynt|Janos Slynt]], e che le cappe dorate sono troppo poche. Vuole oro, non parole, e chiede di colpire subito. Dice anche che [[renly-baratheon|Renly]] ha lasciato Alto Giardino con l’esercito e la nuova regina. La spada di [[stannis-baratheon|Stannis]] per lui non è la vera Portatrice di Luce, ma una spada bruciata. Prima di andarsene chiede a Davos di ricordare al re che gli deve altri trentamila draghi.',
        en: 'Salladhor stays away from the burning of the Seven: such sights are common in Lys, and they bore him. At an inn in the port he tells [[davos-seaworth|Davos]] that [[tyrion-lannister|Tyrion Lannister]] now runs the capital and has driven out [[janos-slynt|Janos Slynt]], and that the gold cloaks are too few. He wants gold, not words, and urges a swift strike. He also says that [[renly-baratheon|Renly]] has left Highgarden with his army and his new queen. To him [[stannis-baratheon|Stannis]]’s sword is not the true Lightbringer but a burnt one. Before leaving he asks Davos to remind the king that he owes another thirty thousand dragons.',
      },
    ),
    onScreen(
      [21, 154],
      { it: 'Ripescato dal mare', en: 'Out of the sea' },
      {
        it: 'La nave di Salladhor ripesca [[davos-seaworth|Davos]] dal mare dopo le Acque Nere. Salladhor non vuole più avere parte nella guerra di [[stannis-baratheon|Stannis]], ma offre a Davos la sua ospitalità. Quando Davos vuole uccidere [[melisandre|Melisandre]], Salladhor cerca di dissuaderlo: dalla battaglia lei fa bruciare chiunque parli contro di lei e chiama quelle persone servi dell’oscurità, e due criminali come loro farebbero meglio a starle alla larga. Davos insiste per tornare al castello di Stannis, e Salladhor accetta di restare solo il tempo di sbarcarlo a Roccia del Drago.',
        en: 'Salladhor’s ship pulls [[davos-seaworth|Davos]] from the sea after the Blackwater. Salladhor wants no more part in [[stannis-baratheon|Stannis]]’s war, but offers Davos his hospitality. When Davos means to kill [[melisandre|Melisandre]], Salladhor tries to talk him out of it: since the battle she has burned anyone who speaks against her, calling them servants of darkness, and two criminals like them should stay well away. Davos insists on going back to Stannis’s castle, and Salladhor agrees to stay only long enough to put him ashore on Dragonstone.',
      },
    ),
    inBooks(
      [21, 154],
      { it: 'Lord della Baia delle Acque Nere', en: 'Lord of Blackwater Bay' },
      {
        it: 'Una nave di passaggio ha raccolto [[davos-seaworth|Davos]] dopo le Acque Nere, e Salladhor, felice di trovarlo vivo, accoglie Davos su una cocca che ha preso a [[illyrio-mopatis|Illyrio Mopatis]]. Il nuovo Primo Cavaliere del re ha nominato Salladhor lord della Baia delle Acque Nere. Offre a Davos una nave tutta sua, ma Davos resta fedele al re. Salladhor aspetta ancora di essere pagato da [[stannis-baratheon|Stannis]], che non vede nessuno tranne [[melisandre|Melisandre]]. Quando Davos gli dice che vuole uccidere la sacerdotessa, Salladhor lo sconsiglia: la regina e Melisandre hanno già bruciato come traditori un lord e i figli di un cavaliere. Davos lo lascia e sale al castello.',
        en: 'A passing ship picked [[davos-seaworth|Davos]] up after the Blackwater, and Salladhor, glad to find him alive, welcomes Davos aboard a cog he took from [[illyrio-mopatis|Illyrio Mopatis]]. The king’s new Hand has made Salladhor lord of Blackwater Bay. He offers Davos a ship of his own, but Davos stays loyal to the king. Salladhor is still waiting for [[stannis-baratheon|Stannis]] to pay him, and Stannis sees no one but [[melisandre|Melisandre]]. When Davos tells him he means to kill the priestess, Salladhor advises against it: the queen and Melisandre have already burned a lord and a knight’s sons as traitors. Davos leaves him for the castle.',
      },
    ),
  ],
  'selyse-baratheon': [
    inBooks(
      [25, 74],
      {
        it: 'Il Signore della Luce darà un esercito',
        en: 'The Lord of Light will provide',
      },
      {
        it: 'La regina Selyse entra mentre il maestro [[cressen|Cressen]] consiglia a [[stannis-baratheon|Stannis]] di cercare alleati, e dice che il marito non dovrebbe mendicare aiuto, perché tutti gli devono fedeltà come vero re. La sacerdotessa rossa [[melisandre|Melisandre]] l’ha convertita al culto di R’hllor. Selyse dice che la cometa è un segno del Signore della Luce, e che se [[renly-baratheon|Renly]] morisse il suo esercito passerebbe con Stannis: Melisandre lo ha visto morto nelle fiamme. Al banchetto ordina a Cressen di rimettersi in testa la corona del giullare, e propone che canti.',
        en: 'Queen Selyse comes in while Maester [[cressen|Cressen]] is advising [[stannis-baratheon|Stannis]] to seek allies, and says her husband should not have to beg for help, since all men owe him their allegiance as the true king. The red priestess [[melisandre|Melisandre]] has converted her to the worship of R’hllor. Selyse says the comet is a sign from the Lord of Light, and that if [[renly-baratheon|Renly]] died his army would go over to Stannis: Melisandre has seen him dead in the flames. At the feast she commands Cressen to put the fool’s crown back on, and suggests that he sing.',
      },
    ),
    inBooks(
      [25, 84],
      { it: 'Gli uomini della regina', en: 'The queen’s men' },
      {
        it: 'Gli uomini della regina hanno rovesciato gli altari del tempio di Roccia del Drago e abbattuto le statue dei Sette. Ora le statue bruciano davanti alle porte del castello, e mentre [[melisandre|Melisandre]] prega, Selyse ripete le sue parole: la notte è oscura e piena di terrori. Quando [[stannis-baratheon|Stannis]] estrae la spada dal fuoco, la regina e i suoi uomini intonano lodi. Poi Stannis, spazientito, la riaccompagna nel castello. [[davos-seaworth|Davos]] non vuole conquistarsi il favore di Selyse offrendosi al nuovo dio.',
        en: 'The queen’s men have overturned the altars of the sept on Dragonstone and pulled down the statues of the Seven. Now the statues burn before the castle gates, and as [[melisandre|Melisandre]] prays, Selyse echoes her words: the night is dark and full of terrors. When [[stannis-baratheon|Stannis]] draws the sword from the fire, the queen and her men chant praises. Then Stannis, impatient, escorts her back into the castle. [[davos-seaworth|Davos]] will not court Selyse’s favor by giving himself to the new god.',
      },
    ),
    onScreen(
      [25, 169],
      { it: 'Tre figli nei vasi', en: 'Three sons in jars' },
      {
        it: 'Selyse prega il Signore della Luce davanti a un fuoco quando suo marito [[stannis-baratheon|Stannis]] va da lei per la prima volta dopo le Acque Nere. Gli dice di non disperare: vincerà. Lui comincia a confessarle di aver tradito i voti, ma lei sa già tutto: gliel’ha detto [[melisandre|Melisandre]], e nulla di ciò che si fa al servizio del Signore della Luce può essere peccato. Ha pianto di gioia, perché Melisandre gli ha dato il figlio che lei non ha mai potuto dargli. Poi piange sui tre figli nati morti, che tiene in vasi di vetro, e dice di non avergli dato nulla. Quando Stannis vuole vedere anche la figlia, [[shireen-baratheon|Shireen]], Selyse la chiama una distrazione, ma cede: non spetta a lei mettere in dubbio il suo re.',
        en: 'Selyse is praying over a fire to the Lord of Light when her husband [[stannis-baratheon|Stannis]] visits her for the first time since the Blackwater. She tells him not to despair: he will be victorious. He begins to confess that he broke his vows, but she already knows: [[melisandre|Melisandre]] told her, and nothing done in the Lord of Light’s service can be a sin. She wept for joy, because Melisandre gave him the son she never could. Then she weeps over her three stillborn sons, kept in glass jars, and says she has given him nothing. When Stannis wants to see their daughter, [[shireen-baratheon|Shireen]], too, Selyse calls her a distraction, but gives way: it is not her place to question her king.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [42, 223, 'learning-letters'],
      { it: 'Una bruta in biblioteca', en: 'A wildling in the library' },
      {
        it: 'Selyse trova la figlia [[shireen-baratheon|Shireen]] che insegna a leggere a [[gilly|Gilly]] nella biblioteca di Castello Nero, sotto gli occhi di [[samwell-tarly|Sam]]. Le interrompe e manda via Sam e Gilly. Poi Selyse fa la predica a Shireen sui pericoli di frequentare i bruti: [[stannis-baratheon|Stannis]] ha sconfitto il popolo di Gilly, e i bruti potrebbero usare Gilly per colpire Stannis attraverso Shireen. Shireen dubita che le cose andranno così, e Selyse la rimprovera di essere ingenua nonostante tutti i suoi libri.',
        en: 'Selyse finds her daughter [[shireen-baratheon|Shireen]] teaching [[gilly|Gilly]] to read in the library of Castle Black, with [[samwell-tarly|Sam]] looking on. She interrupts them and dismisses Sam and Gilly. Then Selyse lectures Shireen on the danger of spending time with any wildling: [[stannis-baratheon|Stannis]] has conquered Gilly’s people, and they could use Gilly to harm Stannis through Shireen. Shireen doubts that things will go that way, and Selyse scolds her for being naive despite all her books.',
      },
    ),
    onScreen(
      [44, 279],
      { it: 'Davanti al cortile', en: 'Watching the yard' },
      {
        it: 'Selyse guarda [[jon-snow|Jon Snow]] addestrare le reclute nel cortile di Castello Nero insieme a [[stannis-baratheon|Stannis]] e alla figlia [[shireen-baratheon|Shireen]]. Selyse teme che Stannis vorrebbe Jon come figlio, perché lei gli ha dato solo bambini nati morti e debolezza. Stannis le dice che non è colpa sua. [[melisandre|Melisandre]] li raggiunge e si schiera con Stannis: al Signore della Luce non importa del morbo grigio di Shireen, dice, e Shireen ha comunque il sangue del padre. Poi Selyse se ne va.',
        en: 'Selyse watches [[jon-snow|Jon Snow]] train recruits in the yard of Castle Black with [[stannis-baratheon|Stannis]] and their daughter [[shireen-baratheon|Shireen]]. Selyse fears that Stannis wishes Jon were his son, because she gave him only stillbirths and weakness. Stannis tells her it was not her fault. [[melisandre|Melisandre]] joins them and takes Stannis’s side: the Lord of Light does not care about Shireen’s greyscale, she says, and Shireen still has her father’s blood. Then Selyse leaves them.',
      },
    ),
    onScreen(
      [49, 344, 'the-choice'],
      { it: 'Davanti alla pira', en: 'At the pyre' },
      {
        it: 'Nell’accampamento sulla strada per Grande Inverno i soldati si radunano intorno a una pira dove aspetta [[melisandre|Melisandre]], e Selyse e [[stannis-baratheon|Stannis]] sono tra la folla mentre la figlia [[shireen-baratheon|Shireen]] viene legata al palo. Shireen li implora di aiutarla, e Selyse ripete a se stessa che il sacrificio è ciò che vuole il Signore della Luce. Melisandre accende la pira. Mentre Shireen continua a chiamare la madre, Selyse all’improvviso crolla, si slancia in avanti e supplica di fermarsi. I soldati la trattengono, e Selyse cade a terra in lacrime mentre Shireen brucia.',
        en: 'In the camp on the road to Winterfell, the soldiers gather around a pyre where [[melisandre|Melisandre]] waits, and Selyse and [[stannis-baratheon|Stannis]] stand in the crowd as their daughter [[shireen-baratheon|Shireen]] is tied to the stake. Shireen begs them for help, and Selyse tells herself that the sacrifice is what the Lord of Light wants. Melisandre sets the pyre alight. As Shireen keeps crying out for her mother, Selyse suddenly breaks, rushes forward and begs that they stop. Soldiers restrain her, and Selyse sinks to the ground sobbing as Shireen burns.',
      },
    ),
    onScreen(
      [50, 344],
      { it: 'Il dolore', en: 'Grief' },
      {
        it: 'Dopo il rogo di [[shireen-baratheon|Shireen]] la neve comincia a sciogliersi, e [[melisandre|Melisandre]] esulta. Ancora in lutto, [[stannis-baratheon|Stannis]] si prepara a marciare su Grande Inverno, ma quasi metà dei suoi uomini ha disertato, e i mercenari se ne sono andati con tutti i cavalli. Poi un soldato porta altre notizie: Selyse si è impiccata per il dolore della morte della figlia. Stannis va a vedere il corpo di Selyse, e mentre lo guarda il suo comandante gli riferisce che Melisandre è fuggita.',
        en: 'After [[shireen-baratheon|Shireen]]’s burning, the snow begins to melt, and [[melisandre|Melisandre]] is elated. Still grieving, [[stannis-baratheon|Stannis]] prepares to march on Winterfell, but nearly half his men have deserted, the sellswords with all their horses. Then a soldier brings more news: Selyse has hanged herself out of grief for her daughter. Stannis goes to see Selyse’s body, and while he looks at it his general reports that Melisandre has fled.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [57, 316],
      { it: 'La regina a Castello Nero', en: 'The queen at Castle Black' },
      {
        it: 'La regina Selyse arriva a Castello Nero dal Forte Orientale con la figlia [[shireen-baratheon|Shireen]], lo zio ser [[axell-florent|Axell Florent]], gli uomini della regina e un banchiere di Braavos, diretta al Forte della Notte. Il Lord Comandante [[jon-snow|Jon Snow]] la avverte che il Forte della Notte è ancora in gran parte in rovina e le suggerisce il Forte Orientale, ma la regina risponde che lì non è al sicuro. Quando il gigante [[wun-weg-wun-dar-wun|Wun Wun]] si inginocchia davanti a lei e poi ride, uno dei cavalieri della regina sguaina la spada. A Selyse e agli uomini della regina la presenza del gigante non piace.',
        en: 'Queen Selyse comes to Castle Black from Eastwatch with her daughter [[shireen-baratheon|Shireen]], her uncle Ser [[axell-florent|Axell Florent]], her queen’s men and a banker of Braavos, bound for the Nightfort. Lord Commander [[jon-snow|Jon Snow]] warns her that the Nightfort is still mostly a ruin and suggests Eastwatch, but the queen says she is not safe there. When the giant [[wun-weg-wun-dar-wun|Wun Wun]] kneels to her and then laughs, one of her knights draws his sword. Selyse and her queen’s men are displeased by the giant’s presence.',
      },
    ),
    inBooks(
      [58, 325],
      { it: 'Nessuno in ginocchio', en: 'No kneeling' },
      {
        it: '[[jon-snow|Jon]] e [[val|Val]] vanno a informare la regina Selyse dell’accordo con [[tormund|Tormund]]. Selyse ne è entusiasta e dice che il marito sarà fiero: basta che i bruti giurino fedeltà a re [[stannis-baratheon|Stannis]] e accolgano il Signore della Luce. Jon le dice che questo non fa parte dell’accordo, e Val aggiunge che il popolo libero non si inginocchia. La regina se ne irrita molto. Vedendo il morbo grigio sul viso di [[shireen-baratheon|Shireen]], Val avverte Jon che è morte, e né la regina né i suoi uomini la sentono.',
        en: '[[jon-snow|Jon]] and [[val|Val]] come to tell Queen Selyse of the bargain with [[tormund|Tormund]]. Selyse is delighted and says her husband will be proud: the wildlings need only swear fealty to King [[stannis-baratheon|Stannis]] and accept the Lord of Light. Jon tells her that this is not part of the bargain, and Val adds that the free folk do not kneel. The queen is greatly displeased. Seeing the greyscale on [[shireen-baratheon|Shireen]]’s face, Val warns Jon that it is death, and neither the queen nor her men hear it.',
      },
    ),
    inBooks(
      [57, 341],
      { it: 'Fidanzamenti a Castello Nero', en: 'Betrothals at Castle Black' },
      {
        it: 'La regina Selyse e [[melisandre|Melisandre]] esortano [[jon-snow|Jon]] a lasciare al loro destino i bruti di Aspra Dimora. La regina veste [[gerrick-kingsblood|Gerrick Sanguereale]] con abiti appartenuti al marito, re [[stannis-baratheon|Stannis]], e sostiene che Gerrick sia il vero Re dei bruti, discendente in linea diretta da Raymun Barbarossa. Promette in sposa le tre figlie di Gerrick al Primo Cavaliere della regina, ser [[axell-florent|Axell Florent]], e a due degli uomini della regina. Decide anche che [[val|Val]] sposerà ser [[patrek-of-kings-mountain|Patrek]]. Jon le spiega che tra il popolo libero un uomo deve rapire la propria sposa.',
        en: 'Queen Selyse and [[melisandre|Melisandre]] urge [[jon-snow|Jon]] to leave the wildlings at Hardhome to their fate. The queen dresses [[gerrick-kingsblood|Gerrick Kingsblood]] in clothes that belonged to her husband, King [[stannis-baratheon|Stannis]], and holds that Gerrick is the true King of the Wildlings, of the unbroken line of Raymun Redbeard. She betroths Gerrick’s three daughters to her Hand, Ser [[axell-florent|Axell Florent]], and to two of her queen’s men. She also decides that [[val|Val]] shall marry Ser [[patrek-of-kings-mountain|Patrek]]. Jon tells her that among the free folk a man must steal his wife.',
      },
    ),
  ],
  'shireen-baratheon': [
    inBooks(
      [25, 74],
      { it: 'Il corvo bianco', en: 'The white raven' },
      {
        it: 'Shireen ha quasi dieci anni, e il morbo grigio le ha segnato il viso quando era piccola. Ora che suo padre [[stannis-baratheon|Stannis]] è re, la chiamano principessa. Una mattina va dal maestro [[cressen|Cressen]] con il suo giullare per vedere il corvo bianco arrivato dalla Cittadella. Racconta di aver sognato draghi che volevano mangiarla, e che la donna rossa dice che la cometa è il fiato del drago. Il corvo parla, e lei ne è felice. Ma il giullare canta una canzone sulle ombre che la spaventa. Più tardi Cressen propone di mandarla al Nido dell’Aquila per un fidanzamento.',
        en: 'Shireen is almost ten, and greyscale scarred her face when she was small. Now that her father [[stannis-baratheon|Stannis]] is king, she is called princess. One morning she goes to Maester [[cressen|Cressen]] with her fool to see the white raven come from the Citadel. She tells him she dreamed of dragons coming to eat her, and that the red woman says the comet is dragon’s breath. The raven speaks, and she is delighted. But the fool sings a song about shadows that frightens her. Later Cressen proposes sending her to the Eyrie for a betrothal.',
      },
    ),
    onScreen(
      [25, 198],
      { it: 'Un libro per Davos', en: 'A book for Davos' },
      {
        it: 'Shireen disegna e canta nella sua stanza quando suo padre [[stannis-baratheon|Stannis]] va a trovarla, contro il parere della madre [[selyse-baratheon|Selyse]]. Gli chiede se ha vinto la battaglia, e lui risponde di no. Quando chiede se è tornato anche ser [[davos-seaworth|Davos]], che le aveva fatto una nave giocattolo, Stannis le dice che è un traditore chiuso in cella e che deve dimenticarlo. Quella notte Shireen scende di nascosto alla cella di Davos, quando la guardia di turno è quella che beve e dorme, con un libro su Aegon il Conquistatore. Traditore o no, Davos è suo amico, e quando lui ammette di non saper leggere, Shireen comincia a insegnargli.',
        en: 'Shireen is drawing and singing in her room when her father [[stannis-baratheon|Stannis]] comes to see her, against the wishes of her mother [[selyse-baratheon|Selyse]]. She asks whether he won the battle, and he says no. When she asks whether Ser [[davos-seaworth|Davos]], who once made her a toy ship, came back too, Stannis tells her he is a traitor in the dungeon and she should put him out of her mind. That night Shireen sneaks down to Davos’s cell, while the guard on duty is the one who drinks and sleeps, with a book about Aegon the Conqueror. Traitor or not, Davos is her friend, and when he admits he cannot read, she starts teaching him.',
      },
    ),
    inBooks(
      [25, 154],
      { it: 'Mostri e fanciulle', en: 'Monsters and maidens' },
      {
        it: 'Nel giardino del castello di Roccia del Drago, Shireen gioca a mostri e fanciulle con il suo giullare e con un ragazzo che ha l’aspetto del defunto re Robert. [[davos-seaworth|Davos]], tornato dopo le Acque Nere, li vede mentre aspetta di essere ricevuto dal padre di lei. Il ragazzo chiama zio [[stannis-baratheon|Stannis]] e dice che Stannis non avrebbe mai dovuto tagliare le dita a Davos. Prima che possa aggiungere altro, arrivano gli uomini della regina e portano via Davos.',
        en: 'In the castle garden on Dragonstone, Shireen plays monsters and maidens with her fool and a boy who has the late King Robert’s looks. [[davos-seaworth|Davos]], back from the Blackwater, sees them while he waits to see her father. The boy calls [[stannis-baratheon|Stannis]] his uncle, and says that Stannis should never have cut off Davos’s fingers. Before he can say more, the queen’s men come and take Davos away.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [42, 223, 'learning-letters'],
      { it: 'Le lettere per Gilly', en: 'Letters for Gilly' },
      {
        it: 'Nella biblioteca di Castello Nero Shireen insegna a leggere a [[gilly|Gilly]] sotto gli occhi di [[samwell-tarly|Sam]]. Gilly chiede a Shireen delle cicatrici del morbo grigio, e racconta che due delle sue sorelle hanno preso la malattia e sono impazzite, finché [[craster|Craster]] non ha messo fine alle loro sofferenze. La madre di Shireen, la regina [[selyse-baratheon|Selyse]], entra e manda via Sam e Gilly, poi avverte Shireen che una bruta potrebbe essere usata per colpire [[stannis-baratheon|Stannis]] attraverso di lei. Shireen dubita che le cose andranno così.',
        en: 'In the library of Castle Black, Shireen teaches [[gilly|Gilly]] to read while [[samwell-tarly|Sam]] looks on. Gilly asks about Shireen’s greyscale scars, and says that two of her own sisters caught the disease and were driven mad before [[craster|Craster]] put them out of their misery. Shireen’s mother, Queen [[selyse-baratheon|Selyse]], comes in and dismisses Sam and Gilly, then warns Shireen that a wildling could be used to harm [[stannis-baratheon|Stannis]] through her. Shireen doubts that things will go that way.',
      },
    ),
    onScreen(
      [44, 279, 'a-doll-from-dorne'],
      { it: 'Nessuna vergogna', en: 'Not ashamed' },
      {
        it: 'Shireen guarda [[jon-snow|Jon Snow]] addestrare le reclute con i genitori, [[stannis-baratheon|Stannis]] e [[selyse-baratheon|Selyse]]. Più tardi va nelle stanze del padre. Stannis comincia a scusarsi per averla portata a Castello Nero, che non è un posto per una bambina, ma Shireen è contenta di essere lì: si aspettava di restare a Roccia del Drago, come voleva sua madre. Chiede al padre se si vergogna di lei. Stannis le racconta come la bambola di un mercante dorniano le abbia trasmesso il morbo grigio quando era piccola, come gli avessero consigliato di mandarla dagli uomini di pietra a Valyria e come lui abbia rifiutato e chiamato tutti i guaritori e i maestri che poteva. Shireen lo abbraccia, e dopo un attimo Stannis ricambia l’abbraccio.',
        en: 'Shireen watches [[jon-snow|Jon Snow]] train recruits with her parents, [[stannis-baratheon|Stannis]] and [[selyse-baratheon|Selyse]]. Later she comes to her father’s chambers. Stannis begins to apologize for bringing her to Castle Black, no place for a child, but Shireen is happy to be there: she expected to be left on Dragonstone, as her mother wanted. She asks if he is ashamed of her. Stannis tells her how a Dornish trader’s doll gave her greyscale as a baby, how he was urged to send her to the Stone Men in Valyria, and how he refused and summoned every healer and maester he could. Shireen hugs him, and after a pause Stannis hugs her back.',
      },
    ),
    onScreen(
      [49, 344],
      { it: 'La Danza dei Draghi', en: 'The Dance of the Dragons' },
      {
        it: 'Nell’accampamento sulla strada per Grande Inverno, Shireen sta leggendo della Danza dei Draghi quando [[davos-seaworth|Davos]] viene a salutarla e le regala un cervo di legno che ha intagliato. Più tardi suo padre, [[stannis-baratheon|Stannis]], visibilmente scosso, le chiede del libro. Shireen dice che in quella guerra non avrebbe scelto nessuna delle due parti. Vuole aiutarlo, dice, perché è sua figlia, e Stannis la stringe a sé e le chiede perdono. Poi alcuni soldati trascinano Shireen a una pira e la legano al palo. Shireen implora la madre e il padre di aiutarla, ma [[melisandre|Melisandre]] accende la pira, e Shireen muore bruciata.',
        en: 'In camp on the road to Winterfell, Shireen is reading about the Dance of the Dragons when [[davos-seaworth|Davos]] comes to say goodbye and gives her a wooden stag he has carved. Later her father, [[stannis-baratheon|Stannis]], visibly shaken, asks about her book. Shireen says she would have chosen neither side in that war. She wants to help him, she says, because she is his daughter, and he holds her and asks her forgiveness. Then soldiers drag Shireen to a pyre and tie her to the stake. She begs her mother and father for help, but [[melisandre|Melisandre]] lights the pyre, and Shireen burns to death.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [57, 316, 'the-giant'],
      { it: 'Il gigante', en: 'The giant' },
      {
        it: 'La principessa Shireen arriva a Castello Nero con la madre, la regina [[selyse-baratheon|Selyse]], e con la corte della regina, giullare compreso. Quando il gigante [[wun-weg-wun-dar-wun|Wun Wun]] si inginocchia davanti alla regina e alla principessa, Shireen ne resta affascinata. Il giullare saltella via e cade in un cumulo di neve, e la risata fragorosa del gigante spaventa le dame. Uno dei cavalieri della regina sguaina la spada, e il Lord Comandante [[jon-snow|Jon Snow]] avverte il cavaliere che il gigante è protetto dal diritto dell’ospite.',
        en: 'Princess Shireen comes to Castle Black with her mother, Queen [[selyse-baratheon|Selyse]], and the queen’s court, the fool among them. When the giant [[wun-weg-wun-dar-wun|Wun Wun]] kneels before the queen and the princess, Shireen is fascinated by him. The fool hops away and falls into a snowdrift, and the giant’s loud laugh frightens the ladies. One of the queen’s knights draws his sword, and Lord Commander [[jon-snow|Jon Snow]] warns him that the giant is protected by guest right.',
      },
    ),
    inBooks(
      [58, 325],
      { it: 'Morte grigia', en: 'Grey death' },
      {
        it: '[[jon-snow|Jon]] porta [[val|Val]] davanti alla regina [[selyse-baratheon|Selyse]] e alla principessa Shireen. Val vede il morbo grigio sul viso di Shireen e dice a Jon che è la morte grigia. Jon risponde che non sempre uccide, ma Val insiste che la bambina non è pulita, e che il piccolo che Val chiama Mostro va portato subito via da quella torre e tenuto accanto a Val. Per Val, Shireen è già morta, e né la regina né Jon se ne accorgono.',
        en: '[[jon-snow|Jon]] brings [[val|Val]] before Queen [[selyse-baratheon|Selyse]] and Princess Shireen. Val sees the greyscale on Shireen’s face and tells Jon that it is the grey death. Jon answers that it does not always kill, but Val insists that the girl is not clean, and that the baby Val calls Monster must be moved out of the tower at once and kept close to Val. To Val, Shireen is already dead, and neither the queen nor Jon can see it.',
      },
    ),
  ],
  'brienne-of-tarth': [
    onScreen(
      [13, 96],
      { it: 'La campionessa del torneo', en: 'The tourney champion' },
      {
        it: 'Al torneo di re [[renly-baratheon|Renly]] ser [[loras-tyrell|Loras Tyrell]] disarma il suo avversario, che però schiva il colpo, lo atterra e lo costringe ad arrendersi puntandogli un coltello al viso. Quando si toglie l’elmo si scopre che è una donna: Brienne di Tarth. Come premio chiede un posto nella Guardia reale di Renly, che glielo concede. Quando arriva [[catelyn-stark|Catelyn Stark]] e chiama Renly mio signore, Brienne le dice che dovrebbe inginocchiarsi e chiamarlo Vostra Grazia. Più tardi, mentre la accompagna per l’accampamento, le dice di chiamarla solo Brienne: non si considera una lady.',
        en: 'At King [[renly-baratheon|Renly]]’s tourney Ser [[loras-tyrell|Loras Tyrell]] disarms his opponent, who steps under his swing, knocks him down and makes him yield with a knife at his face. When the helm comes off, the winner is a woman: Brienne of Tarth. As her reward she asks for a place in Renly’s Kingsguard, and he grants it. When [[catelyn-stark|Catelyn Stark]] arrives and calls Renly my lord, Brienne tells her she should kneel and call him Your Grace. Later, escorting her through the camp, she tells Catelyn to call her just Brienne: she does not think of herself as a lady.',
      },
    ),
    onScreen(
      [14, 105],
      { it: 'Una lealtà gratuita', en: 'Loyalty without charge' },
      {
        it: '[[petyr-baelish|Ditocorto]] arriva all’accampamento come inviato di re [[joffrey-baratheon|Joffrey]], ed entra nella tenda di [[renly-baratheon|Renly]]. Quando guarda Brienne, Renly gli dice che la sua lealtà non costa nulla e che di lei ci si può fidare. Petyr offre a Renly di aprirgli le porte di Approdo del Re. Brienne fa anche da guardia a Renly al colloquio con il fratello [[stannis-baratheon|Stannis]], sulla costa. I due non trovano un accordo, e Stannis minaccia Renly perché rifiuta di giurargli fedeltà.',
        en: '[[petyr-baelish|Littlefinger]] comes to the camp as King [[joffrey-baratheon|Joffrey]]’s envoy and enters [[renly-baratheon|Renly]]’s tent. When he looks at Brienne, Renly tells him her loyalty comes without charge and that she can be trusted. Petyr offers to open the gates of King’s Landing to Renly. Brienne also guards Renly at the parley with his brother [[stannis-baratheon|Stannis]] on the coast. The two reach no agreement, and Stannis threatens Renly for refusing to swear fealty to him.',
      },
    ),
    onScreen(
      [15, 113],
      { it: 'L’ombra nella tenda', en: 'The shadow in the tent' },
      {
        it: 'Brienne sta aiutando [[renly-baratheon|Renly]] a togliersi il mantello mentre lui parla con [[catelyn-stark|Catelyn Stark]], quando un’ombra entra nella tenda e lo trafigge. Brienne riconosce nell’ombra il volto di [[stannis-baratheon|Stannis]], e afferra Renly mentre cade, coprendosi del suo sangue. Due cavalieri della Guardia reale di Renly la incolpano e la attaccano, e lei li uccide entrambi. Catelyn la convince a fuggire: da morta non potrà vendicare Renly. Poi Brienne giura fedeltà a Catelyn e diventa la sua spada giurata.',
        en: 'Brienne is helping [[renly-baratheon|Renly]] out of his cloak while he talks with [[catelyn-stark|Catelyn Stark]], when a shadow enters the tent and runs him through. Brienne sees [[stannis-baratheon|Stannis]]’s face in the shadow, and catches Renly as he falls, covering herself in his blood. Two knights of Renly’s Kingsguard blame her and attack, and she kills them both. Catelyn persuades her to flee: dead, she cannot avenge Renly. Then Brienne swears fealty to Catelyn and becomes her sworn sword.',
      },
    ),
    onScreen(
      [16, 113],
      { it: 'Al campo di Robb', en: 'At Robb’s camp' },
      {
        it: 'Brienne torna con [[catelyn-stark|Catelyn Stark]] dalle Terre della Tempesta all’accampamento di [[robb-stark|Robb]]. Robb presenta alla madre [[talisa-maegyr|Talisa]], la guaritrice che segue il suo esercito. Poi arriva lord [[roose-bolton|Roose Bolton]] con una notizia terribile: [[theon-greyjoy|Theon Greyjoy]] ha tradito Robb e ha preso Grande Inverno, e i fratelli più piccoli di Robb sono suoi prigionieri. Robb vuole tornare al Nord con tutto l’esercito, ma Roose lo convince a mandare invece i suoi uomini.',
        en: 'Brienne comes back from the stormlands with [[catelyn-stark|Catelyn Stark]] to [[robb-stark|Robb]]’s camp. Robb introduces his mother to [[talisa-maegyr|Talisa]], the healer who follows his army. Then Lord [[roose-bolton|Roose Bolton]] arrives with terrible news: [[theon-greyjoy|Theon Greyjoy]] has betrayed Robb and taken Winterfell, and Robb’s younger brothers are his captives. Robb wants to march north with his whole army, but Roose persuades him to send his own men instead.',
      },
    ),
    onScreen(
      [17, 129],
      { it: 'La vendetta dei Karstark', en: 'The Karstarks’ vengeance' },
      {
        it: '[[jaime-lannister|Jaime Lannister]] tenta la fuga dall’accampamento di Robb e uccide Torrhen Karstark. Viene ripreso, e il padre di Torrhen, lord [[rickard-karstark|Rickard Karstark]], vuole la sua testa. Brienne fa da guardia a [[catelyn-stark|Catelyn Stark]] mentre Catelyn convince Rickard ad aspettare il ritorno di Robb. Nella notte i Karstark si fanno sempre più violenti e reclamano la morte di Jaime. Difenderlo sarebbe morte certa, e Brienne dice a Catelyn che, di questo passo, Jaime non vivrà fino al ritorno di Robb.',
        en: '[[jaime-lannister|Jaime Lannister]] tries to escape Robb’s camp and kills Torrhen Karstark. He is caught again, and Torrhen’s father, Lord [[rickard-karstark|Rickard Karstark]], demands his head. Brienne guards [[catelyn-stark|Catelyn Stark]] as she persuades Rickard to wait for Robb’s return. Through the night the Karstarks grow more violent and call for Jaime’s death. Defending him would mean death, and Brienne tells Catelyn that at this rate Jaime will not live until Robb comes back.',
      },
    ),
    onScreen(
      [18, 129],
      { it: 'Lo Sterminatore di Re in catene', en: 'The Kingslayer in chains' },
      {
        it: '[[catelyn-stark|Catelyn Stark]] libera [[jaime-lannister|Jaime Lannister]] per scambiarlo con le sue due figlie, che crede prigioniere dei Lannister ad Approdo del Re. Ordina a Brienne di portarlo fuori di nascosto dall’accampamento e di consegnarlo nella capitale. Brienne viaggia a cavallo, poi trova una barca a remi per sfuggire agli inseguitori. Lungo il viaggio Jaime, incatenato, la provoca di continuo sul suo aspetto e su quanto poco successo abbia avuto con gli uomini.',
        en: '[[catelyn-stark|Catelyn Stark]] frees [[jaime-lannister|Jaime Lannister]] to trade him for her two daughters, whom she believes the Lannisters hold in King’s Landing. She orders Brienne to smuggle him out of the camp and deliver him to the capital. Brienne travels on horseback, then finds a rowboat to escape pursuit. All along the way Jaime, in chains, needles her about her looks and her likely lack of success with men.',
      },
    ),
    onScreen(
      [20, 139],
      { it: 'Le ragazze impiccate', en: 'The hanged girls' },
      {
        it: 'Brienne e [[jaime-lannister|Jaime]] trovano tre ragazze di una taverna impiccate a un albero da uomini degli Stark, per essere state con soldati Lannister. Brienne vuole seppellirle, ma tornano tre degli uomini che le hanno uccise. Lei dice che sta scortando un prigioniero, e Jaime sostiene di aver rubato un maiale. Gli uomini ridono di lei quando capiscono che è una donna. Quando uno riconosce Jaime, Brienne combatte: ne uccide due in fretta, e il terzo lentamente. A Jaime ricorda che è fedele a [[catelyn-stark|Catelyn]], non agli Stark, e poi seppellisce le ragazze.',
        en: 'Brienne and [[jaime-lannister|Jaime]] find three tavern girls hanged from a tree by Stark men for lying with Lannister soldiers. Brienne means to bury them, but three of the men who killed them come back. She says she is escorting a prisoner, and Jaime claims he stole a pig. The men laugh at her once they see she is a woman. When one of them recognizes Jaime, Brienne fights: she kills two quickly, and the third slowly. She reminds Jaime that she is loyal to [[catelyn-stark|Catelyn]], not to the Starks, and then buries the girls.',
      },
    ),
    inBooks(
      [13, 96],
      { it: 'Il cavaliere in blu', en: 'The knight in blue' },
      {
        it: 'Nella mischia al torneo di re [[renly-baratheon|Renly]] un cavaliere di Tarth in armatura blu resta in sella fino alla fine. Disarmato da ser [[loras-tyrell|Loras Tyrell]], si lancia contro di lui, lo trascina a terra e lo costringe ad arrendersi con un pugnale. È Brienne, figlia di lord Selwyn, che molti chiamano la Bella, ma mai in faccia. Ultima in sella tra centosedici cavalieri, chiede un posto nella Guardia Arcobaleno di Renly. Renly le allaccia il mantello e lei gli giura la vita. Poi dice a [[catelyn-stark|Catelyn Stark]] che dovrebbe inginocchiarsi e chiamarlo Vostra Grazia.',
        en: 'In the melee at King [[renly-baratheon|Renly]]’s tourney a knight of Tarth in blue armor stays mounted to the end. Disarmed by Ser [[loras-tyrell|Loras Tyrell]], the knight charges into him, drags him to the ground and makes him yield with a dagger. It is Brienne, Lord Selwyn’s daughter, whom many call the Beauty, though never to her face. Last mounted of a hundred and sixteen knights, she asks for a place in Renly’s Rainbow Guard. Renly fastens the cloak on her and she pledges her life to him. Then she tells [[catelyn-stark|Catelyn Stark]] she should kneel and call him Your Grace.',
      },
    ),
    inBooks(
      [14, 105],
      { it: 'Lo stendardo di Renly', en: 'Renly’s banner' },
      {
        it: 'Brienne porta lo stendardo di [[renly-baratheon|Renly]] al colloquio con [[stannis-baratheon|Stannis]] davanti a Capo Tempesta. Quando Stannis sguaina la spada, si mette tra i due fratelli. Al consiglio di guerra Renly dà l’avanguardia a ser [[loras-tyrell|Loras Tyrell]], che chiede di avere al suo fianco un cavaliere di Renly, e Renly sceglie Brienne. Lei vorrebbe combattere accanto al re, ma accetta. Gli chiede almeno di poterlo armare per la battaglia, e qualcuno ridacchia quando Renly acconsente.',
        en: 'Brienne bears [[renly-baratheon|Renly]]’s banner to the parley with [[stannis-baratheon|Stannis]] before Storm’s End. When Stannis draws his sword, she moves between the brothers. At the war council Renly gives the van to Ser [[loras-tyrell|Loras Tyrell]], who asks for one of Renly’s knights at his side, and Renly chooses Brienne. She would rather fight beside the king, but accepts. She asks at least to arm him for the battle, and someone sniggers when Renly agrees.',
      },
    ),
    inBooks(
      [15, 107],
      { it: 'Il sangue del re', en: 'The king’s blood' },
      {
        it: 'Prima dell’alba Brienne arma [[renly-baratheon|Renly]] nel suo padiglione. Mentre in ginocchio gli allaccia la spada, un’ombra solleva una lama e gli taglia la gola, e Renly le muore tra le braccia. Ser [[robar-royce|Robar Royce]] e un’altra guardia entrano, la vedono coperta del sangue del re e credono che sia stata lei. Brienne combatte, e [[catelyn-stark|Catelyn Stark]] colpisce una delle guardie con un braciere. Brienne apre uno squarcio nella tenda e fugge con Catelyn. Non ha visto nulla, ma giura che ucciderà [[stannis-baratheon|Stannis]] con la spada di Renly.',
        en: 'Before dawn Brienne arms [[renly-baratheon|Renly]] in his pavilion. As she kneels to belt on his sword, a shadow lifts a blade and cuts his throat, and Renly dies in her arms. Ser [[robar-royce|Robar Royce]] and another guard come in, see her covered in the king’s blood and believe she did it. Brienne fights, and [[catelyn-stark|Catelyn Stark]] strikes one of the guards with a brazier. Brienne slashes through the side of the tent and flees with Catelyn. She saw nothing, but swears she will kill [[stannis-baratheon|Stannis]] with Renly’s sword.',
      },
    ),
    inBooks(
      [15, 113],
      { it: 'La spada giurata', en: 'The sworn sword' },
      {
        it: 'Sulla via di Delta delle Acque, uno degli esploratori di Martyn Rivers racconta a [[catelyn-stark|Catelyn Stark]] delle vittorie del figlio a ovest, e che lord [[tywin-lannister|Tywin]] marcia su Delta delle Acque. Catelyn prende allora Brienne come sua spada giurata, per impedirle di fare qualcosa di sciocco. Al castello trovano uomini Lannister impiccati alle mura: hanno tentato di liberare [[jaime-lannister|Jaime Lannister]]. Il fratello di Catelyn ha fatto impiccare quegli uomini e ha messo Jaime in catene nelle segrete più profonde.',
        en: 'On the way to Riverrun, one of Martyn Rivers’s outriders tells [[catelyn-stark|Catelyn Stark]] of her son’s victories in the west, and that Lord [[tywin-lannister|Tywin]] is marching on Riverrun. Catelyn then takes Brienne as her sworn sword, to keep her from doing anything foolish. At the castle they find Lannister men hanged from the walls: they tried to free [[jaime-lannister|Jaime Lannister]]. Catelyn’s brother has had those men hanged and put Jaime in chains in the deep dungeons.',
      },
    ),
    inBooks(
      [17, 129],
      { it: 'Davanti alla cella', en: 'Outside the cell' },
      {
        it: 'Delta delle Acque festeggia una vittoria, ma [[catelyn-stark|Catelyn Stark]] siede nella sala grande con la sola Brienne. Le racconta del messaggio arrivato quella mattina: [[theon-greyjoy|Theon Greyjoy]] avrebbe ucciso i suoi due figli più piccoli. Le dice anche di aver mandato del vino a [[jaime-lannister|Jaime Lannister]] per sciogliergli la lingua. A mezzanotte scendono nelle segrete, e Catelyn chiede a Brienne di aspettare fuori dalla cella. Quando Jaime, ubriaco, comincia a deridere l’onore di Eddard, Catelyn chiede a Brienne la sua spada.',
        en: 'Riverrun celebrates a victory, but [[catelyn-stark|Catelyn Stark]] sits in the great hall with no one but Brienne. She tells her of the message that came that morning: [[theon-greyjoy|Theon Greyjoy]] is said to have killed her two youngest sons. She also tells her she has sent wine to [[jaime-lannister|Jaime Lannister]] to loosen his tongue. At midnight they go down to the dungeons, and Catelyn asks Brienne to wait outside the cell. When Jaime, drunk, starts to mock Eddard’s honor, Catelyn calls for Brienne’s sword.',
      },
    ),
    onScreen(
      [22, 165],
      { it: 'Il duello sul ponte', en: 'The duel on the bridge' },
      {
        it: '[[jaime-lannister|Jaime]] continua a provocare Brienne lungo la strada, indovinando che lei ha servito [[renly-baratheon|Renly]] e che lo amava; lei nega con rabbia di stare con Stannis e non vuole sentire le parole di Jaime su Renly e Loras. Tiene Jaime al guinzaglio, e lo sorveglia perfino mentre fa i suoi bisogni. Quando un contadino li vede, rifiuta di ucciderlo come Jaime insiste. Su un ponte Jaime le sottrae la spada di riserva e taglia le corde. Brienne lo affronta, lo sfinisce a calci e pugni, e lo ha appena battuto quando arrivano dei cavalieri dei Bolton guidati da Locke, che li fanno prigionieri entrambi.',
        en: '[[jaime-lannister|Jaime]] keeps baiting Brienne on the road, guessing that she served [[renly-baratheon|Renly]] and loved him; she angrily denies backing Stannis and will not hear his talk of Renly and Loras. She keeps Jaime on a leash, even watching him while he relieves himself. When a farmer sees them, she refuses Jaime’s urging to kill him. At a bridge Jaime snatches her spare sword and cuts his bonds. Brienne meets him, wears him down with kicks and punches, and has just beaten him when Bolton riders led by Locke arrive and take them both prisoner.',
      },
    ),
    onScreen(
      [23, 165],
      { it: 'Il suo peso in zaffiri', en: 'Her weight in sapphires' },
      {
        it: 'Legata schiena contro schiena con [[jaime-lannister|Jaime]] su un cavallo, Brienne lo sente avvertirla che quella notte gli uomini di Locke la stupreranno e che non deve opporsi, o la uccideranno. Lei risponde che si batterà anche a costo di morire. Al campo la trascinano via mentre scalcia e urla. Jaime dice a Locke che Brienne è l’erede di lord Selwyn di Tarth, l’Isola di Zaffiro, e che il padre pagherà in zaffiri il peso della figlia se non le verrà fatto del male. Locke richiama i suoi uomini, e la legano a un albero. Più tardi, quella notte, Locke taglia a Jaime la mano della spada.',
        en: 'Tied back to back with [[jaime-lannister|Jaime]] on a horse, Brienne hears him warn that Locke’s men will rape her that night and that she should not resist, or they will kill her. She says she will fight even if they kill her. At camp they drag her off kicking and screaming. Jaime tells Locke that Brienne is the heir of Lord Selwyn of Tarth, the Sapphire Isle, and that Selwyn will pay her weight in sapphires if she is unharmed. Locke calls his men back, and they tie her to a tree. Later that night Locke cuts off Jaime’s sword hand.',
      },
    ),
    onScreen(
      [24, 175],
      { it: 'Perché l’hai fatto', en: 'Why he helped' },
      {
        it: 'Gli uomini di Locke conducono verso Harrenhal Brienne e [[jaime-lannister|Jaime]], mutilato e febbricitante. Quella notte, accanto al fuoco, Jaime rifiuta di mangiare e dice di voler morire: lui era quella mano, e senza non è niente. Brienne gli dice di vivere per la vendetta, poi si arrabbia: è la prima volta che a Jaime viene tolto qualcosa, e lui si piange addosso. Jaime comincia a mangiare. Lei gli chiede perché l’abbia salvata dallo stupro, e lui non risponde.',
        en: 'Locke’s men lead Brienne and the maimed, feverish [[jaime-lannister|Jaime]] toward Harrenhal. That night by the fire Jaime refuses to eat and says he wants to die: he was that hand, and without it he is nothing. Brienne tells him to live for revenge, then turns angry: this is the first time he has had something taken from him, and he is moping. He starts to eat. She asks why he saved her from being raped, and he does not answer.',
      },
    ),
    onScreen(
      [25, 181],
      { it: 'Il bagno di Harrenhal', en: 'The bath at Harrenhal' },
      {
        it: 'A Harrenhal Locke consegna Brienne e [[jaime-lannister|Jaime]] a [[roose-bolton|Roose Bolton]]. Brienne si sta lavando nel bagno quando Jaime entra nudo nella stessa vasca, temendo di svenire e annegare. La schernisce per la morte di [[renly-baratheon|Renly]], e lei si alza in piedi davanti a lui, senza paura; Jaime si scusa e le chiede una tregua. Poi le racconta che il Re Folle voleva bruciare Approdo del Re con l’altofuoco, e che lui lo uccise per impedirlo. Sconvolta, Brienne gli chiede perché non l’abbia mai detto a nessuno. Quando Jaime sviene, lei lo afferra e chiama aiuto per lo Sterminatore di re; lui mormora che il suo nome è Jaime.',
        en: 'At Harrenhal, Locke hands Brienne and [[jaime-lannister|Jaime]] over to [[roose-bolton|Roose Bolton]]. Brienne is scrubbing herself in the bathhouse when Jaime walks naked into the same bath, afraid he will pass out and drown. He mocks her over [[renly-baratheon|Renly]]’s death, and she stands up to face him, unafraid; he apologizes and asks for a truce. Then he tells her that the Mad King meant to burn King’s Landing with wildfire, and that he killed him to stop it. Shocked, she asks why he never told anyone. As he faints she catches him and calls for help for the Kingslayer; he murmurs that his name is Jaime.',
      },
    ),
    onScreen(
      [26, 181],
      { it: 'Trattenuta a Harrenhal', en: 'Held at Harrenhal' },
      {
        it: 'Brienne cena con [[roose-bolton|Roose Bolton]] e [[jaime-lannister|Jaime]] e, seccata dai goffi tentativi di Jaime di tagliare la carne con una mano sola, lo aiuta. Roose dice che la cosa più sicura sarebbe ucciderli entrambi, ma accetta di mandare Jaime ad Approdo del Re se Jaime dirà a lord Tywin che non è stato Roose a mutilarlo. Brienne non partirà con lui: Roose la trattiene a Harrenhal, accusata di complicità in tradimento, nonostante le proteste di Jaime.',
        en: 'Brienne sups with [[roose-bolton|Roose Bolton]] and [[jaime-lannister|Jaime]] and, annoyed at Jaime’s clumsy attempts to cut his meat with one hand, helps him. Roose says the safest course would be to kill them both, but agrees to send Jaime to King’s Landing if Jaime tells Lord Tywin that Roose had no part in the maiming. Brienne is not to go with him: Roose keeps her at Harrenhal, charged with abetting treason, despite Jaime’s protests.',
      },
    ),
    onScreen(
      [27, 188],
      { it: 'L’orso e la fanciulla', en: 'The bear and the maiden' },
      {
        it: 'Prima di lasciare Harrenhal, [[jaime-lannister|Jaime]] dice a Brienne di avere un debito con lei, e lei gli chiede di ripagarlo mantenendo la promessa fatta a [[catelyn-stark|Catelyn]]: Jaime promette di riportare a Catelyn le figlie. Rimasta con Locke, che rifiuta i trecento dragoni d’oro offerti da lord Selwyn, convinto che Tarth sia ricca di zaffiri, Brienne viene gettata in una fossa con un orso e solo una spada di legno, mentre gli uomini di Locke cantano. Jaime torna e salta nella fossa. Il capitano della scorta colpisce l’orso con la balestra, i due vengono tirati fuori, e Locke non riesce a impedire a Brienne di partire con Jaime.',
        en: 'Before [[jaime-lannister|Jaime]] leaves Harrenhal, he tells Brienne that he owes her a debt, and she tells him to pay it by keeping his pledge to [[catelyn-stark|Catelyn]]: he promises to return Catelyn’s daughters. Left behind with Locke, who turns down the three hundred gold dragons her father offers, sure that Tarth is rich in sapphires, Brienne is thrown into a pit with a bear and only a wooden sword, while Locke’s men sing. Jaime comes back and leaps into the pit. The captain of his escort shoots the bear with a crossbow, the two are pulled out, and Locke cannot stop Brienne leaving with Jaime.',
      },
    ),
    onScreen(
      [30, 206],
      { it: 'Arrivo ad Approdo del Re', en: 'Into King’s Landing' },
      {
        it: 'Brienne porta [[jaime-lannister|Jaime]] ad Approdo del Re insieme a [[qyburn|Qyburn]], come aveva giurato a [[catelyn-stark|Catelyn]]. Jaime teme di essere riconosciuto in quello stato, senza la mano. Ma nessuno lo riconosce: un uomo che tira un carretto gli ordina di togliersi di mezzo e lo chiama campagnolo, e Brienne sorride a Jaime per rassicurarlo. Jaime si avvia verso la Fortezza Rossa e la sorella.',
        en: 'Brienne brings [[jaime-lannister|Jaime]] into King’s Landing with [[qyburn|Qyburn]], as she swore to [[catelyn-stark|Catelyn]]. Jaime fears being recognized in his state, with his hand gone. But no one knows him: a man pulling a cart orders him out of the way and calls him a country boy, and Brienne smiles to reassure Jaime. Jaime heads for the Red Keep and his sister.',
      },
    ),
    inBooks(
      [21, 145],
      { it: 'La galea sul fiume', en: 'The galley on the river' },
      {
        it: 'Brienne porta in barca lungo la Forca Rossa [[jaime-lannister|Jaime Lannister]], in catene, insieme a [[cleos-frey|Cleos Frey]], cugino di Jaime, per scambiarlo ad Approdo del Re con le figlie di [[catelyn-stark|Catelyn]]. Lei e Jaime si trattano con disprezzo. Accanto a una locanda bruciata Brienne si ferma a tirare giù e seppellire delle donne impiccate per essere andate con uomini dei Lannister, mentre Jaime la schernisce. Poi una galea mandata da Delta delle Acque a riprendere Jaime piomba su di loro. Mentre Jaime distrae l’equipaggio, Brienne si arrampica su una rupe e fa rotolare un masso sulla galea, affondandola. Quando Jaime le chiede se vuole i suoi ringraziamenti, lei lo respinge: agisce solo per il giuramento fatto a Catelyn.',
        en: 'Brienne takes [[jaime-lannister|Jaime Lannister]], in chains, down the Red Fork by skiff with his cousin [[cleos-frey|Cleos Frey]], to trade him in King’s Landing for [[catelyn-stark|Catelyn]]’s daughters. She and Jaime treat each other with contempt. By a burned inn she stops to cut down and bury women hanged for lying with Lannister men, while Jaime mocks her. Then a galley sent from Riverrun to bring Jaime back bears down on them. While Jaime distracts its crew, Brienne climbs a cliff and rolls a boulder onto the galley, sinking it. When Jaime asks whether she wants his thanks, she rebuffs him: she acts only for her oath to Catelyn.',
      },
    ),
    inBooks(
      [22, 155],
      { it: 'La strada sbagliata', en: 'The wrong road' },
      {
        it: 'Alla Locanda dell’Uomo in Ginocchio Brienne dice al ragazzo con la balestra che non vogliono fare del male a nessuno. Il cuoco li avverte dei fuorilegge, e lei compra i tre cavalli della locanda in cambio di un dragone d’oro ciascuno e della barca, un furto secondo Jaime. Rifiuta di fermarsi per la notte. A un villaggio bruciato il cuoco aveva consigliato un sentiero nel bosco; Brienne invece va a sud, e [[jaime-lannister|Jaime]] capisce che forse volevano tendere loro un’imboscata. Quella notte, mentre Jaime parla della Guardia reale, Brienne nega di aver ucciso [[renly-baratheon|Renly]]. Lo sveglia prima dell’alba per rimettersi in cammino.',
        en: 'At the Inn of the Kneeling Man, Brienne tells the boy with the crossbow that they mean no harm. The cook warns them of outlaws, and she buys the inn’s three horses for a golden dragon each and the skiff, robbed blind by Jaime’s reckoning. She refuses to stay the night. At a burned village the cook told them to take a path through the woods; Brienne heads south instead, and [[jaime-lannister|Jaime]] realizes they may have been set up for an ambush. That night, as Jaime talks of the Kingsguard, Brienne denies that she killed [[renly-baratheon|Renly]]. She wakes him before dawn to ride on.',
      },
    ),
    inBooks(
      [22, 165],
      { it: 'Più forte di Jaime', en: 'Stronger than Jaime' },
      {
        it: 'Dopo che degli arcieri hanno ucciso [[cleos-frey|Cleos]] sulla strada oltre Maidenpool, [[jaime-lannister|Jaime]] prende la spada del cugino e attacca Brienne, pur in catene. Si battono a lungo, e Jaime capisce che lei è più forte di lui; alla fine Brienne lo spinge in un torrente e lo vince. Poi i Bravi Camerati li circondano. Quattro mercenari afferrano Brienne. Jaime la avverte che verrà stuprata e le consiglia di non resistere, e cerca di salvarla dicendo al loro comandante che Tarth è l’Isola di Zaffiro e che lei frutterà un grosso riscatto.',
        en: 'After archers kill [[cleos-frey|Cleos]] on the road beyond Maidenpool, [[jaime-lannister|Jaime]] takes his cousin’s sword and attacks Brienne, chained as he is. They fight for a long time, and Jaime realizes she is stronger than he is; at last she forces him into a brook and beats him. Then the Brave Companions surround them. Four of the sellswords seize Brienne. Jaime warns her that she will be raped and advises her not to resist, and tries to save her by telling their commander that Tarth is the Sapphire Isle and she will fetch a high ransom.',
      },
    ),
    inBooks(
      [25, 175],
      { it: 'Il grido di Jaime', en: 'Jaime’s shout' },
      {
        it: 'Sulla strada per Harrenhal [[jaime-lannister|Jaime]] ha perso la mano della spada, e la ferita si infetta. Quando di notte alcuni dei Bravi Camerati vengono a stuprare Brienne, Jaime le dice di portare la mente lontano; lei vuole resistere. Jaime la salva di nuovo gridando “zaffiri” così forte che [[vargo-hoat|Vargo Hoat]] lo sente, e Brienne lo ringrazia. A Harrenhal Vargo li presenta a [[roose-bolton|Roose Bolton]], il cui guaritore, [[qyburn|Qyburn]], cura il moncherino di Jaime, e Jaime gli chiede di occuparsi anche delle ferite di Brienne.',
        en: 'On the way to Harrenhal, [[jaime-lannister|Jaime]] has lost his sword hand, and the wound festers. When some of the Brave Companions come in the night to rape Brienne, Jaime tells her to take her mind far away; she means to resist. He saves her again by shouting “sapphires” loud enough for [[vargo-hoat|Vargo Hoat]] to hear, and she thanks him. At Harrenhal Vargo presents them to [[roose-bolton|Roose Bolton]], whose healer [[qyburn|Qyburn]] tends Jaime’s stump, and Jaime asks Qyburn to see to Brienne’s wounds as well.',
      },
    ),
    inBooks(
      [26, 181],
      { it: 'Il premio di Vargo', en: 'Vargo’s prize' },
      {
        it: 'Nel bagno di Harrenhal [[jaime-lannister|Jaime]] racconta a Brienne come uccise re Aerys, che voleva bruciare Approdo del Re con l’altofuoco. Quando lei gli chiede perché nessun altro conosca questa storia, risponde che la Guardia reale custodisce i segreti del re, e che [[eddard-stark|Eddard Stark]] non gli avrebbe mai creduto. Jaime sta per svenire, e Brienne chiama [[qyburn|Qyburn]]. Poi Qyburn le porta un abito rosa, e vengono condotti da [[roose-bolton|Roose Bolton]]. Brienne chiede notizie di [[arya-stark|Arya]], e Roose dice che per un po’ era perduta, ma ora è stata ritrovata. Roose lascia andare Jaime da lord Tywin, ma non priverà [[vargo-hoat|Vargo Hoat]] di entrambi i suoi premi: Brienne resta.',
        en: 'In the bathhouse at Harrenhal, [[jaime-lannister|Jaime]] tells Brienne how he killed King Aerys, who meant to burn King’s Landing with wildfire. When she asks why no one else knows the tale, he says the Kingsguard keep the king’s secrets, and that [[eddard-stark|Eddard Stark]] would never have believed him. He nearly faints, and she calls for [[qyburn|Qyburn]]. Then Qyburn brings her a pink gown, and they are taken before [[roose-bolton|Roose Bolton]]. Brienne asks after [[arya-stark|Arya]], and Roose says she was lost for a time but has been found. Roose lets Jaime go to Lord Tywin, but will not deprive [[vargo-hoat|Vargo Hoat]] of both his prizes: Brienne stays.',
      },
    ),
    inBooks(
      [27, 188],
      { it: 'La fossa dell’orso', en: 'The bear pit' },
      {
        it: 'Partito Jaime, [[vargo-hoat|Vargo Hoat]] trattiene Brienne a Harrenhal, ancora convinto che a Tarth ci siano zaffiri, anche se il padre di lei ha offerto trecento dragoni. Brienne gli stacca un orecchio con un morso, e Vargo la fa gettare nella fossa dell’orso del castello con una sola spada da torneo. [[jaime-lannister|Jaime]], che ha fatto tornare indietro la scorta, la trova lì. Salta nella fossa e tiene a bada l’orso finché gli uomini di [[steelshanks-walton|Walton Gambe d’Acciaio]] non lo crivellano di quadrelli. Vargo, bendato dove aveva l’orecchio, non può fermarli. Quando Brienne chiede a Jaime perché sia tornato, lui risponde di averla sognata.',
        en: 'After Jaime leaves, [[vargo-hoat|Vargo Hoat]] keeps Brienne at Harrenhal, still sure there are sapphires on Tarth, though her father has offered three hundred dragons. She bites off Vargo’s ear, and he has her thrown into the castle’s bear pit with only a tourney sword. [[jaime-lannister|Jaime]], who has turned his escort back, finds her there. He jumps into the pit and holds off the bear until [[steelshanks-walton|Steelshanks Walton]]’s men fill it with quarrels. Vargo, bandaged where his ear was, cannot stop them. When Brienne asks Jaime why he came back, he says he dreamed of her.',
      },
    ),
    // Brienne, Pod and Jaime’s road (#1775). The show sends her out with
    // Podrick at 34; the books send her alone at Jaime IX (216), and her
    // search is A Feast for Crows’. A show story on her road sits at the
    // Brienne chapter of A Feast for Crows that its episode page lists
    // (#852): Brienne III (240) for 35, Brienne VI (257) for 37 and
    // Brienne VIII (268) for 40.
    onScreen(
      [31, 206],
      { it: 'Una parola con Margaery', en: 'A word with Margaery' },
      {
        it: 'Brienne chiede a [[margaery-tyrell|Margaery Tyrell]], che è con la nonna [[olenna-tyrell|Olenna]], di parlarle in privato. Racconta a Margaery come è morto [[renly-baratheon|Renly]]: l’ombra che lo ha ucciso aveva il volto di [[stannis-baratheon|Stannis]], e Brienne giura di vendicare il loro re. Margaery le ricorda che ora il loro re è [[joffrey-baratheon|Joffrey]]. Più tardi, nel parco degli dèi, Brienne ricorda a [[jaime-lannister|Jaime]] il giuramento di riportare a casa le figlie di [[catelyn-stark|Catelyn]]. Catelyn è morta, risponde Jaime, anche [[arya-stark|Arya]] è probabilmente morta, e per [[sansa-stark|Sansa]] non c’è posto più sicuro di Approdo del Re. Brienne gli chiede di guardarla negli occhi e di dirlo, e Jaime non ci riesce.',
        en: 'Brienne asks [[margaery-tyrell|Margaery Tyrell]], who is with her grandmother [[olenna-tyrell|Olenna]], for a word in private. She tells Margaery how [[renly-baratheon|Renly]] died: the shadow that killed him had [[stannis-baratheon|Stannis]]’s face, and Brienne swears to avenge their king. Margaery reminds her that their king is now [[joffrey-baratheon|Joffrey]]. Later, in the godswood, Brienne holds [[jaime-lannister|Jaime]] to his oath to return [[catelyn-stark|Catelyn]]’s daughters. Catelyn is dead, Jaime answers, [[arya-stark|Arya]] is probably dead too, and nowhere is safer for [[sansa-stark|Sansa]] than King’s Landing. Brienne asks him to look her in the eye and say so, and Jaime cannot.',
      },
    ),
    onScreen(
      [32, 204],
      { it: 'La domanda di Cersei', en: 'Cersei’s question' },
      {
        it: 'Al banchetto per le nozze di re [[joffrey-baratheon|Joffrey]], Brienne si inchina davanti al re e alla regina [[margaery-tyrell|Margaery]]. Joffrey la scambia per la donna che ha ucciso [[renly-baratheon|Renly]], e Margaery lo corregge subito. [[cersei-lannister|Cersei]] ringrazia Brienne per averle riportato sano e salvo il fratello [[jaime-lannister|Jaime]]; Brienne risponde che è stato Jaime a salvare lei più di una volta. Cersei osserva che Brienne ha servito Renly, poi [[catelyn-stark|Catelyn]], e ora Jaime. Brienne risponde di non servire Jaime. Cersei le chiede se è innamorata di lui, e Brienne se ne va senza rispondere.',
        en: 'At the feast for King [[joffrey-baratheon|Joffrey]]’s wedding, Brienne bows before the king and Queen [[margaery-tyrell|Margaery]]. Joffrey takes her for the woman who killed [[renly-baratheon|Renly]], and Margaery quickly corrects him. [[cersei-lannister|Cersei]] thanks Brienne for bringing her brother [[jaime-lannister|Jaime]] back safely; Brienne answers that it was Jaime who saved her life more than once. Cersei remarks that Brienne served Renly, then [[catelyn-stark|Catelyn]], and now Jaime. Brienne says that she does not serve Jaime. Cersei asks whether Brienne loves Jaime, and Brienne leaves without answering.',
      },
    ),
    onScreen(
      [34, 216],
      { it: 'Giuramento', en: 'Oathkeeper' },
      {
        it: '[[jaime-lannister|Jaime]] chiede a Brienne di trovare [[sansa-stark|Sansa]], scomparsa dalla città, e di portarla in un posto sicuro, lontano da [[cersei-lannister|Cersei]]. Le dà un’armatura nuova e la spada d’acciaio di Valyria che [[tywin-lannister|Tywin]] ha regalato a Jaime, forgiata dallo spadone del padre di Sansa, [[eddard-stark|Eddard Stark]]. Le affida anche uno scudiero, [[podrick-payne|Podrick Payne]]. Brienne pensa che il ragazzo la rallenterà, ma accetta. Prima di partire chiama la spada Giuramento e giura di trovare Sansa, per Jaime e per [[catelyn-stark|Catelyn]].',
        en: '[[jaime-lannister|Jaime]] asks Brienne to find [[sansa-stark|Sansa]], who has vanished from the city, and to take her somewhere safe, far from [[cersei-lannister|Cersei]]. He gives Brienne a new suit of armour and the Valyrian steel sword that [[tywin-lannister|Tywin]] gave Jaime, forged from the greatsword of Sansa’s father, [[eddard-stark|Eddard Stark]]. He also gives her a squire, [[podrick-payne|Podrick Payne]]. Brienne thinks the boy will slow her down, but accepts. Before she leaves, she names the sword Oathkeeper and swears to find Sansa, for Jaime and for [[catelyn-stark|Catelyn]].',
      },
    ),
    onScreen(
      [35, 240, 'the-road-north'],
      { it: 'La strada verso nord', en: 'The road north' },
      {
        it: 'Lungo la strada [[podrick-payne|Podrick]] è più d’impiccio che d’aiuto: non sa governare il cavallo e dà fuoco a un coniglio che sta cucinando. Brienne prova a scioglierlo dal giuramento di scudiero, ma Pod non se ne va. Sono diretti al Castello Nero, dove Brienne pensa che [[sansa-stark|Sansa]] possa essersi rifugiata dal fratellastro [[jon-snow|Jon Snow]]. Quando Brienne chiede a Pod che cosa facesse per [[tyrion-lannister|Tyrion]], Pod risponde che per lo più versava il vino a Tyrion. Poi le racconta di aver ucciso [[mandon-moore|ser Mandon Moore]] della Guardia reale, piantandogli una lancia nella testa, quando ser Mandon ha cercato di uccidere Tyrion nella battaglia delle Acque Nere. Brienne lascia che Pod la aiuti a togliersi l’armatura.',
        en: 'On the road, [[podrick-payne|Podrick]] is more hindrance than help: he struggles with his horse and sets fire to a rabbit he is cooking. Brienne tries to release him from his vow as her squire, but he will not go. They are bound for Castle Black, where Brienne thinks [[sansa-stark|Sansa]] may have gone to her half-brother [[jon-snow|Jon Snow]]. When Brienne asks what Pod did for [[tyrion-lannister|Tyrion]], Pod says that he mostly poured Tyrion’s wine. Then he tells her that he killed [[mandon-moore|Ser Mandon Moore]] of the Kingsguard, driving a spear through the knight’s head, when Ser Mandon tried to kill Tyrion in the Battle of the Blackwater. Brienne lets Pod help her out of her armour.',
      },
    ),
    onScreen(
      [37, 257, 'a-pie-at-the-inn'],
      { it: 'Un pasticcio alla locanda', en: 'A pie at the inn' },
      {
        it: 'In una locanda [[hot-pie|Frittella]] serve a Brienne e a [[podrick-payne|Podrick]] un pasticcio di rognone e si dilunga a spiegare come lo ha fatto. Quando Brienne dice di essere al servizio di [[catelyn-stark|lady Catelyn]] e di cercare [[sansa-stark|Sansa]], Frittella dà degli Stark dei traditori e se ne va. Pod avverte Brienne che parlare a tutti della loro ricerca è pericoloso. Ma mentre ripartono, Frittella porta loro un pane a forma di lupo: non sa niente di Sansa, ma ha visto viva la sorella di Sansa, [[arya-stark|Arya]], con [[sandor-clegane|il Mastino]]. Brienne credeva che Arya fosse morta. Pod ne deduce che il Mastino cercherà di farsi pagare un riscatto dalla zia di Arya, [[lysa-arryn|Lysa Arryn]], e i due partono per il Nido dell’Aquila.',
        en: 'At an inn, [[hot-pie|Hot Pie]] serves Brienne and [[podrick-payne|Podrick]] a kidney pie and talks at length about how he made it. When Brienne says that she is in [[catelyn-stark|Lady Catelyn]]’s service, searching for [[sansa-stark|Sansa]], Hot Pie calls the Starks traitors and walks off. Pod warns Brienne that telling everyone about their search is dangerous. But as they leave, Hot Pie brings them a loaf shaped like a wolf: he knows nothing of Sansa, but he has seen Sansa’s sister [[arya-stark|Arya]] alive, with [[sandor-clegane|the Hound]]. Brienne thought Arya was dead. Pod reasons that the Hound will try to ransom Arya to her aunt, [[lysa-arryn|Lysa Arryn]], and the two set out for the Eyrie.',
      },
    ),
    onScreen(
      [40, 268],
      {
        it: 'Sulla strada per la Porta Insanguinata',
        en: 'On the road to the Bloody Gate',
      },
      {
        it: 'Sulla strada per la Porta Insanguinata, Brienne e [[podrick-payne|Podrick]] incontrano una ragazzina che si esercita con una spada sottile. Quando torna il compagno della ragazzina, Pod lo riconosce subito: è [[sandor-clegane|Sandor Clegane]], il Mastino. Brienne capisce che la ragazzina è [[arya-stark|Arya]], e le racconta del giuramento fatto da Brienne a [[catelyn-stark|Catelyn]]. Il Mastino nota la spada dei Lannister che Brienne porta, e Brienne ammette di averla avuta da [[jaime-lannister|Jaime]]. Arya non vuole andare con Brienne. Il Mastino deride Brienne: per Arya non c’è più un posto sicuro, e la zia di Arya, [[lysa-arryn|Lysa Arryn]], è morta. Combattono finché Brienne strappa a morsi un pezzo d’orecchio a Sandor, lo colpisce con una pietra e lo fa cadere da un dirupo. Intanto Arya è sparita, e Brienne e Pod la cercano invano.',
        en: 'On the way to the Bloody Gate, Brienne and [[podrick-payne|Podrick]] come upon a girl practising with a thin sword. When the girl’s companion returns, Pod knows him at once: [[sandor-clegane|Sandor Clegane]], the Hound. Brienne realizes that the girl is [[arya-stark|Arya]], and tells Arya of the oath Brienne swore to [[catelyn-stark|Catelyn]]. The Hound sees the Lannister sword Brienne carries, and Brienne admits that [[jaime-lannister|Jaime]] gave it to her. Arya will not go with Brienne. The Hound mocks Brienne: there is no safe place left for Arya, and Arya’s aunt, [[lysa-arryn|Lysa Arryn]], is dead. They fight until Brienne bites off part of Sandor’s ear, beats him with a rock and sends him over the edge of a cliff. By then Arya has slipped away, and Brienne and Pod search for her in vain.',
      },
    ),
    inBooks(
      [31, 206],
      { it: 'Accusata alla Fortezza Rossa', en: 'Accused at the Red Keep' },
      {
        it: 'Brienne arriva ad Approdo del Re con [[jaime-lannister|Jaime]] e con la scorta di [[steelshanks-walton|Walton Gambe d’Acciaio]]. Lungo la strada hanno saputo della morte di [[robb-stark|Robb Stark]] e di [[catelyn-stark|Catelyn]], e Jaime anche di quella di re [[joffrey-baratheon|Joffrey]]. Alla Fortezza Rossa [[loras-tyrell|ser Loras Tyrell]], ancora convinto che Brienne abbia ucciso [[renly-baratheon|Renly]], la affronta con la spada in pugno. Jaime ordina a Loras di rinfoderare la spada, e fa arrestare Brienne, per proteggerla, e rinchiudere in una cella di una torre.',
        en: 'Brienne rides into King’s Landing with [[jaime-lannister|Jaime]] and the escort of [[steelshanks-walton|Steelshanks Walton]]. On the road they have heard of the deaths of [[robb-stark|Robb Stark]] and [[catelyn-stark|Catelyn]], and Jaime of King [[joffrey-baratheon|Joffrey]]’s too. At the Red Keep, [[loras-tyrell|Ser Loras Tyrell]], who still believes that Brienne killed [[renly-baratheon|Renly]], confronts her with his sword drawn. Jaime orders Loras to sheathe the sword, and has Brienne arrested, for her own protection, and taken to a cell in a tower.',
      },
    ),
    inBooks(
      [35, 216],
      { it: 'Fuori dalla torre', en: 'Out of the tower' },
      {
        it: '[[jaime-lannister|Jaime]] fa portare Brienne fuori dalla cella insieme a [[loras-tyrell|ser Loras Tyrell]], che dopo averle parlato ora crede che lei possa essere innocente della morte di [[renly-baratheon|Renly]]. Congedato Loras, Jaime dice a Brienne di credere innocente anche il fratello, [[tyrion-lannister|Tyrion]], e che la ragazza appena mandata al Nord come [[arya-stark|Arya Stark]] non è Arya. Le chiede di trovare e proteggere le figlie di [[catelyn-stark|Catelyn]], come avevano giurato entrambi. Le dà la spada d’acciaio di Valyria che [[tywin-lannister|Tywin]] ha regalato a Jaime, forgiata con l’acciaio dello spadone di [[eddard-stark|Eddard Stark]], e le chiede di chiamarla Giuramento. Le dà anche del denaro, una cotta di maglia, uno scudo e una lettera firmata da re [[tommen-baratheon|Tommen]]. Jaime le confida che [[sansa-stark|Sansa]] è per lui l’ultima occasione di riscattarsi.',
        en: '[[jaime-lannister|Jaime]] has Brienne brought from her cell with [[loras-tyrell|Ser Loras Tyrell]], who, having talked with her, now believes she may be innocent of [[renly-baratheon|Renly]]’s death. When Loras has gone, Jaime tells Brienne that he believes his brother [[tyrion-lannister|Tyrion]] innocent too, and that the girl just sent north as [[arya-stark|Arya Stark]] is not Arya. He asks Brienne to find and protect [[catelyn-stark|Catelyn]]’s daughters, as both of them swore to do. He gives her the Valyrian steel sword that [[tywin-lannister|Tywin]] gave Jaime, forged from the steel of [[eddard-stark|Eddard Stark]]’s greatsword, and asks her to call it Oathkeeper. He also gives her money, a mail shirt, a shield and a letter signed by King [[tommen-baratheon|Tommen]]. [[sansa-stark|Sansa]], Jaime tells her, is his last chance for honour.',
      },
    ),
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [43, 230],
      { it: 'Cavalieri erranti sulla strada', en: 'Hedge knights on the road' },
      {
        it: 'Brienne cerca [[sansa-stark|Sansa Stark]], come le ha chiesto [[jaime-lannister|Jaime]], e lungo le strade chiede di una fanciulla di alto lignaggio senza mai fare il nome di Sansa. Oltre Rosby divide l’accampamento con due cavalieri erranti, ser Illifer e ser Creighton. Sullo scudo di Brienne Illifer nota il pipistrello di una casata caduta in disgrazia, uno scudo che Jaime aveva preso a Harrenhal, e capisce che lei è Brienne, la donna accusata di aver ucciso [[renly-baratheon|re Renly]]. Brienne nega, e i due cavalieri viaggiano con lei verso Duskendale. Lungo la strada un terzo cavaliere errante, ser Shadrich, le confida che anche lui cerca Sansa, per una borsa d’oro offerta da [[varys|Varys]]. Quella notte, in una locanda, Brienne se ne va da sola, giurando di non deludere Jaime come ha deluso Renly e lady [[catelyn-stark|Catelyn]].',
        en: 'Brienne is searching for [[sansa-stark|Sansa Stark]], as [[jaime-lannister|Jaime]] charged her to, and along the roads she asks after a highborn maid without ever saying Sansa’s name. Past Rosby she shares a camp with two hedge knights, Ser Illifer and Ser Creighton. Illifer notices the bat of a disgraced house on her shield, a shield Jaime took from Harrenhal, and works out that she is Brienne, the woman said to have killed [[renly-baratheon|King Renly]]. Brienne denies it, and the two knights ride with her toward Duskendale. On the road a third hedge knight, Ser Shadrich, tells her privately that he is looking for Sansa too, for a purse of gold [[varys|Varys]] has offered. That night, at an inn, Brienne slips away alone, swearing not to fail Jaime as she failed Renly and Lady [[catelyn-stark|Catelyn]].',
      },
    ),
    inBooks(
      [43, 235, 'the-boy-who-follows-her'],
      { it: 'Il ragazzo che la segue', en: 'The boy who follows her' },
      {
        it: 'A Duskendale il maestro del castello dice a Brienne che molti sono venuti prima di lei a chiedere di Sansa e di [[dontos-hollard|ser Dontos Hollard]]. Le racconta di quando lord Darklyn prese in ostaggio re Aerys, che poi fece uccidere o privare dei titoli quasi tutti i Darklyn e gli Hollard; Dontos, allora un ragazzo, si salvò perché ser Barristan chiese al re di risparmiarlo. Il castellano dice che Duskendale sarebbe l’ultimo posto dove Dontos fuggirebbe. In una locanda un confratello nano parla a Brienne di un uomo di Maidenpool che si vanta di aver gabbato un giullare in cerca di un passaggio per tre oltre il Mare Stretto. Brienne riparte verso Maidenpool, e accampata vicino a un castello in rovina scopre il ragazzo che la segue da Rosby: è [[podrick-payne|Podrick Payne]], che chiede di restare con lei.',
        en: 'At Duskendale the castle’s maester tells Brienne that many have come before her asking after Sansa and [[dontos-hollard|Ser Dontos Hollard]]. He tells her how Lord Darklyn once took King Aerys hostage, and how Aerys afterwards had nearly every Darklyn and Hollard killed or attainted; Dontos, a boy then, lived because Ser Barristan asked the king to spare him. The castellan says Duskendale is the last place Dontos would have fled to. At an inn a dwarf brother tells Brienne of a man in Maidenpool who boasts of fooling a fool who sought passage for three across the narrow sea. Brienne rides on toward Maidenpool, and camped by a ruined castle she catches the boy who has followed her since Rosby: it is [[podrick-payne|Podrick Payne]], who asks to stay with her.',
      },
    ),
    inBooks(
      [43, 240],
      { it: 'Alle porte di Maidenpool', en: 'The gates of Maidenpool' },
      {
        it: 'Alle porte della città un sergente vuole prendere a un contadino le uova e la moglie, e Brienne sguaina la spada; [[hyle-hunt|ser Hyle Hunt]] arriva prima che Brienne debba combattere. Hyle la porta da lord Randyll Tarly, che le chiede se ha ucciso [[renly-baratheon|Renly]] e dice che dovrebbe rimandarla a Tarth. Brienne gli mostra il mandato del re che le ha dato [[jaime-lannister|Jaime]] e dice che cerca [[sansa-stark|Sansa]]. Randyll risponde che Sansa non è a Maidenpool, né nella Valle, perché lady [[lysa-arryn|Lysa Arryn]] è morta, e Brienne ne resta sconvolta. In una taverna Brienne ricorda la scommessa che Hyle e altri giovani cavalieri fecero su di lei ad Alto Giardino. Poi [[nimble-dick|Dick lo Svelto]] le racconta di un giullare che ha mandato a una vecchia cala di contrabbandieri, e per una bella somma accetta di portarla lì.',
        en: 'At the gates of Maidenpool a serjeant means to take a farmer’s eggs and his wife, and Brienne draws her sword; [[hyle-hunt|Ser Hyle Hunt]] arrives before Brienne has to fight. Hyle takes her to Lord Randyll Tarly, who asks whether she killed [[renly-baratheon|Renly]] and says he should ship her back to Tarth. Brienne shows him the king’s writ [[jaime-lannister|Jaime]] gave her and says she is seeking [[sansa-stark|Sansa]]. Randyll answers that Sansa is not in Maidenpool, nor in the Vale, since Lady [[lysa-arryn|Lysa Arryn]] is dead, and Brienne is shocked. In a tavern Brienne remembers the wager Hyle and other young knights made on her at Highgarden. Then [[nimble-dick|Nimble Dick]] tells her of a fool he sent to an old smugglers’ cove, and for a good sum agrees to take her there.',
      },
    ),
    inBooks(
      [43, 246, 'the-ruins-of-the-whispers'],
      { it: 'Le rovine dei Sussurri', en: 'The ruins of the Whispers' },
      {
        it: '[[podrick-payne|Podrick]] sorprende [[nimble-dick|Dick lo Svelto]] a frugare nelle bisacce di Brienne, ma a Brienne non resta che seguire Dick fino a Punta della Chela Spezzata. Alle rovine dei Sussurri scatta la trappola: il giullare è Shagwell, uno dei Bravi Camerati, e uccide Dick con la sua mazza ferrata. Shagwell dice che [[rorge|Rorge]] è andato a Saltpans, e che la figlia di lord Stark è stata vista l’ultima volta con [[sandor-clegane|Sandor Clegane]]. Brienne abbatte con Giuramento i due compagni di Shagwell, e un sasso lanciato da Podrick colpisce Shagwell alla testa. Brienne costringe Shagwell a scavare una fossa per Dick, e uccide Shagwell quando lui la attacca. Sulla tomba lascia due draghi d’oro. Poi dal muro in rovina ride [[hyle-hunt|Hyle Hunt]]: lord Randyll lo ha mandato a restare al fianco di Brienne nel caso trovi Sansa.',
        en: '[[podrick-payne|Podrick]] catches [[nimble-dick|Nimble Dick]] going through Brienne’s saddlebags, but Brienne has no choice but to follow Dick to Crackclaw Point. At the ruins of the Whispers the trap is sprung: the fool is Shagwell, one of the Brave Companions, and he kills Dick with his morningstar. Shagwell says that [[rorge|Rorge]] has gone to the Saltpans, and that Lord Stark’s daughter was last seen with [[sandor-clegane|Sandor Clegane]]. Brienne cuts down Shagwell’s two companions with Oathkeeper, and a stone thrown by Podrick strikes Shagwell in the head. Brienne makes Shagwell dig a grave for Dick, and kills Shagwell when he attacks her. She leaves two gold dragons on the grave. Then [[hyle-hunt|Hyle Hunt]] laughs from the ruined wall: Lord Randyll has sent him to stay at Brienne’s side in case she finds Sansa.',
      },
    ),
    inBooks(
      [57, 251, 'with-septon-meribald'],
      { it: 'Con septon Meribald', en: 'With Septon Meribald' },
      {
        it: 'Tornato a Maidenpool, [[hyle-hunt|Hyle Hunt]] riferisce a lord Randyll Tarly che Brienne ha ucciso tre dei Bravi Camerati. Randyll avverte ancora una volta Brienne di smettere di giocare al cavaliere, ma Brienne non rinuncia a cercare [[sansa-stark|Sansa]]. Il mattino dopo Hyle spiega a Brienne e a [[podrick-payne|Podrick]] come trovare [[sandor-clegane|Sandor Clegane]]: il Mastino non si è unito a [[beric-dondarrion|Beric Dondarrion]], e la parte della banda di Beric nella scorreria a Saltpans è una voce messa in giro da lord Randyll per mettere il popolo contro Beric. Hyle propone di andare a Saltpans con un septon esperto delle Terre dei Fiumi. Quando Brienne rifiuta di viaggiare con lui, Hyle dice di non essere più al servizio di lord Tarly. Partono con septon Meribald, che li avverte degli uomini spezzati che potrebbero incontrare lungo la strada.',
        en: 'Back in Maidenpool, [[hyle-hunt|Hyle Hunt]] tells Lord Randyll Tarly that Brienne has killed three of the Brave Companions. Randyll warns Brienne once more against playing at knighthood, but Brienne will not give up her search for [[sansa-stark|Sansa]]. The next morning Hyle tells Brienne and [[podrick-payne|Podrick]] how to find [[sandor-clegane|Sandor Clegane]]: the Hound has not joined [[beric-dondarrion|Beric Dondarrion]], and the part of Beric’s band in the raid on the Saltpans is a rumour Lord Randyll spread to turn the smallfolk against Beric. Hyle proposes that they go to the Saltpans with a septon who knows the riverlands well. When Brienne refuses to travel with him, Hyle says he is no longer in Lord Tarly’s service. They set out with Septon Meribald, who warns them of the broken men they may meet on the road.',
      },
    ),
    inBooks(
      [44, 257],
      { it: 'Il Confratello Anziano', en: 'The Elder Brother' },
      {
        it: 'Sull’Isola Silenziosa Brienne e i suoi compagni vengono portati dal Confratello Anziano. In privato Brienne dice di cercare una ragazza di alto lignaggio, e il Confratello Anziano capisce che si tratta di [[sansa-stark|Sansa]]. Le dice che cerca la Stark sbagliata: il Mastino ha preso [[arya-stark|Arya]]. Le dice anche che [[sandor-clegane|Sandor Clegane]] è morto, che lo ha seppellito lui stesso, e che un altro fuorilegge ha preso l’elmo del Mastino dalla tomba e lo ha portato a Saltpans. Un tempo il Confratello Anziano era un cavaliere e combatté per il principe Rhaegar sul Tridente. Esorta Brienne a tornare a casa. Brienne piange, gli racconta la sua storia e dice che deve provare a salvare la ragazza, o morire nel tentativo.',
        en: 'On the Quiet Isle, Brienne and her companions are taken to the Elder Brother. In private Brienne says she seeks a highborn girl, and the Elder Brother knows she means [[sansa-stark|Sansa]]. He tells her that she seeks the wrong Stark: the Hound took [[arya-stark|Arya]]. He also tells her that [[sandor-clegane|Sandor Clegane]] is dead, that the Elder Brother buried him himself, and that another outlaw took the Hound’s helm from the grave and wore it at the Saltpans. The Elder Brother was once a knight who fought for Prince Rhaegar on the Trident. He urges Brienne to go home. Brienne weeps, tells him her story, and says she has to try to save the girl, or die in the attempt.',
      },
    ),
    inBooks(
      [37, 263],
      { it: 'La locanda all’incrocio', en: 'The inn at the crossroads' },
      {
        it: 'Vicino alla locanda all’incrocio il gruppo di Brienne passa accanto a uomini impiccati agli alberi con un pezzo di salgemma in bocca, forse predoni di Saltpans impiccati dai fuorilegge di [[beric-dondarrion|lord Beric]]. Alla locanda il fabbro, [[gendry|Gendry]], somiglia tanto a [[renly-baratheon|Renly]] che Brienne quasi vacilla. Portando da mangiare a Gendry alla forgia, gli fa notare quanto somigli a [[robert-baratheon|re Robert]], ma arrivano dei cavalieri. Tra loro Brienne riconosce [[biter|Mordente]]; il loro capo porta l’elmo del Mastino e minaccia di uccidere una ragazza se scocca la sua balestra. Brienne sguaina Giuramento. L’uomo con l’elmo la carica, e Brienne lo trafigge. L’uomo è [[rorge|Rorge]], e muore. Poi Mordente getta a terra Brienne, le rompe le ossa del viso e del braccio e le morde la faccia, mentre intorno risuonano le spade.',
        en: 'Near the inn at the crossroads Brienne’s party passes men hanged from the trees with rock salt in their mouths, likely raiders of the Saltpans hanged by [[beric-dondarrion|Lord Beric]]’s outlaws. At the inn the smith, [[gendry|Gendry]], looks so like [[renly-baratheon|Renly]] that Brienne is nearly floored. Bringing Gendry food at his forge, she remarks on how like [[robert-baratheon|King Robert]] he looks, but riders arrive. Among them Brienne recognizes [[biter|Biter]]; their leader wears the Hound’s helm and threatens to kill a girl if she fires her crossbow. Brienne draws Oathkeeper. The man in the helm charges her, and Brienne runs him through. The man is [[rorge|Rorge]], and he dies. Then Biter knocks Brienne down, breaks the bones of her face and her arm, and bites into her face as swords clash around them.',
      },
    ),
    inBooks(
      [58, 268, 'the-hooded-lady'],
      { it: 'La signora incappucciata', en: 'The hooded lady' },
      {
        it: 'Ferita gravemente e in preda alla febbre, Brienne viene portata via dai fuorilegge. Viene a sapere che [[biter|Mordente]] è morto, trafitto dalla lancia di [[gendry|Gendry]]. In una grotta [[thoros-of-myr|Thoros di Myr]] le racconta che il fuoco di [[beric-dondarrion|lord Beric]] si è spento e che ora li guida un’ombra più cupa. Portata con [[podrick-payne|Podrick]] e [[hyle-hunt|Hyle]] davanti a Lady Stoneheart, Brienne vede posare davanti a Lady Stoneheart Giuramento e il mandato di re [[tommen-baratheon|Tommen]]. Lady Stoneheart si toglie il cappuccio: è [[catelyn-stark|Catelyn Stark]], tornata dalla tomba. Thoros dice che lord Beric le ha dato il bacio della vita, a costo della propria. Lady Stoneheart ordina a Brienne di uccidere [[jaime-lannister|Jaime]] o di essere impiccata. Brienne rifiuta di scegliere, e i tre vengono issati con il cappio al collo; Brienne grida una parola.',
        en: 'Badly hurt and in a fever, Brienne is carried off by the outlaws. She learns that [[biter|Biter]] is dead, killed by [[gendry|Gendry]]’s spear. In a cave, [[thoros-of-myr|Thoros of Myr]] tells her that [[beric-dondarrion|Lord Beric]]’s fire has gone out and a grimmer shadow leads them now. Brought with [[podrick-payne|Podrick]] and [[hyle-hunt|Hyle]] before Lady Stoneheart, Brienne sees Oathkeeper and her writ from King [[tommen-baratheon|Tommen]] laid before Lady Stoneheart. Lady Stoneheart lowers her hood: she is [[catelyn-stark|Catelyn Stark]], risen from the grave. Thoros says that Lord Beric gave her the kiss of life, at the cost of his own. Lady Stoneheart orders Brienne to kill [[jaime-lannister|Jaime]] or hang. Brienne refuses to choose, and the three are hoisted with nooses around their necks; Brienne screams a word.',
      },
    ),
    // Winterfell, the fifth stage (#1870).
    onScreen(
      [41, 267, 'separate-ways'],
      { it: 'Strade separate', en: 'Separate ways' },
      {
        it: '[[podrick-payne|Podrick]] cerca di decidere dove andare con Brienne, ma lei non vuole nessuno al seguito. Pod le ricorda il giuramento fatto a [[jaime-lannister|Jaime]] di trovare le ragazze Stark, e Brienne risponde che [[arya-stark|Arya]] non ha voluto la sua protezione. Ad Approdo del Re Pod non era al sicuro, dice Brienne, ma ora che sono lontani dalla capitale lo è, e le loro strade possono separarsi. Li supera una carrozza che porta [[petyr-baelish|Petyr Baelish]] e [[sansa-stark|Sansa]], e Brienne non sa quanto è vicina alla sua meta.',
        en: '[[podrick-payne|Podrick]] tries to plan where Brienne and he go next, but she wants no one following her. Pod reminds her of the oath she swore to [[jaime-lannister|Jaime]] to find the Stark girls, and Brienne answers that [[arya-stark|Arya]] did not want her protection. Pod was not safe in King’s Landing, Brienne says, but now that they are far from the capital he is, and they can go their separate ways. A carriage carrying [[petyr-baelish|Petyr Baelish]] and [[sansa-stark|Sansa]] passes them, and Brienne does not know how close her goal is.',
      },
    ),
    onScreen(
      [42, 267],
      { it: 'Un altro rifiuto', en: 'Refused again' },
      {
        it: 'In una locanda [[podrick-payne|Podrick]] nota [[sansa-stark|Sansa]] con [[petyr-baelish|Petyr Baelish]]. Brienne li affronta e offre a Sansa la sua protezione, in nome del giuramento fatto alla madre di Sansa, [[catelyn-stark|Catelyn]]. Petyr ricorda che Brienne è stata accusata di aver ucciso [[renly-baratheon|Renly]]. Sansa rifiuta, e Petyr insiste perché Brienne resti, dato che la strada non è sicura. Fiutando una trappola, Brienne fugge con Pod e affronta gli uomini che li inseguono nella foresta. Pod fa notare che entrambe le ragazze Stark l’hanno rifiutata, ma Brienne dubita che Sansa sia al sicuro con Petyr, e i due si mettono sulle tracce di Sansa e Petyr.',
        en: 'At an inn, [[podrick-payne|Podrick]] spots [[sansa-stark|Sansa]] with [[petyr-baelish|Petyr Baelish]]. Brienne confronts them and offers Sansa her protection, by her vow to Sansa’s mother, [[catelyn-stark|Catelyn]]. Petyr points out that Brienne was accused of murdering [[renly-baratheon|Renly]]. Sansa refuses, and Petyr urges Brienne to stay, since the road is not safe. Seeing a trap, Brienne escapes with Pod and fights the men who chase them through a forest. Pod notes that both Stark girls have refused her, but Brienne doubts that Sansa is safe with Petyr, and the two set off after Sansa and Petyr.',
      },
    ),
    onScreen(
      [43, 246, 'the-dance-with-renly'],
      { it: 'Il ballo con Renly', en: 'The dance with Renly' },
      {
        it: 'Da lontano Brienne e [[podrick-payne|Podrick]] vedono [[petyr-baelish|Petyr]] e [[sansa-stark|Sansa]] arrivare a Moat Cailin. Brienne decide di aggirare il castello, sicura di sapere dove sono diretti. All’accampamento scopre come Pod è diventato scudiero di [[tyrion-lannister|Tyrion]], si scusa per averlo trattato male e si offre di insegnargli la spada e l’equitazione. Gli racconta di un ballo dato da suo padre, dove i giovani lord si presero gioco di lei e [[renly-baratheon|Renly]] la invitò a ballare. Ha amato Renly, anche se a lui interessavano solo gli uomini, e vuole vendicarlo uccidendo [[stannis-baratheon|Stannis]], perché l’ombra che uccise Renly aveva il volto di Stannis.',
        en: 'From afar, Brienne and [[podrick-payne|Podrick]] see [[petyr-baelish|Petyr]] and [[sansa-stark|Sansa]] approach Moat Cailin. Brienne decides to go around the castle, sure that she knows where they are going. At camp she learns how Pod became [[tyrion-lannister|Tyrion]]’s squire, apologises for treating him badly, and offers to teach him the sword and riding. She tells him of a ball her father gave, where young lords toyed with her and [[renly-baratheon|Renly]] danced with her. She loved Renly, though he was only interested in men, and means to avenge him by killing [[stannis-baratheon|Stannis]], because the shadow that killed Renly looked like Stannis.',
      },
    ),
    onScreen(
      [45, 309, 'a-message-for-sansa'],
      { it: 'Un messaggio per Sansa', en: 'A message for Sansa' },
      {
        it: 'Sempre sulle tracce di [[sansa-stark|Sansa]], Brienne e [[podrick-payne|Podrick]] arrivano in una locanda vicino a Grande Inverno. Pod pensa che Sansa possa stare meglio lì, lontana dai Lannister, ma Brienne è convinta che non sarà al sicuro con i Bolton, che hanno ucciso la madre e il fratello di Sansa. Intuendo che un servitore della locanda è ancora fedele agli Stark, Brienne parla al servitore del suo servizio presso [[catelyn-stark|Catelyn]] e convince il vecchio a far arrivare un messaggio a Sansa. Il messaggio raggiunge Sansa attraverso una cameriera: se le servirà aiuto, dovrà accendere una candela alla finestra più alta della Torre Spezzata.',
        en: 'Still following [[sansa-stark|Sansa]], Brienne and [[podrick-payne|Podrick]] reach an inn near Winterfell. Pod suggests that Sansa may be better off there, far from the Lannisters, but Brienne believes that Sansa will not be safe with the Boltons, who murdered Sansa’s mother and brother. Guessing that a servant at the inn is still loyal to the Starks, Brienne tells the servant of her service to [[catelyn-stark|Catelyn]] and persuades the old man to get a message to Sansa. The message reaches Sansa through a maid: if she ever needs help, she must light a candle in the highest window of the Broken Tower.',
      },
    ),
    onScreen(
      [50, 344],
      { it: 'Il dovere', en: 'Duty' },
      {
        it: 'Avvertita da [[podrick-payne|Podrick]] dell’arrivo di [[stannis-baratheon|Stannis]], Brienne lascia la sua veglia in attesa del segnale di [[sansa-stark|Sansa]]. Dopo che i Bolton hanno sbaragliato l’esercito di Stannis, Brienne trova Stannis ferito, accasciato contro un albero. Gli dice chi è, e che il re che lei serviva, [[renly-baratheon|Renly]], fu ucciso da un’ombra con il volto di Stannis. Stannis, che ha perso tutto, le dice di fare il suo dovere. Dopo un attimo di esitazione, Brienne cala la spada e lo uccide.',
        en: 'Warned by [[podrick-payne|Podrick]] that [[stannis-baratheon|Stannis]] has arrived, Brienne leaves her watch for [[sansa-stark|Sansa]]’s signal. After the Boltons rout Stannis’s army, Brienne finds Stannis wounded, slumped against a tree. She tells him who she is, and that her king, [[renly-baratheon|Renly]], was killed by a shadow with Stannis’s face. Stannis, who has lost everything, tells her to do her duty. After a moment’s hesitation, Brienne swings her sword and kills him.',
      },
    ),
    // The sixth stage, the North (#1974).
    onScreen(
      [51, 323, 'the-river-crossing'],
      { it: 'Al servizio di Sansa', en: 'Into Sansa’s service' },
      {
        it: 'Brienne e [[podrick-payne|Podrick]] raggiungono i boschi vicino a Grande Inverno proprio mentre gli uomini di [[ramsay-snow|Ramsay]], con i loro cani, raggiungono [[sansa-stark|Sansa]] e [[theon-greyjoy|Theon]]. Brienne uccide quasi tutti i cacciatori. Podrick ne uccide uno con le mosse che Brienne gli ha insegnato, e quando un altro uomo lo atterra, è Theon a uccidere l’aggressore. Poi Sansa accetta Brienne al proprio servizio.',
        en: 'Brienne and [[podrick-payne|Podrick]] reach the woods near Winterfell just as [[ramsay-snow|Ramsay]]’s men and their hounds catch up with [[sansa-stark|Sansa]] and [[theon-greyjoy|Theon]]. Brienne kills most of the hunters. Podrick kills one with the moves she has taught him, and when another man knocks Podrick down, Theon kills that man. Sansa then accepts Brienne into her service.',
      },
    ),
    onScreen(
      [52, 323],
      { it: 'Notizie di Arya', en: 'News of Arya' },
      {
        it: 'Nei boschi Brienne racconta a [[sansa-stark|Sansa]] di aver incontrato la sorella di lei, [[arya-stark|Arya]]. Sansa non vuole parlare del periodo trascorso con [[ramsay-snow|Ramsay]] a Grande Inverno, ma ammette che avrebbe dovuto accettare prima l’aiuto di Brienne. Poi [[theon-greyjoy|Theon]] decide di tornare a casa invece di proseguire con loro verso Castello Nero. Dice a Sansa che Brienne e [[podrick-payne|Podrick]] si prenderanno cura di lei meglio di lui, chiede uno dei cavalli e abbraccia Sansa prima di partire.',
        en: 'In the woods, Brienne tells [[sansa-stark|Sansa]] about her encounter with Sansa’s sister [[arya-stark|Arya]]. Sansa is reluctant to talk about her time under [[ramsay-snow|Ramsay]] at Winterfell, but admits that she ought to have accepted Brienne’s help sooner. Then [[theon-greyjoy|Theon]] decides to go home instead of riding on with them to Castle Black. He tells Sansa that Brienne and [[podrick-payne|Podrick]] will look after her better than he could, asks for one of the horses, and embraces Sansa before leaving.',
      },
    ),
    onScreen(
      [54, 344],
      { it: 'Nessun perdono', en: 'No forgiveness' },
      {
        it: 'Brienne arriva a Castello Nero con [[sansa-stark|Sansa]] e [[podrick-payne|Podrick]], e lì Sansa ritrova il fratellastro [[jon-snow|Jon]]. Più tardi Brienne interrompe una conversazione tra [[davos-seaworth|Davos]] e [[melisandre|Melisandre]], nei quali riconosce i vecchi compagni di [[stannis-baratheon|Stannis]]. Ancora amareggiata per la morte di re [[renly-baratheon|Renly]], Brienne avverte Melisandre che quella morte non è dimenticata né perdonata. Racconta loro anche di aver giustiziato Stannis con le proprie mani, dopo che lui aveva ammesso di aver usato la magia del sangue per uccidere Renly.',
        en: 'Brienne rides into Castle Black with [[sansa-stark|Sansa]] and [[podrick-payne|Podrick]], and there Sansa is reunited with her half-brother [[jon-snow|Jon]]. Later Brienne interrupts a conversation between [[davos-seaworth|Davos]] and [[melisandre|Melisandre]], recognising them as [[stannis-baratheon|Stannis]]’s former companions. Still bitter over the death of King [[renly-baratheon|Renly]], Brienne warns Melisandre that his death is neither forgotten nor forgiven. She also tells them that she executed Stannis herself, after he admitted using blood magic to kill Renly.',
      },
    ),
    onScreen(
      [55, 307, 'a-mission-to-riverrun'],
      { it: 'In missione a Delta delle Acque', en: 'A mission to Riverrun' },
      {
        it: 'Brienne accompagna [[sansa-stark|Sansa]] a Città della Talpa, dove Sansa affronta [[petyr-baelish|Ditocorto]] e minaccia di farlo uccidere da Brienne. Tornata a Castello Nero, Brienne partecipa al consiglio di guerra con Sansa, [[podrick-payne|Podrick]], [[jon-snow|Jon]], [[davos-seaworth|Davos]], [[melisandre|Melisandre]], [[tormund|Tormund]] ed [[eddison-tollett|Edd]]. Sansa rivela che il prozio [[brynden-tully|Brynden Tully]] ha ripreso Delta delle Acque, e incarica Brienne e Podrick di ottenere l’aiuto di Brynden, mentre gli altri partono per radunare un esercito.',
        en: 'Brienne accompanies [[sansa-stark|Sansa]] to Mole’s Town, where Sansa confronts [[petyr-baelish|Littlefinger]] and threatens to have Brienne kill him. Back at Castle Black, Brienne attends the council of war with Sansa, [[podrick-payne|Podrick]], [[jon-snow|Jon]], [[davos-seaworth|Davos]], [[melisandre|Melisandre]], [[tormund|Tormund]] and [[eddison-tollett|Edd]]. Sansa reveals that her great-uncle [[brynden-tully|Brynden Tully]] has retaken Riverrun, and tasks Brienne and Podrick with winning Brynden’s help, while the others leave to build an army.',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [58, 344],
      {
        it: 'All’assedio di Delta delle Acque',
        en: 'At the siege of Riverrun',
      },
      {
        it: 'Portando a [[brynden-tully|Brynden Tully]] la lettera di [[sansa-stark|Sansa]], Brienne e [[podrick-payne|Podrick]] trovano Delta delle Acque assediata dai Lannister e dai Frey. Circondata da soldati dei Lannister a cavallo, chiede di vedere [[jaime-lannister|Jaime]]. Nella tenda gli chiede di lasciar partire il Pesce Nero e i suoi uomini in aiuto di Sansa, e Jaime concede loro un salvacondotto se il castello si arrende entro sera. Brienne vuole restituirgli Giuramento, ma Jaime le dice di tenerla, e lei lo avverte che, se fallirà, il suo giuramento la costringerà a combatterlo. Entrata nel castello, Brienne non convince Brynden e fa mandare un messaggio a Sansa da Podrick. Quando [[edmure-tully|Edmure]] fa arrendere il castello, Brynden mette Brienne e Podrick su una barca; lei gli chiede di venire con loro, ma lui resta indietro. Mentre si allontanano remando, Brienne e Jaime si salutano con la mano.',
        en: 'Bringing [[sansa-stark|Sansa]]’s letter to [[brynden-tully|Brynden Tully]], Brienne and [[podrick-payne|Podrick]] find Riverrun besieged by the Lannisters and the Freys. Surrounded by Lannister riders, Brienne asks to see [[jaime-lannister|Jaime]]. In his tent she asks him to let the Blackfish and his men ride north to help Sansa, and Jaime grants them safe passage if the castle yields by nightfall. She offers Oathkeeper back, but Jaime tells her to keep it, and she warns him that if she fails, her oath will make her fight him. Inside the castle Brienne fails to sway Brynden, and has Podrick send word to Sansa. When [[edmure-tully|Edmure]] yields the castle, Brynden puts Brienne and Podrick in a boat; she asks him to come with them, but he stays behind. As they row away, Brienne and Jaime wave to each other.',
      },
    ),
    inBooks(
      [58, 320, 'the-siege-of-raventree-hall'],
      { it: 'A Pennytree', en: 'At Pennytree' },
      {
        it: 'Lasciata Raventree Hall con un giovane Blackwood come ostaggio, [[jaime-lannister|Jaime]] cavalca fino a Pennytree, un villaggio che prende il nome da un’antica quercia con delle monete inchiodate al tronco. Lì Brienne lo trova. Ha il viso bendato, e con sé ha Giuramento, la spada che Jaime le ha dato. Dice a Jaime di aver trovato [[sansa-stark|Sansa]], e che deve venire con lei da solo, o [[sandor-clegane|il Mastino]] ucciderà la ragazza.',
        en: '[[jaime-lannister|Jaime]] leaves Raventree Hall with a young Blackwood as his hostage and rides to Pennytree, a village named for an ancient oak with pennies nailed to it. There Brienne finds him. Her face is bandaged, and she has Oathkeeper, the sword Jaime gave her. She tells Jaime that she has found [[sansa-stark|Sansa]], and that he must come with her alone, or [[sandor-clegane|the Hound]] will kill the girl.',
      },
    ),
    // Winterfell and the North (#2767).
    onScreen(
      [61, 344],
      { it: 'Allenamento nel cortile', en: 'Sparring in the yard' },
      {
        it: 'Al consiglio di [[jon-snow|Jon]], Brienne sorride quando [[lyanna-mormont|Lyanna Mormont]] promette di addestrare ogni ragazza dell’Isola dell’Orso. Più tardi allena [[podrick-payne|Podrick]] nel cortile di Grande Inverno. Quando [[tormund|Tormund]] la distrae, Podrick riesce a colpirla, e Brienne manda Podrick a terra. Vede [[petyr-baelish|Ditocorto]] con [[sansa-stark|Sansa]] su una balconata e si avvicina, e Petyr se ne va. Brienne chiede perché Petyr sia ancora a Grande Inverno. Sansa risponde che i cavalieri della Valle hanno aiutato a vincere la battaglia, e che sa bene che cosa vuole Petyr.',
        en: 'At [[jon-snow|Jon]]’s council, Brienne smiles when [[lyanna-mormont|Lyanna Mormont]] promises to train every girl on Bear Island. Later she drills [[podrick-payne|Podrick]] in Winterfell’s yard. When [[tormund|Tormund]] distracts her, Podrick lands a blow, and Brienne knocks Podrick to the ground. She sees [[petyr-baelish|Littlefinger]] with [[sansa-stark|Sansa]] on a walkway and goes over, and Petyr leaves. Brienne wants to know why Petyr is still at Winterfell. Sansa answers that the knights of the Vale helped win the battle, and that she knows what Petyr wants.',
      },
    ),
    onScreen(
      [64, 344, 'a-draw-with-arya'],
      { it: 'Pari con Arya', en: 'A draw with Arya' },
      {
        it: 'Da lontano, Brienne e [[podrick-payne|Podrick]] guardano [[sansa-stark|Sansa]], [[arya-stark|Arya]] e [[bran-stark|Bran]] attraversare insieme il cortile: i tre figli di Catelyn ancora in vita. Podrick dice che Catelyn sarebbe fiera di Brienne. Brienne risponde di non aver fatto quasi nulla, poi lo ringrazia. Più tardi Brienne atterra Podrick durante l’allenamento, e Arya chiede di battersi con la donna che ha sconfitto il Mastino. All’inizio Brienne si trattiene, poi combatte sul serio. Fa volare Ago di mano ad Arya, e Arya estrae il pugnale. Finiscono con ciascuna che punta una lama alla gola dell’altra. Brienne chiede ad Arya chi l’abbia addestrata, e Arya risponde: nessuno.',
        en: 'From a distance, Brienne and [[podrick-payne|Podrick]] watch [[sansa-stark|Sansa]], [[arya-stark|Arya]] and [[bran-stark|Bran]] cross the yard together, Catelyn’s three surviving children. Podrick says Catelyn would be proud of Brienne. Brienne says she did almost nothing, then thanks Podrick. Later Brienne knocks Podrick down in training, and Arya asks to spar with the woman who beat the Hound. Brienne holds back at first, then fights in earnest. She knocks Needle from Arya’s hand, and Arya draws the dagger. They end with each holding a blade to the other’s throat. Brienne asks who taught Arya, and Arya answers: no one.',
      },
    ),
    onScreen(
      [66, 344],
      { it: 'Mandata ad Approdo del Re', en: 'Sent to King’s Landing' },
      {
        it: 'Una lettera di [[cersei-lannister|Cersei]] arriva a Grande Inverno e chiede un incontro. Brienne consiglia a [[sansa-stark|Sansa]] di non andare, e Sansa decide di mandare Brienne ad Approdo del Re al suo posto, perché Brienne sa come ragionare con [[jaime-lannister|Jaime]]. Brienne non vuole lasciare Sansa sola con [[petyr-baelish|Ditocorto]], che forse sta già comprando le guardie di Sansa. Brienne si offre di lasciarle [[podrick-payne|Podrick]], che con la spada è migliorato, ma Sansa dice di sapersela cavare da sola.',
        en: 'A letter from [[cersei-lannister|Cersei]] reaches Winterfell, calling for a parley. Brienne advises [[sansa-stark|Sansa]] not to go, and Sansa decides to send Brienne to King’s Landing in her place, since Brienne can reason with [[jaime-lannister|Jaime]]. Brienne does not want to leave Sansa alone with [[petyr-baelish|Littlefinger]], who may be buying off Sansa’s guards. Brienne offers to leave [[podrick-payne|Podrick]], whose swordplay has improved, but Sansa says she can look after herself.',
      },
    ),
    onScreen(
      [67, 344],
      { it: 'Più dei troni', en: 'Bigger than thrones' },
      {
        it: 'Brienne arriva ad Approdo del Re con [[podrick-payne|Podrick]] per l’incontro alla Fossa del Drago. Lungo la strada lei e [[sandor-clegane|Sandor]] riconoscono di essersi battuti solo per proteggere [[arya-stark|Arya]], e Brienne dice a Sandor che ora Arya non ha bisogno di protezione: ne ha bisogno chi le sbarra la strada. All’incontro Brienne sta con il seguito di [[jon-snow|Jon]]. Quando [[cersei-lannister|Cersei]] se ne va infuriata, Brienne implora [[jaime-lannister|Jaime]] di far capire alla sorella che la posta in gioco è più grande delle casate e dei troni. Jaime si allontana, senza sapere che cosa potrebbe dire a Cersei.',
        en: 'Brienne comes to King’s Landing with [[podrick-payne|Podrick]] for the meeting at the Dragonpit. On the way she and [[sandor-clegane|Sandor]] agree that each of them fought only to protect [[arya-stark|Arya]], and Brienne tells Sandor that Arya needs no protecting now: whoever gets in her way does. At the meeting Brienne is on [[jon-snow|Jon]]’s side. When [[cersei-lannister|Cersei]] storms out, Brienne begs [[jaime-lannister|Jaime]] to make his sister see that this is bigger than houses and thrones. Jaime walks away, unsure what he could say to Cersei.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [69, 344, 'before-the-queen'],
      { it: 'Ser Brienne', en: 'Ser Brienne' },
      {
        it: 'Al processo di [[jaime-lannister|Jaime]] Brienne prende le difese di Jaime: lui ha perso la mano per salvarla dagli uomini dei Bolton, e l’ha armata e mandata a cercare [[sansa-stark|Sansa]] per mantenere il giuramento che Jaime aveva fatto a [[catelyn-stark|Catelyn]]. La sua parola convince Sansa, e Jaime resta. Più tardi, mentre Brienne osserva [[podrick-payne|Podrick]] allenarsi fuori dalle mura, Jaime chiede di servire ai suoi ordini in battaglia, e lei accetta. Quella notte beve davanti al fuoco con i fratelli Lannister, Podrick, [[davos-seaworth|Davos]] e [[tormund|Tormund]], e ammette che la tradizione le ha impedito di diventare cavaliere. Jaime fa notare che un cavaliere può nominarne un altro. Brienne si inginocchia, e Jaime la nomina cavaliere; lei si rialza, sorridendo tra le lacrime.',
        en: 'At [[jaime-lannister|Jaime]]’s trial Brienne stands up for him: he lost his hand saving her from the Bolton men, and he armed her and sent her to find [[sansa-stark|Sansa]] to keep his oath to [[catelyn-stark|Catelyn]]. Her word wins Sansa over, and Jaime stays. Later, while Brienne watches [[podrick-payne|Podrick]] train outside the walls, Jaime asks to fight under her in the coming battle, and she accepts. That night she drinks by the fire with the Lannister brothers, Podrick, [[davos-seaworth|Davos]] and [[tormund|Tormund]], and admits that tradition has kept her from knighthood. Jaime points out that a knight may make a knight himself. Brienne kneels, and Jaime knights her; she rises, smiling through tears.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344, 'side-by-side-with-brienne'],
      { it: 'Il fianco sinistro', en: 'The left flank' },
      {
        it: 'Brienne comanda il fianco sinistro fuori da Grande Inverno, con [[jaime-lannister|Jaime]], [[podrick-payne|Podrick]] e i cavalieri della Valle. Dopo che la carica dei dothraki si spegne nel buio, i morti si abbattono sulle sue file, e nel primo assalto Jaime la salva. Sopraffatti, i vivi ripiegano dietro le mura, e Brienne continua a combattere per tenere i non morti lontani dagli spalti. Quando Jaime sta per essere sommerso da una dozzina di loro, Brienne si apre la strada fino a lui con la sua spada d’acciaio di Valyria e lo salva. Sta ancora combattendo quando [[arya-stark|Arya]] uccide il [[night-king|Re della Notte]] e i morti crollano.',
        en: 'Brienne commands the left flank outside Winterfell, with [[jaime-lannister|Jaime]], [[podrick-payne|Podrick]] and the knights of the Vale. After the Dothraki charge dies in the dark, the dead fall on her lines, and in the first onslaught Jaime saves her. Overwhelmed, the living fall back behind the walls, and Brienne fights on to keep the wights off the battlements. When Jaime is nearly buried under a dozen of them, Brienne cuts her way to him with her Valyrian steel sword and saves him. She is still fighting when [[arya-stark|Arya]] kills the [[night-king|Night King]] and the dead fall.',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344, 'riding-back-to-cersei'],
      { it: 'Lasciata a Grande Inverno', en: 'Left behind at Winterfell' },
      {
        it: 'Alla festa Brienne partecipa al gioco alcolico di [[tyrion-lannister|Tyrion]] con [[jaime-lannister|Jaime]] e [[podrick-payne|Podrick]], e respinge le avances di [[tormund|Tormund]]. Quando Tyrion indovina che Brienne è vergine, lei si alza dal tavolo; Jaime la segue nella sua stanza, e passano la notte insieme, la prima per Brienne. Brienne intende restare a Grande Inverno per proteggere [[sansa-stark|Sansa]] e [[arya-stark|Arya]], e Jaime resterà con lei. Poi un corvo di [[varys|Varys]] porta la notizia dell’agguato al largo di Roccia del Drago. Quella notte Brienne si sveglia sola e corre fuori, dove trova Jaime che sella un cavallo per tornare da [[cersei-lannister|Cersei]]. Lo supplica di restare, dicendogli che è un uomo buono, ma Jaime parte, e Brienne resta in lacrime.',
        en: 'At the feast Brienne joins [[tyrion-lannister|Tyrion]]’s drinking game with [[jaime-lannister|Jaime]] and [[podrick-payne|Podrick]], and turns away [[tormund|Tormund]]’s advances. When Tyrion guesses that she is a virgin, she leaves the table; Jaime follows her to her room, and they sleep together, her first time. Brienne means to stay at Winterfell to protect [[sansa-stark|Sansa]] and [[arya-stark|Arya]], and Jaime is to stay with her. Then a raven from [[varys|Varys]] brings word of the ambush off Dragonstone. That night Brienne wakes alone and runs out to find Jaime saddling a horse to ride back to [[cersei-lannister|Cersei]]. She begs him to stay, telling him he is a good man, but Jaime rides away, and Brienne is left weeping.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344],
      { it: 'Il Libro Bianco', en: 'The White Book' },
      {
        it: 'Settimane dopo il rogo di Approdo del Re, Brienne siede tra i lord e le lady alla Fossa del Drago e si unisce a loro nello scegliere [[bran-stark|Bran]] come re. Diventa la prima Lady Comandante della Guardia reale di re Bran. Nella Fortezza Rossa apre il Libro Bianco alla pagina di [[jaime-lannister|Jaime]], ne completa la voce e, con le lacrime agli occhi, scrive che Jaime è morto proteggendo la sua regina. Brienne è con il re e con [[podrick-payne|Podrick]], ormai cavaliere della Guardia reale, quando il concilio ristretto si riunisce per la prima volta. Quando [[bronn|Bronn]] parla di ricostruire i bordelli della città, Brienne obietta che la flotta conta di più.',
        en: 'Weeks after the burning of King’s Landing, Brienne sits among the lords and ladies at the Dragonpit and joins them in choosing [[bran-stark|Bran]] as king. She becomes the first Lady Commander of King Bran’s Kingsguard. In the Red Keep she opens the White Book at the page of [[jaime-lannister|Jaime]], finishes his entry and, with tears in her eyes, writes that he died protecting his queen. Brienne is with the king and [[podrick-payne|Podrick]], now a knight of the Kingsguard, when the small council first meets. When [[bronn|Bronn]] talks of rebuilding the city’s brothels, Brienne objects that the fleet matters more.',
      },
    ),
  ],
  'margaery-tyrell': [
    onScreen(
      [13, 96],
      { it: 'La regina di Renly', en: 'Renly’s queen' },
      {
        it: 'Margaery ha sposato re [[renly-baratheon|Renly]], l’amante di suo fratello [[loras-tyrell|Loras]], e lo sa. Al torneo fa il tifo per Loras, e resta delusa quando [[brienne-of-tarth|Brienne]] lo batte. Accoglie con calore [[catelyn-stark|Catelyn Stark]] e le porge le condoglianze per la morte di Eddard. Quella notte cerca di sedurre Renly, che non ci riesce. Senza scomporsi, gli propone di chiamare Loras ad aiutarlo, e gli ricorda che i loro nemici saranno sconfitti se lui la metterà incinta.',
        en: 'Margaery has married King [[renly-baratheon|Renly]], the lover of her brother [[loras-tyrell|Loras]], and she knows it. At the tourney she cheers Loras on, and is disappointed when [[brienne-of-tarth|Brienne]] beats him. She greets [[catelyn-stark|Catelyn Stark]] warmly and offers her condolences for Eddard’s death. That night she tries to seduce Renly, who cannot go through with it. Unruffled, she offers to bring Loras in to help him, and reminds him that their enemies will be thwarted if he gets her with child.',
      },
    ),
    onScreen(
      [14, 105],
      { it: 'Le insinuazioni di Ditocorto', en: 'Littlefinger’s hints' },
      {
        it: '[[loras-tyrell|Loras]] accompagna Margaery attraverso l’accampamento e la lascia alla tenda di [[renly-baratheon|Renly]], dove la aspetta [[petyr-baelish|Ditocorto]], venuto come inviato di re [[joffrey-baratheon|Joffrey]]. Petyr le fa capire di sapere che cosa c’è tra Renly e Loras, e la provoca sulle inclinazioni del marito. Margaery non si lascia intimidire: risponde a tono e dichiara la sua lealtà a Renly.',
        en: '[[loras-tyrell|Loras]] walks Margaery through the camp and leaves her at [[renly-baratheon|Renly]]’s tent, where [[petyr-baelish|Littlefinger]] is waiting for her as King [[joffrey-baratheon|Joffrey]]’s envoy. Petyr lets her know he is aware of what there is between Renly and Loras, and needles her about her husband’s tastes. Margaery is not intimidated: she answers him in kind and affirms her loyalty to Renly.',
      },
    ),
    onScreen(
      [15, 107],
      { it: 'Non una regina, la Regina', en: 'Not a queen, the Queen' },
      {
        it: '[[renly-baratheon|Renly]] è stato ucciso, e Margaery dice a [[loras-tyrell|Loras]], che veglia il corpo, che devono tornare a casa. [[petyr-baelish|Ditocorto]] li avverte che [[stannis-baratheon|Stannis]] è a un’ora di distanza, e che i vassalli di Renly passeranno con lui. Margaery allontana la spada che Loras ha puntato su Petyr, e dice al fratello che dalla tomba non potrà vendicare Renly. Loras va a prendere i cavalli. Margaery dice a Petyr che se Renly non era re, lei non era regina, e che non vuole essere una regina, ma la Regina. Petyr parte con i Tyrell per Alto Giardino.',
        en: '[[renly-baratheon|Renly]] has been killed, and Margaery tells [[loras-tyrell|Loras]], who keeps vigil by the body, that they must go home. [[petyr-baelish|Littlefinger]] warns them that [[stannis-baratheon|Stannis]] is an hour away, and that Renly’s bannermen will go over to him. Margaery pushes aside the sword Loras has drawn on Petyr, and tells her brother he cannot avenge Renly from the grave. Loras goes for the horses. She tells Petyr that if Renly was no king she was no queen, and that she does not want to be a queen, but the Queen. Petyr leaves with the Tyrells for Highgarden.',
      },
    ),
    onScreen(
      [20, 139],
      { it: 'Amato da lontano', en: 'Loved from afar' },
      {
        it: 'I Tyrell si sono alleati con i Lannister, e insieme hanno vinto la battaglia delle Acque Nere. Nella sala del trono re [[joffrey-baratheon|Joffrey]] chiede a [[loras-tyrell|Loras]] che ricompensa desideri, e lui chiede che il re sposi Margaery. Margaery dice di aver sentito parlare del coraggio di Joffrey e di averlo amato da lontano. Joffrey ricambia, ma esita a rompere il fidanzamento con [[sansa-stark|Sansa Stark]]. Il Concilio ristretto lo convince che la famiglia di Sansa, traditrice, è una ragione sufficiente.',
        en: 'The Tyrells have allied with the Lannisters, and together they have won the battle of the Blackwater. In the throne room King [[joffrey-baratheon|Joffrey]] asks [[loras-tyrell|Loras]] what reward he desires, and Loras asks that the king marry Margaery. Margaery says she has heard of Joffrey’s courage and has loved him from afar. Joffrey returns the feeling, but balks at setting aside his betrothal to [[sansa-stark|Sansa Stark]]. The small council persuades him that Sansa’s family of traitors is reason enough.',
      },
    ),
    inBooks(
      [13, 96],
      { it: 'Il cemento dell’alleanza', en: 'The mortar of the alliance' },
      {
        it: 'Margaery Tyrell ha l’età di Robb, i capelli castani e ricci e un sorriso timido. Il suo matrimonio con re [[renly-baratheon|Renly]] tiene insieme la grande alleanza del Sud, e i colori dei Tyrell sono ovunque nell’accampamento. Al torneo siede ridendo accanto a Renly. Quando [[catelyn-stark|Catelyn Stark]] arriva come inviata di Robb, Renly gliela presenta, e Margaery le porge le condoglianze per la morte del marito. Al banchetto Renly la imbocca con bocconi scelti e la bacia con leggerezza, ma è con ser [[loras-tyrell|Loras]] che scherza e si confida di più.',
        en: 'Margaery Tyrell is Robb’s age, with curly brown hair and a shy smile. Her marriage to King [[renly-baratheon|Renly]] holds the great southern alliance together, and the Tyrell colors are everywhere in the camp. At the tourney she sits laughing beside Renly. When [[catelyn-stark|Catelyn Stark]] arrives as Robb’s envoy, Renly introduces her, and Margaery offers her condolences for her husband’s death. At the feast Renly feeds her choice morsels and kisses her lightly, but it is with Ser [[loras-tyrell|Loras]] that he shares most of his jests and confidences.',
      },
    ),
    inBooks(
      [15, 107],
      { it: 'Un figlio entro un anno', en: 'A son within a year' },
      {
        it: 'Davanti a Capo Tempesta [[stannis-baratheon|Stannis]] dice che il matrimonio di [[renly-baratheon|Renly]] con Margaery è una farsa: un anno prima Renly voleva farla diventare una delle puttane di Robert. Renly risponde che voleva farla regina, e che entro un anno avrà un figlio da lei. Prima dell’alba, mentre Renly si arma per la battaglia, un’ombra gli taglia la gola nel suo padiglione. [[catelyn-stark|Catelyn Stark]] e [[brienne-of-tarth|Brienne]] fuggono dall’accampamento, e Catelyn pensa che tutta la forza di Renly passerà a Stannis.',
        en: 'Before Storm’s End [[stannis-baratheon|Stannis]] says that [[renly-baratheon|Renly]]’s marriage to Margaery is a farce: a year before, Renly was scheming to make her one of Robert’s whores. Renly answers that he meant to make her queen, and that within a year he will have a son by her. Before dawn, as Renly arms for battle, a shadow cuts his throat in his pavilion. [[catelyn-stark|Catelyn Stark]] and [[brienne-of-tarth|Brienne]] flee the camp, and Catelyn thinks that all of Renly’s strength will pass to Stannis.',
      },
    ),
    inBooks(
      [20, 139],
      { it: 'Promessa al re', en: 'Promised to the king' },
      {
        it: 'Dopo la battaglia delle Acque Nere, lord Mace Tyrell e i suoi figli, ser [[garlan-tyrell|Garlan]] e ser [[loras-tyrell|Loras]], vengono presentati a re [[joffrey-baratheon|Joffrey]] tra gli eroi della vittoria. Garlan chiede al re di sposare la loro sorella Margaery. Joffrey è già promesso a [[sansa-stark|Sansa Stark]], ma l’Alto Septon dichiara nullo il fidanzamento per la ribellione degli Stark. Sansa, dalla galleria, è felice che sia Margaery a sposare Joffrey al posto suo.',
        en: 'After the battle of the Blackwater, Lord Mace Tyrell and his sons, Ser [[garlan-tyrell|Garlan]] and Ser [[loras-tyrell|Loras]], are presented to King [[joffrey-baratheon|Joffrey]] among the heroes of the victory. Garlan asks the king to wed their sister Margaery. Joffrey is already promised to [[sansa-stark|Sansa Stark]], but the High Septon declares the betrothal void because of the Starks’ rebellion. Sansa, in the gallery, is delighted that Margaery will marry Joffrey in her place.',
      },
    ),
    onScreen(
      [21, 148],
      {
        it: 'Gli orfani di Fondo delle Pulci',
        en: 'The orphans of Flea Bottom',
      },
      {
        it: 'Tornando con [[joffrey-baratheon|Joffrey]] dal Grande Tempio di Baelor, Margaery fa fermare il corteo a Fondo delle Pulci, scende tra la gente e visita un orfanotrofio, mentre i suoi servitori distribuiscono pane e giocattoli. Il popolo la ama per questo. A cena quella sera, [[cersei-lannister|Cersei]] la rimprovera per aver camminato nelle strade dove la famiglia reale è stata aggredita, ma Joffrey difende Margaery contro la sua stessa madre.',
        en: 'Riding with [[joffrey-baratheon|Joffrey]] from the Great Sept of Baelor, Margaery stops the procession in Flea Bottom, steps out among the people and visits an orphanage, while her servants hand out bread and toys. The smallfolk love her for it. At supper that evening, [[cersei-lannister|Cersei]] reproaches her for walking the streets where the royal party was attacked, but Joffrey defends Margaery against his own mother.',
      },
    ),
    onScreen(
      [22, 150],
      { it: 'La sposa di Renly', en: 'Renly’s bride' },
      {
        it: 'Convocata da [[joffrey-baratheon|Joffrey]] prima che parta per la caccia, Margaery affronta le domande del re sul suo matrimonio con [[renly-baratheon|Renly]], un dubbio che gli ha messo in testa la madre. Recita la parte della sposa obbediente e delusa: Renly trovava sempre una scusa per evitare il suo letto. Joffrey si addolcisce. Capendo che la violenza lo eccita, Margaery passa alla balestra nuova del re, si chiede come sarebbe uccidere qualcosa, e si fa invitare alla caccia.',
        en: 'Summoned before [[joffrey-baratheon|Joffrey]] leaves to hunt, Margaery faces his questions about her marriage to [[renly-baratheon|Renly]], a doubt his mother has planted. She plays the dutiful, frustrated bride: Renly always found excuses to avoid her bed. Joffrey softens. Seeing that violence excites him, she turns to his new crossbow, wonders what it would be like to kill something, and gets herself invited to the hunt.',
      },
    ),
    onScreen(
      [24, 150],
      { it: 'Un’amica o una sorella', en: 'A friend or a sister' },
      {
        it: 'Margaery si fa mostrare da [[joffrey-baratheon|Joffrey]] il Grande Tempio di Baelor, fingendo interesse per le sue storie più cupe, poi lo porta fuori a salutare la folla che li acclama. Più tardi trova [[sansa-stark|Sansa]] che prega nel parco degli dei, manda via le guardie e la invita ad Alto Giardino. La regina reggente potrà opporsi, ma la regina Margaery sarebbe felice di condividerlo con un’amica, o con una sorella: se Sansa sposasse [[loras-tyrell|Loras]], Alto Giardino diventerebbe la casa di Sansa.',
        en: 'Margaery lets [[joffrey-baratheon|Joffrey]] show her the Great Sept of Baelor, feigning interest in its darkest tales, then leads him out to wave to the cheering crowd. Later she finds [[sansa-stark|Sansa]] praying in the godswood, sends the guards off and invites her to Highgarden. The queen regent may object, but Queen Margaery would be glad to share it with a friend, or a sister: if Sansa married [[loras-tyrell|Loras]], Highgarden would be her home.',
      },
    ),
    onScreen(
      [27, 172],
      { it: 'Non il peggiore dei Lannister', en: 'Not the worst Lannister' },
      {
        it: 'Margaery ha detto a [[sansa-stark|Sansa]] che, una volta regina, proporrà a [[joffrey-baratheon|Joffrey]] di farle sposare [[loras-tyrell|Loras]], e che il re accetterà per compiacerla. Ma ora Sansa deve sposare [[tyrion-lannister|Tyrion]], ed è disperata. Margaery la consola. Tyrion è tutt’altro che il peggiore dei Lannister, osserva, e vista la sua fama di amante, potrebbe perfino rendere felice Sansa.',
        en: 'Margaery has told [[sansa-stark|Sansa]] that once she is queen she will put the idea of a match with [[loras-tyrell|Loras]] to [[joffrey-baratheon|Joffrey]], who will agree to please her. But now Sansa is to marry [[tyrion-lannister|Tyrion]], and she is miserable. Margaery consoles her. Tyrion is far from the worst of the Lannisters, she points out, and given his reputation as a lover, he may yet make Sansa happy.',
      },
    ),
    onScreen(
      [28, 172],
      { it: 'Non chiamarmi sorella', en: 'Never call me sister' },
      {
        it: 'Prima delle nozze di [[tyrion-lannister|Tyrion]] e [[sansa-stark|Sansa]], Margaery cerca di conquistare [[cersei-lannister|Cersei]] osservando che presto saranno sorelle. Cersei le risponde con la storia delle Piogge di Castamere, di come Casa Reyne sfidò Casa Lannister e fu distrutta, e la avverte che se Margaery la chiamerà ancora sorella, la farà strangolare nel sonno.',
        en: 'Before [[tyrion-lannister|Tyrion]] and [[sansa-stark|Sansa]] marry, Margaery tries to win over [[cersei-lannister|Cersei]], remarking that they will soon be sisters. Cersei answers with the story of The Rains of Castamere, how House Reyne defied House Lannister and was destroyed, and warns that if Margaery ever calls her sister again, she will have her strangled in her sleep.',
      },
    ),
    inBooks(
      [22, 150],
      { it: 'Un invito a cena', en: 'An invitation to supper' },
      {
        it: 'Margaery Tyrell manda a [[sansa-stark|Sansa]] un invito personale a cena con lei e con la nonna, [[olenna-tyrell|lady Olenna]], e la fa accompagnare dal fratello, [[loras-tyrell|ser Loras]]. A cena Sansa conosce le cugine e le compagne di Margaery. Quando Sansa esita a parlare di [[joffrey-baratheon|Joffrey]], Margaery si unisce alla nonna nell’insistere perché dica la verità. Sansa sussurra che il re è un mostro, e che teme per Margaery. Le nozze si faranno comunque.',
        en: 'Margaery Tyrell sends [[sansa-stark|Sansa]] a personal invitation to sup with her and her grandmother, [[olenna-tyrell|Lady Olenna]], and has her brother [[loras-tyrell|Ser Loras]] escort her. At supper Sansa meets Margaery’s cousins and companions. When Sansa hesitates to speak of [[joffrey-baratheon|Joffrey]], Margaery joins her grandmother in urging the truth. Sansa whispers that he is a monster, and that she fears for Margaery. The wedding will still go ahead.',
      },
    ),
    inBooks(
      [26, 160],
      {
        it: 'Il mantello bianco del fratello',
        en: 'Her brother’s white cloak',
      },
      {
        it: '[[sansa-stark|Sansa]] si lega sempre di più a Margaery, alle sue dame e alle sue cugine. Margaery le dice di non temere [[joffrey-baratheon|Joffrey]]: il padre ha accettato il matrimonio solo a patto che il fratello [[loras-tyrell|Loras]] fosse nominato nella Guardia reale, e Loras la proteggerà dal re, qualunque cosa faccia.',
        en: '[[sansa-stark|Sansa]] grows close to Margaery and to her ladies and cousins. Margaery tells her she does not fear [[joffrey-baratheon|Joffrey]]: her father agreed to the match only on condition that her brother [[loras-tyrell|Loras]] be named to the Kingsguard, and Loras will protect her from the king, whatever he may do.',
      },
    ),
    // King’s Landing, the fourth stage (#1771).
    onScreen(
      [31, 206],
      { it: 'La verità su Renly', en: 'The truth about Renly' },
      {
        it: 'Con le nozze del re ormai vicine, [[brienne-of-tarth|Brienne di Tarth]] interrompe Margaery e la nonna [[olenna-tyrell|Olenna]], che è felice di vedere che le voci su Brienne sono vere. Brienne chiede di parlare in privato con Margaery. Brienne le racconta la verità sulla morte di [[renly-baratheon|Renly]] e giura di vendicarsi un giorno di [[stannis-baratheon|Stannis Baratheon]], che ritiene responsabile. Passano davanti a una statua di re [[joffrey-baratheon|Joffrey]] in piedi su un metalupo morto.',
        en: 'As the royal wedding draws near, [[brienne-of-tarth|Brienne of Tarth]] interrupts Margaery and her grandmother [[olenna-tyrell|Olenna]], who is delighted to see that the rumors about Brienne are true. Brienne asks for a private word with Margaery. Brienne tells her the truth of [[renly-baratheon|Renly]]’s death and vows to take revenge one day on [[stannis-baratheon|Stannis Baratheon]], whom she holds responsible. They walk past a statue of King [[joffrey-baratheon|Joffrey]] standing over a dead direwolf.',
      },
    ),
    onScreen(
      [32, 204],
      { it: 'Il banchetto di nozze', en: 'The wedding feast' },
      {
        it: 'Margaery sposa re [[joffrey-baratheon|Joffrey]] nel Grande Tempio di Baelor. Al banchetto lei e la sua famiglia nascondono a fatica il disgusto per lo spettacolo dei nani sulla guerra dei cinque re. Quando Joffrey nomina [[tyrion-lannister|Tyrion]] suo coppiere e pretende che si inginocchi, Margaery interviene: è ora di tagliare il pasticcio di piccione. Joffrey le passa la sua coppa, e Margaery la posa sul tavolo. Più tardi serve a Joffrey una fetta di pasticcio. Quando il re comincia a soffocare, Margaery e [[olenna-tyrell|Olenna]] gridano che ha bisogno di aiuto, e Joffrey muore.',
        en: 'Margaery weds King [[joffrey-baratheon|Joffrey]] in the Great Sept of Baelor. At the feast she and her family make little effort to hide their disgust at the dwarfs’ play of the war of the five kings. When Joffrey makes [[tyrion-lannister|Tyrion]] his cupbearer and demands that he kneel, Margaery breaks in: it is time to cut the pigeon pie. Joffrey hands her his goblet, and she sets it down. Later she serves Joffrey a piece of pie. When the king begins to choke, Margaery and [[olenna-tyrell|Olenna]] cry out that he needs help, and Joffrey dies.',
      },
    ),
    onScreen(
      [34, 216],
      { it: 'Nelle stanze di Tommen', en: 'In Tommen’s chambers' },
      {
        it: '[[olenna-tyrell|Olenna]] annuncia a Margaery la propria partenza per Alto Giardino, e le parla delle nozze con il nuovo re, [[tommen-baratheon|Tommen]]. Margaery deve agire in fretta, dice Olenna, altrimenti [[cersei-lannister|Cersei]] metterà Tommen contro di lei prima del matrimonio; per ora Cersei è occupata ad accusare [[tyrion-lannister|Tyrion]]. Quella notte Margaery passa davanti alla Guardia reale senza farsi fermare, entra nelle stanze di Tommen e lo conquista: un giorno lei sarà sua moglie, quindi tanto vale che imparino a piacersi. Loda il suo gatto e promette di tornare.',
        en: '[[olenna-tyrell|Olenna]] tells Margaery that she herself is about to leave for Highgarden, and speaks of Margaery’s marriage to the new king, [[tommen-baratheon|Tommen]]. Margaery must act fast, Olenna says, or [[cersei-lannister|Cersei]] will turn Tommen against her before they wed; for now Cersei is busy accusing [[tyrion-lannister|Tyrion]]. That night Margaery slips past the Kingsguard into Tommen’s chambers and charms him: one day she will be his, so they might as well learn to like each other. She praises his cat and promises to visit again.',
      },
    ),
    inBooks(
      [32, 204, 'the-pigeon-pie'],
      { it: 'La sposa', en: 'The bride' },
      {
        it: 'Margaery sposa re [[joffrey-baratheon|Joffrey]] nel Grande Tempio di Baelor, e quella sera siede accanto a lui al banchetto di nozze. Joffrey deride lo zio [[tyrion-lannister|Tyrion]] con due nani giostratori, gli versa il vino in testa e lo nomina suo coppiere. Dopo il pasticcio di piccione, Joffrey chiede altro vino, poi comincia a tossire e ad artigliarsi la gola. Margaery e la nonna [[olenna-tyrell|Olenna]] gridano aiuto, ma la Guardia reale non può fare nulla, e il re muore.',
        en: 'Margaery weds King [[joffrey-baratheon|Joffrey]] in the Great Sept of Baelor, and that night sits at his side at the wedding feast. Joffrey mocks his uncle [[tyrion-lannister|Tyrion]] with two dwarf jousters, pours wine over his head and makes him his cupbearer. After the pigeon pie, Joffrey calls for more wine, then begins to cough and claw at his throat. Margaery and her grandmother [[olenna-tyrell|Olenna]] cry out for help, but the Kingsguard can do nothing, and the king dies.',
      },
    ),
    // King’s Landing, the fifth stage (#1866).
    onScreen(
      [43, 238],
      { it: 'La nuova regina', en: 'The new queen' },
      {
        it: 'Mentre [[cersei-lannister|Cersei]] passa diretta al Grande Tempio di Baelor, la folla acclama Margaery e ignora Cersei. Nel tempio Margaery sposa [[tommen-baratheon|Tommen]]. Quella notte consumano il matrimonio. Quando Tommen dice che la madre sembra infelice ad Approdo del Re, Margaery gli fa credere che finché Cersei resterà, Cersei continuerà a trattarlo come un bambino. Il mattino dopo Tommen suggerisce a Cersei di tornare a Castel Granito. Cersei intuisce chi c’è dietro e va negli appartamenti di Margaery, che si sta vantando della notte faticosa passata con il re. Margaery accoglie Cersei con dolcezza e le fa capire chi è la regina adesso.',
        en: 'As [[cersei-lannister|Cersei]] passes on her way to the Great Sept, the crowds cheer Margaery and ignore Cersei. In the sept Margaery marries [[tommen-baratheon|Tommen]]. That night they consummate the marriage. When Tommen says his mother seems unhappy in King’s Landing, Margaery leads him to believe that while Cersei stays, Cersei will keep treating him like a child. The next morning Tommen suggests to Cersei that she go back to Casterly Rock. Cersei guesses who is behind it and comes to Margaery’s rooms, where Margaery is boasting of her tiring night with the king. Margaery greets Cersei sweetly and lets her feel who is queen now.',
      },
    ),
    onScreen(
      [44, 258],
      { it: 'Lacrime per Loras', en: 'Tears for Loras' },
      {
        it: 'Il Credo Militante porta via il fratello [[loras-tyrell|Loras]]. Margaery è furiosa con [[tommen-baratheon|Tommen]] perché lo ha permesso, poi piange davanti a lui per quanto soffre, per commuoverlo. Tommen va al Grande Tempio di Baelor a far liberare Loras, ma torna indietro senza spargere sangue davanti agli uomini della Fede che gli sbarrano la strada. Margaery è ancora più delusa da quanto poco ha fatto il re. Se ne va, dicendo che riporterà nella capitale la nonna [[olenna-tyrell|Olenna]] perché se ne occupi lei.',
        en: 'The Faith Militant drag her brother [[loras-tyrell|Loras]] away. Margaery is furious with [[tommen-baratheon|Tommen]] for letting it happen, then weeps to him about how hurt she is, to move him. Tommen goes to the Great Sept to have Loras freed, but turns back without bloodshed before the men of the Faith who bar his way. Margaery is even more upset at how little the king has done. She leaves, saying she will bring her grandmother [[olenna-tyrell|Olenna]] back to the capital to deal with it.',
      },
    ),
    onScreen(
      [46, 269],
      { it: 'Falsa testimonianza', en: 'False witness' },
      {
        it: 'All’udienza della Fede sulle accuse contro il fratello [[loras-tyrell|Loras]], Margaery dice all’[[high-sparrow|Alto Passero]] di non saperne nulla. Poi Olyvar, l’amante di Loras, testimonia contro Loras, e aggiunge che una volta Margaery entrò mentre i due erano insieme e non sembrò sorpresa. L’Alto Passero fa arrestare Loras in vista dell’inchiesta, e fa arrestare anche Margaery, per aver testimoniato il falso davanti agli dèi. Mentre la trascinano via, Margaery chiama [[tommen-baratheon|Tommen]], che resta immobile.',
        en: 'At the Faith’s hearing on the charges against her brother [[loras-tyrell|Loras]], Margaery tells the [[high-sparrow|High Sparrow]] that she knows nothing of them. Then Olyvar, Loras’s lover, testifies against Loras, and adds that Margaery once walked in on the two of them and did not seem surprised. The High Sparrow orders Loras held for the inquest, and has Margaery arrested too, for bearing false witness before the gods. As they drag her away, Margaery cries out for [[tommen-baratheon|Tommen]], who does not move.',
      },
    ),
    onScreen(
      [47, 269],
      { it: 'Lo stufato', en: 'The stew' },
      {
        it: 'Nella sua cella nel Grande Tempio di Baelor, Margaery rifiuta il cibo che le porta [[cersei-lannister|Cersei]]. Margaery dice di sapere che è stata Cersei a far rinchiudere lei e il fratello [[loras-tyrell|Loras]], e si fa beffe delle bugie maldestre di Cersei: Cersei sa mentire e tramare, dice Margaery, ma non sa fingere innocenza e onestà, e Margaery sospetta che sia per questo che [[tommen-baratheon|Tommen]] ama Margaery ed era pronto a rimandare la madre a Castel Granito. Cersei risponde che il processo comincerà presto, e che il figlio ha bisogno della madre più che mai. Margaery le getta addosso lo stufato e le urla di andarsene.',
        en: 'In her cell in the Great Sept, Margaery refuses the food [[cersei-lannister|Cersei]] brings her. Margaery says she knows Cersei had her and her brother [[loras-tyrell|Loras]] locked up, and mocks Cersei’s clumsy lies: Cersei can lie and scheme, Margaery says, but cannot fake innocence and decency, and Margaery suspects that is why [[tommen-baratheon|Tommen]] loves Margaery and was willing to send his mother back to Casterly Rock. Cersei answers that the trial will begin soon, and that her son needs his mother more than ever. Margaery throws the stew at Cersei and shouts at her to get out.',
      },
    ),
    inBooks(
      [43, 238],
      { it: 'Nozze modeste', en: 'A modest wedding' },
      {
        it: 'Margaery sposa [[tommen-baratheon|Tommen]] in nozze modeste rispetto a quelle del fratello di lui. I Tyrell hanno insistito perché gli sposi dividano il letto, e [[cersei-lannister|Cersei]] lo ha concesso solo per la prima notte. Al banchetto Cersei beve molto e si chiede se Margaery sia davvero vergine, e se sia Margaery la regina più giovane che, secondo una strega, un giorno avrebbe gettato giù Cersei. [[taena-merryweather|Taena Merryweather]] dice a Cersei che una delle ancelle di Cersei spia per le cugine di Margaery.',
        en: 'Margaery marries [[tommen-baratheon|Tommen]] in a wedding far more modest than his brother’s. At the Tyrells’ insistence the newlyweds are to share a bed, and [[cersei-lannister|Cersei]] has allowed it for the wedding night only. At the feast Cersei drinks heavily and wonders whether Margaery is truly a maiden, and whether Margaery is the younger queen a witch once foretold would cast Cersei down. [[taena-merryweather|Taena Merryweather]] tells Cersei that one of Cersei’s maids spies for Margaery’s cousins.',
      },
    ),
    inBooks(
      [43, 250, 'at-the-quintain'],
      { it: 'I tornei di Robert', en: 'Robert’s tourneys' },
      {
        it: 'Dietro la nuova pretesa di [[tommen-baratheon|Tommen]] di sedere sul Trono di Spade e di partecipare al concilio c’è Margaery, come capisce [[cersei-lannister|Cersei]]. È di Margaery anche l’idea di far cavalcare Tommen contro la quintana. Mentre la corte lo applaude, Cersei dice al figlio che un giorno dominerà le giostre come il padre di Tommen. Margaery coglie la svista e chiede quali tornei abbia vinto re [[robert-baratheon|Robert]], e Cersei risponde ricordando le imprese di Robert al Tridente. Quella notte Cersei trova tre gattini nel letto di Tommen, un dono di Margaery.',
        en: 'Margaery is behind [[tommen-baratheon|Tommen]]’s new demand to sit the Iron Throne and attend the council, as [[cersei-lannister|Cersei]] sees. It is Margaery’s idea, too, that Tommen ride at the quintain. While the court cheers him, Cersei tells her son that one day he will rule the lists as his father did. Margaery catches the slip and asks which tourneys King [[robert-baratheon|Robert]] won, and Cersei answers with his deeds at the Trident. That night Cersei finds three kittens in Tommen’s bed, a gift from Margaery.',
      },
    ),
    inBooks(
      [44, 254],
      { it: 'Il peso del regno', en: 'The burden of rule' },
      {
        it: 'Di ritorno da una cavalcata e da un picnic, Margaery e il suo seguito incontrano la lettiga di [[cersei-lannister|Cersei]], che rientra dal Grande Tempio di Baelor. Margaery dice a Cersei che Cersei dovrebbe condividere una parte del peso del governo del regno. Cersei ride di lei, tanto più quando Margaery dice che nelle sue cavalcate è sempre ben protetta dal fratello [[loras-tyrell|Loras]].',
        en: 'Coming back from a ride and a picnic, Margaery and her party meet the litter of [[cersei-lannister|Cersei]], who is returning from the Great Sept. Margaery tells Cersei that Cersei should share some of the burden of ruling the realm. Cersei laughs at her, all the more when Margaery says that on her rides she is always well protected by her brother [[loras-tyrell|Loras]].',
      },
    ),
    inBooks(
      [44, 258],
      { it: 'Le Isole Scudo', en: 'The Shields' },
      {
        it: 'Gli uomini di ferro hanno preso le Isole Scudo, e Margaery dice con rabbia a [[cersei-lannister|Cersei]] e al concilio che il Trono di Spade deve rispondere subito. Cersei, irritata dal suo tono, risponde che tocca ad Alto Giardino riprendersi quegli scogli. Il fratello di Margaery, [[loras-tyrell|Loras]], chiede la flotta di lord Redwyne, che assedia Roccia del Drago, e Cersei rifiuta. Allora Loras chiede di prendere lui stesso Roccia del Drago entro due settimane, e Cersei, compiaciuta, glielo concede.',
        en: 'The ironborn have taken the Shields, and Margaery angrily tells [[cersei-lannister|Cersei]] and the council that the Iron Throne must answer at once. Cersei, stung by her tone, says it falls to Highgarden to win back those rocks. Margaery’s brother [[loras-tyrell|Loras]] asks for Lord Redwyne’s fleet, now besieging Dragonstone, and Cersei refuses. Loras then asks leave to take Dragonstone himself within a fortnight, and Cersei, pleased, grants it.',
      },
    ),
    inBooks(
      [44, 262],
      { it: 'Notizie da Roccia del Drago', en: 'News from Dragonstone' },
      {
        it: 'Roccia del Drago è caduta, e [[cersei-lannister|Cersei]] porta di persona la notizia a Margaery: durante l’assalto il fratello di Margaery, [[loras-tyrell|Loras]], è stato colpito dall’olio bollente versato dalle mura, e sta morendo. Cersei descrive a Margaery la sorte di Loras. Margaery, sconvolta, ordina a Cersei di uscire dai suoi appartamenti. Margaery continua a spingere [[tommen-baratheon|Tommen]] a partecipare alle udienze di corte, come il re racconta alla madre a cena.',
        en: 'Dragonstone has fallen, and [[cersei-lannister|Cersei]] brings the news to Margaery herself: during the assault Margaery’s brother [[loras-tyrell|Loras]] had boiling oil poured on him from the walls, and he lies dying. Cersei describes Loras’s fate to Margaery. Margaery, appalled, orders Cersei out of her rooms. Margaery keeps urging [[tommen-baratheon|Tommen]] to attend court, as the king tells his mother at dinner.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Un campione per Margaery', en: 'A champion for Margaery' },
      {
        it: 'La Fede imprigiona Margaery e le sue cugine nel Grande Tempio di Baelor per adulterio e alto tradimento. Una septa riferisce alla corte che Margaery non è vergine, e [[pycelle|Pycelle]] ammette di averle preparato il tè della luna. In cella Margaery viene spogliata e ogni ora le chiedono di confessare. Quando [[cersei-lannister|Cersei]] va da lei e le promette un cavaliere della Guardia reale come campione, Margaery pretende il fratello [[garlan-tyrell|Garlan]] al posto di [[loras-tyrell|Loras]], che è ferito. Capite le intenzioni di Cersei, Margaery le dà della vile intrigante e le dice di andarsene.',
        en: 'The Faith imprisons Margaery and her cousins in the Great Sept for adultery and high treason. A septa tells the court that Margaery is no maiden, and [[pycelle|Pycelle]] admits he has mixed moon tea for her. In her cell Margaery is stripped and asked every hour to confess. When [[cersei-lannister|Cersei]] comes and promises her a knight of the Kingsguard as champion, Margaery demands her brother [[garlan-tyrell|Garlan]] in place of the wounded [[loras-tyrell|Loras]]. Seeing through Cersei, Margaery calls her a vile schemer and tells her to leave.',
      },
    ),
    // The sixth stage, King’s Landing (#1972).
    onScreen(
      [51, 344, 'the-septas-hand'],
      { it: 'La mano della septa', en: 'The septa’s hand' },
      {
        it: 'Nella cella sotto il Grande Tempio, Margaery ascolta la septa [[unella|Unella]] che le legge del peccato. Quando Margaery pretende notizie del fratello [[loras-tyrell|Loras]], Unella le risponde che prima deve confessare, e fa per colpirla. L’[[high-sparrow|Alto Passero]] ferma Unella, la manda via e ammette che a volte la septa spinge troppo in là la sua devozione. Anche lui dice a Margaery che deve confessare prima di avere notizie di Loras. Quando lei concede che nessuno è senza peccato, l’Alto Passero le dice che è sulla buona strada, ma che ne ha ancora molta da fare.',
        en: 'In her cell beneath the Great Sept, Margaery listens to Septa [[unella|Unella]] reading to her about sin. When Margaery demands news of her brother [[loras-tyrell|Loras]], Unella says Margaery must confess first, and moves to strike her. The [[high-sparrow|High Sparrow]] stops Unella, sends her away and admits that the septa sometimes takes her devotion too far. He too tells Margaery that she must confess before she hears of Loras. When she grants that no one is without sin, he says she is on the right path, but has far to go.',
      },
    ),
    onScreen(
      [54, 344, 'the-cobblers-story'],
      { it: 'La storia del calzolaio', en: 'The cobbler’s story' },
      {
        it: 'La septa [[unella|Unella]] porta Margaery dall’[[high-sparrow|Alto Passero]]. Lui le chiede che cosa farebbe se la lasciasse andare, e lei risponde che tornerebbe dalla famiglia e dal marito, [[tommen-baratheon|Tommen]]. L’Alto Passero le dice che l’attaccamento porta al peccato, e le racconta di quando era un calzolaio che beveva e andava a donne, finché una mattina vide la sua vita per ciò che era e la dedicò ai poveri. Margaery riconosce la storia dal Libro dello Sconosciuto, che Unella le ha letto spesso. Poi l’Alto Passero le permette di visitare [[loras-tyrell|Loras]], e Margaery dice al fratello di restare forte.',
        en: 'Septa [[unella|Unella]] brings Margaery to the [[high-sparrow|High Sparrow]]. He asks what she would do if he let her go, and she answers that she would return to her family and to her husband, [[tommen-baratheon|Tommen]]. He tells her that attachment leads to sin, and how he was once a cobbler who drank and whored, until one morning he saw his life for what it was and gave it to the poor. Margaery recognises the story from The Book of the Stranger, which Unella has read at her. The High Sparrow then lets her visit [[loras-tyrell|Loras]], and she tells her brother to stay strong.',
      },
    ),
    onScreen(
      [56, 326],
      { it: 'Nessuna camminata per la regina', en: 'No walk for the queen' },
      {
        it: 'Quando re [[tommen-baratheon|Tommen]] le fa visita in cella, Margaery parla bene dell’[[high-sparrow|Alto Passero]] e con rimorso della propria vanità passata, perfino nell’aiutare i poveri. Il giorno fissato per la sua camminata dell’espiazione, l’esercito dei Tyrell raggiunge il Grande Tempio con il padre, [[mace-tyrell|Mace]], la nonna, [[olenna-tyrell|Olenna]], e ser [[jaime-lannister|Jaime]]. L’Alto Passero annuncia che non ci sarà nessuna camminata: Margaery ha espiato portando un’altra anima alla Fede. Tommen esce dal tempio per stare al fianco di Margaery e dell’Alto Passero, e proclama unite la Corona e la Fede.',
        en: 'When King [[tommen-baratheon|Tommen]] visits her cell, Margaery speaks well of the [[high-sparrow|High Sparrow]] and with regret of her past vanity, even in helping the poor. On the day set for her walk of atonement, the Tyrell army reaches the Great Sept with her father, [[mace-tyrell|Mace]], her grandmother, [[olenna-tyrell|Olenna]], and Ser [[jaime-lannister|Jaime]]. The High Sparrow announces that there will be no walk: Margaery has atoned by bringing another into the Faith. Tommen comes out of the sept to stand with her and the High Sparrow, and proclaims the crown and the Faith united.',
      },
    ),
    onScreen(
      [57, 344, 'a-rose-on-paper'],
      { it: 'Una rosa su un foglio', en: 'A rose on paper' },
      {
        it: 'Margaery studia La Stella a Sette Punte nel tempio. Dice all’[[high-sparrow|Alto Passero]] che un tempo provava pietà per i poveri anziché amarli, e che il desiderio non la muove più. Lui le ricorda che deve un erede a re [[tommen-baratheon|Tommen]], e definisce la nonna di Margaery, [[olenna-tyrell|Olenna]], una peccatrice impenitente. Tornata nella Fortezza Rossa, Margaery incontra Olenna sotto gli occhi della septa [[unella|Unella]], difende la septa e si rifiuta di tornare ad Alto Giardino. Esorta invece Olenna a partire, e di nascosto le mette in mano un foglio. Sopra c’è disegnata una rosa.',
        en: 'Margaery studies The Seven-Pointed Star in the sept. She tells the [[high-sparrow|High Sparrow]] that she used to pity the poor rather than love them, and that desire no longer drives her. He reminds her that she owes King [[tommen-baratheon|Tommen]] an heir, and calls her grandmother, [[olenna-tyrell|Olenna]], an unrepentant sinner. Back in the Red Keep, Margaery meets Olenna under the eyes of Septa [[unella|Unella]], defends the septa and refuses to go home to Highgarden. She urges Olenna to leave instead, and secretly presses a paper into her grandmother’s hand. On it is a drawn rose.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'La trappola', en: 'The trap' },
      {
        it: 'Margaery attende i processi nel Grande Tempio, con il padre, [[mace-tyrell|Mace]]. Il fratello [[loras-tyrell|Loras]] confessa e si fa incidere sulla fronte la stella a sette punte, e lei trattiene Mace perché non intervenga. Quando [[cersei-lannister|Cersei]] e re [[tommen-baratheon|Tommen]] non arrivano, Margaery avverte l’[[high-sparrow|Alto Passero]] che è una trappola: Cersei non mancherebbe mai se non volesse sfuggire alle conseguenze. Lui non la ascolta. Margaery dice a tutti di uscire, ma il Credo Militante sbarra le porte. L’altofuoco sfonda il pavimento, e il tempio viene distrutto con tutti quelli che sono dentro.',
        en: 'Margaery waits in the Great Sept for the trials, with her father, [[mace-tyrell|Mace]]. Her brother [[loras-tyrell|Loras]] confesses and has the seven-pointed star carved into his forehead, and she holds Mace back from stopping it. When [[cersei-lannister|Cersei]] and King [[tommen-baratheon|Tommen]] do not come, Margaery warns the [[high-sparrow|High Sparrow]] that it is a trap: Cersei would never stay away unless she meant to escape the consequences. He does not listen. Margaery tells everyone to leave, but the Faith Militant block the doors. Wildfire bursts through the floor, and the sept is destroyed with everyone inside.',
      },
    ),
    inBooks(
      [56, 326],
      { it: 'Affidata a lord Tarly', en: 'Into Lord Tarly’s custody' },
      {
        it: 'Quasi tutti gli uomini indicati come amanti di Margaery hanno negato le accuse o ritrattato, e l’[[high-sparrow|Alto Passero]] ammette che le prove contro di lei e le sue cugine sono deboli. Affida Margaery e le cugine alla custodia di lord [[randyll-tarly|Randyll Tarly]], che fa un sacro giuramento di riportarle per il processo. Nel sud compaiono mercenari ovunque, ma il padre di Margaery, [[mace-tyrell|Mace Tyrell]], ora Primo Cavaliere del re, non si muoverà contro di loro finché la causa della figlia non sarà risolta.',
        en: 'Almost all the men named as Margaery’s lovers have denied the charges or recanted, and the [[high-sparrow|High Sparrow]] admits that the case against her and her cousins is weak. He hands Margaery and her cousins over to the custody of Lord [[randyll-tarly|Randyll Tarly]], who swears a holy oath to bring them back for their trial. Sellswords are appearing all over the south, but her father, [[mace-tyrell|Mace Tyrell]], now Hand of the King, will not move against them until Margaery’s case is settled.',
      },
    ),
  ],
  'mace-tyrell': [
    inBooks(
      [32, 139],
      {
        it: 'Tra gli eroi delle Acque Nere',
        en: 'Among the heroes of the Blackwater',
      },
      {
        it: 'I Tyrell hanno salvato Approdo del Re insieme a lord [[tywin-lannister|Tywin]], e Mace ha guidato l’ala sinistra nella battaglia delle Acque Nere. Nella sala del trono viene presentato a re [[joffrey-baratheon|Joffrey]] con i figli ser [[garlan-tyrell|Garlan]] e ser [[loras-tyrell|Loras]], tra gli eroi della vittoria. Loras entra nella Guardia reale, e Mace ottiene un seggio nel Concilio ristretto. Garlan chiede al re di sposare la loro sorella [[margaery-tyrell|Margaery]], e l’Alto Septon dichiara nullo il fidanzamento di Joffrey con [[sansa-stark|Sansa Stark]].',
        en: 'The Tyrells have saved King’s Landing together with Lord [[tywin-lannister|Tywin]], and Mace commanded the left in the battle of the Blackwater. In the throne room he is presented to King [[joffrey-baratheon|Joffrey]] with his sons, Ser [[garlan-tyrell|Garlan]] and Ser [[loras-tyrell|Loras]], among the heroes of the victory. Loras is named to the Kingsguard, and Mace is given a seat on the small council. Garlan asks the king to wed their sister [[margaery-tyrell|Margaery]], and the High Septon declares Joffrey’s betrothal to [[sansa-stark|Sansa Stark]] void.',
      },
    ),
    inBooks(
      [32, 176],
      { it: 'Il lord di Alto Giardino', en: 'The Lord of Highgarden' },
      {
        it: 'Mace Tyrell siede nel Concilio ristretto. Non gli piace l’idea di trecento dorniani che attraversano l’Altopiano, e parla da generale, anche se [[tyrion-lannister|Tyrion]] ricorda che la vittoria di Mace ad Ashford la vinse un altro lord, e che il suo assedio di Capo Tempesta durò un anno senza risultati, finché [[eddard-stark|Eddard Stark]] non lo spezzò. Il figlio [[garlan-tyrell|Garlan]] viene fatto lord. Quando [[tywin-lannister|Tywin]] offre [[cersei-lannister|Cersei]] in sposa all’erede di Mace, Willas, Mace rifiuta, forse su consiglio della madre, [[olenna-tyrell|Olenna]].',
        en: 'Mace Tyrell sits on the small council. He dislikes the idea of three hundred Dornishmen riding across the Reach, and talks like a general, though [[tyrion-lannister|Tyrion]] recalls that Mace’s victory at Ashford was won by another lord, and that his year-long siege of Storm’s End achieved nothing until [[eddard-stark|Eddard Stark]] relieved it. His son [[garlan-tyrell|Garlan]] is made a lord. When [[tywin-lannister|Tywin]] offers [[cersei-lannister|Cersei]] as a bride for Mace’s heir, Willas, Mace refuses, perhaps on the advice of his mother, [[olenna-tyrell|Olenna]].',
      },
    ),
    // King’s Landing, the fourth stage (#1771).
    onScreen(
      [36, 210],
      { it: 'Il calice d’oro', en: 'The golden chalice' },
      {
        it: 'Alla colazione per le nozze della figlia [[margaery-tyrell|Margaery]], Mace dona a re [[joffrey-baratheon|Joffrey]] un magnifico calice d’oro con sette facce, una per ciascuna delle grandi casate, e augura agli sposi un matrimonio lungo e felice. Mace è al banchetto in cui Joffrey muore. In seguito re [[tommen-baratheon|Tommen]] nomina Mace uno dei tre giudici al processo a [[tyrion-lannister|Tyrion]], insieme a [[tywin-lannister|Tywin]] e a [[oberyn-martell|Oberyn Martell]].',
        en: 'At the breakfast for his daughter [[margaery-tyrell|Margaery]]’s wedding, Mace gives King [[joffrey-baratheon|Joffrey]] a magnificent golden chalice with seven facets, one for each of the great houses, and wishes the couple a long and happy marriage. Mace is at the feast where Joffrey dies. Later King [[tommen-baratheon|Tommen]] names Mace one of the three judges at [[tyrion-lannister|Tyrion]]’s trial, with [[tywin-lannister|Tywin]] and [[oberyn-martell|Oberyn Martell]].',
      },
    ),
    inBooks(
      [36, 214],
      { it: 'La domanda del giudice', en: 'The judge’s question' },
      {
        it: 'Mace siede con [[tywin-lannister|Tywin]] e [[oberyn-martell|Oberyn Martell]] come uno dei tre giudici al processo a [[tyrion-lannister|Tyrion]] per l’omicidio del re. Quando Tyrion chiede un processo per combattimento e la regina insiste perché gli sia concesso, Mace chiede a Tyrion chi sarà il suo campione. Con sgomento della corte, Tyrion nomina Oberyn, un altro dei giudici, e Tywin, adirato, accoglie la richiesta.',
        en: 'Mace sits with [[tywin-lannister|Tywin]] and [[oberyn-martell|Oberyn Martell]] as one of the three judges at [[tyrion-lannister|Tyrion]]’s trial for the king’s murder. When Tyrion demands a trial by battle and the queen insists that it be granted, Mace asks Tyrion who his champion is. To the court’s consternation, Tyrion names Oberyn, another of the judges, and Tywin, angry, grants the request.',
      },
    ),
    // King’s Landing, the fifth stage (#1866).
    onScreen(
      [42, 243, 'a-viper-from-dorne'],
      { it: 'Maestro del conio', en: 'Master of coin' },
      {
        it: 'Al concilio ristretto [[cersei-lannister|Cersei]] annuncia che re [[tommen-baratheon|Tommen]] ha nominato Mace maestro del conio, oltre che maestro delle navi. Mace si pavoneggia per i nuovi incarichi. Nella stessa seduta [[qyburn|Qyburn]] diventa maestro dei sussurri, tra l’indignazione di [[pycelle|Pycelle]], e [[kevan-lannister|Kevan Lannister]] rifiuta la carica di maestro della guerra e se ne va: Kevan aspetterà gli ordini del re in persona a Castel Granito.',
        en: 'At the small council [[cersei-lannister|Cersei]] announces that King [[tommen-baratheon|Tommen]] has made Mace master of coin, on top of his duties as master of ships. Mace preens at his new responsibilities. The same council sees [[qyburn|Qyburn]] named master of whisperers, to [[pycelle|Pycelle]]’s outrage, and [[kevan-lannister|Kevan Lannister]] refuse the post of master of war and walk out: Kevan will wait for the king’s own orders at Casterly Rock.',
      },
    ),
    onScreen(
      [44, 344, 'bound-for-braavos'],
      { it: 'Un inviato a Braavos', en: 'An envoy to Braavos' },
      {
        it: 'Al concilio ristretto Mace porta cattive notizie: la Banca di Ferro di Braavos ha cominciato a reclamare un decimo del debito della corona, e la corona può pagarne solo la metà. Mace offre l’oro dei Tyrell per coprirlo, ma [[cersei-lannister|Cersei]] non vuole dare ai Tyrell altro potere sulla corona. Manda invece Mace a Braavos, a trattare per avere più tempo. Mace lo prende come un grande onore, senza capire che Cersei lo sta allontanando dalla capitale, e ser [[meryn-trant|Meryn Trant]] della Guardia reale parte con lui come scorta.',
        en: 'At the small council Mace brings bad news: the Iron Bank of Braavos has begun to call in a tenth of the crown’s debt, and the crown can pay only half. Mace offers Tyrell gold to cover it, but [[cersei-lannister|Cersei]] will not give the Tyrells more power over the crown. She sends Mace to Braavos instead, to bargain for time. Mace takes it as a high honour, unaware that Cersei is getting him out of the capital, and Ser [[meryn-trant|Meryn Trant]] of the Kingsguard goes with him as his guard.',
      },
    ),
    inBooks(
      [41, 233],
      { it: 'Una carica per Garth', en: 'A post for Garth' },
      {
        it: 'Alla veglia di [[tywin-lannister|lord Tywin]] nel Grande Tempio di Baelor, Mace dice a [[cersei-lannister|Cersei]] che lo zio Garth sta arrivando per assumere la carica di maestro del conio, come voleva Tywin. Cersei, che non vuole altri Tyrell nel concilio ristretto, risponde che la carica l’ha già accettata [[gyles-rosby|Gyles Rosby]]. Mace e la madre, [[olenna-tyrell|lady Olenna]], ne sono irritati. Più tardi lo zio di Cersei, [[kevan-lannister|Kevan]], la rimprovera per aver ridicolizzato Mace davanti a mezza corte.',
        en: 'At the wake for [[tywin-lannister|Lord Tywin]] in the Great Sept, Mace tells [[cersei-lannister|Cersei]] that his uncle Garth is on his way to take up the duties of master of coin, as Tywin wished. Cersei, who wants no more Tyrells on the small council, answers that [[gyles-rosby|Gyles Rosby]] has already accepted the post. Mace and his mother, [[olenna-tyrell|Lady Olenna]], are upset. Later Cersei’s uncle [[kevan-lannister|Kevan]] rebukes her for making Mace look a fool in front of half the court.',
      },
    ),
    // The sixth stage, King’s Landing (#1972).
    onScreen(
      [53, 344, 'a-seat-on-the-council'],
      { it: 'Di nuovo nel concilio', en: 'Back on the council' },
      {
        it: 'Mace siede nel concilio ristretto sotto ser [[kevan-lannister|Kevan]], con il Gran Maestro [[pycelle|Pycelle]], mentre la madre, [[olenna-tyrell|Olenna]], chiede la liberazione dei figli di Mace, [[margaery-tyrell|Margaery]] e [[loras-tyrell|Loras]]. [[cersei-lannister|Cersei]], [[jaime-lannister|Jaime]] e ser [[gregor-clegane|Gregor]] entrano, e Mace sobbalza. Olenna dice a Cersei che la regina è la moglie del re, Margaery. Quando Cersei e Jaime incalzano Kevan su Myrcella e su Dorne, Kevan guida il concilio fuori dalla sala.',
        en: 'Mace sits on the small council under Ser [[kevan-lannister|Kevan]], with Grand Maester [[pycelle|Pycelle]], while his mother, [[olenna-tyrell|Olenna]], presses for the release of his children, [[margaery-tyrell|Margaery]] and [[loras-tyrell|Loras]]. [[cersei-lannister|Cersei]], [[jaime-lannister|Jaime]] and Ser [[gregor-clegane|Gregor]] walk in, startling Mace. Olenna tells Cersei that the queen is the king’s wife, Margaery. When Cersei and Jaime press Kevan about Myrcella and Dorne, Kevan leads the council out of the hall.',
      },
    ),
    onScreen(
      [56, 326],
      { it: 'Un discorso per la strada', en: 'A speech in the street' },
      {
        it: 'Mace guida l’esercito dei Tyrell attraverso Approdo del Re fino a ser [[jaime-lannister|Jaime]], e pronuncia un discorso pomposo che fa rabbrividire Jaime. Insieme marciano sul Grande Tempio per liberare [[margaery-tyrell|Margaery]] prima della camminata dell’espiazione. L’[[high-sparrow|Alto Passero]] dichiara che non ci sarà nessuna camminata, e re [[tommen-baratheon|Tommen]] esce dal tempio per proclamare unite la Corona e la Fede. Sconcertato, Mace chiede che cosa stia succedendo. La madre, [[olenna-tyrell|Olenna]], risponde disgustata che l’Alto Passero li ha battuti.',
        en: 'Mace leads the Tyrell army through King’s Landing to Ser [[jaime-lannister|Jaime]], and gives a pompous speech that makes Jaime cringe. Together they march on the Great Sept to free [[margaery-tyrell|Margaery]] before her walk of atonement. The [[high-sparrow|High Sparrow]] declares that there will be no walk, and King [[tommen-baratheon|Tommen]] comes out of the sept to proclaim the crown and the Faith united. Baffled, Mace asks what is happening. His mother, [[olenna-tyrell|Olenna]], answers in disgust that the High Sparrow has beaten them.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Nel Grande Tempio', en: 'In the Great Sept' },
      {
        it: 'Mace va al Grande Tempio per i processi, con la figlia, [[margaery-tyrell|Margaery]], e ser [[kevan-lannister|Kevan]]. Quando il figlio [[loras-tyrell|Loras]] confessa e i passeri gli incidono sulla fronte la stella a sette punte, Mace cerca di farsi largo tra la folla per fermarli, finché Margaery non lo trattiene. [[cersei-lannister|Cersei]] non arriva mai. L’altofuoco nascosto sotto il tempio esplode, e Mace muore con tutti quelli che sono dentro.',
        en: 'Mace goes to the Great Sept for the trials, with his daughter, [[margaery-tyrell|Margaery]], and Ser [[kevan-lannister|Kevan]]. When his son [[loras-tyrell|Loras]] confesses and the sparrows carve the seven-pointed star into Loras’s forehead, Mace tries to fight his way through the crowd to stop them, until Margaery holds him back. [[cersei-lannister|Cersei]] never comes. Wildfire hidden beneath the sept explodes, and Mace dies with everyone inside.',
      },
    ),
    inBooks(
      [60, 344],
      { it: 'I dubbi del Primo Cavaliere', en: 'The Hand’s doubts' },
      {
        it: 'Mace è Primo Cavaliere del Re nel concilio ristretto del lord reggente, [[kevan-lannister|Kevan]]. Non permette a Ronnet Connington di dimostrare la propria lealtà in battaglia, e intende occuparsi di [[griff|Jon Connington]] e della Compagnia Dorata solo dopo il processo della figlia [[margaery-tyrell|Margaery]]. Chiede perché re [[tommen-baratheon|Tommen]] non possa semplicemente dichiararla innocente, e difende con rabbia il figlio [[loras-tyrell|Loras]], che, sostiene Mace, a Roccia del Drago non ha trovato alcun tesoro. Mace diffida del campione di [[cersei-lannister|Cersei]], ser [[robert-strong|Robert Strong]], ma Kevan avverte che se Cersei perde, anche il posto di Margaery come regina viene messo in dubbio.',
        en: 'Mace is Hand of the King on the small council of the Lord Regent, [[kevan-lannister|Kevan]]. He will not let Ronnet Connington prove his loyalty in battle, and means to deal with [[griff|Jon Connington]] and the Golden Company only after his daughter [[margaery-tyrell|Margaery]]’s trial. He asks why King [[tommen-baratheon|Tommen]] cannot simply declare her innocent, and angrily defends his son [[loras-tyrell|Loras]], who, Mace insists, found no treasure on Dragonstone. Mace distrusts [[cersei-lannister|Cersei]]’s champion, Ser [[robert-strong|Robert Strong]], but Kevan warns that if Cersei loses, Margaery’s place as queen is in doubt too.',
      },
    ),
  ],
  'cortnay-penrose': [
    inBooks(
      [14, 116],
      { it: 'Il guanto di sfida', en: 'The gauntlet' },
      {
        it: 'Ser Cortnay Penrose, castellano di Capo Tempesta, esce dal castello per parlamentare con [[stannis-baratheon|Stannis]]. Disprezza il re e i suoi nuovi alleati, che fino a poco prima avevano giurato fedeltà a Renly, e deride lord Alester Florent, che ha cambiato non solo bandiera ma anche dio. Ricorda che altri, come ser [[loras-tyrell|Loras Tyrell]], non sono passati con Stannis. Non cederà il castello né il bastardo di Robert. Getta il guanto in faccia a Stannis e lo sfida a duello. Quando Stannis minaccia di prendere il castello con la forza, Cortnay gli dice di ricordare il nome del castello.',
        en: 'Ser Cortnay Penrose, castellan of Storm’s End, rides out to parley with [[stannis-baratheon|Stannis]]. He scorns the king and his new allies, who only lately were sworn to Renly, and mocks Lord Alester Florent for changing not only sides but gods. He points out that others, Ser [[loras-tyrell|Loras Tyrell]] among them, have not come over to Stannis. He will yield neither the castle nor Robert’s bastard. He throws his gauntlet in Stannis’s face and challenges him to single combat. When Stannis threatens to take the castle by storm, Cortnay tells him to remember the castle’s name.',
      },
    ),
    inBooks(
      [16, 118],
      { it: 'Capo Tempesta è caduta', en: 'Storm’s End has fallen' },
      {
        it: 'Ser Cortnay Penrose è morto, e Capo Tempesta è caduta in mano a [[stannis-baratheon|Stannis]]. È [[varys|Varys]] a portare la notizia a [[tyrion-lannister|Tyrion]], e cerca di spiegargli come sia morto Cortnay: suggerisce che sia stata la magia, ma Tyrion non gli crede. Varys gli racconta di aver odiato la magia da quando uno stregone lo castrò, e dice di volere Stannis morto se è vero che la pratica. Tyrion pensa piuttosto che Stannis abbia assoldato un abile assassino delle Città Libere.',
        en: 'Ser Cortnay Penrose is dead, and Storm’s End has fallen to [[stannis-baratheon|Stannis]]. It is [[varys|Varys]] who brings the news to [[tyrion-lannister|Tyrion]], and he tries to tell him how Cortnay died: he suggests it was magic, but Tyrion does not believe him. Varys tells him he has hated magic since a sorcerer gelded him, and that he means to see Stannis dead if Stannis truly practices it. Tyrion thinks it more likely that Stannis hired a skilled assassin from the Free Cities.',
      },
    ),
  ],
  // Robb’s war, the riverlands and Harrenhal (#1486). Alton and Talisa are
  // the show’s records, Cleos, Chiswyck, Weese and Vargo Hoat the books’.
  // The show’s Amory and Tickler die in the episodes that name them, so
  // their show stories end with their deaths. A book story sits at the
  // episode that adapts its chapter’s events, or at the record’s show gate
  // when that is later; a show story sits at the chapter its scene adapts,
  // or later where a linked record opens later in the books.
  'alton-lannister': [
    onScreen(
      [11, 81],
      { it: 'L’inviato di Robb', en: 'Robb’s envoy' },
      {
        it: 'Ser Alton Lannister, cugino dei Lannister, è stato fatto prigioniero combattendo contro l’esercito del Nord. [[robb-stark|Robb Stark]] lo manda ad Approdo del Re con le sue condizioni: la liberazione delle sorelle, le ossa del padre, e l’indipendenza del Nord e delle Terre dei Fiumi. Alton trova onorevoli le prime richieste ma dubita del resto, e ricorda a Robb che [[joffrey-baratheon|Joffrey]] è un Baratheon. Robb risponde: “Davvero?”',
        en: 'Ser Alton Lannister, a cousin of the Lannisters, was taken prisoner fighting the northern army. [[robb-stark|Robb Stark]] sends him to King’s Landing with his terms: the release of his sisters, his father’s bones, and a free North and riverlands. Alton calls the first demands honourable but doubts the rest, and reminds Robb that [[joffrey-baratheon|Joffrey]] is a Baratheon. Robb answers, “Is he?”',
      },
    ),
    onScreen(
      [17, 113],
      { it: 'Il compagno di cella', en: 'The cellmate' },
      {
        it: 'Alton torna da Approdo del Re con il rifiuto di [[cersei-lannister|Cersei]]. [[robb-stark|Robb]], che se lo aspettava, lo fa rinchiudere di nuovo, nella cella di [[jaime-lannister|Jaime]], perché i recinti sono pieni. Alton racconta a Jaime del torneo in cui gli fece da scudiero, e Jaime ricorda che Alton fu uno scudiero migliore di quanto lo fosse stato lui. Quando Alton si avvicina per sentire il piano di fuga, Jaime gli dice che l’unica cosa che deve fare è morire, e lo uccide a colpi di catena.',
        en: 'Alton returns from King’s Landing with [[cersei-lannister|Cersei]]’s refusal. [[robb-stark|Robb]], who expected it, has him locked up again, in [[jaime-lannister|Jaime]]’s cell because the pens are full. Alton tells Jaime of the tourney where he served as his squire, and Jaime remembers him as a better squire than he himself ever was. When Alton leans in to hear Jaime’s plan of escape, Jaime tells him that all he has to do is die, and beats him to death with his chains.',
      },
    ),
  ],
  'cleos-frey': [
    inBooks(
      [11, 81],
      { it: 'Un inviato da Delta delle Acque', en: 'An envoy from Riverrun' },
      {
        it: 'Ser Cleos Frey, figlio della sorella di lord [[tywin-lannister|Tywin]], è stato catturato con [[jaime-lannister|Jaime]] nel Bosco dei Sussurri. Nella sala di Delta delle Acque scatta in piedi quando [[grey-wind|Vento Grigio]] lo annusa, e il [[greatjon-umber|Greatjon Umber]] lo corregge perché chiama [[robb-stark|Robb]] “mio signore” invece di “Vostra Grazia”. Robb, che lo considera un Lannister, lo manda dalla regina Cersei con le sue condizioni, e Cleos giura sul suo onore di cavaliere di tornare con la risposta.',
        en: 'Ser Cleos Frey, the son of Lord [[tywin-lannister|Tywin]]’s sister, was taken with [[jaime-lannister|Jaime]] in the Whispering Wood. In the hall of Riverrun he scrambles to his feet when [[grey-wind|Grey Wind]] sniffs at him, and the [[greatjon-umber|Greatjon]] corrects him for calling [[robb-stark|Robb]] “my lord” instead of “Your Grace”. Robb, who counts him a Lannister, sends him to Queen Cersei with his terms, and Cleos swears on his knighthood to come back with her answer.',
      },
    ),
    inBooks(
      [12, 99],
      { it: 'La risposta della corte', en: 'The court’s answer' },
      {
        it: 'Ad Approdo del Re il gran maestro [[pycelle|Pycelle]] dice a Cleos che le condizioni di [[robb-stark|Robb]] non si possono accettare, e [[tyrion-lannister|Tyrion]] gli dà quelle della corte: Robb deve giurare fedeltà, liberare Jaime e mandare ostaggi, e riavrà le ossa del padre come segno di buona fede. Cleos chiede delle sorelle di Robb e si sente rispondere che torneranno a casa quando Jaime sarà libero. Riparte quel pomeriggio con una scorta di cento guardie dei Lannister, tra cui Tyrion ha nascosto quattro uomini suoi.',
        en: 'In King’s Landing, Grand Maester [[pycelle|Pycelle]] tells Cleos that [[robb-stark|Robb]]’s terms cannot be accepted, and [[tyrion-lannister|Tyrion]] gives him the court’s own: Robb must swear fealty, free Jaime and send hostages, and he will have his father’s bones as a sign of good faith. Cleos asks about Robb’s sisters and is told they will come home when Jaime is released. He leaves that afternoon with an escort of a hundred Lannister guardsmen, among whom Tyrion has hidden four men of his own.',
      },
    ),
    inBooks(
      [17, 119],
      { it: 'Vino in cella', en: 'Wine in the cell' },
      {
        it: 'Quattro uomini della scorta di Cleos hanno cercato di liberare [[jaime-lannister|Jaime]] a Delta delle Acque e sono stati impiccati, e Cleos è di nuovo prigioniero. [[catelyn-stark|Catelyn]] gli manda del vino e lo interroga quando è ubriaco, ma Cleos sa poco di utile. A corte ha visto solo [[sansa-stark|Sansa]], ed era sciupata, così Catelyn si chiede se [[arya-stark|Arya]] sia nascosta o morta.',
        en: 'Four men from Cleos’s escort tried to free [[jaime-lannister|Jaime]] at Riverrun and were hanged, and Cleos is a prisoner again. [[catelyn-stark|Catelyn]] sends him wine and questions him once he is drunk, but he knows little of use. At court he saw only [[sansa-stark|Sansa]], and she looked drawn, which leaves Catelyn wondering whether [[arya-stark|Arya]] is being hidden or is dead.',
      },
    ),
    inBooks(
      [22, 165],
      { it: 'La strada per Approdo del Re', en: 'The road to King’s Landing' },
      {
        it: 'Liberato insieme a [[jaime-lannister|Jaime]], Cleos viaggia con il cugino e con [[brienne-of-tarth|Brienne]] verso Approdo del Re come inviato. Sul fiume rasa la testa a Jaime, perché lo Sterminatore di re sia meno riconoscibile, e quando trovano delle donne impiccate accanto a una locanda bruciata, suggerisce chi possa averlo ordinato. Lasciano il fiume alla Locanda dell’Uomo in Ginocchio e passano per Maidenpool deserta. Sulla strada più avanti, degli arcieri li sorprendono. Cleos viene colpito dalle frecce; il cavallo lo disarciona, il piede gli resta impigliato nella staffa e viene trascinato, sbattendo la testa a terra. Quando Jaime e Brienne tornano, è morto.',
        en: 'Released with [[jaime-lannister|Jaime]], Cleos rides with his cousin and [[brienne-of-tarth|Brienne]] toward King’s Landing as an envoy. On the river he shaves Jaime’s head, so the Kingslayer will be harder to recognize, and when they find women hanged by a burned inn, he suggests who might have ordered it. They leave the river at the Inn of the Kneeling Man and pass deserted Maidenpool. On the road beyond, archers ambush them. Cleos is struck by arrows; his horse throws him, his foot catches in the stirrup, and he is dragged, his head bouncing against the ground. When Jaime and Brienne come back, he is dead.',
      },
    ),
  ],
  'talisa-maegyr': [
    onScreen(
      [16, 100],
      { it: 'La guaritrice di Volantis', en: 'The healer from Volantis' },
      {
        it: 'Talisa è una guaritrice di Volantis che cura allo stesso modo i feriti dei Lannister e degli Stark. Dopo una battaglia a ovest ha amputato la gamba di un soldato mentre [[robb-stark|Robb Stark]] lo teneva fermo, e ha detto a Robb che gli uomini che ha sconfitto erano ragazzi arruolati a forza. Da allora segue il suo esercito. Robb indovina che è di nobile famiglia e la presenta a sua madre, [[catelyn-stark|Catelyn]]; quando le chiedono della sua famiglia, Talisa dice che si chiama Maegyr. Catelyn ricorda a Robb che è promesso a una Frey.',
        en: 'Talisa is a healer from Volantis who tends Lannister and Stark wounded alike. After a battle in the west she cut off a wounded soldier’s leg while [[robb-stark|Robb Stark]] held him down, and told Robb that the men he beat were conscripted boys. She has followed his army since. Robb guesses that she is highborn, and introduces her to his mother, [[catelyn-stark|Catelyn]]; asked about her family, Talisa says its name is Maegyr. Catelyn reminds Robb that he is promised to a Frey.',
      },
    ),
    onScreen(
      [18, 129],
      { it: 'Il suo passato', en: 'Her past' },
      {
        it: 'Talisa chiede a [[robb-stark|Robb]] dei medicinali, e lui la porta con sé a Crag a procurarseli. Sulla via del ritorno parlano del padre di Robb e del suo fidanzamento, finché arriva la notizia che [[catelyn-stark|Catelyn]] ha liberato [[jaime-lannister|Jaime]]. Quella notte Talisa consola Robb e gli racconta di come uno schiavo salvò suo fratello dall’annegamento, e di come lei lasciò Volantis, una città di schiavi, per aiutare gli altri. Si confessano i loro sentimenti e vanno a letto insieme.',
        en: 'Talisa asks [[robb-stark|Robb]] for medical supplies, and he takes her with him to the Crag to get them. On the way back they talk about his father and his engagement, until word comes that [[catelyn-stark|Catelyn]] has freed [[jaime-lannister|Jaime]]. That night Talisa comforts Robb and tells him how a slave saved her brother from drowning, and how she left Volantis, a city of slaves, to help others. They admit their feelings and sleep together.',
      },
    ),
    onScreen(
      [20, 141],
      { it: 'Sposa in segreto', en: 'Married in secret' },
      {
        it: '[[robb-stark|Robb]] dice a sua madre, [[catelyn-stark|Catelyn]], che ama Talisa e che non sposerà una Frey, nonostante gli avvertimenti di lei sul giuramento che ha fatto. Quella notte, davanti a un septon, Talisa e Robb si sposano in segreto e si promettono la vita l’uno all’altra.',
        en: '[[robb-stark|Robb]] tells his mother, [[catelyn-stark|Catelyn]], that he loves Talisa and will not marry a Frey, despite her warnings about the oath he swore. That night, before a septon, Talisa and Robb are married in secret and pledge their lives to each other.',
      },
    ),
    onScreen(
      [21, 175],
      { it: 'Una guaritrice a Harrenhal', en: 'A healer at Harrenhal' },
      {
        it: 'Talisa marcia su Harrenhal con il marito, [[robb-stark|Robb]], e trova il castello abbandonato e i prigionieri del Nord uccisi. L’unico sopravvissuto è un maestro, [[qyburn|Qyburn]], e Talisa lo cura finché non si rimette. Contesta a Robb la durezza con cui tratta la madre, [[catelyn-stark|Catelyn]], che lui tiene prigioniera da quando ha liberato [[jaime-lannister|Jaime]].',
        en: 'Talisa marches on Harrenhal with her husband, [[robb-stark|Robb]], and finds the castle abandoned and its northern prisoners slain. The only survivor is a maester, [[qyburn|Qyburn]], and Talisa nurses him back to health. She questions Robb’s harsh treatment of his mother, [[catelyn-stark|Catelyn]], whom he has kept a prisoner since she freed [[jaime-lannister|Jaime]].',
      },
    ),
    onScreen(
      [23, 164],
      { it: 'La luna piena', en: 'The full moon' },
      {
        it: 'A Delta delle Acque, dopo il funerale di [[hoster-tully|lord Hoster]], Talisa scende nelle celle a medicare le ferite di [[willem-lannister|Willem]] e [[martyn-lannister|Martyn Lannister]], due scudieri di quattordici e quindici anni catturati ai guadi. Martyn le chiede se [[robb-stark|Robb]] si trasformi davvero in lupo e mangi la carne dei suoi nemici. Talisa risponde di sì, ma non quella dei bambini, tranne con la luna piena. Chiede alla guardia se stanotte la luna è piena, poi rassicura il ragazzo terrorizzato: è al sicuro.',
        en: 'At Riverrun, after the funeral of [[hoster-tully|Lord Hoster]], Talisa goes down to the cells to dress the wounds of [[willem-lannister|Willem]] and [[martyn-lannister|Martyn Lannister]], two squires of fourteen and fifteen taken at the fords. Martyn asks her whether [[robb-stark|Robb]] really turns into a wolf and eats the flesh of his enemies. Talisa says yes, but not children, except at the full moon. She asks the guard whether the moon is full tonight, then tells the terrified boy that he is safe.',
      },
    ),
    onScreen(
      [25, 164],
      { it: 'Avevi ragione', en: 'You were right' },
      {
        it: 'Quando [[rickard-karstark|lord Karstark]] uccide i due scudieri, Talisa avverte [[robb-stark|Robb]], insieme a [[catelyn-stark|Catelyn]], che i Karstark se ne andranno se lui giustizia il loro signore. Robb decapita Karstark, e i Karstark tornano a casa con quasi metà degli uomini del re. Più tardi Robb ammette con Talisa che lei aveva ragione. Sulla mappa di guerra lei gli propone di attaccare i Lannister, poi di tornare a nord a scacciare gli uomini di ferro. Robb le spiega perché nessuna delle due strade può funzionare, e decide invece di colpire Castel Granito, per cui ha di nuovo bisogno dei Frey.',
        en: 'When [[rickard-karstark|Lord Karstark]] murders the two squires, Talisa warns [[robb-stark|Robb]], with [[catelyn-stark|Catelyn]], that the Karstarks will leave if he executes their lord. Robb beheads Karstark, and the Karstarks march home with almost half the king’s men. Later Robb admits to Talisa that she was right. Over his war map she suggests attacking the Lannisters, then going back north to drive out the ironborn. Robb explains why neither can work, and decides instead to strike at Casterly Rock, for which he needs the Freys again.',
      },
    ),
    onScreen(
      [27, 189],
      { it: 'Una lettera per Volantis', en: 'A letter to Volantis' },
      {
        it: 'Sulla strada per le Torri Gemelle, sotto la pioggia, [[brynden-tully|Brynden]] si scusa per il suo linguaggio, e Talisa gli risponde che c’è abituata, dopo tanto tempo tra i soldati feriti. Nella tenda, dopo aver fatto l’amore con [[robb-stark|Robb]], scrive una lettera alla madre in valyriano e lo prende in giro per quanto poco conosce la lingua. Gli chiede di andare a Volantis con lei dopo la guerra, per conoscere la madre di lei, e per farle conoscere il nipote. Robb capisce che Talisa è incinta, e i due si abbracciano.',
        en: 'On the rainy road to the Twins, [[brynden-tully|Brynden]] apologises for his language, and Talisa tells him she is used to it from her time among wounded soldiers. In their tent, after making love with [[robb-stark|Robb]], she writes a letter to her mother in Valyrian and teases him about how little of the language he knows. She asks him to come to Volantis with her after the war, to meet her mother, and to bring her grandchild. Robb realises that Talisa is pregnant, and they embrace.',
      },
    ),
    onScreen(
      [29, 195],
      { it: 'Eddard, se è un maschio', en: 'Eddard, if it is a boy' },
      {
        it: 'Alle Torri Gemelle lord [[walder-frey|Walder Frey]] squadra Talisa, dice che Robb ha infranto il suo voto per il corpo di lei, poi che anche lui ne avrebbe infranti cinquanta per una donna così. Al banchetto dopo le nozze di [[edmure-tully|Edmure]], lei trova strana la cerimonia della messa a letto: il loro bambino è una prova sufficiente, dice a [[robb-stark|Robb]], e se è un maschio dovrebbero chiamarlo Eddard. Dopo la cerimonia le porte si chiudono. Uno dei figli di lord Walder pugnala Talisa più volte al ventre, uccidendo lei e il bambino che porta in grembo, e lei muore tra le braccia di Robb.',
        en: 'At the Twins, Lord [[walder-frey|Walder Frey]] looks Talisa over and says that Robb broke his vow for her body, then that he too would have broken fifty vows for a woman like her. At the feast after [[edmure-tully|Edmure]]’s wedding, she finds the bedding a strange custom: their child is proof enough, she tells [[robb-stark|Robb]], and if it is a boy they should call him Eddard. After the bedding the doors close. One of Lord Walder’s sons stabs Talisa again and again in the belly, killing her and her unborn child, and she dies in Robb’s arms.',
      },
    ),
  ],
  'amory-lorch': [
    onScreen(
      [16, 88],
      { it: 'La lettera', en: 'The letter' },
      {
        it: "Ser Amory Lorch, cavaliere al servizio dei Lannister, ha guidato gli uomini che hanno attaccato le reclute di [[yoren|Yoren]] e ha ucciso lui stesso Yoren. A Harrenhal [[tywin-lannister|Tywin]] lo rimprovera per aver mandato una lettera al nemico, perché Amory non sa leggere bene. Quando Amory sorprende la coppiera di Tywin, [[arya-stark|Arya]], con una lettera presa dal tavolo del suo signore, va a riferirglielo. Cade morto sulla soglia delle stanze di Tywin, colpito al collo da un dardo avvelenato di [[jaqen-hghar|Jaqen H'ghar]].",
        en: "Ser Amory Lorch, a knight in the Lannisters’ service, led the men who attacked [[yoren|Yoren]]’s recruits and killed Yoren himself. At Harrenhal [[tywin-lannister|Tywin]] berates him for sending a letter to the enemy because Amory cannot read properly. When Amory catches Tywin’s cupbearer, [[arya-stark|Arya]], carrying a letter from her lord’s table, he goes to tell him. He falls dead on the threshold of Tywin’s chambers, struck in the neck by a poisoned dart from [[jaqen-hghar|Jaqen H'ghar]].",
      },
    ),
    inBooks(
      [16, 88],
      { it: 'In nome del re', en: 'In the king’s name' },
      {
        it: 'Ser Amory Lorch, un cavaliere tarchiato con una manticora sullo scudo, arriva al fortino dove [[yoren|Yoren]] ha messo al riparo le reclute, mentre i suoi uomini incendiano il villaggio sull’Occhio degli Dei. Si presenta come alfiere di lord [[tywin-lannister|Tywin Lannister]] e ordina di aprire il cancello in nome del vero re, [[joffrey-baratheon|Joffrey]]. Yoren rifiuta tre volte. Amory li dichiara tutti ribelli, ragazzi o no, e ordina ai suoi uomini di dare l’assalto alle mura e uccidere tutti.',
        en: 'Ser Amory Lorch, a stout knight with a manticore on his shield, rides up to the holdfast where [[yoren|Yoren]] has sheltered his recruits, while his men burn the town on the Gods Eye. He names himself bannerman to Lord [[tywin-lannister|Tywin Lannister]] and orders the gate opened in the name of the true king, [[joffrey-baratheon|Joffrey]]. Yoren refuses three times. Amory declares them all rebels, boys or not, and orders his men to storm the walls and kill everyone.',
      },
    ),
    inBooks(
      [18, 112],
      { it: 'Castellano', en: 'Castellan' },
      {
        it: "Amory è arrivato a Harrenhal con meno uomini di prima, molti dei quali feriti, dopo aver inseguito [[beric-dondarrion|Beric Dondarrion]] intorno all’Occhio degli Dei; [[jaqen-hghar|Jaqen H'ghar]], [[rorge|Rorge]] e [[biter|Mordente]] erano in coda alla sua colonna. Quando l’esercito di [[tywin-lannister|Tywin]] parte, Tywin lascia Amory come castellano di Harrenhal, con i suoi uomini e con i Bravi Camerati di [[vargo-hoat|Vargo Hoat]], rimasti a procurare provviste.",
        en: "Amory rode into Harrenhal with fewer men than before, many of them wounded, after chasing [[beric-dondarrion|Beric Dondarrion]] around the Gods Eye; [[jaqen-hghar|Jaqen H'ghar]], [[rorge|Rorge]] and [[biter|Biter]] rode at the end of his column. When [[tywin-lannister|Tywin]]’s host marches out, Tywin leaves Amory as castellan of Harrenhal, with his own men and with [[vargo-hoat|Vargo Hoat]]’s Brave Companions, who stay behind to forage.",
      },
    ),
    inBooks(
      [16, 121],
      { it: 'La fossa dell’orso', en: 'The bear pit' },
      {
        it: "I Bravi Camerati tornano con cento prigionieri del Nord e il loro comandante, Robett Glover, e Amory li fa rinchiudere in una cella sotto la Torre della Vedova. Quella notte [[jaqen-hghar|Jaqen H'ghar]] e [[rorge|Rorge]], due dei suoi uomini, aiutano a liberarli, e i mercenari di [[vargo-hoat|Vargo Hoat]] si rivoltano contro gli uomini dell’ovest. Quando [[roose-bolton|Roose Bolton]] prende Harrenhal, [[arya-stark|Arya]] guarda gli uomini di Vargo portare Amory nudo per il castello e gettarlo in pasto a un orso in gabbia.",
        en: "The Brave Companions return with a hundred northern prisoners and their commander, Robett Glover, and Amory has them locked in a cell beneath the Widow’s Tower. That night [[jaqen-hghar|Jaqen H'ghar]] and [[rorge|Rorge]], two of his own men, help free them, and [[vargo-hoat|Vargo Hoat]]’s sellswords turn on the westermen. When [[roose-bolton|Roose Bolton]] takes Harrenhal, [[arya-stark|Arya]] watches Vargo’s men parade Amory naked through the castle and feed him to a caged bear.",
      },
    ),
  ],
  'polliver': [
    onScreen(
      [14, 100],
      { it: 'Ago', en: 'Needle' },
      {
        it: 'Polliver è un uomo d’arme dei Lannister che ha preso Ago, la spada di [[arya-stark|Arya]], quando la sua banda ha attaccato le reclute con cui lei viaggiava, e con quella spada ha ucciso un ragazzo ferito che chiedeva di essere portato. A Harrenhal sorveglia i prigionieri di [[gregor-clegane|ser Gregor Clegane]], picchia una vecchia che chiede del pane e fa la guardia a [[gendry|Gendry]] durante la tortura. Quando arriva [[tywin-lannister|Tywin Lannister]], Polliver vede Arya guardare Ago alla sua cintura e ordina al “ragazzo” di inginocchiarsi; Tywin capisce che è una ragazza e dà dell’idiota a Polliver.',
        en: 'Polliver is a Lannister man-at-arms who took [[arya-stark|Arya]]’s sword, Needle, when his band attacked the recruits she was travelling with, and stabbed a wounded boy with it when the boy asked to be carried. At Harrenhal he guards Ser [[gregor-clegane|Gregor Clegane]]’s prisoners, beats an old woman who asks for bread, and stands over [[gendry|Gendry]] while he is tortured. When [[tywin-lannister|Tywin Lannister]] arrives, Polliver sees Arya looking at Needle on his belt and orders “the boy” to kneel; Tywin sees she is a girl and calls Polliver an idiot.',
      },
    ),
    inBooks(
      [14, 100],
      { it: 'La spada al fianco', en: 'The sword at his hip' },
      {
        it: 'Polliver, un uomo d’arme di [[gregor-clegane|ser Gregor Clegane]] con la barba nera e la testa calva, ha preso Ago ad [[arya-stark|Arya]] quando è stata catturata, e ora lo porta al fianco. È tra gli uomini che portano i prigionieri dall’Occhio degli Dei a Harrenhal, con [[chiswyck|Chiswyck]] e Messer Sottile. Arya lo odia perché le ha preso la spada, e il suo è uno dei nomi che sussurra ogni notte.',
        en: 'Polliver, a black-bearded, balding man-at-arms of Ser [[gregor-clegane|Gregor Clegane]], took Needle from [[arya-stark|Arya]] when she was caught, and now wears it at his hip. He is one of the men marching the prisoners from the Gods Eye to Harrenhal, with [[chiswyck|Chiswyck]] and the Tickler. Arya hates him for taking her sword, and his is one of the names she whispers every night.',
      },
    ),
    // Stage 4 (#1774): the show and the books part on who kills him, Arya in
    // "Two Swords" (episode 31), the Hound in Arya XIII (site chapter 218),
    // so each medium has its own story at the pair.
    onScreen(
      [31, 218],
      { it: 'Ucciso come Lommy', en: 'Killed like Lommy' },
      {
        it: 'Polliver e altri quattro soldati dei Lannister bevono in una taverna delle Terre dei Fiumi. Polliver porta ancora Ago, la spada che aveva tolto ad [[arya-stark|Arya]]. Quando entra il [[sandor-clegane|Mastino]] con Arya, Polliver riconosce il Mastino, ma scambia la ragazzina per la donna del Mastino. Polliver invita il Mastino a unirsi ai soldati, che portano i colori del re e si prendono ciò che vogliono. Il Mastino maledice il re, e scoppia uno scontro. Il Mastino uccide quasi tutti i soldati. Arya ferisce Polliver alla gamba da dietro e si riprende Ago. Ripete le parole che Polliver aveva detto a [[lommy|Lommy]], poi quelle che Polliver le aveva detto prendendole la spada, e solo allora Polliver la riconosce. Arya pianta Ago nella gola di Polliver, come Polliver aveva fatto con Lommy.',
        en: 'Polliver and four other Lannister soldiers are drinking at a tavern in the Riverlands. Polliver still carries Needle, the sword he took from [[arya-stark|Arya]]. When [[sandor-clegane|the Hound]] comes in with Arya, Polliver knows the Hound but takes the girl for the Hound’s woman. Polliver invites the Hound to join the soldiers, who wear the king’s colours and take what they like. The Hound curses the king, and a fight breaks out. The Hound kills most of the soldiers. Arya cuts Polliver behind the leg and takes back Needle. She repeats the words Polliver said to [[lommy|Lommy]], then those Polliver said to her when he took her sword, and only then does Polliver know her. She drives Needle into Polliver’s throat, the way Polliver killed Lommy.',
      },
    ),
    inBooks(
      [31, 218],
      { it: 'Alla Locanda all’Incrocio', en: 'At the crossroads inn' },
      {
        it: 'Polliver cavalca con [[tickler|Messer Sottile]] e uno scudiero brufoloso al servizio di [[gregor-clegane|Gregor Clegane]], che ha preso Harrenhal. Alla Locanda all’Incrocio trovano il fratello di Gregor, [[sandor-clegane|Sandor]], arrivato con [[arya-stark|Arya]]. Lo scudiero provoca Sandor per la sua fuga da Approdo del Re. Messer Sottile racconta a Sandor le notizie del regno, e dice che Gregor preferirebbe riavere Sandor a Harrenhal. Quando Sandor rifiuta, Messer Sottile lancia un coltello a Sandor, e comincia lo scontro. Sandor ha bevuto troppo in fretta, ma abbatte Polliver. Arya uccide Messer Sottile e lo scudiero, e si riprende Ago, la spada che Polliver portava da quando gliel’aveva tolta.',
        en: 'Polliver rides with the [[tickler|Tickler]] and a pimply squire in the service of [[gregor-clegane|Gregor Clegane]], who has taken Harrenhal. At the inn at the crossroads they find Gregor’s brother, [[sandor-clegane|Sandor]], come in with [[arya-stark|Arya]]. The squire baits Sandor about running from King’s Landing. The Tickler tells Sandor the news of the realm, and says Gregor would rather have Sandor back at Harrenhal. When Sandor refuses, the Tickler throws a knife at Sandor, and the fight begins. Sandor has drunk too fast, but he cuts Polliver down. Arya kills the Tickler and the squire, and takes back Needle, the sword Polliver had carried since he took it from her.',
      },
    ),
  ],
  'tickler': [
    inBooks(
      [15, 100],
      { it: 'L’uomo qualunque', en: 'The ordinary man' },
      {
        it: 'Messer Sottile è un uomo dall’aspetto qualunque tra i soldati di [[gregor-clegane|ser Gregor Clegane]]. In un villaggio sull’Occhio degli Dei interroga il prigioniero che Gregor sceglie ogni mattina, a volte aiutato da [[chiswyck|Chiswyck]], chiedendo del cibo e dei beni nascosti e di [[beric-dondarrion|Beric Dondarrion]], finché il prigioniero non muore. Durante la marcia verso Harrenhal è più silenzioso degli altri, e [[arya-stark|Arya]] lo trova quasi troppo spaventoso per odiarlo, anche se sussurra il suo nome con gli altri. Con lui c’è [[polliver|Polliver]].',
        en: 'The Tickler is an ordinary-looking man among Ser [[gregor-clegane|Gregor Clegane]]’s soldiers. In a village on the Gods Eye he questions the prisoner Gregor picks each morning, sometimes helped by [[chiswyck|Chiswyck]], asking about hidden food and valuables and about [[beric-dondarrion|Beric Dondarrion]], until the prisoner dies. On the march to Harrenhal he is quieter than most, and [[arya-stark|Arya]] finds him almost too frightening to hate, though she whispers his name with the rest. [[polliver|Polliver]] rides with him.',
      },
    ),
    onScreen(
      [15, 104],
      { it: 'Domande a Harrenhal', en: 'Questions at Harrenhal' },
      {
        it: "Messer Sottile è il torturatore degli uomini di [[gregor-clegane|ser Gregor Clegane]] a Harrenhal. Ogni giorno interroga un prigioniero scelto da Gregor, con un topo in un secchio arroventato legato al petto, chiedendo dell’oro nascosto e della Fratellanza, e va avanti finché il prigioniero non muore. [[gendry|Gendry]] si salva quando [[tywin-lannister|Tywin]] fa smettere la tortura. [[arya-stark|Arya]] dà il nome di Messer Sottile a [[jaqen-hghar|Jaqen H'ghar]] come prima delle tre morti, e Messer Sottile viene trovato nel cortile con il collo spezzato.",
        en: "The Tickler is the torturer among Ser [[gregor-clegane|Gregor Clegane]]’s men at Harrenhal. Each day he questions a prisoner Gregor picks, with a rat in a heated bucket strapped to the chest, asking about hidden gold and the Brotherhood, and goes on until the prisoner dies. [[gendry|Gendry]] is spared when [[tywin-lannister|Tywin]] stops the torture. [[arya-stark|Arya]] gives the Tickler’s name to [[jaqen-hghar|Jaqen H'ghar]] as the first of three deaths, and the Tickler is found in the courtyard with his neck broken.",
      },
    ),
    // Stage 4 (#1774), the books': Arya XIII (site chapter 218), at episode
    // 31, which adapts the fight at the inn. The show's Tickler died in
    // stage 2, so the story is the books' alone.
    inBooks(
      [31, 218],
      { it: 'Le notizie del regno', en: 'News of the realm' },
      {
        it: 'Messer Sottile cavalca con [[polliver|Polliver]] e uno scudiero brufoloso al servizio di [[gregor-clegane|Gregor Clegane]]. Alla Locanda all’Incrocio trovano il fratello di Gregor, [[sandor-clegane|Sandor]], con [[arya-stark|Arya]]. Messer Sottile racconta a Sandor le notizie: [[tyrion-lannister|Tyrion]] si è sposato, re [[joffrey-baratheon|Joffrey]] è morto e Tyrion è stato arrestato; Gregor ha preso Harrenhal, e Delta delle Acque è assediata. Gregor, dice Messer Sottile, preferirebbe che Sandor tornasse con loro a Harrenhal. Quando Sandor rifiuta, Messer Sottile lancia un coltello a Sandor, e tutti sguainano le spade. Mentre Messer Sottile combatte, Arya arriva alle spalle di Messer Sottile e lo pugnala più e più volte, ripetendo le domande che Messer Sottile faceva ai suoi prigionieri, finché Sandor non la ferma.',
        en: 'The Tickler rides with [[polliver|Polliver]] and a pimply squire in the service of [[gregor-clegane|Gregor Clegane]]. At the inn at the crossroads they find Gregor’s brother, [[sandor-clegane|Sandor]], with [[arya-stark|Arya]]. The Tickler tells Sandor the news: [[tyrion-lannister|Tyrion]] has married, King [[joffrey-baratheon|Joffrey]] is dead and Tyrion has been arrested; Gregor has taken Harrenhal, and Riverrun is under siege. Gregor, the Tickler says, would rather Sandor came back with them to Harrenhal. When Sandor refuses, the Tickler throws a knife at Sandor, and they all draw swords. While the Tickler is fighting, Arya comes up behind the Tickler and stabs him over and over, asking the questions the Tickler used to ask his prisoners, until Sandor stops her.',
      },
    ),
  ],
  'chiswyck': [
    inBooks(
      [14, 100],
      { it: 'Il vecchio Chiswyck', en: 'Jolly old Chiswyck' },
      {
        it: 'Chiswyck è un vecchio uomo d’arme di [[gregor-clegane|ser Gregor Clegane]], con le spalle curve. Ha colpito [[arya-stark|Arya]] alla testa quando è stata catturata, e aiuta Messer Sottile a interrogare i prigionieri durante la marcia verso Harrenhal. Arya lo odia perché si crede spiritoso. Alla porta di Harrenhal [[hot-pie|Frittella]] non vuole entrare per paura dei fantasmi, e Chiswyck gli dice di unirsi a loro o di diventarne uno.',
        en: 'Chiswyck is an old, stoop-shouldered man-at-arms of Ser [[gregor-clegane|Gregor Clegane]]. He smashed [[arya-stark|Arya]] on the head when she was caught, and helps the Tickler question the prisoners on the march to Harrenhal. Arya hates him for thinking he is funny. At the gate of Harrenhal [[hot-pie|Hot Pie]] does not want to go in for fear of ghosts, and Chiswyck tells him to join them or become one.',
      },
    ),
    inBooks(
      [15, 104],
      { it: 'La ragazza della birreria', en: 'The brewer’s girl' },
      {
        it: "A Harrenhal Chiswyck racconta agli uomini della Montagna di come, tornando dal torneo del Primo Cavaliere, [[gregor-clegane|ser Gregor Clegane]] stuprò la figlia di un birraio davanti al padre e gli pagò per lei una moneta d’argento, e di come Chiswyck fu tra quelli che lo seguirono. [[arya-stark|Arya]] ascolta di nascosto. Due giorni dopo sussurra il suo nome a [[jaqen-hghar|Jaqen H'ghar]], e la terza notte Chiswyck cade dal camminamento delle mura e muore.",
        en: "At Harrenhal Chiswyck tells the Mountain’s men how, on the way back from the Hand’s tourney, Ser [[gregor-clegane|Gregor Clegane]] raped a brewer’s daughter in front of her father and paid him a silver for her, and how Chiswyck took his turn after him. [[arya-stark|Arya]] overhears. Two days later she whispers his name to [[jaqen-hghar|Jaqen H'ghar]], and on the third night Chiswyck falls from the wallwalk to his death.",
      },
    ),
  ],
  'weese': [
    inBooks(
      [14, 104],
      { it: 'Il sottointendente', en: 'The understeward' },
      {
        it: 'Weese è il sottointendente della Torre del Lamento, a Harrenhal, un uomo tarchiato con un foruncolo sul naso. Dice ai servi che gli vengono affidati che da loro vuole sentire solo odore di paura. [[arya-stark|Arya]] fa le sue commissioni, porta acqua, cibo e messaggi, e Weese la picchia al minimo pretesto, una volta fino a farla sanguinare perché è tornata senza aver chiesto dei rammendi. Minaccia di dare in pasto alla propria cagna la lingua di Arya. Arya aggiunge il suo nome alla lista.',
        en: 'Weese is the understeward of the Wailing Tower at Harrenhal, a squat man with a carbuncle on his nose. He tells the servants given to him that he wants to smell nothing on them but fear. [[arya-stark|Arya]] runs his errands, carrying water, food and messages, and he beats her at the slightest provocation, once bloody when she comes back without asking about the mending. He threatens to feed her tongue to his dog. She adds his name to her list.',
      },
    ),
    inBooks(
      [16, 112],
      { it: 'La sua cagna', en: 'His own dog' },
      {
        it: "Weese fa correre [[arya-stark|Arya]] con i suoi messaggi, senza mai sigillarli perché non sa che lei sa leggere, e minaccia di darla a [[vargo-hoat|Vargo Hoat]] se scappa. La schiaffeggia perché è lenta, e di nuovo perché fissa il cappone che lui divide con una donna. Arya sussurra il suo nome a [[jaqen-hghar|Jaqen H'ghar]]. Il giorno in cui l’esercito di [[tywin-lannister|Tywin]] parte, Weese viene trovato morto, con la sua cagna sul petto che gli strappa la faccia.",
        en: "Weese keeps [[arya-stark|Arya]] running messages, never sealing them because he does not know she can read, and threatens to give her to [[vargo-hoat|Vargo Hoat]] if she runs. He slaps her for being slow, and again for staring at the capon he shares with a woman. Arya whispers his name to [[jaqen-hghar|Jaqen H'ghar]]. The day [[tywin-lannister|Tywin]]’s host marches out, Weese is found dead with his own dog on his chest, tearing at his face.",
      },
    ),
  ],
  'vargo-hoat': [
    inBooks(
      [15, 104],
      { it: 'I Bravi Camerati', en: 'The Brave Companions' },
      {
        it: 'Vargo Hoat, altissimo e magro come un bastone, guida i Bravi Camerati, mercenari al soldo di lord [[tywin-lannister|Tywin]]. Arrivano a Harrenhal e vengono alloggiati nella Torre della Vedova. La prima notte uno scudiero viene ucciso e due mercenari restano feriti in una rissa, e Tywin li fa impiccare entrambi. [[weese|Weese]] avverte [[arya-stark|Arya]] che è meglio per lei non conoscerli. Dopo poco la compagnia riparte per le sue razzie.',
        en: 'Vargo Hoat, very tall and thin as a stick, leads the Brave Companions, sellswords in Lord [[tywin-lannister|Tywin]]’s pay. They arrive at Harrenhal and are housed in the Widow’s Tower. On their first night a squire is killed and two of the sellswords are wounded in a brawl, and Tywin hangs them both. [[weese|Weese]] warns [[arya-stark|Arya]] that she does not want to know them. Before long the company rides out again to raid.',
      },
    ),
    inBooks(
      [18, 121],
      { it: 'Il voltagabbana', en: 'The turncoat' },
      {
        it: 'Vargo Hoat torna a Harrenhal con cento prigionieri del Nord, tra cui il loro comandante, Robett Glover, e dice che [[roose-bolton|Roose Bolton]] è fuggito. [[amory-lorch|Ser Amory Lorch]], ora castellano, li fa rinchiudere in una cella. Quella notte i Bravi Camerati si rivoltano contro gli uomini dell’ovest, e gli uomini del Nord vengono liberati. Il giorno dopo Vargo consegna il castello a Roose, che aveva comprato i suoi servigi: i prigionieri erano un inganno. Gli uomini di Vargo portano Amory nudo per il castello e lo gettano in pasto a un orso in gabbia.',
        en: 'Vargo Hoat returns to Harrenhal with a hundred northern prisoners, among them their commander, Robett Glover, and says that [[roose-bolton|Roose Bolton]] has fled. Ser [[amory-lorch|Amory Lorch]], now castellan, has them locked in a cell. That night the Brave Companions turn on the westermen, and the northmen are freed. The next day Vargo hands the castle to Roose, who had bought his service; the prisoners were a ruse. Vargo’s men parade Amory naked through the castle and feed him to a caged bear.',
      },
    ),
    inBooks(
      [18, 138],
      { it: 'Harrenhal promessa', en: 'Harrenhal promised' },
      {
        it: '[[roose-bolton|Roose Bolton]] tiene Harrenhal con i Bravi Camerati di Vargo Hoat. Molti dei servi che lavoravano per i Lannister sono stati uccisi e le loro teste messe sulle picche. Roose intende tornare a nord e lasciare Harrenhal a Vargo, e dice alla sua coppiera, [[arya-stark|Arya]], che resterà a servire il Caprone. Per convincere [[gendry|Gendry]] a fuggire con lei, Arya gli mente dicendo che Vargo vuole tagliare un piede a ogni servo.',
        en: '[[roose-bolton|Roose Bolton]] holds Harrenhal with Vargo Hoat’s Brave Companions. Many of the servants who worked for the Lannisters have been killed and their heads put on spikes. Roose means to go back north and give Harrenhal to Vargo, and tells his cupbearer, [[arya-stark|Arya]], that she will stay to serve the goat. To get [[gendry|Gendry]] to flee with her, Arya lies to him that Vargo means to cut a foot off every servant.',
      },
    ),
    inBooks(
      [22, 165],
      { it: 'Lord di Harrenhal', en: 'Lord of Harrenhal' },
      {
        it: 'I Bravi Camerati di Vargo Hoat, guidati da Urswyck, catturano [[jaime-lannister|Jaime Lannister]] e [[brienne-of-tarth|Brienne]] sulla strada oltre Maidenpool. Urswyck dice a Jaime che Vargo è stato nominato lord di Harrenhal, e Timeon gli dice che la compagnia è passata dai Lannister agli Stark. I prigionieri vengono portati da Vargo mentre i suoi uomini saccheggiano un piccolo tempio. Jaime cerca di convincere Vargo a liberarli in cambio di un ricco riscatto dal proprio padre, lord Tywin. Vargo risponde che a lord Tywin manderà un messaggio.',
        en: 'Vargo Hoat’s Brave Companions, led by Urswyck, take [[jaime-lannister|Jaime Lannister]] and [[brienne-of-tarth|Brienne]] on the road beyond Maidenpool. Urswyck tells Jaime that Vargo has been named Lord of Harrenhal, and Timeon tells him that the company has gone over from the Lannisters to the Starks. The captives are brought before Vargo while his men sack a small sept. Jaime tries to persuade Vargo to release them for a high ransom from his own father, Lord Tywin. Vargo answers that he will give Lord Tywin a message.',
      },
    ),
    inBooks(
      [26, 181],
      { it: 'Due premi', en: 'Two prizes' },
      {
        it: 'Vargo fa tagliare da Zollo la mano della spada di [[jaime-lannister|Jaime]], da mandare a lord Tywin come macabro pegno, e durante la marcia verso Harrenhal ferma i suoi uomini che vogliono stuprare [[brienne-of-tarth|Brienne]] quando Jaime grida di zaffiri. A Harrenhal presenta Jaime a [[roose-bolton|Roose Bolton]], che spiega il piano di Vargo: consegnare Jaime a [[rickard-karstark|lord Karstark]] in cambio della mano della figlia di Karstark, al sicuro da Tywin a Karhold. Vargo non sa che [[robb-stark|Robb]] ha decapitato lord Karstark, né che il premio, Harrenhal, è avvelenato. Roose rimanda Jaime da lord Tywin ma lascia Brienne a Vargo, per non privarlo di entrambi i premi.',
        en: 'Vargo has Zollo cut off [[jaime-lannister|Jaime]]’s sword hand, to send to Lord Tywin as a grisly token, and on the march to Harrenhal he stops his men from raping [[brienne-of-tarth|Brienne]] when Jaime shouts of sapphires. At Harrenhal he presents Jaime to [[roose-bolton|Roose Bolton]], who explains Vargo’s plan: to hand Jaime over to [[rickard-karstark|Lord Karstark]] for the hand of Karstark’s daughter, safe from Tywin at Karhold. Vargo does not know that [[robb-stark|Robb]] has beheaded Lord Karstark, or that his prize, Harrenhal, is poisoned. Roose sends Jaime to Lord Tywin but leaves Brienne with Vargo, so as not to deprive him of both his prizes.',
      },
    ),
    inBooks(
      [27, 188],
      { it: 'L’orecchio di Vargo', en: 'Vargo’s ear' },
      {
        it: 'Partito [[roose-bolton|Roose Bolton]] per le Torri Gemelle, Vargo tiene Harrenhal. Lord Selwyn Tarth gli ha promesso trecento dragoni d’oro per [[brienne-of-tarth|Brienne]], ma Vargo vuole di più, ancora convinto che a Tarth ci siano zaffiri. Brienne gli stacca un orecchio con un morso, e lui la getta nella fossa dell’orso con una spada da torneo. Quando [[jaime-lannister|Jaime]] torna con i duecento uomini di [[steelshanks-walton|Walton Gambe d’Acciaio]], Vargo, con il viso bendato, rifiuta di tirarla fuori. Jaime salta dentro, e i balestrieri di Walton uccidono l’orso; in inferiorità di due a uno, i Bravi Camerati non possono fermarli. Vargo chiede a Jaime di dire a lord Tywin che è stato misericordioso, e Jaime promette che Vargo avrà il suo riscatto.',
        en: 'With [[roose-bolton|Roose Bolton]] gone for the Twins, Vargo holds Harrenhal. Lord Selwyn Tarth has promised him three hundred gold dragons for [[brienne-of-tarth|Brienne]], but Vargo wants more, still sure there are sapphires on Tarth. Brienne bites off his ear, and he throws her into the bear pit with a tourney sword. When [[jaime-lannister|Jaime]] returns with [[steelshanks-walton|Steelshanks Walton]]’s two hundred men, Vargo, his face bandaged, will not pull her up. Jaime jumps in, and Walton’s crossbowmen kill the bear; outnumbered two to one, the Brave Companions cannot stop them. Vargo asks Jaime to tell Lord Tywin that he was merciful, and Jaime promises that Vargo will get his ransom.',
      },
    ),
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [38, 253],
      { it: 'Jaime a Harrenhal', en: 'Jaime at Harrenhal' },
      {
        it: 'Quando [[jaime-lannister|Jaime Lannister]] torna a Harrenhal diretto a Delta delle Acque, si fa mostrare la testa di Vargo Hoat. La carne è quasi tutta sparita, ma Jaime la riconosce dal pizzetto. Due uomini di [[gregor-clegane|Gregor Clegane]] raccontano a Jaime che Gregor trovò Vargo da solo in una sala del castello, mezzo impazzito per il dolore e la febbre della ferita infetta. Gregor gli tagliò mani e piedi, poi braccia e gambe, facendo bendare le ferite per tenerlo in vita, e diede i pezzi da mangiare ai prigionieri e allo stesso Vargo.',
        en: 'When [[jaime-lannister|Jaime Lannister]] comes back to Harrenhal on his way to Riverrun, he has Vargo Hoat’s head shown to him. Most of the flesh is gone, but Jaime knows it by the goatee. Two of [[gregor-clegane|Gregor Clegane]]’s men tell Jaime that Gregor found Vargo alone in a hall of the castle, half mad with pain and fever from his festering wound. Gregor cut off Vargo’s hands and feet, then his arms and legs, having the wounds bound to keep him alive, and fed the pieces to the prisoners and to Vargo himself.',
      },
    ),
  ],
  // King’s Landing and the Blackwater (#1484).
  'daisy': [
    onScreen(
      [11, 77],
      { it: 'La nuova arrivata', en: 'The new girl' },
      {
        it: 'Daisy è appena arrivata nel bordello di [[petyr-baelish|Ditocorto]], e [[ros|Ros]] le mostra il posto, spiegandole che lì servono clienti di un livello più alto di quelli che conosceva a Sala del Fienile. Daisy resta colpita dal posto. Poi irrompono le cappe dorate di [[janos-slynt|Janos Slynt]], e Daisy è presente quando Janos uccide la bambina di [[mhaegen|Mhaegen]], una dei bastardi di Robert, davanti alla madre.',
        en: 'Daisy is new to [[petyr-baelish|Littlefinger]]’s brothel, and [[ros|Ros]] shows her round, telling her they cater to a better class of client than she knew at Haystack Hall. Daisy is impressed by the place. Then the gold cloaks of [[janos-slynt|Janos Slynt]] burst in, and Daisy is there when Janos kills the baby of [[mhaegen|Mhaegen]], one of Robert’s bastards, in front of her mother.',
      },
    ),
    onScreen(
      [13, 99],
      { it: 'Nel letto di Pycelle', en: 'In Pycelle’s bed' },
      {
        it: 'Daisy è a letto con [[pycelle|Pycelle]] quando [[tyrion-lannister|Tyrion]], [[bronn|Bronn]] e [[timett|Timmet]] irrompono per arrestare il gran maestro, che fa la spia per la regina. Tyrion le dà una moneta per il disturbo, e poi un’altra dopo aver visto quanto si dimena quel vecchio che sembrava tanto fragile.',
        en: 'Daisy is in bed with [[pycelle|Pycelle]] when [[tyrion-lannister|Tyrion]], [[bronn|Bronn]] and [[timett|Timett]] burst in to arrest the Grand Maester for spying for the queen. Tyrion gives her a coin for her trouble, and then another after seeing how hard the supposedly frail old man struggles.',
      },
    ),
    onScreen(
      [14, 103],
      { it: 'Mandata dal re', en: 'Sent to the king' },
      {
        it: '[[tyrion-lannister|Tyrion]] ingaggia Daisy e [[ros|Ros]] come dono tardivo per il giorno del nome di [[joffrey-baratheon|Joffrey]]. Il re non le tocca. Costringe Ros a colpire Daisy, prima con la sua cintura e poi con uno scettro a testa di cervo, tanto forte da farla urlare, puntando una balestra contro Ros, e le ordina di portare Daisy da Tyrion per mostrargli che cosa ha fatto.',
        en: '[[tyrion-lannister|Tyrion]] hires Daisy and [[ros|Ros]] as a late name-day gift for [[joffrey-baratheon|Joffrey]]. The king does not touch them. He makes Ros hit Daisy, first with his belt and then with a stag’s-head sceptre, hard enough to make her scream, a crossbow aimed at Ros, and orders Ros to take her to Tyrion to show him what he has done.',
      },
    ),
  ],
  'jacelyn-bywater': [
    inBooks(
      [12, 82],
      { it: 'Il nuovo comandante', en: 'The new commander' },
      {
        it: '[[tyrion-lannister|Tyrion]] nomina ser Jacelyn Bywater comandante della Guardia cittadina: un cavaliere stimato che [[janos-slynt|Janos Slynt]] definisce rigido e troppo fiero del suo onore. Jacelyn incontra Janos sulla porta mentre le cappe dorate lo portano via verso la Barriera, e Tyrion gli consegna la lista dei candidati di Janos, perché partano con lui. [[varys|Varys]] ha garantito per Jacelyn come per un uomo che la Guardia cittadina seguirà.',
        en: '[[tyrion-lannister|Tyrion]] names Ser Jacelyn Bywater commander of the City Watch: a distinguished knight whom [[janos-slynt|Janos Slynt]] calls rigid and too proud of his honour. Jacelyn meets Janos at the door as the gold cloaks lead him away to the Wall, and Tyrion hands him the list of Janos’s candidates, to go with him. [[varys|Varys]] has spoken for Jacelyn as a man the City Watch will follow.',
      },
    ),
    inBooks(
      [15, 94],
      { it: 'Condizioni di pace alla porta', en: 'Peace terms at the gate' },
      {
        it: 'Jacelyn manda a chiamare [[tyrion-lannister|Tyrion]] quando [[cleos-frey|ser Cleos Frey]] arriva alla Porta degli Dèi con le condizioni di pace di Robb Stark. Tyrion gli dice di offrire a Cleos ogni ospitalità ma di tenerlo fuori dalla città, perché non veda come stanno le cose. Jacelyn dovrà anche addestrare delle squadre a maneggiare l’altofuoco che gli alchimisti consegneranno, usando vernice e olio in fiamme, anche se quella roba non gli piace affatto.',
        en: 'Jacelyn sends for [[tyrion-lannister|Tyrion]] when [[cleos-frey|Ser Cleos Frey]] arrives at the Gate of the Gods with peace terms from Robb Stark. Tyrion tells him to give Cleos every hospitality but keep him outside the city, so that he does not see how things stand there. Jacelyn is also to train crews to handle the wildfire the alchemists will deliver, using paint and burning oil, though he has no love for the stuff.',
      },
    ),
    inBooks(
      [14, 103],
      { it: 'Contro la regina', en: 'Defying the queen' },
      {
        it: 'Jacelyn disobbedisce a un ordine dato in nome del re, che [[tyrion-lannister|Tyrion]] ritiene l’ordine della regina di liberare [[pycelle|Pycelle]]. [[lancel-lannister|Ser Lancel]] porta la richiesta di Cersei che Jacelyn sia rimosso e accusato di tradimento. Tyrion lo tiene al suo posto, e fa dire alla regina da Lancel, ormai sua spia, che Lancel crede di poter staccare Jacelyn da Tyrion.',
        en: 'Jacelyn defies a command given in the king’s name, which [[tyrion-lannister|Tyrion]] takes to be the queen’s order to free [[pycelle|Pycelle]]. [[lancel-lannister|Ser Lancel]] brings Cersei’s demand that Jacelyn be removed and charged with treason. Tyrion keeps him, and has Lancel, now his spy, tell the queen that Lancel thinks he can win Jacelyn away from Tyrion.',
      },
    ),
    inBooks(
      [18, 123],
      { it: 'Tommen a Rosby', en: 'Tommen at Rosby' },
      {
        it: 'Per ordine di [[tyrion-lannister|Tyrion]] gli uomini di Jacelyn raggiungono il gruppo che porta [[tommen-baratheon|Tommen]] a nascondersi a Rosby. Ser Boros Blount consegna subito il principe e per questo perde il mantello bianco. Jacelyn torna con dei lancieri delle terre di Rosby: Tommen è al sicuro e ha adottato un cerbiatto. Jacelyn ha preparato dei piani per lui nel caso la battaglia sia perduta, ma non li rivela nemmeno a Tyrion, per il caso che venga catturato.',
        en: 'On [[tyrion-lannister|Tyrion]]’s orders Jacelyn’s men overtake the party taking [[tommen-baratheon|Tommen]] to hide at Rosby. Ser Boros Blount gives the prince up at once and loses his white cloak for it. Jacelyn returns with spearmen from the Rosby lands: Tommen is safe and has adopted a fawn. Jacelyn has made plans for him in case the battle is lost, but will not tell even Tyrion, in case he is captured.',
      },
    ),
    inBooks(
      [19, 133],
      { it: 'Lord Jacelyn', en: 'Lord Jacelyn' },
      {
        it: 'Durante la battaglia Jacelyn, ora lord Jacelyn come [[tyrion-lannister|Tyrion]] aveva promesso, ha avvertito che i difensori potrebbero cedere quando l’esercito di [[stannis-baratheon|Stannis]] attaccherà di nuovo. Mentre l’altofuoco brucia sulle Acque Nere e i soldati nemici sbarcano a fatica tra i moli carbonizzati, Tyrion gli manda l’ordine di guidare un’altra sortita contro di loro.',
        en: 'During the battle Jacelyn, now Lord Jacelyn as [[tyrion-lannister|Tyrion]] promised, has warned that the defenders may break once [[stannis-baratheon|Stannis]]’s host attacks again. While the wildfire burns on the Blackwater and enemy soldiers stumble ashore among the charred wharves, Tyrion sends him orders to lead another sortie against them.',
      },
    ),
    // A change of the earlier stages (#2083).
    inBooks(
      [20, 148],
      { it: 'Ucciso dai suoi uomini', en: 'Killed by his own men' },
      {
        it: '[[bronn|Bronn]] racconta a [[tyrion-lannister|Tyrion]], che si sta riprendendo dalle ferite, come è morto Jacelyn. Quando re [[joffrey-baratheon|Joffrey]] è tornato nella Fortezza Rossa durante la battaglia, metà delle cappe dorate ha cercato di lasciare le mura. Jacelyn ha provato a radunarle, e c’era quasi riuscito quando una freccia lo ha colpito alla gola. I suoi stessi uomini lo hanno tirato giù da cavallo e ucciso. La Guardia cittadina è ora affidata a [[addam-marbrand|ser Addam Marbrand]], un alfiere di [[tywin-lannister|lord Tywin]].',
        en: '[[bronn|Bronn]] tells [[tyrion-lannister|Tyrion]], who is recovering from his wounds, how Jacelyn died. When King [[joffrey-baratheon|Joffrey]] went back to the Red Keep during the battle, half of the gold cloaks tried to leave the walls too. Jacelyn tried to rally them, and he had almost succeeded when an arrow struck him in the throat. His own men dragged him from his horse and killed him. The City Watch has now been given to [[addam-marbrand|Ser Addam Marbrand]], one of [[tywin-lannister|Lord Tywin]]’s bannermen.',
      },
    ),
  ],
  'hallyne': [
    inBooks(
      [15, 94],
      { it: 'Altofuoco nelle cantine', en: 'Wildfire in the vaults' },
      {
        it: 'Il saggio Hallyne della Gilda degli alchimisti mostra a [[tyrion-lannister|Tyrion]] l’altofuoco custodito nelle cantine della gilda. Una volta acceso non si può spegnere, e le vecchie giare dei tempi di re Aerys diventano più pericolose con gli anni. La gilda ha quasi ottomila giare e arriverà alle diecimila promesse. Hallyne spera di ospitare [[joffrey-baratheon|Joffrey]] a un banchetto; Tyrion lo rimanda, ma concede una dimostrazione dei segreti della gilda alla Fortezza Rossa.',
        en: 'Wisdom Hallyne of the Alchemists’ Guild shows [[tyrion-lannister|Tyrion]] the wildfire stored in the guild’s vaults. Once lit, it cannot be quenched, and the old jars from King Aerys’s day grow more dangerous with age. The guild has nearly eight thousand jars and will reach the ten thousand it promised. Hallyne hopes to host a feast for [[joffrey-baratheon|Joffrey]]; Tyrion puts it off, but allows a show of the guild’s secrets at the Red Keep.',
      },
    ),
    inBooks(
      [18, 123],
      { it: 'Tredicimila giare', en: 'Thirteen thousand jars' },
      {
        it: 'Hallyne dice a [[tyrion-lannister|Tyrion]] che la gilda ha tredicimila giare di altofuoco, molto prima del previsto. I loro incantesimi sono diventati più potenti di recente, dice, e non sa spiegarsi perché. Chiede se ci siano dei draghi in giro, ricordando una cosa sentita tanto tempo fa: che la magia cominciò a sparire dal mondo quando morì l’ultimo drago.',
        en: 'Hallyne tells [[tyrion-lannister|Tyrion]] that the guild has thirteen thousand jars of wildfire, far ahead of schedule. Their spells have grown more potent of late, he says, and he cannot explain why. He asks whether there are any dragons about, recalling something he heard long ago: that magic began to leave the world when the last dragon died.',
      },
    ),
    inBooks(
      [20, 139],
      { it: 'Un lord senza terre', en: 'A lord without lands' },
      {
        it: 'Dopo la battaglia in cui l’altofuoco della gilda ha bruciato la flotta di [[stannis-baratheon|Stannis]] sulle Acque Nere, [[joffrey-baratheon|Joffrey]] ricompensa i vincitori nella sala del trono. Vengono onorati i capitani sopravvissuti, e Hallyne il Piromante è nominato lord, anche se non riceve terre. [[tyrion-lannister|Tyrion]], il cui piano ha usato l’altofuoco, è gravemente ferito e non è presente.',
        en: 'After the battle in which the guild’s wildfire burned [[stannis-baratheon|Stannis]]’s fleet on the Blackwater, [[joffrey-baratheon|Joffrey]] rewards the victors in the throne room. The surviving ship captains are honoured, and Hallyne the Pyromancer is named a lord, though he is given no lands. [[tyrion-lannister|Tyrion]], whose plan used the wildfire, lies gravely wounded and is not there.',
      },
    ),
  ],
  'lollys-stokeworth': [
    inBooks(
      [13, 118],
      { it: 'Una cameriera per Lollys', en: 'A maid for Lollys' },
      {
        it: 'Lollys Stokeworth, la figlia minore di lady Tanda, molle e tarda di mente, è stata stuprata da uomini della folla durante la rivolta e trovata viva davanti alla bottega di un conciatore. Sua madre vorrebbe [[tyrion-lannister|Tyrion]] come marito per lei e continua a invitarlo a cena; lui si scusa e declina. Ora [[varys|Varys]] propone [[shae|Shae]], il segreto di Tyrion, come cameriera della casa di Lollys, da dove un passaggio segreto porta alla Torre del Primo Cavaliere.',
        en: 'Lollys Stokeworth, Lady Tanda’s soft, dim-witted younger daughter, was raped by men of the mob in the riot and found alive outside a tanner’s shop. Her mother wants [[tyrion-lannister|Tyrion]] as a husband for her and keeps inviting him to supper; he sends his regrets. Now [[varys|Varys]] proposes [[shae|Shae]], Tyrion’s secret, as a maid in Lollys’s household, where a secret passage leads to the Tower of the Hand.',
      },
    ),
    inBooks(
      [19, 131],
      { it: 'Nella fortezza', en: 'Into the holdfast' },
      {
        it: 'Mentre comincia la battaglia, [[sansa-stark|Sansa]] aiuta lady Tanda e [[shae|Shae]] a portare Lollys nella Fortezza di Maegor, dove quasi tutte le nobildonne della città si riuniscono con [[cersei-lannister|Cersei]] nella sala da ballo della regina. C’è anche [[ilyn-payne|ser Ilyn Payne]], per occuparsi dei traditori e, dice la regina, per difenderle se la città cadrà.',
        en: 'As the battle begins, [[sansa-stark|Sansa]] helps Lady Tanda and [[shae|Shae]] guide Lollys into Maegor’s Holdfast, where almost every highborn woman in the city gathers with [[cersei-lannister|Cersei]] in the Queen’s Ballroom. [[ilyn-payne|Ser Ilyn Payne]] is there too, to deal with traitors and, the queen says, to defend them if the city falls.',
      },
    ),
    // King’s Landing, the fourth stage (#2388).
    inBooks(
      [37, 210],
      { it: 'Un marito per Lollys', en: 'A husband for Lollys' },
      {
        it: '[[cersei-lannister|Cersei]] ha combinato le nozze di Lollys, incinta dopo lo stupro subito nella rivolta, con [[bronn|ser Bronn]]. [[tyrion-lannister|Tyrion]] lo scopre quando, dalla sua cella nella torre, manda a chiamare Bronn, perché gli serve un campione. Dice a Bronn che Lollys è tarda di mente e aspetta il figlio di un altro. A Bronn non importa: con questo matrimonio può arrivare ad avere Stokeworth. Tyrion non può offrirgli né una moglie nobile né un castello, e Bronn non si batterà per lui.',
        en: '[[cersei-lannister|Cersei]] has arranged for Lollys, pregnant since she was raped in the riot, to marry [[bronn|Ser Bronn]]. [[tyrion-lannister|Tyrion]] learns of it when he sends for Bronn from his tower cell, in need of a champion. He tells Bronn that Lollys is dim-witted and carrying another man’s child. Bronn does not mind: the marriage gives him a chance at Stokeworth. Tyrion can offer him neither a highborn wife nor a castle, and Bronn will not fight for him.',
      },
    ),
    // A change of the earlier stages (#2083).
    inBooks(
      [42, 242],
      { it: 'Un bambino di nome Tyrion', en: 'A boy named Tyrion' },
      {
        it: 'Lollys è ora la moglie di [[bronn|ser Bronn delle Acque Nere]], in un matrimonio combinato da [[cersei-lannister|Cersei]]. A Stokeworth dà alla luce un maschio forte e sano, concepito quando la folla l’ha violentata durante la rivolta. Bronn lo chiama Tyrion. Il Gran Maestro [[pycelle|Pycelle]] porta la notizia a Cersei, che non la prende affatto bene: suo fratello [[tyrion-lannister|Tyrion]] è ricercato per l’omicidio del padre. [[jaime-lannister|Jaime]] trova divertente quel nome, ma capisce che la sorella potrebbe cercare di far uccidere Bronn per questo.',
        en: 'Lollys is now the wife of [[bronn|Ser Bronn of the Blackwater]], in a match that [[cersei-lannister|Cersei]] arranged. At Stokeworth she gives birth to a strong, healthy boy, conceived when the mob raped her in the riot. Bronn names him Tyrion. Grand Maester [[pycelle|Pycelle]] brings the news to Cersei, who does not like it at all: her brother [[tyrion-lannister|Tyrion]] is being hunted for the murder of their father. [[jaime-lannister|Jaime]] finds the name amusing, but realises that his sister may try to have Bronn killed for it.',
      },
    ),
    inBooks(
      [44, 262],
      { it: 'Lady di Stokeworth', en: 'Lady of Stokeworth' },
      {
        it: 'La madre di Lollys, lady Tanda, si era rotta l’anca cadendo da cavallo. Ora un raffreddamento l’ha uccisa, e Lollys diventa lady di Stokeworth. Suo marito [[bronn|Bronn]] si fa chiamare lord Stokeworth. A [[cersei-lannister|Cersei]] non piace che Bronn sia signore di un castello così vicino ad Approdo del Re. Dato che il diritto di Bronn viene solo da Lollys, Cersei si chiede se far tornare la sorella maggiore di Lollys, [[falyse-stokeworth|Falyse]]. [[qyburn|Qyburn]] risponde che Falyse non è più in grado nemmeno di mangiare da sola.',
        en: 'Lollys’s mother, Lady Tanda, had broken her hip in a fall from her horse. Now a chill has killed her, and Lollys becomes Lady of Stokeworth. Her husband, [[bronn|Bronn]], calls himself Lord Stokeworth. [[cersei-lannister|Cersei]] does not like having Bronn as lord of a castle so close to King’s Landing. Since his claim comes only from Lollys, she wonders whether to bring back Lollys’s elder sister, [[falyse-stokeworth|Falyse]]. [[qyburn|Qyburn]] answers that Falyse can no longer even feed herself.',
      },
    ),
  ],
  // Book only (#2507): filed for his Kingsguard seat. Sansa I (76) has him
  // beat Sansa on Joffrey's orders, but his record opens at 92.
  'preston-greenfield': [
    inBooks(
      [12, 92],
      { it: 'Di guardia al ponte levatoio', en: 'On guard at the drawbridge' },
      {
        it: 'Ser Preston Greenfield, della Guardia reale, è di guardia di notte al ponte levatoio della Fortezza di Maegor. [[sansa-stark|Sansa Stark]] lo vede dalla finestra. Può girare per la Fortezza Rossa come vuole, ma a quell’ora lui vorrebbe sapere dove sta andando, e a lei non viene in mente nessuna bugia. Quando si sentono delle grida e degli uomini armati corrono alle mura, Preston non è più al suo posto, e Sansa attraversa il ponte incustodito.',
        en: 'Ser Preston Greenfield of the Kingsguard is on guard at night on the drawbridge of Maegor’s Holdfast. [[sansa-stark|Sansa Stark]] sees him from her window. She may go where she likes in the Red Keep, but so late he would want to know where she is going, and she can think of no lie. When there is shouting and armed men run to the wall, Preston is no longer at his post, and Sansa crosses the unguarded bridge.',
      },
    ),
    inBooks(
      [16, 115],
      { it: 'La sommossa', en: 'The riot' },
      {
        it: 'Ser Preston Greenfield accompagna il corteo reale al porto, dove la principessa [[myrcella-baratheon|Myrcella]] salpa per Dorne. Al ritorno verso la Fortezza Rossa la folla affamata si rivolta contro re [[joffrey-baratheon|Joffrey]] e travolge il corteo, e [[tyrion-lannister|Tyrion]] grida a tutti di galoppare fino alle porte del castello. Preston è tra quelli che la folla uccide.',
        en: 'Ser Preston Greenfield rides with the royal party to the harbour, where Princess [[myrcella-baratheon|Myrcella]] sails for Dorne. On the way back to the Red Keep the starving crowd turns on King [[joffrey-baratheon|Joffrey]] and tramples the procession, and [[tyrion-lannister|Tyrion]] shouts for everyone to ride hard for the castle gates. Preston is among those the mob kills.',
      },
    ),
  ],
  'osmund-kettleblack': [
    inBooks(
      [18, 123],
      { it: 'Il mantello bianco', en: 'The white cloak' },
      {
        it: '[[cersei-lannister|Cersei]] nomina nella Guardia reale ser Osmund Kettleblack, un cavaliere errante, al posto di ser Boros Blount, e [[joffrey-baratheon|Joffrey]] gli consegna il mantello bianco nel tempio reale, insieme a [[balon-swann|ser Balon Swann]]. [[tyrion-lannister|Tyrion]] non approva. Ha saputo da [[lancel-lannister|Lancel]] che la regina paga Osmund e i suoi fratelli per formarsi un esercito di mercenari, e [[bronn|Bronn]] ha pareggiato ogni moneta che lei dà loro.',
        en: '[[cersei-lannister|Cersei]] names Ser Osmund Kettleblack, a hedge knight, to the Kingsguard in place of Ser Boros Blount, and [[joffrey-baratheon|Joffrey]] gives him his white cloak in the royal sept, alongside [[balon-swann|Ser Balon Swann]]. [[tyrion-lannister|Tyrion]] does not approve. He has learned from [[lancel-lannister|Lancel]] that the queen pays Osmund and his brothers to raise her own sellswords, and [[bronn|Bronn]] has been matching every copper she gives them.',
      },
    ),
    inBooks(
      [19, 133],
      { it: 'Di guardia al re', en: 'Guarding the king' },
      {
        it: 'Durante la battaglia, mentre [[joffrey-baratheon|Joffrey]] va a far lanciare i traditori oltre le mura con le catapulte, [[tyrion-lannister|Tyrion]] ordina a ser Osmund di tenere il re al sicuro a ogni costo, ma di tenerlo tra i difensori. Tyrion si chiede se [[cersei-lannister|Cersei]] proteggerà [[alayaya|Alayaya]] come lui protegge il figlio di lei.',
        en: 'During the battle, as [[joffrey-baratheon|Joffrey]] goes off to have the traitors catapulted over the walls, [[tyrion-lannister|Tyrion]] orders Ser Osmund to keep the king safe at all costs, but to keep him among the defenders. Tyrion wonders whether [[cersei-lannister|Cersei]] will protect [[alayaya|Alayaya]] as well as he protects her son.',
      },
    ),
    inBooks(
      [20, 139],
      { it: 'Nuovi cavalieri', en: 'Knighting the victors' },
      {
        it: 'Alla cerimonia che premia i vincitori delle Acque Nere, ser Osmund è uno dei tre cavalieri della Guardia reale che, con [[balon-swann|ser Balon Swann]] e [[meryn-trant|ser Meryn Trant]], creano più di seicento nuovi cavalieri. Lo stesso giorno [[loras-tyrell|ser Loras Tyrell]] entra nella Guardia reale, e [[joffrey-baratheon|Joffrey]] sposerà [[margaery-tyrell|Margaery Tyrell]] invece di Sansa.',
        en: 'At the court that rewards the victors of the Blackwater, Ser Osmund is one of the three knights of the Kingsguard, with [[balon-swann|Ser Balon Swann]] and [[meryn-trant|Ser Meryn Trant]], who make more than six hundred new knights. The same day [[loras-tyrell|Ser Loras Tyrell]] is named to the Kingsguard, and [[joffrey-baratheon|Joffrey]] is to wed [[margaery-tyrell|Margaery Tyrell]] instead of Sansa.',
      },
    ),
    // King’s Landing, the fifth stage (#1866).
    inBooks(
      [41, 229],
      { it: 'La notte della latrina', en: 'The night of the privy' },
      {
        it: 'Ser Osmund è tra i cavalieri che svegliano [[cersei-lannister|Cersei]] con la notizia che il padre, [[tywin-lannister|lord Tywin]], è stato assassinato. Le dice che le guardie erano al loro posto, ma che dietro un focolare della Torre del Primo Cavaliere è stato trovato un passaggio segreto, e che [[jaime-lannister|Jaime]] vi è entrato a perlustrarlo. Osmund accompagna Cersei alla torre. Lì lei ordina a Osmund e ai suoi due fratelli di far sparire la ragazza morta trovata nel letto di lord Tywin, [[shae|Shae]], perché nessuno ne senta mai parlare.',
        en: 'Ser Osmund is among the knights who wake [[cersei-lannister|Cersei]] with the news that her father [[tywin-lannister|Lord Tywin]] has been murdered. He tells Cersei that the guards were at their posts, but that a secret passage has been found behind a hearth in the Tower of the Hand, and that [[jaime-lannister|Jaime]] has gone in to search it. Osmund escorts Cersei to the tower. There she orders Osmund and his two brothers to get rid of the dead girl found in Lord Tywin’s bed, [[shae|Shae]], so that no one ever hears of her.',
      },
    ),
    inBooks(
      [41, 234],
      { it: 'I due carcerieri', en: 'The two gaolers' },
      {
        it: 'Su ordine di [[cersei-lannister|Cersei]], ser Osmund e ser [[boros-blount|Boros Blount]] hanno ucciso i due carcerieri che dormivano durante la fuga di [[tyrion-lannister|Tyrion]]. [[jaime-lannister|Jaime]], lord comandante della Guardia reale, rimprovera i due cavalieri. Avverte Osmund e Boros di non uccidere mai più nessuno su ordine di Cersei senza prima chiederlo a Jaime.',
        en: 'On [[cersei-lannister|Cersei]]’s orders, Ser Osmund and Ser [[boros-blount|Boros Blount]] have killed the two gaolers who slept through [[tyrion-lannister|Tyrion]]’s escape. [[jaime-lannister|Jaime]], the Lord Commander of the Kingsguard, rebukes the two knights for it. He warns Osmund and Boros never again to kill anyone on Cersei’s orders without asking Jaime first.',
      },
    ),
    inBooks(
      [42, 253],
      { it: 'Al comando della Guardia reale', en: 'Command of the Kingsguard' },
      {
        it: '[[cersei-lannister|Cersei]] manda [[jaime-lannister|Jaime]], Lord Comandante della Guardia reale, lontano da Approdo del Re a porre fine all’assedio di Delta delle Acque. Jaime sostiene che il suo posto è accanto al re, ma Cersei risponde che le serve nelle Terre dei Fiumi. Mentre Jaime sarà via, dice, il comando della Guardia reale andrà a ser Osmund. A Jaime l’idea non piace, ma parte, portando con sé ser [[ilyn-payne|Ilyn Payne]] e ser [[addam-marbrand|Addam Marbrand]], e Osmund resta alla guida della guardia del re.',
        en: '[[cersei-lannister|Cersei]] sends [[jaime-lannister|Jaime]], Lord Commander of the Kingsguard, away from King’s Landing to end the siege of Riverrun. Jaime argues that his place is beside the king, but Cersei answers that she needs him in the riverlands. While Jaime is away, she says, Ser Osmund will command the Kingsguard. Jaime dislikes the idea, but he rides out, taking Ser [[ilyn-payne|Ilyn Payne]] and Ser [[addam-marbrand|Addam Marbrand]] with him, and Osmund stays behind at the head of the king’s guard.',
      },
    ),
  ],
  'alayaya': [
    inBooks(
      [18, 128],
      { it: 'La figlia di Chataya', en: 'Chataya’s daughter' },
      {
        it: 'Alayaya, la figlia di Chataya, accompagna [[tyrion-lannister|Tyrion]] nella stanza della torretta del bordello della madre, dove un cunicolo nascosto gli permette di sgattaiolare da [[shae|Shae]]; intanto Alayaya dorme nella stanza della torretta fino al suo ritorno. Credendola l’amante di Tyrion, [[cersei-lannister|Cersei]] la fa prendere e picchiare, e la fa portare davanti a lui dai fratelli di [[osmund-kettleblack|ser Osmund]]. Alayaya non lo tradisce. La regina dice che alla ragazza non sarà fatto del male finché [[joffrey-baratheon|Joffrey]] e [[tommen-baratheon|Tommen]] saranno al sicuro.',
        en: 'Alayaya, Chataya’s daughter, leads [[tyrion-lannister|Tyrion]] to the turret room of her mother’s brothel, where a hidden shaft lets him slip away to [[shae|Shae]]; Alayaya sleeps in the turret room until he returns. Taking her for Tyrion’s lover, [[cersei-lannister|Cersei]] has her seized and beaten, and has [[osmund-kettleblack|Ser Osmund]]’s brothers bring her before him. Alayaya does not give him away. The queen says the girl will be unharmed as long as [[joffrey-baratheon|Joffrey]] and [[tommen-baratheon|Tommen]] are safe.',
      },
    ),
    inBooks(
      [21, 148],
      { it: 'Frustata e liberata', en: 'Whipped and freed' },
      {
        it: 'Dopo la battaglia, Alayaya viene legata a un palo nella Fortezza Rossa, frustata e cacciata dal castello. [[tywin-lannister|Tywin]] dice a [[tyrion-lannister|Tyrion]] di averlo ordinato lui, in risposta alle minacce di Tyrion contro i nipoti di Tywin, [[joffrey-baratheon|Joffrey]] e [[tommen-baratheon|Tommen]]. Tywin avverte il figlio che impiccherà la prossima prostituta che troverà nel letto di Tyrion.',
        en: 'After the battle, Alayaya is tied to a post in the Red Keep, whipped and thrown out of the castle. [[tywin-lannister|Tywin]] tells [[tyrion-lannister|Tyrion]] that he ordered it, in answer to Tyrion’s threats against his grandsons, [[joffrey-baratheon|Joffrey]] and [[tommen-baratheon|Tommen]]. He warns that he will hang the next whore he finds in Tyrion’s bed.',
      },
    ),
  ],
  'garlan-tyrell': [
    inBooks(
      [20, 139],
      { it: 'Le nozze di Margaery', en: 'A match for Margaery' },
      {
        it: 'Ser Garlan Tyrell, uno degli eroi delle Acque Nere, viene presentato a [[joffrey-baratheon|Joffrey]] nella sala del trono con il padre, lord Mace Tyrell, e il fratello [[loras-tyrell|ser Loras]]. Loras entra nella Guardia reale e il padre nel Concilio ristretto. Garlan chiede al re di sposare la sorella [[margaery-tyrell|Margaery]]. L’Alto Septon dichiara nullo il fidanzamento del re con [[sansa-stark|Sansa Stark]], per la ribellione di Casa Stark.',
        en: 'Ser Garlan Tyrell, one of the heroes of the Blackwater, is presented to [[joffrey-baratheon|Joffrey]] in the throne room with his father, Lord Mace Tyrell, and his brother [[loras-tyrell|Ser Loras]]. Loras is named to the Kingsguard and their father joins the small council. Garlan asks the king to wed his sister [[margaery-tyrell|Margaery]]. The High Septon declares the king’s betrothal to [[sansa-stark|Sansa Stark]] void, because of House Stark’s rebellion.',
      },
    ),
    inBooks(
      [28, 172],
      { it: 'Più grande di quanto sembri', en: 'A bigger man than he seems' },
      {
        it: 'Garlan Tyrell ha ricevuto le terre e il castello di un lord dichiarato traditore. Al banchetto dopo le nozze di [[sansa-stark|Sansa]] e [[tyrion-lannister|Tyrion]], mentre quasi tutti i Tyrell si tengono a distanza, Garlan consola la sposa e balla con lei. Quando Sansa gli confida la sua disperazione, Garlan le assicura che Tyrion è più grande di quanto sembri, e che con lui sarà più felice di quanto sarebbe stata con [[loras-tyrell|Loras]].',
        en: 'Garlan Tyrell has been given the lands and castle of a lord attainted as a traitor. At the feast after [[sansa-stark|Sansa]]’s wedding to [[tyrion-lannister|Tyrion]], while most of the Tyrells keep their distance, Garlan comforts the bride and dances with her. When she voices her despair, he assures her that Tyrion is a bigger man than he seems, and that she will be happier with him than she would have been with [[loras-tyrell|Loras]].',
      },
    ),
  ],
  // Winterfell and the Iron Islands (#1487). The show and the books tell
  // Winterfell’s fall in their own ways, so every story is one medium’s. The
  // Reeds, the Walders, Ramsay, the Hornwood widow, Aeron, Victarion, Wex,
  // Black Lorren and Farlen have only book stories here: each is the books’
  // record or reaches the show past the stage, and its book stories are
  // ordered at its show gate (Aeron 55, the Reeds 22, Ramsay 30, Wyman 60).
  'balon-greyjoy': [
    inBooks(
      [12, 85],
      { it: 'Una corona regalata', en: 'A crown given' },
      {
        it: 'Balon Greyjoy, lord delle Isole di Ferro, ha chiamato a raccolta i suoi vassalli. Il fratello Aeron, un sacerdote, porta a Pyke il figlio di Balon, [[theon-greyjoy|Theon]], dopo dieci anni come pupillo degli Stark. Balon strappa a Theon la catena d’oro, comprata con l’oro e non con il ferro. La lettera di [[robb-stark|Robb Stark]] gli offre una corona in cambio di un attacco ai Lannister nell’ovest. Balon la brucia e colpisce Theon: ciò che viene dato può essere tolto, e lui pagherà il prezzo del ferro e conquisterà la sua corona.',
        en: 'Balon Greyjoy, Lord of the Iron Islands, has called his banners. His brother Aeron, a priest, brings Balon’s son [[theon-greyjoy|Theon]] to Pyke after ten years as the Starks’ ward. Balon tears off Theon’s gold chain, bought with gold and not with iron. [[robb-stark|Robb Stark]]’s letter offers him a crown for an attack on the Lannisters in the west. Balon burns it and strikes Theon: what is given can be taken away, so he will pay the iron price and win his crown by conquest.',
      },
    ),
    onScreen(
      [12, 98],
      { it: 'Il prezzo del ferro', en: 'The iron price' },
      {
        it: 'Balon Greyjoy riceve a Pyke il figlio [[theon-greyjoy|Theon]], dopo nove anni con gli Stark, e si chiede che cosa gli abbiano restituito. Theon gli consegna l’offerta di alleanza di [[robb-stark|Robb Stark]], con una corona in cambio. Balon lo interrompe e gli strappa dal mantello il fermaglio d’oro: non l’ha pagato con il prezzo del ferro. Balon saluta con calore la figlia [[asha-greyjoy|Yara]] e la mette al di sopra del figlio. Poi brucia la lettera: nessuno gli regala una corona, se la prenderà.',
        en: 'Balon Greyjoy receives his son [[theon-greyjoy|Theon]] at Pyke after nine years with the Starks, and wonders what they have given back. Theon hands him [[robb-stark|Robb Stark]]’s offer of an alliance, with a crown in return. Balon cuts him short and tears the gold clasp from his cloak: it was not paid for with the iron price. Balon greets his daughter [[asha-greyjoy|Yara]] warmly and sets her above his son. Then he burns the letter: no one gives him a crown, he will take it.',
      },
    ),
    onScreen(
      [13, 98],
      { it: 'Guerra al Nord', en: 'War on the North' },
      {
        it: 'Nel consiglio di guerra Balon rivela il suo piano: attaccare il Nord mentre gli eserciti del Nord combattono contro i Lannister. Dà alla figlia [[asha-greyjoy|Yara]] trenta navi per prendere Deepwood Motte, e al figlio [[theon-greyjoy|Theon]] una sola nave per razziare i villaggi di pescatori della Costa Pietrosa. Quando Theon difende l’alleanza con Robb e gli ricorda che è stato lui a cederlo come pupillo, Balon lo colpisce ed esce. Balon e Yara assistono al battesimo di Theon nella fede del Dio Abissale.',
        en: 'In his war council Balon reveals his plan: to attack the North while its armies fight the Lannisters. He gives his daughter [[asha-greyjoy|Yara]] thirty ships to take Deepwood Motte, and his son [[theon-greyjoy|Theon]] a single ship to raid the fishing villages of the Stony Shore. When Theon argues for the alliance with Robb and reminds him that he gave his son away as a ward, Balon strikes him and walks out. Balon and Yara watch Theon’s baptism in the Drowned God’s faith.',
      },
    ),
    inBooks(
      [13, 98],
      { it: 'Il piano nel solario', en: 'The plan in the solar' },
      {
        it: 'Dopo un banchetto per i lord e i capitani delle isole, Balon convoca [[theon-greyjoy|Theon]] nel suo solario con i fratelli [[victarion-greyjoy|Victarion]] e Aeron, e non vuole sentire i consigli di Theon. Theon prenderà otto navi per razziare la costa del Nord, con Aeron al suo fianco. La figlia [[asha-greyjoy|Asha]] porterà trenta navi a Deepwood Motte, e Victarion colpirà Moat Cailin per chiudere a Robb la strada del Nord. Grande Inverno potrà resistere un anno, dice Balon, ma il resto sarà loro.',
        en: 'After a feast for the lords and captains of the isles, Balon calls [[theon-greyjoy|Theon]] to his solar with his brothers [[victarion-greyjoy|Victarion]] and Aeron, and will not hear Theon’s counsel. Theon is to take eight ships and raid the coast of the North, with Aeron beside him. His daughter [[asha-greyjoy|Asha]] will take thirty ships to Deepwood Motte, and Victarion will strike at Moat Cailin to shut Robb out of the North. Winterfell may hold for a year, Balon says, but the rest will be theirs.',
      },
    ),
    onScreen(
      [30, 298],
      { it: 'Una scatola da Forte Terrore', en: 'A box from the Dreadfort' },
      {
        it: 'A Pyke Balon legge una lettera del bastardo di lord Bolton, [[ramsay-snow|Ramsay Snow]], mentre la figlia [[asha-greyjoy|Yara]] apre la scatola arrivata con la lettera, intagliata con il kraken dei Greyjoy. Dentro c’è un pezzo di [[theon-greyjoy|Theon]], figlio di Balon. Gli uomini di ferro devono lasciare il Nord entro la luna piena, o ne arriveranno altri. Balon non cede: non rinuncerà a ciò che ha preso. Theon gli ha disobbedito, dice, e non può più dare eredi ai Greyjoy: non serve a niente. Yara lo sfida. Prenderà la nave più veloce e i cinquanta uomini più feroci delle isole, e andrà a liberare suo fratello.',
        en: 'At Pyke Balon reads a letter from Lord Bolton’s bastard, [[ramsay-snow|Ramsay Snow]], while his daughter [[asha-greyjoy|Yara]] opens the box that came with it, carved with the Greyjoy kraken. Inside is a piece of Balon’s son [[theon-greyjoy|Theon]]. The ironborn must leave the North by the full moon, or more pieces will follow. Balon does not yield: he will not give up what he has taken. Theon disobeyed him, he says, and can no longer give the Greyjoys heirs: he is no use. Yara defies him. She will take the fastest ship and the fifty best killers of the isles, and go to free her brother.',
      },
    ),
    inBooks(
      [52, 189],
      { it: 'Il vento di Pyke', en: 'A wind at Pyke' },
      {
        it: 'Balon Greyjoy, che si era incoronato re delle Isole di Ferro, è morto. La notizia arriva all’esercito di [[robb-stark|Robb Stark]] dal capitano di una nave: Balon è precipitato a Pyke, spinto dal vento giù da uno dei ponti tra le torri del castello. Appena morto lui, un altro dei suoi fratelli è tornato a reclamarne il seggio, e un lord che si è opposto è stato annegato. Robb è certo che [[victarion-greyjoy|Victarion]] e [[asha-greyjoy|Asha]], il fratello e la figlia di Balon, non accetteranno quel fratello.',
        en: 'Balon Greyjoy, who had crowned himself King of the Iron Islands, is dead. The news reaches [[robb-stark|Robb Stark]]’s host from the captain of a ship: Balon fell to his death at Pyke, blown by the wind off one of the bridges between the castle’s towers. No sooner was he dead than another of his brothers came back to claim his seat, and a lord who objected was drowned. Robb is sure that [[victarion-greyjoy|Victarion]] and [[asha-greyjoy|Asha]], Balon’s brother and daughter, will not stand for it.',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [52, 227],
      { it: 'Un uomo sul ponte', en: 'A man on the bridge' },
      {
        it: 'A Pyke, in una notte di tempesta, [[asha-greyjoy|Yara]] legge a Balon una lettera: i Glover hanno ripreso Deepwood Motte, l’ultima roccaforte che gli uomini di ferro tenevano nel Nord. Yara lo esorta a porre fine alla guerra, perché gli uomini di ferro non possono difendere castelli così lontani dal mare dagli eserciti della terraferma. Balon le rimprovera gli uomini sprecati per cercare di liberare [[theon-greyjoy|Theon]] e la avverte: se non gli obbedisce, si farà un altro erede. Mentre attraversa un ponte di corda tra due torri, Balon trova la strada sbarrata da un uomo: il fratello minore, che credeva morto. L’uomo dice che Balon è vecchio e ha regnato abbastanza. Balon lo attacca con un coltello, ma l’uomo lo getta giù dal ponte.',
        en: 'At Pyke, on a stormy night, [[asha-greyjoy|Yara]] reads Balon a letter: the Glovers have retaken Deepwood Motte, the last stronghold the ironborn held in the North. Yara urges him to end the war, since the ironborn cannot hold castles against the mainland’s armies so far from the sea. Balon blames her for the men she wasted trying to free [[theon-greyjoy|Theon]], and warns her to obey him or he will make another heir. Crossing a rope bridge between two towers, Balon finds a man in his way: his younger brother, whom he believed dead. The man says that Balon is old and has ruled long enough. Balon attacks him with a knife, but the man throws him off the bridge.',
      },
    ),
  ],
  'asha-greyjoy': [
    onScreen(
      [12, 98],
      { it: 'La cavalcata fino a Pyke', en: 'The ride to Pyke' },
      {
        it: 'Quando [[theon-greyjoy|Theon]] sbarca a Lordsport senza nessuno ad accoglierlo, una donna gli offre un passaggio fino a Pyke. Lui cerca di sedurla per tutto il viaggio, e lei non gli dice chi è. Al castello entra mentre Theon è da [[balon-greyjoy|Balon]], che la saluta con calore: è Yara, la sorella di Theon. Balon la mette al di sopra del figlio, e sarà lei a guidare il suo attacco. Yara lo saluta chiamandolo fratello, e dice che racconterà ai nipoti del suo ritorno a casa.',
        en: 'When [[theon-greyjoy|Theon]] lands at Lordsport with no one to meet him, a woman offers him a ride to Pyke. He tries to seduce her all the way, and she does not tell him who she is. At the castle she walks in on his meeting with [[balon-greyjoy|Balon]], who greets her warmly: she is Yara, Theon’s sister. Balon sets her above his son, and she will lead his attack. She greets Theon as her brother, and says his homecoming is one she will tell her grandchildren about.',
      },
    ),
    onScreen(
      [13, 98],
      { it: 'Trenta navi', en: 'Thirty ships' },
      {
        it: 'Nel consiglio di guerra di [[balon-greyjoy|Balon]] Yara riceve trenta navi lunghe per prendere Deepwood Motte, mentre il fratello [[theon-greyjoy|Theon]] ne ottiene una sola per razziare i villaggi di pescatori. Lei rigira il coltello nella piaga dicendogli il nome della nave. Quando Theon difende l’alleanza con Robb, Yara lo accusa di volere che il padre si inchini alla sua altra famiglia. Poi guarda con Balon il battesimo di Theon nella fede del Dio Abissale.',
        en: 'In [[balon-greyjoy|Balon]]’s war council Yara is given thirty longships to take Deepwood Motte, while her brother [[theon-greyjoy|Theon]] gets a single ship to raid fishing villages. She twists the knife by telling him the ship’s name. When Theon pleads for the alliance with Robb, she accuses him of wanting their father to bow to his other family. Yara watches with Balon as Theon is baptised in the faith of the Drowned God.',
      },
    ),
    inBooks(
      [13, 98],
      { it: 'Esgred', en: 'Esgred' },
      {
        it: 'A Lordsport una donna che si fa chiamare Esgred, moglie di un costruttore di navi, incontra [[theon-greyjoy|Theon]] accanto alla sua nuova nave lunga. Lui flirta con lei, lei lo lascia fare, e cavalcano insieme fino a Pyke. Lì uno stalliere la chiama per nome: è Asha, sua sorella, che prima voleva capire chi fosse lui. Al banchetto siede alla destra di [[balon-greyjoy|Balon]], spacca il tagliere di Theon con un’ascia afferrata al volo e la chiama suo marito. Nel solario il padre le affida trenta navi per prendere Deepwood Motte.',
        en: 'At Lordsport a woman who calls herself Esgred, a shipwright’s wife, meets [[theon-greyjoy|Theon]] by his new longship. He flirts with her, she lets him, and they ride double to Pyke. There a stableboy calls her by her name: she is Asha, his sister, who wanted to see who he was first. At the feast she sits at [[balon-greyjoy|Balon]]’s right, splits Theon’s trencher with a thrown axe and calls it her husband. In the solar her father gives her thirty ships to take Deepwood Motte.',
      },
    ),
    onScreen(
      [15, 111],
      { it: 'Una ciurma che aspetta', en: 'A crew that waits' },
      {
        it: 'Yara raduna le sue navi e cavalca fino a Lordsport per raggiungere la flotta. Lì trova il fratello [[theon-greyjoy|Theon]] alle prese con la ciurma indisciplinata della sua unica nave, e ne approfitta per schernirlo ancora. I suoi uomini, dice, la aspetterebbero un anno, se servisse. La ciurma di Theon non gli deve una lealtà simile.',
        en: 'Yara gathers her ships and rides to Lordsport to join her fleet. There she finds her brother [[theon-greyjoy|Theon]] struggling with the unruly crew of his one ship, and she takes the chance to mock him again. Her own men, she says, would wait a year for her if they had to. Theon’s crew owes him no such loyalty.',
      },
    ),
    onScreen(
      [18, 130],
      { it: 'Venti uomini', en: 'Twenty men' },
      {
        it: 'Yara ha preso Deepwood Motte. Il fratello [[theon-greyjoy|Theon]], che tiene Grande Inverno, le ha chiesto cinquecento uomini, e si dice che abbia ucciso i giovani Stark, [[bran-stark|Bran]] e [[rickon-stark|Rickon]]. Yara arriva a Grande Inverno con venti uomini soltanto. Il castello è troppo lontano dal mare per rifornirlo, gli dice, e tutto il Nord lo vuole morto. Ricorda com’era Theon da bambino, e lo prega di tornare a casa con lei invece di morire così lontano. Theon si rifiuta di rinunciare alla sua conquista.',
        en: 'Yara has taken Deepwood Motte. Her brother [[theon-greyjoy|Theon]], who holds Winterfell, has asked her for five hundred men, and word has spread that he has killed the young Starks, [[bran-stark|Bran]] and [[rickon-stark|Rickon]]. She comes to Winterfell with only twenty. The castle is too far from the sea to supply, she tells him, and the whole North wants him dead. She remembers him as a child, and begs him to come home with her rather than die so far away. Theon refuses to give up his prize.',
      },
    ),
    inBooks(
      [18, 130],
      { it: 'La scelta saggia', en: 'The wise course' },
      {
        it: 'Asha tiene Deepwood Motte, e arriva a Grande Inverno con venti uomini soltanto. [[theon-greyjoy|Theon]] la trova seduta sul seggio alto degli Stark. Lei lo rimprovera per aver ucciso i ragazzi Stark e averne messo le teste sulle porte. Sa già che [[dagmer|Dagmer]] ha perso a Piazza di Torrhen e sta riportando i superstiti verso la costa. La scelta saggia, dice, era radere al suolo il castello e portare a Pyke i due principi come ostaggi. Theon si rifiuta di partire con lei, e Asha gli dice che terrà Grande Inverno per il resto della sua vita.',
        en: 'Asha holds Deepwood Motte, and comes to Winterfell with only twenty men. [[theon-greyjoy|Theon]] finds her in the Starks’ high seat. She scolds him for killing the Stark boys and mounting their heads on the gates. She already knows that [[dagmer|Dagmer]] lost at Torrhen’s Square and is leading the survivors back to the coast. The wise course, she says, was to raze the castle and take the two princes to Pyke as hostages. Theon refuses to leave with her, and she tells him he will hold Winterfell for the rest of his life.',
      },
    ),
    onScreen(
      [30, 298],
      { it: 'Cinquanta uomini', en: 'Fifty killers' },
      {
        it: 'A Pyke Yara apre una scatola intagliata con il kraken dei Greyjoy, mandata insieme a una lettera dal bastardo di lord Bolton, [[ramsay-snow|Ramsay Snow]]. Contiene un pezzo di suo fratello [[theon-greyjoy|Theon]]. Se gli uomini di ferro non lasceranno il Nord entro la luna piena, ne arriveranno altri. Il padre [[balon-greyjoy|Balon]] non cede, e dice che Theon non serve più a niente: ha disobbedito e non può dare eredi ai Greyjoy. Yara lo sfida. Prenderà la nave più veloce della flotta e i cinquanta uomini più feroci delle isole, salperà verso Forte Terrore e libererà suo fratello.',
        en: 'At Pyke Yara opens a box carved with the Greyjoy kraken, sent with a letter from Lord Bolton’s bastard, [[ramsay-snow|Ramsay Snow]]. It holds a piece of her brother [[theon-greyjoy|Theon]]. Unless the ironborn leave the North by the full moon, more pieces will follow. Her father [[balon-greyjoy|Balon]] will not yield, and calls Theon useless: he disobeyed and can give the Greyjoys no heirs. Yara defies him. She will take the fastest ship in the fleet and the fifty best killers of the isles, sail for the Dreadfort and free her brother.',
      },
    ),
    // Stage 4 (#1777), the show's: the raid on the Dreadfort, "The Laws of
    // Gods and Men" (36). The episode's notes say the books have no
    // equivalent; The Wayward Bride (298) orders it, as it orders her
    // relationships.
    onScreen(
      [36, 298],
      { it: 'Oltre le mura', en: 'Over the walls' },
      {
        it: 'Yara mantiene la parola e salpa per liberare il fratello [[theon-greyjoy|Theon]]. Prima dell’assalto legge la lettera in cui [[ramsay-snow|Ramsay Snow]] minaccia di scuoiare ogni uomo di ferro rimasto nel Nord. Poi risale il fiume in barca con gli uomini di ferro fino a Forte Terrore. Scalano le mura ed eliminano le guardie in silenzio. Da una guardia Yara viene a sapere che Theon è nei canili, poi uccide la guardia. Ma Theon, ormai Reek, non vuole andare: grida di essere Reek e morde la mano di Yara. Arriva Ramsay con i soldati e sguinzaglia i cani, e gli uomini di ferro fuggono alla nave. Quando uno degli uomini chiede di Theon, Yara risponde che il fratello è morto.',
        en: 'Yara keeps her word and sails to free her brother [[theon-greyjoy|Theon]]. Before the attack she reads the letter in which [[ramsay-snow|Ramsay Snow]] threatens to flay every ironborn left in the North. Then she takes the ironborn upriver in boats to the Dreadfort. They climb the walls and quietly kill the guards. Yara learns from one guard that Theon is in the kennels, then kills the guard. But Theon, now Reek, will not come: Theon screams that he is Reek, and bites Yara’s hand. Ramsay arrives with his soldiers and looses the dogs, and the ironborn flee to their ship. When one of her men asks about Theon, Yara answers that her brother is dead.',
      },
    ),
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [43, 237],
      { it: 'Capitani per una pretesa', en: 'Captains for a claim' },
      {
        it: 'Al banchetto di Dieci Torri Asha aspetta i suoi sostenitori, ma ci sono molti Harlaw e pochi uomini di altre casate. Lo zio di Asha, Rodrik Harlaw, lord di Harlaw, ha convocato i capitani a nome di lei. Rodrik dice ad Asha che è stata indetta un’acclamazione di re, un’assemblea di tutti i capitani per scegliere il re, e che la causa di Asha è senza speranza, perché nessuna donna ha mai regnato sugli uomini di ferro. Le consiglia di stare lontana da Vecchia Wyk e le offre in cambio Dieci Torri. Asha rifiuta. Tornando nella sala incontra Tristifer Botley, che da ragazzo era innamorato di lei e ora vuole sposarla; Asha lo respinge con durezza, ricordandogli che è la sua regina, non sua moglie.',
        en: 'At the feast at Ten Towers, Asha waits for her supporters, but there are many Harlaws and few men of other houses. Asha’s uncle Rodrik Harlaw, the Lord of Harlaw, has summoned the captains in her name. Rodrik tells Asha that a kingsmoot has been called, an assembly of all the captains to choose the king, and that her cause is hopeless, since no woman has ever ruled the ironborn. He advises her to stay away from Old Wyk, and offers her Ten Towers instead. Asha refuses. On her way back to the hall she meets Tristifer Botley, who loved her as a boy and now wants to marry her; Asha sharply refuses him, reminding Tristifer that she is his queen, not his wife.',
      },
    ),
    inBooks(
      [55, 244],
      { it: 'Un’offerta a Victarion', en: 'An offer to Victarion' },
      {
        it: 'Su Vecchia Wyk lo zio [[victarion-greyjoy|Victarion]] consiglia ad Asha di non avanzare la sua pretesa, perché una donna non può regnare sugli uomini di ferro. Asha non rinuncia. Quando arriva l’altro zio, [[euron-greyjoy|Euron]], Asha lo accusa della morte del padre, [[balon-greyjoy|Balon]], ed Euron nega. Fuori dalla sala Asha chiede a Victarion perché Balon esiliò Euron, e Victarion le racconta che Euron mise incinta la moglie di Victarion. Asha si offre allora di rinunciare alla pretesa se Victarion la nominerà suo Primo Cavaliere e metterà fine alla guerra: restituirebbe i castelli presi nel Nord in cambio di una parte della costa. Victarion non ne vuole sapere, e Asha dice che reclamerà il trono.',
        en: 'On Old Wyk her uncle [[victarion-greyjoy|Victarion]] advises Asha not to press her claim, since a woman has no place ruling the ironborn. Asha stands by it. When her other uncle, [[euron-greyjoy|Euron]], arrives, Asha accuses him of her father [[balon-greyjoy|Balon]]’s death, and Euron denies it. Outside, Asha asks Victarion why Balon banished Euron, and Victarion tells her that Euron got Victarion’s wife with child. Asha then offers to set aside her claim if Victarion names her his Hand and ends the war: she would give back the castles taken in the north in exchange for part of its coast. Victarion will not hear of it, and Asha says she will claim the throne.',
      },
    ),
    inBooks(
      [55, 245],
      { it: 'Pace e terre', en: 'Peace and land' },
      {
        it: 'All’acclamazione di re su Vecchia Wyk, Asha liquida un pretendente vecchio e grasso chiedendogli di alzarsi dalla sedia. Mentre i capitani gridano il nome dello zio [[victarion-greyjoy|Victarion]], Asha interviene: come figlia di [[balon-greyjoy|Balon]], la sua pretesa è la migliore. La guerra dissangua gli uomini di ferro, dice, e offre la pace con gli uomini del Nord e buone terre sulle coste occidentali del Nord. Apre i suoi forzieri per mostrare il magro bottino della guerra nel Nord, e il sostegno che riceve è enorme. Poi suona un grande corno, e l’altro zio, [[euron-greyjoy|Euron]], promette agli uomini di ferro tutto Westeros, conquistato con i draghi. Quando Asha gli chiede come, Euron parla del corno del drago e dei tre draghi che sa dove trovare, e i capitani acclamano re Euron.',
        en: 'At the kingsmoot on Old Wyk, Asha dismisses an old, heavy claimant by asking him to stand up from his chair. As the captains shout for her uncle [[victarion-greyjoy|Victarion]], Asha interrupts: as [[balon-greyjoy|Balon]]’s daughter, her claim is best. The war is bleeding the ironborn, she says, and she offers peace with the northmen and good land on the North’s western shores. She opens her chests to show the scant spoils of the war in the north, and the support she wins is staggering. Then a great horn sounds, and her other uncle, [[euron-greyjoy|Euron]], promises the ironborn all of Westeros, won with dragons. When Asha asks how, Euron tells of the dragon horn and the three dragons he knows of, and the captains acclaim Euron king.',
      },
    ),
    inBooks(
      [55, 255],
      { it: 'Notizie dalle Isole Scudo', en: 'Word from the Shield Islands' },
      {
        it: 'Dopo che la flotta di re Euron ha preso le Isole Scudo, lo zio di Asha, [[victarion-greyjoy|Victarion]], ricorda l’acclamazione di re su Vecchia Wyk, dove i capitani hanno scelto come re l’altro zio di Asha, [[euron-greyjoy|Euron]]. Lord Baelor Blacktyde, che dopo l’acclamazione si è rifiutato di riconoscere Euron, è stato catturato con l’aiuto di Victarion e lo ha pagato con la vita. Asha invece è fuggita dalle Isole di Ferro con chi le è rimasto fedele.',
        en: 'After King Euron’s fleet has taken the Shield Islands, Asha’s uncle [[victarion-greyjoy|Victarion]] remembers the kingsmoot on Old Wyk, where the captains chose her other uncle, [[euron-greyjoy|Euron]], as king. Lord Baelor Blacktyde, who refused to acknowledge Euron after the kingsmoot, was captured with Victarion’s help and paid for it with his life. Asha, however, escaped the Iron Islands with those loyal to her.',
      },
    ),
    // The sixth stage, the North (#1974).
    inBooks(
      [52, 298],
      { it: 'L’attacco del bosco', en: 'The woods attack' },
      {
        it: 'A Deepwood Motte Asha scopre che Moat Cailin è caduta nelle mani di [[ramsay-snow|Ramsay]], la cui lettera è scritta con il sangue degli uomini di ferro e arriva con un pezzo di pelle del fratello di Asha, [[theon-greyjoy|Theon]]. Ha già ricevuto un messaggio di [[stannis-baratheon|Stannis]] che le chiede omaggio. Lo zio Euron l’ha data in sposa in sua assenza, perciò non può tornare a casa. Quando i difensori sorprendono alcuni uomini dei clan che scalano le mura, un sopravvissuto rivela che stanno arrivando tremila uomini. Asha cerca di fuggire verso le navi, ma gli uomini del Nord, coperti di arbusti e rami, raggiungono il suo gruppo nei boschi. Nella battaglia Asha viene separata da Qarl, che combatteva schiena contro schiena con lei, e un’ascia la colpisce alla testa.',
        en: 'At Deepwood Motte, Asha learns that Moat Cailin has fallen to [[ramsay-snow|Ramsay]], whose letter is written in ironborn blood and comes with a piece of her brother [[theon-greyjoy|Theon]]’s skin. She has already had a message from [[stannis-baratheon|Stannis]] asking for homage. Her uncle Euron has married her off in her absence, so she cannot go home. When the defenders catch some clansmen scaling the walls, a survivor reveals that three thousand men are coming. Asha tries to flee to her ships, but northmen covered in shrubs and branches catch her party in the woods. In the battle she is separated from Qarl, who has been fighting back to back with her, and an axe strikes her head.',
      },
    ),
    inBooks(
      [57, 314],
      { it: 'Il trofeo del re', en: 'The king’s prize' },
      {
        it: 'Asha ha piegato il ginocchio davanti a [[stannis-baratheon|Stannis]] a Deepwood Motte, e in cambio lui risparmia i suoi uomini di ferro e li imprigiona lì. In catene, Asha viaggia in coda alla colonna dei carri mentre Stannis marcia su Grande Inverno, per essere mostrata come sua prigioniera. Quando cerca di trattare con lui, impara a non parlare del fratello del re, [[robert-baratheon|Robert]]. Le tempeste di neve rallentano la marcia: dopo trenta giorni non hanno ancora raggiunto Grande Inverno. L’esercito si accampa in un villaggio di contadini tra i laghi, bloccato dalla neve e affamato, e Stannis si fa scarno.',
        en: 'Asha has bent the knee to [[stannis-baratheon|Stannis]] at Deepwood Motte, and in return he spares her ironborn and imprisons them there. Chained, she travels at the back of his baggage train as he marches on Winterfell, to be shown off as his captive. When she tries to treat with him, she learns not to speak of his brother [[robert-baratheon|Robert]]. Snowstorms slow the march: after thirty days they have still not reached Winterfell. The host makes camp at a crofters’ village between the lakes, locked in by snow and starving, and Stannis grows gaunt.',
      },
    ),
    inBooks(
      [54, 334],
      { it: 'I quattro cannibali', en: 'The four cannibals' },
      {
        it: 'Asha è ancora prigioniera nel campo di [[stannis-baratheon|Stannis]], bloccato dalla neve tra i laghi. Dopo diciannove giorni di neve gli uomini sono affamati, e quattro di loro vengono sorpresi a mangiare un morto. Gli uomini della regina vogliono bruciarli in sacrificio al Signore della Luce, e Stannis lo permette. [[arnolf-karstark|Arnolf Karstark]] si è unito al campo con i suoi uomini. Poi arrivano dei cavalieri da Grande Inverno, con un uomo distrutto e invecchiato che Asha non riconosce, finché lui non le rivela di essere suo fratello [[theon-greyjoy|Theon]].',
        en: 'Asha is still a prisoner in the snowbound camp of [[stannis-baratheon|Stannis]] between the lakes. After nineteen days of snow the men are starving, and four of them are caught eating a dead man. The queen’s men mean to burn the four as a sacrifice to the Lord of Light, and Stannis allows it. [[arnolf-karstark|Arnolf Karstark]] has joined the camp with his men. Then riders arrive from Winterfell, bringing a broken, aged man whom Asha fails to recognise, until he reveals that he is her brother [[theon-greyjoy|Theon]].',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [52, 227],
      { it: 'Un altro erede', en: 'Another heir' },
      {
        it: 'A Pyke Yara legge a [[balon-greyjoy|Balon]] una lettera: i Glover hanno ripreso Deepwood Motte e ucciso gli uomini di ferro del presidio. Lo esorta a chiudere la guerra persa. L’ultima volta che gli uomini di ferro hanno sfidato troppo la terraferma, Yara ha perso i due fratelli maggiori. Balon le rimprovera gli uomini sprecati per liberare [[theon-greyjoy|Theon]] e le ordina di obbedirgli, o si farà un altro erede. Quella notte, nella tempesta, un uomo getta Balon da un ponte di corda. Al funerale Yara giura sul trono del padre di dare in pasto agli squali, vivo, chi lo ha fatto. Il sacerdote del Dio Abissale ribatte che il trono non è ancora suo: il nuovo sovrano lo sceglie l’acclamazione di re. Yara dice che Balon voleva che regnasse lei; il sacerdote replica che la legge non la fa Balon.',
        en: 'At Pyke, Yara reads [[balon-greyjoy|Balon]] a letter: the Glovers have retaken Deepwood Motte and killed the ironborn who held it. She urges him to end the lost war. The last time the ironborn pushed the mainland too far, Yara lost her two older brothers. Balon blames her for the men she wasted to free [[theon-greyjoy|Theon]], and tells her to obey him, or he will make another heir. That night a man throws Balon off a rope bridge in the storm. At the funeral Yara swears on her father’s throne to feed whoever did it to the sharks alive. The priest of the Drowned God tells her that the throne is not hers yet: the kingsmoot chooses the next ruler. Yara answers that Balon wanted her to rule; the priest says that Balon does not make the law.',
      },
    ),
    onScreen(
      [54, 334, 'home-to-pyke'],
      { it: 'Un fratello a Pyke', en: 'A brother at Pyke' },
      {
        it: '[[theon-greyjoy|Theon]] arriva a Pyke, dove viene a sapere che il padre, [[balon-greyjoy|Balon]], è morto. Yara lo accoglie con durezza: a Forte Terrore sono morti dei bravi uomini quando lui si è rifiutato di andarsene con lei. Theon dice che [[ramsay-snow|Ramsay]] lo ha fatto a pezzi, e Yara risponde che Ramsay ne ha mandato uno a lei e a Balon. In lacrime, Theon le chiede scusa più volte, ma Yara non vuole sentirlo, e lo accusa di essere tornato per prendersi la corona ora che Balon è morto. Theon dice di non volerla. È Yara che merita di regnare, dice, e lui la aiuterà a conquistare il trono.',
        en: '[[theon-greyjoy|Theon]] arrives at Pyke, where he learns that his father, [[balon-greyjoy|Balon]], is dead. Yara receives him harshly: good men were lost at the Dreadfort when he refused to leave with her. Theon says that [[ramsay-snow|Ramsay]] broke him into pieces, and Yara answers that Ramsay sent one of those pieces to her and Balon. Weeping, Theon apologises again and again, but she does not want to hear it, and accuses him of coming home to claim the crown now that Balon is dead. Theon says that he does not want it. Yara deserves to rule, he says, and he will help her win the throne.',
      },
    ),
    onScreen(
      [55, 298],
      { it: 'La pretesa di Yara', en: 'Yara’s claim' },
      {
        it: 'All’acclamazione di re Yara è la prima a reclamare il trono: razziare la terraferma non basta, gli uomini di ferro devono darle una lezione con la forza. Un uomo obietta che è una donna e che suo fratello è tornato, e [[theon-greyjoy|Theon]] parla in suo favore: è una guerriera, ed è una donna di ferro. Molti acclamano Yara, finché [[euron-greyjoy|Euron]] arriva e reclama a sua volta il trono. Yara lo accusa di aver ucciso [[balon-greyjoy|Balon]], ed Euron lo ammette. Theon ricorda alla folla che Euron era lontano mentre Yara guidava navi e uomini, e lei propone di costruire una grande flotta. Anche Euron vuole una flotta, per salpare e sposare [[daenerys-targaryen|Daenerys]], e gli uomini di ferro scelgono lui. Yara, Theon e i loro fedeli sanno che Euron li ucciderà, e fuggono con gran parte della Flotta di Ferro.',
        en: 'At the kingsmoot Yara is the first to claim the throne: raiding the mainland is not enough, and the ironborn must teach it a lesson by force. A man objects that she is a woman and that her brother is back, and [[theon-greyjoy|Theon]] speaks for her: she is a warrior and ironborn. Many shout for Yara, until [[euron-greyjoy|Euron]] arrives and claims the throne too. Yara accuses him of killing [[balon-greyjoy|Balon]], and Euron admits it. Theon reminds the crowd that Euron was away while Yara led their ships and men, and Yara proposes building a great fleet. Euron wants a fleet as well, to sail and marry [[daenerys-targaryen|Daenerys]], and the ironborn choose him. Yara, Theon and their loyalists know that Euron will kill them, and flee with much of the Iron Fleet.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [57, 328, 'ale-in-volantis'],
      { it: 'Prima di Euron', en: 'Before Euron does' },
      {
        it: 'Con la Flotta di Ferro all’ancora a Volantis, Yara fa baldoria in un bordello mentre [[theon-greyjoy|Theon]] resta in disparte e rifiuta la birra che lei continua a offrirgli. Yara dice a Theon che le serve il suo aiuto per ottenere giustizia e riprendersi le Isole di Ferro dal loro zio [[euron-greyjoy|Euron]]. Quando Theon dice che la giustizia lo vorrebbe bruciato, Yara lo convince a mettere da parte la colpa perché ha bisogno di lui. Alla fine Theon beve. Yara gli spiega il suo piano: portare la flotta a Meereen e allearsi con Daenerys prima che possa farlo Euron. Poi si allontana con una delle donne.',
        en: 'With the Iron Fleet resting in Volantis, Yara carouses in a brothel while [[theon-greyjoy|Theon]] sits apart, refusing the ale she keeps offering him. She tells Theon that she needs his help to win justice and take the Iron Islands back from their uncle [[euron-greyjoy|Euron]]. When Theon says that justice would see him burned, Yara persuades him to set his guilt aside because she needs him. Theon drinks at last. Yara tells him her plan: to take the fleet to Meereen and ally with Daenerys before Euron can. Then she goes off with one of the women.',
      },
    ),
    onScreen(
      [59, 344, 'paid-for-what-he-did'],
      { it: 'Un patto con la regina', en: 'A pact with the queen' },
      {
        it: 'Yara e [[theon-greyjoy|Theon]] arrivano a Meereen e offrono a [[daenerys-targaryen|Daenerys]] cento navi, se lei li aiuterà contro il loro zio [[euron-greyjoy|Euron]] e sosterrà la pretesa di Yara sulle Isole di Ferro. Daenerys accetta, a patto che gli uomini di ferro smettano di razziare, depredare, saccheggiare e stuprare. Yara esita; Daenerys risponde che i loro padri hanno lasciato il mondo peggiore di come l’avevano trovato, e che insieme possono lasciarlo migliore. Yara accetta, e le due suggellano il patto.',
        en: 'Yara and [[theon-greyjoy|Theon]] reach Meereen and offer [[daenerys-targaryen|Daenerys]] a hundred ships, if she helps them deal with their uncle [[euron-greyjoy|Euron]] and backs Yara’s claim to the Iron Islands. Daenerys agrees, if the ironborn stop raiding, reaving, pillaging and raping. Yara balks; Daenerys answers that their fathers left the world worse than they found it, and that together they can leave it better. Yara agrees, and the two seal their pact.',
      },
    ),
    // The war in the south (#2770).
    onScreen(
      [62, 344],
      { it: 'La flotta in fiamme', en: 'The burning fleet' },
      {
        it: 'A Roccia del Drago, alla tavola dipinta di [[daenerys-targaryen|Daenerys]], Yara e [[ellaria-sand|Ellaria]] chiedono di attaccare subito Approdo del Re. La regina sceglie invece il piano di [[tyrion-lannister|Tyrion]]: le navi di Yara porteranno Ellaria a Dorne e riporteranno l’esercito dorniano fino alla capitale. In mare Yara beve e flirta con Ellaria, e le dice che [[theon-greyjoy|Theon]] sarà il consigliere e la guardia di Yara, una volta ucciso lo zio. Poi, di notte, la flotta di [[euron-greyjoy|Euron]] attacca. La nave di Euron sperona quella di Yara, e gli uomini di Euron salgono a bordo. Yara ne abbatte molti, ma Euron la vince in un duello con le asce e la tiene sotto la lama, sfidando Theon a salvarla. Theon si getta in mare. Euron porta via Yara prigioniera, mentre la flotta di lei brucia.',
        en: 'On Dragonstone, at [[daenerys-targaryen|Daenerys]]’s painted table, Yara and [[ellaria-sand|Ellaria]] press for an attack on King’s Landing at once. The queen chooses [[tyrion-lannister|Tyrion]]’s plan instead: Yara’s ships will carry Ellaria to Dorne and bring the Dornish army up to the capital. At sea Yara drinks and flirts with Ellaria, and tells her that [[theon-greyjoy|Theon]] will be Yara’s adviser and guard once their uncle is dead. Then, by night, [[euron-greyjoy|Euron]]’s fleet attacks. Euron’s ship rams Yara’s, and his men swarm aboard. Yara cuts many of them down, but Euron beats her in a fight with axes and holds her under his blade, daring Theon to save her. Theon throws himself into the sea. Euron takes Yara away as a prisoner, while her fleet burns.',
      },
    ),
    onScreen(
      [63, 344],
      { it: 'Per le strade della capitale', en: 'Through the capital' },
      {
        it: '[[euron-greyjoy|Euron]] conduce Yara in catene per le strade di Approdo del Re, insieme a [[ellaria-sand|Ellaria]] e [[tyene-sand|Tyene]], mentre la folla lancia frutta marcia contro le prigioniere. Euron si fa beffe della nipote: dice che è un’accoglienza da eroi. Alla Fortezza Rossa Euron offre le tre donne in dono a [[cersei-lannister|Cersei]]. La regina accetta e nomina Euron comandante della propria flotta. Ellaria e Tyene restano a Cersei, che vuole punirle, e le guardie portano via Yara. A Roccia del Drago [[varys|Varys]] riferisce a [[daenerys-targaryen|Daenerys]] che Yara è stata catturata.',
        en: '[[euron-greyjoy|Euron]] leads Yara, chained, across King’s Landing, with [[ellaria-sand|Ellaria]] and [[tyene-sand|Tyene]], while the crowd pelts the captives with rotten fruit. Euron mocks his niece, calling it a hero’s welcome. At the Red Keep Euron offers the three women to [[cersei-lannister|Cersei]] as a gift. The queen accepts and makes Euron commander of her fleet. Ellaria and Tyene are left for Cersei to punish, and guards lead Yara away. On Dragonstone, [[varys|Varys]] tells [[daenerys-targaryen|Daenerys]] that Yara has been captured.',
      },
    ),
    // King's Landing (#2773).
    onScreen(
      [68, 344, 'aboard-the-silence'],
      { it: 'Ritorno alle Isole di Ferro', en: 'Back to the Iron Islands' },
      {
        it: 'Yara è prigioniera sul Silenzio mentre [[euron-greyjoy|Euron]] porta la Compagnia Dorata ad Approdo del Re. Chiede allo zio perché non l’abbia ancora uccisa; Euron risponde che sono gli ultimi Greyjoy, e si fa beffe di [[theon-greyjoy|Theon]], che per lui non conta più. Yara rifiuta il vino dello zio e lo avverte che ha scelto la parte perdente. Mentre Euron è nella Fortezza Rossa, gli uomini di Theon salgono a bordo e uccidono le guardie, e Theon la slega. Yara stende Theon con una testata per averla abbandonata, poi lo rimette in piedi, e fuggono insieme. Sulla loro nave Yara decide di riprendere le Isole di Ferro, come rifugio per [[daenerys-targaryen|Daenerys]] contro i morti, e lascia che Theon vada a nord a combattere per gli Stark.',
        en: 'Yara is held aboard the Silence as [[euron-greyjoy|Euron]] brings the Golden Company to King’s Landing. She asks her uncle why he has not killed her; Euron answers that they are the last Greyjoys, and mocks [[theon-greyjoy|Theon]], who in his eyes no longer counts. Yara turns down his wine and warns Euron that he has backed the losing side. While Euron is at the Red Keep, Theon’s men slip aboard and kill the guards, and Theon unties her. Yara knocks Theon down with a headbutt for abandoning her, then pulls him up, and they flee. On their own ship she resolves to retake the Iron Islands as a refuge for [[daenerys-targaryen|Daenerys]] against the dead, and lets Theon go north to fight for the Starks.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344],
      { it: 'Fedele a Daenerys', en: 'Loyal to Daenerys' },
      {
        it: 'Yara prende posto tra i lord e le lady nella Fossa del Drago. Quando [[sansa-stark|Sansa]] e [[grey-worm|Verme Grigio]] si scontrano su [[jon-snow|Jon]], Yara si schiera con Verme Grigio: Yara ha giurato di seguire [[daenerys-targaryen|Daenerys]], e sostiene che Daenerys ha liberato Westeros da una tiranna e che Jon ha ucciso la regina. Yara chiede che gli Immacolati possano giustiziare Jon. [[arya-stark|Arya]] minaccia di tagliare la gola a Yara se Yara parlerà ancora di fare del male a Jon, e [[davos-seaworth|Davos]] calma le due donne. Quando [[tyrion-lannister|Tyrion]] propone [[bran-stark|Bran]] come re, Yara dà il suo assenso con gli altri.',
        en: 'Yara takes her place among the lords and ladies in the Dragonpit. When [[sansa-stark|Sansa]] and [[grey-worm|Grey Worm]] clash over [[jon-snow|Jon]], Yara sides with Grey Worm: Yara swore to follow [[daenerys-targaryen|Daenerys]], and argues that Daenerys freed Westeros from a tyrant and that Jon killed the queen. Yara demands that the Unsullied be allowed to put Jon to death. [[arya-stark|Arya]] threatens to cut Yara’s throat if Yara speaks of harming Jon again, and [[davos-seaworth|Davos]] calms the two women. When [[tyrion-lannister|Tyrion]] proposes [[bran-stark|Bran]] as king, Yara joins the others in giving her assent.',
      },
    ),
  ],
  'aeron-greyjoy': [
    inBooks(
      [55, 85],
      { it: 'Il sacerdote del Dio Abissale', en: 'The Drowned God’s priest' },
      {
        it: 'Quando [[theon-greyjoy|Theon]] sbarca a Lordsport non lo aspetta nessuna scorta, solo un cupo sacerdote del Dio Abissale: lo zio Aeron, un tempo uomo allegro, diventato devoto dopo essere quasi annegato in una tempesta. Aeron fa inginocchiare Theon nel fango e gli versa acqua di mare sul capo. Tiene segreti i motivi per cui [[balon-greyjoy|Balon]] ha chiamato i vassalli, e dice a Theon che è uno sciocco se crede che Balon lascerà mai le isole a uno Stark. A Pyke se ne va subito.',
        en: 'When [[theon-greyjoy|Theon]] lands at Lordsport, no escort is waiting, only a grim priest of the Drowned God: his uncle Aeron, once an easygoing man, made holy after he nearly drowned in a storm. Aeron has Theon kneel in the mud and pours seawater over his head. He keeps [[balon-greyjoy|Balon]]’s reasons for calling the banners secret, and tells Theon he is a fool if he thinks Balon will ever hand the isles to a Stark. At Pyke he leaves at once.',
      },
    ),
    inBooks(
      [55, 98],
      { it: 'Nel solario', en: 'In the solar' },
      {
        it: 'Aeron deve benedire la nuova nave lunga di [[theon-greyjoy|Theon]]. Dopo il banchetto a Pyke siede nel solario di [[balon-greyjoy|Balon]] con il fratello [[victarion-greyjoy|Victarion]], mentre Balon espone la guerra: [[asha-greyjoy|Asha]] prenderà Deepwood Motte e Victarion Moat Cailin. A Theon toccano otto navi per razziare la costa del Nord, e Aeron salperà con lui. Theon lo prende come un segno che il padre non si fida di lui.',
        en: 'Aeron is to bless [[theon-greyjoy|Theon]]’s new longship. After the feast at Pyke he sits in [[balon-greyjoy|Balon]]’s solar with his brother [[victarion-greyjoy|Victarion]] while Balon lays out the war: [[asha-greyjoy|Asha]] will take Deepwood Motte and Victarion Moat Cailin. Theon gets eight ships to raid the coast of the North, and Aeron is to sail with him. Theon takes it as a sign that his father does not trust him.',
      },
    ),
    inBooks(
      [55, 111],
      {
        it: 'Un’offerta al Dio Abissale',
        en: 'An offering to the Drowned God',
      },
      {
        it: 'Gli uomini di [[theon-greyjoy|Theon]] hanno sconfitto sulla Costa Pietrosa una banda di giovani lancieri del Nord e ne hanno catturato il capo, Benfred Tallhart. Aeron pretende che il prigioniero sia offerto al Dio Abissale, e Theon cede, anche se si rifiuta di occuparsene di persona. Benfred viene annegato. Theon intende lasciare ad Aeron sei navi per continuare a razziare la costa, mentre manda [[dagmer|Dagmer]] contro Piazza di Torrhen.',
        en: 'The men of [[theon-greyjoy|Theon]] have beaten a band of young northern lancers on the Stony Shore and taken their leader, Benfred Tallhart. Aeron insists that the captive be given to the Drowned God, and Theon gives in, though he will not see to it himself. Benfred is drowned. Theon means to leave Aeron six ships to go on raiding the coast while he sends [[dagmer|Dagmer]] against Torrhen’s Square.',
      },
    ),
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [55, 227],
      { it: 'Il profeta sulla spiaggia', en: 'The prophet on the beach' },
      {
        it: 'Su una spiaggia di Grande Wyk Aeron annega uomini per il Dio Abissale e poi li riporta in vita. Un Buonfratello viene a dirgli che il re, il fratello di Aeron, [[balon-greyjoy|Balon]], è morto. Ad Hammerhorn il maestro di lord Gorold Buonfratello dice ad Aeron che un altro dei fratelli di Aeron si è preso il trono delle Isole di Ferro, un uomo senza dio che Aeron odia. Aeron non vuole come sovrano né [[asha-greyjoy|Asha]], perché una donna non deve regnare sugli uomini di ferro, né [[theon-greyjoy|Theon]], debole e probabilmente morto: il re deve essere [[victarion-greyjoy|Victarion]]. Predicando a Pebbleton, Aeron trova la risposta: gli uomini di ferro sceglieranno il loro re con un’acclamazione di re, come ai vecchi tempi, e ogni capitano dovrà andare su Vecchia Wyk.',
        en: 'On a beach of Great Wyk, Aeron drowns men for the Drowned God and brings them back to life. A Goodbrother comes to tell him that the king, Aeron’s brother [[balon-greyjoy|Balon]], is dead. At Hammerhorn, Lord Gorold Goodbrother’s maester tells Aeron that another of Aeron’s brothers has taken the throne of the Iron Islands, a godless man whom Aeron hates. Aeron wants neither [[asha-greyjoy|Asha]] to rule, since a woman should not rule the ironborn, nor [[theon-greyjoy|Theon]], weak and probably dead: the king must be [[victarion-greyjoy|Victarion]]. Preaching at Pebbleton, Aeron finds the answer: the ironborn will choose their king at a kingsmoot, as in the old days, and every captain is to come to Old Wyk.',
      },
    ),
    inBooks(
      [55, 244],
      { it: 'Nessun uomo senza dio', en: 'No godless man' },
      {
        it: 'Aeron è il primo ad accogliere [[victarion-greyjoy|Victarion]] quando la Flotta di Ferro arriva a Vecchia Wyk per l’acclamazione di re, e quella sera siede accanto a Victarion al banchetto. Aeron vuole che sia Victarion a prendere il posto di [[balon-greyjoy|Balon]]. Quando arriva il loro fratello [[euron-greyjoy|Euron]], Aeron lo affronta: nessun uomo senza dio può sedere sul trono delle isole. Ma Euron intimidisce Aeron fino a farlo uscire dalla sala.',
        en: 'Aeron is the first to greet [[victarion-greyjoy|Victarion]] when the Iron Fleet reaches Old Wyk for the kingsmoot, and that night he sits at Victarion’s side at the feast. Aeron means to see Victarion take [[balon-greyjoy|Balon]]’s place. When their brother [[euron-greyjoy|Euron]] arrives, Aeron confronts him: no godless man may sit the throne of the islands. But Euron cows Aeron into leaving the hall.',
      },
    ),
    inBooks(
      [55, 245],
      { it: 'L’acclamazione di re', en: 'The kingsmoot' },
      {
        it: 'Pentito di essere fuggito davanti a [[euron-greyjoy|Euron]], all’alba Aeron fa suonare tamburi e corni ai suoi annegati per aprire l’acclamazione di re su Vecchia Wyk. Tre pretendenti parlano per primi e non convincono. [[victarion-greyjoy|Victarion]] chiede la benedizione di Aeron, e molti capitani gridano il nome di Victarion, finché [[asha-greyjoy|Asha]] offre pace con il Nord e terre, e riceve un grande sostegno. Mentre teme che vinca una donna, Aeron sente un enorme corno: uno degli uomini di Euron suona un corno del drago trovato tra le rovine di Valyria. Euron promette agli uomini di ferro tutto Westeros, conquistato con i draghi legati al corno, e dice di sapere dove trovarne tre. I capitani acclamano re Euron.',
        en: 'Berating himself for running from [[euron-greyjoy|Euron]], Aeron has his drowned men sound the drums and horns at dawn to open the kingsmoot on Old Wyk. Three claimants speak first and fail to win the captains. [[victarion-greyjoy|Victarion]] asks for Aeron’s blessing, and many captains shout Victarion’s name, until [[asha-greyjoy|Asha]] offers peace with the north and land, and wins great support. Fearing that a woman will win, Aeron hears a great horn: one of Euron’s men is sounding a dragon horn found in the ruins of Valyria. Euron promises the ironborn all of Westeros, won with dragons bound by the horn, and says he knows where three dragons are. The captains acclaim Euron king.',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [55, 298],
      { it: 'Una corona di legno', en: 'A driftwood crown' },
      {
        it: 'Aeron è il sacerdote del Dio Abissale che ha guidato il funerale di [[balon-greyjoy|Balon]], dove ha ricordato alla nipote [[asha-greyjoy|Yara]] che a scegliere il nuovo sovrano è l’acclamazione di re, non la volontà di Balon. Presiede l’acclamazione di re, ma non avanza pretese. Quando gli uomini di ferro scelgono suo fratello [[euron-greyjoy|Euron]], Aeron lo conduce in mare e lo annega recitando una preghiera, come vuole l’usanza. Euron viene trascinato a riva e, dopo qualche istante di tensione, torna a respirare, e Aeron gli posa sul capo una corona di legno portato dal mare. Andando con Euron e i capitani a cercare Yara e [[theon-greyjoy|Theon]], Aeron è il primo a far notare che sono fuggiti con le navi migliori delle Isole di Ferro.',
        en: 'Aeron is the priest of the Drowned God who has led [[balon-greyjoy|Balon]]’s funeral and told his niece [[asha-greyjoy|Yara]] there that the kingsmoot, not Balon’s wishes, chooses the next ruler. He hosts the kingsmoot but makes no claim. When the ironborn choose his brother [[euron-greyjoy|Euron]], Aeron leads him into the sea and drowns him, reciting a prayer, as custom demands. Euron is dragged ashore and, after a few tense moments, revives, and Aeron places a driftwood crown on his head. Going with Euron and the captains to find Yara and [[theon-greyjoy|Theon]], Aeron is the first to point out that they have fled on the best ships of the Iron Islands.',
      },
    ),
  ],
  'victarion-greyjoy': [
    inBooks(
      [13, 98],
      { it: 'Verso Moat Cailin', en: 'Toward Moat Cailin' },
      {
        it: 'Victarion Greyjoy, fratello minore di lord [[balon-greyjoy|Balon]], è un capitano instancabile e ligio al dovere. Ha prestato il suo timoniere al nipote [[theon-greyjoy|Theon]] per la nuova nave di Theon. Dopo il banchetto a Pyke siede nel solario di Balon con l’altro fratello, Aeron, mentre Balon espone la guerra. Victarion guiderà l’attacco principale, risalendo i fiumi fino a Moat Cailin, perché [[robb-stark|Robb Stark]] non possa tornare nel Nord, mentre [[asha-greyjoy|Asha]] prende Deepwood Motte.',
        en: 'Victarion Greyjoy, Lord [[balon-greyjoy|Balon]]’s younger brother, is a tireless and dutiful captain. He has lent his steersman to his nephew [[theon-greyjoy|Theon]] for Theon’s new ship. After the feast at Pyke he sits in Balon’s solar with their brother Aeron as Balon lays out the war. Victarion is to make the main thrust, up the rivers to Moat Cailin, so that [[robb-stark|Robb Stark]] cannot return to the North, while [[asha-greyjoy|Asha]] takes Deepwood Motte.',
      },
    ),
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [55, 244],
      {
        it: 'La Flotta di Ferro a Vecchia Wyk',
        en: 'The Iron Fleet at Old Wyk',
      },
      {
        it: 'Victarion lascia ad altri la difesa di Moat Cailin e porta la Flotta di Ferro a Vecchia Wyk per l’acclamazione di re, dove le sue navi bloccano la nave di [[euron-greyjoy|Euron]]. Il primo ad accogliere Victarion è [[aeron-greyjoy|Aeron]]. Al banchetto diversi capitani promettono la loro voce a Victarion, che consiglia alla nipote [[asha-greyjoy|Asha]] di non avanzare la pretesa di lei. Quando arriva Euron e per poco non scoppia una rissa tra Asha e uno degli uomini di Euron, Victarion ordina a Euron di andarsene. Fuori, Victarion racconta ad Asha perché [[balon-greyjoy|Balon]] esiliò Euron: Euron mise incinta la moglie di Victarion, e Balon proibì a Victarion di uccidere Euron. Poi Victarion uccise la moglie con le proprie mani. Asha si offre di rinunciare alla pretesa se Victarion la nominerà Primo Cavaliere; Victarion non ne vuole sapere.',
        en: 'Victarion leaves the defence of Moat Cailin to another and sails the Iron Fleet to Old Wyk for the kingsmoot, where his ships blockade [[euron-greyjoy|Euron]]’s ship. [[aeron-greyjoy|Aeron]] is the first to greet Victarion. At the feast several captains pledge their voices to Victarion, who advises his niece [[asha-greyjoy|Asha]] not to press her claim. When Euron arrives and a fight nearly breaks out between Asha and one of Euron’s men, Victarion demands that Euron leave. Outside, Victarion tells Asha why [[balon-greyjoy|Balon]] banished Euron: Euron got Victarion’s wife with child, and Balon forbade Victarion to kill Euron. Later Victarion killed his wife with his own hands. Asha offers to set aside her claim if Victarion names her his Hand; Victarion is not receptive.',
      },
    ),
    inBooks(
      [55, 245],
      { it: 'La pretesa di Victarion', en: 'Victarion’s claim' },
      {
        it: 'All’acclamazione di re su Vecchia Wyk, Victarion si fa avanti e chiede la benedizione del fratello [[aeron-greyjoy|Aeron]]. Il discorso di Victarion è breve: continuerà il regno del fratello [[balon-greyjoy|Balon]]. I doni di Victarion sono generosi, e molti capitani gridano il nome di Victarion, finché la nipote [[asha-greyjoy|Asha]] interrompe le grida e conquista un grande sostegno offrendo la pace. Poi suona un corno, e l’altro fratello di Victarion, [[euron-greyjoy|Euron]], promette agli uomini di ferro i draghi e tutto Westeros. I capitani acclamano re Euron.',
        en: 'At the kingsmoot on Old Wyk, Victarion steps forward and asks for the blessing of his brother [[aeron-greyjoy|Aeron]]. Victarion’s speech is short: he will go on with the rule of their brother [[balon-greyjoy|Balon]]. Victarion’s gifts are generous, and many captains shout Victarion’s name, until his niece [[asha-greyjoy|Asha]] interrupts the shouts and wins great support with an offer of peace. Then a horn sounds, and Victarion’s other brother, [[euron-greyjoy|Euron]], promises the ironborn dragons and all of Westeros. The captains acclaim Euron king.',
      },
    ),
    inBooks(
      [55, 255],
      { it: 'Una sposa per Euron', en: 'A bride for Euron' },
      {
        it: 'Victarion comanda la flotta degli uomini di ferro che prende le Isole Scudo, alla foce del Mander, ma gli uomini acclamano re [[euron-greyjoy|Euron]] per l’attacco. Victarion viene ferito a una mano nei combattimenti, e una donna che Euron ha dato a Victarion cura la mano ferita. Victarion ricorda la promessa di [[aeron-greyjoy|Aeron]] di trovare un modo per togliere il trono a Euron, e lord Baelor Blacktyde, che Victarion ha aiutato a catturare e che ha pagato con la vita il rifiuto di riconoscere Euron. In privato Euron promette a Victarion il trono delle Isole di Ferro se Victarion porterà la Flotta di Ferro nella Baia degli Schiavisti e tornerà con [[daenerys-targaryen|Daenerys]], che Euron vuole sposare. Victarion accetta, pensando che prenderà la sposa di Euron come Euron ha preso la moglie di Victarion.',
        en: 'Victarion commands the ironborn fleet that takes the Shield Islands, at the mouth of the Mander, but the men cheer King [[euron-greyjoy|Euron]] for the attack. Victarion’s hand is wounded in the fighting, and a woman Euron gave Victarion tends it. Victarion remembers [[aeron-greyjoy|Aeron]]’s promise to find a way to remove Euron from the throne, and Lord Baelor Blacktyde, whom Victarion helped capture and who paid with his life for refusing Euron. In private, Euron promises Victarion the throne of the Iron Islands if Victarion sails the Iron Fleet to Slaver’s Bay and brings back [[daenerys-targaryen|Daenerys]], whom Euron means to marry. Victarion agrees, thinking that he will take Euron’s bride as Euron took Victarion’s wife.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    inBooks(
      [57, 328, 'a-priest-from-the-sea'],
      { it: 'Un sacerdote dal mare', en: 'A priest from the sea' },
      {
        it: 'Victarion è all’ancora al largo dell’Isola dei Cedri, fuori dalla Baia degli Schiavisti. Re [[euron-greyjoy|Euron]] lo ha mandato con la Flotta di Ferro a portargli [[daenerys-targaryen|Daenerys]], ma Victarion intende prenderla in moglie lui stesso. La mano dello scudo, ferita nella presa delle Isole Scudo, suppura, e il suo maestro non riesce a guarirla. Viene a sapere che una grande flotta di Volantis naviga verso Meereen, mentre della sua si è ricongiunta solo la metà. Una delle sue navi porta a bordo [[moqorro|Moqorro]], un sacerdote rosso caduto in mare da un’altra nave, che dice che senza il suo aiuto Victarion morirà. Moqorro lo guarisce, e Victarion fa uccidere il maestro e fa rotta su Meereen.',
        en: 'Victarion has anchored off the Isle of Cedars, outside Slaver’s Bay. King [[euron-greyjoy|Euron]] sent him with the Iron Fleet to bring [[daenerys-targaryen|Daenerys]] to him, but Victarion means to take her to wife himself. His shield hand, wounded in the taking of the Shield Islands, is festering, and his maester cannot heal it. He learns that a great fleet from Volantis is sailing for Meereen, while only half of his own has come back together. One of his ships brings in [[moqorro|Moqorro]], a red priest swept overboard from another ship, who says that without his help Victarion will die. Moqorro heals him, and Victarion has the maester killed and makes for Meereen.',
      },
    ),
    inBooks(
      [59, 335],
      { it: 'Il corno di drago', en: 'The dragon horn' },
      {
        it: 'Il braccio di Victarion, bruciato dalla cura di [[moqorro|Moqorro]], ora è più forte che mai, e lui insiste, nonostante l’inquietudine della ciurma, che il dio rosso li aiuterà. Guidata dalle profezie di Moqorro, la Flotta di Ferro cattura lungo la rotta una serie di navi, fino a contarne sessanta. Victarion brucia sette schiave da letto come offerta al Dio Abissale e al dio rosso, e si leva un vento favorevole. Quella notte Moqorro legge i glifi sul corno che [[euron-greyjoy|Euron]] ha dato a Victarion: nessun mortale può suonarlo e vivere.',
        en: 'Victarion’s arm, burned by [[moqorro|Moqorro]]’s cure, is now stronger than ever, and he insists, against his crew’s unease, that the red god will help them. Guided by Moqorro’s prophecies, the Iron Fleet takes a string of ships on its way, until it numbers sixty. Victarion burns seven bed slaves as an offering to the Drowned God and to the red god, and a fair wind rises. That night Moqorro reads the glyphs on the horn that [[euron-greyjoy|Euron]] gave Victarion: no mortal can blow it and live.',
      },
    ),
  ],
  'dagmer': [
    onScreen(
      [15, 111],
      { it: 'Il primo ufficiale', en: 'The first mate' },
      {
        it: 'A Lordsport Dagmer si presenta a [[theon-greyjoy|Theon]] come primo ufficiale della sua nave. La ciurma non lo rispetterà, dice, finché Theon non si sarà messo alla prova, e gli uomini di ferro non si limitano a eseguire gli ordini. Theon è stato mandato a razziare i villaggi di pescatori della Costa Pietrosa, e chiede come potrebbe dimostrare qualcosa così. Puntano più in alto: Piazza di Torrhen, la sede di Casa Tallhart, vicino alla costa. Theon capisce che prenderla attirerebbe uomini fuori da Grande Inverno.',
        en: 'Dagmer introduces himself to [[theon-greyjoy|Theon]] at Lordsport as the first mate of Theon’s ship. The crew will not respect Theon, he says, until he proves himself, and the ironborn do not simply follow orders. Theon has been sent to raid fishing villages on the Stony Shore, and asks how that could prove anything. They settle on something bigger: Torrhen’s Square, the seat of House Tallhart, near the coast. Theon sees that taking it would draw men out of Winterfell.',
      },
    ),
    inBooks(
      [15, 111],
      { it: 'Il miglior uomo di Balon', en: 'Balon’s best man' },
      {
        it: 'Dagmer è rimasto a guardia delle navi mentre [[theon-greyjoy|Theon]] sconfiggeva i lancieri del Nord sulla Costa Pietrosa. A bordo della Foamdrinker Dagmer dice di essere sempre stato il miglior uomo di lord [[balon-greyjoy|Balon]], e Theon fa leva sul suo orgoglio lusingandolo. Spiega a Theon che, morti i suoi fratelli, Balon ha imparato a contare su [[asha-greyjoy|Asha]], che non lo ha mai deluso. Poi Theon gli svela il piano: marciare su Piazza di Torrhen senza nascondersi e costruire macchine d’assedio. [[rodrik-cassel|Ser Rodrik]] uscirà da Grande Inverno per soccorrerla. Ma non è Piazza di Torrhen che Theon vuole prendere.',
        en: 'Dagmer stayed with the ships while [[theon-greyjoy|Theon]] beat the northern lancers on the Stony Shore. Aboard Foamdrinker Dagmer says he has always been Lord [[balon-greyjoy|Balon]]’s best man, and Theon plays on that pride with flattery. He tells Theon that with his brothers dead Balon learned to rely on [[asha-greyjoy|Asha]], who has never failed him. Then Theon gives him his plan: march on Torrhen’s Square without hiding, and build siege engines. Ser [[rodrik-cassel|Rodrik]] will ride from Winterfell to its aid. It is not Torrhen’s Square that Theon means to take.',
      },
    ),
    onScreen(
      [16, 120],
      { it: 'Davanti alla ciurma', en: 'Before the crew' },
      {
        it: 'La finta di [[theon-greyjoy|Theon]] su Piazza di Torrhen ha attirato via la guarnigione, e gli uomini di ferro prendono Grande Inverno. Quando [[rodrik-cassel|ser Rodrik Cassel]], catturato mentre tornava, sputa in faccia a Theon, Theon vorrebbe gettarlo in una cella. Dagmer insiste: Rodrik deve pagare il prezzo del ferro, o gli uomini perderanno ogni rispetto per Theon. Theon cede e cala la spada di persona, e gli servono più colpi e un calcio per finire.',
        en: 'The feint of [[theon-greyjoy|Theon]] at Torrhen’s Square has drawn the garrison away, and the ironborn take Winterfell. When Ser [[rodrik-cassel|Rodrik Cassel]] is caught on his way back and spits in Theon’s face, Theon means to throw him in a cell. Dagmer insists that Rodrik must pay the iron price, or the men will lose all respect for Theon. Theon gives in and swings the sword himself, and needs several blows and a kick to finish.',
      },
    ),
    onScreen(
      [17, 124],
      { it: 'I cani perdono la traccia', en: 'The hounds lose the scent' },
      {
        it: 'Quando [[osha|Osha]] fugge con i ragazzi Stark, Dagmer guarda con approvazione [[theon-greyjoy|Theon]] che picchia l’uomo di ferro che ha dato la colpa a Theon. Va a caccia con Theon e i cani. In una fattoria il pastore giura di non aver visto nessuno, ma Dagmer trova gusci di noce rotti, che a [[rickon-stark|Rickon]] piacciono tanto: i ragazzi sono passati di lì. I cani perdono la traccia. Theon torna a Grande Inverno con due corpi bruciati di bambini e dice che sono [[bran-stark|Bran]] e Rickon.',
        en: 'When [[osha|Osha]] escapes with the Stark boys, Dagmer watches with approval as [[theon-greyjoy|Theon]] beats the ironman who blamed Theon for it. He rides with Theon and the hounds on the hunt. At a shepherd’s farm the farmer swears he has seen no one, but Dagmer finds cracked walnut shells, which [[rickon-stark|Rickon]] loves, so the boys have been there. The hounds lose the scent. Theon returns to Winterfell with two burned bodies of children and says they are [[bran-stark|Bran]] and Rickon.',
      },
    ),
    onScreen(
      [18, 130],
      { it: 'Il silenzio del pastore', en: 'The farmer’s silence' },
      {
        it: 'Dagmer ha ucciso due ragazzi orfani della fattoria del pastore, e [[theon-greyjoy|Theon]] ne ha esposto i corpi bruciati facendoli passare per [[bran-stark|Bran]] e [[rickon-stark|Rickon]]. Ora Theon, preso dal rimorso, gli dà dell’oro per il pastore, per ripagarlo del suo dolore. Dagmer risponde che non serve: dopo i ragazzi, ha ucciso anche il pastore e sua moglie. La sorella di Theon, [[asha-greyjoy|Yara]], arriva con venti uomini soltanto e lo esorta a lasciare Grande Inverno, ma Theon rifiuta.',
        en: 'Dagmer killed two orphan boys from the shepherd’s farm, and [[theon-greyjoy|Theon]] showed their burned bodies as [[bran-stark|Bran]] and [[rickon-stark|Rickon]]. Now Theon, feeling some guilt, gives him gold for the shepherd, to pay him for his grief. Dagmer says there is no need: after the boys, he killed the shepherd and his wife too. Theon’s sister [[asha-greyjoy|Yara]] arrives with only twenty men and urges him to leave Winterfell, but he refuses.',
      },
    ),
    inBooks(
      [18, 130],
      {
        it: 'La sconfitta a Piazza di Torrhen',
        en: 'Defeat at Torrhen’s Square',
      },
      {
        it: 'Con l’assedio di Piazza di Torrhen Dagmer ha attirato [[rodrik-cassel|ser Rodrik]] fuori da Grande Inverno, come voleva [[theon-greyjoy|Theon]]. Ora Theon dice alla sorella [[asha-greyjoy|Asha]] che Dagmer ha perso lo scontro. Asha non è sorpresa: sa già che Dagmer sta riportando i superstiti verso la costa, e Theon capisce che lei è informata meglio di lui. Leobald Tallhart si è unito a Rodrik, e gli uomini del Nord si radunano contro Grande Inverno.',
        en: 'With his siege of Torrhen’s Square, Dagmer drew Ser [[rodrik-cassel|Rodrik]] out of Winterfell, as [[theon-greyjoy|Theon]] planned. Now Theon tells his sister [[asha-greyjoy|Asha]] that Dagmer has lost the fight there. Asha is not surprised: she already knows that Dagmer is leading the survivors back to the coast, and Theon sees that she is better informed than he is. Leobald Tallhart has joined Rodrik, and the northmen are gathering against Winterfell.',
      },
    ),
    onScreen(
      [20, 140],
      { it: 'Il colpo alle spalle', en: 'The blow from behind' },
      {
        it: 'Grande Inverno è assediato dagli uomini del Nord al comando del figlio bastardo di [[roose-bolton|Roose Bolton]], e a [[theon-greyjoy|Theon]] restano venti uomini. Quando Theon finisce un discorso infiammato per chiamarli all’ultima battaglia, Dagmer lo stende con un colpo: gli uomini di ferro vogliono consegnarlo agli assedianti e tornare a casa. Dagmer dice che il discorso gli è piaciuto. Quando il maestro [[luwin|Luwin]] cerca di fermarli, Dagmer lo trafigge con una lancia, e gli uomini trascinano via Theon con un sacco sulla testa.',
        en: 'Winterfell is besieged by northmen under the bastard son of [[roose-bolton|Roose Bolton]], and [[theon-greyjoy|Theon]] has twenty men left. When Theon finishes a rousing speech to rally them for a last fight, Dagmer knocks him out cold: the ironborn mean to hand him over to the besiegers and go home. Dagmer says he admired the speech. When Maester [[luwin|Luwin]] tries to stop them, Dagmer stabs him with a spear, and the men drag Theon away with a sack over his head.',
      },
    ),
    onScreen(
      [30, 344],
      { it: 'Un salvacondotto', en: 'Safe passage' },
      {
        it: 'Dagmer aveva tramortito [[theon-greyjoy|Theon]], e gli uomini di ferro lo avevano consegnato agli assedianti di Grande Inverno. Una lettera del bastardo di lord Bolton, [[ramsay-snow|Ramsay Snow]], racconta ora a [[balon-greyjoy|Balon]], a Pyke, che fine hanno fatto Dagmer e i suoi uomini. Si erano arresi in cambio di un salvacondotto, e Ramsay li ha fatti scuoiare vivi. Gli uomini di ferro rimasti nel Nord hanno tempo fino alla luna piena per andarsene, avverte la lettera, o faranno la stessa fine.',
        en: 'Dagmer had knocked [[theon-greyjoy|Theon]] out, and the ironborn had handed him over to the men besieging Winterfell. A letter from Lord Bolton’s bastard, [[ramsay-snow|Ramsay Snow]], now tells [[balon-greyjoy|Balon]] at Pyke what became of Dagmer and his men. They surrendered on a promise of safe passage, and Ramsay had them flayed alive. The ironborn still in the North have until the full moon to leave, the letter warns, or they will be flayed the same way.',
      },
    ),
  ],
  'black-lorren': [
    inBooks(
      [17, 124],
      { it: 'La Porta del Cacciatore', en: 'The Hunter’s Gate' },
      {
        it: 'Lorren il Nero è uno degli uomini di ferro che tengono Grande Inverno con [[theon-greyjoy|Theon]], e si dice che sia tra i migliori combattenti delle isole. La notte in cui [[bran-stark|Bran]] e [[rickon-stark|Rickon]] spariscono, lui e Urzen mostrano a Theon le due guardie uccise alla Porta del Cacciatore. Su una Theon riconosce il lavoro dei meta-lupi, e intuisce che l’altra l’ha uccisa [[osha|Osha]], aiutata da qualcuno che ha liberato i lupi.',
        en: 'Black Lorren is one of the ironborn who hold Winterfell with [[theon-greyjoy|Theon]], and is said to be among the best fighters of the isles. On the night [[bran-stark|Bran]] and [[rickon-stark|Rickon]] vanish, he and Urzen show Theon the two guards killed at the Hunter’s Gate. On one Theon sees the work of the direwolves, and he guesses that [[osha|Osha]] killed the other, with help from someone who freed the wolves.',
      },
    ),
    inBooks(
      [20, 140],
      { it: 'Il cappio sulle mura', en: 'The noose on the wall' },
      {
        it: 'Quando [[theon-greyjoy|Theon]] offre ai suoi uomini di ferro la scelta tra lasciarlo e morire al suo fianco, Lorren il Nero segue [[wex-pyke|Wex]] dalla parte di Theon. Gli consiglia di passare a fil di spada la gente del castello prima che si rivolti contro gli uomini di ferro durante i combattimenti. Theon ha un altro compito per lui: durante il colloquio con [[rodrik-cassel|ser Rodrik Cassel]], Lorren mostra sulle mura Beth, la figlia di Rodrik, con un cappio al collo.',
        en: 'When [[theon-greyjoy|Theon]] offers his ironborn the choice of leaving him or dying beside him, Black Lorren follows [[wex-pyke|Wex]] over to Theon’s side. He counsels Theon to put the castle folk to the sword before they turn on the ironborn in the fighting. Theon has another task for him: during the parley with Ser [[rodrik-cassel|Rodrik Cassel]], Lorren shows Rodrik’s daughter Beth on the walls with a noose around her neck.',
      },
    ),
    inBooks(
      [20, 143],
      { it: 'Tra i morti', en: 'Among the dead' },
      {
        it: 'Lorren il Nero era rimasto accanto a [[theon-greyjoy|Theon]] quando gli altri uomini di ferro avevano lasciato Grande Inverno. Gli uomini di Forte Terrore sono arrivati come falsi amici, hanno preso il castello e gli hanno dato fuoco. Giorni dopo, quando [[bran-stark|Bran]] e i suoi compagni risalgono dalle cripte, trovano tra le rovine diversi uomini di ferro di Theon morti, insieme a uomini con lo stemma di Forte Terrore. Il corpo di Lorren il Nero è uno di quelli.',
        en: 'Black Lorren stayed beside [[theon-greyjoy|Theon]] when the other ironborn left Winterfell. Men from the Dreadfort came as false friends, took the castle and burned it. Days later, when [[bran-stark|Bran]] and his companions come up from the crypts, they find several of Theon’s ironmen dead among the ruins, along with men bearing the Dreadfort’s badge. Black Lorren’s body is one of them.',
      },
    ),
  ],
  'wex-pyke': [
    inBooks(
      [13, 98],
      { it: 'Lo scudiero', en: 'The squire' },
      {
        it: 'Wex Pyke è lo scudiero di [[theon-greyjoy|Theon]]: Theon lo ha preso con sé come parte del prezzo del suo cavallo da guerra, Smiler. A Lordsport Wex sella il cavallo alla locanda, e Theon cavalca fino a Pyke con una donna che si fa chiamare Esgred. Al castello si scopre che è sua sorella [[asha-greyjoy|Asha]]. Theon sorprende Wex a ghignare e sfoga su di lui la sua rabbia.',
        en: 'Wex Pyke is [[theon-greyjoy|Theon]]’s squire: Theon took him on as part of the price of his warhorse, Smiler. At Lordsport Wex saddles the horse at the inn, and Theon rides to Pyke with a woman called Esgred. At the castle she turns out to be his sister [[asha-greyjoy|Asha]]. Theon catches Wex smirking at him and takes his anger out on the boy.',
      },
    ),
    inBooks(
      [17, 124],
      { it: 'Solo impronte di lupo', en: 'Only pawprints' },
      {
        it: 'A Grande Inverno Wex dorme accanto al letto di [[theon-greyjoy|Theon]]. Nella notte Theon lo manda a controllare [[bran-stark|Bran]] e [[rickon-stark|Rickon]], e Wex torna con la notizia che i due ragazzi sono spariti. Partecipa alla caccia. A un torrente in piena, dove i cani perdono la traccia, è lui ad accorgersi che sulla riva ci sono solo impronte di zampe e nessuna orma umana: i lupi sono entrati in acqua da soli.',
        en: 'Wex sleeps by [[theon-greyjoy|Theon]]’s bed at Winterfell. In the night Theon sends him to check on [[bran-stark|Bran]] and [[rickon-stark|Rickon]], and Wex comes back with the news that both boys are gone. He rides on the hunt for them. At a swollen brook, where the dogs lose the scent, Wex is the one who sees that the bank shows only pawprints and no prints of men: the wolves went into the water alone.',
      },
    ),
    inBooks(
      [20, 140],
      { it: 'Il primo a farsi avanti', en: 'The first to step forward' },
      {
        it: 'Con gli uomini del Nord ammassati fuori da Grande Inverno, [[theon-greyjoy|Theon]] raduna i suoi uomini di ferro nel cortile e offre loro una scelta: lasciarlo o morire al suo fianco. Nessuno risponde, finché Wex non passa dalla parte di Theon. [[black-lorren|Lorren il Nero]] e altri lo seguono, mentre gli altri lasciano il castello. Poco dopo gli uomini di Forte Terrore prendono Grande Inverno e lo danno alle fiamme.',
        en: 'With the northmen massing outside Winterfell, [[theon-greyjoy|Theon]] assembles his ironborn in the yard and offers them a choice: leave him, or die beside him. No one answers until Wex steps over to Theon’s side. [[black-lorren|Black Lorren]] and others follow him, while the rest leave the castle. Soon after, men from the Dreadfort take Winterfell and put it to the torch.',
      },
    ),
    // The sixth stage, the North (#1974).
    inBooks(
      [60, 301],
      { it: 'Il pugnale sulla mappa', en: 'The dagger on the map' },
      {
        it: 'A Porto Bianco lord [[wyman-manderly|Wyman Manderly]] fa chiamare Wex, lo scudiero muto di [[theon-greyjoy|Theon]], perché incontri [[davos-seaworth|Davos]]. Wex è sopravvissuto al sacco di Grande Inverno nascondendosi nel parco degli dèi, e mostra loro ciò che ha visto: [[ramsay-snow|Ramsay]] ha ucciso [[rodrik-cassel|Rodrik Cassel]], e sei persone sono sopravvissute, tra cui due figli di Eddard Stark. Quattro sono andate a nord e due da un’altra parte. Quando Wyman gli chiede dove siano andate, Wex lancia un pugnale sul punto della mappa.',
        en: 'At White Harbor, Lord [[wyman-manderly|Wyman Manderly]] summons Wex, the mute squire of [[theon-greyjoy|Theon]], to meet [[davos-seaworth|Davos]]. Wex survived the sack of Winterfell by hiding in the godswood, and he shows them what he saw: [[ramsay-snow|Ramsay]] murdered [[rodrik-cassel|Rodrik Cassel]], and six people survived, two of them sons of Eddard Stark. Four went north and two another way. When Wyman asks where they went, Wex throws a dagger at the spot on the map.',
      },
    ),
  ],
  'farlen': [
    inBooks(
      [16, 124],
      { it: 'I lupi sbagliati', en: 'The wrong wolves' },
      {
        it: 'Farlen è il maestro dei canili di Grande Inverno. Quando una volta [[bran-stark|Bran]] gli ha chiesto perché i meta-lupi ululano, Farlen gli ha risposto che lo fanno per la libertà. Dopo la fuga di Bran e di [[rickon-stark|Rickon]], [[theon-greyjoy|Theon]] porta lui e i suoi cani a caccia. Davanti ai resti di un alce ucciso dai lupi, Theon chiede se i cani possano seguire le tracce dei lupi sbagliati. Farlen risponde di no. A un torrente la traccia si perde, e il gruppo di Farlen, mandato a valle, non trova nulla.',
        en: 'Farlen is the kennelmaster of Winterfell. When [[bran-stark|Bran]] once asked why the direwolves howl, Farlen told him it was for freedom. After Bran and [[rickon-stark|Rickon]] escape, [[theon-greyjoy|Theon]] takes him and his dogs on the hunt. Over the remains of an elk the wolves killed, Theon asks if the dogs could be on the wrong wolves’ trail. Farlen says they could not. At a brook the scent is lost, and Farlen’s search party, sent downstream, finds nothing.',
      },
    ),
    inBooks(
      [18, 130],
      { it: 'Quattro colpi', en: 'Four blows' },
      {
        it: 'Farlen è morto. Reek ha ucciso tre uomini di ferro di [[theon-greyjoy|Theon]], con il permesso di Theon, perché non potessero raccontare ciò che era accaduto al mulino. Theon aveva bisogno di un colpevole per quelle morti, e ha scelto Farlen. Ha decapitato di persona il maestro dei canili, come avrebbe fatto [[eddard-stark|lord Eddard]], e gli sono serviti quattro colpi. Nell’incubo di Theon, Farlen siede tra i morti.',
        en: 'Farlen is dead. Reek killed three of [[theon-greyjoy|Theon]]’s ironborn, with Theon’s leave, so that they could not tell what happened at the mill. Theon needed someone to blame for their deaths, and he chose Farlen. He beheaded the kennelmaster himself, as Lord [[eddard-stark|Eddard]] would have done, and it took him four blows. In Theon’s nightmare, Farlen sits among the dead.',
      },
    ),
  ],
  'meera-reed': [
    inBooks(
      [22, 95],
      { it: 'Il giuramento dei crannogmen', en: 'The oath of the crannogmen' },
      {
        it: 'Meera Reed e il fratello minore [[jojen-reed|Jojen]] arrivano a Grande Inverno durante la festa del raccolto: sono i figli di Howland Reed, dell’Incollatura, amico di [[eddard-stark|lord Eddard]]. Meera è armata di rete, coltello di bronzo e fiocina da rane. In ginocchio davanti a [[bran-stark|Bran]], i due giurano agli Stark il giuramento del padre, per la terra e per l’acqua, per il bronzo e per il ferro, per il ghiaccio e per il fuoco. Meera offre in dono pesce, rane e volatili, e Bran arrossisce quando lei lo sorprende a fissarla.',
        en: 'Meera Reed and her younger brother [[jojen-reed|Jojen]] come to Winterfell during the harvest feast: they are the children of Howland Reed, of the Neck, a friend of Lord [[eddard-stark|Eddard]]. Meera is armed with a net, a bronze knife and a frog spear. Kneeling before [[bran-stark|Bran]], the two swear their father’s oath to the Starks, by earth and water, by bronze and iron, by ice and fire. Meera offers gifts of fish, frog and fowl, and Bran blushes when she catches him staring.',
      },
    ),
    inBooks(
      [22, 102],
      { it: 'La rete', en: 'The net' },
      {
        it: 'Nel parco degli dei Meera si allena contro [[summer-direwolf|Estate]] e lo intrappola nella sua rete, poi racconta a [[bran-stark|Bran]] che a combattere così le ha insegnato il padre. Rivela che il fratello [[jojen-reed|Jojen]] ha la vista verde: sogna cose che non sono ancora accadute. Quando Estate ringhia alle domande di Jojen, Meera si mette in mezzo e dice a Bran che il lupo sente la paura di Bran. Quando attacca anche [[shaggydog|Cagnaccio]], Meera segue Jojen su un albero. Al tramonto porta a Bran un altro sogno di Jojen.',
        en: 'In the godswood Meera spars with [[summer-direwolf|Summer]] and catches him in her net, then tells [[bran-stark|Bran]] that her father taught her to fight that way. She reveals that her brother [[jojen-reed|Jojen]] has the greensight: he dreams of things that have not happened yet. When Summer growls at Jojen’s questions, Meera steps between them and tells Bran that the wolf feels his fear. When [[shaggydog|Shaggydog]] attacks too, she follows Jojen up a tree. At dusk she brings Bran another of Jojen’s dreams.',
      },
    ),
    inBooks(
      [22, 109],
      { it: 'Contro il destino', en: 'Fighting fate' },
      {
        it: '[[jojen-reed|Jojen]] ha sognato il mare che inonda Grande Inverno e tre uomini del castello annegati, e nessuno ascolta gli avvertimenti di [[bran-stark|Bran]]. Meera sostiene che una profezia si possa cambiare, e si arrabbia con il fratello quando lui dice che ciò che vede si avvera sempre. Dice a Bran che deve lottare contro il suo destino. Quando Jojen racconta un altro sogno, con Bran e [[rickon-stark|Rickon]] morti ai piedi del prigioniero Reek, Meera si offre di scendere nelle segrete e uccidere Reek con le sue mani. Jojen dice che non ci riuscirebbe.',
        en: '[[jojen-reed|Jojen]] has dreamed of the sea flooding Winterfell and of three men of the castle drowned, and [[bran-stark|Bran]]’s warnings go unheeded. Meera argues that a prophecy can be changed, and grows angry with her brother when he says that what he sees always comes true. She tells Bran he should fight his fate. When Jojen tells of another dream, with Bran and [[rickon-stark|Rickon]] dead at the feet of the prisoner Reek, Meera offers to go down to the dungeons and kill Reek herself. Jojen says she would fail.',
      },
    ),
    inBooks(
      [22, 143],
      { it: 'Fuori dalle cripte', en: 'Out of the crypts' },
      {
        it: 'Meera e [[jojen-reed|Jojen]] sono scappati da Grande Inverno con [[bran-stark|Bran]] mentre lo tenevano gli uomini di ferro. I meta-lupi sono stati mandati avanti per sviare la caccia, e gli altri sono tornati indietro a nascondersi nelle cripte. Dopo il saccheggio Meera prende dalla tomba di lord Rickard Stark la sua spada, e risalgono trovando il castello in cenere. Dopo gli ultimi consigli del maestro [[luwin|Luwin]], si decide che Meera e Jojen andranno a nord con Bran, [[hodor|Hodor]] ed [[summer-direwolf|Estate]].',
        en: 'Meera and [[jojen-reed|Jojen]] slipped out of Winterfell with [[bran-stark|Bran]] while the ironborn held it. The direwolves were sent on ahead to lead the hunt astray, and the others doubled back to hide in the crypts. After the sack Meera takes Lord Rickard Stark’s sword from his tomb, and they come up to find the castle in ashes. After Maester [[luwin|Luwin]]’s last counsel, it is decided that Meera and Jojen will go north with Bran, [[hodor|Hodor]] and [[summer-direwolf|Summer]].',
      },
    ),
    onScreen(
      [22, 153],
      { it: 'Un coltello alla gola', en: 'A knife at her throat' },
      {
        it: 'Il fratello di Meera, [[jojen-reed|Jojen]], entra disarmato nell’accampamento del gruppo di [[bran-stark|Bran]]. Quando [[osha|Osha]] gli arriva alle spalle con una lancia appuntita, Meera la sorprende e le punta un coltello alla gola. Jojen presenta la ragazza come sua sorella, Meera Reed. Casa Reed è fedele agli Stark, e i due cercavano Bran e [[rickon-stark|Rickon]] per proteggerli. Proseguono verso nord con il gruppo, e Osha non si fida di loro.',
        en: 'Meera’s brother [[jojen-reed|Jojen]] walks unarmed into the camp of [[bran-stark|Bran]]’s party. When [[osha|Osha]] comes up behind him with a sharpened spear, Meera surprises her and puts a knife to her throat. Jojen introduces the girl as his sister, Meera Reed. House Reed is loyal to the Starks, and the two have been searching for Bran and [[rickon-stark|Rickon]] to protect them. They go on north with the party, and Osha does not trust them.',
      },
    ),
    onScreen(
      [30, 200],
      { it: 'Dal pozzo', en: 'Out of the well' },
      {
        it: 'Al Forte della Notte abbandonato, Meera dice a [[bran-stark|Bran]], al fratello [[jojen-reed|Jojen]] e a [[hodor|Hodor]] che possono entrare senza pericolo. Nella notte Bran li sveglia mentre qualcosa di grosso esce dal pozzo del castello. Meera lo attacca e lo sopraffà: è [[samwell-tarly|Sam]] dei Guardiani della notte, con [[gilly|Gilly]]. Sam mostra loro il passaggio attraverso la Barriera e dà loro il suo vetro di drago, e Meera passa oltre la Barriera con Bran, Jojen e Hodor.',
        en: 'At the abandoned Nightfort, Meera tells [[bran-stark|Bran]], her brother [[jojen-reed|Jojen]] and [[hodor|Hodor]] that it is safe to enter. In the night Bran wakes them as something large climbs out of the castle’s well. Meera attacks and overpowers it: it is [[samwell-tarly|Sam]] of the Night’s Watch, with [[gilly|Gilly]]. Sam shows them the way through the Wall and gives them his dragonglass, and Meera goes beyond the Wall with Bran, Jojen and Hodor.',
      },
    ),
    inBooks(
      [22, 153],
      { it: 'Rane e trote', en: 'Frogs and trout' },
      {
        it: 'Meera torna dalla caccia con rane e trote, e fa aiutare [[bran-stark|Bran]] a prepararle. Lungo la strada verso nord si sono tenuti lontani dalla gente, per paura che Bran venga visto dagli uomini di ferro o da quelli dei Bolton. Il fratello [[jojen-reed|Jojen]] dice che è ora di lasciare la vecchia torre di guardia dove si riposano e di proseguire verso la Barriera, perché Bran trovi il corvo con tre occhi al di là. Meera preferirebbe restare, ma Bran chiede di andare dal corvo.',
        en: 'Meera comes back from hunting with frogs and trout, and sets [[bran-stark|Bran]] to help her prepare them. On the road north they have kept away from people, for fear that Bran is seen by ironmen or Bolton men. Her brother [[jojen-reed|Jojen]] says it is time to leave the old watchtower where they are resting and go on to the Wall, so that Bran can find the three-eyed crow beyond it. Meera would rather they stay, but Bran asks to go to the crow.',
      },
    ),
    inBooks(
      [24, 168],
      {
        it: 'Il Cavaliere dell’Albero che Ride',
        en: 'The Knight of the Laughing Tree',
      },
      {
        it: 'In viaggio verso nord tra le montagne, Meera racconta a [[bran-stark|Bran]] una storia dell’anno della falsa primavera, senza fare nomi. Un piccolo crannogman, di ritorno a casa, si fermò a un grande torneo, dove tre scudieri lo schernirono e lo gettarono a terra finché una lupa non lo salvò. Rifiutò l’armatura offerta da un cucciolo, ma il giorno dopo un cavaliere misterioso, il Cavaliere dell’Albero che Ride, sconfisse i tre cavalieri i cui scudieri lo avevano offeso, chiese loro soltanto di insegnare l’onore ai loro scudieri, e scomparve. Quello che venne dopo, dice Meera, è una storia più triste. Bran non l’ha mai sentita, e i Reed se ne stupiscono.',
        en: 'On the way north through the mountains, Meera tells [[bran-stark|Bran]] a tale of the year of the false spring, naming no names. A little crannogman, on his way home, stopped at a great tourney, where three squires mocked him and knocked him down until a she-wolf rescued him. He refused a pup’s offer of armour, but the next day a mystery knight, the Knight of the Laughing Tree, beat the three knights whose squires had wronged him, asked them only to teach their squires honour, and vanished. What came next, Meera says, is a sadder tale. Bran has never heard it, and the Reeds are surprised.',
      },
    ),
    onScreen(
      [40, 344],
      { it: 'La bambina della grotta', en: 'The girl at the cave' },
      {
        it: 'Meera implora [[jojen-reed|Jojen]], malato e allo stremo, di andare avanti, mentre [[bran-stark|Bran]] trova l’albero del cuore che ha visto nelle visioni. I morti sbucano dalla neve, e Meera li combatte mentre [[hodor|Hodor]] è troppo spaventato per farlo. Jojen viene trafitto più volte. Una bambina all’ingresso della grotta dice a Meera di lasciare Jojen, se vuole vivere. Piangendo, Meera taglia la gola al fratello. Nella grotta Meera rimprovera al [[three-eyed-crow|Corvo con tre occhi]] la morte del fratello, e il vecchio risponde che Jojen sapeva che sarebbe morto ed è venuto lo stesso.',
        en: 'Meera begs [[jojen-reed|Jojen]], sick and failing, to keep going, as [[bran-stark|Bran]] finds the heart tree of his visions. The dead burst from the snow, and Meera fights them while [[hodor|Hodor]] is too frightened to fight. Jojen is stabbed again and again. A girl at the cave mouth tells Meera to leave Jojen if she wants to live. Weeping, Meera cuts her brother’s throat. In the cave Meera reproaches the [[three-eyed-crow|Three-Eyed Raven]] for her brother’s death, and the old man answers that Jojen knew he would die and came anyway.',
      },
    ),
    // The sixth stage, beyond the Wall (#1975).
    inBooks(
      [51, 276],
      { it: 'Nessun fiato nel gelo', en: 'No breath in the cold' },
      {
        it: 'Meera attraversa la Foresta Stregata con [[bran-stark|Bran]], [[hodor|Hodor]], il fratello [[jojen-reed|Jojen]] e [[coldhands|Manifredde]], che li guida verso il corvo con tre occhi. Meera non si fida della loro guida. Fa notare di non aver mai visto il fiato di Manifredde, nemmeno nel gelo, e che Manifredde non mangia, non beve e non dorme. Quando Manifredde spiega perché ha le mani nere, Meera pretende di vedere il viso che Manifredde nasconde sotto la sciarpa, ma lui rifiuta. Meera chiede poi chi sia il corvo con tre occhi. Un amico, risponde Manifredde, e l’ultimo veggente verde.',
        en: 'Meera crosses the haunted forest with [[bran-stark|Bran]], [[hodor|Hodor]], her brother [[jojen-reed|Jojen]] and [[coldhands|Coldhands]], who guides them toward the three-eyed crow. Meera does not trust their guide. She points out that she has never seen Coldhands’ breath, even in the cold, and that he never eats, drinks or sleeps. When Coldhands explains why his hands are black, Meera demands to see the face under his scarf, and Coldhands refuses. Meera then asks who the three-eyed crow is. A friend, Coldhands answers, and the last greenseer.',
      },
    ),
    inBooks(
      [56, 285, 'up-the-hill'],
      { it: 'Su per la collina', en: 'Up the hill' },
      {
        it: 'Quando l’alce muore, Meera aiuta [[coldhands|Manifredde]] a macellarlo, ma la carne finisce e il gruppo si indebolisce per la fame e il freddo. Nella salita verso la grotta Meera deve sorreggere il fratello [[jojen-reed|Jojen]]. Vicino all’ingresso dei morti sbucano dalla neve e si gettano su [[hodor|Hodor]] e [[bran-stark|Bran]]. Meera combatte i non morti al fianco di Manifredde e aiuta gli altri a raggiungere la grotta, e i morti vengono dati alle fiamme. Una dei figli della foresta conduce Meera e i suoi compagni all’interno, dove Manifredde non può seguirli.',
        en: 'When the elk dies, Meera helps [[coldhands|Coldhands]] butcher it, but the meat runs out, and the party grows weak with hunger and cold. On the climb to the cave Meera has to hold up her brother [[jojen-reed|Jojen]]. Near the entrance dead men burst out of the snow and fall on [[hodor|Hodor]] and [[bran-stark|Bran]]. Meera fights the wights alongside Coldhands and helps get the others to the cave, and the dead are set on fire. A child of the forest leads Meera and her companions inside, where Coldhands cannot follow.',
      },
    ),
    inBooks(
      [52, 306],
      { it: 'Nomi per i figli della foresta', en: 'Names for the children' },
      {
        it: 'Nella grotta i figli della foresta hanno nomi che nessun essere umano saprebbe pronunciare, così [[bran-stark|Bran]] e Meera danno ad alcuni di loro dei nomi nuovi. Meera fa del suo meglio per tenere alto il morale di Bran e del fratello [[jojen-reed|Jojen]], che si fa triste e serio ed è ancora scosso da tremori. Una dei figli della foresta avverte i visitatori di non spingersi troppo in là nella grotta: nemmeno i figli della foresta, che ci vivono da tempo immemorabile, ne hanno esplorato ogni passaggio. Intanto Bran si addestra con il [[three-eyed-crow|corvo con tre occhi]].',
        en: 'In the cave the children of the forest have names no human could pronounce, so [[bran-stark|Bran]] and Meera give some of them names of their own. Meera tries to keep Bran and her brother [[jojen-reed|Jojen]] cheerful, though Jojen turns gloomy and grave and is still shaken by fits. One of the children warns the visitors not to wander too far into the cave: even the children, who have lived there for ages, have not explored every passage. Meanwhile Bran trains with the [[three-eyed-crow|three-eyed crow]].',
      },
    ),
    onScreen(
      [52, 344],
      { it: 'All’ingresso della grotta', en: 'At the mouth of the cave' },
      {
        it: 'Meera siede fuori dalla grotta, ancora in lutto per il fratello [[jojen-reed|Jojen]]. Quando [[hodor|Hodor]] le porta [[bran-stark|Bran]], Meera dice di non sopportare di restare con le mani in mano mentre la guerra si avvicina. Bran le ricorda che fuori non c’è più alcun posto sicuro, ma Meera lo tiene a distanza, e Hodor riporta Bran dentro. Poi una dei Figli della Foresta dice a Meera che il suo compito verrà quando Bran lascerà l’albero, e che allora dovrà proteggerlo.',
        en: 'Meera sits outside the cave, still grieving for her brother [[jojen-reed|Jojen]]. When [[hodor|Hodor]] carries [[bran-stark|Bran]] out to her, Meera says she cannot bear doing nothing while the war draws near. Bran replies that nowhere outside is safe any more, but Meera keeps him at a distance, and Hodor takes Bran back in. Then one of the Children of the Forest tells Meera that her part comes when Bran leaves the tree, and that she must protect him then.',
      },
    ),
    onScreen(
      [55, 344],
      { it: 'La fuga dalla grotta', en: 'The flight from the cave' },
      {
        it: 'Svegliata dall’urlo di [[bran-stark|Bran]], Meera apprende dal [[three-eyed-crow|Corvo con tre occhi]] che il [[night-king|Re della Notte]] ha marchiato Bran e ora può raggiungere la grotta. All’ingresso vede arrivare l’esercito dei morti. Mentre Bran è perso in una visione, i morti fanno irruzione, e Meera uccide un Estraneo con una lancia di vetro di drago e combatte al fianco dei Figli della Foresta. Grida a Bran di entrare nella mente di [[hodor|Hodor]], e Hodor trascina Bran lungo un tunnel su una slitta. Alla porta in fondo Meera prende la slitta e grida a Hodor di tenere la porta. Hodor la tiene chiusa contro i morti, mentre Meera fugge nella neve con Bran.',
        en: 'Woken by [[bran-stark|Bran]]’s scream, Meera learns from the [[three-eyed-crow|Three-Eyed Raven]] that the [[night-king|Night King]] has marked Bran and can now reach the cave. At the entrance she sees the army of the dead coming. While Bran is lost in a vision, the dead break in, and Meera kills a White Walker with a dragonglass spear and fights beside the Children of the Forest. She shouts at Bran to enter [[hodor|Hodor]], and Hodor drags Bran down a tunnel on a sled. At the far door Meera takes the sled and shouts at Hodor to hold the door. Hodor holds it against the dead while Meera escapes into the snow with Bran.',
      },
    ),
    onScreen(
      [56, 344, 'the-hooded-rider'],
      { it: 'Troppo stanca per combattere', en: 'Too tired to fight' },
      {
        it: 'Meera trascina nella neve la slitta con [[bran-stark|Bran]], sempre più sfinita, mentre lui è preda delle visioni. Quando i morti li raggiungono, Bran si risveglia, e Meera, troppo esausta per combattere, gli chiede scusa. Un cavaliere incappucciato con una catena infuocata uccide i non morti e porta via i due sul suo cavallo. All’accampamento Meera chiede al cavaliere perché li abbia aiutati. Lui risponde che lo ha mandato il [[three-eyed-crow|Corvo con tre occhi]], poi mostra il viso: è [[benjen-stark|Benjen]], lo zio di Bran, salvato dai Figli della Foresta dopo che un Estraneo lo aveva trafitto.',
        en: 'Meera drags the sled with [[bran-stark|Bran]] through the snow, wearier with every step, while he is caught in visions. When the dead catch up, Bran wakes, and Meera, too spent to fight, tells Bran she is sorry. A hooded rider with a flaming chain kills the wights and takes the two of them away on his horse. At their camp Meera asks the rider why he helped them. He says the [[three-eyed-crow|Three-Eyed Raven]] sent him, then shows his face: he is Bran’s uncle [[benjen-stark|Benjen]], saved by the Children of the Forest after a White Walker stabbed him.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'In vista della Barriera', en: 'In sight of the Wall' },
      {
        it: '[[benjen-stark|Benjen]] porta Meera e [[bran-stark|Bran]] presso un albero-diga in vista della Barriera, e non va oltre. Spiega che gli antichi incantesimi della Barriera impediscono ai morti di passare, e che lui è uno di loro. Poi riparte per continuare a combattere per i vivi. Meera chiede a Bran se sia pronto, e Bran risponde che deve esserlo, ora che è il Corvo con tre occhi. Meera osserva, guardinga, mentre Bran posa la mano sull’albero e scivola in un’altra visione.',
        en: '[[benjen-stark|Benjen]] brings Meera and [[bran-stark|Bran]] to a weirwood within sight of the Wall, and goes no farther. The old spells of the Wall keep the dead from passing, Benjen explains, and he is one of the dead. He rides off to keep fighting for the living. Meera asks Bran whether he is ready, and Bran answers that he must be, now that he is the Three-Eyed Raven. Meera watches warily as Bran lays his hand on the tree and slips into another vision.',
      },
    ),
    // Winterfell and the North (#2767).
    onScreen(
      [61, 344, 'at-the-wall'],
      {
        it: 'Il cancello sotto Castello Nero',
        en: 'The gate beneath Castle Black',
      },
      {
        it: 'Meera porta [[bran-stark|Bran]] al cancello sotto Castello Nero. [[eddison-tollett|Edd]] e alcuni confratelli armati dei Guardiani della notte chiedono se i due siano bruti. Meera dice di essere la figlia di Howland Reed, e dice chi è Bran. Edd vuole una prova, e Bran gliela dà: sa che cosa Edd ha visto al Pugno dei Primi Uomini e ad Aspra Dimora. Edd li lascia passare.',
        en: 'Meera brings [[bran-stark|Bran]] to the gate beneath Castle Black. [[eddison-tollett|Edd]] and armed brothers of the Night’s Watch ask whether the two are wildlings. Meera says she is Howland Reed’s daughter, and names Bran too. Edd wants proof, and Bran gives it: Bran knows what Edd saw at Hardhome, and before that on the Fist of the First Men. Edd lets them pass.',
      },
    ),
    onScreen(
      [64, 344],
      { it: 'Addio a Bran', en: 'Goodbye to Bran' },
      {
        it: 'Meera trova [[bran-stark|Bran]] sulla sua nuova sedia a rotelle e gli dice che se ne va: vuole stare con la sua famiglia, all’Incollatura, quando arriveranno gli Estranei. Bran si limita a ringraziarla. Furiosa, Meera gli ricorda che Hodor, Estate e Jojen, il fratello di Meera, sono morti per lui. Bran risponde di non essere più davvero Bran Stark, ma solo il Corvo con tre occhi. In lacrime, Meera gli dice che Bran è morto nella caverna, e se ne va.',
        en: 'Meera finds [[bran-stark|Bran]] in his new wheeled chair and tells him that she is leaving: she wants to be with her family in the Neck when the White Walkers come. Bran only thanks her. Angry, Meera reminds Bran that Hodor, Summer and her brother Jojen died for him. Bran answers that he is not really Bran Stark any more, only the Three-Eyed Raven. In tears, Meera tells him that Bran died in the cave, and leaves.',
      },
    ),
  ],
  'jojen-reed': [
    inBooks(
      [22, 95],
      { it: 'Il tocco su Estate', en: 'Summer’s touch' },
      {
        it: 'Jojen Reed arriva a Grande Inverno con la sorella maggiore [[meera-reed|Meera]] per la festa del raccolto, vestito tutto di verde, e insieme giurano davanti a [[bran-stark|Bran]] il giuramento del padre agli Stark. La prima cosa che Jojen chiede è dove siano i meta-lupi. Quella notte, nel sogno di lupo di Bran, i Reed entrano nel parco degli dei. Jojen dice che [[summer-direwolf|Estate]] è più forte di quanto sappia, assicura che non è quello il giorno in cui morirà lui e allunga la mano per toccare il lupo. A quel tocco Bran si sente cadere.',
        en: 'Jojen Reed comes to Winterfell with his elder sister [[meera-reed|Meera]] for the harvest feast, dressed all in green, and together they swear their father’s oath to the Starks before [[bran-stark|Bran]]. The first thing Jojen asks is where the direwolves are. That night, in Bran’s wolf dream, the Reeds come into the godswood. Jojen says [[summer-direwolf|Summer]] is stronger than he knows, insists that this is not the day he himself dies, and reaches out to touch the wolf. At his touch Bran feels himself falling.',
      },
    ),
    inBooks(
      [22, 102],
      { it: 'Il lupo alato', en: 'The winged wolf' },
      {
        it: 'Jojen ha sognato un lupo alato legato alla terra da catene, e un corvo con tre occhi che le becca. È sicuro che il lupo sia [[bran-stark|Bran]]. Il corvo è venuto da Jojen quando stava per morire di febbre, e si trova a nord, oltre la Barriera; il padre ha mandato i Reed a Grande Inverno per quel sogno. Bran deve aprire il terzo occhio. Jojen dice di aver sentito Bran dentro [[summer-direwolf|Estate]] quando ha toccato il lupo, e chiede a Bran se cade ogni notte, finché Estate non gli ringhia contro.',
        en: 'Jojen has dreamed of a winged wolf bound to the earth with chains, and of a three-eyed crow pecking at them. He is sure the wolf is [[bran-stark|Bran]]. The crow came to Jojen when he nearly died of a fever, and it is north, beyond the Wall; their father sent the Reeds to Winterfell because of the dream. Bran must open his third eye. Jojen says he felt Bran inside [[summer-direwolf|Summer]] when he touched the wolf, and asks if Bran falls every night, until Summer growls at him.',
      },
    ),
    inBooks(
      [22, 109],
      { it: 'Il mare a Grande Inverno', en: 'The sea comes to Winterfell' },
      {
        it: 'Jojen racconta a [[bran-stark|Bran]] il suo sogno verde: il mare che lambisce Grande Inverno e si riversa oltre le mura, e uomini annegati che galleggiano nel cortile. Ora li riconosce: Alebelly, septon Chayle e [[mikken|Mikken]]. Avvertirli non li salverà, dice, perché non ci crederanno. Avverte Bran che, se si saprà dei suoi sogni di lupo, lo chiameranno warg, e alcuni lo odieranno per questo. Più tardi racconta un altro sogno: Bran e [[rickon-stark|Rickon]] morti ai piedi del prigioniero Reek. I sogni verdi non mentono.',
        en: 'Jojen tells [[bran-stark|Bran]] his green dream: the sea lapping around Winterfell and pouring over the walls, and drowned men floating in the yard. He knows them now: Alebelly, Septon Chayle and [[mikken|Mikken]]. Warning them will not save them, he says, because they will not believe. He warns Bran that if others hear of his wolf dreams they will call him a warg, and some will hate him for it. Later he tells of another dream: Bran and [[rickon-stark|Rickon]] dead at the feet of the prisoner Reek. The green dreams do not lie.',
      },
    ),
    inBooks(
      [22, 120],
      { it: 'Il sogno si avvera', en: 'The dream comes true' },
      {
        it: 'Mentre [[rodrik-cassel|ser Rodrik]] è a Piazza di Torrhen, gli uomini di ferro di [[theon-greyjoy|Theon]] attraversano il fossato a nuoto e prendono Grande Inverno: il mare del sogno verde di Jojen è arrivato al castello. Davanti alla gente radunata muoiono gli uomini che Jojen aveva visto annegati, e [[mikken|Mikken]] annega nel suo stesso sangue quando si rifiuta di inginocchiarsi. [[bran-stark|Bran]] vede che ogni parola di Jojen si è avverata.',
        en: 'While Ser [[rodrik-cassel|Rodrik]] is away at Torrhen’s Square, the ironmen of [[theon-greyjoy|Theon]] swim the moat and take Winterfell: the sea of Jojen’s green dream has come to the castle. Before the gathered household the men he saw drowned die, [[mikken|Mikken]] drowning on his own blood when he refuses to kneel. [[bran-stark|Bran]] sees that every word Jojen said has come true.',
      },
    ),
    inBooks(
      [22, 143],
      { it: 'Tre giorni da lupo', en: 'Three days a wolf' },
      {
        it: 'Jojen, la sorella [[meera-reed|Meera]] e [[bran-stark|Bran]] sono nascosti nelle cripte di Grande Inverno dalla loro fuga. Jojen sveglia Bran da tre giorni di sogni di lupo e lo avverte che passa troppo tempo nei panni di [[summer-direwolf|Estate]]: nei sogni il lupo mangia, ma Bran no. Bran dice che Grande Inverno è bruciato, ed escono a trovarlo in cenere. Si decide che Jojen e Meera andranno a nord con Bran, [[hodor|Hodor]] ed Estate.',
        en: 'Jojen, his sister [[meera-reed|Meera]] and [[bran-stark|Bran]] have hidden in the crypts of Winterfell since their escape. Jojen wakes Bran from three days of wolf dreams and warns him that he spends too much time as [[summer-direwolf|Summer]]: the wolf eats in the dreams, but Bran does not. Bran says Winterfell has burned, and they come out to find it in ashes. It is decided that Jojen and Meera will go north with Bran, [[hodor|Hodor]] and Summer.',
      },
    ),
    onScreen(
      [22, 153],
      { it: 'Nel sogno di Bran', en: 'In Bran’s dream' },
      {
        it: 'Jojen compare in sogno a [[bran-stark|Bran]], un ragazzo che Bran non conosce, e gli dice che non può colpire il corvo. Più tardi entra disarmato nell’accampamento del gruppo di Bran. [[summer-direwolf|Estate]] ringhia, poi gli annusa la mano e si allontana. Quando [[osha|Osha]] gli arriva alle spalle con una lancia, sua sorella [[meera-reed|Meera]] le punta un coltello alla gola. Jojen presenta entrambi: i Reed sono vassalli degli Stark, e sono venuti a proteggere Bran e [[rickon-stark|Rickon]]. Lungo la strada spiega a Bran che Bran è un warg, che sognare il futuro è un altro dono, la Vista, e che è stato lui a entrare nel sogno di Bran.',
        en: 'Jojen appears to [[bran-stark|Bran]] in a dream, a boy Bran does not know, and tells him he cannot shoot the raven. Later he walks unarmed into the camp of Bran’s party. [[summer-direwolf|Summer]] snarls, then sniffs his hand and turns away. When [[osha|Osha]] comes up behind him with a spear, his sister [[meera-reed|Meera]] puts a knife to Osha’s throat. Jojen introduces them both: the Reeds are bannermen of the Starks, come to protect Bran and [[rickon-stark|Rickon]]. On the road he tells Bran that Bran is a warg, that seeing the future is a different gift, the Sight, and that it was Jojen who reached into Bran’s dream.',
      },
    ),
    onScreen(
      [24, 168, 'follow-the-raven'],
      { it: 'Su per l’albero', en: 'Up the tree' },
      {
        it: 'In un sogno condiviso con [[bran-stark|Bran]], Jojen cammina con lui nel bosco fino al corvo con tre occhi, e gli dice che deve seguirlo arrampicandosi sull’albero dove si è posato. Terrorizzato dal ricordo della caduta, Bran cade, e tutti e due si svegliano nell’accampamento, delusi.',
        en: 'In a dream he shares with [[bran-stark|Bran]], Jojen walks with him through the woods to the three-eyed raven and tells him he must follow it, by climbing the tree where it lands. Terrified by the memory of his fall, Bran falls, and both wake in camp, disappointed.',
      },
    ),
    onScreen(
      [26, 168],
      {
        it: 'Dalla parte sbagliata della Barriera',
        en: 'The wrong side of the Wall',
      },
      {
        it: 'All’accampamento la tensione tra [[osha|Osha]] e la sorella di Jojen, [[meera-reed|Meera]], cresce finché [[bran-stark|Bran]] non la placa. Poi Jojen ha una crisi nel sonno. Meera spiega che sono le sue visioni a provocarle. Jojen racconta a Bran che cosa ha visto: [[jon-snow|Jon Snow]], dalla parte sbagliata della Barriera, circondato da nemici.',
        en: 'In camp, tension between [[osha|Osha]] and Jojen’s sister [[meera-reed|Meera]] grows until [[bran-stark|Bran]] calms it. Then Jojen has a seizure in his sleep. Meera explains that his visions cause them. Jojen tells Bran what he saw: [[jon-snow|Jon Snow]], on the wrong side of the Wall, surrounded by enemies.',
      },
    ),
    onScreen(
      [29, 184],
      { it: 'Il mulino nel Dono', en: 'The mill in the Gift' },
      {
        it: 'In un mulino abbandonato nel Dono, Jojen e [[bran-stark|Bran]] discutono di come passare la Barriera. Quando le grida di [[hodor|Hodor]], spaventato dal tuono, rischiano di farli scoprire dai bruti là fuori, Jojen dice a Bran di farlo tacere, poi spinge Bran a entrare in [[summer-direwolf|Estate]] per aiutare [[jon-snow|Jon]]. Quella notte [[osha|Osha]] parte con [[rickon-stark|Rickon]] e ordina ai Reed di badare a Bran.',
        en: 'In an abandoned mill in the Gift, Jojen and [[bran-stark|Bran]] talk over how to cross the Wall. When [[hodor|Hodor]]’s shouting at the thunder threatens to give them away to the wildlings outside, Jojen tells Bran to silence him, then urges Bran into [[summer-direwolf|Summer]] to help [[jon-snow|Jon]]. That night [[osha|Osha]] leaves with [[rickon-stark|Rickon]] and orders the Reeds to look after Bran.',
      },
    ),
    onScreen(
      [30, 200],
      { it: 'Oltre la Barriera', en: 'Beyond the Wall' },
      {
        it: 'Al Forte della Notte Jojen ascolta la storia del Cuoco Ratto raccontata da [[bran-stark|Bran]]. Nella notte qualcosa esce dal pozzo, e sua sorella [[meera-reed|Meera]] lo sopraffà: è [[samwell-tarly|Sam]], un confratello dei Guardiani della notte, con [[gilly|Gilly]]. Sam si offre di portarli a Castello Nero, ma Jojen gli dice che andranno oltre la Barriera: niente nel reame potrebbe resistere agli Estranei. Sam, riluttante, mostra loro il passaggio e dà loro il suo vetro di drago. Jojen passa oltre la Barriera con Meera, Bran e [[hodor|Hodor]].',
        en: 'At the Nightfort Jojen hears [[bran-stark|Bran]]’s tale of the Rat Cook. In the night something climbs out of the well, and his sister [[meera-reed|Meera]] overpowers it: it is [[samwell-tarly|Sam]], a brother of the Night’s Watch, with [[gilly|Gilly]]. Sam offers to take them to Castle Black, but Jojen tells him they are going beyond the Wall: nothing in the realm could stand against the White Walkers. Sam reluctantly shows them the way through and gives them his dragonglass. Jojen goes beyond the Wall with Meera, Bran and [[hodor|Hodor]].',
      },
    ),
    inBooks(
      [22, 153, 'to-the-crow'],
      { it: 'Niente più da insegnare', en: 'No more to teach' },
      {
        it: 'Jojen, la sorella [[meera-reed|Meera]], [[bran-stark|Bran]] e [[hodor|Hodor]] si riposano in una vecchia torre di guardia, lontano dagli uomini di ferro e da quelli dei Bolton. Bran dovrebbe esercitarsi nei panni di [[summer-direwolf|Estate]], ma si limita a godersi il lupo. Jojen gli ricorda che lui ed Estate sono due creature diverse, e lo avverte di non trascurare il proprio corpo. Poi dice che è ora di partire per la Barriera: Bran deve trovare il corvo con tre occhi al di là, perché Jojen non ha più niente da insegnargli. Meera preferirebbe restare, ma Bran chiede loro di portarlo dal corvo.',
        en: 'Jojen, his sister [[meera-reed|Meera]], [[bran-stark|Bran]] and [[hodor|Hodor]] are resting in an old watchtower, away from ironmen and Bolton men. Bran is meant to practise tasks in [[summer-direwolf|Summer]]’s skin, but he only enjoys being the wolf. Jojen reminds him that he and Summer are different beings, and warns him not to neglect his own body. Then he says it is time to leave for the Wall: Bran must find the three-eyed crow beyond it, because Jojen can teach him no more. Meera would rather stay, but Bran asks them to take him to the crow.',
      },
    ),
    onScreen(
      [40, 344],
      { it: 'Sotto l’albero del cuore', en: 'Beneath the heart tree' },
      {
        it: 'Malato e sfinito, Jojen crolla nella neve proprio mentre [[bran-stark|Bran]] scorge l’albero del cuore che ha visto nelle visioni. I morti escono dal ghiaccio e afferrano Jojen per le caviglie. Un non morto trafigge Jojen più volte prima che [[meera-reed|Meera]] riesca a respingerlo. Una bambina all’ingresso della grotta dice a Meera che Jojen è perduto, e Jojen implora la sorella di salvarsi. Meera taglia la gola a Jojen, e la bambina brucia il corpo del ragazzo. Nella grotta il [[three-eyed-crow|Corvo con tre occhi]] dice a Meera che Jojen ha sempre saputo che sarebbe morto per portare lì Bran.',
        en: 'Sick and exhausted, Jojen collapses in the snow just as [[bran-stark|Bran]] sees the heart tree of his visions. The dead rise from the ice and grab Jojen’s ankles. A wight stabs Jojen again and again before [[meera-reed|Meera]] can drive it off. A girl at the cave mouth tells Meera that Jojen is lost, and Jojen urges his sister to save herself. Meera cuts Jojen’s throat, and the girl burns the body. In the cave the [[three-eyed-crow|Three-Eyed Raven]] tells Meera that Jojen always knew he would die bringing Bran there.',
      },
    ),
    // The sixth stage, beyond the Wall (#1975).
    inBooks(
      [51, 276],
      { it: 'Il rifiuto del cibo', en: 'Refusing to eat' },
      {
        it: 'Jojen è sempre più debole e malato mentre [[coldhands|Manifredde]] guida il gruppo attraverso la Foresta Stregata. Nel villaggio abbandonato dove si riparano rifiuta di mangiare, e dice alla sorella [[meera-reed|Meera]] che non morirà quel giorno. Quando [[bran-stark|Bran]] chiede chi fossero i nemici di cui Manifredde si è occupato, solo Jojen presta attenzione. Bran sa già che erano confratelli dei Guardiani della notte. Più tardi Meera chiede a Jojen se avesse sognato qualcosa sulla loro guida, e Jojen risponde che sono arrivati troppo lontano per tornare indietro.',
        en: 'Jojen grows weaker and sicker as [[coldhands|Coldhands]] leads the party through the haunted forest. At the abandoned village where they shelter he refuses to eat, and tells his sister [[meera-reed|Meera]] that he will not die that day. When [[bran-stark|Bran]] asks who Coldhands’ foes were, only Jojen pays attention. Bran already knows that they were brothers of the Night’s Watch. Later Meera asks Jojen whether he dreamed about their guide, and Jojen answers that they have come too far to go back.',
      },
    ),
    inBooks(
      [56, 285, 'up-the-hill'],
      { it: 'Sorretto fino alla grotta', en: 'Helped up to the cave' },
      {
        it: 'Ormai Jojen è il più debole del gruppo, che ha finito l’ultima carne dell’alce. Nella salita verso la grotta la sorella [[meera-reed|Meera]] deve reggerne gran parte del peso. Quando i non morti sbucano dalla neve vicino all’ingresso, [[bran-stark|Bran]], afferrato dai morti, cerca di avvisare Jojen e Meera più in basso sul pendio. Meera respinge i morti al fianco di [[coldhands|Manifredde]] e aiuta Jojen, Bran e [[hodor|Hodor]] a entrare nella grotta, dove una dei figli della foresta li conduce in fondo alla collina.',
        en: 'By now Jojen is the weakest of the party, which has eaten the last of the elk. On the climb to the cave his sister [[meera-reed|Meera]] has to bear much of his weight. When wights burst out of the snow near the entrance, [[bran-stark|Bran]], seized by the dead, tries to shout a warning to Jojen and Meera, who are still lower on the slope. Meera fights off the dead beside [[coldhands|Coldhands]] and helps Jojen, Bran and [[hodor|Hodor]] inside, where a child of the forest leads them deep under the hill.',
      },
    ),
    inBooks(
      [52, 306],
      { it: 'Lo sguardo verso la foresta', en: 'Looking out at the forest' },
      {
        it: 'Nella grotta Jojen si fa triste e serio, ed è ancora scosso da tremori. Mentre [[bran-stark|Bran]] impara dal [[three-eyed-crow|corvo con tre occhi]], anche Jojen esplora i passaggi, ma è sempre più cupo e spesso si ferma all’ingresso della grotta a guardare verso la Foresta Stregata. La sorella [[meera-reed|Meera]] fa del suo meglio per tenere alto il morale di Jojen e di Bran.',
        en: 'In the cave Jojen turns gloomy and grave, and the fits of shaking have not left him. While [[bran-stark|Bran]] learns from the [[three-eyed-crow|three-eyed crow]], Jojen explores the passages too, but he grows ever more sullen and often stands at the cave’s mouth, looking out toward the haunted forest. His sister [[meera-reed|Meera]] tries to cheer both Jojen and Bran.',
      },
    ),
  ],
  'ramsay-snow': [
    inBooks(
      [30, 140],
      { it: 'L’uomo chiamato Reek', en: 'The man called Reek' },
      {
        it: 'Centinaia di uomini di Forte Terrore arrivano a Grande Inverno e piombano sull’esercito di [[rodrik-cassel|ser Rodrik]], che li aveva presi per alleati. Il loro capo porta a [[theon-greyjoy|Theon]] i corpi di Rodrik, di Cley Cerwyn e di Leobald Tallhart, e Theon apre le porte. Poi l’uomo si toglie l’elmo: Theon lo conosceva come Reek. Reek è morto, dice; lui è Ramsay Snow, anche se preferisce Ramsay Bolton. Ha portato seicento uomini dalla guarnigione del padre, [[roose-bolton|Roose]], e non duecento, e come premio vuole la ragazza che scalda il letto di Theon. Quando Theon protesta, Ramsay lo stende con un pugno e ordina ai suoi di bruciare il castello.',
        en: 'Hundreds of men from the Dreadfort reach Winterfell and fall on the army of Ser [[rodrik-cassel|Rodrik]], who took them for allies. Their leader brings [[theon-greyjoy|Theon]] the bodies of Rodrik, Cley Cerwyn and Leobald Tallhart, and Theon opens the gates. Then the man takes off his helm: Theon knew him as Reek. Reek is dead, he says; he is Ramsay Snow, though he prefers Ramsay Bolton. He brought six hundred men from the garrison of his father, [[roose-bolton|Roose]], not two hundred, and claims Theon’s bedwarmer as his prize. When Theon objects, Ramsay punches him to the ground and orders his men to burn the castle.',
      },
    ),
    onScreen(
      [30, 284],
      { it: 'Il bastardo di lord Bolton', en: 'Lord Bolton’s bastard' },
      {
        it: 'Il giovane che ha tenuto prigioniero e torturato [[theon-greyjoy|Theon]] è Ramsay Snow, il bastardo di [[roose-bolton|Roose Bolton]]. Mangia una salsiccia davanti a Theon, che ha evirato, e ci ride sopra. Quando Theon chiede di morire, Ramsay risponde che vivo vale di più, e lo picchia finché non accetta un nome nuovo, Reek. Scrive a [[balon-greyjoy|Balon Greyjoy]], a Pyke, e con la lettera manda una scatola. Gli uomini di ferro devono lasciare il Nord entro la luna piena, o lui manderà altri pezzi di Theon e scuoierà vivi tutti gli uomini di ferro che troverà, come ha fatto con quelli che si sono arresi a Grande Inverno.',
        en: 'The young man who has held and tortured [[theon-greyjoy|Theon]] is Ramsay Snow, the bastard of [[roose-bolton|Roose Bolton]]. He eats a sausage in front of Theon, whom he has gelded, and laughs about it. When Theon begs for death, Ramsay answers that he is worth more alive, and beats him until he accepts a new name, Reek. Ramsay writes to [[balon-greyjoy|Balon Greyjoy]] at Pyke and sends a box with the letter. The ironborn must leave the North by the full moon, or he will send more pieces of Theon and flay alive every ironborn he finds, as he flayed those who surrendered at Winterfell.',
      },
    ),
    // Stage 4 (#1777). The show's: "The Lion and the Rose" (32), "The Laws
    // of Gods and Men" (36) and "The Mountain and the Viper" (38); Reek I and
    // II of A Dance with Dragons (284 and 292), past the stage (#852), only
    // order them. The books': Jaime IX (216), the legitimisation, at episode
    // 38, as his role step is.
    onScreen(
      [32, 284],
      { it: 'Il ritorno di Roose', en: 'Roose comes home' },
      {
        it: 'Con archi e cani, Ramsay dà la caccia a una ragazza nei boschi vicino a Forte Terrore, insieme a [[myranda|Myranda]] e a [[theon-greyjoy|Theon]], che ora serve Ramsay con il nome di Reek. La ragazza ha reso gelosa Myranda, spiega Ramsay, e deve sparire. Myranda colpisce la ragazza a una gamba con una freccia, e Ramsay aizza i cani contro la ragazza, che viene uccisa. Poi torna a casa il padre di Ramsay, [[roose-bolton|Roose]], con una nuova moglie. Roose è furioso perché Ramsay ha mutilato un ostaggio prezioso. Per dimostrare quanto Reek sia docile, Ramsay si fa radere da Reek, e Reek ammette che [[bran-stark|Bran]] e [[rickon-stark|Rickon]] sono vivi. Roose manda Ramsay e Reek a prendere la roccaforte degli uomini di ferro che sbarra la strada verso il Nord: se Ramsay ci riuscirà, Roose valuterà di legittimare Ramsay.',
        en: 'With bows and dogs, Ramsay hunts a girl through the woods near the Dreadfort, with [[myranda|Myranda]] and with [[theon-greyjoy|Theon]], who now serves Ramsay as Reek. The girl made Myranda jealous, Ramsay explains, so the girl has to go. Myranda hits the girl in the leg with an arrow, and Ramsay lets his dogs kill the girl. Then Ramsay’s father, [[roose-bolton|Roose]], comes home with a new wife. Roose is furious that Ramsay has maimed a valuable hostage. To show how docile Reek is, Ramsay has Reek shave Ramsay, and Reek admits that [[bran-stark|Bran]] and [[rickon-stark|Rickon]] are alive. Roose sends Ramsay and Reek to take the ironborn’s stronghold that bars the road north: if Ramsay succeeds, Roose will consider legitimising Ramsay.',
      },
    ),
    onScreen(
      [36, 292],
      { it: 'Un bagno per Reek', en: 'A bath for Reek' },
      {
        it: 'Ramsay è a letto con [[myranda|Myranda]] quando [[asha-greyjoy|Yara]] e un gruppo di uomini di ferro scalano le mura di Forte Terrore per liberare il fratello di Yara, [[theon-greyjoy|Theon]]. Trovano Theon nei canili, ma Theon, ormai Reek, non vuole andare con loro. Ramsay arriva con i soldati, e nello scontro cadono uomini da entrambe le parti. Yara offre a Ramsay la vita in cambio di Theon; Ramsay invece sguinzaglia i cani, e gli uomini di ferro fuggono senza Theon. Per premiare la fedeltà di Reek, Ramsay prepara un bagno per Reek e lava Reek di persona. Ramsay chiede a Reek se vuole bene a Ramsay, e Reek risponde di sì. A Ramsay serve che Reek si finga Theon Greyjoy, per riprendere la roccaforte degli uomini di ferro che sbarra la strada verso il Nord.',
        en: 'Ramsay is in bed with [[myranda|Myranda]] when [[asha-greyjoy|Yara]] and a band of ironborn climb the walls of the Dreadfort to free Yara’s brother, [[theon-greyjoy|Theon]]. They find Theon in the kennels, but Theon, now Reek, will not go with them. Ramsay arrives with his soldiers, and men fall on both sides. Yara offers to spare Ramsay if Ramsay hands Theon over; instead Ramsay looses his dogs, and the ironborn flee without Theon. To reward Reek’s loyalty, Ramsay gives Reek a bath and washes Reek in person. Ramsay asks whether Reek loves Ramsay, and Reek says yes. Ramsay needs Reek to pretend to be Theon Greyjoy, to win back the ironborn’s stronghold that bars the road north.',
      },
    ),
    onScreen(
      [38, 292],
      { it: 'Lo stendardo dei Greyjoy', en: 'The Greyjoy banner' },
      {
        it: 'Ramsay assedia Moat Cailin e manda dentro la fortezza [[theon-greyjoy|Theon]], il servo Reek, nei panni di Theon Greyjoy, per promettere agli uomini di ferro della guarnigione che chi si arrende potrà tornare a casa sano e salvo. La guarnigione si arrende, e Ramsay fa scuoiare vivi tutti gli uomini di ferro: non ha mai avuto intenzione di lasciarli andare. Ramsay porta al padre, [[roose-bolton|Roose]], lo stendardo dei Greyjoy preso alla fortezza. Su una collina Roose consegna a Ramsay un documento che fa di Ramsay un Bolton legittimo. Ramsay giura di onorare il padre, e cavalca con Reek e con l’esercito di Roose verso Grande Inverno.',
        en: 'Ramsay lays siege to Moat Cailin and sends [[theon-greyjoy|Theon]], his servant Reek, into the fortress as Theon Greyjoy, to promise the ironborn garrison safe passage home if they surrender. The garrison surrenders, and Ramsay has every one of the ironborn flayed alive: Ramsay never meant to let them go. Ramsay brings the Greyjoy banner from the fortress to his father, [[roose-bolton|Roose]]. On a hill Roose hands Ramsay a document that makes Ramsay a legitimate Bolton. Ramsay swears to honour his father, and rides with Reek and Roose’s army toward Winterfell.',
      },
    ),
    inBooks(
      [38, 216, 'a-girl-for-the-dreadfort'],
      { it: 'Firmato dal re', en: 'Signed by the king' },
      {
        it: 'Ad Approdo del Re, re [[tommen-baratheon|Tommen]] firma i documenti che [[kevan-lannister|ser Kevan]] porta davanti al Concilio ristretto. Con questi la corona legittima Ramsay Snow e nomina il padre di Ramsay, [[roose-bolton|Roose Bolton]], Protettore del Nord. [[steelshanks-walton|Walton Gambe d’Acciaio]] si prepara a partire con una ragazza che dice di essere [[arya-stark|Arya Stark]], da presentare a Roose e a Ramsay a Forte Terrore. [[jaime-lannister|Jaime]] guarda i preparativi, ed è quasi certo che la ragazza non sia la vera Arya.',
        en: 'In King’s Landing, King [[tommen-baratheon|Tommen]] signs the papers that [[kevan-lannister|Ser Kevan]] brings before the small council. With them the crown legitimises Ramsay Snow and names Ramsay’s father, [[roose-bolton|Roose Bolton]], Warden of the North. [[steelshanks-walton|Steelshanks Walton]] makes ready to leave with a girl who claims to be [[arya-stark|Arya Stark]], to be presented to Roose and Ramsay at the Dreadfort. [[jaime-lannister|Jaime]] watches them make ready, and is fairly sure the girl is not the real Arya.',
      },
    ),
    // Winterfell, the fifth stage (#1870).
    onScreen(
      [43, 304],
      { it: 'Le tasse di lord Cerwyn', en: 'Lord Cerwyn’s taxes' },
      {
        it: 'Servito da [[theon-greyjoy|Reek]], [[roose-bolton|Roose Bolton]] rimprovera Ramsay per aver scuoiato lord Cerwyn e la sua famiglia durante una normale riscossione delle tasse. Ramsay fa notare che le tasse le ha avute. Roose risponde che il terrore non basterà a tenere il Nord, che i Bolton sono in minoranza se le altre casate si ribelleranno, e che il patto con i Lannister è morto con [[tywin-lannister|Tywin]]: per tenere il Nord serve un matrimonio. A Grande Inverno [[petyr-baelish|Petyr Baelish]] porta [[sansa-stark|Sansa]] in sposa a Ramsay, e con discrezione lo avverte di non farle del male.',
        en: 'Served by [[theon-greyjoy|Reek]], [[roose-bolton|Roose Bolton]] scolds Ramsay for flaying Lord Cerwyn and his family over a routine tax collection. Ramsay points out that he got the taxes. Roose answers that terror will not hold the North, that the Boltons are outnumbered if the other houses rise, and that the pact with the Lannisters died with [[tywin-lannister|Tywin]]: a marriage will hold the North. At Winterfell [[petyr-baelish|Petyr Baelish]] brings [[sansa-stark|Sansa]] as Ramsay’s bride, and quietly warns Ramsay not to harm her.',
      },
    ),
    onScreen(
      [45, 309],
      { it: 'Una cena in famiglia', en: 'A family dinner' },
      {
        it: '[[myranda|Myranda]] confessa la sua gelosia per [[sansa-stark|Sansa]]: un tempo Ramsay aveva promesso di sposare lei. Quando Myranda dice che forse si sposerà anche lei, Ramsay le ricorda che è sua e la avverte di non annoiarlo. A cena Ramsay costringe [[theon-greyjoy|Reek]] a scusarsi con Sansa; poi la moglie di [[roose-bolton|Roose]], [[walda-frey|Walda]], annuncia di aspettare un maschio. Ramsay teme per il suo diritto sul Nord. Roose gli racconta come fu concepito Ramsay: Roose violentò la moglie di un mugnaio dopo averne impiccato il marito, e tenne il bambino. Poi Roose gli dice che [[stannis-baratheon|Stannis]] ha un esercito al Castello Nero e punta su Grande Inverno, e Ramsay accetta di aiutarlo a sconfiggere Stannis.',
        en: '[[myranda|Myranda]] admits her jealousy of [[sansa-stark|Sansa]]: Ramsay once promised to marry Myranda. When Myranda says that perhaps she will marry too, Ramsay tells her that she is his and warns her not to bore him. At dinner Ramsay makes [[theon-greyjoy|Reek]] apologise to Sansa; then [[roose-bolton|Roose]]’s wife, [[walda-frey|Walda]], announces that she is pregnant with a boy. Ramsay fears for his claim on the North. Roose tells Ramsay how Ramsay was conceived: Roose raped a miller’s wife after hanging her husband, and kept the baby. Then Roose tells Ramsay that [[stannis-baratheon|Stannis]] has an army at Castle Black and means to take Winterfell, and Ramsay agrees to help defeat Stannis.',
      },
    ),
    onScreen(
      [46, 309, 'giving-the-bride-away'],
      { it: 'Reek consegna la sposa', en: 'Reek gives the bride away' },
      {
        it: 'Ramsay sposa [[sansa-stark|Sansa]] nel parco degli dèi di Grande Inverno, e il padre, [[roose-bolton|Roose Bolton]], celebra il rito davanti a molti lord del Nord. È [[theon-greyjoy|Reek]] a consegnare la sposa, e Ramsay gli permette perfino di presentarsi come Theon Greyjoy. Nella camera nuziale Ramsay interroga Sansa sulla sua verginità, le ordina di spogliarsi e costringe Reek a restare, schernendolo perché è cresciuto con lei. Poi Ramsay le strappa il vestito e la violenta, mentre Reek piange.',
        en: 'Ramsay weds [[sansa-stark|Sansa]] in the godswood of Winterfell, with his father, [[roose-bolton|Roose Bolton]], officiating before many northern lords. [[theon-greyjoy|Reek]] gives the bride away, and Ramsay even lets Reek call himself Theon Greyjoy. In the bedchamber Ramsay questions Sansa about her virginity, orders her to undress and makes Reek stay, taunting Reek for having grown up with her. Then Ramsay tears open her dress and rapes her while Reek weeps.',
      },
    ),
    onScreen(
      [47, 318, 'the-old-woman'],
      { it: 'Sui bastioni', en: 'On the ramparts' },
      {
        it: 'Ramsay porta [[sansa-stark|Sansa]] sui bastioni ancora in costruzione di Grande Inverno. I suoi uomini, abituati a combattere nella neve, sconfiggeranno facilmente l’esercito di [[stannis-baratheon|Stannis]], dice, e un giorno lui sarà signore di Grande Inverno e Protettore del Nord. Sansa gli ricorda che il figlio che aspetta [[walda-frey|Walda]], se sarà maschio, sarà legittimo. Ramsay risponde che il re lo ha legittimato, e Sansa gli fa notare che anche il re è un bastardo. Ramsay le dice che [[jon-snow|Jon Snow]] è ora Lord Comandante dei Guardiani della notte, poi le mostra il corpo scuoiato della vecchia che le aveva promesso aiuto. [[theon-greyjoy|Reek]] ha raccontato tutto a Ramsay.',
        en: 'Ramsay takes [[sansa-stark|Sansa]] up on the unfinished ramparts of Winterfell. His men, trained to fight in the snow, will easily beat [[stannis-baratheon|Stannis]]’s army, he says, and one day he will be Lord of Winterfell and Warden of the North. Sansa reminds him that [[walda-frey|Walda]]’s child, if a boy, will be trueborn. Ramsay answers that the king legitimised him, and Sansa points out that the king is a bastard too. Ramsay tells her that [[jon-snow|Jon Snow]] is now Lord Commander of the Night’s Watch, then shows her the flayed body of the old woman who promised her help. [[theon-greyjoy|Reek]] told Ramsay everything.',
      },
    ),
    onScreen(
      [48, 323],
      { it: 'Venti uomini scelti', en: 'Twenty good men' },
      {
        it: 'A Grande Inverno [[theon-greyjoy|Reek]] dice a [[sansa-stark|Sansa]] che da Ramsay non si scappa: quando Theon Greyjoy ci provò, Ramsay lo riprese e lo torturò finché di Theon non rimase nulla. Intanto il padre di Ramsay, [[roose-bolton|Roose Bolton]], vuole aspettare [[stannis-baratheon|Stannis]] dentro il castello, che ha provviste per sei mesi di assedio, e lasciare che la fame spinga i suoi uomini all’ammutinamento. Ramsay ha un altro piano: per sconfiggere Stannis una volta per tutte chiede a Roose soltanto venti uomini scelti.',
        en: 'At Winterfell, [[theon-greyjoy|Reek]] tells [[sansa-stark|Sansa]] that there is no escaping Ramsay: when Theon Greyjoy tried, Ramsay caught him and tortured him until no Theon was left. Meanwhile Ramsay’s father, [[roose-bolton|Roose Bolton]], means to wait out [[stannis-baratheon|Stannis]] inside the castle, which has supplies for six months of siege, and let hunger drive Stannis’s men to mutiny. Ramsay has another plan: to defeat Stannis decisively, he asks Roose for just twenty good men.',
      },
    ),
    onScreen(
      [49, 334],
      { it: 'Fuoco nell’accampamento', en: 'Fire in the camp' },
      {
        it: 'Di notte Ramsay e venti uomini attaccano l’accampamento di [[stannis-baratheon|Stannis]]. Le tende prendono fuoco, gran parte delle provviste e delle macchine d’assedio va a fuoco, e centinaia di cavalli muoiono nell’incendio. [[davos-seaworth|Davos Seaworth]] dice a Stannis che ora l’esercito non può né tornare al Castello Nero né avanzare su Grande Inverno, e che senza macchine d’assedio non riuscirà a prendere il castello e le sue provviste. I Bolton, dice Davos, conoscono il Nord meglio di loro.',
        en: 'At night Ramsay and twenty men raid [[stannis-baratheon|Stannis]]’s camp. Tents go up in flames, much of the food and the heavy siege weapons burn, and hundreds of horses die in the fire. [[davos-seaworth|Davos Seaworth]] tells Stannis that the army can now neither march back to Castle Black nor advance on Winterfell, and that without siege weapons it has little chance of storming the castle for its food. The Boltons, Davos says, know the North better than they do.',
      },
    ),
    onScreen(
      [50, 344],
      { it: 'Fuori dalle mura', en: 'Outside the walls' },
      {
        it: 'L’esercito di [[stannis-baratheon|Stannis]], stremato e senza cavalli, arriva a Grande Inverno e si prepara all’assedio. Prima che possa cominciare, la cavalleria dei Bolton esce dal castello e travolge senza fatica gli uomini di Stannis. Dopo la battaglia Ramsay finisce i pochi soldati dei Baratheon rimasti in vita e torna a Grande Inverno, dove [[sansa-stark|Sansa]] e [[theon-greyjoy|Theon]], sulle mura, non hanno più via di fuga.',
        en: '[[stannis-baratheon|Stannis]]’s army, worn out and without horses, reaches Winterfell and prepares to lay siege. Before it can, the Bolton horse rides out of the castle and easily routs Stannis’s tired men. After the battle Ramsay finishes off the few Baratheon soldiers still alive and heads back to Winterfell, where [[sansa-stark|Sansa]] and [[theon-greyjoy|Theon]], on the walls, have nowhere left to go.',
      },
    ),
    // The sixth stage, the North (#1974).
    onScreen(
      [51, 318],
      { it: 'In pasto ai cani', en: 'Food for the hounds' },
      {
        it: 'Ramsay è accanto al corpo di [[myranda|Myranda]] con il maestro, e ricorda la prima volta che l’ha incontrata: gli altri avevano paura di lui, maestro compreso, ma lei no. Il maestro chiede se seppellirla o bruciarla, e Ramsay ordina di darla in pasto ai cani. Poi [[roose-bolton|Roose]] chiede a Ramsay se attaccare l’esercito allo stremo di [[stannis-baratheon|Stannis]] lo faccia sentire un vincitore, ora che hanno perso [[sansa-stark|Sansa]]. Un esercito dei Lannister potrebbe travolgerli, e Sansa serve loro per radunare il Nord. Ramsay dice che i suoi uomini migliori le stanno dando la caccia. Roose avverte che, se lei non verrà ritrovata, sarà il figlio che la moglie di Roose porta in grembo a diventare l’erede al posto di Ramsay.',
        en: 'Ramsay stands over [[myranda|Myranda]]’s body with the maester and recalls the first time he met her: others feared him, the maester included, but she did not. The maester asks whether to bury her or burn her, and Ramsay orders her fed to the hounds. Then [[roose-bolton|Roose]] asks whether attacking [[stannis-baratheon|Stannis]]’s struggling army makes Ramsay feel like a winner, now that they have lost [[sansa-stark|Sansa]]. A Lannister army could overwhelm them, and they need Sansa to rally the North. Ramsay says that his best men are hunting her. Roose warns that if she is not found, the son Roose’s wife is carrying will be heir in Ramsay’s place.',
      },
    ),
    onScreen(
      [52, 344],
      { it: 'Il primogenito', en: 'The firstborn' },
      {
        it: 'A un consiglio a Grande Inverno, Ramsay propone di assaltare Castello Nero per riprendersi [[sansa-stark|Sansa]] e uccidere [[jon-snow|Jon Snow]]. [[roose-bolton|Roose]] avverte che attaccare i Guardiani della notte metterebbe tutto il Nord contro Casa Bolton, e che metterà da parte Ramsay se il figlio non agirà con più giudizio. Poi il maestro [[wolkan|Wolkan]] annuncia che lady [[walda-frey|Walda]] ha dato alla luce un maschio. Roose assicura al figlio che sarà sempre trattato come il suo primogenito. Ramsay ringrazia il padre e lo pugnala a morte. Da nuovo lord Bolton, Ramsay ordina a Wolkan di annunciare che Roose è stato avvelenato dai nemici, poi dà in pasto ai cani Walda e il neonato.',
        en: 'At a council at Winterfell, Ramsay suggests storming Castle Black to take back [[sansa-stark|Sansa]] and kill [[jon-snow|Jon Snow]]. [[roose-bolton|Roose]] warns that attacking the Night’s Watch would turn the whole North against House Bolton, and that he will cast Ramsay aside if Ramsay does not act more sensibly. Then Maester [[wolkan|Wolkan]] announces that Lady [[walda-frey|Walda]] has given birth to a boy. Roose assures Ramsay that Ramsay will always be treated as his firstborn. Ramsay thanks his father and stabs him to death. As the new Lord Bolton, Ramsay orders Wolkan to announce that Roose was poisoned by their enemies, then feeds Walda and the baby to his hounds.',
      },
    ),
    onScreen(
      [53, 284],
      { it: 'Un dono dall’Ultimo Focolare', en: 'A gift from Last Hearth' },
      {
        it: 'A Grande Inverno Ramsay riceve [[smalljon-umber|Smalljon Umber]], venuto ad allearsi con i Bolton contro [[jon-snow|Jon Snow]] e i bruti. Parlano dei loro padri, e Ramsay sostiene che [[roose-bolton|Roose]] è stato avvelenato dai nemici, ma Smalljon non gli crede. Smalljon si rifiuta di inginocchiarsi, perché Roose ha tradito [[robb-stark|Robb Stark]], ma porta a Ramsay un dono: due prigionieri incappucciati, [[osha|Osha]] e il figlio più giovane di Ned Stark, [[rickon-stark|Rickon]]. Quando Ramsay chiede una prova, un uomo degli Umber porta la testa mozzata del meta-lupo [[shaggydog|Cagnaccio]], e Ramsay dà a Rickon il bentornato a casa.',
        en: 'At Winterfell, Ramsay receives [[smalljon-umber|Smalljon Umber]], who has come to ally with the Boltons against [[jon-snow|Jon Snow]] and the wildlings. They talk about their fathers, and Ramsay claims that [[roose-bolton|Roose]] was poisoned by his enemies, which the Smalljon does not believe. The Smalljon refuses to kneel, since Roose betrayed [[robb-stark|Robb Stark]], but brings Ramsay a gift: two hooded prisoners, [[osha|Osha]] and Ned Stark’s youngest son, [[rickon-stark|Rickon]]. When Ramsay asks for proof, an Umber man brings in the severed head of the direwolf [[shaggydog|Shaggydog]], and Ramsay welcomes Rickon home.',
      },
    ),
    onScreen(
      [54, 341],
      { it: 'Mele e una lettera', en: 'Apples and a letter' },
      {
        it: 'A Grande Inverno [[osha|Osha]] viene portata davanti a Ramsay, che dice che [[rickon-stark|Rickon]] per lui ha un valore, mentre lei forse no. Osha rinnega gli Stark e cerca di sedurlo, mentre tenta di prendere il coltello con cui lui sbucciava le mele. Ramsay le racconta che [[theon-greyjoy|Theon]] ha confessato tutto, anche di come lei aveva sedotto Theon per liberare Rickon e [[bran-stark|Bran]]. Quando Osha si avventa su di lui, Ramsay le taglia la gola e torna alla sua mela. Poi la lettera di Ramsay raggiunge [[jon-snow|Jon]] a Castello Nero: Ramsay ha con sé Rickon e pretende che [[sansa-stark|Sansa]] gli venga restituita, altrimenti massacrerà i bruti e darà Jon e Rickon in pasto ai cani.',
        en: 'At Winterfell, [[osha|Osha]] is brought before Ramsay, who says that [[rickon-stark|Rickon]] has value to him but she may not. Osha denounces the Starks and tries to seduce him, reaching for the knife he has been using to peel apples. Ramsay tells her that [[theon-greyjoy|Theon]] confessed everything, including how she seduced Theon to free Rickon and [[bran-stark|Bran]]. When she lunges, he slashes her throat and goes back to his apple. Then Ramsay’s letter reaches [[jon-snow|Jon]] at Castle Black: Ramsay holds Rickon, and demands that [[sansa-stark|Sansa]] be returned to him, or he will slaughter the wildlings and feed Jon and Rickon to his dogs.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'L’ultimo gioco', en: 'The last game' },
      {
        it: 'Al colloquio Ramsay offre il perdono a [[jon-snow|Jon]] e ai suoi uomini del Nord se gli consegneranno [[sansa-stark|Sansa]], e rifiuta di risolvere la questione in duello. Il giorno della battaglia taglia le corde di [[rickon-stark|Rickon]], dice al ragazzo di correre dal fratello e uccide Rickon con una freccia poco prima che Jon lo raggiunga. Gli arcieri di Ramsay scagliano una raffica dopo l’altra nella mischia, uccidendo anche i suoi uomini, e il suo muro di scudi accerchia l’esercito di Jon finché non arrivano i cavalieri della Valle. Ramsay si ritira dentro Grande Inverno, ma un gigante sfonda le porte. Jon para le frecce di Ramsay con uno scudo e lo picchia a sangue. Quella notte, ai canili, Sansa si allontana mentre i cani affamati di Ramsay cominciano a sbranarlo.',
        en: 'At the parley Ramsay offers to pardon [[jon-snow|Jon]] and his northmen if they hand over [[sansa-stark|Sansa]], and refuses to settle the matter in single combat. On the day of the battle he cuts [[rickon-stark|Rickon]]’s bonds, tells the boy to run to his brother, and shoots Rickon dead just before Jon reaches him. Ramsay’s archers fire volley after volley into the melee, killing his own men too, and his shield wall surrounds Jon’s army until the knights of the Vale arrive. Ramsay retreats into Winterfell, but a giant breaks down the gates. Jon blocks Ramsay’s arrows with a shield and beats him bloody. That night, in the kennels, Sansa walks away as Ramsay’s starving hounds begin to tear him apart.',
      },
    ),
    inBooks(
      [53, 284],
      { it: 'In partenza per la guerra', en: 'Riding to war' },
      {
        it: 'A Forte Terrore Ramsay riceve [[arnolf-karstark|Arnolf Karstark]] e Hother Umber, e manda [[big-walder-frey|Grande Walder]] e [[little-walder-frey|Piccolo Walder]] a prendere Reek nelle segrete. Ramsay deride il prigioniero distrutto davanti agli ospiti, e Arnolf riconosce in lui [[theon-greyjoy|Theon]], il pupillo degli Stark. Reek considera Ramsay un padrone misericordioso. Ramsay gli promette un bagno, perché sta per partire per la guerra e gli serve l’aiuto di Reek per portare a casa la sua sposa vergine.',
        en: 'At the Dreadfort, Ramsay receives [[arnolf-karstark|Arnolf Karstark]] and Hother Umber, and has [[big-walder-frey|Big Walder]] and [[little-walder-frey|Little Walder]] bring Reek up from the dungeons. Ramsay taunts the broken prisoner in front of his guests, and Arnolf recognises him as [[theon-greyjoy|Theon]], Stark’s ward. Reek thinks of Ramsay as a merciful master. Ramsay promises Reek a bath, because he is going to war and Reek must help him fetch his maiden bride.',
      },
    ),
    inBooks(
      [53, 292],
      { it: 'La caduta di Moat Cailin', en: 'The fall of Moat Cailin' },
      {
        it: 'Ramsay manda [[theon-greyjoy|Theon]] sotto una bandiera di pace dagli uomini di ferro affamati di Moat Cailin, con le condizioni di resa. La guarnigione si arrende in cambio di promesse di cibo e di pace, e Ramsay fa uccidere tutti e impalarli lungo la strada. Soddisfatto del successo di Reek, gli offre una ricompensa a scelta. Reek chiede soltanto vino forte, e Ramsay lo umilia promuovendolo al rango di cane. Poi arriva [[roose-bolton|Roose]] con gli uomini dei Frey e con la ragazza che Ramsay dovrà sposare come Arya Stark, che Theon sa essere [[jeyne-poole|Jeyne Poole]].',
        en: 'Ramsay sends [[theon-greyjoy|Theon]] under a peace banner to the starving ironborn of Moat Cailin, with terms of surrender. The garrison yields on promises of food and peace, and Ramsay has every man killed and staked along the road. Pleased with Reek’s success, he offers a reward of Reek’s choosing. Reek asks only for strong wine, and Ramsay humiliates him by promoting him to the rank of a dog. Then [[roose-bolton|Roose]] arrives with Frey men and the girl Ramsay is to marry as Arya Stark, whom Theon knows to be [[jeyne-poole|Jeyne Poole]].',
      },
    ),
    inBooks(
      [55, 304],
      { it: 'Il rimprovero di un padre', en: 'A father’s reproach' },
      {
        it: 'A Città delle Tombe Ramsay torna dalla ricerca di alcuni Frey scomparsi e lancia a [[theon-greyjoy|Theon]] una testa mozzata in putrefazione. Al banchetto [[roose-bolton|Roose]] rimprovera al figlio di attirare l’attenzione con i suoi divertimenti crudeli: gli uomini del Nord disprezzano i loro alleati e accettano Casa Bolton solo a malincuore. Roose zittisce con rabbia Ramsay, che parla apertamente del proprio ruolo nel sacco di Grande Inverno. Poi Roose dice che [[stannis-baratheon|Stannis]] ha lasciato la Barriera, e che Ramsay sposerà la sua promessa a Grande Inverno, non a Città delle Tombe. Roose porta via Theon, e Ramsay ordina a Theon di riferirgli tutto e di non dire nulla di come è stato trattato.',
        en: 'At Barrowton, Ramsay returns from searching for some missing Freys and throws [[theon-greyjoy|Theon]] a rotting severed head. At the feast [[roose-bolton|Roose]] reproaches Ramsay for drawing attention with his cruel amusements: the northmen despise their allies and accept House Bolton only grudgingly. Roose angrily silences Ramsay for openly discussing his part in the sack of Winterfell. Then Roose says that [[stannis-baratheon|Stannis]] has left the Wall, and that Ramsay will wed his bride at Winterfell, not Barrowton. Roose takes Theon away, and Ramsay tells Theon to report everything and say nothing about his treatment.',
      },
    ),
    inBooks(
      [60, 309],
      { it: 'Nozze nel parco degli dèi', en: 'A wedding in the godswood' },
      {
        it: 'Con un gelo pungente su Grande Inverno e [[stannis-baratheon|Stannis]] in marcia, Ramsay sposa nel parco degli dèi del castello la ragazza presentata come Arya Stark. È [[jeyne-poole|Jeyne Poole]], ed è [[theon-greyjoy|Theon]] ad accompagnarla all’altare. Un bardo di nome Abel arriva senza essere invitato, con sei donne, per suonare alle nozze. Dopo il banchetto nella sala grande, Ramsay chiama Theon nelle sue stanze nella Grande Fortezza, gli fa tagliare con un coltello i vestiti di Jeyne e gli ordina di prepararla per la notte di nozze.',
        en: 'With a hard frost on Winterfell and [[stannis-baratheon|Stannis]] on the march, Ramsay marries the girl presented as Arya Stark in the castle’s godswood. She is [[jeyne-poole|Jeyne Poole]], and [[theon-greyjoy|Theon]] gives her away. A bard named Abel arrives uninvited with six women to perform for the wedding. After the feast in the Great Hall, Ramsay calls Theon to his chambers in the Great Keep, makes him cut away Jeyne’s clothes with a knife and orders him to prepare her for bedding.',
      },
    ),
    inBooks(
      [51, 323],
      { it: 'Sangue nella sala grande', en: 'Blood in the Great Hall' },
      {
        it: 'Nella sala grande di Grande Inverno Hosteen Frey annuncia che [[little-walder-frey|Piccolo Walder]] è stato ucciso, e [[big-walder-frey|Grande Walder]] accusa gli uomini dei Manderly. Quando lord Wyman Manderly insulta il ragazzo morto e Casa Frey, Hosteen lo aggredisce, e scoppia una rissa sanguinosa. Tra i morti c’è Luton, uno degli uomini di Ramsay. Ramsay e [[roose-bolton|Roose]] fermano la rissa, dicendo ai lord di rivolgere la loro rabbia contro [[stannis-baratheon|Stannis]]. Quella stessa notte [[theon-greyjoy|Theon]] e le donne di Abel portano la sposa di Ramsay fuori dalla sua stanza, e Theon salta con lei dagli spalti.',
        en: 'In the Great Hall of Winterfell, Hosteen Frey announces that [[little-walder-frey|Little Walder]] has been killed, and [[big-walder-frey|Big Walder]] blames the Manderly men. When Lord Wyman Manderly insults the dead boy and House Frey, Hosteen attacks him, and a bloody fight breaks out. One of the dead is Luton, one of Ramsay’s men. Ramsay and [[roose-bolton|Roose]] quell the fight, telling the lords to turn their anger on [[stannis-baratheon|Stannis]]. That same night, [[theon-greyjoy|Theon]] and Abel’s women take Ramsay’s bride out of her room, and Theon jumps with her from the battlements.',
      },
    ),
    inBooks(
      [52, 341],
      { it: 'Una lettera per Castello Nero', en: 'A letter to Castle Black' },
      {
        it: 'Ramsay scrive a [[jon-snow|Jon]] a Castello Nero. Nella lettera sostiene che [[stannis-baratheon|Stannis]] è morto dopo una battaglia di sette giorni, di tenere prigioniero [[mance-rayder|Mance Rayder]] e di aver scuoiato le mogli di lancia venute con Mance. Ramsay rivuole la sua sposa. Pretende anche [[theon-greyjoy|Theon]], [[melisandre|Melisandre]], [[val|Val]], il bambino che Ramsay crede figlio di Mance, e la regina [[selyse-baratheon|Selyse]] con la figlia [[shireen-baratheon|Shireen]]. Per questa lettera Jon decide di andare di persona a Grande Inverno e di far rispondere Ramsay delle sue parole.',
        en: 'Ramsay writes to [[jon-snow|Jon]] at Castle Black. In his letter he claims that [[stannis-baratheon|Stannis]] is dead after a battle of seven days, that he holds [[mance-rayder|Mance Rayder]] captive, and that he has flayed the spearwives who came with Mance. Ramsay wants his bride back. He also demands [[theon-greyjoy|Theon]], [[melisandre|Melisandre]], [[val|Val]], the baby Ramsay takes for Mance’s son, and Queen [[selyse-baratheon|Selyse]] and her daughter [[shireen-baratheon|Shireen]]. The letter makes Jon decide to ride to Winterfell himself and make Ramsay answer for his words.',
      },
    ),
  ],
  'big-walder-frey': [
    inBooks(
      [13, 90],
      { it: 'Il pupillo dei Gemelli', en: 'The ward from the Twins' },
      {
        it: 'Grande Walder Frey è uno dei due nipoti di [[walder-frey|lord Walder Frey]] mandati a Grande Inverno come pupilli, secondo il patto tra Robb e lord Walder. Lo chiamano Grande Walder perché è più vecchio di cinquantadue giorni del cugino [[little-walder-frey|Piccolo Walder]], anche se ora è più basso di mezzo piede. Nel cortile i due giostrano contro i bersagli, e Grande Walder sta in sella meglio. Quando Piccolo Walder prende in giro [[hodor|Hodor]], al rimprovero del maestro [[luwin|Luwin]] Grande Walder ha almeno la decenza di vergognarsi.',
        en: 'Big Walder Frey is one of two grandsons of [[walder-frey|Lord Walder Frey]] sent to Winterfell as wards, under the pact between Robb and Lord Walder. He is called Big Walder because he is fifty-two days older than his cousin [[little-walder-frey|Little Walder]], though now he is half a foot shorter. In the yard the two joust at the quintains, and Big Walder sits his horse better. When Little Walder mocks [[hodor|Hodor]], Big Walder has the grace to look ashamed at Maester [[luwin|Luwin]]’s rebuke.',
      },
    ),
    inBooks(
      [15, 109],
      { it: 'La linea di successione', en: 'The line of succession' },
      {
        it: 'Un corvo porta la notizia che Robb ha vinto una battaglia a Oxcross, e che [[stevron-frey|ser Stevron Frey]], l’erede dei Gemelli, è morto. Grande Walder dice che conta solo [[tywin-lannister|lord Tywin]], e la cosa turba [[bran-stark|Bran]]. Nessuno dei due Walder piange lo zio, che era vecchissimo e sempre stanco. Quando [[little-walder-frey|Piccolo Walder]] chiede chi sia l’erede adesso, Grande Walder elenca la linea di successione, a cominciare dal figlio maggiore di Stevron. Il maestro [[luwin|Luwin]] dice ai ragazzi che dovrebbero vergognarsi.',
        en: 'A raven brings word that Robb has won a battle at Oxcross, and that Ser [[stevron-frey|Stevron Frey]], the heir to the Twins, has died. Big Walder says that only Lord [[tywin-lannister|Tywin]] matters, which troubles [[bran-stark|Bran]]. Neither Walder grieves for their uncle, who was very old and always tired. When [[little-walder-frey|Little Walder]] asks who is heir now, Big Walder recites the line of succession, starting with Stevron’s eldest son. Maester [[luwin|Luwin]] tells the boys they should be ashamed.',
      },
    ),
    // The sixth stage, the North (#1974).
    inBooks(
      [53, 284, 'a-bath-for-reek'],
      { it: 'A prendere Reek', en: 'Fetching Reek' },
      {
        it: 'A Forte Terrore Grande Walder e il cugino [[little-walder-frey|Piccolo Walder]] scendono nelle segrete ed entrano nella cella di un prigioniero debole e maleodorante che si fa chiamare Reek. L’uomo distrutto ha paura dei due ragazzi di otto anni. Lo portano da [[ramsay-snow|Ramsay]], che è con [[arnolf-karstark|Arnolf Karstark]] e Hother Umber, e Arnolf riconosce nel prigioniero [[theon-greyjoy|Theon]], il pupillo degli Stark.',
        en: 'At the Dreadfort, Big Walder and his cousin [[little-walder-frey|Little Walder]] go down to the dungeons and enter the cell of a weak, foul-smelling prisoner who calls himself Reek. The broken man fears even these two boys of eight. They bring him up to [[ramsay-snow|Ramsay]], who is with [[arnolf-karstark|Arnolf Karstark]] and Hother Umber, and Arnolf recognises the prisoner as [[theon-greyjoy|Theon]], Stark’s ward.',
      },
    ),
    inBooks(
      [55, 304],
      { it: 'Lord Snow', en: 'Lord Snow' },
      {
        it: 'A Città delle Tombe [[ramsay-snow|Ramsay]] e i suoi uomini tornano dalla ricerca di alcuni Frey scomparsi, e Ramsay lancia a [[theon-greyjoy|Theon]] una testa mozzata in putrefazione. A Theon viene ordinato di sistemare i cavalli, e Grande Walder lo segue. Theon nota che Grande Walder non ha la cattiveria del cugino. Quando Theon chiede di chi fosse la testa, Grande Walder risponde che era solo di un vecchio che aveva chiamato Ramsay “lord Snow”.',
        en: 'At Barrowton, [[ramsay-snow|Ramsay]] and his men return from searching for some missing Freys, and Ramsay throws [[theon-greyjoy|Theon]] a rotting severed head. Theon is ordered to put away the horses, and Big Walder follows him. Theon notes that Big Walder does not share his cousin’s malice. When Theon asks whose head it was, Big Walder answers that it belonged to just an old man who called Ramsay “Lord Snow”.',
      },
    ),
    inBooks(
      [51, 323],
      { it: 'L’argento dovuto', en: 'Silver owed' },
      {
        it: 'Nella sala grande di Grande Inverno Hosteen Frey annuncia che [[little-walder-frey|Piccolo Walder]], il cugino di Grande Walder, è stato ucciso. Grande Walder accusa gli uomini dei Manderly, dicendo che il ragazzo era uscito a riscuotere dell’argento che gli era dovuto. La lite diventa una rissa sanguinosa tra i Frey e gli uomini di Porto Bianco, finché [[roose-bolton|Roose]] e [[ramsay-snow|Ramsay]] non dicono ai lord di rivolgere la loro rabbia contro [[stannis-baratheon|Stannis]].',
        en: 'In the Great Hall of Winterfell, Hosteen Frey announces that [[little-walder-frey|Little Walder]], Big Walder’s cousin, has been killed. Big Walder blames the Manderly men, saying that the boy went out to collect some silver owed to him. The quarrel turns into a bloody fight between the Freys and the White Harbor men, until [[roose-bolton|Roose]] and [[ramsay-snow|Ramsay]] tell the lords to turn their anger on [[stannis-baratheon|Stannis]].',
      },
    ),
  ],
  'little-walder-frey': [
    inBooks(
      [13, 90],
      { it: 'Un mantello di pelle di lupo', en: 'A wolfskin cloak' },
      {
        it: 'Piccolo Walder Frey è un nipote di [[walder-frey|lord Walder Frey]], mandato a Grande Inverno come pupillo con il cugino [[big-walder-frey|Grande Walder]]. È alto e robusto, e nei giochi dei ragazzi era spesso lui il signore del guado, finché [[shaggydog|Cagnaccio]] non lo ha morso perché aveva colpito [[rickon-stark|Rickon]] con un bastone. Nel cortile chiama [[hodor|Hodor]] un brutto cavallo e lo urta con il proprio destriero. Quando [[bran-stark|Bran]] minaccia di aizzargli contro [[summer-direwolf|Estate]], Piccolo Walder dice che vorrebbe un mantello di pelle di lupo.',
        en: 'Little Walder Frey is a grandson of [[walder-frey|Lord Walder Frey]], sent to Winterfell as a ward with his cousin [[big-walder-frey|Big Walder]]. He is tall and stout, and in the boys’ games he was often lord of the crossing, until [[shaggydog|Shaggydog]] bit him for hitting [[rickon-stark|Rickon]] with a stick. In the yard he calls [[hodor|Hodor]] an ugly horse and bumps him with his own mount. When [[bran-stark|Bran]] threatens to set [[summer-direwolf|Summer]] on him, Little Walder says he wants a wolfskin cloak.',
      },
    ),
    inBooks(
      [15, 109],
      { it: 'Una folla di eredi', en: 'A crowd of heirs' },
      {
        it: 'Quando un corvo porta la notizia della vittoria di Robb a Oxcross e della morte di [[stevron-frey|ser Stevron Frey]], Piccolo Walder non mostra alcun dolore per il vecchio zio. Chiede chi sia l’erede adesso, e il cugino [[big-walder-frey|Grande Walder]] gli elenca la linea di successione dei Gemelli. Piccolo Walder trova il nuovo erede troppo vecchio, e chiede se un giorno potrebbe diventare lord anche lui. Il maestro [[luwin|Luwin]] dice ai ragazzi che dovrebbero vergognarsi.',
        en: 'When a raven brings news of Robb’s victory at Oxcross and of the death of Ser [[stevron-frey|Stevron Frey]], Little Walder shows no grief for his old uncle. He asks who is heir now, and his cousin [[big-walder-frey|Big Walder]] lists the line of succession at the Twins for him. Little Walder thinks the new heir too old, and asks whether he himself might be lord one day. Maester [[luwin|Luwin]] tells the boys they should be ashamed.',
      },
    ),
    // The sixth stage, the North (#1974).
    inBooks(
      [53, 284, 'a-bath-for-reek'],
      { it: 'Giù nelle segrete', en: 'Into the dungeons' },
      {
        it: 'A Forte Terrore Piccolo Walder e il cugino [[big-walder-frey|Grande Walder]] scendono nelle segrete, alla cella del prigioniero chiamato Reek. L’uomo distrutto si rannicchia terrorizzato davanti ai due Frey di otto anni. I ragazzi lo portano da [[ramsay-snow|Ramsay]], che lo deride davanti ad [[arnolf-karstark|Arnolf Karstark]] e a Hother Umber, e Arnolf riconosce nel prigioniero [[theon-greyjoy|Theon]], il pupillo degli Stark.',
        en: 'At the Dreadfort, Little Walder and his cousin [[big-walder-frey|Big Walder]] go down to the dungeons, to the cell of the prisoner called Reek. The broken man cowers in terror before the two eight-year-old Freys. The boys bring him up to [[ramsay-snow|Ramsay]], who taunts him in front of [[arnolf-karstark|Arnolf Karstark]] and Hother Umber, and Arnolf recognises the prisoner as [[theon-greyjoy|Theon]], Stark’s ward.',
      },
    ),
    inBooks(
      [51, 323],
      { it: 'Trovato morto', en: 'Found dead' },
      {
        it: 'A Grande Inverno, bloccata dalla neve, Piccolo Walder viene ucciso. Nella sala grande lo zio Hosteen Frey annuncia la morte, e [[big-walder-frey|Grande Walder]] accusa gli uomini dei Manderly, dicendo che Piccolo Walder era uscito a riscuotere dell’argento che gli era dovuto. Quando lord Wyman Manderly insulta il ragazzo morto e Casa Frey, Hosteen aggredisce lord Wyman, e scoppia una rissa sanguinosa finché [[roose-bolton|Roose]] e [[ramsay-snow|Ramsay]] non la fermano.',
        en: 'At snowbound Winterfell, Little Walder is killed. In the Great Hall his uncle Hosteen Frey announces the death, and [[big-walder-frey|Big Walder]] blames the Manderly men, saying that Little Walder went out to collect silver owed to him. When Lord Wyman Manderly insults the dead boy and House Frey, Hosteen attacks Lord Wyman, and a bloody fight breaks out until [[roose-bolton|Roose]] and [[ramsay-snow|Ramsay]] stop it.',
      },
    ),
  ],
  'wyman-manderly': [
    inBooks(
      [60, 90],
      { it: 'Nessun principe è mai in ritardo', en: 'No prince is ever late' },
      {
        it: 'Wyman Manderly, il grassissimo lord di Porto Bianco, arriva a Grande Inverno per la festa del raccolto con affari da discutere. [[bran-stark|Bran]] lo accoglie dal seggio alto del padre, e Wyman gli assicura che nessun principe è mai in ritardo. Sostiene che Porto Bianco dovrebbe battere moneta e costruire una flotta per il regno di Robb. Chiede della cugina rimasta vedova, [[donella-hornwood|lady Hornwood]], e si offre di sposarla lui stesso o di darle in sposo il figlio [[wendel-manderly|Wendel]]. [[tywin-lannister|Lord Tywin]] gli ha offerto di riscattare l’altro figlio se abbandonerà Robb, ma Wyman ha rifiutato.',
        en: 'Wyman Manderly, the very fat Lord of White Harbor, comes to Winterfell for the harvest feast with business to discuss. [[bran-stark|Bran]] welcomes him from his father’s high seat, and Wyman assures him that no prince is ever late. He argues that White Harbor should mint coin and build a fleet for Robb’s kingdom. He asks after his widowed cousin, [[donella-hornwood|Lady Hornwood]], and offers to marry her himself or give her his son [[wendel-manderly|Wendel]]. [[tywin-lannister|Lord Tywin]] has offered to ransom his other son if he abandons Robb; Wyman has refused.',
      },
    ),
    inBooks(
      [60, 109],
      { it: 'Le terre degli Hornwood', en: 'The Hornwood' },
      {
        it: 'Dopo la festa del raccolto il bastardo di [[roose-bolton|Roose Bolton]] ha preso con la forza in moglie [[donella-hornwood|lady Hornwood]], e Wyman Manderly ne ha occupato il castello per proteggerlo. Ora [[rodrik-cassel|ser Rodrik]] è tornato da est con un prigioniero accusato di averla uccisa. Uomini dei Manderly e dei Bolton si battono per le terre degli Hornwood, e Rodrik non ha la forza di fermarli.',
        en: 'After the harvest feast the bastard of [[roose-bolton|Roose Bolton]] took [[donella-hornwood|Lady Hornwood]] as his wife by force, and Wyman Manderly took her castle to keep it safe. Now Ser [[rodrik-cassel|Rodrik]] has come back from the east with a prisoner held for her murder. Manderly and Bolton men are fighting over the Hornwood, and Rodrik does not have the strength to stop them.',
      },
    ),
    // The sixth stage, the North (#1974).
    onScreen(
      [60, 344],
      { it: 'Il Lupo Bianco', en: 'The White Wolf' },
      {
        it: 'Nella sala grande di Grande Inverno la giovane [[lyanna-mormont|Lyanna Mormont]] ricorda a lord Wyman che il figlio di lui è stato assassinato alle Nozze Rosse, eppure lui ha rifiutato la chiamata degli Stark. Wyman si alza e ammette che Lyanna parla con durezza, ma dice il vero. Dopo che suo figlio è morto per il Giovane Lupo, ha ignorato la chiamata di [[jon-snow|Jon]] per non far morire altri Manderly per una causa persa, ma ha sbagliato: Jon ha vendicato le Nozze Rosse. Wyman proclama Jon Lupo Bianco, Re del Nord, sguaina la spada e si inginocchia, e [[robett-glover|Robett Glover]] e gli altri lord lo seguono.',
        en: 'In the great hall of Winterfell, the young [[lyanna-mormont|Lyanna Mormont]] reminds Lord Wyman that his son was murdered at the Red Wedding, yet he refused the Stark summons. Wyman stands and admits that she speaks harshly but truly. After his son died for the Young Wolf, he ignored [[jon-snow|Jon]]’s call to keep more Manderlys from dying for a lost cause, but he was wrong: Jon has avenged the Red Wedding. Wyman names Jon the White Wolf, the King in the North, bares his sword and kneels, and [[robett-glover|Robett Glover]] and the other lords follow.',
      },
    ),
    inBooks(
      [60, 291],
      { it: 'La Corte del Tritone', en: 'The Merman’s Court' },
      {
        it: 'Nella Corte del Tritone di Porto Bianco lord Wyman riceve [[davos-seaworth|Davos]], che gli chiede di allearsi con [[stannis-baratheon|Stannis]]. A corte ci sono degli inviati dei Frey, che hanno riportato i resti di [[wendel-manderly|Wendel]], il figlio di Wyman. Sostengono che alle Nozze Rosse [[robb-stark|Robb Stark]] si sia trasformato in lupo e abbia ucciso Wendel. Davos dubita del loro racconto, e uno dei Frey lo sfida, ma Wyman impedisce lo scontro. La giovane nipote di Wyman prende apertamente posizione contro i Frey. Poi lord Wyman chiede la testa di Davos, e lo fa trascinare nella Tana del Lupo come traditore, sotto gli occhi dei Frey.',
        en: 'In the Merman’s Court at White Harbor, Lord Wyman receives [[davos-seaworth|Davos]], who asks him to ally with [[stannis-baratheon|Stannis]]. Frey envoys are at court, having brought home the remains of Wyman’s son [[wendel-manderly|Wendel]]. They claim that [[robb-stark|Robb Stark]] turned into a wolf at the Red Wedding and killed Wendel. Davos doubts their story, and one of the Freys challenges him, but Wyman prevents the fight. Wyman’s young granddaughter speaks out boldly against the Freys. Then Lord Wyman calls for Davos’s head, and has him dragged to the Wolf’s Den as a traitor, with the Freys looking on.',
      },
    ),
    inBooks(
      [60, 301],
      { it: 'Un debito con gli Stark', en: 'A debt to the Starks' },
      {
        it: 'In una stanza del Castello Nuovo, raggiunta per passaggi segreti, mentre i Frey banchettano al piano di sopra, lord Wyman si scusa con [[davos-seaworth|Davos]]: al posto di Davos è stato decapitato un criminale, perché Approdo del Re liberi il figlio di Wyman tenuto in ostaggio. Wyman dice che la nipote [[wylla-manderly|Wylla]] è stata coraggiosa a parlare così, e chiama assassinio la morte del figlio [[wendel-manderly|Wendel]]. Insieme a [[robett-glover|Robett Glover]] racconta a Davos della crudeltà di [[ramsay-snow|Ramsay]] e del ruolo di [[roose-bolton|Roose]] nelle Nozze Rosse. Wyman offre a [[stannis-baratheon|Stannis]] la sua flotta, il suo argento e i suoi cavalieri a un solo prezzo: Davos deve riportare a casa [[rickon-stark|Rickon]]. [[wex-pyke|Wex]] mostra loro su una mappa dove è andato Rickon.',
        en: 'In a room of the New Castle, reached by secret passages, while the Freys feast above, Lord Wyman apologises to [[davos-seaworth|Davos]]: a criminal was beheaded in Davos’s place, so that King’s Landing would release Wyman’s son held hostage. Wyman says that his granddaughter [[wylla-manderly|Wylla]] was brave to speak as she did, and calls his son [[wendel-manderly|Wendel]]’s death murder. With [[robett-glover|Robett Glover]], he tells Davos of [[ramsay-snow|Ramsay]]’s cruelty and of [[roose-bolton|Roose]]’s part in the Red Wedding. Wyman offers his fleet, his silver and his knights to [[stannis-baratheon|Stannis]] at one price: Davos must bring home [[rickon-stark|Rickon]]. [[wex-pyke|Wex]] shows them on a map where Rickon went.',
      },
    ),
    inBooks(
      [60, 318],
      { it: 'Accusato dai Frey', en: 'Accused by the Freys' },
      {
        it: 'Lord Wyman è tra i lord chiusi con l’esercito di [[roose-bolton|Roose]] dentro Grande Inverno, bloccata dalla neve, dove il cibo scarseggia e continuano a morire degli uomini. Nella sala grande Hosteen e Aenys Frey accusano Wyman della scomparsa dei loro tre parenti, gli inviati venuti a Porto Bianco. Si arriva quasi a un duello, finché lady [[barbrey-dustin|Barbrey Dustin]] e Roger Ryswell non li calmano, mentre Roose non fa nulla.',
        en: 'Lord Wyman is among the lords shut inside snowbound Winterfell with [[roose-bolton|Roose]]’s host, where food is short and men keep dying. In the Great Hall, Hosteen and Aenys Frey blame Wyman for the disappearance of their three kinsmen, the envoys who came to White Harbor. It almost comes to a duel before Lady [[barbrey-dustin|Barbrey Dustin]] and Roger Ryswell calm them down, while Roose does nothing.',
      },
    ),
    inBooks(
      [60, 323],
      { it: 'Sotto il mento', en: 'Under his chins' },
      {
        it: 'Nella sala grande di Grande Inverno Hosteen Frey annuncia che [[little-walder-frey|Piccolo Walder]] è stato ucciso, e [[big-walder-frey|Grande Walder]] accusa gli uomini dei Manderly. Quando lord Wyman insulta il ragazzo morto e Casa Frey, Hosteen sguaina la spada e lo ferisce sotto il mento, e Wyman crolla. I cavalieri di Wyman accorrono a difenderlo, e nella rissa muoiono sei uomini di Porto Bianco e due Frey. [[roose-bolton|Roose]] e [[ramsay-snow|Ramsay]] dicono ai lord di rivolgere la loro rabbia contro [[stannis-baratheon|Stannis]], e Hosteen giura che, dopo la testa di Stannis, verranno a prendersi quella di Wyman.',
        en: 'In the Great Hall of Winterfell, Hosteen Frey announces that [[little-walder-frey|Little Walder]] has been killed, and [[big-walder-frey|Big Walder]] blames the Manderly men. When Lord Wyman insults both the dead boy and House Frey, Hosteen draws his sword and slashes him under his chins, and Wyman collapses. His knights leap to defend him, and in the fight six White Harbor men die, along with two Freys. [[roose-bolton|Roose]] and [[ramsay-snow|Ramsay]] tell the lords to turn their anger on [[stannis-baratheon|Stannis]], and Hosteen swears that after Stannis’s head, they will come for Wyman’s.',
      },
    ),
  ],
  'donella-hornwood': [
    inBooks(
      [13, 90],
      { it: 'La vedova', en: 'The widow' },
      {
        it: 'Il marito di Donella Hornwood è morto sulla Forca Verde e il suo unico figlio nel Bosco dei Sussurri. Lei arriva a Grande Inverno per la festa del raccolto, in lutto. Avverte [[bran-stark|Bran]] e [[rodrik-cassel|ser Rodrik]] che il figlio bastardo di Roose Bolton sta radunando uomini a Forte Terrore, e che lui e un servo crudele chiamato Reek vanno a caccia insieme, e non di cervi. Teme che voglia le sue terre. Si sposerà se le verrà ordinato, ma rifiuta il cugino Wyman Manderly, e lascia capire che prenderebbe Rodrik.',
        en: 'The husband of Donella Hornwood died on the Green Fork and her only son in the Whispering Wood. She comes to Winterfell for the harvest feast, grieving. She warns [[bran-stark|Bran]] and Ser [[rodrik-cassel|Rodrik]] that Roose Bolton’s bastard son is massing men at the Dreadfort, and that he and a cruel servant called Reek hunt together, and not for deer. She fears he covets her lands. She will marry if commanded, but turns down her cousin Wyman Manderly, and hints that she would take Rodrik.',
      },
    ),
    inBooks(
      [14, 102],
      { it: 'Presa con la forza', en: 'Taken by force' },
      {
        it: 'Poco dopo la festa del raccolto il bastardo di [[roose-bolton|Roose Bolton]] ha preso Donella Hornwood con la forza e l’ha fatta sua moglie. Alla festa lei aveva detto di temere che lui volesse le sue terre. Lord Wyman Manderly ha occupato il castello di lei per proteggerlo, e [[rodrik-cassel|ser Rodrik]] è partito verso est per sedare la rivolta e fare giustizia.',
        en: 'Soon after the harvest feast, the bastard of [[roose-bolton|Roose Bolton]] took Donella Hornwood by force and made her his wife. At the feast she had said she feared he coveted her lands. Lord Wyman Manderly has taken her castle to keep it safe, and Ser [[rodrik-cassel|Rodrik]] has ridden east to put down the uprising and see that justice is done.',
      },
    ),
    inBooks(
      [15, 109],
      { it: 'Giustizia da est', en: 'Justice from the east' },
      {
        it: 'Donella Hornwood è morta. [[rodrik-cassel|Ser Rodrik]] torna a Grande Inverno con un uomo chiamato Reek, il servo del bastardo di [[roose-bolton|Roose Bolton]]. Il bastardo l’ha costretta a sposarlo e a firmare un testamento che lo nominava suo erede, e a [[bran-stark|Bran]] viene detto che poi lui e Reek l’hanno uccisa, e che gli uomini di Rodrik hanno ucciso il bastardo con le frecce mentre fuggiva a cavallo. Reek resta in vita per essere giudicato al ritorno di Robb. Ora uomini dei Manderly e dei Bolton si battono per le terre di lei.',
        en: 'Donella Hornwood is dead. Ser [[rodrik-cassel|Rodrik]] comes back to Winterfell with a man named Reek, the servant of the bastard of [[roose-bolton|Roose Bolton]]. The bastard forced her to marry him and to sign a will naming him her heir, and [[bran-stark|Bran]] is told that he and Reek then murdered her, and that Rodrik’s men shot the bastard dead as he tried to ride away. Reek is kept alive to be judged when Robb returns. Manderly and Bolton men now fight over her lands.',
      },
    ),
  ],
  // The Wall and beyond (#1488). The show and the books tell the ranging in
  // their own ways, so every story is one medium’s. Thoren Smallwood, Jarman
  // Buckwell, Mallador Locke, Stonesnake, Ebben, Dalbridge and the Lord of
  // Bones are the books’ records; Gilly and Eddison Tollett open on screen at
  // episodes 15 and 20, so their book stories are ordered there.
  'thoren-smallwood': [
    inBooks(
      [11, 80],
      { it: 'Il posto del Primo Ranger', en: 'The First Ranger’s place' },
      {
        it: 'Thoren Smallwood guida i ranger mentre il Primo Ranger è disperso. Alla vigilia della grande spedizione sostiene nel solario che il posto del lord comandante è a Castello Nero, e che il comando dovrebbe spettare a lui. [[jeor-mormont|Jeor Mormont]] non vuole sentirne parlare: non aspetterà di sapere se andrà perduta anche una terza spedizione, e [[benjen-stark|Benjen Stark]] resta il Primo Ranger finché la sua morte non sarà certa. Quando Smallwood se ne va, Mormont si lamenta che Smallwood lo abbia definito troppo vecchio per una spedizione.',
        en: 'Thoren Smallwood leads the rangers while the First Ranger is missing. On the eve of the great ranging he argues in the solar that the Lord Commander’s place is at Castle Black, and that the command should be his. [[jeor-mormont|Jeor Mormont]] will have none of it: he will not wait to learn whether a third ranging is lost, and [[benjen-stark|Benjen Stark]] is First Ranger until his death is known. Once Smallwood has gone, Mormont complains that Smallwood called him too old for a ranging.',
      },
    ),
    inBooks(
      [11, 87, 'a-year-ago'],
      { it: 'Un anno fa', en: 'A year ago' },
      {
        it: 'A Whitetree Thoren Smallwood guarda il grande albero-diga e dice di capire perché gli uomini, quando arrivarono a Westeros, temessero gli alberi del cuore e li abbattessero. Vestito con un’armatura e un mantello che gli danno un’aria più nobile di quella del lord comandante, dichiara che un anno fa nel villaggio c’erano ancora dei bruti. [[jarman-buckwell|Jarman Buckwell]] risponde che in un anno possono cambiare molte cose. Quando la colonna riparte, Smallwood ne guida l’avanguardia dietro gli esploratori di Buckwell.',
        en: 'At Whitetree, Thoren Smallwood looks at the great weirwood and says he understands why men feared the heart trees and cut them down when they first came to Westeros. Dressed in armour and a cloak that make him look more lordly than the Lord Commander, he declares that there were wildlings in the village a year ago. [[jarman-buckwell|Jarman Buckwell]] answers that much can change in a year. When the column marches on, Smallwood leads its vanguard behind Buckwell’s scouts.',
      },
    ),
    inBooks(
      [15, 117, 'three-parties'],
      { it: 'Lungo il fiume', en: 'Up the river' },
      {
        it: 'Sul Pugno dei Primi Uomini [[qhorin-halfhand|Qhorin il Monco]] porta la notizia che Mance Rayder ha dei warg e dei mammut e cerca qualcosa di potente tra le montagne, e consiglia di mandare esploratori. Il lord comandante [[jeor-mormont|Mormont]] fa partire tre gruppi. [[jarman-buckwell|Jarman Buckwell]] porta quattro uomini tra le montagne, Qhorin porta i suoi in un passo, e Thoren Smallwood guiderà un gruppo lungo il fiume.',
        en: 'On the Fist of the First Men, [[qhorin-halfhand|Qhorin Halfhand]] brings word that Mance Rayder has wargs and mammoths and is searching the mountains for some power, and advises sending scouts. Lord Commander [[jeor-mormont|Mormont]] sends out three parties. [[jarman-buckwell|Jarman Buckwell]] takes four men into the mountains, Qhorin takes his own into a pass, and Thoren Smallwood is to lead a party up the river.',
      },
    ),
    // Stage 3 (#1664), the books alone: the prologue of A Storm of Swords
    // (144), and his death at the Fist, which Samwell I (162) tells.
    inBooks(
      [21, 144],
      { it: 'Dare battaglia', en: 'Give battle' },
      {
        it: 'Delle tre pattuglie mandate in cerca dei bruti, quella di Thoren è l’unica finora tornata al Pugno dei Primi Uomini. Ha visto l’esercito dei bruti scendere lungo il Fiumelatte: per lo più donne e bambini, con pochi guerrieri. Thoren vuole dare battaglia, mentre ser [[mallador-locke|Mallador Locke]] e ser Ottyn Wythers preferirebbero ritirarsi alla Barriera. Il lord comandante [[jeor-mormont|Mormont]] vuole aspettare le pattuglie di [[jarman-buckwell|Jarman Buckwell]] e di [[qhorin-halfhand|Qhorin il Monco]]. Quella sera annuncia che all’alba marceranno contro i bruti.',
        en: 'Of the three parties sent to find the wildlings, Thoren’s is the only one so far back at the Fist of the First Men. He has seen the wildling host coming down the Milkwater: mostly women and children, with few warriors. Thoren wants to give battle, while Ser [[mallador-locke|Mallador Locke]] and Ser Ottyn Wythers would rather fall back to the Wall. Lord Commander [[jeor-mormont|Mormont]] wants to wait for the parties of [[jarman-buckwell|Jarman Buckwell]] and [[qhorin-halfhand|Qhorin Halfhand]]. That evening he announces that at dawn they will march against the wildlings.',
      },
    ),
    inBooks(
      [21, 162],
      { it: 'L’orso morto', en: 'The dead bear' },
      {
        it: 'Quando i morti attaccano il Pugno dei Primi Uomini, Thoren dirige le frecce infuocate contro di loro. Mentre i Guardiani della notte cedono, vorrebbe mandare la riserva a tenere il muro occidentale, ma il lord comandante [[jeor-mormont|Mormont]] gli fa richiamare gli uomini per aprirsi un varco e fuggire. Un orso delle nevi morto piomba sui comandanti. Thoren lo carica e con la spada quasi gli stacca la testa, ma l’orso stacca la sua. [[samwell-tarly|Sam]] lo ricorda nella fuga verso la Barriera.',
        en: 'When the dead attack the Fist of the First Men, Thoren directs the fire arrows against them. As the Night’s Watch gives way, he wants to send the reserve to hold the west wall, but Lord Commander [[jeor-mormont|Mormont]] has him call them back to cut their way out. A dead snow bear comes upon the commanders. Thoren charges it and with his longsword nearly takes its head off, but the bear takes his. [[samwell-tarly|Sam]] remembers it on the flight to the Wall.',
      },
    ),
  ],
  'eddison-tollett': [
    inBooks(
      [20, 87],
      { it: 'Tempi duri', en: 'Hard times' },
      {
        it: 'A Whitetree [[jon-snow|Jon]] viene messo in coppia con Eddison Tollett, uno scudiero dai capelli grigi detto Edd l’Addolorato, per perquisire le case vuote. Già è brutto che i morti camminino, dice Edd, e ora il lord comandante li vuole anche far parlare; i morti potrebbero mentire, o lamentarsi senza fine. Davanti a una capanna spoglia, dice di essere nato in una casa così, prima di cadere in disgrazia. Quando Jon gli chiede che cosa sia successo al villaggio, Edd risponde che preferisce non immaginarlo.',
        en: 'At Whitetree [[jon-snow|Jon]] is paired with Eddison Tollett, a grey-haired squire known as Dolorous Edd, to search the empty houses. The dead walking is bad enough, Edd says, and now the Lord Commander wants them talking too; the dead might lie, or complain without end. Shown a bare hut, he says he was born in a house like it, before he fell on hard times. Asked what happened to the village, he says he would rather not imagine.',
      },
    ),
    inBooks(
      [20, 97],
      { it: 'Tombe segrete', en: 'Secret graves' },
      {
        it: 'Alla Fortezza di Craster Edd l’Addolorato tiene il cavallo del lord comandante, e dice a [[jon-snow|Jon]] che è atteso nella sala ma il lupo deve restare fuori. Quando Jon torna a prendere un’ascia come dono d’ospite e del vino, Edd dice che il lord comandante riavrà l’ascia piantata nel cranio, e che Craster ubriaco taglierà solo un orecchio prima di ucciderli. Quando Jon gli dice che [[thoren-smallwood|Thoren Smallwood]] considera Craster un amico, Edd risponde che gli amici tra i bruti ti seppelliscono semplicemente in tombe segrete.',
        en: 'At Craster’s Keep Dolorous Edd holds the Lord Commander’s horse, and tells [[jon-snow|Jon]] he is wanted in the hall but the wolf must stay outside. When Jon comes back for an axe as a guest gift and for wine, Edd says the Lord Commander will get the axe back buried in his skull, and that a drunk Craster will only cut off an ear before he kills them. Told that [[thoren-smallwood|Thoren Smallwood]] calls Craster a friend, Edd answers that wildling friends simply bury you in secret graves.',
      },
    ),
    onScreen(
      [20, 142],
      { it: 'Niente di interessante', en: 'Nothing interesting' },
      {
        it: 'Vicino al Pugno dei Primi Uomini, Edd raccoglie sterco gelato per i fuochi con [[grenn|Grenn]] e [[samwell-tarly|Sam]]. Quando Sam parla di [[gilly|Gilly]], Edd lo schernisce: Sam la trova interessante solo perché gli ha rivolto la parola. Sam ribatte che in Edd non trova niente di interessante. Un corno suona, poi una seconda volta, ed Edd dice agli altri di tornare al Pugno invece di affrontare i bruti da soli. Al terzo squillo urla di correre. Edd e Grenn raggiungono il Pugno senza accorgersi che Sam è rimasto indietro.',
        en: 'Near the Fist of the First Men, Edd gathers frozen dung for the fires with [[grenn|Grenn]] and [[samwell-tarly|Sam]]. When Sam talks about [[gilly|Gilly]], Edd sneers that Sam only finds her interesting because she spoke to him; Sam retorts that what he finds interesting about Edd is nothing at all. A horn sounds, then a second time, and Edd tells the others to get back to the Fist rather than fight wildlings alone. At the third blast he screams at them to run. Edd and Grenn reach the Fist without noticing that Sam has been left behind.',
      },
    ),
    // Stage 3 (#1664). Craster's Keep: the show's "And Now His Watch Is
    // Ended" (24) and Samwell II (177).
    onScreen(
      [24, 177],
      { it: 'Lo sterco dei maiali', en: 'Pig muck' },
      {
        it: 'All’inizio dell’attacco al Pugno dei Primi Uomini Edd e [[grenn|Grenn]] hanno abbandonato [[samwell-tarly|Sam]], ma nella marcia verso sud si rifiutano di lasciarlo indietro. Alla Fortezza di Craster spalano lo sterco dei maiali. [[rast|Rast]] li avverte che lì non sono al sicuro: [[craster|Craster]] sacrifica i figli maschi agli Estranei e, se quelli arrivano, potrebbe consegnare loro i confratelli. Edd e Grenn non vogliono parlarne. Poi nella sala scoppia la rivolta: Craster viene ucciso, e Rast uccide il lord comandante [[jeor-mormont|Mormont]].',
        en: 'When the attack on the Fist of the First Men began, Edd and [[grenn|Grenn]] left [[samwell-tarly|Sam]] behind, but on the march south they refuse to leave him again. At Craster’s Keep they shovel out the pigsties. [[rast|Rast]] warns them they are not safe there: [[craster|Craster]] gives his newborn sons to the White Walkers, and if they come he could hand the brothers over too. Edd and Grenn will not talk about it. Then mutiny breaks out in the hall: Craster is killed, and Rast kills Lord Commander [[jeor-mormont|Mormont]].',
      },
    ),
    inBooks(
      [24, 177],
      { it: 'In fuga dalla Fortezza', en: 'Fleeing the Keep' },
      {
        it: 'Edd l’Addolorato è tra i quarantaquattro sopravvissuti del Pugno dei Primi Uomini che raggiungono la Fortezza di Craster. Il cibo è poco, e i confratelli accusano [[craster|Craster]] di nascondere le scorte. Quando Craster si scaglia contro [[clubfoot-karl|Karl Piededuro]], [[dirk|Dirk]] taglia la gola a Craster, e [[ollo-lophand|Ollo Lophand]] pugnala il lord comandante [[jeor-mormont|Mormont]]. I disertori aggrediscono le mogli di Craster. I pochi rimasti fedeli sono in minoranza, e Edd scappa con [[grenn|Grenn]] e qualcun altro.',
        en: 'Dolorous Edd is among the forty-four survivors of the Fist of the First Men who reach Craster’s Keep. Food is short, and the brothers accuse [[craster|Craster]] of hiding his stores. When Craster goes for [[clubfoot-karl|Clubfoot Karl]], [[dirk|Dirk]] slits Craster’s throat, and [[ollo-lophand|Ollo Lophand]] stabs Lord Commander [[jeor-mormont|Mormont]]. The deserters turn on Craster’s wives. The few still loyal are outnumbered, and Edd gets away with [[grenn|Grenn]] and a few others.',
      },
    ),
    onScreen(
      [39, 208],
      { it: 'La falce', en: 'The scythe' },
      {
        it: 'Edd chiede ai suoi amici che l’ultimo di loro a restare vivo bruci gli altri, perché non vuole tornare dopo la morte. La notte dell’attacco [[jon-snow|Jon]] scende a combattere e lascia Edd al comando in cima alla Barriera. Edd fa calare la falce: un’enorme lama appesa a una catena spazza la parete della Barriera e falcia i bruti che si arrampicano. Quando i bruti si ritirano nella foresta, Edd dice che [[mance-rayder|Mance]] stava solo saggiando le difese.',
        en: 'Edd asks his friends that whichever of them is the last alive burn the others, since he does not want to come back after death. On the night of the attack, [[jon-snow|Jon]] goes down into the fight and leaves Edd in command on top of the Wall. Edd has the scythe dropped: a huge blade on a chain swings along the face of the Wall and mows down the climbing wildlings. As the wildlings pull back into the forest, Edd says that [[mance-rayder|Mance]] was only testing the defences.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [43, 279],
      { it: 'Il ceppo', en: 'The block' },
      {
        it: 'Edd siede accanto a [[samwell-tarly|Sam]] mentre il Lord Comandante [[jon-snow|Jon Snow]] assegna gli incarichi, e i due si scambiano uno sguardo perplesso quando Jon nomina [[alliser-thorne|Alliser Thorne]] Primo Ranger. Quando [[janos-slynt|Janos Slynt]] rifiuta di restaurare Guardia Grigia e insulta Jon, Jon lo fa portare fuori. All’inizio Alliser sbarra la strada a Edd, poi si fa da parte, ed Edd e altri due confratelli trascinano Janos nel cortile. Edd costringe Janos a piegarsi sul ceppo e guarda Jon decapitarlo.',
        en: 'Edd sits with [[samwell-tarly|Sam]] as Lord Commander [[jon-snow|Jon Snow]] hands out assignments, and the two exchange a puzzled look when Jon names [[alliser-thorne|Alliser Thorne]] First Ranger. When [[janos-slynt|Janos Slynt]] refuses to restore Greyguard and insults Jon, the Lord Commander orders Janos taken outside. Alliser at first blocks Edd, then steps aside, and Edd and two other brothers drag Janos into the yard. Edd forces Janos down onto the block and watches Jon behead him.',
      },
    ),
    onScreen(
      [45, 325],
      { it: 'Nessun perdono', en: 'Not forgiven' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon Snow]] spiega ai confratelli il suo piano: i bruti passeranno la Barriera per sfuggire agli Estranei. Gli uomini dei Guardiani della notte prendono male la notizia, e ricordano le tante vite che i bruti hanno preso. Perfino Edd, amico di Jon, rifiuta la decisione. Seguirà Jon qualunque cosa accada, dice Edd, ma non dimenticherà né perdonerà ai bruti la morte di [[grenn|Grenn]], di [[pypar|Pyp]] e degli altri. Jon va avanti comunque: abbandonati, i bruti morirebbero tutti e si rialzerebbero tra i morti.',
        en: 'Lord Commander [[jon-snow|Jon Snow]] tells the brothers of his plan: the wildlings will be let through the Wall to escape the White Walkers. The men of the Night’s Watch take the news badly, citing the many lives the wildlings have taken. Even Edd, Jon’s friend, rejects the decision. He will follow Jon whatever happens, Edd says, but he will not forget or forgive the wildlings for the deaths of [[grenn|Grenn]], [[pypar|Pyp]] and the others. Jon goes ahead anyway: abandoned, the wildlings would all die and rise again among the dead.',
      },
    ),
    onScreen(
      [48, 341],
      { it: 'Il gigante e il pugnale', en: 'The giant and the dagger' },
      {
        it: 'Edd va ad Aspra Dimora con [[jon-snow|Jon Snow]] e [[tormund|Tormund]]. Dopo le trattative Jon gli fa raccogliere le armi di vetro di drago. Un gigante che ne tiene una non vuole cederla e, nell’Antica Lingua, chiede che cosa abbia Edd da guardare, ed Edd se ne va senza. Poi gli Estranei attaccano con un esercito di morti. Edd, il gigante e altri restano intrappolati nella sala in fiamme, e nella confusione la sacca del vetro di drago va perduta. Edd si apre la strada combattendo, ritrova Jon, e insieme a Tormund raggiungono l’ultima barca e si allontanano a remi mentre i bruti uccisi si rialzano.',
        en: 'Edd goes with [[jon-snow|Jon Snow]] and [[tormund|Tormund]] to Hardhome. After the talks Jon has Edd gather the dragonglass weapons. A giant holding one of them will not give it up and, in the Old Tongue, asks what Edd is looking at, and Edd walks away without it. Then the White Walkers attack with a host of the dead. Edd, the giant and others are trapped in the burning hall, and in the confusion the bag of dragonglass is lost. Edd fights his way out, finds Jon, and they reach the last boat with Tormund, rowing clear as the slain wildlings rise.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    onScreen(
      [51, 344],
      { it: 'Di chi fidarsi', en: 'The ones he trusts' },
      {
        it: 'Edd trova il corpo di [[jon-snow|Jon]] con [[davos-seaworth|Davos]] e lo porta al riparo, chiude gli occhi di Jon e maledice [[alliser-thorne|Alliser Thorne]]. Quando Davos gli chiede di chi si fidi, Edd nomina solo i confratelli presenti nella stanza. Su consiglio di Davos libera [[ghost-direwolf|Spettro]] e porta il meta-lupo accanto al corpo. Edd vuole vendicarsi di Alliser, ma Davos gli ricorda che sono in inferiorità numerica e che i bruti devono la vita a Jon. Edd dice agli altri di sbarrare la porta ed esce di nascosto a cercare aiuto.',
        en: 'Edd finds [[jon-snow|Jon]]’s body with [[davos-seaworth|Davos]] and carries it inside, closes Jon’s eyes and curses [[alliser-thorne|Alliser Thorne]]. Asked whom he trusts, Edd names only the brothers in the room. On Davos’s advice he frees [[ghost-direwolf|Ghost]] and brings the direwolf to the body. Edd wants revenge on Alliser, but Davos reminds him that they are outnumbered and that the wildlings owe Jon their lives. Edd tells the others to bar the door and slips out to find help.',
      },
    ),
    onScreen(
      [52, 341],
      { it: 'Nelle celle di ghiaccio', en: 'To the ice cells' },
      {
        it: 'Edd torna con [[tormund|Tormund]] e i bruti prima che gli ammutinati riescano a fare irruzione dove si trova [[davos-seaworth|Davos]]. Un gigante sbatte contro un muro un arciere che lo ha colpito, e i confratelli gettano le armi. Edd indica [[alliser-thorne|Alliser Thorne]] e i suoi uomini come i veri traditori, e li fa portare nelle celle di ghiaccio, [[olly|Olly]] compreso. Accompagna Tormund dal corpo di [[jon-snow|Jon]], ed è presente quando il rito di [[melisandre|Melisandre]] sembra fallire.',
        en: 'Edd returns with [[tormund|Tormund]] and the wildlings before the mutineers can break in on [[davos-seaworth|Davos]]. A giant smashes an archer who shoots him, and the brothers throw down their arms. Edd names [[alliser-thorne|Alliser Thorne]] and his men as the true traitors, and has them taken to the ice cells, [[olly|Olly]] among them. He brings Tormund to see [[jon-snow|Jon]]’s body, and is there when [[melisandre|Melisandre]]’s rite seems to fail.',
      },
    ),
    onScreen(
      [53, 344, 'the-end-of-a-watch'],
      {
        it: 'Il mantello del Lord Comandante',
        en: 'The Lord Commander’s cloak',
      },
      {
        it: 'Quando [[jon-snow|Jon]] esce vivo nel cortile, Edd lo abbraccia, scherzando sul fatto che gli occhi di Jon non sono azzurri. Edd assiste mentre Jon fa impiccare [[alliser-thorne|Alliser Thorne]], [[olly|Olly]] e gli altri ammutinati, e suggerisce di bruciare i corpi. Poi Jon consegna a Edd il suo mantello e, con il mantello, Castello Nero. Jon se ne va dicendo che il suo turno di guardia è finito, e lascia Edd e i confratelli a guardarlo sbalorditi.',
        en: 'When [[jon-snow|Jon]] walks into the yard alive, Edd embraces him, joking that Jon’s eyes are not blue. Edd stands by as Jon hangs [[alliser-thorne|Alliser Thorne]], [[olly|Olly]] and the other mutineers, and suggests burning the bodies. Then Jon gives Edd his cloak and, with it, Castle Black. Jon walks away, saying that his watch has ended, and leaves Edd and the brothers staring.',
      },
    ),
    onScreen(
      [54, 341, 'sansa-at-castle-black'],
      { it: 'Voti per la vita', en: 'Vows for life' },
      {
        it: 'Edd rimprovera [[jon-snow|Jon]] perché lascia i Guardiani: i voti valgono per tutta la vita, e il nemico che hanno visto ad Aspra Dimora sta ancora arrivando. Jon risponde di aver già dato la vita. Suona un corno, ed Edd vede Jon abbracciare [[sansa-stark|Sansa]], arrivata con [[brienne-of-tarth|Brienne]] e [[podrick-payne|Podrick]]. A cena Edd si scusa con Sansa per il cibo. Quando Jon legge ad alta voce la lettera minacciosa di [[ramsay-snow|Ramsay]], Edd ascolta pieno di rabbia.',
        en: 'Edd reproaches [[jon-snow|Jon]] for leaving the Watch: the vows are for life, and the enemy they saw at Hardhome is still coming. Jon answers that he has already given his life. A horn sounds, and Edd watches Jon embrace [[sansa-stark|Sansa]], who arrives with [[brienne-of-tarth|Brienne]] and [[podrick-payne|Podrick]]. At supper Edd apologises to Sansa for the food. When Jon reads [[ramsay-snow|Ramsay]]’s threatening letter aloud, Edd listens in anger.',
      },
    ),
    onScreen(
      [55, 307],
      { it: 'Chiudere il cancello', en: 'Close the gate' },
      {
        it: 'Edd siede in silenzio al consiglio di guerra in cui [[jon-snow|Jon]], [[sansa-stark|Sansa]] e [[davos-seaworth|Davos]] preparano la lotta contro [[ramsay-snow|Ramsay]]. Quando partono da Castello Nero, Edd abbraccia Jon e gli augura buona fortuna, e Jon, scherzando, gli chiede di non abbattere la Barriera in sua assenza. Partiti tutti, un confratello chiama Edd Lord Comandante e chiede di chiudere il cancello; dopo un attimo Edd ricorda di essere lui al comando, e dà l’ordine.',
        en: 'Edd sits in silence at the council of war where [[jon-snow|Jon]], [[sansa-stark|Sansa]] and [[davos-seaworth|Davos]] plan the fight against [[ramsay-snow|Ramsay]]. As they leave Castle Black, Edd hugs Jon and wishes him luck, and Jon jokingly asks him not to knock the Wall down while he is away. Once they are gone, a brother addresses Edd as Lord Commander and asks to close the gate; after a moment, Edd remembers that he is now in command and gives the order.',
      },
    ),
    inBooks(
      [51, 279],
      { it: 'Lord Janos sotto scorta', en: 'Escorting Lord Janos' },
      {
        it: 'Edd e Kegs scortano [[janos-slynt|Janos Slynt]] da [[jon-snow|Jon]], che affida a Janos il comando di Guardia Grigia. Janos maledice Jon ed esce infuriato. Il mattino dopo, quando Janos rifiuta di nuovo l’ordine davanti a tutta la sala, Jon ordina a Edd e a Iron Emmett di portare Janos sulla Barriera e impiccarlo. Mentre lo trascinano fuori, Jon cambia idea, fa portare un ceppo e decapita Janos di persona.',
        en: 'Edd and Kegs escort [[janos-slynt|Janos Slynt]] to [[jon-snow|Jon]], who gives Janos command of Greyguard. Janos curses Jon and storms out. The next morning, when Janos refuses the order again before the hall, Jon tells Edd and Iron Emmett to take Janos to the Wall and hang him. As they drag him out, Jon changes his mind, sends for a block and beheads Janos himself.',
      },
    ),
    inBooks(
      [55, 307],
      { it: 'Un incarico per Edd', en: 'A posting for Edd' },
      {
        it: 'Tra i bruti arrivati alla Barriera, diciannove ragazze e donne sono alloggiate nella Torre di Hardin, lontano dagli uomini, per evitare guai; c’è già stato un incidente, e tre uomini sono nelle celle di ghiaccio. [[jon-snow|Jon]] intende presidiare tre castelli abbandonati con dei bruti, e mandare a Long Barrow una guarnigione fatta quasi solo di donne, con Iron Emmett al comando ed Edd come primo attendente.',
        en: 'Among the wildlings who have come to the Wall, nineteen girls and women are lodged in Hardin’s Tower, apart from the men, to avoid trouble; there has already been one incident, and three men are in the ice cells. [[jon-snow|Jon]] means to garrison three abandoned castles with wildlings, and to send a garrison made up almost entirely of women to Long Barrow, under Iron Emmett as commander and Edd as chief steward.',
      },
    ),
    // Winterfell and the North (#2767).
    onScreen(
      [61, 344, 'at-the-wall'],
      { it: 'Sconosciuti al cancello', en: 'Strangers at the gate' },
      {
        it: 'A capo dei Guardiani della notte a Castello Nero, Edd esce con alcuni confratelli armati incontro a due sconosciuti al cancello, e chiede se siano bruti. [[meera-reed|Meera Reed]] dice il suo nome e quello di [[bran-stark|Bran]], ma Edd chiede una prova. Bran sa che Edd era al Pugno dei Primi Uomini e ad Aspra Dimora, e che Edd ha visto l’esercito dei morti. Edd li fa entrare, con uno sguardo inquieto alle terre oltre la Barriera.',
        en: 'At the head of the Night’s Watch at Castle Black, Edd goes out with armed brothers to meet two strangers at the gate, and asks whether they are wildlings. [[meera-reed|Meera Reed]] gives her name and [[bran-stark|Bran]]’s, but Edd asks for proof. Bran knows that Edd was at Hardhome, and before that on the Fist of the First Men, and that Edd has seen the army of the dead. So Edd lets them in, with an uneasy look at the lands beyond the Wall.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'the-burning-spiral'],
      { it: 'Da Castello Nero verso sud', en: 'South from Castle Black' },
      {
        it: 'Come [[jon-snow|Jon]] ha ordinato, Edd sta guidando gli uomini di Castello Nero a sud, verso Grande Inverno. A Ultimo Focolare i suoi confratelli per poco non si scontrano con [[tormund|Tormund]], [[beric-dondarrion|Beric]] e i superstiti del Forte Orientale, e Edd scambia gli occhi azzurri di Tormund per quelli di un non morto, finché Tormund non protesta. Edd mostra loro ciò che ha trovato nella sala: il giovane [[ned-umber|Ned Umber]], morto e inchiodato a un muro. I tre concordano che, mettendo insieme i cavalli, possono arrivare a Grande Inverno prima del lento esercito dei morti. Poi Ned si rialza come non morto, e Beric lo brucia.',
        en: 'As [[jon-snow|Jon]] has ordered, Edd is leading the men of Castle Black south to Winterfell. At Last Hearth his brothers nearly clash with [[tormund|Tormund]], [[beric-dondarrion|Beric]] and the survivors of Eastwatch, and Edd mistakes Tormund’s blue eyes for a wight’s until Tormund protests. Edd shows them what he has found in the hall: young [[ned-umber|Ned Umber]], dead and pinned to a wall. The three agree that, pooling their horses, they can reach Winterfell before the slow army of the dead. Then Ned rises as a wight, and Beric burns him.',
      },
    ),
    onScreen(
      [69, 344],
      { it: 'Tre confratelli sulle mura', en: 'Three brothers on the walls' },
      {
        it: 'Edd guida gli uomini dei Guardiani della notte a Grande Inverno insieme a [[tormund|Tormund]] e [[beric-dondarrion|Beric]], e [[samwell-tarly|Sam]] e [[jon-snow|Jon]] lo accolgono con calore. Racconta chi ha incontrato a Ultimo Focolare, e avverte che entro poche ore i morti saranno su Grande Inverno. Più tardi Edd monta la guardia sulle mura con Jon e Sam. Prende in giro Sam, dicendo che l’Estraneo ucciso da Sam e la donna che Sam si è trovato sono segni della fine del mondo, ricorda i confratelli perduti e rammenta agli altri due che chi sopravvivrà più a lungo dovrà bruciare gli altri.',
        en: 'Edd leads the men of the Night’s Watch into Winterfell with [[tormund|Tormund]] and [[beric-dondarrion|Beric]], and [[samwell-tarly|Sam]] and [[jon-snow|Jon]] greet him warmly. He tells them whom he met at Last Hearth, and that the dead will be upon Winterfell within hours. Later Edd stands watch on the walls with Jon and Sam. He teases Sam that a slain White Walker and a woman of his own are signs of the world’s end, remembers the brothers they have lost, and reminds the other two that whoever lives longest will have to burn the rest.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'Per salvare Sam', en: 'Saving Sam' },
      {
        it: 'Edd è in prima linea fuori da Grande Inverno con il fianco sinistro, e trova [[samwell-tarly|Sam]] tra le file accanto a lui. Dopo che la carica dei dothraki si spegne nel buio, i morti si abbattono sull’esercito, ed Edd combatte mentre i difensori vengono respinti verso il castello. Nella ritirata un non morto sta per uccidere Sam; Edd salva Sam, ma un altro non morto pugnala Edd alle spalle, ed Edd muore sotto gli occhi di Sam. Più tardi, quando il [[night-king|Re della Notte]] risveglia i caduti, Edd si rialza tra i morti.',
        en: 'Edd stands in the front line outside Winterfell with the left flank, and finds [[samwell-tarly|Sam]] in the ranks beside him. After the Dothraki charge dies in the dark, the dead fall on the army, and Edd fights as the defenders are driven back towards the castle. In the retreat a wight nearly kills Sam; Edd saves him, but another wight stabs Edd from behind, and Edd dies before Sam’s eyes. Later, when the [[night-king|Night King]] raises the fallen, Edd rises among the dead.',
      },
    ),
  ],
  'jarman-buckwell': [
    inBooks(
      [11, 87, 'a-year-ago'],
      { it: 'In un anno cambia molto', en: 'Much can change in a year' },
      {
        it: 'Jarman Buckwell cavalca con la grande spedizione del lord comandante oltre la Barriera. Al villaggio vuoto di Whitetree, quando [[thoren-smallwood|Thoren Smallwood]] dichiara che un anno prima c’erano ancora dei bruti, Buckwell risponde che in un anno possono cambiare molte cose. Quando la colonna riparte verso un lago per accamparsi, gli esploratori di Buckwell partono per primi, davanti all’avanguardia di Smallwood e al resto dei duecento uomini.',
        en: 'Jarman Buckwell rides with the Lord Commander’s great ranging beyond the Wall. At the empty village of Whitetree, when [[thoren-smallwood|Thoren Smallwood]] declares that there were wildlings there a year ago, Buckwell answers that much can change in a year. When the column moves on towards a lake to make camp, Buckwell’s scouts ride out first, ahead of Smallwood’s vanguard and the rest of the two hundred men.',
      },
    ),
    inBooks(
      [11, 97],
      { it: 'Il re di Craster', en: 'Craster’s king' },
      {
        it: 'Dopo sette villaggi vuoti, il corno degli esploratori di Jarman Buckwell fa sapere al lord comandante che alla Fortezza di Craster c’è ancora qualcuno. Nella sala di [[craster|Craster]] Buckwell gli chiede di Mance Rayder, e Craster risponde che il popolo libero non ha bisogno di re. Il mattino dopo, quando [[jon-snow|Jon]] passa accanto agli esploratori, Buckwell gli dice di tenere ben affilata la spada: presto gli servirà.',
        en: 'After seven empty villages, the horn of Jarman Buckwell’s scouts tells the Lord Commander that there are still people at Craster’s Keep. In [[craster|Craster]]’s hall Buckwell asks him about Mance Rayder, and Craster answers that the free folk have no need of kings. The next morning, as [[jon-snow|Jon]] passes the scouts, Buckwell tells him to keep a good edge on his sword: he will be needing it soon enough.',
      },
    ),
    inBooks(
      [15, 117],
      { it: 'Tra le montagne', en: 'Into the mountains' },
      {
        it: 'Sul Pugno dei Primi Uomini Jarman Buckwell dice al lord comandante che seguire il fiume è la strada più facile per raggiungere le montagne, ma che Mance Rayder li vedrebbe arrivare. Quando [[qhorin-halfhand|Qhorin il Monco]] arriva e consiglia di mandare esploratori, [[jeor-mormont|Mormont]] fa partire tre gruppi, e Buckwell porterà quattro uomini su per le montagne.',
        en: 'On the Fist of the First Men, Jarman Buckwell tells the Lord Commander that following the river is the easiest road into the mountains, but that Mance Rayder would see them coming. When [[qhorin-halfhand|Qhorin Halfhand]] arrives and advises sending scouts, [[jeor-mormont|Mormont]] sends out three parties, and Buckwell is to take four men and climb into the mountains.',
      },
    ),
  ],
  'mallador-locke': [
    inBooks(
      [11, 87],
      { it: 'Meno preoccupazioni', en: 'Fewer worries' },
      {
        it: 'Ser Mallador Locke è un cavaliere dei Guardiani della notte nella grande spedizione del lord comandante. Al villaggio vuoto di Whitetree, mentre [[thoren-smallwood|Thoren Smallwood]] e [[jarman-buckwell|Jarman Buckwell]] discutono di quando i bruti se ne siano andati, Locke dice la sua: meno bruti, meno preoccupazioni. Quando la colonna riparte, guida le salmerie, dietro il grosso delle forze del lord comandante.',
        en: 'Ser Mallador Locke is a knight of the Night’s Watch on the Lord Commander’s great ranging. At the empty village of Whitetree, while [[thoren-smallwood|Thoren Smallwood]] and [[jarman-buckwell|Jarman Buckwell]] argue over when the wildlings left, Locke gives his opinion: fewer wildlings means fewer worries. When the column marches on, he leads the baggage train, behind the Lord Commander’s main force.',
      },
    ),
    inBooks(
      [15, 108],
      { it: 'Il consiglio sul Pugno', en: 'The council on the Fist' },
      {
        it: 'Sul Pugno dei Primi Uomini il lord comandante si consulta con i suoi ufficiali davanti al vino caldo speziato. [[jarman-buckwell|Jarman Buckwell]] dice che seguire il fiume è la strada più facile per le montagne, anche se Mance Rayder saprebbe del loro arrivo. Ser Mallador Locke propone invece uno di due passi di montagna. [[jeor-mormont|Mormont]] scarta entrambe le idee: non rischierà le montagne se non è costretto, e la spedizione resterà sul Pugno e lo fortificherà.',
        en: 'On the Fist of the First Men the Lord Commander takes counsel with his officers over hot spiced wine. [[jarman-buckwell|Jarman Buckwell]] says following the river is the easiest road into the mountains, though Mance Rayder would know they were coming. Ser Mallador Locke recommends one of two mountain passes instead. [[jeor-mormont|Mormont]] decides against both: he will not risk the mountains unless he must, and the ranging will stay on the Fist and strengthen it.',
      },
    ),
    // Stage 3 (#1664), the books alone: the prologue of A Storm of Swords
    // (144).
    inBooks(
      [21, 144],
      { it: 'Tornare alla Barriera', en: 'Fall back to the Wall' },
      {
        it: 'Sul Pugno dei Primi Uomini [[thoren-smallwood|Thoren Smallwood]] torna con la notizia che l’esercito dei bruti scende lungo il Fiumelatte, e vuole dargli battaglia. Ser Mallador Locke e ser Ottyn Wythers sono invece per ritirarsi alla Barriera. Il lord comandante [[jeor-mormont|Mormont]] decide di aspettare le pattuglie di [[jarman-buckwell|Jarman Buckwell]] e di [[qhorin-halfhand|Qhorin il Monco]]. Quella sera annuncia davanti al fuoco che all’alba marceranno in forze contro i bruti, e fa ripetere a tutti il giuramento.',
        en: 'On the Fist of the First Men, [[thoren-smallwood|Thoren Smallwood]] comes back with word that the wildling host is coming down the Milkwater, and wants to give battle. Ser Mallador Locke and Ser Ottyn Wythers favour falling back to the Wall instead. Lord Commander [[jeor-mormont|Mormont]] decides to wait for the parties of [[jarman-buckwell|Jarman Buckwell]] and [[qhorin-halfhand|Qhorin Halfhand]]. That evening, by the fire, he announces that at dawn they will march in force against the wildlings, and has every man swear his oath again.',
      },
    ),
  ],
  'craster': [
    inBooks(
      [11, 97],
      { it: 'Popolo libero', en: 'Free folk' },
      {
        it: 'Craster è l’unico nella sua sala a sedere su una sedia, anche davanti al lord comandante. Dice a [[jeor-mormont|Jeor Mormont]] di non vedere [[benjen-stark|Benjen Stark]] da tre anni, finge di non sapere nulla dei morti che camminano, e rifiuta una scorta fino alla Barriera: lui è del popolo libero. Quando Mance Rayder gli ha mandato un uomo per farlo inginocchiare, Craster lo ha rimandato indietro senza lingua. Darà da mangiare solo a venti uomini, accetta volentieri il vino, e giura che chi metterà le mani sulle sue mogli le perderà. Quando sente il nome di [[jon-snow|Jon]], lo disprezza come bastardo.',
        en: 'Craster is the only man in his hall who sits in a chair, even with the Lord Commander there. He tells [[jeor-mormont|Jeor Mormont]] that he has not seen [[benjen-stark|Benjen Stark]] in three years, pretends to know nothing of the dead who walk, and refuses an escort to the Wall: he is free folk. When Mance Rayder sent a man to make him kneel, Craster sent him back without his tongue. He will feed only twenty, takes the wine gladly, and swears that any man who lays a hand on his wives will lose it. Hearing [[jon-snow|Jon]]’s name, he scorns him as a bastard.',
      },
    ),
    onScreen(
      [11, 97],
      { it: 'L’ospite del Lord Corvo', en: 'The Lord Crow’s host' },
      {
        it: 'La grande spedizione dei Guardiani della notte arriva alla Fortezza di Craster. Craster dice al lord comandante [[jeor-mormont|Mormont]] di non vedere [[benjen-stark|Benjen Stark]] da tre anni, e chiede del vino. Quando [[jon-snow|Jon]] protesta perché lo chiama uomo del sud, Craster si fa beffe del suo nome da bastardo: per lui chiunque venga da sud della Barriera è un uomo del sud. Ricevuta un’ascia, Craster rivela che Mance Rayder sta radunando un esercito per marciare a sud. Fa dire a una delle sue figlie e mogli che sono contente, e avverte che chi toccherà le sue mogli perderà una mano.',
        en: 'The great ranging of the Night’s Watch arrives at Craster’s Keep. Craster tells Lord Commander [[jeor-mormont|Mormont]] that he has not seen [[benjen-stark|Benjen Stark]] for three years, and asks for wine. When [[jon-snow|Jon]] objects to being called a southerner, Craster mocks his bastard name: anyone from south of the Wall is a southerner to him. Given an axe, Craster reveals that Mance Rayder is gathering an army to march south. He has one of his daughter-wives say they are content, and warns that any man who touches his wives will lose a hand.',
      },
    ),
    onScreen(
      [12, 97],
      { it: 'Un’offerta nel bosco', en: 'An offering in the woods' },
      {
        it: 'Di notte Craster porta uno dei suoi neonati nel bosco, lo lascia a terra e torna verso la sua fortezza. Quando ritorna sul posto trova [[jon-snow|Jon]], che guarda un Estraneo raccogliere il bambino. Prima che Jon possa inseguire la creatura, Craster lo stordisce con un colpo alla testa.',
        en: 'At night Craster carries one of his babies into the woods, leaves it on the ground and turns back towards his keep. When he returns to the spot, he finds [[jon-snow|Jon]] watching as a White Walker picks the baby up. Before Jon can go after the creature, Craster knocks him out with a blow to the head.',
      },
    ),
    onScreen(
      [13, 97],
      { it: 'Fuori da casa mia', en: 'Out of my house' },
      {
        it: 'Craster trascina [[jon-snow|Jon]] nella sua fortezza, con i polsi legati e il volto insanguinato. Prende a calci il prigioniero, sveglia i confratelli e ordina a tutti di andarsene, dando la colpa a Jon per essersi intromesso. Craster consegna Lungo Artiglio al lord comandante [[jeor-mormont|Mormont]] e pretende che rimedi. All’alba i Guardiani della notte lasciano la sua fortezza.',
        en: 'Craster drags [[jon-snow|Jon]] back into his keep with his wrists bound and his face bloodied. He kicks his captive, wakes the black brothers and orders them all out, blaming Jon for meddling. Craster hands Longclaw to Lord Commander [[jeor-mormont|Mormont]] and insists that he make things right. The Night’s Watch leaves his keep at dawn.',
      },
    ),
    // Stage 3 (#1664). Craster's Keep: "Walk of Punishment" (23) and "And
    // Now His Watch Is Ended" (24), and Samwell II (177).
    onScreen(
      [23, 177],
      { it: 'I suoi veri dei', en: 'His real gods' },
      {
        it: 'I sopravvissuti del Pugno dei Primi Uomini arrivano alla Fortezza di Craster. Craster li deride e vorrebbe rifiutare loro un riparo, ma cede quando vede alcuni di loro accarezzare le armi. Accanto al fuoco dice che dovrebbero essergli grati, e che è un uomo devoto: devoto agli dei veri, gli Estranei, che risparmieranno lui. Ammette di nutrire i suoi maiali meglio dei confratelli, e scherza che potrebbero mangiarsi [[samwell-tarly|Sam]]. Le grida di [[gilly|Gilly]], che sta partorendo, lo infastidiscono.',
        en: 'The survivors of the Fist of the First Men reach Craster’s Keep. Craster mocks them and wants to refuse them shelter, but relents when he sees some of them stroking their weapons. By the fire he says they should be grateful, and that he is a godly man: devoted to the real gods, the White Walkers, who will spare him. He admits he feeds his pigs better than the brothers, and jokes that they could eat [[samwell-tarly|Sam]]. The cries of [[gilly|Gilly]], who is giving birth, annoy him.',
      },
    ),
    onScreen(
      [24, 177],
      { it: 'Nessuna legge oltre la Barriera', en: 'No laws beyond the Wall' },
      {
        it: 'Craster dice al lord comandante [[jeor-mormont|Mormont]] che i feriti sono guariti quanto basta: o li uccide, o se ne va e ci penserà lui. Un confratello si lamenta del pane fatto con la segatura e chiede dove tenga le scorte per l’inverno, e [[rast|Rast]] si unisce alle accuse. Craster, ubriaco, ammette di averle, ma servono alle sue donne. Quando Rast lo chiama bastardo, Craster minaccia Rast con l’ascia e caccia tutti nel freddo. L’altro confratello lo insulta di nuovo, e Craster gli si scaglia addosso. Il confratello para l’ascia e gli pianta un pugnale nella mascella. Craster muore sul pavimento della sua sala.',
        en: 'Craster tells Lord Commander [[jeor-mormont|Mormont]] that the wounded have healed as much as they ever will: he can kill them, or leave and Craster will see to it. A brother complains of bread made with sawdust and asks where Craster keeps his winter stores, and [[rast|Rast]] joins in. Drunk, Craster admits he has them, but they are for his women. When Rast calls him a bastard, Craster threatens Rast with his axe and throws them all out into the cold. The other brother insults him again, and Craster lunges at him. The brother holds off the axe and drives a dagger up through Craster’s jaw. Craster dies on the floor of his hall.',
      },
    ),
    inBooks(
      [24, 177],
      { it: 'Un padrone di casa alla sua tavola', en: 'A host at his table' },
      {
        it: 'Quarantaquattro sopravvissuti del Pugno dei Primi Uomini raggiungono la Fortezza di Craster. Il cibo è poco, e Craster sembra nascondere una dispensa. Presto mette in chiaro che vuole i corvi fuori di casa sua. I confratelli cominciano ad accusarlo di non dividere il cibo, e la lite si inasprisce, finché Craster non si scaglia contro [[clubfoot-karl|Karl Piededuro]]. Allora [[dirk|Dirk]] taglia la gola a Craster. Il lord comandante [[jeor-mormont|Mormont]] grida che non c’è crimine peggiore che uccidere un padrone di casa alla sua tavola.',
        en: 'Forty-four survivors of the Fist of the First Men reach Craster’s Keep. Food is short, and Craster seems to be hiding a larder. He soon makes it clear that he wants the crows gone. The brothers start to accuse him of not sharing his food, and the quarrel grows worse, until Craster goes for [[clubfoot-karl|Clubfoot Karl]]. Then [[dirk|Dirk]] slits Craster’s throat. Lord Commander [[jeor-mormont|Mormont]] cries that there is no worse crime than murdering a host at his own table.',
      },
    ),
  ],
  'gilly': [
    inBooks(
      [15, 97],
      { it: 'Se sarà un maschio', en: 'If it is a boy' },
      {
        it: 'Gilly ha quindici anni, è una delle figlie di [[craster|Craster]] e ora una delle sue mogli. Quando [[ghost-direwolf|Spettro]] le prende i conigli che sperava di far riprodurre, [[jon-snow|Jon]] promette che i Guardiani la ripagheranno. All’alba, con indosso il mantello di [[samwell-tarly|Sam]], Gilly chiede a Jon di portarla via: è incinta, e se sarà un maschio Craster lo darà agli dei, che arrivano di notte come ombre bianche. Jon risponde che la spedizione va nella direzione opposta, e che la scelta spetta al lord comandante. Sam spera di poterla portare via al ritorno.',
        en: 'Gilly is fifteen, one of [[craster|Craster]]’s daughters and now one of his wives. When [[ghost-direwolf|Ghost]] takes the rabbits she hoped to breed, [[jon-snow|Jon]] promises that the Watch will make it good. At dawn, wearing the cloak of [[samwell-tarly|Sam]], she asks Jon to take her away: she is with child, and if it is a boy Craster will give it to the gods, who come at night like white shadows. Jon says the ranging goes the other way, and the choice is the Lord Commander’s. Sam hopes they can take her on the way back.',
      },
    ),
    onScreen(
      [15, 108],
      { it: 'Una speranza', en: 'Something to hope for' },
      {
        it: 'Gilly è una delle figlie di [[craster|Craster]] e una delle sue mogli. Quando i Guardiani della notte si fermano alla fortezza, serve il vino e dice le parole che Craster vuole sentire: con lui sono al sicuro. Spaventata da [[ghost-direwolf|Spettro]], viene soccorsa da [[samwell-tarly|Sam]] e gli chiede di portarla via, ma [[jon-snow|Jon]] rifiuta. Prima che i confratelli partano, Sam le regala un ditale appartenuto alla madre di lui e promette di tornare a prenderla. Settimane dopo, al Pugno dei Primi Uomini, Sam dice che a Gilly quel posto piacerebbe.',
        en: 'Gilly is one of [[craster|Craster]]’s daughters and one of his wives. When the Night’s Watch stays at the keep, she serves the wine, and says the words Craster wants: they are safe with him. Frightened by [[ghost-direwolf|Ghost]], she is rescued by [[samwell-tarly|Sam]] and asks him to take her away, but [[jon-snow|Jon]] refuses. Before the brothers leave, Sam gives her his mother’s thimble and promises to come back for her. Weeks later, at the Fist of the First Men, Sam says that Gilly would love it there.',
      },
    ),
    // Stage 3 (#1664). A show story sits at the Samwell chapter its episode
    // adapts: Samwell II (177) for 23 and 24, Samwell III (190) for 28, Jon
    // VI (192) for 30. A book story sits at the episode that adapts its
    // chapter.
    onScreen(
      [23, 177],
      { it: 'Un figlio maschio', en: 'A son' },
      {
        it: 'I sopravvissuti del Pugno dei Primi Uomini arrivano alla Fortezza di Craster mentre Gilly ha le doglie, e le sue grida infastidiscono [[craster|Craster]]. Gilly partorisce in una capanna con l’aiuto di altre donne, e [[samwell-tarly|Sam]] la raggiunge e assiste alla nascita. Con orrore di Gilly, il bambino è un maschio. Senza bisogno di parole, lei e Sam capiscono che Craster vorrà sacrificarlo agli Estranei.',
        en: 'The survivors of the Fist of the First Men reach Craster’s Keep while Gilly is in labour, and her cries annoy [[craster|Craster]]. She gives birth in a hut with the help of other women, and [[samwell-tarly|Sam]] comes in and sees the child born. To her horror, the baby is a boy. Without a word, she and Sam understand that Craster will want to sacrifice him to the White Walkers.',
      },
    ),
    onScreen(
      [24, 177],
      { it: 'Nessun nome', en: 'No name yet' },
      {
        it: 'Gilly è disperata per il figlio appena nato. Quando [[samwell-tarly|Sam]] viene a trovarla, gli grida di non dire “lui” così forte, perché [[craster|Craster]] vorrà sacrificare un maschio. Sam le chiede se ha scelto un nome, ma lei non vede perché darne uno a un bambino che verrà sacrificato. Restituisce a Sam il ditale della madre di lui: ora pensa solo a salvare il figlio. Quella notte nella sala scoppia la rivolta, e Craster viene ucciso. Sam corre alla capanna di Gilly, e lei lo guida con il bambino nei boschi che conosce.',
        en: 'Gilly is frantic about her newborn son. When [[samwell-tarly|Sam]] visits her, she yells at him not to say “he” so loudly, because [[craster|Craster]] will want to sacrifice a boy. Sam asks whether she has chosen a name, but she sees no point in naming a child who is to be sacrificed. She gives Sam back his mother’s thimble: all she cares about now is saving her son. That night mutiny breaks out in the hall, and Craster is killed. Sam runs to Gilly’s hut, and she leads him and the baby into the woods she knows.',
      },
    ),
    inBooks(
      [24, 177],
      { it: 'In un posto caldo', en: 'Somewhere warm' },
      {
        it: 'Alla Fortezza di Craster, dove sono arrivati i sopravvissuti del Pugno dei Primi Uomini, Gilly ha appena dato alla luce un figlio. Quando scoppia la rivolta, [[dirk|Dirk]] taglia la gola a [[craster|Craster]], e i disertori aggrediscono le sue mogli. Gilly va da [[samwell-tarly|Sam]] con il bambino e due delle mogli più anziane di Craster. Gli chiede di portarla via con sé a cavallo, in un posto caldo.',
        en: 'At Craster’s Keep, where the survivors of the Fist of the First Men have come, Gilly has just given birth to a son. When the mutiny breaks out, [[dirk|Dirk]] slits [[craster|Craster]]’s throat, and the deserters turn on his wives. Gilly comes to [[samwell-tarly|Sam]] with her baby and two of Craster’s older wives. She asks him to take her away with him on horseback, somewhere warm.',
      },
    ),
    onScreen(
      [28, 190],
      { it: 'Un nome per il bambino', en: 'A name for the boy' },
      {
        it: 'In viaggio verso Castello Nero, Gilly e [[samwell-tarly|Sam]] si riparano in una capanna in rovina accanto a un albero del cuore. Sam non riesce ad accendere il fuoco, e Gilly ci riesce subito. Lei non conosce nomi da maschio, e Sam gliene suggerisce alcuni: le piace il nome del padre di Sam, ma lui le chiede di non usarlo. Poi arriva un Estraneo, e Gilly capisce che è venuto per il bambino. Rifiuta di cederlo. Quando l’Estraneo allunga la mano, Sam lo pugnala con il vetro di drago, e l’Estraneo va in frantumi. Gilly e Sam fuggono.',
        en: 'On the way to Castle Black, Gilly and [[samwell-tarly|Sam]] shelter in a ruined hut beside a heart tree. Sam cannot light a fire, and Gilly does it easily. She knows no boys’ names, and Sam suggests some: she likes Sam’s father’s name, but he asks her not to use it. Then a White Walker comes, and Gilly knows it is after her child. She refuses to give him up. As it reaches out, Sam stabs it with dragonglass, and it shatters. Gilly and Sam run.',
      },
    ),
    inBooks(
      [28, 190],
      { it: 'I corvi di Whitetree', en: 'The ravens of Whitetree' },
      {
        it: 'Gilly e [[samwell-tarly|Sam]] passano la notte in una capanna dei bruti a Whitetree, sulla strada per la Barriera. I morti escono dalla neve: uccidono il cavallo e circondano Gilly e il bambino, mentre il cadavere di [[small-paul|Piccolo Paul]] aggredisce Sam. Quando tutto sembra perduto, migliaia di corvi si levano dall’albero del cuore e fanno a pezzi i morti. Gilly e Sam scappano verso sud a piedi.',
        en: 'Gilly and [[samwell-tarly|Sam]] spend the night in a wildling hut at Whitetree, on the road to the Wall. The dead come out of the snow: they kill the horse and close in on Gilly and her baby, while the corpse of [[small-paul|Small Paul]] attacks Sam. When all seems lost, thousands of ravens rise from the heart tree and tear the dead apart. Gilly and Sam run south on foot.',
      },
    ),
    onScreen(
      [30, 192],
      { it: 'Una moglie di Craster', en: 'One of Craster’s wives' },
      {
        it: 'Gilly e [[samwell-tarly|Sam]] passano sotto la Barriera al Forte della Notte, dove incontrano [[bran-stark|Bran]] e i suoi compagni, diretti a nord. A Castello Nero maestro [[aemon|Aemon]] è furioso con Sam, che sembra aver infranto i voti portando con sé una donna. Quando Aemon sente che Gilly era una delle mogli di [[craster|Craster]], si addolcisce: ora è una profuga, e deve avere riparo. Gilly resta a Castello Nero con il figlio, mentre Aemon fa mandare tutti i corvi del castello.',
        en: 'Gilly and [[samwell-tarly|Sam]] pass under the Wall at the Nightfort, where they meet [[bran-stark|Bran]] and his companions, bound north. At Castle Black, Maester [[aemon|Aemon]] is furious with Sam, who seems to have broken his vows by bringing a woman. When Aemon hears that Gilly was one of [[craster|Craster]]’s wives, he softens: she is a refugee now, and must be given shelter. Gilly stays at Castle Black with her son, while Aemon has every raven in the castle sent out.',
      },
    ),
    onScreen(
      [38, 199],
      {
        it: 'Il saccheggio di Città della Talpa',
        en: 'The sack of Mole’s Town',
      },
      {
        it: '[[samwell-tarly|Sam]] ha lasciato Gilly e il suo bambino in una locanda di Città della Talpa, per tenerla al sicuro. Una notte una prostituta litiga con Gilly perché il bambino l’ha svegliata. I bruti piombano sul villaggio, tra loro [[tormund|Tormund]] e [[ygritte|Ygritte]], e uccidono chiunque incontrino. Ygritte trova Gilly nascosta con il bambino e le fa cenno di restare in silenzio, risparmiando entrambi.',
        en: '[[samwell-tarly|Sam]] has left Gilly and her baby at an inn in Mole’s Town to keep her safe. One night a prostitute quarrels with Gilly because the baby woke her. Wildlings fall on the town, [[tormund|Tormund]] and [[ygritte|Ygritte]] among them, and kill everyone in their path. Ygritte finds Gilly hiding with the baby, urges Gilly to keep quiet, and spares them both.',
      },
    ),
    onScreen(
      [39, 208],
      { it: 'Di nuovo da Sam', en: 'Back to Sam' },
      {
        it: 'Gilly passa inosservata accanto all’accampamento dei bruti e arriva a Castello Nero, dove supplica di essere fatta entrare. [[pypar|Pyp]] rifiuta finché [[samwell-tarly|Sam]] non gli urla di aprire. Sam promette che la seguirà ovunque andrà. Quando i bruti attaccano, Sam nasconde Gilly e il bambino in un magazzino; Gilly gli fa promettere che non morirà, e i due si baciano. Durante la battaglia [[janos-slynt|Janos Slynt]] si nasconde nello stesso magazzino. Finita la battaglia Sam torna da Gilly, come aveva promesso.',
        en: 'Gilly slips past the wildlings’ camp to Castle Black and begs at the gate to be let in. [[pypar|Pyp]] refuses until [[samwell-tarly|Sam]] shouts at him to open it. Sam promises to go wherever she goes. When the wildlings attack, Sam hides Gilly and the baby in a storeroom; she makes Sam promise not to die, and they kiss. During the battle [[janos-slynt|Janos Slynt]] hides in the same storeroom. After the battle Sam comes back to Gilly, as he promised.',
      },
    ),
    inBooks(
      [40, 219],
      { it: 'Due bambini', en: 'Two boys' },
      {
        it: 'Gilly è tornata a Castello Nero con [[samwell-tarly|Sam]]. [[dalla|Dalla]] è morta di parto durante l’attacco di [[stannis-baratheon|Stannis]] ai bruti, e ora Gilly allatta il figlio di Dalla insieme al proprio. [[val|Val]], sorella di Dalla, vorrebbe portare il neonato da [[mance-rayder|Mance]], ma solo maestro [[aemon|Aemon]] può vedere il re prigioniero. Sam pensa di mandare Gilly e il bambino di lei a Collina del Corno, con una lettera in cui Sam si dichiara padre del figlio di Gilly.',
        en: 'Gilly is back at Castle Black with [[samwell-tarly|Sam]]. [[dalla|Dalla]] died giving birth during [[stannis-baratheon|Stannis]]’s attack on the wildlings, and Gilly now nurses Dalla’s son as well as her own. [[val|Val]], Dalla’s sister, wants to take the baby to [[mance-rayder|Mance]], but only Maester [[aemon|Aemon]] may see the captive king. Sam thinks of sending Gilly and her son to Horn Hill, with a letter claiming that Sam fathered her son.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [41, 282, 'a-promise-to-gilly'],
      { it: 'Rammendi nel cortile', en: 'Mending in the yard' },
      {
        it: 'Gilly rammenda i vestiti dei Guardiani della notte nel cortile di Castello Nero. Dice a [[samwell-tarly|Sam]] che [[alliser-thorne|Alliser Thorne]] la odia perché è una bruta, e teme di essere mandata via. Sam le promette di nuovo che ovunque andrà lei, andrà anche lui. Gilly risponde che Sam non può lasciare Castello Nero con lei: verrebbe giustiziato per aver tradito i voti. Più tardi Gilly è nel cortile quando [[melisandre|Melisandre]] brucia [[mance-rayder|Mance Rayder]], che si è rifiutato di piegare il ginocchio davanti a [[stannis-baratheon|Stannis]]. Inorridita, Gilly distoglie lo sguardo prima che le fiamme raggiungano Mance.',
        en: 'Gilly mends clothes for the Night’s Watch in the yard of Castle Black. She tells [[samwell-tarly|Sam]] that [[alliser-thorne|Alliser Thorne]] hates her because she is a wildling, and she fears being sent away. Sam promises again that wherever she goes, he will go too. Gilly answers that he cannot leave Castle Black with her: he would be executed for breaking his vows. Later Gilly is in the yard when [[melisandre|Melisandre]] burns [[mance-rayder|Mance Rayder]] for refusing to bend the knee to [[stannis-baratheon|Stannis]]. Horrified, Gilly turns away before the flames reach Mance.',
      },
    ),
    onScreen(
      [42, 223, 'learning-letters'],
      { it: 'Imparare a leggere', en: 'Learning letters' },
      {
        it: 'Nella biblioteca di Castello Nero [[shireen-baratheon|Shireen]] insegna a leggere a Gilly sotto gli occhi di [[samwell-tarly|Sam]]. Gilly chiede a Shireen delle cicatrici del morbo grigio. I bruti non hanno una vera parola per quella malattia, dice Gilly, e due delle sue sorelle l’hanno presa e sono impazzite, finché [[craster|Craster]] non ha messo fine alle loro sofferenze. Entra la regina [[selyse-baratheon|Selyse]], che manda via Sam e Gilly. Poi Selyse mette in guardia Shireen dal frequentare i bruti: potrebbero usare Gilly per colpire [[stannis-baratheon|Stannis]] attraverso Shireen. Shireen ne dubita.',
        en: 'In the library of Castle Black, [[shireen-baratheon|Shireen]] teaches Gilly to read while [[samwell-tarly|Sam]] looks on. Gilly asks about Shireen’s greyscale scars. The wildlings have no real word for it, Gilly says, and two of her sisters caught it and went mad before [[craster|Craster]] put them out of their misery. Queen [[selyse-baratheon|Selyse]] comes in and sends Sam and Gilly away. Then Selyse warns Shireen against spending time with any wildling, who might use Gilly to harm [[stannis-baratheon|Stannis]] through Shireen. Shireen doubts it.',
      },
    ),
    onScreen(
      [47, 261, 'at-the-maesters-bedside'],
      { it: 'L’avvertimento di Aemon', en: 'Aemon’s warning' },
      {
        it: 'Gilly e [[samwell-tarly|Sam]] vanno da maestro [[aemon|Aemon]], costretto a letto e morente. Gilly fa tenere il figlio in braccio ad Aemon; il bambino ride come rideva da piccolo Egg, il fratello minore di Aemon. In un momento di lucidità Aemon avverte Gilly che lei e il bambino devono lasciare la Barriera prima che arrivi l’inverno. Gilly insiste perché Sam vada a dormire, ma Sam resta con Aemon, che verso la fine chiama Egg e muore. Dopo che Sam ha acceso la pira di Aemon, due confratelli aggrediscono Gilly nella sala. Sam la difende e viene picchiato duramente, finché il metalupo di [[jon-snow|Jon]], [[ghost-direwolf|Spettro]], non la soccorre. Gilly cura le ferite di Sam, e fanno l’amore.',
        en: 'Gilly and [[samwell-tarly|Sam]] visit Maester [[aemon|Aemon]], bedridden and dying. Gilly lets Aemon hold her son; the boy laughs like Aemon’s little brother Egg did as a baby. In a moment of clarity Aemon warns Gilly that she and her son must leave the Wall before winter comes. Gilly urges Sam to sleep, but Sam stays with Aemon, who calls out for Egg near the end and dies. After Sam lights Aemon’s pyre, two brothers attack Gilly in the hall. Sam is badly beaten defending her, until [[jon-snow|Jon]]’s direwolf [[ghost-direwolf|Ghost]] comes to her rescue. Gilly tends Sam’s wounds, and they make love.',
      },
    ),
    onScreen(
      [50, 231],
      { it: 'A sud con Sam', en: 'South with Sam' },
      {
        it: '[[samwell-tarly|Sam]] chiede al Lord Comandante [[jon-snow|Jon]] di lasciarlo andare a Vecchia Città, per studiare alla Cittadella e prendere il posto di [[aemon|Aemon]] come maestro dei Guardiani. Sam non sa combattere e teme per Gilly e per il bambino, perciò vuole portarli con sé, lontano dalla guerra che verrà contro gli Estranei. Jon ricorda a Sam che la Cittadella non gli permetterà di stare con una donna, e ride quando sente che ormai è troppo tardi. Jon li lascia andare, e Sam, Gilly e il bambino partono da Castello Nero.',
        en: '[[samwell-tarly|Sam]] asks Lord Commander [[jon-snow|Jon]] to let him go to Oldtown, to study at the Citadel and replace Maester [[aemon|Aemon]] as the Watch’s maester. Sam cannot fight, and he is afraid for Gilly and her son, so he wants to take them with him, away from the coming war against the White Walkers. Jon reminds Sam that the Citadel will not let him be with women, and laughs to hear that it is already too late for that. Jon lets them go, and Sam, Gilly and the baby leave Castle Black.',
      },
    ),
    inBooks(
      [50, 231],
      { it: 'Lontano dalla Barriera', en: 'Sent from the Wall' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon]] dice a [[samwell-tarly|Sam]] che manderà Gilly e il bambino lontano dalla Barriera. Anche Sam partirà, per la Cittadella, dove diventerà maestro e prenderà il posto di maestro [[aemon|Aemon]]. Viaggeranno per mare da Forte Orientale, Sam con Gilly, il bambino e Aemon, e a Forte Orientale si uniranno a [[dareon|Dareon]]. Il mattino dopo, mentre il gruppo si prepara a partire, Gilly supplica Jon di trovare una buona balia per l’altro bambino.',
        en: 'Lord Commander [[jon-snow|Jon]] tells [[samwell-tarly|Sam]] that he is sending Gilly and the baby far from the Wall. Sam is to go too, to the Citadel to train as a maester and replace Maester [[aemon|Aemon]]. They will travel by sea from Eastwatch, Sam with Gilly, the baby and Aemon, and at Eastwatch they will join [[dareon|Dareon]]. The next morning, as the party gets ready to set off, Gilly begs Jon to find a good wet nurse for the other baby.',
      },
    ),
    inBooks(
      [43, 241],
      {
        it: 'Nessun conforto durante il viaggio',
        en: 'No comfort on the voyage',
      },
      {
        it: 'Durante il viaggio verso Braavos, [[samwell-tarly|Sam]] cerca di tenere calma Gilly e spera che lei possa essere felice a Collina del Corno con il bambino. Niente di quello che dice la consola. [[dareon|Dareon]] ha solo disprezzo per la ragazza dei bruti, e maestro [[aemon|Aemon]] si indebolisce. Aemon dice a Sam di guardare bene il bambino, e Sam capisce che non è il figlio di Gilly ma quello di [[dalla|Dalla]] e di [[mance-rayder|Mance Rayder]]. [[jon-snow|Jon]] l’ha fatto per salvare il bambino dai fuochi di [[melisandre|Melisandre]], capisce Sam, e resta sconvolto da quanto costi a Gilly.',
        en: 'On the voyage to Braavos, [[samwell-tarly|Sam]] tries to keep Gilly calm and hopes she will find happiness at Horn Hill with the baby. Nothing he says consoles her. [[dareon|Dareon]] has only scorn for the wildling girl, and Maester [[aemon|Aemon]] grows weaker. Aemon tells Sam to look closely at the baby, and Sam realizes that the child is not Gilly’s own son but the son of [[dalla|Dalla]] and [[mance-rayder|Mance Rayder]]. [[jon-snow|Jon]] did it to save the child from [[melisandre|Melisandre]]’s fires, Sam understands, and he is shocked at what it costs Gilly.',
      },
    ),
    inBooks(
      [42, 252, 'into-the-canal'],
      { it: 'In attesa a Braavos', en: 'Waiting in Braavos' },
      {
        it: 'A Braavos Gilly alloggia in una locanda con [[samwell-tarly|Sam]] e maestro [[aemon|Aemon]], e niente la consola. [[dareon|Dareon]] li ha lasciati per i bordelli, Aemon peggiora di giorno in giorno e Sam ha speso quasi tutto il denaro per le stanze, un guaritore e il passaggio su una nave su cui non sono potuti salire per la salute di Aemon. Quella notte Sam esce a cercare Dareon e a saperne di più su una voce che parla di draghi. In un bordello Sam si batte con Dareon e viene gettato in un canale, e [[xhondo|Xhondo]], un uomo delle Isole dell’Estate, lo tira fuori e gli dice di sapere di quei draghi.',
        en: 'In Braavos, Gilly stays at an inn with [[samwell-tarly|Sam]] and Maester [[aemon|Aemon]], and nothing consoles her. [[dareon|Dareon]] has left them for the brothels, Aemon grows worse by the day, and Sam has spent nearly all their coin on the rooms, a healer and passage on a ship they could not board because of Aemon’s health. That night Sam goes out to find Dareon and learn more of a rumour of dragons. At a brothel Sam fights Dareon and is thrown into a canal, and [[xhondo|Xhondo]], a Summer Islander, pulls him out and says he knows of the dragons.',
      },
    ),
    inBooks(
      [47, 261],
      { it: 'Rum e preghiere', en: 'Rum and prayers' },
      {
        it: 'Al largo di Dorne, [[samwell-tarly|Sam]] guida le preghiere per maestro [[aemon|Aemon]], morto sulla nave degli isolani dell’Estate. Bevendo rum, Gilly dice a Sam che se Aemon fosse rimasto alla Barriera [[melisandre|Melisandre]] avrebbe potuto bruciarlo per il suo sangue di re: [[jon-snow|Jon]] doveva saperlo, e ha mandato via sia Aemon sia il bambino di [[dalla|Dalla]] per salvarli dai fuochi di Melisandre. Gilly dice che quando il bambino avrà due anni gli darà il nome di Aemon. Sottocoperta lei e Sam fanno l’amore. Poi Sam evita Gilly per il senso di colpa, finché la figlia del capitano non gli dice che Gilly sa che non potranno mai essere marito e moglie.',
        en: 'Off the coast of Dorne, [[samwell-tarly|Sam]] leads the prayers for Maester [[aemon|Aemon]], who has died aboard the Summer Islanders’ ship. Over rum Gilly tells Sam that, had Aemon stayed at the Wall, [[melisandre|Melisandre]] might have burned him for his king’s blood: [[jon-snow|Jon]] must have known, and sent away both Aemon and [[dalla|Dalla]]’s boy to save them from her fires. Gilly says that when the boy is two she will name him after Aemon. Below decks she and Sam make love. Afterwards Sam avoids Gilly out of guilt, until the captain’s daughter tells him that Gilly knows they can never be man and wife.',
      },
    ),
    inBooks(
      [50, 271],
      { it: 'Al sicuro a bordo', en: 'Safe aboard' },
      {
        it: 'La nave degli isolani dell’Estate porta Gilly e [[samwell-tarly|Sam]] a Vecchia Città attraverso gli stretti di Redwyne, sfuggendo due volte alle navi lunghe degli uomini di ferro e respingendole una volta. Ora gli uomini di ferro tengono città intorno ad Arbor e lungo il Mander, e perfino Vecchia Città è in pericolo. Sam si chiede se Collina del Corno sarà sicura per Gilly, ora che lì è rimasta solo una piccola guarnigione. Per adesso Gilly resta a bordo, dove sarà al sicuro mentre Sam va alla Cittadella e scopre come stanno le cose a Vecchia Città.',
        en: 'The Summer Islanders’ ship carries Gilly and [[samwell-tarly|Sam]] through the Redwyne Straits to Oldtown, twice evading the ironborn’s longships and once driving them off. The ironborn now hold towns around the Arbor and along the Mander, and even Oldtown is at risk. Sam wonders whether Horn Hill will be safe for Gilly, with only a small guard left there. For now Gilly stays aboard the ship, where she will be safe while Sam goes to the Citadel and learns more of how things stand in Oldtown.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [51, 279],
      { it: 'Lo scambio dei figli', en: 'Two babies' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon Snow]] costringe Gilly a separarsi dal proprio figlio e a portare con sé il bambino di [[mance-rayder|Mance Rayder]], facendolo passare per suo. [[melisandre|Melisandre]] brucerebbe il figlio di un Re oltre la Barriera per il potere del sangue reale, le dice Jon, e se quel bambino brucerà morirà anche il figlio di Gilly. Gilly è sconvolta, ma se ne va senza una parola. Il mattino dopo parte per il Forte Orientale con [[samwell-tarly|Sam]] e maestro [[aemon|Aemon]].',
        en: 'Lord Commander [[jon-snow|Jon Snow]] forces Gilly to give up her own son and take [[mance-rayder|Mance Rayder]]’s baby away with her, as if it were hers. [[melisandre|Melisandre]] would burn the son of a King-Beyond-the-Wall for the power in his blood, Jon tells her, and if that child burns, Gilly’s son will die too. Gilly is distraught, but leaves without a word. The next morning she sets out for Eastwatch with [[samwell-tarly|Sam]] and Maester [[aemon|Aemon]].',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [53, 271, 'seasick'],
      { it: 'Un cambio di programma', en: 'A change of plan' },
      {
        it: 'Sulla nave per Vecchia Città, Gilly dice a [[samwell-tarly|Sam]], che ha il mal di mare, che manca poco, e che non vede l’ora di vedere la città: il capitano le ha detto che è la più bella di Westeros. Ma nella Cittadella entrano solo uomini, così Sam vuole portare Gilly e il figlio di lei a casa della propria famiglia, a Collina del Corno, per tenerli al sicuro. Sam ammette di non andare d’accordo con il padre, ma promette che la madre e la sorella sono molto gentili. Pur con qualche timore, Gilly accetta di andare dove Sam ritiene meglio.',
        en: 'On the ship to Oldtown, Gilly tells the seasick [[samwell-tarly|Sam]] that it will not be long, and that she cannot wait to see the city: the captain has told her it is the finest in Westeros. But the Citadel lets in only men, so Sam means to take Gilly and her son to his family’s home at Horn Hill instead, to keep them safe. Sam admits that he does not get on with his father, but promises that his mother and sister are very kind. Despite some unease, Gilly agrees to go where Sam thinks best.',
      },
    ),
    onScreen(
      [56, 344],
      { it: 'Una bruta a tavola', en: 'A wildling at the table' },
      {
        it: 'Gilly arriva a Collina del Corno con [[samwell-tarly|Sam]] e con il proprio figlio, e Sam le chiede di nascondere di essere una bruta e di dire che il bambino è di Sam. La madre e la sorella di Sam notano la bellezza di Gilly, e la sorella le offre un abito e una stanza. A cena, quando il padre di Sam, [[randyll-tarly|Randyll]], deride Sam, Gilly difende Sam raccontando il suo coraggio, e si lascia sfuggire di venire da oltre la Barriera. Randyll mostra il proprio disprezzo per i bruti e per Sam, e la madre di Sam esce furiosa, portando Gilly con sé. Randyll stabilisce che Gilly potrà lavorare nelle cucine e il bambino crescere come bastardo di Sam. Quella notte Sam torna a prenderla, e i tre partono insieme.',
        en: 'Gilly arrives at Horn Hill with [[samwell-tarly|Sam]] and her son, and Sam asks her to hide that she is a wildling and to say that the boy is his. Sam’s mother and sister notice Gilly’s beauty, and his sister gives her a dress and a room. At dinner, when Sam’s father, [[randyll-tarly|Randyll]], mocks Sam, Gilly defends Sam with the brave things he has done, and lets slip that she comes from north of the Wall. Randyll shows his scorn for wildlings and for Sam, and Sam’s mother storms out, taking Gilly with her. Randyll decides that Gilly may work in the kitchens and the boy be raised as Sam’s bastard. That night Sam comes back for her, and the three leave together.',
      },
    ),
    onScreen(
      [60, 344, 'the-library-of-the-citadel'],
      { it: 'Lasciata fuori', en: 'Left outside' },
      {
        it: 'Gilly, il figlio e [[samwell-tarly|Sam]] arrivano a Vecchia Città mentre decine di corvi bianchi vengono liberati sulla città. A un banco della Cittadella Sam chiede di diventare maestro e, dopo aver spiegato le morti a Castello Nero, viene ammesso nella biblioteca. Ma quando Gilly e il bambino cercano di seguire Sam, il maestro al banco sbarra loro la strada, e Sam entra da solo nella biblioteca.',
        en: 'Gilly, her son and [[samwell-tarly|Sam]] reach Oldtown as dozens of white ravens are released over the city. At a desk in the Citadel, Sam asks to train as a maester, and after explaining the deaths at Castle Black, he is let into the library. But when Gilly and the boy try to follow Sam, the maester at the desk bars their way, and Sam goes into the library alone.',
      },
    ),
    // The seventh stage, Oldtown and the Citadel (#2768): show-only, ordered at 344.
    onScreen(
      [61, 344],
      { it: 'Un libro sulla Lunga Notte', en: 'A book on the Long Night' },
      {
        it: 'A Vecchia Città Gilly gioca con il figlio, che ormai cammina, mentre [[samwell-tarly|Sam]] studia i libri presi dal reparto chiuso della Cittadella. Quando Gilly chiede che cosa stia leggendo, Sam risponde che il libro parla della Lunga Notte. Sam ha scoperto che a Roccia del Drago c’è una montagna di vetro di drago, molto più di quanto [[stannis-baratheon|Stannis]] gli avesse detto, e si mette subito a scrivere a [[jon-snow|Jon]] per dargli la notizia.',
        en: 'In Oldtown Gilly plays with her son, now a toddler, while [[samwell-tarly|Sam]] studies books taken from the Citadel’s locked section. When Gilly asks what he is reading, Sam says the book is about the Long Night. He has learned that a mountain of dragonglass lies at Dragonstone, far more than [[stannis-baratheon|Stannis]] once told him, and he sets about writing to [[jon-snow|Jon]] with the news.',
      },
    ),
    onScreen(
      [65, 344],
      { it: 'Il diario dell’Alto Septon', en: 'The High Septon’s diary' },
      {
        it: 'Di notte, a Vecchia Città, Gilly legge ad alta voce il diario di un Alto Septon del passato, un diario che [[samwell-tarly|Sam]] deve copiare. Legge con orgoglio i piccoli fatti che vi sono annotati, come il numero dei gradini della Cittadella e quello delle finestre del Grande Tempio di Baelor. Poi legge di un principe il cui matrimonio l’Alto Septon annullò perché il principe potesse risposarsi a Dorne, ma Sam è troppo arrabbiato con i maestri per ascoltare Gilly. Più tardi Gilly aspetta con il figlio su un carro nel cortile della Cittadella. Chiede a Sam se è sicuro di voler rinunciare agli studi, e partono insieme nella notte.',
        en: 'At night in Oldtown, Gilly reads aloud from a past High Septon’s diary, which [[samwell-tarly|Sam]] must copy. She proudly reads out the small facts it keeps, such as the Citadel’s steps and the Great Sept of Baelor’s windows, each one counted. Then she reads of a prince whose marriage the High Septon annulled so that the prince could wed again in Dorne, but Sam is too angry with the maesters to listen to Gilly. Later Gilly waits with her son in a wagon in the Citadel’s courtyard. She asks Sam whether he is sure he wants to give up his studies, and they ride off into the night.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [69, 344],
      { it: 'Difensori per le cripte', en: 'Protectors for the crypts' },
      {
        it: 'Mentre la gente del Nord si riversa a Grande Inverno in cerca di rifugio, nel cortile vengono allestiti banchi per sfamarla. Una bambina dice a [[davos-seaworth|Davos]] che vuole combattere i morti invece di nascondersi nelle cripte. Gilly loda il suo coraggio, ma le fa notare che anche le cripte avranno bisogno di difensori, e la bambina accetta di scendere con lei. Quella notte Gilly è a letto con [[samwell-tarly|Sam]] e suo figlio, in attesa che arrivino i morti.',
        en: 'As northerners crowd into Winterfell for shelter, stalls in the courtyard feed them. A little girl tells [[davos-seaworth|Davos]] that she wants to fight the dead rather than hide in the crypts. Gilly praises her courage but points out that the crypts will need protectors too, and the girl agrees to go down there with her. That night Gilly lies in bed with [[samwell-tarly|Sam]] and her son, waiting for the dead to come.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'I morti nelle cripte', en: 'The dead in the crypts' },
      {
        it: 'Gilly e il suo bambino si rifugiano nelle cripte di Grande Inverno con gli altri che non possono combattere, mentre sopra di loro infuria la battaglia. Quando il [[night-king|Re della Notte]] risveglia i caduti, il suo potere arriva anche nelle cripte: gli Stark morti escono dalle tombe e si avventano su chi vi ha trovato riparo. Gilly fugge nel buio con gli altri per sottrarsi ai cadaveri risvegliati. Quando [[arya-stark|Arya]] uccide il Re della Notte, i morti crollano, e Gilly e il bambino risalgono vivi dalle cripte.',
        en: 'Gilly and her young son shelter in Winterfell’s crypts with the others who cannot fight, while the battle goes on above them. When the [[night-king|Night King]] raises the fallen, his power reaches the crypts too: the dead Starks in their tombs break free and fall on the people sheltering there. Gilly flees with the others through the dark from the risen corpses. When [[arya-stark|Arya]] kills the Night King, the dead collapse, and Gilly and her son come up out of the crypts alive.',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344, 'the-secret-in-the-godswood'],
      { it: 'La notizia di Gilly', en: 'Gilly’s news' },
      {
        it: 'Dopo la battaglia Gilly è nel cortile di Grande Inverno con [[samwell-tarly|Sam]] quando [[jon-snow|Jon]] si prepara a marciare verso sud con l’esercito. Abbraccia Jon per salutarlo, e Jon si accorge che Gilly è di nuovo incinta, questa volta di Sam. Gilly gli dice che, se sarà un maschio, spera di chiamarlo Jon; Jon risponde che spera in una femmina. Gilly guarda con Sam, [[tormund|Tormund]] e [[ghost-direwolf|Spettro]] Jon che esce dalle porte a cavallo.',
        en: 'After the battle Gilly is in Winterfell’s courtyard with [[samwell-tarly|Sam]] when [[jon-snow|Jon]] makes ready to march south with the army. She hugs Jon goodbye, and he realises that she is with child again, this time by Sam. Gilly tells him that if the baby is a boy, she hopes to name him Jon; Jon answers that he hopes for a girl. Gilly watches with Sam, [[tormund|Tormund]] and [[ghost-direwolf|Ghost]] as Jon rides out of the gates.',
      },
    ),
  ],
  'qhorin-halfhand': [
    inBooks(
      [15, 117],
      { it: 'Dalla Torre delle Ombre', en: 'From the Shadow Tower' },
      {
        it: 'Qhorin il Monco arriva al Pugno dei Primi Uomini con cento uomini della Torre delle Ombre. Lungo la strada hanno incontrato una banda di bruti in esplorazione lungo la Barriera, ne hanno ucciso il capo e preso dei prigionieri, perdendo quattro confratelli. Qhorin dice a [[jon-snow|Jon]] di aver conosciuto suo padre e suo nonno. Nella tenda del lord comandante riferisce che Mance Rayder ha dei warg e dei mammut, vuole abbattere la Barriera, e cerca qualcosa di potente tra le montagne. Consiglia di mandare esploratori. [[jeor-mormont|Mormont]] è d’accordo, e Qhorin sceglie Jon per il proprio gruppo: oltre la Barriera gli antichi dei dei Primi Uomini e degli Stark sono ancora forti.',
        en: 'Qhorin Halfhand reaches the Fist of the First Men with a hundred men of the Shadow Tower. On the way they met a wildling band scouting along the Wall, killed its leader and took captives, losing four brothers. Qhorin tells [[jon-snow|Jon]] he knew his father and grandfather. In the Lord Commander’s tent he reports that Mance Rayder has wargs and mammoths, means to break the Wall, and is searching the mountains for some power. He advises sending scouts. [[jeor-mormont|Mormont]] agrees, and Qhorin picks Jon for his own party: the old gods of the First Men and of the Starks are still strong beyond the Wall.',
      },
    ),
    onScreen(
      [15, 117],
      { it: 'Arriva il Monco', en: 'The Halfhand arrives' },
      {
        it: 'Qhorin guida un gruppo a nord dalla Torre delle Ombre per incontrare il lord comandante [[jeor-mormont|Mormont]] sul Pugno dei Primi Uomini. Avverte che Mance Rayder, un tempo confratello dei Guardiani, ha organizzato i bruti, e riferisce di vedette tra le montagne. I Guardiani, dice, devono combattere come i bruti: un piccolo gruppo deve occuparsi delle vedette, e lo guiderà Qhorin. Quando Mormont rifiuta la richiesta di [[jon-snow|Jon]] di unirsi a loro, ricordandogli che si è fatto picchiare da Craster, Qhorin prende le difese di Jon. Mormont lascia partire Jon con lui.',
        en: 'Qhorin leads a force north from the Shadow Tower to meet Lord Commander [[jeor-mormont|Mormont]] on the Fist of the First Men. He warns that Mance Rayder, once a brother of the Watch, has the wildlings organized, and reports lookouts in the mountains. The Watch, he says, must fight like the wildlings: a small party should deal with the lookouts, and Qhorin will lead it. When Mormont refuses [[jon-snow|Jon]]’s request to join, reminding him that Craster beat him, Qhorin speaks up for Jon. Mormont lets Jon go with him.',
      },
    ),
    inBooks(
      [16, 125],
      { it: 'Le vedette nel passo', en: 'The watchers in the pass' },
      {
        it: 'Nel Passo Skirling il gruppo di Qhorin avvista in alto delle vedette dei bruti, e Qhorin avverte [[jon-snow|Jon]] e [[stonesnake|Stonesnake]], che salgono fino a loro, di non lasciarle suonare il corno. Quando Qhorin e gli altri arrivano in cima, la moglie di lancia catturata, [[ygritte|Ygritte]], lo riconosce come il Monco, e dice che i bruti lo ucciderebbero anche se si arrendesse. Gli uomini di Qhorin la vogliono morta. Qhorin lascia Jon solo con lei perché lo faccia.',
        en: 'In the Skirling Pass, Qhorin’s party spots wildling watchers high above, and Qhorin warns [[jon-snow|Jon]] and [[stonesnake|Stonesnake]], who climb up to them, not to let them sound their horn. When Qhorin and the others reach the top, the captive spearwife, [[ygritte|Ygritte]], knows him for the Halfhand, and says the wildlings would kill him even if he yielded. Qhorin’s men want her dead. Qhorin leaves Jon alone with her to carry it out.',
      },
    ),
    onScreen(
      [16, 125],
      { it: 'Jon lasciato indietro', en: 'Leaving Jon behind' },
      {
        it: 'Il gruppo di Qhorin trova delle vedette dei bruti tra le montagne e le attacca di sorpresa, uccidendole tutte tranne una. [[jon-snow|Jon]] esita a uccidere l’ultima, una giovane donna, [[ygritte|Ygritte]]. Qhorin la interroga. Quando lei chiede che i corpi dei compagni vengano bruciati, Qhorin sospetta che voglia un fuoco per richiamare altri bruti. Ordina a Jon di giustiziarla e di raggiungere gli altri, e guida il gruppo su per la montagna.',
        en: 'Qhorin’s party finds a group of wildling lookouts in the mountains and ambushes them, killing all but one. [[jon-snow|Jon]] hesitates to kill the last, a young woman, [[ygritte|Ygritte]]. Qhorin questions her. When she asks for her companions’ bodies to be burned, he suspects she wants a fire to draw other wildlings. He orders Jon to put her to death and catch up with the rest, and leads the party on up the mountain.',
      },
    ),
    inBooks(
      [17, 127],
      { it: 'Conoscere i propri uomini', en: 'Knowing his men' },
      {
        it: 'Qhorin sente da [[jon-snow|Jon]] che [[ygritte|Ygritte]] gli ha promesso un posto tra i bruti, e conferma che Mance Rayder lo accoglierebbe: Mance era un bambino dei bruti cresciuto dai Guardiani, il loro ranger migliore, poi tornato dalla sua gente. Qhorin intuisce che Jon ha lasciato andare la ragazza, e non lo biasima; se l’avesse voluta morta, l’avrebbe fatta uccidere da [[ebben|Ebben]]. Un comandante, dice, deve conoscere i propri uomini. Quando un’aquila comincia a seguirli, Qhorin decide di tornare al Pugno, e lo scudiero [[dalbridge|Dalbridge]] resta indietro nel passo con le loro frecce.',
        en: 'Qhorin hears from [[jon-snow|Jon]] that [[ygritte|Ygritte]] promised him a place among the wildlings, and confirms that Mance Rayder would take him in: Mance was a wildling boy raised by the Watch, its best ranger, who went back to his people. Qhorin guesses that Jon let the girl go, and does not blame him; had he wanted her dead, he would have had [[ebben|Ebben]] kill her. A commander, he says, must know his men. When an eagle starts to follow them, Qhorin turns back for the Fist, and Squire [[dalbridge|Dalbridge]] stays behind in the pass with their arrows.',
      },
    ),
    onScreen(
      [18, 142],
      { it: 'Il piano di un prigioniero', en: 'A prisoner’s plan' },
      {
        it: 'Quando [[jon-snow|Jon]] non torna, Qhorin va a cercarlo e ne segue le tracce, ma i bruti tendono un’imboscata al suo gruppo. I suoi uomini vengono uccisi e Qhorin viene fatto prigioniero. Presto viene portato lì anche Jon, prigioniero a sua volta. Qhorin gli dice che gli altri sono morti mentre lo cercavano, e lo esorta a fare in modo che non siano morti invano: Jon può fare da spia tra i bruti. Poi Qhorin si scaglia contro Jon davanti ai loro carcerieri, come se fosse furioso, perché Jon sembri un traditore dei Guardiani.',
        en: 'When [[jon-snow|Jon]] does not return, Qhorin goes looking for him and follows his tracks, but wildlings ambush his party. His men are killed and Qhorin is taken prisoner. Soon Jon is brought in as a captive too. Qhorin tells him that the others died while they searched for him, and urges Jon to make sure their deaths were not for nothing: he can serve as a spy among the wildlings. Then Qhorin rounds on Jon in front of their captors, as if in anger, so that Jon will look like a traitor to the Watch.',
      },
    ),
    inBooks(
      [20, 142],
      { it: 'Il giuramento recitato', en: 'The oath recited' },
      {
        it: 'Con i bruti alle calcagna, Qhorin mandò [[ebben|Ebben]] avanti dal lord comandante e [[stonesnake|Stonesnake]] a piedi. Quella notte fece recitare a [[jon-snow|Jon]] il giuramento insieme a lui, e gli ordinò di arrendersi quando li avessero presi e di fare qualunque cosa i bruti chiedessero: Jon doveva scoprire i loro piani e tornare. Qhorin promise di dire al lord comandante che Jon non aveva mai infranto il giuramento. Quando il [[lord-of-bones|Lord delle Ossa]] li raggiunse, Jon si arrese. Qhorin disse che il sangue bastardo è vile, e Jon, a cui era stato ordinato di ucciderlo, lo abbatté. I bruti bruciarono il corpo di Qhorin.',
        en: 'With the wildlings on their trail, Qhorin sent [[ebben|Ebben]] ahead to the Lord Commander and [[stonesnake|Stonesnake]] off on foot. That night he had [[jon-snow|Jon]] recite the oath with him, and ordered him to yield when they were caught and to do whatever the wildlings asked: Jon was to learn their plans and return. Qhorin promised to tell the Lord Commander that Jon never broke his oath. When the [[lord-of-bones|Lord of Bones]] overtook them, Jon yielded. Qhorin called bastard blood craven, and Jon, told to kill him, cut him down. The wildlings burned Qhorin’s body.',
      },
    ),
    onScreen(
      [20, 142],
      { it: 'L’ultimo turno di guardia', en: 'The last watch' },
      {
        it: 'Condotto verso l’accampamento di Mance Rayder, Qhorin capì che l’inganno richiedeva la sua vita. Stordì uno dei carcerieri, prese una spada e attaccò [[jon-snow|Jon]], come per ucciderlo per tradimento. Il capo della banda li lasciò combattere, e Qhorin provocò Jon insultando suo padre e sua madre. Jon lo abbatté, come Qhorin voleva. Morendo, Qhorin sussurrò a Jon: siamo le sentinelle sulla Barriera. I bruti credettero che Jon avesse tradito il giuramento, e bruciarono il corpo di Qhorin perché non tornasse in vita.',
        en: 'Marched towards Mance Rayder’s camp, Qhorin saw that the ruse needed his life. He stunned one of his captors, took a sword and attacked [[jon-snow|Jon]], seemingly to kill him for treachery. The leader of the war band let them fight, and Qhorin goaded Jon by insulting his father and his mother. Jon struck him down, as Qhorin meant him to. Dying, Qhorin whispered to Jon: we are the watchers on the Wall. The wildlings believed Jon had betrayed his oath, and burned Qhorin’s body so that it would not rise again.',
      },
    ),
  ],
  'stonesnake': [
    inBooks(
      [15, 125],
      { it: 'La scalata', en: 'The climb' },
      {
        it: 'Stonesnake è un ranger del gruppo di [[qhorin-halfhand|Qhorin il Monco]]. Nel Passo Skirling lui e [[jon-snow|Jon]] si offrono di occuparsi delle vedette dei bruti appostate in alto, e Stonesnake insegna a Jon ad arrampicarsi su una parete a picco. In cima Stonesnake uccide la vedetta con il corno prima che possa suonarlo, mentre Jon abbatte l’uomo accanto al fuoco. Quando la terza, una moglie di lancia di nome Ygritte, si arrende, Stonesnake avverte Jon che andrebbe uccisa, e chiama assassino e ladro il Bael del racconto di Ygritte.',
        en: 'Stonesnake is a ranger in [[qhorin-halfhand|Qhorin Halfhand]]’s party. In the Skirling Pass he and [[jon-snow|Jon]] volunteer to deal with the wildling watchers high above, and he teaches Jon to climb a sheer cliff. At the top Stonesnake kills the watcher with the horn before he can sound it, while Jon cuts down the man by the fire. When the third, a spearwife named Ygritte, yields, Stonesnake warns Jon that she should be killed, and calls the Bael of Ygritte’s tale a murderer and a robber.',
      },
    ),
    inBooks(
      [20, 142],
      { it: 'A piedi per i passi alti', en: 'On foot through the high passes' },
      {
        it: 'Mentre i bruti si avvicinano al gruppo di [[qhorin-halfhand|Qhorin]], la giumenta di Stonesnake si spezza una zampa. Qhorin lo manda avanti da solo, a piedi, per i passi alti fino al Pugno dei Primi Uomini. Stonesnake dovrà riferire al lord comandante [[jeor-mormont|Mormont]] tutto quello che [[jon-snow|Jon]] ha visto: che il lord comandante dovrà affrontare giganti, warg e di peggio, e che gli alberi hanno di nuovo gli occhi.',
        en: 'As the wildlings close in on [[qhorin-halfhand|Qhorin]]’s party, Stonesnake’s mare breaks a leg. Qhorin sends him on alone, on foot, by the high passes to the Fist of the First Men. Stonesnake is to tell Lord Commander [[jeor-mormont|Mormont]] everything [[jon-snow|Jon]] saw: that the Lord Commander faces giants and wargs and worse, and that the trees have eyes again.',
      },
    ),
  ],
  'ygritte': [
    inBooks(
      [16, 125],
      { it: 'Bael il Bardo', en: 'Bael the Bard' },
      {
        it: 'Ygritte dorme quando i confratelli piombano sulle vedette dei bruti nel Passo Skirling. Si arrende, e [[jon-snow|Jon]] la fa prigioniera. Quando scopre che è un bastardo degli Stark, gli racconta come Bael il Bardo rapì una figlia di Grande Inverno, e come il sangue degli Stark e quello dei bruti siano quindi lo stesso. Riconosce [[qhorin-halfhand|Qhorin]] come il Monco. Lasciata sola con Jon perché lui la uccida, gli dice che Mance Rayder lo accoglierebbe se scappasse con lei. Jon la lascia andare.',
        en: 'Ygritte is asleep when the black brothers fall on the wildling watchers in the Skirling Pass. She yields, and [[jon-snow|Jon]] takes her captive. Learning that he is a Stark bastard, she tells him how Bael the Bard stole a daughter of Winterfell, so that Stark blood and wildling blood are the same. She knows [[qhorin-halfhand|Qhorin]] for the Halfhand. Left alone with Jon to be killed, she tells him Mance Rayder would take him in if he ran off with her. Jon lets her go.',
      },
    ),
    onScreen(
      [16, 125],
      { it: 'Risparmiata', en: 'Spared' },
      {
        it: 'Ygritte è l’unica rimasta viva quando i ranger dei Guardiani della notte attaccano la sua postazione di vedetta tra le montagne. Chiede che i corpi dei compagni vengano bruciati, ma [[qhorin-halfhand|Qhorin]] sospetta che voglia un fuoco per richiamare altri bruti, e lascia [[jon-snow|Jon]] a giustiziarla. Ygritte lo implora di farla finita, ma Jon esita, e lei scappa. Jon la riprende, e perdono gli altri. Quella notte Ygritte lo convince a stringersi a lei per scaldarsi, poi lo stuzzica con delle avances, che Jon respinge.',
        en: 'Ygritte is the only one left alive when the rangers of the Night’s Watch fall on her watch post in the mountains. She asks them to burn her companions’ bodies, but [[qhorin-halfhand|Qhorin]] suspects she wants a fire to draw other wildlings, and leaves [[jon-snow|Jon]] to put her to death. Ygritte begs him to get it over with, but Jon hesitates, and she runs. He catches her again, and they lose the others. That night she persuades him to lie close for warmth, then teases him with advances, which he rebuffs.',
      },
    ),
    onScreen(
      [17, 127],
      {
        it: 'Dalla parte sbagliata della Barriera',
        en: 'The wrong side of the Wall',
      },
      {
        it: 'Ancora prigioniera di [[jon-snow|Jon]], Ygritte lo prende in giro per la sua verginità mentre lui la porta con sé in cerca di [[qhorin-halfhand|Qhorin]]. Sostiene che il Nord apparteneva al popolo libero molto prima dell’arrivo degli Andali, e che gli uomini del Nord e i bruti discendono tutti dai Primi Uomini, perciò non ha senso che si combattano. Dopo aver colto Jon alla sprovvista con un altro tentativo di sedurlo, lo fa inciampare con la corda, scappa e lo conduce in un’imboscata dei bruti. Avrebbe dovuto prenderla quando poteva, gli dice.',
        en: 'Still [[jon-snow|Jon]]’s prisoner, Ygritte teases him about his virginity as he leads her on in search of [[qhorin-halfhand|Qhorin]]. She argues that the North belonged to the free folk long before the Andals came, and that Northmen and wildlings alike descend from the First Men, so there is no sense in their fighting. Luring Jon off his guard with another attempt to seduce him, she trips him with the rope, escapes and leads him into a wildling ambush. He should have had her when he had the chance, she tells him.',
      },
    ),
    onScreen(
      [18, 142],
      { it: 'Un regalo', en: 'A present' },
      {
        it: 'Ygritte porta [[jon-snow|Jon]] al capo della sua banda come regalo. Lui ordina di uccidere Jon, perché ha già un ranger da interrogare, [[qhorin-halfhand|Qhorin]]. Ygritte gli fa cambiare idea: Mance Rayder vorrà interrogare un uomo con il sangue degli Stark. Qhorin incolpa apertamente Jon della morte dei suoi uomini, e Ygritte è incuriosita dall’astio tra i due. Non sa che la rabbia di Qhorin è un espediente per infiltrare Jon tra i bruti come spia.',
        en: 'Ygritte brings [[jon-snow|Jon]] to the leader of her war band as a present. He orders Jon killed, since he already holds a ranger for questioning, [[qhorin-halfhand|Qhorin]]. Ygritte talks him round: Mance Rayder will want to question a man of Stark blood. Qhorin openly blames Jon for the deaths of his men, and Ygritte is intrigued by the bad blood between them. She does not know that Qhorin’s anger is a ploy to plant Jon among the wildlings as a spy.',
      },
    ),
    inBooks(
      [20, 142],
      { it: 'L’aquila', en: 'The eagle' },
      {
        it: 'Ygritte è tra i quattordici cacciatori del [[lord-of-bones|Lord delle Ossa]] che raggiungono [[jon-snow|Jon]] e [[qhorin-halfhand|Qhorin]] tra le montagne. Jon si arrende, e uccide Qhorin per mettersi alla prova, e i bruti lo accolgono. Ygritte dice a Jon che l’aquila che li seguiva era un tempo l’uomo che Jon ha ucciso nel passo il giorno in cui l’hanno catturata. Dopo che Qhorin viene bruciato, Ygritte dice a Jon che Mance Rayder marcia sulla Barriera.',
        en: 'Ygritte is among the fourteen hunters of the [[lord-of-bones|Lord of Bones]] who overtake [[jon-snow|Jon]] and [[qhorin-halfhand|Qhorin]] in the mountains. Jon yields, and kills Qhorin to prove himself, and the wildlings accept him. Ygritte tells Jon that the eagle which followed them was once the man he killed in the pass the day they captured her. After Qhorin is burned, she tells Jon that Mance Rayder is marching on the Wall.',
      },
    ),
    onScreen(
      [20, 142],
      { it: 'L’esercito nella valle', en: 'The host in the valley' },
      {
        it: 'Sulla strada per l’accampamento di Mance Rayder, Ygritte continua a stuzzicare [[jon-snow|Jon]], picchiettandolo sulla testa con il piatto della sua stessa spada. Quando [[qhorin-halfhand|Qhorin]] attacca Jon e i due vengono lasciati combattere, Ygritte restituisce a Jon la sua spada. Jon uccide Qhorin, e Ygritte e il resto della banda restano sbalorditi, ma accolgono Jon come uno di loro e gli liberano le mani. Ygritte lo porta sulla cresta della montagna e gli mostra l’immenso accampamento dei bruti sottostante.',
        en: 'On the way to Mance Rayder’s camp, Ygritte keeps toying with [[jon-snow|Jon]], tapping him on the head with the flat of his own sword. When [[qhorin-halfhand|Qhorin]] attacks Jon and the two are left to fight, Ygritte gives Jon back his sword. Jon kills Qhorin, and Ygritte and the rest of the band are stunned, but they accept Jon as one of their own and free his hands. Ygritte leads him to the crest of the mountain and shows him the vast wildling camp below.',
      },
    ),
    // Stage 3 (#1664). A show story sits at the Jon chapter its episode
    // adapts: Jon I (151) for 21, Jon III (170) for 25, Jon IV (174) for
    // 26, Jon V (185) for 27 and 29, Jon VI (192) for 30. A book story sits
    // at the episode that adapts its chapter.
    onScreen(
      [21, 151],
      { it: 'Un corvo al campo', en: 'A crow in the camp' },
      {
        it: 'Ygritte porta [[jon-snow|Jon Snow]], ancora vestito di nero, nel grande accampamento dei bruti tra le montagne. Molti gli gridano “corvo”, e alcuni ragazzini gli tirano ghiaccio e sassi, finché Ygritte non li scaccia. Nella tenda del re Jon si inginocchia davanti all’uomo sbagliato, e tutti ridono: [[mance-rayder|Mance Rayder]] è seduto in un angolo. Jon gli dice di voler combattere per i vivi, e Mance lo accoglie.',
        en: 'Ygritte leads [[jon-snow|Jon Snow]], still dressed in black, into the great wildling camp in the mountains. Many shout “crow” at him, and some boys pelt him with ice and stones until Ygritte shoos them away. In the king’s tent Jon kneels to the wrong man, and everyone laughs: [[mance-rayder|Mance Rayder]] sits in a corner. Jon tells him he wants to fight for the living, and Mance takes him in.',
      },
    ),
    inBooks(
      [21, 151],
      { it: 'Parla per lui', en: 'She speaks for him' },
      {
        it: 'Ygritte fa la guardia a [[jon-snow|Jon Snow]] mentre la banda del [[lord-of-bones|Lord delle Ossa]] lo porta all’accampamento dei bruti nella valle del Fiumelatte. Nella tenda del re Jon scambia il Magnar di Thenn per il re, che è invece il cantore [[mance-rayder|Mance Rayder]]. Il Lord delle Ossa non si fida di Jon, ma Ygritte spiega che Jon è un disertore dei Guardiani della notte e che ha ucciso [[qhorin-halfhand|Qhorin il Monco]]. Mance vuole parlare con Jon da solo.',
        en: 'Ygritte guards [[jon-snow|Jon Snow]] as the [[lord-of-bones|Lord of Bones]]’s band brings him to the wildling camp in the valley of the Milkwater. In the king’s tent Jon takes the Magnar of Thenn for the king, who is in fact the singer [[mance-rayder|Mance Rayder]]. The Lord of Bones does not trust Jon, but Ygritte explains that Jon is a deserter from the Night’s Watch who killed [[qhorin-halfhand|Qhorin Halfhand]]. Mance wishes to speak with Jon alone.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'Amanti', en: 'Lovers' },
      {
        it: 'Lungo il Fiumelatte Ygritte e [[jon-snow|Jon]] passano alla banda di [[tormund|Tormund]]. Tra i bruti Ygritte è considerata una bellezza: flirta con Jon e insiste per dormire accanto a lui ogni notte. Quando gli uomini di Tormund cantano dell’ultimo dei giganti, piange. Al Pugno dei Primi Uomini Jon teme che [[mance-rayder|Mance]] lo faccia uccidere, e Ygritte lo salva mentendo: dice che sono amanti. Mance li manda insieme a scalare la Barriera. Scendendo dal Pugno, Ygritte dice a Jon che quella notte dormiranno insieme, per la prima volta.',
        en: 'Along the Milkwater, Ygritte and [[jon-snow|Jon]] join [[tormund|Tormund]]’s band. Among the wildlings Ygritte is thought a beauty: she flirts with Jon and insists on sleeping beside him every night. When Tormund’s men sing of the last of the giants, she weeps. At the Fist of the First Men, Jon fears that [[mance-rayder|Mance]] may still have him killed, and Ygritte saves him with a lie: she says they are lovers. Mance sends them both to climb the Wall. As they go down from the Fist, Ygritte tells Jon that that night they will sleep together, for the first time.',
      },
    ),
    onScreen(
      [25, 170],
      { it: 'Non sai niente', en: 'You know nothing' },
      {
        it: 'In marcia con la banda di [[tormund|Tormund]], Ygritte ruba la spada a [[jon-snow|Jon]] e lo costringe a inseguirla fino a una grotta con una sorgente calda. Vuole essere sicura che sia passato davvero dalla parte dei bruti: deve rompere il voto con lei. Jon esita, perché non è mai stato con una donna, ma lo rompe. Poi Ygritte gli parla dei ragazzi che ha avuto, il primo con i capelli rossi come lei. Tra i bruti chi ha i capelli rossi si dice baciato dal fuoco. Vorrebbe restare in quella grotta per sempre, invece di affrontare l’inverno e la guerra.',
        en: 'Marching with [[tormund|Tormund]]’s band, Ygritte steals [[jon-snow|Jon]]’s sword and makes him chase her to a cave with a hot spring. She wants to be sure he has truly come over to the wildlings: he must break his vow with her. Jon hesitates, because he has never been with a woman, but he breaks it. Afterwards Ygritte tells him of the boys she has had, the first one red-haired like her. Among the wildlings, red hair is called kissed by fire. She wishes they could stay in that cave forever, instead of facing winter and war.',
      },
    ),
    inBooks(
      [25, 170, 'the-cave-under-the-wall'],
      { it: 'Nasconderci per sempre', en: 'Hide here forever' },
      {
        it: 'La banda di [[styr|Styr]] e [[jarl|Jarl]] passa la notte in una grotta vicino alla Barriera, prima della scalata. Mentre i due capi interrogano [[jon-snow|Jon]] sulle pattuglie dei Guardiani della notte, Ygritte lo porta in una caverna che, si dice, passa sotto la Barriera, anche se dai tempi di Gendel e Gorne nessuno conosce più la strada. Mentre fanno l’amore, Ygritte chiede a Jon di restare con lei e di nascondersi lì per sempre.',
        en: '[[styr|Styr]] and [[jarl|Jarl]]’s band spends the night in a cave near the Wall before the climb. While the two leaders question [[jon-snow|Jon]] about the patrols of the Night’s Watch, Ygritte takes him into a cavern said to run under the Wall, though no one has known the way since Gendel and Gorne. As they make love, Ygritte asks Jon to stay with her and hide there forever.',
      },
    ),
    onScreen(
      [26, 174],
      { it: 'Fedeli l’uno all’altra', en: 'Loyal to each other' },
      {
        it: 'Ai piedi della Barriera Ygritte dice a [[jon-snow|Jon]] di sapere che lui è ancora fedele ai Guardiani della notte: ora devono essere fedeli l’uno all’altra. Durante la scalata un suo colpo apre una crepa nel ghiaccio, e una lastra si stacca portando alla morte diversi bruti. Lei e Jon restano appesi alla corda, e [[orell|Orell]] comincia a tagliarla. Jon pianta un uncino nel ghiaccio e li salva entrambi. In cima, Ygritte guarda incantata il paesaggio a sud della Barriera, e bacia Jon.',
        en: 'At the foot of the Wall, Ygritte tells [[jon-snow|Jon]] she knows he is still loyal to the Night’s Watch: now they must be loyal to each other. During the climb a blow of hers opens a crack in the ice, and a sheet of it breaks away, carrying several wildlings to their deaths. She and Jon are left hanging from the rope, and [[orell|Orell]] begins to cut it. Jon plants a hook in the ice and saves them both. At the top, Ygritte gazes in awe at the land south of the Wall, and kisses Jon.',
      },
    ),
    inBooks(
      [26, 174],
      { it: 'Il Corno di Joramun', en: 'The Horn of Joramun' },
      {
        it: 'Ygritte scala la Barriera con la banda di [[styr|Styr]] e [[jarl|Jarl]], i cui uomini fanno a gara per arrivare per primi. Molti precipitano, Jarl compreso, ma alcuni raggiungono la cima e calano lunghe scale di corda perché salgano gli altri. [[jon-snow|Jon]] vede che Ygritte ha le lacrime agli occhi. Lei gli spiega che non hanno mai trovato il Corno di Joramun: con quello avrebbero fatto crollare la Barriera senza combattere.',
        en: 'Ygritte climbs the Wall with [[styr|Styr]] and [[jarl|Jarl]]’s band, whose men race to be first to the top. Many fall, Jarl among them, but some reach the top and drop long rope ladders for the others to climb. [[jon-snow|Jon]] sees tears in Ygritte’s eyes. She explains that they never found the Horn of Joramun: with it they could have brought the Wall down without a fight.',
      },
    ),
    onScreen(
      [27, 185],
      { it: 'Se moriamo, moriamo', en: 'If we die, we die' },
      {
        it: 'Dopo la scalata Ygritte marcia con [[jon-snow|Jon]] e la banda di [[tormund|Tormund]] verso Castello Nero. [[orell|Orell]], geloso, le dice che sarebbe un uomo migliore per lei di Jon. Jon prova a convincerla che la causa dei bruti è persa: sei Re oltre la Barriera hanno attaccato il Sud in mille anni, e tutti sono stati respinti. Ygritte non vuole ascoltarlo e gli ricorda che ormai anche lui è uno di loro: se la causa fallisce, fallisce anche lui. Se moriranno, moriranno, ma prima vivranno l’uno nell’altra.',
        en: 'After the climb Ygritte marches with [[jon-snow|Jon]] and [[tormund|Tormund]]’s band towards Castle Black. A jealous [[orell|Orell]] tells her he would be a better man for her than Jon. Jon tries to convince her that the wildlings’ cause is doomed: six Kings-Beyond-the-Wall have attacked the south in a thousand years, and all were driven back. Ygritte will not listen, and points out that he is one of them now: if it fails, so does he. If they die, they die, but first they will live in each other.',
      },
    ),
    onScreen(
      [29, 185],
      { it: 'Una freccia per il vecchio', en: 'An arrow for the old man' },
      {
        it: 'A sud della Barriera la banda attacca la fattoria di un vecchio che alleva cavalli per i Guardiani della notte. Il vecchio fugge, e quando Ygritte prova a colpirlo con una freccia, [[jon-snow|Jon]] la distrae. Ripreso il vecchio, [[orell|Orell]] vuole che sia Jon a ucciderlo, ma Jon non ci riesce, e Ygritte uccide il vecchio con una freccia. [[tormund|Tormund]] ordina di uccidere Jon e trattiene Ygritte quando lei prova ad aiutarlo. Jon uccide Orell e fugge a cavallo, lasciandola indietro.',
        en: 'South of the Wall the band attacks the farm of an old man who breeds horses for the Night’s Watch. The old man flees, and when Ygritte tries to shoot him, [[jon-snow|Jon]] distracts her. Once the old man is caught, [[orell|Orell]] wants Jon to kill him, but Jon cannot, and Ygritte kills the old man with an arrow. [[tormund|Tormund]] orders Jon killed and holds Ygritte back when she tries to help him. Jon kills Orell and rides away, leaving her behind.',
      },
    ),
    inBooks(
      [29, 185],
      { it: 'La gola del vecchio', en: 'The old man’s throat' },
      {
        it: 'A sud della Barriera Ygritte è con i Thenn di [[styr|Styr]] quando arrivano a un villaggio sulle rive di un lago e catturano un vecchio. Styr ordina a [[jon-snow|Jon]] di ucciderlo. Jon esita, e Ygritte taglia la gola al vecchio con il pugnale. Poco dopo un meta-lupo si avventa sui Thenn, e Jon fugge sul cavallo del vecchio. Una freccia lo colpisce al polpaccio mentre si allontana: Jon crede che l’abbia tirata Ygritte.',
        en: 'South of the Wall, Ygritte is with [[styr|Styr]]’s Thenns when they reach a village by a lake and capture an old man. Styr orders [[jon-snow|Jon]] to kill him. Jon balks, and Ygritte slits the old man’s throat with her dagger. Soon after, a direwolf falls on the Thenns, and Jon flees on the old man’s horse. An arrow strikes his calf as he rides away: Jon believes Ygritte shot it.',
      },
    ),
    onScreen(
      [30, 192],
      {
        it: 'Troppa rabbia per il tradimento',
        en: 'Too angry at his betrayal',
      },
      {
        it: 'Ygritte raggiunge [[jon-snow|Jon]] mentre lui si ferma a curarsi le ferite, e lo affronta furiosa, con una freccia incoccata. Jon le dice che la ama ancora, ma che lei doveva sapere che non aveva mai smesso di essere leale ai Guardiani della notte. Anche lei lo ama, ma è troppo arrabbiata per il tradimento di lui: mentre Jon fugge a cavallo lo colpisce con tre frecce, e lo guarda andare via con le lacrime agli occhi.',
        en: 'Ygritte catches up with [[jon-snow|Jon]] as he stops to tend his wounds, and confronts him in fury, an arrow nocked. Jon tells her he still loves her, but that she should have known his loyalty to the Night’s Watch was never gone. She loves him too, but she is too angry at his betrayal: as Jon flees on his horse she shoots him three times, and watches him go with tears in her eyes.',
      },
    ),
    onScreen(
      [38, 199],
      { it: 'Ygritte risparmia Gilly', en: 'Ygritte spares Gilly' },
      {
        it: 'A sud della Barriera [[tormund|Tormund]] rimprovera Ygritte di non aver finito [[jon-snow|Jon]]. Li raggiunge una banda di Thenn che arrostisce carne umana. I predoni di Tormund e i Thenn massacrano un villaggio e mandano un ragazzo a Castello Nero a raccontarlo. Poi piombano su Città della Talpa e uccidono chiunque incontrino. Ygritte trova [[gilly|Gilly]] nascosta con il bambino, le fa cenno di stare zitta e risparmia entrambi.',
        en: 'South of the Wall, [[tormund|Tormund]] chides Ygritte for not finishing off [[jon-snow|Jon]]. A band of Thenns joins them, roasting human flesh. Tormund’s raiders and the Thenns massacre a village and send a boy to Castle Black to tell of it. Then they fall on Mole’s Town and kill everyone in their path. Ygritte finds [[gilly|Gilly]] hiding with her baby, urges Gilly to keep quiet, and leaves them both alive.',
      },
    ),
    onScreen(
      [39, 199],
      { it: 'Una freccia pronta', en: 'An arrow ready' },
      {
        it: 'Accampata a sud di Castello Nero, Ygritte vuole uccidere [[jon-snow|Jon]] con le proprie mani, e avverte che ha una freccia pronta per chiunque altro ci provi. Quando comincia l’attacco tira sui difensori restando al riparo, e uccide [[pypar|Pyp]] con una freccia nel collo. Nel cortile trova Jon, che ha appena ucciso il Magnar dei Thenn, e gli punta contro l’arco. Jon sorride, e Ygritte esita. Un ragazzo del castello la colpisce vicino al cuore. Ygritte muore tra le braccia di Jon, dicendogli che non avrebbero mai dovuto lasciare la grotta.',
        en: 'Camped south of Castle Black, Ygritte wants to kill [[jon-snow|Jon]] herself, and warns that she has an arrow ready for anyone else who tries. When the attack begins she shoots defenders from cover, and kills [[pypar|Pyp]] with an arrow through the neck. In the courtyard she finds Jon, who has just killed the Magnar of the Thenns, and draws on him. Jon smiles, and Ygritte hesitates. A boy of the castle shoots her near the heart. Ygritte dies in Jon’s arms, telling him that they should never have left the cave.',
      },
    ),
    inBooks(
      [39, 199, 'the-stair'],
      { it: 'Fuoco sulla scala', en: 'Fire on the stair' },
      {
        it: 'Ygritte è con i predoni di [[styr|Styr]] quando attaccano Castello Nero da sud. [[jon-snow|Jon]], che tira da un tetto, la tiene sotto tiro ma non riesce a scoccare. [[donal-noye|Donal Noye]] fa saltare i barili sistemati lungo la parte bassa della scala, e la scala e un pezzo della Barriera seppelliscono il Magnar e i suoi uomini. Tra le macerie Jon trova Ygritte, trafitta al petto da un dardo di balestra scoccato da qualcun altro. Ygritte muore tra le braccia di Jon.',
        en: 'Ygritte is with [[styr|Styr]]’s raiders when they attack Castle Black from the south. [[jon-snow|Jon]], shooting from a rooftop, has her in his sights but cannot loose. [[donal-noye|Donal Noye]] sets off the kegs placed along the lower stair, and the stair and a slab of the Wall bury the Magnar and his men. Amid the wreckage Jon finds Ygritte, shot through the chest with a crossbow by someone else. Ygritte dies in Jon’s arms.',
      },
    ),
  ],
  'ebben': [
    inBooks(
      [17, 127],
      { it: 'Metamorfo', en: 'Skinchanger' },
      {
        it: 'Ebben è uno dei ranger che esplorano le montagne con [[qhorin-halfhand|Qhorin il Monco]] e con [[jon-snow|Jon]]. Quando Jon ammette di aver lasciato andare la ragazza dei bruti, Qhorin dice che, se l’avesse voluta morta, l’avrebbe fatta uccidere da Ebben. Una mattina Jon si sveglia da un sogno di giganti e di un’aquila gridando il nome del suo lupo, ed Ebben lo chiama metamorfo. Quando un’aquila comincia a seguirli e il gruppo torna indietro, lo scudiero [[dalbridge|Dalbridge]] resta nel passo.',
        en: 'Ebben is one of the rangers who scout the mountains with [[qhorin-halfhand|Qhorin Halfhand]] and [[jon-snow|Jon]]. When Jon admits that he let the wildling girl go, Qhorin says that, had he wanted her dead, he would have had Ebben kill her. One morning Jon wakes from a dream of giants and an eagle shouting his wolf’s name, and Ebben calls him a skinchanger. When an eagle follows them and the party turns back, Squire [[dalbridge|Dalbridge]] stays behind in the pass.',
      },
    ),
    inBooks(
      [20, 142],
      { it: 'Mandato a est', en: 'Sent east' },
      {
        it: 'Con i bruti alle calcagna, [[qhorin-halfhand|Qhorin]] mandò Ebben verso est con l’ultimo cavallo del gruppo, perché raggiungesse al più presto il lord comandante. Ebben non arrivò mai. Quando i cacciatori del [[lord-of-bones|Lord delle Ossa]] raggiunsero Qhorin e [[jon-snow|Jon]] tra le montagne, portavano con sé la testa di Ebben.',
        en: 'With the wildlings on their trail, [[qhorin-halfhand|Qhorin]] sent Ebben east with the party’s last garron, to reach the Lord Commander with all haste. Ebben never got there. When the hunters of the [[lord-of-bones|Lord of Bones]] overtook Qhorin and [[jon-snow|Jon]] in the mountains, they were carrying Ebben’s head.',
      },
    ),
  ],
  'dalbridge': [
    inBooks(
      [17, 127],
      { it: 'A difesa del passo', en: 'Holding the pass' },
      {
        it: 'Lo scudiero Dalbridge cavalca tra le montagne con [[qhorin-halfhand|Qhorin il Monco]], [[jon-snow|Jon]] ed [[ebben|Ebben]]. Quando un’aquila li spia, Qhorin teme che siano stati visti e torna verso il Pugno, senza accendere fuochi nonostante il freddo. I bruti guadagnano terreno. Nel punto dove erano state uccise le vedette, Dalbridge resta indietro con tutte le frecce del gruppo, per tenere il passo e dare agli altri una possibilità in più.',
        en: 'Squire Dalbridge rides with [[qhorin-halfhand|Qhorin Halfhand]], [[jon-snow|Jon]] and [[ebben|Ebben]] through the mountains. When an eagle spies on them, Qhorin fears they have been seen and turns back for the Fist, without lighting fires in the cold. The wildlings gain on them. At the place where the watchers were killed, Dalbridge stays behind with all of the party’s arrows, to hold the pass and give the others a better chance.',
      },
    ),
  ],
  'lord-of-bones': [
    inBooks(
      [18, 142],
      { it: 'La prova di fedeltà', en: 'Proof of loyalty' },
      {
        it: 'Il Lord delle Ossa guida quattordici cacciatori dei bruti, tra cui [[ygritte|Ygritte]], con otto cani, sulle tracce di [[qhorin-halfhand|Qhorin il Monco]] e di [[jon-snow|Jon]]. Portano con sé la testa di [[ebben|Ebben]]. Quando mettono alle strette i due ranger, il Lord delle Ossa ordina di ucciderli, e Jon si arrende. Per mettersi alla prova, ordina il Lord delle Ossa, Jon deve uccidere Qhorin. Jon lo fa, e i bruti lo accolgono, anche se il Lord delle Ossa ha i suoi dubbi. Bruciano Qhorin su una pira, e il Lord delle Ossa si prende alcune delle ossa annerite.',
        en: 'The Lord of Bones leads fourteen wildling hunters, [[ygritte|Ygritte]] among them, with eight dogs, after [[qhorin-halfhand|Qhorin Halfhand]] and [[jon-snow|Jon]]. They carry the head of [[ebben|Ebben]]. When they corner the two rangers, the Lord of Bones orders them killed, and Jon yields. To prove himself, the Lord of Bones commands, Jon must kill Qhorin. Jon does it, and the wildlings take him in, though the Lord of Bones has his doubts. They burn Qhorin on a pyre, and the Lord of Bones claims some of the charred bones.',
      },
    ),
    // Stage 3 (#1664), the books alone: Jon I (151) and Jon II (159).
    inBooks(
      [21, 151],
      { it: 'Il corvo portato al re', en: 'The crow for the king' },
      {
        it: 'La banda del Lord delle Ossa porta [[jon-snow|Jon Snow]] all’accampamento dei bruti nella valle del Fiumelatte, con [[ygritte|Ygritte]] di guardia al prigioniero. Lungo la strada li incontrano degli esploratori. Nella tenda di [[mance-rayder|Mance Rayder]] il Lord delle Ossa dice di non fidarsi di Jon, ma Ygritte spiega che il corvo è un disertore e che ha ucciso [[qhorin-halfhand|Qhorin il Monco]]. Mance vuole parlare con Jon da solo.',
        en: 'The Lord of Bones’s band brings [[jon-snow|Jon Snow]] to the wildling camp in the valley of the Milkwater, with [[ygritte|Ygritte]] guarding the prisoner. On the way they meet a party of outriders. In [[mance-rayder|Mance Rayder]]’s tent the Lord of Bones says he does not trust Jon, but Ygritte explains that the crow is a deserter who killed [[qhorin-halfhand|Qhorin Halfhand]]. Mance wishes to speak with Jon alone.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'Di nuovo davanti al re', en: 'Before the king again' },
      {
        it: '[[jon-snow|Jon]] e [[ygritte|Ygritte]] hanno lasciato la banda del Lord delle Ossa per quella di [[tormund|Tormund]]. Mentre i bruti di Tormund finiscono una canzone, arriva il Lord delle Ossa: deve portare Jon da [[mance-rayder|Mance]] al Pugno dei Primi Uomini. Lì, mentre Mance interroga Jon sui confratelli che tenevano il Pugno, il Lord delle Ossa e [[styr|Styr]] continuano a diffidare di Jon. Ygritte lo salva dicendo che sono amanti.',
        en: '[[jon-snow|Jon]] and [[ygritte|Ygritte]] have left the Lord of Bones’s band for [[tormund|Tormund]]’s. As Tormund’s wildlings finish a song, the Lord of Bones arrives: he is to take Jon to [[mance-rayder|Mance]] at the Fist of the First Men. There, while Mance questions Jon about the brothers who held the Fist, the Lord of Bones and [[styr|Styr]] still distrust Jon. Ygritte saves him by saying they are lovers.',
      },
    ),
    // A change of the earlier stages (#2083).
    inBooks(
      [39, 213],
      { it: 'Un testimone contro Jon', en: 'A witness against Jon' },
      {
        it: 'Il Lord delle Ossa è ora prigioniero dei Guardiani della notte a Castello Nero. [[janos-slynt|Janos Slynt]] e [[alliser-thorne|ser Alliser Thorne]] fanno portare davanti a loro [[jon-snow|Jon Snow]], lo accusano di essere un voltagabbana e chiamano il Lord delle Ossa a testimoniare che Jon ha ucciso [[qhorin-halfhand|Qhorin il Monco]]. Quando Janos lo deride, il prigioniero risponde che tutti gli uomini temono il Lord delle Ossa, e un cavaliere lo prende a calci finché non tace. Janos fa gettare Jon in una cella di ghiaccio.',
        en: 'The Lord of Bones is now a captive of the Night’s Watch at Castle Black. [[janos-slynt|Janos Slynt]] and [[alliser-thorne|Ser Alliser Thorne]] have [[jon-snow|Jon Snow]] brought before them, accuse him of being a turncloak, and bring out the Lord of Bones to bear witness that Jon killed [[qhorin-halfhand|Qhorin Halfhand]]. When Janos mocks him, the captive answers that all men fear the Lord of Bones, and a knight kicks him until he is silent. Janos has Jon thrown into an ice cell.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [55, 303, 'the-man-in-the-bones'],
      { it: 'Bruciato al posto di un altro', en: 'Burned in another’s place' },
      {
        it: 'L’uomo bruciato nella gabbia a Castello Nero non è [[mance-rayder|Mance Rayder]] ma il Lord delle Ossa. Con un incantesimo [[melisandre|Melisandre]] ha fatto sembrare ciascuno dei due l’altro. Da allora l’uomo con l’armatura di ossa e il rubino al polso è Mance: è Mance che ha provocato [[jon-snow|Jon]] davanti a [[stannis-baratheon|Stannis]] e che lo ha battuto nel cortile. Nelle sue stanze Melisandre scioglie l’incantesimo e mostra a Jon la verità.',
        en: 'The man burned in the cage at Castle Black is not [[mance-rayder|Mance Rayder]] but the Lord of Bones. [[melisandre|Melisandre]] has glamoured the two men so that each looks like the other. Since the burning, the man in the Lord of Bones’s armour of bones, with a ruby on his wrist, has been Mance: it was Mance who taunted [[jon-snow|Jon]] before [[stannis-baratheon|Stannis]] and bested Jon in the yard. In her chambers Melisandre lifts the glamour and shows Jon the truth.',
      },
    ),
  ],
  // His book chapters before the sixth stage (#2498): the books' alone, each
  // at his show gate, 56, or at the later episode that lists its chapter.
  'randyll-tarly': [
    inBooks(
      [56, 96],
      { it: 'Nella tribuna di Renly', en: 'In Renly’s gallery' },
      {
        it: 'A Ponte Amaro lord Randyll Tarly siede con gli altri lord nella tribuna di re [[renly-baratheon|Renly]] e guarda una grande mischia, vinta da [[brienne-of-tarth|Brienne di Tarth]]. Poi [[catelyn-stark|Catelyn Stark]], inviata dal figlio [[robb-stark|Robb]], viene presentata a Renly e non si inginocchia. Randyll osserva che Robb avrebbe dovuto venire lui stesso a rendere omaggio al re. Catelyn replica che suo figlio ha una guerra vera da combattere e non ha tempo per i giochi, e Renly, sorridendo, avverte Randyll che ha trovato pane per i suoi denti.',
        en: 'At Bitterbridge Lord Randyll Tarly sits with the other lords in King [[renly-baratheon|Renly]]’s gallery, watching a great melee that [[brienne-of-tarth|Brienne of Tarth]] wins. Then [[catelyn-stark|Catelyn Stark]] is presented to the king as the envoy of her son [[robb-stark|Robb]], and does not kneel to him. Randyll remarks that Robb ought to have come himself and done homage to the king. Catelyn replies that her son has a real war to fight and no time for games, and Renly, with a grin, tells Randyll that he is outmatched.',
      },
    ),
    inBooks(
      [56, 105],
      { it: 'Il consiglio di guerra', en: 'The council of war' },
      {
        it: 'Dopo il colloquio fallito con [[stannis-baratheon|Stannis]] sotto Capo Tempesta, re [[renly-baratheon|Renly]] riunisce i suoi lord nel padiglione. Lord Mathis Rowan lascerebbe che Stannis assediasse inutilmente il castello, che ha viveri a sufficienza e una guarnigione forte. Randyll Tarly è contrario: se lasciano a Stannis tutte le sue forze, col tempo potrebbe diventare più forte di Renly. Quasi tutti i lord sembrano pensarla come lui, e Renly sceglie la battaglia all’alba. Quando i lord si contendono l’avanguardia, Randyll la reclama per i lunghi anni di servizio: la comandava per i Tyrell prima che quasi tutti gli uomini nella tenda fossero nati. Renly la affida invece a ser [[loras-tyrell|Loras Tyrell]].',
        en: 'After the failed parley with [[stannis-baratheon|Stannis]] below Storm’s End, King [[renly-baratheon|Renly]] gathers his lords in his pavilion. Lord Mathis Rowan would leave Stannis to besiege the castle for nothing, since it has food enough and a strong garrison. Randyll Tarly is against it: if they leave Stannis without losses, he could in time outgrow Renly. Most of the lords appear to share his view, and Renly chooses battle at dawn. When the lords contend for the van, Randyll claims it by long service: he was commanding it for the Tyrells before most of the men in the tent were born. Renly gives it to Ser [[loras-tyrell|Loras Tyrell]] instead.',
      },
    ),
    inBooks(
      [56, 107],
      { it: 'Prima dell’alba', en: 'Before dawn' },
      {
        it: 'Nel padiglione di re [[renly-baratheon|Renly]], mentre [[brienne-of-tarth|Brienne]] veste il re con l’armatura, Randyll Tarly e lord Mathis Rowan studiano l’ordine di battaglia. Rowan vuole muovere prima che faccia giorno, dato che gli uomini sono già al loro posto. Randyll lo appoggia, perché un attacco all’alba darebbe ai loro soldati il sole in faccia, ed è probabilmente per questo che [[stannis-baratheon|Stannis]] ha scelto quell’ora. Renly rifiuta: nessuno dovrà dire che ha vinto con un inganno. Randyll chiede che cosa fare se Stannis si arrende, e Renly e Rowan trovano la domanda divertente. Poi i lord se ne vanno, e Renly riceve [[catelyn-stark|Catelyn]].',
        en: 'In King [[renly-baratheon|Renly]]’s pavilion, while [[brienne-of-tarth|Brienne]] buckles the king into his armour, Randyll Tarly and Lord Mathis Rowan go over the order of battle. Rowan wants to move before daybreak, since the men are already in place. Randyll backs him, because an attack at daybreak would put the sun in their soldiers’ eyes, which is probably why [[stannis-baratheon|Stannis]] picked that hour. Renly refuses: no one will say his victory came by a trick. Randyll asks what they should do if Stannis surrenders, and Renly and Rowan find the question funny. Then the lords leave, and Renly hears [[catelyn-stark|Catelyn]].',
      },
    ),
    inBooks(
      [56, 240],
      { it: 'La giustizia di Maidenpool', en: 'Justice at Maidenpool' },
      {
        it: 'Lord Randyll Tarly comanda a Maidenpool, e sotto il suo pugno di ferro la città è stata in gran parte ricostruita. [[hyle-hunt|Ser Hyle Hunt]] conduce da lui [[brienne-of-tarth|Brienne di Tarth]] al mercato del pesce, dove Randyll sta emettendo sentenze severe. Randyll le chiede se ha ucciso [[renly-baratheon|Renly]], e dice che dovrebbe rimandarla a casa, a Tarth. Brienne gli mostra il mandato a nome del re che le ha dato [[jaime-lannister|Jaime]] e spiega che sta cercando [[sansa-stark|Sansa]]. Sansa non è a Maidenpool, risponde Randyll, né nella Valle, perché lady [[lysa-arryn|Lysa Arryn]] è morta. Più tardi Brienne ricorda Alto Giardino: Randyll seppe dal figlio di una scommessa che alcuni giovani cavalieri avevano fatto su di lei, e vi mise fine, ma le disse che la colpa era sua, perché un accampamento di soldati non è posto per una giovane donna.',
        en: 'Lord Randyll Tarly is in command at Maidenpool, and under his hard rule most of the town has been built again. [[hyle-hunt|Ser Hyle Hunt]] takes [[brienne-of-tarth|Brienne of Tarth]] to him at the fishmarket, where Randyll is handing out stern sentences. Randyll asks her whether she killed [[renly-baratheon|Renly]], and says the right thing would be to send her home to Tarth. Brienne shows him the writ in the king’s name that [[jaime-lannister|Jaime]] gave her and explains that she is looking for [[sansa-stark|Sansa]]. Sansa is not in Maidenpool, Randyll answers, nor in the Vale, since Lady [[lysa-arryn|Lysa Arryn]] is dead. Later Brienne remembers Highgarden: Randyll heard from his son about a wager some young knights had made over her and stopped it, but blamed Brienne: a camp of soldiers, he told her, is no place for a young woman.',
      },
    ),
    inBooks(
      [57, 251],
      { it: 'Un nuovo avvertimento', en: 'A second warning' },
      {
        it: 'Tornato a Maidenpool, [[hyle-hunt|Hyle Hunt]] riferisce a lord Randyll Tarly che [[brienne-of-tarth|Brienne]] ha ucciso tre dei Bravi Camerati. Randyll dice di nuovo a Brienne di smettere di fingersi un cavaliere, ma lei si rifiuta di abbandonare la ricerca di [[sansa-stark|Sansa]]. Il mattino dopo Hyle rivela a Brienne che la banda di [[beric-dondarrion|Beric Dondarrion]] non ha preso parte alla scorreria a Saltpans. A far credere il contrario è stato Randyll, che ha sparso la voce per aizzare il popolo contro Beric. E Hyle non è più al servizio di lord Tarly.',
        en: 'Back in Maidenpool, [[hyle-hunt|Hyle Hunt]] reports to Lord Randyll Tarly that [[brienne-of-tarth|Brienne]] has killed three of the Brave Companions. Randyll tells Brienne again to stop pretending to be a knight, but she refuses to abandon her search for [[sansa-stark|Sansa]]. The next morning Hyle tells Brienne that [[beric-dondarrion|Beric Dondarrion]]’s band took no part in the Saltpans raid. The story that it did is a rumour Randyll spread to turn the smallfolk against Beric. Hyle is also no longer in Lord Tarly’s service.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [56, 344],
      { it: 'Cena a Collina del Corno', en: 'Dinner at Horn Hill' },
      {
        it: 'Lord Randyll Tarly si siede a cena a Collina del Corno con la famiglia, con il figlio [[samwell-tarly|Sam]], tornato a casa dalla Barriera, e con [[gilly|Gilly]], venuta con Sam e con il proprio bambino. Sam dice di voler diventare maestro. Randyll deride il peso di Sam e i suoi racconti di caccia e di battaglia. Quando Gilly, per difendere Sam, si lascia sfuggire di essere una bruta, Randyll mostra il proprio disprezzo per i bruti e per il figlio, e la madre di Sam esce furiosa, portando Gilly con sé. Randyll accetta che Gilly lavori nelle cucine e che il bambino cresca come bastardo di Sam, ma per Sam quella sarà l’ultima notte a Collina del Corno. Quella notte Sam se ne va con Gilly e il bambino, portando via la spada d’acciaio di Valyria di Randyll.',
        en: 'Lord Randyll Tarly sits down to dinner at Horn Hill with his family, his son [[samwell-tarly|Sam]], home from the Wall, and [[gilly|Gilly]], who has come with Sam and her son. Sam says he means to become a maester. Randyll mocks Sam’s weight and his claims to have hunted and fought. When Gilly, defending Sam, lets slip that she is a wildling, Randyll shows his scorn for wildlings and for his son, and Sam’s mother storms out, taking Gilly with her. Randyll agrees that Gilly may work in the kitchens and the boy be raised as Sam’s bastard, but this is to be Sam’s last night at Horn Hill. That night Sam leaves with Gilly and the boy, taking Randyll’s Valyrian steel sword.',
      },
    ),
    inBooks(
      [60, 344],
      { it: 'Il maestro delle leggi', en: 'The master of laws' },
      {
        it: 'Come maestro delle leggi, lord Randyll Tarly siede nel concilio ristretto del lord reggente, [[kevan-lannister|Kevan Lannister]], accanto a [[mace-tyrell|Mace Tyrell]], ora Primo Cavaliere del re. Mace e Randyll hanno entrambi portato i loro eserciti ad Approdo del Re. Mentre un esercito di mercenari marcia su Capo Tempesta, i due lord sono riluttanti ad affrontare i mercenari prima del processo di [[margaery-tyrell|Margaery]], e Kevan li rimprovera entrambi. Quando Kevan annuncia che [[cersei-lannister|Cersei]] ha scelto il processo per combattimento, con ser [[robert-strong|Robert Strong]] come campione, Randyll esprime con Mace profondi dubbi su quel cavaliere. Poi il concilio si aggiorna a cinque giorni dopo.',
        en: 'As master of laws, Lord Randyll Tarly sits on the small council of the Lord Regent, [[kevan-lannister|Kevan Lannister]], beside [[mace-tyrell|Mace Tyrell]], now Hand of the King. Mace and Randyll have both brought armies to King’s Landing. With a host of sellswords marching on Storm’s End, the two lords are reluctant to move against the sellswords before [[margaery-tyrell|Margaery]]’s trial, and Kevan chides them both. When Kevan announces that [[cersei-lannister|Cersei]] has chosen trial by combat, with Ser [[robert-strong|Robert Strong]] as her champion, Randyll joins Mace in voicing deep misgivings about the knight. The council then adjourns for five days.',
      },
    ),
    // The war in the south (#2770).
    onScreen(
      [62, 344, 'faith-with-the-tyrells'],
      { it: 'La fedeltà ai Tyrell', en: 'Faith with the Tyrells' },
      {
        it: 'Lord Randyll Tarly arriva ad Approdo del Re con il figlio [[dickon-tarly|Dickon]], tra i lord dell’Altopiano che [[cersei-lannister|Cersei]] convoca nella sala del trono. La regina chiede loro di restare fedeli al Trono di Spade e di non seguire Casa Tyrell dalla parte di [[daenerys-targaryen|Daenerys]]. Randyll fa notare che Daenerys ha tre draghi, e [[qyburn|Qyburn]] risponde che ci sta lavorando. Poi [[jaime-lannister|Jaime]] sbaglia il nome di Dickon e chiede a Randyll un colloquio in privato. Jaime vuole Randyll come proprio generale. Randyll non vuole rompere il giuramento fatto a [[olenna-tyrell|Olenna]], e non si fida dei Lannister dopo le Nozze Rosse. Jaime gli ricorda che Randyll ha giurato anche al trono, contrappone Cersei a una regina straniera con eserciti stranieri e promette a Randyll il titolo di Protettore del Sud.',
        en: 'Lord Randyll Tarly comes to King’s Landing with his son [[dickon-tarly|Dickon]], among the lords of the Reach whom [[cersei-lannister|Cersei]] summons to the throne room. The queen asks them to stay loyal to the Iron Throne rather than follow House Tyrell over to [[daenerys-targaryen|Daenerys]]. Randyll points out that Daenerys has three dragons, and [[qyburn|Qyburn]] answers that he is working on it. Afterwards [[jaime-lannister|Jaime]] gets Dickon’s name wrong and asks Randyll for a word alone. Jaime wants Randyll as his general. Randyll will not break his oath to [[olenna-tyrell|Olenna]], and distrusts the Lannisters after the Red Wedding. Jaime points out that Randyll also swore to the Iron Throne, sets Cersei against a foreign queen with foreign armies, and promises to have Randyll made Warden of the South.',
      },
    ),
    onScreen(
      [63, 344, 'against-highgarden'],
      { it: 'Contro Alto Giardino', en: 'Against Highgarden' },
      {
        it: 'Randyll ha rotto il giuramento ai Tyrell e si è schierato con i Lannister. Con [[jaime-lannister|Jaime]] e [[bronn|Bronn]] guida l’esercito Lannister contro Alto Giardino, con il figlio [[dickon-tarly|Dickon]] al suo fianco, mentre [[olenna-tyrell|Olenna]] guarda arrivare l’esercito da un balcone. La battaglia è rapida, e i soldati dei Tyrell vengono massacrati. Cade Alto Giardino, la sede degli antichi signori di Randyll.',
        en: 'Randyll has broken his oath to the Tyrells and gone over to the Lannisters. With [[jaime-lannister|Jaime]] and [[bronn|Bronn]] he leads the Lannister army against Highgarden, his son [[dickon-tarly|Dickon]] at his side, while [[olenna-tyrell|Olenna]] watches it come from a balcony. The battle is swift, and the Tyrell soldiers are slaughtered. Highgarden, the seat of Randyll’s former liege lords, falls.',
      },
    ),
    onScreen(
      [64, 344],
      { it: 'I carri e il fiume', en: 'The wagons and the river' },
      {
        it: 'Ad Alto Giardino Randyll e il figlio [[dickon-tarly|Dickon]] svuotano i granai dei Tyrell e ammassano il raccolto, con l’aiuto di [[bronn|Bronn]]. Durante la marcia Randyll riferisce a [[jaime-lannister|Jaime]] che l’oro dei Tyrell è arrivato ad Approdo del Re, e che i carri del grano devono passare il fiume in fretta, perché l’esercito diviso tra le due sponde è esposto. Randyll vorrebbe frustare chi resta indietro; Jaime preferisce prima avvertirli. Poi i dothraki caricano, e [[drogon|Drogon]] esce dalle nuvole con [[daenerys-targaryen|Daenerys]] in groppa. Randyll e Jaime radunano i soldati Lannister e Tarly, e la loro linea regge per un po’, ma il fuoco del drago e i cavalieri dothraki la spezzano.',
        en: 'At Highgarden, Randyll and his son [[dickon-tarly|Dickon]] empty the Tyrell granaries and gather in the harvest, with [[bronn|Bronn]] to help. On the march Randyll tells [[jaime-lannister|Jaime]] that the Tyrell gold has reached King’s Landing, and that the grain wagons must cross the river quickly, since the army is exposed while it is split between the banks. Randyll would flog the stragglers; Jaime would warn them first. Then the Dothraki charge, and [[drogon|Drogon]] comes out of the clouds with [[daenerys-targaryen|Daenerys]] on his back. Randyll and Jaime rally the Lannister and Tarly soldiers, and their line holds for a time, but the dragon’s fire and the horsemen break it.',
      },
    ),
    onScreen(
      [65, 344, 'fire-for-the-tarlys'],
      { it: 'Non è la sua regina', en: 'Not his queen' },
      {
        it: 'Randyll è tra i prigionieri portati davanti a [[daenerys-targaryen|Daenerys]] dopo la battaglia. La regina offre loro di piegare il ginocchio o morire, e quando [[drogon|Drogon]] ruggisce quasi tutti si inginocchiano. Randyll no: ha già una regina. [[tyrion-lannister|Tyrion]] gli fa notare che Randyll ha scelto [[cersei-lannister|Cersei]] solo di recente, e Randyll chiama Tyrion parricida al servizio di un’invasora straniera. Tyrion propone la Barriera, ma Randyll risponde che Daenerys non è la sua regina e non può mandarcelo. Il figlio [[dickon-tarly|Dickon]] vuole morire con il padre, e Randyll, inorridito, cerca di zittire il ragazzo, poi annuisce quando Tyrion esorta Dickon a inginocchiarsi. Dickon rifiuta. Daenerys non vuole saperne delle celle, e Randyll prende per mano il figlio mentre Drogon li brucia.',
        en: 'Randyll is among the prisoners brought before [[daenerys-targaryen|Daenerys]] after the battle. She offers them the knee or death, and when [[drogon|Drogon]] roars, most of the men kneel. Randyll does not: he already has a queen. [[tyrion-lannister|Tyrion]] points out that Randyll chose [[cersei-lannister|Cersei]] only lately, and Randyll calls Tyrion a kinslayer who serves a foreign invader. Tyrion proposes the Wall, but Randyll answers that Daenerys is not his queen and cannot send him there. His son [[dickon-tarly|Dickon]] insists on dying with his father, and Randyll, horrified, tries to silence the boy, then nods when Tyrion urges Dickon to kneel. Dickon refuses. Daenerys will not hear of the cells, and Randyll takes his son’s hand as Drogon burns them.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
