import type { PlaceDossier } from '~/data/types'

import { chronicled, type ThronesSaga, type ThronesVocabulary } from './saga'
import { season7Chronicles } from './season-7.chronicle'
import { season7Relationships } from './season-7.relationships'

/**
 * Season 7 of the show: the seventh stage (#2548), episodes 61 to 67. It is
 * the first stage past the books, so every record and step it files is the
 * show's alone (`source: 'episode'`), and its chapter, 344, the books' last
 * site chapter, only orders it (#852). Its new cast's stories are in
 * `season-7.chronicle.ts` (#2763), show-only too. Its places are
 * filed (#2551); each cast group's filing child (#2552) adds its new
 * characters here. A character an earlier season filed keeps its dossier
 * and its new dated steps in the module that filed it.
 *
 * The heading opens with the season's first record, at episode 61, the
 * season's first in the show's table, so its summary names only the season,
 * as the earlier seasons' do. Its `visual.art` names the season's own
 * drawing in `../art/seasons.ts`, which the home page's frame draws (#1601).
 * Every record is the show's, so the heading is too: a book reader never
 * meets it, and chapter 344 stays season 6's.
 */
export const season7: ThronesSaga = {
  name: { it: 'Stagione 7', en: 'Season 7' },
  heading: {
    id: 'season-7',
    summary: {
      it: 'La settima stagione della serie.',
      en: 'The show’s seventh season.',
    },
    visual: { art: 'season-7', tint: 'wine' },
  },
  dossiers: chronicled(season7Chronicles, {
    // #2561: Winterfell and the North. Every fact is the show's alone, told
    // at the record's gate.
    // "Dragonstone" (episode 61): Jon Snow will not take Last Hearth from the
    // Umbers for siding with the Boltons, calls Ned forward, and Ned swears
    // fealty to the Starks again (Game of Thrones Wiki, the episode's "At
    // Winterfell" and Ned Umber). That he is the Smalljon's son comes only
    // from HBO's viewer's guide, so no text says it.
    'ned-umber': {
      role: { it: 'Lord dell’Ultimo Focolare', en: 'Lord of Last Hearth' },
      log: {
        it: 'È un ragazzo, il nuovo capo di Casa Umber: suo padre ha combattuto per i Bolton contro gli Stark. A Grande Inverno Sansa Stark chiede a Jon Snow di togliere l’Ultimo Focolare agli Umber, ma Jon non vuole punire i figli per le colpe dei padri. Chiama Ned davanti a sé, e il ragazzo si inginocchia e giura di nuovo fedeltà agli Stark.',
        en: 'He is a boy, the new head of House Umber: his father fought for the Boltons against the Starks. At Winterfell Sansa Stark asks Jon Snow to take Last Hearth from the Umbers, but Jon will not punish children for their fathers’ crimes. He calls Ned before him, and the boy kneels and swears fealty to the Starks again.',
      },
      status: [
        { episode: 61, chapter: 344, source: 'episode', value: 'alive' },
        // Stage 8 (#2633), the show's alone: Edd, Tormund and Beric find his
        // corpse pinned to a wall at Last Hearth, and Beric burns it when it
        // rises, "Winterfell" (episode 68). Chapter 344 only orders it.
        { episode: 68, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: { it: 'Casa Umber', en: 'House Umber' },
        },
      ],
      relationships: season7Relationships['ned-umber'], // #2563
    },
    // "The Dragon and the Wolf" (episode 67): at Winterfell Bran tells Sam
    // that Jon is Rhaegar's and Lyanna's son, born in Dorne; Sam recalls the
    // High Septon's annulment of Rhaegar's marriage and his secret wedding;
    // Bran sees the wedding before a heart tree, says that Rhaegar did not
    // kidnap Lyanna and that they loved each other, and hears her last words
    // to Ned (Game of Thrones Wiki, the episode's "At Winterfell", Lyanna
    // Stark and Rhaegar Targaryen). Her earlier sights, in visions at
    // "Home" (52), "Blood of My Blood" (56, a flash) and "The Winds of
    // Winter" (60), come before the gate and are told as such; at
    // "Oathbreaker" (53) she is only heard. The name Jon is given there is left out:
    // the books' Aegon Targaryen is Young Griff's claim, a record of the
    // books alone.
    'lyanna-stark': {
      role: {
        it: 'Sorella di Eddard Stark, sposa di Rhaegar Targaryen',
        en: 'Eddard Stark’s sister, wife of Rhaegar Targaryen',
      },
      log: {
        it: 'È morta molti anni prima dell’inizio della storia. Bran Stark l’ha già vista nelle sue visioni del passato, da ragazza a Grande Inverno e poi morente nella torre dove Eddard l’ha trovata. A Grande Inverno Bran dice a Samwell Tarly che Jon Snow è figlio di Rhaegar Targaryen e di Lyanna, nato a Dorne. Sam sa che Rhaegar ha ottenuto l’annullamento del suo primo matrimonio e si è risposato in segreto. Bran guarda nel passato e vede Lyanna sposare Rhaegar davanti a un albero del cuore. Dice che Rhaegar non l’ha rapita: i due si amavano.',
        en: 'She died many years before the story begins. Bran Stark has already seen her in his visions of the past, as a girl at Winterfell and then dying in the tower where Eddard found her. At Winterfell Bran tells Samwell Tarly that Jon Snow is the son of Rhaegar Targaryen and of Lyanna, born in Dorne. Sam knows that Rhaegar had his first marriage annulled and married again in secret. Bran looks into the past and sees Lyanna marry Rhaegar before a heart tree. He says that Rhaegar did not kidnap her: the two loved each other.',
      },
      status: [
        { episode: 67, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      // Her birth house (#2573). She is met dead, so she is a former member
      // from her gate: membership ends at death.
      affiliation: [
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          factions: ['house-stark'],
          value: { it: 'Casa Stark', en: 'House Stark' },
        },
      ],
      relationships: season7Relationships['lyanna-stark'], // #2563
    },
    // The same scene as Lyanna's. That Robert killed him in the rebellion is
    // said from season 1 on ("Fire and Blood", episode 10: Bran to Osha;
    // Game of Thrones Wiki, Lyanna Stark, quotes).
    'rhaegar-targaryen': {
      role: {
        it: 'Principe di Casa Targaryen',
        en: 'Prince of House Targaryen',
      },
      log: {
        it: 'È il fratello maggiore di Daenerys Targaryen, ucciso da Robert Baratheon durante la ribellione, molti anni prima dell’inizio della storia. A Grande Inverno Samwell Tarly racconta a Bran Stark che l’Alto Septon ha annullato il primo matrimonio di Rhaegar e lo ha sposato in segreto a Lyanna Stark. Bran guarda nel passato e vede le nozze, davanti a un albero del cuore. Dice che Rhaegar non ha rapito Lyanna: i due si amavano, e Jon Snow è il loro figlio legittimo.',
        en: 'He is Daenerys Targaryen’s elder brother, killed by Robert Baratheon in the rebellion, many years before the story begins. At Winterfell Samwell Tarly tells Bran Stark that the High Septon annulled Rhaegar’s first marriage and married him in secret to Lyanna Stark. Bran looks into the past and sees the wedding, before a heart tree. He says that Rhaegar did not kidnap Lyanna: the two loved each other, and Jon Snow is their trueborn son.',
      },
      status: [
        { episode: 67, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      // His birth house (#2573), met dead as Lyanna is: a former member from
      // his gate.
      affiliation: [
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          factions: ['house-targaryen'],
          value: { it: 'Casa Targaryen', en: 'House Targaryen' },
        },
      ],
      relationships: season7Relationships['rhaegar-targaryen'], // #2563
    },
    // #2561 end.
    // #2570: the war in the south. Every fact is the show's alone, told at
    // the record's gate or at its dated step.
    // "Stormborn" (episode 62): Cersei gathers the lords of the Reach in the
    // throne room, Randyll Tarly among them, and Jaime then meets Randyll
    // alone (the episode's "In King's Landing"); Dickon is at court beside
    // his father (Game of Thrones Wiki, Dickon Tarly). That he is Randyll's
    // son and Sam's brother is shown in "Blood of My Blood" (56), at the
    // Tarlys' table at Horn Hill, where no line read says his name.
    'dickon-tarly': {
      role: { it: 'Figlio di Randyll Tarly', en: 'Randyll Tarly’s son' },
      log: {
        it: 'È il figlio minore di Randyll Tarly e il fratello di Samwell Tarly. Ad Approdo del Re accompagna il padre alla corte della regina Cersei Lannister, che chiama a raccolta i lord dell’Altopiano. Jaime Lannister sbaglia il suo nome, e lui gli dice come si chiama.',
        en: 'He is Randyll Tarly’s younger son and Samwell Tarly’s brother. In King’s Landing he comes with his father to the court of Queen Cersei Lannister, who has summoned the lords of the Reach. Jaime Lannister gets his name wrong, and he tells him what it is.',
      },
      status: [
        { episode: 62, chapter: 344, source: 'episode', value: 'alive' },
        // "Eastwatch" (episode 65): after the battle on the Goldroad he
        // refuses to bend the knee beside his father, and Drogon burns them
        // both at Daenerys's command (the episode's "In the Reach", and its
        // Deaths).
        { episode: 65, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 62,
          chapter: 344,
          source: 'episode',
          value: { it: 'Casa Tarly', en: 'House Tarly' },
        },
        // "The Queen's Justice" (episode 63): he rides with his father in the
        // Lannister army that takes Highgarden (Game of Thrones Wiki, Dickon
        // Tarly, citing the episode), the step his father's dossier files
        // there (#2550).
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Casa Tarly, schierata con la regina Cersei',
            en: 'House Tarly, fighting for Queen Cersei',
          },
        },
      ],
      relationships: season7Relationships['dickon-tarly'], // #2572
    },
    // #2570 end.
    // #2601: a named corpse (owner, 2026-12-30: a corpse named on screen
    // counts as a character). Every fact is the show's alone, told at the
    // record's gate.
    // "Dragonstone" (episode 61): at the Citadel Sam helps an archmaester
    // dissect a corpse (the episode's "In Oldtown"). The archmaester puts
    // the death down to drink (Game of Thrones Wiki, Weyland). He is not
    // filed yet, so no text names him.
    'weyland': {
      role: { it: 'Maestro della Cittadella', en: 'Maester of the Citadel' },
      log: {
        it: 'È già morto. Alla Cittadella di Vecchia Città un arcimaestro seziona il suo corpo con l’aiuto di Samwell Tarly, e dal fegato giudica che beveva molto.',
        en: 'He is already dead. At the Citadel in Oldtown an archmaester dissects his body with Samwell Tarly’s help, and judges from the liver that he drank heavily.',
      },
      status: [
        { episode: 61, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // #2601 end.
  }),
  entries: [
    // #2551: the seventh stage's places. Each is a place season 7 first
    // visits, gated at the first episode that says its name aloud, even
    // before the visit (`filing-records` §2). Every one is the show's alone
    // (`source: 'episode'`), and chapter 344 only orders it. The inventory
    // is `docs/content-provenance/game-of-thrones-season-7-places.md`.
    //
    // "Dragonstone" (episode 61): one of the Lannister soldiers Arya meets on
    // the road, Geoff, says he went to see the Dragonpit in King's Landing
    // and found it a ruin (Game of Thrones Wiki, the Dragonpit's page, which
    // cites the episode for the name, and the episode's notes, which call it
    // the place's first mention on screen). The summit of "The Dragon and
    // the Wolf" (episode 67) is its first visit; a visit cannot come after
    // chapter 344, so its log stays with what the soldier says.
    {
      id: 'dragonpit',
      kind: 'place',
      source: 'episode',
      revealedAtEpisode: 61,
      revealedAtChapter: 344,
      name: { it: 'Fossa del Drago', en: 'the Dragonpit' },
      summary: {
        it: 'Un monumento di Approdo del Re, ormai in rovina.',
        en: 'A monument of King’s Landing, now in ruins.',
      },
      visual: { art: 'dragonpit', tint: 'sand' },
    },
    // #2551 end.
    // #2561: Winterfell and the North. The inventory is
    // `docs/content-provenance/game-of-thrones-season-7-north.md`. Each
    // record is the show's alone, and chapter 344 only orders it.
    //
    // "Dragonstone" (episode 61), his first sight: "Jon speaks Ned's name and
    // he stands up" (Game of Thrones Wiki, Ned
    // Umber, citing the episode; reported speech, an owner check). The
    // episode's synopsis says only that Jon summons him. Italian: the name is
    // kept, as Italian Wikipedia's season-7 cast list writes it. Azure, not
    // the filed ivory: an ivory accent is lost against the ink at 56 px
    // (#2201), and the accented ring is silver, not red (#851, #2562).
    {
      id: 'ned-umber',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 61,
      revealedAtChapter: 344,
      name: { it: 'Ned Umber', en: 'Ned Umber' },
      // Ned is also Eddard Stark’s name.
      shortNames: { drop: ['Ned'] },
      summary: {
        it: 'Il ragazzo a capo di Casa Umber, la casata dell’Ultimo Focolare.',
        en: 'The boy at the head of House Umber, the house of Last Hearth.',
      },
      visual: { art: 'ned-umber', tint: 'azure' },
    },
    // "The Dragon and the Wolf" (episode 67): Bran to Sam, "He's the son of
    // Rhaegar Targaryen and my aunt Lyanna Stark", then the vision of her
    // wedding (Game of Thrones Wiki, Rhaegar Targaryen, quotes, and the
    // episode's "At Winterfell"). She is seen in visions at "Home" (52),
    // "Blood of My Blood" (56, a flash) and "The Winds of Winter" (60), and
    // only heard at "Oathbreaker" (53). A vision counts as narration (owner,
    // 2026-11-22, #1525), so a sight in a vision opens nobody, even when the
    // name was said before; a vision character is filed only where the show
    // names them on screen in that scene (owner, #1951), so she was left
    // pending in the sixth stage. In "The Broken Man" (57) Sansa tells Lyanna
    // Mormont she was named for her aunt Lyanna: named aloud, but not in a
    // scene where she is seen. The show says her name long before, from "Winter Is
    // Coming" (episode 1), where Robert asks to pay his respects to her in
    // the crypts (the episode's synopsis, reported speech), so `nameSaidAt`.
    // The books have her only in Eddard's memories and dreams. Italian:
    // Italian Wikipedia's "Casa Stark" page has two "Lyanna Stark" sections;
    // hers is 5.5.3, Rickard's daughter, not Cregan's.
    {
      id: 'lyanna-stark',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 67,
      revealedAtChapter: 344,
      nameSaidAt: 1,
      name: { it: 'Lyanna Stark', en: 'Lyanna Stark' },
      summary: {
        it: 'La sorella di Eddard Stark, morta molto prima dell’inizio della storia.',
        en: 'Eddard Stark’s sister, who died long before the story begins.',
      },
      visual: { art: 'lyanna-stark', tint: 'ice' },
    },
    // The same line of episode 67, then the same vision, his first sight
    // (the episode's Firsts). He is only spoken of before, from "Winter Is
    // Coming" (episode 1) on, where Robert tells Eddard that he kills
    // Rhaegar in his dreams every night (the episode's synopsis, reported
    // speech), so `nameSaidAt`. The books never show him outside memories and
    // visions. Italian: Italian Wikipedia's "Casa Targaryen" page has his
    // section.
    {
      id: 'rhaegar-targaryen',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 67,
      revealedAtChapter: 344,
      nameSaidAt: 1,
      name: { it: 'Rhaegar Targaryen', en: 'Rhaegar Targaryen' },
      summary: {
        it: 'Il fratello maggiore di Daenerys Targaryen, morto nella ribellione di Robert.',
        en: 'Daenerys Targaryen’s elder brother, who died in Robert’s Rebellion.',
      },
      visual: { art: 'rhaegar-targaryen', tint: 'wine' },
    },
    // #2561 end.
    // #2570: the war in the south. The inventory is
    // `docs/content-provenance/game-of-thrones-season-7-south.md`. Each
    // record is the show's alone, and chapter 344 only orders it.
    //
    // "Stormborn" (episode 62): at Cersei's court Jaime takes him for
    // "Rickard", "causing him to announce to both Jaime and the audience that
    // he is in fact Dickon Tarly" (Game of Thrones Wiki, the episode's Behind
    // the scenes, In King's Landing; reported speech, an owner check). His
    // own page reports only the wrong name there, and puts his correction of
    // a second wrong name, "Rickon", in "The Spoils of War" (64), the later
    // point if the scene of 62 is found to give no name. He is first seen,
    // unnamed, at Horn Hill in "Blood of My Blood" (56), a floor (the
    // sixth stage's Dorne and Reach inventory, #1961). The books name him
    // and never show him. Italian: the name is kept, as no Italian
    // Wikipedia page or section has him.
    {
      id: 'dickon-tarly',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 62,
      revealedAtChapter: 344,
      name: { it: 'Dickon Tarly', en: 'Dickon Tarly' },
      summary: {
        it: 'Il figlio minore di Randyll Tarly, fratello di Samwell Tarly.',
        en: 'Randyll Tarly’s younger son, Samwell Tarly’s brother.',
      },
      visual: { art: 'dickon-tarly', tint: 'green' },
    },
    // #2570 end.
    // #2601: a named corpse. Each record is the show's alone, and chapter
    // 344 only orders it.
    //
    // "Dragonstone" (episode 61), his one scene: over his body the
    // archmaester says "Maester Weyland. A drinker's liver if ever I saw
    // one" (Game of Thrones Wiki, Weyland, quote cited to the episode). The
    // episode's synopsis says only that Sam helps dissect a corpse. The
    // Oldtown inventory (#2564) had omitted him as a bit part pending this
    // ruling. The books have no Weyland. Italian: the name is kept, as no
    // Italian Wikipedia page or section has him. Yellow, the Order's gold,
    // not the filed ivory: an ivory accent is lost against the ink at 56 px
    // (#2201, #2565).
    {
      id: 'weyland',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 61,
      revealedAtChapter: 344,
      name: { it: 'Weyland', en: 'Weyland' },
      summary: {
        it: 'Un maestro della Cittadella, morto, il cui corpo viene sezionato da un arcimaestro.',
        en: 'A dead maester of the Citadel, whose body an archmaester dissects.',
      },
      visual: { art: 'weyland', tint: 'yellow' },
    },
    // #2601 end.
  ],
}

/**
 * The log entry of every season-7 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_6_PLACES` has season 6's (#2551).
 */
export const SEASON_7_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  // #2551: the seventh stage's places.
  dragonpit: {
    form: 'ruin',
    region: 'the-crownlands',
    landmark: { it: 'Rovine nella capitale', en: 'Ruins in the capital' },
    log: {
      it: 'Un giovane soldato dei Lannister che Arya Stark incontra per strada racconta di essere andato a vederla nella capitale e di averla trovata in rovina.',
      en: 'A young Lannister soldier Arya Stark meets on the road says he went to see it in the capital and found it a ruin.',
    },
    filedHere: [],
  },
  // #2551 end.
}
