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
 * Beyond the Wall (#1966): the Night King, the show's alone, at his gate,
 * "The Door" (55), ordered at 344. Facts from the Game of Thrones Wiki's
 * "The Door" and its Night King and Bran Stark pages. The captive man the
 * children turn into the first White Walker is not named as the Night King:
 * the episode leaves it open (`game-of-thrones-season-6-beyond-the-wall.md`).
 */
const beyondTheWall = {
  nkBran55: {
    character: 'bran-stark',
    type: { en: 'Marked boy', it: 'Ragazzo marchiato' },
    summary: {
      en: 'A boy who goes into a vision alone and walks among the army of the dead. The Night King sees Bran there and grabs his arm. The mark it leaves lets the dead into the cave that hid Bran.',
      it: 'Un ragazzo che entra da solo in una visione e cammina tra l’esercito dei morti. Lì il Re della Notte vede Bran e gli afferra il braccio. Il segno che gli lascia apre ai morti la grotta che nascondeva Bran.',
    },
  },
  nkCrow55: {
    character: 'three-eyed-crow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The old man in the roots of the cave, who has taught Bran. The Night King finds the old man there and kills him.',
      it: 'Il vecchio tra le radici della grotta, maestro di Bran. Il Re della Notte trova il vecchio lì e lo uccide.',
    },
  },
  nkMeera55: {
    character: 'meera-reed',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The girl who kills one of his White Walkers in the cave with a dragonglass spear, then gets away with Bran.',
      it: 'La ragazza che nella grotta uccide uno dei suoi Estranei con una lancia di vetro di drago, poi fugge con Bran.',
    },
  },
  nkHodor55: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The man who holds a door shut against the dead so that Bran can get away. The dead kill Hodor at the door.',
      it: 'L’uomo che tiene chiusa una porta contro i morti perché Bran possa fuggire. I morti uccidono Hodor alla porta.',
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
  // The show only: "The Door" (55), his gate, ordered at 344 (#1966).
  'night-king': [
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        beyondTheWall.nkBran55,
        beyondTheWall.nkCrow55,
        beyondTheWall.nkMeera55,
        beyondTheWall.nkHodor55,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
