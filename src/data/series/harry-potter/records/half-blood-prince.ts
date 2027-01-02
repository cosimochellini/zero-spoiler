import { halfBloodPrinceHogwarts } from './half-blood-prince-hogwarts'
import { halfBloodPrinceLast } from './half-blood-prince-last'
import { halfBloodPrinceMinistry } from './half-blood-prince-ministry'
import { halfBloodPrincePast } from './half-blood-prince-past'
import { princeLeadRelationships } from './half-blood-prince.relationships'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The sixth story: book 6 (chapters 133 to 162) and film 6. The show has not
 * told it, so each record is `NOT_SHOWN`, unless one of the show's episodes
 * already names it. A record an earlier story names is filed with that story,
 * in its `-omitted.ts` module: here it would open this story's
 * heading there. The points are the Harry Potter Wiki's, listed with what is
 * still open in `docs/content-provenance/harry-potter-sixth-story.md`.
 */
export const halfBloodPrince: PotterSaga = {
  name: { en: 'The Half-Blood Prince', it: 'Il Principe Mezzosangue' },
  heading: {
    id: 'the-half-blood-prince',
    summary: {
      en: 'The sixth story: the sixth book and the sixth film.',
      it: 'La sesta storia: il sesto libro e il sesto film.',
    },
    visual: { art: 'the-half-blood-prince', tint: 'green' },
  },
  entries: [
    // Books: Dumbledore takes Harry to meet him (quoted). Films: the same visit in the sixth (quoted).
    {
      id: 'horace-slughorn',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 136,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Horace Slughorn', it: 'Horace Lumacorno' },
      summary: {
        en: 'An elderly Hogwarts teacher who likes comfort and the company of famous people.',
        it: 'Un anziano insegnante di Hogwarts che ama le comodità e la compagnia delle persone famose.',
      },
      visual: { art: 'horace-slughorn', tint: 'wine' },
    },
    // Books: she introduces herself to Harry on the train (quoted). Films: Hermione names her to Harry in the sixth (quoted).
    {
      id: 'romilda-vane',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 139,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Romilda Vane', it: 'Romilda Vane' },
      summary: {
        en: 'A Hogwarts student who is interested in Harry.',
        it: 'Una studentessa di Hogwarts che si interessa a Harry.',
      },
      visual: { art: 'romilda-vane', tint: 'magenta' },
    },
    // Books: Slughorn’s lunch on the train (quoted). Films: in the sixth, where Snape calls him by his surname (quoted).
    {
      id: 'cormac-mclaggen',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 139,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cormac McLaggen', it: 'Cormac McLaggen' },
      summary: {
        en: 'A large Hogwarts student who is very sure of himself.',
        it: 'Uno studente di Hogwarts grande e grosso, molto sicuro di sé.',
      },
      visual: { art: 'cormac-mclaggen', tint: 'orange' },
    },
    // Books: Dumbledore shows Harry a memory of her family in the sixth. Films: the sixth does not give her name.
    {
      id: 'merope-gaunt',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 142,
      untold: NOT_SHOWN.untold,
      name: { en: 'Merope Gaunt', it: 'Merope Gaunt' },
      summary: {
        en: 'Marvolo Gaunt’s daughter. She lived in fear of her father and her brother.',
        it: 'La figlia di Orvoloson Gaunt. Viveva nella paura del padre e del fratello.',
      },
      visual: { art: 'merope-gaunt', tint: 'lavender' },
    },
    // Books: Snape says his surname to Bellatrix Lestrange (quoted); the first name comes later. Films: in the cast of the sixth, in several scenes.
    {
      id: 'fenrir-greyback',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 134,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fenrir Greyback', it: 'Fenrir Greyback' },
      summary: {
        en: 'A man who serves Lord Voldemort together with the Death Eaters.',
        it: 'Un uomo che serve Lord Voldemort insieme ai Mangiamorte.',
      },
      visual: { art: 'fenrir-greyback', tint: 'vermilion' },
    },
    ...halfBloodPrinceMinistry.entries,
    ...halfBloodPrinceHogwarts.entries,
    ...halfBloodPrincePast.entries,
    ...halfBloodPrinceLast.entries,
  ],
  dossiers: {
    'horace-slughorn': {
      relationships: princeLeadRelationships['horace-slughorn'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 136,
          film: 6,
          value: {
            en: 'Retired teacher who agrees to go back to Hogwarts',
            it: 'Insegnante in pensione che accetta di tornare a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 140,
          film: 6,
          value: { en: 'Potions teacher', it: 'Insegnante di Pozioni' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 136,
          film: 6,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Hogwarts, and the Slug Club',
            it: 'Hogwarts e Lumaclub',
          },
        },
      ],
      log: {
        en: 'Dumbledore and Harry find him in a Muggle house, disguised as an armchair.',
        it: 'Silente e Harry lo trovano in una casa babbana, travestito da poltrona.',
      },
      status: [{ ...NOT_SHOWN, chapter: 136, film: 6, value: 'alive' }],
    },
    'romilda-vane': {
      relationships: princeLeadRelationships['romilda-vane'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 150,
          film: 6,
          value: {
            en: 'Student whose love potion Ron took by mistake',
            it: 'Studentessa il cui filtro d’amore è stato preso da Ron per sbaglio',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          film: 6,
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
      ],
      log: {
        en: 'She does not hide that she likes Harry.',
        it: 'Non nasconde che Harry le piace.',
      },
      status: [{ ...NOT_SHOWN, chapter: 139, film: 6, value: 'alive' }],
    },
    'cormac-mclaggen': {
      relationships: princeLeadRelationships['cormac-mclaggen'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 151,
          value: {
            en: 'Student who played as Gryffindor Keeper in Ron’s place',
            it: 'Studente che ha giocato come Portiere di Grifondoro al posto di Ron',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: { en: 'The Slug Club', it: 'Lumaclub' },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          film: 6,
          value: {
            en: 'Gryffindor, and the Slug Club',
            it: 'Grifondoro e Lumaclub',
          },
        },
      ],
      log: {
        en: 'Slughorn invites him among his guests because he has an important uncle.',
        it: 'Lumacorno lo invita tra i suoi ospiti perché ha uno zio importante.',
      },
      status: [{ ...NOT_SHOWN, chapter: 139, film: 6, value: 'alive' }],
    },
    'merope-gaunt': {
      relationships: princeLeadRelationships['merope-gaunt'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: {
            en: 'Marvolo Gaunt’s daughter, and Lord Voldemort’s mother',
            it: 'Figlia di Orvoloson Gaunt e madre di Lord Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: {
            en: 'Lord Voldemort’s mother, who died an hour after he was born',
            it: 'Madre di Lord Voldemort, morta un’ora dopo la sua nascita',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: { en: 'The Gaunt family', it: 'Famiglia Gaunt' },
        },
      ],
      log: {
        en: 'In a memory, her father attacks her in front of Bob Ogden, who uses magic to protect her.',
        it: 'In un ricordo il padre la aggredisce davanti a Bob Ogden, che usa la magia per proteggerla.',
      },
      status: [{ ...NOT_SHOWN, chapter: 142, value: 'deceased' }],
    },
    'fenrir-greyback': {
      relationships: princeLeadRelationships['fenrir-greyback'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 134,
          film: 6,
          value: {
            en: 'Follower of Lord Voldemort',
            it: 'Seguace di Lord Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 148,
          value: {
            en: 'Werewolf who serves Lord Voldemort, and who bit Remus Lupin',
            it: 'Lupo mannaro al servizio di Lord Voldemort, che ha morso Remus Lupin',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          value: {
            en: 'Werewolf who wounded Bill Weasley',
            it: 'Lupo mannaro che ha ferito Bill Weasley',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 134,
          film: 6,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'In the new war he is on Voldemort’s side.',
        it: 'Nella nuova guerra sta dalla parte di Voldemort.',
      },
      status: [{ ...NOT_SHOWN, chapter: 134, film: 6, value: 'alive' }],
    },
    ...halfBloodPrinceMinistry.dossiers,
    ...halfBloodPrinceHogwarts.dossiers,
    ...halfBloodPrincePast.dossiers,
    ...halfBloodPrinceLast.dossiers,
  },
}
