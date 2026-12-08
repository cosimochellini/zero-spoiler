import type { Story, Timeline } from '~/data/types'

/** The dated stories for the characters of the Yorknew City arc. */
export const yorknewCityChronicles = {
  // Episode 37 tells it from chapters 64–65; pinned at the record's chapter.
  // Manga-only lines (Mito taking the boy in, the steel rods' markings, the
  // tape's later minutes) stay out.
  'ging-freecss': [
    {
      episode: 37,
      chapter: 66,
      value: {
        title: { it: 'La scatola per Gon', en: 'The box for Gon' },
        body: {
          it: 'Ging e [[mito-freecss|Myto]] crescono sull’Isola Balena, dove sono gli unici bambini. Quando Myto lo segue sui monti e si perde, tutto il villaggio la cerca, ed è Ging a trovarla. Alla stessa età di [[gon-freecss|Gon]] lascia l’isola per diventare Hunter. Dieci anni dopo torna con Gon in braccio, chiede alla nonna di occuparsene e della madre dice che si sono lasciati. Lascia a Gon una scatola. Anni dopo Gon la apre con l’aiuto di [[killua|Killua]]: con il Nen si stacca l’involucro esterno e la licenza da Hunter apre la scatola interna. Dentro ci sono un anello, una scheda di memoria e una cassetta. Sul nastro Ging chiede a Gon se vuole vederlo.',
          en: 'Ging and [[mito-freecss|Mito]] grow up on Whale Island, where they are the only children. When Mito follows him into the mountains and gets lost, the whole village searches for her, and Ging is the one who finds her. At [[gon-freecss|Gon]]’s age he leaves the island to become a Hunter. Ten years later he comes back carrying Gon, asks his grandmother to look after him and says that he and the mother have split up. He leaves Gon a box. Years later Gon opens it with [[killua|Killua]]’s help: Nen makes the outer casing come off and the Hunter license opens the box inside. Inside are a ring, a memory card and a cassette. On the tape Ging asks Gon whether he wants to see him.',
        },
      },
    },
  ],
  'melody': [
    // Chapter 68 and episode 40.
    {
      episode: 40,
      chapter: 68,
      value: {
        title: { it: 'Il battito di chi mente', en: 'The heartbeat of a liar' },
        body: {
          it: 'Melody è tra i candidati per un lavoro presso un collezionista, chiusi in una stanza e attaccati da figure vestite di nero. Dopo che [[kurapika|Kurapika]] ha smascherato [[shachmono-tocino|Shachmono Tocino]], che le controlla, passa la sua catena davanti agli altri, e la catena reagisce davanti a [[squala|Squala]]. Squala dice che non prova niente. Melody risponde che il suo cuore ha accelerato nel momento in cui la catena lo ha indicato: ha il ritmo di chi mente. Squala dice che non può fidarsi né di Kurapika né di lei. L’haiku di [[basho|Basho]] chiude la questione, e Squala confessa.',
          en: 'Melody is one of the applicants for a job with a collector, locked in a room and attacked by figures in black. Once [[kurapika|Kurapika]] has exposed [[shachmono-tocino|Shachmono Tocino]], who controls them, he holds his chain in front of the others, and it reacts in front of [[squala|Squala]]. Squala says it proves nothing. Melody answers that his heart sped up the moment the chain picked him out: it has the rhythm of a liar. Squala says he cannot trust Kurapika or her either. [[basho|Basho]]’s haiku settles it, and Squala confesses.',
        },
      },
    },
    // Episode 42 ends on chapter 73, pages 1-9, where the talk at the front entrance is.
    {
      episode: 42,
      chapter: 73,
      value: {
        title: { it: 'La sonata maledetta', en: 'The cursed sonata' },
        body: {
          it: 'Di guardia con [[kurapika|Kurapika]] all’ingresso principale dell’asta, Melody gli chiede degli occhi scarlatti: ha sentito rabbia nel suo cuore. Kurapika le dice che vuole ritrovare gli occhi della sua gente e riportarli indietro. Poi le chiede perché ha accettato il lavoro. Lei cerca una sonata che si dice scritta dal diavolo, che porta sventura a chi la suona o la ascolta. Gli mostra il braccio: il suo corpo è cambiato quando ha sentito un amico suonarne una parte al flauto. L’amico è morto, e a lei è rimasto il potere di sentire il cuore delle persone. Vuole trovare la sonata e distruggerla.',
          en: 'On guard with [[kurapika|Kurapika]] at the front entrance of the auction, Melody asks him about the Scarlet Eyes: she has heard rage in his heart. Kurapika tells her he means to find his people’s eyes and bring them back. Then he asks why she took the job. She is looking for a sonata said to be written by the devil, which brings disaster on whoever plays or hears it. She shows him her arm: her body changed when she heard a friend play part of it on the flute. The friend died, and she was left with the power to hear people’s hearts. She wants to find the sonata and destroy it.',
        },
      },
    },
    // Chapter 77 (pages 1-11) and episode 44. Her finding Machi’s needle is chapter-only.
    {
      episode: 44,
      chapter: 77,
      value: {
        title: { it: 'Il flauto', en: 'The flute' },
        body: {
          it: 'Dopo lo scontro di [[uvogin|Uborghin]] con le Bestie dell’Ombra, [[kurapika|Kurapika]] vuole andargli contro, e [[dalzollene|Dalzorne]] prova a fermarlo. Melody suona un brano con il suo flauto, e chi le sta intorno si calma. Kurapika è più calmo, ma vuole ancora catturare Uborghin. Lo lega con la sua catena e lo trascina via dagli altri membri della Brigata, e le guardie del corpo partono in auto con il prigioniero.',
          en: 'After [[uvogin|Uvogin]]’s fight with the Shadow Beasts, [[kurapika|Kurapika]] wants to go after him, and [[dalzollene|Dalzollene]] tries to stop him. Melody plays a piece on her flute, and everyone around her calms down. Kurapika is calmer but still means to capture Uvogin. He binds Uvogin with his chain and pulls him away from the other Troupe members, and the bodyguards drive off with their prisoner.',
        },
      },
    },
    // Chapters 109-111 and episode 56. What she says to calm Kurapika differs between the pages.
    {
      episode: 56,
      chapter: 111,
      value: {
        title: {
          it: 'Sulle tracce della Brigata',
          en: 'On the Troupe’s trail',
        },
        body: {
          it: '[[kurapika|Kurapika]] chiede a Melody di aiutare [[killua|Killua]] a sorvegliare il covo della Brigata. Con il suo udito sente i membri della Brigata muoversi, e lei e Killua li seguono fino a un treno diretto verso l’albergo della famiglia Nostrad. Quando la Brigata cattura [[gon-freecss|Gon]] e Killua, Kurapika vuole intervenire, e Melody lo calma.',
          en: '[[kurapika|Kurapika]] asks Melody to help [[killua|Killua]] watch the Troupe’s hideout. With her hearing she picks up the Troupe members moving, and she and Killua follow them onto a train toward the Nostrade family’s hotel. When the Troupe catches [[gon-freecss|Gon]] and Killua, Kurapika wants to act, and Melody calms him down.',
        },
      },
    },
  ],
  'basho': [
    // Chapter 68 and episode 40.
    {
      episode: 40,
      chapter: 68,
      value: {
        title: { it: 'L’haiku', en: 'The haiku' },
        body: {
          it: 'Quando le figure vestite di nero attaccano i candidati, Basho ne colpisce una con un pugno e capisce che è fatta di aura. Scoperto l’infiltrato [[shachmono-tocino|Shachmono Tocino]], [[squala|Squala]] nega di essere il secondo. Basho scrive un haiku e mostra cosa fanno le sue poesie: appena la sua mano tocca una sedia, la sedia prende fuoco. Ne scrive un altro, che dice che chi mente alla sua domanda brucerà, e chiede a ogni candidato se è un infiltrato. Squala cede e confessa.',
          en: 'When figures in black attack the applicants, Basho punches one of them and can tell it is made of aura. Once the plant [[shachmono-tocino|Shachmono Tocino]] is caught, [[squala|Squala]] denies being the second one. Basho writes a haiku and shows what his poems do: when his hand touches a chair, the chair catches fire. He writes a second one, saying that whoever lies to his question will burn, and asks each applicant whether they are a plant. Squala gives in and confesses.',
        },
      },
    },
    // Neon’s escape is chapter 94 and episode 51; the call and the chain are chapter 95 and episode 51.
    {
      episode: 51,
      chapter: 95,
      value: {
        title: { it: 'Neon sparisce', en: 'Neon slips away' },
        body: {
          it: '[[light-nostrade|Light]] manda Basho e [[melody|Melody]] a riportare [[neon-nostrade|Neon]] a casa. Mentre lei fa acquisti, i due le portano le borse, finché Neon non sfugge loro. Basho e Melody avvertono [[kurapika|Kurapika]], che con la sua catena scopre che lei è andata all’asta, contro gli ordini del padre.',
          en: '[[light-nostrade|Light]] sends Basho and [[melody|Melody]] to take [[neon-nostrade|Neon]] home. While she shops, the two carry her bags, until Neon slips away from them. Basho and Melody let [[kurapika|Kurapika]] know, and with his chain Kurapika finds that she has gone to the auction, against her father’s orders.',
        },
      },
    },
  ],
  'baise': [
    // Chapter 68 and episode 40. Her scene with her old employer in episode 39 is anime-only.
    {
      episode: 40,
      chapter: 68,
      value: {
        title: { it: 'Il bacio', en: 'The kiss' },
        body: {
          it: 'Versé è tra i candidati a un lavoro da guardia del corpo, chiusi in una stanza con [[kurapika|Kurapika]] mentre figure vestite di nero li attaccano. Kurapika passa la sua catena davanti a ciascuno per scoprire chi è un infiltrato: davanti a lei resta ferma, ma davanti a [[squala|Squala]] reagisce. [[basho|Basho]] scrive un haiku che brucerà chi mente, poi chiede a ognuno se è un infiltrato, e Versé supera la prova. Squala ammette di esserlo. Dice di aver già dato i suoi ordini e che non li rivelerà, nemmeno sotto tortura. Versé gli si avvicina e lo bacia. Il suo Nen rende suo servitore chiunque lei baci, e Squala parla.',
          en: 'Baise is one of the applicants for a bodyguard job, locked in a room with [[kurapika|Kurapika]] while figures in black attack them. Kurapika holds his chain in front of each applicant to find out who is a plant: it stays still in front of her, but it reacts in front of [[squala|Squala]]. [[basho|Basho]] writes a haiku that will burn anyone who lies, then asks each of them whether they are a plant, and Baise passes. Squala admits he is one. He says he has already given his orders and will not reveal them, even under torture. Baise walks up to him and kisses him. Her Nen makes anyone she kisses her servant, and Squala talks.',
        },
      },
    },
    // The attack on the auction is chapter 73 (pages 10-19) and episode 43. Feitan and Franklin are named only from chapters 74 and 76, so the two on the stage stay unnamed.
    {
      episode: 43,
      chapter: 73,
      value: {
        title: { it: 'Fuori dalla sala', en: 'Outside the hall' },
        body: {
          it: 'Versé entra all’asta sotterranea con [[ivlenkov|Ivlenkov]] e [[shachmono-tocino|Shachmono Tocino]]. Due membri della Brigata Fantasma salgono sul palco: uno saluta gli ospiti e l’altro spara proiettili di aura che uccidono quasi tutti i presenti. Tocino prova a proteggere i tre con il suo Nen, senza riuscirci. Versé e Ivlenkov scappano dalla sala, ma fuori li aspetta [[shizuku|Shizuku]], che li uccide con il suo aspirapolvere, Deme.',
          en: 'Baise goes into the Underground Auction with [[ivlenkov|Ivlenkov]] and [[shachmono-tocino|Shachmono Tocino]]. Two members of the Phantom Troupe walk onto the stage: one welcomes the guests, and the other fires bullets of aura that kill nearly everyone in the hall. Tocino tries to shield the three of them with his Nen and fails. Baise and Ivlenkov run out of the hall, but [[shizuku|Shizuku]] is waiting outside and kills them with her vacuum cleaner, Blinky.',
        },
      },
    },
  ],
  'squala': [
    // Chapter 68 and episode 40. His dogs and his calls to Eliza in episode 39 are anime-only there.
    {
      episode: 40,
      chapter: 68,
      value: {
        title: { it: 'Scoperto', en: 'Found out' },
        body: {
          it: 'Squala è uno dei candidati, e il secondo infiltrato tra loro. La catena di [[kurapika|Kurapika]] reagisce davanti a lui e [[melody|Melody]] sente il suo cuore accelerare, ma lui nega e dice di non potersi fidare di loro. Quando [[basho|Basho]] scrive un haiku che brucerà chi mente alla sua domanda, Squala cede e si presenta. Dice di aver già dato i suoi ordini e che non li rivelerà, nemmeno sotto tortura. Poi [[baise|Versé]] lo bacia, e lui parla.',
          en: 'Squala is one of the applicants, and the second plant among them. [[kurapika|Kurapika]]’s chain reacts in front of him and [[melody|Melody]] hears his heart speed up, but he denies it and says he cannot trust them. When [[basho|Basho]] writes a haiku that will burn whoever lies to his question, Squala gives in and introduces himself. He says he has already given his orders and will not reveal them, even under torture. Then [[baise|Baise]] kisses him, and he talks.',
        },
      },
    },
    // Chapter 79 and episode 46. The hotel is not named before episode 57.
    {
      episode: 46,
      chapter: 79,
      value: {
        title: { it: 'Chi li ha assunti', en: 'Who hired them' },
        body: {
          it: 'Dopo la fuga di [[uvogin|Uborghin]], le guardie del corpo sopravvissute si ritrovano nell’albergo di [[neon-nostrade|Neon]]. Squala dice agli altri che chi li ha assunti è il padre di Neon, [[light-nostrade|Light Nostrad]]. Raccontano a Neon che alcune guardie sono morte nell’attacco all’asta e chiedono di parlare con suo padre per ricevere ordini. Il gruppo sceglie [[kurapika|Kurapika]] per parlargli.',
          en: 'After [[uvogin|Uvogin]] escapes, the surviving bodyguards regroup at [[neon-nostrade|Neon]]’s hotel. Squala tells the others that the one who hired them is Neon’s father, [[light-nostrade|Light Nostrade]]. They tell Neon that bodyguards died in the attack on the auction and ask to speak to her father for orders. The group chooses [[kurapika|Kurapika]] to talk to him.',
        },
      },
    },
    // Chapters 109-112 (pages 1-8) and episode 56. The hotel is not named before episode 57.
    {
      episode: 56,
      chapter: 112,
      value: {
        title: { it: 'L’ultimo giorno', en: 'His last day' },
        body: {
          it: 'Squala aspetta in albergo con i suoi cani mentre [[eliza|Eliza]], la donna che ama, è fuori a fare acquisti con Neon. Quando [[kurapika|Kurapika]] lo avverte che la Brigata sta arrivando, se ne va con gli occhi comprati da Neon. [[nobunaga|Nobunaga]], [[pakunoda|Pakunoda]] e [[kortopi|Kortopi]] fermano la sua auto. Pakunoda gli punta contro una pistola, gli rompe un braccio e gli chiede dell’utilizzatore di catene; lui dice di non conoscere nessuno così. Poi lei legge il nome di Eliza nei suoi ricordi, e quando Squala reagisce, Nobunaga gli taglia la testa.',
          en: 'Squala waits at the hotel with his dogs while [[eliza|Eliza]], the woman he loves, is out shopping with Neon. When [[kurapika|Kurapika]] warns him that the Troupe is coming, he leaves with the eyes Neon bought. [[nobunaga|Nobunaga]], [[pakunoda|Pakunoda]] and [[kortopi|Kortopi]] stop his car. Pakunoda holds a gun on him, breaks his arm and asks about the chain user; he says he knows no one like that. Then she reads Eliza’s name in his memories, and when Squala reacts, Nobunaga cuts off his head.',
        },
      },
    },
  ],
  'shachmono-tocino': [
    // The attack is chapter 67 and episode 39; his exposure is chapter 68 and episode 40.
    {
      episode: 40,
      chapter: 68,
      value: {
        title: { it: 'Le figure vestite di nero', en: 'The figures in black' },
        body: {
          it: 'Shachmono Tocino aspetta con i candidati nella villa del collezionista, e quando la porta resta chiusa figure vestite di nero armate di spade li attaccano. Sono sue: le controlla con il Nen. [[kurapika|Kurapika]] nota che è l’unico che non attaccano mai, gli punta contro un pugnale e gli dà tempo fino a tre, e Tocino le richiama. Dice di lavorare per il loro datore di lavoro e di avere il compito di metterli alla prova, e che ora quattro di loro possono uscire. Kurapika cerca un secondo infiltrato.',
          en: 'Shachmono Tocino waits with the applicants in the collector’s mansion, and when the door stays locked, figures in black armed with swords attack them. They are his: he controls them with Nen. [[kurapika|Kurapika]] notices that he is the only one they never attack, points a dagger at him and gives him until three, and Tocino calls them off. He says he works for their employer and was told to test them, and that four of them can now leave. Kurapika looks for a second plant.',
        },
      },
    },
    // Chapter 73 (pages 10-19) and episode 43.
    {
      episode: 43,
      chapter: 73,
      value: {
        title: { it: 'I proiettili di aura', en: 'Bullets of aura' },
        body: {
          it: 'Tocino entra all’asta sotterranea con [[baise|Versé]] e [[ivlenkov|Ivlenkov]]. Due membri della Brigata Fantasma salgono sul palco, e uno di loro comincia a sparare sulla folla. Tocino usa il suo Nen per proteggere sé stesso e gli altri due, ma i proiettili passano. Prima di morire capisce che sono fatti di aura. Versé e Ivlenkov scappano, e fuori dalla sala [[shizuku|Shizuku]] li uccide.',
          en: 'Tocino goes into the Underground Auction with [[baise|Baise]] and [[ivlenkov|Ivlenkov]]. Two members of the Phantom Troupe step onto the stage, and one of them starts shooting into the crowd. Tocino uses his Nen to shield himself and the other two, but the bullets get through. Before he dies, he realizes they are made of aura. Baise and Ivlenkov run, and [[shizuku|Shizuku]] kills them outside the hall.',
        },
      },
    },
  ],
  'dalzollene': [
    // The screen is chapter 67 and episode 39; the hiring, the frame and the boss are chapter 70 and episode 41. Neon is named only from chapter 71.
    {
      episode: 41,
      chapter: 70,
      value: {
        title: { it: 'L’uomo nella cornice', en: 'The man in the frame' },
        body: {
          it: 'Da uno schermo Dalzorne assegna la prova ai candidati: portare un oggetto da una lista. Assume all’istante i quattro che tornano con il loro, tra cui [[kurapika|Kurapika]], e dice che il primo incarico è scortare il loro capo fino a un albergo di York Shin City. Quando Kurapika chiede chi ce l’abbia con il capo, Dalzorne liquida la domanda. Andando nella sua stanza passano davanti a una figura umana in una cornice appesa al muro: Dalzorne dice che era una guardia del corpo, e che loro la sostituiscono. Il capo è una ragazza.',
          en: 'From a screen, Dalzollene sets the applicants their test: bring back an item from a list. He hires on the spot the four who return with theirs, [[kurapika|Kurapika]] among them, and tells them their first job is to escort the boss to a hotel in Yorknew City. When Kurapika asks who is after the boss, Dalzollene brushes the question aside. On the way to her room they pass a human figure in a frame on the wall: he says it was a bodyguard, and that they are replacing him. The boss is a young girl.',
        },
      },
    },
    // Kurapika’s report is chapter 74, the canyon and Worm chapter 75 (pages 1-16), both in episode 43.
    {
      episode: 43,
      chapter: 75,
      value: {
        title: { it: 'Non si torna indietro', en: 'No backing off' },
        body: {
          it: 'Quando [[kurapika|Kurapika]] riferisce che l’asta è stata svuotata, Dalzorne e le guardie del corpo si uniscono alla caccia della mafia ai ladri. Raggiungono il punto dove è caduta la loro mongolfiera e vedono [[uvogin|Uborghin]] uccidere da solo gli uomini della mafia. Gli altri hanno paura di avvicinarsi, ma Dalzorne dice che non possono tirarsi indietro. Poi [[worm|Lombrico]] sbuca da sotto terra vicino a loro, e le Bestie dell’Ombra vanno ad affrontare la Brigata.',
          en: 'When [[kurapika|Kurapika]] reports that the auction has been emptied, Dalzollene and the bodyguards join the Mafia’s hunt for the thieves. They reach the place where the thieves’ balloon came down and watch [[uvogin|Uvogin]] kill the Mafia’s men on his own. The others are afraid to go near him, but Dalzollene says they cannot back off. Then [[worm|Worm]] comes up out of the ground near them, and the Shadow Beasts go in to take on the Troupe.',
        },
      },
    },
    // Chapter 78 and episode 45.
    {
      episode: 45,
      chapter: 78,
      value: {
        title: { it: 'La spada spezzata', en: 'The broken sword' },
        body: {
          it: 'Mentre [[uvogin|Uborghin]] è prigioniero, Dalzorne lo interroga e cerca di colpirlo con la spada, ma la lama si spezza contro il suo Nen. Uborghin dice che le Bestie dell’Ombra hanno portato via gli oggetti dell’asta prima del loro arrivo, e promette di risparmiarli se lo lasciano andare. Dalzorne chiama la mafia per consegnarlo. Arrivano [[phinks|Phinks]] e altri membri della Brigata Fantasma travestiti da mafiosi, che lo uccidono.',
          en: 'With [[uvogin|Uvogin]] held captive, Dalzollene questions him and tries to stab him with his sword, but the blade breaks against Uvogin’s Nen. Uvogin says that the Shadow Beasts took the auction items before his group arrived, and offers to spare them if they let him go. Dalzollene calls the Mafia to hand him over. [[phinks|Phinks]] and other members of the Phantom Troupe arrive disguised as Mafia men and kill him.',
        },
      },
    },
  ],
  'neon-nostrade': [
    // The fortunes are chapter 71 and episode 41; the call that keeps her from the auction is chapter 72, pages 4-6, in episode 41.
    {
      episode: 41,
      chapter: 72,
      value: {
        title: {
          it: 'Profezie per gli amici del padre',
          en: 'Fortunes for her father’s friends',
        },
        body: {
          it: 'Neon è la ragazza che [[dalzollene|Dalzorne]] e le nuove guardie del corpo, tra cui [[kurapika|Kurapika]], scortano fino a un albergo di York Shin City. Durante il viaggio Dalzorne le chiede di usare il suo potere per scrivere le profezie di alcuni uomini che conoscono suo padre. Dalzorne riferisce le profezie al padre di Neon al telefono, e il padre la fa tenere lontana dall’asta sotterranea.',
          en: 'Neon is the girl whom [[dalzollene|Dalzollene]] and the new bodyguards, [[kurapika|Kurapika]] among them, escort to a hotel in Yorknew City. On the way, Dalzollene asks her to use her power to write fortunes for some men who know her father. Dalzollene reports the fortunes to her father on the phone, and her father has her kept away from the Underground Auction.',
        },
      },
    },
    // Chapters 94-96 and episode 51. The leader is not named before episode 54; the fortune’s lines differ between the media and are left out.
    {
      episode: 51,
      chapter: 96,
      value: {
        title: {
          it: 'Una profezia per uno sconosciuto',
          en: 'A fortune for a stranger',
        },
        body: {
          it: 'Neon sfugge alle sue guardie del corpo per andare all’asta, e il capo della Brigata Fantasma le fa superare i controlli di sicurezza. Mentre aspettano in un ristorante, lui loda il suo dono e le chiede la sua profezia. Lei la scrive, e lui piange leggendola e dice che è tutto vero. Neon gli parla di una famosa indovina che aveva visto da bambina e che si è poi rivelata un’imbrogliona; lei è diventata indovina lo stesso. Poi lui, parlando di un compagno morto, la stordisce con un colpo rapido.',
          en: 'Neon slips away from her bodyguards to go to the auction, and the leader of the Phantom Troupe gets her past security. While they wait in a restaurant, he praises her gift and asks for his own fortune. She writes it, and he cries as he reads it, saying it is all true. Neon tells him about a famous fortune-teller she saw as a child, one who turned out to be a fraud; she still became a fortune-teller herself. Then, speaking of a dead comrade, he knocks her out with a quick blow.',
        },
      },
    },
    // Chapters 100-101 and episode 53.
    {
      episode: 53,
      chapter: 101,
      value: {
        title: { it: 'Gli occhi scarlatti', en: 'The Scarlet Eyes' },
        body: {
          it: 'Dopo che il capo della Brigata l’ha stordita, Neon viene portata in ospedale, e un medico dice che dovrebbe stare bene. Intanto suo padre fa comprare a [[kurapika|Kurapika]] gli occhi scarlatti, superando [[zenji|Zenji]] a 2,9 miliardi di Jenny. Quando Neon si sveglia, è contenta degli occhi e ringrazia il padre.',
          en: 'After the Troupe’s leader knocks her out, Neon is taken to hospital, and a doctor says she should be fine. Meanwhile her father has [[kurapika|Kurapika]] buy her the Scarlet Eyes, outbidding [[zenji|Zenji]] at 2.9 billion Jenny. When Neon wakes, she is happy with them and thanks her father.',
        },
      },
    },
  ],
  'machi': [
    // The stitches and the call to Yorknew City are chapter 55 and episode 32; the walk and the order are chapter 71 and episode 41.
    {
      episode: 41,
      chapter: 71,
      value: {
        title: { it: 'In quattro sulla strada', en: 'Four on the road' },
        body: {
          it: 'Machi è la donna che, dopo l’incontro con [[kastro|Kastro]], ha ricucito le braccia di [[hisoka|Hisoka]] con fili di Nen e gli ha detto di trovarsi a York Shin City entro mezzogiorno del 30 agosto. Ora cammina verso la città con altri tre membri della Brigata Fantasma: è la prima volta in più di tre anni che i membri si riuniscono tutti. Parlano di Hisoka e dei membri cambiati da allora. Quando sono tutti riuniti, il loro capo dà l’ordine: ruberanno tutto all’asta sotterranea, e possono uccidere chiunque si metta in mezzo.',
          en: 'Machi is the woman who sewed [[hisoka|Hisoka]]’s arms back on with threads of Nen after his match with [[kastro|Kastro]], and who told him to be in Yorknew City by noon on August 30. Now she walks toward the city with three other members of the Phantom Troupe: it is the first time in over three years that all its members are gathering. They talk about Hisoka and the members who have changed since then. Once they have all gathered, their leader gives the order: they will steal everything at the Underground Auction, and they may kill anyone who gets in the way.',
        },
      },
    },
    // The needle, the cloth and the other Shadow Beasts’ arrival are
    // chapter 77 (pages 12-19), the rescue chapter 78, both in episode 45.
    // Who kills the Shadow Beasts is not told before chapter 79, and Owl’s
    // torture is left out.
    {
      episode: 45,
      chapter: 78,
      value: {
        title: { it: 'Un filo su Uborghin', en: 'A thread on Uvogin' },
        body: {
          it: 'Quando una catena trascina via [[uvogin|Uborghin]], Machi gli attacca un ago con un filo di Nen, e i membri della Brigata lo seguono in auto. [[owl|Civetta]] atterra sulla loro auto e la avvolge nel suo telo: escono tutti tranne [[nobunaga|Nobunaga]], intrappolato per il posto in cui è seduto. Arrivano altre Bestie dell’Ombra. Poi alcuni membri della Brigata, travestiti da mafiosi, raggiungono il posto dove è tenuto Uborghin, e con [[phinks|Phinks]] uccidono [[dalzollene|Dalzorne]] per liberarlo.',
          en: 'When a chain snatches [[uvogin|Uvogin]] away, Machi attaches a needle and a thread of Nen to him, and the Troupe members follow him by car. [[owl|Owl]] lands on their car and wraps it in his cloth: everyone gets out but [[nobunaga|Nobunaga]], who is trapped by where he sits. Other Shadow Beasts arrive. Then members of the Troupe, disguised as Mafia men, reach the place where Uvogin is held, and with [[phinks|Phinks]] they kill [[dalzollene|Dalzollene]] to free him.',
        },
      },
    },
    // Chapters 89-91 and episode 49.
    {
      episode: 49,
      chapter: 91,
      value: {
        title: { it: 'Testa o croce', en: 'Heads or tails' },
        body: {
          it: 'Machi e [[nobunaga|Nobunaga]] aspettano in un luogo pubblico, chiedendosi se [[uvogin|Uborghin]] sia morto. Si accorgono di essere osservati, discutono se riportare l’utilizzatore di catene vivo o morto e decidono con una moneta. Poi portano chi li segue in una zona deserta della città. Nobunaga pensa che gli inseguitori non abbiano niente a che fare con l’utilizzatore di catene; Machi è convinta del contrario. [[phinks|Phinks]] e [[pakunoda|Pakunoda]] fanno scattare la trappola, e quando [[gon-freecss|Gon]] prova a scappare Machi gli è già alle spalle. I ragazzi vengono portati al covo.',
          en: 'Machi and [[nobunaga|Nobunaga]] wait in a public place, wondering whether [[uvogin|Uvogin]] is dead. They notice they are being watched, argue over whether to bring the chain user back dead or alive, and settle it with a coin. Then they lead their followers to an empty part of the city. Nobunaga thinks the followers have nothing to do with the chain user; Machi is sure they do. [[phinks|Phinks]] and [[pakunoda|Pakunoda]] spring the trap, and when [[gon-freecss|Gon]] tries to slip away, Machi is already behind him. The boys are taken to the hideout.',
        },
      },
    },
    // Chapters 113-114 and episode 57. Her broken ribs are chapter-only.
    {
      episode: 57,
      chapter: 114,
      value: {
        title: { it: 'Gli artigli di Killua', en: 'Killua’s claws' },
        body: {
          it: 'Machi tiene [[gon-freecss|Gon]] e [[killua|Killua]] legati con il suo filo nell’atrio dell’Hotel Beitacle. Quando la luce se ne va, Killua si libera e attacca [[pakunoda|Pakunoda]], ma Machi tira Gon indietro con il filo prima che possa scappare. Killua prova a ucciderla per liberare Gon, e Machi gli blocca la mano con i muscoli. Poi scoprono che [[chrollo|Quoll]] è sparito: un biglietto dell’utilizzatore di catene dice che morirà se Pakunoda parla.',
          en: 'Machi holds [[gon-freecss|Gon]] and [[killua|Killua]] with her thread in the lobby of the Hotel Beitacle. When the lights go out, Killua frees himself and attacks [[pakunoda|Pakunoda]], but Machi pulls Gon back on his thread before he can get away. Killua tries to kill her to free Gon, and Machi traps his hand in her muscles. Then they find that [[chrollo|Chrollo]] is gone: a note from the chain user says he will die if Pakunoda talks.',
        },
      },
    },
  ],
  'ivlenkov': [
    // The escort is chapter 71 and episode 41; the posts for the night are chapter 72 and episode 42.
    {
      episode: 42,
      chapter: 72,
      value: {
        title: { it: 'Dentro l’asta', en: 'Sent inside' },
        body: {
          it: 'Ivlenkov è una delle guardie del corpo della famiglia Nostrad che scortano [[neon-nostrade|Neon]] fino al suo albergo a York Shin City. Il padre di Neon la fa tenere lontana dall’asta sotterranea, ma [[dalzollene|Dalzorne]] assegna lo stesso i posti per la notte: tre guardie entreranno all’asta, due sorveglieranno l’ingresso posteriore, [[kurapika|Kurapika]] e [[melody|Melody]] quello principale. Ivlenkov è uno dei tre che entrano.',
          en: 'Ivlenkov is one of the Nostrade family’s bodyguards who escort [[neon-nostrade|Neon]] to her hotel in Yorknew City. Neon’s father has her kept away from the Underground Auction, but [[dalzollene|Dalzollene]] still assigns the posts for the night: three bodyguards will go into the auction, two will guard the back entrance, and [[kurapika|Kurapika]] and [[melody|Melody]] the front. Ivlenkov is one of the three who go in.',
        },
      },
    },
    // Chapter 73 (pages 10-19) and episode 43.
    {
      episode: 43,
      chapter: 73,
      value: {
        title: { it: 'L’aspirapolvere', en: 'The vacuum cleaner' },
        body: {
          it: 'Nel Cemetery Building, Ivlenkov è all’asta sotterranea con [[baise|Versé]] e [[shachmono-tocino|Shachmono Tocino]]. Due membri della Brigata Fantasma salgono sul palco, e uno di loro apre il fuoco con proiettili fatti di aura, uccidendo quasi tutti i presenti. Il Nen di Tocino non riesce a fermarli. Ivlenkov e Versé escono dalla sala, ma fuori [[shizuku|Shizuku]] li ferma con il suo aspirapolvere, Deme, e li uccide entrambi.',
          en: 'Inside the Cemetery Building, Ivlenkov is at the Underground Auction with [[baise|Baise]] and [[shachmono-tocino|Shachmono Tocino]]. Two Phantom Troupe members come out on the stage, and one of them opens fire with bullets made of aura, killing nearly everyone in the hall. Tocino’s Nen cannot stop them. Ivlenkov and Baise get out of the hall, but [[shizuku|Shizuku]] stops them outside with her vacuum cleaner, Blinky, and kills them both.',
        },
      },
    },
  ],
  'linssen': [
    // The escort is chapter 71 and episode 41; the posts for the night are chapter 72 and episode 42.
    {
      episode: 42,
      chapter: 72,
      value: {
        title: { it: 'L’ingresso posteriore', en: 'The back entrance' },
        body: {
          it: 'Linssen è una delle guardie del corpo della famiglia Nostrad che scortano [[neon-nostrade|Neon]] fino al suo albergo a York Shin City. La sera dell’asta sotterranea [[dalzollene|Dalzorne]] assegna i posti: tre guardie entreranno all’asta, [[kurapika|Kurapika]] e [[melody|Melody]] sorveglieranno l’ingresso principale, e Linssen è uno dei due all’ingresso posteriore. Il padre di Neon la fa tenere lontana dall’asta.',
          en: 'Linssen is one of the Nostrade family’s bodyguards who escort [[neon-nostrade|Neon]] to her hotel in Yorknew City. On the night of the Underground Auction, [[dalzollene|Dalzollene]] assigns the posts: three bodyguards will go into the auction, [[kurapika|Kurapika]] and [[melody|Melody]] will guard the front entrance, and Linssen is one of the two at the back entrance. Neon’s father has her kept away from the auction.',
        },
      },
    },
  ],
  'shizuku': [
    // The gathering is chapter 71 and episode 41; the arm-wrestling match is chapter 72 and episode 42. Her left arm is chapter-only.
    {
      episode: 42,
      chapter: 72,
      value: {
        title: { it: 'Braccio di ferro con Gon', en: 'Arm wrestling with Gon' },
        body: {
          it: 'Shizuku è uno dei membri della Brigata Fantasma che si riuniscono fuori da York Shin City, dove il loro capo ordina di rubare tutto all’asta sotterranea. Prima dell’asta si ferma a una sfida per strada: chi batte [[gon-freecss|Gon]] a braccio di ferro vince un diamante. Gon ha battuto uno sfidante dopo l’altro, ma contro di lei deve impegnarsi davvero per vincere. Poi lei raggiunge altri membri della Brigata.',
          en: 'Shizuku is one of the Phantom Troupe members who gather outside Yorknew City, where their leader orders them to steal everything at the Underground Auction. Before the auction she stops at a street contest: whoever beats [[gon-freecss|Gon]] at arm wrestling wins a diamond. Gon has beaten one challenger after another, but against her he has to try for real to win. Then she joins other members of the Troupe.',
        },
      },
    },
    // Chapter 73 (pages 10-19) and episode 43.
    {
      episode: 43,
      chapter: 73,
      value: {
        title: { it: 'Deme', en: 'Blinky' },
        body: {
          it: 'Durante l’attacco all’asta sotterranea Shizuku aspetta fuori dalla sala, mentre altri due membri della Brigata uccidono gli ospiti. Quando [[baise|Versé]] e [[ivlenkov|Ivlenkov]] escono di corsa, li uccide con Deme, un aspirapolvere. Poi usa Deme per risucchiare tutti i corpi e il sangue rimasti nella sala.',
          en: 'During the attack on the Underground Auction, Shizuku waits outside the hall while two other members of the Troupe kill the guests. When [[baise|Baise]] and [[ivlenkov|Ivlenkov]] run out, she kills them with Blinky, a vacuum cleaner. Then she uses Blinky to suck up all the bodies and the blood left in the hall.',
        },
      },
    },
    // Killua pointing her out and the rule are chapters 91-92, Franklin’s words about Gon chapter 93, all in episode 50. That she does not remember the match is chapter-only.
    {
      episode: 50,
      chapter: 93,
      value: {
        title: { it: 'La regola', en: 'The rule' },
        body: {
          it: 'Al covo [[killua|Killua]] riconosce in Shizuku la donna che ha sfidato [[gon-freecss|Gon]] a braccio di ferro. Quando [[nobunaga|Nobunaga]] e [[feitan|Feitan]] si fronteggiano per Gon, lei ricorda una regola: i membri della Brigata non possono combattere tra loro. I due decidono invece con una moneta. [[franklin|Franklin]] dice anche che Gon gli ricorda [[uvogin|Uborghin]].',
          en: 'At the hideout [[killua|Killua]] recognizes Shizuku as the woman who arm-wrestled [[gon-freecss|Gon]]. When [[nobunaga|Nobunaga]] and [[feitan|Feitan]] face off over Gon, she reminds them of a rule: members of the Troupe may not fight each other. The two settle it with a coin instead. [[franklin|Franklin]] also says that Gon reminds him of [[uvogin|Uvogin]].',
        },
      },
    },
    // Chapter 104 and episode 54.
    {
      episode: 54,
      chapter: 104,
      value: {
        title: { it: 'La sua profezia', en: 'Her fortune' },
        body: {
          it: 'Dopo che [[chrollo|Quoll]] ha scritto la profezia di [[nobunaga|Nobunaga]] con il potere preso a [[neon-nostrade|Neon]], Shizuku chiede la sua. Con l’aiuto di Quoll interpreta i versi: dicono che morirà entro la settimana successiva, e con lei [[shalnark|Shalnark]] e [[pakunoda|Pakunoda]]. Gli altri fanno notare a Nobunaga che dare la caccia all’utilizzatore di catene potrebbe costare loro la vita, e Quoll gli ricorda il suo posto.',
          en: 'After [[chrollo|Chrollo]] has written [[nobunaga|Nobunaga]]’s fortune with the power he took from [[neon-nostrade|Neon]], Shizuku asks for her own. With Chrollo’s help she works out what the verses say: she will die within the next week, and so will [[shalnark|Shalnark]] and [[pakunoda|Pakunoda]]. The others point out to Nobunaga that hunting the chain user could get them killed, and Chrollo reminds him of his place.',
        },
      },
    },
  ],
  'feitan': [
    // The stage is chapter 73 and episode 43, the balloon and the call chapter 74, both in episode 43: filed at his record's own pair. Franklin is named only from chapter 76, the leader only from episode 54. His torture of the auctioneer is chapter-only, and of Owl left out; the ledge of chapter 75 is a bare appearance.
    {
      episode: 43,
      chapter: 74,
      value: {
        title: { it: 'Il benvenuto', en: 'The welcome' },
        body: {
          it: 'Feitan è un membro della Brigata Fantasma. All’asta sotterranea, quando gli ospiti della mafia hanno preso posto, sale sul palco con un altro membro, dà il benvenuto ai presenti e taglia corto con le formalità. L’altro spara proiettili di aura che uccidono quasi tutti in sala. [[baise|Versé]] e [[ivlenkov|Ivlenkov]] scappano fuori, ma [[shizuku|Shizuku]] li aspetta all’uscita e li uccide, poi ripulisce la sala da corpi e sangue con il suo aspirapolvere. Il caveau però è già vuoto: la merce è stata spostata prima che arrivasse la Brigata. Feitan se ne va in mongolfiera con [[uvogin|Uborghin]] e altri membri, mentre Uborghin fa rapporto al loro capo per telefono.',
          en: 'Feitan is a member of the Phantom Troupe. At the Underground Auction, once the Mafia’s guests have taken their seats, he walks onto the stage with another member, welcomes them and cuts the formalities short. The other member fires bullets of aura that kill nearly everyone in the hall. [[baise|Baise]] and [[ivlenkov|Ivlenkov]] run out, but [[shizuku|Shizuku]] is waiting outside and kills them, then clears the hall of bodies and blood with her vacuum cleaner. The vault, though, is already empty: the goods were moved before the Troupe arrived. Feitan leaves in a hot-air balloon with [[uvogin|Uvogin]] and other members, while Uvogin reports to their leader by phone.',
        },
      },
    },
    // Chapters 91-92 and episode 50. His threat to Gon’s fingernails is chapter-only.
    {
      episode: 50,
      chapter: 92,
      value: {
        title: { it: 'Gon bloccato', en: 'Holding Gon' },
        body: {
          it: 'Al covo Feitan riconosce in [[gon-freecss|Gon]] il ragazzo che ha battuto [[shizuku|Shizuku]] a braccio di ferro. Quando Gon sbatte giù la mano di [[nobunaga|Nobunaga]], Feitan lo afferra da dietro. Nobunaga gli dice di lasciarlo, i due si fronteggiano, e [[franklin|Franklin]] calma Nobunaga. [[machi|Machi]] e Shizuku ricordano che i membri non possono combattere tra loro. Decidono con una moneta, vince Nobunaga, e Feitan lascia andare Gon.',
          en: 'At the hideout Feitan recognizes [[gon-freecss|Gon]] as the boy who beat [[shizuku|Shizuku]] at arm wrestling. When Gon slams [[nobunaga|Nobunaga]]’s hand down, Feitan grabs him from behind. Nobunaga tells him to let go, the two face off, and [[franklin|Franklin]] calms Nobunaga down. [[machi|Machi]] and Shizuku remind them that members may not fight each other. They settle it with a coin, Nobunaga wins, and Feitan lets Gon go.',
        },
      },
    },
  ],
  'uvogin': [
    // The call is chapter 74, the fight with the Mafia chapter 75 (pages 1-16), both in episode 43. The leader is not named before episode 54.
    {
      episode: 43,
      chapter: 75,
      value: {
        title: { it: 'Da solo contro la mafia', en: 'Alone against the Mafia' },
        body: {
          it: 'Uborghin fugge dall’asta in mongolfiera con altri membri della Brigata Fantasma. Dalla mongolfiera dice al capo che il caveau era già vuoto e che tra loro potrebbe esserci un traditore, ma il capo lo convince che non c’è, perché un traditore non avrebbe niente da guadagnarci. A svuotare il caveau è stata una delle Bestie dell’Ombra, l’élite della mafia. Il capo vuole che le attirino allo scoperto. Quando la mafia abbatte la mongolfiera, Uborghin scende ad affrontarla da solo. Uccide i suoi uomini a mani nude, e un’arma anticarro lo ferisce appena. [[kurapika|Kurapika]] guarda da lontano con le altre guardie del corpo.',
          en: 'Uvogin flees the auction in a hot-air balloon with other members of the Phantom Troupe. From the balloon he tells their leader that the vault was already empty and that there may be a traitor among them, but the leader convinces him there is none, since a traitor would have nothing to gain. The vault was emptied by one of the Shadow Beasts, the Mafia’s elite. The leader wants them to draw the Shadow Beasts out. When the Mafia shoots the balloon down, Uvogin goes down to face it alone. He kills its men with his bare hands, and an anti-tank weapon barely hurts him. [[kurapika|Kurapika]] watches from afar with the other bodyguards.',
        },
      },
    },
    // The fight is chapters 75-76, the chain and the car chapter 77 (pages 1-11), all in episode 44. Porcupine’s fate stays open. Italian: Colpo del Big Bang (Italian Wikipedia, Brigata Fantasma).
    {
      episode: 44,
      chapter: 77,
      value: {
        title: { it: 'Le Bestie dell’Ombra', en: 'The Shadow Beasts' },
        body: {
          it: '[[worm|Lombrico]] colpisce Uborghin con un pugno, e Uborghin risponde più forte. Quando Lombrico lo afferra da sotto terra, Uborghin apre un cratere con il suo Colpo del Big Bang e lo lascia gravemente ferito. I morsi avvelenati di [[rabid-dog|Cane selvatico]] lo fanno crollare e [[leech|Sanguisuga]] lo riempie di sanguisughe, ma lui morde la testa di Sanguisuga, uccide Cane selvatico con un pezzo del cranio di Sanguisuga e si libera di [[porcupine|Porcospino]] con un urlo. [[shizuku|Shizuku]] può togliergli il veleno, ma non le sanguisughe. Poi una catena lo avvolge e lo trascina via: [[kurapika|Kurapika]] lo porta via in auto e lo zittisce quando prova a parlare.',
          en: '[[worm|Worm]] punches Uvogin, and Uvogin hits back harder. When Worm grabs him from under the ground, Uvogin blasts a crater with his Big Bang Impact and leaves Worm badly hurt. [[rabid-dog|Rabid Dog]]’s poisoned bites bring him down and [[leech|Leech]] fills him with leeches, but he bites Leech’s head, kills Rabid Dog with a piece of Leech’s skull and screams [[porcupine|Porcupine]] off him. [[shizuku|Shizuku]] can take out the poison but not the leeches. Then a chain wraps around him and pulls him away: [[kurapika|Kurapika]] drives off with him and silences him when he tries to talk.',
        },
      },
    },
    // The questioning and the rescue are chapter 78; his words for the leader open chapter 79 (page 1), all in episode 45.
    {
      episode: 45,
      chapter: 79,
      value: {
        title: { it: 'La spada contro il Nen', en: 'Sword against Nen' },
        body: {
          it: 'Prigioniero delle guardie del corpo dei Nostrad, Uborghin non può muoversi, ma quando [[dalzollene|Dalzorne]] cerca di colpirlo con la spada, la lama si spezza contro il suo Nen. Dice che le Bestie dell’Ombra avevano già spostato gli oggetti dell’asta e promette di risparmiarli se lo lasciano andare. Quando [[kurapika|Kurapika]] chiede degli ospiti dell’asta e Uborghin risponde che li hanno uccisi tutti, Kurapika lo colpisce con un pugno. [[phinks|Phinks]] e altri membri della Brigata lo liberano, e [[shizuku|Shizuku]] gli aspira il veleno. Uborghin dice agli altri di far sapere al capo che non tornerà finché non avrà regolato i conti con l’utilizzatore di catene.',
          en: 'Held by the Nostrade bodyguards, Uvogin cannot move, but when [[dalzollene|Dalzollene]] tries to stab him, the sword breaks against his Nen. He says the Shadow Beasts had already moved the auction items and offers to spare them if they let him go. When [[kurapika|Kurapika]] asks about the auction guests and Uvogin says they killed them all, Kurapika punches him. [[phinks|Phinks]] and other Troupe members free him, and [[shizuku|Shizuku]] sucks out the poison. Uvogin tells the others to let their leader know he will not come back until he has settled things with the chain user.',
        },
      },
    },
    // The beer and the website are chapter 79, the door chapter 80, both in episode 46. The chain user’s job, learned from a man he tortures, is chapter-only.
    {
      episode: 46,
      chapter: 80,
      value: {
        title: { it: 'La caccia', en: 'The hunt' },
        body: {
          it: 'Uborghin beve birra per liberarsi delle sanguisughe di [[leech|Sanguisuga]], mentre [[shalnark|Shalnark]] cerca per lui sul sito degli Hunter: l’edificio dove era tenuto prigioniero appartiene alla famiglia Nostrad. Uborghin va a caccia dell’utilizzatore di catene, uccidendo chi trova sulla sua strada. Alla fine raggiunge la stanza dove [[kurapika|Kurapika]] è rimasto da solo ad aspettarlo.',
          en: 'Uvogin drinks beer to get rid of [[leech|Leech]]’s leeches while [[shalnark|Shalnark]] searches the Hunter website for him: the building where he was held belongs to the Nostrade family. Uvogin hunts for the chain user, killing the people he finds on the way. In the end he reaches the room where [[kurapika|Kurapika]] has stayed behind alone to wait for him.',
        },
      },
    },
    // Chapters 81-84 and episode 47. Italian: Catena del Giudizio (Italian Wikipedia, Kurapika Kurata).
    {
      episode: 47,
      chapter: 84,
      value: {
        title: { it: 'La Catena del Giudizio', en: 'The Judgment Chain' },
        body: {
          it: 'Uborghin segue [[kurapika|Kurapika]] in un luogo deserto per combattere. Kurapika gli chiede se ricorda il clan Kurta, sterminato cinque anni prima per i suoi occhi scarlatti: Uborghin non lo ricorda, anche se allora era già nella Brigata, e dice di non provare niente quando uccide. Il Colpo del Big Bang di Uborghin spezza il braccio sinistro di Kurapika, ma poi Kurapika lo cattura con una catena nascosta con l’In. Con gli occhi diventati scarlatti, Kurapika si guarisce il braccio e spiega che la catena costringe Uborghin nello Zetsu: senza aura gli resta solo la forza fisica, e non basta a spezzarla. Uborghin non dice dove sono gli altri. Kurapika gli stringe la Catena del Giudizio attorno al cuore con una regola: rispondere alle sue domande. Quando Uborghin si rifiuta ancora, la catena lo uccide.',
          en: 'Uvogin follows [[kurapika|Kurapika]] to a deserted place to fight. Kurapika asks whether he remembers the Kurta Clan, killed five years ago for their Scarlet Eyes: Uvogin does not, though he was in the Troupe then, and says he feels nothing when he kills. Uvogin’s Big Bang Impact breaks Kurapika’s left arm, but Kurapika then catches him in a chain hidden with In. With his eyes turned scarlet, Kurapika heals the arm and explains that the chain forces Uvogin into Zetsu: without his aura he has only his bare strength, and it is not enough to break the chain. Uvogin will not say where the others are. Kurapika winds his Judgment Chain around Uvogin’s heart with one rule, that he must answer the questions, and when Uvogin still refuses, the chain kills him.',
        },
      },
    },
  ],
  'worm': [
    // Chapter 75 (pages 1-16) and episode 43. Leech and Porcupine are named only from chapter 76.
    {
      episode: 43,
      chapter: 75,
      value: {
        title: { it: 'Da sotto terra', en: 'Out of the ground' },
        body: {
          it: 'Lombrico è una delle Bestie dell’Ombra, i combattenti che i capi della mafia chiamano contro la Brigata Fantasma dopo l’attacco all’asta. Mentre [[uvogin|Uborghin]] uccide gli uomini della mafia, [[melody|Melody]] sente qualcuno avvicinarsi sotto terra alle guardie del corpo dei Nostrad. Lombrico sbuca accanto a loro e si presenta. Con [[rabid-dog|Cane selvatico]] e altre due Bestie dell’Ombra dice alle guardie di restare fuori dallo scontro, e vanno ad affrontare Uborghin.',
          en: 'Worm is one of the Shadow Beasts, the fighters the Mafia’s bosses call in against the Phantom Troupe after the attack on the auction. While [[uvogin|Uvogin]] kills the Mafia’s men, [[melody|Melody]] hears someone coming toward the Nostrade bodyguards under the ground. Worm comes up next to them and introduces himself. With [[rabid-dog|Rabid Dog]] and two other Shadow Beasts, he tells the bodyguards to stay out of the fight, and they go to face Uvogin.',
        },
      },
    },
    // The punches and the blast are chapters 75-76 and episode 44; his call to the others closes chapter 76 (page 19) and opens episode 45; the deaths are chapter 78 and episode 45.
    {
      episode: 45,
      chapter: 78,
      value: {
        title: { it: 'Dopo l’esplosione', en: 'After the blast' },
        body: {
          it: 'Lombrico colpisce [[uvogin|Uborghin]] al viso e riceve in cambio un pugno più forte. Gli afferra il braccio e glielo trascina sotto terra, ma Uborghin risponde con il Colpo del Big Bang, che apre un cratere e lascia Lombrico gravemente ferito. Lombrico chiama aiuto al telefono e dice di portare tutti contro la Brigata. Arrivano altre Bestie dell’Ombra, e Lombrico è tra quelle date per morte.',
          en: 'Worm punches [[uvogin|Uvogin]] in the face and gets a harder punch back. He grabs Uvogin’s arm and pulls it under the ground, but Uvogin answers with his Big Bang Impact, which blasts a crater and leaves Worm badly hurt. Worm phones for help and says to bring everyone against the Troupe. Other Shadow Beasts arrive, and Worm is among the Shadow Beasts reported dead.',
        },
      },
    },
  ],
  'rabid-dog': [
    // The Shadow Beasts are explained in chapter 74 and episode 43; the four arrive in chapter 75 (pages 1-16), the end of episode 43.
    {
      episode: 43,
      chapter: 75,
      value: {
        title: { it: 'La squadra dei Dieci Anziani', en: 'The Ten Dons’ team' },
        body: {
          it: 'Cane selvatico è una delle Bestie dell’Ombra, la squadra scelta dei Dieci Anziani della mafia. Dopo l’attacco della Brigata Fantasma all’asta sotterranea, la mafia le chiama in campo; una di loro aveva già svuotato il caveau prima dell’attacco. Cane selvatico arriva con [[worm|Lombrico]] e altre due Bestie dell’Ombra mentre [[uvogin|Uborghin]] sta uccidendo da solo gli uomini della mafia. Dicono alle guardie del corpo dei Nostrad di restare fuori dallo scontro e vanno ad affrontarlo.',
          en: 'Rabid Dog is one of the Shadow Beasts, the elite team of the Mafia’s Ten Dons. After the Phantom Troupe raids the Underground Auction, the Mafia calls them in; one of them had already emptied the auction vault before the raid. Rabid Dog arrives with [[worm|Worm]] and two other Shadow Beasts while [[uvogin|Uvogin]] is killing the Mafia’s men alone. They tell the Nostrade bodyguards to stay out of the fight and go to face him.',
        },
      },
    },
    // Chapter 76 and episode 44.
    {
      episode: 44,
      chapter: 76,
      value: {
        title: { it: 'Il veleno nel morso', en: 'Poison in the bite' },
        body: {
          it: 'Cane selvatico attacca [[uvogin|Uborghin]] insieme alle altre Bestie dell’Ombra. Mentre i peli di [[porcupine|Porcospino]] trattengono il pugno di Uborghin, Cane selvatico gli strappa pezzi di carne a morsi, e il veleno delle sue zanne lo fa crollare. [[leech|Sanguisuga]] gli riempie il corpo di sanguisughe, e Uborghin gli affonda i denti nella testa. Poi Uborghin sputa contro Cane selvatico un pezzo del cranio di Sanguisuga, che gli trapassa la testa e lo uccide.',
          en: 'Rabid Dog goes after [[uvogin|Uvogin]] with the other Shadow Beasts. While [[porcupine|Porcupine]]’s hairs hold Uvogin’s fist, Rabid Dog bites pieces out of him, and the poison in his fangs brings Uvogin down. [[leech|Leech]] fills Uvogin’s body with leeches, and Uvogin bites into his head. Then Uvogin spits a piece of Leech’s skull at Rabid Dog. It goes through his head and kills him.',
        },
      },
    },
  ],
  'porcupine': [
    // Chapter 76 and episode 44. Episode 44 leaves his fate open and chapter 76 does not, so the story says only that Uvogin is free of him.
    {
      episode: 44,
      chapter: 76,
      value: {
        title: { it: 'Gli aghi', en: 'Needles' },
        body: {
          it: 'Porcospino è una delle Bestie dell’Ombra mandate contro [[uvogin|Uborghin]]. Quando Uborghin cerca di colpirlo, i peli di Porcospino diventano aghi che trattengono il suo pugno, e Uborghin non riesce a liberarsene. Mentre Porcospino lo tiene, il veleno di [[rabid-dog|Cane selvatico]] lo fa crollare e [[leech|Sanguisuga]] lo riempie di sanguisughe. Uborghin uccide Sanguisuga e Cane selvatico. Poi si gira verso Porcospino, urla più forte che può e se ne libera.',
          en: 'Porcupine is one of the Shadow Beasts sent after [[uvogin|Uvogin]]. When Uvogin punches at him, Porcupine’s hairs turn into needles that catch his fist and hold it, and Uvogin cannot shake him off. While Porcupine holds him, [[rabid-dog|Rabid Dog]]’s poison brings Uvogin down and [[leech|Leech]] fills him with leeches. Uvogin kills Leech and Rabid Dog. Then he turns to Porcupine, screams at him as loud as he can, and is free of him.',
        },
      },
    },
  ],
  'leech': [
    // Chapter 76 and episode 44.
    {
      episode: 44,
      chapter: 76,
      value: {
        title: { it: 'Le sanguisughe', en: 'Leeches' },
        body: {
          it: 'Sanguisuga è una delle Bestie dell’Ombra, scelte dai Dieci Anziani, i capi della mafia. Quando [[uvogin|Uborghin]] affronta la mafia da solo, le Bestie dell’Ombra scendono a combatterlo. I peli di [[porcupine|Porcospino]] trattengono il pugno di Uborghin, e i morsi di [[rabid-dog|Cane selvatico]] portano un veleno che lo fa crollare. Sanguisuga si avvicina e gli riempie il corpo di sanguisughe. Uborghin si gira e gli affonda i denti nella testa, uccidendolo. Poi sputa un pezzo del cranio di Sanguisuga contro Cane selvatico, trapassandogli la testa. Dopo, [[shizuku|Shizuku]] riesce ad aspirare il veleno dal corpo di Uborghin con il suo aspirapolvere, ma non le sanguisughe, perché sono vive.',
          en: 'Leech is one of the Shadow Beasts, chosen by the Ten Dons, the leaders of the Mafia. When [[uvogin|Uvogin]] takes on the Mafia alone, the Shadow Beasts go down to face him. [[porcupine|Porcupine]]’s hairs hold Uvogin’s fist, and [[rabid-dog|Rabid Dog]]’s bites carry a poison that brings him down. Leech moves in and fills Uvogin’s body with leeches. Uvogin turns and bites into Leech’s head, killing him. Then he spits a piece of Leech’s skull at Rabid Dog, and it goes through his head. Afterwards [[shizuku|Shizuku]] can suck the poison out of Uvogin with her vacuum cleaner, but not the leeches, because they are alive.',
        },
      },
    },
  ],
  'franklin': [
    // The auction is chapter 73 and episode 43; the cards, the fight and Shizuku’s answer are chapters 75-76 and episode 44.
    {
      episode: 44,
      chapter: 76,
      value: {
        title: { it: 'Le carte sulla roccia', en: 'Cards on the ledge' },
        body: {
          it: 'Franklin è il membro della Brigata Fantasma i cui proiettili di aura hanno ucciso quasi tutti all’asta sotterranea. Dopo che la mafia ha abbattuto la mongolfiera della Brigata, gioca a carte con gli altri membri mentre [[uvogin|Uborghin]] affronta da solo le Bestie dell’Ombra. Uborghin vince lo scontro, ma resta pieno di veleno e di sanguisughe. [[shizuku|Shizuku]] può aspirare il veleno con il suo aspirapolvere, ma non le sanguisughe, perché non prende le cose vive.',
          en: 'Franklin is the Phantom Troupe member whose bullets of aura killed nearly everyone at the Underground Auction. After the Mafia shoots down the Troupe’s balloon, he plays cards with the other members while [[uvogin|Uvogin]] takes on the Shadow Beasts alone. Uvogin wins the fight, but he is left full of poison and leeches. [[shizuku|Shizuku]] can suck the poison out with her vacuum cleaner, but not the leeches, because it does not take living things.',
        },
      },
    },
    // The standoff and Pakunoda’s answer are chapter 92, his words about Uvogin chapter 93, both in episode 50.
    {
      episode: 50,
      chapter: 93,
      value: {
        title: { it: 'Come Uborghin', en: 'Like Uvogin' },
        body: {
          it: 'Quando al covo [[nobunaga|Nobunaga]] e [[feitan|Feitan]] si fronteggiano per [[gon-freecss|Gon]], Franklin calma Nobunaga. Chiede a [[pakunoda|Pakunoda]] cosa ha trovato nei ricordi dei ragazzi: niente sull’utilizzatore di catene. Franklin dice anche che Gon gli ricorda [[uvogin|Uborghin]], che dava il meglio quando combatteva per qualcun altro.',
          en: 'When [[nobunaga|Nobunaga]] and [[feitan|Feitan]] face off over [[gon-freecss|Gon]] at the hideout, Franklin calms Nobunaga down. He asks [[pakunoda|Pakunoda]] what she found in the boys’ memories: nothing about the chain user. Franklin also says that Gon reminds him of [[uvogin|Uvogin]], who fought at his strongest when it was for someone else.',
        },
      },
    },
    // Chapter 118 and episode 58.
    {
      episode: 58,
      chapter: 118,
      value: {
        title: { it: 'Il tradimento peggiore', en: 'The worst betrayal' },
        body: {
          it: 'Quando [[phinks|Phinks]] non vuole lasciar partire [[pakunoda|Pakunoda]] con gli ostaggi, interviene Franklin. Il caso peggiore, dice, è che la Brigata scompaia, e se si dividono combattendo tra loro sarebbe il tradimento peggiore verso il loro capo. Propone di lasciar andare Pakunoda: se [[chrollo|Quoll]] non torna, potranno uccidere i membri controllati dall’utilizzatore di catene e ricostruire la Brigata. [[machi|Machi]] dice che lei non è controllata e che non si lascerà uccidere.',
          en: 'When [[phinks|Phinks]] will not let [[pakunoda|Pakunoda]] leave with the hostages, Franklin steps in. The worst that could happen, he says, is the Troupe dying out, and if they fall apart fighting each other, it would be the worst betrayal of their leader. He proposes letting Pakunoda go: if [[chrollo|Chrollo]] does not come back, they can kill any members the chain user controls and rebuild the Troupe. [[machi|Machi]] says that she is not being controlled and will not let them kill her.',
        },
      },
    },
  ],
  'nobunaga': [
    // The cloth and the other Shadow Beasts’ arrival are chapter 77
    // (pages 12-19), in episode 45.
    {
      episode: 45,
      chapter: 77,
      value: {
        title: { it: 'Intrappolato nel telo', en: 'Trapped in the cloth' },
        body: {
          it: 'Nobunaga e altri membri della Brigata inseguono l’auto che porta via [[uvogin|Uborghin]], seguendo il filo che [[machi|Machi]] gli ha attaccato. [[owl|Civetta]] atterra sulla loro auto e la avvolge nel suo telo. Gli altri riescono a uscire, ma Nobunaga, per il posto in cui è seduto, resta intrappolato. Poi arrivano altre Bestie dell’Ombra.',
          en: 'Nobunaga and other members of the Troupe chase the car taking [[uvogin|Uvogin]] away, following the thread [[machi|Machi]] attached to him. [[owl|Owl]] lands on their car and wraps it in his cloth. The others get out, but Nobunaga, because of where he sits, is trapped inside. Then more Shadow Beasts arrive.',
        },
      },
    },
    // Chapters 89-91 and episode 49.
    {
      episode: 49,
      chapter: 91,
      value: {
        title: { it: 'Il pedinamento', en: 'The tail' },
        body: {
          it: 'Nobunaga e [[machi|Machi]] sanno di essere seguiti. Lui ragiona che chi li segue non è l’utilizzatore di catene, che lavora da solo per la famiglia Nostrad e probabilmente ha ucciso [[uvogin|Uborghin]] per vendetta personale. Dopo una telefonata di [[phinks|Phinks]] guarda dritto verso il punto dove sono nascosti [[gon-freecss|Gon]] e [[killua|Killua]]. Quando Phinks blocca Killua, compare anche Nobunaga. Gli chiede perché li seguivano, chi gli ha insegnato e se conosce un utilizzatore di Nen con le catene, poi gli dà tre secondi per scegliere se morire subito o più tardi.',
          en: 'Nobunaga and [[machi|Machi]] know they are being followed. He reasons that the followers are not the chain user, who works alone for the Nostrade family and probably killed [[uvogin|Uvogin]] out of a grudge of his own. After a call from [[phinks|Phinks]], he looks straight at where [[gon-freecss|Gon]] and [[killua|Killua]] are hiding. When Phinks catches Killua, Nobunaga appears as well. He asks Killua why they were following, who taught him and whether he knows a Nen user with chains, then gives him three seconds to choose whether to die now or later.',
        },
      },
    },
    // Chapters 91-94 and episode 50.
    {
      episode: 50,
      chapter: 94,
      value: {
        title: { it: 'Di guardia', en: 'On guard' },
        body: {
          it: 'Al covo Nobunaga sfida [[gon-freecss|Gon]] a braccio di ferro e gli sbatte giù la mano più volte mentre parla di [[uvogin|Uborghin]]: lo conosceva meglio di chiunque altro, e piange mentre giura di trovare l’utilizzatore di catene. Quando Gon, arrabbiato, gli sbatte giù la mano a sua volta, Nobunaga gli chiede di entrare nella Brigata; Gon preferirebbe morire. Nobunaga intuisce che appartiene al Potenziamento e resta con la sua spada a sorvegliare i ragazzi finché non torna il capo: se il capo non li vuole, potranno andarsene. Invece Gon e [[killua|Killua]] scappano entrambi attraverso i muri. Nobunaga insegue Gon e usa l’En, ma i ragazzi sono già lontani.',
          en: 'At the hideout Nobunaga arm-wrestles [[gon-freecss|Gon]] and slams his hand down again and again while he talks about [[uvogin|Uvogin]]: he knew Uvogin better than anyone, and he cries as he swears to find the chain user. When Gon, angry, slams Nobunaga’s hand down in turn, Nobunaga asks him to join the Troupe; Gon would rather die. Nobunaga guesses he is an Enhancer and stays behind with his sword to guard the boys until the leader returns: if the leader does not want them, they can go. Instead Gon and [[killua|Killua]] both break out through the walls. Nobunaga chases Gon and uses En, but the boys are already gone.',
        },
      },
    },
    // Chapters 102-104 and episode 54.
    {
      episode: 54,
      chapter: 104,
      value: {
        title: { it: 'Un ordine del capo?', en: 'An order from the leader?' },
        body: {
          it: 'Quando [[chrollo|Quoll]] ordina alla Brigata di lasciare York Shin City quella notte, Nobunaga si rifiuta: devono ancora trovare l’utilizzatore di catene che ha ucciso [[uvogin|Uborghin]]. [[franklin|Franklin]] gli dice di obbedire, e Nobunaga chiede a Quoll se quello è davvero un ordine del loro capo. Prima di rispondere, Quoll gli chiede data di nascita, gruppo sanguigno e nome e scrive la sua profezia con il potere preso a [[neon-nostrade|Neon]]: dice che moriranno altri membri della Brigata. La profezia di [[shizuku|Shizuku]] dice che tra loro ci saranno lei, [[shalnark|Shalnark]] e [[pakunoda|Pakunoda]]. Quoll ricorda a Nobunaga il suo posto nella Brigata.',
          en: 'When [[chrollo|Chrollo]] orders the Troupe to leave Yorknew City that night, Nobunaga refuses: they still have to find the chain user who killed [[uvogin|Uvogin]]. [[franklin|Franklin]] tells him to obey, and Nobunaga asks Chrollo whether that is really an order from their leader. Before answering, Chrollo asks Nobunaga for his birth date, blood type and name and writes Nobunaga’s fortune with the power he took from [[neon-nostrade|Neon]], and it says that more members of the Troupe will die. [[shizuku|Shizuku]]’s fortune says that she, [[shalnark|Shalnark]] and [[pakunoda|Pakunoda]] are among them. Chrollo reminds Nobunaga of his place in the Troupe.',
        },
      },
    },
    // Chapters 109-112 (pages 1-8) and episode 56.
    {
      episode: 56,
      chapter: 112,
      value: {
        title: { it: 'Squala', en: 'Squala' },
        body: {
          it: 'Quando le copie degli occhi scarlatti fatte da [[kortopi|Kortopi]] portano la Brigata all’albergo della famiglia Nostrad, Nobunaga vuole andarci subito. Va avanti con [[pakunoda|Pakunoda]] e Kortopi e blocca [[squala|Squala]] nella sua auto. Mentre Pakunoda lo interroga, Nobunaga gli taglia la testa. Poi Pakunoda spara a Nobunaga nella testa, con il suo Nen, l’immagine dell’utilizzatore di catene, e Nobunaga, vedendo la faccia di chi ha ucciso [[uvogin|Uborghin]], vuole vendetta.',
          en: 'When [[kortopi|Kortopi]]’s copies of the Scarlet Eyes lead the Troupe to the Nostrade family’s hotel, Nobunaga wants to go at once. He goes ahead with [[pakunoda|Pakunoda]] and Kortopi and catches [[squala|Squala]] in his car. While Pakunoda questions Squala, Nobunaga cuts off his head. Then Pakunoda fires the chain user’s image into Nobunaga’s head with her Nen, and Nobunaga, seeing the face of the one who killed [[uvogin|Uvogin]], wants revenge.',
        },
      },
    },
  ],
  'owl': [
    // The cloth and the Shadow Beasts’ arrival are chapter 77 (pages
    // 12-19), in episode 45. The story stops there: what becomes of him is
    // not told to a chapter reader before chapter 84, and his torture is
    // left out.
    {
      episode: 45,
      chapter: 77,
      value: {
        title: { it: 'Il telo', en: 'The cloth' },
        body: {
          it: 'Civetta è una delle Bestie dell’Ombra. Quando alcuni membri della Brigata Fantasma inseguono l’auto che porta via [[uvogin|Uborghin]], salta sulla loro auto e la avvolge nel suo telo. Escono tutti tranne [[nobunaga|Nobunaga]], che resta intrappolato. Poi arrivano altre Bestie dell’Ombra ad affrontare la Brigata.',
          en: 'Owl is one of the Shadow Beasts. When members of the Phantom Troupe chase the car taking [[uvogin|Uvogin]] away, he drops onto their car and wraps it in his cloth. All of them get out except [[nobunaga|Nobunaga]], who is trapped inside. Then more Shadow Beasts arrive to take on the Troupe.',
        },
      },
    },
  ],
  'phinks': [
    // Chapter 78 and episode 45.
    {
      episode: 45,
      chapter: 78,
      value: {
        title: { it: 'Travestiti da mafiosi', en: 'Disguised as the Mafia' },
        body: {
          it: 'Con altri membri della Brigata Fantasma, travestiti da mafiosi, Phinks raggiunge il posto dove le guardie del corpo dei Nostrad tengono prigioniero [[uvogin|Uborghin]]. Lì uccidono [[dalzollene|Dalzorne]] e liberano il compagno. [[shizuku|Shizuku]] aspira il veleno dal corpo di Uborghin, e appena Uborghin può muoversi di nuovo giura vendetta contro l’utilizzatore di catene.',
          en: 'With other members of the Phantom Troupe, disguised as Mafia men, Phinks reaches the place where the Nostrade bodyguards hold [[uvogin|Uvogin]] prisoner. There they kill [[dalzollene|Dalzollene]] and free his comrade. [[shizuku|Shizuku]] sucks the poison out of Uvogin’s body, and as soon as Uvogin can move again, he vows revenge on the chain user.',
        },
      },
    },
    // Chapters 90-91 and episode 49. How Killua breaks free differs between the media; the story says only that he twists free.
    {
      episode: 49,
      chapter: 91,
      value: {
        title: { it: 'La gamba di Killua', en: 'Killua’s leg' },
        body: {
          it: 'Mentre [[machi|Machi]] e [[nobunaga|Nobunaga]] si fanno seguire da [[gon-freecss|Gon]] e [[killua|Killua]], Phinks e [[pakunoda|Pakunoda]] seguono a loro volta i ragazzi. Quando i ragazzi provano a scappare, Phinks blocca Killua. Lo afferra per una gamba, non si lascia distrarre dai sassi che Killua gli lancia e ferma il suo calcio. Killua si libera con una torsione, ma compare Nobunaga e lo ferma, e Killua si arrende. I ragazzi vengono portati al covo.',
          en: 'While [[machi|Machi]] and [[nobunaga|Nobunaga]] draw [[gon-freecss|Gon]] and [[killua|Killua]] after them, Phinks and [[pakunoda|Pakunoda]] follow the boys in turn. When the boys try to run, Phinks blocks Killua. He catches Killua by the leg, is not fooled by the stones Killua throws to distract him, and stops his kick. Killua twists free, but Nobunaga appears and stops him, and Killua gives himself up. The boys are taken to the hideout.',
        },
      },
    },
    // Chapter 118 and episode 58. His meeting with the boys at the auction is chapter 120 and is left out.
    {
      episode: 58,
      chapter: 118,
      value: {
        title: { it: 'Non lasciarla andare', en: 'Not letting her go' },
        body: {
          it: 'Quando [[pakunoda|Pakunoda]] torna dall’utilizzatore di catene, Phinks vuole sapere dov’è e non vuole lasciarla andare senza saperlo. Lei si rifiuta, e [[machi|Machi]] si schiera con lei; [[feitan|Feitan]] sospetta che l’utilizzatore di catene le controlli. [[gon-freecss|Gon]] grida che Pakunoda e Machi vogliono solo riavere il loro capo, e Phinks e Gon litigano finché [[franklin|Franklin]] non convince gli altri a lasciar andare Pakunoda. Quando [[kurapika|Kurapika]] chiama, Phinks lancia il telefono a Gon, poi dice a Kurapika che faranno come chiede.',
          en: 'When [[pakunoda|Pakunoda]] comes back from the chain user, Phinks demands to know where he is and will not let her leave without telling. She refuses, and [[machi|Machi]] takes her side; [[feitan|Feitan]] suspects that the chain user controls Pakunoda and Machi. [[gon-freecss|Gon]] shouts that Pakunoda and Machi only want their leader back, and Phinks and Gon argue until [[franklin|Franklin]] persuades the others to let Pakunoda go. When [[kurapika|Kurapika]] calls, Phinks throws the phone to Gon, then tells Kurapika that they will do as he says.',
        },
      },
    },
  ],
  'light-nostrade': [
    // Chapter 79 and episode 46.
    {
      episode: 46,
      chapter: 79,
      value: {
        title: {
          it: 'Un nuovo capo per le guardie',
          en: 'A new head for the bodyguards',
        },
        body: {
          it: 'Light Nostrad è il padre di [[neon-nostrade|Neon]] e chi ha assunto le sue guardie del corpo. Dopo l’attacco all’asta, le guardie scelgono [[kurapika|Kurapika]] per chiamarlo. Kurapika gli dice che [[dalzollene|Dalzorne]] è probabilmente morto e che dietro l’attacco c’è la Brigata Fantasma. Light lo mette a capo delle guardie del corpo.',
          en: 'Light Nostrade is [[neon-nostrade|Neon]]’s father and the one who hired her bodyguards. After the attack on the auction, the bodyguards choose [[kurapika|Kurapika]] to call him. Kurapika tells him that [[dalzollene|Dalzollene]] is probably dead and that the Phantom Troupe was behind the attack. Light puts Kurapika in charge of the bodyguards.',
        },
      },
    },
    // Chapter 89 and episode 49.
    {
      episode: 49,
      chapter: 89,
      value: {
        title: {
          it: 'Il contratto degli assassini',
          en: 'The assassins’ contract',
        },
        body: {
          it: 'In albergo Light rimanda a casa [[neon-nostrade|Neon]] con [[basho|Basho]] e [[melody|Melody]], promettendole un’altra asta. Quando lei se n’è andata, dice alle guardie del corpo che l’asta sotterranea riprenderà quella sera. Le Bestie dell’Ombra sono morte tranne [[owl|Civetta]], che probabilmente è stato preso dalla Brigata Fantasma, e i Dieci Anziani hanno ingaggiato assassini professionisti per uccidere la Brigata. Light manda [[kurapika|Kurapika]] a unirsi a loro.',
          en: 'At the hotel Light sends [[neon-nostrade|Neon]] home with [[basho|Basho]] and [[melody|Melody]], promising her another auction. Once she has left, he tells the bodyguards that the Underground Auction will start again that night. The Shadow Beasts are dead except [[owl|Owl]], who was most likely taken by the Phantom Troupe, and the Ten Dons have hired professional assassins to kill the Troupe. Light sends [[kurapika|Kurapika]] to join them.',
        },
      },
    },
    // Chapters 100-101 and episode 53. His thoughts on the price are chapter-only.
    {
      episode: 53,
      chapter: 101,
      value: {
        title: { it: 'Vinci gli occhi', en: 'Win the eyes' },
        body: {
          it: 'Con [[neon-nostrade|Neon]] priva di sensi, Light le resta accanto finché un medico non consiglia di portarla in ospedale. Quando all’asta compaiono gli occhi scarlatti, [[kurapika|Kurapika]] lo chiama, e Light gli ordina di aggiudicarseli. [[zenji|Zenji]] rilancia contro Kurapika, e gli occhi costano 2,9 miliardi di Jenny. Quando Neon si sveglia in ospedale, è contenta degli occhi e ringrazia il padre.',
          en: 'With [[neon-nostrade|Neon]] unconscious, Light stays at her side until a doctor advises taking her to hospital. When the Scarlet Eyes come up at the auction, [[kurapika|Kurapika]] calls him, and Light orders him to win them. [[zenji|Zenji]] bids against Kurapika, and the eyes cost 2.9 billion Jenny. When Neon wakes in hospital, she is happy with them and thanks her father.',
        },
      },
    },
  ],
  'shalnark': [
    // Chapter 79 and episode 46. Franklin bringing the beer is anime-only.
    {
      episode: 46,
      chapter: 79,
      value: {
        title: { it: 'Il sito degli Hunter', en: 'The Hunter website' },
        body: {
          it: 'Shalnark resta con [[uvogin|Uborghin]] nell’appartamento di un uomo ucciso, mentre Uborghin beve birra per liberarsi delle sanguisughe. Uborghin vuole trovare l’utilizzatore di catene che lo ha catturato, così Shalnark cerca sul sito degli Hunter e scopre che l’edificio dove era tenuto prigioniero appartiene alla famiglia Nostrad. Uborghin parte alla ricerca dell’utilizzatore di catene, uccidendo chi trova sulla sua strada.',
          en: 'Shalnark stays with [[uvogin|Uvogin]] in a dead man’s apartment while Uvogin drinks beer to get rid of the leeches in his body. Uvogin wants to find the chain user who captured him, so Shalnark searches the Hunter website and finds that the building where he was held belongs to the Nostrade family. Uvogin sets off after the chain user, killing the people he finds on the way.',
        },
      },
    },
    // Chapter 92 and episode 50.
    {
      episode: 50,
      chapter: 92,
      value: {
        title: { it: 'Le foto delle guardie', en: 'The bodyguards’ pictures' },
        body: {
          it: 'Al covo, dopo che [[pakunoda|Pakunoda]] non trova niente sull’utilizzatore di catene nei ricordi dei ragazzi, Shalnark propone di puntare sulla famiglia Nostrad, visto che l’utilizzatore di catene lavora per loro. Distribuisce le foto delle guardie del corpo che proteggono la figlia del capo e dice ai membri di cercare a coppie. Con [[nobunaga|Nobunaga]] rimasto a sorvegliare [[gon-freecss|Gon]] e [[killua|Killua]], [[machi|Machi]] finisce in coppia con [[hisoka|Hisoka]].',
          en: 'At the hideout, after [[pakunoda|Pakunoda]] finds nothing about the chain user in the boys’ memories, Shalnark proposes going after the Nostrade family, since the chain user works for them. He hands out pictures of the bodyguards who guard the boss’s daughter and tells the members to search in pairs. With [[nobunaga|Nobunaga]] left to watch [[gon-freecss|Gon]] and [[killua|Killua]], [[machi|Machi]] ends up paired with [[hisoka|Hisoka]].',
        },
      },
    },
    // Chapter 100 and episode 53. Italian: Voce Nera, il Cellulare del Destino (Italian Wikipedia, Brigata Fantasma).
    {
      episode: 53,
      chapter: 100,
      value: {
        title: { it: 'La voce del banditore', en: 'The auctioneer’s voice' },
        body: {
          it: 'Mentre la mafia crede morto il capo della Brigata, i membri della Brigata Fantasma mandano avanti di nascosto l’asta riaperta. Shalnark controlla il banditore con Voce Nera, il Cellulare del Destino, la sua abilità Nen. [[pakunoda|Pakunoda]] porta gli oggetti sul palco, e [[kortopi|Kortopi]] ne fa copie esatte, così sono le copie a essere vendute. In sala nessuno sospetta niente.',
          en: 'While the Mafia believes the Troupe’s leader dead, the members of the Phantom Troupe run the reopened auction from backstage. Shalnark controls the auctioneer with his Nen ability, Black Voice. [[pakunoda|Pakunoda]] brings the items onto the stage, and [[kortopi|Kortopi]] makes exact copies of them, so the copies are what gets sold. No one in the hall suspects anything.',
        },
      },
    },
  ],
  'zepile': [
    // Chapters 86-88 and episode 48.
    {
      episode: 48,
      chapter: 88,
      value: {
        title: { it: 'Il forziere di legno', en: 'The wooden vault' },
        body: {
          it: 'Sepail ha superato a un mercato le offerte di [[gon-freecss|Gon]] e [[killua|Killua]], quadruplicandole, e si è aggiudicato il vaso che volevano. Quando un commerciante dice ai ragazzi che la loro statuetta di legno vale poco, Sepail interviene: è un forziere nascosto di trecento anni fa, e il commerciante vuole quello che c’è dentro. Invece di dargli una parte, i ragazzi gli offrono il pranzo. Lui ammette di aver fatto il vaso, un falso di quando gli servivano soldi, e Gon gli dice che contiene aura. Sepail si offre di aiutarli e mostra loro come i falsari sostituiscono il contenuto di un forziere.',
          en: 'Zepile has outbid [[gon-freecss|Gon]] and [[killua|Killua]] at a market, quadrupling their offers, and won the vase they wanted. When a dealer tells the boys that their wooden statue is worth little, Zepile steps in: it is a hidden vault from three hundred years ago, and the dealer wants what is inside. The boys treat him to lunch instead of giving him a share. He admits he made the vase himself, a forgery from when he needed money, and Gon tells him it holds aura. Zepile offers to help them, and shows them how forgers swap a vault’s contents.',
        },
      },
    },
    // The sale left to him is chapter 89 and episode 48; the drinks and Gon’s thanks are chapter 101 and episode 53.
    {
      episode: 53,
      chapter: 101,
      value: {
        title: { it: 'A bere con Leorio', en: 'Drinks with Leorio' },
        body: {
          it: 'Quando sono partiti dietro alla Brigata, i ragazzi hanno lasciato a Sepail la vendita del loro forziere. [[leorio-paradinight|Leorio]] lo aiuta all’asta mentre [[gon-freecss|Gon]] e [[killua|Killua]] pedinano la Brigata. Quando i ragazzi tornano, trovano i due che bevono insieme. Gon dice a Sepail che quello che ha insegnato loro sui trucchi dei falsari li ha aiutati a scappare dalla Brigata.',
          en: 'When the boys went after the Troupe, they left the sale of their vault to Zepile. [[leorio-paradinight|Leorio]] helps him at the auction while [[gon-freecss|Gon]] and [[killua|Killua]] tail the Troupe. When the boys get back, they find the two drinking together. Gon tells Zepile that what he taught them about forgers’ tricks helped them escape from the Troupe.',
        },
      },
    },
  ],
  'pakunoda': [
    // Chapter 90 and episode 49, her record's own pair: the tail, the call, the escape and the trap. Chrollo, named by Nobunaga in chapter 90, opens only at episode 54.
    {
      episode: 49,
      chapter: 90,
      value: {
        title: { it: 'Chi pedina chi', en: 'Who is tailing whom' },
        body: {
          it: 'Pakunoda è un membro della Brigata Fantasma. [[gon-freecss|Gon]] e [[killua|Killua]] nascondono la propria presenza e pedinano [[machi|Machi]] e [[nobunaga|Nobunaga]] per la città, ma i due li portano in una zona deserta. Quando Nobunaga riceve una telefonata di [[phinks|Phinks]], all’improvviso guarda dritto verso il nascondiglio dei ragazzi. I ragazzi scappano. Phinks ferma Killua, e Pakunoda aspetta Gon all’uscita. Killua lancia dei sassi contro Phinks per distrarlo e tira un calcio, ma Phinks gli blocca le gambe. Killua si libera dalla presa, ma si ritrova Nobunaga alle spalle: anche i ragazzi erano pedinati, da Phinks e Pakunoda, fin dall’inizio. Machi raggiunge Pakunoda, e le due mettono Gon alle strette.',
          en: 'Pakunoda is a member of the Phantom Troupe. [[gon-freecss|Gon]] and [[killua|Killua]] hide their presence and tail [[machi|Machi]] and [[nobunaga|Nobunaga]] through the city, but the two lead them to a deserted area. When Nobunaga takes a call from [[phinks|Phinks]], he suddenly looks straight at the boys’ hiding place. The boys run. Phinks stops Killua, and Pakunoda is waiting at Gon’s way out. Killua throws stones at Phinks as a decoy and kicks, but Phinks catches his legs. Killua twists free of his grip, only to find Nobunaga behind him: the boys were being tailed too, by Phinks and Pakunoda, all along. Machi joins Pakunoda, and the two corner Gon.',
        },
      },
    },
    // Chapter 91 (pages 1-11) and episode 49. Her arm around Killua waits for her 50/92 story, since the chapters show it in 92.
    {
      episode: 49,
      chapter: 91,
      value: {
        title: { it: 'La trappola si chiude', en: 'Closing the trap' },
        body: {
          it: 'Con [[machi|Machi]] accanto, Pakunoda chiede a [[gon-freecss|Gon]] se conosce l’utilizzatore di catene. Gon risponde di no. Machi ferma Gon quando prova a scappare, e una telefonata avverte Pakunoda che [[killua|Killua]], interrogato dagli altri, si è arreso. I membri della Brigata portano i due ragazzi al loro covo.',
          en: 'With [[machi|Machi]] beside her, Pakunoda asks [[gon-freecss|Gon]] whether he knows the chain user. Gon says he does not. Machi stops Gon when he tries to slip away, and a call tells Pakunoda that [[killua|Killua]], questioned by the others, has given himself up. The Troupe members take both boys to their hideout.',
        },
      },
    },
    // Her arm around Killua is episode 49 and chapter 92 (his memory of the drive); the report and his deduction are chapter 92 and episode 50.
    {
      episode: 50,
      chapter: 92,
      value: {
        title: { it: 'Ricordi al tocco', en: 'Memories by touch' },
        body: {
          it: 'Mentre vanno al covo, Pakunoda mette un braccio sulle spalle di [[killua|Killua]]. Lì, dopo che [[nobunaga|Nobunaga]] e [[feitan|Feitan]] sono quasi venuti alle mani per [[gon-freecss|Gon]], [[franklin|Franklin]] le chiede cosa ha scoperto. Lei dice che i ragazzi non ricordano niente dell’utilizzatore di catene. Killua capisce che legge i ricordi toccando le persone, e teme quello che troverebbe ora che sospetta che l’utilizzatore di catene sia [[kurapika|Kurapika]].',
          en: 'On the way to the hideout Pakunoda puts her arm around [[killua|Killua]]’s shoulders. There, after [[nobunaga|Nobunaga]] and [[feitan|Feitan]] nearly come to blows over [[gon-freecss|Gon]], [[franklin|Franklin]] asks her what she found. She says the boys have no memory of the chain user. Killua works out that she reads memories by touching people, and fears what she would find now that he suspects [[kurapika|Kurapika]] is the chain user.',
        },
      },
    },
    // Chapters 111-112 (pages 1-8) and episode 56. Italian: Proiettile Mnemonico (Italian Wikipedia, Brigata Fantasma).
    {
      episode: 56,
      chapter: 112,
      value: {
        title: { it: 'I ricordi di Squala', en: 'Squala’s memories' },
        body: {
          it: 'Pakunoda va avanti con [[nobunaga|Nobunaga]] e [[kortopi|Kortopi]] dietro a [[squala|Squala]]. Gli punta contro una pistola, gli rompe un braccio e gli chiede dell’utilizzatore di catene. Lui dice di non sapere niente, ma nei suoi ricordi lei trova il nome di [[eliza|Eliza]], la donna che ama, e Nobunaga lo uccide. Poi spara il suo Proiettile Mnemonico nella testa di Nobunaga e di Kortopi, e mostra loro quello che ha trovato: l’aspetto dell’utilizzatore di catene.',
          en: 'Pakunoda goes ahead with [[nobunaga|Nobunaga]] and [[kortopi|Kortopi]] after [[squala|Squala]]. She holds a gun on him, breaks his arm and asks about the chain user. He says he knows nothing, but in his memories she finds the name of [[eliza|Eliza]], the woman he loves, and Nobunaga kills him. Then she fires her Memory Bomb into the heads of Nobunaga and Kortopi, showing them what she found: what the chain user looks like.',
        },
      },
    },
    // The blackout is chapters 113-114, the call chapter 115, all in episode 57. Her reading of the note and her memory of the Troupe’s founding are chapter-only.
    {
      episode: 57,
      chapter: 115,
      value: {
        title: { it: 'Il biglietto', en: 'The note' },
        body: {
          it: 'Su ordine di [[chrollo|Quoll]], Pakunoda controlla di nuovo i ricordi di [[gon-freecss|Gon]] e [[killua|Killua]], proprio mentre la luce se ne va. Al buio Killua le rompe il braccio sinistro e Gon le dà un calcio sul mento. Poi Quoll non c’è più, e un biglietto dice che morirà se lei rivela quello che ha letto nei ricordi dei ragazzi, così lei tace. Quando arrivano [[phinks|Phinks]] e altri, [[kurapika|Kurapika]] chiama con le sue richieste e chiede di Pakunoda. Le dice di venire da sola in un posto che le indicherà, e lei se ne va da sola.',
          en: 'At [[chrollo|Chrollo]]’s order Pakunoda checks [[gon-freecss|Gon]] and [[killua|Killua]]’s memories again, just as the lights go out. In the dark Killua breaks her left arm and Gon kicks her in the chin. Then Chrollo is gone, and a note says he will die if she reveals what she read in the boys’ memories, so she keeps quiet. When [[phinks|Phinks]] and others arrive, [[kurapika|Kurapika]] calls with his demands and asks for Pakunoda. He tells her to come alone to a place he will give her, and she leaves alone.',
        },
      },
    },
    // Chapters 117-119 and episode 58. Italian: Proiettile Mnemonico (Italian Wikipedia, Brigata Fantasma).
    {
      episode: 58,
      chapter: 119,
      value: {
        title: { it: 'Sei proiettili', en: 'Six bullets' },
        body: {
          it: 'Pakunoda incontra [[kurapika|Kurapika]] da sola, e [[melody|Melody]] conferma che dice la verità. Kurapika la lega con la Catena del Giudizio: dovrà liberare [[gon-freecss|Gon]] e [[killua|Killua]] entro mezzanotte senza trucchi, e non dire niente su di lui. Al covo si rifiuta di dire a [[phinks|Phinks]] dov’è l’utilizzatore di catene; [[machi|Machi]] si schiera con lei, e [[franklin|Franklin]] convince gli altri a lasciarla andare. Dopo lo scambio torna, punta la pistola su sei membri e spara loro il suo Proiettile Mnemonico, condividendo i suoi ricordi. La Catena del Giudizio la uccide, e lei spera di essere l’ultima della Brigata a morire.',
          en: 'Pakunoda meets [[kurapika|Kurapika]] alone, and [[melody|Melody]] confirms that she is telling the truth. Kurapika binds her with his Judgment Chain: she must free [[gon-freecss|Gon]] and [[killua|Killua]] by midnight without tricks, and say nothing about him. At the hideout she refuses to tell [[phinks|Phinks]] where the chain user is; [[machi|Machi]] takes her side, and [[franklin|Franklin]] persuades the others to let her go. After the exchange she returns, takes aim at six members and fires her Memory Bomb into them, sharing her memories. The Judgment Chain kills her, and she hopes to be the last member of the Troupe to die.',
        },
      },
    },
  ],
  'zenji': [
    // Chapter 95 and episode 51.
    {
      episode: 51,
      chapter: 95,
      value: {
        title: {
          it: 'La riunione degli assassini',
          en: 'The assassins’ meeting',
        },
        body: {
          it: 'Zenji incontra gli assassini ingaggiati dalla mafia, tra cui [[silva|Silva]] e [[zeno|Zeno]]. Quando arriva [[light-nostrade|Light Nostrad]] con [[kurapika|Kurapika]], spiega che il loro compito è uccidere la Brigata Fantasma, poi deride Light finché Kurapika non lo minaccia. Light dice a Kurapika di fermarsi, e Zenji se ne va con i suoi uomini.',
          en: 'Zenji meets the assassins the Mafia has hired, [[silva|Silva]] and [[zeno|Zeno]] among them. Once [[light-nostrade|Light Nostrade]] arrives with [[kurapika|Kurapika]], he tells them their job is to kill the Phantom Troupe, then mocks Light until Kurapika threatens him. Light tells Kurapika to stop, and Zenji leaves with his men.',
        },
      },
    },
    // Chapters 100-101 and episode 53.
    {
      episode: 53,
      chapter: 101,
      value: {
        title: { it: 'Paralizzato', en: 'Frozen' },
        body: {
          it: 'Quando [[kurapika|Kurapika]] viene a sapere che il capo della Brigata è morto, Zenji lo deride, e Kurapika gli dà un pugno. Quando all’asta compaiono gli occhi scarlatti, Zenji rilancia a 1 miliardo di Jenny e fa salire il prezzo; Kurapika se li aggiudica a 2,9 miliardi. Più tardi Zenji lo incontra per strada e lo minaccia con una pistola. Gli occhi di Kurapika diventano scarlatti mentre gli dice di farsi da parte, e Zenji, paralizzato dalla paura, lo lascia passare.',
          en: 'After [[kurapika|Kurapika]] hears that the Troupe’s leader is dead, Zenji mocks him, and Kurapika punches him. When the Scarlet Eyes come up at the auction, Zenji raises the bid to 1 billion Jenny and drives the price up; Kurapika wins them at 2.9 billion. Later Zenji meets him on the road and threatens him with a gun. Kurapika’s eyes turn scarlet as he tells him to step aside, and Zenji, frozen with fear, lets him pass.',
        },
      },
    },
  ],
  'kortopi': [
    // Chapter 100 and episode 53: the man backstage, the gold sword and the vase are on both pages. The copies of the members’ bodies are told in episode 53 but explained in the chapters only later, so they are left out. Italian: La Mano Sinistra di Dio e la Mano Destra del Diavolo (Italian Wikipedia, Brigata Fantasma).
    {
      episode: 53,
      chapter: 100,
      value: {
        title: { it: 'Copie', en: 'Copies' },
        body: {
          it: 'Kortopi è uno dei membri della Brigata Fantasma. L’asta sotterranea riapre, ma dietro le quinte la manda avanti di nascosto la Brigata. Quando un uomo della mafia, sollevato che il pericolo sia passato, cerca da accendere, [[hisoka|Hisoka]] gli porge il fuoco e [[machi|Machi]] lo uccide. [[shalnark|Shalnark]] controlla il banditore con il suo Nen, e [[pakunoda|Pakunoda]] porta sul palco il primo lotto, una spada d’oro. Quando tocca a un vaso di porcellana, i membri ne trovano l’originale tra la merce rubata, e Kortopi ne crea una copia esatta con la sua abilità, La Mano Sinistra di Dio e la Mano Destra del Diavolo. Pakunoda porta la copia sul palco, e le offerte vanno avanti senza che nessuno se ne accorga.',
          en: 'Kortopi is one of the members of the Phantom Troupe. The Underground Auction reopens, but the Troupe is secretly running it from backstage. When a Mafia man there, relieved that the danger has passed, looks for a light, [[hisoka|Hisoka]] offers him one and [[machi|Machi]] kills him. [[shalnark|Shalnark]] controls the auctioneer with his Nen, and [[pakunoda|Pakunoda]] brings out the first item, a gold sword. When a porcelain vase comes up next, the members find the original among the stolen goods, and Kortopi makes an exact copy of it with his ability, Gallery Fake. Pakunoda brings the copy onto the stage, and the bidding goes on without anyone noticing.',
        },
      },
    },
    // Chapter 108 and episode 55.
    {
      episode: 55,
      chapter: 108,
      value: {
        title: { it: 'Cinquanta covi', en: 'Fifty hideouts' },
        body: {
          it: 'Quando [[chrollo|Quoll]] divide la Brigata in gruppi, Kortopi finisce con [[phinks|Phinks]] e [[feitan|Feitan]]. [[machi|Machi]] ha un presentimento sui due ragazzi che sono scappati, così per prudenza Kortopi copia con la sua abilità l’edificio del covo cinquanta volte. Quando [[killua|Killua]] arriva per sorvegliare il covo, trova la strada piena di edifici identici.',
          en: 'When [[chrollo|Chrollo]] splits the Troupe into groups, Kortopi is put with [[phinks|Phinks]] and [[feitan|Feitan]]. [[machi|Machi]] has a hunch about the two boys who escaped, so as a precaution Kortopi uses his ability to copy the hideout building fifty times. When [[killua|Killua]] comes to watch the hideout, he finds the street full of identical buildings.',
        },
      },
    },
  ],
  'chrollo': [
    // His debut at his record's own pair: chapter 71 (pages 8-20, adapted by
    // episode 41) holds by episode 54 too. Feitan, Uvogin, Nobunaga and
    // Franklin open after chapter 71, so the members stay unnamed.
    {
      episode: 54,
      chapter: 71,
      value: {
        title: {
          it: 'Tutto quello che c’è all’asta',
          en: 'Everything at the auction',
        },
        body: {
          it: 'Quoll è il capo della Brigata Fantasma, una banda di ladri, e ha chiamato tutti i suoi membri a York Shin City: non si riunivano al completo da più di tre anni. Quattro di loro arrivano in città a piedi, parlando degli anni passati e di [[hisoka|Hisoka]], uno dei membri più recenti. Quoll li aspetta. Quando sono arrivati tutti, Hisoka compreso, dà i suoi ordini: la Brigata ruberà tutto quello che c’è all’asta sotterranea. Uno dei membri gli chiede se ne è sicuro, perché così si metteranno contro tutta la mafia. Quoll gli chiede se ha paura, e lui risponde che non sta più nella pelle. Quoll dà loro il permesso di uccidere chiunque si metta in mezzo.',
          en: 'Chrollo is the leader of the Phantom Troupe, a band of thieves, and he has called all its members to Yorknew City: the whole Troupe has not met in more than three years. Four of them walk into the city together, talking about the years apart and about [[hisoka|Hisoka]], one of the newer members. Chrollo waits for them. Once everyone has arrived, Hisoka included, he gives his orders: the Troupe will steal everything at the Underground Auction. One member asks whether he is sure, since it will make enemies of the whole Mafia. Chrollo asks if he is afraid, and the man answers that he is thrilled. Chrollo gives them leave to kill anyone who gets in the way.',
        },
      },
    },
    // Episode 54 looks back over episodes 41-53: the order (chapter 71), Neon and the requiem (chapters 95-97), the Zoldycks and Illumi (chapters 98-100), the fake bodies (chapter 104). The fortunes are chapters 102-104 and episode 54. His book, the Indoor Fish and the copies he ordered are told differently by the two media and are left out.
    {
      episode: 54,
      chapter: 104,
      value: {
        title: { it: 'Il capo della Brigata', en: 'The Troupe’s leader' },
        body: {
          it: 'Quoll è il capo della Brigata Fantasma. Ha ordinato l’attacco all’asta sotterranea, si è fatto predire il futuro da [[neon-nostrade|Neon]], poi l’ha stordita e le ha rubato il potere. Mentre la Brigata uccideva per la città, ha dedicato la strage a [[uvogin|Uborghin]] e ha affrontato [[silva|Silva]] e [[zeno|Zeno]], finché [[illumi|Illumi]], ingaggiato da lui, non ha ucciso i Dieci Anziani. I corpi trovati dalla mafia erano falsi. Ora ordina alla Brigata di lasciare York Shin City, e quando [[nobunaga|Nobunaga]] si rifiuta, scrive la sua profezia con il potere di Neon: dice che moriranno altri membri. La profezia di [[shizuku|Shizuku]] dice che tra loro ci saranno lei, [[shalnark|Shalnark]] e [[pakunoda|Pakunoda]].',
          en: 'Chrollo is the leader of the Phantom Troupe. He ordered the raid on the Underground Auction, had [[neon-nostrade|Neon]] tell his fortune, then knocked her out and stole her power. While the Troupe killed its way through the city, he dedicated the slaughter to [[uvogin|Uvogin]] and fought [[silva|Silva]] and [[zeno|Zeno]], until [[illumi|Illumi]], whom he had hired, killed the Ten Dons. The bodies the Mafia found were fakes. Now he orders the Troupe to leave Yorknew City, and when [[nobunaga|Nobunaga]] refuses, he writes Nobunaga’s fortune with Neon’s power, and it says that more members will die. [[shizuku|Shizuku]]’s fortune says that she, [[shalnark|Shalnark]] and [[pakunoda|Pakunoda]] are among them.',
        },
      },
    },
    // The fake fortune is chapter 106, the groups and the copies chapter 108, all in episode 55.
    {
      episode: 55,
      chapter: 108,
      value: {
        title: { it: 'La profezia di Hisoka', en: 'Hisoka’s fortune' },
        body: {
          it: 'Quando [[pakunoda|Pakunoda]] mostra agli altri la profezia di [[hisoka|Hisoka]], [[nobunaga|Nobunaga]] sguaina la spada; Hisoka dice soltanto che il primo verso è vero; quando Nobunaga attacca, Quoll lo allontana da Hisoka con un’abilità. Dalla profezia Quoll deduce che l’utilizzatore di catene ha almeno due abilità: una con cui ha catturato [[uvogin|Uborghin]] e una che limita quello che Hisoka può dire. Non sa che la profezia è un falso di Hisoka. Quoll decide che la Brigata resterà a York Shin City, la divide in gruppi e, per prudenza verso i due ragazzi, fa copiare più volte il covo a [[kortopi|Kortopi]].',
          en: 'When [[pakunoda|Pakunoda]] shows the others [[hisoka|Hisoka]]’s fortune, [[nobunaga|Nobunaga]] draws his sword; Hisoka says only that the first verse is true; when Nobunaga attacks, Chrollo moves him away from Hisoka with an ability. From the fortune Chrollo works out that the chain user has at least two abilities: one that captured [[uvogin|Uvogin]] and one that restricts what Hisoka can say. He does not know that Hisoka faked the fortune. Chrollo decides that the Troupe will stay in Yorknew City, splits it into groups and, as a precaution against the two boys, has [[kortopi|Kortopi]] copy the hideout many times over.',
        },
      },
    },
    // Chapters 109-111 and episode 56. The hotel is not named before episode 57; Chrollo’s words to Gon differ between the pages, so the story says only that he gives no clear answer.
    {
      episode: 56,
      chapter: 111,
      value: {
        title: { it: 'Sulle tracce degli occhi', en: 'Following the eyes' },
        body: {
          it: 'Quoll capisce che [[neon-nostrade|Neon]] colleziona parti di corpi e che l’utilizzatore di catene deve cercare gli occhi scarlatti. [[kortopi|Kortopi]] ha copiato gli occhi all’asta e sa dire dove si trovano le sue copie: nell’albergo della famiglia Nostrad. Quoll ci va con cinque membri. Quando si accorge di essere seguito, si ferma con [[machi|Machi]] e [[shizuku|Shizuku]], e [[gon-freecss|Gon]] e [[killua|Killua]] escono allo scoperto e si arrendono. Gon gli chiede come possa uccidere persone che non hanno niente a che fare con lui, e Quoll non gli dà una risposta chiara.',
          en: 'Chrollo realizes that [[neon-nostrade|Neon]] collects body parts and that the chain user must be after the Scarlet Eyes. [[kortopi|Kortopi]] copied the eyes at the auction and can tell where his copies are: at the Nostrade family’s hotel. Chrollo heads there with five members. When he senses they are being followed, he stops with [[machi|Machi]] and [[shizuku|Shizuku]], and [[gon-freecss|Gon]] and [[killua|Killua]] come out and give themselves up. Gon asks him how he can kill people who have nothing to do with him, and Chrollo gives him no clear answer.',
        },
      },
    },
    // Chapters 112-114 and episode 57. His words in the car and as a hostage are chapter-only.
    {
      episode: 57,
      chapter: 114,
      value: {
        title: { it: 'Nel buio', en: 'In the dark' },
        body: {
          it: 'Quoll aspetta nell’atrio dell’Hotel Beitacle con alcuni membri della Brigata e i due prigionieri, [[gon-freecss|Gon]] e [[killua|Killua]], e dice a [[pakunoda|Pakunoda]] di controllare di nuovo i ricordi dei ragazzi. Proprio mentre lei li legge, la luce se ne va. Quando gli altri lo cercano, Quoll non c’è più: [[kurapika|Kurapika]] lo ha preso. Un biglietto dice che Quoll morirà se Pakunoda racconta agli altri quello che ha letto nei ricordi dei ragazzi.',
          en: 'Chrollo waits in the lobby of the Hotel Beitacle with members of the Troupe and their two prisoners, [[gon-freecss|Gon]] and [[killua|Killua]], and tells [[pakunoda|Pakunoda]] to check the boys’ memories again. Just as she reads them, the lights go out. When the others look for him, Chrollo is gone: [[kurapika|Kurapika]] has taken him. A note says that Chrollo will die if Pakunoda tells the others what she read in the boys’ memories.',
        },
      },
    },
    // Chapters 117-119 and episode 58. Looking east for the last part of his fortune is chapter-only.
    {
      episode: 58,
      chapter: 119,
      value: {
        title: { it: 'Senza Nen', en: 'No more Nen' },
        body: {
          it: 'Per riavere [[gon-freecss|Gon]] e [[killua|Killua]], [[kurapika|Kurapika]] accetta di liberare Quoll a due condizioni, imposte con la Catena del Giudizio: Quoll non potrà usare il Nen né avere contatti con gli altri membri della Brigata. [[pakunoda|Pakunoda]] porta i ragazzi, e lo scambio avviene. [[hisoka|Hisoka]], che è venuto con loro, sfida finalmente Quoll, ma Quoll gli dice che non può usare il Nen. Hisoka perde ogni interesse e lo lascia.',
          en: 'To get [[gon-freecss|Gon]] and [[killua|Killua]] back, [[kurapika|Kurapika]] agrees to release Chrollo on two conditions, bound by his Judgment Chain: Chrollo may not use Nen, and he may not contact the other members of the Troupe. [[pakunoda|Pakunoda]] brings the boys, and the exchange is made. [[hisoka|Hisoka]], who came along, finally challenges Chrollo, but Chrollo tells him that he cannot use Nen. Hisoka loses interest and leaves him.',
        },
      },
    },
  ],
  'bonolenov': [
    // Chapter 108 and episode 55. His bandages and the members who stay at the hideout are on the chapter pages only.
    {
      episode: 55,
      chapter: 108,
      value: {
        title: { it: 'Un gruppo di tre', en: 'A group of three' },
        body: {
          it: 'Bonolenov è uno dei membri della Brigata Fantasma. Dopo le profezie, quando [[chrollo|Quoll]] divide la Brigata in gruppi, Bonolenov finisce con [[franklin|Franklin]] e [[hisoka|Hisoka]]. Negli altri gruppi ci sono Shizuku, Machi e Pakunoda; Kortopi, Feitan e Phinks; e Quoll stesso con Shalnark e Nobunaga.',
          en: 'Bonolenov is one of the members of the Phantom Troupe. After the fortunes, when [[chrollo|Chrollo]] splits the Troupe into groups, Bonolenov is put with [[franklin|Franklin]] and [[hisoka|Hisoka]]. The other groups are Shizuku, Machi and Pakunoda; Kortopi, Feitan and Phinks; and Chrollo himself with Shalnark and Nobunaga.',
        },
      },
    },
  ],
  'eliza': [
    // Chapters 109 and 112 (pages 1-8) and episode 56. Her strange feeling when Squala dies is anime-only.
    {
      episode: 56,
      chapter: 112,
      value: {
        title: { it: 'Nei ricordi di Squala', en: 'In Squala’s memories' },
        body: {
          it: 'Eliza è al seguito di [[neon-nostrade|Neon]] ed è fuori con lei a fare acquisti, mentre [[squala|Squala]], che la ama, aspetta in albergo e pensa al loro futuro insieme. Quando la Brigata Fantasma cattura Squala, [[pakunoda|Pakunoda]] legge il nome di Eliza nei suoi ricordi, e [[nobunaga|Nobunaga]] uccide Squala.',
          en: 'Eliza attends [[neon-nostrade|Neon]] and is out shopping with her, while [[squala|Squala]], who loves her, waits at the hotel and thinks about their future together. When the Phantom Troupe catches Squala, [[pakunoda|Pakunoda]] reads Eliza’s name in his memories, and [[nobunaga|Nobunaga]] kills Squala.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
