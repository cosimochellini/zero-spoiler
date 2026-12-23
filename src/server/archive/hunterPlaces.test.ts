import { describe, expect, it } from 'vitest'

import { bookmarkAt, recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('hunter-x-hunter')

type Unit = 'chapter' | 'episode'
type OpenPage = Extract<
  NonNullable<ReturnType<typeof placePage>>,
  { detail: unknown }
>

function detailAt(
  place: string,
  unit: Unit,
  count: number,
): OpenPage['detail'] {
  const page = placePage(
    place,
    readerFor(archive, bookmarkAt(unit, count), 'en'),
  )
  if (page === undefined || !('detail' in page) || !page.detail.slot.open) {
    throw new Error(`Expected open place: ${place}`)
  }
  return page.detail
}

/** The chapters of the visits a place's page sends at a bookmark. */
function visitsAt(place: string, unit: Unit, count: number): number[] {
  return detailAt(place, unit, count).visits.map(
    (visit) => visit.revealedAtChapter,
  )
}

/** The ids of the characters a place's page shows open at a bookmark. */
function metAt(place: string, unit: Unit, count: number): string[] {
  const { slot } = detailAt(place, unit, count)
  const filed = slot.open ? (slot.record.dossier?.filedHere ?? []) : []

  return filed.map((tile) => (tile.open ? tile.record.id : 'covered'))
}

interface Visit {
  chapter: number
  episode: number
  source?: 'chapter' | 'episode'
}

// Every later return, typed here and not read from the data. A place that is
// not here has none.
const VISITS: Record<string, Visit[]> = {
  'whale-island': [
    { episode: 37, chapter: 64 },
    { episode: 148, chapter: 345, source: 'chapter' },
  ],
  'dolle-harbor': [
    { episode: 65, chapter: 146 },
    { episode: 75, chapter: 185, source: 'chapter' },
  ],
  'kukuroo-mountain': [{ episode: 138, chapter: 321 }],
  'heavens-arena': [{ episode: 148, chapter: 351, source: 'chapter' }],
  'southernpiece-auction-house': [
    { episode: 59, chapter: 121 },
    { episode: 60, chapter: 125 },
    { episode: 77, chapter: 187, source: 'chapter' },
  ],
  'lingon-airport': [{ episode: 60, chapter: 124, source: 'chapter' }],
}

/** A filed visit without its note. */
function pinOf({ chapter, episode, source }: Visit): Visit {
  return source === undefined ?
      { chapter, episode }
    : { chapter, episode, source }
}

function pinsOf(visits: Visit[]): Visit[] {
  return visits.map((visit) => pinOf(visit))
}

const VISITED = Object.entries(VISITS).map(([place, visits]) => ({
  place,
  visits,
}))

const LAST_EPISODE = 148

describe('the later visits of the Hunter x Hunter places', () => {
  it('files exactly these visits', () => {
    const filed = archive.places.flatMap((place) => {
      const visits = pinsOf(archive.placeDossierOf(place)?.visits ?? [])
      return visits.length === 0 ? [] : [[place.id, visits]]
    })

    expect(Object.fromEntries(filed)).toStrictEqual(VISITS)
  })

  it.each(VISITED)(
    'opens each visit of $place at its own chapter',
    ({ place, visits }) => {
      const counts = visits.flatMap(({ chapter }) => [chapter - 1, chapter])

      for (const count of counts) {
        expect(visitsAt(place, 'chapter', count)).toStrictEqual(
          visits.map((visit) => visit.chapter).filter((at) => at <= count),
        )
      }
    },
  )

  it.each(VISITED)(
    'opens on $place only the visits the anime shows, at their own episode',
    ({ place, visits }) => {
      const shown = visits.filter(({ source }) => source === undefined)

      for (const count of [
        ...shown.flatMap(({ episode }) => [episode - 1, episode]),
        LAST_EPISODE,
      ]) {
        expect(visitsAt(place, 'episode', count)).toStrictEqual(
          shown
            .filter(({ episode }) => episode <= count)
            .map((visit) => visit.chapter),
        )
      }
    },
  )
})

// Everyone each place lists, in the order filed.
const MET: Record<string, string> = {
  'zaban-city': `
    tonpa hisoka hanzo nicholas satotz killua bourbon todo geretta cherry
    amori umori imori gittarackur beans
  `,
  'trick-tower': `
    lippo bendot sedokan majtani leroute johness togari bodoro goz agon siper
    ryu shishito kyu ponzu pokkle kenmi sommy
  `,
  'whale-island': `
    gon-freecss mito-freecss noko kon kite
  `,
  'kukuroo-mountain': `
    zebro mike seaquant canary milluki zeno kalluto gotoh silva hishita
    alluka-zoldyck nanika mitsuba kasuga yasuha muna tsubone amane
  `,
  'heavens-arena': `
    zushi wing gido sadaso riehlvelt kastro machi
  `,
  'yorknew-city': `
    shizuku uvogin feitan franklin nobunaga phinks shalnark pakunoda kortopi
    chrollo bonolenov zepile
  `,
  'southernpiece-auction-house': `
    battera tsezguerra puhat biscuit-krueger
  `,
  'antokiba': `
    genthru
  `,
  'shiso-tree': `
    eta
  `,
  'kakin-empire': `
    lin-koshi podungo-lapoy spinner-clow banana-kavaro monta-yuras
    stick-dinner
  `,
  'ngl': `
    pekuba balda rammot pike zazan meleoron baro baital chimera-ant-queen kurt
    reina haruna morel-mackernasey knov
  `,
  'chimera-ant-nest': `
    shaiapouf menthuthuyoupi meruem colt peggy cheetu bihorn bloster welfin
    hagya flutter neferpitou dr-lee
  `,
  'd2-manufacturing-plant': `
    yunju
  `,
  'doli-city': `
    palm-siberia knuckle-bine shoot-mcmahon gyro
  `,
  'meteor-city': `
    pell
  `,
  'republic-of-east-gorteau': `
    ikalgo remora
  `,
  'royal-palace-of-east-gorteau': `
    komugi bizeff taragetter
  `,
  'swardani-city': `
    gon-freecss leorio-paradinight botobai-gigante cheadle-yorkshire cluck
    ginta kanzai pyon gel saiyu mizaistom-nana saccho-kobayakawa pariston-hill
  `,
  'black-whale': `
    bill sayird kurton woody vincent balsamilco vict saquelle yushohi
    coventoba rihan orau tokarine sevanti-hui-guo-rou shimanu vergei mushaho
    shedule yuhirai giuliano ridge sumidori scairt musse furykov maor tenftory
    babimyna shikaku kanjidol slakka hashito sakata loberry yuri tuffdy nagmum
    barrigen belerainte illardia ladiolus longhi satobi cleapatro kaiser wolfe
    umanma nukuocon keeney madwig himonce sun-bin brocco-li onior luini
    hinrigh morena ken-i-wang cashew tevelares quorolle padaille daemon gelato
    perigord bille voconte matvere connelly terebellum chiffon-toto
    montblanc-toto sodom yokotani ittoku tsudonke mizuri tajao famule bharate
    rice javietti fukataki taler cavic kako zakuro-custard lynch-fullbokko
    maizan tassi borksen otocin gipper momolly anzel hyuga worio-bay
  `,
  'all-faiths-church': `
    chrollo pakunoda lisores sarasa sheila renko
  `,
}

describe('the characters met at the Hunter x Hunter places', () => {
  it.each(Object.entries(MET))('lists exactly these on %s', (place, ids) => {
    const dossier = archive.placeDossierOf(recordIn(archive, place))

    expect(dossier?.filedHere).toStrictEqual(ids.trim().split(/\s+/u))
  })

  it.each([
    // First seen in the tunnel, named at the final exam.
    { place: 'zaban-city', id: 'gittarackur', unit: 'chapter', at: 33 },
    { place: 'zaban-city', id: 'gittarackur', unit: 'episode', at: 19 },
    // Seen at the arena, named in Yorknew.
    { place: 'heavens-arena', id: 'machi', unit: 'chapter', at: 71 },
    { place: 'heavens-arena', id: 'machi', unit: 'episode', at: 41 },
    { place: 'yorknew-city', id: 'chrollo', unit: 'chapter', at: 71 },
    { place: 'yorknew-city', id: 'chrollo', unit: 'episode', at: 54 },
    { place: 'antokiba', id: 'genthru', unit: 'chapter', at: 144 },
    { place: 'chimera-ant-nest', id: 'colt', unit: 'chapter', at: 214 },
    { place: 'chimera-ant-nest', id: 'colt', unit: 'episode', at: 92 },
    { place: 'ngl', id: 'morel-mackernasey', unit: 'chapter', at: 199 },
    { place: 'ngl', id: 'morel-mackernasey', unit: 'episode', at: 86 },
    { place: 'black-whale', id: 'onior', unit: 'chapter', at: 378 },
    { place: 'black-whale', id: 'morena', unit: 'chapter', at: 378 },
  ] as const)('opens $id on $place at $unit $at', ({ place, id, unit, at }) => {
    expect(metAt(place, unit, at - 1)).not.toContain(id)
    expect(metAt(place, unit, at)).toContain(id)
  })
})
