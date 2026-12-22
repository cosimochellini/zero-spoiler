import type { Dated, Story, Timeline } from '~/data/types'

/*
 * Stories shared by several of the Egghead leads and seat holders (#2138).
 * The archive merges stories filed at one gate under one English title into a
 * single event (#1999), so each is written once and filed under every owner;
 * a shared story links none of its owners.
 */

/** The four deputy commanders on the Momoiro shore. */
const BETS_ON_THE_SHORE: Timeline<Story> = [
  {
    episode: 1116,
    chapter: 1082,
    value: {
      title: { it: 'Scommesse sulla riva', en: 'Bets on the shore' },
      body: {
        it: 'Sulla costa di Momoiro, quattro vicecomandanti dell’Armata Rivoluzionaria guardano una nave che si avvicina all’isola: Ahiru, Ushiano, Jiron e Gambo. Gambo propone una scommessa: è un nemico, o è [[sabo|Sabo]] che finalmente torna? Jiron punta su Sabo. Ahiru alza il braccio meccanico, pronta a sparare se è un nemico. È Sabo, con a bordo i profughi del Regno di Lulusia. Ushiano esulta e Ahiru tira un sospiro di sollievo. Gambo non vuole pagare e accusa Jiron di aver barato con un cannocchiale, e Jiron si mangia il cannocchiale. [[belo-betty|Belo Betty]] accoglie i profughi.',
        en: 'On the coast of Momoiro, four deputy commanders of the Revolutionary Army watch a ship sail towards the island: Ahiru, Ushiano, Jiron and Gambo. Gambo offers a bet: is it an enemy, or is it [[sabo|Sabo]] coming home at last? Jiron bets on Sabo. Ahiru raises her mechanical arm, ready to fire if it is an enemy. It is Sabo, with refugees from the Kingdom of Lulusia on board. Ushiano cheers and Ahiru is relieved. Gambo refuses to pay and accuses Jiron of cheating with a telescope, and Jiron eats the telescope. [[belo-betty|Belo Betty]] welcomes the refugees.',
      },
    },
  },
]

/** The five Elders when Im picks Lulusia. */
const A_TEST_FOR_THE_MOTHER_FLAME: Timeline<Story> = [
  {
    episode: 1120,
    chapter: 1086,
    value: {
      title: {
        it: 'Una prova per la Fiamma Madre',
        en: 'A test for the Mother Flame',
      },
      body: {
        it: 'Dopo la Reverie, i Cinque Astri di Saggezza, nella loro stanza a Mary Geoise, discutono di cosa fare con [[sabo|Sabo]], che ha scoperto troppo, e con Egghead. Poi li chiama [[im|Im]]: è arrivato il momento di provare una delle invenzioni di [[vegapunk|Vegapunk]], la Fiamma Madre. Gli Astri propongono come luogo della prova una foresta; Im vuole il Regno di Lulusia, che è vicino, chiunque ci viva. Saturn dice che se ne occuperà lui. Mars fa notare che il popolo di Lulusia mostra segni di rivolta, e Warcury dice che servirà da lezione. Nusjuro pensa al giorno in cui quel potere sarà loro, e Ju Peter dice che allora la lunga battaglia finirà.',
        en: 'After the Levely, the Five Elders sit in their room at Mary Geoise and discuss what to do about [[sabo|Sabo]], who has learned too much, and about Egghead. Then [[im|Im]] calls them: the time has come to test one of [[vegapunk|Vegapunk]]’s inventions, the Mother Flame. The Elders suggest a forest as the test site; Im wants the Kingdom of Lulusia, close at hand, whoever lives there. Saturn says he will see to it. Mars notes that Lulusia’s people have been showing signs of revolt, and Warcury says it will serve as a lesson. Nusjuro thinks of the day that power is theirs, and Ju Peter says that then the long battle will end.',
      },
    },
  },
]

/** Mars, Warcury, Nusjuro and Ju Peter on York's and Luffy's calls. */
const A_HOSTAGE_ON_THE_LINE: Timeline<Story> = [
  {
    episode: 1124,
    chapter: 1090,
    value: {
      title: { it: 'Un ostaggio al lumacofono', en: 'A hostage on the line' },
      body: {
        it: '[[york|York]] chiama gli Astri di Saggezza e chiede perché la vogliano morta. Mars risponde che è pur sempre una Vegapunk, Nusjuro chiede del CP0 e della ciurma di Cappello di Paglia, e Ju Peter dice che hanno cambiato idea: vogliono che sia lei a rifare la Fiamma Madre. York dice di voler diventare una Nobile Mondiale, e Mars acconsente. Poi li supplica di salvarla da [[monkey-d-luffy|Rufy]]. Subito dopo al lumacofono c’è Rufy: vuole che la flotta si ritiri e lo lasci partire con [[vegapunk|Vegapunk]], e in gioco c’è la vita di York. Mars chiede chi sia ancora vivo dalla sua parte, e [[nico-robin|Robin]] chiude la chiamata. Ju Peter si chiede se quella voce fosse di Nico Robin.',
        en: '[[york|York]] calls the Elders and asks why they want her dead. Mars answers that she is still a Vegapunk, Nusjuro asks about CP0 and the Straw Hats, and Ju Peter says they have changed their minds: they want her to make the Mother Flame again. York says she wants to become a World Noble, and Mars agrees. Then she begs them to save her from [[monkey-d-luffy|Luffy]]. Next it is Luffy on the line: he wants the fleet to pull back and let him leave with [[vegapunk|Vegapunk]], with York’s life as the stake. Mars asks who on his side is still alive, and [[nico-robin|Robin]] cuts the call. Ju Peter wonders whether that voice was Nico Robin’s.',
      },
    },
  },
]

/** The five Elders arrive on Egghead. */
const FIVE_ON_EGGHEAD: Timeline<Story> = [
  {
    episode: 1144,
    chapter: 1110,
    value: {
      title: { it: 'Cinque su Egghead', en: 'Five on Egghead' },
      body: {
        it: 'Schiacciato da [[monkey-d-luffy|Rufy]] insieme a [[borsalino|Kizaru]] e scagliato verso la flotta, Saturn torna indietro a mezz’aria e resta sull’isola. Chiama al suo fianco gli altri quattro Astri di Saggezza, che escono da grandi pentacoli, ognuno in una forma mostruosa. Saturn stesso è un gyuki, per metà bue e per metà ragno. Nusjuro, un cavallo scheletrico chiamato bakotsu, assume una forma per metà umana e attraversa l’isola al galoppo. Con la spada colpisce i Pacifista che attaccano la Marina, e il gelo li blocca dove sono. Mars, un uccello gigantesco chiamato itsumade, vola ad attaccare la cupola che protegge il Labophase. Saturn se la prende con Rufy insieme a Warcury, un cinghiale a quattro zanne chiamato houki, e a Ju Peter, un verme delle sabbie. Ju Peter scava sottoterra e inghiotte Rufy. Poi arrivano [[dorry|Dori]] e [[brogy|Brogi]], che tagliano la testa a Ju Peter e liberano Rufy.',
        en: 'Flattened by [[monkey-d-luffy|Luffy]] together with [[borsalino|Kizaru]] and flung towards the fleet, Saturn turns back in mid-air and stays on the island. He calls the other four Elders to his side, and they come out of great pentagrams, each in a monstrous form. Saturn himself is a gyuki, part ox and part spider. Nusjuro, a skeletal horse called a bakotsu, takes a half-human form and gallops across the island. With his sword he slashes the Pacifistas that are attacking the Marines, and frost stops them where they stand. Mars, a giant bird called an itsumade, flies off to attack the dome around the Labophase. Saturn turns on Luffy together with Warcury, a four-tusked boar called a fengxi, and Ju Peter, a sandworm. Ju Peter burrows underground and swallows Luffy. Then [[dorry|Dorry]] and [[brogy|Brogy]] arrive and cut off Ju Peter’s head, setting Luffy free.',
      },
    },
  },
]

/** Mars, Warcury, Ju Peter and Saturn find the Iron Giant. */
const TWO_HUNDRED_YEARS_AGO: Timeline<Story> = [
  {
    episode: 1150,
    chapter: 1117,
    value: {
      title: { it: 'Duecento anni fa', en: 'Two hundred years ago' },
      body: {
        it: 'Grazie a [[york|York]], gli Astri di Saggezza scoprono che il lumacofono che trasmette il messaggio di [[vegapunk|Vegapunk]] è affidato al Gigante di Ferro, il robot che si aggira nella parte bassa dell’isola. Mars, Warcury, Ju Peter e Saturn lo trovano e lo riconoscono: è il robot che duecento anni fa attaccò Mary Geoise. Proprio mentre Vegapunk sta per spiegare il significato della volontà della D., Warcury lo scaraventa in mare, e la trasmissione tace.',
        en: 'Through [[york|York]], the Elders learn that the Den Den Mushi sending [[vegapunk|Vegapunk]]’s message is in the keeping of the Iron Giant, the robot wandering the lower part of the island. Mars, Warcury, Ju Peter and Saturn find it, and they know it: the robot that attacked Mary Geoise two hundred years ago. Just as Vegapunk is about to explain the meaning of the Will of D., Warcury rams it into the sea, and the broadcast goes silent.',
      },
    },
  },
]

/** Warcury, Nusjuro and Ju Peter are sent home by Emet's Haki. */
const SENT_BACK_TO_MARY_GEOISE: Timeline<Story> = [
  {
    episode: 1153,
    chapter: 1122,
    value: {
      title: { it: 'Rispediti a Mary Geoise', en: 'Sent back to Mary Geoise' },
      body: {
        it: 'Warcury abbatte ancora una volta il Gigante di Ferro e distrugge il lumacofono che porta dentro, e la trasmissione di [[vegapunk|Vegapunk]] finisce per sempre. Gli Astri di Saggezza vogliono ancora fermare la fuga: Ju Peter si scaglia sulla nave dei giganti, e Nusjuro insegue la Thousand Sunny che precipita nell’aria. [[emet|Emet]] chiede a [[monkey-d-luffy|Rufy]] come si chiama, scioglie un nodo dentro il suo corpo e libera un’ondata di Haki. Gli Astri tornano a forza alla loro forma umana, e Warcury, Nusjuro e Ju Peter vengono rispediti a Mary Geoise. Su Egghead resta soltanto Saturn.',
        en: 'Warcury knocks the Iron Giant down once more and destroys the Den Den Mushi inside it, and [[vegapunk|Vegapunk]]’s broadcast ends for good. The Elders still mean to stop the escape: Ju Peter goes for the giants’ ship, and Nusjuro chases the Thousand Sunny as it falls through the air. [[emet|Emet]] asks [[monkey-d-luffy|Luffy]] his name, unties a knot inside its body and lets out a burst of Haki. It forces the Elders back into their human forms and sends Warcury, Nusjuro and Ju Peter back to Mary Geoise. Only Saturn is left on Egghead.',
      },
    },
  },
]

/** Garling takes Saturn's seat before the four other Elders. */
const SCIENCE_AND_DEFENCE: Timeline<Story> = [
  {
    episode: 1155,
    chapter: 1125,
    value: {
      title: { it: 'Scienza e Difesa', en: 'Science and Defence' },
      body: {
        it: 'Nella stanza di Mary Geoise dove siedono i Cinque Astri di Saggezza entra Garling, e gli Astri gli dicono di badare alle buone maniere. Ha ricevuto un ordine, spiega: da ora in poi [[york|York]] è ai suoi diretti comandi, e il titolo di Dio Guerriero della Scienza e della Difesa, finora di [[jaygarcia-saturn|Saturn]], passa a lui. Gli Astri dicono che è impossibile. Garling li avverte che il mondo sta entrando in un’epoca di guerre e disordini senza precedenti, e chiede ai suoi compagni Astri di lavorare con lui per migliorarlo.',
        en: 'In the room at Mary Geoise where the Five Elders sit, Garling walks in, and the Elders tell him to mind his manners. He has received an order, he says: from now on [[york|York]] is under his direct command, and the title of Warrior God of Science and Defence, held until now by [[jaygarcia-saturn|Saturn]], passes to him. The Elders call it impossible. Garling warns them that the world is entering an age of war and turmoil like no other, and asks his fellow Elders to work with him to better it.',
      },
    },
  },
]

/** Saturn's terms for Kuma, told from Vegapunk's laboratory. */
const SATURNS_CONDITIONS: Timeline<Story> = [
  {
    episode: 1134,
    chapter: 1100,
    value: {
      title: { it: 'Le condizioni di Saturn', en: 'Saturn’s conditions' },
      body: {
        it: 'Anni prima, nel laboratorio che diventerà Egghead, arriva [[borsalino|Kizaru]]: Saturn ha ascoltato con un lumacofono tutti i discorsi di Vegapunk con [[bartholomew-kuma|Kuma]], e ora detta nuove condizioni per curare Bonney. Oltre a prestare il suo corpo come modello per i Pacifista, Kuma dovrà diventare lui stesso un’arma umana, entrare nella Flotta dei Sette e rinunciare alla propria volontà. Vegapunk protesta. Kuma accetta piangendo: qualunque cosa gli accada, Bonney deve guarire. Chiede soltanto che, una volta guarita, lei torni a Sorbet. Se Kuma romperà il patto, Bonney diventerà una schiava.',
        en: 'Years earlier, in the laboratory that will become Egghead, [[borsalino|Kizaru]] arrives: Saturn has listened in on all of Vegapunk’s talks with [[bartholomew-kuma|Kuma]] through a Den Den Mushi, and now he sets new conditions for curing Bonney. Besides lending his body as the model for the Pacifistas, Kuma must become a human weapon himself, join the Seven Warlords and give up his own will. Vegapunk objects. Kuma accepts in tears: whatever becomes of him, Bonney must be cured. He asks only that she go back to Sorbet once she is well. If Kuma ever breaks the deal, Bonney will be made a slave.',
      },
    },
  },
]

/** Kuma's last operation, ordered by Saturn and carried out by Vegapunk. */
const THE_LAST_OPERATION: Timeline<Story> = [
  {
    episode: 1136,
    chapter: 1102,
    value: {
      title: { it: 'L’ultima operazione', en: 'The last operation' },
      body: {
        it: 'Dopo che [[bartholomew-kuma|Kuma]] ha lasciato andare [[monkey-d-luffy|Rufy]] e ha disperso la sua ciurma, Saturn ordina a Vegapunk di installargli un meccanismo di autodistruzione. Vegapunk lo supplica di lasciare a Kuma almeno un po’ della sua volontà; Saturn rifiuta e lo minaccia di punirlo se disobbedirà. Prima dell’ultima operazione Kuma chiede una sola cosa: quando sarà una macchina, vuole fare la guardia alla nave della ciurma finché uno di loro non tornerà. Vegapunk gli chiede di poter studiare i suoi ricordi, e Kuma li spinge fuori in una bolla. Kuma si chiede se la sua vita abbia fatto del male a qualcuno, e Vegapunk, in lacrime, gli dice che per chi l’ha conosciuto è un eroe.',
        en: 'After [[bartholomew-kuma|Kuma]] lets [[monkey-d-luffy|Luffy]] go and scatters his crew, Saturn orders Vegapunk to fit him with a self-destruct switch. Vegapunk begs him to leave Kuma at least a little of his will; Saturn refuses and threatens to punish him if he disobeys. Before the last operation Kuma asks one thing: once he is a machine, he wants to guard the crew’s ship until one of them comes back. Vegapunk asks to study his memories, and Kuma pushes them out into a bubble. Kuma wonders whether his life has hurt anyone, and Vegapunk, in tears, tells him he is a hero to everyone who met him.',
      },
    },
  },
]

/** Shanks sinks the Kid Pirates off Elbaph: Kid, Killer. */
const THE_KID_PIRATES_SINK: Timeline<Story> = [
  {
    episode: 1112,
    chapter: 1079,
    value: {
      title: { it: 'Un colpo solo', en: 'A single blow' },
      body: {
        it: 'A Erbaf i Pirati di Kidd si trovano davanti le ciurme alleate dei Pirati del Rosso. [[shanks|Shanks]] le manda indietro, e Kidd raccoglie il metallo per un Damned Punk capace di spazzare via l’intera flotta. Shanks arriva prima e lo abbatte con un solo colpo, e Killer, accanto al suo capitano, cade con lui. Il resto della ciurma supplica Shanks di risparmiare Kidd e gli consegna le copie dei Road Poneglyph. Shanks lascia la nave, e [[dorry|Dori]] e [[brogy|Brogi]] la spaccano in due. Kidd cade in mare.',
        en: 'At Elbaph the Kid Pirates find the allied crews of the Red Hair Pirates in their way. [[shanks|Shanks]] sends them back, and Kid gathers metal for a Damned Punk big enough to wipe out the whole fleet. Shanks gets there first and strikes him down with a single blow, and Killer, beside his captain, falls with him. The rest of the crew beg Shanks to spare Kid and hand over their Road Poneglyph copies. Shanks leaves the ship, and [[dorry|Dorry]] and [[brogy|Brogy]] split it in two. Kid falls into the sea.',
      },
    },
  },
]

/** Grus refuses to go after Koby and cannot reach Drake: Grus, Drake. */
const THE_PRINCE_SAYS_NO: Timeline<Story> = [
  {
    episode: 1090,
    value: {
      title: { it: 'Il Principe dice di no', en: 'The Prince says no' },
      body: {
        it: 'Alla base G-14 della Marina, [[helmeppo|Hermeppo]] e [[hibari|Hibari]] supplicano Grus, che chiamano “Principe”, di andare con loro a salvare [[koby|Kobi]]. Lui dice di smetterla e di alzare la testa. L’isola dei pirati è il territorio di [[marshall-d-teach|Barbanera]], ricorda loro: basta stuzzicarla un poco e ne escono pirati assetati di sangue che ti crivellano di colpi, ed è per questo che la chiamano “Alveare”. Quando Hermeppo propone di prendere i serafini di Egghead, Grus gli chiede se sono impazziti. Non riescono a contattare nemmeno Drake, e non c’è niente che possano fare.',
        en: 'At the G-14 naval branch, [[helmeppo|Helmeppo]] and [[hibari|Hibari]] beg Grus, whom they call the Prince, to come with them and rescue [[koby|Koby]]. He tells them to stop and raise their heads. The Pirate Island is [[marshall-d-teach|Blackbeard]]’s home turf, he reminds them: poke it even a little and bloodthirsty pirates swarm out and shoot you full of holes, which is why it is known as the Beehive. When Helmeppo proposes taking the Seraphim from Egghead, Grus asks whether they are out of their minds. They cannot contact Drake either, and there is nothing they can do.',
      },
    },
  },
]

