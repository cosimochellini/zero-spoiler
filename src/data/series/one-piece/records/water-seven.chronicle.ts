import type { Dated, Story, Timeline } from '~/data/types'

import { THE_BOOKS_OF_OHARA } from './alabasta.chronicle'
import {
  OFF_THE_SUNNY,
  OUT_OF_THE_CAGE,
  OUT_OF_THE_CELL,
  PH_CAGE,
} from './east-blue.chronicle'

/*
 * Stories several Water Seven leads share (#2132): one scene, filed under each
 * of its owners with the same title and body (#1999), so the owners stay
 * unlinked inside it.
 */

/** Foxy's challenge on Long Ring Long Land: Foxy's and Porche's. */
const THE_CHALLENGE: Dated<Story> = {
  episode: 208,
  chapter: 315,
  value: {
    title: { it: 'Tre prove per gli uomini', en: 'Three rounds for crewmates' },
    body: {
      it: 'Su Long Ring Long Land, Foxy fa cadere il cavallo di [[tonjit|Tonjit]], il vecchio che i Cappello di Paglia hanno appena conosciuto. Con Polluce e [[hamburg|Hamburg]] al fianco, si presenta e sfida i pirati a un Davy Back Fight: tre prove, e chi vince ognuna si prende uno degli uomini dell’avversario. [[monkey-d-luffy|Rufy]] accetta, e Polluce fa da testimone. Alla cerimonia d’apertura Foxy rende omaggio a Davy Jones.',
      en: 'On Long Ring Long Land, Foxy brings down the horse of [[tonjit|Tonjit]], the old man the Straw Hats have just met. With Porche and [[hamburg|Hamburg]] at his side, he introduces himself and challenges the pirates to a Davy Back Fight: three rounds, and the winner of each takes one of the loser’s crew. [[monkey-d-luffy|Luffy]] accepts, with Porche as witness. At the opening ceremony Foxy pays his respects to Davy Jones.',
    },
  },
}

/** The Big Helmet Pirates refuse to pay: Iceburg's and Kalifa's. */
const A_CLIENT_WHO_WONT_PAY: Dated<Story> = {
  episode: 230,
  chapter: 327,
  value: {
    title: { it: 'Un cliente che non paga', en: 'A client who will not pay' },
    body: {
      it: 'Mentre va al Dock 1, Iceburg sente da Califa che il capitano dei Big Helmet Pirates si rifiuta di pagare le riparazioni della sua nave, e commenta che è un cliente seccante. I carpentieri della Galley-La non lasciano correre: affrontano i pirati e li battono senza alcuna fatica.',
      en: 'On his way to Dock One, Iceburg hears from Kalifa that the captain of the Big Helmet Pirates refuses to pay for the repairs to his ship, and remarks what a troublesome client he is. The Galley-La shipwrights do not let it pass: they take on the pirates and beat them with ease.',
    },
  },
}

/** Kokoro and Franky at Blueno's bar: Kokoro's and Blueno's. */
const AT_BLUENOS_BAR: Dated<Story> = {
  episode: 240,
  chapter: 339,
  value: {
    title: { it: 'Solo una voce', en: 'Only a rumour' },
    body: {
      it: 'Mentre l’Aqua Laguna si avvicina, Kokoro scende in città e finisce nel bar di Blueno, dove beve anche [[franky|Franky]]. Tutta la città dà ai Cappello di Paglia la colpa degli spari contro [[iceburg|Iceburg]], ma Kokoro dice a Franky che secondo lei non sono stati i pirati: è più probabile che il colpevole sia qualcun altro. Quando Franky le chiede come fa a saperlo, ammette che sono solo voci.',
      en: 'As the Aqua Laguna approaches, Kokoro comes into town and ends up in Blueno’s bar, where [[franky|Franky]] is drinking too. The whole city blames the Straw Hats for the shooting of [[iceburg|Iceburg]], but Kokoro tells Franky she does not believe the pirates did it: someone else is more likely to blame. When Franky asks how she knows, she admits it is only rumours.',
    },
  },
}

/** Spandam scolds the agents in the Tower of Justice: Jabra's, Kumadori's and Fukurou's. */
const TOO_MANY_DEAD: Dated<Story> = {
  episode: 264,
  chapter: 385,
  value: {
    title: { it: 'Troppi morti', en: 'Too many dead' },
    body: {
      it: 'Nella Torre della Giustizia, [[spandam|Spandam]] non vede l’ora di riavere tutto il CP9 insieme per la prima volta in cinque anni, ma prima rimprovera Jabura, Kumadori e Fukuro: nella loro ultima missione hanno ucciso più gente del dovuto. Viene fuori che Fukuro si è lasciato sfuggire il loro piano, e Jabura va su tutte le furie. Kumadori prova a togliersi la vita per rimediare, ma il suo stesso Tekkai lo ferma.',
      en: 'In the Tower of Justice, [[spandam|Spandam]] looks forward to having all of CP9 together for the first time in five years, but first he scolds Jabra, Kumadori and Fukurou: their last mission killed more people than it should have. It turns out that Fukurou let their plan slip, which sends Jabra into a rage. Kumadori tries to take his own life to make amends, but his own Tekkai stops him.',
    },
  },
}

/** The night the Water Seven agents unmask: Kaku's, Kalifa's and Blueno's. */
const THE_MASKS_COME_OFF: Dated<Story> = {
  episode: 244,
  chapter: 346,
  value: {
    title: { it: 'Giù le maschere', en: 'The masks come off' },
    body: {
      it: 'La notte dell’assalto al quartier generale della Galley-La, un uomo con una maschera da orso abbatte [[tilestone|Tilestone]] con un solo pugno, e una figura mascherata armata di frusta si sbarazza di [[peepley-lulu|Peepley Lulu]]. Due uomini mascherati si presentano a [[paulie|Pauly]] come agenti del CP9 e lo riducono a terra, ma lui gli dice che i progetti che ha in mano sono falsi. Quando [[monkey-d-luffy|Rufy]] sfonda il muro, lo bloccano a terra e lo legano insieme a Pauly. Poi, nella camera da letto di Iceburg, gli agenti si tolgono la maschera: sono [[rob-lucci|Lucci]], Kaku e Califa della Galley-La, e il barista Blueno. Mentre Kaku gli tiene il polso, Lucci ragiona ad alta voce: Cutty Flam, che è stato allievo insieme a Iceburg, è vivo, e a Water Seven si chiama [[franky|Franky]]. Il battito di Iceburg gli dà ragione.',
      en: 'On the night Galley-La’s headquarters is attacked, a man in a bear mask fells [[tilestone|Tilestone]] with a single punch, and a masked figure with a whip makes short work of [[peepley-lulu|Peepley Lulu]]. Two masked men introduce themselves to [[paulie|Paulie]] as agents of CP9 and beat him down, but he tells them that the blueprints in his hands are fakes. When [[monkey-d-luffy|Luffy]] crashes through the wall, they pin him down and tie him up with Paulie. Then, in Iceburg’s bedroom, the agents take off their masks: they are [[rob-lucci|Lucci]], Kaku and Kalifa of Galley-La, and Blueno the barkeeper. While Kaku keeps a finger on Iceburg’s pulse, Lucci reasons aloud: Cutty Flam, who was once an apprentice alongside Iceburg, is alive, and in Water Seven he goes by [[franky|Franky]]. Iceburg’s pulse proves him right.',
    },
  },
}

/** CP9 together in the Tower of Justice: every agent's but Lucci's. */
const TOGETHER_AGAIN: Dated<Story> = {
  episode: 271,
  chapter: 385,
  value: {
    title: { it: 'Di nuovo insieme', en: 'Together again' },
    body: {
      it: 'Nella Torre della Giustizia, gli agenti tornati da Water Seven ritrovano Jabura, Kumadori e Fukuro, e per la prima volta da cinque anni il CP9 è al completo. Fukuro misura la forza di ognuno in doriki: [[rob-lucci|Lucci]] arriva a 4000, e Kaku supera Jabura. Prima che gli agenti vadano nelle loro stanze, [[spandam|Spandam]] consegna a Kaku e Califa un frutto del diavolo ciascuno, senza sapere che poteri diano. Jabura cerca di convincerli a non mangiarli; Fukuro dice che ha solo paura che Kaku diventi più forte di lui, e Kumadori aggiunge che l’invidia macchia il buon nome di un uomo. Kaku e Califa li mangiano lo stesso, e li trovano disgustosi.',
      en: 'In the Tower of Justice, the agents back from Water Seven meet Jabra, Kumadori and Fukurou again, and for the first time in five years CP9 is complete. Fukurou measures everyone’s strength in doriki: [[rob-lucci|Lucci]] has 4,000, and Kaku ranks above Jabra. Before the agents go to their rooms, [[spandam|Spandam]] hands Kaku and Kalifa a Devil Fruit each, with no idea what powers they give. Jabra tries to talk them out of eating them; Fukurou says he is only afraid Kaku will grow stronger than him, and Kumadori adds that envy stains a man’s good name. Kaku and Kalifa eat them anyway, and find them disgusting.',
    },
  },
}

/** Freed from their cuffs at Egghead: Lucci's and Kaku's. */
const A_TRUCE_IN_CUFFS: Dated<Story> = {
  episode: 1109,
  chapter: 1076,
  value: {
    title: { it: 'Una tregua in manette', en: 'A truce in cuffs' },
    body: {
      it: 'Lucci e Kaku dormono in manette di agalmatolite nella sala di controllo del laboratorio, sorvegliati da [[roronoa-zoro|Zoro]] e [[monkey-d-luffy|Rufy]]. Quando [[s-bear|S-Bear]] e [[s-hawk|S-Hawk]] irrompono e sparano su di loro, Zoro li protegge, e [[shaka|Shaka]] capisce che uno dei Vegapunk vuole morti tutti quanti. I due agenti si svegliano e propongono una tregua, e Kaku promette che, finita la lotta, si lasceranno ammanettare di nuovo senza opporsi. Quando Lucci rivela a Shaka che la missione è uccidere tutti i Vegapunk, Kaku glielo rimprovera. Shaka consegna lo stesso le chiavi a Rufy. Liberi, Lucci colpisce S-Bear insieme a Rufy e Kaku colpisce S-Hawk insieme a Zoro.',
      en: 'Lucci and Kaku lie asleep in seastone cuffs in the laboratory’s control room, guarded by [[roronoa-zoro|Zoro]] and [[monkey-d-luffy|Luffy]]. When [[s-bear|S-Bear]] and [[s-hawk|S-Hawk]] burst in and open fire on the two of them, Zoro shields them, and [[shaka|Shaka]] realises that one of the Vegapunks wants them all dead. The two agents wake up and propose a truce, and Kaku promises that once it is over they will let themselves be cuffed again without a fight. When Lucci tells Shaka that the mission is to kill every Vegapunk, Kaku scolds him for it. Shaka hands Luffy the keys anyway. Freed, Lucci strikes S-Bear together with Luffy, and Kaku strikes S-Hawk together with Zoro.',
    },
  },
}

/** Vivi held prisoner at the Reverie: Kalifa's, Blueno's, Jabra's, Kumadori's and Fukurou's. */
const THE_PRINCESS_UNDER_GUARD: Dated<Story> = {
  episode: 1119,
  chapter: 1085,
  value: {
    title: { it: 'La principessa sorvegliata', en: 'The princess under guard' },
    body: {
      it: 'Mentre il Reverie volge al termine, [[nefertari-vivi|Bibi]] è tenuta prigioniera e legata in una stanza del castello, sorvegliata da agenti tra cui Califa, Blueno, Jabura, Kumadori e Fukuro. Bibi pretende di essere liberata, ma gli agenti le dicono che sparirà e passerà il resto della vita nelle mani di un Nobile Mondiale. Poi [[wapol|Wapol]] sfonda il muro, Bibi se ne va nascosta nella sua bocca, e quando gli agenti si riprendono dalla sorpresa lei è già scappata.',
      en: 'As the Reverie draws to a close, [[nefertari-vivi|Vivi]] is held prisoner, tied up in a room of the castle and guarded by agents, among them Kalifa, Blueno, Jabra, Kumadori and Fukurou. Vivi demands to be let go, but the agents tell her that she is to disappear and end her days in the hands of a World Noble. Then [[wapol|Wapol]] bursts through the wall, Vivi slips away hidden in his mouth, and by the time the agents get over their surprise she has escaped.',
    },
  },
}

/** T Bone killed for his Cross Guild bounty: T Bone, Tsuru. */
export const FOR_A_BOUNTY = {
  episode: 1116,
  chapter: 1082,
  value: {
    title: { it: 'Per una taglia', en: 'For a bounty' },
    body: {
      it: 'Anni dopo il treno del mare, T-Bone è un viceammiraglio, e sulla sua testa pende una delle taglie che la Cross Guild ha messo sui Marine. Tsuru e [[sengoku|Sengoku]] vengono a sapere che è stato ucciso nel regno di Pepe da uno dei civili che era lì a proteggere: un povero che l’ha fatto per la ricompensa, per sfamare la sua famiglia. I due vecchi Marine restano sgomenti. Lontano da lì, [[buggy|Bagy]] si congratula con l’assassino e gli offre un posto nella Cross Guild.',
      en: 'Years after the sea train, T Bone is a vice admiral, and one of the bounties the Cross Guild has put on Marines hangs over his head. Tsuru and [[sengoku|Sengoku]] learn that he has been killed in the Pepe Kingdom by one of the very civilians he was there to protect: a poor man who did it for the reward, to feed his family. The two old Marines are dismayed. Far away, [[buggy|Buggy]] congratulates the killer and offers him a place in the Cross Guild.',
    },
  },
} satisfies Dated<Story>

/**
 * The dated stories for characters introduced in this saga. Each entry is
 * filed at the first episode by whose end its full account is known.
 */
