import type { Dated, Story, Timeline } from '~/data/types'

// Scenes two or three of the cast share, filed under each owner with the same
// title and body; a chronicle may not link its own owner, so the owners go
// unlinked here.

/** The six Tobiroppo reach the Fire Festival banquet: Ulti, Black Maria, Sasaki, Page One. */
const TOBIROPPO_ARRIVE = {
  episode: 982,
  chapter: 980,
  value: {
    title: { it: 'Arrivano i sei', en: 'The six arrive' },
    body: {
      it: 'A Onigashima il banchetto della Festa del Fuoco è in pieno svolgimento, e [[kaido|Kaido]] vuole sapere dove sia finito suo figlio. Al suo posto sono arrivati i Tobiroppo. [[queen|Queen]] chiama a gran voce uno dopo l’altro tutti i gradi della ciurma, ma quando tocca ai Tobiroppo nessuno risponde, e lui passa oltre. I sei guardano da un posto tutto loro: X Drake, Sasaki, Page One, Ulti, [[whos-who|Who’s Who]] e Black Maria. Parlano del caratteraccio di Ulti, e si chiedono perché siano stati convocati tutti e sei.',
      en: 'On Onigashima the Fire Festival banquet is in full swing, and [[kaido|Kaido]] wants to know where his son has got to. The Tobiroppo have arrived instead. [[queen|Queen]] gives a shout to every rank of the crew in turn, but when he calls on the Tobiroppo, none of them answers, and he moves on. The six watch from a place of their own: X Drake, Sasaki, Page One, Ulti, [[whos-who|Who’s-Who]] and Black Maria. They talk about Ulti’s short temper, and wonder why all six of them have been summoned.',
    },
  },
} satisfies Dated<Story>

/** Ulti and Page One take on Luffy in Kaido’s keep. */
const SIBLINGS_AND_LUFFY = {
  episode: 990,
  chapter: 983,
  value: {
    title: { it: 'Fratello e sorella', en: 'Brother and sister' },
    body: {
      it: 'Nella fortezza di [[kaido|Kaido]] Ulti usa il fratello Page One come slitta giù per le scale, e i due ruzzolano fino in fondo davanti a [[monkey-d-luffy|Rufy]]. Lei se la prende con Rufy per aver ferito suo fratello, e quando lui dice che diventerà il Re dei Pirati gli tira una testata: l’unico Re dei Pirati sarà Kaido. Lo scontro delle loro teste scuote la sala, e i due fratelli si trasformano in dinosauri. Rufy afferra Ulti per le corna e la sbatte sul pavimento, poi mette fuori combattimento Page One con un pugno gigante. Ulti assume la sua piena forma di bestia e prepara un’altra testata, ma [[yamato|Yamato]] la mette fuori combattimento con un colpo solo.',
      en: 'In [[kaido|Kaido]]’s keep Ulti rides her brother Page One down the stairs like a sled, and the two tumble to the bottom in front of [[monkey-d-luffy|Luffy]]. She yells at Luffy for hurting her brother, and when he says he will be Pirate King, she headbutts him: the only Pirate King will be Kaido. Their clash of heads shakes the hall, and both siblings turn into dinosaurs. Luffy grabs Ulti by the horns and slams her into the floor, then takes Page One out with a giant punch. Ulti takes her full beast form and gets ready for another headbutt, but [[yamato|Yamato]] knocks her out with a single blow.',
    },
  },
} satisfies Dated<Story>

/** Ryokugyu finds King and Queen in the old Udon prison mine. */
const UDON_VISIT = {
  episode: 1080,
  chapter: 1053,
  value: {
    title: { it: 'Una visita a Udon', en: 'A visitor in Udon' },
    body: {
      it: 'Sconfitti nell’assalto, i Pirati delle Cento Bestie sono rinchiusi nella vecchia miniera-prigione di Udon, e tra loro ci sono King e Queen, intenti a fasciarsi le ferite. Va a trovarli l’ammiraglio [[ryokugyu|Ryokugyu]], che li sopraffà entrambi, insieme a tutti i prigionieri che hanno intorno. Ora vuole la testa di [[monkey-d-luffy|Rufy]].',
      en: 'Beaten in the raid, the Beasts Pirates are held in the old prison mine of Udon, King and Queen among them, binding up their wounds. Admiral [[ryokugyu|Ryokugyu]] pays them a visit and overpowers them both, along with every prisoner around them. Next he wants [[monkey-d-luffy|Luffy]]’s head.',
    },
  },
} satisfies Dated<Story>

/** Nami says it to Ulti’s face: Ulti, Tama. */
const SAY_IT = {
  episode: 1008,
  chapter: 995,
  value: {
    title: { it: 'Dillo', en: 'Say it' },
    body: {
      it: 'Ulti e [[page-one|Page One]] inseguono [[nami|Nami]] e [[usopp|Usop]] per il castello. Le piante di Usop trattengono Ulti per un attimo, ma con l’aiuto del fratello lei mette Usop fuori combattimento. Poi solleva Nami: è ancora arrabbiata perché [[monkey-d-luffy|Rufy]] le ha detto che diventerà il Re dei Pirati, e vuole che Nami dica che non ci riuscirà mai. Nami la guarda e lo dice: Rufy diventerà il Re dei Pirati. Ulti sta per spaccarle la testa quando il grande cane Komachiyo le azzanna il capo, con O-Tama in groppa.',
      en: 'Ulti and [[page-one|Page One]] chase [[nami|Nami]] and [[usopp|Usopp]] through the castle. Usopp’s plants hold Ulti for a moment, but with her brother’s help she takes Usopp out. Then she picks Nami up: she is still angry that [[monkey-d-luffy|Luffy]] told her he would be Pirate King, and she wants Nami to say he never will. Nami looks at her and says it: Luffy will be the Pirate King. Ulti is about to crack her skull when the great dog Komachiyo bites down on her head, with Tama riding on his back.',
    },
  },
} satisfies Dated<Story>

/** Ulti avenges Page One and Big Mom stops her: Ulti, Tama. */
const FOR_HER_BROTHER = {
  episode: 1033,
  chapter: 1013,
  value: {
    title: { it: 'Per il fratello', en: 'For her brother' },
    body: {
      it: 'Quando [[charlotte-linlin|Big Mom]] mette al tappeto [[page-one|Page One]], Ulti giura di vendicarlo. Abbatte il grande cane che porta O-Tama, [[nami|Nami]] e [[usopp|Usop]], lo prende a calci, e quando la bambina la supplica di smettere la colpisce. Aver colpito una bambina mette contro di lei sia Nami sia Big Mom. Il fulmine di Nami la manda a terra; Ulti si rialza e afferra Nami, pronta a spaccarle il cranio. Allora Big Mom unisce [[prometheus|Prometheus]], [[napoleon|Napoleon]] ed Hera in un’unica arma e la trapassa con un raggio che la mette fuori combattimento.',
      en: 'When [[charlotte-linlin|Big Mom]] knocks out [[page-one|Page One]], Ulti swears to avenge her brother. She brings down the great dog carrying Tama, [[nami|Nami]] and [[usopp|Usopp]], kicks it, and hits the girl when she begs her to stop. Hitting a child turns both Nami and Big Mom against her. Nami’s lightning knocks her down; Ulti gets up and seizes Nami, ready to crush her skull. Then Big Mom joins [[prometheus|Prometheus]], [[napoleon|Napoleon]] and Hera into a single weapon and fires a beam through Ulti that knocks her out.',
    },
  },
} satisfies Dated<Story>

/** Oden marches on Kaido after Hyogoro’s capture: Oden, Hyogoro. */
const BATTLE_OF_UDON = {
  episode: 972,
  chapter: 970,
  value: {
    title: { it: 'La battaglia di Udon', en: 'The battle of Udon' },
    body: {
      it: 'Vent’anni fa, quando Hyogoro viene catturato e sua moglie uccisa, Oden decide che è ora di combattere. Marcia contro [[kaido|Kaido]] con i suoi nove vassalli. Kaido li aspetta, pronto: qualcuno li ha traditi, e lui ride del fatto che le promesse di [[kurozumi-orochi|Orochi]] erano tutte bugie. [[shinobu|Shinobu]] si unisce alla battaglia. Oden ferisce Kaido come nessuno ha mai fatto. Poi sente la voce di suo figlio e si volta: un pirata tiene un coltello puntato su [[momonosuke|Momonosuke]]. È un inganno, e Kaido lo abbatte. Oden e i suoi vassalli finiscono in prigione nella capitale, condannati a essere bolliti vivi.',
      en: 'Twenty years ago, when Hyogoro is taken prisoner and his wife killed, Oden decides it is time to fight. He marches on [[kaido|Kaido]] with his nine retainers. Kaido is waiting for them, ready: someone has betrayed them, and he laughs that everything [[kurozumi-orochi|Orochi]] promised was a lie. [[shinobu|Shinobu]] joins the battle. Oden wounds Kaido as no one ever has. Then he hears his son’s voice and turns: a pirate is holding a knife to [[momonosuke|Momonosuke]]. It is a trick, and Kaido strikes him down. Oden and his retainers are thrown in prison in the capital, sentenced to be boiled alive.',
    },
  },
} satisfies Dated<Story>

/** Ulti falls and Tama turns the Gifters: Ulti, Tama. */
const LIVE_FLOOR = {
  episode: 1039,
  chapter: 1017,
  value: {
    title: { it: 'Il Live Floor', en: 'The Live Floor' },
    body: {
      it: 'Ulti trova [[nami|Nami]], [[usopp|Usop]] e O-Tama al Live Floor. Butta a terra Usop e afferra O-Tama, accusandola dei Gifter passati dall’altra parte. Nami non vuole rischiare un fulmine finché Ulti tiene la bambina, e Usop riesce a liberarla. Ulti schiva il colpo, e [[zeus|Zeus]], che ora vive nel Clima-Tact di Nami, cambia direzione in aria per colpirla lo stesso. [[bao-huang|Bao Huang]] annuncia a tutta l’isola che Ulti è stata sconfitta, e Usop la cattura: è la voce che parla a tutta Onigashima. Attraverso di lei O-Tama chiede a ogni Gifter che ha mangiato il suo dango di combattere per [[monkey-d-luffy|Rufy]] e [[momonosuke|Momonosuke]], e in tutta l’isola i Gifter si rivoltano contro la loro ciurma. [[queen|Queen]] cerca di colpirli, e [[sanji|Sanji]] lo prende a calci.',
      en: 'Ulti finds [[nami|Nami]], [[usopp|Usopp]] and Tama on the Live Floor. She knocks Usopp down and snatches Tama, blaming the girl for the Gifters who changed sides. Nami will not risk her lightning while Ulti holds the girl, and Usopp pulls her free. Ulti dodges the bolt, and [[zeus|Zeus]], now living in Nami’s Clima-Tact, turns in mid-air to strike her anyway. [[bao-huang|Bao Huang]] tells the whole island that Ulti has lost, and Usopp traps her: she is the voice that speaks to all of Onigashima. Through her, Tama tells every Gifter who has eaten her dango to fight for [[monkey-d-luffy|Luffy]] and [[momonosuke|Momonosuke]], and across the island the Gifters turn on their own crew. [[queen|Queen]] tries to blast them, and [[sanji|Sanji]] kicks him.',
    },
  },
} satisfies Dated<Story>

/** Big Mom unchained on Onigashima: King, Queen. */
const TWO_EMPERORS = {
  episode: 952,
  chapter: 951,
  value: {
    title: { it: 'Due Imperatori', en: 'Two Emperors' },
    body: {
      it: 'Queen ha portato [[charlotte-linlin|Big Mom]] in catene a Onigashima. Lei fa una proposta a King: gli perdonerà di aver attaccato la sua nave se entrerà nella sua ciurma. King rifiuta. Poi arriva [[kaido|Kaido]] e ordina di toglierle le catene. Appena è libera, i due Imperatori si scontrano.',
      en: 'Queen has brought [[charlotte-linlin|Big Mom]] to Onigashima in chains. She makes King an offer: she will forgive him for attacking her ship if he joins her crew. King refuses. Then [[kaido|Kaido]] arrives and orders her chains removed. The moment she is free, the two Emperors clash.',
    },
  },
} satisfies Dated<Story>

/** Law warns Sanji who is coming for the soba seller: Page One, Drake, Hawkins. */
const HUNTING_THE_SOBA_SELLER = {
  episode: 923,
  chapter: 929,
  value: {
    title: {
      it: 'A caccia del venditore di soba',
      en: 'Hunting the soba seller',
    },
    body: {
      it: 'Nella Capitale fiorita [[trafalgar-law|Law]] avverte [[sanji|Sanji]]: due dei Tobiroppo, i sei ufficiali più forti dei Pirati delle Cento Bestie, stanno arrivando per il venditore di soba. Uno dei due è X Drake. L’altro è Page One, che ha mangiato un frutto Zoan antico e si trasforma in uno spinosauro. Con loro c’è Hawkins.',
      en: 'In the Flower Capital [[trafalgar-law|Law]] warns [[sanji|Sanji]]: two of the Tobiroppo, the six strongest officers of the Beasts Pirates, are coming for the soba seller. One of the two is X Drake. The other is Page One, who has eaten an Ancient Zoan fruit and turns into a spinosaurus. Hawkins comes with them.',
    },
  },
} satisfies Dated<Story>

/** The bathhouse raid in the Flower Capital: Drake, Hawkins. */
const STEALTH_BLACK = {
  episode: 932,
  chapter: 936,
  value: {
    title: { it: 'Retata al bagno pubblico', en: 'A raid on the bathhouse' },
    body: {
      it: 'Nella Capitale fiorita Hawkins e Drake guidano una retata in un bagno pubblico: cercano chi porta sulla caviglia la luna crescente dei Kozuki. Hawkins nota [[nami|Nami]] nascosta dietro [[shinobu|Shinobu]] e prova a tirarla fuori, e così viene scoperto anche [[sanji|Sanji]]. Drake entra nel bagno. Quando vedono Sanji nella sua tuta da battaglia, i due lo riconoscono: è Stealth Black, l’eroe mascherato che ha affrontato Page One. Il gruppo di Sanji riesce a scappare.',
      en: 'In the Flower Capital Hawkins and Drake lead a raid on a bathhouse, looking for anyone with the Kozuki crescent moon on their ankle. Hawkins spots [[nami|Nami]] hiding behind [[shinobu|Shinobu]] and tries to pull her out, and that exposes [[sanji|Sanji]] too. Drake comes into the bathhouse. When they see Sanji in his raid suit, the two recognise him: he is Stealth Black, the masked hero who fought Page One. Sanji’s group gets away.',
    },
  },
} satisfies Dated<Story>

/** Kid caught again and Killer brought to Udon: Kid, Killer. */
const CAUGHT_AGAIN = {
  episode: 942,
  chapter: 944,
  value: {
    title: { it: 'Ripreso', en: 'Caught again' },
    body: {
      it: 'Kidd è riuscito a scappare dalla miniera-prigione di Udon, ma quando vede che ci portano Killer prova ad assalire la scorta e viene ripreso. Killer è l’assassino mascherato Kamazo che ha affrontato [[roronoa-zoro|Zoro]] a Ringo ed è stato abbattuto da lui. Ora non riesce a smettere di ridere, anche quando non c’è niente da ridere. Le guardie li rinchiudono di nuovo entrambi nella prigione di Udon.',
      en: 'Kid has escaped from the prison mine of Udon, but when he sees Killer being brought there he goes for the escort and is caught again. Killer is the masked assassin Kamazo who fought [[roronoa-zoro|Zoro]] in Ringo and was cut down by him. Now he cannot stop laughing, even when there is nothing to laugh at. The guards lock them both up in the Udon prison once more.',
    },
  },
} satisfies Dated<Story>

/** Queen's water torture in Udon: Kid, Killer. */
const UNDER_THE_WATER = {
  episode: 943,
  chapter: 944,
  value: {
    title: { it: 'Sott’acqua', en: 'Under the water' },
    body: {
      it: 'Nella prigione di Udon, Kidd chiede a Killer cosa gli abbia fatto [[kaido|Kaido]] e che fine abbia fatto la loro ciurma, ma Killer non riesce a rispondere: ride e piange allo stesso tempo. Allora [[queen|Queen]] li fa appendere entrambi a testa in giù sopra l’acqua e li sottopone alla tortura dell’acqua. La regola è semplice: resteranno sommersi finché [[monkey-d-luffy|Rufy]] e [[hyogoro|Hyogoro]] non saranno morti nell’Inferno del Sumo.',
      en: 'In the Udon prison, Kid asks Killer what [[kaido|Kaido]] has done to him and what became of their crew, but Killer cannot answer: he is laughing and crying at once. Then [[queen|Queen]] has them both hung upside down over the water and puts them through water torture. The rule is simple: they stay under until [[monkey-d-luffy|Luffy]] and [[hyogoro|Hyogoro]] die in the Sumo Inferno.',
    },
  },
} satisfies Dated<Story>

/** The takeover of Udon and Kid's refusal: Kid, Killer. */
const NO_ALLIANCE = {
  episode: 950,
  chapter: 950,
  value: {
    title: { it: 'Nessuna alleanza', en: 'No alliance' },
    body: {
      it: 'Quando [[charlotte-linlin|Big Mom]] fa roteare [[queen|Queen]] per la prigione, lui si schianta contro la macchina che tiene Kidd e Killer sott’acqua, e i due escono dall’acqua vivi. Mentre [[monkey-d-luffy|Rufy]] e i suoi alleati si prendono la prigione di Udon, [[raizo|Raizo]] lancia loro le chiavi e i due si liberano dalle manette. Kidd resta seduto a guardare. A presa conclusa, Rufy gli propone un’alleanza per battere [[kaido|Kaido]]. Kidd rifiuta: è già stato tradito da Apoo e da Hawkins. Se ne va con Killer a cercare il resto della ciurma.',
      en: 'When [[charlotte-linlin|Big Mom]] swings [[queen|Queen]] around the prison, he crashes into the machine holding Kid and Killer under the water, and the two come out of it alive. As [[monkey-d-luffy|Luffy]] and his allies take over the prison of Udon, [[raizo|Raizo]] tosses them keys and they free themselves from their cuffs. Kid sits and watches. Once the takeover is over, Luffy offers him an alliance to defeat [[kaido|Kaido]]. Kid refuses: Apoo and Hawkins have already betrayed him once. He leaves with Killer to find the rest of their crew.',
    },
  },
} satisfies Dated<Story>

/** Law makes Hawkins tell how the alliance ended: Hawkins, Apoo, Kid, Killer. */
const APOOS_BETRAYAL = {
  episode: 955,
  chapter: 954,
  value: {
    title: { it: 'Il tradimento di Apoo', en: 'Apoo’s betrayal' },
    body: {
      it: 'Nella Capitale fiorita Basil Hawkins sta per interrogare [[trafalgar-law|Law]], rinchiuso in una cella, ma qualcuno che resta nell’ombra libera Law, che mette fuori combattimento Hawkins e lo fa a pezzi. Con la spada puntata, lo costringe a raccontare come è finita l’alleanza con Kidd e Apoo. Quando [[kaido|Kaido]] è piombato sulla loro base, racconta Hawkins, Apoo lavorava già per lui e li aveva attirati in trappola per farli diventare suoi sottoposti. Kidd e Killer si sono rifiutati di arrendersi, hanno combattuto e sono stati sconfitti. Hawkins invece si è sottomesso, perché non c’era modo né di vincere né di fuggire.',
      en: 'In the Flower Capital Basil Hawkins is about to question [[trafalgar-law|Law]], locked in a cell, but someone unseen frees Law, who overpowers Hawkins and cuts him to pieces. At sword point, he makes Hawkins tell how the alliance with Kid and Apoo came to an end. When [[kaido|Kaido]] dropped onto their base, Hawkins says, Apoo was already working for him and had set them up to become his subordinates. Kid and Killer refused to submit, fought and were beaten. Hawkins submitted, because there was no way to win and no way to escape.',
    },
  },
} satisfies Dated<Story>

/** Kid hits Apoo on the Live Floor and Apoo hits back: Kid, Killer, Apoo. */
const A_SCORE_WITH_APOO = {
  episode: 987,
  chapter: 981,
  value: {
    title: { it: 'Un conto con Apoo', en: 'A score with Apoo' },
    body: {
      it: 'Sul Live Floor di Onigashima i Pirati di Kidd si muovono travestiti da Pirati delle Cento Bestie, finché Kidd vede Scratchmen Apoo lanciarsi contro [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]]. Non si trattiene più: lo colpisce, lo afferra e gli rinfaccia l’inganno. Apoo risponde che le alleanze tra pirati non finiscono mai bene e lo ferisce con i suoi suoni. [[queen|Queen]] dà ai suoi uomini il permesso di ucciderli, e fra le Cento Bestie qualcuno fa notare che Killer ha mangiato uno SMILE.',
      en: 'On Onigashima’s Live Floor the Kid Pirates move about disguised as Beasts Pirates, until Kid sees Scratchmen Apoo go after [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]]. He cannot hold back: he hits him, grabs him and throws the betrayal in his face. Apoo answers that pirate alliances never end well and cuts him with his sounds. [[queen|Queen]] gives his men leave to kill them, and among the Beasts Pirates someone points out that Killer has eaten a SMILE.',
    },
  },
} satisfies Dated<Story>

/** Drake is unmasked and changes sides: Drake, Hawkins. */
const THE_TRAITOR = {
  episode: 1001,
  chapter: 990,
  value: {
    title: { it: 'Il traditore', en: 'The traitor' },
    body: {
      it: 'Mentre l’alleanza dei ribelli mette a soqquadro Onigashima, Drake dice a Hawkins, ancora ferito, che questo è il momento di voltare le spalle ai Pirati delle Cento Bestie. Hawkins non ci sta. Poi [[whos-who|Who’s Who]] invita Drake ad andare con lui da [[queen|Queen]], ed è una trappola: sanno che Drake ha fatto uscire di prigione [[trafalgar-law|Law]]. Lo picchiano e lo interrogano, e anche Hawkins gli chiede perché l’abbia fatto, finché Drake non riesce a fuggire. Ormai nemico dei Pirati delle Cento Bestie, abbatte uno dei Numbers e si schiera dalla parte di [[monkey-d-luffy|Rufy]].',
      en: 'As the rebel alliance tears through Onigashima, Drake tells Hawkins, still wounded, that this is the moment to turn on the Beasts Pirates. Hawkins will not do it. Then [[whos-who|Who’s-Who]] invites Drake to come with him to [[queen|Queen]], and it is a trap: they know Drake let [[trafalgar-law|Law]] out of prison. They beat him and question him, and Hawkins too asks him why he did it, until Drake manages to escape. Now an enemy of the Beasts Pirates, he cuts down one of the Numbers and takes [[monkey-d-luffy|Luffy]]’s side.',
    },
  },
} satisfies Dated<Story>

/** The Ice Oni antidote: Apoo, Drake. */
const THE_ANTIDOTE = {
  episode: 1010,
  chapter: 997,
  value: {
    title: { it: 'La fiala dell’antidoto', en: 'The antidote vial' },
    body: {
      it: 'Il virus degli Ice Oni di [[queen|Queen]] si diffonde per il castello e contagia amici e nemici. Queen lancia a Scratchmen Apoo l’unica fiala di antidoto e sfida tutti a prenderla. Apoo scappa, e Drake e [[roronoa-zoro|Zoro]] lo attaccano insieme. Drake continua a battersi con Apoo, finché Zoro non lo abbatte e gli strappa l’antidoto.',
      en: '[[queen|Queen]]’s Ice Oni virus is spreading through the castle, infecting friend and foe alike. Queen tosses Scratchmen Apoo the only vial of the antidote and dares everyone to take it from him. Apoo runs, and Drake and [[roronoa-zoro|Zoro]] attack him together. Drake keeps fighting Apoo until Zoro strikes him down and grabs the antidote.',
    },
  },
} satisfies Dated<Story>

/** Hawkins blocks the way and reads Killer's odds: Killer, Hawkins, Kid. */
const NINETY_TWO_PER_CENT = {
  episode: 1028,
  chapter: 1011,
  value: {
    title: { it: 'Novantadue per cento', en: 'Ninety-two per cent' },
    body: {
      it: 'Il fulmine di [[charlotte-linlin|Big Mom]] scaraventa Kidd e Killer dentro il terzo piano del castello. Lei li cerca al piano di sotto, e Kidd le corre dietro, ma Basil Hawkins, il vecchio alleato che Kidd considera un traditore, gli sbarra la strada. Killer dice a Kidd di andare avanti e resta a tenere impegnato Hawkins. Hawkins lascia andare Kidd: contro tutti e due, ammette, non avrebbe vinto. Poi si trasforma in un demone di paglia e predice che Killer ha il novantadue per cento di probabilità di morire lì. Killer se ne ride.',
      en: '[[charlotte-linlin|Big Mom]]’s lightning blasts Kid and Killer into the castle’s third floor. She is searching for them on the floor below, and Kid runs after her, but Basil Hawkins, the former ally Kid counts as a traitor, blocks the way. Killer tells Kid to go on and stays to keep Hawkins busy. Hawkins lets Kid go: against both of them, he admits, he would not have won. Then he turns into a straw demon and predicts that Killer has a ninety-two per cent chance of dying there. Killer laughs it off.',
    },
  },
} satisfies Dated<Story>

