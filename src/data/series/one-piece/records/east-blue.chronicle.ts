import type { Dated, Story, Timeline } from '~/data/types'

/** Yasopp sinks the Barto Club’s ship: Yasopp, Bartolomeo. */
export const ONE_SHOT = {
  episode: 1156,
  chapter: 1126,
  value: {
    title: { it: 'Un colpo solo', en: 'One shot' },
    body: {
      it: 'Su un’isola che appartiene alla ciurma del Rosso, Bartolomeo ha bruciato la loro bandiera e issato quella di [[monkey-d-luffy|Rufy]]. Pur di non portare a Rufy il veleno che gli hanno consegnato, lo beve lui stesso; ma il veleno era finto, e [[shanks|Shanks]] lo lascia andare. I Pirati Barto Club scappano in fretta. Yasop però non ha finito con loro: da lontano spara alla loro nave, che esplode e affonda, e la sorte dell’equipaggio resta sconosciuta.',
      en: 'On an island that belongs to the Red Hair Pirates, Bartolomeo has burned their flag and raised [[monkey-d-luffy|Luffy]]’s. Rather than give Luffy the poison he was handed, he drinks it himself; but the poison was fake, and [[shanks|Shanks]] lets him go. The Barto Club hurries away. Yasopp is not finished with them: from far off he fires at their ship, which explodes and sinks, and the crew’s fate is left unknown.',
    },
  },
} satisfies Dated<Story>

/** Hogback’s house: Nami, Usopp and Chopper. */
export const TB_COFFIN = {
  episode: 344,
  chapter: 451,
  value: {
    title: { it: 'In una bara', en: 'Into a coffin' },
    body: {
      it: 'Nella villa del dottore di Thriller Bark, Nami, Usop e Chopper capiscono da dove vengono gli zombie: sono morti a cui qualcuno ha ridato vita. Il dottore, scoperto, manda contro di loro un samurai zombie che ride come [[brook|Brook]]. I tre corrono verso l’uscita e cadono dopo pochi passi: il samurai li aveva già colpiti. Privi di sensi, finiscono ognuno in una bara, e gli zombie li portano fuori dalla villa.',
      en: 'In the mansion of Thriller Bark’s doctor, Nami, Usopp and Chopper work out where the zombies come from: they are dead people someone has given life again. The doctor, found out, sends a zombie samurai after them who laughs like [[brook|Brook]]. The three run for the way out and fall within a few steps: the samurai had already struck them. Unconscious, each of them ends up in a coffin, and the zombies carry them out of the mansion.',
    },
  },
} satisfies Dated<Story>

/** The dropped coffin: Nami, Usopp and Chopper. */
export const TB_OUT_OF_THE_COFFIN = {
  episode: 345,
  chapter: 451,
  value: {
    title: { it: 'Due scoiattoli maldestri', en: 'Two clumsy squirrels' },
    body: {
      it: 'A portare Nami, Usop e Chopper sono due scoiattoli zombie, che inciampano e fanno cadere il carico. I tre tornano liberi, ma in mezzo a un giardino pieno di animali zombie che li attaccano. Quando uno sta per colpire Nami, si mette in mezzo un pinguino zombie. Combatte per lei con la stessa cavalleria di [[sanji|Sanji]].',
      en: 'Nami, Usopp and Chopper are being carried by two zombie squirrels, who trip and drop their load. The three are free again, but in the middle of a garden full of zombie animals that attack them. When one is about to strike Nami, a zombie penguin steps in the way. He fights for her with the same chivalry as [[sanji|Sanji]].',
    },
  },
} satisfies Dated<Story>

/** The two who vanish from the group: Sanji and Zoro. */
const TB_ONE_AT_A_TIME = {
  episode: 347,
  chapter: 453,
  value: {
    title: { it: 'Spariti uno alla volta', en: 'Gone one at a time' },
    body: {
      it: 'Nella villa di Thriller Bark, Sanji sparisce dal gruppo senza che i compagni vedano come. Poi manca anche Zoro. [[franky|Franky]] e [[nico-robin|Robin]] scoprono dove sono finiti solo quando un enorme zombie, mezzo ragno e mezzo scimmia, li blocca su un ponte: li hanno catturati, e con loro [[monkey-d-luffy|Rufy]]. Franky fa crollare il ponte, e lui e Robin riescono a raggiungere l’altro lato.',
      en: 'In the mansion on Thriller Bark, Sanji disappears from the group without his crewmates seeing how. Then Zoro is missing too. [[franky|Franky]] and [[nico-robin|Robin]] only learn where they have gone when a huge zombie, half spider and half monkey, traps them on a bridge: they have been captured, and [[monkey-d-luffy|Luffy]] with them. Franky brings the bridge down, and he and Robin make it to the other side.',
    },
  },
} satisfies Dated<Story>

/** The three woken on the Sunny: Luffy, Zoro and Sanji. */
const TB_AWAKE = {
  episode: 353,
  chapter: 458,
  value: {
    title: {
      it: 'Una spadaccina con tanta carne',
      en: 'A swordswoman with plenty of meat',
    },
    body: {
      it: '[[franky|Franky]], [[nico-robin|Robin]], [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] tornano sulla Thousand Sunny e la trovano saccheggiata. Nella sala da pranzo ci sono Rufy, Zoro e Sanji, privi di sensi: gli zombie li hanno riportati a bordo e lasciati in pose ridicole. Non si svegliano. Allora Usop grida che è arrivata una bella spadaccina con tanta carne, e aprono gli occhi tutti e tre.',
      en: '[[franky|Franky]], [[nico-robin|Robin]], [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] get back to the Thousand Sunny and find it looted. In the dining room are Luffy, Zoro and Sanji, unconscious: the zombies have brought them back aboard and left them in ridiculous poses. They will not wake up. So Usopp shouts that a beautiful swordswoman has arrived with plenty of meat, and all three open their eyes.',
    },
  },
} satisfies Dated<Story>

/** Gassed and carried off from the ship: Nami, Sanji, Chopper, Franky. */
export const OFF_THE_SUNNY = {
  episode: 580,
  chapter: 656,
  value: {
    title: { it: 'Gas sulla Sunny', en: 'Gas on the Sunny' },
    body: {
      it: 'Sulla Thousand Sunny Sanji ha preparato da mangiare per Nami, ma quando la chiama trova tutti addormentati. Quella che sembra nebbia è gas. Cerca di raggiungere il Lumacofono per avvertire [[monkey-d-luffy|Rufy]], e si addormenta anche lui. A bordo salgono uomini in tuta protettiva, con le lettere PH addosso. Portano via Nami, Sanji, Chopper e Franky, destinati al loro padrone, e lasciano lì [[brook|Brook]].',
      en: 'On the Thousand Sunny Sanji has cooked for Nami, but when he calls her he finds everyone asleep. What looks like fog is gas. He reaches for the Transponder Snail to warn [[monkey-d-luffy|Luffy]], and falls asleep too. Men in hazmat suits marked PH come aboard. They carry off Nami, Sanji, Chopper and Franky, meant for their master, and leave [[brook|Brook]] where he is.',
    },
  },
} satisfies Dated<Story>

/** The head in the corner and the way out: Nami, Sanji, Chopper, Franky. */
export const OUT_OF_THE_CELL = {
  episode: 582,
  chapter: 657,
  value: {
    title: { it: 'Una testa nella cella', en: 'A head in the cell' },
    body: {
      it: 'Nami, Sanji, Chopper e Franky si risvegliano chiusi in una cella. In un angolo c’è la testa di un uomo tagliata a pezzi, viva e in grado di parlare, e loro la ricompongono come possono. La testa non sopporta i pirati. Franky apre un buco con il suo Radical Beam. Sanji ha capito che l’uomo è un samurai del Paese di Wano, e la testa viene con loro. In fuga, Sanji sfonda una porta a calci, e si ritrovano in una stanza piena di bambini giganteschi.',
      en: 'Nami, Sanji, Chopper and Franky wake up locked in a cell. In a corner there is a man’s head cut into pieces, alive and able to talk, and they put it back together as best they can. The head cannot stand pirates. Franky blasts a way out with his Radical Beam. Sanji has worked out that the man is a samurai from Wano Country, and the head comes with them. On the run, Sanji kicks a door down, and they find themselves in a room full of gigantic children.',
    },
  },
} satisfies Dated<Story>

/**
 * The prisoners in the cage learn who Joker is: Caesar Clown, Monet,
 * Vergo and the six in the cage.
 */
export const PH_CAGE = {
  episode: 599,
  chapter: 673,
  value: {
    title: { it: 'Il vero nome di Joker', en: 'Joker’s real name' },
    body: {
      it: 'Caesar Clown riporta al laboratorio i bambini fuggiti attirandoli con un sacco di caramelle, mentre i suoi prigionieri stanno in gabbia, in catene: Rufy, Robin, Franky, Law, Smoker e Tashigi. Fuori dalle sbarre ci sono Monet e Vergo, il viceammiraglio che comanda la base G-5. Smoker grida che i Marine chiusi fuori moriranno; a Vergo non importa, e dice a Smoker e Tashigi che, ora che sanno chi è, moriranno qui. Law spiega: Vergo lavora per un mediatore della malavita chiamato Joker, come un tempo Law stesso, e Joker è il capo che ha mandato Monet a sorvegliare Caesar e l’uomo per cui Caesar lavora: il suo vero nome è [[donquixote-doflamingo|Donquijote Do Flamingo]].',
      en: 'Caesar Clown lures the runaway children back to the laboratory with a sack of candy, while his prisoners sit in a cage, in chains: Luffy, Robin, Franky, Law, Smoker and Tashigi. Outside the bars stand Monet and Vergo, the vice admiral who commands the G-5 base. Smoker shouts that the Marines shut outside will die; Vergo does not care, and tells Smoker and Tashigi that, now they know who he is, they will die here. Law explains: Vergo works for an underworld broker called Joker, as Law once did himself, and Joker, the boss who sent Monet to watch Caesar and the man Caesar answers to, is really [[donquixote-doflamingo|Donquixote Doflamingo]].',
    },
  },
} satisfies Dated<Story>

/** Violet holds Sanji in the warehouse: Sanji, Viola. */
export const THE_ASSASSIN = {
  episode: 640,
  chapter: 712,
  value: {
    title: { it: 'L’assassina', en: 'The assassin' },
    body: {
      it: 'In un magazzino Violet tiene Sanji in manette, pestato e sanguinante, e ride della sua debolezza per le donne: è un’assassina della famiglia di [[donquixote-doflamingo|Do Flamingo]] e sapeva fin dall’inizio chi fosse. Con lo sguardo gli entra nella mente e scopre che i Pirati di Cappello di Paglia si sono alleati con [[trafalgar-law|Law]]. Cercando il loro piano trova solo le sue fantasie, e grida disgustata. Sanji le dice che stava pensando a lei: quando gli ha chiesto di uccidere un uomo per lei, le sue lacrime erano vere, e lui non dubita mai delle lacrime di una donna. Violet ne resta colpita.',
      en: 'In a warehouse Violet has Sanji in handcuffs, beaten and bloody, and laughs at his weakness for women: she is an assassin of [[donquixote-doflamingo|Doflamingo]]’s family and knew who he was all along. With her eyes she looks into his mind and learns that the Straw Hats have allied with [[trafalgar-law|Law]]. Searching for their plan, she finds only his fantasies, and screams in disgust. Sanji tells her he was thinking of her: when she asked him to kill a man for her, her tears were real, and he never doubts a woman’s tears. Violet is shaken.',
    },
  },
} satisfies Dated<Story>

/** Ordinary chains and a smokescreen: Luffy, Robin, Franky, Law, Smoker, Tashigi. */
export const OUT_OF_THE_CAGE = {
  episode: 603,
  chapter: 677,
  value: {
    title: { it: 'Catene qualunque', en: 'Ordinary chains' },
    body: {
      it: 'Dalla gabbia Law chiede a Franky di dare fuoco a una nave lì sotto. Il fumo li nasconde, e Law si toglie le catene: nel laboratorio aveva sostituito alcune di quelle di agalmatolite con catene normali, nel caso lo avessero catturato. Libera i pirati, poi rimette Smoker e Tashigi nei loro corpi. A Smoker dice che lo scioglierà a una condizione: che dimentichi quello che ha saputo di lui e di Joker. Escono tutti dalla gabbia.',
      en: 'From the cage Law asks Franky to set fire to a ship below them. The smoke hides them, and Law takes his chains off: in the laboratory he had swapped some of the seastone ones for ordinary ones, in case he was caught. He cuts the pirates free, then puts Smoker and Tashigi back in their own bodies. He tells Smoker he will release him on one condition: that he forget what he has learned about him and Joker. They all get out of the cage.',
    },
  },
} satisfies Dated<Story>

/** Shanks sinks the Kid Pirates off Elbaph: Shanks, Kid, Killer. */
export const THE_KID_PIRATES_SINK = {
  episode: 1112,
  chapter: 1079,
  value: {
    title: { it: 'Un colpo solo', en: 'A single blow' },
    body: {
      it: 'A Erbaf i Pirati di Kidd si trovano davanti le ciurme alleate dei Pirati del Rosso. Shanks le manda indietro, e Kidd raccoglie il metallo per un Damned Punk capace di spazzare via l’intera flotta. Shanks arriva prima e lo abbatte con un solo colpo, e Killer, accanto al suo capitano, cade con lui. Il resto della ciurma supplica Shanks di risparmiare Kidd e gli consegna le copie dei Road Poneglyph. Shanks lascia la nave, e [[dorry|Dori]] e [[brogy|Brogi]] la spaccano in due. Kidd cade in mare.',
      en: 'At Elbaph the Kid Pirates find the allied crews of the Red Hair Pirates in their way. Shanks sends them back, and Kid gathers metal for a Damned Punk big enough to wipe out the whole fleet. Shanks gets there first and strikes him down with a single blow, and Killer, beside his captain, falls with him. The rest of the crew beg Shanks to spare Kid and hand over their Road Poneglyph copies. Shanks leaves the ship, and [[dorry|Dorry]] and [[brogy|Brogy]] split it in two. Kid falls into the sea.',
    },
  },
} satisfies Dated<Story>

/** Luffy tells Ivankov who his father is: Monkey D. Dragon, Emporio Ivankov. */
export const A_FRIEND_INSIDE_IMPEL_DOWN = {
  episode: 441,
  chapter: 539,
  value: {
    title: {
      it: 'Un amico dentro Impel Down',
      en: 'A friend inside Impel Down',
    },
    body: {
      it: 'Al livello 5.5 di Impel Down, [[monkey-d-luffy|Rufy]] è di nuovo in piedi e ha una gran fame. Quando dice che Dragon è suo padre, Ivankov ci mette un momento a capire, poi resta sbalordito. Gli chiede da dove viene. Dall’East Blue, risponde Rufy, e Ivankov si ricorda di quando aveva sorpreso Dragon a fissare quel mare. Gli dice di essere un alleato di Dragon, uno dei capi dell’Armata Rivoluzionaria, e che è per questo che l’hanno rinchiuso. Andrà con lui al livello 6, dove è prigioniero [[portgas-d-ace|Ace]]. Loro due e un compagno di Ivankov partono di corsa attraverso il livello 5.',
      en: 'On Impel Down’s level 5.5, [[monkey-d-luffy|Luffy]] is back on his feet and starving. When he says that Dragon is his father, it takes Ivankov a moment to understand, and then he is stunned. He asks Luffy where he comes from. The East Blue, Luffy says, and Ivankov remembers catching Dragon staring out towards that sea. He tells Luffy that he is Dragon’s ally, one of the leaders of the Revolutionary Army, and that this is why he was locked up. He will go with him to level 6, where [[portgas-d-ace|Ace]] is held. The two of them and one of Ivankov’s comrades race off across level 5.',
    },
  },
} satisfies Dated<Story>

/** Zoro and Tashigi beat Monet: Roronoa Zoro, Monet. */
export const SNOW_WOMAN = {
  episode: 613,
  chapter: 687,
  value: {
    title: { it: 'La donna di neve', en: 'The snow woman' },
    body: {
      it: '[[tashigi|Tashigi]] resta a combattere Monet perché è convinta che Zoro non colpirà una donna, e glielo dice in faccia, citando il duello che ebbero anni prima. Zoro nega, si siede e la lascia provare. Quando i denti di Monet si chiudono sulla spalla di Tashigi le apre la guancia con una lama annerita per farla mollare, poi chiede se una delle due abbia mai incontrato una bestia selvatica che prometteva di non mordere. Taglia Monet in due per il lungo senza annerire la lama, così la neve si richiude, e Tashigi la finisce.',
      en: '[[tashigi|Tashigi]] stays to fight Monet because she is sure Zoro will not cut a woman, and says so to his face, citing the duel they had years before. Zoro denies it, sits down and lets her try. When Monet’s teeth close on Tashigi’s shoulder he opens the snow woman’s cheek with a blackened blade to make her let go, then asks whether either of them has ever met a wild animal that promised not to bite. He splits Monet down the middle with the blade left plain, so the snow closes again, and Tashigi finishes her.',
    },
  },
} satisfies Dated<Story>

/** Zoro cuts Pica’s giant down: Roronoa Zoro, Pica. */
export const STONE_GIANT = {
  episode: 719,
  chapter: 778,
  value: {
    event: 'the-stone-giant',
    title: { it: 'Il gigante di pietra', en: 'The stone giant' },
    body: {
      it: 'Il gigante di pietra di Pica avanza verso l’altopiano dove il re [[riku-doldo-iii|Riku]] ha ordinato a tutti gli altri di mettersi in salvo, perché il bersaglio sia soltanto lui. Quando Pica lo deride, Riku risponde che non toglierà una vita per salvare la propria. [[orlumbus|Orlumbus]] scaglia Zoro contro il gigante. Con le lame coperte di haki, Zoro taglia in due il corpo di pietra, poi la metà in cui Pica si è rifugiato, e continua a tagliare finché Pica non è costretto a uscire. Pica si ricopre di haki e giura che Zoro non può tagliarlo; Zoro risponde che conta solo quale haki è più forte, e lo abbatte in volo. Il pugno di [[elizabello-ii|Elizabello]] spazza via quello che resta della pietra.',
      en: 'Pica’s stone giant marches on the plateau where King [[riku-doldo-iii|Riku]] has ordered everyone else to safety, so that he alone is the target. When Pica mocks him, Riku answers that he will not take a life to save his own. [[orlumbus|Orlumbus]] hurls Zoro at the giant. With his blades coated in haki, Zoro cuts the stone body in half, then cuts in two the half Pica has fled into, and keeps cutting until Pica has to come out. Pica coats himself in haki and swears Zoro cannot cut him; Zoro answers that it comes down to whose haki is stronger, and cuts him down in mid-air. [[elizabello-ii|Elizabello]]’s punch blows away what is left of the stone.',
    },
  },
} satisfies Dated<Story>

/** Usopp makes Sugar faint: Usopp, Sugar, Trebol. */
export const TOYS_HUMAN = {
  episode: 677,
  chapter: 743,
  value: {
    title: {
      it: 'I giocattoli tornano umani',
      en: 'The toys turn human again',
    },
    body: {
      it: 'A Dressrosa i nani lo credono l’eroe venuto a salvarli, e lui glielo lascia credere, come sempre. Il piano è far mangiare a Sugar un finto acino di spezia piccantissima: se sviene, ogni giocattolo è libero, e i giocattoli un tempo erano persone dimenticate da chiunque le amasse. Il piano fallisce, i nani cadono e [[nico-robin|Nico Robin]] diventa un giocattolo. Usop scappa. Poi sente Trebol deriderli mentre loro continuano a credere in lui, torna indietro, confessa ogni bugia e attacca. Viene pestato. Sugar gli spinge in bocca il finto acino, e la smorfia che gli deforma la faccia la spaventa a tal punto che sviene: in tutta l’isola i giocattoli tornano umani.',
      en: 'In Dressrosa the dwarves take him for the hero who has come to save them, and he lets them, as always. The plan is to make Sugar eat a fake grape of searing-hot spice: if she passes out, every toy is freed, and the toys were once people forgotten by all who loved them. The plan fails, the dwarves fall and [[nico-robin|Nico Robin]] becomes a toy. Usopp runs. Then he hears Trebol mock them while they still believe in him, turns back, confesses every lie and attacks. He is beaten flat. Sugar shoves the fake grape into his mouth, and the grimace that twists his face frightens her so badly she faints: across the island, the toys turn human again.',
    },
  },
} satisfies Dated<Story>

/** Usopp’s shot at the palace window: Usopp, Sugar. */
export const PALACE_SHOT = {
  episode: 697,
  chapter: 758,
  value: {
    event: 'a-shot-into-the-palace',
    title: { it: 'Un tiro verso il palazzo', en: 'A shot into the palace' },
    body: {
      it: 'Con [[violet|Viola]] a guidare la mira, Usop punta contro Sugar attraverso una finestra del palazzo. Lei sta per raggiungere [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]]. Poco prima di tirare, Usop percepisce dove si trovano tutti e tre. Il suo tiro porta il disegno di [[kanjuro|Kanjuro]] che riproduce la faccia che ha già spaventato Sugar. Lei lo vede e perde di nuovo i sensi.',
      en: 'With [[violet|Viola]] guiding his aim, Usopp lines up a shot at Sugar through a palace window. She is about to reach [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]]. Just before he fires, he senses where all three are. His shot carries [[kanjuro|Kanjuro]]’s drawing of the face that frightened Sugar before. She sees it and passes out again.',
    },
  },
} satisfies Dated<Story>

/** Sanji leaves Zou inside Bege, Caesar with him: Sanji, Caesar Clown. */
export const OFF_TO_MEET = {
  episode: 764,
  chapter: 813,
  value: {
    title: { it: 'Va a incontrare una donna', en: 'Off to meet a woman' },
    body: {
      it: 'Sanji chiede a Bege carta e penna, scrive un biglietto e lo dà a [[nami|Nami]]: deve sistemare da solo una questione di famiglia. Poi getta i compagni incatenati fuori dal corpo di [[capone-bege|Bege]], lasciando in catene soltanto Caesar, e punta una pistola alla testa di Caesar. Ha capito tutto: chi ha reso la sua taglia valida solo da vivo è chi organizza il matrimonio, quindi gli uomini di Bege non possono toccarlo. Andrà, se la sua ciurma viene risparmiata. Alle spalle di Bege compare [[nekomamushi|Gatto-vipera]]. Sanji promette di tornare, e Bege fugge con lui e Caesar dentro di sé. Il biglietto dice che va a incontrare una donna, e che tornerà.',
      en: 'Sanji asks Bege for pen and paper, writes a note and gives it to [[nami|Nami]]: he must settle a matter of his family alone. Then he throws his chained crewmates out of [[capone-bege|Bege]]’s body, leaving only Caesar in chains, and holds a gun to Caesar’s head. He has worked it out: whoever made his bounty valid only alive is the one arranging the wedding, so Bege’s men cannot touch him. He will go, if his crew is spared. [[nekomamushi|Nekomamushi]] appears behind Bege. Sanji promises to come back, and Bege runs, with Sanji and Caesar inside him. His note says he is going to meet a woman, and will be back.',
    },
  },
} satisfies Dated<Story>

/** Luffy sends Caesar through the gate: Monkey D. Luffy, Caesar Clown. */
export const CAESAR_GATE = {
  episode: 618,
  chapter: 692,
  value: {
    title: {
      it: 'Caesar oltre il portone',
      en: 'Caesar goes through the gate',
    },
    body: {
      it: 'Caesar Clown chiede pietà e offre a Rufy un posto nella sua organizzazione. Rufy lo colpisce allo stomaco e lo scaglia oltre il portone che dà sul passaggio di fuga. Quando [[trafalgar-law|Law]] gli chiede dov’è Caesar, Rufy indica il corridoio. Law gli ricorda che erano venuti per catturarlo.',
      en: 'Caesar Clown begs for mercy and offers Luffy a place in his operation. Luffy strikes him in the stomach and sends him flying through the gate to the escape passage. When [[trafalgar-law|Law]] asks where Caesar is, Luffy points down the corridor. Law reminds him they came to capture Caesar.',
    },
  },
} satisfies Dated<Story>

/** The third eye at the altar: Sanji, Pudding. */
export const FIRST_TO_SAY_IT = {
  episode: 832,
  chapter: 862,
  value: {
    title: { it: 'Il primo a dirlo', en: 'The first to say it' },
    body: {
      it: 'All’altare, quando il velo si alza, Pudding scopre a Sanji il terzo occhio in mezzo alla fronte, la pistola già pronta sotto il bianco dell’abito: è il momento stabilito per ucciderlo. Ma Sanji, invece di indietreggiare, le dice che quell’occhio è bellissimo. Nessuno gliel’aveva mai detto, nemmeno sua madre, che anzi le aveva sempre ordinato di nasconderlo dietro la frangia. Pudding crolla in ginocchio in lacrime, incapace in quell’istante di premere il grilletto sul primo che ha trovato bello ciò che tutti le hanno insegnato a odiare di sé.',
      en: 'At the altar, when the veil is lifted, Pudding shows Sanji the third eye in the middle of her forehead, the gun already ready under her white dress: this is the moment set for killing him. But Sanji, instead of recoiling, tells her that eye is beautiful. No one had ever said that to her, not even her own mother, who had always ordered her to keep it hidden under her bangs. Pudding collapses to her knees in tears, unable in that instant to pull the trigger on the first person who called beautiful what everyone taught her to hate about herself.',
    },
  },
} satisfies Dated<Story>

/** Luffy and Kid at hard labour in the Udon mine: Luffy, Kid. */
export const FIVE_BLOCKS = {
  episode: 918,
  chapter: 926,
  value: {
    title: {
      it: 'Un dango ogni cinque blocchi',
      en: 'A dumpling for five blocks',
    },
    body: {
      it: 'Nella miniera-prigione di Udon Rufy e Kidd sono messi ai lavori forzati. Trascinano enormi blocchi di pietra in cambio di cibo: ogni cinque blocchi un solo dango. Kidd lavora così in fretta che lo pagano con una montagna di dango. Tutti e due hanno giurato di farla pagare a [[kaido|Kaido]].',
      en: 'In the prison mine of Udon Luffy and Kid are put to hard labour. They haul huge blocks of stone in exchange for food: a single dumpling for every five blocks. Kid works so fast that he is paid with a mountain of dumplings. Both of them have sworn to make [[kaido|Kaido]] pay.',
    },
  },
} satisfies Dated<Story>

/** The prisoners rise and the Udon mine falls: Luffy, Hyogoro. */
export const UDON_FALLS = {
  episode: 949,
  chapter: 949,
  value: {
    event: 'udon-falls',
    title: { it: 'Udon cade', en: 'Udon falls' },
    body: {
      it: 'Le guardie di Udon sparano sui prigionieri proiettili carichi di un virus che brucia il corpo e si trasmette al tatto, e i contagiati si rivoltano contro il gruppo di Rufy: senza la loro ribellione non sarebbe successo niente. Allora Rufy abbraccia i malati e prende il virus su di sé. Ha fatto una promessa, dice: un Paese di Wano dove nessuno patisca più la fame. Ognuno scelga da che parte stare. Quando Rufy annoda la proboscide dell’elefante di [[babanuki|Babanuki]], la granata del direttore gli esplode dentro, e i prigionieri insorgono e travolgono [[daifugo|Daifugo]]. Udon è loro.',
      en: 'Udon’s guards fire bullets into the prisoners carrying a virus that burns the body and spreads at a touch, and the infected turn on Luffy’s group: none of this would have happened without their rebellion. So Luffy wraps his arms around the sick and takes the virus on himself. He has made a promise, he says: a Wano where nobody goes hungry again. Each of them must choose a side. When Luffy knots the trunk of [[babanuki|Babanuki]]’s elephant, the warden’s own shell goes off inside him, and the prisoners rise and overwhelm [[daifugo|Daifugo]]. Udon is theirs.',
    },
  },
} satisfies Dated<Story>

/** Reiju tells Sanji to run, his cuffs are fakes: Sanji, Reiju. */
export const FAKE_CUFFS = {
  episode: 820,
  chapter: 852,
  value: {
    title: { it: 'Manette finte', en: 'Fake cuffs' },
    body: {
      it: 'In infermeria Reiju dice a Sanji di scappare e di lasciare che la loro famiglia sia massacrata alle nozze. Germa sa solo distruggere, dice, e il mondo non ne ha bisogno. Lei ha avuto la sua parte in quello che Germa ha fatto e non può disobbedire al loro padre, [[vinsmoke-judge|Judge]], quindi morirà con gli altri. Sanji non se ne va. Allora lei gli rivela che le manette esplosive ai suoi polsi sono finte: le ha scambiate lei. Può tornare da [[monkey-d-luffy|Rufy]] e dai suoi amici.',
      en: 'In the infirmary Reiju tells Sanji to run and leave their family to be massacred at the wedding. All Germa does is destroy, she says, and the world does not need it. She has had her part in what it has done and cannot disobey their father, [[vinsmoke-judge|Judge]], so she will die with the others. Sanji does not leave. Then she tells him that the exploding cuffs on his wrists are fakes: she swapped them herself. He can go back to [[monkey-d-luffy|Luffy]] and his friends.',
    },
  },
} satisfies Dated<Story>

/** Big Mom’s army takes them prisoner: Luffy, Nami. */
const TAKEN_BY_THE_ARMY = {
  episode: 811,
  chapter: 846,
  value: {
    event: 'taken-by-the-army',
    title: { it: 'Presi dall’esercito', en: 'Taken by the army' },
    body: {
      it: 'Alle porte di Sweet City Rufy non lascia il posto dove ha promesso di aspettare [[sanji|Sanji]], nemmeno con l’esercito di [[charlotte-linlin|Big Mom]] addosso. Il potere di Galette tiene ferma Nami. Rufy si lancia contro [[charlotte-opera|Opera]], ma uno dei figli di Big Mom lo intrappola nel mondo di un libro, e altri due lo prendono a pugni dai due lati. Rufy crolla. Quando l’esercito se ne va con i due prigionieri, Rufy si aggrappa al terreno per non farsi spostare, e uno dei pirati di Big Mom deve pestarlo per portarlo via.',
      en: 'Outside Sweet City, Luffy will not leave the spot where he promised to wait for [[sanji|Sanji]], even with [[charlotte-linlin|Big Mom]]’s army upon him. Galette’s power holds Nami where she is. Luffy goes for [[charlotte-opera|Opera]], but one of Big Mom’s sons traps him in the world of a book, and two more punch him from both sides. He falls. When the army leaves with its two prisoners, Luffy clings to the ground so as not to be moved, and one of Big Mom’s pirates has to stamp on him to take him away.',
    },
  },
} satisfies Dated<Story>

/** Jinbe burns the book that holds them: Luffy, Nami, Jinbe. */
export const PRISONER_LIBRARY = {
  episode: 819,
  chapter: 852,
  value: {
    title: { it: 'La biblioteca dei prigionieri', en: 'The Prisoner Library' },
    body: {
      it: 'Nella biblioteca dei prigionieri di Whole Cake Island Rufy è pronto a strapparsi le mani pur di uscire dal libro che imprigiona lui e Nami, mentre [[charlotte-opera|Opera]] minaccia di sparare a Nami ogni cinque secondi se non rivela il nascondiglio di una fuggitiva. Jinbe non ha il permesso di stare nel castello, ma entra, chiede scusa e abbatte Opera con un solo colpo. Poi dà fuoco al libro, e i due prigionieri sono liberi. I suoi Pirati del Sole sono al servizio di [[charlotte-linlin|Big Mom]], spiega, ma lui intende ribellarsi. Rufy non si ferma con loro: corre fuori dalla biblioteca.',
      en: 'In the Prisoner Library on Whole Cake Island, Luffy is ready to tear his own hands off to get out of the book that holds him and Nami, while [[charlotte-opera|Opera]] threatens to shoot Nami every five seconds unless she gives away a fugitive’s hiding place. Jinbe is not allowed in the chateau, but he walks in, apologises and drops Opera with a single blow. Then he sets fire to the book, and the two prisoners are free. His Sun Pirates serve [[charlotte-linlin|Big Mom]], he tells them, but he means to rebel against her. Luffy does not stay with them: he rushes out of the library.',
    },
  },
} satisfies Dated<Story>

/** Galette binds them on the chateau’s roof: Luffy, Sanji, Reiju. */
export const HELD_ON_THE_ROOF = {
  episode: 842,
  chapter: 871,
  value: {
    title: { it: 'Bloccati sul tetto', en: 'Held on the roof' },
    body: {
      it: 'Mentre [[caesar-clown|Caesar]] cerca di portare via in volo [[capone-bege|Bege]], Rufy, Sanji e Reiju restano sul tetto a trattenere i Pirati di Big Mom. Rufy ha esaurito il Gear 4, e vengono sopraffatti. Galette blocca tutti e tre dove si trovano, e [[charlotte-smoothie|Smoothie]] e [[charlotte-daifuku|Daifuku]] si fanno avanti. Anche gli altri Vinsmoke sono battuti, e [[charlotte-linlin|Big Mom]] si prepara a giustiziarli tutti.',
      en: 'While [[caesar-clown|Caesar]] tries to fly [[capone-bege|Bege]] away, Luffy, Sanji and Reiju stay on the roof to hold off the Big Mom Pirates. Luffy’s Gear 4 has run out, and they are overwhelmed. Galette binds the three of them where they stand, and [[charlotte-smoothie|Smoothie]] and [[charlotte-daifuku|Daifuku]] close in. The rest of the Vinsmokes are beaten too, and [[charlotte-linlin|Big Mom]] gets ready to execute them all.',
    },
  },
} satisfies Dated<Story>

/** The chateau falls and they get away: Luffy, Sanji, Reiju. */
export const OUT_OF_THE_CASTLE = {
  episode: 843,
  chapter: 872,
  value: {
    title: {
      it: 'Fuori dal castello che crolla',
      en: 'Out of the falling castle',
    },
    body: {
      it: 'Prima che [[charlotte-linlin|Big Mom]] possa finirli, un’esplosione alla base dello Whole Cake Chateau fa crollare l’intero castello, e i Pirati di Big Mom precipitano con lui. Rufy, Sanji e Reiju sono liberi dai legami. Sanji porta via Rufy, [[caesar-clown|Caesar]] mette in salvo l’alleanza in volo, e i Vinsmoke fuggono con loro. Alle loro spalle il castello che cade si trasforma in una torta morbida.',
      en: 'Before [[charlotte-linlin|Big Mom]] can finish them, an explosion at the foot of Whole Cake Chateau brings the whole castle down, and the Big Mom Pirates fall with it. Luffy, Sanji and Reiju are free of the bonds. Sanji gets Luffy away, [[caesar-clown|Caesar]] flies the alliance off, and the Vinsmokes escape with them. Behind them the falling castle turns into soft cake.',
    },
  },
} satisfies Dated<Story>

/** Big Mom’s homies seize them in Kaido’s castle: Nami, Carrot. */
export const CAUGHT_BY_HOMIES = {
  episode: 993,
  chapter: 985,
  value: {
    title: { it: 'Prese', en: 'Caught' },
    body: {
      it: 'A Onigashima, Carrot, Nami e [[shinobu|Shinobu]] si staccano dall’alleanza per cercare [[momonosuke|Momonosuke]] nel castello di [[kaido|Kaido]]. [[prometheus|Prometheus]] le avvista, e [[charlotte-linlin|Big Mom]], che rivuole [[zeus|Zeus]] da Nami, le insegue per i corridoi creando nuovi homie al suo passaggio. Scappano, ma gli homie le raggiungono. Carrot e Nami vengono afferrate e tenute strette.',
      en: 'On Onigashima, Carrot, Nami and [[shinobu|Shinobu]] break away from the alliance to search [[kaido|Kaido]]’s castle for [[momonosuke|Momonosuke]]. [[prometheus|Prometheus]] spots them, and [[charlotte-linlin|Big Mom]], who wants [[zeus|Zeus]] back from Nami, comes after them through the halls, making new homies as she goes. They run, but the homies catch up with them. Carrot and Nami are seized and held fast.',
    },
  },
} satisfies Dated<Story>

/** They break free of the homies: Nami, Carrot. */
export const FREE_OF_THE_HOMIES = {
  episode: 996,
  chapter: 987,
  value: {
    title: { it: 'Di nuovo libere', en: 'Free again' },
    body: {
      it: 'Carrot e Nami sono ancora nella stretta degli homie di [[charlotte-linlin|Big Mom]], mentre la battaglia di Onigashima infuria nel castello di [[kaido|Kaido]]. Poi colgono il momento e reagiscono insieme: Carrot scarica l’elettro sugli homie e Nami li colpisce con i suoi fulmini. Gli homie mollano la presa, e le due sono di nuovo libere in mezzo alla battaglia.',
      en: 'Carrot and Nami are still in the grip of [[charlotte-linlin|Big Mom]]’s homies while the battle for Onigashima rages through [[kaido|Kaido]]’s castle. Then they see their chance and strike back together: Carrot sends electro through the homies and Nami hits them with her lightning. The homies let go, and the two of them are free again in the middle of the fighting.',
    },
  },
} satisfies Dated<Story>

/**
 * The dated stories for characters introduced in this saga. Each entry is
 * filed at the first episode by whose end its full account is known.
 */
export const eastBlueChronicles = {
  'monkey-d-luffy': [
    {
      episode: 1,
      value: {
        event: 'a-boy-in-a-barrel',
        title: { it: 'Un ragazzo in una botte', en: 'A boy in a barrel' },
        body: {
          it: 'Un ragazzo esce da una botte, affamato e allegro, e chiede dove si trova. È Rufy, solo, con un cappello di paglia e una barca perduta in un vortice. Incontra [[koby|Kobi]], il mozzo che lucida il ponte per [[alvida|Alvida]] e non ha mai osato andarsene, e gli chiede che cosa vorrebbe fare davvero della sua vita. Quando Alvida cala la mazza di ferro su di loro, il corpo di Rufy si allunga come gomma e lui la stende con un solo pugno. Poi dice a Kobi, con semplicità, che diventerà il Re dei Pirati.',
          en: 'A boy climbs out of a barrel, hungry and cheerful, asking where he is. He is Luffy, alone, with a straw hat and a boat lost to a whirlpool. He meets [[koby|Koby]], the cabin boy who scrubs the deck for [[alvida|Alvida]] and has never dared to leave, and asks him what he really wants to do with his life. When Alvida swings her iron club at them, Luffy’s body stretches like rubber and he knocks her out with a single punch. Then he tells Koby, plainly, that he will become King of the Pirates.',
        },
      },
    },
    {
      episode: 5,
      chapter: 9,
      value: {
        title: { it: 'Consegnato a Bagy', en: 'Handed over to Buggy' },
        body: {
          it: '[[nami|Nami]] dice a Rufy che è una ladra e deruba i pirati. È anche una navigatrice, e Rufy le chiede di entrare nella sua ciurma. Lei odia i pirati e rifiuta. Poi gli dice che andrà con lui se prima lui la accompagna da [[buggy|Bagy]]. È un inganno: lo lega con una corda e lo consegna a Bagy, che lo fa chiudere in una gabbia.',
          en: '[[nami|Nami]] tells Luffy that she is a thief who steals from pirates. She is a navigator too, and Luffy asks her to join his crew. She hates pirates and refuses. Then she says she will go with him if he first comes with her to see [[buggy|Buggy]]. It is a trick: she ties him up with a rope and hands him over to Buggy, who has him shut in a cage.',
        },
      },
    },
    {
      episode: 6,
      chapter: 12,
      value: {
        title: {
          it: 'La chiave in bocca al cane',
          en: 'The dog that ate the key',
        },
        body: {
          it: '[[roronoa-zoro|Zoro]], ferito, porta via Rufy dagli uomini di [[buggy|Bagy]] con tutta la gabbia, fino a un negozio di cibo per animali. [[nami|Nami]] arriva con la chiave, ma [[chouchou|Shushu]], il cane di guardia al negozio, la ingoia prima che qualcuno possa usarla. Poi uno degli uomini di Bagy arriva in groppa a un leone e lo aizza contro Rufy. Il leone sfonda la gabbia, e Rufy è libero.',
          en: '[[roronoa-zoro|Zoro]], wounded, gets Luffy away from [[buggy|Buggy]]’s men, cage and all, as far as a pet-food shop. [[nami|Nami]] comes with the key, but [[chouchou|Chouchou]], the dog guarding the shop, swallows it before anyone can use it. Then one of Buggy’s men rides up on a lion and sets it on Luffy. The lion smashes the cage, and Luffy is free.',
        },
      },
    },
    {
      episode: 8,
      value: {
        title: {
          it: 'La palla di Bagy torna indietro',
          en: 'The cannonball comes back',
        },
        body: {
          it: 'Al Villaggio di Orange [[buggy|Bagy]] spara una Palla di Bagy contro la ciurma, ma il corpo di gomma di Rufy assorbe il colpo e lo rimanda indietro contro i suoi stessi uomini. Poco dopo Bagy sorprende [[nami|Nami]] mentre porta via il suo tesoro e si scompone in pezzi con il suo frutto per proteggersi dai pugni di Rufy. Nami lega le sue membra sparse con una corda, riducendolo a poco più di un torso, e Rufy lo scaraventa fuori dalla città con un Gomu Gomu no Bazooka, in pezzi e sconfitto.',
          en: 'At Orange Town [[buggy|Buggy]] fires a Buggy Ball at the crew, but Luffy’s rubber body swallows the blast and flings it straight back into his own men. Moments later Buggy catches [[nami|Nami]] making off with his treasure and splits himself into floating pieces with his fruit to dodge Luffy’s fists. Nami ropes his scattered limbs together, leaving him barely more than a torso, and Luffy finishes him with a Gomu Gomu Bazooka, blasting him clean out of town in pieces.',
        },
      },
    },
    {
      episode: 17,
      chapter: 40,
      value: {
        event: 'kuro-goes-down',
        title: { it: 'Kuro va al tappeto', en: 'Kuro goes down' },
        body: {
          it: 'Sul pendio sopra la costa nord, [[kuro|Kuro]], il maggiordomo che voleva il patrimonio di [[kaya|Kaya]], affronta Rufy con i suoi artigli, muovendosi troppo in fretta per essere visto e colpendo anche la propria ciurma quando gli sta tra i piedi. Rufy si prende un’artigliata sul petto, ma afferra Kuro e lo stringe con braccia e gambe così che non possa muoversi. Poi tira indietro la testa e la sbatte contro quella di Kuro. Kuro va al tappeto. Rufy lo rilancia ai Pirati del Gatto Nero, che portano via il loro capitano dal villaggio.',
          en: 'On the slope above the north coast, [[kuro|Kuro]], the butler who wanted [[kaya|Kaya]]’s fortune, fights Luffy with his Cat Claws, moving too fast to be seen and cutting through his own crew when they are in the way. Luffy takes a slash across the chest, but he grabs Kuro and wraps his arms and legs around him so that he cannot move. Then he pulls his head back and smashes it into Kuro’s. Kuro goes down. Luffy throws him back to the Black Cat Pirates, and they carry their captain away from the village.',
        },
      },
    },
    {
      episode: 29,
      chapter: 66,
      value: {
        title: {
          it: 'L’armatura di Creek si spezza',
          en: 'Krieg’s armour breaks',
        },
        body: {
          it: '[[gin|Gin]] rilancia a Rufy la maschera antigas che lui gli ha dato e respira lui stesso il gas velenoso di [[don-krieg|Don Creek]]. Furioso perché Creek ha gasato un suo uomo, Rufy carica sotto una pioggia di punte e sfonda con un pugno il mantello chiodato di Creek. Spezza la lama della sua lancia esplosiva, risale un albero tra le esplosioni e frantuma la sua armatura d’acciaio con un Gomu Gomu no Bazooka. Creek lo avvolge in una rete di ferro per annegarlo. Rufy libera le gambe, gli stringe la testa con i piedi e lo schianta contro il Baratie. Creek perde i sensi, e [[sanji|Sanji]] tira fuori Rufy dal mare.',
          en: '[[gin|Gin]] throws back the gas mask Luffy gave him and breathes in [[don-krieg|Don Krieg]]’s poison gas himself. Angry that Krieg would gas his own man, Luffy charges through a hail of spikes and punches straight through Krieg’s spiked cloak. He shatters the blade of Krieg’s exploding spear, runs up a mast through the blasts, and breaks Krieg’s steel armour with a Gomu Gomu no Bazooka. Krieg wraps him in an iron net to drown him. Luffy frees his legs, grips Krieg’s head with his feet and slams him into the Baratie. Krieg is knocked out, and [[sanji|Sanji]] pulls Luffy out of the sea.',
        },
      },
    },
    {
      episode: 43,
      value: {
        title: {
          it: 'Arlong Park crolla su di lui',
          en: 'Arlong Park comes down on him',
        },
        body: {
          it: 'Rufy vede la penna di [[nami|Nami]] coperta del suo stesso sangue e capisce fino a dove [[arlong|Arlong]] l’abbia sfruttata come cartografa. Prima ancora di colpirlo spezza a mani nude la sua spada a sega, poi fa a pezzi ogni mappa e mobile della sala. Arlong morde la sua spalla e gli spacca il naso in risposta, poi tenta lo Squalo coi Denti; Rufy lo schiaccia con un Gomu Gomu no Ono attraverso i piani del palazzo, che crolla sulle sue macerie. Uscendo da sotto le macerie, dichiara Nami un membro della ciurma.',
          en: 'Luffy sees [[nami|Nami]]’s old pen soaked in her own blood and understands exactly how [[arlong|Arlong]] used her as his cartographer. Before he even lands a punch he snaps the fish-man’s sawtooth blade bare-handed, then wrecks every map and stick of furniture in the room. Arlong bites his shoulder and gets his nose broken for it, then tries his Shark on Tooth; Luffy answers with a Gomu Gomu Axe that drives him through the floors below, and the building comes down on top of him. Climbing out of the rubble, Luffy calls Nami a member of his crew.',
        },
      },
    },
    {
      episode: 45,
      value: {
        title: { it: 'Trenta milioni di berry', en: 'Thirty million berries' },
        body: {
          it: 'Un gabbiano postino lascia cadere il giornale sul ponte e dal fascio scivola un foglio: una taglia con la faccia sorridente di Rufy e la cifra di trenta milioni di berry, la più alta di tutto l’East Blue. Arriva pochi giorni dopo Arlong Park: [[arlong|Arlong]], l’uomo-pesce che per otto anni ha dominato l’isola di [[nami|Nami]], è a terra, e Nami è entrata nella ciurma per davvero. La Marina adesso lo chiama Rufy Cappello di Paglia. Lui è felicissimo; gli altri capiscono che da oggi ogni porto conoscerà la faccia del loro capitano. La prossima tappa è Rogue Town, dove [[gold-roger|Gold Roger]] è nato ed è stato giustiziato.',
          en: 'A News Coo drops the morning paper on the deck, and a sheet slips out of it: a wanted poster with Luffy’s grinning face and the figure of thirty million berries, the highest bounty in all the East Blue. It comes only days after Arlong Park: [[arlong|Arlong]], the fish-man who ruled [[nami|Nami]]’s island for eight years, is down, and Nami has joined the crew for good. The Marines now call him Straw Hat Luffy. He is delighted; the others understand that from now on every port will know their captain’s face. The next stop is Loguetown, where [[gold-roger|Gold Roger]] was born and executed.',
        },
      },
    },
    {
      episode: 52,
      chapter: 100,
      value: {
        event: 'lightning-on-the-scaffold',
        title: {
          it: 'Un fulmine sul patibolo',
          en: 'Lightning on the scaffold',
        },
        body: {
          it: 'Sul palco dove [[gold-roger|Gold Roger]] fu giustiziato, [[cabaji|Kabaji]] blocca Rufy nei ceppi mentre [[buggy|Bagy]] annuncia che lo giustizierà proprio lì, davanti alla folla. Quando gli viene concessa un’ultima parola, Rufy non chiede pietà: dichiara che diventerà il Re dei Pirati, e ride mentre la lama di Bagy scende verso il suo collo. Un fulmine colpisce Bagy e il patibolo un istante prima che la spada lo tocchi; il palco prende fuoco e crolla, e Rufy si ritrova in piedi, illeso, con il cappello di paglia che gli cade di nuovo in testa sotto la pioggia.',
          en: 'On the platform where [[gold-roger|Gold Roger]] was executed, [[cabaji|Cabaji]] locks Luffy in the stocks while [[buggy|Buggy]] announces he’ll execute him on that very spot, in front of the crowd. Given one last word, Luffy asks for no mercy: he declares he will become the Pirate King, and laughs as Buggy’s blade starts down toward his neck. Lightning strikes Buggy and the platform an instant before the sword touches him; the scaffold catches fire and collapses, and Luffy is left standing, unharmed, his straw hat dropping back onto his head as the rain begins to fall.',
        },
      },
    },
    {
      episode: 63,
      chapter: 105,
      value: {
        title: { it: 'Un rivale per Lovon', en: 'A rival for Laboon' },
        body: {
          it: '[[crocus|Crocus]] spiega alla ciurma perché [[laboon|Lovon]] si scaglia contro la Red Line: cinquant’anni fa una ciurma di pirati ha lasciato la giovane balena al capo promettendo di tornare, e non è mai tornata. Lovon non dà ascolto a chi gli dice che non verranno più. Rufy strappa l’albero maestro della Going Merry e attacca la balena. Dopo qualche colpo dichiara un pareggio: percorrerà tutta la Rotta Maggiore e tornerà per la rivincita, e Lovon dovrà aspettare lui. Per suggellare la promessa, Rufy dipinge il suo Jolly Roger sulla fronte piena di cicatrici della balena, e Lovon piange.',
          en: '[[crocus|Crocus]] tells the crew why [[laboon|Laboon]] rams the Red Line: fifty years ago a crew of pirates left the young whale at the cape and promised to come back, and they never did. Laboon will not listen to anyone who says they are not coming. Luffy tears the mast off the Going Merry and starts a fight with the whale. After a few blows he calls it a draw: he will sail the whole Grand Line and come back for the rematch, and Laboon has to wait for him. To seal the promise, Luffy paints his Jolly Roger on the whale’s scarred forehead, and Laboon cries.',
        },
      },
    },
    {
      episode: 66,
      chapter: 112,
      value: {
        title: { it: 'Rufy contro Zoro', en: 'Luffy against Zoro' },
        body: {
          it: 'Rufy si sveglia nella notte e trova gli abitanti che [[roronoa-zoro|Zoro]] ha messo al tappeto. Si convince che Zoro abbia aggredito le persone che li hanno sfamati, e non lo lascia spiegare: si scaglia contro il suo spadaccino con tutte le sue forze. Zoro, che sta cercando di tenere due agenti della Baroque Works lontani dalla ragazza a cui danno la caccia, deve invece schivare i pugni del suo capitano. I due agenti finiscono in mezzo allo scontro. Quando provano ancora a intromettersi, Rufy e Zoro li scaraventano via insieme.',
          en: 'Luffy wakes in the night and finds the townspeople [[roronoa-zoro|Zoro]] has cut down. He decides that Zoro attacked the people who fed them, and he will not let him explain: he goes at his own swordsman with everything he has. Zoro, who is trying to keep two Baroque Works agents away from the girl they are hunting, has to dodge his captain’s punches instead. The two agents end up in the middle of the fight. When they try once more to interfere, Luffy and Zoro send them flying together.',
        },
      },
    },
    {
      episode: 73,
      chapter: 120,
      value: {
        title: { it: 'Il duello truccato', en: 'The duel is rigged' },
        body: {
          it: 'Rufy cerca di impedire a [[dorry|Dori]], ancora ferito, di tornare a combattere. Il gigante lo blocca sotto una roccia e va lo stesso al duello. [[mr-3|Mr. Three]] fa scivolare Dori e dà a [[brogy|Brogi]] l’occasione di colpirlo. Rufy grida quando Dori cade. Mentre Brogi piange per la vittoria, Mr. Three gli blocca i piedi nella cera.',
          en: 'Luffy tries to stop [[dorry|Dorry]] from going back to his duel while he is still injured. The giant pins him under a rock and goes to fight anyway. [[mr-3|Mr. 3]] makes Dorry slip, giving [[brogy|Brogy]] an opening to strike. Luffy shouts when Dorry falls. As Brogy weeps over his victory, Mr. 3 traps his feet in wax.',
        },
      },
    },
    {
      episode: 83,
      chapter: 138,
      value: {
        title: { it: 'Su per la parete', en: 'Up the cliff' },
        body: {
          it: 'Portandosi sulla schiena [[nami|Nami]], malata, e [[sanji|Sanji]], ferito, Rufy si dirige verso il castello dove vive [[kureha|Kureha]], l’unico medico dell’isola. Lungo la strada [[wapol|Wapol]] e due dei suoi uomini lo attaccano, e Rufy non può reagire senza mettere in pericolo i due che porta. Un branco di lapahn, per ripagarlo di averne salvato uno poco prima, trattiene Wapol. Ai piedi della montagna la parete è quasi verticale. Rufy la scala lo stesso, e dopo ore di arrampicata arriva in cima. Lì crolla, e mentre sta per cadere giù dal bordo, una mano pelosa lo afferra.',
          en: 'Carrying the sick [[nami|Nami]] and the injured [[sanji|Sanji]] on his back, Luffy heads for the castle where [[kureha|Kureha]], the island’s only doctor, lives. [[wapol|Wapol]] and two of his men attack him on the way, and Luffy cannot fight back without putting the two he carries at risk. A herd of lapahns, repaying him for saving one of them earlier, holds Wapol back. At the foot of the mountain the cliff is almost vertical. Luffy climbs it anyway, and after hours of climbing he reaches the top. There he collapses, and as he is about to fall back over the edge, a furry hand catches him.',
        },
      },
    },
    {
      episode: 89,
      chapter: 151,
      value: {
        event: 'a-flag-wapol-may-not-touch',
        title: {
          it: 'Una bandiera che Wapol non può toccare',
          en: 'A flag Wapol may not touch',
        },
        body: {
          it: 'Dentro il castello [[wapol|Wapol]] se la prende con [[nami|Nami]], e Rufy lo ferma. Wapol corre all’armeria per mangiarne le armi, ma Nami gli ha già rubato la chiave, e il grande cannone sul tetto è pieno soltanto di uccelli. Messo alle strette, avverte Rufy che colpire un re è un crimine contro il Governo Mondiale. A Rufy non importa. Wapol gli spara una cannonata dalla bocca, e Rufy esce dal fumo illeso. Poi Wapol allunga la mano verso la bandiera di [[hiluluk|Hirurukù]] sul castello. Rufy gli dice che non ha il diritto di toccarla e lo spedisce lontano con un Gomu Gomu no Bazooka.',
          en: 'Inside the castle [[wapol|Wapol]] goes after [[nami|Nami]], and Luffy stops him. Wapol runs for the armoury to eat its weapons, but Nami has already stolen the key, and the great cannon on the roof holds nothing but birds. Cornered, he warns Luffy that striking a king is a crime against the World Government. Luffy does not care. Wapol fires a cannon from his own mouth, and Luffy comes out of the smoke unhurt. Then Wapol reaches for [[hiluluk|Hiluluk]]’s flag on the castle. Luffy tells him he has no right to touch it and sends him flying with a Gomu Gomu no Bazooka.',
        },
      },
    },
    {
      episode: 106,
      chapter: 169,
      value: {
        event: 'the-vip-room-is-a-trap',
        title: {
          it: 'La sala VIP è una trappola',
          en: 'The VIP room is a trap',
        },
        body: {
          it: 'Rufy irrompe nel casinò di [[crocodile|Crocodile]] a Rainbase gridando il suo nome, con [[smoker|Smoker]] alle calcagna. Le guardie non riescono a fermarlo, e il personale accompagna la ciurma in una sala VIP. È una trappola: cadono in una gabbia, e Smoker cade con loro. Smoker spiega che le sbarre sono di agalmatolite, il mare in forma solida, che toglie le forze a chi ha mangiato un frutto del diavolo come fa il mare. Poi Crocodile entra e li saluta da fuori.',
          en: 'Luffy bursts into [[crocodile|Crocodile]]’s casino in Rainbase shouting for him, with [[smoker|Smoker]] right behind. The guards cannot stop him, and the staff lead the crew to a VIP room. It is a trap: they fall into a cage, and Smoker falls with them. Smoker explains that the bars are seastone, the sea in solid form, which drains a devil fruit eater the way the sea does. Then Crocodile walks in and greets them from outside the bars.',
        },
      },
    },
    {
      episode: 111,
      value: {
        title: {
          it: 'Lasciato per morto nella sabbia',
          en: 'Left for dead in the sand',
        },
        body: {
          it: "[[crocodile|Crocodile]] prosciuga l'acqua dal suo braccio, gli trafigge lo stomaco con l'uncino e lo lascia per morto nel deserto aperto, certo che la battaglia sia finita. Ci manca poco che lo sia davvero. Solo e affondando nella sabbia, Rufy viene tirato fuori solo perché una sconosciuta sta passando di lì per caso e si ferma a chiedergli, tra tutte le cose, perché continui a combattere. Non ha una vera risposta per lei. Sa solo che [[nefertari-vivi|Bibi]] lo aspetta ad Alubarna, e che restare fermo nella sabbia non è un modo per arrivarci.",
          en: '[[crocodile|Crocodile]] drains the water clean out of his arm, drives a hook through his stomach, and leaves him for dead in the open desert, certain the fight is over. It very nearly is. Alone and sinking into the sand, Luffy is pulled free only because a stranger happens to be passing overhead and stops to ask him, of all things, why he keeps on fighting at all. He has no real answer for her. He only knows that [[nefertari-vivi|Vivi]] is waiting for him in Alubarna, and that lying still in the sand is no way of getting there.',
        },
      },
    },
    {
      episode: 126,
      chapter: 210,
      value: {
        event: 'rain-over-alubarna',
        title: { it: 'Pioggia su Alubarna', en: 'Rain over Alubarna' },
        body: {
          it: 'Due volte [[crocodile|Crocodile]] lo ha battuto: nel deserto fuori Rainbase, dove la sabbia gli ha succhiato l’acqua dal braccio e un uncino lo ha inchiodato a terra, e di nuovo davanti al palazzo di Alubarna. Rufy si rialza una terza volta, con il veleno nel sangue, e segue il membro della Flotta dei Sette giù nella tomba reale. Lì, mentre la città si dilania sopra di loro, sfonda la sabbia di Crocodile a pugni bagnati e lo scaglia oltre il soffitto, verso il cielo. [[nefertari-vivi|Bibi]] vede il corpo cadere, e su Alubarna comincia la prima pioggia in tre anni.',
          en: 'Twice [[crocodile|Crocodile]] has beaten him: in the desert outside Rainbase, where sand drank the water from his arm and a hook pinned him to the ground, and again before the palace of Alubarna. Luffy gets up a third time, with poison in his blood, and follows the Warlord down into the royal tomb. There, while the city tears itself apart above them, he punches through Crocodile’s sand with wet fists and hurls him up through the ceiling into the sky. [[nefertari-vivi|Vivi]] sees the body fall, and the first rain in three years begins over Alubarna.',
        },
      },
    },
    {
      episode: 129,
      value: {
        title: {
          it: 'Il miglior colpo che abbia mai visto',
          en: "The best mark he's ever seen",
        },
        body: {
          it: "Mentre le navi della Marina si stringono attorno alla Going Merry, [[usopp|Usop]] spara con il cannone di bordo contro la nave di [[jango|Jango]] e la fa saltare in un colpo solo; Rufy ride e lo chiama il miglior colpo che abbia mai visto. Poco dopo [[bon-clay|Bon Kure]] attira su di sé il resto della flotta, comprando la loro fuga al prezzo della propria libertà. Al porto, [[nefertari-vivi|Bibi]] chiede solo se, incontrandosi di nuovo, la considererebbero ancora un'amica. Rufy prova a rispondere ad alta voce, ma [[nami|Nami]] lo ferma: con i marine in ascolto, una risposta parlata farebbe di Bibi una criminale. Così alza il braccio, una X disegnata sul palmo, e non dice nulla.",
          en: 'With Marine ships closing in on the Going Merry, [[usopp|Usopp]] fires the deck cannon at [[jango|Jango]]’s ship and blows it apart in one shot; Luffy laughs and calls it the best mark he’s ever seen. [[bon-clay|Bon Clay]] draws the rest of the fleet off soon after, buying their escape at the cost of his own freedom. At the harbour, [[nefertari-vivi|Vivi]] asks only whether they would still call her a friend if they ever meet again. Luffy tries to answer out loud, but [[nami|Nami]] stops him: with Marines listening, a spoken answer would mark Vivi as a criminal. So he raises his arm instead, an X inked on his palm, and says nothing.',
        },
      },
    },
    {
      episode: 151,
      value: {
        title: {
          it: 'L’oro di Cricket, riportato indietro',
          en: 'Cricket’s gold, brought back',
        },
        body: {
          it: '[[bellamy|Bellamy]] ride della richiesta e si lancia contro Rufy sui tetti di Mock Town, deridendolo come l’ennesimo sognatore in cerca di un’isola nel cielo. Rufy incassa ogni colpo senza rispondere, finché Bellamy non si lancia un’ultima volta per finirlo: un solo pugno lo manda giù attraverso il molo, impronta del pugno compresa. Con il sangue di [[bellamy|Bellamy]] ancora sulle nocche, Rufy raccoglie l’oro rubato di [[montblanc-cricket|Cricket]] e se ne va. Alla domanda su dove stia andando, indica dritto in alto: il cielo.',
          en: '[[bellamy|Bellamy]] laughs off the demand and springs at Luffy across the rooftops of Mock Town, mocking him as just another dreamer chasing a floating island. Luffy takes every hit without answering, until Bellamy springs in one last time to finish it: a single punch drives him down through the boardwalk, fist-shaped dent and all. With [[bellamy|Bellamy]]’s blood still on his knuckles, Luffy sacks up [[montblanc-cricket|Cricket]]’s stolen gold and walks off. Asked where he’s headed, he points straight up: the sky.',
        },
      },
    },
    {
      episode: 193,
      value: {
        event: 'the-bell-that-ends-a-war',
        title: {
          it: 'La campana che chiude una guerra',
          en: 'The bell that ends a war',
        },
        body: {
          it: 'La gomma non conduce: duecento milioni di volt di Ener attraversano il corpo di Rufy senza abbatterlo, e [[enel|Ener]] capisce troppo tardi cosa ha davanti. Con la palla d’oro saldata al braccio ormai contorto, Rufy colpisce una sola volta, prende in pieno Ener e lo scaglia contro il Campanile stesso. La Campana d’Oro suona e cade nell’oceano del cielo, il suo suono arriva fino a [[montblanc-cricket|Cricket]] su Jaya, quattrocento anni dopo la promessa. Rufy resta disteso sulla schiena, e chiede solo se il vecchio e gli altri l’abbiano sentita anche loro.',
          en: 'Rubber doesn’t conduct: Enel’s two hundred million volts pass through Luffy’s body without dropping him, and [[enel|Enel]] understands what he’s facing too late to stop it. With a golden ball welded to his own twisted arm, Luffy swings once, catches Enel full on and hurls him into the Belfry itself. The Golden Bell rings and falls into the sky ocean, its sound carrying all the way down to [[montblanc-cricket|Cricket]] on Jaya, four hundred years after the promise was made. Luffy lies flat on his back afterward, only asking if the old man and the others heard it too.',
        },
      },
    },
    {
      episode: 228,
      value: {
        event: 'frozen-for-his-crew',
        title: { it: 'Congelato per la sua ciurma', en: 'Frozen for his crew' },
        body: {
          it: '[[kuzan|Aokiji]] ha già congelato [[nico-robin|Robin]] da capo a piedi, e quando alza il piede per frantumarla Rufy la fa scivolare via verso [[usopp|Usop]] e [[tony-tony-chopper|Chopper]], perché la riportino sulla nave a scongelarla. Poi chiede all’Ammiraglio di battersi da solo con lui. Lo colpisce con un calcio e tenta un Gomu Gomu no Storm, ma Aokiji si scompone e si ricompone attorno a lui, lo congela e ne adagia il corpo a terra. Se ne va lasciandolo lì: dice di dovergli qualcosa per [[crocodile|Crocodile]]. Più tardi Chopper risale in lacrime: il cuore di Robin e quello di Rufy battono di nuovo. Una settimana dopo, Rufy ci scherza già sopra.',
          en: '[[kuzan|Aokiji]] has already frozen [[nico-robin|Robin]] solid, and when he raises his foot to shatter her, Luffy slides her away to [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] so they can take her back to the ship and thaw her. Then he asks the Admiral to fight him alone. He lands a kick and tries a Gomu Gomu no Storm, but Aokiji breaks apart, re-forms around him, freezes him and lays his body on the ground. He leaves him there, saying he owed him one for [[crocodile|Crocodile]]. Some time later Chopper comes up in tears: Robin’s heart and Luffy’s are both beating again. A week on, Luffy is already joking about it.',
        },
      },
    },
    {
      episode: 238,
      chapter: 337,
      value: {
        title: {
          it: 'Un cyborg, poi i carpentieri',
          en: 'A cyborg, then the shipwrights',
        },
        body: {
          it: '[[franky|Franky]] viene a cercare Rufy per fargli pagare la casa distrutta e i suoi uomini picchiati; i soldi che ha preso a [[usopp|Usop]] li ha già spesi. Sputa fuoco, poi si tuffa in mare, quindi non ha mangiato nessun Frutto del Diavolo, e colpisce Rufy con il proprio pugno staccato: è un cyborg. I due distruggono il cantiere finché i capisquadra della Galley-La non li separano a forza. [[paulie|Pauly]] scaraventa a terra Rufy e [[rob-lucci|Lucci]] lo respinge, mentre Rufy chiede perché lo attaccano. Pauly glielo dice: qualcuno della sua ciurma ha sparato a [[iceburg|Iceburg]].',
          en: '[[franky|Franky]] comes for Luffy to pay him back for his wrecked house and his beaten men; the money he took from [[usopp|Usopp]] is already spent. He breathes fire, then dives into the sea, so he has eaten no Devil Fruit, and hits Luffy with his own detached fist: he is a cyborg. The two of them wreck the shipyard until the Galley-La foremen knock them both apart. [[paulie|Paulie]] throws Luffy down and [[rob-lucci|Lucci]] beats him back, while Luffy asks why they are attacking him. Paulie tells him: someone from his crew has shot [[iceburg|Iceburg]].',
        },
      },
    },
    {
      episode: 273,
      chapter: 388,
      value: {
        event: 'one-step-higher',
        title: { it: 'Un passo più in alto', en: 'One step higher' },
        body: {
          it: 'Sul tetto del tribunale di Enies Lobby, [[blueno|Blueno]] del CP9 ha trasformato il viso di Rufy in una porta e gli tiene testa colpo su colpo con le Sei Tecniche. Aveva bisogno di diventare più forte per proteggere i suoi amici, e si è inventato un modo per spingere il corpo un passo più in alto: il Gear Second. Dalla pelle gli sale vapore, e il suo Jet Pistol arriva prima che Blueno lo veda partire. L’agente capisce che Rufy ha copiato il Soru calciando il suolo decine di volte in un istante. Si blinda con il suo Tekkai più duro e crolla lo stesso sotto un Jet Bazooka.',
          en: 'On the courthouse roof at Enies Lobby, [[blueno|Blueno]] of CP9 has turned Luffy’s face into a door and matched him blow for blow with the Six Powers. He needed to get stronger to protect his friends, so he came up with a way to push his body one step higher: Gear Second. Steam rises off his skin, and his Jet Pistol lands before Blueno sees it leave. The agent realises Luffy has copied Soru by kicking the ground over and over in an instant. He braces with his hardest Tekkai and still falls to a Jet Bazooka.',
        },
      },
    },
    {
      episode: 278,
      value: {
        event: 'war-on-the-world-government',
        title: {
          it: 'Guerra al Governo Mondiale',
          en: 'War on the World Government',
        },
        body: {
          it: 'Sul tetto del tribunale di Enies Lobby, [[nico-robin|Robin]] spiega alla ciurma perché li ha respinti: il mondo intero le dà la caccia, e chiunque l’abbia protetta ha pagato. Il suo carceriere indica la bandiera che sventola sopra di lui, la bandiera del Governo Mondiale, e dice che tenerla con sé significa farsi nemico ogni mare. Rufy risponde facendo abbattere la bandiera, che brucia davanti agli agenti riuniti. Poi chiede a Robin una cosa sola: di dire che vuole vivere. Lei lo dice, in lacrime, e chiede di tornare in mare con loro. La ciurma muove verso la Torre della Giustizia.',
          en: 'On the roof of the Enies Lobby courthouse, [[nico-robin|Robin]] tells the crew why she pushed them away: the whole world hunts her, and everyone who sheltered her has paid. Her captor points to the flag flying above him, the flag of the World Government, and says that keeping her means making an enemy of every sea. Luffy answers by having the flag shot down; it burns before the agents. Then he asks Robin only one thing: to say that she wants to live. She says it, in tears, and asks to go back to the sea with them. The crew moves on the Tower of Justice.',
        },
      },
    },
    {
      episode: 314,
      chapter: 432,
      value: {
        title: {
          it: 'Il nonno passa dal muro',
          en: 'Grandpa comes through the wall',
        },
        body: {
          it: 'Una nave della Marina con la polena a forma di bulldog attracca a Water Seven, e il viceammiraglio [[monkey-d-garp|Garp]], l’uomo che dava la caccia a [[gold-roger|Gold Roger]], sfonda il muro con un pugno e colpisce Rufy nel sonno. La gomma non serve a niente: il pugno fa male davvero. Rufy lo chiama nonno. Garp si lamenta che tutto il suo addestramento non ne abbia fatto un marine, e l’addestramento era un’infanzia passata fra burroni, notti da solo nella natura e palloncini a cui veniva legato. Poi si lascia sfuggire che [[shanks|Shanks]] ora è uno dei Quattro Imperatori. E ordina ai suoi uomini di ricostruire il muro, finendo per aiutarli.',
          en: 'A Marine ship with a bulldog figurehead docks at Water Seven, and Vice Admiral [[monkey-d-garp|Garp]], the man who chased [[gold-roger|Gold Roger]], punches straight through the wall and hits the sleeping Luffy. Rubber is no help: the fist really hurts. Luffy calls him grandpa. Garp complains that all his training never made a Marine of him, and that training turns out to be a childhood of ravines, nights alone in the wild and being tied to balloons. Then he lets slip that [[shanks|Shanks]] is now one of the Four Emperors. And he orders his men to rebuild the wall, ending up helping them.',
        },
      },
    },
    {
      episode: 346,
      chapter: 452,
      value: {
        title: {
          it: 'Un’armatura di troppo',
          en: 'One suit of armour too many',
        },
        body: {
          it: 'Nella villa di Thriller Bark Rufy si infila un’armatura. Con lui restano solo [[franky|Franky]] e [[nico-robin|Robin]], e in una sala li circondano i generali zombie, guerrieri che da vivi erano famosi per la loro forza. Uno di loro usa un colpo di [[roronoa-zoro|Zoro]], e per un attimo Rufy crede che sia lui. Gli zombie lo prendono e lo chiudono in una bara, che scivola via verso un’altra parte del castello. Franky e Robin escono dalla sala senza di lui, e un enorme zombie sbarra loro la strada.',
          en: 'In the mansion on Thriller Bark Luffy puts on a suit of armour. Only [[franky|Franky]] and [[nico-robin|Robin]] are left with him, and in one room the General Zombies surround them, warriors who were famous for their strength when they were alive. One of them uses an attack of [[roronoa-zoro|Zoro]]’s, and for a moment Luffy thinks it is him. The zombies grab him and shut him in a coffin, which slides away to another part of the castle. Franky and Robin get out of the room without him, and a huge zombie blocks their way.',
        },
      },
    },
    {
      episode: 349,
      chapter: 456,
      value: {
        title: { it: 'L’ombra tagliata via', en: 'The shadow cut away' },
        body: {
          it: 'Sulla nave-isola di Thriller Bark, Rufy è prigioniero di [[gecko-moria|Moria]], un membro della Flotta dei Sette che ruba le ombre ai vivi per cucirle sui cadaveri. Prova a scappare, ma una delle ombre negative di [[perona|Perona]] lo lascia troppo abbattuto per muoversi, e Moria gli passa le forbici sotto i piedi. Rufy sente qualcosa staccarsi da sé e cadere a terra: senza quell’ombra, il sole lo ridurrà in cenere. Moria la solleva soddisfatto, dicendo che un pezzo così forte lo avvicina di un passo a diventare Re dei Pirati.',
          en: 'On the island-ship of Thriller Bark, Luffy is the prisoner of [[gecko-moria|Moria]], a Warlord of the Sea who steals the shadows of the living and sews them onto corpses. He tries to escape, but one of [[perona|Perona]]’s Negative Hollows leaves him too dejected to move, and Moria slides his scissors under his feet. Luffy feels something come loose and drop to the ground: without that shadow, sunlight will burn him to ash. Moria lifts it, pleased, saying a piece this strong brings him one step closer to becoming Pirate King.',
        },
      },
    },
    TB_AWAKE,
    {
      episode: 373,
      chapter: 480,
      value: {
        title: {
          it: 'Rufy da incubo, e Ozu cade',
          en: 'Nightmare Luffy, and Oars falls',
        },
        body: {
          it: 'Dopo aver salvato [[nami|Nami]] e [[usopp|Usop]], Rufy torna da incubo: occhi vuoti, ghigno da demone, la forza raddoppiata dalla paura che [[perona|Perona]] gli aveva iniettato e che lui ha rivoltato in rabbia. Ferma a mani nude il pugno di [[oars|Ozu]], il gigante che porta dentro di sé la sua stessa ombra rubata, poi lo scaraventa a terra insieme a [[gecko-moria|Moria]], che lo pilotava dal suo interno. La furia però lo consuma in fretta: quando torna in sé, è di nuovo il vecchio Rufy, esausto, davanti a un nemico che si è appena rialzato.',
          en: 'After rescuing [[nami|Nami]] and [[usopp|Usopp]], Luffy comes back nightmarish: hollow eyes, a demon’s grin, his strength doubled by the fear [[perona|Perona]] had poured into him and that he has turned into rage. He stops [[oars|Oars]]’s fist bare-handed — the giant carrying his own stolen shadow inside him — then slams him into the ground along with [[gecko-moria|Moria]], who had been steering him from within. But the fury burns out fast: when he comes back to himself, he is plain Luffy again, exhausted, in front of an enemy who has just gotten back up.',
        },
      },
    },
    {
      episode: 396,
      value: {
        event: 'a-punch-for-a-world-noble',
        title: {
          it: 'Un pugno a un Nobile Mondiale',
          en: 'A punch for a World Noble',
        },
        body: {
          it: 'All’asta di esseri umani di Sabaody, Rufy e i suoi pesci volanti sfondano il tetto per raggiungere la sirena che un Nobile Mondiale ha appena comprato sotto il loro naso. [[hatchan|Octy]] lo blocca prima che raggiunga il palco, e nell’afferrarlo con le sue braccia extra rivela per sbaglio di essere un uomo-pesce: tutta la nobiltà indietreggia disgustata. [[saint-charloss|Charlos]] gli spara addosso senza pensarci, vantandosi di essersi appena procurato uno schiavo pesce gratis. Rufy non ci pensa due volte: gli pianta un pugno in piena faccia, davanti a tutti. Il silenzio che segue dice a ogni Nobile Mondiale nella sala che qualcuno ha osato colpirli.',
          en: 'At the Sabaody Archipelago’s human auction, Luffy and his Flying Fish crash through the roof to reach the mermaid a World Noble has just bought out from under them. [[hatchan|Hatchan]] holds him back before he reaches the stage, and grabbing him with his extra arms accidentally reveals himself as a Fish-Man: the whole nobility recoils in disgust. [[saint-charloss|Charlos]] shoots him without a thought, boasting that he has just gotten himself a free fish slave. Luffy doesn’t stop to think: he punches him full in the face, in front of everyone. The silence that follows tells every World Noble in the room that someone has dared to touch them.',
        },
      },
    },
    {
      episode: 405,
      value: {
        event: 'one-by-one-they-vanish',
        title: {
          it: 'Uno a uno, spariscono tutti',
          en: 'One by one, they vanish',
        },
        body: {
          it: '[[roronoa-zoro|Zoro]] è il primo a sparire dentro una bolla, e da lì Rufy non riesce più a fermare nulla. [[bartholomew-kuma|Orso]] scaraventa via [[brook|Brook]], [[usopp|Usop]] e [[sanji|Sanji]] uno dopo l’altro con un solo colpo della zampa, poi [[franky|Franky]] e [[nami|Nami]], che urla il suo nome mentre svanisce. [[tony-tony-chopper|Chopper]] tenta un ultimo sacrificio e fa la stessa fine; Rufy prova ad aggrapparsi alla mano di [[nico-robin|Robin]] e la perde comunque. Resta solo lui, davanti a [[bartholomew-kuma|Orso]], che gli dice che non si rivedranno mai più e lo scaraventa a sua volta lontano. Rufy crolla ripensando a ogni compagno: non è riuscito a salvarne nemmeno uno.',
          en: '[[roronoa-zoro|Zoro]] is the first to disappear inside a bubble, and after that Luffy can’t stop any of it. [[bartholomew-kuma|Kuma]] swats [[brook|Brook]], [[usopp|Usopp]] and [[sanji|Sanji]] away one after another with a single blow of his paw, then [[franky|Franky]] and [[nami|Nami]], who screams his name as she vanishes. [[tony-tony-chopper|Chopper]] tries one last heroic charge and gets the same treatment; Luffy grabs for [[nico-robin|Robin]]’s hand and loses her anyway. Only he is left, in front of [[bartholomew-kuma|Kuma]], who tells him they will never meet again and sends him flying too. Luffy breaks down thinking of every friend he watched vanish: he couldn’t save a single one.',
        },
      },
    },
    {
      episode: 409,
      chapter: 515,
      value: {
        title: {
          it: 'L’unico uomo dell’isola',
          en: 'The only man on the island',
        },
        body: {
          it: 'Scagliato oltre il mare da [[bartholomew-kuma|Orso]], Rufy atterra in una giungla, mangia dei funghi che cominciano a crescergli addosso e sviene. Tre guerriere lo trovano e lo portano al villaggio per curarlo, e lì scoprono che è un uomo. L’isola è la terra delle kuja, una tribù di guerriere, e nessun uomo può metterci piede. Rufy si sveglia in una cella, e quando le donne gli sparano addosso fugge sfondando il tetto. Si porta dietro una delle guerriere per riavere la sua Vivre Card, il pezzo di carta che deve ricondurlo dalla sua ciurma.',
          en: 'Flung across the sea by [[bartholomew-kuma|Kuma]], Luffy comes down in a jungle, eats mushrooms that start to grow on his body, and passes out. Three warriors find him and carry him to their village to treat him, and there they discover he is a man. The island is home to the Kuja, a tribe of women warriors, and no man may set foot on it. Luffy wakes in a cell, and when the women open fire on him he breaks out through the roof. He takes one of the warriors with him to get back his vivre card, the scrap of paper that is to lead him back to his crew.',
        },
      },
    },
    {
      episode: 413,
      chapter: 519,
      value: {
        title: { it: 'La statua nell’arena', en: 'The statue in the arena' },
        body: {
          it: 'Nell’arena di Amazon Lily, una delle sorelle solleva [[marguerite|Margaret]], trasformata in pietra, e minaccia di farla a pezzi. Rufy le grida di fermarsi. Diversi spettatori perdono i sensi e la statua finisce a terra ancora intatta. Lui non capisce che cosa ha appena fatto.',
          en: 'In the arena on Amazon Lily, one of the sisters lifts the petrified [[marguerite|Marguerite]] and threatens to smash her. Luffy shouts for her to stop. Several spectators lose consciousness, and the statue comes to rest on the floor intact. He has no idea what he has just done.',
        },
      },
    },
    {
      episode: 435,
      chapter: 534,
      value: {
        title: { it: 'Veleno sui pugni', en: 'Poison on his fists' },
        body: {
          it: 'A Impel Down, [[magellan|Magellan]] blocca il passaggio a Rufy. [[bon-clay|Mr. Two Bon Kure]] lo avverte che basta toccare il direttore per essere avvelenati. Rufy si rifiuta di tornare indietro finché [[portgas-d-ace|Ace]] è ancora nella prigione. Colpisce Magellan, ma il veleno gli resta sui pugni.',
          en: '[[magellan|Magellan]] blocks Luffy’s way through Impel Down. [[bon-clay|Bon Clay]] warns him that touching the warden will poison him. Luffy refuses to turn back while [[portgas-d-ace|Ace]] is still in the prison. He lands a blow on Magellan, but the poison sticks to his fists.',
        },
      },
    },
    {
      episode: 479,
      value: {
        title: {
          it: 'Un’esplosione di Haki, senza volerlo',
          en: 'A burst of Haki, without meaning to',
        },
        body: {
          it: 'A pochi istanti dall’esecuzione di [[portgas-d-ace|Ace]], Rufy sente qualcosa esplodere fuori di sé senza averlo voluto: un’ondata che stende in un colpo solo i marine intorno a lui. Non capisce nemmeno cosa sia successo, ma la strada verso il patibolo si è aperta, e [[edward-newgate|Barbabianca]] e i suoi la spingono ancora più avanti per farlo passare. Rufy corre verso la piattaforma approfittando di quel varco improvviso, ma [[monkey-d-garp|Garp]] gli si para davanti prima che possa arrivarci: l’unico ostacolo rimasto tra lui e suo fratello.',
          en: 'Moments before [[portgas-d-ace|Ace]]’s execution, Luffy feels something burst out of him that he never meant to unleash: a single wave that drops the Marines around him all at once. He doesn’t even understand what just happened, but the road to the scaffold has opened, and [[edward-newgate|Whitebeard]] and his men push it open even further to let him through. Luffy runs for the platform through that sudden gap, but [[monkey-d-garp|Garp]] plants himself in his way before he can reach it: the last obstacle left between him and his brother.',
        },
      },
    },
    {
      episode: 483,
      value: {
        event: 'ace-dies-in-his-arms',
        title: {
          it: 'Ace muore tra le sue braccia',
          en: 'Ace dies in his arms',
        },
        body: {
          it: 'Rufy ha attraversato Impel Down e tutta Marineford per questo: le catene sono spezzate, [[portgas-d-ace|Ace]] è libero, e per un momento i due fratelli combattono spalla a spalla. Poi l’ammiraglio [[sakazuki|Akainu]] insulta [[edward-newgate|Barbabianca]], Ace si volta per rispondere e Rufy, sfinito, inciampa. Ace si getta in mezzo, e un pugno di magma gli passa attraverso il petto. Cade tra le braccia di Rufy. Con quel che gli resta di voce ringrazia il fratello, e tutti quelli che gli hanno voluto bene, per averlo amato. [[jinbe|Jinbe]] si pianta davanti a loro per trattenere Akainu. Rufy urla.',
          en: 'Luffy has crossed Impel Down and the whole of Marineford for this: the shackles are broken, [[portgas-d-ace|Ace]] is free, and for a moment the two brothers fight back to back. Then Admiral [[sakazuki|Akainu]] insults [[edward-newgate|Whitebeard]], Ace turns to answer, and Luffy, exhausted, stumbles. Ace throws himself between them, and a fist of magma goes through his chest. He falls into Luffy’s arms. With the last of his voice he thanks his brother, and everyone who cared for him, for loving him. [[jinbe|Jinbe]] plants himself over them to hold Akainu back. Luffy screams.',
        },
      },
    },
    {
      episode: 491,
      chapter: 582,
      value: {
        title: {
          it: 'Il risveglio ad Amazon Lily',
          en: 'Waking on Amazon Lily',
        },
        body: {
          it: 'Rufy si sveglia ad Amazon Lily e chiama [[portgas-d-ace|Ace]]. Cerca di convincersi che la battaglia fosse un sogno, ma ricorda quello che è successo a Marineford. Devasta la foresta finché [[jinbe|Jinbe]] lo trova e gli dice che la guerra è finita. Rufy scoppia a piangere quando accetta che Ace è morto.',
          en: 'Luffy wakes on Amazon Lily and calls for [[portgas-d-ace|Ace]]. He tries to believe the battle was a dream, but what happened at Marineford comes back to him. He tears through the forest until [[jinbe|Jinbe]] finds him and tells him the war is over. Luffy breaks down as he accepts that Ace died.',
        },
      },
    },
    {
      episode: 516,
      value: {
        title: {
          it: 'Due anni, non tre giorni',
          en: 'Two years, not three days',
        },
        body: {
          it: 'Due settimane dopo la guerra Rufy si sveglia ad Amazon Lily, ricorda, e devasta la foresta finché [[jinbe|Jinbe]] non lo costringe a contare quello che gli resta: una ciurma. Ma la ciurma è dispersa per il mondo, e [[silvers-rayleigh|Rayleigh]] si offre di insegnargli ciò che gli è mancato a Marineford. Così Rufy torna tra le rovine, suona sedici volte la Campana del Bue e posa dei fiori sulle macerie, e la fotografia su tutti i giornali porta un messaggio che solo i suoi amici sanno leggere: non tre giorni, ma due anni. Poi appoggia il cappello su una roccia di Rusukaina, e l’allenamento comincia.',
          en: 'Two weeks after the war Luffy wakes on Amazon Lily, remembers, and tears the forest apart until [[jinbe|Jinbe]] makes him count what he still has: a crew. But the crew is scattered across the world, and [[silvers-rayleigh|Rayleigh]] offers to teach him what he lacked at Marineford. So Luffy sails back to the ruins, rings the Ox Bell sixteen times and lays flowers on the rubble, and the photograph in every newspaper carries a message only his friends can read: not three days, but two years. Then he sets his hat down on a rock on Rusukaina, and the training begins.',
        },
      },
    },
    {
      episode: 554,
      value: {
        title: {
          it: 'Cinquantamila nemici a uno sguardo',
          en: 'Fifty thousand fall to a glare',
        },
        body: {
          it: 'Hody si rialza dal colpo di Rufy e ride, vantandosi che sarà lui il Re dei Pirati, davanti ai centomila uomini della sua flotta radunati sulla piazza. Rufy non risponde con i pugni: cammina verso di loro, e per un istante non sembra fare nulla. Poi cinquantamila nemici crollano tutti insieme, senza un graffio, storditi da una sola ondata di volontà. [[nico-robin|Robin]] riconosce quell’Haki per quello che è, e [[jinbe|Jinbe]] capisce quanta strada Rufy abbia fatto in due anni. Rufy si volta verso [[hody-jones|Hody]] e ripete, piano, che il Re dei Pirati sarà lui.',
          en: 'Hody gets back up from Luffy’s blow and laughs, boasting that he will be King of the Pirates, in front of the hundred thousand men of his fleet gathered in the plaza. Luffy doesn’t answer with fists: he walks toward them, and for a moment he seems to do nothing at all. Then fifty thousand enemies drop all at once, without a mark on them, stunned by a single wave of will. [[nico-robin|Robin]] recognizes the Haki for what it is, and [[jinbe|Jinbe]] sees how far Luffy has come in two years. Luffy turns to [[hody-jones|Hody]] and repeats, quietly, that he will be the one to become King of the Pirates.',
        },
      },
    },
    {
      episode: 567,
      value: {
        title: {
          it: 'Red Hawk, poi ferma la Noah',
          en: 'Red Hawk, then he stops Noah',
        },
        body: {
          it: 'Sopra il ponte della Noah, [[hody-jones|Hody]] si ricarica di pillole e morde di nuovo Rufy nello stesso punto, ma un pugno avvolto di Haki, il Red Hawk, lo spedisce contro l’acciaio della nave finché non crolla privo di sensi, sconfitto. L’ultimo pensiero di Hody è che la Noah si schianti comunque su Fish-Man Island. Rufy allora si volta contro la nave stessa e la colpisce senza sosta per distruggerla, finché [[shirahoshi|Shirahoshi]] non gli si getta davanti implorandolo di fermarsi. Rufy si ferma, e solo allora vede che i Re del Mare hanno già bloccato la Noah con il proprio corpo. Poi sviene, mentre tutta l’isola festeggia.',
          en: 'On the deck of Noah, [[hody-jones|Hody]] gulps down more pills and bites Luffy again in the same spot, but a fist wrapped in Haki, Red Hawk, sends him into the ship’s hull until he drops, unconscious, finally beaten. Hody’s last thought is that Noah should crash into Fish-Man Island anyway. Luffy then turns on the ship itself and keeps hitting it to bring it down, until [[shirahoshi|Shirahoshi]] throws herself in front of him, begging him to stop. Luffy stops, and only then sees that the Sea Kings have already halted Noah with their own bodies. Then he faints, while the whole island celebrates.',
        },
      },
    },
    {
      episode: 571,
      value: {
        title: {
          it: 'Dichiara guerra a Big Mom al telefono',
          en: 'Declares war on Big Mom over the phone',
        },
        body: {
          it: 'Con il bottino appena strappato a [[caribou|Caribou]], Rufy scopre perché la fabbrica di dolci dell’isola è ridotta in macerie: da anni ne paga il tributo a Big Mom, e i suoi uomini, [[pekoms|Pekoms]] e [[baron-tamago|Tamago]], sono venuti a riscuoterlo. Quando la lumaca squilla e nessuno dei due osa rispondere, Rufy prende lui la cornetta. Le dice che i dolci li ha mangiati lui, e le offre in cambio il tesoro che porta in spalla. Big Mom rifiuta e promette di dargli la caccia nel Nuovo Mondo. Rufy ride e le risponde che sarà lui a batterla, e che l’isola diventerà territorio suo.',
          en: 'With the loot he has just taken back from [[caribou|Caribou]], Luffy learns why the island’s candy factory lies in ruins: for years its tribute has gone to Big Mom, and her men, [[pekoms|Pekoms]] and [[baron-tamago|Tamago]], have come to collect it. When the snail rings and neither of them dares answer, Luffy picks it up himself. He tells her he ate the candy himself, and offers the treasure on his back instead. Big Mom refuses and promises to hunt him down in the New World. Luffy laughs and tells her that he will be the one to beat her, and that the island will become his own territory.',
        },
      },
    },
    {
      episode: 594,
      value: {
        event: 'a-deal-with-law',
        title: { it: 'Un patto con Law', en: 'A deal with Law' },
        body: {
          it: '[[trafalgar-law|Law]] dice di aver trovato il modo di abbattere uno dei quattro Imperatori, e che gli serve un socio. Rufy chiede quale Imperatore, sente la risposta e accetta seduta stante. La ciurma protesta; solo [[nico-robin|Robin]] lo appoggia, e lo avverte che le alleanze fra pirati finiscono con un tradimento. Rufy chiede a Law senza giri se li tradirà, si accontenta del no e dice alla ciurma, nonostante le proteste di [[usopp|Usop]], che due anni di allenamento gli hanno dato persone di cui può fidarsi. Il primo lavoro è prendere vivo [[caesar-clown|Caesar Clown]].',
          en: '[[trafalgar-law|Law]] says he has found a way to bring down one of the four Emperors, and that he needs a partner for it. Luffy asks which Emperor, hears the answer and agrees on the spot. The crew object; only [[nico-robin|Robin]] backs him, and warns him that alliances between pirates end in betrayal. Luffy asks Law straight out whether he will betray them, takes no for an answer, and tells his crew, over [[usopp|Usopp]]’s objections, that two years of training bought him people he can rely on. The first job is to take [[caesar-clown|Caesar Clown]] alive.',
        },
      },
    },
    PH_CAGE,
    OUT_OF_THE_CAGE,
    {
      episode: 607,
      chapter: 681,
      value: {
        title: { it: 'Il muro di neve', en: 'The wall of snow' },
        body: {
          it: 'A Punk Hazard, Rufy mette [[caesar-clown|Caesar Clown]] alle strette nel laboratorio. Quando Caesar sottrae l’aria, Rufy esce dalla sua portata e lo attacca da lontano. Prima che riesca a chiudere lo scontro, [[monet|Monet]] alza un muro di neve fra i due. Caesar fugge mentre lei sbarra la strada a Rufy.',
          en: 'Luffy corners [[caesar-clown|Caesar Clown]] in the laboratory on Punk Hazard. When Caesar draws the air away, Luffy moves out of reach and attacks from a distance. Before he can finish the fight, [[monet|Monet]] puts a wall of snow between them. Caesar gets away while she blocks Luffy’s path.',
        },
      },
    },
    CAESAR_GATE,
    {
      episode: 726,
      value: {
        title: { it: 'Gear Fourth', en: 'Gear Fourth' },
        body: {
          it: 'Sul tetto del palazzo, a corto di risposte contro un uomo che combatte con i fili, Rufy si morde il braccio e soffia. Il nero gli si stende addosso in disegni a forma di fiamma, il corpo si gonfia e non riesce più a stare fermo: Gear Fourth, Boundman, messo a punto nei due anni per le bestie che i suoi pugni normali non toccavano. [[donquixote-doflamingo|Do Flamingo]] ride della forma che ha preso, e finisce scagliato giù dall’altopiano fin dentro la città. Il calcio che gli torna indietro viene assorbito dalla gomma e restituito.',
          en: 'On the palace roof, out of answers against a man who fights with strings, Luffy bites into his arm and blows. Black spreads over him in markings shaped like flames, his body swells and he cannot hold still: Gear Fourth, Boundman, worked out during the two years for the animals his ordinary punches could not touch. [[donquixote-doflamingo|Doflamingo]] laughs at the shape of him, and is then blasted off the plateau into the town below. The kick that comes back is swallowed by rubber and returned.',
        },
      },
    },
    {
      episode: 734,
      value: {
        title: { it: 'La gabbia si scioglie', en: 'The cage comes apart' },
        body: {
          it: '[[donquixote-doflamingo|Do Flamingo]] giace immobile nel porto sotterraneo con gli occhiali in pezzi accanto a lui, e la gabbia sopra il paese comincia a dissolversi dalla punta in giù. Quasi tutti quelli che la stavano tenendo cadono in avanti nel vuoto. La forma che Rufy aveva preso si è esaurita: se ne va sballottato come un palloncino bucato, finché [[trafalgar-law|Law]] non lo scambia con un sasso. Poi [[gatz|Gats]] annuncia all’isola che Rufy ha vinto, e fra le macerie parte la festa. [[kyros|Kyros]] piange lacrime umane per la prima volta in dieci anni.',
          en: '[[donquixote-doflamingo|Doflamingo]] lies still in the underground harbour with his glasses in pieces beside him, and the cage over the country begins to dissolve from the tip downward. Almost everyone who has been holding it back falls forward into empty air. The form Luffy took has run out: he is blown about like a burst balloon until [[trafalgar-law|Law]] swaps him for a rock. Then [[gatz|Gatz]] tells the island that Luffy has won, and the cheering starts among the rubble. [[kyros|Kyros]] weeps human tears for the first time in ten years.',
        },
      },
    },
    {
      episode: 808,
      value: {
        title: { it: 'Aspetterò qui', en: 'I’ll wait here' },
        body: {
          it: 'Fuori dal castello della famiglia di [[sanji|Sanji]], Rufy lo affronta a mani nude e si lascia colpire calcio dopo calcio senza rispondere, perché non è pugni che vuole dare: vuole solo parlargli. Sanji lo respinge con un calcio fiammeggiante che lo stende, poi torna dai suoi e se ne va in lacrime dietro una maschera di disprezzo. Rufy si rialza sanguinante e grida che non può diventare il Re dei Pirati senza di lui: resterà lì, senza mangiare, finché non tornerà. Non entra a prenderlo: aspetta che sia Sanji a scegliere di uscire con le sue gambe.',
          en: 'Outside his family’s stronghold, Luffy confronts [[sanji|Sanji]] bare-handed and lets himself be kicked down again and again without striking back, because he isn’t there to throw punches: he only wants to talk. Sanji finally drops him with a burning kick, then walks back to his family, tears hidden behind a mask of contempt. Luffy gets up bleeding and shouts that he cannot become King of the Pirates without him: he will stay right there, without eating, until Sanji comes back. He won’t go in after him; he waits for Sanji to choose to walk out on his own legs.',
        },
      },
    },
    TAKEN_BY_THE_ARMY,
    PRISONER_LIBRARY,
    HELD_ON_THE_ROOF,
    OUT_OF_THE_CASTLE,
    {
      episode: 869,
      chapter: 894,
      value: {
        title: { it: 'Un lampo di futuro', en: 'A flash of the future' },
        body: {
          it: 'Nel Mirro-World, [[charlotte-katakuri|Katakuri]] lo ha appena scaraventato a terra con un pugno di mochi indurito, ma qualcosa cambia nella testa di Rufy: per un istante vede l’attacco successivo prima che parta, un’immagine netta di pochi secondi nel futuro, non solo l’istinto affinato in due anni di allenamento con [[silvers-rayleigh|Rayleigh]]. Schiva il colpo che Katakuri non ha ancora sferrato, e il generale dei dolci se ne accorge subito: nessuno, a parte lui stesso, aveva mai risposto ai suoi attacchi in quel modo. I due tornano a scontrarsi, ormai pari, ciascuno capace di leggere l’altro un passo prima che accada.',
          en: 'In the Mirro-World, [[charlotte-katakuri|Katakuri]] has just slammed him down with a hardened mochi fist, but something shifts in Luffy’s head: for an instant he sees the next attack before it starts, a clear image a few seconds into the future, not just the instinct honed over two years of training with [[silvers-rayleigh|Rayleigh]]. He dodges a blow Katakuri hasn’t even thrown yet, and the Sweet Commander notices at once: no one but himself had ever answered his attacks that way. The two clash again, evenly matched now, each reading the other a step before it happens.',
        },
      },
    },
    {
      episode: 879,
      chapter: 903,
      value: {
        title: { it: 'Un miliardo e mezzo', en: 'One and a half billion' },
        body: {
          it: 'Il giornale esce con i nuovi manifesti delle taglie e chiama Rufy il quinto Imperatore. In giro per il mondo gli Imperatori leggono la notizia. [[kaido|Kaido]] è furioso, [[charlotte-linlin|Big Mom]] non crede di aver perso contro di lui, e [[shanks|Shanks]] sorride e dice che forse si rivedranno presto. Sulla Thousand Sunny, Rufy legge il suo manifesto e ci resta malissimo: conta centocinquanta milioni di berry, meno di prima. [[brook|Brook]] guarda di nuovo e conta bene gli zeri. È un miliardo e cinquecento milioni.',
          en: 'The newspaper comes out with the new bounty posters and calls Luffy a fifth Emperor of the Sea. Around the world the Emperors read the news. [[kaido|Kaido]] is angry, [[charlotte-linlin|Big Mom]] will not believe she lost to him, and [[shanks|Shanks]] smiles and says they may meet again soon. On the Thousand Sunny, Luffy reads his own poster and is crushed: he counts one hundred and fifty million berries, less than before. [[brook|Brook]] looks again and counts the zeros properly. It is one billion five hundred million.',
        },
      },
    },
    {
      episode: 916,
      chapter: 924,
      value: {
        title: { it: 'Il primo pugno a Kaido', en: 'The first punch at Kaido' },
        body: {
          it: 'Il fuoco di [[kaido|Kaido]] spazza via il castello in rovina sulla collina e Rufy risponde con un pugno gigante del Gear Third sulla testa del drago, che lo abbatte a terra. Poi trova ferita [[speed|Speed]], la centaura che riportava a casa [[tama|O-Tama]], e scopre che Kaido ha colpito anche la bambina. Richiama Kaido a battersi e gli getta addosso tutto quello che ha, Gear Fourth compreso; basta un colpo solo a chiudere la lotta. Anche svenuto, il suo Haki del Re Conquistatore stende gli uomini venuti a portarlo via. Kaido lo fa rinchiudere per piegarne la volontà, e Rufy finisce nella miniera-prigione di Udon, nella cella accanto a [[eustass-kid|Kidd]], che ha giurato la stessa vendetta.',
          en: '[[kaido|Kaido]]’s fire tears through the ruined castle on the hill, and Luffy answers with a giant Gear Third fist to the dragon’s head that knocks him to the ground. Then he finds [[speed|Speed]], the centaur who was taking [[tama|Tama]] home, lying hurt, and learns that Kaido struck the girl down too. He calls Kaido back to his feet and throws everything he has at him, Gear Fourth included; a single blow ends it. Even unconscious, his Conqueror’s Haki drops the men who come to take him away. Kaido has him locked up to break his will, and Luffy ends up in the prison mine of Udon, in the cell next to [[eustass-kid|Kid]], who has sworn the same revenge.',
        },
      },
    },
    FIVE_BLOCKS,
    UDON_FALLS,
    {
      episode: 956,
      chapter: 955,
      value: {
        title: { it: 'Un Haki che scorre', en: 'Haki that flows' },
        body: {
          it: 'Nel ring di sumo della miniera-prigione di Udon, il vecchio [[hyogoro|Hyogoro]] gli mostra come si combatte a Wano: il Ryuo, un Haki che scorre fuori dal pugno e colpisce senza toccare. Rufy non ci riesce. Poi irrompe [[charlotte-linlin|Big Mom]], senza memoria, in cerca della zuppa di fagioli rossi che lui ha già mangiato, e nella confusione le sue mani strappano i collari esplosivi dal suo collo e da quello di Hyogoro, come aveva visto fare a [[silvers-rayleigh|Rayleigh]]. Ma non sa rifarlo a comando. Per giorni spacca rocce e lastre di metallo sotto gli occhi di Hyogoro, finché il giorno prima dell’assalto un albero esplode.',
          en: 'In the sumo ring of the Udon prison mine, old [[hyogoro|Hyogoro]] shows him how Wano fights: Ryuo, Haki that flows out of the fist and strikes without touching. Luffy can’t do it. Then an amnesiac [[charlotte-linlin|Big Mom]] storms in looking for the red bean soup he has already eaten, and in the chaos his hands tear the exploding collars off his own neck and Hyogoro’s, the way he once saw [[silvers-rayleigh|Rayleigh]] do it. He can’t call it back at will. For days he breaks rock and sheets of metal under Hyogoro’s eye, until, the day before the raid, a tree bursts apart.',
        },
      },
    },
    {
      episode: 1051,
      chapter: 1026,
      value: {
        title: { it: 'Il cielo si apre', en: 'The sky splits' },
        body: {
          it: '[[kaido|Kaido]] si rialza sul tetto di Onigashima e Rufy gli va incontro. Il loro scontro squarcia le nubi e la luna piena torna a splendere. Alla luce della luna, [[inuarashi|Cane-tempesta]] e [[nekomamushi|Gatto-vipera]] riprendono la forma Sulong e sferrano i colpi che abbattono i loro avversari.',
          en: '[[kaido|Kaido]] gets back up on the roof of Onigashima and Luffy meets him head-on. Their clash splits the clouds and the full moon shines through. With the moon visible again, [[inuarashi|Inuarashi]] and [[nekomamushi|Nekomamushi]] regain their Sulong forms and land the blows that bring down their opponents.',
        },
      },
    },
    {
      episode: 1071,
      value: {
        title: { it: 'Un battito sul tetto', en: 'A heartbeat on the roof' },
        body: {
          it: '[[kaido|Kaido]] ha già vinto. Rufy giace sul tetto della Cupola del Teschio, battuto, senza più forze, e tutta l’isola ha sentito l’annuncio. Poi sente il proprio cuore battere, regolare e allegro come un tamburo, e si rialza ridendo. I capelli gli diventano bianchi, gli occhi brillano, il corpo si piega come la gomma non ha mai fatto: afferra il drago per la criniera e lo trascina sul tetto, e il suolo si allunga come gomma per rimandare una palla di fuoco addosso a Kaido. Il suo frutto si è risvegliato. A Mary Geoise cinque vecchi capiscono che quel frutto non è mai stato ciò che lo avevano chiamato.',
          en: '[[kaido|Kaido]] has already won. Luffy lies on the roof of the Skull Dome, beaten, with no strength left, and the whole island has heard the announcement. Then he hears his own heartbeat, steady and joyful like a drum, and he stands up laughing. His hair turns white, his eyes go bright, his body bends in ways rubber never did: he grabs the dragon by the mane and drags it onto the roof, and the ground itself stretches like rubber to bounce a fireball back at Kaido. His fruit has awakened. In Mary Geoise five old men understand that the fruit was never what they had called it.',
        },
      },
    },
    {
      episode: 1127,
      value: {
        event: 'out-of-the-labophase',
        title: { it: 'Fuori dal Labophase', en: 'Out of the Labophase' },
        body: {
          it: 'Dentro il Labophase, [[borsalino|Kizaru]] insiste che [[vegapunk|Vegapunk]] deve morire. Rufy, nella forma del Gear 5, non glielo permette: solleva l’ammiraglio e lo scaglia altissimo nel cielo, fuori dal Labophase e lontano dall’isola. Kizaru evita di finire in mare, si divide in tanti raggi di luce e torna a colpire. Quando Rufy centra quello vero, finisce solo per spedirlo nell’ufficio di Vegapunk, dove Kizaru afferra [[usopp|Usop]] e pretende di sapere dov’è lo scienziato. Poi l’ammiraglio fa fuoco sul carro armato su cui fuggono Vegapunk e [[atlas|Atlas]], e Rufy inghiotte la luce.',
          en: 'Inside the Labophase, [[borsalino|Kizaru]] insists that [[vegapunk|Vegapunk]] must die. Luffy, in his Gear 5 form, will not allow it: he lifts the Admiral and hurls him far into the sky, out of the Labophase and off the island. Kizaru keeps himself from falling into the sea, splits into many beams of light and comes back to strike again. When Luffy hits the real one, he only sends him crashing into Vegapunk’s office, where Kizaru seizes [[usopp|Usopp]] and demands to know where the scientist is. Then the Admiral fires at the tank Vegapunk and [[atlas|Atlas]] are fleeing on, and Luffy swallows the light.',
        },
      },
    },
    {
      episode: 1152,
      chapter: 1121,
      value: {
        title: {
          it: 'Chiamato con un altro nome',
          en: 'Called by another name',
        },
        body: {
          it: 'Il Gigante di Ferro, [[emet|Emet]], è riemerso dal mare, e ora parla a Rufy. Lo chiama [[joy-boy|Joy Boy]] e dice che combatterà per lui; Rufy non ha idea di cosa intenda. Il vecchio robot si volta ad affrontare i Cinque Astri di Saggezza, ma le sue armi, logorate dal tempo, non funzionano più, e [[shepherd-ju-peter|Ju Peter]] gli stacca un braccio a morsi. Intanto [[jaygarcia-saturn|Saturn]] balza sulla nave dei giganti per impedire a [[jewelry-bonney|Bonney]] e [[bartholomew-kuma|Kuma]] di fuggire. Rufy protegge Bonney finché lei non si rimette in forze, poi i due colpiscono insieme, aprendo buchi nel corpo di Saturn e sbalzandolo giù dalla nave.',
          en: 'The Iron Giant, [[emet|Emet]], has risen from the sea, and now it speaks to Luffy. It calls him [[joy-boy|Joy Boy]] and says it will fight for him; Luffy has no idea what it means. The old robot turns to face the Five Elders, but its weapons, worn out by age, no longer work, and [[shepherd-ju-peter|Ju Peter]] bites off one of its arms. Meanwhile [[jaygarcia-saturn|Saturn]] leaps onto the giants’ ship to stop [[jewelry-bonney|Bonney]] and [[bartholomew-kuma|Kuma]] from escaping. Luffy shields Bonney until she has recovered her strength, then the two of them strike together, punching holes through Saturn and knocking him off the ship.',
        },
      },
    },
  ],

  'roronoa-zoro': [
    {
      episode: 2,
      value: {
        title: { it: 'Legato a un palo', en: 'Tied to a post' },
        body: {
          it: 'Nel cortile della base della Marina di Sheltz Town un uomo sta legato a un palo, bruciato dal sole. È Roronoa Zoro, il cacciatore di pirati: ha fermato il lupo domestico di [[helmeppo|Hermeppo]], il figlio del capitano della base, che aggrediva [[rika|una bambina]], e Hermeppo lo ha fatto legare promettendogli di lasciarlo andare se resiste un mese. [[monkey-d-luffy|Rufy]] e [[koby|Kobi]] lo trovano; Zoro mangia la polpetta di riso schiacciata che la bambina aveva preparato per lui e chiede che le venga detto che era buona. Quando Hermeppo si vanta di non aver mai voluto tenere la parola, Rufy va a prendere le spade di Zoro.',
          en: 'In the yard of the Marine base at Shells Town a man stands tied to a post, sun-blackened. He is Roronoa Zoro, the pirate hunter: he stopped the pet wolf of [[helmeppo|Helmeppo]], the base captain’s son, from attacking [[rika|a little girl]], and Helmeppo had him tied up with a promise to let him go if he lasted a month. [[monkey-d-luffy|Luffy]] and [[koby|Koby]] find him; Zoro eats the crushed rice ball the girl made for him and asks that she be told it was good. When Helmeppo boasts that he never meant to keep his word, Luffy goes to fetch Zoro’s swords.',
        },
      },
    },
    {
      episode: 7,
      value: {
        event: 'scars-only-on-the-front',
        title: {
          it: 'Cicatrici solo sul petto',
          en: 'Scars only on the front',
        },
        body: {
          it: 'Al Villaggio di Orange [[cabaji|Kabaji]] mira dritto alla ferita che Zoro porta già sul fianco, sperando di piegarlo col dolore prima ancora di incrociare le lame. Zoro non si tira indietro: lascia che il colpo lo raggiunga di nuovo, perché uno spadaccino che teme una ferita che vede già arrivare non merita il nome. Un solo Oni Giri abbatte Kabaji, e Zoro crolla addormentato sul selciato con la lama ancora stretta fra i denti. In piedi o a terra, si dice, le sue cicatrici resteranno sempre sul petto, mai sulla schiena.',
          en: 'At Orange Town [[cabaji|Cabaji]] aims straight for the wound already open on Zoro’s side, hoping pain will bend him before their blades even cross. Zoro doesn’t flinch: he lets the strike land there again, because a swordsman who fears a cut he can already see coming doesn’t deserve the name. One stroke of Oni Giri puts Cabaji down, and Zoro drops asleep on the cobblestones with the blade still clenched in his teeth. Standing or on the ground, he tells himself, his scars will stay on the front of him, never on his back.',
        },
      },
    },
    {
      episode: 19,
      value: {
        title: { it: 'Una promessa a Kuina', en: 'A promise to Kuina' },
        body: {
          it: 'Addormentato sul ponte, Zoro sogna il dojo in cui è cresciuto. Lì batteva ogni adulto, ma mai [[kuina|Kuina]], la figlia del maestro, che lo ha sconfitto duemila volte. Dopo l’ultimo scontro, combattuto con spade vere, lei gli ha confessato in lacrime che alle ragazze si dice che non potranno mai diventare le più forti, e Zoro, furioso, le ha fatto promettere che uno dei due sarebbe diventato il più grande spadaccino del mondo. La mattina dopo lei è caduta dalle scale ed è morta. Zoro ha chiesto la sua spada e la porta ancora, quella che stringe tra i denti. Il sogno di lei è diventato il suo, e lui lo porta per entrambi.',
          en: 'Asleep on deck, Zoro dreams of the dojo where he grew up. He could beat every adult there, but never [[kuina|Kuina]], the master’s daughter, who defeated him two thousand times. After their last bout, fought with real swords, she confessed in tears that girls are told they can never become the strongest, and Zoro, furious, made her promise that one of the two of them would be the greatest swordsman in the world. The next morning she fell down the stairs and died. Zoro asked for her sword and carries it still, the one he holds in his teeth. Her dream became his, and he carries it for both of them.',
        },
      },
    },
    {
      episode: 24,
      value: {
        event: 'defeat-at-the-baratie',
        title: { it: 'Sconfitta al Baratie', en: 'Defeat at the Baratie' },
        body: {
          it: 'Il più grande spadaccino del mondo arriva al ristorante galleggiante su una barchetta a forma di bara, e Zoro, che ha preso il mare per trovarlo, lo sfida sul posto. [[dracule-mihawk|Mihawk]] estrae un coltellino grande come un tagliacarte e con quello ferma tutte e tre le spade. Zoro non indietreggia: una ferita sulla schiena, dice, è la vergogna di uno spadaccino. Così si volta e prende la lama nera in pieno petto, e cade in mare. Mihawk gli lascia la vita e gli dice di superarlo. Tirato fuori dall’acqua, Zoro alza la spada verso [[monkey-d-luffy|Rufy]] e giura che non perderà mai più.',
          en: 'The greatest swordsman in the world arrives at the floating restaurant on a small coffin-shaped boat, and Zoro, who went to sea to find him, challenges him on the spot. [[dracule-mihawk|Mihawk]] draws a knife the size of a letter opener and stops all three swords with it. Zoro will not step back: a wound on the back, he says, is a swordsman’s shame. So he turns and takes the black blade across the chest, and falls into the sea. Mihawk lets him live and tells him to surpass him. Pulled out of the water, Zoro raises his sword toward [[monkey-d-luffy|Luffy]] and swears he will never lose again.',
        },
      },
    },
    {
      episode: 49,
      value: {
        title: {
          it: 'La maledizione che non lo tocca',
          en: 'The curse that never touches him',
        },
        body: {
          it: 'A Rogue Town [[tashigi|Tashigi]] lo mette a lucidare i pavimenti della base per ripagare gli occhiali che le ha rotto, scambiandola per un fantasma del suo passato, ma due marine lo riconoscono e Zoro fugge portandosi via i loro soldi. Con quelli va in un’armeria per sostituire le due lame che [[dracule-mihawk|Mihawk]] gli ha spezzato: sceglie la maledetta Sandai Kitetsu e la lancia in aria, offrendole il proprio braccio. La spada gli gira intorno senza toccarlo. Colpito dalla sua fortuna, l’armaiolo gliela regala insieme alla Yubashiri, senza chiedere un soldo.',
          en: 'In Loguetown [[tashigi|Tashigi]] sets him to mopping the base floors to pay for the glasses he broke, mistaking her for a ghost from his past, but two Marines recognise him and Zoro fights free, taking their money with him. He spends it at a sword shop to replace the two blades [[dracule-mihawk|Mihawk]] shattered: he picks the supposedly cursed Sandai Kitetsu and throws it into the air, offering it his own arm. The blade circles his skin without drawing blood. Impressed by his luck, the old swordsmith hands it over along with the Yubashiri, free of charge.',
        },
      },
    },
    {
      episode: 65,
      value: {
        title: {
          it: 'Cento cacciatori di taglie, un capitano che dorme',
          en: 'A hundred bounty hunters, one sleeping captain',
        },
        body: {
          it: "Un centinaio di cacciatori di taglie ha il controllo di Whisky Peak, e quasi tutti danno la caccia a Zoro per tutta la notte. Lui non si lascia mai mettere all'angolo: sparisce da un tetto all'altro, taglia le loro fila senza svegliare un'anima in paese, e lascia che una delle sue due nuove lame risponda da sola quando una donna gli scaglia contro un barile di vino. Cannoni, proiettili e un pugno che spacca in due un tetto mancano tutti il bersaglio. Quando l'ultimo agente capisce quanto abbiano sottovalutato questa ciurma, Zoro tiene già uno di loro per il cranio con una sola mano — e [[monkey-d-luffy|Rufy]] ha dormito per tutta la scazzottata.",
          en: 'A hundred bounty hunters have the run of Whisky Peak, and nearly every one of them is hunting Zoro through the night. He never lets them corner him: he vanishes from rooftop to rooftop, cuts through their ranks without waking a soul in town, and lets one of his two new blades answer for him on its own when a woman swings a wine barrel his way. Cannons, bullets and a punch that cracks a roof in half all miss their mark. By the time the last agent works out how badly they misjudged this crew, Zoro is holding one of them one-handed by the skull — and [[monkey-d-luffy|Luffy]] has slept through the entire fight.',
        },
      },
    },
    {
      episode: 74,
      chapter: 122,
      value: {
        title: {
          it: 'Pronto a tagliarsi le gambe',
          en: 'Ready to cut off his own legs',
        },
        body: {
          it: '[[mr-3|Mr. Three]] ha intrappolato Zoro, [[nami|Nami]] e [[nefertari-vivi|Bibi]] nella sua cera e li ha messi su un candelabro gigante che li ricopre di cera, trasformandoli piano piano in statue. [[brogy|Brogi]] è a terra accanto a loro, bloccato da altra cera. Lo strato che li avvolge cresce di minuto in minuto. Zoro decide che non morirà in un modo così stupido: si taglierà le gambe e si aprirà la strada combattendo. Prima che possa farlo, arrivano [[monkey-d-luffy|Rufy]], [[usopp|Usop]] e [[karoo|Karl]].',
          en: '[[mr-3|Mr. 3]] has caught Zoro, [[nami|Nami]] and [[nefertari-vivi|Vivi]] in his wax and set them on a giant candle stand that covers them in wax, slowly turning them into statues. [[brogy|Brogy]] lies beside them, held down by more wax. The coat around them grows by the minute. Zoro decides he will not die in such a stupid way: he will cut off his own legs and fight his way free. Before he can do it, [[monkey-d-luffy|Luffy]], [[usopp|Usopp]] and [[karoo|Karoo]] arrive.',
        },
      },
    },
    {
      episode: 83,
      chapter: 139,
      value: {
        title: { it: 'Un cappotto per il freddo', en: 'A coat for the cold' },
        body: {
          it: 'Rimasto indietro con la Going Merry, Zoro si è allontanato ad allenarsi nella neve, e la valanga lo ha travolto. [[nefertari-vivi|Bibi]] e [[usopp|Usop]] lo trovano mezzo nudo, e insieme tornano al villaggio. Lì gli uomini di [[wapol|Wapol]] impediscono agli abitanti di tirare fuori [[dalton|Dolton]] dalla neve. Appena Zoro capisce che sono nemici, ne mette a terra uno e gli prende il cappotto. Gli abitanti lo ringraziano, mentre Zoro è soprattutto contento di quanto il cappotto sia caldo.',
          en: 'Left behind with the Going Merry, Zoro went off training in the snow, and the avalanche caught him. [[nefertari-vivi|Vivi]] and [[usopp|Usopp]] come across him half-naked, and together they make their way back to the village. There [[wapol|Wapol]]’s men are stopping the villagers from digging [[dalton|Dalton]] out of the snow. Once Zoro learns they are the enemy, he knocks one of them down and takes his coat. The villagers thank him, while Zoro is mostly pleased with how warm the coat is.',
        },
      },
    },
    {
      episode: 106,
      chapter: 169,
      value: {
        event: 'the-vip-room-is-a-trap',
        title: { it: 'In gabbia con un marine', en: 'Locked in with a Marine' },
        body: {
          it: 'Per le strade di Rainbase Zoro scappa da [[tashigi|Tashigi]] invece di affrontarla, e finisce al casinò di [[crocodile|Crocodile]]. Entra con [[monkey-d-luffy|Rufy]], [[nami|Nami]] e [[usopp|Usop]], e [[smoker|Smoker]] li segue. Il personale li accompagna in una sala VIP, ed è una trappola: cadono tutti in una gabbia, capitano della Marina compreso. Smoker spiega che le sbarre sono di agalmatolite, la pietra con cui la Marina costruisce le sue prigioni. Crocodile li saluta dall’altra parte.',
          en: 'In the streets of Rainbase Zoro runs from [[tashigi|Tashigi]] rather than fight her, and ends up at [[crocodile|Crocodile]]’s casino. He goes in with [[monkey-d-luffy|Luffy]], [[nami|Nami]] and [[usopp|Usopp]], and [[smoker|Smoker]] follows them. The staff lead them to a VIP room, and it is a trap: they all fall into a cage, the Marine captain included. Smoker tells them the bars are seastone, the stone the Marines build their prisons from. Crocodile greets them from the other side.',
        },
      },
    },
    {
      episode: 119,
      value: {
        title: {
          it: 'Il respiro di tutte le cose',
          en: 'The breath of all things',
        },
        body: {
          it: "Ogni attacco che Zoro sferra contro [[mr-1|Mr. One]] lo attraversa senza effetto o si infrange contro un corpo diventato acciaio puro, e una raffica finale di lame rotanti lo abbatte infine sotto un pilastro che crolla. Lui si rialza comunque. Ricordando qualcosa che il suo vecchio maestro gli disse un tempo — che uno spadaccino capace di non tagliare nulla può tagliare qualunque cosa — Zoro smette di forzare la lama contro l'acciaio e impara invece a sentire la forma del mondo intorno a sé, la venatura di una foglia, il vero filo di una pietra. Una sola spada, sguainata in silenzio, basta per abbattere finalmente Mr. One.",
          en: 'Every attack Zoro throws at [[mr-1|Mr. 1]] passes clean through him or shatters against a body turned to solid steel, and a final flurry of spinning blades finally drops him under a collapsing pillar. He gets up anyway. Remembering something his old teacher once told him — that a swordsman who can cut nothing can cut anything — Zoro stops trying to force his blade through steel and instead learns to feel the shape of the world around him, the grain of a leaf, the true edge of a stone. One sword, drawn quietly, is all it takes to finally cut Mr. 1 down.',
        },
      },
    },
    {
      episode: 178,
      value: {
        title: {
          it: 'La nuvola di ferro si spezza',
          en: 'The iron cloud breaks',
        },
        body: {
          it: 'Intrappolato nel duello a morte di [[ohm|Ohm]] insieme a [[wyper|Wiper]] e [[gan-fall|Gan Foll]], Zoro non riesce a colpirlo: il sacerdote lo segue alla cieca attraverso pareti di nuvola indurita e risponde a ogni fendente con un contrattacco della propria Nuvola di Ferro. Poi trova [[tony-tony-chopper|Chopper]] steso privo di sensi dalle sue mani, e per una volta combatte solo per vendetta. Si toglie gli occhialini, aspetta che sia Ohm ad accorciare le distanze, e legge l’attacco che arriva attraverso la lama invece che con gli occhi: un solo fendente, Santoryu Hyakuhachi Pound Ho, squarcia la nuvola di ferro e lo abbatte.',
          en: 'Trapped inside [[ohm|Ohm]]’s barbed death match with [[wyper|Wyper]] and [[gan-fall|Gan Fall]], Zoro can’t land a hit: the priest tracks him blind through walls of hardened cloud and answers every strike with an Iron Cloud counter of his own. Then he finds [[tony-tony-chopper|Chopper]] beaten unconscious at Ohm’s hands, and for once fights for nothing but revenge. He discards his bandana, waits for Ohm to close the distance himself, and reads the attack coming through the blade rather than the eye: one cut, Santoryu Hyakuhachi Pound Ho, tears straight through the iron cloud and puts Ohm down.',
        },
      },
    },
    {
      episode: 300,
      chapter: 418,
      value: {
        event: 'asura',
        title: { it: 'Asura', en: 'Asura' },
        body: {
          it: 'Nella Torre della Giustizia, finalmente libero dalle manette, Zoro affronta [[kaku|Kaku]]. L’uomo giraffa mescola le spade ai poteri del suo frutto e ha la meglio, ma quando insulta [[nico-robin|Robin]] Zoro smette di trattenersi. Per sola forza di volontà gli spuntano due teste e quattro braccia in più, nove lame in tutto, e Kaku riconosce in quella visione lo spirito stesso dello spadaccino. Asura taglia il Rankyaku più potente di Kaku e lo abbatte. Zoro gli riferisce un messaggio di [[paulie|Pauly]]: il CP9 è licenziato. Kaku ammette che fare il carpentiere gli piaceva; Zoro gli dice che può sempre provare con lo zoo. Kaku ride e gli consegna la chiave.',
          en: 'In the Tower of Justice, free of the handcuffs at last, Zoro faces [[kaku|Kaku]]. The giraffe-man mixes swordplay with his fruit’s powers and has the upper hand, but when he insults [[nico-robin|Robin]], Zoro stops holding back. Through sheer will, two more heads and four more arms seem to rise from him, nine blades in all, and Kaku recognises the vision as the swordsman’s own spirit. Asura cuts straight through Kaku’s strongest Rankyaku and drops him. Zoro passes on a message from [[paulie|Paulie]]: CP9 is fired. Kaku admits he liked being a shipwright; Zoro says he can always try the zoo. Kaku laughs and hands over his key.',
        },
      },
    },
    {
      episode: 320,
      value: {
        title: { it: 'Il doppio, e va bene così', en: 'Worth twice as much' },
        body: {
          it: 'Zoro ha appena perso Yubashiri, la spada ridotta a un’elsa arrugginita a Enies Lobby, e quando si parla delle navi fantasma del Triangolo Florian l’unica cosa che gli interessa è se a bordo ci sia una buona lama da prendere. Poi arriva [[zambai|Zanbai]] con i nuovi avvisi di taglia. Zoro il Cacciatore di pirati: centoventi milioni, il doppio dei sessanta di prima. Non si lamenta nemmeno per un istante. Una taglia più alta vuol dire che a cercarlo verranno avversari più forti, ed è esattamente quello che vuole.',
          en: 'Zoro has just lost Yubashiri, the sword left a rusted hilt at Enies Lobby, and when talk turns to the ghost ships of the Florian Triangle, all he wants to know is whether one of them might carry a good blade. Then [[zambai|Zambai]] arrives with the new wanted posters. Pirate Hunter Zoro: one hundred and twenty million, double the sixty he had before. He doesn’t complain for a moment. A bigger bounty means stronger opponents will come looking for him, which is exactly what he wants.',
        },
      },
    },
    TB_ONE_AT_A_TIME,
    TB_AWAKE,
    {
      episode: 362,
      chapter: 467,
      value: {
        event: 'ryuma-falls-shusui-begins',
        title: {
          it: 'Ryuma cade, nasce Shusui',
          en: 'Ryuma falls, Shusui begins',
        },
        body: {
          it: 'Nel laboratorio di [[hogback|Hogback]], [[ryuma|Ryuma]], lo zombie samurai animato dall’ombra di [[brook|Brook]], sta per tagliargli l’afro quando Zoro blocca il colpo e prende il suo posto nel duello. Promette che si prenderà Shusui, la lama leggendaria al fianco del morto, e mantiene la parola: il combattimento distrugge il laboratorio e finisce sul tetto, tra fendenti che tagliano fino alle fiamme blu. Sconfitto, Ryuma sceglie di lasciargli la spada, certo che la sua anima sarà più felice servendo chi lo ha battuto. L’ombra di Brook torna al suo corpo mentre quello di Ryuma brucia in cenere.',
          en: 'In [[hogback|Hogback]]’s laboratory, [[ryuma|Ryuma]], the samurai zombie animated by [[brook|Brook]]’s own shadow, is about to cut off his afro when Zoro blocks the strike and takes his place in the duel. He promises he’ll take Shusui, the legendary blade at the corpse’s hip, and keeps his word: the fight wrecks the laboratory and finishes on the roof, blades crossing until blue flames spread from a final cut. Defeated, Ryuma chooses to leave him the sword, certain its soul will be happier serving the man who beat it. Brook’s shadow returns to its body as Ryuma’s corpse burns to ash.',
        },
      },
    },
    {
      episode: 377,
      chapter: 485,
      value: {
        event: 'nothing-happened',
        title: { it: 'Non è successo niente', en: 'Nothing happened' },
        body: {
          it: 'Thriller Bark è finita e la ciurma giace priva di sensi tra le rovine quando un membro della Flotta dei Sette, [[bartholomew-kuma|Orso Bartholomew]], viene a prendere la testa di [[monkey-d-luffy|Rufy]]. Zoro, che a stento sta in piedi, gli ferisce una spalla e sotto trova il metallo, ma non riesce a fermarlo. Allora offre la propria testa al posto di quella e chiede che il capitano sia risparmiato. Orso risponde con un patto: estrae tutto il dolore dal corpo di Rufy in un’unica bolla tremolante, e Zoro ci entra. Quando [[sanji|Sanji]] lo trova all’alba, è in una radura, inzuppato del proprio sangue, ancora in piedi. Gli chiede che cosa è successo. Zoro risponde: niente. Non è successo niente.',
          en: 'Thriller Bark is over, and the crew lies unconscious among the ruins when a Warlord of the Sea, [[bartholomew-kuma|Bartholomew Kuma]], comes for [[monkey-d-luffy|Luffy]]’s head. Zoro, barely able to stand, cuts his shoulder and finds metal underneath, but cannot stop him. So he offers his own head instead and asks that the captain be spared. Kuma answers with a bargain: he draws all the pain out of Luffy’s body into a single quivering bubble, and Zoro walks into it. When [[sanji|Sanji]] finds him at dawn he is in a clearing, drenched in his own blood, still on his feet. Asked what happened, Zoro says: nothing. Nothing happened.',
        },
      },
    },
    {
      episode: 404,
      value: {
        title: { it: 'Sparisce per primo', en: 'Gone first' },
        body: {
          it: 'Sabaody è nel caos, e Zoro sta ancora fuggendo insieme a [[usopp|Usop]] e [[brook|Brook]] da [[sentomaru|Sentomaru]] e dai suoi Pacifista quando il vero [[bartholomew-kuma|Orso Bartholomew]] compare all’improvviso davanti a loro. Zoro, già a pezzi per i colpi incassati poco prima, non fa in tempo a difendersi: una zampata, e sparisce dentro una bolla di sapone senza che nessuno veda dove va a finire. Usop e Brook restano pietrificati, incapaci di fare qualsiasi cosa per fermarlo. Zoro è il primo della ciurma a sparire quel giorno; molti altri lo seguiranno.',
          en: 'Sabaody is chaos, and Zoro is still fleeing alongside [[usopp|Usopp]] and [[brook|Brook]] from [[sentomaru|Sentomaru]] and his Pacifista when the real [[bartholomew-kuma|Bartholomew Kuma]] suddenly appears in front of them. Zoro, already battered from blows taken moments before, has no time to defend himself: one swipe of the paw, and he vanishes inside a soap bubble with nobody seeing where he goes. Usopp and Brook stand frozen, unable to do anything to stop it. Zoro is the first of the crew to vanish that day; many more will follow him.',
        },
      },
    },
    {
      episode: 515,
      value: {
        event: 'on-his-knees-before-mihawk',
        title: {
          it: 'In ginocchio davanti a Mihawk',
          en: 'On his knees before Mihawk',
        },
        body: {
          it: 'La zampa di [[bartholomew-kuma|Orso]] lo ha spedito a Kuraigana, un’isola grigia di rovine e babbuini armati di spada, dove le sole altre persone sono una ragazza dei fantasmi, [[perona|Perona]], e l’uomo che lo ha abbattuto al Baratie: [[dracule-mihawk|Mihawk]] vive nel castello. Zoro ha letto il giornale e capito il messaggio di [[monkey-d-luffy|Rufy]]: due anni, non tre giorni. Così l’uomo che ha giurato di non perdere mai più si inginocchia nella polvere davanti al suo rivale e lo supplica di insegnargli. Mihawk, disgustato, rifiuta; poi sente che Zoro ha già battuto tutti i babbuini dell’isola, e accetta.',
          en: '[[bartholomew-kuma|Kuma]]’s paw sent him to Kuraigana, a grey island of ruins and sword-wielding baboons, where the only other people are a ghost girl, [[perona|Perona]], and the man who cut him down at the Baratie: [[dracule-mihawk|Mihawk]] lives in the castle. Zoro has read the newspaper and understood [[monkey-d-luffy|Luffy]]’s message: two years, not three days. So the man who swore never to lose again kneels in the dirt in front of his rival and begs him to teach him. Mihawk, disgusted, refuses; then he hears that Zoro has already beaten every baboon on the island, and he agrees.',
        },
      },
    },
    {
      episode: 521,
      value: {
        title: {
          it: 'Primo a tornare, poi il falso Zoro',
          en: 'First one back, then Fake Zoro',
        },
        body: {
          it: 'Zoro è il primo della ciurma a farsi vivo a Sabaody, esattamente due anni dopo la separazione. Mentre aspetta gli altri, un impostore con le sue stesse tre spade gira per l’arcipelago spacciandosi per lui, parte di una banda che ha rubato il nome della ciurma intera per arruolare pirati. Quando la Marina piomba sul raduno con un’arma alta il triplo di un uomo, la truffa crolla e il falso Zoro scappa terrorizzato. Il vero Zoro, ritrovato [[monkey-d-luffy|Rufy]], abbatte insieme a [[sanji|Sanji]] quell’arma prima che i tre tornino dal resto della ciurma.',
          en: 'Zoro is the first of the crew to show up at Sabaody, exactly two years after they scattered. While he waits for the others, an impostor carrying his same three swords works the archipelago pretending to be him, part of a gang that stole the whole crew’s name to recruit pirates. When the Marines descend on the gathering with a weapon three times a man’s height, the fraud collapses and the fake Zoro bolts in terror. The real Zoro, reunited with [[monkey-d-luffy|Luffy]], brings that same weapon down alongside [[sanji|Sanji]] before the three head back to the rest of the crew.',
        },
      },
    },
    {
      episode: 538,
      chapter: 619,
      value: {
        title: {
          it: 'In trappola al Palazzo Ryugu',
          en: 'Trapped in Ryugu Palace',
        },
        body: {
          it: 'Dopo aver ferito [[hody-jones|Hody Jones]] sott’acqua, Zoro cerca di uscire dal palazzo con l’aiuto di [[neptune|Nettuno]]. Il re apre una via di fuga per le sue guardie. Hody è ancora a terra quando uno dei suoi gli dà una pillola. Si rialza e sbarra la via a Nettuno. Le guardie riescono a uscire, ma Zoro e il re vengono fatti prigionieri.',
          en: 'After cutting [[hody-jones|Hody Jones]] underwater, Zoro tries to escape the palace with [[neptune|Neptune]]’s help. The king opens an escape route for his guards. Hody is still down when one of his men gives him a pill. He gets back up and cuts off Neptune’s escape. The guards make it out, but Zoro and the king are taken prisoner.',
        },
      },
    },
    {
      episode: 566,
      value: {
        title: { it: 'Un fendente per Hyozo', en: 'One stroke for Hyouzou' },
        body: {
          it: '[[hyouzou|Hyozo]] si è caricato di pillole energetiche e sfida di nuovo Zoro, otto spade grondanti di veleno contro le sue tre. Zoro gli volta le spalle e se ne va: dice che non può tagliare chi non ha vera voglia di combattere, e lo chiama una rana in fondo a un pozzo, cieca al mondo fuori. Hyozo ride e gli si lancia addosso da dietro. Zoro si gira appena in tempo e lo apre con un solo fendente, Rengoku Onigiri, poi si scusa: lo aveva scambiato per quella rana, ma una rana non avrebbe mai osato tanto.',
          en: '[[hyouzou|Hyouzou]] has loaded up on energy pills and comes at Zoro again, eight poison-slick swords against his three. Zoro turns his back and walks away: he says he cannot cut down someone with no real will to fight, and calls him a frog at the bottom of a well, blind to the world outside it. Hyouzou laughs and lunges at him from behind. Zoro turns just in time and opens him up with a single stroke, Rengoku Onigiri, then apologizes: he had mistaken him for that frog, but a frog would never have dared this much.',
        },
      },
    },
    SNOW_WOMAN,
    STONE_GIANT,
    {
      episode: 956,
      value: {
        title: { it: 'Enma al posto di Shusui', en: 'Enma for Shusui' },
        body: {
          it: 'Zoro è venuto a Ringo per Shusui e ha avuto la meglio su [[gyukimaru|Gyukimaru]], il ladro del ponte che la custodiva; poi [[kozuki-hiyori|Hiyori]] gli chiede di lasciarla. È il tesoro sacro di Wano, e il paese ha sofferto quando [[gecko-moria|Gekko Moria]] l’ha portata via. Al suo posto gli offre la spada di suo padre, Enma, l’unica che abbia mai ferito [[kaido|Kaido]]. Zoro accetta, a patto di poter visitare la tomba di [[ryuma|Ryuma]]. A Kuri [[tenguyama-hitetsu|Hitetsu]] gliela mette in mano, e la lama gli beve tanto Haki che un fendente di prova stacca la parete di roccia dietro l’albero. Hitetsu la dice indomabile; Zoro giura che ne farà una lama nera.',
          en: 'Zoro has come to Ringo for Shusui and bested [[gyukimaru|Gyukimaru]], the bridge thief who kept it; then [[kozuki-hiyori|Hiyori]] asks him to leave it. It is Wano’s sacred treasure, and the country suffered when [[gecko-moria|Moria]] carried it off. In its place she offers her father’s sword, Enma, the only one ever to wound [[kaido|Kaido]]. Zoro agrees, on condition that he may visit [[ryuma|Ryuma]]’s grave. In Kuri [[tenguyama-hitetsu|Hitetsu]] puts it in his hands, and it drains his Haki so hard that a test cut at a tree slices away the cliff behind. Hitetsu calls it impossible to wield; Zoro says he will make it a black blade.',
        },
      },
    },
    {
      episode: 1027,
      chapter: 1010,
      value: {
        title: { it: 'Asura sul tetto', en: 'Asura on the roof' },
        body: {
          it: 'Sul tetto di Onigashima, Zoro e [[trafalgar-law|Law]] hanno appena spinto [[charlotte-linlin|Big Mom]] giù dal bordo dell’isola, e [[kaido|Kaido]] ha steso [[monkey-d-luffy|Rufy]] e sta per finirlo. Zoro, che si regge a stento dopo aver incassato il colpo combinato dei due Imperatori, spende le ultime forze: lo stile a nove spade, Asura, per la prima volta da anni. Il taglio apre il petto di Kaido sulla sua vecchia cicatrice, e Kaido, sbalordito, sente nel colpo l’Haki del Re Conquistatore, un potere che Zoro non sapeva di avere. Non basta ad abbatterlo: l’Imperatore risponde e mette a terra Zoro e Law. Dietro di loro, Rufy si rialza.',
          en: 'On the roof of Onigashima, Zoro and [[trafalgar-law|Law]] have just pushed [[charlotte-linlin|Big Mom]] over the edge of the island, and [[kaido|Kaido]] has knocked [[monkey-d-luffy|Luffy]] out and is about to finish him. Zoro, barely standing after taking the two Emperors’ combined blow, spends what strength he has left: Nine Sword Style, Asura, for the first time in years. The cut opens Kaido’s chest across his old scar, and Kaido, stunned, feels Conqueror’s Haki in the blow, a power Zoro didn’t know he had. It is not enough to bring him down: the Emperor strikes back and drops both Zoro and Law. Behind them, Luffy gets to his feet.',
        },
      },
    },
    {
      episode: 1062,
      value: {
        title: { it: 'Re degli Inferi', en: 'King of Hell' },
        body: {
          it: 'A Onigashima Zoro affronta [[king|King]], il più forte tra gli uomini di [[kaido|Kaido]], uno spadaccino dalle ali nere e la schiena di fuoco che nessuna lama sembra scalfire. Ha combattuto tutta la notte con le ossa rotte e una spada, Enma, che gli beve le forze più in fretta di quanto lui riesca a darle. Poi capisce: quando la fiamma sulla schiena di King si spegne, lui è più veloce, ma può anche essere tagliato. Zoro aspetta quell’istante. Ricorda la promessa fatta al dojo e il giuramento al Baratie, e dice che per diventare il più grande spadaccino è pronto a farsi Re degli Inferi. Tre lame calano, e King cade con loro.',
          en: 'On Onigashima Zoro faces [[king|King]], the strongest of [[kaido|Kaido]]’s men, a swordsman with black wings and a back of fire that no blade seems to bite. He has fought through the night with broken bones and a sword, Enma, that drinks his strength faster than he can give it. Then he understands: when the flame on King’s back goes out he is faster, but he can also be cut. Zoro waits for that instant. He remembers the promise made at the dojo and the oath at the Baratie, and says that to become the greatest swordsman he is ready to become the King of Hell. Three blades fall, and King falls with them.',
        },
      },
    },
    {
      episode: 1145,
      value: {
        title: { it: 'Di nuovo Lucci', en: 'Lucci, again' },
        body: {
          it: 'Quando [[rob-lucci|Lucci]] tradisce i Cappello di Paglia e prova a colpire [[vegapunk|Vegapunk]], e [[stussy|Stussy]] incassa il colpo al suo posto, Zoro gli dà del vigliacco e lo affronta. Lo scontro si trascina a lungo: Lucci, nella sua forma risvegliata, si nasconde tra i cespugli, e Zoro lo scova con l’olfatto. Poi [[sanji|Sanji]] dà a Zoro del peso morto per non aver ancora chiuso la faccenda. Zoro risponde con un solo fendente che apre tre ferite profonde sul petto di Lucci. Lucci sputa sangue e prova ancora a rialzarsi, finché [[jinbe|Jinbe]] non gli dice che è finita e lo respinge con un colpo di karate che lo riporta alla forma umana.',
          en: 'When [[rob-lucci|Lucci]] turns on the Straw Hats and strikes at [[vegapunk|Vegapunk]], and [[stussy|Stussy]] takes the blow instead, Zoro calls him spineless and takes him on. The fight drags on: Lucci, in his awakened form, hides in the bushes, and Zoro finds him by smell. Then [[sanji|Sanji]] calls Zoro deadweight for not having finished yet. Zoro answers with a single slash that leaves three deep wounds across Lucci’s chest. Lucci coughs blood and still tries to rise, until [[jinbe|Jinbe]] tells him the fight is over and drives him back with a karate strike that forces him into human form.',
        },
      },
    },
  ],

  'shanks': [
    {
      episode: 4,
      value: {
        title: { it: 'Un cappello e una promessa', en: 'A hat and a promise' },
        body: {
          it: 'Per un anno la sua ciurma ha bevuto nella taverna del Villaggio di Foosha, e un bambino di sette anni, [[monkey-d-luffy|Rufy]], lo ha supplicato ogni giorno di portarlo per mare. Shanks ride e dice no. Quando il bandito [[higuma|Higuma]] gli rompe una bottiglia in testa, lascia correre: una rissa non vale niente. Quando lo stesso bandito getta [[monkey-d-luffy|Rufy]] in mare, si tuffa e lo strappa a un mostro marino, lasciando il braccio sinistro fra quelle fauci. Il giorno della partenza, [[monkey-d-luffy|Rufy]] giura che avrà una ciurma più forte della sua e diventerà il Re dei Pirati. Shanks gli posa in testa il suo cappello di paglia: glielo restituirà quando sarà un grande pirata.',
          en: 'For a year his crew has drunk in the tavern of Foosha Village, and a seven-year-old boy, [[monkey-d-luffy|Luffy]], has begged him every day to take him to sea. Shanks laughs and says no. When the bandit [[higuma|Higuma]] breaks a bottle over his head, he lets it go: a brawl is worth nothing. When the same bandit throws [[monkey-d-luffy|Luffy]] into the sea, he dives in and tears him from a sea monster, leaving his left arm in its jaws. On the day he sails, [[monkey-d-luffy|Luffy]] swears he will gather a crew stronger than his and become King of the Pirates. Shanks sets his straw hat on the boy’s head: give it back when you are a great pirate.',
        },
      },
    },
    {
      episode: 45,
      chapter: 96,
      value: {
        event: 'a-toast-for-the-boy-in-the-hat',
        title: {
          it: 'Un brindisi per il ragazzo col cappello',
          en: 'A toast for the boy in the hat',
        },
        body: {
          it: 'La notizia arriva sull’isola dei Pirati di Shanks: la testa di [[monkey-d-luffy|Rufy]] vale trenta milioni di berry, la più alta mai vista nell’East Blue. A portarla è [[dracule-mihawk|Mihawk]] in persona, arrivato via mare fino a loro solo per questo. La ciurma esplode a festeggiare il ragazzo che un tempo mendicava un posto sulla nave, e Shanks alza un bicchiere con Mihawk, ricordando quella sera in taverna in cui gli lasciò in testa il proprio cappello di paglia.',
          en: 'Word reaches Shanks’s island: [[monkey-d-luffy|Luffy]]’s head is now worth thirty million berries, the highest bounty East Blue has ever seen. It’s [[dracule-mihawk|Mihawk]] who brings it, sailing all the way out just to deliver the news in person. The crew erupts celebrating the boy who once begged for a spot on their ship, and Shanks raises a cup with Mihawk, remembering the night in the tavern when he set his own straw hat on the kid’s head.',
        },
      },
    },
    {
      episode: 151,
      value: {
        title: {
          it: 'Un capitano rivale, avvertito in silenzio',
          en: 'A rival captain, warned quietly',
        },
        body: {
          it: 'A Mary Geoise arriva la notizia: Shanks il Rosso ha mandato uomini oltre il mare per aprire un contatto con un capitano rivale, nella speranza di fermare la guerra che la caccia di [[marshall-d-teach|Teach]] a una taglia rischia di scatenare fra due ciurme che nessuna delle due parti può permettersi di perdere. I cinque che governano il mondo chiamano l’incontro stesso il pericolo maggiore, e si affrettano a riempire il seggio lasciato vuoto da Crocodile prima che l’equilibrio si sposti ancora. Nessuno in quella sala vuole che i due capitani si siedano faccia a faccia.',
          en: 'Word reaches Mary Geoise: Red-Haired Shanks has sent men across the sea to open contact with a rival captain, hoping to head off the war [[marshall-d-teach|Teach]]’s hunt for a bounty risks starting between two crews neither side can afford to lose. The World Government’s own rulers call the meeting itself the greater danger, and scramble to fill the empty Warlord seat left by Crocodile’s fall before the balance tips any further. Nobody in that room wants the two captains to sit down face to face.',
        },
      },
    },
    {
      episode: 316,
      value: {
        title: { it: 'Due Imperatori, un cielo', en: 'Two Emperors, one sky' },
        body: {
          it: 'La sua lettera è stata strappata senza essere letta: se vuole parlare con [[edward-newgate|Barbabianca]] deve venire di persona, con del buon rum. Shanks viene. Sale sulla nave del vecchio Imperatore e i marinai più giovani svengono solo per la sua presenza. I due bevono e ricordano: ai tempi di [[gold-roger|Gold Roger]], Shanks era un mozzo sulla nave del Re dei Pirati, insieme a [[buggy|Bagy]]. Poi indica le tre cicatrici sull’occhio: gliele ha fatte [[marshall-d-teach|Teach]], un uomo di [[edward-newgate|Barbabianca]], e chiede di fermare [[portgas-d-ace|Ace]], che gli sta dando la caccia. [[edward-newgate|Barbabianca]] rifiuta. Le due lame si incontrano, e il cielo sopra la nave si spacca in due.',
          en: 'His letter was torn up unread: if he wants to talk to [[edward-newgate|Whitebeard]] he must come in person, and bring good rum. Shanks comes. He boards the old Emperor’s ship and the younger sailors faint from his presence alone. The two drink and remember: in [[gold-roger|Gold Roger]]’s day, Shanks was a cabin boy aboard the Pirate King’s ship, alongside [[buggy|Buggy]]. Then he points to the three scars over his eye: [[marshall-d-teach|Teach]], one of [[edward-newgate|Whitebeard]]’s men, gave them to him, and he asks him to stop [[portgas-d-ace|Ace]], who is hunting that man down. [[edward-newgate|Whitebeard]] refuses. The two blades meet, and the sky above the ship splits in two.',
        },
      },
    },
    {
      episode: 434,
      chapter: 533,
      value: {
        title: {
          it: 'Ferma un altro Imperatore per strada',
          en: 'He stops another Emperor on the way',
        },
        body: {
          it: 'Mentre [[edward-newgate|Barbabianca]] muove la sua flotta su Marineford, un altro dei quattro Imperatori tenta di approfittarne per colpire i suoi uomini alle spalle. La notizia che arriva alla Marina getta tutti nel panico: Shanks lo ha intercettato per strada, da solo, e i due capitani si sono fronteggiati fino a uno stallo senza che le due flotte si scontrassero davvero. Nessuno sa cosa si siano detti. Ai piani alti della Marina la domanda che conta di più non è più chi vincerà la guerra, ma cosa succederà il giorno in cui due Imperatori smetteranno di evitarsi.',
          en: 'While [[edward-newgate|Whitebeard]] moves his fleet on Marineford, another of the four Emperors tries to use the moment to strike his men from behind. Word that reaches the Marines throws them into a panic: Shanks intercepted him alone, out at sea, and the two captains faced off to a stalemate without their fleets ever truly clashing. Nobody knows what passed between them. At the top of the Marines the question that matters most is no longer who will win the war, but what happens on the day two Emperors stop avoiding each other.',
        },
      },
    },
    {
      episode: 489,
      value: {
        title: {
          it: 'Sono venuto a fermare la guerra',
          en: 'I came to end this war',
        },
        body: {
          it: '[[portgas-d-ace|Ace]] e [[edward-newgate|Barbabianca]] sono morti, e a Marineford si continua a uccidere senza più un motivo. Un giovane marine, [[koby|Kobi]], grida che basta così, e [[sakazuki|Akainu]] alza il pugno per zittirlo: la spada di Shanks lo ferma. Quei pochi secondi di coraggio, dice, hanno cambiato il destino del mondo. Lancia il suo cappello di paglia a [[buggy|Bagy]] perché lo riporti a [[monkey-d-luffy|Rufy]], che sta fuggendo ferito, e sceglie di non vederlo: la promessa non è ancora compiuta. Chiede a [[marshall-d-teach|Teach]] se vuole battersi; [[marshall-d-teach|Teach]] se ne va. Poi chiede che i morti abbiano una sepoltura, e la guerra finisce.',
          en: '[[portgas-d-ace|Ace]] and [[edward-newgate|Whitebeard]] are dead, and at Marineford the killing goes on with no reason left. A young Marine, [[koby|Koby]], shouts that it is enough, and [[sakazuki|Akainu]] raises his fist to silence him: Shanks’s sword stops it. Those few seconds of courage, he says, have changed the fate of the world. He tosses his straw hat to [[buggy|Buggy]] to carry back to [[monkey-d-luffy|Luffy]], who is fleeing wounded, and chooses not to see him: the promise is not yet kept. He asks [[marshall-d-teach|Teach]] whether he wants to fight; [[marshall-d-teach|Teach]] leaves. Then he asks that the dead be given a burial, and the war ends.',
        },
      },
    },
    {
      episode: 505,
      chapter: 590,
      value: {
        event: 'the-last-farewell-to-whitebeard-and-ace',
        title: {
          it: 'L’ultimo saluto a Barbabianca e Ace',
          en: 'The last farewell to Whitebeard and Ace',
        },
        body: {
          it: 'Settimane dopo la guerra, la ciurma di Shanks attracca nel Nuovo Mondo per il funerale di [[edward-newgate|Barbabianca]] e [[portgas-d-ace|Ace]], fianco a fianco con quel che resta dei loro uomini. [[marco|Marco]] lo ringrazia per aver strappato quei corpi alla Marina e per aver dato loro una sepoltura degna, invece di lasciarli come trofei di guerra. Mentre se ne va, Shanks pensa in silenzio a [[monkey-d-luffy|Rufy]]: va bene piangere, gli dice senza che lui possa sentirlo, ma quello che conta adesso è andare avanti.',
          en: 'Weeks after the war, Shanks’s crew docks in the New World for the funeral of [[edward-newgate|Whitebeard]] and [[portgas-d-ace|Ace]], standing alongside what is left of their men. [[marco|Marco]] thanks him for winning those bodies back from the Marines and giving them a proper burial instead of leaving them as trophies of war. As he leaves, Shanks thinks silently of [[monkey-d-luffy|Luffy]]: it’s all right to cry, he tells him though Luffy can’t hear it, but what matters now is moving forward.',
        },
      },
    },
    {
      episode: 1082,
      value: {
        title: { it: 'Un’onda da lontano', en: 'A wave from offshore' },
        body: {
          it: 'Una settimana dopo la caduta di [[kaido|Kaido]], la sua nave è al largo di Wano. Shanks guarda il nuovo manifesto di [[monkey-d-luffy|Rufy]] e ripensa al bambino della taverna, e al frutto che lui stesso rubò anni prima al Governo. La ciurma vorrebbe scendere a salutare [[monkey-d-luffy|Rufy]]; lui dice che non è ancora il momento. Sulla costa l’ammiraglio [[ryokugyu]] sta attaccando i samurai e [[momonosuke|Momonosuke]], che per la prima volta riesce a sputare fuoco. Da lontano Shanks scaglia un’onda di volontà così pesante da piegare l’ammiraglio, che si ritira. La nave rossa riparte, senza che [[monkey-d-luffy|Rufy]] sappia di averla avuta accanto.',
          en: 'A week after [[kaido|Kaido]]’s fall, his ship lies off the coast of Wano. Shanks looks at [[monkey-d-luffy|Luffy]]’s new wanted poster and thinks back to the boy in the tavern, and to the fruit he himself stole from the Government years ago. The crew want to go ashore and greet [[monkey-d-luffy|Luffy]]; he says it is not yet time. On the coast the Admiral [[ryokugyu]] is attacking the samurai and [[momonosuke|Momonosuke]], who manages to breathe fire for the first time. From offshore Shanks hurls a wave of will so heavy it bends the Admiral, who withdraws. The red ship sails on, without [[monkey-d-luffy|Luffy]] ever knowing it was there.',
        },
      },
    },
    THE_KID_PIRATES_SINK,
  ],

  'usopp': [
    {
      episode: 9,
      chapter: 25,
      value: {
        title: { it: 'Il bugiardo del villaggio', en: 'The village liar' },
        body: {
          it: 'Ogni mattina attraversa il villaggio gridando che i pirati stanno arrivando, e ogni mattina il villaggio lo insegue con le scope. Poi i pirati arrivano davvero: [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e [[nami|Nami]] cercano una nave, e lui li accoglie con una flotta inventata di ottanta milioni di uomini a cui nessuno crede. [[monkey-d-luffy|Rufy]] gli dice di conoscere suo padre, [[yasopp|Yasop]], il tiratore salpato con la ciurma di [[shanks|Shanks]]. Poi lo seguono fino alla villa sulla collina, dove ogni giorno racconta le sue storie a [[kaya|Kaya]], una ragazza malata, finché il maggiordomo Klahadore non lo scaccia come un teppista.',
          en: 'Every morning he runs through the village shouting that pirates are coming, and every morning the village chases him off with brooms. Then pirates really come: [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and [[nami|Nami]] are looking for a ship, and he greets them with an invented fleet of eighty million men that nobody believes in. [[monkey-d-luffy|Luffy]] tells him he knows his father, [[yasopp|Yasopp]], the marksman who sailed away with [[shanks|Shanks]]’s crew. Then they follow him up to the mansion on the hill, where he tells his stories every day to [[kaya|Kaya]], a sick girl, until the butler Klahadore throws him out as a delinquent.',
        },
      },
    },
    {
      episode: 18,
      value: {
        title: { it: 'Una bandiera sulla vela', en: 'A flag on the sail' },
        body: {
          it: 'Il maggiordomo era il pirata [[kuro|Kuro]], e il suo piano di uccidere [[kaya|Kaya]] è fallito sulla spiaggia: [[monkey-d-luffy|Rufy]] lo ha steso, e Usop ha centrato in faccia l’ipnotizzatore [[jango|Jango]] con un colpo di fionda. In paese nessuno deve saperlo: il villaggio ha bisogno della sua pace, e lui delle sue bugie. [[kaya|Kaya]] regala alla ciurma una caravella con la testa di pecora, la Going Merry, e Usop scioglie la sua [[ninjin-piiman-and-tamanegi|ciurma di bambini]] per salire a bordo con i pirati veri. Sulla vela dipinge il teschio con il cappello di paglia: per la prima volta la bandiera è davvero la sua.',
          en: 'The butler was the pirate [[kuro|Kuro]], and his plan to murder [[kaya|Kaya]] failed on the beach: [[monkey-d-luffy|Luffy]] knocked him out, and Usopp put a slingshot pellet in the face of the hypnotist [[jango|Jango]]. Nobody in the village must know: the village needs its peace, and he needs his lies. [[kaya|Kaya]] gives the crew a caravel with a sheep’s head, the Going Merry, and Usopp disbands his [[ninjin-piiman-and-tamanegi|crew of children]] to climb aboard with real pirates. On the sail he paints the skull in a straw hat: for the first time the flag is truly his.',
        },
      },
    },
    {
      episode: 40,
      value: {
        title: {
          it: 'Ketchup Boshi contro Pciù',
          en: 'Ketchup Boshi against Chew',
        },
        body: {
          it: 'Alle porte di Arlong Park Usop si sporca con una bomba di ketchup, la sua Ketchup Boshi, e finge di essere già morto per far calare la guardia a [[chew|Pciù]]. Il trucco non basta a fermarlo: Pciù lo stana sputando acqua come proiettili contro la foresta dove si nasconde, ma Usop lo ha già inzuppato di vino infiammabile e gli dà fuoco con un colpo mirato. Poi lo finisce a martellate, una dopo l’altra, finché non crolla privo di sensi. Per la prima volta contro un vero uomo-pesce, è proprio una delle sue bugie a tenerlo in vita.',
          en: 'At the gates of Arlong Park Usopp splatters himself with a ketchup bomb, Ketchup Boshi, and plays dead to make [[chew|Chew]] drop his guard. The trick doesn’t end it there: Chew hunts him down anyway, spitting water like bullets through the forest, but Usopp has already soaked him in flammable wine and sets him alight with one well-aimed shot. Then he finishes him with the hammer, blow after blow, until he drops unconscious. Against a real fish-man for the first time, it’s one of his own lies that keeps him alive.',
        },
      },
    },
    {
      episode: 76,
      chapter: 126,
      value: {
        title: { it: 'Una corda imbevuta d’olio', en: 'A rope soaked in oil' },
        body: {
          it: '[[nami|Nami]], [[roronoa-zoro|Zoro]] e [[nefertari-vivi|Bibi]] sono quasi del tutto coperti di cera, e [[monkey-d-luffy|Rufy]] beve il tè con [[miss-goldenweek|Miss Golden Week]], prigioniero del colore che lei gli ha dipinto addosso. Usop spara un proiettile infuocato che brucia la vernice sulla camicia di Rufy. Messo a terra da [[mr-5|Mr. Five]] e [[miss-valentine|Miss Valentine]], riesce comunque a far correre [[karoo|Karl]] attorno al candelabro con una corda, e la impregna d’olio. Rufy le dà fuoco con i capelli in fiamme di [[mr-3|Mr. Three]], e il fuoco scioglie la cera. Liberato, Zoro sconfigge Mr. Five con l’aiuto di Usop, e Nami e Bibi sconfiggono Miss Valentine.',
          en: '[[nami|Nami]], [[roronoa-zoro|Zoro]] and [[nefertari-vivi|Vivi]] are almost covered in wax, and [[monkey-d-luffy|Luffy]] sits drinking tea with [[miss-goldenweek|Miss Goldenweek]], held by the colour she painted on him. Usopp shoots a flaming pellet that burns the paint off Luffy’s shirt. Beaten down by [[mr-5|Mr. 5]] and [[miss-valentine|Miss Valentine]], he still has [[karoo|Karoo]] run around the candle stand dragging a rope, and soaks it in oil. Luffy sets it alight with [[mr-3|Mr. 3]]’s burning hair, and the fire melts the wax. Freed, Zoro beats Mr. 5 with Usopp’s help, and Nami and Vivi beat Miss Valentine.',
        },
      },
    },
    {
      episode: 106,
      chapter: 169,
      value: {
        event: 'the-vip-room-is-a-trap',
        title: { it: 'Prima l’acqua, poi la gabbia', en: 'Water, then a cage' },
        body: {
          it: 'Mandato con [[monkey-d-luffy|Rufy]] a prendere acqua a Rainbase, Usop entra in un bar e ci trova seduti [[smoker|Smoker]] e [[tashigi|Tashigi]]. La fuga dalla Marina divide la ciurma. Usop arriva al casinò di [[crocodile|Crocodile]] con [[nami|Nami]], e una volta dentro lui, Rufy, [[roronoa-zoro|Zoro]] e Nami vengono accompagnati in una sala VIP che si rivela una trappola: cadono in una gabbia, e Smoker con loro. Le sbarre sono di agalmatolite, dice Smoker. Crocodile li saluta da fuori.',
          en: 'Sent with [[monkey-d-luffy|Luffy]] to fetch water in Rainbase, Usopp walks into a bar and finds [[smoker|Smoker]] and [[tashigi|Tashigi]] sitting there. The run from the Marines splits up the crew. Usopp reaches [[crocodile|Crocodile]]’s casino with [[nami|Nami]], and once inside he, Luffy, [[roronoa-zoro|Zoro]] and Nami are shown to a VIP room that turns out to be a trap: they fall into a cage, and Smoker with them. The bars are seastone, Smoker says. Crocodile greets them from outside.',
        },
      },
    },
    {
      episode: 115,
      value: {
        title: {
          it: 'Nessuno dei due lo dice ad alta voce',
          en: 'Neither of them says it out loud',
        },
        body: {
          it: 'Quando gli dicono che [[monkey-d-luffy|Rufy]] è morto, [[mr-4|Mr. Four]] e [[miss-merry-christmas|Miss Merry Christmas]] si rilassano, certi che lo scontro sia già loro, ma Usop rifiuta di crederci anche solo per un istante. Ridotto quasi allo stremo da palle da baseball esplosive e gallerie scavate sotto i suoi stessi piedi, resta comunque in piedi, li acceca con il fumo, e lascia che [[tony-tony-chopper|Chopper]] inganni Mr. Four facendolo colpire la propria compagna. Un martello sparato con la fionda attraverso le corna di Chopper finisce quello che la testardaggine ha iniziato. Nessuno dei due era davvero certo che Rufy fosse morto, e nessuno lo avrebbe detto ad alta voce finché lo scontro non fosse già vinto.',
          en: 'Told that [[monkey-d-luffy|Luffy]] is dead, [[mr-4|Mr. 4]] and [[miss-merry-christmas|Miss Merry Christmas]] both relax, certain the fight is already theirs, but Usopp refuses to believe a word of it. Battered half senseless by exploding baseballs and tunnels dug straight under his feet, he keeps standing anyway, blinds the pair with smoke, and lets [[tony-tony-chopper|Chopper]] trick Mr. 4 into swinging at his own partner. A slingshot hammer through Chopper’s antlers finishes what stubbornness started. Neither of them was ever really certain Luffy could be gone, and neither would say so out loud until the fight was already won.',
        },
      },
    },
    {
      episode: 186,
      chapter: 285,
      value: {
        title: { it: 'Lo porta via dall’Arca', en: 'Carrying him off the Ark' },
        body: {
          it: 'Usop aggancia la fune allo scafo e si arrampica sul fianco della nave con scarpe a stella marina prese in prestito, solo ora che [[sanji|Sanji]] è entrato per primo. Lo trova disteso sul ponte, annerito e immobile, l’ingranaggio che Sanji aveva distrutto per soffocare la tempesta di [[enel|Ener]] ancora fumante da qualche parte sotto. Ener stesso non c’è più. Usop dice al corpo che [[nami|Nami]] è atterrata sana e salva, poi solleva Sanji tra le braccia e salta oltre il bordo con scarpe a molla, sbaglia l’atterraggio e resta appeso alla fune finché questa non li lascia cadere entrambi su una nuvola, vivi.',
          en: 'Usopp hooks his line onto the ship’s hull and drags himself up the side on borrowed starfish shoes, alone now that [[sanji|Sanji]] went in first. He finds him sprawled on deck, blackened and unmoving, the gear Sanji had wrecked to choke off [[enel|Enel]]’s storm still smoking somewhere below. Enel himself is gone. Usopp tells the body [[nami|Nami]] landed safe, then hauls Sanji into his arms and leaps off the edge on spring-loaded shoes, missing his landing and dangling from the rope until it finally drops them both onto a cloud, alive.',
        },
      },
    },
    {
      episode: 236,
      value: {
        title: { it: 'Un duello per la Merry', en: 'A duel for the Merry' },
        body: {
          it: 'A Water 7 la verità arriva tutta insieme: la Going Merry non può più essere riparata, la ciurma comprerà una nave nuova, e i soldi per farlo glieli hanno appena rubati addosso, lasciandolo pesto in mezzo alla strada. Usop non accetta di abbandonare la nave che li ha portati fin lì, e sotto la rabbia c’è la paura di essere lui il prossimo pezzo inutile da tagliare. Lascia la ciurma e sfida [[monkey-d-luffy|Rufy]] a duello per la Merry. Combatte ferito, con ogni trucco che possiede, e perde. [[monkey-d-luffy|Rufy]] gli lascia la nave e se ne va piangendo; lui resta a terra, con la Merry.',
          en: 'In Water 7 the truth arrives all at once: the Going Merry cannot be repaired, the crew will buy a new ship, and the money to do it was just stolen off him, leaving him beaten in the street. Usopp will not abandon the ship that carried them this far, and under the anger is the fear that he is the next useless piece to be cut away. He quits the crew and challenges [[monkey-d-luffy|Luffy]] to a duel for the Merry. He fights wounded, with every trick he owns, and loses. [[monkey-d-luffy|Luffy]] leaves him the ship and walks away in tears; he stays on the ground, with the Merry.',
        },
      },
    },
    {
      episode: 278,
      value: {
        title: {
          it: 'Il colpo che dichiara guerra',
          en: 'The shot that declares war',
        },
        body: {
          it: 'Rimasto indietro alle porte di Enies Lobby, con la maschera di Sogeking trasforma due nemici in alleati: racconta ai giganti [[oimo-and-kashi|Oimo e Karsee]] che [[dorry|Dori]] e [[brogy|Brogi]] non sono mai stati prigionieri, e che i Marine li hanno ingannati per cinquant’anni. Uno dei due lo lancia sul tetto del tribunale, accanto agli altri. Oltre l’abisso, [[nico-robin|Robin]] spiega perché si è arresa, e [[spandam|Spandam]] avverte che salvarla significa avere il mondo intero contro. [[monkey-d-luffy|Rufy]] dà a Sogeking un solo ordine: abbattere la bandiera del Governo Mondiale. Basta una Fire Bird Star, e la bandiera brucia. Chi ha lasciato la ciurma spara il colpo che dichiara guerra al Governo per lei.',
          en: 'Left behind at the gates of Enies Lobby, masked as Sogeking, he turns two enemies into allies: he tells the giants [[oimo-and-kashi|Oimo and Kashi]] that [[dorry|Dorry]] and [[brogy|Brogy]] were never prisoners, and that the Marines have lied to them for fifty years. One of them throws him onto the courthouse roof. Across the abyss, [[nico-robin|Robin]] explains why she gave up, and [[spandam|Spandam]] warns that saving her means making an enemy of the world. [[monkey-d-luffy|Luffy]] gives Sogeking a single order: bring down the World Government flag. One Fire Bird Star, and the flag burns. The man who quit the crew fires the shot that declares war on the Government for her.',
        },
      },
    },
    {
      episode: 301,
      value: {
        title: {
          it: 'Un cecchino sulla Torre della Giustizia',
          en: 'A sniper on the Tower of Justice',
        },
        body: {
          it: 'Battuto da [[jabra|Jabura]], ha lasciato il posto a [[sanji|Sanji]]; ora, mentre gli altri combattono, sale da solo sul tetto della Torre della Giustizia. Sotto di lui, sul ponte, [[spandam|Spandam]] trascina [[nico-robin|Robin]] verso le porte e si vanta che il Buster Call cancellerà i suoi amici come ha cancellato Ohara. Poi un proiettile lo colpisce. Sogeking abbatte i Marine uno dopo l’altro, colpisce di nuovo Spandam e avverte [[franky|Franky]] che le chiavi sono arrivate: in pochi secondi Robin è libera dalle manette. Sogeking le promette che la ciurma sarà felice di riaverla, e lei si sfoga su Spandam con una tempesta di schiaffi.',
          en: 'Beaten by [[jabra|Jabra]], he handed his fight to [[sanji|Sanji]]; now, while the others fight on, he climbs alone to the roof of the Tower of Justice. Below him, on the bridge, [[spandam|Spandam]] is dragging [[nico-robin|Robin]] toward the gates, boasting that the Buster Call will wipe out her friends the way it wiped out Ohara. Then a shot hits him. Sogeking picks off the Marines one after another, hits Spandam again and tells [[franky|Franky]] the keys have arrived: within seconds Robin is out of her handcuffs. Sogeking promises her the crew will be glad to have her back, and she takes it out on Spandam with a storm of slaps.',
        },
      },
    },
    {
      episode: 323,
      value: {
        title: { it: 'Scusate, riprendetemi', en: 'Sorry, take me back' },
        body: {
          it: 'A Enies Lobby ha combattuto con una maschera e un altro nome, Sogeking, che ha ingannato soltanto [[monkey-d-luffy|Rufy]] e [[tony-tony-chopper|Chopper]]. Ha visto la Merry bruciare in mare. Ora la ciurma salpa su una nave nuova mentre [[monkey-d-garp|Garp]] la bombarda a mani nude, e Usop corre lungo la riva chiamandoli: perché lo lasciano lì? [[roronoa-zoro|Zoro]] ha posto una condizione e [[monkey-d-luffy|Rufy]] l’ha accettata: chi ha lasciato la ciurma non può tornare senza chiedere scusa. Quando la nave si allontana, Usop cade in ginocchio e urla il suo perdono; [[monkey-d-luffy|Rufy]] allunga il braccio e lo tira a bordo, tutti e due in lacrime.',
          en: 'At Enies Lobby he fought behind a mask and another name, Sogeking, which fooled nobody except [[monkey-d-luffy|Luffy]] and [[tony-tony-chopper|Chopper]]. He watched the Merry burn at sea. Now the crew sails on a new ship while [[monkey-d-garp|Garp]] hurls cannonballs at it by hand, and Usopp runs along the shore calling to them: why are they leaving him behind? [[roronoa-zoro|Zoro]] set one condition and [[monkey-d-luffy|Luffy]] accepted it: whoever quit the crew cannot come back without an apology. As the ship pulls away, Usopp drops to his knees and screams that he is sorry; [[monkey-d-luffy|Luffy]] stretches out an arm and hauls him aboard, both of them in tears.',
        },
      },
    },
    TB_COFFIN,
    TB_OUT_OF_THE_COFFIN,
    {
      episode: 361,
      chapter: 466,
      value: {
        title: {
          it: 'Troppo negativo per le sue fantasme',
          en: 'Too negative for her ghosts',
        },
        body: {
          it: '[[perona|Perona]] scaglia contro Usop uno dei suoi fantasmi Negativo, la stessa arma che ha steso [[monkey-d-luffy|Rufy]], [[franky|Franky]] e [[roronoa-zoro|Zoro]] senza sforzo. Ma Usop resta in piedi: si dichiara sempre stato negativo, e più lei lo colpisce più tocca a lei sprofondare nello sconforto. Fugge, poi lo attacca ancora con trucchi, illusioni e fantasmi esplosivi, convinta che il primo colpo sia stato un caso. Usop la insegue con l’astuzia del cecchino, le smaschera il corpo vero nascosto in una stanza, e la mette fuori combattimento a forza di scarafaggi finti e un martello di cartone.',
          en: '[[perona|Perona]] fires one of her Negative Hollows at Usopp, the same weapon that dropped [[monkey-d-luffy|Luffy]], [[franky|Franky]] and [[roronoa-zoro|Zoro]] without effort. But Usopp stays on his feet: he declares he has always been negative, and the more she hits him the more it is she who sinks into despair. She flees, then attacks again with tricks, illusions and exploding ghosts, convinced the first hit was a fluke. Usopp hunts her down with a sniper’s cunning, exposes her real body hidden in another room, and knocks her out with fake cockroaches and a cardboard hammer.',
        },
      },
    },
    {
      episode: 397,
      value: {
        title: {
          it: 'Usop cade su un Nobile Mondiale',
          en: 'Usopp falls on a World Noble',
        },
        body: {
          it: 'In ritardo all’appuntamento, Usop raggiunge l’asta di Sabaody a bordo di un pesce volante mentre è già tutto esploso: [[monkey-d-luffy|Rufy]] ha appena steso [[saint-charloss|Charlos]] e la Marina sta convergendo sull’edificio. Spinto sul tetto dal pesce, resta immobile senza il coraggio di saltare, finché l’animale non lo scaraventa giù comunque. Cade dritto su un altro Nobile Mondiale, gli rompe gli occhiali e lo lascia svenuto sul pavimento. Mentre [[nico-robin|Robin]] e [[brook|Brook]] passano all’attacco intorno a lui, Usop si rialza tremante, giusto in tempo per sentire che una nave da guerra e un ammiraglio sono già in arrivo.',
          en: 'Running late, Usopp reaches the Sabaody auction house on a flying fish just as everything has already gone off: [[monkey-d-luffy|Luffy]] has just decked [[saint-charloss|Charlos]] and the Marines are already closing in on the building. Pushed onto the roof by the fish, he stands there without the nerve to jump, until the same animal throws him off anyway. He lands square on another World Noble, breaking the man’s glasses and knocking him out cold. While [[nico-robin|Robin]] and [[brook|Brook]] go on the attack around him, Usopp gets back up shaking, just in time to hear that a warship and an Admiral are already on their way.',
        },
      },
    },
    {
      episode: 420,
      value: {
        title: { it: 'Salvato due volte', en: 'Saved twice' },
        body: {
          it: 'Scaraventato lontano dalla ciurma dal potere di [[bartholomew-kuma|Orso Bartholomew]], Usop si ritrova in una giungla su un’isola dell’arcipelago di Boin, e uno scarabeo gigante lo prende di mira. [[heracles|Hercules]], un uomo chiuso in un’armatura da scarabeo, lo uccide e si presenta. Mentre Usop si distrae con uno strano frutto, una pianta carnivora gli si avventa contro, e Hercules lo salva una seconda volta.',
          en: 'Flung far from the crew by [[bartholomew-kuma|Bartholomew Kuma]]’s power, Usopp finds himself in a jungle on an island of the Boin Archipelago, and a giant beetle goes for him. [[heracles|Heracles]], a man sealed in beetle armour, kills it and introduces himself. While Usopp is distracted by a strange fruit, a man-eating plant lunges at him, and Heracles saves him a second time.',
        },
      },
    },
    {
      episode: 515,
      value: {
        title: { it: 'Più forte, per Rufy', en: 'Stronger, for Luffy' },
        body: {
          it: 'La ciurma è stata dispersa da [[bartholomew-kuma|Orso Bartholomew]] e lui è caduto nell’arcipelago di Boin, un’isola carnivora piena di piante che ingrassano chi le mangia: in poche settimane è diventato enorme. Poi il giornale: [[portgas-d-ace|Ace]] è morto nella guerra, e [[monkey-d-luffy|Rufy]] c’era. Un secondo giornale mostra [[monkey-d-luffy|Rufy]] tornato sul campo di battaglia a suonare la campana, e Usop capisce il messaggio nascosto per la ciurma. Stare a guardare mentre il capitano diventa Re dei Pirati non basta più: se [[monkey-d-luffy|Rufy]] può cadere, il suo tiratore deve reggerlo. Comincia a correre per perdere peso, e a studiare i semi dell’isola come armi.',
          en: 'The crew was scattered by [[bartholomew-kuma|Bartholomew Kuma]] and he landed in the Boin Archipelago, a carnivorous island full of plants that fatten whoever eats them: within weeks he is enormous. Then the newspaper: [[portgas-d-ace|Ace]] died in the war, and [[monkey-d-luffy|Luffy]] was there. A second paper shows [[monkey-d-luffy|Luffy]] back on the battlefield ringing its bell, and Usopp understands the message hidden in it for the crew. Standing by while the captain becomes King of the Pirates is no longer enough: if [[monkey-d-luffy|Luffy]] can fall, his sniper has to hold him up. He starts running to lose the weight, and studying the island’s seeds as weapons.',
        },
      },
    },
    {
      episode: 566,
      value: {
        title: {
          it: 'Pop Green contro Daruma',
          en: 'Pop Green against Daruma',
        },
        body: {
          it: '[[daruma|Daruma]] carica ancora, e Usop questa volta ha il terreno pronto: fiori chiamati Humandrake spuntano dal nulla e lo colpiscono da sotto ogni volta che lo sentono sopra di loro. Quando Daruma vola in aria per sfuggirgli, un fiore enorme, la Trampolia, lo rilancia più lontano di quanto sia arrivato. Usop gli dice che non ha più dove scappare e fa sbocciare l’ultimo seme: un lupo di semi verdi con un bulbo sul muso. Daruma prova a morderlo; il bulbo esplode in un’onda d’urto che lo travolge da tre metri di raggio, e lo lascia a terra, sconfitto.',
          en: '[[daruma|Daruma]] charges again, and this time Usopp has the ground ready for him: flowers called Humandrakes spring up out of nowhere and strike him from below whenever they sense him overhead. When Daruma leaps into the air to escape them, a huge flower, Trampolia, launches him even farther than he came from. Usopp tells him there is nowhere left to run and pops his last seed: a wolf shaped out of green plant matter with a bulb on its nose. Daruma tries to bite it; the bulb bursts into a shockwave that flattens everything within three meters, and leaves him beaten on the ground.',
        },
      },
    },
    {
      episode: 643,
      value: {
        title: { it: 'Usoland', en: 'Usoland' },
        body: {
          it: 'Sottoterra, nel regno dei nani, lo rimpinzano senza sosta e lo battezzano Usoland. Il loro eroe è [[montblanc-noland|Montblanc Noland]], che arrivò quattrocento anni fa e portò i loro antenati a una vittoria di cui conservano ancora la statua, e Usop ha raccontato di esserne un discendente. [[nico-robin|Robin]], che ha letto lo stesso libro illustrato, lo chiama cattivo. Poi uno di loro annuncia che l’anniversario cade proprio oggi, e tutto il regno si mette a invocare Usoland perché li guidi in guerra.',
          en: 'Underground, in the kingdom of the dwarves, they feed him without stopping and christen him Usoland. Their hero is [[montblanc-noland|Montblanc Noland]], who came four hundred years ago and led their ancestors to a victory they still keep a statue of, and Usopp has told them he is a descendant of his. [[nico-robin|Robin]], who has read the same picture book, calls him a bad man. Then one of them announces that the anniversary falls today, and the whole kingdom starts chanting for Usoland to lead them into a war.',
        },
      },
    },
    TOYS_HUMAN,
    PALACE_SHOT,
    {
      episode: 746,
      value: {
        title: {
          it: 'Dio Usop, duecento milioni',
          en: 'God Usopp, two hundred million',
        },
        body: {
          it: 'I prigionieri liberati a Dressrosa lo hanno sollevato in alto, con un raggio di sole addosso, e lo hanno chiamato dio; hanno persino giurato di seguirlo, e lui non è riuscito a smentirli. Ora, sulla nave di [[bartolomeo|Bartolomeo]], il giornale porta le nuove taglie della ciurma. Sul suo manifesto per la prima volta c’è la sua faccia vera, non una maschera, e un nome nuovo: Dio Usop. Duecento milioni, più del doppio di [[franky|Franky]], che non la prende bene. Sul manifesto di [[sanji|Sanji]] c’è invece qualcosa di strano: lo vogliono solo vivo. Usop guarda la cifra e non sa se ridere o nascondersi.',
          en: 'The captives freed in Dressrosa lifted him high, a sunbeam falling on him, and called him a god; they even swore to follow him, and he never managed to correct them. Now, aboard [[bartolomeo|Bartolomeo]]’s ship, the newspaper brings the crew’s new bounties. His poster shows his real face for the first time, not a mask, and a new name: God Usopp. Two hundred million, more than double [[franky|Franky]], who takes it badly. On [[sanji|Sanji]]’s poster there is something odd instead: he is wanted only alive. Usopp stares at the number and cannot decide whether to laugh or hide.',
        },
      },
    },
    {
      episode: 1019,
      chapter: 1004,
      value: {
        title: { it: 'Kibi dango come munizioni', en: 'Dango for ammunition' },
        body: {
          it: 'In un bagno termale di Onigashima le testate di [[ulti|Ulti]] mettono a terra [[nami|Nami]], e quando Usop tenta i suoi Pop Green, [[page-one|Page One]] aiuta la sorella a stenderlo. Messa alle strette, Nami giura lo stesso che [[monkey-d-luffy|Rufy]] diventerà il Re dei pirati. Li salva [[tama|O-Tama]], in groppa al komainu Komachiyo, che azzanna Ulti alla testa, e fuggono insieme. La bambina ha portato i suoi kibi dango: ogni Gifter di [[kaido|Kaido]] che ne mangia uno passa dalla sua parte. Usop li trasforma in munizioni. Ne spara uno in bocca a un Gifter, poi raggiunge [[franky|Franky]], bloccato dagli uomini di [[sasaki|Sasaki]], e bersaglia di dango l’intera divisione corazzata, che cambia bandiera.',
          en: 'In a bathhouse on Onigashima [[ulti|Ulti]]’s headbutts put [[nami|Nami]] on the floor, and when Usopp tries his Pop Greens, [[page-one|Page One]] helps his sister beat him down. Cornered, Nami still swears that [[monkey-d-luffy|Luffy]] will be King of the Pirates. [[tama|Tama]] saves them, riding in on the komainu Komachiyo, who bites Ulti on the head, and they flee together. The girl has come with her kibi dango: every one of [[kaido|Kaido]]’s Gifters who eats one switches to her side. Usopp turns them into ammunition. He shoots one into a Gifter’s mouth, then reaches [[franky|Franky]], pinned down by [[sasaki|Sasaki]]’s men, and pelts the whole armoured division with dango until it changes sides.',
        },
      },
    },
    {
      episode: 1076,
      chapter: 1049,
      value: {
        title: {
          it: 'Due samurai fuori dal fuoco',
          en: 'Two samurai out of the fire',
        },
        body: {
          it: '[[kinemon|Kin’emon]] e [[kiku|Kiku]], feriti, gli hanno chiesto di lasciarli indietro, e Usop li ha sgridati: meglio aggrapparsi alla vita che all’orgoglio. Poi [[izo|Izo]] ha trattenuto gli inseguitori e gli ha affidato i due samurai da portare in salvo. Ora Usop e Hamlet, il Gifter reso amico dal suo dango, li trascinano per i corridoi di Onigashima mentre l’incendio avanza. Il suo Pop Green annaffiatore brucia; Hamlet gli dice che spreca le forze, e Usop risponde che l’ha promesso a Izo. Poi un’ondata allaga i corridoi e spegne le fiamme, e lui lotta per tenere a galla i due samurai finché [[nami|Nami]], [[tony-tony-chopper|Chopper]] e [[tama|O-Tama]] non li scorgono.',
          en: '[[kinemon|Kin’emon]] and [[kiku|Kiku]], wounded, asked to be left behind, and Usopp scolded them: better to cling to life than to pride. Then [[izo|Izo]] held the pursuers back and handed him the two samurai to carry to safety. Now Usopp and Hamlet, the Gifter his dango turned friendly, haul them through the corridors of Onigashima as the fire spreads. His Pop Green sprinkler burns up; Hamlet says he is wasting his strength, and Usopp answers that he promised Izo. Then a wave floods the corridors and drowns the flames, and he fights to keep both samurai afloat until [[nami|Nami]], [[tony-tony-chopper|Chopper]] and [[tama|Tama]] spot them.',
        },
      },
    },
    {
      episode: 1162,
      chapter: 1132,
      value: {
        title: { it: 'Il villaggio dei giganti', en: 'The giants’ village' },
        body: {
          it: 'Quando il gigante che li insegue cade nella trappola, Usop riprende il cammino con [[monkey-d-luffy|Rufy]]. Raggiunge il villaggio dei giganti, la meta che sogna da Little Garden. Lì ritrova il resto della ciurma, che arriva a bordo della nave che [[dorry|Dori]] e [[brogy|Brogi]] fanno salire lungo un arcobaleno.',
          en: 'When the giant chasing them falls into a trap, Usopp sets off with [[monkey-d-luffy|Luffy]]. He reaches the giants’ village, the place he has dreamed of visiting since Little Garden. There he reunites with the rest of the crew, who arrive aboard the ship that [[dorry|Dorry]] and [[brogy|Brogy]] sail up a rainbow.',
        },
      },
    },
  ],

  'sanji': [
    {
      episode: 20,
      chapter: 43,
      value: {
        title: {
          it: 'Il vice-cuoco del Baratie',
          en: 'The Baratie’s sous-chef',
        },
        body: {
          it: 'Il Baratie è un ristorante in mezzo al mare, e Sanji è il suo vice-cuoco: serve ai tavoli con una sigaretta accesa. [[fullbody|Fullbody]], un ufficiale della Marina che cena lì con una donna, cerca di far colpo su di lei riconoscendo il vino che Sanji gli ha versato, e sbaglia; lei gli ride in faccia. Per vendicarsi, lui fa cadere una mosca nella zuppa cucinata da Sanji. Sanji fa il galante con la donna e dice di non essere un esperto di insetti. Fullbody sfascia il tavolo, e la zuppa finisce sul pavimento. Gli altri cuochi pregano Sanji di stare calmo. Lui riduce Fullbody in un bagno di sangue, perché nessuno spreca il cibo che prepara, e gli dice che attaccar briga con un cuoco in mezzo al mare è un suicidio.',
          en: 'The Baratie is a restaurant in the middle of the sea, and Sanji is its sous-chef, waiting tables with a cigarette lit. [[fullbody|Fullbody]], a Marine officer dining there with a woman, tries to impress her by naming the wine Sanji poured him, and gets it wrong; she laughs at him. To get back at Sanji, he drops a fly into the soup Sanji cooked. Sanji flirts with the woman and says he is no expert on insects. Fullbody smashes the table, and the soup ends up on the floor. The other cooks beg Sanji to keep calm. He beats Fullbody bloody, because nobody wastes the food he makes, and tells him that picking a fight with a cook in the middle of the sea is suicide.',
        },
      },
    },
    // The anime changes how Zeff loses his leg (the wiki's notes on him): each
    // medium has its own story.
    {
      episode: 26,
      chapter: 58,
      source: 'episode',
      value: {
        title: {
          it: 'Lo scoglio e la gamba di Zef',
          en: 'The rock, and Zeff’s leg',
        },
        body: {
          it: 'Colpito a terra da [[pearl|Pearl]] durante l’assedio al Baratie, Sanji ripensa a quando, ragazzino, un’onda lo spazzò via dalla nave da crociera appena abbordata dalla ciurma di [[zeff|Zef]]; un’altra onda affondò entrambe le navi. Zef si tuffò per salvarlo, ma restò con una gamba incastrata tra le lamiere e dovette tranciarsela con una catena per liberarsi. Portò Sanji su uno scoglio deserto, dove divisero le razioni e si accamparono ai lati opposti. Quando il cibo di Sanji finì, affamato aprì la sacca di Zef aspettandosi la sua parte: dentro c’era solo tesoro. Zef gli aveva dato tutto il cibo, e aveva pagato il salvataggio con la propria gamba.',
          en: 'Knocked down by [[pearl|Pearl]] during the siege of the Baratie, Sanji remembers the boy he was, swept overboard by a wave from a cruise ship just raided by [[zeff|Zeff]]’s crew; another wave sank both ships. Zeff dove in to save him, but his leg caught in the wreckage, and he cut it off with a chain to break free. He carried Sanji to a deserted rocky island, where they split their rations and camped at opposite ends. When Sanji’s food ran out, starving, he opened Zeff’s bag expecting his share: inside was only treasure. Zeff had given him every bit of the food, and paid for the rescue with his own leg.',
        },
      },
    },
    {
      episode: 26,
      chapter: 58,
      source: 'chapter',
      value: {
        title: {
          it: 'Lo scoglio e la gamba di Zef',
          en: 'The rock, and Zeff’s leg',
        },
        body: {
          it: 'Colpito a terra da [[pearl|Pearl]] durante l’assedio al Baratie, Sanji ripensa a quando, ragazzino, un’onda lo spazzò via dalla nave da crociera appena abbordata dalla ciurma di [[zeff|Zef]]. Zef si tuffò per salvarlo, e un’altra onda affondò entrambe le navi. Si ritrovarono su uno scoglio deserto, dove Zef gli diede una parte del cibo e lo mandò sul lato opposto. Quando finì, Sanji andò a rubare la sacca di Zef: dentro c’era solo tesoro. Zef gli aveva dato tutto il cibo, ed era sopravvissuto tagliandosi una gamba e mangiandola.',
          en: 'Knocked down by [[pearl|Pearl]] during the siege of the Baratie, Sanji remembers the boy he was, swept overboard by a wave from a cruise ship just raided by [[zeff|Zeff]]’s crew. Zeff dove in to save him, and another wave sank both ships. They were washed up on a deserted rock, where Zeff gave him a share of the food and sent him to the opposite side. When it ran out, Sanji went to steal Zeff’s bag: inside was only treasure. Zeff had given him all the food, and had survived by cutting off his own leg and eating it.',
        },
      },
    },
    {
      episode: 30,
      value: {
        title: {
          it: 'Grazie di tutto, vecchiaccio',
          en: 'Thanks for everything, old man',
        },
        body: {
          it: 'Ha dato da mangiare a [[gin|Gin]], un pirata affamato, e [[gin|Gin]] è tornato con la flotta di [[don-krieg|Don Creek]] a prendersi il ristorante. Sotto i colpi Sanji non ha ceduto il Baratie, e i cuochi hanno capito perché: da bambino, naufrago su uno scoglio, [[zeff|Zef]] gli ha dato tutto il cibo e ha perso una gamba per salvarlo. Ora [[don-krieg|Don Creek]] è stato battuto da [[monkey-d-luffy|Rufy]], che vuole Sanji come cuoco, e tutti in cucina fingono che la sua zuppa sia immangiabile per spingerlo a partire. Sanji cade in ginocchio davanti a [[zeff|Zef]], lo ringrazia di tutto insultandolo, e salpa in cerca dell’All Blue.',
          en: 'He fed [[gin|Gin]], a starving pirate, and [[gin|Gin]] came back with [[don-krieg|Don Krieg]]’s fleet to take the restaurant. Under the blows Sanji would not give up the Baratie, and the cooks learned why: as a boy, shipwrecked on a bare rock, he was given every scrap of food by [[zeff|Zeff]], who lost a leg to save him. Now [[don-krieg|Don Krieg]] has been beaten by [[monkey-d-luffy|Luffy]], who wants Sanji as his cook, and everyone in the kitchen pretends his soup is inedible to push him out the door. Sanji drops to his knees before [[zeff|Zeff]], thanks him for everything while insulting him, and sails in search of the All Blue.',
        },
      },
    },
    {
      episode: 40,
      value: {
        title: {
          it: 'Sott’acqua perde, a terra vince',
          en: 'Beaten in the water, winning on land',
        },
        body: {
          it: 'Nella piscina di Arlong Park [[kuroobi|Kuroobi]] ha il vantaggio: lo intrappola con i capelli, lo massacra di karate degli uomini-pesce e lo trascina sott’acqua per schiacciarlo con la pressione. Sanji gli soffia aria dritta nelle branchie e risale in superficie. Sulla terraferma i ruoli si ribaltano: Kuroobi minaccia la sua mossa più forte, ma Sanji lo travolge di calci in rapida sequenza e lo abbatte con un Mouton Shot che lo scaraventa attraverso il muro dell’edificio.',
          en: 'In Arlong Park’s pool [[kuroobi|Kuroobi]] has every advantage: he binds Sanji with his own hair, batters him with Fish-Man Karate, and drags him under to crush him with the water pressure. Sanji blows air straight into his gills and forces his way back to the surface. On dry land the fight turns: Kuroobi threatens his strongest move, but Sanji buries him under a rapid string of kicks and finishes with a Mouton Shot that sends him crashing clean through the building’s wall.',
        },
      },
    },
    {
      episode: 77,
      value: {
        title: {
          it: 'Mr. Prince inganna il capo',
          en: 'Mr. Prince fools the boss',
        },
        body: {
          it: 'Quando Sanji capisce di chi è il lumacofono che ha in mano, finge di essere [[mr-3|Mr. Three]] e dice al misterioso Mr. Zero che Bibi e la sua scorta di pirati sono già morti. Due messaggeri del capo in persona, una lontra e un avvoltoio che lavorano insieme, piombano per consegnare a Mr. Three un Eternal Pose e attaccano subito Sanji; lui li uccide entrambi senza perdere il filo della telefonata. Per spiegare il rumore, dichiara che uno dei Cappelli di Paglia è sopravvissuto. Mr. Zero crede a ogni parola, e Sanji chiude la chiamata con in mano proprio l’Eternal Pose che servirà ad Alabasta.',
          en: 'Once Sanji realises whose responder snail he is holding, he pretends to be [[mr-3|Mr. 3]] and tells the mysterious Mr. 0 that Vivi and her pirate escort are already dead. Two of the boss’s own messengers, an otter and a vulture working as one, swoop in to deliver an Eternal Pose meant for Mr. 3 and attack Sanji outright; he kills them both without missing a beat of the call. To explain the noise, he claims one Straw Hat somehow survived. Mr. 0 believes every word of it, and Sanji hangs up holding the very pose Alabasta will need.',
        },
      },
    },
    {
      episode: 108,
      chapter: 174,
      value: {
        event: 'a-call-from-mr-prince',
        title: {
          it: 'Una chiamata da Mr. Prince',
          en: 'A call from Mr. Prince',
        },
        body: {
          it: 'Quasi tutta la ciurma è chiusa nella gabbia di [[crocodile|Crocodile]], in una stanza che entro un’ora si riempirà d’acqua. Sul lumacofono di Crocodile arriva la chiamata di qualcuno che si fa chiamare Mr. Prince, e la ciurma riconosce Sanji. Lui fa credere a Crocodile di essere stato catturato davanti al casinò, e Crocodile esce a controllare. Poi il ponte del casinò crolla. [[nefertari-vivi|Bibi]], che è riuscita a lasciare la stanza, si crede in trappola. Sanji le spiega che l’ha fatto crollare lui, per tenere fuori i nemici.',
          en: 'Most of the crew are locked in [[crocodile|Crocodile]]’s cage, in a room that will fill with water within an hour. A call comes in on Crocodile’s transponder snail from someone calling himself Mr. Prince, and the crew recognise Sanji. He makes Crocodile believe that he has been caught in front of the casino, and Crocodile goes out to check. Then the casino’s bridge collapses. [[nefertari-vivi|Vivi]], who has managed to leave the room, thinks she is trapped. Sanji tells her that he brought it down, to keep their enemies out.',
        },
      },
    },
    {
      episode: 116,
      value: {
        title: {
          it: 'Il calcio che non è il volto di Nami',
          en: "The kick that isn't Nami's face",
        },
        body: {
          it: '[[bon-clay|Bon Kure]] continua a trasformarsi in [[nami|Nami]] a metà scontro, e per un po’ funziona: Sanji non riesce a colpire davvero un volto che ama, per quante volte si ripeta che è solo un trucco. Vede finalmente la verità nel momento in cui capisce che Bon Kure deve abbandonare il travestimento per eseguire i suoi calci di balletto. Una volta che Sanji smette di esitare, lo scontro diventa perfettamente alla pari, colpo su colpo, finché non piazza l’unico colpo pulito a cui il volto preso in prestito da Bon Kure non poteva sopravvivere.',
          en: '[[bon-clay|Bon Clay]] keeps turning into [[nami|Nami]] mid-fight, and for a while it works: Sanji cannot bring himself to land a real hit on a face he loves, no matter how many times he reminds himself it is a trick. He finally sees through the ruse the moment he realises Bon Clay must drop the disguise to perform his own ballet kicks at all. Once Sanji stops flinching, the fight turns fully even, blow for blow, until he lands the one clean hit that Bon Clay’s borrowed face was never going to survive.',
        },
      },
    },
    {
      episode: 186,
      chapter: 285,
      value: {
        title: { it: 'L’ingranaggio che ha rotto', en: 'The gear he broke' },
        body: {
          it: 'Sanji si infila da solo nelle sale macchine dell’Arca, segue il camino che alimenta la tempesta di [[enel|Ener]] fino a un singolo ingranaggio, e lo strappa via a calci finché il fumo smette di riversarsi sull’isola sottostante. Ener lo trova prima che possa mettersi al riparo e risponde con una scarica che lo lascia annerito sul ponte, immobile. Non saprà mai se ha funzionato. L’unica cosa che sa, mentre crolla, è che [[nami|Nami]] è ancora da qualche parte su quella nave, e che salire a bordo per lei non è mai stata una scelta.',
          en: 'Sanji slips into the Ark’s machine rooms alone, tracking the chimney that feeds [[enel|Enel]]’s storm cloud down to a single spinning gear, and tears it loose with his bare foot until the smoke stops pouring out over the island below. Enel finds him before he can get clear and answers with a shock that leaves him blackened on the deck, not moving. He never learns whether it worked. All he knows, going down, is that [[nami|Nami]] is still somewhere on this ship, and that coming aboard for her was never a choice.',
        },
      },
    },
    {
      episode: 261,
      chapter: 372,
      value: {
        event: 'a-cooks-three-sins',
        title: { it: 'I tre peccati di un cuoco', en: 'A cook’s three sins' },
        body: {
          it: 'Ha seguito [[nico-robin|Robin]] da solo sul treno marino e si è aperto la strada fino a [[usopp|Usop]] e [[franky|Franky]], legati tra i prigionieri. Quando si presenta un cecchino mascherato di nome Sogeking, Sanji riconosce Usop e sta al gioco. Nel quarto vagone lo aspetta [[wanze|Wanze]], un cuoco del Governo che combatte con il Ramen Kenpo: spaghetti tirati fuori dal naso e una tuta fatta di spaghetti. Sanji gliela fa a fette con i coltelli da cucina. Poi Wanze insulta Robin. Sanji gli rimodella la faccia a calci e gli elenca tre peccati: dirsi cuoco, mancare di rispetto al cibo, offendere un’amica. L’ultimo calcio lo scaraventa nel vagone del CP9.',
          en: 'He followed [[nico-robin|Robin]] onto the Sea Train alone and, car by car, fought his way to [[usopp|Usopp]] and [[franky|Franky]], tied up among the prisoners. When a masked sniper called Sogeking turns up, Sanji recognises Usopp and plays along. In car four a Government cook, [[wanze|Wanze]], blocks the way with Ramen Kenpo: noodles drawn out of his own nose and even a suit woven from them. Sanji picks up the kitchen knives and slices it to ribbons. Then Wanze insults Robin. Sanji reshapes his face with kicks and lists his three sins: calling himself a cook, disrespecting food, insulting a friend. The last kick sends him flying into the CP9 car.',
        },
      },
    },
    {
      episode: 298,
      value: {
        title: { it: 'Una gamba in fiamme', en: 'A leg on fire' },
        body: {
          it: 'Nella Torre della Giustizia di Enies Lobby, [[usopp|Usop]] è a terra sotto i colpi di [[jabra|Jabura]], l’agente lupo. Sanji si mette in mezzo e lo manda via: io faccio quello che tu non sai fare, tu fai quello che non so fare io. Poi combatte. Il corpo di ferro di [[jabra|Jabura]] assorbe ogni calcio, e le sue bugie su una sorella perduta di nome [[nico-robin|Nico Robin]] non funzionano su un cuoco che riconosce una storia inventata quando la sente. Sanji gira su se stesso finché la gamba destra prende fuoco, un calore che passa attraverso il ferro, e chiude il combattimento con un calcio fiammeggiante. Prende la chiave e se ne va senza voltarsi.',
          en: 'In the Tower of Justice at Enies Lobby, [[usopp|Usopp]] lies beaten under the blows of [[jabra|Jabra]], the wolf agent. Sanji steps between them and sends him off: I will do what you cannot do, and you do what I cannot. Then he fights. [[jabra|Jabra]]’s iron body swallows every kick, and his lies about a long-lost sister named [[nico-robin|Nico Robin]] do not work on a cook who knows an invented story when he hears one. Sanji spins until his right leg catches fire, a heat that passes through iron, and ends the fight with a flaming kick. He takes the key and walks away without looking back.',
        },
      },
    },
    {
      episode: 320,
      value: {
        title: {
          it: 'Settantasette milioni e un disegno',
          en: 'Seventy-seven million and a sketch',
        },
        body: {
          it: 'Una settimana dopo Enies Lobby, quando [[kokoro|Kokoro]] annuncia la prossima tappa, l’Isola degli Uomini-Pesce, Sanji sente una parola sola: sirene. Sta già sognando a occhi aperti, finché non si ricorda che anche Kokoro è una sirena. Poi [[zambai|Zanbai]] porta i nuovi avvisi di taglia, e per la prima volta su uno di quei fogli c’è anche il suo nome: Gamba Nera, settantasette milioni di berry. Sanji è entusiasta di essere finalmente un ricercato. La gioia dura il tempo di guardare la foto. Non è una foto: è un disegno che non gli somiglia per niente.',
          en: 'A week after Enies Lobby, when [[kokoro|Kokoro]] names the crew’s next stop, Fish-Man Island, Sanji hears only one word: mermaids. He is already daydreaming, until he remembers that Kokoro is a mermaid too. Then [[zambai|Zambai]] brings the new wanted posters, and for the first time his own name is on one of them: Black Leg, seventy-seven million berries. Sanji is thrilled to be a wanted man at last. The joy lasts as long as it takes to look at the picture. It is not a photograph: it is a drawing that looks nothing like him.',
        },
      },
    },
    TB_ONE_AT_A_TIME,
    TB_AWAKE,
    {
      episode: 359,
      chapter: 464,
      value: {
        event: 'in-sanjis-arms',
        title: {
          it: 'Il frutto che Sanji voleva',
          en: 'The fruit Sanji always wanted',
        },
        body: {
          it: 'Sanji irrompe alle nozze forzate di [[absalom|Absalom]] e [[nami|Nami]] deciso a riportarla indietro, e i due si scambiano complimenti sulla bellezza della sposa prima che lui lo travolga di calci accusandolo di avergli rubato un sogno: diventare invisibile per spiare le donne senza farsi scoprire, lo stesso potere che il frutto del diavolo di Absalom gli dà già. Absalom lo deride chiamandolo pervertito proprio mentre lo accusa della stessa cosa, poi torna invisibile e lo colpisce alle spalle mentre lui protegge Nami tra le braccia. Sanji lo atterra comunque a calci, sceglie di lasciar perdere quel sogno per sempre, e resta a proteggere Nami.',
          en: 'Sanji bursts into [[absalom|Absalom]] and [[nami|Nami]]’s forced wedding determined to bring her back, and the two men trade compliments on the bride’s beauty before he overwhelms Absalom with kicks, accusing him of stealing a dream from him: turning invisible to spy on women without being caught, the very power Absalom’s own Devil Fruit already gives him. Absalom calls him a pervert for that while doing the same thing himself, then turns invisible again and attacks him from behind while Sanji is holding Nami in his arms. Sanji still kicks him down, chooses to let that dream go for good, and stays to protect Nami.',
        },
      },
    },
    {
      episode: 403,
      value: {
        title: {
          it: 'Gamba diavolo contro la Pacifista',
          en: 'Devil leg against the Pacifista',
        },
        body: {
          it: 'La Pacifista non sanguina, non si stanca e assorbe ogni colpo della ciurma senza un graffio, finché [[nami|Nami]] non la stordisce con un fulmine dal suo bastone. Sanji sfrutta quell’attimo: avvolge la gamba nelle fiamme e la scaglia addosso al mostro con un calcio che lo manda a sbattere dritto contro [[roronoa-zoro|Zoro]], ferito ma ancora in piedi. Zoro lo incide in un lampo di nove tagli, e [[monkey-d-luffy|Rufy]] chiude il conto con un pugno gigante che lo spegne del tutto. Nessuno festeggia a lungo: [[sentomaru|Sentomaru]] scende con un secondo mostro identico, e il nome che grida, Pacifista, dice alla ciurma che ce ne sono altri.',
          en: 'The Pacifista doesn’t bleed, doesn’t tire and swallows every hit the crew lands without a scratch, until [[nami|Nami]] stuns it with a bolt from her staff. Sanji uses the opening: he wraps his leg in fire and launches it at the thing with a kick that sends it crashing straight into [[roronoa-zoro|Zoro]], wounded but still standing. Zoro carves it apart in a flash of nine strikes, and [[monkey-d-luffy|Luffy]] finishes the job with a giant fist that shuts it down for good. Nobody celebrates for long: [[sentomaru|Sentomaru]] drops in with a second, identical monster, and the name he shouts, Pacifista, tells the crew there are more of them.',
        },
      },
    },
    {
      episode: 514,
      value: {
        title: { it: 'Novantanove ricette', en: 'Ninety-nine recipes' },
        body: {
          it: 'Il colpo di [[bartholomew-kuma|Orso Bartholomew]] lo ha scagliato sull’isola Momoiro, il regno delle drag queen di [[emporio-ivankov|Emporio Ivankov]]: tutto è rosa, tutti vogliono truccarlo e infilarlo in un vestito, e per lui è l’inferno. Il giornale gli dice che [[monkey-d-luffy|Rufy]] è tornato sul campo di battaglia di Marineford, e in quel gesto Sanji legge un messaggio: non è ancora il momento di raggiungerlo. Sulla stessa isola esiste una cucina che rende più forte chi la mangia. Sanji ne vuole le ricette per la ciurma, e [[emporio-ivankov|Ivankov]] gliele promette a un prezzo: dovrà battere, uno dopo l’altro, i novantanove maestri del regno.',
          en: '[[bartholomew-kuma|Bartholomew Kuma]]’s blow flung him onto Momoiro Island, the kingdom of [[emporio-ivankov|Emporio Ivankov]]’s drag queens: everything is pink, everyone wants to make him up and put him in a dress, and to him it is hell. The newspaper tells him [[monkey-d-luffy|Luffy]] has gone back to the battlefield at Marineford, and in that gesture Sanji reads a message: it is not yet time to go to him. On this same island there is a cuisine that makes whoever eats it stronger. Sanji wants its recipes for the crew, and [[emporio-ivankov|Ivankov]] promises them at a price: he must beat the kingdom’s ninety-nine masters, one after another.',
        },
      },
    },
    {
      episode: 529,
      value: {
        title: {
          it: 'Una trasfusione da due okama lo salva',
          en: 'A blood transfusion from two okama saves him',
        },
        body: {
          it: 'Il sangue gli esce a fiotti dal naso per l’emozione delle sirene, e il gruppo sanguigno di Sanji è talmente raro che la scorta di [[tony-tony-chopper|Chopper]] non basta. Nessun uomo-pesce dell’isola si offre come donatore, e Sanji rischia di morire dissanguato prima che [[monkey-d-luffy|Rufy]] e gli altri trovino due umani in un bar. Sanji si sveglia debole ma vivo, e chiede da dietro una tenda se hanno preso il sangue di una fragile fanciulla, riconoscendo una voce femminile. Quando la tenda si apre rivela due pirati okama, gemelli, uno dei quali si offre di darne ancora se serve. Sanji urla e sviene, mentre gli altri lo esortano a ringraziarli.',
          en: 'Blood pours from his nose over the excitement of the mermaids, and Sanji’s blood type is so rare that [[tony-tony-chopper|Chopper]]’s stock cannot cover it. No fish-man on the island will volunteer as a donor, and Sanji is close to bleeding out before [[monkey-d-luffy|Luffy]] and the others find two humans in a bar. Sanji wakes weak but alive, and asks from behind a curtain whether they took blood from some fragile young lady, recognizing a woman’s voice. When the curtain is pulled back it reveals two pirate okama, twins, one of whom offers to give more if needed. Sanji screams and passes out, while the others urge him to thank them.',
        },
      },
    },
    {
      episode: 566,
      value: {
        title: {
          it: 'Cammina sul nulla, con Jinbe',
          en: 'Walking on nothing, with Jinbe',
        },
        body: {
          it: '[[wadatsumi]] si è gonfiato al doppio della sua taglia normale, e Sanji, in piedi sulla sua guancia, lo prende in giro dicendo che è ancora più piccolo di un certo kraken. Quando il gigante non riesce più a trattenere il fiato, [[jinbe|Jinbe]] gli pianta un pugno d’acqua che lo attraversa da parte a parte, e Wadatsumi si spara in cielo rilasciando tutta l’aria che ha ingoiato. Sanji lo segue lassù camminando sul vuoto, ripensa a due anni di torture negli abissi rosa, e lo colpisce con un calcio in fiamme che lo lascia carbonizzato. Ricorda a tutti che nel pesce palla si toglie sempre la parte velenosa.',
          en: '[[wadatsumi]] has puffed himself up to twice his normal size, and Sanji, standing on his cheek, needles him for it, saying he’s still smaller than a certain kraken. When the giant can no longer hold his breath, [[jinbe|Jinbe]] drives a fist of water straight through him, and Wadatsumi rockets into the sky, venting all the air he swallowed. Sanji follows him up there, walking on nothing, thinking back to two years of torture in a pink hell, and kicks him with a burning leg that leaves him charred. He reminds everyone that with blowfish, you always cut away the poisonous part first.',
        },
      },
    },
    OFF_THE_SUNNY,
    OUT_OF_THE_CELL,
    THE_ASSASSIN,
    {
      episode: 641,
      chapter: 712,
      value: {
        title: { it: 'I ricordi di Violet', en: 'Violet’s memories' },
        body: {
          it: 'Le parole di Sanji fanno arrabbiare gli uomini di [[donquixote-doflamingo|Do Flamingo]], che decidono di ucciderlo. A fermarli è [[violet|Violet]]: li mette al tappeto lei stessa, e lo ringrazia per aver creduto in una nemica. Gli dice che sono caduti in una trappola, e con il suo potere gli lascia vedere i suoi ricordi di quella mattina.',
          en: 'Sanji’s words anger [[donquixote-doflamingo|Doflamingo]]’s men, and they decide to kill him. It is [[violet|Violet]] who stops them: she takes them down herself, and thanks him for believing in an enemy. She tells him that they have fallen into a trap, and with her power she lets him see her memories of that morning.',
        },
      },
    },
    {
      episode: 655,
      value: {
        title: { it: 'Appeso ai fili', en: 'Hung on strings' },
        body: {
          it: 'Si stacca dal ponte per affrontare [[donquixote-doflamingo|Do Flamingo]] da solo e comprare alla nave i minuti che le servono. Do Flamingo schiva i primi due calci e para il terzo, e concede che era forte; poi i fili se lo prendono e lo lasciano appeso in aria senza più niente di suo da muovere. Dice a [[nami|Nami]] e [[brook|Brook]] di lasciarlo lì e andare. Il colpo che deve ucciderlo è già partito quando [[trafalgar-law|Law]], che guarda dalla riva, lancia un tronco, si scambia di posto con quello a mezz’aria e lo tira via dalla traiettoria.',
          en: 'He flies off the deck to face [[donquixote-doflamingo|Doflamingo]] alone and buy the ship the minutes it needs. Doflamingo slips the first two kicks and blocks the third, and grants that it was a strong one; then the strings take him and leave him hanging in the air with nothing of his own to move. He tells [[nami|Nami]] and [[brook|Brook]] to leave him there and go. The blow meant to kill him is already coming when [[trafalgar-law|Law]], watching from the shore, throws a log, trades his own place for it in mid-air, and pulls him out of the way.',
        },
      },
    },
    {
      episode: 763,
      chapter: 813,
      value: {
        title: {
          it: 'Un invito al Tea Party',
          en: 'An invitation to the Tea Party',
        },
        body: {
          it: 'Due giorni fa, nel racconto di [[brook|Brook]], [[pekoms|Pekoms]] ringrazia Sanji per aver salvato la sua gente e si offre di far fallire la propria missione, e [[capone-bege|Capone Bege]] gli spara alla schiena. Bege porta Sanji, Brook, [[nami|Nami]], [[tony-tony-chopper|Chopper]] e [[caesar-clown|Caesar]] dentro il suo corpo, una fortezza che comanda dall’interno, e consegna a Sanji un invito al Tea Party di Big Mom: Sanji, terzo figlio della famiglia Vinsmoke, sposerà una delle sue figlie. Se si sposa, spiega Caesar, la ciurma finirà sotto Big Mom. Sanji rifiuta. A Big Mom non si dice di no, risponde Bege, e minaccia i suoi compagni. Poi uno degli uomini di Bege sussurra qualcosa all’orecchio di Sanji, e Sanji chiede come facciano a saperlo.',
          en: 'Two days ago, in [[brook|Brook]]’s account, [[pekoms|Pekoms]] thanks Sanji for saving his people and offers to fail his own mission, and [[capone-bege|Capone Bege]] shoots him in the back. Bege takes Sanji, Brook, [[nami|Nami]], [[tony-tony-chopper|Chopper]] and [[caesar-clown|Caesar]] inside his body, a fortress he commands from within, and hands Sanji an invitation to Big Mom’s Tea Party: Sanji, third son of the Vinsmoke family, is to marry one of her daughters. If he marries, Caesar explains, the crew will end up under Big Mom. Sanji refuses. Nobody refuses Big Mom, Bege answers, threatening his crewmates. Then one of Bege’s men whispers something in Sanji’s ear, and Sanji asks how they know it.',
        },
      },
    },
    OFF_TO_MEET,
    {
      episode: 794,
      chapter: 837,
      value: {
        title: { it: 'Le cure di una sorella', en: 'A sister’s care' },
        body: {
          it: 'Sanji è tornato al castello del Regno di Germa dopo anni lontano, dove suo padre [[vinsmoke-judge|Judge]] lo sfida a duello per aver rotto la faccia al fratello [[vinsmoke-yonji|Yonji]]. Sanji rifiuta di colpire con le mani, i suoi attrezzi da cuoco, e combatte solo a calci; Judge lo batte facendosi scudo con un soldato e chiudendo il conto con un fendente elettrico. Si rialza da terra senza un briciolo di perdono. Dopo, [[vinsmoke-reiju|Reiju]] gli medica le ferite in silenzio e loda la sua forza; Sanji spera solo di arrivare in fretta al matrimonio e andarsene per sempre.',
          en: 'Sanji is back in his family’s castle after years away, and his father [[vinsmoke-judge|Judge]] challenges him to a duel over the face he smashed in on his brother [[vinsmoke-yonji|Yonji]]. Sanji refuses to fight with the hands he cooks with, using only kicks; Judge beats him by hiding behind one of his own soldiers and finishing him off with an electric strike. Sanji gets up from the ground without a scrap of forgiveness. Afterward [[vinsmoke-reiju|Reiju]] treats his wounds in silence, praising his strength; Sanji only hopes to get through the wedding fast and leave for good.',
        },
      },
    },
    {
      episode: 795,
      value: {
        title: {
          it: 'Il nome che non ha mai detto',
          en: 'The name he never spoke',
        },
        body: {
          it: 'A Zo ha lasciato la ciurma con un biglietto, dopo che gli uomini di [[capone-bege|Capone Bege]] gli hanno sussurrato un nome all’orecchio. Il nome è il suo: Sanji è il terzo figlio dei Vinsmoke, la famiglia che regna sul Germa, un regno di navi da guerra del North Blue, ed è promesso in sposo a [[charlotte-pudding|Pudding]], della famiglia di [[charlotte-linlin|Big Mom]]. Rivede la sorella [[vinsmoke-reiju|Reiju]] e sfonda la faccia al fratello [[vinsmoke-yonji|Yonji]]. Poi arriva il padre, [[vinsmoke-judge|Judge]], che lo chiama figlio e lo sfida a regolare i conti da uomini. Mentre schiva la lancia, Sanji ricorda i fratelli che lo pestavano da bambino, e quel padre che guardava senza muovere un dito.',
          en: 'At Zou he left the crew with a note, after [[capone-bege|Capone Bege]]’s men whispered a name in his ear. The name is his own: Sanji is the third son of the Vinsmokes, the family that rules Germa, a kingdom of warships from the North Blue, and he is promised in marriage to [[charlotte-pudding|Pudding]] of [[charlotte-linlin|Big Mom]]’s family. He sees his sister [[vinsmoke-reiju|Reiju]] again and dents his brother [[vinsmoke-yonji|Yonji]]’s face. Then comes the father, [[vinsmoke-judge|Judge]], who calls him son and challenges him to settle it like men. Dodging the spear, Sanji remembers the brothers who beat him as a child, and the father who watched without lifting a finger.',
        },
      },
    },
    {
      episode: 803,
      chapter: 840,
      value: {
        title: {
          it: 'Il bambino con la maschera di ferro',
          en: 'The boy in the iron mask',
        },
        body: {
          it: 'Quando i fratelli minacciano [[zeff|Zeff]], Sanji smette di reagire. Ripensa agli allenamenti di quando era bambino, quando non riusciva mai a stare al passo con loro. Un rapporto conferma che non ha nessuno dei loro potenziamenti. Suo padre, [[vinsmoke-judge|Judge]], inscena il suo funerale e ordina ai soldati di rinchiuderlo in una cella con una maschera di ferro sul volto.',
          en: 'When his brothers threaten [[zeff|Zeff]], Sanji stops fighting back. He remembers the training he went through as a child, when he could never keep up with his brothers. A report confirms that he has none of their enhancements. His father, [[vinsmoke-judge|Judge]], stages a funeral for him and has soldiers lock him in a dungeon with an iron mask over his face.',
        },
      },
    },
    FAKE_CUFFS,
    {
      episode: 825,
      value: {
        title: { it: 'Voglio tornare', en: 'I want to go back' },
        body: {
          it: 'Ha preso a calci [[monkey-d-luffy|Rufy]] per allontanarlo, perché la famiglia tiene in ostaggio [[zeff|Zef]] e il Baratie. [[monkey-d-luffy|Rufy]] ha risposto che lo aspetterà lì, senza mangiare, finché non tornerà. Ora Sanji lo trova alla fine di una notte di pioggia, svenuto per la fame, e gli porge un cestino inzuppato che [[monkey-d-luffy|Rufy]] divora dicendo che è buonissimo. Sanji ripete che non torna. [[monkey-d-luffy|Rufy]] lo colpisce e gli chiede cosa provi davvero. Allora Sanji piange: vuole tornare sulla Sunny, ma non può lasciare che la sua famiglia venga sterminata al matrimonio di [[charlotte-linlin|Big Mom]], anche se non gli ha mai voluto bene. [[monkey-d-luffy|Rufy]] sorride: allora rovineranno quel matrimonio insieme.',
          en: 'He kicked [[monkey-d-luffy|Luffy]] away to drive him off, because the family holds [[zeff|Zeff]] and the Baratie hostage. [[monkey-d-luffy|Luffy]] answered that he would wait right there, without eating, until he came back. Now Sanji finds him at the end of a rainy night, passed out from hunger, and hands him a soaked lunch box that [[monkey-d-luffy|Luffy]] devours, calling it delicious. Sanji repeats that he is not coming back. [[monkey-d-luffy|Luffy]] punches him and asks how he really feels. Then Sanji weeps: he wants to go back to the Sunny, but he cannot let his family be slaughtered at [[charlotte-linlin|Big Mom]]’s wedding, even if they never loved him. [[monkey-d-luffy|Luffy]] grins: then they will wreck that wedding together.',
        },
      },
    },
    FIRST_TO_SAY_IT,
    HELD_ON_THE_ROOF,
    OUT_OF_THE_CASTLE,
    {
      episode: 866,
      value: {
        title: {
          it: 'La torta che non ha avvelenato',
          en: 'The cake he wouldn’t poison',
        },
        body: {
          it: 'Sui fornelli della Nostra Castello, gli uomini di [[capone-bege|Bege]] portano a Sanji il veleno da versare nella torta nuziale, il piano per uccidere [[charlotte-linlin|Big Mom]] non appena l’avrà assaggiata. Sanji lo scaraventa in mare: da cuoco non ammette che si sprechi cibo per farne un’arma, punto e basta. Con [[charlotte-pudding|Pudding]] e [[charlotte-chiffon|Chiffon]] rifinisce la torta fino all’ultima rosa di glassa, pulita, perfetta. Quando la nave la porta al largo, Big Mom ne sente il profumo e smette di dare la caccia alla Sunny per inseguirla: la torta che Sanji si è rifiutato di avvelenare diventa l’esca che salva tutta la ciurma.',
          en: 'On the stove of the Nostra Castello, [[capone-bege|Bege]]’s men bring Sanji the poison meant for the wedding cake, the plan to kill [[charlotte-linlin|Big Mom]] the moment she takes a bite. Sanji kicks it into the sea: as a cook, he won’t let food be wasted turning it into a weapon, end of discussion. With [[charlotte-pudding|Pudding]] and [[charlotte-chiffon|Chiffon]] he finishes the cake down to the last frosting rose, clean, perfect. When the ship carries it out to sea, Big Mom catches its scent and breaks off chasing the Sunny to follow it instead: the cake Sanji refused to poison becomes the bait that saves the whole crew.',
        },
      },
    },
    {
      episode: 925,
      value: {
        title: { it: 'Soba Mask', en: 'Soba Mask' },
        body: {
          it: 'Nella Capitale fiorita [[page-one|Page One]] percorre le strade in forma di spinosauro e distrugge i banchi di soba, a caccia di un cuoco. Sanji dovrebbe restare nascosto e scappa, finché non sente le urla della gente. Torna indietro e apre una piccola lattina: la tuta da raid nera della Germa, che lo rende invisibile. Si fa chiamare Soba Mask. Un calcio atterra il dinosauro, il mantello diventa uno scudo contro i suoi artigli, e scagliato contro una fila di case si rialza illeso. Sferra un ultimo colpo e sparisce in cielo, mentre [[usopp|Usop]], [[franky|Franky]] e [[trafalgar-law|Law]] se la svignano.',
          en: 'In the Flower Capital [[page-one|Page One]] tramples the streets as a spinosaurus, smashing soba stalls to flush out a cook. Sanji is meant to stay hidden and runs, until he hears the townspeople screaming. He turns back and opens a small can: the black Germa raid suit, which lets him turn invisible. He calls himself Soba Mask. A kick knocks the dinosaur down, the cape hardens into a shield against his claws, and thrown through a row of houses he gets up unhurt. He lands one last blow and vanishes into the sky, while [[usopp|Usopp]], [[franky|Franky]] and [[trafalgar-law|Law]] slip away.',
        },
      },
    },
    {
      episode: 1020,
      chapter: 1006,
      value: {
        title: { it: 'La tela di Black Maria', en: 'Black Maria’s web' },
        body: {
          it: 'A Onigashima Sanji sente una donna chiedere aiuto, lascia [[monkey-d-luffy|Rufy]] e [[jinbe|Jinbe]] sulle scale e sfonda una porta dritto in una ragnatela. È la trappola di [[black-maria|Black Maria]]: tiene appesi in un armadio gli uomini già catturati, e si trasforma in un enorme ragno antico. Lui brucia i fili con il Diable Jambe, ma non riesce a colpire né lei né le sue donne. Così lo stordiscono e lo crocifiggono nella tela, e lei lo prende a pugni con un tirapugni finché lui non grida il nome di [[nico-robin|Robin]] in una trasmissione che attraversa il castello. Mentre carica l’ultimo colpo, un braccio gigante fatto di mani la colpisce.',
          en: 'On Onigashima Sanji hears a woman crying for help, leaves [[monkey-d-luffy|Luffy]] and [[jinbe|Jinbe]] on the stairs and bursts through a door into a spider’s web. It is [[black-maria|Black Maria]]’s trap: she keeps the men already caught hanging in a closet, and turns into a huge ancient spider. He burns the threads with Diable Jambe, but cannot bring himself to hit her or her women. So they knock him out and crucify him in the web, and she beats him with brass knuckles until he shouts [[nico-robin|Robin]]’s name into a broadcast heard across the castle. As she winds up for the last blow, a giant arm made of hands strikes her.',
        },
      },
    },
    {
      episode: 1061,
      value: {
        title: { it: 'Fiamme blu', en: 'Blue flames' },
        body: {
          it: 'A Onigashima [[queen|Queen]] gli mostra di aver copiato le armi dei suoi fratelli, laser, scariche elettriche, un braccio a verricello, e lo chiama Vinsmoke a ogni colpo. Sanji ha una paura più grande dei colpi: da quando ha indossato la tuta lasciatagli dal fratello, il suo corpo si è fatto duro come il loro, e teme di perdere anche il cuore, come loro. Poi [[queen|Queen]] colpisce una donna, e la rabbia di Sanji risponde: le sue fiamme diventano blu, più calde, e ogni calcio pesa il doppio. Accetta quel corpo, purché il cuore resti il suo, e con un ultimo calcio manda [[queen|Queen]] a volare fuori dall’isola. Poi crolla.',
          en: 'On Onigashima [[queen|Queen]] shows him he has copied his brothers’ weapons, lasers, electric shocks, a winch for an arm, and calls him a Vinsmoke with every blow. Sanji has a fear bigger than the blows: since he put on the suit his brother left him, his body has hardened like theirs, and he dreads losing his heart the way they did. Then [[queen|Queen]] strikes a woman, and Sanji’s rage answers: his flames turn blue, hotter, and every kick lands twice as hard. He accepts that body, as long as the heart stays his, and with a last kick sends [[queen|Queen]] flying off the island. Then he collapses.',
        },
      },
    },
    {
      episode: 1141,
      value: {
        event: 'stronger-than-light',
        title: { it: 'Più forte della luce', en: 'Stronger than light' },
        body: {
          it: '[[monkey-d-luffy|Rufy]] ha appena scagliato [[jaygarcia-saturn|Saturn]] contro gli edifici, e [[jewelry-bonney|Bonney]], [[atlas|Atlas]] e [[bartholomew-kuma|Kuma]] si mettono in fuga. [[vegapunk|Vegapunk]] resta indietro: ferito com’è, se si muovesse morirebbe. [[borsalino|Kizaru]] torna e spara un raggio di luce. Sanji arriva prima e manda in pezzi il laser con un calcio. [[franky|Franky]] non crede ai propri occhi, e Sanji spiega che è il potere dell’amore, una risposta che lascia l’ammiraglio altrettanto sbalordito. Poi Sanji e Rufy restano lì, pronti ad affrontare Kizaru.',
          en: '[[monkey-d-luffy|Luffy]] has just sent [[jaygarcia-saturn|Saturn]] flying into the buildings, and [[jewelry-bonney|Bonney]], [[atlas|Atlas]] and [[bartholomew-kuma|Kuma]] run for it. [[vegapunk|Vegapunk]] stays behind: wounded as he is, moving would kill him. [[borsalino|Kizaru]] comes back and fires a beam of light. Sanji gets there first and kicks the laser apart. [[franky|Franky]] can hardly believe it, and Sanji puts it down to the power of love, an answer that leaves the Admiral just as startled. Then Sanji and Luffy stay where they are, ready to take on Kizaru.',
        },
      },
    },
  ],
  'nami': [
    {
      episode: 5,
      value: {
        title: {
          it: 'La ladra che cerca una mappa',
          en: 'The thief looking for a map',
        },
        body: {
          it: 'Nami ha rubato a un pirata una mappa della Rotta Maggiore e, alla deriva con un baule vuoto, si è fatta consegnare la barca da tre dei suoi uomini. Quando [[monkey-d-luffy|Rufy]] la incontra, lei si presenta come una ladra di pirati e come navigatrice. Gli propone di lavorare insieme, ma quando lui le dice di essere un pirata cambia idea.',
          en: 'Nami has stolen a map of the Grand Line from a pirate and, adrift with an empty treasure chest, talked three of his men out of their boat. When [[monkey-d-luffy|Luffy]] meets her, she introduces herself as a pirate thief and a navigator. She offers to work with him, but changes her mind when he tells her he is a pirate.',
        },
      },
    },
    {
      episode: 36,
      value: {
        title: { it: 'I mandarini di Bellmer', en: 'Bell-mère’s mikans' },
        body: {
          it: '[[nojiko|Nojiko]] racconta alla ciurma l’infanzia di Nami: crebbero insieme tra gli alberi di mandarini coltivati da [[bell-mere|Bellmer]], un’ex marine che le aveva adottate da bambine e che si nutriva solo di mandarini per sfamarle entrambe. Poi [[arlong|Arlong]] invase Coconut Village e impose un tributo mensile su ogni abitante, pena la morte. Bellmer non aveva abbastanza per pagare anche per sé: rifiutò di rinnegare le figlie davanti agli uomini-pesce, pagò solo per Nami e Nojiko, e Arlong la uccise con un colpo di pistola davanti a loro.',
          en: '[[nojiko|Nojiko]] tells the crew about Nami’s childhood: the two of them grew up among the mikan trees [[bell-mere|Bell-mère]] farmed, a former Marine who had adopted them as babies and lived on nothing but mikans herself so the girls could eat. Then [[arlong|Arlong]] invaded Cocoyasi and set a monthly tribute on every villager, death the price for refusing it. Bell-mère didn’t have enough to cover herself too: she refused to deny her daughters were hers in front of the fish-men, paid only for Nami and Nojiko, and Arlong shot her dead in front of them.',
        },
      },
    },
    {
      episode: 37,
      value: {
        title: {
          it: 'Il coltello nel tatuaggio',
          en: 'The knife in the tattoo',
        },
        body: {
          it: 'Otto anni di risparmi sepolti nell’orto non bastano: [[nezumi|Nezumi]] li dissotterra e li confisca per conto del governo, e quando Nami reagisce spara alla schiena di [[nojiko|Nojiko]]. Nami corre da [[arlong|Arlong]] a chiedere conto: lui risponde che non ha rotto nessuna promessa, ha solo mandato Nezumi a prendersi l’oro. Tornata al villaggio trova [[genzo|Genzo]] e gli altri già pronti a marciare su Arlong Park contro la sua volontà, disposti a morire per lei. Da sola, Nami si pianta più volte il coltello nel tatuaggio dei Pirati di Arlong sulla spalla, incapace di sopportarlo ancora.',
          en: 'Eight years of savings buried in the orchard aren’t enough: [[nezumi|Nezumi]] digs them up and confiscates them for the government, and when Nami fights back he shoots [[nojiko|Nojiko]] in the back. Nami runs to demand an answer from [[arlong|Arlong]]; he tells her he broke no promise, he only sent Nezumi to take the gold. Back in the village she finds [[genzo|Genzo]] and the others already set to march on Arlong Park against her wishes, ready to die for her sake. Alone, Nami stabs the knife into the Arlong Pirates tattoo on her shoulder, again and again, unable to bear wearing it any longer.',
        },
      },
    },
    {
      episode: 44,
      value: {
        title: { it: 'Aiutami', en: 'Help me' },
        body: {
          it: 'Ad Arlong Park Nami scopre che il denaro raccolto in otto anni non libererà il suo villaggio: il marine [[nezumi|Nezumi]] lo confisca per conto di [[arlong|Arlong]]. Con le mani ferite, prova a cancellare il tatuaggio che la lega all’uomo-pesce. Poi [[monkey-d-luffy|Rufy]] arriva, le mette il cappello di paglia sulla testa e ascolta finalmente la sua richiesta. Nami gli chiede aiuto. Rufy chiama i compagni e va a distruggere il posto che l’ha tenuta prigioniera.',
          en: 'At Arlong Park Nami learns that the money saved over eight years will not free her village: Marine [[nezumi|Nezumi]] confiscates it for [[arlong|Arlong]]. With wounded hands, she tries to erase the tattoo binding her to the fish-man. Then [[monkey-d-luffy|Luffy]] arrives, puts his straw hat on her head and finally hears her request. Nami asks him for help. Luffy calls the others and goes to destroy the place that kept her captive.',
        },
      },
    },
    {
      episode: 45,
      value: {
        title: {
          it: 'La navigatrice dei Cappello di Paglia',
          en: 'Navigator of the Straw Hats',
        },
        body: {
          it: 'Arlong Park è crollato e Coconut Village festeggia senza più dover pagare il tributo. Nami riceve indietro la stanza, i mandarini e il diritto di scegliere dove andare. Quando [[monkey-d-luffy|Rufy]] salpa verso Rogue Town, lei sale sulla Going Merry senza trucchi né contratti: ora è la navigatrice della ciurma. Sul giornale appare la prima taglia del capitano, e Nami capisce che la rotta da disegnare non finirà nell’East Blue.',
          en: 'Arlong Park has fallen and Cocoyasi Village celebrates without paying tribute anymore. Nami gets back her room, her tangerines and the right to choose where to go. When [[monkey-d-luffy|Luffy]] sails for Loguetown, she boards the Going Merry without tricks or contracts: she is now the crew’s navigator. The captain’s first wanted poster appears in the paper, and Nami understands that the route she must draw will not end in the East Blue.',
        },
      },
    },
    {
      episode: 63,
      chapter: 105,
      value: {
        title: {
          it: 'Una bussola che non indica niente',
          en: 'A compass that points nowhere',
        },
        body: {
          it: 'Sulla Rotta Maggiore la bussola di Nami non si ferma mai. [[crocus|Crocus]] le spiega che le sue isole sono piene di minerali che fanno impazzire l’ago, e che lì si naviga solo con un Log Pose, che registra il campo di un’isola e poi indica la successiva. [[monkey-d-luffy|Rufy]] ne ha raccolto uno sul ponte, perso dai due sconosciuti che volevano uccidere [[laboon|Lovon]], ma lo rompe mentre litiga con [[sanji|Sanji]] per il cibo, e Nami li prende a calci tutti e due. Crocus le regala il proprio Log Pose per ringraziarli di aver salvato la balena. I due sconosciuti chiedono alla ciurma di riportarli nella loro città, e Rufy accetta.',
          en: 'On the Grand Line, Nami’s compass will not settle. [[crocus|Crocus]] explains that its islands are full of minerals that throw a needle off, so the only way to sail there is a Log Pose, which records the field of one island and then points to the next. [[monkey-d-luffy|Luffy]] has picked one up on deck, dropped by the two strangers who tried to kill [[laboon|Laboon]], but he breaks it while fighting [[sanji|Sanji]] over the food, and Nami kicks them both. Crocus gives her his own Log Pose as thanks for saving the whale. The two strangers ask the crew to take them to their home town, and Luffy agrees.',
        },
      },
    },
    {
      episode: 74,
      chapter: 121,
      value: {
        title: { it: 'Sul candelabro', en: 'On the candle stand' },
        body: {
          it: 'Nami e [[roronoa-zoro|Zoro]] sono bloccati nella cera di [[mr-3|Mr. Three]], presi dalle sue trappole. [[mr-5|Mr. Five]] e [[miss-valentine|Miss Valentine]] portano [[nefertari-vivi|Bibi]], e Mr. Three mette tutti e tre su un candelabro gigante che li ricopre di cera, trasformandoli piano piano in statue. Accanto a loro [[brogy|Brogi]] scopre che Mr. Three ha truccato il suo duello e prova a liberarsi dalla cera che lo tiene a terra. Le bombe di Mr. Five lo rimandano giù.',
          en: 'Nami and [[roronoa-zoro|Zoro]] are stuck in [[mr-3|Mr. 3]]’s wax, caught by his traps. [[mr-5|Mr. 5]] and [[miss-valentine|Miss Valentine]] bring in [[nefertari-vivi|Vivi]], and Mr. 3 sets the three of them on a giant candle stand that covers them in wax, slowly turning them into statues. Beside them, [[brogy|Brogy]] learns that Mr. 3 rigged his duel and tries to break free of the wax holding him down. Mr. 5’s bombs knock him back to the ground.',
        },
      },
    },
    {
      episode: 78,
      chapter: 130,
      value: {
        title: { it: 'La febbre in mare', en: 'A fever at sea' },
        body: {
          it: 'Appena lasciata Little Garden, Nami crolla sul ponte con la febbre alta, e a bordo non c’è un medico che possa curarla. [[nefertari-vivi|Bibi]] deve raggiungere Alabasta il prima possibile. Nami si alza lo stesso e dice di stare bene. Sul ponte sente l’aria cambiare e fa deviare la nave dalla rotta. Poco dopo un ciclone si alza proprio dove la Going Merry sarebbe passata. [[nefertari-vivi|Bibi]] resta colpita da come Nami riesca a sentire il tempo.',
          en: 'Out of Little Garden, Nami collapses on deck with a high fever, and there is no doctor aboard to treat her. [[nefertari-vivi|Vivi]] has to reach Alabasta as fast as she can. Nami gets out of bed anyway and says she is fine. On deck she feels the air change and has the ship turn away from its course. Moments later a cyclone rises right where the Going Merry would have sailed. [[nefertari-vivi|Vivi]] is struck by how Nami can feel the weather.',
        },
      },
    },
    {
      episode: 84,
      chapter: 140,
      value: {
        title: { it: 'Altri due giorni', en: 'Two more days' },
        body: {
          it: 'Nami si sveglia nel castello in cima alla montagna più alta di Drum. [[kureha|Kureha]] le dice che la febbre è scesa, che altri due giorni e la malattia l’avrebbe uccisa e che deve restare altri tre giorni per rimettersi. A occuparsi di lei c’è [[tony-tony-chopper|Chopper]], una renna che parla e scappa da tutti. Quando lui torna da lei, Nami gli chiede di unirsi alla ciurma come medico. Lui rifiuta. Kureha le dice che non sarà facile convincerlo, e le spiega perché.',
          en: 'Nami wakes up in the castle on top of the Drum Rockies. [[kureha|Kureha]] tells her that the fever has come down, that in two more days the illness would have killed her, and that she has to stay three more days to recover. Looking after her is [[tony-tony-chopper|Chopper]], a reindeer who talks and runs away from everyone. When he comes back to her room, Nami asks him to join the crew as its doctor. He refuses. Kureha tells her he will not be easy to win over, and tells her why.',
        },
      },
    },
    {
      episode: 106,
      chapter: 169,
      value: {
        event: 'the-vip-room-is-a-trap',
        title: {
          it: 'L’ospite che Crocodile aspetta',
          en: 'The guest Crocodile is waiting for',
        },
        body: {
          it: 'Quando la ciurma si divide per seminare la Marina per le strade di Rainbase, Nami scappa con [[usopp|Usop]], e ritrovano gli altri. Dentro il casinò di [[crocodile|Crocodile]], con [[smoker|Smoker]] ancora alle calcagna di [[monkey-d-luffy|Rufy]], il personale li manda in una sala VIP, e finiscono in una gabbia. Ci cade anche Smoker. [[nefertari-vivi|Bibi]] li ha persi durante la fuga. Crocodile, salutandoli da fuori, dice di aspettare un ospite d’onore.',
          en: 'When the crew splits up in the streets of Rainbase to lose the Marines, Nami runs with [[usopp|Usopp]], and they meet up with the others. Inside [[crocodile|Crocodile]]’s casino, with [[smoker|Smoker]] still chasing [[monkey-d-luffy|Luffy]], the staff send them to a VIP room, and they fall into a cage. Smoker lands in it too. [[nefertari-vivi|Vivi]] has lost them in the chase. Crocodile, greeting them from outside the bars, says he is waiting for a guest of honour.',
        },
      },
    },
    {
      episode: 118,
      value: {
        title: {
          it: 'Tornado Tempo, una sola volta',
          en: 'Tornado Tempo, once',
        },
        body: {
          it: "[[usopp|Usop]] le ha costruito il Clima-Tact, e Nami passa gran parte del combattimento contro [[miss-doublefinger|Miss Double Finger]] a leggere le sue istruzioni mentre schiva le sue spine, provando trucchetti da festa che fanno apparire colombe o sbocciare fiori, chiedendosi se qualcosa di tutto ciò possa mai far male a qualcuno. Ferita e messa all'angolo, scopre finalmente le combinazioni nascoste dell'arma: una scarica di fulmine da una nuvola temporalesca, poi un miraggio di se stessa per infilarsi alle spalle del nemico senza farsi vedere. La sua ultima mossa, Tornado Tempo, si attiva una sola volta — aspetta di essere certa che colpisca, e chiude lo scontro all'istante.",
          en: '[[usopp|Usopp]] built her the Clima-Tact, and Nami spends most of her fight against [[miss-doublefinger|Miss Doublefinger]] just reading his instructions while dodging her spikes, testing party tricks that make doves appear or flowers bloom and wondering if any of it can actually hurt anyone. Bleeding and cornered, she finally works out the weapon’s hidden combinations: a jolt of lightning from a thundercloud, then a mirage of herself to slip in behind her enemy unseen. Her last move, Tornado Tempo, only ever fires once — she waits until she is certain it will land, and it ends the fight outright.',
        },
      },
    },
    {
      episode: 192,
      value: {
        title: {
          it: 'Guida il fusto nel cielo',
          en: 'Driving the beanstalk into the sky',
        },
        body: {
          it: 'Con il fusto che crolla sotto i fulmini di Ener e [[monkey-d-luffy|Rufy]] incapace di arrampicarsi, Nami porta lei stessa il Waver lungo tutta la sua lunghezza, schivando legno che cade e fulmine dopo fulmine mentre lui si aggrappa dietro di lei, puntando dritto alla nave sospesa in alto. Chi guarda da terra è certo che il fusto li schiaccerà prima che siano a metà strada. Quando le ruote si bloccano sotto di lei, li ha già portati abbastanza vicini: Rufy si stacca dalla sua schiena e prosegue da solo, e Nami può solo guardarlo volare per il resto della strada verso [[enel|Ener]].',
          en: 'With the beanstalk collapsing under Enel’s lightning and [[monkey-d-luffy|Luffy]] unable to climb it, Nami takes the Waver up its length herself, weaving through falling wood and bolt after bolt while he clings on behind her, aiming for the ship overhead. Everyone watching from the ground is sure the stalk will crush them both before they’re halfway up. When the wheels finally cut out under her, she has carried him close enough: Luffy leaps free from her back and keeps going alone, and Nami can only watch him fly the rest of the way toward [[enel|Enel]].',
        },
      },
    },
    {
      episode: 296,
      chapter: 412,
      value: {
        event: 'rain-against-soap',
        title: { it: 'Pioggia sul sapone', en: 'Rain against soap' },
        body: {
          it: 'Nella Torre della Giustizia, [[kalifa|Califa]] ha già trasformato [[sanji|Sanji]] in una bambola di sapone, e le sue bolle lasciano Nami scivolosa e senza forze, incapace perfino di stringere il bastone. È Nami a scoprire da sola il punto debole: l’acqua. Con il Perfect Clima-Tact chiama nuvole e pioggia, lava via il sapone e contrattacca con i miraggi, una folla di false Nami che Califa colpisce una dopo l’altra. L’agente risponde inondando la stanza di bolle; Nami ci sguscia in mezzo per un soffio e scatena un fulmine orizzontale, il Thunder Lance Tempo. Poi strappa i vestiti di Califa finché non trova la chiave delle manette di [[roronoa-zoro|Zoro]].',
          en: 'In the Tower of Justice, [[kalifa|Kalifa]] has already turned [[sanji|Sanji]] into a soap doll, and her bubbles leave Nami slippery and drained, unable even to grip her staff. Nami works out the weakness on her own: water. With the Perfect Clima-Tact she calls up clouds and rain, washes the soap away and strikes back with mirages, a crowd of false Namis that Kalifa hits one after another. The agent answers by flooding the room with bubbles; Nami barely slips through them and unleashes a horizontal bolt of lightning, the Thunder Lance Tempo. Then she tears Kalifa’s clothes apart until she finds the key to [[roronoa-zoro|Zoro]]’s handcuffs.',
        },
      },
    },
    {
      episode: 320,
      chapter: 436,
      value: {
        title: {
          it: 'Gatta Ladra, sedici milioni',
          en: 'Cat Burglar, sixteen million',
        },
        body: {
          it: 'Dopo una settimana a Water Seven il Log Pose è finalmente carico, e l’ago punta verso il basso: la prossima isola è in fondo al mare, fra gli uomini-pesce, e Nami non riesce a non pensare ad [[arlong|Arlong]]. La rotta passa per il Triangolo Florian, dove le navi spariscono, e lei è terrorizzata finché [[nico-robin|Robin]] non le fa notare che le navi fantasma spesso trasportano tesori. Poi arrivano i nuovi avvisi di taglia, e per la prima volta c’è anche lei: Gatta Ladra, sedici milioni. È sconvolta di essere ricercata. La foto è provocante, perché il fotografo si era spacciato per un giornalista, e lei aveva posato volentieri.',
          en: 'After a week at Water Seven the Log Pose is finally set, and its needle tips downward: the next island lies at the bottom of the sea, among Fish-Men, and Nami can’t help thinking of [[arlong|Arlong]]. The route runs through the Florian Triangle, where ships vanish, and she is terrified until [[nico-robin|Robin]] points out that ghost ships often carry treasure. Then the new wanted posters arrive, and for the first time she is on one: Cat Burglar, sixteen million. She is shocked to be wanted at all. The photo is provocative, because the photographer passed himself off as a reporter, and she had posed for him willingly.',
        },
      },
    },
    TB_COFFIN,
    TB_OUT_OF_THE_COFFIN,
    {
      episode: 351,
      chapter: 457,
      value: {
        title: {
          it: 'Presa dall’uomo invisibile',
          en: 'Taken by the invisible man',
        },
        body: {
          it: 'Nascosti nella cella frigorifera, Nami, [[usopp|Usop]] e [[tony-tony-chopper|Chopper]] vedono [[gecko-moria|Moria]] mettere l’ombra di [[monkey-d-luffy|Rufy]] nel cadavere di un gigante. Vengono scoperti e scappano. [[absalom|Absalom]], che vuole Nami in sposa, li raggiunge, dà fuoco a Usop e Chopper e la afferra. Usop lo attacca, ma è tardi: Absalom è sparito, e Nami con lui.',
          en: 'Hidden in the freezer, Nami, [[usopp|Usopp]] and [[tony-tony-chopper|Chopper]] watch [[gecko-moria|Moria]] put [[monkey-d-luffy|Luffy]]’s shadow into the corpse of a giant. They are found out and run. [[absalom|Absalom]], who wants Nami for his bride, catches up with them, sets Usopp and Chopper on fire and grabs her. Usopp attacks him, too late: Absalom has vanished, and Nami with him.',
        },
      },
    },
    {
      episode: 359,
      chapter: 464,
      value: {
        event: 'in-sanjis-arms',
        title: { it: 'Tra le braccia di Sanji', en: 'In Sanji’s arms' },
        body: {
          it: '[[sanji|Sanji]] ha interrotto le nozze e tiene in braccio Nami, vestita da sposa e ancora priva di sensi. [[absalom|Absalom]] diventa invisibile e lo riempie di colpi, e Sanji li incassa pur di non metterla giù. Un attacco alle spalle lo costringe a lasciarla. Allora Sanji afferra Absalom e lo scaraventa a calci contro il muro.',
          en: '[[sanji|Sanji]] has broken up the wedding and is holding Nami, in her bridal dress and still unconscious. [[absalom|Absalom]] turns invisible and rains blows on him, and Sanji takes them rather than put her down. An attack from behind forces him to let go of her. Then Sanji grabs Absalom and kicks him into the wall.',
        },
      },
    },
    {
      episode: 364,
      chapter: 469,
      value: {
        title: { it: 'Sparita di nuovo', en: 'Gone again' },
        body: {
          it: 'La furia del gigante zombie arriva fino alla chiesa. [[sanji|Sanji]] ha in braccio Nami, ancora priva di sensi, e la guarda sparire: [[absalom|Absalom]], che è ancora lì, invisibile, se l’è ripresa. Sanji resta solo davanti al gigante. Absalom è deciso a finire le nozze.',
          en: 'The giant zombie’s rampage reaches the church. [[sanji|Sanji]] is carrying Nami, still unconscious, when she disappears: [[absalom|Absalom]] is still there, unseen, and has taken her back. Sanji is left alone in front of the giant. Absalom means to finish the wedding.',
        },
      },
    },
    {
      episode: 366,
      chapter: 471,
      value: {
        event: 'the-wedding-lola-interrupts',
        title: {
          it: 'Laura irrompe alle nozze',
          en: 'The wedding Lola interrupts',
        },
        body: {
          it: 'Rapita e vestita da sposa da [[absalom|Absalom]], l’uomo invisibile che l’ha scelta come futura moglie, Nami si sveglia già davanti all’altare mentre lui recita i voti. Riesce a schivargli il bacio finché non arriva [[lola|Laura]], una sposa zombie convinta che Nami le abbia rubato il fidanzato: la interrompe furiosa, pronta a ucciderla. Absalom, esasperato, la respinge con un colpo di bazooka pur di proteggere la sua sposa, ma è un errore: Nami, ormai libera e furiosa per conto suo, lo abbatte con una scarica del suo bastone del tempo prima che possa finire la cerimonia.',
          en: 'Kidnapped and dressed as a bride by [[absalom|Absalom]], the invisible man who has picked her as his future wife, Nami wakes up already at the altar as he recites his vows. She dodges his kiss until [[lola|Lola]] arrives, a zombie bride convinced Nami stole her groom, and interrupts furiously, ready to kill her. Absalom, exasperated, blasts her away with a bazooka to protect his bride, but it’s a mistake: Nami, free by now and furious on her own account, knocks him out with a strike from her weather staff before he can finish the ceremony.',
        },
      },
    },
    {
      episode: 387,
      chapter: 492,
      value: {
        title: {
          it: 'La promessa alla sirena',
          en: 'A promise to the mermaid',
        },
        body: {
          it: 'Nami scopre che il prigioniero che la ciurma è venuta a liberare è [[hatchan|Octy]], un ex membro della ciurma di [[arlong|Arlong]]. La sirena che ha chiesto il loro aiuto si tuffa e viene catturata. Nami chiede alla ciurma di salvare entrambi. Hanno dato la loro parola e lei non vede motivo di lasciare Octy in gabbia.',
          en: 'Nami learns that the captive the crew has come to rescue is [[hatchan|Hatchan]], who once served under [[arlong|Arlong]]. The mermaid who asked for their help jumps overboard and is captured. Nami tells the crew to save both captives. They gave their word, and she sees no reason to leave Hatchan in his cage.',
        },
      },
    },
    {
      episode: 418,
      chapter: 523,
      value: {
        title: { it: 'Il vento in un nodo', en: 'Wind in a knot' },
        body: {
          it: 'La zampa di [[bartholomew-kuma|Orso]] scaraventa Nami lontano da Sabaody, e lei atterra su Weatheria, un’isola nel cielo i cui abitanti studiano il tempo come una scienza. Sola e lontana dalla ciurma, non ha nessuna voglia di compagnia. Per tirarla su, un vecchio del posto scioglie un Wind Knot, una corda annodata che libera una raffica di vento quando la si apre. La raffica fa solo arrabbiare Nami ancora di più.',
          en: '[[bartholomew-kuma|Kuma]]’s paw sends Nami flying away from Sabaody, and she comes down on Weatheria, an island in the sky whose people study the weather as a science. Alone and far from the crew, she is in no mood for company. To cheer her up, an old man there unties a Wind Knot, a knotted cord that lets loose a gust of wind when it is opened. The gust only makes Nami angrier.',
        },
      },
    },
    {
      episode: 517,
      value: {
        title: { it: 'Il clima come arma', en: 'Weather as a weapon' },
        body: {
          it: 'Separata dai compagni, Nami arriva a Weatheria, un’isola nel cielo abitata da scienziati che studiano le nuvole e il clima. Legge il messaggio di [[monkey-d-luffy|Rufy]] sul giornale e decide che due anni non sono un’attesa: sono tempo da usare. Restando con gli abitanti dell’isola impara a creare bolle di calore, freddo e vento, strumenti che possono guidare una nave o cambiare una battaglia. Quando tornerà, non sarà soltanto quella che legge il mare.',
          en: 'Separated from her companions, Nami reaches Weatheria, a sky island inhabited by scientists who study clouds and climate. She reads [[monkey-d-luffy|Luffy]]’s message in the newspaper and decides that two years are not waiting time: they are time to use. Staying with the islanders, she learns to make bubbles of heat, cold and wind, tools that can guide a ship or change a battle. When she returns, she will not only be the one who reads the sea.',
        },
      },
    },
    {
      episode: 547,
      value: {
        title: {
          it: 'Perdona Jinbe: Arlong era Arlong',
          en: 'Forgives Jinbe: Arlong was Arlong',
        },
        body: {
          it: 'Ad ascoltare la storia di [[otohime|Otohime]] e dell’odio che si tramanda tra uomini e uomini-pesce, Nami ripensa per tutto il tempo al proprio villaggio. Quando il racconto finisce, [[jinbe|Jinbe]] si inchina e le chiede perdono per non aver fermato [[arlong|Arlong]] tanti anni prima, dicendo che accetterà qualunque punizione lei voglia dargli. Nami risponde che non porta rancore a lui, né a nessun altro uomo-pesce: Arlong era Arlong, un uomo solo, non tutto il suo popolo. È felice della vita che si è costruita, dice, e non le serve altro. Jinbe si commuove, sentendosi in debito per quel perdono.',
          en: 'Listening to the story of [[otohime|Otohime]] and the hatred passed down between humans and fish-men, Nami keeps thinking back to her own village. When the story ends, [[jinbe|Jinbe]] bows and asks her forgiveness for never having stopped [[arlong|Arlong]] all those years ago, saying he will accept whatever punishment she wants to give him. Nami answers that she holds no grudge against him, or against any other fish-man: Arlong was Arlong, one man, not his whole people. She is happy with the life she has built, she says, and needs nothing more. Jinbe is moved, feeling indebted for that forgiveness.',
        },
      },
    },
    OFF_THE_SUNNY,
    OUT_OF_THE_CELL,
    {
      episode: 587,
      value: {
        title: { it: 'Il corpo sbagliato', en: 'The wrong body' },
        body: {
          it: '[[trafalgar-law|Law]] tira fuori quattro cuori da quattro petti e li rimette a posto nell’ordine sbagliato. Nami si sveglia dentro il corpo di [[franky|Franky]], con la sua voce e le sue braccia; [[sanji|Sanji]] è dentro il suo, [[tony-tony-chopper|Chopper]] dentro quello di Sanji, e Franky è una renna. Sanji è entusiasta e cerca una macchina fotografica. I bambini liberati capiscono cos’è successo prima della ciurma. Solo Law può rimetterli a posto, e Law è occupato là fuori, così Nami parte attraverso la metà ghiacciata dell’isola in un corpo grande il doppio di lei.',
          en: '[[trafalgar-law|Law]] pulls four hearts out of four chests and puts them back in the wrong order. Nami wakes up inside [[franky|Franky]]’s body, with his voice and his arms; [[sanji|Sanji]] is inside hers, [[tony-tony-chopper|Chopper]] is inside Sanji’s, and Franky is a reindeer. Sanji is delighted and goes looking for a camera. The rescued children work out what has happened before the crew do. Only Law can put them back, and Law is busy outside, so Nami sets off across the frozen half of the island in a body twice her size.',
        },
      },
    },
    {
      episode: 592,
      chapter: 666,
      value: {
        event: 'taken-in-frankys-body',
        title: {
          it: 'Presa nel corpo di Franky',
          en: 'Taken in Franky’s body',
        },
        body: {
          it: 'Nami è ancora nel corpo di [[franky|Franky]], accanto ai bambini nel laboratorio in rovina, quando i fratelli [[rock-and-scotch|Rock e Scotch]] attaccano. Sparano a [[brownbeard|Barbabruna]], che li credeva venuti ad aiutarlo. [[monkey-d-luffy|Rufy]] torna di corsa e li carica, ma i due svaniscono. [[tony-tony-chopper|Chopper]] gli dice che hanno preso Nami. È l’unica che dovevano riportare viva, per il laser che c’è in quel corpo.',
          en: 'Nami is still in [[franky|Franky]]’s body, beside the children in the ruined laboratory, when the brothers [[rock-and-scotch|Rock and Scotch]] attack. They shoot [[brownbeard|Brownbeard]], who thought they had come to help him. [[monkey-d-luffy|Luffy]] comes running back and charges them, but the two vanish. [[tony-tony-chopper|Chopper]] tells him they have taken Nami. She is the only one they were to bring back alive, for the laser in that body.',
        },
      },
    },
    {
      episode: 593,
      chapter: 667,
      value: {
        event: 'law-in-the-way',
        title: { it: 'Law sbarra la strada', en: 'Law in the way' },
        body: {
          it: 'Prigioniera di [[rock-and-scotch|Rock e Scotch]] sulla montagna, Nami li sente lamentarsi del freddo e ribatte che si mettano dei vestiti. [[monkey-d-luffy|Rufy]] arriva a riprenderla, con [[franky|Franky]] fuori controllo alle calcagna. Batte Rock, poi deve mettere al tappeto Franky. Scotch afferra Nami e scappa, ma si trova davanti [[trafalgar-law|Law]], che lo taglia in due e lo abbatte con una scarica. Nami è salva. A Rufy, Law propone un’alleanza per far cadere uno dei Quattro Imperatori.',
          en: 'Held by [[rock-and-scotch|Rock and Scotch]] on the mountain, Nami hears them complain of the cold and snaps that they should put clothes on. [[monkey-d-luffy|Luffy]] comes to get her back, with [[franky|Franky]] out of control behind him. He beats Rock, then has to knock Franky out. Scotch grabs Nami and runs, but finds [[trafalgar-law|Law]] in front of him, who cuts him in two and brings him down with a shock. Nami is safe. Law proposes an alliance to Luffy, to bring down one of the Four Emperors.',
        },
      },
    },
    {
      episode: 653,
      value: {
        event: 'the-painted-ship',
        title: { it: 'La nave dipinta', en: 'The painted ship' },
        body: {
          it: '[[jora|Jora]] sale a bordo della Thousand Sunny e trasforma la nave e chi c’è rimasto sopra in arte astratta: il bastone del tempo di Nami diventa una forma inutile, e lei non può combattere in un corpo che non ha più i bordi giusti. [[brook|Brook]] finge di passare dalla sua parte, la lusinga finché non gli rimette a posto la spada, e la abbatte, il che annulla tutto in un colpo solo. Quando lei torna all’attacco come un quadro di se stessa, Nami la butta giù con il cannone della nave.',
          en: '[[jora|Jora]] comes aboard the Thousand Sunny and turns the ship and everyone left on it into abstract art: Nami’s weather staff becomes a useless shape, and she cannot fight in a body that no longer has the right edges. [[brook|Brook]] pretends to change sides, flatters her into restoring his sword, and cuts her down, which undoes all of it at once. When she comes back at them as a painting of herself, Nami knocks her out of the air with the ship’s own cannon.',
        },
      },
    },
    TAKEN_BY_THE_ARMY,
    PRISONER_LIBRARY,
    {
      episode: 865,
      chapter: 890,
      value: {
        title: { it: 'Servi me, o muori', en: 'Serve me, or die' },
        body: {
          it: '[[charlotte-linlin|Big Mom]] sta facendo a pezzi la Sunny in cerca della torta quando [[jinbe|Jinbe]] la scaraventa giù dalla nave, e [[zeus|Zeus]] la salva. [[brook|Brook]] taglia Zeus in due, e Nami lancia le sue nubi temporalesche tra le due metà: Zeus scarica tutti i suoi fulmini in una volta, addosso a Big Mom. Catturato Zeus, Nami gli dà un’unica scelta: servirla o morire. Ma Big Mom è ancora in aria, e in groppa a [[prometheus|Prometheus]] continua a inseguire la Sunny.',
          en: '[[charlotte-linlin|Big Mom]] is hacking at the Sunny in search of the cake when [[jinbe|Jinbe]] knocks her off the ship, and [[zeus|Zeus]] catches her. [[brook|Brook]] cuts Zeus in two, and Nami sends her thunderclouds between the halves: Zeus lets loose all his lightning at once, straight into Big Mom. With Zeus captured, Nami gives him a choice: serve her or die. But Big Mom is still in the air, and on [[prometheus|Prometheus]]’s back she keeps chasing the Sunny.',
        },
      },
    },
    CAUGHT_BY_HOMIES,
    FREE_OF_THE_HOMIES,
    {
      episode: 1038,
      chapter: 1016,
      value: {
        title: { it: 'Zeus nel bastone', en: 'Zeus in the staff' },
        body: {
          it: 'Quando [[ulti|Ulti]] colpisce in faccia [[tama|O-Tama]], Nami le scaglia contro il suo fulmine; poi un raggio di [[charlotte-linlin|Big Mom]] mette a terra Ulti. [[zeus|Zeus]], la nuvola che Big Mom ha appena sostituito, chiede perdono a Nami e viene respinto, poi si getta contro Big Mom per rimediare. Mentre la sua anima viene strappata via, Nami gli lancia qualche nuvola temporalesca per dargli forza, e lui finisce nel suo bastone del tempo invece di essere divorato. Quando Ulti torna e afferra O-Tama, [[usopp|Usop]] libera la bambina, Nami chiama il fulmine e Zeus lo guida su Ulti mentre lei schiva, mettendola fuori combattimento.',
          en: 'When [[ulti|Ulti]] strikes [[tama|Tama]] in the face, Nami turns her lightning on her; then a beam from [[charlotte-linlin|Big Mom]] drops Ulti. [[zeus|Zeus]], the cloud Big Mom has just replaced, begs Nami’s forgiveness and is refused, then throws himself at Big Mom to make amends. As his soul is torn out, Nami throws him a few thunderclouds to power him up, and he ends up inside her weather staff instead of being eaten. When Ulti comes back and seizes Tama, [[usopp|Usopp]] pulls the girl free, Nami calls down the lightning, and Zeus steers it into Ulti as she dodges, knocking her out.',
        },
      },
    },
  ],
  'koby': [
    {
      episode: 1,
      value: {
        event: 'a-boy-in-a-barrel',
        title: {
          it: 'Il mozzo che non è mai scappato',
          en: 'The chore boy who never ran',
        },
        body: {
          it: 'Kobi lava il ponte della nave di [[alvida|Alvida]], troppo spaventato da lei per scappare. Da una botte che Kobi ha trovato esce un ragazzo affamato e sorridente. Il ragazzo, [[monkey-d-luffy|Rufy]], gli chiede cosa vorrebbe davvero fare della sua vita; per una volta lo dice ad alta voce, la giacca della Marina, non i pavimenti lavati. Alvida irrompe agitando la mazza, e il braccio di Rufy si allunga come gomma e la stende con un solo pugno. Kobi, ancora tremante, ha appena visto la sua capitana sconfitta, e comincia a credere di poter essere libero.',
          en: 'Koby scrubs the deck of [[alvida|Alvida]]’s ship, too afraid of her to run. Out of a barrel Koby has found climbs a hungry, grinning boy. The boy, [[monkey-d-luffy|Luffy]], asks what Koby really wants from his life; for once he says it aloud, a Marine’s coat, not scrubbed floors. Alvida storms in swinging her club, and Luffy’s arm stretches like rubber, knocking her out with one punch. Koby has just seen his captain beaten and, still shaking, starts to believe he might be free.',
        },
      },
    },
    {
      episode: 3,
      value: {
        title: {
          it: 'I suoi primi due amici salpano',
          en: 'His first two friends sail away',
        },
        body: {
          it: '[[helmeppo|Hermeppo]] punta una pistola su Kobi per fermare la carica di [[monkey-d-luffy|Rufy]], ma Rufy lo scaraventa via mentre [[roronoa-zoro|Zoro]] abbatte [[morgan|Morgan]]. La guarnigione arresta il proprio capitano. Quella sera, a cena gratis da [[rika|Rica]], Kobi chiama Rufy e Zoro i suoi primi veri amici, proprio mentre i marine arrivano a mandare via i pirati. Interrogato se sta con loro, Kobi si spaventa, lo nega, e tira un pugno a Rufy; solo dopo capisce che Rufy ha perso apposta, perché lui potesse essere accettato come recluta. Mentre i pirati salpano, Kobi li saluta, e tutta la guarnigione, stupita, saluta insieme a lui.',
          en: '[[helmeppo|Helmeppo]] holds a pistol on Koby to stop [[monkey-d-luffy|Luffy]]’s charge, but Luffy knocks him aside while [[roronoa-zoro|Zoro]] cuts down [[morgan|Morgan]]. The garrison arrests its own captain. That evening, over free food at [[rika|Rika]]’s, Koby calls Luffy and Zoro his first real friends, just before Marines arrive to send the pirates away. Asked if he belongs with them, Koby panics, denies it, and punches Luffy; only after does he understand Luffy threw the fight on purpose, so Koby could be accepted as a recruit. As the pirates sail off, Koby salutes them, and the whole garrison, astonished, salutes alongside him.',
        },
      },
    },
    // The cover story of chapters 83–119 tells it; the trip to headquarters
    // is the cover of chapter 113, adapted in episode 68.
    {
      episode: 68,
      chapter: 113,
      value: {
        title: { it: 'Presi sotto la sua ala', en: 'Taken under his wing' },
        body: {
          it: 'Ora mozzi al 153° Distaccamento di Sheltz Town, Kobi e [[helmeppo|Hermeppo]] sbrigano le faccende nella base dove comandava [[morgan|Morgan]], poi salgono sulla nave che deve consegnarlo al processo. Morgan ferisce il viceammiraglio venuto a prenderlo in custodia, prende Hermeppo in ostaggio e fugge su una piccola barca. Kobi non lascia che i marine sparino sul suo amico, e in mare aperto Hermeppo si ribella al padre. Quando Hermeppo è di nuovo a bordo della nave della Marina, i due attendono la decisione del viceammiraglio, che li porta con sé al Quartier Generale della Marina.',
          en: 'Now chore boys at Shells Town’s 153rd Branch, Koby and [[helmeppo|Helmeppo]] do the chores in the base where [[morgan|Morgan]] once ruled, then sail on the ship that is to hand him over for trial. Morgan slashes the vice admiral who comes to take him into custody, seizes Helmeppo as a hostage and escapes in a small boat. Koby will not let the Marines fire on his friend, and out at sea Helmeppo turns against his father. Once Helmeppo is back aboard the Marine ship, the two of them wait for the vice admiral’s word. He takes them with him to Marine Headquarters.',
        },
      },
    },
    {
      episode: 315,
      value: {
        title: {
          it: 'Un sogno da raggiungere insieme',
          en: 'A dream worth racing for',
        },
        body: {
          it: 'A Water 7, [[monkey-d-garp|Garp]] manda due allievi contro il pirata che sta distruggendo i suoi uomini; Kobi ed [[helmeppo|Hermeppo]] si lanciano all’attacco e vengono atterrati in pochi secondi. Il pirata è [[roronoa-zoro|Zoro]], e dietro di lui c’è [[monkey-d-luffy|Rufy]], il primo amico di Kobi, cresciuto più alto e più strano di come lo ricordava. Prima che Garp lo riporti all’addestramento, Kobi gli dice il proprio sogno: incontrarlo di nuovo nel Nuovo Mondo, lui ammiraglio e Rufy Re dei Pirati, per scoprire chi dei due ce l’ha fatta prima. Rufy accetta la sfida senza un’ombra di scherno, e gli dice di farsi trovare pronto.',
          en: 'At Water 7, [[monkey-d-garp|Garp]] sends two trainees against the pirate wrecking his soldiers; Koby and [[helmeppo|Hermeppo]] charge in and are flattened in seconds. The pirate is [[roronoa-zoro|Zoro]], and behind him stands [[monkey-d-luffy|Luffy]], Koby’s first friend, grown taller and stranger than he remembers. Before Garp drags them back to training, Koby tells him his own dream: to meet him again in the New World, Koby an admiral and Luffy the Pirate King, and see which of them gets there first. Luffy takes the challenge without a hint of mockery, and tells him to be ready.',
        },
      },
    },
    {
      episode: 488,
      value: {
        title: {
          it: 'Uno sconosciuto dai capelli rossi',
          en: 'A stranger with red hair',
        },
        body: {
          it: 'Marineford è un massacro senza più scopo: [[portgas-d-ace|Ace]] e [[edward-newgate|Barbabianca]] sono morti, e i marine cadono per una guerra che nessuno può fermare. Il terrore di Kobi diventa parole prima che riesca a trattenerle, e grida di finirla, che ogni soldato che muore adesso muore per niente. [[sakazuki|Akainu]] alza un pugno per zittirlo per sempre, e Kobi si prepara al colpo senza rimpianti. Il colpo non arriva mai: [[shanks|uno sconosciuto dai lunghi capelli rossi]] ferma il pugno con la spada, dicendo a Kobi che quei secondi di coraggio hanno cambiato il destino del mondo. Poi le gambe di Kobi cedono, il campo di battaglia si spegne intorno a lui.',
          en: 'Marineford is a slaughter with no purpose left: [[portgas-d-ace|Ace]] and [[edward-newgate|Whitebeard]] are dead, and Marines keep falling for a war nobody can stop. Koby’s terror breaks into words before he can hold them back, and he screams at both sides to end it, that every soldier dying now dies for nothing. [[sakazuki|Akainu]] raises a fist to silence him for good, and Koby braces for it with no regrets left. The blow never lands: [[shanks|a stranger with flowing red hair]] stops the fist cold with his sword, telling Koby those seconds of courage just changed the world’s fate. Then Koby’s legs give out, the battlefield going dark around him.',
        },
      },
    },
    {
      episode: 879,
      chapter: 903,
      value: {
        title: {
          it: 'Il giornale di Rebecca',
          en: 'The newspaper from Rebecca',
        },
        body: {
          it: 'Mentre scorta le navi di Dressrosa e di Prodence verso la Reverie, Kobi devia un siluro lanciato da un sottomarino pirata, e [[helmeppo|Hermeppo]] mette fuori combattimento i pirati. I reali lo ringraziano, e lui insiste di non aver fatto niente di speciale. Poi vede la faccia di [[monkey-d-luffy|Rufy]] sul giornale che [[rebecca|Rebecca]] tiene in mano. Lei glielo passa, e lui si commuove leggendo quello che Rufy ha fatto. Quando Rebecca gli chiede di lui e Rufy, Kobi prova a nascondere quanto lo ammira, e lei capisce subito come stanno le cose.',
          en: 'Escorting the ships of Dressrosa and Prodence to the Reverie, Koby turns aside a torpedo fired from a pirate submarine, while [[helmeppo|Helmeppo]] puts the pirates out of action. The royals thank him, and he insists he did nothing special. Then he sees [[monkey-d-luffy|Luffy]]’s face on the newspaper [[rebecca|Rebecca]] is holding. She hands it to him, and he is moved as he reads what Luffy has done. When Rebecca asks about him and Luffy, Koby tries to hide how much he admires him, and she sees straight through him.',
        },
      },
    },
    {
      episode: 1122,
      chapter: 1088,
      value: {
        title: { it: 'Honesty Impact', en: 'Honesty Impact' },
        body: {
          it: 'Rinchiuso in una cella a Hachinosu come ostaggio di [[marshall-d-teach|Teach]], Kobi è disgustato all’idea che la sua vita debba comprare legittimità ai pirati, certo che la Marina non pagherà mai. [[perona|Perona]] gli passa le chiavi in cambio della liberazione di [[gecko-moria|Moria]], e Kobi spalanca ogni cella, guidando una fuga attraverso l’isola, attirando su di sé il fuoco pirata. [[monkey-d-garp|Garp]] e lo SWORD piombano per tirarli fuori, ma mentre l’ultima nave si carica, [[avalo-pizarro|Pizarro]] alza una mano strappata all’isola, grande abbastanza da schiacciarla. Kobi riversa il suo Haki dell’Armatura in un solo pugno, Honesty Impact, frantumando il pugno prima di issarsi a bordo, scoprendo che Garp è rimasto indietro di proposito.',
          en: 'Locked in a cell on Hachinosu as [[marshall-d-teach|Teach]]’s hostage, Koby is disgusted his life is meant to buy the pirates legitimacy, certain the Marines will never pay that price. [[perona|Perona]] slips him the keys for freeing [[gecko-moria|Moria]], and Koby throws open every cell, leading a breakout across the island, drawing pirate fire onto himself. [[monkey-d-garp|Garp]] and SWORD storm in to pull them out, but as the last ship loads, [[avalo-pizarro|Pizarro]] raises a hand torn from the island, big enough to crush it whole. Koby drives Armament Haki into one punch, Honesty Impact, shattering the fist before hauling himself aboard, only to learn Garp stayed behind on purpose.',
        },
      },
    },
  ],
  'buggy': [
    {
      episode: 5,
      value: {
        title: {
          it: 'Una gabbia per il ragazzo di gomma',
          en: 'A cage for the rubber boy',
        },
        body: {
          it: 'Il capitano pagliaccio ha passato la notte a dare la caccia alla ladra che gli ha rubato la mappa della Rotta Maggiore. Quando [[nami|Nami]] si presenta e gliela restituisce insieme al resto del tesoro, offrendogli [[monkey-d-luffy|Rufy]] legato come prova di voler tornare nella sua ciurma, lui le crede sulla parola. Poi lo rinchiude in una gabbia di ferro e prepara una Buggy Ball puntata dritta su di lui. Ordina a Nami di accendere la miccia; lei si rifiuta, e si ustiona le mani spegnendola a mani nude. Buggy scatena i suoi uomini contro di lei, certo che in quella piazza nessuno osi alzare una lama contro un capitano pirata.',
          en: 'The clown captain has spent the night hunting the thief who stole his Grand Line map. When [[nami|Nami]] turns up and hands it back along with the rest of his treasure, offering [[monkey-d-luffy|Luffy]], bound, as proof she wants back in his crew, he believes her and takes her at her word. Then he locks Luffy in an iron cage and loads a Buggy Ball aimed straight at him. He orders Nami to light the fuse; she refuses, and burns her own hands snuffing it out bare-fingered. Buggy sets his men on her, certain that in this square no one dares raise a blade against a pirate captain.',
        },
      },
    },
    {
      episode: 8,
      chapter: 20,
      value: {
        title: {
          it: 'Sparato fuori dal Villaggio di Orange',
          en: 'Blown out of Orange Town',
        },
        body: {
          it: 'Bagy racconta tutto pur di guadagnare tempo: da ragazzo era apprendista sulla stessa nave pirata di [[shanks|Shanks]], e lì trovò una mappa del tesoro durante un abbordaggio e la tenne segreta, pronto a lasciare la ciurma da ricco. Per nascondere il vero Bara Bara no Mi rubato alla nave lo ingoiò per sbaglio quando Shanks lo sorprese all’improvviso, perdendo così sia la mappa, volata in mare, sia la capacità di nuotare per andarla a recuperare. Ora vuole solo il suo forziere indietro. Si scaglia a pezzi sparsi contro [[nami|Nami]], ma [[monkey-d-luffy|Rufy]] lo abbatte, Nami gli lega le membra con una corda, e un solo Gomu Gomu no Bazooka scaraventa quel che resta di lui fuori dal Villaggio di Orange.',
          en: 'Buggy tells the whole story just to buy time: as a boy he and [[shanks|Shanks]] were apprentices on the same pirate ship, where he found a treasure map during a raid and kept it secret, planning to leave the crew rich. To hide the real Bara Bara no Mi he’d stolen from the ship, he swallowed it by accident when Shanks caught him off guard, losing both the map, blown into the sea, and the ability to swim after it. Now he only wants his chest of loot back. He scatters himself in pieces at [[nami|Nami]], but [[monkey-d-luffy|Luffy]] strikes him down, Nami binds his limbs with rope, and one Gomu Gomu no Bazooka sends what’s left of him flying out of Orange Town.',
        },
      },
    },
    {
      episode: 52,
      chapter: 100,
      value: {
        event: 'lightning-on-the-scaffold',
        title: {
          it: 'Il fulmine sul palco delle esecuzioni',
          en: 'Lightning on the execution platform',
        },
        body: {
          it: '[[monkey-d-luffy|Rufy]] sale di sua iniziativa sullo stesso palco dove [[gold-roger|Gold Roger]] fu giustiziato ventidue anni prima, e una guardia lo intima a scendere. Bagy arriva poco dopo, deciso a finire quello che le sue Buggy Ball non sono riuscite a fare al Villaggio di Orange: i ceppi di [[cabaji|Kabaji]] lo inchiodano al patibolo, la folla trattiene il fiato, e Bagy alza la spada per decapitarlo davanti a tutta la città. Nell’istante in cui la lama scende, un fulmine si abbatte sul palco: Bagy viene sbalzato all’indietro, bruciacchiato e stordito, mentre Rufy resta miracolosamente illeso e la folla grida al miracolo.',
          en: '[[monkey-d-luffy|Luffy]] climbs onto the very platform where [[gold-roger|Gold Roger]] was executed twenty-two years earlier on his own, and a guard orders him down. Buggy arrives soon after, determined to finish what his Buggy Balls couldn’t at Orange Town: [[cabaji|Cabaji]]’s stocks pin him to the scaffold, the crowd holds its breath, and Buggy raises his blade to behead him in front of the whole town. In the instant the sword falls, lightning crashes down onto the platform: Buggy is thrown backward, scorched and stunned, while Luffy stands miraculously untouched and the crowd screams that it’s a miracle.',
        },
      },
    },
    {
      episode: 425,
      chapter: 528,
      value: {
        title: { it: 'Ritrovarsi all’inferno', en: 'A reunion in hell' },
        body: {
          it: 'Nel penitenziario sottomarino più sorvegliato del mondo, mentre cerca di scappare dal Livello 1 di Impel Down, Bagy si imbatte per caso in [[monkey-d-luffy|Rufy]], infiltrato in incognito per salvare [[portgas-d-ace|Ace]]. La sorpresa di Bagy lo smaschera davanti alle guardie, e i due finiscono per allearsi loro malgrado. Bagy racconta di essere finito qui inseguendo il tesoro del [[john|Capitano John]], catturato dalla Marina prima di trovarlo. Al Livello 2 apre le celle dei prigionieri e usa la sua Bara Bara no Mi per farsi strada, sempre più convinto che con Rufy accanto almeno non morirà da solo.',
          en: 'Inside the world’s most heavily guarded underwater prison, while trying to escape Level 1 of Impel Down, Buggy stumbles into [[monkey-d-luffy|Luffy]], who has snuck in undercover to save [[portgas-d-ace|Ace]]. Buggy’s own surprise blows Luffy’s cover in front of the guards, and the two end up allies whether they like it or not. Buggy explains he ended up here chasing [[john|Captain John]]’s treasure, caught by the Marines before he ever found it. On Level 2 he unlocks the prisoners’ cells and uses his Bara Bara no Mi to clear a path, increasingly sure that with Luffy beside him, at least, he won’t die alone.',
        },
      },
    },
    {
      episode: 489,
      value: {
        title: {
          it: 'Un cappello di paglia e una bugia',
          en: 'A straw hat and a lie',
        },
        body: {
          it: 'Bagy fugge da Marineford col fiato corto quando si ritrova davanti [[shanks|Shanks]], l’ultima persona che vorrebbe vedere. Shanks gli lancia il proprio cappello di paglia e gli ordina di consegnarlo a [[monkey-d-luffy|Rufy]]; Bagy urla che non vuole più favori da lui, finché Shanks non gli promette in cambio una mappa del tesoro. Solo dopo aver corso a infilare il cappello nella mano di un sommergibile in immersione, mentre l’acqua si richiude sopra Rufy, Bagy scopre che la mappa era solo un modo per farlo muovere: non esiste alcun tesoro.',
          en: 'Buggy is running for his life off Marineford when he finds himself face to face with [[shanks|Shanks]], the last person he wants to see. Shanks throws him his own straw hat and orders him to get it to [[monkey-d-luffy|Luffy]]; Buggy screams that he wants no more favors from him, until Shanks dangles a treasure map in trade. Only after he’s sprinted the hat into the hand of a submarine sliding underwater, the sea closing over Luffy, does Buggy realize the map was only ever a trick to get him moving: there is no treasure.',
        },
      },
    },
    {
      episode: 1086,
      value: {
        event: 'the-wrong-name-on-the-door',
        title: {
          it: 'Il nome sbagliato sulla porta',
          en: 'The wrong name on the door',
        },
        body: {
          it: 'I volantini che i suoi sottoposti hanno stampato per la Cross Guild mettono la faccia di Bagy al centro, più grande di quella di [[crocodile|Crocodile]] e di [[dracule-mihawk|Mihawk]], come se fosse lui il capo e loro i suoi scagnozzi. I due arrivano sulla sua isola pronti a ucciderlo per l’umiliazione, ma Mihawk, che non ha alcuna voglia di diventare lui stesso un Imperatore, ci ripensa: lasciare che sia Bagy ad attirarsi addosso tutta l’attenzione della Marina non è poi una cattiva idea. Nasce così la Cross Guild, con Bagy figura di facciata e i due veri fondatori ridotti a suoi ufficiali.',
          en: 'The flyers his underlings printed for Cross Guild put Buggy’s face at the center, bigger than [[crocodile|Crocodile]]’s or [[dracule-mihawk|Mihawk]]’s, as if he were the boss and they were his lackeys. The two arrive on his island ready to kill him over the humiliation, but Mihawk, who has no wish to become an Emperor himself, reconsiders: letting Buggy draw all the Marines’ attention instead isn’t such a bad idea after all. Cross Guild is born from it, with Buggy as its figurehead and its two real founders reduced to his officers.',
        },
      },
    },
  ],
  'dracule-mihawk': [
    {
      episode: 24,
      value: {
        event: 'defeat-at-the-baratie',
        title: {
          it: 'Un coltellino contro tre spade',
          en: 'A knife against three swords',
        },
        body: {
          it: 'Mihawk affonda la nave ammiraglia di [[don-krieg|Creek]] per puro divertimento, e la sua barca a forma di bara è appena accostata al Baratie quando uno spadaccino sconosciuto lo sfida sul ponte. Giudica lo scontro troppo sbilanciato ed estrae solo un coltellino grande come un tagliacarte, che ferma le tre spade di [[roronoa-zoro|Zoro]] e gli apre il petto. Zoro non arretra. Colpito, Mihawk pronuncia il suo nome, sguaina Yoru e con un solo colpo gli spezza due lame. Zoro si volta e offre il petto piuttosto che la schiena. Mihawk lo colpisce, attento a lasciarlo vivo, e gli dice di diventare forte abbastanza da superarlo un giorno.',
          en: 'Mihawk sinks [[don-krieg|Krieg]]’s flagship for amusement, and his coffin-shaped boat is barely alongside the Baratie before an unknown swordsman challenges him on the deck. He judges the match too lopsided for real steel and draws only a knife the size of a letter opener, stopping all three of [[roronoa-zoro|Zoro]]’s swords before it opens his chest. Zoro will not step back. Impressed, Mihawk speaks his name, draws Yoru, and shatters two of his blades in one stroke. Zoro turns and offers his chest rather than his back. Mihawk cuts him down, careful to leave him breathing, and tells him to grow strong enough to surpass him one day.',
        },
      },
    },
    {
      episode: 45,
      chapter: 96,
      value: {
        event: 'a-toast-for-the-boy-in-the-hat',
        title: {
          it: 'La notizia portata da Mihawk',
          en: 'The news Mihawk brings',
        },
        body: {
          it: 'Mihawk rintraccia [[shanks|Shanks]] su un’isola remota, e il suo arrivo basta a zittire i marinai più giovani dei Capelli Rossi. È venuto solo per consegnare un manifesto: trenta milioni di berry, il più alto dell’East Blue, per un ragazzo con un cappello di paglia. Shanks guarda il volto e Mihawk conferma ciò che già sospettava: è lo stesso bambino per cui Shanks ha perso il braccio sinistro. Shanks ride, felice, e non lascia passare la notizia senza un brindisi. Trascina Mihawk tra i barili della sua ciurma, e per una volta lo lascia riempirgli la coppa.',
          en: 'Mihawk tracks [[shanks|Shanks]] down to a remote island, and his arrival alone is enough to startle the lower-ranked Red Hair Pirates into silence. He has come only to deliver a wanted poster: thirty million berries, East Blue’s highest, for a boy in a straw hat. Shanks studies the face and Mihawk confirms what he already suspects, that this is the same village boy for whom Shanks gave up his left arm. Shanks laughs, delighted, and will not let the news pass without a drink. He pulls Mihawk down among his crew’s barrels and bottles, and for once he lets himself be poured a cup.',
        },
      },
    },
    {
      episode: 151,
      chapter: 234,
      value: {
        title: { it: 'Solo per curiosità', en: 'Only out of curiosity' },
        body: {
          it: 'A Mary Geoise, Mihawk si presenta a una convocazione dei Corsari che non gli interessa affatto, curioso solo dei pirati che hanno battuto [[crocodile|Crocodile]]. Trova [[donquixote-doflamingo|Do Flamingo]] già intento a divertirsi, due marine che si colpiscono a vicenda con le mani che si muovono da sole, finché non gli viene detto di smettere. Do Flamingo si scrolla di dosso la cosa: è venuto solo per noia. Mihawk dice a Sengoku di essere venuto solo a guardare. Prima che il summit trovi un sostituto, un tizio allampanato con scarpette a punta irrompe senza invito: Lafitte, che propone il suo capitano, uno sconosciuto di nome Marshall D. Teach, per il seggio vuoto.',
          en: 'At Mary Geoise, Mihawk arrives to a Warlord summons he cares nothing about, curious only about the pirates who beat [[crocodile|Crocodile]]. He finds [[donquixote-doflamingo|Doflamingo]] already amusing himself, two marines trading blows neither chose, their hands moving by themselves, until he is told to stop. Doflamingo shrugs that boredom brought him. Mihawk tells Sengoku plainly that he only came to look. Before the meeting can settle on a replacement, a lanky stranger in tap shoes barges in uninvited: Laffitte, offering his own captain, a nobody named Marshall D. Teach, for the empty seat.',
        },
      },
    },
    {
      episode: 463,
      value: {
        title: {
          it: 'Il fendente più forte del mondo',
          en: 'The strongest slash in the world',
        },
        body: {
          it: 'Quando [[kuzan|Aokiji]] congela lo tsunami che [[edward-newgate|Barbabianca]] ha scagliato sulla baia, Mihawk è il primo Corsaro a muoversi, mosso solo dal desiderio di misurarsi con l’uomo più forte del mondo prima di chiunque altro. Sguaina Yoru e colpisce una sola volta, e il fendente attraversa l’intera distanza gelata come un muro d’aria compressa diretto dritto al petto di Barbabianca. [[jozu|Jozu]] gli si mette in mezzo, trasforma il proprio braccio in diamante, e il colpo si ferma contro di lui. Mihawk osserva la parata senza rabbia né sorpresa, solo interesse, prendendo nota di quanta della sua forza un solo comandante sia riuscito ad assorbire.',
          en: 'Once [[kuzan|Aokiji]] freezes the tsunami [[edward-newgate|Whitebeard]] sent across the bay, Mihawk is the first Warlord to move, wanting only to measure himself against the world’s strongest man before anyone else gets the chance. He draws Yoru and cuts once, and the slash crosses the whole frozen distance as a wall of compressed air aimed straight at Whitebeard’s chest. [[jozu|Jozu]] steps into its path, turns his own arm to diamond, and the blow stops dead against him. Mihawk studies the block without anger or surprise, only interest, filing away exactly how much of his strength one commander alone could absorb.',
        },
      },
    },
    {
      episode: 515,
      value: {
        event: 'on-his-knees-before-mihawk',
        title: {
          it: 'Uno studente in ginocchio',
          en: 'A student on his knees',
        },
        body: {
          it: '[[roronoa-zoro|Zoro]] torna trascinandosi al castello, ancora bendato per gli scontri con gli uomini scimmia, si getta in ginocchio sul pavimento e chiede a Mihawk di allenarlo. Mihawk non ne è commosso, ma disgustato: un uomo che non è riuscito a battere le bestie fuori dalle mura non ha alcun diritto di chiedere lezioni al più grande spadaccino del mondo, e glielo dice chiaro. Zoro risponde, secco, che le ha battute tutte. La cosa lo blocca sul serio. Lo osserva un istante, poi scoppia a ridere per la sfacciataggine della richiesta e accetta, a una condizione: [[perona|Perona]] lo curerà prima, perché un allievo che non regge in piedi non serve a niente da insegnare.',
          en: '[[roronoa-zoro|Zoro]] drags himself back into the castle still bandaged from the humandrills, drops to his knees on the floor, and asks Mihawk to train him. Mihawk is disgusted rather than moved: a man who could not even beat the animals outside has no business asking to learn from the world’s greatest swordsman, and he says so. Zoro answers flatly that he beat every one of them. That stops Mihawk cold. He studies the boy a moment, starts laughing at the sheer nerve of the request, and agrees, on one condition: [[perona|Perona]] patches him up first, because a student who cannot stand is worth nothing to teach.',
        },
      },
    },
    {
      episode: 1086,
      value: {
        title: {
          it: 'Kuraigana non è più casa',
          en: 'Kuraigana is no longer home',
        },
        body: {
          it: 'Quando la Levely scioglie il sistema dei Corsari, Mihawk perde il perdono che gli garantiva il castello su Kuraigana in pace: da un giorno all’altro torna un pirata ricercato. [[crocodile|Crocodile]] gli propone una società per finanziare la loro nuova impresa, e insieme affondano le navi della Marina che assediano il nascondiglio di [[buggy|Buggy]] su Karai Bari Island, riscuotendo nello stesso gesto un debito che Buggy non può pagare se non a parole. Mesi dopo, quando i manifesti stampati dai suoi stessi uomini lo fanno dichiarare Imperatore al posto loro, Mihawk decide che lasciargli il titolo non gli costa nulla: non ha mai voluto esserlo lui stesso.',
          en: 'When the Levely dissolves the Warlord system, Mihawk loses the pardon that let him keep his castle on Kuraigana in peace: overnight he is a wanted pirate again. [[crocodile|Crocodile]] proposes a partnership to fund their new venture, and together they sink the Marine ships blockading [[buggy|Buggy]]’s hideout on Karai Bari Island, collecting in the same stroke a debt Buggy can only repay in service. Months later, when flyers his own men printed declare him Emperor in their place, Mihawk decides handing him the title costs nothing: he never wanted to be one himself.',
        },
      },
    },
  ],
  'smoker': [
    {
      episode: 49,
      value: {
        title: { it: 'Due sigari insieme', en: 'Two cigars at once' },
        body: {
          it: 'Nessun pirata è mai sfuggito a Rogue Town, la città dove [[gold-roger|Gold Roger]] è nato ed è stato giustiziato, non sotto la sorveglianza di Smoker. Sale sul vecchio patibolo con due sigari già accesi, uno per lato della bocca, e solo allora riconosce nel ragazzo dal cappello di paglia, indicato da lui stesso verso la piattaforma un’ora prima, proprio il pirata che sta cacciando. Il Gom Gom Pistol di [[monkey-d-luffy|Rufy]] è troppo lento per arrivare a segno, e Smoker lo atterra a pugni. Il colpo successivo di Rufy va storto e lo scaraventa lontano, oltre i tetti della città. Smoker non lo insegue: sa già dove, nella sua città, il ragazzo sta andando.',
          en: 'No pirate has ever slipped free of Loguetown, the town where [[gold-roger|Gold Roger]] was born and executed, not on Smoker’s watch. He climbs to the old scaffold with two cigars already lit, one clamped into each side of his jaw, and only then places the straw-hatted boy he pointed toward the platform himself an hour earlier as the very pirate he has been hunting. [[monkey-d-luffy|Luffy]]’s Gum-Gum Pistol is too slow to land, and Smoker beats him down with his fists. Luffy’s next attack goes wrong and sends him hurtling away, clean over the rooftops. Smoker does not give chase. He already knows exactly where in his own town the boy is headed.',
        },
      },
    },
    {
      episode: 53,
      chapter: 100,
      value: {
        title: { it: 'Un vento senza nome', en: 'A wind with no name' },
        body: {
          it: 'Sulla strada sopra il porto, Smoker angola [[monkey-d-luffy|Rufy]] per l’ultima volta, niente folla in cui sparire, nessun tetto su cui rimbalzare. Manca un solo colpo alla fine quando uno sconosciuto con un lungo cappotto si trova semplicemente lì, tra i due, senza fare nulla a cui un pugno o una spada possano rispondere. Una raffica di vento senza origine visibile lo scaraventa a terra sulla schiena, abbastanza forte da strappargli via il fumo dai polmoni. Quando si rialza, Rufy sta già correndo verso il mare, e lo sconosciuto si è già voltato, senza fretta, come se nulla di tutto questo gli fosse costato niente.',
          en: 'On the road above the harbor, Smoker corners [[monkey-d-luffy|Luffy]] for good this time, no crowd to hide in, no rooftop left to bounce off. He is one strike from finishing it when a stranger in a long coat is simply there, between them, doing nothing a fist or sword could answer. A gust of wind with no visible source throws Smoker flat on his back, hard enough to drive the smoke clean out of his lungs. By the time he is upright again, Luffy is running for the sea, and the stranger has already turned away, unhurried, as if none of it had cost him anything at all.',
        },
      },
    },
    {
      episode: 106,
      chapter: 169,
      value: {
        event: 'the-vip-room-is-a-trap',
        title: {
          it: 'In gabbia con i pirati',
          en: 'In the cage with the pirates',
        },
        body: {
          it: 'Smoker insegue [[monkey-d-luffy|Rufy]] nel casinò di [[crocodile|Crocodile]] e segue i pirati fino a una sala VIP. È una trappola, e cade nella gabbia insieme a loro. Le sbarre le conosce: agalmatolite, il mare in forma solida, che toglie le forze a chi ha mangiato un frutto del diavolo come il mare stesso. Le prigioni della Marina sono fatte di questa pietra, e anche la punta della sua jitte. Crocodile li saluta tutti da fuori: il capitano della Marina è suo prigioniero quanto i pirati.',
          en: 'Smoker chases [[monkey-d-luffy|Luffy]] into [[crocodile|Crocodile]]’s casino and follows the pirates to a VIP room. It is a trap, and he falls into the cage with them. He knows the bars: seastone, the sea in solid form, which drains a devil fruit eater like the sea itself. The Marines build their prisons from it, and the tip of his own jitte is made of it too. Crocodile greets them all from outside: the Marine captain is as much his prisoner as the pirates.',
        },
      },
    },
    {
      episode: 109,
      chapter: 176,
      value: {
        title: { it: 'Salvato da un pirata', en: 'Saved by a pirate' },
        body: {
          it: 'Quando [[crocodile|Crocodile]] allaga la stanza ed esce lasciando che l’acqua finisca il lavoro, Smoker è indifeso come ogni mangiatore di un frutto del diavolo: non sa nuotare. Le pareti cedono, e mentre i pirati nuotano verso la superficie, [[roronoa-zoro|Zoro]] lo porta fuori dall’acqua. Smoker gli chiede perché. È stato un ordine di [[monkey-d-luffy|Rufy]], risponde Zoro. Smoker per questa volta li lascia andare.',
          en: 'When [[crocodile|Crocodile]] floods the chamber and walks out to let the water finish the job, Smoker is as helpless in it as any devil fruit eater: he cannot swim. The walls give way, and while the pirates swim for the surface, [[roronoa-zoro|Zoro]] carries him out of the water. Smoker asks him why. It was an order from [[monkey-d-luffy|Luffy]], Zoro says. Smoker lets them go this once.',
        },
      },
    },
    {
      episode: 127,
      value: {
        title: { it: 'Una vittoria non sua', en: 'Not his victory' },
        body: {
          it: 'Il Quartier Generale della Marina chiama con la lumaca-telefono per congratularsi con l’ufficiale che ha abbattuto [[crocodile|Crocodile]]: Smoker, con una promozione in cambio, l’intera vicenda intestata solo a lui e a [[tashigi|Tashigi]]. È una menzogna costruita per seppellire la verità: che un pirata adolescente ha battuto due volte il membro della Flotta dei Sette, avvelenato e mezzo annegato, mentre la Marina è arrivata quasi sempre in ritardo. Smoker non ha mai chiesto che gli venisse affidata una vittoria che non era sua, e la promozione la vuole ancora meno. Dice al Governo Mondiale, con rabbia, esattamente cosa può farsene del suo grado.',
          en: 'Marine Headquarters calls down the responder snail to congratulate the officer who brought down [[crocodile|Crocodile]], meaning Smoker, meaning a promotion to match, the whole affair signed over to him and [[tashigi|Tashigi]] alone. It is a lie built to bury the truth: that a teenage pirate beat the Warlord twice, poisoned and half drowned, while the Marines mostly arrived late and stood at the edges. Smoker never asked to be handed a win that was not his, and he wants the promotion even less. He tells the World Government, angrily and without softening a word of it, exactly what they can do with their rank.',
        },
      },
    },
    {
      episode: 469,
      value: {
        title: { it: 'Il vento riceve un nome', en: 'The wind gets a name' },
        body: {
          it: 'A Marineford il fumo si chiude attorno a [[monkey-d-luffy|Rufy]] prima che possa schivare, la jitte di Smoker lo inchioda contro la pietra con una forza a cui il ragazzo non ha una vera risposta, finché [[boa-hancock|Hancock]] non gli spezza l’arma in mano piuttosto che lasciar arrivare il colpo. Smoker quasi non se ne accorge. L’annuncio di Sengoku risuona ancora su tutta la baia, che questo pirata, quello che anni prima era sfuggito alla sua città grazie soltanto a una raffica di vento di uno sconosciuto, è il figlio di [[monkey-d-dragon|Dragon]]. Inchiodandolo a terra adesso, Smoker capisce finalmente chi lo risparmiò quel pomeriggio sulla strada del porto, e perché.',
          en: 'At Marineford the smoke closes around [[monkey-d-luffy|Luffy]] before he can dodge, Smoker’s jitte driving him down into the stone with a strength the boy has no real answer for, until [[boa-hancock|Hancock]] shatters the weapon in his hand rather than let the blow land. Smoker barely notices. Sengoku’s announcement is still ringing across the whole bay, that this pirate, the one who slipped his city years ago on nothing but a stranger’s gust of wind, is the son of [[monkey-d-dragon|Dragon]]. Pinning him down now, Smoker finally understands exactly who spared him that afternoon on the harbor road, and exactly why.',
        },
      },
    },
    {
      episode: 587,
      value: {
        title: {
          it: 'Il suo cuore, nella mano di Law',
          en: 'His heart, in Law’s hand',
        },
        body: {
          it: 'Su Punk Hazard, [[trafalgar-law|Law]] ha la lama alzata su [[tashigi|Tashigi]], ferita e pronta a chiedergli di finirla, quando Smoker si mette in mezzo e prende su di sé lo scontro. Va peggio di quanto si aspetti. Law legge ogni affondo della jitte, fa sorgere una punta di pietra dal terreno nel momento sbagliato, e quando Smoker vacilla dopo il colpo, gli chiede con voce quasi annoiata perché non riesca a vedere certe cose dalla sua posizione, poi infila una mano nel suo petto e gli estrae il cuore intatto e ancora battente, all’aria aperta. Smoker crolla prima di riuscire anche solo a chiedergli come.',
          en: 'On Punk Hazard, [[trafalgar-law|Law]] has his blade raised over [[tashigi|Tashigi]], sliced open and begging to be finished, when Smoker steps between them and takes the fight instead. It goes worse than he expects. Law reads every jab of the jitte, raises a spike of stone from the ground at the exact wrong moment, and when Smoker staggers off it, asks in an almost bored voice why he can’t see a few things from where he’s standing, then reaches into his chest and lifts his heart clean out, whole and beating, into the open air. Smoker collapses before he can even ask how.',
        },
      },
    },
    PH_CAGE,
    OUT_OF_THE_CAGE,
  ],
  'monkey-d-dragon': [
    {
      episode: 314,
      value: {
        title: {
          it: 'Il nome che Garp non doveva dire',
          en: 'The name Garp wasn’t meant to say',
        },
        body: {
          it: 'Mentre i marine ricostruiscono il muro che ha appena sfondato, [[monkey-d-garp|Garp]] lascia scappare un nome che nessuno doveva sentire: il padre di Rufy è Dragon, il rivoluzionario più ricercato dal Governo Mondiale. Rufy non capisce: non sapeva nemmeno di avere un padre. Garp si rende conto solo allora che a Rogue Town l’uomo incappucciato che aveva scaraventato a terra Smoker con una sola raffica di vento non si era mai presentato. [[nico-robin|Robin]] spiega il resto alla ciurma sbigottita: Dragon guida l’Armata Rivoluzionaria, e pronunciare il suo nome basta a far tremare chiunque lo conosca.',
          en: 'As the Marines rebuild the wall he just knocked down, [[monkey-d-garp|Garp]] lets slip a name no one was meant to hear: Luffy’s father is Dragon, the revolutionary the World Government wants most. Luffy doesn’t understand — he didn’t even know he had a father. Only then does Garp realize that the hooded man who threw Smoker flat with a single gust of wind at Loguetown never gave his name. [[nico-robin|Robin]] explains the rest to the stunned crew: Dragon leads the Revolutionary Army, and just saying his name is enough to make anyone who knows it flinch.',
        },
      },
    },
    A_FRIEND_INSIDE_IMPEL_DOWN,
    {
      episode: 510,
      chapter: 593,
      value: {
        title: {
          it: 'Anche un rivoluzionario è umano',
          en: 'Even a revolutionary is human',
        },
        body: {
          it: 'Al quartier generale, Dragon chiama [[emporio-ivankov|Ivankov]] con il lumacofono, il giornale ancora aperto sul tavolo: la notizia che ha un figlio è ormai di dominio pubblico. Non sembra scosso; dice solo che forse, per una volta, farà bene ai suoi uomini sapere che anche lui è umano. Poi passa agli affari: con [[edward-newgate|Barbabianca]] morto a Marineford il mondo intero traballa, e serve riunire tutti i suoi capi prima che qualcuno ne approfitti. Ivankov gli chiede se ha letto cosa ha combinato [[monkey-d-luffy|Rufy]] a Marineford; anche lui è rimasto sorpreso.',
          en: 'At his headquarters, Dragon calls [[emporio-ivankov|Ivankov]] on the responder snail, the newspaper still open on the table: word that he has a son is public now. He doesn’t seem shaken; he only says that, for once, it might do his men good to see he is human too. Then he moves to business: with [[edward-newgate|Whitebeard]] dead at Marineford the whole world is reeling, and he needs all his leaders gathered before someone takes advantage. Ivankov asks if he read what [[monkey-d-luffy|Luffy]] pulled off at Marineford; he admits he was surprised himself.',
        },
      },
    },
    {
      episode: 737,
      value: {
        title: {
          it: 'Una mano fuori dall’acqua',
          en: 'A hand out of the water',
        },
        body: {
          it: 'Un ragazzo di dieci anni fugge verso il mare aperto su una barca da pesca rubata e incrocia per sbaglio la rotta della nave di un Nobile Mondiale, che apre il fuoco per l’affronto. Il secondo colpo disintegra lo scafo e manda il suo cappello a galleggiare solo tra i rottami. Il ragazzo affonda, ferito a un occhio e privo di sensi, quando una mano lo afferra e lo tira fuori dall’acqua: Dragon. Lo porta a bordo tra rivoluzionari in ansia per il suo ritardo; quando il ragazzo riapre gli occhi non ricorda nulla, nemmeno il proprio nome, che un oggetto tra le sue cose rivela essere [[sabo|Sabo]].',
          en: 'A ten-year-old boy flees toward the open sea on a stolen fishing boat and crosses the path of a World Noble’s ship by accident, who opens fire at the insult. The second shot tears the hull apart and sends his hat floating alone among the wreckage. The boy sinks, an eye badly hurt and already unconscious, when a hand closes around his and pulls him out of the water: Dragon. He carries him aboard past revolutionaries anxious over his delay; when the boy opens his eyes again he remembers nothing, not even his own name, which an object among his belongings reveals to be [[sabo|Sabo]].',
        },
      },
    },
    {
      episode: 1120,
      value: {
        event: 'that-name-beyond-the-empty-throne',
        title: {
          it: 'Quel nome oltre il Trono Vuoto',
          en: 'That name beyond the Empty Throne',
        },
        body: {
          it: 'Al ritorno di [[sabo|Sabo]] su Momoiro Island, Dragon lo ascolta in silenzio mentre racconta come ha visto il Regno di Lulusia svanire in un lampo, cancellato da un’arma che nessuno di loro conosceva. Poi arriva al punto che lo turba di più: oltre il Trono Vuoto, dentro Pangea Castle, ha incontrato una figura chiamata [[im|Im]]. Alla parola, [[emporio-ivankov|Ivankov]] si irrigidisce e sussurra che potrebbe trattarsi di uno dei Venti iniziali, vivo da secoli prima ancora del Governo Mondiale. Dragon non commenta: fissa il rapporto sul tavolo, mentre il nemico che pensava di conoscere da una vita intera prende improvvisamente un altro nome.',
          en: 'When [[sabo|Sabo]] returns to Momoiro Island, Dragon listens in silence as he describes watching the Lulusia Kingdom vanish in a flash, wiped out by a weapon none of them had ever heard of. Then Sabo reaches the part that unsettles him most: beyond the Empty Throne, inside Pangaea Castle, he met a figure called [[im|Im]]. At the word, [[emporio-ivankov|Ivankov]] stiffens and murmurs that it could be one of the original First Twenty, alive centuries before the World Government even existed. Dragon says nothing; he stares at the report on the table while the enemy he thought he had known his whole life suddenly takes on another name.',
        },
      },
    },
    {
      episode: 1131,
      value: {
        title: { it: 'I Cacciatori della Libertà', en: 'The Freedom Fighters' },
        body: {
          it: 'Ventidue anni prima, un marine che ha appena voltato le spalle alla propria uniforme guida, al fianco di [[emporio-ivankov|Ivankov]], un manipolo di ribelli contro il palazzo di un re che affama e schiavizza metà della sua stessa isola. Sfondano i cancelli e liberano gli schiavi in catene, tra cui un gigante imprigionato per essersi opposto a quella legge, chiamato [[bartholomew-kuma|Kuma]], e quando gli propongono di unirsi a loro per cambiare il mondo insieme, accetta. Da quella notte, i Cacciatori della Libertà smettono di essere una banda di disperati locali: diventano il primo nucleo di un esercito che vuole rovesciare governi, non solo re.',
          en: 'Twenty-two years earlier, a Marine who has just turned his back on his own uniform leads, alongside [[emporio-ivankov|Ivankov]], a handful of rebels against the palace of a king who starves and enslaves half his own island. They break down the gates and free the slaves in chains, among them a giant imprisoned for standing against that same law, a man named [[bartholomew-kuma|Kuma]], and when they ask him to join them in changing the world together, he accepts. From that night on, the Freedom Fighters stop being a local band of the desperate: they become the first core of an army that means to topple governments, not just kings.',
        },
      },
    },
  ],
  'rika': [
    {
      episode: 2,
      value: {
        title: {
          it: 'Polpette di riso con lo zucchero',
          en: 'Sweet rice balls',
        },
        body: {
          it: 'Una bambina si intrufola nella base della Marina di Sheltz Town e si avvicina al cacciatore di pirati legato nel cortile, con delle polpette di riso fatte da lei. [[roronoa-zoro|Zoro]] le dice di andarsene. [[helmeppo|Hermeppo]] ne prende una, la sputa perché lei ha messo lo zucchero al posto del sale, calpesta le altre nella terra e ordina a un marine di buttarla fuori. [[monkey-d-luffy|Rufy]] la prende al volo. Zoro mangia lo stesso il riso schiacciato. Lei spiega perché è legato lì: un lupo lasciato libero da Hermeppo l’aveva aggredita, e Zoro lo aveva fermato. Quando Rufy prende a pugni Hermeppo, lei esulta, finché sua madre non la trascina a casa.',
          en: 'A little girl slips into the Marine base at Shells Town and walks up to the pirate hunter tied in the yard, carrying rice balls she made herself. [[roronoa-zoro|Zoro]] tells her to go away. [[helmeppo|Helmeppo]] takes one, spits it out because she made them with sugar instead of salt, stamps the rest into the dirt and has a Marine throw her out. [[monkey-d-luffy|Luffy]] catches her. Zoro eats the trampled rice anyway. She explains why he is there: a wolf Helmeppo let loose went for her, and Zoro stopped it. When Luffy punches Helmeppo she cheers, until her mother drags her home.',
        },
      },
    },
    {
      episode: 3,
      value: {
        title: { it: 'Il pranzo della vittoria', en: 'The victory lunch' },
        body: {
          it: 'Con [[morgan|Morgan]] sconfitto e arrestato dai suoi stessi uomini, [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e [[koby|Kobi]] si siedono a mangiare nel locale della madre di Rica, e la bambina li guarda felice, dicendo a Rufy che aveva ragione a dirsi forte. Il nuovo comandante della base entra a ringraziarli e a chiedere ai due pirati di lasciare la città, promettendo in cambio di non segnalarli al quartier generale. Kobi resta per entrare nella Marina. Quando Rufy e Zoro prendono il mare, Rica e sua madre li salutano dal porto.',
          en: 'With [[morgan|Morgan]] beaten and arrested by his own men, [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and [[koby|Koby]] sit down to eat at the restaurant Rika’s mother keeps, and the girl watches them, delighted, telling Luffy he was right to say he was strong. The new commander of the base comes in to thank them and to ask the two pirates to leave town, promising in return not to report them to headquarters. Koby stays behind to join the Marines. When Luffy and Zoro put to sea, Rika and her mother wave them off from the harbour.',
        },
      },
    },
  ],
  'chouchou': [
    {
      episode: 6,
      chapter: 21,
      value: {
        event: 'the-last-box-of-dog-food',
        title: { it: 'L’ultimo pacco di cibo', en: 'The last box of dog food' },
        body: {
          it: '[[monkey-d-luffy|Rufy]], chiuso in una gabbia, stuzzica il cane davanti al negozio di cibo per animali e si fa mordere; quando [[nami|Nami]] gli lancia la chiave, Shushu la inghiotte. Il sindaco spiega che il cane fa la guardia al negozio da quando il suo padrone è morto. Poi arriva [[mohji|Moji]] in groppa a [[richie|Richi]], e Shushu morde anche lui. Il leone spezza la gabbia, scaraventa Rufy dentro una casa e si getta sul cibo del negozio; Shushu lo affronta con tutte le sue forze e perde, mentre il negozio va a fuoco. Rufy torna, batte il leone e il suo domatore, e posa davanti al cane l’unico pacco di cibo salvato dalle macerie. Shushu lo prende e se ne va.',
          en: '[[monkey-d-luffy|Luffy]], locked in a cage, pokes the dog outside the pet-food shop and gets bitten; when [[nami|Nami]] throws him the key, Chouchou swallows it. The mayor explains that the dog has guarded the shop since his master died. Then [[mohji|Mohji]] rides up on [[richie|Richie]], and Chouchou bites him too. The lion breaks the cage, swats Luffy through a house and goes for the food in the shop; Chouchou fights him with everything he has and loses, and the shop goes up in flames. Luffy comes back, beats the lion and his tamer, and sets down the one box of food saved from the ruins. Chouchou takes it and goes.',
        },
      },
    },
    {
      episode: 8,
      chapter: 21,
      value: {
        title: { it: 'Un cane in mezzo alla strada', en: 'A dog in the road' },
        body: {
          it: 'Quando la gente del Villaggio di Orange torna dalle campagne, trova il sindaco, [[boodle|Barboncino]], svenuto, i pirati sconfitti e tre sconosciuti in mezzo alle macerie; [[monkey-d-luffy|Rufy]] ammette tranquillo di essere stato lui a stendere il sindaco. La folla si rivolta contro di loro, e Rufy, [[roronoa-zoro|Zoro]] e [[nami|Nami]] scappano verso il porto. Shushu si pianta in mezzo alla strada e abbaia finché gli abitanti non si fermano, e i tre riescono a raggiungere il molo.',
          en: 'When the people of Orange Town come back from the outskirts, they find their mayor, [[boodle|Boodle]], knocked out cold, the pirates beaten and three strangers standing among the ruins; [[monkey-d-luffy|Luffy]] cheerfully admits that he knocked the mayor out. The crowd turns on them, and Luffy, [[roronoa-zoro|Zoro]] and [[nami|Nami]] run for the harbour. Chouchou plants himself in the road and barks until the townspeople stop, and the three get away to the pier.',
        },
      },
    },
  ],
  'richie': [
    {
      episode: 6,
      value: {
        event: 'the-last-box-of-dog-food',
        title: { it: 'La gabbia e il negozio', en: 'The cage and the shop' },
        body: {
          it: '[[mohji|Moji]] lo porta fino al negozio di animali dove [[monkey-d-luffy|Rufy]] è chiuso in una gabbia, e gli ordina di attaccare. Il balzo di Richi spacca la gabbia, liberando Rufy, e una zampata lo manda dentro una casa. Credendo il ragazzo morto, Moji gli permette di prendersi il cibo del negozio. [[chouchou|Shushu]] glielo contende e perde, e il negozio va a fuoco. Poi Rufy esce dalle macerie. Quando Moji gli lancia contro Richi, Rufy ferma il leone con un solo colpo, e poi si occupa del suo domatore.',
          en: '[[mohji|Mohji]] rides him up to the pet shop where [[monkey-d-luffy|Luffy]] sits locked in a cage, and orders him to attack. Richie’s pounce smashes the cage open, which sets Luffy free, and a swipe of his paw sends Luffy through a house. Thinking the boy dead, Mohji lets him have the shop’s food. [[chouchou|Chouchou]] fights him for it and loses, and the shop burns. Then Luffy walks back out of the rubble. When Mohji sends Richie at him, Luffy stops the lion with one blow, then deals with his tamer.',
        },
      },
    },
    {
      episode: 7,
      value: {
        title: { it: 'Uno scudo con la criniera', en: 'A shield with a mane' },
        body: {
          it: 'Quando [[buggy|Bagy]] spara una palla di Bagy contro [[monkey-d-luffy|Rufy]] e i suoi compagni, il corpo di gomma di Rufy assorbe il colpo e lo rimanda dritto contro i Pirati di Bagy. Restano in piedi solo in due: Bagy, che si è fatto scudo dei suoi uomini, e [[cabaji|Kabaji]], che si è fatto scudo di Richi, ancora svenuto dopo lo scontro con Rufy, per non sporcarsi i vestiti. [[mohji|Moji]] si riprende, trova il suo leone privo di sensi fra le braccia di Kabaji e va su tutte le furie.',
          en: 'When [[buggy|Buggy]] fires a Buggy Ball at [[monkey-d-luffy|Luffy]] and his friends, Luffy’s rubber body catches the shot and sends it straight back into the Buggy Pirates. Only two are left standing: Buggy, who used his own men as a shield, and [[cabaji|Cabaji]], who used Richie, still out cold from his fight with Luffy, so that his clothes would not get dirty. [[mohji|Mohji]] comes round to find his lion limp in Cabaji’s arms and is furious.',
        },
      },
    },
    {
      episode: 53,
      chapter: 100,
      value: {
        event: 'fire-in-the-rain',
        title: {
          it: 'Una torcia per la Going Merry',
          en: 'A torch for the Going Merry',
        },
        body: {
          it: 'A Rogue Town, mentre [[buggy|Bagy]] si prepara a giustiziare [[monkey-d-luffy|Rufy]] in piazza, [[mohji|Moji]] e Richi scendono al porto per togliergli ogni via di fuga. Riconoscono la sua nave, la Going Merry, dal cappello di paglia sulla bandiera e si preparano a darle fuoco. [[nami|Nami]] e [[usopp|Usop]] raggiungono la nave proprio mentre Moji sta per incendiarla; arrivano i marine e aprono il fuoco su Moji, e i due ne approfittano per salire a bordo e salpare.',
          en: 'At Loguetown, while [[buggy|Buggy]] prepares to execute [[monkey-d-luffy|Luffy]] in the square, [[mohji|Mohji]] and Richie go down to the harbour to make sure he has no way out. They pick out his ship, the Going Merry, by the straw hat on its flag and set about burning it. [[nami|Nami]] and [[usopp|Usopp]] reach the ship just as Mohji is about to set it alight; Marines arrive and open fire on Mohji, and the two take the chance to board and sail.',
        },
      },
    },
  ],
  'boodle': [
    {
      episode: 7,
      value: {
        title: {
          it: 'La città è il suo tesoro',
          en: 'The town is his treasure',
        },
        body: {
          it: '[[chouchou|Shushu]] ha difeso dal leone [[richie|Richi]] il negozio del suo padrone morto, e uno sconosciuto con un cappello di paglia lo ha vendicato, mentre il sindaco del Villaggio di Orange era scappato al riparo. Poi una palla di Bagy gli rade al suolo la casa. Barboncino ha costruito quella città con le sue mani in quarant’anni, e non la guarderà distruggere una seconda volta: con un’armatura di cuoio e una lancia in pugno, marcia fino al pub e chiama fuori [[buggy|Bagy]]. La mano staccata di Bagy lo afferra alla gola. [[monkey-d-luffy|Rufy]] gliela toglie di dosso, e quando Barboncino insiste per combattere da solo, Rufy lo stende contro un muro per tenerlo fuori dalla lotta.',
          en: '[[chouchou|Chouchou]] defended his dead master’s shop against the lion [[richie|Richie]], and a stranger in a straw hat avenged him, while the mayor of Orange Town had run for cover. Then a Buggy Ball flattens the mayor’s house. Boodle has built this town with his own hands over forty years, and he will not watch it destroyed a second time: in leather armour, spear in hand, he marches to the pub and calls [[buggy|Buggy]] out. Buggy’s detached hand seizes him by the throat. [[monkey-d-luffy|Luffy]] pulls it off, and when Boodle insists on fighting alone, Luffy knocks him out against a wall to keep him out of the fight.',
        },
      },
    },
    {
      episode: 8,
      value: {
        title: { it: 'Grazie dal molo', en: 'Thanks from the pier' },
        body: {
          it: 'Barboncino si risveglia e trova i Pirati di Bagy sconfitti e i suoi cittadini, tornati dalle campagne, che gli raccontano di aver cacciato i tre sconosciuti. Li zittisce: solo lui ha il diritto di dire qualcosa contro quei tre. Si toglie l’armatura mentre corre verso il porto, e ci arriva quando [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e [[nami|Nami]] hanno già preso il largo. In lacrime, grida loro che gli dispiace e che non li dimenticherà mai, e loro lo salutano. Rufy ha lasciato alla città il tesoro di Bagy, perché possa ricostruirsi.',
          en: 'Boodle comes round to find the Buggy Pirates beaten and his townspeople, back from the outskirts, telling him they have chased off the three strangers. He shouts them down: nobody but him has the right to say a word against those three. He strips off his armour as he runs to the harbour, and reaches it as [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and [[nami|Nami]] are already pulling away. In tears, he calls after them that he is sorry and will never forget them, and they wave back. Luffy has left Buggy’s treasure behind for the town to rebuild with.',
        },
      },
    },
  ],
  'ninjin-piiman-and-tamanegi': [
    {
      episode: 9,
      chapter: 23,
      value: {
        title: { it: 'Arrivano i pirati', en: 'The pirates are coming' },
        body: {
          it: 'Sono la ciurma di pirati per finta di [[usopp|Usop]] nel Villaggio di Shirop, e oggi uno di loro porta una notizia vera: sono arrivati i pirati. I quattro vanno alla costa per ricacciarli indietro, ma quando si tratta di affrontare gli sconosciuti i tre ragazzini non sono accanto al loro capitano, che resta solo a bluffare.',
          en: 'They are [[usopp|Usopp]]’s pretend pirate crew in Syrup Village, and today one of them brings real news: pirates have come. The four go down to the coast to drive them back, but when it comes to facing the strangers, the three boys are nowhere at their captain’s side. He is left to bluff them alone.',
        },
      },
    },
    {
      episode: 11,
      chapter: 27,
      value: {
        title: { it: 'Il capitano che ha mentito', en: 'The captain who lied' },
        body: {
          it: 'Mentre [[monkey-d-luffy|Rufy]] e [[usopp|Usop]] sono via, aspettano ai margini del villaggio con [[roronoa-zoro|Zoro]] e [[nami|Nami]], finché uno di loro non vede un uomo che risale la strada camminando all’indietro. È [[jango|Jango]], un ipnotizzatore, che fa dondolare il suo anello per mostrare il trucco e addormenta tutti e tre, compreso sé stesso. Quando [[usopp|Usop]] torna con un braccio che sanguina e dice che il suo avvertimento sul maggiordomo era solo un’altra bugia, gli dicono che li ha delusi e se ne vanno. Per una volta aveva detto la verità.',
          en: 'While [[monkey-d-luffy|Luffy]] and [[usopp|Usopp]] are away, they wait at the edge of the village with [[roronoa-zoro|Zoro]] and [[nami|Nami]], until one of them sees a man coming up the road walking backwards. It is [[jango|Jango]], a hypnotist, who swings his ring to show them his trick and sends all three to sleep, himself included. When [[usopp|Usopp]] comes back, his arm bleeding, and says that his warning about the butler was just another lie, they tell him he has let them down and walk away. For once he had been telling the truth.',
        },
      },
    },
    {
      episode: 16,
      chapter: 39,
      value: {
        title: { it: 'Nel bosco', en: 'Through the forest' },
        body: {
          it: 'Sulla costa nord saltano fuori e picchiano [[kuro|Kuro]] mentre è a terra, uno di loro armato di padella, finché lui non stende [[usopp|Usop]] e manda [[jango|Jango]] dietro a [[kaya|Kaya]]. Il loro capitano dà un solo ordine: proteggerla. La guidano attraverso il bosco, e quando lei sta troppo male per correre provano a fermare Jango da soli, con una finta resa, le loro armi e un tronco che gli cade addosso. Lui ne esce illeso e dice che li ucciderà. Per salvarli, Kaya accetta di firmare il testamento che vuole, e proprio allora arrivano [[roronoa-zoro|Zoro]] e Usop.',
          en: 'On the north shore they jump out and beat [[kuro|Kuro]] while he is down, one of them swinging a frying pan, until he knocks [[usopp|Usopp]] to the ground and sends [[jango|Jango]] after [[kaya|Kaya]]. Their captain gives them one order: protect her. They lead her through the forest, and when she is too ill to run, they try to stop Jango themselves with a fake surrender, their weapons and a falling log. He walks out of it unhurt and says he will kill them. To save them, Kaya agrees to sign the will he wants, and just then [[roronoa-zoro|Zoro]] and Usopp arrive.',
        },
      },
    },
    {
      episode: 17,
      chapter: 41,
      value: {
        title: { it: 'La ciurma si scioglie', en: 'The crew disbands' },
        body: {
          it: '[[usopp|Usop]] abbatte [[jango|Jango]] con un proiettile che gli esplode in faccia, poi chiede ai tre di non raccontare mai al villaggio che cosa è successo sulla costa. Più tardi dice loro che prende il mare come pirata vero e che i Pirati di Usop finiscono qui: ognuno di loro ha un sogno suo da seguire. I ragazzini piangono. Quando la nave è salpata con il loro capitano a bordo, corrono per il Villaggio di Shirop gridando che i pirati stanno arrivando, come faceva sempre lui.',
          en: '[[usopp|Usopp]] brings [[jango|Jango]] down with a pellet that explodes in his face, then asks the three of them never to tell the village what happened on the shore. Afterwards he tells them he is going to sea as a real pirate, and that the Usopp Pirates end here: each of them has a dream of his own to follow. The boys cry. When the ship has sailed with their captain aboard, they run through Syrup Village shouting that pirates are coming, the way he always did.',
        },
      },
    },
  ],
  'buchi': [
    {
      episode: 13,
      value: {
        event: 'down-from-the-ship',
        title: { it: 'Giù dalla nave', en: 'Down from the ship' },
        body: {
          it: 'Buchi e [[sham|Sham]] guardano dal ponte la ciurma battuta sul pendio, e quando [[jango|Jango]] li chiama saltano giù, con Buchi che giura di non voler partecipare a quella battaglia. È una recita. Mentre Sham tiene fermo [[roronoa-zoro|Zoro]], Buchi salta altissimo per schiacciarlo; Zoro si libera e il terreno si spacca sotto il pestone. Con lo spadaccino rimasto con una spada sola, i fratelli attaccano insieme, finché un colpo sbagliato di [[usopp|Usop]] non centra Zoro e loro gli squarciano il petto. Poi arriva [[kuro|Kuro]], e Buchi si immobilizza.',
          en: 'Buchi and [[sham|Sham]] watch from the deck as the crew is beaten on the slope, and when [[jango|Jango]] calls for them they jump down, Buchi insisting that he wants no part of this fight. It is an act. While Sham holds [[roronoa-zoro|Zoro]] down, Buchi springs high into the air to crush him; Zoro twists free and the ground splits under the stomp. With the swordsman left with a single sword, the brothers attack together, until a stray shot from [[usopp|Usopp]] hits Zoro and they slash his chest. Then [[kuro|Kuro]] arrives, and Buchi goes still.',
        },
      },
    },
    {
      episode: 14,
      chapter: 33,
      value: {
        title: { it: 'Ipnotizzato', en: 'Hypnotised' },
        body: {
          it: 'Quando [[kuro|Kuro]] li chiama buoni a nulla, Buchi gli ricorda i villaggi saccheggiati e le navi affondate mentre lui si riposava, e dice che non è più il loro capitano. Kuro è alle loro spalle prima che possano colpire, con le lame alla gola, e dà loro cinque minuti. Poi [[roronoa-zoro|Zoro]] si riprende le spade e abbatte i due fratelli. [[sham|Sham]] resta a terra; Buchi, ferito gravemente, si rialza e supplica [[jango|Jango]] di ipnotizzarlo. Al dondolio dell’anello i muscoli gli si gonfiano, e torna contro Zoro più forte e più feroce di prima.',
          en: 'When [[kuro|Kuro]] calls them useless, Buchi reminds him of the villages they raided and the ships they sank while he rested, and says he is no longer their captain. Kuro is behind them before they can strike, blades at their throats, and gives them five minutes. Then [[roronoa-zoro|Zoro]] gets his swords back and cuts both brothers down. [[sham|Sham]] stays down; Buchi, badly hurt, gets up and begs [[jango|Jango]] to hypnotise him. At the swing of the ring his muscles swell, and he comes back at Zoro stronger and more savage than before.',
        },
      },
    },
    {
      episode: 15,
      chapter: 36,
      value: {
        title: { it: 'Sulla strada di Zoro', en: 'In Zoro’s way' },
        body: {
          it: 'Ipnotizzato, Buchi mette a soqquadro la costa: i suoi salti frantumano la roccia ovunque atterri, e si piazza tra [[roronoa-zoro|Zoro]] e lo scontro di [[monkey-d-luffy|Rufy]] con [[kuro|Kuro]]. Zoro lo trascina a terra, ma Buchi scaraventa lo spadaccino contro la parete di roccia e carica di nuovo. Questa volta Zoro non ha più pazienza. Gli dice di togliersi di mezzo e lo taglia da parte a parte, e Buchi non si rialza più. Con il permesso di Rufy, Zoro va a cercare [[kaya|Kaya]].',
          en: 'Hypnotised, Buchi tears up the shore: his leaps shatter the rock wherever he lands, and he stands between [[roronoa-zoro|Zoro]] and [[monkey-d-luffy|Luffy]]’s fight with [[kuro|Kuro]]. Zoro drags him down, but Buchi throws the swordsman into the cliff and charges again. This time Zoro has no patience left. He tells him to get out of the way and cuts straight through him, and Buchi does not get up again. With Luffy’s leave, Zoro goes after [[kaya|Kaya]].',
        },
      },
    },
  ],
  'sham': [
    {
      episode: 13,
      value: {
        event: 'down-from-the-ship',
        title: { it: 'La finta paura', en: 'The coward act' },
        body: {
          it: 'Quando la ciurma è stata battuta sul pendio, [[jango|Jango]] chiama i fratelli Nyaban, e Sham e [[buchi|Buchi]] saltano giù dalla nave lamentandosi che il nemico è troppo forte per loro. Sham corre verso [[roronoa-zoro|Zoro]] con tanta debolezza che lo spadaccino si trattiene, e in quell’istante gli strappa due delle tre spade e le getta giù per il pendio. Il colpo di Zoro non riesce a prenderlo. Sham lo tiene a terra per Buchi, e quando un colpo sbagliato di [[usopp|Usop]] centra Zoro, i fratelli gli squarciano il petto. Poi arriva [[kuro|Kuro]], e tutti e due si pietrificano.',
          en: 'Once the crew has been beaten on the slope, [[jango|Jango]] calls down the Nyaban Brothers, and Sham and [[buchi|Buchi]] leap from the ship moaning that the enemy is far too strong for them. Sham runs at [[roronoa-zoro|Zoro]] so feebly that the swordsman holds back, and in that instant he snatches two of the three swords and tosses them down the slope. Zoro’s cut fails to catch him. Sham holds him down for Buchi, and when a stray shot from [[usopp|Usopp]] hits Zoro, the brothers slash his chest. Then [[kuro|Kuro]] arrives, and both of them freeze.',
        },
      },
    },
    {
      episode: 14,
      chapter: 33,
      value: {
        title: {
          it: 'Contro il loro capitano',
          en: 'Against their own captain',
        },
        body: {
          it: '[[kuro|Kuro]] dà dei buoni a nulla ai suoi vecchi uomini, e i fratelli gli si rivoltano contro: lui ha passato tre anni a riposarsi in un villaggio, gridano, mentre loro continuavano a saccheggiare e ad affondare navi. Lo caricano, e lui sparisce per ricomparire alle loro spalle con le lame dei guanti puntate alla gola. Dà loro cinque minuti per finire [[roronoa-zoro|Zoro]], altrimenti li ucciderà tutti. Sham promette che gliene bastano cinque secondi. Ma [[nami|Nami]] rilancia a Zoro le sue spade con un calcio, e con tutte e tre lui abbatte i due fratelli in un colpo solo. Sham non si rialza.',
          en: '[[kuro|Kuro]] calls his old crew useless, and the brothers turn on him: he has spent three years resting in a village, they shout, while they kept raiding and sinking ships. They charge him, and he vanishes, to reappear behind them with the blades of his gloves at their throats. He gives them five minutes to finish off [[roronoa-zoro|Zoro]], or he will kill them all. Sham promises to do it in five seconds. But [[nami|Nami]] kicks Zoro back his swords, and with all three he cuts both brothers down in a single stroke. Sham does not get up.',
        },
      },
    },
  ],
  'fullbody': [
    {
      episode: 20,
      value: {
        title: { it: 'La zuppa per terra', en: 'Soup on the floor' },
        body: {
          it: 'Fullbody arriva al Baratie con una donna sottobraccio e ordina ai suoi uomini di sparare sulla piccola nave accostata al ristorante; [[monkey-d-luffy|Rufy]] respinge la palla di cannone, che sfonda il tetto del ristorante. Dentro, a servire il tenente è [[sanji|Sanji]]. Fullbody infila una mosca nella zuppa per rimettere il cuoco al suo posto, e quando lo scherzo gli si ritorce contro spacca il tavolo e la zuppa finisce per terra. Per aver sprecato il cibo, Sanji lo pesta a sangue.',
          en: 'Fullbody arrives at the Baratie with a woman on his arm and orders his men to fire on the little ship tied up beside the restaurant; [[monkey-d-luffy|Luffy]] bounces the cannonball back, and it smashes through the roof of the restaurant. Inside, the lieutenant is served by [[sanji|Sanji]]. Fullbody slips a fly into his soup to put the cook in his place, and when the trick turns on him he smashes the table and the soup goes on the floor. For wasting food, Sanji beats him bloody.',
        },
      },
    },
    {
      episode: 21,
      chapter: 47,
      value: {
        title: {
          it: 'Il prigioniero scappato',
          en: 'The prisoner who got away',
        },
        body: {
          it: 'Pestato dal vice-cuoco del Baratie, Fullbody sta cercando di svignarsela quando uno dei suoi uomini gli porta una notizia peggiore: il pirata che avevano catturato e lasciato a digiuno nella cella della nave è scappato. È [[gin|Gin]], che un momento dopo entra nel ristorante e chiede da mangiare. Fullbody guarda uno dei cuochi stendere il pirata affamato e buttarlo fuori perché non ha soldi, decide che quel ristorante non fa per lui e se ne va.',
          en: 'Beaten by the Baratie’s sous-chef, Fullbody is trying to slip away when one of his men brings worse news: the pirate they caught and kept starving in their ship’s brig has broken out. It is [[gin|Gin]], who walks into the restaurant a moment later and asks for food. Fullbody watches one of the cooks beat the starving pirate to the floor and throw him out for having no money, decides this restaurant is no place for him, and leaves.',
        },
      },
    },
    {
      episode: 45,
      chapter: 96,
      value: {
        title: { it: 'Aprite il fuoco', en: 'Open fire' },
        body: {
          it: 'Quando escono i manifesti con la prima taglia di [[monkey-d-luffy|Rufy]], Fullbody ci vede l’occasione di rifarsi della sconfitta al Baratie, e quando la nave dei pirati passa accanto alla sua ordina ai suoi uomini di aprire il fuoco. L’attacco viene respinto, e appena Fullbody vede [[sanji|Sanji]] sul ponte, batte in ritirata.',
          en: 'When the posters go out with [[monkey-d-luffy|Luffy]]’s first bounty, Fullbody sees a chance to make up for his defeat at the Baratie, and when the pirates’ ship sails past his own, he orders his men to open fire. The attack is thrown back, and as soon as Fullbody sees [[sanji|Sanji]] on deck, he retreats.',
        },
      },
    },
    {
      episode: 129,
      value: {
        title: { it: 'Con Hina ad Alabasta', en: 'With Hina in Alabasta' },
        body: {
          it: 'Ad Alabasta Fullbody serve nell’unità di [[hina|Hina]] accanto a [[jango|Jango]], e i due ballano sul ponte di una nave pirata appena catturata prima che Hina li mandi a caccia della ciurma di [[monkey-d-luffy|Rufy]]. Quando le navi della Marina stringono i pirati, Fullbody riconosce [[sanji|Sanji]] e gli grida che questa volta è molto più forte e che non hanno scampo. Poi una palla di cannone di [[usopp|Usop]] distrugge in un colpo solo la nave di Jango e anche la sua.',
          en: 'In Alabasta Fullbody serves in [[hina|Hina]]’s unit beside [[jango|Jango]], and the two of them dance on the deck of a pirate ship they have just taken before Hina sends them after [[monkey-d-luffy|Luffy]]’s crew. When the Marine ships close in on the pirates, Fullbody spots [[sanji|Sanji]] and calls out that this time he is far stronger and they have no way out. Then a cannonball from [[usopp|Usopp]] wrecks Jango’s ship and his own at a single stroke.',
        },
      },
    },
  ],
  'carne': [
    {
      episode: 21,
      value: {
        title: { it: 'Cinquemila uomini', en: 'Five thousand men' },
        body: {
          it: 'In cucina Carne e gli altri cuochi avvertono [[patty|Paty]] che aver pestato [[gin|Gin]], il pirata entrato senza soldi, potrebbe costare caro. Quell’uomo appartiene alla ciurma più forte dell’East Blue, che si dice conti cinquemila uomini, e il suo capitano potrebbe venire a fargliela pagare. Paty non è affatto pentito.',
          en: 'In the kitchen, Carne and the other cooks warn [[patty|Patty]] that beating up [[gin|Gin]], the pirate who came in without money, may cost them dear. The man belongs to the strongest crew in the East Blue, said to number five thousand men, and his captain may well come to repay the insult. Patty is not sorry in the least.',
        },
      },
    },
    {
      episode: 25,
      chapter: 68,
      value: {
        title: { it: 'Il Sabagashira', en: 'The Sabagashira' },
        body: {
          it: 'Quando i Pirati di Creek salgono sulle pinne del ristorante, Carne e [[patty|Paty]] lanciano contro [[don-krieg|Don Creek]] il Sabagashira I, una barca a pale armata e a forma di pesce. I colpi rimbalzano sulla sua armatura, e lui scaglia indietro la barca intera con una mano sola, facendola schiantare sulla pinna. Mentre si rialzano, i due ricordano come sono arrivati lì: dieci anni da cuochi, cacciati da trecento ristoranti per le risse, finché [[zeff|Zef]] non ha cercato cuochi capaci di menare le mani. Si gettano tra i pirati e ne abbattono un bel mucchio, finché [[pearl|Pearl]] non si fa avanti e li stende tutti e due con un colpo solo.',
          en: 'When the Krieg Pirates board the restaurant’s fins, Carne and [[patty|Patty]] drive the Sabagashira I, an armed paddle boat shaped like a fish, straight at [[don-krieg|Don Krieg]]. Its shots glance off his armour, and he throws the whole boat back one-handed, crashing it onto the fin. Picking themselves up, the two remember how they came here: ten years as cooks, fired from three hundred restaurants for brawling, until [[zeff|Zeff]] went looking for cooks who could fight. They wade into the pirates and bring down a crowd of them, until [[pearl|Pearl]] steps up and flattens them both with a single blow.',
        },
      },
    },
    {
      episode: 28,
      chapter: 63,
      value: {
        title: { it: 'La cura sbagliata', en: 'The wrong cure' },
        body: {
          it: '[[gin|Gin]] ha dato la sua maschera antigas a [[monkey-d-luffy|Rufy]] e ha respirato il veleno di [[don-krieg|Don Creek]], e ora è disteso sul ponte e sanguina dentro. I cuochi non hanno motivo di voler bene all’uomo venuto a prendersi il loro ristorante, ma [[sanji|Sanji]] ordina di salvarlo, e Carne e [[patty|Paty]] fanno quello che possono. Paty propone come medicina il suo budino speciale. Carne gli risponde secco che dare quella roba a Gin vorrebbe dire avvelenarlo una seconda volta.',
          en: '[[gin|Gin]] has given his gas mask to [[monkey-d-luffy|Luffy]] and breathed in [[don-krieg|Don Krieg]]’s poison, and now he lies on the deck bleeding inside. The cooks have no reason to love the man who came to take their restaurant, but [[sanji|Sanji]] orders them to save him, and Carne and [[patty|Patty]] do what they can. Patty offers his special pudding as medicine. Carne tells him flatly that feeding Gin that would only poison him a second time.',
        },
      },
    },
  ],
  'patty': [
    {
      episode: 21,
      value: {
        title: {
          it: 'Un cliente senza un soldo',
          en: 'A customer with no money',
        },
        body: {
          it: 'Paty ripassa i suoi motti di servizio, il cliente è re, e quando esce in sala trova [[sanji|Sanji]] che ha ridotto in sangue [[fullbody|un tenente della Marina]] per una zuppa sprecata. Lo sta ancora sgridando quando [[zeff|Zef]] sfonda il soffitto insieme a [[monkey-d-luffy|Rufy]]. Poi un pirata affamato, [[gin|Gin]], si siede e pretende da mangiare. Alla domanda se può pagare risponde con una minaccia; Paty lo schianta a terra spaccando una sedia e lo butta fuori, tra gli applausi dei clienti. In cucina gli altri cuochi lo avvertono che la ciurma di quell’uomo potrebbe tornare a fargliela pagare, ma Paty non è pentito.',
          en: 'Patty rehearses his service mottos, the customer is king, and walks out to find [[sanji|Sanji]] beating [[fullbody|a Marine lieutenant]] bloody over a wasted soup. He is still yelling at him when [[zeff|Zeff]] crashes through the ceiling with [[monkey-d-luffy|Luffy]]. Then a starving pirate, [[gin|Gin]], sits down and demands food. Asked whether he can pay, he answers with a threat; Patty smashes him down through a chair and throws him out, to the diners’ applause. In the kitchen the other cooks warn him that the man’s crew may come back for this, and Patty is not sorry.',
        },
      },
    },
    {
      episode: 22,
      chapter: 50,
      value: {
        event: 'a-cannon-shaped-like-a-lobster',
        title: {
          it: 'Un cannone a forma di aragosta',
          en: 'A cannon shaped like a lobster',
        },
        body: {
          it: 'Una galea distrutta esce dalla nebbia, e il pirata che si trascina a bordo è [[don-krieg|Don Creek]] in persona, affamato, che implora da mangiare. Paty vuole consegnarlo alla Marina, ma [[sanji|Sanji]] lo sfama lo stesso, e l’ammiraglio mangia, si alza e pretende l’intero ristorante. Quando Sanji fa per cucinare anche per i suoi uomini, Paty lo stende con un pugno e spara contro Creek con il suo cannone a forma di aragosta. L’armatura d’oro non si scalfisce nemmeno. Dalle piastre spuntano canne di fucile che fanno arretrare i cuochi, e [[zeff|Zef]] consegna il cibo di persona.',
          en: 'A wrecked galleon drifts out of the fog, and the pirate who staggers aboard is [[don-krieg|Don Krieg]] himself, starving and begging for food. Patty wants him handed to the Marines, but [[sanji|Sanji]] feeds him anyway, and the admiral eats, stands up and demands the whole restaurant. When Sanji moves to cook for Krieg’s men too, Patty knocks him down and fires his lobster-shaped cannon at Krieg. The gilded armour is not even scratched. Gun barrels open out of the plating and drive the cooks back, and [[zeff|Zeff]] hands over the food himself.',
        },
      },
    },
    {
      episode: 30,
      chapter: 68,
      value: {
        title: { it: 'La zuppa buttata via', en: 'The soup thrown out' },
        body: {
          it: 'I Pirati di Creek se ne sono andati, e al pasto successivo Paty, [[carne|Carne]] e tutta la cucina assaggiano la zuppa di [[sanji|Sanji]], e la chiamano sbobba, solo per spingerlo fuori dalla porta e dietro al suo sogno. Sanji scopre la messinscena, perché i cuochi se la confessano appena credono che non li senta, e accetta di salpare con [[monkey-d-luffy|Rufy]]. Mentre se ne va, Paty e Carne gli saltano addosso per un’ultima rivincita e finiscono a terra come sempre. Poi tutta la cucina piange senza vergogna, mentre Sanji si inginocchia davanti a [[zeff|Zef]] e parte.',
          en: 'The Krieg Pirates are gone, and at the next meal Patty, [[carne|Carne]] and the whole kitchen taste [[sanji|Sanji]]’s soup, and call it slop, all to push him out of the door and after his dream. Sanji sees through the act, because the cooks own up to it the moment they think he cannot hear, and agrees to sail with [[monkey-d-luffy|Luffy]]. As he leaves, Patty and Carne jump him for one last payback and end up on the floor as usual. Then the whole kitchen weeps openly while Sanji kneels before [[zeff|Zeff]] and goes.',
        },
      },
    },
  ],
  'momoo': [
    {
      episode: 38,
      value: {
        title: { it: 'Un traino mai scelto', en: 'A tow he never chose' },
        body: {
          it: 'Attirato dall’odore del pranzo, il bestione emerge accanto a una piccola barca per prendersi il cibo. [[monkey-d-luffy|Rufy]] lo ricaccia con un pugno; [[sanji|Sanji]] gli dà da mangiare per pietà, poi lo stende a calci quando prova a mangiarsi anche il cuoco. Legato alla prua, traina la barca e [[yosaku|Yosaku]] fino all’isola e, sfinito, la manda a schiantarsi sulla riva così forte da scagliarla nel bosco. Più tardi [[hatchan|Octy]] lo chiama ad Arlong Park per schiacciare gli intrusi. Rivede le stesse due facce e fa per scappare, finché [[arlong|Arlong]] non gli dice che è libero di andarsene, con una voce che dice il contrario. Carica; Rufy lo afferra, lo fa roteare come un mulino in mezzo agli uomini-pesce e lo scaglia dall’altra parte del parco.',
          en: 'Drawn by the smell of lunch, the sea cow surfaces beside a small boat to take the food. [[monkey-d-luffy|Luffy]] punches him away; [[sanji|Sanji]] feeds him out of pity, then kicks him down when he tries to eat the cook as well. Harnessed to the prow, he tows the boat and [[yosaku|Yosaku]] to the island and, worn out, runs it into the shore hard enough to fling it into the woods. Later [[hatchan|Hatchan]] calls him up at Arlong Park to crush the intruders. He sees the same two faces and turns to flee, until [[arlong|Arlong]] tells him he is free to go, in a voice that says he is not. He charges; Luffy grabs him, swings him round like a windmill through the fish-men’s own ranks and throws him clear across the park.',
        },
      },
    },
    {
      episode: 524,
      chapter: 605,
      value: {
        event: 'those-three-again',
        title: { it: 'Di nuovo quei tre', en: 'Those three again' },
        body: {
          it: 'Due anni dopo, il bestione porta un collare e traina sott’acqua una nave pirata per la ciurma di [[caribou|Caribou]], che lo ha catturato nelle acque di Sabaody. Mentre si avvicinano alla Thousand Sunny riconosce [[nami|Nami]], [[sanji|Sanji]] e [[monkey-d-luffy|Rufy]] e scappa terrorizzato, trascinandosi dietro la nave e tutto l’equipaggio e lasciando Caribou da solo sul ponte dei Cappello di Paglia. Torna più tardi a tutta velocità, con un bernoccolo nuovo sulla testa. Quando il Kraken distrugge la nave di Caribou, i finimenti se ne vanno con lei e lui si allontana a nuoto, libero.',
          en: 'Two years on, the sea cow wears a collar and pulls a pirate ship under the sea for [[caribou|Caribou]]’s crew, who caught him in the waters near Sabaody. As they close on the Thousand Sunny he recognises [[nami|Nami]], [[sanji|Sanji]] and [[monkey-d-luffy|Luffy]], and bolts in terror, dragging the ship and the whole crew away and leaving Caribou alone on the Straw Hats’ deck. He comes back later at full speed, a fresh lump on his head. When the Kraken smashes the Caribou ship the harness goes with it, and he swims off free.',
        },
      },
    },
  ],
  'lord-of-the-coast': [
    {
      episode: 504,
      value: {
        title: {
          it: 'Lo stesso mare, dieci anni dopo',
          en: 'The same sea, ten years on',
        },
        body: {
          it: 'Dieci anni prima era emerso alle spalle di [[higuma|Higuma]] mentre il bandito remava al largo, lo aveva inghiottito con tutta la barca in un boccone e si era voltato verso il bambino che quello aveva gettato in mare. [[shanks|Shanks]] era arrivato prima da [[monkey-d-luffy|Rufy]] e aveva lasciato il braccio sinistro fra le sue fauci, poi lo aveva messo in fuga con un solo sguardo. Ora Rufy ha diciassette anni e parte da solo dal Villaggio di Foosha per il suo viaggio, e il Re del mare riemerge dalla stessa acqua per attaccarlo. Questa volta Rufy è pronto: carica il braccio, lo allunga e stende il mostro con un solo Gomu Gomu no Pistol.',
          en: 'Ten years earlier it rose behind [[higuma|Higuma]] as the bandit rowed out to sea, swallowed him and his boat in one bite, and turned on the boy he had thrown overboard. [[shanks|Shanks]] reached [[monkey-d-luffy|Luffy]] first and lost his left arm between its jaws, then drove it off with nothing but a look. Now Luffy is seventeen and rows out alone from Foosha Village to start his voyage, and the Sea King rises from the same water to attack him. This time Luffy is ready: he draws back his arm, stretches it and knocks the monster out with a single Gomu Gomu no Pistol.',
        },
      },
    },
  ],
  'arlong': [
    {
      episode: 31,
      chapter: 71,
      value: {
        title: {
          it: 'La cartografa di Arlong Park',
          en: 'The cartographer of Arlong Park',
        },
        body: {
          it: '[[yosaku|Yosaku]] spiega a [[monkey-d-luffy|Rufy]] e a [[sanji|Sanji]] dove sta andando [[nami|Nami]]: ad Arlong Park, la base di Arlong. È un pirata uomo-pesce con una taglia di venti milioni di berry, più forte, dice Yosaku, di [[don-krieg|Don Creek]]. Nel parco Arlong sta pagando un ufficiale della Marina, che prende i soldi e se ne va in fretta prima che qualcuno riconosca la sua nave. Poi i suoi uomini gli portano [[roronoa-zoro|Zoro]], catturato al largo della costa. Arlong gli spiega che gli uomini-pesce sono una razza superiore agli umani. Nami entra, e Zoro scopre che è una degli ufficiali di Arlong: la cartografa della sua ciurma.',
          en: '[[yosaku|Yosaku]] tells [[monkey-d-luffy|Luffy]] and [[sanji|Sanji]] where [[nami|Nami]] is going: Arlong Park, the base of Arlong. He is a fish-man pirate with a bounty of twenty million berries, stronger, Yosaku says, than [[don-krieg|Don Krieg]]. In the park, Arlong is paying off a Marine officer, who takes the money and hurries away before anyone recognises his ship. Then his men bring him [[roronoa-zoro|Zoro]], captured off the coast. Arlong tells him that fish-men are a race superior to humans. Nami walks in, and Zoro learns that she is one of Arlong’s officers: the cartographer of his crew.',
        },
      },
    },
  ],
  'alvida': [
    {
      episode: 1,
      chapter: 2,
      value: {
        event: 'a-boy-in-a-barrel',
        title: { it: 'La più bella dei mari', en: 'The loveliest on the seas' },
        body: {
          it: 'Alvida chiede al suo mozzo, [[koby|Kobi]], chi sia la donna più bella di tutti i mari, e lui risponde che è lei. Poi lo sconosciuto che Kobi ha trovato in un barile, [[monkey-d-luffy|Rufy]], la guarda e chiede chi sia quella vecchia befana. Rufy si fa beffe della sua vanità, e Kobi trova il coraggio di sfidarla insieme a lui. Furiosa, Alvida cala la sua mazza di ferro sulla testa di Rufy. Non gli fa niente: il suo corpo è di gomma. Rufy carica il braccio e la stende con un solo pugno, un Gom Gom Pistol.',
          en: 'Alvida asks her cabin boy, [[koby|Koby]], who is the most beautiful woman on all the seas, and he answers that she is. Then the stranger Koby found in a barrel, [[monkey-d-luffy|Luffy]], looks at her and asks who the ugly old hag is. Luffy laughs at her vanity, and Koby finds the courage to defy her alongside him. Furious, Alvida brings her iron club down on Luffy’s head. It does nothing to him: his body is made of rubber. Luffy draws back his arm and knocks her out with a single punch, a Gomu Gomu no Pistol.',
        },
      },
    },
    {
      episode: 53,
      chapter: 100,
      value: {
        title: { it: 'Una nuova Alvida', en: 'A new Alvida' },
        body: {
          it: 'Dopo aver mangiato un Frutto del Diavolo, Alvida è diventata snella e bellissima, e i colpi le scivolano addosso. Si è alleata con [[buggy|Bagy]], perché anche lui dà la caccia a [[monkey-d-luffy|Rufy]]. A Rogue Town lo trova sul patibolo dove fu giustiziato [[gold-roger|Gold Roger]], si ripresenta e gli dichiara il suo amore; lui fatica a riconoscerla. Poi lo sfida a dimostrare il suo valore contro il suo nuovo alleato, e Rufy finisce intrappolato sul patibolo. Un fulmine lo salva. Mentre la ciurma fugge, Alvida e Bagy la inseguono, ma [[smoker|Smoker]] li cattura in una rete che annulla i loro poteri. Riescono a liberarsi e giurano di seguire Rufy nella Rotta Maggiore.',
          en: 'Since she ate a Devil Fruit, Alvida has become slim and beautiful, and blows slide right off her. She has allied herself with [[buggy|Buggy]], who is hunting [[monkey-d-luffy|Luffy]] too. In Loguetown she finds Luffy at the scaffold where [[gold-roger|Gold Roger]] was executed, introduces herself again and declares her love; he barely recognises her. Then she challenges him to prove himself against her new ally, and Luffy ends up trapped on the scaffold. A bolt of lightning saves him. As the crew escapes, Alvida and Buggy give chase, but [[smoker|Smoker]] catches them in a net that cancels their powers. They get free, and swear to follow Luffy into the Grand Line.',
        },
      },
    },
    {
      episode: 422,
      chapter: 525,
      value: {
        title: { it: 'Troppo lontano', en: 'Too far to reach' },
        body: {
          it: '[[buggy|Bagy]] è stato catturato e portato a Impel Down, la prigione del governo sotto il mare. La sua ciurma naviga fino alle acque vicine, e con loro c’è Alvida. Una nave da guerra della Marina passa senza degnarli di uno sguardo: a bordo, nascosto, c’è [[monkey-d-luffy|Rufy]], diretto alla stessa prigione. I pirati vorrebbero liberare il loro capitano. Alvida fa notare quanto sia impossibile anche solo arrivare fin là, e alla fine la ciurma rinuncia al salvataggio.',
          en: '[[buggy|Buggy]] has been caught and taken to Impel Down, the government’s prison beneath the sea. His crew sails to the waters nearby, and Alvida sails with them. A Marine warship passes without paying them any attention: hidden on board is [[monkey-d-luffy|Luffy]], bound for the same prison. The pirates want to break their captain out. Alvida points out how impossible it would be even to get there, and in the end the crew gives up the rescue.',
        },
      },
    },
  ],
  'gold-roger': [
    {
      episode: 1,
      chapter: 1,
      value: {
        title: { it: 'Il Re dei Pirati', en: 'The Pirate King' },
        body: {
          it: 'Ricchezza, fama, potere: Gold Roger ha ottenuto tutto ciò che questo mondo può offrire. È il Re dei Pirati, e viene giustiziato in pubblico. Le sue ultime parole riguardano il suo tesoro: chi lo vuole, può prenderselo; ha lasciato tutto in un unico posto, e basta trovarlo. Quelle parole spingono in mare uomini senza numero, diretti alla Rotta Maggiore, e comincia la grande era dei pirati.',
          en: 'Wealth, fame, power: Gold Roger has gained everything this world has to offer. He is the Pirate King, and he is executed in public. His last words are about his treasure: whoever wants it can have it; he left everything in one place, and they only have to find it. Those words send countless people out to sea, bound for the Grand Line, and the great age of pirates begins.',
        },
      },
    },
    {
      episode: 968,
      chapter: 967,
      value: {
        title: { it: 'Laugh Tale', en: 'Laugh Tale' },
        body: {
          it: 'La ciurma di Roger sa ormai come raggiungere l’ultima isola. Poco prima della partenza [[buggy|Bagy]] si ammala, con la febbre alta, e lui e [[shanks|Shanks]] devono restare indietro. Gli altri salpano e trovano l’isola che nessuno tocca da secoli. Quello che c’è laggiù fa scoppiare a ridere Roger e i suoi, e lui chiama l’isola Laugh Tale. La notizia fa il giro del mondo: i pirati di Roger hanno conquistato la Rotta Maggiore, e lui è il primo Re dei Pirati della storia.',
          en: 'Roger’s crew now knows the way to the last island. Just before they set out, [[buggy|Buggy]] falls ill with a high fever, and he and [[shanks|Shanks]] have to stay behind. The others sail on and find the island no one has touched in centuries. What they find there makes Roger and his crew burst out laughing, and he names the island Laugh Tale. The news goes round the world: the Roger Pirates have conquered the Grand Line, and he is the first Pirate King in history.',
        },
      },
    },
    {
      episode: 969,
      chapter: 968,
      value: {
        title: { it: 'La ciurma si scioglie', en: 'The crew disbands' },
        body: {
          it: 'Roger torna a prendere [[shanks|Shanks]] e [[buggy|Bagy]] sull’isola dove erano rimasti, ma sa che gli resta poco: una malattia lo sta uccidendo. Scioglie la ciurma ed è il primo a lasciare la nave, su un’isola; il suo primo ufficiale, [[silvers-rayleigh|Rayleigh]], la prende per riportare a casa gli altri. Il primo a tornare è [[kozuki-oden|Oden]], nel suo paese, Wano.',
          en: 'Roger goes back for [[shanks|Shanks]] and [[buggy|Buggy]] on the island where they stayed behind, but he knows he has little time left: an illness is killing him. He disbands his crew and is the first to leave the ship, on an island; his first mate, [[silvers-rayleigh|Rayleigh]], takes it on to carry the others home. The first he brings home is [[kozuki-oden|Oden]], to his own country, Wano.',
        },
      },
    },
  ],
  'helmeppo': [
    {
      episode: 2,
      chapter: 4,
      value: {
        title: { it: 'Il figlio del capitano', en: 'The captain’s son' },
        body: {
          it: 'Hermeppo è il figlio di [[morgan|Morgan]], il capitano della Marina che comanda Sheltz Town, e approfitta del potere del padre per fare il prepotente con tutti. Nel cortile della base prende una delle polpette di riso che [[rika|Rica]] ha portato a [[roronoa-zoro|Zoro]] e calpesta le altre nella terra. Il cacciatore di pirati è legato lì per un patto con lui: sopravvivere un mese senza cibo in cambio della libertà. Poi Hermeppo racconta in giro che lo farà giustiziare lo stesso. [[monkey-d-luffy|Rufy]] lo sente e gli tira un pugno in faccia.',
          en: 'Helmeppo is the son of [[morgan|Morgan]], the Marine captain who runs Shells Town, and he uses his father’s power to bully everyone. In the base yard he takes one of the rice balls [[rika|Rika]] brought to [[roronoa-zoro|Zoro]] and stamps the rest into the dirt. The pirate hunter is tied up there because of a deal with him: survive a month without food and go free. Then Helmeppo lets it be known that he means to have Zoro executed anyway. [[monkey-d-luffy|Luffy]] hears him and punches him in the face.',
        },
      },
    },
    {
      episode: 3,
      chapter: 6,
      value: {
        title: { it: 'Lo scudo umano', en: 'The human shield' },
        body: {
          it: 'In cerca delle spade di [[roronoa-zoro|Zoro]], [[monkey-d-luffy|Rufy]] trascina Hermeppo per i corridoi della base e lo usa come scudo contro i marine che lo inseguono, finché Hermeppo non sviene. Più tardi, mentre suo padre [[morgan|Morgan]] combatte contro Rufy nel cortile, Hermeppo afferra [[koby|Kobi]], gli punta una pistola alla testa e minaccia di sparargli. Rufy invece colpisce lui con un pugno, e Zoro abbatte Morgan proprio mentre attacca Rufy alle spalle.',
          en: 'Looking for [[roronoa-zoro|Zoro]]’s swords, [[monkey-d-luffy|Luffy]] drags Helmeppo through the base and uses him as a shield against the Marines chasing them, until Helmeppo faints. Later, while his father [[morgan|Morgan]] fights Luffy in the yard, Helmeppo grabs [[koby|Koby]], holds a pistol to his head and threatens to shoot him. Luffy punches Helmeppo instead, and Zoro cuts down Morgan just as he attacks Luffy from behind.',
        },
      },
    },
    {
      episode: 68,
      chapter: 106,
      value: {
        title: { it: 'Lontano dal padre', en: 'Away from his father' },
        body: {
          it: 'Dopo l’arresto del padre, Hermeppo è diventato tuttofare alla base di Sheltz Town, a lavorare accanto a [[koby|Kobi]], e dà la colpa di tutto a Rufy. Quando [[morgan|Morgan]] viene consegnato per la corte marziale, Hermeppo è a bordo della nave di scorta e piange al pensiero che suo padre possa essere giustiziato. Poi Morgan ferisce il viceammiraglio che lo prende in custodia, si libera, prende in ostaggio il proprio figlio e fugge su una piccola barca. In mare aperto Hermeppo smette di obbedirgli, e riesce a tornare sulla nave della Marina.',
          en: 'Since his father’s arrest, Helmeppo has been a chore boy at the Shells Town base, working beside [[koby|Koby]], and he blames Luffy for it all. When [[morgan|Morgan]] is handed over for his court-martial, Helmeppo is on the escort ship, crying at the thought that his father may be executed. Then Morgan slashes the vice admiral taking him into custody, breaks free, seizes his own son as a hostage and escapes in a small boat. Out at sea, Helmeppo stops obeying him, and makes it back to the Marine ship.',
        },
      },
    },
    {
      episode: 315,
      chapter: 433,
      value: {
        title: { it: 'E tu chi sei?', en: 'And you are?' },
        body: {
          it: 'Da quando [[monkey-d-garp|Garp]] li ha portati al Quartier Generale, Hermeppo e [[koby|Kobi]] si allenano sotto di lui. A Water Seven Garp li manda contro i pirati che gli bloccano la strada, e [[roronoa-zoro|Zoro]] e [[monkey-d-luffy|Rufy]] li battono in un attimo. Kobi deve dire a Rufy chi è; né Rufy né Zoro hanno idea di chi sia Hermeppo finché non è lui a dirlo, e solo allora si ricordano del figlio viziato di Sheltz Town. Prima di andarsene, i due giovani marine promettono a Rufy di rivederlo nel Nuovo Mondo, più forti.',
          en: 'Since [[monkey-d-garp|Garp]] took them to headquarters, Helmeppo and [[koby|Koby]] have been training under him. At Water Seven, Garp sends them against the pirates in his way, and [[roronoa-zoro|Zoro]] and [[monkey-d-luffy|Luffy]] beat them in moments. Koby has to tell Luffy who he is; neither Luffy nor Zoro has any idea who Helmeppo is until he tells them, and only then do they remember the spoiled brat from Shells Town. Before they leave, the two young Marines promise Luffy they will meet him again in the New World, stronger.',
        },
      },
    },
    {
      episode: 879,
      chapter: 903,
      value: {
        title: { it: 'Capitano di corvetta', en: 'Lieutenant commander' },
        body: {
          it: 'Le navi dei reali di Dressrosa e del regno di Prodence sono dirette alla Reverie quando un sottomarino pirata, con a bordo una principessa prigioniera, lancia contro di loro un siluro. Dopo che il capitano [[koby|Kobi]] lo ha deviato, il capitano di corvetta Hermeppo mette fuori uso il sottomarino, sconfigge i pirati e libera la loro prigioniera. I reali ringraziano Kobi.',
          en: 'The ships of the Dressrosa and Prodence royals are bound for the Reverie when a pirate submarine, holding a princess captive, fires a torpedo at them. After Captain [[koby|Koby]] turns it aside, Lieutenant Commander Helmeppo disables the submarine, takes out the pirates and frees their prisoner. The royals thank Koby.',
        },
      },
    },
  ],
  'morgan': [
    {
      episode: 2,
      chapter: 4,
      value: {
        title: { it: 'La statua', en: 'The statue' },
        body: {
          it: 'Il capitano Morgan governa Sheltz Town da tiranno, dalla sua base della Marina, e fa innalzare sul tetto una statua gigantesca di se stesso. [[monkey-d-luffy|Rufy]] si lancia fin lassù e, nella foga, la fa crollare. Intanto [[koby|Kobi]] viene sorpreso nel cortile mentre slega [[roronoa-zoro|Zoro]].',
          en: 'Captain Morgan rules Shells Town as a tyrant from his Marine base, and has a giant statue of himself raised on its roof. [[monkey-d-luffy|Luffy]] launches himself up there and, in the rush, brings it crashing down. Meanwhile [[koby|Koby]] is caught in the yard untying [[roronoa-zoro|Zoro]].',
        },
      },
    },
    {
      episode: 3,
      chapter: 7,
      value: {
        title: { it: 'Mano d’ascia', en: 'The axe hand' },
        body: {
          it: 'Con [[roronoa-zoro|Zoro]] libero e armato, i soldati di Morgan non possono nulla contro lui e [[monkey-d-luffy|Rufy]], ma il capitano ordina di attaccare lo stesso. Poi scende in campo lui: al posto della mano destra ha la lama di un’ascia. Rufy ha la meglio, finché [[helmeppo|Hermeppo]] non prende in ostaggio [[koby|Kobi]] con una pistola. Mentre Rufy colpisce suo figlio, Morgan cerca di prenderlo alle spalle, e Zoro lo abbatte. I suoi stessi uomini festeggiano la sua sconfitta e lo arrestano.',
          en: 'With [[roronoa-zoro|Zoro]] free and armed, Morgan’s soldiers can do nothing against him and [[monkey-d-luffy|Luffy]], but the captain orders them to attack anyway. Then he joins the fight himself: in place of his right hand he has an axe blade. Luffy has the upper hand, until [[helmeppo|Helmeppo]] takes [[koby|Koby]] hostage at gunpoint. While Luffy punches his son, Morgan goes for Luffy’s back, and Zoro cuts him down. His own men celebrate his defeat and arrest him.',
        },
      },
    },
    {
      episode: 68,
      chapter: 96,
      value: {
        title: { it: 'La fuga di Morgan', en: 'Morgan’s escape' },
        body: {
          it: 'Arrestato, Morgan viene portato in catene su una nave per essere consegnato a un viceammiraglio del Quartier Generale e affrontare la corte marziale; suo figlio [[helmeppo|Hermeppo]] e [[koby|Kobi]] sono a bordo come mozzi. Mentre lo prende in custodia, il viceammiraglio si addormenta. Morgan coglie l’occasione: lo ferisce, spezza le catene, afferra Hermeppo come ostaggio e fugge su una piccola barca.',
          en: 'Arrested, Morgan is taken on board a ship in chains, to be handed over to a vice admiral from headquarters for his court-martial; his son [[helmeppo|Helmeppo]] and [[koby|Koby]] are on board as chore boys. As the vice admiral takes custody of him, he falls asleep. Morgan seizes the moment: he slashes him, breaks his chains, grabs Helmeppo as a hostage and escapes in a small boat.',
        },
      },
    },
  ],
  'benn-beckman': [
    {
      episode: 4,
      chapter: 1,
      value: {
        title: { it: 'Lasciateli a me', en: 'Leave them to me' },
        body: {
          it: 'Una banda di banditi di montagna ha catturato [[monkey-d-luffy|Rufy]] davanti al locale del Villaggio di Foosha, e la ciurma del Rosso è tornata per lui. Quando il loro capo, [[higuma|Higuma]], ordina ai suoi di attaccare, Benn Beckman dice a [[shanks|Shanks]] di lasciarli a lui: basta lui da solo. E da solo, con il suo fucile, mette fuori combattimento tutta la banda. Higuma resta solo davanti ai pirati che aveva deriso, finché non lancia una bomba fumogena e fugge portandosi via Rufy.',
          en: 'A gang of mountain bandits has seized [[monkey-d-luffy|Luffy]] outside the bar in Foosha Village, and the Red Hair Pirates have come back for him. When their leader, [[higuma|Higuma]], orders his men to attack, Benn Beckman tells [[shanks|Shanks]] to leave them to him: he is enough on his own. And on his own, with his rifle, he beats the whole gang. Higuma is left alone facing the pirates he mocked, until he throws a smoke bomb and escapes, taking Luffy with him.',
        },
      },
    },
    {
      episode: 488,
      chapter: 579,
      value: {
        title: { it: 'Non muoverti', en: 'Don’t move' },
        body: {
          it: 'Alla fine della guerra di Marineford, [[borsalino|Kizaru]] sta per finire [[monkey-d-luffy|Rufy]], che viene portato via ferito su un sottomarino. Prima che possa colpire, Benn Beckman gli punta contro il fucile e gli dice di non muovere un muscolo. È arrivata la ciurma del Rosso, e [[shanks|Shanks]] ha appena fermato con la spada il pugno di [[sakazuki|Akainu]] prima che raggiungesse [[koby|Kobi]]. Shanks raccoglie il cappello di paglia di Rufy e annuncia di essere venuto a mettere fine alla guerra.',
          en: 'At the end of the war at Marineford, [[borsalino|Kizaru]] is about to finish off [[monkey-d-luffy|Luffy]], who is being carried away wounded on a submarine. Before he can strike, Benn Beckman has a rifle on him and tells him not to move a muscle. The Red Hair Pirates have arrived, and [[shanks|Shanks]] has just stopped [[sakazuki|Akainu]]’s fist with his sword before it reached [[koby|Koby]]. Shanks picks up Luffy’s straw hat and announces that he has come to end the war.',
        },
      },
    },
    {
      episode: 1081,
      chapter: 1054,
      value: {
        title: { it: 'È ora', en: 'It is time' },
        body: {
          it: 'Al largo di Wano, la ciurma del Rosso vorrebbe quasi tutta andare a trovare [[monkey-d-luffy|Rufy]], di cui [[shanks|Shanks]] sta guardando la nuova taglia. Shanks invece decide di non incontrarlo: prima deve occuparsi di [[bartolomeo|Bartolomeo]], che ha bruciato la loro bandiera su una delle loro isole. Poi si volta verso Benn Beckman e gli dice che è venuto il momento: andranno a prendersi lo One Piece.',
          en: 'Off Wano, almost all of the Red Hair Pirates want to go and see [[monkey-d-luffy|Luffy]], whose new wanted poster [[shanks|Shanks]] is looking at. Shanks decides not to meet him: first he has to deal with [[bartolomeo|Bartolomeo]], who burned their flag on one of their islands. Then he turns to Benn Beckman and tells him the time has come: they are going to claim the One Piece.',
        },
      },
    },
  ],
  'yasopp': [
    {
      episode: 9,
      chapter: 25,
      value: {
        title: { it: 'Il padre di Usop', en: 'Usopp’s father' },
        body: {
          it: '[[monkey-d-luffy|Rufy]] chiede a [[usopp|Usop]] se suo padre si chiama Yasop, e Usop resta di stucco: come fa a saperlo? Rufy lo ha conosciuto da bambino, al Villaggio di Foosha. Yasop era il cecchino della ciurma di [[shanks|Shanks]]: gli piaceva mostrare a Rufy la sua mira, e gli parlava spesso di suo figlio, un bambino della sua età.',
          en: '[[monkey-d-luffy|Luffy]] asks [[usopp|Usopp]] whether his father is called Yasopp, and Usopp is stunned: how could he know? Luffy met him as a boy, in Foosha Village. Yasopp was the sharpshooter of [[shanks|Shanks]]’s crew: he liked to show Luffy his aim, and he often talked to him about his son, a boy his own age.',
        },
      },
    },
    {
      episode: 1081,
      chapter: 1054,
      value: {
        title: { it: 'Non ancora', en: 'Not yet' },
        body: {
          it: 'Al largo di Wano, [[shanks|Shanks]] guarda la nuova taglia di [[monkey-d-luffy|Rufy]], e quasi tutta la ciurma del Rosso vorrebbe andare a trovarlo. Yasop è uno dei pochi che non ne sono contenti: non si sente pronto a rivedere suo figlio, [[usopp|Usop]], che naviga con Rufy. Alla fine non cambia nulla, perché Shanks decide di non incontrare Rufy a Wano.',
          en: 'Off Wano, [[shanks|Shanks]] looks at [[monkey-d-luffy|Luffy]]’s new wanted poster, and almost all of the Red Hair Pirates want to go and see him. Yasopp is one of the few who are not happy about it: he does not feel ready to face his son, [[usopp|Usopp]], who sails with Luffy. In the end it makes no difference, because Shanks decides not to meet Luffy in Wano.',
        },
      },
    },
    ONE_SHOT,
  ],
  'higuma': [
    {
      episode: 4,
      chapter: 1,
      value: {
        title: { it: 'Il bandito e il bambino', en: 'The bandit and the boy' },
        body: {
          it: 'Higuma, un bandito di montagna con una taglia di otto milioni di berry, entra nel locale del Villaggio di Foosha in cerca di alcol e scopre che la ciurma di [[shanks|Shanks]] l’ha già finito tutto. Shanks gli offre una bottiglia: Higuma gliela rompe in testa e, visto che il pirata resta calmo, se ne va, dando ai pirati dei vigliacchi. Giorni dopo torna, e [[monkey-d-luffy|Rufy]] lo attacca per gli insulti a Shanks. I pirati rientrano, e [[benn-beckman|Beckman]] sbaraglia da solo tutta la sua banda. Higuma fugge in barca con Rufy, lo butta in mare con un calcio, e un mostro marino inghiotte il bandito in un boccone.',
          en: 'Higuma, a mountain bandit with a bounty of eight million berries, walks into the bar in Foosha Village looking for drink and finds that [[shanks|Shanks]]’s crew has drunk it all. He smashes the bottle Shanks offers him over the pirate’s head and, when Shanks stays calm, leaves, calling the pirates cowards. Days later he is back, and [[monkey-d-luffy|Luffy]] goes for him over his insults to Shanks. The pirates return, and [[benn-beckman|Beckman]] beats his whole gang alone. Higuma escapes by boat with Luffy, kicks him into the sea, and a sea monster swallows the bandit whole.',
        },
      },
    },
  ],
  'mohji': [
    {
      episode: 6,
      chapter: 21,
      value: {
        event: 'the-last-box-of-dog-food',
        title: { it: 'Il domatore', en: 'The beast tamer' },
        body: {
          it: '[[buggy|Bagy]] manda Moji, il domatore della sua ciurma, a catturare [[roronoa-zoro|Zoro]]. Lungo la strada Moji trova [[monkey-d-luffy|Rufy]] chiuso in una gabbia e gli scatena contro il suo leone, [[richie|Richi]]: la carica spacca la gabbia e scaraventa Rufy attraverso una casa, senza fargli niente. Il negozio di cibo per animali che il cane [[chouchou|Shushu]] difende va a fuoco. Rufy torna e sconfigge il leone e Moji, e Moji torna da Bagy a riferire la sconfitta.',
          en: '[[buggy|Buggy]] sends Mohji, his crew’s beast tamer, to capture [[roronoa-zoro|Zoro]]. On the way Mohji finds [[monkey-d-luffy|Luffy]] locked in a cage and sets his lion, [[richie|Richie]], on him: the charge smashes the cage and knocks Luffy through a house without hurting him. The pet-food shop that the dog [[chouchou|Chouchou]] guards goes up in flames. Luffy comes back and beats the lion and Mohji, and Mohji returns to Buggy to report his defeat.',
        },
      },
    },
    {
      episode: 53,
      chapter: 100,
      value: {
        event: 'fire-in-the-rain',
        title: { it: 'Il fuoco sotto la pioggia', en: 'Fire in the rain' },
        body: {
          it: 'A Rogue Town, mentre [[buggy|Bagy]] si prepara a giustiziare [[monkey-d-luffy|Rufy]] in piazza, Moji e [[richie|Richi]] scendono al porto per dare fuoco alla Going Merry e togliergli ogni via di fuga. La pioggia arriva prima, e del fuoco non resta nulla. [[usopp|Usop]] li trova lì, e Moji non riesce a combinare niente. Quando i Cappello di Paglia sono fuggiti, si riunisce alla sua ciurma.',
          en: 'In Loguetown, while [[buggy|Buggy]] prepares to execute [[monkey-d-luffy|Luffy]] in the square, Mohji and [[richie|Richie]] go down to the harbour to set fire to the Going Merry and cut off his escape. The rain comes first, and puts an end to any fire. [[usopp|Usopp]] finds them there, and Mohji gets nothing done. Once the Straw Hats have escaped, he rejoins his crew.',
        },
      },
    },
  ],
  'cabaji': [
    {
      episode: 7,
      chapter: 21,
      value: {
        event: 'scars-only-on-the-front',
        title: { it: 'Lo spadaccino acrobata', en: 'The acrobat swordsman' },
        body: {
          it: 'Quando [[monkey-d-luffy|Rufy]] rimanda una Palla di Bagy contro i pirati di [[buggy|Bagy]], Kabaji si salva usando come scudo il leone [[richie|Richi]]. Poi va a prendersi Rufy, e [[roronoa-zoro|Zoro]] si mette in mezzo. Kabaji combatte su un monociclo, gli sputa fuoco in faccia e colpisce di continuo la sua ferita. Zoro si taglia da solo il fianco, per dimostrare che la ferita non conta. Quando Bagy manda una mano volante a tenere fermo Zoro, Rufy lo impedisce, e Zoro abbatte Kabaji con l’Oni Giri. A terra, Kabaji dice di essere stato battuto da ladruncoli; Zoro risponde che sono pirati.',
          en: 'When [[monkey-d-luffy|Luffy]] sends a Buggy Ball back into [[buggy|Buggy]]’s pirates, Cabaji survives by holding up the lion [[richie|Richie]] as a shield. Then he comes for Luffy, and [[roronoa-zoro|Zoro]] steps in. Cabaji fights on a unicycle, breathes fire in his face and strikes at his wound again and again. Zoro cuts his own side, to show the wound means nothing. When Buggy sends a floating hand to hold Zoro still, Luffy stops it, and Zoro brings Cabaji down with Oni Giri. On the ground, Cabaji says he lost to common thieves; Zoro answers that they are pirates.',
        },
      },
    },
    {
      episode: 52,
      chapter: 99,
      value: {
        title: { it: 'La gogna', en: 'The stocks' },
        body: {
          it: 'Kabaji è a Rogue Town con la ciurma di [[buggy|Bagy]] quando [[monkey-d-luffy|Rufy]] arriva a vedere il patibolo dove morì [[gold-roger|Gold Roger]]. Lo blocca alla gogna in cima al patibolo e gli si siede sopra, chiedendogli dove sia [[roronoa-zoro|Zoro]]. Bagy sale per tagliare la testa a Rufy davanti alla folla. La lama non cade mai: un fulmine colpisce il patibolo, e Rufy ne esce libero.',
          en: 'Cabaji is in Loguetown with [[buggy|Buggy]]’s crew when [[monkey-d-luffy|Luffy]] comes to see the scaffold where [[gold-roger|Gold Roger]] died. He pins Luffy in the stocks on top of it and sits on him, asking where [[roronoa-zoro|Zoro]] is. Buggy climbs up to cut off Luffy’s head in front of the crowd. The blade never falls: a bolt of lightning strikes the scaffold, and Luffy comes out of it free.',
        },
      },
    },
  ],
  'kaya': [
    {
      episode: 9,
      chapter: 24,
      value: {
        title: { it: 'La ragazza della villa', en: 'The girl in the mansion' },
        body: {
          it: 'Kaya è la giovane padrona della villa sulla collina del Villaggio di Shirop. I suoi genitori sono morti, da allora lei è malata, e il maggiordomo Klahadore la protegge. L’unico che riesce a farla felice è [[usopp|Usop]]: il maggiordomo lo tiene lontano come un delinquente, ma lui si intrufola lo stesso per raccontarle le sue storie inventate, e lei ride. Quando [[monkey-d-luffy|Rufy]] e i suoi amici lo seguono dentro, Klahadore li sorprende a violare la proprietà.',
          en: 'Kaya is the young lady of the mansion on the hill above Syrup Village. Her parents are dead, she has been ill ever since, and her butler, Klahadore, looks after her. The one person who can make her happy is [[usopp|Usopp]]: the butler keeps him out as a delinquent, but he sneaks in anyway to tell her his tall tales, and she laughs. When [[monkey-d-luffy|Luffy]] and his friends follow him inside, Klahadore catches them trespassing.',
        },
      },
    },
    {
      episode: 14,
      chapter: 34,
      value: {
        title: { it: 'Tre anni', en: 'Three years' },
        body: {
          it: 'Dal vecchio [[merry|Merry]], ferito, Kaya scopre la verità: il suo maggiordomo Klahadore è il pirata [[kuro|Kuro]], e vuole ucciderla per il suo patrimonio. Corre al pendio a nord, dove si sta combattendo, e offre a Kuro tutti i suoi soldi purché lasci in pace il villaggio. Lui rifiuta: vuole più dei soldi. Kaya gli punta contro una pistola, ma Kuro le ricorda i tre anni passati al suo fianco, aspettando di ucciderla, e la pistola finisce a terra. Poi [[monkey-d-luffy|Rufy]] lo manda a terra con un pugno.',
          en: 'From the wounded [[merry|Merry]], Kaya learns the truth: her butler Klahadore is the pirate [[kuro|Kuro]], and he means to kill her for her fortune. She runs to the north slope, where the fighting is, and offers Kuro all her money if he will leave the village alone. He refuses: he wants more than money. Kaya points a pistol at him, but Kuro reminds her of the three years he spent at her side, waiting to kill her, and the pistol ends up on the ground. Then [[monkey-d-luffy|Luffy]] knocks him to the ground with a punch.',
        },
      },
    },
    {
      episode: 17,
      chapter: 41,
      value: {
        title: { it: 'Una nave in regalo', en: 'A ship as a gift' },
        body: {
          it: 'I bambini della ciurma di [[usopp|Usop]] nascondono Kaya nel bosco, ma [[jango|Jango]] la trova. Quando lui minaccia i bambini, Kaya giura che si ucciderà se non li lascia stare: senza la sua firma sul testamento, Kuro non avrebbe nulla. Jango la costringe a firmare e si prepara a ucciderla; i bambini lo colpiscono con una pala, poi arrivano [[roronoa-zoro|Zoro]] e Usop, e Usop lo abbatte con un colpo solo. Quando i pirati se ne sono andati, Kaya e [[merry|Merry]] regalano alla ciurma una nave.',
          en: 'The children of [[usopp|Usopp]]’s crew hide Kaya in the forest, but [[jango|Jango]] finds her. When he threatens the boys, Kaya swears she will kill herself unless he leaves them alone: without her signature on the will, Kuro would get nothing. Jango forces her to sign and moves in to kill her; the boys ram him with a shovel, then [[roronoa-zoro|Zoro]] and Usopp arrive, and Usopp brings him down with a single shot. Once the pirates are gone, Kaya and [[merry|Merry]] give the crew a ship.',
        },
      },
    },
  ],
  'kuro': [
    {
      episode: 12,
      chapter: 28,
      value: {
        title: { it: 'La maschera del maggiordomo', en: 'The butler’s mask' },
        body: {
          it: 'Il capitano Kuro dei Pirati del Gatto Nero doveva essere stato giustiziato tre anni fa. In realtà ha passato quegli anni come Klahadore, il fidato maggiordomo della villa di [[kaya|Kaya]], aspettando di farla uccidere per il suo patrimonio dalla sua vecchia ciurma e da [[jango|Jango]]. [[usopp|Usop]] prova ad avvertire il villaggio, ma nessuno gli crede, e il piano va avanti. Nella notte prima dell’attacco trova il regalo che lo aspetta per i suoi tre anni nella villa, un paio di occhiali fatti apposta per lui. Kuro li schiaccia davanti all’anziano servitore, indossa i suoi guanti a lame e lo colpisce.',
          en: 'Captain Kuro of the Black Cat Pirates was supposed to have been executed three years ago. In truth he has spent those years as Klahadore, the trusted butler of [[kaya|Kaya]]’s mansion, waiting to have her killed for her fortune by his old crew and [[jango|Jango]]. [[usopp|Usopp]] tries to warn the village, but nobody believes him, and the plan goes ahead. On the night before the attack he finds the gift waiting for his third anniversary at the house, a pair of glasses made for him. Kuro crushes them in front of the old servant, puts on his bladed gloves and cuts him down.',
        },
      },
    },
    {
      episode: 17,
      chapter: 40,
      value: {
        event: 'kuro-goes-down',
        title: { it: 'Il capitano che non c’è più', en: 'No longer a captain' },
        body: {
          it: 'Sul pendio a nord, Kuro combatte contro [[monkey-d-luffy|Rufy]] con le sue lame e la sua velocità; Rufy gli spezza le lame di un guanto con un sasso. La sua ciurma lo incita come capitano, e lui risponde che ha smesso di essere un pirata e che, finito il piano, ucciderà tutti, [[jango|Jango]] compreso. Rivolge gli artigli contro i suoi stessi uomini, finché Rufy non lo avvolge con braccia e gambe allungate e lo abbatte con una testata. Poi lo scaglia contro la sua ciurma, che lo porta via e lascia il Villaggio di Shirop per sempre.',
          en: 'On the north slope, Kuro fights [[monkey-d-luffy|Luffy]] with his blades and his speed; Luffy breaks the blades of one glove with a rock. His crew cheers him as their captain, and he answers that he has given up being a pirate and that, once his plan is done, he will kill them all, [[jango|Jango]] included. He turns his claws on his own men, until Luffy wraps him in his stretched arms and legs and knocks him out with a headbutt. Then Luffy throws him to his crew, who carry him away and leave Syrup Village for good.',
        },
      },
    },
  ],
  'jango': [
    {
      episode: 10,
      chapter: 26,
      value: {
        title: { it: 'L’ipnotista', en: 'The hypnotist' },
        body: {
          it: 'Uno strano tipo cammina all’indietro lungo la strada fuori dal Villaggio di Shirop. È Jango, un ipnotista con un anello appeso a un filo, e si mette in mostra facendo addormentare i bambini, e se stesso insieme a loro. Sulla costa incontra Klahadore, il maggiordomo, che in realtà è il suo vecchio capitano. Insieme preparano l’attacco al villaggio: [[kaya|Kaya]] morirà in un incidente, dopo aver firmato un testamento che lascia tutto al suo maggiordomo. Sulla scogliera sopra di loro, [[monkey-d-luffy|Rufy]] si addormenta guardando l’anello e precipita sulla spiaggia.',
          en: 'A strange man walks backwards along the road outside Syrup Village. He is Jango, a hypnotist with a ring on a string, and he shows off by putting the children to sleep, and himself with them. On the shore he meets Klahadore, the butler, who is really his old captain. Together they plan the attack on the village: [[kaya|Kaya]] will die in an accident, after signing a will that leaves everything to her butler. On the cliff above them, [[monkey-d-luffy|Luffy]] falls asleep watching the ring and tumbles down to the beach.',
        },
      },
    },
    {
      episode: 17,
      chapter: 39,
      value: {
        title: { it: 'L’ultimo inseguimento', en: 'The last chase' },
        body: {
          it: 'Sul pendio a nord, Jango fa oscillare l’anello e convince i Pirati del Gatto Nero, ormai battuti, di essere più forti che mai; [[monkey-d-luffy|Rufy]], che guarda, cade sotto lo stesso incantesimo e si scaglia contro di loro. Più tardi [[kuro|Kuro]] manda Jango a uccidere [[kaya|Kaya]]. Lui la trova nel bosco, la costringe a firmare il testamento e sta per ucciderla quando arrivano [[usopp|Usop]] e [[roronoa-zoro|Zoro]]: Zoro toglie di mezzo i rami, e Usop lo stende con un colpo solo.',
          en: 'On the north slope, Jango swings his ring and convinces the beaten Black Cat Pirates that they are stronger than ever; [[monkey-d-luffy|Luffy]], watching, falls under the same spell and tears into them. Later [[kuro|Kuro]] sends Jango to kill [[kaya|Kaya]]. He finds her in the forest, forces her to sign the will and is about to kill her when [[usopp|Usopp]] and [[roronoa-zoro|Zoro]] arrive: Zoro clears the branches out of the way, and Usopp knocks him out with a single shot.',
        },
      },
    },
    // Manga only: the cover story of chapters 126–172, which no episode
    // adapts (its episode only orders it). The captain is Hina, who opens at
    // 128/217, so she is not named.
    {
      episode: 128,
      chapter: 172,
      source: 'chapter',
      value: {
        title: {
          it: 'Dalla forca alla Marina',
          en: 'From the gallows to the Marines',
        },
        body: {
          it: 'Jango si risveglia dopo lo scontro e vede la nave dei Pirati del Gatto Nero allontanarsi senza di lui. Cacciato dal Villaggio di Shirop dai [[ninjin-piiman-and-tamanegi|Pirati di Usop]], raggiunge l’isola più alla moda dell’East Blue, dove i marine girano con il suo manifesto da ricercato. Travestito, si iscrive a una gara di ballo e in finale batte uno sconosciuto: è [[fullbody|Fullbody]], un marine. Quando dei pirati prendono in ostaggio una ragazza, Jango torna indietro a combattere al suo fianco, e Fullbody lo arresta. Al Quartier Generale lo condannano all’impiccagione, finché Fullbody non balla una supplica per il suo amico: Jango viene assolto e Fullbody degradato. Tutti e due perdono la testa per una capitana della Marina che passa di lì e si arruolano come reclute ai suoi ordini.',
          en: 'Jango wakes after the fight to see the Black Cat Pirates’ ship sailing away without him. Chased out of Syrup Village by the [[ninjin-piiman-and-tamanegi|Usopp Pirates]], he sails to the trendiest island in the East Blue, where the Marines carry his wanted poster. In disguise he enters a dance contest and beats a stranger in the final: the stranger is [[fullbody|Fullbody]], a Marine. When pirates take a girl hostage, Jango comes back to fight them at his side, and Fullbody arrests him. Headquarters sentences him to hang, until Fullbody dances a plea for his friend: Jango is acquitted and Fullbody demoted. Both of them fall for a Marine captain walking past and join the Marines as recruits under her.',
        },
      },
    },
    // Both media tell this scene, at chapter 214 and episode 128; it is the
    // anime's first sight of him as a Marine.
    {
      episode: 128,
      chapter: 214,
      value: {
        title: { it: 'In divisa da marine', en: 'In Marine uniform' },
        body: {
          it: 'Jango ricompare in divisa da marine accanto a [[fullbody|Fullbody]]. I due hanno appena catturato una nave nemica e ballano per festeggiare. L’ipnotizzatore che un tempo tramava per [[kuro|Kuro]] ora serve la Marina. La loro unità si prepara a catturare la ciurma di [[monkey-d-luffy|Rufy]], ma un marine riferisce che la nave della ciurma è sparita.',
          en: 'Jango turns up in a Marine uniform beside [[fullbody|Fullbody]]. The two of them have just captured an enemy ship, and they dance to celebrate. The hypnotist who once plotted for [[kuro|Kuro]] now serves the Marines. Their unit is getting ready to capture [[monkey-d-luffy|Luffy]]’s crew, but a Marine reports that the crew’s ship has gone missing.',
        },
      },
    },
  ],
  'zeff': [
    {
      episode: 20,
      chapter: 46,
      value: {
        title: { it: 'Un anno da mozzo', en: 'A year as chore boy' },
        body: {
          it: 'La Marina spara sulla nave dei Cappello di Paglia, e [[monkey-d-luffy|Rufy]] respinge la palla di cannone con il suo corpo di gomma. La palla finisce sul tetto del Baratie, il ristorante galleggiante, apre un grosso buco e ferisce Zef, il capocuoco. Rufy non ha un soldo per le riparazioni, e Zef gli presenta il conto: un anno di lavoro come mozzo. Rufy prova a trattare. Zef non tratta.',
          en: 'The Marines fire on the Straw Hats’ ship, and [[monkey-d-luffy|Luffy]] bats the cannonball away with his rubber body. It lands on the roof of the Baratie, the floating restaurant, blows a large hole in it and injures Zeff, the head chef. Luffy has no money for the repairs, and Zeff hands him the bill: a year of work as a chore boy. Luffy tries to bargain. Zeff does not.',
        },
      },
    },
    {
      episode: 23,
      chapter: 50,
      value: {
        title: { it: 'Il vecchio pirata', en: 'The old pirate' },
        body: {
          it: '[[don-krieg|Don Creek]] ha aperto il fuoco sui cuochi del Baratie con le armi nascoste nella sua armatura, e Zef gli porta il cibo che pretende per i suoi cento uomini affamati. Poi gli dice cosa è: un pirata entrato nella Rotta Maggiore e tornato sconfitto. Creek lo riconosce: Zef era un famoso pirata che combatteva solo con i piedi, e che ha lasciato la pirateria dopo aver perso una gamba. Siccome Zef è tornato una volta dalla Rotta Maggiore, Creek vuole il suo diario di bordo, e il ristorante insieme.',
          en: '[[don-krieg|Don Krieg]] has opened fire on the Baratie’s cooks with the guns hidden in his armour, and Zeff brings him the food he demands for his hundred starving men. Then he tells Krieg what he is: a pirate who sailed into the Grand Line and came back beaten. Krieg recognises him: Zeff was a famous pirate who fought only with his feet, and gave up piracy after losing a leg. Since Zeff once came back from the Grand Line, Krieg wants his logbook, and the restaurant along with it.',
        },
      },
    },
    {
      episode: 30,
      chapter: 68,
      value: {
        title: { it: 'La zuppa peggiore', en: 'The worst soup' },
        body: {
          it: 'I Pirati di Creek se ne sono andati. Al pranzo dopo, Zef e i cuochi assaggiano la zuppa di [[sanji|Sanji]] e dicono che fa schifo, tutto per spingerlo fuori dalla porta. Poi Zef chiede a [[monkey-d-luffy|Rufy]] di portarlo con sé in mare. Sanji sente tutto, capisce la recita e accetta di partire. Prima di andarsene si inginocchia davanti al vecchio cuoco che un tempo aveva dato la propria gamba per tenerlo in vita e lo ringrazia di tutto, e Zef lo saluta.',
          en: 'The Krieg Pirates are gone. At the next meal, Zeff and the cooks taste [[sanji|Sanji]]’s soup and say it is awful, all to push him out of the door. Then Zeff asks [[monkey-d-luffy|Luffy]] to take him to sea. Sanji overhears, sees through the act and agrees to go. Before leaving he kneels before the old chef who once gave up his own leg to keep him alive and thanks him for everything, and Zeff sends him off.',
        },
      },
    },
  ],
  'gin': [
    {
      episode: 21,
      chapter: 47,
      value: {
        title: { it: 'Il prigioniero affamato', en: 'The starving prisoner' },
        body: {
          it: 'Gin è prigioniero sulla nave della Marina attraccata al Baratie, e da tre giorni non mangia. Evade, si fa strada tra i marine che lo sorvegliano ed entra nel ristorante a pretendere da mangiare senza un soldo in tasca. [[patty|Paty]] lo picchia e lo butta fuori. Lì [[sanji|Sanji]] gli porta un piatto di cibo, gratis. Gin avverte [[monkey-d-luffy|Rufy]], che lavora lì come mozzo, di non andare nella Rotta Maggiore, per quello che lui stesso ci ha passato. Poi se ne va.',
          en: 'Gin is a prisoner on the Marine ship moored at the Baratie, and he has not eaten for three days. He breaks out, fights his way past the Marines guarding him and walks into the restaurant demanding food without a coin to his name. [[patty|Patty]] beats him and throws him out. There [[sanji|Sanji]] brings him a plate of food, free. Gin warns [[monkey-d-luffy|Luffy]], who is working there as a chore boy, not to go to the Grand Line, after what he went through there himself. Then he leaves.',
        },
      },
    },
    {
      episode: 28,
      chapter: 62,
      value: {
        title: { it: 'L’Uomo Demone', en: 'The Man-Demon' },
        body: {
          it: 'Nella battaglia per il Baratie, Gin prende in ostaggio [[zeff|Zef]], così [[sanji|Sanji]] non può difendersi mentre [[pearl|Pearl]] lo picchia. Poi abbatte Pearl lui stesso: Sanji è suo. [[don-krieg|Don Creek]] rivela che il suo comandante in battaglia è chiamato l’Uomo Demone. Gin inchioda Sanji a terra, ma non riesce a finirlo: Sanji è l’unico che sia mai stato gentile con lui. Supplica Creek di risparmiare il ristorante. Creek risponde con una bomba di gas velenoso; Gin lancia la propria maschera a [[monkey-d-luffy|Rufy]] e respira il veleno.',
          en: 'In the battle for the Baratie, Gin takes [[zeff|Zeff]] hostage, so that [[sanji|Sanji]] cannot fight back while [[pearl|Pearl]] beats him. Then Gin knocks Pearl down himself: Sanji is his. [[don-krieg|Don Krieg]] reveals that his battle commander is known as the Man-Demon. Gin pins Sanji to the deck but cannot finish him: Sanji is the only person who was ever kind to him. He begs Krieg to spare the restaurant. Krieg answers with a poison gas bomb; Gin throws his own mask to [[monkey-d-luffy|Luffy]] and breathes the poison.',
        },
      },
    },
    {
      episode: 29,
      chapter: 67,
      value: {
        title: {
          it: 'Ci vediamo nella Rotta Maggiore',
          en: 'See you on the Grand Line',
        },
        body: {
          it: '[[monkey-d-luffy|Rufy]] ha battuto [[don-krieg|Creek]], e Gin, avvelenato, piange. Creek si rialza e continua a infuriarsi, rifiutando la sconfitta; Gin lo stende con un pugno allo stomaco: hanno perso, e devono ricominciare da capo. Il Baratie dà loro una barca, e Gin porta via Creek e la ciurma. Prima di partire chiede a [[sanji|Sanji]] di dire a Rufy che spera di rivederlo nella Rotta Maggiore.',
          en: '[[monkey-d-luffy|Luffy]] has beaten [[don-krieg|Krieg]], and Gin, poisoned, weeps. Krieg gets back up and goes on raging, refusing to accept defeat; Gin knocks him out with a punch to the stomach: they have lost, and must start again. The Baratie gives them a boat, and Gin carries Krieg and the crew away. Before leaving he asks [[sanji|Sanji]] to tell Luffy he hopes to see him again on the Grand Line.',
        },
      },
    },
    {
      episode: 1150,
      chapter: 1117,
      value: {
        title: { it: 'Ancora vivo', en: 'Still alive' },
        body: {
          it: 'Gin, che aveva lasciato il Baratie avvelenato portando via il suo capitano sconfitto, è vivo. Due anni dopo si trova a Hachinosu, l’isola dei pirati, insieme a [[don-krieg|Don Creek]] e a [[pearl|Pearl]], e come i pirati di tutto il mondo ascolta il messaggio di [[vegapunk|Vegapunk]]. Intorno a loro, i pirati cominciano a sognare tesori sul fondo del mare.',
          en: 'Gin, who left the Baratie poisoned and carrying his beaten captain away, is alive. Two years later he is on Hachinosu, the pirates’ island, with [[don-krieg|Don Krieg]] and [[pearl|Pearl]], and like pirates all over the world he is listening to [[vegapunk|Vegapunk]]’s broadcast. Around them, the pirates start to dream of treasure on the bottom of the sea.',
        },
      },
    },
  ],
  'don-krieg': [
    {
      episode: 22,
      chapter: 50,
      value: {
        event: 'a-cannon-shaped-like-a-lobster',
        title: { it: 'Una ciotola di riso', en: 'A bowl of rice' },
        body: {
          it: 'Don Creek entra al Baratie sorretto da [[gin|Gin]], affamato, e implora da mangiare, promettendo di non attaccare se verrà sfamato. I cuochi rifiutano; [[sanji|Sanji]] gli dà comunque una ciotola di riso. Appena finito di mangiare, Creek colpisce Sanji e pretende cibo per i suoi cento uomini affamati, e poi il ristorante stesso. [[patty|Paty]] gli spara contro un colpo esplosivo, ma la sua armatura d’oro non si scalfisce; dall’armatura spuntano canne di fucile, e Creek apre il fuoco sui cuochi. [[zeff|Zef]] gli dà il cibo.',
          en: 'Don Krieg comes into the Baratie on [[gin|Gin]]’s shoulder, starving, and begs for food, promising not to attack if he is fed. The cooks refuse; [[sanji|Sanji]] gives him a bowl of rice anyway. As soon as he has eaten, Krieg strikes Sanji down and demands food for his hundred starving men, and then the restaurant itself. [[patty|Patty]] fires an explosive at him, but his golden armour does not even dent; gun barrels come out of it, and Krieg opens fire on the cooks. [[zeff|Zeff]] gives him the food.',
        },
      },
    },
    {
      episode: 23,
      chapter: 50,
      value: {
        title: {
          it: 'Di nuovo nella Rotta Maggiore',
          en: 'Back to the Grand Line',
        },
        body: {
          it: 'Tornato sulla sua nave, Creek sfama la ciurma con il cibo di [[zeff|Zef]] e annuncia il piano: torneranno nella Rotta Maggiore, il mare da cui sono appena scampati, con il Baratie come nave ammiraglia. Quando uno dei suoi uomini protesta, Creek gli spara. Poi, mentre i pirati partono all’assalto del ristorante, il loro enorme galeone viene tagliato in due. L’uomo che lo ha fatto li ha seguiti dalla Rotta Maggiore: è lo spadaccino che da solo ha distrutto la flotta di Creek.',
          en: 'Back on his ship, Krieg feeds his crew with [[zeff|Zeff]]’s food and announces the plan: they are going back to the Grand Line, the sea they have only just escaped, with the Baratie as their flagship. When one of his men objects, Krieg shoots him. Then, as his pirates set out to take the restaurant, their huge galleon is cut in two. The man who did it has followed them from the Grand Line: the swordsman who destroyed Krieg’s fleet on his own.',
        },
      },
    },
    {
      episode: 29,
      chapter: 67,
      value: {
        title: { it: 'L’armatura in frantumi', en: 'The armour shatters' },
        body: {
          it: 'Don Creek scaglia contro [[monkey-d-luffy|Rufy]] tutto quello che ha, fino alla sua arma più potente, una grande lancia. Rufy ne spezza la punta, poi manda in frantumi la sua armatura d’oro. L’ultimo trucco di Creek è una rete che cattura Rufy a mezz’aria, perché il ragazzo di gomma affoghi; Rufy libera braccia e gambe e lo stende con un ultimo colpo, poi cade in mare, e [[sanji|Sanji]] si tuffa a riprenderlo. Quando Creek si rialza, fuori di sé, è [[gin|Gin]] a metterlo fuori combattimento e a portarlo via.',
          en: 'Don Krieg throws everything he has at [[monkey-d-luffy|Luffy]], down to his ultimate weapon, a great battle spear. Luffy breaks its tip, then shatters his golden armour. Krieg’s last trick is a net that catches Luffy in mid-air, so that the rubber boy will drown; Luffy frees his arms and legs and knocks him out with one last blow, then falls into the sea, and [[sanji|Sanji]] dives in after him. When Krieg gets back up, out of his mind, it is [[gin|Gin]] who knocks him out and carries him away.',
        },
      },
    },
  ],
  'hatchan': [
    {
      episode: 31,
      chapter: 74,
      value: {
        title: { it: 'Il traghettatore', en: 'The ferryman' },
        body: {
          it: 'Ad Arlong Park, [[arlong|Arlong]] ha appena pagato gli ufficiali della Marina che chiudono un occhio su di lui, e chiama Octy perché li riaccompagni alla loro nave. Octy, un uomo-pesce polpo, scoppia a ridere davanti al capitano: ha la faccia da topo. Arlong lo rimprovera, e Octy porta via i marine dal parco nel suo vaso da polpo.',
          en: 'At Arlong Park, [[arlong|Arlong]] has just paid off the Marine officers who look the other way for him, and calls for Hatchan to ferry them back to their ship. Hatchan, an octopus fish-man, bursts out laughing at their captain: he has the face of a mouse. Arlong scolds him for it, and Hatchan carries the Marines out of the park in his octopus pot.',
        },
      },
    },
    {
      episode: 33,
      chapter: 74,
      value: {
        title: { it: 'Un passaggio per l’ospite', en: 'A lift for the guest' },
        body: {
          it: 'Rimasto ad Arlong Park ad arrostire un maiale, Octy incontra uno spadaccino che scambia per un ospite di Arlong, e gli offre un passaggio fino a Coconut Village. È [[roronoa-zoro|Zoro]], che ha appena steso tutti gli uomini-pesce del parco. Quando Octy torna e trova i compagni a terra, giura vendetta; poi, mentre descrive l’ospite ai compagni, capisce finalmente chi era.',
          en: 'Left behind at Arlong Park to roast a pig, Hatchan meets a swordsman he takes for one of Arlong’s guests, and gives him a ride to Cocoyasi Village. It is [[roronoa-zoro|Zoro]], who has just knocked out every fish-man in the park. When Hatchan gets back and finds his crewmates on the ground, he swears revenge; then, describing the guest to his crewmates, he finally realises who it was.',
        },
      },
    },
    {
      episode: 39,
      chapter: 85,
      value: {
        title: { it: 'Sei spade contro tre', en: 'Six swords against three' },
        body: {
          it: 'Ad Arlong Park Octy affronta [[roronoa-zoro|Zoro]], e all’inizio ha la meglio: Zoro è ancora debole per la ferita che gli ha lasciato [[dracule-mihawk|Mihawk]]. Zoro lo scaraventa sotto un pilastro che crolla; Octy esce dalle macerie con sei spade, una per ogni mano, per farlo a pezzi. Zoro si fa prestare le spade da [[johnny|Johnny]] e [[yosaku|Yosaku]] e, con tre lame contro sei, abbatte il polpo.',
          en: 'At Arlong Park Hatchan faces [[roronoa-zoro|Zoro]], and has the better of him at first: Zoro is still weak from the wound [[dracule-mihawk|Mihawk]] gave him. Zoro throws him under a collapsing pillar; Hatchan comes out of the rubble with six swords, one in each hand, to cut him to pieces. Zoro borrows the swords of [[johnny|Johnny]] and [[yosaku|Yosaku]] and, with three blades against six, brings the octopus down.',
        },
      },
    },
    {
      episode: 388,
      chapter: 493,
      value: {
        title: { it: 'Di nuovo prigioniero', en: 'Captured again' },
        body: {
          it: 'Ora Octy vende takoyaki, e i suoi amici sono [[camie|Kayme]], una sirena, e la sua stella marina [[pappag|Pappagu]]. Quando i due spariscono, dà la colpa ai pirati di Macro, va a cercarli da solo e viene catturato da loro e da una banda loro alleata. Kayme porta i Cappello di Paglia a salvarlo. Octy si sporca di inchiostro per non farsi riconoscere, ma [[sanji|Sanji]] lo inganna e lo fa confessare, e lui dice loro di lasciarlo lì: è una trappola. [[nami|Nami]] decide di salvarlo lo stesso, perché lo hanno promesso a Kayme. Liberato da [[roronoa-zoro|Zoro]], Octy scaccia a pugni Macro e i suoi uomini dalla base della banda.',
          en: 'Hatchan sells takoyaki now, and his friends are [[camie|Camie]], a mermaid, and her starfish [[pappag|Pappag]]. When the two go missing he blames the Macro Pirates, goes after them alone, and is caught by them and a gang they work with. Camie brings the Straw Hats to save him. Hatchan smears himself with ink so they will not know him, but [[sanji|Sanji]] tricks him into owning up, and he tells them to leave him: it is a trap. [[nami|Nami]] decides to save him anyway, because they promised Camie. Freed by [[roronoa-zoro|Zoro]], Hatchan punches Macro and his men out of the gang’s base.',
        },
      },
    },
    {
      episode: 396,
      chapter: 502,
      value: {
        event: 'a-punch-for-a-world-noble',
        title: { it: 'Uno sparo all’asta', en: 'A shot at the auction' },
        body: {
          it: 'All’asta di Sabaody, [[camie|Kayme]], l’amica di Octy, viene venduta come schiava a [[saint-charloss|Sant Charloss]] per cinquecento milioni di berry. Quando [[monkey-d-luffy|Rufy]] irrompe nella sala e corre verso la sua vasca, Octy lo trattiene con tutte e sei le braccia, e la folla capisce che è un uomo-pesce. Charloss gli spara. A terra, Octy impedisce a Rufy di reagire e chiede scusa: un tempo ha fatto cose terribili, e voleva solo rimediare con [[nami|Nami]]. Rufy gli passa accanto e prende a pugni Charloss.',
          en: 'At the Sabaody auction, Hatchan’s friend [[camie|Camie]] is sold as a slave to [[saint-charloss|Saint Charloss]] for five hundred million berries. When [[monkey-d-luffy|Luffy]] crashes in and runs for her tank, Hatchan holds him back with all six arms, and the crowd sees that he is a fish-man. Charloss shoots him. On the floor, Hatchan stops Luffy from striking back and apologises: he did terrible things once, and he only wanted to make amends to [[nami|Nami]]. Luffy walks past him and punches Charloss.',
        },
      },
    },
  ],
  'nojiko': [
    {
      episode: 32,
      chapter: 77,
      value: {
        title: { it: 'La sorella di Nami', en: 'Nami’s sister' },
        body: {
          it: 'Nojiko porta [[usopp|Usop]] a casa sua prima che lo trovino gli uomini-pesce, e gli dice quello che lui non vuole sentire: [[nami|Nami]] lavora per [[arlong|Arlong]], e Nojiko è sua sorella. Ogni abitante paga ad Arlong un tributo ogni mese per restare vivo, e un villaggio è già stato distrutto perché uno dei suoi abitanti non poteva pagare. Nascosta con Usop, Nojiko vede Arlong arrivare per uccidere [[genzo|Genzo]], colpevole di tenere delle armi, finché Usop non colpisce Arlong con la sua fionda.',
          en: 'Nojiko takes [[usopp|Usopp]] home before the fish-men find him, and tells him what he does not want to hear: [[nami|Nami]] works for [[arlong|Arlong]], and Nojiko is her sister. Every villager pays Arlong a tribute each month to stay alive, and one village has already been destroyed because one of its people could not pay. Hiding with Usopp, Nojiko watches Arlong come to kill [[genzo|Genzo]] for keeping weapons, until Usopp hits Arlong with his slingshot.',
        },
      },
    },
    {
      episode: 37,
      chapter: 84,
      value: {
        title: { it: 'Un colpo alla schiena', en: 'Shot in the back' },
        body: {
          it: 'Su soffiata di [[arlong|Arlong]], [[nezumi|Nezumi]], capitano della Marina, arriva con i suoi uomini nel frutteto per sequestrare i soldi che [[nami|Nami]] ha messo da parte per comprare la libertà del villaggio. Nojiko cerca di fermare Nami prima che lo attacchi, e i marine le sparano alla schiena. Sopravvive. Quando il villaggio decide che ne ha avuto abbastanza e marcia su Arlong Park, Nojiko marcia con gli altri.',
          en: 'On [[arlong|Arlong]]’s tip, [[nezumi|Nezumi]], a Marine captain, comes to the orchard with his men to seize the money [[nami|Nami]] has saved to buy the village’s freedom. Nojiko tries to stop Nami before she attacks him, and the Marines shoot her in the back. She survives. When the village decides it has had enough and marches on Arlong Park, Nojiko marches with them.',
        },
      },
    },
    {
      episode: 41,
      chapter: 89,
      value: {
        title: { it: 'Respirare sott’acqua', en: 'Breath under water' },
        body: {
          it: '[[arlong|Arlong]] ha gettato [[monkey-d-luffy|Rufy]], bloccato in un blocco di cemento, sul fondo della vasca di Arlong Park. Nojiko e [[genzo|Genzo]] si tuffano: gli tirano il collo fino alla superficie perché possa respirare, e a turno provano a liberarlo dalla pietra. Quando [[sanji|Sanji]] si immerge per spezzarla, [[hatchan|Octy]] lo insegue; Nojiko si mette in mezzo per fare scudo a Sanji, e le ferite che [[roronoa-zoro|Zoro]] ha lasciato a Octy si riaprono. Sanji libera Rufy.',
          en: '[[arlong|Arlong]] has thrown [[monkey-d-luffy|Luffy]], stuck in a block of concrete, to the bottom of the pool at Arlong Park. Nojiko and [[genzo|Genzo]] dive in: they stretch his neck up to the surface so he can breathe, and take turns trying to free him from the stone. When [[sanji|Sanji]] dives down to break it, [[hatchan|Hatchan]] goes after him; Nojiko puts herself between them to shield Sanji, and Hatchan’s wounds from [[roronoa-zoro|Zoro]] open again. Sanji frees Luffy.',
        },
      },
    },
  ],
  'genzo': [
    {
      episode: 32,
      chapter: 77,
      value: {
        title: { it: 'Armi nascoste', en: 'Hidden weapons' },
        body: {
          it: 'Gli uomini-pesce trovano delle armi nascoste a Coconut Village, e [[arlong|Arlong]] in persona viene a punire Genzo, l’uomo con la girandola sul cappello. Arlong chiama quelle armi una ribellione e si prepara a ucciderlo davanti al villaggio, per ricordare a tutti che resistergli è inutile. Un colpo della fionda di [[usopp|Usop]] colpisce Arlong per primo. Furioso, Arlong strappa una casa da terra e la scaglia contro quella accanto.',
          en: 'The fish-men find weapons hidden in Cocoyasi Village, and [[arlong|Arlong]] himself comes to punish Genzo, the man with a pinwheel on his cap. Arlong calls the weapons a rebellion and prepares to kill him in front of the village, to remind everyone that resisting him is useless. A shot from [[usopp|Usopp]]’s slingshot hits Arlong first. In his rage, Arlong tears a house from the ground and smashes it into the next one.',
        },
      },
    },
    {
      episode: 37,
      chapter: 81,
      value: {
        title: {
          it: 'Quello che il villaggio sapeva',
          en: 'What the village knew',
        },
        body: {
          it: 'Il giorno in cui [[arlong|Arlong]] si prese Nami, Genzo sparò con due pistole per fermarlo, e la lama di [[kuroobi|Kuroobi]] gli lasciò cicatrici su tutto il corpo. Quando seppe che Nami era entrata nella ciurma di Arlong, le disse di non mettere mai più piede al villaggio. Poi [[nojiko|Nojiko]] gli raccontò la verità: Nami stava mettendo da parte i soldi per ricomprare il villaggio. Genzo lo ha tenuto per sé per anni, perché lei non sentisse il peso di tutti. Ora che la Marina le ha portato via i soldi, glielo dice, e il villaggio parte per Arlong Park.',
          en: 'On the day [[arlong|Arlong]] took Nami, Genzo fired two pistols to stop him, and [[kuroobi|Kuroobi]]’s blade left scars all over his body. When he heard Nami had joined Arlong’s crew, he told her never to set foot in the village again. Then [[nojiko|Nojiko]] told him the truth: Nami was saving to buy the village back. Genzo kept it to himself for years, so that she would not feel everyone was counting on her. Now that the Marines have taken her money, he tells her, and the village sets off for Arlong Park.',
        },
      },
    },
    {
      episode: 44,
      chapter: 95,
      value: {
        title: { it: 'La girandola', en: 'The pinwheel' },
        body: {
          it: 'Genzo ha cominciato a portare la girandola sul cappello anni fa, quando Nami era una neonata che piangeva ogni volta che vedeva la sua faccia severa: la girandola la faceva ridere. Ora Arlong è stato sconfitto e il villaggio festeggia. Sulla tomba di [[bell-mere|Bellmer]], Genzo dice a [[monkey-d-luffy|Rufy]] che se mai toglierà il sorriso a Nami, lo ucciderà. Quando [[nami|Nami]] è partita con i Cappello di Paglia, Genzo dice di non aver più bisogno della girandola, e la lascia sulla tomba di Bellmer.',
          en: 'Genzo started wearing the pinwheel on his cap years ago, when Nami was a baby who cried every time she saw his stern face: the pinwheel made her laugh. Now Arlong has been beaten and the village is celebrating. At [[bell-mere|Bell-mère]]’s grave, Genzo tells [[monkey-d-luffy|Luffy]] that if he ever takes Nami’s smile away, he will kill him. Once [[nami|Nami]] has sailed away with the Straw Hats, Genzo says he has no more need of the pinwheel, and leaves it on Bell-mère’s grave.',
        },
      },
    },
  ],
  'bell-mere': [
    {
      episode: 34,
      chapter: 78,
      value: {
        title: {
          it: 'La donna che le crebbe',
          en: 'The woman who raised them',
        },
        body: {
          it: '[[nami|Nami]] ha detto ai Cappello di Paglia di lasciare la sua isola, e [[monkey-d-luffy|Rufy]] si è sdraiato in mezzo alla strada a dormire. Dopo aver parlato con la sorella, [[nojiko|Nojiko]] va dalla ciurma a raccontare quello che Nami non racconterà mai: il suo passato. Tutto comincia, dice, da Bellmer, la donna che ha cresciuto lei e Nami a Coconut Village.',
          en: '[[nami|Nami]] has told the Straw Hats to leave her island, and [[monkey-d-luffy|Luffy]] has lain down in the road to sleep. After talking with her sister, [[nojiko|Nojiko]] goes to the crew to tell them what Nami never will: her past. It all begins, she says, with Bell-mère, the woman who raised her and Nami in Cocoyasi Village.',
        },
      },
    },
    {
      episode: 35,
      chapter: 78,
      value: {
        title: { it: 'Mandarini', en: 'Mikans' },
        body: {
          it: 'Bellmer era una marine. In una guerra oltremare trovò due orfane, [[nojiko|Nojiko]] e la piccola [[nami|Nami]], e le portò a casa, a Coconut Village, dove le crebbe come figlie sue nel suo frutteto di mandarini. Sono povere: lei mangia solo mandarini perché le bambine possano mangiare. Quando Nami rifiuta l’ennesimo vestito usato di Nojiko e dice che Nojiko non è la sua vera sorella, Bellmer le dà uno schiaffo, e Nami scappa di casa. Bellmer se ne pente subito, e spende i soldi che non ha per preparare il piatto preferito di Nami. È il giorno in cui arriva [[arlong|Arlong]].',
          en: 'Bell-mère was a Marine. In a war overseas she found two orphans, [[nojiko|Nojiko]] and the baby [[nami|Nami]], and brought them home to Cocoyasi Village, where she raised them as her own on her mikan grove. They are poor: she eats nothing but mikans so the girls can eat. When Nami refuses yet another of Nojiko’s hand-me-down dresses and says Nojiko is not her real sister, Bell-mère slaps her, and Nami runs away. Bell-mère regrets it at once, and spends money she does not have on Nami’s favourite meal. It is the day [[arlong|Arlong]] arrives.',
        },
      },
    },
    {
      episode: 36,
      chapter: 78,
      value: {
        title: { it: 'Il prezzo di una madre', en: 'A mother’s price' },
        body: {
          it: 'Gli uomini-pesce trovano la casa di Bellmer seguendo il fumo della sua cucina. Quando [[arlong|Arlong]] bussa, lei lo atterra e gli punta il fucile in bocca; lui ne addenta la canna e le schiaccia il braccio a terra. Arlong pretende un tributo da ogni adulto e da ogni bambino dell’isola, e Bellmer non ha abbastanza per pagare per tutte e tre. Potrebbe salvarsi dicendo di non avere figlie. Invece paga per [[nami|Nami]] e [[nojiko|Nojiko]], le chiama sue figlie, e Arlong le spara davanti a loro.',
          en: 'The fish-men find Bell-mère’s house by the smoke from her kitchen. When [[arlong|Arlong]] knocks, she knocks him down and puts her rifle in his mouth; he bites into the barrel and smashes her arm against the ground. Arlong demands a tribute for every adult and every child on the island, and Bell-mère does not have enough to pay for all three of them. She could save herself by saying she has no daughters. Instead she pays for [[nami|Nami]] and [[nojiko|Nojiko]], calls them her daughters, and Arlong shoots her in front of them.',
        },
      },
    },
  ],
  'nezumi': [
    {
      episode: 36,
      chapter: 84,
      value: {
        title: { it: 'Refurtiva', en: 'Stolen goods' },
        body: {
          it: 'Nezumi, capitano della Marina, prende soldi da [[arlong|Arlong]] per chiudere un occhio sul suo dominio. Su soffiata di Arlong, arriva con i suoi uomini a casa di [[nami|Nami]] per sequestrare il denaro che lei ha nascosto, che lui chiama refurtiva: da marine, dice, deve confiscarlo.',
          en: 'Nezumi, a Marine captain, takes money from [[arlong|Arlong]] to look the other way. On Arlong’s tip, he comes with his men to [[nami|Nami]]’s house to seize the money she has hidden there, which he calls stolen goods: as a Marine, he says, he must confiscate it.',
        },
      },
    },
    {
      episode: 43,
      chapter: 94,
      value: {
        title: { it: 'Vendetta', en: 'Revenge' },
        body: {
          it: '[[arlong|Arlong]] è caduto, e Nezumi arriva alle rovine di Arlong Park per reclamare le ricchezze dei pirati per la Marina. I Cappello di Paglia non hanno pazienza con lui: lui e i suoi uomini vengono battuti, e deve promettere di restituire il denaro rubato alla gente. Al sicuro, Nezumi giura vendetta su [[monkey-d-luffy|Rufy]]. Tornato alla sua base, denuncia il pirata ai suoi superiori e chiede che venga messa una taglia sulla sua testa.',
          en: '[[arlong|Arlong]] has fallen, and Nezumi arrives at the ruins of Arlong Park to claim the pirates’ riches for the Marines. The Straw Hats have no patience for him: he and his men are beaten, and he has to promise to give the stolen money back to the people. Once out of reach, Nezumi swears revenge on [[monkey-d-luffy|Luffy]]. Back at his base, he reports the pirate to his superiors and asks for him to be put on the wanted list.',
        },
      },
    },
  ],
  'tashigi': [
    {
      episode: 49,
      chapter: 99,
      value: {
        title: { it: 'Le spade famose', en: 'The famous swords' },
        body: {
          it: 'A Rogue Town, una giovane donna con gli occhiali abbatte da sola due pirati con un colpo, poi inciampa e le cadono gli occhiali. [[roronoa-zoro|Zoro]] glieli raccoglie e resta di sasso: ha la faccia di [[kuina|Kuina]], l’amica d’infanzia che ha perso. È Tashigi, al servizio di [[smoker|Smoker]]. All’armeria riconosce a colpo d’occhio la Wado Ichimonji di Zoro come una spada di grande qualità, e gli confida il suo sogno: riprendere tutte le spade famose dalle mani dei criminali. Poi guarda Zoro lanciare in aria la spada maledetta e tendere il braccio: la lama gli cade accanto senza ferirlo.',
          en: 'In Loguetown, a young woman in glasses fells two pirates on her own with one stroke, then trips and drops her glasses. [[roronoa-zoro|Zoro]] picks them up for her and freezes: she has the face of [[kuina|Kuina]], the childhood friend he lost. She is Tashigi, who serves under [[smoker|Smoker]]. At the arms shop she recognises Zoro’s Wado Ichimonji at a glance as one of the great swords, and tells him her dream: to take every famous sword back from the criminals who carry them. Then she watches Zoro toss the cursed sword into the air and hold out his arm; the blade falls past it without a scratch.',
        },
      },
    },
    {
      episode: 53,
      chapter: 100,
      value: {
        title: { it: 'Perché sono una donna', en: 'Because I’m a woman' },
        body: {
          it: 'Mentre i Cappello di Paglia corrono verso la loro nave, Tashigi sbarra la strada a [[roronoa-zoro|Zoro]]: le ha mentito, e lei gli porterà via la Wado Ichimonji. Lui la batte in fretta e fa per andarsene senza finirla. Lei è furiosa: vuole sapere perché, ed è convinta che sia perché è una donna. I pirati fuggono, e Tashigi decide di seguire Zoro nella Rotta Maggiore.',
          en: 'As the Straw Hats run for their ship, Tashigi blocks [[roronoa-zoro|Zoro]]’s way: he lied to her, and she will take the Wado Ichimonji from him. He beats her quickly and turns to go without finishing her. She is furious: she demands to know why, sure it is because she is a woman. The pirates escape, and Tashigi resolves to follow Zoro to the Grand Line.',
        },
      },
    },
    {
      episode: 127,
      chapter: 212,
      value: {
        title: { it: 'Quale giustizia', en: 'Whose justice' },
        body: {
          it: 'Quando la pioggia torna ad Alabasta e [[crocodile|Crocodile]] precipita sconfitto, Tashigi arresta davanti a tutti il membro della Flotta dei Sette privo di sensi e gli toglie il titolo. I Cappello di Paglia vengono trovati addormentati in una strada; lei ordina ai suoi uomini di non toccarli. Il giorno dopo fa rapporto a [[smoker|Smoker]] in lacrime: ha aiutato i pirati e li ha lasciati andare, e non sa più cosa sia la giustizia. Lui le dice di diventare più forte. Il Quartier Generale vuole premiarli entrambi con una promozione per la cattura di Crocodile, e Smoker è furioso per l’insabbiamento.',
          en: 'When the rain returns to Alabasta and [[crocodile|Crocodile]] falls from the sky beaten, Tashigi arrests the unconscious Warlord in front of everyone and strips him of his title. The Straw Hats are found asleep in a street; she orders her men not to touch them. The next day she reports to [[smoker|Smoker]] in tears: she helped the pirates and let them go, and she no longer knows what justice is. He tells her to get stronger. Headquarters wants to reward them both with a promotion for bringing Crocodile down, and Smoker is furious at the cover-up.',
        },
      },
    },
    {
      episode: 324,
      chapter: 439,
      value: {
        title: { it: 'La caccia continua', en: 'The hunt goes on' },
        body: {
          it: 'Su un’isola della Rotta Maggiore, [[smoker|Smoker]] ha appena catturato un pirata e non ha faticato per niente. Tashigi gli porta i nuovi manifesti di taglia dei Cappello di Paglia. Smoker le dice che ormai i pirati di tutto il mondo sanno chi sono, e che lui metterà in gioco il proprio orgoglio per schiacciarli nel Nuovo Mondo.',
          en: 'On an island in the Grand Line, [[smoker|Smoker]] has just caught a pirate and found it no trouble at all. Tashigi brings him the Straw Hats’ new wanted posters. Smoker tells her that pirates the world over now know who they are, and that he will stake his pride on crushing them in the New World.',
        },
      },
    },
    {
      episode: 572,
      chapter: 652,
      value: {
        title: { it: 'Il capitano Tashigi', en: 'Captain Tashigi' },
        body: {
          it: 'Due anni dopo, Tashigi è capitano e serve alla base G-5 con [[smoker|Smoker]], ora viceammiraglio. Vicino alla Linea Rossa la loro nave affronta i pirati che risalgono dal mare, e lei devia con la spada una palla di cannone. Due dei suoi uomini la acclamano; lei si mette a sgridarli, ma con gli occhiali sulla fronte rimprovera l’albero maestro, poi li accusa di non rispettarla perché è una donna. Smoker, che sta interrogando dei pirati catturati, le dice di fare silenzio.',
          en: 'Two years later Tashigi is a captain, serving at the G-5 base with [[smoker|Smoker]], now a vice admiral. Near the Red Line their ship takes on pirates rising up from the sea, and she turns an incoming cannonball aside with her sword. Two of her men cheer; she starts to scold them, but with her glasses on her forehead she scolds the mast, then accuses them of not respecting her because she is a woman. Smoker, busy questioning captured pirates, tells her to be quiet.',
        },
      },
    },
    PH_CAGE,
    OUT_OF_THE_CAGE,
  ],
} satisfies Record<string, Timeline<Story>>
