import type { Story } from '~/data/types'

/**
 * The fourth story’s characters in the earlier ones, and its scenes up to chapter 65.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const GOBLET_OPENING_SCENES = {
  BROKENLEG: {
    title: { en: 'The neighbour with the cats', it: 'La vicina con i gatti' },
    body: {
      en: 'When the Dursleys go out for the day, they leave [[harry-potter|Harry]] with Mrs Figg. She keeps showing him photographs of all the cats she has ever had, and he is terribly bored. On [[dudley-dursley|Dudley]]’s birthday she cannot take him, because she has tripped over one of her cats and broken her leg. The Dursleys do not want to leave Harry alone in the house. So, for once, he goes to the zoo with them.',
      it: 'Quando i Dursley escono per tutto il giorno, lasciano [[harry-potter|Harry]] dalla signora Figg. Lei gli mostra di continuo le fotografie di tutti i gatti che ha avuto, e lui si annoia moltissimo. Il giorno del compleanno di [[dudley-dursley|Dudley]] non può tenerlo, perché è inciampata in uno dei suoi gatti e si è rotta una gamba. I Dursley non vogliono lasciare Harry da solo in casa. Così, per una volta, va allo zoo con loro.',
    },
  },
  STALECAKE: {
    title: { en: 'A slice of old cake', it: 'Una fetta di torta vecchia' },
    body: {
      en: 'The summer starts badly for Mrs Figg. She is crossing the road on crutches when [[dudley-dursley|Dudley]], out on his new racing bike, knocks her down. Later [[harry-potter|Harry]] has to spend a day at her house again, and it is not as bad as usual. She lets him watch television. She also gives him some chocolate cake, but it tastes as if she has kept it for years.',
      it: 'L’estate comincia male per la signora Figg. Sta attraversando la strada con le stampelle quando [[dudley-dursley|Dudley]], in giro con la bicicletta da corsa nuova, la butta a terra. Più tardi [[harry-potter|Harry]] deve passare un’altra giornata a casa sua, e va meglio del solito. Lei gli lascia guardare la televisione. Gli dà anche un po’ di torta al cioccolato, ma dal sapore sembra che la conservi da anni.',
    },
  },
  TICKLED: {
    title: {
      en: 'An afternoon by the lake',
      it: 'Un pomeriggio in riva al lago',
    },
    body: {
      en: 'The exams are over, and the students can at last enjoy the sun. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] go down to the lake. The giant squid is lying in the warm shallow water. [[fred-weasley|Fred]], [[george-weasley|George]] and [[lee-jordan|Lee Jordan]] are tickling its tentacles. It does nothing to stop them, and the afternoon goes by in peace.',
      it: 'Gli esami sono finiti, e gli studenti possono finalmente godersi il sole. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] scendono al lago. La piovra gigante è distesa nell’acqua bassa e tiepida. [[fred-weasley|Fred]], [[george-weasley|George]] e [[lee-jordan|Lee Jordan]] le fanno il solletico ai tentacoli. Lei non fa niente per fermarli, e il pomeriggio passa tranquillo.',
    },
  },
  AWARDGUESS: {
    title: { en: 'Ron’s guess', it: 'L’ipotesi di Ron' },
    body: {
      en: 'Fifty years ago a student called [[tom-riddle|Tom Riddle]] won a special award for services to the school. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] wonder what he did to deserve it. Ron has an idea of his own: perhaps he saved a teacher from the giant squid. But the squid had nothing to do with the award.',
      it: 'Cinquant’anni fa uno studente di nome [[tom-riddle|Tom Riddle]] vinse un premio speciale per i servizi resi alla scuola. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] si chiedono che cosa abbia fatto per meritarlo. Ron ha una sua idea: forse ha salvato un insegnante dalla piovra gigante. Ma la piovra non c’entrava niente con il premio.',
    },
  },
  LISTENER: {
    title: { en: 'Voices behind a door', it: 'Voci dietro una porta' },
    body: {
      en: 'Frank is an old Muggle who looks after an empty house. One night he finds that someone is inside. He goes in, climbs the stairs and hears voices behind a door. It is Lord Voldemort, talking with his servant Peter Pettigrew about a plan against [[harry-potter|Harry]]. Nagini, Voldemort’s huge snake, slides past the old man and tells her master that he is there. Voldemort raises a wand and kills him.',
      it: 'Frank è un vecchio Babbano che si occupa di una casa vuota. Una notte scopre che dentro c’è qualcuno. Entra, sale le scale e sente delle voci dietro una porta. È Lord Voldemort, che parla con il suo servo Peter Minus di un piano contro [[harry-potter|Harry]]. Nagini, l’enorme serpente di Voldemort, striscia accanto al vecchio e avverte il padrone della sua presenza. Voldemort alza una bacchetta e lo uccide.',
    },
  },
  DINNERCLOTHES: {
    title: {
      en: 'A mystery in the big house',
      it: 'Un mistero nella casa grande',
    },
    body: {
      en: 'The Riddles are rich and proud, and in their village hardly anybody likes them. One morning their maid finds them dead in the drawing room, still dressed for dinner: Mr Riddle, Mrs Riddle and their grown-up son. Doctors find no wound and no illness. All three simply look terrified. The police arrest the gardener, [[frank-bryce|Frank Bryce]], but there is no proof against him and they have to let him go.',
      it: 'I Riddle sono ricchi e superbi, e nel loro villaggio non piacciono quasi a nessuno. Una mattina la domestica li trova morti in salotto, ancora vestiti per la cena: il signor Riddle, la signora Riddle e il figlio adulto. I medici non trovano né ferite né malattie. Tutti e tre hanno solo un’aria terrorizzata. La polizia arresta il giardiniere, [[frank-bryce|Frank Bryce]], ma contro di lui non ci sono prove e deve lasciarlo andare.',
    },
  },
  PUBTALK: {
    title: { en: 'Talk at the pub', it: 'Chiacchiere al pub' },
    body: {
      en: 'Three people have been found dead in the big house, and the whole village meets at the pub to talk about it. Then the news comes that the gardener, [[frank-bryce|Frank Bryce]], has been arrested. Dot has known him since he was a child, and she says that he already had a terrible temper then. The police let him go for lack of proof. Dot does not change her mind. She thinks that he should leave the village.',
      it: 'Nella casa grande sono state trovate morte tre persone, e tutto il villaggio si ritrova al pub per parlarne. Poi arriva la notizia che il giardiniere, [[frank-bryce|Frank Bryce]], è stato arrestato. Dot lo conosce fin da bambino, e dice che aveva un pessimo carattere già allora. La polizia lo rilascia per mancanza di prove. Dot non cambia idea. Secondo lei dovrebbe andarsene dal villaggio.',
    },
  },
  NEVERBACK: {
    title: {
      en: 'The witch who knew too much',
      it: 'La strega che sapeva troppo',
    },
    body: {
      en: 'Bertha works for the Ministry of Magic. [[peter-pettigrew|Peter Pettigrew]] helps to capture her for his master, [[lord-voldemort|Lord Voldemort]]. She knows things that are useful to Voldemort. He makes her tell him everything, and then he kills her. One night the two of them speak about it in an empty house. [[frank-bryce|Frank Bryce]], an old gardener, hears them from behind the door.',
      it: 'Bertha lavora per il Ministero della Magia. [[peter-pettigrew|Peter Minus]] aiuta a catturarla per il suo padrone, [[lord-voldemort|Lord Voldemort]]. Lei sa delle cose che a Voldemort servono. Lui le fa dire tutto, e poi la uccide. Una notte i due ne parlano in una casa vuota. [[frank-bryce|Frank Bryce]], un vecchio giardiniere, li sente da dietro la porta.',
    },
  },
  SCARLETTER: {
    title: { en: 'A letter to a godfather', it: 'Una lettera al padrino' },
    body: {
      en: 'Harry wakes up at the Dursleys’ house with a pain in his scar. He has dreamed of [[lord-voldemort|Voldemort]]. The last time the scar hurt like this, Voldemort was close by. Harry would like to ask someone for advice, and thinks of his friends and of [[albus-dumbledore|Dumbledore]]. In the end he writes to Sirius, his godfather, who is in hiding. He tells him about the scar, but not about the dream.',
      it: 'Harry si sveglia a casa dei Dursley con un dolore alla cicatrice. Ha sognato [[lord-voldemort|Voldemort]]. L’ultima volta che la cicatrice gli ha fatto così male, Voldemort era vicino. Harry vorrebbe chiedere consiglio a qualcuno, e pensa ai suoi amici e a [[albus-dumbledore|Silente]]. Alla fine scrive a Sirius, il suo padrino, che vive nascosto. Gli racconta della cicatrice, ma non del sogno.',
    },
  },
  STAMPS: {
    title: { en: 'Too many stamps', it: 'Troppi francobolli' },
    body: {
      en: 'Molly wants to invite [[harry-potter|Harry]] to the final of the Quidditch World Cup. She writes to the Dursleys and sends the letter by the Muggle post. She does not know how many stamps it needs, so she covers the whole envelope with them. The postman finds it so funny that he rings the bell. Vernon is furious and does not want to let Harry go. Then Harry mentions his godfather, [[sirius-black|Sirius Black]], and Vernon gives in.',
      it: 'Molly vuole invitare [[harry-potter|Harry]] alla finale della Coppa del Mondo di Quidditch. Scrive ai Dursley e spedisce la lettera con la posta dei Babbani. Non sa quanti francobolli servano, così ne ricopre tutta la busta. Il postino lo trova così buffo che suona il campanello. Vernon è furioso e non vuole lasciar andare Harry. Poi Harry nomina il suo padrino, [[sirius-black|Sirius Black]], e Vernon cede.',
    },
  },
  TONGUE: {
    title: { en: 'A sweet on the floor', it: 'Una caramella sul pavimento' },
    body: {
      en: 'Arthur comes to fetch [[harry-potter|Harry]] through the Dursleys’ fireplace, and wrecks half the living room. Dudley is on a strict diet. Before he leaves, Fred drops some sweets on the floor on purpose. Dudley eats one, and his tongue swells up and grows longer and longer. Petunia tries to pull it out. [[vernon-dursley|Vernon]] throws china ornaments at Arthur, who is only trying to help.',
      it: 'Arthur viene a prendere [[harry-potter|Harry]] passando per il camino dei Dursley, e distrugge mezzo salotto. Dudley segue una dieta rigida. Prima di andarsene, Fred lascia cadere apposta delle caramelle sul pavimento. Dudley ne mangia una, e la lingua gli si gonfia e diventa sempre più lunga. Petunia cerca di tirarla via. [[vernon-dursley|Vernon]] lancia soprammobili di porcellana contro Arthur, che vuole solo aiutare.',
    },
  },
  WHEEZES: {
    title: { en: 'Jokes for sale', it: 'Scherzi in vendita' },
    body: {
      en: 'For some time loud bangs have been coming from Fred and George’s room. The twins are inventing trick sweets and magic jokes, and they want to sell them. Molly finds their order forms and burns them. She would like to see them with a good job at the Ministry of Magic. They would rather open a joke shop. When [[harry-potter|Harry]] arrives at The Burrow, mother and sons are quarrelling about it again.',
      it: 'Da un po’ di tempo dalla camera di Fred e George arrivano dei forti scoppi. I gemelli inventano caramelle truccate e scherzi magici, e vogliono venderli. Molly trova i moduli per gli ordini e li brucia. Le piacerebbe vederli con un buon posto al Ministero della Magia. Loro preferirebbero aprire un negozio di scherzi. Quando [[harry-potter|Harry]] arriva alla Tana, madre e figli stanno litigando di nuovo per questo.',
    },
  },
  PIGNAME: {
    title: { en: 'The name that stuck', it: 'Un nome per sempre' },
    body: {
      en: '[[sirius-black|Sirius Black]] has given [[ron-weasley|Ron]] a tiny owl. Ginny finds a name for him, Pigwidgeon, because she thinks that it is sweet. Ron would like to change it, but it is too late: the owl will not answer to anything else. So Ron calls him Pig. He is so noisy and excited that he annoys the other owls in the house, and Ron has to keep him in his bedroom.',
      it: '[[sirius-black|Sirius Black]] ha regalato a [[ron-weasley|Ron]] un gufo minuscolo. Ginny gli trova un nome, Leotordo, perché le sembra carino. Ron vorrebbe cambiarlo, ma è troppo tardi: il gufo non risponde a nessun altro nome. Così Ron lo chiama Leo. È così rumoroso e agitato che dà fastidio agli altri gufi di casa, e Ron deve tenerlo in camera sua.',
    },
  },
  LAWNMOWER: {
    title: { en: 'The lawnmower', it: 'Il tosaerba' },
    body: {
      en: 'Otto has a lawnmower with powers that no lawnmower should have, and it gets him into trouble. [[arthur-weasley|Arthur]], who deals with bewitched Muggle objects at the Ministry of Magic, makes the problem go away. Otto’s brother Ludo does not forget the favour. When the final of the Quidditch World Cup comes round, he finds excellent seats for the whole Weasley family.',
      it: 'Otto ha un tosaerba con dei poteri che nessun tosaerba dovrebbe avere, e si mette nei guai. [[arthur-weasley|Arthur]], che al Ministero della Magia si occupa degli oggetti babbani stregati, sistema la faccenda. Ludo, il fratello di Otto, non dimentica il favore. Quando arriva la finale della Coppa del Mondo di Quidditch, trova degli ottimi posti per tutta la famiglia Weasley.',
    },
  },
  CAULDRONS: {
    title: { en: 'A report on cauldrons', it: 'Una relazione sui calderoni' },
    body: {
      en: 'Percy has his first job, at the Ministry of Magic. He is writing a report on how thick a cauldron should be, because some of those from abroad are too thin and leak. His family finds it very boring, but he takes it very seriously. Above all he admires his boss, Mr Crouch, who is strict and always follows the rules. Percy talks about him so much that [[ron-weasley|Ron]] jokes that the two will soon be engaged.',
      it: 'Percy ha il suo primo lavoro, al Ministero della Magia. Scrive una relazione su quanto deve essere spesso un calderone, perché alcuni di quelli stranieri sono troppo sottili e perdono. La sua famiglia la trova noiosissima, ma lui la prende molto sul serio. Soprattutto ammira il suo capo, il signor Crouch, che è severo e segue sempre le regole. Percy parla così tanto di lui che [[ron-weasley|Ron]] scherza: presto i due si fidanzeranno.',
    },
  },
  EARRING: {
    title: { en: 'The two eldest brothers', it: 'I due fratelli maggiori' },
    body: {
      en: '[[harry-potter|Harry]] meets [[ron-weasley|Ron]]’s two eldest brothers for the first time. Charlie works with dragons: his hands are rough, and he has a burn on one arm. Bill Weasley works for a bank, and Harry expected someone like [[percy-weasley|Percy]]. Instead he has long hair tied back and a fang hanging from one ear. At dinner [[molly-weasley|Molly]] complains about the earring and offers to cut his hair.',
      it: '[[harry-potter|Harry]] conosce i due fratelli maggiori di [[ron-weasley|Ron]]. Charlie lavora con i draghi: ha le mani ruvide e una scottatura su un braccio. Bill Weasley lavora per una banca, e Harry si aspettava qualcuno come [[percy-weasley|Percy]]. Invece ha i capelli lunghi legati dietro la testa e una zanna appesa a un orecchio. A cena [[molly-weasley|Molly]] si lamenta dell’orecchino e si offre di tagliargli i capelli.',
    },
  },
  OLDBOOT: {
    title: { en: 'An old boot', it: 'Un vecchio stivale' },
    body: {
      en: 'Early in the morning Arthur leads his children, [[harry-potter|Harry]] and [[hermione-granger|Hermione]] through the countryside. They meet Amos, who works with Arthur at the Ministry of Magic, and his son Cedric. Amos can hardly believe that he is shaking hands with Harry Potter. Then they all gather round an old boot and take hold of it. It is a Portkey, an object that carries people far away in a moment. It takes them to the Quidditch World Cup.',
      it: 'Di mattina presto Arthur guida i figli, [[harry-potter|Harry]] e [[hermione-granger|Hermione]] attraverso la campagna. Incontrano Amos, che lavora con Arthur al Ministero della Magia, e suo figlio Cedric. Amos quasi non crede di avere davanti Harry Potter. Poi si riuniscono tutti intorno a un vecchio stivale e lo afferrano. È una Passaporta, un oggetto che in un attimo trasporta le persone lontano. Li porta alla Coppa del Mondo di Quidditch.',
    },
  },
  SORELOSERS: {
    title: { en: 'A match not forgotten', it: 'Una partita non dimenticata' },
    body: {
      en: 'On the way to the World Cup, Fred and George meet [[cedric-diggory|Cedric]], and they are not pleased. Last year his team, Hufflepuff, beat Gryffindor. [[amos-diggory|Amos]] makes things worse. He tells everyone how proud he is that his son has beaten [[harry-potter|Harry]]. Cedric is embarrassed, and explains that Harry only lost because he fell off his broom. But the twins have not forgotten that defeat.',
      it: 'In viaggio verso la Coppa del Mondo Fred e George incontrano [[cedric-diggory|Cedric]], e non ne sono contenti. L’anno prima la sua squadra, Tassorosso, ha battuto Grifondoro. [[amos-diggory|Amos]] peggiora le cose. Dice a tutti quanto è fiero che suo figlio abbia battuto [[harry-potter|Harry]]. Cedric è imbarazzato, e spiega che Harry ha perso solo perché è caduto dalla scopa. Ma i gemelli non hanno dimenticato quella sconfitta.',
    },
  },
  TWOFIELDS: {
    title: { en: 'A kilt and a poncho', it: 'Un kilt e un poncho' },
    body: {
      en: 'Basil works for the Ministry of Magic, and he has been up all night to welcome the people arriving for the World Cup. To look like a Muggle he has put on a kilt and a poncho. He checks his list and sends the guests to their campsites. [[arthur-weasley|Arthur]] and his family go to the first field. [[amos-diggory|Amos]] and [[cedric-diggory|Cedric]] are in the second, and have to ask for Mr Payne, the Muggle who runs it.',
      it: 'Basil lavora per il Ministero della Magia, ed è rimasto sveglio tutta la notte per accogliere chi arriva alla Coppa del Mondo. Per sembrare un Babbano si è messo un kilt e un poncho. Controlla l’elenco e manda gli ospiti ai loro campeggi. [[arthur-weasley|Arthur]] e la sua famiglia vanno nel primo campo. [[amos-diggory|Amos]] e [[cedric-diggory|Cedric]] sono nel secondo, e devono chiedere del signor Payne, il Babbano che lo gestisce.',
    },
  },
  MEMORY: {
    title: { en: 'Strange guests', it: 'Ospiti strani' },
    body: {
      en: 'Mr Roberts is a Muggle who runs a campsite. For the World Cup people have come from all over, and they are odd. They do not understand ordinary money, and two of them have tried to pay with huge gold coins. He says so to [[arthur-weasley|Arthur]], and he is starting to grow suspicious. At that moment a wizard appears out of nowhere and points a wand at him. Mr Roberts forgets what was worrying him. The Ministry has to do this to him several times a day.',
      it: 'Il signor Roberts è un Babbano che gestisce un campeggio. Per la Coppa del Mondo è arrivata gente da ogni parte, e sono ospiti strani. Non capiscono i soldi normali, e due di loro hanno cercato di pagare con enormi monete d’oro. Lo dice ad [[arthur-weasley|Arthur]], e comincia a insospettirsi. In quel momento un mago compare dal nulla e gli punta contro una bacchetta. Il signor Roberts dimentica che cosa lo preoccupava. Il Ministero deve farglielo più volte al giorno.',
    },
  },
  MATCHBOX: {
    title: { en: 'Camping like Muggles', it: 'In campeggio come i Babbani' },
    body: {
      en: 'At the World Cup the wizards must not attract attention, and Arthur is delighted. He wants to do everything as Muggles do. The tents go up by hand, and lunch will be cooked over a fire. The matches are the hard part. Each time he manages to light one he is so surprised that he drops it. [[hermione-granger|Hermione]] shows him how to do it, and at last the fire burns.',
      it: 'Alla Coppa del Mondo i maghi non devono dare nell’occhio, e Arthur ne è felicissimo. Vuole fare tutto come i Babbani. Le tende si montano a mano, e il pranzo si cucinerà sul fuoco. Il difficile sono i fiammiferi. Ogni volta che riesce ad accenderne uno è così sorpreso che lo lascia cadere. [[hermione-granger|Hermione]] gli fa vedere come si fa, e finalmente il fuoco si accende.',
    },
  },
  SAMESMELL: {
    title: {
      en: 'A tent that smells of cats',
      it: 'Una tenda che sa di gatto',
    },
    body: {
      en: '[[arthur-weasley|Arthur]] has borrowed two tents for the World Cup. From outside they look tiny. [[harry-potter|Harry]] bends down, goes into one and finds a whole flat, with a kitchen and a bathroom. What surprises him most is that it reminds him of Mrs Figg’s house. There are the same crocheted covers on chairs that do not match, and the same strong smell of cats.',
      it: '[[arthur-weasley|Arthur]] si è fatto prestare due tende per la Coppa del Mondo. Da fuori sembrano minuscole. [[harry-potter|Harry]] si china, entra in una e trova un intero appartamento, con la cucina e il bagno. La cosa che lo sorprende di più è che gli ricorda la casa della signora Figg. Ci sono le stesse coperte all’uncinetto sulle sedie spaiate, e lo stesso forte odore di gatto.',
    },
  },
  SLUG: {
    title: { en: 'The giant slug', it: 'Il lumacone gigante' },
    body: {
      en: 'Kevin is a very small boy, and he is at the World Cup with his parents. He takes his father’s wand and uses it on a slug, and the slug swells up. [[harry-potter|Harry]] is passing by with [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] when the boy’s mother comes out of the tent. She tells him off, and steps on the slug by mistake. It bursts, and Kevin is very upset.',
      it: 'Kevin è un bambino molto piccolo, ed è alla Coppa del Mondo con i genitori. Prende la bacchetta del padre e la usa su un lumacone, e il lumacone si gonfia. [[harry-potter|Harry]] passa di lì con [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] proprio quando la madre del bambino esce dalla tenda. Lei lo sgrida, e per sbaglio calpesta il lumacone. Quello scoppia, e Kevin ci rimane malissimo.',
    },
  },
  NIGHTDRESS: {
    title: { en: 'Dressed as a Muggle', it: 'Vestito da Babbano' },
    body: {
      en: 'For the World Cup every wizard has to dress like a Muggle. Archie has put on a long nightdress with flowers. A man from the Ministry of Magic holds out a pair of trousers and begs him to wear them, because only Muggle women dress like that. Archie refuses. He likes to feel the air around him. [[hermione-granger|Hermione]] laughs so much that she has to walk away until he has gone.',
      it: 'Per la Coppa del Mondo tutti i maghi devono vestirsi come i Babbani. Archie si è messo una lunga camicia da notte a fiori. Un uomo del Ministero della Magia gli porge un paio di pantaloni e lo supplica di metterli, perché tra i Babbani solo le donne si vestono così. Archie rifiuta. Gli piace sentire l’aria addosso. [[hermione-granger|Hermione]] ride così tanto che deve allontanarsi finché lui non se n’è andato.',
    },
  },
  SHAMROCKS: {
    title: { en: 'The green tents', it: 'Le tende verdi' },
    body: {
      en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] come to a group of tents covered in shamrocks. Seamus is sitting in front of one with his mother and Dean. They have come to support Ireland. The Ministry of Magic is not happy with all that green, but Mrs Finnigan sees nothing wrong with it. Then she gives the three of them a hard look and asks which team they support. They promise her that it is Ireland.',
      it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] arrivano a un gruppo di tende coperte di trifogli. Seamus è seduto davanti a una di esse con la madre e Dean. Sono venuti a tifare per l’Irlanda. Il Ministero della Magia non è contento di tutto quel verde, ma la signora Finnigan non ci vede niente di male. Poi guarda i tre con aria severa e chiede per quale squadra tifano. Loro le assicurano che tifano per l’Irlanda.',
    },
  },
  RESERVE: {
    title: { en: 'Good news from Oliver', it: 'Buone notizie da Oliver' },
    body: {
      en: 'Oliver has finished school, and he is at the World Cup with his parents. When he sees [[harry-potter|Harry]], who used to play in his team, he drags him to their tent to introduce him. He has something exciting to tell him too. Puddlemere United, a real Quidditch club, has taken him on as a reserve player.',
      it: 'Oliver ha finito la scuola, ed è alla Coppa del Mondo con i genitori. Quando vede [[harry-potter|Harry]], che giocava nella sua squadra, lo trascina fino alla loro tenda per presentarglielo. Ha anche una bella notizia da dargli. Il Puddlemere United, una vera squadra di Quidditch, lo ha preso come giocatore di riserva.',
    },
  },
  PASSERSBY: {
    title: { en: 'Colleagues going by', it: 'Colleghi di passaggio' },
    body: {
      en: 'Many people from the Ministry of Magic hurry past the Weasleys’ tent, and [[arthur-weasley|Arthur]] explains who they are. Cuthbert Mockridge deals with the goblins. Gilbert Wimple tests new charms, and has had horns for a while. Arnold Peasegood makes Muggles forget the magic they have seen. Last come Bode and Croaker. Their work is top secret, and not even Arthur has any idea what they do all day.',
      it: 'Davanti alla tenda dei Weasley passano di corsa molte persone del Ministero della Magia, e [[arthur-weasley|Arthur]] spiega chi sono. Cuthbert Mockridge tratta con i folletti. Gilbert Wimple prova nuovi incantesimi, e da un po’ ha le corna. Arnold Peasegood fa dimenticare ai Babbani la magia che hanno visto. Per ultimi arrivano Bode e Croaker. Il loro lavoro è segretissimo, e nemmeno Arthur ha idea di che cosa facciano tutto il giorno.',
    },
  },
  WAGERS: {
    title: { en: 'Place your bets', it: 'Fate le vostre scommesse' },
    body: {
      en: 'Ludo is taking bets on the World Cup final. Roddy Pontner thinks that Bulgaria will score first. Agatha Timms has bet half of her eel farm that the match will last a week. Then it is the turn of Fred and George. They put down all their savings, and a fake wand as well. They say that Ireland will win, but that [[viktor-krum|Viktor Krum]] will catch the Snitch. [[arthur-weasley|Arthur]] does not like it, but Ludo accepts the bet.',
      it: 'Ludo raccoglie scommesse sulla finale della Coppa del Mondo. Secondo Roddy Pontner sarà la Bulgaria a segnare per prima. Agatha Timms ha scommesso metà del suo allevamento di anguille che la partita durerà una settimana. Poi tocca a Fred e George. Puntano tutti i loro risparmi, più una bacchetta finta. Dicono che vincerà l’Irlanda, ma che il Boccino lo prenderà [[viktor-krum|Viktor Krum]]. Ad [[arthur-weasley|Arthur]] la cosa non piace, ma Ludo accetta la scommessa.',
    },
  },
  CARPETS: {
    title: { en: 'A family carpet', it: 'Un tappeto per famiglie' },
    body: {
      en: 'Ali Bashir sells flying carpets, and he wants to sell them in Britain. He is sure that they would be perfect for a family. But in Britain a carpet counts as a Muggle object, and it is against the law to bewitch one. At the World Cup Mr Crouch warns [[arthur-weasley|Arthur]], who deals with such cases, that Bashir is furious and wants to talk to him. Arthur has already explained the ban to him more than once.',
      it: 'Ali Bashir vende tappeti volanti, e vuole venderli in Gran Bretagna. È sicuro che sarebbero perfetti per una famiglia. Ma in Gran Bretagna un tappeto è considerato un oggetto dei Babbani, e stregarlo è contro la legge. Alla Coppa del Mondo il signor Crouch avverte [[arthur-weasley|Arthur]], che si occupa di questi casi, che Bashir è furioso e vuole parlargli. Arthur gli ha già spiegato il divieto più di una volta.',
    },
  },
  WRONGNAME: {
    title: { en: 'The wrong name', it: 'Il nome sbagliato' },
    body: {
      en: 'At the World Cup Percy’s boss, [[barty-crouch|Mr Crouch]], comes to the Weasleys’ tent. Percy admires him more than anyone, and tries to make a good impression on him. But Mr Crouch calls him Weatherby. He has been working with Percy for weeks and has not learned his name. Percy is very embarrassed, because his whole family has heard.',
      it: 'Alla Coppa del Mondo il capo di Percy, il [[barty-crouch|signor Crouch]], arriva alla tenda dei Weasley. Percy lo ammira più di chiunque altro, e cerca di fargli una buona impressione. Ma il signor Crouch lo chiama Weatherby. Lavora con Percy da settimane e non ha imparato il suo nome. Percy è molto imbarazzato, perché ha sentito tutta la famiglia.',
    },
  },
  RONSHERO: {
    title: { en: 'Ron’s hero', it: 'L’eroe di Ron' },
    body: {
      en: 'The final of the Quidditch World Cup is between Ireland and Bulgaria. [[harry-potter|Harry]] and [[hermione-granger|Hermione]] are there with Ron’s family. For Ron there is one player who is worth more than all the others: Viktor Krum, the Seeker of Bulgaria. He admires the way Krum flies, and he could talk about him for hours. His friends soon know all about it.',
      it: 'La finale della Coppa del Mondo di Quidditch è tra Irlanda e Bulgaria. [[harry-potter|Harry]] e [[hermione-granger|Hermione]] sono lì con la famiglia di Ron. Per Ron c’è un giocatore che vale più di tutti gli altri: Viktor Krum, il Cercatore della Bulgaria. Ammira il suo modo di volare, e potrebbe parlare di lui per ore. I suoi amici ormai sanno tutto.',
    },
  },
  MALFOYBOX: {
    title: { en: 'Guests of the Minister', it: 'Ospiti del Ministro' },
    body: {
      en: '[[arthur-weasley|Arthur]] has seats for the World Cup final, and he is there with his family and [[harry-potter|Harry]]. In the stadium they meet Lucius and Draco. The Malfoys are personal guests of [[cornelius-fudge|Cornelius Fudge]], the Minister for Magic, and will watch the match with him. Lucius cannot resist a nasty remark about the Weasleys’ seats. He and Arthur have never been able to stand each other.',
      it: '[[arthur-weasley|Arthur]] ha dei posti per la finale della Coppa del Mondo, ed è lì con la famiglia e con [[harry-potter|Harry]]. Allo stadio incontrano Lucius e Draco. I Malfoy sono ospiti personali di [[cornelius-fudge|Cornelius Caramell]], il Ministro della Magia, e guarderanno la partita con lui. Lucius non resiste e fa una battuta cattiva sui posti dei Weasley. Lui e Arthur non si sono mai potuti sopportare.',
    },
  },
  TOPBOX: {
    title: { en: 'A bad smell', it: 'Un cattivo odore' },
    body: {
      en: '[[lucius-malfoy|Lucius]] has given a large sum to the wizards’ hospital, and [[cornelius-fudge|Cornelius Fudge]] thanks him with seats in the best box at the World Cup final. So Narcissa finds herself behind [[arthur-weasley|Arthur]] and his children. She is slim and blonde. She would be beautiful, but among people she looks down on she always seems to have a bad smell in front of her.',
      it: '[[lucius-malfoy|Lucius]] ha donato molti soldi all’ospedale dei maghi, e [[cornelius-fudge|Cornelius Caramell]] lo ringrazia con dei posti nella tribuna migliore per la finale della Coppa del Mondo. Così Narcissa si ritrova dietro ad [[arthur-weasley|Arthur]] e ai suoi figli. È snella e bionda. Sarebbe bella, ma in mezzo a persone che disprezza ha sempre l’aria di chi sente un cattivo odore.',
    },
  },
  NOTDOBBY: {
    title: {
      en: 'A house-elf with no head for heights',
      it: 'Un’elfa che soffre di vertigini',
    },
    body: {
      en: 'At the World Cup final [[harry-potter|Harry]] sees a house-elf and calls her Dobby. It is not him, but she knows Dobby well. Her name is Winky. Her master, [[barty-crouch|Mr Crouch]], has told her to keep a seat for him, and she obeys, although heights terrify her. She sits at the top of the stadium with her hands over her eyes. Mr Crouch never comes.',
      it: 'Alla finale della Coppa del Mondo [[harry-potter|Harry]] vede un elfo domestico e lo chiama Dobby. Non è lui, ma un’elfa che Dobby lo conosce bene. Si chiama Winky. Il suo padrone, il [[barty-crouch|signor Crouch]], le ha detto di tenergli il posto, e lei obbedisce, anche se l’altezza la terrorizza. Resta seduta in cima allo stadio con le mani sugli occhi. Il signor Crouch non arriva mai.',
    },
  },
  MIMING: {
    title: { en: 'A whole day of gestures', it: 'Un giorno intero a gesti' },
    body: {
      en: 'Fudge is sitting next to the Bulgarian Minister for Magic, and thinks that he does not understand a word of English. So he explains everything to him with his hands. He introduces [[harry-potter|Harry]] to him, and the man gets excited only when he notices the scar. Fudge cannot even pronounce his name. When the match is over, the Bulgarian says in English that his team has fought bravely. Fudge is furious. The other man has found it all very funny.',
      it: 'Caramell è seduto accanto al Ministro della Magia bulgaro, e crede che non capisca una parola di inglese. Così gli spiega tutto con le mani. Gli presenta [[harry-potter|Harry]], e l’altro si entusiasma solo quando nota la cicatrice. Caramell non riesce nemmeno a pronunciare il suo nome. Quando la partita finisce, il bulgaro dice in inglese che la sua squadra si è battuta con coraggio. Caramell è furioso. L’altro si è divertito moltissimo.',
    },
  },
  GOLDRAIN: {
    title: { en: 'Raining gold', it: 'Pioggia d’oro' },
    body: {
      en: 'Ireland’s mascots fly into the stadium. They are leprechauns, tiny creatures that can fly, and together they draw shapes in the sky. They also throw gold coins down on the crowd, and Ron collects some. That day [[harry-potter|Harry]] bought him a pair of magic binoculars, because Ron had no money. Now he gives Harry some of the gold to pay for them.',
      it: 'Le mascotte dell’Irlanda entrano in volo nello stadio. Sono i Lepricani, creature minuscole che sanno volare, e insieme disegnano figure nel cielo. Lanciano anche monete d’oro sul pubblico, e Ron ne raccoglie un po’. Quel giorno [[harry-potter|Harry]] gli ha comprato un binocolo magico, perché Ron non aveva soldi. Adesso Ron gli dà un po’ di quell’oro per pagarglielo.',
    },
  },
  BEWITCHED: {
    title: { en: 'The dance of the Veela', it: 'Il ballo delle Veela' },
    body: {
      en: 'Bulgaria’s mascots are the Veela, who look like beautiful women. When they dance, those who watch forget everything else. Even some of Ireland’s fans believe for a moment that they support Bulgaria. During the match the Veela dance again, and this time it is the referee, Hassan Mostafa, who cannot look away. When he comes to his senses he wants them off the pitch. Then Ireland’s mascots, the [[leprechauns|leprechauns]], make fun of the Veela. The Veela are furious, and a fight breaks out.',
      it: 'Le mascotte della Bulgaria sono le Veela, che sembrano donne bellissime. Quando ballano, chi le guarda dimentica tutto il resto. Perfino alcuni tifosi dell’Irlanda credono per un momento di tifare per la Bulgaria. Durante la partita le Veela ballano di nuovo, e questa volta è l’arbitro, Hassan Mostafa, a non riuscire a distogliere lo sguardo. Quando torna in sé le vuole fuori dal campo. Poi le mascotte dell’Irlanda, i [[leprechauns|Lepricani]], prendono in giro le Veela. Loro si infuriano, e scoppia una rissa.',
    },
  },
  FIRSTGOAL: {
    title: { en: 'Ten points for Ireland', it: 'Dieci punti per l’Irlanda' },
    body: {
      en: 'The final has just begun. Ireland’s Chasers, Troy, [[mullet|Mullet]] and Moran, throw the Quaffle to each other so fast that [[ludo-bagman|Ludo Bagman]] only has time to say their names. For a moment the Bulgarian Chaser Levski gets hold of it, but he loses it. Troy shoots, and it is the first goal of the match. [[harry-potter|Harry]] has never seen Quidditch played like this.',
      it: 'La finale è appena cominciata. I Cacciatori dell’Irlanda, Troy, [[mullet|Mullet]] e Moran, si passano la Pluffa così in fretta che [[ludo-bagman|Ludo Bagman]] ha solo il tempo di dire i loro nomi. Per un momento la prende il Cacciatore bulgaro Levski, ma la perde. Troy tira, ed è il primo gol della partita. [[harry-potter|Harry]] non ha mai visto giocare a Quidditch così.',
    },
  },
  ONLYGOAL: {
    title: { en: 'Once past the Keeper', it: 'Una volta sola' },
    body: {
      en: 'Ireland has already scored three times, and the Bulgarians have nothing to show for their efforts. Then Ivanova gets the Quaffle and throws it past Ryan, the Irish Keeper. It does not happen again. For the rest of the match Ryan lets nothing else through. In the end Bulgaria’s Seeker, [[viktor-krum|Viktor Krum]], catches the Snitch and saves his team’s honour, but Ireland wins all the same.',
      it: 'L’Irlanda ha già segnato tre volte, e i bulgari non hanno ancora ottenuto niente. Poi Ivanova prende la Pluffa e la tira alle spalle di Ryan, il Portiere irlandese. Non succede più. Per il resto della partita Ryan non lascia passare nient’altro. Alla fine il Cercatore della Bulgaria, [[viktor-krum|Viktor Krum]], prende il Boccino e salva l’onore della squadra, ma l’Irlanda vince lo stesso.',
    },
  },
  ELBOWS: {
    title: { en: 'Rough play', it: 'Gioco scorretto' },
    body: {
      en: 'Ireland is far ahead, and the Bulgarians start to play dirty. Mullet flies towards the hoops, and the Keeper, Zograf, stops her with his elbows. The referee, [[hassan-mostafa|Hassan Mostafa]], gives Ireland a penalty. Soon after, Dimitrov flies straight at [[moran|Moran]] and almost knocks her off her broom. It is another penalty. By the end Zograf has let in seventeen goals.',
      it: 'L’Irlanda è molto avanti, e i bulgari cominciano a giocare sporco. Mullet vola verso gli anelli, e il Portiere, Zograf, la ferma a gomitate. L’arbitro, [[hassan-mostafa|Hassan Mostafa]], assegna un rigore all’Irlanda. Poco dopo Dimitrov vola addosso a [[moran|Moran]] e quasi la butta giù dalla scopa. È un altro rigore. Alla fine Zograf ha subito diciassette gol.',
    },
  },
  CRASH: {
    title: { en: 'Hard landings', it: 'Atterraggi duri' },
    body: {
      en: '[[viktor-krum|Viktor Krum]] dives towards the ground, and Aidan Lynch rushes after him. But Krum has not seen the Snitch. He is pretending, and he pulls up at the last moment. Lynch hits the ground. Healers put him back on his broom, and later he crashes once more. Ireland wins all the same. When the team goes up to receive the cup, he can hardly stand, and Connolly helps to hold him up.',
      it: '[[viktor-krum|Viktor Krum]] scende in picchiata verso terra, e Aidan Lynch gli si lancia dietro. Ma Krum non ha visto il Boccino. Sta fingendo, e all’ultimo momento risale. Lynch si schianta al suolo. I guaritori lo rimettono sulla scopa, e più tardi lui si schianta un’altra volta. L’Irlanda vince lo stesso. Quando la squadra sale a ricevere la coppa, lui si regge appena in piedi, e Connolly aiuta a sostenerlo.',
    },
  },
  BLOODYNOSE: {
    title: { en: 'The Seeker’s choice', it: 'La scelta del Cercatore' },
    body: {
      en: 'Quigley, one of the Irish Beaters, sends a Bludger at Krum and breaks his nose. Krum goes on playing. Then [[aidan-lynch|Lynch]] sees the Snitch and dives. Krum gets there first and catches it. It is worth a hundred and fifty points, and it is not enough. Ireland wins by ten. The Irish were too strong, and Krum has chosen to end the match in his own way.',
      it: 'Quigley, uno dei Battitori irlandesi, manda un Bolide addosso a Krum e gli rompe il naso. Krum continua a giocare. Poi [[aidan-lynch|Lynch]] vede il Boccino e scende in picchiata. Krum arriva per primo e lo prende. Vale centocinquanta punti, e non basta. L’Irlanda vince di dieci. Gli irlandesi erano troppo forti, e Krum ha scelto di chiudere la partita a modo suo.',
    },
  },
  BEATERS: {
    title: { en: 'The losing side', it: 'La squadra sconfitta' },
    body: {
      en: 'Vulchanov and Volkov are the two Beaters of Bulgaria. [[ludo-bagman|Ludo Bagman]] calls out their names, and they fly into the stadium in red robes with the rest of the team. Their job is to keep the Bludgers away from their own players and hit them at the Irish. Bulgaria loses by ten points. Afterwards the whole team goes up to the best box to shake hands, in front of [[harry-potter|Harry]] and his friends.',
      it: 'Vulchanov e Volkov sono i due Battitori della Bulgaria. [[ludo-bagman|Ludo Bagman]] chiama i loro nomi, e loro entrano in volo nello stadio vestiti di rosso, con il resto della squadra. Il loro compito è tenere i Bolidi lontani dai compagni e colpirli verso gli irlandesi. La Bulgaria perde di dieci punti. Dopo la partita tutta la squadra sale in tribuna d’onore per le strette di mano, davanti a [[harry-potter|Harry]] e ai suoi amici.',
    },
  },
  PAYUP: {
    title: { en: 'The twins were right', it: 'I gemelli avevano ragione' },
    body: {
      en: 'Before the final Fred and George bet all their money on a very unusual result: Ireland would win, but Bulgaria’s Seeker, [[viktor-krum|Viktor Krum]], would catch the Snitch. It goes exactly like that. Ludo has commented on the whole match, and he is still saying how unexpected it was when the twins appear in front of him. They want their money. He admits that he owes it to them, and asks how much it is.',
      it: 'Prima della finale Fred e George hanno scommesso tutti i loro soldi su un risultato molto insolito: avrebbe vinto l’Irlanda, ma il Boccino lo avrebbe preso il Cercatore della Bulgaria, [[viktor-krum|Viktor Krum]]. Va esattamente così. Ludo ha commentato tutta la partita, e sta ancora dicendo che è stata una sorpresa quando i gemelli gli compaiono davanti. Vogliono i loro soldi. Lui ammette di doverglieli, e chiede quanto fa.',
    },
  },
} satisfies Record<string, Story>
