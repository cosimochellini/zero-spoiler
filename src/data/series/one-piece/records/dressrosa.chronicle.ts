import type { Dated, Story, Timeline } from '~/data/types'

import {
  CAESAR_GATE,
  OFF_TO_MEET,
  PALACE_SHOT,
  SNOW_WOMAN,
  STONE_GIANT,
  TOYS_HUMAN,
} from './east-blue.chronicle'
import { CHEST_SMILE } from './summit-war.chronicle'
import {
  GIRL_IN_FIRE,
  LEFT_ARM,
  MOUNTAIN_GOD,
  ODEN_FACE,
} from './wano.chronicle'
import { JUST_THIS_ONCE, NEVER_HANDED_OVER } from './whole-cake.chronicle'

/** Wicca names the three who wiped out the army: Wicca, Trebol, Diamante, Pica. */
const LEFT_NO_SWORDS = {
  episode: 652,
  chapter: 722,
  value: {
    title: {
      it: 'La sinistra è dove non ci sono le spade',
      en: 'Left is where the swords are not',
    },
    body: {
      it: 'In spalla a [[roronoa-zoro|Zoro]] per le vie di Acacia, Wicca rinuncia alla destra e alla sinistra e gli spiega che la sinistra è il lato dove non porta le spade. Intanto lo informa: a dare l’assalto alla sua nave è [[jora|Jora]], che disarma gli avversari in modo artistico, e lei ha imparato i nomi, le facce e i poteri di tutti gli ufficiali, soprattutto dei tre che dieci anni fa hanno annientato l’intero esercito di Dressrosa, Trebol, Diamante e Pica. Zoro non riesce a credere all’età che dice di avere. Poi li raggiungono [[sanji|Sanji]] e [[kinemon|Kin’emon]], e [[viola|Violet]] rivela che la nave è stata dirottata verso Green Bit.',
      en: 'Riding with [[roronoa-zoro|Zoro]] through the streets of Acacia, Wicca gives up on right and left and tells him that left is the side without his swords. On the way she briefs him: the officer attacking his ship is [[jora|Jora]], who disarms her opponents in an artistic way, and she has learned the names, faces and powers of every executive, above all the three who wiped out the whole Dressrosa army ten years ago, Trebol, Diamante and Pica. Zoro cannot believe the age she tells him. Then [[sanji|Sanji]] and [[kinemon|Kin’emon]] catch up with them, and [[viola|Violet]] reveals that the ship has been hijacked and taken toward Green Bit.',
    },
  },
} satisfies Dated<Story>

/** The prisoners in the cage learn who Joker is: Caesar Clown, Monet, Vergo. */
const PH_CAGE = {
  episode: 599,
  chapter: 673,
  value: {
    title: { it: 'Il vero nome di Joker', en: 'Joker’s real name' },
    body: {
      it: 'Caesar Clown riporta al laboratorio i bambini fuggiti attirandoli con un sacco di caramelle, mentre i suoi prigionieri stanno in gabbia, legati con l’agalmatolite: [[monkey-d-luffy|Rufy]], [[nico-robin|Robin]], [[franky|Franky]], [[trafalgar-law|Law]], [[smoker|Smoker]] e [[tashigi|Tashigi]]. Fuori dalle sbarre ci sono Monet e Vergo, il viceammiraglio che comanda la base G-5. Smoker grida che i Marine chiusi fuori moriranno; a Vergo non importa, e dice a Smoker e Tashigi che, ora che sanno chi è, moriranno qui. Law spiega: Vergo lavora per un mediatore della malavita chiamato Joker, come un tempo Law stesso, e Joker è il capo che ha mandato Monet a sorvegliare Caesar e l’uomo per cui Caesar lavora: il suo vero nome è [[donquixote-doflamingo|Donquijote Do Flamingo]].',
      en: 'Caesar Clown lures the runaway children back to the laboratory with a sack of candy, while his prisoners sit in a cage, bound in seastone: [[monkey-d-luffy|Luffy]], [[nico-robin|Robin]], [[franky|Franky]], [[trafalgar-law|Law]], [[smoker|Smoker]] and [[tashigi|Tashigi]]. Outside the bars stand Monet and Vergo, the vice admiral who commands the G-5 base. Smoker shouts that the Marines shut outside will die; Vergo does not care, and tells Smoker and Tashigi that, now they know who he is, they will die here. Law explains: Vergo works for an underworld broker called Joker, as Law once did himself, and Joker, the boss who sent Monet to watch Caesar and the man Caesar answers to, is really [[donquixote-doflamingo|Donquixote Doflamingo]].',
    },
  },
} satisfies Dated<Story>

/** Caesar stabs the heart he thinks is Smoker’s: Caesar Clown, Monet. */
const PH_WRONG_HEART = {
  episode: 620,
  chapter: 694,
  value: {
    title: { it: 'Il cuore sbagliato', en: 'The wrong heart' },
    body: {
      it: 'Sulla petroliera, dove sono venuti a prenderlo, Caesar Clown stringe ancora il cuore che crede di [[smoker|Smoker]]. Nel laboratorio Monet aspetta accanto al pulsante che farà esplodere tutto, e dentro di sé saluta [[donquixote-doflamingo|Do Flamingo]], che sarà il prossimo Re dei pirati. Caesar pianta una punta nel cuore e ride: muori, Smoker. Smoker non ha niente; è Monet a sputare sangue, a trovarsi un buco nel petto e a cadere morta. [[trafalgar-law|Law]] spiega: quando Caesar gli ha promesso il cuore di Monet in cambio del suo, Law l’ha preso, e poi gliel’ha restituito senza dire niente. Do Flamingo le ordina di rispondere, e non riceve risposta.',
      en: 'On the tanker, where he is about to be carried off, Caesar Clown still holds the heart he believes is [[smoker|Smoker]]’s. In the laboratory Monet waits by the button that will blow everything up, and in her mind says goodbye to [[donquixote-doflamingo|Doflamingo]], who will be the next Pirate King. Caesar drives a spike into the heart and laughs: die, Smoker. Smoker is unharmed; instead Monet coughs blood, finds a hole in her chest and falls dead. [[trafalgar-law|Law]] explains: when Caesar promised him Monet’s heart in exchange for his own, Law took it, and then quietly gave it back to her. Doflamingo orders her to answer, and gets no reply.',
    },
  },
} satisfies Dated<Story>

/** Kin’emon breaks out of the stone and finds his son: Kin’emon, Momonosuke. */
const PH_REUNION = {
  episode: 622,
  chapter: 696,
  value: {
    title: { it: 'Padre e figlio', en: 'Father and son' },
    body: {
      it: 'Accanto alla petroliera [[brook|Brook]] confessa di aver rotto il corpo pietrificato del samurai. Il guscio si crepa e Kin’emon ne esce vivo; [[sanji|Sanji]] lo prende a calci perché non è morto come doveva. Momonosuke, di nuovo bambino, gli salta in braccio, e riceve un abito come quello del padre. Quando Sanji gli serve lo stufato, l’orgoglio gli fa dire che non ha fame, e Sanji lo afferra per il colletto: il cibo non si spreca. Kin’emon sta già mangiando, e dice al figlio che del cuoco ci si può fidare. Momonosuke mangia piangendo, mentre pirati, Marine e bambini si mettono in fila per il banchetto.',
      en: 'Beside the tanker [[brook|Brook]] confesses that he has broken the samurai’s petrified body. The shell cracks, and Kin’emon climbs out alive; [[sanji|Sanji]] kicks him for not being dead as he was supposed to be. Momonosuke, a boy again, leaps into his father’s arms and is given clothes like his. When Sanji serves him stew, his pride makes him say he is not hungry, and Sanji grabs him by the collar: nobody wastes food. Kin’emon is already eating, and tells his son the cook can be trusted. Momonosuke eats, crying, while pirates, Marines and children line up for the banquet.',
    },
  },
} satisfies Dated<Story>

/** Vergo finds Corazon out on Minion Island: Donquixote Rosinante, Vergo. */
const MINION_LETTER = {
  episode: 705,
  chapter: 768,
  value: {
    title: { it: 'La lettera', en: 'The letter' },
    body: {
      it: 'Sanguinante per i colpi presi mentre lo rubava, Corazon raggiunge [[trafalgar-law|Law]] nella neve di Minion e gli fa ingoiare a forza il frutto. Poi lo manda con una piccola capsula alla nave di vedetta della Marina. Law la consegna a un ufficiale solo e lo prega di salvare il suo amico, a cui hanno sparato. L’ufficiale è Vergo. Corazon lo riconosce e si lascia sfuggire il suo nome, e Vergo legge la lettera: la spia della Marina è Corazon. Li pesta tutti e due e fa rapporto a [[donquixote-doflamingo|Do Flamingo]]. Quando si volta, i due sono spariti, e una gabbia di fili si chiude sulla città.',
      en: 'Bleeding from the shots he took stealing it, Corazon finds [[trafalgar-law|Law]] in the snow on Minion Island and forces the fruit down the boy’s throat. Then he sends him with a small capsule to the Marine lookout ship. Law hands it to a lone officer and begs him to save his friend, who has been shot. The officer is Vergo. Corazon recognises him and blurts out his name, and Vergo reads the letter: the Marine spy is Corazon. He beats them both and reports to [[donquixote-doflamingo|Doflamingo]]. When he turns round, the two are gone, and a cage of strings is closing over the town.',
    },
  },
} satisfies Dated<Story>

/** Doflamingo takes Dressrosa in one night: Trebol, Diamante, Pica. */
const ONE_NIGHT = {
  episode: 660,
  chapter: 728,
  value: {
    title: { it: 'In una notte', en: 'In a single night' },
    body: {
      it: 'Dieci anni fa il re [[riku-doldo-iii|Riku]] attraversa le strade con il suo esercito facendo strage, piangendo e implorando che qualcuno lo uccida, e la gente maledice il nome dei Riku. I soldati caricano un uomo chino su una donna ferita, e tre gambe enormi li spazzano via: [[donquixote-doflamingo|Do Flamingo]] arriva seduto sulle spalle di Diamante, Trebol e Pica, dice che sono venuti a salvare il paese e si presenta. Butta giù Riku da cavallo e ordina ai tre ufficiali di togliere di mezzo chi avvelena il paese. La folla lo acclama. È così, racconta il soldatino, che Do Flamingo si è preso Dressrosa in una sola notte.',
      en: 'Ten years ago, King [[riku-doldo-iii|Riku]] rampages through the streets with his army, weeping and begging someone to kill him, and the people curse the Riku name. Soldiers charge a man bent over a wounded woman, and three huge legs kick them away: [[donquixote-doflamingo|Doflamingo]] arrives sitting on the shoulders of Diamante, Trebol and Pica, says they have come to save the country and introduces himself. He kicks Riku off his horse and orders his three officers to get rid of whoever is poisoning the country. The crowd cheers him. That, the toy soldier tells them, is how Doflamingo took Dressrosa in a single night.',
    },
  },
} satisfies Dated<Story>

/** The dwarves reach the underground port: Trebol, Sugar. */
const UNDERGROUND_PORT = {
  episode: 664,
  chapter: 732,
  value: {
    title: { it: 'Il porto sotterraneo', en: 'The underground port' },
    body: {
      it: 'Attraverso un tunnel scavato dai nani, [[leo|Leo]] e l’esercito dei Tontatta portano [[usopp|Usop]] e [[nico-robin|Robin]] sotto l’altopiano del palazzo; [[franky|Franky]], troppo grosso per il passaggio, passa da solo per la Casa dei giocattoli in superficie. Lungo la strada i nani elencano gli ufficiali della famiglia Donquijote e quello che ognuno sa fare. In fondo al tunnel c’è un porto sotterraneo immenso, che da sopra nessuno vede, e lì c’è il loro bersaglio: Sugar, la ragazzina il cui potere tiene al lavoro i giocattoli, sorvegliata da Trebol in persona.',
      en: 'Through a tunnel the dwarves have dug, [[leo|Leo]] and the Tontatta army lead [[usopp|Usopp]] and [[nico-robin|Robin]] beneath the palace plateau; [[franky|Franky]], too big for the passage, goes alone through the Toy House above ground. On the way the dwarves list the Donquixote family’s officers and what each of them can do. At the end of the tunnel lies a vast underground port that nobody above can see, and in it their target: Sugar, the girl whose power keeps the toys at work, guarded by Trebol himself.',
    },
  },
} satisfies Dated<Story>

/** Sugar makes Cavendish a toy: Trebol, Sugar. */
const NEVER_SIGNED = {
  episode: 669,
  chapter: 737,
  value: {
    title: { it: 'Un contratto mai firmato', en: 'A contract never signed' },
    body: {
      it: 'Nella torre degli ufficiali sopra il porto sotterraneo, [[cavendish|Cavendish]], uno dei combattenti del torneo, è incollato nel muco di Trebol e ordina a Sugar di toglierglielo di dosso. Lei invece lo trasforma in un giocattolo, legato da un contratto che non ha mai accettato: non fare del male agli umani e obbedire alla famiglia Donquijote. Nessuno si ricorda più chi era, sghignazza Trebol, e d’ora in poi lavorerà e morirà per Do Flamingo. Fuori i nani preparano il loro piano: Sugar adora l’uva, e [[leo|Leo]] infilerà nel suo cesto una palla della spezia più piccante del mondo, fatta a forma di acino.',
      en: 'In the officers’ tower above the underground port, [[cavendish|Cavendish]], one of the tournament fighters, lies stuck in Trebol’s mucus and orders Sugar to get it off him. She turns him into a toy instead, bound by a contract he never agreed to: never to harm humans, and to obey the Donquixote family. Nobody remembers who he was any more, Trebol gloats, and from now on he will work and die for Doflamingo. Outside, the dwarves make their plan: Sugar loves grapes, so [[leo|Leo]] will slip a ball of the hottest spice in the world, shaped like a grape, into her basket.',
    },
  },
} satisfies Dated<Story>

/** The dwarves storm the officers’ tower: Trebol, Sugar. */
const SHIP_IN_THE_TOWER = {
  episode: 672,
  chapter: 739,
  value: {
    title: { it: 'Una nave nella torre', en: 'A ship through the tower' },
    body: {
      it: 'I nani danno l’assalto alla torre. Sugar trasforma i primi in orsacchiotti obbligati a obbedirle, e gli altri li dimenticano all’istante e si ritrovano a combatterli come sconosciuti. Sugar richiama Trebol, che un’esca di [[nico-robin|Robin]] aveva portato lontano; quando capisce che i Cappello di Paglia vogliono Sugar, lui scaglia un’intera nave contro la torre, e Sugar lo prende a calci per questo. Poi interrogano i nani catturati: Trebol finge che [[usopp|Usop]] sia un suo caro amico e [[leo|Leo]] si lascia sfuggire il nome, e Sugar li inganna allo stesso modo sul soldatino. Leo resta gravemente ferito.',
      en: 'The dwarves storm the tower. Sugar turns the first ones into toy bears bound to obey her, and the rest forget them at once and find themselves fighting them as strangers. She calls back Trebol, whom a decoy of [[nico-robin|Robin]]’s has drawn away; when he grasps that the Straw Hats are after Sugar, he hurls a whole ship into the tower, and Sugar kicks him for it. Then they question the captured dwarves: Trebol pretends that [[usopp|Usopp]] is a dear friend of his and [[leo|Leo]] blurts out the name, and Sugar tricks them the same way about the toy soldier. Leo is left badly hurt.',
    },
  },
} satisfies Dated<Story>

/** The Marines round up the Donquixote officers: Trebol, Diamante, Pica, Sugar. */
const SEASTONE_FOR_THE_FAMILY = {
  episode: 735,
  chapter: 792,
  value: {
    title: {
      it: 'Agalmatolite per la famiglia',
      en: 'Seastone for the family',
    },
    body: {
      it: 'Dopo la sconfitta di [[donquixote-doflamingo|Do Flamingo]], la Marina perlustra Dressrosa in cerca della sua ciurma e trova a uno a uno gli ufficiali sconfitti. Quasi tutti hanno mangiato un frutto del diavolo, e ai soldati viene ordinato di legarli con l’agalmatolite; Do Flamingo stesso finisce avvolto in catene di agalmatolite. Un Marine chiede se il quartier generale è stato avvertito, e un altro risponde che l’ammiraglio [[issho|Fujitora]] ha ordinato di aspettare a fare rapporto. Intanto i ranghi più bassi della famiglia vengono portati via.',
      en: 'After [[donquixote-doflamingo|Doflamingo]]’s defeat, the Marines comb Dressrosa for his crew and find the defeated officers one by one. Most of them have eaten Devil Fruits, so the soldiers are told to bind them in seastone, and Doflamingo himself is wrapped in seastone chains. One Marine asks whether headquarters has been told, and another answers that Admiral [[issho|Fujitora]] has ordered them to hold off on the report. Meanwhile the family’s lower ranks are led away.',
    },
  },
} satisfies Dated<Story>

/** The samurai ask the Straw Hats for help: Kin’emon, Momonosuke. */
const ZOU_ASK = {
  episode: 771,
  chapter: 819,
  value: {
    title: { it: 'Chiedilo tu', en: 'Ask it yourself' },
    body: {
      it: 'A Zou i samurai dicono finalmente perché sono venuti: vogliono riprendersi il loro paese, aprirne i confini e abbattere [[kaido|Kaido]]. Kin’emon e gli altri vassalli chiedono aiuto a [[monkey-d-luffy|Rufy]] e a [[trafalgar-law|Law]]. Tra lo stupore di tutti Rufy rifiuta, e dice a Momonosuke, che piange, che se è lui il loro capo è lui che deve chiedere. Momonosuke si fa avanti e supplica Rufy di aiutarlo ad abbattere Kaido. Rufy accetta, e pirati, visoni e samurai si uniscono in un’unica alleanza.',
      en: 'On Zou the samurai say at last why they came: they mean to take back their country, open its borders and bring down [[kaido|Kaido]]. Kin’emon and the other retainers ask [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] for help. To everyone’s shock Luffy refuses, and tells the crying Momonosuke that if he is their leader, he is the one who should ask. Momonosuke steps forward and begs Luffy to help him take Kaido down. Luffy agrees, and pirates, minks and samurai join in one alliance.',
    },
  },
} satisfies Dated<Story>

/** Kanjuro unmasks himself as the spy: Kin’emon, Momonosuke. */
const THE_SPY = {
  episode: 977,
  chapter: 974,
  value: {
    title: { it: 'La spia', en: 'The spy' },
    body: {
      it: 'I Nove Foderi Rossi prendono il mare verso Onigashima e lasciano Momonosuke a terra, affidato a [[shinobu|Shinobu]]. I loro piani sono stati traditi già tre volte, e sulla barca Kin’emon ammette che tra loro deve esserci una spia. [[kanjuro|Kanjuro]] confessa: è della famiglia Kurozumi e ha sempre servito [[kurozumi-orochi|Orochi]]. Le navi di [[kaido|Kaido]] sbarrano loro la strada. Kin’emon lo abbatte, ma è solo un suo disegno: il vero Kanjuro è rimasto al porto, e ha preso Momonosuke per portarlo a Onigashima.',
      en: 'The Nine Red Scabbards set out for Onigashima and leave Momonosuke on shore in [[shinobu|Shinobu]]’s care. Their plans have been betrayed three times now, and on the boat Kin’emon admits there must be a spy among them. [[kanjuro|Kanjuro]] confesses: he is of the Kurozumi family and has served [[kurozumi-orochi|Orochi]] all along. [[kaido|Kaido]]’s ships bar their way. Kin’emon cuts him down, but it is only one of his drawings: the real Kanjuro stayed behind at the port, and has seized Momonosuke to take him to Onigashima.',
    },
  },
} satisfies Dated<Story>

/** Kin’emon holds Kaido back while Momonosuke runs: Kin’emon, Momonosuke. */
const LAST_STAND = {
  episode: 1036,
  chapter: 1015,
  value: {
    title: { it: 'Chiamami padre', en: 'Call me father' },
    body: {
      it: '[[kaido|Kaido]] ha già battuto Kin’emon, ma il samurai si rialza e continua a colpirlo con la spada spezzata, per dare a [[shinobu|Shinobu]] e Momonosuke il tempo di scappare. Ricorda quando disse al bambino di chiamarlo padre, per nascondere il suo legame con [[kozuki-oden|Oden]], e di come la finzione abbia funzionato. Kaido lo trafigge alla schiena e lui cade. Mentre Shinobu corre portandolo in braccio, Momonosuke afferra una delle lumache che parlano a tutta l’isola e annuncia agli alleati che [[monkey-d-luffy|Rufy]] è vivo e tornerà: devono continuare a combattere.',
      en: '[[kaido|Kaido]] has already beaten Kin’emon, but the samurai keeps getting up and stabbing at him with his broken sword, to give [[shinobu|Shinobu]] and Momonosuke time to run. He remembers telling the boy to call him father, to hide his tie to [[kozuki-oden|Oden]], and how well the pretence worked. Kaido stabs him through the back and he falls. As Shinobu runs with him in her arms, Momonosuke takes hold of one of the snails that speak to the whole island and tells the allies that [[monkey-d-luffy|Luffy]] is alive and will come back: they must keep fighting.',
    },
  },
} satisfies Dated<Story>

/** The Straw Hats leave Wano: Momonosuke, Kin’emon. */
const THE_FLAG = {
  episode: 1085,
  chapter: 1057,
  value: {
    title: { it: 'Una bandiera per lo shogun', en: 'A flag for the shogun' },
    body: {
      it: 'Momonosuke, Kin’emon e [[yamato|Yamato]] corrono verso il porto di Tokage, e i due samurai sono furiosi: i Cappello di Paglia se ne vanno senza salutare. Yamato spiega che resterà: vuole girare Wano prima di partire, come fece [[kozuki-oden|Oden]]. Sulla spiaggia Momonosuke scoppia in lacrime e supplica [[monkey-d-luffy|Rufy]] di non andarsene. Rufy gli dà una bandiera con il simbolo della ciurma e gli dice che lo considera un fratello: se lui, Kin’emon e Yamato decideranno mai di diventare pirati, verrà a prenderli. La nave salpa, e Momonosuke si chiede dove appendere la bandiera.',
      en: 'Momonosuke, Kin’emon and [[yamato|Yamato]] hurry to Tokage Port, and the two samurai are furious: the Straw Hats are leaving without saying goodbye. Yamato explains that he is staying: he wants to travel Wano before setting out, as [[kozuki-oden|Oden]] did. On the beach Momonosuke bursts into tears and begs [[monkey-d-luffy|Luffy]] not to go. Luffy gives him a flag with the crew’s mark on it and tells him he thinks of him as a brother: if he, Kin’emon and Yamato ever decide to become pirates, Luffy will come and pick them up. The ship sails, and Momonosuke wonders where to fly the flag.',
    },
  },
} satisfies Dated<Story>

