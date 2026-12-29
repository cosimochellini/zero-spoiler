import { describe, expect, it } from 'vitest'

import { bookmarkAt } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { placePage } from './placePage.server'
import { readerFor } from './reader.server'

const { archive } = loadedSeries('game-of-thrones')

type Unit = 'chapter' | 'episode'

/** A place or one of its tiles, with the pair it opens at. */
interface Row {
  chapter: number
  episode: number
  id: string
  /** The one medium that tells the record, or both. */
  source: undefined | Unit
}

interface Place {
  own: Row
  place: string
  tiles: Row[]
}

/** A place and every id its dossier lists. */
interface Listed {
  ids: string[]
  place: string
}

/** The ids a place's page shows open at a count. */
interface Shown {
  count: number
  ids: string[]
}

/** The last count of each unit: the finished show and the last book filed. */
const LAST = { chapter: 344, episode: 73 }

const SOURCES: Record<string, Unit> = { book: 'chapter', show: 'episode' }

// The episode and the chapter each place opens at, then everyone it lists, in
// the order filed, with the pair each opens at, and the one medium that tells
// it when only one does. Typed here and not read from the data. A place that
// is not here lists nobody.
const MET: Record<string, string> = {
  'haunted-forest': `
    opens 1/1
    wun-weg-wun-dar-wun 56/311 book
    leathers 56/311 book
    will 1/1
    gared 1/1
    waymar-royce 1/1
    jafer-flowers 8/53
  `,
  'winterfell': `
    opens 1/2
    eddard-stark 1/2
    catelyn-stark 1/3
    robb-stark 1/2
    sansa-stark 1/5
    arya-stark 1/5
    bran-stark 1/2
    rickon-stark 1/5
    jon-snow 1/2
    benjen-stark 1/6
    grey-wind 8/11
    lady-direwolf 1/16
    nymeria 2/8
    summer-direwolf 4/18
    shaggydog 10/25
    ghost-direwolf 4/6
    theon-greyjoy 1/2
    luwin 1/7
    rodrik-cassel 1/8
    old-nan 3/15
    hodor 4/25
    mordane 1/8
    jory-cassel 1/2
    cersei-lannister 1/5
    jaime-lannister 1/5
    tyrion-lannister 1/5
    joffrey-baratheon 1/5
    myrcella-baratheon 1/6
    tommen-baratheon 1/6
    robert-baratheon 1/5
    sandor-clegane 4/5
    wolkan 51/344 show
    harald-karstark 53/344 show
    hullen 1/2 book
    harwin 1/2 book
    jeyne-poole 1/8 book
    hallis-mollen 2/15 book
    mikken 2/54
    greatjon-umber 8/54
    maege-mormont 8/54
    donella-hornwood 13/90 book
    big-walder-frey 13/90 book
    little-walder-frey 13/90 book
    wyman-manderly 60/90
    farlen 16/124 book
    black-lorren 17/124 book
  `,
  'pentos': `
    opens 1/4
    daenerys-targaryen 1/4
    viserys-targaryen 1/4
    drogo 1/4
    jorah-mormont 1/4
    illyrio-mopatis 1/4
    cohollo 4/37 book
    haggo 8/62 book
    qotho 6/12
  `,
  'bear-island': `
    opens 1/13
    lyanna-mormont 57/344 show
  `,
  'kings-landing': `
    opens 1/19
    gregor-clegane 4/30
    loras-tyrell 5/30
    oberyn-martell 31/182
    ellaria-sand 32/182
    oswell-kettleblack 35/212 book
    lothor-brune 41/236 book
    high-sparrow 43/262
    lancel-lannister 3/31
    hugh-of-the-vale 4/30
    balon-swann 4/30 book
    robar-royce 4/30 book
    beric-dondarrion 6/28
    mhaegen 5/36 show
    arys-oakheart 8/58 book
    hot-pie 10/75
    lommy 31/75
    jaqen-hghar 12/79
    rorge 12/79 book
    biter 12/79 book
    daisy 11/77 show
    alayaya 18/128 book
    anguy 22/157 book
  `,
  'winter-town': `
    opens 1/38
    ros 4/25 show
  `,
  'inn-at-the-crossroads': `
    opens 2/16
    ilyn-payne 2/16
    bronn 4/32
    mycah 2/16
    marillion 4/29
    willis-wode 4/29
    masha-heddle 4/29
  `,
  'darry': `
    opens 2/17 book
    vayon-poole 8/17
  `,
  'castle-black': `
    opens 2/20
    jeor-mormont 3/20
    aemon 3/22
    samwell-tarly 4/27
    alliser-thorne 3/20
    cotter-pyke 40/222 book
    denys-mallister 42/222 show
    olly 43/279 show
    alys-karstark 57/321 book
    sigorn 57/321 book
    patrek-of-kings-mountain 57/321 book
    gerrick-kingsblood 57/341 book
    grenn 3/20
    pypar 3/20
    donal-noye 3/20 book
    rast 3/27
    jaremy-rykker 7/22
    bowen-marsh 41/22
    dareon 7/20
    halder 7/20
    todder 30/20
    chett 5/42 book
    othell-yarwyck 37/49
    othor 8/53
    thoren-smallwood 11/80 book
  `,
  'dothraki-sea': `
    opens 2/24
    rakharo 3/24
    moro 51/344 show
    jhogo 3/24 book
    quaro 8/62 book
    drogon 40/86
    rhaegal 41/86
    viserion 41/86
  `,
  'qarth': `
    opens 2/24
    strong-belwas 20/137 book
    arstan-whitebeard 20/137 book
  `,
  'braavos': `
    opens 3/4
    xhondo 42/252 book
    brusco 49/260
    lady-crane 55/344 show
  `,
  'red-keep': `
    opens 3/21
    syrio-forel 3/23
    petyr-baelish 3/19
    varys 3/19
    pycelle 3/21
    janos-slynt 4/28
    olenna-tyrell 22/150
    megga-tyrell 22/150 book
    alla-tyrell 22/150 book
    elinor-tyrell 22/150 book
    taena-merryweather 36/210 book
    gyles-rosby 41/233 book
    aurane-waters 42/242 book
    osney-kettleblack 42/243 book
    orton-merryweather 42/243 book
    falyse-stokeworth 43/250 book
    blue-bard 46/265 book
    robert-strong 50/337 book
    dontos-hollard 11/58
    jacelyn-bywater 12/82 book
    lollys-stokeworth 13/118 book
    osmund-kettleblack 18/123 book
    garlan-tyrell 20/139 book
    mace-tyrell 32/139
    mandon-moore 19/52
  `,
  'the-citadel': `
    opens 3/22
    marwyn 50/271 book
  `,
  'pyke': `
    opens 4/25
    balon-greyjoy 12/85
    victarion-greyjoy 13/98 book
  `,
  'street-of-steel': `
    opens 4/28
    tobho-mott 4/28
    gendry 4/28
  `,
  'harrenhal': `
    opens 4/29
    tickler 15/100
    chiswyck 14/100 book
    weese 14/104 book
    vargo-hoat 15/104 book
    qyburn 21/175
    steelshanks-walton 27/181 book
  `,
  'mountains-of-the-moon': `
    opens 4/29 book
    shagga 8/43
  `,
  'the-eyrie': `
    opens 5/35
    lysa-arryn 5/35
    robin-arryn 5/35
    vardis-egen 6/35
    mord 6/39
    lyn-corbray 6/39 book
    anya-waynwood 38/39
  `,
  'gates-of-the-moon': `
    opens 5/35 book
    nestor-royce 5/35 book
    mya-stone 5/35 book
  `,
  'white-harbor': `
    opens 6/15
    wylla-manderly 60/301 book
  `,
  'wolfswood': `
    opens 6/38
    osha 6/38
    stiv 6/38
    wallen 6/38
  `,
  'volantis': `
    opens 7/4
    quentyn-martell 51/278 book
    widow-of-the-waterfront 55/299 book
  `,
  'dragonstone': `
    opens 7/4
    stannis-baratheon 11/74
    melisandre 11/74
    davos-seaworth 11/74
    cressen 11/74
    salladhor-saan 12/84
    selyse-baratheon 25/74
    shireen-baratheon 25/74
    axell-florent 28/180 book
    edric-storm 28/180 book
  `,
  'lannister-camp': `
    opens 7/63
    tywin-lannister 7/57
    shae 9/63
    harys-swyft 42/243 book
    kevan-lannister 8/57
    timett 8/57
    chella 8/57
    addam-marbrand 10/63
  `,
  'lhazar': `
    opens 8/62
    mirri-maz-duur 8/62
    eroeh 10/69 book
  `,
  'the-twins': `
    opens 9/60
    walder-frey 9/60
    ryman-frey 29/193 book
    aegon-frey 29/195 book
    stevron-frey 9/60
  `,
  'whispering-wood': `
    opens 9/64 book
    dacey-mormont 9/64 book
    smalljon-umber 53/64
  `,
  'great-sept-of-baelor': `
    opens 9/66
    balman-byrch 43/250 book
    unella 51/326
  `,
  'gods-eye': `
    opens 10/67
    polliver 14/100
    amory-lorch 16/88
  `,
  'oldtown': `
    opens 11/74
    pate 41/226 book
    alleras 50/271 book
  `,
  'red-waste': `
    opens 11/86
    kovarro 11/86 show
    malakho 15/101 show
  `,
  'vaes-tolorro': `
    opens 11/86 book
    quaithe 15/86 book
    xaro-xhoan-daxos 15/114
    pyat-pree 14/114 book
  `,
  'whitetree': `
    opens 11/87 book
    jarman-buckwell 11/87 book
    mallador-locke 11/87 book
    eddison-tollett 20/87
  `,
  'crasters-keep': `
    opens 11/97
    craster 11/97
    gilly 15/97
    karl-tanner 34/276 show
  `,
  'lordsport': `
    opens 12/85
    asha-greyjoy 12/98
    wex-pyke 13/98 book
  `,
  'bitterbridge': `
    opens 13/96 book
    brienne-of-tarth 13/96
    margaery-tyrell 13/96
    randyll-tarly 56/96
  `,
  'oxcross': `
    opens 14/106
    talisa-maegyr 16/100 show
  `,
  'guildhall-of-the-alchemists': `
    opens 15/94
    hallyne 15/94 book
  `,
  'fist-of-the-first-men': `
    opens 15/108
    qhorin-halfhand 15/117
    dirk 21/144 book
    ollo-lophand 21/144 book
  `,
  'dreadfort': `
    opens 16/90
    arnolf-karstark 53/284 book
  `,
  'skirling-pass': `
    opens 16/125
    ygritte 16/125
    ebben 17/127 book
    dalbridge 17/127 book
    lord-of-bones 18/142 book
    stonesnake 15/125 book
  `,
  'storms-end': `
    opens 18/105
    cortnay-penrose 14/116 book
    alester-florent 28/180 book
  `,
  'milkwater': `
    opens 21/144 book
    mance-rayder 21/151
    tormund 23/151
    styr 21/151 book
    dalla 21/151 book
    val 21/151 book
    jarl 21/151 book
    small-paul 21/144 book
    mag-the-mighty 40/159
  `,
  'astapor': `
    opens 21/152
    missandei 23/171
    kraznys-mo-nakloz 24/171 book
  `,
  'inn-of-the-kneeling-man': `
    opens 22/155 book
    tom-of-sevenstreams 22/157 book
    lem 22/157 book
    jack-be-lucky 22/161 book
    greenbeard 22/166 book
  `,
  'maidenpool': `
    opens 22/155 book
    hyle-hunt 42/240 book
    nimble-dick 42/240 book
  `,
  'riverrun': `
    opens 23/72
    jeyne-westerling 23/158 book
    rolph-spicer 23/158 book
    raynald-westerling 23/158 book
    willem-lannister 23/164
    martyn-lannister 23/164 show
    genna-lannister 57/259 book
    emmon-frey 57/259 book
    daven-lannister 57/259 book
    lothar-frey 60/179
    walder-rivers 60/179
    edmure-tully 23/72
    hoster-tully 23/72
    cleos-frey 11/81 book
  `,
  'high-heart': `
    opens 23/166 book
    ghost-of-high-heart 27/187 book
  `,
  'stoney-sept': `
    opens 23/166 book
    mad-huntsman 24/173 book
  `,
  'hollow-hill': `
    opens 24/178 book
    edric-dayne 27/187 book
  `,
  'yunkai': `
    opens 27/152
    grazdan-mo-eraz 27/186
    mero 28/186
    daario-naharis 28/186
    prendahl-na-ghezn 28/186 book
  `,
  'meereen': `
    opens 28/152
    oznak-zo-pahl 33/201 book
    hizdahr-zo-loraq 44/274
    yezzan-zo-qaggaz 57/319 book
    skahaz-mo-kandaq 58/295 book
    ben-plumm 58/329 book
  `,
  'sunspear': `
    opens 31/197
    tyene-sand 42/228 book
    arianne-martell 42/228 book
  `,
  'bloody-gate': `
    opens 35/35
    donnel-waynwood 35/35 book
  `,
  'moat-cailin': `
    opens 38/56
    wendel-manderly 29/56 book
  `,
  'barrowton': `
    opens 40/199
    barbrey-dustin 55/304 book
  `,
  'saltpans': `
    opens 40/218 book
    ternesio-terys 42/232 book
  `,
  'old-wyk': `
    opens 41/227 book
    euron-greyjoy 55/244
  `,
  'water-gardens': `
    opens 42/228
    doran-martell 44/228
    areo-hotah 46/228
    trystane-martell 46/247 show
  `,
  'house-of-black-and-white': `
    opens 42/232
    waif 43/248 book
  `,
  'shandystone': `
    opens 42/247 book
    gerold-dayne 46/247 book
  `,
  'rhoyne': `
    opens 45/247
    lemore 54/294 book
  `,
  'ghoyan-drohe': `
    opens 52/280 book
    griff 52/280 book
    haldon 52/280 book
    duck 52/280 book
    young-griff 54/296 book
  `,
  'volon-therys': `
    opens 54/296 book
    harry-strickland 59/333 book
  `,
}

