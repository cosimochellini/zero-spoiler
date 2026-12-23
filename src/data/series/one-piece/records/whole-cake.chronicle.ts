import type { Dated, Story, Timeline } from '~/data/types'

import {
  CAUGHT_BY_HOMIES,
  FAKE_CUFFS,
  FIRST_TO_SAY_IT,
  FREE_OF_THE_HOMIES,
  HELD_ON_THE_ROOF,
  OUT_OF_THE_CASTLE,
} from './east-blue.chronicle'

/** The dukes bow to Momonosuke and lead everyone to the ninja: Nekomamushi, Kin’emon, Momonosuke. */
export const NEVER_HANDED_OVER = {
  episode: 768,
  chapter: 817,
  value: {
    title: { it: 'Mai consegnato', en: 'Never handed over' },
    body: {
      it: 'Kin’emon mostra lo stemma sulla schiena, e quando i due duchi ricominciano a litigare Momonosuke grida di smetterla: suo padre ne sarebbe triste. Gatto-vipera e [[inuarashi|Cane-tempesta]] si inchinano al bambino, che non è il figlio di Kin’emon ma il figlio ed erede di un daimyo di Wano, e per lui si stringono la mano in una tregua. Poi guidano tutti su per l’Albero Balena fino a una porta nascosta sul retro. Dentro, incatenato a una grande pietra rossa, c’è il ninja che i Pirati delle Cento Bestie cercavano. Il ninja, in lacrime, chiede perché i mink che gli portano da mangiare siano tutti feriti.',
      en: 'Kin’emon bares the crest on his back, and when the two dukes start quarrelling again, Momonosuke shouts at them to stop: it would make his father sad. Nekomamushi and [[inuarashi|Inuarashi]] bow to the boy, who is not Kin’emon’s son but the son and heir of a daimyo of Wano, and for his sake they clasp hands in a truce. Then they lead everyone up the Whale Tree to a door hidden at its back. Inside, chained to a great red stone, is the ninja the Beasts Pirates came for. The ninja, in tears, asks why the minks who bring him food are all hurt.',
    },
  },
} satisfies Dated<Story>

/** Momonosuke hears Zunesha and gives the order: Zunesha, Momonosuke. */
export const JUST_THIS_ONCE = {
  episode: 774,
  chapter: 821,
  value: {
    title: { it: 'L’ordine di combattere', en: 'An order to fight' },
    body: {
      it: 'Il paese dei mink trema, e solo [[monkey-d-luffy|Rufy]] e Momonosuke sentono una voce nella testa. Momonosuke vede che cosa succede: [[jack|Jack]] è tornato, e le sue navi cannoneggiano l’elefante. La voce è proprio dell’elefante. Tanto tempo fa, spiega a Momonosuke, è stato condannato a camminare per sempre nel mare, e senza un ordine non può fare altro: implora di ricevere l’ordine di combattere. Momonosuke glielo grida, e Zunisha capisce. Con la proboscide spazza via la flotta di Jack.',
      en: 'The minks’ country shakes, and only [[monkey-d-luffy|Luffy]] and Momonosuke hear a voice in their heads. Momonosuke sees what is happening: [[jack|Jack]] is back, and his ships are firing on the elephant. The voice is the elephant’s own. Long ago, it tells Momonosuke, it was condemned to walk the sea for ever, and without an order it can do nothing else: it begs to be ordered to fight. Momonosuke shouts the order, and Zunesha understands. With its trunk it wipes out Jack’s fleet.',
    },
  },
} satisfies Dated<Story>

/** Flampe’s needle and Katakuri’s answer: Flampe, Katakuri. */
const A_MANS_DUEL = {
  episode: 868,
  chapter: 893,
  value: {
    title: { it: 'Un duello tra uomini', en: 'A man’s duel' },
    body: {
      it: 'Quando [[monkey-d-luffy|Rufy]] si rialza ancora, Flambè gli spara un altro ago. Lui lo schiva ma cade, e le loro risate arrivano a Katakuri. Lei è sicura che stia venendo a lodarla. Lui invece si pianta l’arma nel fianco, nello stesso punto in cui ha colpito Rufy, si abbassa la sciarpa e le urla di non immischiarsi in un duello tra uomini. L’adorazione di lei si trasforma in disprezzo in un attimo: gli deride la bocca e ordina ai seguaci di scattare foto da diffondere in tutta Totto Land. Poi Rufy e Katakuri si trovano d’accordo sul fatto che il pubblico fa troppo rumore, e un’ondata di Haki del Re Conquistatore stende lei e i suoi seguaci.',
      en: 'When [[monkey-d-luffy|Luffy]] gets up yet again, Flampe fires another needle. He dodges it but falls anyway, and Katakuri hears them laughing. She is sure he is coming to praise her. Instead he drives his own weapon into his side, in the same place he struck Luffy, pulls down his scarf and shouts at her not to meddle in a man’s fight. Her adoration turns to contempt in an instant: she mocks his mouth and orders her followers to take photos to spread all over Totto Land. Then Luffy and Katakuri agree that the crowd is too loud, and a wave of Conqueror’s Haki knocks her and her followers out.',
    },
  },
} satisfies Dated<Story>