/** Three captains in Kid's hideout: Kid, Killer, Hawkins, Apoo. */
const THREE_CREWS: Dated<Story> = {
  episode: 603,
  chapter: 677,
  value: {
    title: { it: 'Tre ciurme', en: 'Three crews' },
    body: {
      it: 'Nel Nuovo Mondo, Kidd e Killer guardano la trasmissione dove [[caesar-clown|Caesar Clown]] mostra i suoi prigionieri, e Kidd si diverte a vedere che [[monkey-d-luffy|Rufy]] è tornato. Poi Killer lo porta dagli ospiti che aspettano nel loro nascondiglio, raccomandandogli di essere gentile. Nella stanza ci sono Scratchmen Apoo e Basil Hawkins. Apoo l’ha messa a soqquadro e ha picchiato uno degli uomini di Kidd: quando ti invita un nemico, dice, ti aspetti un cecchino. Kidd e Apoo stanno per azzuffarsi, e Hawkins dice che l’incontro è una sciocchezza e fa per andarsene. Killer si mette in mezzo e ricorda a tutti perché sono lì: le tre ciurme sono venute a formare un’alleanza.',
      en: 'In the New World, Kid and Killer watch the broadcast in which [[caesar-clown|Caesar Clown]] shows off his prisoners, and Kid is amused to see that [[monkey-d-luffy|Luffy]] is back. Then Killer takes him to the guests waiting in their hideout, telling him to be friendly. In the room are Scratchmen Apoo and Basil Hawkins. Apoo has wrecked it and beaten one of Kid’s men: when an enemy invites you, he says, you expect a sniper. Kid and Apoo are about to fight, and Hawkins calls the meeting foolish and gets up to leave. Killer steps between them and reminds them all why they are there: the three crews have come to form an alliance.',
    },
  },
}

/** Kaido drops from a sky island onto the alliance's base: Kid, Killer, Hawkins, Apoo, Urouge. */
const KAIDO_FALLS: Dated<Story> = {
  episode: 739,
  chapter: 795,
  value: {
    title: { it: 'Un uomo cade dal cielo', en: 'A man falls from the sky' },
    body: {
      it: 'A tavola nel loro nascondiglio, Kidd, Killer, Apoo e Hawkins parlano della notizia della caduta di [[donquixote-doflamingo|Do Flamingo]]. Kidd pensa che [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] puntino a [[kaido|Kaido]], e Killer ne è contento: l’obiettivo della loro alleanza è [[shanks|Shanks]]. Intanto, su un’isola del cielo, Urouge si sta riprendendo dalle ferite quando arriva un uomo gigantesco in cerca di un posto dove morire. Urouge non lo ferma e prega mentre l’uomo si getta nel vuoto. Più in basso l’impatto scuote la base dell’alleanza, apre nel terreno una fossa a forma di uomo e affonda una nave di Kidd. Dalla fossa si alza Kaido, uno dei Quattro Imperatori, che si lamenta del mal di testa e grida a Do Flamingo di sbrigarsi: vuole cominciare una grande guerra.',
      en: 'Over a meal in their hideout, Kid, Killer, Apoo and Hawkins talk over the news of [[donquixote-doflamingo|Doflamingo]]’s fall. Kid reckons [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] must be after [[kaido|Kaido]], and Killer is glad: their own alliance is after [[shanks|Shanks]]. Meanwhile, on a sky island, Urouge is recovering from his wounds when a gigantic man arrives looking for a place to die. Urouge does not stop him, and prays as the man jumps. Far below, the impact shakes the alliance’s base, leaves a man-shaped hole in the ground and sinks one of Kid’s ships. Out of the hole climbs Kaido of the Four Emperors, complaining that his head hurts and shouting for Doflamingo to hurry: he wants to start a great war.',
    },
  },
}

/**
 * The dated stories for the characters Dressrosa introduces. Each entry is
 * filed at the first episode by whose end its full account is known.
 */
