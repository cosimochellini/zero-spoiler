import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 6 files (#1943), one cast group
 * per child, King's Landing first (#1963). Chapters are the site's absolute
 * ones: A Dance with Dragons' chapter N (prologue 0) is 272 + N, its
 * epilogue 344.
 *
 * An entry without `source` reads in both media; a fact one medium alone
 * tells sits in an entry of its own, whose other number only orders it. A
 * show entry is ordered by the Dance chapter its episode adapts (the Game of
 * Thrones Wiki's "In the books" lists): 326, Cersei I, for "Blood of My
 * Blood" (56), and 344, the epilogue, for "Oathbreaker" (53) and "The Winds
 * of Winter" (60); an episode no Dance chapter adapts sits at 344, past the
 * books. A book entry is ordered by the episode that adapts its chapter: 48
 * for Cersei I (326), 50 for Cersei II (337) and 60 for the epilogue (344),
 * or the owner's episode gate when that is later.
 *
 * A returning character's stage-6 snapshots stay in the relationships file
 * of the module that first filed it (`season-1.relationships.ts` to
 * `season-5.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // Unella, the show: "The Red Woman" (51), her gate, "Book of the
  // Stranger" (54), "The Broken Man" (57) and "The Winds of Winter" (60)
  // (Game of Thrones Wiki, Unella and the episode pages).
  unMargaery51: {
    character: 'margaery-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The young queen, held in a cell under the Great Sept. Unella reads to her of sin and tells her to confess before she asks after Loras. When Margaery insists, Unella moves to strike her.',
      it: 'La giovane regina, rinchiusa in una cella sotto il Grande Tempio di Baelor. Unella le legge passi sul peccato e le dice di confessare prima di chiedere di Loras. Quando Margaery insiste, Unella fa per colpirla.',
    },
  },
  unHighSparrow51: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon she serves. He stops her as she moves to strike Margaery and sends her to the Faith’s other prisoners. Once Unella is gone, he tells Margaery that the septa at times takes her devotion too far.',
      it: 'L’Alto Septon che serve. La ferma mentre fa per colpire Margaery e la manda dagli altri prigionieri della Fede. Uscita Unella, dice a Margaery che a volte la septa esagera con la devozione.',
    },
  },
  unCersei51: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The king’s mother, whom Unella kept in a cell, offering water only for a confession. On the walk of atonement Unella followed her through the city, ringing a bell and crying shame.',
      it: 'La madre del re, che Unella teneva in cella offrendole acqua solo in cambio di una confessione. Durante la camminata dell’espiazione Unella la seguiva per la città, suonando una campana e gridando vergogna.',
    },
  },
  unMargaery54: {
    character: 'margaery-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The young queen in her charge, at whom Unella reads the Book of the Stranger. Unella takes Margaery from her cell to talk with the High Sparrow.',
      it: 'La giovane regina affidata a Unella, che le legge addosso il Libro dello Sconosciuto. Unella porta Margaery dalla cella a parlare con l’Alto Passero.',
    },
  },
  unMargaery57: {
    character: 'margaery-tyrell',
    type: { en: 'Queen under watch', it: 'Regina sorvegliata' },
    summary: {
      en: 'The young queen, who now speaks as a convert and is back beside the king. Unella sits in on her every meeting. When Olenna insults the septa, Margaery defends Unella as a true friend and teacher.',
      it: 'La giovane regina, che ora parla da convertita ed è tornata accanto al re. Unella assiste a ogni suo incontro. Quando Olenna insulta la septa, Margaery difende Unella come una vera amica e maestra.',
    },
  },
  unOlenna57: {
    character: 'olenna-tyrell',
    type: { en: 'Queen’s grandmother', it: 'Nonna della regina' },
    summary: {
      en: 'Margaery’s grandmother. Olenna insults the septa and threatens to call in the Tyrell guards, but Unella does not leave Margaery’s side.',
      it: 'La nonna di Margaery. Olenna insulta la septa e minaccia di chiamare le guardie dei Tyrell, ma Unella non si allontana da Margaery.',
    },
  },
  unCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Captor', it: 'Carceriera' },
    summary: {
      en: 'The woman she kept in a cell and followed through the city. After the Great Sept burns, Cersei has Unella strapped to a table in the Red Keep’s dungeons, wakes the septa with wine and mocks her with a confession of Cersei’s own crimes. Then Cersei leaves Unella to Ser Gregor, crying shame as she goes.',
      it: 'La donna che teneva in cella e che ha seguito per la città. Dopo che il Grande Tempio di Baelor brucia, Cersei fa legare Unella a un tavolo nelle segrete della Fortezza Rossa, sveglia la septa con il vino e la schernisce confessandole i propri crimini. Poi Cersei lascia Unella a ser Gregor e se ne va gridando vergogna.',
    },
  },
  unGregor60: {
    character: 'gregor-clegane',
    type: { en: 'Torturer', it: 'Torturatore' },
    summary: {
      en: 'The giant knight who guards Cersei. In the dungeon he takes off his helm, and Unella screams as Cersei leaves the two of them alone.',
      it: 'Il cavaliere gigantesco che fa da guardia a Cersei. Nella segreta si toglie l’elmo, e Unella urla mentre Cersei li lascia soli.',
    },
  },
  unHighSparrow60: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon she served, burned to death when wildfire destroys the Great Sept.',
      it: 'L’Alto Septon che serviva, morto bruciato quando l’altofuoco distrugge il Grande Tempio di Baelor.',
    },
  },
  unMargaery60: {
    character: 'margaery-tyrell',
    type: { en: 'Queen she watched', it: 'Regina che sorvegliava' },
    summary: {
      en: 'The young queen she watched over, killed when the Great Sept burns.',
      it: 'La giovane regina che sorvegliava, morta quando il Grande Tempio di Baelor brucia.',
    },
  },
  // Unella, the books: Cersei I (326), her gate, and Cersei II (337) (A Wiki
  // of Ice and Fire, Chapters 54 and 65 and Unella).
  unCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The queen held in a cell of the Great Sept. Unella and two other septas keep her from sleep until Cersei asks to confess. Unella takes her before the High Septon and writes the confession down.',
      it: 'La regina rinchiusa in una cella del Grande Tempio di Baelor. Unella e altre due septa non la lasciano dormire finché Cersei non chiede di confessarsi. Unella la porta davanti all’Alto Septon e mette per iscritto la confessione.',
    },
  },
  unHighSparrow326: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who hears Cersei’s confession and has Unella stay to record it.',
      it: 'L’Alto Septon, che ascolta la confessione di Cersei e fa restare Unella per metterla per iscritto.',
    },
  },
  unKevan326: {
    character: 'kevan-lannister',
    type: { en: 'Visitor', it: 'Visitatore' },
    summary: {
      en: 'Cersei’s uncle, the Lord Regent. Once the High Septon allows Cersei visitors, Unella summons Kevan to her.',
      it: 'Lo zio di Cersei, lord reggente. Quando l’Alto Septon concede visite a Cersei, Unella va a chiamare Kevan.',
    },
  },
  unCersei337: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The queen, who has confessed to the High Septon. On the morning of her walk of atonement Unella has the silent sisters shave her, then goes with the septas who lead Cersei, naked, from the Great Sept to the Red Keep.',
      it: 'La regina, che si è confessata all’Alto Septon. La mattina della camminata dell’espiazione Unella la fa rasare dalle sorelle silenziose, poi va con le septa che conducono Cersei, nuda, dal Grande Tempio di Baelor alla Fortezza Rossa.',
    },
  },
  // Robert Strong, books only: Cersei II (337), his gate, and the epilogue
  // (344) (A Wiki of Ice and Fire, Chapter 65, Epilogue and Robert Strong).
  // Nothing here says who he might be: the epilogue's suspicions are only
  // Kevan's thoughts.
  rsCersei337: {
    character: 'cersei-lannister',
    type: { en: 'Queen he champions', it: 'Regina che difende' },
    summary: {
      en: 'The queen, who collapses in the Red Keep’s yard at the end of her walk of atonement. He lifts her and carries her inside, and Qyburn presents him to her as her champion.',
      it: 'La regina, che crolla nel cortile della Fortezza Rossa alla fine della camminata dell’espiazione. Lui la solleva e la porta dentro, e Qyburn lo presenta alla regina come il campione che combatterà per lei.',
    },
  },
  rsQyburn337: {
    character: 'qyburn',
    type: { en: 'Patron', it: 'Patrono' },
    summary: {
      en: 'The queen’s man, who presents him to Cersei as a new knight of the Kingsguard. Ser Robert, Qyburn says, has taken a vow of silence.',
      it: 'L’uomo della regina, che lo presenta a Cersei come nuovo cavaliere della Guardia reale. Ser Robert, dice Qyburn, ha fatto voto di silenzio.',
    },
  },
  rsKevan337: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'The Lord Regent, who waits in the yard and orders the fallen queen covered.',
      it: 'Il lord reggente, che aspetta nel cortile e ordina di coprire la regina caduta a terra.',
    },
  },
  rsCersei344: {
    character: 'cersei-lannister',
    type: { en: 'Queen he champions', it: 'Regina che difende' },
    summary: {
      en: 'The queen, who chooses trial by combat and names him her champion.',
      it: 'La regina, che sceglie il processo per combattimento e nomina lui suo campione.',
    },
  },
  rsKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'The Lord Regent, who tells the small council that Ser Robert will fight for Cersei, and silences their doubts about the knight. That night Varys kills Kevan.',
      it: 'Il lord reggente, che annuncia al concilio ristretto che ser Robert combatterà per Cersei e mette a tacere i dubbi sul cavaliere. Quella notte Varys uccide Kevan.',
    },
  },
  rsMace344: {
    character: 'mace-tyrell',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'The Hand of the King, who demands to know who Ser Robert is and where he comes from.',
      it: 'Il Primo Cavaliere del re, che pretende di sapere chi sia ser Robert e da dove venga.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Winterfell and the North (#1965): Wolkan, Harald, Lyanna, Wylla,
 * Barbrey and Arnolf, each from its gate.
 */
const north = {
  // Wolkan, the show.
  woRamsay51: {
    character: 'ramsay-snow',
    type: { en: 'Lord’s son', it: 'Figlio del lord' },
    summary: {
      en: 'Roose’s son, who mourns Myranda: she was the one who did not fear him. Ramsay has her body fed to the hounds.',
      it: 'Il figlio di Roose, che piange Myranda: lei era l’unica a non avere paura di lui. Ramsay fa dare il corpo di lei in pasto ai cani.',
    },
  },
  woMyranda51: {
    character: 'myranda',
    type: { en: 'Ramsay’s late lover', it: 'Defunta amante di Ramsay' },
    summary: {
      en: 'Ramsay’s lover, dead from a fall from the walls. Wolkan asks whether to bury her or burn her.',
      it: 'L’amante di Ramsay, morta cadendo dalle mura. Wolkan chiede se seppellirla o bruciarla.',
    },
  },
  woRoose52: {
    character: 'roose-bolton',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Lord Bolton, to whom he brings word that Walda has a son. Ramsay stabs Roose before his eyes.',
      it: 'Lord Bolton, a cui Wolkan porta la notizia che Walda ha avuto un figlio. Ramsay pugnala Roose sotto gli occhi di Wolkan.',
    },
  },
  woRamsay52: {
    character: 'ramsay-snow',
    type: { en: 'Lord Bolton', it: 'Lord Bolton' },
    summary: {
      en: 'Roose’s son and killer, who takes his place as Lord Bolton. Wolkan obeys Ramsay’s order to send word that enemies poisoned Roose.',
      it: 'Il figlio e assassino di Roose, che ne prende il posto come lord Bolton. Wolkan obbedisce all’ordine di Ramsay di far sapere che dei nemici hanno avvelenato Roose.',
    },
  },
  woWalda52: {
    character: 'walda-frey',
    type: { en: 'Late Lady Bolton', it: 'Defunta Lady Bolton' },
    summary: {
      en: 'Roose’s wife, who gives birth to a son. Ramsay feeds her and the baby to his hounds.',
      it: 'La moglie di Roose, che dà alla luce un figlio. Ramsay dà lei e il bambino in pasto ai propri cani.',
    },
  },
  woRamsay59: {
    character: 'ramsay-snow',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Roose’s son and killer, the lord he served. Jon Snow beats Ramsay at Winterfell, and Ramsay is fed to his own hounds.',
      it: 'Il figlio e assassino di Roose, il lord che Wolkan ha servito. Jon Snow sconfigge Ramsay a Grande Inverno, e Ramsay viene dato in pasto ai suoi stessi cani.',
    },
  },
  // Harald, the show.
  haRamsay53: {
    character: 'ramsay-snow',
    type: { en: 'Liege', it: 'Signore' },
    summary: {
      en: 'Lord Bolton, to whom he has sworn House Karstark. Harald was there when Ramsay stabbed Roose.',
      it: 'Lord Bolton, a cui Harald ha giurato fedeltà per Casa Karstark. Harald era presente quando Ramsay ha pugnalato Roose.',
    },
  },
  haSmalljon53: {
    character: 'smalljon-umber',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'The lord of Last Hearth, who reminds him that the Karstarks share Stark blood, and taunts him when Rickon is brought in.',
      it: 'Il lord di Ultimo Focolare, che gli ricorda che i Karstark hanno sangue degli Stark e lo schernisce quando viene portato dentro Rickon.',
    },
  },
  haRickard53: {
    character: 'rickard-karstark',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, beheaded by Robb Stark. Harald will never follow a Stark again.',
      it: 'Suo padre, decapitato da Robb Stark. Harald non seguirà mai più uno Stark.',
    },
  },
  haJon53: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Eddard Stark’s bastard son. Harald warned Roose that Jon is still a threat to the Boltons.',
      it: 'Il figlio bastardo di Eddard Stark. Harald ha avvertito Roose che Jon è ancora una minaccia per i Bolton.',
    },
  },
  haRoose53: {
    character: 'roose-bolton',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Lord Bolton, whom Ramsay killed in front of him.',
      it: 'Lord Bolton, che Ramsay ha ucciso davanti a Harald.',
    },
  },
  haRamsay59: {
    character: 'ramsay-snow',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Lord Bolton, beside whom Harald rides to the parley with Jon. In the battle Ramsay’s archers loose on friend and foe alike.',
      it: 'Lord Bolton, al cui fianco Harald va alla trattativa con Jon. In battaglia gli arcieri di Ramsay tirano su amici e nemici.',
    },
  },
  haJon59: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The bastard Harald rides out to meet in battle. Harald leads the Bolton horse against Jon, who stands alone on the field.',
      it: 'Il bastardo che Harald va ad affrontare in battaglia. Harald guida la cavalleria dei Bolton contro Jon, rimasto solo in mezzo al campo.',
    },
  },
  haSmalljon59: {
    character: 'smalljon-umber',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Umber, beside him at the parley before the battle.',
      it: 'Lord Umber, al fianco di Harald durante la trattativa prima della battaglia.',
    },
  },
  // Lyanna, the show.
  lyJon57: {
    character: 'jon-snow',
    type: { en: 'Petitioner', it: 'Postulante' },
    summary: {
      en: 'Eddard Stark’s bastard son, who asks her for men against Ramsay. She tells him he is a Snow.',
      it: 'Il figlio bastardo di Eddard Stark, che le chiede uomini contro Ramsay. Lei gli dice che è uno Snow.',
    },
  },
  lySansa57: {
    character: 'sansa-stark',
    type: { en: 'Petitioner', it: 'Postulante' },
    summary: {
      en: 'Eddard Stark’s daughter, who tries to flatter her. Lyanna tells her she is a Bolton.',
      it: 'La figlia di Eddard Stark, che cerca di lusingarla. Lyanna le dice che è una Bolton.',
    },
  },
  lyDavos57: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'Stannis’s former Hand, who wins her over by warning of the dead beyond the Wall. She pledges sixty-two men.',
      it: 'L’ex Primo Cavaliere di Stannis, che la convince parlandole dei morti oltre la Barriera. Lei promette sessantadue uomini.',
    },
  },
  lyMaege57: {
    character: 'maege-mormont',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, killed fighting for Robb Stark.',
      it: 'Sua madre, uccisa combattendo per Robb Stark.',
    },
  },
  lyJeor57: {
    character: 'jeor-mormont',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the late Lord Commander of the Night’s Watch, under whom Jon served.',
      it: 'Suo zio, il defunto Lord Comandante dei Guardiani della notte, sotto il quale Jon ha servito.',
    },
  },
  lyJon60: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Eddard Stark’s blood, bastard or not. Before the lords she names him her king.',
      it: 'Sangue di Eddard Stark, bastardo o no. Davanti ai lord Lyanna lo riconosce come suo re.',
    },
  },
  lyWyman60: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, whom Lyanna shames for ignoring the Starks’ call, though his son was murdered at the Red Wedding.',
      it: 'Lord Manderly, che Lyanna svergogna per aver ignorato la chiamata degli Stark, anche se suo figlio è stato assassinato alle Nozze Rosse.',
    },
  },
  lyRobett60: {
    character: 'robett-glover',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Glover, whom she reminds of the oath he swore to House Stark.',
      it: 'Lord Glover, a cui Lyanna ricorda il giuramento fatto a Casa Stark.',
    },
  },
  // Barbrey, the books.
  bdRoose304: {
    character: 'roose-bolton',
    type: { en: 'Warden of the North', it: 'Protettore del Nord' },
    summary: {
      en: 'Lord Bolton, who brings Theon before her at Barrowton as Theon Greyjoy.',
      it: 'Lord Bolton, che a Città delle Tombe le presenta Theon come Theon Greyjoy.',
    },
  },
  bdRamsay304: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Roose’s bastard, whom she hates. She holds him responsible for the death of Roose’s trueborn son Domeric, Roose says.',
      it: 'Il bastardo di Roose, che lei odia. Lo ritiene responsabile della morte di Domeric, il figlio legittimo di Roose, dice Roose.',
    },
  },
  bdTheon304: {
    character: 'theon-greyjoy',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Theon Greyjoy, so broken that she asks Roose whether he has gone mad.',
      it: 'Theon Greyjoy, così distrutto che lei chiede a Roose se sia impazzito.',
    },
  },
  bdTheon309: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon, to whom she speaks frankly at the wedding feast of her distrust of Lord Manderly, the Boltons and the maesters.',
      it: 'Theon, a cui al banchetto di nozze Barbrey parla apertamente della propria diffidenza verso lord Manderly, i Bolton e i maestri.',
    },
  },
  bdWyman309: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, at the wedding feast, whom she does not trust.',
      it: 'Lord Manderly, al banchetto di nozze, di cui Barbrey non si fida.',
    },
  },
  bdJeyne309: {
    character: 'jeyne-poole',
    type: { en: 'Bride', it: 'Sposa' },
    summary: {
      en: 'The girl wed to Ramsay as Arya Stark.',
      it: 'La ragazza sposata a Ramsay come Arya Stark.',
    },
  },
  bdTheon313: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon, who shows her into the crypts. She asks him to make Ramsay treat his bride better, and tells him that Brandon Stark loved her though he was betrothed to Catelyn Tully.',
      it: 'Theon, che la accompagna nelle cripte. Lei gli chiede di convincere Ramsay a trattare meglio la sposa, e gli racconta che Brandon Stark la amava pur essendo promesso a Catelyn Tully.',
    },
  },
  bdEddard313: {
    character: 'eddard-stark',
    type: { en: 'Old grudge', it: 'Vecchio rancore' },
    summary: {
      en: 'Lord Eddard, whom Barbrey blames for her husband’s death in the rebellion. Eddard buried Lord Dustin in Dorne; she means to feed Eddard’s bones to her dogs.',
      it: 'Lord Eddard, che Barbrey incolpa della morte di suo marito durante la ribellione. Eddard ha sepolto lord Dustin a Dorne; lei intende dare le ossa di Eddard ai suoi cani.',
    },
  },
  bdJeyne313: {
    character: 'jeyne-poole',
    type: { en: 'Bride', it: 'Sposa' },
    summary: {
      en: 'The girl wed to Ramsay as Arya. Her tears, Lady Dustin warns, will do the Boltons more harm than Stannis can.',
      it: 'La ragazza sposata a Ramsay come Arya. Le sue lacrime, avverte lady Dustin, faranno ai Bolton più danno di quanto possa fare Stannis.',
    },
  },
  bdTheon318: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon, whom she and Lord Ryswell clear of the killings: he is too broken to have done them.',
      it: 'Theon, che lei e lord Ryswell scagionano dagli omicidi: è troppo distrutto per averli commessi.',
    },
  },
  bdWyman318: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, whom the Freys blame for their missing kin. She helps keep the quarrel from coming to a duel.',
      it: 'Lord Manderly, che i Frey accusano per i loro parenti scomparsi. Lei aiuta a evitare che la lite finisca in un duello.',
    },
  },
  // Arnolf, the books.
  akRamsay284: {
    character: 'ramsay-snow',
    type: { en: 'Roose’s heir', it: 'Erede di Roose' },
    summary: {
      en: 'Lord Ramsay, who mocks Reek before his guests at the Dreadfort, Arnolf among them.',
      it: 'Lord Ramsay, che a Forte Terrore deride Reek davanti ai suoi ospiti, tra cui Arnolf.',
    },
  },
  akTheon284: {
    character: 'theon-greyjoy',
    type: { en: 'Stark’s former ward', it: 'Ex pupillo di Stark' },
    summary: {
      en: 'The broken man Ramsay calls Reek, whom Arnolf knows for Stark’s former ward.',
      it: 'L’uomo distrutto che Ramsay chiama Reek, in cui Arnolf riconosce l’ex pupillo di Stark.',
    },
  },
  akStannis304: {
    character: 'stannis-baratheon',
    type: { en: 'King he baits', it: 'Re che inganna' },
    summary: {
      en: 'The king he has baited toward a trap at the Dreadfort. He means to turn on Stannis at Winterfell, as Roose tells Ramsay.',
      it: 'Il re che Arnolf ha attirato verso una trappola a Forte Terrore. Arnolf intende tradire Stannis a Grande Inverno, come Roose dice a Ramsay.',
    },
  },
  akRoose304: {
    character: 'roose-bolton',
    type: { en: 'Secret ally', it: 'Alleato segreto' },
    summary: {
      en: 'Lord Bolton, with whom he is secretly allied.',
      it: 'Lord Bolton, con cui Arnolf è segretamente alleato.',
    },
  },
  akStannis334: {
    character: 'stannis-baratheon',
    type: { en: 'King he baits', it: 'Re che inganna' },
    summary: {
      en: 'The snowbound king, whose camp he joins with his men. Rumour has it Arnolf may hold Winterfell for Stannis.',
      it: 'Il re bloccato dalla neve, al cui campo Arnolf si unisce con i suoi uomini. Si dice che Arnolf potrebbe tenere Grande Inverno per Stannis.',
    },
  },
  akTheon334: {
    character: 'theon-greyjoy',
    type: { en: 'Stark’s former ward', it: 'Ex pupillo di Stark' },
    summary: {
      en: 'Theon Greyjoy, brought to Stannis’s camp from Winterfell with a girl.',
      it: 'Theon Greyjoy, portato al campo di Stannis da Grande Inverno insieme a una ragazza.',
    },
  },
  // Wylla, the books.
  wyWyman301: {
    character: 'wyman-manderly',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'Her grandfather. Before his court she speaks up for Ser Davos, refuses the Frey match and reminds the hall of the Manderlys’ oaths to the Starks, until her mother pulls her out. Wyman later tells Davos how brave she was.',
      it: 'Suo nonno. Davanti alla corte del nonno Wylla prende le parti di ser Davos, rifiuta il matrimonio con un Frey e ricorda alla sala i giuramenti dei Manderly agli Stark, finché la madre non la porta fuori. In seguito Wyman dice a Davos quanto lei sia stata coraggiosa.',
    },
  },
  wyDavos301: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'Stannis’s Hand, whom her grandfather condemned before the court. He is alive after all: another man’s head was put on the gate in his place.',
      it: 'Il Primo Cavaliere di Stannis, che suo nonno ha condannato davanti alla corte. È vivo dopotutto: sulla porta è stata messa la testa di un altro uomo al suo posto.',
    },
  },
} satisfies Record<string, Relationship>

export const season6Relationships = {
  // King's Landing (#1963). The show: "The Red Woman" (51), her gate, to
  // "The Winds of Winter" (60). The books: Cersei I (326), her gate, and
  // Cersei II (337). The two media give her different prisoners, so each
  // has its own entries.
  'unella': [
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unMargaery51,
        kingsLanding.unHighSparrow51,
        kingsLanding.unCersei51,
      ],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unMargaery54,
        kingsLanding.unHighSparrow51,
        kingsLanding.unCersei51,
      ],
    },
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unMargaery57,
        kingsLanding.unOlenna57,
        kingsLanding.unHighSparrow51,
        kingsLanding.unCersei51,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unCersei60,
        kingsLanding.unGregor60,
        kingsLanding.unHighSparrow60,
        kingsLanding.unMargaery60,
      ],
    },
    // Her book entries sit at her episode gate (51), which floors the
    // number that orders them.
    {
      episode: 51,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding.unCersei326,
        kingsLanding.unHighSparrow326,
        kingsLanding.unKevan326,
      ],
    },
    {
      episode: 51,
      chapter: 337,
      source: 'chapter',
      value: [
        kingsLanding.unCersei337,
        kingsLanding.unHighSparrow326,
        kingsLanding.unKevan326,
      ],
    },
  ],
  // Books only: Cersei II (337), his gate, and the epilogue (344).
  'robert-strong': [
    {
      episode: 50,
      chapter: 337,
      source: 'chapter',
      value: [
        kingsLanding.rsCersei337,
        kingsLanding.rsQyburn337,
        kingsLanding.rsKevan337,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding.rsCersei344,
        kingsLanding.rsKevan344,
        kingsLanding.rsMace344,
        kingsLanding.rsQyburn337,
      ],
    },
  ],
  'wolkan': [
    // Show only: "The Red Woman" (51), his gate, "Home" (52) and "Battle of
    // the Bastards" (59), at his record's chapter, 344 (Game of Thrones Wiki,
    // Wolkan and the episode pages). He has no scene after "Home" in the
    // season; the 59 entry only marks the end of the lord he served.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [north.woRamsay51, north.woMyranda51],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        north.woRoose52,
        north.woRamsay52,
        north.woWalda52,
        north.woMyranda51,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        north.woRamsay59,
        north.woRoose52,
        north.woWalda52,
        north.woMyranda51,
      ],
    },
  ],
  'harald-karstark': [
    // Show only: "Oathbreaker" (53), his gate, and "Battle of the Bastards"
    // (59), at his record's chapter, 344 (Game of Thrones Wiki, Harald
    // Karstark and the episode pages). His scene in "Home" (52) comes before
    // his gate; the 53 cards say what a viewer knows there.
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        north.haRamsay53,
        north.haSmalljon53,
        north.haRickard53,
        north.haJon53,
        north.haRoose53,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        north.haRamsay59,
        north.haJon59,
        north.haSmalljon59,
        north.haRickard53,
      ],
    },
  ],
  'lyanna-mormont': [
    // Show only: "The Broken Man" (57), her gate, and "The Winds of Winter"
    // (60), at her record's chapter, 344 (Game of Thrones Wiki, Lyanna Mormont
    // and the episode pages).
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        north.lyJon57,
        north.lySansa57,
        north.lyDavos57,
        north.lyMaege57,
        north.lyJeor57,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        north.lyJon60,
        north.lyWyman60,
        north.lyRobett60,
        north.lyDavos57,
        north.lyMaege57,
      ],
    },
  ],
  'barbrey-dustin': [
    // Books only: Reek III (304), her gate, The Prince of Winterfell (309),
    // The Turncloak (313) and A Ghost in Winterfell (318), each ordered by the
    // season-6 episode that lists it or by the stage's pace, floored at her
    // episode gate (55) (A Wiki of Ice and Fire, Chapters 32, 37, 41 and 46).
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [north.bdRoose304, north.bdRamsay304, north.bdTheon304],
    },
    {
      episode: 60,
      chapter: 309,
      source: 'chapter',
      value: [
        north.bdTheon309,
        north.bdWyman309,
        north.bdJeyne309,
        north.bdRoose304,
        north.bdRamsay304,
      ],
    },
    {
      episode: 56,
      chapter: 313,
      source: 'chapter',
      value: [
        north.bdTheon313,
        north.bdEddard313,
        north.bdJeyne313,
        north.bdRoose304,
        north.bdRamsay304,
      ],
    },
    {
      episode: 55,
      chapter: 318,
      source: 'chapter',
      value: [
        north.bdTheon318,
        north.bdWyman318,
        north.bdEddard313,
        north.bdRoose304,
        north.bdRamsay304,
      ],
    },
  ],
  'arnolf-karstark': [
    // Books only: Reek I (284), his gate, Reek III (304) and The Sacrifice
    // (334), ordered as his role steps are (A Wiki of Ice and Fire, Chapters
    // 12, 32 and 62).
    {
      episode: 53,
      chapter: 284,
      source: 'chapter',
      value: [north.akRamsay284, north.akTheon284],
    },
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [north.akStannis304, north.akRoose304, north.akTheon284],
    },
    {
      episode: 54,
      chapter: 334,
      source: 'chapter',
      value: [north.akStannis334, north.akRoose304, north.akTheon334],
    },
  ],
  'wylla-manderly': [
    // Books only: Davos IV (301), her gate, at her episode gate (60). The
    // entry also tells her part in Davos III (291), which comes before her
    // gate (A Wiki of Ice and Fire, Chapters 19 and 29 and Wylla Manderly).
    {
      episode: 60,
      chapter: 301,
      source: 'chapter',
      value: [north.wyWyman301, north.wyDavos301],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