/** Bonney finds Kuma's memories and Vegapunk keeps his promise: Vegapunk, Bonney. */
const A_PROMISE_TO_KUMA: Timeline<Story> = [
  {
    episode: 1104,
    chapter: 1072,
    value: {
      title: { it: 'Una promessa a Kuma', en: 'A promise to Kuma' },
      body: {
        it: 'Bonney insegue Vegapunk per il Labophase e pretende che annulli quello che ha fatto a [[bartholomew-kuma|Kuma]]. Lui risponde che non si può, ma che aveva un motivo. Lei lo inganna trasformandosi in una bambina, poi lo attacca nella sua versione futura e lo trasforma in un bambino piccolo. Anche stretto nella sua presa, lui non le dice perché ha tolto a Kuma la sua volontà: l’ha promesso a Kuma. Bonney lo scaraventa via e trova una porta, dietro cui c’è una bolla a forma di zampa, e Vegapunk la avverte di non toccarla.',
        en: 'Bonney chases Vegapunk through the Labophase, demanding that he undo what he did to [[bartholomew-kuma|Kuma]]. He says it cannot be undone, but that he had a reason. She tricks him by turning herself into a child, then strikes as a future version of herself and turns him into a little boy. Even caught in her grip, he will not tell her why he took Kuma’s will: he promised Kuma. Bonney throws him aside and finds a door, behind which waits a bubble shaped like a paw, and Vegapunk warns her not to touch it.',
      },
    },
  },
]

/** Saturn lands on Egghead and takes Bonney in his hand: Saturn, Bonney. */
const PINNED_DOWN: Timeline<Story> = [
  {
    episode: 1129,
    chapter: 1095,
    value: {
      title: { it: 'Inchiodati a terra', en: 'Pinned down' },
      body: {
        it: 'Saturn si riprende i Pacifista sottraendoli a [[vegapunk|Vegapunk]] e ordina loro di fermarsi, poi compare su Egghead in una forma per metà bestia. Vede [[monkey-d-luffy|Rufy]], nel Gear 5, cadere dal cielo, e riconosce in lui Nika. Bonney gli pianta una spada nel petto per vendicare il padre; Saturn la estrae e la ferita si richiude. La afferra, e quando [[sanji|Sanji]] interviene Saturn lo abbatte senza toccarlo e inchioda a terra tutti gli altri. Tenendo Bonney sollevata davanti ai fucili della Marina, le racconta chi era [[bartholomew-kuma|Kuma]]: un Bucaniere, di una razza che il Governo Mondiale ha braccato e ridotto in schiavitù.',
        en: 'Saturn takes the Pacifistas back from [[vegapunk|Vegapunk]] and orders them to stand down, then appears on Egghead in a half-beast form. He sees [[monkey-d-luffy|Luffy]], in Gear 5, falling from the sky, and knows him for Nika. Bonney drives a sword into his chest to avenge her father; Saturn pulls it out and the wound closes. He grabs her, and when [[sanji|Sanji]] steps in, Saturn brings him down without touching him and pins everyone else to the ground. Holding Bonney up for the Marines to shoot, he tells her who [[bartholomew-kuma|Kuma]] was: a Buccaneer, of a race the World Government hunted down and enslaved.',
      },
    },
  },
]

/** Vegapunk explains Punk Records and Bonney draws on him: Vegapunk, Bonney. */
const PUNK_RECORDS: Timeline<Story> = [
  {
    episode: 1097,
    chapter: 1067,
    value: {
      title: { it: 'Punk Records', en: 'Punk Records' },
      body: {
        it: 'Bonney gli chiede che fine abbia fatto la sua enorme testa, e Vegapunk risponde di averla tagliata. Ha mangiato il Frutto Nomi Nomi, che gli permette di immagazzinare ogni briciola di sapere, e così il suo cervello non smette mai di crescere. La maggior parte ora sta in Punk Records, dentro il grande uovo dell’isola, e la mela che ha sulla testa è un’antenna. I suoi sei satelliti portano ciascuno una delle sue personalità. Bonney gli punta contro una spada laser e pretende che faccia tornare [[bartholomew-kuma|Kuma]] com’era; la spada è un fallimento, dice lui, perché attira gli insetti, e uno sciame la fa svenire.',
        en: 'Bonney asks what happened to his huge head, and Vegapunk says he cut it. He ate the Brain-Brain Fruit, which lets him store every scrap of knowledge, so his brain never stops growing. Most of it now sits in Punk Records, inside the great egg on the island, and the apple on his head is an antenna. His six satellites each carry one of his personalities. Bonney draws a beam saber on him and demands that he turn [[bartholomew-kuma|Kuma]] back to normal; the saber is a failure, he says, because it attracts insects, and a swarm of them makes her faint.',
      },
    },
  },
]

/** Saturn tells Bonney where her power came from: Saturn, Bonney. */
const WHERE_HER_POWER_CAME_FROM: Timeline<Story> = [
  {
    episode: 1137,
    chapter: 1103,
    value: {
      title: {
        it: 'Da dove viene il suo potere',
        en: 'Where her power came from',
      },
      body: {
        it: 'Saturn dice a Bonney che suo padre è morto. Lei prova a trasformarsi in Nika, il futuro che immagina, ma il suo pugno gonfio si sgonfia. Saturn le spiega perché: il suo potere gliel’ha dato lui, e anche le scaglie di zaffiro che hanno ucciso sua madre, [[ginny|Ginny]], vengono da lui. [[vegapunk|Vegapunk]] si infuria, e Saturn risponde che non si cura dei sentimenti di chi sta sotto di lui. Un marine annuncia che [[bartholomew-kuma|Kuma]] è sbarcato; Saturn dice che è impossibile. Scaraventa a terra Bonney per trafiggerla con una zampa, e Kuma si getta in mezzo, se la strappa dalla schiena e alza contro Saturn il pugno indurito dall’Haki.',
        en: 'Saturn tells Bonney that her father is dead. She tries to turn herself into Nika, the future she imagines, but her swollen fist shrinks back. Saturn explains why: he is the one who gave her her power, and the Sapphire Scales that killed her mother, [[ginny|Ginny]], came from him too. [[vegapunk|Vegapunk]] rages at him, and Saturn says he does not care about the feelings of those beneath him. A Marine reports that [[bartholomew-kuma|Kuma]] has landed; Saturn calls it impossible. He throws Bonney down to run her through with a leg, and Kuma throws himself in its way, pulls it out of his back and raises a fist hardened with Haki at Saturn.',
      },
    },
  },
]

/** Bonney and Luffy punch Saturn off the ship: Saturn, Bonney. */
const TWO_FISTS_OF_NIKA: Timeline<Story> = [
  {
    episode: 1152,
    chapter: 1121,
    value: {
      title: { it: 'Due pugni di Nika', en: 'Two fists of Nika' },
      body: {
        it: 'Saturn salta sulla nave dei giganti per arrivare a Bonney e [[bartholomew-kuma|Kuma]], e la ciurma deve respingere i suoi attacchi. Poi vede, sconvolto, che Bonney si è trasformata in Nika. Spronata da [[monkey-d-luffy|Rufy]], e ricordando tutto quello che Saturn le ha tolto, lo colpisce con un pugno gigante mentre Rufy lo tempesta dei suoi. I colpi gli aprono buchi nel corpo e lo rispediscono su Egghead.',
        en: 'Saturn leaps onto the giants’ ship to get at Bonney and [[bartholomew-kuma|Kuma]], and the crew has to fight off his attacks. Then he sees, to his shock, that Bonney has made herself into Nika. Urged on by [[monkey-d-luffy|Luffy]], and remembering everything Saturn took from her, she strikes him with a swollen fist while Luffy lands a barrage of his own. The blows tear holes through Saturn’s body and send him flying back onto Egghead.',
      },
    },
  },
]

/** Devon and Augur find Saturn on Egghead: Jaygarcia Saturn, Catarina Devon. */
export const A_TOUCH_FROM_DEVON = {
  episode: 1141,
  chapter: 1107,
  value: {
    title: { it: 'Il tocco di Devon', en: 'A touch from Devon' },
    body: {
      it: '[[jewelry-bonney|Bonney]] dice a [[monkey-d-luffy|Rufy]] che è stato Saturn a ferire [[vegapunk|Vegapunk]], e Rufy lo scaraventa attraverso un edificio con una raffica di pugni. Mentre Saturn si riprende, gli compaiono accanto Katarina Devon e [[van-augur|Van Ooger]] della ciurma di Barbanera. Devon lo tocca e dice che la loro missione è compiuta. Saturn fa per ucciderli, e Ooger li porta via tutti e due con un teletrasporto.',
      en: '[[jewelry-bonney|Bonney]] tells [[monkey-d-luffy|Luffy]] that Saturn is the one who hurt [[vegapunk|Vegapunk]], and Luffy blasts the Elder through a building with a barrage of punches. As Saturn recovers, Devon and [[van-augur|Augur]] of the Blackbeard Pirates appear beside him. Devon touches him and says their mission is complete. Saturn moves to kill them, and Augur warps the two of them away.',
    },
  },
} satisfies Dated<Story>

