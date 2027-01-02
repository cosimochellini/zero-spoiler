import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the third story’s leads, of the wizarding world and Hogsmeade.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const azkabanWorldLinks = {
  // sirius-black
  siriusHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man he lends his motorbike to',
      it: 'Uomo a cui presta la motocicletta',
    },
    summary: {
      en: 'Hagrid brings Harry to the Dursleys on a flying motorbike. It is Sirius who lent it to him.',
      it: 'Hagrid porta Harry dai Dursley su una motocicletta volante. È Sirius che gliel’ha prestata.',
    },
  },
  siriusVoldemortStan: {
    character: 'lord-voldemort',
    type: { en: 'Wizard Stan links him to', it: 'Mago a cui Stan lo collega' },
    summary: {
      en: 'On the Knight Bus, Stan tells Harry that Sirius was a follower of Voldemort.',
      it: 'Sul Nottetempo Stan racconta a Harry che Sirius era un seguace di Voldemort.',
    },
  },
  siriusStan: {
    character: 'stan-shunpike',
    type: {
      en: 'Conductor who talks about him',
      it: 'Bigliettaio che parla di lui',
    },
    summary: {
      en: 'Stan tells Harry that Sirius has escaped from Azkaban, the wizards’ prison.',
      it: 'Stan racconta a Harry che Sirius è evaso da Azkaban, la prigione dei maghi.',
    },
  },
  siriusHarryHunted: {
    character: 'harry-potter',
    type: {
      en: 'Boy Arthur wants to keep safe from him',
      it: 'Ragazzo che Arthur vuole proteggere da lui',
    },
    summary: {
      en: 'Harry overhears Arthur and Molly. Arthur says that Sirius has escaped to kill Harry.',
      it: 'Harry sente parlare Arthur e Molly. Arthur dice che Sirius è evaso per uccidere Harry.',
    },
  },
  siriusFatLady: {
    character: 'fat-lady',
    type: { en: 'Portrait he slashes', it: 'Ritratto che squarcia' },
    summary: {
      en: 'Sirius has no password, and the Fat Lady does not let him into Gryffindor Tower. He slashes her painting.',
      it: 'Sirius non ha la parola d’ordine, e la Signora Grassa non lo fa entrare nella Torre di Grifondoro. Lui squarcia il suo quadro.',
    },
  },
  siriusHarryGodson: {
    character: 'harry-potter',
    type: { en: 'Godson', it: 'Figlioccio' },
    summary: {
      en: 'Sirius is Harry’s godfather. Harry finds out by listening in secret at the Three Broomsticks.',
      it: 'Sirius è il padrino di Harry. Harry lo scopre ascoltando di nascosto ai Tre Manici di Scopa.',
    },
  },
  siriusJamesFriend: {
    character: 'james-potter',
    type: { en: 'School friend', it: 'Amico di scuola' },
    summary: {
      en: 'James and Sirius are close friends at Hogwarts. Fudge says that Sirius then told Voldemort where James was hiding.',
      it: 'James e Sirius sono grandi amici a Hogwarts. Caramell dice che poi Sirius ha rivelato a Voldemort dove si nascondeva James.',
    },
  },
  siriusPeterStreet: {
    character: 'peter-pettigrew',
    type: {
      en: 'School friend who goes after him',
      it: 'Amico di scuola che lo affronta',
    },
    summary: {
      en: 'Peter confronts Sirius after the death of James and Lily. Fudge says that Sirius killed him.',
      it: 'Peter affronta Sirius dopo la morte di James e Lily. Caramell dice che Sirius lo ha ucciso.',
    },
  },
  siriusHagridNight: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he asks for Harry', it: 'Uomo a cui chiede Harry' },
    summary: {
      en: 'On the night James and Lily die, Sirius asks Hagrid to give him Harry. Hagrid refuses, and Sirius leaves him his motorbike.',
      it: 'La notte in cui muoiono James e Lily, Sirius chiede a Hagrid di affidargli Harry. Hagrid rifiuta, e Sirius gli lascia la sua motocicletta.',
    },
  },
  siriusVoldemortFudge: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard Fudge links him to',
      it: 'Mago a cui Caramell lo collega',
    },
    summary: {
      en: 'Fudge tells Madam Rosmerta that Sirius gave James and Lily away to Voldemort.',
      it: 'Caramell racconta a Madama Rosmerta che Sirius ha consegnato James e Lily a Voldemort.',
    },
  },
  siriusRonKnife: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who finds him by his bed',
      it: 'Ragazzo che se lo trova accanto al letto',
    },
    summary: {
      en: 'Ron wakes up in the night and sees Sirius beside his bed with a knife. He screams, and Sirius runs away.',
      it: 'Ron si sveglia di notte e vede Sirius accanto al suo letto con un coltello. Urla, e Sirius scappa.',
    },
  },
  siriusHarryShack: {
    character: 'harry-potter',
    type: {
      en: 'Godson who wants revenge',
      it: 'Figlioccio che vuole vendicarsi',
    },
    summary: {
      en: 'Harry finds Sirius in the Shrieking Shack. He blames him for his parents’ death, and knocks him down.',
      it: 'Harry trova Sirius nella Stamberga Strillante. Lo ritiene colpevole della morte dei suoi genitori, e lo butta a terra.',
    },
  },
  siriusLupinHug: {
    character: 'remus-lupin',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'Lupin finds Sirius in the Shrieking Shack and embraces him.',
      it: 'Lupin trova Sirius nella Stamberga Strillante e lo abbraccia.',
    },
  },
  siriusRonDog: {
    character: 'ron-weasley',
    type: { en: 'Boy he drags away', it: 'Ragazzo che trascina via' },
    summary: {
      en: 'Sirius can turn into a big black dog. In that shape he drags Ron under the Whomping Willow.',
      it: 'Sirius sa trasformarsi in un grosso cane nero. In quella forma trascina Ron sotto il Platano Picchiatore.',
    },
  },
  siriusSnape: {
    character: 'severus-snape',
    type: { en: 'Enemy since school', it: 'Nemico dai tempi della scuola' },
    summary: {
      en: 'As a student, Sirius tells Snape how to follow Lupin on the night of a full moon. James stops Snape in time.',
      it: 'Da studente, Sirius spiega a Piton come seguire Lupin in una notte di luna piena. James ferma Piton in tempo.',
    },
  },
  siriusHarryTruth: {
    character: 'harry-potter',
    type: { en: 'Godson who believes him', it: 'Figlioccio che gli crede' },
    summary: {
      en: 'Harry learns that Sirius never betrayed James and Lily. Even so, Harry does not let him kill Peter.',
      it: 'Harry scopre che Sirius non ha mai tradito James e Lily. Però non gli lascia uccidere Peter.',
    },
  },
  siriusPeterTraitor: {
    character: 'peter-pettigrew',
    type: {
      en: 'Friend who puts the blame on him',
      it: 'Amico che fa ricadere la colpa su di lui',
    },
    summary: {
      en: 'Peter is the one who betrays James and Lily. He fakes his own death, and Sirius goes to prison for it.',
      it: 'È Peter a tradire James e Lily. Si finge morto, e al suo posto va in prigione Sirius.',
    },
  },
  siriusJamesLoyal: {
    character: 'james-potter',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'James makes Sirius Harry’s godfather. Sirius says that he would have died rather than betray him.',
      it: 'James sceglie Sirius come padrino di Harry. Sirius dice che sarebbe morto piuttosto che tradirlo.',
    },
  },
  siriusLupinTruth: {
    character: 'remus-lupin',
    type: { en: 'Friend he finds again', it: 'Amico che ritrova' },
    summary: {
      en: 'For years Lupin thinks that Sirius is guilty. When he learns the truth, the two are friends again.',
      it: 'Per anni Lupin pensa che Sirius sia colpevole. Quando scopre la verità, i due tornano amici.',
    },
  },
  siriusCrookshanks: {
    character: 'crookshanks',
    type: { en: 'Cat who helps him', it: 'Gatto che lo aiuta' },
    summary: {
      en: 'Crookshanks understands that the black dog is not a dog. He steals the passwords to Gryffindor Tower for Sirius.',
      it: 'Grattastinchi capisce che il cane nero non è un cane. Ruba per Sirius le parole d’ordine della Torre di Grifondoro.',
    },
  },
  siriusHarryHome: {
    character: 'harry-potter',
    type: {
      en: 'Godson he offers a home',
      it: 'Figlioccio a cui offre una casa',
    },
    summary: {
      en: 'Sirius asks Harry if he would like to come and live with him. Harry says yes at once.',
      it: 'Sirius chiede a Harry se vuole andare a vivere con lui. Harry dice subito di sì.',
    },
  },
  siriusHarryRescue: {
    character: 'harry-potter',
    type: { en: 'Godson who saves him', it: 'Figlioccio che lo salva' },
    summary: {
      en: 'Harry drives the Dementors away from Sirius. Then he flies to the tower where Sirius is locked up, and sets him free.',
      it: 'Harry allontana i Dissennatori da Sirius. Poi vola fino alla torre dove Sirius è rinchiuso, e lo libera.',
    },
  },
  siriusHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who helps to free him',
      it: 'Ragazza che aiuta a liberarlo',
    },
    summary: {
      en: 'With her Time-Turner, Hermione goes back three hours with Harry. Together they get Sirius out of the tower.',
      it: 'Con la sua Giratempo, Hermione torna indietro di tre ore insieme a Harry. I due fanno uscire Sirius dalla torre.',
    },
  },
  siriusBuckbeak: {
    character: 'buckbeak',
    type: { en: 'Hippogriff he escapes on', it: 'Ippogrifo su cui fugge' },
    summary: {
      en: 'Harry and Hermione save Buckbeak from his execution, and Sirius flies away from Hogwarts on his back.',
      it: 'Harry e Hermione salvano Fierobecco dall’esecuzione, e Sirius vola via da Hogwarts in groppa a lui.',
    },
  },
  siriusHarryFirebolt: {
    character: 'harry-potter',
    type: { en: 'Godson who saves him', it: 'Figlioccio che lo salva' },
    summary: {
      en: 'Sirius asks Harry to come and live with him, but that night he has to flee. Harry helps him escape. The Firebolt, Harry’s new broom, is a present from Sirius.',
      it: 'Sirius chiede a Harry di andare a vivere con lui, ma quella notte deve fuggire. Harry lo aiuta a scappare. La Firebolt, la nuova scopa di Harry, è un regalo di Sirius.',
    },
  },
  // aunt-marge
  margeVernonKin: {
    character: 'vernon-dursley',
    type: { en: 'Relative', it: 'Parente' },
    summary: {
      en: 'Marge does not live with Vernon’s family, but she keeps in touch with them.',
      it: 'Marge non vive con la famiglia di Vernon, ma si tiene in contatto con loro.',
    },
  },
  margeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she insults', it: 'Ragazzo che insulta' },
    summary: {
      en: 'At dinner Marge speaks badly of Harry’s parents. He loses control of his magic, and she swells up like a balloon.',
      it: 'A cena Marge parla male dei genitori di Harry. Lui perde il controllo della sua magia, e lei si gonfia come un pallone.',
    },
  },
  margeVernon: {
    character: 'vernon-dursley',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Marge comes to visit her brother. When she floats up into the air, Vernon tries in vain to hold her down.',
      it: 'Marge va a trovare il fratello. Quando si solleva in aria, Vernon cerca inutilmente di tenerla giù.',
    },
  },
  margeDudley: {
    character: 'dudley-dursley',
    type: { en: 'Nephew she adores', it: 'Nipote che adora' },
    summary: {
      en: 'Marge is as fond of Dudley as she is unkind to Harry.',
      it: 'Marge è tanto affezionata a Dudley quanto è cattiva con Harry.',
    },
  },
  margeRipper: {
    character: 'ripper',
    type: { en: 'Dog she spoils', it: 'Cane che vizia' },
    summary: {
      en: 'Marge has twelve dogs. Ripper is the one she takes with her to Privet Drive.',
      it: 'Marge ha dodici cani. Squarta è quello che porta con sé a Privet Drive.',
    },
  },
  margeJames: {
    character: 'james-potter',
    type: { en: 'Man she speaks badly of', it: 'Uomo di cui parla male' },
    summary: {
      en: 'Marge calls Harry’s father a drunk, in front of Harry.',
      it: 'Marge dà dell’ubriacone al padre di Harry, davanti a lui.',
    },
  },
  margeHarryForgets: {
    character: 'harry-potter',
    type: {
      en: 'Boy who makes her swell up',
      it: 'Ragazzo che la fa gonfiare',
    },
    summary: {
      en: 'Marge insults Harry’s parents, and his magic makes her swell up like a balloon. The Ministry of Magic puts her right, and she remembers nothing.',
      it: 'Marge insulta i genitori di Harry, e la magia di lui la fa gonfiare come un pallone. Il Ministero della Magia rimette tutto a posto, e lei non ricorda niente.',
    },
  },
  margeFubster: {
    character: 'colonel-fubster',
    type: {
      en: 'Neighbour who keeps her dogs',
      it: 'Vicino che le tiene i cani',
    },
    summary: {
      en: 'While Marge is at Privet Drive, Colonel Fubster looks after her other dogs.',
      it: 'Mentre Marge è a Privet Drive, il colonnello Fubster bada agli altri suoi cani.',
    },
  },
  // tom-the-barman
  tomHarry: {
    character: 'harry-potter',
    type: {
      en: 'Famous boy who visits his pub',
      it: 'Ragazzo famoso che visita il suo pub',
    },
    summary: {
      en: 'Harry comes into Tom’s pub with Hagrid, and the people there recognise him.',
      it: 'Harry entra nel pub di Tom con Hagrid, e le persone lì dentro lo riconoscono.',
    },
  },
  tomHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Customer', it: 'Cliente' },
    summary: {
      en: 'Hagrid brings Harry to Tom’s pub on the way to Diagon Alley.',
      it: 'Hagrid porta Harry nel pub di Tom, sulla strada per Diagon Alley.',
    },
  },
  tomHarryGuest: {
    character: 'harry-potter',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'Harry runs away from the Dursleys, and the Knight Bus takes him to Tom’s pub. He sleeps there.',
      it: 'Harry scappa dai Dursley, e il Nottetempo lo porta al pub di Tom. Harry dorme lì.',
    },
  },
  tomFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who waits at his pub',
      it: 'Ministro che aspetta nel suo pub',
    },
    summary: {
      en: 'Fudge meets Harry at Tom’s pub, on the night Harry runs away from the Dursleys.',
      it: 'Caramell incontra Harry nel pub di Tom, la notte in cui Harry scappa dai Dursley.',
    },
  },
  // remus-lupin
  lupinHarryTrain: {
    character: 'harry-potter',
    type: {
      en: 'Student he helps on the train',
      it: 'Studente che soccorre sul treno',
    },
    summary: {
      en: 'Harry faints when a Dementor comes into the compartment. Lupin drives it away and gives Harry some chocolate.',
      it: 'Harry sviene quando un Dissennatore entra nello scompartimento. Lupin lo scaccia e dà a Harry del cioccolato.',
    },
  },
  lupinDementors: {
    character: 'dementors',
    type: {
      en: 'Creatures he can drive away',
      it: 'Creature che sa scacciare',
    },
    summary: {
      en: 'On the train to Hogwarts, Lupin makes a Dementor leave with a spell.',
      it: 'Sul treno per Hogwarts Lupin fa andare via un Dissennatore con un incantesimo.',
    },
  },
  lupinDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gives him the post',
      it: 'Preside che gli dà il posto',
    },
    summary: {
      en: 'Dumbledore introduces Lupin to the school as the new Defence Against the Dark Arts teacher.',
      it: 'Silente presenta Lupin alla scuola come nuovo insegnante di Difesa contro le Arti Oscure.',
    },
  },
  lupinNeville: {
    character: 'neville-longbottom',
    type: { en: 'Student he encourages', it: 'Studente che incoraggia' },
    summary: {
      en: 'Lupin picks Neville to be the first to face a Boggart, a creature that takes the shape of what you fear. Neville beats it.',
      it: 'Lupin sceglie Neville per affrontare per primo un Molliccio, una creatura che prende la forma di ciò che temi. Neville lo sconfigge.',
    },
  },
  lupinHarryTea: {
    character: 'harry-potter',
    type: {
      en: 'Student he invites to tea',
      it: 'Studente che invita a prendere il tè',
    },
    summary: {
      en: 'Harry has no permission to go to Hogsmeade. Lupin keeps him company in his office.',
      it: 'Harry non ha il permesso di andare a Hogsmeade. Lupin gli fa compagnia nel suo ufficio.',
    },
  },
  lupinSnapePotion: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who brings him a potion',
      it: 'Insegnante che gli porta una pozione',
    },
    summary: {
      en: 'Lupin is unwell, and Snape makes a potion for him.',
      it: 'Lupin non sta bene, e Piton gli prepara una pozione.',
    },
  },
  lupinHarryPatronus: {
    character: 'harry-potter',
    type: {
      en: 'Student he gives private lessons',
      it: 'Studente a cui dà lezioni private',
    },
    summary: {
      en: 'Harry wants to defend himself against the Dementors. Lupin teaches him the Patronus Charm.',
      it: 'Harry vuole difendersi dai Dissennatori. Lupin gli insegna l’Incanto Patronus.',
    },
  },
  lupinJames: {
    character: 'james-potter',
    type: { en: 'School friend', it: 'Amico di scuola' },
    summary: {
      en: 'During a lesson, Lupin tells Harry that he and James were friends at Hogwarts.',
      it: 'Durante una lezione Lupin racconta a Harry che lui e James erano amici a Hogwarts.',
    },
  },
  lupinSirius: {
    character: 'sirius-black',
    type: {
      en: 'Wizard he knew at school',
      it: 'Mago che ha conosciuto a scuola',
    },
    summary: {
      en: 'Lupin tells Harry that he knew Sirius too, when they were at Hogwarts.',
      it: 'Lupin racconta a Harry di aver conosciuto anche Sirius, quando erano a Hogwarts.',
    },
  },
  lupinHarryMap: {
    character: 'harry-potter',
    type: {
      en: 'Student he takes a map from',
      it: 'Studente a cui toglie una mappa',
    },
    summary: {
      en: 'Lupin gets Harry out of trouble with Snape. Then he takes the Marauder’s Map from him, and scolds him for risking his life.',
      it: 'Lupin toglie Harry dai guai con Piton. Poi gli prende la Mappa del Malandrino, e lo rimprovera perché rischia la vita.',
    },
  },
  lupinHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Student who finds out his secret',
      it: 'Studentessa che scopre il suo segreto',
    },
    summary: {
      en: 'Snape sets an essay on werewolves, and Hermione works out that Lupin is one.',
      it: 'Piton assegna un tema sui lupi mannari, e Hermione capisce che Lupin è uno di loro.',
    },
  },
  lupinSiriusHug: {
    character: 'sirius-black',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'In the Shrieking Shack Lupin helps Sirius up and embraces him.',
      it: 'Nella Stamberga Strillante Lupin aiuta Sirius ad alzarsi e lo abbraccia.',
    },
  },
  lupinJamesAnimals: {
    character: 'james-potter',
    type: {
      en: 'Friend who keeps him company',
      it: 'Amico che gli fa compagnia',
    },
    summary: {
      en: 'James, Sirius and Peter learn to turn into animals, so that Lupin is not alone when he becomes a wolf.',
      it: 'James, Sirius e Peter imparano a trasformarsi in animali, così Lupin non è solo quando diventa un lupo.',
    },
  },
  lupinSnapeWolf: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who makes his potion',
      it: 'Insegnante che gli prepara la pozione',
    },
    summary: {
      en: 'Snape’s potion lets Lupin keep his own mind at the full moon. Snape has held a grudge against him since school.',
      it: 'La pozione di Piton permette a Lupin di restare in sé durante la luna piena. Piton gli porta rancore dai tempi della scuola.',
    },
  },
  lupinDumbledoreBoy: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who lets him study',
      it: 'Preside che lo fa studiare',
    },
    summary: {
      en: 'Lupin is bitten by a werewolf as a child. Dumbledore takes him at Hogwarts all the same.',
      it: 'Da bambino Lupin viene morso da un lupo mannaro. Silente lo accoglie lo stesso a Hogwarts.',
    },
  },
  lupinPeter: {
    character: 'peter-pettigrew',
    type: { en: 'Friend who betrays them', it: 'Amico che li tradisce' },
    summary: {
      en: 'For years Lupin believes that Peter is dead. When he learns that Peter betrayed James and Lily, he is ready to kill him.',
      it: 'Per anni Lupin crede che Peter sia morto. Quando scopre che Peter ha tradito James e Lily, è pronto a ucciderlo.',
    },
  },
  lupinSiriusTruth: {
    character: 'sirius-black',
    type: { en: 'Friend he finds again', it: 'Amico che ritrova' },
    summary: {
      en: 'For years Lupin believes that Sirius is guilty. When he learns the truth, the two are friends again.',
      it: 'Per anni Lupin crede che Sirius sia colpevole. Quando scopre la verità, i due tornano amici.',
    },
  },
  lupinHarryMercy: {
    character: 'harry-potter',
    type: { en: 'Boy who stops him', it: 'Ragazzo che lo ferma' },
    summary: {
      en: 'Lupin and Sirius want to kill Peter. Harry does not want his father’s friends to become killers.',
      it: 'Lupin e Sirius vogliono uccidere Peter. Harry non vuole che gli amici di suo padre diventino degli assassini.',
    },
  },
  lupinHarryTaught: {
    character: 'harry-potter',
    type: {
      en: 'Student he teaches to defend himself',
      it: 'Studente a cui insegna a difendersi',
    },
    summary: {
      en: 'Lupin teaches Harry the Patronus Charm. With it Harry drives the Dementors away from himself and Sirius.',
      it: 'Lupin insegna a Harry l’Incanto Patronus. È così che Harry allontana i Dissennatori da sé e da Sirius.',
    },
  },
  lupinJamesKnown: {
    character: 'james-potter',
    type: { en: 'School friend', it: 'Amico di scuola' },
    summary: {
      en: 'Lupin and James are friends at Hogwarts. Years later Lupin talks about him with Harry.',
      it: 'Lupin e James sono amici a Hogwarts. Anni dopo Lupin parla di lui con Harry.',
    },
  },
  lupinHarryGoodbye: {
    character: 'harry-potter',
    type: {
      en: 'Student he says goodbye to',
      it: 'Studente che saluta prima di partire',
    },
    summary: {
      en: 'Lupin taught Harry to drive away the Dementors. Before he leaves Hogwarts he gives him back the Marauder’s Map.',
      it: 'Lupin ha insegnato a Harry a scacciare i Dissennatori. Prima di lasciare Hogwarts gli restituisce la Mappa del Malandrino.',
    },
  },
  lupinSnapeTells: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who gives away his secret',
      it: 'Insegnante che svela il suo segreto',
    },
    summary: {
      en: 'Snape tells the Slytherins that Lupin is a werewolf, and Lupin gives up his post.',
      it: 'Piton rivela ai Serpeverde che Lupin è un lupo mannaro, e Lupin lascia il suo posto.',
    },
  },
  // sybill-trelawney
  trelawneyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student whose death she foretells',
      it: 'Studente a cui predice la morte',
    },
    summary: {
      en: 'At their first lesson Trelawney looks into Harry’s teacup and sees the Grim, an omen of death.',
      it: 'Alla prima lezione la Cooman guarda nella tazza di Harry e vede il Gramo, un presagio di morte.',
    },
  },
  trelawneyNeville: {
    character: 'neville-longbottom',
    type: {
      en: 'Student who breaks her cups',
      it: 'Studente che le rompe le tazze',
    },
    summary: {
      en: 'Trelawney tells Neville that he is going to break a cup. Soon after, he does.',
      it: 'La Cooman dice a Neville che romperà una tazza. Poco dopo lui la rompe.',
    },
  },
  trelawneyMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Colleague who does not believe her',
      it: 'Collega che non le crede',
    },
    summary: {
      en: 'McGonagall tells Harry that Trelawney foretells a student’s death every year, and that nobody has died yet.',
      it: 'La McGranitt dice a Harry che la Cooman predice ogni anno la morte di uno studente, e che finora non è morto nessuno.',
    },
  },
  trelawneyLavender: {
    character: 'lavender-brown',
    type: { en: 'Student who believes her', it: 'Studentessa che le crede' },
    summary: {
      en: 'Trelawney warns Lavender that something she dreads will happen on 16 October. That day Lavender hears that her rabbit is dead.',
      it: 'La Cooman avverte Lavanda che il 16 ottobre succederà qualcosa che lei teme. Quel giorno Lavanda viene a sapere che il suo coniglio è morto.',
    },
  },
  trelawneyMcGonagallLunch: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Colleague who makes fun of her',
      it: 'Collega che la prende in giro',
    },
    summary: {
      en: 'At Christmas lunch Trelawney is afraid to be the thirteenth at the table. McGonagall has no patience with her.',
      it: 'Al pranzo di Natale la Cooman ha paura di essere la tredicesima a tavola. La McGranitt non ha pazienza con lei.',
    },
  },
  trelawneyDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who welcomes her', it: 'Preside che la accoglie' },
    summary: {
      en: 'Trelawney comes down for Christmas lunch, and Dumbledore gets up to welcome her.',
      it: 'La Cooman scende per il pranzo di Natale, e Silente si alza per accoglierla.',
    },
  },
  trelawneyHermione: {
    character: 'hermione-granger',
    type: { en: 'Student who walks out', it: 'Studentessa che se ne va' },
    summary: {
      en: 'Trelawney offends Hermione in class. Hermione loses her patience and walks out.',
      it: 'La Cooman offende Hermione a lezione. Hermione perde la pazienza e se ne va.',
    },
  },
  trelawneyHarryTrance: {
    character: 'harry-potter',
    type: {
      en: 'Student who hears her prediction',
      it: 'Studente che ascolta la sua profezia',
    },
    summary: {
      en: 'Trelawney saw an omen of death in Harry’s cup. Months later she goes into a trance in front of him and speaks of Voldemort’s servant.',
      it: 'La Cooman ha visto un presagio di morte nella tazza di Harry. Mesi dopo cade in trance davanti a lui e parla del servo di Voldemort.',
    },
  },
  trelawneyVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Wizard in her prediction', it: 'Mago della sua profezia' },
    summary: {
      en: 'In her trance Trelawney says that a servant will go back to his master that night. The master is Voldemort.',
      it: 'In trance la Cooman dice che quella notte un servo tornerà dal suo padrone. Il padrone è Voldemort.',
    },
  },
  trelawneyPeter: {
    character: 'peter-pettigrew',
    type: { en: 'Servant in her prediction', it: 'Servo della sua profezia' },
    summary: {
      en: 'The servant Trelawney speaks of is Peter. He escapes that same night.',
      it: 'Il servo di cui parla la Cooman è Peter. Scappa quella notte stessa.',
    },
  },
  trelawneyDumbledoreSecond: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who counts her real predictions',
      it: 'Preside che conta le sue vere profezie',
    },
    summary: {
      en: 'Harry tells Dumbledore what she said in her trance. Dumbledore says that it is her second real prediction.',
      it: 'Harry racconta a Silente che cosa ha detto lei in trance. Silente dice che è la sua seconda vera profezia.',
    },
  },
  // colonel-fubster
  fubsterMarge: {
    character: 'aunt-marge',
    type: {
      en: 'Neighbour he does favours for',
      it: 'Vicina a cui fa dei favori',
    },
    summary: {
      en: 'The Colonel looks after Marge’s dogs while she is away.',
      it: 'Il colonnello bada ai cani di Marge quando lei non c’è.',
    },
  },
  fubsterRipper: {
    character: 'ripper',
    type: {
      en: 'Dog he does not have to look after',
      it: 'Cane a cui non deve badare',
    },
    summary: {
      en: 'Marge leaves her other dogs with the Colonel, but she takes Ripper with her.',
      it: 'Marge lascia al colonnello gli altri cani, ma Squarta lo porta con sé.',
    },
  },
  // stan-shunpike
  stanHarry: {
    character: 'harry-potter',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'Stan takes Harry on board the Knight Bus at night, when Harry has run away from the Dursleys.',
      it: 'Stan fa salire Harry sul Nottetempo, di notte, quando Harry è scappato dai Dursley.',
    },
  },
  stanErnie: {
    character: 'ernie-prang',
    type: { en: 'Driver he works with', it: 'Autista con cui lavora' },
    summary: {
      en: 'Ernie drives the Knight Bus, and Stan takes care of the passengers.',
      it: 'Ernie guida il Nottetempo, e Stan si occupa dei passeggeri.',
    },
  },
  stanSirius: {
    character: 'sirius-black',
    type: { en: 'Prisoner he talks about', it: 'Prigioniero di cui parla' },
    summary: {
      en: 'Stan tells Harry that Sirius has escaped from Azkaban.',
      it: 'Stan racconta a Harry che Sirius è evaso da Azkaban.',
    },
  },
  stanHarryName: {
    character: 'harry-potter',
    type: {
      en: 'Passenger who gives a false name',
      it: 'Passeggero che dà un nome falso',
    },
    summary: {
      en: 'Harry says that his name is Neville Longbottom, and Stan believes him.',
      it: 'Harry dice di chiamarsi Neville Paciock, e Stan gli crede.',
    },
  },
  stanMarsh: {
    character: 'madam-marsh',
    type: { en: 'Passenger', it: 'Passeggera' },
    summary: {
      en: 'Madam Marsh feels sick on the bus. Stan calls her when they reach her stop.',
      it: 'Madama Marsh sta male sull’autobus. Stan la chiama quando arrivano alla sua fermata.',
    },
  },
  // ernie-prang
  ernieStan: {
    character: 'stan-shunpike',
    type: { en: 'Conductor he works with', it: 'Bigliettaio con cui lavora' },
    summary: {
      en: 'Ernie drives, and Stan does the talking.',
      it: 'Ernie guida, e a parlare ci pensa Stan.',
    },
  },
  ernieHarry: {
    character: 'harry-potter',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'Ernie drives Harry to London on the night he runs away from the Dursleys.',
      it: 'Ernie porta Harry a Londra la notte in cui lui scappa dai Dursley.',
    },
  },
  // madam-marsh
  marshStan: {
    character: 'stan-shunpike',
    type: { en: 'Conductor', it: 'Bigliettaio' },
    summary: {
      en: 'Stan calls Madam Marsh when the bus gets to her stop, Abergavenny.',
      it: 'Stan chiama Madama Marsh quando l’autobus arriva alla sua fermata, Abergavenny.',
    },
  },
  marshErnie: {
    character: 'ernie-prang',
    type: { en: 'Driver', it: 'Autista' },
    summary: {
      en: 'Ernie drives so fast that the objects in the road have to jump aside. Madam Marsh feels sick.',
      it: 'Ernie guida così veloce che gli oggetti sulla strada devono scansarsi. Madama Marsh sta male.',
    },
  },
  marshHarry: {
    character: 'harry-potter',
    type: {
      en: 'Passenger on the same bus',
      it: 'Passeggero dello stesso autobus',
    },
    summary: {
      en: 'Madam Marsh is on the Knight Bus on the night Harry runs away from the Dursleys.',
      it: 'Madama Marsh è sul Nottetempo la notte in cui Harry scappa dai Dursley.',
    },
  },
  // florean-fortescue
  floreanHarry: {
    character: 'harry-potter',
    type: {
      en: 'Customer he helps with his homework',
      it: 'Cliente che aiuta con i compiti',
    },
    summary: {
      en: 'Harry does his homework at Florean’s tables. Florean helps him, and gives him free ice cream.',
      it: 'Harry fa i compiti ai tavoli di Florian. Lui lo aiuta e gli offre il gelato.',
    },
  },
  // madam-rosmerta
  rosmertaFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who talks to her',
      it: 'Ministro che le racconta tutto',
    },
    summary: {
      en: 'Fudge tells Madam Rosmerta that Sirius is to blame for the death of James and Lily.',
      it: 'Caramell dice a Madama Rosmerta che la colpa della morte di James e Lily è di Sirius.',
    },
  },
  rosmertaMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Customer', it: 'Cliente' },
    summary: {
      en: 'McGonagall comes to the Three Broomsticks with Fudge, and talks with Madam Rosmerta about Sirius and Peter.',
      it: 'La McGranitt va ai Tre Manici di Scopa con Caramell, e parla con Madama Rosmerta di Sirius e Peter.',
    },
  },
  rosmertaSirius: {
    character: 'sirius-black',
    type: {
      en: 'Wizard she remembers as a student',
      it: 'Mago che ricorda da studente',
    },
    summary: {
      en: 'Madam Rosmerta remembers Sirius from his years at Hogwarts, when he was friends with James.',
      it: 'Madama Rosmerta si ricorda di Sirius ai tempi di Hogwarts, quando era amico di James.',
    },
  },
  rosmertaDementors: {
    character: 'dementors',
    type: {
      en: 'Creatures who scare her customers',
      it: 'Creature che spaventano i suoi clienti',
    },
    summary: {
      en: 'In the year Sirius escapes, the Dementors search Hogsmeade for him. Madam Rosmerta is angry because they keep people away from her pub.',
      it: 'Nell’anno in cui Sirius evade, i Dissennatori lo cercano a Hogsmeade. Madama Rosmerta è arrabbiata perché tengono la gente lontana dal suo pub.',
    },
  },
  rosmertaHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who listens in secret',
      it: 'Ragazzo che ascolta di nascosto',
    },
    summary: {
      en: 'Harry is hidden in Madam Rosmerta’s pub while Fudge talks to her about Sirius. She does not know it.',
      it: 'Harry è nascosto nel pub di Madama Rosmerta mentre Caramell le parla di Sirius. Lei non lo sa.',
    },
  },
  // macnair
  macnairBuckbeak: {
    character: 'buckbeak',
    type: {
      en: 'Hippogriff he comes to execute',
      it: 'Ippogrifo che viene a giustiziare',
    },
    summary: {
      en: 'Macnair comes to Hagrid’s hut with his axe, at sunset.',
      it: 'Macnair arriva alla capanna di Hagrid con la sua ascia, al tramonto.',
    },
  },
  macnairHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man whose hippogriff is condemned',
      it: 'Uomo a cui hanno condannato l’ippogrifo',
    },
    summary: {
      en: 'Hagrid is in his hut when Macnair arrives to put Buckbeak to death.',
      it: 'Hagrid è nella sua capanna quando Macnair arriva per giustiziare Fierobecco.',
    },
  },
  macnairFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who comes with him',
      it: 'Ministro che viene con lui',
    },
    summary: {
      en: 'Fudge goes to Hagrid’s hut with Macnair, for Buckbeak’s execution.',
      it: 'Caramell va alla capanna di Hagrid con Macnair, per l’esecuzione di Fierobecco.',
    },
  },
  macnairBuckbeakGone: {
    character: 'buckbeak',
    type: { en: 'Hippogriff he does not find', it: 'Ippogrifo che non trova' },
    summary: {
      en: 'Macnair comes to put Buckbeak to death. Harry and Hermione have already taken him away.',
      it: 'Macnair viene per giustiziare Fierobecco. Harry e Hermione lo hanno già portato via.',
    },
  },
  macnairSirius: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner who escapes before he returns',
      it: 'Prigioniero che scappa prima del suo ritorno',
    },
    summary: {
      en: 'Fudge sends Macnair to fetch the Dementors for Sirius. When he comes back with them, Sirius is gone.',
      it: 'Caramell manda Macnair a chiamare i Dissennatori per Sirius. Quando torna con loro, Sirius non c’è più.',
    },
  },
} satisfies Record<string, Relationship>

