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
  // Older stale cards (#2720): the books’ card from aurPycelle243.
  aurPycelle344: {
    character: 'pycelle',
    type: { en: 'Fellow councillor', it: 'Collega del concilio' },
    summary: {
      en: 'Pycelle, then Grand Maester, who warned the queen against putting off the Crown’s debts to pay for the fleet.',
      it: 'Pycelle, allora Gran Maestro, che ha sconsigliato alla regina di rinviare i debiti della Corona per pagare la flotta.',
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
  // Older stale cards (#2720): the books’ card from aurCersei269.
  aurCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'Cersei, then queen regent, who let him launch his new dromonds in case Lord Tyrell marched on the city. Once the Faith held her, Aurane sailed off with the fleet.',
      it: 'Cersei, allora regina reggente, che gli ha permesso di varare i nuovi dromoni nel caso lord Tyrell marciasse sulla città. Quando la Fede ha imprigionato Cersei, Aurane è salpato con la flotta.',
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
  // Older stale cards (#2720): the books’ card from balCersei258.
  balCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Former queen regent', it: 'Ex regina reggente' },
    summary: {
      en: 'Cersei, then queen regent, whose hint sent Balman against Bronn.',
      it: 'Cersei, allora regina reggente, le cui allusioni hanno spinto Balman contro Bronn.',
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
  // Paxter Redwyne, the books (#2506): Jaime II (242), his gate, Cersei I
  // of A Dance with Dragons (326), his seat, and the Epilogue (344).
  paxCersei242: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who refused to have any of the Tyrells’ bannermen on her small council.',
      it: 'La regina reggente, che non ha voluto nel suo concilio ristretto nessun alfiere dei Tyrell.',
    },
  },
  paxJaime242: {
    character: 'jaime-lannister',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The queen’s twin, who urged her to make him master of ships.',
      it: 'Il gemello della regina, che le ha consigliato di nominarlo maestro delle navi.',
    },
  },
  paxKevan326: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'The Lord Regent, on whose small council he is now the king’s admiral.',
      it: 'Il lord reggente, nel cui concilio ristretto lui è ora l’ammiraglio del re.',
    },
  },
  paxKevan344: {
    character: 'kevan-lannister',
    type: { en: 'The late Lord Regent', it: 'Il defunto lord reggente' },
    summary: {
      en: 'The late Lord Regent, on whose small council he was the king’s admiral. Varys killed him in the Red Keep.',
      it: 'Il defunto lord reggente, nel cui concilio ristretto lui era l’ammiraglio del re. Varys lo ha ucciso nella Fortezza Rossa.',
    },
  },

  paxMace326: {
    character: 'mace-tyrell',
    type: { en: 'Liege', it: 'Signore' },
    summary: {
      en: 'His liege lord, now Hand on the same council.',
      it: 'Il suo signore, ora Primo Cavaliere nello stesso concilio.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Winterfell (#1862). The show brings Sansa from the Vale to Winterfell,
 * weds her to Ramsay and ends with her leap from the walls with Theon; the
 * books keep her in the Vale as Alayne through A Feast for Crows (Sansa I,
 * Alayne I and II: 236, 249, 267) and tell the Boltons at Winterfell, the
 * wedding and Stannis's march only in A Dance with Dragons, past the stage
 * (#852). So every entry of the group belongs to one medium. A show entry
 * is ordered at a chapter of A Dance with Dragons that its episode's page
 * lists, past the stage, so no book reader reaches it: 273 for "The Wars
 * To Come" (41), 275 for "The House of Black and White" (42), 292 for
 * "High Sparrow" (43), 313 for "Sons of the Harpy" (44), 304 for "Kill
 * the Boy" (45), 309 for "Unbowed, Unbent, Unbroken" (46), 318 for "The
 * Gift" (47), 330 for "Hardhome" (48), 334 for "The Dance of Dragons"
 * (49) and 323 for "Mother's Mercy" (50). No episode lists Sansa I or
 * Alayne I, and the four that list Alayne II (41, 43, 46, 47) hold Sansa's
 * or Petyr's own show entries, so every book entry of the group is ordered
 * at episode 49, which none of its owners' show entries holds. Walda's book
 * gate is A Dance with Dragons' (304), so her cards are the show's alone.
 * Facts from the Game of Thrones Wiki's season-5 episode pages and A Wiki
 * of Ice and Fire's Feast chapters 10, 23 and 41.
 */
const winterfell = {
  walRoose45: {
    character: 'roose-bolton',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, Roose Bolton, who has her announce at dinner that she is carrying a son.',
      it: 'Suo marito, Roose Bolton, che a cena le fa annunciare di aspettare un maschio.',
    },
  },
  walRamsay45: {
    character: 'ramsay-snow',
    type: { en: 'Stepson', it: 'Figliastro' },
    summary: {
      en: 'Roose’s son, unsettled by the news of the child she carries.',
      it: 'Il figlio di Roose, turbato dalla notizia del bambino che lei aspetta.',
    },
  },
  lotPetyr236: {
    character: 'petyr-baelish',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The Lord Protector he serves. Petyr tells Sansa that Lothor knows who she is, and that Lothor and Oswell Kettleblack watch each other for Petyr.',
      it: 'Il Lord Protettore che serve. Petyr dice a Sansa che Lothor sa chi è lei, e che Lothor e Oswell Kettleblack si sorvegliano a vicenda per conto di Petyr.',
    },
  },
  lotSansa236: {
    character: 'sansa-stark',
    type: { en: 'Girl he guards', it: 'Ragazza che protegge' },
    summary: {
      en: 'The girl Petyr calls his daughter Alayne, whose true name Lothor knows. At her request Lothor locks young Lord Robin in the boy’s room at night.',
      it: 'La ragazza che Petyr chiama sua figlia Alayne, di cui Lothor conosce il vero nome. Su richiesta di lei, Lothor chiude di notte il giovane lord Robin nella stanza del ragazzo.',
    },
  },
  lotOswell236: {
    character: 'oswell-kettleblack',
    type: { en: 'Man he watches', it: 'Uomo che sorveglia' },
    summary: {
      en: 'Petyr’s other man, who knows Alayne’s secret too. Lothor watches Oswell for Petyr, and Oswell watches Lothor.',
      it: 'L’altro uomo di Petyr, che conosce anche lui il segreto di Alayne. Lothor sorveglia Oswell per conto di Petyr, e Oswell sorveglia Lothor.',
    },
  },
  lotRobin236: {
    character: 'robin-arryn',
    type: { en: 'Young lord', it: 'Giovane lord' },
    summary: {
      en: 'The boy lord of the Eyrie, whom Lothor locks in the boy’s room at night. When Robin falls from his seat in a fit, Lothor catches him and is kicked in the face.',
      it: 'Il giovane lord del Nido dell’Aquila, che Lothor chiude di notte nella stanza del ragazzo. Quando Robin cade dal seggio in preda a una crisi, Lothor lo afferra e riceve un calcio in faccia.',
    },
  },
  lotMarillion236: {
    character: 'marillion',
    type: { en: 'Singer he drove off', it: 'Cantore che ha scacciato' },
    summary: {
      en: 'The singer Lothor drove away from Sansa with a knife in the Fingers.',
      it: 'Il cantore che Lothor ha scacciato da Sansa con un coltello, alle Dita.',
    },
  },
  lotPetyr249: {
    character: 'petyr-baelish',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The Lord Protector he serves. At the parley with the Lords Declarant, Guarding the door of Petyr’s solar, Lothor reaches for a sword when Ser Lyn draws.',
      it: 'Il Lord Protettore che serve. Al colloquio con i lord dichiaranti Lothor sta alla porta delle stanze di Petyr e mette mano alla spada quando ser Lyn sguaina la sua.',
    },
  },
  lotLyn249: {
    character: 'lyn-corbray',
    type: { en: 'Knight of the Vale', it: 'Cavaliere della Valle' },
    summary: {
      en: 'A knight who has sided with the Lords Declarant. When Lyn draws his sword at the parley, Lothor goes for his own.',
      it: 'Un cavaliere schierato con i lord dichiaranti. Quando Lyn sguaina la spada al colloquio, Lothor mette mano alla sua.',
    },
  },
  lotSansa267: {
    character: 'sansa-stark',
    type: { en: 'Girl he guards', it: 'Ragazza che protegge' },
    summary: {
      en: 'The girl Petyr calls his daughter Alayne. Lothor fetches her to coax young Lord Robin out of bed for the descent; she believes Lothor is fond of Mya Stone.',
      it: 'La ragazza che Petyr chiama sua figlia Alayne. Lothor va a chiamarla perché convinca il giovane lord Robin ad alzarsi per la discesa; lei crede che Lothor abbia un debole per Mya Stone.',
    },
  },
  lotMya267: {
    character: 'mya-stone',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'King Robert’s bastard daughter, who leads the household down the mountain. Sansa notes that Lothor smiles whenever he speaks of Mya.',
      it: 'La figlia bastarda di re Robert, che guida la servitù giù dalla montagna. Sansa nota che Lothor sorride ogni volta che parla di Mya.',
    },
  },
  lotRobin267: {
    character: 'robin-arryn',
    type: { en: 'Young lord', it: 'Giovane lord' },
    summary: {
      en: 'The boy lord of the Eyrie, who throws his chamber pot at the maester and will not leave his bed for the descent.',
      it: 'Il giovane lord del Nido dell’Aquila, che tira il vaso da notte al maestro e non vuole alzarsi per la discesa.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Dorne (#1859). The show's Dorne story and the books' are told apart, so
 * almost every entry below belongs to one medium. A show entry is ordered
 * by the chapter its episode adapts (the Game of Thrones Wiki's "In the
 * books" lists): 228 for "The House of Black and White" (42), 239 for
 * "Sons of the Harpy" (44), 247 for "Unbowed, Unbent, Unbroken" (46), 266
 * for "The Gift" (47), 310 for "The Dance of Dragons" (49) and 344 for
 * "Mother's Mercy" (50). The wiki lists both The Princess in the Tower (266)
 * and The Watcher (310) under "The Gift", and only the first under "The
 * Dance of Dragons"; 266 and 310 are split between 47 and 49 so the show
 * entries keep rising, and only order entries no book reader sees. A book entry is
 * ordered by the episode that adapts its chapter: 42 for The Captain of
 * Guards (228) and Cersei IV (243), 44 for The Soiled Knight (239), 46 for
 * The Queenmaker (247) and 49 for The Princess in the Tower (266), or the
 * owner's own show gate when that is later (Doran's 44, Areo's 46 and
 * Obara's 44 for The Captain of Guards), since no entry opens before the
 * record's episode. Facts
 * from the Game of Thrones Wiki's season-5 episode pages and A Wiki of Ice
 * and Fire's Feast chapters 2, 13, 16, 17, 21, 32, 36 and 40.
 */
const dorne = {
  // Doran Martell, the show: "Sons of the Harpy" (44), his gate, which
  // also tells "The House of Black and White" (42), to "Mother's Mercy"
  // (50).
  dorEllaria44: {
    character: 'ellaria-sand',
    type: { en: 'Oberyn’s paramour', it: 'Amante di Oberyn' },
    summary: {
      en: 'Oberyn’s paramour. She asks Doran for Myrcella, to send Cersei the girl a finger at a time, and Doran refuses. Ellaria says the Sand Snakes are with her.',
      it: 'L’amante di Oberyn. Chiede a Doran di consegnarle Myrcella, per mandarla a Cersei un dito alla volta, e Doran rifiuta. Ellaria dice che le Serpi delle Sabbie stanno con lei.',
    },
  },
  dorOberyn44: {
    character: 'oberyn-martell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, slain in a trial by combat in King’s Landing. Doran will bury and mourn Oberyn, but by law the death was no murder.',
      it: 'Il fratello minore, ucciso in un processo per singolar tenzone ad Approdo del Re. Doran seppellirà Oberyn e lo piangerà, ma per la legge non è stato un omicidio.',
    },
  },
  dorMyrcella44: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess in his care', it: 'Principessa sotto tutela' },
    summary: {
      en: 'Cersei’s daughter, who lives at the Water Gardens. While Doran rules, no one will harm the girl for vengeance.',
      it: 'La figlia di Cersei, che vive ai Giardini dell’Acqua. Finché governa Doran, nessuno farà del male alla ragazza per vendetta.',
    },
  },
  dorTrystane46: {
    character: 'trystane-martell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, betrothed to Myrcella. Watching the two of them in the Water Gardens, Doran says that their betrothal puts them in danger.',
      it: 'Il figlio, promesso sposo di Myrcella. Guardandoli insieme nei Giardini dell’Acqua, Doran dice che il fidanzamento li mette in pericolo.',
    },
  },
  dorMyrcella46: {
    character: 'myrcella-baratheon',
    type: { en: 'Son’s betrothed', it: 'Promessa sposa del figlio' },
    summary: {
      en: 'Cersei’s daughter, betrothed to Trystane. Jaime and Bronn come to take her from the Water Gardens, and Doran’s guards stop them.',
      it: 'La figlia di Cersei, promessa sposa di Trystane. Jaime e Bronn vengono a portarla via dai Giardini dell’Acqua, e le guardie di Doran li fermano.',
    },
  },
  dorAreo46: {
    character: 'areo-hotah',
    type: { en: 'Captain of his guards', it: 'Capitano delle guardie' },
    summary: {
      en: 'The captain of his guards. Asked whether Areo still knows how to use the longaxe, the captain says yes. Areo and the prince’s guards then take everyone fighting over Myrcella.',
      it: 'Il capitano delle guardie del principe. Alla domanda se sappia ancora usare l’ascia dal lungo manico, Areo risponde di sì. Poi Areo e le guardie del principe arrestano tutti quelli che si contendono Myrcella.',
    },
  },
  dorEllaria46: {
    character: 'ellaria-sand',
    type: { en: 'Oberyn’s paramour', it: 'Amante di Oberyn' },
    summary: {
      en: 'Oberyn’s paramour, who sends the Sand Snakes to seize Myrcella. Doran’s guards take Ellaria and the Sand Snakes in the Water Gardens.',
      it: 'L’amante di Oberyn, che manda le Serpi delle Sabbie a prendere Myrcella. Le guardie di Doran arrestano Ellaria e le Serpi delle Sabbie nei Giardini dell’Acqua.',
    },
  },
  dorJaime46: {
    character: 'jaime-lannister',
    type: { en: 'Intruder', it: 'Intruso' },
    summary: {
      en: 'Cersei’s brother, who slips into the Water Gardens in Dornish robes to take Myrcella home. Doran’s guards take Jaime.',
      it: 'Il fratello di Cersei, che entra nei Giardini dell’Acqua in vesti dorniane per riportare Myrcella a casa. Le guardie di Doran arrestano Jaime.',
    },
  },
  // Myrcella leaves Dorne in "Mother’s Mercy" (50) (#2718).
  dorJaime50: {
    character: 'jaime-lannister',
    type: { en: 'Lannister guest', it: 'Ospite Lannister' },
    summary: {
      en: 'Jaime, Cersei’s brother, whom Doran received instead of having Jaime beheaded. Doran drank to King Tommen and let Jaime take Myrcella home, with Trystane.',
      it: 'Jaime, il fratello di Cersei, che Doran ha ricevuto invece di farlo decapitare. Doran ha brindato a re Tommen e ha lasciato che Jaime riportasse a casa Myrcella, insieme a Trystane.',
    },
  },
  dorJaime49: {
    character: 'jaime-lannister',
    type: { en: 'Lannister guest', it: 'Ospite Lannister' },
    summary: {
      en: 'Cersei’s brother, whom Doran receives instead of having Jaime beheaded. Doran drinks to King Tommen and lets Jaime take Myrcella home, with Trystane.',
      it: 'Il fratello di Cersei, che Doran riceve invece di far decapitare. Doran brinda a re Tommen e lascia che Jaime riporti a casa Myrcella, insieme a Trystane.',
    },
  },
  dorTrystane49: {
    character: 'trystane-martell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, sent to King’s Landing with Myrcella to take Oberyn’s seat on the small council. The betrothal stands.',
      it: 'Il figlio, mandato ad Approdo del Re con Myrcella a prendere il posto di Oberyn nel concilio ristretto. Il fidanzamento resta valido.',
    },
  },
  // Myrcella leaves Dorne in "Mother’s Mercy" (50) (#2718).
  tryJaime50: {
    character: 'jaime-lannister',
    type: { en: 'Myrcella’s uncle', it: 'Zio di Myrcella' },
    summary: {
      en: 'Myrcella’s uncle, who agreed to Doran’s terms: Myrcella would go home, and Trystane would go with her.',
      it: 'Lo zio di Myrcella, che ha accettato le condizioni di Doran: Myrcella sarebbe tornata a casa, e Trystane sarebbe partito con lei.',
    },
  },
  // Myrcella dies in "Mother’s Mercy" (50) (#2718).
  dorTrystane50: {
    character: 'trystane-martell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, who sails for King’s Landing with Myrcella to take Oberyn’s seat on the small council.',
      it: 'Il figlio, che salpa con Myrcella per Approdo del Re, dove prenderà il posto di Oberyn nel concilio ristretto.',
    },
  },
  dorMyrcella49: {
    character: 'myrcella-baratheon',
    type: { en: 'Son’s betrothed', it: 'Promessa sposa del figlio' },
    summary: {
      en: 'Cersei’s daughter. Doran will not disobey the king who wants her home, so Myrcella is to go back to King’s Landing, with Trystane beside her.',
      it: 'La figlia di Cersei. Doran non disobbedisce al re che la rivuole a casa: Myrcella tornerà ad Approdo del Re, con Trystane al fianco.',
    },
  },
  dorEllaria49: {
    character: 'ellaria-sand',
    type: { en: 'Oberyn’s paramour', it: 'Amante di Oberyn' },
    summary: {
      en: 'Oberyn’s paramour, who calls Doran spineless. Doran warns her not to speak so again. In the courtyard Ellaria kneels and swears Doran allegiance, and Doran gives her a second chance, not a third.',
      it: 'L’amante di Oberyn, che accusa Doran di non avere spina dorsale. Doran la avverte di non parlargli mai più così. Nel cortile Ellaria si inginocchia e giura fedeltà, e Doran le concede una seconda possibilità, non una terza.',
    },
  },
  dorObara49: {
    character: 'obara-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Oberyn’s eldest daughter, brought from the cells to the courtyard with Ellaria and the other Sand Snakes. Ellaria swears Doran allegiance and is forgiven.',
      it: 'La figlia maggiore di Oberyn, portata dalle celle nel cortile con Ellaria e le altre Serpi delle Sabbie. Ellaria giura fedeltà a Doran e viene perdonata.',
    },
  },
  // Myrcella dies in "Mother’s Mercy" (50) (#2718).
  dorMyrcella50: {
    character: 'myrcella-baratheon',
    type: {
      en: 'Son’s late betrothed',
      it: 'Defunta promessa sposa del figlio',
    },
    summary: {
      en: 'Cersei’s daughter, who bids Doran farewell at the harbour and sails for King’s Landing with Trystane. Myrcella dies on the voyage, poisoned by Ellaria’s kiss.',
      it: 'La figlia di Cersei, che saluta Doran al porto e salpa per Approdo del Re con Trystane. Myrcella muore durante il viaggio, avvelenata dal bacio di Ellaria.',
    },
  },
  dorEllaria50: {
    character: 'ellaria-sand',
    type: { en: 'Oberyn’s paramour', it: 'Amante di Oberyn' },
    summary: {
      en: 'Oberyn’s paramour, who swore Doran allegiance and was forgiven. At the harbour Ellaria kisses Myrcella goodbye with poisoned lips.',
      it: 'L’amante di Oberyn, che ha giurato fedeltà a Doran ed è stata perdonata. Al porto Ellaria dà a Myrcella un bacio d’addio con le labbra avvelenate.',
    },
  },
  // Doran Martell, the books: The Captain of Guards (228), his gate, The
  // Queenmaker (247) and The Princess in the Tower (266).
  dorObara228: {
    character: 'obara-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Oberyn’s eldest daughter, who asks for war. Doran tells Obara that Oberyn died in single combat and that Tywin has promised the Mountain’s head, then has her locked in the Spear Tower.',
      it: 'La figlia maggiore di Oberyn, che chiede la guerra. Doran le risponde che Oberyn è morto in singolar tenzone e che Tywin ha promesso la testa della Montagna, poi la fa rinchiudere in una torre.',
    },
  },
  dorNymeria228: {
    character: 'nymeria-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Lady Nym, who meets Doran on the road and says that Tyene and she need only four lives. Doran has Nym locked away with Obara and Tyene.',
      it: 'Lady Nym, che incontra Doran sulla strada e dice che a Tyene e a lei bastano quattro vite. Doran fa rinchiudere Nym con Obara e Tyene.',
    },
  },
  dorTyene228: {
    character: 'tyene-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Oberyn’s daughter, who urges Doran to crown Myrcella and bleed the Lannisters in Dorne’s passes. Doran answers that fear and caution differ, and has Tyene locked away.',
      it: 'La figlia di Oberyn, che esorta Doran a incoronare Myrcella e a dissanguare i Lannister nei passi di Dorne. Doran risponde che paura e prudenza sono cose diverse, e fa rinchiudere Tyene.',
    },
  },
  dorAreo228: {
    character: 'areo-hotah',
    type: { en: 'Captain of his guards', it: 'Capitano delle guardie' },
    summary: {
      en: 'The captain of his guards, armed with a longaxe. On Doran’s orders Areo rounds up the Sand Snakes.',
      it: 'Il capitano delle guardie del principe, armato di un’ascia dal lungo manico. Per ordine di Doran, Areo raduna le Serpi delle Sabbie.',
    },
  },
  dorArianne228: {
    character: 'arianne-martell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who greets Doran at the Old Palace of Sunspear.',
      it: 'La figlia, che accoglie Doran nel Palazzo Vecchio di Lancia del Sole.',
    },
  },
  dorArianne247: {
    character: 'arianne-martell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who plots with Arys Oakheart to crown Myrcella. Doran’s captain takes Arianne on the Greenblood.',
      it: 'La figlia, che trama con Arys Oakheart per incoronare Myrcella. Il capitano di Doran cattura Arianne sul Sangue Verde.',
    },
  },
  dorAreo247: {
    character: 'areo-hotah',
    type: { en: 'Captain of his guards', it: 'Capitano delle guardie' },
    summary: {
      en: 'The captain of his guards, who waits for Arianne’s party on the Greenblood, kills Arys Oakheart and takes Arianne.',
      it: 'Il capitano delle guardie del principe, che aspetta Arianne e i compagni sul Sangue Verde, uccide Arys Oakheart e cattura Arianne.',
    },
  },
  dorMyrcella247: {
    character: 'myrcella-baratheon',
    type: { en: 'Ward', it: 'Pupilla' },
    summary: {
      en: 'Cersei’s daughter, a ward of House Martell. Taken by Arianne to be crowned, Myrcella is left bleeding on the Greenblood.',
      it: 'La figlia di Cersei, pupilla di Casa Martell. Portata via da Arianne per essere incoronata, Myrcella resta ferita sul Sangue Verde.',
    },
  },
  dorArianne266: {
    character: 'arianne-martell',
    type: { en: 'Daughter and heir', it: 'Figlia ed erede' },
    summary: {
      en: 'His daughter, kept in the Spear Tower for weeks after her plot. Doran tells Arianne that Dorne will be hers, and that since Elia’s death Doran has worked at Tywin’s downfall.',
      it: 'La figlia, tenuta per settimane in una torre dopo il piano fallito. Doran le dice che Dorne passerà a lei, e che lavora alla rovina di Tywin dalla morte di Elia.',
    },
  },
  dorMyrcella266: {
    character: 'myrcella-baratheon',
    type: { en: 'Ward', it: 'Pupilla' },
    summary: {
      en: 'Cersei’s daughter, a ward of House Martell, scarred by Gerold Dayne’s blow. The harm done to the princess dishonours the Martells.',
      it: 'La figlia di Cersei, pupilla di Casa Martell, sfregiata dal colpo di Gerold Dayne. Il danno fatto alla principessa disonora i Martell.',
    },
  },
  dorGerold266: {
    character: 'gerold-dayne',
    type: { en: 'Fugitive', it: 'Fuggitivo' },
    summary: {
      en: 'The Darkstar, who maimed Myrcella and escaped. Doran’s men have not caught Gerold.',
      it: 'Stella Nera, che ha sfregiato Myrcella ed è fuggito. Gli uomini di Doran non hanno preso Gerold.',
    },
  },
  dorBalon266: {
    character: 'balon-swann',
    type: { en: 'Kingsguard envoy', it: 'Inviato della Guardia reale' },
    summary: {
      en: 'A knight of the Kingsguard on the road to Sunspear, whom Doran’s bannermen are delaying. Balon will learn that Arys is dead and Myrcella maimed.',
      it: 'Un cavaliere della Guardia reale diretto a Lancia del Sole, che i vessilliferi di Doran trattengono per strada. Balon scoprirà che Arys è morto e Myrcella sfregiata.',
    },
  },
  // Areo Hotah, the show: "Unbowed, Unbent, Unbroken" (46), his gate, which
  // also tells "The House of Black and White" (42), and "The Dance of
  // Dragons" (49).
  areDoran46: {
    character: 'doran-martell',
    type: { en: 'Prince', it: 'Principe' },
    summary: {
      en: 'The Prince of Dorne, at whose side Areo stands. Watching Myrcella and Trystane, Doran asks whether Areo still knows how to use the longaxe, and Areo says he does.',
      it: 'Il principe di Dorne, al cui fianco sta Areo. Guardando Myrcella e Trystane, Doran chiede ad Areo se sappia ancora usare l’ascia dal lungo manico, e Areo risponde di sì.',
    },
  },
  areEllaria46: {
    character: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Oberyn’s paramour. Areo barred Ellaria’s way to the prince until Doran let her pass. Now Areo and the guards take her in the Water Gardens with the Sand Snakes.',
      it: 'L’amante di Oberyn. Areo le ha sbarrato la strada verso il principe finché Doran non l’ha lasciata passare. Ora Areo e le guardie la arrestano nei Giardini dell’Acqua con le Serpi delle Sabbie.',
    },
  },
  areJaime46: {
    character: 'jaime-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Cersei’s brother, who comes for Myrcella in Dornish robes. Areo and the guards surround Jaime and make Jaime drop the sword.',
      it: 'Il fratello di Cersei, venuto a prendere Myrcella in vesti dorniane. Areo e le guardie circondano Jaime e gli fanno gettare la spada.',
    },
  },
  areBronn46: {
    character: 'bronn',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The sellsword knight who comes with Jaime and knocks Trystane down. Areo and the guards take Bronn.',
      it: 'Il cavaliere mercenario venuto con Jaime, che stende Trystane. Areo e le guardie arrestano Bronn.',
    },
  },
  areObara46: {
    character: 'obara-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Oberyn’s eldest daughter, who fights Jaime with a spear for Myrcella. Areo and the guards make Obara drop it.',
      it: 'La figlia maggiore di Oberyn, che combatte contro Jaime con la lancia per prendere Myrcella. Areo e le guardie le fanno gettare la lancia.',
    },
  },
  areDoran49: {
    character: 'doran-martell',
    type: { en: 'Prince', it: 'Principe' },
    summary: {
      en: 'The Prince of Dorne. Areo brings Jaime before Doran, and later Ellaria and the Sand Snakes, when Ellaria must swear allegiance to Doran or die.',
      it: 'Il principe di Dorne. Areo porta davanti a Doran prima Jaime, poi Ellaria e le Serpi delle Sabbie, quando Ellaria deve giurare fedeltà a Doran o morire.',
    },
  },
  areBronn49: {
    character: 'bronn',
    type: { en: 'Released prisoner', it: 'Prigioniero liberato' },
    summary: {
      en: 'The sellsword knight who struck Trystane. Areo leads Bronn from the cells to the prince, then knocks Bronn to the floor with an elbow: the price Trystane asks for letting Bronn go.',
      it: 'Il cavaliere mercenario che ha colpito Trystane. Areo porta Bronn dalle celle al principe, poi stende Bronn con una gomitata: è il prezzo che Trystane chiede per lasciare andare Bronn.',
    },
  },
  // Myrcella leaves Dorne in "Mother’s Mercy" (50) (#2718).
  areJaime50: {
    character: 'jaime-lannister',
    type: { en: 'Lannister guest', it: 'Ospite Lannister' },
    summary: {
      en: 'Jaime, Cersei’s brother, whom Areo escorted to the prince. Doran let Jaime take Myrcella home.',
      it: 'Jaime, il fratello di Cersei, che Areo ha accompagnato dal principe. Doran ha lasciato che Jaime riportasse Myrcella a casa.',
    },
  },
  areJaime49: {
    character: 'jaime-lannister',
    type: { en: 'Lannister guest', it: 'Ospite Lannister' },
    summary: {
      en: 'Cersei’s brother, whom Areo escorts to the prince. Doran lets Jaime take Myrcella home.',
      it: 'Il fratello di Cersei, che Areo accompagna dal principe. Doran lascia che Jaime riporti Myrcella a casa.',
    },
  },
  areEllaria49: {
    character: 'ellaria-sand',
    type: { en: 'Oberyn’s paramour', it: 'Amante di Oberyn' },
    summary: {
      en: 'Oberyn’s paramour, whom Areo brings before Doran in the courtyard. Ellaria kneels and swears allegiance.',
      it: 'L’amante di Oberyn, che Areo porta davanti a Doran nel cortile. Ellaria si inginocchia e giura fedeltà.',
    },
  },
  areObara49: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest daughter, whom Areo brings from the cells before Doran with Ellaria.',
      it: 'La figlia maggiore di Oberyn, che Areo porta dalle celle davanti a Doran insieme a Ellaria.',
    },
  },
  // Areo Hotah, the books: The Captain of Guards (228), his gate, and The
  // Queenmaker (247).
  areDoran228: {
    character: 'doran-martell',
    type: { en: 'Prince', it: 'Principe' },
    summary: {
      en: 'The Prince of Dorne, crippled by gout, whom Areo guards with a longaxe. Doran orders the captain to lock the three eldest Sand Snakes in the Spear Tower.',
      it: 'Il principe di Dorne, costretto dalla gotta, che Areo protegge con l’ascia dal lungo manico. Doran ordina al capitano di rinchiudere in una torre le tre Serpi delle Sabbie più grandi.',
    },
  },
  areObara228: {
    character: 'obara-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Oberyn’s eldest bastard daughter. Areo bars Obara’s way to the prince, then locks her in the Spear Tower on Doran’s orders.',
      it: 'La figlia bastarda maggiore di Oberyn. Areo le sbarra la strada verso il principe, poi la rinchiude in una torre per ordine di Doran.',
    },
  },
  areTyene228: {
    character: 'tyene-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'One of Oberyn’s daughters. When Tyene reaches out to touch the prince, Areo brings the longaxe down on the floor: “My lady, you presume.” She ends in the Spear Tower.',
      it: 'Una delle figlie di Oberyn. Quando Tyene allunga la mano verso il principe, Areo batte l’ascia sul pavimento e le ordina di scendere dal palco. Finisce rinchiusa in una torre.',
    },
  },
  areNymeria228: {
    character: 'nymeria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Lady Nym, who meets the prince on the road to Sunspear. On Doran’s orders Areo locks her in the Spear Tower with her sisters.',
      it: 'Lady Nym, che incontra il principe sulla strada per Lancia del Sole. Per ordine di Doran, Areo la rinchiude in una torre con le sorelle.',
    },
  },
  areArys228: {
    character: 'arys-oakheart',
    type: { en: 'Kingsguard knight', it: 'Cavaliere della Guardia reale' },
    summary: {
      en: 'Myrcella’s Kingsguard knight at Sunspear, who writes letters to Cersei. Areo expects that one day the two will cross swords, and that Areo will kill the knight.',
      it: 'Il cavaliere della Guardia reale di Myrcella a Lancia del Sole, che scrive lettere a Cersei. Areo pensa che un giorno incroceranno le spade, e che sarà Areo a uccidere il cavaliere.',
    },
  },
  areDoran247: {
    character: 'doran-martell',
    type: { en: 'Prince', it: 'Principe' },
    summary: {
      en: 'The Prince of Dorne, who has been told of Arianne’s plot. On Doran’s orders Areo waits for the plotters on the Greenblood.',
      it: 'Il principe di Dorne, a cui qualcuno ha rivelato il piano di Arianne. Per ordine di Doran, Areo aspetta i congiurati sul Sangue Verde.',
    },
  },
  areArys247: {
    character: 'arys-oakheart',
    type: { en: 'Knight he killed', it: 'Cavaliere che ha ucciso' },
    summary: {
      en: 'Myrcella’s Kingsguard knight. On the Greenblood Arys charges the barge through the crossbow bolts, and Areo’s longaxe kills Arys.',
      it: 'Il cavaliere della Guardia reale di Myrcella. Sul Sangue Verde Arys carica la chiatta sotto i dardi delle balestre, e l’ascia di Areo uccide Arys.',
    },
  },
  areArianne247: {
    character: 'arianne-martell',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'Prince Doran’s daughter, who plots to crown Myrcella. Areo takes Arianne on the Greenblood and tells her that someone always tells.',
      it: 'La figlia del principe Doran, che trama per incoronare Myrcella. Areo la cattura sul Sangue Verde e le dice che qualcuno parla sempre.',
    },
  },
  areGerold247: {
    character: 'gerold-dayne',
    type: { en: 'Fugitive', it: 'Fuggitivo' },
    summary: {
      en: 'The Darkstar, one of Arianne’s companions. Gerold flees the trap on the Greenblood, and Areo sends riders in pursuit.',
      it: 'Stella Nera, uno dei compagni di Arianne. Gerold fugge dalla trappola sul Sangue Verde, e Areo manda dei cavalieri all’inseguimento.',
    },
  },
  // Trystane Martell, the show only: "Unbowed, Unbent, Unbroken" (46), his
  // gate, "The Dance of Dragons" (49) and "Mother's Mercy" (50).
  tryMyrcella46: {
    character: 'myrcella-baratheon',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'Cersei’s daughter, his betrothed, whom Trystane walks with and kisses in the Water Gardens.',
      it: 'La figlia di Cersei, promessa sposa di Trystane, con cui Trystane passeggia e si bacia nei Giardini dell’Acqua.',
    },
  },
  tryDoran46: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'The Prince of Dorne, who watches Trystane and Myrcella from above and says that their betrothal is dangerous.',
      it: 'Il principe di Dorne, che guarda Trystane e Myrcella dall’alto e dice che il loro fidanzamento è pericoloso.',
    },
  },
  tryBronn46: {
    character: 'bronn',
    type: { en: 'Attacker', it: 'Aggressore' },
    summary: {
      en: 'Jaime’s companion. When Trystane reaches for a sword, Bronn knocks the prince down.',
      it: 'Il compagno di Jaime. Quando Trystane mette mano alla spada, Bronn stende il principe.',
    },
  },
  tryJaime46: {
    character: 'jaime-lannister',
    type: { en: 'Myrcella’s uncle', it: 'Zio di Myrcella' },
    summary: {
      en: 'Myrcella’s uncle, who comes for her in bloodstained Dornish robes. The bloodstains make Trystane suspicious.',
      it: 'Lo zio di Myrcella, venuto a prenderla con vesti dorniane macchiate di sangue. Le macchie insospettiscono Trystane.',
    },
  },
  tryMyrcella49: {
    character: 'myrcella-baratheon',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'His betrothed. The betrothal stands, and Trystane is to go with Myrcella to King’s Landing.',
      it: 'La promessa sposa. Il fidanzamento resta valido, e Trystane partirà con Myrcella per Approdo del Re.',
    },
  },
  tryDoran49: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'The Prince of Dorne, who sends Trystane to King’s Landing to take Oberyn’s seat on the small council.',
      it: 'Il principe di Dorne, che manda Trystane ad Approdo del Re a prendere il posto di Oberyn nel concilio ristretto.',
    },
  },
  tryBronn49: {
    character: 'bronn',
    type: { en: 'Attacker', it: 'Aggressore' },
    summary: {
      en: 'Jaime’s companion, spared on one condition. Bronn apologises for the blow, and then Areo’s elbow sends Bronn to the floor.',
      it: 'Il compagno di Jaime, risparmiato a una condizione. Bronn chiede scusa per il colpo, poi una gomitata di Areo manda Bronn a terra.',
    },
  },
  tryJaime49: {
    character: 'jaime-lannister',
    type: { en: 'Myrcella’s uncle', it: 'Zio di Myrcella' },
    summary: {
      en: 'Myrcella’s uncle, who agrees to Doran’s terms: Myrcella goes home, and Trystane goes with her.',
      it: 'Lo zio di Myrcella, che accetta le condizioni di Doran: Myrcella torna a casa, e Trystane parte con lei.',
    },
  },
  // Myrcella dies in "Mother’s Mercy" (50) (#2718).
  tryMyrcella50: {
    character: 'myrcella-baratheon',
    type: { en: 'Late betrothed', it: 'Defunta promessa sposa' },
    summary: {
      en: 'His betrothed, who sails with Trystane for King’s Landing. Myrcella dies on the voyage, poisoned by Ellaria’s farewell kiss.',
      it: 'La promessa sposa, che salpa con Trystane per Approdo del Re. Myrcella muore durante il viaggio, avvelenata dal bacio d’addio di Ellaria.',
    },
  },
  // Obara Sand, the show: "Sons of the Harpy" (44), her gate, to "The Dance
  // of Dragons" (49).
  obaEllaria44: {
    character: 'ellaria-sand',
    type: { en: 'Father’s paramour', it: 'Amante del padre' },
    summary: {
      en: 'Oberyn’s paramour, who asks the Sand Snakes to choose war. Obara answers by throwing a spear: she made her choice long ago.',
      it: 'L’amante di Oberyn, che chiede alle Serpi delle Sabbie di scegliere la guerra. Obara risponde scagliando la lancia: ha scelto molto tempo fa.',
    },
  },
  obaOberyn44: {
    character: 'oberyn-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who came to take Obara from her mother as a child. He threw a spear at Obara’s feet and pointed to it, then to her mother’s tears. Obara chose the spear.',
      it: 'Il padre, che venne a prenderla quando era bambina. Gettò una lancia ai piedi di Obara e indicò la lancia, poi le lacrime della madre. Obara scelse la lancia.',
    },
  },
  obaJaime44: {
    character: 'jaime-lannister',
    type: { en: 'Lannister in Dorne', it: 'Lannister a Dorne' },
    summary: {
      en: 'Cersei’s brother. A ship’s captain tries to sell Obara the news that Jaime has been smuggled into Dorne, and the Sand Snakes kill the captain.',
      it: 'Il fratello di Cersei. Un capitano di nave cerca di vendere a Obara la notizia che Jaime è stato portato di nascosto a Dorne, e le Serpi delle Sabbie uccidono il capitano.',
    },
  },
  obaMyrcella44: {
    character: 'myrcella-baratheon',
    type: { en: 'Target', it: 'Bersaglio' },
    summary: {
      en: 'Cersei’s daughter, in Prince Doran’s keeping. Ellaria means to use Myrcella to start a war, before Jaime reaches the girl.',
      it: 'La figlia di Cersei, nelle mani del principe Doran. Ellaria vuole servirsi di Myrcella per scatenare una guerra, prima che Jaime arrivi alla ragazza.',
    },
  },
  obaDoran44: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the Prince of Dorne. Ellaria tells the Sand Snakes that Doran will weep for Oberyn and do nothing else.',
      it: 'Lo zio, il principe di Dorne. Ellaria dice alle Serpi delle Sabbie che Doran piangerà Oberyn e non farà altro.',
    },
  },
  obaJaime46: {
    character: 'jaime-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Cersei’s brother, who tries to take Myrcella from the Water Gardens. Obara drives Jaime off with a spear until Areo’s guards stop the fight.',
      it: 'Il fratello di Cersei, che cerca di portare via Myrcella dai Giardini dell’Acqua. Obara respinge Jaime con la lancia finché le guardie di Areo non fermano lo scontro.',
    },
  },
  obaMyrcella46: {
    character: 'myrcella-baratheon',
    type: { en: 'Target', it: 'Bersaglio' },
    summary: {
      en: 'Cersei’s daughter. Obara sends a sister to seize Myrcella, but Areo’s guards cut them off.',
      it: 'La figlia di Cersei. Obara manda una sorella a prendere Myrcella, ma le guardie di Areo sbarrano loro la strada.',
    },
  },
  obaEllaria46: {
    character: 'ellaria-sand',
    type: { en: 'Father’s paramour', it: 'Amante del padre' },
    summary: {
      en: 'Oberyn’s paramour, who sends the Sand Snakes to seize Myrcella for Oberyn’s sake. Areo’s guards take them all.',
      it: 'L’amante di Oberyn, che manda le Serpi delle Sabbie a prendere Myrcella in nome di Oberyn. Le guardie di Areo arrestano tutte loro.',
    },
  },
  obaAreo46: {
    character: 'areo-hotah',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'Prince Doran’s captain, whose guards surround the fight in the Water Gardens and take Obara prisoner.',
      it: 'Il capitano del principe Doran, le cui guardie circondano lo scontro nei Giardini dell’Acqua e fanno prigioniera Obara.',
    },
  },
  obaBronn46: {
    character: 'bronn',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Jaime’s companion, who fights two of the Sand Snakes in the Water Gardens and is taken with them.',
      it: 'Il compagno di Jaime, che nei Giardini dell’Acqua combatte contro due delle Serpi delle Sabbie e viene arrestato con loro.',
    },
  },
  obaBronn47: {
    character: 'bronn',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'Jaime’s companion, held in the cell next to the Sand Snakes. Bronn’s singing annoys Obara. One of the Sand Snakes poisoned Bronn’s arm in the fight, and trades him the antidote for a compliment.',
      it: 'Il compagno di Jaime, chiuso nella cella accanto alle Serpi delle Sabbie. Il canto di Bronn infastidisce Obara. Nello scontro una delle Serpi ha avvelenato il braccio a Bronn, e ora gli cede l’antidoto in cambio di un complimento.',
    },
  },
  obaDoran49: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, before whom Areo brings Obara and Ellaria in the courtyard. Ellaria swears Doran allegiance and is forgiven.',
      it: 'Lo zio, davanti al quale Areo porta Obara ed Ellaria nel cortile. Ellaria giura fedeltà a Doran e viene perdonata.',
    },
  },
  obaEllaria49: {
    character: 'ellaria-sand',
    type: { en: 'Father’s paramour', it: 'Amante del padre' },
    summary: {
      en: 'Oberyn’s paramour, who kneels before Doran and kisses the prince’s hand rather than die.',
      it: 'L’amante di Oberyn, che pur di non morire si inginocchia davanti a Doran e bacia la mano al principe.',
    },
  },
  obaAreo49: {
    character: 'areo-hotah',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'Prince Doran’s captain, who brings Obara from the cells before the prince.',
      it: 'Il capitano del principe Doran, che porta Obara dalle celle davanti al principe.',
    },
  },
  obaBronn49: {
    character: 'bronn',
    type: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
    summary: {
      en: 'Jaime’s companion, released from the cells while Obara tries to sleep.',
      it: 'Il compagno di Jaime, liberato dalle celle mentre Obara cerca di dormire.',
    },
  },
  // Obara Sand, the books: The Captain of Guards (228), her gate.
  obaDoran228: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the Prince of Dorne. Obara asks Doran for war, and half of Dorne’s army to burn Oldtown. Doran answers that Oberyn died in single combat, sends her to Sunspear to wait, then has her locked in the Spear Tower.',
      it: 'Lo zio, il principe di Dorne. Obara chiede a Doran la guerra e metà dell’esercito di Dorne per bruciare Vecchia Città. Doran risponde che Oberyn è morto in singolar tenzone, la manda ad aspettare a Lancia del Sole e poi la fa rinchiudere in una torre.',
    },
  },
  obaAreo228: {
    character: 'areo-hotah',
    type: { en: 'Captain of the guards', it: 'Capitano delle guardie' },
    summary: {
      en: 'Prince Doran’s captain, who bars Obara’s way at the Water Gardens. Obara is no match for Areo, and the prince calls her in before they fight.',
      it: 'Il capitano del principe Doran, che sbarra la strada a Obara nei Giardini dell’Acqua. Obara non è all’altezza di Areo, e il principe la fa entrare prima che si battano.',
    },
  },
  obaOberyn228: {
    character: 'oberyn-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, killed in King’s Landing. Obara demands justice for Oberyn.',
      it: 'Il padre, ucciso ad Approdo del Re. Obara pretende giustizia per Oberyn.',
    },
  },
  obaNymeria228: {
    character: 'nymeria-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Lady Nym, a half-sister. Obara would give Nym half of Dorne’s army to march up the Kingsroad. Both end in the Spear Tower.',
      it: 'Lady Nym, una sorellastra. Obara darebbe a Nym metà dell’esercito di Dorne per marciare lungo la strada del Re. Finiscono entrambe in una torre.',
    },
  },
  obaTyene228: {
    character: 'tyene-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'A half-sister, locked in the Spear Tower with Obara and Nym on Doran’s orders.',
      it: 'Una sorellastra, rinchiusa in una torre con Obara e Nym per ordine di Doran.',
    },
  },
  // Nymeria Sand, the books only: The Captain of Guards (228), her gate.
  nymDoran228: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, whom Nym meets on the road to Sunspear. Nym needs no army, only Tyene, to take four lives, and will not wait seventeen years for vengeance. Doran has Nym locked in the Spear Tower.',
      it: 'Lo zio, che Nym incontra sulla strada per Lancia del Sole. Non le serve un esercito, solo Tyene, per prendere quattro vite, e non aspetterà diciassette anni la vendetta. Doran la fa rinchiudere in una torre.',
    },
  },
  nymOberyn228: {
    character: 'oberyn-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, whose death Nym means to avenge herself.',
      it: 'Il padre, che Nym vuole vendicare di persona.',
    },
  },
  nymObara228: {
    character: 'obara-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Her elder half-sister. Nym scoffs at Obara’s call for war.',
      it: 'La sorellastra maggiore. Nym si fa beffe della guerra che chiede Obara.',
    },
  },
  nymTyene228: {
    character: 'tyene-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'A half-sister, the only help Nym says she needs. Both end in the Spear Tower.',
      it: 'Una sorellastra, l’unico aiuto che secondo Nym le serve. Finiscono entrambe in una torre.',
    },
  },
  nymCersei228: {
    character: 'cersei-lannister',
    type: { en: 'Target', it: 'Bersaglio' },
    summary: {
      en: 'The queen, one of the four lives Nym would take for Oberyn.',
      it: 'La regina, una delle quattro vite che Nym prenderebbe per Oberyn.',
    },
  },
  // Tyene Sand, the books only: The Captain of Guards (228), her gate.
  tyeDoran228: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle. Tyene urges Doran to wed Myrcella to his son and crown the princess, so that the Lannisters will bleed in Dorne’s passes. Doran answers that fear and caution differ, and has Tyene locked in the Spear Tower.',
      it: 'Lo zio. Tyene esorta Doran a dare Myrcella in sposa al figlio di Doran e a incoronare la principessa, perché i Lannister si dissanguino nei passi di Dorne. Doran risponde che paura e prudenza sono cose diverse, e fa rinchiudere Tyene in una torre.',
    },
  },
  tyeAreo228: {
    character: 'areo-hotah',
    type: { en: 'Captain of the guards', it: 'Capitano delle guardie' },
    summary: {
      en: 'Prince Doran’s captain. When Tyene reaches out to touch the prince, Areo brings the longaxe down on the floor and orders Tyene off the dais.',
      it: 'Il capitano del principe Doran. Quando Tyene allunga la mano verso il principe, Areo batte l’ascia sul pavimento e le ordina di scendere dal palco.',
    },
  },
  tyeOberyn228: {
    character: 'oberyn-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father. Tyene gives Doran an embroidery of Oberyn on a sand steed, so that the prince will not forget Oberyn.',
      it: 'Il padre. Tyene regala a Doran un ricamo che ritrae Oberyn su un destriero delle sabbie, perché il principe non dimentichi Oberyn.',
    },
  },
  tyeMyrcella228: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess to crown', it: 'Principessa da incoronare' },
    summary: {
      en: 'Cersei’s daughter, at Sunspear. Tyene would wed Myrcella to Doran’s son and crown Myrcella queen, as Dornish law allows.',
      it: 'La figlia di Cersei, a Lancia del Sole. Tyene darebbe Myrcella in sposa al figlio di Doran e farebbe di Myrcella una regina, come vuole la legge di Dorne.',
    },
  },
  tyeNymeria228: {
    character: 'nymeria-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Lady Nym, a half-sister, who tells Doran she needs only Tyene to take four lives. Both end in the Spear Tower.',
      it: 'Lady Nym, una sorellastra, che dice a Doran che per prendere quattro vite le basta Tyene. Finiscono entrambe in una torre.',
    },
  },
  // Arianne Martell, the books only: The Captain of Guards (228), her gate,
  // The Soiled Knight (239), The Queenmaker (247) and The Princess in the
  // Tower (266).
  ariDoran228: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, the Prince of Dorne, whom Arianne greets at the Old Palace on his return from the Water Gardens.',
      it: 'Il padre, il principe di Dorne, che Arianne accoglie nel Palazzo Vecchio al ritorno dai Giardini dell’Acqua.',
    },
  },
  ariTyene228: {
    character: 'tyene-sand',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'Her cousin, who waits for Doran in the throne room, as Arianne tells him. Doran has Tyene locked in the Spear Tower.',
      it: 'La cugina, che aspetta Doran nella sala del trono, come Arianne gli annuncia. Doran fa rinchiudere Tyene in una torre.',
    },
  },
  ariArys239: {
    character: 'arys-oakheart',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Myrcella’s Kingsguard knight, Arianne’s secret lover. Arianne talks Arys out of his doubts, and Arys swears to defend Myrcella’s right to rule and Arianne’s birthright.',
      it: 'Il cavaliere della Guardia reale di Myrcella, amante segreto di Arianne. Arianne vince i dubbi di Arys, che giura di difendere il diritto di Myrcella a regnare e quello di Arianne a ereditare.',
    },
  },
  ariDoran239: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Arianne’s father, who moves Myrcella to the Water Gardens to keep the princess from anyone who would crown her. Arianne believes Doran means her brother to rule Dorne instead.',
      it: 'Il padre, che trasferisce Myrcella ai Giardini dell’Acqua per tenere la principessa lontana da chi vorrebbe incoronarla. Arianne è convinta che Doran voglia lasciare Dorne al fratello di lei.',
    },
  },
  ariMyrcella239: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess to crown', it: 'Principessa da incoronare' },
    summary: {
      en: 'Cersei’s daughter. Under Dornish law the eldest child rules, so Arianne means to crown Myrcella before Tommen.',
      it: 'La figlia di Cersei. Per la legge di Dorne regna il primogenito, e Arianne vuole incoronare Myrcella al posto di Tommen.',
    },
  },
  ariTyene239: {
    character: 'tyene-sand',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'Her cousin, from whom Arianne keeps no secrets. Arianne says that Tyene and the others are locked away for wanting Myrcella crowned.',
      it: 'La cugina, con cui Arianne non ha segreti. Arianne dice che Tyene e le altre sono rinchiuse per aver voluto incoronare Myrcella.',
    },
  },
  ariAreo239: {
    character: 'areo-hotah',
    type: { en: 'Father’s captain', it: 'Capitano del padre' },
    summary: {
      en: 'Her father’s captain of guards. Arianne warns Arys that Areo will see that Myrcella does not leave the Water Gardens.',
      it: 'Il capitano delle guardie del padre. Arianne avverte Arys che Areo non lascerà uscire Myrcella dai Giardini dell’Acqua.',
    },
  },
  ariMyrcella247: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess to crown', it: 'Principessa da incoronare' },
    summary: {
      en: 'Cersei’s daughter, whom Arianne means to crown queen. Arys brings Myrcella to Shandystone. On the Greenblood the trap is sprung, and Myrcella is left bleeding.',
      it: 'La figlia di Cersei, che Arianne vuole incoronare regina. Arys porta Myrcella a Shandystone. Sul Sangue Verde scatta la trappola, e Myrcella resta a terra sanguinante.',
    },
  },
  ariArys247: {
    character: 'arys-oakheart',
    type: { en: 'Late lover', it: 'Defunto amante' },
    summary: {
      en: 'Her lover, who tells Arianne that Tywin is dead. When Areo springs the trap, Arys charges the barge to protect the two princesses, and Areo’s longaxe kills Arys.',
      it: 'L’amante, che dice ad Arianne che Tywin è morto. Quando Areo fa scattare la trappola, Arys carica la chiatta per difendere le due principesse, e l’ascia di Areo uccide Arys.',
    },
  },
  ariGerold247: {
    character: 'gerold-dayne',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'The Darkstar, whom Arianne does not fully trust. Gerold tells her that the plan will not go as she hopes, and that a war is started with steel. Gerold escapes the trap.',
      it: 'Stella Nera, di cui Arianne non si fida del tutto. Gerold le dice che il piano non andrà come spera, e che una guerra si comincia con l’acciaio. Gerold sfugge alla trappola.',
    },
  },
  ariAreo247: {
    character: 'areo-hotah',
    type: { en: 'Captor', it: 'Chi l’ha catturata' },
    summary: {
      en: 'Her father’s captain, waiting on the barge with crossbowmen. Areo takes Arianne and tells her that someone always tells.',
      it: 'Il capitano del padre, che aspetta sulla chiatta con i balestrieri. Areo cattura Arianne e le dice che qualcuno parla sempre.',
    },
  },
  ariDoran247: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, whose men wait for Arianne’s party on the Greenblood. Arianne begs to know how Doran learned of the plot.',
      it: 'Il padre, i cui uomini aspettano Arianne e i compagni sul Sangue Verde. Arianne vuole sapere come Doran abbia scoperto il piano.',
    },
  },
  ariDoran266: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who keeps Arianne in the Spear Tower for weeks before seeing her. Doran tells Arianne that Dorne will be hers, and that her brother has gone overseas to bring back vengeance, justice, fire and blood.',
      it: 'Il padre, che la tiene per settimane in una torre prima di riceverla. Doran le dice che Dorne passerà a lei, e che il fratello di lei è oltremare per riportare vendetta, giustizia, fuoco e sangue.',
    },
  },
  ariMyrcella266: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess to crown', it: 'Principessa da incoronare' },
    summary: {
      en: 'Cersei’s daughter, scarred on the face by Gerold Dayne’s blow on the Greenblood. Doran says the harm done to a ward of House Martell dishonours them all.',
      it: 'La figlia di Cersei, sfregiata in volto dal colpo di Gerold Dayne sul Sangue Verde. Doran dice che il danno fatto a una pupilla di Casa Martell disonora tutta la casata.',
    },
  },
  ariGerold266: {
    character: 'gerold-dayne',
    type: { en: 'Fugitive', it: 'Fuggitivo' },
    summary: {
      en: 'The Darkstar, who struck at Myrcella without cause and escaped Areo’s men. Doran’s men have not caught Gerold.',
      it: 'Stella Nera, che ha colpito Myrcella senza motivo ed è sfuggito agli uomini di Areo. Gli uomini di Doran non hanno ancora preso Gerold.',
    },
  },
  ariArys266: {
    character: 'arys-oakheart',
    type: { en: 'Late lover', it: 'Defunto amante' },
    summary: {
      en: 'Her lover, killed on the Greenblood. In the tower Arianne thinks of what she lost with Arys.',
      it: 'L’amante, ucciso sul Sangue Verde. Nella torre Arianne pensa a quello che ha perso con Arys.',
    },
  },
  ariBalon266: {
    character: 'balon-swann',
    type: { en: 'Kingsguard envoy', it: 'Inviato della Guardia reale' },
    summary: {
      en: 'A knight of the Kingsguard on the road to Sunspear. Doran’s bannermen are delaying Balon, but Balon will learn that Arys is dead and Myrcella maimed.',
      it: 'Un cavaliere della Guardia reale diretto a Lancia del Sole. I vessilliferi di Doran trattengono Balon, che però scoprirà che Arys è morto e Myrcella sfregiata.',
    },
  },
  // Gerold Dayne, the books only: The Queenmaker (247), his gate, and The
  // Princess in the Tower (266), which tells his blow.
  gerArianne247: {
    character: 'arianne-martell',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Prince Doran’s daughter, who brings Gerold into the plot to crown Myrcella. Gerold tells Arianne it will not go as Arianne plans: a war is started with steel.',
      it: 'La figlia del principe Doran, che coinvolge Gerold nel piano per incoronare Myrcella. Gerold dice ad Arianne che non andrà come spera: una guerra si comincia con l’acciaio.',
    },
  },
  gerMyrcella247: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess to crown', it: 'Principessa da incoronare' },
    summary: {
      en: 'Cersei’s daughter, whom Arianne means to crown. Meeting Gerold, Myrcella is reminded of Arthur Dayne, and that angers Gerold.',
      it: 'La figlia di Cersei, che Arianne vuole incoronare. Conoscendo Gerold, Myrcella pensa ad Arthur Dayne, e Gerold se ne irrita.',
    },
  },
  gerArys247: {
    character: 'arys-oakheart',
    type: { en: 'Late rival knight', it: 'Defunto cavaliere rivale' },
    summary: {
      en: 'Myrcella’s Kingsguard knight, who was wary of Gerold. Arys died on the Greenblood, charging Areo’s barge.',
      it: 'Il cavaliere della Guardia reale di Myrcella, che diffidava di Gerold. Arys è morto sul Sangue Verde caricando la chiatta di Areo.',
    },
  },
  gerAreo247: {
    character: 'areo-hotah',
    type: { en: 'Pursuer', it: 'Inseguitore' },
    summary: {
      en: 'Prince Doran’s captain, who springs the trap on the Greenblood and sends riders after the fleeing Gerold.',
      it: 'Il capitano del principe Doran, che fa scattare la trappola sul Sangue Verde e manda dei cavalieri dietro a Gerold in fuga.',
    },
  },
  gerMyrcella266: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess he struck', it: 'Principessa che ha colpito' },
    summary: {
      en: 'Cersei’s daughter. Gerold’s stroke on the Greenblood barely missed taking her head, and left a terrible scar on her face.',
      it: 'La figlia di Cersei. Il colpo di Gerold sul Sangue Verde le ha quasi staccato la testa e le ha lasciato una terribile cicatrice sul volto.',
    },
  },
  gerArianne266: {
    character: 'arianne-martell',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Prince Doran’s daughter, now held in the Spear Tower.',
      it: 'La figlia del principe Doran, ora rinchiusa in una torre.',
    },
  },
  gerAreo266: {
    character: 'areo-hotah',
    type: { en: 'Pursuer', it: 'Inseguitore' },
    summary: {
      en: 'Prince Doran’s captain, whose men have not caught Gerold.',
      it: 'Il capitano del principe Doran, i cui uomini non hanno catturato Gerold.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Wall (#1861), the records season 5 files: Jon's command, Stannis's household and the
 * march, Hardhome and the mutiny in the show (episodes 41-50); Sam's
 * voyage with Gilly and Aemon to Oldtown in the books (A Feast for Crows,
 * chapters 231-271). A show entry's chapter only orders it: the chapter its
 * episode adapts (41: 282, 42: 223, 43: 279, 44: 231, 45: 325, 47: 261,
 * 48: 341, 49: 321, 50: 341). A book entry's episode only orders it: the
 * episode that adapts its chapter (231: 42, 241: 43, 260: 48, 261: 47,
 * 271: 50; 252, which episode 42 also lists, is ordered
 * with 241 at 43). Jon's command,
 * Hardhome, Stannis's march, Shireen and the mutiny are A Dance with
 * Dragons' in the books, so no book card tells them.
 */
const wall = {
  olJon43: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander he serves, who sends Olly for his sword and beheads Janos Slynt in the yard.',
      it: 'Il Lord Comandante che serve, che manda Olly a prendere la spada e decapita Janos Slynt nel cortile.',
    },
  },
  olJanos43: {
    character: 'janos-slynt',
    type: { en: 'Condemned', it: 'Condannato' },
    summary: {
      en: 'The brother who refuses an order from Jon. Olly brings the sword to Jon, who beheads Janos.',
      it: 'Il confratello che rifiuta un ordine di Jon. Olly porta la spada a Jon, che decapita Janos.',
    },
  },
  olSam48: {
    character: 'samwell-tarly',
    type: { en: 'Jon’s friend', it: 'Amico di Jon' },
    summary: {
      en: 'Jon’s friend, who tells Olly that Jon knows what he is doing and always comes back.',
      it: 'L’amico di Jon, che rassicura Olly: Jon sa quello che fa e torna sempre.',
    },
  },
  olTormund48: {
    character: 'tormund',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The wildling who led the raid that killed Olly’s parents, and whom Jon has made an ally.',
      it: 'Il bruto che ha guidato il raid in cui sono morti i genitori di Olly, e che Jon ha reso un alleato.',
    },
  },
  olJon48: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander he serves, who has allied the Watch with the wildlings, to Olly’s dismay.',
      it: 'Il Lord Comandante che serve, che ha alleato i Guardiani con i bruti, con sgomento di Olly.',
    },
  },
  olJon50: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander he serves. Olly brings Jon out with word of Jon’s uncle, and is the last to stab him.',
      it: 'Il Lord Comandante che serve. Olly attira Jon fuori con una notizia sullo zio di Jon, ed è l’ultimo a pugnalarlo.',
    },
  },
  olAlliser50: {
    character: 'alliser-thorne',
    type: { en: 'Fellow mutineer', it: 'Complice' },
    summary: {
      en: 'The First Ranger, who stabs Jon first, for the Watch. Olly strikes after the others.',
      it: 'Il Primo Ranger, che pugnala Jon per primo, per i Guardiani. Olly colpisce dopo gli altri.',
    },
  },
  dnJon42: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The steward Sam puts forward at the choosing. On Aemon’s vote, Jon is chosen Lord Commander.',
      it: 'L’attendente che Sam propone alla scelta. Con il voto di Aemon, Jon viene eletto Lord Comandante.',
    },
  },
  dnAlliser42: {
    character: 'alliser-thorne',
    type: { en: 'Candidate', it: 'Candidato' },
    summary: {
      en: 'The knight Janos puts forward at the choosing, where a brother names Denys too.',
      it: 'Il cavaliere che Janos propone alla scelta, dove un confratello propone anche Denys.',
    },
  },
  dnAemon42: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who oversees the choosing and casts the deciding vote.',
      it: 'Il maestro che presiede la scelta e dà il voto decisivo.',
    },
  },
  xhSam252: {
    character: 'samwell-tarly',
    type: { en: 'Man he rescues', it: 'Uomo che salva' },
    summary: {
      en: 'A brother of the Night’s Watch, whom he pulls out of a canal in Braavos. Xhondo knows of the dragons Sam has been asking about.',
      it: 'Un confratello dei Guardiani della notte, che ripesca da un canale di Braavos. Xhondo conosce i draghi di cui Sam va chiedendo.',
    },
  },
  xhAemon261: {
    character: 'aemon',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'The old maester aboard the ship, given strength for a time by Xhondo’s tale of three dragons. Aemon dies at sea.',
      it: 'Il vecchio maestro a bordo della nave, a cui il racconto di Xhondo su tre draghi ridà forza per un po’. Aemon muore in mare.',
    },
  },
  xhGilly261: {
    character: 'gilly',
    type: { en: 'Passenger', it: 'Passeggera' },
    summary: {
      en: 'The wildling woman travelling south with Sam aboard the ship.',
      it: 'La bruta che viaggia verso sud con Sam a bordo della nave.',
    },
  },
  xhSam261: {
    character: 'samwell-tarly',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'The brother bound for the Citadel, who leads the prayers for Aemon aboard the ship.',
      it: 'Il confratello diretto alla Cittadella, che a bordo guida le preghiere per Aemon.',
    },
  },
  paAlleras271: {
    character: 'alleras',
    type: { en: 'Fellow student', it: 'Compagno di studi' },
    summary: {
      en: 'An acolyte who drank with Pate at an Oldtown inn the night before Pate died, splitting apples with arrows.',
      it: 'Un accolito che ha bevuto con Pate in una locanda di Vecchia Città la notte prima che Pate morisse, spaccando mele con le frecce.',
    },
  },
  mwSam271: {
    character: 'samwell-tarly',
    type: {
      en: 'Brother of the Night’s Watch',
      it: 'Confratello dei Guardiani della notte',
    },
    summary: {
      en: 'The brother from the Wall who brings Aemon’s word about Daenerys. Marwyn tells Sam to win his chain quickly and say nothing of dragons.',
      it: 'Il confratello venuto dalla Barriera con il messaggio di Aemon su Daenerys. Marwyn dice a Sam di guadagnarsi in fretta la catena e di non parlare di draghi.',
    },
  },
  mwAlleras271: {
    character: 'alleras',
    type: { en: 'Acolyte', it: 'Accolito' },
    summary: {
      en: 'The acolyte called the Sphinx, who brings Sam to Marwyn, and to whom Marwyn leaves Sam’s care.',
      it: 'L’accolito detto la Sfinge, che conduce Sam da Marwyn, e a cui Marwyn affida Sam.',
    },
  },
  mwAemon271: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester of the Wall, dead at sea. Marwyn says the archmaesters might have killed Aemon had he spoken his mind to them.',
      it: 'Il maestro della Barriera, morto in mare. Secondo Marwyn, gli arcimaestri avrebbero potuto uccidere Aemon se avesse detto loro ciò che pensava.',
    },
  },
  mwDaenerys271: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he seeks', it: 'Regina che cerca' },
    summary: {
      en: 'The young queen in Slaver’s Bay. Marwyn sets out to reach her before the other archmaesters do.',
      it: 'La giovane regina nella Baia degli Schiavisti. Marwyn parte per raggiungerla prima degli altri arcimaestri.',
    },
  },
  alrSam271: {
    character: 'samwell-tarly',
    type: {
      en: 'Brother of the Night’s Watch',
      it: 'Confratello dei Guardiani della notte',
    },
    summary: {
      en: 'The brother waiting at the Citadel, whose story Alleras hears. Alleras takes Sam to Marwyn, who leaves Sam in Alleras’s care.',
      it: 'Il confratello in attesa alla Cittadella, di cui Alleras ascolta la storia. Alleras porta Sam da Marwyn, che gli affida Sam.',
    },
  },
  alrMarwyn271: {
    character: 'marwyn',
    type: { en: 'Archmaester', it: 'Arcimaestro' },
    summary: {
      en: 'The archmaester he takes Sam to, who knew that Sam was coming.',
      it: 'L’arcimaestro da cui porta Sam, e che sapeva che Sam sarebbe arrivato.',
    },
  },
  alrPate271: {
    character: 'pate',
    type: { en: 'Fellow student', it: 'Compagno di studi' },
    summary: {
      en: 'A novice he drank with at an Oldtown inn, the night before Pate fell dead in an alley.',
      it: 'Un novizio con cui ha bevuto in una locanda di Vecchia Città, la notte prima che Pate cadesse morto in un vicolo.',
    },
  },
  dnAemon47: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who oversaw the choosing and cast the deciding vote. Aemon dies of old age at Castle Black.',
      it: 'Il maestro che ha presieduto la scelta e dato il voto decisivo. Aemon muore di vecchiaia a Castello Nero.',
    },
  },
  dnJon50: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The steward chosen Lord Commander on Aemon’s vote. At Castle Black Jon’s own brothers stab him and leave him in the snow.',
      it: 'L’attendente eletto Lord Comandante con il voto di Aemon. A Castello Nero i confratelli pugnalano Jon e lo lasciano nella neve.',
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