/** The dated stories for the characters the Egghead arc introduces. */
export const eggheadChronicles = {
  'hibari': [
    {
      episode: 1090,
      value: {
        title: { it: 'Ti prego, Principe', en: 'Please, Prince' },
        body: {
          it: 'Alla base G-14 della Marina, Hibari e [[helmeppo|Hermeppo]] supplicano il contrammiraglio che chiamano “Principe”, [[prince-grus|Prince Grus]], di andare con loro sull’isola dei pirati dove è prigioniero [[koby|Kobi]]. Kobi è sempre stato buono con lei, dice Hibari. Lui rifiuta: l’isola è il territorio di [[marshall-d-teach|Barbanera]], e la chiamano “Alveare” perché basta toccarla e ne escono sciami di pirati. Quando Hermeppo propone di prendere i serafini di Egghead, che è lì vicino, Grus gli chiede se è impazzito. Non riescono nemmeno a mettersi in contatto con [[x-drake|Drake]], dice, e non c’è niente da fare.',
          en: 'At the G-14 naval branch, Hibari and [[helmeppo|Helmeppo]] beg the rear admiral they call the Prince, [[prince-grus|Prince Grus]], to come with them to the Pirate Island where [[koby|Koby]] is held. Koby has always been good to her, Hibari says. He refuses: the island is [[marshall-d-teach|Blackbeard]]’s home turf, called the Beehive because pirates swarm out the moment anyone pokes it. When Helmeppo suggests taking the Seraphim from Egghead, which is close by, Grus asks whether he is out of his mind. They cannot even contact [[x-drake|Drake]], he says, so there is nothing to be done.',
        },
      },
    },
    {
      episode: 1114,
      chapter: 1081,
      value: {
        title: { it: 'Fiori dai fucili', en: 'Flowers from the guns' },
        body: {
          it: 'A Hachinosu i pirati mettono [[koby|Kobi]] con le spalle al muro e fanno fuoco, e dalle bocche dei loro fucili sbocciano fiori. È stata Hibari, con i proiettili fiore che fanno sbocciare fiori dalla polvere da sparo, e ora dice a Kobi di scappare finché i pirati non possono usare le armi. Dopo che [[monkey-d-garp|Garp]] ha raso al suolo la città, gli spiega che non riescono a togliere i ceppi a Kobi. Non fa in tempo a finire di chiedere aiuto: resta congelata sul posto. È arrivato [[kuzan|Kuzan]], e vuole sapere che cosa credono di fare.',
          en: 'On Hachinosu the pirates corner [[koby|Koby]] and open fire, and flowers bloom from the muzzles of their guns. Hibari has shot Flower Bullets, flowers that bloom out of gunpowder, and she tells Koby to get away while the pirates cannot use their weapons. After [[monkey-d-garp|Garp]] flattens the town, she tells him they cannot get Koby’s shackle off. Before she can finish asking for help, she is frozen solid: [[kuzan|Kuzan]] has arrived, and he wants to know what they think they are doing.',
        },
      },
    },
    {
      episode: 1121,
      chapter: 1087,
      value: {
        title: { it: 'Il disgelo', en: 'Thawed out' },
        body: {
          it: 'Sulla nave al largo, [[tashigi|Tashigi]] si prende cura di Hibari mentre i marine lasciano che i soldati congelati si sciolgano piano. [[kujaku|Kujaku]] riferisce a [[monkey-d-garp|Garp]] che i prigionieri, i soldati e i feriti hanno raggiunto tutti il mare. Quando Hibari si sveglia, la prima cosa che chiede è dove sia [[koby|Kobi]], e si scusa per essere stata d’intralcio. Kujaku le dice che tornerà presto e che è contenta di vederla stare bene. Poi [[avalo-pizarro|Pizarro]] fa muovere l’isola intera.',
          en: 'On the ship off the coast, [[tashigi|Tashigi]] tends to Hibari while the Marines let the frozen soldiers thaw slowly. [[kujaku|Kujaku]] reports to [[monkey-d-garp|Garp]] that the prisoners, the soldiers and the wounded have all reached the sea. When Hibari wakes, her first question is where [[koby|Koby]] is, and she apologises for holding everyone back. Kujaku tells her he will be back soon and that she is glad Hibari is all right. Then [[avalo-pizarro|Pizarro]] makes the island itself move.',
        },
      },
    },
    {
      episode: 1122,
      chapter: 1088,
      value: {
        title: { it: 'Di nuovo a bordo', en: 'Back on deck' },
        body: {
          it: 'Una mano strappata all’isola si alza sopra la nave, grande abbastanza da schiacciarla. [[koby|Kobi]] le va incontro da solo, e Hibari gli grida che lassù è troppo pericoloso. Il suo pugno manda in pezzi la mano, e [[prince-grus|Grus]] raccoglie le rocce che cadono in una rete di argilla. Quando Kobi torna sul ponte con [[helmeppo|Hermeppo]], Hibari lo accoglie e gli dice che è felice di vederlo sano e salvo. Poi chiama [[monkey-d-garp|Garp]]: il salvataggio è concluso, e devono lasciare Hachinosu senza di lui.',
          en: 'A hand torn from the island rises over the ship, big enough to crush it. [[koby|Koby]] goes up to meet it alone, and Hibari shouts that it is too dangerous up there. His punch shatters the hand, and [[prince-grus|Grus]] catches the falling rock in a web of clay. When Koby is back on deck with [[helmeppo|Helmeppo]], Hibari is there to meet him and tells him she is so glad he is safe. Then [[monkey-d-garp|Garp]] calls: the rescue is complete, and they are to leave Hachinosu without him.',
        },
      },
    },
  ],
  'prince-grus': [
    ...THE_PRINCE_SAYS_NO,
    {
      episode: 1114,
      chapter: 1081,
      value: {
        title: { it: 'Pupazzi di fango', en: 'Mud puppets' },
        body: {
          it: 'A Hachinosu soldati d’argilla marciano per la città, e i pirati che gli tagliano la testa non riescono a fermarli. Sono i pupazzi di fango di Grus, che ha mangiato il Frutto Gunyo Gunyo. Al lumacofono dice a [[tashigi|Tashigi]] che il compito è concluso e che [[koby|Kobi]] sta bene, e i suoi pupazzi tengono i pirati lontani dalla piazza. Dopo che [[monkey-d-garp|Garp]] ha raso al suolo la città con un colpo solo, Grus protesta perché Garp ha chiamato Kobi il futuro della Marina, e giura che gli metterà i bastoni tra le ruote. [[kujaku|Kujaku]] gli dice che certe cose si fanno di nascosto.',
          en: 'On Hachinosu, soldiers made of clay march through the town, and the pirates who cut off their heads cannot stop them. They are the mud puppets of Grus, who has eaten the Glorp-Glorp Fruit. Over the Den Den Mushi he tells [[tashigi|Tashigi]] that the task is complete and that [[koby|Koby]] is safe, and his puppets keep the pirates away from the open square. After [[monkey-d-garp|Garp]] flattens the town with a single blow, Grus complains that Garp called Koby the future of the Navy and swears to drag him down. [[kujaku|Kujaku]] tells him to do that sort of thing in secret.',
        },
      },
    },
    {
      episode: 1122,
      chapter: 1088,
      value: {
        title: { it: 'Una rete di argilla', en: 'A web of clay' },
        body: {
          it: '[[avalo-pizarro|Pizarro]] solleva sopra la nave una mano fatta con l’isola. [[monkey-d-garp|Garp]] dà gli ordini: [[koby|Kobi]] deve distruggere la mano, il contrammiraglio Grus deve proteggere la nave dai detriti e [[helmeppo|Hermeppo]] non deve lasciare che nessuno si metta in mezzo. Grus chiede a Kobi se ha una bomba, e lui non ne ha. Quando il pugno di Kobi manda in pezzi la mano, Grus stende una rete di argilla sopra la nave e ferma le rocce che cadono. Poi Garp chiama per dire di lasciare Hachinosu senza di lui.',
          en: '[[avalo-pizarro|Pizarro]] raises a hand made of the island over the ship. [[monkey-d-garp|Garp]] gives the orders: [[koby|Koby]] is to destroy the hand, Rear Admiral Grus is to protect the ship from the debris, and [[helmeppo|Helmeppo]] is to keep anyone from getting in their way. Grus asks Koby whether he has a bomb on him, and he has none. When Koby’s punch shatters the hand, Grus throws a web of clay over the ship and catches the falling rock. Then Garp calls to tell them to leave Hachinosu without him.',
        },
      },
    },
  ],
  'doll': [
    {
      episode: 1090,
      value: {
        title: { it: 'Quel moccioso', en: 'That annoying brat' },
        body: {
          it: 'Alla base G-14 della Marina, [[tashigi|Tashigi]] sta dando la medicina ai bambini salvati a Punk Hazard quando Doll la chiama. Vuole che Tashigi faccia qualcosa con quel moccioso fastidioso di [[helmeppo|Hermeppo]]. Tashigi risponde che non può farci niente: non si sa che fine abbia fatto il suo migliore amico, e il capitano [[koby|Kobi]] è un collega più giovane a cui tiene anche lei. Lì vicino, Hermeppo e [[hibari|Hibari]] si inchinano davanti a [[prince-grus|Grus]] e lo supplicano di andare sull’isola dei pirati.',
          en: 'At the G-14 naval branch, [[tashigi|Tashigi]] is handing out medicine to the children rescued from Punk Hazard when Doll calls her over. She wants Tashigi to do something about that annoying brat, [[helmeppo|Helmeppo]]. Tashigi answers that there is nothing she can do: the fate of his best friend is unknown, and Captain [[koby|Koby]] is a dear junior colleague to her too. Nearby, Helmeppo and [[hibari|Hibari]] are bowing before [[prince-grus|Grus]], begging him to go to the Pirate Island.',
        },
      },
    },
    {
      episode: 1103,
      chapter: 1071,
      value: {
        title: { it: 'Sono già qui', en: 'I am already here' },
        body: {
          it: '[[monkey-d-garp|Garp]] chiama la base G-14, e Doll gli dice che così la mette in difficoltà: stanno per partire per Egghead, e lui non deve portarle via nemmeno un soldato. Per attaccare l’isola di un Imperatore ci vuole il permesso dei piani alti, gli ricorda, e lui chiede perché mai dovrebbe servirgli. Dopo decenni in Marina, dice lei, dovrebbe saperlo. Garp le dice di non preoccuparsi, perché è già lì. Poco dopo chiama fuori [[helmeppo|Hermeppo]] e gli dice di salire a bordo: vanno a Hachinosu a salvare [[koby|Kobi]].',
          en: '[[monkey-d-garp|Garp]] calls the G-14 base, and Doll tells him to give her a break: they are about to leave for Egghead, and he is not to take any of her troops. Attacking an island held by an Emperor of the Sea needs permission from the brass, she reminds him, and he asks why he would need it. After decades in the Navy, she says, he ought to know. Garp tells her not to worry, because he is already there. Minutes later he calls [[helmeppo|Helmeppo]] out and tells him to get on board: they are going to Hachinosu to rescue [[koby|Koby]].',
        },
      },
    },
    {
      episode: 1142,
      chapter: 1108,
      value: {
        title: { it: 'Un gigante per capo', en: 'A giant for a boss' },
        body: {
          it: 'I giganti sono sbarcati su Egghead, e i viceammiragli ricevono l’ordine di lasciare le loro posizioni e dare la caccia a [[jewelry-bonney|Bonney]]. [[bluegrass|Bluegrass]] attaccherà dal mare e dice a Doll di salire. La forza dei giganti cambia molto dall’uno all’altro, dice Bluegrass, e le chiede se ne ha mai affrontato uno. Più di vent’anni fa, risponde Doll, aveva un gigante come superiore. Bluegrass le chiede se parla di [[jaguar-d-saul|Sauro]]. Sì, è la risposta: era forte.',
          en: 'The giants have landed on Egghead, and the vice admirals are ordered to leave their positions and go after [[jewelry-bonney|Bonney]]. [[bluegrass|Bluegrass]] will attack from the sea and tells Doll to hop on. The strength of giants varies a great deal, Bluegrass says, and asks whether Doll has ever fought one. More than twenty years ago, Doll answers, she had a giant for a boss. Bluegrass asks whether she means [[jaguar-d-saul|Saul]]. Yes, comes the answer: he was strong.',
        },
      },
    },
    {
      episode: 1151,
      chapter: 1118,
      value: {
        title: { it: 'Di nuovo bambina', en: 'A child again' },
        body: {
          it: 'I giganti contrattaccano il blocco navale, e Doll guida i marine contro di loro: con una raffica di pugni, il Rock ’n’ Roll Blaster, mette al tappeto uno dei giganti. Poi [[jewelry-bonney|Bonney]] prende lei e [[bluegrass|Bluegrass]], e le due si ritrovano bambine. Doll grida tutta la sua rabbia contro Bonney, mentre Bonney avverte i marine che, se non riescono a prenderla, saranno loro a finire nei guai.',
          en: 'The giants counterattack the blockade, and Doll leads the Marines against them: with a barrage of punches, Rock ’n’ Roll Blaster, she knocks one of the giants down. Then [[jewelry-bonney|Bonney]] catches her and [[bluegrass|Bluegrass]], and the two are left as small children. Doll shouts her anger at Bonney, while Bonney warns the Marines that they will be in trouble if they fail to catch her.',
        },
      },
    },
  ],
  'kujaku': [
    {
      episode: 1113,
      value: {
        title: { it: 'Da bravi', en: 'Be good' },
        body: {
          it: 'Mentre [[koby|Kobi]] corre per Hachinosu, i pirati si accorgono che gli edifici si stanno muovendo. Una donna li frusta per farli avanzare, dicendo loro di fare i bravi e di rimettersi dritti. È Kujaku, contrammiraglio dello SWORD e nipote di [[tsuru|Tsuru]], che ha mangiato il Frutto Muchi Muchi. Quando un pirata la fissa, gli chiede se per un pirata un marine sia una cosa tanto rara da vedere. Poi gli dice che è carino, di avvicinarsi, e che lo addestrerà lei.',
          en: 'While [[koby|Koby]] runs through Hachinosu, pirates notice that the buildings are moving. A woman is whipping them forward, telling them to be good and to straighten up. She is Kujaku, a SWORD rear admiral and the granddaughter of [[tsuru|Tsuru]], who has eaten the Whip-Whip Fruit. When one pirate stares at her, she asks whether a Marine is such a rare sight for a pirate. Then she calls him cute, tells him to come closer, and says she is going to discipline him.',
        },
      },
    },
    {
      episode: 1114,
      chapter: 1081,
      value: {
        title: { it: 'La piazza chiusa', en: 'The closed square' },
        body: {
          it: 'I pirati respinti dai soldati d’argilla si accorgono che la piazza ha cambiato forma: Kujaku ha spostato gli edifici tutto intorno, e non c’è più via d’uscita. Una nave da guerra della Marina vola sopra la città, e [[monkey-d-garp|Garp]] si lancia sui pirati intrappolati, radendo al suolo la città con un colpo solo. Dopo, Kujaku gli dice che è un bambino cattivo, perché ha esagerato. Quando [[prince-grus|Grus]] giura di mettere i bastoni tra le ruote a [[koby|Kobi]], lei lo chiama bamboccio viziato e gli dice che certe cose si fanno di nascosto. Poco dopo [[kuzan|Kuzan]] congela [[hibari|Hibari]].',
          en: 'The pirates driven back by the clay soldiers realise that the open square has changed shape: Kujaku has moved the buildings around it, and there is no way out. A Marine warship flies over the town, and [[monkey-d-garp|Garp]] leaps from it onto the trapped pirates, flattening the town with one blow. Afterwards Kujaku calls Garp a bad boy for overdoing it. When [[prince-grus|Grus]] swears to drag [[koby|Koby]] down, she calls him a spoilt child and tells him that such things are done in secret. Minutes later [[kuzan|Kuzan]] freezes [[hibari|Hibari]].',
        },
      },
    },
    {
      episode: 1121,
      chapter: 1087,
      value: {
        title: { it: 'Tornerà presto', en: 'He will be back soon' },
        body: {
          it: 'Al lumacofono, Kujaku riferisce a [[monkey-d-garp|Garp]] che i prigionieri, tutti i soldati e i feriti hanno lasciato l’isola. La nave è pronta a salpare, e Garp ordina la ritirata. Sul ponte [[hibari|Hibari]], ormai scongelata, si sveglia, chiede dove sia [[koby|Kobi]] e si scusa per essere stata d’intralcio. Kujaku le dice che Kobi tornerà presto e che è contenta di vederla stare bene. Un attimo dopo l’isola intera comincia a muoversi.',
          en: 'Over the Den Den Mushi, Kujaku reports to [[monkey-d-garp|Garp]] that the prisoners, all the soldiers and the wounded have left the island. The ship is ready to sail, and Garp orders the retreat. On deck, [[hibari|Hibari]] wakes up once she has thawed, asks where [[koby|Koby]] is and apologises for holding everyone back. Kujaku tells her that Koby will be back soon, and that she is glad Hibari is all right. A moment later the island itself begins to move.',
        },
      },
    },
  ],
  'nefertari-lili': [
    {
      episode: 1118,
      value: {
        title: { it: 'Le diciannove armi', en: 'The nineteen weapons' },
        body: {
          it: 'Davanti al Trono Vuoto, [[nefertari-cobra|Cobra]] interroga i Cinque Astri di Saggezza su una regina della sua famiglia. Ottocento anni fa venti sovrani fondarono il Governo Mondiale e si trasferirono a Mary Geoise, ricorda, ma la regina Lili della famiglia Nefertari tornò ad Alabasta, ed è per questo che intorno al trono ci sono solo diciannove armi. Eppure nessun libro scritto dopo il Secolo Vuoto la nomina: a casa non arrivò mai, e al suo posto regnò il fratello minore. Gli Astri rispondono che la credevano tornata a casa e che non sanno altro. Poi [[im|Im]] compare davanti a loro e pronuncia il suo nome.',
          en: 'In front of the Empty Throne, [[nefertari-cobra|Cobra]] asks the Five Elders about a queen of his own family. Eight hundred years ago twenty monarchs founded the World Government and moved to Mary Geoise, he recalls, but Queen Lili of the Nefertari family went back to Alabasta, which is why only nineteen weapons surround the throne. Yet no book written after the Void Century mentions her: she never reached home, and her younger brother ruled in her place. The Elders say they thought she had gone home and know nothing more. Then [[im|Im]] appears before them and says her name.',
        },
      },
    },
    {
      episode: 1119,
      chapter: 1085,
      value: {
        title: {
          it: 'La firma sulla lettera',
          en: 'The signature on the letter',
        },
        body: {
          it: '[[im|Im]] dice a [[nefertari-cobra|Cobra]] che D. è il nome di chi un tempo si oppose a loro, e che tutto risale all’errore della regina Lili, ottocento anni fa: senza quello, i Poneglyph non sarebbero sparsi per il mondo. Se fu uno sbaglio o un piano, dice Im, la risposta deve trovarsi nella lettera che lei mandò ad Alabasta. Sapendo che non uscirà vivo da quella stanza, Cobra rivela come è firmata la lettera: Nefertari D. Lili. Morente, ne affida le parole a [[sabo|Sabo]]: i Poneglyph, la bandiera dell’alba e il suo nome completo.',
          en: '[[im|Im]] tells [[nefertari-cobra|Cobra]] that D. is the name of those who once opposed them, and that it all goes back to Queen Lili’s blunder eight hundred years ago: without it, the Poneglyphs would not be scattered across the world. Whether it was a mistake or a plan, Im says, the answer must be in the letter she sent to Alabasta. Knowing he will not leave the room alive, Cobra says how the letter is signed: Nefertari D. Lili. Dying, he passes its words on to [[sabo|Sabo]]: the Poneglyphs, the flag of the dawn, and her full name.',
        },
      },
    },
  ],
  'figarland-garling': [
    {
      episode: 1120,
      value: {
        title: { it: 'Il giudice', en: 'The judge' },
        body: {
          it: 'A Mary Geoise un Drago Celeste è appena stato giustiziato, e il resto del mondo non lo saprà mai. Intorno, gli altri nobili si lamentano perché il cibo sta finendo. Il giudice è stato un tempo un campione su un’isola chiamata God Valley, e oggi è il comandante supremo dei Cavalieri di Dio: San Figarland Garling. Il giustiziato è [[donquixote-mjosgard|Myosgard]], che aveva difeso gli uomini-pesce. Chi difende la feccia, dice Garling, vale meno della feccia che protegge.',
          en: 'At Mary Geoise a Celestial Dragon has just been executed, and the rest of the world will never hear of it. Around the execution, the other nobles complain that their food is running out. The judge was once a champion on an island called God Valley and is now the Supreme Commander of the Knights of God: Saint Figarland Garling. The man executed is [[donquixote-mjosgard|Mjosgard]], who defended the fish-men. Anyone who defends scum, Garling says, is lower than the scum he protects.',
        },
      },
    },
    {
      episode: 1129,
      value: {
        title: { it: 'Falsa partenza', en: 'A false start' },
        body: {
          it: 'Nei ricordi di [[bartholomew-kuma|Kuma]], trentotto anni fa nel West Blue, i Draghi Celesti aprono la loro gara di caccia su God Valley, un’isola che non fa parte del Governo Mondiale, e la preda è la sua gente. Quando il re dell’isola protesta che vogliono uccidere il suo popolo per divertimento, Garling lo abbatte prima che la caccia sia cominciata. Il presentatore annuncia una falsa partenza: Garling, un Cavaliere di Dio e tra i favoriti, partirà da meno diecimila punti. Lui risponde che l’handicap renderà la gara più interessante.',
          en: 'In the memories of [[bartholomew-kuma|Kuma]], thirty-eight years ago in the West Blue, the Celestial Dragons open their hunting competition on God Valley, an island outside the World Government, and its people are the prey. When the island’s king protests that they mean to kill his people for sport, Garling strikes him down before the hunt has started. The announcer calls a false start: Garling, a Knight of God and a favourite to win, will begin on minus ten thousand points. He answers that the handicap will make the competition more interesting.',
        },
      },
    },
    ...SCIENCE_AND_DEFENCE,
  ],
  'bluegrass': [
    {
      episode: 1128,
      value: {
        title: {
          it: 'Il Pacifista che cavalca',
          en: 'The Pacifista she rides',
        },
        body: {
          it: 'Nella Fabiriophase un viceammiraglio trova [[jewelry-bonney|Bonney]], che gli stende gli uomini con il suo N.D.E., e la ragazza scappa dritta davanti a Bluegrass. La vecchia è in groppa a un Pacifista, e anche se le macchine si sono appena rivoltate contro la Marina, questa le obbedisce ancora: con un esemplare solo, dice, la gerarchia di comando non conta, perché lei ha mangiato il Frutto Nori Nori e comanda qualunque cosa cavalchi. Chiede se uccidere Bonney basterà a sciogliere la maledizione sui suoi uomini, e le ordina di restituire loro la loro età. [[sanji|Sanji]] toglie Bonney di mezzo, e i due salgono sul carro armato dove li aspetta [[vegapunk|Vegapunk]].',
          en: 'In the Fabiriophase, a vice admiral finds [[jewelry-bonney|Bonney]], who drops his men with her N.D.E., and the girl runs straight into Bluegrass. The old woman is sitting on a Pacifista, and although the machines have just turned on the Marines, this one still obeys her: with only one of them, she says, the authority hierarchy does not matter, because she is a Driving Human who ate the Ride-Ride Fruit and controls anything she rides. She asks whether killing Bonney would lift the curse on her men, and orders her to give them back their ages. [[sanji|Sanji]] pulls Bonney out of the way, and the two climb into the tank where [[vegapunk|Vegapunk]] is waiting.',
        },
      },
    },
    {
      episode: 1142,
      chapter: 1108,
      value: {
        title: { it: 'Per mare', en: 'By sea' },
        body: {
          it: 'Protetti dai loro scudi a bolla, i Pacifista sparano sulla flotta, e Bluegrass si lamenta che contro di loro non c’è gusto: a vincere ci si rimette, a perdere è un’ingiustizia. Quando i viceammiragli ricevono l’ordine di lasciare i loro posti e uccidere [[jewelry-bonney|Bonney]], lei sceglie il mare. Prende il comando di una delle bestie marine meccaniche del laboratorio e fa salire con sé [[doll|Doll]], diretta verso la nave dei giganti sulla costa nord-orientale. Durante la traversata le chiede se ha mai combattuto un gigante. Doll risponde che più di vent’anni fa aveva un gigante come superiore, e Bluegrass se lo ricorda: [[jaguar-d-saul|Sauro]], uno forte.',
          en: 'Behind their bubble shields the Pacifistas are firing on the fleet, and Bluegrass complains that there is no joy in fighting them: beating them is a loss, being beaten is an injustice. When the vice admirals are ordered to leave their posts and kill [[jewelry-bonney|Bonney]], she chooses the sea. She takes control of one of the Sea Beast Weapons and has [[doll|Doll]] climb on with her, heading for the giants’ ship on the northeast coast. On the way she asks whether Doll has ever fought a giant. More than twenty years ago, Doll answers, her superior was one, and Bluegrass remembers him: [[jaguar-d-saul|Saul]], who was strong.',
        },
      },
    },
    {
      episode: 1151,
      chapter: 1118,
      value: {
        title: { it: 'Una bambina', en: 'A child again' },
        body: {
          it: 'La nave dei giganti sta virando per lasciare la costa nord-orientale quando Bluegrass le arriva addosso con la sua bestia marina meccanica e spara, aprendole un buco nello scafo. Un marine grida il suo nome. Ma la nave imbarca i suoi, e [[jewelry-bonney|Bonney]] trasforma lei e [[doll|Doll]] in due bambine. Ridotta così, Bluegrass non può che ammirare un potere del genere. Bonney avverte i marine che, se non riescono a prenderla, saranno loro a passare dei guai, e le navi aprono il fuoco mentre i giganti prendono il largo.',
          en: 'The giants’ ship is turning to leave the northeast coast when Bluegrass comes at it on her Sea Beast Weapon and fires, tearing a hole in its hull. A Marine shouts her name. But the ship takes its people aboard, and [[jewelry-bonney|Bonney]] turns Bluegrass and [[doll|Doll]] into two small children. Shrunk like that, Bluegrass can only marvel at the power. Bonney warns the Marines that they will be in trouble if they fail to catch her, and the ships open fire as the giants put out to sea.',
        },
      },
    },
  ],
  'pomsky': [
    {
      episode: 1128,
      value: {
        title: { it: 'Il martello della lontra', en: 'Otter Hammer' },
        body: {
          it: 'Il radar di [[sanji|Sanji]] lo porta da [[jewelry-bonney|Bonney]], ma Pomsky arriva prima: finalmente l’ha trovata, grida, e vuole che paghi per quello che ha fatto ai suoi uomini. Bonney lancia il suo N.D.E., e i soldati intorno a lui crollano, gemendo di aver visto l’aldilà. Pomsky resta lì a chiedere che cosa sia successo. Mentre [[bluegrass|Bluegrass]] mette la ragazza alle strette in groppa a un Pacifista, arriva Sanji, e Pomsky, per metà lontra, cala su tutti e due il suo Otter Hammer. Lo schivano e corrono verso il carro armato dove li aspetta [[vegapunk|Vegapunk]].',
          en: '[[sanji|Sanji]]’s radar leads him to [[jewelry-bonney|Bonney]], but Pomsky gets there first: at last he has found her, he shouts, and he wants her to pay for what she did to his men. Bonney fires her N.D.E., and the soldiers around him drop, groaning that they have seen the other side. Pomsky is left asking them what is wrong. While [[bluegrass|Bluegrass]] corners the girl from the back of a Pacifista, Sanji arrives, and Pomsky, half otter now, brings his Otter Hammer down on the two of them. They dodge it and run for the tank where [[vegapunk|Vegapunk]] is waiting.',
        },
      },
    },
    {
      episode: 1142,
      value: {
        title: { it: 'Dentro l’isola', en: 'Onto the island' },
        body: {
          it: 'I Pacifista sparano sulla flotta, e i viceammiragli ricevono l’ordine di lasciare i loro posti e uccidere [[jewelry-bonney|Bonney]], che ha il comando delle macchine. [[tosa|Tosa]] annuncia di averla nel mirino e le va dietro. Poi la sua linea tace. Pomsky si chiede se sia stato battuto dalla reazione della preda o se abbia incontrato uno dei giganti sbarcati dall’altra parte dell’isola, e decide di andare a vedere: lui attraverserà l’isola, mentre [[bluegrass|Bluegrass]] prende la via del mare.',
          en: 'The Pacifistas are firing on the fleet, and the vice admirals are ordered to leave their posts and kill [[jewelry-bonney|Bonney]], who has command of the machines. [[tosa|Tosa]] reports that he has her in sight and goes after her. Then his line goes dead. Pomsky wonders whether his prey struck back and beat him, or whether he ran into one of the giants who have landed on the far side of the island, and decides to find out: he will go through the island, while [[bluegrass|Bluegrass]] takes the sea.',
        },
      },
    },
    {
      episode: 1146,
      chapter: 1112,
      value: {
        title: { it: 'Non chiamarlo arma', en: 'Not a weapon' },
        body: {
          it: 'Con [[guillotine|Guillotine]] e [[red-king|Red King]] aspetta davanti alla nave dei giganti per impedire a [[jewelry-bonney|Bonney]] di salire a bordo. [[franky|Franky]] mette a terra Red King, e Pomsky punta sulla ragazza: quelle armi, grida, non se le terrà. Bonney affida [[bartholomew-kuma|Kuma]] a un gigante e dice a Pomsky di non chiamare arma suo padre. Poi lo trasforma in un bambino piccolo e lo spedisce via con un calcio, gridando che suo padre è un eroe e ordinandogli di rimangiarsi quello che ha detto. Guillotine le chiede di smettere: la scena è troppo penosa.',
          en: 'With [[guillotine|Guillotine]] and [[red-king|Red King]] he waits in front of the giants’ ship to stop [[jewelry-bonney|Bonney]] from boarding it. [[franky|Franky]] knocks Red King down, and Pomsky goes for the girl: she will not keep those weapons, he shouts. Bonney leaves [[bartholomew-kuma|Kuma]] to a giant and tells Pomsky not to call her father a weapon. Then she turns him into a small child and kicks him away, shouting that her father is a hero and telling him to take it back. Guillotine begs her to stop: the scene is too pathetic.',
        },
      },
    },
  ],
  'clapp': [
    {
      episode: 1129,
      value: {
        title: { it: 'Resisti e sopravvivi', en: 'Endure and survive' },
        body: {
          it: 'Su Egghead [[jaygarcia-saturn|Saturn]] chiama [[bartholomew-kuma|Kuma]] l’unico superstite dei Bucanieri, e la storia torna alla nascita di Kuma. Klap si rivolge al medico, che capisce che si tratta del sangue del bambino e promette di non dirlo a nessuno. Anni dopo lo stesso medico piomba in casa: al suo ospedale sono arrivati gli uomini del Governo, Klap deve scappare. Li prendono tutti lo stesso, mentre lui li supplica di lasciare andare moglie e figlio, perché il sangue dei Bucanieri ce l’ha solo lui. Da schiavo, Kuma ritrova il padre ferito e scopre che sua madre è morta. Quando Kuma risponde che anche per lui sarebbe meglio morire, Klap gli dice di resistere: Nika, il Dio del Sole, verrà a portarlo sotto il sole. Nika ride sempre, dice, e ne balla il ritmo. Un Drago Celeste gli spara per il rumore.',
          en: 'On Egghead, [[jaygarcia-saturn|Saturn]] calls [[bartholomew-kuma|Kuma]] the sole survivor of the Buccaneers, and the story goes back to Kuma’s birth. Clapp turns to the doctor, who guesses it is about the baby’s blood and promises never to tell. Years later the same doctor bursts in: Government men have come to the hospital, and Clapp must run. The family is taken anyway, while Clapp begs them to let his wife and son go, since only he has Buccaneer blood. As a slave, Kuma meets his injured father again and learns that his mother is dead. When Kuma says he would be better off dead too, Clapp tells him to endure: Nika, the Sun God, will come and take him into the sun. Nika is always laughing, he says, and he dances the rhythm. A Celestial Dragon shoots him for the noise.',
        },
      },
    },
    {
      episode: 1131,
      value: {
        title: { it: 'Dai tempi di tuo padre', en: 'Since your father’s time' },
        body: {
          it: 'Nel Regno di Sorbet, ogni domenica [[bartholomew-kuma|Kuma]] cura gli anziani che vengono nella sua chiesa. Uno di loro la frequenta dai tempi di suo padre, e racconta che un giorno l’intera famiglia è sparita e che tutti si sono sentiti sollevati quando Kuma è tornato. I suoi genitori, dice, saranno felici da qualche parte, a vedere il figlio diventato pastore. Anni dopo [[ginny|Ginny]] chiede a Kuma di sposarla, e lui dice di no. Nella testa risente il padre che supplica gli uomini del Governo di lasciare andare moglie e figlio, perché il sangue dei Bucanieri ce l’ha solo lui, e che gli dice che sua madre è morta. Kuma non vuole che Ginny sia infelice.',
          en: 'In the Sorbet Kingdom, every Sunday [[bartholomew-kuma|Kuma]] treats the old people who come to his church. One of them has been coming since his father’s time, and says the whole family vanished one day and that everyone was relieved when Kuma came back. His parents, the parishioner says, must be happy somewhere to see their son become a pastor. Years later [[ginny|Ginny]] asks Kuma to marry her, and he says no. In his head he hears his father again, begging the Government men to let his wife and child go since only he has Buccaneer blood, and telling him that his mother is dead. Kuma does not want Ginny to be unhappy.',
        },
      },
    },
  ],
  'bekori': [
    {
      episode: 1131,
      value: {
        title: { it: 'Soltanto il nord', en: 'Only the north' },
        body: {
          it: 'Gli anziani che vengono nella chiesa di [[bartholomew-kuma|Kuma]] dicono che il nuovo re, Bekori, non ha cuore: i malati che non possono pagare il tributo celeste finiscono nelle sue prigioni, e un vecchio rinchiuso lì è appena morto di fame. Anni dopo i suoi soldati cominciano a portare via la gente del sud, e Kuma li affronta. A un soldato Bekori spiega la nuova legge: da oggi il Regno di Sorbet è soltanto il nord dell’isola, perché il tributo si calcola sul numero dei cittadini e il sud, pieno di vecchi che pagano poco, trascina giù tutti. Kuma, [[ginny|Ginny]] e i loro amici finiscono in cella. Poi qualcuno assalta il palazzo, Bekori cede e la legge sugli schiavi viene abolita. Ad assaltarlo sono stati [[emporio-ivankov|Ivankov]] e [[monkey-d-dragon|Dragon]].',
          en: 'The old people who come to [[bartholomew-kuma|Kuma]]’s church say the new king, Bekori, is cold and heartless: the sick who cannot pay the Heavenly Tribute go to his prison, and an old man jailed there has just starved to death. Years later his soldiers start carrying off people from the South, and Kuma fights them. Bekori explains the new law to a soldier: from today only the north of the island is the Sorbet Kingdom, because the tribute is set by the number of citizens and the South, full of old people who pay little, drags everyone down. Kuma, [[ginny|Ginny]] and their friends end up in his cells. Then outsiders storm the palace, Bekori gives in and the slave policy is repealed. The outsiders are [[emporio-ivankov|Ivankov]] and [[monkey-d-dragon|Dragon]].',
        },
      },
    },
    {
      episode: 1133,
      value: {
        title: {
          it: 'La rivoluzione di un uomo solo',
          en: 'The Solo Revolution',
        },
        body: {
          it: 'Sedici anni dopo Bekori ci riprova: il sud brucia, e lui spiega che un paese lontano, a est, ha fatto lo stesso e si è guadagnato le lodi dei Draghi Celesti. Quando davanti al castello si radunano i manifestanti, ordina di spararne quattro o cinque. Poi arriva [[bartholomew-kuma|Kuma]]. Bekori gli offre tutta la terra che ha bruciato, poi lo avverte che il Governo Mondiale non tollererà un attacco al re, e Kuma abbatte il castello con un colpo solo. Quella notte resta nella storia come la rivoluzione di un uomo solo. Dall’esilio Bekori sta dietro ai giornali che accusano Kuma di aver bruciato un villaggio e preso il trono con la forza. Poi torna con una flotta della Marina, gridando che il re di questo paese è lui. Kuma affonda tutte le navi.',
          en: 'Sixteen years later Bekori tries again: the South burns, and he explains that a country far to the east did the same and won the Celestial Dragons’ praise. When protesters gather at the castle gate, he orders four or five of them shot. Then [[bartholomew-kuma|Kuma]] walks in. Bekori offers him all the land he has burned, then warns him that the World Government will not tolerate an attack on a king, and Kuma brings the whole castle down in one blow. The night goes down as the Solo Revolution. From exile Bekori is behind newspaper stories saying Kuma burned a village and took the throne by force. Then he comes back with a Navy fleet, shouting that he is the king of this country. Kuma sinks every ship.',
        },
      },
    },
  ],
  'conney': [
    {
      episode: 1133,
      value: {
        title: { it: 'Scambiata per Bonney', en: 'Taken for Bonney' },
        body: {
          it: 'Nella chiesa di [[bartholomew-kuma|Kuma]], [[jewelry-bonney|Bonney]] ha appena scoperto di poter cambiare età e prova a farsi vecchia. Intanto alla porta bussa [[bulldog|Bulldog]], che chiede udienza a re Kuma e dice che sua madre è già dentro: Conney, l’ex regina madre. La vecchina rugosa è proprio quella che Gyogyo ha appena scambiato per Bonney, e Kuma e Gyogyo si scusano; lei risponde che non importa. Bulldog porta la notizia che [[bekori|Bekori]] vuole riprendersi il trono con l’aiuto del Governo Mondiale. Prima di lasciare il paese, Kuma dice a Bonney di fare la brava e di ascoltare Bulldog e Conney.',
          en: 'In [[bartholomew-kuma|Kuma]]’s church, [[jewelry-bonney|Bonney]] has just found out she can change her age and is trying to make herself old. Meanwhile [[bulldog|Bulldog]] knocks, asks for an audience with King Kuma, and says his mother is already inside: Conney, the former queen dowager. The wrinkled little woman is the one Gyogyo has just taken for Bonney, and Kuma and Gyogyo apologise; she tells them it is fine. Bulldog brings word that [[bekori|Bekori]] means to take back the throne with the World Government behind him. Before he leaves the country, Kuma tells Bonney to be good and to listen to Bulldog and Conney.',
        },
      },
    },
    {
      episode: 1135,
      chapter: 1101,
      value: {
        title: { it: 'Il lupo saggio', en: 'A wise wolf' },
        body: {
          it: 'Le lettere di [[bartholomew-kuma|Kuma]] non arrivano, e Conney dice a [[jewelry-bonney|Bonney]] di avere pazienza. Quando Gyogyo le chiede perché i poteri di Bonney debbano restare segreti, risponde che è per prudenza: il lupo saggio nasconde le zanne. Il nono compleanno di Bonney si festeggia con la pizza gigante speciale di nonna Conney. Quando Bonney è guarita e [[alpha|Alpha]] le vieta ancora di uscire, Conney le dice la verità: Alpha e i suoi sono agenti dei servizi segreti del Governo, e Alpha, ubriaca in città, ha detto che la bambina è già guarita. Conney ha già parlato con Gyogyo e gli altri, e manda Bonney al porto. Bonney esce travestita da lei, e quando Alpha arriva a cercarla, Conney le dice di essere Bonney.',
          en: '[[bartholomew-kuma|Kuma]]’s letters never come, and Conney tells [[jewelry-bonney|Bonney]] to be patient. When Gyogyo asks why Bonney’s powers must be kept secret, she says it is just to be safe: a wise wolf hides its fangs. Bonney’s ninth birthday is celebrated with Grandma Conney’s special giant pizza. When Bonney is cured and [[alpha|Alpha]] still will not let her out, Conney tells her the truth: Alpha and her people are Government intelligence agents, and Alpha, drunk in town, has said that the girl is already cured. Conney has already spoken to Gyogyo and the others, and sends Bonney to the port. Bonney walks out disguised as her, and when Alpha comes looking, Conney tells her that she is Bonney.',
        },
      },
    },
  ],
  'bulldog': [
    {
      episode: 1133,
      value: {
        title: { it: 'Udienza da re Kuma', en: 'An audience with King Kuma' },
        body: {
          it: 'Dopo la rivoluzione di un uomo solo, [[bartholomew-kuma|Kuma]] è re soltanto di nome e continua a vivere nella sua vecchia chiesa; a governare il paese dal palazzo è Bulldog, che era re due regni fa. Un giorno bussa alla chiesa e chiede udienza, si presenta a [[jewelry-bonney|Bonney]] come l’aiutante di suo padre e annuncia che sua madre, [[conney|Conney]], è già lì. In giro c’è un giornale secondo cui Kuma ha bruciato un villaggio e preso il trono con la forza. Dietro c’è [[bekori|Bekori]], dice Bulldog: ha il Governo Mondiale dalla sua e si preparano navi da guerra. Kuma risponde che combatterà, e gli chiede di prendere il trono e di proteggere Bonney. Bulldog promette di ricreare per lei le condizioni della chiesa.',
          en: 'After the Solo Revolution, [[bartholomew-kuma|Kuma]] is king in name only and goes on living in his old church; the country is run from the palace by Bulldog, who was king two reigns ago. One day he knocks at the church and asks for an audience, introduces himself to [[jewelry-bonney|Bonney]] as her father’s aide, and says his mother, [[conney|Conney]], is already there. A newspaper is going round saying Kuma burned a village and took the throne by force. [[bekori|Bekori]] is behind it, Bulldog says: he has the World Government on his side, and warships are being prepared. Kuma answers that he will fight, and asks Bulldog to take the throne and shelter Bonney. Bulldog promises to recreate the church’s conditions for her.',
        },
      },
    },
  ],
  'alpha': [
    {
      episode: 1134,
      value: {
        title: { it: 'L’infermiera Alpha', en: 'Nurse Alpha' },
        body: {
          it: 'Dopo sei mesi nel laboratorio di [[vegapunk|Vegapunk]], [[bartholomew-kuma|Kuma]] riporta [[jewelry-bonney|Bonney]] alla chiesa di Sorbet, e [[conney|Conney]] dice che tutti saranno felici di badare di nuovo a lei. Allora si fa avanti una donna: per ordine del medico resterà con Bonney finché non sarà guarita del tutto, e ogni giorno le misurerà la febbre e le darà la medicina. È Alpha, un’infermiera. I suoi costruiscono un alloggio davanti alla chiesa, e lei avverte tutti di portare un documento: finché la bambina non è guarita, nessuna persona sospetta può avvicinarla. Prima che Kuma parta, nessuno dei due parla ad alta voce. Il collo di un bambino, pensa lei, non è niente da spezzare. Lo so, pensa lui, non tornerò.',
          en: 'After six months in [[vegapunk|Vegapunk]]’s laboratory, [[bartholomew-kuma|Kuma]] brings [[jewelry-bonney|Bonney]] back to the church in Sorbet, and [[conney|Conney]] says they will all be happy to look after her again. Then a woman steps forward: by the doctor’s orders she will stay with Bonney until she is fully cured, taking her temperature and giving her medicine every day. She is Alpha, a nurse. Her people build their lodgings in front of the church, and she tells everyone to carry ID, since no suspicious person may come near the girl until she is cured. Before Kuma leaves, neither of them says anything aloud. A child’s neck, she thinks, is nothing to snap. I know, he thinks, I will not come back.',
        },
      },
    },
    {
      episode: 1135,
      value: {
        title: { it: 'La fuga', en: 'The escape' },
        body: {
          it: 'Ogni lettera di [[bartholomew-kuma|Kuma]] passa prima da Alpha: il giornale lo fa portare alla cassetta della chiesa, le lettere no, una decina al mese, e lei le liquida con disprezzo. La medicina che dà ogni giorno a [[jewelry-bonney|Bonney]], pensa, è solo una caramella cattiva. Quando Bonney è guarita, Alpha le vieta di uscire prima dei dieci anni. Poi [[conney|Conney]] scopre che Alpha, ubriaca in città, ha detto che la bambina è guarita, e che lei e i suoi sono agenti del Governo. Bonney esce travestita da Conney. Alpha insegue in volo la barca da pesca con le tecniche di combattimento del Governo: la bambina si può ferire, purché non muoia, e chi l’aiuta si può eliminare. Bonney prende l’aspetto di Nika e la abbatte con un pugno gigante.',
          en: 'Every letter [[bartholomew-kuma|Kuma]] sends reaches Alpha first: she has the newspaper taken to the church mailbox but not the letters, about ten a month, which she sneers at. The medicine she gives [[jewelry-bonney|Bonney]] every day is, she thinks, only a bad-tasting candy. When Bonney is cured, Alpha refuses to let her out before her tenth birthday. Then [[conney|Conney]] learns that Alpha, drunk in town, has said the girl is cured, and that Alpha’s people are Government agents. Bonney walks out disguised as Conney. Alpha flies after the fishing boat with the Six Powers: the girl may be hurt short of death, and whoever helps her may be killed. Bonney takes on the look of Nika and strikes her down with a giant fist.',
        },
      },
    },
  ],
  'red-king': [
    {
      episode: 1141,
      value: {
        title: { it: 'Avanti le navi da guerra', en: 'Warships forward' },
        body: {
          it: 'I Pacifista si sono rivoltati contro la flotta della Marina, e i rapporti sui danni non smettono di arrivare: una trentina di navi piccole e medie sono già affondate, e il numero cresce. Dall’altoparlante Red King chiede il conto, poi dà l’ordine: le navi piccole e medie si ritirano, avanzano solo quelle da guerra, perché così non si va da nessuna parte. I suoi uomini rispondono, sissignore, viceammiraglio Red King, e le navi da guerra aprono il fuoco sui Pacifista. Qualcuno chiede perché debbano attaccare le loro stesse armi.',
          en: 'The Pacifistas have turned on the Marine fleet, and the damage reports keep coming in: some thirty small and medium ships have already sunk, and the number is rising. Over the speakers Red King asks for the count, then gives the order: the small and medium vessels fall back, only the warships move forward, because this is getting them nowhere. His men answer, yes, Vice Admiral Red King, and the warships open fire on the Pacifistas. Someone asks why they have to attack their own weapons.',
        },
      },
    },
    {
      episode: 1146,
      chapter: 1112,
      value: {
        title: {
          it: 'Il destro di Franky',
          en: 'Steam against a Strong Right',
        },
        body: {
          it: 'La nave dei giganti aspetta sulla costa nord-orientale, e Red King le sta davanti con [[guillotine|Guillotine]] e [[pomsky|Pomsky]] per impedire a [[jewelry-bonney|Bonney]] di salire a bordo. Quando arrivano i giganti che portano lei, [[franky|Franky]] e [[bartholomew-kuma|Kuma]], Franky dice ai viceammiragli di togliersi di mezzo, e Red King risponde che non li lascerà passare. I due colpiscono nello stesso momento: lo Steam Knuckle di Red King contro lo Strong Right di Franky. Red King non fa in tempo a finire il nome della sua tecnica che il pugno di Franky lo manda a terra.',
          en: 'The giants’ ship is waiting on the northeast coast, and Red King stands in front of it with [[guillotine|Guillotine]] and [[pomsky|Pomsky]] to keep [[jewelry-bonney|Bonney]] from boarding. When the giants carrying her, [[franky|Franky]] and [[bartholomew-kuma|Kuma]] arrive, Franky tells the vice admirals to get out of the way, and Red King answers that he will not let them pass. The two punch at the same moment: Red King’s Steam Knuckle against Franky’s Strong Right. Red King has not finished calling the name of his technique when Franky’s fist knocks him down.',
        },
      },
    },
  ],
  'hound': [
    {
      episode: 1142,
      value: {
        title: { it: 'Annullare il Buster Call', en: 'Calling it off' },
        body: {
          it: 'Protetti dai loro scudi a bolla, i Pacifista continuano ad affondare la flotta, i giganti sono sbarcati dall’altra parte dell’isola e gli imprevisti si susseguono. Hound chiede se il Buster Call si possa annullare, anche se sarebbe la prima volta. [[guillotine|Guillotine]] non ne vuole sapere: è stato [[vegapunk|Vegapunk]] a dare a un pirata il potere sui Pacifista, il che fa di lui un traditore del Governo e un criminale, e annullare non è possibile. Per rimettere in piedi la battaglia bisogna riprendersi le macchine, e a ogni viceammiraglio arriva l’ordine: lasciare il proprio posto e uccidere [[jewelry-bonney|Bonney]].',
          en: 'Behind their bubble shields the Pacifistas keep sinking the fleet, the giants have landed on the far side of the island, and one unexpected event follows another. Hound asks whether the Buster Call could be called off, although that would be unprecedented. [[guillotine|Guillotine]] will not have it: it was [[vegapunk|Vegapunk]] who gave a pirate power over the Pacifistas, which makes him a complete traitor to the Government and a major offender, and calling it off is not an option. To turn things around they have to take the machines back, and the order goes out to every vice admiral: leave your post and kill [[jewelry-bonney|Bonney]].',
        },
      },
    },
    {
      episode: 1152,
      chapter: 1120,
      value: {
        title: { it: 'Nessuna informazione', en: 'No information' },
        body: {
          it: 'La nave dei giganti si sta allontanando dalla costa nord-orientale quando sopra Egghead si alzano quattro sagome enormi: un cinghiale, un serpente, un uccello e un robot. Un marine si volta verso Hound e gli chiede che cosa stia succedendo. Hound non ha una risposta: non lo sa, dice, e non ha nessuna informazione. Il robot è [[emet|Emet]], il gigante di ferro, e parla. Si mette tra [[monkey-d-luffy|Rufy]] e gli Astri di Saggezza che lo inseguono, e dice di essere felice di poter combattere di nuovo per lui.',
          en: 'The giants’ ship is pulling away from the northeast coast when four enormous shapes rise over Egghead: a boar, a snake, a bird and a robot. A Marine turns to Hound and asks what is going on. Hound has no answer: he does not know, he says, and he has no information. The robot is [[emet|Emet]], the iron giant, and it speaks. It steps between [[monkey-d-luffy|Luffy]] and the Elders who are chasing him, and says it is happy to fight for him again.',
        },
      },
    },
    {
      episode: 1155,
      chapter: 1125,
      value: {
        title: { it: 'Duecento anni fermo', en: 'Two hundred years still' },
        body: {
          it: 'I pirati sono scappati, e i nove viceammiragli si scusano con [[jaygarcia-saturn|Saturn]]: hanno guidato il Buster Call e hanno comunque lasciato fuggire la ciurma di Cappello di Paglia e [[jewelry-bonney|Bonney]]. Saturn non permette loro di inseguirli fino a Erbaf. Il vero errore, dice, è stata la trasmissione di [[vegapunk|Vegapunk]], ed è un’ironia che a salvare i pirati sia stato il gigante di ferro, [[emet|Emet]]: duecento anni fa l’ordine era di smantellarlo, ma lui disse di studiarlo, e da allora non si era più mosso, fino a muoversi per proteggere [[monkey-d-luffy|Rufy]]. Poco dopo il corpo di Saturn avvizzisce davanti ai viceammiragli, e di lui restano solo le ossa.',
          en: 'The pirates have got away, and the nine vice admirals apologise to [[jaygarcia-saturn|Saturn]]: they led the Buster Call and still let the Straw Hats and [[jewelry-bonney|Bonney]] escape. Saturn will not let them follow to Elbaph. The real blunder, he says, was [[vegapunk|Vegapunk]]’s broadcast, and it is ironic that the iron giant, [[emet|Emet]], helped the pirates escape: two hundred years ago the order was to scrap it, but he told them to study it instead, and it never moved again until it moved to protect [[monkey-d-luffy|Luffy]]. Soon after, Saturn’s body withers in front of the vice admirals, and nothing is left of him but bones.',
        },
      },
    },
  ],
  'guillotine': [
    {
      episode: 1142,
      value: {
        title: { it: 'Un traditore', en: 'A complete traitor' },
        body: {
          it: 'Protetti dai loro scudi a bolla, i Pacifista affondano una nave della Marina dopo l’altra, e [[hound|Hound]] si chiede se il Buster Call si possa annullare. Guillotine non vuole sentirne parlare. È stato [[vegapunk|Vegapunk]], dice, a dare a un pirata il potere sui Pacifista, e questo fa di lui un traditore del Governo e un criminale: annullare l’operazione non è possibile. Per rimettere in piedi la battaglia bisogna prima riportare i Pacifista sotto il loro comando. L’ordine che segue chiede a ogni viceammiraglio di lasciare il proprio posto e uccidere la pirata che ha quel potere, [[jewelry-bonney|Bonney]].',
          en: 'Behind their bubble shields the Pacifistas are sinking one Marine ship after another, and [[hound|Hound]] wonders whether the Buster Call could be called off. Guillotine will not hear of it. It was [[vegapunk|Vegapunk]], he says, who gave a pirate power over the Pacifistas, which makes him a complete traitor to the Government and a major offender, and calling the operation off is not an option. To turn the battle around they must first bring the Pacifistas back under their own command. The order that follows tells every vice admiral to leave his post and kill the pirate who holds that power, [[jewelry-bonney|Bonney]].',
        },
      },
    },
    {
      episode: 1146,
      chapter: 1112,
      value: {
        title: { it: 'Una scena penosa', en: 'Too pathetic to watch' },
        body: {
          it: 'I giganti portano [[franky|Franky]], [[jewelry-bonney|Bonney]] e [[bartholomew-kuma|Kuma]] verso la loro nave sulla costa nord-orientale, e davanti alla nave c’è Guillotine con [[red-king|Red King]] e [[pomsky|Pomsky]]: Bonney non deve salire a bordo. Franky mette a terra Red King. Pomsky dice a Bonney che quelle armi non se le terrà, e lei gli risponde di non chiamare arma suo padre. Trasforma Pomsky in un bambino piccolo e lo spedisce via con un calcio, gridando che suo padre è un eroe. Guillotine non riesce a guardare: la scena è troppo penosa, grida, e le chiede di smettere.',
          en: 'The giants are carrying [[franky|Franky]], [[jewelry-bonney|Bonney]] and [[bartholomew-kuma|Kuma]] to their ship on the northeast coast, and Guillotine stands in front of it with [[red-king|Red King]] and [[pomsky|Pomsky]]: Bonney is not to board. Franky knocks Red King down. Pomsky tells Bonney she will not keep those weapons, and she tells him not to call her father a weapon. She turns Pomsky into a small child and kicks him away, shouting that her father is a hero. Guillotine cannot bear to watch: the scene is too pathetic, he cries, and he asks her to stop.',
        },
      },
    },
  ],
  'tosa': [
    {
      episode: 1142,
      value: {
        title: { it: 'Il morso di Tosa', en: 'Tosa Bite' },
        body: {
          it: 'I viceammiragli ricevono l’ordine di uccidere [[jewelry-bonney|Bonney]], e Tosa è il primo a rispondere: qui Tosa, bersaglio individuato, si avvicina ed esegue. Lei fugge verso la costa nord-orientale con [[franky|Franky]] e [[atlas|Atlas]], e anche quando Franky spinge al massimo le sue scarpe a razzo, Tosa li raggiunge. Le sue unghie, dice, sono dieci Shigan che tranciano anche una corazza. Si lancia su di loro con il suo Tosa Bite, e un colpo di [[brogy|Brogi]], appena arrivato con [[dorry|Dori]], lo pianta nel terreno. Sulle navi, gli altri si accorgono che la linea di Tosa è muta.',
          en: 'The vice admirals are ordered to kill [[jewelry-bonney|Bonney]], and Tosa is the first to answer: this is Tosa, target confirmed, he will close in and carry out the order. She is fleeing towards the northeast coast with [[franky|Franky]] and [[atlas|Atlas]], and even when Franky pushes his rocket shoes to full power, Tosa catches up. His claws, he says, are ten Finger Pistols that will shred armour. He springs at them with his Tosa Bite, and a blow from [[brogy|Brogy]], just arrived with [[dorry|Dorry]], drives him into the ground. On the ships, the others notice that Tosa’s line has gone dead.',
        },
      },
    },
    {
      episode: 1155,
      chapter: 1125,
      value: {
        title: { it: 'Di nuovo tra i nove', en: 'Back among the nine' },
        body: {
          it: 'I pirati sono scappati, e Tosa è di nuovo in piedi tra i viceammiragli che si presentano a [[jaygarcia-saturn|Saturn]]. Si scusano insieme: in nove hanno guidato il Buster Call e hanno comunque lasciato fuggire la ciurma di Cappello di Paglia e [[jewelry-bonney|Bonney]], e ora vogliono inseguirli fino a Erbaf. Saturn dice di no: il vero errore è stata la trasmissione di [[vegapunk|Vegapunk]]. Quando il viceammiraglio Doberman gli chiede se Vegapunk abbia detto la verità, Saturn lo ferisce. Poi il corpo di Saturn comincia ad avvizzire, e prima che qualcuno possa aiutarlo scoppia, lasciando soltanto le ossa.',
          en: 'The pirates have escaped, and Tosa is back on his feet among the vice admirals who come before [[jaygarcia-saturn|Saturn]]. They apologise together: the nine of them led the Buster Call and still let the Straw Hats and [[jewelry-bonney|Bonney]] get away, and now they want to follow them to Elbaph. Saturn says no: the real blunder was [[vegapunk|Vegapunk]]’s broadcast. When Vice Admiral Doberman asks him whether Vegapunk told the truth, Saturn wounds him. Then Saturn’s own body begins to wither, and before anyone can help him it bursts, leaving only bones.',
        },
      },
    },
  ],
  'urban': [
    {
      episode: 1142,
      value: {
        title: { it: 'La linea di Tosa', en: 'Tosa’s line' },
        body: {
          it: 'I Pacifista si sono rivoltati contro la flotta, e Urban riferisce che dall’altra parte dell’isola sono sbarcati anche i giganti: un imprevisto dopo l’altro. I viceammiragli vengono mandati a uccidere [[jewelry-bonney|Bonney]], e [[tosa|Tosa]] annuncia di averla nel mirino. Poi più niente. È Urban il primo a dirlo: la linea di Tosa è muta. [[pomsky|Pomsky]] si chiede se sia stato battuto o se abbia incontrato un gigante, e si avvia verso l’interno dell’isola, mentre [[bluegrass|Bluegrass]] sceglie il mare.',
          en: 'The Pacifistas have turned on the fleet, and Urban reports that giants have landed on the far side of the island too: one unexpected event after another. The vice admirals are sent to kill [[jewelry-bonney|Bonney]], and [[tosa|Tosa]] reports that he has her in sight. Then nothing. Urban is the first to say it: Tosa’s line has gone dead. [[pomsky|Pomsky]] wonders whether he was beaten or ran into a giant and sets off into the island, while [[bluegrass|Bluegrass]] chooses the sea.',
        },
      },
    },
  ],
  'joy-boy': [
    {
      episode: 1148,
      value: {
        title: { it: 'Il primo pirata', en: 'The first pirate' },
        body: {
          it: 'Nel messaggio che ha registrato, [[vegapunk|Vegapunk]] racconta al mondo del Secolo Vuoto, il secolo cancellato dalla storia, e ne nomina il protagonista. Era un uomo nato novecento anni fa in un regno incredibilmente avanzato, che combatteva con un corpo elastico come Nika, il Dio del Sole, ed è stato il primo uomo al mondo a essere chiamato pirata. Il suo nome era Joy Boy. Combatté contro l’Alleanza di venti regni da cui sarebbe nato l’attuale Governo Mondiale, e la sua parte era così forte da costringerli a unire le forze.',
          en: 'In the broadcast he recorded, [[vegapunk|Vegapunk]] tells the world about the Void Century, the hundred years erased from history, and names its main character. He was a man born nine hundred years ago in an impossibly advanced kingdom, who fought with an elastic body like Nika, the Sun God, and he was the first man in the world to be called a pirate. His name was Joy Boy. He fought the Alliance of twenty kingdoms that came before today’s World Government, and his side was so strong that it forced them to join forces.',
        },
      },
    },
    {
      episode: 1149,
      chapter: 1116,
      value: {
        title: { it: 'La sconfitta', en: 'The defeat' },
        body: {
          it: 'Il messaggio di [[vegapunk|Vegapunk]] continua: il Secolo Vuoto finì con la sconfitta di Joy Boy, e lasciò dietro di sé i danni di una guerra che non si possono più riparare. Poi Vegapunk passa alle tre armi ancestrali che esistevano in passato, e dice che Joy Boy cercò di tramandarle alle generazioni future. Perché l’avrebbe fatto, e voleva forse che il mondo sprofondasse ancora di più? Vegapunk non dice chi fosse il buono e chi il cattivo: verrà un momento, dice, in cui tutte le risposte saranno chiare, ed è proprio allora che il mondo potrebbe sprofondare.',
          en: '[[vegapunk|Vegapunk]]’s broadcast goes on: the Void Century came to an end with Joy Boy’s defeat, and left behind the ravages of a war that can never be repaired. Then Vegapunk turns to the three ancient weapons that existed in the past, and says that Joy Boy sought to pass them on to future generations. Why would he do that, and did he want the world to sink further? Vegapunk does not say who was good and who was evil: a time will come, he says, when all the answers are clear, and that is exactly when the world could sink.',
        },
      },
    },
    {
      episode: 1153,
      chapter: 1122,
      value: {
        title: { it: 'Quando sarà il momento', en: 'When the time is right' },
        body: {
          it: '[[emet|Emet]] ricorda un giorno lontano, quando Joy Boy gli parla. Ha legato in un nodo il suo Haki più potente e l’ha chiuso dentro il robot: Emet vivrà ancora a lungo dopo di lui, e verrà il giorno in cui lui non potrà più aiutarlo. Quando la sua vita sarà in pericolo, o quella di qualcuno che vuole proteggere, sarà il momento giusto: dovrà sciogliere il nodo, e lui lo aiuterà dal passato, come fa sempre. Emet dice di essere felice: sarà come se lui ci fosse ancora, anche dopo la sua morte. Secoli dopo, su Egghead, Emet scioglie il nodo per salvare [[monkey-d-luffy|Rufy]].',
          en: '[[emet|Emet]] remembers a day long ago when Joy Boy talks to it. He has tied a knot of his greatest Haki and sealed it inside the robot: Emet will go on living long after he is gone, and one day he will no longer be able to help it. When its life is in danger, or the life of someone it wants to protect, that is the right time: it must untie the knot, and he will reach out from the past to help, as he always does. Emet says it is happy: it will be as if he were still there after his death. Centuries later, on Egghead, Emet unties the knot to save [[monkey-d-luffy|Luffy]].',
        },
      },
    },
  ],
  'emet': [
    {
      episode: 1151,
      value: {
        title: { it: 'Fuori dal mare', en: 'Out of the sea' },
        body: {
          it: 'Scaraventato in mare da [[topman-warcury|Warcury]], il Gigante di Ferro affonda fino al fondale davanti a Egghead, chiedendosi ancora dove sia finito [[joy-boy|Joy Boy]]. Poi nota un bagliore sopra l’acqua, dove [[monkey-d-luffy|Rufy]] ha ripreso la forma del Gear 5, e chiama Joy Boy. Ricorda una voce di tanto tempo fa: ascolta, Emet, solo quando sarà il momento. In superficie Warcury, nella sua forma di cinghiale, carica la nave dei giganti per schiacciarla. Il robot esce dal mare e lo allontana dalla nave con un pugno.',
          en: 'Knocked into the sea by [[topman-warcury|Warcury]], the Iron Giant sinks to the seabed off Egghead, still asking where [[joy-boy|Joy Boy]] has gone. Then it notices a glow above the water, where [[monkey-d-luffy|Luffy]] is back in his Gear 5 form, and it calls out for Joy Boy. It remembers a voice from long ago: listen, Emet, only when the time is right. On the surface Warcury, in his boar form, is charging the giants’ ship to crush it. The robot bursts out of the sea and punches him away from the ship.',
        },
      },
    },
    {
      episode: 1152,
      value: {
        title: {
          it: 'Il tuo nemico è il mio nemico',
          en: 'Your enemy is my enemy',
        },
        body: {
          it: 'Uscito dal mare, il robot parla a [[monkey-d-luffy|Rufy]]. Lo chiama [[joy-boy|Joy Boy]], dice di essere felice di rivederlo e di poter combattere ancora per lui, e che i nemici di Rufy sono anche i suoi. Rufy lo sente; chi gli sta intorno non sente niente. Il robot prende la mira e prova a sparare, ma l’arma, vecchia di novecento anni, non funziona, e [[shepherd-ju-peter|Ju Peter]] gli stacca un braccio a morsi. Più tardi, arrugginito e malconcio, chiede a Joy Boy se questo sia il momento giusto, e gli dice che lo userà.',
          en: 'Out of the sea, the robot speaks to [[monkey-d-luffy|Luffy]]. It calls him [[joy-boy|Joy Boy]], says it is happy to see him again and to fight for him again, and that his enemy is its enemy. Luffy can hear it; the people around him hear nothing. The robot takes aim and tries to fire, but the nine-hundred-year-old weapon does not work, and [[shepherd-ju-peter|Ju Peter]] bites off one of its arms. Later, rusted and battered, it asks Joy Boy whether this is the right time, and tells him it will use it.',
        },
      },
    },
    {
      episode: 1153,
      value: {
        title: { it: 'Il nodo', en: 'The knot' },
        body: {
          it: '[[topman-warcury|Warcury]] abbatte il robot e il messaggio di [[vegapunk|Vegapunk]] si interrompe. Il robot si rialza e chiede scusa a [[joy-boy|Joy Boy]]: sa che non può essere vivo, ma [[monkey-d-luffy|Rufy]] gli somiglia moltissimo, e non è riuscito a farlo diventare re. Chiede a Rufy come si chiama; lui glielo dice, e aggiunge che sarà lui a diventare il Re dei Pirati. Emet lo ringrazia per avergli fatto sentire di nuovo quel ritmo e gli promette che non lo lascerà morire. Poi libera un’ondata di Haki così forte che gli Astri di Saggezza che combattono sull’isola, tranne [[jaygarcia-saturn|Saturn]], spariscono. Tanto tempo prima, ricorda, Joy Boy aveva legato in un nodo il suo Haki più potente e glielo aveva chiuso dentro, da sciogliere al momento giusto. Poi Emet si spegne.',
          en: '[[topman-warcury|Warcury]] knocks the robot down and [[vegapunk|Vegapunk]]’s broadcast goes dead. It gets up again and apologises to [[joy-boy|Joy Boy]]: it knows he cannot be alive, but [[monkey-d-luffy|Luffy]] looks just like him, and it could not make him king. It asks Luffy his name; he gives it, and adds that he is the one who will be King of the Pirates. Emet thanks him for letting it hear that rhythm again and promises it will not let him die. Then it lets out a burst of Haki so strong that the Elders fighting on the island, all but [[jaygarcia-saturn|Saturn]], vanish. Long ago, it remembers, Joy Boy tied a knot of his greatest Haki and sealed it inside it, to be untied when the time was right. Then Emet powers down.',
        },
      },
    },
  ],
  'ahiru': BETS_ON_THE_SHORE,
  'ushiano': BETS_ON_THE_SHORE,
  'jiron': BETS_ON_THE_SHORE,
  'gambo': BETS_ON_THE_SHORE,
  'vegapunk': [
    {
      episode: 1096,
      chapter: 1066,
      value: {
        title: { it: 'Incastrato nel robot', en: 'Stuck in the robot' },
        body: {
          it: 'Un esperimento di teletrasporto va storto, e Vegapunk resta incastrato dentro la corazza di un robot gigante su Egghead. [[monkey-d-luffy|Rufy]] corre ad aiutarlo e lo tira fuori. Vegapunk lo ringrazia e sa chi è: il figlio di [[monkey-d-dragon|Dragon]], e sapeva che sarebbe venuto a Egghead. [[jewelry-bonney|Bonney]] riconosce lo scienziato. Poi i suoi stivali volanti lo portano troppo in alto, e deve chiedere aiuto di nuovo.',
          en: 'A warp experiment goes wrong, and Vegapunk ends up stuck inside the armour of a giant robot on Egghead. [[monkey-d-luffy|Luffy]] comes to his aid and pulls him free. Vegapunk thanks him and knows who he is: [[monkey-d-dragon|Dragon]]’s son, and he knew he would come to Egghead. [[jewelry-bonney|Bonney]] recognises the scientist. Then his floating boots carry him too high into the air, and he has to beg for help again.',
        },
      },
    },
    ...PUNK_RECORDS,
    {
      episode: 1098,
      chapter: 1068,
      value: {
        title: {
          it: 'Portami via da quest’isola',
          en: 'Take me off this island',
        },
        body: {
          it: 'Vegapunk chiede a [[monkey-d-luffy|Rufy]] di portarlo via da Egghead. Il suo sogno è dare a tutto il mondo energia gratis, perché i paesi smettano di farsi la guerra per averla. La chiave è l’antica energia che un tempo muoveva il robot gigante dell’isola, ma studiarla lo ha portato fino al Secolo Vuoto, e ora il Governo Mondiale lo vuole morto. Mentre parla, in lontananza scoppia un’esplosione: è arrivato il CP0.',
          en: 'Vegapunk asks [[monkey-d-luffy|Luffy]] to take him off Egghead. His dream is to give the whole world energy for free, so that countries stop going to war over it. The key is the ancient energy that once powered the giant robot on the island, but studying it has led him into the Void Century, and now the World Government wants him dead. As he speaks, an explosion goes off in the distance: CP0 has arrived.',
        },
      },
    },
    {
      episode: 1100,
      chapter: 1069,
      value: {
        title: {
          it: 'Un nome cancellato dalla storia',
          en: 'A name erased from history',
        },
        body: {
          it: 'Dal Labophase, Vegapunk guarda [[monkey-d-luffy|Rufy]] combattere contro [[rob-lucci|Lucci]] insieme alla ciurma e ai suoi satelliti. [[nami|Nami]] pensa che la nuova forma di Rufy faccia parte del Frutto Gom Gom, ma Vegapunk dice che quel nome non c’è nell’antica enciclopedia dei frutti del diavolo. Quella forma somiglia a un dio antico, il guerriero della liberazione che fa sorridere la gente: Nika, il Dio del Sole, un nome cancellato dalla storia che vivrà finché la gente lo desidererà. I frutti del diavolo, dice, sono la forma di ciò che le persone desiderano diventare, e il mare respinge chi li ha mangiati come un’anomalia.',
          en: 'From the Labophase, Vegapunk watches [[monkey-d-luffy|Luffy]] fight [[rob-lucci|Lucci]] with the Straw Hats and his satellites. [[nami|Nami]] takes Luffy’s new form for part of the Gum-Gum Fruit, but Vegapunk says that name is not in the ancient Devil Fruit encyclopedia. The form looks like an ancient god, the warrior of liberation who makes people smile: Nika, the Sun God, a name erased from history that will live on as long as people wish for it. Devil Fruits, he says, are the shape of what people wish to become, and the sea rejects their users as abnormal.',
        },
      },
    },
    ...A_PROMISE_TO_KUMA,
    {
      episode: 1108,
      chapter: 1076,
      value: {
        title: {
          it: 'Rinchiuso con gli agenti',
          en: 'Locked up with the agents',
        },
        body: {
          it: 'Cacciato dalla stanza dove si trova [[jewelry-bonney|Bonney]], Vegapunk viene catturato all’improvviso e chiuso in un tubo nelle profondità del Labophase, accanto agli agenti del Cipher Pol spariti dopo le loro visite a Egghead. Non sapeva che fossero prigionieri da tanto tempo. Capisce che la sua cattura ha a che fare con le sue ricerche sui Poneglyph, arrivate al Governo Mondiale.',
          en: 'Thrown out of the room where [[jewelry-bonney|Bonney]] is, Vegapunk is suddenly seized and sealed inside a tube deep in the Labophase, beside the Cipher Pol agents who vanished after visiting Egghead. He had no idea they had been held there so long. He realises that his capture has to do with his research on the Poneglyphs, which has reached the World Government.',
        },
      },
    },
    {
      episode: 1111,
      chapter: 1078,
      value: {
        title: { it: 'Basta un solo Vegapunk', en: 'One Vegapunk is enough' },
        body: {
          it: 'Vegapunk è ancora rinchiuso nel suo tubo quando [[shaka|Shaka]] lo trova, e [[york|York]] gli spara alla testa. Vegapunk, furioso, le chiede se sia stata lei a rinchiudere gli agenti. York risponde che vuole diventare una Nobile Mondiale, e ride: al mondo basta un solo Vegapunk.',
          en: 'Vegapunk is still sealed in his tube when [[shaka|Shaka]] finds him, and [[york|York]] shoots Shaka in the head. Vegapunk, furious, asks whether she is the one who locked the agents up. York answers that she wants to be a World Noble, and laughs: the world needs only one Vegapunk.',
        },
      },
    },
    {
      episode: 1123,
      chapter: 1089,
      value: {
        title: { it: 'Di nuovo libero', en: 'Free again' },
        body: {
          it: 'Di nuovo libero, Vegapunk è con la ciurma di Cappello di Paglia, [[jewelry-bonney|Bonney]] e [[rob-lucci|Lucci]] intorno a [[york|York]], che giace incatenata al pavimento. La ascolta mentre chiama gli Astri di Saggezza e chiede perché vogliano morta anche lei, e comincia a capire quanto la situazione sia grave.',
          en: 'Free again, Vegapunk stands with the Straw Hats, [[jewelry-bonney|Bonney]] and [[rob-lucci|Lucci]] around [[york|York]], who lies chained to the floor. He listens as she calls the Elders and asks why they want her dead too, and he begins to understand how grave things have become.',
        },
      },
    },
    {
      episode: 1126,
      chapter: 1092,
      value: {
        title: { it: 'La password di York', en: 'York’s password' },
        body: {
          it: 'Vegapunk, [[edison|Edison]] e [[atlas|Atlas]] riescono finalmente a forzare il codice che blocca il Frontier Dome, e lui si prepara alla fuga, senza sapere che il Vegaforce-01 che doveva portare via la nave è già distrutto. Poi davanti a lui compare [[borsalino|Kizaru]], che glielo annuncia. Prima che Kizaru possa colpire, [[monkey-d-luffy|Rufy]] torna nel Gear 5 e si scaglia su di lui.',
          en: 'Vegapunk, [[edison|Edison]] and [[atlas|Atlas]] finally crack the code that locks the Frontier Dome, and he gets ready to escape, not knowing that the Vegaforce-01 meant to carry the ship away is already wrecked. Then [[borsalino|Kizaru]] appears before him and tells him so. Before Kizaru can strike, [[monkey-d-luffy|Luffy]] is back in Gear 5 and goes for him.',
        },
      },
    },
    {
      episode: 1133,
      chapter: 1099,
      value: {
        title: { it: 'Il prezzo della cura', en: 'The price of a cure' },
        body: {
          it: 'Anni prima, [[bartholomew-kuma|Kuma]] porta [[jewelry-bonney|Bonney]] nel laboratorio che diventerà Egghead. Vegapunk gli dice che può curarla con un trattamento mai provato prima. Visitando Kuma scopre che è un Bucaniere, e gli chiede di fare da modello per i suoi soldati clonati: sarà quello il prezzo della cura di Bonney. Kuma chiede che cosa faranno i cloni. Manterranno la pace, risponde Vegapunk. Kuma, che la pace la desidera, accetta, e Vegapunk chiama i soldati Pacifista.',
          en: 'Years earlier, [[bartholomew-kuma|Kuma]] brings [[jewelry-bonney|Bonney]] to the laboratory that will become Egghead. Vegapunk tells him he can cure her with a treatment never tried before. Examining Kuma, he finds that he is a Buccaneer, and asks him to be the model for his clone soldiers: that will be the price of Bonney’s cure. Kuma asks what the clones will do. They will keep the peace, says Vegapunk. Kuma, who wants peace, agrees, and Vegapunk names the soldiers Pacifistas.',
        },
      },
    },
    ...SATURNS_CONDITIONS,
    ...THE_LAST_OPERATION,
    {
      episode: 1137,
      chapter: 1103,
      value: {
        title: { it: 'Un regalo da Kuma', en: 'A gift from Kuma' },
        body: {
          it: '[[jewelry-bonney|Bonney]] esce dalla stanza dove ha visto tutti i ricordi di [[bartholomew-kuma|Kuma]] e chiede scusa a Vegapunk per averlo incolpato. Lui le dà il regalo di zaffiro che Kuma aveva pensato per il suo decimo compleanno, e lei è felicissima. Più tardi, immobilizzato dal potere di [[jaygarcia-saturn|Saturn]], lo sente dire a Bonney che è stato lui a dare a lei e a sua madre, [[ginny|Ginny]], le scaglie di zaffiro, e si infuria con lui per aver distrutto la famiglia di Kuma. Poi un marine annuncia che Kuma è sbarcato su Egghead, e Vegapunk non capisce perché.',
          en: '[[jewelry-bonney|Bonney]] comes out of the room where she has seen all of [[bartholomew-kuma|Kuma]]’s memories and apologises to Vegapunk for blaming him. He gives her the sapphire gift Kuma meant for her tenth birthday, and she is overjoyed. Later, held down by [[jaygarcia-saturn|Saturn]]’s power, he hears Saturn tell Bonney that he gave her and her mother, [[ginny|Ginny]], the Sapphire Scales, and he rages at the Elder for tearing Kuma’s family apart. Then a Marine reports that Kuma has landed on Egghead, and Vegapunk cannot understand why.',
        },
      },
    },
    {
      episode: 1138,
      chapter: 1104,
      value: {
        title: {
          it: 'Un interruttore per spegnerlo',
          en: 'A switch to shut him down',
        },
        body: {
          it: 'Il pugno di [[bartholomew-kuma|Kuma]] scaraventa via [[jaygarcia-saturn|Saturn]], e Vegapunk riflette su quello che ha visto. L’interruttore che Saturn gli ha fatto installare non è mai servito a far esplodere Kuma: Vegapunk lo ha costruito per spegnerlo del tutto. Kuma non dovrebbe potersi muovere, e Vegapunk si chiede se i Bucanieri abbiano qualche potere speciale. Poi, davanti a [[borsalino|Kizaru]], gli dice che è un uomo triste e senza cuore.',
          en: '[[bartholomew-kuma|Kuma]]’s punch sends [[jaygarcia-saturn|Saturn]] flying, and Vegapunk ponders what he has seen. The switch Saturn made him fit was never built to blow Kuma up: Vegapunk made it to shut him down completely. Kuma should not be able to move at all, and Vegapunk wonders whether the Buccaneers have some special power. Then, facing [[borsalino|Kizaru]], he calls him a sad man without a heart.',
        },
      },
    },
    {
      episode: 1139,
      chapter: 1105,
      value: {
        title: { it: 'Ricerche in macerie', en: 'Research in ruins' },
        body: {
          it: 'Su Egghead viene lanciato un Buster Call, e Vegapunk supplica [[jaygarcia-saturn|Saturn]] e [[borsalino|Kizaru]] di annullarlo: distruggere l’isola farebbe arretrare terribilmente la scienza. Saturn risponde con disprezzo, Kizaru con il silenzio. Saturn gli dice di aver fatto distruggere la nave con a bordo i ricercatori di Egghead; Vegapunk protesta che non avevano niente a che fare con le sue ricerche sul Secolo Vuoto, e Saturn risponde che la colpa è soltanto sua. Poi cominciano i bombardamenti, e Vegapunk guarda anni di lavoro ridursi in macerie. Saturn ordina ai Pacifista di abbattere [[bartholomew-kuma|Kuma]] e [[jewelry-bonney|Bonney]].',
          en: 'A Buster Call is launched on Egghead, and Vegapunk begs [[jaygarcia-saturn|Saturn]] and [[borsalino|Kizaru]] to call it off: destroying the island would set science back terribly. Saturn answers with contempt, Kizaru with silence. Saturn tells him he has had the ship carrying Egghead’s researchers destroyed; Vegapunk protests that they had nothing to do with his research on the Void Century, and Saturn says it is all his own fault. Then the bombardment begins, and Vegapunk watches years of work fall to rubble. Saturn orders the Pacifistas to shoot down [[bartholomew-kuma|Kuma]] and [[jewelry-bonney|Bonney]].',
        },
      },
    },
    {
      episode: 1140,
      chapter: 1106,
      value: {
        title: { it: 'L’autorità più alta', en: 'The highest authority' },
        body: {
          it: 'Vegapunk non sopporta l’idea dei cloni di [[bartholomew-kuma|Kuma]] che attaccano [[jewelry-bonney|Bonney]], e fa svelare ad [[atlas|Atlas]] il segreto: è lei ad avere l’autorità più alta sui Pacifista. Bonney ordina loro di aiutare tutti a fuggire, e i Pacifista si rivoltano contro la Marina. Darle quel posto è stata l’unica scelta egoista di Vegapunk in tutti i suoi anni al servizio del Governo Mondiale, e sapeva che l’avrebbe pagata: [[jaygarcia-saturn|Saturn]] lo trafigge alla schiena con una zampa. Mentre Bonney lo supplica di partire con loro, torna [[monkey-d-luffy|Rufy]] nel Gear 5, e Vegapunk le dice che è lui Nika, quello che lei, Kuma e tanti altri aspettavano.',
          en: 'Vegapunk cannot bear the thought of [[bartholomew-kuma|Kuma]]’s clones attacking [[jewelry-bonney|Bonney]], and has [[atlas|Atlas]] tell her the secret: she holds the highest authority over the Pacifistas. Bonney orders them to help everyone escape, and they turn on the Marines. Giving her that place was the one selfish choice Vegapunk made in all his years working for the World Government, and he knew it would cost him: [[jaygarcia-saturn|Saturn]] drives a leg through his back. As Bonney begs him to come with them, [[monkey-d-luffy|Luffy]] returns in Gear 5, and Vegapunk tells her that he is Nika, the one she, Kuma and many others have waited for.',
        },
      },
    },
    {
      episode: 1142,
      chapter: 1108,
      value: {
        title: { it: 'L’ultimo battito', en: 'The last heartbeat' },
        body: {
          it: 'Ferito da [[jaygarcia-saturn|Saturn]], Vegapunk dice a [[jewelry-bonney|Bonney]] che non può essere spostato senza peggiorare, e [[sanji|Sanji]] respinge con un calcio il raggio che [[borsalino|Kizaru]] spara contro di loro. [[monkey-d-luffy|Rufy]] dice a Sanji di portare via Vegapunk mentre Saturn torna nella sua forma completa di bestia. Kizaru allontana Sanji con un calcio e colpisce Vegapunk a morte. Quando il suo cuore si ferma, parte un messaggio registrato, e la voce di Vegapunk annuncia al mondo intero che ha una verità da rivelare.',
          en: 'Wounded by [[jaygarcia-saturn|Saturn]], Vegapunk tells [[jewelry-bonney|Bonney]] that he cannot be moved without making it worse, and [[sanji|Sanji]] kicks away the beam [[borsalino|Kizaru]] fires at them. [[monkey-d-luffy|Luffy]] tells Sanji to carry Vegapunk away as Saturn returns in his full beast form. Kizaru kicks Sanji aside and strikes Vegapunk a fatal blow. As his heart stops, a recorded message begins, and Vegapunk’s voice tells the whole world that he has a truth to share.',
        },
      },
    },
    {
      episode: 1149,
      chapter: 1116,
      value: {
        title: { it: 'Il mare si è alzato', en: 'The sea rose' },
        body: {
          it: 'Nella sua trasmissione, Vegapunk racconta al mondo che il mare non è sempre stato così. Durante il Secolo Vuoto il livello del mare si alzò di duecento metri e inghiottì interi continenti; le isole di oggi sono ciò che ne resta. Secondo lui non fu un disastro naturale, ma l’opera delle armi ancestrali, che esistono ancora, come se quella grande guerra non fosse mai finita. Ha inventato la Fiamma Madre per dare al mondo un’energia infinita, ma una parte è stata rubata e usata per distruggere il Regno di Lulusia.',
          en: 'In his broadcast, Vegapunk tells the world that the sea was not always like this. During the Void Century the sea rose two hundred metres and swallowed whole continents; today’s islands are what is left of them. He believes it was no natural disaster but the work of the ancient weapons, which still exist, as if that great war had never ended. He invented the Mother Flame to give the world endless energy, but part of it was stolen and used to destroy the Kingdom of Lulusia.',
        },
      },
    },
    {
      episode: 1154,
      chapter: 1123,
      value: {
        title: { it: 'Due settimane prima', en: 'Two weeks before' },
        body: {
          it: 'Due settimane prima dell’arrivo della ciurma di Cappello di Paglia, Vegapunk, [[shaka|Shaka]] e [[pythagoras|Pythagoras]] scoprono che una parte della Fiamma Madre è stata rubata e che i dati della centrale sono falsi. Una settimana dopo conoscono il ladro: [[york|York]], che l’ha data al Governo Mondiale per distruggere Lulusia e gli ha rivelato le ricerche di Vegapunk sul Secolo Vuoto. Sapendo di non poter sfuggire, i tre decidono di far valere la loro morte. Vegapunk registra un messaggio per il mondo, nasconde il lumacofono che lo trasmetterà dentro [[emet|Emet]], il Gigante di Ferro, e tutti e tre si cancellano la memoria perché York non lo trovi. Molto dopo, mentre va a salvare [[jewelry-bonney|Bonney]], dice a [[sanji|Sanji]] che spera che la ciurma trovi il One Piece.',
          en: 'Two weeks before the Straw Hats arrive, Vegapunk, [[shaka|Shaka]] and [[pythagoras|Pythagoras]] find that part of the Mother Flame has been stolen and the power plant’s readings faked. A week later they know the thief: [[york|York]], who gave it to the World Government to destroy Lulusia and told them about Vegapunk’s research on the Void Century. Knowing they cannot escape, the three plan to make their deaths count. Vegapunk records a message for the world, hides the Den Den Mushi that will send it inside [[emet|Emet]], the Iron Giant, and all three erase their own memories so York cannot find it. Much later, on the way to save [[jewelry-bonney|Bonney]], he tells [[sanji|Sanji]] he hopes the Straw Hats find the One Piece.',
        },
      },
    },
  ],
  'jaygarcia-saturn': [
    {
      episode: 1105,
      chapter: 1073,
      value: {
        title: { it: 'Un peccato', en: 'A shame' },
        body: {
          it: 'Su una nave della Marina diretta a Egghead, [[borsalino|Kizaru]] serve il tè all’uomo a cui risponde: San Jaygarcia Saturn, uno dei Cinque Astri di Saggezza, venuto di persona con la flotta dell’ammiraglio. Kizaru gli chiede se abbia mai incontrato [[vegapunk|Vegapunk]]. Saturn risponde di averlo visto una volta, tanto tempo fa, e dice che è un peccato.',
          en: 'On a Marine ship bound for Egghead, [[borsalino|Kizaru]] serves tea to the man he answers to: Saint Jaygarcia Saturn, one of the Five Elders, who has come along with the admiral’s fleet himself. Kizaru asks whether he has ever met [[vegapunk|Vegapunk]]. Saturn says he met him once, long ago, and calls it a shame.',
        },
      },
    },
    ...A_TEST_FOR_THE_MOTHER_FLAME,
    {
      episode: 1124,
      chapter: 1090,
      value: {
        title: { it: 'Tre cose da salvare', en: 'Three things to keep' },
        body: {
          it: 'Nascosto nei suoi alloggi, con la flotta intorno a Egghead, Saturn sente da un viceammiraglio che la ciurma di Cappello di Paglia e [[jewelry-bonney|Bonney]] sono lassù nel Labophase, fuori portata, e che i ricercatori di Egghead se ne sono andati il giorno prima. Ordina di dare la caccia alle loro navi e di affondarle. Al viceammiraglio dice di pensare alle vite umane come a insetti: si riproducono sempre, qualunque sia la perdita. Tre cose vanno salvate: [[york|York]] viva, il cervello di [[vegapunk|Vegapunk]] in Punk Records e la centrale. Poi [[rob-lucci|Lucci]] manda informazioni da dentro, e Saturn dice a [[borsalino|Kizaru]] di superare le difese con la sua luce e di cominciare l’attacco.',
          en: 'Hidden in his quarters, with the fleet around Egghead, Saturn hears from a vice admiral that the Straw Hats and [[jewelry-bonney|Bonney]] are up in the Labophase, out of reach, and that Egghead’s researchers left the day before. He orders their ships hunted down and sunk. He tells the vice admiral to think of human lives as insects: they always breed to make up for any loss. Three things must be kept: [[york|York]] alive, [[vegapunk|Vegapunk]]’s brain in Punk Records, and the power plant. Then [[rob-lucci|Lucci]] sends word from inside, and Saturn tells [[borsalino|Kizaru]] to get past the defences with his light and start the attack.',
        },
      },
    },
    ...PINNED_DOWN,
    {
      episode: 1130,
      chapter: 1096,
      value: {
        title: { it: 'Nati schiavi', en: 'Born to be slaves' },
        body: {
          it: 'Tanti anni prima, a God Valley, Saturn viene informato che uno schiavo bucaniere che aveva cercato di fuggire è stato ripreso. Più tardi, nel caos della caccia, affronta lui stesso quel ragazzo, il giovane [[bartholomew-kuma|Kuma]]. Lo attacca e gli dice che i Bucanieri nascono schiavi. Kuma risponde che salverà più persone che può, come Nika. È proprio per questo, dice Saturn con rabbia, che quelli come lui vanno sterminati.',
          en: 'Many years before, on God Valley, Saturn is told that a Buccaneer slave who tried to escape has been caught. Later, in the chaos of the hunt, he confronts that boy himself: the young [[bartholomew-kuma|Kuma]]. He attacks him and tells him that Buccaneers are born to be slaves. Kuma answers that he will save as many people as he can, like Nika. That, says Saturn in anger, is exactly why his kind must be wiped out.',
        },
      },
    },
    ...SATURNS_CONDITIONS,
    ...THE_LAST_OPERATION,
    ...WHERE_HER_POWER_CAME_FROM,
    {
      episode: 1138,
      chapter: 1104,
      value: {
        title: {
          it: 'L’interruttore che non funziona',
          en: 'The switch that failed',
        },
        body: {
          it: 'Il pugno di [[bartholomew-kuma|Kuma]] fa rotolare Saturn attraverso la città, e gli edifici che sfonda gli crollano addosso. Ne esce con la faccia distrutta e un braccio strappato, e ricresce tutto. Chiede a [[vegapunk|Vegapunk]] come possa Kuma muoversi, se il comando di autodistruzione è stato inviato giorni fa. Vegapunk non gli dà una vera risposta. Quando Saturn torna ad attaccare Kuma e [[jewelry-bonney|Bonney]], [[sanji|Sanji]] e [[franky|Franky]] lo colpiscono e lo tengono a bada.',
          en: '[[bartholomew-kuma|Kuma]]’s punch sends Saturn tumbling through the city, and the buildings he crashes through fall on top of him. He comes out with his face smashed and an arm torn off, and both grow back. He demands that [[vegapunk|Vegapunk]] explain how Kuma can move at all, when the self-destruct command was sent days ago. Vegapunk gives him no real answer. When Saturn goes after Kuma and [[jewelry-bonney|Bonney]] again, [[sanji|Sanji]] and [[franky|Franky]] strike and hold him off.',
        },
      },
    },
    {
      episode: 1140,
      chapter: 1106,
      value: {
        title: { it: 'Soltanto loro due', en: 'Only the two of them' },
        body: {
          it: 'Saturn e [[borsalino|Kizaru]] lanciano un Buster Call su Egghead, e Saturn manda via il resto della Marina: sull’isola, mentre piovono i colpi, resteranno soltanto loro due. Quando [[vegapunk|Vegapunk]] lo supplica di risparmiare le ricerche dell’isola, non mostra alcun rimorso. Ordina ai Pacifista di abbattere [[bartholomew-kuma|Kuma]] e [[jewelry-bonney|Bonney]], ma è Bonney ad avere su di loro l’autorità più alta, e i Pacifista si rivoltano contro la Marina. Saturn risponde trafiggendo Vegapunk alla schiena con una zampa. Poi torna [[monkey-d-luffy|Rufy]], di nuovo nel Gear 5.',
          en: 'Saturn and [[borsalino|Kizaru]] launch a Buster Call on Egghead, and Saturn sends the rest of the Marines away: only the two of them will stay on the island while the bombardment falls. When [[vegapunk|Vegapunk]] begs him to spare the island’s research, he shows no remorse. He orders the Pacifistas to shoot down [[bartholomew-kuma|Kuma]] and [[jewelry-bonney|Bonney]], but Bonney holds the highest authority over them, and they turn on the Marines instead. Saturn answers by driving a leg through Vegapunk’s back. Then [[monkey-d-luffy|Luffy]] comes back, in Gear 5 again.',
        },
      },
    },
    A_TOUCH_FROM_DEVON,
    {
      episode: 1142,
      chapter: 1108,
      value: {
        title: { it: 'Comincia la trasmissione', en: 'The broadcast begins' },
        body: {
          it: 'Saturn torna nella sua forma completa di bestia e trova ancora lì [[vegapunk|Vegapunk]], [[monkey-d-luffy|Rufy]] e [[sanji|Sanji]]. Le sue zampe colpiscono tutti e tre insieme, e nella confusione [[borsalino|Kizaru]] finisce Vegapunk. Rufy si fa gigante e trattiene sia Saturn sia Kizaru perché Sanji possa portare via Vegapunk. In quel momento un messaggio registrato di Vegapunk comincia a risuonare in tutto il mondo.',
          en: 'Saturn comes back in his full beast form and finds [[vegapunk|Vegapunk]], [[monkey-d-luffy|Luffy]] and [[sanji|Sanji]] still there. His legs strike at all three at once, and in the chaos [[borsalino|Kizaru]] finishes Vegapunk off. Luffy makes himself giant and holds back both Saturn and Kizaru so that Sanji can carry Vegapunk away. At that moment a recorded message from Vegapunk begins to play across the world.',
        },
      },
    },
    ...FIVE_ON_EGGHEAD,
    {
      episode: 1148,
      chapter: 1114,
      value: {
        title: { it: 'Un volto da Ohara', en: 'A face from Ohara' },
        body: {
          it: 'Saturn sale fino al Labophase, dove [[nami|Nami]], [[usopp|Usop]], [[tony-tony-chopper|Chopper]], [[brook|Brook]] e [[lilith|Lilith]] sono con [[nico-robin|Robin]], e la riconosce: è quella di Ohara. Si scaglia su di lei per ucciderla, e gli altri la proteggono dai suoi artigli. Poi l’attesa finisce e il messaggio di [[vegapunk|Vegapunk]] comincia, da un punto che gli Astri di Saggezza non si aspettavano. Saturn lascia il gruppo e corre alla centrale, dove distrugge un lumacofono; la trasmissione continua.',
          en: 'Saturn climbs up to the Labophase, where [[nami|Nami]], [[usopp|Usopp]], [[tony-tony-chopper|Chopper]], [[brook|Brook]] and [[lilith|Lilith]] are with [[nico-robin|Robin]], and he knows her from Ohara. He lashes out to kill her, and the others shield her from his claws. Then the wait runs out and [[vegapunk|Vegapunk]]’s message begins, from somewhere the Elders did not expect. Saturn leaves the group and heads for the power plant, where he smashes a Den Den Mushi; the broadcast goes on.',
        },
      },
    },
    ...TWO_HUNDRED_YEARS_AGO,
    ...TWO_FISTS_OF_NIKA,
    ...SENT_BACK_TO_MARY_GEOISE,
    {
      episode: 1155,
      chapter: 1125,
      value: {
        title: { it: 'Soltanto ossa', en: 'Only bones' },
        body: {
          it: 'Di nuovo su una nave della Marina, Saturn riceve i viceammiragli, che si scusano per aver lasciato fuggire i pirati e chiedono di inseguirli fino a Erbaf. Lui rifiuta: la minaccia più grande è la trasmissione di [[vegapunk|Vegapunk]]. E il Gigante di Ferro che li ha aiutati a fuggire, [[emet|Emet]], è il robot che duecento anni fa ha salvato proprio lui. Quando un viceammiraglio gli chiede se la trasmissione dicesse il vero, Saturn lo ferisce con uno sguardo. Poi [[figarland-garling|Garling]] prende il suo posto tra gli Astri di Saggezza, e [[im|Im]] toglie a Saturn la sua immortalità. Saturn implora pietà, avvizzisce e muore, e di lui resta solo lo scheletro.',
          en: 'Back on a Marine ship, Saturn faces the vice admirals, who apologise for letting the pirates escape and ask to chase them to Elbaph. He refuses: [[vegapunk|Vegapunk]]’s broadcast is the bigger threat. And the Iron Giant that helped them flee, [[emet|Emet]], is the robot he himself saved two hundred years ago. When a vice admiral asks whether the broadcast was true, Saturn wounds him with a glare. Then [[figarland-garling|Garling]] takes his seat among the Elders, and [[im|Im]] strips Saturn of his immortality. Saturn begs for mercy, withers, and dies, leaving only a skeleton.',
        },
      },
    },
  ],
  'marcus-mars': [
    ...A_TEST_FOR_THE_MOTHER_FLAME,
    ...A_HOSTAGE_ON_THE_LINE,
    ...FIVE_ON_EGGHEAD,
    {
      episode: 1145,
      chapter: 1111,
      value: {
        title: { it: 'Insetti schiacciati', en: 'Insects get squashed' },
        body: {
          it: 'Mars sfonda la cupola ed entra nel Labophase, e si ferma davanti a [[rob-lucci|Lucci]], battuto da [[roronoa-zoro|Zoro]], per chiedergli dove sia [[york|York]]. Lucci glielo dice, e aggiunge che cinque membri della ciurma di Cappello di Paglia e due Vegapunk stanno cercando di fuggire dal retro. Mars lo loda e fa per andarsene. Lucci lo supplica di risparmiare [[kaku|Kaku]]; Mars risponde che, per quanta attenzione si faccia, a volte gli insetti finiscono schiacciati lo stesso. Poi vola via a cercare York.',
          en: 'Mars breaks through the dome into the Labophase and stops before [[rob-lucci|Lucci]], beaten by [[roronoa-zoro|Zoro]], to ask where [[york|York]] is. Lucci tells him, and adds that five Straw Hats and two Vegapunks are trying to escape through the rear. Mars praises him and turns to go. Lucci begs him to spare [[kaku|Kaku]]; Mars answers that however careful one is, insects sometimes get squashed anyway. Then he flies off to find York.',
        },
      },
    },
    {
      episode: 1147,
      chapter: 1113,
      value: {
        title: { it: 'Un’esca', en: 'A decoy' },
        body: {
          it: 'Mars libera [[york|York]] e si fa aiutare da lei a cercare il lumacofono che trasmette il messaggio di [[vegapunk|Vegapunk]]. Lo trova dentro Punk Records e lo schiaccia, ma è un’esca, un lumacofono qualunque travestito da quello vero, e la trasmissione continua. Mars vuole radere al suolo l’intero laboratorio e la centrale con esso. Gli altri Astri di Saggezza lo fermano: perderebbero il modo di ricreare la Fiamma Madre. Così devono ascoltare Vegapunk che rivela che le terre del mondo stanno per sprofondare nel mare.',
          en: 'Mars frees [[york|York]] and has her help him find the Den Den Mushi sending [[vegapunk|Vegapunk]]’s message. He tracks it into Punk Records and crushes it, but it is a decoy, an ordinary snail dressed up as the real one, and the broadcast goes on. Mars wants to destroy the whole laboratory and the power plant with it. The other Elders stop him: they would lose the means to make the Mother Flame again. So they have to listen as Vegapunk reveals that the world’s land is about to sink into the sea.',
        },
      },
    },
    ...TWO_HUNDRED_YEARS_AGO,
    {
      episode: 1151,
      chapter: 1119,
      value: {
        title: { it: 'Lanciato in cielo', en: 'Launched into the sky' },
        body: {
          it: 'Mars, l’unico degli Astri di Saggezza capace di volare, raggiunge la nave dei giganti e le dà fuoco. [[monkey-d-luffy|Rufy]] mangia a sazietà e torna nel Gear 5, i giganti ballano al ritmo dei suoi tamburi per combattere le fiamme, e [[jewelry-bonney|Bonney]] trova una sua forma di Nika. Mars la chiama un’imitazione e spara, ma il suo raggio viene bloccato. Visto che colpire Mars non serve a niente, Rufy lo afferra per le ali e dice alla ciurma di colpire lui, Rufy, e la forza dei colpi scaglia Mars lontano nel cielo.',
          en: 'Mars, the only Elder who can fly, reaches the giants’ ship and sets it on fire. [[monkey-d-luffy|Luffy]] eats his fill and is back in Gear 5, the giants dance to his drums to fight the flames, and [[jewelry-bonney|Bonney]] finds a Nika form of her own. Mars calls her an imitation and fires; his beam is blocked. Since hitting Mars does no lasting harm, Luffy grabs him by the wings and tells his crew to hit Luffy instead, and the force of their blows hurls Mars far into the sky.',
        },
      },
    },
    ...SCIENCE_AND_DEFENCE,
  ],
  'topman-warcury': [
    ...A_TEST_FOR_THE_MOTHER_FLAME,
    ...A_HOSTAGE_ON_THE_LINE,
    ...FIVE_ON_EGGHEAD,
    {
      episode: 1145,
      chapter: 1111,
      value: {
        title: { it: 'Zanne come lame', en: 'Blades for tusks' },
        body: {
          it: 'Mentre [[dorry|Dori]] suona il corno per richiamare i giganti alla ritirata, Warcury lancia un ruggito carico di Haki che scuote tutta l’isola. Poi attacca [[monkey-d-luffy|Rufy]] con le zanne trasformate in lame. Dori e [[brogy|Brogi]] lo bloccano con gli scudi e contrattaccano: Rufy è loro amico. Poi [[jaygarcia-saturn|Saturn]] sputa una raffica di veleno esplosivo, Rufy si fa una mazza con un albero e glielo rispedisce indietro, e le esplosioni investono entrambi gli Astri. Tanto guariranno, dice Rufy ai giganti, qualunque cosa succeda.',
          en: 'As [[dorry|Dorry]] sounds his horn to call the giants to retreat, Warcury lets out a roar charged with Haki that shakes the whole island. Then he attacks [[monkey-d-luffy|Luffy]], slashing with his tusks turned into blades. Dorry and [[brogy|Brogy]] block him with their shields and strike back: Luffy is their friend. Then [[jaygarcia-saturn|Saturn]] spits a volley of explosive venom, Luffy makes a bat out of a tree and hits it all back, and the blasts engulf both Elders. They will just heal, Luffy tells the giants, whatever happens.',
        },
      },
    },
    {
      episode: 1147,
      chapter: 1113,
      value: {
        title: { it: 'Non la centrale', en: 'Not the power plant' },
        body: {
          it: 'Warcury insegue [[monkey-d-luffy|Rufy]] per l’isola, e nemmeno un colpo di Rufy alla testa lo ferma. Quando [[marcus-mars|Mars]], che non trova il vero lumacofono, vuole distruggere il laboratorio e la centrale, Warcury è tra quelli che lo fermano: non possono perdere la Fiamma Madre.',
          en: 'Warcury chases [[monkey-d-luffy|Luffy]] across the island, and even a blow from Luffy to the head does not stop him. When [[marcus-mars|Mars]], unable to find the real Den Den Mushi, wants to destroy the laboratory and the power plant, Warcury is one of those who stop him: they cannot afford to lose the Mother Flame.',
        },
      },
    },
    ...TWO_HUNDRED_YEARS_AGO,
    {
      episode: 1151,
      chapter: 1119,
      value: {
        title: { it: 'Una zanna spezzata', en: 'A broken tusk' },
        body: {
          it: '[[shepherd-ju-peter|Ju Peter]] cerca di risucchiare la nave dei giganti, e [[monkey-d-luffy|Rufy]] scende ad abbatterlo. Allora Warcury carica la nave e le salta addosso per travolgerla. Dal mare emerge il Gigante di Ferro, [[emet|Emet]], che lo allontana con un pugno e gli spezza una zanna, e con lui riprende anche la trasmissione di [[vegapunk|Vegapunk]].',
          en: '[[shepherd-ju-peter|Ju Peter]] tries to suck in the giants’ ship, and [[monkey-d-luffy|Luffy]] leaves it to knock him down. So Warcury charges the ship and leaps at it to ram it. Out of the sea rises the Iron Giant, [[emet|Emet]], and punches him away, breaking one of his tusks, and with the robot back, [[vegapunk|Vegapunk]]’s broadcast starts again.',
        },
      },
    },
    ...SENT_BACK_TO_MARY_GEOISE,
    ...SCIENCE_AND_DEFENCE,
  ],
  'ethanbaron-v-nusjuro': [
    ...A_TEST_FOR_THE_MOTHER_FLAME,
    ...A_HOSTAGE_ON_THE_LINE,
    ...FIVE_ON_EGGHEAD,
    {
      episode: 1147,
      chapter: 1113,
      value: {
        title: { it: 'Un morso per Sanji', en: 'A bite for Sanji' },
        body: {
          it: 'Nusjuro non gradisce che sia [[jewelry-bonney|Bonney]] a dare ordini ai Pacifista. Abbatte un gigante, e [[sanji|Sanji]] corre in aiuto di Bonney con un calcio al mento. Nusjuro assume la sua forma completa di cavallo scheletrico e morde Sanji. [[oimo-and-kashi|Oimo e Karsee]] lo bloccano, mentre Bonney si fa gigante per colpirlo.',
          en: 'Nusjuro is displeased to find [[jewelry-bonney|Bonney]] giving orders to the Pacifistas. He cuts down a giant, and [[sanji|Sanji]] comes to Bonney’s aid with a kick to his chin. Nusjuro takes his full skeletal horse form and bites Sanji. [[oimo-and-kashi|Oimo and Kashi]] pin him down, while Bonney makes herself giant to strike.',
        },
      },
    },
    {
      episode: 1149,
      chapter: 1115,
      value: {
        title: { it: 'La nuvola tagliata', en: 'The cloud cut through' },
        body: {
          it: 'Di nuovo libero, Nusjuro tira un fendente a [[jewelry-bonney|Bonney]], e [[franky|Franky]] la spinge via. Poi abbandona lo scontro e rivolge la spada contro il Labophase: con un solo colpo taglia la nuvola che regge l’isola, e gli agenti del CP0 e i serafini che si trovavano lassù precipitano nella parte bassa dell’isola.',
          en: 'Free again, Nusjuro slashes at [[jewelry-bonney|Bonney]], and [[franky|Franky]] tackles her out of the way. Then he leaves the fight and turns his sword on the Labophase itself: one stroke cuts through the cloud that holds it up, and the CP0 agents and the Seraphim up there fall to the lower part of the island.',
        },
      },
    },
    {
      episode: 1150,
      chapter: 1117,
      value: {
        title: { it: 'Due Kitetsu', en: 'Two Kitetsu' },
        body: {
          it: 'Nusjuro punta dritto verso la Thousand Sunny, dove stanno correndo anche [[roronoa-zoro|Zoro]] e [[jinbe|Jinbe]]. Prima che possa colpire, Jinbe gli lancia contro Zoro in un attacco combinato, e le lame si scontrano. In quell’istante ciascuno riconosce la spada dell’altro: portano entrambi una Kitetsu, una lama della stessa stirpe maledetta.',
          en: 'Nusjuro heads straight for the Thousand Sunny, where [[roronoa-zoro|Zoro]] and [[jinbe|Jinbe]] are running too. Before he can strike, Jinbe hurls Zoro at him in a joint attack, and their blades meet. In that clash each of them recognises the other’s sword: both of them carry a Kitetsu, a blade of the same cursed line.',
        },
      },
    },
    {
      episode: 1152,
      chapter: 1120,
      value: {
        title: { it: 'Davanti alla Sunny', en: 'In the way of the Sunny' },
        body: {
          it: 'Mentre la Thousand Sunny si prepara a partire, Nusjuro si avvicina per impedirle la fuga. [[lilith|Lilith]] avverte che la nave non può decollare con lui alle calcagna, e [[atlas|Atlas]] la atterra e lo affronta lei. Lo afferra, perde un braccio ed esplode. Il suo sacrificio fa guadagnare alla nave il tempo che basta, e la Sunny decolla con un Coup de Burst.',
          en: 'As the Thousand Sunny gets ready to leave, Nusjuro closes in to stop it from escaping. [[lilith|Lilith]] warns that the ship cannot take off with him on its tail, and [[atlas|Atlas]] knocks her down and takes him on herself. She grabs hold of him, loses an arm, and explodes. Her sacrifice buys the ship just enough time, and the Sunny takes off with a Coup de Burst.',
        },
      },
    },
    ...SENT_BACK_TO_MARY_GEOISE,
    ...SCIENCE_AND_DEFENCE,
  ],
  'shepherd-ju-peter': [
    ...A_TEST_FOR_THE_MOTHER_FLAME,
    ...A_HOSTAGE_ON_THE_LINE,
    ...FIVE_ON_EGGHEAD,
    {
      episode: 1146,
      chapter: 1112,
      value: {
        title: { it: 'Un palazzo in bocca', en: 'A building in his mouth' },
        body: {
          it: 'Guarito dal colpo dei giganti, Ju Peter torna all’attacco mentre [[dorry|Dori]] e [[brogy|Brogi]] portano [[monkey-d-luffy|Rufy]] verso il mare. Apre la bocca in un vortice che risucchia tutto ciò che ha intorno, e Rufy e i giganti non riescono più ad avanzare. Rufy solleva un intero palazzo e glielo ficca in bocca, e il risucchio si ferma.',
          en: 'Healed from the giants’ blow, Ju Peter attacks again as [[dorry|Dorry]] and [[brogy|Brogy]] carry [[monkey-d-luffy|Luffy]] towards the sea. He opens his mouth into a vortex that sucks in everything around him, and Luffy and the giants cannot move forward. Luffy picks up a whole building and shoves it into his mouth, and the suction stops.',
        },
      },
    },
    ...TWO_HUNDRED_YEARS_AGO,
    {
      episode: 1151,
      chapter: 1119,
      value: {
        title: { it: 'Sputati fuori', en: 'Spat out' },
        body: {
          it: 'Ju Peter sputa le macerie che ha inghiottito, e con loro gli agenti del CP0. Poi ricomincia a risucchiare, questa volta la nave dei giganti, per ingoiarla intera. [[monkey-d-luffy|Rufy]] lascia la nave e lo abbatte con un pugno, come ha già fatto prima.',
          en: 'Ju Peter spits out the rubble he has swallowed, and the CP0 agents with it. Then he starts sucking in again, this time at the giants’ ship, to swallow it whole. [[monkey-d-luffy|Luffy]] leaves the ship and knocks him down with a punch, as he did before.',
        },
      },
    },
    {
      episode: 1152,
      chapter: 1120,
      value: {
        title: { it: 'Un braccio staccato a morsi', en: 'An arm bitten off' },
        body: {
          it: 'Gli Astri di Saggezza continuano ad attaccare [[emet|Emet]], il Gigante di Ferro, e i satelliti rimasti di [[vegapunk|Vegapunk]]. Emet si schiera con [[monkey-d-luffy|Rufy]] e prende la mira, ma la sua arma, vecchia di novecento anni, non spara. Ju Peter ne approfitta e gli stacca un braccio a morsi.',
          en: 'The Elders keep up their attack on [[emet|Emet]], the Iron Giant, and on [[vegapunk|Vegapunk]]’s remaining satellites. Emet sides with [[monkey-d-luffy|Luffy]] and takes aim, but its weapon, nine hundred years old, fails to fire. Ju Peter seizes the moment and bites off one of the robot’s arms.',
        },
      },
    },
    ...SENT_BACK_TO_MARY_GEOISE,
    ...SCIENCE_AND_DEFENCE,
  ],
  'eustass-kid': [...THE_KID_PIRATES_SINK],
  'killer': [...THE_KID_PIRATES_SINK],
  'x-drake': [
    ...THE_PRINCE_SAYS_NO,
    {
      episode: 1150,
      chapter: 1117,
      value: {
        title: { it: 'Lasciatemi solo', en: 'Leave me alone' },
        body: {
          it: 'All’ospedale generale della Marina, a GS, i membri dello SWORD si stanno riprendendo, e fra loro c’è di nuovo Drake, che si sta rimettendo anche lui dopo Wano. Quando [[kujaku|Kujaku]] passa a trovarlo, Drake chiede di essere lasciato solo. Poi, come tanta gente in tutto il mondo, ascolta il messaggio che [[vegapunk|Vegapunk]] sta trasmettendo da Egghead.',
          en: 'At the Marines’ GS General Hospital the members of SWORD are recovering, and Drake is back among them, recovering too after Wano. When [[kujaku|Kujaku]] comes to see him, Drake asks to be left alone. Then, like people all over the world, he listens to the message [[vegapunk|Vegapunk]] is broadcasting from Egghead.',
        },
      },
    },
  ],
  'jewelry-bonney': [
    {
      episode: 1090,
      chapter: 1061,
      value: {
        title: { it: 'Un’isola del Governo', en: 'A Government island' },
        body: {
          it: 'Uno squalo di metallo attacca la Thousand Sunny, e Bonney finisce in mare insieme a [[monkey-d-luffy|Rufy]] e [[tony-tony-chopper|TonyTony Chopper]]. [[jinbe|Jinbe]] si tuffa, li tira fuori tutti e tre e li porta a riva. Mentre si asciugano, Bonney li ringrazia di averle salvato la vita: è venuta da sola, e la sua nave l’ha mangiata lo squalo. Quando Rufy propone di cercare un ristorante, lei gli dice che non ce ne sono: quella è Egghead, un’isola del Governo Mondiale, e lei ha un conto da regolare con lo scienziato che ci vive.',
          en: 'A metal shark attacks the Thousand Sunny, and Bonney ends up in the sea with [[monkey-d-luffy|Luffy]] and [[tony-tony-chopper|Chopper]]. [[jinbe|Jinbe]] dives in, pulls all three of them out and carries them to shore. While they dry off, Bonney thanks them for saving her life: she came alone, and the shark ate her ship. When Luffy suggests looking for a restaurant, she tells him there are none: this is Egghead, a World Government island, and she has business with the scientist who lives there.',
        },
      },
    },
    {
      episode: 1092,
      chapter: 1063,
      value: {
        title: { it: 'Suo padre', en: 'Her father' },
        body: {
          it: 'Su Egghead, un Pacifista identico a [[bartholomew-kuma|Orso]] apre il fuoco su Bonney, [[monkey-d-luffy|Rufy]], [[tony-tony-chopper|TonyTony Chopper]] e [[jinbe|Jinbe]]. Quando Rufy gli si lancia contro, Bonney lo ferma e, in lacrime, dice a tutti che Orso è suo padre: non devono fargli del male. Poi il Pacifista prende la mira su di lei, e lei non si muove. Rufy corre da lei, gridandole che quello non è il vero Orso, mentre il colpo esplode.',
          en: 'On Egghead, a Pacifista that looks just like [[bartholomew-kuma|Kuma]] opens fire on Bonney, [[monkey-d-luffy|Luffy]], [[tony-tony-chopper|Chopper]] and [[jinbe|Jinbe]]. When Luffy charges at it, Bonney stops him and, in tears, tells them that Kuma is her father: they must not hurt him. Then the Pacifista takes aim at her, and she does not move. Luffy runs to her, telling her that this is not the real Kuma, as the blast goes off.',
        },
      },
    },
    ...PUNK_RECORDS,
    ...A_PROMISE_TO_KUMA,
    ...PINNED_DOWN,
    ...SATURNS_CONDITIONS,
    ...WHERE_HER_POWER_CAME_FROM,
    ...TWO_FISTS_OF_NIKA,
  ],
  'saint-charloss': [
    {
      episode: 1118,
      chapter: 1084,
      value: {
        title: { it: 'Schiacciato', en: 'Flattened' },
        body: {
          it: 'Alla Reverie, Charloss fa avvolgere [[shirahoshi|Shirahoshi]] in catene da [[bartholomew-kuma|Orso]]: vuole tenerla come schiava. I suoi fratelli corrono ad aiutarla e Orso li colpisce, mentre gli altri reali scappano pur di non mettersi contro un Nobile Mondiale. Allora Sant [[donquixote-mjosgard|Myosgard]] dà a [[sai|Sai]] e [[leo|Leo]] il permesso di colpirlo. Il loro attacco congiunto schiaccia Charloss, e la gente intorno teme che sia morto. Mentre Orso si volta contro di loro, [[morley|Morley]] spunta dal terreno, lo afferra e lo porta via.',
          en: 'At the Reverie, Charloss has [[bartholomew-kuma|Kuma]] wrap [[shirahoshi|Shirahoshi]] in chains: he means to keep her as his slave. Her brothers rush to help her and Kuma blasts them, while the other royals run rather than cross a World Noble. Then Saint [[donquixote-mjosgard|Mjosgard]] gives [[sai|Sai]] and [[leo|Leo]] leave to hit him. Their joint attack flattens Charloss, and the people around fear he is dead. As Kuma turns on them, [[morley|Morley]] rises out of the ground, grabs him and takes him away.',
        },
      },
    },
  ],
  'sentomaru': [
    {
      episode: 1100,
      chapter: 1069,
      value: {
        title: { it: 'Da che parte stare', en: 'Which side to take' },
        body: {
          it: 'Con il CP0 all’attacco di Egghead, Sentomaru non sa da che parte stare: gli agenti dovrebbero essere loro alleati, e i pirati i nemici. [[vegapunk|Vegapunk]] gli ricorda di averlo salvato quando era un bambino povero, e gli dice di decidere da solo. Sentomaru prende il comando dei serafini e li scaglia contro gli agenti, mentre uno di loro accompagna i pirati di Cappello di Paglia verso la Frontier Dome. Ha appena ritrovato [[monkey-d-luffy|Rufy]] quando [[rob-lucci|Lucci]] lo trafigge al petto, perché il CP0 si riprenda i serafini.',
          en: 'With CP0 attacking Egghead, Sentomaru does not know which side to take: the agents are supposed to be their allies, and pirates their enemies. [[vegapunk|Vegapunk]] reminds him that he saved him when he was a poor child, and tells him to decide for himself. Sentomaru takes command of the Seraphim and turns them on the agents, while one of them carries the Straw Hats on to the Frontier Dome. He has just met [[monkey-d-luffy|Luffy]] again when [[rob-lucci|Lucci]] stabs him through the chest, so that CP0 can take the Seraphim back.',
        },
      },
    },
    {
      episode: 1106,
      chapter: 1074,
      value: {
        title: { it: 'Cinquanta Pacifista', en: 'Fifty Pacifistas' },
        body: {
          it: 'Gli agenti del Governo Mondiale hanno preso il controllo della parte di Egghead dove ci sono le fabbriche e vogliono impedire la fuga di [[vegapunk|Vegapunk]], ma vengono attaccati da un nuovo modello di Pacifista, il Mark III, molto più avanzato di quelli usati nella guerra di Marineford. A mandarli è Sentomaru: si è risvegliato, gli stanno curando le ferite, e ha messo in campo tutti e cinquanta i Mark III perché Vegapunk e i pirati di Cappello di Paglia possano lasciare l’isola.',
          en: 'Government agents have taken over the factory side of Egghead and mean to stop [[vegapunk|Vegapunk]] from escaping, but a new model of Pacifista turns on them: the Mark III, far beyond the ones used in the Summit War. Sentomaru is the one who sent it. He has woken up, his wounds are being treated, and he has put all fifty Mark IIIs into the field so that Vegapunk and the Straw Hats can get off the island.',
        },
      },
    },
    {
      episode: 1125,
      chapter: 1091,
      value: {
        title: { it: 'Contro un ammiraglio', en: 'Against an admiral' },
        body: {
          it: 'Quando [[borsalino|Kizaru]] arriva di persona a Egghead, Sentomaru lo aspetta: scaglia i Pacifista contro la flotta della Marina e para il primo colpo dell’ammiraglio. Kizaru gli dice di arrendersi; Sentomaru risponde che sta con i pirati di Cappello di Paglia per aiutare [[vegapunk|Vegapunk]], che un tempo gli ha salvato la vita. Non riesce a colpirlo finché l’ammiraglio non abbassa la guardia, e anche allora Kizaru non sente niente e lo schianta a terra con un raggio di luce. Sentomaru resta privo di sensi, e i Pacifista passano al comando di Kizaru.',
          en: 'When [[borsalino|Kizaru]] comes to Egghead himself, Sentomaru is waiting for him: he sets the Pacifista on the Marine fleet and blocks the admiral’s first strike. Kizaru tells him to surrender; Sentomaru answers that he has sided with the Straw Hats to help [[vegapunk|Vegapunk]], who once saved his life. He cannot land a blow until the admiral lowers his guard, and even then Kizaru shrugs it off and blasts him into the ground with a beam of light. Sentomaru is left unconscious, and Kizaru takes command of the Pacifista.',
        },
      },
    },
    {
      episode: 1137,
      chapter: 1103,
      value: {
        title: { it: 'Legato', en: 'Tied up' },
        body: {
          it: 'Scaraventata giù dal Labophase da [[borsalino|Kizaru]], [[jewelry-bonney|Bonney]] precipita fino al livello di sotto, e Sentomaru, gravemente ferito e a malapena cosciente, la prende al volo un attimo prima che tocchi terra. Le dice di andarsene finché può, perché la Marina ha cominciato a sbarcare sull’isola. Bonney scappa. Più tardi i marine trovano Sentomaru svenuto e coperto di ustioni, lo legano e lo tengono sotto tiro.',
          en: 'Kicked off the Labophase by [[borsalino|Kizaru]], [[jewelry-bonney|Bonney]] falls all the way to the level below, and Sentomaru, badly wounded and barely conscious, catches her just before she hits the ground. He tells her to get away while she can, because the Marines have begun landing on the island. Bonney runs. Later the Marines find Sentomaru unconscious and covered in burns, tie him up and hold him at gunpoint.',
        },
      },
    },
    {
      episode: 1154,
      chapter: 1124,
      value: {
        title: { it: 'Una barca a remi', en: 'A rowing boat' },
        body: {
          it: 'I pirati di Cappello di Paglia e i giganti sono fuggiti da Egghead, e quasi tutti i marine intorno all’isola giacciono privi di sensi. Sentomaru, che era prigioniero, è riuscito ad andarsene: su una piccola barca a remi passa da solo accanto alla lunga fila delle navi da guerra, con qualche provvista e la sua ascia accanto. Sul viso gli scorrono le lacrime.',
          en: 'The Straw Hats and the giants have escaped from Egghead, and almost all the Marines around the island lie unconscious. Sentomaru, who was a prisoner, has got away: in a small rowing boat he passes alone along the long line of warships, with some supplies and his axe beside him. Tears are running down his face.',
        },
      },
    },
  ],
  'emporio-ivankov': [
    {
      episode: 1098,
      chapter: 1068,
      value: {
        title: { it: 'Kuma se ne va', en: 'Kuma leaves' },
        body: {
          it: 'Sull’isola Momoiro l’Armata Rivoluzionaria sta riparando [[bartholomew-kuma|Orso]], quando lui si alza da solo. Riesce a malapena a muoversi, cade e si rialza, e continua a cercare di scappare. Ivankov lo supplica di fermarsi, ma Orso corre fino alla riva. Mentre i rivoluzionari lo inseguono, con il potere del suo frutto sparisce dall’isola, sotto gli occhi di Ivankov e di [[monkey-d-dragon|Dragon]].',
          en: 'On Momoiro Island the Revolutionary Army is repairing [[bartholomew-kuma|Kuma]] when he gets up on his own. He can barely move, falls and gets back up, and keeps trying to run. Ivankov begs him to stop, but Kuma runs to the shore. As the revolutionaries chase him, he uses his fruit’s power to vanish from the island, before the eyes of Ivankov and [[monkey-d-dragon|Dragon]].',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
