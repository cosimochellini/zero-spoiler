import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 5 files (#1840), one cast group
 * per child, King's Landing first (#1858). Chapters are the site's absolute
 * ones: A Feast for Crows' chapter N (prologue 0) is 226 + N. An entry
 * without `source` reads in both media; a fact one medium alone tells sits
 * in an entry of its own, whose other number only orders it. A book-only
 * entry is ordered by the episode that adapts its chapter (the Game of
 * Thrones Wiki's "In the books" lists): 41 for Cersei I and II (229, 233),
 * 42 for Jaime II, Cersei IV and Jaime III (242, 243, 253), 43 for Cersei
 * III and V (238, 250), 44 for Cersei VI to VIII and Jaime IV (254 to 262),
 * 46 for Cersei IX (265) and 47 for Cersei X (269). A returning character's
 * stage-5 snapshots stay in the relationships file of the module that first
 * filed it (`season-1.relationships.ts` to `season-4.relationships.ts`). The
 * pages read are in docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // The High Sparrow, the show: "High Sparrow" (43), "Sons of the Harpy"
  // (44), "Unbowed, Unbent, Unbroken" (46), "The Gift" (47) and "Mother's
  // Mercy" (50).
  hsCersei43: {
    character: 'cersei-lannister',
    type: { en: 'King’s mother', it: 'Madre del re' },
    summary: {
      en: 'The king’s mother, who finds him serving food to the poor. She tells him he will not be punished for the sparrows’ shaming of the High Septon, who is in a cell instead.',
      it: 'La madre del re, che lo trova a servire cibo ai poveri. Gli dice che non sarà punito per l’umiliazione inflitta dai passeri all’Alto Septon: in cella è finito l’Alto Septon.',
    },
  },
  hsCersei44: {
    character: 'cersei-lannister',
    type: { en: 'King’s mother', it: 'Madre del re' },
    summary: {
      en: 'The king’s mother, through whose influence he is chosen High Septon. She offers to arm the Faith Militant again, and tells him of a great sinner shielded by gold.',
      it: 'La madre del re, grazie alla quale viene eletto Alto Septon. Gli offre di riarmare il Credo Militante e gli parla di un grande peccatore protetto dall’oro.',
    },
  },
  hsLancel44: {
    character: 'lancel-lannister',
    type: { en: 'Follower', it: 'Seguace' },
    summary: {
      en: 'A Lannister knight among the sparrows. Lancel joins the Faith Militant, has the star cut into his brow and leads the men who seize Loras.',
      it: 'Un cavaliere Lannister tra i passeri. Lancel entra nel Credo Militante, si fa incidere la stella sulla fronte e guida gli uomini che arrestano Loras.',
    },
  },
  hsLoras44: {
    character: 'loras-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The Knight of Flowers, whom the Faith Militant seize and imprison for lying with men.',
      it: 'Il Cavaliere di Fiori, che il Credo Militante arresta e imprigiona perché giace con altri uomini.',
    },
  },
  hsTommen44: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The boy king, who comes to the Great Sept to ask for Loras’s release. The Faith Militant bar the way, and Tommen turns back.',
      it: 'Il giovane re, che va al Grande Tempio di Baelor a chiedere la liberazione di Loras. Il Credo Militante sbarra la strada a Tommen, che torna indietro.',
    },
  },
  hsLoras46: {
    character: 'loras-tyrell',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'The Knight of Flowers, questioned at a hearing. Olyvar testifies that Loras lies with men, and the High Sparrow sends Loras to trial.',
      it: 'Il Cavaliere di Fiori, interrogato in un’udienza. Olyvar testimonia che Loras giace con altri uomini, e l’Alto Passero manda Loras a processo.',
    },
  },
  hsMargaery46: {
    character: 'margaery-tyrell',
    type: { en: 'Accused', it: 'Accusata' },
    summary: {
      en: 'The young queen, who swears at her brother’s hearing that she knows nothing. Charged with bearing false witness, Margaery is held as well.',
      it: 'La giovane regina, che all’udienza del fratello giura di non sapere nulla. Accusata di falsa testimonianza, Margaery viene arrestata a sua volta.',
    },
  },
  hsCersei47: {
    character: 'cersei-lannister',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The king’s mother, who comes to talk over the trials. With Lancel there to confess, the High Sparrow has septas take her and lock her in a cell.',
      it: 'La madre del re, che viene a parlare dei processi. Con Lancel pronto a confessare, l’Alto Passero la fa prendere da alcune septa e chiudere in cella.',
    },
  },
  hsOlenna47: {
    character: 'olenna-tyrell',
    type: { en: 'Margaery’s grandmother', it: 'Nonna di Margaery' },
    summary: {
      en: 'The Queen of Thorns, who demands her grandchildren’s release. He turns down her gold and does not fear her threat to stop the food from the Reach.',
      it: 'La Regina di Spine, che pretende la liberazione dei nipoti. Rifiuta l’oro che Olenna gli offre e non teme la minaccia di fermare il cibo dell’Altopiano.',
    },
  },
  hsLancel47: {
    character: 'lancel-lannister',
    type: { en: 'Witness', it: 'Testimone' },
    summary: {
      en: 'A brother of the Faith Militant, who has confessed his sins to the High Sparrow and has much to tell about the king’s mother. Lancel’s word is enough to have her taken.',
      it: 'Un confratello del Credo Militante, che ha confessato i propri peccati all’Alto Passero e ha molto da raccontare sulla madre del re. La parola di Lancel basta per farla arrestare.',
    },
  },
  hsCersei50: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The king’s mother. After days in a cell she confesses to lying with Lancel and denies the rest. The High Sparrow sends her to the Red Keep to await her trial, but first she must walk there naked through the city.',
      it: 'La madre del re. Dopo giorni in cella confessa di essere stata l’amante di Lancel e nega il resto. L’Alto Passero la rimanda alla Fortezza Rossa in attesa del processo, ma prima deve attraversare nuda la città.',
    },
  },
  // The High Sparrow, the books: Cersei VIII (262), his gate, which tells
  // Cersei VI's bargain (254), and Cersei X (269).
  hsCersei262: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who came to the Great Sept when he was new to his office. For the Faith Militant he acknowledged Tommen as king and forgave the Crown’s debt to the Faith. She is angry that the High Septon sends a septon to court instead of coming himself.',
      it: 'La regina reggente, venuta al Grande Tempio quando lui era appena stato eletto. In cambio del Credo Militante ha riconosciuto Tommen come re e condonato il debito della Corona con la Fede. Lei si infuria perché a corte l’Alto Septon manda un septon invece di presentarsi di persona.',
    },
  },
  hsTommen262: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The boy king, whom the High Septon would not acknowledge until the Crown let the Faith arm itself again.',
      it: 'Il giovane re, che l’Alto Septon non voleva riconoscere finché la Corona non avesse permesso alla Fede di riarmarsi.',
    },
  },
  hsMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Accused', it: 'Accusata' },
    summary: {
      en: 'The young queen, held at the Great Sept with her cousins for adultery and treason. Seven judges will try her, as the Faith did of old.',
      it: 'La giovane regina, rinchiusa nel Grande Tempio con le cugine per adulterio e alto tradimento. La giudicheranno in sette, come faceva un tempo la Fede.',
    },
  },
  hsCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The queen regent, who wants Osney given into her keeping. When Osney names her, septas seize her as she runs, and she is to be tried for murder, treason and fornication.',
      it: 'La regina reggente, che vuole Osney sotto la propria custodia. Quando Osney accusa proprio lei, alcune septa la fermano mentre fugge, e dovrà essere processata per omicidio, tradimento e fornicazione.',
    },
  },
  hsOsney269: {
    character: 'osney-kettleblack',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The knight who came to confess to bedding Margaery. Under the scourge Osney takes it back, names Cersei instead, and confesses to killing the old High Septon on Cersei’s orders.',
      it: 'Il cavaliere venuto a confessare di essere andato a letto con Margaery. Sotto la frusta Osney ritratta, accusa Cersei e confessa di aver ucciso il vecchio Alto Septon per ordine di Cersei.',
    },
  },
  hsBlueBard269: {
    character: 'blue-bard',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Margaery’s singer, whom Qyburn hands over to the Faith. Under the Faith’s torture the Blue Bard keeps to the tale Qyburn taught.',
      it: 'Il cantore di Margaery, che Qyburn consegna alla Fede. Anche sotto la tortura della Fede, il Bardo Blu ripete la storia imparata da Qyburn.',
    },
  },
  // Osney Kettleblack, the books: Cersei IV (243), his gate, Cersei IX (265)
  // and Cersei X (269).
  osnCersei243: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who promises him a white cloak, a lordship and her bed again. First he must seduce Margaery, then kill Jon Snow at the Wall.',
      it: 'La regina reggente, che gli promette un mantello bianco, un titolo di lord e di tornare a dividere il letto con lei. Prima deve sedurre Margaery, poi uccidere Jon Snow alla Barriera.',
    },
  },
  osnMargaery243: {
    character: 'margaery-tyrell',
    type: { en: 'Queen to seduce', it: 'Regina da sedurre' },
    summary: {
      en: 'Tommen’s young queen. Cersei wants Osney to seduce Margaery, so that Margaery can be put to death for treason.',
      it: 'La giovane regina di Tommen. Cersei vuole che Osney seduca Margaery, per poterla poi mettere a morte per tradimento.',
    },
  },
  osnJon243: {
    character: 'jon-snow',
    type: { en: 'Target', it: 'Bersaglio' },
    summary: {
      en: 'The Lord Commander of the Night’s Watch. Cersei means to send Osney to the Wall to kill Jon.',
      it: 'Il Lord Comandante dei Guardiani della notte. Cersei vuole mandare Osney alla Barriera a uccidere Jon.',
    },
  },
  osnOsmund243: {
    character: 'osmund-kettleblack',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His elder brother, a knight of the Kingsguard.',
      it: 'Il fratello maggiore, cavaliere della Guardia reale.',
    },
  },
  osnCersei265: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who sends him to the High Septon to confess to bedding Margaery, Elinor and Megga. Before he goes, Cersei sleeps with him.',
      it: 'La regina reggente, che lo manda dall’Alto Septon a confessare di essere andato a letto con Margaery, Elinor e Megga. Prima che vada, Cersei va a letto con lui.',
    },
  },
  osnMargaery265: {
    character: 'margaery-tyrell',
    type: { en: 'Queen to accuse', it: 'Regina da accusare' },
    summary: {
      en: 'Tommen’s young queen, whom Osney is to swear he bedded.',
      it: 'La giovane regina di Tommen: Osney dovrà giurare di essere andato a letto con lei.',
    },
  },
  osnHighSparrow265: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, before whom Cersei sends Osney to confess.',
      it: 'L’Alto Septon, davanti al quale Cersei manda Osney a confessarsi.',
    },
  },
  osnHighSparrow269: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who has him chained and scourged. Under the whip Osney takes back the tale about Margaery.',
      it: 'L’Alto Septon, che lo fa incatenare e frustare. Sotto la frusta Osney ritratta la storia su Margaery.',
    },
  },
  osnCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen he names', it: 'Regina che accusa' },
    summary: {
      en: 'The queen regent. In his cell Osney names her as the one he bedded, and says he killed the old High Septon on Cersei’s orders. The Faith takes her too.',
      it: 'La regina reggente. In cella Osney indica lei come la donna con cui è andato a letto, e dice di aver ucciso il vecchio Alto Septon per ordine di Cersei. La Fede arresta anche lei.',
    },
  },
  osnMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Queen he accused', it: 'Regina che ha accusato' },
    summary: {
      en: 'Tommen’s young queen, held by the Faith on Osney’s word. Under the whip he swears he never touched her.',
      it: 'La giovane regina di Tommen, arrestata dalla Fede sulla parola di Osney. Sotto la frusta Osney giura di non averla mai toccata.',
    },
  },
  osnOsmund269: {
    character: 'osmund-kettleblack',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His elder brother, a knight of the Kingsguard. Being Osney’s brother, Osmund cannot be Margaery’s champion.',
      it: 'Il fratello maggiore, cavaliere della Guardia reale. Essendo fratello di Osney, Osmund non può fare da campione a Margaery.',
    },
  },
  // Aurane Waters, the books: Jaime II (242), his gate, Cersei IV (243),
  // Cersei VIII (262) and Cersei X (269).
  aurCersei242: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent. Rumour says she means to make him master of ships.',
      it: 'La regina reggente. Si dice che voglia nominarlo maestro delle navi.',
    },
  },
  aurJaime242: {
    character: 'jaime-lannister',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The queen’s twin, who urges her to give the post to Paxter Redwyne instead.',
      it: 'Il gemello della regina, che le consiglia di dare il posto a Paxter Redwyne.',
    },
  },
  aurCersei243: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who seats him on her small council as grand admiral and promises him a new fleet of dromonds.',
      it: 'La regina reggente, che lo nomina grande ammiraglio nel concilio ristretto e gli promette una nuova flotta di dromoni.',
    },
  },
  aurPycelle243: {
    character: 'pycelle',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The Grand Maester, who warns the queen against putting off the Crown’s debts to pay for the fleet.',
      it: 'Il Gran Maestro, che sconsiglia alla regina di rinviare i debiti della Corona per pagare la flotta.',
    },
  },
  aurHarys243: {
    character: 'harys-swyft',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The queen’s new Hand, seated on the council with him.',
      it: 'Il nuovo Primo Cavaliere della regina, nel concilio con lui.',
    },
  },
  aurOrton243: {
    character: 'orton-merryweather',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The queen’s new master of laws, seated on the council with him.',
      it: 'Il nuovo maestro delle leggi della regina, nel concilio con lui.',
    },
  },
  aurCersei262: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, to whom he brings word that Dragonstone has fallen.',
      it: 'La regina reggente, a cui porta la notizia che Roccia del Drago è caduta.',
    },
  },
  aurLoras262: {
    character: 'loras-tyrell',
    type: { en: 'Knight he blames', it: 'Cavaliere che incolpa' },
    summary: {
      en: 'The knight who led the storming of Dragonstone, scalded with boiling oil from the walls. Aurane brings word that Loras lies dying, and blames Loras for the slaughter of thousands.',
      it: 'Il cavaliere che ha guidato l’assalto a Roccia del Drago, ustionato dall’olio bollente versato dalle mura. Aurane riferisce che Loras è in fin di vita e incolpa Loras del massacro di migliaia di uomini.',
    },
  },
  aurCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen regent, who lets him launch his new dromonds in case Lord Tyrell marches on the city. Once the Faith holds her, Aurane sails off with the fleet.',
      it: 'La regina reggente, che gli permette di varare i nuovi dromoni nel caso lord Tyrell marci sulla città. Quando la Fede la imprigiona, Aurane salpa con la flotta.',
    },
  },
  aurMace269: {
    character: 'mace-tyrell',
    type: { en: 'Lord of Highgarden', it: 'Lord di Alto Giardino' },
    summary: {
      en: 'Margaery’s father, who marches on King’s Landing to save her.',
      it: 'Il padre di Margaery, che marcia su Approdo del Re per salvarla.',
    },
  },
  // Orton Merryweather, the books: Cersei IV (243), his gate, Cersei IX
  // (265) and Cersei X (269).
  ortCersei243: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who seats him on her small council as master of laws.',
      it: 'La regina reggente, che lo nomina maestro delle leggi nel concilio ristretto.',
    },
  },
  ortTaena243: {
    character: 'taena-merryweather',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, the queen’s close companion.',
      it: 'La moglie, confidente della regina.',
    },
  },
  ortHarys243: {
    character: 'harys-swyft',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The queen’s new Hand, seated on the council with him.',
      it: 'Il nuovo Primo Cavaliere della regina, nel concilio con lui.',
    },
  },
  ortAurane243: {
    character: 'aurane-waters',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The queen’s new grand admiral, seated on the council with him.',
      it: 'Il nuovo grande ammiraglio della regina, nel concilio con lui.',
    },
  },
  ortCersei265: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who makes him Hand at dinner after demoting Harys Swyft.',
      it: 'La regina reggente, che a cena lo nomina Primo Cavaliere dopo aver degradato Harys Swyft.',
    },
  },
  ortHarys265: {
    character: 'harys-swyft',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'The former Hand, demoted to lord treasurer to make room for Orton.',
      it: 'L’ex Primo Cavaliere, degradato a tesoriere per far posto a Orton.',
    },
  },
  ortBlueBard265: {
    character: 'blue-bard',
    type: { en: 'Singer', it: 'Cantore' },
    summary: {
      en: 'Margaery’s favourite singer, whom Orton and Taena bring to the queen’s dinner. That night the Blue Bard is taken to the black cells.',
      it: 'Il cantore preferito di Margaery, che Orton e Taena portano a cena dalla regina. Quella notte il Bardo Blu finisce nelle celle nere.',
    },
  },
  ortTaena265: {
    character: 'taena-merryweather',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, the queen’s close companion. With her husband she brings the Blue Bard to the queen’s dinner.',
      it: 'La moglie, confidente della regina. Insieme al marito porta il Bardo Blu a cena dalla regina.',
    },
  },
  ortCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen regent. Once the Faith holds her, Orton flees the court.',
      it: 'La regina reggente. Quando la Fede la imprigiona, Orton fugge dalla corte.',
    },
  },
  ortTaena269: {
    character: 'taena-merryweather',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, with whom he flees the court.',
      it: 'La moglie, con cui fugge dalla corte.',
    },
  },
  ortMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'Tommen’s young queen, held by the Faith for adultery. Orton remarks that the High Septon may want to try her himself.',
      it: 'La giovane regina di Tommen, arrestata dalla Fede per adulterio. Orton osserva che l’Alto Septon potrebbe volerla giudicare di persona.',
    },
  },
  // Harys Swyft, the books: Cersei IV (243), his gate, Cersei IX (265) and
  // Cersei X (269).
  harCersei243: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who names him her Hand.',
      it: 'La regina reggente, che lo nomina suo Primo Cavaliere.',
    },
  },
  harKevan243: {
    character: 'kevan-lannister',
    type: { en: 'Son-in-law', it: 'Genero' },
    summary: {
      en: 'Cersei’s uncle, the husband of Harys’s daughter.',
      it: 'Lo zio di Cersei, marito della figlia di Harys.',
    },
  },
  harOrton243: {
    character: 'orton-merryweather',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The queen’s new master of laws, seated on the council with him.',
      it: 'Il nuovo maestro delle leggi della regina, nel concilio con lui.',
    },
  },
  harAurane243: {
    character: 'aurane-waters',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'The queen’s new grand admiral, seated on the council with him.',
      it: 'Il nuovo grande ammiraglio della regina, nel concilio con lui.',
    },
  },
  harCersei265: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent, who demotes him to lord treasurer and gives the Hand’s post to Orton Merryweather.',
      it: 'La regina reggente, che lo degrada a tesoriere e dà il posto di Primo Cavaliere a Orton Merryweather.',
    },
  },
  harOrton265: {
    character: 'orton-merryweather',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The queen’s new Hand, in Harys’s place.',
      it: 'Il nuovo Primo Cavaliere della regina, al posto di Harys.',
    },
  },
  harPycelle269: {
    character: 'pycelle',
    type: { en: 'Grand Maester', it: 'Gran Maestro' },
    summary: {
      en: 'The Grand Maester, with whom Harys governs the realm once the Faith holds the queen.',
      it: 'Il Gran Maestro, con cui Harys governa il regno da quando la Fede tiene prigioniera la regina.',
    },
  },
  harCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, held by the Faith for trial.',
      it: 'La regina reggente, prigioniera della Fede in attesa del processo.',
    },
  },
  harKevan269: {
    character: 'kevan-lannister',
    type: { en: 'Son-in-law', it: 'Genero' },
    summary: {
      en: 'Cersei’s uncle and Harys’s son-in-law, sent for to take the regency.',
      it: 'Lo zio di Cersei e genero di Harys, richiamato per assumere la reggenza.',
    },
  },
  harOrton269: {
    character: 'orton-merryweather',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'The former Hand, fled from court with Taena.',
      it: 'L’ex Primo Cavaliere, fuggito dalla corte con Taena.',
    },
  },
  harAurane269: {
    character: 'aurane-waters',
    type: { en: 'Grand admiral', it: 'Grande ammiraglio' },
    summary: {
      en: 'The grand admiral, who has sailed off with the royal fleet.',
      it: 'Il grande ammiraglio, salpato con la flotta reale.',
    },
  },
  // Gyles Rosby, the books: Cersei II (233), his gate, Cersei VIII (262)
  // and his death in Cersei IX (265).
  gylCersei233: {
    character: 'cersei-lannister',
    type: { en: 'Queen he serves', it: 'Regina che serve' },
    summary: {
      en: 'The queen regent. She tells Mace Tyrell that Gyles has accepted the post of master of coin before she has offered it to Gyles. On the ride back she offers it, and Gyles accepts.',
      it: 'La regina reggente. Dice a Mace Tyrell che Gyles ha accettato il posto di maestro del conio prima ancora di averlo offerto a Gyles. Sulla via del ritorno lo offre a Gyles, che accetta.',
    },
  },
  gylMace233: {
    character: 'mace-tyrell',
    type: { en: 'Lord of Highgarden', it: 'Lord di Alto Giardino' },
    summary: {
      en: 'The lord of Highgarden, whose uncle was to be master of coin. Cersei gives Gyles the post instead.',
      it: 'Il lord di Alto Giardino, il cui zio doveva diventare maestro del conio. Cersei dà invece il posto a Gyles.',
    },
  },
  gylPycelle262: {
    character: 'pycelle',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The Grand Maester who tends him. Pycelle warns the queen that Gyles may not live much longer.',
      it: 'Il Gran Maestro che lo cura. Pycelle avverte la regina che Gyles potrebbe non vivere a lungo.',
    },
  },
  gylPycelle265: {
    character: 'pycelle',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The Grand Maester who tended him to the end. Cersei blames Pycelle for Gyles’s death.',
      it: 'Il Gran Maestro che lo ha curato fino alla fine. Cersei incolpa Pycelle della morte di Gyles.',
    },
  },
  gylCersei265: {
    character: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen regent who made him master of coin. After Gyles dies, she has Pycelle announce that Gyles wished to leave all the Rosby lands and income to the Crown.',
      it: 'La regina reggente che lo ha nominato maestro del conio. Morto Gyles, fa annunciare a Pycelle che Gyles ha voluto lasciare alla Corona tutte le terre e le rendite dei Rosby.',
    },
  },
  // Falyse Stokeworth, the books: Cersei V (250), her gate, and Cersei VII
  // (258).
  falCersei250: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who has Falyse and Balman to dinner. Cersei lets them see she fears Bronn is hiding Tyrion or gathering swords for Tyrion.',
      it: 'La regina reggente, che invita a cena Falyse e Balman. Cersei lascia capire di temere che Bronn nasconda Tyrion o raduni spade per Tyrion.',
    },
  },
  falBalman250: {
    character: 'balman-byrch',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, who dines at the queen’s table with Falyse.',
      it: 'Il marito, che cena con Falyse alla tavola della regina.',
    },
  },
  falBronn250: {
    character: 'bronn',
    type: { en: 'Sister’s husband', it: 'Marito della sorella' },
    summary: {
      en: 'Lollys’s husband, who named Lollys’s newborn son Tyrion.',
      it: 'Il marito di Lollys, che ha chiamato Tyrion il figlio appena nato di Lollys.',
    },
  },
  falLollys250: {
    character: 'lollys-stokeworth',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her younger sister, Bronn’s wife, who has just given birth to a son.',
      it: 'La sorella minore, moglie di Bronn, che ha appena dato alla luce un figlio.',
    },
  },
  falBalman258: {
    character: 'balman-byrch',
    type: { en: 'Late husband', it: 'Defunto marito' },
    summary: {
      en: 'Her husband, whom Bronn beats in single combat. Bronn makes Balman confess who was behind the fight, then kills Balman.',
      it: 'Il marito, che Bronn sconfigge in duello. Bronn costringe Balman a confessare chi c’era dietro lo scontro, poi uccide Balman.',
    },
  },
  falBronn258: {
    character: 'bronn',
    type: { en: 'Husband’s killer', it: 'Uccisore del marito' },
    summary: {
      en: 'Lollys’s husband, who kills Balman and tells Falyse to leave or meet the same end. Lady Tanda’s guards laugh at Falyse and call Bronn Lord Stokeworth.',
      it: 'Il marito di Lollys, che uccide Balman e intima a Falyse di andarsene se non vuole fare la stessa fine. Le guardie di lady Tanda ridono di Falyse e chiamano Bronn lord Stokeworth.',
    },
  },
  falCersei258: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, to whom Falyse flees, beaten, with the tale of Balman’s death. Fearing what Falyse might say, Cersei hands Falyse to Qyburn.',
      it: 'La regina reggente, da cui Falyse fugge, malconcia, a raccontare la morte di Balman. Temendo ciò che Falyse potrebbe dire, Cersei consegna Falyse a Qyburn.',
    },
  },
  falQyburn258: {
    character: 'qyburn',
    type: { en: 'Gaoler', it: 'Carceriere' },
    summary: {
      en: 'The queen’s man, who takes Falyse down to the black cells for his work.',
      it: 'L’uomo della regina, che porta Falyse nelle celle nere per i propri esperimenti.',
    },
  },
  // Balman Byrch, the books: Cersei V (250), his gate, and his death,
  // told in Cersei VII (258).
  balCersei250: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who lets Balman see she fears Bronn. Balman tells Cersei not to worry: Balman will deal with Bronn.',
      it: 'La regina reggente, che lascia capire a Balman di temere Bronn. Balman le dice di non preoccuparsi: a Bronn penserà Balman stesso.',
    },
  },
  balFalyse250: {
    character: 'falyse-stokeworth',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who dines with him at the queen’s table.',
      it: 'La moglie, che cena con lui alla tavola della regina.',
    },
  },
  balBronn250: {
    character: 'bronn',
    type: { en: 'Brother-in-law', it: 'Cognato' },
    summary: {
      en: 'Lollys’s husband, who named Lollys’s newborn son Tyrion. The queen fears Bronn is hiding Tyrion.',
      it: 'Il marito di Lollys, che ha chiamato Tyrion il figlio appena nato di Lollys. La regina teme che Bronn nasconda Tyrion.',
    },
  },
  balBronn258: {
    character: 'bronn',
    type: { en: 'Killer', it: 'Uccisore' },
    summary: {
      en: 'Lollys’s husband, who beats Balman in single combat, makes Balman confess who was behind the fight, and then kills Balman.',
      it: 'Il marito di Lollys, che in duello sconfigge Balman, si fa confessare chi c’era dietro lo scontro e poi uccide Balman.',
    },
  },
  balFalyse258: {
    character: 'falyse-stokeworth',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife. After Balman’s death, Bronn drives her away.',
      it: 'La moglie. Dopo la morte di Balman, Bronn la caccia via.',
    },
  },
  balCersei258: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, whose hint sent Balman against Bronn.',
      it: 'La regina reggente, le cui allusioni hanno spinto Balman contro Bronn.',
    },
  },
  // The Blue Bard, the books: Cersei IX (265), his gate, and Cersei X
  // (269).
  bbCersei265: {
    character: 'cersei-lannister',
    type: { en: 'Accuser', it: 'Accusatrice' },
    summary: {
      en: 'The queen regent, who accuses him of lying with Margaery and smashes his own lute in his face. Once he confesses before the court, she promises, he may take the black.',
      it: 'La regina reggente, che lo accusa di essere andato a letto con Margaery e gli spacca il liuto in faccia. Gli promette che, dopo aver confessato davanti alla corte, potrà prendere il nero.',
    },
  },
  bbMargaery265: {
    character: 'margaery-tyrell',
    type: { en: 'Queen he sings for', it: 'Regina per cui canta' },
    summary: {
      en: 'The young queen, whose favourite singer he is. Broken by Qyburn, the Blue Bard says he bedded her, and names other men besides.',
      it: 'La giovane regina, di cui è il cantore preferito. Spezzato da Qyburn, il Bardo Blu dice di essere andato a letto con lei e fa anche i nomi di altri uomini.',
    },
  },
  bbQyburn265: {
    character: 'qyburn',
    type: { en: 'Torturer', it: 'Torturatore' },
    summary: {
      en: 'The queen’s man, who tortures him in the black cells until the Blue Bard says what the queen wants.',
      it: 'L’uomo della regina, che nelle celle nere tortura il Bardo Blu finché non dice ciò che la regina vuole.',
    },
  },
  bbTaena265: {
    character: 'taena-merryweather',
    type: { en: 'Lady at court', it: 'Dama di corte' },
    summary: {
      en: 'Lady Merryweather, who brings him to the queen’s dinner with her husband.',
      it: 'Lady Merryweather, che lo porta a cena dalla regina insieme al marito.',
    },
  },
  bbQyburn269: {
    character: 'qyburn',
    type: { en: 'Torturer', it: 'Torturatore' },
    summary: {
      en: 'The queen’s man, who tortured the Blue Bard in the black cells into learning a tale, then handed the singer over to the High Septon.',
      it: 'L’uomo della regina, che nelle celle nere ha torturato il Bardo Blu fino a fargli imparare una storia, poi ha consegnato il cantore all’Alto Septon.',
    },
  },
  bbHighSparrow269: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, to whom Qyburn hands him over. Under the Faith’s torture the Blue Bard keeps to the tale Qyburn taught.',
      it: 'L’Alto Septon, a cui Qyburn lo consegna. Sotto la tortura della Fede il Bardo Blu ripete la storia imparata da Qyburn.',
    },
  },
  bbCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Accuser', it: 'Accusatrice' },
    summary: {
      en: 'The queen regent, now held by the Faith herself.',
      it: 'La regina reggente, ora prigioniera della Fede anche lei.',
    },
  },
  bbMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Queen he sings for', it: 'Regina per cui canta' },
    summary: {
      en: 'The young queen, held by the Faith for adultery.',
      it: 'La giovane regina, prigioniera della Fede per adulterio.',
    },
  },
  falCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent who handed Falyse to Qyburn, now held by the Faith herself.',
      it: 'La regina reggente che ha consegnato Falyse a Qyburn, ora anche lei prigioniera della Fede.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Braavos (#1860): the people of Arya's Braavos chapters. The waif and
 * Ternesio Terys are the books' records alone; the show's Brusco is a
 * brothel's doorman and the books' a fishmonger, so each medium has its
 * own entry for him. A book entry is ordered by the episode that adapts its
 * chapter, or by the record's own show gate when that is later (Brusco's
 * 49); a show entry by the chapter its episode adapts for Arya (336 for
 * "The Dance of Dragons"). Facts from A Wiki of Ice and Fire's Feast
 * chapters 6, 22 and 34 and the Game of Thrones Wiki's episode 49.
 */
