import type { PlaceDossier } from '~/data/types'

import { wizardingWorldRelationships } from './chamber-of-secrets-wizarding-world.relationships'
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
 * The families, shops and officials of the second story (#2679): book 2 is
 * chapters 18 to 35, and the show has not told it. Gates and what is still
 * open: docs/content-provenance/harry-potter-second-story.md.
 */
export const chamberOfSecretsWizardingWorld: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Vernon rehearses the dinner. Films: the same dinner.
    {
      id: 'mr-mason',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 18,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Mason', it: 'Signor Mason' },
      summary: {
        en: 'A client Vernon Dursley invites to dinner.',
        it: 'Un cliente che Vernon Dursley invita a cena.',
      },
      visual: { art: 'mr-mason', tint: 'ocher' },
    },
    // The same scenes as her husband.
    {
      id: 'mrs-mason',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 18,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Mason', it: 'Signora Mason' },
      summary: {
        en: 'Mr Mason’s wife, invited with him to dinner at the Dursleys’.',
        it: 'La moglie del signor Mason, invitata con lui a cena dai Dursley.',
      },
      visual: { art: 'mrs-mason', tint: 'pink' },
    },
    // Books: her signature is on the letter. Films: the letter of the second is cut; her voice reads another in the fifth.
    {
      id: 'mafalda-hopkirk',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 19,
      revealedAtFilm: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mafalda Hopkirk', it: 'Mafalda Hopkirk' },
      summary: {
        en: 'A witch who writes to Harry for the Ministry of Magic.',
        it: 'Una strega che scrive a Harry per conto del Ministero della Magia.',
      },
      visual: { art: 'mafalda-hopkirk', tint: 'violet' },
    },
    // Books: her husband calls her Molly at breakfast. Films: the same morning. Show: seen in episodes 1 and 2, not named by any source read.
    {
      id: 'molly-weasley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Molly Weasley', it: 'Molly Weasley' },
      summary: {
        en: 'The mother of Ron and his brothers and sister.',
        it: 'La madre di Ron, dei suoi fratelli e di sua sorella.',
      },
      visual: { art: 'molly-weasley', tint: 'vermilion' },
    },
    // Books: his wife calls him Arthur at breakfast. Films: the same morning.
    {
      id: 'arthur-weasley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Arthur Weasley', it: 'Arthur Weasley' },
      summary: {
        en: 'Ron’s father, who is fascinated by the things Muggles use.',
        it: 'Il padre di Ron, affascinato dagli oggetti dei babbani.',
      },
      visual: { art: 'arthur-weasley', tint: 'red' },
    },
    // Books: George names him in the flying car. Films: the second one. Show: seen in episode 2, not named by any source read.
    {
      id: 'lucius-malfoy',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Lucius Malfoy', it: 'Lucius Malfoy' },
      summary: {
        en: 'Draco’s father, a rich wizard.',
        it: 'Il padre di Draco, un mago ricco.',
      },
      visual: { art: 'lucius-malfoy', tint: 'ice' },
    },
    // Books: the radio announces her. Films: not in the second one.
    {
      id: 'celestina-warbeck',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      untold: NOT_SHOWN.untold,
      name: { en: 'Celestina Warbeck', it: 'Celestina Warbeck' },
      summary: {
        en: 'A singer on the wizards’ radio.',
        it: 'Una cantante della radio dei maghi.',
      },
      visual: { art: 'celestina-warbeck', tint: 'flamingo' },
    },
    // Books: Ron names him when he talks about his father’s office. Films: not in the second one.
    {
      id: 'perkins',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      untold: NOT_SHOWN.untold,
      name: { en: 'Perkins', it: 'Perkins' },
      summary: {
        en: 'An old wizard who works with Ron’s father.',
        it: 'Un vecchio mago che lavora con il padre di Ron.',
      },
      visual: { art: 'perkins', tint: 'sand' },
    },
    // Books: Arthur names him at breakfast. Films: not in the second one.
    {
      id: 'mortlake',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mortlake', it: 'Mortlake' },
      summary: {
        en: 'A wizard the Ministry of Magic questions about some strange ferrets.',
        it: 'Un mago interrogato dal Ministero della Magia per dei furetti strani.',
      },
      visual: { art: 'mortlake', tint: 'teal' },
    },
    // Books: Arthur names him at breakfast. Films: not in the second one.
    {
      id: 'mundungus-fletcher',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 20,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mundungus Fletcher', it: 'Mundungus Fletcher' },
      summary: {
        en: 'A wizard who tries to put a spell on Ron’s father.',
        it: 'Un mago che cerca di colpire il padre di Ron con un incantesimo.',
      },
      visual: { art: 'mundungus-fletcher', tint: 'wine' },
    },
    // Books: Lucius Malfoy calls him by name. Films: his scenes are cut from the second one.
    {
      id: 'mr-borgin',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 21,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mr Borgin', it: 'Signor Sinister' },
      summary: {
        en: 'The man who runs a shop of Dark objects in Knockturn Alley.',
        it: 'L’uomo che gestisce un negozio di oggetti oscuri a Notturn Alley.',
      },
      visual: { art: 'mr-borgin', tint: 'acid' },
    },
    // Books: in the newspaper Snape shows. Films: printed on the same newspaper.
    {
      id: 'hetty-bayliss',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 22,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hetty Bayliss', it: 'Hetty Bayliss' },
      summary: {
        en: 'A Muggle who sees a car flying in the sky.',
        it: 'Una babbana che vede una macchina volare in cielo.',
      },
      visual: { art: 'hetty-bayliss', tint: 'azure' },
    },
    // The same article, in each medium.
    {
      id: 'angus-fleet',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 22,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Angus Fleet', it: 'Angus Fleet' },
      summary: {
        en: 'Another Muggle who sees the flying car.',
        it: 'Un altro babbano che vede la macchina volante.',
      },
      visual: { art: 'angus-fleet', tint: 'blue' },
    },
    // Books: Lockhart names the whisky. Films: not in the second one.
    {
      id: 'ogden',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 23,
      untold: NOT_SHOWN.untold,
      name: { en: 'Ogden', it: 'Ogden' },
      summary: {
        en: 'The name on a brand of wizards’ whisky.',
        it: 'Il nome su una marca di whisky dei maghi.',
      },
      visual: { art: 'ogden', tint: 'ocher' },
    },
    // Books: Lockhart names her during Harry’s detention. Films: not in the second one.
    {
      id: 'gladys-gudgeon',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 24,
      untold: NOT_SHOWN.untold,
      name: { en: 'Gladys Gudgeon', it: 'Gladys Gudgeon' },
      summary: {
        en: 'A witch who writes to Gilderoy Lockhart.',
        it: 'Una strega che scrive a Gilderoy Allock.',
      },
      visual: { art: 'gladys-gudgeon', tint: 'pink' },
    },
    // Books: Harry writes her address during his detention. Films: not in the second one.
    {
      id: 'veronica-smethley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 24,
      untold: NOT_SHOWN.untold,
      name: { en: 'Veronica Smethley', it: 'Veronica Smethley' },
      summary: {
        en: 'Another admirer who writes to Gilderoy Lockhart.',
        it: 'Un’altra ammiratrice che scrive a Gilderoy Allock.',
      },
      visual: { art: 'veronica-smethley', tint: 'magenta' },
    },
    // Books: printed in the leaflet. Films: not in the second one.
    {
      id: 'madam-nettles',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Z. Nettles', it: 'Madama Z. Nettles' },
      summary: {
        en: 'A witch who praises a course in magic by post.',
        it: 'Una strega che elogia un corso di magia per corrispondenza.',
      },
      visual: { art: 'madam-nettles', tint: 'green' },
    },
    // Books: printed in the leaflet. Films: not in the second one.
    {
      id: 'warlock-prod',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      untold: NOT_SHOWN.untold,
      name: { en: 'D. J. Prod', it: 'D. J. Prod' },
      summary: {
        en: 'A wizard who praises the same course as Madam Nettles.',
        it: 'Un mago che elogia lo stesso corso di Madama Nettles.',
      },
      visual: { art: 'warlock-prod', tint: 'blue' },
    },
    // Books: Hagrid tells Harry off for being here. Films: the same scene.
    {
      id: 'knockturn-alley',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 21,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Knockturn Alley', it: 'Notturn Alley' },
      summary: {
        en: 'A street near Diagon Alley, with shops for the Dark Arts.',
        it: 'Una via vicino a Diagon Alley, con negozi per le Arti Oscure.',
      },
      visual: { art: 'knockturn-alley', tint: 'wine' },
    },
    // Books: Harry comes out of its fireplace. Films: the same scene.
    {
      id: 'borgin-and-burkes',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 21,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Borgin and Burkes', it: 'Magie Sinister' },
      summary: {
        en: 'A shop of Dark objects in Knockturn Alley.',
        it: 'Un negozio di oggetti oscuri a Notturn Alley.',
      },
      visual: { art: 'borgin-and-burkes', tint: 'acid' },
    },
  ],
  dossiers: {
    'mr-mason': {
      chronicle: chamberOfSecretsChronicles['mr-mason'],
      relationships: wizardingWorldRelationships['mr-mason'],
      role: { en: 'Vernon Dursley’s client', it: 'Cliente di Vernon Dursley' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 18,
          film: 2,
          value: { en: 'The Mason family', it: 'Famiglia Mason' },
        },
      ],
      log: {
        en: 'Vernon hopes to do business with him.',
        it: 'Vernon spera di fare affari con lui.',
      },
      status: [{ ...NOT_SHOWN, chapter: 18, film: 2, value: 'alive' }],
    },
    'mrs-mason': {
      chronicle: chamberOfSecretsChronicles['mrs-mason'],
      relationships: wizardingWorldRelationships['mrs-mason'],
      role: { en: 'Mr Mason’s wife', it: 'Moglie del signor Mason' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 18,
          film: 2,
          value: { en: 'The Mason family', it: 'Famiglia Mason' },
        },
      ],
      log: {
        en: 'The Dursleys rehearse what to say to her and her husband.',
        it: 'I Dursley provano che cosa dire a lei e al marito.',
      },
      status: [{ ...NOT_SHOWN, chapter: 18, film: 2, value: 'alive' }],
    },
    'mafalda-hopkirk': {
      chronicle: [
        ...chamberOfSecretsChronicles['mafalda-hopkirk'],
        ...orderOfThePhoenixChronicles['mafalda-hopkirk'],
      ],
      relationships: [
        ...wizardingWorldRelationships['mafalda-hopkirk'],
        ...phoenixReturningLaterRelationships['mafalda-hopkirk'],
      ],
      role: {
        en: 'Ministry of Magic official',
        it: 'Funzionaria del Ministero della Magia',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 19,
          film: 5,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'Her letter accuses Harry of using magic outside school.',
        it: 'La sua lettera accusa Harry di aver usato la magia fuori dalla scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 19, film: 5, value: 'alive' }],
    },
    'molly-weasley': {
      chronicle: [
        ...chamberOfSecretsChronicles['molly-weasley'],
        ...gobletOfFireChronicles['molly-weasley'],
        ...orderOfThePhoenixChronicles['molly-weasley'],
      ],
      relationships: [
        ...wizardingWorldRelationships['molly-weasley'],
        ...azkabanReturningSecondRelationships['molly-weasley'],
        ...gobletReturningLaterRelationships['molly-weasley'],
        ...phoenixReturningLaterRelationships['molly-weasley'],
        ...princeReturningLaterRelationships['molly-weasley'],
      ],
      role: { en: 'Ron’s mother', it: 'Madre di Ron' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: {
            en: 'The Weasley family, and the Order of the Phoenix',
            it: 'Famiglia Weasley e Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'She is furious with her sons for taking the car, and kind to Harry.',
        it: 'È furiosa con i figli perché hanno preso la macchina, ma gentile con Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, film: 2, value: 'alive' }],
    },
    'arthur-weasley': {
      chronicle: [
        ...chamberOfSecretsChronicles['arthur-weasley'],
        ...prisonerOfAzkabanChronicles['arthur-weasley'],
        ...gobletOfFireChronicles['arthur-weasley'],
        ...orderOfThePhoenixChronicles['arthur-weasley'],
      ],
      relationships: [
        ...wizardingWorldRelationships['arthur-weasley'],
        ...azkabanReturningSecondRelationships['arthur-weasley'],
        ...gobletReturningLaterRelationships['arthur-weasley'],
        ...phoenixReturningLaterRelationships['arthur-weasley'],
        ...princeReturningLaterRelationships['arthur-weasley'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: {
            en: 'Ministry of Magic official',
            it: 'Funzionario del Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 137,
          value: {
            en: 'Head of a Ministry office against false magical protection',
            it: 'Capo di un ufficio del Ministero contro le false protezioni magiche',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: {
            en: 'Ministry of Magic, and the Order of the Phoenix',
            it: 'Ministero della Magia e Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He wants Harry to tell him how Muggles live.',
        it: 'Vuole che Harry gli racconti come vivono i babbani.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, film: 2, value: 'alive' }],
    },
    'lucius-malfoy': {
      chronicle: [
        ...chamberOfSecretsChronicles['lucius-malfoy'],
        ...gobletOfFireChronicles['lucius-malfoy'],
        ...orderOfThePhoenixChronicles['lucius-malfoy'],
      ],
      relationships: [
        ...wizardingWorldRelationships['lucius-malfoy'],
        ...azkabanReturningSecondRelationships['lucius-malfoy'],
        ...gobletReturningLaterRelationships['lucius-malfoy'],
        ...phoenixReturningLaterRelationships['lucius-malfoy'],
        ...princeReturningLaterRelationships['lucius-malfoy'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: { en: 'Draco’s father', it: 'Padre di Draco' },
        },
        {
          ...NOT_SHOWN,
          chapter: 29,
          film: 2,
          value: {
            en: 'Draco’s father and a governor of Hogwarts',
            it: 'Padre di Draco e membro del consiglio di Hogwarts',
          },
        },
        // The second film does not tell that he loses the post.
        {
          ...NOT_SHOWN,
          chapter: 35,
          value: {
            en: 'Draco’s father, no longer a governor of Hogwarts',
            it: 'Padre di Draco, non più membro del consiglio di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: {
            en: 'Draco’s father, and a Death Eater',
            it: 'Padre di Draco e Mangiamorte',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          value: {
            en: 'Draco’s father, a Death Eater caught at the Ministry of Magic',
            it: 'Padre di Draco, Mangiamorte catturato al Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: {
            en: 'Draco’s father, a Death Eater held in Azkaban',
            it: 'Padre di Draco, Mangiamorte rinchiuso ad Azkaban',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 134,
          film: 6,
          value: {
            en: 'Draco’s father, a Death Eater in prison',
            it: 'Padre di Draco, Mangiamorte in prigione',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          film: 2,
          value: { en: 'The Malfoy family', it: 'Famiglia Malfoy' },
        },
        {
          ...NOT_SHOWN,
          chapter: 90,
          film: 4,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Ron’s father does not trust him.',
        it: 'Il padre di Ron non si fida di lui.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, film: 2, value: 'alive' }],
    },
    'celestina-warbeck': {
      chronicle: chamberOfSecretsChronicles['celestina-warbeck'],
      role: { en: 'Singer', it: 'Cantante' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'The radio announces her while Harry is at the Weasleys’ house.',
        it: 'La radio la annuncia mentre Harry è a casa dei Weasley.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, value: 'alive' }],
    },
    'perkins': {
      chronicle: [
        ...chamberOfSecretsChronicles.perkins,
        ...orderOfThePhoenixChronicles.perkins,
      ],
      relationships: wizardingWorldRelationships.perkins,
      role: {
        en: 'Ministry of Magic official',
        it: 'Funzionario del Ministero della Magia',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'In Harry’s second year he and Ron’s father are the only two in their office.',
        it: 'Al secondo anno di Harry, lui e il padre di Ron sono gli unici due del loro ufficio.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, value: 'alive' }],
    },
    'mortlake': {
      chronicle: chamberOfSecretsChronicles.mortlake,
      role: { en: 'Wizard', it: 'Mago' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Ron’s father talks about him after a night of raids.',
        it: 'Il padre di Ron parla di lui dopo una notte di perquisizioni.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, value: 'alive' }],
    },
    'mundungus-fletcher': {
      chronicle: [
        ...chamberOfSecretsChronicles['mundungus-fletcher'],
        ...orderOfThePhoenixChronicles['mundungus-fletcher'],
      ],
      relationships: [
        ...wizardingWorldRelationships['mundungus-fletcher'],
        ...gobletReturningLaterRelationships['mundungus-fletcher'],
        ...phoenixReturningLaterRelationships['mundungus-fletcher'],
        ...princeReturningLaterRelationships['mundungus-fletcher'],
      ],
      role: [
        { ...NOT_SHOWN, chapter: 20, value: { en: 'Wizard', it: 'Mago' } },
        {
          ...NOT_SHOWN,
          chapter: 99,
          value: {
            en: 'Petty thief who works for the Order of the Phoenix',
            it: 'Ladruncolo che lavora per l’Ordine della Fenice',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 144,
          value: {
            en: 'Thief who sells things from Sirius’s house',
            it: 'Ladro che vende gli oggetti della casa di Sirius',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 153,
          value: {
            en: 'Thief held in Azkaban',
            it: 'Ladro rinchiuso ad Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 20,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 99,
          value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
        },
      ],
      log: {
        en: 'It happens on a night of raids by the Ministry of Magic.',
        it: 'Succede in una notte di perquisizioni del Ministero della Magia.',
      },
      status: [{ ...NOT_SHOWN, chapter: 20, value: 'alive' }],
    },
    'mr-borgin': {
      chronicle: chamberOfSecretsChronicles['mr-borgin'],
      relationships: [
        ...wizardingWorldRelationships['mr-borgin'],
        ...princeReturningLaterRelationships['mr-borgin'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 21,
          value: { en: 'Shopkeeper', it: 'Negoziante' },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          value: {
            en: 'Shopkeeper whom Draco Malfoy threatens',
            it: 'Negoziante minacciato da Draco Malfoy',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 21,
          value: { en: 'Borgin and Burkes', it: 'Magie Sinister' },
        },
      ],
      log: {
        en: 'Lucius Malfoy sells him things the Ministry of Magic must not find.',
        it: 'Lucius Malfoy gli vende oggetti che il Ministero della Magia non deve trovare.',
      },
      status: [{ ...NOT_SHOWN, chapter: 21, value: 'alive' }],
    },
    'hetty-bayliss': {
      chronicle: chamberOfSecretsChronicles['hetty-bayliss'],
      role: { en: 'Witness', it: 'Testimone' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'The wizards’ newspaper prints her name.',
        it: 'Il giornale dei maghi pubblica il suo nome.',
      },
      status: [{ ...NOT_SHOWN, chapter: 22, film: 2, value: 'alive' }],
    },
    'angus-fleet': {
      chronicle: chamberOfSecretsChronicles['angus-fleet'],
      role: { en: 'Witness', it: 'Testimone' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'His name is in the same newspaper article as Hetty Bayliss’s.',
        it: 'Il suo nome è nello stesso articolo di giornale di Hetty Bayliss.',
      },
      status: [{ ...NOT_SHOWN, chapter: 22, film: 2, value: 'alive' }],
    },
    'ogden': {
      chronicle: chamberOfSecretsChronicles.ogden,
      role: { en: 'Whisky maker', it: 'Produttore di whisky' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 23,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Lockhart says that he would like a bottle as a present.',
        it: 'Allock dice che gradirebbe una bottiglia in regalo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 23, value: 'unknown' }],
    },
    'gladys-gudgeon': {
      chronicle: [
        ...chamberOfSecretsChronicles['gladys-gudgeon'],
        ...orderOfThePhoenixChronicles['gladys-gudgeon'],
      ],
      relationships: [
        ...wizardingWorldRelationships['gladys-gudgeon'],
        ...phoenixReturningLaterRelationships['gladys-gudgeon'],
      ],
      role: {
        en: 'Admirer of Gilderoy Lockhart',
        it: 'Ammiratrice di Gilderoy Allock',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 24,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Lockhart talks about her while Harry helps him with his letters.',
        it: 'Allock parla di lei mentre Harry lo aiuta con le lettere.',
      },
      status: [{ ...NOT_SHOWN, chapter: 24, value: 'alive' }],
    },
    'veronica-smethley': {
      chronicle: chamberOfSecretsChronicles['veronica-smethley'],
      relationships: wizardingWorldRelationships['veronica-smethley'],
      role: {
        en: 'Admirer of Gilderoy Lockhart',
        it: 'Ammiratrice di Gilderoy Allock',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 24,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Harry is writing her address when he hears a strange voice.',
        it: 'Harry sta scrivendo il suo indirizzo quando sente una voce strana.',
      },
      status: [{ ...NOT_SHOWN, chapter: 24, value: 'alive' }],
    },
    'madam-nettles': {
      chronicle: chamberOfSecretsChronicles['madam-nettles'],
      role: {
        en: 'Student of a course by post',
        it: 'Allieva di un corso per corrispondenza',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 25,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Harry reads her words in a leaflet in Filch’s office.',
        it: 'Harry legge le sue parole in un opuscolo nell’ufficio di Gazza.',
      },
      status: [{ ...NOT_SHOWN, chapter: 25, value: 'alive' }],
    },
    'warlock-prod': {
      chronicle: chamberOfSecretsChronicles['warlock-prod'],
      role: {
        en: 'Student of a course by post',
        it: 'Allievo di un corso per corrispondenza',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 25,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Harry finds his words in the same leaflet.',
        it: 'Harry trova le sue parole nello stesso opuscolo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 25, value: 'alive' }],
    },
  },
}

/** What each of these places is, and who is first met there. */
export const CHAMBER_OF_SECRETS_WORLD_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'knockturn-alley': {
    form: 'street',
    region: 'london',
    landmark: { en: 'The dark shop windows', it: 'Le vetrine buie' },
    log: {
      en: 'Harry ends up here by mistake. Hagrid finds him and takes him away.',
      it: 'Harry ci finisce per errore. Hagrid lo trova e lo porta via.',
    },
    filedHere: [],
  },
  'borgin-and-burkes': {
    form: 'shop',
    region: 'london',
    landmark: { en: 'The large fireplace', it: 'Il grande camino' },
    log: {
      en: 'Harry comes out of its fireplace, in the wrong place.',
      it: 'Harry esce dal suo camino, nel posto sbagliato.',
    },
    filedHere: ['mr-borgin'],
  },
}