const links = azkabanWorldLinks

export const azkabanWorldRelationships = {
  'sirius-black': [
    { ...NOT_SHOWN, chapter: 1, value: [links.siriusHagrid] },
    {
      ...NOT_SHOWN,
      chapter: 38,
      value: [links.siriusVoldemortStan, links.siriusStan, links.siriusHagrid],
    },
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        links.siriusHarryHunted,
        links.siriusVoldemortStan,
        links.siriusStan,
        links.siriusHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        links.siriusHarryHunted,
        links.siriusFatLady,
        links.siriusVoldemortStan,
        links.siriusHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        links.siriusHarryGodson,
        links.siriusJamesFriend,
        links.siriusPeterStreet,
        links.siriusVoldemortFudge,
        links.siriusHagridNight,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        links.siriusHarryGodson,
        links.siriusJamesFriend,
        links.siriusPeterStreet,
        links.siriusVoldemortFudge,
        links.siriusRonKnife,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 52,
      value: [
        links.siriusHarryShack,
        links.siriusLupinHug,
        links.siriusRonDog,
        links.siriusJamesFriend,
        links.siriusPeterStreet,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 53,
      value: [
        links.siriusHarryShack,
        links.siriusLupinHug,
        links.siriusRonDog,
        links.siriusSnape,
        links.siriusJamesFriend,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      value: [
        links.siriusHarryTruth,
        links.siriusPeterTraitor,
        links.siriusJamesLoyal,
        links.siriusLupinTruth,
        links.siriusCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 55,
      value: [
        links.siriusHarryHome,
        links.siriusPeterTraitor,
        links.siriusJamesLoyal,
        links.siriusLupinTruth,
        links.siriusCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [
        links.siriusHarryRescue,
        links.siriusBuckbeak,
        links.siriusHermione,
        links.siriusPeterTraitor,
        links.siriusLupinTruth,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      film: 3,
      value: [
        links.siriusHarryFirebolt,
        links.siriusPeterTraitor,
        links.siriusJamesLoyal,
        links.siriusLupinTruth,
        links.siriusBuckbeak,
      ],
    },
  ],
  'aunt-marge': [
    { ...NOT_SHOWN, chapter: 2, film: 1, value: [links.margeVernonKin] },
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: [
        links.margeHarry,
        links.margeVernon,
        links.margeDudley,
        links.margeRipper,
        links.margeJames,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 38,
      value: [
        links.margeHarryForgets,
        links.margeVernon,
        links.margeDudley,
        links.margeRipper,
        links.margeFubster,
      ],
    },
  ],
  'tom-the-barman': [
    {
      episode: 2,
      chapter: 5,
      film: 1,
      value: [links.tomHarry, links.tomHagrid],
    },
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: [links.tomHarryGuest, links.tomFudge, links.tomHagrid],
    },
  ],
  'remus-lupin': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        links.lupinHarryTrain,
        links.lupinDementors,
        links.lupinDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 42,
      value: [
        links.lupinHarryTrain,
        links.lupinNeville,
        links.lupinDementors,
        links.lupinDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        links.lupinHarryTea,
        links.lupinSnapePotion,
        links.lupinNeville,
        links.lupinDementors,
        links.lupinDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        links.lupinHarryPatronus,
        links.lupinJames,
        links.lupinSirius,
        links.lupinSnapePotion,
        links.lupinNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.lupinHarryMap,
        links.lupinJames,
        links.lupinSirius,
        links.lupinSnapePotion,
        links.lupinNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 52,
      value: [
        links.lupinHermione,
        links.lupinSiriusHug,
        links.lupinHarryMap,
        links.lupinJames,
        links.lupinSnapePotion,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 53,
      value: [
        links.lupinJamesAnimals,
        links.lupinSiriusHug,
        links.lupinSnapeWolf,
        links.lupinDumbledoreBoy,
        links.lupinHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      value: [
        links.lupinSiriusTruth,
        links.lupinPeter,
        links.lupinHarryMercy,
        links.lupinJamesAnimals,
        links.lupinSnapeWolf,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.lupinHarryTaught,
        links.lupinSiriusTruth,
        links.lupinPeter,
        links.lupinJamesKnown,
        links.lupinHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.lupinHarryGoodbye,
        links.lupinSiriusTruth,
        links.lupinPeter,
        links.lupinJamesAnimals,
        links.lupinSnapeTells,
      ],
    },
  ],
  'sybill-trelawney': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [
        links.trelawneyHarry,
        links.trelawneyNeville,
        links.trelawneyMcGonagall,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [
        links.trelawneyHarry,
        links.trelawneyLavender,
        links.trelawneyNeville,
        links.trelawneyMcGonagall,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 46,
      value: [
        links.trelawneyHarry,
        links.trelawneyLavender,
        links.trelawneyMcGonagallLunch,
        links.trelawneyDumbledore,
        links.trelawneyNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.trelawneyHermione,
        links.trelawneyHarry,
        links.trelawneyLavender,
        links.trelawneyMcGonagallLunch,
        links.trelawneyDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 51,
      film: 3,
      value: [
        links.trelawneyHarryTrance,
        links.trelawneyVoldemort,
        links.trelawneyHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.trelawneyHarryTrance,
        links.trelawneyPeter,
        links.trelawneyDumbledoreSecond,
        links.trelawneyHermione,
        links.trelawneyLavender,
      ],
    },
  ],
  'colonel-fubster': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      value: [links.fubsterMarge, links.fubsterRipper],
    },
  ],
  'stan-shunpike': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: [links.stanHarry, links.stanErnie, links.stanSirius],
    },
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        links.stanHarryName,
        links.stanErnie,
        links.stanSirius,
        links.stanMarsh,
      ],
    },
  ],
  'ernie-prang': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      film: 3,
      value: [links.ernieStan, links.ernieHarry],
    },
  ],
  'madam-marsh': [
    {
      ...NOT_SHOWN,
      chapter: 38,
      value: [links.marshStan, links.marshErnie, links.marshHarry],
    },
  ],
  'florean-fortescue': [
    { ...NOT_SHOWN, chapter: 39, value: [links.floreanHarry] },
  ],
  'madam-rosmerta': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      film: 3,
      value: [
        links.rosmertaFudge,
        links.rosmertaMcGonagall,
        links.rosmertaSirius,
        links.rosmertaHarry,
        links.rosmertaDementors,
      ],
    },
  ],
  'macnair': [
    {
      ...NOT_SHOWN,
      chapter: 51,
      value: [links.macnairBuckbeak, links.macnairHagrid, links.macnairFudge],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.macnairBuckbeakGone,
        links.macnairHagrid,
        links.macnairFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.macnairBuckbeakGone,
        links.macnairHagrid,
        links.macnairFudge,
        links.macnairSirius,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
