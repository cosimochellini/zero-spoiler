import type { Story } from '~/data/types'

/**
 * The fifth story’s characters in the earlier ones, and its scenes up to chapter 99.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const PHOENIX_OPENING_SCENES = {
  PH1_HANDSHAKES: {
    title: {
      en: 'The man in the violet hat',
      it: 'L’uomo con il cappello viola',
    },
    body: {
      en: 'Once, when [[harry-potter|Harry]] was small, a tiny man in a violet top hat bowed to him in a shop. [[petunia-dursley|Petunia]] was furious. She asked Harry how he knew the man, and then hurried him outside. Years later [[rubeus-hagrid|Hagrid]] takes Harry to the Leaky Cauldron, and Harry meets the same man there. His name is Dedalus Diggle. He is so happy that he shakes Harry’s hand again and again.',
      it: 'Una volta, quando [[harry-potter|Harry]] era piccolo, un ometto con un cappello a cilindro viola gli fece un inchino in un negozio. [[petunia-dursley|Petunia]] si infuriò. Chiese a Harry come facesse a conoscerlo, e poi lo trascinò fuori in fretta. Anni dopo [[rubeus-hagrid|Hagrid]] porta Harry al Paiolo Magico, e lì Harry ritrova lo stesso uomo. Si chiama Dedalus Lux. È così felice che stringe la mano a Harry più e più volte.',
    },
  },
  PH1_TELLTALE: {
    title: { en: 'What Piers saw', it: 'Quello che ha visto Piers' },
    body: {
      en: 'On the morning of [[dudley-dursley|Dudley]]’s birthday, Mrs Polkiss brings her son Piers to the Dursleys’ house. He is Dudley’s best friend, and he is going to the zoo with the family. In the reptile house Piers sees [[harry-potter|Harry]] in front of a snake. A moment later the glass is gone and the snake gets out. Back at home Piers says that Harry was talking to it. Harry gets the longest punishment of his life.',
      it: 'La mattina del compleanno di [[dudley-dursley|Dudley]], la signora Polkiss accompagna suo figlio Piers a casa dei Dursley. È il migliore amico di Dudley, e va allo zoo con la famiglia. Nel rettilario Piers vede [[harry-potter|Harry]] davanti a un serpente. Un attimo dopo il vetro non c’è più e il serpente esce. Tornati a casa, Piers dice che Harry gli stava parlando. Harry riceve la punizione più lunga della sua vita.',
    },
  },
  PH1_HARRYHUNT: {
    title: {
      en: 'The gang’s favourite game',
      it: 'Il gioco preferito della banda',
    },
    body: {
      en: 'The summer holidays have begun, and Gordon, Malcolm and Dennis come to the Dursleys’ house every day. They are in [[dudley-dursley|Dudley]]’s gang with [[piers-polkiss|Piers Polkiss]]. Dudley is the biggest of them all, so he is the leader. Their favourite game is chasing [[harry-potter|Harry]]. He stays out of the house as much as he can, just to keep away from them.',
      it: 'Le vacanze estive sono cominciate, e Gordon, Malcolm e Dennis vengono a casa dei Dursley ogni giorno. Fanno parte della banda di [[dudley-dursley|Dudley]] con [[piers-polkiss|Piers Polkiss]]. Dudley è il più grosso di tutti, quindi il capo è lui. Il loro gioco preferito è dare la caccia a [[harry-potter|Harry]]. Lui resta fuori casa più che può, solo per stare lontano da loro.',
    },
  },
  PH1_BOUNCED: {
    title: { en: 'Out of the window', it: 'Giù dalla finestra' },
    body: {
      en: '[[neville-longbottom|Neville]]’s family is afraid that he has no magic at all. His great-uncle Algie keeps trying to surprise him, hoping to see some. Once he pushes him off a pier, and Neville nearly drowns. When Neville is eight, Algie holds him out of an upstairs window by his ankles. Then somebody offers Algie a meringue, and he lets go. Neville bounces all the way to the road. He is a wizard after all, and the whole family is delighted.',
      it: 'La famiglia di [[neville-longbottom|Neville]] ha paura che lui non abbia nessun potere magico. Il prozio Algie cerca sempre di coglierlo di sorpresa, sperando di vedere una magia. Una volta lo spinge giù da un molo, e Neville quasi annega. Quando Neville ha otto anni, Algie lo tiene per le caviglie fuori da una finestra del piano di sopra. Poi qualcuno gli offre una meringa, e lui molla la presa. Neville rimbalza fino alla strada. Allora è un mago, e tutta la famiglia è felicissima.',
    },
  },
  PH1_REMEMBER: {
    title: {
      en: 'A present for a forgetful boy',
      it: 'Un regalo per un ragazzo smemorato',
    },
    body: {
      en: '[[neville-longbottom|Neville]]’s grandmother knows that he forgets everything. Soon after he starts at Hogwarts, she sends him a small glass ball full of smoke. It turns red when the person who holds it has forgotten something. Neville picks it up, and it turns red at once. He cannot remember what he has forgotten. Later [[draco-malfoy|Draco]] makes fun of the present.',
      it: 'La nonna di [[neville-longbottom|Neville]] sa che lui si dimentica tutto. Poco dopo l’inizio della scuola, gli manda a Hogwarts una piccola sfera di vetro piena di fumo. Diventa rossa quando chi la tiene in mano ha dimenticato qualcosa. Neville la prende, e la sfera diventa subito rossa. Lui però non ricorda che cosa ha dimenticato. Più tardi [[draco-malfoy|Draco]] prende in giro il regalo.',
    },
  },
  PH1_BEHINDSTATUE: {
    title: {
      en: 'The passage behind the statue',
      it: 'Il passaggio dietro la statua',
    },
    body: {
      en: 'There is a statue of Gregory the Smarmy at Hogwarts, and there is a secret behind it. [[fred-weasley|Fred]] and [[george-weasley|George]] found it in their very first week at school: a hidden passage that leads out of the castle. In [[harry-potter|Harry]]’s first year [[lee-jordan|Lee Jordan]] thinks that he has discovered a new one. The twins go to see it, but they suspect that it is the same passage.',
      it: 'A Hogwarts c’è una statua di Gregory il Viscido, e dietro c’è un segreto. [[fred-weasley|Fred]] e [[george-weasley|George]] l’hanno scoperto già nella loro prima settimana di scuola: un passaggio nascosto che porta fuori dal castello. Durante il primo anno di [[harry-potter|Harry]], [[lee-jordan|Lee Jordan]] pensa di averne trovato uno nuovo. I gemelli vanno a vederlo, ma sospettano che sia lo stesso passaggio.',
    },
  },
  PH1_BUFFALO: {
    title: { en: 'One wrong letter', it: 'Una lettera sbagliata' },
    body: {
      en: 'In the Charms lesson [[harry-potter|Harry]]’s class is learning to make feathers fly. Professor [[flitwick|Flitwick]] warns the students to say the words of a spell clearly. He gives the example of the wizard Baruffio. Baruffio said “s” instead of “f” in a spell. He ended up on the floor with a buffalo on his chest.',
      it: 'Nella lezione di Incantesimi la classe di [[harry-potter|Harry]] impara a far volare le piume. Il professor [[flitwick|Vitious]] avverte gli studenti di pronunciare bene le parole degli incantesimi. Fa l’esempio del mago Baruffio. In un incantesimo Baruffio disse “s” invece di “f”. Si ritrovò per terra con un bufalo sul petto.',
    },
  },
  PH1_MARSBRIGHT: {
    title: { en: 'A strange answer', it: 'Una strana risposta' },
    body: {
      en: 'One night [[rubeus-hagrid|Hagrid]] is in the Forbidden Forest with [[harry-potter|Harry]] and [[hermione-granger|Hermione]]. Somebody is attacking the unicorns, and he is looking for one that is hurt. They meet Ronan, a centaur with red hair and a sad voice. Hagrid asks him if he has seen anything strange. Ronan looks at the sky and answers that Mars is bright tonight. Then [[bane|Bane]] arrives, another centaur, and he does not help Hagrid either.',
      it: 'Una notte [[rubeus-hagrid|Hagrid]] è nella Foresta Proibita con [[harry-potter|Harry]] e [[hermione-granger|Hermione]]. Qualcuno attacca gli unicorni, e lui ne cerca uno ferito. Incontrano Conan, un centauro con i capelli rossi e la voce triste. Hagrid gli chiede se ha visto qualcosa di strano. Conan guarda il cielo e risponde che Marte è molto luminoso stasera. Poi arriva [[bane|Cassandro]], un altro centauro, e nemmeno lui aiuta Hagrid.',
    },
  },
  PH1_NORIDING: {
    title: { en: 'No one rides a centaur', it: 'Un centauro non si cavalca' },
    body: {
      en: 'In the Forbidden Forest [[firenze|Firenze]] saves [[harry-potter|Harry]] from a hooded figure and lets him climb on his back. Bane sees them and is furious. He asks Firenze if he is a common mule. Centaurs, he says, must not go against what the stars have foretold, and lost humans are not their business. [[ronan|Ronan]] tries to calm him down. Firenze does not listen to Bane, and carries Harry away to safety.',
      it: 'Nella Foresta Proibita [[firenze|Fiorenzo]] salva [[harry-potter|Harry]] da una figura incappucciata e lo fa salire in groppa. Cassandro li vede e si infuria. Chiede a Fiorenzo se è un mulo qualunque. Dice che i centauri non devono opporsi a ciò che le stelle hanno predetto, e che gli umani smarriti non li riguardano. [[ronan|Conan]] cerca di calmarlo. Fiorenzo non gli dà ascolto, e porta Harry al sicuro.',
    },
  },
  PH1_PREFECTOWL: {
    title: { en: 'An owl for the prefect', it: 'Un gufo per il prefetto' },
    body: {
      en: 'When Percy becomes a prefect, his father [[arthur-weasley|Arthur]] buys him an owl as a reward. The owl is called Hermes, and he belongs only to Percy. There is not much money in the Weasley family, so a new owl is a big present. Percy’s old rat, [[scabbers|Scabbers]], now belongs to [[ron-weasley|Ron]]. The rest of the family sends its letters with [[errol|Errol]], who is very old.',
      it: 'Quando Percy diventa prefetto, suo padre [[arthur-weasley|Arthur]] gli compra un gufo come premio. Il gufo si chiama Hermes, ed è soltanto suo. In casa Weasley i soldi sono pochi, e un gufo nuovo è un grande regalo. Il vecchio topo di Percy, [[scabbers|Crosta]], ora è di [[ron-weasley|Ron]]. Il resto della famiglia spedisce le lettere con [[errol|Errol]], che è molto vecchio.',
    },
  },
  PH1_PARKEVENING: {
    title: { en: 'An evening with the gang', it: 'Una serata con la banda' },
    body: {
      en: 'It is a very hot summer in Little Whinging. In the evenings Piers and Malcolm go around with [[dudley-dursley|Dudley]] and the rest of his gang. They like to pick on smaller children, and lately they have beaten up a boy of ten. One evening [[harry-potter|Harry]] runs into the gang. He is in a bad mood, and soon he and Dudley are quarrelling. Later the two cousins walk home without the others.',
      it: 'A Little Whinging è un’estate caldissima. La sera Piers e Malcolm vanno in giro con [[dudley-dursley|Dudley]] e il resto della sua banda. Si divertono a prendersela con i più piccoli, e da poco hanno picchiato un bambino di dieci anni. Una sera [[harry-potter|Harry]] incontra la banda. È di cattivo umore, e presto lui e Dudley si mettono a litigare. Più tardi i due cugini tornano verso casa senza gli altri.',
    },
  },
  PH1_COLDNIGHT: {
    title: {
      en: 'Cold on a summer evening',
      it: 'Freddo in una sera d’estate',
    },
    body: {
      en: 'Harry and Dudley are walking home after a quarrel. Suddenly the warm evening turns dark and freezing. Two Dementors have come to Little Whinging, a quiet town of Muggles. Dudley cannot see them, and one of them gets hold of him. Harry is not allowed to do magic outside school, but he has no choice. He casts the Patronus Charm and drives them both away. [[mrs-figg|Mrs Figg]] finds the boys there, and Dudley can hardly stand.',
      it: 'Harry e Dudley tornano a casa dopo un litigio. All’improvviso la sera calda diventa buia e gelida. Due Dissennatori sono arrivati a Little Whinging, una tranquilla cittadina di Babbani. Dudley non può vederli, e uno di loro lo afferra. Harry non ha il permesso di fare magie fuori dalla scuola, ma non ha scelta. Lancia l’Incanto Patronus e li mette in fuga tutti e due. La [[mrs-figg|signora Figg]] trova lì i ragazzi, e Dudley si regge a malapena in piedi.',
    },
  },
  PH1_TENYEARSOLD: {
    title: { en: 'Two nights before', it: 'Due sere prima' },
    body: {
      en: 'Mark Evans is ten years old and lives in Little Whinging. One evening he meets [[dudley-dursley|Dudley]] and his gang, and they beat him up. Two days later [[harry-potter|Harry]] asks Dudley about it. Dudley answers that Mark was asking for it, because he had been cheeky to him. Harry is not impressed. Dudley is fifteen and a boxer, and he has his friends with him.',
      it: 'Mark Evans ha dieci anni e vive a Little Whinging. Una sera incontra [[dudley-dursley|Dudley]] e la sua banda, che lo picchiano. Due giorni dopo [[harry-potter|Harry]] ne chiede conto a Dudley. Lui risponde che Mark se l’è cercata, perché gli aveva mancato di rispetto. Harry non è per niente colpito. Dudley ha quindici anni, fa pugilato e ha con sé i suoi amici.',
    },
  },
  PH1_WATERSKI: {
    title: {
      en: 'A funny item on the news',
      it: 'Una notizia buffa al telegiornale',
    },
    body: {
      en: '[[harry-potter|Harry]] is hiding under the Dursleys’ open window. He wants to hear the evening news on television, because he is sure that [[lord-voldemort|Voldemort]] will soon do something terrible. But nothing strange has happened. One of the items is a funny one. The reporter Mary Dorkins talks about Bungy, a budgerigar that has learned to water-ski. It is not the kind of news that Harry was waiting for.',
      it: '[[harry-potter|Harry]] è nascosto sotto la finestra aperta dei Dursley. Vuole ascoltare il telegiornale della sera, perché è sicuro che presto [[lord-voldemort|Voldemort]] farà qualcosa di terribile. Ma non è successo niente di strano. Una delle notizie è buffa. La giornalista Mary Dorkins parla di Bungy, un pappagallino che ha imparato a fare sci d’acqua. Non è il genere di notizia che Harry aspettava.',
    },
  },
  PH1_WATCHING: {
    title: { en: 'The neighbour’s secret', it: 'Il segreto della vicina' },
    body: {
      en: '[[harry-potter|Harry]] has always thought that Mrs Figg was just an old neighbour. Then two Dementors attack him and [[dudley-dursley|Dudley]] near home. Mrs Figg arrives right after. She knows what Dementors are, and she knows about magic. [[albus-dumbledore|Dumbledore]] has asked her to keep an eye on Harry. She walks the boys back to the Dursleys’ house.',
      it: '[[harry-potter|Harry]] ha sempre pensato che la signora Figg fosse solo una vecchia vicina. Poi due Dissennatori attaccano lui e [[dudley-dursley|Dudley]] vicino a casa. La signora Figg arriva subito dopo. Sa che cosa sono i Dissennatori, e sa della magia. È stato [[albus-dumbledore|Silente]] a chiederle di tenere d’occhio Harry. Lei riaccompagna i ragazzi a casa dei Dursley.',
    },
  },
  PH1_CATFOOD: {
    title: {
      en: 'A bag full of cat food',
      it: 'Una borsa piena di cibo per gatti',
    },
    body: {
      en: 'Mundungus is supposed to follow [[harry-potter|Harry]] and protect him. But he hears of some stolen cauldrons for sale, and he leaves. [[mrs-figg|Mrs Figg]] does not trust him, so she has given the same job to her cat, Mr Tibbles. The cat comes to warn her, and she runs out to look for Harry. When Mundungus comes back, she hits him again and again with a bag full of tins of cat food. Then she sends him to tell [[albus-dumbledore|Dumbledore]] everything.',
      it: 'Mundungus dovrebbe seguire [[harry-potter|Harry]] e proteggerlo. Ma sente parlare di certi calderoni rubati in vendita, e se ne va. La [[mrs-figg|signora Figg]] non si fida di lui, e ha dato lo stesso compito al suo gatto, Mr Tibbles. Il gatto corre ad avvertirla, e lei esce a cercare Harry. Quando Mundungus torna, lei lo colpisce più volte con una borsa piena di scatolette per gatti. Poi lo manda a raccontare tutto a [[albus-dumbledore|Silente]].',
    },
  },
  PH1_WANDOUT: {
    title: { en: 'A neighbour in the street', it: 'Un vicino per strada' },
    body: {
      en: '[[harry-potter|Harry]] is helping [[dudley-dursley|Dudley]] home after an attack by Dementors. [[mrs-figg|Mrs Figg]] tells him to keep his wand in his hand, because there may be more of them. Then Mr Prentice comes walking along. He is a Muggle, and Muggles must not see magic. Harry starts to hide the wand. Mrs Figg stops him: she does not care what Mr Prentice sees. It is the danger that worries her.',
      it: '[[harry-potter|Harry]] aiuta [[dudley-dursley|Dudley]] a tornare a casa dopo un attacco dei Dissennatori. La [[mrs-figg|signora Figg]] gli dice di tenere in mano la bacchetta, perché potrebbero essercene altri. Poi per la strada arriva il signor Prentice. È un Babbano, e i Babbani non devono vedere la magia. Harry fa per nascondere la bacchetta. La signora Figg lo ferma: non le importa che cosa vede il signor Prentice. È il pericolo che la preoccupa.',
    },
  },
  PH1_EXPELLED: {
    title: {
      en: 'A letter from the Ministry',
      it: 'Una lettera dal Ministero',
    },
    body: {
      en: '[[harry-potter|Harry]] has just saved [[dudley-dursley|Dudley]] from two Dementors with the Patronus Charm. Almost at once a letter arrives from Mafalda Hopkirk, of the Ministry of Magic. The Ministry already knows about the spell. Harry is under age, and a Muggle was with him. So he is expelled from Hogwarts. [[albus-dumbledore|Dumbledore]] steps in, and the Ministry agrees to wait. There will be a hearing first.',
      it: '[[harry-potter|Harry]] ha appena salvato [[dudley-dursley|Dudley]] da due Dissennatori con l’Incanto Patronus. Quasi subito arriva una lettera di Mafalda Hopkirk, del Ministero della Magia. Il Ministero sa già dell’incantesimo. Harry è minorenne, e con lui c’era un Babbano. Per questo è espulso da Hogwarts. Interviene [[albus-dumbledore|Silente]], e il Ministero accetta di aspettare. Prima ci sarà un’udienza.',
    },
  },
  PH1_REDENVELOPE: {
    title: { en: 'A voice in the kitchen', it: 'Una voce in cucina' },
    body: {
      en: '[[dudley-dursley|Dudley]] is ill after the Dementors’ attack. Vernon blames [[harry-potter|Harry]], and wants to throw him out of the house for good. Then a letter arrives for Petunia, and it is a Howler. It bursts into flames, and a terrible voice fills the kitchen: “Remember my last, Petunia.” Petunia turns pale. She tells Vernon that the boy has to stay. Harry asks her what it means, but she will not explain.',
      it: '[[dudley-dursley|Dudley]] sta male dopo l’attacco dei Dissennatori. Vernon dà la colpa a [[harry-potter|Harry]], e vuole cacciarlo di casa per sempre. Poi arriva una lettera per Petunia, ed è una Strillettera. Prende fuoco, e una voce terribile riempie la cucina: “Ricorda la mia ultima, Petunia.” Petunia impallidisce. Dice a Vernon che il ragazzo deve restare. Harry le chiede che cosa significhi, ma lei non vuole spiegarlo.',
    },
  },
  PH1_BESTLAWN: {
    title: { en: 'A prize for the lawn', it: 'Un premio per il prato' },
    body: {
      en: 'The Dursleys get wonderful news in a letter. They are among the finalists of a competition for the best-kept suburban lawn in England. They dress up and go out to the prize-giving, leaving [[harry-potter|Harry]] in his room. But there is no competition. [[nymphadora-tonks|Tonks]] wrote the letter, to get the whole family out of the house. That same evening a group of witches and wizards comes to take Harry away.',
      it: 'Ai Dursley arriva per lettera una notizia meravigliosa. Sono tra i finalisti di un concorso per il prato più curato d’Inghilterra. Si vestono bene ed escono per andare alla premiazione, lasciando [[harry-potter|Harry]] in camera sua. Ma non c’è nessun concorso. La lettera l’ha scritta [[nymphadora-tonks|Tonks]], per far uscire di casa tutta la famiglia. Quella stessa sera un gruppo di streghe e maghi viene a portare via Harry.',
    },
  },
  PH1_GUARD: {
    title: { en: 'An escort for Harry', it: 'Una scorta per Harry' },
    body: {
      en: 'The Dursleys are out, and [[harry-potter|Harry]] is alone at Privet Drive. A group of witches and wizards comes to fetch him, and Moody is in charge. Tonks and Kingsley are Aurors, and Elphias Doge and Emmeline Vance are with them. Tonks gets angry when she hears her first name: she hates Nymphadora. Moody warns everyone to stay in formation, even if somebody is killed. Then they all take off on their broomsticks, and Harry flies with them.',
      it: 'I Dursley sono fuori, e [[harry-potter|Harry]] è solo a Privet Drive. Un gruppo di streghe e maghi viene a prenderlo, e il capo è Moody. Tonks e Kingsley sono Auror, e con loro ci sono Elphias Doge ed Emmeline Vance. Tonks si arrabbia quando sente il suo nome: Ninfadora non le piace per niente. Moody avverte tutti di restare in formazione, anche se qualcuno viene ucciso. Poi partono tutti sulle scope, e Harry vola con loro.',
    },
  },
  PH1_KITCHENVISIT: {
    title: {
      en: 'Wizards in a Muggle kitchen',
      it: 'Maghi in una cucina babbana',
    },
    body: {
      en: 'A group of witches and wizards has come for [[harry-potter|Harry]], and they wait for him in the Dursleys’ kitchen. [[remus-lupin|Lupin]] introduces everyone. Dedalus has met Harry before and reminds him of it. Sturgis gives him a wink. While Harry packs his trunk, they look around at the strange Muggle things. Sturgis studies the microwave with [[kingsley-shacklebolt|Kingsley]]. Hestia finds a potato peeler in a drawer and thinks that it is very funny.',
      it: 'Un gruppo di streghe e maghi è venuto a prendere [[harry-potter|Harry]], e lo aspetta nella cucina dei Dursley. [[remus-lupin|Lupin]] presenta tutti. Dedalus ha già incontrato Harry e glielo ricorda. Sturgis gli strizza l’occhio. Mentre Harry prepara il baule, loro guardano le strane cose dei Babbani. Sturgis studia il forno a microonde con [[kingsley-shacklebolt|Kingsley]]. Hestia scova un pelapatate in un cassetto, e le sembra buffissimo.',
    },
  },
  PH1_NONEWS: {
    title: { en: 'A summer without news', it: 'Un’estate senza notizie' },
    body: {
      en: 'Harry finds Ron and Hermione at number twelve, Grimmauld Place. They explain that the house is the headquarters of the Order of the Phoenix. It is a secret society, and [[albus-dumbledore|Dumbledore]] founded it the first time they fought [[lord-voldemort|Voldemort]]. Harry is glad to see them, but he is hurt and angry too. He was the one who saw Voldemort come back. All summer his friends have been here together, and they told him nothing.',
      it: 'Harry ritrova Ron e Hermione al numero dodici di Grimmauld Place. Gli spiegano che la casa è il quartier generale dell’Ordine della Fenice. È una società segreta, e [[albus-dumbledore|Silente]] l’ha fondata la prima volta che combatterono contro [[lord-voldemort|Voldemort]]. Harry è contento di vederli, ma è anche ferito e arrabbiato. È stato lui a vedere Voldemort tornare. Per tutta l’estate i suoi amici sono stati lì insieme, e non gli hanno detto niente.',
    },
  },
  PH1_LISTENING: {
    title: { en: 'Ears on a string', it: 'Orecchie con lo spago' },
    body: {
      en: 'The grown-ups hold secret meetings at Grimmauld Place, and nobody tells the Weasley children anything. So Fred and George invent the Extendable Ears. They look like long strings. You put one end in your ear and push the other under a door, and you hear every word. They work well until [[molly-weasley|Molly]] finds out. She is furious and throws away as many as she can find. The twins manage to save a few.',
      it: 'A Grimmauld Place gli adulti fanno riunioni segrete, e nessuno dice niente ai ragazzi Weasley. Così Fred e George inventano le Orecchie Oblunghe. Sembrano lunghi pezzi di spago. Un capo si infila nell’orecchio, l’altro si spinge sotto una porta, e si sente ogni parola. Funzionano bene finché [[molly-weasley|Molly]] non le scopre. È furiosa, e butta via tutte quelle che trova. I gemelli riescono a salvarne qualcuna.',
    },
  },
  PH1_CURTAINS: {
    title: {
      en: 'The woman behind the curtains',
      it: 'La donna dietro le tende',
    },
    body: {
      en: 'At Grimmauld Place everyone has to be quiet in the hall. Tonks trips over an umbrella stand made from a troll’s leg, and it falls with a crash. Two old curtains fly open. Behind them is the portrait of an old woman, who screams insults at everyone in the house. [[sirius-black|Sirius]] runs up and forces the curtains shut. Then he tells [[harry-potter|Harry]] who she is: his mother.',
      it: 'A Grimmauld Place nell’ingresso bisogna fare silenzio. Tonks inciampa in un portaombrelli fatto con la gamba di un troll, che cade con un gran fracasso. Due vecchie tende si spalancano. Dietro c’è il ritratto di una vecchia, che urla insulti a tutti quelli che sono in casa. [[sirius-black|Sirius]] arriva di corsa e richiude le tende a forza. Poi dice a [[harry-potter|Harry]] chi è: sua madre.',
    },
  },
  PH1_JUNIORASSISTANT: {
    title: { en: 'Father and son', it: 'Padre e figlio' },
    body: {
      en: 'Percy has a new job: he is Junior Assistant to the Minister, [[cornelius-fudge|Cornelius Fudge]]. He expects his father to be proud. Instead Arthur thinks that Fudge only wants someone to spy on the family and on [[albus-dumbledore|Dumbledore]]. They have a terrible quarrel. Percy believes the Ministry, not Dumbledore. He packs his things and goes to live in London. His mother [[molly-weasley|Molly]] tries to talk to him, but he shuts the door in her face.',
      it: 'Percy ha un nuovo lavoro: è assistente junior del Ministro, [[cornelius-fudge|Cornelius Caramell]]. Si aspetta che suo padre sia fiero di lui. Arthur invece pensa che Caramell voglia solo qualcuno che spii la famiglia e [[albus-dumbledore|Silente]]. Scoppia una lite terribile. Percy crede al Ministero, non a Silente. Fa le valigie e va a vivere a Londra. Sua madre [[molly-weasley|Molly]] prova a parlargli, ma lui le chiude la porta in faccia.',
    },
  },
  PH1_ENGLISHLESSONS: {
    title: { en: 'Lessons after work', it: 'Lezioni dopo il lavoro' },
    body: {
      en: 'Bill Weasley used to work for Gringotts in Egypt. Now he has asked for a job in London, to be near his family and help the Order of the Phoenix. At the bank he meets Fleur again, who was a champion in the Triwizard Tournament. She works there to improve her English. Bill is giving her private lessons. [[fred-weasley|Fred]] and [[george-weasley|George]] tell [[harry-potter|Harry]] about it, and they find it very funny.',
      it: 'Bill Weasley lavorava per la Gringott in Egitto. Ora ha chiesto un posto a Londra, per stare vicino alla famiglia e aiutare l’Ordine della Fenice. In banca ritrova Fleur, che è stata campionessa al Torneo Tremaghi. Lei lavora lì per migliorare il suo inglese. Bill le dà lezioni private. [[fred-weasley|Fred]] e [[george-weasley|George]] lo raccontano a [[harry-potter|Harry]], e la cosa li diverte molto.',
    },
  },
  PH1_TOADS: {
    title: {
      en: 'The toads that were stolen twice',
      it: 'I rospi rubati due volte',
    },
    body: {
      en: 'At dinner Mundungus tells the Weasley twins about one of his deals. Will had stolen some toads from Warty Harris. Mundungus then stole them from Will. A little later Will came to him and complained: somebody had taken all his toads, and he needed new ones. So Mundungus sold him his own toads, for twice what they were worth. [[fred-weasley|Fred]] and [[george-weasley|George]] laugh until they cry. [[molly-weasley|Molly]] does not.',
      it: 'A cena Mundungus racconta ai gemelli Weasley uno dei suoi affari. Will aveva rubato dei rospi a Warty Harris. Poi Mundungus li ha rubati a Will. Poco dopo Will è venuto da lui a lamentarsi: qualcuno gli aveva preso tutti i rospi, e gliene servivano altri. Così Mundungus gli ha venduto i suoi stessi rospi, al doppio del loro valore. [[fred-weasley|Fred]] e [[george-weasley|George]] ridono fino alle lacrime. [[molly-weasley|Molly]] no.',
    },
  },
  PH1_GOBLINGOLD: {
    title: { en: 'An angry goblin', it: 'Un folletto arrabbiato' },
    body: {
      en: 'The Order of the Phoenix would like to have the goblins on its side. [[bill-weasley|Bill Weasley]] works with them at Gringotts, and he has tried to talk to Ragnok. It did not go well. The goblins won some gold from [[ludo-bagman|Ludo Bagman]], and he never paid them. Ragnok thinks that the Ministry helped to hide it. For the moment he wants nothing to do with wizards.',
      it: 'L’Ordine della Fenice vorrebbe avere i folletti dalla sua parte. [[bill-weasley|Bill Weasley]] lavora con loro alla Gringott, e ha provato a parlare con Ragnok. Non è andata bene. I folletti hanno vinto dell’oro a [[ludo-bagman|Ludo Bagman]], che non li ha mai pagati. Ragnok pensa che il Ministero abbia aiutato a nascondere la cosa. Per il momento non vuole avere niente a che fare con i maghi.',
    },
  },
  PH1_WANDSFOREVERYTHING: {
    title: { en: 'Seventeen at last', it: 'Finalmente diciassette anni' },
    body: {
      en: 'Fred and George have turned seventeen, so they may now do magic outside school. At Grimmauld Place they use their wands for everything, even for things that anyone could do by hand. They do not walk around the house any more: they Apparate, and appear suddenly next to people. Their mother [[molly-weasley|Molly]] loses her patience. Being allowed to use magic, she shouts, does not mean using it all the time.',
      it: 'Fred e George hanno compiuto diciassette anni, e adesso possono fare magie fuori dalla scuola. A Grimmauld Place usano la bacchetta per tutto, anche per cose che chiunque farebbe con le mani. Non camminano più per casa: si Materializzano, e compaiono all’improvviso accanto alla gente. La loro madre [[molly-weasley|Molly]] perde la pazienza. Avere il permesso di usare la magia, grida, non vuol dire usarla di continuo.',
    },
  },
  PH1_TELLHIM: {
    title: { en: 'How much Harry may know', it: 'Quanto può sapere Harry' },
    body: {
      en: '[[harry-potter|Harry]] wants to know what [[lord-voldemort|Voldemort]] is doing, and Sirius thinks that he has a right to hear it. He explains that Voldemort is trying to build up his army again. He is also after something else, something that he did not have last time. Harry asks if it is a weapon. Molly stops them there: for her Harry is still a boy, and he has heard enough. Harry answers that he wants to join the Order and fight.',
      it: '[[harry-potter|Harry]] vuole sapere che cosa sta facendo [[lord-voldemort|Voldemort]], e per Sirius ha il diritto di saperlo. Gli spiega che Voldemort cerca di ricostruire il suo esercito. Cerca anche qualcos’altro, qualcosa che l’ultima volta non aveva. Harry chiede se è un’arma. A quel punto Molly li ferma: per lei Harry è ancora un ragazzo, e ha sentito abbastanza. Harry risponde che vuole entrare nell’Ordine e combattere.',
    },
  },
  PH1_FUDGEFEAR: {
    title: { en: 'The Minister’s fear', it: 'La paura del Ministro' },
    body: {
      en: '[[harry-potter|Harry]] has seen [[lord-voldemort|Voldemort]] return, but the Minister for Magic will not hear of it. [[remus-lupin|Lupin]] explains why. Fudge is afraid, and he does not want to face the truth. He thinks that [[albus-dumbledore|Dumbledore]] has made up the story to take his job. So he puts pressure on the Daily Prophet. The newspaper writes that Harry and Dumbledore are liars, and many people believe it.',
      it: '[[harry-potter|Harry]] ha visto [[lord-voldemort|Voldemort]] tornare, ma il Ministro della Magia non ne vuole sapere. [[remus-lupin|Lupin]] spiega il perché. Caramell ha paura, e non vuole affrontare la verità. Pensa che [[albus-dumbledore|Silente]] abbia inventato tutto per prendere il suo posto. Così fa pressione sulla Gazzetta del Profeta. Il giornale scrive che Harry e Silente sono dei bugiardi, e molti ci credono.',
    },
  },
  PH1_EMPTYCHAIR: {
    title: {
      en: 'The job that Dumbledore refused',
      it: 'Il posto che Silente rifiutò',
    },
    body: {
      en: 'Millicent Bagnold is Minister for Magic before [[cornelius-fudge|Cornelius Fudge]]. When she retires, many people want [[albus-dumbledore|Dumbledore]] to take her place. He does not want the job, and it goes to Fudge. At first Fudge often asks Dumbledore for advice. But he never forgets how popular Dumbledore was. Years later, [[remus-lupin|Lupin]] explains to [[harry-potter|Harry]], this is why Fudge is afraid of him.',
      it: 'Millicent Bagnold è Ministra della Magia prima di [[cornelius-fudge|Cornelius Caramell]]. Quando si ritira, molti vogliono che [[albus-dumbledore|Silente]] prenda il suo posto. Lui non lo vuole, e l’incarico va a Caramell. All’inizio Caramell chiede spesso consiglio a Silente. Ma non dimentica mai quanta gente voleva lui. Anni dopo, spiega [[remus-lupin|Lupin]] a [[harry-potter|Harry]], è per questo che Caramell lo teme.',
    },
  },
} satisfies Record<string, Story>
