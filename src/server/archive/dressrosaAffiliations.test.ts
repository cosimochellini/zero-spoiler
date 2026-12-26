import { describe, expect, it } from 'vitest'

import type { LocalizedText } from '~/data/types'
import { FACTION_LABELS } from '~/i18n/dictionaries/one-piece/factions'
import { CORRECT, correctionIn, textsOf } from '~/test/affiliationLines'
import {
  FACTION_UNITS,
  type FactionUnit,
  readerOf,
} from '~/test/factionMembers'
import { recordIn, sidesOf } from '~/test/gates'
import { loadedSeries } from '~/test/series'

import { powerPage } from './power.server'
import { readerFor } from './reader.server'

/**
 * Every affiliation and role step, from the first to the last, of the
 * characters whose line or group #2016 dates, corrects or renames: the scene
 * in each medium and the line it tells, in Italian and English. Who is in
 * which group is pinned in `./onePieceFactions.test`.
 */

const { archive } = loadedSeries('one-piece')

/** Null in the medium that does not tell the step. */
type Stage = [
  episode: null | number,
  chapter: null | number,
  italian: string,
  english: string,
]
type Field = 'affiliation' | 'role'

const TIMELINES: [id: string, field: Field, stages: Stage[]][] = [
  [
    'monkey-d-luffy',
    'affiliation',
    [
      [
        1,
        1,
        'Capitano di una ciurma che non esiste ancora',
        'Captain of a crew that does not exist yet',
      ],
      [3, 6, 'Pirati di Cappello di Paglia', 'Straw Hat Pirates'],
      [
        772,
        820,
        'Pirati di Cappello di Paglia; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1080,
        1053,
        'Pirati di Cappello di Paglia; Imperatore; Alleanza ninja-pirati-visoni-samurai',
        'Straw Hat Pirates; Emperor; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Pirati di Cappello di Paglia; Imperatore',
        'Straw Hat Pirates; Emperor',
      ],
      [
        1086,
        1058,
        'Pirati di Cappello di Paglia; Imperatore; Grande Flotta di Cappello di Paglia, capitano supremo',
        'Straw Hat Pirates; Emperor; Straw Hat Grand Fleet, senior captain',
      ],
    ],
  ],
  [
    'donquixote-doflamingo',
    'affiliation',
    [
      [151, 233, 'Flotta dei Sette', 'Seven Warlords of the Sea'],
      [
        618,
        692,
        'Pirati di Donquijote, capitano; Flotta dei Sette',
        'Donquixote Pirates, captain; Seven Warlords',
      ],
      [
        632,
        702,
        'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa',
        'Donquixote Pirates, captain; Seven Warlords; king of Dressrosa',
      ],
      [
        654,
        723,
        'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa; un tempo Nobile Mondiale',
        'Donquixote Pirates, captain; Seven Warlords; king of Dressrosa; once a World Noble',
      ],
      [
        735,
        792,
        'Pirati di Donquijote, capitano; Flotta dei Sette; re di Dressrosa deposto, un tempo Nobile Mondiale',
        'Donquixote Pirates, captain; Seven Warlords; deposed king of Dressrosa, once a World Noble',
      ],
      [
        736,
        793,
        'Flotta dei Sette; un tempo capitano dei Pirati di Donquijote, re di Dressrosa e Nobile Mondiale, in arresto',
        'Seven Warlords; once captain of the Donquixote Pirates, king of Dressrosa and World Noble, under arrest',
      ],
      [
        746,
        801,
        'Ex membro della Flotta dei Sette; un tempo capitano dei Pirati di Donquijote, re di Dressrosa e Nobile Mondiale, in arresto',
        'Former Warlord; once captain of the Donquixote Pirates, king of Dressrosa and World Noble, under arrest',
      ],
    ],
  ],
  [
    'brownbeard',
    'role',
    [
      [
        584,
        661,
        'Capo dei centauri di Punk Hazard',
        'Boss of the Punk Hazard centaurs',
      ],
      [
        600,
        674,
        'Ex capo dei centauri di Punk Hazard',
        'Former boss of the Punk Hazard centaurs',
      ],
    ],
  ],
  [
    'brownbeard',
    'affiliation',
    [
      [
        584,
        661,
        'Punk Hazard, capo dei centauri',
        'Punk Hazard, boss of the centaurs',
      ],
      [
        589,
        664,
        'Laboratorio di Punk Hazard, capo dei centauri',
        'Punk Hazard laboratory, boss of the centaurs',
      ],
      [
        600,
        674,
        'Ex capo dei centauri di Punk Hazard, in rivolta contro Caesar',
        'Former boss of the Punk Hazard centaurs, turned on Caesar',
      ],
      [622, 696, 'In arresto per mano della Marina', 'Under Marine arrest'],
    ],
  ],
  [
    'monet',
    'affiliation',
    [
      [
        587,
        664,
        'Punk Hazard, assistente del laboratorio',
        'Punk Hazard, laboratory assistant',
      ],
      [
        599,
        673,
        'Agente di Do Flamingo al fianco di Caesar',
        'Doflamingo’s agent at Caesar’s side',
      ],
      [
        618,
        692,
        'Pirati di Donquijote, agente al fianco di Caesar',
        'Donquixote Pirates, agent at Caesar’s side',
      ],
    ],
  ],
  [
    'caesar-clown',
    'affiliation',
    [
      [
        588,
        663,
        'Punk Hazard, padrone del laboratorio',
        'Punk Hazard, master of the laboratory',
      ],
      [
        599,
        673,
        'Punk Hazard, padrone del laboratorio; al servizio di Do Flamingo',
        'Punk Hazard, master of the laboratory; Doflamingo’s employee',
      ],
      [623, 697, 'Ostaggio di Law', 'Law’s hostage'],
      [764, 813, 'Prigioniero di Capone Bege', 'Capone Bege’s prisoner'],
      [795, 834, 'Prigioniero di Big Mom', 'Big Mom’s prisoner'],
      [
        843,
        872,
        'Di nuovo libero, dopo la prigionia da Big Mom',
        'Free again, after his captivity under Big Mom',
      ],
      [null, 1078, 'NEO MADS, fondatore', 'NEO MADS, founder'],
    ],
  ],
  [
    'smiley',
    'affiliation',
    [
      [
        594,
        673,
        'Punk Hazard, animale di Caesar Clown',
        'Punk Hazard, Caesar Clown’s pet',
      ],
    ],
  ],
  [
    'kinemon',
    'affiliation',
    [
      [
        598,
        672,
        'Samurai di Wano, in cerca di suo figlio',
        'Samurai of Wano, in search of his son',
      ],
      [
        622,
        696,
        'Samurai di Wano, con suo figlio',
        'Samurai of Wano, with his son',
      ],
      [
        767,
        816,
        'Samurai di Wano al servizio della famiglia Kozuki',
        'Samurai of Wano, retainer of the Kozuki family',
      ],
      [
        772,
        820,
        'Samurai di Wano al servizio della famiglia Kozuki; Alleanza ninja-pirati-visoni-samurai',
        'Samurai of Wano, retainer of the Kozuki family; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        927,
        932,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Alleanza ninja-pirati-visoni-samurai',
        'Nine Red Scabbards, retainer of the Kozuki family; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki',
        'Nine Red Scabbards, retainer of the Kozuki family',
      ],
    ],
  ],
  [
    'vergo',
    'affiliation',
    [
      [
        599,
        673,
        'Marina, viceammiraglio della G-5, in segreto uomo di Do Flamingo',
        'Marines, vice admiral of G-5, secretly Doflamingo’s man',
      ],
      [
        606,
        680,
        'Uomo di Do Flamingo che si rivolta contro i suoi marine della G-5',
        'Doflamingo’s man, turned on his own G-5 Marines',
      ],
      [
        618,
        692,
        'Pirati di Donquijote, infiltrato nella Marina come viceammiraglio della G-5',
        'Donquixote Pirates, planted in the Marines as vice admiral of G-5',
      ],
    ],
  ],
  [
    'baby-5',
    'affiliation',
    [
      [
        618,
        692,
        'Pirati di Donquijote, assassina e domestica',
        'Donquixote Pirates, assassin and servant',
      ],
      [710, 771, 'Fidanzata di Sai', 'Sai’s fiancée'],
      [
        745,
        800,
        'Naviglio degli Otto Tesori, fidanzata di Sai; Grande Flotta di Cappello di Paglia',
        'Happo Navy, Sai’s fiancée; Straw Hat Grand Fleet',
      ],
      [
        null,
        881,
        'Naviglio degli Otto Tesori; famiglia Chinjao, moglie di Sai; Grande Flotta di Cappello di Paglia',
        'Happo Navy; Chinjao family, Sai’s wife; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'momonosuke',
    'affiliation',
    [
      [620, 694, 'Figlio di Kin’emon', 'Kin’emon’s son'],
      [
        768,
        817,
        'Kozuki Momonosuke, erede di Wano',
        'Kozuki Momonosuke, heir of Wano',
      ],
      [
        772,
        820,
        'Kozuki Momonosuke, erede di Wano; Alleanza ninja-pirati-visoni-samurai',
        'Kozuki Momonosuke, heir of Wano; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1078,
        1051,
        'Kozuki Momonosuke, shogun di Wano; Alleanza ninja-pirati-visoni-samurai',
        'Kozuki Momonosuke, shogun of Wano; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        1083,
        1056,
        'Kozuki Momonosuke, shogun di Wano',
        'Kozuki Momonosuke, shogun of Wano',
      ],
    ],
  ],
  ['kelly-funk', 'affiliation', [[633, 704, 'Fratelli Funk', 'Funk Brothers']]],
  ['bobby-funk', 'affiliation', [[633, 704, 'Fratelli Funk', 'Funk Brothers']]],
  [
    'dagama',
    'affiliation',
    [
      [null, 704, 'Regno di Prodence', 'Prodence Kingdom'],
      [633, 706, 'Regno di Prodence, stratega', 'Prodence Kingdom, tactician'],
    ],
  ],
  [
    'suleiman',
    'affiliation',
    [
      [633, 704, 'Gladiatore del colosseo', 'Colosseum gladiator'],
      [744, 799, 'Pirati Splendidi', 'Beautiful Pirates'],
      [
        745,
        800,
        'Pirati Splendidi; Grande Flotta di Cappello di Paglia',
        'Beautiful Pirates; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'abdullah',
    'affiliation',
    [
      [633, 704, 'Gladiatore del colosseo', 'Colosseum gladiator'],
      [
        744,
        799,
        'Alleanza della Palestra di Arti Marziali XXX',
        'XXX Gym Martial Arts Alliance',
      ],
      [
        745,
        800,
        'Alleanza della Palestra di Arti Marziali XXX; Grande Flotta di Cappello di Paglia',
        'XXX Gym Martial Arts Alliance; Straw Hat Grand Fleet',
      ],
      [
        null,
        888,
        'Pirati di Ideo; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates; Straw Hat Grand Fleet',
      ],
      [
        885,
        null,
        'Pirati di Ideo; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'jeet',
    'affiliation',
    [
      [633, 704, 'Gladiatore del colosseo', 'Colosseum gladiator'],
      [
        744,
        799,
        'Alleanza della Palestra di Arti Marziali XXX',
        'XXX Gym Martial Arts Alliance',
      ],
      [
        745,
        800,
        'Alleanza della Palestra di Arti Marziali XXX; Grande Flotta di Cappello di Paglia',
        'XXX Gym Martial Arts Alliance; Straw Hat Grand Fleet',
      ],
      [
        null,
        888,
        'Pirati di Ideo; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates; Straw Hat Grand Fleet',
      ],
      [
        885,
        null,
        'Pirati di Ideo; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'sai',
    'role',
    [
      [
        633,
        708,
        'Giovane della famiglia Chinjao',
        'Young man of the Chinjao family',
      ],
      [
        645,
        715,
        'Tredicesimo capo del Naviglio degli Otto Tesori',
        'Thirteenth leader of the Happo Navy',
      ],
    ],
  ],
  [
    'sai',
    'affiliation',
    [
      [
        633,
        708,
        'Famiglia Chinjao, Paese dei Fiori',
        'Chinjao family, Kano Country',
      ],
      [
        645,
        715,
        'Naviglio degli Otto Tesori, tredicesimo capo; famiglia Chinjao',
        'Happo Navy, thirteenth leader; Chinjao family',
      ],
      [
        745,
        800,
        'Naviglio degli Otto Tesori, tredicesimo capo; famiglia Chinjao; Grande Flotta di Cappello di Paglia',
        'Happo Navy, thirteenth leader; Chinjao family; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'don-chinjao',
    'affiliation',
    [
      [
        633,
        708,
        'Famiglia Chinjao, Paese dei Fiori',
        'Chinjao family, Kano Country',
      ],
      [
        645,
        715,
        'Famiglia Chinjao, capo; dodicesimo capo del Naviglio degli Otto Tesori, in pensione',
        'Chinjao family, head; retired twelfth leader of the Happo Navy',
      ],
    ],
  ],
  [
    'elizabello-ii',
    'affiliation',
    [[633, 708, 'Re di Prodence', 'King of Prodence']],
  ],
  [
    'boo',
    'role',
    [
      [
        633,
        708,
        'Gladiatore della famiglia Chinjao',
        'Chinjao family gladiator',
      ],
    ],
  ],
  [
    'boo',
    'affiliation',
    [
      [
        633,
        708,
        'Famiglia Chinjao, Paese dei Fiori',
        'Chinjao family, Kano Country',
      ],
      [
        645,
        715,
        'Naviglio degli Otto Tesori, vicecomandante; famiglia Chinjao',
        'Happo Navy, vice-leader; Chinjao family',
      ],
      [
        745,
        800,
        'Naviglio degli Otto Tesori, vicecomandante; famiglia Chinjao; Grande Flotta di Cappello di Paglia',
        'Happo Navy, vice-leader; Chinjao family; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'cavendish',
    'affiliation',
    [
      [634, 704, 'Pirati Splendidi, capitano', 'Beautiful Pirates, captain'],
      [
        745,
        800,
        'Pirati Splendidi, capitano; Grande Flotta di Cappello di Paglia',
        'Beautiful Pirates, captain; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'gambia',
    'role',
    [
      [
        634,
        705,
        'Ufficiale di stato maggiore dei Pirati Barto Club',
        'Barto Club staff officer',
      ],
    ],
  ],
  [
    'gambia',
    'affiliation',
    [
      [
        634,
        705,
        'Pirati Barto Club, ufficiale di stato maggiore',
        'Barto Club, staff officer',
      ],
      [
        745,
        800,
        'Pirati Barto Club, ufficiale di stato maggiore; Grande Flotta di Cappello di Paglia',
        'Barto Club, staff officer; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'rebecca',
    'role',
    [
      [634, 706, 'Gladiatrice del colosseo', 'Colosseum gladiator'],
      [740, 796, 'Principessa di Dressrosa', 'Princess of Dressrosa'],
      [742, 797, 'Figlia di Kyros', 'Kyros’ daughter'],
    ],
  ],
  [
    'rebecca',
    'affiliation',
    [
      [
        634,
        706,
        'Gladiatrice del colosseo di Dressrosa',
        'Colosseum gladiator of Dressrosa',
      ],
      [
        658,
        726,
        'Gladiatrice del colosseo; famiglia Riku, nipote del re deposto',
        'Colosseum gladiator; Riku family, granddaughter of the deposed king',
      ],
      [
        740,
        796,
        'Famiglia reale Riku, principessa',
        'Riku royal family, princess',
      ],
      [742, 797, 'Famiglia reale Riku', 'Riku royal family'],
    ],
  ],
  [
    'maynard',
    'affiliation',
    [
      [
        634,
        708,
        'Marina, viceammiraglio, sotto copertura nel colosseo',
        'Marines, vice admiral, undercover in the colosseum',
      ],
    ],
  ],
  [
    'bartolomeo',
    'affiliation',
    [
      [636, 706, 'Pirati Barto Club, capitano', 'Barto Club, captain'],
      [
        745,
        800,
        'Pirati Barto Club, capitano; Grande Flotta di Cappello di Paglia',
        'Barto Club, captain; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'dellinger',
    'affiliation',
    [
      [635, 711, 'Pirati di Donquijote', 'Donquixote Pirates'],
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Diamante',
        'Donquixote Pirates, Diamante Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'lao-g',
    'affiliation',
    [
      [635, 711, 'Pirati di Donquijote', 'Donquixote Pirates'],
      [
        664,
        732,
        'Pirati di Donquijote, ufficiale dell’Armata Diamante',
        'Donquixote Pirates, Diamante Army officer',
      ],
      [
        736,
        793,
        'Un tempo ufficiale dei Pirati di Donquijote, in arresto',
        'Once an officer of the Donquixote Pirates, under arrest',
      ],
    ],
  ],
  [
    'tank-lepanto',
    'affiliation',
    [
      [
        636,
        707,
        'Esercito di autodifesa di Dressrosa, comandante',
        'Dressrosa Self-Defence Army, military captain',
      ],
      [
        658,
        726,
        'Esercito di autodifesa di Dressrosa, comandante; fedele al re deposto',
        'Dressrosa Self-Defence Army, military captain; loyal to the deposed king',
      ],
      [
        740,
        796,
        'Esercito di autodifesa di Dressrosa, comandante; fedele a re Riku',
        'Dressrosa Self-Defence Army, military captain; loyal to King Riku',
      ],
    ],
  ],
  [
    'blue-gilly',
    'affiliation',
    [
      [636, 708, 'Combattente del colosseo', 'Colosseum fighter'],
      [
        690,
        755,
        'Combattente della Tribù dalle Gambe Lunghe',
        'Longleg Tribe fighter',
      ],
      [
        744,
        799,
        'Alleanza della Palestra di Arti Marziali XXX',
        'XXX Gym Martial Arts Alliance',
      ],
      [
        745,
        800,
        'Alleanza della Palestra di Arti Marziali XXX; Grande Flotta di Cappello di Paglia',
        'XXX Gym Martial Arts Alliance; Straw Hat Grand Fleet',
      ],
      [
        null,
        888,
        'Pirati di Ideo; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates; Straw Hat Grand Fleet',
      ],
      [
        885,
        null,
        'Pirati di Ideo; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'hack',
    'affiliation',
    [
      [636, 708, 'Gladiatore del colosseo', 'Colosseum gladiator'],
      [
        679,
        744,
        'Gladiatore del colosseo; Armata Rivoluzionaria',
        'Colosseum gladiator; Revolutionary Army',
      ],
    ],
  ],
  [
    'orlumbus',
    'affiliation',
    [
      [636, 712, 'Combattente del colosseo', 'Colosseum fighter'],
      [
        665,
        733,
        'Grande Flotta Yonta Maria, ammiraglio',
        'Yonta Maria Grand Fleet, admiral',
      ],
      [
        745,
        800,
        'Grande Flotta Yonta Maria, ammiraglio; Grande Flotta di Cappello di Paglia',
        'Yonta Maria Grand Fleet, admiral; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'hajrudin',
    'role',
    [
      [639, 714, 'Mercenario gigante', 'Giant mercenary'],
      [
        745,
        800,
        'Capitano di una nave della Grande Flotta di Cappello di Paglia',
        'Captain of a ship of the Straw Hat Grand Fleet',
      ],
      [
        null,
        896,
        'Capitano dei Nuovi Pirati Giganti Guerrieri',
        'Captain of the New Giant Warrior Pirates',
      ],
      [
        1159,
        null,
        'Capitano dei Nuovi Pirati Giganti Guerrieri',
        'Captain of the New Giant Warrior Pirates',
      ],
    ],
  ],
  [
    'ideo',
    'affiliation',
    [
      [
        744,
        799,
        'Alleanza della Palestra di Arti Marziali XXX',
        'XXX Gym Martial Arts Alliance',
      ],
      [
        745,
        800,
        'Alleanza della Palestra di Arti Marziali XXX; Grande Flotta di Cappello di Paglia',
        'XXX Gym Martial Arts Alliance; Straw Hat Grand Fleet',
      ],
      [
        null,
        888,
        'Pirati di Ideo, capitano; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates, captain; Straw Hat Grand Fleet',
      ],
      [
        885,
        null,
        'Pirati di Ideo, capitano; Grande Flotta di Cappello di Paglia',
        'Ideo Pirates, captain; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'wicca',
    'affiliation',
    [
      [
        640,
        null,
        'Tribù dei Tontatta, squadra dei ricognitori',
        'Tontatta tribe, scouting unit',
      ],
      [
        null,
        711,
        'Regno di Tontatta, squadra dei ricognitori',
        'Tontatta Kingdom, scouting unit',
      ],
      [
        641,
        null,
        'Regno di Tontatta, squadra dei ricognitori',
        'Tontatta Kingdom, scouting unit',
      ],
      [
        745,
        800,
        'Regno di Tontatta, squadra dei ricognitori; Grande Flotta di Cappello di Paglia',
        'Tontatta Kingdom, scouting unit; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'violet',
    'affiliation',
    [
      [640, 712, 'Pirati di Donquijote, Violet', 'Donquixote Pirates, Violet'],
      [
        660,
        728,
        'Famiglia reale Riku, principessa',
        'Riku royal family, princess',
      ],
      [
        740,
        796,
        'Famiglia reale Riku, principessa',
        'Riku royal family, princess',
      ],
      [
        742,
        797,
        'Famiglia reale Riku, principessa ereditaria',
        'Riku royal family, crown princess',
      ],
    ],
  ],
  ['leo', 'role', [[641, 711, 'Guerriero di Tontatta', 'Tontatta warrior']]],
  [
    'leo',
    'affiliation',
    [
      [641, 711, 'Regno di Tontatta, guerriero', 'Tontatta Kingdom, warrior'],
      [
        744,
        799,
        'Regno di Tontatta, capo del Corpo Tonta',
        'Tontatta Kingdom, Tonta Corps leader',
      ],
      [
        745,
        800,
        'Regno di Tontatta; Grande Flotta di Cappello di Paglia',
        'Tontatta Kingdom; Straw Hat Grand Fleet',
      ],
    ],
  ],
  [
    'bastille',
    'affiliation',
    [[647, 717, 'Marina, viceammiraglio', 'Marines, vice admiral']],
  ],
  [
    'scarlett',
    'affiliation',
    [
      [651, 742, 'Antica nobiltà di Dressrosa', 'Former nobility of Dressrosa'],
      [
        667,
        742,
        'Famiglia reale Riku, principessa',
        'Riku royal family, princess',
      ],
      [
        675,
        742,
        'Famiglia reale Riku, ex principessa; moglie di Kyros',
        'Riku royal family, former princess; Kyros’ wife',
      ],
    ],
  ],
  [
    'riku-doldo-iii',
    'affiliation',
    [
      [
        659,
        727,
        'Famiglia reale Riku; ex re di Dressrosa, deposto',
        'Riku royal family; former king of Dressrosa, deposed',
      ],
      [
        740,
        796,
        'Famiglia reale Riku; re di Dressrosa, restaurato',
        'Riku royal family; king of Dressrosa, restored',
      ],
    ],
  ],
  [
    'kyros',
    'affiliation',
    [
      [
        675,
        742,
        'Famiglia reale Riku, ex comandante dell’esercito; un tempo campione imbattuto del colosseo',
        'Riku royal family, former army commander; once the colosseum’s undefeated champion',
      ],
    ],
  ],
  [
    'kanjuro',
    'affiliation',
    [
      [
        691,
        755,
        'Samurai di Wano, compagno di Kin’emon',
        'Samurai of Wano, Kin’emon’s companion',
      ],
      [
        768,
        817,
        'Samurai di Wano al servizio della famiglia Kozuki',
        'Samurai of Wano, retainer of the Kozuki family',
      ],
      [
        772,
        820,
        'Samurai di Wano al servizio della famiglia Kozuki; Alleanza ninja-pirati-visoni-samurai',
        'Samurai of Wano, retainer of the Kozuki family; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        936,
        939,
        'Nove Foderi Rossi, al servizio della famiglia Kozuki; Alleanza ninja-pirati-visoni-samurai',
        'Nine Red Scabbards, retainer of the Kozuki family; Ninja-Pirate-Mink-Samurai Alliance',
      ],
      [
        977,
        974,
        'Famiglia Kurozumi, spia di Orochi, smascherato',
        'Kurozumi family, Orochi’s spy, exposed',
      ],
    ],
  ],
  [
    'kyuin',
    'affiliation',
    [
      [
        692,
        755,
        'Pirati di Donquijote, direttrice della fabbrica di Smile',
        'Donquixote Pirates, manager of the SMILE Factory',
      ],
      [
        736,
        793,
        'Un tempo direttrice della fabbrica di Smile per i Pirati di Donquijote',
        'Once manager of the SMILE Factory for the Donquixote Pirates',
      ],
    ],
  ],
  [
    'donquixote-homing',
    'affiliation',
    [
      [
        702,
        763,
        'Nobili Mondiali, Draghi Celesti (ha rinunciato al rango)',
        'World Nobles, Celestial Dragons (gave up his rank)',
      ],
    ],
  ],
  [
    'diez-barrels',
    'affiliation',
    [
      [
        704,
        null,
        'Pirati Barrels, capitano; ex ufficiale della Marina',
        'Barrels Pirates, captain; former Marine officer',
      ],
      [
        null,
        765,
        'Ciurma di Barrels, capitano; ex ufficiale della Marina',
        'Barrels’ crew, captain; former Marine officer',
      ],
      [
        null,
        767,
        'Pirati Barrels, capitano; ex ufficiale della Marina',
        'Barrels Pirates, captain; former Marine officer',
      ],
    ],
  ],
]

/**
 * The names #2016 corrects in the prose, and the line that hinted at whose son
 * Momonosuke is: whose texts, the phrase they must hold and the one that must
 * not come back.
 */
const CORRECTED = [
  ['sai', 'una banda del Paese dei Fiori', 'Regno di Kano'],
  ['don-chinjao', 'una banda del Paese dei Fiori', 'Regno di Kano'],
  ['boo', 'dal Paese dei Fiori', 'Kano, che'],
  ['boo', 'Due fratelli dal Paese dei Fiori', 'Due fratelli da Kano'],
  [
    'boo',
    'il re del Paese dei Fiori ha ordinato al Naviglio degli Otto Tesori',
    'Flotta Happo',
  ],
  ['boo', 'il cronista esalta il Naviglio degli Otto Tesori', 'Flotta Happo'],
  ['kelly-funk', 'Boo]] del Naviglio degli Otto Tesori', 'Flotta Happo'],
  ['bobby-funk', 'Boo]] del Naviglio degli Otto Tesori', 'Flotta Happo'],
  ['sai', 'gli affida il Naviglio degli Otto Tesori', 'Flotta Happo'],
  ['sai', 'Sai mette il Naviglio degli Otto Tesori al seguito', 'Flotta Happo'],
  ['don-chinjao', 'il comando del Naviglio degli Otto Tesori', 'Flotta Happo'],
  ['don-chinjao', 'Chinjao family, a gang from Kano Country', 'Kano Kingdom'],
  ['sai', 'Chinjao family, a gang from Kano Country', 'Kano Kingdom'],
  [
    'gambia',
    'È l’ufficiale di stato maggiore dei Pirati Barto Club',
    'del Barto Club',
  ],
  [
    'gambia',
    'Missionario, ufficiale di stato maggiore dei Pirati Barto Club',
    'del Barto Club',
  ],
  ['bartolomeo', 'I Pirati Barto Club scappano in fretta', 'Il Barto Club'],
  [
    'abdullah',
    'l’Alleanza della Palestra di Arti Marziali XXX',
    'palestra XXX',
  ],
  ['bartolomeo', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['cavendish', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['sai', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['ideo', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['hajrudin', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['orlumbus', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['leo', 'nella Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  [
    'cavendish',
    'la Grande Flotta di Cappello di Paglia si divide',
    'Megaflotta',
  ],
  ['bartolomeo', 'nasce la Grande Flotta di Cappello di Paglia', 'Megaflotta'],
  ['momonosuke', 'Figlio di Kin’emon', 'a sentir lui'],
  ['momonosuke', 'Kin’emon’s son', 'so he says'],
] as const

/** One phrase of each new group's summary, in Italian and in English. */
const SUMMARIES = [
  [
    'dressrosa-kingdom',
    'accanto a giocattoli animati',
    'beside toys that move',
  ],
  ['funk-brothers', 'uno basso e uno enorme', 'one short and one huge'],
  [
    'chinjao-family',
    'la testa ammaccata e due giovani',
    'a dented head and two young men',
  ],
  [
    'prodence-kingdom',
    'insieme a un suo gladiatore',
    'with a gladiator of his',
  ],
  [
    'beautiful-pirates',
    'Cavendish, detto il principe',
    'Cavendish, called the prince',
  ],
  ['barto-club', 'un marine sotto copertura', 'an undercover Marine'],
  [
    'happo-navy',
    'Il suo tredicesimo capo è sul ring',
    'Its thirteenth leader is in the ring',
  ],
  [
    'riku-family',
    'finché Do Flamingo non le ha tolto il trono',
    'until Doflamingo took its throne',
  ],
  [
    'yonta-maria-grand-fleet',
    'nell’ultimo blocco del colosseo',
    'in the colosseum’s last block',
  ],
  [
    'barrels-pirates',
    'un frutto del diavolo da vendere',
    'a Devil Fruit to sell',
  ],
  [
    'xxx-gym-alliance',
    'si alleano per seguire Rufy',
    'band together to follow Luffy',
  ],
  [
    'new-giant-warrior-pirates',
    'il nome di una vecchia ciurma',
    'an old crew’s name back to sea',
  ],
] as const

interface ToldLine {
  gate: number
  text: LocalizedText
}

/** The last bookmark of each medium. */
const END = { episode: 1180, chapter: 1172 }

/** The stages one medium tells, the last of those that share a gate. */
function told(stages: Stage[], unit: FactionUnit): ToldLine[] {
  const lines = new Map<number, LocalizedText>()

  for (const [episode, chapter, italian, english] of stages) {
    const gate = unit === 'episode' ? episode : chapter

    if (gate !== null) {
      lines.set(gate, { it: italian, en: english })
    }
  }

  return [...lines].map(([gate, text]) => ({ gate, text }))
}

const CASES = TIMELINES.flatMap(([id, field, stages]) =>
  FACTION_UNITS.flatMap((unit) =>
    told(stages, unit).map(({ gate, text }, index, all) => ({
      before: all.at(index - 1)?.text,
      field,
      first: index === 0,
      gate,
      id,
      text,
      unit,
      until: (all.at(index + 1)?.gate ?? END[unit] + 1) - 1,
    })),
  ),
)

describe('the affiliations and roles of the Dressrosa saga’s characters', () => {
  it.each(CASES)(
    'tell the $field of $id from $unit $gate to $until, not before',
    ({ before, field, first, gate, id, text, unit, until }) => {
      const record = recordIn(archive, id)
      const at = (count: number): unknown => {
        const reader = readerOf(archive, unit, count)
        if (field === 'affiliation') {
          return archive.latestOf(reader, record, field)
        }

        // A single role carries no date: it opens with the record.
        return reader.sees(record) ? archive.roleOf(reader, record) : undefined
      }

      expect(at(gate - 1)).toStrictEqual(first ? undefined : before)
      expect(at(gate)).toStrictEqual(text)
      expect(at(until)).toStrictEqual(text)
    },
  )

  it.each(CORRECTED)('call %s’s group “%s”', (id, said, gone) => {
    expect(correctionIn(textsOf(id), said, gone)).toStrictEqual(CORRECT)
  })

  // The capital alone was wrong here, so the case counts.
  it('write the Chinjao family as the other families', () => {
    expect(textsOf('boo')).toContain('The Chinjao family of Kano Country')
    expect(textsOf('boo')).not.toContain('Chinjao Family')
  })

  it.each(SUMMARIES)('say of %s “%s” and “%s”', (id, italian, english) => {
    const { summary } = recordIn(archive, id)

    expect(summary.it).toContain(italian)
    expect(summary.en).toContain(english)
  })

  // The dub's title of episode 745 wins over the manga's "Megaflotta".
  it.each(sidesOf({ chapter: 800, episode: 745 }, archive.series))(
    'name the fleet as the dub does, by $unit',
    ({ reached }) => {
      const dub = 'Grande Flotta di Cappello di Paglia'
      const seats = JSON.stringify(powerPage(readerFor(archive, reached, 'it')))

      expect(FACTION_LABELS.it['straw-hat-grand-fleet']).toBe(dub)
      expect(recordIn(archive, 'straw-hat-grand-fleet').name.it).toBe(dub)
      expect(seats).toContain('servire il suo capitano come Grande Flotta')
    },
  )
})