export const waterSevenChronicles = {
  'franky': [
    {
      episode: 235,
      value: {
        title: {
          it: 'Il capo della Franky Family',
          en: 'The boss of the Franky Family',
        },
        body: {
          it: 'Comanda la Franky Family, una banda di smantellatori di Water Seven che spoglia le navi dei pirati di passaggio. I suoi uomini pestano [[usopp|Usop]] e gli portano via i duecento milioni che serviranno per la nuova nave; lui prende i soldi e va a fare compere, lasciando che la sua famiglia finisca di picchiarlo. Quando [[monkey-d-luffy|Rufy]], Zoro, Sanji e Chopper radono al suolo la Franky House, lui non c’è. Il furto spacca la ciurma: Usop, umiliato, lascia i compagni e sfida il suo capitano per la Going Merry.',
          en: 'He runs the Franky Family, a gang of ship dismantlers in Water Seven who strip passing pirates of whatever they carry. His men beat [[usopp|Usopp]] and take the two hundred million meant for the new ship; he pockets the money and goes shopping, leaving his family to finish the beating. When [[monkey-d-luffy|Luffy]], Zoro, Sanji and Chopper flatten the Franky House, he is not there. The theft splits the crew: Usopp, humiliated, leaves his companions and challenges his captain for the Going Merry.',
        },
      },
    },
    {
      episode: 250,
      value: {
        title: {
          it: 'Il treno che porta via Tom',
          en: 'The train that takes Tom',
        },
        body: {
          it: 'Otto anni prima era Cutty Flam, l’apprendista di [[tom|Tom]] insieme a [[iceburg|Iceburg]], e costruiva navi da guerra per cacciare i Re del Mare. [[spandam|Spandam]] le usa per assalire una nave del tribunale e dare la colpa al cantiere di Tom. Quando il ragazzo rinnega le proprie navi, Tom lo colpisce: chi le costruisce non le abbandona mai. Poi il maestro confessa una colpa vecchia, la nave di [[gold-roger|Gold Roger]], e si consegna per salvare i suoi allievi. Franky spacca la faccia a Spandam con un fucile e si piazza sui binari davanti al treno marino, che gli passa sopra.',
          en: 'Eight years earlier he was Cutty Flam, [[tom|Tom]]’s apprentice beside [[iceburg|Iceburg]], building warships to hunt Sea Kings. [[spandam|Spandam]] uses those ships to attack a judicial vessel and pins the raid on Tom’s yard. When the boy disowns his own ships, Tom punches him: a builder never denies what he has built. Then the master confesses an old crime, the ship of [[gold-roger|Gold Roger]], and gives himself up to spare his apprentices. Franky smashes Spandam’s face with a rifle and plants himself on the tracks in front of the Sea Train, which runs him down.',
        },
      },
    },
    {
      episode: 284,
      value: {
        title: { it: 'I progetti bruciano', en: 'The blueprints burn' },
        body: {
          it: 'Nella Torre della Giustizia di Enies Lobby, dopo aver visto [[monkey-d-luffy|Rufy]] dichiarare guerra al Governo per una sola compagna, Franky tira fuori dal proprio corpo quello che [[spandam|Spandam]] cerca da anni: i progetti dell’arma antica Pluton. Water Seven li custodiva per il giorno in cui qualcuno avesse costretto [[nico-robin|Nico Robin]] a risvegliare l’originale. Ora dice di aver giudicato male quella donna, e brucia i fogli davanti al Cipher Pol: scommette tutto sui pirati. Spandam lo spinge nell’abisso, ma il Rocketman di [[kokoro|Kokoro]] raccoglie lui e i Cappello di Paglia al volo.',
          en: 'At the Tower of Justice in Enies Lobby, after watching [[monkey-d-luffy|Luffy]] declare war on the Government for a single crewmate, Franky pulls out of his own body the thing [[spandam|Spandam]] has hunted for years: the blueprints of the ancient weapon Pluton. Water Seven kept them for the day someone forced [[nico-robin|Nico Robin]] to wake the original. Now he says he misjudged that woman, and he burns the sheets in front of the Cipher Pol: he is betting everything on the pirates. Spandam shoves him into the abyss, but [[kokoro|Kokoro]]’s Rocketman catches him and the Straw Hats in mid-air.',
        },
      },
    },
    {
      episode: 289,
      value: {
        title: {
          it: 'Succo di verdura, tè, poi cola',
          en: 'Vegetable juice, tea, then cola',
        },
        body: {
          it: 'Nella Torre della Giustizia cerca una cucina per fare il pieno di cola, ma [[fukurou|Fukuro]] gli sbarra la strada, e senza carburante il suo Strong Hammer non gli fa niente. Quando la lotta sfonda il muro della cucina, chiede a [[tony-tony-chopper|Chopper]], che ancora non l’ha perdonato per [[usopp|Usop]], di lanciargli bottiglie dal frigorifero. Arriva succo di verdura, e diventa un tipo fresco e salutista; arriva tè, e diventa un contadino pacato. Al terzo giro è cola: Franky si ricarica, spedisce Fukuro oltre tre muri e, dopo una lotta sopra le acque, lo pianta al suolo con un Coup de Vent.',
          en: 'In the Tower of Justice he looks for a kitchen to fill up on cola, but [[fukurou|Fukurou]] bars his way, and without fuel his Strong Hammer does nothing to him. When the fight crashes into the kitchen, he asks [[tony-tony-chopper|Chopper]], who has not yet forgiven him over [[usopp|Usopp]], to throw him bottles from the fridge. Vegetable juice comes, and he turns into a fresh health nut; tea comes, and he becomes a mellow farmer. The third round is cola: Franky recharges, sends Fukurou through three walls and, after a struggle above the water, slams him into the ground with a Coup de Vent.',
        },
      },
    },
    {
      episode: 312,
      value: {
        title: { it: 'Il funerale della Merry', en: 'The Merry’s funeral' },
        body: {
          it: 'Sulla Going Merry che si allontana da Enies Lobby, Franky ricorda quello che [[usopp|Usop]] gli aveva raccontato a Water Seven: una figura vista riparare la nave di notte. Era un Klabautermann, dice, lo spirito di una nave che vuole navigare ancora un po’. Poi arriva [[iceburg|Iceburg]] con una nave della Galley-La, e la Merry si spezza in due: la chiglia ha ceduto, come aveva detto [[kaku|Kaku]]. [[monkey-d-luffy|Rufy]] le dà fuoco perché non affondi da sola, e dalle fiamme la nave parla, ringrazia e chiede scusa. Nessuno riesce a trattenere le lacrime, e nemmeno Franky, che della ciurma non fa nemmeno parte.',
          en: 'On the Going Merry sailing away from Enies Lobby, Franky remembers what [[usopp|Usopp]] told him in Water Seven: a figure seen repairing the ship at night. It was a Klabautermann, he says, the spirit of a ship that wants to sail a little longer. Then [[iceburg|Iceburg]] arrives on a Galley-La ship, and the Merry splits in two: her keel has given way, just as [[kaku|Kaku]] said. [[monkey-d-luffy|Luffy]] sets her alight so she will not sink alone, and from the flames the ship speaks, thanks them and apologises. Nobody can hold back the tears, not even Franky, who is not even one of the crew.',
        },
      },
    },
    {
      episode: 322,
      value: {
        title: {
          it: 'Un carpentiere in mutande',
          en: 'A shipwright in swim briefs',
        },
        body: {
          it: 'Per una settimana costruisce con [[iceburg|Iceburg]] la nuova nave dei Cappello di Paglia, una brigantina con la testa di leone, e la consegna senza farsi vedere. Quando esce la sua prima taglia, quarantaquattro milioni, [[zambai|Zanbai]] e la Franky Family gli rubano le mutande e lo inseguono nudo per la città fino allo Scrap Island, dove [[monkey-d-luffy|Rufy]] gliele tiene in ostaggio. [[nico-robin|Nico Robin]] lo stringe dove fa più male, Iceburg gli dice di perdonarsi per Tom e di tornare a sognare. Franky piange, saluta la sua famiglia e sale a bordo come carpentiere.',
          en: 'For a week he builds the Straw Hats’ new ship with [[iceburg|Iceburg]], a brig sloop with a lion’s head, and hands it over without showing his face. When his first bounty comes out, forty-four million, [[zambai|Zambai]] and the Franky Family steal his swim briefs and chase him naked across the city to Scrap Island, where [[monkey-d-luffy|Luffy]] holds them hostage. [[nico-robin|Nico Robin]] squeezes him where it hurts most, Iceburg tells him to forgive himself for Tom and start dreaming again. Franky weeps, says goodbye to his family and climbs aboard as the crew’s shipwright.',
        },
      },
    },
    {
      episode: 381,
      value: {
        title: {
          it: 'Una tomba di terra del West Blue',
          en: 'A grave of West Blue soil',
        },
        body: {
          it: 'Due giorni dopo che [[brook|Brook]] si è unito alla ciurma, Franky costruisce con [[usopp|Usop]] una tomba per i Pirati di Rumbar, la ciurma di cinquant’anni fa che Brook ha portato con sé solo nei ricordi. La usano perché la Thousand Sunny non basterebbe a contenere quei resti, e perché la terra di Thriller Bark viene proprio dal West Blue in cui la ciurma era nata. Brook li ringrazia: i suoi compagni hanno finalmente un posto dove riposare. Poco dopo Franky ripara anche il timone e le vele della vecchia nave di Brook, perché chi è rimasto intrappolato qui possa finalmente tornare a casa.',
          en: 'Two days after [[brook|Brook]] joins the crew, Franky and [[usopp|Usopp]] build a grave for the Rumbar Pirates, the fifty-year-old crew Brook has carried with him only in memory. They use it because the Thousand Sunny could never hold those remains, and because the soil of Thriller Bark comes from the very West Blue the crew was born in. Brook thanks them: his comrades finally have somewhere to rest. Shortly after, Franky also repairs the rudder and sails of Brook’s old ship, so whoever has been trapped here can finally sail home.',
        },
      },
    },
    {
      episode: 418,
      value: {
        title: { it: 'Un ballo nella neve', en: 'A dance in the snow' },
        body: {
          it: 'Scagliato via da [[bartholomew-kuma|Orso]], Franky atterra su un’isola coperta di neve. Un cane cyborg lo scambia per una preda e lo attacca, ma quando il fumo si dirada Franky non ha un graffio. I padroni del cane, un vecchio e suo nipote, gli offrono dei vestiti pesanti per il freddo. Franky li rifiuta e finisce per insegnare a tutti e tre il suo ballo.',
          en: 'Sent flying by [[bartholomew-kuma|Kuma]], Franky lands on a snow-covered island. A cyborg dog takes him for prey and attacks him, but when the smoke clears he does not have a scratch. The dog’s owners, an old man and his grandson, offer him warm clothes against the cold. Franky turns them down and ends up teaching all three of them his dance.',
        },
      },
    },
    {
      episode: 514,
      value: {
        title: {
          it: 'La belva in fiamme di Baldimore',
          en: 'The burning beast of Baldimore',
        },
        body: {
          it: 'Scagliato da [[bartholomew-kuma|Orso]] su un’isola di neve, cerca una nave per tornare dai compagni e sfonda il laboratorio abbandonato di uno scienziato del Governo. Un pulsante con un teschio gli sembra una bandiera pirata: è l’autodistruzione, e l’esplosione gli strappa via la pelle artificiale. Legge sul giornale il messaggio nascosto di [[monkey-d-luffy|Rufy]] e capisce che ha due anni. Sotto le macerie trova un secondo laboratorio pieno di progetti di armi e decide di restare a studiarli, per fare della nave della ciurma la nave dei sogni. Un tappeto di tigre gli prende fuoco addosso e i Marines lo scambiano per un mostro.',
          en: 'Flung by [[bartholomew-kuma|Kuma]] onto a snowbound island, he hunts for a ship to rejoin his crew and breaks into the abandoned laboratory of a Government scientist. A button with a skull on it looks like a pirate flag to him: it is the self-destruct switch, and the blast burns his artificial skin away. He reads [[monkey-d-luffy|Luffy]]’s hidden message in the newspaper and understands he has two years. Under the rubble he finds a second laboratory full of weapon blueprints and stays to study them, to make the crew’s ship the ship of dreams. A tiger rug catches fire on his back and the Marines take him for a monster.',
        },
      },
    },
    {
      episode: 519,
      value: {
        title: {
          it: 'Un corpo nuovo con le spalle da frigorifero',
          en: 'A new body with fridge-wide shoulders',
        },
        body: {
          it: "[[nico-robin|Robin]] raggiunge la Thousand Sunny, rivestita per l'immersione, e trova ad aspettarla un Franky che non assomiglia più a quello che ricordava. Due anni da solo su un'isola di neve, tra le macerie di un laboratorio del Governo, gli hanno cambiato il corpo: spalle larghe come un frigorifero, braccia più spesse, piastre nuove sotto la pelle sintetica. Lui si gira, si mette in posa, le spiega dove trovare gli altri mentre lei osserva ogni giuntura con la curiosità di un'archeologa. Franky ride, orgoglioso della propria opera più che vanitoso, e le chiede se non trova che il nuovo modello sia decisamente più figo del vecchio.",
          en: "[[nico-robin|Robin]] reaches the Thousand Sunny, coated and ready for the dive, and finds a Franky who no longer looks like the one she remembers. Two years alone on a snowbound island, picking through a Government laboratory's wreckage, have rebuilt his body: shoulders as wide as a fridge, thicker arms, new plating under the synthetic skin. He turns, strikes a pose, tells her where to find the others while she studies every joint with an archaeologist's curiosity. Franky laughs, proud of his own work rather than vain about it, and asks if she does not think the new model is a lot cooler than the old one.",
        },
      },
    },
    {
      episode: 535,
      chapter: 616,
      value: {
        title: { it: 'Il fratello di Tom', en: "Tom's brother" },
        body: {
          it: 'Nella Foresta Marina, accanto alla Thousand Sunny, un tritone enorme si offre di rivestire la nave e dice di chiamarsi [[den|Den]]. È il fratello minore di [[tom|Tom]]. Franky resta spiazzato: Den non somiglia per niente a Tom. Den gli spiega come si trasmettono i caratteri fra uomini-pesce e sirene, poi gli chiede se per caso un suo antenato fosse un robot. Franky ribatte che è umano, solo modificato. Den sa già di lui e di [[iceburg|Iceburg]] dalle lettere di [[kokoro|Kokoro]]. Più in là, Franky nota [[jinbe|Jinbe]] seduto davanti a una tomba.',
          en: 'In the Sea Forest, beside the Thousand Sunny, a huge merman offers to coat the ship and gives his name as [[den|Den]]. He is [[tom|Tom]]’s younger brother. Franky is thrown: Den looks nothing like Tom. Den explains how traits pass down among fish-men and merfolk, then asks whether one of Franky’s ancestors happened to be a robot. Franky answers that he is human, just modified. Den already knows about him and [[iceburg|Iceburg]] from [[kokoro|Kokoro]]’s letters. Some way off, Franky notices [[jinbe|Jinbe]] sitting in front of a grave.',
        },
      },
    },
    {
      episode: 566,
      value: {
        title: {
          it: 'Generale Franky contro Ikaros',
          en: 'General Franky against Ikaros',
        },
        body: {
          it: "Nella piazza in rivolta, [[ikaros-much|Ikaros Muhhi]] sta per infilzare [[nami|Nami]] con una delle sue lance quando un pugno enorme lo scaraventa via: è il Generale Franky, il robot gigante che Franky ha assemblato dai suoi due veicoli, già usato altrove in battaglia e ora rivolto contro di lui. Ikaros si rialza, sputa lame d'inchiostro e si moltiplica in cloni, convinto che un calamaro abbia comunque una spina dorsale. Quando tira fuori dai capelli la lancia che dice capace di trapassare persino una montagna sottomarina, Franky non lo lascia nemmeno provare: unisce le mani come per un Coup de Vent e scarica il nuovo Franky Radical Beam, lasciandolo carbonizzato a terra mentre [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] guardano a bocca aperta.",
          en: 'In the plaza mid-riot, [[ikaros-much|Ikaros Much]] is about to skewer [[nami|Nami]] with one of his spears when an enormous fist sends him flying: it is General Franky, the giant robot Franky assembled from his two vehicles, already used elsewhere in the fighting and now turned on him. Ikaros gets back up, spits ink blades and multiplies into clones, insisting a squid still has a backbone. When he pulls the spear out of his own hair, claiming it can pierce an undersea mountain, Franky does not even let him try: he cups his hands and fires the new Franky Radical Beam, leaving him blackened on the ground while [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] watch with stars in their eyes.',
        },
      },
    },
    OFF_THE_SUNNY,
    OUT_OF_THE_CELL,
    PH_CAGE,
    OUT_OF_THE_CAGE,
    {
      episode: 621,
      value: {
        title: {
          it: 'Il generale contro i due dal cielo',
          en: 'The general against the pair from the sky',
        },
        body: {
          it: 'Un uomo e la donna che porta con sé arrivano in volo per riprendersi [[caesar-clown|Caesar Clown]], e Franky li affronta dentro il robot gigante che si è costruito: [[baby-5|Baby 5]], che trasforma il proprio corpo in qualunque arma serva, fatta roteare su una catena e scagliata da [[buffalo|Buffalo]]. Il missile di lei stende il robot e sfonda la poppa della cisterna sotto di esso. Franky si rialza, riconosce ai due il merito dell’unica cosa che ha bucato la sua corazza, dice loro che sono una mantide che attacca una corazzata, poi tira Baby 5 a sé per la catena e scarica su entrambi il cannone della nave, portato a terra.',
          en: 'A man and the woman he carries fly in to take [[caesar-clown|Caesar Clown]] back, and Franky meets them inside the giant robot he built for himself: [[baby-5|Baby 5]], who turns her own body into whatever weapon is wanted, spun on a chain and thrown by [[buffalo|Buffalo]]. Her missile knocks the robot flat and wrecks the stern of the tanker under it. Franky gets back up, gives them credit for the one thing that got through his armour, tells them they are a praying mantis attacking a warship, then hauls Baby 5 in by the chain and fires the ship’s own cannon, brought ashore, into both of them.',
        },
      },
    },
    {
      episode: 716,
      value: {
        title: { it: 'Il duello più virile', en: 'The manliest fight' },
        body: {
          it: 'Alla fabbrica [[senor-pink|Senor Pink]] accetta di combattere come Franky vuole: nessuno dei due schiva. I nani contano trenta colpi incassati da ciascuno. Senor Pink lo trascina su una torre e lo pianta a testa in giù nel terreno, proprio sul punto debole della sua schiena; Franky esce dal cratere e chiude il conto. L’uomo vestito da neonato lo fa per una moglie che tornò a sorridere solo quando lui si mise quei vestiti, e alla fine Franky gli asciuga le lacrime dalla faccia e gli offre da bere, un giorno.',
          en: 'At the factory [[senor-pink|Señor Pink]] agrees to fight it the way Franky wants it fought: neither man dodges. The dwarves count thirty blows taken by each of them. Señor Pink drags him up a tower and drives him head first into the ground, on the weak part of his back; Franky climbs out of the crater and settles it. The man dressed as a baby does it for a wife who smiled again only once he put those clothes on, and when it is over Franky wipes his opponent’s tears away and offers him a drink some day.',
        },
      },
    },
    {
      episode: 1042,
      value: {
        title: {
          it: 'Il generale contro il dinosauro',
          en: 'The general against the dinosaur',
        },
        body: {
          it: 'A Onigashima Franky combatte dentro il General Franky, il robot montato dai suoi due veicoli, contro [[sasaki|Sasaki]], uno dei comandanti di [[kaido|Kaido]], che si trasforma in un dinosauro corazzato con una gorgiera che gira come un’elica. I Gifters passati dalla parte di [[tama|O-Tama]] gli tolgono di torno i soldati, ma la carica volante del nemico fa vacillare il robot. Franky lo afferra per il corno e lo schianta contro il muro, poi punta il solo punto tenero che ha trovato: il ventre. Sasaki incassa un colpo di cannone e carica ancora, e il Franky Radical Beam lo passa da parte a parte.',
          en: 'On Onigashima Franky fights inside the General Franky, the robot assembled from his two vehicles, against [[sasaki|Sasaki]], one of [[kaido|Kaido]]’s commanders, who turns into an armoured dinosaur with a frill that spins like a propeller. Gifters who have switched sides for [[tama|Tama]] clear the soldiers away for him, but the enemy’s flying charge rocks the robot. Franky grabs him by the horn and slams him into the wall, then aims for the one soft spot he has found: the belly. Sasaki takes a cannon shot and charges again, and the Franky Radical Beam goes straight through him.',
        },
      },
    },
    {
      episode: 1068,
      chapter: 1041,
      value: {
        title: { it: 'Un braccio oltre il bordo', en: 'An arm over the edge' },
        body: {
          it: 'Dopo che [[roronoa-zoro|Zoro]] ha battuto [[king|King]], Franky lo cerca per il castello in fiamme di Onigashima. Al piano di sotto [[tony-tony-chopper|Chopper]] teme già che la medicina presa per restare in piedi gli farà pagare il doppio. Zoro è steso sul bordo dell’isola, perde sangue, e nel delirio vede un mietitore alzare la falce su di lui. Poi un’esplosione scuote tutta l’isola, la roccia sotto di lui si sgretola e Zoro precipita nel vuoto, sopra il paese di Wano. Franky arriva appena in tempo: il suo braccio scatta, si allunga e si chiude intorno al compagno, e lui lo tira di nuovo sulla terraferma.',
          en: 'After [[roronoa-zoro|Zoro]] beats [[king|King]], Franky goes looking for him through the burning castle on Onigashima. On the floor below, [[tony-tony-chopper|Chopper]] already fears that the medicine Zoro took to keep fighting will make him pay twice over. Zoro lies on the edge of the island, bleeding out, and in his delirium he sees a reaper raise its scythe over him. Then an explosion shakes the whole island, the rock under him crumbles, and Zoro drops into the empty sky above Wano. Franky gets there just in time: his arm shoots out, stretches and closes around his crewmate, and he hauls him back onto solid ground.',
        },
      },
    },
    {
      episode: 1149,
      value: {
        title: {
          it: 'Fra Bonney e la lama',
          en: 'Between Bonney and the blade',
        },
        body: {
          it: 'Sulla costa di Egghead, [[ethanbaron-v-nusjuro|Nusjuro]] vuole la testa di [[jewelry-bonney|Bonney]]. Franky fa per mettersi davanti a lei, ma [[sanji|Sanji]] gli dice di farsi da parte: la proteggerà lui. L’Anziano si trasforma e mette fuori combattimento Sanji, poi cala la spada su Bonney, cresciuta fino a diventare gigante. Franky si lancia e la spinge via dalla traiettoria un istante prima del colpo: il fendente squarcia la nave dei giganti alle loro spalle. Poco dopo Nusjuro lascia perdere quel gruppo e vola verso il Labophase.',
          en: 'On the coast of Egghead, [[ethanbaron-v-nusjuro|Nusjuro]] wants [[jewelry-bonney|Bonney]] dead. Franky moves to stand in front of her, but [[sanji|Sanji]] tells him to step aside: he will protect her himself. The Elder transforms and puts Sanji down, then brings his sword down on Bonney, grown to giant size. Franky throws himself at her and tackles her out of the blade’s path a moment before it lands; the slash tears into the giants’ ship behind them instead. Soon after, Nusjuro gives up on the group and heads for the Labophase.',
        },
      },
    },
  ],
  'kuzan': [
    {
      episode: 227,
      value: {
        title: {
          it: 'Un ammiraglio che dorme in piedi',
          en: 'An admiral asleep on his feet',
        },
        body: {
          it: 'Dietro una roccia di un’isoletta, [[tony-tony-chopper|Chopper]] sveglia un uomo altissimo che dorme in piedi, e [[nico-robin|Robin]] impallidisce: è Aokiji, uno dei tre ammiragli della Marina. Sbadiglia, chiama il suo motto giustizia pigra e congela il mare in una strada per alcuni naufraghi che lo avevano visto pedalarci sopra in bicicletta, Re del Mare compreso. Poi dice a [[monkey-d-luffy|Rufy]] che è tale e quale a suo nonno, avverte la ciurma che ogni gruppo di Robin è stato spazzato via tranne lei, e si ricompone dal ghiaccio quando lei lo manda in pezzi. Congela il pugno di Rufy, il braccio di [[roronoa-zoro|Zoro]], la gamba di [[sanji|Sanji]] e infine Robin, in un abbraccio.',
          en: 'Behind a rock on a small island, [[tony-tony-chopper|Chopper]] wakes a very tall man sleeping on his feet, and [[nico-robin|Robin]] goes white: he is Aokiji, one of the Marines’ three admirals. He yawns, calls his motto lazy justice, and freezes the sea into a road for some castaways who had seen him cycle across it, a Sea King included. Then he tells [[monkey-d-luffy|Luffy]] he is just like his grandfather, warns the crew that every group Robin joined was wiped out except her, and pulls himself back together from the ice when she shatters him. He freezes Luffy’s fist, [[roronoa-zoro|Zoro]]’s arm, [[sanji|Sanji]]’s leg, and finally Robin, whole, in a hug.',
        },
      },
    },
    {
      episode: 228,
      value: {
        title: { it: 'Un debito per Crocodile', en: 'A debt for Crocodile' },
        body: {
          it: 'Prova a schiacciare [[nico-robin|Robin]] congelata, ma [[monkey-d-luffy|Rufy]] la fa scivolare verso [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] e li rimanda alla nave: questo scontro è uno contro uno. Rufy lo calcia in aria e tenta il Gomu Gomu no Storm; l’ammiraglio si scompone, si richiude attorno a lui e lo lascia a terra, un blocco di ghiaccio. Solo allora capisce il trucco: affrontandolo da solo, il ragazzo ha dato tempo ai compagni. Lo risparmia, per il debito della sconfitta di [[crocodile|Crocodile]], borbotta che il messaggio di [[smoker|Smoker]] era una stupidaggine e se ne va in bicicletta, notando che i pirati puntano verso Water Seven.',
          en: 'He tries to stamp on the frozen [[nico-robin|Robin]], but [[monkey-d-luffy|Luffy]] slides her to [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] and sends them to the ship: this fight is one against one. Luffy kicks him into the air and tries a Gomu Gomu no Storm; the admiral comes apart, closes around him and leaves him on the ground, a block of ice. Only then does he see the trick: by facing him alone, the boy bought his crew time. He spares him, a debt for beating [[crocodile|Crocodile]], mutters that [[smoker|Smoker]]’s message was something stupid, and pedals away, noting that the pirates are heading for Water 7.',
        },
      },
    },
    {
      episode: 278,
      value: {
        title: {
          it: 'Vent’anni prima, a Ohara',
          en: 'Twenty years earlier, at Ohara',
        },
        body: {
          it: 'Vent’anni prima era il viceammiraglio Kuzan, uno degli ufficiali del Buster Call su Ohara. Combatte contro Sauro, l’uomo che cerca di portare via dall’isola la piccola [[nico-robin|Robin]], ma quando un altro viceammiraglio affonda la nave carica di civili in fuga, le parole di Sauro e quel massacro gli fanno cambiare idea. Congela Sauro, poi apre sul mare una strada di ghiaccio per la zattera della bambina, avvertendola che non è suo alleato: se mai diventerà una minaccia, sarà il primo a prenderla. Nel presente, [[spandam|Spandam]] si è già vantato di dovere a lui la soffiata su Robin diretta a Water Seven e il permesso di usare il Buster Call.',
          en: 'Twenty years earlier he was Vice Admiral Kuzan, an officer of the Buster Call on Ohara. He fights Saul, who is trying to get the young [[nico-robin|Robin]] away, but when another vice admiral sinks the ship full of fleeing civilians, Saul’s words and that massacre change his mind. He freezes Saul, then lays a road of ice across the sea for the girl’s raft, warning her he is not her ally: if she becomes a threat, he will be the first to catch her. In the present, [[spandam|Spandam]] has boasted of owing him the tip that Robin was heading for Water 7 and the right to call a Buster Call.',
        },
      },
    },
    {
      episode: 315,
      value: {
        title: { it: 'Un albero dove fermarsi', en: 'A tree to call home' },
        body: {
          it: 'Mentre la città festeggia i Cappello di Paglia, parla a [[nico-robin|Robin]] attraverso un muro. Perché non è scappata, come fa da vent’anni? Non può più, risponde lei, non ora che ha degli amici. Allora lui racconta: Sauro era un suo caro amico, e l’unica cosa che gli concesse fu metterla in salvo, così da allora l’ha tenuta d’occhio. Prima di Water Seven l’aveva giudicata troppo pericolosa; nessuno immaginava che qualcuno avrebbe battuto il CP9 e un Buster Call per lei. Ha trovato un albero dove fermarsi? Lei dice di sì. Le augura di vivere con fermezza e lascia solo una X di ghiaccio.',
          en: 'While the city celebrates the Straw Hats, he speaks to [[nico-robin|Robin]] through a wall. Why didn’t she run, as she has for twenty years? She can’t anymore, she says, not now that she has friends. So he tells her: Saul was a close friend, and the one thing he granted him was to see her safe, so he has watched her since. Before Water 7 he had judged her too dangerous; no one imagined anybody would beat CP9 and a Buster Call for her. Has she found a tree to call home? She says yes. He tells her to live with resolve and leaves only an X of ice.',
        },
      },
    },
    {
      episode: 462,
      value: {
        title: {
          it: 'Il mare fermato a Marineford',
          en: 'The sea stopped at Marineford',
        },
        body: {
          it: 'Il mare davanti a Marineford si ritira, poi torna sotto forma di onde gigantesche sollevate dai terremoti di [[edward-newgate|Barbabianca]], abbastanza alte da sommergere il quartier generale della Marina. Aokiji salta giù dal suo posto sotto il patibolo e le congela con l’Ice Age. Scaglia frecce di ghiaccio contro il vecchio pirata, che le spazza via e lo manda in pezzi con un colpo; mentre cade a frammenti verso la baia, l’ammiraglio congela anche quella, e ogni nave che vi galleggia resta bloccata. I pirati prendono il ghiaccio come una strada e caricano, e la guerra per [[portgas-d-ace|Ace]] comincia.',
          en: 'The sea off Marineford draws back, then returns as giant waves raised by [[edward-newgate|Whitebeard]]’s quakes, tall enough to drown the Marines’ headquarters. Aokiji leaps down from his seat below the scaffold and freezes them solid with Ice Age. He hurls arrows of ice at the old pirate, who swats them aside and shatters him with a blow; falling in pieces toward the bay, the admiral freezes that too, and every ship in it is locked in place. The pirates take the ice as a road and charge across it, and the war for [[portgas-d-ace|Ace]] begins.',
        },
      },
    },
    {
      episode: 625,
      value: {
        title: { it: 'Quell’uomo è mio amico', en: 'That man is my friend' },
        body: {
          it: 'A Punk Hazard [[donquixote-doflamingo|Do Flamingo]] sta per finire [[smoker|Smoker]] quando Kuzan, che non è più un marine, gli chiede di farsi da parte: quell’uomo è suo amico. Do Flamingo colpisce lo stesso e finisce nel ghiaccio; si libera perché il gelo non gli ha raggiunto il cuore, gli chiede per cosa stia davvero adesso e se ne va con [[buffalo|Buffalo]] e [[baby-5|Baby 5]]. A Smoker Kuzan confessa di non essersi mai fidato del tutto del Governo Mondiale e di poter fare di più fuori dalla Marina, nega legami con la malavita, gli dice di far sorvegliare Do Flamingo e mandare gli ammiragli, e chiede al G-5 di tacere.',
          en: 'At Punk Hazard, [[donquixote-doflamingo|Doflamingo]] is about to finish off [[smoker|Smoker]] when Kuzan, no longer a Marine, asks him to step aside: that man is his friend. Doflamingo strikes anyway and ends up in ice; he breaks free because the cold never reached his heart, asks what Kuzan really stands for now and leaves with [[buffalo|Buffalo]] and [[baby-5|Baby 5]]. To Smoker, Kuzan admits he never fully trusted the World Government and can do more outside the Marines, denies any ties to the underworld, tells him to have Doflamingo watched and the admirals sent, and asks the G-5 men to keep his visit quiet.',
        },
      },
    },
    {
      episode: 1122,
      value: {
        title: { it: 'L’allievo e il maestro', en: 'Pupil against master' },
        body: {
          it: 'Passato sotto la bandiera di [[marshall-d-teach|Barbanera]] dopo aver perso il duello per il posto di Grand’Ammiraglio, a Hachinosu affronta l’uomo che lo ha formato. Trent’anni prima aveva chiesto a [[monkey-d-garp|Garp]] di allenarlo, e insieme prendevano a pugni le prue di navi da guerra in disarmo; poi Ohara gli svuotò la fede nella giustizia della Marina. Garp gli si lamentava di un figlio rivoluzionario e di un nipote pirata; Kuzan gli dice che ha il talento di crescere nemici. Il duello li lascia esausti. Garp spacca il terreno per tenerlo lontano e lascia salpare i suoi; quando il vecchio resta solo, Kuzan lo congela da capo a piedi.',
          en: 'Sailing under [[marshall-d-teach|Blackbeard]]’s flag since losing the duel for Fleet Admiral, at Hachinosu he faces the man who made him. Thirty years earlier he had asked [[monkey-d-garp|Garp]] to train him, and together they punched the bows of scrapped battleships; then Ohara drained his faith in the Marines’ justice. Garp used to complain to him of a revolutionary son and a pirate grandson; Kuzan says he has a gift for raising enemies. Their duel leaves both spent. Garp cracks the ground to keep him back and lets his men sail away; once the old man stands alone, Kuzan freezes him from head to toe.',
        },
      },
    },
  ],
  'monkey-d-garp': [
    {
      episode: 313,
      value: {
        title: {
          it: 'Un pugno attraverso il muro',
          en: 'A fist through the wall',
        },
        body: {
          it: 'Due giorni dopo Enies Lobby, una nave della Marina con una testa di bulldog a prua arriva a Water Seven, e chi la vede si riempie di paura: sa chi la comanda. È il viceammiraglio Garp, l’uomo che si dice abbia inseguito [[gold-roger|Gold Roger]] per tutti i mari. Non bussa. Sfonda con un pugno il muro della stanza dove i Cappello di Paglia si riprendono e punta dritto su [[monkey-d-luffy|Rufy]], che dorme. Il colpo lo sveglia e, corpo di gomma o no, gli fa male. Tutti restano di sasso, e poi Rufy alza lo sguardo sul vecchio marine e lo chiama nonno.',
          en: 'Two days after Enies Lobby, a Marine ship with a bulldog’s head at the prow arrives at Water 7, and everyone who sees it fills with dread: they know who commands it. It is Vice Admiral Garp, the man said to have chased [[gold-roger|Gold Roger]] across every sea. He doesn’t knock. He punches straight through the wall of the room where the Straw Hats are recovering and goes for the sleeping [[monkey-d-luffy|Luffy]]. The blow wakes him and, rubber body or not, it hurts. Everyone stands frozen, and then Luffy looks up at the old Marine and calls him Grandpa.',
        },
      },
    },
    {
      episode: 324,
      value: {
        title: {
          it: 'Una palla di cannone troppo grande',
          en: 'A cannonball far too big',
        },
        body: {
          it: 'Poco contento dell’ordine di [[sengoku|Sengoku]] di sterminare i Cappello di Paglia, ma con l’ammiraglio [[kuzan|Aokiji]] a bordo, Garp si scusa col nipote al megafono: gli aveva promesso di lasciarlo partire. Poi afferra le palle di cannone e le scaglia col braccio nudo, più forte di qualunque cannone, mentre [[monkey-d-luffy|Rufy]] le respinge una dopo l’altra. Quando il nipote lo saluta, Garp tira fuori una palla di cannone assurdamente enorme e la lancia contro la Thousand Sunny, proprio mentre la nave accende il Coup de Burst e salta in cielo. Perfino Aokiji resta sorpreso. Garp, quasi compiaciuto, scoppia a ridere: niente male, Rufy.',
          en: 'Unhappy with [[sengoku|Sengoku]]’s order to wipe out the Straw Hats, but with Admiral [[kuzan|Aokiji]] aboard, Garp apologises to his grandson through a megaphone: he had promised to let him leave. Then he grabs the cannonballs and pitches them with his bare arm, harder than any cannon, while [[monkey-d-luffy|Luffy]] knocks them back one after another. When his grandson calls out goodbye, Garp brings out an absurdly enormous cannonball and swings it at the Thousand Sunny, just as the ship fires its Coup de Burst and leaps into the sky. Even Aokiji is surprised. Garp, almost pleased, bursts out laughing: not bad, Luffy.',
        },
      },
    },
    {
      episode: 422,
      value: {
        title: { it: 'Una visita in cella', en: 'A visit to the cell' },
        body: {
          it: 'A Impel Down, la prigione sottomarina, Garp scende fino alla cella dove [[portgas-d-ace|Ace]] aspetta l’esecuzione. Ace preferirebbe morire subito; Garp gli risponde che la sua morte non fermerà [[edward-newgate|Barbabianca]]. Poi il vecchio marine parla delle ultime imprese di [[monkey-d-luffy|Rufy]] con un orgoglio che non si sforza di nascondere, brontola che i due hanno nelle vene il sangue di un criminale di prima grandezza e si lamenta che nessuno dei due sia diventato marine come voleva lui. Ace risponde che il suo unico padre è Barbabianca: è lui che si è preso cura di lui quando era fuori controllo.',
          en: 'At Impel Down, the undersea prison, Garp comes down to the cell where [[portgas-d-ace|Ace]] awaits his execution. Ace would rather die now; Garp answers that his death won’t stop [[edward-newgate|Whitebeard]]. Then the old Marine talks about [[monkey-d-luffy|Luffy]]’s latest exploits with a pride he makes no effort to hide, grumbles that the two of them carry the blood of a world-class criminal, and complains that neither became a Marine as he wanted. Ace replies that Whitebeard is his only father: he is the one who took care of him when he had gone wild.',
        },
      },
    },
    {
      episode: 480,
      value: {
        title: { it: 'Il pugno che non cade', en: 'The fist that won’t land' },
        body: {
          it: 'Sul ponte che [[inazuma|Inazuma]] ha ritagliato fino al patibolo, Garp si pianta davanti a [[monkey-d-luffy|Rufy]]: per salvare [[portgas-d-ace|Ace]] dovrà prima uccidere suo nonno. Correndogli incontro, Rufy ricorda gli allenamenti del vecchio, le scimmie e il gorilla, il calcio preso per aver detto che sarebbe diventato il Re dei Pirati, il ritorno a casa sulla schiena di Garp. Garp urla che ormai lo considera un nemico e carica il pugno. Rufy, in Gear Second, lo colpisce controvoglia. Ma l’affetto per il ragazzo arriva prima: Garp manca il bersaglio, e il colpo di Rufy lo scaraventa a terra a testa in giù.',
          en: 'On the bridge [[inazuma|Inazuma]] has cut up to the scaffold, Garp plants himself in front of [[monkey-d-luffy|Luffy]]: to save [[portgas-d-ace|Ace]], he will first have to kill his grandfather. Running at him, Luffy remembers the old man’s training, the monkeys and the gorilla, the kick he got for saying he would be Pirate King, the ride home on Garp’s back. Garp shouts that he now considers him an enemy and draws back his fist. Luffy, in Gear Second, swings at him unwillingly. But his love for the boy gets there first: Garp misses, and Luffy’s blow sends him crashing head first to the ground.',
        },
      },
    },
    {
      episode: 1114,
      chapter: 1081,
      value: {
        title: { it: 'Galaxy Impact', en: 'Galaxy Impact' },
        body: {
          it: 'Quando [[koby|Kobi]] viene rapito dalla ciurma di [[marshall-d-teach|Barbanera]], Garp salpa per Hachinosu con una squadra scelta e [[tashigi|Tashigi]] al suo fianco. Con un pugno lancia la propria nave in aria e ci atterra sopra l’isola. A Kobi, convinto di non meritare di essere salvato, dice il contrario: è il futuro della Marina. Poi il vecchio concentra tutto in un solo pugno, il Galaxy Impact, e rade al suolo la città attorno a sé insieme ai cacciatori di taglie che la riempivano. Ma mentre Kobi sta per fuggire, a sbarrargli la strada si presenta [[kuzan|Kuzan]], un tempo ammiraglio della Marina, che chiude nel ghiaccio la ragazza accanto a lui.',
          en: 'When [[koby|Koby]] is taken by [[marshall-d-teach|Blackbeard]]’s crew, Garp sails for Hachinosu with a hand-picked squad and [[tashigi|Tashigi]] at his side. With one punch he launches his own ship into the air and rides it down onto the island. Koby, sure he isn’t worth rescuing, is told otherwise: he is the future of the Marines. Then the old man pours everything into a single fist, Galaxy Impact, and flattens the town around him along with the bounty hunters who filled it. But as Koby is about to escape, [[kuzan|Kuzan]], once an admiral of the Marines, steps into the way and seals the girl beside him in ice.',
        },
      },
    },
    {
      episode: 1122,
      value: {
        title: {
          it: 'Il futuro della Marina',
          en: 'The future of the Marines',
        },
        body: {
          it: 'Trafitto da [[shiryu|Shiryu]] per fare scudo a [[koby|Kobi]] e sfinito dallo scontro con il suo vecchio allievo, Garp ha ancora un colpo da dare. Mentre [[avalo-pizarro|Pizarro]] alza una mano di roccia sopra la nave in fuga, Garp dà gli ordini ai suoi e spacca in due con un pugno il teschio di pietra di Hachinosu, mentre Kobi frantuma la mano. I marine esultano; Garp ordina di partire senza di lui. Il suo ultimo messaggio ai ragazzi che si allontanano è che sono loro il futuro della Marina. Poi [[kuzan|Kuzan]] lo raggiunge e lo imprigiona nel ghiaccio.',
          en: 'Run through by [[shiryu|Shiryu]] while shielding [[koby|Koby]] and worn down by the fight with his old pupil, Garp still has one blow left. As [[avalo-pizarro|Pizarro]] raises a hand of rock over the escaping ship, Garp gives his men their orders and splits Hachinosu’s stone skull in two with a punch, while Koby smashes the hand. The Marines cheer; Garp orders them to leave without him. His last message to the young ones sailing away is that they are the future of the Marines. Then [[kuzan|Kuzan]] reaches him and locks him in ice.',
        },
      },
    },
  ],
  'paulie': [
    {
      episode: 232,
      chapter: 327,
      value: {
        title: { it: 'Debiti di gioco', en: 'Gambling debts' },
        body: {
          it: 'Pauly cerca di scappare con le valigie dei Cappello di Paglia, ma [[rob-lucci|Lucci]] lo ferma. Ammette di avere debiti di gioco e chiede a [[monkey-d-luffy|Rufy]] una parte del denaro. Poi protesta per i vestiti di [[nami|Nami]] e [[kalifa|Califa]], che considera indecenti.',
          en: 'Paulie tries to escape with the Straw Hats’ suitcases, but [[rob-lucci|Lucci]] stops him. He admits to having gambling debts and asks [[monkey-d-luffy|Luffy]] for a share of the money. Then he objects to [[nami|Nami]] and [[kalifa|Kalifa]]’s clothes, which he considers indecent.',
        },
      },
    },
  ],
  'rob-lucci': [
    {
      episode: 230,
      value: {
        title: {
          it: 'Il nome che la folla grida',
          en: 'The name the crowd chants',
        },
        body: {
          it: 'Una ciurma pirata si rifiuta di pagare le riparazioni della propria nave, e i carpentieri della Galley-La la mettono al tappeto senza fatica, finendo il lavoro a colpi di cannone. Quando [[monkey-d-luffy|Rufy]], [[nami|Nami]] e [[usopp|Usop]] risalgono con l’ascensore fino all’isola dei cantieri, trovano una folla che acclama i carpentieri. Tra loro c’è Lucci, con un piccione posato addosso. Un abitante spiega ai pirati che la Galley-La è l’orgoglio di Water Seven. Per ora Lucci è soltanto questo: un operaio famoso, applaudito da tutti.',
          en: 'A pirate crew refuses to pay for the repairs to their ship, and the Galley-La shipwrights knock them flat without effort, finishing the job with a cannon. When [[monkey-d-luffy|Luffy]], [[nami|Nami]] and [[usopp|Usopp]] ride the lift up to the shipbuilding island, they find a crowd cheering the shipwrights. Among them is Lucci, with a pigeon perched on him. A local explains to the pirates that Galley-La is the pride of Water 7. For now, that is all Lucci is: a famous workman, applauded by everyone.',
        },
      },
    },
    {
      episode: 232,
      chapter: 327,
      value: {
        title: { it: 'Rob Lucci', en: 'Rob Lucci' },
        body: {
          it: 'Il piccione sulla spalla di Lucci presenta se stesso e il suo padrone ai Cappello di Paglia: il carpentiere si chiama Rob Lucci. [[nami|Nami]] capisce che Lucci è un ventriloquo e parla attraverso il piccione. Iceburg lo indica come uno dei capisquadra del Dock 1.',
          en: 'The pigeon on Lucci’s shoulder introduces himself and his master to the Straw Hats: the shipwright is named Rob Lucci. [[nami|Nami]] realises that Lucci is a ventriloquist who speaks through the bird. Iceburg identifies him as one of the Dock One foremen.',
        },
      },
    },
    {
      episode: 246,
      value: {
        title: { it: 'Via la maschera', en: 'The mask comes off' },
        body: {
          it: 'Nella notte dell’assalto alla Galley-La, l’uomo con la maschera da toro si scopre: è Lucci, e i corpi trovati al suo posto erano di altri. Con [[kaku|Kaku]], [[kalifa|Califa]] e [[blueno|Blueno]] spiega a [[iceburg|Iceburg]] di appartenere al CP9, un’unità che ufficialmente non esiste e ha licenza di uccidere. Dal polso di Iceburg capisce che i progetti veri li ha [[franky|Franky]]. Abbatte [[paulie|Pauly]], che lo credeva un amico, poi si trasforma davanti a tutti in un leopardo umano: taglia in due l’edificio in fiamme, scaglia [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]] in mare e lascia Iceburg e Pauly legati nel fuoco.',
          en: 'On the night of the attack on Galley-La, the man in the bull mask takes it off: he is Lucci, and the bodies found in his place were someone else’s. With [[kaku|Kaku]], [[kalifa|Kalifa]] and [[blueno|Blueno]] he tells [[iceburg|Iceburg]] they belong to CP9, a unit that officially does not exist and is licensed to kill. From Iceburg’s pulse he works out that [[franky|Franky]] holds the real blueprints. He cuts down [[paulie|Paulie]], who thought him a friend, then turns into a half-leopard in front of everyone: he slices the burning building in two, hurls [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]] into the sea and leaves Iceburg and Paulie tied up in the fire.',
        },
      },
    },
    {
      episode: 294,
      value: {
        title: { it: 'Dietro la porta di legno', en: 'Behind the wooden door' },
        body: {
          it: 'Nel passaggio sotto il mare che porta alle Porte della Giustizia, Lucci fa da scorta a [[spandam|Spandam]] e trascina [[nico-robin|Robin]] per un braccio. Sapeva che [[chimney|Chimney]] e il suo coniglio li seguivano, ma non li ha fermati: nessuno gliel’aveva ordinato. Quando il grido di [[monkey-d-luffy|Rufy]] rimbomba nel tunnel, sorride, manda avanti Spandam con la prigioniera e aspetta. Rufy sfonda una porta di legno e se lo trova davanti. Lucci ammette di stimare la strada che ha fatto fin lì, poi comincia la rivincita: si scambiano colpi in un magazzino che finisce distrutto, senza che nessuno dei due riesca a sfondare.',
          en: 'In the undersea passage leading to the Gates of Justice, Lucci escorts [[spandam|Spandam]] and drags [[nico-robin|Robin]] along by the arm. He knew [[chimney|Chimney]] and her rabbit were following them, but did not stop them: nobody had ordered him to. When [[monkey-d-luffy|Luffy]]’s shout echoes down the tunnel, he smiles, sends Spandam ahead with the prisoner and waits. Luffy breaks through a wooden door and finds him standing there. Lucci admits he respects how far Luffy has come, then the rematch begins: they trade blows in a storage room that ends up wrecked, and neither of them breaks through.',
        },
      },
    },
    {
      episode: 309,
      value: {
        title: {
          it: 'Rokuogan, poi Jet Gatling',
          en: 'Rokuogan, then Jet Gatling',
        },
        body: {
          it: 'Sulla prima torre del Ponte dell’Esitazione, Lucci colpisce [[monkey-d-luffy|Rufy]] con il Rokuogan, il suo attacco più forte, e lo lascia a terra nel suo sangue. Quando [[usopp|Usop]] si toglie la maschera e comincia a provocarlo, Lucci gli si avvia contro: con Rufy ha finito, e ora vuole uccidere tutti gli altri. Ma Rufy si rialza. Lucci lo blocca con la coda e gli scarica addosso il Rokuogan alla massima potenza, poi si volta convinto di aver chiuso. Rufy è ancora in piedi. Con la Gear Second gli rovescia addosso un Jet Gatling che sfonda il suo Tekkai e lo scaraventa oltre un muro, svenuto.',
          en: 'On the first tower of the Bridge of Hesitation, Lucci hits [[monkey-d-luffy|Luffy]] with Rokuogan, his strongest attack, and leaves him lying in his own blood. When [[usopp|Usopp]] pulls off his mask and starts taunting him, Lucci walks towards him: he is done with Luffy, and now means to kill all the others. But Luffy gets back up. Lucci pins him with his tail and unloads Rokuogan at full power, then turns away sure it is over. Luffy is still standing. In Gear Second he unleashes a Jet Gatling that smashes through his Tekkai and throws him through a wall, unconscious.',
        },
      },
    },
    {
      episode: 1101,
      chapter: 1070,
      value: {
        title: { it: 'Il leopardo risvegliato', en: 'The awakened leopard' },
        body: {
          it: 'Mandato con il CP0 a uccidere [[vegapunk|Vegapunk]], Lucci si vede negare l’ingresso a Egghead, abbandona la nave e fa trasportare i suoi uomini dal potere di [[s-bear|S-Bear]]. [[atlas|Atlas]] lo attacca e lui la abbatte con un solo Rokuogan in faccia. Poi gli compare davanti [[monkey-d-luffy|Rufy]]. [[sakazuki|Sakazuki]] gli ha ordinato di aspettare [[borsalino|Kizaru]], [[kaku|Kaku]] e [[stussy|Stussy]] lo sconsigliano, ma Lucci combatte lo stesso, e lo fa nella sua forma risvegliata. Rufy lo mette al tappeto. Lucci però si rialza. [[sentomaru|Sentomaru]], che lui ha ferito, perde i sensi, e il comando dei Seraphim passa al CP0, mentre i Cappello di Paglia si chiudono nel Labophase.',
          en: 'Sent with CP0 to kill [[vegapunk|Vegapunk]], Lucci is refused entry to Egghead, abandons his ship and has his men carried inland by [[s-bear|S-Bear]]’s power. [[atlas|Atlas]] attacks him and he drops her with a single Rokuogan to the face. Then [[monkey-d-luffy|Luffy]] appears in front of him. [[sakazuki|Sakazuki]] has ordered him to wait for [[borsalino|Kizaru]], [[kaku|Kaku]] and [[stussy|Stussy]] advise against it, but Lucci fights anyway, and does it in his awakened form. Luffy knocks him down. Lucci gets back up, though. [[sentomaru|Sentomaru]], whom he has wounded, passes out, and command of the Seraphim goes to CP0, while the Straw Hats shut themselves inside the Labophase.',
        },
      },
    },
    {
      episode: 1105,
      chapter: 1073,
      value: {
        title: { it: 'Addormentato', en: 'Put to sleep' },
        body: {
          it: 'Al laboratorio di Egghead [[stussy|Stussy]] ha appena addormentato [[kaku|Kaku]]: è la spia di [[vegapunk|Vegapunk]] nel CP0. Lucci la attacca subito. Lei schiva, gli toglie i poteri con un rossetto che contiene agalmatolite e lo morde: si addormenta anche lui. Quando [[edison|Edison]] ferma i Seraphim che Lucci aveva mandato contro il laboratorio, Stussy chiude i due agenti in manette di agalmatolite.',
          en: 'At Egghead’s laboratory [[stussy|Stussy]] has just put [[kaku|Kaku]] to sleep: she is [[vegapunk|Vegapunk]]’s spy in CP0. Lucci attacks her at once. She dodges, uses a lipstick with seastone in it to take away his powers, and bites him; he falls asleep too. Once [[edison|Edison]] has stopped the Seraphim that Lucci sent against the laboratory, Stussy locks the two agents in seastone cuffs.',
        },
      },
    },
    A_TRUCE_IN_CUFFS,
    {
      episode: 1145,
      value: {
        title: {
          it: 'Tre ferite sul petto',
          en: 'Three wounds across the chest',
        },
        body: {
          it: 'Mentre i Cinque Astri di Saggezza sbarcano su Egghead, [[sanji|Sanji]] chiama [[roronoa-zoro|Zoro]] un peso morto per non aver ancora chiuso lo scontro, e Zoro risponde colpendo Lucci con un fendente che gli apre tre ferite sul petto. Lucci sputa sangue, cade, prova a rialzarsi; [[jinbe|Jinbe]] gli dice che è finita e lo respinge con un colpo di karate che lo riporta alla forma umana. Poi arriva [[marcus-mars|Mars]]. Lucci gli dice dove si trova [[york|York]] e da quale uscita stanno fuggendo i pirati, e lo prega di salvare [[kaku|Kaku]]. Mars risponde che gli insetti, a volte, finiscono schiacciati comunque.',
          en: 'As the Five Elders land on Egghead, [[sanji|Sanji]] calls [[roronoa-zoro|Zoro]] deadweight for not having finished his fight yet, and Zoro answers by striking Lucci with a slash that opens three wounds across his chest. Lucci coughs blood, falls, tries to rise; [[jinbe|Jinbe]] tells him it is over and drives him back with a karate strike that forces him into human form. Then [[marcus-mars|Mars]] arrives. Lucci tells him where [[york|York]] is and which exit the pirates are fleeing by, and begs him to save [[kaku|Kaku]]. Mars answers that insects sometimes get squashed anyway.',
        },
      },
    },
  ],
  'tonjit': [
    {
      episode: 207,
      value: {
        title: { it: 'Dieci anni sui trampoli', en: 'Ten years on stilts' },
        body: {
          it: 'Su Long Ring Long Land, dove ogni animale è stirato per il lungo, [[monkey-d-luffy|Rufy]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] trovano due canne di bambù così alte che la cima non si vede. Le canne si muovono e urtano Rufy, che tutto eccitato ne spezza una, e dal cielo precipita un vecchio. Si chiama Tonjit. Ha costruito i trampoli più alti del mondo, spiega, e solo in cima ha scoperto di soffrire di vertigini: da dieci anni non riusciva più a scendere. Quaggiù, aggiunge, sulla prateria sconfinata si vive così tranquilli che tutto finisce per allungarsi.',
          en: 'On Long Ring Long Land, where every animal is stretched out lengthwise, [[monkey-d-luffy|Luffy]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] come across two bamboo poles so tall their tops are out of sight. The poles start to move and knock into Luffy, who breaks one in his excitement, and an old man comes tumbling down out of the sky. His name is Tonjit. He built the tallest stilts in the world, he explains, found out at the top that he was afraid of heights, and has not managed to climb down for ten years. Down here, he adds, life on the endless grass is so relaxed that everything ends up growing long.',
        },
      },
    },
    {
      episode: 208,
      value: {
        title: { it: 'Una rete per Shelly', en: 'A net for Shelly' },
        body: {
          it: 'A casa sua Tonjit racconta a [[monkey-d-luffy|Rufy]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] di appartenere a una tribù di nomadi: l’isola è un anello, la marea la divide in dieci isole e ogni tre anni la tribù migra dall’una all’altra. I suoi sono partiti da tempo, ma la cavalla Shelly lo ha aspettato per tutti e dieci gli anni. Lui la monta e galoppa felice, finché una rete non le si stringe intorno alle zampe. È stato [[foxy|Foxy]]. Rufy fa per colpirlo, e Foxy lo sfida invece al Davy Back Fight; Rufy, deciso a vendicare il vecchio e il suo animale, accetta subito.',
          en: 'At his house Tonjit tells [[monkey-d-luffy|Luffy]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] that he belongs to a nomad tribe: the island is a ring, the tide splits it into ten islands, and every three years the tribe moves on from one to the next. His people left long ago, but his mare Shelly waited for him all ten years. He rides her off in joy, until a net snaps shut around her legs. It was [[foxy|Foxy]]. Luffy moves to hit him, and Foxy challenges him to a Davy Back Fight instead; Luffy, set on avenging the old man and his horse, accepts on the spot.',
        },
      },
    },
    {
      episode: 212,
      value: {
        title: { it: 'La prima scelta di Rufy', en: 'Luffy’s first pick' },
        body: {
          it: '[[roronoa-zoro|Zoro]] e [[sanji|Sanji]] vincono il Groggy Ring, e i Cappello di Paglia possono prendersi un uomo di [[foxy|Foxy]] oppure la sua bandiera. [[tony-tony-chopper|Chopper]], perso nella prima prova, aspetta di essere richiamato. [[monkey-d-luffy|Rufy]] invece grida il nome di Shelly. [[nami|Nami]] e [[usopp|Usop]] gli tirano la faccia, ma lui riporta la cavalla a Tonjit e gli dice di averla ripresa alla ciurma di Foxy. Il vecchio lo ringrazia, si preoccupa per come sono conciati Zoro e Sanji e chiede se a Chopper vada bene così. Rufy promette a Chopper che lo riprenderà alla prossima prova.',
          en: '[[roronoa-zoro|Zoro]] and [[sanji|Sanji]] win the Groggy Ring, and the Straw Hats may take one of [[foxy|Foxy]]’s men or his flag. [[tony-tony-chopper|Chopper]], lost in the first round, waits to be called back. [[monkey-d-luffy|Luffy]] shouts Shelly’s name instead. [[nami|Nami]] and [[usopp|Usopp]] pull at his face, but he brings the mare to Tonjit and tells him he has got her back from Foxy’s crew. The old man thanks him, worries over how battered Zoro and Sanji look, and asks whether Chopper is all right with it. Luffy promises Chopper he will win him back in the next round.',
        },
      },
    },
  ],
  'itomimizu': [
    {
      episode: 209,
      chapter: 308,
      value: {
        title: { it: 'Dal dorso di un passero', en: 'From a sparrow’s back' },
        body: {
          it: 'Il Davy Back Fight comincia, e Lombrico, il telecronista dei Pirati di Foxy, annuncia la prima prova in volo sul dorso di Chuchun, un passero gigante. È la Donut Race: un giro dell’isola su barche fatte di tre botti e due remi. I Cappello di Paglia si dividono su tre barche, la ciurma di [[foxy|Foxy]] su sette, e appena dato il via gli avversari provano ogni trucco: botti esplosive, cibo, alcol e ragazze. [[roronoa-zoro|Zoro]] fa saltare due navi nemiche, ma l’esplosione prende anche la sua, e la squadra di Zoro e [[tony-tony-chopper|Chopper]] è squalificata.',
          en: 'The Davy Back Fight begins, and the Foxy Pirates’ announcer, Itomimizu, calls the first round from the back of Chuchun, a huge sparrow. It is the Donut Race: once round the island in boats made of three barrels and two oars. The Straw Hats split into three boats, [[foxy|Foxy]]’s crew into seven, and the moment the race starts the other side tries every trick it has: exploding barrels, food, drink and pretty girls. [[roronoa-zoro|Zoro]] blows two enemy boats apart, but the blast takes his own with them, and his and [[tony-tony-chopper|Chopper]]’s team is out.',
        },
      },
    },
    {
      episode: 212,
      value: {
        title: { it: 'Contro il regolamento', en: 'Against the rules' },
        body: {
          it: 'Nel Groggy Ring Lombrico annuncia che [[roronoa-zoro|Zoro]] e [[sanji|Sanji]] sono finiti, poi deve gridare che si stanno rialzando. Quando [[foxy|Foxy]] ordina un Monster Burger e i Groggy Monsters tirano fuori le armi, dice chiaro e tondo che è contro il regolamento, mentre l’arbitro fa stretching e guarda altrove. Scambia la corsa di Zoro verso Sanji per l’ennesima lite, poi proclama la vittoria dei Cappello di Paglia e spiega il premio: un uomo o la bandiera. Quando la ciurma protesta contro la «strategia delle noccioline» di [[nami|Nami]], è lui a riportare tutti alla domanda: chi sceglierà [[monkey-d-luffy|Rufy]]?',
          en: 'In the Groggy Ring Itomimizu announces that [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] are finished, then has to shout that they are getting up again. When [[foxy|Foxy]] orders a Monster Burger and the Groggy Monsters pull out weapons, he says outright that it is against the rules, while the referee stretches and looks the other way. He takes Zoro’s run at Sanji for one more quarrel, then calls the Straw Hats’ win and explains the prize: a man or the flag. When the crew cries foul at [[nami|Nami]]’s “peanut strategy”, it is he who steers everyone back to the question: whom will [[monkey-d-luffy|Luffy]] pick?',
        },
      },
    },
  ],
  'pickles': [
    {
      episode: 210,
      value: {
        title: { it: 'Tre contro due', en: 'Three against two' },
        body: {
          it: 'La prima prova finisce con [[foxy|Foxy]] che rallenta la barca di [[nami|Nami]] con il suo frutto del diavolo perché vinca [[porche|Polluce]], e il premio è [[tony-tony-chopper|Chopper]]. Siccome i Cappello di Paglia non possono cambiare l’ordine dei concorrenti, per la seconda prova restano solo [[roronoa-zoro|Zoro]] e [[sanji|Sanji]]. Foxy spiega il Groggy Ring: ogni squadra sceglie un giocatore che fa da pallone, e segna chi lo fa passare nell’anello avversario. Poi chiama in campo la sua squadra, i Groggy Monsters: [[hamburg|Hamburg]], Pickles e [[big-pan|Big Pan]]. Tre colossi contro due che non si sopportano.',
          en: 'The first round ends with [[foxy|Foxy]] slowing [[nami|Nami]]’s boat with his devil fruit so that [[porche|Porche]] can win, and the prize is [[tony-tony-chopper|Chopper]]. Since the Straw Hats cannot change their line-up, only [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] are left for the second round. Foxy explains the Groggy Ring: each team makes one player the ball, and scores by getting him through the other side’s ring. Then he calls out his team, the Groggy Monsters: [[hamburg|Hamburg]], Pickles and [[big-pan|Big Pan]]. Three huge men against two who can barely stand each other.',
        },
      },
    },
    {
      episode: 211,
      chapter: 315,
      value: {
        title: { it: 'Il pallone è Sanji', en: 'Sanji is the ball' },
        body: {
          it: 'Nel Groggy Ring i Groggy Monsters scelgono la palla, e Pickles, convinto che gli avversari debbano essere forti se [[foxy|Foxy]] ha mandato in campo proprio loro, al via si getta su [[sanji|Sanji]], che gli salta sopra. Poi spinge via [[roronoa-zoro|Zoro]], riceve Sanji da [[hamburg|Hamburg]] e lo scaglia verso la porta, finché Zoro non lo afferra per una gamba e lo scaraventa contro il suo stesso compagno. I Groggy Monsters tornano in campo carichi di armi, l’arbitro non vede niente, e insieme a [[big-pan|Big Pan]] riducono i due Cappello di Paglia a un passo dalla fine, mentre quei due si rifiutano ancora di collaborare.',
          en: 'In the Groggy Ring the Groggy Monsters choose the ball, and Pickles, reckoning the other side must be strong if [[foxy|Foxy]] sent his team out for them, rushes [[sanji|Sanji]] at the start; Sanji hops right over him. He shoves [[roronoa-zoro|Zoro]] aside, takes Sanji from [[hamburg|Hamburg]] and flings him at the goal, until Zoro grabs him by the leg and hurls him into his own teammate. Then the Groggy Monsters come back loaded with weapons, the referee sees nothing, and with [[big-pan|Big Pan]] they beat the two Straw Hats to within an inch of their lives, while the pair still refuse to work together.',
        },
      },
    },
    {
      episode: 212,
      chapter: 315,
      value: {
        title: {
          it: 'Un Monster Burger mal riuscito',
          en: 'A Monster Burger gone wrong',
        },
        body: {
          it: '[[roronoa-zoro|Zoro]] e [[sanji|Sanji]] si rialzano, e [[foxy|Foxy]] ordina un Monster Burger. Pickles sfodera le spade e avanza roteando. Sanji calcia [[hamburg|Hamburg]] in aria, e [[big-pan|Big Pan]], che non sente Pickles supplicarlo di fermarsi, lo schiaccia fra le sue padelle. Pickles carica Sanji, ma Zoro lo solleva e lo lancia, e la rotazione gli porta le lame dritte sul petto di Big Pan. Quando prova a sbarrare la strada a Zoro, Sanji lo spedisce con un calcio addosso all’arbitro, e i Cappello di Paglia segnano.',
          en: '[[roronoa-zoro|Zoro]] and [[sanji|Sanji]] get back up, and [[foxy|Foxy]] orders a Monster Burger. Pickles draws his swords and comes on spinning. Sanji kicks [[hamburg|Hamburg]] into the air, and [[big-pan|Big Pan]], who cannot hear Pickles begging him to stop, crushes him between his pans. Pickles charges Sanji, but Zoro picks him up and throws him, and the spin carries his blades straight across Big Pan’s chest. When he tries to block Zoro’s run, Sanji kicks him into the referee, and the Straw Hats score.',
        },
      },
    },
  ],
  'big-pan': [
    {
      episode: 210,
      value: {
        title: { it: 'Il più grosso di tutti', en: 'The biggest of them all' },
        body: {
          it: 'Con il suo frutto del diavolo [[foxy|Foxy]] rallenta la barca di [[nami|Nami]] a un passo dal traguardo, [[porche|Polluce]] vince la prima prova e i Pirati di Foxy si prendono [[tony-tony-chopper|Chopper]]. Per la seconda, il Groggy Ring, ai Cappello di Paglia restano solo [[roronoa-zoro|Zoro]] e [[sanji|Sanji]], perché l’ordine dei concorrenti non si può cambiare. Foxy spiega che ogni squadra ha un giocatore che fa da pallone, da spingere nell’anello avversario, e presenta i suoi Groggy Monsters: [[hamburg|Hamburg]], [[pickles|Pickles]] e Big Pan, il più grande dei tre, che sovrasta perfino i compagni.',
          en: 'With his devil fruit [[foxy|Foxy]] slows [[nami|Nami]]’s boat just short of the finish, [[porche|Porche]] wins the first round, and the Foxy Pirates take [[tony-tony-chopper|Chopper]]. For the second, the Groggy Ring, the Straw Hats have only [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] left, since the order of players cannot be changed. Foxy explains that each team has one player who serves as the ball, to be forced through the other side’s ring, and presents his Groggy Monsters: [[hamburg|Hamburg]], [[pickles|Pickles]] and Big Pan, the largest of the three, who towers even over his teammates.',
        },
      },
    },
    {
      episode: 211,
      value: {
        title: { it: 'Pelle di cobite', en: 'Loach skin' },
        body: {
          it: 'Come sempre, i Groggy Monsters scelgono Big Pan come pallone. Quando [[sanji|Sanji]] gli salta addosso per colpirlo, i piedi gli scivolano via: [[itomimizu|Lombrico]] spiega che Big Pan è un wotan, per metà gigante e per metà uomo-pesce cobite, e ha la pelle viscida. Big Pan rispedisce Sanji verso [[hamburg|Hamburg]] e la porta. Più tardi, mentre l’arbitro guarda altrove, prova a schiacciare i due Cappello di Paglia con delle armi ai piedi, e quando anche [[pickles|Pickles]] e Hamburg tornano armati, i tre li pestano fino a lasciarli quasi senza sensi.',
          en: 'As always, the Groggy Monsters make Big Pan their ball. When [[sanji|Sanji]] leaps in to kick him, his feet slide straight off: [[itomimizu|Itomimizu]] explains that Big Pan is a wotan, half giant and half loach fish-man, and his skin is slippery. Big Pan bats Sanji back towards [[hamburg|Hamburg]] and the goal. Later, while the referee looks the other way, he tries to stamp the two Straw Hats flat with weapons strapped to his feet, and once [[pickles|Pickles]] and Hamburg come back armed too, the three of them pound the pair until they can barely stay conscious.',
        },
      },
    },
    {
      episode: 212,
      value: {
        title: { it: 'Di testa nella porta', en: 'Head first into the goal' },
        body: {
          it: 'Quando [[foxy|Foxy]] ordina un Monster Burger, Big Pan sbatte l’una contro l’altra due padelle giganti, pronto a schiacciare quello che i compagni gli manderanno. [[sanji|Sanji]] gli manda [[hamburg|Hamburg]], e Big Pan, che non sente le grida di [[pickles|Pickles]], appiattisce il suo stesso capo. Poi Pickles, lanciato da [[roronoa-zoro|Zoro]], lo taglia di traverso sul petto. Big Pan barcolla, svenuto, ma un calcio di Sanji alla schiena lo tiene in piedi; Sanji lancia Zoro, che lo afferra per la bocca e gli infila la testa nella porta. I Groggy Monsters hanno perso.',
          en: 'When [[foxy|Foxy]] orders a Monster Burger, Big Pan claps two giant pans together, ready to crush whatever his teammates send him. What [[sanji|Sanji]] sends him is [[hamburg|Hamburg]], and Big Pan, not hearing [[pickles|Pickles]] shout, flattens his own leader. Then Pickles, thrown spinning by [[roronoa-zoro|Zoro]], slashes him across the chest. Big Pan sways, out cold, but a kick in the back from Sanji keeps him standing; Sanji launches Zoro, who grabs him by the mouth and drives his head into the goal. The Groggy Monsters have lost.',
        },
      },
    },
  ],
  'yokozuna': [
    {
      episode: 229,
      value: {
        title: {
          it: 'Una rana contro il treno',
          en: 'A frog against the train',
        },
        body: {
          it: '[[roronoa-zoro|Zoro]] avvista una rana gigante che nuota a stile libero, e [[monkey-d-luffy|Rufy]] fa virare la Going Merry per inseguirla e mangiarsela. Si accendono luci, suonano campane, e sul mare arriva di corsa un treno che manca la nave di un soffio. La rana resta sul binario e viene travolta. Una bambina della stazione lì vicino spiega che si chiama Yokozuna e che non morirà: ogni giorno misura la sua forza contro il treno, ed è il guaio più grosso della stazione. Rufy decide che una rana che si impegna tanto non se la mangia.',
          en: '[[roronoa-zoro|Zoro]] spots a giant frog swimming the front crawl, and [[monkey-d-luffy|Luffy]] turns the Going Merry to chase it down for dinner. Lights flash, bells ring, and a train comes racing over the sea and misses the ship by inches. The frog stays on the track and is knocked flat. A girl from the station nearby says he is called Yokozuna and he will not die: he tests his strength against the train every day, and he is the station’s biggest headache. Luffy decides he will not eat a frog that works that hard.',
        },
      },
    },
    {
      episode: 250,
      value: {
        title: { it: 'Al cantiere di Tom', en: 'At Tom’s yard' },
        body: {
          it: 'Anni prima Yokozuna viveva al cantiere dei Tom’s Workers con [[tom|Tom]] e i suoi due apprendisti, [[iceburg|Iceburg]] e [[franky|Franky]], ed era stato Franky a insegnargli lo stile libero. Faceva il tifo per loro mentre costruivano il Puffing Tom, il treno del mare che doveva ridare speranza a Water Seven. Poi [[spandam|Spandam]] addossò al cantiere l’attacco a una nave giudiziaria, Tom si consegnò per salvare i ragazzi, e Yokozuna era lì, accanto a [[kokoro|Kokoro]], quando Franky si piazzò sui binari per fermare il treno che portava via Tom. Franky gli gridò di stare lontano, e il treno travolse Franky.',
          en: 'Years ago Yokozuna lived at the yard of Tom’s Workers with [[tom|Tom]] and his two apprentices, [[iceburg|Iceburg]] and [[franky|Franky]], and it was Franky who taught him the front crawl. He cheered them on while they built the Puffing Tom, the sea train meant to give Water Seven back its hope. Then [[spandam|Spandam]] pinned an attack on a judicial ship on the yard, Tom gave himself up to spare the boys, and Yokozuna was there, beside [[kokoro|Kokoro]], when Franky stood on the rails to stop the train taking Tom away. Franky told him to stay back, and the train ran Franky down.',
        },
      },
    },
    {
      episode: 263,
      value: {
        title: { it: 'Diventare più forte', en: 'To grow stronger' },
        body: {
          it: 'Sul binario del Rocketman [[monkey-d-luffy|Rufy]] grida a una rana gigante di spostarsi, [[kokoro|Kokoro]] riconosce Yokozuna, e lui butta il treno giù dai binari. Rufy lo attacca pretendendo delle scuse e viene respinto. Kokoro chiama la rana: voleva solo proteggerla, ma i pirati non l’hanno rapita. Racconta agli altri che da quando [[tom|Tom]] è stato portato via, otto anni fa, Yokozuna sfida il treno ogni giorno, per diventare così forte da non perdere mai più chi ama. Ora hanno portato via anche [[franky|Franky]]. Yokozuna risponde con un grido di sì, e Rufy gli sale in groppa.',
          en: 'On the Rocketman’s track [[monkey-d-luffy|Luffy]] shouts at a giant frog to get out of the way, [[kokoro|Kokoro]] recognises Yokozuna, and he knocks the train clean off the rails. Luffy goes for him demanding an apology and gets thrown back. Kokoro calls the frog over: he only wanted to protect her, but the pirates have not kidnapped her. She tells the others that since [[tom|Tom]] was taken away eight years ago, Yokozuna has challenged the sea train every day, to grow strong enough never to lose anyone he loves again. Now [[franky|Franky]] has been taken too. Yokozuna roars his yes, and Luffy climbs on his back.',
        },
      },
    },
    {
      episode: 274,
      value: {
        title: { it: 'Davanti al tribunale', en: 'In front of the courthouse' },
        body: {
          it: 'A Enies Lobby, quando [[roronoa-zoro|Zoro]] ha aperto un varco nel portone del tribunale, Yokozuna resta sulla soglia con la Franky Family per coprire le spalle ai Cappello di Paglia. Ferma a forza di braccia una delle enormi palle di ferro dei giurati, e i Marines non riescono a credere che sia una rana a sbarrargli la strada. Ma i giurati continuano a colpire, e sotto le loro palle di ferro alla fine Yokozuna crolla. Mentre i Marines si raccolgono dietro gli scudi per caricare, arrivano [[oimo-and-kashi|Oimo e Karsee]] a fermarli al posto suo.',
          en: 'At Enies Lobby, once [[roronoa-zoro|Zoro]] has cut a way through the courthouse door, Yokozuna stays at the entrance with the Franky Family to cover the Straw Hats’ backs. He stops one of the jurors’ giant iron balls with sheer strength, and the Marines cannot believe it is a frog keeping them out. But the jurors keep swinging, and under their iron balls Yokozuna finally goes down. As the Marines regroup behind their shields to charge, [[oimo-and-kashi|Oimo and Kashi]] step in and stop them in his place.',
        },
      },
    },
  ],
  'hattori': [
    {
      episode: 232,
      value: {
        title: {
          it: 'Il piccione che parla',
          en: 'The pigeon who does the talking',
        },
        body: {
          it: '[[paulie|Pauly]] prova a filarsela con i soldi che la banda di smantellatori aveva preso a [[usopp|Usop]], e [[rob-lucci|Lucci]] lo riporta al Dock 1. A rimproverarlo, però, è il piccione posato sulla spalla di Lucci, che si scusa con i pirati e spiega che Pauly è pieno di debiti. [[monkey-d-luffy|Rufy]] decide che il vero nemico è l’uccello e gli dice di battersi da solo, se ha qualcosa da dire. Tornato al suo posto, il piccione si presenta: si chiama Hattori, e presenta anche il padrone. [[nami|Nami]] è la prima a capire: Lucci è un ventriloquo, e non dice mai una parola se non attraverso l’uccello.',
          en: '[[paulie|Paulie]] tries to make off with the money the gang of dismantlers took from [[usopp|Usopp]], and [[rob-lucci|Lucci]] brings him back to Dock One. It is the pigeon on Lucci’s shoulder, though, who does the scolding, apologises to the pirates and explains that Paulie is up to his neck in debt. [[monkey-d-luffy|Luffy]] decides the bird is the real enemy and tells it to fight its own battles. Back on his perch, the pigeon introduces himself as Hattori, and his master too. [[nami|Nami]] is the first to see it: Lucci is a ventriloquist, and never says a word except through the bird.',
        },
      },
    },
    {
      episode: 244,
      chapter: 346,
      value: {
        title: { it: 'Soltanto un piccione', en: 'Only a pigeon' },
        body: {
          it: 'Nella notte dell’assalto alla Galley-La, un piccione entra nella stanza di [[iceburg|Iceburg]] e si posa sulla spalla dell’uomo con la maschera da toro. È Hattori, e l’uomo si toglie la maschera: è [[rob-lucci|Lucci]], che adesso parla con la propria voce. Con [[kaku|Kaku]], [[kalifa|Califa]] e [[blueno|Blueno]] accanto, spiega a Iceburg di appartenere al CP9, un’unità del Governo che ufficialmente non esiste e ha licenza di uccidere. L’uccello che prima chiedeva scusa al posto suo resta sulla sua spalla, in silenzio. Da questo momento Hattori è soltanto un piccione.',
          en: 'On the night of the attack on Galley-La, a pigeon flies into [[iceburg|Iceburg]]’s room and lands on the shoulder of the man in the bull mask. It is Hattori, and the man takes off his mask: he is [[rob-lucci|Lucci]], and now he speaks in his own voice. With [[kaku|Kaku]], [[kalifa|Kalifa]] and [[blueno|Blueno]] beside him, he tells Iceburg they belong to CP9, a government unit that officially does not exist and is licensed to kill. The bird who used to apologise for him stays on his shoulder and says nothing. From now on, Hattori is simply a pigeon.',
        },
      },
    },
    {
      episode: 309,
      value: {
        title: { it: 'Di nuovo dal padrone', en: 'Back to his master' },
        body: {
          it: 'Durante lo scontro tra [[rob-lucci|Lucci]] e [[monkey-d-luffy|Rufy]] sulla torre, Hattori lascia la spalla del padrone e si tiene alla larga. Lucci colpisce con tutto quello che ha, il Rokuogan alla massima potenza, e Rufy si rialza lo stesso; con la Gear Second gli rovescia addosso un Jet Gatling che lo scaraventa oltre un muro. Mentre Lucci giace svenuto, il piccione vola giù e gli si posa sulla schiena ferita, e intanto i Marine annunciano a tutta l’isola che Lucci è stato sconfitto. Per anni, a Water Seven, ha parlato al posto suo; adesso gli resta accanto e basta.',
          en: 'During [[rob-lucci|Lucci]]’s fight with [[monkey-d-luffy|Luffy]] on the tower, Hattori leaves his master’s shoulder and keeps out of the way. Lucci hits with everything he has, Rokuogan at full power, and Luffy gets back up anyway; in Gear Second he unleashes a Jet Gatling that throws Lucci through a wall. As Lucci lies unconscious, the pigeon flies down and lands on his wounded back, while the Marines announce to the whole island that Lucci has been beaten. For years in Water Seven he did the talking for him; now he simply stays beside him.',
        },
      },
    },
  ],
  'peepley-lulu': [
    {
      episode: 233,
      value: {
        title: { it: 'L’uomo dal naso lungo', en: 'The long-nosed man' },
        body: {
          it: 'Al Dock 1 [[monkey-d-luffy|Rufy]] e [[nami|Nami]] insistono ancora che la Going Merry si possa salvare, quando arrivano dei funzionari del Governo a cercare [[iceburg|Iceburg]], e Lulu chiede il permesso di cacciarli. Poi i due aprono le valigie che portava [[usopp|Usop]] e ne trovano due vuote: spariti duecento milioni. A Lulu torna in mente una cosa. Rientrando al cantiere ha incrociato la stessa banda di smantellatori che aveva derubato Usop, mentre si portava via un uomo dal naso lungo, e l’ha preso per [[kaku|Kaku]]. Era Usop. Rufy corre a riprendersi i soldi, e Nami parte per il covo della banda.',
          en: 'At Dock One, [[monkey-d-luffy|Luffy]] and [[nami|Nami]] are still insisting the Going Merry can be saved when government officials arrive to see [[iceburg|Iceburg]], and Lulu asks leave to chase them off. Then the two open the cases [[usopp|Usopp]] was carrying and find two of them empty: two hundred million gone. That reminds Lulu of something. On his way back to the yard he passed the same gang of dismantlers that robbed Usopp before, carrying off a long-nosed man, and took him for [[kaku|Kaku]]. It was Usopp. Luffy runs off after the money, and Nami sets out for the gang’s hideout.',
        },
      },
    },
    {
      episode: 243,
      chapter: 345,
      value: {
        title: { it: 'La guardia di notte', en: 'The night watch' },
        body: {
          it: 'Quella notte Lulu monta la guardia davanti alla porta di [[iceburg|Iceburg]] con gli altri caposquadra, [[paulie|Pauly]], [[kaku|Kaku]], [[rob-lucci|Lucci]] e [[tilestone|Tilestone]], nel caso lo sparatore torni. Quando arriva voce di un uomo mascherato dentro l’edificio, lui e Tilestone corrono a cercarlo e lasciano Kaku e Lucci alla porta. Fuori, una figura mascherata in divisa da soldato gli sbarra la strada, lo mette a terra senza fatica e spicca un salto nel cielo notturno. Più tardi, quando nella stanza di Iceburg cadono le maschere, il soldato è [[kalifa|Califa]].',
          en: 'That night Lulu keeps watch outside [[iceburg|Iceburg]]’s door with the other foremen, [[paulie|Paulie]], [[kaku|Kaku]], [[rob-lucci|Lucci]] and [[tilestone|Tilestone]], in case the gunman comes back. When word comes that a masked man is inside the building, he and Tilestone rush off to find him, leaving Kaku and Lucci at the door. Outside, a masked figure in a soldier’s uniform stands in his way, beats him down without effort and leaps off into the night sky. Later, when the masks come off in Iceburg’s room, the soldier is [[kalifa|Kalifa]].',
        },
      },
    },
    {
      episode: 256,
      value: {
        title: { it: 'Quattro nomi', en: 'Four names' },
        body: {
          it: 'Lulu e [[tilestone|Tilestone]] sono saliti sul Rocketman di [[kokoro|Kokoro]] al seguito di [[paulie|Pauly]], decisi a vendicare [[iceburg|Iceburg]] su chiunque abbia tentato di ucciderlo. Dicci chi sono i colpevoli, gli chiedono, tanto non ci stupiremo. Pauly fa quattro nomi: [[rob-lucci|Lucci]], [[kaku|Kaku]], [[kalifa|Califa]] e [[blueno|Blueno]]. I due caposquadra restano di sasso, perché davano la colpa a tutt’altri, e Pauly si arrabbia per la loro sorpresa. Poi [[monkey-d-luffy|Rufy]] propone un’alleanza: Galley-La, Franky Family e Cappello di Paglia se le sono date, ma adesso hanno un nemico in comune. Pauly e Zanbai accettano, e il treno si lancia contro la prima onda gigante.',
          en: 'Lulu and [[tilestone|Tilestone]] have climbed aboard [[kokoro|Kokoro]]’s Rocketman behind [[paulie|Paulie]], set on avenging [[iceburg|Iceburg]] on whoever tried to kill him. Tell us who the culprits are, they say, we won’t be shocked. Paulie gives them four names: [[rob-lucci|Lucci]], [[kaku|Kaku]], [[kalifa|Kalifa]] and [[blueno|Blueno]]. The two foremen are floored, because they had been blaming someone else entirely, and Paulie is furious at their surprise. Then [[monkey-d-luffy|Luffy]] offers an alliance: Galley-La, the Franky Family and the Straw Hats have all fought one another, but now they share an enemy. Paulie and Zambai accept, and the train charges at the first great wave.',
        },
      },
    },
  ],
  'corgi': [
    {
      episode: 234,
      value: {
        title: { it: 'Un’altra offerta respinta', en: 'Another offer refused' },
        body: {
          it: 'Mentre [[monkey-d-luffy|Rufy]] e gli altri cercano i soldi rubati a [[usopp|Usop]], un gruppo di funzionari del Governo esce dall’ufficio di [[iceburg|Iceburg]] alla Galley-La. Il loro capo, Coogy, borbotta uscendo che Iceburg «quella cosa» potrebbe proprio averla, anche se nega. Dentro, [[kalifa|Califa]] bussa e chiede perché quell’uomo se ne vada sempre così arrabbiato. Iceburg spiega che il Governo continua a fargli offerte per averla e che lui continua a rifiutare, e lascia capire che ce l’ha davvero. Sulla parete dell’ufficio è appeso l’avviso di taglia di una giovanissima [[nico-robin|Nico Robin]].',
          en: 'While [[monkey-d-luffy|Luffy]] and the others hunt for the money stolen from [[usopp|Usopp]], a group of government officials leaves [[iceburg|Iceburg]]’s office at Galley-La. Their leader, Corgi, grumbles on the way out that Iceburg may well have “it”, for all his denials. Inside, [[kalifa|Kalifa]] knocks and asks why that man always looks so angry when he leaves. Iceburg explains that the government keeps making him offers for “it” and he keeps refusing, and makes it plain that he does have it. On the office wall hangs a wanted poster of a very young [[nico-robin|Nico Robin]].',
        },
      },
    },
    {
      episode: 252,
      value: {
        title: {
          it: 'Una prigioniera per il treno',
          en: 'A prisoner for the train',
        },
        body: {
          it: 'Alla stazione del treno del mare, con la tempesta in arrivo, Coogy prende in consegna [[nico-robin|Nico Robin]] e la fa salire a bordo da due guardie, avvertendola che il CP9 arriverà a momenti. Arrivano con [[rob-lucci|Lucci]] in testa e [[blueno|Blueno]] che si porta dietro [[franky|Franky]] e [[usopp|Usop]], i quali urlano di lasciarli andare finché [[kaku|Kaku]] non zittisce Usop con un pugno. Coogy si complimenta per l’ottimo lavoro. Lucci lo gela: niente è finito finché non arrivano sull’isola. Nascosto lì vicino, [[sanji|Sanji]] guarda il treno partire in anticipo e ci sale di nascosto.',
          en: 'At the sea train station, with the storm closing in, Corgi takes charge of [[nico-robin|Nico Robin]] and has two guards put her aboard, telling her CP9 will be along shortly. They arrive with [[rob-lucci|Lucci]] at their head and [[blueno|Blueno]] carrying [[franky|Franky]] and [[usopp|Usopp]], who shout to be let go until [[kaku|Kaku]] punches Usopp quiet. Corgi congratulates them on a job well done. Lucci cuts him short: nothing is finished until they reach the island. Hidden nearby, [[sanji|Sanji]] watches the train leave early and slips aboard.',
        },
      },
    },
    {
      episode: 262,
      value: {
        title: { it: 'Puzza di pirata', en: 'He smells a pirate' },
        body: {
          it: 'Nella prima carrozza [[nico-robin|Robin]] dice a Coogy che va tutto bene, mentre [[usopp|Usop]], travestito da Sogeking, le sta nascosto sotto il cappotto e fa smorfie alle sue spalle. Coogy pensa di essersi immaginato tutto e fa per andarsene, poi si ferma: sente puzza di pirata. Torna indietro e la annusa da vicino, incurante delle sue proteste sulle buone maniere, finché non nota un paio di gambe. Sogeking salta fuori e gli punta l’arma in faccia. Coogy lo minaccia, si volta e scappa chiamando [[rob-lucci|Lucci]], ma un colpo esplosivo di Sogeking lo stende prima che possa dare l’allarme.',
          en: 'In the front car, [[nico-robin|Robin]] tells Corgi she is fine, while [[usopp|Usopp]], masked as Sogeking, hides under her coat pulling faces behind her. Corgi decides he is imagining things and turns to go, then stops: he can smell a pirate. He comes back and sniffs around her, ignoring her complaints about his manners, until he spots a pair of legs. Sogeking springs out with his weapon in Corgi’s face. Corgi threatens him, turns and runs calling for [[rob-lucci|Lucci]], and an exploding shot from Sogeking knocks him out before he can raise the alarm.',
        },
      },
    },
  ],
  'tilestone': [
    {
      episode: 238,
      value: {
        title: {
          it: 'Troppo forte per un malato',
          en: 'Too loud for a sickroom',
        },
        body: {
          it: 'Quando [[iceburg|Iceburg]] si risveglia dopo la sparatoria, Tilestone irrompe nella stanza urlando di gioia, e [[paulie|Pauly]] lo sbatte subito fuori per il baccano. Dalla porta, sempre urlando, porta la notizia: [[monkey-d-luffy|Rufy]] e [[franky|Franky]] stanno facendo a pezzi il Dock 1. Iceburg ha appena detto che fra i suoi aggressori c’era [[nico-robin|Nico Robin]], e i caposquadra escono convinti che dietro ci siano i Cappello di Paglia. Si gettano tutti su Rufy; quando Franky apre il fuoco su di loro, Tilestone afferra un tronco gigantesco e lo spazza via, e [[kaku|Kaku]] lo schianta a terra.',
          en: 'When [[iceburg|Iceburg]] wakes after the shooting, Tilestone storms into his room shouting for joy, and [[paulie|Paulie]] knocks him straight back out for the noise. From the doorway, still shouting, he brings the news: [[monkey-d-luffy|Luffy]] and [[franky|Franky]] are tearing Dock One apart. Iceburg has just said that one of his attackers was [[nico-robin|Nico Robin]], so the foremen go out convinced the Straw Hats are behind it. They all fall on Luffy; when Franky opens fire on them, Tilestone swings a giant log and bats him away, and [[kaku|Kaku]] slams him into the ground.',
        },
      },
    },
    {
      episode: 243,
      chapter: 345,
      value: {
        title: {
          it: 'Un martello contro il ferro',
          en: 'A hammer against iron',
        },
        body: {
          it: 'Nella notte dell’assalto, alcuni operai avvertono Tilestone che un uomo mascherato è seduto davanti alla stanza di [[iceburg|Iceburg]], e lui corre lì e trova altri compagni a terra. Fra loro, apparentemente abbattuti, ci sono anche [[rob-lucci|Lucci]] e [[kaku|Kaku]]. Fuori di sé, si scaglia con il suo martello gigante contro l’uomo con la maschera da orso. Quello indurisce il corpo e il martello gli si spezza addosso; poi afferra Tilestone per un braccio e lo stende con un pugno solo. Più tardi, quella notte, cadono le maschere: i corpi non erano di Lucci e Kaku, e sotto la maschera da orso c’era [[blueno|Blueno]].',
          en: 'On the night of the attack, shipwrights warn Tilestone that a masked man is sitting outside [[iceburg|Iceburg]]’s room, and he runs there to find more of his workmates lying on the floor. Among them, apparently struck down, are [[rob-lucci|Lucci]] and [[kaku|Kaku]]. Beside himself, he charges the man in the bear mask with his giant mallet. The man hardens his body and the mallet breaks against it; then he takes Tilestone by the arm and knocks him out with a single punch. Later that night the masks come off: the bodies were not Lucci and Kaku at all, and the bear mask hid [[blueno|Blueno]].',
        },
      },
    },
    {
      episode: 266,
      chapter: 385,
      value: {
        title: { it: 'Un gigante inchiodato', en: 'Pinning a giant' },
        body: {
          it: 'Al cancello principale di Enies Lobby, Tilestone si butta fra i Marine e ne stritola diversi in un solo abbraccio, mentre [[peepley-lulu|Lulu]] ne stende un altro. Oltre il cancello aspettano due giganti, che mettono al tappeto anche i più grossi della Franky Family come se niente fosse. Gli altri continuano a combattere. Le lame di [[kiwi-and-mozu|Kiwi e Mozu]], le corde di [[paulie|Pauly]] e il bazooka di [[zambai|Zanbai]] abbattono infine [[oimo-and-kashi|Karsee]], e Tilestone e Lulu gli salgono sulle spalle e lo tempestano di martellate perché resti giù. L’altro gigante se la prende con tutti quelli ancora in piedi.',
          en: 'At the main gate of Enies Lobby, Tilestone wades into the Marines and crushes several of them in a single bear hug, while [[peepley-lulu|Lulu]] floors another. Past the gate two giants are waiting, and they knock down even the biggest men of the Franky Family as if they were nothing. The rest keep fighting. [[kiwi-and-mozu|Kiwi and Mozu]]’s blades, [[paulie|Paulie]]’s ropes and [[zambai|Zambai]]’s bazooka finally bring [[oimo-and-kashi|Kashi]] down, and Tilestone and Lulu climb onto the fallen giant’s shoulders and hammer him until he stays down. The other giant turns on everyone still standing.',
        },
      },
    },
  ],
  'jerry': [
    {
      episode: 253,
      value: {
        title: { it: 'Troppo stretto per boxare', en: 'No room to box' },
        body: {
          it: '[[sanji|Sanji]] è salito di nascosto sul treno del mare che porta via [[nico-robin|Robin]] ed è entrato a calci nell’ultima carrozza, dove gli agenti del Governo gli puntano contro le pistole. Uno vuole avvertire [[rob-lucci|Lucci]], ma un omone chino sopra Sanji dice che non è il caso di disturbare il CP9 per una cosa così piccola. Si chiama Jerry, annuncia, il famoso campione imbattuto di pugilato del South Blue. Sanji non si scompone. Jerry scatena una raffica di pugni, e nella carrozza stretta invece di Sanji colpisce i suoi uomini. Si raccoglie in una nuova posizione, tenta un calcio volante a trivella, manca di nuovo, e Sanji lo stende con un calcio solo.',
          en: '[[sanji|Sanji]] has slipped aboard the sea train carrying [[nico-robin|Robin]] away and kicked his way into the last car, where government agents draw their guns on him. One wants to warn [[rob-lucci|Lucci]], but a giant of a man leaning over Sanji says CP9 need not be troubled with such a small matter. He is Jerry, he announces, the famous, undefeated boxing champion of the South Blue. Sanji is not impressed. Jerry unleashes a flurry of punches, and in the cramped car they miss Sanji and hit his own men. He folds himself into a new stance, tries a flying drill kick, misses again, and Sanji drops him with a single kick.',
        },
      },
    },
  ],
  'wanze': [
    {
      episode: 258,
      chapter: 369,
      value: {
        title: { it: 'Noodle dal naso', en: 'Noodles from the nose' },
        body: {
          it: 'Nella quarta carrozza del treno del mare, [[sanji|Sanji]], [[franky|Franky]] e Sogeking trovano ad accoglierli un cuoco agitatissimo. Mangia una manciata di farina, si tira il ramen fuori dalle narici e glielo offre; rifiutano tutti e tre. [[nico-robin|Robin]] è una prigioniera importante, spiega, e chi la vuole deve prima battere il suo Ramen Kenpo. Franky gli spara e lo manca; Sanji tira un calcio e lo manca anche lui. Ogni volta Wanze schiva con un ghigno e poi dice di aver creduto di morire, finché Sanji manda avanti gli altri due e resta a occuparsene da solo.',
          en: 'In the fourth car of the sea train, [[sanji|Sanji]], [[franky|Franky]] and Sogeking are greeted by a jittery cook. He eats a handful of flour, pulls ramen out of his nostrils and offers it to them; all three refuse. [[nico-robin|Robin]] is an important prisoner, he tells them, and whoever wants her must first beat his Ramen Kenpo. Franky fires at him and misses; Sanji kicks and misses too. Each time Wanze dodges with a grin and then says he thought he was done for, until Sanji sends the other two ahead and stays behind to deal with him alone.',
        },
      },
    },
    {
      episode: 261,
      chapter: 372,
      value: {
        title: { it: 'Coltelli da cucina', en: 'Kitchen knives' },
        body: {
          it: 'Wanze spara noodle induriti, poi mangia altra farina e si avvolge in una tuta da combattimento fatta di ramen; [[sanji|Sanji]], furioso che il cibo diventi un’arma, ci resta impigliato e viene sbattuto da una parete all’altra della carrozza. Allora afferra due coltelli da cucina e fa a pezzi la tuta: dopotutto sono in una cucina. Sulle persone, però, non li usa. Quando Wanze gli lancia dei coltelli alle spalle e dice che [[nico-robin|Robin]] farebbe meglio a morire, Sanji gli rimodella la faccia a calci, e l’ultimo colpo, che gliela rimette a posto, lo spedisce attraverso due carrozze, dritto in quella dove aspettano [[rob-lucci|Lucci]] e i suoi agenti.',
          en: 'Wanze fires hardened noodles, then eats more flour and wraps himself in a fighting suit made of ramen; [[sanji|Sanji]], furious to see food used as a weapon, gets caught in it and slammed around the car. So he picks up two kitchen knives and cuts the suit to pieces: they are in a kitchen, after all. He will not use them on a person, though. When Wanze throws knives at his back and says [[nico-robin|Robin]] is better off dead, Sanji kicks his face into a new shape, and the last kick, which puts it back as it was, sends him through two cars, into the one where [[rob-lucci|Lucci]] and his agents are waiting.',
        },
      },
    },
  ],
  'nero': [
    {
      episode: 259,
      value: {
        title: { it: 'Guarda di là', en: 'Look over there' },
        body: {
          it: 'Sul tetto della terza carrozza Nero aspetta: ha capito che chi arriva proverà a scavalcare il suo vagone passando dall’alto. Si presenta solo [[franky|Franky]], che gli dice di guardare dall’altra parte. Nero si gira e si becca un pugno alle spalle: Franky non è diventato il capo dei bassifondi della città per niente. Poi si combatte sul serio. Nero si avvicina con il Soru, schiva un colpo di martello con il Kami-e e taglia con il Rankyaku, che a Franky fa appena un graffio; salta fuori, sopra il mare, e torna indietro correndo sull’aria con il Geppo. Ognuno dei due vuole sapere che cosa diavolo sia l’altro.',
          en: 'On the roof of the third car, Nero is waiting: he guessed that whoever came would try to get past his car along the top. Only [[franky|Franky]] turns up, and Franky tells him to look the other way. Nero does, and takes a punch from behind; Franky did not become the boss of the city’s underworld for nothing. Then they fight properly. Nero closes in with Soru, slips a hammer blow with Kami-e and cuts with Rankyaku, which barely marks Franky; he leaps out over the sea and comes back running on the air with Geppo. Each of them wants to know what on earth the other is.',
        },
      },
    },
    {
      episode: 261,
      chapter: 373,
      value: {
        title: { it: 'Quattro zampe', en: 'Four legs' },
        body: {
          it: 'Nero ammette di non padroneggiare lo Shigan, e si arrangia con due pistole. Capisce in fretta che la schiena è il punto debole di [[franky|Franky]] e punta tutto lì. Franky si sdraia sul tetto per coprirla, poi si trasforma in un centauro, che secondo Nero è montato al contrario. Non serve: Nero lo spinge fino al bordo della carrozza. Ma quando si avvicina per buttarlo giù con un calcio, Franky lo blocca con tutte e quattro le gambe e gli cala in faccia un Ultimate Hammer, che sfonda il tetto e li fa precipitare nel vagone di sotto.',
          en: 'Nero admits he has not mastered Shigan, so he makes do with two pistols. He works out quickly that [[franky|Franky]]’s back is his weak spot and aims everything there. Franky lies flat on the roof to hide it, then turns himself into a centaur, which Nero points out is put together backwards. It does not help: Nero drives him to the edge of the car. But when he steps in to kick him off, Franky pins him down with all four legs and brings an Ultimate Hammer down on his face, straight through the roof and into the car below.',
        },
      },
    },
    {
      episode: 262,
      value: {
        title: { it: 'Tre secondi', en: 'Three seconds' },
        body: {
          it: 'Nero si rialza nella carrozza dove aspettano gli agenti del CP9, e [[kaku|Kaku]] spiega chi è: secondo [[corgi|Coogy]], l’ultimo arrivato dell’unità, che delle Sei Tecniche ne conosce solo quattro. Nero giura che ucciderà [[franky|Franky]]. [[rob-lucci|Lucci]] gli ricorda che Franky va preso vivo, gli dice che si è lasciato trascinare dalle emozioni e gli concede tre secondi per scappare. Al tre Nero fugge con il Soru; Lucci lo raggiunge, gli pianta uno Shigan nella schiena e lo scaraventa in mare dal finestrino. Poi detta a [[kalifa|Califa]] il rapporto: Nero era troppo debole per far parte dell’unità.',
          en: 'Nero picks himself up in the car where the CP9 agents are waiting, and [[kaku|Kaku]] explains who he is: according to [[corgi|Corgi]], the newest member of the unit, who knows only four of the Six Powers. Nero swears he will kill [[franky|Franky]]. [[rob-lucci|Lucci]] reminds him that Franky has to be kept alive, tells him he has let his feelings get the better of him, and gives him three seconds to run. At three, Nero flees with Soru; Lucci catches him, drives a Shigan into his back and throws him out of the window into the sea. Then he tells [[kalifa|Kalifa]] what to put in the report: Nero was too weak to be a member.',
        },
      },
    },
  ],
  't-bone': [
    {
      episode: 261,
      chapter: 371,
      value: {
        title: { it: 'Ad angolo retto', en: 'At right angles' },
        body: {
          it: 'Il capitano di scorta al treno del mare fascia con una striscia del suo mantello il braccio di un soldato punto da un insetto, e promette pace e gentilezza. Quando [[sanji|Sanji]], [[franky|Franky]] e Sogeking chiudono i suoi uomini nella loro carrozza, lui apre la porta con un taglio ad angolo retto, ma i tre sono già sul tetto, e la carrozza viene sganciata e lasciata indietro. Pieno di vergogna, corre lungo i binari nella tempesta, taglia in due un mostro marino strada facendo e si pianta davanti al secondo treno. Zanbai lo riconosce: T-Bone il Trancia-navi, un Marine capace di tagliare qualunque nave. [[roronoa-zoro|Zoro]] para il suo colpo e lo abbatte, e lui finisce in mare, dove, a galla, loda lo spadaccino che l’ha battuto, come Zoro aveva lodato lui.',
          en: 'The captain guarding the sea train binds a private’s arm, bitten by a bug, with a strip of his own cape, and promises peace and kindness. When [[sanji|Sanji]], [[franky|Franky]] and Sogeking shut his men in their car, he cuts the door open with a right-angled slash, but the three are already on the roof, and the car is uncoupled and left behind. Ashamed, he runs down the tracks through the storm, cuts a sea monster in half on the way and plants himself in front of the second train. Zambai knows him: “Ship Cutter” T Bone, a Marine who can cut through any ship. [[roronoa-zoro|Zoro]] blocks his attack and cuts him down, and he falls into the sea, where, floating, he praises the swordsman who beat him, as Zoro had praised him.',
        },
      },
    },
    FOR_A_BOUNTY,
  ],
  'sodom-and-gomorrah': [
    {
      episode: 264,
      value: {
        title: { it: 'Oltre la recinzione', en: 'Over the fence' },
        body: {
          it: 'Quando la Franky Family implora di poter andare a salvare il suo capo, [[monkey-d-luffy|Rufy]] dice di sì, e la banda lo segue per conto suo: Sodoma e Gomorra sbucano da Water Seven dietro il Rocketman, e Zanbai spara le funi che agganciano la barca della famiglia al treno. I due animali nuotano trainandola nel mare in tempesta. A Enies Lobby il piano sarebbe aspettare, ma Rufy si lancia dentro da solo, e Zanbai cambia i piani al volo: Sodoma e Gomorra devono saltare la recinzione e sfondare il cancello.',
          en: 'When the Franky Family begs to come along and rescue its boss, [[monkey-d-luffy|Luffy]] says yes, and the family follows on its own: Sodom and Gomorrah burst out of Water Seven behind the Rocketman, and Zambai fires the lines that hook the family’s boat to the train. The two beasts swim on, hauling it through the stormy sea. At Enies Lobby the plan is to wait, but Luffy launches himself inside alone, so Zambai changes the plan on the spot: Sodom and Gomorrah are to jump the fence and break down the gate.',
        },
      },
    },
    {
      episode: 267,
      value: {
        title: { it: 'Un gigante alla corda', en: 'A giant on a rope' },
        body: {
          it: 'Montati su cingoli, i due cavalli marini caricano il cancello principale: Sodoma porta i capisquadra della Galley-La, Gomorra porta [[zambai|Zanbai]] e [[kiwi-and-mozu|Kiwi e Mozu]], e insieme travolgono i Marine. Oltre il cancello, due giganti mettono a terra i combattenti più grossi della famiglia, e per abbattere il primo servono tutti. Quando il secondo, [[oimo-and-kashi|Oimo]], prova a tenere chiuse le porte, [[paulie|Pauly]] lo lega con le sue corde, e Sodoma e Gomorra tirano dall’altro capo finché il gigante non gira su se stesso. Poi la famiglia lo finisce.',
          en: 'Mounted on treads, the two sea horses charge the main gate: Sodom carries the Galley-La foremen, Gomorrah carries [[zambai|Zambai]] and [[kiwi-and-mozu|Kiwi and Mozu]], and together they blast through the Marines. Beyond the gate, two giants flatten the family’s biggest fighters, and it takes everyone to bring down the first. When the second, [[oimo-and-kashi|Oimo]], tries to keep the doors shut, [[paulie|Paulie]] ties him up with his ropes, and Sodom and Gomorrah haul on the other end until the giant spins. Then the family finishes him off.',
        },
      },
    },
    {
      episode: 270,
      value: {
        title: { it: 'Andate senza di me', en: 'Go on without me' },
        body: {
          it: 'Superato il cancello, [[paulie|Pauly]] issa la ciurma di Cappello di Paglia sulla groppa di Sodoma, e i due cavalli marini si aprono la strada verso il cuore dell’isola. Lungo il tragitto Sodoma racconta la sua storia, con [[tony-tony-chopper|Chopper]] a tradurre: tanto tempo fa la Franky Family tirò fuori lui e Gomorra dallo stomaco di un mostro marino, e il capo, che si era già saziato, non mangiò anche loro. Da allora sono fedeli a [[franky|Franky]]. Poi una granata di mortaio colpisce Sodoma in pieno petto. In lacrime, dice a chi lo cavalca di saltare su Gomorra e di proseguire senza di lui.',
          en: 'Once the Straw Hats are through the gate, [[paulie|Paulie]] pulls them up onto Sodom’s back, and the two sea horses trample their way toward the heart of the island. On the way Sodom tells his story, with [[tony-tony-chopper|Chopper]] translating: long ago the Franky Family got him and Gomorrah out of a sea monster’s stomach, and the boss, who had already eaten his fill, did not eat them too. They have been loyal to [[franky|Franky]] ever since. Then a mortar shell hits Sodom in the chest. In tears, he tells his riders to jump across to Gomorrah and go on without him.',
        },
      },
    },
    {
      episode: 272,
      value: {
        title: { it: 'Fino al tribunale', en: 'As far as the courthouse' },
        body: {
          it: 'Gomorra prosegue da solo con tutti in groppa, finché uno dei giurati del tribunale non lo abbatte con un’enorme palla di ferro. Si rialza e fa sapere a [[tony-tony-chopper|Chopper]] che può ancora andare avanti, ma un altro colpo lo prende alla testa e lo acceca, e lui continua a correre sbattendo contro gli edifici. Ha promesso a Sodoma di portarli fino al tribunale, spiega Chopper, e vuole aiutare a salvare l’uomo che li ha salvati entrambi. Davanti a un vicolo cieco, [[roronoa-zoro|Zoro]] e [[sanji|Sanji]] sfondano il muro che ha davanti. Gomorra crolla dall’altra parte, nella piazza del tribunale: ce l’ha fatta.',
          en: 'Gomorrah carries everyone on alone, until one of the courthouse jurors knocks him down with a giant iron ball. He gets up again and lets [[tony-tony-chopper|Chopper]] know he can still go on, but another blow hits his head and blinds him, and he runs on, crashing into buildings. He promised Sodom he would get them to the courthouse, Chopper explains, and he wants to help save the man who saved them both. At a dead end, [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] break through the wall in front of him. Gomorrah collapses on the other side, in the courthouse square: he has made it.',
        },
      },
    },
  ],
  'baskerville': [
    {
      episode: 267,
      chapter: 385,
      value: {
        title: { it: 'Al comando', en: 'In command' },
        body: {
          it: 'Al tribunale arrivano le notizie: la Franky Family ha superato il cancello principale, uno dei giganti di guardia è a terra e l’altro, [[oimo-and-kashi|Oimo]], sta cedendo. [[spandam|Spandam]], che dovrebbe dare gli ordini, non risponde. Così i Marine si rivolgono al giudice supremo dalle tre teste, che prende in mano la difesa di Enies Lobby. Il suo primo ordine manda al fronte cento uomini della guardia del tribunale, perché diano man forte ai soldati già in campo.',
          en: 'The news reaches the courthouse: the Franky Family has broken through the main gate, one of the giant gatekeepers is down and the other, [[oimo-and-kashi|Oimo]], is being overwhelmed. [[spandam|Spandam]], who should be giving the orders, cannot be reached. So the Marines turn to the three-headed chief justice, and he takes charge of the defence of Enies Lobby. His first order sends a hundred men of the courthouse’s own guard to join the soldiers already at the front.',
        },
      },
    },
    {
      episode: 274,
      value: {
        title: { it: 'Colpevole', en: 'Guilty' },
        body: {
          it: 'I pirati arrivano al tribunale, e a lui tocca riferirlo a [[spandam|Spandam]]. Apre un processo seduta stante; la ciurma di Cappello di Paglia lo ignora e corre verso le scale. Furioso, balza su dietro di loro e si scaglia contro [[roronoa-zoro|Zoro]], ma la Franky Family lo afferra per le gambe e lo trascina di sotto per affrontarlo da sola. Spandam gli ordina poi di difendere a ogni costo il ponte levatoio verso la torre oltre la cascata. I suoi giurati, spiega, sono pirati condannati a morte, e l’unico verdetto che pronunciano è «Colpevole!».',
          en: 'The pirates reach the courthouse, and he has to report it to [[spandam|Spandam]]. He opens a trial on the spot; the Straw Hats ignore it and run for the stairs. Furious, he leaps up after them and swings at [[roronoa-zoro|Zoro]], but the Franky Family grabs his legs and drags him back down to deal with him themselves. Spandam then orders him to hold the drawbridge to the tower across the falls at all costs. His jurors, he explains, are pirates condemned to death, and the only verdict they ever give is “Guilty!”',
        },
      },
    },
    {
      episode: 284,
      chapter: 399,
      value: {
        title: { it: 'Tre in uno', en: 'Three in one' },
        body: {
          it: 'Quando [[kiwi-and-mozu|Kiwi e Mozu]] tirano le leve e il ponte levatoio comincia a scendere, il giudice giura che lo fermerà. [[zambai|Zanbai]] e [[paulie|Pauly]] lo colpiscono insieme, ma i loro colpi squarciano soltanto la veste, e ne escono tre giudici distinti che indossavano un unico costume. I tre sono illesi, e quello al centro fa sparare un colpo di mortaio sul ponte, che si blocca a metà. Il trionfo dura finché [[kokoro|Kokoro]] non fa attraversare il tribunale al Rocketman a tutta velocità, e i tre vengono travolti sul suo cammino verso il ponte.',
          en: 'When [[kiwi-and-mozu|Kiwi and Mozu]] pull the levers and the drawbridge starts to come down, the judge swears he will stop it. [[zambai|Zambai]] and [[paulie|Paulie]] strike at him together, but their blows only cut through his robe, and out step three separate judges who had been sharing a single costume. The three are unharmed, and the one in the middle orders a mortar fired on the drawbridge, which jams halfway. Their triumph lasts until [[kokoro|Kokoro]] drives the Rocketman through the courthouse at full speed, and the three are run down on its way to the bridge.',
        },
      },
    },
  ],
  'clover': [
    {
      episode: 275,
      chapter: 392,
      value: {
        title: {
          it: 'La bambina della biblioteca',
          en: 'The girl in the library',
        },
        body: {
          it: 'Vent’anni prima, sull’isola di Ohara, dirige la biblioteca dell’Albero della Conoscenza e tiene d’occhio [[nico-robin|Robin]], una bambina che il resto dell’isola evita. Quando a otto anni lei supera l’esame e diventa studiosa di archeologia, festeggia insieme a lei. Poi Robin chiede di studiare il Secolo Buio con gli altri studiosi, e lui glielo nega subito: il Governo Mondiale proibisce quella storia, e una bambina così piccola non deve avvicinarsi.',
          en: 'Twenty years earlier, on the island of Ohara, he runs the library in the Tree of Knowledge and keeps an eye on [[nico-robin|Robin]], a girl the rest of the island shuns. When she passes the exam at eight and becomes a scholar of archaeology, he celebrates with her. Then Robin asks to join the scholars in studying the Void Century, and he refuses at once: the World Government forbids that history, and a girl so young has no business near it.',
        },
      },
    },
    {
      episode: 277,
      value: {
        title: {
          it: 'Il nome che non pronuncia',
          en: 'The name he never says',
        },
        body: {
          it: 'Con gli studiosi radunati davanti all’albero, gli viene concesso di parlare con i Cinque Astri di Saggezza attraverso una lumaca telefonica. Racconta quello che Ohara ha ricostruito: centinaia di anni fa un grande regno è scomparso proprio quando il Governo Mondiale ha preso il potere, e i Poneglyph sono stati incisi perché la sua storia non venisse cancellata del tutto. Prima che possa dire il nome di quel regno, [[spandine|Spandine]] gli spara per ordine dei Cinque Astri, e parte il Buster Call.',
          en: 'With the scholars rounded up outside the tree, he is allowed to speak to the Five Elders over a transponder snail. He tells them what Ohara has pieced together: hundreds of years ago a great kingdom vanished just as the World Government came to power, and the Poneglyphs were carved so that its history could not be erased completely. Before he can say the kingdom’s name, [[spandine|Spandine]] shoots him on the Elders’ order, and the Buster Call is summoned.',
        },
      },
    },
    {
      episode: 278,
      chapter: 398,
      value: {
        title: { it: 'I libri nel lago', en: 'Books in the lake' },
        body: {
          it: 'Ferito, resta nell’Albero della Conoscenza in fiamme con gli altri studiosi mentre i cannoni del Buster Call martellano Ohara. Invece di fuggire, portano fuori i libri della biblioteca e li gettano nel lago, quanti più ne riescono a salvare per chi verrà dopo di loro. Sono ancora al lavoro quando il grande albero crolla su di loro. Poi i Marines perlustrano l’isola e riferiscono che non c’è nessun sopravvissuto.',
          en: 'Wounded, he stays in the burning Tree of Knowledge with the other scholars while the Buster Call’s cannons pound Ohara. Instead of running, they carry the library’s books out and throw them into the lake, as many as they can save for whoever comes after them. They are still at it when the great tree comes down on top of them. Afterwards the Marines search the island and report that nobody survived.',
        },
      },
    },
  ],
  'spandine': [
    {
      episode: 276,
      value: {
        title: { it: 'Un colpo nella manica', en: 'A shot through the sleeve' },
        body: {
          it: 'Vent’anni prima sbarca a Ohara da capo del CP9, mandato a far capire al mondo che fine fa chi studia il Secolo Buio. Sulla spiaggia una donna gli spara con un fucile, ma il proiettile gli sfiora appena la manica. Lui le spiega con calma perché è venuto, e i suoi agenti la stendono. I suoi uomini irrompono nell’Albero della Conoscenza e radunano gli studiosi, e lui arriva facendo portare la donna svenuta, [[nico-olvia|Olvia]], come prova della loro colpa.',
          en: 'Twenty years earlier he lands on Ohara as chief of CP9, sent to show the world what happens to anyone who studies the Void Century. On the beach a woman fires a rifle at him, but the bullet only grazes his sleeve. He calmly explains why he has come, and his agents strike her down. His men storm the Tree of Knowledge and round up the scholars, and he arrives with the unconscious woman, [[nico-olvia|Olvia]], carried along as proof of their guilt.',
        },
      },
    },
    {
      episode: 278,
      chapter: 397,
      value: {
        title: { it: 'La lumaca d’oro', en: 'The golden snail' },
        body: {
          it: 'Davanti agli studiosi catturati lascia che il professor [[clover|Clover]] parli con i Cinque Astri di Saggezza attraverso una lumaca telefonica, poi gli spara per loro ordine prima che possa nominare un regno scomparso. Con una lumaca d’oro chiama il Buster Call, e le navi aprono il fuoco su Ohara. Quando un colpo lo manca di poco abbandona [[nico-olvia|Olvia]] e corre alla sua nave. Ordina agli sfollati di non far salire [[nico-robin|Robin]] a bordo, poi guarda inorridito una nave della Marina affondare la loro con tutti quelli che c’erano sopra.',
          en: 'In front of the captured scholars he lets Professor [[clover|Clover]] speak to the Five Elders by transponder snail, then shoots him on their order before he can name a vanished kingdom. With a golden snail he summons the Buster Call, and the warships open fire on Ohara. When a shell nearly hits him he abandons [[nico-olvia|Olvia]] and runs for his ship. He orders the evacuees not to let [[nico-robin|Robin]] aboard, then watches in horror as a Marine warship sinks their ship with everyone on it.',
        },
      },
    },
    {
      episode: 301,
      chapter: 419,
      value: {
        title: { it: 'Figlio di suo padre', en: 'His father’s son' },
        body: {
          it: 'Trascinando [[nico-robin|Robin]] con una corda lungo il ponte, verso la nave della Marina che la aspetta in fondo, [[spandam|Spandam]] si vanta di sapere tutto quello che è successo a Ohara vent’anni prima. Gliel’ha raccontato l’uomo che guidava l’operazione: suo padre Spandine, l’ex capo del CP9. Robin gli risponde che l’eredità di Ohara non morirà finché lei sarà viva.',
          en: 'Dragging [[nico-robin|Robin]] by a rope along the bridge towards the Marine ship waiting at its end, [[spandam|Spandam]] boasts that he knows everything that happened on Ohara twenty years ago. He heard it from the man who ran the operation: his own father, Spandine, the former chief of CP9. Robin answers that Ohara’s legacy will not die as long as she lives.',
        },
      },
    },
  ],
  'nico-olvia': [
    {
      episode: 276,
      value: {
        title: { it: 'L’unica tornata', en: 'The only one who came back' },
        body: {
          it: 'Vent’anni prima rientra di nascosto a Ohara su una nave della Marina, unica sopravvissuta degli studiosi partiti dall’isola a cercare i Poneglyph. All’Albero della Conoscenza avverte i colleghi che il Governo Mondiale vuole eliminarli tutti, ma loro non abbandonano la biblioteca. Per risparmiare alla figlia [[nico-robin|Robin]] il nome di figlia di una criminale, rinuncia a farsi riconoscere, prende un fucile e corre alla spiaggia. Il suo colpo sfiora appena la manica di [[spandine|Spandine]], e i suoi agenti la stendono.',
          en: 'Twenty years earlier she slips back into Ohara aboard a Marine ship, the only survivor of the scholars who left the island to search for Poneglyphs. At the Tree of Knowledge she warns her colleagues that the World Government means to wipe them all out, but they will not abandon the library. To spare her daughter [[nico-robin|Robin]] the name of a criminal’s child, she gives up on being recognised, takes a rifle and runs for the beach. Her shot only grazes [[spandine|Spandine]]’s sleeve, and his agents strike her down.',
        },
      },
    },
    {
      episode: 278,
      chapter: 398,
      value: {
        title: { it: 'Vivi, Robin', en: 'Live, Robin' },
        body: {
          it: 'Quando [[nico-robin|Robin]] la supplica di ammettere che è sua madre e confessa di saper leggere i Poneglyph, Olvia smette di negare e stringe finalmente sua figlia, fiera di lei. Mentre cadono i colpi del Buster Call la affida a [[jaguar-d-saul|Sauro]], il gigante che un tempo l’aveva lasciata libera, e le dice di vivere. Poi torna nell’Albero della Conoscenza in fiamme a salvare i libri della biblioteca con gli altri studiosi, e il grande albero crolla con loro dentro.',
          en: 'When [[nico-robin|Robin]] begs her to admit she is her mother and confesses that she can read the Poneglyphs, Olvia stops denying it and holds her daughter at last, proud of her. With the Buster Call’s shells falling, she entrusts the girl to [[jaguar-d-saul|Saul]], the giant who once set her free, and tells her to live. Then she goes back into the burning Tree of Knowledge to save the library’s books with the other scholars, and the great tree falls with them inside.',
        },
      },
    },
  ],
  'funkfreed': [
    {
      episode: 285,
      value: {
        title: {
          it: 'Un elefante che è una spada',
          en: 'An elephant that is a sword',
        },
        body: {
          it: 'A Enies Lobby ha passato le giornate a trotterellare dietro a [[spandam|Spandam]] come un animale da compagnia. Quando i Cappello di Paglia si schiantano contro la Torre della Giustizia, Spandam si agita, lo chiama e gli ordina di cambiare: l’elefante diventa una sciabola con le zanne sull’elsa e la coda al posto della nappa. Spandam si vanta con [[nico-robin|Robin]] che la sua spada ha mangiato un frutto del diavolo di tipo Zoan, poi si infila con lei e [[rob-lucci|Lucci]] in un passaggio segreto, la lama in spalla.',
          en: 'At Enies Lobby he has spent his days trotting after [[spandam|Spandam]] like a pet. When the Straw Hats crash into the Tower of Justice, Spandam panics, calls him over and orders him to change: the elephant becomes a cutlass with tusks at the guard and a tail for a tassel. Spandam boasts to [[nico-robin|Robin]] that his sword has eaten a Zoan-type Devil Fruit, then heads down a secret passage with her and [[rob-lucci|Lucci]], the blade over his shoulder.',
        },
      },
    },
    {
      episode: 306,
      chapter: 423,
      value: {
        title: { it: 'L’elefante si arrende', en: 'The elephant gives up' },
        body: {
          it: 'Mentre [[spandam|Spandam]] trascina via [[nico-robin|Robin]], ogni volta che lei prova a scappare lui allunga Funkfleed nella sua forma a metà elefante e la sbatte contro il muro. Sul ponte, con Robin ormai libera e il Buster Call che piove sull’isola, Spandam finge di colpire [[franky|Franky]] e intanto manda la lama contro di lei. Franky la afferra, punta il cannone del braccio in faccia all’elefante, e Funkfleed si arrende all’istante. Franky lo fa roteare per la proboscide e lo lascia cadere sul padrone, e restano a terra tutti e due.',
          en: 'As [[spandam|Spandam]] drags [[nico-robin|Robin]] along, every time she tries to escape he stretches Funkfreed out in his half-elephant form and rams her against the wall. On the bridge, with Robin free and the Buster Call raining down on the island, Spandam pretends to strike at [[franky|Franky]] while secretly sending the blade at her. Franky catches it, levels his arm cannon at the elephant’s face, and Funkfreed surrenders on the spot. Franky swings him by the trunk and drops him on his master, knocking them both out.',
        },
      },
    },
  ],
  'thatch': [
    {
      episode: 325,
      value: {
        title: { it: 'Il frutto nella sua mano', en: 'The fruit in his hand' },
        body: {
          it: 'Sull’isola di Banaro, ancora bruciato dalle fiamme di [[portgas-d-ace|Ace]], [[marshall-d-teach|Teach]] lo ammette: ha ucciso Satch, il comandante della quarta divisione. Non aveva scelta, dice. Per decenni ha imparato a memoria forme e colori dei frutti del diavolo, e si è nascosto nella ciurma di [[edward-newgate|Barbabianca]] perché lì aveva la sua occasione migliore di trovare quello che voleva. Poi l’ha visto nella mano di Satch, e sulla nave di Barbabianca chi trova un frutto è anche chi ha il diritto di mangiarlo.',
          en: 'On Banaro Island, still smarting from [[portgas-d-ace|Ace]]’s flames, [[marshall-d-teach|Teach]] admits it: he killed Thatch, commander of the fourth division. He had no choice, he says. For decades he memorised the shapes and colours of Devil Fruits, and he lay low in [[edward-newgate|Whitebeard]]’s crew because it gave him his best chance of finding the one he wanted. Then he saw it in Thatch’s hand, and on Whitebeard’s ship whoever finds a fruit is the one with the right to eat it.',
        },
      },
    },
    {
      episode: 461,
      chapter: 552,
      value: {
        title: {
          it: 'Il primo amico di Ace a bordo',
          en: 'Ace’s first friend on board',
        },
        body: {
          it: 'Quando [[portgas-d-ace|Ace]] viene portato sulla Moby Dick dopo aver perso contro [[edward-newgate|Barbabianca]], Satch è tra i primi a provare a fare amicizia con lui, divertito quando Ace chiede perché nessuno l’abbia messo in catene. Una volta che Ace accetta la ciurma combattono fianco a fianco, e alla festa per la sua nomina a comandante Satch gli passa da bere quando gli va di traverso il cibo. Poi [[marshall-d-teach|Teach]] pugnala Satch alle spalle, e Ace parte a cercarlo contro il volere di Barbabianca.',
          en: 'When [[portgas-d-ace|Ace]] is brought aboard the Moby Dick after losing to [[edward-newgate|Whitebeard]], Thatch is one of the first to try to befriend him, amused when Ace asks why nobody has put him in chains. Once Ace accepts the crew they fight side by side, and at the banquet for his promotion to commander Thatch hands him a drink when he chokes on his food. Then [[marshall-d-teach|Teach]] stabs Thatch in the back, and Ace sets out after him against Whitebeard’s wishes.',
        },
      },
    },
  ],
  // The Water Seven leads and seat holders (#2132).
  'foxy': [
    THE_CHALLENGE,
    {
      episode: 210,
      chapter: 309,
      value: {
        title: { it: 'Il raggio che rallenta', en: 'The slowing beam' },
        body: {
          it: 'La prima prova è una regata intorno all’isola, e Foxy la trucca dalla riva: riempie di fumo un tratto di mare, pianta un cartello falso, si traveste da vecchina e prepara un falso traguardo. [[nami|Nami]] li supera tutti. Quando la sua barca è ormai vicina al traguardo vero, Foxy la colpisce con un raggio e la barca rallenta fin quasi a fermarsi, così vince la barca della sua ciurma. Foxy spiega di aver mangiato un frutto del diavolo: tutto ciò che il raggio tocca rallenta per un po’. Come premio si prende [[tony-tony-chopper|Chopper]].',
          en: 'The first round is a boat race around the island, and Foxy rigs it from the shore: he fills a stretch of sea with smoke, puts up a fake sign, poses as an old woman and sets up a fake finish line. [[nami|Nami]] gets past them all. As her boat nears the real finish, Foxy hits it with a beam and it slows almost to a stop, so his own crew’s boat wins. Foxy explains that he has eaten a Devil Fruit: anything his beam touches slows down for a while. As his prize he takes [[tony-tony-chopper|Chopper]].',
        },
      },
    },
    {
      episode: 212,
      chapter: 313,
      value: {
        title: { it: 'Nessuno lo vuole', en: 'Nobody wants him' },
        body: {
          it: 'Nella seconda prova, il Groggy Ring, la squadra di Foxy gioca sporco, ma [[roronoa-zoro|Zoro]] e [[sanji|Sanji]] vincono lo stesso. Tocca ai Cappello di Paglia scegliere un premio, e [[nami|Nami]] propone di prendersi Foxy in persona, mentre la sua ciurma grida alla scorrettezza. Poi [[nico-robin|Nico Robin]] fa notare che così Foxy diventerebbe un loro compagno, e i Cappello di Paglia decidono subito che non lo vogliono. Foxy sprofonda nello sconforto, la sua ciurma lo rincuora, e una parola di Sanji lo butta giù di nuovo.',
          en: 'In the second round, the Groggy Ring, Foxy’s team plays dirty, but [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] win anyway. The Straw Hats get to pick a prize, and [[nami|Nami]] suggests taking Foxy himself, while his crew cries foul. Then [[nico-robin|Nico Robin]] points out that Foxy would then become their crewmate, and the Straw Hats decide at once that they do not want him. Foxy sinks into gloom, his crew cheers him up, and a word from Sanji knocks him down again.',
        },
      },
    },
    {
      episode: 219,
      chapter: 318,
      value: {
        title: { it: 'Fuori dal ring', en: 'Out of the ring' },
        body: {
          it: 'L’ultima prova è uno scontro tra capitani, sulla nave di Foxy. Contro [[monkey-d-luffy|Rufy]] usa tutto quello che ha a bordo: il suo raggio, palle di cannone rallentate, bombe con la sua faccia, travestimenti da infermiera e da cuoco. Rufy si rialza ogni volta. Quando Foxy spara il raggio un’ultima volta, Rufy alza una scheggia di specchio e glielo rimanda addosso, poi lo colpisce mentre è rallentato. Finito l’effetto, il colpo arriva tutto insieme e lo scaglia in mare: è la sua prima sconfitta dopo 920 vittorie di fila. La sua ciurma lo ripesca, e un ultimo attacco a sorpresa di Foxy fallisce. Rufy si prende il Jolly Roger dei Pirati di Foxy e gliene dipinge uno nuovo, disegnato male.',
          en: 'The last round is a fight between captains, aboard Foxy’s ship. Against [[monkey-d-luffy|Luffy]] he uses everything he has aboard: his beam, slowed cannonballs, bombs shaped like his own face, disguises as a nurse and as a cook. Luffy gets up every time. When Foxy fires his beam once more, Luffy holds up a shard of mirror and sends it back at him, then hits him while he is slowed. When the effect wears off the whole blow lands at once and throws him into the sea: his first defeat after 920 straight wins. His crew fishes him out, and a last sneak attack from Foxy fails. Luffy takes the Foxy Pirates’ Jolly Roger and paints them a new one, badly drawn.',
        },
      },
    },
  ],
  'porche': [
    THE_CHALLENGE,
    {
      episode: 210,
      chapter: 315,
      value: {
        title: { it: 'La Cutie Wagon', en: 'The Cutie Wagon' },
        body: {
          it: 'Polluce è al fianco di [[foxy|Foxy]] quando lui sfida i Cappello di Paglia a un Davy Back Fight. Nella prima prova, una regata intorno all’isola, corre per la sua ciurma sulla Cutie Wagon insieme a due compagni. Si ferma davanti a un falso traguardo che Foxy ha preparato per ingannare i Cappello di Paglia, e resta indietro. Poi il raggio di Foxy rallenta la barca di [[nami|Nami]] fin quasi a fermarla poco prima del traguardo vero, e la Cutie Wagon passa per prima. La sua ciurma vince la prova, e Foxy si prende [[tony-tony-chopper|Chopper]].',
          en: 'Porche is at [[foxy|Foxy]]’s side when he challenges the Straw Hats to a Davy Back Fight. In the first round, a boat race around the island, she races for his crew in the Cutie Wagon with two crewmates. She stops at a fake finish line Foxy has set up to fool the Straw Hats, and falls behind. Then Foxy’s beam slows [[nami|Nami]]’s boat almost to a stop just short of the real finish, and the Cutie Wagon crosses first. Her crew wins the round, and Foxy takes [[tony-tony-chopper|Chopper]].',
        },
      },
    },
  ],
  'kokoro': [
    {
      episode: 229,
      chapter: 323,
      value: {
        title: {
          it: 'Una lettera di raccomandazione',
          en: 'A letter of recommendation',
        },
        body: {
          it: 'Dopo che la Going Merry ha appena evitato un treno del mare, i Cappello di Paglia conoscono Kokoro, con la nipotina [[chimney|Chimney]] e il coniglio Gonbe. Kokoro spiega loro che il Log Pose li porta a Water Seven, la città dei migliori carpentieri navali del mondo, e gli dà una mappa per arrivarci e una lettera di raccomandazione.',
          en: 'Just after the Going Merry narrowly escapes a Sea Train, the Straw Hats meet Kokoro, with her granddaughter [[chimney|Chimney]] and the rabbit Gonbe. Kokoro explains that their Log Pose is taking them to Water Seven, the city of the world’s best shipwrights, and gives them a map to get there and a letter of recommendation.',
        },
      },
    },
    AT_BLUENOS_BAR,
    {
      episode: 256,
      chapter: 358,
      value: {
        title: { it: 'La prima capotreno', en: 'The first driver' },
        body: {
          it: 'Anni prima, Kokoro è la segretaria di Tom’s Workers, il cantiere di [[tom|Tom]] e dei suoi due allievi. Quando il treno del mare che Tom costruisce per salvarsi la vita è finito, è lei a guidarlo nella prima corsa. Il giorno del nuovo processo, in lacrime, dice che Tom si è sacrificato per salvare [[iceburg|Iceburg]] e Cutty Flam. Quando la città sente dire che Cutty Flam è morto sotto il treno, Kokoro si mette a bere, e dice a Iceburg che, da primo allievo di Tom, saprà portare avanti il suo lavoro.',
          en: 'Years earlier, Kokoro is the secretary of Tom’s Workers, the yard of [[tom|Tom]] and his two apprentices. When the Sea Train Tom builds to save his own life is finished, she is the one who drives it on its first run. On the day of the new trial, in tears, she says Tom has sacrificed himself to save [[iceburg|Iceburg]] and Cutty Flam. When word spreads that Cutty Flam has died under the train, Kokoro takes to drinking, and tells Iceburg that as Tom’s first apprentice he can carry on his work.',
        },
      },
    },
    {
      episode: 263,
      chapter: 375,
      value: {
        title: { it: 'Il treno senza freni', en: 'The runaway train' },
        body: {
          it: 'Con l’Aqua Laguna ormai addosso a Water Seven, Kokoro ferma [[monkey-d-luffy|Rufy]] e [[paulie|Pauly]] prima che vengano alle mani, e si offre di guidare un treno del mare per chi vuole andare a riprendersi i compagni. È il Rocketman, un treno che una volta partito non si ferma più. Sui binari scopre che [[chimney|Chimney]] e Gonbe sono seduti sul davanti, anche se li aveva lasciati a casa, e avverte che i binari si alzeranno, ma non abbastanza da superare l’onda. Poi [[yokozuna|Yokozuna]] salta sul davanti del treno e lo fa deragliare. Con [[nami|Nami]] che fa da navigatrice, Kokoro lo rimette in rotta con gli Eternal Pose che puntano a ogni stazione, e convince Yokozuna a unirsi a loro: anche [[franky|Franky]] è stato portato via, come [[tom|Tom]].',
          en: 'With the Aqua Laguna about to strike Water Seven, Kokoro stops [[monkey-d-luffy|Luffy]] and [[paulie|Paulie]] before they come to blows, and offers to drive a Sea Train for anyone who wants to go after their friends. It is the Rocketman, a train that cannot be stopped once it starts. On the rails she finds [[chimney|Chimney]] and Gonbe sitting on the front, though she had left them behind, and warns that the rails will rise, but not high enough to clear the wave. Then [[yokozuna|Yokozuna]] leaps onto the front of the train and knocks it off the rails. With [[nami|Nami]] navigating, Kokoro gets it back on course by the Eternal Poses that point to every station, and talks Yokozuna into joining them: [[franky|Franky]] has been taken away, just like [[tom|Tom]].',
        },
      },
    },
    {
      episode: 285,
      chapter: 400,
      value: {
        title: { it: 'Un salto nel vuoto', en: 'A leap into the abyss' },
        body: {
          it: 'A Enies Lobby Kokoro, Chimney e Gonbe si fingono ostaggi sul Rocketman, e i Marines smettono di sparare. Con un lumacofono Kokoro spiega a [[nami|Nami]] come si abbassa il ponte levatoio del tribunale: bisogna tirare una leva in cima a ciascuna delle due torri ai lati. Lo sa perché una volta è venuta con [[tom|Tom]] a riparare l’impianto. Quando i Cappello di Paglia sono sul tetto del tribunale senza modo di attraversare, Kokoro dice loro di prepararsi a saltare nell’abisso. Il Rocketman salta il baratro con loro e con [[franky|Franky]] e si schianta contro la Torre della Giustizia. Franky tira fuori dai rottami Kokoro, Chimney e Gonbe, che se la cavano con il naso sanguinante.',
          en: 'At Enies Lobby Kokoro, Chimney and Gonbe pose as hostages on the Rocketman, and the Marines stop shooting. Over a Transponder Snail Kokoro explains to [[nami|Nami]] how to lower the courthouse drawbridge: a lever has to be pulled at the top of each of the two towers on either side. She knows because she once came with [[tom|Tom]] to repair the system. When the Straw Hats stand on the courthouse roof with no way across, Kokoro tells them to get ready to jump into the abyss. The Rocketman leaps the chasm with them and [[franky|Franky]] aboard and crashes into the Tower of Justice. Franky pulls Kokoro, Chimney and Gonbe out of the wreck, and all they have is bloody noses.',
        },
      },
    },
    {
      episode: 311,
      chapter: 429,
      value: {
        title: { it: 'Una sirena nel tunnel', en: 'A mermaid in the tunnel' },
        body: {
          it: 'Nel passaggio sotto Enies Lobby l’acqua entra da entrambe le parti e travolge Kokoro insieme a [[nami|Nami]], [[chimney|Chimney]], [[tony-tony-chopper|Chopper]] e agli altri. Lì Kokoro si rivela una sirena e li porta tutti in salvo. Più tardi, mentre i Marines li stringono, compare la Going Merry: si gettano in mare per raggiungerla, e Kokoro aiuta a salire a bordo [[monkey-d-luffy|Rufy]], [[nico-robin|Nico Robin]] e Chopper.',
          en: 'In the passage beneath Enies Lobby the water floods in from both ends and sweeps up Kokoro with [[nami|Nami]], [[chimney|Chimney]], [[tony-tony-chopper|Chopper]] and the others. There Kokoro shows that she is a mermaid and carries them all to safety. Later, as the Marines close in, the Going Merry appears: they jump into the sea to reach her, and Kokoro helps [[monkey-d-luffy|Luffy]], [[nico-robin|Nico Robin]] and Chopper aboard.',
        },
      },
    },
    {
      episode: 320,
      chapter: 435,
      value: {
        title: {
          it: 'Verso l’Isola degli Uomini-Pesce',
          en: 'Towards Fish-Man Island',
        },
        body: {
          it: 'Kokoro dice ai Cappello di Paglia dove punta il loro Log Pose: la loro prossima isola è l’Isola degli Uomini-Pesce, in fondo al mare, e la rotta passa per il Triangolo Florian. L’entusiasmo di [[sanji|Sanji]] per le sirene si spegne quando si ricorda che lo è anche lei; Kokoro gli assicura che laggiù ce ne sono di più giovani.',
          en: 'Kokoro tells the Straw Hats where their Log Pose is pointing: their next island is Fish-Man Island, at the bottom of the sea, and the route passes through the Florian Triangle. [[sanji|Sanji]]’s excitement about mermaids fades when he remembers that she is one too; Kokoro assures him there are younger ones down there.',
        },
      },
    },
  ],
  'iceburg': [
    A_CLIENT_WHO_WONT_PAY,
    {
      episode: 233,
      chapter: 328,
      value: {
        title: { it: 'Un sindaco senza impegni', en: 'A mayor with no duties' },
        body: {
          it: 'Al Dock 1 [[kalifa|Califa]] gli ricorda gli impegni della giornata; Iceburg dice che non ha voglia di farne nessuno, e lei li annulla tutti. Quando Califa prende a calci i Cappello di Paglia per la loro mancanza di rispetto, ne finisce colpito anche lui. Iceburg strappa la lettera che [[kokoro|Kokoro]] ha mandato con loro, ma accetta di far controllare la nave. [[monkey-d-luffy|Rufy]] gli chiede di entrare nella ciurma, e lui risponde che è il sindaco. Poi [[kaku|Kaku]] torna con il suo verdetto: la chiglia della Going Merry è spezzata e la nave non si può riparare. Iceburg dice a Rufy che con i soldi che hanno possono comprarne una nuova. Poco dopo arrivano dei funzionari del Governo a cercarlo.',
          en: 'At Dock One [[kalifa|Kalifa]] reminds him of his duties for the day; Iceburg says he does not feel like doing any of them, and she cancels them all. When Kalifa kicks the Straw Hats for their lack of respect, he ends up kicked as well. Iceburg tears up the letter [[kokoro|Kokoro]] sent with them, but agrees to have their ship checked. [[monkey-d-luffy|Luffy]] asks him to join the crew, and he answers that he is the mayor. Then [[kaku|Kaku]] comes back with his verdict: the Going Merry’s keel is broken and she cannot be repaired. Iceburg tells Luffy that with the money they have they can buy a new ship. Soon after, government officials arrive asking for him.',
        },
      },
    },
    {
      episode: 240,
      chapter: 339,
      value: {
        title: {
          it: 'Nico Robin e un uomo mascherato',
          en: 'Nico Robin and a masked man',
        },
        body: {
          it: 'Iceburg viene colpito da cinque spari in casa sua, di notte. Quando si riprende, dice ai suoi chi l’ha aggredito: un uomo grosso con una maschera, e [[nico-robin|Nico Robin]] dei Cappello di Paglia. Tutta la Galley-La si mette a caccia dei pirati. Quando [[monkey-d-luffy|Rufy]] entra di nascosto nell’edificio, Iceburg chiede a [[kalifa|Califa]] di farlo entrare nella sua stanza. Gli conferma che una dei due era Robin e gli punta contro una pistola. Poi si sente uno sparo, e quando i carpentieri entrano di corsa trovano la finestra aperta e Rufy sparito.',
          en: 'Iceburg is shot five times in his own home at night. When he comes round, he tells his men who attacked him: a big man in a mask, and [[nico-robin|Nico Robin]] of the Straw Hats. The whole of Galley-La goes after the pirates. When [[monkey-d-luffy|Luffy]] sneaks into the building, Iceburg asks [[kalifa|Kalifa]] to let him into his room. He confirms that one of the two was Robin and points a gun at Luffy. Then a shot rings out, and when the shipwrights rush in they find the window open and Luffy gone.',
        },
      },
    },
    THE_MASKS_COME_OFF,
    {
      episode: 250,
      chapter: 357,
      value: {
        title: { it: 'Il primo allievo di Tom', en: 'Tom’s first apprentice' },
        body: {
          it: 'Anni prima, Iceburg è uno dei due allievi di [[tom|Tom]] a Tom’s Workers, sempre a litigare con il più giovane Cutty Flam, di cui prende a colpi le navi da guerra: dice che, in mani sbagliate, potrebbero fare del male. Mentre Tom costruisce il treno del mare, Iceburg ci lavora con lui. Il giorno in cui Tom deve essere prosciolto, le navi di Cutty Flam attaccano la nave giudiziaria, e tutti e tre vengono arrestati. Tom si prende la colpa da solo per salvare i suoi allievi, e viene portato via sul treno che ha costruito.',
          en: 'Years earlier, Iceburg is one of [[tom|Tom]]’s two apprentices at Tom’s Workers, forever quarrelling with the younger Cutty Flam, whose warships he pounds: in the wrong hands, he says, they could hurt people. While Tom builds the Sea Train, Iceburg works on it with him. On the day Tom is to be cleared, Cutty Flam’s ships attack the judicial ship, and all three of them are arrested. Tom takes the blame alone to save his apprentices, and is taken away on the train he built.',
        },
      },
    },
    {
      episode: 251,
      chapter: 359,
      value: {
        title: {
          it: 'Quello che gli ha detto Robin',
          en: 'What Robin told him',
        },
        body: {
          it: 'Dopo la notte dell’assalto, gli agenti lasciano Iceburg e [[paulie|Pauly]] legati nella casa in fiamme, e [[tony-tony-chopper|Chopper]] li porta fuori. Quando Iceburg si sveglia, chiede di parlare da solo con [[nami|Nami]], e le racconta cosa gli ha detto [[nico-robin|Nico Robin]] quella notte, quando lui le ha detto che i progetti erano falsi e che sarebbe morto piuttosto che consegnare quelli veri. Il CP9 le ha posto due condizioni: far ricadere sui Cappello di Paglia la colpa dell’attentato, e poi consegnarsi al Governo e obbedirgli. In cambio, i suoi compagni sarebbero potuti andarsene sani e salvi; altrimenti il CP9 avrebbe scatenato contro di loro un Buster Call. Nami è felice: Robin non li ha traditi.',
          en: 'After the night of the attack, the agents leave Iceburg and [[paulie|Paulie]] tied up in the burning house, and [[tony-tony-chopper|Chopper]] carries them out. When Iceburg wakes, he asks to speak to [[nami|Nami]] alone, and tells her what [[nico-robin|Nico Robin]] told him that night, after he said the blueprints were fakes and that he would die before handing over the real ones. CP9 gave her two conditions: pin the attack on the Straw Hats, then give herself up to the Government and obey it. In exchange, her crewmates could leave safely; otherwise CP9 would turn a Buster Call on them. Nami is glad: Robin has not betrayed them.',
        },
      },
    },
    {
      episode: 256,
      chapter: 358,
      value: {
        title: { it: 'Il ritorno di Cutty Flam', en: 'Cutty Flam comes back' },
        body: {
          it: 'Anni dopo che Tom è stato portato via, Iceburg è il sindaco di Water Seven quando la sua segretaria, [[kalifa|Califa]], gli annuncia un visitatore che si fa chiamare Cutty Flam. Quella notte i due si incontrano. Cutty Flam, con un corpo nuovo, gli rimprovera di lavorare per il Governo dopo quello che ha fatto a Tom; Iceburg gli risponde che sono state le sue navi a dare al Governo la scusa, e che non l’ha mai perdonato. Poi gli consegna i progetti di Pluton, gli dice di dimenticare il nome Cutty Flam, che per tutti è morto, e di lasciare l’isola con quei documenti. Piangendo, gli dice che è felice di saperlo vivo. Franky si rifiuta di andarsene.',
          en: 'Years after Tom was taken away, Iceburg is the mayor of Water Seven when his secretary, [[kalifa|Kalifa]], announces a visitor who calls himself Cutty Flam. That night the two meet. Cutty Flam, in a new body, blames him for working for the Government after what it did to Tom; Iceburg answers that it was his ships that gave the Government its excuse, and that he has never forgiven him. Then he hands him the blueprints of Pluton, tells him to drop the name Cutty Flam, since as far as anyone knows he is dead, and to leave the island with them. In tears, he says he is glad Franky is alive. Franky refuses to leave.',
        },
      },
    },
    {
      episode: 312,
      chapter: 430,
      value: {
        title: {
          it: 'L’ultimo viaggio della Merry',
          en: 'The Merry’s last voyage',
        },
        body: {
          it: 'La notte dell’Aqua Laguna, Iceburg sente una voce e trova la Going Merry abbandonata, che chiede di fare un ultimo viaggio. Lavora tutta la notte per ripararla come può, e la lascia portare al largo dall’onda. Il giorno dopo la nave della Galley-La, con Iceburg a bordo, incontra i Cappello di Paglia di ritorno con [[nico-robin|Nico Robin]]. Quando [[monkey-d-luffy|Rufy]] lo supplica di salvare la Merry, Iceburg gli dice che l’unica cosa che si può fare è lasciarla riposare: è un miracolo di nave, arrivato al suo limite. Rufy si arrende, e la ciurma le dà l’addio.',
          en: 'On the night of the Aqua Laguna, Iceburg hears a voice and finds the abandoned Going Merry, asking to make one last voyage. He works all night to repair her as best he can, and lets the wave carry her out to sea. The next day Galley-La’s ship, with Iceburg aboard, meets the Straw Hats on their way back with [[nico-robin|Nico Robin]]. When [[monkey-d-luffy|Luffy]] begs him to save the Merry, Iceburg tells him that all that can be done is to let her rest: she is a miracle of a ship that has reached her limit. Luffy gives in, and the crew says goodbye to her.',
        },
      },
    },
    {
      episode: 324,
      chapter: 439,
      value: {
        title: {
          it: 'La nave dei mille mari',
          en: 'The ship of a thousand seas',
        },
        body: {
          it: 'Iceburg mostra ai Cappello di Paglia la nave che [[franky|Franky]] ha costruito per loro, e spiega perché Franky non vuole partire. Quando lo hanno messo alle strette, Iceburg gli ricorda che da ragazzo sognava di navigare sulla nave che avrebbe costruito, e gli dice che lui e [[tom|Tom]] lo hanno perdonato: ora deve perdonarsi da solo. Franky scoppia a piangere e si unisce alla ciurma. Per il nome della nave, Iceburg immagina una nave che attraversa mille mari splendendo come il sole: la Thousand Sunny.',
          en: 'Iceburg shows the Straw Hats the ship [[franky|Franky]] has built for them, and explains why Franky will not leave. When they have cornered him, Iceburg reminds him that as a boy he dreamed of sailing on the ship he would build, and tells him that he and [[tom|Tom]] have forgiven him: now he must forgive himself. Franky breaks into tears and joins the crew. For the ship’s name, Iceburg imagines a ship that crosses a thousand seas shining like the sun: the Thousand Sunny.',
        },
      },
    },
  ],
  'kaku': [
    {
      episode: 231,
      chapter: 326,
      value: {
        title: { it: 'Giù dall’isola', en: 'Off the island' },
        body: {
          it: 'Al Dock 1 i Cappello di Paglia conoscono Kaku, caposquadra della Galley-La, che con il suo naso lungo assomiglia parecchio a [[usopp|Usop]]. Saputo dov’è ormeggiata la loro nave, accetta di andare a valutarla, e ci arriva saltando giù dal bordo dell’isola e spiccando un balzo altissimo. Sulla riva, dove [[roronoa-zoro|Zoro]] lo scambia per Usop, si mette a esaminare la Going Merry.',
          en: 'At Dock One the Straw Hats meet Kaku, a Galley-La foreman whose long nose makes him look a lot like [[usopp|Usopp]]. Told where their ship is moored, he agrees to go and assess her, and gets there by jumping off the edge of the island and leaping high into the air. On the shore, where [[roronoa-zoro|Zoro]] mistakes him for Usopp, he starts looking over the Going Merry.',
        },
      },
    },
    {
      episode: 233,
      chapter: 328,
      value: {
        title: { it: 'Irreparabile', en: 'Beyond repair' },
        body: {
          it: 'Kaku torna dalla Going Merry con il suo verdetto. Quando [[monkey-d-luffy|Rufy]] offre tutti i soldi che vogliono per ripararla, Kaku gli dice che è un miracolo che sia arrivata fino a Water Seven. Ma la chiglia è spezzata, nemmeno la Galley-La può ripararla, e la nave non arriverebbe mai alla prossima isola.',
          en: 'Kaku comes back from the Going Merry with his verdict. When [[monkey-d-luffy|Luffy]] offers as much money as they want to repair her, Kaku tells him that it is a miracle she made it to Water Seven at all. But her keel is broken, not even Galley-La can repair her, and she would never reach the next island.',
        },
      },
    },
    {
      episode: 239,
      chapter: 338,
      value: {
        title: { it: 'Scalpelli al Dock 1', en: 'Chisels at Dock One' },
        body: {
          it: 'La mattina dopo gli spari contro [[iceburg|Iceburg]], Kaku e [[peepley-lulu|Peepley Lulu]] concludono che non si è trattato di una rapina, e che dietro potrebbe esserci il Governo. Poi Iceburg fa il nome di [[nico-robin|Nico Robin]], e Kaku ne deduce che i colpevoli sono i Cappello di Paglia. Al Dock 1 i carpentieri interrompono uno scontro tra [[monkey-d-luffy|Rufy]] e [[franky|Franky]]. Kaku scavalca Franky con un salto mortale, lo afferra quando [[tilestone|Tilestone]] lo manda in aria e lo sbatte a terra, poi lancia a Rufy uno scalpello che gli taglia la guancia e lo inchioda al muro con altri. Franky spazza via tutti e distrugge il cantiere, e i due scappano.',
          en: 'The morning after [[iceburg|Iceburg]] is shot, Kaku and [[peepley-lulu|Peepley Lulu]] agree that it was no robbery, and that the Government may be behind it. Then Iceburg names [[nico-robin|Nico Robin]], and Kaku concludes that the Straw Hats are to blame. At Dock One the shipwrights break up a fight between [[monkey-d-luffy|Luffy]] and [[franky|Franky]]. Kaku back-flips over Franky, catches him when [[tilestone|Tilestone]] knocks him into the air and throws him to the ground, then throws a chisel at Luffy that cuts his cheek, and pins him to a wall with more. Franky blows them all away and wrecks the yard, and the two escape.',
        },
      },
    },
    THE_MASKS_COME_OFF,
    {
      episode: 246,
      chapter: 349,
      value: {
        title: { it: 'Una diagnosi sincera', en: 'An honest verdict' },
        body: {
          it: 'Quando i Cappello di Paglia irrompono nella camera di [[iceburg|Iceburg]], Kaku e [[kalifa|Califa]] colpiscono [[monkey-d-luffy|Rufy]] con il Rankyaku. [[roronoa-zoro|Zoro]] attacca Kaku, che para le sue spade con due grossi scalpelli, e gli chiede se anche la sua diagnosi della Going Merry era una menzogna. Kaku risponde che sarà anche stato sotto copertura, ma sulla nave era serio. Poi stende Zoro con lo Shigan. Gli agenti lasciano Iceburg legato nella casa in fiamme e se ne vanno.',
          en: 'When the Straw Hats burst into [[iceburg|Iceburg]]’s bedroom, Kaku and [[kalifa|Kalifa]] hit [[monkey-d-luffy|Luffy]] with Rankyaku. [[roronoa-zoro|Zoro]] attacks Kaku, who blocks his swords with two large chisels, and asks whether his verdict on the Going Merry was a lie as well. Kaku answers that he may have been under cover, but he was serious about the ship. Then he drops Zoro with Shigan. The agents leave Iceburg tied up in the burning house and go.',
        },
      },
    },
    {
      episode: 251,
      chapter: 359,
      value: {
        title: { it: 'In mezzo all’Aqua Laguna', en: 'Into the Aqua Laguna' },
        body: {
          it: 'Al covo di [[franky|Franky]], Kaku riconosce [[usopp|Usop]] come uno dei Cappello di Paglia e lo batte senza fatica. Visto che Usop non ha smesso di fare il pirata, decide che andrà anche lui all’isola giudiziaria insieme a Franky, e lo fa legare da [[kalifa|Califa]]. Poi si avvicina alla Going Merry, ripete che la sua diagnosi era vera e che quella nave va demolita, e apre le porte del capannone: la Merry finisce in mezzo alle onde, sotto gli occhi di Usop.',
          en: 'At [[franky|Franky]]’s hideout, Kaku recognises [[usopp|Usopp]] as one of the Straw Hats and beats him with ease. Since Usopp has not given up being a pirate, he decides that Usopp is going to the judicial island with Franky, and has [[kalifa|Kalifa]] tie him up. Then he goes over to the Going Merry, repeats that his verdict was true and that the ship should be scrapped, and opens the shed doors: the Merry is sent out into the waves, before Usopp’s eyes.',
        },
      },
    },
    TOGETHER_AGAIN,
    {
      episode: 287,
      chapter: 402,
      value: {
        title: { it: 'Una giraffa nella torre', en: 'A giraffe in the tower' },
        body: {
          it: 'Ogni agente custodisce la chiave di un paio di manette di agalmatolite, e solo una apre quelle di [[nico-robin|Nico Robin]]. Kaku affronta [[roronoa-zoro|Zoro]], che vuole la sua chiave, con due spade e il frutto che ha mangiato. Cercando di prendere la forma di mezza giraffa si trasforma invece in una giraffa intera, e lui e Zoro sfondano il pavimento, finendo nella stanza dove [[jabra|Jabura]] affronta [[usopp|Usop]], mascherato da Sogeking. Jabura non riesce a smettere di ridere. Kaku trova la forma che cercava e, furioso, sferra un colpo che taglia in due la torre. Nella confusione, un paio di manette lanciato da Sogeking finisce per legare Sogeking a Zoro. Né la chiave di Kaku né quella di Jabura le apre, e i due agenti si sfidano: vince chi uccide per primo i pirati.',
          en: 'Each agent guards the key to a pair of seastone cuffs, and only one opens [[nico-robin|Nico Robin]]’s. Kaku takes on [[roronoa-zoro|Zoro]], who wants his key, with two swords and the fruit he has eaten. Trying to take his half-giraffe form, he turns into a whole giraffe instead, and he and Zoro crash through the floor into the room where [[jabra|Jabra]] faces [[usopp|Usopp]], masked as Sogeking. Jabra cannot stop laughing. Kaku finds the form he wanted and, furious, unleashes a blow that slices the tower in two. In the chaos, a pair of cuffs thrown by Sogeking ends up locking Sogeking to Zoro. Neither Kaku’s key nor Jabra’s opens them, and the two agents make it a contest: whoever kills the pirates first wins.',
        },
      },
    },
    {
      episode: 300,
      chapter: 418,
      value: {
        title: { it: 'Licenziato', en: 'Fired' },
        body: {
          it: 'Con la forma di giraffa e il suo stile a quattro spade Kaku mette in difficoltà [[roronoa-zoro|Zoro]], finché Zoro non scatena una tecnica nuova, Asura, e lo abbatte. Zoro gli riferisce un messaggio di [[paulie|Pauly]]: Kaku e tutto il CP9 sono licenziati. Kaku dice che gli dispiace non poter più fare il carpentiere, perché quel lavoro gli piaceva davvero. Zoro gli risponde che c’è sempre lo zoo. Kaku ride, gli consegna la sua chiave e sviene.',
          en: 'With his giraffe form and his Four Sword Style Kaku keeps [[roronoa-zoro|Zoro]] in trouble, until Zoro unleashes a new technique, Asura, and cuts him down. Zoro passes on a message from [[paulie|Paulie]]: Kaku and the rest of CP9 are fired. Kaku says he is sorry he can no longer be a shipwright, because he truly enjoyed the work. Zoro tells him there is always the zoo. Kaku laughs, hands over his key and passes out.',
        },
      },
    },
    {
      episode: 886,
      chapter: 907,
      value: {
        title: { it: 'Al Reverie', en: 'At the Reverie' },
        body: {
          it: 'A Marijoa, durante il Reverie, Kaku è con [[rob-lucci|Lucci]] e [[stussy|Stussy]] quando [[saint-charloss|Charloss]] cerca di prendersi [[shirahoshi|Shirahoshi]] come animale da compagnia. Lucci ferma [[sai|Sai]] e [[leo|Leo]] prima che lo attacchino, e Kaku spiega loro che fermandoli hanno salvato molti paesi: i Nobili Mondiali non vanno sfidati. Quando [[neptune|Nettuno]] si prepara ad attaccare, Charloss ordina agli agenti di ucciderlo, finché [[donquixote-mjosgard|Myosgard]] non colpisce il suo pari e fa liberare Shirahoshi.',
          en: 'At Mary Geoise, during the Reverie, Kaku is with [[rob-lucci|Lucci]] and [[stussy|Stussy]] when [[saint-charloss|Charloss]] tries to take [[shirahoshi|Shirahoshi]] as his pet. Lucci stops [[sai|Sai]] and [[leo|Leo]] before they can attack him, and Kaku explains to them that by being stopped they have saved many countries: the World Nobles must not be challenged. When [[neptune|Neptune]] prepares to attack, Charloss orders the agents to kill him, until [[donquixote-mjosgard|Mjosgard]] strikes his fellow World Noble down and has Shirahoshi set free.',
        },
      },
    },
    {
      episode: 1100,
      chapter: 1069,
      value: {
        title: { it: 'Senza autorizzazione', en: 'Without permission' },
        body: {
          it: 'Kaku arriva a Egghead con [[rob-lucci|Lucci]] e [[stussy|Stussy]] per riportare [[s-bear|S-Bear]] e uccidere [[vegapunk|Vegapunk]]. Quando gli negano l’accesso, si lamenta del lungo viaggio e chiede almeno un tè. Sbarcati grazie al potere di S-Bear, prova a raggiungere il laboratorio con il Geppo e viene abbattuto da un raggio delle difese dell’isola. Quando arriva [[monkey-d-luffy|Rufy]], Kaku dice a Lucci che senza un’autorizzazione non possono combatterlo, ora che è un Imperatore. Lucci combatte lo stesso. Quando [[sentomaru|Sentomaru]] rivolge i Seraphim contro gli agenti, Kaku capisce che l’autorità di Sentomaru vale più della loro, e maledice il compagno che agisce senza pensare.',
          en: 'Kaku comes to Egghead with [[rob-lucci|Lucci]] and [[stussy|Stussy]] to return [[s-bear|S-Bear]] and to kill [[vegapunk|Vegapunk]]. Refused entry, he complains about the long journey and asks at least for some tea. Once ashore by S-Bear’s power, he tries to reach the laboratory with Geppo and is shot down by a beam from the island’s defences. When [[monkey-d-luffy|Luffy]] arrives, Kaku tells Lucci they cannot fight him without permission, now that he is an Emperor. Lucci fights anyway. When [[sentomaru|Sentomaru]] turns the Seraphim against the agents, Kaku realises that Sentomaru’s authority outranks theirs, and curses his partner for acting without thinking.',
        },
      },
    },
    {
      episode: 1105,
      chapter: 1073,
      value: {
        title: { it: 'Di nuovo Zoro', en: 'Zoro again' },
        body: {
          it: 'Quando le difese si spengono, Kaku e gli altri agenti salgono al laboratorio con il Geppo. Lì Kaku lancia una lama d’aria contro la Thousand Sunny, e a fermarla è [[roronoa-zoro|Zoro]], seccato di essere stato svegliato. Kaku risveglia il suo frutto, sicuro che stavolta vincerà, ma Zoro, che a Wano ha già combattuto contro dei mostri, para i suoi attacchi e lo sbatte a terra. Kaku si rialza illeso, mentre i Seraphim distruggono il laboratorio. Poi [[stussy|Stussy]] lo morde sul collo: lui si addormenta, e lei gli mette le manette di agalmatolite.',
          en: 'When the defences switch off, Kaku and the other agents use Geppo to reach the laboratory. There Kaku sends a blade of air at the Thousand Sunny, and the one who stops it is [[roronoa-zoro|Zoro]], annoyed at being woken from his nap. Kaku awakens his fruit, sure that this time he will win, but Zoro, who has fought monsters in Wano, blocks his attacks and throws him down. Kaku gets up unhurt while the Seraphim wreck the laboratory. Then [[stussy|Stussy]] bites him on the neck; he falls asleep, and she locks him in seastone cuffs.',
        },
      },
    },
    A_TRUCE_IN_CUFFS,
    {
      episode: 1125,
      chapter: 1091,
      value: {
        title: { it: 'In una bolla', en: 'Inside a bubble' },
        body: {
          it: 'Ancora su una barella dopo la sconfitta contro due Seraphim, Kaku se ne lamenta, e [[rob-lucci|Lucci]] gli dice di riposare. Poi Lucci colpisce per uccidere [[vegapunk|Vegapunk]], ma [[stussy|Stussy]] si mette in mezzo e prende il colpo al suo posto. Prima che Kaku possa fare qualcosa, [[sanji|Sanji]] lo intrappola in una bolla.',
          en: 'Still on a stretcher after his defeat by two Seraphim, Kaku grumbles about it, and [[rob-lucci|Lucci]] tells him to rest. Then Lucci strikes to kill [[vegapunk|Vegapunk]], but [[stussy|Stussy]] leaps in the way and takes the blow. Before Kaku can do anything, [[sanji|Sanji]] traps him in a bubble.',
        },
      },
    },
    {
      episode: 1151,
      chapter: 1119,
      value: {
        title: { it: 'Non siamo amici', en: 'Not friends' },
        body: {
          it: 'A Egghead, [[stussy|Stussy]] libera Kaku dalla bolla in cui l’aveva intrappolato [[sanji|Sanji]], e gli offre la sua amicizia. Kaku la rifiuta: per lui era una collega da rispettare, spietata come lui, mai un’amica. Poi le dice di andarsene: quando arriverà [[rob-lucci|Lucci]], non potrà impedirgli di ucciderla per il suo tradimento.',
          en: 'On Egghead, [[stussy|Stussy]] lets Kaku out of the bubble [[sanji|Sanji]] trapped him in, and offers him her friendship. Kaku turns her down: to him she was a colleague to respect, as cold-blooded as he is, never a friend. Then he tells her to go: when [[rob-lucci|Lucci]] comes, he will not be able to stop him from killing her for her betrayal.',
        },
      },
    },
  ],
  'kalifa': [
    A_CLIENT_WHO_WONT_PAY,
    {
      episode: 232,
      chapter: 327,
      value: {
        title: { it: 'La segretaria di Iceburg', en: 'Iceburg’s secretary' },
        body: {
          it: 'Al Dock 1 Califa riconosce i Cappello di Paglia per [[iceburg|Iceburg]]: sono pirati, e alcuni hanno una taglia. Quando lui dice che non ha voglia di fare gli impegni della giornata, lei li annulla tutti. Quando i pirati gli mancano di rispetto, Califa li prende a calci, e ne finisce colpito anche Iceburg. Dentro il cantiere racconta loro come Iceburg ha unito i cantieri della città nella Galley-La Company.',
          en: 'At Dock One Kalifa identifies the Straw Hats for [[iceburg|Iceburg]]: they are pirates, and some of them carry bounties. When he says he does not feel like doing his duties for the day, she cancels them all. When the pirates show him too little respect, Kalifa kicks them, and Iceburg gets kicked as well. Inside the dock she tells them how Iceburg united the city’s shipyards into the Galley-La Company.',
        },
      },
    },
    THE_MASKS_COME_OFF,
    {
      episode: 251,
      chapter: 359,
      value: {
        title: { it: 'La frusta di spine', en: 'The thorn whip' },
        body: {
          it: 'Al covo di [[franky|Franky]] Califa mette fuori combattimento Kiwi e Mozu, che aprono la porta agli agenti. Quando Franky si lancia contro di lei, [[blueno|Blueno]] lo blocca. Franky dice che i progetti non sono lì, e Califa lo lega con una frusta di spine. Quando [[kaku|Kaku]] decide di portare all’isola giudiziaria anche [[usopp|Usop]], è lei a legarlo.',
          en: 'At [[franky|Franky]]’s hideout Kalifa knocks out Kiwi and Mozu, who answer the door to the agents. When Franky lunges at her, [[blueno|Blueno]] blocks him. Franky says the blueprints are not there, and Kalifa binds him with a thorned whip. When [[kaku|Kaku]] decides to take [[usopp|Usopp]] to the judicial island as well, she is the one who ties him up.',
        },
      },
    },
    TOGETHER_AGAIN,
    {
      episode: 296,
      chapter: 412,
      value: {
        title: { it: 'Bolle di sapone', en: 'Soap bubbles' },
        body: {
          it: 'Nella Torre della Giustizia Califa offre il tè a [[sanji|Sanji]] e, quando lui le chiede la chiave, si domanda dove se la sia nascosta addosso, poi lo stende con un calcio. Sanji non colpisce una donna, e lei lo riduce a terra, liscio e senza forze. Poi tocca a [[nami|Nami]]: le bolle sul pavimento della stanza di Califa le tolgono le forze, e Califa le spiega il suo potere, bolle che lavano via qualsiasi cosa, forza compresa. Nami risponde con i miraggi e i fulmini del suo Clima-Tact. Quando irrompe [[tony-tony-chopper|Chopper]] trasformato in un mostro, Califa lo scambia per Nami. Nami fa piovere per lavarsi via il sapone, e alla fine un fulmine da una nuvola preparata prima mette Califa fuori combattimento. La sua chiave, la numero due, è quella che libera [[roronoa-zoro|Zoro]] e Sogeking dalle manette.',
          en: 'In the Tower of Justice Kalifa serves [[sanji|Sanji]] tea and, when he asks for her key, wonders aloud where on her body she has hidden it, then kicks him across the room. Sanji will not strike a woman, and she leaves him on the floor, smooth and drained. Then [[nami|Nami]] steps in: the bubbles on the floor of Kalifa’s room drain her strength, and Kalifa explains her power, bubbles that wash away anything, strength included. Nami answers with the mirages and lightning of her Clima-Tact. When [[tony-tony-chopper|Chopper]] bursts in as a monster, Kalifa mistakes him for Nami. Nami makes it rain to wash the soap off, and in the end lightning from a cloud she set up earlier strikes Kalifa and knocks her out. Her key, number two, is the one that frees [[roronoa-zoro|Zoro]] and Sogeking from their cuffs.',
        },
      },
    },
    THE_PRINCESS_UNDER_GUARD,
  ],
  'blueno': [
    AT_BLUENOS_BAR,
    THE_MASKS_COME_OFF,
    {
      episode: 250,
      chapter: 358,
      value: {
        title: { it: 'Il covo di Franky', en: 'Franky’s hideout' },
        body: {
          it: 'Gli agenti vanno al covo di [[franky|Franky]] a cercare i progetti. Quando Franky si lancia contro [[kalifa|Califa]], Blueno lo blocca con il Tekkai, ma Franky lo solleva da terra, e a fermarlo deve essere [[rob-lucci|Lucci]]. Più tardi Blueno tira fuori un lumacofono, e Lucci dice a Franky che il loro capo vuole parlargli.',
          en: 'The agents go to [[franky|Franky]]’s hideout for the blueprints. When Franky lunges at [[kalifa|Kalifa]], Blueno stops him with Tekkai, but Franky lifts him off the ground, and it is [[rob-lucci|Lucci]] who has to stop him. Later Blueno brings out a Transponder Snail, and Lucci tells Franky that their chief wants to speak to him.',
        },
      },
    },
    {
      episode: 263,
      chapter: 374,
      value: {
        title: { it: 'Una porta nell’aria', en: 'A door in the air' },
        body: {
          it: 'Sul Puffing Tom diretto all’isola giudiziaria, [[sanji|Sanji]], [[franky|Franky]] e [[usopp|Usop]], mascherato da Sogeking, si sono staccati con il vagone di [[nico-robin|Nico Robin]], ma la frusta di [[kalifa|Califa]] lo riaggancia e Blueno lo tira indietro. Un calcio di Sanji quasi sfonda il suo Tekkai. Allora Blueno apre una porta nell’aria, ricompare alle spalle di Sanji e lo manda a terra, poi mette fuori combattimento anche Sogeking. Robin, di sua volontà, torna dagli agenti passando per la sua porta. Blueno spiega a Sanji che, tanti anni fa, un Buster Call ha cancellato un’isola intera e Robin è stata l’unica a sopravvivere. Poi sparisce.',
          en: 'On the Puffing Tom bound for the judicial island, [[sanji|Sanji]], [[franky|Franky]] and [[usopp|Usopp]], masked as Sogeking, have cut loose with [[nico-robin|Nico Robin]]’s carriage, but [[kalifa|Kalifa]]’s whip catches it and Blueno pulls it back. A kick from Sanji nearly breaks through his Tekkai. So Blueno opens a door in the air, reappears behind Sanji and knocks him down, then knocks Sogeking down too. Robin goes back to the agents of her own will, through his door. Blueno tells Sanji that long ago a Buster Call wiped out a whole island, and Robin was its only survivor. Then he vanishes.',
        },
      },
    },
    TOGETHER_AGAIN,
    {
      episode: 273,
      chapter: 388,
      value: {
        title: { it: 'Tekkai Gou', en: 'Tekkai Gou' },
        body: {
          it: 'Blueno affronta [[monkey-d-luffy|Rufy]] sul tetto del tribunale. Rufy tiene il passo della sua velocità e devia il suo Rankyaku. Poi dal suo corpo esce vapore, e i suoi colpi arrivano più veloci di quanto Blueno riesca a seguire: Blueno capisce che Rufy ha imparato il Soru. Si nasconde dietro una porta nell’aria e attacca dall’alto, ma Rufy gli è già alle spalle. Blueno incassa in pieno un Jet Bazooka con il suo Tekkai più duro, il Tekkai Gou, e resta in piedi; poi crolla.',
          en: 'Blueno takes on [[monkey-d-luffy|Luffy]] on the courthouse roof. Luffy keeps up with his speed and turns his Rankyaku aside. Then steam rises from his body, and his blows come faster than Blueno can follow: Blueno realises that Luffy has learned Soru. He hides behind a door in the air and attacks from above, but Luffy is already behind him. Blueno takes a Jet Bazooka head on with his hardest Tekkai, Tekkai Gou, and stays on his feet; then he collapses.',
        },
      },
    },
    THE_PRINCESS_UNDER_GUARD,
  ],
  'tom': [
    {
      episode: 248,
      chapter: 357,
      value: {
        title: { it: 'Dieci anni per un treno', en: 'Ten years for a train' },
        body: {
          it: 'Tom guida Tom’s Workers a Water Seven con la segretaria [[kokoro|Kokoro]] e due allievi, [[iceburg|Iceburg]] e il giovane Cutty Flam, che litigano in continuazione. Per aver costruito la nave di [[gold-roger|Gold Roger]] finisce sotto processo, e davanti al giudice promette di costruire un treno che corra sul mare, la speranza dell’isola, ammettendo che ci vorranno dieci anni. Il giudice sospende l’esecuzione per dieci anni, e a casa Tom ci ride sopra. Il treno del mare viene finito, e parte per la sua prima corsa.',
          en: 'Tom runs Tom’s Workers in Water Seven with his secretary [[kokoro|Kokoro]] and two apprentices, [[iceburg|Iceburg]] and the young Cutty Flam, who quarrel all the time. For building the ship of [[gold-roger|Gold Roger]] he is put on trial, and before the judge he promises to build a train that runs across the sea, the island’s hope, admitting that it will take ten years. The judge stays his execution for ten years, and back home Tom laughs about it. The Sea Train is finished, and sets off on its first run.',
        },
      },
    },
    {
      episode: 249,
      chapter: 357,
      value: {
        title: { it: 'I progetti di Pluton', en: 'The Pluton blueprints' },
        body: {
          it: 'Poco prima del processo, un agente del Governo Mondiale va da Tom per certi progetti. Tom dice di non saperne niente, e quando l’agente tira in ballo i suoi rapporti con Roger, gli risponde che il Governo lo sa già e lo manda via a informarsi meglio. Poi tira fuori i progetti di Pluton e li affida ai suoi allievi: ora che il Governo ne è al corrente, con lui non sono più al sicuro. [[iceburg|Iceburg]] accetta di custodirli, mentre Cutty Flam vuole costruire l’arma. Poi Tom mostra loro un avviso di taglia di [[nico-robin|Nico Robin]].',
          en: 'Shortly before his trial, an agent of the World Government comes to see Tom about some blueprints. Tom says he knows nothing about them, and when the agent brings up his dealings with Roger, Tom tells him that the Government already knows and sends him off to look into it. Then he takes out the blueprints of Pluton and gives them to his apprentices: now that the Government knows about them, they are no longer safe with him. [[iceburg|Iceburg]] agrees to look after them, while Cutty Flam wants to build the weapon. Then Tom shows them a wanted poster of [[nico-robin|Nico Robin]].',
        },
      },
    },
    {
      episode: 250,
      chapter: 357,
      value: {
        title: { it: 'Fiero di quella nave', en: 'Proud of that ship' },
        body: {
          it: 'Il giorno in cui Tom deve essere prosciolto, le navi da guerra di Cutty Flam attaccano la nave giudiziaria, e un agente del Governo accusa Tom’s Workers. Quando Cutty Flam dice che quelle non sono navi sue, Tom spezza le manette e lo colpisce: non deve rinnegare le navi che ha costruito. Poi Tom aggredisce l’agente e i Marines gli sparano. Confessa l’attacco e chiede che il perdono guadagnato con il treno valga per quello. Così torna a dover rispondere della nave del Re dei Pirati, e dice di essere fiero di averla costruita. Solo Tom viene portato via, sul treno che ha costruito lui stesso.',
          en: 'On the day Tom is to be cleared, Cutty Flam’s warships attack the judicial ship, and an agent of the Government blames Tom’s Workers. When Cutty Flam says those are not his ships, Tom breaks his cuffs and punches him: he must not disown the ships he has built. Then Tom attacks the agent and the Marines shoot him. He confesses to the attack and asks that the pardon he earned with the train cover it instead. That leaves him to answer for the Pirate King’s ship, and he says he is proud to have built it. Only Tom is taken away, on the train he built himself.',
        },
      },
    },
    {
      episode: 267,
      chapter: 379,
      value: {
        title: { it: 'Un morso per Tom', en: 'A bite for Tom' },
        body: {
          it: 'Nella Torre della Giustizia, [[spandam|Spandam]], capo del CP9, si fa portare davanti i suoi due prigionieri, [[franky|Franky]] e [[nico-robin|Nico Robin]], e si prende gioco di Tom. Franky, che è stato allievo di Tom, non lo sopporta: incatenato com’è, si scaglia contro Spandam e gli morde la testa, finché uno degli agenti non lo mette a terra.',
          en: 'In the Tower of Justice, [[spandam|Spandam]], the head of CP9, has his two prisoners, [[franky|Franky]] and [[nico-robin|Nico Robin]], brought before him, and mocks Tom. Franky, who was Tom’s apprentice, will not stand for it: chained as he is, he lunges at Spandam and bites his head, until one of the agents brings him down.',
        },
      },
    },
  ],
  'spandam': [
    {
      episode: 249,
      chapter: 360,
      value: {
        title: { it: 'Un agente del CP5', en: 'An agent of CP5' },
        body: {
          it: 'Anni prima, Spandam, a capo del CP5, arriva a Water Seven e, prima ancora di presentarsi, viene colpito da una palla di cannone sparata dalla nuova nave da guerra di Cutty Flam. Chiede a [[tom|Tom]] i progetti di un’arma antica; Tom gli dice di informarsi meglio e lo manda via. Quando Spandam scopre che il giudice probabilmente farà cadere le accuse contro Tom grazie al treno del mare, i suoi uomini usano le navi da guerra di Cutty Flam per seminare distruzione.',
          en: 'Years earlier, Spandam, the head of CP5, arrives in Water Seven and, before he can even introduce himself, is hit by a cannonball fired from Cutty Flam’s newest warship. He asks [[tom|Tom]] for the blueprints of an ancient weapon; Tom tells him to do his research and sends him away. When Spandam learns that the judge will likely drop the charges against Tom thanks to the Sea Train, his men turn Cutty Flam’s warships loose to wreak havoc.',
        },
      },
    },
    {
      episode: 250,
      chapter: 360,
      value: {
        title: { it: 'L’uomo che arrestò Tom', en: 'The man who arrested Tom' },
        body: {
          it: 'Il giorno in cui [[tom|Tom]] deve essere prosciolto, la nave giudiziaria viene attaccata dalle navi da guerra di Cutty Flam, e Spandam dà la colpa a Tom’s Workers, anche se Cutty Flam accusa proprio lui. Quando Tom si prende la colpa da solo, Cutty Flam spacca la faccia a Spandam con un’arma da fuoco, e poco dopo finisce travolto dal treno che porta via Tom. Anni dopo, ormai capo del CP9, Spandam parla a [[franky|Franky]] attraverso il lumacofono di [[blueno|Blueno]], si rovescia addosso il caffè e gli rivela di essere l’uomo che arrestò Tom. Poi ordina ai suoi agenti di portargli Franky all’isola giudiziaria.',
          en: 'On the day [[tom|Tom]] is to be cleared, Cutty Flam’s warships attack the judicial ship, and Spandam blames Tom’s Workers, though Cutty Flam accuses him of it. When Tom takes the blame alone, Cutty Flam smashes Spandam’s face with a gun, and soon after is run down by the train that carries Tom away. Years later, now chief of CP9, Spandam speaks to [[franky|Franky]] over [[blueno|Blueno]]’s Transponder Snail, spills his coffee on himself and reveals that he is the man who arrested Tom. Then he orders his agents to bring Franky to the judicial island.',
        },
      },
    },
    {
      episode: 272,
      chapter: 386,
      value: {
        title: { it: 'Un patto tradito', en: 'A deal betrayed' },
        body: {
          it: 'Nella Torre della Giustizia, Spandam gongola davanti a [[franky|Franky]] e [[nico-robin|Nico Robin]], ormai prigionieri. Racconta che è stato [[kuzan|Aokiji]] ad avvertirlo dell’arrivo di Robin a Water Seven, e a dargli il potere di chiamare un Buster Call; quando Robin gli chiede perché Aokiji si fidi di lui, la prende a pugni. Fa recitare a [[rob-lucci|Lucci]] il patto stretto con Robin: i Cappello di Paglia potevano lasciare Water Seven sani e salvi, e lo hanno fatto, quindi ora non sono più protetti. Più tardi arriva una chiamata d’emergenza, rimasta senza risposta perché il suo lumacofono era staccato: i Cappello di Paglia hanno invaso l’isola, e dalla finestra Spandam vede Blueno sul tetto del tribunale.',
          en: 'In the Tower of Justice, Spandam gloats over [[franky|Franky]] and [[nico-robin|Nico Robin]], now his prisoners. He tells them that [[kuzan|Aokiji]] warned him Robin was coming to Water Seven, and gave him the power to call a Buster Call; when Robin asks why Aokiji would trust him, he punches her. He has [[rob-lucci|Lucci]] recite the deal Robin made: the Straw Hats could leave Water Seven safely, and they have, so they are no longer protected. Later an emergency call gets through, unanswered until now because his Transponder Snail was off the hook: the Straw Hats have stormed the island, and from the window Spandam sees Blueno on the courthouse roof.',
        },
      },
    },
    {
      episode: 284,
      chapter: 400,
      value: {
        title: { it: 'I progetti bruciano', en: 'The blueprints burn' },
        body: {
          it: 'Quando vede Blueno sconfitto, Spandam va nel panico e chiama a raccolta il CP9. [[nico-robin|Nico Robin]] grida ai Cappello di Paglia che vuole morire, e lui ne gode. Minaccia di chiamare il Buster Call e spiega che oltre 170 paesi stanno con il Governo Mondiale, tutti nemici di Robin. [[monkey-d-luffy|Rufy]] fa bruciare la bandiera del Governo, e Spandam grida che nessuno può sopravvivere con il mondo intero contro. Poi Robin grida che vuole vivere. Spandam scappa trascinandola con sé, ma si trova davanti [[franky|Franky]], che gli mostra i progetti di Pluton, nascosti nel suo corpo fin dall’inizio, e li brucia. Furioso, Spandam spinge Franky giù dalla torre.',
          en: 'When he sees Blueno beaten, Spandam panics and calls CP9 together. [[nico-robin|Nico Robin]] shouts to the Straw Hats that she wants to die, and he enjoys it. He threatens to call the Buster Call and explains that over 170 nations stand with the World Government, every one of them Robin’s enemy. [[monkey-d-luffy|Luffy]] has the Government’s flag burned, and Spandam yells that no one can survive with the whole world against them. Then Robin shouts that she wants to live. Spandam flees, dragging her along, but runs into [[franky|Franky]], who shows him the blueprints of Pluton, hidden in his body all along, and burns them. Furious, Spandam pushes Franky off the tower.',
        },
      },
    },
    {
      episode: 301,
      chapter: 420,
      value: {
        title: { it: 'Lo schiaffo di Robin', en: 'Robin’s slap' },
        body: {
          it: 'Mentre trascina [[nico-robin|Nico Robin]] verso le Porte della Giustizia, Spandam parla nel lumacofono sbagliato e chiama il Buster Call per sbaglio. Lungo il Ponte dell’Esitazione la tira per i capelli e si vanta di essere il figlio di [[spandine|Spandine]], l’uomo che le ha rovinato la vita. Quasi arrivato alle Porte, viene colpito da lontano da un colpo di Sogeking. [[franky|Franky]] libera Robin con le chiavi, e Spandam scopre che il CP9 è stato battuto. Robin lo prende a schiaffi fino a stordirlo.',
          en: 'Dragging [[nico-robin|Nico Robin]] towards the Gates of Justice, Spandam speaks into the wrong Transponder Snail and calls the Buster Call by mistake. Along the Bridge of Hesitation he pulls her by the hair and boasts that he is the son of [[spandine|Spandine]], the man who ruined her life. Almost at the Gates, he is hit from afar by a shot from Sogeking. [[franky|Franky]] frees Robin with the keys, and Spandam learns that CP9 has been beaten. Robin slaps him senseless.',
        },
      },
    },
    {
      episode: 311,
      chapter: 429,
      value: {
        title: { it: 'Una schiena spezzata', en: 'A broken back' },
        body: {
          it: 'Mentre i Cappello di Paglia fuggono a bordo della Going Merry, Spandam, gonfio di lividi, ordina alle navi di aprire il fuoco, sostenendo che Aokiji lo ha autorizzato anche con [[nico-robin|Nico Robin]] a bordo. È un’altra bugia. Robin lo vede, e con il suo potere gli spezza la schiena.',
          en: 'As the Straw Hats escape aboard the Going Merry, Spandam, swollen with bruises, orders the ships to open fire, claiming that Aokiji allowed it even with [[nico-robin|Nico Robin]] aboard. It is another lie. Robin sees him, and with her power she breaks his back.',
        },
      },
    },
    {
      episode: 746,
      chapter: 801,
      value: {
        title: { it: 'Nel CP0', en: 'In CP0' },
        body: {
          it: 'Anni dopo, Spandam è un agente del CP0, al fianco di [[rob-lucci|Lucci]]. I due sono a Dressrosa a cercare le armi portate di nascosto sull’isola, ma non ne trovano: un rapporto li informa che quelle rimaste sono state rubate tutte, con ogni probabilità dall’Armata Rivoluzionaria.',
          en: 'Years later, Spandam is an agent of CP0, at [[rob-lucci|Lucci]]’s side. The two are on Dressrosa, looking for the weapons smuggled onto the island, but they find none: a report tells them that the weapons left there have all been stolen, most likely by the Revolutionary Army.',
        },
      },
    },
  ],
  'jabra': [
    TOO_MANY_DEAD,
    TOGETHER_AGAIN,
    {
      episode: 289,
      chapter: 406,
      value: {
        title: {
          it: 'Una gara tra lupo e giraffa',
          en: 'A wolf and a giraffe race',
        },
        body: {
          it: 'Quando [[usopp|Usop]], mascherato da Sogeking, entra nella sua stanza, Jabura sta dormendo con la chiave davanti a sé. Si sveglia, lo scaraventa dall’altra parte della stanza e lo riconosce: è il cecchino che ha incendiato la bandiera del Governo. Poi dal soffitto cadono [[roronoa-zoro|Zoro]] e una giraffa gigante, che è [[kaku|Kaku]], e Jabura non riesce a smettere di ridere. Nella confusione Zoro e Sogeking restano ammanettati insieme. Né la chiave di Jabura né quella di Kaku apre le manette, e i due agenti fanno a gara a chi uccide per primo i pirati, litigando a ogni passo. Per difendersi, Zoro combatte tenendo Sogeking in mano come una spada.',
          en: 'When [[usopp|Usopp]], masked as Sogeking, walks into his room, Jabra is asleep with his key in front of him. He wakes, sends him flying across the room and recognises him: he is the sniper who set the Government’s flag on fire. Then [[roronoa-zoro|Zoro]] and a huge giraffe, who is [[kaku|Kaku]], crash through the ceiling, and Jabra cannot stop laughing. In the chaos Zoro and Sogeking end up cuffed together. Neither Jabra’s key nor Kaku’s opens the cuffs, and the two agents race to see who kills the pirates first, bickering every step of the way. To fight back, Zoro holds Sogeking in his hand like a sword.',
        },
      },
    },
    {
      episode: 298,
      chapter: 415,
      value: {
        title: { it: 'La sorella perduta', en: 'The long-lost sister' },
        body: {
          it: 'Mentre [[roronoa-zoro|Zoro]] combatte contro [[kaku|Kaku]], [[usopp|Usop]], mascherato da Sogeking, sfida Jabura, che gli getta la sua chiave ai piedi e lo attacca quando lui si china a prenderla. Prima che Jabura lo finisca, arriva [[sanji|Sanji]] e lo manda dall’altra parte della stanza con un calcio. Jabura gli tiene testa con il suo Tekkai e, quando Sanji riesce a colpirlo, gli lancia la chiave ai piedi e gli racconta che [[nico-robin|Nico Robin]] è la sua sorellina perduta. Sanji non ci casca, lo colpisce e si prende la chiave. Jabura lo insegue con il Soru e il Geppo, ma i calci infuocati di Sanji sfondano il suo Tekkai, e un ultimo calcio in faccia lo mette fuori combattimento.',
          en: 'While [[roronoa-zoro|Zoro]] fights [[kaku|Kaku]], [[usopp|Usopp]], masked as Sogeking, challenges Jabra, who throws his key at his feet and attacks him when he reaches for it. Before Jabra can finish him off, [[sanji|Sanji]] arrives and kicks him across the room. Jabra holds his own with his Tekkai and, when Sanji gets through to him, tosses the key at his feet and tells him that [[nico-robin|Nico Robin]] is his long-lost little sister. Sanji does not fall for it, kicks him and takes the key. Jabra chases him with Soru and Geppo, but Sanji’s burning kicks break through his Tekkai, and a final kick to the face knocks him out.',
        },
      },
    },
    THE_PRINCESS_UNDER_GUARD,
  ],
  'kumadori': [
    TOO_MANY_DEAD,
    TOGETHER_AGAIN,
    {
      episode: 293,
      chapter: 408,
      value: {
        title: { it: 'Il frigorifero', en: 'The refrigerator' },
        body: {
          it: 'Nella Torre della Giustizia Kumadori insegue [[nami|Nami]], finché [[tony-tony-chopper|Chopper]] non si mette in mezzo e lo chiude nel portellone del grande frigorifero della cucina. Kumadori si mangia tutto quello che c’è dentro e ne esce grassissimo; con il Seimei Kikan, il controllo totale del corpo che dice di aver imparato in mille anni di addestramento, torna magro all’istante. Poi attacca Chopper con il bastone, con lo Shigan e con i capelli, che muove come mani. Chopper, disperato, prende una terza Rumble Ball e diventa un mostro gigantesco. Gli attacchi di Kumadori non gli fanno nulla, e Chopper lo schianta a terra.',
          en: 'In the Tower of Justice Kumadori chases [[nami|Nami]], until [[tony-tony-chopper|Chopper]] steps in and shuts him in the door of the kitchen’s huge refrigerator. Kumadori eats everything inside and comes out enormously fat; with Seimei Kikan, the total control of the body he says he learned through a thousand years of training, he slims down at once. Then he attacks Chopper with his staff, with Shigan and with his hair, which he moves like hands. Desperate, Chopper takes a third Rumble Ball and turns into a giant monster. Kumadori’s attacks do nothing to him, and Chopper smashes him into the floor.',
        },
      },
    },
    THE_PRINCESS_UNDER_GUARD,
  ],
  'fukurou': [
    TOO_MANY_DEAD,
    TOGETHER_AGAIN,
    {
      episode: 293,
      chapter: 407,
      value: {
        title: { it: 'Pugni da femminuccia', en: 'Wimpy punches' },
        body: {
          it: 'Fukuro accoglie i Cappello di Paglia nella Torre della Giustizia appeso a un angolo del soffitto, e spiega che le chiavi delle manette di [[nico-robin|Nico Robin]] ce le hanno gli agenti: dovranno batterli per averle. Poi affronta [[franky|Franky]], rimasto senza cola: si scambiano pugni e insulti infantili, e Fukuro ha la meglio. Ma [[tony-tony-chopper|Chopper]] passa a Franky la cola del frigorifero, e il suo Strong Hammer manda Fukuro attraverso diversi muri. Fukuro si nasconde con il Soru, Chopper lo scova, e lui, umiliato, trascina Franky in mare. Sull’orlo della cascata Franky gli afferra la caviglia, e Fukuro deve riportarli a riva tutti e due con il Geppo. Lì Franky lo schianta a terra e si prende la sua chiave, la numero quattro.',
          en: 'Fukurou greets the Straw Hats in the Tower of Justice hanging from a corner of the ceiling, and explains that the agents hold the keys to [[nico-robin|Nico Robin]]’s cuffs: they will have to beat them to get them. Then he takes on [[franky|Franky]], who has run out of cola: they trade punches and childish insults, and Fukurou has the better of it. But [[tony-tony-chopper|Chopper]] passes Franky cola from the refrigerator, and his Strong Hammer sends Fukurou through several walls. Fukurou hides with Soru, Chopper finds him, and, humiliated, he drags Franky into the sea. At the edge of the waterfall Franky grabs his ankle, and Fukurou has to carry them both back with Geppo. There Franky smashes him into the ground and takes his key, number four.',
        },
      },
    },
    THE_PRINCESS_UNDER_GUARD,
  ],
  'jaguar-d-saul': [
    {
      episode: 275,
      chapter: 392,
      value: {
        title: {
          it: 'Il gigante sulla spiaggia',
          en: 'The giant on the beach',
        },
        body: {
          it: 'Su una spiaggia, una piccola [[nico-robin|Nico Robin]] trova un gigante arrivato dal mare, che le chiede dell’acqua. È Sauro. Si è fatto male a una gamba, vuole costruirsi una zattera per ripartire e le chiede di non dire a nessuno che è lì. Robin, che sull’isola non ha amici, continua a tornare a trovarlo, e Sauro, con la sua strana risata, le insegna a ridere.',
          en: 'On a beach, a young [[nico-robin|Nico Robin]] finds a giant who has washed in from the sea and asks her for water. He is Saul. He has hurt his leg, means to build a raft and leave, and asks her not to tell anyone he is there. Robin, who has no friends on the island, keeps coming back to see him, and Saul, with his odd laugh, teaches her to laugh.',
        },
      },
    },
    {
      episode: 276,
      chapter: 394,
      value: {
        title: { it: 'La figlia di Olvia', en: 'Olvia’s daughter' },
        body: {
          it: 'Sauro è arrivato su un’isola dopo un naufragio, senza sapere quale sia, e [[nico-robin|Nico Robin]] va a trovarlo per giorni, mentre lui si costruisce una zattera. Quando lei gli parla di sua madre, Sauro capisce di essere a Ohara e che Robin è la figlia di [[nico-olvia|Nico Olvia]], e la avverte che le navi da guerra stanno arrivando per distruggere l’isola.',
          en: 'Saul has washed up on an island after a shipwreck, without knowing which one it is, and [[nico-robin|Nico Robin]] visits him for days while he builds a raft. When she tells him about her mother, Saul realises that he is on Ohara and that Robin is the daughter of [[nico-olvia|Nico Olvia]], and warns her that warships are coming to destroy the island.',
        },
      },
    },
    {
      episode: 278,
      chapter: 397,
      value: {
        title: { it: 'Amici in mare', en: 'Friends at sea' },
        body: {
          it: 'Quando il Buster Call comincia, Sauro, viceammiraglio che ha voltato le spalle al Governo, trova Robin con sua madre, promette a Olvia di proteggere la figlia e porta Robin sulla riva. Le navi dei Marines aprono il fuoco, e lui ne solleva una e la scaglia contro un’altra. Quando [[spandine|Spandine]] rifiuta di far salire Robin sulla nave degli sfollati, Sauro si lancia contro la nave del CP9, ma [[kuzan|Kuzan]] lo ferma. Poi la nave degli sfollati esplode. Mentre cerca di fuggire con Robin, Kuzan lo congela. Prima che il ghiaccio lo ricopra del tutto, Sauro ride e dice a Robin di scappare dall’isola e di trovarsi degli amici in mare.',
          en: 'When the Buster Call begins, Saul, a vice admiral who has turned against the Government, finds Robin with her mother, promises Olvia to protect her daughter and carries Robin to the shore. The Marine ships open fire, and he lifts one and throws it into another. When [[spandine|Spandine]] refuses to let Robin aboard the evacuation ship, Saul charges at the CP9 ship, but [[kuzan|Kuzan]] stops him. Then the evacuation ship explodes. As he tries to flee with Robin, Kuzan freezes him. Before the ice covers him completely, Saul laughs and tells Robin to escape the island and find friends at sea.',
        },
      },
    },
    THE_BOOKS_OF_OHARA,
    {
      episode: 1165,
      chapter: 1135,
      value: {
        title: { it: 'Di nuovo Robin', en: 'Robin again' },
        body: {
          it: 'Su Erbaf Sauro finge di essere crollato a terra per fare uno scherzo a [[nico-robin|Nico Robin]], e solo lei se ne accorge. La guarda da vicino e le dice che ora somiglia tutta a Olvia, e chiama il messaggio di [[vegapunk|Vegapunk]] l’eredità di Ohara. Le racconta che il fuoco dell’isola sciolse il ghiaccio e lui finì in mare. Robin gli chiede di lodarla per essere viva, e lui la abbraccia piangendo. Sauro è felice di conoscere [[monkey-d-luffy|Rufy]] e i Cappello di Paglia, gli amici che sperava lei trovasse. Poi porta [[tony-tony-chopper|Chopper]], [[lilith|Lilith]] e [[jewelry-bonney|Bonney]] alla Biblioteca del Gufo, che custodisce tutti i libri che lui e i giganti hanno salvato da Ohara, e presenta loro [[biblo|Bibelot]], il gufo che vive lì da secoli e ingrandisce i libri perché i giganti possano leggerli.',
          en: 'On Elbaph Saul pretends to have collapsed to play a joke on [[nico-robin|Nico Robin]], and only she sees through it. He takes a close look at her and tells her she looks just like Olvia now, and calls [[vegapunk|Vegapunk]]’s broadcast Ohara’s legacy. He tells her that the island’s fire melted the ice and he fell into the sea. Robin asks him to praise her for being alive, and he hugs her in tears. Saul is glad to meet [[monkey-d-luffy|Luffy]] and the Straw Hats, the friends he hoped she would find. Then he takes [[tony-tony-chopper|Chopper]], [[lilith|Lilith]] and [[jewelry-bonney|Bonney]] to the Owl Library, which holds every book he and the giants saved from Ohara, and introduces them to [[biblo|Biblo]], the owl who has lived there for centuries and makes books bigger so that giants can read them.',
        },
      },
    },
    {
      episode: 1168,
      chapter: 1138,
      value: {
        title: { it: 'L’Harley', en: 'The Harley' },
        body: {
          it: 'Sauro mostra a [[nico-robin|Nico Robin]] e [[tony-tony-chopper|Chopper]] l’Harley, un libro di miti e leggende di Erbaf. Spiega che la storia è divisa in tre capitoli, e che il terzo racconta il mondo di oggi e quello che deve ancora accadere. Le leggende di Nika, aggiunge, sono sparse in tutto il mondo, e hanno una sola cosa in comune: lui compare sempre ridendo a un certo ritmo, che Sauro si mette a imitare. Poi lascia che Robin lo legga.',
          en: 'Saul shows [[nico-robin|Nico Robin]] and [[tony-tony-chopper|Chopper]] the Harley, a book of Elbaph’s myths and legends. He explains that the tale comes in three chapters, and that the third describes the world today and what is yet to come. Legends of Nika, he adds, are scattered all over the world, and have one thing in common: he always appears laughing to a certain rhythm, which Saul starts to imitate. Then he lets Robin read it.',
        },
      },
    },
    {
      episode: 1176,
      chapter: 1146,
      value: {
        title: { it: 'I bambini sonnambuli', en: 'The sleepwalking children' },
        body: {
          it: 'Quando una creatura con le sembianze di Jörmungandr attacca la Scuola Walrus, [[kiba|Kiba]] la colpisce con il suo martello e Sauro la schianta a terra con un pugno rivestito di Haki. Poi trova [[wolf-elbaph|Wolf]], il maestro di ginnastica, gravemente ferito, e vede i bambini allontanarsi nel sonno, mentre dalla foresta escono le loro paure in carne e ossa. Prova ad afferrare uno dei bambini, ma spine invisibili intorno al piccolo gli trafiggono la mano. Prova a fermarli con due scudi e poi con un lazo, finché non compare un Fenrir, che lui sconfigge. I bambini camminano verso le fiamme, e Sauro implora i pompieri di spegnerle; è [[jinbe|Jinbe]] a farlo appena in tempo. Poi scende [[shepherd-sommers|Shepherd Sommers]], e Sauro viene battuto in un attimo.',
          en: 'When a creature shaped like Jörmungandr attacks the Walrus School, [[kiba|Kiba]] strikes it with his hammer and Saul smashes it into the ground with a Haki-coated punch. Then he finds [[wolf-elbaph|Wolf]], the gym teacher, badly hurt, and watches the children walk away in their sleep while their fears come out of the forest in the flesh. He tries to grab one of the children, but invisible thorns around the child stab his hand. He tries to stop them with two shields, then with a lasso, until a Fenrir appears, and he defeats it. The children walk towards the flames, and Saul begs the firefighters to put them out; [[jinbe|Jinbe]] does it just in time. Then [[shepherd-sommers|Shepherd Sommers]] comes down, and Saul is beaten in moments.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
