import type { PlaceDossier } from '~/data/types'

import { princeLastRelationships } from './half-blood-prince-last.relationships'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The last characters of the sixth story (#2859):
 * book 6 is chapters 133 to 162, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-sixth-story.md.
 */
export const halfBloodPrinceLast: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: Snape says his surname to Bellatrix Lestrange (quoted). Films: no naming found in the sixth.
    {
      id: 'yaxley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 134,
      untold: NOT_SHOWN.untold,
      name: { en: 'Yaxley', it: 'Yaxley' },
      summary: { en: 'A Death Eater.', it: 'Un Mangiamorte.' },
      visual: { art: 'yaxley', tint: 'ice' },
    },
    // Books: the leaflet on how to stay safe; Dumbledore explains the word at 136 (quoted). Films: in the cast of the sixth.
    {
      id: 'inferi',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 135,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Inferi', it: 'Inferi' },
      summary: {
        en: 'One of the dangers that come with Lord Voldemort’s return.',
        it: 'Uno dei pericoli che arrivano con il ritorno di Lord Voldemort.',
      },
      visual: { art: 'inferi', tint: 'teal' },
    },
    // Books: Ginny gets him at 138, and his name comes at 139 (quoted). Films: a pink one in the sixth, with no naming found.
    {
      id: 'arnold',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 139,
      untold: NOT_SHOWN.untold,
      name: { en: 'Arnold', it: 'Arnold' },
      summary: {
        en: 'Ginny Weasley’s purple Pygmy Puff, a small ball of fluff.',
        it: 'La Puffola Pigmea viola di Ginny Weasley, una pallina di pelo.',
      },
      visual: { art: 'arnold', tint: 'lavender' },
      // Arthur’s colleague Arnold Peasegood has the same first name.
      commonWord: true,
    },
    // Books: Dumbledore greets him by his first name (quoted); Snape says only “the Carrows” at 134 (quoted). Films: in the cast of the sixth, without lines.
    {
      id: 'amycus-carrow',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 159,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Amycus Carrow', it: 'Amycus Carrow' },
      summary: {
        en: 'A Death Eater who takes part in the attack on Hogwarts.',
        it: 'Un Mangiamorte che partecipa all’attacco a Hogwarts.',
      },
      visual: { art: 'amycus-carrow', tint: 'ocher' },
    },
    // Books: Dumbledore greets her by her first name (quoted); Snape says only “the Carrows” at 134 (quoted). Films: in the cast of the sixth, without lines.
    {
      id: 'alecto-carrow',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 159,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Alecto Carrow', it: 'Alecto Carrow' },
      summary: {
        en: 'A Death Eater who gets into Hogwarts with Amycus.',
        it: 'Una Mangiamorte che entra a Hogwarts insieme ad Amycus.',
      },
      visual: { art: 'alecto-carrow', tint: 'magenta' },
    },
    // Books: Lupin talks about him in the hospital wing (quoted). Films: no naming found in the sixth.
    {
      id: 'gibbon',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 161,
      untold: NOT_SHOWN.untold,
      name: { en: 'Gibbon', it: 'Gibbon' },
      summary: {
        en: 'A Death Eater who takes part in the attack on Hogwarts.',
        it: 'Un Mangiamorte che partecipa all’attacco a Hogwarts.',
      },
      visual: { art: 'gibbon', tint: 'sand' },
    },
    // Books: the funeral; the name is the title of the chapter. Films: no funeral in the sixth.
    {
      id: 'white-tomb',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 162,
      untold: NOT_SHOWN.untold,
      name: { en: 'The White Tomb', it: 'La tomba bianca' },
      summary: {
        en: 'The tomb of Albus Dumbledore, by the lake at Hogwarts.',
        it: 'La tomba di Albus Silente, sulla riva del lago di Hogwarts.',
      },
      visual: { art: 'white-tomb', tint: 'azure' },
    },
  ],
  dossiers: {
    'yaxley': {
      relationships: princeLastRelationships.yaxley,
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 134,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Snape names him among those who did not look for Voldemort after his fall.',
        it: 'Piton lo nomina tra quelli che non cercarono Voldemort dopo la sua caduta.',
      },
      status: [{ ...NOT_SHOWN, chapter: 134, value: 'alive' }],
    },
    'inferi': {
      relationships: princeLastRelationships.inferi,
      role: [
        {
          ...NOT_SHOWN,
          chapter: 135,
          film: 6,
          value: {
            en: 'Danger named in a Ministry leaflet',
            it: 'Pericolo citato in un opuscolo del Ministero',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 136,
          film: 6,
          value: {
            en: 'Dead bodies that obey a Dark wizard',
            it: 'Cadaveri che obbediscono a un mago oscuro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 158,
          film: 6,
          value: {
            en: 'Dead bodies that lie in the lake of a cave',
            it: 'Cadaveri che giacciono nel lago di una caverna',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 135,
          film: 6,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 136,
          film: 6,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Witches and wizards are right to be afraid of them.',
        it: 'Streghe e maghi fanno bene ad averne paura.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 135, film: 6, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 136, film: 6, value: 'deceased' },
      ],
    },
    'arnold': {
      relationships: princeLastRelationships.arnold,
      role: { en: 'Ginny’s Pygmy Puff', it: 'Puffola Pigmea di Ginny' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 139,
          value: { en: 'Ginny Weasley', it: 'Ginny Weasley' },
        },
      ],
      log: {
        en: 'He leaves The Burrow in a cage, on the way to the train for Hogwarts.',
        it: 'Parte dalla Tana in una gabbia, per prendere il treno per Hogwarts.',
      },
      status: [{ ...NOT_SHOWN, chapter: 139, value: 'alive' }],
    },
    'amycus-carrow': {
      relationships: princeLastRelationships['amycus-carrow'],
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 159,
          film: 6,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He is one of the Death Eaters who reach Dumbledore at the top of a tower.',
        it: 'È uno dei Mangiamorte che raggiungono Silente in cima a una torre.',
      },
      status: [{ ...NOT_SHOWN, chapter: 159, film: 6, value: 'alive' }],
    },
    'alecto-carrow': {
      relationships: princeLastRelationships['alecto-carrow'],
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 159,
          film: 6,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'She comes up the tower with the other Death Eaters and finds Dumbledore there.',
        it: 'Sale sulla torre con gli altri Mangiamorte e ci trova Silente.',
      },
      status: [{ ...NOT_SHOWN, chapter: 159, film: 6, value: 'alive' }],
    },
    'gibbon': {
      relationships: princeLastRelationships.gibbon,
      role: { en: 'Death Eater', it: 'Mangiamorte' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 161,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Lupin tells how Gibbon died, hit by a Killing Curse that had just missed Lupin himself.',
        it: 'Lupin racconta come è morto Gibbon, colpito da un Anatema che Uccide che aveva appena mancato lui.',
      },
      status: [{ ...NOT_SHOWN, chapter: 161, value: 'deceased' }],
    },
  },
}

export const HALF_BLOOD_PRINCE_LAST_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'white-tomb': {
    form: 'tomb',
    region: 'school-grounds',
    landmark: { en: 'The white marble', it: 'Il marmo bianco' },
    log: {
      en: 'At the funeral, white flames rise around Dumbledore’s body, and then the tomb is there.',
      it: 'Al funerale delle fiamme bianche avvolgono il corpo di Silente, e poi al loro posto c’è la tomba.',
    },
    filedHere: [],
  },
}
