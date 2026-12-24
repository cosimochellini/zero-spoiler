import type { Affiliation, PlaceDossier } from '~/data/types'

import { chimeraAntPhase3Chronicles } from './chimera-ant-phase-3.chronicle'
import { electionChronicles } from './election.chronicle'
import { greedIslandReturningChronicles } from './greed-island-returning.chronicle'
import { at } from './kakin-phase-5'
import { kakinChronicles } from './kakin.chronicle'
import type { HunterSaga, HunterVocabulary } from './saga'
import { yorknewCityChronicles } from './yorknew-city.chronicle'
import { yorknewCityRelationships } from './yorknew-city.relationships'

/** One of the family's bodyguards: the role a hire or an assignment dates. */
const BODYGUARD = { it: 'Guardia del corpo', en: 'Bodyguard' }

/** The applicants' role until they are hired. */
const APPLICANT = {
  it: 'Aspirante guardia del corpo',
  en: 'Bodyguard applicant',
}

/**
 * Neon's bodyguards, from the chapter and episode where Neon arrives in the
 * city with them and is shown as the boss they guard (chapter 71, episode
 * 41).
 */
const NEON_GUARD: Affiliation<HunterVocabulary> = {
  episode: 41,
  chapter: 71,
  factions: ['nostrade-family'],
  value: {
    it: 'Famiglia Nostrad, guardia del corpo di Neon',
    en: 'Nostrade family, Neon’s bodyguard',
  },
}

/** A member of the Phantom Troupe, as the role line and the affiliation. */
const TROUPE_MEMBER = {
  it: 'Membro della Brigata Fantasma',
  en: 'Phantom Troupe member',
}
const TROUPE = { it: 'Brigata Fantasma', en: 'Phantom Troupe' }

/** One of the Shadow Beasts, as the role line and the affiliation. */
const SHADOW_BEAST = { it: 'Bestia dell’Ombra', en: 'Shadow Beast' }
const SHADOW_BEASTS = { it: 'Bestie dell’Ombra', en: 'Shadow Beasts' }

/**
 * The two plants among the applicants at their gate, chapter 68 and episode
 * 40, who then ride with Neon's bodyguards into the city: chapter 71 and
 * episode 41 both list them in the escort.
 */
const PLANT = [
  {
    episode: 40,
    chapter: 68,
    value: {
      it: 'Infiltrato tra i candidati',
      en: 'Plant among the applicants',
    },
  },
  { episode: 41, chapter: 71, value: BODYGUARD },
]

/** The role of the applicants hired in chapter 70 and episode 41. */
const HIRED = [
  { episode: 40, chapter: 68, value: APPLICANT },
  { episode: 41, chapter: 70, value: BODYGUARD },
]

/**
 * Yorknew City: episodes 37–58 of the 2011 anime and chapters 64–119, as the
 * English Hunter x Hunter Wiki's arc page gives them. Italian Wikipedia calls
 * the city York Shin City. Owner's #796 check: the 1 September meeting is told
 * in chapter 44, pages 3–5 (page references follow the owner's digital
 * edition).
 *
 * Each character opens where the name is said (#900), filed in three
 * phases: episodes 37–42 / chapters 64–72, then 43–47 / 73–84, then 48–58 /
 * 85–119. Where the wiki gives no naming line, the gate is the chapter where
 * its synopsis stops describing the character and uses the name, and the
 * episode that adapts that scene, the latest safe point (owner, #900). A
 * text says only what both the chapter and the episode pages show by its
 * gate. Surnames from the databook stay out.
 */
