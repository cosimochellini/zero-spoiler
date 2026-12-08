import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 5 of the show and *A Feast for Crows*: the fifth stage (#1834),
 * episodes 41 to 50 and site chapters 226 to 271 (the book's prologue to its
 * chapter 45, the whole book). *A Dance with Dragons* (sites 272–344) waits
 * for stage 6. No records filed yet; each cast group's filing child adds its
 * new characters here. A character an earlier season filed keeps its
 * dossier and its new dated steps in the module that filed it. Chapters are
 * site chapters: A Feast for Crows' prologue is chapter 226, so its chapter
 * N (prologue 0) is 226 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 */
export const season5: ThronesSaga = {
  name: { it: 'Stagione 5', en: 'Season 5' },
  heading: {
    id: 'season-5',
    summary: {
      it: 'La quinta stagione della serie e il quarto libro, A Feast for Crows.',
      en: 'The show’s fifth season and the fourth book, A Feast for Crows.',
    },
    visual: { art: 'season-5', tint: 'teal' },
  },
  dossiers: {
    // #1843: Dorne. A books-only record's episode only orders it: the one
    // that adapts its gate chapter (the Game of Thrones Wiki's "In the
    // books" lists), so 42 for The Captain of Guards (228) and 46 for The
    // Queenmaker (247). The show-only Trystane's chapter orders him the same
    // way, by The Queenmaker, which "Unbowed, Unbent, Unbroken" adapts.
    'doran-martell': {
      role: { it: 'Principe di Dorne', en: 'Prince of Dorne' },
      log: {
        it: 'La gotta gli ha tolto l’uso delle gambe. Non vuole la guerra per la morte del fratello Oberyn, ucciso in un processo per singolar tenzone: per la legge non è un omicidio. Chi era più vicino a Oberyn vuole vendetta sui Lannister, e Doran la nega.',
        en: 'Gout has taken the use of his legs. He will not go to war over the death of his brother Oberyn, who was killed in a trial by combat: by law, that is no murder. Those closest to Oberyn want vengeance on the Lannisters, and Doran refuses them.',
      },
      status: [{ episode: 44, chapter: 228, value: 'alive' }],
      affiliation: [
        {
          episode: 44,
          chapter: 228,
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    'areo-hotah': {
      role: {
        it: 'Capitano delle guardie del principe Doran',
        en: 'Captain of Prince Doran’s guards',
      },
      log: {
        it: 'Areo sta sempre accanto al principe Doran Martell e porta un’ascia dal lungo manico. Sbarra la strada a chi il principe non vuole vedere, finché il principe non gli dice di lasciarlo passare.',
        en: 'He stands at Prince Doran Martell’s side, armed with a longaxe. He bars the way to anyone the prince does not wish to see, until the prince tells him to let them pass.',
      },
      status: [{ episode: 46, chapter: 228, value: 'alive' }],
      affiliation: [
        {
          episode: 46,
          chapter: 228,
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Show only: his log is "Unbowed, Unbent, Unbroken"'s (episode 46).
    'trystane-martell': {
      role: [
        {
          episode: 46,
          chapter: 247,
          source: 'episode',
          value: {
            it: 'Figlio del principe Doran, promesso sposo di Myrcella',
            en: 'Prince Doran’s son, betrothed to Myrcella',
          },
        },
        // Prince Doran sends him to King's Landing with Myrcella, to take
        // his uncle Oberyn's seat on the small council: "The Dance of
        // Dragons" (episode 49). The books' scene is The Watcher of A Dance
        // with Dragons (site chapter 310), which only orders it.
        {
          episode: 49,
          chapter: 310,
          source: 'episode',
          value: {
            it: 'In viaggio verso Approdo del Re, atteso nel concilio ristretto',
            en: 'Bound for King’s Landing and a seat on the small council',
          },
        },
      ],
      log: {
        it: 'Passeggia nei Giardini dell’Acqua con la principessa Myrcella, la sua promessa sposa. Jaime Lannister e Bronn arrivano a prenderla vestiti da soldati dorniani, con le vesti macchiate di sangue. Trystane mette mano alla spada, e Bronn stende il principe.',
        en: 'He walks the Water Gardens with Princess Myrcella, his betrothed. Jaime Lannister and Bronn come for her dressed as Dornish soldiers, in bloodstained robes. Trystane reaches for his sword, and Bronn knocks the prince down.',
      },
      status: [
        { episode: 46, chapter: 247, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 247,
          source: 'episode',
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    'obara-sand': {
      role: {
        it: 'Figlia bastarda maggiore di Oberyn Martell',
        en: 'Oberyn Martell’s eldest bastard daughter',
      },
      log: {
        it: 'È la prima delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie. Vuole la guerra contro i Lannister per vendicare il padre, e non ha pazienza per la prudenza dello zio, il principe Doran.',
        en: 'She is the first of Oberyn Martell’s bastard daughters, the Sand Snakes. She wants war on the Lannisters to avenge her father, and has no patience for the caution of her uncle, Prince Doran.',
      },
      status: [
        { episode: 44, chapter: 228, value: 'alive' },
        // Prince Doran has her locked up. The show's Areo Hotah takes her
        // into custody after the fight in the Water Gardens, "Unbowed,
        // Unbent, Unbroken" (episode 46); the books' Doran has the three
        // eldest Sand Snakes shut in the Spear Tower at the end of her own
        // gate chapter, The Captain of Guards (228).
        { episode: 46, chapter: 228, value: 'imprisoned' },
        // Free again: brought before Prince Doran in the courtyard with
        // Ellaria, who swears allegiance to him, and pardoned with her, "The
        // Dance of Dragons" (episode 49). The books release the Sand Snakes
        // in The Watcher of A Dance with Dragons (site chapter 310), so that
        // later pin stands (#852) and nothing of it is told before then.
        { episode: 49, chapter: 310, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 44,
          chapter: 228,
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Books only: The Captain of Guards (228). The Spear Tower holds her
    // from the end of that chapter, so her status opens there. Doran has
    // her released with Obara, Tyene and Arianne in The Watcher of A Dance
    // with Dragons (site chapter 310; A Wiki of Ice and Fire, Nymeria
    // Sand), a later threshold kept (#852); episode 49 only orders it.
    'nymeria-sand': {
      role: {
        it: 'Figlia bastarda di Oberyn Martell',
        en: 'Bastard daughter of Oberyn Martell',
      },
      log: {
        it: 'È una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie, e la chiamano lady Nym. Per vendicare il padre non vuole eserciti: le bastano quattro vite, lord Tywin, la regina Cersei, ser Jaime e re Tommen.',
        en: 'She is one of Oberyn Martell’s bastard daughters, the Sand Snakes, and is called Lady Nym. To avenge her father she wants no armies: four lives will do, Lord Tywin, Queen Cersei, Ser Jaime and King Tommen.',
      },
      status: [
        { episode: 42, chapter: 228, source: 'chapter', value: 'imprisoned' },
        { episode: 49, chapter: 310, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Books only, as Nymeria above, released with her at 310.
    'tyene-sand': {
      role: {
        it: 'Figlia bastarda di Oberyn Martell',
        en: 'Bastard daughter of Oberyn Martell',
      },
      log: {
        it: 'È una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie. Consiglia allo zio Doran di dare in sposa la principessa Myrcella al principe Trystane, figlio di Doran, e di incoronare Myrcella regina, come vuole la legge di Dorne: i Lannister marcerebbero su Dorne e si dissanguerebbero nei suoi passi.',
        en: 'She is one of Oberyn Martell’s bastard daughters, the Sand Snakes. She urges her uncle Doran to wed Princess Myrcella to his son Trystane and crown Myrcella queen, as Dornish law allows: the Lannisters would march on Dorne and bleed in its passes.',
      },
      status: [
        { episode: 42, chapter: 228, source: 'chapter', value: 'imprisoned' },
        { episode: 49, chapter: 310, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Books only: The Captain of Guards (228), then her plot in The Soiled
    // Knight (239), The Queenmaker (247) and The Princess in the Tower
    // (266).
    'arianne-martell': {
      role: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: { it: 'Principessa di Dorne', en: 'Princess of Dorne' },
        },
        // Her father tells her that Dorne will be hers when he dies, The
        // Princess in the Tower (266). Episode 49 only orders it.
        {
          episode: 49,
          chapter: 266,
          source: 'chapter',
          value: { it: 'Erede del principe Doran', en: 'Prince Doran’s heir' },
        },
      ],
      log: {
        it: 'È la figlia maggiore del principe Doran Martell. Accoglie il padre nel Palazzo Vecchio di Lancia del Sole quando Doran torna dai Giardini dell’Acqua, e gli dice che la cugina Tyene aspetta il principe.',
        en: 'She is Prince Doran Martell’s eldest child. She greets her father at the Old Palace of Sunspear on his return from the Water Gardens, and tells him that her cousin Tyene is waiting for him.',
      },
      status: [
        { episode: 42, chapter: 228, source: 'chapter', value: 'alive' },
        // Areo Hotah's men take her on the Greenblood, The Queenmaker
        // (247), and her father keeps her in the Spear Tower through The
        // Princess in the Tower (266). Doran has her released with Obara,
        // Nym and Tyene in The Watcher of A Dance with Dragons (site chapter
        // 310; A Wiki of Ice and Fire, Nymeria Sand, citing ADWD 38), so that
        // later pin stands (#852). Episode 49, which adapts it, only orders
        // it.
        { episode: 46, chapter: 247, source: 'chapter', value: 'captured' },
        { episode: 49, chapter: 310, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 228,
          source: 'chapter',
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
    },
    // Books only: The Queenmaker (247).
    'gerold-dayne': {
      role: {
        it: 'Cavaliere di Alto Eremo, detto Stella Nera',
        en: 'Knight of High Hermitage, called Darkstar',
      },
      log: {
        it: 'È un cavaliere di Casa Dayne, cugino del celebre ser Arthur Dayne. Gerold si unisce al piano della principessa Arianne per incoronare la principessa Myrcella, ma dice ad Arianne che non andrà come Arianne spera. Quando gli uomini di Areo Hotah tendono la trappola sul Sangue Verde, Gerold fugge.',
        en: 'He is a knight of House Dayne, a cousin of the famous Ser Arthur Dayne. Gerold joins Princess Arianne’s plan to crown Princess Myrcella, but tells Arianne it will not go as Arianne hopes. When Areo Hotah’s men spring their trap on the Greenblood, Gerold escapes.',
      },
      status: [
        { episode: 46, chapter: 247, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 247,
          source: 'chapter',
          value: {
            it: 'Casa Dayne di Alto Eremo',
            en: 'House Dayne of High Hermitage',
          },
        },
      ],
    },
  },
  entries: [
    // #1843: Dorne.
    // Show: "Sons of the Harpy" (episode 44), where Ellaria tells the Sand
    // Snakes that "Prince Doran will weep for your father, but nothing else"
    // (the episode page's quotes). He first appears in "The House of Black
    // and White" (42), where the lines quoted call him only "the Prince"
    // (owner check). Books: The Captain of Guards (site chapter 228), where
    // Obara, Nym and Tyene each confront him (A Wiki of Ice and Fire,
    // Chapter 2); the line that names him is not quoted on the page.
    {
      id: 'doran-martell',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 228,
      nameSaidAt: 31,
      name: { it: 'Doran Martell', en: 'Doran Martell' },
      summary: {
        it: 'Il principe di Dorne, fratello maggiore di Oberyn Martell, costretto dalla gotta a non camminare.',
        en: 'The Prince of Dorne, Oberyn Martell’s elder brother, whom gout keeps from walking.',
      },
      visual: { art: 'doran-martell', tint: 'orange' },
    },
    // Show: "Unbowed, Unbent, Unbroken" (episode 46), where Prince Doran
    // asks Areo whether he still remembers how to use his longaxe (the
    // episode page's synopsis; the line is not quoted). He first appears in
    // "The House of Black and White" (42), barring Ellaria's way (owner
    // check). Books: The Captain of Guards (228), his own chapter, where he
    // bars Obara from the prince (A Wiki of Ice and Fire, Chapter 2).
    {
      id: 'areo-hotah',
      kind: 'character',
      revealedAtEpisode: 46,
      revealedAtChapter: 228,
      name: { it: 'Areo Hotah', en: 'Areo Hotah' },
      summary: {
        it: 'Il capitano delle guardie del principe Doran Martell. Porta un’ascia dal lungo manico.',
        en: 'The captain of Prince Doran Martell’s guards, armed with a longaxe.',
      },
      visual: { art: 'areo-hotah', tint: 'ocher' },
    },
    // Show only: "Unbowed, Unbent, Unbroken" (episode 46), where he
    // introduces himself to Jaime and Bronn in the Water Gardens (Game of
    // Thrones Wiki, Trystane Martell); "The Dance of Dragons" (49) has
    // Doran say "my son, Prince Trystane" (quoted). He walks with Myrcella
    // in "The House of Black and White" (42), unnamed in the lines quoted
    // (owner check). A Feast for Crows only mentions him; chapter 247 only
    // orders him.
    {
      id: 'trystane-martell',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 46,
      revealedAtChapter: 247,
      name: { it: 'Trystane Martell', en: 'Trystane Martell' },
      summary: {
        it: 'Il figlio del principe Doran Martell, promesso sposo della principessa Myrcella.',
        en: 'Prince Doran Martell’s son, betrothed to Princess Myrcella.',
      },
      visual: { art: 'trystane-martell', tint: 'yellow' },
    },
    // Show: "Sons of the Harpy" (episode 44), where Ellaria asks "Obara?"
    // whether she is with her (the episode page's quotes). Books: The
    // Captain of Guards (228), where Nymeria tells Doran that "Obara would
    // make Oldtown our father's funeral pyre" (A Wiki of Ice and Fire,
    // Nymeria Sand, quotes, citing Chapter 2; the page is in the shared
    // Firecrawl cache). The chapter's own synopsis quotes no line that
    // names her.
    {
      id: 'obara-sand',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 228,
      name: { it: 'Obara Sand', en: 'Obara Sand' },
      summary: {
        it: 'La prima delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie.',
        en: 'The first of Oberyn Martell’s bastard daughters, the Sand Snakes.',
      },
      visual: { art: 'obara-sand', tint: 'vermilion' },
    },
    // Books only: The Captain of Guards (228), where she meets Doran on the
    // road to Sunspear; the synopsis calls her Lady Nym, and the lines
    // quoted on the pages read do not say her name (owner check). The show
    // calls her "Nym" in "Sons of the Harpy" (44) and later; a short name
    // is not the record's name, so the show side waits (owner check).
    // Episode 42, which adapts the chapter, only orders her.
    {
      id: 'nymeria-sand',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 228,
      name: { it: 'Nymeria Sand', en: 'Nymeria Sand' },
      summary: {
        it: 'Una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie, detta lady Nym.',
        en: 'One of Oberyn Martell’s bastard daughters, the Sand Snakes, called Lady Nym.',
      },
      visual: { art: 'nymeria-sand', tint: 'violet' },
    },
    // Books only: The Captain of Guards (228), where Arianne tells her
    // father that Tyene Sand awaits him in the throne room (A Wiki of Ice
    // and Fire, Chapter 2; the line is not quoted). The show has her from
    // "Sons of the Harpy" (44), but no line read says her name in season 5
    // (owner check). Episode 42 only orders her.
    {
      id: 'tyene-sand',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 228,
      name: { it: 'Tyene Sand', en: 'Tyene Sand' },
      summary: {
        it: 'Una delle figlie bastarde di Oberyn Martell, le Serpi delle Sabbie.',
        en: 'One of Oberyn Martell’s bastard daughters, the Sand Snakes.',
      },
      visual: { art: 'tyene-sand', tint: 'pink' },
    },
    // Books only: The Captain of Guards (228), where Princess Arianne
    // greets her father at the Old Palace (A Wiki of Ice and Fire, Chapter
    // 2; the line that names her is not quoted). The Soiled Knight (239)
    // has her with Arys Oakheart. The show has no Arianne; episode 42 only
    // orders her.
    {
      id: 'arianne-martell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 228,
      name: { it: 'Arianne Martell', en: 'Arianne Martell' },
      summary: {
        it: 'La figlia maggiore del principe Doran Martell, principessa di Dorne.',
        en: 'Prince Doran Martell’s eldest child, a princess of Dorne.',
      },
      visual: { art: 'arianne-martell', tint: 'magenta' },
    },
    // Books only: The Queenmaker (247), where Arianne introduces Myrcella
    // to her companions and Myrcella thinks of Arthur Dayne on meeting him
    // (A Wiki of Ice and Fire, Chapter 21; the line is not quoted). The
    // show has no Darkstar; episode 46 only orders him.
    {
      id: 'gerold-dayne',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 46,
      revealedAtChapter: 247,
      name: { it: 'Gerold Dayne', en: 'Gerold Dayne' },
      summary: {
        it: 'Un cavaliere di Casa Dayne di Alto Eremo detto Stella Nera, tra i compagni della principessa Arianne.',
        en: 'A knight of House Dayne of High Hermitage called Darkstar, one of Princess Arianne’s companions.',
      },
      visual: { art: 'gerold-dayne', tint: 'blue' },
    },
  ],
}

/**
 * The log entry of every season-5 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_4_PLACES` has season 4's. Empty until the
 * stage's places are filed.
 */
export const SEASON_5_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