/** Killer cuts the last doll and beats Hawkins: Killer, Hawkins, Kid. */
const THE_LAST_DOLL = {
  episode: 1054,
  chapter: 1029,
  value: {
    title: { it: 'L’ultima bambola', en: 'The last doll' },
    body: {
      it: 'Killer ha quasi esaurito le bambole di paglia di Hawkins, ma quando lo trafigge la ferita va a Kidd, che sta combattendo contro [[charlotte-linlin|Big Mom]] da un’altra parte. Hawkins ha legato la propria vita a quella del suo capitano. Sbatte la testa contro una colonna per ferire Kidd, prende a calci Killer, che offre la sua vita in cambio, e gli dice di passare con [[kaido|Kaido]]: gli Imperatori non si possono battere. Killer gli risponde che è lui a rimpiangere di essersi schierato con Kaido. Poi gli taglia il braccio sinistro, perché Kidd non ne ha più uno, e ne tira fuori l’ultima bambola. Hawkins pesca la carta della Morte, ma Killer lo abbatte.',
      en: 'Killer has used up almost all of Hawkins’s straw dolls, but when he stabs him the wound goes to Kid, who is fighting [[charlotte-linlin|Big Mom]] elsewhere. Hawkins has linked his life to the captain’s. He slams his head into a pillar to hurt Kid, kicks Killer when he offers his own life instead, and tells him to join [[kaido|Kaido]]: the Emperors cannot be beaten. Killer answers that it is Hawkins who regrets siding with Kaido. Then he cuts off Hawkins’s left arm, since Kid no longer has one, and pulls the last doll out of it. Hawkins draws the Death card, but Killer cuts him down.',
    },
  },
} satisfies Dated<Story>

/** CP0 in the basement and a shared enemy: Apoo, Drake. */
const AGAINST_CP0 = {
  episode: 1063,
  chapter: 1036,
  value: {
    title: { it: 'Contro il CP0', en: 'Against CP0' },
    body: {
      it: 'Nella sala scavata nella roccia Drake rifiuta la nuova alleanza che gli propone Scratchmen Apoo e lo affronta. Poi li separano gli eventi, e al secondo piano del sotterraneo Drake si trova davanti due agenti del CP0. Uno abbatte Apoo, che li stava fotografando, e rivela a Drake che sanno che è un infiltrato della Marina. Stanno per farlo tacere quando Apoo, sopravvissuto, para il colpo destinato a lui. I due pirati della Peggiore Generazione litigano, ma combattono insieme contro gli agenti. Li tengono a bada per un po’, poi Apoo scappa e Drake viene sconfitto.',
      en: 'In the cave chamber Drake turns down the new alliance Scratchmen Apoo offers him and fights him. Then events pull them apart, and on the second floor of the basement Drake finds himself facing two CP0 agents. One of them strikes down Apoo, who was photographing them, and tells Drake they know he is a Marine undercover. They are about to silence him when Apoo, who has survived, blocks the blow meant for him. The two Worst Generation pirates bicker, but fight the agents together. They hold them off for a while, then Apoo runs and Drake is beaten.',
    },
  },
} satisfies Dated<Story>

/** After Onigashima lands: Hawkins, Drake. */
const THE_ONE_PER_CENT = {
  episode: 1079,
  chapter: 1052,
  value: {
    title: { it: 'Chi aveva l’uno per cento', en: 'Who had one per cent' },
    body: {
      it: 'Dopo la sconfitta di [[kaido|Kaido]], quando Onigashima è ormai atterrata, Hawkins trova Drake e gli chiede se è un Marine. Drake non risponde. Appoggiato a una colonna, Hawkins ammette che, pur avendo previsto per sé un’alta probabilità di morire, non è riuscito a tradire Kaido e a tornare dalla parte di Kidd. Poi rivela che l’uomo a cui aveva dato l’uno per cento di probabilità di sopravvivere era lui stesso, e crolla a terra.',
      en: 'After [[kaido|Kaido]]’s defeat, once Onigashima has landed, Hawkins finds Drake and asks him whether he is a Marine. Drake does not answer. Slumped against a column, Hawkins admits that although he foresaw a high chance of his own death, he could not bring himself to betray Kaido and go back to Kid’s side. Then he reveals that the man he once gave a one per cent chance of survival was himself, and collapses to the floor.',
    },
  },
} satisfies Dated<Story>

/** Kid's new bounty and the new Emperors: Kid, Killer, Apoo. */
const THREE_BILLION = {
  episode: 1080,
  chapter: 1053,
  value: {
    title: { it: 'Tre miliardi', en: 'Three billion' },
    body: {
      it: 'Una settimana dopo la battaglia, a Tokage, i Pirati di Kidd riparano la loro nave insieme agli uomini di [[monkey-d-luffy|Rufy]] e di [[trafalgar-law|Law]], e Kidd dice ai suoi di non fare troppa amicizia con la ciurma di Cappello di Paglia. Arriva Scratchmen Apoo con il giornale: c’è la nuova taglia di Kidd, tre miliardi, e i nomi dei nuovi Quattro Imperatori. Furioso per l’articolo, Kidd corre nella Capitale fiorita a cercare Rufy, finisce costretto a partecipare allo spettacolo di fuochi d’artificio della festa e alla fine sbatte l’articolo davanti a Rufy. Killer, intanto, chiama la ciurma in città a festeggiare.',
      en: 'A week after the battle, at Tokage Port, the Kid Pirates repair their ship alongside [[monkey-d-luffy|Luffy]]’s and [[trafalgar-law|Law]]’s crews, and Kid tells his men not to get too friendly with the Straw Hats. Scratchmen Apoo arrives with the newspaper: it carries Kid’s new bounty, three billion, and the names of the new Four Emperors. Angry about the article, Kid storms off to the Flower Capital to find Luffy, gets dragged into the festival’s fireworks show and finally shows Luffy the article. Killer, meanwhile, calls the crew into town to celebrate.',
    },
  },
} satisfies Dated<Story>

/** Three routes out of Wano: Kid, Killer. */
const THE_MAN_WITH_THE_BURN = {
  episode: 1083,
  chapter: 1056,
  value: {
    title: { it: 'L’uomo con l’ustione', en: 'The man with the burn' },
    body: {
      it: 'Pochi giorni dopo, mentre le ciurme caricano le provviste a Tokage, Kidd, [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] decidono quale rotta prenderà ognuno. Kidd vince a pagliuzza contro Rufy e sceglie la via più a est. Infastidito dalle sue bambinate, gli mostra un volantino della Cross Guild, la nuova organizzazione di [[buggy|Bagy]], [[crocodile|Crocodile]] e [[dracule-mihawk|Mihawk]], e Rufy resta di sasso. Law dà ai Pirati di Kidd un calco del Road Poneglyph di Wano. Killer lo riconosce, simile a quello che hanno preso ai Pirati di Big Mom, e dice che è ora di fare sul serio: devono cercare Hinokizu, l’uomo con l’ustione.',
      en: 'A few days later, as the crews load cargo at Tokage Port, Kid, [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] decide which route each of them will take. Kid beats Luffy at drawing straws and takes the easternmost path. Annoyed by his childishness, he shows him a leaflet about the Cross Guild, the new group formed by [[buggy|Buggy]], [[crocodile|Crocodile]] and [[dracule-mihawk|Mihawk]], and Luffy is stunned. Law gives the Kid Pirates a rubbing of Wano’s Road Poneglyph. Killer recognises it, like the one they took from the Big Mom Pirates, and says it is time to get serious: they must find Hinokizu, the man with the burn mark.',
    },
  },
} satisfies Dated<Story>

/** Kid and Law finish Big Mom: Big Mom, Kid. */
const KID_AND_LAW_BRING_HER_DOWN = {
  episode: 1067,
  chapter: 1040,
  value: {
    title: { it: 'Kidd e Law la abbattono', en: 'Kid and Law bring her down' },
    body: {
      it: 'Big Mom regge al colpo di Kidd e prova a rubare l’anima a tutti i presenti, ma Kidd e [[trafalgar-law|Law]] non la temono e il suo potere non li tocca. Law la chiude in una piccola stanza silenziosa, così la sua voce non può chiamare in aiuto nessuno dei suoi homie. Kidd la colpisce con un secondo Damned Punk e la spinge giù nel buco aperto da Law. Lei precipita nell’armeria, in mezzo alle bombe, e una esplode: il fondo di Onigashima salta e Big Mom cade verso Wano. Le due ciurme esultano per i loro capitani.',
      en: 'Big Mom withstands Kid’s blast and tries to take the souls of everyone around her, but Kid and [[trafalgar-law|Law]] do not fear her, and her power does not touch them. Law closes her inside a small silent room, so her voice cannot call any of her homies to help. Kid hits her with a second Damned Punk and drives her down the hole Law opened. She drops into the armory, among the bombs, and one goes off: the bottom of Onigashima blows out and Big Mom falls towards Wano. The two crews cheer their captains.',
    },
  },
} satisfies Dated<Story>

/** Toki sends the retainers into the future: Kozuki Hiyori, Kin’emon, Momonosuke. */
export const GIRL_IN_FIRE = {
  episode: 910,
  value: {
    title: {
      it: 'La bambina rimasta nel fuoco',
      en: 'The girl left in the fire',
    },
    body: {
      it: 'Vent’anni fa, dopo l’esecuzione del loro signore nella capitale, Kin’emon, [[kanjuro|Kanjuro]], [[raizo|Raizo]] e [[kiku|Kiku]] si aprono la strada a colpi di spada fin dentro il castello a cui [[kaido|Kaido]] ha dato fuoco. Dentro trovano Momonosuke, la sua sorellina Hiyori e la loro madre, intrappolati dalle fiamme. La madre non vuole andarsene: viene da un passato lontanissimo, dice, e qui il suo viaggio finisce; i samurai devono invece andare avanti, nel futuro, e badare a Momonosuke. Lui la supplica di lasciarlo con lei. Poi il fuoco sparisce, e con lui il castello: i cinque si ritrovano a Kuri accanto alle proprie vecchie tombe, a chiamare la madre del bambino e Hiyori.',
      en: 'Twenty years ago, after their lord’s execution in the capital, Kin’emon, [[kanjuro|Kanjuro]], [[raizo|Raizo]] and [[kiku|Kiku]] cut their way into the castle [[kaido|Kaido]] has set on fire. Inside they find Momonosuke, his little sister Hiyori and their mother, trapped by the flames. Their mother will not leave: she has come from far in the past, she says, and her journey ends here; the samurai are to go forward into the future instead, and look after Momonosuke. He begs to stay with her. Then the fire is gone, and so is the castle: the five of them stand in Kuri beside their own old graves, calling for the boy’s mother and for Hiyori.',
    },
  },
} satisfies Dated<Story>

/** Oden cuts down the Mountain God and is banished: Kozuki Oden, Kin’emon. */
export const MOUNTAIN_GOD = {
  episode: 961,
  chapter: 961,
  value: {
    title: { it: 'Il dio della montagna', en: 'The Mountain God' },
    body: {
      it: 'Il cinghiale gigante, il dio della montagna, ha inghiottito [[tsurujo|O-Tsuru]], e Kin’emon lo attacca a viso aperto, solo per essere scagliato a terra. Oden si avvicina con il cucciolo e taglia in due la bestia. La colpa ricade su di lui, e gli arriva l’avviso di suo padre: è ripudiato ed esiliato dalla capitale. Oden se ne va, e Kin’emon e [[denjiro|Denjiro]] decidono di seguirlo. La loro prima tappa è Hakumai, dove il daimyo [[shimotsuki-yasuie|Yasuie]] ha un nuovo servitore: [[kurozumi-orochi|Orochi]].',
      en: 'The giant boar, the Mountain God, has swallowed [[tsurujo|Tsuru]], and Kin’emon attacks it head on, only to be smashed into the ground. Oden walks up with the cub and cuts the beast in two. The blame falls on him, and his father’s notice reaches him: he is disowned and banished from the capital. Oden leaves, and Kin’emon and [[denjiro|Denjiro]] decide to follow him. Their first stop is Hakumai, where the daimyo [[shimotsuki-yasuie|Yasuie]] has a new servant: [[kurozumi-orochi|Orochi]].',
    },
  },
} satisfies Dated<Story>

/** Kiku loses her arm on the roof: Kiku, Kin’emon. */
export const LEFT_ARM = {
  episode: 1006,
  chapter: 994,
  value: {
    title: { it: 'Il braccio sinistro', en: 'Her left arm' },
    body: {
      it: 'Sul tetto della fortezza i Nove Foderi Rossi colpiscono [[kaido|Kaido]] tutti insieme e riaprono la cicatrice che gli aveva lasciato [[kozuki-oden|Oden]]. Kaido crolla, poi si rialza. Una raffica delle sue lame di vento li travolge, e Kiku perde il braccio sinistro. [[izo|Izo]] le fascia la ferita, Kin’emon la cauterizza con la sua spada di fuoco, e lei si rimette in piedi per continuare a combattere.',
      en: 'On the roof of the keep the Nine Red Scabbards strike [[kaido|Kaido]] all together and reopen the scar [[kozuki-oden|Oden]] left on him. Kaido goes down, then gets up again. A blast of his wind blades cuts through them, and Kiku loses her left arm. [[izo|Izo]] binds the wound, Kin’emon seals it with his flaming sword, and she gets back on her feet to fight on.',
    },
  },
} satisfies Dated<Story>

/** Kanjuro returns with Oden’s face: Kiku, Kin’emon. */
export const ODEN_FACE = {
  episode: 1035,
  chapter: 1014,
  value: {
    title: { it: 'Il volto di Oden', en: 'Oden’s face' },
    body: {
      it: '[[kanjuro|Kanjuro]] non è morto. Torna con il volto e la voce di [[kozuki-oden|Oden]], e [[momonosuke|Momonosuke]] e [[shinobu|Shinobu]] ci cascano. Kiku e Kin’emon no: Kiku lo chiama impostore e si lancia contro di lui, maledicendolo per quello che ha fatto ad [[ashura-doji|Ashura Doji]]. All’ultimo istante, però, il ricordo di Oden le ferma la lama, e Kanjuro la trafigge. Kiku cade, e Kin’emon abbatte Kanjuro.',
      en: '[[kanjuro|Kanjuro]] is not dead. He comes back with [[kozuki-oden|Oden]]’s face and voice, and [[momonosuke|Momonosuke]] and [[shinobu|Shinobu]] are taken in. Kiku and Kin’emon are not: Kiku calls him an impostor and charges, cursing him for what he did to [[ashura-doji|Ashura Doji]]. At the last moment, though, the memory of Oden stops her blade, and Kanjuro runs her through. Kiku falls, and Kin’emon cuts Kanjuro down.',
    },
  },
} satisfies Dated<Story>

