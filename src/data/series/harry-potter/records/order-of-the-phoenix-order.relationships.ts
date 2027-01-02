import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the Order and the people around it.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixOrderLinks = {
  // piers-polkiss
  piersPolkissDudley: {
    character: 'dudley-dursley',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Piers is Dudley’s best friend. He goes along on the birthday trip to the zoo.',
      it: 'Piers è il migliore amico di Dudley. Va con lui alla gita allo zoo per il compleanno.',
    },
  },
  piersPolkissHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he bullies', it: 'Ragazzo che tormenta' },
    summary: {
      en: 'Piers is always ready to help when Dudley goes after Harry.',
      it: 'Piers è sempre pronto ad aiutare Dudley quando se la prende con Harry.',
    },
  },
  piersPolkissSnake: {
    character: 'harry-potter',
    type: { en: 'Boy he tells on', it: 'Ragazzo che denuncia' },
    summary: {
      en: 'After the zoo Piers tells the Dursleys that Harry was talking to the snake. Harry is punished for it.',
      it: 'Dopo lo zoo Piers racconta ai Dursley che Harry parlava con il serpente. Harry finisce in castigo.',
    },
  },
  piersPolkissMother: {
    character: 'mrs-polkiss',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Piers is brought to the Dursleys’ door by his mother on Dudley’s birthday.',
      it: 'Piers arriva alla porta dei Dursley con sua madre il giorno del compleanno di Dudley.',
    },
  },
  piersPolkissGang: {
    character: 'dudley-dursley',
    type: { en: 'Leader of his gang', it: 'Capo della sua banda' },
    summary: {
      en: 'Piers is still in Dudley’s gang. They spend the summer hanging about the play park.',
      it: 'Piers è ancora nella banda di Dudley. Passano l’estate a bighellonare al parco giochi.',
    },
  },
  piersPolkissPark: {
    character: 'harry-potter',
    type: { en: 'Dudley’s cousin', it: 'Cugino di Dudley' },
    summary: {
      en: 'Harry comes across Piers and the rest of the gang at the park, on the evening he and Dudley are attacked.',
      it: 'Harry incontra Piers e il resto della banda al parco, la sera in cui lui e Dudley vengono aggrediti.',
    },
  },
  piersPolkissMark: {
    character: 'mark-evans',
    type: {
      en: 'Boy his gang beats up',
      it: 'Ragazzino picchiato dalla sua banda',
    },
    summary: {
      en: 'Mark Evans is only ten. Dudley and his gang beat him up.',
      it: 'Mark Evans ha solo dieci anni. Dudley e la sua banda lo picchiano.',
    },
  },
  // mrs-polkiss
  mrsPolkissPiers: {
    character: 'piers-polkiss',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mrs Polkiss brings Piers to the Dursleys’ house for Dudley’s birthday trip.',
      it: 'La Signora Polkiss porta Piers a casa dei Dursley per la gita di compleanno di Dudley.',
    },
  },
  mrsPolkissDudley: {
    character: 'dudley-dursley',
    type: { en: 'Her son’s best friend', it: 'Migliore amico del figlio' },
    summary: {
      en: 'Mrs Polkiss walks in just as Dudley is pretending to cry. He stops at once.',
      it: 'La Signora Polkiss arriva proprio mentre Dudley finge di piangere. Lui smette subito.',
    },
  },
  mrsPolkissTea: {
    character: 'dudley-dursley',
    type: {
      en: 'Boy who uses her name as an excuse',
      it: 'Ragazzo che la usa come scusa',
    },
    summary: {
      en: 'Dudley tells his mother he has tea at the Polkisses’. In truth he is out with his gang.',
      it: 'Dudley dice a sua madre che prende il tè dai Polkiss. In realtà è in giro con la sua banda.',
    },
  },
  mrsPolkissPetunia: {
    character: 'petunia-dursley',
    type: {
      en: 'Mother of her son’s friend',
      it: 'Madre dell’amico del figlio',
    },
    summary: {
      en: 'Petunia believes that Dudley spends his evenings at tea with families like the Polkisses.',
      it: 'Petunia crede che Dudley passi le serate a prendere il tè da famiglie come i Polkiss.',
    },
  },
  mrsPolkissVernon: {
    character: 'vernon-dursley',
    type: {
      en: 'Father who blames her cooking',
      it: 'Padre che dà la colpa alla sua cucina',
    },
    summary: {
      en: 'Dudley comes home sick after the attack. Vernon wonders what Mrs Polkiss gave him to eat.',
      it: 'Dudley torna a casa e sta male dopo l’aggressione. Vernon si chiede che cosa gli abbia dato da mangiare la Signora Polkiss.',
    },
  },
  // mr-tibbles
  mrTibblesFigg: {
    character: 'mrs-figg',
    type: { en: 'Owner', it: 'Padrona' },
    summary: {
      en: 'Mr Tibbles is one of Mrs Figg’s cats. She keeps photographs of all of them.',
      it: 'Mr Tibbles è uno dei gatti della Signora Figg. Lei conserva le fotografie di tutti.',
    },
  },
  mrTibblesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who has to look at his photos',
      it: 'Ragazzo costretto a guardare le sue foto',
    },
    summary: {
      en: 'When Harry is left with Mrs Figg, she makes him look at pictures of Mr Tibbles and her other cats.',
      it: 'Quando Harry resta dalla Signora Figg, lei gli fa guardare le foto di Mr Tibbles e degli altri gatti.',
    },
  },
  mrTibblesWarning: {
    character: 'mrs-figg',
    type: { en: 'Owner he warns', it: 'Padrona che avverte' },
    summary: {
      en: 'Mrs Figg has Mr Tibbles keep watch. He comes to warn her, and she hurries out to Harry.',
      it: 'La Signora Figg mette Mr Tibbles di guardia. Lui corre ad avvertirla, e lei si precipita da Harry.',
    },
  },
  mrTibblesWatch: {
    character: 'harry-potter',
    type: { en: 'Boy he keeps an eye on', it: 'Ragazzo che tiene d’occhio' },
    summary: {
      en: 'Harry has no idea that one of Mrs Figg’s cats is on watch the night the Dementors come.',
      it: 'Harry non immagina che uno dei gatti della Signora Figg sia di guardia la notte in cui arrivano i Dissennatori.',
    },
  },
  mrTibblesMundungus: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Guard who leaves his post',
      it: 'Guardiano che lascia il suo posto',
    },
    summary: {
      en: 'Mundungus goes off to buy stolen cauldrons when he should be watching Harry. Mr Tibbles is still on watch.',
      it: 'Mundungus se ne va a comprare calderoni rubati quando dovrebbe sorvegliare Harry. Mr Tibbles invece è ancora di guardia.',
    },
  },
  // gordon
  gordonDudley: {
    character: 'dudley-dursley',
    type: { en: 'Leader of his gang', it: 'Capo della sua banda' },
    summary: {
      en: 'Gordon is one of the boys who follow Dudley around.',
      it: 'Gordon è uno dei ragazzi che vanno sempre dietro a Dudley.',
    },
  },
  gordonHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy his gang hunts',
      it: 'Ragazzo a cui la sua banda dà la caccia',
    },
    summary: {
      en: 'Gordon joins in when Dudley’s gang chases Harry.',
      it: 'Gordon partecipa quando la banda di Dudley insegue Harry.',
    },
  },
  gordonInvite: {
    character: 'dudley-dursley',
    type: { en: 'Leader of his gang', it: 'Capo della sua banda' },
    summary: {
      en: 'Gordon’s parents are going out, so he invites Dudley and the others to his house.',
      it: 'I genitori di Gordon escono, così lui invita a casa sua Dudley e gli altri.',
    },
  },
  gordonMark: {
    character: 'mark-evans',
    type: {
      en: 'Boy his gang beats up',
      it: 'Ragazzino picchiato dalla sua banda',
    },
    summary: {
      en: 'Mark Evans is only ten. Dudley and his gang beat him up.',
      it: 'Mark Evans ha solo dieci anni. Dudley e la sua banda lo picchiano.',
    },
  },
  // malcolm
  malcolmDudley: {
    character: 'dudley-dursley',
    type: { en: 'Leader of his gang', it: 'Capo della sua banda' },
    summary: {
      en: 'Malcolm is one of the boys who follow Dudley around.',
      it: 'Malcolm è uno dei ragazzi che vanno sempre dietro a Dudley.',
    },
  },
  malcolmGangHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy his gang hunts',
      it: 'Ragazzo a cui la sua banda dà la caccia',
    },
    summary: {
      en: 'Malcolm joins in when Dudley’s gang chases Harry.',
      it: 'Malcolm partecipa quando la banda di Dudley insegue Harry.',
    },
  },
  malcolmSummer: {
    character: 'dudley-dursley',
    type: { en: 'Leader of his gang', it: 'Capo della sua banda' },
    summary: {
      en: 'Malcolm is still in Dudley’s gang. They hang about the play park on summer evenings.',
      it: 'Malcolm è ancora nella banda di Dudley. Le sere d’estate bighellonano al parco giochi.',
    },
  },
  malcolmPark: {
    character: 'harry-potter',
    type: { en: 'Dudley’s cousin', it: 'Cugino di Dudley' },
    summary: {
      en: 'Harry comes across Malcolm and the rest of the gang at the park, on the evening he and Dudley are attacked.',
      it: 'Harry incontra Malcolm e il resto della banda al parco, la sera in cui lui e Dudley vengono aggrediti.',
    },
  },
  malcolmMark: {
    character: 'mark-evans',
    type: {
      en: 'Boy his gang beats up',
      it: 'Ragazzino picchiato dalla sua banda',
    },
    summary: {
      en: 'Mark Evans is only ten. Dudley and his gang beat him up.',
      it: 'Mark Evans ha solo dieci anni. Dudley e la sua banda lo picchiano.',
    },
  },
  // dennis
  dennisDudley: {
    character: 'dudley-dursley',
    type: { en: 'Leader of his gang', it: 'Capo della sua banda' },
    summary: {
      en: 'Dennis is one of the boys who follow Dudley around.',
      it: 'Dennis è uno dei ragazzi che vanno sempre dietro a Dudley.',
    },
  },
  dennisGangHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy his gang hunts',
      it: 'Ragazzo a cui la sua banda dà la caccia',
    },
    summary: {
      en: 'Dennis joins in when Dudley’s gang chases Harry.',
      it: 'Dennis partecipa quando la banda di Dudley insegue Harry.',
    },
  },
  dennisMark: {
    character: 'mark-evans',
    type: {
      en: 'Boy his gang beats up',
      it: 'Ragazzino picchiato dalla sua banda',
    },
    summary: {
      en: 'Mark Evans is only ten. Dudley and his gang beat him up.',
      it: 'Mark Evans ha solo dieci anni. Dudley e la sua banda lo picchiano.',
    },
  },
  // bungy
  bungyMary: {
    character: 'mary-dorkins',
    type: {
      en: 'Reporter who covers his story',
      it: 'Giornalista che racconta la sua storia',
    },
    summary: {
      en: 'Bungy is a budgie that has learned to water-ski. Mary Dorkins goes to Barnsley to report on it.',
      it: 'Bungy è un pappagallino che ha imparato a fare sci nautico. Mary Dorkins va a Barnsley a raccontarlo.',
    },
  },
  bungyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who hears of him on the news',
      it: 'Ragazzo che lo sente al telegiornale',
    },
    summary: {
      en: 'Harry listens to the news for some sign of Voldemort. He hears about a budgie on water-skis instead.',
      it: 'Harry ascolta il telegiornale in cerca di un segno di Voldemort. Sente invece parlare di un pappagallino sugli sci d’acqua.',
    },
  },
  // mary-dorkins
  maryDorkinsBungy: {
    character: 'bungy',
    type: { en: 'Budgie in her report', it: 'Pappagallino del suo servizio' },
    summary: {
      en: 'Mary Dorkins reports from Barnsley on Bungy, a budgie that can water-ski.',
      it: 'Mary Dorkins fa un servizio da Barnsley su Bungy, un pappagallino che sa fare sci nautico.',
    },
  },
  maryDorkinsHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy listening outside the window',
      it: 'Ragazzo che ascolta fuori dalla finestra',
    },
    summary: {
      en: 'Harry hides under the window to hear the news. Mary Dorkins’s report is part of it.',
      it: 'Harry si nasconde sotto la finestra per sentire il telegiornale. C’è anche il servizio di Mary Dorkins.',
    },
  },
  // mark-evans
  markEvansDudley: {
    character: 'dudley-dursley',
    type: { en: 'Boy who beats him up', it: 'Ragazzo che lo picchia' },
    summary: {
      en: 'Dudley and his gang beat up Mark Evans. Dudley says that Mark cheeked him.',
      it: 'Dudley e la sua banda picchiano Mark Evans. Dudley dice che Mark gli ha risposto male.',
    },
  },
  markEvansHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who takes his side',
      it: 'Ragazzo che prende le sue parti',
    },
    summary: {
      en: 'Harry throws it in Dudley’s face that Mark is only ten years old.',
      it: 'Harry rinfaccia a Dudley che Mark ha solo dieci anni.',
    },
  },
  // mr-prentice
  mrPrenticeFigg: {
    character: 'mrs-figg',
    type: { en: 'Neighbour', it: 'Vicina di casa' },
    summary: {
      en: 'Mr Prentice comes along Wisteria Walk while Mrs Figg is taking the boys home. She tells Harry not to put his wand away.',
      it: 'Il Signor Prentice passa mentre la Signora Figg riporta a casa i ragazzi. Lei dice a Harry di non mettere via la bacchetta.',
    },
  },
  mrPrenticeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who lives nearby', it: 'Ragazzo che abita lì vicino' },
    summary: {
      en: 'Harry tries to hide his wand when he sees Mr Prentice. Mrs Figg fears another attack more than a Muggle’s eyes.',
      it: 'Harry vuole nascondere la bacchetta quando vede il Signor Prentice. La Signora Figg teme più un altro attacco che gli occhi di un Babbano.',
    },
  },
  // hermes
  hermesPercy: {
    character: 'percy-weasley',
    type: { en: 'Owner', it: 'Padrone' },
    summary: {
      en: 'Hermes is Percy’s owl. He got it when he became a prefect.',
      it: 'Hermes è il gufo di Percy. Lo ha ricevuto quando è diventato prefetto.',
    },
  },
  hermesArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Percy’s father, who bought the owl',
      it: 'Padre di Percy, che ha comprato il gufo',
    },
    summary: {
      en: 'Mr Weasley bought Hermes for Percy as a reward.',
      it: 'Il signor Weasley ha comprato Hermes per Percy come premio.',
    },
  },
  hermesRon: {
    character: 'ron-weasley',
    type: {
      en: 'Percy’s brother, who gets a letter',
      it: 'Fratello di Percy, che riceve una lettera',
    },
    summary: {
      en: 'Hermes brings Ron a letter from Percy. It tells him to keep away from Harry, and Ron tears it up.',
      it: 'Hermes porta a Ron una lettera di Percy. Gli consiglia di stare lontano da Harry, e Ron la strappa.',
    },
  },
  // dedalus-diggle
  dedalusDiggleMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Witch who thinks he has little sense',
      it: 'Strega che lo trova poco giudizioso',
    },
    summary: {
      en: 'Stars shower down over Kent. Professor McGonagall is sure it is Dedalus Diggle’s doing, and she is not pleased.',
      it: 'Una pioggia di stelle cade sul Kent. La professoressa McGranitt è sicura che sia opera di Dedalus Lux, e non è contenta.',
    },
  },
  dedalusDiggleHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he is thrilled to meet',
      it: 'Ragazzo che è felicissimo di conoscere',
    },
    summary: {
      en: 'Dedalus meets Harry in the Leaky Cauldron. He is overjoyed to shake his hand.',
      it: 'Dedalus incontra Harry al Paiolo Magico. È felicissimo di stringergli la mano.',
    },
  },
  dedalusDiggleGuard: {
    character: 'harry-potter',
    type: { en: 'Boy he comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Dedalus once bowed to Harry in a shop. Years later he is in the guard that takes him away from Privet Drive.',
      it: 'Una volta Dedalus si è inchinato davanti a Harry in un negozio. Anni dopo è nella scorta che lo porta via da Privet Drive.',
    },
  },
  dedalusDiggleMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of his guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Dedalus flies to London in the guard that Moody leads.',
      it: 'Dedalus vola fino a Londra nella scorta guidata da Moody.',
    },
  },
  dedalusDigglePhoto: {
    character: 'alastor-moody',
    type: {
      en: 'Comrade from the first Order',
      it: 'Compagno del primo Ordine',
    },
    summary: {
      en: 'Moody has an old photograph of the first Order of the Phoenix. Dedalus is in it.',
      it: 'Moody ha una vecchia fotografia del primo Ordine della Fenice. C’è anche Dedalus.',
    },
  },
  // elphias-doge
  elphiasDogeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Elphias Doge is in the guard that takes Harry from Privet Drive to London.',
      it: 'Elphias Doge è nella scorta che porta Harry da Privet Drive a Londra.',
    },
  },
  elphiasDogeMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of his guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Elphias Doge flies in the guard that Moody leads.',
      it: 'Elphias Doge vola nella scorta guidata da Moody.',
    },
  },
  elphiasDogePhoto: {
    character: 'alastor-moody',
    type: {
      en: 'Comrade from the first Order',
      it: 'Compagno del primo Ordine',
    },
    summary: {
      en: 'Moody shows Harry an old photograph of the first Order. Elphias Doge is in it, in a silly hat.',
      it: 'Moody mostra a Harry una vecchia fotografia del primo Ordine. C’è anche Elphias Doge, con un cappello ridicolo.',
    },
  },
  // emmeline-vance
  emmelineVanceHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Emmeline Vance is in the guard that takes Harry from Privet Drive to London.',
      it: 'Emmeline Vance è nella scorta che porta Harry da Privet Drive a Londra.',
    },
  },
  emmelineVanceMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of her guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Emmeline Vance flies in the guard that Moody leads.',
      it: 'Emmeline Vance vola nella scorta guidata da Moody.',
    },
  },
  emmelineVancePhoto: {
    character: 'alastor-moody',
    type: {
      en: 'Comrade from the first Order',
      it: 'Compagno del primo Ordine',
    },
    summary: {
      en: 'Moody shows Harry an old photograph of the first Order. Emmeline Vance is in it.',
      it: 'Moody mostra a Harry una vecchia fotografia del primo Ordine. C’è anche Emmeline Vance.',
    },
  },
  // sturgis-podmore
  sturgisPodmoreHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Sturgis is in the guard that fetches Harry. He winks at him when Lupin says his name.',
      it: 'Sturgis è nella scorta che viene a prendere Harry. Gli fa l’occhiolino quando Lupin dice il suo nome.',
    },
  },
  sturgisPodmoreKingsley: {
    character: 'kingsley-shacklebolt',
    type: { en: 'Wizard of the same guard', it: 'Mago della stessa scorta' },
    summary: {
      en: 'Sturgis and Kingsley study the microwave in the Dursleys’ kitchen.',
      it: 'Sturgis e Kingsley studiano il microonde nella cucina dei Dursley.',
    },
  },
  sturgisPodmoreMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of his guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Sturgis flies to London in the guard that Moody leads.',
      it: 'Sturgis vola fino a Londra nella scorta guidata da Moody.',
    },
  },
  sturgisPodmoreCloak: {
    character: 'alastor-moody',
    type: { en: 'Auror who is cross with him', it: 'Auror arrabbiato con lui' },
    summary: {
      en: 'Sturgis has borrowed Moody’s best Invisibility Cloak. He does not turn up to guard Harry, and Moody is furious.',
      it: 'Sturgis ha in prestito il miglior Mantello dell’Invisibilità di Moody. Non si presenta alla scorta di Harry, e Moody è furioso.',
    },
  },
  sturgisPodmoreMunch: {
    character: 'eric-munch',
    type: { en: 'Watchman who catches him', it: 'Guardiano che lo sorprende' },
    summary: {
      en: 'Munch finds Sturgis trying to get through a door at the Ministry at night. Sturgis gets six months in Azkaban.',
      it: 'Munch sorprende Sturgis di notte mentre cerca di forzare una porta al Ministero. Sturgis è condannato a sei mesi ad Azkaban.',
    },
  },
  sturgisPodmoreLucius: {
    character: 'lucius-malfoy',
    type: {
      en: 'Death Eater who put him under a curse',
      it: 'Mangiamorte che lo ha stregato',
    },
    summary: {
      en: 'Lucius Malfoy put Sturgis under the Imperius Curse. That is why he tried to get through the door.',
      it: 'Lucius Malfoy ha colpito Sturgis con la Maledizione Imperius. Per questo ha cercato di passare dalla porta.',
    },
  },
  // hestia-jones
  hestiaJonesHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Hestia is in the guard that fetches Harry. She waves to him from beside the toaster.',
      it: 'Hestia è nella scorta che viene a prendere Harry. Lo saluta con la mano da vicino al tostapane.',
    },
  },
  hestiaJonesMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of her guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Hestia flies to London in the guard that Moody leads.',
      it: 'Hestia vola fino a Londra nella scorta guidata da Moody.',
    },
  },
  // will
  willMundungus: {
    character: 'mundungus-fletcher',
    type: { en: 'Thief who tricks him', it: 'Ladro che lo inganna' },
    summary: {
      en: 'Mundungus steals Will’s toads. Then he sells them back to him at a high price, and Will suspects nothing.',
      it: 'Mundungus ruba i rospi di Will. Poi glieli rivende a caro prezzo, e Will non sospetta nulla.',
    },
  },
  willWarty: {
    character: 'warty-harris',
    type: { en: 'Wizard he stole from', it: 'Mago che ha derubato' },
    summary: {
      en: 'The toads were never really Will’s. He had taken them from Warty Harris.',
      it: 'I rospi non erano davvero di Will. Li aveva presi a Warty Harris.',
    },
  },
  // warty-harris
  wartyHarrisWill: {
    character: 'will',
    type: {
      en: 'Thief who takes his toads',
      it: 'Ladro che gli prende i rospi',
    },
    summary: {
      en: 'Will steals the toads that belong to Warty Harris.',
      it: 'Will ruba i rospi che appartengono a Warty Harris.',
    },
  },
  wartyHarrisMundungus: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Thief who sells his toads',
      it: 'Ladro che vende i suoi rospi',
    },
    summary: {
      en: 'Mundungus steals Warty Harris’s toads from the first thief. Then he makes money on them.',
      it: 'Mundungus ruba al primo ladro i rospi di Warty Harris. Poi ci guadagna sopra.',
    },
  },
  // marlene-mckinnon
  marleneMckinnonSirius: {
    character: 'sirius-black',
    type: { en: 'Comrade in the first Order', it: 'Compagno nel primo Ordine' },
    summary: {
      en: 'Marlene and Sirius both belonged to the first Order of the Phoenix.',
      it: 'Marlene e Sirius facevano tutti e due parte del primo Ordine della Fenice.',
    },
  },
  marleneMckinnonVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Enemy who destroys her family',
      it: 'Nemico che distrugge la sua famiglia',
    },
    summary: {
      en: 'Marlene fights in the first Order against Voldemort. She and her whole family are killed in that war.',
      it: 'Marlene combatte nel primo Ordine contro Voldemort. Lei e tutta la sua famiglia vengono uccisi in quella guerra.',
    },
  },
  marleneMckinnonHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees her photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees Marlene in an old photograph of the first Order. She was killed two weeks after it was taken.',
      it: 'Harry vede Marlene in una vecchia fotografia del primo Ordine. Fu uccisa due settimane dopo lo scatto.',
    },
  },
  marleneMckinnonTravers: {
    character: 'travers',
    type: {
      en: 'Death Eater who helps to kill her',
      it: 'Mangiamorte che partecipa al suo omicidio',
    },
    summary: {
      en: 'At a hearing Karkaroff said that Travers had a part in the murder of the McKinnons.',
      it: 'In un’udienza Karkaroff ha detto che Travers ha avuto una parte nell’omicidio dei McKinnon.',
    },
  },
  marleneMckinnonMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers her', it: 'Compagno che la ricorda' },
    summary: {
      en: 'Moody keeps the photograph of the first Order. He tells Harry how Marlene died.',
      it: 'Moody conserva la fotografia del primo Ordine. Racconta a Harry come è morta Marlene.',
    },
  },
  // alice-longbottom
  aliceLongbottomNeville: {
    character: 'neville-longbottom',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Neville was a baby when Alice was tortured. He grew up without his parents.',
      it: 'Neville era piccolissimo quando Alice fu torturata. È cresciuto senza i genitori.',
    },
  },
  aliceLongbottomFrank: {
    character: 'frank-longbottom',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Alice and Frank Longbottom fought together in the first Order of the Phoenix. They were tortured together too.',
      it: 'Alice e Frank Paciock combattevano insieme nel primo Ordine della Fenice. Insieme furono anche torturati.',
    },
  },
  aliceLongbottomBellatrix: {
    character: 'mrs-lestrange',
    type: {
      en: 'Death Eater who tortures her',
      it: 'Mangiamorte che la tortura',
    },
    summary: {
      en: 'Bellatrix Lestrange used the Cruciatus Curse on Alice and Frank Longbottom. They lost their minds.',
      it: 'Bellatrix Lestrange usò la Maledizione Cruciatus su Alice e Frank Paciock. I due persero la ragione.',
    },
  },
  aliceLongbottomHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees her photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees a young and happy Alice in an old photograph of the first Order.',
      it: 'Harry vede Alice giovane e felice in una vecchia fotografia del primo Ordine.',
    },
  },
  aliceLongbottomWrapper: {
    character: 'neville-longbottom',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'At St Mungo’s Alice walks up to Neville and gives him an empty bubble-gum wrapper. He thanks her and keeps it.',
      it: 'Al San Mungo Alice si avvicina a Neville e gli dà la carta vuota di una gomma. Lui la ringrazia e la conserva.',
    },
  },
  aliceLongbottomWard: {
    character: 'frank-longbottom',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Alice and Frank Longbottom live in the same closed ward at St Mungo’s. Neither has recovered from the torture.',
      it: 'Alice e Frank Paciock vivono nello stesso reparto chiuso del San Mungo. Nessuno dei due si è ripreso dalle torture.',
    },
  },
  aliceLongbottomGrandmother: {
    character: 'nevilles-grandmother',
    type: { en: 'Mother-in-law', it: 'Suocera' },
    summary: {
      en: 'Neville’s grandmother takes him to visit Alice at Christmas. She speaks to her gently.',
      it: 'La nonna di Neville lo porta a trovare Alice a Natale. Le parla con dolcezza.',
    },
  },
  // benjy-fenwick
  benjyFenwickMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers him', it: 'Compagno che lo ricorda' },
    summary: {
      en: 'Moody points out Benjy in the photograph of the first Order. He says that only bits of him were ever found.',
      it: 'Moody indica Benjy nella fotografia del primo Ordine. Dice che di lui hanno ritrovato solo dei pezzi.',
    },
  },
  benjyFenwickHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry looks at Benjy’s face among the members of the first Order. He would rather not hear how each of them died.',
      it: 'Harry guarda il viso di Benjy tra i membri del primo Ordine. Preferirebbe non sentire come è morto ciascuno di loro.',
    },
  },
  // edgar-bones
  edgarBonesAmelia: {
    character: 'amelia-bones',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Edgar is the brother of Amelia Bones, who was at Harry’s hearing.',
      it: 'Edgar è il fratello di Amelia Bones, presente all’udienza di Harry.',
    },
  },
  edgarBonesMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers him', it: 'Compagno che lo ricorda' },
    summary: {
      en: 'Moody calls Edgar a great wizard. He tells Harry that the Death Eaters killed his family too.',
      it: 'Moody definisce Edgar un grande mago. Racconta a Harry che i Mangiamorte uccisero anche la sua famiglia.',
    },
  },
  edgarBonesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees Edgar in Moody’s photograph of the first Order.',
      it: 'Harry vede Edgar nella fotografia del primo Ordine che ha Moody.',
    },
  },
  edgarBonesSusan: {
    character: 'susan-bones',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Susan lost her uncle Edgar, her aunt and her cousins to the Death Eaters.',
      it: 'Susan ha perso lo zio Edgar, la zia e i cugini per mano dei Mangiamorte.',
    },
  },
  // caradoc-dearborn
  caradocDearbornMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers him', it: 'Compagno che lo ricorda' },
    summary: {
      en: 'Caradoc vanished six months after the photograph of the first Order. Moody says that his body was never found.',
      it: 'Caradoc sparì sei mesi dopo la fotografia del primo Ordine. Moody dice che il corpo non fu mai ritrovato.',
    },
  },
  caradocDearbornHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees Caradoc in Moody’s photograph of the first Order.',
      it: 'Harry vede Caradoc nella fotografia del primo Ordine che ha Moody.',
    },
  },
  // gideon-prewett
  gideonPrewettFabian: {
    character: 'fabian-prewett',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Gideon and Fabian fought side by side to the end. Five Death Eaters were needed to kill them.',
      it: 'Gideon e Fabian combatterono fianco a fianco fino alla fine. Ci vollero cinque Mangiamorte per ucciderli.',
    },
  },
  gideonPrewettMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers him', it: 'Compagno che lo ricorda' },
    summary: {
      en: 'Moody tells Harry that Gideon and his brother died like heroes.',
      it: 'Moody racconta a Harry che Gideon e suo fratello morirono da eroi.',
    },
  },
  gideonPrewettHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees Gideon in Moody’s photograph of the first Order.',
      it: 'Harry vede Gideon nella fotografia del primo Ordine che ha Moody.',
    },
  },
  gideonPrewettDolohov: {
    character: 'antonin-dolohov',
    type: {
      en: 'Death Eater convicted of his murder',
      it: 'Mangiamorte condannato per il suo omicidio',
    },
    summary: {
      en: 'Dolohov was sent to Azkaban for the murder of Gideon and Fabian. Years later he escapes with other Death Eaters.',
      it: 'Dolohov fu mandato ad Azkaban per l’omicidio di Gideon e Fabian. Anni dopo evade con altri Mangiamorte.',
    },
  },
  // fabian-prewett
  fabianPrewettGideon: {
    character: 'gideon-prewett',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Fabian and Gideon fought side by side to the end. Five Death Eaters were needed to kill them.',
      it: 'Fabian e Gideon combatterono fianco a fianco fino alla fine. Ci vollero cinque Mangiamorte per ucciderli.',
    },
  },
  fabianPrewettMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers him', it: 'Compagno che lo ricorda' },
    summary: {
      en: 'Moody tells Harry that Fabian and his brother died like heroes.',
      it: 'Moody racconta a Harry che Fabian e suo fratello morirono da eroi.',
    },
  },
  fabianPrewettHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees Fabian in Moody’s photograph of the first Order.',
      it: 'Harry vede Fabian nella fotografia del primo Ordine che ha Moody.',
    },
  },
  fabianPrewettDolohov: {
    character: 'antonin-dolohov',
    type: {
      en: 'Death Eater convicted of his murder',
      it: 'Mangiamorte condannato per il suo omicidio',
    },
    summary: {
      en: 'Dolohov was sent to Azkaban for the murder of Fabian and Gideon. Years later he escapes with other Death Eaters.',
      it: 'Dolohov fu mandato ad Azkaban per l’omicidio di Fabian e Gideon. Anni dopo evade con altri Mangiamorte.',
    },
  },
  // dorcas-meadowes
  dorcasMeadowesVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Her killer', it: 'Il suo assassino' },
    summary: {
      en: 'Voldemort killed Dorcas himself. He did not leave it to his Death Eaters.',
      it: 'Voldemort uccise Dorcas di persona. Non lasciò il compito ai suoi Mangiamorte.',
    },
  },
  dorcasMeadowesMoody: {
    character: 'alastor-moody',
    type: { en: 'Comrade who remembers her', it: 'Compagno che la ricorda' },
    summary: {
      en: 'Moody points out Dorcas in the photograph of the first Order and tells Harry who killed her.',
      it: 'Moody indica Dorcas nella fotografia del primo Ordine e dice a Harry chi l’ha uccisa.',
    },
  },
  dorcasMeadowesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees her photograph',
      it: 'Ragazzo che vede la sua fotografia',
    },
    summary: {
      en: 'Harry sees Dorcas in Moody’s photograph of the first Order.',
      it: 'Harry vede Dorcas nella fotografia del primo Ordine che ha Moody.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixOrderLinks

export const phoenixOrderRelationships = {
  'piers-polkiss': [
    {
      episode: 1,
      chapter: 2,
      value: [links.piersPolkissDudley, links.piersPolkissHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 3,
      value: [
        links.piersPolkissDudley,
        links.piersPolkissSnake,
        links.piersPolkissMother,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: [links.piersPolkissGang, links.piersPolkissPark],
    },
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [
        links.piersPolkissGang,
        links.piersPolkissSnake,
        links.piersPolkissMark,
        links.piersPolkissMother,
      ],
    },
  ],
  'mrs-polkiss': [
    {
      ...NOT_SHOWN,
      chapter: 2,
      value: [links.mrsPolkissPiers, links.mrsPolkissDudley],
    },
    {
      ...NOT_SHOWN,
      chapter: 95,
      value: [
        links.mrsPolkissPiers,
        links.mrsPolkissTea,
        links.mrsPolkissPetunia,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [
        links.mrsPolkissPiers,
        links.mrsPolkissVernon,
        links.mrsPolkissTea,
        links.mrsPolkissPetunia,
      ],
    },
  ],
  'mr-tibbles': [
    {
      ...NOT_SHOWN,
      chapter: 2,
      value: [links.mrTibblesFigg, links.mrTibblesHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [
        links.mrTibblesWarning,
        links.mrTibblesWatch,
        links.mrTibblesMundungus,
      ],
    },
  ],
  'gordon': [
    { episode: 1, chapter: 3, value: [links.gordonDudley, links.gordonHarry] },
    {
      ...NOT_SHOWN,
      chapter: 95,
      value: [links.gordonInvite, links.gordonMark, links.gordonHarry],
    },
  ],
  'malcolm': [
    {
      episode: 1,
      chapter: 3,
      value: [links.malcolmDudley, links.malcolmGangHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 95,
      film: 5,
      value: [links.malcolmSummer, links.malcolmPark],
    },
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [links.malcolmSummer, links.malcolmMark, links.malcolmPark],
    },
  ],
  'dennis': [
    {
      ...NOT_SHOWN,
      chapter: 3,
      value: [links.dennisDudley, links.dennisGangHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 95,
      value: [links.dennisDudley, links.dennisMark, links.dennisGangHarry],
    },
  ],
  'bungy': [
    { ...NOT_SHOWN, chapter: 95, value: [links.bungyMary, links.bungyHarry] },
  ],
  'mary-dorkins': [
    {
      ...NOT_SHOWN,
      chapter: 95,
      value: [links.maryDorkinsBungy, links.maryDorkinsHarry],
    },
  ],
  'mark-evans': [
    {
      ...NOT_SHOWN,
      chapter: 95,
      value: [links.markEvansDudley, links.markEvansHarry],
    },
  ],
  'mr-prentice': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [links.mrPrenticeFigg, links.mrPrenticeHarry],
    },
  ],
  'hermes': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      value: [links.hermesPercy, links.hermesArthur],
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [links.hermesPercy, links.hermesRon, links.hermesArthur],
    },
  ],
  'dedalus-diggle': [
    { ...NOT_SHOWN, chapter: 1, value: [links.dedalusDiggleMcGonagall] },
    { ...NOT_SHOWN, chapter: 5, film: 1, value: [links.dedalusDiggleHarry] },
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.dedalusDiggleGuard,
        links.dedalusDiggleMoody,
        links.dedalusDiggleMcGonagall,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.dedalusDiggleGuard,
        links.dedalusDigglePhoto,
        links.dedalusDiggleMcGonagall,
      ],
    },
  ],
  'elphias-doge': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: [links.elphiasDogeHarry, links.elphiasDogeMoody],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [links.elphiasDogePhoto, links.elphiasDogeHarry],
    },
  ],
  'emmeline-vance': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      film: 5,
      value: [links.emmelineVanceHarry, links.emmelineVanceMoody],
    },
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [links.emmelineVancePhoto, links.emmelineVanceHarry],
    },
  ],
  'sturgis-podmore': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.sturgisPodmoreHarry,
        links.sturgisPodmoreKingsley,
        links.sturgisPodmoreMoody,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.sturgisPodmoreCloak,
        links.sturgisPodmoreHarry,
        links.sturgisPodmoreKingsley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.sturgisPodmoreMunch,
        links.sturgisPodmoreCloak,
        links.sturgisPodmoreHarry,
        links.sturgisPodmoreKingsley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.sturgisPodmoreLucius,
        links.sturgisPodmoreMunch,
        links.sturgisPodmoreCloak,
        links.sturgisPodmoreHarry,
        links.sturgisPodmoreKingsley,
      ],
    },
  ],
  'hestia-jones': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [links.hestiaJonesHarry, links.hestiaJonesMoody],
    },
  ],
  'will': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [links.willMundungus, links.willWarty],
    },
  ],
  'warty-harris': [
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [links.wartyHarrisWill, links.wartyHarrisMundungus],
    },
  ],
  'marlene-mckinnon': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      film: 5,
      value: [
        links.marleneMckinnonVoldemort,
        links.marleneMckinnonSirius,
        links.marleneMckinnonHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.marleneMckinnonVoldemort,
        links.marleneMckinnonMoody,
        links.marleneMckinnonTravers,
        links.marleneMckinnonHarry,
      ],
    },
  ],
  'alice-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      film: 5,
      value: [
        links.aliceLongbottomNeville,
        links.aliceLongbottomFrank,
        links.aliceLongbottomBellatrix,
        links.aliceLongbottomHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.aliceLongbottomWrapper,
        links.aliceLongbottomWard,
        links.aliceLongbottomGrandmother,
        links.aliceLongbottomBellatrix,
        links.aliceLongbottomHarry,
      ],
    },
  ],
  'benjy-fenwick': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [links.benjyFenwickMoody, links.benjyFenwickHarry],
    },
  ],
  'edgar-bones': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.edgarBonesAmelia,
        links.edgarBonesMoody,
        links.edgarBonesHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.edgarBonesAmelia,
        links.edgarBonesSusan,
        links.edgarBonesMoody,
        links.edgarBonesHarry,
      ],
    },
  ],
  'caradoc-dearborn': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [links.caradocDearbornMoody, links.caradocDearbornHarry],
    },
  ],
  'gideon-prewett': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.gideonPrewettFabian,
        links.gideonPrewettMoody,
        links.gideonPrewettHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.gideonPrewettFabian,
        links.gideonPrewettDolohov,
        links.gideonPrewettMoody,
        links.gideonPrewettHarry,
      ],
    },
  ],
  'fabian-prewett': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.fabianPrewettGideon,
        links.fabianPrewettMoody,
        links.fabianPrewettHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.fabianPrewettGideon,
        links.fabianPrewettDolohov,
        links.fabianPrewettMoody,
        links.fabianPrewettHarry,
      ],
    },
  ],
  'dorcas-meadowes': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.dorcasMeadowesVoldemort,
        links.dorcasMeadowesMoody,
        links.dorcasMeadowesHarry,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