export const dressrosaChronicles = {
  'kaido': [
    {
      episode: 739,
      value: {
        title: {
          it: 'Uno che cade dal cielo',
          en: 'The man who falls out of the sky',
        },
        body: {
          it: 'Si getta da un’isola del cielo senza nave e senza altro scopo che vedere se la caduta lo ucciderà; [[urouge|Urouge]] lo guarda superare il bordo e si mette a pregare. Diecimila metri più in basso sfonda il covo della ciurma di [[eustass-kid|Kidd]] e rovescia una delle loro navi, poi esce dal cratere lamentandosi soltanto del mal di testa. Sconfitto sette volte, catturato diciotto, condannato a morte quaranta: ogni arma ha fallito. È Kaido, uno dei quattro Imperatori, e vuole che [[donquixote-doflamingo|Do Flamingo]] si sbrighi a procurargli una guerra.',
          en: 'He steps off a sky island with no ship and no plan but to find out whether the fall will kill him; [[urouge|Urouge]] watches him go over the edge and starts to pray. Ten thousand metres below he craters the hideout of [[eustass-kid|Kid]]’s crew and capsizes one of their ships, then climbs out complaining only that his head hurts. Beaten seven times, captured eighteen, sentenced to die forty: every weapon failed. He is Kaido, one of the four Emperors, and he wants [[donquixote-doflamingo|Doflamingo]] to hurry up and get him a war.',
        },
      },
    },
    {
      episode: 915,
      value: {
        title: {
          it: 'Il drago ubriaco su Kuri',
          en: 'The drunk dragon over Kuri',
        },
        body: {
          it: 'Beve fino alla rabbia e semina distruzione su Kuri in forma di drago blu; quando gli dicono che gli uomini che cerca sono al vecchio castello sulla collina, ci vola e lo smonta con un solo soffio. [[monkey-d-luffy|Rufy]] gli scarica addosso tutto quello che il suo Gear Third può dare, e lui quasi non se ne accorge. Torna in forma umana, troppo ubriaco per reggersi dritto, incassa un pugno del Gear Fourth che lo manda attraverso una fila di edifici e si rialza. Poi pianta i piedi e chiude con un colpo solo, e resta lì sopra il ragazzo a deridere la sua ambizione.',
          en: 'He drinks himself into a rage and rampages over Kuri as a blue dragon; told the men he is hunting are sheltering at the ruined castle on the hill, he flies there and takes it apart with one breath. [[monkey-d-luffy|Luffy]] hits him with everything his Gear Third has, and he barely notices. He drops back into human shape, too drunk to stand straight, takes a Gear Fourth punch through a row of buildings and gets up. Then he sets his feet and ends it with a single blow, and stands over the boy scoffing at his ambition.',
        },
      },
    },
    {
      episode: 955,
      value: {
        title: {
          it: 'Due Imperatori smettono di combattere',
          en: 'Two Emperors stop fighting',
        },
        body: {
          it: '[[charlotte-linlin|Big Mom]] arriva alla sua isola e lui le fa togliere le catene prima ancora che si dicano una parola. Lo scontro spacca il cielo, e uno dei suoi stessi ufficiali passa la notte a cercare una scusa per essere altrove. All’alba i due semplicemente smettono. Annuncia un’alleanza temporanea fra la sua ciurma e quella di lei, puntata a prendersi il mondo intero, e [[scratchmen-apoo|Apoo]] rientra lo stesso giorno portandosi dietro bestie che nessuno del posto ha mai visto.',
          en: '[[charlotte-linlin|Big Mom]] arrives at his island and he has her chains struck off before a word is said. The clash splits the sky, and one of his own officers spends the night hunting for an excuse to be anywhere else. By morning the two of them simply stop. He announces a temporary alliance between his crew and hers, aimed at taking the whole world, and [[scratchmen-apoo|Apoo]] comes home the same day with beasts nobody there has ever seen.',
        },
      },
    },
    {
      episode: 971,
      chapter: 970,
      value: {
        title: { it: 'In attesa a Udon', en: 'Waiting at Udon' },
        body: {
          it: '[[kozuki-oden|Oden]] e i suoi uomini marciano su Udon convinti di cogliere Kaido di sorpresa. Lui li aspetta già in forma di drago, insieme ai suoi pirati. Dice a Oden che le promesse che gli sono state fatte erano menzogne. I samurai attaccano comunque, anche se i pirati sono più numerosi.',
          en: '[[kozuki-oden|Oden]] and his retainers march on Udon expecting to take Kaido by surprise. Kaido is already waiting for them in dragon form with his men. He tells Oden that the promises made to him were lies. The samurai attack anyway, even though the pirates outnumber them.',
        },
      },
    },
    {
      episode: 995,
      value: {
        title: {
          it: 'Un paese nuovo, e la testa dello shogun',
          en: 'A new country, and the shogun’s head',
        },
        body: {
          it: 'Davanti a tutta la ciurma dice cosa vuole fare: prendere le armi ancestrali, spezzare il mondo in una guerra sola e mettere al lavoro per sé il paese che ha preso, capitale compresa. [[kurozumi-orochi|Orochi]] obietta che la capitale è l’orgoglio della sua famiglia. Lui sfodera la spada e gli stacca la testa, poi ordina ai servitori dello shogun morto di servirlo o morire, e quelli si inginocchiano. Poi conclude: lascerà cadere l’isola stessa sulla capitale e chiamerà quello che resta Nuova Onigashima, con [[yamato|Yamato]] messo lì come shogun, che Yamato lo voglia o no.',
          en: 'In front of his whole crew he lays out what he means to do: take the ancient weapons, break the world into one long war, and put the country he has taken to work for him, capital included. [[kurozumi-orochi|Orochi]] objects that the capital is his family’s pride. He draws his sword and takes his head, then tells the dead shogun’s retainers to serve him or die, and they kneel. Then he finishes: he will drop the island itself onto that capital and call what is left New Onigashima, with [[yamato|Yamato]] installed as its shogun, whether Yamato wants it or not.',
        },
      },
    },
    {
      episode: 1005,
      chapter: 993,
      value: {
        title: { it: 'Una lama di vento', en: 'A blade of wind' },
        body: {
          it: 'Kaido è a terra sul tetto di Onigashima e i samurai si precipitano a finirlo prima che si rialzi. Si rimette in piedi e ripensa a [[kozuki-oden|Oden]], poi scaglia lame di vento contro i samurai. Una di quelle lame colpisce [[kiku|Kiku]] e le trancia un braccio.',
          en: 'Kaido is down on the roof of Onigashima, and the samurai rush in to finish him before he can rise. He gets back up and thinks of [[kozuki-oden|Oden]], then counters with blades of wind. One of the blades strikes [[kiku|Kiku]] and severs her arm.',
        },
      },
    },
    {
      episode: 1017,
      value: {
        title: { it: 'Cinque sul tetto', en: 'Five on the roof' },
        body: {
          it: 'Cinque della Peggiore Generazione salgono sul tetto della cupola e gli si piantano davanti, a lui e a [[charlotte-linlin|Big Mom]]: [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]], [[trafalgar-law|Law]], [[eustass-kid|Kidd]] e [[killer|Killer]]. Uno di loro lo ha già fatto sanguinare, cosa che quasi nessun vivente è riuscito a fare, e lui fa cenno all’alleata di restare indietro perché vuole misurarli di persona. Gli arrivano addosso insieme, con tutto quello che hanno, e lui incassa e resta in piedi; poi risponde in forma di drago con lame di vento, e dice che l’isola avrà un padrone solo.',
          en: 'Five of the Worst Generation climb to the roof of the dome and plant themselves in front of him and [[charlotte-linlin|Big Mom]]: [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]], [[trafalgar-law|Law]], [[eustass-kid|Kid]] and [[killer|Killer]]. One of them has already made him bleed, which almost nobody alive has managed, and he waves his ally back because he wants to measure them himself. They come at him together with everything they have, and he takes all of it and stays standing; then he answers in dragon form with blades of wind, and says the island will have one master.',
        },
      },
    },
    {
      episode: 1077,
      value: {
        title: { it: 'Sotto l’isola', en: 'Below the island' },
        body: {
          it: 'L’ultimo pugno gli spezza un corno e lo spinge giù attraverso la roccia, e lui cade privo di sensi nel buio, tornando in forma umana lungo la discesa. Finisce nella camera di magma che si era già presa [[charlotte-linlin|Big Mom]], e l’urto accende un vulcano dove prima stava l’isola, riempiendo il cielo di cenere. Nessuno lo rivede. Sopra di lui [[momonosuke|Momonosuke]] regge l’isola sulle proprie nuvole e la posa accanto alla capitale invece che sopra, e quello che restava della ciurma smette di combattere.',
          en: 'The last punch breaks off a horn and drives him down through the rock, and he falls unconscious into the dark, changing back to human shape on the way. He lands in the magma chamber that had already swallowed [[charlotte-linlin|Big Mom]], and the impact sets off a volcano where the island used to sit, filling the sky with ash. Nobody sees him again. Above him [[momonosuke|Momonosuke]] holds the island up on clouds of his own and sets it down beside the capital instead of on it, and what was left of his crew stops fighting.',
        },
      },
    },
  ],
  'mocha': [
    {
      episode: 591,
      value: {
        title: { it: 'Guarirò?', en: 'Will I get better?' },
        body: {
          it: 'Fra i bambini portati via dal laboratorio, Mocia è una di quelli diventati grandi come giganti, anche se sull’isola era arrivata piccola come tutti. Chiede a [[nami|Nami]] se guarirà e se potrà rivedere la mamma e il papà, e Nami le promette di riportarla a casa a qualunque costo. Poco dopo i bambini più grandi cominciano a crollare uno dopo l’altro, e chiedono la caramella che ricevono ogni giorno dopo la visita. [[tony-tony-chopper|Chopper]] trova una droga nel loro corpo: non erano malati, li tenevano lì così.',
          en: 'Among the children taken out of the laboratory, Mocha is one of those grown to a giant’s size, though she came to the island as small as the rest. She asks [[nami|Nami]] whether she will get better and see her mother and father again, and Nami promises to take her home whatever it costs. Soon afterwards the biggest children start collapsing one after another, asking for the candy they are given every day after their check-up. [[tony-tony-chopper|Chopper]] finds a drug in their bodies: they were never ill, only kept.',
        },
      },
    },
    {
      episode: 614,
      value: {
        title: {
          it: 'Tutte le caramelle in un boccone',
          en: 'All the candy at once',
        },
        body: {
          it: '[[tony-tony-chopper|Chopper]] le ha detto la verità: le caramelle di [[caesar-clown|Caesar]] sono veleno, i bambini sono le sue cavie, e nessuno di loro diventerà grande se non scappa adesso. Lei promette di custodire la scorta perché gli altri non la mangino. Quando i bambini la mettono alle strette urlando per averla, se la ingoia tutta perché nessuno possa averne, e sputa sangue. [[sanji|Sanji]] e i marine arrivano a sedare gli altri, e mentre la portano in un ambulatorio Chopper le promette che diventerà grande.',
          en: '[[tony-tony-chopper|Chopper]] has told her the truth: [[caesar-clown|Caesar]]’s candy is poison, the children are his test subjects, and none of them will grow up unless they escape now. She promises to guard the batch so the others cannot eat it. When the children corner her screaming for it, she swallows the whole lot so that none of them can have it, and coughs up blood. [[sanji|Sanji]] and the Marines arrive to sedate the rest, and as she is carried to an examination room Chopper promises her that she will grow up.',
        },
      },
    },
    {
      episode: 622,
      chapter: 696,
      value: {
        title: { it: 'L’ultima a svegliarsi', en: 'The last to wake' },
        body: {
          it: '[[trafalgar-law|Law]] taglia via la droga dal corpo di ogni bambino, e gli altri si svegliano affamati, ridendo di essere stati fatti a pezzi; Mocia è l’unica che dorme ancora. Si ricordano che ha combattuto per loro e che ha sputato sangue prima di svenire, e chiedono a [[tony-tony-chopper|Chopper]] se potrà tornare a casa con loro: certo, risponde lui. I marine annunciano che d’ora in poi dei bambini si occuperanno loro. Alla festa che segue, fra i pirati e i marine, Mocia finalmente si sveglia.',
          en: '[[trafalgar-law|Law]] cuts the drug out of every child’s body, and the others wake up hungry, laughing about being chopped to pieces; Mocha is the only one still asleep. They remember that she fought for them and coughed up blood before she passed out, and ask [[tony-tony-chopper|Chopper]] whether she can go home with them: of course, he says. The Marines announce that they will look after the children from now on. At the banquet that follows, pirates and Marines together, Mocha wakes at last.',
        },
      },
    },
  ],
  'rock-and-scotch': [
    {
      episode: 592,
      value: {
        title: {
          it: 'Nessuno li ha mai visti in faccia',
          en: 'Nobody has seen their faces',
        },
        body: {
          it: 'Riferiscono via radio che tre pirati giacciono morti in fondo a un dirupo, poi si presentano al laboratorio in rovina dove si riparano gli altri. Lì, incatenato, [[brownbeard|Barbabruna]] è sicuro che siano venuti a liberarlo e racconta il poco che si sa di loro: giganti pelosi, voci profonde, un prezzo per qualunque omicidio, i nomi Rock e Scotch. Scotch gli fa ascoltare l’ordine di [[caesar-clown|Caesar]] di ucciderlo, e spara. Quando [[monkey-d-luffy|Rufy]] li carica i fratelli spariscono, portandosi via il corpo di [[franky|Franky]] con dentro [[nami|Nami]], l’unico che dovevano riportare vivo.',
          en: 'They radio in that three of the pirates lie dead at the foot of a cliff, then turn up at the ruined laboratory where the rest are sheltering. Chained there, [[brownbeard|Brownbeard]] is sure they have come to free him and tells what little anyone knows: furry giants, low voices, a price for any killing, the names Rock and Scotch. Scotch plays him [[caesar-clown|Caesar]]’s order to kill him, and shoots. When [[monkey-d-luffy|Luffy]] charges, the brothers vanish, carrying off [[franky|Franky]]’s body with [[nami|Nami]] inside it, the only one they were told to bring back alive.',
        },
      },
    },
    {
      episode: 593,
      value: {
        title: {
          it: 'Punte di ghiaccio e una vetta che crolla',
          en: 'Ice spikes and a falling peak',
        },
        body: {
          it: 'Sulla montagna si lamentano del freddo con l’ostaggio, che gli dice di mettersi dei vestiti, e aspettano che i pirati seguano le loro tracce. [[monkey-d-luffy|Rufy]] corre giù dal dirupo sul loro letto di spuntoni di ghiaccio e lo frantuma con un pugno annerito, poi prende al volo i proiettili di Rock e glieli rispedisce con il doppio della forza. Scotch fa crollare la punta della vetta, ma [[franky|Franky]], infuriato nel corpo di [[tony-tony-chopper|Chopper]], la scaglia contro di loro. Scotch fugge con [[nami|Nami]] e sull’altopiano trova [[trafalgar-law|Law]], che lo taglia in due e lo stende con una scarica elettrica.',
          en: 'On the mountain they complain about the cold to their hostage, who tells them to put some clothes on, and wait for the pirates to follow their tracks. [[monkey-d-luffy|Luffy]] runs off the cliff onto their bed of ice spikes and smashes it with a blackened fist, then catches Rock’s bullets and sends them back twice as hard. Scotch shoots down the tip of the peak, but [[franky|Franky]], raging in [[tony-tony-chopper|Chopper]]’s body, hurls it back at them. Scotch runs with [[nami|Nami]] and meets [[trafalgar-law|Law]] on the plateau, who cuts him in half and knocks him out with an electric shock.',
        },
      },
    },
  ],
  'smiley': [
    {
      episode: 594,
      value: {
        title: {
          it: 'Fuori dalle terre in fiamme',
          en: 'Out of the Burning Lands',
        },
        body: {
          it: 'Per ordine di [[caesar-clown|Caesar]] i centauri aprono una porta sul lato in fiamme dell’isola, e dall’edificio esce qualcosa. Uccide quasi tutti, e i due che scappano si ritrovano alle spalle una cosa più grande di una montagna, poi soffocano nel suo gas. Chiamano il loro padrone perché li aiuti, ma lui non risponde. Nel laboratorio Caesar presenta il suo animale, una creatura rarissima fatta di melma, e annuncia che ormai nessuno potrà lasciare l’isola. Poi la saluta per nome, come chi rivede qualcuno liberato dopo tanto tempo: Smiley.',
          en: 'On [[caesar-clown|Caesar]]’s orders his centaurs open a door on the burning half of the island, and something comes out of the building. It kills almost all of them, and the two who run find the thing behind them bigger than a mountain, then choke on its gas. They call their master for help; he does not answer. In his laboratory Caesar introduces his pet, a very rare slime-type creature, and says that nobody can leave the island now. Then he greets it by name, like someone let out after a long time: Smiley.',
        },
      },
    },
    {
      episode: 596,
      value: {
        title: { it: 'Odia l’acqua', en: 'It hates water' },
        body: {
          it: 'Pezzi di qualcosa cadono dal cielo vicino alla nave che i marine della G-5 hanno appena rubato, si fondono l’uno con l’altro e crescono. Chi lo tocca si ustiona, chi lo taglia respira veleno, e quando un marine gli dà fuoco esplode, portandosi via la nave e gli uomini a bordo. [[caesar-clown|Caesar]] si fa avanti a spiegare: il suo animale teme l’acqua, così attraversa il lago lanciando sé stesso a pezzi, dalle terre in fiamme a quelle ghiacciate, e quando sarà arrivato tutto l’isola rivivrà quello che le è successo quattro anni fa.',
          en: 'Lumps of something fall out of the sky by the ship the G-5 Marines have just stolen, merge into one another and grow. Whoever touches it is burned, whoever cuts it breathes poison, and when a Marine sets it alight it explodes, taking the ship and the men aboard with it. [[caesar-clown|Caesar]] steps out to explain: his pet is weak to water, so it is flinging itself across the lake piece by piece, from the Burning Lands to the Ice Lands, and once all of it is over, the island will live again what happened to it four years ago.',
        },
      },
    },
    {
      episode: 602,
      chapter: 676,
      value: {
        title: { it: 'L’ultima caramella', en: 'The last candy' },
        body: {
          it: 'Una caramella enorme arriva sulla neve su una slitta, e Smiley la inghiotte in un boccone. [[caesar-clown|Caesar]] ne è felice: la caramella era la spinta che avrebbe trasformato l’arma di quattro anni prima in qualcosa di nuovo. Smiley si gonfia e ribolle mentre insegue [[roronoa-zoro|Zoro]], [[sanji|Sanji]], [[brook|Brook]] e [[kinemon|Kin’emon]]; Caesar lo ringrazia, lo saluta e chiama per nome lo Shinokuni. La melma si dissolve in un gas viola che trasforma in pietra chiunque raggiunga.',
          en: 'A huge candy comes across the snow on a sled, and Smiley swallows it in one gulp. [[caesar-clown|Caesar]] is delighted: the candy was the boost that would turn the weapon of four years ago into something new. Smiley swells and bubbles as it chases [[roronoa-zoro|Zoro]], [[sanji|Sanji]], [[brook|Brook]] and [[kinemon|Kin’emon]]; Caesar thanks it, says goodbye, and calls out the name Shinokuni. The slime comes apart into a purple gas that turns everyone it catches to stone.',
        },
      },
    },
  ],
  'spartan': [
    {
      episode: 633,
      value: {
        title: {
          it: 'Cinquantuno vittorie e una proiezione',
          en: 'Fifty-one wins and one throw',
        },
        body: {
          it: 'Nella sala d’attesa dei gladiatori Spartan, una delle stelle del colosseo, che ha vinto il torneo mensile cinquantuno volte, decide che il nuovo arrivato piccolo e barbuto è uno scherzo. L’arena, dice, è per i forti, e il pubblico si scalda solo quando si scontrano loro. Lo attacca a pugni. Il nuovo arrivato, [[monkey-d-luffy|Rufy]] sotto il nome di Lucy, lo schiva, lo fa girare in aria e lo pianta nel pavimento. Un addetto vuole squalificare l’ometto, finché [[sai|Sai]] non dice che è stato il grosso a cominciare: il cacciato è Spartan.',
          en: 'In the gladiators’ waiting room Spartan, one of the colosseum’s stars and winner of its monthly tournament fifty-one times, decides the small bearded newcomer is a joke. The arena, he says, is for the strong; the crowd only gets excited when they clash. He goes at him with his fists. The newcomer, [[monkey-d-luffy|Luffy]] under the name Lucy, dodges, spins him through the air and plants him in the floor. A referee wants the little man disqualified, until [[sai|Sai]] says the big one started it: Spartan is the one thrown out.',
        },
      },
    },
    {
      episode: 634,
      value: {
        title: { it: 'La ragazza che tormentava', en: 'The girl he bullied' },
        body: {
          it: '[[rebecca|Rebecca]] trova il piccolo gladiatore che ha steso Spartan e lo ringrazia: Spartan non le è mai piaciuto. Alcuni tifosi di passaggio le spiegano perché, secondo loro, se la sarà goduta. La acclamano come la ragazza imbattuta, poi la deridono: sarà stata contenta di vedere prendere una lezione l’uomo che la tormentava da tanto tempo, e tutto il pubblico non vede l’ora di vederla perdere. Lei dice a [[monkey-d-luffy|Rufy]] di non farci caso, e gli racconta per chi combatterà oggi.',
          en: '[[rebecca|Rebecca]] finds the small gladiator who knocked Spartan out and thanks him for it: she never liked Spartan. Some passing fans explain why they think she enjoyed it. They cheer her as the undefeated girl, then jeer that she must have been glad to see the man who bullied her for so long get beaten, and that the whole crowd is looking forward to watching her lose. She tells [[monkey-d-luffy|Luffy]] to pay them no attention, and tells him what she is fighting for today.',
        },
      },
    },
  ],
  'gatz': [
    {
      episode: 638,
      value: {
        title: { it: 'Devi essere imparziale', en: 'You have to be fair' },
        body: {
          it: 'Dalla postazione dell’annunciatore Gats racconta il blocco B colpo per colpo. Quando [[bartolomeo|Bartolomeo]] mette fuori combattimento [[hack|Hack]], che non è mai riuscito a raggiungerlo, si dimentica del suo ruolo e si lamenta che tifava per Hack, e un collega gli ricorda che deve essere imparziale. Poi [[elizabello-ii|Elizabello II]] sferra il suo pugno e ripulisce il ring, [[bellamy|Bellamy]] e [[blue-gilly|Blue Gilly]] compresi, e Gats ha già cominciato ad annunciare il vincitore di Prodence quando dagli spalti qualcuno indica: Bartolomeo è ancora in piedi. Un colpo dopo, Gats lo proclama vincitore fra i fischi.',
          en: 'From the announcer’s booth Gatz calls Block B blow by blow. When [[bartolomeo|Bartolomeo]] floors [[hack|Hack]], who never even reached him, he forgets himself and groans that he was rooting for Hack, and a colleague reminds him he has to be fair. Then [[elizabello-ii|Elizabello II]] throws his punch and clears the ring, [[bellamy|Bellamy]] and [[blue-gilly|Blue Gilly]] included, and Gatz has already begun to name the winner from Prodence when someone in the stands points: Bartolomeo is still standing. One blow later, Gatz announces him as the winner, to boos.',
        },
      },
    },
    {
      episode: 644,
      value: {
        title: { it: 'La stella e il toro', en: 'The star and the bull' },
        body: {
          it: 'Nel blocco C Gats presenta [[hajrudin|Hajrudin]], un gigante che sovrasta tutti, poi il tristo mietitore del colosseo, un toro da combattimento che in quel ring ha ucciso dei condannati a morte, e infine il gladiatore che lo cavalca: Lucy, lo sconosciuto diventato il beniamino del pubblico, cioè [[monkey-d-luffy|Rufy]] con la barba finta. Ammette che piace anche a lui, e di nuovo gli ricordano di essere imparziale. Quando il gigante schiaccia a terra Lucy e [[ucy|Ucy]] parla di una delusione, di uno scontro impari; un attimo dopo grida che il gigante è a terra.',
          en: 'In Block C Gatz presents [[hajrudin|Hajrudin]], a giant who towers over everyone, then the colosseum’s Grim Reaper, a fighting bull that has killed condemned prisoners in this very ring, and last the gladiator riding it: Lucy, the unknown who has become the crowd’s favourite, who is [[monkey-d-luffy|Luffy]] in a false beard. He admits he likes him too, and is told again to stay impartial. When the giant smashes Lucy and [[ucy|Ucy]] into the ground he calls it a disappointment, an obvious mismatch; a moment later he is shouting that the giant is down.',
        },
      },
    },
    {
      episode: 729,
      value: {
        title: { it: 'Dieci minuti per Lucy', en: 'Ten minutes for Lucy' },
        body: {
          it: 'Nelle strade sotto la gabbia trova sfinito il gladiatore per cui aveva tifato, e lo riconosce: lo sconosciuto Lucy era [[monkey-d-luffy|Rufy]]. A Rufy servono dieci minuti prima che il suo Haki torni, e promette che allora abbatterà [[donquixote-doflamingo|Do Flamingo]] con un colpo solo. Gats raduna i combattenti del torneo perché gli guadagnino quel tempo, e se lo porta via. Quando [[jesus-burgess|Burgess]] li attacca, [[sabo|Sabo]] lo allontana con un calcio, e durante la fuga Gats scopre che a vincere la finale al posto di Lucy era stato Sabo: contro il regolamento, dice, ma è contento che il frutto sia andato ai due fratelli.',
          en: 'In the streets under the Birdcage he finds the gladiator he cheered for lying spent, and recognises him: the unknown Lucy was [[monkey-d-luffy|Luffy]] all along. Luffy needs ten minutes before his Haki comes back, and promises that then he will finish [[donquixote-doflamingo|Doflamingo]] with one blow. Gatz calls the tournament’s fighters together to buy that time, and carries him off. When [[jesus-burgess|Burgess]] attacks them, [[sabo|Sabo]] kicks him away, and on the run Gatz learns that it was Sabo who won the final in Lucy’s place: against the rules, he says, but he is glad the fruit went to the two brothers.',
        },
      },
    },
    {
      episode: 732,
      value: {
        title: {
          it: 'Il conto alla rovescia dal palazzo',
          en: 'The countdown from the palace',
        },
        body: {
          it: 'Si arrampica sull’altopiano del palazzo e parla a tutta l’isola: ricordatevi della stella nata oggi nel colosseo, dice, perché quella stella era [[monkey-d-luffy|Monkey D. Rufy]], e ha promesso di abbattere [[donquixote-doflamingo|Do Flamingo]] con un colpo solo. Poi si rivolge a Do Flamingo in persona, lo chiama falso re, uno che ha manovrato il loro sovrano come un burattino, e lo sfida a prendersela con lui invece che con [[viola|Viola]] e [[rebecca|Rebecca]]. Guida la folla che scandisce il nome di Lucy e conta gli ultimi secondi. Al due, i fili di Do Flamingo lo trafiggono, e lui crolla.',
          en: 'He climbs the palace plateau and speaks to the whole island: remember the star born in the colosseum today, he says, because that star was [[monkey-d-luffy|Monkey D. Luffy]], and he has promised to bring [[donquixote-doflamingo|Doflamingo]] down with one blow. Then he turns on Doflamingo himself, calls him a false king who worked their own king like a puppet, and dares him to come for him instead of [[viola|Viola]] and [[rebecca|Rebecca]]. He leads the crowd in chanting Lucy’s name and counts down the last seconds. At two, Doflamingo’s strings run him through, and he falls.',
        },
      },
    },
  ],
  'ucy': [
    {
      episode: 644,
      value: {
        title: { it: 'Lucy e Ucy', en: 'Lucy and Ucy' },
        body: {
          it: 'Il toro da combattimento che l’annunciatore chiama il tristo mietitore del colosseo ha ucciso dei condannati a morte in quel ring, e nel blocco C travolge un gladiatore dopo l’altro. Poi un piccolo combattente con la barba lo doma e gli salta in groppa: è [[monkey-d-luffy|Rufy]], iscritto come Lucy. Chiama il toro Ucy e lo lancia contro il resto del blocco, e il pubblico si innamora di tutti e due. Finiscono dritti contro la gamba di [[hajrudin|Hajrudin]], che li schiaccia tutti e due a terra. Ucy non si rialza. Rufy sì, vede cosa ha fatto il gigante al suo nuovo amico e lo stende con un pugno solo.',
          en: 'The fighting bull the announcer calls the colosseum’s Grim Reaper has killed condemned prisoners in this ring, and in Block C it tramples gladiator after gladiator. Then a small bearded fighter tames it and climbs on its back: [[monkey-d-luffy|Luffy]], entered as Lucy. He names the bull Ucy and sends it at the rest of the block, and the crowd falls for both of them. They run straight into the leg of [[hajrudin|Hajrudin]], who smashes them both into the ground. Ucy stays down. Luffy gets up, sees what the giant has done to his new friend, and knocks him out with one punch.',
        },
      },
    },
    {
      episode: 685,
      chapter: 749,
      value: {
        title: { it: 'Su per il gigante di pietra', en: 'Up the stone giant' },
        body: {
          it: 'Ucy ricompare nelle strade accanto a [[monkey-d-luffy|Rufy]], che ha un’idea, e corre verso il palazzo con lui, [[roronoa-zoro|Zoro]], [[trafalgar-law|Law]] e due gladiatori in groppa. Quando il gigante di pietra di [[pica|Pica]] abbatte un braccio sui combattenti che marciano dietro di loro, il toro ci corre sopra. Rufy frantuma la testa del gigante, ma scopre che era soltanto un guscio; Pica esce dalla pietra con una spada enorme, e Rufy solleva il toro intero lontano dalla lama. Zoro resta indietro a trattenere Pica, e Ucy riparte lungo la schiena del gigante verso il palazzo.',
          en: 'Ucy turns up in the streets beside [[monkey-d-luffy|Luffy]], who has an idea, and runs for the palace with him, [[roronoa-zoro|Zoro]], [[trafalgar-law|Law]] and two gladiators on his back. When [[pica|Pica]]’s stone giant brings an arm down on the fighters marching behind them, the bull runs up it. Luffy shatters the giant’s head, only to learn it was a shell; Pica steps out of the stone with a massive sword, and Luffy lifts the whole bull clear of the blade. Zoro stays behind to hold Pica, and Ucy runs on down the giant’s back toward the palace.',
        },
      },
    },
    {
      episode: 689,
      chapter: 752,
      value: {
        title: { it: 'Un vicolo cieco', en: 'A dead end' },
        body: {
          it: 'Sull’altopiano un combattente che dice di stare dalla loro parte indica una scorciatoia per il livello superiore, e Ucy porta [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] dentro il tunnel. Finisce sopra un pozzo pieno d’acqua: è una trappola. Lì li aspetta [[donquixote-doflamingo|Do Flamingo]], e il suo primo proiettile di filo abbatte il toro. Il Do Flamingo che hanno davanti si rivela un pupazzo di fili: i due gladiatori caduti lungo la strada arrivano a colpirlo alle spalle, e Rufy apre a pugni un buco verso il livello successivo, lasciando Ucy alle loro cure.',
          en: 'On the plateau a fighter who says he is on their side points out a shortcut to the upper level, and Ucy carries [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] into the tunnel. It ends above a well of water: a trap. [[donquixote-doflamingo|Doflamingo]] is waiting there, and his first shot of string brings the bull down. The Doflamingo in front of them turns out to be a puppet of string; the two gladiators who fell off on the way arrive and strike it from behind, and Luffy punches a hole through to the next level, leaving Ucy in their care.',
        },
      },
    },
  ],
  'kelly-funk': [
    {
      episode: 633,
      value: {
        title: { it: 'Una lite sulle mazzette', en: 'A quarrel over bribes' },
        body: {
          it: 'Nella sala d’attesa del colosseo Kelly Funk se la prende con [[dagama|Dagama]], lo stratega del Regno di Prodence: la smetta di allearsi con i più forti del suo blocco, gli intima, e di comprarsi la gente, perché gli fa schifo. Il fratello minore [[bobby-funk|Bobby]] aggiunge che un combattimento è una faccenda personale. Dagama non si scompone. Anche loro due sono lì per ordine del proprio paese, ribatte, perché chi possiede il Frutto Foco Foco avrà il coltello dalla parte del manico nella diplomazia, e ogni faccia famigerata nella stanza sta tramando qualcosa. Poi chiede se i due fratelli abbiano pagato qualcuno per finire nello stesso blocco. È solo una coincidenza, rispondono entrambi.',
          en: 'In the colosseum’s waiting room Kelly Funk rounds on [[dagama|Dagama]], the tactician of the Prodence Kingdom: stop ganging up with the powerhouses of your block, he snaps, and stop paying people off, because it makes him sick. His younger brother [[bobby-funk|Bobby]] adds that a fight is a personal matter. Dagama is not impressed. The two of them are here on their own country’s orders too, he says, because whoever holds the Flame-Flame Fruit will have the upper hand in diplomacy, and every notorious face in the room is plotting something. Then he asks whether the brothers paid somebody off to land in the same block. It is just a coincidence, they both answer.',
        },
      },
    },
    {
      episode: 645,
      chapter: 715,
      value: {
        title: {
          it: 'Nessuno gli dia del basso',
          en: 'Nobody calls him short',
        },
        body: {
          it: 'Nella battaglia reale del blocco C Kelly continua a picchiare un avversario che ha perso i sensi da un pezzo, e il pubblico gli urla di smettere. [[bobby-funk|Bobby]] prova a trattenere il fratello e per due volte afferra la vittima al posto suo. Quello gli ha dato del tappo, spiega Kelly: è forse un tappo? No, lo rassicura Bobby, è un uomo grande. Il cronista li presenta come i fratelli Funk, assassini del Regno di Mogaro, famosi per aver tolto di mezzo pirati con taglie oltre i cento milioni. Poi [[boo|Boo]] della Flotta Happo lo stende con un solo diretto, chiamandolo gamberetto. Kelly dice a Bobby di indossarlo, e poco dopo un Kelly molto più grosso, o così sembra al cronista, sta massacrando Boo e minaccia di aprirgli la gola a morsi.',
          en: 'In the block C battle royale Kelly goes on pounding a fighter long after the man has passed out, and the crowd shouts at him to stop. [[bobby-funk|Bobby]] tries to hold his brother back and grabs the victim instead, twice. The man called him a shorty, Kelly explains; is he a shorty? No, Bobby assures him, he is a big man. The announcer names them the Funk Brothers, assassins from the Mogaro Kingdom, said to have taken down pirates worth over a hundred million. Then [[boo|Boo]] of the Happo Navy drops Kelly with a single jab, calling him a shrimp. Kelly tells Bobby to put it on, and moments later a much bigger Kelly, or so the announcer guesses, is beating Boo senseless and threatening to chew a hole in his throat.',
        },
      },
    },
    {
      episode: 646,
      chapter: 716,
      value: {
        title: { it: 'Una giacca che combatte', en: 'A jacket that fights' },
        body: {
          it: 'I combattenti volano fuori dal ring sotto una raffica di pugni, e il cronista non sa più se il gigante che li tira sia Kelly o [[bobby-funk|Bobby]]. Uno degli sconfitti ha visto tutto: Kelly è diventato una giacca e il fratello se l’è messa addosso. Kelly lo spiega di persona. Ha mangiato il Frutto Giacca Giacca: chi lo indossa, uomo o bestia che sia, passa sotto il suo controllo, e il corpo robusto di Bobby, sprecato per un fifone, diventa suo per combattere. Allora [[sai|Sai]] si fa avanti per vendicare [[boo|Boo]], il suo sottoposto. Kelly lo deride e scatena un altro Rah-Rah-Rah Rampage; Sai para ogni pugno e lo mette fuori combattimento con un solo calcio del Pugno degli Otto Impatti.',
          en: 'Fighters are blown out of the ring by a barrage of punches, and the announcer can no longer tell whether the giant throwing them is Kelly or [[bobby-funk|Bobby]]. One of the fallen saw it happen: Kelly turned into a jacket, and his brother put him on. Kelly explains it himself. He ate the Jacket-Jacket Fruit: whoever wears him, man or beast, comes under his control, and Bobby’s strong body, wasted on a wimp, becomes his to fight with. Then [[sai|Sai]] steps up to avenge [[boo|Boo]], his subordinate. Kelly mocks him and fires another Rah-Rah-Rah Rampage; Sai blocks every punch and takes him down with a single kick of the Eight-Impact Fist.',
        },
      },
    },
    {
      episode: 689,
      value: {
        title: {
          it: 'La scorciatoia che non c’era',
          en: 'The shortcut that was not',
        },
        body: {
          it: 'Sull’altopiano Kelly, sempre indossato da [[bobby-funk|Bobby]], respinge i soldati che sparano a [[monkey-d-luffy|Rufy]], racconta che [[usopp|Usop]] ha salvato anche lui come tutti gli altri e gli indica una scorciatoia fino al Campo di girasoli davanti al palazzo. Rufy lo ringrazia di cuore e si infila nel tunnel in groppa a [[ucy|Ucy]] insieme a [[trafalgar-law|Law]], mentre i fratelli restano a guardia dell’ingresso, soddisfatti che ci sia cascato. Il tunnel è un pozzo inclinato pieno d’acqua, e non porta da nessuna parte. [[abdullah|Abdullah]] e [[jeet|Jeet]], che hanno sentito i fratelli vantarsene, tirano fuori dall’acqua Rufy e Law e raccontano il resto: quando hanno provato a fermare Kelly, una marionetta di fili di [[donquixote-doflamingo|Do Flamingo]] ha tolto di mezzo il famigerato assassino in un attimo.',
          en: 'On the plateau Kelly, still worn by [[bobby-funk|Bobby]], fights off the soldiers shooting at [[monkey-d-luffy|Luffy]], says [[usopp|Usopp]] saved him like all the others, and offers a shortcut to the Sunflower Field in front of the palace. Luffy thanks him warmly and rides [[ucy|Ucy]] into the tunnel with [[trafalgar-law|Law]], while the brothers stay to guard the entrance, pleased that he fell for it. The tunnel is a slanted well full of water, and it leads nowhere. [[abdullah|Abdullah]] and [[jeet|Jeet]], who heard the brothers gloating, pull Luffy and Law out of the water and tell them the rest: when they tried to stop Kelly, a string puppet of [[donquixote-doflamingo|Doflamingo]] took the infamous assassin out in a split second.',
        },
      },
    },
  ],
  'bobby-funk': [
    {
      episode: 633,
      value: {
        title: { it: 'È una coincidenza', en: 'It’s a coincidence' },
        body: {
          it: 'Bobby Funk e il fratello maggiore [[kelly-funk|Kelly]], assassini venuti da un paese vicino, aspettano nella sala d’attesa del colosseo di battersi per il Frutto Foco Foco. Quando Kelly accusa [[dagama|Dagama]] di stringere alleanze e di corrompere i combattenti, Bobby ci mette del suo: un combattimento è una faccenda personale. Dagama risponde che i fratelli sono lì per ordine del proprio paese come tutti gli altri, e che anche i nomi famigerati intorno a loro stanno tramando qualcosa. Poi chiede se abbiano pagato qualcuno per finire nello stesso blocco. È solo una coincidenza, dice Bobby, e il fratello ripete lo stesso.',
          en: 'Bobby Funk and his older brother [[kelly-funk|Kelly]], assassins from a neighbouring country, are waiting in the colosseum’s waiting room to fight for the Flame-Flame Fruit. When Kelly accuses [[dagama|Dagama]] of forming alliances and bribing fighters, Bobby puts in his own piece: a fight is a personal matter. Dagama answers that the brothers are here on their country’s orders like everyone else, and that the notorious names all around them are scheming too. Then he asks whether they paid somebody off to land in the same block. It is just a coincidence, Bobby says, and his brother says the same.',
        },
      },
    },
    {
      episode: 645,
      value: {
        title: {
          it: 'La schiena che spezza un’ascia',
          en: 'The back that breaks an axe',
        },
        body: {
          it: 'Mentre [[kelly-funk|Kelly]] continua a picchiare un avversario svenuto, Bobby lo prega di smettere, per due volte afferra l’uomo sbagliato e gli ricorda con un filo di voce che quella è una gara. Poi [[boo|Boo]] della Flotta Happo stende Kelly e si volta verso di lui. Bobby dice di non aver mai fatto a botte in vita sua e gli volta le spalle, e l’ascia che gli cala sulla schiena va in pezzi, anche se era rinforzata con l’Haki dell’Armatura. Il fratello, quasi senza sensi, gli dice di indossarlo. Bobby risponde di sì, e poco dopo un combattente molto più grosso, che il cronista prende per Kelly, sta massacrando il loro aggressore.',
          en: 'While [[kelly-funk|Kelly]] goes on pounding an unconscious fighter, Bobby begs him to stop, grabs the wrong man twice, and meekly reminds him that this is a competition. Then [[boo|Boo]] of the Happo Navy knocks Kelly flat and turns on Bobby. Bobby says he has never been in a fight in his life and turns his back, and the axe that comes down on it shatters, though it was infused with Armament Haki. His brother, barely conscious, tells him to put it on. Bobby says okay, and moments later a much bigger fighter, whom the announcer takes for Kelly, is beating their attacker senseless.',
        },
      },
    },
    {
      episode: 646,
      value: {
        title: { it: 'Indossare il fratello', en: 'Wearing his brother' },
        body: {
          it: 'Il cronista si chiede dove sia finito Bobby, visto che sul ring resta solo un [[kelly-funk|Kelly]] più grosso e più forte che scaraventa i combattenti fuori. Uno degli sconfitti ha visto com’è andata. Bobby ha detto al fratello, come sempre, che non voleva combattere; Kelly gli ha detto di smettere di pensare e di indossarlo, e Bobby lo ha fatto, portandolo addosso come una giacca. Kelly spiega di aver mangiato il Frutto Giacca Giacca: Bobby è nato con un corpo robusto e il cuore di un fifone, e quando lo indossa è Kelly a prendere il comando e a combattere con quel corpo. Insieme sono i fratelli Funk, finché [[sai|Sai]] non li abbatte con un solo calcio.',
          en: 'The announcer wonders where Bobby has gone, since only a bigger, stronger [[kelly-funk|Kelly]] is left punching fighters out of the ring. A fallen fighter saw what happened. Bobby told his brother, as he always does, that he did not want to fight; Kelly told him to stop thinking and put him on, and Bobby did, wearing him like a coat. Kelly explains that he ate the Jacket-Jacket Fruit: Bobby was born with a strong body and the heart of a wimp, and once he wears Kelly, Kelly takes over and fights with it. Together they are the Funk Brothers, until [[sai|Sai]] takes them down with a single kick.',
        },
      },
    },
  ],
  'dagama': [
    {
      episode: 633,
      chapter: 708,
      value: {
        title: {
          it: 'Trame nella sala d’attesa',
          en: 'Plots in the waiting room',
        },
        body: {
          it: '[[kelly-funk|Kelly Funk]] accusa Dagama, lo stratega del Regno di Prodence, di allearsi con i più forti del suo blocco e di comprarsi la gente, e il fratello [[bobby-funk|Bobby]] aggiunge che un combattimento è una faccenda personale. Dagama taglia corto: anche loro sono lì per ordine del proprio paese, perché il Frutto Foco Foco darebbe a qualunque nazione il coltello dalla parte del manico nella diplomazia. Indica i volti famigerati intorno a loro, [[suleiman|Suleiman]] il tagliatore di teste, gli ex cacciatori di taglie [[abdullah|Abdullah]] e [[jeet|Jeet]], [[bellamy|Bellamy]], [[cavendish|Cavendish]] e Bartolomeo, e chiede se qualcuno creda davvero che non stiano tramando niente. Poi domanda ai fratelli se si siano comprati il posto nello stesso blocco.',
          en: '[[kelly-funk|Kelly Funk]] accuses Dagama, the tactician of the Prodence Kingdom, of ganging up with the strongest fighters in his block and paying people off, and his brother [[bobby-funk|Bobby]] adds that a fight is a personal matter. Dagama tells them to cut the crap: they are here on their country’s orders too, because the Flame-Flame Fruit would give any nation the upper hand in diplomacy. He points out the notorious faces around them, [[suleiman|Suleiman]] the Beheader, the former bounty hunters [[abdullah|Abdullah]] and [[jeet|Jeet]], [[bellamy|Bellamy]], [[cavendish|Cavendish]] and Bartolomeo, and asks whether anyone really believes they are not plotting something. Then he asks the brothers whether they bribed their way into the same block.',
        },
      },
    },
    {
      episode: 636,
      value: {
        title: { it: 'L’alleanza del blocco B', en: 'The alliance of block B' },
        body: {
          it: 'Appena comincia la battaglia reale del blocco B, un gruppo di combattenti si avventa tutto insieme su [[bellamy|Bellamy]], e il pubblico protesta che così non è più una battaglia reale. Dagama risponde che potranno dargli del vigliacco quando saranno morti: il vincitore è uno solo, e conta soltanto vincere. Il cronista lo indica come la mente dietro il trucco. Il suo piano è proteggere [[elizabello-ii|Elizabello II]], il cui Pugno del Re abbatte un forte ma richiede un’ora di preparazione, mentre i suoi uomini pagati sfoltiscono il campo; perfino [[tank-lepanto|Tank Lepanto]], capitano dell’Esercito di autodifesa di Dressrosa, ha preso i suoi soldi. Bellamy e gli altri più pericolosi vanno eliminati per primi, decide, prima che la sua parte perda troppi uomini.',
          en: 'The moment the block B battle royale begins, a group of fighters turns on [[bellamy|Bellamy]] together, and the crowd protests that this is no battle royale any more. Dagama answers that they can call him a coward once they are dead: there is only one winner, and winning is all that counts. The announcer names him as the man behind the trick. His plan is to guard [[elizabello-ii|Elizabello II]], whose King Punch can bring down a fort but takes an hour to prepare, while his hired men thin out the field; even [[tank-lepanto|Tank Lepanto]], captain of Dressrosa’s Self-Defense Army, has taken his money. Bellamy and the other dangerous ones must go first, he decides, before his own side loses too many men.',
        },
      },
    },
    {
      episode: 638,
      chapter: 709,
      value: {
        title: { it: 'Pedine e un complice', en: 'Pawns and a partner' },
        body: {
          it: 'Quando il campo si è sfoltito, Dagama si rivolta contro i combattenti che ha pagato prima ancora di dare il segnale convenuto: [[blue-gilly|Blue Gilly]], l’uomo dalle gambe lunghe che dovevano tenere a bada, era il suo complice, e i due li colpiscono alle spalle. Dagama li ringrazia per l’ottimo lavoro e promette di pagarli più tardi; i guerrieri che non usano la testa, dice, finiscono per fare da burattini a qualcun altro. Poi prova lo stesso trucco con Blue Gilly, che non si è mai fidato di lui e lo scaraventa con un calcio fuori dal ring, in acqua tra i pesci combattenti. Rimasto solo, [[elizabello-ii|Elizabello II]] dice che Dagama ha fatto un ottimo lavoro: il Pugno del Re è pronto.',
          en: 'With the field thinned out, Dagama turns on the fighters he hired before he has even given them the agreed signal: [[blue-gilly|Blue Gilly]], the long-legged man they were meant to hold off, was his partner all along, and the two of them cut them down from behind. Dagama thanks them for a fine job and promises to pay them later; warriors who cannot use their heads, he says, end up as someone else’s puppets. Then he tries the same trick on Blue Gilly, who never trusted him and kicks him clean out of the ring, into the water and the fighting fish. Left alone, [[elizabello-ii|Elizabello II]] says Dagama did a great job: the King Punch is ready.',
        },
      },
    },
    {
      episode: 691,
      value: {
        title: {
          it: 'Lo stratega tiene la linea',
          en: 'The tactician holds the line',
        },
        body: {
          it: 'Sull’altopiano sotto il palazzo i combattenti del colosseo, che fino a poco prima facevano a gara per arrivare per primi a [[donquixote-doflamingo|Do Flamingo]], si mettono in riga dietro Dagama: questa è una guerra, dice loro, e se ognuno corre per conto suo nessuno arriva in cima. Trattengono gli ufficiali supremi della famiglia perché [[cavendish|Cavendish]] possa portare [[monkey-d-luffy|Rufy]] più su sul suo cavallo, mentre [[ideo|Ideo]], [[hajrudin|Hajrudin]] e gli altri tengono lontani i soldati. [[dellinger|Dellinger]] capisce chi sta dando gli ordini e trafigge Dagama con una testata. Dagama resta in piedi, gli si avvinghia addosso e grida a Rufy di arrivare in cima.',
          en: 'On the plateau below the palace, the colosseum fighters who had been racing one another to [[donquixote-doflamingo|Doflamingo]] fall into line behind Dagama: this is a war, he tells them, and if everyone runs wild nobody reaches the top. They hold back the family’s executives so that [[cavendish|Cavendish]] can carry [[monkey-d-luffy|Luffy]] higher on his horse, while [[ideo|Ideo]], [[hajrudin|Hajrudin]] and the others keep the soldiers off. [[dellinger|Dellinger]] works out who is giving the orders and runs Dagama through with a headbutt. Dagama stays on his feet, wraps himself around him and shouts at Luffy to get to the top.',
        },
      },
    },
  ],
  'suleiman': [
    {
      episode: 633,
      value: {
        title: {
          it: 'Un nome nell’elenco di Dagama',
          en: 'A name on Dagama’s list',
        },
        body: {
          it: 'Mentre litiga con [[kelly-funk|Kelly]] e [[bobby-funk|Bobby Funk]] nella sala d’attesa del colosseo, [[dagama|Dagama]] dice loro di guardarsi intorno: ogni nazione vuole il Frutto Foco Foco, e la stanza è piena di nomi famigerati. Il primo che indica è Suleiman il tagliatore di teste, un criminale di guerra di prima classe che ha combattuto nella battaglia navale di Dias. Dopo di lui vengono gli ex cacciatori di taglie [[abdullah|Abdullah]] e [[jeet|Jeet]], che hanno fatto saltare in aria un’istituzione governativa, e [[bellamy|Bellamy]], che ha l’appoggio della famiglia Donquijote. Qualcuno crede davvero, chiede Dagama, che gente simile non stia tramando niente?',
          en: 'Arguing with [[kelly-funk|Kelly]] and [[bobby-funk|Bobby Funk]] in the colosseum’s waiting room, [[dagama|Dagama]] tells them to look around: every nation wants the Flame-Flame Fruit, and the room is full of notorious names. The first he points to is Suleiman the Beheader, a class-A war criminal who fought in the Sea Battle of Dias. After him come the former bounty hunters [[abdullah|Abdullah]] and [[jeet|Jeet]], who bombed a government institution, and [[bellamy|Bellamy]], who is sponsored by the Donquixote Family. Does anyone really believe, Dagama asks, that people like these are not plotting something?',
        },
      },
    },
    {
      episode: 666,
      value: {
        title: { it: 'Contro Rebecca', en: 'Against Rebecca' },
        body: {
          it: 'Nella battaglia reale del blocco D Suleiman mette [[rebecca|Rebecca]] alle strette, mentre il cronista ricorda un eroe della battaglia navale di Dias esiliato dal suo paese come criminale di guerra e diventato un tristo mietitore del lato oscuro del mondo. Ha fatto tutto per il suo paese, le dice Suleiman, e lo amava; come fa lei a respirare in un paese che la odia tanto? Lei risponde che non le importa di essere odiata. Poi [[cavendish|Cavendish]] si addormenta in mezzo al ring, si risveglia con un’altra espressione e abbatte tutti i combattenti ancora in piedi, più veloce di quanto chiunque riesca a vedere, Suleiman compreso. Solo Rebecca riesce a schivarlo.',
          en: 'In the block D battle royale Suleiman presses [[rebecca|Rebecca]] hard, while the announcer recalls a hero of the Dias naval battle who was exiled from his country as a war criminal and became a grim reaper of the world’s dark side. He did everything for his country, Suleiman tells her, and he loved it; how can she even breathe in a country that hates her so? She answers that she does not mind being hated. Then [[cavendish|Cavendish]] falls asleep in the middle of the ring, wakes with a different look on his face and cuts down every fighter left standing faster than anyone can see, Suleiman among them. Only Rebecca dodges.',
        },
      },
    },
    {
      episode: 690,
      value: {
        title: { it: 'Il bersaglio di Dellinger', en: 'Dellinger’s target' },
        body: {
          it: 'Mentre i combattenti del colosseo risalgono l’altopiano verso il palazzo, [[dellinger|Dellinger]] ne sceglie uno. Gli sfreccia intorno troppo veloce per essere seguito, punzecchiandolo sul suo passato da boia di guerra, e Suleiman giura che per quanto sia rapido non lo perderà di vista. Poi Dellinger gli si scaglia contro a testa bassa e lo trafigge, e Suleiman crolla. Gli altri combattenti restano a guardare, poi si voltano verso gli ufficiali supremi della famiglia che stanno entrando nella mischia.',
          en: 'As the colosseum fighters storm up the plateau towards the palace, [[dellinger|Dellinger]] picks out one of them. He darts around Suleiman too fast to follow, needling him about his past as a war executioner, and Suleiman swears that however quick he is, he will not lose sight of him. Then Dellinger rams into him headfirst and runs him through, and Suleiman goes down. The other fighters stare, then turn to face the family’s executives now joining the fight.',
        },
      },
    },
    {
      episode: 744,
      value: {
        title: {
          it: 'Con la ciurma di Cavendish',
          en: 'With Cavendish’s crew',
        },
        body: {
          it: 'Al porto, quando i combattenti del colosseo raggiungono l’enorme nave ammiraglia di [[orlumbus|Orlumbus]], uno dopo l’altro dicono a [[monkey-d-luffy|Rufy]] che vogliono andare per mare con lui: [[hajrudin|Hajrudin]] e i suoi giganti, la flotta di Orlumbus, [[leo|Leo]] e i suoi, la nuova alleanza di [[ideo|Ideo]]. Suleiman si è unito a [[cavendish|Cavendish]], che lo prende a bordo della sua nave; si sono accordati durante i due giorni passati al palazzo. Le ciurme vengono presentate in un ordine tirato a sorte, e la prima sono i Pirati Beautiful, con Suleiman tra i loro membri. Poi [[bartolomeo|Bartolomeo]] chiede a Rufy di prendere tutte e sette le ciurme come suoi sottoposti.',
          en: 'At the port, as the colosseum fighters reach [[orlumbus|Orlumbus]]’s enormous flagship, one after another they tell [[monkey-d-luffy|Luffy]] they mean to go to sea with him: [[hajrudin|Hajrudin]] and his giants, Orlumbus’s fleet, [[leo|Leo]] and his people, [[ideo|Ideo]]’s new alliance. Suleiman has thrown in his lot with [[cavendish|Cavendish]], who is taking him aboard his ship; they settled it during the two days at the palace. The crews are presented in an order drawn by lot, and the first are the Beautiful Pirates, with Suleiman among their members. Then [[bartolomeo|Bartolomeo]] asks Luffy to take all seven crews on as his subordinates.',
        },
      },
    },
  ],
  'abdullah': [
    {
      episode: 633,
      chapter: 708,
      value: {
        title: { it: 'Ex cacciatori di taglie', en: 'Former bounty hunters' },
        body: {
          it: 'Nella sala d’attesa del colosseo [[dagama|Dagama]] sta litigando con [[kelly-funk|Kelly]] e [[bobby-funk|Bobby Funk]] su chi stia tramando per il Frutto Foco Foco, e per dimostrare che lo fanno tutti indica i nomi famigerati presenti. Dopo [[suleiman|Suleiman]] il tagliatore di teste vengono Abdullah e il suo compagno [[jeet|Jeet]]: ex cacciatori di taglie, dice Dagama, che hanno fatto saltare in aria un’istituzione governativa. Poi passa a [[bellamy|Bellamy]], [[cavendish|Cavendish]] e Bartolomeo, e chiede se qualcuno creda davvero che gente simile non stia tramando niente.',
          en: 'In the colosseum’s waiting room [[dagama|Dagama]] is quarrelling with [[kelly-funk|Kelly]] and [[bobby-funk|Bobby Funk]] over who is scheming for the Flame-Flame Fruit, and to prove that everyone is, he points out the notorious names in the room. After [[suleiman|Suleiman]] the Beheader come Abdullah and his partner [[jeet|Jeet]]: former bounty hunters, Dagama says, who bombed a government institution. Then he moves on to [[bellamy|Bellamy]], [[cavendish|Cavendish]] and Bartolomeo, and asks whether anyone really believes that people like these are not plotting something.',
        },
      },
    },
    {
      episode: 637,
      value: {
        title: { it: 'Una coppia di malvagi', en: 'A pair of evils' },
        body: {
          it: 'Nella battaglia reale del blocco B Abdullah affronta gli avversari di fronte mentre [[jeet|Jeet]] li colpisce alle spalle, e quando una delle vittime li chiama vigliacchi, i due ridono che il suono della parola gli piace. Il cronista li chiama una coppia di malvagi. Con gli stessi trucchi sporchi mettono fuori gioco anche [[tank-lepanto|Tank Lepanto]], capitano dell’Esercito di autodifesa di Dressrosa, tra le proteste del pubblico, poi restano sul ring a sfidare chiunque voglia sanguinare a farsi avanti. Si fa avanti [[bellamy|Bellamy]], che li abbatte tutti e due, e il pubblico lo chiama atroce.',
          en: 'In the block B battle royale Abdullah takes on fighters from the front while [[jeet|Jeet]] cuts them down from behind, and when one of their victims calls them cowards, the pair only laugh that they like the sound of it. The announcer calls them a pair of evils. With the same dirty tricks they put [[tank-lepanto|Tank Lepanto]], captain of Dressrosa’s Self-Defense Army, out of the tournament, to the crowd’s outrage, then stand in the ring daring anyone who wants to bleed to come at them. [[bellamy|Bellamy]] does, and takes them both down, and the crowd calls it atrocious.',
        },
      },
    },
    {
      episode: 689,
      value: {
        title: { it: 'Fuori dal pozzo', en: 'Out of the well' },
        body: {
          it: 'Abdullah e [[jeet|Jeet]] cadono da [[ucy|Ucy]] all’imbocco della scorciatoia che [[kelly-funk|Kelly Funk]] indica a [[monkey-d-luffy|Rufy]], e sentono i fratelli vantarsi che ci è cascato. Il tunnel è un pozzo senza uscita; quando dentro compare [[donquixote-doflamingo|Do Flamingo]] e spara al toro, i due lo colpiscono alle spalle con lama e punta, e lui si rivela una marionetta di fili. Tirano fuori dall’acqua Rufy, [[trafalgar-law|Law]] e il toro, e raccontano come un Do Flamingo abbia tolto di mezzo Kelly in un attimo quando loro sono andati a fermarlo. Poi Abdullah riferisce che i combattenti del colosseo hanno già raggiunto il secondo livello.',
          en: 'Abdullah and [[jeet|Jeet]] fall off [[ucy|Ucy]] at the mouth of the shortcut [[kelly-funk|Kelly Funk]] shows [[monkey-d-luffy|Luffy]], and overhear the brothers gloating that he fell for it. The tunnel is a dead-end well; when [[donquixote-doflamingo|Doflamingo]] appears inside and fires at the bull, the two of them slash and stab him from behind, and he turns out to be a string puppet. They pull Luffy, [[trafalgar-law|Law]] and the bull out of the water, and tell them how a Doflamingo took Kelly out in a split second when they went to stop him. Then Abdullah reports that the colosseum fighters have already reached the second level.',
        },
      },
    },
    {
      episode: 744,
      value: {
        title: { it: 'Una nuova alleanza', en: 'A new alliance' },
        body: {
          it: 'Al porto, quando i combattenti del colosseo raggiungono l’enorme nave ammiraglia di [[orlumbus|Orlumbus]], uno dopo l’altro dicono a [[monkey-d-luffy|Rufy]] che vogliono andare per mare con lui. [[ideo|Ideo]] ha stretto un’alleanza con [[blue-gilly|Blue Gilly]], Abdullah e [[jeet|Jeet]]: non possono dirsi campioni, spiegano, senza battersi con i pirati. Quando le ciurme vengono presentate, in un ordine tirato a sorte, i quattro compaiono come l’Alleanza di arti marziali della palestra XXX, con Ideo come rappresentante. Poi [[bartolomeo|Bartolomeo]] chiede a Rufy di prendere tutte e sette le ciurme come suoi sottoposti.',
          en: 'At the port, as the colosseum fighters reach [[orlumbus|Orlumbus]]’s enormous flagship, one after another they tell [[monkey-d-luffy|Luffy]] they mean to go to sea with him. [[ideo|Ideo]] has joined hands with [[blue-gilly|Blue Gilly]], Abdullah and [[jeet|Jeet]]: they cannot call themselves champions, they explain, without fighting pirates. When the crews are presented, in an order drawn by lot, the four appear as the XXX Gym Martial Arts Alliance, with Ideo as its representative. Then [[bartolomeo|Bartolomeo]] asks Luffy to take all seven crews on as his subordinates.',
        },
      },
    },
  ],
  'jeet': [
    {
      episode: 633,
      chapter: 708,
      value: {
        title: { it: 'Nominati in un fiato', en: 'Named in one breath' },
        body: {
          it: 'Accusato da [[kelly-funk|Kelly]] e [[bobby-funk|Bobby Funk]] di comprarsi gli alleati, [[dagama|Dagama]] ribatte che nella sala d’attesa del colosseo tutti vogliono il Frutto Foco Foco e tutti stanno tramando qualcosa, e passa in rassegna i nomi famigerati presenti. C’è [[suleiman|Suleiman]] il tagliatore di teste, criminale di guerra della battaglia navale di Dias. Ci sono Jeet e il suo compagno [[abdullah|Abdullah]], ex cacciatori di taglie che hanno fatto saltare in aria un’istituzione governativa. E ci sono [[bellamy|Bellamy]], [[cavendish|Cavendish]] e Bartolomeo. È da pazzi, conclude Dagama, pensare che non abbiano un piano.',
          en: 'Accused by [[kelly-funk|Kelly]] and [[bobby-funk|Bobby Funk]] of buying himself allies, [[dagama|Dagama]] retorts that everyone in the colosseum’s waiting room wants the Flame-Flame Fruit and everyone is plotting something, and he runs through the notorious names present. There is [[suleiman|Suleiman]] the Beheader, a war criminal from the Sea Battle of Dias. There are Jeet and his partner [[abdullah|Abdullah]], former bounty hunters who bombed a government institution. And there are [[bellamy|Bellamy]], [[cavendish|Cavendish]] and Bartolomeo. It would be crazy, Dagama concludes, to think they have no plan.',
        },
      },
    },
    {
      episode: 637,
      value: {
        title: {
          it: 'Vigliacchi, e fieri di esserlo',
          en: 'Cowards, and proud of it',
        },
        body: {
          it: 'Nella battaglia reale del blocco B [[abdullah|Abdullah]] tiene impegnati gli avversari di fronte, e Jeet arriva alle loro spalle e li abbatte. Una delle vittime grida che sono dei vigliacchi; ai due la parola piace. Il cronista li chiama una coppia di malvagi che batte gli uomini forti due alla volta, e con gli stessi trucchi sporchi eliminano perfino [[tank-lepanto|Tank Lepanto]], capitano dell’Esercito di autodifesa di Dressrosa, mentre il pubblico protesta. Poi restano a sfidare chiunque voglia sanguinare. Arriva [[bellamy|Bellamy]], che li mette al tappeto tutti e due, e il pubblico lo acclama come atroce e malvagio.',
          en: 'In the block B battle royale [[abdullah|Abdullah]] keeps their opponents busy from the front, and Jeet comes in behind them and cuts them down. One of their victims yells that they are cowards; the two of them like the sound of that. The announcer calls them a pair of evils who beat strong men two at a time, and with the same dirty tricks they even put out [[tank-lepanto|Tank Lepanto]], captain of Dressrosa’s Self-Defense Army, while the crowd protests. Then they stand daring anyone who wants to bleed. [[bellamy|Bellamy]] comes, puts them both down, and the crowd hails him as atrocious and evil.',
        },
      },
    },
    {
      episode: 685,
      value: {
        title: { it: 'Un passaggio sul toro', en: 'A ride on the bull' },
        body: {
          it: 'Quando il gigante di pietra [[pica|Pica]] solleva il braccio sull’altopiano, [[monkey-d-luffy|Rufy]] ci risale sopra in groppa a [[ucy|Ucy]], diretto al palazzo, e dietro di lui ci sono Jeet e [[abdullah|Abdullah]] che esultano. Jeet si scusa per non essersi presentato prima: lui è Jeet, e l’omone alle sue spalle è Abdullah. Rufy, che non l’ha chiesto, gli dice di scendere perché così il toro fa più fatica a correre. Sono ancora in groppa quando Rufy manda in frantumi la testa di pietra di Pica, e quando Pica esce dalla pietra e cala su di loro una spada gigantesca, Rufy solleva il toro fuori dalla traiettoria e [[roronoa-zoro|Zoro]] para il colpo successivo con una spada sola.',
          en: 'When the stone giant [[pica|Pica]] raises his arm over the plateau, [[monkey-d-luffy|Luffy]] rides [[ucy|Ucy]] straight up it towards the palace, and Jeet and [[abdullah|Abdullah]] are riding along behind him, cheering. Jeet apologises for not introducing himself sooner: he is Jeet, and the big man behind him is Abdullah. Luffy, who never asked, tells them to get off because they are making it harder for the bull to run. They are still aboard when Luffy shatters Pica’s stone head, and when Pica steps out of the stone and swings a giant sword at them, Luffy lifts the bull clear and [[roronoa-zoro|Zoro]] stops the next blow with a single sword.',
        },
      },
    },
    {
      episode: 689,
      value: {
        title: { it: 'Salvati da un burattino', en: 'Saved by a puppet' },
        body: {
          it: 'Jeet e [[abdullah|Abdullah]] cadono da [[ucy|Ucy]] all’ingresso della scorciatoia di [[kelly-funk|Kelly Funk]], e sentono i fratelli ridere di quanto sia stato facile ingannare [[monkey-d-luffy|Rufy]]. Nel pozzo senza uscita trovano [[donquixote-doflamingo|Do Flamingo]] che spara al toro, e lo colpiscono alle spalle: è solo una marionetta di fili. Tirano fuori dall’acqua Rufy, [[trafalgar-law|Law]] e il toro, e Jeet racconta che Kelly li stava prendendo in giro: quando hanno provato a fermarlo, il famigerato assassino è stato tolto di mezzo in un attimo da un altro Do Flamingo.',
          en: 'Jeet and [[abdullah|Abdullah]] fall off [[ucy|Ucy]] at the entrance of [[kelly-funk|Kelly Funk]]’s shortcut, and hear the brothers laughing at how easily [[monkey-d-luffy|Luffy]] was fooled. In the dead-end well they find [[donquixote-doflamingo|Doflamingo]] shooting at the bull, and strike him from behind: he is only a string puppet. They pull Luffy, [[trafalgar-law|Law]] and the bull out of the water, and Jeet tells them Kelly was fooling them all: when the two of them tried to stop him, the infamous assassin was taken out in a split second by another Doflamingo.',
        },
      },
    },
  ],
  'boo': [
    {
      episode: 633,
      value: {
        title: { it: 'Due fratelli da Kano', en: 'Two brothers from Kano' },
        body: {
          it: 'Nella sala d’attesa del colosseo uno sconosciuto con la barba finta, [[monkey-d-luffy|Rufy]] iscritto con il nome di Lucy, stende uno dei gladiatori più acclamati, e una guardia fa per squalificarlo. Due uomini si mettono in mezzo, e la folla li riconosce subito: sono Boo e suo fratello [[sai|Sai]] della famiglia Chinjao, dal regno di Kano, e con loro c’è il leggendario [[don-chinjao|Don Chinjao]]. Ha cominciato quello grosso, dicono, quindi è lui che deve andarsene. Quando Rufy li ringrazia, Sai gli si scaglia contro solo per quella parola. Boo trattiene il fratello e si scusa con lo sconosciuto: si scalda facilmente.',
          en: 'In the colosseum’s waiting room a stranger in a fake beard, [[monkey-d-luffy|Luffy]] entered under the name Lucy, knocks down one of the house’s star gladiators, and a guard moves to disqualify him. Two men step in, and the crowd knows them at once: Boo and his brother [[sai|Sai]] of the Chinjao Family, from the Kano Kingdom, with the legendary [[don-chinjao|Don Chinjao]] beside them. The big one started it, they say, so he is the one who has to go. When Luffy thanks them, Sai flies at him for saying the word at all. Boo holds his brother back and apologises to the stranger: he is easily excited.',
        },
      },
    },
    {
      episode: 645,
      chapter: 715,
      value: {
        title: { it: 'Un’ascia che si spezza', en: 'An axe that breaks' },
        body: {
          it: 'Nel blocco C il cronista dice che la Flotta Happo, con i suoi secoli di storia, è semplicemente imbattibile, e Boo lo dimostra: con un solo pugno della sua arte marziale manda a volare [[kelly-funk|Kelly Funk]], e mentre lo fa lo chiama gamberetto. Poi se la prende con il fratello minore dell’assassino, che gli volta le spalle e lo implora di non combattere perché non ha mai fatto a botte in vita sua, e gli cala addosso un’ascia rivestita di ambizione. L’ascia si spezza. Mentre Boo si chiede quanto sia duro quel corpo, Kelly torna ingrandito, come un altro uomo, e lo tempesta di pugni finché non perde i sensi.',
          en: 'In block C the announcer says the Happo Navy, with its centuries of history, is simply unbeatable, and Boo shows why: a single punch of his martial art sends [[kelly-funk|Kelly Funk]] flying, and he calls the boxer a shrimp while he does it. He turns next on the assassin’s younger brother, who turns his back and begs not to fight, since he has never been in a fight in his life, and brings an axe coated in Armament Haki down on him. The axe breaks. While Boo is still wondering how hard that body is, Kelly comes back bigger, like a different man, and batters him until he is out cold.',
        },
      },
    },
    {
      episode: 660,
      value: {
        title: {
          it: 'Un nipote che nessuno ricorda',
          en: 'A grandson nobody remembers',
        },
        body: {
          it: 'Eliminato dal torneo, Boo precipita in una discarica sotto il colosseo, dove ritrova suo fratello [[sai|Sai]] e il nonno [[don-chinjao|Don Chinjao]]. Laggiù la famiglia Chinjao confessa perché è venuta: la Flotta Happo è stata mandata dal re di Kano a smantellare il traffico d’armi che tiene in guerra il suo paese, e l’intermediario che lo gestisce, Joker, è [[donquixote-doflamingo|Do Flamingo]]. Poi qualcosa di appiccicoso trascina via Sai. Poco dopo il corpo di Boo si muove da solo, trasformato in un giocattolo, e lui grida al nonno di aiutarlo. Il nonno, nella stessa discarica, sta dicendo a un altro prigioniero che gli sarebbe piaciuto avere un nipote.',
          en: 'Knocked out of the tournament, Boo is dropped into a junkyard beneath the colosseum, where he finds his brother [[sai|Sai]] and their grandfather [[don-chinjao|Don Chinjao]]. Down there the Chinjao Family admits what it came for: the Happo Navy was sent by the king of Kano to break the arms trade that keeps his country at war, and the broker who runs it, Joker, is [[donquixote-doflamingo|Doflamingo]]. Then something sticky drags Sai away. Soon after, Boo’s body starts moving on its own, turned into a toy, and he cries out for his grandfather to help him. His grandfather, in the same junkyard, is telling another prisoner that he wishes he had a grandson.',
        },
      },
    },
  ],
  'gambia': [
    {
      episode: 634,
      chapter: 708,
      value: {
        title: { it: 'Una domanda di troppo', en: 'One question too many' },
        body: {
          it: 'Mentre il colosseo esulta ancora per il blocco A, Gambia il Missionario, ufficiale di stato maggiore del Barto Club di Bartolomeo, sorprende un gladiatore che prende appunti e parla sottovoce in un lumacofono. Gli ha sentito pronunciare nomi famosi, compreso il suo, e lo incalza: parla da solo? Che cos’è quel foglio? Non sarà mica un soldato della Marina? Il gladiatore dice a chi è in linea che richiamerà fra dieci minuti, e un attimo dopo Gambia ha smesso di fare domande. Quando riprende la chiamata, [[maynard|Maynard]], viceammiraglio sotto copertura, dice che il Missionario si può cancellare dalla lista: non era lui quello che aveva visto.',
          en: 'While the colosseum is still roaring over block A, Gambia the Missionary, staff officer of Bartolomeo’s Barto Club, walks in on a gladiator who is taking notes and murmuring into a transponder snail. He has heard famous names on the man’s lips, his own among them, and he presses him: is he talking to himself? What is that note? Is he a Marine? The gladiator tells his caller he will ring back in ten minutes, and a moment later Gambia has stopped asking. When the call resumes, [[maynard|Maynard]], a vice admiral undercover, says the Missionary can be crossed off the list: it was not him he saw after all.',
        },
      },
    },
  ],
  'tank-lepanto': [
    {
      episode: 636,
      value: {
        title: { it: 'Soldi facili', en: 'Easy money' },
        body: {
          it: 'Il blocco B si riempie dei nomi che il pubblico è venuto a vedere, e fra questi c’è Tank Lepanto, il comandante dell’Esercito di autodifesa della stessa Dressrosa. Suonata la campana, si schiera con [[dagama|Dagama]], lo stratega di Prodence che raduna combattenti da tutto il ring a fare da scudo a [[elizabello-ii|Elizabello II]] mentre il re carica il suo pugno. [[bellamy|Bellamy]] gli chiede se al comandante dell’esercito di Dressrosa stia bene aiutare lo stratega di un altro paese. È il denaro a far girare il mondo, risponde Tank, e con il permesso di Dagama attacca Bellamy per primo: meglio i soldi facili che un grande sogno.',

          en: 'Block B fills with the names the crowd has come to see, and among them is Tank Lepanto, military captain of Dressrosa’s own Self-Defence Army. Once the bell goes he sides with [[dagama|Dagama]], the Prodence tactician who has fighters from all over the ring shielding [[elizabello-ii|Elizabello II]] while the king charges his punch. [[bellamy|Bellamy]] asks whether it is all right for the captain of Dressrosa’s army to help a tactician from another country. Money makes the world go round, Tank answers, and with Dagama’s leave he goes for Bellamy first: he would rather take easy money than chase a big dream.',
        },
      },
    },
    {
      episode: 637,
      chapter: 708,
      value: {
        title: { it: 'La coppia dei malvagi', en: 'The pair of evils' },
        body: {
          it: 'Mentre i combattenti del blocco B si logorano a vicenda, [[abdullah|Abdullah]] e [[jeet|Jeet]] si ritrovano davanti Tank Lepanto. Il pubblico non ci può credere: il comandante dell’Esercito di autodifesa di Dressrosa va giù ed è eliminato, e qualcuno grida il suo nome. Il cronista chiama i due vincitori la coppia dei malvagi e dice che continuano a usare trucchi sporchi. Gli uomini di [[dagama|Dagama]] fanno ancora da scudo a [[elizabello-ii|Elizabello II]], che carica il suo pugno, mentre la coppia che ha steso il forzuto Tank resta in mezzo al ring a cercare la prossima vittima.',
          en: 'While the fighters of block B wear each other down, [[abdullah|Abdullah]] and [[jeet|Jeet]] square up to Tank Lepanto. The crowd can hardly believe it: the military captain of Dressrosa’s Self-Defence Army goes down and is out of the tournament, and someone cries out for Captain Tank. The announcer calls the two winners the pair of evils and says they keep using dirty tricks. [[dagama|Dagama]]’s men are still shielding [[elizabello-ii|Elizabello II]] as he charges his punch, while the pair who took the strong man down stand in the middle of the ring looking for their next victim.',
        },
      },
    },
    {
      episode: 658,
      chapter: 726,
      value: {
        title: {
          it: 'Il capitano che riconobbe il suo re',
          en: 'The captain who knew his king',
        },
        body: {
          it: 'Gli eliminati precipitano in una discarica sotto il colosseo, e Tank Lepanto si avvicina a un vecchio gladiatore e gli chiede, scusandosi se sbaglia, se non sia lui l’ex re di Dressrosa. Lo è: il vecchio si toglie il travestimento e Tank piange di gioia nel vederlo vivo. Da quando c’è il nuovo re Tank lavora per lui, e comincia a dirlo, ma il vecchio lo ferma: lo sa, e sa perché Tank è rimasto. Quando [[dagama|Dagama]] accusa il vecchio re delle guerre che sono seguite alla sua caduta, Tank lo zittisce: nessuno che non c’era sa che cosa sia successo davvero quel giorno.',
          en: 'The fighters knocked out of the tournament are dropped into a junkyard under the colosseum, and Tank Lepanto walks up to an old gladiator and asks, apologising in case he is wrong, whether he is not the former king of Dressrosa. He is: the old man takes off his disguise, and Tank weeps to see him alive. Tank has served the new king ever since, and starts to say so, but the old man stops him: he knows, and he knows why Tank stayed. When [[dagama|Dagama]] blames the old king for the wars that followed his fall, Tank shouts him down: nobody who was not there knows what really happened that day.',
        },
      },
    },
  ],
  'wicca': [
    {
      episode: 640,
      value: {
        title: { it: 'Una fata con la spada', en: 'A fairy with a sword' },
        body: {
          it: 'Nella città portuale di Acacia [[roronoa-zoro|Zoro]] insegue per le strade la spada che gli hanno rubato, finché la ladra non va a sbattere e lui la acchiappa. Non è un giocattolo, protesta: è Wicca della tribù dei Tontatta, e lui non deve dire a nessuno di averla vista. Gli isolani chiamano fate quelli del suo popolo e regalano loro delle cose, spiega, e poi non riesce più a smettere di spiegare. È una ricognitrice, ha visto la famiglia Donquijote partire per attaccare la nave dei Cappello di Paglia, e con una caviglia storta ha bisogno che Zoro la porti dal suo comandante al campo di fiori.',
          en: 'In the port town of Acacia [[roronoa-zoro|Zoro]] chases his stolen sword through the streets until the thief crashes and he catches her. She is not a toy, she protests: she is Wicca of the Tontatta tribe, and he must tell nobody that he saw her. The islanders call her people fairies and give them things, she explains, and then she cannot stop explaining. She is a scout, she has seen the Donquixote Family setting out to attack the Straw Hats’ ship, and with a twisted ankle she needs Zoro to carry her to her commander at the flower field.',
        },
      },
    },
    LEFT_NO_SWORDS,
    {
      episode: 667,
      value: {
        title: {
          it: 'Li guardava da sempre',
          en: 'She was watching all along',
        },
        body: {
          it: 'Wicca guida [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e [[kinemon|Kin’emon]] fino all’altopiano del palazzo reale, uno degli accessi alla fabbrica, dove [[viola|Violet]] li aspetta per farli entrare. Violet ammette di essere stata una subordinata di [[donquixote-doflamingo|Do Flamingo]], e Wicca, sbucando dal suo nascondiglio, assicura che fingeva soltanto di obbedirgli. Violet la chiama per nome: con il suo potere ha osservato tutto quello che il piccolo popolo e il soldatino con una gamba sola stavano preparando, il piano per distruggere gli impianti, abbattere la famiglia e riprendersi Dressrosa per [[riku-doldo-iii|re Riku]]. Poi la ringrazia di aver creduto in suo padre, e Wicca scoppia a piangere.',
          en: 'Wicca guides [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and [[kinemon|Kin’emon]] to the plateau of the royal palace, one of the ways into the factory, where [[viola|Violet]] is waiting to take them inside. Violet admits she was one of [[donquixote-doflamingo|Doflamingo]]’s subordinates, and Wicca, peeking out of her hiding place, insists she was only pretending to obey him. Violet knows her by name: with her power she has watched everything the little people and the one-legged soldier were preparing, the plan to wreck the facilities, bring down the family and take Dressrosa back for [[riku-doldo-iii|King Riku]]. Then she thanks Wicca for believing in her father, and Wicca bursts into tears.',
        },
      },
    },
  ],
  'jean-ango': [
    {
      episode: 645,
      value: {
        title: {
          it: 'Proiettili raccolti da terra',
          en: 'Bullets off the floor',
        },
        body: {
          it: 'Quando l’ambizione del re conquistatore di [[don-chinjao|Don Chinjao]] stende i combattenti intorno a lui, un uomo resta in piedi e si mette a raccogliere le armi da terra, ringraziando il vecchio pirata. È Jean Ango, Jean il Bandito, un cacciatore di taglie con cui ce l’hanno tutti i grandi pirati del Nuovo Mondo. Un gladiatore lo insegue per avergli mandato in prigione il compagno, e Jean gli spiega che quelle armi sono i suoi proiettili, perché lui è un cecchino. Se il compagno gli stava tanto a cuore, lo deride, avrebbe dovuto assaltare la prigione, come ha fatto un idiota due anni fa. Poi fa saltare l’elmo di Lucy, [[monkey-d-luffy|Rufy]] travestito, e gli racconta una strana voce: Cappello di Paglia Rufy combatterebbe nel torneo in segreto.',
          en: 'When [[don-chinjao|Don Chinjao]]’s Conqueror’s Haki drops the fighters around him, one man stays on his feet and starts picking the weapons up off the floor, thanking the old pirate for them. He is Jean Ango, Jean the Bandit, a bounty hunter every big pirate in the New World bears a grudge against. A gladiator chases him for sending his partner to prison, and Jean tells him those weapons are his bullets, since he is a sniper. If the partner mattered so much, he sneers, the man should have raided the prison, like the idiot who did it two years ago. Then he knocks the helmet off Lucy, [[monkey-d-luffy|Luffy]] in disguise, and tells him a strange rumour: Straw Hat Luffy is secretly fighting in the tournament.',
        },
      },
    },
    {
      episode: 646,
      chapter: 716,
      value: {
        title: { it: 'Una lista di evasi', en: 'A list of escaped prisoners' },
        body: {
          it: 'Inseguito per il ring dal ragazzo che ha derubato, Jean il Bandito non restituisce l’elmo: lui non ridà mai quello che ruba. Ha già capito chi è Lucy, e quando [[don-chinjao|Don Chinjao]] gli urla dietro «nipote di [[monkey-d-garp|Garp]]» ne è certo. Tempesta [[monkey-d-luffy|Rufy]] con il suo mucchio di armi, vantandosi di essersi arricchito negli ultimi due anni catturando i prigionieri che Rufy ha liberato da Impel Down; ora vuole [[buggy|Bagy]], [[jinbe|Jinbe]], [[crocodile|Crocodile]], [[emporio-ivankov|Ivankov]] e [[shiryu|Shiryu]], e sa dove si nascondono altri evasi di cui il pubblico non sa nulla. Rufy schiva ogni lama. Finiscono tutte addosso a Chinjao, alle sue spalle, e il vecchio con una testata lo sbatte fuori dal ring.',
          en: 'Chased across the ring by the boy he robbed, Jean the Bandit will not give the helmet back: he never returns what he steals. He has already guessed who Lucy is, and when [[don-chinjao|Don Chinjao]] shouts “[[monkey-d-garp|Garp]]’s grandson!” he is sure. He pelts [[monkey-d-luffy|Luffy]] with his hoard of weapons, boasting that the last two years made him rich, because he has been catching the prisoners Luffy freed from Impel Down; next he wants [[buggy|Buggy]], [[jinbe|Jinbe]], [[crocodile|Crocodile]], [[emporio-ivankov|Ivankov]] and [[shiryu|Shiryu]], and he knows where other escapees the public was never told about are hiding. Luffy dodges every blade. They all land in Chinjao, standing behind him, and the old man head-butts Jean out of the ring.',
        },
      },
    },
  ],
  'kyuin': [
    {
      episode: 692,
      value: {
        title: {
          it: 'La direttrice della fabbrica',
          en: 'The factory manager',
        },
        body: {
          it: 'Dentro la fabbrica di Smile i piccoli operai si sono ribellati e stanno girando la ruota che apre la porta, quando la direttrice, Swuuush, piomba su di loro. Sono stati schiavi per fabbricare Smile fin dall’inizio, gli dice, e sono degli sciocchi a non essersene accorti. Non lascerà uscire nessuno. La sua arma è un aspirapolvere, e risucchia i ribelli a manciate mentre loro si gridano l’un l’altro di stare attenti all’aspirazione. Continuano a girare la ruota lo stesso, e fuori [[franky|Franky]] ha appena spedito [[senor-pink|Senor Pink]] a soccorrere una vecchietta in difficoltà che non esiste.',
          en: 'Inside the SMILE Factory the little workers have risen and are turning the wheel that opens the door when the manager, Kyuin, comes down on them. They were slaves for making SMILEs from the very start, she tells them, and they are fools not to have noticed. She will not let one of them out. Her weapon is a vacuum machine, and she sucks the rebels up by the handful while they shout to each other to mind the suction. They keep turning the wheel anyway, and outside [[franky|Franky]] has just sent [[senor-pink|Señor Pink]] off to help an old woman in trouble who does not exist.',
        },
      },
    },
    {
      episode: 693,
      value: {
        title: { it: 'Un bacio in fabbrica', en: 'A kiss in the factory' },
        body: {
          it: 'La porta si apre, e Swuuush trova i piccoli operai a festeggiare un cyborg che riconosce: [[franky|Franky]] di Cappello di Paglia, un criminale da una stella. La fabbrica è la sua vita, proclama, e lei è la persona più potente lì dentro. Franky la abbraccia e la usa come un martello contro la testa di [[senor-pink|Senor Pink]], appena tornato furioso. Lei giura di farlo a pezzi e di risucchiargli le budella con l’aspirapolvere, e lui la zittisce con un bacio. Rossa in viso, gli chiede di prendersi le sue responsabilità e diventare il suo fidanzato. Senor Pink le dice che una donna che si intromette in una lotta fra uomini se l’è cercata, e i due tornano a battersi.',
          en: 'The door opens, and Kyuin finds the little workers cheering a cyborg she recognises: [[franky|Franky]] of the Straw Hats, a one-star criminal. The factory is her life, she declares, and she is the most powerful figure in it. Franky answers by hugging her and using her head as a hammer on [[senor-pink|Señor Pink]], who has just come back furious. She swears to cut him up and suck his guts into her vacuum, and he shuts her up with a kiss. Blushing, she tells him to be a man about it and become her boyfriend. Señor Pink tells her that a woman who cuts into a fight between men has it coming, and the two men go back to their fight.',
        },
      },
    },
  ],
  'scarlett': [
    {
      episode: 651,
      value: {
        title: { it: 'Scappate, Lady Scarlet!', en: 'Run, Lady Scarlet!' },
        body: {
          it: 'Passa una giornata a vendere fiori in città con la sua bambina, [[rebecca|Rebecca]], e quando i fiori sono finiti mangiano insieme. Poi il palazzo prende fuoco, uomini armati le inseguono per le strade e un soldatino giocattolo con una gamba sola le grida di scappare. Per due giorni non c’è niente da mangiare. Dice a Rebecca di aspettarla lì e va a comprare del cibo; il soldatino torna portando il suo corpo e il cibo che voleva dare alla figlia, e piange perché non è riuscito a proteggerla. Sua madre era di nobile famiglia, spiega alla bambina, e il nuovo re, [[donquixote-doflamingo|Do Flamingo]], vuole catturare tutta la vecchia nobiltà, lei compresa.',
          en: 'She spends a day selling flowers in town with her little daughter, [[rebecca|Rebecca]], and once every flower is gone they eat together. Then the palace catches fire, armed men chase them through the streets, and a one-legged toy soldier shouts at her to run. For two days there is nothing to eat. She tells Rebecca to wait there and goes to buy food; the toy soldier comes back carrying her body and the food she meant for her daughter, weeping that he could not protect her. Her mother was high-born, he tells the girl, and the new king, [[donquixote-doflamingo|Doflamingo]], means to capture all the old nobility, her included.',
        },
      },
    },
    {
      episode: 675,
      value: {
        title: {
          it: 'La principessa e il comandante',
          en: 'The princess and the commander',
        },
        body: {
          it: 'Anni prima era la principessa di Dressrosa, e non sopportava il nuovo comandante dell’esercito, [[kyros|Kyros]], il più grande eroe del colosseo e un tempo un assassino: gli ordinava di stare lontano da lei e dalla sorellina [[viola|Viola]]. Poi alcuni pirati la rapirono per chiedere un riscatto e venderla, e fu Kyros a liberarla. Poco dopo cucinava per lui. Suo padre, re [[riku-doldo-iii|Riku]], non poteva dare una principessa a un uomo con quei precedenti; lei disse che piuttosto sarebbe morta, e al regno fu annunciato che era morta di una malattia improvvisa. Lasciò la famiglia reale, sposò Kyros ed ebbero una figlia, [[rebecca|Rebecca]].',
          en: 'Years before, she was the princess of Dressrosa, and she could not stand the army’s new commander, [[kyros|Kyros]], the colosseum’s greatest hero and once a murderer: she ordered him to keep away from her and her little sister [[viola|Viola]]. Then pirates kidnapped her to ransom and sell, and it was Kyros who got her back. Soon she was cooking for him. Her father, King [[riku-doldo-iii|Riku]], could not give a princess to a man with that record; she said she would rather die, and the kingdom was told she had died of a sudden illness. She left the royal family, married Kyros, and they had a daughter, [[rebecca|Rebecca]].',
        },
      },
    },
    {
      episode: 676,
      value: {
        title: { it: 'Il campo di fiori rossi', en: 'The Red Flower Field' },
        body: {
          it: 'La notte in cui il palazzo brucia, [[kyros|Kyros]] parte a cavallo e dice a lei e a [[rebecca|Rebecca]] di aspettarlo al campo di fiori rossi, se le cose si mettono male. Non torna più come se stesso: trasformato in un giocattolo, viene dimenticato da tutti, lei compresa. Due giorni dopo la ritrova in città, colpita da un proiettile mentre comprava da mangiare. Lei non lo riconosce, e a quello sconosciuto chiede soltanto di aiutare sua figlia, che la aspetta affamata. Muore fra le sue braccia di latta. Dieci anni più tardi, nel colosseo, [[diamante|Diamante]] dice in faccia a Rebecca di essere stato lui a sparare a sua madre.',
          en: 'The night the palace burns, [[kyros|Kyros]] rides for it and tells her and [[rebecca|Rebecca]] to wait for him at the Red Flower Field if things turn dangerous. He never comes back as himself: turned into a toy, he is forgotten by everyone, her included. Two days later he finds her in town, shot while buying food. She does not know him, and asks the stranger only to help her daughter, who is waiting for her, hungry. She dies in his tin arms. Ten years later, in the colosseum, [[diamante|Diamante]] tells Rebecca to her face that he was the one who shot her mother.',
        },
      },
    },
  ],
  'trafalgar-lami': [
    {
      episode: 701,
      value: {
        title: { it: 'Andiamo alla festa!', en: 'Let’s go to the festival!' },
        body: {
          it: 'Nella Città Bianca, Flevance, trascina il fratello maggiore [[trafalgar-law|Law]] via dai libri di medicina: vuole andare alla festa, e convince anche la mamma a venire. Lungo la strada si ferma di colpo, stringendosi il petto, e sul braccio le compare una macchia bianca; il padre, medico, scoppia a piangere. Il piombo ambrato ha avvelenato tutta la città. Quando i paesi vicini mandano i soldati a uccidere i malati, Law resta accanto al suo letto d’ospedale e le racconta che il rumore là fuori è una festa. La lascia sola per pochi minuti; quando torna, l’ospedale è in fiamme con lei dentro.',
          en: 'In the White Town, Flevance, she drags her big brother [[trafalgar-law|Law]] away from his medical books: she wants to go to the festival, and she talks their mother into coming too. On the way she stops short, clutching her chest, and a white patch shows on her arm; their father, a doctor, begins to cry. Amber lead has poisoned the whole town. When the neighbouring countries send soldiers to kill the sick, Law stays by her hospital bed and tells her the noise outside is a festival. He leaves her alone for a few minutes; when he comes back, the hospital is burning with her inside.',
        },
      },
    },
  ],
  'donquixote-homing': [
    {
      episode: 702,
      chapter: 764,
      value: {
        title: { it: 'Umano dalla nascita', en: 'Human since birth' },
        body: {
          it: 'A Mary Geoise, San Homing annuncia agli altri Nobili Mondiali che rinuncia al proprio rango: è un essere umano dalla nascita, e gli esseri umani sono meravigliosi. Lo chiamano traditore. Porta la moglie e i due figli, fra cui [[donquixote-doflamingo|Do Flamingo]], in una casa all’estremo nord del mondo, fuori dal Governo, deciso a insegnare ai ragazzi una vita umile. La gente del posto scopre che cosa erano, dà fuoco alla casa e li bracca. Lui supplica Mary Geoise di riprendersi almeno la moglie e i figli, e si sente rispondere di non chiamare mai più. La moglie muore di malattia, e quando la folla li cattura lui implora: lasciate i miei ragazzi, prendete me.',
          en: 'At Mary Geoise, Saint Homing tells the other World Nobles that he is giving up his rank: he has been a human being since birth, and humans are wonderful. They call him a traitor. He takes his wife and two sons, [[donquixote-doflamingo|Doflamingo]] among them, to a house at the north end of the world, outside the Government, meaning to teach the boys a humble life. The locals find out what the family was, burn the house and hunt them. He begs Mary Geoise to take back at least his wife and children, and is told never to call again. His wife dies of illness, and when the mob catches them he pleads: spare my boys, take me.',
        },
      },
    },
    {
      episode: 706,
      value: {
        title: { it: 'Un padre come me', en: 'A father like me' },
        body: {
          it: 'Il figlio maggiore, [[donquixote-doflamingo|Do Flamingo]], ha dieci anni e gli punta contro una pistola. Homing stringe il figlio minore, [[donquixote-rosinante|Rosinante]], che singhiozza e supplica il fratello di fermarsi. Do Flamingo gli chiede perché gli abbia tolto anche il potere che aveva, e gli dice che tornerà alla Terra Santa portando la sua testa: quello che è fatto non si può disfare. Le ultime parole di Homing sono per tutti e due i ragazzi: gli dispiace che abbiano dovuto avere un padre come lui. Poi Do Flamingo spara.',
          en: 'His elder son, [[donquixote-doflamingo|Doflamingo]], is ten years old and has a pistol pointed at him. Homing holds his younger son, [[donquixote-rosinante|Rosinante]], who sobs and begs his brother to stop. Doflamingo asks why he took away even the power he had, and says he is going back to the Holy Land with his father’s head: what is done cannot be undone. Homing’s last words are for both boys: he is sorry they had to have a father like him. Then Doflamingo fires.',
        },
      },
    },
  ],
  'diez-barrels': [
    {
      episode: 704,
      value: {
        title: {
          it: 'Un affare da cinque miliardi',
          en: 'A five-billion deal',
        },
        body: {
          it: '[[sengoku|Sengoku]] dà a [[donquixote-rosinante|Rosinante]] il nome del pirata che ha il Frutto Ope Ope: Diez Barrels, un ex ufficiale della Marina, che si nasconde con la ciurma in una città fantasma su Minion Island, vicino a Rubeck, dove farà lo scambio. Nel covo Barrels beve e reclama altro liquore, mentre i suoi ridono dei cinque miliardi offerti: con quei soldi non ci sarà più motivo di fare i pirati. Uno ricorda che un medico, con quel frutto, diventerebbe famoso in tutto il mondo; gli altri preferiscono il denaro. Poi, senza un rumore, il deposito del tesoro esplode, le lampade vanno in pezzi e Rosinante scappa con il frutto.',
          en: '[[sengoku|Sengoku]] gives [[donquixote-rosinante|Rosinante]] the name of the pirate who holds the Op-Op Fruit: Diez Barrels, a former Marine officer, hiding with his crew in a ghost town on Minion Island, near Rubeck, where the trade will take place. In the hideout Barrels drinks and shouts for more booze while his men laugh at the five billion on offer: with that much money there will be no reason to be pirates. One of them says a doctor who ate the fruit would be famous all over the world; the rest would rather have the money. Then, without a sound, the treasure house explodes, the lamps shatter, and Rosinante runs off with the fruit.',
        },
      },
    },
    {
      episode: 706,
      value: {
        title: { it: 'Dentro la gabbia', en: 'Inside the cage' },
        body: {
          it: 'Ferito, Barrels allontana chi vuole medicarlo e ordina ai suoi di dimenticare le sue ferite e ritrovare il frutto: è un affare da cinque miliardi di berry. Poi una gabbia gigantesca si chiude sulla città fantasma, e dentro i suoi uomini cominciano ad ammazzarsi fra loro. Chiama a gran voce il più forte dei suoi, un ragazzo senza fegato, ma quello è rimasto fuori dalla gabbia e scappa. [[donquixote-doflamingo|Do Flamingo]] sfonda la sua porta; Barrels lo accusa di aver rubato il frutto, e Do Flamingo risponde che, se fosse così, non avrebbe bisogno di essere lì. Gli dà dell’ubriacone idiota per esserselo fatto rubare, e gli spara.',
          en: 'Wounded, Barrels throws off the man trying to help him and tells his crew to forget his injuries and get the fruit back: it is a five-billion-berry deal. Then a giant cage closes over the ghost town, and inside it his men start killing one another. He shouts for the strongest of his men, a boy with no guts, but that one is outside the cage and runs away. [[donquixote-doflamingo|Doflamingo]] cuts through his door; Barrels accuses him of stealing the fruit, and Doflamingo answers that if he had, he would not need to be there. He calls Barrels a drunken idiot for letting it be stolen, and shoots him.',
        },
      },
    },
    {
      episode: 736,
      chapter: 793,
      value: {
        title: { it: 'Nessun rancore', en: 'No grudge' },
        body: {
          it: 'Lontano da Dressrosa, la notizia della sconfitta di [[donquixote-doflamingo|Do Flamingo]] arriva alla ciurma di [[x-drake|X Drake]], e i suoi uomini restano di sasso quando scoprono che è stato Do Flamingo a uccidere il padre del loro capitano. Drake non si scompone: è successo tanto tempo fa, dice, e non gli serba rancore. I suoi lo trovano freddo, ma hanno una fretta più grande, perché la sconfitta di Do Flamingo significa che non arriveranno più SMILE, e qualcuno dovrà dirlo a chi li aspetta.',
          en: 'Far from Dressrosa, news of [[donquixote-doflamingo|Doflamingo]]’s defeat reaches the crew of [[x-drake|X Drake]], and his men are stunned to learn that it was Doflamingo who killed their captain’s father. Drake does not turn a hair: it was a long time ago, he says, and he holds no grudge. His men find him cold, but they have something more urgent on their minds, because Doflamingo’s fall means there will be no more SMILEs, and someone has to tell the one who is waiting for them.',
        },
      },
    },
  ],
  'don-chinjao': [
    {
      episode: 633,
      chapter: 708,
      value: {
        title: { it: 'La famiglia Chinjao', en: 'The Chinjao family' },
        body: {
          it: 'Al Colosseo Corrida si radunano i combattenti di un torneo che ha in palio il Frutto Foco Foco. Nella sala d’attesa [[monkey-d-luffy|Rufy]], che combatte travestito da Lucy, mette al tappeto [[spartan|Spartan]], e un arbitro cerca di buttare Lucy fuori dal torneo. Alcuni membri della famiglia Chinjao intervengono: è stato Spartan a cominciare. Quando Lucy li ringrazia, uno di loro rifiuta il ringraziamento e cerca di attaccarlo, e un altro lo trattiene. Con loro c’è il loro capo, un vecchio calvo con la testa ammaccata: Don Chinjao.',
          en: 'At the Corrida Colosseum, fighters gather for a tournament whose prize is the Flame-Flame Fruit. In the waiting room, [[monkey-d-luffy|Luffy]], fighting in disguise as Lucy, knocks out [[spartan|Spartan]], and a referee tries to throw Lucy out of the tournament. Members of the Chinjao family speak up: Spartan started the fight. When Lucy thanks them, one of them refuses the thanks and tries to attack him, and another holds him back. Their leader is with them, an old man with a dented bald head: Don Chinjao.',
        },
      },
    },
  ],
  'caesar-clown': [
    {
      episode: 588,
      chapter: 663,
      value: {
        title: { it: 'Due iniziali', en: 'Two initials' },
        body: {
          it: 'In una grotta sul lato gelato di Punk Hazard, [[smoker|Smoker]], ancora nel corpo di [[tashigi|Tashigi]], spiega ai suoi Marine che cosa ha capito. Una nave nascosta accanto al laboratorio di ricerca dell’isola porta il marchio CC, dove una nave vecchia porterebbe PH, per Punk Hazard. Smoker sa di chi sono quelle iniziali: di un ex collega del dottor Vegapunk, uno scienziato. Il suo nome è Caesar Clown.',
          en: 'In a cave on the frozen half of Punk Hazard, [[smoker|Smoker]], still in [[tashigi|Tashigi]]’s body, tells his Marines what he has worked out. A ship hidden beside the island’s research laboratory bears the mark CC, where an old ship would bear PH, for Punk Hazard. Smoker knows whose initials those are: those of a former colleague of Dr. Vegapunk, a scientist. His name is Caesar Clown.',
        },
      },
    },
    {
      episode: 589,
      chapter: 664,
      value: {
        title: {
          it: 'Gli esperimenti non falliscono mai',
          en: 'Experiments never fail',
        },
        body: {
          it: 'Nel suo laboratorio Caesar Clown chiude una chiamata: ha il permesso di uccidere i Cappello di Paglia e i Marine sull’isola, tanto lo si farà passare per un incidente in mare. Li vuole catturare, per usarli nei suoi esperimenti. [[monet|Monet]] gli legge le taglie dei Cappello di Paglia. Entra barcollando un centauro, derubato e malmenato, e Caesar lo manda a curarsi con una medicina nuova. Poi lo ascolta soffocare dietro una porta chiusa e gli chiede di ogni sintomo. Quando Monet gli domanda se è un altro fallimento, lui scatta: i suoi esperimenti non falliscono mai. Quattro anni fa ha ucciso un’isola intera.',
          en: 'In his laboratory Caesar Clown hangs up a call: he has permission to kill the Straw Hats and the Marines on the island, since it can all be passed off as an accident at sea. He wants them captured, to use in his experiments. [[monet|Monet]] reads him the Straw Hats’ bounties. A centaur stumbles in, robbed and beaten, and Caesar sends him off to be treated with a new medicine. Then he listens to the man choking behind a locked door and asks about every symptom. When Monet asks whether it is another failure, he snaps that his experiments never fail. Four years ago he killed a whole island.',
        },
      },
    },
    {
      episode: 597,
      chapter: 671,
      value: {
        title: { it: 'Senz’aria', en: 'Out of air' },
        body: {
          it: 'Davanti al laboratorio [[monkey-d-luffy|Rufy]] afferra Caesar Clown con un pugno coperto di haki, anche se il corpo di Caesar è gas. Caesar gli avvolge la testa nel veleno e ride: ne ha provato la letalità innumerevoli volte. Rufy lo respira tutto e lo sbuffa fuori dalle orecchie, perché il veleno su di lui non funziona più. Caesar batte un paio di nacchere e scatena un’esplosione, poi fa scoppiare pezzi di melma tutto intorno a Rufy. Rufy esce dal fumo e lo blocca. Poi, all’improvviso, non riesce più a respirare, e crolla ai piedi di Caesar.',
          en: 'Outside the laboratory [[monkey-d-luffy|Luffy]] grabs Caesar Clown with a fist coated in haki, even though Caesar’s body is gas. Caesar wraps Luffy’s head in poison and laughs that he has tested how lethal it is countless times. Luffy breathes it all in and blows it out of his ears, because poison no longer works on him. Caesar claps a pair of castanets and sets off an explosion, then has pieces of slime blow up all around Luffy. Luffy walks out of the smoke and pins him. Then, without warning, he can no longer breathe, and collapses at Caesar’s feet.',
        },
      },
    },
    PH_CAGE,
    {
      episode: 601,
      chapter: 675,
      value: {
        title: { it: 'Il cuore di Law', en: 'Law’s heart' },
        body: {
          it: 'Di nuovo al laboratorio con i bambini, Caesar Clown gongola davanti alla gabbia. Grazie a [[monet|Monet]], che lo seguiva con il suo potere, conosceva fin dall’inizio i piani di [[trafalgar-law|Law]], e lo ringrazia per avergli consegnato il proprio cuore in cambio di quello di Monet. [[vergo|Vergo]] tiene in mano il cuore; Law insulta l’intelligenza di Caesar, e Caesar, infuriato, lo afferra e lo colpisce, mentre Law si contorce dal dolore. Poi Caesar torna in onda per i suoi acquirenti: ha eliminato l’unico difetto dell’arma che quattro anni fa ha ucciso l’isola, e la nuova si chiamerà Shinokuni.',
          en: 'Back in the laboratory with the children, Caesar Clown gloats in front of the cage. Thanks to [[monet|Monet]], who tracked him with her power, he knew [[trafalgar-law|Law]]’s plans all along, and he thanks Law for handing over his own heart in exchange for Monet’s. [[vergo|Vergo]] holds the heart out; Law insults Caesar’s intelligence, and Caesar, furious, grabs it and hurts it, while Law writhes in pain. Then Caesar goes back on air to his buyers: he has removed the one flaw of the weapon that killed the island four years ago, and the new one will be called Shinokuni.',
        },
      },
    },
    {
      episode: 617,
      chapter: 691,
      value: {
        title: { it: 'Cavie', en: 'Guinea pigs' },
        body: {
          it: 'Con il suo piano che va in pezzi, Caesar Clown ordina ai suoi di aprire le prese d’aria e lasciare entrare Shinokuni nella sala dove combattono più di cento dei suoi stessi uomini. Quando protestano, li chiama cavie e feccia che può sostituire quando vuole. Alcuni credono a un trucco e aprono comunque le prese, e Caesar risucchia il gas dentro di sé, diventa enorme e mostruoso e uccide tutti gli uomini rimasti nella sala. Poi annuncia il suo futuro: vendere armi di sterminio a chiunque le voglia e regnare su una terra di morti. [[monkey-d-luffy|Rufy]] torna indietro e gli si scaglia contro.',
          en: 'With his plan falling apart, Caesar Clown orders his men to open the vents and let Shinokuni into the room where over a hundred of his own followers are fighting. When they protest, he calls them guinea pigs and scum he can replace whenever he likes. Some take it for a trick and open the vents anyway, and Caesar draws the gas into himself, grows huge and monstrous, and kills every one of his men left in the room. Then he announces his future: selling weapons of mass murder to anyone who wants them and ruling a land of the dead. [[monkey-d-luffy|Luffy]] turns back and charges him.',
        },
      },
    },
    CAESAR_GATE,
    PH_WRONG_HEART,
    {
      episode: 621,
      chapter: 695,
      value: {
        title: { it: 'Le manette al collo', en: 'Handcuffs round the neck' },
        body: {
          it: '[[baby-5|Baby 5]] e [[buffalo|Buffalo]] volano via portandosi dietro Caesar Clown, e [[usopp|Usop]] dice che ai nemici che voltano le spalle ci pensa lui. Una sua pianta divora le macerie; il fulmine di [[nami|Nami]] colpisce i due in volo, e i colpi di Usop li fanno precipitare. Caesar, leggero come il gas, resta in aria da solo, deciso a filarsela per conto suo, ma l’ultimo colpo di Usop è un paio di manette di agalmatolite, e gli si chiudono intorno al collo. Tutti esultano, e [[trafalgar-law|Law]] annuncia che il primo passo del suo piano è compiuto.',
          en: '[[baby-5|Baby 5]] and [[buffalo|Buffalo]] fly off with Caesar Clown, and [[usopp|Usopp]] says he will deal with enemies who turn their backs. A plant of his devours the rubble; [[nami|Nami]]’s lightning strikes the two fliers, and Usopp’s shots bring them down. Caesar, light as gas, stays airborne on his own, set on getting away by himself, but Usopp’s last shot is a pair of seastone handcuffs, and they close around his neck. Everyone cheers, and [[trafalgar-law|Law]] announces that the first step of his plan is complete.',
        },
      },
    },
    {
      episode: 625,
      chapter: 697,
      value: {
        title: { it: 'Il prezzo di Caesar', en: 'The price of Caesar' },
        body: {
          it: 'Volando sul mare, [[donquixote-doflamingo|Do Flamingo]] trova una zattera con sopra le teste mozzate di [[baby-5|Baby 5]] e [[buffalo|Buffalo]], che si scusano di non essere riusciti a riportare indietro Caesar Clown, e un Den Den Mushi. Dall’altro capo c’è [[trafalgar-law|Law]]: Caesar ce l’ha lui. Do Flamingo risponde che non fa affari con i ragazzini. Law tira dritto: senza Caesar la merce si ferma, e il principale socio d’affari di Do Flamingo non la prenderà bene. Per restituirglielo, Law pone una sola condizione: Do Flamingo deve lasciare la Flotta dei Sette.',
          en: 'Flying across the sea, [[donquixote-doflamingo|Doflamingo]] finds a raft carrying the severed heads of [[baby-5|Baby 5]] and [[buffalo|Buffalo]], who apologise for failing to bring Caesar Clown back, and a Den Den Mushi. On the line is [[trafalgar-law|Law]]: he has Caesar. Doflamingo answers that he does not do business with kids. Law presses on: without Caesar the goods stop, and Doflamingo’s main trading partner will not take it well. To give Caesar back, Law sets one condition: Doflamingo must leave the Seven Warlords of the Sea.',
        },
      },
    },
    {
      episode: 655,
      chapter: 724,
      value: {
        title: { it: 'Di nuovo a bordo', en: 'Back on board' },
        body: {
          it: 'In cielo, vicino a Green Bit, [[donquixote-doflamingo|Do Flamingo]] lancia il suo attacco, e [[trafalgar-law|Law]], dalla riva, si scambia di posto con un tronco e porta via dalla traiettoria sé stesso, Caesar Clown e [[sanji|Sanji]]. Il colpo taglia a metà un palazzo fino a Dressrosa. I tre atterrano malamente sul ponte della Sunny, e Caesar è inorridito di ritrovarsi lì. Law ordina alla ciurma di portare via Caesar e salpare subito: possono anche restare, dice, ma Caesar non deve essere consegnato a nessun costo. Da Green Bit si alza in volo una nave della Marina, e dal cielo cominciano a cadere meteoriti.',
          en: 'In the air near Green Bit, [[donquixote-doflamingo|Doflamingo]] unleashes his attack, and [[trafalgar-law|Law]], from the shore, swaps places with a log and pulls himself, Caesar Clown and [[sanji|Sanji]] out of its path. The blow slices a building in half as far away as Dressrosa. The three land hard on the Sunny’s deck, and Caesar is horrified to be back there. Law tells the crew to take Caesar and sail at once: they can stay if they like, he says, but Caesar must not be handed over, whatever happens. A Marine ship rises into the air from Green Bit, and meteors start falling from the sky.',
        },
      },
    },
    OFF_TO_MEET,
    {
      episode: 795,
      chapter: 834,
      value: {
        title: { it: 'I soldi di Big Mom', en: 'Big Mom’s money' },
        body: {
          it: 'Nel castello di Whole Cake, Caesar Clown sta in piedi davanti a [[charlotte-linlin|Big Mom]], che vuole sapere come va la ricerca che gli ha commissionato: un modo per rendere ogni razza del mondo grande come lei, perché tutti possano sedere alla stessa tavola come una famiglia. Caesar sa che è impossibile. I suoi soldi li ha spesi in piaceri, sicuro che Do Flamingo lo avrebbe protetto, finché non ha letto della sconfitta di Do Flamingo. Ora, terrorizzato, mente: il lavoro era quasi finito, ma [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] hanno distrutto il suo laboratorio.',
          en: 'In Whole Cake Chateau, Caesar Clown stands before [[charlotte-linlin|Big Mom]], who wants to know how the research she paid him for is going: a way to make every race in the world as big as she is, so that they can all sit at one table like a family. Caesar knows it is impossible. He has spent her money on pleasures, sure that Doflamingo would protect him, until he read of Doflamingo’s defeat. Now, terrified, he lies: the work was almost finished, but [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] destroyed his laboratory.',
        },
      },
    },
    {
      episode: 843,
      chapter: 872,
      value: {
        title: { it: 'Il cuore restituito', en: 'His heart returned' },
        body: {
          it: 'Il castello di Whole Cake crolla dopo l’esplosione alla sua base, e i Cappello di Paglia e i loro alleati si mettono in salvo dentro il corpo di [[capone-bege|Capone Bege]]. Nella parte nord-occidentale dell’isola Bege li fa uscire e restituisce a Caesar Clown il cuore che teneva per tenerlo in pugno. Libero, finalmente, Caesar se ne va tutto contento. [[vito|Vito]] riferisce che i pirati di Big Mom sono sopravvissuti al crollo, e Bege e i Cappello di Paglia si separano.',
          en: 'Whole Cake Chateau collapses after the explosion at its base, and the Straw Hats and their allies get clear inside [[capone-bege|Capone Bege]]’s body. In the north-west of the island Bege lets them out and gives Caesar Clown back the heart he has been holding over him. Free at last, Caesar happily makes his escape. [[vito|Vito]] reports that the Big Mom Pirates have survived the collapse, and Bege and the Straw Hats go their separate ways.',
        },
      },
    },
  ],
  'monet': [
    {
      episode: 587,
      chapter: 664,
      value: {
        title: { it: 'L’assistente', en: 'The assistant' },
        body: {
          it: 'Nel laboratorio di Punk Hazard una donna con le ali al posto delle braccia e gli artigli di un uccello fa da assistente al padrone del laboratorio. Si chiama Monet. Gli riferisce quello che sa degli intrusi: sono i pirati di Cappello di Paglia. Il padrone del laboratorio decide che devono morire, e con loro i Marine che si trovano sull’isola.',
          en: 'In the laboratory on Punk Hazard, a woman with wings for arms and a bird’s talons serves as assistant to the laboratory’s master. Her name is Monet. She tells him what she knows of the intruders: they are the Straw Hat Pirates. The master of the laboratory decides that they must die, and the Marines on the island with them.',
        },
      },
    },
    {
      episode: 592,
      chapter: 666,
      value: {
        title: { it: 'Appunti su Law', en: 'Notes on Law' },
        body: {
          it: 'Quando arriva la notizia che alcuni Cappello di Paglia sono morti, Monet si stupisce che siano caduti così facilmente dopo tutto quello che ne hanno scritto i giornali, e nota che [[trafalgar-law|Law]] li ha già incontrati due volte. [[caesar-clown|Caesar]] punta una pistola contro Law. Ricorda il giorno in cui Law arrivò: chiese solo di girare liberamente per l’isola, senza domande personali da nessuna delle due parti, e che nessuno sapesse che era lì, nemmeno Joker. Monet, alzando gli occhi dagli appunti su di lui, gli chiese se poteva curare i prigionieri paralizzati dal gas.',
          en: 'When word comes that some of the Straw Hats are dead, Monet is surprised they went so easily after everything the newspapers wrote about them, and notes that [[trafalgar-law|Law]] has met them twice before. [[caesar-clown|Caesar]] points a gun at Law. He remembers the day Law arrived: Law asked only to roam the island freely, with no personal questions on either side, and for no one to know he was there, not even Joker. Monet, looking up from the notes she was taking on him, asked whether he could heal the prisoners paralysed by the gas.',
        },
      },
    },
    PH_CAGE,
    {
      episode: 612,
      chapter: 686,
      value: {
        title: { it: 'La sala dei biscotti', en: 'The Biscuits Room' },
        body: {
          it: 'I bambini scappano dalla sala dei biscotti, e Monet attacca i Cappello di Paglia che li hanno liberati. [[roronoa-zoro|Zoro]] para il colpo che lei rivolge a [[nami|Nami]]. Monet alza un muro di neve davanti all’uscita, e [[nico-robin|Robin]] deve respingerla. Zoro apre un buco nella parete per far scappare gli altri, e Monet nota che finora lui si è limitato a parare. Poi entrano di corsa [[sanji|Sanji]] e i Marine della G-5, che restano a bocca aperta davanti alla sua bellezza, e lei li azzanna. [[tashigi|Tashigi]] le ferisce un’ala con una lama coperta di haki e resta a combattere accanto a Zoro.',
          en: 'The children are running from the Biscuits Room, and Monet goes after the Straw Hats who freed them. [[roronoa-zoro|Zoro]] blocks the blow she aims at [[nami|Nami]]. She raises a wall of snow across the way out, and [[nico-robin|Robin]] has to drive her back. Zoro cuts a hole through the wall for the others to escape, and Monet notes that so far he has only blocked. Then [[sanji|Sanji]] and the G-5 Marines run in and gape at her beauty, and she sinks her teeth into them. [[tashigi|Tashigi]] cuts her wing with a blade coated in haki and stays to fight her beside Zoro.',
        },
      },
    },
    SNOW_WOMAN,
    {
      episode: 619,
      chapter: 693,
      value: {
        title: { it: 'L’ultima telefonata', en: 'The last call' },
        body: {
          it: 'Sconfitta, Monet chiama Joker per l’ultima volta. Lui le dice che nel laboratorio c’è un’arma come quella che quattro anni fa distrusse gli altri due laboratori dell’isola, e che basta un solo pulsante per farla scattare: tocca a lei premerlo. Monet accetta l’ordine e si prepara a far crollare tutto.',
          en: 'Beaten, Monet calls Joker one last time. He tells her the laboratory holds a weapon like the one that destroyed the other two laboratories on the island four years ago, set off by a single button, and that it is up to her to press it. Monet accepts the order and gets ready to bring everything down.',
        },
      },
    },
    PH_WRONG_HEART,
  ],
  'vergo': [
    {
      episode: 598,
      chapter: 672,
      value: {
        title: { it: 'Un vecchio conoscente', en: 'An old acquaintance' },
        body: {
          it: '[[trafalgar-law|Law]] attraversa il laboratorio con [[monet|Monet]] quando un uomo che conosce esce dall’ombra con in mano il cuore di Law. Si chiama Vergo, e gli rivela che Monet è stata messa accanto a [[caesar-clown|Caesar]] come spia, perché il loro capo non si fida di lui. Law cerca di reagire, ma Vergo stringe il cuore. Poi indurisce con l’haki un bastone di bambù e lo cala sulla testa di Law.',
          en: '[[trafalgar-law|Law]] is walking through the laboratory with [[monet|Monet]] when a man he knows steps out of the shadows with Law’s own heart in his hand. His name is Vergo, and he reveals that Monet was placed beside [[caesar-clown|Caesar]] as a spy, because their boss does not trust him. Law tries to fight back, but Vergo squeezes the heart. Then he hardens a bamboo staff with haki and brings it down on Law’s head.',
        },
      },
    },
    PH_CAGE,
    {
      episode: 606,
      chapter: 680,
      value: {
        title: { it: 'Il comandante', en: 'The commander' },
        body: {
          it: 'In un corridoio del laboratorio i Marine della G-5 esultano: è arrivato il loro comandante, il viceammiraglio Vergo. Solo [[tashigi|Tashigi]] grida di scappare, e gli uomini cominciano a cadere, trafitti dal suo dito. Lei ricorda quanto sembrava gentile quando lei e [[smoker|Smoker]] furono trasferiti, e come liquidava le denunce di bambini rapiti come il dolore di genitori che non si rassegnano. Lo attacca; lui para la spada con il braccio e la stende con un pugno solo. I soldati rimasti lo chiamano impostore e lo assalgono tutti insieme, e lui li abbatte tutti. Poi [[sanji|Sanji]], che ha sentito una donna in pericolo, lo colpisce in testa con un calcio infuocato.',
          en: 'In a corridor of the laboratory the G-5 Marines cheer: their commander, Vice Admiral Vergo, has come. Only [[tashigi|Tashigi]] tells them to run, and men start falling, pierced by his finger. She remembers how kind he seemed when she and [[smoker|Smoker]] were transferred, and how he dismissed reports of kidnapped children as parents who could not accept a death. She charges; he blocks her sword with his arm and knocks her down with a single punch. The soldiers still standing call him an impostor and attack him together, and he knocks them all down. Then [[sanji|Sanji]], who heard a woman in trouble, kicks him in the head with a flaming leg.',
        },
      },
    },
    {
      episode: 620,
      chapter: 694,
      value: {
        title: { it: 'A pezzi', en: 'In pieces' },
        body: {
          it: 'Nella sala dove si fabbrica lo SAD, Vergo spezza la jitte di [[smoker|Smoker]], ma Smoker lo stava solo distraendo: [[trafalgar-law|Law]] si è ripreso il cuore. Law taglia Vergo in due, coperto di haki com’è, e con lui la sala e la montagna in cui è scavata. Poi lo fa a pezzi e lo appende alla ringhiera. Vergo lo avverte che non potrà mai prendere il posto di [[donquixote-doflamingo|Do Flamingo]], perché non conosce il suo passato, e Law gli divide la testa in due. Più tardi Do Flamingo lo chiama: si scusa per quello che sta per succedere, lo chiama il suo compagno più vecchio e lo ringrazia della sua devozione. Anche a pezzi, Vergo sorride.',
          en: 'In the room where SAD is made, Vergo breaks [[smoker|Smoker]]’s jitte, but Smoker was only distracting him: [[trafalgar-law|Law]] has taken back his heart. Law cuts Vergo in half, haki and all, and the room and the mountain it is built in with him. Then he cuts him to pieces and fixes them to the railing. Vergo warns him that he can never replace [[donquixote-doflamingo|Doflamingo]], because he does not know his past, and Law splits his head in two. Later Doflamingo calls him: he apologises for what is about to happen, calls Vergo his oldest companion and thanks him for his devotion. Even in pieces, Vergo smiles.',
        },
      },
    },
    {
      episode: 624,
      chapter: 698,
      value: {
        title: {
          it: 'Do Flamingo a Punk Hazard',
          en: 'Doflamingo on Punk Hazard',
        },
        body: {
          it: 'I Marine della G-5 rimasti a Punk Hazard cercano i compagni travolti dal gas quando le teste di [[baby-5|Baby 5]] e [[buffalo|Buffalo]] tornano in volo sui loro corpi, e dal cielo scende [[donquixote-doflamingo|Do Flamingo]]. Vergo è morto, dice. Un’ondata di haki mette fuori combattimento quasi tutti i Marine, e i suoi fili mettono gli altri gli uni contro gli altri. Vuole sapere dove sono andati Law e i Cappello di Paglia, e quando [[smoker|Smoker]] non glielo dice, lo abbatte.',
          en: 'The G-5 Marines left on Punk Hazard are searching for comrades caught in the gas when the heads of [[baby-5|Baby 5]] and [[buffalo|Buffalo]] come flying back onto their bodies, and [[donquixote-doflamingo|Doflamingo]] drops from the sky. Vergo is dead, he says. A wave of haki knocks out most of the Marines, and his strings turn the rest against one another. He wants to know where Law and the Straw Hats have gone, and when [[smoker|Smoker]] will not tell him, he strikes him down.',
        },
      },
    },
    MINION_LETTER,
  ],
  'donquixote-rosinante': [
    {
      episode: 704,
      chapter: 768,
      value: {
        title: { it: 'Il muto che parlava', en: 'The mute who could talk' },
        body: {
          it: 'Anni fa, tra i pirati di Donquijote, il piccolo [[trafalgar-law|Law]] odia quello che chiamano Corazon: il fratello minore del capitano, un muto che inciampa in tutto e scaraventa via il ragazzo. Law lo pugnala, e Corazon dice al fratello che è stato un nemico. Quando sente il nome completo del ragazzo, con la D, gli parla dentro una barriera di silenzio: sa parlare, dopotutto. Parte per mare con Law, malato di piombo ambrato, e lo porta da un ospedale all’altro. Al lumacofono fa rapporto alla Marina, ma quando Law gli chiede se è uno di loro, risponde di no. Quando viene a sapere di un frutto che potrebbe salvare il ragazzo, lo ruba sull’isola di Minion, e mentre scappa gli sparano.',
          en: 'Years ago, among the Donquixote Pirates, the boy [[trafalgar-law|Law]] hates the one they call Corazon: the captain’s younger brother, a mute who trips over everything and throws the boy around. Law stabs him, and Corazon tells his brother an enemy did it. When he hears the boy’s full name, with the D in it, he speaks to him inside a wall of silence: he can talk after all. He sails off with Law, sick with amber lead, and takes him from hospital to hospital. On the snail phone he reports to the Marines, but when Law asks whether he is one of them, he says no. When he learns of a fruit that could save the boy, he steals it on Minion Island, and is shot as he runs.',
        },
      },
    },
    MINION_LETTER,
    CHEST_SMILE,
  ],
  'kinemon': [
    {
      episode: 598,
      chapter: 672,
      value: {
        title: { it: 'Il fuoco della volpe', en: 'Foxfire' },
        body: {
          it: 'A Punk Hazard un samurai fatto a pezzi aspetta, con [[roronoa-zoro|Zoro]] e [[brook|Brook]], che qualcuno gli riporti il busto, finito in fondo a un lago. All’improvviso urla di dolore: uno squalo ce l’ha tra le fauci. [[sanji|Sanji]], ancora nel corpo di [[nami|Nami]], si tuffa, si libera dello squalo e riporta su il busto prima che il veleno riempia tutto il lago. Di nuovo intero, il samurai si presenta come Kin’emon e ringrazia Sanji senza fine. Con la spada dà fuoco alla melma che li circonda, e quando esplode taglia in due l’esplosione stessa: il suo stile della volpe di fuoco taglia le fiamme. Poi parte per il laboratorio, a salvare suo figlio.',
          en: 'On Punk Hazard a samurai who has been cut to pieces waits with [[roronoa-zoro|Zoro]] and [[brook|Brook]] for someone to bring back his torso, which lies at the bottom of a lake. Suddenly he screams in pain: a shark has it in its jaws. [[sanji|Sanji]], still in [[nami|Nami]]’s body, dives, deals with the shark and brings the torso back up before the poison fills the whole lake. Whole again, the samurai introduces himself as Kin’emon and thanks Sanji endlessly. With his sword he sets the slime around them alight, and when it explodes he cuts the blast itself apart: his Foxfire Style cuts flames. Then he sets off for the laboratory to save his son.',
        },
      },
    },
    {
      episode: 618,
      chapter: 692,
      value: {
        title: { it: 'Di pietra', en: 'Turned to stone' },
        body: {
          it: 'Nel laboratorio una bambina dice a Kin’emon che suo figlio si è trasformato in un drago. Kin’emon ha appena combattuto contro un piccolo drago, e teme di aver ferito il suo stesso bambino; corre indietro nel gas a cercarlo e diventa di pietra. [[brook|Brook]] porta il samurai pietrificato per i corridoi dietro a [[tony-tony-chopper|Chopper]], piangendo che Kin’emon è morto.',
          en: 'In the laboratory a little girl tells Kin’emon that his son has turned into a dragon. Kin’emon has just been fighting a small dragon, and fears he has cut his own boy; he runs back into the gas to find him and is turned to stone. [[brook|Brook]] carries the petrified samurai through the corridors after [[tony-tony-chopper|Chopper]], weeping that Kin’emon is dead.',
        },
      },
    },
    PH_REUNION,
    {
      episode: 691,
      chapter: 755,
      value: {
        title: {
          it: 'Un amico tra i rottami',
          en: 'A friend in the scrap heap',
        },
        body: {
          it: 'Nella discarica sotto Dressrosa, Kin’emon ritrova il suo amico [[kanjuro|Kanjuro]] e piange di gioia. Gli chiede scusa per averlo fatto aspettare; Kanjuro risponde che non serve, sapeva che sarebbe tornato a prenderlo. Kin’emon ha molto da raccontargli, ma devono andare via subito, per quello che succede lassù in superficie. I prigionieri intrappolati con loro chiedono di poterli seguire, perché tutti hanno una famiglia sull’isola, e Kanjuro li aiuta a risalire.',
          en: 'In the scrap heap beneath Dressrosa, Kin’emon finds his friend [[kanjuro|Kanjuro]] and weeps for joy. He apologises for keeping him waiting; Kanjuro says there is no need, he knew Kin’emon would come back for him. Kin’emon has much to tell him, but they must leave at once, because of what is happening up on the surface. The prisoners trapped with them ask to come too, since they all have families on the island, and Kanjuro helps them climb out.',
        },
      },
    },
    NEVER_HANDED_OVER,
    ZOU_ASK,
    GIRL_IN_FIRE,
    {
      episode: 927,
      chapter: 932,
      value: {
        title: { it: 'La storia di fantasmi', en: 'The ghost story' },
        body: {
          it: 'Al banchetto dello shogun nella Capitale fiorita, [[kurozumi-orochi|Orochi]] racconta agli ospiti la storia di fantasmi che lo perseguita. Vent’anni dopo l’esecuzione del loro signore, secondo la profezia della sua vedova, i Nove Foderi Rossi torneranno a riportare al potere la famiglia Kozuki. Sa che degli intrusi sono entrati a Wano, ed è convinto che ci sia Kin’emon dietro di loro. Gli ospiti lo credono pazzo e trattengono le risate, finché una ragazzina non ride ad alta voce e la furia di Orochi si rivolge contro di lei.',
          en: 'At the shogun’s banquet in the Flower Capital, [[kurozumi-orochi|Orochi]] tells his guests the ghost story that haunts him. Twenty years after their lord’s execution, by the prophecy of his widow, the Nine Red Scabbards will return to restore the Kozuki family. He knows intruders have entered Wano, and is sure Kin’emon is behind them. The guests think he is mad and struggle not to laugh, until a girl laughs out loud and Orochi’s rage turns on her.',
        },
      },
    },
    MOUNTAIN_GOD,
    THE_SPY,
    {
      episode: 995,
      chapter: 986,
      value: {
        title: { it: 'Sunacchi', en: 'Sunacchi' },
        body: {
          it: 'Kin’emon e [[denjiro|Denjiro]] arrivano in cima all’ingresso posteriore di Onigashima, dove li aspettano gli altri Foderi, ancora feriti dal tradimento di [[kanjuro|Kanjuro]]. Insieme vanno avanti e irrompono sul palco alle spalle di [[kaido|Kaido]], subito dopo che [[momonosuke|Momonosuke]] ha detto il suo vero nome. [[izo|Izo]] disarma [[king|King]]. I nove caricano Kaido come un solo uomo, gridando «Sunacchi», lo colpiscono e lo fanno precipitare dal palco.',
          en: 'Kin’emon and [[denjiro|Denjiro]] reach the top of Onigashima’s rear entrance, where the other Scabbards are waiting, still hurt by [[kanjuro|Kanjuro]]’s betrayal. Together they push on and burst onto the stage behind [[kaido|Kaido]], just after [[momonosuke|Momonosuke]] has given his true name. [[izo|Izo]] disarms [[king|King]]. The nine charge Kaido as one, shouting “Sunacchi”, cut into him and send him falling from the stage.',
        },
      },
    },
    LEFT_ARM,
    ODEN_FACE,
    LAST_STAND,
    THE_FLAG,
  ],
  'momonosuke': [
    {
      episode: 609,
      chapter: 685,
      value: {
        title: { it: 'La stanza segreta', en: 'The secret room' },
        body: {
          it: 'Nel laboratorio di Punk Hazard una bambina racconta a una guardia in tuta protettiva quello che ha visto: un bambino di nome Momonosuke è entrato nella stanza segreta dove nessuno deve andare, e lì gli è successo qualcosa. Lei è in pensiero per lui. La guardia le assicura che il bambino sta bene e che mangia, e le dice di non raccontare a nessun altro quello che ha visto.',
          en: 'In the laboratory on Punk Hazard a little girl tells a guard in a protective suit what she saw: a boy named Momonosuke went into the secret room where no one is allowed, and something happened to him there. She is worried about him. The guard assures her the boy is fine and eating, and tells her not to tell anyone else what she saw.',
        },
      },
    },
    {
      episode: 611,
      chapter: 692,
      value: {
        title: {
          it: 'Dieci giorni senza mangiare',
          en: 'Ten days without food',
        },
        body: {
          it: 'Nella discarica sotto il laboratorio un piccolo drago, affamato dopo dieci giorni senza cibo, si presenta a [[monkey-d-luffy|Rufy]] come Momonosuke. È arrivato sull’isola nascosto su una barca, è rimasto in disparte dagli altri bambini e ha rifiutato le caramelle. Poi ha trovato un frutto del diavolo, l’ha mangiato e si è trasformato in drago davanti agli uomini di [[caesar-clown|Caesar]]. Rufy gli dice che può tornare umano, ma lui non sa come. Ha sentito Caesar dire che entro cinque anni i bambini saranno morti, e Rufy decide di arrampicarsi fuori insieme a lui.',
          en: 'In the scrap heap beneath the laboratory a small dragon, starving after ten days without food, introduces himself to [[monkey-d-luffy|Luffy]] as Momonosuke. He came to the island hidden on a boat, kept apart from the other children and refused the candy. Then he found a Devil Fruit, ate it, and turned into a dragon in front of [[caesar-clown|Caesar]]’s men. Luffy tells him he can turn back, but he does not know how. He has heard Caesar say the children will be dead within five years, and Luffy decides to climb out with him.',
        },
      },
    },
    {
      episode: 620,
      chapter: 694,
      value: {
        title: { it: 'Il drago sul carrello', en: 'The dragon on the cart' },
        body: {
          it: 'Bambini, Cappello di Paglia e Marine si ammassano su un carrello per fuggire dal laboratorio, e [[brook|Brook]] chiede che cosa fare di [[kinemon|Kin’emon]], pietrificato. Il piccolo drago che viaggia con loro è Momonosuke, e resta sconvolto: Kin’emon è suo padre. Mentre il carrello corre in una galleria, Brook scambia il bambino in lutto per un’anguilla. Un’esplosione scuote la montagna, cadono massi e la strada davanti si chiude, finché [[roronoa-zoro|Zoro]] non la riapre con la spada.',
          en: 'The children, the Straw Hats and the Marines pile onto a cart to escape the laboratory, and [[brook|Brook]] asks what to do with the petrified [[kinemon|Kin’emon]]. The small dragon riding with them is Momonosuke, and he is stricken: Kin’emon is his father. As the cart races down a tunnel, Brook mistakes the grieving boy for an eel. An explosion shakes the mountain, rocks fall and the way ahead is blocked, until [[roronoa-zoro|Zoro]] cuts it open.',
        },
      },
    },
    PH_REUNION,
    NEVER_HANDED_OVER,
    ZOU_ASK,
    JUST_THIS_ONCE,
    GIRL_IN_FIRE,
    THE_SPY,
    {
      episode: 995,
      chapter: 986,
      value: {
        title: { it: 'Il suo vero nome', en: 'His true name' },
        body: {
          it: 'Sul palco di Onigashima, legato per l’esecuzione, Momonosuke ha davanti [[kaido|Kaido]], che come vent’anni fa vuole sapere il suo nome. Kaido offre di annullare l’esecuzione se il bambino dirà di non essere il figlio di [[kozuki-oden|Oden]], e la folla lo incita a mentire. Momonosuke dice il suo vero nome: è Kozuki Momonosuke. Proprio allora le manette di [[yamato|Yamato]] esplodono davanti al palco.',
          en: 'Bound for execution on the stage of Onigashima, Momonosuke faces [[kaido|Kaido]], who wants to know his name, as he did twenty years ago. Kaido offers to call off the execution if the boy will say he is not [[kozuki-oden|Oden]]’s son, and the crowd urges him to lie. Momonosuke gives his true name: he is Kozuki Momonosuke. At that moment [[yamato|Yamato]]’s handcuffs explode in front of the stage.',
        },
      },
    },
    {
      episode: 998,
      chapter: 988,
      value: {
        title: { it: 'Le catene si spezzano', en: 'The chains break' },
        body: {
          it: 'Mentre nella sala del banchetto infuria la battaglia, [[shinobu|Shinobu]] tenta di liberare Momonosuke, ma [[king|King]] la afferra e la scaraventa giù dal balcone. Poi le catene del bambino si spezzano e lui cade. King gli va dietro, e [[sanji|Sanji]] si mette in mezzo: afferra Momonosuke e lo lancia a Shinobu. King si trasforma in pteranodonte e pianta il becco in Sanji. [[yamato|Yamato]] lascia il suo combattimento per proteggere il bambino.',
          en: 'As battle rages in the banquet hall, [[shinobu|Shinobu]] tries to free Momonosuke, but [[king|King]] catches her and throws her off the balcony. Then the boy’s chains break and he falls. King goes after him, and [[sanji|Sanji]] gets in the way: he catches Momonosuke and throws him to Shinobu. King turns into a pteranodon and drives his beak into Sanji. [[yamato|Yamato]] leaves his own fight to protect the boy.',
        },
      },
    },
    LAST_STAND,
    {
      episode: 1047,
      chapter: 1023,
      value: {
        title: { it: 'Vent’anni di più', en: 'Twenty years older' },
        body: {
          it: 'Al porto di Tokage i Pirati Heart si spaventano alla vista di un enorme drago che scambiano per [[kaido|Kaido]], ma [[monkey-d-luffy|Rufy]], che gli sta davanti, sa che è Momonosuke. [[shinobu|Shinobu]] spiega che, su sua richiesta, ha usato il suo potere per rendere il suo corpo più vecchio di vent’anni. Rufy gli dice che è ora di riprendersi Wano, loro due insieme.',
          en: 'At Tokage Port the Heart Pirates panic at the sight of a huge dragon they take for [[kaido|Kaido]], but [[monkey-d-luffy|Luffy]], standing in front of it, knows it is Momonosuke. [[shinobu|Shinobu]] explains that, at his own request, she has used her power to make his body twenty years older. Luffy tells him it is time for the two of them to take Wano back together.',
        },
      },
    },
    {
      episode: 1050,
      chapter: 1026,
      value: {
        title: { it: 'Il morso', en: 'The bite' },
        body: {
          it: 'Sopra Onigashima si incontrano due draghi. [[kaido|Kaido]] vuole sapere chi è quello rosa, e Momonosuke, spaventato, risponde che è Kozuki Momonosuke, colui che diventerà shogun di Wano. [[monkey-d-luffy|Rufy]] gli grida di mordere Kaido. Momonosuke schiva a stento il fuoco di Kaido, poi ricorda tutto quello che Kaido ha fatto alla sua famiglia e gli affonda i denti addosso. Rufy lo loda così forte che lo sente tutta Onigashima: ha appena morso un Imperatore, quindi al mondo non c’è più niente che possa fargli paura. Momonosuke si rende conto che è vero.',
          en: 'Above Onigashima two dragons meet. [[kaido|Kaido]] demands to know who the pink one is, and Momonosuke, frightened, answers that he is Kozuki Momonosuke, who will become shogun of Wano. [[monkey-d-luffy|Luffy]] shouts at him to bite Kaido. Momonosuke barely dodges Kaido’s fire, then remembers everything Kaido did to his family and sinks his teeth into him. Luffy praises him so loudly that all of Onigashima hears: he has just bitten an Emperor, so there is nothing left in the world that can scare him. Momonosuke realises it is true.',
        },
      },
    },
    {
      episode: 1077,
      chapter: 1049,
      value: {
        title: { it: 'Onigashima si posa', en: 'Onigashima comes down' },
        body: {
          it: 'Momonosuke deve spostare Onigashima dalla traiettoria dell’ultimo colpo di [[monkey-d-luffy|Rufy]], e all’inizio non crede di farcela. Le nuvole di fuoco di [[kaido|Kaido]] si stanno spegnendo e l’isola comincia a cadere, ma lui continua a provarci, e alla fine crea nuvole di fuoco tutte sue per sostenerla. Il pugno di Rufy spinge Kaido in profondità nel terreno, e Momonosuke posa Onigashima sana e salva accanto alla Capitale fiorita. Poi lui e Rufy si riposano, sfiniti.',
          en: 'Momonosuke must move Onigashima out of the way of [[monkey-d-luffy|Luffy]]’s last blow, and at first he does not believe he can. [[kaido|Kaido]]’s flame clouds are failing and the island is starting to fall, but he keeps trying, and at last makes flame clouds of his own to hold it up. Luffy’s fist drives Kaido deep into the ground, and Momonosuke sets Onigashima down safely beside the Flower Capital. Then he and Luffy rest, spent.',
        },
      },
    },
    {
      episode: 1078,
      chapter: 1051,
      value: {
        title: { it: 'Il nuovo shogun', en: 'The new shogun' },
        body: {
          it: 'Nella Capitale fiorita [[denjiro|Denjiro]] annuncia il ritorno dei Nove Foderi Rossi, e Momonosuke, in forma umana, parla a tutto il paese di Wano. [[kaido|Kaido]] e [[kurozumi-orochi|Orochi]] sono stati sconfitti, dice, e non ci sarà più schiavitù. La gente festeggia il ritorno della famiglia Kozuki. Momonosuke si proclama il nuovo shogun di Wano e promette di seguire le orme di suo padre.',
          en: 'In the Flower Capital [[denjiro|Denjiro]] announces the return of the Nine Red Scabbards, and Momonosuke, in human form, speaks to the whole of Wano. [[kaido|Kaido]] and [[kurozumi-orochi|Orochi]] have been beaten, he says, and there will be no more slavery. The people celebrate the return of the Kozuki family. Momonosuke declares himself Wano’s new shogun and vows to follow in his father’s footsteps.',
        },
      },
    },
    {
      episode: 1082,
      chapter: 1055,
      value: {
        title: { it: 'Il fuoco del drago', en: 'Dragon fire' },
        body: {
          it: 'L’ammiraglio [[ryokugyu|Ryokugyu]] avanza verso la Capitale fiorita, e i Nove Foderi Rossi gli sbarrano la strada. Il suo potere lo trasforma in un gigante di legno, e i loro colpi non lo fermano. Momonosuke arriva in forma di drago ad aiutarli, con [[yamato|Yamato]], e viene sopraffatto anche lui. Proibisce a Yamato di intervenire ancora. Ryokugyu lo mette a terra. Allora Momonosuke sputa fuoco come faceva [[kaido|Kaido]], e il gigantesco corpo di legno di Ryokugyu brucia.',
          en: 'Admiral [[ryokugyu|Ryokugyu]] walks toward the Flower Capital, and the Nine Red Scabbards stand in his way. His power makes him a giant of wood, and their blows cannot stop him. Momonosuke arrives as a dragon to help them, with [[yamato|Yamato]], and is overwhelmed too. He forbids Yamato to step in any further. Ryokugyu brings him down. Then Momonosuke breathes fire as [[kaido|Kaido]] did, and Ryokugyu’s giant wooden body burns.',
        },
      },
    },
    THE_FLAG,
  ],
  'diamante': [
    {
      episode: 633,
      chapter: 709,
      value: {
        title: { it: 'L’eroe del colosseo', en: 'The colosseum’s hero' },
        body: {
          it: 'Nel palazzo reale di Dressrosa, [[donquixote-doflamingo|Do Flamingo]] loda Diamante per come gestisce il Colosseo Corrida e lo chiama il suo salvatore. Diamante si schermisce e ne dà il merito al carisma del re; quando Do Flamingo sta per dargli ragione, cambia idea e si prende tutto il merito. Al colosseo, davanti a una folla in delirio, il presentatore svela il premio, il Frutto Foco Foco, che un tempo apparteneva a [[portgas-d-ace|Ace]], presenta su uno schermo i combattenti della famiglia Donquijote e infine chi gestisce il colosseo: Diamante.',
          en: 'In the royal palace of Dressrosa, [[donquixote-doflamingo|Doflamingo]] praises Diamante for running the Corrida Colosseum and calls him its saviour. Diamante shrugs it off and credits the king’s charisma; when Doflamingo is about to agree, he changes his mind and takes all the credit. At the colosseum, before a roaring crowd, the announcer unveils the prize, the Flame-Flame Fruit that once belonged to [[portgas-d-ace|Ace]], presents the fighters of the Donquixote family on a screen, and last of all the man who runs the colosseum: Diamante.',
        },
      },
    },
    LEFT_NO_SWORDS,
    ONE_NIGHT,
    {
      episode: 672,
      chapter: 739,
      value: {
        title: { it: 'Una spada smussata', en: 'A blunt sword' },
        body: {
          it: 'Al colosseo [[rebecca|Rebecca]], che finora ha sempre combattuto solo in difesa, attacca Diamante. Lui nota che la sua spada è smussata, la deride, perché questo è un combattimento all’ultimo sangue, e la abbatte con una mazza ricavata da una lamiera ripiegata. La folla acclama il suo eroe. Poi Diamante ride e le chiede se sa come è morta sua madre: dice che persino lui si è un po’ commosso, a vedere il soldatino piangere così tanto.',
          en: 'In the colosseum [[rebecca|Rebecca]], who has only ever fought on the defensive, attacks Diamante. He notices her sword is blunt, mocks her, since this is a fight to the death, and smashes her down with a club folded out of a sheet of iron. The crowd cheers its hero. Then Diamante laughs and asks whether she knows how her mother died: he says even he was a little moved, watching the toy soldier cry so hard.',
        },
      },
    },
    {
      episode: 676,
      chapter: 742,
      value: {
        title: {
          it: 'L’uomo che sparò a sua madre',
          en: 'The man who shot her mother',
        },
        body: {
          it: 'Dieci anni fa, pochi giorni dopo che la famiglia Donquijote si è presa il paese, [[scarlett|Scarlet]] esce a comprare da mangiare per la sua bambina e le sparano. Ora, nel colosseo, mentre i colpi di [[jesus-burgess|Burgess]] ne scuotono le fondamenta, Diamante si trova davanti quella bambina, [[rebecca|Rebecca]], e le dice che è stato lui a sparare a sua madre. Rebecca si paralizza, troppo sconvolta per difendersi.',
          en: 'Ten years ago, a few days after the Donquixote family takes the country, [[scarlett|Scarlett]] goes out to buy food for her little daughter and is shot. Now, in the colosseum, with [[jesus-burgess|Burgess]]’s blows shaking its foundations, Diamante comes face to face with that daughter, [[rebecca|Rebecca]], and tells her that he was the one who shot her mother. Rebecca freezes, too shaken to defend herself.',
        },
      },
    },
    {
      episode: 717,
      chapter: 777,
      value: {
        title: { it: 'La tomba di Scarlet', en: 'Scarlett’s grave' },
        body: {
          it: 'Sul campo di fiori Diamante e [[kyros|Kyros]] continuano a battersi sotto una pioggia di sfere d’acciaio chiodate. Diamante si vanta di come ha ucciso [[scarlett|Scarlet]] e promette a Kyros la stessa fine. Kyros non cede. Con un colpo solo lo abbatte, e Diamante cade all’indietro sulla croce della tomba di Scarlet e resta a terra. Mentre [[rebecca|Rebecca]] corre dal padre, la notizia arriva in città, e la gente di Dressrosa esulta.',
          en: 'On the Flower Field Diamante and [[kyros|Kyros]] fight on under a rain of spiked steel balls. Diamante brags about how he killed [[scarlett|Scarlett]] and promises Kyros the same end. Kyros does not give way. With a single stroke he cuts him down, and Diamante falls back onto the marker of Scarlett’s grave and stays down. As [[rebecca|Rebecca]] runs to her father, the news reaches the town, and the people of Dressrosa rejoice.',
        },
      },
    },
    SEASTONE_FOR_THE_FAMILY,
  ],
  'pica': [
    LEFT_NO_SWORDS,
    ONE_NIGHT,
    {
      episode: 670,
      chapter: 740,
      value: {
        title: { it: 'Muri che si muovono', en: 'Walls that move' },
        body: {
          it: 'Sotto il palazzo reale Pica combatte da dentro la pietra: stringe le pareti attorno a [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e alla loro guida e alza muri per chiuderli in vicoli ciechi. Zoro dice a Rufy di andare avanti e resta a combatterlo da solo. I suoi colpi tagliano i muri, ma non raggiungono Pica.',
          en: 'Beneath the royal palace Pica fights from inside the stone: he closes the walls in around [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and their guide and raises more to trap them in dead ends. Zoro tells Luffy to go on ahead and stays behind to fight him alone. His cuts slice through the walls, but they do not reach Pica himself.',
        },
      },
    },
    {
      episode: 680,
      chapter: 745,
      value: {
        title: { it: 'Fuori dal palazzo', en: 'Out of the palace' },
        body: {
          it: 'Nel palazzo [[donquixote-doflamingo|Do Flamingo]] ordina a Pica di buttare fuori i suoi nemici. Il pavimento si muove e mani di pietra giganti afferrano [[monkey-d-luffy|Rufy]], [[viola|Viola]], [[kyros|Kyros]], [[trafalgar-law|Law]] e il re [[riku-doldo-iii|Riku]] e li scaraventano giù dal palazzo, e il pallone di Rufy attutisce la caduta. Mentre la gabbia di fili si chiude sul paese, Pica si fonde con la terra: il palazzo si sposta, e la fabbrica e il campo di fiori si sollevano dal suolo.',
          en: 'In the palace [[donquixote-doflamingo|Doflamingo]] orders Pica to throw his enemies out. The floor shifts, and giant stone hands seize [[monkey-d-luffy|Luffy]], [[viola|Viola]], [[kyros|Kyros]], [[trafalgar-law|Law]] and King [[riku-doldo-iii|Riku]] and hurl them from the palace, and Luffy’s balloon breaks their fall. As the cage of strings closes over the country, Pica merges with the land: the palace moves away, and the factory and the flower field rise from the ground.',
        },
      },
    },
    {
      episode: 683,
      chapter: 747,
      value: {
        title: { it: 'Una voce acuta', en: 'A high voice' },
        body: {
          it: 'Sull’altopiano del palazzo Pica si offre di sistemare da solo tutti i nemici, e un sottoposto, sentendo la sua voce acuta, non riesce a trattenere una risata. Prima che Pica possa seppellirlo nella pietra, [[baby-5|Baby 5]] gli spara lei stessa e lo fa cadere giù dall’altopiano: [[donquixote-doflamingo|Do Flamingo]] non tollera che qualcuno rida della sua famiglia. Poi Pica emerge dal paesaggio, un gigante che sovrasta l’isola, e annuncia che schiaccerà chi si oppone alla famiglia. [[monkey-d-luffy|Rufy]] scoppia a ridere per la sua voce, e Pica va su tutte le furie.',
          en: 'On the palace plateau Pica offers to deal with all their enemies by himself, and an underling, hearing his high-pitched voice, cannot hold back a laugh. Before Pica can bury him in stone, [[baby-5|Baby 5]] shoots the man herself and knocks him off the plateau: [[donquixote-doflamingo|Doflamingo]] will not have anyone laugh at his family. Then Pica rises out of the landscape, a giant towering over the island, and declares he will crush those who stand against the family. [[monkey-d-luffy|Luffy]] bursts out laughing at his voice, and Pica flies into a rage.',
        },
      },
    },
    {
      episode: 718,
      chapter: 777,
      value: {
        title: { it: 'Il vecchio re', en: 'The old king' },
        body: {
          it: 'Sul campo di fiori Pica guarda Diamante sconfitto e chiede a [[kyros|Kyros]] e [[rebecca|Rebecca]] che cosa sia per loro il vecchio re [[riku-doldo-iii|Riku]]. Kyros risponde: la sua famiglia, l’uomo che lo salvò, il re che tutto il paese spera di rivedere sul trono. Pica sparisce nel terreno. Ovunque spuntano punte di pietra che colpiscono i feriti, compresi quelli della sua parte, mentre [[roronoa-zoro|Zoro]] gli dà la caccia. Riaffiorando davanti a Zoro, Pica gli ricorda che il vecchio re è lassù sull’altopiano, e sparisce di nuovo.',
          en: 'On the Flower Field Pica looks at the beaten Diamante and asks [[kyros|Kyros]] and [[rebecca|Rebecca]] what old King [[riku-doldo-iii|Riku]] is to them. Kyros answers: his family, the man who saved him, the king the whole country hopes to see back on the throne. Pica vanishes into the ground. Spikes of stone burst up everywhere, striking down the wounded, his own side’s included, while [[roronoa-zoro|Zoro]] hunts him. Surfacing in front of Zoro, Pica reminds him that the old king is up on the plateau, and vanishes again.',
        },
      },
    },
    STONE_GIANT,
    SEASTONE_FOR_THE_FAMILY,
  ],
  'sugar': [
    {
      episode: 663,
      chapter: 731,
      value: {
        title: { it: 'Una ragazzina da battere', en: 'A girl to beat' },
        body: {
          it: 'Sulla collina dei fiori il soldatino illustra l’operazione SOP ai nani e ai loro nuovi alleati. Sotto Dressrosa c’è un mondo segreto di traffici illegali, e una fabbrica mandata avanti da nani catturati e da persone trasformate in giocattoli. Prima di distruggerla devono abbattere un’agente di [[donquixote-doflamingo|Do Flamingo]]: è il suo potere ad aver creato i giocattoli, e se lei cade torneranno umani e tutti si ricorderanno di loro. Si chiama Sugar, è al porto sotterraneo, non invecchia più per via del suo frutto, e la sorveglia [[trebol|Trebol]] in persona. A sentirlo, [[usopp|Usop]] esulta: dovrà vedersela con una ragazzina.',
          en: 'On the Flower Hill the toy soldier lays out Operation SOP for the dwarves and their new allies. Beneath Dressrosa lies a secret world of illegal trade, and a factory worked by captured dwarves and by people turned into toys. Before they can destroy it, they must bring down one of [[donquixote-doflamingo|Doflamingo]]’s agents: her power made the toys, and if she falls they will turn human again and everyone will remember them. Her name is Sugar, she is at the underground port, her fruit has stopped her ageing, and [[trebol|Trebol]] himself guards her. Hearing that, [[usopp|Usopp]] rejoices: he is up against a little girl.',
        },
      },
    },
    UNDERGROUND_PORT,
    NEVER_SIGNED,
    SHIP_IN_THE_TOWER,
    {
      episode: 676,
      chapter: 742,
      value: {
        title: { it: 'Il giocattolo che scappò', en: 'The toy that got away' },
        body: {
          it: 'Dieci anni fa, quando la famiglia Donquijote assalta il palazzo, [[kyros|Kyros]] trova il re [[riku-doldo-iii|Riku]] nelle sue mani e cerca di salvarlo. Si taglia una gamba, e Sugar lo trasforma in un giocattolo. Riesce comunque a fuggire dal palazzo con Riku, ma il re non si ricorda più chi sia.',
          en: 'Ten years ago, when the Donquixote family storms the palace, [[kyros|Kyros]] finds King [[riku-doldo-iii|Riku]] in their hands and tries to save him. He cuts off his own leg, and Sugar turns him into a toy. Even so he escapes from the palace with Riku, but the king no longer remembers who he is.',
        },
      },
    },
    TOYS_HUMAN,
    PALACE_SHOT,
    SEASTONE_FOR_THE_FAMILY,
  ],
  'trebol': [
    {
      episode: 632,
      chapter: 708,
      value: {
        title: { it: 'Dal soffitto', en: 'From the ceiling' },
        body: {
          it: 'Nel palazzo reale di Dressrosa [[baby-5|Baby 5]] cerca Trebol e lo trova in cima a una torre, che ride del panico là sotto. Lui scende e le sta addosso, le chiede se è vero che il suo ultimo fidanzato si è fatto ammazzare, le chiede di sposarlo e poi dice che scherzava, mentre lei gli ricorda di rispettare le distanze. [[donquixote-doflamingo|Do Flamingo]] lo vuole, e vuole che porti con sé quella cosa. Trebol cola giù dal soffitto nella stanza del re con una scatola e gliela consegna.',
          en: 'In the royal palace of Dressrosa [[baby-5|Baby 5]] goes looking for Trebol and finds him at the top of a tower, laughing at the panic below. He comes down and crowds her, asks whether it is true her latest fiancé got himself killed, proposes to her and then says he is joking, while she reminds him about personal space. [[donquixote-doflamingo|Doflamingo]] wants him, and wants him to bring that thing along. Trebol drips down from the ceiling into the king’s room with a box and hands it over.',
        },
      },
    },
    LEFT_NO_SWORDS,
    ONE_NIGHT,
    UNDERGROUND_PORT,
    NEVER_SIGNED,
    SHIP_IN_THE_TOWER,
    TOYS_HUMAN,
    {
      episode: 699,
      chapter: 760,
      value: {
        title: { it: 'Tenere fermo Law', en: 'Holding Law down' },
        body: {
          it: 'Sul tetto del palazzo Trebol, fatto a pezzi da [[trafalgar-law|Law]], non riesce a ricomporsi: il nuovo taglio di Law tiene separati i pezzi per qualche minuto. Trebol si vanta di sapere tutto del potere di Law, perché la famiglia voleva quel frutto per sé, e gli ricorda di averlo aiutato a crescere. Law schiva la sua spada di moccio, e [[donquixote-doflamingo|Do Flamingo]] devia l’attacco di Law con un calcio. Allora Trebol afferra Law per le gambe e lo tiene fermo, e i fili di Do Flamingo trafiggono Law dall’alto.',
          en: 'On the palace roof Trebol, sliced apart by [[trafalgar-law|Law]], cannot put himself back together: Law’s new cut keeps the pieces apart for a few minutes. Trebol boasts that he knows everything about Law’s power, since the family wanted that fruit for itself, and pleads that he helped raise him. Law dodges his sword of snot, and [[donquixote-doflamingo|Doflamingo]] kicks Law’s attack aside. Then Trebol grabs Law’s legs and holds him still, and Doflamingo’s strings pierce Law from above.',
        },
      },
    },
    {
      episode: 724,
      chapter: 782,
      value: {
        title: { it: 'Trent’anni di famiglia', en: 'Thirty years of family' },
        body: {
          it: 'Trebol blocca [[monkey-d-luffy|Rufy]] in una massa di muco e inchioda a terra [[trafalgar-law|Law]], perché [[donquixote-doflamingo|Do Flamingo]] possa ucciderlo. Racconta a Law come è cominciata: una trentina di anni fa lui, [[vergo|Vergo]], [[diamante|Diamante]] e [[pica|Pica]] trovarono un ragazzino che aveva appena mostrato l’haki dei re e giurarono di farne un re; bruciarono una città intera perché lui si era sbucciato un ginocchio in una delle sue strade. Quando Law risponde che Do Flamingo li ha sempre solo usati, Trebol gli salta addosso, e il braccio mozzato di Law, mosso dal suo potere, gli fa salire la spada su per il petto. Poi un’esplosione avvolge il tetto.',
          en: 'Trebol catches [[monkey-d-luffy|Luffy]] in a mass of mucus and pins [[trafalgar-law|Law]] to the ground with more, so that [[donquixote-doflamingo|Doflamingo]] can kill him. He tells Law how it began: some thirty years ago he, [[vergo|Vergo]], [[diamante|Diamante]] and [[pica|Pica]] found a boy who had just shown the haki of kings and swore to make him a king; they burned a whole town because he had scraped his knee on one of its streets. When Law answers that Doflamingo was only ever using them, Trebol leaps at him, and Law’s severed arm, moved by his power, swings its sword up through Trebol’s chest. Then an explosion engulfs the roof.',
        },
      },
    },
    SEASTONE_FOR_THE_FAMILY,
  ],
  'eustass-kid': [THREE_CREWS, KAIDO_FALLS],
  'killer': [THREE_CREWS, KAIDO_FALLS],
  'basil-hawkins': [THREE_CREWS, KAIDO_FALLS],
  'scratchmen-apoo': [THREE_CREWS, KAIDO_FALLS],
  'urouge': [KAIDO_FALLS],
  'jewelry-bonney': [
    {
      episode: 629,
      chapter: 700,
      value: {
        title: { it: 'Pizza e giornale', en: 'Pizza and a newspaper' },
        body: {
          it: 'La notizia corre per il mondo: [[donquixote-doflamingo|Do Flamingo]] ha lasciato la Flotta dei Sette, e [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] hanno stretto un’alleanza. Da qualche parte, libera, Jewelry Bonney legge l’articolo con interesse mentre mangia una fetta di pizza. Nel frattempo, nel loro nascondiglio, [[eustass-kid|Kidd]] e la sua ciurma si chiedono come sia trapelata la notizia della loro alleanza, e a quale dei Quattro Imperatori puntino Rufy e Law.',
          en: 'The news goes around the world: [[donquixote-doflamingo|Doflamingo]] has left the Seven Warlords, and [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] have formed an alliance. Somewhere, free, Jewelry Bonney reads the article with interest over a slice of pizza. Meanwhile, in their hideout, [[eustass-kid|Kid]] and his crew wonder how word of their own alliance got out, and which of the Four Emperors Luffy and Law are after.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