const braavos = {
  // The waif, the books: Arya II (248), her gate, and Cat of the Canals
  // (260).
  waifArya248: {
    character: 'arya-stark',
    type: { en: 'Pupil', it: 'Allieva' },
    summary: {
      en: 'The girl the old priest takes in as a novice. The waif and Arya teach each other their languages, and the waif teaches Arya to read a lie on a face.',
      it: 'La ragazza che il vecchio sacerdote accoglie come novizia. L’Orfana e Arya si insegnano a vicenda le loro lingue, e l’Orfana insegna ad Arya a leggere una bugia su un volto.',
    },
  },
  waifArya260: {
    character: 'arya-stark',
    type: { en: 'Pupil', it: 'Allieva' },
    summary: {
      en: 'The novice, back at the temple for the black moon. The waif teaches Arya poisons and tells a story with a lie in it. At the old priest’s word the waif brings Arya warm milk, and the next morning Arya wakes blind.',
      it: 'La novizia, tornata al tempio per la luna nera. L’Orfana insegna ad Arya i veleni e racconta una storia con dentro una bugia. Su ordine del vecchio sacerdote l’Orfana porta ad Arya del latte caldo, e la mattina dopo Arya si sveglia cieca.',
    },
  },
  // Ternesio Terys, the books: Arya I (232), his gate.
  terArya232: {
    character: 'arya-stark',
    type: { en: 'Passenger', it: 'Passeggera' },
    summary: {
      en: 'The girl who came aboard with an iron coin and the right words. On the way to Braavos his crew try to teach her their names, and before the customs men come aboard he has his elder son row her to the House of Black and White.',
      it: 'La ragazza salita a bordo con una moneta di ferro e le parole giuste. Durante il viaggio per Braavos i marinai cercano di insegnarle i loro nomi, e prima che salgano a bordo gli uomini della dogana il capitano la fa portare in barca dal figlio maggiore fino alla Casa del Bianco e del Nero.',
    },
  },
  // Brusco, the show: "The Dance of Dragons" (49), his gate.
  bruArya49: {
    character: 'arya-stark',
    type: { en: 'Shellfish seller', it: 'Venditrice di molluschi' },
    summary: {
      en: 'A girl selling oysters at the brothel’s door. Brusco would send the girl away, until one of the women tells Brusco to let the girl in.',
      it: 'Una ragazza che vende ostriche alla porta del bordello. Brusco vorrebbe mandare via la ragazza, finché una delle donne non gli dice di far entrare la ragazza.',
    },
  },
  // Brusco, the books: Cat of the Canals (260), his gate.
  bruArya260: {
    character: 'arya-stark',
    type: { en: 'Girl he takes in', it: 'Ragazza che accoglie' },
    summary: {
      en: 'The girl who sells his clams as Cat of the Canals. She sleeps in a bed with his daughters, and goes back to the House of Black and White at each black moon.',
      it: 'La ragazza che vende vongole per Brusco come Cat dei Canali. Dorme in un letto con le figlie di Brusco, e a ogni luna nera torna alla Casa del Bianco e del Nero.',
    },
  },
} satisfies Record<string, Relationship>

