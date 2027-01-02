import type { Affiliation } from '~/data/types'

import { studentRelationships } from './chamber-of-secrets-students.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningStudentRelationships } from './half-blood-prince-returning-students.relationships'
import { phoenixReturningStudentRelationships } from './order-of-the-phoenix-returning-students.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanReturningSecondRelationships } from './prisoner-of-azkaban-returning-second.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/** Gryffindor players who join the same group. */
const GRYFFINDOR_PLAYERS: Affiliation<PotterVocabulary>[] = [
  {
    ...NOT_SHOWN,
    chapter: 11,
    film: 1,
    factions: ['gryffindor'],
    value: { en: 'Gryffindor', it: 'Grifondoro' },
  },
  {
    ...NOT_SHOWN,
    chapter: 112,
    factions: ['gryffindor'],
    value: {
      en: 'Gryffindor, and Dumbledore’s Army',
      it: 'Grifondoro ed Esercito di Silente',
    },
  },
]

/**
 * The students the first story already names (#2681): in the second story's
 * module they would open its heading there. Gates and what is still open:
 * docs/content-provenance/harry-potter-second-story.md.
 */
export const philosophersStoneStudents: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: one of the twins talks about him on the train. Films: he commentates the match in the first one. Show: seen in episode 2, not named by any source read.
    {
      id: 'lee-jordan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Lee Jordan', it: 'Lee Jordan' },
      summary: {
        en: 'A Hogwarts student in Harry’s first years there, older than Harry.',
        it: 'Uno studente di Hogwarts nei primi anni di Harry, più grande di lui.',
      },
      visual: { art: 'lee-jordan', tint: 'ocher' },
    },
    // Books: called at the Sorting. Films: named in the lessons of the first one. Show: seen in episode 2, not named by any source read.
    {
      id: 'seamus-finnigan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Seamus Finnigan', it: 'Seamus Finnigan' },
      summary: {
        en: 'A student of Gryffindor.',
        it: 'Uno studente di Grifondoro.',
      },
      visual: { art: 'seamus-finnigan', tint: 'orange' },
    },
    // Books: named at the Sorting. Films: an unnamed extra until the sixth, which credits her.
    {
      id: 'lavender-brown',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Lavender Brown', it: 'Lavanda Brown' },
      summary: {
        en: 'A student of Gryffindor.',
        it: 'Una studentessa di Grifondoro.',
      },
      visual: { art: 'lavender-brown', tint: 'lavender' },
    },
    // Books: called first at the Sorting. Films: the credits of the second one leave out her surname, so it does not open her. Show: seen in episode 2, not named by any source read.
    {
      id: 'hannah-abbott',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hannah Abbott', it: 'Hannah Abbott' },
      summary: {
        en: 'A girl of Hufflepuff house.',
        it: 'Una ragazza della casa di Tassorosso.',
      },
      visual: { art: 'hannah-abbott', tint: 'yellow' },
    },
    // Books: called at the Sorting. Films: McGonagall calls her in the first one. Show: seen in episode 2, not named by any source read.
    {
      id: 'susan-bones',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Susan Bones', it: 'Susan Bones' },
      summary: {
        en: 'A student of Hufflepuff.',
        it: 'Una studentessa di Tassorosso.',
      },
      visual: { art: 'susan-bones', tint: 'sand' },
    },
    // Books: called at the Sorting. Films: Harry says his name in the second one. Show: seen in episode 2, not named by any source read.
    {
      id: 'justin-finch-fletchley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Justin Finch-Fletchley', it: 'Justin Finch-Fletchley' },
      summary: {
        en: 'A student of Hufflepuff.',
        it: 'Uno studente di Tassorosso.',
      },
      visual: { art: 'justin-finch-fletchley', tint: 'azure' },
    },
    // Books: called at the Sorting. Films: at most an extra in the first one. Show: seen in episode 2, not named by any source read.
    {
      id: 'terry-boot',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      untold: NOT_SHOWN.untold,
      name: { en: 'Terry Boot', it: 'Terry Boot' },
      summary: {
        en: 'A student of Ravenclaw.',
        it: 'Uno studente di Corvonero.',
      },
      visual: { art: 'terry-boot', tint: 'blue' },
    },
    // Books: called at the Sorting. Films: Hermione says her name in the second one. Show: no page read lists her.
    {
      id: 'millicent-bulstrode',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Millicent Bulstrode', it: 'Millicent Bulstrode' },
      summary: {
        en: 'A student of Slytherin.',
        it: 'Una studentessa di Serpeverde.',
      },
      visual: { art: 'millicent-bulstrode', tint: 'green' },
    },
    // Books: McGonagall takes Harry to him. Films: the same scene. Show: seen in episode 2, not named by any source read.
    {
      id: 'oliver-wood',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Oliver Wood', it: 'Oliver Baston' },
      summary: {
        en: 'The captain of the Gryffindor Quidditch team when Harry joins it.',
        it: 'Il capitano della squadra di Quidditch di Grifondoro quando arriva Harry.',
      },
      visual: { art: 'oliver-wood', tint: 'red' },
    },
    // Books: Pansy says her name at the flying lesson. Films: Neville says it in the first one, where she is not seen. Show: seen in episode 2, not named by any source read.
    {
      id: 'parvati-patil',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Parvati Patil', it: 'Calì Patil' },
      summary: {
        en: 'A student of Gryffindor.',
        it: 'Una studentessa di Grifondoro.',
      },
      visual: { art: 'parvati-patil', tint: 'pink' },
    },
    // Books: she speaks up at the first flying lesson. Films: in the cast of the sixth.
    {
      id: 'pansy-parkinson',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Pansy Parkinson', it: 'Pansy Parkinson' },
      summary: {
        en: 'A student of Slytherin.',
        it: 'Una studentessa di Serpeverde.',
      },
      visual: { art: 'pansy-parkinson', tint: 'magenta' },
    },
    // Books: Ron says his name at Harry’s first match. Films: in the cast of the first one. Show: seen in episode 2, not named by any source read.
    {
      id: 'dean-thomas',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dean Thomas', it: 'Dean Thomas' },
      summary: {
        en: 'A student of Gryffindor.',
        it: 'Uno studente di Grifondoro.',
      },
      visual: { art: 'dean-thomas', tint: 'teal' },
    },
    // Books: Lee names her in his commentary. Films: the same match. Show: seen in episode 2, not named by any source read.
    {
      id: 'angelina-johnson',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Angelina Johnson', it: 'Angelina Johnson' },
      summary: {
        en: 'A Chaser of the Gryffindor Quidditch team when Harry joins it.',
        it: 'Una Cacciatrice della squadra di Quidditch di Grifondoro quando arriva Harry.',
      },
      visual: { art: 'angelina-johnson', tint: 'vermilion' },
    },
    // Books: Lee names her in his commentary. Films: the same match. Show: seen in episode 2, not named by any source read.
    {
      id: 'alicia-spinnet',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Alicia Spinnet', it: 'Alicia Spinnet' },
      summary: {
        en: 'A Chaser of the Gryffindor Quidditch team when Harry joins it.',
        it: 'Una Cacciatrice della squadra di Quidditch di Grifondoro quando arriva Harry.',
      },
      visual: { art: 'alicia-spinnet', tint: 'flamingo' },
    },
    // Books: Lee names her in his commentary. Films: the same match. Show: seen in episode 2, not named by any source read.
    {
      id: 'katie-bell',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Katie Bell', it: 'Katie Bell' },
      summary: {
        en: 'A Chaser of the Gryffindor Quidditch team.',
        it: 'Una Cacciatrice della squadra di Quidditch di Grifondoro.',
      },
      visual: { art: 'katie-bell', tint: 'wine' },
    },
    // Books: Lee names him in his commentary. Films: the same match. Show: seen in episode 2, not named by any source read.
    {
      id: 'marcus-flint',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Marcus Flint', it: 'Marcus Flitt' },
      summary: {
        en: 'The captain of the Slytherin Quidditch team when Harry starts to play.',
        it: 'Il capitano della squadra di Quidditch di Serpeverde quando Harry comincia a giocare.',
      },
      visual: { art: 'marcus-flint', tint: 'acid' },
    },
    // Books: Lee names him in his commentary. Films: in the cast of the first one. Show: not in episodes 1 and 2.
    {
      id: 'adrian-pucey',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Adrian Pucey', it: 'Adrian Pucey' },
      summary: {
        en: 'A Chaser of the Slytherin Quidditch team.',
        it: 'Un Cacciatore della squadra di Quidditch di Serpeverde.',
      },
      visual: { art: 'adrian-pucey', tint: 'cyan' },
    },
    // Books: Lee names him in his commentary, by surname alone. Films: not named in the first two. Show: not in episodes 1 and 2.
    {
      id: 'bletchley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 11,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bletchley', it: 'Bletchley' },
      summary: {
        en: 'The Keeper of the Slytherin Quidditch team.',
        it: 'Il portiere della squadra di Quidditch di Serpeverde.',
      },
      visual: { art: 'bletchley', tint: 'violet' },
    },
  ],
  dossiers: {
    'lee-jordan': {
      chronicle: [
        ...chamberOfSecretsChronicles['lee-jordan'],
        ...orderOfThePhoenixChronicles['lee-jordan'],
      ],
      relationships: [
        ...studentRelationships['lee-jordan'],
        ...phoenixReturningStudentRelationships['lee-jordan'],
        ...princeReturningStudentRelationships['lee-jordan'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 6,
          film: 1,
          value: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          value: {
            en: 'Commentator of the Quidditch matches',
            it: 'Commentatore delle partite di Quidditch',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 146,
          value: {
            en: 'Former commentator of the Quidditch matches',
            it: 'Ex commentatore delle partite di Quidditch',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 6,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He is already at Hogwarts when Harry starts there.',
        it: 'È già a Hogwarts quando Harry comincia la scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 6, film: 1, value: 'alive' }],
    },
    'seamus-finnigan': {
      chronicle: [
        ...chamberOfSecretsChronicles['seamus-finnigan'],
        ...gobletOfFireChronicles['seamus-finnigan'],
        ...orderOfThePhoenixChronicles['seamus-finnigan'],
      ],
      relationships: [
        ...studentRelationships['seamus-finnigan'],
        ...azkabanReturningSecondRelationships['seamus-finnigan'],
        ...gobletReturningLaterRelationships['seamus-finnigan'],
        ...phoenixReturningStudentRelationships['seamus-finnigan'],
        ...princeReturningStudentRelationships['seamus-finnigan'],
      ],
      role: { en: 'Gryffindor student', it: 'Studente di Grifondoro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'His father is a Muggle and his mother is a witch.',
        it: 'Suo padre è un babbano e sua madre è una strega.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'alive' }],
    },
    'lavender-brown': {
      chronicle: [
        ...chamberOfSecretsChronicles['lavender-brown'],
        ...prisonerOfAzkabanChronicles['lavender-brown'],
      ],
      relationships: [
        ...studentRelationships['lavender-brown'],
        ...azkabanReturningSecondRelationships['lavender-brown'],
        ...gobletReturningLaterRelationships['lavender-brown'],
        ...phoenixReturningStudentRelationships['lavender-brown'],
        ...princeReturningStudentRelationships['lavender-brown'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 6,
          value: { en: 'Gryffindor student', it: 'Studentessa di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 146,
          value: {
            en: 'Gryffindor student, and Ron’s girlfriend',
            it: 'Studentessa di Grifondoro e ragazza di Ron',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 156,
          film: 6,
          value: {
            en: 'Gryffindor student, once Ron’s girlfriend',
            it: 'Studentessa di Grifondoro, ex ragazza di Ron',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 6,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'She starts at Hogwarts in the same year as Harry.',
        it: 'Comincia Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 6, value: 'alive' }],
    },
    'hannah-abbott': {
      chronicle: [
        ...chamberOfSecretsChronicles['hannah-abbott'],
        ...gobletOfFireChronicles['hannah-abbott'],
        ...orderOfThePhoenixChronicles['hannah-abbott'],
      ],
      relationships: [
        ...studentRelationships['hannah-abbott'],
        ...phoenixReturningStudentRelationships['hannah-abbott'],
        ...princeReturningStudentRelationships['hannah-abbott'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          value: { en: 'Hufflepuff student', it: 'Studentessa di Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'Hufflepuff prefect', it: 'Prefetta di Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'Former Hufflepuff prefect, whose mother was killed',
            it: 'Ex prefetta di Tassorosso, a cui hanno ucciso la madre',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          factions: ['hufflepuff'],
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['hufflepuff'],
          value: {
            en: 'Hufflepuff, and Dumbledore’s Army',
            it: 'Tassorosso ed Esercito di Silente',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'None. She has left Hogwarts',
            it: 'Nessuna. Ha lasciato Hogwarts',
          },
        },
      ],
      log: {
        en: 'She starts at Hogwarts in the same year as Harry.',
        it: 'Comincia Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, value: 'alive' }],
    },
    'susan-bones': {
      relationships: [
        ...phoenixReturningStudentRelationships['susan-bones'],
        ...princeReturningStudentRelationships['susan-bones'],
      ],
      chronicle: [
        ...chamberOfSecretsChronicles['susan-bones'],
        ...orderOfThePhoenixChronicles['susan-bones'],
      ],
      role: { en: 'Hufflepuff student', it: 'Studentessa di Tassorosso' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          factions: ['hufflepuff'],
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['hufflepuff'],
          value: {
            en: 'Hufflepuff, and Dumbledore’s Army',
            it: 'Tassorosso ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'The Sorting Hat puts her in Hufflepuff.',
        it: 'Il Cappello Parlante la assegna a Tassorosso.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'alive' }],
    },
    'justin-finch-fletchley': {
      chronicle: chamberOfSecretsChronicles['justin-finch-fletchley'],
      relationships: [
        ...studentRelationships['justin-finch-fletchley'],
        ...gobletReturningLaterRelationships['justin-finch-fletchley'],
        ...phoenixReturningStudentRelationships['justin-finch-fletchley'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 2,
          value: { en: 'Hufflepuff student', it: 'Studente di Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 28,
          film: 2,
          value: {
            en: 'Hufflepuff student, petrified',
            it: 'Studente di Tassorosso, pietrificato',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: { en: 'Hufflepuff student', it: 'Studente di Tassorosso' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 2,
          factions: ['hufflepuff'],
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['hufflepuff'],
          value: {
            en: 'Hufflepuff, and Dumbledore’s Army',
            it: 'Tassorosso ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He starts at Hogwarts in the same year as Harry.',
        it: 'Comincia Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 2, value: 'alive' }],
    },
    'terry-boot': {
      chronicle: [
        ...chamberOfSecretsChronicles['terry-boot'],
        ...orderOfThePhoenixChronicles['terry-boot'],
      ],
      relationships: [
        ...studentRelationships['terry-boot'],
        ...phoenixReturningStudentRelationships['terry-boot'],
        ...princeReturningStudentRelationships['terry-boot'],
      ],
      role: { en: 'Ravenclaw student', it: 'Studente di Corvonero' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          factions: ['ravenclaw'],
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          factions: ['ravenclaw'],
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'The Sorting Hat puts him in Ravenclaw.',
        it: 'Il Cappello Parlante lo assegna a Corvonero.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, value: 'alive' }],
    },
    'millicent-bulstrode': {
      chronicle: [
        ...chamberOfSecretsChronicles['millicent-bulstrode'],
        ...orderOfThePhoenixChronicles['millicent-bulstrode'],
      ],
      relationships: [
        ...studentRelationships['millicent-bulstrode'],
        ...phoenixReturningStudentRelationships['millicent-bulstrode'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 2,
          value: { en: 'Slytherin student', it: 'Studentessa di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 126,
          value: {
            en: 'Slytherin student and member of the Inquisitorial Squad',
            it: 'Studentessa di Serpeverde e membro della Squadra d’Inquisizione',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: { en: 'Slytherin student', it: 'Studentessa di Serpeverde' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 2,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'She starts at Hogwarts in the same year as Harry.',
        it: 'Comincia Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 2, value: 'alive' }],
    },
    'oliver-wood': {
      chronicle: [
        ...chamberOfSecretsChronicles['oliver-wood'],
        ...prisonerOfAzkabanChronicles['oliver-wood'],
        ...gobletOfFireChronicles['oliver-wood'],
      ],
      relationships: [
        ...studentRelationships['oliver-wood'],
        ...azkabanReturningSecondRelationships['oliver-wood'],
        ...gobletReturningLaterRelationships['oliver-wood'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          value: { en: 'Captain of Gryffindor', it: 'Capitano di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 10,
          film: 1,
          value: {
            en: 'Captain and Keeper of Gryffindor',
            it: 'Capitano e portiere di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: {
            en: 'Reserve player for Puddlemere United',
            it: 'Riserva del Puddlemere United',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 64,
          value: { en: 'Puddlemere United', it: 'Puddlemere United' },
        },
      ],
      log: {
        en: 'Professor McGonagall tells him that she has found him a Seeker.',
        it: 'La professoressa McGranitt gli dice di avergli trovato un Cercatore.',
      },
      status: [{ ...NOT_SHOWN, chapter: 9, film: 1, value: 'alive' }],
    },
    'parvati-patil': {
      chronicle: [
        ...chamberOfSecretsChronicles['parvati-patil'],
        ...prisonerOfAzkabanChronicles['parvati-patil'],
        ...gobletOfFireChronicles['parvati-patil'],
        ...orderOfThePhoenixChronicles['parvati-patil'],
      ],
      relationships: [
        ...studentRelationships['parvati-patil'],
        ...azkabanReturningSecondRelationships['parvati-patil'],
        ...gobletReturningLaterRelationships['parvati-patil'],
        ...phoenixReturningStudentRelationships['parvati-patil'],
        ...princeReturningStudentRelationships['parvati-patil'],
      ],
      role: { en: 'Gryffindor student', it: 'Studentessa di Grifondoro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'She starts at Hogwarts in the same year as Harry.',
        it: 'Comincia Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 9, film: 1, value: 'alive' }],
    },
    'pansy-parkinson': {
      chronicle: [
        ...chamberOfSecretsChronicles['pansy-parkinson'],
        ...gobletOfFireChronicles['pansy-parkinson'],
        ...orderOfThePhoenixChronicles['pansy-parkinson'],
      ],
      relationships: [
        ...studentRelationships['pansy-parkinson'],
        ...azkabanReturningSecondRelationships['pansy-parkinson'],
        ...gobletReturningLaterRelationships['pansy-parkinson'],
        ...phoenixReturningStudentRelationships['pansy-parkinson'],
        ...princeReturningStudentRelationships['pansy-parkinson'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 6,
          value: { en: 'Slytherin student', it: 'Studentessa di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: { en: 'Slytherin prefect', it: 'Prefetta di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 124,
          value: {
            en: 'Slytherin prefect and member of the Inquisitorial Squad',
            it: 'Prefetta di Serpeverde e membro della Squadra d’Inquisizione',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: { en: 'Slytherin prefect', it: 'Prefetta di Serpeverde' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 6,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'She is in the same house as Draco Malfoy.',
        it: 'È nella stessa casa di Draco Malfoy.',
      },
      status: [{ ...NOT_SHOWN, chapter: 9, film: 6, value: 'alive' }],
    },
    'dean-thomas': {
      chronicle: [
        ...chamberOfSecretsChronicles['dean-thomas'],
        ...gobletOfFireChronicles['dean-thomas'],
        ...orderOfThePhoenixChronicles['dean-thomas'],
      ],
      relationships: [
        ...studentRelationships['dean-thomas'],
        ...azkabanReturningSecondRelationships['dean-thomas'],
        ...phoenixReturningStudentRelationships['dean-thomas'],
        ...princeReturningStudentRelationships['dean-thomas'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          value: { en: 'Gryffindor student', it: 'Studente di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 146,
          value: {
            en: 'Gryffindor student, Chaser in place of Katie Bell',
            it: 'Studente di Grifondoro, Cacciatore al posto di Katie Bell',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 156,
          value: {
            en: 'Gryffindor student and reserve Chaser',
            it: 'Studente di Grifondoro e Cacciatore di riserva',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He starts at Hogwarts in the same year as Harry.',
        it: 'Comincia Hogwarts nello stesso anno di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, film: 1, value: 'alive' }],
    },
    'angelina-johnson': {
      chronicle: [
        ...chamberOfSecretsChronicles['angelina-johnson'],
        ...orderOfThePhoenixChronicles['angelina-johnson'],
      ],
      relationships: [
        ...studentRelationships['angelina-johnson'],
        ...azkabanReturningSecondRelationships['angelina-johnson'],
        ...gobletReturningLaterRelationships['angelina-johnson'],
        ...phoenixReturningStudentRelationships['angelina-johnson'],
        ...princeReturningStudentRelationships['angelina-johnson'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          value: { en: 'Gryffindor Chaser', it: 'Cacciatrice di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 106,
          value: {
            en: 'Captain and Chaser for Gryffindor',
            it: 'Capitana e Cacciatrice di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'Former captain and Chaser for Gryffindor',
            it: 'Ex capitana e Cacciatrice di Grifondoro',
          },
        },
      ],
      affiliation: GRYFFINDOR_PLAYERS,
      log: {
        en: 'She scores for Gryffindor in Harry’s first match.',
        it: 'Segna per Grifondoro nella prima partita di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, film: 1, value: 'alive' }],
    },
    'alicia-spinnet': {
      chronicle: [
        ...chamberOfSecretsChronicles['alicia-spinnet'],
        ...orderOfThePhoenixChronicles['alicia-spinnet'],
      ],
      relationships: [
        ...studentRelationships['alicia-spinnet'],
        ...azkabanReturningSecondRelationships['alicia-spinnet'],
        ...phoenixReturningStudentRelationships['alicia-spinnet'],
        ...princeReturningStudentRelationships['alicia-spinnet'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          value: { en: 'Gryffindor Chaser', it: 'Cacciatrice di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          value: {
            en: 'Former Gryffindor Chaser',
            it: 'Ex Cacciatrice di Grifondoro',
          },
        },
      ],
      affiliation: GRYFFINDOR_PLAYERS,
      log: {
        en: 'She is on the pitch in Harry’s first match.',
        it: 'È in campo nella prima partita di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, film: 1, value: 'alive' }],
    },
    'katie-bell': {
      chronicle: chamberOfSecretsChronicles['katie-bell'],
      relationships: [
        ...studentRelationships['katie-bell'],
        ...azkabanReturningSecondRelationships['katie-bell'],
        ...phoenixReturningStudentRelationships['katie-bell'],
        ...princeReturningStudentRelationships['katie-bell'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          value: { en: 'Gryffindor Chaser', it: 'Cacciatrice di Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 144,
          film: 6,
          value: {
            en: 'Gryffindor Chaser, hurt by a cursed necklace',
            it: 'Cacciatrice di Grifondoro, colpita da una collana maledetta',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 156,
          film: 6,
          value: {
            en: 'Gryffindor Chaser who recovered from a curse',
            it: 'Cacciatrice di Grifondoro, guarita da una maledizione',
          },
        },
      ],
      affiliation: GRYFFINDOR_PLAYERS,
      log: {
        en: 'She is on the team when Harry joins it.',
        it: 'È già in squadra quando arriva Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, film: 1, value: 'alive' }],
    },
    'marcus-flint': {
      chronicle: [
        ...chamberOfSecretsChronicles['marcus-flint'],
        ...prisonerOfAzkabanChronicles['marcus-flint'],
      ],
      relationships: [
        ...studentRelationships['marcus-flint'],
        ...azkabanReturningSecondRelationships['marcus-flint'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          value: { en: 'Captain of Slytherin', it: 'Capitano di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 113,
          value: {
            en: 'Former captain of Slytherin',
            it: 'Ex capitano di Serpeverde',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'He plays rough in Harry’s first match.',
        it: 'Gioca in modo violento nella prima partita di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, film: 1, value: 'alive' }],
    },
    'adrian-pucey': {
      chronicle: chamberOfSecretsChronicles['adrian-pucey'],
      relationships: studentRelationships['adrian-pucey'],
      role: { en: 'Slytherin Chaser', it: 'Cacciatore di Serpeverde' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'He is on the other side in Harry’s first match.',
        it: 'È tra gli avversari nella prima partita di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, film: 1, value: 'alive' }],
    },
    'bletchley': {
      chronicle: [
        ...chamberOfSecretsChronicles.bletchley,
        ...orderOfThePhoenixChronicles.bletchley,
      ],
      relationships: [
        ...studentRelationships.bletchley,
        ...phoenixReturningStudentRelationships.bletchley,
      ],
      role: { en: 'Slytherin Keeper', it: 'Portiere di Serpeverde' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 11,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'He does not stop Angelina Johnson’s goal in Harry’s first match.',
        it: 'Non para il tiro di Angelina Johnson nella prima partita di Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 11, value: 'alive' }],
    },
  },
}
