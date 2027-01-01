import type { Story } from '~/data/types'

/**
 * The scenes of the second story up to the legend of the Chamber of Secrets.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const OPENING_SCENES = {
  GRANGERS_SHOW: {
    title: { en: 'Goodbye on the platform', it: 'L’addio sul binario' },
    body: {
      en: '[[hermione-granger|Hermione]] is about to take the train to Hogwarts for the first time. Her parents have come to the platform with her. They are Muggles, and the world their daughter is going into confuses and worries them a little. Hermione says goodbye to both, and gets on the train.',
      it: '[[hermione-granger|Hermione]] sta per prendere per la prima volta il treno per Hogwarts. I suoi genitori l’hanno accompagnata al binario. Sono Babbani, e il mondo in cui sta per entrare la figlia li confonde e li preoccupa un po’. Hermione saluta tutti e due e sale sul treno.',
    },
  },
  HEDWIG_SHOW: {
    title: { en: 'A name for an owl', it: 'Un nome per una civetta' },
    body: {
      en: '[[harry-potter|Harry]] has bought an owl, still small and brown. He takes her back to the Dursleys’ house, where he reads his new books about the wizarding world and looks for a name for her. In the end he calls her Hedwig. Before the summer is over her feathers have turned white.',
      it: '[[harry-potter|Harry]] ha comprato una civetta, ancora piccola e marrone. La porta a casa dei Dursley, dove legge i suoi nuovi libri sul mondo dei maghi e cerca un nome per lei. Alla fine la chiama Edvige. Prima che finisca l’estate le sue penne sono diventate bianche.',
    },
  },
  WARNING: {
    title: { en: 'A visitor on the bed', it: 'Un ospite sul letto' },
    body: {
      en: 'On the evening of his twelfth birthday Harry finds a house-elf on his bed. Dobby has come to tell him that he must not go back to Hogwarts, because terrible things are about to happen there. He cannot say what, and hits himself whenever he says too much. He has kept the letters that Harry’s friends wrote to him. Harry will not promise to stay away, so Dobby goes downstairs, lifts Petunia’s pudding into the air by magic and lets it fall.',
      it: 'La sera del suo dodicesimo compleanno Harry trova un elfo domestico sul suo letto. Dobby è venuto a dirgli che non deve tornare a Hogwarts, perché lì stanno per succedere cose terribili. Non può dire quali, e si picchia ogni volta che dice troppo. Ha tenuto per sé le lettere che gli amici hanno scritto a Harry. Harry non vuole promettere di restare a casa, così Dobby scende al piano di sotto, solleva in aria con la magia il dolce di Petunia e lo lascia cadere.',
    },
  },
  DINNER: {
    title: { en: 'A dinner that goes wrong', it: 'Una cena andata male' },
    body: {
      en: 'Vernon and Petunia have Mr and Mrs Mason to dinner. Vernon hopes to do business with Mr Mason, and everything has been rehearsed. [[harry-potter|Harry]] has to stay in his room and pretend that he is not there. Noises come from upstairs, then a pudding falls, and the evening ends badly. Vernon blames Harry, and locks him in his room with bars on the window.',
      it: 'Vernon e Petunia hanno a cena il signore e la signora Mason. Vernon spera di fare affari con il signor Mason, e tutto è stato provato prima. [[harry-potter|Harry]] deve restare in camera e fingere di non esserci. Dal piano di sopra arrivano dei rumori, poi un dolce cade, e la serata finisce male. Vernon dà la colpa a Harry, e lo chiude in camera con le sbarre alla finestra.',
    },
  },
  NOTICE: {
    title: { en: 'A warning by owl', it: 'Un avvertimento via gufo' },
    body: {
      en: '[[dobby|Dobby]] smashes a pudding with a spell in the Dursleys’ kitchen. A few minutes later an owl brings [[harry-potter|Harry]] a letter from the Ministry of Magic, signed by Mafalda Hopkirk. It says that he has used magic outside school, and that another spell could get him expelled. Now [[vernon-dursley|Vernon]] knows that Harry is not allowed to do magic at home.',
      it: '[[dobby|Dobby]] distrugge un dolce con un incantesimo nella cucina dei Dursley. Pochi minuti dopo un gufo porta a [[harry-potter|Harry]] una lettera del Ministero della Magia, firmata da Mafalda Hopkirk. Dice che ha usato la magia fuori dalla scuola, e che con un altro incantesimo rischia l’espulsione. Ora [[vernon-dursley|Vernon]] sa che Harry non può fare magie a casa.',
    },
  },
  RESCUE: {
    title: { en: 'The car at the window', it: 'L’auto alla finestra' },
    body: {
      en: 'Ron, Fred and George have not heard from [[harry-potter|Harry]] all summer. They fly to the Dursleys’ house at night in their father’s car, and pull the bars off Harry’s window. He loads his trunk into the car, and Hedwig’s cage with her inside. [[vernon-dursley|Vernon]] wakes up and grabs Harry by the leg, but the car gets away.',
      it: 'Ron, Fred e George non hanno notizie di [[harry-potter|Harry]] da tutta l’estate. Di notte volano fino a casa dei Dursley con l’auto del padre, e strappano le sbarre dalla finestra di Harry. Lui carica il baule, ed Edvige nella sua gabbia. [[vernon-dursley|Vernon]] si sveglia e afferra Harry per una gamba, ma l’auto riesce a ripartire.',
    },
  },
  BURROW: {
    title: { en: 'Harry at the Burrow', it: 'Harry alla Tana' },
    body: {
      en: 'Molly catches her sons when they come back with the car in the morning. She shouts at them for taking it, and then gives [[harry-potter|Harry]] breakfast. Ginny comes down, sees Harry, and runs off again. When Arthur gets home from work he is delighted to meet Harry. He wants to know how the car flew, until he sees Molly’s face.',
      it: 'Al mattino Molly sorprende i figli che tornano con l’auto. Li sgrida per averla presa, poi dà la colazione a [[harry-potter|Harry]]. Ginny scende, vede Harry e scappa via. Quando Arthur torna dal lavoro è felice di conoscere Harry. Vuole sapere come ha volato l’auto, finché non vede la faccia di Molly.',
    },
  },
  RAIDS: {
    title: { en: 'A night of raids', it: 'Una notte di perquisizioni' },
    body: {
      en: '[[arthur-weasley|Arthur]] comes home after nine raids in one night for the Ministry of Magic. His office looks for Muggle objects that someone has put a spell on. One wizard, Mundungus Fletcher, attacked him from behind with a spell. Another, Mortlake, has to explain some strange ferrets, but that is another office’s business. Perkins, an old wizard, is the only other person in Arthur’s office.',
      it: '[[arthur-weasley|Arthur]] torna a casa dopo nove perquisizioni in una notte per il Ministero della Magia. Il suo ufficio cerca oggetti Babbani incantati da qualcuno. Un mago, Mundungus Fletcher, lo ha attaccato alle spalle con un incantesimo. Un altro, Mortlake, deve spiegare certi furetti strani, ma di quello si occupa un altro ufficio. Nell’ufficio di Arthur, oltre a lui, c’è solo Perkins, un vecchio mago.',
    },
  },
  RADIO: {
    title: { en: 'A song on the radio', it: 'Una canzone alla radio' },
    body: {
      en: '[[harry-potter|Harry]] has breakfast at the Burrow for the first time, and looks around the kitchen of a family of wizards. Next to the sink there is an old radio. It announces a programme with Celestina Warbeck, a witch who is famous for her singing. Meanwhile [[molly-weasley|Molly]] cooks sausages.',
      it: '[[harry-potter|Harry]] fa colazione alla Tana per la prima volta, e si guarda intorno nella cucina di una famiglia di maghi. Accanto al lavandino c’è una vecchia radio. Annuncia un programma con Celestina Warbeck, una strega famosa per le sue canzoni. Intanto [[molly-weasley|Molly]] cucina le salsicce.',
    },
  },
  OLDOWL: {
    title: { en: 'Letters without an answer', it: 'Lettere senza risposta' },
    body: {
      en: '[[ron-weasley|Ron]] has written to [[harry-potter|Harry]] about a dozen times over the summer. At first he blames Errol, the family’s owl, who is so old that he has collapsed on a delivery before. It is not Errol’s fault: [[dobby|Dobby]] has been keeping the letters.',
      it: 'Durante l’estate [[ron-weasley|Ron]] ha scritto a [[harry-potter|Harry]] una dozzina di volte. All’inizio dà la colpa a Errol, il gufo di famiglia, così vecchio che gli è già capitato di crollare durante una consegna. Errol non c’entra: le lettere le ha tenute [[dobby|Dobby]].',
    },
  },
  KNOCKTURN: {
    title: {
      en: 'The shop in Knockturn Alley',
      it: 'Il negozio di Notturn Alley',
    },
    body: {
      en: '[[harry-potter|Harry]] comes out of the wrong fireplace, in a shop full of Dark objects, and hides. Draco comes in with his father, [[lucius-malfoy|Lucius]], who wants to sell Mr Borgin some things before the Ministry of Magic finds them. Draco looks at a withered hand that gives light only to the one who holds it. Mr Borgin bows to Lucius, and curses him under his breath once he has gone.',
      it: '[[harry-potter|Harry]] esce dal camino sbagliato, in un negozio pieno di oggetti Oscuri, e si nasconde. Draco entra con suo padre, [[lucius-malfoy|Lucius]], che vuole vendere al signor Sinister alcune cose prima che le trovi il Ministero della Magia. Draco guarda una mano avvizzita che fa luce solo a chi la tiene. Il signor Sinister si inchina davanti a Lucius, e lo maledice sottovoce appena è uscito.',
    },
  },
  BOOKSHOP: {
    title: { en: 'The quarrel in the bookshop', it: 'La lite in libreria' },
    body: {
      en: 'Lockhart is signing his books in Diagon Alley. He sees [[harry-potter|Harry]] in the crowd and has his photograph taken with him. Mr and Mrs Granger are there with [[hermione-granger|Hermione]], and Arthur is delighted to talk to two Muggles. Then Lucius comes in. He looks at the second-hand books of Arthur’s daughter, [[ginny-weasley|Ginny]], and tells Arthur that he brings shame on wizards. The two men quarrel.',
      it: 'Allock firma i suoi libri a Diagon Alley. Vede [[harry-potter|Harry]] tra la folla e si fa fotografare con lui. Ci sono anche il signore e la signora Granger con [[hermione-granger|Hermione]], e Arthur è entusiasta di parlare con due Babbani. Poi entra Lucius. Guarda i libri di seconda mano della figlia di Arthur, [[ginny-weasley|Ginny]], e dice ad Arthur che è una vergogna per i maghi. I due litigano.',
    },
  },
  FLYINGCAR: {
    title: { en: 'A car in the sky', it: 'Un’auto nel cielo' },
    body: {
      en: 'The way to the school train will not open for Ron and [[harry-potter|Harry]], so they take the flying car. Several Muggles see it, and the newspaper names Hetty Bayliss and Angus Fleet among them. At Hogwarts the car crashes into the Whomping Willow, a tree that hits back, and Ron’s wand breaks. The boys are not expelled, but [[minerva-mcgonagall|McGonagall]] gives them both a detention.',
      it: 'Il passaggio per il treno della scuola non si apre per Ron e [[harry-potter|Harry]], che prendono l’auto volante. Diversi Babbani la vedono, e il giornale fa anche i nomi di Hetty Bayliss e Angus Fleet. A Hogwarts l’auto si schianta contro il Platano Picchiatore, un albero che restituisce i colpi, e la bacchetta di Ron si rompe. I ragazzi non vengono espulsi, ma la [[minerva-mcgonagall|McGranitt]] li mette tutti e due in punizione.',
    },
  },
  HOWLER: {
    title: { en: 'The letter that shouts', it: 'La lettera che urla' },
    body: {
      en: 'Errol crashes into the table with a red envelope for [[ron-weasley|Ron]]. It is a Howler. When Ron opens it, Molly’s voice fills the Great Hall. She is furious about the stolen car. If Ron causes any more trouble this year, he will have to leave the school and come home.',
      it: 'Errol piomba sul tavolo con una busta rossa per [[ron-weasley|Ron]]. È una Strillettera. Quando Ron la apre, la voce di Molly riempie la Sala Grande. È furiosa per l’auto rubata. Se quest’anno Ron combina altri guai, dovrà lasciare la scuola e tornare a casa.',
    },
  },
  MANDRAKES: {
    title: { en: 'The plants that scream', it: 'Le piante che urlano' },
    body: {
      en: 'Professor Sprout’s class has to move young Mandrakes into bigger pots. [[hermione-granger|Hermione]] explains that the plant can cure people who have been changed by magic, and that its cry can kill. These are still young, so their cry would only knock the class out. Everybody puts on earmuffs, and Professor Sprout pulls the first one out of the soil.',
      it: 'La classe della professoressa Sprite deve spostare delle giovani mandragole in vasi più grandi. [[hermione-granger|Hermione]] spiega che la pianta può guarire chi è stato trasformato da una magia, e che il suo urlo può uccidere. Queste sono ancora giovani, e il loro urlo farebbe solo svenire la classe. Tutti si mettono i paraorecchie, e la professoressa Sprite tira fuori la prima dalla terra.',
    },
  },
  HERBOLOGY: {
    title: { en: 'A new classmate', it: 'Un nuovo compagno di classe' },
    body: {
      en: 'Justin shares a table with [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] in Herbology. He shakes hands with all three and talks without stopping. He had a place at Eton, a famous Muggle school, and his mother was disappointed when he chose Hogwarts. He has made her read [[gilderoy-lockhart|Lockhart]]’s books, and now she sees the use of having a wizard in the family.',
      it: 'A Erbologia Justin sta allo stesso tavolo di [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]]. Stringe la mano a tutti e tre e parla senza sosta. Aveva un posto a Eton, una famosa scuola Babbana, e sua madre c’è rimasta male quando lui ha scelto Hogwarts. Le ha fatto leggere i libri di [[gilderoy-lockhart|Allock]], e ora lei capisce l’utilità di avere un mago in famiglia.',
    },
  },
  PIXIES: {
    title: { en: 'The first lesson', it: 'La prima lezione' },
    body: {
      en: 'Lockhart is the new teacher of Defence Against the Dark Arts. In his first lesson he opens a cage of Cornish pixies. They throw books around, and hang [[neville-longbottom|Neville]] from the chandelier. Lockhart’s spell does nothing. He leaves [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] to put the pixies back.',
      it: 'Allock è il nuovo insegnante di Difesa contro le Arti Oscure. Alla prima lezione apre una gabbia di folletti della Cornovaglia. I folletti lanciano libri dappertutto, e appendono [[neville-longbottom|Neville]] al lampadario. L’incantesimo di Allock non ha effetto. Lui lascia a [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] il compito di rimetterli in gabbia.',
    },
  },
  WHISKY: {
    title: { en: 'A birthday present', it: 'Un regalo di compleanno' },
    body: {
      en: 'In his first lesson [[gilderoy-lockhart|Lockhart]] tests his class on what they know about him. One question is about the best present for his birthday. He would like harmony between all peoples, he says, but he would not say no to a large bottle of Ogden’s whisky.',
      it: 'Alla prima lezione [[gilderoy-lockhart|Allock]] interroga la classe su quello che sanno di lui. Una delle domande riguarda il regalo ideale per il suo compleanno. Lui dice che vorrebbe l’armonia tra tutti i popoli, ma che non rifiuterebbe una grossa bottiglia di whisky Ogden.',
    },
  },
  CAMERA: {
    title: {
      en: 'The boy with the camera',
      it: 'Il ragazzo con la macchina fotografica',
    },
    body: {
      en: 'Colin is a first-year in Gryffindor, and the son of a milkman. Until his letter arrived he did not know that the odd things he could do were magic. He has read all about [[harry-potter|Harry]], and asks if he can take his picture. From then on he follows him around with his camera.',
      it: 'Colin è al primo anno a Grifondoro, ed è figlio di un lattaio. Finché non è arrivata la lettera non sapeva che le cose strane che riusciva a fare erano magie. Su [[harry-potter|Harry]] ha letto tutto, e gli chiede di potergli fare una foto. Da allora lo segue con la sua macchina fotografica.',
    },
  },
  SLUGS: {
    title: {
      en: 'Slytherin’s new Seeker',
      it: 'Il nuovo Cercatore di Serpeverde',
    },
    body: {
      en: 'Wood’s team is out to train when Flint arrives with the Slytherins. They have new brooms, a present from Draco’s father, and Draco is their new Seeker. Hermione says that nobody had to buy a place in the Gryffindor team. Draco calls her a Mudblood, an insult for those with Muggle parents. Ron tries to put a curse on him, but his broken wand turns it back, and Ron starts to bring up slugs.',
      it: 'La squadra di Baston è uscita per allenarsi quando arriva Flitt con i Serpeverde. Hanno scope nuove, un regalo del padre di Draco, e Draco è il loro nuovo Cercatore. Hermione dice che nella squadra di Grifondoro nessuno ha dovuto comprarsi il posto. Draco la chiama Mezzosangue, un insulto per chi ha genitori Babbani. Ron cerca di colpirlo con una maledizione, ma la sua bacchetta rotta gliela ritorce contro, e Ron comincia a vomitare lumache.',
    },
  },
  FANMAIL: {
    title: { en: 'Letters to Lockhart', it: 'Lettere ad Allock' },
    body: {
      en: 'For his detention [[harry-potter|Harry]] has to address the envelopes of [[gilderoy-lockhart|Lockhart]]’s replies to his admirers. One is for Gladys Gudgeon, a great admirer. Harry is on the envelope for Veronica Smethley when he hears a cold voice that talks of killing. Lockhart has heard nothing.',
      it: 'Per punizione [[harry-potter|Harry]] deve scrivere gli indirizzi sulle buste delle risposte di [[gilderoy-lockhart|Allock]] ai suoi ammiratori. Una è per Gladys Gudgeon, una grande ammiratrice. Harry è alla busta per Veronica Smethley quando sente una voce fredda che parla di uccidere. Allock non ha sentito niente.',
    },
  },
  DEATHDAY: {
    title: { en: 'The party for a death', it: 'La festa per una morte' },
    body: {
      en: 'Nick celebrates five hundred years since his death in one of the dungeons. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are the only living guests. The Wailing Widow has come from Kent. Peeves makes fun of Moaning Myrtle, who runs away in tears. Then Sir Patrick rides in with the Headless Hunt, which will not have Nick as a member because his head is still attached. Nobody listens to Nick’s speech any more.',
      it: 'Nick festeggia in un sotterraneo i cinquecento anni dalla sua morte. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] sono gli unici ospiti vivi. La Vedova Velata è venuta dal Kent. Pix prende in giro Mirtilla Malcontenta, che scappa in lacrime. Poi irrompe a cavallo Sir Patrick con la Caccia dei Senzatesta, che non vuole Nick tra loro perché la sua testa è ancora attaccata. Nessuno ascolta più il discorso di Nick.',
    },
  },
  KWIKSPELL: {
    title: {
      en: 'A letter on Filch’s desk',
      it: 'Una lettera sulla scrivania di Gazza',
    },
    body: {
      en: 'Filch takes [[harry-potter|Harry]] to his office for bringing mud into the castle. While he is out of the room, Harry reads a letter on the desk. It offers a course by post for people who are bad at magic. In it Madam Z. Nettles says that her charms have improved, and D. J. Prod that he has turned his wife into a yak. Filch sees that Harry has read it, goes red, and lets him go.',
      it: 'Gazza porta [[harry-potter|Harry]] nel suo ufficio perché ha sporcato di fango il castello. Mentre è fuori dalla stanza, Harry legge una lettera sulla scrivania. Offre un corso per corrispondenza a chi non è bravo con la magia. Madama Z. Nettles racconta che i suoi incantesimi sono migliorati, e D. J. Prod di aver trasformato sua moglie in uno yak. Gazza si accorge che Harry l’ha letta, diventa rosso e lo lascia andare.',
    },
  },
  HALLOWEEN: {
    title: { en: 'The writing on the wall', it: 'La scritta sul muro' },
    body: {
      en: 'On Hallowe’en Harry hears a voice that nobody else can hear, and follows it with [[ron-weasley|Ron]] and [[hermione-granger|Hermione]]. In a flooded corridor they find Mrs Norris hanging stiff from a torch bracket. On the wall is written that the Chamber of Secrets has been opened, and that the enemies of the heir should beware. The other students arrive and find the three of them there.',
      it: 'La sera di Halloween Harry sente una voce che nessun altro può sentire, e la segue con [[ron-weasley|Ron]] e [[hermione-granger|Hermione]]. In un corridoio allagato trovano Mrs Purr rigida, appesa al sostegno di una torcia. Sul muro c’è scritto che la Camera dei Segreti è stata aperta, e che i nemici dell’erede devono temere. Arrivano gli altri studenti e trovano lì loro tre.',
    },
  },
  LEGEND: {
    title: { en: 'The quarrel of the founders', it: 'La lite dei fondatori' },
    body: {
      en: 'The students ask what the Chamber of Secrets is, and are told an old legend. Godric Gryffindor, Helga Hufflepuff, Rowena Ravenclaw and Salazar Slytherin founded Hogwarts together. Slytherin wanted to teach only children from all-magic families. The others did not agree, and he left the school. It is said that he built a hidden chamber, which only his heir can open, and that there is a monster inside.',
      it: 'Gli studenti chiedono che cosa sia la Camera dei Segreti, e viene raccontata loro una vecchia leggenda. Godric Grifondoro, Tosca Tassorosso, Cosetta Corvonero e Salazar Serpeverde fondarono insieme Hogwarts. Serpeverde voleva insegnare solo a ragazzi di famiglie tutte magiche. Gli altri non erano d’accordo, e lui lasciò la scuola. Si dice che abbia costruito una camera nascosta, che solo il suo erede può aprire, e che dentro ci sia un mostro.',
    },
  },
  BINNS: {
    title: {
      en: 'A question in History of Magic',
      it: 'Una domanda a Storia della Magia',
    },
    body: {
      en: 'Professor Binns is a ghost, and his lessons put everyone to sleep. [[hermione-granger|Hermione]] raises her hand and asks him about the Chamber of Secrets. He is not used to questions. He tells the legend to a class that for once is listening, and then says that there is no Chamber and no monster.',
      it: 'Il professor Rüf è un fantasma, e le sue lezioni fanno addormentare tutti. [[hermione-granger|Hermione]] alza la mano e gli chiede della Camera dei Segreti. Lui non è abituato alle domande. Racconta la leggenda a una classe che per una volta lo ascolta, poi dice che non esistono né la Camera né il mostro.',
    },
  },
} satisfies Record<string, Story>
