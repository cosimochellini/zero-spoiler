import type { PlaceDossier } from '~/data/types'

import { creatureRelationships } from './chamber-of-secrets-creatures.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The last chapters' characters, the creatures and the Chamber (#2682). What
 * a later chapter tells is a dated step, and nothing here hints at it before.
 * Gates and what is still open:
 * docs/content-provenance/harry-potter-second-story.md.
 */
export const chamberOfSecretsCreatures: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Ron tells Harry who he is. Films: Mrs Weasley and Percy say his name.
    {
      id: 'errol',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Errol', it: 'Errol' },
      summary: {
        en: 'The owl that brings the Weasleys their post.',
        it: 'Il gufo che porta la posta ai Weasley.',
      },
      visual: { art: 'errol', tint: 'wine' },
    },
    // Books: Dumbledore explains what he is. Films: the same scene. Show: not in episodes 1 and 2.
    {
      id: 'fawkes',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 29,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fawkes', it: 'Fanny' },
      summary: {
        en: 'Albus Dumbledore’s phoenix.',
        it: 'La fenice di Albus Silente.',
      },
      visual: { art: 'fawkes', tint: 'vermilion' },
    },
    // Books: his name is in the diary, and he is called by it in the memory. Films: Hermione reads his name in the diary.
    {
      id: 'tom-riddle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 30,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Tom Riddle', it: 'Tom Riddle' },
      summary: {
        en: 'A boy who was at Hogwarts fifty years ago. An old diary was his.',
        it: 'Un ragazzo che era a Hogwarts cinquant’anni fa. Un vecchio diario era suo.',
      },
      visual: { art: 'tom-riddle', tint: 'lavender' },
    },
    // Books: Riddle talks about him in the memory. Films: the second one speaks of him without a name; the fourth names him.
    {
      id: 'tom-riddles-father',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 30,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      // The ordinary Italian word for “father”.
      shortNames: { drop: ['Padre'] },
      name: { en: 'Tom Riddle’s father', it: 'Padre di Tom Riddle' },
      summary: {
        en: 'A Muggle whose son went to Hogwarts.',
        it: 'Un babbano con un figlio che ha studiato a Hogwarts.',
      },
      visual: { art: 'tom-riddles-father', tint: 'ocher' },
    },
    // Books: Riddle talks about him in the memory. Films: in the second one it is only Riddle’s middle name.
    {
      id: 'marvolo',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 30,
      untold: NOT_SHOWN.untold,
      name: { en: 'Marvolo', it: 'Orvoloson' },
      summary: {
        en: 'The grandfather of Tom Riddle.',
        it: 'Il nonno di Tom Riddle.',
      },
      visual: { art: 'marvolo', tint: 'violet' },
    },
    // Books: the spiders call him. Films: Harry says his name.
    {
      id: 'aragog',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 32,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Aragog', it: 'Aragog' },
      summary: {
        en: 'A giant spider of the Forbidden Forest.',
        it: 'Un ragno gigante della Foresta Proibita.',
      },
      visual: { art: 'aragog', tint: 'orange' },
    },
    // Books: Aragog says her name. Films: not named in the second one.
    {
      id: 'mosag',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 32,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mosag', it: 'Mosag' },
      summary: {
        en: 'A giant spider, the mate of Aragog.',
        it: 'Un ragno gigante, la compagna di Aragog.',
      },
      visual: { art: 'mosag', tint: 'pink' },
    },
    // Books: Hermione’s page from a library book tells what it is. Films: the same page.
    {
      id: 'chamber-monster',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 33,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Basilisk', it: 'Basilisco' },
      summary: {
        en: 'A huge snake that can kill with a look.',
        it: 'Un serpente enorme che può uccidere con lo sguardo.',
      },
      visual: { art: 'chamber-monster', tint: 'acid' },
    },
    // Books: the words on the wall. Films: the same words.
    {
      id: 'chamber-of-secrets',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Chamber of Secrets', it: 'Camera dei Segreti' },
      summary: {
        en: 'A mysterious place that has to do with Hogwarts.',
        it: 'Un luogo misterioso che ha a che fare con Hogwarts.',
      },
      visual: { art: 'chamber-of-secrets', tint: 'green' },
    },
  ],
  dossiers: {
    'errol': {
      chronicle: chamberOfSecretsChronicles.errol,
      relationships: creatureRelationships.errol,
      role: { en: 'The Weasleys’ owl', it: 'Gufo dei Weasley' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
        },
      ],
      log: {
        en: 'Every delivery is hard work for him.',
        it: 'Per lui ogni consegna è una gran fatica.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, film: 2, value: 'alive' }],
    },
    'fawkes': {
      chronicle: [
        ...chamberOfSecretsChronicles.fawkes,
        ...gobletOfFireChronicles.fawkes,
        ...orderOfThePhoenixChronicles.fawkes,
      ],
      relationships: [
        ...creatureRelationships.fawkes,
        ...gobletReturningLaterRelationships.fawkes,
        ...phoenixReturningLaterRelationships.fawkes,
        ...princeReturningLaterRelationships.fawkes,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 29,
          film: 2,
          value: { en: 'Dumbledore’s phoenix', it: 'Fenice di Silente' },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          film: 6,
          value: {
            en: 'Dumbledore’s phoenix, who left after his death',
            it: 'Fenice di Silente, andata via dopo la sua morte',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 29,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          film: 6,
          value: {
            en: 'None. The phoenix has left Hogwarts',
            it: 'Nessuna. Ha lasciato Hogwarts',
          },
        },
      ],
      log: {
        en: 'Harry sees him catch fire and be born again from the ashes.',
        it: 'Harry la vede prendere fuoco e rinascere dalle ceneri.',
      },
      status: [{ ...NOT_SHOWN, chapter: 29, film: 2, value: 'alive' }],
    },
    'tom-riddle': {
      chronicle: chamberOfSecretsChronicles['tom-riddle'],
      relationships: [
        ...creatureRelationships['tom-riddle'],
        ...princeReturningLaterRelationships['tom-riddle'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          film: 2,
          value: {
            en: 'Hogwarts student fifty years ago',
            it: 'Studente di Hogwarts cinquant’anni fa',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 34,
          film: 2,
          value: {
            en: 'The young Lord Voldemort',
            it: 'Lord Voldemort da giovane',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 155,
          film: 6,
          value: {
            en: 'The young Lord Voldemort, who asks about Horcruxes',
            it: 'Lord Voldemort da giovane, che chiede degli Horcrux',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 34,
          film: 2,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'The school gave him an award for special services.',
        it: 'La scuola gli diede un premio per servizi speciali.',
      },
      status: [{ ...NOT_SHOWN, chapter: 30, film: 2, value: 'unknown' }],
    },
    'tom-riddles-father': {
      chronicle: [
        ...chamberOfSecretsChronicles['tom-riddles-father'],
        ...gobletOfFireChronicles['tom-riddles-father'],
      ],
      relationships: [
        ...creatureRelationships['tom-riddles-father'],
        ...gobletReturningLaterRelationships['tom-riddles-father'],
        ...princeReturningLaterRelationships['tom-riddles-father'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          film: 4,
          value: { en: 'Father of Tom Riddle', it: 'Padre di Tom Riddle' },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          value: {
            en: 'Father of Lord Voldemort, who killed him',
            it: 'Padre di Lord Voldemort, che lo ha ucciso',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          film: 4,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'His son has the same first name.',
        it: 'Suo figlio ha lo stesso nome.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 30, film: 4, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 89, film: 4, value: 'deceased' },
      ],
    },
    'marvolo': {
      chronicle: chamberOfSecretsChronicles.marvolo,
      relationships: [
        ...creatureRelationships.marvolo,
        ...princeReturningLaterRelationships.marvolo,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          value: { en: 'Grandfather of Tom Riddle', it: 'Nonno di Tom Riddle' },
        },
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: {
            en: 'Grandfather of Lord Voldemort, and a descendant of Slytherin',
            it: 'Nonno di Lord Voldemort e discendente di Serpeverde',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Riddle’s middle name comes from him.',
        it: 'Il secondo nome di Riddle viene da lui.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 30, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 142, value: 'deceased' },
      ],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: { en: 'Marvolo Gaunt', it: 'Orvoloson Gaunt' },
        },
      ],
    },
    'aragog': {
      chronicle: chamberOfSecretsChronicles.aragog,
      relationships: [
        ...creatureRelationships.aragog,
        ...princeReturningLaterRelationships.aragog,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 32,
          film: 2,
          value: {
            en: 'Head of the forest spiders',
            it: 'Capo dei ragni della foresta',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 154,
          film: 6,
          value: {
            en: 'Former head of the forest spiders',
            it: 'Ex capo dei ragni della foresta',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 32,
          film: 2,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Hagrid kept him at Hogwarts when he was a student there.',
        it: 'Hagrid lo teneva a Hogwarts quando era studente.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 32, film: 2, value: 'alive' },
        { ...NOT_SHOWN, chapter: 154, film: 6, value: 'deceased' },
      ],
    },
    'mosag': {
      chronicle: chamberOfSecretsChronicles.mosag,
      relationships: [
        ...creatureRelationships.mosag,
        ...princeReturningLaterRelationships.mosag,
      ],
      role: { en: 'Mate of Aragog', it: 'Compagna di Aragog' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 32,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: { en: 'Hagrid found her for him.', it: 'Gliel’ha trovata Hagrid.' },
      status: [{ ...NOT_SHOWN, chapter: 32, value: 'unknown' }],
    },
    'chamber-monster': {
      chronicle: chamberOfSecretsChronicles['chamber-monster'],
      relationships: creatureRelationships['chamber-monster'],
      role: {
        en: 'Monster of the Chamber of Secrets',
        it: 'Mostro della Camera dei Segreti',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 33,
          film: 2,
          value: { en: 'Salazar Slytherin', it: 'Salazar Serpeverde' },
        },
      ],
      log: {
        en: 'It moves around Hogwarts through the pipes.',
        it: 'Si sposta per Hogwarts attraverso le tubature.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 33, film: 2, value: 'alive' },
        { ...NOT_SHOWN, chapter: 34, film: 2, value: 'deceased' },
      ],
    },
  },
}

/** What this place is, and who is first met there. */
export const CHAMBER_OF_SECRETS_CREATURES_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'chamber-of-secrets': {
    form: 'chamber',
    region: 'school-grounds',
    landmark: {
      en: 'The message that names it',
      it: 'La scritta che ne parla',
    },
    log: {
      en: 'Words on a wall at the school say that it has been opened.',
      it: 'Una scritta su un muro della scuola dice che è stata aperta.',
    },
    filedHere: [],
  },
}
