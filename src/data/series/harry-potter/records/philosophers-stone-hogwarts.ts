import type { PlaceDossier } from '~/data/types'

import { hogwartsRelationships } from './chamber-of-secrets-hogwarts.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanReturningSecondRelationships } from './prisoner-of-azkaban-returning-second.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The staff, the ghosts and the rooms of Hogwarts the first story already
 * names or shows (#2680): in the second story's module they would open its
 * heading there. Gates and what is still open:
 * docs/content-provenance/harry-potter-second-story.md.
 */
export const philosophersStoneHogwarts: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Dumbledore mentions her in passing at chapter 1; who she is comes with Neville’s broken wrist. Films: the first one says only “nurse”, the second shows her. Show: not in episodes 1 and 2.
    {
      id: 'madam-pomfrey',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Pomfrey', it: 'Madama Chips' },
      summary: {
        en: 'The nurse of Hogwarts.',
        it: 'L’infermiera di Hogwarts.',
      },
      visual: { art: 'madam-pomfrey', tint: 'pink' },
    },
    // Books: Dumbledore names her at the feast. Films: the flying lesson. Show: seen in episode 2, not named by any source read.
    {
      id: 'madam-hooch',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Hooch', it: 'Madama Bumb' },
      summary: {
        en: 'The witch in charge of Quidditch at Hogwarts.',
        it: 'La strega che si occupa del Quidditch a Hogwarts.',
      },
      visual: { art: 'madam-hooch', tint: 'ocher' },
    },
    // Books: Ron recognises him at the feast. Films: the same feast. Show: seen in episode 2, not named by any source read.
    {
      id: 'nearly-headless-nick',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      // Ordinary Italian words, “almost” and “without”.
      shortNames: { drop: ['Quasi', 'Senza'] },
      name: { en: 'Nearly Headless Nick', it: 'Nick-Quasi-Senza-Testa' },
      summary: {
        en: 'The ghost of Gryffindor. His head is still attached, but only just.',
        it: 'Il fantasma di Grifondoro. Ha ancora la testa attaccata, ma per poco.',
      },
      visual: { art: 'nearly-headless-nick', tint: 'azure' },
    },
    // Books: Nick names him at the feast. Films: in the cast of the first one. Show: no page read lists him.
    {
      id: 'bloody-baron',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Bloody Baron', it: 'Barone Sanguinario' },
      summary: {
        en: 'A Hogwarts ghost covered in blood.',
        it: 'Un fantasma di Hogwarts coperto di sangue.',
      },
      visual: { art: 'bloody-baron', tint: 'ice' },
    },
    // Books: he speaks to the new students before the Sorting. Films: in the cast of the first one. Show: seen in episode 2, named only in its cast.
    {
      id: 'fat-friar',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Fat Friar', it: 'Frate Grasso' },
      summary: {
        en: 'A cheerful Hogwarts ghost.',
        it: 'Un allegro fantasma di Hogwarts.',
      },
      visual: { art: 'fat-friar', tint: 'sand' },
    },
    // Books: the Sorting. Films: the same scene. Show: the Sorting in episode 2.
    {
      id: 'sorting-hat',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      name: { en: 'The Sorting Hat', it: 'Cappello Parlante' },
      summary: {
        en: 'A magic hat that puts each new student in a house.',
        it: 'Un cappello magico che assegna ogni nuovo studente a una casa.',
      },
      visual: { art: 'sorting-hat', tint: 'wine' },
    },
    // Books: Hagrid lists her among the teachers who guard the Stone. Films: the lesson on Mandrakes. Show: seen in episode 2, not named by any source read.
    {
      id: 'professor-sprout',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 14,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Sprout', it: 'Professoressa Sprite' },
      // Another name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 154,
            name: { en: 'Pomona', it: 'Pomona' },
          },
        ],
      },
      summary: {
        en: 'A Hogwarts teacher who knows all about magical plants.',
        it: 'Un’insegnante di Hogwarts che sa tutto sulle piante magiche.',
      },
      visual: { art: 'professor-sprout', tint: 'green' },
    },
    // Books: at the common room after the first feast. Films: in the cast of the first one. Show: she speaks in episode 2, whose story already says her name.
    {
      id: 'fat-lady',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      name: { en: 'The Fat Lady', it: 'Signora Grassa' },
      summary: {
        en: 'The portrait at the entrance to the Gryffindor common room.',
        it: 'Il ritratto all’ingresso della sala comune di Grifondoro.',
      },
      visual: { art: 'fat-lady', tint: 'flamingo' },
    },
    // Books: after the first feast. Films: the same evening. Show: the end of episode 2.
    {
      id: 'gryffindor-common-room',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      name: { en: 'Gryffindor common room', it: 'Sala comune di Grifondoro' },
      summary: {
        en: 'The room where the Gryffindor students spend their free time.',
        it: 'La stanza dove gli studenti di Grifondoro passano il tempo libero.',
      },
      visual: { art: 'gryffindor-common-room', tint: 'red' },
    },
    // Books: Harry and Ron come to tea. Films: the three friends visit him in the first one. Show: not in episodes 1 and 2.
    {
      id: 'hagrids-hut',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 8,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hagrid’s hut', it: 'Capanna di Hagrid' },
      summary: {
        en: 'Hagrid’s small house in the grounds of Hogwarts.',
        it: 'La casetta di Hagrid nel parco di Hogwarts.',
      },
      visual: { art: 'hagrids-hut', tint: 'orange' },
    },
    // Books: Madam Hooch takes Neville there. Films: the same lesson. Show: not in episodes 1 and 2.
    {
      id: 'hospital-wing',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hospital wing', it: 'Infermeria' },
      summary: {
        en: 'The part of Hogwarts where the sick and the hurt are looked after.',
        it: 'La parte di Hogwarts dove si curano i malati e i feriti.',
      },
      visual: { art: 'hospital-wing', tint: 'ice' },
    },
    // Books: Draco picks it for the duel. Films: the duel is not in the first one; the scene of the second is cut. Show: not in episodes 1 and 2.
    {
      id: 'trophy-room',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      untold: NOT_SHOWN.untold,
      name: { en: 'Trophy room', it: 'Sala dei Trofei' },
      summary: {
        en: 'A room of Hogwarts full of cups and medals.',
        it: 'Una stanza di Hogwarts piena di coppe e medaglie.',
      },
      visual: { art: 'trophy-room', tint: 'yellow' },
    },
    // Books: Quirrell at the Halloween feast. Films: the same scene. Show: not in episodes 1 and 2.
    {
      id: 'dungeons',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 10,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'The dungeons', it: 'Sotterranei' },
      summary: {
        en: 'The cold rooms under Hogwarts Castle.',
        it: 'Le stanze fredde sotto il castello di Hogwarts.',
      },
      visual: { art: 'dungeons', tint: 'violet' },
    },
    // Books: Harry’s first match. Films: the same match. Show: not in episodes 1 and 2.
    {
      id: 'quidditch-pitch',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Quidditch pitch', it: 'Campo di Quidditch' },
      summary: {
        en: 'The field where the Hogwarts houses play Quidditch.',
        it: 'Il campo dove le case di Hogwarts giocano a Quidditch.',
      },
      visual: { art: 'quidditch-pitch', tint: 'green' },
    },
    // Books: Harry goes into the Restricted Section. Films: the same night. Show: not in episodes 1 and 2.
    {
      id: 'hogwarts-library',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 12,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hogwarts library', it: 'Biblioteca di Hogwarts' },
      summary: {
        en: 'The library of the school, with thousands of books.',
        it: 'La biblioteca della scuola, con migliaia di libri.',
      },
      visual: { art: 'hogwarts-library', tint: 'ocher' },
    },
    // Books: a quoted line, when the three plan to watch Snape. Films: in the second one the teachers meet in a corridor. Show: not in episodes 1 and 2.
    {
      id: 'staff-room',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 16,
      untold: NOT_SHOWN.untold,
      name: { en: 'Staff room', it: 'Sala professori' },
      summary: {
        en: 'The room where the Hogwarts teachers meet.',
        it: 'La stanza dove si riuniscono gli insegnanti di Hogwarts.',
      },
      visual: { art: 'staff-room', tint: 'orange' },
    },
  ],
  dossiers: {
    'madam-pomfrey': {
      chronicle: [
        ...chamberOfSecretsChronicles['madam-pomfrey'],
        ...gobletOfFireChronicles['madam-pomfrey'],
        ...orderOfThePhoenixChronicles['madam-pomfrey'],
      ],
      relationships: [
        ...hogwartsRelationships['madam-pomfrey'],
        ...azkabanReturningSecondRelationships['madam-pomfrey'],
        ...gobletReturningLaterRelationships['madam-pomfrey'],
        ...princeReturningLaterRelationships['madam-pomfrey'],
      ],
      role: { en: 'Nurse of Hogwarts', it: 'Infermiera di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She looks after students who are ill or hurt.',
        it: 'Si prende cura degli studenti malati o feriti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 9, film: 2, value: 'alive' }],
    },
    'madam-hooch': {
      chronicle: chamberOfSecretsChronicles['madam-hooch'],
      relationships: [
        ...hogwartsRelationships['madam-hooch'],
        ...azkabanReturningSecondRelationships['madam-hooch'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          value: {
            en: 'Member of the Hogwarts staff',
            it: 'Fa parte del personale di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          value: { en: 'Flying teacher', it: 'Insegnante di Volo' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'New students meet her, or hear about her, in their first weeks at the school.',
        it: 'I nuovi studenti la incontrano, o ne sentono parlare, nelle prime settimane di scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'alive' }],
    },
    'nearly-headless-nick': {
      chronicle: [
        ...chamberOfSecretsChronicles['nearly-headless-nick'],
        ...gobletOfFireChronicles['nearly-headless-nick'],
        ...orderOfThePhoenixChronicles['nearly-headless-nick'],
      ],
      relationships: [
        ...hogwartsRelationships['nearly-headless-nick'],
        ...phoenixReturningLaterRelationships['nearly-headless-nick'],
        ...princeReturningLaterRelationships['nearly-headless-nick'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          value: { en: 'Ghost of Gryffindor', it: 'Fantasma di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 28,
          film: 2,
          value: {
            en: 'Ghost of Gryffindor, petrified',
            it: 'Fantasma di Grifondoro, pietrificato',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: { en: 'Ghost of Gryffindor', it: 'Fantasma di Grifondoro' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'He shows the new students how his head hangs from his neck.',
        it: 'Mostra ai nuovi studenti come la testa gli penzola dal collo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'deceased' }],
    },
    'bloody-baron': {
      chronicle: chamberOfSecretsChronicles['bloody-baron'],
      relationships: [
        ...hogwartsRelationships['bloody-baron'],
        ...princeReturningLaterRelationships['bloody-baron'],
      ],
      role: { en: 'Ghost of Slytherin', it: 'Fantasma di Serpeverde' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'Nobody seems to know where the blood comes from.',
        it: 'Nessuno sembra sapere da dove venga il sangue.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'deceased' }],
    },
    'fat-friar': {
      chronicle: chamberOfSecretsChronicles['fat-friar'],
      relationships: hogwartsRelationships['fat-friar'],
      role: { en: 'Ghost of Hufflepuff', it: 'Fantasma di Tassorosso' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          factions: ['hufflepuff'],
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'He is at the feast on the night the new students arrive.',
        it: 'È al banchetto la sera in cui arrivano i nuovi studenti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'deceased' }],
    },
    'sorting-hat': {
      chronicle: [
        ...chamberOfSecretsChronicles['sorting-hat'],
        ...gobletOfFireChronicles['sorting-hat'],
        ...orderOfThePhoenixChronicles['sorting-hat'],
      ],
      relationships: [
        ...hogwartsRelationships['sorting-hat'],
        ...princeReturningLaterRelationships['sorting-hat'],
      ],
      role: {
        en: 'Sorts the students of Hogwarts',
        it: 'Smista gli studenti di Hogwarts',
      },
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Harry asks it not to put him in Slytherin, and it chooses Gryffindor.',
        it: 'Harry gli chiede di non metterlo a Serpeverde, e lui sceglie Grifondoro.',
      },
      // The show has not told the scene of the log.
      episodeLog: {
        en: 'It puts Harry, Ron and Hermione in Gryffindor.',
        it: 'Assegna Harry, Ron e Hermione a Grifondoro.',
      },
      status: [{ episode: 2, chapter: 7, film: 1, value: 'unknown' }],
    },
    'professor-sprout': {
      chronicle: [
        ...chamberOfSecretsChronicles['professor-sprout'],
        ...gobletOfFireChronicles['professor-sprout'],
      ],
      relationships: [
        ...hogwartsRelationships['professor-sprout'],
        ...princeReturningLaterRelationships['professor-sprout'],
      ],
      role: { en: 'Herbology teacher', it: 'Insegnante di Erbologia' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 14,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She teaches in the greenhouses of the school.',
        it: 'Insegna nelle serre della scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 14, film: 2, value: 'alive' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 154,
          value: { en: 'Pomona Sprout', it: 'Pomona Sprite' },
        },
      ],
    },
    'fat-lady': {
      chronicle: [
        ...chamberOfSecretsChronicles['fat-lady'],
        ...prisonerOfAzkabanChronicles['fat-lady'],
        ...gobletOfFireChronicles['fat-lady'],
      ],
      relationships: [
        ...hogwartsRelationships['fat-lady'],
        ...azkabanReturningSecondRelationships['fat-lady'],
        ...gobletReturningLaterRelationships['fat-lady'],
      ],
      role: { en: 'Portrait at Hogwarts', it: 'Ritratto di Hogwarts' },
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'She lets in only those who know the password.',
        it: 'Fa entrare solo chi conosce la parola d’ordine.',
      },
      // The show has not told the scene of the log.
      episodeLog: {
        en: 'She tells Harry that his parents were in Gryffindor too.',
        it: 'Dice a Harry che anche i suoi genitori erano Grifondoro.',
      },
      status: [{ episode: 2, chapter: 7, film: 1, value: 'unknown' }],
    },
  },
}

/** What each of these places is, and who is first met there. */
export const PHILOSOPHERS_STONE_HOGWARTS_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'gryffindor-common-room': {
    form: 'room',
    region: 'school-grounds',
    landmark: {
      en: 'The armchairs by the fire',
      it: 'Le poltrone accanto al fuoco',
    },
    log: {
      en: 'Percy leads the first-years here after the feast.',
      it: 'Percy ci accompagna gli studenti del primo anno dopo il banchetto.',
    },
    filedHere: [],
  },
  'hagrids-hut': {
    form: 'hut',
    region: 'school-grounds',
    landmark: { en: 'The wooden door', it: 'La porta di legno' },
    log: {
      en: 'It stands in the grounds of the school, near the forest.',
      it: 'Si trova nel parco della scuola, vicino alla foresta.',
    },
    filedHere: ['fang'],
  },
  'hospital-wing': {
    form: 'infirmary',
    region: 'school-grounds',
    landmark: { en: 'The row of beds', it: 'La fila di letti' },
    log: {
      en: 'Neville is brought here after a fall from his broom.',
      it: 'Neville viene portato qui dopo una caduta dalla scopa.',
    },
    filedHere: ['madam-pomfrey'],
  },
  'trophy-room': {
    form: 'room',
    region: 'school-grounds',
    landmark: { en: 'The glass cases', it: 'Le vetrine' },
    log: {
      en: 'Draco dares Harry to a duel here at midnight, and does not come.',
      it: 'Draco sfida Harry a un duello qui a mezzanotte, e non si presenta.',
    },
    filedHere: [],
  },
  'dungeons': {
    form: 'dungeon',
    region: 'school-grounds',
    landmark: { en: 'The stone passages', it: 'I corridoi di pietra' },
    log: {
      en: 'Quirrell runs into the feast and says that there is a troll down here.',
      it: 'Raptor entra di corsa al banchetto e dice che quaggiù c’è un troll.',
    },
    filedHere: ['patrick-delaney-podmore', 'wailing-widow'],
  },
  'quidditch-pitch': {
    form: 'pitch',
    region: 'school-grounds',
    landmark: {
      en: 'The hoops on the tall poles',
      it: 'Gli anelli in cima ai pali',
    },
    log: {
      en: 'Harry plays his first match here, against Slytherin.',
      it: 'Harry gioca qui la sua prima partita, contro Serpeverde.',
    },
    filedHere: [],
  },
  'hogwarts-library': {
    form: 'library',
    region: 'school-grounds',
    landmark: {
      en: 'The long rows of shelves',
      it: 'Le lunghe file di scaffali',
    },
    log: {
      en: 'Harry comes here at night, hidden under a cloak that makes him invisible.',
      it: 'Harry ci viene di notte, nascosto sotto un mantello che lo rende invisibile.',
    },
    filedHere: ['madam-pince'],
  },
  'staff-room': {
    form: 'room',
    region: 'school-grounds',
    landmark: { en: 'The door', it: 'La porta' },
    log: {
      en: 'Hermione waits outside to keep an eye on Snape.',
      it: 'Hermione aspetta qui fuori per tenere d’occhio Piton.',
    },
    filedHere: [],
  },
}
