import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import { withoutDrawings } from '~/test/archive'
import { loadedSeries } from '~/test/series'

import { relationshipsPage } from './pages.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

/** A bookmark in the unit a pin counts in. */
function bookmarkAt(unit: 'ch' | 'ep', at: number): Bookmark {
  return unit === 'ep' ?
      { mode: 'episode', episode: at }
    : { mode: 'chapter', chapter: at }
}

function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(
    relationshipsPage(id, readerFor(archive, bookmark, locale)),
  )
}

/** The card an owner shows on a person at a bookmark, if any. */
function cardOn(
  [owner, person]: [string, string],
  bookmark: Bookmark,
  locale: Locale,
): string | undefined {
  return projected(owner, bookmark, locale).find(
    (relation) => relation.person.id === person,
  )?.summary
}

/** The people an owner shows cards on at a bookmark. */
function people(owner: string, bookmark: Bookmark, locale: Locale): string[] {
  return projected(owner, bookmark, locale).map(({ person }) => person.id)
}

interface Pin {
  at: number
  owner: string
  person: string
  unit: 'ch' | 'ep'
  words: Record<Locale, string>
}

// The sixth stage in King's Landing (#1963): one step per row, in the unit
// that tells it. The words are new at the pin, so a pin moved one either way
// fails: one earlier shows them a step too soon, one later not yet.
const PINS: Pin[] = [
  {
    owner: 'unella',
    person: 'margaery-tyrell',
    unit: 'ep',
    at: 51,
    words: { en: 'reads to her of sin', it: 'le legge passi sul peccato' },
  },
  {
    owner: 'unella',
    person: 'margaery-tyrell',
    unit: 'ep',
    at: 54,
    words: { en: 'Book of the Stranger', it: 'Libro dello Sconosciuto' },
  },
  {
    owner: 'unella',
    person: 'olenna-tyrell',
    unit: 'ep',
    at: 57,
    words: { en: 'insults the septa', it: 'insulta la septa' },
  },
  {
    owner: 'unella',
    person: 'gregor-clegane',
    unit: 'ep',
    at: 60,
    words: { en: 'takes off his helm', it: 'si toglie l’elmo' },
  },
  {
    owner: 'unella',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 326,
    words: { en: 'keep her from sleep', it: 'non la lasciano dormire' },
  },
  {
    owner: 'unella',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 326,
    words: { en: 'Unella summons Kevan', it: 'Unella va a chiamare Kevan' },
  },
  {
    owner: 'unella',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 337,
    words: { en: 'silent sisters', it: 'sorelle silenziose' },
  },
  {
    owner: 'robert-strong',
    person: 'qyburn',
    unit: 'ch',
    at: 337,
    words: { en: 'vow of silence', it: 'voto di silenzio' },
  },
  {
    owner: 'robert-strong',
    person: 'mace-tyrell',
    unit: 'ch',
    at: 344,
    words: { en: 'where he comes from', it: 'da dove venga' },
  },
  {
    owner: 'cersei-lannister',
    person: 'myrcella-baratheon',
    unit: 'ep',
    at: 51,
    words: { en: 'shrouded body', it: 'corpo avvolto in un sudario' },
  },
  {
    owner: 'cersei-lannister',
    person: 'gregor-clegane',
    unit: 'ep',
    at: 52,
    words: { en: 'kills a drunk', it: 'Uccide un ubriaco' },
  },
  {
    owner: 'cersei-lannister',
    person: 'qyburn',
    unit: 'ep',
    at: 53,
    words: { en: 'with sweets', it: 'con i dolci' },
  },
  {
    owner: 'cersei-lannister',
    person: 'olenna-tyrell',
    unit: 'ep',
    at: 54,
    words: { en: 'agrees to march', it: 'accetta di mandare' },
  },
  {
    owner: 'cersei-lannister',
    person: 'jaime-lannister',
    unit: 'ep',
    at: 56,
    words: { en: 'white cloak', it: 'mantello bianco' },
  },
  {
    owner: 'cersei-lannister',
    person: 'olenna-tyrell',
    unit: 'ep',
    at: 57,
    words: { en: 'one comfort', it: 'sola consolazione' },
  },
  {
    owner: 'cersei-lannister',
    person: 'lancel-lannister',
    unit: 'ep',
    at: 58,
    words: { en: 'tears the head off', it: 'stacca la testa' },
  },
  {
    owner: 'cersei-lannister',
    person: 'unella',
    unit: 'ep',
    at: 60,
    words: { en: 'strapped to a table', it: 'legare Unella a un tavolo' },
  },
  {
    owner: 'cersei-lannister',
    person: 'unella',
    unit: 'ch',
    at: 326,
    words: { en: 'keep her from sleep', it: 'non la lasciano dormire' },
  },
  {
    owner: 'cersei-lannister',
    person: 'robert-strong',
    unit: 'ch',
    at: 337,
    words: {
      en: 'carries her into the Red Keep',
      it: 'la porta dentro la Fortezza Rossa',
    },
  },
  {
    owner: 'cersei-lannister',
    person: 'taena-merryweather',
    unit: 'ch',
    at: 344,
    words: { en: 'after the trial', it: 'dopo il processo' },
  },
  {
    owner: 'jaime-lannister',
    person: 'myrcella-baratheon',
    unit: 'ep',
    at: 51,
    words: {
      en: 'poisoned on the voyage home',
      it: 'avvelenata durante il viaggio di ritorno',
    },
  },
  {
    owner: 'jaime-lannister',
    person: 'high-sparrow',
    unit: 'ep',
    at: 52,
    words: { en: 'overthrow an empire', it: 'rovesciare un impero' },
  },
  {
    owner: 'jaime-lannister',
    person: 'kevan-lannister',
    unit: 'ep',
    at: 54,
    words: { en: 'leads the council out', it: 'fa uscire il concilio' },
  },
  {
    owner: 'jaime-lannister',
    person: 'mace-tyrell',
    unit: 'ep',
    at: 56,
    words: { en: 'to free Margaery', it: 'per liberare Margaery' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'jaime-lannister',
    unit: 'ep',
    at: 52,
    words: { en: 'keeps vigil', it: 'veglia con lui' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'high-sparrow',
    unit: 'ep',
    at: 53,
    words: { en: 'Mother’s love', it: 'amore della Madre' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'margaery-tyrell',
    unit: 'ep',
    at: 56,
    words: {
      en: 'speaks well of the High Sparrow',
      it: 'parla bene dell’Alto Passero',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'loras-tyrell',
    unit: 'ep',
    at: 58,
    words: { en: 'Festival of the Mother', it: 'Festa della Madre' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'gregor-clegane',
    unit: 'ep',
    at: 60,
    words: { en: 'bars the door', it: 'sbarra la porta' },
  },
  {
    owner: 'tommen-baratheon',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 326,
    words: {
      en: 'rules for him as Lord Regent',
      it: 'governa per lui come lord reggente',
    },
  },
  {
    owner: 'tommen-baratheon',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 344,
    words: { en: 'Varys kills Kevan', it: 'Varys uccide Kevan' },
  },
  {
    owner: 'loras-tyrell',
    person: 'margaery-tyrell',
    unit: 'ep',
    at: 54,
    words: { en: 'make it end', it: 'porre fine a tutto' },
  },
  {
    owner: 'loras-tyrell',
    person: 'mace-tyrell',
    unit: 'ep',
    at: 60,
    words: { en: 'push through the crowd', it: 'farsi largo tra la folla' },
  },
  {
    owner: 'loras-tyrell',
    person: 'mace-tyrell',
    unit: 'ch',
    at: 326,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'lancel-lannister',
    person: 'gregor-clegane',
    unit: 'ep',
    at: 58,
    words: { en: 'tears the head off', it: 'stacca la testa' },
  },
  {
    owner: 'lancel-lannister',
    person: 'kevan-lannister',
    unit: 'ep',
    at: 60,
    words: {
      en: 'dies in the Great Sept',
      it: 'muore nel Grande Tempio di Baelor',
    },
  },
  {
    owner: 'lancel-lannister',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 337,
    words: { en: 'escort her on her walk', it: 'la scortano nella camminata' },
  },
  {
    owner: 'lancel-lannister',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 344,
    words: {
      en: 'draw him from his new piety',
      it: 'distoglierlo dalla nuova devozione',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'olenna-tyrell',
    unit: 'ep',
    at: 54,
    words: {
      en: 'agrees to bring the Tyrell army',
      it: 'accetta di far venire l’esercito Tyrell',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'cersei-lannister',
    unit: 'ep',
    at: 58,
    words: { en: 'to the gallery', it: 'manda in galleria' },
  },
  {
    owner: 'kevan-lannister',
    person: 'lancel-lannister',
    unit: 'ep',
    at: 60,
    words: {
      en: 'trying to reach the wildfire',
      it: 'cercando di raggiungere l’altofuoco',
    },
  },
  {
    owner: 'kevan-lannister',
    person: 'mace-tyrell',
    unit: 'ch',
    at: 326,
    words: { en: 'strongest at hand', it: 'esercito più forte' },
  },
  {
    owner: 'kevan-lannister',
    person: 'robert-strong',
    unit: 'ch',
    at: 337,
    words: { en: 'carries Cersei inside', it: 'porta dentro Cersei' },
  },
  {
    owner: 'kevan-lannister',
    person: 'varys',
    unit: 'ch',
    at: 344,
    words: { en: 'crossbow', it: 'balestra' },
  },
  {
    owner: 'pycelle',
    person: 'qyburn',
    unit: 'ep',
    at: 53,
    words: { en: 'Qyburn’s experiments', it: 'esperimenti di Qyburn' },
  },
  {
    owner: 'pycelle',
    person: 'qyburn',
    unit: 'ep',
    at: 60,
    words: { en: 'stab Pycelle to death', it: 'uccidono Pycelle a coltellate' },
  },
  {
    owner: 'pycelle',
    person: 'mace-tyrell',
    unit: 'ch',
    at: 326,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'pycelle',
    person: 'harys-swyft',
    unit: 'ch',
    at: 344,
    words: { en: 'Golden Company', it: 'Compagnia Dorata' },
  },
  {
    owner: 'gregor-clegane',
    person: 'cersei-lannister',
    unit: 'ep',
    at: 52,
    words: { en: 'kills a drunk', it: 'Uccide un ubriaco' },
  },
  {
    owner: 'gregor-clegane',
    person: 'lancel-lannister',
    unit: 'ep',
    at: 58,
    words: {
      en: 'orders the Mountain to stand aside',
      it: 'ordina alla Montagna di farsi da parte',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'unella',
    unit: 'ep',
    at: 60,
    words: { en: 'takes off his helm', it: 'si toglie l’elmo' },
  },
  {
    owner: 'varys',
    person: 'young-griff',
    unit: 'ch',
    at: 344,
    words: { en: 'Prince Aegon', it: 'principe Aegon' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'unella',
    unit: 'ep',
    at: 51,
    words: { en: 'moves to strike her', it: 'fa per colpirla' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'loras-tyrell',
    unit: 'ep',
    at: 54,
    words: { en: 'future of House Tyrell', it: 'futuro di Casa Tyrell' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'high-sparrow',
    unit: 'ep',
    at: 56,
    words: { en: 'calls off her walk', it: 'Annulla la camminata' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'olenna-tyrell',
    unit: 'ep',
    at: 57,
    words: { en: 'drawing of a rose', it: 'disegno di una rosa' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'mace-tyrell',
    unit: 'ep',
    at: 60,
    words: { en: 'whom she holds back', it: 'Margaery trattiene' },
  },
  {
    owner: 'margaery-tyrell',
    person: 'high-sparrow',
    unit: 'ch',
    at: 326,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'mace-tyrell',
    person: 'jaime-lannister',
    unit: 'ep',
    at: 56,
    words: { en: 'rides with him', it: 'cavalca con lui' },
  },
  {
    owner: 'mace-tyrell',
    person: 'loras-tyrell',
    unit: 'ep',
    at: 60,
    words: { en: 'Mace tries to reach him', it: 'Mace cerca di raggiungerlo' },
  },
  {
    owner: 'mace-tyrell',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 326,
    words: { en: 'has Mace as his Hand', it: 'ha Mace come Primo Cavaliere' },
  },
  {
    owner: 'mace-tyrell',
    person: 'robert-strong',
    unit: 'ch',
    at: 344,
    words: { en: 'where he comes from', it: 'da dove venga' },
  },
  {
    owner: 'osmund-kettleblack',
    person: 'margaery-tyrell',
    unit: 'ch',
    at: 326,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'osmund-kettleblack',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 344,
    words: {
      en: 'face Ser Robert Strong',
      it: 'affronteranno ser Robert Strong',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'kevan-lannister',
    unit: 'ep',
    at: 54,
    words: {
      en: 'leaves the council with her',
      it: 'esce dal concilio con lei',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'high-sparrow',
    unit: 'ep',
    at: 56,
    words: { en: 'without a fight', it: 'senza combattere' },
  },
  {
    owner: 'olenna-tyrell',
    person: 'loras-tyrell',
    unit: 'ep',
    at: 57,
    words: {
      en: 'still held by the Faith',
      it: 'ancora prigioniero della Fede',
    },
  },
  {
    owner: 'olenna-tyrell',
    person: 'mace-tyrell',
    unit: 'ep',
    at: 60,
    words: { en: 'killed with his children', it: 'morto con i figli' },
  },
  {
    owner: 'olenna-tyrell',
    person: 'mace-tyrell',
    unit: 'ch',
    at: 326,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'qyburn',
    person: 'gregor-clegane',
    unit: 'ep',
    at: 53,
    words: {
      en: 'remade by Qyburn’s work',
      it: 'trasformata dal lavoro di Qyburn',
    },
  },
  {
    owner: 'qyburn',
    person: 'cersei-lannister',
    unit: 'ep',
    at: 58,
    words: { en: 'more than a rumour', it: 'più di una voce' },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    unit: 'ep',
    at: 60,
    words: { en: 'apologises', it: 'gli chiede scusa' },
  },
  {
    owner: 'qyburn',
    person: 'robert-strong',
    unit: 'ch',
    at: 337,
    words: { en: 'vow of silence', it: 'voto di silenzio' },
  },
  {
    owner: 'taena-merryweather',
    person: 'margaery-tyrell',
    unit: 'ch',
    at: 326,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'high-sparrow',
    person: 'unella',
    unit: 'ep',
    at: 51,
    words: { en: 'takes her devotion too far', it: 'esagera con la devozione' },
  },
  {
    owner: 'high-sparrow',
    person: 'jaime-lannister',
    unit: 'ep',
    at: 52,
    words: { en: 'overthrow an empire', it: 'rovesciare un impero' },
  },
  {
    owner: 'high-sparrow',
    person: 'tommen-baratheon',
    unit: 'ep',
    at: 53,
    words: { en: 'Mother’s love', it: 'amore della Madre' },
  },
  {
    owner: 'high-sparrow',
    person: 'loras-tyrell',
    unit: 'ep',
    at: 54,
    words: { en: 'broken in his cell', it: 'distrutto nella sua cella' },
  },
  {
    owner: 'high-sparrow',
    person: 'margaery-tyrell',
    unit: 'ep',
    at: 56,
    words: {
      en: 'brought the king to the Faith',
      it: 'portato il re alla Fede',
    },
  },
  {
    owner: 'high-sparrow',
    person: 'lancel-lannister',
    unit: 'ep',
    at: 60,
    words: { en: 'never comes back', it: 'non torna più' },
  },
  {
    owner: 'high-sparrow',
    person: 'unella',
    unit: 'ch',
    at: 326,
    words: { en: 'record Cersei’s confession', it: 'mettere per iscritto' },
  },
  {
    owner: 'high-sparrow',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 337,
    words: { en: 'walks naked', it: 'va nuda' },
  },
  {
    owner: 'harys-swyft',
    person: 'mace-tyrell',
    unit: 'ch',
    at: 326,
    words: { en: 'now Hand of the King', it: 'ora Primo Cavaliere del re' },
  },
  {
    owner: 'harys-swyft',
    person: 'kevan-lannister',
    unit: 'ch',
    at: 344,
    words: { en: 'Iron Bank', it: 'Banca di Ferro' },
  },
  {
    owner: 'osney-kettleblack',
    person: 'margaery-tyrell',
    unit: 'ch',
    at: 326,
    words: {
      en: 'case against her is weak',
      it: 'accuse contro di lei sono deboli',
    },
  },
  {
    owner: 'orton-merryweather',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 326,
    words: { en: 'No longer regent', it: 'Non più reggente' },
  },
  {
    owner: 'falyse-stokeworth',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 326,
    words: { en: 'no longer regent', it: 'non più reggente' },
  },
  {
    owner: 'blue-bard',
    person: 'cersei-lannister',
    unit: 'ch',
    at: 326,
    words: { en: 'no longer regent', it: 'non più reggente' },
  },
]

describe.each(LOCALES)(
  'Game of Thrones sixth-stage King’s Landing relationships in %s',
  (locale) => {
    it.each(PINS)(
      'opens $owner’s step on $person at $unit $at',
      ({ owner, person, unit, at, words }) => {
        expect(
          cardOn([owner, person], bookmarkAt(unit, at - 1), locale) ?? '',
        ).not.toContain(words[locale])
        expect(cardOn([owner, person], bookmarkAt(unit, at), locale)).toContain(
          words[locale],
        )
      },
    )

    it('opens Unella at her first episode and chapter', () => {
      expect(people('unella', bookmarkAt('ep', 50), locale)).toStrictEqual([])
      expect(people('unella', bookmarkAt('ch', 325), locale)).toStrictEqual([])
      expect(people('unella', bookmarkAt('ep', 51), locale)).toContain(
        'margaery-tyrell',
      )
      expect(people('unella', bookmarkAt('ch', 326), locale)).toContain(
        'cersei-lannister',
      )
    })

    it('keeps Robert Strong to the books', () => {
      expect(
        people('robert-strong', bookmarkAt('ch', 336), locale),
      ).toStrictEqual([])
      expect(
        people('robert-strong', bookmarkAt('ep', 60), locale),
      ).toStrictEqual([])
      expect(
        people('cersei-lannister', bookmarkAt('ep', 60), locale),
      ).not.toContain('robert-strong')
      expect(
        people('cersei-lannister', bookmarkAt('ch', 344), locale),
      ).toContain('robert-strong')
    })

    it('keeps each medium’s scenes out of the other', () => {
      expect(
        people('cersei-lannister', bookmarkAt('ch', 344), locale),
      ).not.toContain('unella')
      expect(
        people('gregor-clegane', bookmarkAt('ch', 344), locale),
      ).not.toContain('unella')
      expect(people('varys', bookmarkAt('ep', 60), locale)).not.toContain(
        'young-griff',
      )
      expect(
        people('kevan-lannister', bookmarkAt('ep', 60), locale),
      ).not.toContain('varys')
    })
  },
)
