import {
  allied,
  inAlliance,
  inFleet,
  onceMercenary,
  reopened,
} from '~/data/series/one-piece/steps'
import type { LocalizedText } from '~/data/types'

import type {
  OnePieceAffiliation,
  OnePieceFactions,
  OnePieceSaga,
} from './saga'
import { wanoChronicles } from './wano.chronicle'
import { wholeCakeChronicles } from './whole-cake.chronicle'
import { wholeCakeRelationships } from './whole-cake.relationships'

/**
 * The Whole Cake Island saga, episodes 747 to 889: an elephant that walks,
 * an island made of sweets, and a council of kings.
 */

const ZOU = { it: 'Zo', en: 'Zou' }

const TOTTO_LAND = { it: 'Tottoland', en: 'Totto Land' }

const GERMA_KINGDOM = {
  it: 'Regno di Germa, North Blue',
  en: 'Germa Kingdom, North Blue',
}

const GERMA_PRINCE = {
  it: 'Principe del Regno di Germa',
  en: 'Prince of the Germa Kingdom',
}

const SWEET_COMMANDER = {
  it: 'Pirati di Big Mom, generale dei dolci',
  en: 'Big Mom Pirates, Sweet Commander',
}

const SWEET_COMMANDER_ROLE = {
  it: 'Generale dei dolci di Big Mom',
  en: 'Big Mom’s Sweet Commander',
}

const MOKOMO = { it: 'Ducato di Mokomo', en: 'Mokomo Dukedom' }

const MOKOMO_MUSKETEERS = {
  it: 'Ducato di Mokomo, Moschettieri di Cane-tempesta',
  en: 'Mokomo Dukedom, Inuarashi Musketeers',
}

const RED_SCABBARDS = {
  it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki',
  en: 'Nine Red Scabbards, retainer of the Kozuki family',
}

const BIG_MOM_DAUGHTER = {
  it: 'Figlia di Big Mom',
  en: 'A daughter of Big Mom',
}

const MARY_GEOISE = { it: 'Mary Geoise', en: 'Mary Geoise' }

/** A line that closes on the family its owner is of. */
const ofFamily = (
  line: LocalizedText,
  family: 'Charlotte' | 'Vinsmoke',
): LocalizedText => ({
  it: `${line.it}; famiglia ${family}`,
  en: `${line.en}; ${family} family`,
})

/** The groups of Big Mom’s children who serve in her crew. */
const CHARLOTTE_CREW: OnePieceFactions = ['big-mom-pirates', 'charlotte-family']

/** The groups of Judge and the children who serve under him. */
const VINSMOKE_ARMY: OnePieceFactions = ['germa-66', 'vinsmoke-family']

const BIG_MOM_CREW = { it: 'Pirati di Big Mom', en: 'Big Mom Pirates' }

const BIG_MOM_HOMIE = {
  it: 'Pirati di Big Mom, homie di Big Mom',
  en: 'Big Mom Pirates, Big Mom’s homie',
}

const FIRE_TANK = { it: 'Pirati Firetank', en: 'Fire Tank Pirates' }

const MARINE_VICE_ADMIRAL = {
  it: 'Marina, viceammiraglio',
  en: 'Marines, vice admiral',
}

const BIG_MOM_RAISED = {
  it: 'Pirati di Big Mom, capitana; Imperatrice; a capo della famiglia Charlotte; un tempo tra i bambini della Casa delle Pecorelle',
  en: 'Big Mom Pirates, captain; Emperor; head of the Charlotte family; once among the children of the Sheep’s House',
}

const BIG_MOM_FALLEN = {
  it: 'Pirati di Big Mom, capitana; caduta a Wano; a capo della famiglia Charlotte; un tempo tra i bambini della Casa delle Pecorelle, poi dei Pirati Rocks',
  en: 'Big Mom Pirates, captain; fell at Wano; head of the Charlotte family; once among the children of the Sheep’s House, then of the Rocks Pirates',
}

const STREUSEN_ONCE_OF_ROCKS = {
  it: 'Pirati di Big Mom, capocuoco; un tempo dei Pirati Rocks',
  en: 'Big Mom Pirates, head chef; once of the Rocks Pirates',
}

const ZEUS_SERVES_NAMI = {
  it: 'Nuvola del tuono al servizio di Nami',
  en: 'Thundercloud serving Nami',
}

const ZEUS_ONCE_OF_BIG_MOM = {
  it: 'Al servizio di Nami; un tempo dei Pirati di Big Mom',
  en: 'Nami’s servant; once of the Big Mom Pirates',
}

const BUCKIN_ONCE_OF_ROCKS = {
  it: 'Madre di Edward Weeble, prigioniero; un tempo dei Pirati Rocks, sulla stessa nave di Barbabianca, e del MADS',
  en: 'Mother of the imprisoned Edward Weevil; once of the Rocks Pirates, on the same ship as Whitebeard, and of MADS',
}

interface DukeOfMokomo {
  /** The force that serves him, and how his line names it. */
  force: 'inuarashi-musketeers' | 'whale-forest-guardians'
  opens: { chapter: number; episode: number }
  title: LocalizedText
}

const ABOARD_BOTH_SHIPS = {
  it: 'un tempo sulle navi di Barbabianca e di Roger',
  en: 'once aboard Whitebeard’s and Roger’s ships',
}

const SCABBARDS: OnePieceFactions = ['nine-red-scabbards', 'kozuki-family']

/**
 * The dukes from the day the Scabbards are named: the flashback follows each
 * aboard with Oden, from ship to ship and back to Wano. The line has told both
 * ties, as past, since 772 / 820.
 */
function dukeAmongScabbards(
  country: OnePieceFactions,
  duke: LocalizedText,
): OnePieceAffiliation[] {
  const value = {
    it: `${RED_SCABBARDS.it}; ${duke.it}`,
    en: `${RED_SCABBARDS.en}; ${duke.en}`,
  }
  const factions: OnePieceFactions = [...SCABBARDS, ...country]

  const within: OnePieceAffiliation[] = [
    { episode: 936, chapter: 939, factions, value },
    {
      episode: 964,
      chapter: 964,
      factions: [...factions, 'whitebeard-pirates'],
      value,
    },
    {
      episode: 966,
      chapter: 966,
      factions: [...factions, 'roger-pirates'],
      value,
    },
    { episode: 968, chapter: 967, factions, value },
  ]

  return [
    ...within.map((step) => inAlliance(step, ABOARD_BOTH_SHIPS)),
    // He leaves the country to Carrot and stays in Wano to serve Momonosuke,
    // ch 1056 / ep 1083.
    {
      episode: 1083,
      chapter: 1056,
      factions: SCABBARDS,
      value: {
        it: `${RED_SCABBARDS.it}; a Wano con Momonosuke; ${ABOARD_BOTH_SHIPS.it}`,
        en: `${RED_SCABBARDS.en}; in Wano with Momonosuke; ${ABOARD_BOTH_SHIPS.en}`,
      },
    },
  ]
}

/**
 * The two dukes’ line, which differs by the title and the force alone: they
 * serve Momonosuke, sailed with Oden and hand the country over together.
 */
function dukeOfMokomo({
  force,
  opens,
  title,
}: DukeOfMokomo): OnePieceAffiliation[] {
  const country: OnePieceFactions = ['mokomo-dukedom', force]
  const duke = {
    it: `Ducato di Mokomo, ${title.it}`,
    en: `Mokomo Dukedom, ${title.en}`,
  }
  const retainer = {
    it: `${duke.it}; al servizio della famiglia Kozuki`,
    en: `${duke.en}; retainer of the Kozuki family`,
  }

  return [
    { ...opens, factions: country, value: duke },
    // He serves Momonosuke, the heir of the Kozuki (#2017).
    {
      episode: 768,
      chapter: 817,
      factions: ['kozuki-family', ...country],
      value: retainer,
    },
    // He tells of the two ships in chapter 820, episode 772 (#2017).
    inAlliance(
      {
        episode: 772,
        chapter: 820,
        factions: ['kozuki-family', ...country],
        formerFactions: ['whitebeard-pirates', 'roger-pirates'],
        value: retainer,
      },
      ABOARD_BOTH_SHIPS,
    ),
    ...dukeAmongScabbards(country, duke),
  ]
}

