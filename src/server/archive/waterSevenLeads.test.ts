import { describe, expect, it } from 'vitest'

import { THE_BOOKS_OF_OHARA } from '~/data/series/one-piece/records/alabasta.chronicle'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

// Every story of the Water Seven leads and seat holders (#2132), pinned to the
// episode and chapter that tell it, so no gate moves without a failing test.
const STORIES = [
  {
    owner: 'foxy',
    en: 'Three rounds for crewmates',
    episode: 208,
    chapter: 315,
  },
  { owner: 'foxy', en: 'The slowing beam', episode: 210, chapter: 309 },
  { owner: 'foxy', en: 'Nobody wants him', episode: 212, chapter: 313 },
  { owner: 'foxy', en: 'Out of the ring', episode: 219, chapter: 318 },
  {
    owner: 'porche',
    en: 'Three rounds for crewmates',
    episode: 208,
    chapter: 315,
  },
  { owner: 'porche', en: 'The Cutie Wagon', episode: 210, chapter: 315 },
  {
    owner: 'kokoro',
    en: 'A letter of recommendation',
    episode: 229,
    chapter: 323,
  },
  { owner: 'kokoro', en: 'Only a rumour', episode: 240, chapter: 339 },
  { owner: 'kokoro', en: 'The first driver', episode: 256, chapter: 358 },
  { owner: 'kokoro', en: 'The runaway train', episode: 263, chapter: 375 },
  { owner: 'kokoro', en: 'A leap into the abyss', episode: 285, chapter: 400 },
  {
    owner: 'kokoro',
    en: 'A mermaid in the tunnel',
    episode: 311,
    chapter: 429,
  },
  {
    owner: 'kokoro',
    en: 'Towards Fish-Man Island',
    episode: 320,
    chapter: 435,
  },
  {
    owner: 'iceburg',
    en: 'A client who will not pay',
    episode: 230,
    chapter: 327,
  },
  {
    owner: 'iceburg',
    en: 'A mayor with no duties',
    episode: 233,
    chapter: 328,
  },
  {
    owner: 'iceburg',
    en: 'Nico Robin and a masked man',
    episode: 240,
    chapter: 339,
  },
  { owner: 'iceburg', en: 'The masks come off', episode: 244, chapter: 346 },
  {
    owner: 'iceburg',
    en: 'Tom’s first apprentice',
    episode: 250,
    chapter: 357,
  },
  { owner: 'iceburg', en: 'What Robin told him', episode: 251, chapter: 359 },
  { owner: 'iceburg', en: 'Cutty Flam comes back', episode: 256, chapter: 358 },
  {
    owner: 'iceburg',
    en: 'The Merry’s last voyage',
    episode: 312,
    chapter: 430,
  },
  {
    owner: 'iceburg',
    en: 'The ship of a thousand seas',
    episode: 324,
    chapter: 439,
  },
  { owner: 'kaku', en: 'Off the island', episode: 231, chapter: 326 },
  { owner: 'kaku', en: 'Beyond repair', episode: 233, chapter: 328 },
  { owner: 'kaku', en: 'Chisels at Dock One', episode: 239, chapter: 338 },
  { owner: 'kaku', en: 'The masks come off', episode: 244, chapter: 346 },
  { owner: 'kaku', en: 'An honest verdict', episode: 246, chapter: 349 },
  { owner: 'kaku', en: 'Into the Aqua Laguna', episode: 251, chapter: 359 },
  { owner: 'kaku', en: 'Together again', episode: 271, chapter: 385 },
  { owner: 'kaku', en: 'A giraffe in the tower', episode: 287, chapter: 402 },
  { owner: 'kaku', en: 'Fired', episode: 300, chapter: 418 },
  { owner: 'kaku', en: 'At the Reverie', episode: 886, chapter: 907 },
  { owner: 'kaku', en: 'Without permission', episode: 1100, chapter: 1069 },
  { owner: 'kaku', en: 'Zoro again', episode: 1105, chapter: 1073 },
  { owner: 'kaku', en: 'A truce in cuffs', episode: 1109, chapter: 1076 },
  { owner: 'kaku', en: 'Inside a bubble', episode: 1125, chapter: 1091 },
  { owner: 'kaku', en: 'Not friends', episode: 1151, chapter: 1119 },
  {
    owner: 'kalifa',
    en: 'A client who will not pay',
    episode: 230,
    chapter: 327,
  },
  { owner: 'kalifa', en: 'Iceburg’s secretary', episode: 232, chapter: 327 },
  { owner: 'kalifa', en: 'The masks come off', episode: 244, chapter: 346 },
  { owner: 'kalifa', en: 'The thorn whip', episode: 251, chapter: 359 },
  { owner: 'kalifa', en: 'Together again', episode: 271, chapter: 385 },
  { owner: 'kalifa', en: 'Soap bubbles', episode: 296, chapter: 431 },
  {
    owner: 'kalifa',
    en: 'The princess under guard',
    episode: 1119,
    chapter: 1085,
  },
  { owner: 'blueno', en: 'Only a rumour', episode: 240, chapter: 339 },
  { owner: 'blueno', en: 'The masks come off', episode: 244, chapter: 346 },
  { owner: 'blueno', en: 'Franky’s hideout', episode: 250, chapter: 358 },
  { owner: 'blueno', en: 'A door in the air', episode: 263, chapter: 374 },
  { owner: 'blueno', en: 'Together again', episode: 271, chapter: 385 },
  { owner: 'blueno', en: 'Tekkai Gou', episode: 273, chapter: 388 },
  {
    owner: 'blueno',
    en: 'The princess under guard',
    episode: 1119,
    chapter: 1085,
  },
  { owner: 'tom', en: 'Ten years for a train', episode: 248, chapter: 357 },
  { owner: 'tom', en: 'The Pluton blueprints', episode: 249, chapter: 357 },
  { owner: 'tom', en: 'Proud of that ship', episode: 250, chapter: 357 },
  { owner: 'tom', en: 'A bite for Tom', episode: 267, chapter: 379 },
  { owner: 'spandam', en: 'An agent of CP5', episode: 249, chapter: 360 },
  {
    owner: 'spandam',
    en: 'The man who arrested Tom',
    episode: 250,
    chapter: 360,
  },
  { owner: 'spandam', en: 'A deal betrayed', episode: 272, chapter: 386 },
  { owner: 'spandam', en: 'The blueprints burn', episode: 284, chapter: 400 },
  { owner: 'spandam', en: 'Robin’s slap', episode: 301, chapter: 420 },
  { owner: 'spandam', en: 'A broken back', episode: 311, chapter: 429 },
  { owner: 'spandam', en: 'In CP0', episode: 746, chapter: 801 },
  { owner: 'jabra', en: 'Too many dead', episode: 264, chapter: 385 },
  { owner: 'jabra', en: 'Together again', episode: 271, chapter: 385 },
  {
    owner: 'jabra',
    en: 'A wolf and a giraffe race',
    episode: 289,
    chapter: 406,
  },
  { owner: 'jabra', en: 'The long-lost sister', episode: 298, chapter: 415 },
  {
    owner: 'jabra',
    en: 'The princess under guard',
    episode: 1119,
    chapter: 1085,
  },
  { owner: 'kumadori', en: 'Too many dead', episode: 264, chapter: 385 },
  { owner: 'kumadori', en: 'Together again', episode: 271, chapter: 385 },
  { owner: 'kumadori', en: 'The refrigerator', episode: 293, chapter: 408 },
  {
    owner: 'kumadori',
    en: 'The princess under guard',
    episode: 1119,
    chapter: 1085,
  },
  { owner: 'fukurou', en: 'Too many dead', episode: 264, chapter: 385 },
  { owner: 'fukurou', en: 'Together again', episode: 271, chapter: 385 },
  { owner: 'fukurou', en: 'Wimpy punches', episode: 293, chapter: 407 },
  {
    owner: 'fukurou',
    en: 'The princess under guard',
    episode: 1119,
    chapter: 1085,
  },
  {
    owner: 'jaguar-d-saul',
    en: 'The giant on the beach',
    episode: 275,
    chapter: 392,
  },
  {
    owner: 'jaguar-d-saul',
    en: 'Olvia’s daughter',
    episode: 276,
    chapter: 394,
  },
  { owner: 'jaguar-d-saul', en: 'Friends at sea', episode: 278, chapter: 397 },
  {
    owner: 'jaguar-d-saul',
    en: 'The books of Ohara',
    episode: 1097,
    chapter: 1066,
  },
  { owner: 'jaguar-d-saul', en: 'Robin again', episode: 1165, chapter: 1135 },
  { owner: 'jaguar-d-saul', en: 'The Harley', episode: 1168, chapter: 1138 },
  {
    owner: 'jaguar-d-saul',
    en: 'The sleepwalking children',
    episode: 1176,
    chapter: 1146,
  },
]