export const season5Relationships = {
  // King's Landing (#1858). The show: "High Sparrow" (43), his gate, to
  // "Mother's Mercy" (50). The books: Cersei VIII (262), his gate, and
  // Cersei X (269). Each medium's scenes differ, so each has its own
  // entries; a show entry's chapter and a book entry's episode only order
  // it.
  'high-sparrow': [
    {
      episode: 43,
      chapter: 262,
      source: 'episode',
      value: [kingsLanding.hsCersei43],
    },
    {
      episode: 44,
      chapter: 262,
      source: 'episode',
      value: [
        kingsLanding.hsCersei44,
        kingsLanding.hsLancel44,
        kingsLanding.hsLoras44,
        kingsLanding.hsTommen44,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'episode',
      value: [
        kingsLanding.hsLoras46,
        kingsLanding.hsMargaery46,
        kingsLanding.hsCersei44,
        kingsLanding.hsLancel44,
        kingsLanding.hsTommen44,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'episode',
      value: [
        kingsLanding.hsCersei47,
        kingsLanding.hsLancel47,
        kingsLanding.hsOlenna47,
        kingsLanding.hsMargaery46,
        kingsLanding.hsLoras46,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'episode',
      value: [
        kingsLanding.hsCersei50,
        kingsLanding.hsLancel47,
        kingsLanding.hsMargaery46,
        kingsLanding.hsLoras46,
        kingsLanding.hsOlenna47,
      ],
    },
    {
      episode: 44,
      chapter: 262,
      source: 'chapter',
      value: [kingsLanding.hsCersei262, kingsLanding.hsTommen262],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.hsMargaery269,
        kingsLanding.hsCersei269,
        kingsLanding.hsOsney269,
        kingsLanding.hsBlueBard269,
        kingsLanding.hsTommen262,
      ],
    },
  ],
  // Books only: Cersei IV (243), his gate; Cersei IX (265), the false
  // confession; Cersei X (269), the scourge.
  'osney-kettleblack': [
    {
      episode: 42,
      chapter: 243,
      source: 'chapter',
      value: [
        kingsLanding.osnCersei243,
        kingsLanding.osnMargaery243,
        kingsLanding.osnJon243,
        kingsLanding.osnOsmund243,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding.osnCersei265,
        kingsLanding.osnMargaery265,
        kingsLanding.osnHighSparrow265,
        kingsLanding.osnJon243,
        kingsLanding.osnOsmund243,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.osnHighSparrow269,
        kingsLanding.osnCersei269,
        kingsLanding.osnMargaery269,
        kingsLanding.osnOsmund269,
      ],
    },
  ],
  // Books only: Jaime II (242), his gate; Cersei IV (243), the council;
  // Cersei VIII (262), Dragonstone; Cersei X (269), the fleet.
  'aurane-waters': [
    {
      episode: 42,
      chapter: 242,
      source: 'chapter',
      value: [kingsLanding.aurCersei242, kingsLanding.aurJaime242],
    },
    {
      episode: 42,
      chapter: 243,
      source: 'chapter',
      value: [
        kingsLanding.aurCersei243,
        kingsLanding.aurPycelle243,
        kingsLanding.aurHarys243,
        kingsLanding.aurOrton243,
      ],
    },
    {
      episode: 44,
      chapter: 262,
      source: 'chapter',
      value: [
        kingsLanding.aurCersei262,
        kingsLanding.aurLoras262,
        kingsLanding.aurPycelle243,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.aurCersei269,
        kingsLanding.aurMace269,
        kingsLanding.aurLoras262,
        kingsLanding.aurPycelle243,
      ],
    },
  ],
  // Books only: Cersei IV (243), his gate; Cersei IX (265), the Hand;
  // Cersei X (269), the flight.
  'orton-merryweather': [
    {
      episode: 42,
      chapter: 243,
      source: 'chapter',
      value: [
        kingsLanding.ortCersei243,
        kingsLanding.ortTaena243,
        kingsLanding.ortHarys243,
        kingsLanding.ortAurane243,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding.ortCersei265,
        kingsLanding.ortTaena265,
        kingsLanding.ortHarys265,
        kingsLanding.ortBlueBard265,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.ortCersei269,
        kingsLanding.ortTaena269,
        kingsLanding.ortMargaery269,
      ],
    },
  ],
  // Books only: Cersei IV (243), his gate; Cersei IX (265), the demotion;
  // Cersei X (269), the new council.
  'harys-swyft': [
    {
      episode: 42,
      chapter: 243,
      source: 'chapter',
      value: [
        kingsLanding.harCersei243,
        kingsLanding.harKevan243,
        kingsLanding.harOrton243,
        kingsLanding.harAurane243,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding.harCersei265,
        kingsLanding.harOrton265,
        kingsLanding.harKevan243,
        kingsLanding.harAurane243,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.harPycelle269,
        kingsLanding.harCersei269,
        kingsLanding.harKevan269,
        kingsLanding.harOrton269,
        kingsLanding.harAurane269,
      ],
    },
  ],
  // Books only: Cersei II (233), his gate; Cersei VIII (262), his illness;
  // Cersei IX (265), his death. His page keeps the cards he died with.
  'gyles-rosby': [
    {
      episode: 41,
      chapter: 233,
      source: 'chapter',
      value: [kingsLanding.gylCersei233, kingsLanding.gylMace233],
    },
    {
      episode: 44,
      chapter: 262,
      source: 'chapter',
      value: [
        kingsLanding.gylPycelle262,
        kingsLanding.gylCersei233,
        kingsLanding.gylMace233,
      ],
    },
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding.gylPycelle265,
        kingsLanding.gylCersei265,
        kingsLanding.gylMace233,
      ],
    },
  ],
  // Books only: Cersei V (250), her gate; Cersei VII (258), Balman's death
  // and the black cells; Cersei X (269), the Faith takes the queen.
  'falyse-stokeworth': [
    {
      episode: 43,
      chapter: 250,
      source: 'chapter',
      value: [
        kingsLanding.falCersei250,
        kingsLanding.falBalman250,
        kingsLanding.falBronn250,
        kingsLanding.falLollys250,
      ],
    },
    {
      episode: 44,
      chapter: 258,
      source: 'chapter',
      value: [
        kingsLanding.falBalman258,
        kingsLanding.falBronn258,
        kingsLanding.falCersei258,
        kingsLanding.falQyburn258,
        kingsLanding.falLollys250,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.falCersei269,
        kingsLanding.falQyburn258,
        kingsLanding.falBalman258,
        kingsLanding.falBronn258,
        kingsLanding.falLollys250,
      ],
    },
  ],
  // Books only: Cersei V (250), his gate; Cersei VII (258), where Falyse
  // tells of his death. His page keeps the cards he died with.
  'balman-byrch': [
    {
      episode: 43,
      chapter: 250,
      source: 'chapter',
      value: [
        kingsLanding.balCersei250,
        kingsLanding.balFalyse250,
        kingsLanding.balBronn250,
      ],
    },
    {
      episode: 44,
      chapter: 258,
      source: 'chapter',
      value: [
        kingsLanding.balBronn258,
        kingsLanding.balFalyse258,
        kingsLanding.balCersei258,
      ],
    },
  ],
  // Books only: Cersei IX (265), his gate; Cersei X (269), the Faith.
  'blue-bard': [
    {
      episode: 46,
      chapter: 265,
      source: 'chapter',
      value: [
        kingsLanding.bbCersei265,
        kingsLanding.bbMargaery265,
        kingsLanding.bbQyburn265,
        kingsLanding.bbTaena265,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding.bbHighSparrow269,
        kingsLanding.bbCersei269,
        kingsLanding.bbMargaery269,
        kingsLanding.bbQyburn269,
      ],
    },
  ],
  // Braavos (#1860). Books only: Arya II (248), her gate, and Cat of the
  // Canals (260).
  'waif': [
    {
      episode: 43,
      chapter: 248,
      source: 'chapter',
      value: [braavos.waifArya248],
    },
    {
      episode: 50,
      chapter: 260,
      source: 'chapter',
      value: [braavos.waifArya260],
    },
  ],
  // Books only: Arya I (232), his gate.
  'ternesio-terys': [
    {
      episode: 42,
      chapter: 232,
      source: 'chapter',
      value: [braavos.terArya232],
    },
  ],
  // Two men under one name: the show's doorman at 49 and the books'
  // fishmonger at 260, each in an entry of its own.
  'brusco': [
    {
      episode: 49,
      chapter: 336,
      source: 'episode',
      value: [braavos.bruArya49],
    },
    {
      episode: 49,
      chapter: 260,
      source: 'chapter',
      value: [braavos.bruArya260],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