/** The dated stories for the characters the Wano Country saga introduces. */
export const wanoChronicles = {
  'tsurujo': [
    {
      episode: 899,
      value: {
        title: {
          it: 'La donna nella coda del cane',
          en: 'The woman in the dog’s tail',
        },
        body: {
          it: 'Nella landa desolata di Kuri dei banditi le intimano di lasciare tutto quello che ha, e [[roronoa-zoro|Zoro]] li abbatte: da lei vuole soltanto del sakè. Più tardi, quando lui e [[monkey-d-luffy|Rufy]] sono sfuggiti a [[basil-hawkins|Hawkins]], lei sbuca dalla coda del grosso cane che li trasporta, dove è rimasta nascosta per tutto il tempo, e si presenta: si chiama Tsuru. Conosce la bambina febbricitante che hanno con sé: [[tama|O-Tama]] ha bevuto l’acqua avvelenata del fiume per calmare la fame. Non cercate un medico, dice loro, venite alla mia casa da tè: lì c’è un’erba che funziona bene contro il veleno del fiume. E indica loro la strada per Okobore.',
          en: 'In the Kuri wasteland robbers order her to leave them everything she has, and [[roronoa-zoro|Zoro]] cuts them down; all he wants from her is sake. Later, once he and [[monkey-d-luffy|Luffy]] have got away from [[basil-hawkins|Hawkins]], she climbs out of the tail of the great dog carrying them, where she has been hiding all along, and introduces herself as Tsuru. She knows the feverish girl they have with them: [[tama|Tama]] has drunk the poisoned river water to ease her hunger. Do not look for a doctor, she tells them, come to my tea house: there is an herb there that works well against the river’s poison. And she shows them the way to Okobore Town.',
        },
      },
    },
    {
      episode: 900,
      value: {
        title: { it: 'Zuppa di fagioli rossi', en: 'Sweet red-bean soup' },
        body: {
          it: 'La medicina fa effetto, e O-Tsuru avverte [[tama|O-Tama]] che il veleno non potrà mai uscire del tutto dal suo corpo. Poi le mette davanti una scodella di zuppa dolce di fagioli rossi. La bambina rifiuta, perché non può pagare nemmeno le erbe, finché O-Tsuru non minaccia di rovesciarla in strada e gliela offre come regalo di compleanno. È la prima volta che la assaggia, e dice che è il giorno più bello della sua vita. Poi O-Tsuru racconta a [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]] che Okobore vive degli avanzi della città dei funzionari, che fino a qualche anno fa Wano era governata da un clan chiamato Kozuki, e che la grande fattoria ai piedi del monte era nata per sfamare tutta Kuri.',
          en: 'The medicine works, and Tsuru warns [[tama|Tama]] that the poison can never be taken out of her body completely. Then she sets a bowl of sweet red-bean soup in front of her. The girl refuses, since she cannot even pay for the herbs, until Tsuru threatens to spill it in the street and gives it to her as a birthday present. It is Tama’s first taste of it, and she says it is the greatest day of her life. Afterwards Tsuru tells [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]] that Okobore lives on the leftovers of the officials’ town, that until some years ago a clan called Kozuki governed Wano, and that the vast farm below the mountain was made to feed everyone in Kuri.',
        },
      },
    },
    {
      episode: 960,
      value: {
        title: {
          it: 'Riprenditi il paese dei Kozuki',
          en: 'Take back the Kozuki’s country',
        },
        body: {
          it: 'Poco prima della Festa del Fuoco, [[holdem|Holdem]] si presenta a Okobore: il monte dei briganti è stato dato alle fiamme, eppure qualcuno continua a rubare il cibo della fattoria. Gli abitanti sospettano dei samurai che preparano l’incursione e decidono di tacere, e O-Tsuru si fa avanti per guidarlo lei stessa fino al cibo, purché nessuno si faccia male. Lo sa già da un po’: vedendo [[kiku|Kikunojo]] ha capito che suo marito, [[kinemon|Kin’emon]], è tornato, e ora vuole allontanare i pirati da lui. I vicini la fermano gridando che il cibo l’hanno mangiato loro. La notte della festa, al porto di Tokage, Kin’emon racconta agli altri che gli abitanti di Okobore sono stati bruciati vivi, e sua moglie con loro.',
          en: 'Shortly before the Fire Festival, [[holdem|Holdem]] comes to Okobore Town: the thieves’ mountain has been burned, yet someone is still stealing food from the farm. The townspeople suspect the samurai preparing the raid and agree to say nothing, and Tsuru steps forward to guide him to the food herself, as long as nobody is hurt. She has known for a while: when she saw [[kiku|Kikunojo]] she understood that her husband, [[kinemon|Kin’emon]], was back, and now she means to draw the pirates away from him. Her neighbours stop her by shouting that they ate the food themselves. On the night of the festival, at Tokage Port, Kin’emon tells the others that the people of Okobore were burned alive, and his wife with them.',
        },
      },
    },
    {
      episode: 1084,
      chapter: 1056,
      value: {
        title: { it: 'La zuppa migliore', en: 'The best red-bean soup' },
        body: {
          it: 'Okobore, bruciata prima della festa, viene ricostruita, e O-Tsuru chiama gli operai a fare una pausa con la zuppa di fagioli rossi; loro la ringraziano, come sempre, per il ristoro, e dicono che nessuno la fa meglio di lei. [[monkey-d-luffy|Rufy]] passa a salutare prima che la ciurma salpi, e lei gli dice di mangiare anche il mochi. [[tama|O-Tama]] mangia quanto vuole accanto a lui, finché il pensiero dell’addio non le stringe la gola: prima [[portgas-d-ace|Ace]], poi Rufy, tutti quelli che ama se ne vanno. Rufy le dice che non dimenticherà mai il riso che lei gli aveva dato.',
          en: 'Okobore Town, burned before the festival, is being built again, and Tsuru calls the workers to take a break over red-bean soup; they thank her, as always, for the refreshments, and agree that nobody makes it better. [[monkey-d-luffy|Luffy]] comes by before the Straw Hats sail, and she tells him to eat the rice cake too. [[tama|Tama]] eats as much as she wants beside him, until the thought of saying goodbye gives her a lump in her throat: first [[portgas-d-ace|Ace]], then Luffy, everyone she loves leaves her. Luffy tells her he will never forget the rice she once gave him.',
        },
      },
    },
  ],
  'urashima': [
    {
      episode: 902,
      value: {
        title: { it: 'La crocchia tagliata', en: 'The topknot' },
        body: {
          it: 'A Bakura è la star di un’esibizione di sumo: chi lo butta giù vince una fortuna in monete d’oro, e nessuno sfidante, nemmeno due alla volta, riesce a smuoverlo. Quando arriva [[kiku|Kiku]] con [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]], che cercano una bambina rapita, annuncia alla folla che è venuta per sposarlo e la fa portare sul ring dai suoi uomini. La folla deride una ragazza della città degli avanzi, e lui la zittisce: per la classe dei samurai sono tutti gentaglia, e decidere se risparmiare le loro vite o prenderle spetta a lui. Poi chiede a Kiku di essere sua. L’unica cosa volgare qui è il tuo cuore, risponde lei, e gli taglia la crocchia.',
          en: 'In Bakura Town he is the star of a sumo exhibition: whoever takes him down wins a fortune in gold coins, and no challengers, not even two at once, can move him. When [[kiku|Kiku]] turns up with [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]], who are hunting for a kidnapped girl, he tells the crowd she has come to be his wife and has his men carry her to the ring. The crowd jeers at a girl from the leftovers town, and he silences it: to the samurai class they are all lowly, and whether their lives are spared or taken is his to choose. Then he asks Kiku to be his. The only vulgar thing here is your heart, she answers, and cuts off his topknot.',
        },
      },
    },
    {
      episode: 903,
      chapter: 916,
      value: {
        title: { it: 'Fuori dal ring', en: 'Out of the ring' },
        body: {
          it: 'Senza più la crocchia, sferra contro [[kiku|Kiku]] uno schiaffo mortale, e [[monkey-d-luffy|Rufy]] lo ferma palmo contro palmo. Urashima dice che deve farla a pezzi o perderà la faccia; Rufy è d’accordo, purché prima lo batta in un incontro di sumo. Lo yokozuna tira schiaffi su schiaffi, poi mira a orecchie e occhi con mosse che il pubblico chiama irregolari, e Rufy le schiva tutte. Sono il più grande yokozuna del Paese di Wano, ruggisce Urashima; e io sono l’uomo che diventerà il Re dei pirati, risponde Rufy, con uno schiaffo gigantesco a mano aperta che lo scaraventa fuori dal ring e lontano, sopra la città.',
          en: 'His topknot gone, he swings a killing slap at [[kiku|Kiku]], and [[monkey-d-luffy|Luffy]] meets it palm to palm. Urashima says he must tear her to pieces or lose face; Luffy agrees, as long as he wins a sumo bout first. The yokozuna slaps and slaps, then goes for the ears and eyes with moves the crowd calls illegal, and Luffy dodges them all. I am the greatest yokozuna in the Land of Wano, Urashima roars; and I am the man who will be King of the Pirates, Luffy answers, with a giant open-handed slap that sends him flying out of the ring and far over the town.',
        },
      },
    },
  ],
  'holdem': [
    {
      episode: 901,
      value: {
        title: { it: 'Il leone nella pancia', en: 'The lion in his belly' },
        body: {
          it: 'Un Gifter lo chiama da Okobore: ha preso la mocciosa che ha addomesticato il babbuino. Bel lavoro, risponde Holdem, gli sarà utile, portala qui. Nella sua residenza di Bakura manda via il rapitore ansimante, poi se la prende con la testa di leone che gli spunta dalla pancia perché lo fissa. La colpisce, e il leone risponde con un colpo sotto la cintura che fa male a tutti e due, perché il corpo è lo stesso. Poi interroga [[tama|O-Tama]]: come ha fatto una mocciosa debole come lei ad addomesticare il babbuino feroce? I suoi uomini l’hanno vista, ed è sicuro che si tratti del potere di un vero frutto del diavolo.',
          en: 'A Gifter calls him from Okobore Town: he has caught the brat who tamed the baboon. Well done, Holdem answers; she will be of use, so bring her here. In his residence in Bakura Town he sends the panting kidnapper away, then turns on the lion’s head that grows out of his belly for staring at him. He hits it, and the lion hits back below the belt, which hurts them both, since the body is the same. Then he questions [[tama|Tama]]: how could a weak little thing like her tame the savage baboon? His men saw her do it, and he is sure it is a real devil fruit power.',
        },
      },
    },
    {
      episode: 906,
      value: {
        title: { it: 'Un colpo solo', en: 'One blow' },
        body: {
          it: 'Gli ha distrutto la casa [[urashima|Urashima]], scagliato fuori da un ring di sumo, e Holdem esce con [[tama|O-Tama]] tra le fauci del suo leone per scoprire chi è stato. Scambia [[monkey-d-luffy|Rufy]] e i suoi amici per i briganti del monte Atama, quelli che derubano la fattoria, e vuole tenerli tutti in ostaggio; [[kiku|Kiku]] avverte che alle sue spalle c’è [[jack|Jack]], il vero padrone di Kuri. Quando arriva [[speed|Speed]] con il carro del cibo, Rufy gli strappa la bambina. Holdem sferra la sua spada meccanica infuocata e fa sputare fuoco al leone, ma un solo pugno di Rufy lo mette al tappeto; i suoi uomini non credono che un headliner sia caduto con un colpo solo.',
          en: 'His house is flattened by [[urashima|Urashima]], thrown clean out of a sumo ring, and Holdem comes out with [[tama|Tama]] between his lion’s jaws to find out who did it. He takes [[monkey-d-luffy|Luffy]] and his friends for the Mt. Atama thieves, the ones robbing the farm, and means to hold them all hostage; [[kiku|Kiku]] warns that the man behind him is [[jack|Jack]], the true ruler of Kuri. When [[speed|Speed]] arrives with the food cart, Luffy snatches the girl away. Holdem swings his flaming trick sword and has the lion breathe fire, but a single Red Hawk knocks him out; his men cannot believe that a headliner went down to one blow.',
        },
      },
    },
    {
      episode: 960,
      chapter: 959,
      value: {
        title: { it: 'Chi ha mangiato il cibo', en: 'Who ate the food' },
        body: {
          it: 'I suoi uomini hanno dato alle fiamme il monte dei briganti, ma la fattoria continua a essere derubata, e poco prima della Festa del Fuoco Holdem va a Okobore a scoprire chi è stato. Gli abitanti bisbigliano che i samurai devono star preparando un’incursione e decidono di tacere. [[tsurujo|O-Tsuru]] si offre di guidarlo lei stessa fino al cibo, purché nessuno si faccia male, ma i vicini la interrompono: l’hanno mangiato loro, gridano, per potersi saziare una volta prima di morire. Allora siete stati voi, dice Holdem. La notte della festa, al porto di Tokage, [[kinemon|Kin’emon]] racconta agli altri che cosa hanno saputo prima di lasciare Kuri: gli abitanti di Okobore sono stati bruciati vivi.',
          en: 'His men have burned the thieves’ mountain, but the farm is still being robbed, and shortly before the Fire Festival Holdem comes to Okobore Town to find out who is doing it. The townspeople whisper that the samurai must be preparing a raid and agree to keep quiet. [[tsurujo|Tsuru]] offers to guide him to the food herself, as long as nobody is hurt, but her neighbours cut her off: they ate it, they shout, so that they could eat their fill once before they die. So it was you, says Holdem. On the night of the festival, at Tokage Port, [[kinemon|Kin’emon]] tells the others what they heard before leaving Kuri: the people of Okobore were burned alive.',
        },
      },
    },
  ],
  'speed': [
    {
      episode: 904,
      value: {
        title: { it: 'Occhi da cavallo', en: 'A horse’s eyes' },
        body: {
          it: 'Alla fattoria in fondo a Bakura si ritira il raccolto del giorno, e a un contadino che protesta perché cinque monete d’argento non bastano a sfamare la sua famiglia per una settimana si risponde di stare zitto e di tornarsene a casa dal retro. Speed esamina il cibo senza voltarsi: dalla vita in giù è un cavallo, e i suoi occhi vedono quasi tutto intorno a lei. Poi suona la campana dell’incendio. Fa spegnere il fuoco e scopre che la casa di [[holdem|Holdem]] è stata distrutta, proprio in un giorno in cui credeva che in città ci fosse soltanto un incontro di sumo.',
          en: 'At the Paradise Farm at the far end of Bakura Town the day’s harvest is being collected, and a farmer who says five silver coins will not feed his family for a week is told to shut up and go home by the back way. Speed looks the food over without turning round: from the waist down she is a horse, and her eyes see nearly all the way round her. Then the fire bell rings. She has the fire put out, and finds that the house of [[holdem|Holdem]] has been wrecked, on a day when she thought there was only a sumo match in town.',
        },
      },
    },
    {
      episode: 906,
      value: {
        title: { it: 'Padrona', en: 'Master-sama' },
        body: {
          it: '[[monkey-d-luffy|Rufy]], in fuga con [[tama|O-Tama]], vede la metà posteriore di un cavallo e ci salta in groppa, e solo allora scopre che appartiene a una donna; i suoi uomini gli urlano di scendere da Speed-sama. Lui dice a O-Tama di tirare fuori un dango e addomesticare il cavallo. Con le persone non funziona, dice la bambina, e Speed giura che non mangerà niente di così sospetto, finché non lo mangia. Subito chiede alla sua padrona dove portarla. Rufy le dà un nomignolo da cavallo e lei ribatte che si chiama Speed, ma quando è O-Tama a chiederlo parte al galoppo dietro al carro di cibo rubato, più veloce di quanto i suoi uomini riescano a seguirla.',
          en: '[[monkey-d-luffy|Luffy]], running off with [[tama|Tama]], sees the back half of a horse and jumps on, and only then finds that it belongs to a woman; her men shout at him to get off Speed-sama. He tells Tama to bring out a dango and tame the horse. It will never work on a person, the girl says, and Speed swears she will not eat anything so suspicious, until she does. At once she asks her master where to take her. Luffy calls her Horselina, and she snaps that her name is Speed, but when Tama asks, she gallops off after the stolen food cart, faster than her men can follow.',
        },
      },
    },
    {
      episode: 914,
      value: {
        title: {
          it: 'Non ho saputo proteggerla',
          en: 'I could not protect her',
        },
        body: {
          it: 'Mandata via da Okobore per riportare a casa [[tama|O-Tama]], dice a [[monkey-d-luffy|Rufy]] di essere Speed, headliner dei Pirati delle Cento Bestie, e di non prendere ordini da uno sciocco come lui; poi aggiunge che una serva protegge per forza la sua padrona. Per strada le avvista [[kaido|Kaido]], che ha ricevuto uno strano rapporto. I suoi uomini la ritrovano dopo che è caduta dal corpo del drago, e quando Rufy le chiede dove sia O-Tama lei può solo dirgli che ha combattuto, e che non è riuscita a proteggere la sua padrona.',
          en: 'Sent off from Okobore Town to take [[tama|Tama]] home, she tells [[monkey-d-luffy|Luffy]] that she is Speed, a headliner of the Beasts Pirates, and takes no orders from a fool like him; then she adds that a servant naturally protects her master. On the road they are spotted by [[kaido|Kaido]], who has had a strange report. Her men find her after she has fallen from the dragon’s body, and when Luffy demands to know where Tama is, she can only tell him that she fought, and could not protect her master.',
        },
      },
    },
    {
      episode: 1019,
      chapter: 1004,
      value: {
        title: { it: 'La medicina di Queen', en: 'Queen’s medicine' },
        body: {
          it: 'Quando tutti gli altri sono partiti per Onigashima, [[tama|O-Tama]] le dice che non può restare ad aspettare mentre loro rischiano la vita. Speed le promette subito una nave, e salpano con altri due Pirati delle Cento Bestie che hanno mangiato i dango della bambina. Durante il viaggio O-Tama prepara dango finché Speed non la supplica di fermarsi prima di ammalarsi. Sull’isola Speed li distribuisce ai Gifter, giurando che li ha fatti [[queen|Queen]] per guarire le ferite e rafforzare i muscoli, e ce n’è per tutti. Ogni Gifter che ne mangia uno diventa servo di O-Tama, e quando la bambina lo chiede si rivoltano contro i Pirati delle Cento Bestie.',
          en: 'When everyone else has left for Onigashima, [[tama|Tama]] tells her she cannot just wait while they fight for their lives. Speed promises her a ship at once, and they sail with two more of the Beasts Pirates who have eaten Tama’s dango. On the way the girl makes dumplings until Speed begs her to stop before she falls ill. On the island Speed hands them out to the Gifters, swearing that [[queen|Queen]] made them to heal wounds and build muscle, and there are enough for all. Every Gifter who eats one becomes Tama’s servant, and when the girl asks, they turn on the Beasts Pirates.',
        },
      },
    },
  ],
  'dobon': [
    {
      episode: 919,
      value: {
        title: { it: 'Tre dango rimasti', en: 'Three dumplings left' },
        body: {
          it: 'Il magazzino del cibo del campo di lavoro di Udon è vuoto, e il vicedirettore Dobon vuole il colpevole. [[monkey-d-luffy|Rufy]] e [[eustass-kid|Kidd]] hanno trascinato così tanti blocchi di pietra, con le manette di kairoseki ai polsi, che le guardie hanno perso il conto, e sono stati pagati con una montagna di dango. A Dobon, che è un gran mangione, ne restano tre. Le guardie ricordano ai due le regole: alla prima offesa si perdono le braccia, alla seconda le gambe, alla terza la vita. Dobon li fa inghiottire dal suo ippopotamo per punirli là dentro. Un attimo dopo l’ippopotamo crolla, e Dobon con lui. Le guardie invocano l’esecuzione; Kidd chiede se abbiano delle prove, e i prigionieri esultano.',
          en: 'The food store of the Udon labour camp is empty, and the vice warden Dobon wants the culprits. [[monkey-d-luffy|Luffy]] and [[eustass-kid|Kid]] have hauled so many stone blocks, Seastone cuffs and all, that the guards lost count, and they were paid a mountain of dumplings for it. That leaves three for Dobon, who is a big eater. The guards remind the pair of the rules: a first offence costs the arms, a second the legs, a third a life. Dobon has his hippo swallow the two of them to punish them inside it. A moment later the hippo falls, and Dobon with it. The guards call for an execution; Kid asks whether they have any proof, and the prisoners cheer.',
        },
      },
    },
  ],
  'alpacaman': [
    {
      episode: 929,
      chapter: 935,
      value: {
        title: { it: 'Sputi e regole', en: 'Spit and the rules' },
        body: {
          it: 'Nel campo di lavoro di Udon si sparge la voce che [[eustass-kid|Kidd]] è evaso, e la guardia con la testa d’alpaca, Alpacaman, è sicura che [[monkey-d-luffy|Rufy]] sappia qualcosa: quei due parlavano sempre. Glielo chiede sputandogli addosso. Rufy si lamenta soltanto che il suo sputo puzza, e Alpacaman lo prende per una presa in giro, così gli ripete le regole: alla prima offesa si perdono le braccia, alla seconda le gambe, alla terza la vita. Kidd sarà ripreso presto, dice, perché è scappato con le manette di kairoseki ancora ai polsi. Poco più in là, un vicedirettore sta picchiando un vecchio prigioniero che mangia con i buoni di un altro.',
          en: 'Word goes round the Udon labour camp that [[eustass-kid|Kid]] has escaped, and the guard with an alpaca’s head, Alpacaman, is sure [[monkey-d-luffy|Luffy]] knows something: the two of them were always talking. He asks by spitting on him. Luffy only complains that his spit stinks, which Alpacaman takes for mockery, so he goes over the rules again: a first offence costs the arms, a second the legs, a third a life. Kid will be caught soon, he says, since he ran with his Seastone cuffs still on. A few steps away, a vice warden is beating an old prisoner who has been eating on someone else’s tickets.',
        },
      },
    },
    {
      episode: 936,
      chapter: 939,
      value: {
        title: { it: 'La scherma dell’alpaca', en: 'Alpaca Fencing' },
        body: {
          it: 'Alpacaman, con due sciabole, e un altro Gifter entrano nel ring del Sumo Infernale decisi a fare di [[monkey-d-luffy|Rufy]] e del vecchio in coppia con lui un esempio per gli altri prigionieri, e cominciano dal vecchio. Va storto subito. Rufy annuncia ogni colpo prima che arrivi, a destra, giù, salta, e il vecchio li schiva tutti. Alpacaman fa roteare le lame e sfoggia la sua Scherma dell’Alpaca, e non ne mette a segno nemmeno una. Alla fine [[hyogoro|Hyogoro]] chiede un’indicazione, e Rufy la dà: il Gifter calerà la spada destra con tutta la forza. Il vecchio la evita e manda il Gifter al tappeto, e il pubblico si chiede quanto sia ancora giovane.',
          en: 'Alpacaman, two sabres in hand, and another Gifter step into the ring of the Sumo Inferno meaning to make [[monkey-d-luffy|Luffy]] and the old man tagged with him an example to the other prisoners, and they start with the old man. It goes wrong at once. Luffy calls every blow before it comes, go right, crouch, jump, and the old man dodges them all. Alpacaman spins his blades and shows off his Alpaca Fencing, and still cannot land a single cut. At last [[hyogoro|Hyogoro]] asks for directions, and Luffy calls it: the Gifter will bring his right sword down full force. The old man slips it and knocks the Gifter down, and the crowd wonders how young he still is.',
        },
      },
    },
  ],
  'daifugo': [
    {
      episode: 929,
      value: {
        title: { it: 'I buoni di un altro', en: 'Someone else’s tickets' },
        body: {
          it: 'Nel campo di lavoro di Udon i dango si guadagnano con il lavoro della giornata, pagati in buoni, e un vecchio prigioniero troppo debole per lavorare ha mangiato bene. Il vicedirettore Daifugo, con una coda di scorpione alle spalle, sa che non può averli guadagnati. Lo picchia davanti a tutti e lo chiede ai prigionieri: potrebbero perdonare un imbroglione che mangia con i buoni di un altro? Le regole sono regole, ripetono le guardie: chi non lavora muoia di fame. Il vecchio stringe i suoi dango e non dice chi glieli ha dati, e [[monkey-d-luffy|Rufy]], che è stato lui, sta già camminando verso di loro.',
          en: 'In the Udon labour camp dumplings are earned by the day’s work and paid out in tickets, and an old prisoner too weak to work has been eating well. The vice warden Daifugo, a scorpion’s tail behind him, knows he cannot have earned them. He beats him in front of everyone and puts it to the prisoners: could any of them forgive a cheater who eats on someone else’s tickets? Rules are rules, the guards agree: whoever cannot work should starve. The old man clutches his dumplings and will not say who gave them to him, and [[monkey-d-luffy|Luffy]], who did, is already walking towards them.',
        },
      },
    },
    {
      episode: 947,
      value: {
        title: { it: 'I proiettili della peste', en: 'The plague rounds' },
        body: {
          it: 'Con la maggior parte delle guardie partite, [[babanuki|Babanuki]] dice a Daifugo di tenersi pronto e ordina ai prigionieri di tenere fermo [[monkey-d-luffy|Rufy]] con le loro mani, e loro obbediscono. Allora il vicedirettore spara a uno di loro, e in pochi istanti l’uomo brucia in tutto il corpo, e così i due che lo toccano. È una peste contagiosa, spiega Daifugo, e ha sparato per dare l’esempio: sono i proiettili della peste di [[queen|Queen]], che si diverte a costruire armi e a creare virus. Chi fa qualcosa di stupido si prende il prossimo. Dice a Rufy che lo spirito dei prigionieri è spezzato e prende di nuovo la mira, finché da una cella che nessuno apre mai non arriva una voce.',
          en: 'With most of the guards gone, [[babanuki|Babanuki]] tells Daifugo to get it ready and orders the prisoners to hold [[monkey-d-luffy|Luffy]] down with their own hands, and they do. Then the vice warden shoots one of them, and within moments the man is burning all over, and so are the two who touch him. It is a contagious plague, Daifugo explains, and he fired to make an example: these are the plague rounds of [[queen|Queen]], who likes to build weapons and brew viruses. Whoever does something stupid gets the next one. He tells Luffy the prisoners’ spirit is broken and takes aim again, until a voice calls out of a cell that nobody ever opens.',
        },
      },
    },
    {
      episode: 1019,
      chapter: 1004,
      value: {
        title: { it: 'Una nave per Onigashima', en: 'A ship for Onigashima' },
        body: {
          it: 'Daifugo ha mangiato uno degli gnocchi di miglio di [[tama|O-Tama]], e ora la chiama padrona. Quando lei vuole seguire i samurai a Onigashima, [[speed|Speed]] le trova una nave, e Daifugo e un Gifter addomesticato partono con loro, tenendola nascosta a bordo: nessuno sa ancora da che parte stanno. Durante la traversata O-Tama si stacca gnocchi dalla guancia finché gli altri non la pregano di smettere, perché ogni gnocco è un nuovo alleato. Sull’isola i prigionieri di Udon che combattono con i samurai riconoscono il vicedirettore che li ha tormentati e gli si scagliano contro; lui chiede scusa, li prega di lasciar perdere per ora, e continua a distribuire gnocchi ai Gifter.',
          en: 'Daifugo has eaten one of [[tama|Tama]]’s millet dumplings, and now he calls her Master. When she wants to follow the samurai to Onigashima, [[speed|Speed]] finds her a ship, and Daifugo and a tamed Gifter sail with them, keeping her hidden aboard: nobody knows yet whose side they are on. On the crossing Tama pulls dumpling after dumpling from her cheek until the others beg her to stop, because every dumpling is one more ally. On the island the Udon prisoners fighting with the samurai spot the vice warden who tormented them and go for him; he says sorry, asks them to forget it for now, and goes on feeding dumplings to the Gifters.',
        },
      },
    },
    {
      episode: 1040,
      chapter: 1018,
      value: {
        title: { it: 'Amici preziosi', en: 'Precious friends' },
        body: {
          it: 'Quando [[tama|O-Tama]] sale sul palco del Piano degli Spettacoli e chiede a ogni Gifter che ha mangiato i suoi gnocchi di abbattere [[kaido|Kaido]], Daifugo risponde subito. I Pirati delle Cento Bestie che non ne hanno mangiato uno si convincono che uccidere la bambina spezzerà l’incantesimo, e le danno la caccia. Daifugo li accoglie con la coda: Ago Mortale dello Scorpione, e sono avvelenati prima di accorgersene. Le fa da guardia e giura che nessuno toccherà la sua padrona. O-Tama lo ringrazia, chiede a lui e al Gifter al suo fianco di stare attenti e dice che per lei sono tutti e due amici preziosi. Amici, ripete Daifugo.',
          en: 'When [[tama|Tama]] climbs onto the stage of the Performance Floor and asks every Gifter who ate her dumplings to take down [[kaido|Kaido]], Daifugo answers at once. The Beasts Pirates who never ate one decide that killing the girl will break the spell, and come for her. Daifugo meets them with his tail: Scorpion Death Needle, and they are poisoned before they know it. He stands guard over her and swears that nobody will touch his Master. Tama thanks him, asks him and the Gifter at his side to be careful, and tells them they are both precious friends to her. Friends, Daifugo repeats.',
        },
      },
    },
  ],
  'babanuki': [
    {
      episode: 930,
      value: {
        title: { it: 'Tre guai', en: 'Three troubles' },
        body: {
          it: 'Il direttore del campo di lavoro di Udon arriva e trova che un prigioniero, [[monkey-d-luffy|Rufy]], ha preso a calci il vicedirettore [[daifugo|Daifugo]], un’offesa che si paga con la morte sul posto, e che tiene ancora testa alle guardie con le manette di kairoseki ai polsi. Babanuki chiede perché un uomo senza futuro si ostini ad allenarsi; Rufy gli propone di fargli da compagno di allenamento, e l’elefante sul petto di Babanuki risponde con uno starnuto che esplode come una cannonata. Poi viene a sapere che lo spettacolo di [[queen|Queen]] è già cominciato. Quando Queen gli chiede di mettere in classifica i suoi guai, li elenca: [[eustass-kid|Kidd]] è evaso; le chiavi delle manette sono state rubate; e al primo posto, Cappello di Paglia sta scappando proprio adesso.',
          en: 'The warden of the Udon labour camp arrives to find that a prisoner, [[monkey-d-luffy|Luffy]], has kicked the vice warden [[daifugo|Daifugo]], an offence punished by death on the spot, and that he is still fighting off the guards in Seastone cuffs. Babanuki asks why a man with no future bothers to train; Luffy asks him to be his sparring partner, and the elephant on Babanuki’s chest answers with a sneeze that goes off like a cannon, Elephant’s Marchoo. Then he hears that [[queen|Queen]]’s show has already begun. Asked to rank his troubles, he counts them off: [[eustass-kid|Kid]] has escaped; the keys to the cuffs have been stolen; and, at number one, Straw Hat Luffy is on the run right now.',
        },
      },
    },
    {
      episode: 945,
      chapter: 946,
      value: {
        title: { it: 'Non per il cibo', en: 'Not over food' },
        body: {
          it: '[[charlotte-linlin|Big Mom]] entra nel campo di lavoro di Udon pretendendo zuppa di fagioli rossi, e [[queen|Queen]], che quella zuppa la considera sua, è pronto a battersi con lei per averla. Babanuki lo prega di aspettare: litigare con Big Mom per il cibo vuol dire guai seri. Queen non lo ascolta, e lei lo mette fuori combattimento in due colpi. Quando i suoi uomini chiedono di aprire il fuoco, Babanuki risponde di no, non bisogna provocarla, e chiede invece gli ordini di [[kaido|Kaido]]; ma i lumacofoni non riescono a collegarsi, e nessuno riesce a raggiungere Onigashima. Poi una guardia gli porta la notizia peggiore: la pentola di zuppa verso cui lei si sta dirigendo è vuota.',
          en: '[[charlotte-linlin|Big Mom]] walks into the Udon labour camp demanding red bean soup, and [[queen|Queen]], who counts that soup as his own, is ready to fight her for it. Babanuki begs him to wait: picking a fight with Big Mom over food means serious trouble. Queen does not listen, and she knocks him out in two blows. When his men ask to open fire, Babanuki says no, they must not provoke her, and asks for [[kaido|Kaido]]’s orders instead; but the transponder snails cannot get through, and nobody can reach Onigashima. Then a guard brings him the worst news of all: the pot of soup she is heading for is empty.',
        },
      },
    },
    {
      episode: 949,
      chapter: 949,
      value: {
        title: { it: 'Il colpo della peste', en: 'The Plague Shot' },
        body: {
          it: 'I prigionieri esitano: [[monkey-d-luffy|Rufy]] si è lasciato toccare dagli infetti, giura che la peste non gli fa niente e chiede loro se stanno con lui o con [[kaido|Kaido]]. Babanuki decide che un solo colpo in mezzo a loro basterà a ribaltare la situazione. Carica nella proboscide del suo elefante un colpo della peste, tutto il virus dei proiettili della peste in un proiettile solo, per spararlo con uno starnuto gigante, mentre le sue stesse guardie lo supplicano di non farlo. Rufy lo vede arrivare, si avvicina e gli annoda la proboscide. Il colpo esplode dentro Babanuki, che crolla, e i prigionieri, a cui Rufy lascia il resto, si rivoltano contro le guardie.',
          en: 'The prisoners are wavering: [[monkey-d-luffy|Luffy]] has let the infected touch him, swears the plague is not affecting him at all, and asks them whether they side with him or with [[kaido|Kaido]]. Babanuki decides that one shot into the middle of them will turn the tide back. He loads a Plague Shot, the virus of the plague rounds packed into a single shell, into his elephant’s trunk to fire it with a giant sneeze, while his own guards beg him not to. Luffy sees it coming, walks up and ties the trunk in a knot. The shot goes off inside Babanuki, who drops, and the prisoners, left to finish the job, rise against their guards.',
        },
      },
    },
    {
      episode: 953,
      chapter: 952,
      value: {
        title: { it: 'Tutto tranquillo a Udon', en: 'All quiet in Udon' },
        body: {
          it: 'A Onigashima [[queen|Queen]] cerca una scusa qualsiasi per allontanarsi dallo scontro tra [[kaido|Kaido]] e [[charlotte-linlin|Big Mom]] quando squilla il suo lumacofono: è Babanuki, direttore del campo di Udon, che chiama ora che la linea è tornata. [[monkey-d-luffy|Cappello di Paglia Rufy]], [[eustass-kid|Capitan Kidd]] e gli altri teppisti sono tutti tranquilli dietro le sbarre, riferisce; non serve mandare nessuno. Quando riattacca, chiede se è andato bene. È andato benissimo: sta parlando con [[tama|O-Tama]], che dopo la sua sconfitta gli ha dato uno dei suoi gnocchi di miglio, e ora lui la chiama padrona. Fuori da Udon, tutti credono che migliaia di prigionieri se ne stiano buoni nelle loro celle.',
          en: 'On Onigashima [[queen|Queen]] is looking for any excuse to get away from the fight between [[kaido|Kaido]] and [[charlotte-linlin|Big Mom]] when his transponder snail rings: it is Babanuki, chief warden of Udon, calling now that the line works again. [[monkey-d-luffy|Straw Hat Luffy]], [[eustass-kid|Captain Kid]] and the other hoodlums are all quietly behind bars, he reports; there is no need to send anyone. When he hangs up, he asks whether that was all right. It was: he is talking to [[tama|Tama]], who fed him one of her millet dumplings after his defeat, and he now calls her Master. Outside Udon, everyone believes thousands of prisoners are sitting quietly in their cells.',
        },
      },
    },
  ],
  'solitaire': [
    {
      episode: 930,
      value: {
        title: { it: 'Le chiavi rubate', en: 'The stolen keys' },
        body: {
          it: 'Nella torre di comando del campo di lavoro di Udon le chiavi delle manette di kairoseki che portano i prigionieri con un frutto del diavolo sono chiuse in una cassaforte, perché se quei prigionieri si liberassero e si ribellassero le guardie ci rimetterebbero la testa. Poi a Solitaire, una delle vicedirettrici, viene riferito che le chiavi sono state rubate. L’unico testimone è una guardia con il corpo da granchio che può camminare solo di lato: un uomo con una faccia grande gli ha detto di mettere nella cassaforte una chiave falsa, e lui ci è cascato. Solitaire gli dice che come guardia non serve a niente, e ordina di perquisire la torre da cima a fondo, soffitta compresa: il ladro dev’essere ancora dentro.',
          en: 'In the Executive Tower of the Udon labour camp the keys to the Seastone cuffs worn by the prisoners with devil fruits are kept in a safe, because if those prisoners ever freed themselves and rose up, the guards’ heads would roll. Then Solitaire, one of the vice wardens, is told that the keys have been stolen. The only witness is a guard with a crab’s body who can walk only sideways: a man with a big face told him to put a fake key in the safe, and he fell for it. Solitaire tells him he is useless as a guard and orders the tower searched high and low, even the attic: the thief must still be inside.',
        },
      },
    },
  ],
  'daikoku': [
    {
      episode: 928,
      value: {
        title: { it: 'Prima c’è l’intruso', en: 'The intruder comes first' },
        body: {
          it: 'Al banchetto dello shogun l’oiran [[komurasaki|Komurasaki]] ha sfidato [[kurozumi-orochi|Orochi]], e lui, trasformato in un serpente dalle molte teste, la stringe tra le fauci. Gli ospiti si rivolgono a Daikoku: se i ninja sono lì, che fermino lo shogun e salvino l’oiran. Lui risponde che lo shogun è libero e che nulla lo lega; più importante è l’intruso nel castello, e gli ospiti capiscono che parla della nuova geisha, Orobi. Poi uno scheletro attraversa la sala fluttuando, e [[fujin|Fujin]] e [[raijin|Raijin]] gli scappano davanti urlando di una maledizione. Il fantasma è [[brook|Brook]], la geisha è [[nico-robin|Robin]], e una mano gigante fatta delle sue braccia spazza via i ninja.',
          en: 'At the shogun’s banquet the oiran [[komurasaki|Komurasaki]] has defied [[kurozumi-orochi|Orochi]], and he has turned into a many-headed serpent and caught her in his jaws. The guests turn to Daikoku: if the ninja are here, stop the shogun, save the oiran. He answers that the shogun is free and nothing binds him; what matters more is the invader in the castle, and the guests realise he means the new geisha, Orobi. Then a skeleton comes floating through the hall, and [[fujin|Fujin]] and [[raijin|Raijin]] run from it screaming about a curse. The ghost is [[brook|Brook]], the geisha is [[nico-robin|Robin]], and a giant hand made of her arms sweeps the ninja aside.',
        },
      },
    },
    {
      episode: 943,
      chapter: 945,
      value: {
        title: { it: 'Inseguite quella donna', en: 'Chase that woman' },
        body: {
          it: 'Dopo l’esecuzione di [[shimotsuki-yasuie|Yasuie]] la piazza è diventata un campo di battaglia: [[roronoa-zoro|Zoro]] incrocia le spade con [[kyoshiro|Kyoshiro]] e [[sanji|Sanji]] tiene testa a [[x-drake|Drake]]. Poi arriva l’Oniwabanshu, che chiama il ronin con il suo vero nome, Roronoa Zoro dei Pirati di Cappello di Paglia, e dice che [[basil-hawkins|Hawkins]] aveva ragione: a Wano c’è tutta la ciurma. Nella confusione Daikoku nota una donna tra la folla e si ricorda che era con Zorojuro. Manda [[fujin|Fujin]] e [[raijin|Raijin]] a prenderla. L’hanno quasi raggiunta quando Zoro si mette in mezzo, e per i ninja è la prova che cercavano: se la protegge, è dei suoi.',
          en: 'After [[shimotsuki-yasuie|Yasuie]]’s execution the square has turned into a battlefield: [[roronoa-zoro|Zoro]] is crossing swords with [[kyoshiro|Kyoshiro]] and [[sanji|Sanji]] is holding off [[x-drake|Drake]]. Then the Oniwabanshu arrive, calling the ronin by his real name, Roronoa Zoro of the Straw Hat Pirates, and saying [[basil-hawkins|Hawkins]] was right that the whole crew is in Wano. In the confusion Daikoku spots a woman in the crowd and remembers that she was with Zorojuro. He sends [[fujin|Fujin]] and [[raijin|Raijin]] after her. They have all but caught her when Zoro cuts in, and for the ninja that is the proof they wanted: if he protects her, she is one of his.',
        },
      },
    },
    {
      episode: 1023,
      value: {
        title: { it: 'Lo yakuza leggendario', en: 'The legendary yakuza' },
        body: {
          it: 'Da quando [[kaido|Kaido]] ha decapitato lo shogun, l’Oniwabanshu combatte per i Pirati delle Cento Bestie, e a Onigashima si schiera contro i samurai dell’assalto mentre il virus Ice Oni di [[queen|Queen]] contagia entrambe le parti. Poi [[hyogoro|Hyogoro]] tocca il virus e, invece di diventare un oni, torna l’uomo forte che era ai tempi in cui Kaido voleva arruolarlo. Vuole abbattere i loro capi prima che il virus lo prenda, e un solo colpo del suo Stile a una spada del Fiore lascia a terra quasi tutto l’Oniwabanshu e il Mimawarigumi. Tra i caduti qualcuno chiama Daikoku, e poi il capitano [[hotei|Hotei]]: è questo che sa fare lo yakuza leggendario?',
          en: 'Since [[kaido|Kaido]] beheaded the shogun, the Oniwabanshu fight for the Beasts Pirates, and on Onigashima they stand against the samurai of the raid while [[queen|Queen]]’s Ice Oni virus spreads through both sides. Then [[hyogoro|Hyogoro]] touches the virus and, instead of turning into an oni, is back to the strong man he was in the days when Kaido tried to recruit him. He means to cut down their leaders before the virus takes him, and a single stroke of his One-Sword Style of the Flower leaves most of the Oniwabanshu and the Mimawarigumi on the floor. Among the fallen someone calls out for Daikoku, then for Captain [[hotei|Hotei]]: is this what the legendary yakuza can do?',
        },
      },
    },
  ],
  'raijin': [
    {
      episode: 928,
      value: {
        title: { it: 'Che tu sia maledetto', en: 'A curse on you' },
        body: {
          it: 'L’intrusa che l’Oniwabanshu aveva messo alle strette in una stanza del castello di [[kurozumi-orochi|Orochi]] si è dissolta tra le loro mani, e i ninja si sono sparpagliati per il banchetto a cercare la vera geisha. In un corridoio Raijin e [[fujin|Fujin]] trovano qualcosa di peggio: uno scheletro che attraversa il muro fluttuando e augura loro una maledizione. Tornano di corsa nella sala urlando che i gashadokuro esistono davvero, e un compagno chiede che cosa stiano combinando. Il fantasma è l’anima di [[brook|Brook]], uscita dal corpo per proteggere [[nico-robin|Robin]], e per un po’ tiene in fuga tutti i ninja del castello, finché non si accorgono che non attacca mai.',
          en: 'The intruder the Oniwabanshu had cornered in a back room of [[kurozumi-orochi|Orochi]]’s castle melted away in their hands, and the ninja have scattered through the banquet to find the real geisha. In a corridor Raijin and [[fujin|Fujin]] meet something worse: a skeleton floating through the wall, wishing a curse on them. They run back into the hall shouting that the gashadokuro really exist, and a comrade demands to know what they are doing. The ghost is [[brook|Brook]]’s soul, out of his body to protect [[nico-robin|Robin]], and for a while it keeps every ninja in the castle on the run, until they notice that it never actually attacks.',
        },
      },
    },
    {
      episode: 943,
      chapter: 945,
      value: {
        title: { it: 'L’alleata di Zoro', en: 'Zoro’s ally' },
        body: {
          it: 'Dopo l’esecuzione di [[shimotsuki-yasuie|Yasuie]] i Cappello di Paglia combattono in piazza contro gli uomini di [[kurozumi-orochi|Orochi]], e nella confusione [[daikoku|Daikoku]] indica una donna che era con Zorojuro e manda Raijin e [[fujin|Fujin]] a prenderla. I due ninja la inseguono tra la folla e l’hanno quasi afferrata quando arriva [[roronoa-zoro|Zoro]] e si avventa su Raijin. Per i ninja quel colpo chiude la questione: se il ronin la protegge, lei è sua alleata. Zoro non si ferma a discutere, e la porta via al sicuro.',
          en: 'After [[shimotsuki-yasuie|Yasuie]]’s execution the Straw Hats are fighting [[kurozumi-orochi|Orochi]]’s men in the square, and in the confusion [[daikoku|Daikoku]] points out a woman who had been with Zorojuro and sends Raijin and [[fujin|Fujin]] after her. The two ninja chase her through the crowd and have her all but caught when [[roronoa-zoro|Zoro]] arrives and strikes at Raijin. For the ninja the blow settles it: if the ronin is protecting her, she must be his ally. Zoro does not stay to argue, and takes her away to safety.',
        },
      },
    },
  ],
  'fujin': [
    {
      episode: 928,
      value: {
        title: { it: 'Il gashadokuro esiste', en: 'The gashadokuro are real' },
        body: {
          it: 'Fujin è tra i ninja che hanno sorpreso la nuova geisha, Orobi, in una stanza del castello di [[kurozumi-orochi|Orochi]], e l’hanno vista dissolversi appena l’hanno presa. Mentre cercano la vera geisha nel banchetto, lui e [[raijin|Raijin]] si trovano davanti uno scheletro che fluttua nel corridoio e augura loro una maledizione. Scappano urlando nella sala, dove l’oiran è tra le fauci dello shogun, e mettono in fuga anche gli altri ninja. Lo scheletro è [[brook|Brook]], la geisha è [[nico-robin|Robin]], e i ninja capiscono solo tardi che il fantasma non attacca nessuno.',
          en: 'Fujin is one of the ninja who caught the new geisha, Orobi, in a back room of [[kurozumi-orochi|Orochi]]’s castle, and saw her dissolve the moment they seized her. While they search the banquet for the real geisha, he and [[raijin|Raijin]] come face to face with a skeleton floating down the corridor and wishing a curse on them. They flee screaming into the hall, where the oiran is in the shogun’s jaws, and set the other ninja running too. The skeleton is [[brook|Brook]], the geisha is [[nico-robin|Robin]], and the ninja realise only late that the ghost attacks nobody.',
        },
      },
    },
    {
      episode: 943,
      chapter: 945,
      value: {
        title: { it: 'La donna di Zorojuro', en: 'Zorojuro’s woman' },
        body: {
          it: 'In piazza, dopo l’esecuzione di [[shimotsuki-yasuie|Yasuie]], l’Oniwabanshu ha appena dato un nome al ronin che combatte contro [[kyoshiro|Kyoshiro]]: è Roronoa Zoro dei Pirati di Cappello di Paglia. [[daikoku|Daikoku]] nota tra la folla una donna che era con lui e ordina a Fujin e a [[raijin|Raijin]] di inseguirla. I due la braccano tra la gente e stanno per prenderla quando [[roronoa-zoro|Zoro]] piomba su di loro. Se la protegge, dicono i ninja, allora è sua alleata; Zoro la porta via senza rispondere.',
          en: 'In the square after [[shimotsuki-yasuie|Yasuie]]’s execution, the Oniwabanshu have just put a name to the ronin fighting [[kyoshiro|Kyoshiro]]: he is Roronoa Zoro of the Straw Hat Pirates. [[daikoku|Daikoku]] spots a woman in the crowd who had been with him and orders Fujin and [[raijin|Raijin]] to chase her. The two hunt her down through the crowd and are about to take her when [[roronoa-zoro|Zoro]] comes down on them. If he is protecting her, the ninja say, then she is his ally; Zoro carries her off without answering.',
        },
      },
    },
    {
      episode: 951,
      chapter: 951,
      value: {
        title: {
          it: 'La battuta di caccia dello shogun',
          en: 'The shogun’s hunting party',
        },
        body: {
          it: '[[roronoa-zoro|Zoro]] e la donna che ha salvato sono fuggiti dalla capitale, e [[kurozumi-orochi|Orochi]] ha mandato i suoi ninja a stanarli. Nel bosco la battuta di caccia li raggiunge, e Zoro manda avanti lei e resta a vedersela con loro. Fujin guida il branco e gli sbarra la strada con una lama corta in ciascuna mano. Zoro abbatte i ninja uno dopo l’altro e poi anche lui, e riparte chiedendosi quanti ce ne siano ancora. Al castello Orochi va su tutte le furie perché se li sono lasciati scappare, e dice a [[fukurokuju|Fukurokuju]] di essere deluso da loro.',
          en: '[[roronoa-zoro|Zoro]] and the woman he rescued have fled the capital, and [[kurozumi-orochi|Orochi]] has sent his ninja to run them down. In the woods the hunting party catches up, and Zoro sends her on ahead and stays to deal with them. Fujin leads the pack and bars his way, a short blade in each hand. Zoro cuts through the ninja one after another and then through Fujin, and walks on wondering how many of them there are. At the castle Orochi rages that they let the pair get away, and tells [[fukurokuju|Fukurokuju]] he is disappointed in them.',
        },
      },
    },
  ],
  'hotei': [
    {
      episode: 1023,
      chapter: 1007,
      value: {
        title: { it: 'Il capitano Hotei', en: 'Captain Hotei' },
        body: {
          it: 'Quando [[kaido|Kaido]] ha decapitato [[kurozumi-orochi|Orochi]] e ha dato ai suoi uomini la scelta tra morire con il loro signore o unirsi a lui, il capitano dei samurai con gli occhiali scuri non ha esitato: dopo che [[fukurokuju|Fukurokuju]] ha offerto i ninja, lui ha messo al servizio dell’Imperatore la forza dei samurai di Wano, e [[hyogoro|Hyogoro]] ha detto che non meritano di chiamarsi samurai. Ora il Mimawarigumi combatte a Onigashima accanto all’Oniwabanshu, e quando Hyogoro, contagiato dal virus di [[queen|Queen]], torna nel pieno delle forze e decide di abbattere i loro capi, i samurai dello shogun lo sfidano. Basta un colpo dello Stile a una spada del Fiore. Tra i caduti qualcuno chiama [[daikoku|Daikoku]], e poi il capitano Hotei.',
          en: 'When [[kaido|Kaido]] beheaded [[kurozumi-orochi|Orochi]] and gave his men the choice of dying with their lord or joining him, the samurai captain in dark glasses did not hesitate: after [[fukurokuju|Fukurokuju]] offered up the ninja, he put Wano’s samurai force at the Emperor’s service, and [[hyogoro|Hyogoro]] said they did not deserve to be called samurai. Now the Mimawarigumi fight beside the Oniwabanshu on Onigashima, and when Hyogoro, infected by [[queen|Queen]]’s virus, comes back in his prime and sets out to cut down their leaders, the shogun’s samurai challenge him. One stroke of the One-Sword Style of the Flower is enough. Among the fallen someone calls out for [[daikoku|Daikoku]], and then for Captain Hotei.',
        },
      },
    },
  ],
  'maha': [
    {
      episode: 1068,
      value: {
        title: { it: 'Cadono insieme', en: 'They fall together' },
        body: {
          it: 'Inseguendo [[nico-robin|Robin]] per la fortezza di [[kaido|Kaido]], i due agenti mascherati del CP0 incontrano in un sotterraneo [[izo|Izo]], che sanguina da una pugnalata. Gli propongono di fare finta di non essersi visti: i superstiti dei Pirati di Barbabianca possono aspettare, i loro affari sono con i Cappello di Paglia. Izo non li lascia passare. I due lo travolgono con il Soru e lo Shigan, ma lui aveva deciso fin dall’inizio di dare la vita in cambio: mentre Maha gli pianta un dito nel petto, Izo gli spara, e cadono insieme. Il compagno di Maha grida il suo nome, maledice Izo e prosegue da solo.',
          en: 'Chasing [[nico-robin|Robin]] through [[kaido|Kaido]]’s fortress, the two masked agents of CP0 meet [[izo|Izo]] in a basement, bleeding from a stab wound. They offer to pretend they never saw each other: the remnants of the Whitebeard Pirates can wait, their business is with the Straw Hats. Izo will not let them pass. The two of them beat him down with Soru and Shigan, but he had meant to trade his life from the start: as Maha drives a finger into his chest, Izo shoots him, and they fall together. Maha’s partner shouts his name, curses Izo and goes on alone.',
        },
      },
    },
  ],
  'guernica': [
    {
      episode: 1080,
      value: {
        title: {
          it: 'Una firma sulle fotografie',
          en: 'A name on the photographs',
        },
        body: {
          it: 'Sul tetto della cupola del teschio, [[monkey-d-luffy|Rufy]] e [[kaido|Kaido]] si battono quando un agente mascherato del CP0 sale fin lassù, con l’ordine dei Cinque Anziani di eliminare Cappello di Paglia prima che quel duello lo renda troppo pericoloso, e si getta addosso a Rufy nel momento sbagliato. Kaido, privato del suo scontro, non glielo perdona. Il nome dell’agente arriva al mondo solo più tardi, in una redazione di giornale dove ristampano di corsa le fotografie che “Guernica-sama del CP-0” ha fatto a Wano: dal Cipher Pol non si è più saputo niente.',
          en: 'On the roof of the Skull Dome, [[monkey-d-luffy|Luffy]] and [[kaido|Kaido]] are fighting when a masked CP0 agent climbs all the way up, carrying the Five Elders’ order to erase Straw Hat before that duel makes him too dangerous, and throws himself at Luffy at the worst moment. Kaido, robbed of his fight, does not forgive it. The agent’s name reaches the world only later, in a newspaper office hurrying to reprint the photographs “Guernica-sama of CP-0” took in Wano: nothing has been heard from Cipher Pol since.',
        },
      },
    },
  ],
  'kozuki-hiyori': [
    GIRL_IN_FIRE,
    {
      episode: 935,
      chapter: 943,
      value: {
        title: { it: 'Il segreto dell’oiran', en: 'The oiran’s secret' },
        body: {
          it: 'Colpita da [[kyoshiro|Kyoshiro]] al banchetto dello shogun e pianta da tutta la capitale, l’oiran [[komurasaki|Komurasaki]] è viva, e fugge con [[toko|O-Toko]] dal sicario mandato a ucciderle. Sul ponte di Ringo [[roronoa-zoro|Zoro]] abbatte l’assassino e crolla con una lama nella spalla. In una capanna del cimitero settentrionale lei gli cura la ferita con l’olio di rospo, lo trattiene quando vuole inseguire [[gyukimaru|Gyukimaru]] e Shusui, e gli dà da mangiare. Hanno fatto infuriare [[kurozumi-orochi|Orochi]], spiega, e a Wano questo vuol dire morire. Poi gli confida un segreto: cerca il fratello maggiore da cui è stata separata anni fa, [[momonosuke|Kozuki Momonosuke]]. Lei è sua sorella, Hiyori.',
          en: 'Cut down by [[kyoshiro|Kyoshiro]] at the shogun’s banquet and mourned by the whole capital, the oiran [[komurasaki|Komurasaki]] is alive, running with [[toko|Toko]] from the assassin sent after them. On the bridge at Ringo [[roronoa-zoro|Zoro]] beats the killer and collapses with a blade in his shoulder. In a hut in the northern graveyard she dresses the wound with toad oil, holds him back when he tries to chase [[gyukimaru|Gyukimaru]] and Shusui, and feeds him. They angered [[kurozumi-orochi|Orochi]], she explains, and in Wano that means death. Then she trusts him with a secret: she is searching for the older brother she lost years ago, [[momonosuke|Kozuki Momonosuke]]. She is his sister, Hiyori.',
        },
      },
    },
    {
      episode: 940,
      chapter: 942,
      value: {
        title: { it: 'Risate al patibolo', en: 'Laughter at the execution' },
        body: {
          it: 'Quando l’uomo sul patibolo cade, gli abitanti di Ebisu scoppiano a ridere. [[roronoa-zoro|Zoro]] si infuria. Hiyori gli spiega perché ridono anche davanti a quella morte. Per via dei frutti SMILE che [[kaido|Kaido]] ha portato a Wano, gli abitanti di Ebisu non possono più esprimere il loro dolore in altro modo.',
          en: 'When the man on the execution platform falls, the people of Ebisu Town burst into laughter. [[roronoa-zoro|Zoro]] is furious at the sight. Hiyori tells him why they laugh even as they grieve. The people of Ebisu have lost the ability to express their pain any other way, she explains, because of the SMILE fruits that [[kaido|Kaido]] brought to Wano.',
        },
      },
    },
    {
      episode: 1071,
      value: {
        title: { it: 'La canzone che Oden amava', en: 'The song Oden loved' },
        body: {
          it: 'Nel deposito del tesoro di Onigashima il soffitto è crollato su [[kurozumi-orochi|Orochi]], e la donna mascherata al suo fianco, la sua [[komurasaki|Komurasaki]], gli ha piantato addosso un chiodo di kairoseki perché non possa trasformarsi. Gli suona la canzone che [[kozuki-oden|Oden]] amava. Orochi giura di aver voluto bene anche lui a Oden e la supplica di liberarlo. Lei gli ricorda che suo padre la promessa l’ha mantenuta: cinque anni a fare lo stolto ballando, nemmeno una scusa con la sua famiglia, un’ora nell’olio bollente con il sorriso sulle labbra. Poi gli dice il suo nome, Kozuki Hiyori. Orochi ordina a una creatura di fuoco di [[kanjuro|Kanjuro]] di bruciarla, ma quella dà fuoco a lui. Un’alba verrà di sicuro, gli dice lei: i Kozuki mantengono le promesse.',
          en: 'In the treasure repository on Onigashima the ceiling has come down on [[kurozumi-orochi|Orochi]], and the masked woman at his side, his [[komurasaki|Komurasaki]], has driven a seastone nail into him so that he cannot transform. She plays him the song [[kozuki-oden|Oden]] loved. Orochi swears he loved Oden too and begs to be set free. She reminds him that her father kept his promise: five years of playing the fool and dancing, not one excuse to his family, an hour in the boiling oil with a smile on his face. Then she gives her name, Kozuki Hiyori. Orochi orders a fiery creature of [[kanjuro|Kanjuro]]’s to burn her, but it sets him alight instead. A dawn will surely come, she tells him: the Kozuki keep their promises.',
        },
      },
    },
  ],
  'denjiro': [
    {
      episode: 960,
      value: {
        title: { it: 'L’orfano e la pentola', en: 'The orphan and the pot' },
        body: {
          it: 'Un orfano della Capitale fiorita che vive di espedienti: paga una pentola piccola, poi dice che gli serviva quella grande e conta come resto del prezzo la piccola che restituisce. Quando [[kinemon|Kin’emon]] arriva con un cinghiale bianco da portare al boss dei Kurokoma per farci una fortuna, Denjiro gli dice di sbarazzarsene: i Kurokoma vogliono usarlo come esca per distruggere la famiglia di [[hyogoro|Hyogoro]]. Secondo un documento antico il genitore del cinghialino è un cinghiale bianco grande come una montagna, il dio della montagna, che secoli fa rase al suolo un’intera regione in una notte, e dovunque sia il suo piccolo, lui arriva alla carica. È già lì. Poi si fa avanti [[kozuki-oden|Kozuki Oden]] e chiede il cinghiale.',
          en: 'An orphan of the Flower Capital living on his wits, he pays for a small pot, says he needed the big one after all, and counts the small pot he hands back as the rest of the price. When [[kinemon|Kin’emon]] turns up with a white boar he means to take to the Kurokoma boss for a fortune, Denjiro tells him to get rid of it: the Kurokoma want it as a decoy to destroy the [[hyogoro|Hyogoro]] Family. An old document says the piglet’s parent is a white boar the size of a mountain, the mountain god, which once flattened a whole region in a night, and wherever its young is, it comes charging. It is already here. Then [[kozuki-oden|Kozuki Oden]] steps in and asks for the boar.',
        },
      },
    },
    {
      episode: 976,
      chapter: 974,
      value: {
        title: { it: 'L’uomo dietro Kyoshiro', en: 'The man behind Kyoshiro' },
        body: {
          it: 'Dopo la morte di [[kozuki-oden|Oden]], Denjiro si chiude in una capanna finché la rabbia non gli ha cambiato il volto fino a renderlo irriconoscibile. Ne esce come [[kyoshiro|Kyoshiro]], si fa una famiglia tutta sua, prende il posto di [[hyogoro|Hyogoro]] come boss della yakuza della capitale e diventa la guardia di [[kurozumi-orochi|Orochi]], mentre di notte, come il ladro Ushimitsu Kozo, svuota i magazzini e distribuisce il denaro nel quartiere di Ebisu. Quando alla sua porta si presenta una bambina affamata, la riconosce subito: è [[kozuki-hiyori|Hiyori]], scappata da [[kawamatsu|Kawamatsu]] perché lui non morisse di fame per lei. Le rivela di essere Denjiro dei Nove Foderi Rossi, giura di proteggerla, le dà il nome di [[komurasaki|Komurasaki]] e le fa portare sangue finto, per il giorno in cui Orochi dovrà crederla morta.',
          en: 'After [[kozuki-oden|Oden]]’s death Denjiro shuts himself in a cabin until rage has changed his face past recognising. He comes out as [[kyoshiro|Kyoshiro]], gathers a family of his own, takes [[hyogoro|Hyogoro]]’s place as the capital’s yakuza boss and becomes [[kurozumi-orochi|Orochi]]’s guard, while by night, as the thief Ushimitsu Kozo, he robs storehouses and hands the money out in Ebisu Town. When a starving girl turns up at his door, he knows her at once: [[kozuki-hiyori|Hiyori]], who ran from [[kawamatsu|Kawamatsu]] so that he would not starve for her. He tells her he is Denjiro of the Nine Red Scabbards, swears to protect her, names her [[komurasaki|Komurasaki]] and has her carry fake blood, for the day Orochi must believe her dead.',
        },
      },
    },
    {
      episode: 1076,
      chapter: 1049,
      value: {
        title: { it: 'L’ultima testa', en: 'The last head' },
        body: {
          it: 'Libero dal chiodo di kairoseki, a [[kurozumi-orochi|Orochi]] resta una sola testa di serpente, e vuole portarsi dietro [[kozuki-hiyori|Hiyori]]: berranno di nuovo insieme nella prossima vita, dice, e nessuno deve prendere alla leggera il rancore dei Kurozumi. Denjiro raggiunge il deposito del tesoro in tempo e gli taglia quell’ultima testa. Poi stringe Hiyori tra le braccia. Ha sopportato tanto, le dice, e per così tanto tempo. Per anni l’ha cresciuta nella capitale sotto un altro nome, e ha nascosto il proprio dietro un altro volto.',
          en: 'Freed of the seastone nail, [[kurozumi-orochi|Orochi]] has one serpent head left, and he means to take [[kozuki-hiyori|Hiyori]] with him: they will drink together again in the next life, he says, and nobody should take the Kurozumi grudge lightly. Denjiro reaches the treasure repository in time and cuts that last head off. Then he takes Hiyori in his arms. She has endured a great deal, he tells her, and for such a long time. For years he raised her in the capital under another name, and hid his own behind another face.',
        },
      },
    },
  ],
  'kozuki-sukiyaki': [
    {
      episode: 960,
      value: {
        title: { it: 'Un avviso di ripudio', en: 'A notice of disavowal' },
        body: {
          it: 'Nel castello dello shogun uno scrivano riferisce a Kozuki Sukiyaki, shogun del Paese di Wano, che suo figlio [[kozuki-oden|Oden]] ha fallito ancora una volta il tentativo di lasciare il paese ed è tornato vivo, poi gli legge l’intera vita di Oden: una balia scaraventata dall’altra parte della stanza prima del suo primo compleanno, un orso abbattuto con un masso a quattro anni, una bisca data alle fiamme, un fiume deviato verso la capitale che l’ha allagata, un harem in un tempio di montagna e la guerra che ne è seguita. Sukiyaki ne ha abbastanza. Non vuole commenti, soltanto una lettera da consegnare a suo figlio: un avviso di ripudio. Rompe ogni legame con lui.',
          en: 'In the shogun’s castle a scribe tells Kozuki Sukiyaki, shogun of Wano, that his son [[kozuki-oden|Oden]] has failed to leave the country yet again and come back alive, then reads out the whole of Oden’s life: a nanny thrown across the room before his first birthday, a bear felled with a boulder at four, a gambling parlour set on fire, a river turned towards the capital that flooded it, a harem at a mountain temple and the war it started. Sukiyaki has heard enough. He wants no commentary, only a letter delivered to his son: a notice of disavowal. He is breaking off all ties with him.',
        },
      },
    },
    {
      episode: 965,
      value: {
        title: { it: 'Il reggente dello shogun', en: 'The shogun’s proxy' },
        body: {
          it: 'Anni prima un uomo con il volto di [[kozuki-oden|Oden]] si presentò al castello e chiese a Sukiyaki di accogliere [[kurozumi-orochi|Orochi]], che lavorava sodo, sapeva preparare medicine ed era per lui come un fratello minore; Sukiyaki lo accolse. Non era Oden ma la vecchia che aveva trovato Orochi, che può prendere il volto di chiunque. Anni dopo lo shogun, gravemente malato, convoca i daimyo di ogni regione: sarà Oden, lontano per mare, a succedergli, e finché Oden non torna Orochi governerà al suo posto come reggente. I daimyo non possono opporsi alla decisione dello shogun. Poco tempo dopo, la notizia della morte di Sukiyaki si sparge per tutto il Paese di Wano.',
          en: 'Years before, a man with [[kozuki-oden|Oden]]’s face came to the castle and asked Sukiyaki to take in [[kurozumi-orochi|Orochi]], who worked hard, could prepare medicine and was like a little brother to him; Sukiyaki welcomed him. It was not Oden but the old woman who had found Orochi, who can wear anyone’s face. Years later the shogun, gravely ill, summons the daimyo of every region: Oden, away at sea, is to succeed him, and until Oden returns Orochi will rule in his place as proxy. The daimyo cannot refuse the shogun’s decision. Not long afterwards, news of Sukiyaki’s death spreads across Wano.',
        },
      },
    },
    {
      episode: 1080,
      chapter: 1053,
      value: {
        title: {
          it: 'La stanza segreta del tengu',
          en: 'The tengu’s secret room',
        },
        body: {
          it: 'Cercando il Poneglifo di Wano, [[nico-robin|Robin]] ne trova uno in una stanza nascosta piena di bambole kokeshi, e accanto [[tenguyama-hitetsu|Hitetsu]], lo spadaio con la maschera da tengu, ad aspettarla. È la sua stanza segreta per gli hobby, dice, e il posto dove è rimasto rinchiuso per anni. Poi le rivela chi è: Kozuki Sukiyaki, ex shogun del Paese di Wano, il padre di [[kozuki-oden|Oden]]. [[momonosuke|Momonosuke]] non lo sa, e non glielo dirà. È stato lui a lasciare il paese a [[kurozumi-orochi|Orochi]], e quando è uscito da quella stanza, vivo per miracolo, Oden era morto e Wano era cambiata. Ha pensato di aprirsi il ventre lì stesso, ma si è nascosto, per una missione che gli restava da compiere. Robin gli chiede di Pluton; è qui, conferma lui.',
          en: 'Searching Wano for its Poneglyph, [[nico-robin|Robin]] finds one in a hidden room lined with kokeshi dolls, and [[tenguyama-hitetsu|Hitetsu]], the swordsmith in the tengu mask, waiting beside it. It is his secret hobby room, he says, and the place where he was confined for years. Then he tells her who he is: Kozuki Sukiyaki, former shogun of Wano, [[kozuki-oden|Oden]]’s father. [[momonosuke|Momonosuke]] does not know, and will not be told. It was he who let [[kurozumi-orochi|Orochi]] take the country, and when he got out of that room, barely alive, Oden was dead and Wano was changed. He thought of cutting his stomach on the spot, but hid instead, for a mission still left to him. Robin asks about Pluton; it is here, he confirms.',
        },
      },
    },
  ],
  'shimotsuki-ushimaru': [
    {
      episode: 954,
      value: {
        title: { it: 'Il daimyo con la volpe', en: 'The daimyo with the fox' },
        body: {
          it: '[[kawamatsu|Kawamatsu]] racconta la storia di Ringo: come la vicina Hakumai, la regione del nord era governata dal clan Shimotsuki, famoso per la sua tempra, e il suo daimyo, Shimotsuki Ushimaru, si vedeva sempre in compagnia di una volpe. [[kaido|Kaido]] ha distrutto Ringo come ha distrutto le altre regioni. Anni dopo Kawamatsu ha ritrovato quella volpe, [[gyukimaru|Onimaru]], che da sola respingeva ancora i ladri di tombe alle Tombe Eterne, dove ogni morto riposa sotto la spada che ha portato fin dalla nascita. Sorvegliava la tomba del suo defunto padrone, e alla fine ha lasciato che Kawamatsu raccogliesse quelle spade per la battaglia che verrà.',
          en: '[[kawamatsu|Kawamatsu]] tells the story of Ringo: like neighbouring Hakumai, the northern region was governed by the Shimotsuki Clan, famous for their toughness, and its daimyo, Shimotsuki Ushimaru, was always seen in the company of a fox. [[kaido|Kaido]] destroyed Ringo as he destroyed the other regions. Years later Kawamatsu found that fox, [[gyukimaru|Onimaru]], still fighting off grave robbers alone at the Eternal Graves, where each of the dead lies under the sword they carried from birth. It was guarding its late master’s grave, and in the end it let Kawamatsu gather those swords for the battle to come.',
        },
      },
    },
    {
      episode: 1046,
      value: {
        title: { it: 'Lo stesso modo di tirare', en: 'The same swordplay' },
        body: {
          it: '[[kawamatsu|Kawamatsu]] e [[hyogoro|Hyogoro]] guardano [[roronoa-zoro|Zoro]] battersi accanto a [[sanji|Sanji]] contro [[king|King]] e [[queen|Queen]], con Enma in pugno, e Kawamatsu confessa che c’era un motivo se non ha fermato [[kozuki-hiyori|Hiyori]] quando gliel’ha data. Hyogoro lo ha capito da solo: quel pirata venuto da fuori è identico al daimyo di Ringo, Shimotsuki Ushimaru, da giovane. Kawamatsu aggiunge che la somiglianza arriva fino al modo di tirare di spada. Ushimaru discendeva dal leggendario samurai [[ryuma|Ryuma]] ed era un grande spadaccino; che sia stato proprio quello straniero a riportare Shusui a Wano sembra loro un segno del destino, e anche Ryuma, come lui, aveva un occhio solo.',
          en: '[[kawamatsu|Kawamatsu]] and [[hyogoro|Hyogoro]] watch [[roronoa-zoro|Zoro]] fight beside [[sanji|Sanji]] against [[king|King]] and [[queen|Queen]], Enma in his hand, and Kawamatsu admits there was a reason he did not stop [[kozuki-hiyori|Hiyori]] giving it to him. Hyogoro has seen it for himself: the pirate from abroad looks just like the daimyo of Ringo, Shimotsuki Ushimaru, in his youth. Kawamatsu adds that the likeness goes all the way down to his swordplay. Ushimaru was a descendant of the legendary samurai [[ryuma|Ryuma]], and a great swordsman; that this foreigner is the one who brought Shusui back to Wano feels to them like fate, and Ryuma, like him, had only one eye.',
        },
      },
    },
  ],
  'hatcha': [
    {
      episode: 987,
      value: {
        title: { it: 'Fuori controllo', en: 'Out of control' },
        body: {
          it: 'Dentro la fortezza i pirati evasi sono circondati, e [[queen|Queen]] dà ai suoi il permesso di uccidere [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]], [[eustass-kid|Kidd]] e [[killer|Killer]] invece di prenderli vivi. Allora arriva Hatcha, che rotea una mazza chiodata con tanta furia che i Pirati delle Cento Bestie intorno a lui gli urlano di fermarsi prima di colpire anche loro. Gli intrusi non capiscono che cosa sia: un gigante, ma molto più grande di un gigante. Una freccia esplosiva lo respinge, gli uomini di Kidd restano indietro a trattenerlo, e gli altri quattro corrono verso il castello.',
          en: 'Inside the fortress the escaped pirates are surrounded, and [[queen|Queen]] gives his men leave to kill [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]], [[eustass-kid|Kid]] and [[killer|Killer]] rather than take them alive. Then Hatcha wades in, swinging a spiked club so wildly that the Beasts Pirates around him scream at him to stop before he hurts them too. The intruders cannot tell what he is: a giant, but far bigger than a giant. An explosive arrow knocks him back, Kid’s men stay behind to hold him off, and the other four run for the castle.',
        },
      },
    },
    {
      episode: 1002,
      value: {
        title: { it: 'Un giocattolo gigante', en: 'A giant toy' },
        body: {
          it: 'Al banchetto, [[scratchmen-apoo|Apoo]] si ferma sopra i giganti ubriachi che l’alleanza ha steso: non è giusto, dice, prenderle da ubriachi, e loro dieci hanno distrutto parecchie città. Poi si rivolge a Hatcha, ormai sobrio, perché mostri che cosa succede quando un antico gigante perde davvero il controllo; qualcuno capisce che Apoo è il loro domatore. Ma Hatcha ha notato il robot gigante di [[franky|Franky]], il Generale Franky, e sembra averlo preso per un giocattolo. A Franky gridano di correre fuori dalla cupola prima che il gigante devasti tutto il piano, e lui scappa, con Hatcha che gli arranca dietro.',
          en: 'At the banquet, [[scratchmen-apoo|Apoo]] stands over the drunken giants the alliance has knocked down: it is not fair, he says, to be beaten while drunk, and the ten of them have destroyed a lot of towns. Then he turns to Hatcha, sober now, to show what happens when an ancient giant really goes out of control, and someone realises that Apoo is their tamer. But Hatcha has spotted [[franky|Franky]]’s giant robot, General Franky, and seems to take it for a toy. Franky is told to run straight out of the dome before the giant wrecks the whole floor, and he goes, with Hatcha lumbering after him.',
        },
      },
    },
    {
      episode: 1009,
      value: {
        title: { it: 'Un colpo solo', en: 'A single blow' },
        body: {
          it: 'Nella torre dove [[yamato|Yamato]] sta sfondando gli scudi della fanteria corazzata, [[sasaki|Sasaki]] si prepara ad affrontarlo di persona. Non ne ha il tempo: nella sala piombano [[franky|Franky]] e, dietro di lui, Hatcha, ancora all’inseguimento del suo robot. Yamato affronta il gigante e lo abbatte con un colpo solo. Poi scappa con [[shinobu|Shinobu]] e [[momonosuke|Momonosuke]], mentre Sasaki manda una squadra a inseguirli e la sua fanteria si prepara a combattere Franky. Hatcha resta a terra.',
          en: 'In the tower where [[yamato|Yamato]] is breaking through the shields of the armoured division, [[sasaki|Sasaki]] gets ready to fight him himself. He never gets the chance: [[franky|Franky]] bursts in, and behind him Hatcha, still chasing his robot. Yamato takes on the giant and brings him down with a single blow. Then he escapes with [[shinobu|Shinobu]] and [[momonosuke|Momonosuke]], while Sasaki sends a squad after them and his armoured division turns to fight Franky. Hatcha stays down.',
        },
      },
    },
  ],
  'fuga': [
    {
      episode: 1055,
      value: {
        title: { it: 'Tre giganti di riserva', en: 'Three giants in reserve' },
        body: {
          it: 'Mentre i Pirati delle Cento Bestie e i samurai si battono per tutta la fortezza, in una sala scavata nella roccia [[scratchmen-apoo|Apoo]] affronta [[x-drake|Drake]]: ha capito che Drake è una spia della Marina, e non gliene importa niente. Quando la battaglia sarà finita, dice, chiunque abbia vinto sarà malconcio e facile da schiacciare. Poi presenta i giganti uno per uno, Fuga fra loro, come la forza che gli resta, e propone a Drake di allearsi con loro e prendersi il bottino alla fine. Drake gli dà del vigliacco.',
          en: 'While the Beasts Pirates and the samurai fight their way through the fortress, [[scratchmen-apoo|Apoo]] confronts [[x-drake|Drake]] in a cave chamber: he has guessed that Drake is a Marine spy, and he does not care. When the battle is over, he says, whoever wins will be badly bruised and easy to crush. Then he names the giants one by one, Fuga among them, as the power he still has, and asks Drake to ally with them and snatch up the spoils at the end. Drake calls him a coward.',
        },
      },
    },
    {
      episode: 1059,
      value: {
        title: { it: 'Un letto di capelli', en: 'A bed of hair' },
        body: {
          it: '[[kazenbo|Kazenbo]], lo spettro di fiamme, scende bruciando attraverso il castello, e [[yamato|Yamato]] corre per arrivare prima di lui all’armeria. Quando [[scratchmen-apoo|Apoo]] gli va dietro, Fuga sfonda la parete della sala e li insegue tutti e due. [[nico-robin|Robin]] e [[brook|Brook]], saltati giù per sfuggire al fuoco, atterrano su qualcosa di morbido: i capelli di Fuga. Yamato lo saluta come un vecchio amico e, quando lo spettro cala su di loro, gli grida di scappare; poi gli chiede aiuto e se lo porta dietro verso le scale, finché Robin e Brook non saltano giù per andare per la loro strada.',
          en: '[[kazenbo|Kazenbo]], the flame specter, is burning its way down through the castle, and [[yamato|Yamato]] is running to reach the armory before it. When [[scratchmen-apoo|Apoo]] goes after him, Fuga bursts out of the chamber and chases them both. [[nico-robin|Robin]] and [[brook|Brook]], jumping to escape the fire, land on something soft: Fuga’s hair. Yamato greets him like an old friend and, when the specter comes down on them, shouts at him to run; then he asks for his help and takes him along, until Robin and Brook jump off to go their own way.',
        },
      },
    },
    {
      episode: 1063,
      value: {
        title: { it: 'Le porte dell’armeria', en: 'The armory doors' },
        body: {
          it: 'Se [[monkey-d-luffy|Rufy]] batte [[kaido|Kaido]], le nuvole che reggono Onigashima si dissolvono e l’isola cade sulla Capitale fiorita; intanto [[kazenbo|Kazenbo]] scende ancora verso gli esplosivi del sotterraneo. [[yamato|Yamato]] arriva alle sei porte dell’armeria e le trova sbarrate da una guardia gigante. Non ha il tempo di batterla, prenderle la chiave e tirare la leva, e allora lascia fare a Fuga. Fuga carica, le porte si aprono, e mentre lui tiene occupata la guardia Yamato lo ringrazia e corre dentro.',
          en: 'If [[monkey-d-luffy|Luffy]] beats [[kaido|Kaido]], the clouds holding Onigashima up will vanish and the island will crash onto the Flower Capital; meanwhile [[kazenbo|Kazenbo]] is still descending towards the explosives in the basement. [[yamato|Yamato]] reaches the six doors to the armory and finds them blocked by a giant guard. He has no time to beat him, take the key and pull the lever, so he leaves it to Fuga. Fuga charges, the doors open, and while he keeps the guard busy Yamato thanks him and runs on inside.',
        },
      },
    },
  ],
  'kazenbo': [
    {
      episode: 1055,
      value: {
        title: { it: 'Il bis', en: 'The encore' },
        body: {
          it: '[[kanjuro|Kanjuro]] respira appena quando [[kurozumi-orochi|Orochi]] lo raggiunge e gli fa i complimenti per lo spettacolo. I loro antenati, dice Orochi, aspettano un bis grandioso: che Kanjuro disegni il rancore ardente del clan Kurozumi e lo lasci sfilare per il castello, finché non scenda nell’abisso e il fondo dove si ferma diventi la loro tomba. Kanjuro risponde che gli mostrerà il suo ultimo spettacolo, e il nome che grida è Kazenbo. Si leva uno spettro gigantesco di fiamme che attraversa i muri, e per la fortezza corre la voce che il castello brucia.',
          en: '[[kanjuro|Kanjuro]] is barely breathing when [[kurozumi-orochi|Orochi]] reaches him and praises his performance. Their ancestors, Orochi says, are waiting for a spectacular encore: let Kanjuro draw the Kurozumi Clan’s burning grudge and send it parading through the castle, until it walks into the abyss and the bottom where it ends becomes their graveyard. Kanjuro answers that he will show him his own final performance, and the name he cries out is Kazenbo. A giant specter of flame rises and moves through the walls, and word spreads through the fortress that the castle is on fire.',
        },
      },
    },
    {
      episode: 1059,
      value: {
        title: { it: 'Nell’abisso', en: 'Into the abyss' },
        body: {
          it: 'Nell’abisso, nell’abisso, ripete Kazenbo mentre scende bruciando attraverso il castello, e pirati e samurai saltano giù o scappano per non finire arsi vivi. Passa dritto attraverso gli agenti che danno la caccia a [[nico-robin|Robin]]. Nel deposito del tesoro [[kurozumi-orochi|Orochi]] ascolta e gongola: la stirpe dei Kozuki finirà. Poi la fortezza scopre dove sta andando lo spettro: all’armeria del sotterraneo, dove gli esplosivi ammassati prenderebbero fuoco al suo arrivo.',
          en: 'Into the abyss, into the abyss, Kazenbo chants as it burns its way down through the castle, and pirates and samurai alike jump or run to keep from burning to death. It passes straight through the agents hunting [[nico-robin|Robin]]. In the treasure repository [[kurozumi-orochi|Orochi]] listens and gloats that the Kozuki bloodline will end. Then the fortress learns where the specter is heading: to the armory in the basement, where the stockpiled explosives would go up the moment it reached them.',
        },
      },
    },
    {
      episode: 1067,
      value: {
        title: { it: 'Le bombe ghiacciate', en: 'The frozen bombs' },
        body: {
          it: 'Kazenbo raggiunge l’armeria nello stesso momento di [[yamato|Yamato]], che congela l’intera sala, esplosivi compresi, prima che le fiamme li tocchino. Yamato colpisce lo spettro e gli intima di fermarsi; lo spettro invoca [[kurozumi-orochi|Orochi]] e avvolge Yamato nel fuoco. Poi [[charlotte-linlin|Big Mom]] piomba dal soffitto e afferra una delle bombe ghiacciate, che le esplode in mano. Yamato ripara le altre dallo scoppio, e l’esplosione fa a pezzi quasi tutto Kazenbo. Quello che ne resta si allontana, di nuovo verso il suo padrone.',
          en: 'Kazenbo reaches the armory at the same moment as [[yamato|Yamato]], who freezes the whole room, explosives and all, before the flames can touch them. Yamato strikes the specter and warns it to stop; it calls out to [[kurozumi-orochi|Orochi]] and engulfs Yamato in fire. Then [[charlotte-linlin|Big Mom]] comes crashing through the ceiling and grabs one of the frozen bombs, and it explodes in her hand. Yamato shields the rest from the blast, and the explosion tears most of Kazenbo apart. What is left of it drifts away, back towards its master.',
        },
      },
    },
    {
      episode: 1071,
      value: {
        title: { it: 'Non da me', en: 'Not to me' },
        body: {
          it: 'Bloccato sotto le macerie del deposito del tesoro, [[kurozumi-orochi|Orochi]] supplica [[kozuki-hiyori|Hiyori]] di liberarlo, e lei rifiuta. Allora dal pavimento sale una piccola fiammella, tutto ciò che resta di Kazenbo: ha fallito, dice, è finito, e Orochi le chiede se sia [[kanjuro|Kanjuro]]. Felice, Orochi le offre un nuovo palcoscenico e le ordina di bruciare viva Hiyori. Lo spettro invece si volta e va dritto verso di lui. Non da me, urla Orochi, e il fuoco lo avvolge.',
          en: 'Pinned under the rubble of the treasure repository, [[kurozumi-orochi|Orochi]] begs [[kozuki-hiyori|Hiyori]] to set him free, and she refuses. Then a small wisp of flame rises through the floor, all that is left of Kazenbo: it has failed, it says, it is finished, and Orochi asks whether it is [[kanjuro|Kanjuro]]. Delighted, he offers it a new stage and orders it to burn Hiyori alive. The specter turns instead and comes straight at him. Not to me, Orochi screams, and the fire takes hold of him.',
        },
      },
    },
  ],
  'shimotsuki-kozaburo': [
    {
      episode: 1060,
      value: {
        title: { it: 'Il vecchio della riva', en: 'The old man by the shore' },
        body: {
          it: 'A Onigashima [[king|King]] tiene [[roronoa-zoro|Zoro]] alle strette, ed Enma continua a succhiargli le forze. Mentre precipita nel castello, Zoro si chiede come una spada di Wano sia finita nel East Blue, e ricorda il vecchio in riva al mare del suo villaggio, quello che gli insegnò la parola Sunacchi e di cui non seppe mai il nome. Quel vecchio gli regalò due spade senza filo per allenarsi e gli disse che ogni spada ha un carattere da domare, e che la più bella che avesse forgiato, da giovane, l’aveva chiamata come il grande re degli inferi: Enma. Il giorno in cui morì, Zoro scoprì che era il nonno di [[kuina|Kuina]]. Ora, ripensando alle parole di [[tenguyama-hitetsu|Hitetsu]], capisce: Wado Ichimonji ed Enma vengono dalla stessa mano, quella del leggendario forgiatore Shimotsuki Kozaburo.',
          en: 'On Onigashima [[king|King]] has [[roronoa-zoro|Zoro]] cornered, and Enma keeps draining him. Falling through the castle, Zoro wonders how a sword of Wano ended up in the East Blue, and remembers the old man by the sea in his village, who taught him the word Sunacchi and whose name he never learned. That old man gave him two blunt swords to practise with and told him that every sword has a personality to be tamed, and that the finest he ever made, in his youth, he named after the great king of hell: Enma. On the day he died, Zoro learned he was [[kuina|Kuina]]’s grandfather. Now, remembering [[tenguyama-hitetsu|Hitetsu]]’s words, he understands: Wado Ichimonji and Enma came from the same hand, the legendary swordsmith Shimotsuki Kozaburo.',
        },
      },
    },
  ],
  'yamato': [
    {
      episode: 990,
      chapter: 983,
      value: {
        title: { it: 'Aspettando Rufy', en: 'Waiting for Luffy' },
        body: {
          it: 'Nella fortezza di Kaido, [[monkey-d-luffy|Rufy]] sta combattendo contro [[ulti|Ulti]] e [[page-one|Page One]], che si sono trasformati entrambi in dinosauri. Ulti sta per sferrare un’altra testata quando un nuovo arrivato mascherato la mette fuori combattimento con la stessa mossa con cui [[kaido|Kaido]] aveva abbattuto Rufy. I Pirati delle Cento Bestie lo riconoscono e si affannano per catturarlo e portarlo a Kaido. Lui chiede a Rufy se è chi pensa che sia, lo afferra e scappa. Promette che non gli farà del male, e Rufy gli crede. Dice che lo stava aspettando, e si presenta: è Yamato, il figlio di Kaido.',
          en: 'In Kaido’s keep, [[monkey-d-luffy|Luffy]] is fighting [[ulti|Ulti]] and [[page-one|Page One]], who have both turned into dinosaurs. Ulti is about to land another headbutt when a masked newcomer knocks her out with the same move [[kaido|Kaido]] once used to bring Luffy down. The Beasts Pirates know him and scramble to catch him for Kaido. He asks Luffy if he is who he thinks he is, grabs him and runs. He promises he will not hurt him, and Luffy believes him. He says he has been waiting for Luffy, and introduces himself: he is Yamato, Kaido’s son.',
        },
      },
    },
  ],
  'whos-who': [
    {
      episode: 982,
      chapter: 980,
      value: {
        title: {
          it: 'I sei che non hanno risposto',
          en: 'Six who did not answer',
        },
        body: {
          it: 'A Onigashima i Pirati delle Cento Bestie si radunano per il concerto di [[queen|Queen]], che chiama uno dopo l’altro tutti i gradi della ciurma. Sei ufficiali non rispondono: i Tobiroppo, che guardano da un posto tutto loro. [[ulti|Ulti]] dice che Queen farebbe meglio a morire per averli chiamati buffoni, e comincia a litigare con [[page-one|Page One]]. Who’s Who, un uomo alto con una maschera rossa con le corna, chiede chi prenderebbe il posto di Queen se morisse; [[black-maria|Black Maria]] chiede a [[x-drake|X Drake]] se toccherebbe a lui. Quando Ulti e Page One ricominciano a urlarsi contro, Who’s Who dice a tutti e due di stare zitti. Drake chiede perché siano stati convocati tutti e sei, e [[sasaki|Sasaki]] risponde che è un ordine di [[kaido|Kaido]].',
          en: 'On Onigashima the Beasts Pirates gather for [[queen|Queen]]’s concert, and he calls on each rank of the crew in turn. Six officers do not answer: the Tobiroppo, watching from a place of their own. [[ulti|Ulti]] says Queen would be better off dead for calling them jokers, and starts arguing with [[page-one|Page One]]. Who’s-Who, a tall man in a red horned mask, asks who would replace Queen if he died; [[black-maria|Black Maria]] asks [[x-drake|X Drake]] if it would be him. When Ulti and Page One start shouting at each other again, Who’s-Who tells them both to be quiet. Drake asks why all six have been called together, and [[sasaki|Sasaki]] says it is an order from [[kaido|Kaido]].',
        },
      },
    },
  ],
  'tama': [
    {
      episode: 893,
      chapter: 911,
      value: {
        title: { it: 'Una bambina in un sacco', en: 'A girl in a sack' },
        body: {
          it: 'Uomini dei Pirati delle Cento Bestie attraversano il bosco di Kuri con una bambina legata in un sacco: davanti a loro ha nominato i Kozuki. Sulla spiaggia trovano [[monkey-d-luffy|Rufy]], che abbatte chi gli punta contro il fucile. La bambina esce dal sacco e colpisce in testa il suo rapitore, poi si arrende subito a Rufy. Lui le dice che non le farà del male. Lei si stacca un pezzo di guancia, che diventa un dango, e il babbuino gigante che combatteva per i pirati lo mangia e diventa docile. Rufy le chiede dove si trova. Nel Paese di Wano, risponde O-Tama: questa è Kuri.',
          en: 'Men of the Beasts Pirates ride through the forest of Kuri with a girl tied up in a sack: she spoke the name of the Kozuki family to them. On the beach they find [[monkey-d-luffy|Luffy]], who brings down the one aiming a gun at him. The girl gets out of the sack and hits her captor over the head, then surrenders to Luffy on the spot. He tells her he will not hurt her. She pulls a piece off her cheek, it turns into a dango, and the giant baboon that was fighting for the pirates eats it and turns docile. Luffy asks where he is. Wano Country, Tama tells him: this is Kuri.',
        },
      },
    },
    {
      episode: 894,
      chapter: 912,
      value: {
        title: { it: 'Il riso del compleanno', en: 'Birthday rice' },
        body: {
          it: 'O-Tama aiuta [[monkey-d-luffy|Rufy]] a nascondere la Sunny, lo porta alla sua capanna sulla montagna e gli dà tutto il suo riso: si allena per diventare una kunoichi, dice. Lui lo mangia tutto. Poi entra il suo maestro, mascherato e furioso: quel riso era per il compleanno di O-Tama. Lei ha bevuto l’acqua del fiume per riempirsi lo stomaco, e crolla. I fiumi di Kuri sono avvelenati dagli scarichi delle fabbriche di [[kaido|Kaido]]. O-Tama aspetta qui un pirata che ha promesso di tornare: [[portgas-d-ace|Ace]]. Rufy le dice che Ace è morto.',
          en: 'Tama helps [[monkey-d-luffy|Luffy]] hide the Sunny, takes him to her hut on the mountain and gives him all her rice: she is training to be a kunoichi, she says. He eats the lot. Then her master comes in, masked and furious: that rice was for her birthday. Tama has been drinking river water to fill her stomach, and she collapses. The rivers of Kuri are poisoned by the waste from [[kaido|Kaido]]’s factories. She has been waiting here for a pirate who promised to come back: [[portgas-d-ace|Ace]]. Luffy tells her Ace is dead.',
        },
      },
    },
    {
      episode: 900,
      chapter: 914,
      value: {
        title: { it: 'Rapita', en: 'Snatched' },
        body: {
          it: 'Alla casa da tè di [[tsurujo|O-Tsuru]] O-Tama non vuole toccare la ciotola di zuppa di fagioli rossi che O-Tsuru le porta: non può pagarla, e nemmeno le cure. Quando finalmente mangia, dice che è il giorno più bello della sua vita, e si addormenta. Mentre [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]] affrontano un Gifter, un secondo Gifter, velocissimo sulle sue zampe di gazzella, afferra la bambina addormentata e scappa via con lei.',
          en: 'At [[tsurujo|Tsuru]]’s tea house Tama will not touch the bowl of red bean soup Tsuru brings her: she cannot pay for it, nor for her treatment. When at last she eats, she says it is the best day of her life, and falls asleep. While [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]] take on a Gifter, a second Gifter, quick on gazelle legs, snatches the sleeping girl and runs off with her.',
        },
      },
    },
    {
      episode: 905,
      chapter: 917,
      value: {
        title: { it: 'Nelle fauci del leone', en: 'In the lion’s jaws' },
        body: {
          it: 'A Bakura [[monkey-d-luffy|Rufy]] scaraventa [[urashima|Urashima]] fuori dal ring, dritto contro la casa di [[holdem|Holdem]]. Holdem sale su un tetto con O-Tama stretta tra le fauci del leone che ha sulla pancia. Crede che Rufy, [[roronoa-zoro|Zoro]] e [[kiku|Kiku]] lavorino per un ladro di nome Shutenmaru, e se qualcuno si muove il leone la stritolerà. Poi Rufy balza in alto, colpisce il leone sul muso e ha già O-Tama tra le braccia prima che possa morderla. Vede la sua guancia ferita, lì dove Holdem ha cercato di strapparle il cibo, e lo colpisce con un Red Hawk.',
          en: 'In Bakura Town [[monkey-d-luffy|Luffy]] sends [[urashima|Urashima]] flying out of the sumo ring and into [[holdem|Holdem]]’s house. Holdem climbs onto a rooftop with Tama held in the jaws of the lion on his belly. He thinks Luffy, [[roronoa-zoro|Zoro]] and [[kiku|Kiku]] work for a thief called Shutenmaru, and if anyone moves, the lion will crush her. Then Luffy leaps up, strikes the lion on the nose and has Tama in his arms before it can bite. He sees her wounded cheek, where Holdem tried to tear food out of it, and hits him with a Red Hawk.',
        },
      },
    },
    {
      episode: 908,
      chapter: 918,
      value: {
        title: {
          it: 'Un carro di cibo per Okobore',
          en: 'A cartload for Okobore',
        },
        body: {
          it: 'In fuga da Bakura con O-Tama, [[monkey-d-luffy|Rufy]] salta in groppa a [[speed|Speed]], scambiandola per un cavallo. O-Tama le dà da mangiare un pezzo della sua guancia, e Speed, che era pronta a combatterli, diventa docile e li porta via. Il carro di cibo che [[roronoa-zoro|Zoro]] ha preso in città arriva a Okobore, e la gente che moriva di fame mangia. Quando tre Gifter cercano di fermarli, Rufy li schiaccia sotto un’enorme tinozza d’acqua. Lo fa per ripagare O-Tama del cibo che gli ha dato. Rufy le ricorda [[portgas-d-ace|Ace]].',
          en: 'Running from Bakura Town with Tama, [[monkey-d-luffy|Luffy]] jumps onto [[speed|Speed]]’s back, taking her for a horse. Tama feeds her a piece of her cheek, and Speed, who was ready to fight them, turns tame and carries them away. The cart of food [[roronoa-zoro|Zoro]] took from the town rolls into Okobore, and the starving people there eat. When three Gifters try to stop them, Luffy flattens them under a huge tub of water. He does it to repay Tama for the food she gave him. Luffy reminds Tama of [[portgas-d-ace|Ace]].',
        },
      },
    },
    {
      episode: 914,
      chapter: 923,
      value: {
        title: { it: 'Il colpo di Kaido', en: 'Kaido’s blow' },
        body: {
          it: '[[speed|Speed]] stava riportando O-Tama a casa quando [[kaido|Kaido]] le ha trovate, e le ha colpite entrambe. [[monkey-d-luffy|Rufy]] trova Speed gravemente ferita, sente che cosa è successo e teme per la vita di O-Tama. Allora si scaglia contro Kaido e lo tempesta di pugni giganti.',
          en: '[[speed|Speed]] was taking Tama home when [[kaido|Kaido]] found them, and he struck them both down. [[monkey-d-luffy|Luffy]] finds Speed badly wounded, hears what happened and fears for Tama’s life. Then he goes after Kaido and pounds him with a storm of giant fists.',
        },
      },
    },
    {
      episode: 944,
      chapter: 945,
      value: {
        title: { it: 'Verso Udon', en: 'To Udon' },
        body: {
          it: 'A Okobore O-Tama insiste per portare a Udon, dove è rinchiuso [[monkey-d-luffy|Rufy]], [[charlotte-linlin|Big Mom]], che ha perso la memoria, e [[tony-tony-chopper|Chopper]] alla fine accetta. A Udon Big Mom, in cerca di zuppa di fagioli rossi, sfonda tutti e tre i cancelli della prigione. Chiama O-Tama perché venga a mangiarne con lei, mentre [[kiku|Kiku]] e Chopper si infilano dentro dietro di lei.',
          en: 'In Okobore Town Tama insists on taking [[charlotte-linlin|Big Mom]], who has lost her memory, to Udon, where [[monkey-d-luffy|Luffy]] is held, and [[tony-tony-chopper|Chopper]] reluctantly agrees. At Udon Big Mom, craving red bean soup, breaks through all three gates of the prison. She calls Tama to come and eat with her, while [[kiku|Kiku]] and Chopper slip inside after her.',
        },
      },
    },
    SAY_IT,
    FOR_HER_BROTHER,
    LIVE_FLOOR,
    {
      episode: 1078,
      chapter: 1051,
      value: {
        title: { it: 'Una madre', en: 'A mother' },
        body: {
          it: 'Dopo la battaglia [[momonosuke|Momonosuke]] parla a tutto il Paese di Wano. Mentre lo ascolta, O-Tama ricorda i suoi genitori, morti quando era piccola, e [[tenguyama-hitetsu|Hitetsu]], che l’ha accolta e le ha detto che i guerrieri dei Kozuki sarebbero tornati. Quella promessa le ha dato la forza di andare avanti. [[speed|Speed]] vuole restare al suo fianco, e O-Tama le chiede di non essere la sua serva ma sua madre. Speed accetta.',
          en: 'After the battle [[momonosuke|Momonosuke]] speaks to the whole of Wano. As she listens, Tama remembers her parents, who died when she was small, and [[tenguyama-hitetsu|Hitetsu]], who took her in and told her the Kozuki family’s warriors would return. That promise gave her the strength to keep going. [[speed|Speed]] wants to stay at her side, and Tama asks her to be not her servant but her mother. Speed agrees.',
        },
      },
    },
    {
      episode: 1083,
      chapter: 1056,
      value: {
        title: {
          it: 'L’allieva della kunoichi',
          en: 'The kunoichi’s apprentice',
        },
        body: {
          it: 'Nel castello della Capitale fiorita [[shinobu|Shinobu]], di nuovo giovane, si presenta con O-Tama al suo fianco: la bambina è diventata la sua allieva kunoichi. O-Tama chiede a [[monkey-d-luffy|Rufy]] se può entrare nella sua ciurma, e lui le risponde di sì, quando avrà imparato il ninjutsu.',
          en: 'In the castle of the Flower Capital, [[shinobu|Shinobu]], young again, steps in with Tama at her side: the girl has become her kunoichi apprentice. Tama asks [[monkey-d-luffy|Luffy]] if she can join his crew, and he says yes, once she has mastered ninjutsu.',
        },
      },
    },
  ],
  'kiku': [
    {
      episode: 899,
      chapter: 914,
      value: {
        title: { it: 'Alla casa da tè', en: 'At the tea house' },
        body: {
          it: 'Kiku serve alla casa da tè di [[tsurujo|O-Tsuru]] a Okobore, e un lottatore di sumo è venuto a importunarla. La faccenda finisce quando O-Tsuru torna con dei nuovi compagni: [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e [[tama|O-Tama]], che sta male per il veleno del fiume, portati da un grande cane. O-Tsuru li ha condotti fin qui per un’erba con cui curarla.',
          en: 'Kiku serves at [[tsurujo|Tsuru]]’s tea house in Okobore, and a sumo wrestler has come to pester her. It ends when Tsuru comes back with new companions: [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and [[tama|Tama]], sick from the river’s poison, carried by a great dog. Tsuru has brought them here for a herb to treat her.',
        },
      },
    },
    {
      episode: 904,
      chapter: 916,
      value: {
        title: { it: 'A Bakura', en: 'In Bakura' },
        body: {
          it: 'A Bakura [[urashima|Urashima]] fa portare Kiku sul ring di sumo per farne sua moglie, e lei gli taglia la crocchia con un colpo solo. Furioso, lui le si scaglia contro, ma [[monkey-d-luffy|Rufy]] gli si para davanti e lo sbatte fuori dal ring. Allora tutta la folla si rivolta contro di loro, e Kiku combatte al fianco di Rufy e [[roronoa-zoro|Zoro]].',
          en: 'In Bakura Town [[urashima|Urashima]] has Kiku carried into the sumo ring to make her his wife, and she cuts off his topknot with one stroke. Enraged, he comes at her, but [[monkey-d-luffy|Luffy]] stands in his way and knocks him out of the ring. Then the whole crowd turns on them, and Kiku fights at the side of Luffy and [[roronoa-zoro|Zoro]].',
        },
      },
    },
    {
      episode: 909,
      chapter: 919,
      value: {
        title: { it: 'Una samurai', en: 'A samurai' },
        body: {
          it: 'Quando un Gifter rapisce [[tama|O-Tama]] dalla casa da tè, Kiku afferra una spada e lo insegue in groppa al grande cane della bambina. Tira fuori un taccuino e spiega a [[monkey-d-luffy|Rufy]] e a [[roronoa-zoro|Zoro]] che cosa li aspetta a Bakura, la città vicina dove comandano i Pirati delle Cento Bestie. Chi è lei? Una samurai, risponde. Salvata O-Tama, segue i due su una montagna di Kuri, fino alle rovine di un castello. Lì corre tra le braccia di [[kinemon|Kin’emon]]. È una dei suoi compagni di vent’anni fa.',
          en: 'When a Gifter snatches [[tama|Tama]] from the tea house, Kiku grabs a sword and rides after him on the girl’s great dog. She takes out a notebook and tells [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]] what waits for them in Bakura, the town next door that the Beasts Pirates hold. Who is she? A samurai, she says. Once Tama is safe, she follows the two up a mountain in Kuri, to the ruins of a castle. There she runs into the arms of [[kinemon|Kin’emon]]. She is one of his companions from twenty years ago.',
        },
      },
    },
    {
      episode: 948,
      chapter: 948,
      value: {
        title: { it: 'La maschera', en: 'The mask' },
        body: {
          it: 'Nella miniera-prigione di Udon [[raizo|Raizo]] libera [[kawamatsu|Kawamatsu]], e [[hyogoro|Hyogoro]] dice a Kiku e a Raizo di mostrare ai prigionieri chi sono davvero: solo così li conquisteranno. Kiku indossa la sua maschera. I prigionieri la riconoscono subito: è Kikunojo, una dei Nove Foderi Rossi di vent’anni fa. [[tony-tony-chopper|Chopper]] resta sbalordito nello scoprire che è un uomo. Kiku risponde che nel cuore è una donna.',
          en: 'In the prison mine of Udon [[raizo|Raizo]] frees [[kawamatsu|Kawamatsu]], and [[hyogoro|Hyogoro]] tells Kiku and Raizo to show the prisoners who they really are: nothing else will win them over. Kiku puts on her mask. The prisoners know her at once: Kikunojo, one of the Nine Red Scabbards of twenty years ago. [[tony-tony-chopper|Chopper]] is stunned to learn that she is a man. Kiku answers that at heart she is a woman.',
        },
      },
    },
    {
      episode: 994,
      chapter: 985,
      value: {
        title: { it: 'All’ingresso posteriore', en: 'At the rear entrance' },
        body: {
          it: 'Su Onigashima Kiku ritrova [[izo|Izo]], il fratello che non vedeva da vent’anni, e piange di gioia. All’ingresso posteriore [[kanjuro|Kanjuro]] sbarra la strada ai samurai con i suoi disegni e racconta che [[momonosuke|Momonosuke]] è stato picchiato fino a perdere i sensi e verrà giustiziato al banchetto. Kiku lo affronta da sola. Poco dopo è in ginocchio a piangere, la spada che gocciola sangue.',
          en: 'On Onigashima Kiku meets [[izo|Izo]] again, the brother she has not seen in twenty years, and weeps for joy. At the rear entrance [[kanjuro|Kanjuro]] blocks the samurai’s way with his drawings, and tells them [[momonosuke|Momonosuke]] has been beaten senseless and will be executed at the banquet. Kiku faces him alone. Soon afterwards she is on her knees in tears, her sword dripping blood.',
        },
      },
    },
    LEFT_ARM,
    ODEN_FACE,
  ],
  'hyogoro': [
    {
      episode: 931,
      chapter: 935,
      value: {
        title: { it: 'Il vecchio Hyo', en: 'Old Hyo' },
        body: {
          it: 'Nella miniera-prigione di Udon le guardie picchiano un vecchio prigioniero che chiamano Hyo: ha usato più buoni pasto di quanti potesse guadagnarne. Non dice chi glieli ha dati, perché quell’uomo gli ha ricordato i tempi in cui Wano era piena di gente d’onore. [[monkey-d-luffy|Rufy]], che glieli ha dati, prende a calci in faccia [[daifugo|Daifugo]] e lo libera. Quando arriva [[queen|Queen]], Rufy rifiuta di unirsi ai Pirati delle Cento Bestie in cambio della grazia. Queen riconosce il vecchio: è Hyogoro del Fiore. Vent’anni fa, si ricorda nella capitale, era il più rispettato dei capi yakuza, e chi lo crede morto dice che i Kurozumi lo hanno ucciso perché si era rifiutato di servirli.',
          en: 'In the prison mine of Udon the guards beat an old prisoner they call Hyo: he has used more meal tickets than he could ever earn. He will not say who gave them to him, because the man reminded him of the days when Wano was full of honourable people. [[monkey-d-luffy|Luffy]], who gave them, kicks [[daifugo|Daifugo]] in the face and frees him. When [[queen|Queen]] arrives, Luffy refuses to join the Beasts Pirates in exchange for a pardon. Queen knows the old man: he is Hyogoro of the Flower. Twenty years ago, the capital remembers, he was the most respected of its yakuza bosses, and those who think him dead say the Kurozumi killed him for refusing to serve them.',
        },
      },
    },
    {
      episode: 937,
      chapter: 940,
      value: {
        title: { it: 'Far scorrere l’Haki', en: 'Letting haki flow' },
        body: {
          it: 'Nel ring del Sumo Inferno [[monkey-d-luffy|Rufy]] combatte al fianco di Hyogoro e cerca di colpire gli avversari senza toccarli. Hyogoro conosce quella forza: da sempre i samurai la usano sulle loro spade, e abbatte [[alpacaman|Alpacaman]] senza sfiorarlo. Dice a Rufy di far scorrere tutto il suo Haki fino al pugno, e combattono fino al calare della notte. Poi [[raizo|Raizo]] si intrufola nel ring e gli racconta che gli uomini dei Kozuki sono tornati. Al colmo della gioia, Hyogoro offre il suo aiuto. Quasi tutti i prigionieri della miniera, dice, sono qui per essersi ribellati a [[kurozumi-orochi|Orochi]]: potrebbero diventare tutti alleati.',
          en: 'In the ring of the Sumo Inferno [[monkey-d-luffy|Luffy]] fights beside Hyogoro, trying to strike his opponents without touching them. Hyogoro knows that strength: samurai have always used it on their swords, and he fells [[alpacaman|Alpacaman]] without laying a hand on him. He tells Luffy to let all his haki flow to his fist, and they fight on until nightfall. Then [[raizo|Raizo]] slips into the ring and tells him the Kozuki family’s men have come back. Overjoyed, Hyogoro offers his help. Most of the prisoners in the mine, he says, are here for rebelling against [[kurozumi-orochi|Orochi]]: they could all become allies.',
        },
      },
    },
    {
      episode: 949,
      chapter: 949,
      value: {
        title: { it: 'Udon cade', en: 'Udon falls' },
        body: {
          it: 'Le guardie di Udon sparano sui prigionieri proiettili carichi di un virus che brucia il corpo e si trasmette al tatto, e i contagiati si rivoltano contro il gruppo di [[monkey-d-luffy|Rufy]]: senza la loro ribellione non sarebbe successo niente. Allora Rufy abbraccia i malati e prende il virus su di sé. Ha fatto una promessa, dice: un Paese di Wano dove nessuno patisca più la fame. Ognuno scelga da che parte stare. Quando [[babanuki|Babanuki]] salta in aria con la sua stessa granata, i prigionieri insorgono e travolgono [[daifugo|Daifugo]]. Udon è loro.',
          en: 'Udon’s guards fire bullets into the prisoners carrying a virus that burns the body and spreads at a touch, and the infected turn on [[monkey-d-luffy|Luffy]]’s group: none of this would have happened without their rebellion. So Luffy wraps his arms around the sick and takes the virus on himself. He has made a promise, he says: a Wano where nobody goes hungry again. Each of them must choose a side. When [[babanuki|Babanuki]] is blown up by his own shell, the prisoners rise and overwhelm [[daifugo|Daifugo]]. Udon is theirs.',
        },
      },
    },
    BATTLE_OF_UDON,
    {
      episode: 1023,
      chapter: 1007,
      value: {
        title: { it: 'Con le ultime forze', en: 'With his last strength' },
        body: {
          it: 'Su Onigashima il virus Ice Oni di [[queen|Queen]] colpisce anche Hyogoro. Con le ultime forze che gli restano respinge i ninja di [[kurozumi-orochi|Orochi]] e le sue guardie, poi ordina a uno dei suoi uomini di ucciderlo, prima che il virus lo trasformi e lo metta contro gli amici. [[tony-tony-chopper|Chopper]] ferma la lama: ha preparato la cura, e Hyogoro è salvo.',
          en: 'On Onigashima [[queen|Queen]]’s Ice Oni virus strikes Hyogoro too. With the last of his strength he beats back [[kurozumi-orochi|Orochi]]’s ninja and his guards, then orders one of his men to kill him before the virus can turn him against his friends. [[tony-tony-chopper|Chopper]] stops the blade: he has made the cure, and Hyogoro is saved.',
        },
      },
    },
  ],
  'kozuki-oden': [
    {
      episode: 960,
      chapter: 960,
      value: {
        title: {
          it: 'Il flagello della capitale',
          en: 'The terror of the capital',
        },
        body: {
          it: 'Decenni fa Oden, il diciottenne erede dello shogun, è il terrore della Capitale fiorita. Combina guai fin da bambino, e una volta si è portato via così tante donne della città che i samurai che le amavano gli hanno fatto guerra. Intanto [[kinemon|Kin’emon]] ha rubato un cucciolo di cinghiale bianco, e [[denjiro|Denjiro]] ha imbrogliato un mercante per avere una pentola più grande. Il genitore del cucciolo, un cinghiale grande come una montagna, sta devastando la capitale per ritrovarlo. Oden sente i due ragazzi parlarne e chiede loro di dargli il cucciolo.',
          en: 'Decades ago Oden, the shogun’s eighteen-year-old heir, is the terror of the Flower Capital. He has caused trouble since he was a child, and once he carried off so many of the city’s women that the samurai who loved them have gone to war against him. Meanwhile [[kinemon|Kin’emon]] has stolen a white boar cub, and [[denjiro|Denjiro]] has swindled a merchant out of a bigger pot. The cub’s parent, a boar the size of a mountain, is tearing the capital apart looking for it. Oden overhears the two young men and asks them to give him the cub.',
        },
      },
    },
    MOUNTAIN_GOD,
    {
      episode: 962,
      chapter: 962,
      value: {
        title: { it: 'Il daimyo di Kuri', en: 'Daimyo of Kuri' },
        body: {
          it: 'Oden gira il Paese di Wano e raccoglie seguaci: la giovane [[kiku|Kikunojo]] e suo fratello, [[kanjuro|Kanjuro]], [[raizo|Raizo]]. A Kuri, la terra senza legge, sconfigge il bandito più temuto, [[ashura-doji|Ashura Doji]], e lo prende con sé. Insieme ai suoi seguaci rimette in riga i criminali e costruisce città dove non c’era niente, e Kuri diventa una regione di Wano con Oden come primo daimyo. Suo padre lo riaccoglie come figlio, e Oden fa dei suoi seguaci i suoi vassalli.',
          en: 'Oden wanders Wano and gathers followers: young [[kiku|Kikunojo]] and her brother, [[kanjuro|Kanjuro]], [[raizo|Raizo]]. In Kuri, the lawless land, he defeats its most feared bandit, [[ashura-doji|Ashura Doji]], and takes him in. With his followers he brings the criminals to order and builds towns where there was nothing, and Kuri becomes a region of Wano with Oden as its first daimyo. His father takes him back as his son, and Oden makes his followers his retainers.',
        },
      },
    },
    {
      episode: 964,
      chapter: 964,
      value: {
        title: {
          it: 'Tre giorni attaccato a una catena',
          en: 'Three days on a chain',
        },
        body: {
          it: 'Quando i pirati di [[edward-newgate|Barbabianca]] fanno naufragio a Wano, Oden si scaglia contro il loro capitano e gli chiede di entrare nella ciurma. Barbabianca rifiuta. Quando la nave salpa di notte, Oden si aggrappa a una catena e si fa trascinare in mare. Resisti tre giorni, gli dice Barbabianca, e potrai unirti a noi. Ma Oden finisce su un’isola dove dei trafficanti tormentano una donna, e li mette in fuga. Quando tornano con il loro capitano, interviene Barbabianca, lo mette al tappeto e prende Oden a bordo: un uomo pronto a rinunciare al suo sogno per difendere una donna è il benvenuto.',
          en: 'When [[edward-newgate|Whitebeard]]’s pirates wash up on Wano, Oden charges at their captain and asks to join his crew. Whitebeard refuses. When the ship sails by night, Oden grabs hold of a chain and is dragged out to sea. Hold on for three days, Whitebeard tells him, and he can join. But Oden ends up on an island where traffickers are tormenting a woman, and he scares them off. When they come back with their captain, Whitebeard steps in, knocks him out and takes Oden aboard: a man ready to give up his dream to protect a woman is welcome.',
        },
      },
    },
    {
      episode: 968,
      chapter: 967,
      value: {
        title: { it: 'Un anno con Roger', en: 'A year with Roger' },
        body: {
          it: 'Dopo tre giorni di battaglia tra la ciurma di [[edward-newgate|Barbabianca]] e la sua, [[gold-roger|Gold Roger]] chiede di prendere Oden in prestito per un anno: gli serve il suo aiuto per trovare l’ultima isola della Rotta Maggiore. Oden parte, con la moglie [[kozuki-toki|Toki]] e i figli [[momonosuke|Momonosuke]] e [[kozuki-hiyori|Hiyori]]. A Skypiea, accanto a un Poneglyph, resta inciso un messaggio di Roger. Quando arrivano a Wano per il suo Poneglyph, Toki è malata, e resta lì con i bambini. Oden continua il viaggio, e la ciurma di Roger trova l’ultima isola. Roger la chiama Laugh Tale.',
          en: 'After three days of battle between [[edward-newgate|Whitebeard]]’s crew and his own, [[gold-roger|Gold Roger]] asks to borrow Oden for a year: he needs his help to find the last island of the Grand Line. Oden goes, with his wife [[kozuki-toki|Toki]] and their children, [[momonosuke|Momonosuke]] and [[kozuki-hiyori|Hiyori]]. In Skypiea a message from Roger is carved beside a Poneglyph. When they reach Wano for its Poneglyph, Toki is ill, and she stays behind with the children. Oden sails on, and Roger’s crew find the last island. Roger names it Laugh Tale.',
        },
      },
    },
    {
      episode: 970,
      chapter: 969,
      value: {
        title: { it: 'La danza', en: 'The dance' },
        body: {
          it: 'Tornato a Wano dopo lo scioglimento della ciurma di Roger, Oden riabbraccia la famiglia e i vassalli e scopre che cosa è successo in sua assenza: [[kurozumi-orochi|Orochi]] governa da shogun con [[kaido|Kaido]] alle spalle. Oden irrompe nel palazzo di Orochi, ma una barriera eretta da uno dei suoi uomini ferma la sua spada, e fuori la gente che faceva il tifo per lui viene colpita. Da quel giorno, ogni settimana, Oden si spoglia e balla nudo per le strade della capitale. Un anno dopo legge sul giornale che [[gold-roger|Roger]] è stato giustiziato.',
          en: 'Back in Wano after Roger’s crew disbands, Oden embraces his family and his retainers and learns what happened while he was away: [[kurozumi-orochi|Orochi]] rules as shogun with [[kaido|Kaido]] behind him. Oden storms Orochi’s palace, but a barrier raised by one of Orochi’s people stops his sword, and outside, the people cheering for him are struck down. From that day on, every week, Oden strips and dances naked in the streets of the capital. A year later he reads in the newspaper that [[gold-roger|Roger]] has been executed.',
        },
      },
    },
    BATTLE_OF_UDON,
    {
      episode: 974,
      chapter: 972,
      value: {
        title: { it: 'Un’ora', en: 'One hour' },
        body: {
          it: 'Il giorno dell’esecuzione Oden propone una scommessa a [[kaido|Kaido]]: chi resiste un’ora nel pentolone bollente sarà libero. Kaido accetta. Oden entra nell’olio bollente e tiene i suoi nove vassalli sopra di sé su un’asse. La folla deride lo sciocco, finché [[shinobu|Shinobu]] non racconta la verità: [[kurozumi-orochi|Orochi]] rapiva la loro gente, e per ogni danza nuda di Oden cento persone venivano risparmiate, con la promessa che Orochi e Kaido avrebbero lasciato Wano entro cinque anni. Ora la folla lo incita. Oden resiste l’ora intera, e Orochi chiama comunque il plotone d’esecuzione. Oden chiede ai suoi vassalli di aprire le frontiere di Wano, poi li lancia lontano. Poi Kaido gli spara.',
          en: 'On the day of the execution Oden offers [[kaido|Kaido]] a wager: whoever lasts an hour in the boiling pot goes free. Kaido accepts. Oden steps into the boiling oil and holds his nine retainers above it on a plank. The crowd jeers at the fool, until [[shinobu|Shinobu]] tells them the truth: [[kurozumi-orochi|Orochi]] was kidnapping their people, and for each naked dance a hundred of them were spared, on the promise that Orochi and Kaido would leave Wano within five years. Now the crowd cheers him on. Oden lasts the full hour, and Orochi calls the firing squad anyway. Oden asks his retainers to open Wano’s borders, then throws them clear. Then Kaido shoots him.',
        },
      },
    },
  ],
  'kurozumi-orochi': [
    {
      episode: 921,
      chapter: 927,
      value: {
        title: {
          it: 'Dietro la porta scorrevole',
          en: 'Behind the sliding door',
        },
        body: {
          it: 'Nelle scuole della Capitale fiorita si insegna ai bambini che lo shogun è l’eroe che ha portato la pace a Wano. Altrove, invece, un cambiavalute ubriaco ride di lui: dopo vent’anni lo shogun ha ancora paura della maledizione di una donna morta, secondo cui nove samurai torneranno per ucciderlo. Ora lo shogun dà un banchetto, e la cortigiana più famosa di Wano sta arrivando al suo castello. Lì, dietro una porta scorrevole, si vede solo la sua ombra: un’ombra con più di una testa.',
          en: 'In the schools of the Flower Capital children are taught that the shogun is the hero who brought peace to Wano. Elsewhere a drunken money changer laughs at him: twenty years on, the shogun is still afraid of a dead woman’s curse, which says that nine samurai will come back to kill him. Now the shogun is giving a banquet, and the most famous courtesan in Wano is on her way to his castle. There, behind a sliding door, only his shadow shows: a shadow with more than one head.',
        },
      },
    },
    {
      episode: 928,
      chapter: 933,
      value: {
        title: { it: 'Lo schiaffo', en: 'The slap' },
        body: {
          it: 'Al banchetto Orochi avverte i suoi ospiti: siamo al ventesimo anno, e i Nove Foderi Rossi torneranno. Gli ospiti trattengono le risate, ma [[toko|O-Toko]] ride forte. Orochi si avventa su di lei, e la sua favorita, [[komurasaki|Komurasaki]], gli dà uno schiaffo: è figlia di un samurai e non si inchinerà. Lui si trasforma in un serpente a otto teste e semina il panico nella sala, stringendola tra le fauci finché le macerie di un soffitto non gliela strappano via. Prima che Orochi possa finirla, [[kyoshiro|Kyoshiro]] la colpisce con la spada. Quando Orochi insegue O-Toko, [[nami|Nami]] gli scaglia contro [[zeus|Zeus]], e il fulmine fa tremare il castello.',
          en: 'At the banquet Orochi warns his guests: this is the twentieth year, and the Nine Red Scabbards will come back. The guests hold back their laughter, but [[toko|Toko]] laughs out loud. Orochi goes for her, and his favourite, [[komurasaki|Komurasaki]], slaps him: she is a samurai’s daughter and will not bow. He turns into an eight-headed serpent and rampages through the hall, crushing her in his jaws until falling rubble knocks her loose. Before Orochi can finish her, [[kyoshiro|Kyoshiro]] cuts her down. When Orochi goes after Toko, [[nami|Nami]] sends [[zeus|Zeus]] at him, and the lightning shakes the castle.',
        },
      },
    },
    {
      episode: 941,
      chapter: 943,
      value: {
        title: { it: 'Le risate di Ebisu', en: 'Laughter in Ebisu' },
        body: {
          it: '[[shimotsuki-yasuie|Yasuie]], un tempo daimyo di Hakumai, è legato a una croce nella capitale. Ha giurato che il messaggio dei Kozuki era solo un suo scherzo, e che la gente con la luna crescente sulla caviglia non ha niente a che fare con i ribelli. Orochi arriva a vederlo morire, e Yasuie viene fucilato. Tra la folla, la gente di Ebisu ride mentre muore: Orochi le ha dato dei frutti Smile difettosi, che l’hanno lasciata senza altro modo di esprimere il dolore. Poi [[toko|O-Toko]], la figlia di Yasuie, corre verso il padre, e Orochi punta il fucile contro di lei: la incolpa della morte di [[komurasaki|Komurasaki]].',
          en: '[[shimotsuki-yasuie|Yasuie]], once daimyo of Hakumai, hangs on a cross in the capital. He has sworn that the Kozuki message was nothing but his own prank, and that the people with crescent moons on their ankles have nothing to do with rebels. Orochi arrives to watch him die, and Yasuie is shot. In the crowd, the people of Ebisu Town laugh as he dies: Orochi gave them defective SMILE fruits that left them no other way to show grief. Then [[toko|Toko]], Yasuie’s daughter, runs to her father, and Orochi aims his rifle at her: he blames her for [[komurasaki|Komurasaki]]’s death.',
        },
      },
    },
    {
      episode: 960,
      chapter: 959,
      value: {
        title: { it: 'I ponti', en: 'The bridges' },
        body: {
          it: 'Orochi parte per la Festa del Fuoco a Onigashima, ma prima si assicura che gli alleati dei Kozuki non raggiungano mai il loro punto d’incontro, il porto di Tokage. Per suo ordine i Pirati delle Cento Bestie bombardano la Thousand Sunny nel suo nascondiglio, e i ponti che portano al porto vengono distrutti.',
          en: 'Orochi sets off for the Fire Festival on Onigashima, but first he makes sure the Kozuki allies never reach their meeting point at Tokage Port. On his orders the Beasts Pirates bomb the Thousand Sunny where it lies hidden, and the bridges leading to the port are destroyed.',
        },
      },
    },
    {
      episode: 965,
      chapter: 965,
      value: {
        title: { it: 'La strada verso il trono', en: 'The road to the throne' },
        body: {
          it: 'Anni prima, il giovane Orochi incontra una vecchia che sa cambiare aspetto. Lei gli racconta quanto i Kurozumi siano stati vicini a governare Wano prima di cadere, e gli offre di aiutarlo a diventare shogun. Per procurarsi il denaro Orochi deruba [[shimotsuki-yasuie|Yasuie]], che serve, e chiede prestiti a [[kozuki-oden|Oden]] senza mai restituirli. Con il volto di Oden, la vecchia gli procura un posto al castello dello shogun. Anni dopo, con il volto di [[kozuki-sukiyaki|Sukiyaki]] malato, nomina Orochi reggente finché Oden non sarà tornato.',
          en: 'Years before, the young Orochi meets an old woman who can change her appearance. She tells him how close the Kurozumi once came to ruling Wano before they fell, and offers to help him become shogun. To raise money Orochi steals from [[shimotsuki-yasuie|Yasuie]], whom he serves, and borrows from [[kozuki-oden|Oden]] without ever paying him back. Wearing Oden’s face, the old woman gets him a place in the shogun’s castle. Years later, wearing the face of an ailing [[kozuki-sukiyaki|Sukiyaki]], she names Orochi to rule in Oden’s place until he returns.',
        },
      },
    },
    {
      episode: 994,
      chapter: 985,
      value: {
        title: { it: 'La Capitale fiorita', en: 'The Flower Capital' },
        body: {
          it: 'Su Onigashima, durante la Festa del Fuoco, Orochi fa legare [[momonosuke|Momonosuke]] a una croce davanti ai Pirati delle Cento Bestie, perché venga giustiziato. [[kaido|Kaido]] annuncia un mondo di guerra senza fine, combattuta con le armi ancestrali. Poi si rivolge agli uomini di Orochi: prenderà il controllo di tutta Wano e metterà al lavoro per lui anche gli abitanti della Capitale fiorita. Orochi protesta che la capitale è sua. Kaido sfodera una spada e gli taglia la testa.',
          en: 'On Onigashima, during the Fire Festival, Orochi has [[momonosuke|Momonosuke]] tied to a cross in front of the Beasts Pirates, to be executed. [[kaido|Kaido]] announces a world of endless war, fought with the ancient weapons. Then he turns to Orochi’s followers: he will take over the whole of Wano and put even the people of the Flower Capital to work for him. Orochi protests that the capital is his. Kaido swings a sword and cuts off his head.',
        },
      },
    },
    {
      episode: 1026,
      chapter: 1009,
      value: {
        title: { it: 'Il castello in fiamme', en: 'The castle on fire' },
        body: {
          it: 'Orochi è vivo. Furioso per il tradimento di [[kaido|Kaido]], appicca il fuoco al castello di Onigashima per bruciare l’isola intera, e chi lo vede viene abbattuto. Con lui c’è [[fukurokuju|Fukurokuju]]. In un corridoio incontrano i Nove Foderi Rossi, feriti. Orochi non lascia che Fukurokuju combatta al suo posto: si trasforma nel suo serpente a otto teste, sicuro di poterli uccidere. In un istante i samurai gli tagliano le teste e tirano dritto.',
          en: 'Orochi is alive. Furious at [[kaido|Kaido]]’s betrayal, he sets the castle on Onigashima on fire to burn the whole island, and anyone who sees him is cut down. [[fukurokuju|Fukurokuju]] is with him. In a corridor they run into the Nine Red Scabbards, wounded. Orochi will not let Fukurokuju fight in his place: he turns into his eight-headed serpent, sure he can kill them. In an instant the samurai cut off his heads and walk on.',
        },
      },
    },
    {
      episode: 1056,
      chapter: 1030,
      value: {
        title: { it: 'L’armeria', en: 'The armory' },
        body: {
          it: 'Sconfitto, [[kanjuro|Kanjuro]] giace nel castello quando gli arriva la voce di Orochi: Orochi è vivo e nascosto. Gli ordina di dipingere l’odio ardente della famiglia Kurozumi, e Kanjuro disegna [[kazenbo|Kazenbo]], uno spettro avvolto dalle fiamme. Orochi sa dell’armeria di [[kaido|Kaido]], piena di esplosivi. Ci manda il fuoco, per far saltare in aria l’intera isola.',
          en: 'Beaten, [[kanjuro|Kanjuro]] lies in the castle when Orochi’s voice reaches him: Orochi is alive and in hiding. He orders Kanjuro to paint the burning hatred of the Kurozumi family, and Kanjuro draws [[kazenbo|Kazenbo]], a ghost wreathed in flames. Orochi knows about [[kaido|Kaido]]’s armory, full of explosives. He sends the fire there, to blow the whole island up.',
        },
      },
    },
    {
      episode: 1075,
      chapter: 1048,
      value: {
        title: { it: 'L’ultima testa', en: 'The last head' },
        body: {
          it: 'Bloccato sotto le macerie con un chiodo di agalmatolite nel corpo, Orochi supplica [[kozuki-hiyori|Hiyori]] di liberarlo, e lei rifiuta. La creatura di fuoco [[kazenbo|Kazenbo]], a cui ordina di bruciarla, dà fuoco a lui. In fiamme, con una sola testa di serpente rimasta, Orochi si avventa su Hiyori. [[denjiro|Denjiro]] arriva in tempo e gli taglia quell’ultima testa. In tutta Wano, sulle lanterne della Festa del Fuoco, la gente ha scritto i suoi desideri. Uno chiede che Orochi sparisca.',
          en: 'Pinned under the rubble with a seastone nail in his body, Orochi begs [[kozuki-hiyori|Hiyori]] to set him free, and she refuses. The fire creature [[kazenbo|Kazenbo]], which he orders to burn her, sets him alight instead. Burning, with a single serpent head left, Orochi goes for Hiyori. [[denjiro|Denjiro]] arrives in time and cuts that last head off. All across Wano, people have written their wishes on the lanterns of the Fire Festival. One asks for Orochi to disappear.',
        },
      },
    },
  ],
  'page-one': [
    HUNTING_THE_SOBA_SELLER,
    {
      episode: 925,
      chapter: 931,
      value: {
        title: { it: 'L’avversario invisibile', en: 'The invisible opponent' },
        body: {
          it: 'Page One attraversa la Capitale fiorita in forma di spinosauro, distruggendo i banchi di soba. [[sanji|Sanji]] dovrebbe restare nascosto, ma non può ignorare le grida della gente: prende Page One a calci in faccia, poi apre la lattina della sua tuta da battaglia e diventa un eroe mascherato. Invisibile, colpisce Page One dal nulla. Page One assume la sua forma ibrida e lo manda a volare attraverso diverse case. Sanji, protetto dalla tuta, torna all’attacco con un ultimo colpo potente.',
          en: 'Page One tears through the Flower Capital as a spinosaurus, smashing soba stands. [[sanji|Sanji]] is supposed to stay hidden, but he cannot ignore the people’s cries: he kicks Page One in the face, then opens the can of his raid suit and becomes a masked hero. Invisible, he strikes Page One out of nowhere. Page One takes his hybrid form and sends him flying through several houses. Sanji, protected by the suit, comes back with one last powerful attack.',
        },
      },
    },
    TOBIROPPO_ARRIVE,
    SIBLINGS_AND_LUFFY,
    {
      episode: 1031,
      chapter: 1011,
      value: {
        title: { it: 'Il pugno di Big Mom', en: 'Big Mom’s fist' },
        body: {
          it: 'Page One ha raggiunto [[nami|Nami]], [[usopp|Usop]] e [[tama|O-Tama]] e si aggrappa alla schiena del loro grande cane, e le piante di Usop non lo fermano a lungo. Poi i tre incrociano [[charlotte-linlin|Big Mom]]. O-Tama le racconta che Okobore, il paese che l’ha sfamata quando aveva perso la memoria, è stato dato alle fiamme dai Pirati delle Cento Bestie. Page One li raggiunge, e Big Mom, furiosa, gli pianta in gola un pugno avvolto dall’Haki. Page One crolla davanti alla sorella, [[ulti|Ulti]].',
          en: 'Page One has caught up with [[nami|Nami]], [[usopp|Usopp]] and [[tama|Tama]] and clings to the back of their great dog, and Usopp’s plants cannot hold him off for long. Then the three run into [[charlotte-linlin|Big Mom]]. Tama tells her that Okobore, the town that fed her when she had lost her memory, was burned down by the Beasts Pirates. Page One catches up, and Big Mom, furious, drives a haki-coated fist into his throat. He goes down in front of his sister, [[ulti|Ulti]].',
        },
      },
    },
  ],
  'king': [
    {
      episode: 923,
      chapter: 935,
      value: {
        title: { it: 'Il fratello maggiore', en: 'Big brother' },
        body: {
          it: 'A Onigashima due dei grandi della ciurma rimproverano [[jack|Jack]], che chiama King fratello maggiore: le offerte di Kuri sono troppo scarse. King tiene il volto nascosto dietro una maschera. Poi lui e l’altro se la prendono l’uno con l’altro, dandosi dell’idiota e del rifiuto a vicenda.',
          en: 'On Onigashima two of the crew’s big men scold [[jack|Jack]], who calls King his big brother: the offerings from Kuri are far too low. King keeps his face hidden behind a mask. Then he and the other man turn on each other, calling each other an idiot and a piece of scum.',
        },
      },
    },
    {
      episode: 924,
      chapter: 935,
      value: {
        title: {
          it: 'In cima alla cascata',
          en: 'At the top of the waterfall',
        },
        body: {
          it: 'Mentre una nave dei pirati di Big Mom risale la cascata che circonda Wano, King le vola incontro trasformato in uno pteranodonte. Colpisce la nave proprio quando arriva in cima, e la nave si ribalta giù per la cascata. [[charlotte-linlin|Big Mom]] cade in mare, e non sa nuotare.',
          en: 'As a Big Mom Pirates ship climbs the waterfall that rings Wano, King flies out to meet it, turned into a pteranodon. He strikes the ship just as it reaches the top, and it flips back down the waterfall. [[charlotte-linlin|Big Mom]] falls into the sea, and she cannot swim.',
        },
      },
    },
    TWO_EMPERORS,
    {
      episode: 1022,
      chapter: 1006,
      value: {
        title: { it: 'Due contro la fenice', en: 'Two against the phoenix' },
        body: {
          it: 'Sul Live Floor [[marco|Marco]] tiene impegnato King mentre [[tony-tony-chopper|Chopper]] lavora a una cura per il virus Ice Oni, poi affronta King e [[queen|Queen]] insieme. King gli taglia un’ala, ma l’ala ricresce, e Marco scaraventa King contro un edificio e manda Queen a volare.',
          en: 'On the Live Floor [[marco|Marco]] keeps King busy while [[tony-tony-chopper|Chopper]] works on a cure for the Ice Oni virus, then takes on King and [[queen|Queen]] at once. King cuts off one of his wings, but the wing grows back, and Marco knocks King into a building and sends Queen flying.',
        },
      },
    },
    {
      episode: 1046,
      chapter: 1022,
      value: {
        title: {
          it: 'Le stelle entrano in scena',
          en: 'The stars take the stage',
        },
        body: {
          it: 'Sul Live Floor King e [[queen|Queen]] abbattono i Pirati delle Cento Bestie passati dall’altra parte, e anche [[sanji|Sanji]] va a terra. King vuole trovare [[roronoa-zoro|Zoro]] prima che la medicina lo guarisca. Quando scova gli alleati che lo portano via, sferra un pugno avvolto dalle fiamme, e [[marco|Marco]], allo stremo, lo para. Poi Marco smette di combattere: Zoro è di nuovo in piedi, e colpisce King con il Rengoku Oni Giri.',
          en: 'On the Live Floor King and [[queen|Queen]] cut down the Beasts Pirates who changed sides, and [[sanji|Sanji]] goes down too. King wants [[roronoa-zoro|Zoro]] found before the medicine can cure him. When he finds the allies carrying him off, he swings a flaming fist, and [[marco|Marco]], at the end of his strength, blocks it. Then Marco stops fighting: Zoro is back on his feet, and strikes King with Rengoku Oni Giri.',
        },
      },
    },
    {
      episode: 1063,
      chapter: 1036,
      value: {
        title: { it: 'Il braccio destro', en: 'The right hand' },
        body: {
          it: '[[roronoa-zoro|Zoro]] riesce finalmente a ferire King e gli squarcia la maschera. Ha trovato il suo punto debole: quando le fiamme sulla schiena di King si abbassano, lui diventa più veloce ma più facile da tagliare. Senza la maschera, alcuni dei suoi stessi uomini vedono il volto di un lunariano, capelli bianchi e ali nere, e King li brucia vivi. Ricorda Punk Hazard, dove lo tenevano prigioniero per misurare quanto riuscisse a sopportare, finché non arrivò [[kaido|Kaido]], che gli diede un nuovo nome, King, e ne fece il suo braccio destro. L’ultimo fendente di Zoro lo abbatte, e King precipita da Onigashima.',
          en: '[[roronoa-zoro|Zoro]] finally wounds King and slices his mask open. He has found the weakness: when the flames on King’s back die down, King gets faster but easier to cut. With the mask gone, some of his own men see a Lunarian’s face, white hair and black wings, and King burns them to death. He remembers Punk Hazard, where he was held captive and tested for how much he could endure, until [[kaido|Kaido]] came, gave him a new name, King, and made him his right hand. Zoro’s last slash brings him down, and King falls from Onigashima.',
        },
      },
    },
    UDON_VISIT,
  ],
  'queen': [
    {
      episode: 930,
      chapter: 935,
      value: {
        title: { it: 'Queen la Peste', en: 'Queen the Plague' },
        body: {
          it: 'Acclamato dalle guardie, Queen arriva alla miniera-prigione di Udon per il suo spettacolo. Sbava sul ritratto della cortigiana [[komurasaki|Komurasaki]], senza sapere che cosa le è successo al banchetto dello shogun, poi sale sul palco e si esibisce in un numero di canto e ballo: è Queen la Peste, la star dei Pirati delle Cento Bestie. Mentre tutti guardano lo spettacolo, il prigioniero [[monkey-d-luffy|Rufy]] cerca di scappare, insieme a un vecchio a cui ha preso a voler bene.',
          en: 'Cheered by his guards, Queen arrives at the prison mine of Udon for his show. He drools over a picture of the courtesan [[komurasaki|Komurasaki]], unaware of what happened to her at the shogun’s banquet, then takes the stage for a song and dance: he is Queen the Plague, star of the Beasts Pirates. While everyone watches the show, the prisoner [[monkey-d-luffy|Luffy]] tries to escape, together with an old man he has taken a liking to.',
        },
      },
    },
    {
      episode: 947,
      chapter: 947,
      value: {
        title: { it: 'Una pentola per esca', en: 'A pot for bait' },
        body: {
          it: '[[charlotte-linlin|Big Mom]], che ha perso la memoria, irrompe a Udon in cerca di zuppa di fagioli rossi, e Queen si rifiuta di dividere la sua. Lei lo sbatte a terra. Queen prepara un piano: una pentola di zuppa per attirarla, poi si lancia di testa su di lei da una rupe. Il colpo le restituisce la memoria, e subito dopo Big Mom si addormenta. Queen la fa legare con catene di agalmatolite, la imbottisce di tranquillanti e la spedisce a Onigashima, lasciando [[babanuki|Babanuki]] a occuparsi della prigione.',
          en: '[[charlotte-linlin|Big Mom]], who has lost her memory, breaks into Udon looking for red bean soup, and Queen refuses to share his. She slams him into the ground. Queen comes up with a plan: a pot of soup to lure her, and then he drops on her headfirst from a cliff. The blow brings her memory back, and then she falls asleep. Queen has her bound in seastone chains, dosed with tranquilisers and shipped to Onigashima, leaving [[babanuki|Babanuki]] to run the prison.',
        },
      },
    },
    TWO_EMPERORS,
    {
      episode: 1007,
      chapter: 994,
      value: {
        title: { it: 'Un gioco di acchiapparello', en: 'A game of tag' },
        body: {
          it: 'Su Onigashima Queen spara sulla folla una raffica di proiettili Excite, colpendo anche i suoi stessi uomini. Portano un nuovo virus, Ice Oni: chi viene contagiato diventa un Ice Oni, un mostro che trasmette il virus con un morso, e muore entro un’ora. Solo Queen ha l’antidoto, e lo consegna a [[scratchmen-apoo|Apoo]] per una partita ad acchiapparello: chi vuole vivere deve prenderlo.',
          en: 'On Onigashima Queen sprays the crowd with Excite bullets, his own men included. They carry a new virus, Ice Oni: whoever is infected becomes an Ice Oni, a monster that passes the virus on with a bite, and dies within the hour. Only Queen has the antidote, and he hands it to [[scratchmen-apoo|Apoo]] for a game of tag: whoever wants to live has to catch him.',
        },
      },
    },
    {
      episode: 1023,
      chapter: 1007,
      value: {
        title: { it: 'La cura', en: 'The cure' },
        body: {
          it: 'Mentre il suo virus dilaga su Onigashima, Queen dà degli inetti ai suoi uomini e sostiene che [[tony-tony-chopper|Chopper]] è scappato. Ma Chopper ha preparato la cura, e la diffonde tra la folla. Quando Queen gli dà la caccia, i suoi stessi uomini, guariti da Chopper, gli fanno da scudo. [[marco|Marco]] afferra Queen per il collo, e Chopper, diventato enorme, lo scaraventa via con uno schiaffo.',
          en: 'With his virus spreading across Onigashima, Queen calls his men useless and claims [[tony-tony-chopper|Chopper]] has run away. But Chopper has made the cure, and spreads it through the crowd. When Queen goes after him, his own men, cured by Chopper, shield the reindeer. [[marco|Marco]] grabs Queen by the neck, and Chopper, grown huge, slaps him away.',
        },
      },
    },
    {
      episode: 1057,
      chapter: 1031,
      value: {
        title: { it: 'La scelta di Sanji', en: 'Sanji’s choice' },
        body: {
          it: 'Temendo che il suo corpo stia cambiando, [[sanji|Sanji]] interrompe lo scontro con Queen e scappa, e le donne della sala dei piaceri lo cacciano, convinte che abbia ferito una di loro. Lì lo trova Queen. Sanji tira fuori la sua tuta da raid della Germa, poi la distrugge: non vuole perdere altro di sé. Chiama [[roronoa-zoro|Zoro]] e gli chiede di ucciderlo se mai dovesse perdere la sua umanità. Poi sparisce alla vista e colpisce Queen, dandogli fuoco.',
          en: 'Afraid his body is changing, [[sanji|Sanji]] breaks off his fight with Queen and runs, and the women of the pleasure hall drive him out, sure he has hurt one of them. Queen finds him there. Sanji takes out his Germa raid suit, then destroys it: he will not lose any more of himself. He calls [[roronoa-zoro|Zoro]] and asks him to kill him if he ever loses his humanity. Then he vanishes from sight and strikes Queen, setting him on fire.',
        },
      },
    },
    {
      episode: 1061,
      chapter: 1034,
      value: {
        title: { it: 'L’ultimo calcio', en: 'The last kick' },
        body: {
          it: 'Nella sala dei piaceri Queen copia i poteri dei fratelli di [[sanji|Sanji]], i laser dagli occhi, il morso elettrico, il braccio ad argano, per dimostrare di essere sempre stato uno scienziato migliore di suo padre, [[vinsmoke-judge|Judge]]. Sanji fa a pezzi il braccio meccanico con un calcio. Queen diventa invisibile e aspetta che si stanchi. Poi vede la geisha O-Some, che l’ha respinto più volte fingendosi malata, e fa per colpirla. Sanji fa ardere le sue fiamme più calde che mai, e nella sua furia una raffica di calci schianta Queen a terra; l’ultimo, il Bœuf Burst, lo spedisce lontano.',
          en: 'In the pleasure hall Queen copies the powers of [[sanji|Sanji]]’s brothers, lasers from the eyes, an electric bite, a winch arm, to prove he was always a better scientist than Sanji’s father, [[vinsmoke-judge|Judge]]. Sanji kicks the mechanical arm to pieces. Queen turns invisible and waits for him to tire. Then he sees the geisha O-Some, who has turned him down time and again by pleading illness, and goes for her. Sanji makes his flames burn hotter than ever, and in his fury a string of kicks drives Queen into the ground; the last, Bœuf Burst, sends him flying.',
        },
      },
    },
    UDON_VISIT,
  ],
  'ulti': [
    TOBIROPPO_ARRIVE,
    SIBLINGS_AND_LUFFY,
    SAY_IT,
    FOR_HER_BROTHER,
    LIVE_FLOOR,
  ],
  'black-maria': [
    TOBIROPPO_ARRIVE,
    {
      episode: 989,
      chapter: 982,
      value: {
        title: { it: 'In grembo', en: 'On her lap' },
        body: {
          it: 'Al banchetto [[kanjuro|Kanjuro]] arriva con [[momonosuke|Momonosuke]], pestato fino a perdere i sensi, e racconta che il bambino ha cercato di scappare. Ora che il suo ruolo di vassallo è finito, dice, per lui Momonosuke è solo un moccioso, e lo getta a terra. Black Maria lo raccoglie e dice che Kanjuro è stato crudele. Momonosuke resta in grembo a lei, finché [[kurozumi-orochi|Orochi]] non glielo strappa per crocifiggerlo.',
          en: 'At the banquet [[kanjuro|Kanjuro]] arrives with [[momonosuke|Momonosuke]], beaten senseless, and says the boy tried to escape. Now that his part as a retainer is over, he says, Momonosuke is nothing to him but a brat, and he flings him to the floor. Black Maria picks the boy up and says Kanjuro has been cruel. Momonosuke stays on her lap until [[kurozumi-orochi|Orochi]] snatches him away to crucify him.',
        },
      },
    },
    {
      episode: 1011,
      chapter: 997,
      value: {
        title: { it: 'Una ragnatela per Sanji', en: 'A web for Sanji' },
        body: {
          it: 'Al terzo piano [[sanji|Sanji]] lascia [[monkey-d-luffy|Rufy]] per correre da una donna che chiede aiuto e sfonda la porta, dritto dentro una ragnatela appiccicosa: era una trappola. Portato davanti a Black Maria, è legato ma innamorato perso, e lei dice che lo trova affascinante.',
          en: 'On the third floor [[sanji|Sanji]] leaves [[monkey-d-luffy|Luffy]] to answer a woman’s cry for help and kicks the door down, straight into a sticky web: it was a trap. Brought before Black Maria, he is tied up but hopelessly in love, and she says she finds him charming.',
        },
      },
    },
    {
      episode: 1016,
      chapter: 998,
      value: {
        title: { it: 'Il ragno', en: 'The spider' },
        body: {
          it: 'Ancora legato nella sua ragnatela, [[sanji|Sanji]] cerca di scappare da Black Maria e dalle sue donne. Lei gli dà la caccia, e mostra il suo potere: Black Maria ha mangiato un frutto del diavolo e si trasforma in un ragno antico. Intorno a lui ci sono solo donne, e per Sanji questo è il paradiso.',
          en: 'Still bound in her web, [[sanji|Sanji]] tries to run from Black Maria and her women. She gives chase, and shows her power: Black Maria has eaten a Devil Fruit and turns into an ancient spider. All around him are women, and to Sanji this is heaven.',
        },
      },
    },
    {
      episode: 1021,
      chapter: 1005,
      value: {
        title: { it: 'Chiama Robin', en: 'Call for Robin' },
        body: {
          it: 'Black Maria crocifigge [[sanji|Sanji]] nelle sue ragnatele e lo picchia con un tirapugni, perché chiami [[nico-robin|Robin]] attraverso gli altoparlanti dell’isola. Alla fine lui cede e grida aiuto. In quel momento una mano gigante schiaffeggia Black Maria mandandola a terra: Robin è già lì, e [[brook|Brook]] libera Sanji con il suo ghiaccio. Mentre Sanji se ne va, Black Maria si toglie la veste e si volta per affrontare Robin.',
          en: 'Black Maria crucifies [[sanji|Sanji]] in her webs and beats him with brass knuckles, to make him call [[nico-robin|Robin]] over the island’s speakers. In the end he gives in and yells for help. At that moment a giant hand slaps Black Maria to the floor: Robin is already there, and [[brook|Brook]] frees Sanji with his ice. While Sanji gets away, Black Maria takes off her robe and turns to face Robin.',
        },
      },
    },
    {
      episode: 1044,
      chapter: 1021,
      value: {
        title: { it: 'Il demone', en: 'The demon' },
        body: {
          it: 'Le donne di Black Maria mostrano a [[nico-robin|Robin]] le persone che ha perso, sua madre tra loro, ma Robin capisce l’inganno. Black Maria fa roteare un bastone in fiamme e incendia il pavimento, e [[brook|Brook]] congela il fuoco. Rimasta sola con Robin, Black Maria blocca la sua forma gigante e la picchia, dicendole che non serve a niente se non a leggere i Poneglyph. Robin ripensa al suo addestramento con l’Armata Rivoluzionaria e colpisce il soffitto con una mano gigante: le macerie spengono il fuoco. Poi si alza come un demone gigantesco e mette Black Maria fuori combattimento con una presa. Brook sistema i suoi Gifter.',
          en: 'Black Maria’s women show [[nico-robin|Robin]] the people she lost, her mother among them, but Robin sees through it. Black Maria swings a flaming staff and sets the floor alight, and [[brook|Brook]] freezes the fire. Alone with Robin, Black Maria pins her giant form and beats her, telling her she is good for nothing but reading Poneglyphs. Robin remembers her training with the Revolutionary Army and strikes the ceiling with a giant hand: the debris puts out the fire. Then she rises as a giant demon and knocks Black Maria out in a crushing hold. Brook finishes off her Gifters.',
        },
      },
    },
  ],
  'sasaki': [
    TOBIROPPO_ARRIVE,
    {
      episode: 989,
      chapter: 982,
      value: {
        title: { it: 'Incatenato a un albero', en: 'Chained to a tree' },
        body: {
          it: 'Sul lato sud di Onigashima Sasaki incontra le truppe del sud e il loro capo, che prende per [[kyoshiro|Kyoshiro]]. Si fida di lui, e la paga cara: gli uomini del capo lo incatenano a un albero. Quell’uomo è [[denjiro|Denjiro]] dei Nove Foderi Rossi.',
          en: 'On the south side of Onigashima, Sasaki comes across the southern troops and their leader, whom he takes for [[kyoshiro|Kyoshiro]]. He trusts him, and pays for it: the leader’s men chain him to a tree. The man is [[denjiro|Denjiro]] of the Nine Red Scabbards.',
        },
      },
    },
    {
      episode: 1000,
      chapter: 990,
      value: {
        title: { it: 'Di nuovo libero', en: 'Free again' },
        body: {
          it: 'Il colpo di [[charlotte-linlin|Big Mom]] distrugge l’albero a cui Sasaki è incatenato, e lui non è più prigioniero. I suoi uomini lo trovano lì. L’uomo che aveva preso per [[kyoshiro|Kyoshiro]], racconta loro, lo ha tradito: è uno dei Nove Foderi Rossi di [[kozuki-oden|Oden]].',
          en: '[[charlotte-linlin|Big Mom]]’s blast destroys the tree Sasaki is chained to, and he is no longer held. His men find him there. The man he took for [[kyoshiro|Kyoshiro]], he tells them, has betrayed him: he is one of [[kozuki-oden|Oden]]’s Nine Red Scabbards.',
        },
      },
    },
    {
      episode: 1009,
      chapter: 996,
      value: {
        title: { it: 'Nella torre destra', en: 'In the right-brain tower' },
        body: {
          it: 'Nella torre del cervello destro la divisione corazzata di Sasaki tiene sotto tiro [[yamato|Yamato]], che fa da scudo a [[momonosuke|Momonosuke]] e [[shinobu|Shinobu]]. Sasaki si prepara ad affrontarlo di persona. Prima che possano battersi irrompe [[franky|Franky]], con [[hatcha|Hatcha]] alle calcagna, e Yamato fugge con gli altri due lasciando Sasaki a Franky. Sasaki manda i suoi uomini all’inseguimento.',
          en: 'In the right-brain tower Sasaki’s Armoured Division has [[yamato|Yamato]] pinned down as he shields [[momonosuke|Momonosuke]] and [[shinobu|Shinobu]]. Sasaki gets ready to face him himself. Before they can fight, [[franky|Franky]] bursts in with [[hatcha|Hatcha]] at his heels, and Yamato escapes with the other two, leaving Sasaki to Franky. Sasaki sends his men after them.',
        },
      },
    },
    {
      episode: 1042,
      chapter: 1019,
      value: {
        title: { it: 'L’elica', en: 'The propeller' },
        body: {
          it: 'Nella torre Sasaki combatte contro [[franky|Franky]] in forma di triceratopo, mentre i Gifter conquistati da [[tama|O-Tama]] aiutano Franky contro la sua divisione corazzata. Franky gli squarcia la pancia. Sasaki chiama traditori i voltagabbana, assume la sua forma ibrida e fa girare il collare osseo come un’elica per volare contro Franky. Una volta lo fa girare dal verso sbagliato e schizza all’indietro. Franky lo colpisce con un cannone, ma Sasaki resiste e carica di nuovo, e Franky gli spara un raggio nella pancia ferita. Sasaki crolla.',
          en: 'In the tower Sasaki fights [[franky|Franky]] as a triceratops, while the Gifters [[tama|Tama]] has won over help Franky against his Armoured Division. Franky slashes his belly. Sasaki calls the turncoats traitors, takes his hybrid form and spins his frill like a propeller to fly at Franky. Once he spins it the wrong way and shoots off backwards. Franky hits him with a cannon, but Sasaki endures it and charges again, and Franky fires a beam into his wounded belly. Sasaki goes down.',
        },
      },
    },
  ],
  'basil-hawkins': [
    {
      episode: 898,
      chapter: 913,
      value: {
        title: { it: 'Diciannove per cento', en: 'Nineteen per cent' },
        body: {
          it: 'In una landa desolata di Wano, Hawkins e i suoi uomini affrontano [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]]. Hawkins legge il loro destino: hanno il diciannove per cento di probabilità di essere vivi alla fine del mese. Rufy gli scaglia contro una lucertola gigante, e lui la ferma con una spada di paglia. Il fendente di Zoro lo prende in faccia, ma la ferita finisce su uno dei suoi uomini: Hawkins ha mangiato il frutto Wara Wara, e il danno che riceve passa alle bambole di paglia che ha nel corpo. Evoca un gigante di paglia e pesca dai tarocchi il Matto rovesciato, che mette i suoi uomini gli uni contro gli altri. Poi pesca lo Ierofante rovesciato, e manda il gigante dietro ai due che scappano.',
          en: 'In a wasteland of Wano, Hawkins and his men confront [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]]. Hawkins reads their fortune: they have a nineteen per cent chance of being alive at the end of the month. Luffy throws a giant lizard at him, and he stops it with a straw sword. Zoro’s flying slash hits him in the face, but the wound lands on one of his men: Hawkins has eaten the Straw-Straw Fruit, and the damage he takes passes to the straw dolls in his body. He summons a straw giant and draws the Fool reversed from his tarot deck, which turns his men on each other. Then he draws the Hierophant reversed, and sends the giant after the two as they flee.',
        },
      },
    },
    HUNTING_THE_SOBA_SELLER,
    STEALTH_BLACK,
    {
      episode: 951,
      chapter: 951,
      value: {
        title: { it: 'Il prezzo di Law', en: 'Law’s price' },
        body: {
          it: 'Nella Capitale fiorita, [[bepo|Bepo]], Shachi e Penguin sono fuori di prigione, e Bepo ricorda quanto è costato. Hawkins aveva legato tutti e tre a sé con le sue bambole di paglia: ogni ferita che subiva ricadeva su di loro, e [[trafalgar-law|Law]] poteva batterlo solo uccidendo i suoi uomini. Alla fine Law si è consegnato in cambio della loro libertà. Hawkins li ha liberati dalle bambole, li ha lasciati andare e ha fatto rinchiudere Law al loro posto. [[fukurokuju|Fukurokuju]] annuncia a [[kurozumi-orochi|Orochi]] che Law è stato catturato.',
          en: 'In the Flower Capital, [[bepo|Bepo]], Shachi and Penguin are out of prison, and Bepo recalls what it cost. Hawkins had tied the three of them to himself with his straw dolls: any wound he took would fall on them, so [[trafalgar-law|Law]] could only beat him by killing his own men. In the end Law gave himself up in exchange for their freedom. Hawkins released them from his dolls, let them go and had Law locked up in their place. [[fukurokuju|Fukurokuju]] reports to [[kurozumi-orochi|Orochi]] that Law has been caught.',
        },
      },
    },
    APOOS_BETRAYAL,
    THE_TRAITOR,
    NINETY_TWO_PER_CENT,
    THE_LAST_DOLL,
    THE_ONE_PER_CENT,
  ],
  'charlotte-linlin': [KID_AND_LAW_BRING_HER_DOWN],
  'eustass-kid': [
    {
      episode: 929,
      chapter: 934,
      value: {
        title: { it: 'Vicini di cella', en: 'Cell neighbours' },
        body: {
          it: 'Nelle prigioni di Udon, [[monkey-d-luffy|Rufy]], sconfitto da [[kaido|Kaido]], viene gettato nella cella accanto a quella di Kidd. Tutti e due giurano di fargliela pagare, e solo dopo si accorgono l’uno dell’altro. Qualche giorno dopo, nella miniera-prigione, fanno a gara a chi lavora di più, e quando un carceriere vuole punirli per le loro razioni lo stendono insieme al suo ippopotamo. Poi litigano su chi dei due batterà Kaido. Più tardi la notizia si sparge: Kidd è evaso dalla miniera-prigione.',
          en: 'In the prisons of Udon, [[monkey-d-luffy|Luffy]], beaten by [[kaido|Kaido]], is thrown into the cell next to Kid’s. Both swear to pay Kaido back, and only then do they notice each other. A few days later, in the prison mine, they compete over who can do more work, and when a jailer wants to punish them for their rations they knock him out together with his hippo. Then they argue over which of them will take down Kaido. Later the news spreads: Kid has escaped from the prison mine.',
        },
      },
    },
    CAUGHT_AGAIN,
    UNDER_THE_WATER,
    NO_ALLIANCE,
    APOOS_BETRAYAL,
    A_SCORE_WITH_APOO,
    {
      episode: 1026,
      chapter: 1009,
      value: {
        title: { it: 'Separare gli Imperatori', en: 'Splitting the Emperors' },
        body: {
          it: 'Sul tetto della Cupola del Teschio, [[kaido|Kaido]] e Big Mom colpiscono insieme, e [[roronoa-zoro|Zoro]] para il colpo perché gli altri sopravvivano. Per separare i due Imperatori, Kidd e [[trafalgar-law|Law]] puntano prima agli homie di Big Mom: Kidd costruisce una scatola di metallo e Law ci chiude dentro [[zeus|Zeus]], Zoro fa a pezzi [[prometheus|Prometheus]] e [[killer|Killer]] allontana [[napoleon|Napoleon]]. Kidd colpisce Big Mom con i suoi Punk Pistols, poi la scaraventa giù dal tetto, e lei precipita oltre il bordo di Onigashima, verso il mare.',
          en: 'On the roof of the Skull Dome, [[kaido|Kaido]] and Big Mom strike together, and [[roronoa-zoro|Zoro]] blocks the blow so the others survive it. To split the two Emperors, Kid and [[trafalgar-law|Law]] go for Big Mom’s homies first: Kid builds a metal box and Law traps [[zeus|Zeus]] inside it, Zoro cuts [[prometheus|Prometheus]] to pieces and [[killer|Killer]] drives [[napoleon|Napoleon]] away. Kid hits Big Mom with his Punk Pistols, then hurls her off the roof, and she goes over the edge of Onigashima, falling towards the sea.',
        },
      },
    },
    {
      episode: 1056,
      chapter: 1031,
      value: {
        title: { it: 'Risvegliati', en: 'Awakened' },
        body: {
          it: 'Nel castello di [[kaido|Kaido]] lo scontro con Big Mom si mette male, così Kidd e [[trafalgar-law|Law]] giocano la carta che tenevano da parte: i loro poteri risvegliati. Law avvolge la spada nel suo potere, gliela pianta nel collo e le scarica dentro un’onda d’urto. Poi l’attacco di Kidd si fa più forte e raggiunge Big Mom stessa: [[napoleon|Napoleon]] le resta attaccato addosso, e le travi d’acciaio del castello si schiantano su di lei e la seppelliscono. Lei ne esce e si mangia un anno della propria vita per diventare ancora più grande.',
          en: 'Inside [[kaido|Kaido]]’s castle the fight with Big Mom is going badly, so Kid and [[trafalgar-law|Law]] play the trump card they have been keeping back: their awakened powers. Law coats his sword in his power, drives it into her neck and sends a shock right through her. Then Kid’s attack grows stronger and reaches Big Mom herself: [[napoleon|Napoleon]] sticks to her, and the castle’s steel beams slam into her and bury her. She climbs out from under them and eats a year of her own life to grow even bigger.',
        },
      },
    },
    KID_AND_LAW_BRING_HER_DOWN,
    THREE_BILLION,
    THE_MAN_WITH_THE_BURN,
  ],
  'killer': [
    CAUGHT_AGAIN,
    UNDER_THE_WATER,
    NO_ALLIANCE,
    APOOS_BETRAYAL,
    A_SCORE_WITH_APOO,
    NINETY_TWO_PER_CENT,
    THE_LAST_DOLL,
    THREE_BILLION,
    THE_MAN_WITH_THE_BURN,
  ],
  'scratchmen-apoo': [
    APOOS_BETRAYAL,
    A_SCORE_WITH_APOO,
    THE_ANTIDOTE,
    AGAINST_CP0,
    THREE_BILLION,
  ],
  'x-drake': [
    HUNTING_THE_SOBA_SELLER,
    STEALTH_BLACK,
    {
      episode: 957,
      chapter: 956,
      value: {
        title: { it: 'Una chiamata segreta', en: 'A secret call' },
        body: {
          it: 'Dopo la Reverie, su una nave della Marina, [[koby|Kobi]] parla in privato al lumacofono con X Drake, capitano dello SWORD, l’unità speciale della Marina: Drake è sempre stato dalla loro parte. Drake gli riferisce che [[kaido|Kaido]] e [[charlotte-linlin|Big Mom]] hanno stretto un’alleanza, e Kobi ne resta sconvolto. Poi gli dice che a Wano sono arrivati agenti del CP0.',
          en: 'After the Levely, aboard a Marine ship, [[koby|Koby]] speaks in private over a Den Den Mushi with X Drake, captain of SWORD, the Marines’ special unit: Drake has been on their side all along. Drake tells him that [[kaido|Kaido]] and [[charlotte-linlin|Big Mom]] have formed an alliance, and Koby is shocked. Then he tells him that CP0 agents have arrived in Wano.',
        },
      },
    },
    TOBIROPPO_ARRIVE,
    THE_TRAITOR,
    THE_ANTIDOTE,
    AGAINST_CP0,
    {
      episode: 1069,
      chapter: 1042,
      value: {
        title: { it: 'Contro l’agente', en: 'Against the agent' },
        body: {
          it: 'Un agente del CP0 ha l’ordine di uccidere [[monkey-d-luffy|Rufy]] nel mezzo del suo scontro con [[kaido|Kaido]]. Drake lo ha seguito per il castello, e prima che l’agente raggiunga il tetto lo trafigge alle spalle con la spada. L’agente risponde con un solo Shigan alla gola, e Drake cade. Poi l’agente sale sul tetto e afferra Rufy proprio mentre lui e Kaido si scontrano, e il colpo di Kaido va a segno.',
          en: 'An agent of CP0 has been ordered to kill [[monkey-d-luffy|Luffy]] in the middle of his fight with [[kaido|Kaido]]. Drake has followed him through the castle, and before the agent can reach the roof Drake runs him through from behind with his sword. The agent answers with a single Shigan to the throat, and Drake goes down. Then the agent climbs on to the roof and grabs Luffy just as Luffy and Kaido clash, and Kaido’s blow lands.',
        },
      },
    },
    THE_ONE_PER_CENT,
  ],
} satisfies Record<string, Timeline<Story>>
