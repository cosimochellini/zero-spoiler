import type { PlaceDossier } from '~/data/types'

import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { azkabanHogwartsRelationships } from './prisoner-of-azkaban-hogwarts.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The staff, students and classrooms of the third story (#2739):
 * book 3 is chapters 36 to 57, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-third-story.md.
 */
export const prisonerOfAzkabanHogwarts: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Dumbledore announces that he has retired. Films: the same speech.
    {
      id: 'professor-kettleburn',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 40,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Kettleburn', it: 'Professor Kettleburn' },
      summary: {
        en: 'The teacher who taught Care of Magical Creatures before Hagrid.',
        it: 'L’insegnante di Cura delle Creature Magiche prima di Hagrid.',
      },
      visual: { art: 'professor-kettleburn', tint: 'orange' },
    },
    // Books: on the way to the first Divination lesson. Films: in the cast of the third, but cut from the film.
    {
      id: 'sir-cadogan',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 41,
      untold: NOT_SHOWN.untold,
      name: { en: 'Sir Cadogan', it: 'Sir Cadogan' },
      summary: {
        en: 'A knight in a painting, always looking for a fight.',
        it: 'Un cavaliere in un quadro, sempre in cerca di un duello.',
      },
      visual: { art: 'sir-cadogan', tint: 'ice' },
    },
    // Books: Ron says whom Hermione was talking to (quoted). Films: not in the third.
    {
      id: 'professor-vector',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 47,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Vector', it: 'Professoressa Vector' },
      summary: {
        en: 'The teacher of Arithmancy, a subject Hermione takes.',
        it: 'L’insegnante di Aritmanzia, una materia che Hermione studia.',
      },
      visual: { art: 'professor-vector', tint: 'blue' },
    },
    // Books: Wood warns his team about him. Films: an uncredited part in the third; named in the fourth.
    {
      id: 'cedric-diggory',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 44,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cedric Diggory', it: 'Cedric Diggory' },
      summary: {
        en: 'A student of Hufflepuff, older than Harry.',
        it: 'Uno studente di Tassorosso, più grande di Harry.',
      },
      visual: { art: 'cedric-diggory', tint: 'yellow' },
    },
    // Books: Dumbledore speaks to him at the table. Films: not in the third.
    {
      id: 'derek',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 46,
      untold: NOT_SHOWN.untold,
      name: { en: 'Derek', it: 'Derek' },
      summary: {
        en: 'A student who stays at Hogwarts for Christmas.',
        it: 'Uno studente che resta a Hogwarts per Natale.',
      },
      visual: { art: 'derek', tint: 'sand' },
    },
    // Books: Wood names her before the match. Films: named in the fourth.
    {
      id: 'cho-chang',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 48,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cho Chang', it: 'Cho Chang' },
      summary: {
        en: 'A student of Ravenclaw, older than Harry.',
        it: 'Una studentessa di Corvonero, più grande di Harry.',
      },
      visual: { art: 'cho-chang', tint: 'azure' },
    },
    // Books: at the match. Films: the credits of the fourth.
    {
      id: 'roger-davies',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 48,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Roger Davies', it: 'Roger Davies' },
      summary: {
        en: 'A student of Ravenclaw, older than Harry.',
        it: 'Uno studente di Corvonero, più grande di Harry.',
      },
      visual: { art: 'roger-davies', tint: 'cyan' },
    },
    // Books: Lee names the team at the final. Films: not in the third.
    {
      id: 'warrington',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 50,
      untold: NOT_SHOWN.untold,
      name: { en: 'Warrington', it: 'Warrington' },
      summary: {
        en: 'A Chaser on Slytherin’s Quidditch team.',
        it: 'Un Cacciatore della squadra di Quidditch di Serpeverde.',
      },
      visual: { art: 'warrington', tint: 'green' },
    },
    // Books: Lee names the team at the final. Films: not in the third.
    {
      id: 'montague',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 50,
      untold: NOT_SHOWN.untold,
      name: { en: 'Montague', it: 'Montague' },
      summary: {
        en: 'A Chaser on Slytherin’s Quidditch team in Harry’s third year.',
        it: 'Un Cacciatore della squadra di Quidditch di Serpeverde al terzo anno di Harry.',
      },
      visual: { art: 'montague', tint: 'teal' },
    },
    // Books: Lee names the team at the final. Films: no naming found.
    {
      id: 'derrick',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 50,
      untold: NOT_SHOWN.untold,
      name: { en: 'Derrick', it: 'Derrick' },
      summary: {
        en: 'A Beater on Slytherin’s Quidditch team in Harry’s third year.',
        it: 'Un Battitore della squadra di Quidditch di Serpeverde al terzo anno di Harry.',
      },
      visual: { art: 'derrick', tint: 'acid' },
    },
    // Books: Lee names the team at the final. Films: no naming found. Show: in the cast of episode 2, with no naming found.
    {
      id: 'bole',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 50,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bole', it: 'Bole' },
      summary: {
        en: 'A Beater on Slytherin’s Quidditch team in Harry’s third year.',
        it: 'Un Battitore della squadra di Quidditch di Serpeverde al terzo anno di Harry.',
      },
      visual: { art: 'bole', tint: 'wine' },
    },
    // Books: the first lesson. Films: the same lesson.
    {
      id: 'divination-classroom',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 41,
      revealedAtFilm: 3,
      untold: NOT_SHOWN.untold,
      name: { en: 'Divination classroom', it: 'Aula di Divinazione' },
      summary: {
        en: 'The classroom at the top of a tower, where the future is read.',
        it: 'L’aula in cima a una torre, dove si legge il futuro.',
      },
      visual: { art: 'divination-classroom', tint: 'magenta' },
    },
  ],
  dossiers: {
    'professor-kettleburn': {
      chronicle: prisonerOfAzkabanChronicles['professor-kettleburn'],
      relationships: azkabanHogwartsRelationships['professor-kettleburn'],
      role: {
        en: 'Former Care of Magical Creatures teacher',
        it: 'Ex insegnante di Cura delle Creature Magiche',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'None. He has left Hogwarts',
            it: 'Nessuna. Ha lasciato Hogwarts',
          },
        },
      ],
      log: {
        en: 'He retires to spend more time with the limbs he has left.',
        it: 'Va in pensione per passare più tempo con gli arti che gli restano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 40, film: 3, value: 'alive' }],
    },
    'sir-cadogan': {
      chronicle: prisonerOfAzkabanChronicles['sir-cadogan'],
      relationships: azkabanHogwartsRelationships['sir-cadogan'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          value: { en: 'Knight in a painting', it: 'Cavaliere in un quadro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 44,
          value: {
            en: 'Guard of the Gryffindor entrance, in a painting',
            it: 'Guardiano dell’ingresso di Grifondoro, in un quadro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 49,
          value: { en: 'Knight in a painting', it: 'Cavaliere in un quadro' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 41,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He shows Harry, Ron and Hermione the way to the North Tower.',
        it: 'Mostra a Harry, Ron e Hermione la strada per la Torre Nord.',
      },
      status: [{ ...NOT_SHOWN, chapter: 41, value: 'unknown' }],
    },
    'professor-vector': {
      chronicle: prisonerOfAzkabanChronicles['professor-vector'],
      relationships: azkabanHogwartsRelationships['professor-vector'],
      role: { en: 'Arithmancy teacher', it: 'Insegnante di Aritmanzia' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 47,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Ron overhears her talking with Hermione about the last lesson.',
        it: 'Ron la sente parlare con Hermione dell’ultima lezione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 47, value: 'alive' }],
    },
    'cedric-diggory': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['cedric-diggory'],
        ...gobletOfFireChronicles['cedric-diggory'],
      ],
      relationships: [
        ...azkabanHogwartsRelationships['cedric-diggory'],
        ...gobletReturningLaterRelationships['cedric-diggory'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 44,
          film: 4,
          value: { en: 'Hufflepuff student', it: 'Studente di Tassorosso' },
        },
        {
          ...NOT_SHOWN,
          chapter: 44,
          value: {
            en: 'Captain and Seeker of Hufflepuff',
            it: 'Capitano e Cercatore di Tassorosso',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 73,
          film: 4,
          value: {
            en: 'Hogwarts champion in the Triwizard Tournament',
            it: 'Campione di Hogwarts al Torneo Tremaghi',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 44,
          film: 4,
          value: { en: 'Hufflepuff', it: 'Tassorosso' },
        },
      ],
      log: {
        en: 'He is older than Harry, and likes to win fairly.',
        it: 'È più grande di Harry, e gli piace vincere in modo leale.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 44, film: 4, value: 'alive' },
        { ...NOT_SHOWN, chapter: 89, film: 4, value: 'deceased' },
      ],
    },
    'derek': {
      chronicle: prisonerOfAzkabanChronicles.derek,
      relationships: azkabanHogwartsRelationships.derek,
      role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 46,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He goes red when Dumbledore offers him sausages at Christmas lunch.',
        it: 'Diventa rosso quando Silente gli offre le salsicce al pranzo di Natale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 46, value: 'alive' }],
    },
    'cho-chang': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['cho-chang'],
        ...gobletOfFireChronicles['cho-chang'],
        ...orderOfThePhoenixChronicles['cho-chang'],
      ],
      relationships: [
        ...azkabanHogwartsRelationships['cho-chang'],
        ...gobletReturningLaterRelationships['cho-chang'],
        ...phoenixReturningLaterRelationships['cho-chang'],
        ...princeReturningLaterRelationships['cho-chang'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 48,
          film: 4,
          value: { en: 'Ravenclaw student', it: 'Studentessa di Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 48,
          value: { en: 'Seeker of Ravenclaw', it: 'Cercatrice di Corvonero' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 48,
          film: 4,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['ravenclaw'],
          value: {
            en: 'Ravenclaw, and Dumbledore’s Army',
            it: 'Corvonero ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'Harry cannot help noticing her.',
        it: 'Harry non può fare a meno di notarla.',
      },
      status: [{ ...NOT_SHOWN, chapter: 48, film: 4, value: 'alive' }],
    },
    'roger-davies': {
      chronicle: [
        ...prisonerOfAzkabanChronicles['roger-davies'],
        ...gobletOfFireChronicles['roger-davies'],
        ...orderOfThePhoenixChronicles['roger-davies'],
      ],
      relationships: [
        ...azkabanHogwartsRelationships['roger-davies'],
        ...gobletReturningLaterRelationships['roger-davies'],
        ...phoenixReturningLaterRelationships['roger-davies'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 48,
          film: 4,
          value: { en: 'Ravenclaw student', it: 'Studente di Corvonero' },
        },
        {
          ...NOT_SHOWN,
          chapter: 48,
          value: { en: 'Captain of Ravenclaw', it: 'Capitano di Corvonero' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 48,
          film: 4,
          value: { en: 'Ravenclaw', it: 'Corvonero' },
        },
      ],
      log: {
        en: 'He is in the same house as Cho Chang.',
        it: 'È della stessa casa di Cho Chang.',
      },
      status: [{ ...NOT_SHOWN, chapter: 48, film: 4, value: 'alive' }],
    },
    'warrington': {
      chronicle: [
        ...prisonerOfAzkabanChronicles.warrington,
        ...orderOfThePhoenixChronicles.warrington,
      ],
      relationships: [
        ...azkabanHogwartsRelationships.warrington,
        ...phoenixReturningLaterRelationships.warrington,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Chaser for Slytherin', it: 'Cacciatore di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 124,
          value: {
            en: 'Chaser for Slytherin and member of the Inquisitorial Squad',
            it: 'Cacciatore di Serpeverde e membro della Squadra d’Inquisizione',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: { en: 'Chaser for Slytherin', it: 'Cacciatore di Serpeverde' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'Lee Jordan hints that he was picked for his size.',
        it: 'Lee Jordan lascia capire che è stato scelto per la sua stazza.',
      },
      status: [{ ...NOT_SHOWN, chapter: 50, value: 'alive' }],
    },
    'montague': {
      chronicle: [
        ...prisonerOfAzkabanChronicles.montague,
        ...orderOfThePhoenixChronicles.montague,
      ],
      relationships: [
        ...azkabanHogwartsRelationships.montague,
        ...phoenixReturningLaterRelationships.montague,
        ...princeReturningLaterRelationships.montague,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Chaser for Slytherin', it: 'Cacciatore di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 113,
          value: {
            en: 'Captain and Chaser for Slytherin',
            it: 'Capitano e Cacciatore di Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 122,
          value: {
            en: 'Captain of Slytherin and member of the Inquisitorial Squad',
            it: 'Capitano di Serpeverde e membro della Squadra d’Inquisizione',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: {
            en: 'Captain and Chaser for Slytherin',
            it: 'Capitano e Cacciatore di Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 146,
          value: {
            en: 'Former captain of Slytherin',
            it: 'Ex capitano di Serpeverde',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'In the final he grabs Katie Bell by the head instead of taking the ball.',
        it: 'In finale afferra Katie Bell per la testa invece di prendere la palla.',
      },
      status: [{ ...NOT_SHOWN, chapter: 50, value: 'alive' }],
    },
    'derrick': {
      chronicle: prisonerOfAzkabanChronicles.derrick,
      relationships: azkabanHogwartsRelationships.derrick,
      role: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Beater for Slytherin', it: 'Battitore di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 113,
          value: {
            en: 'Former Beater for Slytherin',
            it: 'Ex Battitore di Serpeverde',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'He plays in the final that Gryffindor wins.',
        it: 'Gioca nella finale vinta da Grifondoro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 50, value: 'alive' }],
    },
    'bole': {
      chronicle: prisonerOfAzkabanChronicles.bole,
      relationships: azkabanHogwartsRelationships.bole,
      role: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Beater for Slytherin', it: 'Battitore di Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 113,
          value: {
            en: 'Former Beater for Slytherin',
            it: 'Ex Battitore di Serpeverde',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 50,
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'In the final he hits Alicia Spinnet with his club, and says he took her for a Bludger.',
        it: 'In finale colpisce Alicia Spinnet con la mazza, e dice di averla scambiata per un Bolide.',
      },
      status: [{ ...NOT_SHOWN, chapter: 50, value: 'alive' }],
    },
  },
}

export const PRISONER_OF_AZKABAN_HOGWARTS_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'divination-classroom': {
    form: 'classroom',
    region: 'school-grounds',
    landmark: { en: 'The small round tables', it: 'I tavolini rotondi' },
    log: {
      en: 'Harry, Ron and Hermione read tea leaves here at their first lesson.',
      it: 'Qui Harry, Ron e Hermione leggono le foglie di tè alla prima lezione.',
    },
    filedHere: ['sybill-trelawney'],
  },
}