/**
 * The Riverlands and the Iron Islands (#1865). Season 5 has none of these
 * scenes, and the show tells the kingsmoot and Riverrun in season 6, so
 * every entry below is the books' and carries `source: 'chapter'` (#852).
 * A book entry is ordered by the season-6 episode whose "In the books" list
 * gives its chapter, or by the record's own show gate when that is later:
 * 55, "The Door", for The Iron Captain, The Drowned Man and The Reaver
 * (244, 245, 255; Euron's gate); 57, "The Broken Man", for Brienne V and
 * Jaime V (251, 259; Genna's, Emmon's and Daven's gate); 58, "No One", for
 * Jaime VI, Brienne VIII and Jaime VII (264, 268, 270). No episode lists
 * Brienne III or IV (240, 246), which take 57 with Brienne V, or Brienne
 * VII (263), which takes 58 with Brienne VIII. Facts from A Wiki of Ice and
 * Fire's Feast chapters 14, 18, 19, 20, 25, 29, 33, 37, 42 and 44.
 */
const riverlands = {
  // Hyle Hunt, the books: Brienne III (240), his gate, to Brienne VIII
  // (268), where Lady Stoneheart orders the three captives hanged. The
  // chapter ends with the nooses drawn up, so no card tells a fate.
  hylBrienne240: {
    character: 'brienne-of-tarth',
    type: {
      en: 'Woman he courted for a wager',
      it: 'Donna corteggiata per scommessa',
    },
    summary: {
      en: 'The woman Hyle and other young knights courted at Highgarden for a wager on her maidenhead. At the Maidenpool gate Hyle stops a fight between Brienne and the guards and takes her to Lord Randyll Tarly. When Hyle tries to apologize, Brienne sends Hyle away.',
      it: 'La donna che ad Alto Giardino Hyle e altri giovani cavalieri corteggiavano per una scommessa sulla verginità di Brienne. Alla porta di Maidenpool Hyle ferma uno scontro tra Brienne e le guardie e accompagna Brienne da lord Randyll Tarly. Quando Hyle prova a scusarsi, Brienne manda via Hyle.',
    },
  },
  hylBrienne246: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman he follows', it: 'Donna che segue' },
    summary: {
      en: 'The woman Lord Randyll Tarly sends Hyle after, in case Brienne finds Sansa. Hyle follows Brienne to the Whispers, and laughs from the ruined wall once Brienne has killed the three men waiting there.',
      it: 'La donna che lord Randyll Tarly manda Hyle a seguire, nel caso Brienne trovi Sansa. Hyle segue Brienne fino ai Sussurri, e ride dal muro in rovina dopo che Brienne ha ucciso i tre uomini appostati lì.',
    },
  },
  hylPodrick246: {
    character: 'podrick-payne',
    type: { en: 'Brienne’s squire', it: 'Scudiero di Brienne' },
    summary: {
      en: 'The boy who rides with Brienne, and who spots Hyle riding a long way behind them.',
      it: 'Il ragazzo che viaggia con Brienne, e che nota Hyle mentre li segue a grande distanza.',
    },
  },
  hylBrienne251: {
    character: 'brienne-of-tarth',
    type: { en: 'Travelling companion', it: 'Compagna di viaggio' },
    summary: {
      en: 'The woman Hyle rides with once he has left Lord Randyll Tarly’s service. Hyle brings a septon who knows the riverlands, and they set out together for the Saltpans.',
      it: 'La donna con cui Hyle viaggia dopo aver lasciato il servizio di lord Randyll Tarly. Hyle porta con sé un septon che conosce le Terre dei Fiumi, e partono insieme per Saltpans.',
    },
  },
  hylBrienne263: {
    character: 'brienne-of-tarth',
    type: { en: 'Travelling companion', it: 'Compagna di viaggio' },
    summary: {
      en: 'The woman Hyle rides with. At the Inn at the Crossroads Brienne kills Rorge, and Biter mauls her.',
      it: 'La donna con cui Hyle viaggia. Alla Locanda all’Incrocio Brienne uccide Rorge, e Mordente la aggredisce e la sfigura.',
    },
  },
  hylCatelyn268: {
    character: 'catelyn-stark',
    type: { en: 'Judge', it: 'Giudice' },
    summary: {
      en: 'Catelyn Stark, back from the grave as Lady Stoneheart, who leads the outlaws holding Hyle, Brienne and Podrick. Hyle begged for mercy, but Lady Stoneheart ordered all three hanged.',
      it: 'Catelyn Stark, tornata dalla tomba come Lady Stoneheart, a capo dei fuorilegge che tengono prigionieri Hyle, Brienne e Podrick. Hyle ha chiesto pietà, ma Lady Stoneheart ha ordinato di impiccarli tutti e tre.',
    },
  },
  hylBrienne268: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman taken with him', it: 'Donna presa con lui' },
    summary: {
      en: 'The woman brought with Hyle before Lady Stoneheart. Brienne would not choose between killing Jaime and the noose, and the nooses went round all three captives’ necks.',
      it: 'La donna portata insieme a Hyle davanti a Lady Stoneheart. Brienne ha rifiutato di scegliere tra uccidere Jaime e la forca, e i cappi si sono stretti al collo di tutti e tre i prigionieri.',
    },
  },
  hylPodrick268: {
    character: 'podrick-payne',
    type: { en: 'Fellow captive', it: 'Compagno di prigionia' },
    summary: {
      en: 'Brienne’s squire, taken with Hyle and Brienne. Podrick faced the noose without a word.',
      it: 'Lo scudiero di Brienne, prigioniero con Hyle e Brienne. Podrick ha affrontato il cappio senza una parola.',
    },
  },
  // Nimble Dick, the books: Brienne III (240), his gate, and Brienne IV
  // (246), where he dies. His page keeps the cards he dies with.
  nimBrienne240: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman who pays him', it: 'Donna che lo paga' },
    summary: {
      en: 'The woman who buys Nimble Dick drinks in a Maidenpool tavern to hear about a fool who sought passage across the narrow sea with two girls. For more gold, Nimble Dick agrees to take Brienne to the smugglers’ cove where Nimble Dick sent the fool.',
      it: 'La donna che in una taverna di Maidenpool offre da bere a Dick lo Svelto per sentire di un giullare che cercava un passaggio oltre il Mare Stretto con due ragazze. Per altro oro, Dick lo Svelto accetta di guidare Brienne alla baia dei contrabbandieri dove Dick lo Svelto ha mandato il giullare.',
    },
  },
  nimBrienne246: {
    character: 'brienne-of-tarth',
    type: { en: 'Woman he guided', it: 'Donna che ha guidato' },
    summary: {
      en: 'The woman Nimble Dick led to the ruins of the Whispers. There the fool turned out to be one of the Brave Companions, and killed Nimble Dick. Brienne had the grave dug and left two gold dragons on it.',
      it: 'La donna che Dick lo Svelto guidò fino alle rovine dei Sussurri. Lì il giullare si rivelò uno dei Bravi Camerati e uccise Dick lo Svelto. Brienne fece scavare la fossa e ci lasciò sopra due draghi d’oro.',
    },
  },
  nimPodrick246: {
    character: 'podrick-payne',
    type: { en: 'Brienne’s squire', it: 'Scudiero di Brienne' },
    summary: {
      en: 'The boy who rode with Brienne, and who caught Nimble Dick going through Brienne’s saddlebags.',
      it: 'Il ragazzo che viaggiava con Brienne, e che sorprese Dick lo Svelto a frugare nelle bisacce di Brienne.',
    },
  },
  // Euron Greyjoy, the books: The Iron Captain (244), his gate; The
  // Drowned Man (245), the kingsmoot; The Reaver (255).
  eurVictarion244: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'The younger brother who brings the Iron Fleet to Old Wyk and blockades Euron’s ship. When a fight nearly breaks out at the feast, Victarion orders Euron to leave.',
      it: 'Il fratello minore, che porta la Flotta di Ferro a Vecchia Wyk e blocca la nave di Euron. Quando alla festa sta per scoppiare una rissa, Victarion ordina a Euron di andarsene.',
    },
  },
  eurAeron244: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'The younger brother, a priest, who called the kingsmoot. Aeron tells Euron that no godless man may rule the ironborn, and leaves the hall cowed by Euron.',
      it: 'Il fratello minore, un sacerdote, che ha indetto l’acclamazione di re. Aeron dice a Euron che nessun uomo senza dio può regnare sugli uomini di ferro, e lascia la sala intimidito da Euron.',
    },
  },
  eurAsha244: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, who accuses Euron of her father’s death. Euron denies it.',
      it: 'La figlia di Balon, che accusa Euron della morte del padre di lei. Euron nega.',
    },
  },
  eurBalon244: {
    character: 'balon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'The elder brother, the king who sent Euron into exile. Balon is dead, and Asha blames Euron for it.',
      it: 'Il fratello maggiore, il re che aveva mandato Euron in esilio. Balon è morto, e Asha ne dà la colpa a Euron.',
    },
  },
  eurAsha245: {
    character: 'asha-greyjoy',
    type: { en: 'Rival claimant', it: 'Pretendente rivale' },
    summary: {
      en: 'Balon’s daughter, who claims the throne at the kingsmoot and wins loud support with an offer of peace. Euron answers her with a dragon horn and the promise of the Seven Kingdoms, and the captains choose Euron.',
      it: 'La figlia di Balon, che all’acclamazione di re reclama il trono e raccoglie molti consensi offrendo la pace. Euron le risponde con un corno di drago e la promessa dei Sette Regni, e i capitani scelgono Euron.',
    },
  },
  eurVictarion245: {
    character: 'victarion-greyjoy',
    type: { en: 'Rival claimant', it: 'Pretendente rivale' },
    summary: {
      en: 'The younger brother, a claimant at the kingsmoot with Aeron’s blessing. The captains’ shouts for Victarion turn to Euron.',
      it: 'Il fratello minore, pretendente all’acclamazione di re con la benedizione di Aeron. Le grida dei capitani per Victarion passano a Euron.',
    },
  },
  eurAeron245: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'The younger brother, a priest, who leads the kingsmoot hoping for Victarion. The captains make Euron king.',
      it: 'Il fratello minore, un sacerdote, che guida l’acclamazione di re sperando in Victarion. I capitani acclamano re Euron.',
    },
  },
  eurVictarion255: {
    character: 'victarion-greyjoy',
    type: { en: 'Lord Captain', it: 'Lord Capitano' },
    summary: {
      en: 'The younger brother, whose command wins the Shield Islands while the ironborn cheer Euron. Euron sends Victarion with the Iron Fleet to Slaver’s Bay to bring Daenerys back as Euron’s bride, and promises Victarion the throne of the Iron Islands in return.',
      it: 'Il fratello minore, che con il proprio comando conquista le Isole Scudo mentre gli uomini di ferro acclamano Euron. Euron manda Victarion con la Flotta di Ferro nella Baia degli Schiavisti a riportare Daenerys come sposa di Euron, e in cambio promette a Victarion il trono delle Isole di Ferro.',
    },
  },
  eurDaenerys255: {
    character: 'daenerys-targaryen',
    type: { en: 'Bride he wants', it: 'Sposa che vuole' },
    summary: {
      en: 'The dragon queen across the narrow sea, whom Euron means to marry so as to take the Iron Throne. Euron sends Victarion to bring Daenerys back.',
      it: 'La regina dei draghi oltre il Mare Stretto, che Euron vuole sposare per prendersi il Trono di Spade. Euron manda Victarion a riportare Daenerys.',
    },
  },
  eurAsha255: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, who has fled the Iron Islands with those loyal to her.',
      it: 'La figlia di Balon, fuggita dalle Isole di Ferro con chi le è rimasto fedele.',
    },
  },
  eurAeron255: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'The younger brother, a priest, who led the kingsmoot hoping for Victarion. After the captains made Euron king, Aeron vowed to find a way to bring Euron down.',
      it: 'Il fratello minore, un sacerdote, che ha guidato l’acclamazione di re sperando in Victarion. Dopo che i capitani hanno acclamato re Euron, Aeron ha giurato di trovare un modo per far cadere Euron.',
    },
  },
  // Genna Lannister, the books: Jaime V (259), her gate.
  genJaime259: {
    character: 'jaime-lannister',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Her nephew, who tells her that her son Cleos died bravely, which is a lie. Genna advises Jaime to behead Edmure rather than parley with Brynden, and tells Jaime that Tyrion, not Jaime, is Tywin’s son.',
      it: 'Il nipote, che le racconta che il figlio di lei, Cleos, è morto da valoroso: una bugia. Genna consiglia a Jaime di decapitare Edmure invece di trattare con Brynden, e dice a Jaime che il figlio di Tywin è Tyrion, non Jaime.',
    },
  },
  genEmmon259: {
    character: 'emmon-frey',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, who complains that a siege will damage Riverrun, now granted to Emmon. Genna sends Emmon away to speak with Jaime alone.',
      it: 'Il marito, che si lamenta perché l’assedio danneggerà Delta delle Acque, ora concessa a Emmon. Genna manda via Emmon per parlare da sola con Jaime.',
    },
  },
  genTywin259: {
    character: 'tywin-lannister',
    type: { en: 'Late brother', it: 'Fratello defunto' },
    summary: {
      en: 'Her eldest brother, now dead. As a boy of ten, Tywin objected to their father’s choice to wed her, at seven, to Emmon; for that alone Genna loved Tywin.',
      it: 'Il fratello maggiore, ora morto. A dieci anni Tywin si oppose alla decisione del padre di dare lei, che ne aveva sette, in sposa a Emmon; per questo solo Genna amava Tywin.',
    },
  },
  genCersei259: {
    character: 'cersei-lannister',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'The queen, Genna’s niece. Genna calls the arming of the Faith idiotic, and scorns the queen’s choice of councillors and the queen’s refusal of Kevan as Hand.',
      it: 'La regina, nipote di Genna. Genna giudica idiota aver riarmato la Fede, e disprezza i consiglieri scelti dalla regina e il rifiuto della regina di nominare Primo Cavaliere Kevan.',
    },
  },
  // Emmon Frey, the books: Jaime V (259), his gate, and Jaime VII (270),
  // where Riverrun is yielded to him.
  emmJaime259: {
    character: 'jaime-lannister',
    type: { en: 'Wife’s nephew', it: 'Nipote della moglie' },
    summary: {
      en: 'Genna’s nephew. When Emmon complains that a siege will damage Riverrun, Jaime reminds Emmon that Petyr Baelish is Lord Paramount of the Trident, so Riverrun’s lord answers to Petyr.',
      it: 'Il nipote di Genna. Quando Emmon si lamenta perché l’assedio danneggerà Delta delle Acque, Jaime ricorda a Emmon che il lord supremo del Tridente è Petyr Baelish, e che il lord di Delta delle Acque risponde a Petyr.',
    },
  },
  emmGenna259: {
    character: 'genna-lannister',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who sends Emmon away so that Genna can speak with Jaime alone.',
      it: 'La moglie, che manda via Emmon per parlare da sola con Jaime.',
    },
  },
  emmPetyr259: {
    character: 'petyr-baelish',
    type: { en: 'Overlord', it: 'Signore supremo' },
    summary: {
      en: 'The Lord Paramount of the Trident. Emmon is outraged to learn that, as Lord of Riverrun, Emmon will be Petyr’s vassal.',
      it: 'Il lord supremo del Tridente. Emmon scopre con rabbia che, come lord di Delta delle Acque, Emmon sarà vassallo di Petyr.',
    },
  },
  emmJaime270: {
    character: 'jaime-lannister',
    type: { en: 'Wife’s nephew', it: 'Nipote della moglie' },
    summary: {
      en: 'Genna’s nephew, who took Riverrun for Emmon without a battle. Emmon demanded Edmure’s head, and Jaime refused.',
      it: 'Il nipote di Genna, che ha preso Delta delle Acque per Emmon senza combattere. Emmon ha preteso la testa di Edmure, e Jaime ha rifiutato.',
    },
  },
  emmEdmure270: {
    character: 'edmure-tully',
    type: { en: 'Former lord of Riverrun', it: 'Ex lord di Delta delle Acque' },
    summary: {
      en: 'Lord Hoster’s son, who helped Brynden escape when Riverrun was yielded. Emmon demanded Edmure’s head, but Jaime sent Edmure west to Casterly Rock as a prisoner.',
      it: 'Il figlio di lord Hoster, che alla resa di Delta delle Acque ha aiutato Brynden a fuggire. Emmon ha preteso la testa di Edmure, ma Jaime ha mandato Edmure prigioniero a Castel Granito.',
    },
  },
  // Daven Lannister, the books: Jaime V (259), his gate, and Jaime VII
  // (270), when the siege is over.
  davJaime259: {
    character: 'jaime-lannister',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, the Lord Commander of the Kingsguard, sent to end the siege. Daven complains to Jaime about the Freys, and spits on learning that Vargo Hoat took Jaime’s hand.',
      it: 'Il cugino, Lord Comandante della Guardia reale, mandato a porre fine all’assedio. Daven si lamenta dei Frey con Jaime, e sputa quando scopre che a tagliare la mano di Jaime è stato Vargo Hoat.',
    },
  },
  davRyman259: {
    character: 'ryman-frey',
    type: { en: 'Troublesome ally', it: 'Alleato molesto' },
    summary: {
      en: 'The Frey knight who ties a noose round Edmure’s neck every morning, threatening to hang Edmure unless Riverrun yields. Brynden saw long ago that the threat is empty.',
      it: 'Il cavaliere Frey che ogni mattina mette un cappio al collo di Edmure, minacciando di impiccare Edmure se Delta delle Acque non si arrende. Brynden ha capito da tempo che la minaccia è vuota.',
    },
  },
  davRyman264: {
    character: 'ryman-frey',
    type: { en: 'Former ally', it: 'Ex alleato' },
    summary: {
      en: 'The Frey knight who tied a noose round Edmure’s neck every morning, threatening to hang Edmure unless Riverrun yielded, until Jaime sent Ryman back to the Twins.',
      it: 'Il cavaliere Frey che ogni mattina metteva un cappio al collo di Edmure, minacciando di impiccare Edmure se Delta delle Acque non si arrendeva, finché Jaime non ha rimandato Ryman alle Torri Gemelle.',
    },
  },
  davEdmure264: {
    character: 'edmure-tully',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Lord Hoster’s son, held in the Frey camp until Jaime had the noose cut from Edmure’s neck. Daven told Jaime that Roslin is with child, and fond of Edmure.',
      it: 'Il figlio di lord Hoster, prigioniero nel campo dei Frey finché Jaime non ha fatto togliere il cappio dal collo di Edmure. Daven ha raccontato a Jaime che Roslin aspetta un figlio e si è affezionata a Edmure.',
    },
  },
  davEmmon259: {
    character: 'emmon-frey',
    type: { en: 'Riverrun’s new lord', it: 'Nuovo lord di Delta delle Acque' },
    summary: {
      en: 'Lord Walder’s son, granted Riverrun, who tries Daven’s patience by complaining that a siege would ruin the castle.',
      it: 'Il figlio di lord Walder a cui è stata concessa Delta delle Acque, che mette alla prova la pazienza di Daven lamentandosi perché un assedio rovinerebbe il castello.',
    },
  },
  davBrynden259: {
    character: 'brynden-tully',
    type: { en: 'Besieged knight', it: 'Cavaliere assediato' },
    summary: {
      en: 'Edmure’s uncle, who holds Riverrun against the siege.',
      it: 'Lo zio di Edmure, che difende Delta delle Acque dall’assedio.',
    },
  },
  davEdmure259: {
    character: 'edmure-tully',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Lord Hoster’s son, a prisoner in the Frey camp. Daven tells Jaime that Roslin is with child, and fond of Edmure.',
      it: 'Il figlio di lord Hoster, prigioniero nel campo dei Frey. Daven racconta a Jaime che Roslin aspetta un figlio e si è affezionata a Edmure.',
    },
  },
  davJaime270: {
    character: 'jaime-lannister',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, the Lord Commander, who took Riverrun without a battle.',
      it: 'Il cugino, Lord Comandante, che ha preso Delta delle Acque senza combattere.',
    },
  },
  davBrynden270: {
    character: 'brynden-tully',
    type: { en: 'Escaped knight', it: 'Cavaliere fuggito' },
    summary: {
      en: 'Edmure’s uncle, who held Riverrun. Brynden escaped when Edmure yielded the castle, and has not been found.',
      it: 'Lo zio di Edmure, che difendeva Delta delle Acque. Brynden è fuggito quando Edmure ha ceduto il castello, e non è stato ritrovato.',
    },
  },
  davEdmure270: {
    character: 'edmure-tully',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Lord Hoster’s son, who yielded Riverrun and helped Brynden escape. Jaime sent Edmure west as a prisoner.',
      it: 'Il figlio di lord Hoster, che ha ceduto Delta delle Acque e ha aiutato Brynden a fuggire. Jaime ha mandato Edmure prigioniero a ovest.',
    },
  },
  davEmmon270: {
    character: 'emmon-frey',
    type: { en: 'Lord of Riverrun', it: 'Lord di Delta delle Acque' },
    summary: {
      en: 'Lord Walder’s son, now Lord of Riverrun in fact as well as in name.',
      it: 'Il figlio di lord Walder, ora lord di Delta delle Acque di fatto e non solo di nome.',
    },
  },
  davRyman270: {
    character: 'ryman-frey',
    type: { en: 'Late ally', it: 'Alleato defunto' },
    summary: {
      en: 'The Frey knight Jaime sent back to the Twins. Ryman has since been hanged near Fairmarket by Lady Stoneheart’s outlaws.',
      it: 'Il cavaliere Frey che Jaime ha rimandato alle Torri Gemelle. Nel frattempo Ryman è stato impiccato vicino a Fairmarket dai fuorilegge di Lady Stoneheart.',
    },
  },
  hylPodrick251: {
    character: 'podrick-payne',
    type: { en: 'Brienne’s squire', it: 'Scudiero di Brienne' },
    summary: {
      en: 'The boy who rides with Brienne and Hyle. Podrick was the one who spotted Hyle on their trail.',
      it: 'Il ragazzo che viaggia con Brienne e Hyle. È stato Podrick a notare Hyle sulle loro tracce.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Meereen (#1863): Hizdahr zo Loraq, the record season 5 files for the
 * group. His show gate is "Sons of the Harpy" (44); his book gate, Daenerys
 * I of A Dance with Dragons (274), is past the stage (#852), and A Feast for
 * Crows tells nothing of him. Every entry is the show's (`source:
 * 'episode'`), ordered by the chapter of A Dance with Dragons its episode
 * adapts (the Game of Thrones Wiki's "In the books" lists): 283 (Daenerys
 * II) for 44, 295 (Daenerys IV) for 45, 315 (Daenerys VII) for 47 and 324
 * (Daenerys IX) for 49, where the Sons of the Harpy kill him. He keeps the
 * cards he dies with; the books' Hizdahr lives.
 */
const meereen = {
  hizDaenerys44: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who rules Meereen. On the first day of the fighting season he asks her once more to reopen the pits, saying they would bring the city together. She refuses.',
      it: 'La regina che governa Meereen. Nel primo giorno della stagione dei combattimenti le chiede ancora una volta di riaprire le fosse, che secondo lui riunirebbero la città. Lei rifiuta.',
    },
  },
  hizDaenerys45: {
    character: 'daenerys-targaryen',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'The queen. She has him and the heads of the other great families taken to her dragons, which burn and devour one of the men. Then, in Hizdahr’s cell, she tells Hizdahr she will reopen the pits for free men, and marry him.',
      it: 'La regina. Fa portare Hizdahr e i capi delle altre grandi famiglie davanti ai suoi draghi, che bruciano e divorano uno degli uomini. Poi, nella cella di Hizdahr, gli dice che riaprirà le fosse agli uomini liberi e che lo sposerà.',
    },
  },
  hizBarristan45: {
    character: 'barristan-selmy',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'The queen’s old knight, killed by the Sons of the Harpy. Hizdahr offers his condolences over the body.',
      it: 'Il vecchio cavaliere della regina, ucciso dai Figli dell’Arpia. Hizdahr porge le sue condoglianze davanti al corpo.',
    },
  },
  hizRhaegal45: {
    character: 'rhaegal',
    type: { en: 'Dragon', it: 'Drago' },
    summary: {
      en: 'One of the queen’s dragons, chained under the pyramid. Before Hizdahr and the other nobles, Rhaegal sets one of the men alight, and the dragons devour the man.',
      it: 'Uno dei draghi della regina, incatenato sotto la piramide. Davanti a Hizdahr e agli altri nobili, Rhaegal dà fuoco a uno degli uomini, e i draghi divorano l’uomo.',
    },
  },
  hizBarristan49: {
    character: 'barristan-selmy',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'The queen’s old knight, killed by the Sons of the Harpy. Hizdahr offered his condolences over the body.',
      it: 'Il vecchio cavaliere della regina, ucciso dai Figli dell’Arpia. Hizdahr aveva porto le sue condoglianze davanti al corpo.',
    },
  },
  hizRhaegal49: {
    character: 'rhaegal',
    type: { en: 'Dragon', it: 'Drago' },
    summary: {
      en: 'One of the queen’s dragons, chained under the pyramid. Before Hizdahr and the other nobles, Rhaegal set one of the men alight, and the dragons devoured the man.',
      it: 'Uno dei draghi della regina, incatenato sotto la piramide. Davanti a Hizdahr e agli altri nobili, Rhaegal aveva dato fuoco a uno degli uomini, e i draghi avevano divorato l’uomo.',
    },
  },
  hizDaenerys47: {
    character: 'daenerys-targaryen',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'The queen he is to marry. He persuades her to visit the lesser pits, where the fighters for the great pit are tested.',
      it: 'La regina che sposerà. La convince a visitare le fosse minori, dove si mettono alla prova i combattenti per la grande fossa.',
    },
  },
  hizDaenerys49: {
    character: 'daenerys-targaryen',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'The queen he was to marry. He came late to the great pit and had her start the games with a clap. There the Sons of the Harpy killed him.',
      it: 'La regina che doveva sposare. È arrivato in ritardo alla grande fossa e le ha fatto dare inizio ai giochi con un battito di mani. Lì i Figli dell’Arpia lo hanno ucciso.',
    },
  },
  hizDaario49: {
    character: 'daario-naharis',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The queen’s sellsword captain and lover, who needled Hizdahr through the first fight at the great pit.',
      it: 'Il capitano mercenario e amante della regina, che ha punzecchiato Hizdahr per tutto il primo scontro nella grande fossa.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, King's Landing (#1963): the stage-6 snapshots of the High
 * Sparrow, Harys Swyft, Osney Kettleblack, Falyse Stokeworth, Orton
 * Merryweather and the Blue Bard, ordered as `season-6.relationships.ts`
 * explains. Facts from the Game of Thrones Wiki's season-6 episode pages and
 * A Wiki of Ice and Fire's Dance chapters 54 and 65 and epilogue.
 */
const kingsLanding6 = {
  // The High Sparrow, the show: "The Red Woman" (51) to "The Winds of
  // Winter" (60), where he dies and keeps the cards he died with; the
  // books: Cersei I (326) and Cersei II (337).
  hsMargaery51: {
    character: 'margaery-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The young queen in his cells. He visits her: she must confess before she may see Loras, and he tells her she is on the right path.',
      it: 'La giovane regina nelle sue celle. Va a trovarla: Margaery deve confessare prima di vedere Loras, e lui le dice che è sulla buona strada.',
    },
  },
  hsUnella51: {
    character: 'unella',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'A septa of the Faith, who reads to Margaery of sin. He stops Unella when she moves to strike the queen, and says the septa at times takes her devotion too far.',
      it: 'Una septa della Fede, che legge a Margaery passi sul peccato. Lui ferma Unella quando fa per colpire la regina, e dice che a volte la septa esagera con la devozione.',
    },
  },
  hsCersei51: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The king’s mother, who confessed to lying with Lancel and denied the rest. After her walk of atonement she awaits her trial in the Red Keep.',
      it: 'La madre del re, che ha confessato di essere andata a letto con Lancel e ha negato il resto. Dopo la camminata dell’espiazione attende il processo nella Fortezza Rossa.',
    },
  },
  hsJaime52: {
    character: 'jaime-lannister',
    type: { en: 'Kingslayer', it: 'Sterminatore di Re' },
    summary: {
      en: 'The Lord Commander, who threatens him over Myrcella’s body in the Great Sept. The High Sparrow does not fear death: the sparrows are many, and together they could overthrow an empire.',
      it: 'Il Lord Comandante, che lo minaccia davanti al corpo di Myrcella nel Grande Tempio di Baelor. L’Alto Passero non teme la morte: i passeri sono tanti, e insieme potrebbero rovesciare un impero.',
    },
  },
  hsTommen53: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The young king, who comes in anger to ask that Cersei may visit Myrcella’s tomb. The High Sparrow refuses, speaks to him of the Mother’s love, and sends him away uncertain.',
      it: 'Il giovane re, che viene arrabbiato a chiedere che Cersei possa visitare la tomba di Myrcella. L’Alto Passero rifiuta, gli parla dell’amore della Madre e lo rimanda indietro pieno di dubbi.',
    },
  },
  hsMargaery54: {
    character: 'margaery-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The young queen. He tells her how he left a life of drink and lust to serve the poor, and lets her visit Loras.',
      it: 'La giovane regina. Le racconta come abbia lasciato una vita di vino e lussuria per servire i poveri, e le permette di andare da Loras.',
    },
  },
  hsLoras54: {
    character: 'loras-tyrell',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'The Knight of Flowers, broken in his cell as he awaits his trial.',
      it: 'Il Cavaliere di Fiori, distrutto nella sua cella in attesa del processo.',
    },
  },
  hsTommen56: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The young king, who visits Margaery in her cell and comes to agree with her about the High Sparrow. On the steps of the Great Sept Tommen announces that the Crown and the Faith are allies.',
      it: 'Il giovane re, che va a trovare Margaery in cella e finisce per darle ragione sull’Alto Passero. Sui gradini del Grande Tempio di Baelor Tommen annuncia l’alleanza tra la Corona e la Fede.',
    },
  },
  // Tommen dies in "The Winds of Winter" (60) (#2717).
  hsTommen60: {
    character: 'tommen-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Tommen, then the young king, who visits Margaery in her cell and comes to agree with her about the High Sparrow. On the steps of the Great Sept Tommen announces that the Crown and the Faith are allies.',
      it: 'Tommen, allora giovane re, che va a trovare Margaery in cella e finisce per darle ragione sull’Alto Passero. Sui gradini del Grande Tempio di Baelor Tommen annuncia l’alleanza tra la Corona e la Fede.',
    },
  },
  hsMargaery56: {
    character: 'margaery-tyrell',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The young queen, who has brought the king to the Faith. The High Sparrow calls off her walk of atonement.',
      it: 'La giovane regina, che ha portato il re alla Fede. L’Alto Passero annulla la camminata dell’espiazione di Margaery.',
    },
  },
  // Tommen dismisses Jaime from the Kingsguard in "Blood of My Blood" (56) (#2718).
  hsJaime56: {
    character: 'jaime-lannister',
    type: { en: 'Kingslayer', it: 'Sterminatore di Re' },
    summary: {
      en: 'Jaime, then Lord Commander, who comes with the Tyrell army to free Margaery and Loras. The High Sparrow faces him down, and the king strips Jaime of his white cloak.',
      it: 'Jaime, allora Lord Comandante, che arriva con l’esercito Tyrell per liberare Margaery e Loras. L’Alto Passero gli tiene testa, e il re toglie a Jaime il mantello bianco.',
    },
  },
  hsLoras60: {
    character: 'loras-tyrell',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The Knight of Flowers, who confesses at his trial and gives up his name and Highgarden to serve the Faith. The sparrows carve the star into his brow.',
      it: 'Il Cavaliere di Fiori, che al processo confessa e rinuncia al proprio nome e ad Alto Giardino per servire la Fede. I passeri gli incidono la stella sulla fronte.',
    },
  },
  // Margaery dies in "The Winds of Winter" (60) (#2718).
  hsMargaery60: {
    character: 'margaery-tyrell',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Margaery, then the young queen, who warns him that Cersei’s absence is a trap. He does not listen, and the wildfire beneath the Great Sept burns them all.',
      it: 'Margaery, allora giovane regina, che lo avverte che l’assenza di Cersei è una trappola. L’Alto Passero non le dà ascolto, e l’altofuoco sotto il Grande Tempio di Baelor li brucia tutti.',
    },
  },
  // Cersei is crowned in "The Winds of Winter" (60) (#2718).
  hsCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Accused', it: 'Accusata' },
    summary: {
      en: 'Cersei, then the king’s mother, who does not come to her trial.',
      it: 'Cersei, allora madre del re, che non si presenta al processo.',
    },
  },
  hsLancel60: {
    character: 'lancel-lannister',
    type: { en: 'Follower', it: 'Seguace' },
    summary: {
      en: 'A brother of the Faith Militant, whom he sends to fetch Cersei. Lancel never comes back from the tunnels under the sept.',
      it: 'Un confratello del Credo Militante, che manda a prendere Cersei. Lancel non torna più dai cunicoli sotto il tempio.',
    },
  },
  hsCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The queen mother, no longer regent. She confesses to him that she bedded Lancel and the Kettleblacks, and denies the rest. He will still have her tried, before the Faith or by combat.',
      it: 'La regina madre, non più reggente. Gli confessa di essere andata a letto con Lancel e con i Kettleblack, e nega il resto. Lui vuole comunque processarla, davanti alla Fede o con un processo per combattimento.',
    },
  },
  hsMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Accused', it: 'Accusata' },
    summary: {
      en: 'The young queen, whom he will still try, though he admits that the case against her is weak.',
      it: 'La giovane regina, che processerà comunque, pur ammettendo che le accuse contro di lei sono deboli.',
    },
  },
  hsUnella326: {
    character: 'unella',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'A septa who keeps Cersei in her cell. He has Unella stay to record Cersei’s confession.',
      it: 'Una septa che sorveglia Cersei in cella. Lui fa restare Unella per mettere per iscritto la confessione di Cersei.',
    },
  },
  hsCersei337: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The queen mother, who confessed some of her sins to him. As penance she walks naked from the Great Sept to the Red Keep, where she awaits her trial.',
      it: 'La regina madre, che gli ha confessato alcuni peccati. Per penitenza va nuda dal Grande Tempio di Baelor alla Fortezza Rossa, dove attende il processo.',
    },
  },
  // Harys, books only: Cersei I (326) and the epilogue (344).
  harKevan326: {
    character: 'kevan-lannister',
    type: { en: 'Son-in-law', it: 'Genero' },
    summary: {
      en: 'Cersei’s uncle and Harys’s son-in-law, now Lord Regent.',
      it: 'Lo zio di Cersei e genero di Harys, ora lord reggente.',
    },
  },
  harCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, no longer regent, who counts Harys among those who betrayed her. She confesses some of her sins to the High Septon and awaits trial for the rest.',
      it: 'La regina madre, non più reggente, che annovera Harys tra chi l’ha tradita. Confessa all’Alto Septon alcuni peccati e attende il processo per gli altri.',
    },
  },
  harMace326: {
    character: 'mace-tyrell',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'Lord Tyrell, now Hand of the King.',
      it: 'Lord Tyrell, ora Primo Cavaliere del re.',
    },
  },
  harPycelle326: {
    character: 'pycelle',
    type: { en: 'Grand Maester', it: 'Gran Maestro' },
    summary: {
      en: 'The Grand Maester, whom Cersei counts, with Harys, among those who betrayed her.',
      it: 'Il Gran Maestro, che Cersei annovera, insieme a Harys, tra chi l’ha tradita.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  harKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Son-in-law', it: 'Genero' },
    summary: {
      en: 'His son-in-law Kevan, then Lord Regent, who suggests Harys go to the Iron Bank in Braavos in person. That night Varys kills Kevan.',
      it: 'Il genero Kevan, allora lord reggente, che suggerisce a Harys di andare di persona alla Banca di Ferro di Braavos. Quella notte Varys uccide Kevan.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  harPycelle344: {
    character: 'pycelle',
    type: { en: 'Late Grand Maester', it: 'Defunto Gran Maestro' },
    summary: {
      en: 'Pycelle, then Grand Maester, whose plan to buy off the Golden Company Harys rejects: the treasury is nearly empty. That night Kevan finds Pycelle dead.',
      it: 'Pycelle, allora Gran Maestro, di cui Harys respinge l’idea di comprare la Compagnia Dorata: il tesoro è quasi vuoto. Quella notte Kevan trova Pycelle morto.',
    },
  },
  // Osney, books only: Cersei I (326).
  osnCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen he named', it: 'Regina che ha accusato' },
    summary: {
      en: 'The queen mother, no longer regent. She confesses to the High Septon that she bedded Lancel and the Kettleblacks, but denies having the old High Septon killed.',
      it: 'La regina madre, non più reggente. Confessa all’Alto Septon di essere andata a letto con Lancel e con i Kettleblack, ma nega di aver fatto uccidere il vecchio Alto Septon.',
    },
  },
  osnMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Queen he accused', it: 'Regina che ha accusato' },
    summary: {
      en: 'Tommen’s young queen, whom Osney accused. The High Septon now admits that the case against her is weak.',
      it: 'La giovane regina di Tommen, che Osney ha accusato. L’Alto Septon ora ammette che le accuse contro di lei sono deboli.',
    },
  },
  // Falyse, Orton and the Blue Bard, books only: Cersei I (326), where
  // Cersei is no longer regent and Margaery leaves the Great Sept.
  falCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother who handed Falyse to Qyburn, no longer regent. She confesses some of her sins to the High Septon and awaits trial for the rest.',
      it: 'La regina madre che ha consegnato Falyse a Qyburn, non più reggente. Confessa all’Alto Septon alcuni peccati e attende il processo per gli altri.',
    },
  },
  ortCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen he served', it: 'Regina che serviva' },
    summary: {
      en: 'The queen mother, whose court Orton fled when the Faith took her. No longer regent, Cersei confesses some of her sins to the High Septon and awaits trial for the rest.',
      it: 'La regina madre, dalla cui corte Orton è fuggito quando la Fede l’ha arrestata. Non più reggente, Cersei confessa all’Alto Septon alcuni peccati e attende il processo per gli altri.',
    },
  },
  ortMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'Tommen’s young queen, awaiting her trial. The High Septon admits that the case against her is weak.',
      it: 'La giovane regina di Tommen, in attesa del processo. L’Alto Septon ammette che le accuse contro di lei sono deboli.',
    },
  },
  bbCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Accuser', it: 'Accusatrice' },
    summary: {
      en: 'The queen mother, no longer regent. She confesses some of her sins to the High Septon and denies bearing false witness against Margaery.',
      it: 'La regina madre, non più reggente. Confessa all’Alto Septon alcuni peccati e nega di aver testimoniato il falso contro Margaery.',
    },
  },
  bbMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Queen he sings for', it: 'Regina per cui canta' },
    summary: {
      en: 'The young queen, awaiting her trial. The High Septon admits that the case against her is weak.',
      it: 'La giovane regina, in attesa del processo. L’Alto Septon ammette che le accuse contro di lei sono deboli.',
    },
  },
} satisfies Record<string, Relationship>

// Stage 6, Meereen and the Dothraki (#1968): Hizdahr in the books. The show's
// Hizdahr keeps the cards he died with.
const meereen6 = {
  hizDaenerys274: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who rules Meereen, whom he asks for the sixth time to reopen the fighting pits. She refuses again.',
      it: 'La regina che governa Meereen, a cui chiede per la sesta volta di riaprire le fosse da combattimento. Lei rifiuta di nuovo.',
    },
  },
  hizDaenerys283: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who rules Meereen. He asked her for the seventh time to reopen the fighting pits, bringing former fighters who asked to fight again, and she promised to think on it.',
      it: 'La regina che governa Meereen. Per la settima volta le ha chiesto di riaprire le fosse da combattimento, portando ex combattenti che chiedevano di tornare a combattere, e lei ha promesso di pensarci.',
    },
  },
  hizDaenerys295: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he would wed', it: 'Regina che vuole sposare' },
    summary: {
      en: 'The queen who rules Meereen, to whom a priestess of the Graces put him forward as a husband. Hizdahr promised to end the killings by the Sons of the Harpy; if Meereen has ninety days of peace, she will accept him.',
      it: 'La regina che governa Meereen, a cui una sacerdotessa delle Grazie lo ha proposto come marito. Hizdahr ha promesso di fermare le uccisioni dei Figli dell’Arpia; se Meereen avrà novanta giorni di pace, lei lo accetterà.',
    },
  },
  hizSkahaz295: {
    character: 'skahaz-mo-kandaq',
    type: { en: 'Commander of the watch', it: 'Comandante della guardia' },
    summary: {
      en: 'The shaven-headed noble who commands the queen’s city watch. Hizdahr told the queen that Skahaz would soon have Hizdahr confessing to anything.',
      it: 'Il nobile dal capo rasato che comanda la guardia cittadina della regina. Hizdahr ha detto alla regina che Skahaz farebbe presto confessare qualunque cosa a Hizdahr.',
    },
  },
  hizDaenerys308: {
    character: 'daenerys-targaryen',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'The queen, who has agreed to marry him for the good of the city. While they waited to dine, Hizdahr told her that Yunkai will make peace for a price and the freedom to trade in slaves again.',
      it: 'La regina, che ha accettato di sposarlo per il bene della città. Mentre aspettavano la cena, Hizdahr le ha detto che Yunkai farà la pace in cambio di un compenso e della libertà di tornare a commerciare schiavi.',
    },
  },
  hizDaenerys315: {
    character: 'daenerys-targaryen',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'The queen, whom he married for the peace of Meereen. The marriage made Hizdahr king.',
      it: 'La regina, che ha sposato per la pace di Meereen. Il matrimonio ha fatto di Hizdahr un re.',
    },
  },
  hizDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, the queen. At Hizdahr’s feast the peace with Yunkai was sealed, and she gave hostages for it.',
      it: 'Sua moglie, la regina. Al banchetto di Hizdahr è stata suggellata la pace con Yunkai, e lei ha consegnato degli ostaggi per garantirla.',
    },
  },
  hizSkahaz322: {
    character: 'skahaz-mo-kandaq',
    type: { en: 'Noble of Meereen', it: 'Nobile di Meereen' },
    summary: {
      en: 'The shaven-headed noble who commanded the queen’s city watch, until Hizdahr gave the command to a cousin of Hizdahr’s.',
      it: 'Il nobile dal capo rasato che comandava la guardia cittadina della regina, finché Hizdahr non ha affidato il comando a un proprio cugino.',
    },
  },
  hizDaenerys324: {
    character: 'daenerys-targaryen',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, the queen, who sat beside him in the royal box at the reopening of the great pit. When Drogon came down into the pit, she climbed on the dragon’s back and flew away.',
      it: 'Sua moglie, la regina, che sedeva accanto a lui nel palco reale alla riapertura della grande fossa. Quando Drogon è sceso nella fossa, lei è salita in groppa al drago ed è volata via.',
    },
  },
  hizDrogon324: {
    character: 'drogon',
    type: { en: 'Queen’s dragon', it: 'Drago della regina' },
    summary: {
      en: 'The black dragon, who came down into the great pit drawn by the blood. Hizdahr called on the spearmen to kill Drogon.',
      it: 'Il drago nero, sceso nella grande fossa attirato dal sangue. Hizdahr ha ordinato ai lancieri di uccidere Drogon.',
    },
  },
  hizBelwas324: {
    character: 'strong-belwas',
    type: { en: 'Queen’s guard', it: 'Guardia della regina' },
    summary: {
      en: 'The queen’s eunuch guard, who ate the honeyed locusts offered in the royal box and fell sick.',
      it: 'L’eunuco di guardia alla regina, che ha mangiato le locuste al miele offerte nel palco reale e si è sentito male.',
    },
  },
  hizBarristan327: {
    character: 'barristan-selmy',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'The old knight of the queen’s guard, whom Hizdahr keeps away from the Yunkish guests while pit fighters guard the king.',
      it: 'Il vecchio cavaliere della guardia della regina, che Hizdahr tiene lontano dagli ospiti di Yunkai mentre a fare la guardia al re sono i combattenti delle fosse.',
    },
  },
  hizBarristan339: {
    character: 'barristan-selmy',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'The old knight of the queen’s guard, who came to the king’s chambers at night and accused Hizdahr of the poisoning. Barristan killed Hizdahr’s pit-fighter guard and said he would take Hizdahr to a cell until the queen returns.',
      it: 'Il vecchio cavaliere della guardia della regina, venuto di notte nelle stanze del re ad accusare Hizdahr dell’avvelenamento. Barristan ha ucciso il combattente delle fosse che faceva la guardia a Hizdahr e ha detto che avrebbe portato Hizdahr in una cella fino al ritorno della regina.',
    },
  },
} satisfies Record<string, Relationship>

const riverlands6 = {
  // Genna, the books: Jaime VII (270), her talk with Jaime in the past.
  genCersei270: {
    character: 'cersei-lannister',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'The queen, Genna’s niece. Genna called the arming of the Faith idiotic, and scorned the queen’s choice of councillors and the queen’s refusal of Kevan as Hand.',
      it: 'La regina, nipote di Genna. Genna ha giudicato idiota aver riarmato la Fede, e ha disprezzato i consiglieri scelti dalla regina e il rifiuto della regina di nominare Primo Cavaliere Kevan.',
    },
  },
  // Emmon, the books: Jaime VII (270), Genna’s talk with Jaime in the past.
  emmGenna270: {
    character: 'genna-lannister',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who sent Emmon away so that Genna could speak with Jaime alone.',
      it: 'La moglie, che ha mandato via Emmon per parlare da sola con Jaime.',
    },
  },
  // Genna, the books: Jaime VII (270), once the siege is over.
  genJaime270: {
    character: 'jaime-lannister',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Her nephew, who told her that her son Cleos died bravely, which was a lie. Genna advised Jaime to behead Edmure rather than parley with Brynden, and told Jaime that Tyrion, not Jaime, is Tywin’s son.',
      it: 'Il nipote, che le ha raccontato che il figlio di lei, Cleos, è morto da valoroso: una bugia. Genna ha consigliato a Jaime di decapitare Edmure invece di trattare con Brynden, e gli ha detto che il figlio di Tywin è Tyrion, non Jaime.',
    },
  },
  genEmmon270: {
    character: 'emmon-frey',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, who complained that the siege would damage Riverrun, now granted to Emmon. Genna sent Emmon away to speak with Jaime alone.',
      it: 'Il marito, che si lamentava perché l’assedio avrebbe danneggiato Delta delle Acque, ora concessa a Emmon. Genna ha mandato via Emmon per parlare da sola con Jaime.',
    },
  },
  // Older stale cards (#2716): Balon dies in "Home" (52).
  eurBalon55: {
    character: 'balon-greyjoy',
    type: { en: 'Brother he killed', it: 'Fratello che ha ucciso' },
    summary: {
      en: 'His brother, then king, whom Euron threw from a rope bridge at Pyke. At the kingsmoot Euron admits the killing: his only regret is not doing it sooner.',
      it: 'Il fratello, allora re, che Euron ha gettato da un ponte di corda di Pyke. All’acclamazione di re Euron ammette l’omicidio: rimpiange solo di non averlo fatto prima.',
    },
  },
  eurYara55: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, who claims the throne at the kingsmoot and accuses Euron of Balon’s murder. When the ironborn choose Euron, Yara flees with Theon and the best ships, and Euron orders a fleet built to hunt them down.',
      it: 'La figlia di Balon, che all’acclamazione di re reclama il trono e accusa Euron dell’omicidio di Balon. Quando gli uomini di ferro scelgono Euron, Yara fugge con Theon e le navi migliori, ed Euron ordina di costruire una flotta per dar loro la caccia.',
    },
  },
  eurTheon55: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Balon’s son. Before the ironborn Euron mocks Theon’s defeats and maiming. Theon backs his sister’s claim and flees with Yara.',
      it: 'Il figlio di Balon. Davanti agli uomini di ferro Euron deride le sconfitte e la mutilazione di Theon. Theon sostiene la pretesa della sorella e fugge con Yara.',
    },
  },
  eurAeron55: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother the priest, who leads the kingsmoot. Aeron takes Euron into the sea to be drowned by custom. Once Euron revives, Aeron crowns him king.',
      it: 'Il fratello sacerdote, che guida l’acclamazione di re. Aeron porta Euron in mare per annegarlo secondo l’usanza. Quando Euron torna in vita, Aeron lo incorona re.',
    },
  },
  eurDaenerys55: {
    character: 'daenerys-targaryen',
    type: { en: 'Bride he wants', it: 'Sposa che vuole' },
    summary: {
      en: 'The dragon queen. Euron wins the kingsmoot by promising to marry Daenerys and bring the queen’s army and dragons to Westeros.',
      it: 'La regina dei draghi. Euron vince l’acclamazione di re promettendo di sposare Daenerys e di portare a Westeros l’esercito e i draghi della regina.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, Winterfell and the North (#1965): Walda's stage-6
 * snapshots. The show: "Home" (52); the books: Reek III (304) and Theon
 * I (323). Facts from the Game of Thrones Wiki's "Home" and A Wiki of
 * Ice and Fire's Walda Frey (daughter of Merrett) and Dance chapters.
 */
const north6 = {
  // Walda, the show.
  waRoose52: {
    character: 'roose-bolton',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, stabbed to death by Ramsay soon after she gives birth to their son.',
      it: 'Suo marito, pugnalato a morte da Ramsay poco dopo che lei ha dato alla luce il loro figlio.',
    },
  },
  waRamsay52: {
    character: 'ramsay-snow',
    type: { en: 'Stepson', it: 'Figliastro' },
    summary: {
      en: 'Roose’s son, who feeds her and her newborn son to his hounds.',
      it: 'Il figlio di Roose, che dà lei e il figlio appena nato in pasto ai propri cani.',
    },
  },
  waWolkan52: {
    character: 'wolkan',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who announces the birth of her son, and sees Ramsay stab Roose.',
      it: 'Il maestro che annuncia la nascita di suo figlio, e vede Ramsay pugnalare Roose.',
    },
  },
  // Walda, the books.
  waRoose304: {
    character: 'roose-bolton',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, who tells Theon he has grown fond of her, and that Ramsay will kill any sons she gives him.',
      it: 'Suo marito, che dice a Theon di essersi affezionato a lei, e che Ramsay ucciderà qualunque figlio di Roose lei metta al mondo.',
    },
  },
  waRamsay304: {
    character: 'ramsay-snow',
    type: { en: 'Stepson', it: 'Figliastro' },
    summary: {
      en: 'Roose’s son, who Roose expects will kill any sons she bears.',
      it: 'Il figlio di Roose, che secondo Roose ucciderà qualunque figlio lei metta al mondo.',
    },
  },
  waLittleWalder323: {
    character: 'little-walder-frey',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her younger brother, found dead at Winterfell. She grieves for him.',
      it: 'Suo fratello minore, trovato morto a Grande Inverno. Lei lo piange.',
    },
  },
  waRoose323: {
    character: 'roose-bolton',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband. At Winterfell she shows signs of being with child.',
      it: 'Suo marito. A Grande Inverno lei mostra segni di gravidanza.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Braavos (#1967), stage 6, the books alone: The Blind Girl (317), ordered
 * at episode 53 with Arya's sight, and The Ugly Little Girl (336), ordered
 * at 49 with her acolyte's step, after an opening at the Dance prologue
 * (272), ordered at 51, that restates the stage-5 cards in the past tense.
 * The show's Brusco gets the same opening at episode 51, ordered at 344. Facts from A Wiki of Ice
 * and Fire's Dance chapters 45 and 64 and its Waif and Brusco pages.
 */
const braavos6 = {
  // Openings, in the past tense: the waif's and Brusco's book pages at
  // the Dance prologue (272), and Brusco's show page at episode 51.
  waifArya272: {
    character: 'arya-stark',
    type: { en: 'Pupil', it: 'Allieva' },
    summary: {
      en: 'The novice, back at the temple for the black moon. The waif taught Arya poisons and told a story with a lie in it. At the old priest’s word the waif brought Arya warm milk, and the next morning Arya woke blind.',
      it: 'La novizia, tornata al tempio per la luna nera. L’Orfana ha insegnato ad Arya i veleni e ha raccontato una storia con dentro una bugia. Su ordine del vecchio sacerdote l’Orfana ha portato ad Arya del latte caldo, e la mattina dopo Arya si è svegliata cieca.',
    },
  },
  bruArya272: {
    character: 'arya-stark',
    type: { en: 'Girl he took in', it: 'Ragazza che lui ha accolto' },
    summary: {
      en: 'The girl who sold his clams as Cat of the Canals. She slept in a bed with his daughters, and went back to the House of Black and White at each black moon.',
      it: 'La ragazza che vendeva vongole per Brusco come Cat dei Canali. Dormiva in un letto con le figlie di Brusco, e a ogni luna nera tornava alla Casa del Bianco e del Nero.',
    },
  },
  bruArya51: {
    character: 'arya-stark',
    type: {
      en: 'Girl at the brothel door',
      it: 'Ragazza alla porta del bordello',
    },
    summary: {
      en: 'A girl who sold oysters at the brothel’s door. Brusco would have sent the girl away, until one of the women told Brusco to let the girl in.',
      it: 'Una ragazza che vendeva ostriche alla porta del bordello. Brusco voleva mandare via la ragazza, finché una delle donne non gli ha detto di farla entrare.',
    },
  },
  // The waif: The Blind Girl (317) and The Ugly Little Girl (336).
  waifArya317: {
    character: 'arya-stark',
    type: { en: 'Pupil', it: 'Allieva' },
    summary: {
      en: 'The novice. Each night the waif brought Arya the milk that kept Arya blind. The waif trained Arya with a staff and in the lying game, and dressed Arya to beg in the streets, until Arya could see again.',
      it: 'La novizia. Ogni sera l’Orfana portava ad Arya il latte che teneva Arya cieca. L’Orfana addestrava Arya con il bastone e nel gioco delle bugie, e vestiva Arya per mendicare per le strade, finché Arya non è tornata a vedere.',
    },
  },
  waifArya336: {
    character: 'arya-stark',
    type: { en: 'Acolyte', it: 'Accolita' },
    summary: {
      en: 'The waif helped Arya make the poison for a man the temple wanted dead, and helped the old priest give Arya a new face. After Arya’s poisoned coin reached the man, the priest made Arya an acolyte.',
      it: 'L’Orfana ha aiutato Arya a preparare il veleno per un uomo che il tempio voleva morto, e ha aiutato il vecchio sacerdote a dare ad Arya un volto nuovo. Quando la moneta avvelenata di Arya è arrivata a quell’uomo, il sacerdote ha fatto di Arya un’accolita.',
    },
  },
  // Brusco: The Blind Girl (317), where Arya only remembers him, and The
  // Ugly Little Girl (336), where she comes back to him.
  bruArya317: {
    character: 'arya-stark',
    type: { en: 'Girl he took in', it: 'Ragazza che lui ha accolto' },
    summary: {
      en: 'The girl who sold his clams as Cat of the Canals and slept in a bed with his daughters. She went back to the House of Black and White at a black moon, and has stayed there since.',
      it: 'La ragazza che vendeva vongole per Brusco come Cat dei Canali e dormiva in un letto con le figlie di Brusco. È tornata alla Casa del Bianco e del Nero per una luna nera, e da allora è rimasta lì.',
    },
  },
  bruArya336: {
    character: 'arya-stark',
    type: { en: 'Girl he took in', it: 'Ragazza che lui ha accolto' },
    summary: {
      en: 'The girl who came back to sell his fish as Cat of the Canals, as if she had never been away. She was there to watch a man the temple wanted dead. Once she knew how to kill that man, she went back to the House of Black and White.',
      it: 'La ragazza tornata a vendere il pesce di Brusco come Cat dei Canali, come se non se ne fosse mai andata. Era lì per osservare un uomo che il tempio voleva morto. Quando ha capito come uccidere quell’uomo, è tornata alla Casa del Bianco e del Nero.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6 (#1964), the Wall: Olly in the show, held in the ice cells in
 * "Home" (52) and hanged in "Oathbreaker" (53). Both are ordered past the
 * books at 344.
 */
const wall6 = {
  dnJonLate51: {
    character: 'jon-snow',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'The steward chosen Lord Commander on Aemon’s vote. At Castle Black Jon’s own brothers stabbed him and left him in the snow.',
      it: 'L’attendente eletto Lord Comandante con il voto di Aemon. A Castello Nero i confratelli hanno pugnalato Jon e lo hanno lasciato nella neve.',
    },
  },
  dnJon52: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The steward chosen Lord Commander on Aemon’s vote. His own brothers stabbed Jon and left him in the snow, but he woke again.',
      it: 'L’attendente eletto Lord Comandante con il voto di Aemon. I confratelli hanno pugnalato Jon e lo hanno lasciato nella neve, ma Jon si è risvegliato.',
    },
  },
  dnJon53: {
    character: 'jon-snow',
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    summary: {
      en: 'The steward chosen Lord Commander on Aemon’s vote. His own brothers stabbed Jon. Brought back, Jon gave up the command.',
      it: 'L’attendente eletto Lord Comandante con il voto di Aemon. I confratelli hanno pugnalato Jon. Tornato in vita, Jon ha lasciato il comando.',
    },
  },
  olTormund52: {
    character: 'tormund',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The wildling who led the raid that killed Olly’s parents. When the wildlings take Castle Black, Olly rushes Tormund with a sword and is disarmed.',
      it: 'Il bruto che ha guidato l’incursione in cui sono morti i genitori di Olly. Quando i bruti prendono Castello Nero, Olly si scaglia contro Tormund con una spada e viene disarmato.',
    },
  },
  olAlliser52: {
    character: 'alliser-thorne',
    type: { en: 'Fellow mutineer', it: 'Compagno di ammutinamento' },
    summary: {
      en: 'The First Ranger who led the mutiny, taken to the ice cells with Olly.',
      it: 'Il Primo Ranger che ha guidato l’ammutinamento, portato nelle celle di ghiaccio con Olly.',
    },
  },
  olJon52: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander he stabbed, whose body the loyal brothers held behind a barred door.',
      it: 'Il Lord Comandante che ha pugnalato, il cui corpo i confratelli fedeli hanno difeso dietro una porta sbarrata.',
    },
  },
  // Older stale cards (#2716): Jon gives up his command in "Oathbreaker" (53).
  olJon53: {
    character: 'jon-snow',
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    summary: {
      en: 'Jon, then the Lord Commander he stabbed, alive again. On the gallows Olly says nothing and glares at Jon, who cuts the rope himself.',
      it: 'Jon, allora il Lord Comandante pugnalato da Olly, di nuovo vivo. Sul patibolo Olly non dice nulla e fissa Jon con odio, e Jon taglia la corda di persona.',
    },
  },
  olAlliser53: {
    character: 'alliser-thorne',
    type: { en: 'Fellow mutineer', it: 'Compagno di ammutinamento' },
    summary: {
      en: 'The First Ranger who led the mutiny, hanged beside Olly.',
      it: 'Il Primo Ranger che ha guidato l’ammutinamento, impiccato accanto a Olly.',
    },
  },
  olSam52: {
    character: 'samwell-tarly',
    type: { en: 'Jon’s friend', it: 'Amico di Jon' },
    summary: {
      en: 'Jon’s friend, who once told Olly that Jon always comes back. Sam has left for the Citadel.',
      it: 'L’amico di Jon, che un tempo ha detto a Olly che Jon torna sempre. Sam è partito per la Cittadella.',
    },
  },
  olJonLate51: {
    character: 'jon-snow',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'The Lord Commander he served. Olly brings Jon out with word of Jon’s uncle, and is the last to stab him.',
      it: 'Il Lord Comandante che ha servito. Olly attira Jon fuori con una notizia sullo zio di Jon, ed è l’ultimo a pugnalarlo.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, Dorne and the Reach (#1971): the stage-6 snapshots of Doran,
 * Areo, Trystane, the Sand Snakes, Arianne and Gerold Dayne. The show:
 * "The Red Woman" (51), where Ellaria's coup kills Doran, Areo and
 * Trystane, and "The Winds of Winter" (60), the alliance in the Water
 * Gardens (Game of Thrones Wiki, the episode pages and Ellaria Sand and
 * Obara Sand). The books: The Watcher (310), Areo's chapter, where Doran
 * frees the Sand Snakes and Arianne and sends them on their errands (A
 * Wiki of Ice and Fire, Chapter 38 and each one's page); Balon hunts
 * Darkstar in the epilogue (344), as his and Gerold's role steps hold.
 */
const dorne6 = {
  // Doran, the show: "The Red Woman" (51), his death.
  dorEllaria51: {
    character: 'ellaria-sand',
    type: { en: 'Killer', it: 'Assassina' },
    summary: {
      en: 'Oberyn’s paramour, whom Doran forgave. In the Water Gardens, as word comes that Myrcella is dead, Ellaria stabs Doran and leaves him to bleed to death. Doran begs her to spare his son, and Ellaria refuses.',
      it: 'L’amante di Oberyn, che Doran aveva perdonato. Nei Giardini dell’Acqua, mentre arriva la notizia della morte di Myrcella, Ellaria pugnala Doran e lo lascia morire dissanguato. Doran la supplica di risparmiare il figlio, ed Ellaria rifiuta.',
    },
  },
  dorAreo51: {
    character: 'areo-hotah',
    type: { en: 'Captain of his guards', it: 'Capitano delle guardie' },
    summary: {
      en: 'The captain of his guards, stabbed in the back and killed as Ellaria strikes at Doran. The other guards do nothing.',
      it: 'Il capitano delle guardie del principe, pugnalato alle spalle e ucciso mentre Ellaria colpisce Doran. Le altre guardie non fanno nulla.',
    },
  },
  dorTrystane51: {
    character: 'trystane-martell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son. Dying, Doran begs Ellaria to spare Trystane, but Ellaria has already sent Obara to kill Trystane aboard his ship.',
      it: 'Il figlio. Morente, Doran supplica Ellaria di risparmiare Trystane, ma Ellaria ha già mandato Obara a uccidere Trystane sulla nave.',
    },
  },
  dorMyrcella51: {
    character: 'myrcella-baratheon',
    type: {
      en: 'Son’s late betrothed',
      it: 'Defunta promessa sposa del figlio',
    },
    summary: {
      en: 'Cersei’s daughter. Doran’s maester brings word that Myrcella has died of poison, just before Ellaria strikes.',
      it: 'La figlia di Cersei. Il maestro di Doran porta la notizia che Myrcella è morta avvelenata, poco prima che Ellaria colpisca.',
    },
  },
  // Doran, the books: The Watcher (310).
  dorArianne310: {
    character: 'arianne-martell',
    type: { en: 'Daughter and heir', it: 'Figlia ed erede' },
    summary: {
      en: 'His daughter, free again and seated at his right at the feast for Ser Balon. Arianne stays with Doran after Doran sends the Sand Snakes on their tasks.',
      it: 'La figlia, di nuovo libera e seduta alla destra del padre al banchetto per ser Balon. Arianne resta con Doran dopo che il principe ha affidato i loro compiti alle Serpi delle Sabbie.',
    },
  },
  dorBalon310: {
    character: 'balon-swann',
    type: { en: 'Kingsguard guest', it: 'Ospite della Guardia reale' },
    summary: {
      en: 'The Kingsguard knight who brings the Mountain’s skull and asks Doran to take Dorne’s seat on the small council. Doran has word that the queen means to have his own son killed on the road, and Balon’s dislike of a sea voyage confirms it.',
      it: 'Il cavaliere della Guardia reale che porta il teschio della Montagna e chiede a Doran di prendere il seggio di Dorne nel concilio ristretto. Doran ha saputo che la regina vuole far uccidere il figlio del principe lungo la strada, e la riluttanza di Balon a viaggiare per mare glielo conferma.',
    },
  },
  dorObara310: {
    character: 'obara-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Oberyn’s eldest daughter, freed from the Spear Tower. Once Obara swears loyalty, Doran sends her to lead Ser Balon to High Hermitage, to hunt Gerold Dayne.',
      it: 'La figlia maggiore di Oberyn, liberata dalla torre. Dopo che Obara ha giurato fedeltà a Doran, il principe la manda a guidare ser Balon ad Alto Eremo, a caccia di Gerold Dayne.',
    },
  },
  dorNymeria310: {
    character: 'nymeria-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Lady Nym, freed from the Spear Tower. Doran sends Nym to King’s Landing with Myrcella, to take Dorne’s seat on the small council.',
      it: 'Lady Nym, liberata dalla torre. Doran manda Nym ad Approdo del Re con Myrcella, a prendere il seggio di Dorne nel concilio ristretto.',
    },
  },
  dorTyene310: {
    character: 'tyene-sand',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Oberyn’s daughter, freed from the Spear Tower. Doran sends Tyene to King’s Landing to get close to the new High Septon.',
      it: 'La figlia di Oberyn, liberata dalla torre. Doran manda Tyene ad Approdo del Re ad avvicinare il nuovo Alto Septon.',
    },
  },
  // Areo, the show: "The Red Woman" (51), his death.
  // Doran dies in "The Red Woman" (51) (#2718).
  areDoran51: {
    character: 'doran-martell',
    type: { en: 'Late prince', it: 'Principe defunto' },
    summary: {
      en: 'Doran, then Prince of Dorne, whom Areo guards in the Water Gardens. As Ellaria stabs Doran, Areo is stabbed in the back and killed.',
      it: 'Doran, allora principe di Dorne, che Areo scorta nei Giardini dell’Acqua. Mentre Ellaria pugnala Doran, Areo viene pugnalato alle spalle e ucciso.',
    },
  },
  areEllaria51: {
    character: 'ellaria-sand',
    type: { en: 'Prince’s killer', it: 'Assassina del principe' },
    summary: {
      en: 'Oberyn’s paramour, who once knelt to Doran. In the Water Gardens Ellaria kills the prince while one of the Sand Snakes kills Areo.',
      it: 'L’amante di Oberyn, che un tempo si era inginocchiata davanti a Doran. Nei Giardini dell’Acqua Ellaria uccide il principe mentre una delle Serpi delle Sabbie uccide Areo.',
    },
  },
  // Areo, the books: The Watcher (310), his own chapter.
  areDoran310: {
    character: 'doran-martell',
    type: { en: 'Prince', it: 'Principe' },
    summary: {
      en: 'The Prince of Dorne, who feasts Ser Balon at Sunspear. Afterwards Doran shares his plans with Arianne and the Sand Snakes while Areo stands guard.',
      it: 'Il principe di Dorne, che accoglie ser Balon con un banchetto a Lancia del Sole. Poi Doran rivela i propri piani ad Arianne e alle Serpi delle Sabbie, mentre Areo fa la guardia.',
    },
  },
  areBalon310: {
    character: 'balon-swann',
    type: { en: 'Kingsguard guest', it: 'Ospite della Guardia reale' },
    summary: {
      en: 'The Kingsguard knight who brings the Mountain’s skull. Areo judges Balon a harder foe than Arys was, and wonders whether it will come to a fight.',
      it: 'Il cavaliere della Guardia reale che porta il teschio della Montagna. Areo giudica Balon un avversario più duro di quanto fosse Arys, e si chiede se si arriverà a combattere.',
    },
  },
  areObara310: {
    character: 'obara-sand',
    type: { en: 'Oberyn’s daughter', it: 'Figlia di Oberyn' },
    summary: {
      en: 'Oberyn’s eldest bastard daughter, freed from the Spear Tower. At the feast Obara pours out her wine rather than drink to King Tommen.',
      it: 'La figlia bastarda maggiore di Oberyn, liberata dalla torre. Al banchetto Obara versa a terra il vino piuttosto che brindare a re Tommen.',
    },
  },
  areArianne310: {
    character: 'arianne-martell',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Prince Doran’s daughter, free again, seated at her father’s right at the feast.',
      it: 'La figlia del principe Doran, di nuovo libera, seduta alla destra del padre al banchetto.',
    },
  },
  areEllaria310: {
    character: 'ellaria-sand',
    type: { en: 'Oberyn’s paramour', it: 'Amante di Oberyn' },
    summary: {
      en: 'Oberyn’s paramour, who begs that the Mountain’s death be an end to vengeance. Doran sends Ellaria to her daughters.',
      it: 'L’amante di Oberyn, che chiede che la morte della Montagna metta fine alla vendetta. Doran manda Ellaria dalle figlie.',
    },
  },
  // Trystane, the show: "The Red Woman" (51), his death.
  tryObara51: {
    character: 'obara-sand',
    type: { en: 'Killer', it: 'Assassina' },
    summary: {
      en: 'Oberyn’s eldest daughter, who boards his ship with another Sand Snake to kill him. Trystane chooses to fight the other, and Obara drives a spear through the back of his head.',
      it: 'La figlia maggiore di Oberyn, che sale sulla nave di Trystane con un’altra Serpe delle Sabbie per ucciderlo. Trystane sceglie di battersi con l’altra, e Obara gli trafigge la nuca con la lancia.',
    },
  },
  tryMyrcella51: {
    character: 'myrcella-baratheon',
    type: { en: 'Late betrothed', it: 'Defunta promessa sposa' },
    summary: {
      en: 'His betrothed, poisoned by Ellaria’s farewell kiss. Myrcella died on the voyage to King’s Landing.',
      it: 'La promessa sposa, avvelenata dal bacio d’addio di Ellaria. Myrcella è morta durante il viaggio verso Approdo del Re.',
    },
  },
  // Doran dies in "The Red Woman" (51) (#2718).
  tryDoran51: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father Doran, then Prince of Dorne, killed by Ellaria in the Water Gardens.',
      it: 'Suo padre Doran, allora principe di Dorne, ucciso da Ellaria nei Giardini dell’Acqua.',
    },
  },
  // Obara, the show: "The Red Woman" (51) and "The Winds of Winter" (60).
  obaTrystane51: {
    character: 'trystane-martell',
    type: { en: 'Cousin she kills', it: 'Cugino che uccide' },
    summary: {
      en: 'Prince Doran’s son. Obara and a sister board Trystane’s ship to kill him. As Trystane faces the sister, Obara drives a spear through the back of his head.',
      it: 'Il figlio del principe Doran. Obara e una sorella salgono sulla nave di Trystane per ucciderlo. Mentre Trystane affronta la sorella, Obara gli trafigge la nuca con la lancia.',
    },
  },
  obaEllaria51: {
    character: 'ellaria-sand',
    type: { en: 'Father’s paramour', it: 'Amante del padre' },
    summary: {
      en: 'Oberyn’s paramour, who sends Obara to kill Trystane while Ellaria herself kills Prince Doran.',
      it: 'L’amante di Oberyn, che manda Obara a uccidere Trystane mentre lei stessa uccide il principe Doran.',
    },
  },
  // Doran dies in "The Red Woman" (51) (#2718).
  obaDoran51: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle Doran, then Prince of Dorne, killed by Ellaria in the Water Gardens.',
      it: 'Lo zio Doran, allora principe di Dorne, ucciso da Ellaria nei Giardini dell’Acqua.',
    },
  },
  obaBronn51: {
    character: 'bronn',
    type: { en: 'Former fellow prisoner', it: 'Ex compagno di prigionia' },
    summary: {
      en: 'Jaime’s companion, who was released from the cells while Obara tried to sleep.',
      it: 'Il compagno di Jaime, liberato dalle celle mentre Obara cercava di dormire.',
    },
  },
  obaAreo51: {
    character: 'areo-hotah',
    type: { en: 'Prince’s late captain', it: 'Defunto capitano del principe' },
    summary: {
      en: 'Prince Doran’s captain, who once brought Obara from the cells. Areo is killed beside the prince.',
      it: 'Il capitano del principe Doran, che un tempo ha portato Obara fuori dalle celle. Areo viene ucciso accanto al principe.',
    },
  },
  obaOlenna60: {
    character: 'olenna-tyrell',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Olenna Tyrell, in mourning for her son and grandchildren. In the Water Gardens, when Obara tries to speak, Olenna mocks Obara’s name and looks, then hears Ellaria’s offer of an alliance against Cersei.',
      it: 'Olenna Tyrell, in lutto per il figlio e i nipoti. Nei Giardini dell’Acqua, quando Obara prova a parlare, Olenna la deride per il nome e per l’aspetto, poi ascolta l’offerta di Ellaria: un’alleanza contro Cersei.',
    },
  },
  obaVarys60: {
    character: 'varys',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The former master of whisperers, who steps out in the Water Gardens and names the alliance’s aim: fire and blood.',
      it: 'L’ex maestro dei sussurri, che nei Giardini dell’Acqua si fa avanti e dice lo scopo dell’alleanza: fuoco e sangue.',
    },
  },
  obaEllaria60: {
    character: 'ellaria-sand',
    type: { en: 'Father’s paramour', it: 'Amante del padre' },
    summary: {
      en: 'Oberyn’s paramour, who holds Dorne with the Sand Snakes. Ellaria offers Olenna justice and vengeance against Cersei.',
      it: 'L’amante di Oberyn, che tiene Dorne con le Serpi delle Sabbie. Ellaria offre a Olenna giustizia e vendetta contro Cersei.',
    },
  },
  // Obara, the books: The Watcher (310).
  obaDoran310: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the Prince of Dorne, who frees her from the Spear Tower. After the feast for Ser Balon, Doran has Obara swear loyalty, then sends her to lead Balon to High Hermitage to hunt Gerold Dayne.',
      it: 'Lo zio, il principe di Dorne, che la fa uscire dalla torre. Dopo il banchetto per ser Balon, Doran le fa giurare fedeltà, poi la manda a guidare Balon ad Alto Eremo, a caccia di Gerold Dayne.',
    },
  },
  obaBalon310: {
    character: 'balon-swann',
    type: { en: 'Kingsguard knight', it: 'Cavaliere della Guardia reale' },
    summary: {
      en: 'The Kingsguard knight who brings the Mountain’s skull to Sunspear. At the feast Obara pours out her wine rather than drink to King Tommen. Obara is to lead Balon to High Hermitage.',
      it: 'Il cavaliere della Guardia reale che porta a Lancia del Sole il teschio della Montagna. Al banchetto Obara versa a terra il vino piuttosto che brindare a re Tommen. Obara dovrà guidare Balon ad Alto Eremo.',
    },
  },
  obaGerold310: {
    character: 'gerold-dayne',
    type: { en: 'Quarry', it: 'Preda' },
    summary: {
      en: 'The Darkstar, who maimed Myrcella. Obara is to lead Ser Balon to Gerold’s seat at High Hermitage to hunt Gerold down.',
      it: 'Stella Nera, che ha sfregiato Myrcella. Obara dovrà guidare ser Balon ad Alto Eremo, la sede di Gerold, per dare la caccia a Gerold.',
    },
  },
  obaNymeria310: {
    character: 'nymeria-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Lady Nym, a half-sister, freed with Obara. Prince Doran sends Nym to King’s Landing to take Dorne’s seat on the small council.',
      it: 'Lady Nym, una sorellastra, liberata insieme a Obara. Il principe Doran manda Nym ad Approdo del Re a prendere il seggio di Dorne nel concilio ristretto.',
    },
  },
  obaTyene310: {
    character: 'tyene-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'A half-sister, freed with Obara. Prince Doran sends Tyene to King’s Landing to win the trust of the new High Septon.',
      it: 'Una sorellastra, liberata insieme a Obara. Il principe Doran manda Tyene ad Approdo del Re a conquistare la fiducia del nuovo Alto Septon.',
    },
  },
  // Nymeria, the books: The Watcher (310).
  nymDoran310: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who frees her from the Spear Tower. After the feast for Ser Balon, Doran sends Nym to King’s Landing with Myrcella, to take Dorne’s seat on the small council.',
      it: 'Lo zio, che la fa uscire dalla torre. Dopo il banchetto per ser Balon, Doran manda Nym ad Approdo del Re con Myrcella, a prendere il seggio di Dorne nel concilio ristretto.',
    },
  },
  nymMyrcella310: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Cersei’s daughter, whom Nym is to take back to King’s Landing.',
      it: 'La figlia di Cersei, che Nym dovrà riportare ad Approdo del Re.',
    },
  },
  nymObara310: {
    character: 'obara-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Her elder half-sister, freed with Nym. Obara is to lead Ser Balon to High Hermitage.',
      it: 'La sorellastra maggiore, liberata insieme a Nym. Obara dovrà guidare ser Balon ad Alto Eremo.',
    },
  },
  nymTyene310: {
    character: 'tyene-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'A half-sister, freed with Nym, who is to go to King’s Landing too and win the trust of the new High Septon.',
      it: 'Una sorellastra, liberata insieme a Nym, che dovrà andare anche lei ad Approdo del Re e conquistare la fiducia del nuovo Alto Septon.',
    },
  },
  // Tyene, the books: The Watcher (310).
  tyeDoran310: {
    character: 'doran-martell',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who frees her from the Spear Tower. After the feast for Ser Balon, Doran sends Tyene to King’s Landing to get close to the new High Septon.',
      it: 'Lo zio, che la fa uscire dalla torre. Dopo il banchetto per ser Balon, Doran manda Tyene ad Approdo del Re ad avvicinare il nuovo Alto Septon.',
    },
  },
  tyeMyrcella310: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Cersei’s daughter, whom Nym is to take back to King’s Landing.',
      it: 'La figlia di Cersei, che Nym dovrà riportare ad Approdo del Re.',
    },
  },
  tyeNymeria310: {
    character: 'nymeria-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Lady Nym, a half-sister freed with Tyene. Nym is to take Dorne’s seat on the small council.',
      it: 'Lady Nym, una sorellastra liberata insieme a Tyene. Nym dovrà prendere il seggio di Dorne nel concilio ristretto.',
    },
  },
  tyeObara310: {
    character: 'obara-sand',
    type: { en: 'Half-sister', it: 'Sorellastra' },
    summary: {
      en: 'Her eldest half-sister, freed with Tyene. Obara is to lead Ser Balon to High Hermitage.',
      it: 'La sorellastra maggiore, liberata insieme a Tyene. Obara dovrà guidare ser Balon ad Alto Eremo.',
    },
  },
  // Arianne, the books: The Watcher (310).
  ariDoran310: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who has freed her and seats her at his right at the feast for Ser Balon. After Doran sends the Sand Snakes on their tasks, Arianne stays with him.',
      it: 'Il padre, che l’ha liberata e la fa sedere alla propria destra al banchetto per ser Balon. Dopo che Doran ha affidato i loro compiti alle Serpi delle Sabbie, Arianne resta con lui.',
    },
  },
  ariBalon310: {
    character: 'balon-swann',
    type: { en: 'Kingsguard guest', it: 'Ospite della Guardia reale' },
    summary: {
      en: 'The Kingsguard knight who brings the Mountain’s skull to Sunspear. Arianne flirts with Balon, but he is harder to sway than Arys was.',
      it: 'Il cavaliere della Guardia reale che porta a Lancia del Sole il teschio della Montagna. Arianne flirta con Balon, ma lui è più difficile da convincere di quanto fosse Arys.',
    },
  },
  ariMyrcella310: {
    character: 'myrcella-baratheon',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Cersei’s daughter, scarred on the Greenblood. Arianne has persuaded Myrcella to tell Ser Balon that Gerold Dayne killed Arys.',
      it: 'La figlia di Cersei, sfregiata sul Sangue Verde. Arianne ha convinto Myrcella a dire a ser Balon che è stato Gerold Dayne a uccidere Arys.',
    },
  },
  ariGerold310: {
    character: 'gerold-dayne',
    type: { en: 'Fugitive', it: 'Fuggitivo' },
    summary: {
      en: 'The Darkstar, who maimed Myrcella and escaped. Obara is to lead Ser Balon to High Hermitage to hunt Gerold.',
      it: 'Stella Nera, che ha sfregiato Myrcella ed è fuggito. Obara dovrà guidare ser Balon ad Alto Eremo, a caccia di Gerold.',
    },
  },
  ariArys310: {
    character: 'arys-oakheart',
    type: { en: 'Late lover', it: 'Defunto amante' },
    summary: {
      en: 'Her lover, killed on the Greenblood.',
      it: 'L’amante, ucciso sul Sangue Verde.',
    },
  },
  // Gerold, the books: The Watcher (310) and the epilogue (344).
  gerArianne310: {
    character: 'arianne-martell',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'Prince Doran’s daughter, freed from the Spear Tower.',
      it: 'La figlia del principe Doran, uscita dalla torre.',
    },
  },
  gerBalon310: {
    character: 'balon-swann',
    type: { en: 'Hunter', it: 'Cacciatore' },
    summary: {
      en: 'A knight of the Kingsguard, whom Obara is to lead to High Hermitage to hunt Gerold.',
      it: 'Un cavaliere della Guardia reale, che Obara dovrà guidare ad Alto Eremo a caccia di Gerold.',
    },
  },
  gerBalon344: {
    character: 'balon-swann',
    type: { en: 'Hunter', it: 'Cacciatore' },
    summary: {
      en: 'A knight of the Kingsguard, who blames Gerold for Arys’s death as well as for Myrcella’s wound. Balon is hunting Gerold in Dorne.',
      it: 'Un cavaliere della Guardia reale, che attribuisce a Gerold la morte di Arys oltre alla ferita di Myrcella. Balon dà la caccia a Gerold a Dorne.',
    },
  },
} satisfies Record<string, Relationship>

// The show's Tyene Sand (#2599), whose record opens in "The Queen's
// Justice" (63): taken at sea in "Stormborn" (62), brought to Cersei, and
// poisoned in her cell (Game of Thrones Wiki, Tyene Sand and both episodes).
// The show's alone; chapter 344 only orders it.
const dorne7 = {
  tyeEllaria63: {
    character: 'ellaria-sand',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, Oberyn’s paramour. Euron takes them both at sea, and Cersei has them chained to facing walls of a cell, too far apart to touch, so that Ellaria must watch her daughter die.',
      it: 'La madre, l’amante di Oberyn. Euron le cattura entrambe in mare, e Cersei le fa incatenare alle pareti opposte di una cella, troppo lontane per toccarsi, perché Ellaria guardi morire la figlia.',
    },
  },
  tyeOberyn63: {
    character: 'oberyn-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Prince Oberyn Martell, killed by Ser Gregor Clegane in a trial by combat. In the cell, with the Mountain beside her, Cersei recalls how Oberyn died.',
      it: 'Il principe Oberyn Martell, ucciso da ser Gregor Clegane in un processo per singolar tenzone. Nella cella, con la Montagna accanto, Cersei ricorda come è morto Oberyn.',
    },
  },
  tyeCersei63: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen in King’s Landing, whose daughter Myrcella Ellaria poisoned with a kiss. Euron brings Tyene to her as a gift, and in the cell Cersei kisses Tyene with the same poison.',
      it: 'La regina, ad Approdo del Re, la cui figlia Myrcella è stata avvelenata da Ellaria con un bacio. Euron le porta Tyene in dono, e nella cella Cersei bacia Tyene con lo stesso veleno.',
    },
  },
  tyeCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Cersei, then queen in King’s Landing, whose daughter Myrcella Ellaria poisoned with a kiss. Euron brings Tyene to her as a gift, and in the cell Cersei kisses Tyene with the same poison.',
      it: 'Cersei, allora regina ad Approdo del Re, la cui figlia Myrcella è stata avvelenata da Ellaria con un bacio. Euron le porta Tyene in dono, e nella cella Cersei bacia Tyene con lo stesso veleno.',
    },
  },
  tyeEuron63: {
    character: 'euron-greyjoy',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The ironborn whose fleet falls on his niece’s ships at sea. His men overpower Tyene below decks as she defends her mother, and he parades the two through King’s Landing to the Red Keep.',
      it: 'L’uomo di ferro la cui flotta attacca in mare le navi della nipote. I suoi uomini sopraffanno Tyene sottocoperta mentre difende la madre, e lui le fa sfilare entrambe per Approdo del Re fino alla Fortezza Rossa.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, King's Landing (#2614): Euron's season-7 snapshots, the show's
 * alone. "Dragonstone" (61): his suit to Cersei. "Stormborn" (62): his fleet
 * falls on Yara's. "The Queen's Justice" (63): his gift to Cersei. "The Dragon
 * and the Wolf" (67): the Dragonpit. Every fact is from the Game of Thrones
 * Wiki's pages of those episodes and of Euron Greyjoy, read through its API;
 * chapter 344 only orders each entry. The inventory is
 * docs/content-provenance/game-of-thrones-season-7-kings-landing.md.
 */
const kingsLanding7 = {
  eurCersei61: {
    character: 'cersei-lannister',
    type: { en: 'Queen he courts', it: 'Regina che corteggia' },
    summary: {
      en: 'The queen in King’s Landing, who invited him to an alliance. Euron offered her his fleet and asked for her hand; she refused him for his broken oaths and his murdered brother. He left promising to come back with a gift.',
      it: 'La regina di Approdo del Re, che lo ha invitato ad allearsi. Euron le ha offerto la sua flotta e le ha chiesto la mano; lei lo ha rifiutato per i giuramenti traditi e il fratello assassinato. Euron se n’è andato promettendo di tornare con un dono.',
    },
  },
  eurJaime61: {
    character: 'jaime-lannister',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Cersei’s brother. Before the throne Jaime doubted Euron’s word; Euron praised his swordsmanship and hinted that a man with one hand was no use in the wars ahead.',
      it: 'Il fratello di Cersei. Davanti al trono Jaime ha messo in dubbio la parola di Euron; Euron ha lodato l’abilità di Jaime con la spada e ha lasciato intendere che un uomo con una mano sola non serviva nelle guerre a venire.',
    },
  },
  eurYara62: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter. By night Euron’s fleet ambushed hers; he boarded her ship, beat her in a fight with axes and took her prisoner.',
      it: 'La figlia di Balon. Di notte la flotta di Euron ha teso un’imboscata alla sua; Euron è salito sulla nave di Yara, l’ha battuta in un duello d’asce e l’ha fatta prigioniera.',
    },
  },
  eurTheon62: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Balon’s son, aboard his sister’s ship. Holding Yara, Euron goaded him to come and save her; Theon leapt overboard instead, and Euron laughed.',
      it: 'Il figlio di Balon, sulla nave della sorella. Tenendo Yara in pugno, Euron lo ha sfidato a venire a salvarla; Theon invece si è gettato in mare, ed Euron ha riso.',
    },
  },
  eurEllaria62: {
    character: 'ellaria-sand',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Oberyn’s paramour, sailing with Yara’s fleet. Euron’s men overpowered her below decks; she asked for a quick death, and they took her prisoner instead.',
      it: 'L’amante di Oberyn, in viaggio con la flotta di Yara. Gli uomini di Euron l’hanno sopraffatta sottocoperta; lei ha chiesto una morte rapida, ma l’hanno fatta prigioniera.',
    },
  },
  eurObara62: {
    character: 'obara-sand',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Oberyn’s eldest daughter. On Yara’s ship she fought Euron; he broke her spear and killed her with it, then displayed her body on the prow of Yara’s ship.',
      it: 'La figlia maggiore di Oberyn. Sulla nave di Yara ha affrontato Euron; lui le ha spezzato la lancia e l’ha uccisa con quella, poi ne ha esposto il corpo sulla prua della nave di Yara.',
    },
  },
  eurCersei63: {
    character: 'cersei-lannister',
    type: { en: 'Queen he courts', it: 'Regina che corteggia' },
    summary: {
      en: 'The queen, to whom Euron brought his gift: Ellaria Sand and her daughter Tyene, paraded through King’s Landing. Cersei made him commander of her fleet, and promised to marry him once the war was won.',
      it: 'La regina, a cui Euron ha portato il suo dono: Ellaria Sand e la figlia Tyene, fatte sfilare per Approdo del Re. Cersei lo ha nominato comandante della sua flotta, e ha promesso di sposarlo a guerra vinta.',
    },
  },
  eurJaime63: {
    character: 'jaime-lannister',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Cersei’s brother. Jaime muttered that Euron’s head belonged on a spike; Euron answered by asking him what Cersei likes in bed.',
      it: 'Il fratello di Cersei. Jaime ha mormorato che la testa di Euron starebbe bene su una picca; Euron gli ha risposto chiedendogli che cosa piace a Cersei a letto.',
    },
  },
  eurEllaria63: {
    character: 'ellaria-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Oberyn’s paramour, taken at sea. Euron paraded her through King’s Landing in chains and gave her to Cersei, the gift he had promised.',
      it: 'L’amante di Oberyn, catturata in mare. Euron l’ha fatta sfilare in catene per Approdo del Re e l’ha data a Cersei, il dono che le aveva promesso.',
    },
  },
  eurTyene63: {
    character: 'tyene-sand',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'Ellaria’s daughter, taken with her mother at sea. Euron paraded the two through King’s Landing and gave them to Cersei.',
      it: 'La figlia di Ellaria, catturata in mare con la madre. Euron le ha fatte sfilare entrambe per Approdo del Re e le ha date a Cersei.',
    },
  },
  eurCersei67: {
    character: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'The queen, his ally. At the Dragonpit, after seeing the wight, Euron announced that he was taking his fleet home. In truth he sailed to Essos for her, to bring back the Golden Company.',
      it: 'La regina, sua alleata. Alla Fossa del Drago, dopo aver visto il non morto, Euron ha annunciato che avrebbe riportato a casa la sua flotta. In realtà è salpato per Essos per lei, a prendere la Compagnia Dorata.',
    },
  },
  eurTheon67: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Balon’s son, at the Dragonpit with Daenerys’s party. Euron threatened to kill Yara unless Theon yielded to him, and Theon answered his taunts.',
      it: 'Il figlio di Balon, alla Fossa del Drago con la delegazione di Daenerys. Euron ha minacciato di uccidere Yara se Theon non si fosse arreso a lui, e Theon ha risposto alle sue provocazioni.',
    },
  },
  eurTyrion67: {
    character: 'tyrion-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Daenerys’s Hand. At the Dragonpit Euron mocked him for a dwarf: on the Iron Islands he would have been killed at birth. Jaime, then Cersei, ordered Euron to sit down.',
      it: 'Il Primo Cavaliere di Daenerys. Alla Fossa del Drago Euron lo ha deriso per la sua statura: alle Isole di Ferro lo avrebbero ucciso alla nascita. Jaime, poi Cersei, hanno ordinato a Euron di sedersi.',
    },
  },
  eurTyrion72: {
    character: 'tyrion-lannister',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Tyrion Lannister, who came to the Dragonpit as Daenerys’s Hand. There Euron mocked him for a dwarf: on the Iron Islands he would have been killed at birth. Jaime, then Cersei, ordered Euron to sit down.',
      it: 'Tyrion Lannister, venuto alla Fossa del Drago come Primo Cavaliere di Daenerys. Lì Euron lo ha deriso per la sua statura: alle Isole di Ferro lo avrebbero ucciso alla nascita. Jaime, poi Cersei, hanno ordinato a Euron di sedersi.',
    },
  },
  eurDaenerys67: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy queen', it: 'Regina nemica' },
    summary: {
      en: 'The dragon queen. Leaving the Dragonpit, Euron told her to go back to her island and come find him when they were the last two alive.',
      it: 'La regina dei draghi. Andandosene dalla Fossa del Drago, Euron le ha detto di tornare sulla sua isola e di venirlo a cercare quando fossero rimasti vivi solo loro due.',
    },
  },
  eurDaenerys72: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Daenerys Targaryen. Leaving the Dragonpit, Euron told her to go back to her island and come find him when they were the last two alive.',
      it: 'Daenerys Targaryen. Andandosene dalla Fossa del Drago, Euron le ha detto di tornare sulla sua isola e di venirlo a cercare quando fossero rimasti vivi solo loro due.',
    },
  },
  eurJon67: {
    character: 'jon-snow',
    type: { en: 'Daenerys’s ally', it: 'Alleato di Daenerys' },
    summary: {
      en: 'Jon Snow, whose party brought a wight to the Dragonpit. Euron asked him whether the dead can swim; told no, he announced that he was going home.',
      it: 'Jon Snow. La sua delegazione ha portato un non morto alla Fossa del Drago. Euron gli ha chiesto se i morti sanno nuotare; sentito di no, ha annunciato che sarebbe tornato a casa.',
    },
  },
  eurJon72: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Jon Snow, whose party brought a wight to the Dragonpit. Euron asked him whether the dead can swim; told no, he announced that he was going home.',
      it: 'Jon Snow. La sua delegazione ha portato un non morto alla Fossa del Drago. Euron gli ha chiesto se i morti sanno nuotare; sentito di no, ha annunciato che sarebbe tornato a casa.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 8, King's Landing (#2650): Euron's season-8 snapshots, the show's
 * alone, from "Winterfell" (68) to "The Bells" (72), where Jaime kills him;
 * chapter 344 only orders each entry. Every fact is from the Game of Thrones
 * Wiki's synopses of "Winterfell" (68), "The Last of the Starks" (71) and
 * "The Bells" (72), read through its API. A card that replaces one of
 * #2634's keeps that card's opening words and type.
 */
const kingsLanding8 = {
  // "Winterfell" (68): Euron presents the Golden Company, propositions
  // Cersei as his reward, asks how he compares with Robert and Jaime, and
  // leaves boasting that he will give her a prince.
  eurCersei68: {
    character: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'The queen, his ally. Euron brought the Golden Company back from Essos for her, and asked to share her bed as his reward; she accepted. Afterwards he asked how he compared with Robert, and with Jaime, and boasted that he would give her a prince.',
      it: 'La regina, sua alleata. Euron ha riportato per lei da Essos la Compagnia Dorata, e come ricompensa le ha chiesto di dividere il letto con lei; Cersei ha accettato. Poi Euron le ha chiesto un paragone con Robert, e con Jaime, e si è vantato che le avrebbe dato un principe.',
    },
  },
  // "The Last of the Starks" (71), "After the ambush".
  eurCersei71: {
    character: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'The queen, his ally, who took him into her bed after he brought back the Golden Company. After his attack on Daenerys’s fleet she told him that the lion would rule the land, the kraken the sea, and their child all of it. Surprised, Euron looked to Qyburn, who nodded.',
      it: 'La regina, sua alleata, che lo ha preso nel suo letto dopo il ritorno con la Compagnia Dorata. Dopo l’attacco di Euron alla flotta di Daenerys, Cersei gli ha detto che il leone avrebbe regnato sulla terra, il kraken sul mare, e il loro figlio su tutto. Sorpreso, Euron ha guardato Qyburn, che ha annuito.',
    },
  },
  // "The Bells" (72). #2634's card at 72 opened "Cersei, his ally"; this one
  // keeps those words and its type.
  eurCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Cersei, his ally. Euron brought the Golden Company back from Essos for her, and she took him into her bed. After his attack on Daenerys’s fleet she told him that the lion would rule the land, the kraken the sea, and their child all of it.',
      it: 'Cersei, sua alleata. Euron ha riportato per lei da Essos la Compagnia Dorata, e Cersei lo ha preso nel suo letto. Dopo l’attacco di Euron alla flotta di Daenerys, Cersei gli ha detto che il leone avrebbe regnato sulla terra, il kraken sul mare, e il loro figlio su tutto.',
    },
  },
  // "The Bells" (72): Drogon burns the Iron Fleet and Euron jumps into the
  // sea; below the Red Keep he meets Jaime, refuses to help save Cersei, and
  // dies of the wound Jaime gives him, claiming to have killed Jaime.
  eurJaime72: {
    character: 'jaime-lannister',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Cersei’s brother. Below the Red Keep, as the city burned, Jaime came upon Euron and asked his help to save Cersei. Euron answered that she was lost and fought him, wounding him again and again, until Jaime ran him through. Euron died smiling, claiming to have killed Jaime.',
      it: 'Il fratello di Cersei. Sotto la Fortezza Rossa, mentre la città bruciava, Jaime si è imbattuto in Euron e gli ha chiesto di aiutarlo a salvare Cersei. Euron ha risposto che Cersei era perduta e ha affrontato Jaime, ferendolo più volte, finché Jaime lo ha trafitto con la spada. Euron è morto sorridendo, sostenendo di aver ucciso Jaime.',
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
    // Stage 6 (#1963), the show: "The Red Woman" (51) to "The Winds of
    // Winter" (60), where he dies; the books: Cersei I (326) and Cersei II
    // (337).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.hsMargaery51,
        kingsLanding6.hsUnella51,
        kingsLanding6.hsCersei51,
        kingsLanding.hsLoras46,
        kingsLanding.hsLancel47,
      ],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.hsJaime52,
        kingsLanding6.hsMargaery51,
        kingsLanding6.hsUnella51,
        kingsLanding6.hsCersei51,
        kingsLanding.hsLoras46,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.hsTommen53,
        kingsLanding6.hsJaime52,
        kingsLanding6.hsMargaery51,
        kingsLanding6.hsUnella51,
        kingsLanding6.hsCersei51,
      ],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.hsMargaery54,
        kingsLanding6.hsTommen53,
        kingsLanding6.hsJaime52,
        kingsLanding6.hsLoras54,
        kingsLanding6.hsCersei51,
      ],
    },
    {
      episode: 56,
      chapter: 326,
      source: 'episode',
      value: [
        kingsLanding6.hsTommen56,
        kingsLanding6.hsMargaery56,
        kingsLanding6.hsJaime56,
        kingsLanding6.hsLoras54,
        kingsLanding.hsOlenna47,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.hsLoras60,
        kingsLanding6.hsMargaery60,
        kingsLanding6.hsCersei60,
        kingsLanding6.hsLancel60,
        kingsLanding6.hsTommen60,
      ],
    },
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.hsCersei326,
        kingsLanding6.hsMargaery326,
        kingsLanding6.hsUnella326,
        kingsLanding.hsOsney269,
        kingsLanding.hsTommen262,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'chapter',
      value: [
        kingsLanding6.hsCersei337,
        kingsLanding6.hsMargaery326,
        kingsLanding6.hsUnella326,
        kingsLanding.hsOsney269,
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
    // Stage 6 (#1963), books only: Cersei I (326).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.osnCersei326,
        kingsLanding6.osnMargaery326,
        kingsLanding.osnHighSparrow269,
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
    // Older stale cards (#2720), Cersei I (326): Cersei is no longer regent.
    // Episode 48 only orders the entry; the page copies the one before, one
    // card swapped.
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding.aurCersei326,
        kingsLanding.aurMace269,
        kingsLanding.aurLoras262,
        kingsLanding.aurPycelle243,
      ],
    },
    // Older stale cards (#2720), the Epilogue (344): Pycelle is killed. Episode
    // 60 only orders the entry; the page copies the one before, one card
    // swapped.
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding.aurCersei326,
        kingsLanding.aurMace269,
        kingsLanding.aurLoras262,
        kingsLanding.aurPycelle344,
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
    // Stage 6 (#1963), books only: Cersei I (326).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.ortMargaery326,
        kingsLanding6.ortCersei326,
        kingsLanding.ortTaena269,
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
    // Stage 6 (#1963), books only: Cersei I (326) and the epilogue (344).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.harKevan326,
        kingsLanding6.harCersei326,
        kingsLanding6.harMace326,
        kingsLanding6.harPycelle326,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding6.harKevan344,
        kingsLanding6.harPycelle344,
        kingsLanding6.harMace326,
        kingsLanding6.harCersei326,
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
  // Books only: Jaime II (242), his gate; Cersei I of A Dance with Dragons
  // (326), Kevan's council; the Epilogue (344), Kevan's death (#2506).
  'paxter-redwyne': [
    {
      episode: 42,
      chapter: 242,
      source: 'chapter',
      value: [kingsLanding.paxCersei242, kingsLanding.paxJaime242],
    },
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [kingsLanding.paxKevan326, kingsLanding.paxMace326],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [kingsLanding.paxKevan344, kingsLanding.paxMace326],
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
    // Stage 6 (#1963), books only: Cersei I (326).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.falCersei326,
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
    // Older stale cards (#2720), Cersei I (326): Cersei is no longer regent.
    // Episode 48 only orders the entry; the page copies the one before, one
    // card swapped.
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding.balBronn258,
        kingsLanding.balFalyse258,
        kingsLanding.balCersei326,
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
    // Stage 6 (#1963), books only: Cersei I (326).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.bbCersei326,
        kingsLanding6.bbMargaery326,
        kingsLanding.bbHighSparrow269,
        kingsLanding.bbQyburn269,
      ],
    },
  ],
  // Winterfell (#1862). The show alone: "Kill the Boy" (45), her gate.
  // Her book gate, Reek III (304), only orders it.
  'walda-frey': [
    {
      episode: 45,
      chapter: 304,
      source: 'episode',
      value: [winterfell.walRoose45, winterfell.walRamsay45],
    },
    // Stage 6 (#1965), the show: "Home" (52), ordered at 344; the books: Reek
    // III (304) and Theon I (323), ordered at 55 and 51. See the `north6`
    // block.
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [north6.waRoose52, north6.waRamsay52, north6.waWolkan52],
    },
    // Stage 6 (#1965), the books: Reek III (304) and Theon I (323). See the
    // `north6` block.
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [north6.waRoose304, north6.waRamsay304],
    },
    {
      episode: 51,
      chapter: 323,
      source: 'chapter',
      value: [north6.waLittleWalder323, north6.waRoose323, north6.waRamsay304],
    },
  ],
  // Books only: Sansa I (236), his gate, Alayne I (249) and Alayne II (267),
  // each ordered at episode 49.
  'lothor-brune': [
    {
      episode: 49,
      chapter: 236,
      source: 'chapter',
      value: [
        winterfell.lotPetyr236,
        winterfell.lotSansa236,
        winterfell.lotOswell236,
        winterfell.lotRobin236,
        winterfell.lotMarillion236,
      ],
    },
    {
      episode: 49,
      chapter: 249,
      source: 'chapter',
      value: [
        winterfell.lotPetyr249,
        winterfell.lotLyn249,
        winterfell.lotSansa236,
        winterfell.lotOswell236,
        winterfell.lotRobin236,
      ],
    },
    {
      episode: 49,
      chapter: 267,
      source: 'chapter',
      value: [
        winterfell.lotSansa267,
        winterfell.lotMya267,
        winterfell.lotRobin267,
        winterfell.lotPetyr249,
        winterfell.lotOswell236,
      ],
    },
  ],
  // Dorne (#1859). The show: "Sons of the Harpy" (44), his gate, to
  // "Mother's Mercy" (50). The books: The Captain of Guards (228), his gate,
  // The Queenmaker (247) and The Princess in the Tower (266).
  'doran-martell': [
    {
      episode: 44,
      chapter: 239,
      source: 'episode',
      value: [dorne.dorEllaria44, dorne.dorOberyn44, dorne.dorMyrcella44],
    },
    {
      episode: 46,
      chapter: 247,
      source: 'episode',
      value: [
        dorne.dorTrystane46,
        dorne.dorMyrcella46,
        dorne.dorAreo46,
        dorne.dorEllaria46,
        dorne.dorJaime46,
      ],
    },
    {
      episode: 49,
      chapter: 310,
      source: 'episode',
      value: [
        dorne.dorJaime49,
        dorne.dorTrystane49,
        dorne.dorMyrcella49,
        dorne.dorEllaria49,
        dorne.dorObara49,
      ],
    },
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        dorne.dorMyrcella50,
        dorne.dorEllaria50,
        dorne.dorTrystane50,
        dorne.dorJaime50,
        dorne.dorObara49,
      ],
    },
    {
      episode: 44,
      chapter: 228,
      source: 'chapter',
      value: [
        dorne.dorObara228,
        dorne.dorNymeria228,
        dorne.dorTyene228,
        dorne.dorAreo228,
        dorne.dorArianne228,
      ],
    },
    {
      episode: 46,
      chapter: 247,
      source: 'chapter',
      value: [
        dorne.dorArianne247,
        dorne.dorAreo247,
        dorne.dorMyrcella247,
        dorne.dorObara228,
        dorne.dorTyene228,
      ],
    },
    {
      episode: 49,
      chapter: 266,
      source: 'chapter',
      value: [
        dorne.dorArianne266,
        dorne.dorMyrcella266,
        dorne.dorGerold266,
        dorne.dorBalon266,
        dorne.dorAreo247,
      ],
    },
    // Stage 6 (#1971). The show: "The Red Woman" (51), where he dies and
    // keeps the cards he died with. The books: The Watcher (310).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        dorne6.dorEllaria51,
        dorne6.dorAreo51,
        dorne6.dorTrystane51,
        dorne6.dorMyrcella51,
      ],
    },
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.dorArianne310,
        dorne6.dorBalon310,
        dorne6.dorObara310,
        dorne6.dorNymeria310,
        dorne6.dorTyene310,
      ],
    },
  ],
  // The show: "Unbowed, Unbent, Unbroken" (46), his gate, and "The Dance
  // of Dragons" (49). The books: The Captain of Guards (228), his gate, and
  // The Queenmaker (247).
  'areo-hotah': [
    {
      episode: 46,
      chapter: 247,
      source: 'episode',
      value: [
        dorne.areDoran46,
        dorne.areJaime46,
        dorne.areBronn46,
        dorne.areEllaria46,
        dorne.areObara46,
      ],
    },
    {
      episode: 49,
      chapter: 310,
      source: 'episode',
      value: [
        dorne.areDoran49,
        dorne.areJaime49,
        dorne.areBronn49,
        dorne.areEllaria49,
        dorne.areObara49,
      ],
    },
    // Older stale cards (#2718), the show’s, "Mother’s Mercy" (50): Myrcella leaves Dorne and dies.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        dorne.areDoran49,
        dorne.areJaime50,
        dorne.areBronn49,
        dorne.areEllaria49,
        dorne.areObara49,
      ],
    },
    {
      episode: 46,
      chapter: 228,
      source: 'chapter',
      value: [
        dorne.areDoran228,
        dorne.areObara228,
        dorne.areTyene228,
        dorne.areNymeria228,
        dorne.areArys228,
      ],
    },
    {
      episode: 46,
      chapter: 247,
      source: 'chapter',
      value: [
        dorne.areDoran247,
        dorne.areArys247,
        dorne.areArianne247,
        dorne.areGerold247,
        dorne.areObara228,
      ],
    },
    // Stage 6 (#1971). The show: "The Red Woman" (51), where he dies and
    // keeps the cards he died with. The books: The Watcher (310).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [dorne6.areDoran51, dorne6.areEllaria51, dorne.areObara49],
    },
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.areDoran310,
        dorne6.areBalon310,
        dorne6.areObara310,
        dorne6.areArianne310,
        dorne6.areEllaria310,
      ],
    },
  ],
  // Show only: "Unbowed, Unbent, Unbroken" (46), his gate, "The Dance of
  // Dragons" (49) and "Mother's Mercy" (50).
  'trystane-martell': [
    {
      episode: 46,
      chapter: 247,
      source: 'episode',
      value: [
        dorne.tryMyrcella46,
        dorne.tryDoran46,
        dorne.tryBronn46,
        dorne.tryJaime46,
      ],
    },
    {
      episode: 49,
      chapter: 310,
      source: 'episode',
      value: [
        dorne.tryMyrcella49,
        dorne.tryDoran49,
        dorne.tryBronn49,
        dorne.tryJaime49,
      ],
    },
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        dorne.tryMyrcella50,
        dorne.tryDoran49,
        dorne.tryJaime50,
        dorne.tryBronn49,
      ],
    },
    // Stage 6 (#1971): "The Red Woman" (51), where he dies, ordered at
    // The Watcher (310), as his status is.
    {
      episode: 51,
      chapter: 310,
      source: 'episode',
      value: [dorne6.tryObara51, dorne6.tryMyrcella51, dorne6.tryDoran51],
    },
  ],
  // The show: "Sons of the Harpy" (44), her gate, to "The Dance of Dragons"
  // (49), where she is freed; she has no card on Myrcella then, so none goes
  // stale at 50. The books: The Captain of Guards (228), her gate, which
  // ends with her in the Spear Tower for the rest of the stage.
  'obara-sand': [
    {
      episode: 44,
      chapter: 239,
      source: 'episode',
      value: [
        dorne.obaEllaria44,
        dorne.obaOberyn44,
        dorne.obaJaime44,
        dorne.obaMyrcella44,
        dorne.obaDoran44,
      ],
    },
    {
      episode: 46,
      chapter: 247,
      source: 'episode',
      value: [
        dorne.obaJaime46,
        dorne.obaMyrcella46,
        dorne.obaEllaria46,
        dorne.obaAreo46,
        dorne.obaBronn46,
      ],
    },
    {
      episode: 47,
      chapter: 266,
      source: 'episode',
      value: [
        dorne.obaBronn47,
        dorne.obaJaime46,
        dorne.obaMyrcella46,
        dorne.obaEllaria46,
        dorne.obaAreo46,
      ],
    },
    {
      episode: 49,
      chapter: 310,
      source: 'episode',
      value: [
        dorne.obaDoran49,
        dorne.obaEllaria49,
        dorne.obaAreo49,
        dorne.obaBronn49,
      ],
    },
    {
      episode: 44,
      chapter: 228,
      source: 'chapter',
      value: [
        dorne.obaDoran228,
        dorne.obaAreo228,
        dorne.obaOberyn228,
        dorne.obaNymeria228,
        dorne.obaTyene228,
      ],
    },
    // Stage 6 (#1971). The show: "The Red Woman" (51), ordered at The
    // Watcher (310) as her role is, and "The Winds of Winter" (60). The
    // books: The Watcher (310), where she is freed.
    {
      episode: 51,
      chapter: 310,
      source: 'episode',
      value: [
        dorne6.obaTrystane51,
        dorne6.obaEllaria51,
        dorne6.obaDoran51,
        dorne6.obaAreo51,
        dorne6.obaBronn51,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        dorne6.obaOlenna60,
        dorne6.obaVarys60,
        dorne6.obaEllaria60,
        dorne6.obaTrystane51,
        dorne6.obaDoran51,
      ],
    },
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.obaDoran310,
        dorne6.obaBalon310,
        dorne6.obaGerold310,
        dorne6.obaNymeria310,
        dorne6.obaTyene310,
      ],
    },
  ],
  // Books only: The Captain of Guards (228), her gate. The Spear Tower holds
  // her for the rest of the stage.
  'nymeria-sand': [
    {
      episode: 42,
      chapter: 228,
      source: 'chapter',
      value: [
        dorne.nymDoran228,
        dorne.nymOberyn228,
        dorne.nymObara228,
        dorne.nymTyene228,
        dorne.nymCersei228,
      ],
    },
    // Stage 6 (#1971): The Watcher (310), where she is freed.
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.nymDoran310,
        dorne6.nymMyrcella310,
        dorne6.nymObara310,
        dorne6.nymTyene310,
        dorne.nymCersei228,
      ],
    },
  ],
  // Books only: The Captain of Guards (228), her gate, as Nymeria's.
  'tyene-sand': [
    {
      episode: 42,
      chapter: 228,
      source: 'chapter',
      value: [
        dorne.tyeDoran228,
        dorne.tyeAreo228,
        dorne.tyeOberyn228,
        dorne.tyeMyrcella228,
        dorne.tyeNymeria228,
      ],
    },
    // Stage 6 (#1971): The Watcher (310), where she is freed.
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.tyeDoran310,
        dorne6.tyeMyrcella310,
        dorne6.tyeNymeria310,
        dorne6.tyeObara310,
        dorne.tyeOberyn228,
      ],
    },
    // The show's, at her gate (#2599): "The Queen's Justice" (63).
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        dorne7.tyeEllaria63,
        dorne7.tyeOberyn63,
        dorne7.tyeCersei63,
        dorne7.tyeEuron63,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Cersei dies in the Red Keep.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        dorne7.tyeEllaria63,
        dorne7.tyeOberyn63,
        dorne7.tyeCersei72,
        dorne7.tyeEuron63,
      ],
    },
  ],
  // Books only: The Captain of Guards (228), her gate, The Soiled Knight
  // (239), The Queenmaker (247), her capture, and The Princess in the Tower
  // (266).
  'arianne-martell': [
    {
      episode: 42,
      chapter: 228,
      source: 'chapter',
      value: [dorne.ariDoran228, dorne.ariTyene228],
    },
    {
      episode: 44,
      chapter: 239,
      source: 'chapter',
      value: [
        dorne.ariArys239,
        dorne.ariDoran239,
        dorne.ariMyrcella239,
        dorne.ariTyene239,
        dorne.ariAreo239,
      ],
    },
    {
      episode: 46,
      chapter: 247,
      source: 'chapter',
      value: [
        dorne.ariMyrcella247,
        dorne.ariArys247,
        dorne.ariGerold247,
        dorne.ariAreo247,
        dorne.ariDoran247,
      ],
    },
    {
      episode: 49,
      chapter: 266,
      source: 'chapter',
      value: [
        dorne.ariDoran266,
        dorne.ariMyrcella266,
        dorne.ariGerold266,
        dorne.ariArys266,
        dorne.ariBalon266,
      ],
    },
    // Stage 6 (#1971): The Watcher (310), where she is free again.
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.ariDoran310,
        dorne6.ariBalon310,
        dorne6.ariMyrcella310,
        dorne6.ariGerold310,
        dorne6.ariArys310,
      ],
    },
  ],
  // Books only: The Queenmaker (247), his gate, and The Princess in the
  // Tower (266), which tells his blow.
  'gerold-dayne': [
    {
      episode: 46,
      chapter: 247,
      source: 'chapter',
      value: [
        dorne.gerArianne247,
        dorne.gerMyrcella247,
        dorne.gerArys247,
        dorne.gerAreo247,
      ],
    },
    {
      episode: 49,
      chapter: 266,
      source: 'chapter',
      value: [
        dorne.gerMyrcella266,
        dorne.gerArianne266,
        dorne.gerArys247,
        dorne.gerAreo266,
      ],
    },
    // Stage 6 (#1971): The Watcher (310), which sends Ser Balon after him,
    // and the epilogue (344), where Balon is hunting him.
    {
      episode: 51,
      chapter: 310,
      source: 'chapter',
      value: [
        dorne6.gerArianne310,
        dorne6.gerBalon310,
        dorne.gerMyrcella266,
        dorne.gerArys247,
        dorne.gerAreo266,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        dorne6.gerBalon344,
        dorne6.gerArianne310,
        dorne.gerMyrcella266,
        dorne.gerArys247,
        dorne.gerAreo266,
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
    // Stage 6 (#1967), the books.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [braavos6.waifArya272],
    },
    {
      episode: 53,
      chapter: 317,
      source: 'chapter',
      value: [braavos6.waifArya317],
    },
    {
      episode: 49,
      chapter: 336,
      source: 'chapter',
      value: [braavos6.waifArya336],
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
    // Stage 6 (#1967): an opening on each side, then the books.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [braavos6.bruArya51],
    },
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [braavos6.bruArya272],
    },
    {
      episode: 53,
      chapter: 317,
      source: 'chapter',
      value: [braavos6.bruArya317],
    },
    {
      episode: 49,
      chapter: 336,
      source: 'chapter',
      value: [braavos6.bruArya336],
    },
  ],
  // The Wall (#1861): Olly and Denys Mallister in the show; Xhondo, Pate,
  // Marwyn and Alleras in the books.
  // Show only: "High Sparrow" (43), his gate, "Hardhome" (48) and "Mother's
  // Mercy" (50). Their chapters only order them, from his own 279.
  'olly': [
    {
      episode: 43,
      chapter: 279,
      source: 'episode',
      value: [wall.olJon43, wall.olJanos43],
    },
    {
      episode: 48,
      chapter: 341,
      source: 'episode',
      value: [wall.olSam48, wall.olTormund48, wall.olJon48, wall.olJanos43],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [
        wall.olJon50,
        wall.olAlliser50,
        wall.olTormund48,
        wall.olSam48,
        wall.olJanos43,
      ],
    },
    // Stage 6, the Wall (#1964): "The Red Woman" (51), with Sam gone south.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.olJonLate51,
        wall.olAlliser50,
        wall.olTormund48,
        wall6.olSam52,
        wall.olJanos43,
      ],
    },
    // Stage 6, the Wall (#1964): "Home" (52) and his hanging in
    // "Oathbreaker" (53). See `wall6`.
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.olTormund52,
        wall6.olAlliser52,
        wall6.olJon52,
        wall6.olSam52,
        wall.olJanos43,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.olJon53,
        wall6.olAlliser53,
        wall6.olTormund52,
        wall6.olSam52,
        wall.olJanos43,
      ],
    },
  ],
  // Show only: the choosing in "The House of Black and White" (42), his gate.
  'denys-mallister': [
    {
      episode: 42,
      chapter: 222,
      source: 'episode',
      value: [wall.dnJon42, wall.dnAlliser42, wall.dnAemon42],
    },
    // Aemon's death (47) and the mutiny (50) reach the card from afar: Denys
    // is in neither episode.
    {
      episode: 47,
      chapter: 261,
      source: 'episode',
      value: [wall.dnJon42, wall.dnAlliser42, wall.dnAemon47],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [wall.dnJon50, wall.dnAlliser42, wall.dnAemon47],
    },
    // Stage 6, the Wall (#1964): Jon's death (51), his waking (52) and his
    // leaving the Watch (53) reach the card from afar. Denys is in none of
    // them.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [wall6.dnJonLate51, wall.dnAlliser42, wall.dnAemon47],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [wall6.dnJon52, wall.dnAlliser42, wall.dnAemon47],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [wall6.dnJon53, wall.dnAlliser42, wall.dnAemon47],
    },
  ],
  // Books only: Samwell III (252), his gate, and Samwell IV (261). Their
  // episodes only order them, from his own 42.
  'xhondo': [
    { episode: 43, chapter: 252, source: 'chapter', value: [wall.xhSam252] },
    {
      episode: 47,
      chapter: 261,
      source: 'chapter',
      value: [wall.xhSam261, wall.xhAemon261, wall.xhGilly261],
    },
  ],
  // Books only. The prologue (226) names no other filed character; Samwell V
  // (271), where Alleras opens, gives Pate the acolyte he drank with on his
  // last night.
  'pate': [
    {
      episode: 50,
      chapter: 271,
      source: 'chapter',
      value: [wall.paAlleras271],
    },
  ],
  // Books only: Samwell V (271), his gate.
  'marwyn': [
    {
      episode: 50,
      chapter: 271,
      source: 'chapter',
      value: [
        wall.mwSam271,
        wall.mwAlleras271,
        wall.mwAemon271,
        wall.mwDaenerys271,
      ],
    },
  ],
  // Books only: Samwell V (271), his gate.
  'alleras': [
    {
      episode: 50,
      chapter: 271,
      source: 'chapter',
      value: [wall.alrSam271, wall.alrMarwyn271, wall.alrPate271],
    },
  ],
  // The Riverlands and the Iron Islands (#1865). Every entry is the books'
  // (A Feast for Crows); its episode only orders it, from the record's own
  // show gate on (see the `riverlands` block).
  // Books only: Brienne III (240), his gate; Brienne IV (246), the
  // Whispers; Brienne V (251), Hyle leaves Lord Tarly; Brienne VII (263),
  // the inn; Brienne VIII (268), Lady Stoneheart.
  'hyle-hunt': [
    {
      episode: 57,
      chapter: 240,
      source: 'chapter',
      value: [riverlands.hylBrienne240],
    },
    {
      episode: 57,
      chapter: 246,
      source: 'chapter',
      value: [riverlands.hylBrienne246, riverlands.hylPodrick246],
    },
    {
      episode: 57,
      chapter: 251,
      source: 'chapter',
      value: [riverlands.hylBrienne251, riverlands.hylPodrick251],
    },
    {
      episode: 58,
      chapter: 263,
      source: 'chapter',
      value: [riverlands.hylBrienne263, riverlands.hylPodrick251],
    },
    {
      episode: 58,
      chapter: 268,
      source: 'chapter',
      value: [
        riverlands.hylCatelyn268,
        riverlands.hylBrienne268,
        riverlands.hylPodrick268,
      ],
    },
  ],
  // Books only: Brienne III (240), his gate, and Brienne IV (246), where
  // he is killed. His page keeps the cards he dies with.
  'nimble-dick': [
    {
      episode: 57,
      chapter: 240,
      source: 'chapter',
      value: [riverlands.nimBrienne240],
    },
    {
      episode: 57,
      chapter: 246,
      source: 'chapter',
      value: [riverlands.nimBrienne246, riverlands.nimPodrick246],
    },
  ],
  // The books: The Iron Captain (244), his gate; The Drowned Man (245);
  // The Reaver (255). His show gate is "The Door" (55), and his show cards
  // are #1970's.
  'euron-greyjoy': [
    {
      episode: 55,
      chapter: 244,
      source: 'chapter',
      value: [
        riverlands.eurVictarion244,
        riverlands.eurAeron244,
        riverlands.eurAsha244,
        riverlands.eurBalon244,
      ],
    },
    {
      episode: 55,
      chapter: 245,
      source: 'chapter',
      value: [
        riverlands.eurAsha245,
        riverlands.eurVictarion245,
        riverlands.eurAeron245,
        riverlands.eurBalon244,
      ],
    },
    {
      episode: 55,
      chapter: 255,
      source: 'chapter',
      value: [
        riverlands.eurVictarion255,
        riverlands.eurDaenerys255,
        riverlands.eurAsha255,
        riverlands.eurAeron255,
      ],
    },
    // Stage 6 (#1970), the show: "The Door" (55), his gate, ordered by The
    // Drowned Man (245).
    {
      episode: 55,
      chapter: 245,
      source: 'episode',
      value: [
        riverlands6.eurBalon55,
        riverlands6.eurYara55,
        riverlands6.eurTheon55,
        riverlands6.eurAeron55,
        riverlands6.eurDaenerys55,
      ],
    },
    // Stage 7, King's Landing (#2614), the show: "Dragonstone" (61) to "The
    // Dragon and the Wolf" (67).
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.eurCersei61,
        kingsLanding7.eurJaime61,
        riverlands6.eurYara55,
        riverlands6.eurTheon55,
        riverlands6.eurBalon55,
      ],
    },
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.eurYara62,
        kingsLanding7.eurTheon62,
        kingsLanding7.eurEllaria62,
        kingsLanding7.eurObara62,
        kingsLanding7.eurCersei61,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.eurCersei63,
        kingsLanding7.eurJaime63,
        kingsLanding7.eurEllaria63,
        kingsLanding7.eurTyene63,
        kingsLanding7.eurYara62,
      ],
    },
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding7.eurCersei67,
        kingsLanding7.eurTheon67,
        kingsLanding7.eurTyrion67,
        kingsLanding7.eurDaenerys67,
        kingsLanding7.eurJon67,
      ],
    },
    // Season 8, King's Landing (#2650), "Winterfell" (68): he brings the
    // Golden Company to Cersei, and she takes him to bed.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding8.eurCersei68,
        kingsLanding7.eurTheon67,
        kingsLanding7.eurTyrion67,
        kingsLanding7.eurDaenerys67,
        kingsLanding7.eurJon67,
      ],
    },
    // "The Last of the Starks" (71): Cersei tells him of their child.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding8.eurCersei71,
        kingsLanding7.eurTheon67,
        kingsLanding7.eurTyrion67,
        kingsLanding7.eurDaenerys67,
        kingsLanding7.eurJon67,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Jaime kills Euron; his death snapshot
    // keeps his cards, reworded to stay true through 73.
    // #2650: he fights Jaime below the Red Keep. Theon leaves his page for
    // the five-card cap.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding8.eurCersei72,
        kingsLanding8.eurJaime72,
        kingsLanding7.eurTyrion72,
        kingsLanding7.eurDaenerys72,
        kingsLanding7.eurJon72,
      ],
    },
  ],
  // Books only: Jaime V (259), her gate.
  'genna-lannister': [
    {
      episode: 57,
      chapter: 259,
      source: 'chapter',
      value: [
        riverlands.genJaime259,
        riverlands.genEmmon259,
        riverlands.genTywin259,
        riverlands.genCersei259,
      ],
    },
    // Jaime VII (270, #1970): the siege is over, and her cards on Jaime and
    // Emmon are told in the past.
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands6.genJaime270,
        riverlands6.genEmmon270,
        riverlands.genTywin259,
        riverlands6.genCersei270,
      ],
    },
  ],
  // Books only: Jaime V (259), his gate, and Jaime VII (270).
  'emmon-frey': [
    {
      episode: 57,
      chapter: 259,
      source: 'chapter',
      value: [
        riverlands.emmJaime259,
        riverlands.emmGenna259,
        riverlands.emmPetyr259,
      ],
    },
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands.emmJaime270,
        riverlands.emmEdmure270,
        riverlands6.emmGenna270,
        riverlands.emmPetyr259,
      ],
    },
  ],
  // Books only: Jaime V (259), his gate, and Jaime VII (270).
  'daven-lannister': [
    {
      episode: 57,
      chapter: 259,
      source: 'chapter',
      value: [
        riverlands.davJaime259,
        riverlands.davRyman259,
        riverlands.davEmmon259,
        riverlands.davBrynden259,
        riverlands.davEdmure259,
      ],
    },
    {
      episode: 58,
      chapter: 264,
      source: 'chapter',
      value: [
        riverlands.davJaime259,
        riverlands.davRyman264,
        riverlands.davEmmon259,
        riverlands.davBrynden259,
        riverlands.davEdmure264,
      ],
    },
    {
      episode: 58,
      chapter: 270,
      source: 'chapter',
      value: [
        riverlands.davJaime270,
        riverlands.davBrynden270,
        riverlands.davEdmure270,
        riverlands.davEmmon270,
        riverlands.davRyman270,
      ],
    },
  ],
  // Meereen (#1863). Show only: "Sons of the Harpy" (44), his gate, "Kill
  // the Boy" (45), "The Gift" (47) and "The Dance of Dragons" (49), where he
  // dies. Their chapters only order them.
  'hizdahr-zo-loraq': [
    {
      episode: 44,
      chapter: 283,
      source: 'episode',
      value: [meereen.hizDaenerys44],
    },
    {
      episode: 45,
      chapter: 295,
      source: 'episode',
      value: [
        meereen.hizDaenerys45,
        meereen.hizBarristan45,
        meereen.hizRhaegal45,
      ],
    },
    {
      episode: 47,
      chapter: 315,
      source: 'episode',
      value: [
        meereen.hizDaenerys47,
        meereen.hizBarristan45,
        meereen.hizRhaegal45,
      ],
    },
    {
      episode: 49,
      chapter: 324,
      source: 'episode',
      value: [
        meereen.hizDaenerys49,
        meereen.hizDaario49,
        meereen.hizBarristan49,
        meereen.hizRhaegal49,
      ],
    },
    // Stage 6, the books (#1968), from Daenerys I (274), his book gate. The
    // show’s Hizdahr keeps the cards he died with at 49.
    {
      episode: 51,
      chapter: 274,
      source: 'chapter',
      value: [meereen6.hizDaenerys274],
    },
    {
      episode: 52,
      chapter: 283,
      source: 'chapter',
      value: [meereen6.hizDaenerys283],
    },
    {
      episode: 58,
      chapter: 295,
      source: 'chapter',
      value: [meereen6.hizDaenerys295, meereen6.hizSkahaz295],
    },
    {
      episode: 54,
      chapter: 308,
      source: 'chapter',
      value: [meereen6.hizDaenerys308, meereen6.hizSkahaz295],
    },
    {
      episode: 56,
      chapter: 315,
      source: 'chapter',
      value: [meereen6.hizDaenerys315, meereen6.hizSkahaz295],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [meereen6.hizDaenerys322, meereen6.hizSkahaz322],
    },
    {
      episode: 58,
      chapter: 324,
      source: 'chapter',
      value: [
        meereen6.hizDaenerys324,
        meereen6.hizDrogon324,
        meereen6.hizBelwas324,
        meereen6.hizSkahaz322,
      ],
    },
    {
      episode: 58,
      chapter: 327,
      source: 'chapter',
      value: [
        meereen6.hizBarristan327,
        meereen6.hizDaenerys324,
        meereen6.hizDrogon324,
        meereen6.hizBelwas324,
        meereen6.hizSkahaz322,
      ],
    },
    {
      episode: 60,
      chapter: 339,
      source: 'chapter',
      value: [
        meereen6.hizBarristan339,
        meereen6.hizDaenerys324,
        meereen6.hizDrogon324,
        meereen6.hizBelwas324,
        meereen6.hizSkahaz322,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