/** The dated stories for the characters Whole Cake Island introduces. */
export const wholeCakeChronicles = {
  'charlotte-linlin': [
    {
      episode: 786,
      value: {
        title: {
          it: 'Tre giorni al Tea Party',
          en: 'Three days to the Tea Party',
        },
        body: {
          it: 'Su Whole Cake Island, Big Mom chiede alle sue cantanti quanti giorni mancano al Tea Party, e loro rispondono tre. Vuole sapere se [[sanji|Sanji]] è già arrivato — lo è — e a che punto sia la torta nuziale; i suoi sottoposti si mettono in contatto isola dopo isola, ognuno con un ingrediente ottenuto uccidendo chi lo custodiva. Big Mom e la sua corte cantano insieme mentre la cerimonia si avvicina, felici al solo pensiero, e solo di sfuggita accenna al fatto di aver già sentito il nome del pirata che si aggira nel suo territorio.',
          en: 'On Whole Cake Island, Big Mom asks her own singers how many days are left before the Tea Party, and they tell her three. She wants to know whether [[sanji|Sanji]] has arrived — he has — and how the wedding cake is coming along; her subordinates report in from island after island, each ingredient gathered by killing whoever guarded it. Big Mom and her court sing together as the ceremony draws closer, delighted at the thought of it, and only in passing does she mention that she has already heard the name of the pirate now moving through her territory.',
        },
      },
    },
    {
      episode: 789,
      value: {
        title: {
          it: 'Una voglia di croquembouche',
          en: 'A craving for croquembouche',
        },
        body: {
          it: "Un'improvvisa voglia di croquembouche scatena in Big Mom una furia cieca che devasta Sweet City: divora edifici e persino cibo vivente, mentre i suoi ministri si affannano per prepararne uno in tempo. Uno dei suoi figli prova a calmarla promettendole che sta arrivando, ma la sua paura la fa solo infuriare di più, e lei gli strappa via quaranta anni di vita all'istante. La città trema ancora quando [[jinbe|Jinbe]] arriva in groppa a uno squalo balena con una pila di croquembouche vivi: glieli getta in bocca, e non appena li assaggia Big Mom torna in sé, senza alcun ricordo di ciò che ha appena fatto.",
          en: "A sudden craving for croquembouche sends Big Mom into a mindless rampage through Sweet City, devouring buildings and even living food as her ministers scramble to bake one in time. One of her own sons tries to calm her with a promise that it's coming, but his fear only enrages her further, and she rips forty years from his life on the spot. The city is still reeling when [[jinbe|Jinbe]] arrives riding a whale shark with a pile of living croquembouche; he throws it into her mouth, and the moment she tastes it, Big Mom returns to herself, with no memory of what she has just done.",
        },
      },
    },
    {
      episode: 835,
      chapter: 865,
      value: {
        title: { it: 'Il ritratto in pezzi', en: 'The broken portrait' },
        body: {
          it: 'Deciso a far urlare Big Mom, [[monkey-d-luffy|Rufy]] attraversa di corsa il caos del matrimonio distrutto portando i pezzi in frantumi di un ritratto che lei conserva di una donna del suo passato, con [[charlotte-katakuri|Katakuri]] all’inseguimento. Bloccato a terra, Rufy allunga le braccia fino al volto di Big Mom e le mostra il ritratto in pezzi. Lei prende i frammenti e capisce. L’urlo che segue attraversa la sala, e chi le sta intorno non riesce più a muoversi.',
          en: 'Determined to make Big Mom scream, [[monkey-d-luffy|Luffy]] tears through the ruined wedding carrying the shattered pieces of a portrait she keeps of a woman from her past, with [[charlotte-katakuri|Katakuri]] after him. Pinned to the ground, Luffy stretches his arms to Big Mom’s face and shows her the broken portrait. She takes the pieces and understands. The scream that follows tears through the hall, and those around her can no longer move.',
        },
      },
    },
    {
      episode: 838,
      chapter: 868,
      value: {
        title: {
          it: 'Erbaf, sessantatré anni fa',
          en: 'Elbaph, sixty-three years ago',
        },
        body: {
          it: 'Mentre urla, Big Mom rivive un ricordo di sessantatré anni prima: una bambina di cinque anni lasciata sulla spiaggia di Erbaf da genitori che non riuscivano più a gestirla, e accolta da [[carmel|Mother Carmel]] in un orfanotrofio per bambini di ogni razza. Carmel portò lei e gli altri bambini su un’altra isola, la crebbe e condivise con lei un sogno di armonia, fino al sesto compleanno di Linlin, quando la piccola finì la sua montagna di semla e scoprì che Carmel e gli altri bambini erano spariti. Un cuoco di nome [[streusen|Streusen]] aveva visto che cosa era successo. Si avvicinò alla bambina in lacrime e vide l’occasione di servirsene.',
          en: 'As she screams, Big Mom relives a memory sixty-three years old: a five-year-old girl left on Elbaph’s shore by parents who could no longer manage her, and taken in by [[carmel|Mother Carmel]] at an orphanage for children of every race. Carmel took her and the other children to another island, raised her and shared a dream of harmony with her, until her sixth birthday, when Linlin finished her mountain of semla and found that Carmel and the other children were gone. A cook named [[streusen|Streusen]] had seen what happened. He approached the crying girl and saw a chance to make use of her.',
        },
      },
    },
    {
      episode: 887,
      chapter: 907,
      value: {
        title: { it: 'Una chiamata a Kaido', en: 'A call to Kaido' },
        body: {
          it: 'Big Mom chiama [[kaido|Kaido]] con un lumacofono. Sta andando a Wano per prendersi lei la testa di [[monkey-d-luffy|Rufy]], e gli dice di non mettersi in mezzo. Kaido rifiuta: anche lui ce l’ha con Rufy e vuole ucciderlo con le proprie mani. Invece di tirarsi indietro, Big Mom gli propone di lavorare insieme, come facevano tanto tempo fa. A New Marineford la Marina ascolta tutta la telefonata.',
          en: 'Big Mom calls [[kaido|Kaido]] on a Den Den Mushi. She is going to Wano to take [[monkey-d-luffy|Luffy]]’s head herself, and she tells him to keep out of her way. Kaido refuses: he has a grudge of his own against Luffy and means to kill him himself. Instead of backing down, Big Mom proposes that the two of them work together, as they did long ago. At New Marineford the Marines are listening to the whole call.',
        },
      },
    },
    {
      episode: 946,
      value: {
        title: {
          it: 'Nessun ricordo, una voglia di oshiruko',
          en: 'No memory, a craving for oshiruko',
        },
        body: {
          it: "Priva di memoria da quando una caduta in mare le costa la nave prima di Wano, Big Mom si aggira nelle Prisoner Mines sotto Udon in cerca di oshiruko, e sfonda i campi di lavoro quando non ne trova. [[monkey-d-luffy|Rufy]] si lascia scappare di averla già mangiata lui, e lei si rivolta contro di lui, inseguendolo insieme al vecchio prigioniero [[hyogoro|Hyogoro]] di galleria in galleria. [[queen|Queen]], ancora dolorante per lo scontro precedente, prepara una trappola: una pentola di zuppa di fagioli rossi appena fatta alla cava. Big Mom la trova e si ferma a mangiare, proprio mentre Queen piomba dall'alto e la colpisce in testa, e la memoria le torna di colpo.",
          en: "Stripped of memory since a fall into the sea sent her ship down short of Wano, Big Mom wanders the Prisoner Mines under Udon craving oshiruko, and tears through the labor camps when there isn't any. [[monkey-d-luffy|Luffy]] blurts out that he already ate it, and she turns on him instead, chasing him and the old prisoner [[hyogoro|Hyogoro]] through tunnel after tunnel. [[queen|Queen]], still recovering from their earlier clash, sets a trap: a fresh pot of red bean soup at the quarry. Big Mom finds it and stops to eat, just as Queen drops from above and strikes her skull, and her memory comes flooding back.",
        },
      },
    },
  ],
  'sheepshead': [
    {
      episode: 739,
      value: {
        title: { it: 'Le corna di montone', en: 'The ram’s horns' },
        body: {
          it: 'Su un’isola sconosciuta [[nami|Nami]], [[brook|Brook]] e [[momonosuke|Momonosuke]] si trovano davanti un pirata in sella a una bestia simile a un coccodrillo. Poi un getto d’acqua si riversa dall’alto e allaga tutto, e Nami deve ripescare i due che hanno mangiato un Frutto del Diavolo. Il pirata li assale: Brook para la sua spada, e l’uomo trasforma le mani in corna di montone. Mentre Brook lo tiene impegnato, [[sanji|Sanji]] piomba su di lui con un calcio infuocato e lo stende. La donna che era con il pirata avvisa i compagni che Sheepshead è stato sconfitto, ordina la ritirata e fa riferire che il samurai lì non c’è.',
          en: 'On an unknown island [[nami|Nami]], [[brook|Brook]] and [[momonosuke|Momonosuke]] find themselves facing a pirate on a crocodile-like mount. Then water comes pouring down from above and floods everything, and Nami has to fish out the two who ate a Devil Fruit. The pirate attacks them: Brook blocks his sword, and the man turns his hands into a ram’s horns. While Brook holds him off, [[sanji|Sanji]] flies in with a flaming kick and knocks him flat. The woman riding with the pirate tells their crewmates that Sheepshead has been beaten, orders a retreat and has them report that the samurai is not there.',
        },
      },
    },
    {
      episode: 757,
      chapter: 809,
      value: {
        title: { it: 'Samurai o ninja', en: 'Samurai or ninja' },
        body: {
          it: 'Nel racconto di [[wanda|Wanda]] gli invasori sfondano il portone del paese dei mink e si riversano in città. Sheepshead dice chi sono: i Pirati delle Cento Bestie, e il mammut è [[jack|Jack]], uno dei tre chiamati Calamità, il braccio destro dell’Imperatore [[kaido|Kaido]]. Sono venuti a cercare un guerriero di Wano, ma i mink rispondono di non saperne niente. Quando la sua compagna lo chiama samurai, Sheepshead la corregge: quell’uomo è un ninja. Lei lo rimbecca: samurai può voler dire chiunque venga da Wano.',
          en: 'In [[wanda|Wanda]]’s account the invaders break through the gate of the minks’ country and pour into the city. Sheepshead says who they are: the Beasts Pirates, and the mammoth is [[jack|Jack]], one of the three called the Disasters, Emperor [[kaido|Kaido]]’s right-hand man. They have come for a warrior from Wano, but the minks answer that they know nothing of him. When his companion calls the man a samurai, Sheepshead corrects her: he is a ninja. She snaps back that samurai can mean anyone from Wano.',
        },
      },
    },
    {
      episode: 772,
      chapter: 819,
      value: {
        title: { it: 'Soltanto un rapporto', en: 'Nothing but a report' },
        body: {
          it: 'La flotta di [[jack|Jack]] torna per mare verso l’elefante, e Sheepshead è a bordo, ferito gravemente e appeso a testa in giù. Jack lo ha punito perché è tornato con il solo rapporto che [[raizo|Raizo]] non c’era. La compagna di Sheepshead tace su come sono andati via, e spera che neanche Sheepshead ne parli: se Jack sapesse che qualcuno li ha cacciati, sarebbe peggio. Jack vuole finire il lavoro con i mink, ma non tornerà a combatterli: stavolta ucciderà il grande elefante.',
          en: '[[jack|Jack]]’s fleet is at sea again, bound back for the elephant, and Sheepshead is aboard, badly hurt and hanging upside down. Jack has punished him for coming back with nothing but the report that [[raizo|Raizo]] was not there. Sheepshead’s companion says nothing about how they left, and hopes Sheepshead will not either: if Jack learned that someone had chased them off, it would be worse. Jack means to finish the job on the minks, but he will not fight them again: this time he will kill the great elephant.',
        },
      },
    },
  ],
  'edward-weevil': [
    {
      episode: 751,
      value: {
        title: { it: 'La sedicesima ciurma', en: 'The sixteenth crew' },
        body: {
          it: 'Al quartier generale della Marina, [[borsalino|Kizaru]] viene a sapere che la ciurma di A O, un tempo al seguito di [[edward-newgate|Barbabianca]], è stata annientata da Edward Weeble, della Flotta dei Sette. È la sedicesima delle vecchie ciurme di Barbabianca a fare quella fine, e come sempre un litigio da nulla è degenerato in una strage. I morti sono seicento. Si può davvero chiudere un occhio solo perché Weeble è della Flotta dei Sette? chiede l’ufficiale. Figlio di Barbabianca è un titolo che pesa, risponde Kizaru, ma è molto improbabile che sia vero. Sulla forza di Weeble invece non ci sono dubbi: come pirata ricorda Barbabianca da giovane.',
          en: 'At Marine Headquarters [[borsalino|Kizaru]] hears that the A O Pirates, who once sailed under [[edward-newgate|Whitebeard]], have been wiped out by Edward Weevil, one of the Seven Warlords. It is the sixteenth of Whitebeard’s old crews to go that way, and as usual a petty quarrel turned into a rampage. Six hundred people are dead. Can they really look away just because Weevil is a Warlord? the officer asks. Whitebeard’s own son is a powerful title, Kizaru answers, but it is very unlikely to be true. Weevil’s strength, though, is beyond doubt: as a pirate he recalls the young Whitebeard.',
        },
      },
    },
    {
      episode: 752,
      chapter: 802,
      value: {
        title: { it: 'Vendetta o eredità', en: 'Revenge or inheritance' },
        body: {
          it: 'Su un’isola, davanti alla ciurma di A O che ha sconfitto, Weeble sbuffa: quelli non potevano certo dirsi figli di [[edward-newgate|Barbabianca]]. L’unico vero figlio è lui. [[bakkin|Miss Bakkin]], sua madre, è d’accordo, e gli indica il prossimo lavoro: dare la caccia a quel che resta della ciurma di Barbabianca, perché il vecchio deve aver lasciato una fortuna e l’erede è Weeble. Weeble però vuole vendicarsi di [[marshall-d-teach|Barbanera]], che gli ha ucciso il padre; con la vendetta non si guadagna niente, taglia corto la madre. Poi arriva il giornale: [[donquixote-doflamingo|Do Flamingo]] è stato sconfitto da [[monkey-d-luffy|Rufy]], il ragazzo che la ciurma di Barbabianca aveva protetto in guerra. Madre e figlio decidono di cercare Rufy, che potrebbe portarli da [[marco|Marco]].',
          en: 'On an island, over the A O Pirates he has beaten, Weevil scoffs: those men could never call themselves [[edward-newgate|Whitebeard]]’s sons. He is the only true one. [[bakkin|Miss Buckin]], his mother, agrees, and gives him their next job: hunting down what is left of Whitebeard’s crew, because the old man must have left a fortune and Weevil is its heir. But Weevil wants revenge on [[marshall-d-teach|Blackbeard]] for killing his father; there is no money in revenge, his mother snaps. Then the paper arrives: [[donquixote-doflamingo|Doflamingo]] has been brought down by [[monkey-d-luffy|Luffy]], the boy the Whitebeard Pirates protected in the war. Mother and son decide to go after Luffy, who may lead them to [[marco|Marco]].',
        },
      },
    },
    {
      episode: 957,
      chapter: 956,
      value: {
        title: { it: 'Non più alleati', en: 'No longer on their side' },
        body: {
          it: 'Alla Reverie la maggioranza dei re vota l’abolizione della Flotta dei Sette, e i suoi membri perdono ogni diritto e ogni legame con il Governo Mondiale. La Marina si muove subito: [[buggy|Bagy]], [[dracule-mihawk|Mihawk]] e [[boa-hancock|Hancock]] si ritrovano circondati. Anche Weeble, che non capisce: la Marina, loro alleata, lo ha accerchiato, e adesso che deve fare, mammina? [[bakkin|Miss Bakkin]] invece ha capito benissimo. Pare che quelli non siano più dalla loro parte, dice, ed è imperdonabile. Weeble può pure farli fuori. Davvero? chiede lui. Allora li ammazzerà, nel nome di [[edward-newgate|Barbabianca]].',
          en: 'At the Reverie a majority of the kings votes to abolish the Seven Warlords, and its members lose every right and every tie to the World Government. The Marines move at once: [[buggy|Buggy]], [[dracule-mihawk|Mihawk]] and [[boa-hancock|Hancock]] find themselves surrounded. So does Weevil, who does not understand: the Marines, their allies, have surrounded him, so what should he do, Mommy? [[bakkin|Miss Buckin]] understands perfectly. It looks like they are not on their side any more, she says, and that is unforgivable. Weevil can go ahead and do them in. Really? he asks. Then he will kill them, in the name of [[edward-newgate|Whitebeard]].',
        },
      },
    },
  ],
  'bakkin': [
    {
      episode: 752,
      chapter: 802,
      value: {
        title: {
          it: 'La donna amata da Barbabianca',
          en: 'The woman Whitebeard loved',
        },
        body: {
          it: 'Su un’isola dove la ciurma di A O giace sconfitta, [[edward-weevil|Weeble]] si proclama l’unico vero figlio di [[edward-newgate|Barbabianca]]. Certo, conferma Miss Bakkin, sua madre: gli altri si dicevano soltanto suoi figli. E lei è la donna che Barbabianca amava. Mostra a Weeble una foto del vecchio e dice che i due si somigliano troppo per non essere dello stesso sangue. Quando Weeble pensa a vendicarsi di [[marshall-d-teach|Barbanera]], lo sgrida: la vendetta non porta soldi, e quel che conta è l’eredità. Poi il giornale annuncia che [[donquixote-doflamingo|Do Flamingo]] è caduto per mano di [[monkey-d-luffy|Rufy]], e Miss Bakkin riconosce il ragazzo che la ciurma di Barbabianca ha protetto in guerra: attraverso di lui potrebbero trovare [[marco|Marco]].',
          en: 'On an island where the A O Pirates lie beaten, [[edward-weevil|Weevil]] declares himself the one true son of [[edward-newgate|Whitebeard]]. Of course he is, says Miss Buckin, his mother: the others only called themselves his sons. And she is the woman Whitebeard loved. She shows Weevil a picture of the old man and says the two look too alike not to share blood. When Weevil thinks of revenge on [[marshall-d-teach|Blackbeard]], she scolds him: revenge earns no money, and the inheritance is what matters. Then the paper reports that [[donquixote-doflamingo|Doflamingo]] has fallen to [[monkey-d-luffy|Luffy]], and Miss Buckin recognises the boy the Whitebeard Pirates protected in the war: through him they may find [[marco|Marco]].',
        },
      },
    },
    {
      episode: 890,
      chapter: 909,
      value: {
        title: { it: 'Quasi quarant’anni fa', en: 'Nearly forty years ago' },
        body: {
          it: 'Nel villaggio che [[edward-newgate|Barbabianca]] ha lasciato come suo ultimo ricordo, [[marco|Marco]] racconta a [[nekomamushi|Gatto-vipera]] di [[edward-weevil|Weeble]], il membro della Flotta dei Sette che si dice vero figlio di Barbabianca e attacca chiunque abbia legami con lui. È vero? chiede Gatto-vipera. Tra un uomo e una donna nessuno può dirlo con certezza, risponde Marco, ma sembrano a caccia di un’eredità, e non gli crederebbero se dicesse che non esiste. Prima o poi lui e quel posto finiranno nel loro mirino. La madre di Weeble, Bakkin, era una piratessa: trenta e passa, quasi quarant’anni fa doveva stare sulla stessa nave di Barbabianca. Allora forse anche il figlio è un ricordo da proteggere, dice Gatto-vipera. Non con quei modi, ribatte Marco, e ridono tutti e due.',
          en: 'In the village [[edward-newgate|Whitebeard]] left behind as his last memento, [[marco|Marco]] tells [[nekomamushi|Nekomamushi]] about [[edward-weevil|Weevil]], the Warlord who calls himself Pops’ own son and is attacking everyone tied to Whitebeard. Is that true? Nekomamushi asks. Between a man and a woman nobody can say for sure, Marco answers, but they seem to be after an inheritance, and they would not believe him if he said there is none. Sooner or later he and this place will be their targets. Weevil’s mother, Buckin, used to be a pirate: thirty-odd, nearly forty years ago she must have been on the same ship as Pops. Then perhaps the son is a memento to protect as well, Nekomamushi says. Not the way he behaves, Marco replies, and the two of them laugh.',
        },
      },
    },
  ],
  'zunesha': [
    {
      episode: 755,
      value: {
        title: { it: 'La doccia dell’elefante', en: 'The elephant’s bath' },
        body: {
          it: '[[monkey-d-luffy|Rufy]], in sella con [[wanda|Wanda]] e [[carrot|Carrot]], vede un’enorme massa d’acqua levarsi in aria e ricadere sul paese dei mink, allagando tutto. Non è davvero pioggia, spiega Wanda. Due volte al giorno Zunisha si lava spruzzandosi l’acqua sulla schiena. I mink la raccolgono negli acquedotti per bere, e i pesci che cadono insieme all’acqua sono una scorta di cibo sicura.',
          en: '[[monkey-d-luffy|Luffy]], riding with [[wanda|Wanda]] and [[carrot|Carrot]], sees a huge mass of water fly up and come crashing down on the minks’ country, flooding everything. It is not really rain, Wanda explains. Twice a day Zunesha bathes by spraying water over its back. The minks collect it in aqueducts for drinking, and the fish that fall with the water give them a reliable supply of food.',
        },
      },
    },
    JUST_THIS_ONCE,
    {
      episode: 776,
      chapter: 822,
      value: {
        title: { it: 'Le bende sulla zampa', en: 'Bandages for a foreleg' },
        body: {
          it: '[[tony-tony-chopper|Chopper]] e i mink finiscono di fasciare la zampa anteriore ferita di Zunisha. Cambiare le bende sarà un lavoro faticoso, avverte Chopper, e i mink sono pronti a farlo. Uno di loro ammette di aver dato per scontata la sua terra, perché ci vive da quando è nato. Adesso che sa che l’elefante può parlare, vorrebbe chiedergli dove sta andando. [[momonosuke|Momonosuke]] dice a [[kinemon|Kin’emon]] che vuole restare a Zo per parlare con Zunisha.',
          en: '[[tony-tony-chopper|Chopper]] and the minks finish bandaging Zunesha’s injured foreleg. Changing the bandages will be hard work, Chopper warns, and the minks are ready to do it. One of them admits that he had taken his land for granted, having lived on it all his life. Now that he knows the elephant can speak, he would like to ask it where it is going. [[momonosuke|Momonosuke]] tells [[kinemon|Kin’emon]] that he wants to stay behind on Zou to talk with Zunesha.',
        },
      },
    },
  ],
  'shishilian': [
    {
      episode: 758,
      chapter: 809,
      value: {
        title: {
          it: 'Niente di dolce in sua presenza',
          en: 'Nothing sweet in his presence',
        },
        body: {
          it: 'Davanti al sanatorio del duca, Sicilian sta buttando in un burrone i mink che hanno parlato di cose dolci in sua presenza. [[wanda|Wanda]] gli presenta la ciurma di Cappello di paglia, e il leone si inchina subito per ringraziarli di aver salvato il suo paese. Poi li fa entrare da [[inuarashi|Cane-tempesta]]. Alle sei di sera il duca si addormenta, e Sicilian con lui: nella sua parte del paese si vive di giorno.',
          en: 'Outside the duke’s sanatorium, Shishilian is throwing into a ravine the minks who talked of sweet things in front of him. [[wanda|Wanda]] presents the Straw Hats, and the lion bows at once to thank them for saving his country. Then he shows them in to [[inuarashi|Inuarashi]]. At six in the evening the duke falls asleep, and Shishilian with him: in the duke’s part of the country, people live by day.',
        },
      },
    },
    {
      episode: 776,
      chapter: 822,
      value: {
        title: { it: 'Il posto tocca a Pedro', en: 'The place goes to Pedro' },
        body: {
          it: '[[pedro|Pedro]] vuole partire con [[monkey-d-luffy|Rufy]] per riportare indietro [[sanji|Sanji]], e lo dice a [[nekomamushi|Gatto-vipera]]. Allora arriva Sicilian con gli altri due dei Tre Moschettieri di [[inuarashi|Cane-tempesta]]: salvare Sanji, dicono, è loro dovere. Anche [[wanda|Wanda]] e altri mink chiedono di andare. Gatto-vipera lascia il posto a Pedro, l’unico capace di tenere a bada [[pekoms|Pekoms]], e Sicilian deve restare a Zo.',
          en: '[[pedro|Pedro]] wants to go with [[monkey-d-luffy|Luffy]] to bring [[sanji|Sanji]] back, and tells [[nekomamushi|Nekomamushi]] so. Then Shishilian arrives with the rest of the Three [[inuarashi|Inuarashi]] Musketeers: rescuing Sanji, they say, is their duty. [[wanda|Wanda]] and other minks ask to go as well. Nekomamushi leaves the place to Pedro, the only one who can keep [[pekoms|Pekoms]] in line, and Shishilian has to stay on Zou.',
        },
      },
    },
    {
      episode: 1032,
      chapter: 1012,
      value: {
        title: {
          it: 'Notizie dal territorio di Big Mom',
          en: 'News from Big Mom’s territory',
        },
        body: {
          it: 'Nel pieno della battaglia di Onigashima, Sicilian e il mink scimmia Bariete si imbattono in [[nekomamushi|Gatto-vipera]]. Hanno bisogno della sua forza, dice Sicilian, e poi gli spiega perché: [[pedro|Pedro]] è morto. È caduto nel territorio di [[charlotte-linlin|Big Mom]], e se [[monkey-d-luffy|Rufy]] e gli altri sono arrivati fin qui è grazie al suo sacrificio. Gatto-vipera accoglie la notizia in silenzio: Pedro ha fatto il suo dovere. Il nemico è su quest’isola? Sì, e vorrebbero anche il suo aiuto, risponde Bariete, e Sicilian aggiunge che [[wanda|Wanda]] e [[carrot|Carrot]] sembrano in difficoltà. Era quello che intendeva fare comunque, dice Gatto-vipera, e parte con un balzo ruggendo.',
          en: 'In the thick of the fighting on Onigashima, Shishilian and the monkey mink Bariete run into [[nekomamushi|Nekomamushi]]. They need his strength, Shishilian says, and then he tells him why: [[pedro|Pedro]] is dead. He fell in [[charlotte-linlin|Big Mom]]’s territory, and if [[monkey-d-luffy|Luffy]] and the others have made it this far, it is thanks to his sacrifice. Nekomamushi takes the news quietly: Pedro did his duty. Is the enemy on this island? He is, and they would like his help too, Bariete answers, and Shishilian adds that [[wanda|Wanda]] and [[carrot|Carrot]] seem to be struggling. That was his plan anyway, Nekomamushi says, and he bounds away roaring.',
        },
      },
    },
  ],
  'pedro': [
    {
      episode: 757,
      value: {
        title: { it: 'I Guardiani si ritirano', en: 'The Guardians fall back' },
        body: {
          it: 'Nella Foresta della Balena [[monkey-d-luffy|Rufy]] si scontra con due mink che gli sbarrano la strada, e non sa che decine di altri lo hanno già circondato tra gli alberi. Sono i Guardiani, che hanno il compito di tenere gli intrusi fuori dalla foresta, e dalla cima di un albero li comanda Pedro, un mink giaguaro. Arrivano [[wanda|Wanda]] e [[carrot|Carrot]] a fermare lo scontro. Wanda si scusa con Pedro per l’intrusione e gli chiede di richiamare i suoi uomini. Pedro dà l’ordine, e i Guardiani spariscono tutti insieme. Rufy non si era accorto di nessuno di loro, e Wanda gli dice di ringraziare che non fosse una notte di luna.',
          en: 'In the Whale Forest [[monkey-d-luffy|Luffy]] clashes with two minks who block his way, without knowing that dozens more have already surrounded him in the trees. They are the Guardians, whose job is to keep intruders out of the forest, and from a treetop Pedro, a jaguar mink, commands them. [[wanda|Wanda]] and [[carrot|Carrot]] ride in to stop the fight. Wanda apologises to Pedro for the intrusion and asks him to call his men back. Pedro gives the order, and the Guardians vanish all at once. Luffy had not sensed a single one of them, and Wanda tells him to be glad it was not a moonlit night.',
        },
      },
    },
    {
      episode: 772,
      chapter: 819,
      value: {
        title: { it: 'Quando erano amici', en: 'When they were friends' },
        body: {
          it: 'In città i mink festeggiano la tregua tra [[inuarashi|Cane-tempesta]] e [[nekomamushi|Gatto-vipera]]. Le loro giornate non dovranno più essere divise con tanta rigidità tra i due sovrani, e cominciano a preparare un banchetto. Pedro, con [[wanda|Wanda]] e [[carrot|Carrot]], ricorda il tempo in cui i due duchi erano amici. La loro rivalità, racconta, è cominciata dopo che i due sono tornati quasi morti dal loro viaggio per mare. Intanto i duchi sono ancora sull’Albero Balena con i loro ospiti, e giù in città tutto il ducato si prepara alla festa.',
          en: 'In the city the minks celebrate the truce between [[inuarashi|Inuarashi]] and [[nekomamushi|Nekomamushi]]. Their days need no longer be split so strictly between the two rulers, and they start preparing a banquet. Pedro, with [[wanda|Wanda]] and [[carrot|Carrot]], remembers a time when the two dukes were friends. Their feud, he says, began after the two of them came back from their voyage at sea barely alive. Up on the Whale Tree, meanwhile, the dukes are still with their guests, and down in the city the whole dukedom gets ready for the party.',
        },
      },
    },
    {
      episode: 776,
      chapter: 822,
      value: {
        title: { it: 'Un solo mink nella squadra', en: 'One mink on the team' },
        body: {
          it: 'Pedro va da [[nekomamushi|Gatto-vipera]]: sarebbe un disonore se nessun mink, a parte [[pekoms|Pekoms]], partisse per riportare indietro [[sanji|Sanji]]. Quando il duca gli chiede se vuole andare lui, risponde di sì, e dopo che mezzo ducato si è offerto a sua volta la scelta cade su di lui, perché è l’unico capace di tenere a bada Pekoms. Al portone Pekoms gli chiede che cosa ci faccia lì, e Pedro risponde che viene come uno che conosce le sue abitudini. Gli altri salutano la squadra. Poi [[monkey-d-luffy|Rufy]] afferra tutti i suoi compagni e salta giù dall’elefante, tra lo sgomento di chi resta.',
          en: 'Pedro goes to [[nekomamushi|Nekomamushi]]: it would be a dishonour if no mink but [[pekoms|Pekoms]] went to bring [[sanji|Sanji]] back. When the duke asks whether he wants to go himself, he says yes, and after half the dukedom has volunteered too, the choice falls on him, because he is the only one who can keep Pekoms in line. At the gate Pekoms asks what he is doing there, and Pedro answers that he comes as someone who knows Pekoms’ habits. The others say goodbye to the team. Then [[monkey-d-luffy|Luffy]] grabs all his companions and leaps off the elephant, to the shock of everyone left behind.',
        },
      },
    },
  ],
  'inuarashi': [
    {
      episode: 758,
      chapter: 809,
      value: {
        title: { it: 'Il duca del giorno', en: 'The duke of the day' },
        body: {
          it: 'Nel suo sanatorio, fasciato dopo l’assalto, Cane-tempesta ringrazia la ciurma di Cappello di paglia per aver salvato il suo paese. [[wanda|Wanda]] lo chiama il guerriero più forte che abbiano, e lui risponde che chi è stato sconfitto non ha diritto a quella parola. Nota il cappello di [[monkey-d-luffy|Rufy]]: tanto tempo fa lui e il sovrano della notte sono andati per mare e hanno incontrato [[shanks|Shanks]]. Prima che Rufy possa rispondere, il duca si addormenta. Sono le sei di sera. I due sovrani si odiano tanto che si batterebbero appena si vedono, spiega Wanda, e così lui regna dalle sei del mattino alle sei di sera, l’altro nelle dodici ore restanti.',
          en: 'In his sanatorium, bandaged after the raid, Inuarashi thanks the Straw Hats for saving his country. [[wanda|Wanda]] calls him the strongest warrior they have, and he answers that a man who was beaten has no right to the word. He notices [[monkey-d-luffy|Luffy]]’s hat: long ago he and the ruler of the night went to sea and met [[shanks|Shanks]]. Before Luffy can reply, the duke falls asleep. It is six in the evening. The two rulers hate each other so much that they would fight on sight, Wanda explains, so he rules from six in the morning to six in the evening, and the other one for the remaining twelve hours.',
        },
      },
    },
    {
      episode: 759,
      chapter: 809,
      value: {
        title: { it: 'La spada a terra', en: 'The sword on the ground' },
        body: {
          it: 'Diciassette giorni fa Cane-tempesta arriva in sella sul campo di battaglia e chiede a [[jack|Jack]] di fermarsi. Gli va incontro da solo, sguaina la spada e la lascia cadere: Jack può perquisire tutta l’isola in pace. Jack risponde con un colpo di proboscide, e il duca la trattiene. Jack si fermerà soltanto quando avrà trovato il samurai, e comunque distruggere gli piace. Allora Cane-tempesta ordina ai suoi Moschettieri di attaccare e si lancia con loro contro Jack. Alle sei di sera il turno vale anche in guerra: il duca e i suoi uomini si ritirano, e i Guardiani della foresta si riversano in città.',
          en: 'Seventeen days ago Inuarashi rides into the battle and asks [[jack|Jack]] to stop. He walks up to him alone, draws his sword and lets it fall: Jack may search the whole island in peace. Jack answers with a blow of his trunk, and the duke holds it back. Jack will stop only when the samurai is found, and he likes destruction anyway. So Inuarashi orders his Musketeers to attack and charges Jack with them. At six in the evening the shift holds even in war: the duke and his men withdraw, and the forest’s Guardians pour into the city.',
        },
      },
    },
    {
      episode: 760,
      chapter: 810,
      value: {
        title: { it: 'Un giorno in croce', en: 'A day on the cross' },
        body: {
          it: 'La battaglia dura cinque giorni, i Moschettieri di giorno e i Guardiani di notte, e nessuna delle due parti abbatte il capo dell’altra. Poi [[jack|Jack]] perde la pazienza e libera un gas velenoso, una delle armi di [[caesar-clown|Caesar]]. I mink crollano dove si trovano, e i Pirati delle Cento Bestie li massacrano chiedendo a ciascuno del samurai. Cane-tempesta e il sovrano della notte vengono legati a una croce e torturati per un giorno intero, e continuano a dire di non sapere niente. Poi Jack se ne va. Svegliatosi un momento, Cane-tempesta spiega ai Cappello di paglia il perché: Jack è partito per salvare [[donquixote-doflamingo|Do Flamingo]], che la loro ciurma aveva sconfitto, e così hanno salvato Zo senza saperlo.',
          en: 'The battle lasts five days, the Musketeers by day and the Guardians by night, and neither side can bring down the other’s leader. Then [[jack|Jack]] loses patience and releases a poison gas, one of [[caesar-clown|Caesar]]’s weapons. The minks fall where they stand, and the Beasts Pirates slaughter them, asking each one about the samurai. Inuarashi and the ruler of the night are chained to crosses and tortured for a whole day, and both go on saying they know nothing. Then Jack leaves. Waking for a moment, Inuarashi tells the Straw Hats why: Jack went to rescue [[donquixote-doflamingo|Doflamingo]], whom their crew had beaten, so they saved Zou without knowing it.',
        },
      },
    },
    {
      episode: 767,
      chapter: 816,
      value: {
        title: { it: 'Cane contro gatto', en: 'Dog against cat' },
        body: {
          it: 'Una campana suona su Zo: due samurai sono saliti sull’elefante. Cane-tempesta e [[nekomamushi|Gatto-vipera]] corrono in città con i loro uomini. Dall’alto di un tetto [[pedro|Pedro]] vede il pericolo e cerca di avvertire il suo sovrano, ma [[shishilian|Sicilian]] sussulta e i due duchi si voltano e si vedono. Si scherniscono a vicenda per le ferite; [[jack|Jack]] ha tagliato una gamba a Cane-tempesta perché non parlava. Ciascuno dice che la morte dell’altro gli sarebbe andata benissimo, e si affrontano per battersi fino alla morte. Allora [[kinemon|Kin’emon]] si fa avanti, un samurai di Wano in cerca di un compagno. Tutti i mink si inginocchiano, e i due duchi, in lacrime, gli dicono che il suo compagno è salvo.',
          en: 'A bell rings out over Zou: two samurai have climbed the elephant. Inuarashi and [[nekomamushi|Nekomamushi]] both race to the city with their men. From a rooftop [[pedro|Pedro]] sees the danger and tries to warn his ruler, but [[shishilian|Shishilian]] gasps and the two dukes turn and see each other. They mock each other’s wounds; [[jack|Jack]] cut off Inuarashi’s leg because he would not talk. Each says the other’s death would have suited him fine, and they square up for a fight to the death. Then [[kinemon|Kin’emon]] steps out, a samurai of Wano looking for a comrade. Every mink kneels, and the two dukes, in tears, tell him his comrade is safe.',
        },
      },
    },
  ],
  'nekomamushi': [
    {
      episode: 761,
      value: {
        title: { it: 'Il sovrano della notte', en: 'The ruler of the night' },
        body: {
          it: 'Alle sei di sera, mentre [[jack|Jack]] combatte contro i Moschettieri, un grido sale dalla foresta e i Guardiani si precipitano in città dietro il loro sovrano, Gatto-vipera. L’enorme mink gatto afferra Jack per la proboscide e lo ribalta sulla schiena. Si batte con Jack fino all’alba, poi lascia il campo a [[inuarashi|Cane-tempesta]]. Dopo il gas viene crocifisso insieme al duca cane e continua a dire di non sapere niente. Dieci giorni fa il gruppo di [[sanji|Sanji]] dissolve il gas e cura i mink, lui compreso.',
          en: 'At six in the evening, while [[jack|Jack]] is fighting the Musketeers, a cry rises from the forest and the Guardians race into the city behind their ruler, Nekomamushi. The huge cat mink grabs Jack by the trunk and flips him onto his back. He fights Jack until dawn, then leaves the field to [[inuarashi|Inuarashi]]. After the gas he is crucified with the dog duke and goes on saying that he knows nothing. Ten days ago [[sanji|Sanji]]’s group clears the gas and cures the minks, him among them.',
        },
      },
    },
    NEVER_HANDED_OVER,
    {
      episode: 772,
      value: {
        title: { it: 'In mare con Roger', en: 'At sea with Roger' },
        body: {
          it: 'I mink, i samurai e le due ciurme di pirati sono ormai alleati contro [[kaido|Kaido]], e [[monkey-d-luffy|Rufy]] ha una sola condizione: prima andrà a riprendersi [[sanji|Sanji]] da Big Mom. [[inuarashi|Cane-tempesta]], in coma quando Sanji è partito, non l’ha mai conosciuto, e Gatto-vipera gli racconta chi è. Scendendo dall’Albero Balena i due duchi, ora in pace, raccontano ai Cappello di paglia di aver navigato come servitori del padre di [[momonosuke|Momonosuke]], prima con [[edward-newgate|Barbabianca]] e poi con [[gold-roger|Roger]], e al ricordo si mettono a ballare insieme. Gatto-vipera ha i suoi alleati da cercare per la guerra: [[marco|Marco]] e quel che resta della ciurma di Barbabianca.',
          en: 'The minks, the samurai and the two pirate crews are now allies against [[kaido|Kaido]], and [[monkey-d-luffy|Luffy]] has one condition: first he will go and bring [[sanji|Sanji]] back from Big Mom. [[inuarashi|Inuarashi]], in a coma when Sanji left, has never met him, so Nekomamushi tells him who he is. On the way down the Whale Tree the two dukes, at peace now, tell the Straw Hats that they once sailed as attendants of [[momonosuke|Momonosuke]]’s father, first with [[edward-newgate|Whitebeard]] and then with [[gold-roger|Roger]], and they start dancing together at the memory. Nekomamushi has allies of his own to find for the war: [[marco|Marco]] and what is left of Whitebeard’s crew.',
        },
      },
    },
  ],
  'gotti': [
    {
      episode: 783,
      value: {
        title: {
          it: 'Nessuno insulta un amico',
          en: 'Nobody insults a friend',
        },
        body: {
          it: 'Sulla nave che porta [[sanji|Sanji]] alle sue nozze, Sanji intima al pirata dei Fire Tank che continua a seguirlo di uscire dalla sua stanza, e Gotti lo sente. Non tollera che qualcuno manchi di rispetto a un compagno: punta la mitragliatrice contro Sanji, mentre il compagno cerca di calmarlo. Sanji dice a tutti e due di andarsene, e Gotti si infuria ancora di più. Poi entra una donna e lo blocca: se Sanji si fa male, a pagarla sarà il loro capitano. La donna trascina Gotti fuori dalla stanza per un orecchio.',
          en: 'On the ship carrying [[sanji|Sanji]] to his wedding, Sanji tells the Fire Tank Pirate who keeps following him to get out of his room, and Gotti hears it. He will not have anyone being rude to his crewmate: he points his machine gun at Sanji, while the crewmate tries to calm him down. Sanji tells them both to get out, and Gotti grows angrier still. Then a woman walks in and stops him: if Sanji comes to any harm, their captain will pay for it. She drags Gotti out of the room by the ear.',
        },
      },
    },
    {
      episode: 828,
      chapter: 858,
      value: {
        title: { it: 'Un pugno per Pekoms', en: 'A punch for Pekoms' },
        body: {
          it: 'All’incontro fra le due ciurme, [[capone-bege|Bege]] chiede a [[monkey-d-luffy|Rufy]] se vuole un’alleanza. Rufy, per tutta risposta, cerca di prendere a pugni Bege, che ha sparato a [[pekoms|Pekoms]]. Gotti e gli altri Pirati Fire Tank si rivoltano subito contro Rufy. [[jinbe|Jinbe]] si mette in mezzo e convince le due parti a mettere da parte i contrasti.',
          en: 'At the meeting between the two crews, [[capone-bege|Bege]] asks [[monkey-d-luffy|Luffy]] whether he wants an alliance. Luffy’s answer is to try to punch Bege for shooting [[pekoms|Pekoms]]. Gotti and the rest of the Fire Tank Pirates turn on Luffy at once. [[jinbe|Jinbe]] steps in and gets both sides to put their differences aside.',
        },
      },
    },
    {
      episode: 831,
      chapter: 861,
      value: {
        title: {
          it: 'Una porta che ha sentito troppo',
          en: 'A door that heard too much',
        },
        body: {
          it: 'Fuori dal Tea Party, [[capone-bege|Bege]] spiega a [[caesar-clown|Caesar]] il suo compito: al momento dell’attentato a [[charlotte-linlin|Big Mom]] dovrà volare nella sala con lo specchio, perché tutti possano fuggirci dentro. Una porta homie lì vicino capisce che Bege e i suoi stanno tramando qualcosa, e Gotti le taglia via la faccia.',
          en: 'Outside the Tea Party, [[capone-bege|Bege]] gives [[caesar-clown|Caesar]] his part: when the attempt on [[charlotte-linlin|Big Mom]] is made, he is to fly into the hall with the mirror, so that they can all escape into it. A door homie nearby realises that Bege and his people are plotting something, and Gotti slices her face off.',
        },
      },
    },
  ],
  'pound': [
    {
      episode: 797,
      chapter: 836,
      value: {
        title: { it: 'Il padre di Laura', en: 'Lola’s father' },
        body: {
          it: '[[charlotte-cracker|Cracker]] tira fuori da terra l’uomo sepolto: alla mamma non importa se muore. L’uomo protesta che è il patrigno di Cracker e che vuole solo rivedere le sue figlie, fra cui [[lola|Laura]], e dare loro la sua benedizione. [[nami|Nami]] ricorda l’amica che le ha regalato la vivre card di sua madre, e capisce di chi è padre quell’uomo. I quarantatré mariti della mamma non fanno parte della famiglia, dice Cracker, e cala la spada. [[monkey-d-luffy|Rufy]], che a quell’uomo si è affezionato, blocca il colpo. Nami scappa con lui, mentre gli homie li inseguono. L’uomo le dice che si chiama Pound e le chiede se poco prima ha nominato Laura.',
          en: '[[charlotte-cracker|Cracker]] hauls the buried man out of the ground: Mama does not mind if he dies. The man protests that he is Cracker’s stepfather and that he only wants to see his daughters, [[lola|Lola]] among them, and give them his blessing. [[nami|Nami]] remembers the friend who gave her a vivre card of her mother’s, and realises whose father this is. Mama’s forty-three husbands are not family, Cracker says, and swings his sword. [[monkey-d-luffy|Luffy]] blocks it, having taken to the man. Nami runs off with him as the homies give chase. His name, he tells her, is Pound, and he asks whether she said Lola’s name earlier.',
        },
      },
    },
    {
      episode: 798,
      chapter: 837,
      value: {
        title: { it: 'Tradimento verso la mamma', en: 'Treason against Mama' },
        body: {
          it: '[[charlotte-brulee|Brulee]] afferra [[nami|Nami]] per la caviglia e comincia a trascinarla dentro uno specchio. Nami chiama Pound, e lui sferra un pugno a Brulee. Lei lo schiva, ma deve lasciare la presa, e gli dice che ormai si è ribellato alla mamma. Nami la colpisce con un fulmine. Pound avverte che Brulee tornerà, perché può uscire da qualunque specchio. Nami si scusa per averlo trascinato in questa storia, ma lui risponde che era già tutto deciso: Big Mom aveva dato il permesso di ucciderlo. Poi le chiede se è davvero amica di [[lola|Laura]]. Lo è.',
          en: '[[charlotte-brulee|Brûlée]] seizes [[nami|Nami]] by the ankle and starts dragging her into a mirror. Nami calls for Pound, and he throws a punch at Brûlée. She dodges it, but she has to let Nami go, and she tells him that he has now rebelled against Mama. Nami strikes her with lightning. Pound warns that Brûlée will be back, since she can come out of any mirror. Nami is sorry for dragging him into this, but he says it was already settled: Big Mom had given leave to kill him. Then he asks whether Nami really is [[lola|Lola]]’s friend. She is.',
        },
      },
    },
    {
      episode: 861,
      chapter: 887,
      value: {
        title: {
          it: 'Auguri per il matrimonio',
          en: 'Congratulations on your marriage',
        },
        body: {
          it: 'Al largo di Cacao Island, [[charlotte-oven|Oven]] sta facendo bollire il mare per fermare la nave di [[capone-bege|Bege]], quando Pound arriva di corsa e lo colpisce in testa con una clava. Oven esce dall’acqua per vedersela con il suo ex patrigno, e la nave è salva. Pound vede il nipotino e sua figlia [[charlotte-chiffon|Chiffon]], felice con la sua nuova famiglia. Ventisei anni fa [[charlotte-linlin|Linlin]] partorì due gemelle, [[lola|Laura]] e Chiffon, e lo cacciò prima che potesse tenerle in braccio. A Pound dispiace di non esserci mai stato, e augura a Chiffon un matrimonio felice. In quel momento Oven lo colpisce con una lama arroventata.',
          en: 'Off Cacao Island, [[charlotte-oven|Oven]] is boiling the sea to stop [[capone-bege|Bege]]’s ship when Pound rushes in and hits him over the head with a club. Oven pulls himself out of the water to deal with his former stepfather, and that saves the ship. Pound sees his grandson and his daughter [[charlotte-chiffon|Chiffon]], happy with her new family. Twenty-six years ago [[charlotte-linlin|Linlin]] gave birth to twins, [[lola|Lola]] and Chiffon, and cast him out before he could hold them. He is sorry he was never there, and he wishes Chiffon a happy marriage. At that moment Oven strikes him with a heated blade.',
        },
      },
    },
  ],
  'amande': [
    {
      episode: 809,
      value: {
        title: {
          it: 'In marcia la Donna Demoniaca',
          en: 'The Demon Lady marches',
        },
        body: {
          it: 'Furiosa per la notizia della sconfitta di [[charlotte-cracker|Cracker]], [[charlotte-linlin|Big Mom]] riempie il cielo di nubi da tempesta, e un esercito sterminato si mette in marcia contro [[monkey-d-luffy|Rufy]]. Dalla loro carrozza, [[vinsmoke-niji|Niji]] e [[vinsmoke-yonji|Yonji]] riconoscono i nomi famosi che marciano là in mezzo, tutti con taglie alte: [[bobbin|Bobbin]] il Taccagno e Amande, la Donna Demoniaca. Se Rufy aspetta davvero [[sanji|Sanji]] nel punto in cui ha detto che sarebbe rimasto, gongolano, non ha scampo. Dal cielo comincia a cadere sciroppo invece di pioggia, e l’esercito si stringe sull’unico uomo che si rifiuta di muoversi.',
          en: 'Enraged by the news of [[charlotte-cracker|Cracker]]’s defeat, [[charlotte-linlin|Big Mom]] fills the sky with storm clouds, and a vast army sets out against [[monkey-d-luffy|Luffy]]. From their carriage, [[vinsmoke-niji|Niji]] and [[vinsmoke-yonji|Yonji]] pick out the famous names marching in it, all with high bounties: [[bobbin|Bobbin]] the Sweeper, and Amande, the Demon Lady. If Luffy really waits where he said he would wait for [[sanji|Sanji]], they gloat, he has no chance. Syrup starts to fall instead of rain, and the army closes in on the one man who refuses to move.',
        },
      },
    },
    {
      episode: 811,
      chapter: 846,
      value: {
        title: { it: 'Il taglio più lento', en: 'The slowest cut' },
        body: {
          it: 'Mentre [[nami|Nami]] è immobilizzata e [[monkey-d-luffy|Rufy]] combatte ancora contro l’esercito, Amande si volta verso Kingbaum, l’albero homie che ha portato in spalla i pirati. Non ha mai voluto tradire nessuno, supplica lui. Lei sguaina la sua famosa spada, Shirauo, e comincia lentamente a tagliarlo in due da cima a fondo. Uccidere in un istante non ha senso, dice Amande: lei taglia alla velocità più dolorosa che ci sia. A scontro finito, prende a Nami una vivre card e vede che è di [[lola|Laura]]. Nami cerca di spiegare che Laura è sua amica.',
          en: 'With [[nami|Nami]] held fast and [[monkey-d-luffy|Luffy]] still fighting the army, Amande turns on Kingbaum, the tree homie who has been carrying the pirates. He never meant to betray anyone, he pleads. She draws her famous blade, Shirauo, and slowly begins to cut him in two from top to bottom. Killing in an instant is pointless, Amande says: she cuts at the most painful speed there is. When the fight is over, she takes a vivre card off Nami and sees that it is [[lola|Lola]]’s. Nami tries to explain that Lola is her friend.',
        },
      },
    },
    {
      episode: 850,
      chapter: 878,
      value: {
        title: { it: 'Nel cielo', en: 'Into the sky' },
        body: {
          it: 'La ciurma di Cappello di paglia cerca di portare la Thousand Sunny via da Whole Cake Island, con [[charlotte-linlin|Big Mom]] alle calcagna e le tarte a sbarrare la strada: tra loro c’è la flotta della ministra Amande, che apre il fuoco sulla nave. Sembra non esserci via d’uscita. Ma [[nami|Nami]] e [[jinbe|Jinbe]] azionano il Coup de Burst, e la Sunny vola sopra il blocco, lontano dalla costa.',
          en: 'The Straw Hats try to get the Thousand Sunny away from Whole Cake Island with [[charlotte-linlin|Big Mom]] on their heels and tarte ships barring the way, Minister Amande’s fleet among them, firing on the ship. There seems to be no way out. But [[nami|Nami]] and [[jinbe|Jinbe]] set off a Coup de Burst, and the Sunny flies over the blockade, far from the coast.',
        },
      },
    },
    {
      episode: 859,
      chapter: 885,
      value: {
        title: { it: 'Oltre il muro di caramella', en: 'Over the candy wall' },
        body: {
          it: 'In preda alla voglia di torta nuziale, [[charlotte-linlin|Big Mom]] sta facendo a pezzi Nuts Island, e Amande e [[charlotte-perospero|Perospero]] cercano invano di fermarla. Poi Perospero si accorge di [[monkey-d-luffy|Rufy]], uscito da uno specchio con [[charlotte-brulee|Brulee]] prigioniera, e gli scatena contro la madre. Perospero alza anche un muro di caramella che il pugno di Rufy non riesce a sfondare, e Amande attacca con Shirauo. Rufy schiva la lama e scavalca il muro, portandosi dietro Brulee.',
          en: '[[charlotte-linlin|Big Mom]], craving wedding cake, is tearing Nuts Island apart, and Amande and [[charlotte-perospero|Perospero]] try in vain to stop her. Then Perospero spots [[monkey-d-luffy|Luffy]], who has come out of a mirror with [[charlotte-brulee|Brûlée]] as his prisoner, and sets his mother on him. Perospero also raises a candy wall that Luffy’s fist cannot break, and Amande attacks with Shirauo. Luffy dodges the blade and gets over the wall, taking Brûlée with him.',
        },
      },
    },
  ],
  'charlotte-opera': [
    {
      episode: 806,
      value: {
        title: {
          it: 'Uno Sweet Commander cade dal cielo',
          en: 'A Sweet Commander falls from the sky',
        },
        body: {
          it: '[[charlotte-cracker|Cracker]], uno degli Sweet Commander, vola fino a Sweet City e si schianta contro il bordo del castello. Opera, il ministro della panna montata, resta a fissare il fratello sconfitto insieme a un altro fratello e a una sorella. Dev’essere stato [[monkey-d-luffy|Rufy]], capiscono, e proclamano lo stato d’emergenza a Sweet City.',
          en: '[[charlotte-cracker|Cracker]], one of the Sweet Commanders, flies into Sweet City and crashes into the edge of the castle. Opera, the minister of cream, stares at his beaten brother with two other siblings. This must be [[monkey-d-luffy|Luffy]]’s doing, they realise, and they declare a state of emergency in Sweet City.',
        },
      },
    },
    {
      episode: 811,
      chapter: 846,
      value: {
        title: { it: 'Crema che brucia', en: 'Burning cream' },
        body: {
          it: 'Alle porte di Sweet City, Opera si unisce alla battaglia contro [[monkey-d-luffy|Rufy]]. Lo attacca con un’ondata di panna e la rende più dolce, così che bruci. Rufy prova a colpirlo, ma un fratello di Opera intrappola Rufy nel mondo di un libro, e altri due lo prendono a pugni da due lati. Alla fine Rufy crolla, e l’esercito porta via come prigionieri lui e [[nami|Nami]].',
          en: 'Outside Sweet City, Opera joins the fight against [[monkey-d-luffy|Luffy]]. He attacks with a mass of cream and makes it sweeter, so that it burns. Luffy goes for him, but one of Opera’s brothers traps Luffy in the world of a book, and two more punch him from both sides. At last Luffy goes down, and the army takes him and [[nami|Nami]] away as prisoners.',
        },
      },
    },
    {
      episode: 818,
      chapter: 851,
      value: {
        title: {
          it: 'Un colpo ogni cinque secondi',
          en: 'One bolt every five seconds',
        },
        body: {
          it: 'Nella biblioteca dei prigionieri, Opera sorveglia [[monkey-d-luffy|Rufy]] e [[nami|Nami]] mentre Rufy tira i legacci con tanta forza da ferirsi. La mamma ha ordinato a Opera di farsi dire dalla ragazza dove si trova [[lola|Laura]], e lui intima a Nami di parlare. Nami rifiuta di tradire un’amica, e lui annuncia che le tirerà una freccia con la balestra ogni cinque secondi finché non parlerà. Poi entra [[jinbe|Jinbe]]. Opera gli dice che lì non può stare; Jinbe si scusa e lo stende con un pugno solo.',
          en: 'In the Prisoner Library, Opera watches over [[monkey-d-luffy|Luffy]] and [[nami|Nami]] while Luffy pulls at his bonds so hard that he hurts himself. Mama has ordered Opera to get [[lola|Lola]]’s whereabouts out of the girl, so he tells Nami to talk. She refuses to sell out a friend, and he says he will shoot her with a crossbow every five seconds until she does. Then [[jinbe|Jinbe]] walks in. Opera tells him that he is not allowed there; Jinbe apologises and knocks him down with one punch.',
        },
      },
    },
    {
      episode: 844,
      chapter: 873,
      value: {
        title: { it: 'Gli anni strappati', en: 'Years drawn out' },
        body: {
          it: 'Il matrimonio è distrutto, e [[charlotte-linlin|Big Mom]], in preda a una voglia furiosa di torta nuziale, devasta Sweet City. Opera finisce nelle sue mani, e lei gli strappa gli anni di vita. I figli di Big Mom guardano inorriditi il corpo inerte del fratello.',
          en: 'The wedding is wrecked, and [[charlotte-linlin|Big Mom]], mad with craving for wedding cake, is tearing through Sweet City. Opera falls into her hands, and she draws the lifespan out of him. Her children look on in horror at his limp body.',
        },
      },
    },
  ],
  'charlotte-compote': [
    {
      episode: 831,
      chapter: 861,
      value: {
        title: { it: 'L’avvertimento di Vito', en: 'Vito’s warning' },
        body: {
          it: 'Dall’alto del muro che circonda il tea party, [[vito|Vito]] riferisce a [[capone-bege|Bege]] quello che vede: [[morgans|Morgans]] che parla con [[vinsmoke-judge|Judge]] e, tra gli invitati più potenti, [[charlotte-perospero|Perospero]], Compote, [[charlotte-katakuri|Katakuri]], [[charlotte-smoothie|Smoothie]] e altri della famiglia Charlotte. Gente così, avverte Vito, non è certo da avere come nemica.',
          en: 'From the top of the wall around the tea party, [[vito|Vito]] tells [[capone-bege|Bege]] what he can see: [[morgans|Morgans]] talking with [[vinsmoke-judge|Judge]], and a crowd of powerful guests, among them [[charlotte-perospero|Perospero]], Compote, [[charlotte-katakuri|Katakuri]], [[charlotte-smoothie|Smoothie]] and others of the Charlotte family. People like these, Vito warns, are not enemies anyone would want.',
        },
      },
    },
  ],
  'charlotte-nusstorte': [
    {
      episode: 855,
      value: {
        title: {
          it: 'Una chiamata dalla nave del Germa',
          en: 'A call from Germa’s ship',
        },
        body: {
          it: 'I Vinsmoke sconfiggono l’esercito di Nusstorte nel Regno di Germa. Quando il lumacofono squilla è [[vinsmoke-niji|Niji]] a rispondere, tenendo per il collo Nusstorte sconfitto e parlando con la sua voce. Racconta a [[charlotte-mont-dor|Mont d’Or]] di aver schiacciato il Germa con diecimila soldati. Mont d’Or, che lo scambia per il fratello maggiore, gli dice che Cappello di Paglia fa rotta verso ovest.',
          en: 'The Vinsmokes defeat Nusstorte’s army in the Germa Kingdom. When the transponder snail rings, [[vinsmoke-niji|Niji]] answers, holding the beaten Nusstorte by the neck and speaking in his voice. He tells [[charlotte-mont-dor|Mont-d’Or]] they crushed Germa with ten thousand soldiers. Mont-d’Or, who takes him for his big brother, tells him the Straw Hats are heading west.',
        },
      },
    },
    {
      episode: 873,
      chapter: 898,
      value: {
        title: { it: 'Gettati in mare', en: 'Thrown into the sea' },
        body: {
          it: 'Sull’isola di Cacao, [[charlotte-oven|Oven]] non si spiega come i Vinsmoke possano essere davanti a lui: l’esercito di Nusstorte doveva averli sconfitti. I Vinsmoke rispondono che sono stati loro a battere quell’esercito e a gettarlo in mare. [[charlotte-mont-dor|Mont d’Or]], a cui avevano riferito che l’invasione era riuscita, cerca di contattare Nusstorte e i suoi fratelli. Non risponde nessuno.',
          en: 'On Cacao Island, [[charlotte-oven|Oven]] cannot see how the Vinsmokes can be standing in front of him: Nusstorte’s army was supposed to have defeated them. The Vinsmokes answer that it was they who beat that army, and that they threw it into the sea. [[charlotte-mont-dor|Mont-d’Or]], who had been told the invasion had succeeded, tries to reach Nusstorte and his brothers. Nobody answers.',
        },
      },
    },
  ],
  'charlotte-flampe': [
    {
      episode: 867,
      value: {
        title: { it: 'Un tiro alla gamba', en: 'A shot in the leg' },
        body: {
          it: 'Nel Mirro-World, [[charlotte-katakuri|Katakuri]] sta massacrando [[monkey-d-luffy|Rufy]], e Flambè lo guarda con i suoi seguaci. È la presidente del fan club di Katakuri, e vuole guadagnarsi il suo favore aiutandolo a finire Cappello di Paglia. Il suo cecchino continua a mancare il colpo. Poi un tiro raggiunge Rufy alla gamba, lui non riesce a schivare l’attacco successivo, e Katakuri gli squarcia il fianco mentre lei ride.',
          en: 'In the Mirro-World, [[charlotte-katakuri|Katakuri]] is battering [[monkey-d-luffy|Luffy]], and Flampe watches with her followers. She is president of Katakuri’s fan club, and she means to win his favour by helping him finish off Straw Hat. Her sniper keeps missing. Then a shot hits Luffy in the leg, he cannot dodge the next attack, and Katakuri tears open his side while she laughs.',
        },
      },
    },
    A_MANS_DUEL,
  ],
  'randolph': [
    {
      episode: 792,
      chapter: 832,
      value: {
        title: {
          it: 'Un coniglio in sella a una gru',
          en: 'A rabbit on a crane',
        },
        body: {
          it: 'Nella Foresta della Seduzione, un coniglio in sella a una gru assale [[nami|Nami]], [[tony-tony-chopper|Chopper]] e [[carrot|Carrot]] a colpi di lancia, ma loro schivano il primo attacco. Lui continua a inseguirli, e Carrot si volta ad affrontarlo: non è un mink, dice, perché non sa usare l’elettro. Una sua scarica abbatte la gru. Randolph salta via e scaglia la lancia dietro di loro; la schivano, e la lancia si pianta nella testa dell’omone sepolto fino al collo lì vicino.',
          en: 'In the Seducing Woods, [[nami|Nami]], [[tony-tony-chopper|Chopper]] and [[carrot|Carrot]] are ambushed by a rabbit riding a crane and swinging a spear, and they dodge his first attack. He keeps after them, and Carrot turns to fight him: he is no mink, she says, because he cannot use electro. A jolt of her own brings the crane down. Randolph leaps clear and hurls his spear after them; they dodge, and it lodges in the head of the big man buried up to his neck nearby.',
        },
      },
    },
    {
      episode: 797,
      chapter: 836,
      value: {
        title: {
          it: 'È stata un’idea della gru',
          en: 'It was the crane’s idea',
        },
        body: {
          it: '[[nami|Nami]] e [[monkey-d-luffy|Rufy]] sono ancora nella Foresta della Seduzione quando la gru e il suo cavaliere tornano in picchiata ad attaccarli. [[charlotte-cracker|Cracker]] lancia un grido e i due si schiantano a terra. Lo Sweet Commander è furioso che Randolph si sia messo in mezzo. Randolph chiede scusa e dà la colpa alla gru: è stata lei a costringerlo a venire. La gru nega.',
          en: '[[nami|Nami]] and [[monkey-d-luffy|Luffy]] are still in the Seducing Woods when the crane and its rider swoop back in to strike. [[charlotte-cracker|Cracker]] shouts, and the pair crash to the ground. The Sweet Commander is furious that Randolph got in his way. Randolph apologises and blames the crane: it made him come. The crane denies it.',
        },
      },
    },
    {
      episode: 815,
      chapter: 849,
      value: {
        title: { it: 'La Carrot sbagliata', en: 'The wrong Carrot' },
        body: {
          it: 'Nella casa di [[charlotte-brulee|Brulee]], dentro il mondo degli specchi, una “Carrot” penzola sopra una pentola bollente, e Randolph si prepara a tagliare la corda. Un sasso lo colpisce: l’ha lanciato dalla soffitta la vera [[carrot|Carrot]], e quella appesa alla corda è una rana. Carrot scende e con un calcio rovescia la pentola addosso a Brulee. Quando Randolph e gli altri accorrono, Carrot sbatte a terra una palla di elettro e la scarica li mette al tappeto.',
          en: 'In [[charlotte-brulee|Brûlée]]’s house inside the mirror world, a “Carrot” dangles over a boiling pot, and Randolph gets ready to cut the rope. A rock hits him: the real [[carrot|Carrot]] has thrown it from the attic, and the one on the rope is a frog. Carrot comes down and kicks the pot over Brûlée. When Randolph and the others rush in, Carrot slams a ball of electro into the floor, and the shock takes them down.',
        },
      },
    },
  ],
  'zeus': [
    {
      episode: 806,
      value: {
        title: { it: 'La nuvola di Big Mom', en: 'Big Mom’s thundercloud' },
        body: {
          it: '[[charlotte-cracker|Cracker]] è sconfitto e [[nami|Nami]] festeggia, ma l’omone dalla testa enorme che si era nascosto lì vicino non si unisce alla gioia. L’ultima volta che è caduto uno Sweet Commander, racconta, [[charlotte-linlin|Big Mom]] infuriata ha scatenato una tempesta che ha travolto subito i nemici. Big Mom ha al suo servizio una nuvola del tuono viva, Zeus, e un sole vivo, [[prometheus|Prometheus]]. L’omone avverte che si infurierà. [[monkey-d-luffy|Rufy]] è ancora deciso a riprendersi [[sanji|Sanji]].',
          en: '[[charlotte-cracker|Cracker]] is beaten and [[nami|Nami]] is celebrating, but the big-headed man who was hiding nearby does not join in. The last time a Sweet Commander fell, he says, an enraged [[charlotte-linlin|Big Mom]] called up a storm, and the enemy was wrecked at once. She has a living thundercloud, Zeus, and a living sun, [[prometheus|Prometheus]]. He warns that she will be furious. [[monkey-d-luffy|Luffy]] still means to get [[sanji|Sanji]] back.',
        },
      },
    },
    {
      episode: 846,
      chapter: 875,
      value: {
        title: { it: 'Nuvole da mangiare', en: 'Thunderclouds to eat' },
        body: {
          it: '[[charlotte-linlin|Big Mom]] insegue la ciurma nella Foresta della Seduzione, e [[nami|Nami]] tiene occupata la nuvola dandole da mangiare piccole nuvole temporalesche, a cui Zeus non sa resistere. [[prometheus|Prometheus]] lo rimprovera. Poi Zeus ingoia l’intero uovo pieno di nuvole di Nami e si gonfia in un enorme nuvolone. Mentre [[sanji|Sanji]] la trascina via di corsa, Nami soffia una raffica di vento contro il nuvolone, e il fulmine che vi si è accumulato si abbatte su Big Mom.',
          en: '[[charlotte-linlin|Big Mom]] is chasing the crew through the Seducing Woods, and [[nami|Nami]] keeps the cloud busy by feeding him her little thunderclouds, which he cannot resist. [[prometheus|Prometheus]] tells him off for it. Then Zeus gobbles up her whole Weather Egg and swells into a huge storm cloud. While [[sanji|Sanji]] keeps her moving, Nami blows a gust of wind into the cloud, and the lightning he is full of comes down on Big Mom.',
        },
      },
    },
    {
      episode: 878,
      chapter: 903,
      value: {
        title: { it: 'Una casa nel bastone', en: 'A home inside the staff' },
        body: {
          it: 'Sulla Thousand Sunny, [[monkey-d-luffy|Rufy]] e [[tony-tony-chopper|Chopper]] insistono con [[sanji|Sanji]] perché accetti la Raid Suit del Germa che gli è stata data. Lui non ne vuole sapere: con la scienza, dice, non vuole avere niente a che fare. [[nami|Nami]] gli risponde mostrandogli il suo Clima-Tact, dove ora vive Zeus.',
          en: 'Aboard the Thousand Sunny, [[monkey-d-luffy|Luffy]] and [[tony-tony-chopper|Chopper]] press [[sanji|Sanji]] to accept the Germa raid suit he has been given. He wants nothing of it: he says he has no use for science. [[nami|Nami]] answers him by showing off her Clima-Tact, where Zeus now lives.',
        },
      },
    },
  ],
  'prometheus': [
    {
      episode: 806,
      value: {
        title: { it: 'Il sole di Big Mom', en: 'Big Mom’s sun' },
        body: {
          it: 'Nella Foresta della Seduzione, l’omone dalla testa enorme che si era nascosto durante lo scontro tra [[monkey-d-luffy|Rufy]] e [[charlotte-cracker|Cracker]] spiega perché non si unisce alla gioia di [[nami|Nami]]. Quando uno Sweet Commander è stato battuto in passato, dice, [[charlotte-linlin|Big Mom]] ha risposto con una tempesta che ha travolto subito i nemici, perché ai suoi ordini ci sono la nuvola del tuono [[zeus|Zeus]] e il sole Prometheus. E avverte che ora lei si infurierà.',
          en: 'In the Seducing Woods, the big-headed man who hid from [[monkey-d-luffy|Luffy]]’s fight with [[charlotte-cracker|Cracker]] explains why he does not share [[nami|Nami]]’s joy. When a Sweet Commander was beaten before, he says, [[charlotte-linlin|Big Mom]] answered with a storm that wrecked the enemy at once, because she commands the thundercloud [[zeus|Zeus]] and the sun Prometheus. He warns that she will be furious now.',
        },
      },
    },
    {
      episode: 846,
      chapter: 875,
      value: {
        title: { it: 'Acqua contro il sole', en: 'Water against the sun' },
        body: {
          it: 'Il sole ha dato fuoco all’albero che trasportava la ciurma, e [[monkey-d-luffy|Rufy]] lo attacca per vendicare l’albero. I pugni rivestiti di Haki non hanno effetto, perché il sole è fatto di fiamme. Allora [[jinbe|Jinbe]] si piazza nel fiume e lo investe con getti d’acqua, e così lo ferma.',
          en: 'The sun has set ablaze the tree that was carrying the crew, and [[monkey-d-luffy|Luffy]] goes after him to avenge it. His Haki-coated punches do nothing, because the sun is made of flames. Then [[jinbe|Jinbe]] stands in the river and blasts him with water, and that stops him.',
        },
      },
    },
  ],
  'napoleon': [
    // Anime only: the manga first shows the sword at chapter 855 (Episode_818
    // Anime Notes).
    {
      episode: 818,
      source: 'episode',
      value: {
        title: { it: 'La spada nel cappello', en: 'The sword in the hat' },
        body: {
          it: '[[zeus|Zeus]] e [[prometheus|Prometheus]] tempestano di colpi [[brook|Brook]] per tutta la Stanza del Tesoro, e non li scalfisce nemmeno la musica dell’anima che aveva funzionato sui soldati degli scacchi. Quando lo scheletro si rialza ancora una volta, i due litigano su chi debba finirlo, e Brook vede il suo varco e si lancia contro [[charlotte-linlin|Big Mom]] in persona. Il bicorno che lei porta in testa è più rapido: Napoleon sfodera una spada nascosta dentro di sé e la abbatte su Brook.',
          en: '[[zeus|Zeus]] and [[prometheus|Prometheus]] batter [[brook|Brook]] all around the Room of Treasure, shrugging off even the soul music that worked on the chess soldiers. When the skeleton drags himself up once more, the two squabble over which of them gets to finish him, and Brook sees his opening and rushes at [[charlotte-linlin|Big Mom]] herself. The bicorne on her head is quicker: Napoleon releases a sword hidden inside him and slams it into Brook.',
        },
      },
    },
    {
      episode: 820,
      chapter: 853,
      value: {
        title: { it: 'Pezzi della sua anima', en: 'Pieces of her soul' },
        body: {
          it: 'Nella Stanza del Tesoro, [[charlotte-linlin|Big Mom]] ha catturato [[brook|Brook]]. Gli dice che non avrebbe mai potuto battere tre dei suoi homie, perché ognuno è fatto con un pezzo della sua anima: [[zeus|Zeus]], [[prometheus|Prometheus]] e Napoleon, il bicorno che lei porta in testa.',
          en: 'In the Room of Treasure, [[charlotte-linlin|Big Mom]] has captured [[brook|Brook]]. She tells him that he could never have beaten three of her homies, because each of them was made with a piece of her own soul: [[zeus|Zeus]], [[prometheus|Prometheus]] and Napoleon, the bicorne on her head.',
        },
      },
    },
  ],
  'lu-feld': [
    {
      episode: 830,
      chapter: 860,
      value: {
        title: {
          it: 'Una carrozza trainata da maiali',
          en: 'A carriage drawn by pigs',
        },
        body: {
          it: 'Una carrozza trainata da maiali porta i pezzi grossi della malavita allo Chateau di Whole Cake, dove li accoglie una folla in festa. Tra loro c’è Du Feld, il re degli strozzini, il Dio dell’abbondanza, che presto si mette a scambiare insulti con il becchino Drug Peclo. [[charlotte-perospero|Perospero]] dà il benvenuto agli ospiti e crea una scala mobile di caramelle che li porta su, al Tea Party di [[charlotte-linlin|Big Mom]].',
          en: 'A carriage drawn by pigs brings the bosses of the underworld to the Whole Cake Chateau, where a cheering crowd greets them. Among them is Lu Feld, the Loan Shark King, the God of Fortune, who is soon trading insults with the undertaker Drug Peclo. [[charlotte-perospero|Perospero]] welcomes the guests and makes a candy escalator to carry them up to [[charlotte-linlin|Big Mom]]’s Tea Party.',
        },
      },
    },
    {
      episode: 841,
      chapter: 871,
      value: {
        title: {
          it: 'Lo scrigno sulla sporgenza',
          en: 'The chest on the ledge',
        },
        body: {
          it: 'Mentre le urla di [[charlotte-linlin|Big Mom]] scuotono il Tea Party, Du Feld si tappa le orecchie con i mochi e punta al Tamatebako, il tesoro dell’Isola degli Uomini-Pesce, per rubarne il contenuto. Prima che riesca ad aprirlo, un altro urlo scaraventa lo scrigno giù dal tetto dello chateau, e lo scrigno finisce su una sporgenza più in basso. [[stussy|Stussy]] lo affronta, e lui cade proprio accanto allo scrigno. Sta per aprirlo quando lo Shigan volante di lei lo mette fuori combattimento. Lo scrigno andrà al Governo Mondiale, dice Stussy, e ottiene da [[morgans|Morgans]] che la colpa del furto ricada su Du Feld. Il corpo di Du Feld si accascia sullo scrigno e lo spinge oltre il bordo.',
          en: 'While [[charlotte-linlin|Big Mom]]’s screams shake the Tea Party, Lu Feld plugs his ears with mochi and goes after the Tamatebako, the treasure of Fish-Man Island, to steal what is inside. Before he can open it, another scream blows the chest off the roof of the chateau, and it lands on a ledge below. [[stussy|Stussy]] confronts him, and he falls down beside the chest. He is about to open it when her Flying Finger Pistol knocks him out: the chest goes to the World Government, she says, and she gets [[morgans|Morgans]] to blame the theft on Lu Feld. His body slumps against the chest and pushes it over the edge.',
        },
      },
    },
  ],
  'jorul': [
    {
      episode: 836,
      chapter: 866,
      value: {
        title: { it: 'Semla prima del digiuno', en: 'Semla before the fast' },
        body: {
          it: 'Sessantatré anni fa, a Erbaf, arrivano al villaggio due giganti antichissimi: Jorl, detto Barba di Cascata, e [[jarul|Jarl]], Barba di Montagna, ex capitani dei Pirati Guerrieri Giganti ed eroi di tutti i giganti. Sono venuti a dividere la semla con i bambini della Casa delle Pecore prima del digiuno. A digiuno iniziato, [[charlotte-linlin|Linlin]] devasta il villaggio chiedendo a gran voce altra semla. Jorl la chiama un dio maligno nel corpo di una bambina e, mentre [[carmel|Carmel]] lo supplica di fermarsi, alza la spada contro di lei.',
          en: 'Sixty-three years ago on Elbaph, two ancient giants come into the village: Jorul, called Waterfall Beard, and [[jarul|Jarul]], Mountain Beard, former captains of the Giant Warrior Pirates and heroes to every giant. They have come to share semla with the children of the Sheep’s House before the fast. Once the fast is under way, [[charlotte-linlin|Linlin]] tears the village apart, screaming for more semla. Jorul calls her an evil god in a child’s body and, while [[carmel|Carmel]] begs him to stop, raises his sword against her.',
        },
      },
    },
    {
      episode: 837,
      chapter: 867,
      value: {
        title: {
          it: 'La caduta di Barba di Cascata',
          en: 'Waterfall Beard falls',
        },
        body: {
          it: 'Jorl cala la spada su [[charlotte-linlin|Linlin]]. La bambina spezza la lama con il braccio nudo, poi scaraventa a terra il vecchio gigante. [[carmel|Carmel]] placa le fiamme del villaggio con quello che i giganti prendono per un miracolo, e la semla del magazzino calma finalmente Linlin. Ferito gravemente, Jorl esorta i giganti a punirla senza trattarla come una bambina. [[jarul|Jarl]] dice che alla sua età Jorl non sopravviverà alle ferite. Jorl infatti muore, e Linlin, al risveglio, non ricorda nulla di quello che ha fatto.',
          en: 'Jorul brings his sword down on [[charlotte-linlin|Linlin]]. The child breaks the blade with her bare arm, then throws the old giant to the ground. [[carmel|Carmel]] stills the flames over the village with what the giants take for a miracle, and semla from the storehouse quiets Linlin at last. Badly hurt, Jorul urges the giants to punish her and not to treat her as a child. [[jarul|Jarul]] says that at his age Jorul will not survive his wounds. Jorul does not survive, and Linlin, once awake, remembers nothing of what she did.',
        },
      },
    },
  ],
  'gion': [
    {
      episode: 887,
      value: {
        title: { it: 'Garp-chan, tuo nipote', en: 'Garp-chan, your grandson' },
        body: {
          it: 'Al Red Port Gion affronta [[monkey-d-garp|Garp]]: [[kaido|Kaido]] e [[charlotte-linlin|Big Mom]] danno la caccia a suo nipote, [[monkey-d-luffy|Rufy]] Cappello di Paglia, e lui ride? Ha davvero intenzione di lasciare che due Imperatori si alleino? Garp risponde che c’è la Reverie, e che chiunque potrebbe fermarli sta scortando i reali. [[tokikake|Tokikake]] si intromette per dire che Big Mom ha di sicuro messo in conto proprio questo, e chiede che cosa abbia detto il capo, [[sakazuki|Sakazuki]]. Gion riferisce la risposta: il Paese di Wano non aderisce al Governo, quindi è fuori dalla loro giurisdizione. Più tardi, quando Garp ricorda come a Marineford le cose superarono ogni previsione, Gion ammette di non aver mai pensato che Cappello di Paglia sarebbe diventato così grande.',
          en: 'At the Red Port, Gion rounds on [[monkey-d-garp|Garp]]: [[kaido|Kaido]] and [[charlotte-linlin|Big Mom]] are after his grandson, Straw Hat [[monkey-d-luffy|Luffy]], and he laughs? Is he really going to let two Emperors join up? Garp answers that it is the time of the Reverie, and everyone who could stop them is escorting royalty. [[tokikake|Tokikake]] cuts in to say Big Mom has surely counted on exactly that, and asks what the boss, [[sakazuki|Sakazuki]], has said. Gion passes it on: the Land of Wano is not an affiliated country, so it lies outside their jurisdiction. Later, when Garp recalls how events at Marineford outran everyone’s expectations, Gion admits she never thought Straw Hat would grow so big.',
        },
      },
    },
  ],
  'tokikake': [
    {
      episode: 887,
      value: {
        title: { it: 'Chiedo scusa, signorina', en: 'Pardon me, young lady' },
        body: {
          it: 'Al Red Port [[gion|Gion]] sta incalzando [[monkey-d-garp|Garp]] sui due Imperatori che danno la caccia a suo nipote quando Tokikake si intromette chiedendo scusa. Si parla di [[charlotte-linlin|Big Mom]], dice: di sicuro ha già messo in conto che la Marina è a corto di uomini, con la Reverie che la tiene occupata a scortare i reali. Poi chiede che cosa abbia detto il capo, [[sakazuki|Sakazuki]], e si sente rispondere che il Paese di Wano non aderisce al Governo, quindi è fuori dalla loro giurisdizione. Garp ride e dice che per ora è meglio non toccarlo. Quando il vecchio ricorda come a Marineford le cose superarono ogni previsione, Tokikake gli ricorda chi ha messo più scompiglio di tutti: suo nipote, [[monkey-d-luffy|Rufy]] Cappello di Paglia.',
          en: 'At the Red Port, [[gion|Gion]] is pressing [[monkey-d-garp|Garp]] about the two Emperors going after his grandson when Tokikake cuts in with an apology. This is [[charlotte-linlin|Big Mom]] they are talking about, he says: she has surely counted on the Marines being short of men, with the Reverie keeping them busy guarding royalty. Then he asks what the boss, [[sakazuki|Sakazuki]], has said, and hears that the Land of Wano is not an affiliated country, so it lies outside their jurisdiction. Garp laughs and says it is best not to touch it for now. When the old man recalls how events at Marineford outran everyone’s expectations, Tokikake reminds him who stirred things up the most: his own grandson, Straw Hat [[monkey-d-luffy|Luffy]].',
        },
      },
    },
  ],
  'eustass-kid': [
    {
      episode: 779,
      chapter: 824,
      value: {
        title: { it: 'Prigioniero di Kaido', en: 'Kaido’s prisoner' },
        body: {
          it: 'In un paese lontano, [[kaido|Kaido]] è ubriaco e furioso: [[donquixote-doflamingo|Do Flamingo]] è stato catturato, e nessuno è riuscito a riprenderselo. Kaido se la prende con i suoi sottoposti e giura che i pirati della Peggiore Generazione, [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] per primi, non sanno con chi hanno a che fare. Uno di loro è già nelle sue mani: Eustass Kidd, chiuso in una cella, pestato e ferito.',
          en: 'In a distant country, [[kaido|Kaido]] is drunk and furious: [[donquixote-doflamingo|Doflamingo]] has been captured, and nobody managed to get him back. Kaido takes it out on his subordinates and swears that the pirates of the Worst Generation, [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] first of all, do not know who they are dealing with. One of them is already in his hands: Eustass Kid, locked in a cell, beaten and wounded.',
        },
      },
    },
  ],
  'capone-bege': [
    {
      episode: 795,
      chapter: 834,
      value: {
        title: { it: 'Giù dalla scogliera', en: 'Over the cliff' },
        body: {
          it: 'Sulla costa di Whole Cake Island, [[pekoms|Pekoms]] è in catene sull’orlo di una scogliera, sopra un mare pieno di squali. Bege gli sta davanti con la sua ciurma, sua moglie [[charlotte-chiffon|Chiffon]] e il loro bambino. Prima dello sparo, Pekoms lo avverte di non sottovalutare [[charlotte-linlin|Big Mom]]. Bege gli spara, e Pekoms precipita in mare.',
          en: 'On the coast of Whole Cake Island, [[pekoms|Pekoms]] stands in chains at the edge of a cliff, above waters full of sharks. Bege faces him with his crew, his wife [[charlotte-chiffon|Chiffon]] and their baby son. Before the shot, Pekoms warns him not to underestimate [[charlotte-linlin|Big Mom]]. Bege shoots him, and Pekoms falls into the sea below.',
        },
      },
    },
    {
      episode: 829,
      chapter: 859,
      value: {
        title: { it: 'Il piano', en: 'The plan' },
        body: {
          it: 'È stato [[jinbe|Jinbe]] a combinare l’incontro, e nel nascondiglio dei Pirati Fire Tank Bege si trova davanti [[monkey-d-luffy|Rufy]], che vuole prenderlo a pugni per quello che ha fatto a [[pekoms|Pekoms]]. Poi Bege spiega come uccideranno [[charlotte-linlin|Big Mom]] durante il tè delle nozze: rompere il ritratto a cui lei tiene di più, così che il suo urlo la indebolisca, e colpirla con le armi di [[caesar-clown|Caesar]]. Rufy farà da esca. Alla fine scapperanno attraverso uno specchio, e quando saranno fuori l’alleanza sarà finita.',
          en: 'It was [[jinbe|Jinbe]] who set up the meeting, and in the Fire Tank Pirates’ hideout Bege finds himself facing [[monkey-d-luffy|Luffy]], who wants to punch him for what he did to [[pekoms|Pekoms]]. Then Bege explains how they will kill [[charlotte-linlin|Big Mom]] at the wedding tea party: break the portrait she treasures most, so that her scream weakens her, and hit her with [[caesar-clown|Caesar]]’s weapons. Luffy will be the bait. At the end they will escape through a mirror, and once they are out the alliance is over.',
        },
      },
    },
    {
      episode: 841,
      chapter: 871,
      value: {
        title: { it: 'Big Father', en: 'Big Father' },
        body: {
          it: 'Al tè delle nozze Bege spara a [[charlotte-katakuri|Katakuri]], ma i proiettili non gli fanno niente. [[monkey-d-luffy|Rufy]] mostra a [[charlotte-linlin|Big Mom]] i pezzi del ritratto, e lei lancia il suo urlo. [[vito|Vito]] e [[gotti|Gotti]] escono dal corpo di Bege con i lanciatori, ma l’urlo fa esplodere i colpi a mezz’aria, e lo specchio per la fuga va in frantumi. Bege diventa allora Big Father, una fortezza con dentro la sua ciurma e i suoi alleati. Katakuri gli tappa i cannoni, Big Mom torna in sé e gli spacca la pietra a pugni, e Bege riprende la sua forma. [[caesar-clown|Caesar]] lo porta via in volo, mentre i Vinsmoke li coprono.',
          en: 'At the wedding tea party Bege shoots [[charlotte-katakuri|Katakuri]], but the bullets do nothing to him. [[monkey-d-luffy|Luffy]] shows [[charlotte-linlin|Big Mom]] the pieces of the portrait, and she lets out her scream. [[vito|Vito]] and [[gotti|Gotti]] come out of Bege’s body with the launchers, but the scream sets the shots off in midair, and the mirror for the escape shatters. So Bege becomes Big Father, a fortress with his crew and his allies inside. Katakuri plugs his cannons, Big Mom comes back to her senses and punches through his stone, and Bege turns back. [[caesar-clown|Caesar]] flies him away while the Vinsmokes cover them.',
        },
      },
    },
    {
      episode: 878,
      chapter: 903,
      value: {
        title: { it: 'Fuori da Totto Land', en: 'Out of Totto Land' },
        body: {
          it: 'Sulla Nostra Castello, Bege vorrebbe avvelenare la torta che deve fermare [[charlotte-linlin|Big Mom]], ma [[sanji|Sanji]] glielo vieta. [[charlotte-chiffon|Chiffon]] gli chiede di portarla fino a Funwari, per lasciare più strada ai pirati di Cappello di Paglia, e Bege tiene la rotta anche quando Big Mom minaccia di bruciare la nave. Lasciano la torta sull’isola, e mentre Big Mom la mangia i Pirati Fire Tank scappano su una nave rubata. Più tardi Bege legge il giornale: la sua taglia è salita, ma il merito di tutto se lo prende [[monkey-d-luffy|Rufy]], e lui non ne è contento.',
          en: 'On the Nostra Castello, Bege wants to poison the cake that is meant to stop [[charlotte-linlin|Big Mom]], but [[sanji|Sanji]] will not let him. [[charlotte-chiffon|Chiffon]] asks him to take her on to Funwari, to give the Straw Hats more distance, and Bege keeps his course even when Big Mom threatens to burn the ship. They leave the cake on the island, and while Big Mom eats it the Fire Tank Pirates escape on a stolen ship. Later Bege reads the newspaper: his bounty has gone up, but [[monkey-d-luffy|Luffy]] gets the credit for everything, and he is not pleased.',
        },
      },
    },
  ],
  'scratchmen-apoo': [
    {
      episode: 774,
      chapter: 821,
      value: {
        title: { it: 'Una chiamata per Kaido', en: 'A call to Kaido' },
        body: {
          it: 'Al largo di Zou, il grande elefante che porta l’isola sul dorso ha spazzato via la flotta di [[jack|Jack]] con la proboscide. Lontano, nel Nuovo Mondo, squilla un lumacofono e risponde [[kaido|Kaido]]. Dall’altra parte c’è Scratchmen Apoo, l’esordiente di Sabaody, con una notizia per il suo capo: hanno perso ogni contatto con Jack.',
          en: 'Off Zou, the great elephant that carries the island on its back has swept [[jack|Jack]]’s fleet out of the sea with its trunk. Far away in the New World, a Den Den Mushi rings, and [[kaido|Kaido]] picks it up. On the other end is Scratchmen Apoo, the rookie from Sabaody, with news for his boss: they have lost all contact with Jack.',
        },
      },
    },
  ],
  'saint-charloss': [
    {
      episode: 886,
      chapter: 907,
      value: {
        title: {
          it: 'Una principessa come animale',
          en: 'A princess for a pet',
        },
        body: {
          it: 'Alla Reverie, nella piazza di Mary Geoise, Sant Charloss fa afferrare [[shirahoshi|Shirahoshi]] da un suo schiavo gigante: vuole farne il suo animale domestico. Chi prova ad aiutarla viene fermato da [[rob-lucci|Lucci]] e dal CP0, perché quello che vuole un dio gli va dato. [[neptune|Nettuno]] è pronto ad attaccare, a costo di una guerra. Poi un altro Nobile Mondiale, [[donquixote-mjosgard|Donquijote Myosgard]], colpisce Charloss in faccia con una mazza chiodata, chiede scusa a Nettuno e ordina di lasciare andare la principessa: deve un debito al regno di Ryugu.',
          en: 'At the Levely, in the plaza of Mary Geoise, Saint Charloss has one of his giant slaves seize [[shirahoshi|Shirahoshi]]: he wants her as his pet. Anyone who tries to help her is stopped by [[rob-lucci|Lucci]] and CP0, because whatever a god wants he must be given. [[neptune|Neptune]] is ready to attack, even at the cost of a war. Then another World Noble, [[donquixote-mjosgard|Donquixote Mjosgard]], strikes Charloss in the face with a spiked club, apologises to Neptune and orders the princess set free: he owes the Ryugu Kingdom a debt.',
        },
      },
    },
  ],
  'jewelry-bonney': [
    {
      episode: 888,
      chapter: 908,
      value: {
        title: { it: 'Oltre il cancello', en: 'Through the gate' },
        body: {
          it: 'Alla Reverie, travestita da una delle ospiti reali, Bonney arriva al cancello che porta al territorio dei Nobili Mondiali. Le guardie la mandano indietro, ma quando il cancello si apre per lasciar passare [[saint-charloss|Sant Charloss]] ferito, lei lo attraversa senza che nessuno se ne accorga. Dall’altra parte [[rosward|Sant Roswald]] cavalca come uno schiavo [[bartholomew-kuma|Orso Bartholomew]], e lo colpisce e lo pugnala per capriccio. Bonney lo guarda con le lacrime agli occhi: non lo perdonerà mai.',
          en: 'At the Levely, disguised as one of the royal guests, Bonney reaches the gate to the World Nobles’ domain. The guards send her back, but when the gate opens to let the wounded [[saint-charloss|Saint Charloss]] through, she slips past without anyone noticing. On the other side [[rosward|Saint Roswald]] is riding [[bartholomew-kuma|Bartholomew Kuma]] like a slave, hitting him and stabbing him on a whim. Bonney watches with tears in her eyes: she will never forgive it.',
        },
      },
    },
  ],
  'charlotte-pudding': [
    {
      episode: 786,
      chapter: 831,
      value: {
        title: { it: 'Il Caffè Caramel', en: 'Café Caramel' },
        body: {
          it: 'A Cacao Island [[monkey-d-luffy|Rufy]] e [[tony-tony-chopper|Chopper]] vengono sorpresi a mangiarsi un caffè, e la giovane proprietaria interviene: è stata lei ad assumerli per smontarlo, dice Pudding alla polizia. Più tardi, davanti a una cioccolata in un altro caffè, Rufy la ringrazia, e lei ringrazia lui per aver trovato buono il suo locale: la ricetta l’ha inventata lei. [[nami|Nami]] dice che non possono fermarsi a lungo, ma Pudding offre prima un tè. Mentre lo prepara chiede come si chiamano, e Rufy dice il suo nome prima che Nami riesca a fermarlo. Pudding resta sconvolta.',
          en: 'On Cacao Island, [[monkey-d-luffy|Luffy]] and [[tony-tony-chopper|Chopper]] are caught eating a café, and its young owner steps in: she hired them to take it down, Pudding tells the police. Later, over chocolate at another café, Luffy thanks her, and she thanks him back for calling her café delicious; she made its recipe herself. [[nami|Nami]] says they cannot stay long, but Pudding offers them tea first. While she makes it she asks their names, and Luffy gives his before Nami can stop him. Pudding is aghast.',
        },
      },
    },
    {
      episode: 787,
      chapter: 831,
      value: {
        title: { it: 'Una via segreta', en: 'A secret route' },
        body: {
          it: 'Pudding è la figlia di [[charlotte-linlin|Big Mom]] promessa a [[sanji|Sanji]], e i suoi ospiti si rivelano suoi compagni di ciurma. Afferra un coltello, e [[pedro|Pedro]] le punta contro la spada finché i Cappello di Paglia non calmano gli animi. Allora Pudding spiega: la sua famiglia è enorme, e sua madre combina i matrimoni dei figli per rendere più forte la ciurma. È così che deve sposare Sanji. Invece di denunciare gli intrusi, disegna loro la mappa di una via segreta per Whole Cake Island, e [[nami|Nami]] e gli altri la ringraziano e se ne vanno.',
          en: 'Pudding is the daughter of [[charlotte-linlin|Big Mom]] who is to marry [[sanji|Sanji]], and her guests turn out to be his crewmates. She grabs a knife, and [[pedro|Pedro]] holds his sword to her until the Straw Hats calm things down. Then Pudding explains: her family is huge, and her mother arranges her children’s marriages to make her crew stronger. That is how she is to marry Sanji. Instead of reporting the intruders, she draws them a map of a secret route to Whole Cake Island, and [[nami|Nami]] and the others thank her and go.',
        },
      },
    },
    {
      episode: 810,
      chapter: 845,
      value: {
        title: { it: 'Sotto la maschera', en: 'Behind the mask' },
        body: {
          it: 'A pranzo con i Vinsmoke, Pudding passa di nascosto a [[sanji|Sanji]] un biglietto: devono parlare da soli. Nella sua stanza si scusa per la costa, dove aveva promesso di portarlo dalla sua ciurma senza mai arrivarci. Chi sposa qualcuno della sua famiglia riceve le manette esplosive, spiega. Sanji si toglie la maschera e le mostra il viso che gli ha lasciato la sua famiglia. Pudding piange e gli chiede scusa per quello che sua madre gli sta facendo passare, e promette che il loro matrimonio non sarà un inferno come la sua famiglia. Sanji la stringe a sé e le dice che domani la sposerà.',
          en: 'At lunch with the Vinsmokes, Pudding slips [[sanji|Sanji]] a note: they need to talk alone. In her room she apologises for the coast, where she had promised to bring him to his crew and never came. Everyone who marries into her family is given the exploding cuffs, she says. Sanji takes off his mask and shows her the face his family left him. Pudding weeps and apologises for what her mother is putting him through, and promises their marriage will not be a hell like his family. Sanji holds her, and tells her he will marry her tomorrow.',
        },
      },
    },
    {
      episode: 817,
      chapter: 850,
      value: {
        title: { it: 'Il terzo occhio', en: 'The third eye' },
        body: {
          it: 'Nella sua stanza, con [[vinsmoke-reiju|Reiju]] legata a una sedia da un homie di gelatina, Pudding scoppia a ridere, e in mezzo alla fronte le compare un terzo occhio. Non ha mai voluto sposare [[sanji|Sanji]]. Il suo amore era una recita per ingannare lui e i Cappello di Paglia, e domani l’intera famiglia Vinsmoke sarà massacrata alle nozze perché [[charlotte-linlin|Big Mom]] possa prendersi l’esercito di cloni di Germa. Poco prima, nella biblioteca dei prigionieri, aveva sussurrato lo stesso a [[monkey-d-luffy|Rufy]] e a [[nami|Nami]]: sparerà a Sanji durante la cerimonia. Fuori dalla finestra, sotto la pioggia battente, Sanji ha sentito ogni parola.',
          en: 'In her room, with [[vinsmoke-reiju|Reiju]] tied to a chair by a jelly homie, Pudding bursts out laughing, and a third eye shows in the middle of her forehead. She never meant to marry [[sanji|Sanji]]. Her love was an act to fool him and the Straw Hats, and tomorrow the whole Vinsmoke family will be massacred at the wedding so that [[charlotte-linlin|Big Mom]] can take Germa’s clone army. Earlier, in the Prisoner Library, she whispered the same to [[monkey-d-luffy|Luffy]] and [[nami|Nami]]: she will shoot Sanji at the ceremony. Outside her window, in the pouring rain, Sanji has heard every word.',
        },
      },
    },
    {
      episode: 818,
      chapter: 851,
      value: {
        title: { it: 'Una striscia di pellicola', en: 'A strip of film' },
        body: {
          it: 'Pudding continua a prendere in giro [[sanji|Sanji]] davanti a [[vinsmoke-reiju|Reiju]], il suo viso gonfio e la sua proposta. Ma Reiju si sta indebolendo per la ferita, e alle nozze deve esserci. Così Pudding le infila una mano nella testa e ne tira fuori i ricordi come una striscia di pellicola. Taglia il loro incontro e ci monta il ricordo di un soldato colpito da un proiettile vagante, perché nessuno venga a sapere che cosa è successo. Poi rimette su il suo viso dolce e fa portare Reiju in infermeria.',
          en: 'Pudding goes on mocking [[sanji|Sanji]] in front of [[vinsmoke-reiju|Reiju]], his swollen face and his proposal. But Reiju is growing weak from her wound, and she has to be at the wedding. So Pudding reaches into her head and pulls her memories out as a strip of film. She cuts out their meeting and splices in a soldier’s memory of being hit by a stray bullet, so that nobody will learn what happened. Then she puts her sweet face back on and has Reiju taken to the infirmary.',
        },
      },
    },
    FIRST_TO_SAY_IT,
    {
      episode: 834,
      chapter: 864,
      value: {
        title: { it: 'Ingannare se stessa', en: 'Deceiving herself' },
        body: {
          it: 'Appena [[sanji|Sanji]] l’ha portata via dalla torta che crolla, Pudding gli si rivolta contro e spara, una volta dopo l’altra. Vuole che lui capisca che lei è la nemica che lo ha ingannato per ucciderlo. Lui schiva ogni colpo, poi le chiede se non stia ingannando anche se stessa, e per un attimo lei vacilla. Giura che porterà a termine il lavoro, ma suo fratello [[charlotte-daifuku|Daifuku]] le dice che il suo tempo è scaduto e la colpisce, scaraventandola da parte.',
          en: 'Once [[sanji|Sanji]] has carried her off the collapsing cake, Pudding turns on him and fires again and again. She wants him to see that she is the enemy who fooled him in order to kill him. He dodges every shot, then asks whether she is fooling herself as well, and for a moment she wavers. She swears she will finish the job, but her brother [[charlotte-daifuku|Daifuku]] says her time is up and strikes her aside.',
        },
      },
    },
    {
      episode: 844,
      chapter: 873,
      value: {
        title: {
          it: 'Una torta da Cacao Island',
          en: 'A cake from Cacao Island',
        },
        body: {
          it: 'Con il castello in rovina e [[charlotte-linlin|Big Mom]] che si scatena per la città in cerca della torta nuziale che non ha mai mangiato, i suoi figli non sanno come prepararne un’altra in tempo. Poi arriva Pudding, sul suo homie volante, con un piano. Farà una chiffon cake al cioccolato a Cacao Island, dove ha tutti gli ingredienti, con l’aiuto di [[charlotte-chiffon|Chiffon]]. Ai suoi fratelli e sorelle basta mandare lì la madre.',
          en: 'With the chateau in ruins and [[charlotte-linlin|Big Mom]] rampaging through the city for the wedding cake she never ate, her children have no idea how to make another in time. Then Pudding arrives on her flying homie with a plan. She will make a chocolate chiffon cake on Cacao Island, where she has every ingredient, with the help of [[charlotte-chiffon|Chiffon]]. All her brothers and sisters have to do is send their mother there.',
        },
      },
    },
    {
      episode: 845,
      chapter: 874,
      value: {
        title: { it: 'Chiedere a Chiffon', en: 'Asking Chiffon' },
        body: {
          it: 'Pudding raggiunge la nave in fuga di [[capone-bege|Bege]] e chiede di parlare con sua sorella [[charlotte-chiffon|Chiffon]]. Chiffon intuisce subito che la madre ha una delle sue crisi e che Pudding ha bisogno di lei, e si rifiuta di tornare. Pudding le dice che [[charlotte-linlin|Big Mom]] ucciderà [[sanji|Sanji]] e i Cappello di Paglia, e che lei vuole fermare la madre per salvarli. Chiede l’aiuto di Chiffon.',
          en: 'Pudding catches up with [[capone-bege|Bege]]’s fleeing ship and asks to speak to her sister [[charlotte-chiffon|Chiffon]]. Chiffon guesses at once that their mother is having one of her fits and that Pudding needs her, and she refuses to come back. Pudding tells her that [[charlotte-linlin|Big Mom]] will kill [[sanji|Sanji]] and the Straw Hats, and that she wants to stop their mother to save them. She asks for Chiffon’s help.',
        },
      },
    },
    {
      episode: 848,
      chapter: 876,
      value: {
        title: { it: 'Due Pudding', en: 'Two Puddings' },
        body: {
          it: 'Pudding e [[charlotte-chiffon|Chiffon]] scendono in volo verso i Cappello di Paglia, in fuga da [[charlotte-linlin|Big Mom]] nella Foresta della Seduzione. [[monkey-d-luffy|Rufy]] è furioso con Pudding per averli ingannati. Lei prova a spiegarsi, ma basta uno sguardo a [[sanji|Sanji]] per farla innamorare, e un attimo dopo ride della loro morte imminente, poi torna innamorata. Chiffon prende in mano la situazione e chiede a Sanji di aiutarle a preparare una torta per la madre, e lui accetta. Quando è a bordo, Pudding aiuta i Cappello di Paglia a raggiungere la costa, e i tre volano via verso Cacao Island.',
          en: 'Pudding and [[charlotte-chiffon|Chiffon]] fly down to the Straw Hats as they flee [[charlotte-linlin|Big Mom]] through the Seducing Woods. [[monkey-d-luffy|Luffy]] is furious with Pudding for lying to them. She tries to explain, but one look at [[sanji|Sanji]] leaves her lovestruck, and the next moment she is laughing at their coming deaths, then lovestruck again. Chiffon takes over and asks Sanji to help them bake a cake for their mother, and he agrees. Once he is aboard, Pudding helps the Straw Hats on their way to the coast, and the three fly off towards Cacao Island.',
        },
      },
    },
    {
      episode: 852,
      chapter: 880,
      value: {
        title: { it: 'Trentuno cuochi', en: 'Thirty-one chefs' },
        body: {
          it: 'A Cacao Island Pudding porta [[charlotte-chiffon|Chiffon]] in manette, come se fosse una prigioniera, mentre [[sanji|Sanji]] si nasconde tra le pieghe del suo homie volante. Alla fabbrica dei dolci aspettano i trentuno migliori cuochi di Whole Cake Island. Pudding li fa entrare uno alla volta e tira fuori i loro ricordi, così che credano che le nozze siano andate bene e che la prima torta sia stata rovinata dal maltempo. Poi comincia il lavoro: Chiffon cuoce la chiffon cake, Pudding prepara il cioccolato e Sanji un ingrediente segreto tutto suo.',
          en: 'On Cacao Island, Pudding brings in [[charlotte-chiffon|Chiffon]] in handcuffs, as if she were a prisoner, while [[sanji|Sanji]] hides in the folds of her flying homie. Whole Cake Island’s thirty-one best chefs are waiting at the Sweets Factory. Pudding calls them in one at a time and pulls out their memories, so that they believe the wedding went smoothly and the first cake was ruined by bad weather. Then the work begins: Chiffon bakes the chiffon cake, Pudding makes the chocolate, and Sanji prepares a secret ingredient of his own.',
        },
      },
    },
    {
      episode: 877,
      chapter: 902,
      value: {
        title: { it: 'Un’ultima richiesta', en: 'One last request' },
        body: {
          it: 'A Cacao Island la gente acclama Pudding per la torta che ha calmato [[charlotte-linlin|Big Mom]]. Lei la sente da un vicolo, e sa che il merito non è suo. Poco prima, negli ultimi momenti con [[sanji|Sanji]] prima che i Cappello di Paglia salpassero, gli aveva chiesto un’ultima cosa: un bacio. Poi gli aveva tolto dalla testa quel ricordo ed era scappata, lasciandolo a chiedersi che cosa volesse. Ora i Cappello di Paglia se ne sono andati, e Pudding siede nel vicolo e piange.',
          en: 'On Cacao Island the townspeople hail Pudding for the cake that calmed [[charlotte-linlin|Big Mom]]. From an alley she hears them, and knows the credit is not hers. Earlier, in her last moments with [[sanji|Sanji]] before the Straw Hats sailed, she asked him for one last thing: a kiss. Then she took the memory of it out of his head and ran, leaving him wondering what she had wanted. Now the Straw Hats are gone, and Pudding sits in the alley and cries.',
        },
      },
    },
    {
      episode: 1093,
      chapter: 1064,
      value: {
        title: {
          it: 'Prigioniera di Barbanera',
          en: 'A prisoner of Blackbeard',
        },
        body: {
          it: 'In una cella a bordo di una delle navi dei Pirati di Barbanera, Pudding è prigioniera. L’hanno portata via da Totto Land [[kuzan|Kuzan]] e [[van-augur|Van Ooger]]. Fuori la nave è sotto l’attacco della ciurma di [[trafalgar-law|Law]], caduta in un’imboscata di [[marshall-d-teach|Barbanera]], ma i pirati che la sorvegliano restano calmi. Sono sicuri che il loro capitano vincerà.',
          en: 'In a cell aboard one of the Blackbeard Pirates’ ships, Pudding is a prisoner. [[kuzan|Kuzan]] and [[van-augur|Van Augur]] took her away from Totto Land. Outside, the ship is under attack from [[trafalgar-law|Law]]’s crew, whom [[marshall-d-teach|Blackbeard]] ambushed, but the pirates guarding her stay calm. They are sure their captain will win.',
        },
      },
    },
  ],
  'charlotte-perospero': [
    {
      episode: 795,
      chapter: 834,
      value: {
        title: { it: 'Due settimane', en: 'Two weeks' },
        body: {
          it: 'Per ordine della madre, Perospero, il suo primogenito e ministro delle caramelle, ha costruito su Whole Cake Island una copia esatta del laboratorio di [[caesar-clown|Caesar]], fatta di caramella rinforzata con il ferro. Ora ci porta lo scienziato. Caesar ha due settimane per finire il farmaco che [[charlotte-linlin|Big Mom]] gli ha pagato, gli dice Perospero; se non sarà pronto, verrà trasformato in caramella e leccato. In mano Perospero tiene il cuore di Caesar, e lo stringe per farlo sussultare.',
          en: 'On his mother’s orders, Perospero, her eldest son and minister of candy, has built an exact copy of [[caesar-clown|Caesar]]’s laboratory on Whole Cake Island, out of candy reinforced with iron. Now he brings the scientist to it. Caesar has two weeks to finish the drug [[charlotte-linlin|Big Mom]] paid him for, Perospero tells him; if it is not ready, he will be turned into candy and licked. In his hand Perospero holds Caesar’s heart, and he squeezes it to make him flinch.',
        },
      },
    },
    {
      episode: 830,
      chapter: 860,
      value: {
        title: { it: 'Una scala mobile di caramella', en: 'A candy escalator' },
        body: {
          it: 'Il giorno delle nozze gli ultimi invitati arrivano in ritardo, i boss della malavita, e Perospero è lì ad accoglierli al castello. [[charlotte-linlin|Big Mom]] detesta i ritardatari, li avverte, così fa salire una scala mobile di caramella che li porta dritti alla sala sul tetto. Gli ospiti la ammirano mentre salgono. Giù in basso, Perospero distribuisce lecca-lecca ai bambini che aspettano lì vicino e dice loro che tra pochi minuti potranno mangiarsi la scala.',
          en: 'On the day of the wedding the last guests arrive late, the bosses of the underworld, and Perospero is there to welcome them at the chateau. [[charlotte-linlin|Big Mom]] hates latecomers, he warns them, so he raises a moving staircase of candy that carries them straight up to the venue on the roof. The guests marvel at it as they ride. Down below, Perospero hands lollipops to the children waiting nearby and tells them they can eat the staircase in a few minutes.',
        },
      },
    },
    {
      episode: 839,
      chapter: 869,
      value: {
        title: { it: 'Un muro di caramella', en: 'A wall of candy' },
        body: {
          it: 'I Vinsmoke sono liberi e hanno indosso le Raid Suit, e Perospero ammira quelle famose tute anche mentre cerca di legarli di nuovo con la caramella. Loro sfuggono alla sua ondata, e [[vinsmoke-ichiji|Ichiji]] gli tira un pugno in faccia. Lui non resta a terra a lungo. Quando [[capone-bege|Bege]], diventato una fortezza, punta i cannoni contro [[charlotte-linlin|Big Mom]], Perospero alza un muro di caramella per proteggerla, poi indurisce la caramella intorno alle braccia e alle gambe della fortezza perché non possa muoversi. L’intera alleanza è sotto assedio.',
          en: 'The Vinsmokes are free and in their raid suits, and Perospero marvels at the famous suits even as he tries to bind them in candy again. They slip past his wave, and [[vinsmoke-ichiji|Ichiji]] punches him in the face. He does not stay down for long. When [[capone-bege|Bege]], now a fortress, turns his cannons on [[charlotte-linlin|Big Mom]], Perospero throws up a wall of candy to shield her, and then he hardens candy around the fortress’s arms and legs so that it cannot move. The whole alliance is under siege.',
        },
      },
    },
    {
      episode: 844,
      chapter: 873,
      value: {
        title: { it: 'La torta di riserva', en: 'The spare cake' },
        body: {
          it: 'Con il castello crollato e [[charlotte-linlin|Big Mom]] scatenata in cerca della sua torta nuziale, la famiglia è disperata. Perospero si fa avanti con una bugia: c’era una torta di riserva, e i Cappello di Paglia l’hanno rubata. Big Mom parte all’inseguimento, ma prima lo avverte che, se scoprirà che ha mentito, lo ucciderà. Perospero resta lì a tremare. Una buona torta nuziale richiede giorni, e gli ingredienti non ce li hanno più. Poi arriva [[charlotte-pudding|Pudding]] con un piano per prepararne una a Cacao Island, e lui torna a respirare.',
          en: 'With the chateau fallen and [[charlotte-linlin|Big Mom]] rampaging for her wedding cake, the family is desperate. Perospero steps forward with a lie: there was a spare cake, and the Straw Hats stole it. Big Mom storms off after them, but first she warns him that if she finds out he lied, she will kill him. Perospero is left shaking. A good wedding cake takes days, and they no longer have the ingredients. Then [[charlotte-pudding|Pudding]] arrives with a plan to bake one on Cacao Island, and he breathes again.',
        },
      },
    },
    {
      episode: 849,
      chapter: 877,
      value: {
        title: { it: 'La vergine di caramella', en: 'The candy maiden' },
        body: {
          it: 'Sulla Thousand Sunny, [[brook|Brook]] e [[tony-tony-chopper|Chopper]] sono tornati a riprendersi la nave dai Pirati di Big Mom. Perospero aveva offerto loro di fuggire, e loro hanno rifiutato, così li ricopre di caramella: quando li avrà avvolti, dice, penetrerà dentro di loro e li trasformerà in caramella. Poi i Cappello di Paglia risalgono a bordo di corsa, ancora inseguiti da [[charlotte-linlin|Big Mom]]. Perospero scaglia contro di loro una vergine di ferro di caramella irta di punte, ma [[monkey-d-luffy|Rufy]] la manda in pezzi con un pugno infuocato.',
          en: 'On the Thousand Sunny, [[brook|Brook]] and [[tony-tony-chopper|Chopper]] have come back to take their ship from the Big Mom Pirates. Perospero offered them a chance to run, and they refused, so he covers them in candy: once it closes over them, he says, it will seep in and turn them into candy too. Then the Straw Hats come running back aboard, still chased by [[charlotte-linlin|Big Mom]]. Perospero sends a candy iron maiden full of spikes at them, but [[monkey-d-luffy|Luffy]] smashes it with a burning punch.',
        },
      },
    },
    {
      episode: 850,
      chapter: 878,
      value: {
        title: { it: 'Le bombe di Pedro', en: 'Pedro’s bombs' },
        body: {
          it: 'Cinque anni fa Perospero aveva portato [[pedro|Pedro]] fuori da Totto Land sulla sua nave, dopo che [[charlotte-linlin|Big Mom]] aveva tolto cinquant’anni di vita al mink, e aveva preso in giro il nome della sua ciurma. Ora, sulla costa, ha imprigionato la Thousand Sunny nella caramella, e Pedro gli salta addosso. Perospero lo blocca e lo inchioda a terra, vantandosi della sua forza, finché Pedro non accende le bombe che ha sotto la giacca. Quando il fumo si dirada Perospero è ancora in piedi, ma ha perso il braccio destro, e può solo imprecare mentre la Sunny si libera.',
          en: 'Five years ago, Perospero took [[pedro|Pedro]] out of Totto Land on his own ship, after [[charlotte-linlin|Big Mom]] had taken fifty years of the mink’s life, and mocked the name of his crew. Now, on the coast, he has trapped the Thousand Sunny in candy, and Pedro leaps at him. Perospero blocks him and pins him down, boasting of his strength, until Pedro lights the bombs inside his coat. When the smoke clears Perospero is still standing, but his right arm is gone, and he can only curse as the Sunny breaks free.',
        },
      },
    },
    {
      episode: 851,
      chapter: 879,
      value: {
        title: { it: 'Un braccio di caramella', en: 'An arm of candy' },
        body: {
          it: 'Perospero si fa un nuovo braccio destro di caramella, e maledice [[pedro|Pedro]] per questo, perché il braccio si scioglierà ogni volta che berrà un tè caldo. Ora ha un conto in sospeso con i Cappello di Paglia. In sella a [[napoleon|Napoleon]], stende sul mare una lunga lingua di caramella in movimento, e su quella [[charlotte-linlin|Big Mom]] si lancia all’inseguimento della Thousand Sunny alla testa della sua flotta.',
          en: 'Perospero makes himself a new right arm out of candy, and curses [[pedro|Pedro]] for it, because the arm will melt whenever he drinks hot tea. He has a score to settle with the Straw Hats now. Riding on [[napoleon|Napoleon]], he lays a moving path of candy across the sea, and on it [[charlotte-linlin|Big Mom]] walks out after the Thousand Sunny at the head of her fleet.',
        },
      },
    },
    {
      episode: 864,
      chapter: 890,
      value: {
        title: { it: 'Se lo ricorda', en: 'She remembers' },
        body: {
          it: 'Seguendo l’inseguimento sulla sua caramella, Perospero vede [[charlotte-linlin|Big Mom]] diventare sempre più magra e debole mentre la sua voglia non passa, e non l’ha mai vista durare tanto. Poi viene a sapere che la torta di [[charlotte-pudding|Pudding]] è uscita in mare, ma a bordo della nave di [[capone-bege|Bege]], e va nel panico: non può più fidarsene. Big Mom piomba sulla Sunny in cerca della torta rubata. Quando [[jinbe|Jinbe]] le dice che non c’è nessuna torta, lei si ricorda che questo farebbe di Perospero un bugiardo da uccidere, e Perospero resta sconvolto che non lo abbia dimenticato.',
          en: 'Following the chase on his candy, Perospero watches [[charlotte-linlin|Big Mom]] grow thinner and weaker as her craving drags on, and he has never seen it last this long. Then he hears that [[charlotte-pudding|Pudding]]’s cake has come out to sea, but aboard [[capone-bege|Bege]]’s ship, and he panics: he can no longer trust it. Big Mom tears onto the Sunny looking for the stolen cake. When [[jinbe|Jinbe]] tells her there is none, she remembers that this would make Perospero a liar she must kill, and Perospero is aghast that she has not forgotten.',
        },
      },
    },
    {
      episode: 875,
      chapter: 900,
      value: {
        title: { it: 'La fine della voglia', en: 'The end of the craving' },
        body: {
          it: 'Al largo di Funwari Island, Perospero guarda sua madre dare i primi morsi alla torta arrivata con la nave di [[capone-bege|Bege]]. Lei cade all’indietro, e lui teme il peggio, ma poi piange di gioia: è proprio la torta nuziale che cercava. Perospero continua a credere che fosse avvelenata e che semplicemente non le abbia fatto nulla. Mentre lei la divora, chiama tutte le isole di Totto Land per annunciare che la furia di [[charlotte-linlin|Big Mom]] è finita, e in tutto il paese la gente esulta.',
          en: 'Off Funwari Island, Perospero watches his mother take her first bites of the cake from [[capone-bege|Bege]]’s ship. She falls back, and he fears the worst, but then she weeps with joy: this is the wedding cake she has been looking for. Perospero still believes it was poisoned and simply did her no harm. While she tears into it, he calls every island of Totto Land to announce that [[charlotte-linlin|Big Mom]]’s rampage is over, and all over the country people cheer.',
        },
      },
    },
    {
      episode: 924,
      chapter: 930,
      value: {
        title: { it: 'Su per la cascata', en: 'Up the waterfall' },
        body: {
          it: 'I Pirati di Big Mom arrivano a Wano con una sola nave, trainata su per la grande cascata dalle carpe. Gli uomini di [[kaido|Kaido]] aprono il fuoco per affondarla, e Perospero blocca le palle di cannone con la caramella mentre i suoi fratelli e sorelle distruggono i cannoni. Le carpe salgono sempre più in alto. Proprio quando la nave arriva in cima, qualcosa piomba in volo sulla prua e la ferma di colpo. La nave si rovescia e ricade giù per la cascata, e [[charlotte-linlin|Big Mom]] finisce in mare.',
          en: 'The Big Mom Pirates come for Wano with a single ship, pulled up the great waterfall by carp. [[kaido|Kaido]]’s men open fire to sink it, and Perospero blocks the cannonballs with candy while his brothers and sisters destroy the guns. The carp climb higher and higher. Just as the ship reaches the top, something comes flying down at its bow and stops it dead. The ship flips over and falls back down the waterfall, and [[charlotte-linlin|Big Mom]] goes over the side into the sea.',
        },
      },
    },
    {
      episode: 997,
      chapter: 987,
      value: {
        title: { it: 'Un alleato inatteso', en: 'An unlikely ally' },
        body: {
          it: 'Sua madre si è alleata con [[kaido|Kaido]], e Perospero arriva a Onigashima da solo, scalando la cascata che la nave non era riuscita a risalire. Sulla riva trova [[marco|Marco]], un tempo suo nemico, e i due combattono fianco a fianco contro le truppe di Kaido fino all’ingresso dell’isola.',
          en: 'His mother has made an alliance with [[kaido|Kaido]], and Perospero comes to Onigashima on his own, climbing the waterfall the ship could not. At the shore he finds [[marco|Marco]], once his enemy, and the two of them fight Kaido’s troops side by side on the way to the island’s entrance.',
        },
      },
    },
    {
      episode: 1021,
      chapter: 1006,
      value: {
        title: {
          it: 'Che cosa vuol dire la ciurma di un Imperatore',
          en: 'What an Emperor’s crew means',
        },
        body: {
          it: 'Al cancello del castello di [[kaido|Kaido]], [[charlotte-linlin|Big Mom]] tiene [[marco|Marco]] per il collo, e Perospero tende un arco di caramella per colpirlo. Prima che possa scoccare, [[carrot|Carrot]] e [[wanda|Wanda]] gli piombano addosso sotto la luna piena. Carrot, ancora in lutto per [[pedro|Pedro]], gli dà la colpa della sua morte. Perospero le sconfigge entrambe.',
          en: 'At the gate of [[kaido|Kaido]]’s castle, [[charlotte-linlin|Big Mom]] holds [[marco|Marco]] by the neck, and Perospero draws a bow of candy to shoot him. Before he can fire, [[carrot|Carrot]] and [[wanda|Wanda]] fly at him under the full moon. Carrot, still grieving for [[pedro|Pedro]], blames him for his death. Perospero beats them both.',
        },
      },
    },
    {
      episode: 1051,
      chapter: 1026,
      value: {
        title: { it: 'Torna la luna', en: 'The moon comes back' },
        body: {
          it: 'Dentro lo Skull Dome di Onigashima, [[nekomamushi|Gatto-vipera]] si avventa su Perospero, giurando di vendicare [[pedro|Pedro]], e lo sbalza fuori dalla cupola. Fuori, sotto la luna piena, Gatto-vipera assume la sua forma lunare, e lo scontro tra i due si trascina. Quando la luna torna a splendere da dietro le nuvole, Gatto-vipera colpisce con lo stile a una spada di [[kozuki-oden|Oden]], e il colpo mette Perospero fuori combattimento.',
          en: 'Inside the Skull Dome on Onigashima, [[nekomamushi|Nekomamushi]] comes for Perospero, swearing to avenge [[pedro|Pedro]], and knocks him out of the dome. Outside, under the full moon, Nekomamushi takes his moonlit form, and the fight between them drags on. When the moon shines out again from behind the clouds, Nekomamushi strikes with the one-sword style of [[kozuki-oden|Oden]], and the blow knocks Perospero out.',
        },
      },
    },
  ],
  'charlotte-cracker': [
    {
      episode: 796,
      chapter: 835,
      value: {
        title: {
          it: 'Nella Foresta della Seduzione',
          en: 'Into the Seducing Woods',
        },
        body: {
          it: 'Cracker è il decimo figlio di [[charlotte-linlin|Big Mom]] e uno dei tre Sweet Commander della sua ciurma, un uomo massiccio. Nella Foresta della Seduzione [[monkey-d-luffy|Rufy]] e [[nami|Nami]] hanno trovato un uomo sepolto fino al collo. Cracker viene a prenderli tutti e tre.',
          en: 'Cracker is [[charlotte-linlin|Big Mom]]’s tenth son and one of the three Sweet Commanders of her crew, a hulking man. In the Seducing Woods, [[monkey-d-luffy|Luffy]] and [[nami|Nami]] have found a man buried up to his neck in the ground. Cracker comes for the three of them.',
        },
      },
    },
    {
      episode: 798,
      chapter: 837,
      value: {
        title: { it: 'Pretzel', en: 'Pretzel' },
        body: {
          it: '[[charlotte-linlin|Big Mom]] ha mandato Cracker perché [[monkey-d-luffy|Rufy]] ha sconfitto [[donquixote-doflamingo|Do Flamingo]], e con i Vinsmoke in arrivo l’indomani non c’è tempo da perdere. Sta per uccidere [[pound|Pound]], con il permesso di sua madre, quando Rufy gli allontana il braccio con un calcio. Cracker si tocca gli arti e questi si moltiplicano, e ogni nuova mano regge una spada o uno scudo. La sua spada, Pretzel, non ha uguali, dice. Un affondo rivestito di Haki sfonda l’Haki di Rufy e lo scaraventa attraverso la foresta. Già una volta Big Mom lo aveva mandato contro [[urouge|Urouge]], e lui lo aveva schiacciato.',
          en: '[[charlotte-linlin|Big Mom]] has sent Cracker because [[monkey-d-luffy|Luffy]] beat [[donquixote-doflamingo|Doflamingo]], and with the Vinsmokes arriving tomorrow there is no time to play. He is about to kill [[pound|Pound]], with his mother’s blessing, when Luffy kicks his arm away. Cracker taps his own limbs and they multiply, each new hand holding a sword or a shield. His sword, Pretzel, has no equal, he says. A Haki-coated thrust breaks through Luffy’s own Haki and sends him flying through the forest. Once before, Big Mom sent him after [[urouge|Urouge]], and he crushed him.',
        },
      },
    },
    {
      episode: 799,
      chapter: 838,
      value: {
        title: {
          it: 'L’uomo dentro l’armatura',
          en: 'The man inside the armour',
        },
        body: {
          it: 'Cracker blocca [[monkey-d-luffy|Rufy]] sotto i suoi scudi e gli dice che, se anche arrivasse da [[sanji|Sanji]], Sanji respingerebbe il suo vecchio capitano per vivere da reale. Furioso, Rufy sfonda la sua difesa con il Gear Fourth, e Cracker sembra sanguinare. Poi il suo pugno manda in pezzi Pretzel e con lei l’intero corpo di Cracker, e dal guscio rotto si sporge un uomo più piccolo che gli ferisce il braccio. È il vero Cracker. Il gigante era un’armatura di biscotto fatta con il suo potere, e lui può farne quante vuole. Intorno a lui si alzano soldati di biscotto.',
          en: 'Cracker pins [[monkey-d-luffy|Luffy]] under his shields and tells him that, if he reached [[sanji|Sanji]], Sanji would turn his old captain away to live as a royal. Furious, Luffy breaks through with Gear Fourth, and Cracker seems to bleed. Then his fist shatters Pretzel and Cracker’s whole body with it, and from inside the broken shell a smaller man leans out and cuts Luffy’s arm. That is the real Cracker. The giant was a suit of biscuit he made with his power, and he can make as many as he likes. Biscuit soldiers rise around him.',
        },
      },
    },
    {
      episode: 806,
      chapter: 843,
      value: {
        title: { it: 'Undici ore', en: 'Eleven hours' },
        body: {
          it: 'Lo scontro con [[monkey-d-luffy|Rufy]] va avanti per ore. [[nami|Nami]] ammorbidisce con la pioggia i soldati di biscotto di Cracker e Rufy se li mangia, e Cracker, sfinito, continua a farne altri, sicuro che prima o poi il nemico scoppierà. Presto Rufy è così pieno che si regge a stento in piedi, e Cracker carica per finirlo con Pretzel. Ma Rufy si gonfia in un’enorme forma rotonda, e la spada gli affonda nel corpo, trascinando dentro anche Cracker. Poi Rufy lo spara fuori, e Cracker vola attraverso i suoi stessi soldati, fuori dalla foresta e fino a Sweet City.',
          en: 'The fight with [[monkey-d-luffy|Luffy]] goes on for hours. [[nami|Nami]] softens Cracker’s biscuit soldiers with rain and Luffy eats them, and Cracker, exhausted, keeps making more, sure that sooner or later his enemy will burst. Luffy is soon so full he can barely stand, and Cracker charges to finish him with Pretzel. But Luffy swells up into a huge round form, and the sword sinks into his body, dragging Cracker in with it. Then Luffy fires him out again, and Cracker flies through his own soldiers, out of the forest and all the way to Sweet City.',
        },
      },
    },
    {
      episode: 1093,
      chapter: 1064,
      value: {
        title: { it: 'Congelato', en: 'Frozen' },
        body: {
          it: 'Due membri dei Pirati di Barbanera, [[kuzan|Kuzan]] e [[van-augur|Van Ooger]], arrivano a Totto Land per prendere [[charlotte-pudding|Pudding]], la sorella di Cracker. Cracker li affronta per impedire che la portino via, e perde. Kuzan lo congela, e i due pirati si portano via Pudding. Cracker resta indietro, chiuso nel ghiaccio.',
          en: 'Two of the Blackbeard Pirates, [[kuzan|Kuzan]] and [[van-augur|Van Augur]], come to Totto Land for Cracker’s sister [[charlotte-pudding|Pudding]]. Cracker fights them to stop them from taking her, and loses. Kuzan freezes him solid, and the two pirates carry Pudding away. Cracker is left behind, frozen in the ice.',
        },
      },
    },
  ],
  'vinsmoke-judge': [
    {
      episode: 793,
      chapter: 837,
      value: {
        title: { it: 'La spada che gli lancia', en: 'The sword he throws' },
        body: {
          it: 'Judge entra nella stanza dove [[sanji|Sanji]] siede con [[vinsmoke-reiju|Reiju]] e saluta il figlio che non vede da anni. Sanji si rifiuta di chiamarlo padre. Judge gli chiede che cosa abbia fatto a [[vinsmoke-yonji|Yonji]], forte com’è suo fratello, e Sanji risponde che evidentemente lui è più forte. Allora la sistemeranno fuori, dice Judge, con la forza. Davanti ai soldati accorsi a guardare, Sanji para la lancia con una gamba indurita dall’Haki, e Judge resta sorpreso. Gli lancia una spada: da bambino lo ha addestrato a usarla. Sanji la rifiuta. Le sue mani servono per cucinare.',
          en: 'Judge walks into the room where [[sanji|Sanji]] sits with [[vinsmoke-reiju|Reiju]] and greets the son he has not seen in years. Sanji refuses to call him father. Judge asks what he did to [[vinsmoke-yonji|Yonji]], strong as his brother is, and Sanji answers that he must simply be stronger. Then they will settle it outside, Judge says, by force. In front of the soldiers who run to watch, Sanji blocks the spear with a leg hardened by Haki, and Judge is taken aback. He throws him a sword: he trained him with one as a boy. Sanji refuses it. His hands are for cooking.',
        },
      },
    },
    {
      episode: 794,
      chapter: 837,
      value: {
        title: { it: 'Un figlio mai voluto', en: 'A son he never wanted' },
        body: {
          it: 'Dopo il duello Judge entra nella stanza dove [[vinsmoke-reiju|Reiju]] sta curando [[sanji|Sanji]]. I suoi soldati, dice, sono addestrati a morire per i loro comandanti in qualunque momento. Sanji gli chiede perché non li usi per conquistare il North Blue, e Judge risponde che l’alleanza con [[charlotte-linlin|Big Mom]] renderà certo quel sogno, e che a suggellarla serve un matrimonio. Non voleva consegnarle uno dei suoi preziosi figli, così è andato a cercare quello che aveva buttato via. Judge non ha mai considerato davvero Sanji un figlio. Poi Reiju chiude due manette d’oro ai polsi di Sanji. Esploderanno se prova a scappare, dice Judge, e le chiavi le ha solo Big Mom.',
          en: 'After the duel, Judge comes into the room where [[vinsmoke-reiju|Reiju]] is treating [[sanji|Sanji]]. His soldiers, he says, are trained to die for their commanders at a moment’s notice. Sanji asks why he does not use them to conquer the North Blue, and Judge answers that the alliance with [[charlotte-linlin|Big Mom]] will make that dream certain, and a marriage seals it. He would not hand one of his precious sons to her, so he went after the son he had thrown away. He has never truly thought of Sanji as a son. Then Reiju locks golden cuffs on Sanji’s wrists. They will explode if he runs, Judge says, and only Big Mom holds the keys.',
        },
      },
    },
    {
      episode: 801,
      chapter: 839,
      value: {
        title: { it: 'La fotografia', en: 'The photograph' },
        body: {
          it: 'A colazione nella sala del trono, con tutti e cinque i figli di nuovo a casa, Judge pregusta quello che porterà l’alleanza. Quando [[vinsmoke-niji|Niji]] se la prende con la capocuoca e [[sanji|Sanji]] la difende, Judge ferma il calcio di Niji e tira fuori una fotografia di [[zeff|Zef]]. Grazie a [[charlotte-linlin|Big Mom]], dice, sanno esattamente dov’è il Baratie, e possono colpirlo quando vogliono. La foto gliel’ha portata [[baron-tamago|Baron Tamago]], insieme alle manette di Sanji. È il primo e ultimo avvertimento: se Sanji lo sfida ancora, Zef muore. Poi Judge gli dice di prepararsi per il pranzo con Big Mom e [[charlotte-pudding|Pudding]].',
          en: 'At breakfast in the throne room, with all five of his children back home, Judge looks forward to what the alliance will bring. When [[vinsmoke-niji|Niji]] turns on the head chef and [[sanji|Sanji]] stands up for her, Judge stops Niji’s kick and takes out a photograph of [[zeff|Zeff]]. Thanks to [[charlotte-linlin|Big Mom]], he says, they know exactly where the Baratie is, and they can strike it whenever they like. [[baron-tamago|Tamago]] brought him the photo along with Sanji’s cuffs. This is the first and last warning: if Sanji defies him again, Zeff dies. Then Judge tells him to be ready for lunch with Big Mom and [[charlotte-pudding|Pudding]].',
        },
      },
    },
    {
      episode: 803,
      chapter: 840,
      value: {
        title: { it: 'Il suo capolavoro', en: 'His greatest achievement' },
        body: {
          it: 'Prima che nascessero i suoi figli, Judge era uno scienziato. Insieme a un altro scienziato ha decifrato il Lineage Factor, lo schema degli esseri viventi, e quando il Governo Mondiale ha messo fuori legge quelle ricerche le ha portate avanti in segreto nel Regno di Germa, dove gli hanno dato i suoi soldati clonati. Quando i figli erano piccoli li ha messi in fila davanti a sé e ha detto loro che erano il suo capolavoro: aveva modificato i loro corpi perché, con l’addestramento, diventassero comandanti più forti di qualunque umano. Poi un rapporto gli ha detto che [[sanji|Sanji]] non aveva nessuna delle modifiche. Judge ha trovato il bambino mentre dava da mangiare a un topo il piatto che aveva cucinato, gli ha detto di smetterla di servire gli altri e ha gettato topo e piatto dalla finestra.',
          en: 'Before his children were born, Judge was a scientist. With another scientist he unlocked the Lineage Factor, the blueprint of living things, and when the World Government outlawed the work he carried it on in secret in Germa, where it gave him his clone soldiers. When his children were small, he stood them before him and told them they were his greatest achievement: he had changed their bodies so that, with training, they would grow into commanders stronger than any human. Then a report came that [[sanji|Sanji]] had none of the changes. Judge found the boy feeding a rat the dish he had cooked, told him to stop serving others, and threw rat and plate out of the window.',
        },
      },
    },
    {
      episode: 804,
      chapter: 841,
      value: {
        title: {
          it: 'Non dire mai che sei mio figlio',
          en: 'Never say you are my son',
        },
        body: {
          it: 'Il Regno di Germa entra nell’East Blue, e mentre le truppe di Judge attaccano il paese di Cozia, lui sorprende [[sanji|Sanji]] a cercare la chiave della sua maschera di ferro. Là fuori, gli dice Judge, uno come lui, un uomo comune, è destinato a morire. E la cosa gli fa piacere: la sua umanità gli ha impedito di uccidere il bambino, e così il figlio debole sparirà lo stesso. Gli chiede soltanto una cosa in cambio. Sanji non dovrà mai dire a nessuno di essere figlio di Judge, perché è l’unica cosa di cui Judge si vergogna.',
          en: 'The Germa Kingdom crosses into the East Blue, and while Judge’s troops attack the country of Cozia, he catches [[sanji|Sanji]] searching for the key to his iron mask. Out in the world, Judge tells him, a commoner like him is sure to die. And he is glad of it: his own humanity stopped him from killing the boy, and this way his weak son will be gone all the same. He asks only one thing in return. Sanji must never tell anyone that he is Judge’s son, because he is the one thing Judge is ashamed of.',
        },
      },
    },
    {
      episode: 815,
      chapter: 849,
      value: {
        title: {
          it: 'Pudding sotto il loro tetto',
          en: 'Pudding under their roof',
        },
        body: {
          it: 'Dopo pranzo [[charlotte-linlin|Big Mom]] mostra ai Vinsmoke le creature rare che tiene in vita dentro i suoi libri. Judge osserva quante razze vivano a Totto Land e chiede come mai non abbia visto neanche un gigante. Il volto di Big Mom si incupisce per un istante: semplicemente non ne ha ancora incontrato uno, risponde. Più tardi, nella loro stanza degli ospiti, [[vinsmoke-yonji|Yonji]] chiede dove vivranno [[sanji|Sanji]] e [[charlotte-pudding|Pudding]] dopo le nozze. Nel Regno di Germa, risponde Judge. Con lei sotto il loro tetto, Big Mom, che in fondo è una pirata, non potrà approfittarsi di loro una volta fatta l’alleanza.',
          en: 'After lunch, [[charlotte-linlin|Big Mom]] shows the Vinsmokes the rare creatures she keeps alive inside her books. Judge notes how many races live in Totto Land and asks why he has not seen a single giant. Big Mom’s face darkens for a moment; he simply has not met one yet, she says. Later, in their guest room, [[vinsmoke-yonji|Yonji]] asks where [[sanji|Sanji]] and [[charlotte-pudding|Pudding]] will live once they are married. In the Germa Kingdom, Judge answers. With her under their roof, Big Mom, who is a pirate after all, will not be able to take advantage of them once the alliance is made.',
        },
      },
    },
    {
      episode: 834,
      chapter: 864,
      value: {
        title: { it: 'Legati al tavolo', en: 'Bound to the table' },
        body: {
          it: 'Il matrimonio è nel caos, ma il piano di [[charlotte-linlin|Big Mom]] va avanti. Le caramelle di [[charlotte-perospero|Perospero]] si induriscono intorno ai Vinsmoke e li legano alle sedie del loro tavolo, e i figli di Big Mom li circondano con le pistole puntate. Judge capisce finalmente che l’alleanza era una trappola, e si infuria per il tradimento. I suoi figli no: [[vinsmoke-ichiji|Ichiji]], [[vinsmoke-niji|Niji]] e [[vinsmoke-yonji|Yonji]] prendono alla leggera l’idea di morire e ci scherzano sopra.',
          en: 'The wedding has fallen into chaos, but [[charlotte-linlin|Big Mom]]’s plan goes on. [[charlotte-perospero|Perospero]]’s candy hardens around the Vinsmokes and binds them to their seats at the table, and Big Mom’s children surround them with guns drawn. Judge understands at last that the alliance was a trap, and he rages at the betrayal. His sons do not: [[vinsmoke-ichiji|Ichiji]], [[vinsmoke-niji|Niji]] and [[vinsmoke-yonji|Yonji]] take the thought of their own deaths lightly and joke about it.',
        },
      },
    },
    {
      episode: 835,
      chapter: 865,
      value: {
        title: { it: 'Senza Raid Suit', en: 'No raid suits' },
        body: {
          it: 'Ancora legato alla sedia, Judge si rammarica ad alta voce di non aver portato le Raid Suit, e [[charlotte-perospero|Perospero]] lo prende in giro: chi porta le armi al matrimonio del proprio figlio? A Judge non resta che piangere. Poi [[monkey-d-luffy|Rufy]] scatena l’urlo di [[charlotte-linlin|Big Mom]], e i suoi figli crollano intorno al tavolo con le mani sulle orecchie. [[sanji|Sanji]] corre dalla sua famiglia, spezza le caramelle a calci e li libera, mentre [[tony-tony-chopper|Chopper]] distribuisce i tappi per le orecchie. Judge è di nuovo libero.',
          en: 'Still bound to his chair, Judge wishes aloud that they had brought their raid suits, and [[charlotte-perospero|Perospero]] mocks him for it: who brings weapons to his son’s wedding? Judge can only weep. Then [[monkey-d-luffy|Luffy]] sets off [[charlotte-linlin|Big Mom]]’s scream, and her children fall around the table with their hands over their ears. [[sanji|Sanji]] runs for his family, breaks the candy apart with his kicks and sets them free, while [[tony-tony-chopper|Chopper]] hands out earplugs. Judge is free again.',
        },
      },
    },
    {
      episode: 840,
      chapter: 870,
      value: {
        title: { it: 'Non più padre e figlio', en: 'No longer father and son' },
        body: {
          it: 'Dentro la fortezza di [[capone-bege|Bege]], mentre [[charlotte-linlin|Big Mom]] ne martella le mura, Judge chiede a [[sanji|Sanji]] perché li abbia salvati dopo come lo hanno trattato. Sanji risponde che l’uomo che chiama padre si vergognerebbe di lui se ridesse della morte del suo stesso sangue, e lui non potrebbe più guardarlo in faccia. Poi afferra Judge e gli dice che il Vinsmoke Sanji che ha lasciato Germa è morto tanto tempo fa, proprio come voleva lui, e che loro due non sono più padre e figlio. Judge lo accetta. Promette di non avvicinarsi mai più a Sanji, né all’East Blue.',
          en: 'Inside [[capone-bege|Bege]]’s fortress, while [[charlotte-linlin|Big Mom]] pounds at its walls, Judge asks [[sanji|Sanji]] why he saved them after the way they treated him. Sanji answers that the man he calls his father would be ashamed of him if he laughed at his own blood dying, and he could never face him again. Then he grabs Judge and tells him that the Vinsmoke Sanji who left Germa died long ago, just as Judge wished, and that the two of them are no longer father and son. Judge accepts it. He promises never to come near Sanji, or the East Blue, again.',
        },
      },
    },
    {
      episode: 842,
      chapter: 871,
      value: {
        title: {
          it: 'Il sogno dei suoi antenati',
          en: 'The dream of his forefathers',
        },
        body: {
          it: 'All’aperto, Judge si lancia in volo contro [[charlotte-linlin|Big Mom]] con la lancia. Lei ha tradito il sogno del Regno di Germa, le grida, la gloria che ha passato la vita a cercare di riconquistare, e lui si vergogna di essersi fatto ingannare così facilmente. Big Mom lo ferma senza fatica. Promette di fare buon uso della scienza di Germa, e il colpo successivo gli manda in pezzi l’elmo e lo mette fuori combattimento. Judge resta a terra privo di sensi, e lei si prepara a finire lui e la sua famiglia.',
          en: 'Out in the open, Judge flies at [[charlotte-linlin|Big Mom]] with his spear. She has betrayed the dream of the Germa Kingdom, he shouts, the glory he has spent his life trying to win back, and he is ashamed of how easily she fooled him. Big Mom stops him with ease. She promises to put Germa’s science to good use, and her next blow shatters his helmet and knocks him out. Judge lies senseless, and she gets ready to finish him and his family.',
        },
      },
    },
    {
      episode: 874,
      chapter: 899,
      value: {
        title: { it: 'Perché lui', en: 'Why him' },
        body: {
          it: 'Al largo di Cacao Island la flotta di Germa apre il fuoco sulle navi di [[charlotte-smoothie|Smoothie]] per coprire la fuga della Thousand Sunny. Quando la Sunny passa accanto alla nave principale di Germa, Judge chiama [[monkey-d-luffy|Rufy]]: perché mai qualcuno dovrebbe rischiare di invadere Totto Land per [[sanji|Sanji]]? Elenca tutti i difetti che hanno impedito a Sanji di diventare il soldato perfetto, nel corpo e nella mente. Rufy si limita a salutarlo. Poi chiede alla sua ciurma perché Judge stesse elencando i pregi di Sanji.',
          en: 'Off Cacao Island the Germa fleet opens fire on [[charlotte-smoothie|Smoothie]]’s ships to cover the Thousand Sunny’s escape. As the Sunny passes the main Germa ship, Judge calls out to [[monkey-d-luffy|Luffy]]: why would anyone risk invading Totto Land for [[sanji|Sanji]]? He lists every flaw that kept Sanji from becoming the perfect soldier, body and mind. Luffy only says goodbye. Then he asks his crew why Judge was listing Sanji’s good points.',
        },
      },
    },
  ],
  'charlotte-katakuri': [
    {
      episode: 825,
      chapter: 860,
      value: {
        title: {
          it: 'Arriva uno Sweet Commander',
          en: 'A Sweet Commander arrives',
        },
        body: {
          it: 'Katakuri è il secondo figlio della famiglia Charlotte e uno dei tre Sweet Commander dei Pirati di Big Mom. Prima del tea party in cui sua sorella [[charlotte-pudding|Pudding]] deve sposare [[sanji|Sanji]], arriva allo Whole Cake Chateau, dove regna sua madre. È altissimo, e una grande sciarpa di piume gli copre la bocca e gli ricade sulle spalle.',
          en: 'Katakuri is the second son of the Charlotte family and one of the three Sweet Commanders of the Big Mom Pirates. Before the tea party at which his sister [[charlotte-pudding|Pudding]] is to marry [[sanji|Sanji]], he comes to Whole Cake Chateau, where his mother rules. He is very tall, and a large scarf of feathers covers his mouth and falls over his shoulders.',
        },
      },
    },
    {
      episode: 830,
      chapter: 860,
      value: {
        title: {
          it: 'Come sarebbe finita la storia',
          en: 'How the story would have ended',
        },
        body: {
          it: 'Alla porta delle nozze un invitato di nome Jigra pretende di entrare senza essere perquisito, e [[capone-bege|Bege]] glielo nega. Prima che Jigra finisca il suo racconto, una gelatina lanciata dall’alto gli trapassa la testa. Katakuri, seduto sopra il cancello, spiega a Bege come sarebbe finita la storia: Jigra era venuto a vendicare suo padre e avrebbe sparato a due uomini di Bege. Bege capisce che cosa significa. Katakuri ha allenato il suo Haki dell’osservazione fino a vedere un po’ nel futuro, e questo lo rende la minaccia più grande per il suo piano.',
          en: 'At the door to the wedding, a guest called Jigra insists on going in without being searched, and [[capone-bege|Bege]] refuses. Before Jigra can finish his story, a jellybean flicked from above goes through his head. Katakuri, sitting over the gate, tells Bege how the story would have ended: Jigra had come to take revenge for his father and would have shot two of Bege’s men. Bege understands what this means. Katakuri has trained his Observation Haki so far that he can see a little into the future, and that makes him the greatest threat to Bege’s plan.',
        },
      },
    },
    {
      episode: 832,
      chapter: 862,
      value: {
        title: { it: 'Il colpo mancato', en: 'The shot that missed' },
        body: {
          it: 'All’altare [[charlotte-pudding|Pudding]] cade in ginocchio invece di sparare a [[sanji|Sanji]], e [[charlotte-linlin|Big Mom]] fa segno al prete di farlo lui. Katakuri prevede che il prete mancherà il colpo, così lancia lui stesso una gelatina contro Sanji. Sanji la schiva, la gelatina colpisce il prete, e Sanji alza su Katakuri uno sguardo furioso. Tutta la sala si fa tesa. Katakuri si alza e si mette davanti a sua madre: vede arrivare qualcosa che non può fermare.',
          en: 'At the altar [[charlotte-pudding|Pudding]] falls to her knees instead of shooting [[sanji|Sanji]], and [[charlotte-linlin|Big Mom]] signals the priest to do it. Katakuri foresees that the priest will miss, so he flicks a jellybean at Sanji himself. Sanji dodges it, the jellybean strikes the priest instead, and Sanji glares up at Katakuri. The whole venue turns tense. Katakuri gets to his feet and moves in front of his mother: he can see something coming that he cannot stop.',
        },
      },
    },
    {
      episode: 833,
      chapter: 863,
      value: {
        title: { it: 'Quello vero', en: 'The real one' },
        body: {
          it: 'Mentre dalla torta che crolla escono a frotte delle copie di [[monkey-d-luffy|Rufy]], dalla gamba di Katakuri parte una massa bianca e appiccicosa che inghiotte il Rufy vero prima che arrivi al ritratto. [[charlotte-linlin|Big Mom]] si arrabbia con il figlio per essersi intromesso, finché lui non le dice di aver previsto che Rufy puntava al ritratto. Solo chi è vicino alla famiglia sa che cosa significhi per lei, dice Katakuri, e pretende di sapere chi l’ha detto a Rufy. [[jinbe|Jinbe]] libera Rufy ammorbidendo la massa appiccicosa, lo avverte che il corpo di Katakuri è fatto di mochi e dice a Big Mom che è stato lui a parlare.',
          en: 'As copies of [[monkey-d-luffy|Luffy]] pour out of the collapsing cake, a sticky white mass shoots from Katakuri’s leg and swallows the real Luffy before he can reach the portrait. [[charlotte-linlin|Big Mom]] is angry with her son for meddling, until he tells her he foresaw Luffy going for it. Only those close to the family know what the portrait means to her, Katakuri says, and he demands to know who told Luffy. [[jinbe|Jinbe]] frees Luffy, softening the sticky mass, warns him that Katakuri’s body is made of mochi, and tells Big Mom it was he who told.',
        },
      },
    },
    {
      episode: 838,
      chapter: 868,
      value: {
        title: { it: 'Tappi per le orecchie', en: 'Earplugs' },
        body: {
          it: 'Katakuri ordina a [[capone-bege|Bege]] di sparare a [[monkey-d-luffy|Rufy]], e Bege si rifiuta. Katakuri si lancia dietro a Rufy, lasciando che i proiettili di Bege gli passino attraverso il corpo di mochi, e grida a [[charlotte-perospero|Perospero]] di sbrigarsi a uccidere i Vinsmoke. È troppo tardi. Rufy mostra a [[charlotte-linlin|Big Mom]] il ritratto rotto, e il suo urlo atterra tutti, Katakuri compreso. Quando riesce di nuovo a muoversi, si tappa le orecchie con il mochi e dà gli stessi tappi ai suoi fratelli e sorelle, perché possano continuare a combattere.',
          en: 'Katakuri orders [[capone-bege|Bege]] to shoot [[monkey-d-luffy|Luffy]], and Bege refuses. Katakuri races after Luffy, letting Bege’s bullets pass through his mochi body, and shouts to [[charlotte-perospero|Perospero]] to hurry and kill the Vinsmokes. It is too late. Luffy shows [[charlotte-linlin|Big Mom]] the broken portrait, and her scream brings everyone down, Katakuri too. When he can move again, he stops his ears with mochi and hands the same earplugs to his brothers and sisters, so that they can fight on.',
        },
      },
    },
    {
      episode: 843,
      chapter: 872,
      value: {
        title: { it: 'Due squadre all’inseguimento', en: 'Two pursuit teams' },
        body: {
          it: 'Mentre [[caesar-clown|Caesar]] cerca di portare via [[capone-bege|Bege]] in volo oltre il muro, Katakuri gli sbarra già la strada. [[vinsmoke-ichiji|Ichiji]] lo attacca, e Katakuri ne esce illeso e lo abbatte. Poi crolla il castello stesso, e Katakuri afferra al volo sua sorella Galette mentre precipita. Quando il castello è diventato una torta morbida e i nemici sono scappati, fa formare a [[charlotte-daifuku|Daifuku]] due squadre all’inseguimento, una per i Cappello di Paglia e una per la ciurma di Bege.',
          en: 'As [[caesar-clown|Caesar]] tries to fly [[capone-bege|Bege]] out over the wall, Katakuri is already standing in his way. [[vinsmoke-ichiji|Ichiji]] attacks him, and Katakuri comes out of it unhurt and beats him down. Then the chateau itself topples, and Katakuri catches his sister Galette as she falls. When the castle has been turned into soft cake and the enemies have slipped away, he has [[charlotte-daifuku|Daifuku]] form two pursuit teams, one for the Straw Hats and one for Bege’s crew.',
        },
      },
    },
    {
      episode: 849,
      chapter: 877,
      value: {
        title: { it: 'In attesa sulla Sunny', en: 'Waiting on the Sunny' },
        body: {
          it: 'Attraverso gli specchi di [[charlotte-brulee|Brulee]], Katakuri e i suoi soldati salgono sulla Thousand Sunny e aspettano che i Cappello di Paglia tornino. Quando la ciurma arriva con [[charlotte-linlin|Big Mom]] ancora alle calcagna, Katakuri prevede l’Haki di [[monkey-d-luffy|Rufy]] e rimanda i soldati nello specchio. Rufy lo raggiunge con un pugno, e Katakuri lo para allungando un braccio di mochi. I colpi di Rufy gli passano attraverso il corpo senza fargli niente, e Katakuri lo atterra.',
          en: 'Through [[charlotte-brulee|Brûlée]]’s mirrors, Katakuri and his soldiers board the Thousand Sunny and lie in wait for the Straw Hats to come back to it. When the crew returns with [[charlotte-linlin|Big Mom]] still on their heels, Katakuri foresees [[monkey-d-luffy|Luffy]]’s Haki and sends the soldiers back into the mirror. Luffy reaches him with a punch, and Katakuri parries it with a stretched arm of mochi. Luffy’s blows pass through his body without doing any harm, and Katakuri knocks him down.',
        },
      },
    },
    {
      episode: 850,
      chapter: 878,
      value: {
        title: { it: 'Uno contro uno', en: 'One on one' },
        body: {
          it: 'Sul ponte della Thousand Sunny, Katakuri vede [[pedro|Pedro]] farsi saltare in aria per abbattere [[charlotte-perospero|Perospero]], e non riesce a crederci. Mentre i Cappello di Paglia preparano la nave alla fuga, lui si muove per fermarli. [[carrot|Carrot]] gli si scaglia contro, e lui la inchioda a terra sotto il piede. Poi [[monkey-d-luffy|Rufy]] lo stringe in una mano gigante e, afferrando con l’altra [[charlotte-brulee|Brulee]] in uno specchio, trascina entrambi nel Mirro-World. Rufy manda in frantumi lo specchio che porta alla Sunny. Ora è uno contro uno.',
          en: 'On the deck of the Thousand Sunny, Katakuri watches [[pedro|Pedro]] blow himself up to take [[charlotte-perospero|Perospero]] down, and cannot believe it. As the Straw Hats ready the ship to escape, he moves to stop them. [[carrot|Carrot]] goes at him, and he pins her under his foot. Then [[monkey-d-luffy|Luffy]] wraps a giant hand around him and, grabbing [[charlotte-brulee|Brûlée]] in a mirror with the other, pulls the two of them into the Mirro-World. Luffy smashes the mirror back to the Sunny behind them. Now it is one on one.',
        },
      },
    },
    {
      episode: 856,
      chapter: 883,
      value: {
        title: { it: 'L’ora della merenda', en: 'Snack time' },
        body: {
          it: 'Convinto di aver sepolto [[monkey-d-luffy|Rufy]] sotto una montagna di mochi, Katakuri chiama la sua merenda. I suoi cuochi portano enormi ciambelle, e dentro una casa di mochi, dove nessuno può vederlo, lui le mangia sdraiato sulla schiena, senza sciarpa e con l’enorme bocca scoperta. Poi Rufy, che si è aperto la strada mangiando, entra e lo sorprende. Katakuri è furioso che qualcuno lo abbia visto così. Quando i suoi cuochi si lasciano sfuggire qualcosa che lui prende per un commento sulla sua bocca, li abbatte, e si rivolta contro Rufy.',
          en: 'Sure that he has buried [[monkey-d-luffy|Luffy]] under a mountain of mochi, Katakuri calls for his snack. His chefs bring great doughnuts, and inside a house of mochi, where no one can see, he eats them lying on his back, his scarf off and his huge mouth bare. Then Luffy, who has eaten his way out, walks in on him. Katakuri is furious that anyone has seen him like this. When his chefs blurt out something he takes as a remark about his mouth, he strikes them down, and turns on Luffy.',
        },
      },
    },
    {
      episode: 858,
      chapter: 885,
      value: {
        title: { it: 'Lasciato indietro', en: 'Left behind' },
        body: {
          it: 'In Gear Fourth, [[monkey-d-luffy|Rufy]] mette a segno un colpo dopo l’altro, e capisce che la vera forza di Katakuri è il suo Haki dell’osservazione, non il mochi. Katakuri ritrova la calma e riprende il sopravvento. Quando osserva che Rufy presto si sgonfierà, Rufy si rende conto che il suo Gear Fourth sta per esaurirsi e scappa, con Katakuri alle costole. Poi Rufy afferra [[charlotte-brulee|Brulee]] da uno specchio e fugge dal Mirro-World attraverso di esso. Katakuri prova ad afferrarli, ma è troppo tardi e resta indietro.',
          en: 'In Gear Fourth, [[monkey-d-luffy|Luffy]] lands blow after blow, and he works out that Katakuri’s real strength is his Observation Haki, not his mochi. Katakuri regains his composure and the upper hand. When he remarks that Luffy will soon shrivel up, Luffy realises his Gear Fourth is about to run out and flees, with Katakuri after him. Then Luffy grabs [[charlotte-brulee|Brûlée]] from a mirror and escapes the Mirro-World through it. Katakuri reaches for them too late and is left behind.',
        },
      },
    },
    A_MANS_DUEL,
    {
      episode: 871,
      chapter: 896,
      value: {
        title: { it: 'Lontano nel futuro', en: 'Far into the future' },
        body: {
          it: 'Nel Mirro-World, Katakuri e [[monkey-d-luffy|Rufy]] si colpiscono a vicenda con gli ultimi colpi. Il terreno cede sotto Rufy, che precipita nella buca. Katakuri resta in piedi ancora un poco, poi crolla anche lui. Ma quando Rufy risale, Katakuri si rialza un’ultima volta e gli sbarra la strada. Tornerà ad abbattere la loro madre? Rufy risponde di sì: diventerà il Re dei Pirati. Katakuri gli dice che guarda molto lontano nel futuro, e cade.',
          en: 'In the Mirro-World, Katakuri and [[monkey-d-luffy|Luffy]] land their last blows on each other. The ground gives way under Luffy, and he falls into the hole. Katakuri stays standing a little longer before he too goes down. Then, as Luffy climbs out, Katakuri gets up once more and stands in his way. Will he come back and take down their mother? Luffy says he will: he is going to be King of the Pirates. Katakuri tells him he is looking far into the future, and falls.',
        },
      },
    },
    {
      episode: 877,
      chapter: 902,
      value: {
        title: { it: 'Mai sulla schiena', en: 'Never on his back' },
        body: {
          it: 'Katakuri si sveglia nel Mirro-World con [[charlotte-brulee|Brulee]] che gli cura le ferite. Lo ha visto rialzarsi solo per cadere sulla schiena, e lui ammette che la storia secondo cui non si sdraia mai sulla schiena è una bugia. Da bambini mangiava le sue ciambelle con la bocca in bella vista e picchiava chiunque ne ridesse, finché i bulli non si vendicarono tagliando il viso a lei. Da allora si è coperto la bocca. Ora chiede che fine abbiano fatto i Cappello di Paglia. Sono fuggiti da Totto Land, dice lei, e Katakuri sorride.',
          en: 'Katakuri wakes in the Mirro-World with [[charlotte-brulee|Brûlée]] tending his wounds. She saw him get up only to fall on his back, and he admits that the story of him never lying on his back is a lie. When they were children he ate his doughnuts with his mouth on full display and beat up anyone who laughed at it, until the bullies took their revenge by cutting her face. From then on he covered his mouth. Now he asks what became of the Straw Hats. They have escaped Totto Land, she says, and Katakuri smiles.',
        },
      },
    },
  ],
  'charlotte-smoothie': [
    {
      episode: 812,
      chapter: 854,
      value: {
        title: { it: 'A guardia dei Poneglyph', en: 'Guarding the Poneglyphs' },
        body: {
          it: 'Nella Stanza del Tesoro, [[baron-tamago|Baron Tamago]] spiega a Smoothie perché ora i Poneglyph vadano protetti di più, mentre lei strizza una donna come uno straccio e beve quello che ne esce. Smoothie chiede perché serva proprio lei, ma è disposta lo stesso.',
          en: 'In the Room of Treasure, [[baron-tamago|Tamago]] explains to Smoothie why the Poneglyphs need more protection now, while she wrings a woman out like a cloth and drinks what comes out. Smoothie asks why they need her for it, but she is willing all the same.',
        },
      },
    },
    {
      episode: 820,
      chapter: 854,
      value: {
        title: { it: 'Sigillate il quarto piano', en: 'Seal the fourth floor' },
        body: {
          it: 'Un intruso, uno scheletro, si è chiuso dentro la Stanza del Tesoro, e Smoothie aspetta davanti all’unica porta per catturarlo. Poi arriva di persona [[charlotte-linlin|Big Mom]] e sfonda la porta per occuparsi lei stessa di [[brook|Brook]]. Mentre la madre combatte, Smoothie viene a sapere che [[jinbe|Jinbe]] si è rivoltato contro di loro e che [[monkey-d-luffy|Rufy]] è libero nel castello. Big Mom non deve sentire parlare di altri guai alla vigilia delle nozze. Smoothie ordina di sigillare l’accesso al quarto piano e di sistemare i ribelli in silenzio, uccidendoli se serve.',
          en: 'An intruder, a skeleton, has locked himself inside the Room of Treasure, and Smoothie waits by its only door to catch him. Then [[charlotte-linlin|Big Mom]] arrives in person and breaks in to deal with [[brook|Brook]] herself. While her mother fights, Smoothie hears that [[jinbe|Jinbe]] has turned against them and that [[monkey-d-luffy|Luffy]] is loose in the castle. Big Mom must not hear of more trouble on the eve of the wedding. Smoothie orders the way to the fourth floor sealed and the rebels dealt with quietly, killed if need be.',
        },
      },
    },
    {
      episode: 830,
      chapter: 860,
      value: {
        title: { it: 'Un bicchiere di giraffa', en: 'A glass of giraffe' },
        body: {
          it: 'Al tea party Smoothie accoglie gli ultimi invitati e offre loro qualcosa da bere. Nel menu ci sono un pezzo di lava, una bella donna che un tempo ha accoltellato cento uomini e una giraffa che fa un verso buffo. Diversi ospiti scelgono la giraffa, e Smoothie la strizza direttamente nei loro bicchieri con il suo potere, mentre loro ne ammirano il sapore.',
          en: 'At the tea party Smoothie greets the last guests to arrive and offers them something to drink. On the menu are a piece of lava, a beautiful woman who once stabbed a hundred men, and a giraffe that makes a funny sound. Several guests choose the giraffe, and Smoothie wrings it straight into their glasses with her power, while they marvel at the taste.',
        },
      },
    },
    {
      episode: 840,
      chapter: 869,
      value: {
        title: { it: 'Veleno nel braccio', en: 'Poison in her arm' },
        body: {
          it: 'Mentre l’alleanza ripiega nella fortezza di [[capone-bege|Bege]], Smoothie afferra [[nami|Nami]]. Prima che possa farle qualcosa, [[vinsmoke-reiju|Reiju]], con indosso la Raid Suit, le colpisce il braccio con un calcio e ci inietta del veleno, e Smoothie deve lasciare andare Nami. Quando i nemici sono chiusi nella fortezza, Smoothie si strizza il braccio finché il veleno non ne esce.',
          en: 'As the alliance retreats into [[capone-bege|Bege]]’s fortress, Smoothie catches [[nami|Nami]]. Before she can do anything with her, [[vinsmoke-reiju|Reiju]], in her raid suit, kicks Smoothie’s arm and drives poison into it, and Smoothie has to let Nami go. Once the enemy is shut inside the fortress, Smoothie wrings her own arm until the poison runs out of it.',
        },
      },
    },
    {
      episode: 844,
      chapter: 873,
      value: {
        title: { it: 'Scappate', en: 'Run' },
        body: {
          it: 'Con il castello trasformato in torta e i nemici spariti, Smoothie promette alla madre che nessuno di loro lascerà l’isola. Poi vede [[charlotte-linlin|Big Mom]] cominciare a reclamare a gran voce la torta nuziale, e sa che cosa significa. Corre dai suoi fratelli e sorelle e dice loro di allontanarsi da Sweet City. Chiede di [[streusen|Streusen]], l’unico cuoco che potrebbe preparare un’altra torta in tempo, ma lui si è ferito gravemente nella caduta e non si riprenderà tanto presto.',
          en: 'With the chateau turned to cake and the enemies gone, Smoothie promises her mother that not one of them will leave the island. Then she sees [[charlotte-linlin|Big Mom]] begin to cry out for wedding cake, and she knows what that means. She runs to her brothers and sisters and tells them to get away from Sweet City. She asks for [[streusen|Streusen]], the only chef who could bake another cake in time, but he was badly hurt in the fall and will not be well for a while.',
        },
      },
    },
    {
      episode: 868,
      chapter: 894,
      value: {
        title: { it: 'Diventata gigante', en: 'Grown to a giant' },
        body: {
          it: 'Mentre [[charlotte-perospero|Perospero]] segue [[capone-bege|Bege]] e la loro madre, alla flotta di Smoothie tocca inseguire la Thousand Sunny prima che arrivi a Cacao Island. Smoothie diventa sempre più grande, fino a torreggiare sulla sua stessa nave, e colpisce la Sunny da lontano, una volta dopo l’altra. Ogni volta [[jinbe|Jinbe]] sposta la nave dalla traiettoria. Smoothie non riesce a mettere a segno un solo colpo, e lo maledice per questo.',
          en: 'While [[charlotte-perospero|Perospero]] follows [[capone-bege|Bege]] and their mother, Smoothie’s fleet is left to chase the Thousand Sunny before it reaches Cacao Island. Smoothie grows bigger and bigger until she looms over her own ship, and she strikes at the Sunny from far off, again and again. Each time [[jinbe|Jinbe]] swings the ship out of the way. Smoothie cannot land a single blow, and she curses him for it.',
        },
      },
    },
  ],
  'charlotte-oven': [
    {
      episode: 827,
      chapter: 864,
      value: {
        title: { it: 'Rovente al tatto', en: 'Burning to the touch' },
        body: {
          it: 'Oven è il quarto figlio della famiglia Charlotte e il ministro della doratura di Totto Land, e arriva al tea party di [[charlotte-linlin|Big Mom]] allo Whole Cake Chateau. È enorme, e porta un mantello arancione dal colletto alto, chiuso sul davanti da un grande fiocco giallo. Il calore viene dal suo stesso corpo: qualunque cosa tocchi diventa rovente.',
          en: 'Oven is the fourth son of the Charlotte family and Totto Land’s minister of browning, and he comes to [[charlotte-linlin|Big Mom]]’s tea party at Whole Cake Chateau. He is huge, and wears a high-collared orange cape tied at the front with a big yellow bow. The heat comes from his own body: whatever he touches turns burning hot.',
        },
      },
    },
    {
      episode: 834,
      chapter: 864,
      value: {
        title: { it: 'Troppo caldo da tenere', en: 'Too hot to hold' },
        body: {
          it: 'Quando il matrimonio va in pezzi, la famiglia Charlotte va avanti con il suo piano, e nel caos Oven si scaglia contro [[pedro|Pedro]], che lo affronta con la spada. A Oven basta toccare la lama. Ci fa passare il calore del suo corpo finché l’acciaio non diventa incandescente, e Pedro non riesce più a tenere in mano la sua spada. Intorno a loro i Vinsmoke vengono legati al loro tavolo, e i fratelli e le sorelle di Oven aspettano con le pistole.',
          en: 'When the wedding falls apart, the Charlotte family carries on with its plan, and in the chaos Oven comes at [[pedro|Pedro]], who meets him with his sword. Oven only has to touch the blade. He sends the heat of his body into it until the steel glows, and Pedro can no longer hold his own sword. Around them the Vinsmokes are being bound to their table, and Oven’s brothers and sisters wait with their guns.',
        },
      },
    },
    {
      episode: 859,
      chapter: 886,
      value: {
        title: { it: 'La sorella traditrice', en: 'The traitor sister' },
        body: {
          it: 'A Cacao Island la torta nuziale esce dalla fabbrica, e Oven ferma [[charlotte-pudding|Pudding]] per chiederle perché la porti in mare. Per evitare che la madre distrugga l’isola, risponde lei, e lui la lascia passare. Ma con lei c’è [[charlotte-chiffon|Chiffon]], e Chiffon ha aiutato [[capone-bege|Bege]] a cercare di uccidere la loro madre. Oven la colpisce e la butta a terra. Quando [[pound|Pound]] gli si scaglia contro, qualcosa lo spedisce con un calcio dentro un edificio, così veloce che lui non lo vede nemmeno. Sa che non è stato Pound, e lo scaraventa via con un pugno lo stesso. Poi ritrova Chiffon.',
          en: 'On Cacao Island, the wedding cake comes out of the factory, and Oven stops [[charlotte-pudding|Pudding]] to ask why she is taking it out to sea. To keep their mother from wrecking the island, she says, and he lets her pass. But [[charlotte-chiffon|Chiffon]] is with her, and Chiffon helped [[capone-bege|Bege]] try to kill their mother. Oven strikes her down. When [[pound|Pound]] charges at him, something kicks Oven into a building at a speed he never sees. He knows it was not Pound, and punches him away anyway. Then he finds Chiffon again.',
        },
      },
    },
    {
      episode: 861,
      chapter: 887,
      value: {
        title: { it: 'Travolto', en: 'Run over' },
        body: {
          it: 'Oven chiama [[capone-bege|Bege]] e tiene [[charlotte-chiffon|Chiffon]] in ostaggio: si arrenda, o lei muore. Bege accetta di incontrarlo sulla costa, e poi gli spara in faccia un proiettile esplosivo. Oven si rialza fuori di sé dalla rabbia e si pianta davanti alla Nostra Castello, che sale sull’isola sui cingoli e gli passa sopra. Illeso, scalda il mare intorno alla nave in fuga, finché [[pound|Pound]] non lo colpisce in testa con una clava. Oven si volta verso il suo ex patrigno e lo abbatte con una lama arroventata.',
          en: 'Oven calls [[capone-bege|Bege]] and holds [[charlotte-chiffon|Chiffon]] hostage: stand down, or she dies. Bege agrees to meet him at the coast, and then shoots him in the face with an explosive round. Oven gets up burning with rage and plants himself in front of the Nostra Castello, which drives onto the island on treads and runs straight over him. Unhurt, he heats the sea around the fleeing ship, until [[pound|Pound]] hits him over the head with a club. Oven turns on his former stepfather and cuts him down with a heated blade.',
        },
      },
    },
    {
      episode: 871,
      chapter: 896,
      value: {
        title: { it: 'Katakuri non perde mai', en: 'Katakuri never loses' },
        body: {
          it: 'A Cacao Island, Oven aspetta nella notte con un esercito e molti dei suoi fratelli e sorelle, pronti a tendere un’imboscata ai Cappello di Paglia quando verranno a prendere il loro capitano. Uno dei suoi fratelli si chiede ad alta voce se [[monkey-d-luffy|Rufy]] possa davvero battere [[charlotte-katakuri|Katakuri]]. Oven non vuole nemmeno sentirlo. Non c’è nessuna possibilità, dice; tutt’al più Cappello di Paglia scapperà dallo scontro quando arriverà la sua ciurma, e loro saranno lì ad aspettarlo.',
          en: 'On Cacao Island, Oven waits in the night with an army and many of his brothers and sisters, ready to ambush the Straw Hats when they come for their captain. One of his brothers wonders aloud whether [[monkey-d-luffy|Luffy]] could actually beat [[charlotte-katakuri|Katakuri]]. Oven will not hear of it. There is no chance of that, he says; at most Straw Hat will run from the fight when his crew arrives, and they will be waiting for him.',
        },
      },
    },
    {
      episode: 873,
      chapter: 898,
      value: {
        title: { it: 'Trafitto', en: 'Pierced' },
        body: {
          it: 'Oven non riesce a capire come facciano i Vinsmoke a trovarsi davanti a lui. Poi [[charlotte-brulee|Brulee]] rivela a tutti, in lacrime, che [[monkey-d-luffy|Rufy]] ha sconfitto [[charlotte-katakuri|Katakuri]]. Oven ne resta sconvolto, poi furioso. Mentre [[sanji|Sanji]] porta via Rufy, Oven si lancia contro i due con la lama arroventata, ma [[vinsmoke-ichiji|Ichiji]] lo abbatte con un’esplosione, e Sanji vola via sopra l’isola.',
          en: 'Oven cannot understand how the Vinsmokes are standing in front of him. Then [[charlotte-brulee|Brûlée]] tells everyone, in tears, that [[monkey-d-luffy|Luffy]] has beaten [[charlotte-katakuri|Katakuri]]. Oven is shaken, then enraged. As [[sanji|Sanji]] carries Luffy away, Oven charges at the two of them with his heated blade, but [[vinsmoke-ichiji|Ichiji]] cuts him down with a blast, and Sanji flies off over the island.',
        },
      },
    },
    {
      episode: 876,
      chapter: 901,
      value: {
        title: { it: 'Un mare che brucia', en: 'A sea that burns' },
        body: {
          it: 'In mare aperto i Pirati del Sole sono venuti a trattenere la flotta dei Pirati di Big Mom perché i Cappello di Paglia possano fuggire. Oven manda il suo calore attraverso l’acqua contro [[wadatsumi|Wadatsumi]], che sta portando via in bocca la Thousand Sunny. Quando prova a inseguire lui stesso i Cappello di Paglia, [[aladine|Aladin]] gli piomba addosso e si scontra con lui, e Oven è furioso che gli uomini-pesce si mettano tra lui e la sua preda.',
          en: 'Out at sea, the Sun Pirates have come to hold off the Big Mom Pirates’ fleet so that the Straw Hats can escape. Oven sends his heat through the water at [[wadatsumi|Wadatsumi]], who is carrying the Thousand Sunny away in his mouth. When he tries to go after the Straw Hats himself, [[aladine|Aladine]] charges in and clashes with him, and Oven is furious that the fish-men stand between him and his prey.',
        },
      },
    },
  ],
  'charlotte-daifuku': [
    {
      episode: 826,
      chapter: 864,
      value: {
        title: { it: 'Il genio', en: 'The genie' },
        body: {
          it: 'Daifuku è il terzo figlio della famiglia Charlotte e il ministro dei fagioli di Totto Land, e arriva al tea party di [[charlotte-linlin|Big Mom]] allo Whole Cake Chateau. È altissimo e massiccio, con la testa rasata, dei baffetti e una lampada da genio sulla fibbia della cintura. Quando lo chiama, dal suo corpo esce un genio gigantesco che fa quello che lui vuole.',
          en: 'Daifuku is the third son of the Charlotte family and Totto Land’s minister of beans, and he comes to [[charlotte-linlin|Big Mom]]’s tea party at Whole Cake Chateau. He is very tall and broad, with a shaved head, a small moustache and a genie’s lamp on his belt buckle. When he calls on it, a giant genie comes out of his body and does what he wants done.',
        },
      },
    },
    {
      episode: 835,
      chapter: 865,
      value: {
        title: { it: 'Il suo tempo è scaduto', en: 'Her time is up' },
        body: {
          it: 'Quando [[charlotte-pudding|Pudding]] non riesce a uccidere [[sanji|Sanji]], ci pensa Daifuku. Evoca il suo genio e lo manda contro Sanji, che corre verso la sua famiglia legata al tavolo, e il genio lo raggiunge prima che arrivi da loro. Poi l’urlo di [[charlotte-linlin|Big Mom]] riempie la sala. Daifuku si piega come tutti gli altri, il suo genio scompare, e Sanji è libero di correre dai Vinsmoke e di spezzare le loro caramelle.',
          en: 'When [[charlotte-pudding|Pudding]] fails to kill [[sanji|Sanji]], Daifuku takes over. He summons his genie and sends it after Sanji, who runs for his family bound at their table, and the genie catches him before he can reach them. Then [[charlotte-linlin|Big Mom]]’s scream fills the venue. Daifuku doubles over with everyone else, his genie disappears, and Sanji is free to run to the Vinsmokes and break their candy apart.',
        },
      },
    },
    {
      episode: 839,
      chapter: 869,
      value: {
        title: { it: 'Sbattuto a terra', en: 'Thrown to the ground' },
        body: {
          it: 'Mentre l’alleanza ripiega dentro la fortezza di [[capone-bege|Bege]], il genio di Daifuku afferra [[carrot|Carrot]], e suo fratello e sua sorella catturano altri due Cappello di Paglia. Non li tengono a lungo. Ora i Vinsmoke hanno indosso le Raid Suit, e [[vinsmoke-yonji|Yonji]] sbatte il genio a terra con tanta forza da fargli lasciare Carrot.',
          en: 'As the alliance falls back into [[capone-bege|Bege]]’s fortress, Daifuku’s genie snatches up [[carrot|Carrot]], while his brother and sister catch two more of the Straw Hats. They do not keep them. The Vinsmokes are in their raid suits now, and [[vinsmoke-yonji|Yonji]] slams the genie into the ground so hard that it lets Carrot go.',
        },
      },
    },
    {
      episode: 862,
      chapter: 889,
      value: {
        title: { it: 'Una flotta senza timoni', en: 'A fleet without helms' },
        body: {
          it: 'La flotta di Daifuku si avvicina alla Thousand Sunny da davanti mentre [[charlotte-linlin|Big Mom]] arriva da dietro, e lui chiede a [[charlotte-perospero|Perospero]] il permesso di affondarla. Poi [[carrot|Carrot]] si trasforma sotto la luna piena e vola sull’acqua fino alla sua nave. Fa a pezzi il suo equipaggio e strappa via il timone in un battito di ciglia. Daifuku le scatena contro il genio, ma lei schiva ogni colpo, e ogni fendente della sua arma squarcia invece le sue stesse navi.',
          en: 'Daifuku’s fleet closes on the Thousand Sunny from the front while [[charlotte-linlin|Big Mom]] comes up behind, and he asks [[charlotte-perospero|Perospero]] for leave to sink it. Then [[carrot|Carrot]] changes under the full moon and flies across the water onto his ship. She tears through his crew and rips off his helm in the blink of an eye. Daifuku sends his genie after her, but she dodges every blow, and each swing of its weapon cuts through his own ships instead.',
        },
      },
    },
    {
      episode: 874,
      chapter: 899,
      value: {
        title: { it: 'Giocare con loro', en: 'Toying with them' },
        body: {
          it: 'A bordo della nave di [[charlotte-smoothie|Smoothie]], Daifuku segue la Thousand Sunny che si allontana da Cacao Island con [[monkey-d-luffy|Rufy]] e [[sanji|Sanji]] di nuovo a bordo. La flotta martella la Sunny con le cannonate, e quando la nave di Smoothie le arriva alle spalle, il genio di Daifuku, ora molto più grande, si scaglia contro [[carrot|Carrot]] sull’albero. Sanji para il colpo. Daifuku e Smoothie sono convinti di stare ormai solo giocando con i Cappello di Paglia.',
          en: 'Aboard [[charlotte-smoothie|Smoothie]]’s ship, Daifuku follows the Thousand Sunny as it leaves Cacao Island with [[monkey-d-luffy|Luffy]] and [[sanji|Sanji]] back on board. The fleet pounds the Sunny with cannon fire, and as Smoothie’s ship comes up behind it, Daifuku’s genie, grown far bigger now, swings at [[carrot|Carrot]] on the mast. Sanji blocks the blow. Daifuku and Smoothie are sure they are only playing with the Straw Hats now.',
        },
      },
    },
    {
      episode: 929,
      chapter: 934,
      value: {
        title: { it: 'Chi sarebbe capitano', en: 'Who would be captain' },
        body: {
          it: 'Ai piedi della cascata di Wano, i Pirati di Big Mom aspettano notizie della madre. La sua Vivre Card dice che è viva, ma potrebbe essere nelle mani di [[kaido|Kaido]]. [[charlotte-perospero|Perospero]] dice che, se lei morisse, sarebbe lui a guidare la ciurma, in quanto primogenito. Daifuku non ci sta: il posto spetterebbe a [[charlotte-katakuri|Katakuri]], il più forte di loro. [[charlotte-smoothie|Smoothie]] li zittisce entrambi. Loro madre non morirà così facilmente.',
          en: 'At the foot of Wano’s waterfall, the Big Mom Pirates wait for news of their mother. Her Vivre Card says she is alive, but she may be in [[kaido|Kaido]]’s hands. [[charlotte-perospero|Perospero]] says that if she died, he would lead the crew as the eldest. Daifuku will not have it: the place should go to [[charlotte-katakuri|Katakuri]], the strongest of them. [[charlotte-smoothie|Smoothie]] cuts them both short. Their mother is not going to die that easily.',
        },
      },
    },
  ],
  'charlotte-mont-dor': [
    {
      episode: 811,
      chapter: 855,
      value: {
        title: { it: 'Dentro il libro', en: 'Into the book' },
        body: {
          it: 'Dopo che [[monkey-d-luffy|Rufy]] ha sconfitto [[charlotte-cracker|Cracker]], i Pirati di Big Mom marciano contro di lui, e tra loro c’è Mont d’Or, in piedi su libri che fluttuano nell’aria intorno a lui. Guarda dall’alto Rufy, già sfinito dallo scontro con Cracker. Quando Rufy prova a colpire suo fratello [[charlotte-opera|Opera]], Mont d’Or lo blocca con un libro aperto, e Rufy si ritrova dentro il mondo delle sue pagine.',
          en: 'After [[monkey-d-luffy|Luffy]] has beaten [[charlotte-cracker|Cracker]], the Big Mom Pirates march out against him, and among them is Mont-d’Or, standing on books that float in the air around him. He looks down at Luffy, already worn out from his fight with Cracker. When Luffy tries to strike his brother [[charlotte-opera|Opera]], Mont-d’Or blocks him with an open book, and Luffy finds himself inside the world of its pages.',
        },
      },
    },
    {
      episode: 812,
      chapter: 855,
      value: {
        title: { it: 'La chiamata di Big Mom', en: 'A call from Big Mom' },
        body: {
          it: 'Mont d’Or rinchiude [[monkey-d-luffy|Rufy]] e [[nami|Nami]] dentro un libro nella biblioteca dei prigionieri, dove i Pirati di Big Mom tengono in mostra i loro prigionieri. Quando [[charlotte-linlin|Big Mom]] vuole parlare con loro, gira la pagina che li contiene perché lei possa farlo attraverso un lumacofono.',
          en: 'Mont-d’Or locks [[monkey-d-luffy|Luffy]] and [[nami|Nami]] inside a book in the Prisoner Library, where the captives of the Big Mom Pirates are kept on display. When [[charlotte-linlin|Big Mom]] wants to speak to them, he turns to the page that holds them so that she can talk to them through a Den Den Mushi.',
        },
      },
    },
    {
      episode: 822,
      chapter: 855,
      value: {
        title: { it: 'Continuate a sorvegliare', en: 'Keep watching' },
        body: {
          it: 'La notte prima delle nozze, Mont d’Or tiene una riunione sugli intrusi. Stando ai rapporti, tutti i membri della squadra venuta a riprendersi [[sanji|Sanji]] sono stati catturati o uccisi, tranne [[monkey-d-luffy|Rufy]] e [[nami|Nami]], e [[charlotte-opera|Opera]] giura di averli bruciati vivi. Le voci dicono altro. Mont d’Or chiude la riunione, ma non si fida della parola del fratello, e ordina ai soldati di continuare a sorvegliare.',
          en: 'On the night before the wedding, Mont-d’Or holds a meeting on the intruders. By the reports, every member of [[sanji|Sanji]]’s rescue team has been caught or killed, except [[monkey-d-luffy|Luffy]] and [[nami|Nami]], and [[charlotte-opera|Opera]] swears he burned the two of them alive. The rumours say otherwise. Mont-d’Or closes the meeting, but he does not trust his brother’s word, and he orders the soldiers to keep watching.',
        },
      },
    },
    {
      episode: 843,
      chapter: 872,
      value: {
        title: { it: 'Un messaggio a ogni isola', en: 'Word to every island' },
        body: {
          it: 'Il castello crolla, e Mont d’Or cade insieme a tutti gli altri, ma il castello è stato trasformato in una torta morbida e lui si rialza illeso. I Cappello di Paglia e la ciurma di [[capone-bege|Bege]] sono scappati nella confusione. Mont d’Or prende subito in mano la situazione. Ordina di mandare un messaggio a ogni isola di Totto Land, perché nemmeno uno dei loro nemici lasci il paese.',
          en: 'The chateau collapses, and Mont-d’Or falls with everyone else, but the castle has been turned into soft cake and he gets up unhurt. The Straw Hats and [[capone-bege|Bege]]’s crew have got away in the confusion. Mont-d’Or takes charge at once. He orders word sent to every island in Totto Land, so that not a single one of their enemies leaves the country.',
        },
      },
    },
    {
      episode: 867,
      chapter: 892,
      value: {
        title: { it: 'Il Tamatebako', en: 'The Tamatebako' },
        body: {
          it: 'Mont d’Or viene a sapere che l’esplosione che ha fatto crollare il castello è partita dal Tamatebako, lo scrigno che [[monkey-d-luffy|Rufy]] aveva consegnato tempo prima alla ciurma di Big Mom. Non riesce a credere che l’abbiano pianificato, e non permetterà che ne combinino un’altra. Chiama le flotte a Cacao Island per farla finita con i Cappello di Paglia, e dice a [[charlotte-oven|Oven]] di bloccare l’isola.',
          en: 'Mont-d’Or learns that the explosion that brought the chateau down came from the Tamatebako, the chest [[monkey-d-luffy|Luffy]] once handed to Big Mom’s crew. He cannot believe they planned it, and he will not let them pull off anything else. He calls the fleets to Cacao Island to put an end to the Straw Hats, and tells [[charlotte-oven|Oven]] to blockade the island.',
        },
      },
    },
    {
      episode: 874,
      chapter: 899,
      value: {
        title: { it: 'Trovateli', en: 'Find them' },
        body: {
          it: 'Mont d’Or chiama [[charlotte-perospero|Perospero]] in preda al panico per sapere come sta la madre, e sente che la torta le è stata lasciata a Funwari Island. La gente di Totto Land comincia già a capire che cosa è successo. Poi si accorge che [[stussy|Stussy]] e [[morgans|Morgans]] hanno lasciato Whole Cake Island. Se succede il peggio, il mondo non deve saperlo, e ordina di catturarli subito.',
          en: 'Mont-d’Or calls [[charlotte-perospero|Perospero]] in a panic to ask how their mother is, and hears that the cake has been left for her on Funwari Island. The people of Totto Land are already starting to learn what has happened. Then he realises that [[stussy|Stussy]] and [[morgans|Morgans]] have left Whole Cake Island. If the worst happens, the world must not find out, and he orders the two of them caught at once.',
        },
      },
    },
  ],
  'vinsmoke-reiju': [
    {
      episode: 784,
      chapter: 826,
      value: {
        title: { it: 'Non fare il tirchio', en: 'Stop being stingy' },
        body: {
          it: 'Mentre i Cappello di Paglia vanno a riprendersi [[sanji|Sanji]], una nave del Germa 66 incrocia la Sunny, e a bordo c’è un uomo identico a Sanji: suo fratello [[vinsmoke-yonji|Yonji]]. I Cappello di Paglia lo pregano di dar loro un antidoto per [[monkey-d-luffy|Rufy]], avvelenato da un pesce che ha mangiato, e Yonji rifiuta con freddezza. Poi una donna dai capelli rosa lo butta giù dalla sua stessa nave con un calcio, dicendogli di smetterla di fare il tirchio. I soldati sul ponte la chiamano lady Reiju.',
          en: 'On the Straw Hats’ way to rescue [[sanji|Sanji]], a Germa 66 ship meets the Sunny, and on board is a man who looks just like Sanji: his brother [[vinsmoke-yonji|Yonji]]. The Straw Hats beg him for an antidote for [[monkey-d-luffy|Luffy]], poisoned by a fish he ate, and Yonji coldly refuses. Then a woman with pink hair kicks him off his own ship and into the sea, telling him to stop being so stingy. The soldiers on deck call her Lady Reiju.',
        },
      },
    },
    {
      episode: 785,
      chapter: 826,
      value: {
        title: { it: 'Poison Pink', en: 'Poison Pink' },
        body: {
          it: 'Reiju si scusa per il fratello e capisce subito che cosa ha mangiato [[monkey-d-luffy|Rufy]]: un pesce pietra corazzato, il cui veleno ucciderebbe quasi chiunque. Guarda caso, è il suo piatto preferito. Appoggia la bocca su quella di Rufy e gli succhia via il veleno finché la sua pelle non torna pulita, e quando [[tony-tony-chopper|Chopper]] le chiede se sta bene, risponde che lei è la Poison Pink. Ringrazia la ciurma per essersi presa cura di [[sanji|Sanji]], suo fratello, che ha lasciato la famiglia da piccolo; da allora il loro padre lo cerca. Poi torna con un balzo sulla sua nave e riparte con [[vinsmoke-yonji|Yonji]].',
          en: 'Reiju apologises for her brother and sees at once what [[monkey-d-luffy|Luffy]] has eaten: an armored stonefish, whose poison would kill almost anyone. It happens to be her favourite delicacy. She puts her mouth to his and draws the poison out until his skin is clear, and when [[tony-tony-chopper|Chopper]] asks if she is all right, she answers that she is the Poison Pink. She thanks the crew for taking care of [[sanji|Sanji]], her brother, who left the family very young; their father has been looking for him ever since. Then she leaps back aboard her ship and sails off with [[vinsmoke-yonji|Yonji]].',
        },
      },
    },
    {
      episode: 793,
      chapter: 832,
      value: {
        title: { it: 'La vita da reali', en: 'The royal life' },
        body: {
          it: 'Nel castello del Regno di Germa, Reiju siede nella stanza di [[sanji|Sanji]] e non se ne va. Non si vedono da anni, dice, e lui la tratta con freddezza. Gli parla di una foto della Conquista dei Quattro Regni, quando Germa abbatté quattro re del North Blue, e gli chiede perché mai rinunci alla vita da principe per quella da pirata. Potrebbe avere lusso, ricchezze e soldati devoti. Sanji ripete che ha tagliato i ponti con la sua famiglia da tempo. Poi entra il loro padre, e Reiju lo saluta.',
          en: 'In the castle of the Germa Kingdom, Reiju sits in [[sanji|Sanji]]’s room and will not leave. They have not seen each other in years, she says, and he gives her the cold shoulder. She tells him about a picture of the Conquest of Four Nations, when Germa brought down four kings of the North Blue, and asks why he would give up the life of a prince for a pirate’s. He could have luxury, wealth and soldiers devoted to him. Sanji says again that he cut ties with his family long ago. Then their father walks in, and Reiju greets him.',
        },
      },
    },
    {
      episode: 804,
      chapter: 841,
      value: {
        title: { it: 'Le sbarre piegate', en: 'The bent bars' },
        body: {
          it: 'Anni prima, quando [[sanji|Sanji]] era chiuso in una cella con una maschera di ferro sul viso, Reiju assisteva mentre [[vinsmoke-ichiji|Ichiji]], [[vinsmoke-niji|Niji]] e [[vinsmoke-yonji|Yonji]] lo picchiavano. Le modifiche ai loro corpi avevano reso i ragazzi incapaci di provare pietà, gli diceva, ma non lei. Quando il Regno di Germa scalò la Red Line per entrare nell’East Blue, Sanji le confidò che voleva diventare cuoco e le chiese se poteva scappare. Reiju piegò le sbarre della sua cella. Fuori, tolta la maschera, gli disse di salire su una nave e lasciarsi alle spalle la sua vecchia vita: un giorno avrebbe incontrato persone che lo avrebbero trattato come meritava.',
          en: 'Years ago, when [[sanji|Sanji]] was locked in a cell with an iron mask on his face, Reiju stood by while [[vinsmoke-ichiji|Ichiji]], [[vinsmoke-niji|Niji]] and [[vinsmoke-yonji|Yonji]] beat him. The changes to their bodies had left the boys unable to feel for others, she told him, but not her. When the Germa Kingdom climbed the Red Line into the East Blue, Sanji told her he wanted to become a cook, and asked whether he could get away. Reiju bent the bars of his cell. Outside, with the mask off, she told him to get on a ship and leave his old life behind: one day he would meet people who would treat him as he deserved.',
        },
      },
    },
    {
      episode: 805,
      chapter: 842,
      value: {
        title: { it: 'Una maschera per il viso', en: 'A mask for his face' },
        body: {
          it: 'Dopo che i fratelli lo hanno pestato, Reiju manda via i medici e si occupa lei di [[sanji|Sanji]]. Non riesce a capire perché lui si sia lasciato picchiare, né perché sia tornato in un posto che ha cercato tanto di dimenticare, solo per il padrone di un ristorante. In un’altra stanza gli preme sul viso gonfio una maschera di gelatina. Brucia, ma il gonfiore scende, anche se i lividi fanno ancora male. Almeno potrà essere felice da sposato con [[charlotte-pudding|Pudding]], gli dice.',
          en: 'After his brothers have beaten him, Reiju sends the doctors away and takes care of [[sanji|Sanji]] herself. She cannot understand why he let it happen, or why he came back to a place he tried so hard to forget, just for the owner of a restaurant. In another room she presses a jelly mask onto his swollen face. It stings, but the swelling goes down, though the bruises still hurt. He can at least be happy married to [[charlotte-pudding|Pudding]], she tells him.',
        },
      },
    },
    {
      episode: 817,
      chapter: 850,
      value: {
        title: { it: 'Un bel caratterino', en: 'A lovely personality' },
        body: {
          it: 'Reiju si è aggirata da sola per il castello. Gravemente ferita, si è trascinata lungo un corridoio prima di crollare. Ora siede nella stanza di [[charlotte-pudding|Pudding]], legata a una sedia da un homie di gelatina, mentre Pudding ride e le espone il piano: l’intera famiglia Vinsmoke sarà massacrata alle nozze, perché [[charlotte-linlin|Big Mom]] possa prendersi l’esercito di cloni di Germa. Reiju ascolta in silenzio. Parla una volta sola, per dire a Pudding che ha proprio un bel caratterino.',
          en: 'Reiju has been slipping through the chateau on her own. Badly hurt, she drags herself down a corridor before she falls. Now she sits in [[charlotte-pudding|Pudding]]’s room, tied to a chair by a jelly homie, while Pudding laughs and lays out the plan: the whole Vinsmoke family is to be massacred at the wedding, so that [[charlotte-linlin|Big Mom]] can take Germa’s clone army. Reiju listens in silence. She speaks only once, to tell Pudding what a lovely personality she has.',
        },
      },
    },
    {
      episode: 819,
      chapter: 852,
      value: {
        title: {
          it: 'Quello che voleva la loro madre',
          en: 'What their mother wanted',
        },
        body: {
          it: 'Reiju si sveglia in infermeria con [[sanji|Sanji]] accanto al letto. Il suo ricordo di come è stata ferita è falso, le dice lui, e le racconta che cosa le ha fatto davvero [[charlotte-pudding|Pudding]]. Lei gli crede. Poi gli parla della loro madre, [[vinsmoke-sora|Sora]]. Sora non voleva che i figli che portava in grembo diventassero soldati senza sentimenti, e di nascosto prese un farmaco contro l’operazione. Funzionò solo con Sanji, e le costò la vita. Da bambina Reiju andava a trovarla mentre era malata, e la sentiva parlare con orgoglio di lui.',
          en: 'Reiju wakes in the infirmary with [[sanji|Sanji]] at her bedside. Her memory of being shot is false, he says, and he tells her what [[charlotte-pudding|Pudding]] really did to her. She believes him. Then she talks to him about their mother, [[vinsmoke-sora|Sora]]. Sora did not want the sons she was carrying to become soldiers without feelings, and in secret she took a drug against the surgery. It worked only on Sanji, and it cost her her life. As a child Reiju used to visit her sickbed, and heard her speak of him with pride.',
        },
      },
    },
    FAKE_CUFFS,
    {
      episode: 821,
      chapter: 853,
      value: {
        title: {
          it: 'Dalla finestra dell’infermeria',
          en: 'Through the infirmary window',
        },
        body: {
          it: 'Mentre [[monkey-d-luffy|Rufy]] attraversa il castello come una furia in cerca di [[sanji|Sanji]], una mano gli afferra il braccio e lo trascina nell’infermeria, e Reiju chiude la porta in faccia ai suoi inseguitori. Rufy prova ad avvertirla di [[charlotte-pudding|Pudding]], poi nota la sua gamba fasciata. Sta bene, dice Reiju, e Sanji sa già tutto. Gli ha detto di lasciare l’isola, ma lui è ancora in pensiero per la gente del Baratie e per i Cappello di Paglia. Sollevato, Rufy la ringrazia e salta giù dalla finestra, lasciandola di stucco.',
          en: 'As [[monkey-d-luffy|Luffy]] storms through the chateau looking for [[sanji|Sanji]], a hand grabs his arm and pulls him into the infirmary, and Reiju shuts the door on his pursuers. He tries to warn her about [[charlotte-pudding|Pudding]], then notices her bandaged leg. She is fine, Reiju says, and Sanji already knows. She told him to leave the island, but he is still worried about the people at the Baratie and about the Straw Hats. Relieved, Luffy thanks her and jumps out of the window, to her astonishment.',
        },
      },
    },
    {
      episode: 834,
      chapter: 864,
      value: {
        title: { it: 'Niente da provare', en: 'Nothing left to feel' },
        body: {
          it: 'Quando le caramelle di [[charlotte-perospero|Perospero]] legano i Vinsmoke al loro tavolo e da ogni lato sono puntate su di loro le pistole, Reiju guarda i fratelli scherzare sulla propria morte come se non contasse nulla. Sa di chi è la colpa. Il loro padre, [[vinsmoke-judge|Judge]], ha tolto loro i sentimenti per farne soldati migliori, e ora nemmeno la morte riesce a toccarli. Reiju osserva in silenzio, con disprezzo, mentre la famiglia Charlotte aspetta il segnale per sparare.',
          en: 'When [[charlotte-perospero|Perospero]]’s candy binds the Vinsmokes to their table and guns are pointed at them from every side, Reiju watches her brothers joke about their own deaths as if it meant nothing. She knows whose fault that is. Their father, [[vinsmoke-judge|Judge]], took their feelings away to make them better soldiers, and now even dying cannot touch them. Reiju looks on in silent scorn while the Charlotte family waits for the signal to fire.',
        },
      },
    },
    {
      episode: 835,
      chapter: 865,
      value: {
        title: { it: 'Un po’ di coscienza', en: 'Some conscience left' },
        body: {
          it: 'Inseguito da un genio, [[sanji|Sanji]] grida alla sua famiglia di scappare. Guardandolo, Reiju capisce che è venuto al matrimonio per salvarli, loro che non se lo sono mai meritato, e che nel sangue della famiglia è rimasto dopotutto un po’ di coscienza. Lo ringrazia in silenzio ed è pronta a morire in pace. Poi l’urlo di [[charlotte-linlin|Big Mom]] fa crollare le guardie intorno al tavolo, [[tony-tony-chopper|Chopper]] le infila i tappi nelle orecchie e Sanji spezza le caramelle a calci, liberandoli tutti.',
          en: 'Chased by a genie, [[sanji|Sanji]] shouts at his family to run. Watching him, Reiju understands that he came to the wedding to save them, people who never deserved it, and that some conscience is left in their family’s blood after all. She thanks him silently and is ready to die at peace. Then [[charlotte-linlin|Big Mom]]’s scream drops the guards around the table, [[tony-tony-chopper|Chopper]] pushes earplugs into her ears, and Sanji kicks the candy apart and sets them all free.',
        },
      },
    },
    {
      episode: 841,
      chapter: 870,
      value: {
        title: { it: 'Il suo primo bersaglio', en: 'Her first target' },
        body: {
          it: 'Quando i Vinsmoke escono dalla fortezza di [[capone-bege|Bege]] per affrontare i Pirati di Big Mom, [[charlotte-linlin|Big Mom]] scaglia contro di loro [[prometheus|Prometheus]], e Reiju prende in pieno l’esplosione. I suoi fratelli non ci fanno caso. Mentre lei si rialza, Big Mom sceglie lei come prima da finire e cala il pugno, ma [[monkey-d-luffy|Rufy]] e [[sanji|Sanji]] sbucano dal corpo di Bege e parano il colpo insieme, lasciando Reiju sbalordita.',
          en: 'When the Vinsmokes come out of [[capone-bege|Bege]]’s fortress to face the Big Mom Pirates, [[charlotte-linlin|Big Mom]] hurls [[prometheus|Prometheus]] at them, and Reiju takes the blast head-on. Her brothers pay no attention. As she gets back up, Big Mom chooses her as the first to finish off and brings her fist down, but [[monkey-d-luffy|Luffy]] and [[sanji|Sanji]] burst out of Bege’s body and block the blow together, to Reiju’s shock.',
        },
      },
    },
    HELD_ON_THE_ROOF,
    OUT_OF_THE_CASTLE,
    {
      episode: 873,
      chapter: 898,
      value: {
        title: { it: 'Veleno per il blocco', en: 'Poison for the blockade' },
        body: {
          it: 'A Cacao Island, messi alle strette dai Pirati di Big Mom, [[sanji|Sanji]] e [[monkey-d-luffy|Rufy]] stanno per essere colpiti quando Reiju e i suoi fratelli arrivano in volo con le Raid Suit e prendono i proiettili al posto loro. Mentre Sanji vola via sopra la flotta del blocco portando Rufy, gli equipaggi delle navi sotto di loro prendono la mira. Reiju arriva prima e li stende con il suo veleno, perché suo fratello possa fuggire.',
          en: 'At Cacao Island, cornered by the Big Mom Pirates, [[sanji|Sanji]] and [[monkey-d-luffy|Luffy]] are about to be shot when Reiju and her brothers fly in wearing their raid suits and take the bullets for them. As Sanji flies off over the blockade fleet carrying Luffy, the crews of the ships below take aim at the two of them. Reiju gets there first and brings them down with her poison, so that her brother can get away.',
        },
      },
    },
  ],
  'carrot': [
    {
      episode: 753,
      chapter: 807,
      value: {
        title: { it: 'Agguato', en: 'Ambush' },
        body: {
          it: 'Un gruppo di pirati varca il cancello sfondato del Ducato di Mokomo ed entra in un paese in rovina, e una giovane mink coniglio li osserva di nascosto. È sorpresa che siano riusciti a superare la guardia. Poi balza su di loro, schiva il fendente di [[roronoa-zoro|Zoro]] e si scontra con la sua spada. Prima che lo scontro vada avanti, una mink cane arriva in sella a un’enorme bestia simile a un coccodrillo e dice a Carrot di fermarsi: c’è un intruso nella Foresta della Balena. [[usopp|Usop]] nota che la mink cane indossa la maglia di [[nami|Nami]].',
          en: 'A group of pirates walks through the broken gate of the Mokomo Dukedom into a ruined country, and a young rabbit mink watches them from cover. She is surprised that they got past the guard. Then she springs at them, dodges [[roronoa-zoro|Zoro]]’s blade and clashes with his sword. Before the fight can go further, a dog mink rides in on a huge crocodile-like beast and tells Carrot to stop: there is an intruder in the Whale Forest. [[usopp|Usopp]] notices that the dog mink is wearing [[nami|Nami]]’s top.',
        },
      },
    },
    {
      episode: 778,
      chapter: 823,
      value: {
        title: { it: 'Clandestina', en: 'A stowaway' },
        body: {
          it: 'La Thousand Sunny è ormai al largo, diretta a salvare [[sanji|Sanji]], quando Carrot spunta sul ponte e si offre di dare una mano. Si è imbarcata di nascosto a Zo. [[pedro|Pedro]] vuole invertire la rotta, ma Carrot supplica di poter restare: [[wanda|Wanda]] si arrabbierebbe con lei, e lei vuole vedere il mare. Si è portata da mangiare, tutte carote, anche se non basteranno per il viaggio. [[monkey-d-luffy|Rufy]] le permette di restare, visto che ormai è a bordo, e intanto mangia una delle sue carote. Carrot gli salta addosso, e si calma solo quando [[nami|Nami]] gli dice di accarezzarle la testa.',
          en: 'The Thousand Sunny is far out at sea, on its way to rescue [[sanji|Sanji]], when Carrot pops up on deck and offers to help. She sneaked aboard on Zou. [[pedro|Pedro]] wants to turn the ship around, but Carrot begs to come along: [[wanda|Wanda]] would be angry with her, and she wants to see the sea. She has packed her own food, all of it carrots, though it will never last the voyage. [[monkey-d-luffy|Luffy]] lets her stay since she is already aboard, eating one of her carrots as he says so. Carrot pounces on him, and calms down only when [[nami|Nami]] tells him to pat her head.',
        },
      },
    },
    {
      episode: 796,
      chapter: 835,
      value: {
        title: { it: 'Dietro lo specchio', en: 'Behind the mirror' },
        body: {
          it: 'Nella Foresta della Seduzione di Whole Cake Island, il [[monkey-d-luffy|Rufy]] che viaggia con [[nami|Nami]], [[tony-tony-chopper|Chopper]] e Carrot si rivela una donna travestita: [[charlotte-brulee|Brulee]]. Quando Nami si libera dalla sua presa, Carrot attacca, ma Brulee alza uno specchio che le rimanda indietro il colpo. Carrot attacca di nuovo. Questa volta Brulee apre uno specchio più grande e la tira dentro, nel mondo dall’altra parte, poi lo richiude. Carrot resta intrappolata lì, separata dai suoi amici.',
          en: 'In the Seducing Woods of Whole Cake Island, the [[monkey-d-luffy|Luffy]] travelling with [[nami|Nami]], [[tony-tony-chopper|Chopper]] and Carrot turns out to be a woman in disguise: [[charlotte-brulee|Brûlée]]. When Nami breaks free of her grip, Carrot attacks, but Brûlée raises a mirror that sends the blow straight back at her. Carrot attacks again. This time Brûlée opens a larger mirror and pulls her through it, into the world on the other side, then closes it behind her. Carrot is trapped there, cut off from her friends.',
        },
      },
    },
    {
      episode: 815,
      chapter: 849,
      value: {
        title: { it: 'La rana sulla corda', en: 'The frog on the rope' },
        body: {
          it: 'Nel mondo degli specchi [[charlotte-brulee|Brulee]] ha catturato Carrot e [[tony-tony-chopper|Chopper]], e i suoi ospiti aspettano di mangiare Carrot in una zuppa. Ma la Carrot appesa sopra la pentola bollente è una rana che Brulee stessa ha trasformato nel suo doppio. La vera Carrot è nascosta in soffitta e grida aiuto per reggere la finzione. Quando [[randolph|Randolph]] sta per tagliare la corda, lei lo abbatte con un sasso, scende con un salto e rovescia la pentola addosso a Brulee. Poi sbatte sul pavimento una palla di elettro e stende tutti quelli che le corrono contro. L’ultimo scappa ad avvisare [[charlotte-linlin|Big Mom]], ma Carrot lo raggiunge e gli copre gli occhi, e lui si schianta contro un muro.',
          en: 'Inside the mirror world, [[charlotte-brulee|Brûlée]] has caught Carrot and [[tony-tony-chopper|Chopper]], and her guests are waiting to eat Carrot in a soup. But the Carrot hanging over the boiling pot is a frog that Brûlée herself turned into her double. The real Carrot is hiding in the attic, crying for help to keep up the act. When [[randolph|Randolph]] moves to cut the rope, she knocks him down with a rock, swings down and kicks the pot over Brûlée. Then she slams a ball of electro into the floor and knocks out everyone who rushes at her. The last one runs to warn [[charlotte-linlin|Big Mom]], but Carrot catches him and covers his eyes, and he crashes into a wall.',
        },
      },
    },
    {
      episode: 850,
      chapter: 878,
      value: {
        title: { it: 'Il suo turno', en: 'Her turn' },
        body: {
          it: '[[pedro|Pedro]] fa esplodere le bombe che ha nella giacca accanto a [[charlotte-perospero|Perospero]], e l’esplosione libera la Thousand Sunny dalle caramelle di Perospero. Carrot cerca di correre a riva a cercarlo, ma [[nami|Nami]] la trattiene: Pedro ha dato la vita perché loro potessero fuggire. Quando [[charlotte-katakuri|Katakuri]] sbarra loro la strada, Carrot gli si scaglia contro furiosa. Ricorda come Pedro l’aveva tolta dalla spada, le aveva dato gli artigli che porta alle mani e le aveva detto di tenersi pronta, perché per ognuno arriva il proprio turno. Katakuri schiva ogni colpo e la blocca sotto il piede. Poi [[monkey-d-luffy|Rufy]] trascina Katakuri dentro uno specchio, e la Sunny vola via.',
          en: '[[pedro|Pedro]] sets off the bombs in his jacket next to [[charlotte-perospero|Perospero]], and the blast frees the Thousand Sunny from Perospero’s candy. Carrot tries to run to the shore to look for him, but [[nami|Nami]] holds her back: Pedro gave his life so that they could escape. When [[charlotte-katakuri|Katakuri]] stands in their way, Carrot charges him in a rage. She remembers how Pedro took her off the sword, gave her the claws she wears on her hands and told her to be ready, because everyone’s turn comes. Katakuri dodges every blow and pins her under his foot. Then [[monkey-d-luffy|Luffy]] drags Katakuri away into a mirror, and the Sunny flies off.',
        },
      },
    },
    {
      episode: 863,
      chapter: 889,
      value: {
        title: { it: 'Sulong', en: 'Sulong' },
        body: {
          it: 'La flotta di [[charlotte-daifuku|Daifuku]] sbarra la strada alla Thousand Sunny mentre [[charlotte-linlin|Big Mom]] la incalza da dietro. Carrot dice alla ciurma di lasciare a lei la flotta. Sotto la luna piena assume la forma Sulong e vola sull’acqua fino alla nave di Daifuku. Travolge il suo equipaggio e strappa i timoni alle sue navi uno dopo l’altro, mentre il genio di Daifuku la manca e distrugge la flotta del suo stesso padrone. La trasformazione la sfinisce in fretta. Quando sta per cedere, [[brook|Brook]] la porta via e la riporta sulla Sunny, e lei si copre gli occhi per non vedere la luna e tornare normale.',
          en: '[[charlotte-daifuku|Daifuku]]’s fleet blocks the Thousand Sunny’s way ahead while [[charlotte-linlin|Big Mom]] closes in from behind. Carrot tells the crew to leave the fleet to her. Under the full moon she changes into her Sulong form and flies across the water onto Daifuku’s ship. She tears through his crew and rips the helms off his ships one after another, while his genie misses her and wrecks his own fleet. The change drains her fast. When she is about to give out, [[brook|Brook]] snatches her away and carries her back to the Sunny, and she covers her eyes against the moon to change back.',
        },
      },
    },
    {
      episode: 877,
      chapter: 902,
      value: {
        title: { it: 'Quello che voleva Pedro', en: 'What Pedro wanted' },
        body: {
          it: 'Quando la Thousand Sunny è ormai al sicuro, [[sanji|Sanji]] scopre che [[pedro|Pedro]] è morto e ripensa alla prima volta che lo ha incontrato, a Zo. Carrot cerca di tirarlo su di morale. Poi scoppia a piangere lei stessa, ed è Sanji a consolarla, mentre [[tony-tony-chopper|Chopper]] cura le ferite di [[monkey-d-luffy|Rufy]].',
          en: 'Once the Thousand Sunny is safely away, [[sanji|Sanji]] learns that [[pedro|Pedro]] is dead, and thinks back to the first time he met him, on Zou. Carrot tries to cheer him up. Then she starts to cry herself, and it is Sanji who comforts her, while [[tony-tony-chopper|Chopper]] tends to [[monkey-d-luffy|Luffy]]’s wounds.',
        },
      },
    },
    CAUGHT_BY_HOMIES,
    FREE_OF_THE_HOMIES,
    {
      episode: 1009,
      chapter: 995,
      value: {
        title: { it: 'Per Pedro', en: 'For Pedro' },
        body: {
          it: 'Fuori dal castello di [[kaido|Kaido]], [[charlotte-perospero|Perospero]] tende un arco di caramello per colpire [[marco|Marco]]. Prima che possa scoccare, Carrot e [[wanda|Wanda]], trasformate nella forma Sulong sotto la luna piena, gli squarciano la faccia. Carrot lo accusa della morte di [[pedro|Pedro]]. Quando [[charlotte-linlin|Big Mom]] torna verso il castello, le due mink restano ad affrontare Perospero.',
          en: 'Outside [[kaido|Kaido]]’s castle, [[charlotte-perospero|Perospero]] draws a candy bow to shoot [[marco|Marco]]. Before he can fire, Carrot and [[wanda|Wanda]], changed into their Sulong forms under the full moon, slash him across the face. Carrot blames him for [[pedro|Pedro]]’s death. When [[charlotte-linlin|Big Mom]] heads back into the castle, the two minks stay to face Perospero.',
        },
      },
    },
    {
      episode: 1021,
      chapter: 1006,
      value: {
        title: { it: 'Nuvole sulla luna', en: 'Clouds over the moon' },
        body: {
          it: 'Fuori dal castello di [[kaido|Kaido]], Carrot combatte contro [[charlotte-perospero|Perospero]] nella forma Sulong. Poi le nuvole coprono la luna piena, e la forma Sulong svanisce. Perospero batte lei e anche [[wanda|Wanda]]. Chiede a Carrot se pensava davvero di poter vendicare [[pedro|Pedro]], la schernisce e prosegue verso il castello, lasciando le due mink a terra.',
          en: 'Outside [[kaido|Kaido]]’s castle, Carrot fights [[charlotte-perospero|Perospero]] in her Sulong form. Then clouds drift over the full moon, and her Sulong form is gone. Perospero beats her, and [[wanda|Wanda]] with her. He asks Carrot whether she really thought she could avenge [[pedro|Pedro]], taunts her for it and goes on into the castle, leaving the two minks on the ground.',
        },
      },
    },
    {
      episode: 1083,
      chapter: 1056,
      value: {
        title: { it: 'Sovrana di Mokomo', en: 'Ruler of Mokomo' },
        body: {
          it: 'Dopo la vittoria, [[inuarashi|Cane-tempesta]] e [[nekomamushi|Gatto-vipera]] danno a Carrot una notizia che la lascia senza parole. Resteranno a Wano al servizio di [[momonosuke|Momonosuke]], e lasciano a lei il Ducato di Mokomo: sarà la sua nuova sovrana. Carrot protesta che ci sono altri molto più forti di lei. I duchi le ricordano che porta dentro di sé la volontà di [[pedro|Pedro]].',
          en: 'After the victory, [[inuarashi|Inuarashi]] and [[nekomamushi|Nekomamushi]] give Carrot news that stuns her. They are staying in Wano to serve [[momonosuke|Momonosuke]], and they are leaving the Mokomo Dukedom to her: she is its new ruler. Carrot protests that there are others far stronger than her. The dukes remind her that she carries [[pedro|Pedro]]’s will.',
        },
      },
    },
  ],
  'wanda': [
    {
      episode: 754,
      chapter: 806,
      value: {
        title: {
          it: 'Un intruso nella foresta',
          en: 'An intruder in the forest',
        },
        body: {
          it: 'Una giovane mink coniglio sta combattendo contro un gruppo di nuovi arrivati nel ducato in rovina quando Wanda arriva in sella a un’enorme bestia simile a un coccodrillo e le dice di fermarsi: c’è un intruso nella Foresta della Balena. I nuovi arrivati notano che Wanda indossa i vestiti di [[nami|Nami]]. Wanda e la mink coniglio corrono alla foresta, dove i Guardiani stanno attaccando [[monkey-d-luffy|Rufy]]. Wanda li calma e fa ritirare quelli nascosti, spiegando che il loro compito è tenere fuori gli intrusi. Dice a Rufy che il paese è stato devastato, poi si offre di portarlo dai suoi amici. Quando lui dice di essere contento che [[sanji|Sanji]] e gli altri siano vivi, Wanda non risponde.',
          en: 'A young rabbit mink is fighting a group of newcomers in the ruined dukedom when Wanda rides in on a huge crocodile-like beast and tells her to stop: there is an intruder in the Whale Forest. The newcomers notice that Wanda is wearing [[nami|Nami]]’s clothes. Wanda and the rabbit mink ride off to the forest, where the Guardians are attacking [[monkey-d-luffy|Luffy]]. Wanda calms them and has the hidden ones pull back, explaining that their job is to keep intruders out. She tells Luffy that the country was laid waste, then offers to take him to his friends. When he says he is glad that [[sanji|Sanji]] and the others are alive, Wanda says nothing.',
        },
      },
    },
    {
      episode: 761,
      chapter: 811,
      value: {
        title: { it: 'La miccia', en: 'The fuse' },
        body: {
          it: 'Dieci giorni prima, il gas velenoso si sta diradando dalla città quando degli stranieri camminano tra i mink a terra. Wanda, indebolita dal gas, li crede uomini di [[jack|Jack]] e si scaglia contro [[nami|Nami]]. Nami ha la meglio su di lei, e Wanda tira fuori un esplosivo acceso, pronta a farli saltare tutti in aria. Poi arriva di corsa una giovane mink che hanno salvato, e [[pedro|Pedro]] lo conferma: quegli stranieri non sono di Jack, e sono stati loro a dissolvere il gas. Wanda scoppia in lacrime. Gli stranieri si mettono al lavoro su una cura, e ogni mink avvelenato viene curato in tempo.',
          en: 'Ten days earlier, the poison gas is lifting from the city when strangers walk in among the fallen minks. Wanda, weak from the gas, thinks they are with [[jack|Jack]] and throws herself at [[nami|Nami]]. Nami overpowers her, and Wanda pulls out a lit explosive, ready to blow them all up. Then a young mink they saved comes running, and [[pedro|Pedro]] confirms it: these people are not Jack’s, and they are the ones who cleared the gas. Wanda bursts into tears. The strangers set to work on a cure, and every poisoned mink is treated in time.',
        },
      },
    },
    {
      episode: 779,
      chapter: 824,
      value: {
        title: { it: 'Fiducia in Rufy', en: 'Faith in Luffy' },
        body: {
          it: 'Dopo che i Cappello di Paglia hanno lasciato Zo, il mink scimmia di guardia al cancello confessa a Wanda che [[carrot|Carrot]] si è imbarcata di nascosto sulla loro nave, e che lei lo ha corrotto perché stesse zitto. Wanda non è preoccupata: Carrot è con [[monkey-d-luffy|Rufy]] e la sua ciurma. Trova [[inuarashi|Cane-tempesta]] di vedetta e gli chiede di riposare, offrendosi di mettere delle guardie al suo posto. Il duca non smette di chiedersi come i Pirati delle Cento Bestie abbiano trovato Zo. Ora che la flotta di [[jack|Jack]] è affondata spera che abbiano perso la strada, ma teme che possano tornare.',
          en: 'After the Straw Hats have left Zou, the monkey mink who keeps watch at the gate confesses to Wanda that [[carrot|Carrot]] slipped aboard their ship, and that she bribed him to keep quiet. Wanda is not worried: Carrot is with [[monkey-d-luffy|Luffy]] and his crew. She finds [[inuarashi|Inuarashi]] keeping watch and asks him to rest, offering to post guards instead. The duke cannot stop wondering how the Beasts Pirates found Zou at all. Now that [[jack|Jack]]’s fleet is sunk, he hopes they have lost the way, but he fears they may come back.',
        },
      },
    },
    {
      episode: 1003,
      chapter: 992,
      value: {
        title: { it: 'Dietro a Carrot', en: 'After Carrot' },
        body: {
          it: 'A Onigashima, sotto la luna piena, i mink combattono i Pirati delle Cento Bestie intorno al castello di [[kaido|Kaido]] e fermano i nemici che cercano di salire sul tetto. Poi [[carrot|Carrot]] corre via. Wanda non resta con gli altri: le va dietro. Carrot ha visto [[charlotte-perospero|Perospero]], e vuole vendicare [[pedro|Pedro]].',
          en: 'On Onigashima, under the full moon, the minks fight the Beasts Pirates around [[kaido|Kaido]]’s castle, holding back the enemies who try to reach the roof. Then [[carrot|Carrot]] runs off. Wanda does not stay with the others: she goes after her. Carrot has seen [[charlotte-perospero|Perospero]], and she means to avenge [[pedro|Pedro]].',
        },
      },
    },
    {
      episode: 1009,
      chapter: 995,
      value: {
        title: { it: 'Sotto la luna piena', en: 'Under the full moon' },
        body: {
          it: 'Fuori dal castello di [[kaido|Kaido]], [[charlotte-perospero|Perospero]] tende un arco di caramello per colpire [[marco|Marco]]. Wanda ha seguito [[carrot|Carrot]] fin lì, e sotto la luna piena le due assumono la forma Sulong. Prima che Perospero possa scoccare, gli squarciano la faccia. Poi, mentre [[charlotte-linlin|Big Mom]] torna verso il castello, Wanda e Carrot restano ad affrontare Perospero.',
          en: 'Outside [[kaido|Kaido]]’s castle, [[charlotte-perospero|Perospero]] draws a candy bow to shoot [[marco|Marco]]. Wanda has followed [[carrot|Carrot]] there, and under the full moon the two of them change into their Sulong forms. Before Perospero can fire, they slash him across the face. Then, while [[charlotte-linlin|Big Mom]] heads back into the castle, Wanda and Carrot stay to face Perospero.',
        },
      },
    },
    {
      episode: 1021,
      chapter: 1006,
      value: {
        title: { it: 'Sconfitte', en: 'Beaten' },
        body: {
          it: 'Wanda e [[carrot|Carrot]] combattono contro [[charlotte-perospero|Perospero]] davanti al castello di [[kaido|Kaido]] nella forma Sulong, la forza che dà loro la luna piena. Non dura. Le nuvole coprono la luna, Carrot perde la forma Sulong, e Perospero le batte entrambe. Le schernisce per [[pedro|Pedro]] e prosegue verso il castello, lasciando Wanda e Carrot a terra.',
          en: 'Wanda and [[carrot|Carrot]] fight [[charlotte-perospero|Perospero]] at the gate of [[kaido|Kaido]]’s castle in their Sulong forms, the strength the full moon gives them. It does not last. Clouds cover the moon and Carrot loses her Sulong form, and Perospero beats them both. He taunts them over [[pedro|Pedro]] and goes on into the castle, leaving Wanda and Carrot on the ground.',
        },
      },
    },
  ],
  'jack': [
    {
      episode: 757,
      chapter: 809,
      value: {
        title: { it: 'Oltre il cancello', en: 'Through the gate' },
        body: {
          it: 'Diciassette giorni prima che i Cappello di Paglia arrivino a Zo, dei pirati sfondano il cancello del Ducato di Mokomo e irrompono in città dietro a un mammut. Il mammut è Jack, e i suoi uomini pretendono che i mink consegnino un ninja di Wano. I mink rispondono di non conoscere nessun ninja. Jack abbatte gli edifici a colpi di proboscide e manda avanti i suoi soldati. I mink, giovani e vecchi, li respingono con l’elettro. Quando i mink gli propongono di parlare con il duca, Jack rifiuta e manda all’attacco i Gifters.',
          en: 'Seventeen days before the Straw Hats reach Zou, pirates break down the gate of the Mokomo Dukedom and charge into the city behind a mammoth. The mammoth is Jack, and his men demand that the minks hand over a ninja from Wano. The minks answer that they know no such ninja. Jack smashes buildings with his trunk and sends his soldiers in. The minks, young and old, drive them back with electro. When the minks suggest that he talk to the duke, Jack refuses and sends in the Gifters.',
        },
      },
    },
    {
      episode: 760,
      chapter: 810,
      value: {
        title: { it: 'Cinque giorni', en: 'Five days' },
        body: {
          it: 'Il duca [[inuarashi|Cane-tempesta]] getta a terra la spada e offre a Jack di perquisire l’intera isola, purché l’attacco finisca. Jack invece lo colpisce con la proboscide: smetterà quando il ninja sarà davanti a lui, e gli piace distruggere. Alle sei di sera arriva con i suoi uomini il duca che regna sulla notte, che rovescia il mammut sulla schiena, e Jack torna uomo per continuare a combattere. Per cinque giorni e cinque notti le truppe dei due duchi si danno il cambio contro di lui. I mink prendono il sopravvento, ma nessuno riesce ad abbattere Jack. Il quinto giorno lui libera un gas velenoso, e i mink crollano. I suoi uomini uccidono i guerrieri chiedendo del ninja, e Jack fa crocifiggere e torturare i più forti. Il giorno dopo lascia Zo per andare a salvare [[donquixote-doflamingo|Do Flamingo]].',
          en: 'Duke [[inuarashi|Inuarashi]] throws down his sword and offers to let Jack search the whole island, if only the attack stops. Jack swings his trunk at him instead: he will stop when the ninja stands in front of him, and he likes destroying things. At six in the evening the duke who rules the night takes over with his men and flips the mammoth onto its back, and Jack turns back into a man to fight on. For five days and nights the two dukes’ forces take turns against him. The minks gain the upper hand, but nobody brings Jack down. On the fifth day he releases a poison gas, and the minks fall. His men kill warriors while asking about the ninja, and Jack has the strongest crucified and tortured. The next day he leaves Zou to rescue [[donquixote-doflamingo|Doflamingo]].',
        },
      },
    },
    {
      episode: 779,
      chapter: 824,
      value: {
        title: { it: 'In fondo al mare', en: 'At the bottom of the sea' },
        body: {
          it: 'I giornali danno Jack per morto dopo il suo attacco alla Marina che scortava [[donquixote-doflamingo|Do Flamingo]]. Jack, ancora convalescente ma vivo, fa a pezzi il necrologio. I suoi uomini sono tornati da Zo senza [[raizo|Raizo]], così ci va lui, questa volta per uccidere l’elefante che porta l’isola. La sua flotta martella a cannonate lo stesso punto di una delle zampe anteriori. Poi [[zunesha|Zunisha]] colpisce con la proboscide e fracassa ogni nave, scaraventando in mare Jack e la sua ciurma. Lui non annega. Come chiunque abbia mangiato un frutto del diavolo non sa nuotare, e resta sul fondo del mare, furioso, ad aspettare che qualcuno lo tiri fuori.',
          en: 'The newspapers report Jack dead after his attack on the Marines escorting [[donquixote-doflamingo|Doflamingo]]. Jack, still recovering and very much alive, tears the obituary to pieces. His men have come back from Zou without [[raizo|Raizo]], so he sails there himself, this time to kill the elephant that carries the island. His fleet pounds the same spot on one of its front legs with cannon fire. Then [[zunesha|Zunesha]] swings its trunk and smashes every ship, throwing Jack and his crew into the sea. He does not drown. Like every Devil Fruit user he cannot swim, and he lies on the seabed, furious, waiting for someone to pull him out.',
        },
      },
    },
    {
      episode: 912,
      chapter: 921,
      value: {
        title: { it: 'Tempesta su Kuri', en: 'A storm over Kuri' },
        body: {
          it: 'In una città di Kuri una banda di ladri sta derubando la gente del cibo che le ha dato [[monkey-d-luffy|Rufy]], quando arriva Jack in cerca di Rufy. Il capo dei ladri, uno spadaccino, lo ferisce, e i due si sfidano a duello in mezzo alla città. Poi il cielo si riempie di nuvole scure da tempesta: [[kaido|Kaido]] è venuto di persona. Dall’alto, sopra la città, ordina a Jack di trovargli Rufy.',
          en: 'In a town in Kuri, a band of thieves is robbing the people of the food [[monkey-d-luffy|Luffy]] gave them when Jack arrives, looking for Luffy. The thieves’ leader, a swordsman, wounds him, and the two of them fight a duel in the middle of the town. Then dark storm clouds fill the sky: [[kaido|Kaido]] has come in person. From above the town, he orders Jack to find Luffy for him.',
        },
      },
    },
    {
      episode: 1003,
      chapter: 991,
      value: {
        title: { it: 'Interviene Kaido', en: 'Kaido steps in' },
        body: {
          it: 'Jack guida un plotone sul tetto del castello di [[kaido|Kaido]], a Onigashima, per dare man forte al suo capitano contro i samurai. C’è la luna piena, e i mink che li aspettano lassù assumono la forma Sulong. Lo scontro tra i mink e gli uomini di Jack è feroce, e nella forma di mammut Jack travolge i mink che lo attaccano. Poi anche [[inuarashi|Cane-tempesta]] e [[nekomamushi|Gatto-vipera]] si trasformano, lo affrontano insieme e lo battono. Prima che possano fargli di peggio, interviene Kaido, che lo manda a farsi curare le ferite.',
          en: 'Jack leads a platoon up to the roof of [[kaido|Kaido]]’s castle on Onigashima to back up his captain against the samurai. The full moon is out, and the minks waiting there change into their Sulong forms. The fight between the minks and Jack’s men is fierce, and in his mammoth form Jack overpowers the minks who come at him. Then [[inuarashi|Inuarashi]] and [[nekomamushi|Nekomamushi]] change too, take him on together and beat him. Before they can do worse, Kaido steps in and sends Jack off to have his wounds treated.',
        },
      },
    },
    {
      episode: 1051,
      chapter: 1026,
      value: {
        title: { it: 'Duello nel castello', en: 'The duel in the castle' },
        body: {
          it: 'Bendato, Jack va a uccidere i samurai di persona. Li trova nel castello, e [[inuarashi|Cane-tempesta]] resta indietro da solo ad affrontarlo perché gli altri possano andare avanti. Al chiuso la luna non si vede, e all’inizio è Jack ad avere la meglio. Poi Cane-tempesta lo scaraventa attraverso un muro, in una parte del castello rimasta senza tetto, e alla luce della luna il duca assume la forma Sulong. Quando le nuvole coprono la luna, torna normale e Jack ribalta il combattimento. Ma quando [[monkey-d-luffy|Rufy]] e [[kaido|Kaido]] si affrontano, l’urto squarcia le nuvole. Di nuovo in forma Sulong, Cane-tempesta colpisce Jack con lo Stile a una spada di Oden, e Jack crolla privo di sensi.',
          en: 'Bandaged, Jack goes to kill the samurai himself. He finds them in the castle, and [[inuarashi|Inuarashi]] stays behind alone to face him so that the others can go on. Indoors there is no moon, and at first Jack has the upper hand. Then Inuarashi throws him through a wall into a part of the castle whose roof is gone, and in the moonlight the duke changes into his Sulong form. When clouds cover the moon, Inuarashi changes back and Jack turns the fight around. But the clash between [[monkey-d-luffy|Luffy]] and [[kaido|Kaido]] tears the clouds open. Back in his Sulong form, Inuarashi strikes Jack with Oden One Sword Style, and Jack goes down unconscious.',
        },
      },
    },
  ],
  'raizo': [
    {
      episode: 768,
      chapter: 817,
      value: {
        title: {
          it: 'Non come se lo immaginavano',
          en: 'Not what they pictured',
        },
        body: {
          it: '[[inuarashi|Cane-tempesta]] e [[nekomamushi|Gatto-vipera]] guidano i loro ospiti su per l’Albero Balena fino a una porta nascosta sul retro. [[monkey-d-luffy|Rufy]], [[tony-tony-chopper|Chopper]], [[usopp|Usop]] e [[franky|Franky]] non vedono l’ora di conoscere un vero ninja. Nella grotta, incatenato a una grande pietra rossa, c’è un uomo in lacrime. Perché, chiede, i mink che gli portano da mangiare sono tutti feriti? I pirati lo fissano. È tarchiato, per niente simile al ninja che si erano immaginati.',
          en: '[[inuarashi|Inuarashi]] and [[nekomamushi|Nekomamushi]] lead their guests up the Whale Tree to a door hidden at its back. [[monkey-d-luffy|Luffy]], [[tony-tony-chopper|Chopper]], [[usopp|Usopp]] and [[franky|Franky]] can hardly wait to meet a real ninja. In the cave below, chained to a great red stone, is a man in tears. Why, he asks, are the minks who bring him food all hurt? The pirates stare at him. He is stocky, nothing like the ninja they had pictured.',
        },
      },
    },
    {
      episode: 769,
      chapter: 818,
      value: {
        title: { it: 'Arti ninja', en: 'Ninja arts' },
        body: {
          it: 'Raizo viene liberato dalle catene e ritrova [[kinemon|Kin’emon]], [[kanjuro|Kanjuro]] e [[momonosuke|Momonosuke]]. I pirati lo pregano di mostrare qualche arte ninja. Un ninja non si esibisce per spettacolo, risponde lui, ma quando vede quanto ci sono rimasti male cede, e i suoi trucchi li lasciano a bocca aperta. Poi, in cima all’Albero Balena, vede quello che resta della città sotto di loro. Lui e i samurai scoppiano in lacrime, e Raizo giura che rimetterà a posto le cose.',
          en: 'Raizo is freed from his chains and reunited with [[kinemon|Kin’emon]], [[kanjuro|Kanjuro]] and [[momonosuke|Momonosuke]]. The pirates beg him to show them some ninja arts. A ninja does not perform for show, he tells them, but when he sees how glum they look he gives in, and his tricks leave them delighted. Then, on top of the Whale Tree, he sees what is left of the city below. He and the samurai burst into tears, and Raizo swears he will make things right.',
        },
      },
    },
    {
      episode: 931,
      chapter: 935,
      value: {
        title: { it: 'Una voce dalla cella', en: 'A voice from the cell' },
        body: {
          it: 'Nella miniera-prigione di Udon, Raizo ruba le chiavi delle manette di agalmatolite dei prigionieri dalla cassa in cui sono custodite. Vuole liberare [[monkey-d-luffy|Rufy]], e da un nascondiglio lo guarda mentre viene portato davanti a [[queen|Queen]]. Poi una voce gli parla dalla cella buia alle sue spalle. Raizo resta senza parole: il prigioniero là dentro è un suo vecchio compagno.',
          en: 'In the prison mine of Udon, Raizo steals the keys to the prisoners’ Seastone handcuffs from the chest where they are kept. He means to free [[monkey-d-luffy|Luffy]], and he watches from a hiding place as Luffy is brought before [[queen|Queen]]. Then a voice speaks to him from the dark cell behind him. Raizo is stunned: the prisoner inside is an old comrade of his.',
        },
      },
    },
    {
      episode: 948,
      chapter: 948,
      value: {
        title: { it: 'Chiave e spada', en: 'Key and sword' },
        body: {
          it: 'Mentre le guardie sono occupate altrove, Raizo torna nella torre della prigione per prendere la chiave delle manette di [[kawamatsu|Kawamatsu]] e la sua spada. Le prende entrambe, salta da una finestra e, passando davanti alla cella, le lancia dentro. Kawamatsu si libera e, spada in pugno, ricaccia indietro le guardie venute a ucciderlo. I prigionieri non credono ai loro occhi: i Nove Foderi Rossi sono vivi, vent’anni dopo.',
          en: 'While the guards are busy elsewhere, Raizo goes back into the prison’s tower for the key to [[kawamatsu|Kawamatsu]]’s handcuffs and for his sword. He gets both, leaps out of a window and, as he flies past the cell, throws them inside. Kawamatsu frees himself and, sword in hand, drives back the guards who came to kill him. The prisoners can hardly believe it: the Nine Red Scabbards are alive, twenty years on.',
        },
      },
    },
    {
      episode: 1004,
      chapter: 992,
      value: {
        title: { it: 'La pergamena', en: 'The scroll' },
        body: {
          it: 'Sul tetto del castello di Onigashima, i Nove Foderi Rossi stringono [[kaido|Kaido]] da vicino, e le loro lame lo fanno sanguinare. Kaido prepara una vampata di fuoco per bruciarli tutti. Raizo gli si para davanti e srotola una pergamena gigante, che inghiotte l’intera vampata. Poi la pergamena si avvolge intorno a Kaido e il fuoco gli si riversa addosso. Quando le fiamme si diradano, Kaido non ha nemmeno una ferita, e i samurai continuano ad attaccarlo.',
          en: 'On the roof of the castle on Onigashima, the Nine Red Scabbards close in on [[kaido|Kaido]], and their blades draw his blood. Kaido gathers a blast of fire to burn them all. Raizo steps in front of it and unrolls a giant scroll, which takes the whole blast inside. Then the scroll wraps itself around Kaido, and the fire bursts out of it onto him. When the flames clear, Kaido shows no wound, and the samurai go on attacking.',
        },
      },
    },
    {
      episode: 1014,
      chapter: 1000,
      value: {
        title: { it: 'Sconfitti sul tetto', en: 'Beaten on the roof' },
        body: {
          it: 'Sul tetto del castello di Onigashima, i Nove Foderi Rossi continuano a combattere contro [[kaido|Kaido]], che le loro lame hanno già fatto sanguinare. Ma ora è Kaido ad avere la meglio. Travolge i samurai uno dopo l’altro, finché giacciono tutti sconfitti sul tetto, Raizo compreso. Quando [[charlotte-linlin|Big Mom]] raggiunge Kaido lassù, i samurai sono ancora a terra.',
          en: 'On the roof of the castle on Onigashima, the Nine Red Scabbards fight on against [[kaido|Kaido]], whom their blades have already made bleed. But Kaido now has the upper hand. He overwhelms the samurai one after another, until they are all lying beaten on the roof, Raizo among them. When [[charlotte-linlin|Big Mom]] joins Kaido up there, the samurai are still on the ground.',
        },
      },
    },
    {
      episode: 1067,
      chapter: 1041,
      value: {
        title: { it: 'Ninja contro ninja', en: 'Ninja against ninja' },
        body: {
          it: 'Nel castello in fiamme di Onigashima, Raizo affronta [[fukurokuju|Fukurokuju]], capo dei ninja di [[kurozumi-orochi|Orochi]]. Nello stesso istante ciascuno lancia sull’altro una tecnica di paralisi, e nessuno dei due può più muoversi. Le fiamme si allargano sul pavimento e Raizo prende fuoco, ma non scioglie la tecnica. Poi il fuoco raggiunge anche Fukurokuju. È lui il primo a cedere, e crolla a terra. Raizo ha resistito più a lungo.',
          en: 'In the burning castle on Onigashima, Raizo faces [[fukurokuju|Fukurokuju]], leader of [[kurozumi-orochi|Orochi]]’s ninja. Each of them casts a binding technique on the other at the same moment, and neither of them can move. The flames spread across the floor and Raizo catches fire, but he will not let go. Then the fire reaches Fukurokuju too. He is the first to give in to it, and he collapses. Raizo has outlasted him.',
        },
      },
    },
    {
      episode: 1073,
      chapter: 1049,
      value: {
        title: { it: 'Acqua da una pergamena', en: 'Water from a scroll' },
        body: {
          it: 'Il castello di Onigashima brucia da cima a fondo, e i combattenti dell’alleanza sono ancora dentro. Raizo, bruciacchiato dal suo duello, ha preparato qualcosa insieme a [[jinbe|Jinbe]]. Ora apre una pergamena, e ne esce un’enorme massa d’acqua. Jinbe la governa con le sue tecniche da uomo-pesce e la scaglia attraverso tutto il castello, spegnendo le fiamme.',
          en: 'The castle on Onigashima is burning from top to bottom, and the alliance’s fighters are still inside. Raizo, scorched from his duel, has been getting something ready with [[jinbe|Jinbe]]. Now he opens a scroll, and a huge mass of water pours out of it. Jinbe takes hold of the water with his Fish-Man techniques and sends it flooding through the whole castle, putting out the fires.',
        },
      },
    },
    {
      episode: 1083,
      chapter: 1056,
      value: {
        title: { it: 'Prosciugato', en: 'Drained' },
        body: {
          it: 'Una settimana dopo la guerra, l’ammiraglio [[ryokugyu|Ryokugyu]] avanza verso la Capitale fiorita, e Raizo è tra i samurai che gli vanno incontro per fermarlo. Ryokugyu lo trafigge con una radice e gli prosciuga l’acqua dal corpo, lasciandolo rinsecchito. Al castello, Raizo e [[shinobu|Shinobu]] giacciono in condizioni gravi, entrambi prosciugati dall’ammiraglio, e [[kinemon|Kin’emon]] va a trovarli.',
          en: 'A week after the war, Admiral [[ryokugyu|Ryokugyu]] walks toward the Flower Capital, and Raizo is among the samurai who go out to stop him. Ryokugyu runs Raizo through with a root and drains the water out of his body, leaving him withered. Back in the castle, Raizo and [[shinobu|Shinobu]] lie in critical condition, both drained by the admiral, and [[kinemon|Kin’emon]] comes to see them.',
        },
      },
    },
  ],
  'belo-betty': [
    {
      episode: 880,
      chapter: 905,
      value: {
        title: { it: 'Scegliete', en: 'Choose' },
        body: {
          it: 'Dei pirati che navigano sotto la bandiera di [[marshall-d-teach|Barbanera]] saccheggiano una città di porto del Regno di Lulusia, mentre il re è lontano, alla Reverie. Una donna che hanno gettato a terra finisce addosso a Belo Betty. Mentre [[morley|Morley]] esce dal terreno e respinge i pirati, Betty chiede agli abitanti che cosa intendono fare. Sventola la sua bandiera, e la gente sente salire una forza che non sapeva di avere. Raccolgono dei bastoni e cacciano i pirati. Betty lascia loro il capitano, da consegnare in cambio della taglia, e dà loro un modo per contattare l’Armata Rivoluzionaria.',
          en: 'Pirates who sail under [[marshall-d-teach|Blackbeard]]’s flag are looting a port town of the Lulusia Kingdom while its king is away at the Reverie. A woman they knock down falls against Belo Betty. As [[morley|Morley]] rises out of the ground to push the pirates back, Betty asks the townspeople what they are going to do. She waves her flag, and the people feel a strength they did not know they had. They pick up sticks and drive the pirates out. Betty leaves the captain to them, to turn in for his bounty, and gives them a way to contact the Revolutionary Army.',
        },
      },
    },
    {
      episode: 1116,
      chapter: 1082,
      value: {
        title: { it: 'La gente di Lulusia', en: 'The people of Lulusia' },
        body: {
          it: 'Da tempo i rivoluzionari dell’isola di Momoiro non ricevono risposta da [[sabo|Sabo]]. Poi una nave si avvicina all’isola, ed è Sabo, vivo, con a bordo dei profughi del Regno di Lulusia. I profughi vogliono unirsi all’Armata Rivoluzionaria. Belo Betty, che un tempo aveva aiutato la loro città a cacciare una banda di pirati, li accoglie sull’isola.',
          en: 'For a long time the revolutionaries on Momoiro Island have had no answer from [[sabo|Sabo]]. Then a ship approaches the island, and it is Sabo, alive, bringing refugees from the Lulusia Kingdom with him. The refugees want to join the Revolutionary Army. Belo Betty, who once helped their town drive off a band of pirates, welcomes them to the island.',
        },
      },
    },
    {
      episode: 1133,
      chapter: 1099,
      value: {
        title: { it: 'L’armata dell’Est', en: 'The East Army' },
        body: {
          it: 'Anni prima, [[bartholomew-kuma|Orso]], che gira il mondo in cerca di una cura per sua figlia [[jewelry-bonney|Bonney]], incrocia di nuovo la strada dell’Armata Rivoluzionaria. Belo Betty ha un favore da chiedergli: vuole il comando dell’armata dell’Est, il posto che era stato di [[ginny|Ginny]], e [[monkey-d-dragon|Dragon]] non lo darà a nessuno senza la benedizione di Orso. Orso gliela dà. Poi Dragon gli parla di [[vegapunk|Vegapunk]], e Orso parte per andare a cercarlo.',
          en: 'Years earlier, [[bartholomew-kuma|Kuma]], travelling the world in search of a cure for his daughter [[jewelry-bonney|Bonney]], crosses paths with the Revolutionary Army again. Belo Betty has a favour to ask him: she wants to command the East Army, the post [[ginny|Ginny]] once held, and [[monkey-d-dragon|Dragon]] will give it to no one without Kuma’s blessing. Kuma gives it to her. Then Dragon tells him about [[vegapunk|Vegapunk]], and Kuma sets off to find him.',
        },
      },
    },
  ],
  'morley': [
    {
      episode: 880,
      chapter: 905,
      value: {
        title: { it: 'Dal sottosuolo', en: 'Out of the ground' },
        body: {
          it: 'Dei pirati stanno saccheggiando una città di porto del Regno di Lulusia quando la strada si solleva e un gigante esce dal terreno: Morley, con bombetta, minigonna e un enorme tridente. I pirati restano a guardare, e Morley si imbarazza per tutta quell’attenzione. Poi pianta il tridente nella strada e spinge il terreno contro di loro come argilla, ricacciandoli indietro con un’ondata di terra. I pirati capiscono chi hanno davanti: quattro comandanti dell’Armata Rivoluzionaria.',
          en: 'Pirates are looting a port town of the Lulusia Kingdom when the street heaves and a giant climbs out of the ground: Morley, in a bowler hat and a miniskirt, with a huge trident. The pirates stare, and Morley grows flustered at all the attention. Then Morley drives the trident into the street and pushes the ground at them like clay, sending them reeling back before a wave of earth. The pirates realise who they are facing: four commanders of the Revolutionary Army.',
        },
      },
    },
    {
      episode: 883,
      chapter: 905,
      value: {
        title: { it: 'Un gigante nella parete', en: 'A giant in the wall' },
        body: {
          it: 'I reali salgono lungo la Red Line verso Mary Geoise con la bondola, diretti alla Reverie. Durante la salita un giovane re, terrorizzato dall’altezza, urla di aver visto un gigante nella parete. È vero: Morley è lì, dentro la Red Line, e guarda passare i reali. E accanto al giovane re, travestito da guardia, sale [[sabo|Sabo]].',
          en: 'Royals ride the bondola up the Red Line toward Mary Geoise for the Reverie. On the way up, a young king, terrified of the height, screams that he has seen a giant in the wall. He has: Morley is there, inside the Red Line, watching the royals go by. And riding up beside the young king, disguised as one of the guards, is [[sabo|Sabo]].',
        },
      },
    },
    {
      episode: 1117,
      chapter: 1083,
      value: {
        title: {
          it: 'Lo scontro a Mary Geoise',
          en: 'The fight in Mary Geoise',
        },
        body: {
          it: 'Il giorno in cui i rivoluzionari attaccano Mary Geoise durante la Reverie, due ammiragli scendono in campo contro di loro. Morley se la vede con [[ryokugyu|Ryokugyu]], mentre [[karasu|Karasu]] combatte con [[issho|Fujitora]]. Si combatte nella dimora dei Nobili Mondiali, e Ryokugyu deve trattenersi per non ferirne nessuno. Intanto [[sabo|Sabo]] è nel castello di Pangea, a caccia delle chiavi dei collari degli schiavi.',
          en: 'On the day the revolutionaries attack Mary Geoise during the Reverie, two admirals come against them. Morley takes on [[ryokugyu|Ryokugyu]], while [[karasu|Karasu]] fights [[issho|Fujitora]]. They are fighting in the home of the World Nobles, and Ryokugyu has to hold back so as not to hurt any of them. Meanwhile [[sabo|Sabo]] is inside Pangaea Castle, after the keys to the slaves’ collars.',
        },
      },
    },
    {
      episode: 1118,
      chapter: 1084,
      value: {
        title: { it: 'Morley prende Orso', en: 'Morley takes Kuma' },
        body: {
          it: 'Nella piazza di Mary Geoise, [[sai|Sai]] e [[leo|Leo]] hanno appiattito [[saint-charloss|Charloss]], e [[bartholomew-kuma|Orso]], il suo schiavo, sta per colpirli. Morley esce dal terreno e afferra Orso. Poi arriva [[karasu|Karasu]] con le chiavi dei collari degli schiavi, trovate da [[sabo|Sabo]] nel castello di Pangea. La missione è riuscita, e Morley porta via Orso.',
          en: 'In the plaza at Mary Geoise, [[sai|Sai]] and [[leo|Leo]] have flattened [[saint-charloss|Charloss]], and [[bartholomew-kuma|Kuma]], his slave, is about to blast them. Morley rises out of the ground and seizes Kuma. Then [[karasu|Karasu]] arrives with the keys to the slaves’ collars, which [[sabo|Sabo]] has found in Pangaea Castle. The mission has worked, and Morley gets away with Kuma.',
        },
      },
    },
  ],
  'karasu': [
    {
      episode: 880,
      chapter: 905,
      value: {
        title: { it: 'L’altoparlante', en: 'The loudspeaker' },
        body: {
          it: 'Uno stormo di corvi si posa su un tetto sopra una città di porto del Regno di Lulusia, e dai corvi prende forma un uomo mascherato: Karasu. I pirati che saccheggiano la città lo prendono in giro per come borbotta, e lui si infuria. Quando gli abitanti caricano i pirati, i corvi di Karasu piombano giù e strappano loro le armi di mano. Più tardi, mentre i comandanti lasciano la città, ammette di essersi dimenticato di accendere l’altoparlante.',
          en: 'A flock of crows settles on a roof above a port town of the Lulusia Kingdom, and out of them takes shape a man in a mask: Karasu. The pirates looting the town make fun of the way he mumbles, which only makes him angry. When the townspeople charge the pirates, Karasu’s crows swoop down and snatch the weapons out of their hands. Afterwards, as the commanders leave the town, he admits that he forgot to turn on his loudspeaker.',
        },
      },
    },
    {
      episode: 888,
      chapter: 908,
      value: {
        title: { it: 'Trattenuto', en: 'Held back' },
        body: {
          it: 'A Mary Geoise, [[rosward|Sant Roswald]] cavalca [[bartholomew-kuma|Orso]] come un animale e lo colpisce quando gli pare, e [[sabo|Sabo]] non si dà pace per quello che è successo al loro vecchio compagno. In una cavità che [[morley|Morley]] ha scavato sotto il dominio dei nobili, Karasu e gli altri comandanti cercano di calmarlo. Karasu dice a Sabo quello che sanno tutti: anche se liberassero Orso, non tornerebbe mai più quello di prima.',
          en: 'In Mary Geoise, [[rosward|Saint Roswald]] rides [[bartholomew-kuma|Kuma]] like an animal and strikes him whenever he likes, and [[sabo|Sabo]] is beside himself at what has become of their old comrade. In a hollow [[morley|Morley]] has dug beneath the nobles’ domain, Karasu and the other commanders try to calm him down. Karasu tells Sabo what they all know: even if they free Kuma, he will never be his old self again.',
        },
      },
    },
    {
      episode: 1117,
      chapter: 1083,
      value: {
        title: { it: 'Fuliggine', en: 'Soot' },
        body: {
          it: 'Il giorno in cui i rivoluzionari attaccano Mary Geoise durante la Reverie, Karasu aiuta a liberare gli schiavi dei Nobili Mondiali e li manda a radunarsi sul lato est della città, da dove verranno portati via. Quando le guardie gli sparano, il suo corpo si trasforma in fuliggine. Poi arrivano gli ammiragli. [[issho|Fujitora]] affronta Karasu, mentre [[ryokugyu|Ryokugyu]] si scontra con [[morley|Morley]].',
          en: 'On the day the revolutionaries attack Mary Geoise during the Reverie, Karasu helps free the World Nobles’ slaves and sends them to gather on the east side of the city, where they will be taken away. When guards open fire on him, his body turns to soot. Then the admirals arrive. [[issho|Fujitora]] takes on Karasu, while [[ryokugyu|Ryokugyu]] faces [[morley|Morley]].',
        },
      },
    },
    {
      episode: 1118,
      chapter: 1084,
      value: {
        title: { it: 'Le chiavi', en: 'The keys' },
        body: {
          it: 'Nel castello di Pangea, [[sabo|Sabo]] si impadronisce delle chiavi dei collari degli schiavi. Le consegna a uno dei corvi di Karasu, che le porta fino alla piazza, dove [[morley|Morley]], sbucando dal terreno, ha appena afferrato [[bartholomew-kuma|Orso]]. Con le chiavi in mano a Karasu la missione è compiuta, e i rivoluzionari fuggono con Orso.',
          en: 'Inside Pangaea Castle, [[sabo|Sabo]] gets hold of the keys to the slaves’ collars. He hands them to one of Karasu’s crows, and the crow carries them out to the plaza, where [[morley|Morley]] has just come up out of the ground and seized [[bartholomew-kuma|Kuma]]. With the keys in Karasu’s hands, the mission has succeeded, and the revolutionaries get away with Kuma.',
        },
      },
    },
  ],
  'lindbergh': [
    {
      episode: 880,
      chapter: 905,
      value: {
        title: { it: 'L’arma nuova', en: 'The new weapon' },
        body: {
          it: 'Lindbergh chiama [[sabo|Sabo]] con un lumacofono: lui e gli altri comandanti arriveranno un po’ in ritardo alla riunione sull’isola di Momoiro. Il motivo è una ciurma di pirati che saccheggia una città di porto del Regno di Lulusia. Lindbergh è seccato che [[morley|Morley]] abbia attaccato per primo, prima che lui potesse sfoggiare la sua arma nuova. Quando i pirati prendono la mira sugli abitanti che li caricano, finalmente può usarla: il suo Cool Shooter congela i fucili dei pirati.',
          en: 'Lindbergh calls [[sabo|Sabo]] on a Den Den Mushi: he and the other commanders will be a little late for the meeting on Momoiro Island. The reason is a pirate crew looting a port town of the Lulusia Kingdom. Lindbergh is annoyed that [[morley|Morley]] attacked first, before he could show off his new weapon. When the pirates take aim at the townspeople charging them, he finally gets to use it: his Cool Shooter freezes the pirates’ guns.',
        },
      },
    },
    {
      episode: 1098,
      chapter: 1068,
      value: {
        title: { it: 'Orso corre via', en: 'Kuma runs' },
        body: {
          it: 'Sull’isola di Momoiro, Lindbergh sta lavorando al corpo di [[bartholomew-kuma|Orso]] quando Orso all’improvviso si alza da solo, strappandosi di dosso tubi e macchinari. Lindbergh cerca di fermarlo. Orso riesce a malapena a muoversi, ma non si ferma, e [[monkey-d-dragon|Dragon]] e [[emporio-ivankov|Ivankov]] gli corrono dietro. Poi usa il suo potere per spingersi via dall’isola, e scompare.',
          en: 'On Momoiro Island, Lindbergh is working on [[bartholomew-kuma|Kuma]]’s body when Kuma suddenly gets up by himself, tearing free of the tubes and machines. Lindbergh tries to stop him. Kuma can barely move, but he will not stop, and [[monkey-d-dragon|Dragon]] and [[emporio-ivankov|Ivankov]] go after him. Then he uses his power to push himself off the island, and is gone.',
        },
      },
    },
    {
      episode: 1117,
      chapter: 1083,
      value: {
        title: { it: 'Liberare gli schiavi', en: 'Freeing the slaves' },
        body: {
          it: 'Il giorno in cui i rivoluzionari attaccano Mary Geoise durante la Reverie, il compito di Lindbergh sono gli schiavi. Mentre [[karasu|Karasu]] e [[morley|Morley]] tengono a bada i due ammiragli, [[issho|Fujitora]] e [[ryokugyu|Ryokugyu]], lui libera quanti più schiavi dei Nobili Mondiali può e dice loro di radunarsi sul lato est della città, da dove saranno portati in salvo.',
          en: 'On the day the revolutionaries attack Mary Geoise during the Reverie, Lindbergh’s job is the slaves. While [[karasu|Karasu]] and [[morley|Morley]] hold off the two admirals, [[issho|Fujitora]] and [[ryokugyu|Ryokugyu]], he sets free as many of the World Nobles’ slaves as he can and tells them to gather on the east side of the city, where they will be taken to safety.',
        },
      },
    },
  ],
  'ryokugyu': [
    {
      episode: 882,
      chapter: 905,
      value: {
        title: { it: 'Ordini ignorati', en: 'Orders ignored' },
        body: {
          it: 'Mentre i re di tutto il mondo arrivano a Mary Geoise per la Reverie, [[issho|Fujitora]] siede a mangiare, e accanto a lui c’è un altro ammiraglio, Ryokugyu. [[sakazuki|Sakazuki]] ha ordinato a Ryokugyu di cacciare Fujitora da Mary Geoise, ma lui non ha alcuna intenzione di farlo. Invece i due restano seduti a parlare della Flotta dei Sette.',
          en: 'As kings from all over the world arrive at Mary Geoise for the Reverie, [[issho|Fujitora]] sits eating, and beside him is another admiral, Ryokugyu. [[sakazuki|Sakazuki]] has ordered Ryokugyu to throw Fujitora out of Mary Geoise, but he has no intention of doing it. Instead the two of them sit and talk about the Seven Warlords of the Sea.',
        },
      },
    },
    {
      episode: 1081,
      chapter: 1054,
      value: {
        title: {
          it: 'Verso la Capitale fiorita',
          en: 'Toward the Flower Capital',
        },
        body: {
          it: 'Una settimana dopo la caduta di [[kaido|Kaido]], Ryokugyu arriva a Wano. Nella vecchia miniera-prigione di Udon sopraffà i Pirati delle Cento Bestie prigionieri, tra cui [[king|King]] e [[queen|Queen]], poi si incammina verso la Capitale fiorita per prendere [[monkey-d-luffy|Rufy]]. Sei samurai, tra cui [[inuarashi|Cane-tempesta]], [[nekomamushi|Gatto-vipera]] e [[raizo|Raizo]], gli sbarrano la strada. Ryokugyu trasforma il proprio corpo in un gigante di legno su cui i loro colpi non hanno effetto. [[yamato|Yamato]] e [[momonosuke|Momonosuke]] arrivano ad aiutarli.',
          en: 'A week after [[kaido|Kaido]]’s fall, Ryokugyu arrives in Wano. In the old prison mine of Udon he overpowers the captured Beasts Pirates, [[king|King]] and [[queen|Queen]] among them, then sets out for the Flower Capital to get [[monkey-d-luffy|Luffy]]. Six of the samurai, [[inuarashi|Inuarashi]], [[nekomamushi|Nekomamushi]] and [[raizo|Raizo]] among them, stand in his way. Ryokugyu turns his body into a giant of wood that shrugs off their blows. [[yamato|Yamato]] and [[momonosuke|Momonosuke]] come to help them.',
        },
      },
    },
    {
      episode: 1082,
      chapter: 1055,
      value: {
        title: { it: 'Un avvertimento dal mare', en: 'A warning from the sea' },
        body: {
          it: 'I samurai non riescono a fermare Ryokugyu, e [[momonosuke|Momonosuke]] è bloccato dai suoi rampicanti. Poi Momonosuke riesce a sputare fuoco, e il corpo di legno dell’ammiraglio va in fiamme. Prima che Ryokugyu possa continuare, un’ondata di Haki del Re Conquistatore lo investe da una nave al largo. È quello di [[shanks|Shanks]]. Ryokugyu rinuncia alla sua missione e si ritira da Wano.',
          en: 'The samurai cannot stop Ryokugyu, and [[momonosuke|Momonosuke]] is pinned down by his vines. Then Momonosuke manages to breathe fire, and the admiral’s wooden body goes up in flames. Before Ryokugyu can go on, a wave of Conqueror’s Haki washes over him from a ship off the coast. It is [[shanks|Shanks]]’s. Ryokugyu gives up his mission and withdraws from Wano.',
        },
      },
    },
    {
      episode: 1117,
      chapter: 1083,
      value: {
        title: { it: 'Attento ai nobili', en: 'Careful with the nobles' },
        body: {
          it: 'Il giorno in cui i rivoluzionari attaccano Mary Geoise durante la Reverie, i due ammiragli presenti nella Terra Santa li affrontano. Ryokugyu se la vede con [[morley|Morley]], mentre [[issho|Fujitora]] combatte con [[karasu|Karasu]]. Ma si combatte nella dimora dei Nobili Mondiali, e Ryokugyu deve trattenersi per non ferirne nessuno. Alla fine i rivoluzionari riescono a fuggire.',
          en: 'On the day the revolutionaries attack Mary Geoise during the Reverie, the two admirals in the holy land face them. Ryokugyu takes on [[morley|Morley]] while [[issho|Fujitora]] fights [[karasu|Karasu]]. But they are fighting in the home of the World Nobles, and Ryokugyu has to hold back so as not to hurt any of them. In the end the revolutionaries get away.',
        },
      },
    },
  ],
  'im': [
    {
      episode: 889,
      chapter: 908,
      value: {
        title: { it: 'Il Trono Vuoto', en: 'The Empty Throne' },
        body: {
          it: 'Mentre i re di tutto il mondo si radunano a Mary Geoise per la Reverie, una figura incappucciata porta il manifesto di taglia di [[monkey-d-luffy|Rufy]] in una stanza che custodisce un gigantesco cappello di paglia. Più tardi, mentre la Reverie comincia, i Cinque Astri di Saggezza incontrano quella figura nella sala del trono. È Im. Im si siede sul Trono Vuoto, il seggio su cui i fondatori del Governo Mondiale hanno stabilito che nessuno debba mai sedere, e i Cinque Astri si inginocchiano ai suoi piedi per porre una domanda.',
          en: 'While kings from all over the world gather at Mary Geoise for the Reverie, a hooded figure carries [[monkey-d-luffy|Luffy]]’s wanted poster to a room that holds a giant straw hat. Later, as the Reverie begins, the Five Elders meet that figure in the throne room. It is Im. Im sits down on the Empty Throne, the seat that the founders of the World Government declared no one may ever take, and the Five Elders kneel at Im’s feet with a question.',
        },
      },
    },
    {
      episode: 1089,
      chapter: 1060,
      value: {
        title: { it: 'Lulusia', en: 'Lulusia' },
        body: {
          it: 'La Marina intercetta una chiamata diretta alla base dei rivoluzionari, fatta da [[sabo|Sabo]] dal Regno di Lulusia, e i Cinque Astri di Saggezza scoprono dov’è. Sabo sta per raccontare agli altri che cosa ha visto davanti al Trono Vuoto, quando gli Astri ordinano di interrompere la chiamata e di dimenticarla. Nello stesso momento Im cancella Lulusia da una mappa. Il cielo sopra il regno si oscura, qualcosa lo colpisce dall’alto, e in pochi secondi l’intera isola non c’è più.',
          en: 'The Marines intercept a call to the revolutionaries’ base, made by [[sabo|Sabo]] from the Kingdom of Lulusia, and the Five Elders learn where he is. Sabo is about to tell the others what he saw at the Empty Throne when the Elders order the call cut off and forgotten. At the same moment, Im crosses Lulusia off a map. The sky over the kingdom darkens, something strikes it from above, and in a matter of seconds the whole island is gone.',
        },
      },
    },
    {
      episode: 1118,
      chapter: 1084,
      value: {
        title: { it: 'Ogni parola', en: 'Overheard' },
        body: {
          it: 'Davanti al Trono Vuoto, [[nefertari-cobra|Cobra]] interroga i Cinque Astri di Saggezza su [[nefertari-lili|Lili]], la regina del suo paese che ottocento anni fa non fece mai ritorno a casa, e chiede che cosa significhi la D. Gli Astri dicono di non saperne nulla. Im ha sentito ogni parola. Poi, tra lo sgomento di Cobra e degli stessi Astri, Im entra nella sala e si siede sul Trono Vuoto davanti a loro.',
          en: 'In front of the Empty Throne, [[nefertari-cobra|Cobra]] questions the Five Elders about [[nefertari-lili|Lili]], the queen of his country who never made it home eight hundred years ago, and asks them what the D. means. The Elders claim not to know. Im has overheard every word. Then, to the shock of Cobra and of the Elders themselves, Im walks into the room and sits on the Empty Throne in front of them.',
        },
      },
    },
    {
      episode: 1119,
      chapter: 1085,
      value: {
        title: { it: 'Il peggiore degli esiti', en: 'The worst outcome' },
        body: {
          it: 'Im dice a [[nefertari-cobra|Cobra]] che D. è il nome di chi si oppone a loro, e che se i Poneglyph sono sparsi per il mondo è opera della regina [[nefertari-lili|Lili]]. I Cinque Astri di Saggezza mettono mano alle armi. Im chiede a Cobra il nome completo della regina, così come lo ha firmato nella sua lettera, e Cobra, sapendo che non uscirà vivo da quella stanza, lo pronuncia: Nefertari D. Lili. All’istante Im lo trafigge. [[sabo|Sabo]], che stava ascoltando, attacca con le sue fiamme, e Im le ferma. Sabo cerca di portare via Cobra, ma Im li colpisce entrambi.',
          en: 'Im tells [[nefertari-cobra|Cobra]] that D. is the name of those who oppose them, and that the Poneglyphs scattered across the world are the doing of Queen [[nefertari-lili|Lili]]. The Five Elders ready their weapons. Im asks Cobra for her full name, as she signed it in her letter, and Cobra, knowing he will not leave the room alive, gives it: Nefertari D. Lili. At once Im runs him through. [[sabo|Sabo]], who has been listening, attacks with his flames, and Im stops them. Sabo tries to carry Cobra away, but Im strikes them both.',
        },
      },
    },
    {
      episode: 1153,
      chapter: 1122,
      value: {
        title: { it: 'L’Haki di Joy Boy', en: 'Joy Boy’s Haki' },
        body: {
          it: 'Su Egghead, [[emet|Emet]], il Gigante di Ferro, libera l’ultimo Haki che [[joy-boy|Joy Boy]] aveva conservato dentro di lui. L’onda rimanda [[topman-warcury|Warcury]], [[ethanbaron-v-nusjuro|Nusjuro]] e [[shepherd-ju-peter|Ju Peter]] dei Cinque Astri di Saggezza a Mary Geoise. La sua forza arriva anche al castello di Pangea, dove Im resta dolorante, percependo Joy Boy.',
          en: 'On Egghead, [[emet|Emet]] the Iron Giant releases the last of the Haki that [[joy-boy|Joy Boy]] once stored inside him. The blast sends [[topman-warcury|Warcury]], [[ethanbaron-v-nusjuro|Nusjuro]] and [[shepherd-ju-peter|Ju Peter]] of the Five Elders back to Mary Geoise. Its force is felt in Pangaea Castle too, where Im is left in pain, sensing Joy Boy.',
        },
      },
    },
    {
      episode: 1155,
      chapter: 1125,
      value: {
        title: { it: 'Senza più immortalità', en: 'Stripped of immortality' },
        body: {
          it: 'Quando i Cappello di Paglia sono ormai fuggiti da Egghead, [[figarland-garling|Garling]] si presenta ai Cinque Astri di Saggezza a Mary Geoise e annuncia di essere ora uno di loro, nell’incarico che era di [[jaygarcia-saturn|Saturn]]. Saturn, a bordo di una nave della Marina, non è riuscito a fermare i pirati. Per questo Im lo priva dell’immortalità. Il suo corpo avvizzisce, e in pochi istanti di lui non resta che uno scheletro.',
          en: 'Once the Straw Hats have escaped from Egghead, [[figarland-garling|Garling]] walks in on the Five Elders in Mary Geoise and tells them he is now one of them, in the post that was [[jaygarcia-saturn|Saturn]]’s. Saturn, aboard a Marine ship, failed to stop the pirates. For that, Im strips him of his immortality. His body withers away, and in moments nothing is left of him but a skeleton.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