export const wholeCake: OnePieceSaga = {
  name: { it: 'Saga di Whole Cake Island', en: 'Whole Cake Island Saga' },
  entries: [
    {
      id: 'zou-arc',
      kind: 'arc',
      revealedAtEpisode: 751,
      revealedAtChapter: 802,
      name: { it: 'Zo', en: 'Zou' },
      summary: {
        it: 'Un elefante gigantesco che cammina sul mare da mille anni, con un’intera isola sulla schiena.',
        en: 'A colossal elephant that has walked the sea for a thousand years, with a whole island on its back.',
      },
      visual: { art: 'zou-arc', tint: 'green' },
    },
    {
      id: 'jack',
      kind: 'character',
      revealedAtEpisode: 757,
      revealedAtChapter: 809,
      name: { it: 'Jack', en: 'Jack' },
      summary: {
        it: 'Il mammut che guida l’assalto dei Pirati delle Cento Bestie a Zo, alla ricerca di un uomo solo.',
        en: 'The mammoth who leads the Beasts Pirates’ attack on Zou, looking for one single man.',
      },
      visual: { art: 'jack', tint: 'wine' },
    },
    {
      id: 'wanda',
      kind: 'character',
      revealedAtEpisode: 754,
      revealedAtChapter: 806,
      name: { it: 'Wanda', en: 'Wanda' },
      summary: {
        it: 'Una visone cane che ferma i Guardiani mentre attaccano Rufy, gli racconta come è stato distrutto il paese e gli offre un passaggio sulla sua cavalcatura.',
        en: 'A dog mink who stops the Guardians attacking Luffy, tells him how the country was ruined and offers him a ride on her mount.',
      },
      visual: { art: 'wanda', tint: 'red' },
    },
    {
      id: 'carrot',
      kind: 'character',
      revealedAtEpisode: 753,
      revealedAtChapter: 807,
      name: { it: 'Carrot', en: 'Carrot' },
      summary: {
        it: 'Una giovane visone coniglio con un guanto artigliato, che attacca un gruppo di pirati appena entrato nel Ducato di Mokomo.',
        en: 'A young rabbit mink with a clawed gauntlet, who attacks a group of pirates as they enter the Mokomo Dukedom.',
      },
      visual: { art: 'carrot', tint: 'orange' },
    },
    {
      id: 'inuarashi',
      kind: 'character',
      revealedAtEpisode: 758,
      revealedAtChapter: 808,
      name: { it: 'Cane-tempesta', en: 'Inuarashi' },
      // “Cane” is the Italian word for dog.
      shortNames: { drop: ['Cane'] },
      summary: {
        it: 'Il duca cane di Zo, che regna soltanto di giorno, a letto e fasciato dopo l’assalto, che non vuole sentirsi chiamare forte perché è stato sconfitto.',
        en: 'The dog duke of Zou, who rules only by day, bandaged in his sickbed after the raid, who will not be called strong because he was beaten.',
      },
      visual: { art: 'inuarashi', tint: 'ocher' },
    },
    {
      id: 'pedro',
      kind: 'character',
      revealedAtEpisode: 757,
      revealedAtChapter: 810,
      name: { it: 'Pedro', en: 'Pedro' },
      summary: {
        it: 'Un visone giaguaro dei Guardiani della foresta di Zo, che li richiama da Rufy quando Wanda glielo chiede.',
        en: 'A jaguar mink of the Guardians of Zou’s forest, who calls them off Luffy when Wanda asks him to.',
      },
      visual: { art: 'pedro', tint: 'green' },
    },
    {
      id: 'nekomamushi',
      kind: 'character',
      revealedAtEpisode: 761,
      revealedAtChapter: 813,
      name: { it: 'Gatto-vipera', en: 'Nekomamushi' },
      // “Gatto” is the Italian word for cat (the Black Cat Pirates).
      shortNames: { drop: ['Gatto'] },
      summary: {
        it: 'Il signore della notte di Zo, un enorme visone gatto che durante l’assalto afferra Jack per la proboscide e lo ribalta.',
        en: 'The night lord of Zou, an enormous cat mink who grabs Jack by the trunk during the raid and flips him over.',
      },
      visual: { art: 'nekomamushi', tint: 'yellow' },
    },
    {
      id: 'raizo',
      kind: 'character',
      revealedAtEpisode: 768,
      revealedAtChapter: 817,
      name: { it: 'Raizo', en: 'Raizo' },
      summary: {
        it: 'Il ninja di Wano nascosto in una grotta dentro l’Albero Balena, che in lacrime chiede perché i visoni che gli portano da mangiare sono tutti feriti.',
        en: 'The ninja from Wano hidden in a cave inside the Whale Tree, who asks in tears why the minks who bring him food are all hurt.',
      },
      visual: { art: 'raizo', tint: 'violet' },
    },
    {
      id: 'whole-cake-island-arc',
      kind: 'arc',
      revealedAtEpisode: 783,
      revealedAtChapter: 825,
      name: { it: 'Whole Cake Island', en: 'Whole Cake Island' },
      summary: {
        it: 'Un’isola fatta di dolci, con torte glassate lungo la riva e un castello a piani sopra una torta, dove regna un’Imperatrice.',
        en: 'An island built out of sweets, frosted cakes along its shore and a tiered cake with a castle on top, ruled by an Emperor.',
      },
      visual: { art: 'whole-cake-island-arc', tint: 'pink' },
    },
    {
      id: 'vinsmoke-reiju',
      kind: 'character',
      revealedAtEpisode: 784,
      revealedAtChapter: 826,
      name: { it: 'Vinsmoke Reiju', en: 'Vinsmoke Reiju' },
      summary: {
        it: 'Una donna dai capelli rosa in mantello, scesa da una nave del Germa 66, che con un calcio butta giù dalla nave il fratello Yonji perché si rifiuta di aiutare un moribondo.',
        en: 'A pink-haired woman in a cape, off a Germa 66 ship, who kicks her brother Yonji off his ship for refusing to help a dying man.',
      },
      visual: { art: 'vinsmoke-reiju', tint: 'pink' },
    },
    {
      id: 'vito',
      kind: 'character',
      revealedAtEpisode: 785,
      revealedAtChapter: 830,
      name: { it: 'Vito', en: 'Vito' },
      summary: {
        it: 'Un uomo della ciurma di Bege con piccoli occhiali tondi e una lunga lingua che gli pende dal sorriso, che porta due grossi revolver nelle fondine.',
        en: 'A man of Bege’s crew in small round sunglasses, a long tongue hanging out of his grin, who carries two big revolvers in his holsters.',
      },
      visual: { art: 'vito', tint: 'violet' },
    },
    {
      id: 'praline',
      kind: 'character',
      revealedAtEpisode: 790,
      revealedAtChapter: 830,
      name: { it: 'Praline', en: 'Praline' },
      summary: {
        it: 'Una sirena squalo martello, ventunesima figlia di Big Mom e moglie di Aladin, che tra lui e la madre sceglierebbe lui.',
        en: 'A hammerhead shark mermaid, Big Mom’s 21st daughter and Aladine’s wife, who would choose him over her mother.',
      },
      visual: { art: 'praline', tint: 'cyan' },
    },
    {
      id: 'charlotte-pudding',
      kind: 'character',
      revealedAtEpisode: 786,
      revealedAtChapter: 831,
      name: { it: 'Charlotte Pudding', en: 'Charlotte Pudding' },
      summary: {
        it: 'Una figlia di Big Mom promessa a Sanji in un matrimonio combinato, che ha un caffè su Cacao Island e toglie dai guai Rufy e Chopper dopo che se lo sono mangiato.',
        en: 'A daughter of Big Mom promised to Sanji in an arranged marriage, who owns a café on Cacao Island and gets Luffy and Chopper out of trouble after they eat it.',
      },
      visual: { art: 'charlotte-pudding', tint: 'flamingo' },
    },
    {
      id: 'charlotte-linlin',
      kind: 'character',
      revealedAtEpisode: 786,
      revealedAtChapter: 831,
      name: { it: 'Charlotte Linlin', en: 'Charlotte Linlin' },
      // Fish-Man Island cannot pay her the month’s sweets.
      shortNames: {
        add: [
          {
            episode: 570,
            chapter: 650,
            name: { it: 'Big Mom', en: 'Big Mom' },
          },
        ],
      },
      summary: {
        it: 'L’Imperatrice che regna su Tottoland, una donna alta come una casa che pretende dolci a ogni ora e travolge chi si mette in mezzo.',
        en: 'The Emperor who rules Totto Land, a woman the height of a house who demands sweets at all hours and flattens whoever stands in the way.',
      },
      visual: { art: 'charlotte-linlin', tint: 'magenta' },
    },
    {
      id: 'charlotte-perospero',
      kind: 'character',
      revealedAtEpisode: 795,
      revealedAtChapter: 834,
      name: { it: 'Charlotte Perospero', en: 'Charlotte Perospero' },
      summary: {
        it: 'Il primogenito di Big Mom, ministro delle caramelle, che lecca un bastone a spirale e costruisce con le caramelle.',
        en: 'Big Mom’s eldest son, minister of candy, who licks a spiral cane and builds things out of candy.',
      },
      visual: { art: 'charlotte-perospero', tint: 'pink' },
    },
    {
      id: 'charlotte-cracker',
      kind: 'character',
      revealedAtEpisode: 796,
      revealedAtChapter: 835,
      name: { it: 'Charlotte Cracker', en: 'Charlotte Cracker' },
      summary: {
        it: 'Il decimo figlio di Big Mom, ministro dei biscotti e uno dei suoi tre generali dei dolci, un uomo massiccio.',
        en: 'Big Mom’s tenth son, her minister of biscuits and one of her three Sweet Commanders, a hulking man.',
      },
      visual: { art: 'charlotte-cracker', tint: 'ocher' },
    },
    {
      id: 'charlotte-brulee',
      kind: 'character',
      revealedAtEpisode: 792,
      revealedAtChapter: 834,
      name: { it: 'Charlotte Brulee', en: 'Charlotte Brûlée' },
      summary: {
        it: 'Una figlia di Big Mom dal volto segnato, che si finge Rufy nella Foresta della Seduzione e promette che nessuno ne uscirà vivo.',
        en: 'A daughter of Big Mom with a scarred face, who poses as Luffy in the Seducing Woods and promises that nobody leaves it alive.',
      },
      visual: { art: 'charlotte-brulee', tint: 'lavender' },
    },
    {
      id: 'stussy',
      kind: 'character',
      revealedAtEpisode: 830,
      revealedAtChapter: 860,
      name: { it: 'Stussy', en: 'Stussy' },
      summary: {
        it: 'La regina dei quartieri del divertimento, invitata alle nozze tra i pezzi grossi della malavita, con un cappello da sole fiorito e una borsetta rosa.',
        en: 'The queen of the pleasure district, a guest at the wedding among the bosses of the underworld, in a sunhat with a flower and carrying a pink handbag.',
      },
      visual: { art: 'stussy', tint: 'lavender' },
    },
    {
      id: 'morgans',
      kind: 'character',
      revealedAtEpisode: 830,
      revealedAtChapter: 860,
      name: { it: 'Morgans', en: 'Morgans' },
      summary: {
        it: 'Il presidente del giornale che stampa le notizie di tutto il mondo, un uomo albatro che arriva alle nozze già eccitato per la grande notizia.',
        en: 'The president of the paper that prints the world’s news, an albatross of a man who comes to the wedding already excited about the big news.',
      },
      visual: { art: 'morgans', tint: 'yellow' },
    },
    {
      id: 'vinsmoke-judge',
      kind: 'character',
      revealedAtEpisode: 793,
      revealedAtChapter: 837,
      name: { it: 'Vinsmoke Judge', en: 'Vinsmoke Judge' },
      summary: {
        it: 'Il re del Regno di Germa, un paese senza terra che naviga, che accoglie con la lancia in mano il figlio tornato a casa dopo anni.',
        en: 'The king of the Germa Kingdom, a country with no land that sails, who meets the son come home after years with a spear in his hand.',
      },
      visual: { art: 'vinsmoke-judge', tint: 'ice' },
    },
    {
      id: 'vinsmoke-ichiji',
      kind: 'character',
      // Seen unnamed on Broc Coli Island at 787; Reiju says the brothers'
      // names at 799, and 800 (chapter 838) captions them as they come home.
      revealedAtEpisode: 800,
      revealedAtChapter: 839,
      name: { it: 'Vinsmoke Ichiji', en: 'Vinsmoke Ichiji' },
      summary: {
        it: 'Il primogenito dei Vinsmoke, che torna a casa con il fratello Niji dopo aver chiuso la guerra sull’isola di Broc Coli, e parla poco.',
        en: 'The eldest Vinsmoke son, who comes home with his brother Niji after ending the war on Broc Coli Island, and says little.',
      },
      visual: { art: 'vinsmoke-ichiji', tint: 'red' },
    },
    {
      id: 'vinsmoke-niji',
      kind: 'character',
      // Seen unnamed on Broc Coli Island at 787; Reiju says the brothers'
      // names at 799, and 800 (chapter 838) captions them as they come home.
      revealedAtEpisode: 800,
      revealedAtChapter: 839,
      name: { it: 'Vinsmoke Niji', en: 'Vinsmoke Niji' },
      summary: {
        it: 'Il secondogenito dei Vinsmoke, che a tavola deride il fratello Sanji e se la prende con la cuoca per un piatto che non vuole mangiare.',
        en: 'The second Vinsmoke son, who mocks his brother Sanji at table and turns on the cook over a dish he will not eat.',
      },
      visual: { art: 'vinsmoke-niji', tint: 'blue' },
    },
    {
      id: 'vinsmoke-yonji',
      kind: 'character',
      revealedAtEpisode: 784,
      revealedAtChapter: 826,
      name: { it: 'Vinsmoke Yonji', en: 'Vinsmoke Yonji' },
      summary: {
        it: 'Un uomo identico a Sanji, sopracciglia arricciate comprese, su una nave del Germa 66, che nega ai Cappello di Paglia un antidoto per Rufy e li sfida a prenderselo con la forza.',
        en: 'A man who looks just like Sanji, curled eyebrows and all, on a Germa 66 ship, who refuses the Straw Hats an antidote for Luffy and dares them to take it by force.',
      },
      visual: { art: 'vinsmoke-yonji', tint: 'green' },
    },
    {
      id: 'charlotte-katakuri',
      kind: 'character',
      revealedAtEpisode: 825,
      revealedAtChapter: 860,
      name: { it: 'Charlotte Katakuri', en: 'Charlotte Katakuri' },
      summary: {
        it: 'Uno dei generali dei dolci di Big Mom e suo secondo figlio, un uomo altissimo con una grande sciarpa che gli copre la bocca.',
        en: 'A Sweet Commander of Big Mom’s and her second son, a very tall man with a large scarf that covers his mouth.',
      },
      visual: { art: 'charlotte-katakuri', tint: 'wine' },
    },
    {
      id: 'vinsmoke-sora',
      kind: 'character',
      revealedAtEpisode: 819,
      revealedAtChapter: 852,
      name: { it: 'Vinsmoke Sora', en: 'Vinsmoke Sora' },
      summary: {
        it: 'La regina del Germa nel racconto della figlia, che si oppone al piano del marito sui figli e si indebolisce in un letto d’ospedale.',
        en: 'The queen of Germa in her daughter’s account, who fights her husband’s plan for their sons and grows weak in a hospital bed.',
      },
      visual: { art: 'vinsmoke-sora', tint: 'lavender' },
    },
    {
      id: 'charlotte-chiffon',
      kind: 'character',
      revealedAtEpisode: 795,
      revealedAtChapter: 834,
      name: { it: 'Charlotte Chiffon', en: 'Charlotte Chiffon' },
      summary: {
        it: 'Una figlia di Big Mom sposata al capo dei Firetank, con un figlio piccolo e un carattere che fa paura anche agli uomini del marito.',
        en: 'A daughter of Big Mom married to the captain of the Fire Tank Pirates, with a small son and a temper even her husband’s men are afraid of.',
      },
      visual: { art: 'charlotte-chiffon', tint: 'pink' },
    },
    {
      id: 'charlotte-smoothie',
      kind: 'character',
      revealedAtEpisode: 812,
      revealedAtChapter: 854,
      name: { it: 'Charlotte Smoothie', en: 'Charlotte Smoothie' },
      summary: {
        it: 'Un’altissima generale dei dolci di Tottoland, che strizza fino all’ultima goccia una donna che la implora di avere pietà.',
        en: 'A very tall Sweet Commander of Totto Land, who wrings dry a woman who begs her for mercy.',
      },
      visual: { art: 'charlotte-smoothie', tint: 'acid' },
    },
    {
      id: 'charlotte-oven',
      kind: 'character',
      revealedAtEpisode: 827,
      // Named as a guest at 861, but his title and his heat are 864. The
      // anime captions the title and shows the heat at 827.
      revealedAtChapter: 864,
      name: { it: 'Charlotte Oven', en: 'Charlotte Oven' },
      summary: {
        it: 'Il ministro della tostatura di Tottoland e il quarto figlio di Big Mom, che rende rovente tutto quello che tocca.',
        en: 'The minister of browning of Totto Land and Big Mom’s fourth son, who makes whatever he touches burning hot.',
      },
      visual: { art: 'charlotte-oven', tint: 'vermilion' },
    },
    {
      id: 'charlotte-daifuku',
      kind: 'character',
      revealedAtEpisode: 826,
      revealedAtChapter: 864,
      name: { it: 'Charlotte Daifuku', en: 'Charlotte Daifuku' },
      summary: {
        it: 'Il ministro dei fagiolini di Tottoland e il terzo figlio di Big Mom, dal cui corpo esce un genio gigantesco.',
        en: 'The minister of beans of Totto Land and Big Mom’s third son, out of whose body comes a giant genie.',
      },
      visual: { art: 'charlotte-daifuku', tint: 'teal' },
    },
    {
      id: 'charlotte-mont-dor',
      kind: 'character',
      revealedAtEpisode: 811,
      revealedAtChapter: 855,
      name: { it: 'Charlotte Mont d’Or', en: 'Charlotte Mont-d’Or' },
      summary: {
        it: 'Il ministro del formaggio di Tottoland, che si muove tra libri che gli volano attorno e spedisce Rufy dentro il mondo di un libro.',
        en: 'The minister of cheese of Totto Land, who moves among books flying around him and sends Luffy into the world of a book.',
      },
      visual: { art: 'charlotte-mont-dor', tint: 'sand' },
    },
    {
      id: 'streusen',
      kind: 'character',
      revealedAtEpisode: 830,
      revealedAtChapter: 867,
      name: { it: 'Streusen', en: 'Streusen' },
      summary: {
        it: 'Il capocuoco dei Pirati di Big Mom, un vecchietto con un enorme cappello piumato che guida i cuochi nella torta nuziale e canta mentre lavora.',
        en: 'The head chef of the Big Mom Pirates, a little old man in a huge feathered hat who leads the cooks on the wedding cake and sings while he works.',
      },
      visual: { art: 'streusen', tint: 'yellow' },
    },
    {
      id: 'carmel',
      kind: 'character',
      revealedAtEpisode: 836,
      revealedAtChapter: 866,
      name: { it: 'Carmel', en: 'Carmel' },
      summary: {
        it: 'Una suora che, in un ricordo lontano, accoglie a Erbaf i bambini che nessuno vuole e perdona alla piccola Linlin ogni danno.',
        en: 'A nun who, in a distant memory, takes in the children nobody wants on Elbaph and forgives little Linlin every harm she does.',
      },
      visual: { art: 'carmel', tint: 'ivory' },
    },
    {
      id: 'gerd',
      kind: 'character',
      revealedAtEpisode: 836,
      revealedAtChapter: 866,
      name: { it: 'Gerd', en: 'Gerd' },
      summary: {
        it: 'Una bambina gigante di Erbaf che, in un ricordo lontano, si fa rincorrere dalla piccola Linlin per il villaggio e le racconta del digiuno prima della festa.',
        en: 'A giant girl on Elbaph who, in a distant memory, is chased through the village by little Linlin and tells her about the fast before the festival.',
      },
      visual: { art: 'gerd', tint: 'flamingo' },
    },
    {
      id: 'jarul',
      kind: 'character',
      revealedAtEpisode: 836,
      revealedAtChapter: 866,
      name: { it: 'Jarl', en: 'Jarul' },
      summary: {
        it: 'Un gigante anziano con un elmo cornuto e una barba larga come una montagna, che in un ricordo lontano raduna gli orfani di Erbaf attorno a un banchetto di semla.',
        en: 'An ancient giant in a horned helmet with a beard as broad as a mountain, who in a distant memory gathers Elbaph’s orphans around a feast of semla.',
      },
      visual: { art: 'jarul', tint: 'sand' },
    },
    {
      id: 'donquixote-mjosgard',
      kind: 'character',
      revealedAtEpisode: 886,
      revealedAtChapter: 907,
      name: { it: 'Donquijote Myosgard', en: 'Donquixote Mjosgard' },
      summary: {
        it: 'Un Nobile Mondiale con il casco a bolla che a Mary Geoise tende la mano a una famiglia di uomini-pesce invece di alzare la pistola.',
        en: 'A World Noble in a bubble helmet who at Mary Geoise offers a hand to a family of fish-men instead of raising a gun.',
      },
      visual: { art: 'donquixote-mjosgard', tint: 'teal' },
    },
    {
      id: 'reverie',
      kind: 'arc',
      // Opens at 879 (chapter 903), where the royal ships sail to it, as its
      // drawing shows them. Episodes 777 and 778 already name it in their
      // titles, "To the Reverie!", and 878 in the story.
      revealedAtEpisode: 879,
      revealedAtChapter: 903,
      nameSaidAt: 777,
      name: { it: 'Reverie', en: 'Reverie' },
      summary: {
        it: 'Il consiglio che ogni quattro anni raduna a Mary Geoise i re dei paesi aderenti, che ci arrivano per mare.',
        en: 'The council that gathers the kings of the member countries at Mary Geoise every four years, who sail there from all over the world.',
      },
      visual: { art: 'reverie', tint: 'ivory' },
    },
    {
      id: 'belo-betty',
      kind: 'character',
      revealedAtEpisode: 880,
      revealedAtChapter: 905,
      name: { it: 'Belo Betty', en: 'Belo Betty' },
      summary: {
        it: 'La comandante dell’armata dell’Est dei rivoluzionari, che sventola una bandiera e con un grido tira fuori il coraggio dalla gente.',
        en: 'The commander of the Revolutionary Army’s eastern force, who waves a flag and pulls the courage out of people with a shout.',
      },
      visual: { art: 'belo-betty', tint: 'red' },
    },
    {
      id: 'morley',
      kind: 'character',
      revealedAtEpisode: 880,
      revealedAtChapter: 905,
      name: { it: 'Morley', en: 'Morley' },
      summary: {
        it: 'Al comando dell’armata dell’Ovest dei rivoluzionari, un gigante in bombetta e minigonna che esce da sottoterra e spinge il terreno come argilla.',
        en: 'Commander of the Revolutionary Army’s western force, a giant in a bowler hat and a miniskirt who rises out of the ground and pushes it around like clay.',
      },
      visual: { art: 'morley', tint: 'flamingo' },
    },
    {
      id: 'karasu',
      kind: 'character',
      revealedAtEpisode: 880,
      revealedAtChapter: 905,
      name: { it: 'Karasu', en: 'Karasu' },
      summary: {
        it: 'Il comandante dell’armata del Nord dei rivoluzionari, un uomo mascherato che prende forma da uno stormo di corvi su un tetto.',
        en: 'The commander of the Revolutionary Army’s northern force, a masked man who takes shape out of a flock of crows on a rooftop.',
      },
      visual: { art: 'karasu', tint: 'ivory' },
    },
    {
      id: 'lindbergh',
      kind: 'character',
      revealedAtEpisode: 880,
      revealedAtChapter: 905,
      name: { it: 'Lindbergh', en: 'Lindbergh' },
      summary: {
        it: 'Il comandante dell’armata del Sud dei rivoluzionari, un visone gatto con gli occhialoni che si porta dietro gli arnesi che ha inventato.',
        en: 'The commander of the Revolutionary Army’s southern force, a cat mink in goggles who carries around the gadgets he invented himself.',
      },
      visual: { art: 'lindbergh', tint: 'acid' },
    },
    {
      id: 'ryokugyu',
      kind: 'character',
      // Shown with his features hidden and captioned "Ryokugyu" at 882
      // (chapter 905). His real name, Aramaki, is printed in chapter 1053
      // but never said or captioned in the anime, so it is not used.
      revealedAtEpisode: 882,
      revealedAtChapter: 905,
      name: { it: 'Ryokugyu', en: 'Ryokugyu' },
      summary: {
        it: 'Un ammiraglio della Marina mandato a cacciare Fujitora da Mary Geoise, che invece gli fa compagnia mentre Fujitora mangia, e dice di non toccare cibo da tre anni.',
        en: 'A Marine admiral sent to drive Fujitora out of Mary Geoise, who sits with him instead while Fujitora eats, and says he himself has not eaten for three years.',
      },
      visual: { art: 'ryokugyu', tint: 'green' },
    },
    {
      id: 'sterry',
      kind: 'character',
      revealedAtEpisode: 883,
      revealedAtChapter: 906,
      name: { it: 'Stelly', en: 'Sterry' },
      summary: {
        it: 'Il giovane re del Regno di Goa e fratello adottivo di Sabo, che sulla strada per la Reverie pretende che un eroe della Marina lo riconosca come suo re.',
        en: 'The young king of the Goa Kingdom and Sabo’s adoptive brother, who on the way to the Reverie demands that a Marine hero recognise him as his king.',
      },
      visual: { art: 'sterry', tint: 'wine' },
    },
    {
      id: 'im',
      kind: 'character',
      // A hooded figure walks to a giant straw hat at 885, unnamed; the Empty
      // Throne is first shown, empty, at 886 (chapter 907). The figure sits on
      // it and the Five Elders kneel and call it Im at 889 (chapter 908).
      revealedAtEpisode: 889,
      revealedAtChapter: 908,
      name: { it: 'Im', en: 'Im' },
      summary: {
        it: 'Una figura seduta sul Trono Vuoto di Mary Geoise, davanti alla quale i Cinque Astri di Saggezza si inginocchiano e abbassano la voce.',
        en: 'A figure seated on the Empty Throne of Mary Geoise, before whom the Five Elders kneel down and lower their voices.',
      },
      visual: { art: 'im', tint: 'violet' },
    },
    {
      id: 'sheepshead',
      kind: 'character',
      revealedAtEpisode: 739,
      revealedAtChapter: 795,
      name: { it: 'Sheepshead', en: 'Sheepshead' },
      summary: {
        it: 'Un pirata con gli occhialoni in sella a una bestia simile a un coccodrillo, a caccia di un samurai su un’isola strana, con le mani che diventano corna ricurve di montone.',
        en: 'A goggled pirate on a crocodile-like mount, hunting a samurai across a strange island, whose hands turn into the curled horns of a ram.',
      },
      visual: { art: 'sheepshead', tint: 'ivory' },
    },
    {
      id: 'edward-weevil',
      kind: 'character',
      revealedAtEpisode: 751,
      revealedAtChapter: 802,
      name: { it: 'Edward Weeble', en: 'Edward Weevil' },
      summary: {
        it: 'Un membro della Flotta dei Sette che si dice figlio di Barbabianca, un pirata che ricorda il vecchio da giovane e che trasforma un litigio da nulla in una strage.',
        en: 'A Warlord who says he is Whitebeard’s own son, a pirate who recalls the old man in his youth, and whose petty quarrels turn into rampages.',
      },
      visual: { art: 'edward-weevil', tint: 'sand' },
    },
    {
      id: 'zou',
      kind: 'place',
      revealedAtEpisode: 752,
      revealedAtChapter: 803,
      name: { it: 'Zo', en: 'Zou' },
      summary: {
        it: 'Un paese sulla schiena di un elefante grande come una montagna, che cammina nella nebbia del Nuovo Mondo, abitato da mille anni da una tribù che odia gli umani.',
        en: 'A country on the back of a mountain-sized elephant that walks through the fog of the New World, home for a thousand years to a tribe that hates humans.',
      },
      visual: { art: 'zou', tint: 'ocher' },
    },
    {
      id: 'bakkin',
      kind: 'character',
      revealedAtEpisode: 752,
      revealedAtChapter: 802,
      name: { it: 'Miss Bakkin', en: 'Miss Buckin' },
      // Her full name. Chapter 1072 gives it as the woman Stussy is a clone of;
      // that she is Weevil’s mother is told at 1105/1073.
      shortNames: {
        add: [
          {
            episode: 1105,
            chapter: 1073,
            name: { it: 'Buckingham Stussy', en: 'Buckingham Stussy' },
          },
        ],
      },
      summary: {
        it: 'Una vecchietta minuscola con gli occhiali da sole e il cappello verde, madre di un membro della Flotta dei Sette, che dice di essere stata la donna amata da Barbabianca e pensa soprattutto ai soldi.',
        en: 'A tiny old woman in sunglasses and a green hat, mother of a Warlord, who says she was the woman Whitebeard loved and cares above all for money.',
      },
      visual: { art: 'bakkin', tint: 'acid' },
    },
    {
      id: 'zunesha',
      kind: 'character',
      revealedAtEpisode: 755,
      revealedAtChapter: 806,
      name: { it: 'Zunisha', en: 'Zunesha' },
      summary: {
        it: 'L’elefante millenario che porta Zo sulla schiena e due volte al giorno si fa la doccia, facendo piovere acqua e pesci sulla città.',
        en: 'The thousand-year-old elephant that carries Zou on its back and twice a day showers itself, raining water and fish on the city.',
      },
      visual: { art: 'zunesha', tint: 'azure' },
    },
    {
      id: 'shishilian',
      kind: 'character',
      revealedAtEpisode: 758,
      revealedAtChapter: 808,
      name: { it: 'Sicilian', en: 'Shishilian' },
      summary: {
        it: 'Un visone leone con il cappello piumato da moschettiere, di guardia al sanatorio del duca di Zo, che butta nel burrone chiunque parli di cose dolci.',
        en: 'A lion mink in a plumed musketeer’s hat, on guard at the duke’s sanatorium on Zou, who throws anyone who talks about sweet things into the ravine.',
      },
      visual: { art: 'shishilian', tint: 'red' },
    },
    {
      id: 'gotti',
      kind: 'character',
      revealedAtEpisode: 783,
      revealedAtChapter: 825,
      name: { it: 'Gotti', en: 'Gotti' },
      summary: {
        it: 'Un enorme pirata dei Firetank con una mitragliatrice a tre canne al posto del braccio destro, che si scaglia contro chi insulta un compagno e trema davanti a una donna sola.',
        en: 'A huge Fire Tank Pirate with a three-barrelled gun for a right arm, who flies at anyone who insults a crewmate and trembles before one woman alone.',
      },
      visual: { art: 'gotti', tint: 'green' },
    },
    {
      id: 'whole-cake-island',
      kind: 'place',
      revealedAtEpisode: 786,
      revealedAtChapter: 827,
      name: { it: 'Whole Cake Island', en: 'Whole Cake Island' },
      summary: {
        it: 'L’isola da cui Big Mom governa Tottoland, circondata dalle isole dei suoi ministri, dove si contano i tre giorni che mancano al Tea Party di un matrimonio.',
        en: 'The island Big Mom rules Totto Land from, ringed by the islands of her ministers, where the days are being counted down to a wedding Tea Party.',
      },
      visual: { art: 'whole-cake-island', tint: 'lavender' },
    },
    {
      id: 'cacao-island',
      kind: 'place',
      revealedAtEpisode: 786,
      revealedAtChapter: 827,
      name: { it: 'Cacao Island', en: 'Cacao Island' },
      summary: {
        it: 'Un’isola di Tottoland con una città di cioccolato fino ai tavoli, dove la legge vieta di mangiare le tegole.',
        en: 'An island of Totto Land whose town is chocolate down to the tables and where the law forbids eating the roof tiles.',
      },
      visual: { art: 'cacao-island', tint: 'wine' },
    },
    {
      id: 'randolph',
      kind: 'character',
      revealedAtEpisode: 792,
      revealedAtChapter: 832,
      name: { it: 'Randolph', en: 'Randolph' },
      summary: {
        it: 'Un coniglio con il mantello e il cappello piumato che attraversa la Foresta della Seduzione in sella a una gru e mena una lancia a doppia lama contro gli intrusi.',
        en: 'A rabbit in a cape and a feathered hat who rides a crane through the Seducing Woods and swings a double-bladed spear at intruders.',
      },
      visual: { art: 'randolph', tint: 'ivory' },
    },
    {
      id: 'pound',
      kind: 'character',
      revealedAtEpisode: 797,
      revealedAtChapter: 836,
      // "Pound" is in Zoro’s Hyakuhachi Pound Ho long before Lola’s father is met.
      commonWord: true,
      name: { it: 'Pound', en: 'Pound' },
      summary: {
        it: 'Un uomo sepolto fino al collo nella Foresta della Seduzione perché gli piace, che un tempo sposò l’Imperatrice di Tottoland e ora vuole soltanto rivedere le sue figlie.',
        en: 'A man buried up to his neck in the Seducing Woods because he likes it there, who was once married to the Emperor of Totto Land and wants only to see his daughters.',
      },
      visual: { art: 'pound', tint: 'yellow' },
    },
    {
      id: 'charlotte-opera',
      kind: 'character',
      revealedAtEpisode: 806,
      revealedAtChapter: 843,
      name: { it: 'Charlotte Opera', en: 'Charlotte Opera' },
      summary: {
        it: 'Un enorme ministro di Tottoland con la barba di panna, che chiude ogni frase con un «fa» e dà l’allarme alla capitale quando un fratello sconfitto piomba dal cielo.',
        en: 'A huge minister of Totto Land with a beard of cream, who ends every sentence with a “fa” and alerts the capital when a beaten brother falls out of the sky.',
      },
      visual: { art: 'charlotte-opera', tint: 'ivory' },
    },
    {
      id: 'zeus',
      kind: 'character',
      revealedAtEpisode: 806,
      revealedAtChapter: 843,
      name: { it: 'Zeus', en: 'Zeus' },
      summary: {
        it: 'Una nuvola temporalesca viva, con un volto, che serve Big Mom e trasforma la sua rabbia in una tempesta sul mare.',
        en: 'A living thundercloud with a face, who serves Big Mom and turns her anger into a storm over the sea.',
      },
      visual: { art: 'zeus', tint: 'azure' },
    },
    {
      id: 'prometheus',
      kind: 'character',
      revealedAtEpisode: 806,
      revealedAtChapter: 843,
      name: { it: 'Prometheus', en: 'Prometheus' },
      summary: {
        it: 'Un sole vivo, con un volto, che serve Big Mom e la aiuta a scatenare tempeste quando lei si infuria.',
        en: 'A living sun with a face, who serves Big Mom and helps her call up storms when she is angry.',
      },
      visual: { art: 'prometheus', tint: 'vermilion' },
    },
    {
      id: 'amande',
      kind: 'character',
      revealedAtEpisode: 809,
      revealedAtChapter: 845,
      name: { it: 'Amande', en: 'Amande' },
      summary: {
        it: 'Una donna altissima e pallida sotto un enorme cappello a tesa larga, uno dei nomi famosi che i principi del Germa riconoscono nell’esercito in marcia per vendicare un comandante caduto.',
        en: 'A very tall, pale woman under an enormous wide-brimmed hat, one of the famous names Germa’s princes pick out in the army marching to avenge a fallen commander.',
      },
      visual: { art: 'amande', tint: 'azure' },
    },
    {
      id: 'napoleon',
      kind: 'character',
      revealedAtEpisode: 816,
      revealedAtChapter: 853,
      name: { it: 'Napoleon', en: 'Napoleon' },
      summary: {
        it: 'Il bicorno rosa che Big Mom porta in testa, un cappello vivo con occhi e bocca.',
        en: 'The pink bicorne Big Mom wears on her head, a living hat with eyes and a mouth.',
      },
      visual: { art: 'napoleon', tint: 'flamingo' },
    },
    {
      id: 'lu-feld',
      kind: 'character',
      revealedAtEpisode: 830,
      revealedAtChapter: 860,
      name: { it: 'Du Feld', en: 'Lu Feld' },
      summary: {
        it: 'Il re degli strozzini della malavita, detto il Dio dell’abbondanza, che arriva al Tea Party di Big Mom in abito viola e pelliccia e comincia subito a scambiare insulti.',
        en: 'The Loan Shark King of the underworld, called the God of Fortune, who arrives at Big Mom’s Tea Party in a purple suit and a fur coat and starts trading insults at once.',
      },
      visual: { art: 'lu-feld', tint: 'violet' },
    },
    {
      id: 'charlotte-compote',
      kind: 'character',
      revealedAtEpisode: 831,
      revealedAtChapter: 861,
      name: { it: 'Charlotte Compote', en: 'Charlotte Compote' },
      summary: {
        it: 'La figlia maggiore di Big Mom e ministra della frutta di Tottoland, seduta al tea party delle nozze di una sorella in mezzo a fratelli e sorelle senza numero.',
        en: 'Big Mom’s eldest daughter and minister of fruit of Totto Land, seated at the tea party of a sister’s wedding among brothers and sisters beyond counting.',
      },
      visual: { art: 'charlotte-compote', tint: 'orange' },
    },
    {
      id: 'jorul',
      kind: 'character',
      revealedAtEpisode: 836,
      revealedAtChapter: 866,
      name: { it: 'Jorl', en: 'Jorul' },
      summary: {
        it: 'Un gigante antichissimo con una barba che scende fino a terra come una cascata, che in un ricordo lontano va al villaggio di Erbaf con un vecchio compagno a dividere la semla con gli orfani.',
        en: 'An ancient giant with a beard that pours to the ground like a waterfall, who in a distant memory comes down to Elbaph’s village with an old comrade to share semla with the orphans.',
      },
      visual: { art: 'jorul', tint: 'azure' },
    },
    {
      id: 'charlotte-nusstorte',
      kind: 'character',
      revealedAtEpisode: 855,
      revealedAtChapter: 882,
      name: { it: 'Charlotte Nusstorte', en: 'Charlotte Nusstorte' },
      summary: {
        it: 'Un figlio di Big Mom sconfitto dai Vinsmoke dopo aver guidato diecimila soldati all’assalto del Regno di Germa.',
        en: 'A son of Big Mom defeated by the Vinsmokes after leading ten thousand soldiers to invade the Germa Kingdom.',
      },
      visual: { art: 'charlotte-nusstorte', tint: 'violet' },
    },
    {
      id: 'charlotte-flampe',
      kind: 'character',
      // First seen at 865 (chapter 891), but filed where she fires her blowgun
      // at Luffy, 867 (chapter 892), the weapon her drawing shows.
      revealedAtEpisode: 867,
      revealedAtChapter: 892,
      name: { it: 'Charlotte Flambè', en: 'Charlotte Flampe' },
      summary: {
        it: 'Una giovane figlia di Big Mom a capo del fan club di Katakuri, che spia i suoi duelli di nascosto con i suoi seguaci per diventare la sua sorella preferita.',
        en: 'A young daughter of Big Mom at the head of Katakuri’s fan club, who spies on his duels from hiding with her followers, set on becoming his favourite sister.',
      },
      visual: { art: 'charlotte-flampe', tint: 'flamingo' },
    },
    {
      id: 'mary-geoise',
      kind: 'place',
      // 879, with the Reverie, the arc it belongs to.
      revealedAtEpisode: 879,
      revealedAtChapter: 903,
      // Where the Warlords are summoned at 151, long before the Reverie takes the story there.
      nameSaidAt: 151,
      name: { it: 'Mary Geoise', en: 'Mary Geoise' },
      summary: {
        it: 'La Terra Santa costruita in cima alla Red Line, la città dei Nobili Mondiali, dove i re del mondo si riuniscono per la Reverie.',
        en: 'The Holy Land built on top of the Red Line, the city of the World Nobles, where the kings of the world gather for the Reverie.',
      },
      visual: { art: 'mary-geoise', tint: 'red' },
    },
    {
      id: 'gion',
      kind: 'character',
      revealedAtEpisode: 887,
      revealedAtChapter: 907,
      name: { it: 'Gion', en: 'Gion' },
      summary: {
        it: 'Un viceammiraglio della Marina con il cappotto sulle spalle come un mantello, che al Red Port rimprovera un vecchio eroe perché ride mentre due Imperatori danno la caccia a suo nipote.',
        en: 'A Marine vice admiral with her coat worn over her shoulders like a cape, who at the Red Port scolds an old hero for laughing while two Emperors hunt his grandson.',
      },
      visual: { art: 'gion', tint: 'pink' },
    },
    {
      id: 'tokikake',
      kind: 'character',
      revealedAtEpisode: 887,
      revealedAtChapter: 907,
      name: { it: 'Tokikake', en: 'Tokikake' },
      summary: {
        it: 'Un viceammiraglio della Marina con il cappello di feltro e il cappotto a quadri, che al Red Port parla con Garp di due Imperatori che si alleano contro il nipote dello stesso Garp.',
        en: 'A Marine vice admiral in a fedora and a checked coat, who at the Red Port talks with Garp about two Emperors joining forces against Garp’s grandson.',
      },
      visual: { art: 'tokikake', tint: 'ocher' },
    },
  ],
  dossiers: {
    'jack': {
      relationships: wholeCakeRelationships.jack,
      chronicle: wholeCakeChronicles.jack,
      // Chapter 808 (p. 4), episode 757: Kaido's right-hand man, one of three.
      // The rank of All-Star is first told at chapter 921 (p. 13), episode 912.
      role: [
        {
          episode: 757,
          chapter: 809,
          value: {
            it: 'Braccio destro di Kaido',
            en: 'Kaido’s right-hand man',
          },
        },
        {
          episode: 912,
          chapter: 921,
          value: {
            it: 'All-Star dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates All-Star',
          },
        },
      ],
      log: {
        it: 'Lui e i suoi uomini sfondano il cancello del ducato dei visoni e pretendono la consegna di un ninja di Wano. I visoni rispondono che non lo conoscono. Jack abbatte gli edifici a colpi di proboscide e manda avanti i suoi soldati. Quando i visoni gli propongono di parlare con il duca, rifiuta e ordina un altro assalto.',
        en: 'He and his men break through the gate of the mink dukedom and demand that a ninja from Wano be handed over. The minks answer that they do not know him. Jack knocks buildings down with his trunk and sends his soldiers in. When the minks suggest that he talk to the duke, he refuses and orders another attack.',
      },
      status: [{ episode: 757, chapter: 809, value: 'alive' }],
      affiliation: [
        {
          episode: 757,
          chapter: 809,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, uno dei tre bracci destri di Kaido',
            en: 'Beasts Pirates, one of Kaido’s three right-hand men',
          },
        },
        {
          episode: 912,
          chapter: 921,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, All-Star',
            en: 'Beasts Pirates, All-Star',
          },
        },
      ],
      epithet: [
        // Chapter 808 (p. 4), a chapter before his record opens.
        {
          episode: 757,
          chapter: 809,
          value: { it: 'la Siccità', en: 'the Drought' },
        },
      ],
      devilFruit: [
        {
          episode: 759,
          value: ['elephant-elephant-fruit-ancient-model-mammoth'],
        },
      ],
      bounty: [{ episode: 759, value: 1_000_000_000 }],
    },
    'wanda': {
      relationships: wholeCakeRelationships.wanda,
      chronicle: wholeCakeChronicles.wanda,
      // Not a musketeer role: she is first shown as a musketeer at 758.
      role: { it: 'Visone di Zo', en: 'Mink of Zou' },
      log: {
        it: 'Indica agli sbarcati la strada per la Foresta del Fianco Destro e corre via in sella a Warney. Quando i Guardiani attaccano Rufy, che è entrato nella loro foresta, li ferma: il loro compito è cacciare gli invasori, e lei promette di portarlo fuori. Dice che il paese è stato distrutto, poi offre a Rufy un passaggio sulla sua cavalcatura.',
        en: 'She tells the new arrivals the way to the Rightflank Forest and rides off on Warney. When the Guardians attack Luffy for entering their forest, she stops them: their job is to throw invaders out, and she promises to take him away. She says that the country has been laid waste, then offers Luffy a ride on her mount.',
      },
      // Seen unnamed at 753, named at 754; she is first shown as one of the
      // duke's musketeers at 758.
      status: [{ episode: 754, chapter: 806, value: 'alive' }],
      affiliation: [
        // The country is named in ch 807 / ep 753.
        {
          episode: 754,
          chapter: 807,
          factions: ['mokomo-dukedom'],
          value: MOKOMO,
        },
        {
          episode: 758,
          chapter: 809,
          factions: ['mokomo-dukedom', 'inuarashi-musketeers'],
          value: MOKOMO_MUSKETEERS,
        },
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['mokomo-dukedom', 'inuarashi-musketeers'],
          value: MOKOMO_MUSKETEERS,
        }),
      ],
      origin: [{ episode: 754, chapter: 806, place: 'zou', value: ZOU }],
    },
    'carrot': {
      relationships: wholeCakeRelationships.carrot,
      chronicle: wholeCakeChronicles.carrot,
      // Not a musketeer role: the musketeers are first shown at 758.
      role: [
        {
          episode: 753,
          chapter: 807,
          value: { it: 'Visone di Zo', en: 'Mink of Zou' },
        },
        // Inuarashi and Nekomamushi hand her the dukedom in chapter 1056,
        // episode 1083.
        {
          episode: 1083,
          chapter: 1056,
          value: {
            it: 'Sovrana del Ducato di Mokomo',
            en: 'Ruler of the Mokomo Dukedom',
          },
        },
      ],
      log: {
        it: 'Ha orecchie lunghe e un guanto artigliato su una mano. Tiene d’occhio i pirati che attraversano il ducato in rovina, poi li attacca. Schiva la lama di Zoro e si scontra con la sua spada, finché una visone cane le dice di smettere: c’è un intruso nella Foresta della Balena.',
        en: 'She has long ears and a clawed gauntlet on one hand. She keeps an eye on the pirates crossing the ruined dukedom, then attacks them. She dodges Zoro’s blade and clashes with his sword, until a dog mink tells her to stop: there is an intruder in the Whale Forest.',
      },
      status: [
        { episode: 753, value: 'alive' },
        // Episode 796 adapts chapter 835: Brulee traps Carrot inside the
        // Mirro-World, where she is soon shackled with Chopper.
        { episode: 796, chapter: 835, value: 'captured' },
        // Episode 815 adapts chapter 849: Carrot and Chopper beat Brulee in
        // her own house and are free to roam the Mirro-World.
        { episode: 815, chapter: 849, value: 'alive' },
        // Big Mom's homies seize Carrot and Nami in Kaido's castle: chapter
        // 985, episode 993 (#1554, a hold inside a fight is `captured`).
        { episode: 993, chapter: 985, value: 'captured' },
        // They break free with electro and lightning: chapter 987, episode 996.
        { episode: 996, chapter: 987, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 753,
          chapter: 807,
          factions: ['mokomo-dukedom'],
          value: MOKOMO,
        },
        // Dated at 758, where the musketeers are first shown.
        {
          episode: 758,
          chapter: 809,
          factions: ['mokomo-dukedom', 'inuarashi-musketeers'],
          value: MOKOMO_MUSKETEERS,
        },
        inAlliance({
          episode: 772,
          chapter: 820,
          factions: ['mokomo-dukedom', 'inuarashi-musketeers'],
          value: MOKOMO_MUSKETEERS,
        }),
        // Appointed in ch 1056 / ep 1083.
        {
          episode: 1083,
          chapter: 1056,
          factions: ['mokomo-dukedom'],
          value: {
            it: 'Ducato di Mokomo, sovrana; un tempo dei Moschettieri di Cane-tempesta',
            en: 'Mokomo Dukedom, ruler; once of the Inuarashi Musketeers',
          },
        },
      ],
      origin: [{ episode: 753, chapter: 807, place: 'zou', value: ZOU }],
    },
    'inuarashi': {
      relationships: wholeCakeRelationships.inuarashi,
      chronicle: wholeCakeChronicles.inuarashi,
      role: [
        {
          episode: 758,
          chapter: 808,
          value: {
            it: 'Sovrano del giorno di Mokomo',
            en: 'Ruler of the day of Mokomo',
          },
        },
        // He hands the dukedom to Carrot in chapter 1056, episode 1083.
        {
          episode: 1083,
          chapter: 1056,
          value: {
            it: 'Ex sovrano del giorno di Mokomo',
            en: 'Former ruler of the day of Mokomo',
          },
        },
      ],
      log: {
        it: 'È il sovrano del giorno del Ducato di Mokomo, e la notte spetta a un altro sovrano. Si è svegliato dal coma dopo l’assalto e riceve i Cappello di Paglia a letto, fasciato e avvolto in una veste, per ringraziarli di aver salvato il suo paese. Wanda lo chiama il guerriero più forte del paese, e quando Rufy gli dice che sembra fortissimo lui risponde che chi è stato sconfitto non merita quella parola.',
        en: 'He is the ruler of the day of the Mokomo Dukedom, and another ruler holds the night. He woke from a coma after the raid and receives the Straw Hats in his sickbed, bandaged and wrapped in a robe, to thank them for saving his country. Wanda calls him the strongest warrior in the country, and when Luffy says he looks very strong he answers that a man who was beaten has no right to the word.',
      },
      status: [{ episode: 758, chapter: 808, value: 'alive' }],
      affiliation: dukeOfMokomo({
        force: 'inuarashi-musketeers',
        opens: { episode: 758, chapter: 808 },
        title: {
          it: 'sovrano del giorno, con i Moschettieri di Cane-tempesta',
          en: 'ruler of the day, with the Inuarashi Musketeers',
        },
      }),
      origin: [{ episode: 758, chapter: 808, place: 'zou', value: ZOU }],
    },
    'pedro': {
      relationships: wholeCakeRelationships.pedro,
      chronicle: wholeCakeChronicles.pedro,
      role: [
        {
          episode: 757,
          chapter: 810,
          value: {
            it: 'Uno dei Guardiani di Zo',
            en: 'One of Zou’s Guardians',
          },
        },
        // His box tells his rank in chapter 814; episode 765 says it.
        {
          episode: 765,
          chapter: 814,
          value: {
            it: 'Capitano dei Guardiani',
            en: 'Captain of the Guardians',
          },
        },
      ],
      log: {
        it: 'I Guardiani, che hanno il compito di cacciare gli intrusi dalla foresta, circondano Rufy. Quando arriva Wanda e gli chiede di richiamarli, lui dà l’ordine di ritirarsi. Rufy non si era accorto di essere circondato.',
        en: 'The Guardians, whose job is to throw intruders out of the forest, surround Luffy there. When Wanda arrives and asks him to call them back, he gives the order to retreat. Luffy had not noticed that he was surrounded.',
      },
      status: [
        { episode: 757, value: 'alive' },
        // He blows himself up at 849 (chapter 877), but he has faked his
        // death with an explosion before. Episode 850 adapts chapter 878,
        // where Nami says he gave his life.
        { episode: 850, chapter: 878, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 757,
          chapter: 810,
          factions: ['mokomo-dukedom', 'whale-forest-guardians'],
          value: {
            it: 'Ducato di Mokomo, Guardiani',
            en: 'Mokomo Dukedom, Guardians',
          },
        },
        {
          episode: 765,
          chapter: 814,
          factions: ['mokomo-dukedom', 'whale-forest-guardians'],
          value: {
            it: 'Ducato di Mokomo, capitano dei Guardiani',
            en: 'Mokomo Dukedom, Guardians captain',
          },
        },
        inAlliance({
          episode: 772,
          chapter: 820,
          factions: ['mokomo-dukedom', 'whale-forest-guardians'],
          value: {
            it: 'Ducato di Mokomo, capitano dei Guardiani',
            en: 'Mokomo Dukedom, Guardians captain',
          },
        }),
        // Tamago meets him again and names the old crew.
        inAlliance(
          {
            episode: 816,
            chapter: 849,
            factions: ['mokomo-dukedom', 'whale-forest-guardians'],
            value: {
              it: 'Ducato di Mokomo, capitano dei Guardiani',
              en: 'Mokomo Dukedom, Guardians captain',
            },
          },
          {
            it: 'un tempo capitano dei Pirati Nox',
            en: 'once captain of the Nox Pirates',
          },
        ),
      ],
      origin: [{ episode: 757, chapter: 810, place: 'zou', value: ZOU }],
      bounty: [{ episode: 816, value: 382_000_000 }],
    },
    'nekomamushi': {
      relationships: wholeCakeRelationships.nekomamushi,
      chronicle: wholeCakeChronicles.nekomamushi,
      role: [
        {
          episode: 761,
          chapter: 813,
          value: {
            it: 'Sovrano della notte di Mokomo',
            en: 'Ruler of the night of Mokomo',
          },
        },
        // He hands the dukedom to Carrot in chapter 1056, episode 1083.
        {
          episode: 1083,
          chapter: 1056,
          value: {
            it: 'Ex sovrano della notte di Mokomo',
            en: 'Former ruler of the night of Mokomo',
          },
        },
      ],
      log: {
        it: 'A Zo il comando si divide in due: lui governa dalle sei di sera alle sei di mattina, il duca cane nelle altre dodici ore. I due non si sopportano. Durante l’assalto di Jack guida i Guardiani della foresta e prende il posto del duca quando arriva la sera. Dopo il gas lo mettono in croce e lo torturano, e lui continua a dire di non sapere niente.',
        en: 'On Zou command is split in two: he rules from six in the evening to six in the morning, and the dog duke for the other twelve hours. The two cannot stand each other. During Jack’s raid he leads the Guardians of the forest and takes over from the duke when evening comes. After the gas he is put on a cross and tortured, and he goes on saying that he knows nothing.',
      },
      status: [{ episode: 761, value: 'alive' }],
      affiliation: dukeOfMokomo({
        force: 'whale-forest-guardians',
        opens: { episode: 761, chapter: 813 },
        title: {
          it: 'sovrano della notte, alla guida dei Guardiani',
          en: 'ruler of the night, leading the Guardians',
        },
      }),
      origin: [{ episode: 761, chapter: 813, place: 'zou', value: ZOU }],
    },
    'raizo': {
      relationships: wholeCakeRelationships.raizo,
      chronicle: wholeCakeChronicles.raizo,
      role: { it: 'Ninja del Paese di Wano', en: 'Ninja of Wano Country' },
      log: {
        it: 'I visoni hanno lasciato distruggere la propria città piuttosto che dire dove fosse, e lui era in una grotta dentro l’Albero Balena, dietro una porta nascosta nella coda. Viene da Wano. Legato e in lacrime, chiede perché i visoni che gli portano da mangiare sono tutti feriti. La ciurma se lo immaginava tutto diverso.',
        en: 'The minks let their own city be wrecked rather than say where he was, and he was in a cave inside the Whale Tree, behind a hidden door in its tail. He comes from Wano. Restrained and in tears, he asks why the minks who bring him food are all hurt. The crew had pictured him quite differently.',
      },
      status: [
        // No `captured` step for the chains: an enemy holds a captive, and
        // the minks chain him to protect him (#1554).
        { episode: 768, chapter: 817, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 768,
          chapter: 817,
          factions: ['kozuki-family'],
          value: {
            it: 'Ninja di Wano al servizio della famiglia Kozuki, nascosto a Zo',
            en: 'Ninja of Wano, retainer of the Kozuki family, in hiding on Zou',
          },
        },
        ...allied(
          {
            episode: 772,
            chapter: 820,
            factions: ['kozuki-family'],
            value: {
              it: 'Ninja di Wano al servizio della famiglia Kozuki',
              en: 'Ninja of Wano, retainer of the Kozuki family',
            },
          },
          {
            episode: 930,
            chapter: 935,
            factions: ['nine-red-scabbards', 'kozuki-family'],
            value: RED_SCABBARDS,
          },
        ),
      ],
      origin: [
        { episode: 768, value: { it: 'Paese di Wano', en: 'Wano Country' } },
      ],
      epithet: [
        {
          episode: 768,
          value: { it: 'Raizo della Nebbia', en: 'Raizo of the Mist' },
        },
      ],
      devilFruit: [
        { episode: 1004, chapter: 992, value: ['scroll-scroll-fruit'] },
      ],
    },
    'vinsmoke-reiju': {
      relationships: wholeCakeRelationships['vinsmoke-reiju'],
      chronicle: wholeCakeChronicles['vinsmoke-reiju'],
      role: {
        it: 'Figlia della famiglia Vinsmoke',
        en: 'Daughter of the Vinsmoke family',
      },
      log: {
        it: 'È su una nave del Germa 66 al confine delle acque di Big Mom, e i soldati a bordo la chiamano lady Reiju. Quando il fratello minore Yonji nega ai Cappello di Paglia un antidoto per Rufy, avvelenato dalla pelle di un pesce, lei lo butta giù dalla nave con un calcio e gli dice di smetterla di fare il tirchio. Poi salta sulla Sunny e chiede scusa per lui.',
        en: 'She is on a Germa 66 ship at the edge of Big Mom’s waters, and the soldiers on board call her Lady Reiju. When her younger brother Yonji refuses the Straw Hats an antidote for Luffy, poisoned by the skin of a fish, she kicks him off the ship and tells him to stop being so stingy. Then she jumps down onto the Sunny and apologises for him.',
      },
      // Named at 784 ("Oh, Reiju-sama!" as she leaps), but the poison, the
      // "Poison Pink" caption and Germa as a kingdom of the North Blue are 785.
      // Chapter 826 tells both episodes.
      status: [
        { episode: 784, value: 'alive' },
        // Shot at 815 / ch 849, she is Pudding's prisoner, tied to a chair, at
        // 817 / ch 850; she wakes free in the infirmary at 819 / ch 852.
        { episode: 817, chapter: 850, value: 'captured' },
        { episode: 819, chapter: 852, value: 'alive' },
        // Ch 864 / ep 834: bound to the table in Perospero's candy (#1554);
        // ch 865 / ep 835: Sanji breaks it.
        { episode: 834, chapter: 864, value: 'captured' },
        { episode: 835, chapter: 865, value: 'alive' },
        // Ch 871 / ep 842: held in Galette's bonds on the roof (#1554); the
        // alliance flies off as the chateau falls in ch 872, told in ep 843.
        { episode: 842, chapter: 871, value: 'captured' },
        { episode: 843, chapter: 872, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 784,
          chapter: 826,
          factions: VINSMOKE_ARMY,
          value: ofFamily({ it: 'Germa 66', en: 'Germa 66' }, 'Vinsmoke'),
        },
        {
          episode: 785,
          chapter: 826,
          factions: VINSMOKE_ARMY,
          value: ofFamily(
            { it: 'Germa 66, Poison Pink', en: 'Germa 66, Poison Pink' },
            'Vinsmoke',
          ),
        },
      ],
      origin: [{ episode: 785, chapter: 826, value: GERMA_KINGDOM }],
      epithet: [
        {
          episode: 785,
          chapter: 826,
          value: { it: 'Poison Pink', en: 'Poison Pink' },
        },
      ],
    },
    'vito': {
      relationships: wholeCakeRelationships.vito,
      role: { it: 'Pirata dei Firetank', en: 'Fire Tank Pirates crewman' },
      log: {
        it: 'Fa parte della ciurma di Capone Bege e accende il sigaro al capo senza che glielo chieda. Ha una lingua lunghissima che gli pende dalla bocca e mette a disagio chi gli parla. Sulla nave segue Sanji ovunque per parlargli di un fumetto del giornale in cui il Germa 66 combatte l’eroe, e lui tifa per i cattivi. Quando Sanji gli dice che con loro non ha niente a che fare e lo caccia, Gotti punta l’arma su Sanji e Vito cerca di calmarlo.',
        en: 'He belongs to Capone Bege’s crew and lights the boss’s cigar without being asked. He has a very long tongue that hangs out of his mouth and puts people off. On the ship he follows Sanji everywhere to talk about a comic strip in the paper where the Germa 66 fight the hero, and he is on the villains’ side. When Sanji says he has nothing to do with them and throws him out, Gotti aims his gun at Sanji, and Vito tries to calm him down.',
      },
      status: [{ episode: 785, value: 'alive' }],
      affiliation: [
        {
          episode: 785,
          chapter: 830,
          factions: ['fire-tank-pirates'],
          value: FIRE_TANK,
        },
      ],
    },
    'praline': {
      relationships: wholeCakeRelationships.praline,
      role: BIG_MOM_DAUGHTER,
      log: {
        it: 'È la ventunesima figlia di Big Mom, una sirena squalo martello sposata con Aladin dei Pirati del Sole. Sorprende i pirati a parlare di lei e chiede se lo stanno facendo alle sue spalle. Se la madre si arrabbia, dice ad Aladin, lei sceglierà lui e partirà con lui. Ma avverte che chi ha voluto lasciare la ciurma della madre è morto, tutti quanti.',
        en: 'She is Big Mom’s 21st daughter, a hammerhead shark mermaid married to Aladine of the Sun Pirates. She catches the pirates talking about her and asks whether they are doing it behind her back. If her mother gets angry, she tells Aladine, she will choose him and leave with him. But she warns that everyone who wished to leave her mother’s crew is dead.',
      },
      status: [{ episode: 790, chapter: 830, value: 'alive' }],
      affiliation: [
        {
          episode: 790,
          chapter: 830,
          factions: ['sun-pirates', 'charlotte-family'],
          value: {
            it: 'Pirati del Sole, moglie di Aladin; figlia di Big Mom, famiglia Charlotte',
            en: 'Sun Pirates, Aladine’s wife; Big Mom’s daughter, Charlotte family',
          },
        },
      ],
      // No `origin` line: the story never says where she was born.
    },
    'charlotte-pudding': {
      relationships: wholeCakeRelationships['charlotte-pudding'],
      chronicle: wholeCakeChronicles['charlotte-pudding'],
      role: BIG_MOM_DAUGHTER,
      log: {
        it: 'È la trentacinquesima figlia della famiglia Charlotte, e la madre l’ha promessa in sposa a Sanji. Ha un caffè a Cacao Island, il Caramel, e il cioccolato che ci si mangia è una miscela inventata da lei. Quando Rufy e Chopper si mangiano il locale intero, dice alla polizia di averli assunti lei per smontarlo, mette loro in bocca marmellata, biscotti e cioccolato e prima di lasciarli andare offre a tutti una tazza di tè.',
        en: 'She is the 35th daughter of the Charlotte Family, and her mother has promised her in marriage to Sanji. She owns Café Caramel on Cacao Island, and its chocolate is a blend she came up with herself. When Luffy and Chopper eat the whole place, she tells the police she hired them to take it down, puts jam, biscuit and chocolate in their mouths, and offers everyone a cup of tea before they go.',
      },
      status: [
        { episode: 786, value: 'alive' },
        // Episode 1093 adapts chapter 1064: Pudding is shown in a cell on the
        // Blackbeard Pirates' ship, abducted by Kuzan and Van Augur.
        { episode: 1093, chapter: 1064, value: 'captured' },
      ],
      affiliation: [
        {
          episode: 786,
          chapter: 831,
          factions: CHARLOTTE_CREW,
          value: ofFamily(BIG_MOM_CREW, 'Charlotte'),
        },
      ],
      origin: [{ episode: 786, value: TOTTO_LAND }],
      devilFruit: [{ episode: 818, chapter: 851, value: ['memo-memo-fruit'] }],
    },
    'charlotte-linlin': {
      relationships: wholeCakeRelationships['charlotte-linlin'],
      chronicle: [
        ...wholeCakeChronicles['charlotte-linlin'],
        ...wanoChronicles['charlotte-linlin'],
      ],
      role: [
        {
          episode: 786,
          chapter: 831,
          value: {
            it: 'Imperatrice di Tottoland',
            en: 'Emperor of Totto Land',
          },
        },
        // The new Emperors replace her in chapter 1053, episode 1080.
        {
          episode: 1080,
          chapter: 1053,
          value: { it: 'Ex Imperatrice', en: 'Former Emperor' },
        },
      ],
      log: {
        it: 'Regna su un arcipelago di isole di zucchero e su una famiglia sterminata di figli, e a tre giorni dal Tea Party vuole sapere a che punto è la torta nuziale. I suoi sottoposti le procurano gli ingredienti uccidendo chi li custodisce.',
        en: 'She rules an archipelago of sugar islands and an enormous family of children, and three days before the Tea Party she wants to know how the wedding cake is coming along. Her subordinates get her the ingredients by killing whoever guards them.',
      },
      status: [
        { episode: 786, value: 'alive' },
        // Episode 947 adapts chapter 947: asleep, she is bound in seastone
        // chains, drugged and shipped to Onigashima by Queen.
        { episode: 947, chapter: 947, value: 'captured' },
        // Episode 952 adapts chapter 951: Kaido has her chains removed.
        { episode: 952, chapter: 951, value: 'alive' },
        // Ch 1050 / ep 1077: fate unresolved after the magma chamber eruption.
        { episode: 1077, chapter: 1050, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 786,
          chapter: 831,
          factions: [...CHARLOTTE_CREW, 'emperors'],
          value: {
            it: 'Pirati di Big Mom, capitana; Imperatrice; a capo della famiglia Charlotte',
            en: 'Big Mom Pirates, captain; Emperor; head of the Charlotte family',
          },
        },
        // The flashback brings her to the house as a child, and closes on the day
        // everyone in it is gone, ch 867 / ep 837.
        {
          episode: 836,
          chapter: 866,
          factions: [...CHARLOTTE_CREW, 'emperors', 'sheeps-house'],
          value: BIG_MOM_RAISED,
        },
        {
          episode: 837,
          chapter: 867,
          factions: [...CHARLOTTE_CREW, 'emperors'],
          value: BIG_MOM_RAISED,
        },
        // Sengoku counts her in the old crew; its tie is over (#2017).
        {
          episode: 958,
          chapter: 957,
          factions: [...CHARLOTTE_CREW, 'emperors'],
          formerFactions: ['rocks-pirates'],
          value: {
            it: `${BIG_MOM_RAISED.it}, poi dei Pirati Rocks`,
            en: `${BIG_MOM_RAISED.en}, then of the Rocks Pirates`,
          },
        },
        // The new Emperors are named in ch 1053 / ep 1080, as her role.
        {
          episode: 1080,
          chapter: 1053,
          factions: CHARLOTTE_CREW,
          value: BIG_MOM_FALLEN,
        },
        // The crew counts her by chapter 1156 and ends in chapter 1165.
        ...reopened(BIG_MOM_FALLEN, {
          group: 'rocks-pirates',
          chapters: [1156, 1165],
          kept: CHARLOTTE_CREW,
        }),
      ],
      origin: [{ episode: 786, value: TOTTO_LAND }],
      epithet: [{ episode: 786, value: { it: 'Big Mom', en: 'Big Mom' } }],
      devilFruit: [{ episode: 796, value: ['soul-soul-fruit'] }],
      bounty: [
        { episode: 838, chapter: 868, value: 500_000_000 },
        { episode: 958, value: 4_388_000_000 },
      ],
    },
    'charlotte-perospero': {
      relationships: wholeCakeRelationships['charlotte-perospero'],
      chronicle: wholeCakeChronicles['charlotte-perospero'],
      role: { it: 'Ministro delle caramelle', en: 'Minister of candy' },
      log: {
        it: 'È il figlio più grande della famiglia e si comporta come tale, con il cilindro in testa e un grosso bastone di caramella che lecca spesso. Governa l’isola delle caramelle e trasforma in caramella quello che vuole: con le caramelle ha costruito un laboratorio intero.',
        en: 'He is the eldest child of the house and behaves like it, a top hat on his head and a big candy cane he often licks. He governs the candy island and turns what he likes into candy: he has built an entire laboratory with it.',
      },
      status: [{ episode: 795, chapter: 834, value: 'alive' }],
      affiliation: [
        {
          episode: 795,
          chapter: 834,
          factions: CHARLOTTE_CREW,
          value: ofFamily(
            {
              it: 'Pirati di Big Mom, ministro delle caramelle',
              en: 'Big Mom Pirates, minister of candy',
            },
            'Charlotte',
          ),
        },
      ],
      origin: [{ episode: 795, value: TOTTO_LAND }],
      devilFruit: [{ episode: 795, chapter: 834, value: ['lick-lick-fruit'] }],
      bounty: [{ episode: 849, value: 700_000_000 }],
    },
    'charlotte-cracker': {
      relationships: wholeCakeRelationships['charlotte-cracker'],
      chronicle: wholeCakeChronicles['charlotte-cracker'],
      role: SWEET_COMMANDER_ROLE,
      log: {
        it: 'È il decimo figlio di Big Mom, uno dei tre generali dei dolci della sua ciurma e il suo ministro dei biscotti.',
        en: 'He is Big Mom’s tenth son, one of the three Sweet Commanders of her crew and her minister of biscuits.',
      },
      status: [
        { episode: 796, chapter: 835, value: 'alive' },
        // Episode 1093 shows Kuzan freezing Cracker. The
        // cover story names Kuzan and Van Augur as the raiders in chapter
        // 1064 (#2136); the story never thaws him.
        { episode: 1093, chapter: 1064, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 796,
          chapter: 835,
          factions: CHARLOTTE_CREW,
          value: ofFamily(SWEET_COMMANDER, 'Charlotte'),
        },
      ],
      origin: [{ episode: 796, value: TOTTO_LAND }],
      epithet: [
        // Caption and bounty at 798 (chapter 836, page 15). Episode 797 has
        // it only in the preview.
        {
          episode: 798,
          chapter: 836,
          value: { it: 'Mille Braccia', en: 'Thousand Arms' },
        },
      ],
      devilFruit: [{ episode: 799, chapter: 838, value: ['bis-bis-fruit'] }],
      bounty: [{ episode: 798, value: 860_000_000 }],
    },
    'charlotte-brulee': {
      relationships: wholeCakeRelationships['charlotte-brulee'],
      role: BIG_MOM_DAUGHTER,
      log: {
        it: 'Aspetta nella Foresta della Seduzione, dove i sentieri girano in tondo e gli alberi si muovono e parlano. Cammina accanto agli sbarcati con la faccia di Rufy finché Carrot non si accorge dell’inganno, poi annuncia che non usciranno mai dalla foresta, non prima di morire. Mostra la cicatrice che ha sul viso e dice che davanti ai visi belli le viene voglia di graffiarli.',
        en: 'She waits in the Seducing Woods, where the paths lead back on themselves and the trees move and talk. She walks with the newcomers wearing Luffy’s face until Carrot sees through it, then announces that they will never get out of the forest, not until they die. She shows off the scar on her face and says pretty faces make her want to scratch them up.',
      },
      status: [
        { episode: 792, value: 'alive' },
        // Episode 816 adapts chapter 850: Chopper and Carrot carry the beaten
        // Brulee through the Mirro-World as their prisoner.
        { episode: 816, chapter: 850, value: 'captured' },
        // Episode 839 adapts chapter 869: Katakuri snatches her off Caesar's
        // back at the tea party.
        { episode: 839, chapter: 869, value: 'alive' },
        // Episode 858 adapts chapter 885: Luffy grabs her to flee Katakuri
        // and keeps her as his way through the mirrors.
        { episode: 858, chapter: 885, value: 'captured' },
        // Episode 872 adapts chapter 897: Oven strikes Pekoms on Cacao
        // Island and Brulee is let go.
        { episode: 872, chapter: 897, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 792,
          chapter: 834,
          factions: CHARLOTTE_CREW,
          value: ofFamily(BIG_MOM_CREW, 'Charlotte'),
        },
      ],
      origin: [{ episode: 792, value: TOTTO_LAND }],
      devilFruit: [
        { episode: 796, chapter: 835, value: ['mirror-mirror-fruit'] },
      ],
    },
    'stussy': {
      relationships: wholeCakeRelationships.stussy,
      role: [
        {
          episode: 830,
          chapter: 860,
          value: { it: 'Pezzo grosso della malavita', en: 'Underworld boss' },
        },
        // An undercover CP0 agent in chapter 871 (p. 4-6), episode 841.
        {
          episode: 841,
          chapter: 871,
          value: { it: 'Agente del Cipher Pol 0', en: 'Cipher Pol 0 agent' },
        },
        // She turns on the government in chapter 1072 (p. 17), episode 1104.
        {
          episode: 1104,
          chapter: 1072,
          value: {
            it: 'Ex agente del Cipher Pol 0',
            en: 'Former Cipher Pol 0 agent',
          },
        },
      ],
      log: {
        it: 'Nella malavita la chiamano la regina dei quartieri del divertimento, e il titolo le vale un invito al Tea Party insieme agli altri pezzi grossi della malavita. Arriva con un abito color salmone e un cappello da sole con un fiore, una borsetta rosa al braccio. Quando due degli altri ospiti cominciano a insultarsi davanti al castello, li zittisce dando loro dei meschini, e nel salotto accetta un bicchiere del succo che Smoothie spreme da una giraffa.',
        en: 'In the underworld they call her the queen of the pleasure district, and the title gets her an invitation to the Tea Party with the other bosses of the underworld. She arrives in a salmon dress and a sunhat with a flower on it, a pink handbag on her arm. When two of the other guests start trading insults outside the chateau she tells them to stop being so small-minded, and in the lounge she takes a cup of the juice Smoothie squeezes out of a giraffe.',
      },
      status: [
        { episode: 830, chapter: 860, value: 'alive' },
        // Episode 1155 adapts chapter 1125: back on the CP0 ship, Lucci says
        // he killed Stussy; the story does not show what became of her.
        { episode: 1155, chapter: 1125, value: 'unknown' },
      ],
      affiliation: [
        // Chapter 860 has only guests of the underworld; ch 861 / ep 830 name
        // the Emperors.
        {
          episode: 830,
          chapter: 860,
          source: 'chapter',
          value: {
            it: 'Malavita, regina dei quartieri del divertimento',
            en: 'Underworld, queen of the pleasure district',
          },
        },
        {
          episode: 830,
          chapter: 861,
          factions: ['underworld-emperors'],
          value: {
            it: 'Signori della malavita, regina dei quartieri del divertimento',
            en: 'Emperors of the Underworld, queen of the pleasure district',
          },
        },
        {
          episode: 841,
          chapter: 871,
          factions: ['cp0', 'underworld-emperors'],
          value: {
            it: 'Cipher Pol 0, in incognito tra i Signori della malavita',
            en: 'Cipher Pol 0, undercover among the Emperors of the Underworld',
          },
        },
        // She bites Kaku and is revealed as a clone, ch 1072 p. 17 / ep 1104.
        {
          episode: 1104,
          chapter: 1072,
          factions: ['underworld-emperors'],
          value: {
            it: 'Disertrice del Cipher Pol 0; Signori della malavita; clone creato dal MADS',
            en: 'Defector from Cipher Pol 0; Emperors of the Underworld; a clone made by MADS',
          },
        },
        // She tells whose side she is on, ch 1073 / ep 1105.
        {
          episode: 1105,
          chapter: 1073,
          factions: ['underworld-emperors'],
          value: {
            it: 'Alleata di Vegapunk, disertrice del Cipher Pol 0; Signori della malavita; clone creato dal MADS',
            en: 'Vegapunk’s ally, defector from Cipher Pol 0; Emperors of the Underworld; a clone made by MADS',
          },
        },
      ],
      epithet: [
        {
          episode: 830,
          chapter: 860,
          value: {
            it: 'Regina dei quartieri del divertimento',
            en: 'Queen of the Pleasure District',
          },
        },
      ],
    },
    'morgans': {
      relationships: wholeCakeRelationships.morgans,
      role: {
        it: 'Presidente del Quotidiano dell’economia',
        en: 'World Economy News Paper president',
      },
      log: {
        it: 'Ha la testa e le ali di un albatro e dirige il giornale che stampa le notizie di tutto il mondo. Arriva al Tea Party insieme ai pezzi grossi della malavita, con un cilindro blu ornato da una piuma a righe e un mantello scuro. Già davanti al castello è eccitato: queste nozze, dice, sono una grande notizia.',
        en: 'He has the head and the wings of an albatross and runs the paper that prints the world’s news. He comes to the Tea Party with the bosses of the underworld, in a blue top hat with a striped feather and a dark cape. He is excited before he is even inside: this marriage, he says, is big news.',
      },
      status: [{ episode: 830, chapter: 860, value: 'alive' }],
      affiliation: [
        // Named among the Emperors in ch 861 / ep 830, as Stussy.
        {
          episode: 830,
          chapter: 860,
          source: 'chapter',
          factions: ['independent'],
          value: {
            it: 'Quotidiano dell’economia, presidente',
            en: 'World Economy News Paper, president',
          },
        },
        {
          episode: 830,
          chapter: 861,
          factions: ['underworld-emperors'],
          value: {
            it: 'Signori della malavita; Quotidiano dell’economia, presidente',
            en: 'Emperors of the Underworld; World Economy News Paper, president',
          },
        },
      ],
      epithet: [
        {
          episode: 830,
          value: { it: 'Big News Morgans', en: 'Big News Morgans' },
        },
      ],
      devilFruit: [
        { episode: 830, value: ['bird-bird-fruit-model-albatross'] },
      ],
    },
    'vinsmoke-judge': {
      relationships: wholeCakeRelationships['vinsmoke-judge'],
      chronicle: wholeCakeChronicles['vinsmoke-judge'],
      role: { it: 'Re del Regno di Germa', en: 'King of the Germa Kingdom' },
      log: {
        it: 'Porta un elmo dorato e un grande mantello, e affronta con la lancia il figlio che si rifiuta di sposarsi. Il suo regno non ha più terra: è una flotta di navi, abitata soprattutto da soldati, che manda le sue truppe nei paesi in guerra per non restare mai senza soldi. Al figlio che se n’è andato di casa da bambino aveva detto che era una vergogna per la famiglia e che non valeva la pena di crescerlo.',
        en: 'He wears a golden helmet and a large cape, and goes at the son who refuses to marry with a spear. His kingdom has no land any more: it is a fleet of ships, its people mostly soldiers, that sends its troops to countries at war so as never to run short of money. He once told the son who left home as a child that he was a disgrace to the family and not worth raising.',
      },
      status: [
        { episode: 793, value: 'alive' },
        // Ch 864 / ep 834: Perospero's candy binds the Vinsmokes to their
        // table at gunpoint (#1554); ch 865 / ep 835: Sanji breaks it.
        { episode: 834, chapter: 864, value: 'captured' },
        { episode: 835, chapter: 865, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 793,
          chapter: 837,
          factions: VINSMOKE_ARMY,
          value: {
            it: 'Regno di Germa, re; Germa 66, comandante; a capo della famiglia Vinsmoke',
            en: 'Germa Kingdom, king; Germa 66, commander; head of the Vinsmoke family',
          },
        },
        // The cover of chapter 1078. No episode shows it.
        {
          episode: 1111,
          chapter: 1078,
          source: 'chapter',
          factions: [...VINSMOKE_ARMY, 'neo-mads'],
          value: {
            it: 'Regno di Germa, re; Germa 66, comandante; a capo della famiglia Vinsmoke; NEO MADS, fondatore',
            en: 'Germa Kingdom, king; Germa 66, commander; head of the Vinsmoke family; NEO MADS, founder',
          },
        },
      ],
      origin: [{ episode: 793, value: GERMA_KINGDOM }],
      // A soldier says it at 794 (chapter 833). Episode 793 has it only in
      // the preview of the next one.
      epithet: [{ episode: 794, value: { it: 'Garuda', en: 'Garuda' } }],
    },
    'vinsmoke-ichiji': {
      relationships: wholeCakeRelationships['vinsmoke-ichiji'],
      role: GERMA_PRINCE,
      log: {
        it: 'È il figlio maggiore della famiglia Vinsmoke e torna nel Regno di Germa con Niji dopo aver chiuso la guerra sull’isola di Broc Coli, mentre i soldati li salutano per nome. Il padre li ringrazia per il lavoro fatto, e quando Niji si lamenta che Sanji non è venuto ad accoglierli lo ferma con una parola.',
        en: 'He is the eldest son of the Vinsmoke family and comes back to the Germa Kingdom with Niji after ending the war on Broc Coli Island, while the soldiers greet them by name. Their father thanks them for their work, and when Niji complains that Sanji has not come out to greet them he stops him with a word.',
      },
      status: [
        { episode: 800, value: 'alive' },
        // Bound to the table by Perospero’s candy and freed by Sanji, at the
        // pairs of Judge and Reiju (#2294).
        { episode: 834, chapter: 864, value: 'captured' },
        { episode: 835, chapter: 865, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 800,
          chapter: 839,
          factions: VINSMOKE_ARMY,
          value: ofFamily(
            { it: 'Germa 66, Sparking Red', en: 'Germa 66, Sparking Red' },
            'Vinsmoke',
          ),
        },
      ],
      origin: [{ episode: 800, value: GERMA_KINGDOM }],
      epithet: [
        { episode: 800, value: { it: 'Sparking Red', en: 'Sparking Red' } },
      ],
    },
    'vinsmoke-niji': {
      relationships: wholeCakeRelationships['vinsmoke-niji'],
      role: GERMA_PRINCE,
      log: {
        it: 'È il secondo figlio della famiglia Vinsmoke e torna nel Regno di Germa con Ichiji dopo aver chiuso la guerra sull’isola di Broc Coli. A colazione racconta a Sanji che i fratelli si chiedevano dove e come sarebbe morto nel modo più buffo. Poi lascia il piatto perché la salsa gli fa schifo, e quando Sanji gli dice di mangiare fa chiamare la capocuoca Cosette per prendersela con lei.',
        en: 'He is the second son of the Vinsmoke family and comes back to the Germa Kingdom with Ichiji after ending the war on Broc Coli Island. At breakfast he tells Sanji that the brothers used to wonder where and how he would die in the funniest way. Then he leaves his plate because the sauce disgusts him, and when Sanji tells him to eat it he calls for the head chef, Cosette, to take it out on her.',
      },
      status: [
        { episode: 800, value: 'alive' },
        // Bound to the table by Perospero’s candy and freed by Sanji, at the
        // pairs of Judge and Reiju (#2294).
        { episode: 834, chapter: 864, value: 'captured' },
        { episode: 835, chapter: 865, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 800,
          chapter: 839,
          factions: VINSMOKE_ARMY,
          value: ofFamily(
            { it: 'Germa 66, Electric Blue', en: 'Germa 66, Electric Blue' },
            'Vinsmoke',
          ),
        },
      ],
      origin: [{ episode: 800, value: GERMA_KINGDOM }],
      epithet: [
        { episode: 800, value: { it: 'Electric Blue', en: 'Electric Blue' } },
      ],
    },
    'vinsmoke-yonji': {
      relationships: wholeCakeRelationships['vinsmoke-yonji'],
      role: {
        it: 'Figlio della famiglia Vinsmoke',
        en: 'Son of the Vinsmoke family',
      },
      log: {
        it: 'È su una nave del Germa 66 al confine delle acque di Big Mom, e i soldati a bordo lo chiamano lord Yonji. I Cappello di Paglia lo scambiano per Sanji finché non dice il suo nome, e quello che è per Sanji, dice, è un segreto. Nami gli piace al primo sguardo, ma quando gli chiedono un antidoto per Rufy avvelenato risponde che salvare la gente non gli interessa, e chiede se vogliono prenderselo con la forza, da pirati. Per questo la sorella Reiju lo butta giù dalla nave con un calcio.',
        en: 'He is on a Germa 66 ship at the edge of Big Mom’s waters, and the soldiers on board call him Lord Yonji. The Straw Hats take him for Sanji until he gives his name, and what he is to Sanji, he says, is a secret. He is smitten with Nami at first sight, but when they beg him for an antidote for the poisoned Luffy he says he has no interest in saving people, and asks whether they mean to take it by force, like pirates. His sister Reiju kicks him off the ship for it.',
      },
      // Named and captioned at 784; Germa as a kingdom of the North Blue is
      // 785. Chapter 826 tells both episodes.
      status: [
        { episode: 784, value: 'alive' },
        // Bound to the table by Perospero’s candy and freed by Sanji, at the
        // pairs of Judge and Reiju (#2294).
        { episode: 834, chapter: 864, value: 'captured' },
        { episode: 835, chapter: 865, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 784,
          chapter: 826,
          factions: VINSMOKE_ARMY,
          value: ofFamily(
            { it: 'Germa 66, Winch Green', en: 'Germa 66, Winch Green' },
            'Vinsmoke',
          ),
        },
      ],
      origin: [{ episode: 785, chapter: 826, value: GERMA_KINGDOM }],
      epithet: [
        {
          episode: 784,
          chapter: 826,
          value: { it: 'Winch Green', en: 'Winch Green' },
        },
      ],
    },
    'charlotte-katakuri': {
      relationships: wholeCakeRelationships['charlotte-katakuri'],
      chronicle: wholeCakeChronicles['charlotte-katakuri'],
      role: SWEET_COMMANDER_ROLE,
      log: {
        it: 'È il secondo figlio della famiglia Charlotte e uno dei generali dei dolci della ciurma di Big Mom. Arriva al castello per il tea party della madre, altissimo, con una sciarpa di piume che gli copre la bocca e gli scende sulle spalle.',
        en: 'He is the second son of the Charlotte family and one of the Big Mom Pirates’ Sweet Commanders. He comes to the chateau for his mother’s tea party, very tall, with a feathered scarf that covers his mouth and falls to his shoulders.',
      },
      status: [{ episode: 825, value: 'alive' }],
      affiliation: [
        {
          episode: 825,
          chapter: 860,
          factions: CHARLOTTE_CREW,
          value: ofFamily(SWEET_COMMANDER, 'Charlotte'),
        },
      ],
      origin: [{ episode: 825, value: TOTTO_LAND }],
      devilFruit: [
        { episode: 833, chapter: 863, value: ['mochi-mochi-fruit'] },
      ],
      bounty: [{ episode: 830, value: 1_057_000_000 }],
    },
    'vinsmoke-sora': {
      relationships: wholeCakeRelationships['vinsmoke-sora'],
      role: {
        it: 'Regina del Regno di Germa',
        en: 'Queen of the Germa Kingdom',
      },
      log: {
        it: 'Incinta, si oppone al marito che vuole fare dei figli delle macchine per uccidere senza emozioni, e per fermarlo prende un farmaco potente. Il piano riesce lo stesso, e lei si indebolisce sempre di più per gli effetti del farmaco. Dal letto mostra alla figlia il pranzo che Sanji ha cucinato per lei e lo chiama il bambino migliore del mondo, poco prima di morire.',
        en: 'Pregnant, she stands against her husband’s plan to turn their sons into killing machines without feelings, and takes a powerful drug to stop it. The plan works anyway, and the drug’s after-effects leave her weaker and weaker. From her bed she shows her daughter the meal Sanji cooked for her and calls him the greatest kid in the world, shortly before she dies.',
      },
      status: [{ episode: 819, chapter: 852, value: 'deceased' }],
      affiliation: [
        {
          episode: 819,
          chapter: 852,
          factions: ['vinsmoke-family'],
          value: ofFamily(
            { it: 'Regno di Germa, regina', en: 'Germa Kingdom, queen' },
            'Vinsmoke',
          ),
        },
      ],
      origin: [{ episode: 819, value: GERMA_KINGDOM }],
    },
    'charlotte-chiffon': {
      relationships: wholeCakeRelationships['charlotte-chiffon'],
      role: { it: 'Moglie di Capone Bege', en: 'Capone Bege’s wife' },
      log: {
        it: 'È la ventiduesima figlia della famiglia Charlotte e la moglie di Capone Bege, e ha un figlio piccolo che ride quando il padre gli fa le smorfie. Quando uno degli uomini del marito punta un’arma contro Sanji, lei lo trascina fuori per un orecchio: chi fa del male allo sposo la paga cara.',
        en: 'She is the 22nd daughter of the Charlotte family and Capone Bege’s wife, with a small son who laughs when his father pulls faces at him. When one of her husband’s men aims a gun at Sanji, she drags him out by the ear: harming the groom has a price.',
      },
      // Named and captioned at 795 (chapter 834); the likeness to Lola and
      // Pound's wish to see her are 797.
      status: [{ episode: 795, chapter: 834, value: 'alive' }],
      affiliation: [
        {
          episode: 795,
          chapter: 834,
          factions: ['fire-tank-pirates', 'charlotte-family'],
          value: {
            it: 'Pirati Firetank, moglie di Bege; figlia di Big Mom, famiglia Charlotte',
            en: 'Fire Tank Pirates, Bege’s wife; Big Mom’s daughter, Charlotte family',
          },
        },
        // She counts Big Mom as her mother no more, in both media.
        {
          episode: 827,
          chapter: 858,
          factions: ['fire-tank-pirates'],
          value: {
            it: 'Pirati Firetank, moglie di Bege; figlia di Big Mom, un tempo della famiglia Charlotte',
            en: 'Fire Tank Pirates, Bege’s wife; Big Mom’s daughter, once of the Charlotte family',
          },
        },
      ],
      origin: [{ episode: 795, chapter: 834, value: TOTTO_LAND }],
    },
    'charlotte-smoothie': {
      relationships: wholeCakeRelationships['charlotte-smoothie'],
      chronicle: wholeCakeChronicles['charlotte-smoothie'],
      role: SWEET_COMMANDER_ROLE,
      log: {
        it: 'È una dei tre generali dei dolci, ministra dei succhi e quattordicesima figlia della famiglia Charlotte. Una donna la implora di avere pietà, e lei la strizza finché non resta più niente. Chiede perché serva proprio lei a sorvegliare i Poneglyph, ma è disposta a farlo lo stesso.',
        en: 'She is one of the three Sweet Commanders, the minister of juice and the 14th daughter of the Charlotte family. When a woman begs for mercy, Smoothie wrings her until nothing is left. She asks why she is needed to guard the Poneglyphs, but she is willing to do it all the same.',
      },
      status: [{ episode: 812, chapter: 854, value: 'alive' }],
      affiliation: [
        {
          episode: 812,
          chapter: 854,
          factions: CHARLOTTE_CREW,
          value: ofFamily(SWEET_COMMANDER, 'Charlotte'),
        },
      ],
      origin: [{ episode: 812, value: TOTTO_LAND }],
      devilFruit: [{ episode: 812, value: ['wring-wring-fruit'] }],
      bounty: [{ episode: 812, value: 932_000_000 }],
    },
    'charlotte-oven': {
      relationships: wholeCakeRelationships['charlotte-oven'],
      chronicle: wholeCakeChronicles['charlotte-oven'],
      role: { it: 'Ministro della tostatura', en: 'Minister of browning' },
      log: {
        it: 'È il quarto figlio della famiglia Charlotte e il ministro della tostatura di Tottoland. È enorme e porta un mantello arancione dal colletto alto, chiuso sul davanti da un grande fiocco giallo. Il calore viene dal suo corpo, e quello che tocca diventa rovente.',
        en: 'He is the fourth son of the Charlotte family and Totto Land’s minister of browning. He is huge, and wears a high-collared orange cape tied at the front with a big yellow bow. The heat comes from his own body, and whatever he touches turns burning hot.',
      },
      status: [{ episode: 827, value: 'alive' }],
      affiliation: [
        {
          episode: 827,
          chapter: 864,
          factions: CHARLOTTE_CREW,
          value: ofFamily(
            {
              it: 'Pirati di Big Mom, ministro della tostatura',
              en: 'Big Mom Pirates, minister of browning',
            },
            'Charlotte',
          ),
        },
      ],
      origin: [{ episode: 827, value: TOTTO_LAND }],
      devilFruit: [{ episode: 834, chapter: 864, value: ['heat-heat-fruit'] }],
    },
    'charlotte-daifuku': {
      relationships: wholeCakeRelationships['charlotte-daifuku'],
      chronicle: wholeCakeChronicles['charlotte-daifuku'],
      role: { it: 'Ministro dei fagiolini', en: 'Minister of beans' },
      log: {
        it: 'È il terzo figlio della famiglia Charlotte e il ministro dei fagiolini di Tottoland. È altissimo e massiccio, con la testa rasata, dei baffetti e una lampada da genio sulla fibbia della cintura. Dal suo corpo esce un genio gigantesco che fa le cose al posto suo.',
        en: 'He is the third son of the Charlotte family and Totto Land’s minister of beans. He is very tall and broad, with a shaved head, a small moustache and a genie’s lamp on his belt buckle. A giant genie comes out of his body and does things for him.',
      },
      status: [{ episode: 826, value: 'alive' }],
      affiliation: [
        {
          episode: 826,
          chapter: 864,
          factions: CHARLOTTE_CREW,
          value: ofFamily(
            {
              it: 'Pirati di Big Mom, ministro dei fagiolini',
              en: 'Big Mom Pirates, minister of beans',
            },
            'Charlotte',
          ),
        },
      ],
      origin: [{ episode: 826, value: TOTTO_LAND }],
      devilFruit: [{ episode: 834, chapter: 864, value: ['puff-puff-fruit'] }],
    },
    'charlotte-mont-dor': {
      relationships: wholeCakeRelationships['charlotte-mont-dor'],
      chronicle: wholeCakeChronicles['charlotte-mont-dor'],
      role: { it: 'Ministro del formaggio', en: 'Minister of cheese' },
      log: {
        it: 'È il diciannovesimo figlio della famiglia Charlotte e porta un cilindro scuro con un nastro e una tuta disegnata come uno scheletro. Marcia con l’esercito dei fratelli contro Rufy, che ha sconfitto Cracker, e intorno a lui volano dei libri. Quando Rufy sta per colpire, apre un libro sopra di lui e lo trascina nel mondo delle sue pagine.',
        en: 'He is the 19th son of the Charlotte family and wears a dark top hat with a ribbon and a jumpsuit patterned like a skeleton. He marches with his siblings’ army against Luffy, who has beaten Cracker, with books flying around him. When Luffy is about to strike, he opens a book over him and pulls him into the world of its pages.',
      },
      status: [{ episode: 811, value: 'alive' }],
      affiliation: [
        {
          episode: 811,
          chapter: 855,
          factions: CHARLOTTE_CREW,
          value: ofFamily(
            {
              it: 'Pirati di Big Mom, ministro del formaggio',
              en: 'Big Mom Pirates, minister of cheese',
            },
            'Charlotte',
          ),
        },
      ],
      origin: [{ episode: 811, value: TOTTO_LAND }],
      devilFruit: [{ episode: 811, value: ['book-book-fruit'] }],
    },
    'streusen': {
      relationships: wholeCakeRelationships.streusen,
      role: { it: 'Capocuoco di Tottoland', en: 'Head chef of Totto Land' },
      log: {
        it: 'Guida i cuochi che preparano la torta per il matrimonio di Sanji, e i cuochi lo chiamano capocuoco. Mentre si lavora canta che la vita è amara, fatta di tormenti e di lacrime, e che almeno il dolce dovrebbe essere una torta. Porta un cappello enorme con una grande piuma e un cronometro al fianco.',
        en: 'He leads the cooks making the cake for Sanji’s wedding, and they call him head chef. While they work he sings that life is bitter, all torment and tears, so the dessert at least should be sweet cake. He wears a huge hat with a big feather and a stopwatch at his side.',
      },
      status: [{ episode: 830, value: 'alive' }],
      affiliation: [
        {
          episode: 830,
          factions: ['big-mom-pirates'],
          value: {
            it: 'Pirati di Big Mom, capocuoco',
            en: 'Big Mom Pirates, head chef',
          },
        },
        // Seen with the old crew at God Valley. No episode page has him there.
        {
          episode: 1130,
          chapter: 1096,
          source: 'chapter',
          factions: ['big-mom-pirates'],
          formerFactions: ['rocks-pirates'],
          value: STREUSEN_ONCE_OF_ROCKS,
        },
        // As Big Mom.
        ...reopened(STREUSEN_ONCE_OF_ROCKS, {
          group: 'rocks-pirates',
          chapters: [1156, 1165],
          kept: ['big-mom-pirates'],
        }),
      ],
      origin: [{ episode: 830, value: TOTTO_LAND }],
      devilFruit: [{ episode: 838, chapter: 868, value: ['cook-cook-fruit'] }],
    },
    'carmel': {
      relationships: wholeCakeRelationships.carmel,
      role: {
        it: 'Madre della Casa delle Pecorelle',
        en: 'Mother of the Sheep’s House',
      },
      log: {
        it: 'Nel ricordo è una suora venuta da fuori che ferma la Marina mentre sta per giustiziare alcuni giganti catturati, e per questo i giganti di Erbaf la rispettano. Sull’isola apre un orfanotrofio dove accoglie bambini di ogni razza che non hanno un posto dove andare, e tutti la chiamano Mamma. Quando la piccola Linlin, abbandonata dai genitori, fa del male agli altri, lei la perdona ogni volta e ripete che è una bambina buona.',
        en: 'In the memory she is a wandering nun who stops the Navy as it is about to execute some captured giants, and the giants of Elbaph respect her for it. On the island she opens an orphanage that takes in children of any race with nowhere else to go, and they all call her Mother. When little Linlin, abandoned by her parents, hurts the others, she forgives her every time and says she is a kind girl.',
      },
      status: [
        { episode: 836, chapter: 866, value: 'alive' },
        // Only scraps of her clothes are left at 837 (chapter 867), and her
        // fruit's power has passed to Linlin at 838 (chapter 868).
        { episode: 837, chapter: 867, value: 'missing' },
        { episode: 838, chapter: 868, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 836,
          chapter: 866,
          factions: ['sheeps-house'],
          value: {
            it: 'Casa delle Pecorelle, Mamma Carmel',
            en: 'Sheep’s House, Mother Carmel',
          },
        },
      ],
      epithet: [
        { episode: 836, value: { it: 'Mamma Carmel', en: 'Mother Carmel' } },
      ],
      // She makes a homie of the fire at 837 (chapter 867), but what her
      // power is comes out at 838 (chapter 868), when Linlin can do the same
      // trick.
      devilFruit: [{ episode: 838, chapter: 868, value: ['soul-soul-fruit'] }],
    },
    'gerd': {
      relationships: wholeCakeRelationships.gerd,
      role: { it: 'Bambina gigante di Erbaf', en: 'Giant girl of Elbaph' },
      log: {
        it: 'Nel ricordo è una bambina gigante del villaggio di Erbaf, e la piccola Linlin le corre dietro come dietro a un’amica. È lei a spiegarle che sull’isola si digiuna dodici giorni prima della festa del solstizio d’inverno, e a descriverle la semla finché a tutte e due non viene l’acquolina. Il settimo giorno di digiuno corre in preda al panico da Mamma Carmel.',
        en: 'In the memory she is a giant girl from the village on Elbaph, and little Linlin runs after her as after a friend. She is the one who explains that the island fasts for twelve days before the Winter Solstice Festival, and who describes semla until both of them are drooling. On the seventh day of the fast she runs to Mother Carmel in a panic.',
      },
      status: [{ episode: 836, chapter: 866, value: 'alive' }],
      affiliation: [
        // The cover of chapter 901 names her with the crew. Episode 885 shows
        // the giants and no page says that it names them.
        {
          episode: 885,
          chapter: 901,
          source: 'chapter',
          factions: ['new-giant-warrior-pirates', 'straw-hat-grand-fleet'],
          formerFactions: ['buggys-delivery'],
          value: onceMercenary(
            inFleet({
              it: 'Nuovi Pirati Giganti Guerrieri, medico',
              en: 'New Giant Warrior Pirates, doctor',
            }),
            'a',
          ),
        },
        {
          episode: 1161,
          chapter: 1130,
          factions: ['new-giant-warrior-pirates', 'straw-hat-grand-fleet'],
          formerFactions: ['buggys-delivery'],
          value: onceMercenary(
            inFleet({
              it: 'Nuovi Pirati Giganti Guerrieri, medico',
              en: 'New Giant Warrior Pirates, doctor',
            }),
            'a',
          ),
        },
      ],
      origin: [
        {
          episode: 836,
          chapter: 866,
          place: 'elbaf-island',
          value: { it: 'Erbaf', en: 'Elbaph' },
        },
      ],
    },
    'jarul': {
      relationships: wholeCakeRelationships.jarul,
      role: { it: 'Anziano di Erbaf', en: 'Elder of Elbaph' },
      log: {
        it: 'Nel ricordo è uno dei due vecchi capitani che i giganti di Erbaf trattano da eroi, alto il doppio di chiunque altro e con una barba che gli copre quasi tutto il corpo. Ai giovani ricorda che il commercio al posto del saccheggio, come predica Carmel, va benissimo, ma i giganti non devono mai dimenticare di essere guerrieri. Poi viene con il vecchio compagno a prendere gli orfani della Casa delle Pecorelle per mangiare la semla prima del digiuno.',
        en: 'In the memory he is one of the two old captains the giants of Elbaph treat as heroes, twice as tall as anyone else, with a beard that covers nearly his whole body. He tells the young that trade over plunder, as Carmel preaches, is all very well, but giants must never forget they are warriors. Then he comes with his old comrade to fetch the Sheep’s House orphans for semla before the fast.',
      },
      status: [{ episode: 836, chapter: 866, value: 'alive' }],
      affiliation: [
        {
          episode: 836,
          chapter: 866,
          formerFactions: ['giant-warrior-pirates'],
          value: {
            it: 'Erbaf, anziano; un tempo uno dei due capitani dei Pirati Giganti Guerrieri',
            en: 'Elbaph, elder; once co-captain of the Giant Warrior Pirates',
          },
        },
      ],
      origin: [
        {
          episode: 836,
          chapter: 866,
          place: 'elbaf-island',
          value: { it: 'Erbaf', en: 'Elbaph' },
        },
      ],
      epithet: [
        {
          episode: 836,
          value: { it: 'Barba di Montagna', en: 'Mountain Beard' },
        },
      ],
    },
    'donquixote-mjosgard': {
      relationships: wholeCakeRelationships['donquixote-mjosgard'],
      role: { it: 'Nobile Mondiale', en: 'World Noble' },
      log: {
        it: 'Appartiene ai Draghi Celesti, la stirpe che si crede al di sopra di chiunque e che non respira la stessa aria degli altri. Anni fa una regina uomo-pesce gli ha salvato la vita prendendosi un colpo destinato a lui, e lui dice che è stata lei a insegnargli a diventare una persona per bene. A Mary Geoise colpisce un altro Drago Celeste che ha afferrato la figlia di quella regina, poi chiede scusa alla sua famiglia, cosa che nessun altro della sua casta farebbe.',
        en: 'He belongs to the Celestial Dragons, the line that believes itself above everyone and will not breathe the same air as the rest. Years ago a fish-man queen saved him by taking a shot meant for him, and he says she taught him to be a decent human being. At Mary Geoise he strikes a fellow Celestial Dragon who has seized that queen’s daughter, then apologises to her family, which nobody else of his caste would do.',
      },
      status: [
        { episode: 886, value: 'alive' },
        // Episode 1120 adapts chapter 1086: Garling executes Mjosgard in Mary
        // Geoise for defending the Ryugu royal family.
        { episode: 1120, chapter: 1086, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 886,
          chapter: 907,
          factions: ['world-nobles'],
          value: {
            it: 'Nobili Mondiali, Draghi Celesti',
            en: 'World Nobles, Celestial Dragons',
          },
        },
      ],
      origin: [
        {
          episode: 886,
          chapter: 907,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    'belo-betty': {
      relationships: wholeCakeRelationships['belo-betty'],
      chronicle: wholeCakeChronicles['belo-betty'],
      role: {
        it: 'Comandante dell’armata dell’Est',
        en: 'Commander of the East Army',
      },
      log: {
        it: 'Guida l’armata dell’Est dei rivoluzionari. In una città di porto razziata dai pirati chiede alla gente se vuole farsi ammazzare o combattere: scelgano il proprio destino. Sventola la bandiera e gli abitanti sentono salire una forza che non sapevano di avere, raccolgono bastoni e cacciano i pirati. Prima di andarsene lascia loro il modo di contattare l’Armata: chi si ribella non verrà mai abbandonato.',
        en: 'She leads the Revolutionary Army’s eastern force. In a port town being raided by pirates, she asks the people whether they want to get killed or fight: let them choose their own destiny. She waves her flag, the townspeople feel a surge of power they did not know they had, pick up sticks and drive the pirates out. Before she leaves she gives them a way to contact the Army: they will never turn their back on the weak who stand up.',
      },
      status: [{ episode: 880, value: 'alive' }],
      affiliation: [
        {
          episode: 880,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, comandante dell’armata dell’Est',
            en: 'Revolutionary Army, East Army commander',
          },
        },
      ],
      devilFruit: [{ episode: 880, value: ['pump-pump-fruit'] }],
    },
    'morley': {
      relationships: wholeCakeRelationships.morley,
      chronicle: wholeCakeChronicles.morley,
      role: {
        it: 'Comandante dell’armata dell’Ovest',
        en: 'Commander of the West Army',
      },
      log: {
        it: 'Morley è un gigante con i baffi, una bombetta scura e una minigonna, e parla in modo gentile. Sbuca da sottoterra in mezzo a una città razziata dai pirati, con un tridente enorme in mano, e ai pirati che continuano a guardare chiede se si sono presi una cotta. Il terreno che spinge con le mani si muove come argilla.',
        en: 'Morley is a giant with a moustache, a dark bowler hat and a miniskirt, and speaks gently. Morley rises out of the ground in a town being raided by pirates, a giant trident in hand, and asks the pirates who keep staring whether they have a crush. The ground Morley pushes with both hands moves like clay.',
      },
      status: [{ episode: 880, value: 'alive' }],
      affiliation: [
        {
          episode: 880,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, comandante dell’armata dell’Ovest',
            en: 'Revolutionary Army, West Army commander',
          },
        },
      ],
      devilFruit: [{ episode: 880, value: ['push-push-fruit'] }],
    },
    'karasu': {
      relationships: wholeCakeRelationships.karasu,
      chronicle: wholeCakeChronicles.karasu,
      role: {
        it: 'Comandante dell’armata del Nord',
        en: 'Commander of the North Army',
      },
      log: {
        it: 'È calvo, porta un cappotto di piume scure aperto sul petto e una maschera che gli copre metà del viso e gli fa da altoparlante. Su un tetto si raduna uno stormo di corvi e da lì prende forma la sua figura, e sono i corvi a strappare le spade ai pirati. Dice ai pirati che sono venuti a fermarli, e più tardi ammette di essersi dimenticato di accendere l’altoparlante.',
        en: 'He is bald, wears a dark feather coat open on his chest and a mask over half his face that works as his loudspeaker. A flock of crows gathers on a roof and his figure takes shape out of it, and it is the crows that take the pirates’ swords. He tells the pirates they are here to put a stop to them, and later admits he forgot to turn on his loudspeaker.',
      },
      status: [{ episode: 880, value: 'alive' }],
      affiliation: [
        {
          episode: 880,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, comandante dell’armata del Nord',
            en: 'Revolutionary Army, North Army commander',
          },
        },
      ],
      devilFruit: [
        { episode: 1117, chapter: 1083, value: ['soot-soot-fruit'] },
      ],
    },
    'lindbergh': {
      relationships: wholeCakeRelationships.lindbergh,
      chronicle: wholeCakeChronicles.lindbergh,
      role: {
        it: 'Comandante dell’armata del Sud',
        en: 'Commander of the South Army',
      },
      log: {
        it: 'È un visone dal muso di gatto, e nell’Armata Rivoluzionaria è insieme comandante e inventore. Non vede l’ora di provare la sua nuova arma, e quando finalmente può usarla il suo Cool Shooter congela i fucili dei pirati. Prima chiama Sabo per avvisarlo che lui e gli altri comandanti arriveranno un po’ in ritardo.',
        en: 'He is a mink with a cat’s face, and in the Revolutionary Army he is commander and inventor at once. He cannot wait to try out his new weapon, and when he finally gets to, his Cool Shooter freezes the pirates’ guns. Before that he phones Sabo to warn him that he and the other commanders will be a little late.',
      },
      status: [{ episode: 880, value: 'alive' }],
      affiliation: [
        {
          episode: 880,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, comandante dell’armata del Sud',
            en: 'Revolutionary Army, South Army commander',
          },
        },
      ],
    },
    'sterry': {
      relationships: wholeCakeRelationships.sterry,
      role: { it: 'Re del Regno di Goa', en: 'King of the Goa Kingdom' },
      log: {
        it: 'Adottato da bambino dai genitori nobili di Sabo, ha sposato una principessa del Regno di Goa e ne è diventato re pochi mesi fa, dopo che il vecchio re e il principe sono morti in circostanze che nessuno spiega. Sulla strada per la Reverie ferma Garp, che gli dà del moccioso, e gli ricorda che è un suo suddito. Salendo lungo la Red Line ha il terrore dell’altezza, vede nel muro un gigante che nessun altro vede e ordina alla sua guardia di sparare ai corvi prima che buchino la bolla.',
        en: 'Adopted as a child by Sabo’s noble parents, he married a princess of the Goa Kingdom and became its king a few months ago, after the old king and the prince died in circumstances nobody explains. On the way to the Reverie he stops Garp, who calls him a brat, and reminds him that he is one of his subjects. Riding up the Red Line he is terrified of the height, sees a giant in the wall that nobody else sees, and orders his guard to shoot the crows before they pop the bubble.',
      },
      status: [{ episode: 883, value: 'alive' }],
      affiliation: [
        {
          episode: 883,
          chapter: 906,
          factions: ['goa-kingdom'],
          value: { it: 'Regno di Goa, re', en: 'Goa Kingdom, king' },
        },
      ],
      origin: [
        {
          episode: 883,
          value: {
            it: 'Regno di Goa, East Blue',
            en: 'Goa Kingdom, East Blue',
          },
        },
      ],
    },
    'im': {
      relationships: wholeCakeRelationships.im,
      chronicle: wholeCakeChronicles.im,
      role: {
        it: 'Occupante del Trono Vuoto',
        en: 'Occupant of the Empty Throne',
      },
      log: {
        it: 'Nella sala più alta di Mary Geoise c’è un trono che per legge deve restare vuoto, e qualcuno vi è seduto sopra. I Cinque Astri di Saggezza, che al mondo non prendono ordini da nessuno, entrano in quella stanza e si inginocchiano. Chiamano quella figura Im e le si rivolgono come a un sovrano, e di lei non si vede altro che una sagoma.',
        en: 'In the highest hall of Mary Geoise there is a throne that by law must stay empty, and somebody is sitting on it. The Five Elders, who take orders from nobody in the world, walk into that room and kneel. They call the figure Im and address it as their sovereign, and nothing of it can be seen but an outline.',
      },
      status: [{ episode: 889, value: 'alive' }],
      affiliation: [
        {
          episode: 889,
          value: {
            it: 'Siede sul Trono Vuoto di Mary Geoise',
            en: 'Sits on the Empty Throne in Mary Geoise',
          },
        },
      ],
      origin: [
        {
          episode: 889,
          chapter: 908,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    'ryokugyu': {
      relationships: wholeCakeRelationships.ryokugyu,
      chronicle: wholeCakeChronicles.ryokugyu,
      role: { it: 'Ammiraglio della Marina', en: 'Marine admiral' },
      log: {
        it: 'È uno degli ammiragli. Sakazuki lo ha mandato a cercare Fujitora e a cacciarlo da Mary Geoise, ma lui non ha voglia di combattere e gli fa compagnia mentre Fujitora mangia. Dice di non aver mangiato nulla da tre anni.',
        en: 'He is one of the admirals. Sakazuki sent him to find Fujitora and drive him out of Mary Geoise, but he does not want to fight him and sits with him while Fujitora eats. He says he himself has not eaten anything in three years.',
      },
      status: [{ episode: 882, value: 'alive' }],
      affiliation: [
        {
          episode: 882,
          factions: ['marines'],
          value: { it: 'Marina, ammiraglio', en: 'Marines, admiral' },
        },
      ],
      devilFruit: [{ episode: 1081, value: ['woods-woods-fruit'] }],
    },
    // No `devilFruit` line: the story shows his hands turn into a sheep's horns
    // from 739, and says at 779 that the Gifters eat artificial fruits, but the
    // anime never names his; the Sheep SMILE is only in the Vivre Card.
    'sheepshead': {
      relationships: wholeCakeRelationships.sheepshead,
      chronicle: wholeCakeChronicles.sheepshead,
      role: [
        {
          episode: 739,
          chapter: 795,
          value: {
            it: 'Pirata a capo di una squadra di ricerca',
            en: 'Pirate leading a search party',
          },
        },
        // Shinuchi of the Gifters in chapter 808 (p. 5), episode 757.
        {
          episode: 757,
          chapter: 808,
          value: {
            it: 'Headliner dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates headliner',
          },
        },
      ],
      log: {
        it: 'Cavalca una bestia simile a un coccodrillo alla testa di una banda di pirati che, su un’isola strana, dà la caccia a un samurai. I suoi uomini lo chiamano Sheepshead-sama, ed è sempre pronto a uccidere chi ha davanti. Quando combatte le sue mani diventano corna ricurve di montone, e sulla schiena porta una spada.',
        en: 'He rides a crocodile-like mount at the head of a band of pirates hunting a samurai across a strange island. His men call him Sheepshead-sama, and he is quick to kill whoever stands in his way. When he fights, his hands turn into a ram’s curled horns, and he carries a sword on his back.',
      },
      status: [
        { episode: 739, value: 'unknown' },
        { episode: 772, chapter: 819, value: 'alive' },
        // Ch 821 / ep 774: Zunesha throws the fleet he sails with into the sea.
        { episode: 774, chapter: 821, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 739,
          value: {
            it: 'Pirati, squadra in cerca di un samurai',
            en: 'Pirates, a party hunting a samurai',
          },
        },
        {
          episode: 757,
          chapter: 808,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, headliner dei Gifters',
            en: 'Beasts Pirates, headliner of the Gifters',
          },
        },
      ],
    },
    'edward-weevil': {
      relationships: wholeCakeRelationships['edward-weevil'],
      chronicle: wholeCakeChronicles['edward-weevil'],
      role: [
        {
          episode: 751,
          chapter: 802,
          value: {
            it: 'Membro della Flotta dei Sette',
            en: 'One of the Seven Warlords',
          },
        },
        // The Warlord system is abolished in chapter 956, episode 957.
        {
          episode: 957,
          chapter: 956,
          value: {
            it: 'Ex membro della Flotta dei Sette',
            en: 'Former Warlord',
          },
        },
      ],
      log: {
        it: 'Nei rapporti della Marina ha già annientato sedici ciurme di vecchi alleati di Barbabianca, ogni volta per un litigio da nulla degenerato in strage, e nell’ultima i morti sono stati seicento. È un membro della Flotta dei Sette, e nella Marina c’è chi si chiede se si possa ancora chiudere un occhio. Dice di essere il vero figlio di Barbabianca, un titolo a cui molti non credono; sulla sua forza invece nessuno ha dubbi, e un ammiraglio lo paragona a Barbabianca da giovane.',
        en: 'By the Marines’ reports he has already wiped out sixteen crews of Whitebeard’s old allies, each time over a petty quarrel that turned into a rampage, and the latest left six hundred dead. He is one of the Seven Warlords, and a Marine wonders whether they can still look away. He says he is Whitebeard’s own son, a title many people doubt; nobody doubts his strength, and an admiral compares him to the young Whitebeard.',
      },
      status: [
        { episode: 751, value: 'alive' },
        // Episode 1105 adapts chapter 1073: Ryokugyu beats Weevil on Sphinx
        // and the Marines take him away as a prisoner.
        { episode: 1105, chapter: 1073, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 751,
          chapter: 802,
          factions: ['warlords'],
          value: { it: 'Flotta dei Sette', en: 'Seven Warlords of the Sea' },
        },
        // The Warlord system is abolished at 957 (chapter 956).
        {
          episode: 957,
          chapter: 956,
          value: {
            it: 'Pirata, ex membro della Flotta dei Sette',
            en: 'Pirate, former Warlord',
          },
        },
      ],
      epithet: [
        {
          episode: 752,
          chapter: 802,
          value: { it: 'Barbabianca Jr.', en: 'Whitebeard Jr.' },
        },
      ],
      bounty: [{ episode: 752, chapter: 802, value: 480_000_000 }],
    },
    'bakkin': {
      relationships: wholeCakeRelationships.bakkin,
      chronicle: wholeCakeChronicles.bakkin,
      role: { it: 'Madre di Edward Weeble', en: 'Mother of Edward Weevil' },
      log: {
        it: 'È una vecchietta minuscola con gli occhiali da sole e il cappello verde, e dice al figlio, un membro della Flotta dei Sette, che lui è l’unico vero figlio di Barbabianca e lei la donna che Barbabianca amava. Per provarlo gli mostra una foto del vecchio. La vendetta per lei è tempo perso, perché non rende nemmeno un berry, mentre la fortuna di un Imperatore morto aspetta il suo legittimo erede.',
        en: 'She is a tiny old woman in sunglasses and a green hat, and she tells her son, a Warlord, that he is the one true son of Whitebeard and she the woman Whitebeard loved. She holds up a picture of the old man to prove it. Revenge, to her, is a waste of time, since it earns not a single berry, while a dead Emperor’s fortune is waiting for its rightful heir.',
      },
      status: [{ episode: 752, chapter: 802, value: 'alive' }],
      affiliation: [
        {
          episode: 752,
          chapter: 802,
          value: {
            it: 'Al seguito del figlio, Edward Weeble',
            en: 'At the side of her son, Edward Weevil',
          },
        },
        {
          episode: 890,
          value: {
            it: 'Al seguito del figlio; un tempo piratessa, sulla stessa nave di Barbabianca',
            en: 'At her son’s side; once a pirate, on the same ship as Whitebeard',
          },
        },
        // Chapter 1072 tells it of the woman Stussy was cloned from alone. That
        // she is Weevil’s mother is told here, with her full name.
        {
          episode: 1105,
          chapter: 1073,
          formerFactions: ['rocks-pirates'],
          value: BUCKIN_ONCE_OF_ROCKS,
        },
        // She is in the first crew of chapter 1155; it ends in chapter 1165.
        ...reopened(BUCKIN_ONCE_OF_ROCKS, {
          group: 'rocks-pirates',
          chapters: [1155, 1165],
        }),
      ],
    },
    'zunesha': {
      relationships: wholeCakeRelationships.zunesha,
      chronicle: wholeCakeChronicles.zunesha,
      role: {
        it: 'L’elefante che porta Zo',
        en: 'The elephant that carries Zou',
      },
      log: {
        it: 'L’elefante cammina sul mare da mille anni e porta sulla schiena l’intero paese dei visoni, foresta e città comprese. Due volte al giorno si spruzza l’acqua addosso, e l’ondata che si abbatte sul paese finisce negli acquedotti e diventa acqua da bere. I pesci che cadono con l’acqua sfamano i visoni.',
        en: 'The elephant has been walking the sea for a thousand years, with the whole country of the minks on its back, forest and city alike. Twice a day it sprays water over itself, and the flood that crashes down runs into aqueducts and becomes drinking water. The fish that fall with it keep the minks fed.',
      },
      status: [{ episode: 755, chapter: 806, value: 'alive' }],
      affiliation: [{ episode: 755, chapter: 806, value: ZOU }],
    },
    'shishilian': {
      relationships: wholeCakeRelationships.shishilian,
      chronicle: wholeCakeChronicles.shishilian,
      role: {
        it: 'Capitano dei Moschettieri',
        en: 'Captain of the Musketeers',
      },
      log: {
        it: 'È il capitano dei Moschettieri del duca e fa ogni cosa a tutta forza. Non sopporta niente di dolce, parole comprese: butta in un burrone i visoni che ne parlano davanti a lui. Quando Wanda gli presenta i pirati che hanno salvato il suo paese, si inchina subito e li ringrazia. Poi li fa entrare dal duca.',
        en: 'He is captain of the duke’s Musketeers and does everything at full power. He cannot stand anything sweet, words included: he throws the minks who talk of it in front of him into a ravine. When Wanda presents the pirates who saved his country, he bows at once and thanks them. Then he shows them in to the duke.',
      },
      status: [{ episode: 758, chapter: 808, value: 'alive' }],
      affiliation: [
        {
          episode: 758,
          chapter: 808,
          factions: ['mokomo-dukedom', 'inuarashi-musketeers'],
          value: {
            it: 'Ducato di Mokomo, capitano dei Moschettieri di Cane-tempesta',
            en: 'Mokomo Dukedom, Inuarashi Musketeers captain',
          },
        },
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['mokomo-dukedom', 'inuarashi-musketeers'],
          value: {
            it: 'Ducato di Mokomo, capitano dei Moschettieri di Cane-tempesta',
            en: 'Mokomo Dukedom, Inuarashi Musketeers captain',
          },
        }),
      ],
      origin: [{ episode: 758, chapter: 808, place: 'zou', value: ZOU }],
      epithet: [
        {
          episode: 758,
          chapter: 808,
          value: { it: 'A tutta forza', en: 'Full Power' },
        },
      ],
    },
    'gotti': {
      relationships: wholeCakeRelationships.gotti,
      chronicle: wholeCakeChronicles.gotti,
      role: {
        it: 'Sicario dei Pirati Firetank',
        en: 'Fire Tank Pirates hit man',
      },
      log: {
        it: 'Naviga con i Pirati Firetank ed è un omone con l’avambraccio destro sostituito da una mitragliatrice a tre canne, che spara tirando una catena. Chi manca di rispetto a un compagno deve vedersela con lui. Una sola donna a bordo riesce a bloccarlo e a trascinarlo via per un orecchio.',
        en: 'He sails with the Fire Tank Pirates, a very big man whose right forearm has been replaced by a three-barrelled gun fired with a pull chain. Anyone who is rude to a crewmate has him to deal with. One woman on board can stop him and drag him off by the ear.',
      },
      status: [{ episode: 783, value: 'alive' }],
      affiliation: [
        {
          episode: 783,
          chapter: 825,
          factions: ['fire-tank-pirates'],
          value: FIRE_TANK,
        },
      ],
      epithet: [
        { episode: 783, value: { it: 'il Sicario', en: 'the Hit Man' } },
      ],
    },
    'pound': {
      relationships: wholeCakeRelationships.pound,
      chronicle: wholeCakeChronicles.pound,
      role: { it: 'Ex marito di Big Mom', en: 'Big Mom’s ex-husband' },
      log: {
        it: 'Si è sepolto fino al collo nella Foresta della Seduzione perché gli piace starci, e chiede succo di mela a chiunque gli passi davanti di corsa. Sa come funziona Tottoland perché un tempo è stato il marito di Linlin, che lo ha cacciato dopo che avevano avuto due figlie. Non vuole avere parte nella battaglia di nessuno: vuole soltanto rivedere le figlie e fare loro gli auguri.',
        en: 'He has buried himself up to the neck in the Seducing Woods because he likes it there, and asks everyone who runs past him for apple juice. He knows how Totto Land works because he was once married to Linlin, who cast him off after they had two daughters. He wants no part in anybody’s fight: all he wants is to see his daughters again and tell them congratulations.',
      },
      status: [
        { episode: 797, chapter: 836, value: 'alive' },
        // Episode 861 adapts chapter 887: Oven strikes him from behind.
        { episode: 861, chapter: 887, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 797,
          chapter: 836,
          value: {
            it: 'Ex marito di Big Mom; padre di Laura',
            en: 'Big Mom’s ex-husband; Lola’s father',
          },
        },
        {
          episode: 857,
          chapter: 884,
          value: {
            it: 'Venticinquesimo ex marito di Big Mom; padre di Laura e Chiffon',
            en: 'Big Mom’s twenty-fifth ex-husband; father of Lola and Chiffon',
          },
        },
      ],
    },
    'amande': {
      relationships: wholeCakeRelationships.amande,
      chronicle: wholeCakeChronicles.amande,
      role: {
        it: 'Spadaccina dei Pirati di Big Mom',
        en: 'Big Mom Pirates swordswoman',
      },
      log: {
        it: 'Marcia nell’esercito che Big Mom manda in campo dopo la caduta di un comandante, una donna altissima e magrissima con il volto che sparisce sotto una tesa enorme e una lunga spada in mano. I principi del Germa la riconoscono subito: è la Donna Demoniaca, uno dei nomi famosi di quella colonna, tutti con una taglia alta.',
        en: 'She marches in the army Big Mom sends out after a commander has fallen, a very tall, very thin woman whose face vanishes under an enormous brim, a long sword in her hand. Germa’s princes know her at once: she is the Demon Lady, one of the famous names in that column, each with a high bounty.',
      },
      status: [{ episode: 809, value: 'alive' }],
      affiliation: [
        {
          episode: 809,
          chapter: 845,
          factions: ['big-mom-pirates'],
          value: BIG_MOM_CREW,
        },
        {
          episode: 849,
          chapter: 877,
          factions: ['big-mom-pirates'],
          value: {
            it: 'Pirati di Big Mom, ministra di Nuts Island',
            en: 'Big Mom Pirates, minister of Nuts Island',
          },
        },
        {
          episode: 859,
          chapter: 885,
          factions: CHARLOTTE_CREW,
          value: {
            it: 'Pirati di Big Mom, ministra di Nuts Island; figlia di Big Mom, famiglia Charlotte',
            en: 'Big Mom Pirates, minister of Nuts Island; Big Mom’s daughter, Charlotte family',
          },
        },
      ],
      epithet: [
        {
          episode: 809,
          value: { it: 'la Donna Demoniaca', en: 'the Demon Lady' },
        },
      ],
    },
    // No `devilFruit` line: the anime shows his cream grab and burn Luffy
    // (810, 811) but never names the fruit that makes it; the name is only in
    // SBS volume 90. The line comes back when the story gives it.
    'charlotte-opera': {
      relationships: wholeCakeRelationships['charlotte-opera'],
      chronicle: wholeCakeChronicles['charlotte-opera'],
      role: { it: 'Ministro della panna montata', en: 'Minister of cream' },
      log: {
        it: 'È il ministro della panna montata di Tottoland, un uomo enorme su due gambe cortissime, con la barba e le braccia coperte di panna, e chiude ogni frase con un «fa». Quando un generale dei dolci piomba sconfitto contro il castello, capisce con un fratello e una sorella che dev’essere stato Cappello di Paglia e mette Sweet City in stato d’allarme.',
        en: 'He is the minister of cream of Totto Land, a huge man on two tiny legs, beard and arms covered in cream, and he ends every sentence with a “fa”. When a Sweet Commander crashes beaten into the castle, he and two of his siblings work out that Straw Hat must be behind it and put Sweet City on alert.',
      },
      status: [
        { episode: 806, chapter: 843, value: 'alive' },
        // Ch 873 / ep 844: Big Mom pulls out his lifespan; fate unknown.
        { episode: 844, chapter: 873, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 806,
          chapter: 843,
          factions: CHARLOTTE_CREW,
          value: ofFamily(
            {
              it: 'Pirati di Big Mom, ministro della panna montata',
              en: 'Big Mom Pirates, minister of cream',
            },
            'Charlotte',
          ),
        },
      ],
      origin: [{ episode: 806, value: TOTTO_LAND }],
    },
    'charlotte-compote': {
      relationships: wholeCakeRelationships['charlotte-compote'],
      chronicle: wholeCakeChronicles['charlotte-compote'],
      role: { it: 'Ministra della frutta', en: 'Minister of fruit' },
      log: {
        it: 'È la figlia maggiore di Big Mom e la ministra della frutta di Tottoland, e al tea party per le nozze di una sorella siede con il resto della famiglia. Dall’alto del muro, uno degli uomini di Bege la nomina tra gli invitati e avverte che gente così non è certo da avere come nemica.',
        en: 'She is Big Mom’s eldest daughter and the minister of fruit of Totto Land, and at the tea party for a sister’s wedding she sits with the rest of the family. From the top of the wall one of Bege’s men names her among the guests and warns that people like these are not enemies anyone would want.',
      },
      status: [{ episode: 831, chapter: 861, value: 'unknown' }],
      affiliation: [
        {
          episode: 831,
          chapter: 861,
          factions: CHARLOTTE_CREW,
          value: ofFamily(
            {
              it: 'Pirati di Big Mom, ministra della frutta',
              en: 'Big Mom Pirates, minister of fruit',
            },
            'Charlotte',
          ),
        },
      ],
      origin: [{ episode: 831, chapter: 861, value: TOTTO_LAND }],
    },
    'charlotte-nusstorte': {
      relationships: wholeCakeRelationships['charlotte-nusstorte'],
      chronicle: wholeCakeChronicles['charlotte-nusstorte'],
      role: { it: 'Figlio di Big Mom', en: 'A son of Big Mom' },
      log: {
        it: 'Guida diecimila soldati contro il Regno di Germa, ma i Vinsmoke sconfiggono il suo esercito. Niji lo tiene per il collo e ne imita la voce al lumacofono per far credere a Mont d’Or che l’invasione sia riuscita.',
        en: 'He leads ten thousand soldiers against the Germa Kingdom, but the Vinsmokes defeat his army. Niji holds him by the neck and imitates his voice over the transponder snail to convince Mont-d’Or that the invasion succeeded.',
      },
      status: [{ episode: 855, value: 'unknown' }],
      affiliation: [
        {
          episode: 855,
          chapter: 882,
          factions: CHARLOTTE_CREW,
          value: ofFamily(BIG_MOM_CREW, 'Charlotte'),
        },
      ],
      origin: [{ episode: 855, value: TOTTO_LAND }],
    },
    'charlotte-flampe': {
      relationships: wholeCakeRelationships['charlotte-flampe'],
      chronicle: wholeCakeChronicles['charlotte-flampe'],
      role: {
        it: 'Presidente del fan club di Katakuri',
        en: 'President of Katakuri’s fan club',
      },
      log: {
        it: 'È una delle sorelle minori di Katakuri e la presidente del suo fan club, e per lui ha solo parole di adorazione: perfetto, sempre impeccabile. Conta di diventare la sua sorella preferita aiutandolo di nascosto a finire Cappello di Paglia. Tratta i propri seguaci come servitori e punisce senza pensarci chi la delude.',
        en: 'She is one of Katakuri’s younger sisters and the president of his fan club, and she has nothing but adoration for him: to her he is perfect, always flawless. She means to become his favourite sister by secretly helping him finish off Straw Hat. She treats her followers as servants and punishes whoever lets her down without a second thought.',
      },
      status: [{ episode: 867, value: 'unknown' }],
      affiliation: [
        {
          episode: 867,
          chapter: 892,
          factions: CHARLOTTE_CREW,
          value: {
            it: 'Pirati di Big Mom; famiglia Charlotte; fan club di Katakuri, presidente',
            en: 'Big Mom Pirates; Charlotte family; Katakuri’s fan club, president',
          },
        },
      ],
      origin: [{ episode: 867, value: TOTTO_LAND }],
    },
    'randolph': {
      relationships: wholeCakeRelationships.randolph,
      chronicle: wholeCakeChronicles.randolph,
      role: {
        it: 'Lanciere dei Pirati di Big Mom, in sella a una gru',
        en: 'Crane-riding spearman of the Big Mom Pirates',
      },
      log: {
        it: 'È un coniglio con il mantello e un cappello piumato, e attraversa la Foresta della Seduzione in sella a una gru così in fretta da cogliere di sorpresa gli intrusi. Mena una lancia a doppia lama e, quando la sua cavalcatura viene abbattuta, la scaglia dietro a chi scappa. Carrot, che lo affronta corpo a corpo, si accorge che non è un visone: non sa usare l’elettro.',
        en: 'He is a rabbit in a cape and a feathered hat, and he rides a crane through the Seducing Woods fast enough to take intruders by surprise. He swings a double-bladed spear and, when his mount is brought down, throws it after whoever is running. Carrot, who fights him hand to hand, notices that he is no mink: he cannot use electro.',
      },
      status: [{ episode: 792, chapter: 832, value: 'alive' }],
      affiliation: [
        {
          episode: 792,
          chapter: 832,
          factions: ['big-mom-pirates'],
          value: BIG_MOM_CREW,
        },
      ],
      epithet: [
        {
          episode: 792,
          value: { it: 'Cavaliere della gru', en: 'Crane Rider' },
        },
      ],
    },
    'zeus': {
      relationships: wholeCakeRelationships.zeus,
      chronicle: wholeCakeChronicles.zeus,
      role: [
        {
          episode: 806,
          chapter: 843,
          value: {
            it: 'Homie nuvola del tuono di Big Mom',
            en: 'Big Mom’s thundercloud homie',
          },
        },
        // Episode 865 has him agree to serve her. Chapter 890 ends on her threat,
        // before his answer: chapter 903 is the first to show him in her
        // Clima-Tact. One entry per source, so that chapters 890 to 902 are not
        // held below episode 865.
        {
          episode: 865,
          chapter: 903,
          source: 'episode',
          value: ZEUS_SERVES_NAMI,
        },
        {
          episode: 878,
          chapter: 903,
          source: 'chapter',
          value: ZEUS_SERVES_NAMI,
        },
        // Big Mom only catches him in chapter 985, episode 994. In chapter 988,
        // episode 998, he is hers again and attacks Nami.
        {
          episode: 998,
          chapter: 988,
          value: {
            it: 'Homie nuvola del tuono di Big Mom',
            en: 'Big Mom’s thundercloud homie',
          },
        },
        // She casts him off in chapter 1013, episode 1033.
        {
          episode: 1033,
          chapter: 1013,
          value: {
            it: 'Nuvola del tuono scartata da Big Mom',
            en: 'Thundercloud cast off by Big Mom',
          },
        },
        // In the Clima-Tact from chapter 1016, episode 1037; not forgiven yet.
        {
          episode: 1037,
          chapter: 1016,
          value: {
            it: 'Nuvola del tuono nel Clima-Tact di Nami',
            en: 'Thundercloud in Nami’s Clima-Tact',
          },
        },
        // Nami makes him her partner in chapter 1018, episode 1040.
        {
          episode: 1040,
          chapter: 1018,
          value: { it: 'Compagno di Nami', en: 'Nami’s partner' },
        },
      ],
      log: {
        it: 'È una nuvola temporalesca viva che fluttua accanto a Big Mom, una delle cose a cui lei ha dato voce e volto, e quando lei si infuria la tempesta è lui. Quando uno dei suoi generali dei dolci fu sconfitto, si racconta, la tempesta di Big Mom travolse subito i nemici, e a scatenarla c’erano lui e Prometheus, un sole vivo.',
        en: 'He is a living thundercloud who floats at Big Mom’s side, one of the things she has given a voice and a face to, and when she is angry he is the storm. When a Sweet Commander of hers was beaten, the story goes, her storm wrecked the enemy at once, with him and Prometheus, a living sun, behind it.',
      },
      status: [{ episode: 806, value: 'alive' }],
      affiliation: [
        {
          episode: 806,
          chapter: 843,
          factions: ['big-mom-pirates'],
          value: BIG_MOM_HOMIE,
        },
        // Ep 865 / ch 903, as his role. The Straw Hats never count him.
        {
          episode: 865,
          chapter: 903,
          source: 'episode',
          value: ZEUS_ONCE_OF_BIG_MOM,
        },
        {
          episode: 878,
          chapter: 903,
          source: 'chapter',
          value: ZEUS_ONCE_OF_BIG_MOM,
        },
        {
          episode: 998,
          chapter: 988,
          factions: ['big-mom-pirates'],
          value: {
            it: 'Di nuovo nei Pirati di Big Mom, homie di Big Mom',
            en: 'Big Mom Pirates again, Big Mom’s homie',
          },
        },
        // Ch 1013 / ep 1033: no longer needed in her crew.
        {
          episode: 1033,
          chapter: 1013,
          value: { it: 'Scartato da Big Mom', en: 'Cast off by Big Mom' },
        },
        {
          episode: 1037,
          chapter: 1016,
          value: {
            it: 'Nel Clima-Tact di Nami; un tempo dei Pirati di Big Mom',
            en: 'In Nami’s Clima-Tact; once of the Big Mom Pirates',
          },
        },
        {
          episode: 1040,
          chapter: 1018,
          value: {
            it: 'Compagno di Nami; un tempo dei Pirati di Big Mom',
            en: 'Nami’s partner; once of the Big Mom Pirates',
          },
        },
      ],
    },
    'prometheus': {
      relationships: wholeCakeRelationships.prometheus,
      chronicle: wholeCakeChronicles.prometheus,
      role: { it: 'Homie sole di Big Mom', en: 'Big Mom’s sun homie' },
      log: {
        it: 'È un sole vivo, una palla di fuoco con un volto, una delle cose a cui Big Mom ha dato voce. Quando uno dei suoi generali dei dolci fu sconfitto, si racconta, la tempesta di Big Mom travolse subito i nemici, e a scatenarla c’erano la nuvola del tuono Zeus e lui. Quando lei travolge la città in preda alla furia, lui cerca di fermarla.',
        en: 'He is a living sun, a ball of fire with a face, one of the things Big Mom has given a voice to. When a Sweet Commander of hers was beaten, the story goes, her storm wrecked the enemy at once, with Zeus the thundercloud and him behind it. During her rampage through the city he tries to stop her.',
      },
      status: [
        { episode: 806, value: 'alive' },
        // Owner ruling (#549): fate unknown after Big Mom’s fall, 1050/1077.
        { episode: 1077, chapter: 1050, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 806,
          chapter: 843,
          factions: ['big-mom-pirates'],
          value: BIG_MOM_HOMIE,
        },
      ],
    },
    'napoleon': {
      relationships: wholeCakeRelationships.napoleon,
      chronicle: wholeCakeChronicles.napoleon,
      role: { it: 'Homie bicorno di Big Mom', en: 'Big Mom’s bicorne homie' },
      log: {
        it: 'È il bicorno rosa che Big Mom porta in testa, un cappello con occhi e bocca, ed è una delle cose vive che la servono. È sulla sua testa quando lei entra nella Stanza del Tesoro per affrontare un intruso.',
        en: 'He is the pink bicorne Big Mom wears on her head, a hat with eyes and a mouth, and one of the living things that serve her. He is on her head when she comes into the Room of Treasure to face an intruder.',
      },
      status: [
        { episode: 816, chapter: 853, value: 'alive' },
        // Owner ruling (#549): fate unknown after Big Mom’s fall, 1050/1077.
        { episode: 1077, chapter: 1050, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 816,
          chapter: 853,
          factions: ['big-mom-pirates'],
          value: BIG_MOM_HOMIE,
        },
      ],
    },
    'lu-feld': {
      relationships: wholeCakeRelationships['lu-feld'],
      chronicle: wholeCakeChronicles['lu-feld'],
      role: {
        it: 'Re degli strozzini della malavita',
        en: 'Loan Shark King of the underworld',
      },
      log: {
        it: 'È uno dei pezzi grossi della malavita, il re degli strozzini, e lo chiamano il Dio dell’abbondanza. Arriva al Tea Party di Big Mom con un gruppo di ospiti della malavita, scambia insulti con un becchino all’ingresso e sale alla festa su una scala mobile di caramelle.',
        en: 'He is one of the bosses of the underworld, the Loan Shark King, and they call him the God of Fortune. He comes to Big Mom’s Tea Party with a group of underworld guests, trades insults with an undertaker on the way in, and rides up to the party on a candy escalator.',
      },
      status: [{ episode: 830, chapter: 860, value: 'alive' }],
      affiliation: [
        // Named among the Emperors in ch 861 / ep 830, as Stussy.
        {
          episode: 830,
          chapter: 860,
          source: 'chapter',
          value: {
            it: 'Malavita, re degli strozzini; Conglomerato Du Feld',
            en: 'Underworld, Loan Shark King; Lu Feld Conglomerate',
          },
        },
        {
          episode: 830,
          chapter: 861,
          factions: ['underworld-emperors'],
          value: {
            it: 'Signori della malavita, re degli strozzini; Conglomerato Du Feld',
            en: 'Emperors of the Underworld, Loan Shark King; Lu Feld Conglomerate',
          },
        },
      ],
      epithet: [
        {
          episode: 830,
          chapter: 860,
          value: { it: 'Dio dell’abbondanza', en: 'God of Fortune' },
        },
      ],
    },
    'jorul': {
      relationships: wholeCakeRelationships.jorul,
      chronicle: wholeCakeChronicles.jorul,
      role: { it: 'Eroe dei giganti', en: 'Hero of the giants' },
      log: {
        it: 'Nel ricordo è uno dei due ex capitani dei Pirati Giganti Guerrieri, un eroe a cui ogni gigante guarda con rispetto, con una barba che cade fino a terra come l’acqua. Arriva al villaggio con il vecchio compagno per dividere la semla con i bambini della Casa delle Pecorelle prima del digiuno.',
        en: 'In the memory he is one of the two former captains of the Giant Warrior Pirates, a hero every giant looks up to, with a beard that falls to the ground like water. He comes into the village with his old comrade to share semla with the children of the Sheep’s House before the fast.',
      },
      status: [
        { episode: 836, chapter: 866, value: 'unknown' },
        // Episode 837 adapts chapter 867: young Linlin deals him the fatal
        // blow.
        { episode: 837, chapter: 867, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 836,
          chapter: 866,
          formerFactions: ['giant-warrior-pirates'],
          value: {
            it: 'Pirati Giganti Guerrieri, ex capitano; Erbaf',
            en: 'Giant Warrior Pirates, former co-captain; Elbaph',
          },
        },
      ],
      origin: [
        {
          episode: 836,
          chapter: 866,
          place: 'elbaf-island',
          value: { it: 'Erbaf', en: 'Elbaph' },
        },
      ],
      epithet: [
        {
          episode: 836,
          chapter: 866,
          value: { it: 'Barba di Cascata', en: 'Waterfall Beard' },
        },
      ],
    },
    'gion': {
      relationships: wholeCakeRelationships.gion,
      chronicle: wholeCakeChronicles.gion,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È un viceammiraglio del quartier generale della Marina, conosciuta come Momousagi, e porta il cappotto sulle spalle come un mantello. Al Red Port rimprovera Garp perché non si preoccupa mentre due Imperatori danno la caccia a suo nipote. La Marina non interverrà, perché Wano è fuori dalla sua giurisdizione.',
        en: 'She is a vice admiral of Marine Headquarters, known as Momousagi, and wears her coat over her shoulders like a cape. At the Red Port she tells Garp off for not worrying while two Emperors go after his grandson. The Marines will not step in, since Wano lies outside their jurisdiction.',
      },
      status: [{ episode: 887, value: 'alive' }],
      affiliation: [
        {
          episode: 887,
          chapter: 907,
          factions: ['marines'],
          value: MARINE_VICE_ADMIRAL,
        },
      ],
      epithet: [{ episode: 887, value: { it: 'Momousagi', en: 'Momousagi' } }],
    },
    'tokikake': {
      relationships: wholeCakeRelationships.tokikake,
      chronicle: wholeCakeChronicles.tokikake,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È un viceammiraglio del quartier generale della Marina, conosciuto come Chaton, con un cappello di feltro e un cappotto a quadri. Al Red Port discute con Garp e Gion della possibilità che due Imperatori si alleino per uccidere il nipote di Garp, e resta per lo più tranquillo.',
        en: 'He is a vice admiral of Marine Headquarters, known as Chaton, in a fedora and a coat with a checked pattern. At the Red Port he discusses with Garp and Gion whether two Emperors will join forces to kill Garp’s grandson, and he stays mostly relaxed about it.',
      },
      status: [{ episode: 887, value: 'alive' }],
      affiliation: [
        {
          episode: 887,
          chapter: 907,
          factions: ['marines'],
          value: MARINE_VICE_ADMIRAL,
        },
      ],
      epithet: [{ episode: 887, value: { it: 'Chaton', en: 'Chaton' } }],
    },
  },
}