describe('the Water Seven leads’ chronicles', () => {
  it.each(STORIES)(
    'opens $owner’s “$en” at episode $episode and chapter $chapter',
    ({ chapter, en, episode, owner }) => {
      const story = archive
        .datedOf(recordIn(archive, owner), 'chronicle')
        .find(({ value }) => value.title.en === en)
      expect(story?.gate).toStrictEqual({
        revealedAtEpisode: episode,
        revealedAtChapter: chapter,
      })
    },
  )

  it.each([...new Set(STORIES.map(({ owner }) => owner))])(
    'lists every story $0 holds',
    (owner) => {
      expect(
        archive
          .datedOf(recordIn(archive, owner), 'chronicle')
          .map(({ value }) => value.title.en),
      ).toStrictEqual(
        STORIES.filter((story) => story.owner === owner).map(({ en }) => en),
      )
    },
  )
})

describe('The books of Ohara', () => {
  // One event on the arc page (#1999): the same body under both.
  it.each(['nico-robin', 'jaguar-d-saul'])('is one story, told by $0', (id) => {
    expect(
      archive
        .datedOf(recordIn(archive, id), 'chronicle')
        .map(({ value }) => value),
    ).toContainEqual(THE_BOOKS_OF_OHARA.value)
  })
})

function truceOf(id: string): unknown {
  return archive
    .datedOf(recordIn(archive, id), 'chronicle')
    .find(({ gate }) => gate.revealedAtEpisode === 1109)?.value
}