function rowsOf(table: string): Row[] {
  return table
    .trim()
    .split('\n')
    .map((line) => {
      const [id = '', gate = '', medium = ''] = line.trim().split(' ', 3)
      const [episode = '', chapter = ''] = gate.split('/', 2)

      return {
        chapter: Number(chapter),
        episode: Number(episode),
        id,
        source: SOURCES[medium],
      }
    })
}

const PLACES = Object.entries(MET).map(([place, table]): Place => {
  const [own, ...tiles] = rowsOf(table)
  if (own?.id !== 'opens') {
    throw new Error(`${place} has no pair of its own`)
  }

  return { own, place, tiles }
})

/** Whether a unit's medium tells a row. */
function toldIn({ source }: Row, unit: Unit): boolean {
  return source === undefined || source === unit
}

/** Whether a row is open at a count of a unit: never in one that lacks it. */
function isOpen(row: Row, unit: Unit, count: number): boolean {
  return row[unit] <= count && toldIn(row, unit)
}

/** The characters a place's page shows open at a bookmark. */
function metAt(place: string, unit: Unit, count: number): string[] {
  const page = placePage(
    place,
    readerFor(archive, bookmarkAt(unit, count), 'en'),
  )
  if (page === undefined || !('detail' in page) || !page.detail.slot.open) {
    return []
  }
  const tiles = page.detail.slot.record.dossier?.filedHere ?? []

  return tiles.filter((tile) => tile.open).map((tile) => tile.record.id)
}

