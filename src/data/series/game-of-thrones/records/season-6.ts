import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 6 of the show and *A Dance with Dragons*: the sixth stage (#1937),
 * episodes 51 to 60 and site chapters 272 to 344 (the book's prologue to its
 * epilogue, the whole book). It finishes the books; seasons 7 and 8 are
 * later, show-only stages. Its places are filed (#1941); each cast group's
 * filing child (#1940) adds its new characters here. A character an earlier
 * season filed keeps its dossier and its new dated steps in the module that
 * filed it. Chapters are site chapters: A Dance with Dragons' prologue is chapter
 * 272, so its chapter N (prologue 0) is 272 + N, and its epilogue is 344.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 *
 * A book-only record's episode only orders it: it is the episode that
 * adapts the record's gate chapter (the Game of Thrones Wiki's "In the
 * books" lists), so 50 for Cersei II (337).
 */
export const season6: ThronesSaga = {
  name: { it: 'Stagione 6', en: 'Season 6' },
  heading: {
    id: 'season-6',
    summary: {
      it: 'La sesta stagione della serie e il quinto libro, A Dance with Dragons.',
      en: 'The show’s sixth season and the fifth book, A Dance with Dragons.',
    },
    visual: { art: 'season-6', tint: 'vermilion' },
  },
  dossiers: {
    // #1945: King's Landing, the Faith and the queen's trial.
    // The gate texts hold what both media tell at her gates: the show's 51
    // has her keep the imprisoned Queen Margaery and demand a confession
    // (Game of Thrones Wiki, Unella and "The Red Woman"); the books' 326 has
    // her among the septas who keep the imprisoned Queen Cersei awake until
    // she confesses (A Wiki of Ice and Fire, Chapter 54 and Unella). "A
    // queen" is true at both.
    'unella': {
      role: { it: 'Septa della Fede', en: 'Septa of the Faith' },
      log: {
        it: 'È una septa della Fede al servizio del Grande Tempio di Baelor, ad Approdo del Re. Sorveglia una regina rinchiusa nelle celle del tempio e le ripete che prima di tutto deve confessare i propri peccati.',
        en: 'She is a septa of the Faith who serves at the Great Sept of Baelor in King’s Landing. She guards a queen held in the sept’s cells and tells her that before anything else she must confess her sins.',
      },
      status: [
        { episode: 51, chapter: 326, value: 'alive' },
        // The show alone: after the Great Sept burns, Cersei has her chained
        // in the Red Keep's dungeons and leaves her to Ser Gregor, in "The
        // Winds of Winter" (episode 60). The books leave her at the Great
        // Sept; chapter 344, the epilogue the episode adapts, only orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 51,
          chapter: 326,
          value: { it: 'Fede dei Sette', en: 'Faith of the Seven' },
        },
      ],
    },
    // Books only: his log is Cersei II's (chapter 337), where he lifts Cersei
    // at the end of her walk and Qyburn presents him as the newest knight of
    // the Kingsguard and her champion, sworn to silence (A Wiki of Ice and
    // Fire, Chapter 65 and Robert Strong; Ice and Fire Wiki, Robert Strong).
    // Nothing on the page says who he might be: the epilogue's suspicions
    // are only Kevan's thoughts.
    'robert-strong': {
      role: {
        it: 'Cavaliere della Guardia reale, campione della regina',
        en: 'Knight of the Kingsguard, the queen’s champion',
      },
      log: {
        it: 'È un cavaliere gigantesco, alto quasi due metri e mezzo, in un’armatura bianca, con il volto sempre nascosto dall’elmo. Alla fine della sua espiazione la regina Cersei crolla nel cortile della Fortezza Rossa, e lui la solleva. Qyburn lo presenta alla regina come il nuovo cavaliere della Guardia reale e il campione che combatterà per lei al processo. Ha fatto voto di silenzio, dice Qyburn, finché i nemici del re non saranno morti.',
        en: 'He is a giant knight, some eight feet tall, in white armour, his face always hidden by his helm. At the end of her walk of atonement Queen Cersei collapses in the Red Keep’s yard, and he lifts her up. Qyburn presents him to the queen as the newest knight of the Kingsguard and the champion who will fight for her at her trial. He has sworn a vow of silence, Qyburn says, until the king’s enemies are dead.',
      },
      status: [
        { episode: 50, chapter: 337, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 337,
          source: 'chapter',
          value: { it: 'Guardia reale', en: 'Kingsguard' },
        },
      ],
    },
    // #1951: beyond the Wall.
    // Show only. The gate texts hold what "The Door" (episode 55) shows:
    // Bran's vision of the children of the forest turning a captive man
    // into the first White Walker, the mark he leaves on Bran's arm in
    // another vision, and his march on the cave (Game of Thrones Wiki,
    // Night King and "The Door").
    'night-king': {
      role: {
        it: 'Capo degli Estranei e dell’esercito dei morti',
        en: 'Leader of the White Walkers and the army of the dead',
      },
      log: {
        it: 'Guida gli Estranei e l’esercito dei morti oltre la Barriera. In una visione del passato lontano, Bran Stark vede i figli della foresta legare un uomo a un albero-diga e trasformarlo nel primo Estraneo: è lui. In un’altra visione Bran gli si avvicina troppo, e lui lo afferra per il braccio e gli lascia un segno. Grazie a quel segno trova la grotta dove Bran si nasconde e ci porta il suo esercito.',
        en: 'He leads the White Walkers and the army of the dead beyond the Wall. In a vision of the distant past, Bran Stark sees the children of the forest bind a man to a weirwood and turn him into the first White Walker: him. In another vision Bran comes too close to him, and he grabs Bran’s arm and leaves a mark on it. The mark lets him find the cave where Bran is hiding, and he brings his army there.',
      },
      status: [
        { episode: 55, chapter: 344, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: { it: 'Estranei', en: 'White Walkers' },
        },
      ],
    },
    // Books only. The gate texts hold Bran III (chapter 306): she is the
    // only child of the forest in the cave who speaks the Common Tongue,
    // Meera gives her the name, and she feeds Bran the weirwood paste; Bran
    // II (285) has her lead the party into the cave with a torch (A Wiki of
    // Ice and Fire, Leaf and Chapters 13 and 34).
    'leaf': {
      role: {
        it: 'Figlia della foresta nella grotta oltre la Barriera',
        en: 'Child of the forest in the cave beyond the Wall',
      },
      log: {
        it: 'È una dei figli della foresta che vivono nella grotta del corvo con tre occhi, oltre la Barriera, e l’unica lì a parlare la lingua comune. I loro veri nomi sono troppo lunghi per una lingua umana, così Bran Stark e Meera Reed danno loro dei nomi, e Meera la chiama Foglia. Ha guidato Bran e i suoi compagni dentro la grotta, scacciando i morti con una torcia. Ora aiuta il corvo con tre occhi a istruire Bran, e gli dà da mangiare una pasta di albero-diga.',
        en: 'She is one of the children of the forest who live in the cave of the three-eyed crow, beyond the Wall, and the only one there who speaks the Common Tongue. Their true names are too long for a human tongue, so Bran Stark and Meera Reed give them names, and Meera calls her Leaf. She led Bran and his companions into the cave, driving off the dead with a torch. Now she helps the three-eyed crow teach Bran, and feeds him a paste made from a weirwood.',
      },
      status: [
        { episode: 52, chapter: 306, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 52,
          chapter: 306,
          source: 'chapter',
          value: { it: 'Figli della foresta', en: 'Children of the forest' },
        },
      ],
    },
    // #1951 end.
  },
  entries: [
    // #1945: King's Landing.
    // Show: "The Red Woman" (episode 51), where the High Sparrow stops her
    // striking Queen Margaery and says aloud that Septa Unella at times
    // takes her devotion too far; the Game of Thrones Wiki's Unella page
    // says season 5 never names her on screen and the season-6 premiere is
    // the first to. Books: Cersei I of A Dance with Dragons (Chapter 54,
    // site 326), where Cersei tells Unella that she wishes to confess (A
    // Wiki of Ice and Fire, Unella and Chapter 54; the line itself is not
    // quoted, so the pin is unverified). Cersei X of A Feast for Crows (269)
    // lists her as appearing, with Margaery's wish to claw her eyes out
    // (owner check: whether a quoted line names her there).
    {
      id: 'unella',
      kind: 'character',
      revealedAtEpisode: 51,
      revealedAtChapter: 326,
      name: { it: 'Unella', en: 'Unella' },
      summary: {
        it: 'Una septa della Fede che sorveglia i prigionieri nelle celle del Grande Tempio di Baelor e li spinge a confessare.',
        en: 'A septa of the Faith who guards the prisoners in the cells of the Great Sept of Baelor and presses them to confess.',
      },
      visual: { art: 'unella', tint: 'ivory' },
    },
    // Books: Cersei II of A Dance with Dragons (Chapter 65, site 337), where
    // Qyburn introduces him to Cersei as Ser Robert Strong: "Ser Robert has
    // taken a holy vow of silence" (A Wiki of Ice and Fire, Robert Strong).
    // Feast's Cersei VII (258) and X (269) have Qyburn speak of an unnamed
    // champion. The show never says the name: its
    // giant knight of "Mother's Mercy" is Gregor Clegane's record. Episode
    // 50, which adapts Cersei II, only orders him.
    {
      id: 'robert-strong',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 337,
      name: { it: 'Robert Strong', en: 'Robert Strong' },
      summary: {
        it: 'Un cavaliere gigantesco della Guardia reale che non mostra mai il volto, campione della regina Cersei.',
        en: 'A giant knight of the Kingsguard who never shows his face, Queen Cersei’s champion.',
      },
      visual: { art: 'robert-strong', tint: 'ivory' },
    },
    // #1951: beyond the Wall. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-beyond-the-wall.md`.
    //
    // Show: "The Door" (episode 55), the first episode to say the name on
    // screen: the Game of Thrones Wiki's notes on the episode say the
    // dialogue never used it before. He is seen unnamed from "Oathkeeper"
    // (34) and at Hardhome (48), floors only. The books have no such
    // figure (their Night's King is a legend, not a character on the page),
    // so the record is the show's alone; no chapter tells it, so chapter
    // 344 only orders it. Italian: Italian Wikipedia's page "Re della
    // Notte".
    {
      id: 'night-king',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 55,
      revealedAtChapter: 344,
      name: { it: 'Re della Notte', en: 'Night King' },
      summary: {
        it: 'Il capo degli Estranei, al comando dell’esercito dei morti.',
        en: 'The leader of the White Walkers, at the head of the army of the dead.',
      },
      visual: { art: 'night-king', tint: 'ice' },
    },
    // Books: Bran III of A Dance with Dragons (site chapter 306), where the
    // children's true names are too long for the human tongue and Meera
    // calls her Leaf (A Wiki of Ice and Fire, Leaf, citing Chapter 34).
    // The naming is reported, not quoted (owner check); the stage-4
    // inventory already put her book gate here. Bran II (285) shows her
    // unnamed, a floor. Show: she appears in "The Children" (40) and in
    // "Home" (52) to "The Door" (55), but no page read has "Leaf" said
    // aloud (the Game of Thrones Wiki calls the name Bran's), so the show
    // side stays pending. "Home" (52), which lists Bran III among the
    // chapters it adapts, only orders her. Italian: "Foglia", not checked
    // against the Mondadori edition.
    {
      id: 'leaf',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 306,
      name: { it: 'Foglia', en: 'Leaf' },
      summary: {
        it: 'Una dei figli della foresta che vivono nella grotta del corvo con tre occhi, oltre la Barriera.',
        en: 'One of the children of the forest who live in the three-eyed crow’s cave, beyond the Wall.',
      },
      visual: { art: 'leaf', tint: 'green' },
    },
    // #1951 end.
    // #1941: the sixth stage's places. Each is a place a scene of the stage
    // is set in for the first time, gated at the chapter whose scene is set
    // there (the 2026-11-13 rule: a point-of-view character's close-third
    // narration names it). Season 6 visits no new place it names on screen
    // (the Tower of Joy, the three-eyed raven's cave, Runestone and Sea
    // Dragon Point are never named aloud), so every one is the books' alone
    // (`source: 'chapter'`), and its episode, the season-6 episode that
    // adapts its chapter or the one at the same point of the stage, only
    // orders it. The inventory is
    // `docs/content-provenance/game-of-thrones-season-6-places.md`.
    //
    // Tyrion III (site chapter 280): Haldon and Duck ride with Tyrion to the
    // Little Rhoyne at Ghoyan Drohe, where the Shy Maid waits (A Wiki of Ice
    // and Fire, Chapter 8, synopsis: Tyrion's narration, owner check).
    // Tyrion II (277), the Place row's road toward it and the Mentions
    // list, is the lower point. Episode 52 adapts Tyrion II.
    {
      id: 'ghoyan-drohe',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 280,
      name: { it: 'Ghoyan Drohe', en: 'Ghoyan Drohe' },
      summary: {
        it: 'Una città in rovina sulle rive di un affluente del Rhoyne, a Essos.',
        en: 'A ruined city on the banks of a branch of the Rhoyne, in Essos.',
      },
      visual: { art: 'ghoyan-drohe', tint: 'teal' },
    },
    // Davos I (site chapter 281): Davos is brought before Lord Godric
    // Borrell in his castle at Sisterton, on Sweetsister (A Wiki of Ice and
    // Fire, Chapter 9, Place row and synopsis: his narration, owner check).
    // No episode adapts it; 52 is the stage's episode at the same point.
    {
      id: 'sisterton',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 52,
      revealedAtChapter: 281,
      name: { it: 'Sisterton', en: 'Sisterton' },
      summary: {
        it: 'Un porto su una delle Tre Sorelle, isole tra il Nord e la Valle di Arryn.',
        en: 'A port town on one of the Three Sisters, islands between the North and the Vale.',
      },
      visual: { art: 'sisterton', tint: 'sand' },
    },
    // Tyrion V (site chapter 290): the Shy Maid drifts through the Sorrows
    // past the ruins of Chroyane, and stone men attack it (A Wiki of Ice and
    // Fire, Chapter 18, Place row and synopsis: Tyrion's narration, owner
    // check). The show moves the stone men to Valyria (45); 53 is the
    // stage's episode at the same point.
    {
      id: 'chroyane',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 53,
      revealedAtChapter: 290,
      name: { it: 'Chroyane', en: 'Chroyane' },
      summary: {
        it: 'Una città in rovina sul Rhoyne, spesso avvolta nella foschia.',
        en: 'A ruined city on the Rhoyne, often shrouded in mist.',
      },
      visual: { art: 'chroyane', tint: 'ice' },
    },
    // Tyrion VI (site chapter 294): the Shy Maid is docked at Selhorys, and
    // Haldon takes Tyrion into the town (A Wiki of Ice and Fire, Chapter
    // 22, Place row and synopsis: Tyrion's narration, owner check). Tyrion
    // V (290) lists it only under Mentions, the lower point. 54 is the
    // stage's episode at the same point.
    {
      id: 'selhorys',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 294,
      name: { it: 'Selhorys', en: 'Selhorys' },
      summary: {
        it: 'Una città murata sul Rhoyne, governata da Volantis.',
        en: 'A walled town on the Rhoyne, ruled from Volantis.',
      },
      visual: { art: 'selhorys', tint: 'ocher' },
    },
    // The Lost Lord (site chapter 296): Griff's party reaches the Golden
    // Company's camp at Volon Therys (A Wiki of Ice and Fire, Chapter 24,
    // Place row and synopsis: the narration, owner check). Tyrion V (290)
    // lists it only under Mentions, the lower point. 54 is the stage's
    // episode at the same point.
    {
      id: 'volon-therys',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 54,
      revealedAtChapter: 296,
      name: { it: 'Volon Therys', en: 'Volon Therys' },
      summary: {
        it: 'Una città sul Rhoyne, l’ultima tappa prima di Volantis.',
        en: 'A town on the Rhoyne, the last stop before Volantis.',
      },
      visual: { art: 'volon-therys', tint: 'yellow' },
    },
    // Jaime I (site chapter 320): Jaime arrives at Raventree Hall, besieged
    // by Lord Jonos Bracken, and parleys with Lord Tytos inside, then rides
    // to the village of Pennytree, where Brienne finds him (A Wiki of Ice
    // and Fire, Chapter 48, Place row and synopsis: Jaime's narration,
    // owner check). Episode 58 adapts the chapter's meeting with Brienne.
    // The show names neither: the Blackwoods' rising (56) names the house,
    // not the castle.
    {
      id: 'raventree-hall',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 58,
      revealedAtChapter: 320,
      name: { it: 'Raventree Hall', en: 'Raventree Hall' },
      summary: {
        it: 'Un castello delle Terre dei Fiumi, sede dei Blackwood.',
        en: 'A castle in the Riverlands, the seat of the Blackwoods.',
      },
      visual: { art: 'raventree-hall', tint: 'lavender' },
    },
    {
      id: 'pennytree',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 58,
      revealedAtChapter: 320,
      name: { it: 'Pennytree', en: 'Pennytree' },
      summary: {
        it: 'Un villaggio delle Terre dei Fiumi, che prende il nome da una vecchia quercia piena di monete.',
        en: 'A village in the Riverlands, named for an old oak studded with pennies.',
      },
      visual: { art: 'pennytree', tint: 'orange' },
    },
    // The Iron Suitor (site chapter 328): Victarion's fleet lies at anchor
    // off the Isle of Cedars (A Wiki of Ice and Fire, Chapter 56, Place row
    // and synopsis: his narration, owner check). Daenerys III (288) lists
    // it only under Mentions, the lower point. Episode 57 adapts the
    // chapter.
    {
      id: 'isle-of-cedars',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 57,
      revealedAtChapter: 328,
      name: { it: 'Isola dei Cedri', en: 'the Isle of Cedars' },
      summary: {
        it: 'Un’isola all’imbocco della Baia degli Schiavisti, deserta da quando Valyria è caduta.',
        en: 'An island at the mouth of Slaver’s Bay, deserted since the fall of Valyria.',
      },
      visual: { art: 'isle-of-cedars', tint: 'green' },
    },
    // The Griffin Reborn (site chapter 333): the Golden Company lands at
    // Cape Wrath and takes Griffin's Roost (A Wiki of Ice and Fire, Chapter
    // 61, Place row and synopsis: Jon Connington's narration, owner check).
    // Lower points: Tyrion V (290) under Mentions, and The Lost Lord (296),
    // whose synopsis names it only as the lord's old title; the gate takes
    // the scene. 59 is the stage's episode at the same point.
    {
      id: 'griffins-roost',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 59,
      revealedAtChapter: 333,
      name: { it: 'Posatoio del Grifone', en: 'Griffin’s Roost' },
      summary: {
        it: 'Un castello delle Terre della Tempesta, sede della casa Connington.',
        en: 'A castle in the Stormlands, the seat of House Connington.',
      },
      visual: { art: 'griffins-roost', tint: 'azure' },
    },
    // #1941 end.
  ],
}

/**
 * The log entry of every season-6 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_5_PLACES` has season 5's (#1941).
 */
export const SEASON_6_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  // #1941: the sixth stage's places. A cast group filed later adds its own
  // characters to `filedHere`.
  'ghoyan-drohe': {
    form: 'ruin',
    region: 'essos',
    landmark: {
      it: 'Archi spezzati di un’antica città in riva all’acqua',
      en: 'Broken arches of an old city at the water’s edge',
    },
    log: {
      it: 'Tyrion Lannister ci viene portato da Pentos, e sale su una barca che lo aspetta sul fiume.',
      en: 'Tyrion Lannister is brought here from Pentos, and boards a boat that is waiting for him on the river.',
    },
    filedHere: [],
  },
  'sisterton': {
    form: 'town',
    region: 'the-vale',
    landmark: {
      it: 'Un tozzo castello di pietra sopra strade di fango e capanne dal tetto di paglia',
      en: 'A squat stone castle above mud streets and thatched hovels',
    },
    log: {
      it: 'Davos Seaworth viene portato qui davanti al signore dell’isola, che lo lascia proseguire per Porto Bianco.',
      en: 'Davos Seaworth is brought here before the island’s lord, who lets him go on to White Harbor.',
    },
    filedHere: [],
  },
  'chroyane': {
    form: 'ruin',
    region: 'essos',
    landmark: {
      it: 'Un ponte spezzato e le torri di un palazzo nella foschia',
      en: 'A broken bridge and a palace’s towers in the mist',
    },
    log: {
      it: 'La barca di Tyrion Lannister passa tra le sue rovine nella foschia, e alcuni uomini di pietra saltano a bordo.',
      en: 'Tyrion Lannister’s boat drifts past its ruins in the mist, and stone men leap aboard.',
    },
    filedHere: [],
  },
  'selhorys': {
    form: 'town',
    region: 'essos',
    landmark: {
      it: 'Mura cittadine con una porta sopra le banchine del fiume',
      en: 'A town wall with a gate above the river quays',
    },
    log: {
      it: 'La barca che porta Tyrion Lannister attracca qui, e Tyrion entra in città per avere notizie di Daenerys Targaryen.',
      en: 'The boat carrying Tyrion Lannister docks here, and Tyrion goes into the town for news of Daenerys Targaryen.',
    },
    filedHere: [],
  },
  'volon-therys': {
    form: 'town',
    region: 'essos',
    landmark: {
      it: 'Tende di mercenari sotto uno stendardo di drappo d’oro, fuori dalle mura',
      en: 'Sellsword tents under a cloth-of-gold banner, outside the walls',
    },
    log: {
      it: 'La Compagnia Dorata è accampata fuori città, e i passeggeri della barca da cui è caduto Tyrion Lannister la raggiungono qui.',
      en: 'The Golden Company is camped outside the town, and the passengers of the boat Tyrion Lannister fell from join it here.',
    },
    filedHere: [],
  },
  'raventree-hall': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Un enorme albero-diga morto sopra mura coperte di muschio',
      en: 'A huge dead weirwood above mossy walls',
    },
    log: {
      it: 'Jaime Lannister ci arriva per porre fine all’assedio dei Bracken, e il signore del castello si arrende a lui.',
      en: 'Jaime Lannister comes here to end the Brackens’ siege, and the lord of the castle yields to him.',
    },
    filedHere: [],
  },
  'pennytree': {
    form: 'town',
    region: 'the-riverlands',
    landmark: {
      it: 'Una grande quercia con monete di rame inchiodate al tronco',
      en: 'A great oak with copper pennies nailed to its trunk',
    },
    log: {
      it: 'Jaime Lannister si ferma qui sulla via del ritorno da Raventree Hall, e Brienne di Tarth lo trova.',
      en: 'Jaime Lannister stops here on his way back from Raventree Hall, and Brienne of Tarth finds him.',
    },
    filedHere: [],
  },
  'isle-of-cedars': {
    form: 'island',
    region: 'essos',
    landmark: {
      it: 'Cedri e piramidi a gradoni in rovina sulla riva',
      en: 'Cedars and ruined step pyramids on the shore',
    },
    log: {
      it: 'La flotta di Victarion Greyjoy si raduna al largo dell’isola, diretta a Meereen.',
      en: 'Victarion Greyjoy’s fleet gathers off the island on its way to Meereen.',
    },
    filedHere: [],
  },
  'griffins-roost': {
    form: 'castle',
    region: 'the-stormlands',
    landmark: {
      it: 'Un castello su una scogliera sopra il mare',
      en: 'A castle on a cliff above the sea',
    },
    log: {
      it: 'La Compagnia Dorata sbarca nei dintorni e prende il castello di sorpresa, con poche perdite.',
      en: 'The Golden Company lands nearby and takes the castle by surprise, with few losses.',
    },
    filedHere: [],
  },
  // #1941 end.
}
