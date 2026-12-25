import type { OnePieceEntity } from './saga'

/**
 * The groups the Skypiea saga's characters add (#2011): `./factions` spreads
 * them in. Their scenes, doubts and members are in
 * `docs/content-provenance/one-piece-factions-skypiea.md`.
 */
export const SKYPIEA_GROUPS: OnePieceEntity[] = [
  {
    // Masira gives his name and his crew’s. Held to his own record.
    id: 'masira-pirates',
    kind: 'faction',
    revealedAtEpisode: 144,
    revealedAtChapter: 222,
    name: { it: 'Pirati di Masira', en: 'Masira Pirates' },
    summary: {
      it: 'La ciurma di Masira. Riporta a galla le navi affondate.',
      en: 'Masira’s crew. It raises sunken ships.',
    },
    visual: { art: 'masira-pirates', tint: 'ocher' },
  },
  {
    // The hotel of Mock Town is theirs alone. Held to Bellamy’s own record.
    id: 'bellamy-pirates',
    kind: 'faction',
    revealedAtEpisode: 146,
    revealedAtChapter: 224,
    name: { it: 'Pirati di Bellamy', en: 'Bellamy Pirates' },
    summary: {
      it: 'La ciurma di Bellamy. A Mock Town ha preso in affitto un intero albergo.',
      en: 'Bellamy’s crew. In Mock Town it has rented a whole hotel.',
    },
    visual: { art: 'bellamy-pirates', tint: 'red' },
  },
  {
    // Shoujou bars the Going Merry’s way.
    id: 'shoujou-pirates',
    kind: 'faction',
    revealedAtEpisode: 147,
    revealedAtChapter: 226,
    name: { it: 'Pirati di Orangutan', en: 'Shoujou Pirates' },
    summary: {
      it: 'La ciurma di Orangutan. Cerca sott’acqua con il suono, e chi passa nelle sue acque deve pagare.',
      en: 'Shoujou’s crew. It searches underwater with sound, and anyone who crosses its waters has to pay.',
    },
    visual: { art: 'shoujou-pirates', tint: 'green' },
  },
  {
    // Named in Cricket’s house. Held to his own record, whose name it says.
    id: 'saruyama-alliance',
    kind: 'faction',
    revealedAtEpisode: 148,
    revealedAtChapter: 229,
    name: { it: 'Alleanza Saruyama', en: 'Saruyama Alliance' },
    summary: {
      it: 'L’alleanza di Cricket con Masira e Orangutan. Il quartier generale è la casa di Cricket, a Jaya.',
      en: 'Cricket’s alliance with Masira and Shoujou. Its headquarters are Cricket’s house, on Jaya.',
    },
    visual: { art: 'saruyama-alliance', tint: 'yellow' },
  },
  {
    // McKinley’s men come up the beach. Held to his own record.
    id: 'white-berets',
    kind: 'faction',
    revealedAtEpisode: 156,
    revealedAtChapter: 242,
    name: { it: 'Berretti Bianchi', en: 'White Berets' },
    summary: {
      it: 'La polizia di Skypiea, comandata da McKinley. Arriva sulla spiaggia per multare la ciurma di Cappello di paglia, entrata senza pagare.',
      en: 'The police of Skypiea, led by McKinley. They come to the beach to fine the Straw Hats, who came in without paying.',
    },
    visual: { art: 'white-berets', tint: 'lavender' },
  },
  {
    // The village in the clouds, and Wyper among its warriors.
    id: 'shandia',
    kind: 'faction',
    revealedAtEpisode: 163,
    revealedAtChapter: 249,
    name: { it: 'Shandia', en: 'Shandia' },
    // Gan Fall tells Conis and Pagaya of them, in chapter 248 too.
    nameSaidAt: 162,
    summary: {
      it: 'Il popolo di Wiper. Vive in un villaggio nascosto tra le nuvole, e i suoi guerrieri si oppongono al Dio di Skypiea.',
      en: 'Wyper’s people. They live in a village hidden in the clouds, and their warriors oppose the God of Skypiea.',
    },
    visual: { art: 'shandia', tint: 'vermilion' },
  },
  {
    // Enel counts who is left after two hours.
    id: 'gods-army',
    kind: 'faction',
    revealedAtEpisode: 173,
    revealedAtChapter: 264,
    name: { it: 'Guerrieri di Ener', en: 'God’s Army' },
    summary: {
      it: 'L’esercito di Ener: i suoi sacerdoti e i guerrieri sacri, comandati da Yama. Dopo due ore di battaglia ne restano in piedi tredici, Ener compreso.',
      en: 'Enel’s army: his priests, and the Divine Soldiers that Yama commands. After two hours of battle thirteen are left standing, Enel included.',
    },
    visual: { art: 'gods-army', tint: 'violet' },
  },
]
