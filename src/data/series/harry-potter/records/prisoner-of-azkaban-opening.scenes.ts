import type { Story } from '~/data/types'

/**
 * The third story’s characters in the earlier ones, and its scenes up to chapter 41.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const AZKABAN_OPENING_SCENES = {
  MOTORBIKE: {
    title: { en: 'A borrowed motorbike', it: 'Una motocicletta in prestito' },
    body: {
      en: '[[rubeus-hagrid|Hagrid]] flies to the Dursleys’ street on an enormous motorbike, with [[harry-potter|Harry]] asleep in his arms. [[albus-dumbledore|Dumbledore]] asks him where he got it. Hagrid answers that young Sirius Black has lent it to him. When the baby has been left at the door, Hagrid means to take the motorbike back to its owner.',
      it: '[[rubeus-hagrid|Hagrid]] arriva in volo nella via dei Dursley su un’enorme motocicletta, con [[harry-potter|Harry]] addormentato tra le braccia. [[albus-dumbledore|Silente]] gli chiede dove l’ha presa. Hagrid risponde che gliel’ha prestata il giovane Sirius Black. Dopo aver lasciato il bambino davanti alla porta, Hagrid vuole riportare la motocicletta al proprietario.',
    },
  },
  WHELK: {
    title: { en: 'A postcard from Marge', it: 'Una cartolina di Marge' },
    body: {
      en: 'The post arrives at the Dursleys’ house. [[vernon-dursley|Vernon]] reads out a postcard from Marge, who is away on holiday. She writes that she has eaten a whelk, a kind of sea snail, and that it has made her ill. In the same post there is a letter for [[harry-potter|Harry]], who never gets any.',
      it: 'Arriva la posta a casa dei Dursley. [[vernon-dursley|Vernon]] legge ad alta voce una cartolina di Marge, che è in vacanza. Marge scrive che ha mangiato un buccino, una specie di lumaca di mare, e che le ha fatto male. Nella stessa posta c’è una lettera per [[harry-potter|Harry]], che non ne riceve mai.',
    },
  },
  WELCOME: {
    title: {
      en: 'A customer everyone knows',
      it: 'Un cliente che tutti conoscono',
    },
    body: {
      en: 'The Leaky Cauldron is a pub for wizards in London, and Tom serves at the bar. [[rubeus-hagrid|Hagrid]] comes in, and Tom greets him as a regular. This time Hagrid does not stop for a drink, because he is there on Hogwarts business. Then Tom sees the boy who is with him. He recognises [[harry-potter|Harry]] at once, and can hardly believe his eyes.',
      it: 'Il Paiolo Magico è un pub di maghi a Londra, e Tom serve al bancone. Entra [[rubeus-hagrid|Hagrid]], e Tom lo saluta come un cliente abituale. Questa volta Hagrid non si ferma a bere, perché è lì per conto di Hogwarts. Poi Tom vede il ragazzo che è con lui. Riconosce subito [[harry-potter|Harry]], e quasi non crede ai propri occhi.',
    },
  },
  TEXTBOOK: {
    title: { en: 'The book on the past', it: 'Il libro sul passato' },
    body: {
      en: 'The list of books that comes from Hogwarts has one on the history of magic. Its author is Bathilda Bagshot. All the new students have to buy it, and [[harry-potter|Harry]] gets his copy in Diagon Alley before the start of his first year. He has only just found out that wizards exist, and the book tells what they did in past centuries.',
      it: 'Nell’elenco dei libri che arriva da Hogwarts ce n’è uno sulla storia della magia. L’autrice è Bathilda Bath. Tutti i nuovi studenti devono comprarlo, e [[harry-potter|Harry]] prende la sua copia a Diagon Alley prima dell’inizio del primo anno. Ha appena scoperto che i maghi esistono, e il libro racconta che cosa hanno fatto nei secoli passati.',
    },
  },
  TOAD: {
    title: { en: 'Lost on the train', it: 'Perso sul treno' },
    body: {
      en: 'Trevor is the toad that [[neville-longbottom|Neville]] is taking to Hogwarts. The train has not been travelling long when he disappears. Neville cannot find him, and [[hermione-granger|Hermione]] helps him look. In one compartment she asks [[harry-potter|Harry]] and [[ron-weasley|Ron]], whom she has never met, if they have seen a toad. They have not. Trevor stays hidden.',
      it: 'Oscar è il rospo che [[neville-longbottom|Neville]] porta con sé a Hogwarts. Il treno è partito da poco quando sparisce. Neville non riesce a trovarlo, e [[hermione-granger|Hermione]] lo aiuta a cercarlo. In uno scompartimento chiede a [[harry-potter|Harry]] e [[ron-weasley|Ron]], che non ha mai incontrato, se hanno visto un rospo. Non l’hanno visto. Oscar resta nascosto.',
    },
  },
  FLAMES: {
    title: { en: 'A tickle from the flames', it: 'Il solletico delle fiamme' },
    body: {
      en: '[[harry-potter|Harry]] does his holiday homework at night, hidden in his room, and looks things up in Bathilda Bagshot’s history book. It explains that burning a real witch was useless in the Middle Ages. A simple spell turned the heat into a tickle, and she only had to pretend to scream. Wendelin the Weird liked it so much that she got herself caught forty-seven times, each time in a different disguise.',
      it: '[[harry-potter|Harry]] fa i compiti delle vacanze di notte, di nascosto in camera sua, e consulta il libro di storia di Bathilda Bath. Il libro spiega che nel Medioevo bruciare una vera strega non serviva a niente. Un semplice incantesimo trasformava il calore in un solletico, e a lei bastava fingere di urlare. A Guendalina la Guercia piaceva tanto che si fece catturare quarantasette volte, sempre con un travestimento diverso.',
    },
  },
  EGYPT: {
    title: { en: 'A prize spent in Egypt', it: 'Un premio speso in Egitto' },
    body: {
      en: 'Arthur wins seven hundred Galleons in a draw run by a wizards’ newspaper. The Weasleys have never had much money, and he spends the prize on a trip to Egypt for the whole family. His eldest son, [[bill-weasley|Bill Weasley]], works there. What is left buys a new wand for [[ron-weasley|Ron]]. The newspaper prints a photograph of them all, and Ron sends it to [[harry-potter|Harry]].',
      it: 'Arthur vince settecento galeoni a un’estrazione organizzata da un giornale dei maghi. I Weasley non hanno mai avuto molti soldi, e lui spende il premio per un viaggio in Egitto con tutta la famiglia. Là lavora il figlio maggiore, [[bill-weasley|Bill Weasley]]. Con quello che resta compra una bacchetta nuova a [[ron-weasley|Ron]]. Il giornale pubblica una fotografia di tutti loro, e Ron la manda a [[harry-potter|Harry]].',
    },
  },
  KENNELS: {
    title: {
      en: 'The dogs that stay at home',
      it: 'I cani che restano a casa',
    },
    body: {
      en: '[[aunt-marge|Aunt Marge]] breeds bulldogs, and on a visit to her brother she cannot bring them all. She tells the Dursleys that Colonel Fubster is looking after the others. He has retired from the army, and she thinks it is good for him to have something to do. She has already turned to him before. When one of her puppies was born too weak, it was the colonel who drowned it for her.',
      it: '[[aunt-marge|Zia Marge]] alleva bulldog, e quando va a trovare il fratello non può portarli tutti. Racconta ai Dursley che degli altri si occupa il colonnello Fubster. È un militare in pensione, e secondo lei gli fa bene avere qualcosa da fare. Si è già rivolta a lui in passato. Quando uno dei suoi cuccioli è nato troppo debole, è stato il colonnello ad annegarlo per lei.',
    },
  },
  FORM: {
    title: { en: 'The form nobody signs', it: 'Il modulo che nessuno firma' },
    body: {
      en: '[[harry-potter|Harry]] asks his uncle to sign a form for school, so that he can visit the village of Hogsmeade. Vernon’s sister [[aunt-marge|Marge]] has come to stay. She believes that Harry goes to a school for hopeless boys, and Vernon wants her to go on believing it. He says that he may sign if Harry behaves. But the visit ends in disaster, and the form is never signed.',
      it: '[[harry-potter|Harry]] chiede allo zio di firmare un modulo per la scuola, così potrà visitare il villaggio di Hogsmeade. È arrivata in visita la sorella di Vernon, [[aunt-marge|Marge]]. Lei crede che Harry frequenti una scuola per ragazzi senza speranza, e Vernon vuole che continui a crederlo. Dice che forse firmerà, se Harry si comporta bene. Ma la visita finisce in un disastro, e il modulo non viene mai firmato.',
    },
  },
  INFLATED: {
    title: { en: 'Too much hot air', it: 'Gonfia di rabbia' },
    body: {
      en: 'Aunt Marge is a guest of the Dursleys, and she never stops picking on Harry. At dinner, after a few drinks, she starts on his parents. She calls his father a drunk, and blames his mother for the way Harry has turned out. Harry loses his temper and, without meaning to, he works magic. Marge swells up like a balloon and floats into the air. Harry takes his trunk and leaves the house.',
      it: 'Zia Marge è ospite dai Dursley, e non smette mai di prendersela con Harry. A cena, dopo qualche bicchiere, comincia a parlare male dei suoi genitori. Dà dell’ubriacone a suo padre, e dice che se Harry è venuto su così la colpa è di sua madre. Harry perde la calma e, senza volerlo, fa una magia. Marge si gonfia come un palloncino e si solleva in aria. Harry prende il baule e se ne va di casa.',
    },
  },
  RIPPERLEG: {
    title: { en: 'The favourite dog', it: 'Il cane preferito' },
    body: {
      en: 'Of all her dogs, [[aunt-marge|Aunt Marge]] has brought only Ripper to the Dursleys’ house. She talks to him as if he were a baby and lets him taste what she is drinking. Then she quarrels with [[harry-potter|Harry]], swells up and begins to rise into the air. [[vernon-dursley|Vernon]] grabs hold of her to pull her down. Ripper rushes up and sinks his teeth into Vernon’s leg.',
      it: 'Di tutti i suoi cani, [[aunt-marge|zia Marge]] ha portato a casa dei Dursley soltanto Squarta. Gli parla come a un bambino piccolo e gli fa assaggiare quello che beve. Poi litiga con [[harry-potter|Harry]], si gonfia e comincia a sollevarsi in aria. [[vernon-dursley|Vernon]] la afferra per tirarla giù. Squarta si lancia e gli pianta i denti nella gamba.',
    },
  },
  MARSH: {
    title: {
      en: 'A passenger who feels sick',
      it: 'Una passeggera con la nausea',
    },
    body: {
      en: '[[harry-potter|Harry]] is on the Knight Bus, which jumps from one end of the country to the other in a moment. The passengers sleep in beds instead of sitting on seats. Madam Marsh, an elderly witch, is one of them. [[ernie-prang|Ernie]] sends [[stan-shunpike|Stan]] to wake her, because they have almost reached Abergavenny. She gets off looking queasy, and the bus sets off again.',
      it: '[[harry-potter|Harry]] è sul Nottetempo, che in un attimo salta da un capo all’altro del paese. I passeggeri dormono in un letto invece di stare seduti. Tra loro c’è Madama Marsh, una strega anziana. [[ernie-prang|Ernie]] manda [[stan-shunpike|Stan]] a svegliarla, perché sono quasi arrivati ad Abergavenny. Lei scende con la nausea, e l’autobus riparte.',
    },
  },
  NIGHTRIDE: {
    title: { en: 'All aboard at night', it: 'Tutti a bordo, di notte' },
    body: {
      en: '[[harry-potter|Harry]] is alone in the street at night with his trunk. A purple bus with three decks appears out of nowhere and stops in front of him. Stan, the conductor, explains that it picks up witches and wizards in trouble. Old Ernie is at the wheel, and drives at a frightening speed through streets where nobody notices them. During the ride Stan tells Harry about [[sirius-black|Sirius Black]], who is in all the papers. They drop him in London, at the Leaky Cauldron.',
      it: '[[harry-potter|Harry]] è solo per strada, di notte, con il suo baule. Dal nulla appare un autobus viola a tre piani e si ferma davanti a lui. Stan, il bigliettaio, spiega che raccoglie streghe e maghi in difficoltà. Al volante c’è il vecchio Ernie, che guida a una velocità spaventosa per strade dove nessuno si accorge di loro. Durante il viaggio Stan parla a Harry di [[sirius-black|Sirius Black]], che è su tutti i giornali. Lo lasciano a Londra, al Paiolo Magico.',
    },
  },
  BREAKOUT: {
    title: { en: 'The first to get out', it: 'Il primo a uscirne' },
    body: {
      en: 'Azkaban is the wizards’ prison, and nobody had ever escaped from it. Sirius Black has done it after twelve years. His picture is in the wizards’ newspaper, and everyone talks about him with fear. They say that he was a follower of [[lord-voldemort|Voldemort]] and that he was locked up for murder. It is on the night he runs away from the Dursleys that [[harry-potter|Harry]] learns who he is.',
      it: 'Azkaban è la prigione dei maghi, e nessuno era mai riuscito a evadere. Sirius Black ce l’ha fatta dopo dodici anni. La sua foto è sul giornale dei maghi, e tutti parlano di lui con paura. Dicono che fosse un seguace di [[lord-voldemort|Voldemort]] e che sia finito in prigione per omicidio. È la notte in cui scappa dai Dursley che [[harry-potter|Harry]] scopre chi è.',
    },
  },
  NOPUNISH: {
    title: { en: 'The Minister is waiting', it: 'Il Ministro in attesa' },
    body: {
      en: '[[harry-potter|Harry]] has used magic outside school, and expects to be expelled. When he reaches the Leaky Cauldron, the Minister for Magic himself is waiting for him. Fudge is not angry with him. He says that nobody will punish him: it was an accident, and people are not sent to Azkaban for blowing up an aunt. But it was unwise to run off at night with [[sirius-black|Sirius Black]] on the loose.',
      it: '[[harry-potter|Harry]] ha usato la magia fuori dalla scuola, e si aspetta di essere espulso. Quando arriva al Paiolo Magico, ad aspettarlo c’è il Ministro della Magia in persona. Caramell non è arrabbiato con lui. Dice che nessuno lo punirà: è stato un incidente, e non si finisce ad Azkaban per aver gonfiato una zia. Ma è stato imprudente scappare di notte con [[sirius-black|Sirius Black]] in libertà.',
    },
  },
  ROOM: {
    title: { en: 'A room above the pub', it: 'Una camera sopra il pub' },
    body: {
      en: 'Tom runs the Leaky Cauldron, which also has rooms to let. [[harry-potter|Harry]] arrives there at night, after running away from his uncle and aunt, and a room is found for him. His owl [[hedwig|Hedwig]] did not travel with him, but she is there too. Tom is struck by how clever she is: she and Harry have arrived only five minutes apart.',
      it: 'Tom gestisce il Paiolo Magico, che ha anche delle camere. [[harry-potter|Harry]] ci arriva di notte, dopo essere scappato dagli zii, e trova una stanza. La sua civetta [[hedwig|Edvige]] non ha viaggiato con lui, ma c’è anche lei. Tom è colpito dalla sua intelligenza: lei e Harry sono arrivati a soli cinque minuti di distanza.',
    },
  },
  SUNDAES: {
    title: { en: 'Homework with ice cream', it: 'Compiti con il gelato' },
    body: {
      en: '[[harry-potter|Harry]] spends the last weeks of the summer in Diagon Alley, without the Dursleys. He no longer has to do his homework in secret at night. He sits in the sun outside Florean Fortescue’s ice cream parlour and finishes his essays there. Florean knows a great deal about witch burnings in the Middle Ages, and helps him. Every half hour he brings him a free ice cream.',
      it: '[[harry-potter|Harry]] passa le ultime settimane dell’estate a Diagon Alley, senza i Dursley. Non deve più fare i compiti di notte e di nascosto. Si siede al sole davanti alla gelateria di Florian Fortebraccio e finisce lì i suoi temi. Florian sa moltissime cose sui roghi delle streghe nel Medioevo, e lo aiuta. Ogni mezz’ora gli porta un gelato gratis.',
    },
  },
  FOGGING: {
    title: { en: 'A book about the future', it: 'Un libro sul futuro' },
    body: {
      en: 'In his third year [[harry-potter|Harry]] starts some new subjects, and one of them is Divination. It is the art of telling the future. The textbook was written by Cassandra Vablatsky, and Harry buys it in Diagon Alley before term begins. It teaches the basic ways of reading what is going to happen. Harry has chosen the subject because [[ron-weasley|Ron]] has chosen it too.',
      it: 'Al terzo anno [[harry-potter|Harry]] comincia alcune materie nuove, e una è Divinazione. È l’arte di predire il futuro. Il libro di testo è di Cassandra Vablatsky, e Harry lo compra a Diagon Alley prima dell’inizio della scuola. Insegna i metodi di base per leggere quello che accadrà. Harry ha scelto questa materia perché l’ha scelta anche [[ron-weasley|Ron]].',
    },
  },
  MENAGERIE: {
    title: { en: 'The cat nobody wanted', it: 'Il gatto che nessuno voleva' },
    body: {
      en: '[[crookshanks|Crookshanks]] has been for sale in the Magical Menagerie for a long time, and nobody wants him. He has a squashed face, bandy legs and thick ginger fur. [[ron-weasley|Ron]] comes in to have [[scabbers|Scabbers]] looked at. Crookshanks leaps on to Ron’s head and goes after the rat, who runs out of the shop. Hermione had come in to buy an owl. She comes out with the cat in her arms.',
      it: '[[crookshanks|Grattastinchi]] è in vendita da molto tempo al Serraglio Stregato, e nessuno lo vuole. Ha il muso schiacciato, le zampe storte e un folto pelo rosso. [[ron-weasley|Ron]] entra per far visitare [[scabbers|Crosta]]. Grattastinchi gli salta sulla testa e si lancia sul topo, che scappa fuori dal negozio. Hermione era entrata per comprare un gufo. Esce con il gatto in braccio.',
    },
  },
  CATANDRAT: {
    title: { en: 'A cat after a rat', it: 'Un gatto dietro a un topo' },
    body: {
      en: '[[harry-potter|Harry]] is at the Leaky Cauldron with his friends before school starts. [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are quarrelling. Crookshanks, Hermione’s new cat, will not leave Scabbers alone and keeps chasing him. Ron tells her to keep the animal away from his rat. Hermione takes her cat’s side. It will not be their last quarrel over the two animals.',
      it: '[[harry-potter|Harry]] è al Paiolo Magico con i suoi amici prima dell’inizio della scuola. [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] litigano. Grattastinchi, il nuovo gatto di Hermione, non lascia in pace Crosta e continua a dargli la caccia. Ron le dice di tenere quella bestia lontana dal suo topo. Hermione prende le difese del suo gatto. Non sarà la loro ultima lite per i due animali.',
    },
  },
  SLEEPER: {
    title: { en: 'The man asleep by the window', it: 'L’uomo addormentato' },
    body: {
      en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] find only one compartment with free seats. A man in it is fast asleep. Hermione reads the name on his case: Professor R. J. Lupin. He sleeps until one of the guards of Azkaban comes in and Harry passes out. Then Lupin gets up and drives the creature away with a spell. He gives the students chocolate, and explains what it was. He is their new Defence Against the Dark Arts teacher.',
      it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] trovano un solo scompartimento con dei posti liberi. Dentro c’è un uomo che dorme profondamente. Hermione legge il nome sulla valigia: professor R. J. Lupin. Lui dorme finché non entra una delle guardie di Azkaban e Harry sviene. Allora si alza e scaccia la creatura con un incantesimo. Dà ai ragazzi della cioccolata, e spiega che cos’era. È il loro nuovo insegnante di Difesa contro le Arti Oscure.',
    },
  },
  TRAIN: {
    title: { en: 'The cold on the train', it: 'Il gelo sul treno' },
    body: {
      en: 'The train to Hogwarts stops before it should, and all the lights go out. It becomes terribly cold. A tall figure in a hooded cloak opens the door of Harry’s compartment. It is a Dementor, one of the guards of Azkaban, and it is looking for [[sirius-black|Sirius Black]]. Dementors take every happy feeling away from the people near them. Everyone in the compartment feels it, but Harry is the only one who faints.',
      it: 'Il treno per Hogwarts si ferma prima del previsto, e tutte le luci si spengono. Il freddo diventa terribile. Una figura alta, avvolta in un mantello con il cappuccio, apre la porta dello scompartimento di Harry. È un Dissennatore, una delle guardie di Azkaban, e sta cercando [[sirius-black|Sirius Black]]. I Dissennatori tolgono ogni felicità a chi sta loro vicino. Nello scompartimento lo sentono tutti, ma Harry è l’unico che sviene.',
    },
  },
  PROMISE: {
    title: {
      en: 'A warning before the train',
      it: 'Un avvertimento prima di partire',
    },
    body: {
      en: 'Arthur works for the Ministry, and he knows something that he thinks [[harry-potter|Harry]] should hear. He takes him aside before the boy leaves for school. People at the Ministry believe that [[sirius-black|Sirius Black]] escaped to find Harry and kill him. Arthur asks him for a promise: whatever he may hear, he must not go looking for Black. Harry does not see why anyone would look for a man who wants him dead.',
      it: 'Arthur lavora al Ministero, e sa una cosa che secondo lui [[harry-potter|Harry]] dovrebbe sentire. Lo prende da parte prima che il ragazzo parta per la scuola. Al Ministero credono che [[sirius-black|Sirius Black]] sia evaso per trovare Harry e ucciderlo. Arthur gli chiede una promessa: qualunque cosa senta, non deve andare a cercare Black. Harry non capisce perché uno dovrebbe cercare un uomo che lo vuole morto.',
    },
  },
  FEAST: {
    title: { en: 'The speech to the school', it: 'Il discorso alla scuola' },
    body: {
      en: 'The students are in the Great Hall on their first evening, and Dumbledore speaks to them. He introduces two new teachers, Professor [[remus-lupin|Lupin]] and [[rubeus-hagrid|Hagrid]]. Then he turns serious. [[dementors|Dementors]] will guard the castle until [[sirius-black|Sirius Black]] is caught. They make no difference between the man they are hunting and anyone who gets in their way. He asks all the students to give them no reason to do harm.',
      it: 'È la prima sera, gli studenti sono nella Sala Grande e Silente parla a tutti. Presenta due nuovi insegnanti, il professor [[remus-lupin|Lupin]] e [[rubeus-hagrid|Hagrid]]. Poi si fa serio. I [[dementors|Dissennatori]] sorveglieranno il castello finché [[sirius-black|Sirius Black]] non sarà preso. Non fanno differenza tra l’uomo che cercano e chi si mette sulla loro strada. Silente chiede a tutti gli studenti di non dare loro motivo di fare del male.',
    },
  },
  RETIRED: {
    title: { en: 'The limbs he has left', it: 'Gli arti che gli restano' },
    body: {
      en: 'Professor Kettleburn taught Care of Magical Creatures, and his subject has cost him dearly. On the first evening of the year [[albus-dumbledore|Dumbledore]] tells the school that he has retired. He wants to spend more time with the arms and legs he still has. His place goes to someone who is already at Hogwarts and who loves animals of every kind: [[rubeus-hagrid|Hagrid]].',
      it: 'Il professor Kettleburn insegnava Cura delle Creature Magiche, e la sua materia gli è costata cara. La prima sera dell’anno [[albus-dumbledore|Silente]] annuncia alla scuola che è andato in pensione. Vuole passare più tempo con le braccia e le gambe che gli restano. Il suo posto va a qualcuno che è già a Hogwarts e che ama gli animali di ogni tipo: [[rubeus-hagrid|Hagrid]].',
    },
  },
  TEALEAVES: {
    title: { en: 'The dog in the teacup', it: 'Il cane nella tazza' },
    body: {
      en: 'Trelawney receives her new class at the top of a tower, among little tables and cups of tea. She teaches them to read the future in the leaves left at the bottom of a cup. When she looks into [[harry-potter|Harry]]’s, she is horrified. She sees the Grim there, a huge black dog that is an omen of death. Her new pupils are left shaken, and Harry most of all.',
      it: 'La Cooman accoglie la sua nuova classe in cima a una torre, tra tavolini e tazze di tè. Insegna a leggere il futuro nelle foglie rimaste sul fondo di una tazza. Quando guarda in quella di [[harry-potter|Harry]], inorridisce. Ci vede il Gramo, un enorme cane nero che è un presagio di morte. I suoi nuovi allievi restano scossi, e Harry più di tutti.',
    },
  },
  QUEST: {
    title: { en: 'A quest in the corridors', it: 'Un’impresa nei corridoi' },
    body: {
      en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are lost on the way to Divination. In a painting on the seventh floor there is a short knight with a fat pony. Sir Cadogan takes them for intruders and challenges them to a fight. Then they ask him the way, and he is delighted to have a mission. He runs from one picture to the next to guide them, frightening the ladies painted there.',
      it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] si sono persi mentre vanno a Divinazione. In un quadro al settimo piano c’è un piccolo cavaliere con un pony grasso. Sir Cadogan li prende per intrusi e li sfida a duello. Poi loro gli chiedono la strada, e lui è felicissimo di avere una missione. Corre da un quadro all’altro per guidarli, e spaventa le dame dipinte.',
    },
  },
  UNCLEBILIUS: {
    title: { en: 'The uncle who saw the Grim', it: 'Lo zio che vide il Gramo' },
    body: {
      en: '[[sybill-trelawney|Trelawney]] has seen the Grim in [[harry-potter|Harry]]’s cup, and [[ron-weasley|Ron]] does not think it is funny. In his family they know about it. His uncle Bilius saw one, and twenty-four hours later he was dead. [[hermione-granger|Hermione]] is not convinced. In her opinion people who see a Grim die of fright, because they expect to die. Ron does not like to hear it.',
      it: 'La [[sybill-trelawney|Cooman]] ha visto il Gramo nella tazza di [[harry-potter|Harry]], e [[ron-weasley|Ron]] non ci trova niente da ridere. Nella sua famiglia ne sanno qualcosa. Lo zio Bilius ne vide uno, e ventiquattro ore dopo era morto. [[hermione-granger|Hermione]] non è convinta. Secondo lei chi vede un Gramo muore di paura, perché si aspetta di morire. A Ron non fa piacere sentirlo.',
    },
  },
  BOWING: {
    title: { en: 'A bow before the ride', it: 'Un inchino prima del volo' },
    body: {
      en: 'Buckbeak is a hippogriff: the front of an eagle and the body of a horse. At Hagrid’s first lesson [[harry-potter|Harry]] is the one who goes up to him. He has to bow and wait. Buckbeak looks at him, and bows in return. Harry strokes his beak, and before he knows it he is sitting on his back. Buckbeak spreads his wings, carries him into the air and brings him safely back to the class.',
      it: 'Fierobecco è un ippogrifo: davanti è un’aquila, e ha il corpo di un cavallo. Alla prima lezione di Hagrid è [[harry-potter|Harry]] ad andargli incontro. Deve inchinarsi e aspettare. Fierobecco lo guarda, e si inchina a sua volta. Harry gli accarezza il becco, e in un attimo si ritrova sulla sua groppa. Fierobecco apre le ali, lo porta in aria e lo riporta sano e salvo dalla classe.',
    },
  },
  LESSON: {
    title: {
      en: 'The teacher’s first lesson',
      it: 'Il primo giorno da insegnante',
    },
    body: {
      en: 'Hagrid is a teacher now, and for his first lesson he shows the third-years a hippogriff called [[buckbeak|Buckbeak]]. All goes well with [[harry-potter|Harry]]. Then Draco wants to show that there is nothing to it. He walks up to the animal and insults it. Buckbeak strikes him on the arm with his talons. Draco screams that he is dying. He has to be taken away to be treated, and Hagrid’s first day as a teacher is spoiled.',
      it: 'Hagrid adesso è un insegnante, e alla prima lezione mostra agli studenti del terzo anno un ippogrifo di nome [[buckbeak|Fierobecco]]. Con [[harry-potter|Harry]] va tutto bene. Poi Draco vuole dimostrare che non ci vuole niente. Si avvicina all’animale e lo insulta. Fierobecco lo colpisce al braccio con gli artigli. Draco urla che sta morendo. Bisogna portarlo via per curarlo, e il primo giorno da insegnante di Hagrid è rovinato.',
    },
  },
} satisfies Record<string, Story>