export const yorknewCity: HunterSaga = {
  name: { it: 'York Shin City', en: 'Yorknew City' },
  entries: [
    {
      id: 'yorknew-city-arc',
      kind: 'arc',
      revealedAtEpisode: 37,
      revealedAtChapter: 64,
      name: { it: 'York Shin City', en: 'Yorknew City' },
      summary: {
        it: 'Gon torna a casa con Killua prima dell’appuntamento con gli amici: York Shin City, il primo settembre, durante l’asta più grande del mondo.',
        en: 'Gon goes home with Killua before the meeting the friends agreed on: Yorknew City, on the first of September, during the largest auction in the world.',
      },
      visual: { art: 'yorknew-city-arc', tint: 'wine' },
    },
    // In the crowd and at the docks, unnamed, in chapter 1 and episode 1;
    // Gon names her to Killua by the fire in chapter 64. Episode 37's
    // synopsis and cast list leave her out, so the record is the manga's
    // (#1702).
    {
      id: 'noko',
      kind: 'character',
      revealedAtEpisode: 37,
      revealedAtChapter: 64,
      source: 'chapter',
      name: { it: 'Noko', en: 'Noko' },
      summary: {
        it: 'L’unica bambina dell’Isola Balena oltre a Gon, come lui racconta a Killua.',
        en: 'The only child on Whale Island besides Gon, as he tells Killua.',
      },
      visual: { art: 'noko', tint: 'orange' },
    },
    {
      id: 'ging-freecss',
      kind: 'character',
      // The wiki's official debuts: episode 37, where Mito and her
      // grandmother tell Gon about him over flashbacks and the tape speaks in
      // his voice, and chapter 66, the first page that draws him. Episode 1
      // names him (Mito's cousin, who caught the swamp's fish twenty years
      // ago) and shows only a photograph; chapter 1 names him too.
      revealedAtEpisode: 37,
      revealedAtChapter: 66,
      nameSaidAt: 1,
      name: { it: 'Ging Freecss', en: 'Ging Freecss' },
      summary: {
        it: 'Il padre di Gon, un Hunter che ha lasciato l’Isola Balena alla stessa età di Gon ed è tornato dieci anni dopo con il figlio in braccio, che ha lasciato lì.',
        en: 'Gon’s father, a Hunter who left Whale Island at Gon’s age and came back ten years later carrying his son, whom he left there.',
      },
      visual: { art: 'ging-freecss', tint: 'sand' },
    },
    // Seen unnamed in the room of applicants in chapter 67 / episode 39; the
    // test of chapter 68 / episode 40 names the six.
    {
      id: 'melody',
      kind: 'character',
      revealedAtEpisode: 40,
      revealedAtChapter: 68,
      name: { it: 'Melody', en: 'Melody' },
      summary: {
        it: 'Una donna che si candida con Kurapika come guardia del corpo per un collezionista. Sente il battito del cuore delle persone e capisce quando mentono.',
        en: 'A woman applying with Kurapika for a bodyguard job with a collector. She can hear people’s heartbeats and tell when they lie.',
      },
      visual: { art: 'melody', tint: 'sand' },
    },
    {
      id: 'basho',
      kind: 'character',
      revealedAtEpisode: 40,
      revealedAtChapter: 68,
      name: { it: 'Basho', en: 'Basho' },
      summary: {
        it: 'Un uomo che si candida con Kurapika come guardia del corpo e scrive haiku che si avverano.',
        en: 'A man applying with Kurapika for a bodyguard job, who writes haiku that come true.',
      },
      visual: { art: 'basho', tint: 'ocher' },
    },
    {
      id: 'baise',
      kind: 'character',
      revealedAtEpisode: 40,
      revealedAtChapter: 68,
      name: { it: 'Versé', en: 'Baise' },
      summary: {
        it: 'Una donna che si candida con Kurapika come guardia del corpo. Chi riceve un suo bacio diventa suo servitore.',
        en: 'A woman applying with Kurapika for a bodyguard job. Anyone she kisses becomes her servant.',
      },
      visual: { art: 'baise', tint: 'wine' },
    },
    // Both plants introduce themselves once caught, chapter 68 / episode 40.
    {
      id: 'squala',
      kind: 'character',
      revealedAtEpisode: 40,
      revealedAtChapter: 68,
      name: { it: 'Squala', en: 'Squala' },
      summary: {
        it: 'Uno dei candidati come guardia del corpo, che si rivela un infiltrato.',
        en: 'One of the applicants for a bodyguard job, who turns out to be a plant.',
      },
      visual: { art: 'squala', tint: 'violet' },
    },
    {
      id: 'shachmono-tocino',
      kind: 'character',
      revealedAtEpisode: 40,
      revealedAtChapter: 68,
      name: { it: 'Shachmono Tocino', en: 'Shachmono Tocino' },
      summary: {
        it: 'Un uomo che mette alla prova i candidati con figure vestite di nero fatte della sua aura.',
        en: 'A man who tests the applicants with figures in black made of his aura.',
      },
      visual: { art: 'shachmono-tocino', tint: 'ice' },
    },
    // On the screen, unnamed, in chapter 67; named as the head bodyguard who
    // hires the four in chapter 70 and episode 41.
    {
      id: 'dalzollene',
      kind: 'character',
      revealedAtEpisode: 41,
      revealedAtChapter: 70,
      name: { it: 'Dalzorne', en: 'Dalzollene' },
      summary: {
        it: 'Il capo delle guardie del corpo, che assume Kurapika e altri tre candidati.',
        en: 'The head bodyguard, who hires Kurapika and three other applicants.',
      },
      visual: { art: 'dalzollene', tint: 'cyan' },
    },
    // "The boss" on her bed at the end of chapter 70; named from chapter 71
    // and episode 41.
    {
      id: 'neon-nostrade',
      kind: 'character',
      revealedAtEpisode: 41,
      revealedAtChapter: 71,
      name: { it: 'Neon Nostrad', en: 'Neon Nostrade' },
      summary: {
        it: 'La ragazza che Kurapika e le altre guardie del corpo devono proteggere. Scrive le profezie per gli amici di suo padre.',
        en: 'The girl Kurapika and the other bodyguards are hired to protect. She writes fortunes for her father’s friends.',
      },
      visual: { art: 'neon-nostrade', tint: 'pink' },
    },
    // Seen with the family at the airport in chapter 71; named when
    // Dalzollene assigns the bidders, chapter 72 and episode 42.
    {
      id: 'ivlenkov',
      kind: 'character',
      revealedAtEpisode: 42,
      revealedAtChapter: 72,
      name: { it: 'Ivlenkov', en: 'Ivlenkov' },
      summary: {
        it: 'Una guardia del corpo della famiglia Nostrad, mandata all’asta sotterranea.',
        en: 'A bodyguard of the Nostrade family, sent to attend the Underground Auction.',
      },
      visual: { art: 'ivlenkov', tint: 'lavender' },
    },
    // Named in the same assignment, chapter 72 and episode 42, which posts
    // him at the back entrance.
    {
      id: 'linssen',
      kind: 'character',
      revealedAtEpisode: 42,
      revealedAtChapter: 72,
      name: { it: 'Linssen', en: 'Linssen' },
      summary: {
        it: 'Una guardia del corpo della famiglia Nostrad, messa a sorvegliare l’ingresso posteriore durante l’asta sotterranea.',
        en: 'A bodyguard of the Nostrade family, posted at the back entrance during the Underground Auction.',
      },
      visual: { art: 'linssen', tint: 'ocher' },
    },
    // The woman who sews Hisoka's arms back on, unnamed, in chapter 55 and
    // episode 32; the Troupe walking to the city names her in chapter 71.
    {
      id: 'machi',
      kind: 'character',
      revealedAtEpisode: 41,
      revealedAtChapter: 71,
      name: { it: 'Machi', en: 'Machi' },
      summary: {
        it: 'Un membro della Brigata Fantasma che va a York Shin City per il raduno di tutti i membri.',
        en: 'A member of the Phantom Troupe on her way to Yorknew City for a gathering of all its members.',
      },
      visual: { art: 'machi', tint: 'vermilion' },
    },
    // A Troupe member addresses her by name after the arm-wrestling match,
    // chapter 72 and episode 42.
    {
      id: 'shizuku',
      kind: 'character',
      revealedAtEpisode: 42,
      revealedAtChapter: 72,
      name: { it: 'Shizuku', en: 'Shizuku' },
      summary: {
        it: 'Un membro della Brigata Fantasma che sfida Gon a braccio di ferro.',
        en: 'A member of the Phantom Troupe who challenges Gon at arm wrestling.',
      },
      visual: { art: 'shizuku', tint: 'violet' },
    },
    // Named by the leader on the phone as the Troupe flees the auction,
    // chapter 74 and episode 43; disguised and unnamed in chapter 73.
    {
      id: 'uvogin',
      kind: 'character',
      revealedAtEpisode: 43,
      revealedAtChapter: 74,
      name: { it: 'Uborghin', en: 'Uvogin' },
      summary: {
        it: 'Un membro della Brigata Fantasma che trova già vuoto il caveau dell’asta e sospetta un traditore.',
        en: 'A member of the Phantom Troupe who finds the auction vault already empty and suspects a traitor.',
      },
      visual: { art: 'uvogin', tint: 'ocher' },
    },
    // On the auction stage, unnamed, in chapter 73; named in chapter 74 and
    // in episode 43.
    {
      id: 'feitan',
      kind: 'character',
      revealedAtEpisode: 43,
      revealedAtChapter: 74,
      name: { it: 'Feitan', en: 'Feitan' },
      summary: {
        it: 'Un membro della Brigata Fantasma che prende parte all’attacco all’asta sotterranea.',
        en: 'A member of the Phantom Troupe who takes part in the attack on the Underground Auction.',
      },
      visual: { art: 'feitan', tint: 'ice' },
    },
    // "The larger one" in chapter 73; named in chapter 76, and in episode
    // 43, so the gate is the episode of chapter 76's scenes.
    {
      id: 'franklin',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 76,
      name: { it: 'Franklin', en: 'Franklin' },
      summary: {
        it: 'Un membro della Brigata Fantasma che spara proiettili di aura.',
        en: 'A member of the Phantom Troupe who fires bullets of aura.',
      },
      visual: { art: 'franklin', tint: 'sand' },
    },
    // Named in chapter 77 and episode 45, when a Shadow Beast's cloth traps
    // him alone.
    {
      id: 'nobunaga',
      kind: 'character',
      revealedAtEpisode: 45,
      revealedAtChapter: 77,
      name: { it: 'Nobunaga', en: 'Nobunaga' },
      summary: {
        it: 'Un membro della Brigata Fantasma che resta intrappolato nel telo di una Bestia dell’Ombra.',
        en: 'A member of the Phantom Troupe who is caught in a Shadow Beast’s cloth.',
      },
      visual: { art: 'nobunaga', tint: 'violet' },
    },
    {
      id: 'phinks',
      kind: 'character',
      revealedAtEpisode: 45,
      revealedAtChapter: 78,
      name: { it: 'Phinks', en: 'Phinks' },
      summary: {
        it: 'Un membro della Brigata Fantasma che libera Uborghin.',
        en: 'A member of the Phantom Troupe who frees Uvogin.',
      },
      visual: { art: 'phinks', tint: 'orange' },
    },
    // Named in chapter 75; the episodes use his name only from 46, which
    // adapts chapter 79, where he searches for the chain user.
    {
      id: 'shalnark',
      kind: 'character',
      revealedAtEpisode: 46,
      revealedAtChapter: 79,
      name: { it: 'Shalnark', en: 'Shalnark' },
      summary: {
        it: 'Un membro della Brigata Fantasma che cerca la famiglia Nostrad sul sito degli Hunter.',
        en: 'A member of the Phantom Troupe who searches the Hunter website for the Nostrade family.',
      },
      visual: { art: 'shalnark', tint: 'lavender' },
    },
    // Neon's father on the phone, unnamed, from chapter 71 and episode 41;
    // Squala names him in chapter 79 and episode 46.
    {
      id: 'light-nostrade',
      kind: 'character',
      revealedAtEpisode: 46,
      revealedAtChapter: 79,
      name: { it: 'Light Nostrad', en: 'Light Nostrade' },
      summary: {
        it: 'Il padre di Neon, che ha assunto le sue guardie del corpo.',
        en: 'Neon’s father, who hired her bodyguards.',
      },
      visual: { art: 'light-nostrade', tint: 'cyan' },
    },
    // Named by Uvogin in chapter 74, but in the episodes only from 45: the
    // gate is the car chase of chapter 77 and episode 45.
    {
      id: 'owl',
      kind: 'character',
      revealedAtEpisode: 45,
      revealedAtChapter: 77,
      name: { it: 'Civetta', en: 'Owl' },
      summary: {
        it: 'Una Bestia dell’Ombra che intrappola in un telo l’auto di alcuni membri della Brigata Fantasma.',
        en: 'A Shadow Beast who traps a car of Phantom Troupe members in a cloth.',
      },
      visual: { art: 'owl', tint: 'azure' },
    },
    // Introduces himself, chapter 75 and episode 43.
    {
      id: 'worm',
      kind: 'character',
      revealedAtEpisode: 43,
      revealedAtChapter: 75,
      name: { it: 'Lombrico', en: 'Worm' },
      summary: {
        it: 'Una Bestia dell’Ombra che si muove sotto terra.',
        en: 'A Shadow Beast who moves under the ground.',
      },
      visual: { art: 'worm', tint: 'vermilion' },
    },
    {
      id: 'rabid-dog',
      kind: 'character',
      revealedAtEpisode: 43,
      revealedAtChapter: 75,
      name: { it: 'Cane selvatico', en: 'Rabid Dog' },
      // “Cane” is the Italian word for dog.
      shortNames: { drop: ['Cane'] },
      summary: {
        it: 'Una delle Bestie dell’Ombra mandate contro la Brigata Fantasma.',
        en: 'One of the Shadow Beasts sent after the Phantom Troupe.',
      },
      visual: { art: 'rabid-dog', tint: 'wine' },
    },
    // Named in chapter 76, where Uvogin's scream kills him; the record opens
    // with his death in the manga (owner, #900) and with his fate unknown in
    // the episodes.
    {
      id: 'porcupine',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 76,
      name: { it: 'Porcospino', en: 'Porcupine' },
      summary: {
        it: 'Una Bestia dell’Ombra i cui peli diventano aghi.',
        en: 'A Shadow Beast whose body hair turns into needles.',
      },
      visual: { art: 'porcupine', tint: 'lavender' },
    },
    {
      id: 'leech',
      kind: 'character',
      revealedAtEpisode: 44,
      revealedAtChapter: 76,
      name: { it: 'Sanguisuga', en: 'Leech' },
      summary: {
        it: 'Una Bestia dell’Ombra che mette sanguisughe nel corpo delle sue vittime.',
        en: 'A Shadow Beast who puts leeches into his victims’ bodies.',
      },
      visual: { art: 'leech', tint: 'pink' },
    },
    // Named on the bids that beat Gon's and Killua's, chapter 86 and
    // episode 48.
    {
      id: 'zepile',
      kind: 'character',
      revealedAtEpisode: 48,
      revealedAtChapter: 86,
      name: { it: 'Sepail', en: 'Zepile' },
      summary: {
        it: 'Un uomo che batte le offerte di Gon e Killua su alcuni oggetti a un mercato di York Shin City.',
        en: 'A man who outbids Gon and Killua on some items at a Yorknew City market.',
      },
      visual: { art: 'zepile', tint: 'ocher' },
    },
    // Phinks and Pakunoda close the trap on Gon and Killua, chapter 90 and
    // episode 49.
    {
      id: 'pakunoda',
      kind: 'character',
      revealedAtEpisode: 49,
      revealedAtChapter: 90,
      name: { it: 'Pakunoda', en: 'Pakunoda' },
      summary: {
        it: 'Un membro della Brigata Fantasma che con Phinks intrappola Gon e Killua.',
        en: 'A member of the Phantom Troupe who traps Gon and Killua with Phinks.',
      },
      visual: { art: 'pakunoda', tint: 'violet' },
    },
    // Named at the assassins' meeting, chapter 95 and episode 51.
    {
      id: 'zenji',
      kind: 'character',
      revealedAtEpisode: 51,
      revealedAtChapter: 95,
      name: { it: 'Zenji', en: 'Zenji' },
      summary: {
        it: 'Un uomo che riunisce gli assassini ingaggiati per uccidere la Brigata Fantasma e deride Light Nostrad.',
        en: 'A man who briefs the assassins hired to kill the Phantom Troupe and mocks Light Nostrade.',
      },
      visual: { art: 'zenji', tint: 'wine' },
    },
    // Named when he copies the auction items, chapter 100 and episode 53.
    {
      id: 'kortopi',
      kind: 'character',
      revealedAtEpisode: 53,
      revealedAtChapter: 100,
      name: { it: 'Kortopi', en: 'Kortopi' },
      summary: {
        it: 'Un membro della Brigata Fantasma che fa copie esatte degli oggetti.',
        en: 'A member of the Phantom Troupe who makes exact copies of objects.',
      },
      visual: { art: 'kortopi', tint: 'cyan' },
    },
    // The leader names him when he splits the Troupe into groups, chapter
    // 108 and episode 55; "the member covered in bandages" in chapter 104.
    {
      id: 'bonolenov',
      kind: 'character',
      revealedAtEpisode: 55,
      revealedAtChapter: 108,
      name: { it: 'Bonolenov', en: 'Bonolenov' },
      summary: {
        it: 'Un membro della Brigata Fantasma.',
        en: 'A member of the Phantom Troupe.',
      },
      visual: { art: 'bonolenov', tint: 'sand' },
    },
    // Pakunoda reads her name in Squala's memories, chapter 112 and episode
    // 56; the episodes name her earlier, the chapters not before.
    {
      id: 'eliza',
      kind: 'character',
      revealedAtEpisode: 56,
      revealedAtChapter: 112,
      name: { it: 'Eliza', en: 'Eliza' },
      summary: {
        it: 'La donna amata da Squala, al seguito di Neon.',
        en: 'The woman Squala loves, who attends Neon.',
      },
      visual: { art: 'eliza', tint: 'pink' },
    },
    // The manga names him from chapter 55 and shows him from chapter 71; the
    // episodes call him "the boss" until Illumi names him in episode 53 and
    // Nobunaga in episode 54 (owner, #900). Too far out of step to anchor
    // the chapter table.
    {
      id: 'chrollo',
      kind: 'character',
      unanchored: true,
      revealedAtEpisode: 54,
      revealedAtChapter: 71,
      nameSaidAt: 53,
      name: { it: 'Quoll', en: 'Chrollo' },
      summary: {
        it: 'Il capo della Brigata Fantasma, che le ordina di rubare tutto all’asta sotterranea.',
        en: 'The leader of the Phantom Troupe, who orders it to steal everything at the Underground Auction.',
      },
      visual: { art: 'chrollo', tint: 'lavender' },
    },
    // Visited from chapter 85 and episode 48; named earlier in Leorio's plans
    // (chapter 72) and a rumor (episode 38), but no text before needs the
    // name.
    {
      id: 'southernpiece-auction-house',
      kind: 'place',
      revealedAtEpisode: 48,
      revealedAtChapter: 85,
      name: { it: 'Sazan Piece', en: 'Southernpiece Auction House' },
      summary: {
        it: 'La casa d’aste di York Shin City dove Gon e Killua sperano di comprare il gioco della scheda di memoria di Ging.',
        en: 'The Yorknew City auction house where Gon and Killua hope to buy the game on Ging’s memory card.',
      },
      visual: { art: 'southernpiece-auction-house', tint: 'teal' },
    },
    // The chapters name it from 79; the episodes first in 57, which adapts
    // chapter 112, where the Troupe waits in its lobby.
    {
      id: 'hotel-beitacle',
      kind: 'place',
      revealedAtEpisode: 57,
      revealedAtChapter: 112,
      name: { it: 'Hotel Beitacle', en: 'Hotel Beitacle' },
      summary: {
        it: 'L’albergo di York Shin City dove alloggiano Neon e le sue guardie del corpo.',
        en: 'The Yorknew City hotel where Neon and her bodyguards stay.',
      },
      visual: { art: 'hotel-beitacle', tint: 'red' },
    },
    {
      id: 'yorknew-city',
      kind: 'place',
      revealedAtEpisode: 41,
      revealedAtChapter: 70,
      name: { it: 'York Shin City', en: 'Yorknew City' },
      summary: {
        it: 'La città dell’asta di settembre, dove Gon e Killua vanno a cercare una copia del gioco della scheda di memoria di Ging.',
        en: 'The city of the September auction, where Gon and Killua come for a copy of the game on Ging’s memory card.',
      },
      visual: { art: 'yorknew-city', tint: 'azure' },
    },
    // Named in Dalzollene's briefing in chapter 70; the airship lands there
    // in chapter 71, both in episode 41.
    {
      id: 'lingon-airport',
      kind: 'place',
      revealedAtEpisode: 41,
      revealedAtChapter: 71,
      name: { it: 'Aeroporto di Lingon', en: 'Lingon Airport' },
      summary: {
        it: 'L’aeroporto vicino a York Shin City dove atterra il dirigibile della famiglia Nostrad.',
        en: 'The airport near Yorknew City where the Nostrade family’s airship lands.',
      },
      visual: { art: 'lingon-airport', tint: 'cyan' },
    },
    {
      id: 'cemetery-building',
      kind: 'place',
      revealedAtEpisode: 42,
      revealedAtChapter: 72,
      name: { it: 'Cemetery Building', en: 'Cemetery Building' },
      summary: {
        it: 'L’edificio di York Shin City dove si tiene l’asta sotterranea.',
        en: 'The building in Yorknew City where the Underground Auction is held.',
      },
      visual: { art: 'cemetery-building', tint: 'yellow' },
    },
  ],
  dossiers: {
    'noko': {
      chronicle: yorknewCityChronicles.noko,
      relationships: yorknewCityRelationships.noko,
      role: { it: 'Bambina dell’Isola Balena', en: 'Girl on Whale Island' },
      log: {
        it: 'È tra la folla quando Gon porta in paese il pesce più grosso della palude, e al porto il giorno in cui parte. Gon racconta a Killua che l’isola è un porto per pescatori lontani da casa, dove vive poca gente, e che l’unica altra bambina è lei.',
        en: 'She is in the crowd when Gon brings the biggest fish in the swamp into the village, and at the docks the day he leaves. Gon tells Killua that the island is a port for fishermen far from home, where few people live, and that the only other child is her.',
      },
      status: [{ episode: 37, chapter: 64, source: 'chapter', value: 'alive' }],
      affiliation: [
        {
          episode: 37,
          chapter: 64,
          source: 'chapter',
          value: { it: 'Isola Balena', en: 'Whale Island' },
        },
      ],
      origin: [
        {
          episode: 37,
          chapter: 64,
          source: 'chapter',
          place: 'whale-island',
          value: { it: 'Isola Balena', en: 'Whale Island' },
        },
      ],
    },
    'ging-freecss': {
      relationships: yorknewCityRelationships['ging-freecss'],
      chronicle: [
        ...yorknewCityChronicles['ging-freecss'],
        ...greedIslandReturningChronicles['ging-freecss'],
        ...electionChronicles['ging-freecss'],
        ...kakinChronicles['ging-freecss'],
      ],
      // The tape he left Gon rewinds and erases itself, wrapped in the aura he
      // put in it, chapter 66 and episode 38 (#2154). His type is never told.
      nen: [{ episode: 38, chapter: 66, value: 'unknown' }],
      role: [
        {
          episode: 37,
          chapter: 66,
          value: { it: 'Hunter, padre di Gon', en: 'Hunter, Gon’s father' },
        },
        {
          episode: 137,
          chapter: 319,
          value: {
            it: 'Hunter, membro dello Zodiaco',
            en: 'Hunter, member of the Zodiacs',
          },
        },
        {
          episode: 148,
          chapter: 340,
          source: 'chapter',
          value: {
            it: 'Hunter, ex membro dello Zodiaco',
            en: 'Hunter, former member of the Zodiacs',
          },
        },
        {
          episode: 148,
          chapter: 347,
          source: 'chapter',
          value: {
            it: 'Hunter, secondo della squadra di spedizione',
            en: 'Hunter, expedition team’s number two',
          },
        },
      ],
      log: {
        it: 'Da ragazzo è partito dall’Isola Balena. Dieci anni dopo è tornato con Gon in braccio e ha chiesto alla nonna di occuparsene, dicendo che lui e la madre si erano lasciati. A Gon ha lasciato una scatola con dentro un anello, una scheda di memoria e una cassetta: sul nastro chiede a Gon se vuole incontrarlo.',
        en: 'He left Whale Island as a boy. Ten years later he came back carrying Gon and asked his grandmother to look after him, saying that he and the mother had separated. He left Gon a box holding a ring, a memory card and a cassette: on the tape he asks Gon whether he wants to see him.',
      },
      status: [{ episode: 37, value: 'alive' }],
      affiliation: [
        {
          episode: 37,
          chapter: 66,
          factions: ['hunter-association'],
          value: { it: 'Associazione Hunter', en: 'Hunter Association' },
        },
        {
          episode: 137,
          chapter: 319,
          factions: ['hunter-association', 'zodiacs'],
          value: {
            it: 'Associazione Hunter, Zodiaco del Cinghiale',
            en: 'Hunter Association, Boar of the Zodiacs',
          },
        },
        {
          episode: 148,
          chapter: 340,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; lascia lo Zodiaco',
            en: 'Hunter Association; leaves the Zodiacs',
          },
        },
        {
          episode: 148,
          chapter: 347,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; squadra di spedizione di Beyond Netero',
            en: 'Hunter Association; Beyond Netero’s expedition team',
          },
        },
      ],
      // Chapter 65 tells it; pinned at the record's chapter (#459).
      origin: [
        {
          episode: 37,
          chapter: 66,
          place: 'whale-island',
          value: { it: 'Isola Balena', en: 'Whale Island' },
        },
      ],
    },
    'melody': {
      relationships: yorknewCityRelationships.melody,
      chronicle: [...yorknewCityChronicles.melody, ...kakinChronicles.melody],
      role: HIRED,
      log: {
        it: 'Si candida con Kurapika come guardia del corpo per un collezionista. Quando uno dei candidati viene accusato di essere un infiltrato, dice di aver sentito il suo cuore accelerare: ha il ritmo tipico di chi mente.',
        en: 'She applies with Kurapika for a bodyguard job with a collector. When one of the applicants is accused of being a plant, she says she heard his heart speed up: it has the typical rhythm of a liar.',
      },
      status: [{ episode: 40, chapter: 68, value: 'alive' }],
      affiliation: [
        NEON_GUARD,
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          factions: ['nostrade-family'],
          value: {
            it: 'Famiglia Nostrad; scorta di Kachow',
            en: 'Nostrade family; Kacho’s bodyguards',
          },
        },
      ],
      // Her flute calms Kurapika and the other bodyguards before Uvogin is
      // taken, the first Nen the story shows her use, episode 44 / chapter
      // 77 (#2162). Her type is told only outside the story.
      nen: [{ episode: 44, chapter: 77, value: 'unknown' }],
    },
    'basho': {
      ability: [{ episode: 40, chapter: 68, value: ['great-hiker'] }],
      nen: [
        { episode: 40, chapter: 68, value: 'unknown', source: 'chapter' },
        { episode: 40, chapter: 68, value: 'conjurer', source: 'episode' },
      ],
      relationships: yorknewCityRelationships.basho,
      chronicle: [...yorknewCityChronicles.basho, ...kakinChronicles.basho],
      role: HIRED,
      log: {
        it: 'Si candida come guardia del corpo con Kurapika. Abbatte a mani nude una delle figure vestite di nero e capisce che sono fatte di aura. Scrive haiku che si avverano: il primo dà fuoco a una sedia, il secondo dice che chi mente alla sua domanda brucerà.',
        en: 'He applies for a bodyguard job with Kurapika. He knocks down one of the figures in black bare-handed and realizes they are made of aura. He writes haiku that come true: the first sets a chair on fire, the second says that whoever lies to his question will burn.',
      },
      status: [{ episode: 40, chapter: 68, value: 'alive' }],
      affiliation: [
        NEON_GUARD,
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          factions: ['nostrade-family'],
          value: {
            it: 'Famiglia Nostrad; scorta di Loozlus',
            en: 'Nostrade family; Luzurus’s bodyguards',
          },
        },
      ],
    },
    'baise': {
      ability: [{ episode: 40, chapter: 68, value: ['instant-lover'] }],
      nen: [
        { episode: 40, chapter: 68, value: 'unknown', source: 'episode' },
        { episode: 40, chapter: 68, value: 'manipulator', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.baise,
      chronicle: yorknewCityChronicles.baise,
      role: HIRED,
      log: {
        it: 'Si candida come guardia del corpo con Kurapika. Quando l’infiltrato scoperto si rifiuta di dire quali ordini ha dato, lo bacia: lui diventa il suo servitore e parla.',
        en: 'She applies for a bodyguard job with Kurapika. When the plant who has been caught refuses to say what orders he has given, she kisses him: he becomes her servant and talks.',
      },
      status: [
        { episode: 40, chapter: 68, value: 'alive' },
        // Killed in the attack on the Underground Auction, chapter 73 and
        // episode 43.
        { episode: 43, chapter: 73, value: 'deceased' },
      ],
      affiliation: [NEON_GUARD],
    },
    'squala': {
      // He says he is a Manipulator who has already given his orders, chapter
      // 68. No synopsis of the anime shows his Nen, so the row is the
      // manga's alone (#2154).
      nen: [
        { episode: 40, chapter: 68, value: 'manipulator', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.squala,
      chronicle: yorknewCityChronicles.squala,
      role: PLANT,
      log: {
        it: 'La catena di Kurapika oscilla davanti a lui, e Melody sente il suo cuore accelerare. Nega di essere un infiltrato finché l’haiku di Basho non lo costringe a confessare. Dopo il bacio di Versé parla.',
        en: 'Kurapika’s chain swings in front of him, and Melody hears his heart speed up. He denies being a plant until Basho’s haiku makes him confess. He talks after Baise kisses him.',
      },
      status: [
        { episode: 40, chapter: 68, value: 'alive' },
        // Nobunaga kills him after Pakunoda questions him, chapter 112 and
        // episode 56.
        { episode: 56, chapter: 112, value: 'deceased' },
      ],
      affiliation: [NEON_GUARD],
    },
    'shachmono-tocino': {
      ability: [{ episode: 40, chapter: 68, value: ['eleven-black-children'] }],
      nen: [
        { episode: 40, chapter: 68, value: 'unknown' },
        { episode: 43, chapter: 73, value: 'emitter', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships['shachmono-tocino'],
      chronicle: yorknewCityChronicles['shachmono-tocino'],
      role: PLANT,
      log: {
        it: 'Mette alla prova i candidati con figure vestite di nero fatte della sua aura. Kurapika lo scopre notando che è l’unico che le figure non attaccano.',
        en: 'He tests the applicants with figures in black made of his aura. Kurapika finds him out by noticing that he is the only one the figures never attack.',
      },
      status: [
        { episode: 40, chapter: 68, value: 'alive' },
        // Killed in the attack on the Underground Auction, chapter 73 and
        // episode 43.
        { episode: 43, chapter: 73, value: 'deceased' },
      ],
      affiliation: [NEON_GUARD],
    },
    'dalzollene': {
      relationships: yorknewCityRelationships.dalzollene,
      chronicle: yorknewCityChronicles.dalzollene,
      role: {
        it: 'Capo delle guardie del corpo',
        en: 'Head of the bodyguards',
      },
      log: {
        it: 'Da uno schermo assegna la prova ai candidati: portare un oggetto da una lista. Poi la porta resta chiusa e figure vestite di nero li attaccano. Assume i quattro che tornano con l’oggetto. Andando dal loro capo passano davanti a un uomo trasformato in una figura appesa al muro.',
        en: 'From a screen he sets the applicants their test: bring back one item from a list. Then the door stays locked and figures in black attack them. He hires the four who return with their items. On the way to the boss they pass a man turned into a figure hanging on the wall.',
      },
      status: [
        { episode: 41, chapter: 70, value: 'alive' },
        // Killed when the Troupe frees Uvogin, chapter 78 and episode 45.
        { episode: 45, chapter: 78, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 71,
          factions: ['nostrade-family'],
          value: {
            it: 'Famiglia Nostrad, capo delle guardie del corpo di Neon',
            en: 'Nostrade family, head of Neon’s bodyguards',
          },
        },
      ],
    },
    'neon-nostrade': {
      ability: [{ episode: 41, chapter: 71, value: ['lovely-ghostwriter'] }],
      nen: [
        { episode: 41, chapter: 71, value: 'unknown' },
        { episode: 55, chapter: 110, value: 'specialist', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships['neon-nostrade'],
      chronicle: [
        ...yorknewCityChronicles['neon-nostrade'],
        ...greedIslandReturningChronicles['neon-nostrade'],
        ...kakinChronicles['neon-nostrade'],
      ],
      role: [
        {
          episode: 41,
          chapter: 71,
          value: { it: 'Indovina', en: 'Fortune-teller' },
        },
        {
          episode: 66,
          chapter: 149,
          value: {
            it: 'Indovina che non riesce più a usare il suo potere',
            en: 'Fortune-teller unable to use her ability',
          },
        },
      ],
      log: {
        it: 'Arriva a York Shin City con le sue guardie del corpo. Con il suo potere scrive le profezie per gli amici di suo padre.',
        en: 'She arrives in Yorknew City with her bodyguards. With her power she writes fortunes for her father’s friends.',
      },
      // Her ability vanishes from Chrollo's book (377, #1156): manga only.
      status: [
        { episode: 41, chapter: 71, value: 'alive' },
        {
          episode: 148,
          chapter: 377,
          source: 'chapter',
          value: 'presumed-dead',
        },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 71,
          factions: ['nostrade-family'],
          value: { it: 'Famiglia Nostrad', en: 'Nostrade family' },
        },
      ],
    },
    'ivlenkov': {
      relationships: yorknewCityRelationships.ivlenkov,
      chronicle: yorknewCityChronicles.ivlenkov,
      role: BODYGUARD,
      log: {
        it: 'Guardia del corpo della famiglia, è uno dei tre che Dalzorne manda all’asta sotterranea.',
        en: 'A bodyguard of the family, he is one of the three Dalzollene sends to attend the Underground Auction.',
      },
      status: [
        { episode: 42, chapter: 72, value: 'alive' },
        // Killed in the attack on the Underground Auction, chapter 73 and
        // episode 43.
        { episode: 43, chapter: 73, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 72,
          factions: ['nostrade-family'],
          value: {
            it: 'Famiglia Nostrad, guardia del corpo',
            en: 'Nostrade family, bodyguard',
          },
        },
      ],
    },
    'linssen': {
      chronicle: yorknewCityChronicles.linssen,
      role: BODYGUARD,
      log: {
        it: 'Guardia del corpo della famiglia, Dalzorne lo mette con un altro a sorvegliare l’ingresso posteriore dell’edificio dove si tiene l’asta sotterranea.',
        en: 'A bodyguard of the family, Dalzollene posts him with another at the back entrance of the building where the Underground Auction is held.',
      },
      status: [{ episode: 42, chapter: 72, value: 'alive' }],
      affiliation: [
        {
          episode: 42,
          chapter: 72,
          factions: ['nostrade-family'],
          value: {
            it: 'Famiglia Nostrad, guardia del corpo',
            en: 'Nostrade family, bodyguard',
          },
        },
      ],
    },
    'machi': {
      ability: [{ episode: 41, chapter: 71, value: ['nen-stitches'] }],
      nen: [
        { episode: 41, chapter: 71, value: 'unknown' },
        { episode: 47, chapter: 78, value: 'transmuter', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.machi,
      chronicle: [
        ...yorknewCityChronicles.machi,
        ...greedIslandReturningChronicles.machi,
        ...kakinChronicles.machi,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'I membri della Brigata si riuniscono tutti a York Shin City per la prima volta da più di tre anni, e lei ci va a piedi con altri tre.',
        en: 'The Troupe’s members are all gathering in Yorknew City for the first time in over three years, and she walks there with three others.',
      },
      status: [{ episode: 41, chapter: 71, value: 'alive' }],
      affiliation: [
        {
          episode: 41,
          chapter: 71,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
      ],
    },
    'uvogin': {
      ability: [{ episode: 44, chapter: 76, value: ['big-bang-impact'] }],
      nen: [
        { episode: 44, chapter: 75, value: 'unknown' },
        { episode: 46, chapter: 79, value: 'enhancer', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.uvogin,
      chronicle: [...yorknewCityChronicles.uvogin, ...kakinChronicles.uvogin],
      role: TROUPE_MEMBER,
      log: {
        it: 'Fugge dall’asta in mongolfiera con altri membri della Brigata. Dice al capo che il caveau era già vuoto e che tra loro potrebbe esserci un traditore; il capo lo convince che non c’è. Il capo vuole che attirino le Bestie dell’Ombra.',
        en: 'He flees the auction in a hot-air balloon with other Troupe members. He tells the leader that the vault was already empty and that there may be a traitor among them; the leader convinces him there is none. The leader wants them to draw out the Shadow Beasts.',
      },
      status: [
        { episode: 43, chapter: 74, value: 'alive' },
        // Kurapika's chain binds him and the bodyguards drive him away,
        // chapter 77 and episode 44.
        { episode: 44, chapter: 77, value: 'captured' },
        // The Troupe frees him, chapter 78 and episode 45.
        { episode: 45, chapter: 78, value: 'alive' },
        // Bound by the chain again in the fight with Kurapika, chapter 82,
        // and killed by it in chapter 84. Episode 47 tells both, so only a
        // chapter reader can stand between them: the capture is theirs.
        { episode: 47, chapter: 82, value: 'captured', source: 'chapter' },
        { episode: 47, chapter: 84, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 74,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
      ],
    },
    'feitan': {
      // Pain Packer and its Rising Sun burn Zazan, chapter 229 and episode
      // 97 (#2146).
      ability: [
        { episode: 97, chapter: 229, value: ['pain-packer', 'rising-sun'] },
      ],
      // He readies his Nen against the Shadow Beasts, chapter 77. No synopsis
      // of episode 45 or 50 says so: the anime's row waits for the aura on
      // his blade against Zazan, episode 97 (#2154).
      nen: [
        { episode: 45, chapter: 77, value: 'unknown', source: 'chapter' },
        { episode: 97, chapter: 228, value: 'unknown', source: 'episode' },
      ],
      relationships: yorknewCityRelationships.feitan,
      chronicle: [
        ...yorknewCityChronicles.feitan,
        ...greedIslandReturningChronicles.feitan,

        ...chimeraAntPhase3Chronicles.feitan,
        ...kakinChronicles.feitan,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'Sale sul palco dell’asta sotterranea con un altro membro della Brigata e dà il benvenuto agli ospiti; subito dopo vengono uccisi quasi tutti i presenti.',
        en: 'He walks onto the stage of the Underground Auction with another Troupe member and welcomes the guests; straight after, nearly everyone in the hall is killed.',
      },
      status: [{ episode: 43, chapter: 74, value: 'alive' }],
      affiliation: [
        {
          episode: 43,
          chapter: 74,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
        {
          episode: 59,
          chapter: 123,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; giocatore di Greed Island',
            en: 'Phantom Troupe; Greed Island player',
          },
        },
        {
          episode: 66,
          chapter: 149,
          source: 'episode',
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; cerca un esorcista di Nen per Chrollo',
            en: 'Phantom Troupe; searching for a Nen Exorcist for Chrollo',
          },
        },
      ],
    },
    'franklin': {
      ability: [{ episode: 44, chapter: 76, value: ['double-machine-gun'] }],
      nen: [
        { episode: 44, chapter: 76, value: 'unknown', source: 'episode' },
        { episode: 44, chapter: 76, value: 'emitter', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.franklin,
      chronicle: [
        ...yorknewCityChronicles.franklin,
        ...greedIslandReturningChronicles.franklin,
        ...kakinChronicles.franklin,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'All’asta sotterranea, sul palco con Feitan, uccide quasi tutti gli ospiti con proiettili fatti di aura. Poi gioca a carte con gli altri membri mentre Uborghin affronta da solo le Bestie dell’Ombra.',
        en: 'At the Underground Auction, on the stage with Feitan, he kills nearly all the guests with bullets made of aura. Later he and the other members play cards while Uvogin takes on the Shadow Beasts alone.',
      },
      status: [{ episode: 44, chapter: 76, value: 'alive' }],
      affiliation: [
        {
          episode: 44,
          chapter: 76,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
        {
          episode: 66,
          chapter: 149,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; cerca un esorcista di Nen per Chrollo',
            en: 'Phantom Troupe; searching for a Nen Exorcist for Chrollo',
          },
        },
      ],
    },
    'nobunaga': {
      // Aura surrounds him as he faces Feitan over Gon, chapter 92; episode 50
      // goes on to his En. His type is told only outside the story (#2154).
      nen: [{ episode: 50, chapter: 92, value: 'unknown' }],
      relationships: yorknewCityRelationships.nobunaga,
      chronicle: [
        ...yorknewCityChronicles.nobunaga,
        ...greedIslandReturningChronicles.nobunaga,

        ...chimeraAntPhase3Chronicles.nobunaga,
        ...kakinChronicles.nobunaga,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'Con altri membri della Brigata insegue l’auto che porta via Uborghin. Civetta atterra sulla loro auto e la avvolge in un telo: gli altri riescono a uscire, lui, per il posto in cui è seduto, resta intrappolato.',
        en: 'With other Troupe members he chases the car taking Uvogin away. Owl lands on their car and wraps it in a cloth: the others get out, but he, because of where he sits, is trapped inside.',
      },
      // Trapped in chapter 77 and free again among the members who come for
      // Uvogin in chapter 78. Episode 45 tells both, so only a chapter reader
      // can stand between them: the trap is theirs.
      status: [
        { episode: 45, chapter: 77, value: 'captured', source: 'chapter' },
        { episode: 45, chapter: 78, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 45,
          chapter: 77,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
      ],
    },
    'phinks': {
      // He tails Gon and Killua unseen, chapter 90 and episode 49; chapter 90
      // calls it Zetsu. The synopsis of episode 49 names no Nen, so the
      // anime's row waits for Ripper Cyclotron, episode 96 (#2154).
      nen: [
        { episode: 49, chapter: 90, value: 'unknown', source: 'chapter' },
        { episode: 96, chapter: 225, value: 'unknown', source: 'episode' },
      ],
      // Ripper Cyclotron kills an Ant in chapter 226, episode 96 (#2146).
      ability: [{ episode: 96, chapter: 226, value: ['ripper-cyclotron'] }],
      relationships: yorknewCityRelationships.phinks,
      chronicle: [
        ...yorknewCityChronicles.phinks,
        ...greedIslandReturningChronicles.phinks,

        ...chimeraAntPhase3Chronicles.phinks,
        ...kakinChronicles.phinks,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'Con altri membri della Brigata, travestiti da mafiosi, raggiunge il posto dove le guardie del corpo tengono Uborghin. Uccidono Dalzorne e liberano il compagno.',
        en: 'With other Troupe members, disguised as Mafia men, he reaches the place where the bodyguards hold Uvogin. They kill Dalzollene and free his comrade.',
      },
      status: [{ episode: 45, chapter: 78, value: 'alive' }],
      affiliation: [
        {
          episode: 45,
          chapter: 78,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
        {
          episode: 59,
          chapter: 123,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; giocatore di Greed Island',
            en: 'Phantom Troupe; Greed Island player',
          },
        },
        {
          episode: 66,
          chapter: 149,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; cerca un esorcista di Nen per Chrollo',
            en: 'Phantom Troupe; searching for a Nen Exorcist for Chrollo',
          },
        },
      ],
    },
    'shalnark': {
      // Autopilot, chapter 227 and episode 96 (#2146).
      ability: [
        { episode: 53, chapter: 98, value: ['black-voice'] },
        { episode: 96, chapter: 227, value: ['black-voice', 'autopilot'] },
      ],
      nen: [
        { episode: 53, chapter: 98, value: 'unknown' },
        { episode: 54, chapter: 102, value: 'manipulator', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.shalnark,
      chronicle: [
        ...yorknewCityChronicles.shalnark,
        ...greedIslandReturningChronicles.shalnark,

        ...chimeraAntPhase3Chronicles.shalnark,
        ...kakinChronicles.shalnark,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'Mentre Uborghin beve birra, cerca la famiglia Nostrad sul sito degli Hunter, così che Uborghin possa scovare l’utilizzatore di catene.',
        en: 'While Uvogin drinks beer, he searches the Hunter website for the Nostrade family, so that Uvogin can track down the chain user.',
      },
      status: [
        { episode: 46, chapter: 79, value: 'alive' },
        { episode: 148, chapter: 357, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 46,
          chapter: 79,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
        {
          episode: 62,
          chapter: 134,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; giocatore di Greed Island',
            en: 'Phantom Troupe; Greed Island player',
          },
        },
        {
          episode: 66,
          chapter: 149,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; cerca un esorcista di Nen per Chrollo',
            en: 'Phantom Troupe; searching for a Nen Exorcist for Chrollo',
          },
        },
      ],
    },
    'light-nostrade': {
      relationships: yorknewCityRelationships['light-nostrade'],
      chronicle: [
        ...yorknewCityChronicles['light-nostrade'],
        ...greedIslandReturningChronicles['light-nostrade'],
      ],
      role: { it: 'Padre di Neon', en: 'Neon’s father' },
      log: {
        it: 'Le guardie del corpo scoprono da Squala che è lui ad averle assunte. Al telefono Kurapika gli dice che Dalzorne è probabilmente morto, e lui lo mette a capo delle guardie.',
        en: 'The bodyguards learn from Squala that he is the one who hired them. On the phone Kurapika tells him that Dalzollene is probably dead, and he puts Kurapika in charge of the bodyguards.',
      },
      status: [{ episode: 46, chapter: 79, value: 'alive' }],
      affiliation: [
        {
          episode: 46,
          chapter: 79,
          factions: ['nostrade-family'],
          value: { it: 'Famiglia Nostrad', en: 'Nostrade family' },
        },
      ],
    },
    'owl': {
      ability: [{ episode: 45, chapter: 77, value: ['fun-fun-cloth'] }],
      nen: [{ episode: 45, chapter: 77, value: 'unknown' }],
      relationships: yorknewCityRelationships.owl,
      chronicle: yorknewCityChronicles.owl,
      role: SHADOW_BEAST,
      log: {
        it: 'Atterra sull’auto dei membri della Brigata che inseguono Uborghin e la avvolge nel suo telo: tutti riescono a uscire tranne Nobunaga, che resta intrappolato. Poi arrivano le altre Bestie dell’Ombra.',
        en: 'He lands on the car of the Troupe members chasing Uvogin and wraps it in his cloth: all get out but Nobunaga, who is trapped inside. Then the other Shadow Beasts arrive.',
      },
      // Episode 45 shows the Troupe holding and torturing him; the manga
      // first shows him held at the hideout in chapter 84 (episode 47). An
      // anime reader meets him captured. A manga reader meets him free and,
      // from chapter 78, where the Shadow Beasts are reported all dead,
      // holds him presumed dead like Worm until chapter 84 (#902).
      status: [
        { episode: 45, chapter: 77, value: 'alive', source: 'chapter' },
        { episode: 45, chapter: 77, value: 'captured', source: 'episode' },
        { episode: 45, chapter: 78, value: 'presumed-dead', source: 'chapter' },
        { episode: 47, chapter: 84, value: 'captured', source: 'chapter' },
      ],
      affiliation: [
        {
          episode: 45,
          chapter: 77,
          factions: ['shadow-beasts'],
          value: SHADOW_BEASTS,
        },
      ],
    },
    'worm': {
      // He drags Uvogin's arm under the ground, chapter 76 and episode 44
      // (#2154). Whether the burrowing is an ability of its own is not told.
      nen: [{ episode: 44, chapter: 76, value: 'unknown' }],
      relationships: yorknewCityRelationships.worm,
      chronicle: yorknewCityChronicles.worm,
      role: SHADOW_BEAST,
      log: {
        it: 'Sbuca da sotto terra vicino alle guardie del corpo dei Nostrad e si presenta. Con altre tre Bestie dell’Ombra va ad affrontare Uborghin.',
        en: 'He comes up out of the ground near the Nostrade bodyguards and introduces himself. With three other Shadow Beasts he goes to take on Uvogin.',
      },
      status: [
        { episode: 43, chapter: 75, value: 'alive' },
        // Badly wounded by Uvogin's blast, he crawls out of the ground and
        // calls for help (chapter 76, episode 44). Episode 45 shows the
        // Shadow Beasts killed. Chapter 78 only reports them all dead, from a
        // caller, so a chapter reader holds him presumed dead until Light
        // counts nine bodies in chapter 89 (#902).
        { episode: 45, chapter: 78, value: 'deceased', source: 'episode' },
        { episode: 45, chapter: 78, value: 'presumed-dead', source: 'chapter' },
        { episode: 49, chapter: 89, value: 'deceased', source: 'chapter' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 75,
          factions: ['shadow-beasts'],
          value: SHADOW_BEASTS,
        },
      ],
    },
    'rabid-dog': {
      // Shalnark praises the Nen that let his teeth pierce Uvogin's skin,
      // chapter 76; episode 44 shows the same fight (#2154).
      nen: [{ episode: 44, chapter: 76, value: 'unknown' }],
      relationships: yorknewCityRelationships['rabid-dog'],
      chronicle: yorknewCityChronicles['rabid-dog'],
      role: SHADOW_BEAST,
      log: {
        it: 'Arriva con altre due Bestie dell’Ombra per affrontare Uborghin.',
        en: 'He arrives with two other Shadow Beasts to take on Uvogin.',
      },
      status: [
        { episode: 43, chapter: 75, value: 'alive' },
        // Uvogin spits a piece of Leech's skull through his head, chapter 76
        // and episode 44.
        { episode: 44, chapter: 76, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 75,
          factions: ['shadow-beasts'],
          value: SHADOW_BEASTS,
        },
      ],
    },
    'porcupine': {
      // Shalnark praises the Nen that let his hairs pierce Uvogin's skin,
      // chapter 76; episode 44 shows the same fight (#2154).
      nen: [{ episode: 44, chapter: 76, value: 'unknown' }],
      relationships: yorknewCityRelationships.porcupine,
      chronicle: yorknewCityChronicles.porcupine,
      role: SHADOW_BEAST,
      log: {
        it: 'I suoi peli trattengono il pugno di Uborghin e non lo lasciano andare. Uborghin se ne libera con un urlo.',
        en: 'His hairs catch Uvogin’s fist and hold it. Uvogin frees himself with a scream.',
      },
      // Chapter 76 kills him with Uvogin's scream; episode 44 only knocks him
      // out, "perhaps killing him", and episode 45 kills every Shadow Beast
      // but Owl. An anime reader sees his fate as unknown until then.
      status: [
        { episode: 44, chapter: 76, value: 'unknown', source: 'episode' },
        { episode: 44, chapter: 76, value: 'deceased', source: 'chapter' },
        { episode: 45, chapter: 78, value: 'deceased', source: 'episode' },
      ],
      affiliation: [
        {
          episode: 44,
          chapter: 76,
          factions: ['shadow-beasts'],
          value: SHADOW_BEASTS,
        },
      ],
    },
    'leech': {
      // He fills Uvogin's wound with his leeches, chapter 76 and episode 44
      // (#2154).
      nen: [{ episode: 44, chapter: 76, value: 'unknown' }],
      relationships: yorknewCityRelationships.leech,
      chronicle: yorknewCityChronicles.leech,
      role: SHADOW_BEAST,
      log: {
        it: 'Riempie di sanguisughe il corpo di Uborghin, paralizzato dal veleno. Uborghin gli affonda i denti nella testa.',
        en: 'He fills Uvogin’s body with leeches while Uvogin is paralyzed by poison. Uvogin bites into his head.',
      },
      status: [{ episode: 44, chapter: 76, value: 'deceased' }],
      affiliation: [
        {
          episode: 44,
          chapter: 76,
          factions: ['shadow-beasts'],
          value: SHADOW_BEASTS,
        },
      ],
    },
    'zepile': {
      // Gon tells him the vase he made is wrapped in his own Nen, though he
      // has never heard of it, chapter 87 and episode 48 (#2154).
      nen: [{ episode: 48, chapter: 87, value: 'unknown' }],
      relationships: yorknewCityRelationships.zepile,
      chronicle: [
        ...yorknewCityChronicles.zepile,
        ...greedIslandReturningChronicles.zepile,
      ],
      role: { it: 'Offerente rivale', en: 'Rival bidder' },
      log: {
        it: 'A un mercato di York Shin City il suo nome è sulle offerte che superano quelle di Gon e Killua, quattro volte più alte. Si aggiudica il vaso che volevano.',
        en: 'At a Yorknew City market his name is on the bids that beat Gon’s and Killua’s, four times higher. He wins the vase they wanted.',
      },
      status: [{ episode: 48, chapter: 86, value: 'alive' }],
      // He takes their items to sell them, chapter 87 and episode 48.
      affiliation: [
        {
          episode: 48,
          chapter: 87,
          value: {
            it: 'Vende gli oggetti di Gon e Killua',
            en: 'Selling Gon and Killua’s items',
          },
        },
        {
          episode: 66,
          chapter: 148,
          value: {
            it: 'Esame Hunter, escluso nella prima prova del 288º esame',
            en: 'Hunter Exam, failed the First Phase of the 288th exam',
          },
        },
      ],
    },
    'pakunoda': {
      ability: [{ episode: 56, chapter: 112, value: ['memory-bomb'] }],
      nen: [
        { episode: 50, chapter: 92, value: 'unknown' },
        { episode: 55, chapter: 105, value: 'specialist', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.pakunoda,
      chronicle: [
        ...yorknewCityChronicles.pakunoda,
        ...kakinChronicles.pakunoda,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'È un membro della Brigata Fantasma. Gon e Killua nascondono la propria presenza e pedinano Machi e Nobunaga per la città, pronti a rinunciare se vengono scoperti e a seguire la donna se i due si separano, ma i due li portano in una zona deserta. Lì si fermano e discutono se chi li segue abbia qualche legame con l’utilizzatore di catene che ha combattuto contro Uborghin. Quando Nobunaga riceve una telefonata di Phinks, all’improvviso guarda dritto verso il nascondiglio dei ragazzi. I ragazzi scappano. Phinks ferma Killua, e Pakunoda aspetta Gon all’uscita. Killua lancia dei sassi contro Phinks per distrarlo e tira un calcio, ma Phinks gli blocca le gambe. Killua si libera dalla presa, ma si ritrova Nobunaga alle spalle: anche i ragazzi erano pedinati, da Phinks e Pakunoda, fin dall’inizio. Machi raggiunge Pakunoda, e le due mettono Gon alle strette.',
        en: 'She is a member of the Phantom Troupe. Gon and Killua hide their presence and tail Machi and Nobunaga through the city, ready to give up if they are spotted and to follow the woman if the two split up, but the two lead them to a deserted area. There they stop and argue over whether the people following them have some connection with the chain user who fought Uvogin. When Nobunaga takes a call from Phinks, he suddenly looks straight at the boys’ hiding place. The boys run. Phinks stops Killua, and Pakunoda is waiting at Gon’s way out. Killua throws stones at Phinks as a decoy and kicks, but Phinks catches his legs. Killua twists free of his grip, only to find Nobunaga behind him: the boys were being tailed too, by Phinks and Pakunoda, all along. Machi joins Pakunoda, and the two corner Gon.',
      },
      status: [
        { episode: 49, chapter: 90, value: 'alive' },
        // Kurapika's chain kills her when she shares her memories with the
        // other members, chapter 119 and episode 58.
        { episode: 58, chapter: 119, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 49,
          chapter: 90,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
      ],
    },
    'zenji': {
      relationships: yorknewCityRelationships.zenji,
      chronicle: yorknewCityChronicles.zenji,
      role: { it: 'Rivale di Light Nostrad', en: 'Light Nostrade’s rival' },
      log: {
        it: 'Spiega agli assassini riuniti che il loro compito è uccidere la Brigata Fantasma. Deride Light Nostrad finché Kurapika non lo ferma.',
        en: 'He tells the gathered assassins that their job is to kill the Phantom Troupe. He mocks Light Nostrade until Kurapika stops him.',
      },
      status: [{ episode: 51, chapter: 95, value: 'alive' }],
      // The episodes call him a Mafia boss from 53, when he bids against
      // Kurapika for the Scarlet Eyes (chapter 101).
      affiliation: [
        { episode: 53, chapter: 101, value: { it: 'Mafia', en: 'Mafia' } },
      ],
    },
    'kortopi': {
      ability: [{ episode: 53, chapter: 100, value: ['gallery-fake'] }],
      nen: [
        { episode: 53, chapter: 100, value: 'unknown' },
        { episode: 54, chapter: 103, value: 'conjurer', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.kortopi,
      chronicle: [
        ...yorknewCityChronicles.kortopi,
        ...greedIslandReturningChronicles.kortopi,
        ...kakinChronicles.kortopi,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'All’asta sotterranea, che la Brigata manda avanti di nascosto, copia gli oggetti e sono le copie a essere vendute.',
        en: 'At the Underground Auction, which the Troupe runs from backstage, he copies the items, and the copies are what gets sold.',
      },
      status: [
        { episode: 53, chapter: 100, value: 'alive' },
        { episode: 148, chapter: 357, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 53,
          chapter: 100,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
        {
          episode: 62,
          chapter: 134,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; giocatore di Greed Island',
            en: 'Phantom Troupe; Greed Island player',
          },
        },
        {
          episode: 66,
          chapter: 149,
          source: 'episode',
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; cerca un esorcista di Nen per Chrollo',
            en: 'Phantom Troupe; searching for a Nen Exorcist for Chrollo',
          },
        },
      ],
    },
    'bonolenov': {
      // Battle Cantabile: Prologue, chapter 225, and Jupiter, chapter 227,
      // both in episode 96 (#2146).
      nen: [{ episode: 96, chapter: 225, value: 'unknown' }],
      ability: [
        {
          episode: 96,
          chapter: 225,
          value: ['battle-cantabile-prologue'],
          source: 'chapter',
        },
        {
          episode: 96,
          chapter: 227,
          value: ['battle-cantabile-prologue', 'battle-cantabile-jupiter'],
        },
        {
          ...at(405),
          value: [
            'battle-cantabile-prologue',
            'battle-cantabile-jupiter',
            'metamorphosen',
          ],
        },
      ],
      chronicle: [
        ...yorknewCityChronicles.bonolenov,
        ...chimeraAntPhase3Chronicles.bonolenov,
        ...kakinChronicles.bonolenov,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'Quando Quoll divide la Brigata in gruppi, lui finisce con Franklin e Hisoka.',
        en: 'When Chrollo splits the Troupe into groups, he is put with Franklin and Hisoka.',
      },
      status: [{ episode: 55, chapter: 108, value: 'alive' }],
      affiliation: [
        {
          episode: 55,
          chapter: 108,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
      ],
    },
    'eliza': {
      chronicle: yorknewCityChronicles.eliza,
      role: { it: 'Al seguito di Neon', en: 'Neon’s attendant' },
      log: {
        it: 'Pakunoda legge il suo nome nei ricordi di Squala poco prima che lui venga ucciso.',
        en: 'Pakunoda reads her name in Squala’s memories shortly before he is killed.',
      },
      status: [{ episode: 56, chapter: 112, value: 'alive' }],
      affiliation: [
        {
          episode: 56,
          chapter: 112,
          factions: ['nostrade-family'],
          value: {
            it: 'Famiglia Nostrad, assistente di Neon',
            en: 'Nostrade family, Neon’s attendant',
          },
        },
      ],
    },
    'chrollo': {
      ability: [
        {
          episode: 54,
          chapter: 97,
          source: 'chapter',
          value: ['skill-hunter', 'indoor-fish'],
        },
        {
          episode: 54,
          chapter: 99,
          source: 'chapter',
          value: ['skill-hunter', 'indoor-fish', 'fun-fun-cloth'],
        },
        {
          episode: 54,
          chapter: 104,
          value: [
            'skill-hunter',
            'indoor-fish',
            'fun-fun-cloth',
            'lovely-ghostwriter',
          ],
        },
        // Against Hisoka he uses Shalnark's Black Voice and shows The Sun
        // and Moon and Double Face, chapter 351, then Kortopi's Gallery
        // Fake, Order Stamp and Convert Hands, chapter 352 (#2097).
        {
          episode: 148,
          chapter: 351,
          source: 'chapter',
          value: [
            'skill-hunter',
            'indoor-fish',
            'fun-fun-cloth',
            'lovely-ghostwriter',
            'black-voice',
            'the-sun-and-moon',
            'double-face',
          ],
        },
        {
          episode: 148,
          chapter: 352,
          source: 'chapter',
          value: [
            'skill-hunter',
            'indoor-fish',
            'fun-fun-cloth',
            'lovely-ghostwriter',
            'black-voice',
            'the-sun-and-moon',
            'double-face',
            'gallery-fake',
            'order-stamp',
            'convert-hands',
          ],
        },
        {
          ...at(406),
          value: [
            'skill-hunter',
            'indoor-fish',
            'fun-fun-cloth',
            'lovely-ghostwriter',
            'black-voice',
            'the-sun-and-moon',
            'double-face',
            'gallery-fake',
            'order-stamp',
            'convert-hands',
            'love-dial-6700',
          ],
        },
      ],
      nen: [
        { episode: 54, chapter: 97, value: 'unknown' },
        { episode: 54, chapter: 98, value: 'specialist', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.chrollo,
      chronicle: [...yorknewCityChronicles.chrollo, ...kakinChronicles.chrollo],
      role: [
        {
          episode: 54,
          chapter: 71,
          value: {
            it: 'Capo della Brigata Fantasma',
            en: 'Leader of the Phantom Troupe',
          },
        },
        {
          episode: 148,
          chapter: 351,
          source: 'chapter',
          value: {
            it: 'Capo della Brigata Fantasma, Maestro di piano',
            en: 'Phantom Troupe leader, Floor Master',
          },
        },
      ],
      log: {
        it: 'La Brigata è una banda di ladri, e lui ne ha chiamato tutti i membri a York Shin City: non si riunivano al completo da più di tre anni. Quattro di loro camminano insieme verso la città, parlando degli anni passati e di Hisoka, uno dei membri più recenti. Quando sono arrivati tutti, Hisoka compreso, Quoll dà i suoi ordini: la Brigata ruberà tutto quello che c’è all’asta sotterranea. Uno dei membri gli chiede se ne è sicuro, perché così si metteranno contro tutta la mafia. Quoll gli chiede se ha paura, e lui risponde che non sta più nella pelle. Quoll dà loro il permesso di uccidere chiunque si metta in mezzo.',
        en: 'The Troupe is a band of thieves, and he has called all its members to Yorknew City: the whole Troupe has not met in more than three years. Four of them walk toward the city together, talking about the years apart and about Hisoka, one of the newer members. Once everyone has arrived, Hisoka included, Chrollo gives his orders: the Troupe will steal everything at the Underground Auction. One member asks whether he is sure, since it will make enemies of the whole Mafia. Chrollo asks if the man is afraid, and the man answers that he is thrilled. Chrollo gives them leave to kill anyone who gets in the way.',
      },
      status: [
        { episode: 54, chapter: 71, value: 'alive' },
        // Kurapika takes him in the blackout at the hotel and holds him in
        // chains, chapter 114 and episode 57.
        { episode: 57, chapter: 114, value: 'captured' },
        // Released at the exchange for Gon and Killua, chapter 118 and
        // episode 58.
        { episode: 58, chapter: 118, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 54,
          chapter: 71,
          factions: ['phantom-troupe'],
          value: { it: 'Brigata Fantasma, capo', en: 'Phantom Troupe, leader' },
        },
      ],
    },
    'shizuku': {
      ability: [{ episode: 43, chapter: 73, value: ['blinky'] }],
      nen: [
        { episode: 43, chapter: 73, value: 'unknown' },
        { episode: 45, chapter: 77, value: 'conjurer', source: 'chapter' },
      ],
      relationships: yorknewCityRelationships.shizuku,
      chronicle: [
        ...yorknewCityChronicles.shizuku,
        ...greedIslandReturningChronicles.shizuku,

        ...chimeraAntPhase3Chronicles.shizuku,
        ...kakinChronicles.shizuku,
      ],
      role: TROUPE_MEMBER,
      log: {
        it: 'Sfida Gon a braccio di ferro per il premio, un diamante, e perde dopo averlo costretto a impegnarsi davvero per vincere.',
        en: 'She challenges Gon at arm wrestling for the prize, a diamond, and loses after making him try for real to win.',
      },
      status: [{ episode: 42, chapter: 72, value: 'alive' }],
      affiliation: [
        {
          episode: 42,
          chapter: 72,
          factions: ['phantom-troupe'],
          value: TROUPE,
        },
        {
          episode: 62,
          chapter: 134,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; giocatore di Greed Island',
            en: 'Phantom Troupe; Greed Island player',
          },
        },
        {
          episode: 66,
          chapter: 149,
          factions: ['phantom-troupe'],
          value: {
            it: 'Brigata Fantasma; cerca un esorcista di Nen per Chrollo',
            en: 'Phantom Troupe; searching for a Nen Exorcist for Chrollo',
          },
        },
      ],
    },
  },
}

/** The places of the arc filed so far, all on the mainland. */
export const YORKNEW_CITY_PLACES: Record<
  string,
  PlaceDossier<HunterVocabulary>
> = {
  'yorknew-city': {
    form: 'city',
    region: 'mainland',
    arc: 'yorknew-city-arc',
    landmark: {
      it: 'La fontana di una piazza affollata',
      en: 'The fountain in a crowded square',
    },
    log: {
      it: 'Gon e Killua arrivano in città e, in un internet café, cercano sul sito degli Hunter il gioco della scheda di memoria di Ging: alcune copie saranno all’asta di York Shin City, con un’offerta minima di 8,9 miliardi di Jenny. Per raccogliere i soldi provano a comprare e rivendere su internet.',
      en: 'Gon and Killua arrive in the city and, in an internet café, look up the game on Ging’s memory card on the Hunter website: copies of it will be at the Yorknew auction, with a minimum bid of 8.9 billion Jenny. To raise the money they try buying and reselling online.',
    },
    filedHere: [
      'shizuku',
      'uvogin',
      'feitan',
      'franklin',
      'nobunaga',
      'phinks',
      'shalnark',
      'pakunoda',
      'kortopi',
      'chrollo',
      'bonolenov',
      'zepile',
    ],
  },
  'lingon-airport': {
    form: 'airport',
    region: 'mainland',
    arc: 'yorknew-city-arc',
    landmark: {
      it: 'La pista dove atterra il dirigibile',
      en: 'The runway where the airship lands',
    },
    log: {
      it: 'Il dirigibile della famiglia Nostrad atterra qui. Le guardie del corpo accompagnano Neon in auto fino all’albergo in città.',
      en: 'The Nostrade family’s airship lands here. The bodyguards drive Neon to her hotel in the city.',
    },
    filedHere: ['ivlenkov', 'linssen'],
    visits: [
      // Kurapika and Melody leave, ch 124. Episode 60 does not name the airport.
      {
        episode: 60,
        chapter: 124,
        source: 'chapter',
        value: {
          it: 'Kurapika e Melody ripartono in dirigibile. Leorio li saluta.',
          en: 'Kurapika and Melody leave by airship. Leorio sees them off.',
        },
      },
    ],
  },
  'cemetery-building': {
    form: 'building',
    region: 'mainland',
    arc: 'yorknew-city-arc',
    landmark: {
      it: 'Le due torri con la luce nel mezzo',
      en: 'The twin towers with the light between them',
    },
    log: {
      it: 'Qui si tiene l’asta sotterranea. Dalzorne manda tre guardie del corpo all’asta e ne mette due all’ingresso principale e due a quello posteriore.',
      en: 'The Underground Auction is held here. Dalzollene sends three bodyguards in to attend it and posts two at the front entrance and two at the back.',
    },
    filedHere: [],
  },
  'southernpiece-auction-house': {
    form: 'building',
    region: 'mainland',
    arc: 'yorknew-city-arc',
    landmark: {
      it: 'L’edificio di vetro della casa d’aste',
      en: 'The glass building of the auction house',
    },
    log: {
      it: 'Qui verrà messo all’asta il gioco della scheda di memoria di Ging. Per raccogliere i soldi, Gon usa la sua licenza Hunter.',
      en: 'The game on Ging’s memory card is to be auctioned here. To raise the money, Gon uses his Hunter license.',
    },
    filedHere: ['battera', 'tsezguerra', 'puhat', 'biscuit-krueger'],
    visits: [
      // The first copy sold, ch 121 and episode 59.
      {
        episode: 59,
        chapter: 121,
        value: {
          it: 'Battera compra la prima copia di Greed Island messa all’asta. Gon e Killua si offrono di giocare per lui.',
          en: 'Battera buys the first copy of Greed Island in the auction. Gon and Killua offer to play it for him.',
        },
      },
      // The last copy sold, ch 124 and episode 60.
      {
        episode: 60,
        chapter: 124,
        value: {
          it: 'Battera si aggiudica l’ultima copia di Greed Island. Ha vinto tutte e sette le copie messe all’asta.',
          en: 'Battera wins the last copy of Greed Island. He has now won all seven sold in the auction.',
        },
      },
      // Kite and the limb, ch 187. Episode 77 does not name the auction house.
      {
        episode: 77,
        chapter: 187,
        source: 'chapter',
        value: {
          it: 'La casa d’aste ha un enorme arto d’insetto. Kaito lo esamina con la sua squadra, Gon e Killua.',
          en: 'The auction house has a huge insect limb. Kite examines it with his team, Gon and Killua.',
        },
      },
    ],
  },
  'hotel-beitacle': {
    form: 'building',
    region: 'mainland',
    arc: 'yorknew-city-arc',
    landmark: {
      it: 'La cupola illuminata in cima all’albergo',
      en: 'The lit dome at the top of the hotel',
    },
    log: {
      it: 'Qui alloggiano Neon e le sue guardie del corpo. Membri della Brigata Fantasma, con Gon e Killua prigionieri, aspettano nell’atrio gli altri che sono andati dietro a Squala.',
      en: 'Neon and her bodyguards stay here. Phantom Troupe members, holding Gon and Killua, wait in its lobby for the others, who went after Squala.',
    },
    filedHere: [],
  },
}
