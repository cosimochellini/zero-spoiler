import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the Ministry of Magic and the press.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletMinistryLinks = {
  // amos-diggory
  amosDiggoryCedric: {
    character: 'cedric-diggory',
    type: { en: 'Son he is proud of', it: 'Figlio di cui è fiero' },
    summary: {
      en: 'Amos boasts that Cedric has beaten Harry Potter at Quidditch. Cedric is embarrassed.',
      it: 'Amos si vanta perché Cedric ha battuto Harry Potter a Quidditch. Cedric è imbarazzato.',
    },
  },
  amosDiggoryArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague', it: 'Collega' },
    summary: {
      en: 'Amos and Arthur both work at the Ministry of Magic. They travel to the World Cup together, with their children.',
      it: 'Amos e Arthur lavorano entrambi al Ministero della Magia. Vanno insieme alla Coppa del Mondo, con i figli.',
    },
  },
  amosDiggoryHarry: {
    character: 'harry-potter',
    type: { en: 'Famous boy he meets', it: 'Ragazzo famoso che conosce' },
    summary: {
      en: 'Amos meets Harry on the way to the World Cup, and cannot believe who he is.',
      it: 'Amos conosce Harry mentre vanno alla Coppa del Mondo, e non riesce a credere che sia lui.',
    },
  },
  amosDiggoryWinky: {
    character: 'winky',
    type: { en: 'House-elf he questions', it: 'Elfa domestica che interroga' },
    summary: {
      en: 'Amos finds Winky under the Dark Mark with a wand in her hand. He thinks that she made the Mark.',
      it: 'Amos trova Winky sotto il Marchio Nero con una bacchetta in mano. Pensa che lo abbia evocato lei.',
    },
  },
  amosDiggoryHarryWand: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose wand he tests',
      it: 'Ragazzo di cui esamina la bacchetta',
    },
    summary: {
      en: 'With a spell, Amos discovers that the Dark Mark was made with Harry’s wand.',
      it: 'Con un incantesimo, Amos scopre che il Marchio Nero è stato evocato con la bacchetta di Harry.',
    },
  },
  amosDiggoryMoody: {
    character: 'alastor-moody',
    type: { en: 'Wizard he wants to help', it: 'Mago che vuole aiutare' },
    summary: {
      en: 'Moody gets into trouble just before he starts at Hogwarts. Amos asks Arthur to help him.',
      it: 'Moody si mette nei guai proprio prima di cominciare a Hogwarts. Amos chiede ad Arthur di aiutarlo.',
    },
  },
  amosDiggoryCedricChampion: {
    character: 'cedric-diggory',
    type: { en: 'Son who becomes champion', it: 'Figlio che diventa campione' },
    summary: {
      en: 'Cedric is chosen as Hogwarts champion, and Amos is very proud of him.',
      it: 'Cedric viene scelto come campione di Hogwarts, e Amos è molto fiero di lui.',
    },
  },
  amosDiggoryHarryRude: {
    character: 'harry-potter',
    type: { en: 'Boy he is rude to', it: 'Ragazzo che tratta male' },
    summary: {
      en: 'Amos thinks that Harry has stolen attention from Cedric. Before the third task he is rude to him.',
      it: 'Amos pensa che Harry abbia rubato la scena a Cedric. Prima della terza prova lo tratta male.',
    },
  },
  amosDiggoryMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Witch who gets angry with him',
      it: 'Strega che si arrabbia con lui',
    },
    summary: {
      en: 'Amos is rude to Harry before the third task, and Molly nearly quarrels with him.',
      it: 'Amos tratta male Harry prima della terza prova, e Molly per poco non litiga con lui.',
    },
  },
  amosDiggoryWife: {
    character: 'mrs-diggory',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Amos comes to Hogwarts with his wife to see Cedric’s third task. She stops him when he is rude to Harry.',
      it: 'Amos va a Hogwarts con la moglie per la terza prova di Cedric. Lei lo ferma quando tratta male Harry.',
    },
  },
  amosDiggoryCedricDeath: {
    character: 'cedric-diggory',
    type: { en: 'Son he loses', it: 'Figlio che perde' },
    summary: {
      en: 'Cedric is killed on the night of the third task. Amos is at Hogwarts when his body is brought back.',
      it: 'Cedric viene ucciso la notte della terza prova. Amos è a Hogwarts quando riportano il suo corpo.',
    },
  },
  amosDiggoryHarryReturn: {
    character: 'harry-potter',
    type: {
      en: 'Boy who brings his son back',
      it: 'Ragazzo che gli riporta il figlio',
    },
    summary: {
      en: 'Harry escapes from Voldemort and brings Cedric’s body back to Hogwarts, to his father.',
      it: 'Harry sfugge a Voldemort e riporta il corpo di Cedric a Hogwarts, da suo padre.',
    },
  },
  amosDiggoryPettigrew: {
    character: 'peter-pettigrew',
    type: { en: 'Wizard who kills his son', it: 'Mago che uccide suo figlio' },
    summary: {
      en: 'Harry and Cedric are carried to a graveyard, and Peter kills Cedric on Voldemort’s orders.',
      it: 'Harry e Cedric vengono trasportati in un cimitero, e Peter uccide Cedric per ordine di Voldemort.',
    },
  },
  amosDiggoryHarryThanks: {
    character: 'harry-potter',
    type: { en: 'Boy he thanks', it: 'Ragazzo che ringrazia' },
    summary: {
      en: 'Amos thanks Harry for bringing Cedric back, and does not blame him. He refuses the prize money Harry offers.',
      it: 'Amos ringrazia Harry per aver riportato Cedric, e non gli dà la colpa. Rifiuta i soldi del premio che Harry gli offre.',
    },
  },
  amosDiggoryWifeGrief: {
    character: 'mrs-diggory',
    type: { en: 'Wife who comforts him', it: 'Moglie che lo consola' },
    summary: {
      en: 'After Cedric’s death, she tells Amos that their son suffered very little, and that he had just won the tournament.',
      it: 'Dopo la morte di Cedric, lei dice ad Amos che il figlio ha sofferto pochissimo, e che aveva appena vinto il torneo.',
    },
  },
  // ludo-bagman
  ludoBagmanArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Man who did him a favour',
      it: 'Uomo che gli ha fatto un favore',
    },
    summary: {
      en: 'Arthur helped Ludo’s brother out of trouble. To thank him, Ludo got him tickets for the World Cup.',
      it: 'Arthur ha tolto dai guai il fratello di Ludo. Per ringraziarlo, Ludo gli ha procurato i biglietti per la Coppa del Mondo.',
    },
  },
  ludoBagmanOtto: {
    character: 'otto-bagman',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Otto got into trouble over a magic lawnmower. Arthur Weasley helped him, and Ludo has not forgotten.',
      it: 'Otto si è messo nei guai per un tosaerba magico. Arthur Weasley lo ha aiutato, e Ludo non l’ha dimenticato.',
    },
  },
  ludoBagmanFred: {
    character: 'fred-weasley',
    type: { en: 'Boy who bets with him', it: 'Ragazzo che scommette con lui' },
    summary: {
      en: 'At the World Cup Ludo takes a bet from Fred and George. They put in all the money they have.',
      it: 'Alla Coppa del Mondo Ludo accetta una scommessa da Fred e George. I due puntano tutti i loro soldi.',
    },
  },
  ludoBagmanCrouch: {
    character: 'barty-crouch',
    type: { en: 'Colleague he works with', it: 'Collega con cui lavora' },
    summary: {
      en: 'Ludo and Mr Crouch work together on the World Cup, though they are very different.',
      it: 'Ludo e il signor Crouch lavorano insieme alla Coppa del Mondo, anche se sono molto diversi.',
    },
  },
  ludoBagmanBertha: {
    character: 'bertha-jorkins',
    type: {
      en: 'Missing witch from his office',
      it: 'Strega scomparsa del suo ufficio',
    },
    summary: {
      en: 'Bertha, from Ludo’s office, does not come back from her holiday. He thinks that she is only lost.',
      it: 'Bertha, dell’ufficio di Ludo, non torna dalle vacanze. Lui pensa che si sia solo persa.',
    },
  },
  ludoBagmanRoddy: {
    character: 'roddy-pontner',
    type: { en: 'Wizard who bets with him', it: 'Mago che scommette con lui' },
    summary: {
      en: 'Roddy bets Ludo that Bulgaria will score first in the final.',
      it: 'Roddy scommette con Ludo che nella finale sarà la Bulgaria a segnare per prima.',
    },
  },
  ludoBagmanHarry: {
    character: 'harry-potter',
    type: {
      en: 'Champion he is pleased about',
      it: 'Campione che gli fa piacere',
    },
    summary: {
      en: 'Harry’s name comes out of the Goblet of Fire, and Ludo is delighted. He is the one who tells the other champions.',
      it: 'Il nome di Harry esce dal Calice di Fuoco, e Ludo ne è felicissimo. È lui a dirlo agli altri campioni.',
    },
  },
  ludoBagmanHarryHelp: {
    character: 'harry-potter',
    type: {
      en: 'Champion he offers to help',
      it: 'Campione che vuole aiutare',
    },
    summary: {
      en: 'Just before the first task, Ludo offers Harry some advice. Harry says no, because it would be cheating.',
      it: 'Subito prima della prima prova, Ludo offre a Harry dei consigli. Harry rifiuta, perché sarebbe barare.',
    },
  },
  ludoBagmanHarryAgain: {
    character: 'harry-potter',
    type: {
      en: 'Champion he keeps offering to help',
      it: 'Campione che continua a voler aiutare',
    },
    summary: {
      en: 'Ludo offers again to help Harry with the tournament, and Harry refuses again. He does not understand why Ludo cares so much.',
      it: 'Ludo si offre di nuovo di aiutare Harry nel torneo, e Harry rifiuta ancora. Non capisce perché Ludo ci tenga tanto.',
    },
  },
  ludoBagmanRita: {
    character: 'rita-skeeter',
    type: {
      en: 'Reporter who is curious about him',
      it: 'Giornalista incuriosita da lui',
    },
    summary: {
      en: 'Rita sees Ludo with a group of angry goblins, and wants to write about it.',
      it: 'Rita vede Ludo con un gruppo di folletti arrabbiati, e vuole scriverci un articolo.',
    },
  },
  ludoBagmanRookwood: {
    character: 'augustus-rookwood',
    type: {
      en: 'Death Eater he gave information to',
      it: 'Mangiamorte a cui diede informazioni',
    },
    summary: {
      en: 'Years ago Ludo passed information to Rookwood, a friend of his father. He says that he did not know he was a Death Eater.',
      it: 'Anni fa Ludo passò informazioni a Rookwood, un amico di suo padre. Dice che non sapeva che fosse un Mangiamorte.',
    },
  },
  ludoBagmanCrouchTrial: {
    character: 'barty-crouch',
    type: {
      en: 'Judge who wanted him in prison',
      it: 'Giudice che lo voleva in prigione',
    },
    summary: {
      en: 'Mr Crouch once put Ludo on trial. The court loved Ludo as a Quidditch player, and let him go.',
      it: 'Una volta il signor Crouch processò Ludo. Il tribunale lo amava come giocatore di Quidditch, e lo lasciò andare.',
    },
  },
  ludoBagmanGeorge: {
    character: 'george-weasley',
    type: { en: 'Boy he cheats', it: 'Ragazzo che imbroglia' },
    summary: {
      en: 'Ludo pays Fred and George’s bet with gold that vanishes. All year they ask for their money, and he never gives it back.',
      it: 'Ludo paga la scommessa di Fred e George con oro che svanisce. Per tutto l’anno loro chiedono i soldi, e lui non li restituisce.',
    },
  },
  ludoBagmanHarryBet: {
    character: 'harry-potter',
    type: { en: 'Champion he bets on', it: 'Campione su cui scommette' },
    summary: {
      en: 'Ludo owes money to the goblins, and bets with them that Harry will win the tournament. That is why he tried to help him.',
      it: 'Ludo deve dei soldi ai folletti, e scommette con loro che Harry vincerà il torneo. Per questo ha cercato di aiutarlo.',
    },
  },
  ludoBagmanCedric: {
    character: 'cedric-diggory',
    type: {
      en: 'Champion who makes him lose',
      it: 'Campione che lo fa perdere',
    },
    summary: {
      en: 'Cedric and Harry reach the cup together. The goblins say that it is a draw and that Ludo has lost his bet, so he runs away.',
      it: 'Cedric e Harry arrivano insieme alla coppa. Per i folletti è un pareggio e Ludo ha perso la scommessa, così lui scappa.',
    },
  },
  // bertha-jorkins
  berthaJorkinsVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Wizard who kills her', it: 'Mago che la uccide' },
    summary: {
      en: 'Voldemort gets useful information out of Bertha, then kills her.',
      it: 'Voldemort ottiene da Bertha informazioni utili, poi la uccide.',
    },
  },
  berthaJorkinsPeter: {
    character: 'peter-pettigrew',
    type: {
      en: 'Servant who would have let her go',
      it: 'Servo che l’avrebbe lasciata andare',
    },
    summary: {
      en: 'Peter tells Voldemort that they could have changed Bertha’s memory instead of killing her.',
      it: 'Peter dice a Voldemort che avrebbero potuto modificare la memoria di Bertha invece di ucciderla.',
    },
  },
  berthaJorkinsFrank: {
    character: 'frank-bryce',
    type: {
      en: 'Man who hears of her death',
      it: 'Uomo che sente della sua morte',
    },
    summary: {
      en: 'Frank listens at a door, and hears Voldemort talk about the murder of Bertha.',
      it: 'Frank ascolta dietro una porta, e sente Voldemort parlare dell’assassinio di Bertha.',
    },
  },
  berthaJorkinsLudo: {
    character: 'ludo-bagman',
    type: {
      en: 'Boss who is not worried about her',
      it: 'Capo che non si preoccupa per lei',
    },
    summary: {
      en: 'Bertha goes on holiday and does not come back to Ludo’s office. He is not worried.',
      it: 'Bertha parte per le vacanze e non torna nell’ufficio di Ludo. Lui non si preoccupa.',
    },
  },
  berthaJorkinsSirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who knew her at school',
      it: 'Uomo che la conosceva a scuola',
    },
    summary: {
      en: 'Bertha was a few years ahead of Sirius at Hogwarts. He remembers her as very nosy.',
      it: 'A Hogwarts Bertha era qualche anno più avanti di Sirius. Lui la ricorda come una gran ficcanaso.',
    },
  },
  berthaJorkinsDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who remembers her',
      it: 'Preside che si ricorda di lei',
    },
    summary: {
      en: 'In one of his memories, Dumbledore sees Bertha as a student. She complains that a boy has put a hex on her.',
      it: 'In un suo ricordo, Silente rivede Bertha da studentessa. Lei si lamenta perché un ragazzo le ha fatto una fattura.',
    },
  },
  berthaJorkinsFlorence: {
    character: 'florence',
    type: { en: 'Girl she gossiped about', it: 'Ragazza su cui spettegolava' },
    summary: {
      en: 'As a student, Bertha saw a boy kissing Florence and teased him about it. He put a hex on her.',
      it: 'Da studentessa, Bertha vide un ragazzo baciare Florence e lo prese in giro. Lui le fece una fattura.',
    },
  },
  berthaJorkinsPeterTrap: {
    character: 'peter-pettigrew',
    type: {
      en: 'Wizard who leads her into a trap',
      it: 'Mago che la attira in trappola',
    },
    summary: {
      en: 'On holiday in Albania, Bertha meets Peter, who is believed dead. He takes her to Voldemort.',
      it: 'In vacanza in Albania, Bertha incontra Peter, che tutti credono morto. Lui la porta da Voldemort.',
    },
  },
  berthaJorkinsHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she encourages', it: 'Ragazzo che incoraggia' },
    summary: {
      en: 'An echo of Bertha comes out of Voldemort’s wand during his duel with Harry. She tells Harry not to let go.',
      it: 'Durante il duello con Harry, un’eco di Bertha esce dalla bacchetta di Voldemort. Lei dice a Harry di non mollare.',
    },
  },
  berthaJorkinsCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Man who damages her memory',
      it: 'Uomo che le rovina la memoria',
    },
    summary: {
      en: 'Bertha finds out that Mr Crouch hides his son at home. He casts a Memory Charm on her, and she is never the same again.',
      it: 'Bertha scopre che il signor Crouch nasconde il figlio in casa. Lui le lancia un Incantesimo di Memoria, e lei non è più la stessa.',
    },
  },
  berthaJorkinsSon: {
    character: 'mr-crouchs-son',
    type: { en: 'Prisoner she discovers', it: 'Prigioniero che scopre' },
    summary: {
      en: 'Bertha learns that Mr Crouch’s son is alive. Voldemort gets the secret out of her, and goes to free him.',
      it: 'Bertha scopre che il figlio del signor Crouch è vivo. Voldemort le strappa il segreto, e va a liberarlo.',
    },
  },
  // otto-bagman
  ottoBagmanLudo: {
    character: 'ludo-bagman',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Arthur Weasley helped Otto, and Ludo thanked him with tickets for the World Cup.',
      it: 'Arthur Weasley ha aiutato Otto, e Ludo lo ha ringraziato con i biglietti per la Coppa del Mondo.',
    },
  },
  ottoBagmanArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wizard who gets him out of trouble',
      it: 'Mago che lo toglie dai guai',
    },
    summary: {
      en: 'Otto had a lawnmower with magic powers, which is against the rules. Arthur sorted it out for him.',
      it: 'Otto aveva un tosaerba con poteri magici, ed è contro le regole. Arthur ha sistemato la faccenda.',
    },
  },
  // basil
  basilArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague who greets him', it: 'Collega che lo saluta' },
    summary: {
      en: 'Arthur knows Basil from the Ministry of Magic, and says good morning to him at the World Cup.',
      it: 'Arthur conosce Basil dal Ministero della Magia, e gli dà il buongiorno alla Coppa del Mondo.',
    },
  },
  basilAmos: {
    character: 'amos-diggory',
    type: {
      en: 'Visitor he sends to his campsite',
      it: 'Visitatore che manda al suo campeggio',
    },
    summary: {
      en: 'Basil tells Amos and Cedric that they are on Mr Payne’s campsite.',
      it: 'Basil dice ad Amos e Cedric che il loro campeggio è quello del signor Payne.',
    },
  },
  // cuthbert-mockridge
  cuthbertMockridgeArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague who points him out', it: 'Collega che lo indica' },
    summary: {
      en: 'Arthur sees Mockridge go past his tent at the World Cup, and tells the others what his job is.',
      it: 'Arthur vede Mockridge passare davanti alla tenda alla Coppa del Mondo, e spiega agli altri che lavoro fa.',
    },
  },
  // gilbert-wimple
  gilbertWimpleArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague who points him out', it: 'Collega che lo indica' },
    summary: {
      en: 'Arthur shows Wimple to Harry, Ron and Hermione at the World Cup, and explains that he works on experimental charms.',
      it: 'Alla Coppa del Mondo Arthur indica Wimple a Harry, Ron e Hermione, e spiega che si occupa di incantesimi sperimentali.',
    },
  },
  // arnold-peasegood
  arnoldPeasegoodArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague who points him out', it: 'Collega che lo indica' },
    summary: {
      en: 'At the World Cup Arthur explains that Peasegood changes the memory of people who have seen magic.',
      it: 'Alla Coppa del Mondo Arthur spiega che Peasegood modifica la memoria di chi ha visto la magia.',
    },
  },
  // bode
  bodeCroaker: {
    character: 'croaker',
    type: {
      en: 'Colleague with a secret job',
      it: 'Collega con un lavoro segreto',
    },
    summary: {
      en: 'Bode and Croaker both work in the Department of Mysteries. They walk past together at the World Cup.',
      it: 'Bode e Croaker lavorano entrambi nell’Ufficio Misteri. Passano insieme alla Coppa del Mondo.',
    },
  },
  bodeArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague who points him out', it: 'Collega che lo indica' },
    summary: {
      en: 'Arthur works at the same Ministry as Bode, but does not know what he does there.',
      it: 'Arthur lavora nello stesso Ministero di Bode, ma non sa che cosa faccia.',
    },
  },
  // croaker
  croakerBode: {
    character: 'bode',
    type: {
      en: 'Wizard he is with at the World Cup',
      it: 'Mago con cui è alla Coppa del Mondo',
    },
    summary: {
      en: 'Croaker and Bode walk past together at the World Cup. Arthur tells Harry and the others that both of them have secret jobs.',
      it: 'Croaker e Bode passano insieme alla Coppa del Mondo. Arthur dice a Harry e agli altri che tutti e due fanno un lavoro segreto.',
    },
  },
  croakerArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague who points him out', it: 'Collega che lo indica' },
    summary: {
      en: 'Arthur tells Harry and the others that Croaker’s work is top secret.',
      it: 'Arthur dice a Harry e agli altri che il lavoro di Croaker è segretissimo.',
    },
  },
  // ali-bashir
  aliBashirArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Ministry wizard who says no to him',
      it: 'Mago del Ministero che gli dice di no',
    },
    summary: {
      en: 'Bashir keeps asking Arthur to let him sell flying carpets in Britain. Arthur answers that they are banned.',
      it: 'Bashir continua a chiedere ad Arthur di poter vendere tappeti volanti in Gran Bretagna. Arthur risponde che sono vietati.',
    },
  },
  aliBashirCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Ministry wizard who talks about him',
      it: 'Mago del Ministero che parla di lui',
    },
    summary: {
      en: 'Mr Crouch tells Arthur that Bashir is angry about the ban on flying carpets.',
      it: 'Il signor Crouch dice ad Arthur che Bashir è arrabbiato per il divieto sui tappeti volanti.',
    },
  },
  // bulgarian-minister
  bulgarianMinisterFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister he makes fun of',
      it: 'Ministro di cui si prende gioco',
    },
    summary: {
      en: 'All day he lets Fudge talk to him in gestures. After the match he speaks English, and says that it was very funny.',
      it: 'Per tutto il giorno lascia che Caramell gli parli a gesti. Dopo la partita parla in inglese, e dice che è stato molto divertente.',
    },
  },
  bulgarianMinisterHarry: {
    character: 'harry-potter',
    type: { en: 'Famous boy he meets', it: 'Ragazzo famoso che incontra' },
    summary: {
      en: 'Fudge tries to tell him who Harry is. He gets excited when he sees the scar.',
      it: 'Caramell cerca di spiegargli chi è Harry. Lui si emoziona quando vede la cicatrice.',
    },
  },
  bulgarianMinisterKrum: {
    character: 'viktor-krum',
    type: {
      en: 'Seeker of his country’s team',
      it: 'Cercatore della squadra del suo Paese',
    },
    summary: {
      en: 'He watches Krum play in the final. Bulgaria loses, and he says that they fought bravely.',
      it: 'Guarda Krum giocare la finale. La Bulgaria perde, e lui dice che hanno lottato con coraggio.',
    },
  },
  bulgarianMinisterLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Guest in the same box', it: 'Ospite nella stessa tribuna' },
    summary: {
      en: 'Fudge introduces him to Lucius before the final, and gets his name wrong.',
      it: 'Caramell lo presenta a Lucius prima della finale, e sbaglia il suo nome.',
    },
  },
  // boris-the-bewildered
  borisTheBewilderedCedric: {
    character: 'cedric-diggory',
    type: {
      en: 'Student who knows his statue',
      it: 'Studente che conosce la sua statua',
    },
    summary: {
      en: 'Cedric tells Harry to look for the door near the statue of Boris.',
      it: 'Cedric dice a Harry di cercare la porta vicino alla statua di Boris.',
    },
  },
  borisTheBewilderedHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student who has to find his statue',
      it: 'Studente che deve trovare la sua statua',
    },
    summary: {
      en: 'The statue of Boris helps Harry to find the prefects’ bathroom.',
      it: 'La statua di Boris serve a Harry per trovare il bagno dei prefetti.',
    },
  },
  // bozo
  bozoRita: {
    character: 'rita-skeeter',
    type: {
      en: 'Reporter he comes to Hogsmeade with',
      it: 'Giornalista con cui va a Hogsmeade',
    },
    summary: {
      en: 'Bozo is with Rita at the Three Broomsticks in Hogsmeade. She asks him what he thinks of a story on Ludo Bagman.',
      it: 'Bozo è con Rita ai Tre Manici di Scopa, a Hogsmeade. Lei gli chiede che cosa pensa di un articolo su Ludo Bagman.',
    },
  },
  bozoFleur: {
    character: 'fleur-delacour',
    type: {
      en: 'Champion he likes to photograph',
      it: 'Campionessa che ama fotografare',
    },
    summary: {
      en: 'When Bozo photographs the champions, he wants Fleur at the front.',
      it: 'Quando Bozo fotografa i campioni, vuole Fleur in primo piano.',
    },
  },
  bozoLudo: {
    character: 'ludo-bagman',
    type: {
      en: 'Man in Rita’s next story',
      it: 'Uomo del prossimo articolo di Rita',
    },
    summary: {
      en: 'Bozo and Rita have seen Ludo with some goblins, and wonder what is going on.',
      it: 'Bozo e Rita hanno visto Ludo con dei folletti, e si chiedono che cosa succeda.',
    },
  },
  // aberforth-dumbledore
  aberforthDumbledoreAlbus: {
    character: 'albus-dumbledore',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Albus speaks of Aberforth as an example. The newspapers wrote bad things about him, and he went on as usual.',
      it: 'Albus parla di Aberforth come di un esempio. I giornali scrissero male di lui, e lui andò avanti come sempre.',
    },
  },
  aberforthDumbledoreHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who hears his story',
      it: 'Uomo che ascolta la sua storia',
    },
    summary: {
      en: 'Hagrid is hiding in his hut after an article about him. Dumbledore tells him about Aberforth to cheer him up.',
      it: 'Hagrid si nasconde nella capanna dopo un articolo su di lui. Silente gli parla di Aberforth per tirarlo su di morale.',
    },
  },
  // mrs-fudge
  mrsFudgeCornelius: {
    character: 'cornelius-fudge',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mr Crouch names Fudge and his wife together, when he talks about a concert.',
      it: 'Il signor Crouch nomina insieme Caramell e la moglie, quando parla di un concerto.',
    },
  },
  mrsFudgeCrouch: {
    character: 'barty-crouch',
    type: { en: 'Man who talks about her', it: 'Uomo che parla di lei' },
    summary: {
      en: 'Mr Crouch, ill and confused, thinks that he is about to go to a concert with her.',
      it: 'Il signor Crouch, malato e confuso, crede di dover andare a un concerto con lei.',
    },
  },
  // bodrod-the-bearded
  bodrodTheBeardedRon: {
    character: 'ron-weasley',
    type: {
      en: 'Student who uses his name',
      it: 'Studente che usa il suo nome',
    },
    summary: {
      en: 'Ron cannot remember the goblin rebels in his exam. He says that they all have names like Bodrod’s.',
      it: 'All’esame Ron non si ricorda i folletti ribelli. Dice che hanno tutti nomi come quello di Bodrod.',
    },
  },
  bodrodTheBeardedUrg: {
    character: 'urg-the-unclean',
    type: { en: 'Goblin named with him', it: 'Folletto nominato con lui' },
    summary: {
      en: 'Ron gives the names of Bodrod and Urg as two examples of goblin rebels.',
      it: 'Ron fa i nomi di Bodrod e Urg come due esempi di folletti ribelli.',
    },
  },
  // urg-the-unclean
  urgTheUncleanRon: {
    character: 'ron-weasley',
    type: {
      en: 'Student who uses his name',
      it: 'Studente che usa il suo nome',
    },
    summary: {
      en: 'After his History of Magic exam, Ron says that it is easy to make up goblin rebels, with names like Urg’s.',
      it: 'Dopo l’esame di Storia della Magia, Ron dice che è facile inventare dei folletti ribelli, con nomi come quello di Urg.',
    },
  },
  urgTheUncleanBodrod: {
    character: 'bodrod-the-bearded',
    type: { en: 'Goblin named with him', it: 'Folletto nominato con lui' },
    summary: {
      en: 'Ron names Bodrod and Urg together when he talks about his exam.',
      it: 'Ron nomina insieme Bodrod e Urg quando parla del suo esame.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletMinistryLinks

export const gobletMinistryRelationships = {
  'amos-diggory': [
    {
      ...NOT_SHOWN,
      chapter: 63,
      value: [
        links.amosDiggoryCedric,
        links.amosDiggoryArthur,
        links.amosDiggoryHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [
        links.amosDiggoryCedric,
        links.amosDiggoryArthur,
        links.amosDiggoryHarryWand,
        links.amosDiggoryWinky,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 68,
      value: [
        links.amosDiggoryCedric,
        links.amosDiggoryArthur,
        links.amosDiggoryHarryWand,
        links.amosDiggoryWinky,
        links.amosDiggoryMoody,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.amosDiggoryCedricChampion,
        links.amosDiggoryArthur,
        links.amosDiggoryHarryWand,
        links.amosDiggoryWinky,
        links.amosDiggoryMoody,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.amosDiggoryCedricChampion,
        links.amosDiggoryHarryRude,
        links.amosDiggoryWife,
        links.amosDiggoryMolly,
        links.amosDiggoryArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.amosDiggoryCedricDeath,
        links.amosDiggoryHarryReturn,
        links.amosDiggoryPettigrew,
        links.amosDiggoryArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.amosDiggoryCedricDeath,
        links.amosDiggoryHarryThanks,
        links.amosDiggoryWifeGrief,
        links.amosDiggoryPettigrew,
        links.amosDiggoryArthur,
      ],
    },
  ],
  'ludo-bagman': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [links.ludoBagmanArthur, links.ludoBagmanOtto],
    },
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        links.ludoBagmanArthur,
        links.ludoBagmanFred,
        links.ludoBagmanCrouch,
        links.ludoBagmanBertha,
        links.ludoBagmanRoddy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.ludoBagmanHarry,
        links.ludoBagmanArthur,
        links.ludoBagmanFred,
        links.ludoBagmanCrouch,
        links.ludoBagmanBertha,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.ludoBagmanHarryHelp,
        links.ludoBagmanArthur,
        links.ludoBagmanFred,
        links.ludoBagmanCrouch,
        links.ludoBagmanBertha,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.ludoBagmanHarryAgain,
        links.ludoBagmanRita,
        links.ludoBagmanArthur,
        links.ludoBagmanFred,
        links.ludoBagmanCrouch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.ludoBagmanHarryAgain,
        links.ludoBagmanRookwood,
        links.ludoBagmanCrouchTrial,
        links.ludoBagmanRita,
        links.ludoBagmanFred,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.ludoBagmanHarryBet,
        links.ludoBagmanGeorge,
        links.ludoBagmanCedric,
        links.ludoBagmanRookwood,
        links.ludoBagmanCrouchTrial,
      ],
    },
  ],
  'bertha-jorkins': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsPeter,
        links.berthaJorkinsFrank,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsPeter,
        links.berthaJorkinsFrank,
        links.berthaJorkinsLudo,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsPeter,
        links.berthaJorkinsLudo,
        links.berthaJorkinsSirius,
        links.berthaJorkinsFrank,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsLudo,
        links.berthaJorkinsSirius,
        links.berthaJorkinsDumbledore,
        links.berthaJorkinsFlorence,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsPeterTrap,
        links.berthaJorkinsLudo,
        links.berthaJorkinsSirius,
        links.berthaJorkinsDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsPeterTrap,
        links.berthaJorkinsHarry,
        links.berthaJorkinsLudo,
        links.berthaJorkinsSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.berthaJorkinsVoldemort,
        links.berthaJorkinsPeterTrap,
        links.berthaJorkinsCrouch,
        links.berthaJorkinsSon,
        links.berthaJorkinsHarry,
      ],
    },
  ],
  'otto-bagman': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [links.ottoBagmanLudo, links.ottoBagmanArthur],
    },
  ],
  'basil': [
    { ...NOT_SHOWN, chapter: 64, value: [links.basilArthur, links.basilAmos] },
  ],
  'cuthbert-mockridge': [
    { ...NOT_SHOWN, chapter: 64, value: [links.cuthbertMockridgeArthur] },
  ],
  'gilbert-wimple': [
    { ...NOT_SHOWN, chapter: 64, value: [links.gilbertWimpleArthur] },
  ],
  'arnold-peasegood': [
    { ...NOT_SHOWN, chapter: 64, value: [links.arnoldPeasegoodArthur] },
  ],
  'bode': [
    { ...NOT_SHOWN, chapter: 64, value: [links.bodeCroaker, links.bodeArthur] },
  ],
  'croaker': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [links.croakerBode, links.croakerArthur],
    },
  ],
  'ali-bashir': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [links.aliBashirArthur, links.aliBashirCrouch],
    },
  ],
  'bulgarian-minister': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.bulgarianMinisterFudge,
        links.bulgarianMinisterHarry,
        links.bulgarianMinisterKrum,
        links.bulgarianMinisterLucius,
      ],
    },
  ],
  'boris-the-bewildered': [
    { ...NOT_SHOWN, chapter: 80, value: [links.borisTheBewilderedCedric] },
    {
      ...NOT_SHOWN,
      chapter: 82,
      value: [links.borisTheBewilderedHarry, links.borisTheBewilderedCedric],
    },
  ],
  'bozo': [
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [links.bozoRita, links.bozoFleur, links.bozoLudo],
    },
  ],
  'aberforth-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [links.aberforthDumbledoreAlbus, links.aberforthDumbledoreHagrid],
    },
  ],
  'mrs-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 85,
      value: [links.mrsFudgeCornelius, links.mrsFudgeCrouch],
    },
  ],
  'bodrod-the-bearded': [
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [links.bodrodTheBeardedRon, links.bodrodTheBeardedUrg],
    },
  ],
  'urg-the-unclean': [
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [links.urgTheUncleanRon, links.urgTheUncleanBodrod],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