/** Both sides of a row's gate in a unit, or none in one that lacks it. */
function sidesOf(row: Row, unit: Unit): number[] {
  return toldIn(row, unit) ?
      [row[unit] - 1, row[unit]].filter((count) => count > 0)
    : []
}

/**
 * What a place's page should show open in a unit: the ids at both sides of
 * every gate, its own and its tiles', and at the unit's last count.
 */
function shownOf({ own, tiles }: Place, unit: Unit): Shown[] {
  const sides = [own, ...tiles].flatMap((row) => sidesOf(row, unit))
  const counts = [...new Set([...sides, LAST[unit]])]

  return counts.map((count) => {
    const open = isOpen(own, unit, count) ? tiles : []
    const seen = open.filter((tile) => isOpen(tile, unit, count))

    return { count, ids: seen.map(({ id }) => id) }
  })
}

/** A place and every id it lists. */
function listOf({ place, tiles }: Place): Listed {
  return { ids: tiles.map(({ id }) => id), place }
}

const UNITS: Unit[] = ['episode', 'chapter']

const CASES = PLACES.flatMap((row) =>
  UNITS.map((unit) => ({ place: row.place, shown: shownOf(row, unit), unit })),
)

describe('the characters met at the Game of Thrones places', () => {
  it('lists exactly these', () => {
    const filed = archive.places
      .map((place) => ({
        ids: archive.placeDossierOf(place)?.filedHere ?? [],
        place: place.id,
      }))
      .filter(({ ids }) => ids.length > 0)

    expect(filed).toStrictEqual(PLACES.map((row) => listOf(row)))
  })

  it.each(CASES)(
    'opens each tile of $place at its own $unit',
    ({ place, shown, unit }) => {
      const met = shown.map(({ count }) => ({
        count,
        ids: metAt(place, unit, count),
      }))

      expect(met).toStrictEqual(shown)
    },
  )
})