describe('A truce in cuffs', () => {
  // One scene (#1999): both agents wake in the cuffs and are freed.
  it('is one story, told by Lucci and Kaku', () => {
    expect(truceOf('rob-lucci')).toMatchObject({
      title: { en: 'A truce in cuffs' },
    })
    expect(truceOf('kaku')).toStrictEqual(truceOf('rob-lucci'))
  })
})

describe('The fruits of Kalifa and Blueno', () => {
  // Kalifa's is named at chapter 408, not at 403 where its soap first shows.
  // A masked man names Blueno's at chapter 343; he is unmasked at 345.
  it.each([
    {
      id: 'kalifa',
      fruit: 'bubble-bubble-fruit',
      gate: { revealedAtEpisode: 293, revealedAtChapter: 408 },
    },
    {
      id: 'blueno',
      fruit: 'door-door-fruit',
      gate: { revealedAtEpisode: 243, revealedAtChapter: 345 },
    },
  ])('names $id’s $fruit in the scene that says it', ({ fruit, gate, id }) => {
    expect(archive.datedOf(recordIn(archive, id), 'devilFruit')).toMatchObject([
      { gate, value: [fruit] },
    ])
  })
})

function statusStepsOf(id: string): unknown[] {
  return archive
    .datedOf(recordIn(archive, id), 'status')
    .map(({ gate, value }) => [
      value,
      gate.revealedAtEpisode,
      gate.revealedAtChapter,
    ])
}

describe('Lucci held at Egghead', () => {
  // Cuffed and freed with Kaku; the bubble of chapter 1091 is Kaku's alone.
  it.each([
    ['Put to sleep', 1105, 1073],
    ['A truce in cuffs', 1109, 1076],
  ])('tells “%s” at episode %i and chapter %i', (en, episode, chapter) => {
    expect(
      archive
        .datedOf(recordIn(archive, 'rob-lucci'), 'chronicle')
        .find(({ value }) => value.title.en === en)?.gate,
    ).toStrictEqual({ revealedAtEpisode: episode, revealedAtChapter: chapter })
  })

  it('is captured once and freed once', () => {
    expect(statusStepsOf('rob-lucci').slice(1)).toStrictEqual([
      ['captured', 1105, 1073],
      ['alive', 1109, 1076],
    ])
  })
})

describe('Kaku held at Egghead', () => {
  // Cuffed in seastone at chapter 1073, episode 1105, freed by Shaka's keys at
  // chapter 1076, episode 1109; trapped in Sanji's seastone bubble at chapter
  // 1091, episode 1125, let out by Stussy at chapter 1119, episode 1151.
  it('is captured twice and freed twice', () => {
    expect(statusStepsOf('kaku').slice(1)).toStrictEqual([
      ['captured', 1105, 1073],
      ['alive', 1109, 1076],
      ['captured', 1125, 1091],
      ['alive', 1151, 1119],
    ])
  })
})
