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
 * The families, shops and officials the first story names, and those of the
 * second that the show or the first film has already shown (#2679): in the
 * second story's module they would open its heading there. Gates and what is
 * still open: docs/content-provenance/harry-potter-second-story.md.
 */
export const philosophersStoneWizardingWorld: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Dumbledore and McGonagall talk about his death. Films: the same story. Show: seen in episode 1, whose story of Voldemort already says the name.
    {
      id: 'james-potter',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'James Potter', it: 'James Potter' },
      summary: {
        en: 'Harry Potter’s father, killed by Lord Voldemort.',
        it: 'Il padre di Harry Potter, ucciso da Lord Voldemort.',
      },
      visual: { art: 'james-potter', tint: 'red' },
    },
    // Books: the same talk in Privet Drive. Films: the same story. Show: as for her husband.
    {
      id: 'lily-potter',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Lily Potter', it: 'Lily Potter' },
      summary: {
        en: 'Harry Potter’s mother, the sister of Petunia Dursley.',
        it: 'La madre di Harry Potter, sorella di Petunia Dursley.',
      },
      visual: { art: 'lily-potter', tint: 'green' },
    },
    // Books: printed on the list of school books. Films: only on a cover in the second one, which may not be readable. Show: no page read lists her.
    {
      id: 'miranda-goshawk',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 5,
      untold: NOT_SHOWN.untold,
      name: { en: 'Miranda Goshawk', it: 'Miranda Goshawk' },
      summary: {
        en: 'The author of a book of spells on the Hogwarts book list.',
        it: 'L’autrice di un libro di incantesimi nella lista dei testi di Hogwarts.',
      },
      visual: { art: 'miranda-goshawk', tint: 'violet' },
    },
    // Books: Hagrid names him on the way to London. Films: he comes to Hagrid’s hut in the second one. Show: no page read lists him.
    {
      id: 'cornelius-fudge',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 5,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cornelius Fudge', it: 'Cornelius Caramell' },
      summary: {
        en: 'The Minister for Magic when Harry starts at Hogwarts.',
        it: 'Il Ministro della Magia quando Harry arriva a Hogwarts.',
      },
      visual: { art: 'cornelius-fudge', tint: 'green' },
    },
    // Books: her name is on the shop. Films: on its sign. Show: Harry goes to her shop.
    {
      id: 'madam-malkin',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Madam Malkin', it: 'Madama McClan' },
      summary: {
        en: 'The owner of a robe shop in Diagon Alley.',
        it: 'La proprietaria di un negozio di abiti a Diagon Alley.',
      },
      visual: { art: 'madam-malkin', tint: 'magenta' },
    },
    // Books: Ron lists his brothers on the train. Films: not in the first two. Show: the wiki lists a mention in episode 2.
    {
      id: 'bill-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      name: { en: 'Bill Weasley', it: 'Bill Weasley' },
      summary: {
        en: 'One of Ron’s older brothers.',
        it: 'Uno dei fratelli maggiori di Ron.',
      },
      visual: { art: 'bill-weasley', tint: 'ocher' },
    },
    // Books: Ron lists his brothers on the train. Films: Ron talks about him in the first one. Show: the wiki lists a mention in episode 2.
    {
      id: 'charlie-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Charlie Weasley', it: 'Charlie Weasley' },
      summary: {
        en: 'Another of Ron’s older brothers.',
        it: 'Un altro dei fratelli maggiori di Ron.',
      },
      visual: { art: 'charlie-weasley', tint: 'orange' },
    },
    // Books: at Gringotts with his wife and Hermione. Films: in the cast of the second one. Show: seen in episodes 1 and 2, so the later one.
    {
      id: 'mr-granger',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 21,
      revealedAtFilm: 2,
      name: { en: 'Mr Granger', it: 'Signor Granger' },
      summary: {
        en: 'Hermione’s father, a Muggle.',
        it: 'Il padre di Hermione, un babbano.',
      },
      visual: { art: 'mr-granger', tint: 'sand' },
    },
    // The same scenes as her husband, in each medium.
    {
      id: 'mrs-granger',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 21,
      revealedAtFilm: 2,
      name: { en: 'Mrs Granger', it: 'Signora Granger' },
      summary: {
        en: 'Hermione’s mother, a Muggle.',
        it: 'La madre di Hermione, una babbana.',
      },
      visual: { art: 'mrs-granger', tint: 'teal' },
    },
    // Books: the twins land the car here. Films: the same morning. Show: the Weasleys’ breakfast in episode 1, whose story already says the name.
    {
      id: 'the-burrow',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 20,
      revealedAtFilm: 2,
      name: { en: 'The Burrow', it: 'La Tana' },
      summary: {
        en: 'The house of the Weasley family.',
        it: 'La casa della famiglia Weasley.',
      },
      visual: { art: 'the-burrow', tint: 'orange' },
    },
    // Books: Lockhart signs his books here; the first book names it in narration only. Films: its sign is in the first one. Show: no page read lists it.
    {
      id: 'flourish-and-blotts',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 21,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Flourish and Blotts', it: 'Il Ghirigoro' },
      summary: {
        en: 'A bookshop in Diagon Alley.',
        it: 'Una libreria di Diagon Alley.',
      },
      visual: { art: 'flourish-and-blotts', tint: 'violet' },
    },
    // Books: Ron stops at its window. Films: its front is in the first one. Show: no page read lists it.
    {
      id: 'quality-quidditch-supplies',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 21,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Quality Quidditch Supplies',
        it: 'Accessori di Prima Qualità per il Quidditch',
      },
      summary: {
        en: 'A shop in Diagon Alley for everything to do with Quidditch.',
        it: 'Un negozio di Diagon Alley con tutto per il Quidditch.',
      },
      visual: { art: 'quality-quidditch-supplies', tint: 'azure' },
    },
  ],
  dossiers: {
    'james-potter': {
      chronicle: [
        ...chamberOfSecretsChronicles['james-potter'],
        ...prisonerOfAzkabanChronicles['james-potter'],
        ...gobletOfFireChronicles['james-potter'],
        ...orderOfThePhoenixChronicles['james-potter'],
      ],
      relationships: [
        ...wizardingWorldRelationships['james-potter'],
        ...azkabanReturningSecondRelationships['james-potter'],
        ...gobletReturningLaterRelationships['james-potter'],
        ...phoenixReturningLaterRelationships['james-potter'],
        ...princeReturningLaterRelationships['james-potter'],
      ],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'Harry’s father', it: 'Padre di Harry' },
        },
        // The book alone: the third film does not tell it.
        {
          ...NOT_SHOWN,
          chapter: 56,
          value: {
            en: 'Harry’s father, who could turn into a stag',
            it: 'Padre di Harry, capace di trasformarsi in cervo',
          },
        },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'The Potter family', it: 'Famiglia Potter' },
        },
        {
          ...NOT_SHOWN,
          chapter: 103,
          film: 5,
          value: {
            en: 'The Potter family, and the first Order of the Phoenix',
            it: 'Famiglia Potter e primo Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He dies with his wife on the night Voldemort disappears.',
        it: 'Muore con la moglie la notte in cui Voldemort scompare.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'deceased' }],
    },
    'lily-potter': {
      chronicle: [
        ...chamberOfSecretsChronicles['lily-potter'],
        ...prisonerOfAzkabanChronicles['lily-potter'],
        ...gobletOfFireChronicles['lily-potter'],
        ...orderOfThePhoenixChronicles['lily-potter'],
      ],
      relationships: [
        ...wizardingWorldRelationships['lily-potter'],
        ...azkabanReturningSecondRelationships['lily-potter'],
        ...gobletReturningLaterRelationships['lily-potter'],
        ...phoenixReturningLaterRelationships['lily-potter'],
        ...princeReturningLaterRelationships['lily-potter'],
      ],
      role: { en: 'Harry’s mother', it: 'Madre di Harry' },
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'The Potter family', it: 'Famiglia Potter' },
        },
        {
          ...NOT_SHOWN,
          chapter: 103,
          film: 5,
          value: {
            en: 'The Potter family, and the first Order of the Phoenix',
            it: 'Famiglia Potter e primo Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'She and her husband die when their son is still a baby.',
        it: 'Lei e il marito muoiono quando il figlio è ancora piccolissimo.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'deceased' }],
    },
    'miranda-goshawk': {
      chronicle: chamberOfSecretsChronicles['miranda-goshawk'],
      role: { en: 'Author', it: 'Scrittrice' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 5,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Every first-year has to buy her book.',
        it: 'Ogni studente del primo anno deve comprare il suo libro.',
      },
      status: [{ ...NOT_SHOWN, chapter: 5, value: 'unknown' }],
    },
    'cornelius-fudge': {
      chronicle: [
        ...chamberOfSecretsChronicles['cornelius-fudge'],
        ...prisonerOfAzkabanChronicles['cornelius-fudge'],
        ...gobletOfFireChronicles['cornelius-fudge'],
        ...orderOfThePhoenixChronicles['cornelius-fudge'],
      ],
      relationships: [
        ...wizardingWorldRelationships['cornelius-fudge'],
        ...azkabanReturningSecondRelationships['cornelius-fudge'],
        ...gobletReturningLaterRelationships['cornelius-fudge'],
        ...phoenixReturningLaterRelationships['cornelius-fudge'],
        ...princeReturningLaterRelationships['cornelius-fudge'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 5,
          film: 2,
          value: { en: 'Minister for Magic', it: 'Ministro della Magia' },
        },
        {
          ...NOT_SHOWN,
          chapter: 130,
          film: 5,
          value: {
            en: 'Minister for Magic who refused to believe that Voldemort was back',
            it: 'Ministro della Magia che non voleva credere al ritorno di Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 133,
          film: 6,
          value: {
            en: 'Former Minister for Magic',
            it: 'Ex Ministro della Magia',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 5,
          film: 2,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He works at the Ministry of Magic, which governs the wizards.',
        it: 'Lavora al Ministero della Magia, che governa i maghi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 5, film: 2, value: 'alive' }],
    },
    'madam-malkin': {
      chronicle: chamberOfSecretsChronicles['madam-malkin'],
      relationships: [
        ...wizardingWorldRelationships['madam-malkin'],
        ...princeReturningLaterRelationships['madam-malkin'],
      ],
      role: { en: 'Robe maker', it: 'Sarta' },
      affiliation: [
        {
          episode: 2,
          chapter: 5,
          film: 1,
          value: {
            en: 'Her shop in Diagon Alley',
            it: 'Il suo negozio a Diagon Alley',
          },
        },
      ],
      log: {
        en: 'She sells the school robes for Hogwarts.',
        it: 'Vende le divise per Hogwarts.',
      },
      status: [{ episode: 2, chapter: 5, film: 1, value: 'alive' }],
    },
    'bill-weasley': {
      chronicle: [
        ...chamberOfSecretsChronicles['bill-weasley'],
        ...gobletOfFireChronicles['bill-weasley'],
        ...orderOfThePhoenixChronicles['bill-weasley'],
      ],
      relationships: [
        ...wizardingWorldRelationships['bill-weasley'],
        ...gobletReturningLaterRelationships['bill-weasley'],
        ...phoenixReturningLaterRelationships['bill-weasley'],
        ...princeReturningLaterRelationships['bill-weasley'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          value: { en: 'Ron’s brother', it: 'Fratello di Ron' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: {
            en: 'Ron’s brother, who works for Gringotts',
            it: 'Fratello di Ron, lavora per la Gringott',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 137,
          value: {
            en: 'Ron’s brother, who will marry Fleur Delacour',
            it: 'Fratello di Ron, sposerà Fleur Delacour',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          value: {
            en: 'Ron’s brother, scarred by the werewolf Greyback',
            it: 'Fratello di Ron, sfregiato dal lupo mannaro Greyback',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 6,
          value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: {
            en: 'Gringotts, and the Order of the Phoenix',
            it: 'Gringott e Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He has already left Hogwarts when Ron starts there.',
        it: 'Ha già finito Hogwarts quando Ron comincia.',
      },
      status: [{ episode: 2, chapter: 6, value: 'alive' }],
    },
    'charlie-weasley': {
      chronicle: [
        ...chamberOfSecretsChronicles['charlie-weasley'],
        ...gobletOfFireChronicles['charlie-weasley'],
      ],
      relationships: [
        ...wizardingWorldRelationships['charlie-weasley'],
        ...gobletReturningLaterRelationships['charlie-weasley'],
        ...phoenixReturningLaterRelationships['charlie-weasley'],
        ...princeReturningLaterRelationships['charlie-weasley'],
      ],
      role: { en: 'Ron’s brother', it: 'Fratello di Ron' },
      affiliation: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: {
            en: 'The Weasley family, and the Order of the Phoenix',
            it: 'Famiglia Weasley e Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He works with dragons in Romania.',
        it: 'Lavora con i draghi in Romania.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'mr-granger': {
      chronicle: chamberOfSecretsChronicles['mr-granger'],
      relationships: wizardingWorldRelationships['mr-granger'],
      role: { en: 'Hermione’s father', it: 'Padre di Hermione' },
      affiliation: [
        {
          episode: 2,
          chapter: 21,
          film: 2,
          value: { en: 'The Granger family', it: 'Famiglia Granger' },
        },
      ],
      log: {
        en: 'He and his wife have no magic, but their daughter is a witch.',
        it: 'Lui e la moglie non hanno poteri magici, ma la figlia è una strega.',
      },
      status: [{ episode: 2, chapter: 21, film: 2, value: 'alive' }],
    },
    'mrs-granger': {
      chronicle: chamberOfSecretsChronicles['mrs-granger'],
      relationships: wizardingWorldRelationships['mrs-granger'],
      role: { en: 'Hermione’s mother', it: 'Madre di Hermione' },
      affiliation: [
        {
          episode: 2,
          chapter: 21,
          film: 2,
          value: { en: 'The Granger family', it: 'Famiglia Granger' },
        },
      ],
      log: {
        en: 'She and her husband bring up Hermione among Muggles.',
        it: 'Lei e il marito crescono Hermione tra i babbani.',
      },
      status: [{ episode: 2, chapter: 21, film: 2, value: 'alive' }],
    },
  },
}

/** What each of these places is, and who is first met there. */
export const PHILOSOPHERS_STONE_WORLD_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'the-burrow': {
    form: 'house',
    region: 'devon',
    landmark: {
      en: 'The crooked floors, one on top of the other',
      it: 'I piani storti, uno sopra l’altro',
    },
    log: {
      en: 'It leans to one side, and looks as if magic holds it up.',
      it: 'Pende da un lato, e sembra che sia la magia a tenerla su.',
    },
    filedHere: ['molly-weasley', 'arthur-weasley'],
  },
  'flourish-and-blotts': {
    form: 'shop',
    region: 'london',
    landmark: {
      en: 'The shelves full of books up to the ceiling',
      it: 'Gli scaffali pieni di libri fino al soffitto',
    },
    log: {
      en: 'Hogwarts students buy their school books here.',
      it: 'Gli studenti di Hogwarts comprano qui i libri di scuola.',
    },
    filedHere: [],
  },
  'quality-quidditch-supplies': {
    form: 'shop',
    region: 'london',
    landmark: { en: 'The shop window', it: 'La vetrina' },
    log: {
      en: 'Young wizards stop in front of it to look at the window.',
      it: 'I giovani maghi si fermano davanti a guardare la vetrina.',
    },
    filedHere: [],
  },
}
