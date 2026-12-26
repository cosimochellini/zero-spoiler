import { allied, inAlliance } from '~/data/series/one-piece/steps'

import type { OnePieceAffiliation, OnePieceSaga } from './saga'
import { wanoChronicles } from './wano.chronicle'
import { wanoRelationships } from './wano.relationships'

/**
 * The Wano Country saga, episodes 890 to 1085: a country closed to the
 * world, its samurai, its shogun, and the Emperor who owns it.
 */

const WANO = { it: 'Paese di Wano', en: 'Wano Country' }

const RED_SCABBARDS = {
  it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki',
  en: 'Nine Red Scabbards, retainer of the Kozuki family',
}

const TOBIROPPO = {
  it: 'Pirati delle Cento Bestie, Tobiroppo',
  en: 'Beasts Pirates, Tobiroppo',
}

const TOBIROPPO_ROLE = {
  it: 'Tobiroppo dei Pirati delle Cento Bestie',
  en: 'Beasts Pirates Tobiroppo',
}

/** Orochi's ninja, who join Kaido at 995/986. */
const ONIWABANSHU_NINJA: OnePieceAffiliation[] = [
  {
    episode: 928,
    chapter: 933,
    factions: ['orochi-oniwabanshu'],
    value: {
      it: 'Guardiani del cortile di Orochi, ninja',
      en: 'Orochi Oniwabanshu, ninja',
    },
  },
  {
    episode: 995,
    chapter: 986,
    factions: ['beasts-pirates'],
    value: {
      it: 'Pirati delle Cento Bestie; un tempo dei Guardiani del cortile di Orochi',
      en: 'Beasts Pirates; once of the Orochi Oniwabanshu',
    },
  },
]

export const wano: OnePieceSaga = {
  name: { it: 'Saga del Paese di Wano', en: 'Wano Country Saga' },
  entries: [
    {
      id: 'wano',
      kind: 'arc',
      revealedAtEpisode: 890,
      revealedAtChapter: 909,
      name: { it: 'Saga del Paese di Wano', en: 'Wano Country Saga' },
      // The country, named as the samurai Ryuma’s home.
      shortNames: {
        add: [{ episode: 345, chapter: 462, name: { it: 'Wano', en: 'Wano' } }],
      },
      summary: {
        it: 'Un paese chiuso al resto del mondo, con le sue regole, i suoi spadaccini e i suoi conti in sospeso.',
        en: 'A country closed to the rest of the world, with its own rules, its own swordsmen and its own unsettled debts.',
      },
      visual: { art: 'wano', tint: 'vermilion' },
    },
    {
      id: 'kuri',
      kind: 'place',
      revealedAtEpisode: 893,
      revealedAtChapter: 911,
      name: { it: 'Kuri', en: 'Kuri' },
      summary: {
        it: 'La regione di Wano dove Rufy approda da solo con la nave, una spiaggia sotto un bosco, dove una bambina con il suo cane gli conferma che è arrivato.',
        en: 'The region of Wano where Luffy washes up alone with the ship, a beach below a forest, where a girl with her dog tells him he has made it.',
      },
      visual: { art: 'kuri', tint: 'green' },
    },
    {
      id: 'tama',
      kind: 'character',
      // She gives her name on the beach: chapter 911 (pp. 5–6, 9–19) and
      // the end of episode 893. The rice and the river are episode 894
      // (chapter 911, pp. 12–18) and stay out of her texts; Amigasa Village
      // is the dated step, episode 894 / chapter 912.
      revealedAtEpisode: 893,
      revealedAtChapter: 911,
      name: { it: 'O-Tama', en: 'Tama' },
      summary: {
        it: 'Una bambina di Kuri che due uomini portano via in un sacco per qualcosa che ha detto, finché uno sconosciuto sulla spiaggia non interviene. Addomestica il loro babbuino con uno gnocco staccato dalla propria guancia.',
        en: 'A girl in Kuri whom two men carry off in a sack for something she said, until a stranger on the beach steps in. She tames their baboon with a dumpling pulled from her own cheek.',
      },
      visual: { art: 'tama', tint: 'pink' },
    },
    {
      id: 'tenguyama-hitetsu',
      kind: 'character',
      revealedAtEpisode: 894,
      revealedAtChapter: 913,
      name: { it: 'Tengu Yama Hitetsu', en: 'Tenguyama Hitetsu' },
      summary: {
        it: 'Il vecchio fabbro di spade del villaggio di Amigasa, che nasconde il volto dietro una maschera da tengu dal naso lungo e sguaina la spada contro lo sconosciuto che trova accanto alla scodella vuota di Tama.',
        en: 'The old swordsmith of Amigasa Village, who hides his face behind a long-nosed tengu mask and draws his sword on the stranger he finds beside Tama’s empty rice bowl.',
      },
      visual: { art: 'tenguyama-hitetsu', tint: 'red' },
    },
    {
      id: 'kiku',
      kind: 'character',
      revealedAtEpisode: 899,
      revealedAtChapter: 914,
      name: { it: 'Kiku', en: 'Kiku' },
      // The samurai she is. The manga tells it at chapter 948; in the anime
      // Hiyori says the name at 936 and Zoro takes it to be Kiku’s.
      shortNames: {
        add: [
          {
            episode: 936,
            chapter: 948,
            name: { it: 'Kikunojo', en: 'Kikunojo' },
          },
        ],
      },
      summary: {
        it: 'La cameriera di una casa da tè di Okobore, che rifiuta la proposta di matrimonio di uno yokozuna dicendogli che le loro condizioni sociali sono troppo diverse.',
        en: 'The waitress of a tea house in Okobore Town, who turns down a yokozuna’s offer of marriage by telling him their stations are too far apart.',
      },
      visual: { art: 'kiku', tint: 'ice' },
    },
    {
      id: 'ashura-doji',
      kind: 'character',
      revealedAtEpisode: 910,
      revealedAtChapter: 920,
      name: { it: 'Ashura Doji', en: 'Ashura Doji' },
      // The thief Holdem takes Luffy to work for. That he is Ashura Doji is
      // told at 912/924, his epithet’s step: before it the scan does not guard
      // the tie, because texts about the thief use the name.
      shortNames: {
        add: [
          {
            episode: 904,
            chapter: 916,
            name: { it: 'Shutenmaru', en: 'Shutenmaru' },
          },
        ],
      },
      summary: {
        it: 'L’uomo più pericoloso di Kuri ai tempi in cui la regione era una terra senza legge, capo dei suoi furfanti finché il figlio esiliato dello shogun non lo sconfisse.',
        en: 'The most dangerous man in Kuri back when the region was a lawless land, leader of its ruffians until the shogun’s exiled son beat him.',
      },
      visual: { art: 'ashura-doji', tint: 'vermilion' },
    },
    {
      id: 'page-one',
      kind: 'character',
      revealedAtEpisode: 923,
      revealedAtChapter: 929,
      name: { it: 'Page One', en: 'Page One' },
      // An ordinary word.
      shortNames: { drop: ['One'] },
      summary: {
        it: 'Uno dei Tobiroppo, i sei headliner più forti dei Pirati delle Cento Bestie, che entra nella Capitale fiorita insieme a X Drake, mandato a punire in modo esemplare chi ha sfidato la ciurma.',
        en: 'One of the Tobiroppo, the six strongest headliners of the Beasts Pirates, who walks into the Flower Capital beside X Drake, sent to make an example of whoever crossed the crew.',
      },
      visual: { art: 'page-one', tint: 'teal' },
    },
    {
      id: 'kurozumi-orochi',
      kind: 'character',
      revealedAtEpisode: 921,
      revealedAtChapter: 927,
      name: { it: 'Kurozumi Orochi', en: 'Kurozumi Orochi' },
      summary: {
        it: 'Lo shogun del Paese di Wano, che vive nella Capitale fiorita e governa con i pirati dell’Imperatore alle spalle, mentre i villaggi fuori fanno la fame.',
        en: 'The shogun of Wano Country, who lives in the Flower Capital and rules with the Emperor’s pirates behind him, while the villages outside go hungry.',
      },
      visual: { art: 'kurozumi-orochi', tint: 'violet' },
    },
    {
      id: 'shinobu',
      kind: 'character',
      revealedAtEpisode: 912,
      revealedAtChapter: 930,
      name: { it: 'Shinobu', en: 'Shinobu' },
      summary: {
        it: 'Una kunoichi veterana alleata dei Kozuki, che dice di eccellere nell’arte della seduzione.',
        en: 'A veteran kunoichi allied with the Kozuki, who says she excels in the art of seduction.',
      },
      visual: { art: 'shinobu', tint: 'lavender' },
    },
    {
      id: 'hyogoro',
      kind: 'character',
      revealedAtEpisode: 931,
      revealedAtChapter: 935,
      name: { it: 'Hyogoro', en: 'Hyogoro' },
      summary: {
        it: 'Un vecchio prigioniero del campo di Udon, conosciuto lì solo come il vecchio Hyo, che si rivela essere Hyogoro del Fiore, un tempo il boss della yakuza più potente di Wano.',
        en: 'An old prisoner of the Udon camp, known there only as Old Man Hyo, who turns out to be Hyogoro of the Flower, once the most powerful yakuza boss in Wano.',
      },
      visual: { art: 'hyogoro', tint: 'ocher' },
    },
    {
      id: 'queen',
      kind: 'character',
      revealedAtEpisode: 930,
      revealedAtChapter: 935,
      // "Queen" is a title: Otohime and Sora are queens long before the All-Star is met.
      commonWord: true,
      name: { it: 'Queen', en: 'Queen' },
      summary: {
        it: 'L’All-Star dei Pirati delle Cento Bestie che comanda il campo di prigionia di Udon, un omone con un braccio meccanico che sale su un palco a cantare e ballare per le sue guardie.',
        en: 'The Beasts Pirates All-Star who rules the Udon prison camp, a huge man with a mechanical arm who takes to a stage to sing and dance for his guards.',
      },
      visual: { art: 'queen', tint: 'yellow' },
    },
    {
      id: 'king',
      kind: 'character',
      revealedAtEpisode: 923,
      revealedAtChapter: 935,
      // "King" is in "King of the Pirates" from episode 1, so plain text is never scanned for it.
      commonWord: true,
      name: { it: 'King', en: 'King' },
      summary: {
        it: 'Un uomo mascherato dei Pirati delle Cento Bestie che Jack chiama fratello maggiore, che lo rimprovera perché le offerte di Kuri sono troppo scarse e litiga a insulti con un altro uomo dell’Imperatore.',
        en: 'A masked man of the Beasts Pirates whom Jack calls big brother, who scolds him because the offerings from Kuri are too low and trades insults with another of the Emperor’s men.',
      },
      visual: { art: 'king', tint: 'wine' },
    },
    {
      id: 'komurasaki',
      kind: 'character',
      revealedAtEpisode: 921,
      revealedAtChapter: 933,
      name: { it: 'Komurasaki', en: 'Komurasaki' },
      summary: {
        it: 'La cortigiana più famosa della Capitale fiorita, che sfila tra la folla e spenna gli uomini che si innamorano di lei.',
        en: 'The most celebrated courtesan of the Flower Capital, who parades through the crowd and fleeces the men who fall for her.',
      },
      visual: { art: 'komurasaki', tint: 'lavender' },
    },
    {
      id: 'toko',
      kind: 'character',
      revealedAtEpisode: 921,
      revealedAtChapter: 933,
      name: { it: 'O-Toko', en: 'Toko' },
      summary: {
        it: 'La bambina che fa da kamuro all’oiran della Capitale fiorita, e che continua a sorridere anche quando dei teppisti le fanno cadere a terra la scodella di soba.',
        en: 'The little girl who attends the Flower Capital’s oiran as her kamuro, and who keeps smiling even when thugs knock her bowl of soba to the ground.',
      },
      visual: { art: 'toko', tint: 'yellow' },
    },
    {
      id: 'kyoshiro',
      kind: 'character',
      revealedAtEpisode: 921,
      revealedAtChapter: 933,
      name: { it: 'Kyoshiro', en: 'Kyoshiro' },
      summary: {
        it: 'Il boss di una famiglia yakuza della Capitale fiorita, che cambia il denaro dello shogun.',
        en: 'The boss of a yakuza family in the Flower Capital, who changes the shogun’s money.',
      },
      visual: { art: 'kyoshiro', tint: 'blue' },
    },
    {
      id: 'shimotsuki-yasuie',
      kind: 'character',
      revealedAtEpisode: 939,
      revealedAtChapter: 943,
      name: { it: 'Shimotsuki Yasuie', en: 'Shimotsuki Yasuie' },
      summary: {
        it: 'Un vecchio del quartiere di Ebisu, chiamato Tonoyasu e amato da tutto il quartiere, che un tempo era il daimyo di Hakumai.',
        en: 'An old man from Ebisu Town, called Tonoyasu and loved by the whole town, who was once the daimyo of Hakumai.',
      },
      visual: { art: 'shimotsuki-yasuie', tint: 'ocher' },
    },
    {
      id: 'gyukimaru',
      kind: 'character',
      revealedAtEpisode: 934,
      revealedAtChapter: 943,
      name: { it: 'Gyukimaru', en: 'Gyukimaru' },
      // The fox he is.
      shortNames: {
        add: [
          {
            episode: 954,
            chapter: 953,
            name: { it: 'Onimaru', en: 'Onimaru' },
          },
        ],
      },
      summary: {
        it: 'Un uomo enorme che presidia il ponte di Oihagi con una naginata e ruba le spade agli spadaccini.',
        en: 'An enormous man who holds the Oihagi Bridge with a naginata and steals swords from swordsmen.',
      },
      visual: { art: 'gyukimaru', tint: 'red' },
    },
    {
      id: 'fukurokuju',
      kind: 'character',
      revealedAtEpisode: 934,
      revealedAtChapter: 943,
      name: { it: 'Fukurokuju', en: 'Fukurokuju' },
      summary: {
        it: 'Il capitano dei ninja dello shogun, un uomo alto e calvo con la testa allungata e il braccio sinistro tatuato, che a un’intrusa nel castello concede una sola possibilità di spiegarsi.',
        en: 'The captain of the shogun’s ninja, a tall bald man with an elongated head and a tattooed left arm, who gives an intruder in the castle one chance to explain herself.',
      },
      visual: { art: 'fukurokuju', tint: 'teal' },
    },
    {
      id: 'kawamatsu',
      kind: 'character',
      revealedAtEpisode: 936,
      revealedAtChapter: 946,
      name: { it: 'Kawamatsu', en: 'Kawamatsu' },
      summary: {
        it: 'Un prigioniero del campo di Udon, incatenato in una cella, che le guardie nutrono di pesce velenoso.',
        en: 'A prisoner of the Udon camp, chained in a cell, whom the guards feed poisonous fish.',
      },
      visual: { art: 'kawamatsu', tint: 'green' },
    },
    {
      id: 'rocks-d-xebec',
      kind: 'character',
      revealedAtEpisode: 958,
      revealedAtChapter: 957,
      name: { it: 'Rocks D. Xebec', en: 'Rocks D. Xebec' },
      summary: {
        it: 'Il capitano che un tempo riunì i pirati più pericolosi del mondo su una nave sola, e di cui il Governo ha cancellato il nome.',
        en: 'The captain who once gathered the world’s most dangerous pirates onto a single ship, and whose name the Government erased.',
      },
      visual: { art: 'rocks-d-xebec', tint: 'ivory' },
    },
    {
      id: 'kozuki-oden',
      kind: 'character',
      revealedAtEpisode: 960,
      revealedAtChapter: 960,
      name: { it: 'Kozuki Oden', en: 'Kozuki Oden' },
      summary: {
        it: 'Il daimyo di Kuri, un uomo enorme e sregolato che lasciò Wano per il mare e che vent’anni fa fu giustiziato davanti al suo paese.',
        en: 'The daimyo of Kuri, an enormous and ungovernable man who left Wano for the sea and was executed before his own country twenty years ago.',
      },
      visual: { art: 'kozuki-oden', tint: 'vermilion' },
    },
    {
      id: 'kozuki-toki',
      kind: 'character',
      revealedAtEpisode: 963,
      revealedAtChapter: 966,
      name: { it: 'Kozuki Toki', en: 'Kozuki Toki' },
      summary: {
        it: 'La donna venuta dal passato che sposò il daimyo di Kuri, capace di mandare sé stessa e gli altri avanti negli anni.',
        en: 'A woman from the past who married the daimyo of Kuri, able to send herself and others forward through the years.',
      },
      visual: { art: 'kozuki-toki', tint: 'pink' },
    },
    {
      id: 'kurozumi-higurashi',
      kind: 'character',
      revealedAtEpisode: 970,
      revealedAtChapter: 969,
      name: { it: 'Kurozumi Higurashi', en: 'Kurozumi Higurashi' },
      summary: {
        it: 'Una vecchia della famiglia Kurozumi che sta accanto a Orochi e, con il frutto Clone Clone, ha preso l’aspetto dello shogun Sukiyaki perché Orochi fosse nominato reggente.',
        en: 'An old woman of the Kurozumi family who stands at Orochi’s side and, with the Clone-Clone Fruit, took the shogun Sukiyaki’s shape to have Orochi named proxy.',
      },
      visual: { art: 'kurozumi-higurashi', tint: 'ocher' },
    },
    {
      id: 'kurozumi-semimaru',
      kind: 'character',
      revealedAtEpisode: 970,
      revealedAtChapter: 969,
      name: { it: 'Kurozumi Semimaru', en: 'Kurozumi Semimaru' },
      summary: {
        it: 'Un monaco Kurozumi che suona il biwa e alza davanti a Orochi una barriera invisibile contro cui la lama di Oden si ferma a mezz’aria.',
        en: 'A biwa-playing priest of the Kurozumi family who raises an invisible barrier in front of Orochi, against which Oden’s blade stops dead in mid-air.',
      },
      visual: { art: 'kurozumi-semimaru', tint: 'acid' },
    },
    {
      id: 'izo',
      kind: 'character',
      revealedAtEpisode: 970,
      revealedAtChapter: 971,
      name: { it: 'Izo', en: 'Izo' },
      summary: {
        it: 'Il figlio di un maestro di danza di Wano, che da bambino segue Oden, gli corre dietro fin sulla nave di Barbabianca e resta con quella ciurma quando Oden se ne va.',
        en: 'The son of a dance master from Wano, who follows Oden as a child, goes after him onto Whitebeard’s ship and stays with that crew when Oden leaves it.',
      },
      visual: { art: 'izo', tint: 'flamingo' },
    },
    {
      id: 'ulti',
      kind: 'character',
      revealedAtEpisode: 982,
      revealedAtChapter: 980,
      name: { it: 'Ulti', en: 'Ulti' },
      summary: {
        it: 'Una ragazza dei Tobiroppo con due corna e una mascherina rosa sulla bocca, che se la prende con chiunque la infastidisca, Kaido compreso.',
        en: 'A young woman of the Tobiroppo with two horns and a pink mask over her mouth, who snaps at anyone who annoys her, Kaido included.',
      },
      visual: { art: 'ulti', tint: 'violet' },
    },
    {
      id: 'whos-who',
      kind: 'character',
      revealedAtEpisode: 982,
      revealedAtChapter: 980,
      name: { it: 'Who’s Who', en: 'Who’s-Who' },
      // An ordinary word.
      shortNames: { drop: ['Who'] },
      summary: {
        it: 'Un uomo altissimo dei Tobiroppo con una maschera rossa con le corna e una sigaretta in bocca, che dice a Ulti e Page One di stare zitti quando si mettono a litigare.',
        en: 'A very tall man of the Tobiroppo in a red horned mask, a cigarette in his mouth, who tells Ulti and Page One to be quiet when they start arguing.',
      },
      visual: { art: 'whos-who', tint: 'sand' },
    },
    {
      id: 'black-maria',
      kind: 'character',
      revealedAtEpisode: 982,
      revealedAtChapter: 980,
      name: { it: 'Black Maria', en: 'Black Maria' },
      // The Yonta Maria Grand Fleet is Orlumbus’s.
      shortNames: { drop: ['Maria'] },
      summary: {
        it: 'Una donna altissima dei Tobiroppo in kimono nero con una lunga pipa in mano, a cui piace che Ulti non si tiri mai indietro.',
        en: 'An enormously tall woman of the Tobiroppo in a black kimono, a long pipe in her hand, who likes that Ulti never backs down.',
      },
      visual: { art: 'black-maria', tint: 'magenta' },
    },
    {
      id: 'sasaki',
      kind: 'character',
      revealedAtEpisode: 982,
      revealedAtChapter: 980,
      name: { it: 'Sasaki', en: 'Sasaki' },
      summary: {
        it: 'Un uomo dei Tobiroppo con un berretto militare con le corna e un mantello sulle spalle, che punzecchia Page One mentre i sei aspettano di essere chiamati.',
        en: 'A man of the Tobiroppo in a horned military cap and a cloak slung over his shoulders, who needles Page One while the six wait to be called.',
      },
      visual: { art: 'sasaki', tint: 'azure' },
    },
    {
      id: 'yamato',
      kind: 'character',
      revealedAtEpisode: 990,
      revealedAtChapter: 983,
      name: { it: 'Yamato', en: 'Yamato' },
      summary: {
        it: 'Il figlio dell’Imperatore che governa Wano, con una maschera da demone dalla lunga criniera blu e una mazza chiodata in mano, che mette fuori combattimento Ulti con la stessa mossa di suo padre e porta via Rufy, dicendo che lo stava aspettando.',
        en: 'The child of the Emperor who rules Wano, in a demon mask with a long blue mane and a studded club in hand, who knocks Ulti out with his father’s own move and carries Luffy off, saying he has been waiting for him.',
      },
      visual: { art: 'yamato', tint: 'ice' },
    },
    {
      id: 'bao-huang',
      kind: 'character',
      revealedAtEpisode: 985,
      revealedAtChapter: 979,
      name: { it: 'Bao Huang', en: 'Bao Huang' },
      summary: {
        it: 'Una headliner della ciurma dell’Imperatore, con una coda da scoiattolo e una maschera con un occhio disegnato sopra, che legge a Kaido il programma della serata.',
        en: 'A headliner of the Emperor’s crew, with a squirrel’s tail and a mask with one eye drawn on it, who reads Kaido the schedule for the night.',
      },
      visual: { art: 'bao-huang', tint: 'pink' },
    },
    {
      id: 'tsurujo',
      kind: 'character',
      revealedAtEpisode: 899,
      revealedAtChapter: 914,
      name: { it: 'O-Tsuru', en: 'Tsuru' },
      summary: {
        it: 'La proprietaria di una casa da tè di Okobore, con una gru d’oro appuntata tra i capelli, che ripaga lo spadaccino che l’ha salvata preparando la cura per una bambina avvelenata.',
        en: 'The owner of a tea house in Okobore Town, a golden crane pinned in her hair, who repays the swordsman who saved her by brewing the cure for a poisoned child.',
      },
      visual: { art: 'tsurujo', tint: 'azure' },
    },
    {
      id: 'holdem',
      kind: 'character',
      revealedAtEpisode: 901,
      revealedAtChapter: 915,
      name: { it: 'Holdem', en: 'Holdem' },
      summary: {
        it: 'Un headliner dei Pirati delle Cento Bestie a Bakura, con una testa di leone che gli spunta dalla pancia e fa di testa sua, che vuole sapere come una bambina abbia addomesticato un babbuino.',
        en: 'A Beasts Pirates headliner in Bakura Town, a lion’s head with a will of its own growing out of his belly, who wants to know how a little girl tamed a baboon.',
      },
      visual: { art: 'holdem', tint: 'orange' },
    },
    // Named at the Okobore tea house at 899, but filed at 902, his title
    // episode: nothing he has at 899 reads as him in a drawing, and 902 puts
    // him in the sumo ring. The tea house scene is told in his log (#271).
    {
      id: 'urashima',
      kind: 'character',
      revealedAtEpisode: 902,
      revealedAtChapter: 915,
      name: { it: 'Urashima', en: 'Urashima' },
      summary: {
        it: 'Un lottatore di sumo enorme, yokozuna della capitale, che corteggia la cameriera di una casa da tè vantando il proprio rango.',
        en: 'An enormous sumo wrestler, a yokozuna of the capital, who courts a tea house waitress by boasting of his rank.',
      },
      visual: { art: 'urashima', tint: 'flamingo' },
    },
    {
      id: 'speed',
      kind: 'character',
      revealedAtEpisode: 904,
      revealedAtChapter: 917,
      name: { it: 'Speed', en: 'Speed' },
      summary: {
        it: 'Una headliner dei Pirati delle Cento Bestie che dalla vita in giù è un cavallo, con occhi che vedono quasi tutto intorno a sé, e che sorveglia il cibo della fattoria di Bakura.',
        en: 'A Beasts Pirates headliner who is a horse from the waist down, with eyes that see nearly all the way round her, keeping watch over the food of the farm in Bakura Town.',
      },
      visual: { art: 'speed', tint: 'sand' },
    },
    {
      id: 'flower-capital',
      kind: 'place',
      revealedAtEpisode: 909,
      revealedAtChapter: 919,
      // Hitetsu names the Flower Capital as the one thriving place in Wano at 894.
      nameSaidAt: 894,
      name: { it: 'Capitale fiorita', en: 'Flower Capital' },
      summary: {
        it: 'L’unica città di Wano che prospera ancora, dove vive lo shogun, con strade di botteghe e scuole in cui i bambini imparano a lodare il paese chiuso.',
        en: 'The one city in Wano still thriving, where the shogun lives, with streets of shops and schools where the children are taught to praise the closed country.',
      },
      visual: { art: 'flower-capital', tint: 'pink' },
    },
    {
      id: 'kozuki-hiyori',
      kind: 'character',
      revealedAtEpisode: 910,
      revealedAtChapter: 920,
      name: { it: 'Kozuki Hiyori', en: 'Kozuki Hiyori' },
      summary: {
        it: 'La sorellina di Momonosuke, rimasta con la madre nel castello in fiamme vent’anni fa quando il fratello fu mandato via, e di cui da allora non si sa più nulla.',
        en: 'Momonosuke’s little sister, left behind with her mother in the burning castle twenty years ago when her brother was sent away, and not heard of since.',
      },
      visual: { art: 'kozuki-hiyori', tint: 'flamingo' },
    },
    {
      id: 'udon',
      kind: 'place',
      revealedAtEpisode: 916,
      revealedAtChapter: 924,
      name: { it: 'Udon', en: 'Udon' },
      summary: {
        it: 'La regione di Wano delle fabbriche d’armi e delle miniere, dove i prigionieri sono costretti ai lavori forzati e chi ha sfidato Kaido resta in cella finché non cede.',
        en: 'The Wano region of weapon factories and mines, worked by prisoners in forced labour, where anyone who defied Kaido stays in a cell until he gives in.',
      },
      visual: { art: 'udon', tint: 'blue' },
    },
    {
      id: 'onigashima',
      kind: 'place',
      revealedAtEpisode: 918,
      revealedAtChapter: 925,
      name: { it: 'Onigashima', en: 'Onigashima' },
      summary: {
        it: 'L’isola dove Kaido e i Pirati delle Cento Bestie hanno la loro base, così vicina a Wano che dalla costa quasi si vede, e dove finiscono le offerte di Kuri.',
        en: 'The island where Kaido and the Beasts Pirates keep their base, so close to Wano it can almost be seen from the shore, where the offerings from Kuri end up.',
      },
      visual: { art: 'onigashima', tint: 'violet' },
    },
    // Met as himself before the reveal: the orphan of Oden's flashback at
    // 960. That he is Kyoshiro is dated on both records at 976.
    {
      id: 'dobon',
      kind: 'character',
      revealedAtEpisode: 919,
      revealedAtChapter: 926,
      name: { it: 'Dobon', en: 'Dobon' },
      summary: {
        it: 'Un vicedirettore del campo di lavoro di Udon che sta seduto nella bocca di un enorme ippopotamo, e va su tutte le furie quando i prigionieri gli lasciano soltanto tre dango.',
        en: 'A vice warden of the Udon labour camp who sits inside the mouth of a huge hippo, and flies into a rage when the prisoners leave him only three dumplings.',
      },
      visual: { art: 'dobon', tint: 'pink' },
    },
    {
      id: 'daikoku',
      kind: 'character',
      revealedAtEpisode: 928,
      revealedAtChapter: 933,
      name: { it: 'Daikoku', en: 'Daikoku' },
      summary: {
        it: 'Un ninja enorme della guardia dello shogun, con un copricapo a corna di toro, che non muove un dito per fermare la furia del suo padrone finché nel castello c’è un intruso da prendere.',
        en: 'A huge ninja of the shogun’s guard in a bull-horned headpiece, who will not lift a finger to stop his master’s rampage while there is an intruder in the castle to catch.',
      },
      visual: { art: 'daikoku', tint: 'wine' },
    },
    {
      id: 'raijin',
      kind: 'character',
      revealedAtEpisode: 928,
      revealedAtChapter: 933,
      name: { it: 'Raijin', en: 'Raijin' },
      summary: {
        it: 'Un ninja della guardia dello shogun, con una maschera a occhiali di due colori e un anello di sfere di fuoco sulla schiena, che davanti a un fantasma è molto meno coraggioso che davanti a un intruso.',
        en: 'A ninja of the shogun’s guard in a two-coloured goggled mask, a ring of fireballs on his back, who is far less brave in front of a ghost than in front of an intruder.',
      },
      visual: { art: 'raijin', tint: 'yellow' },
    },
    {
      id: 'fujin',
      kind: 'character',
      revealedAtEpisode: 928,
      revealedAtChapter: 933,
      name: { it: 'Fujin', en: 'Fujin' },
      summary: {
        it: 'Un ninja della guardia dello shogun, con un elmo scuro, un alto codino arancione e una mantella gonfia dietro le spalle, che va a caccia in coppia con Raijin.',
        en: 'A ninja of the shogun’s guard with a dark helmet, a tall orange ponytail and a puffed-up cape swelling behind his shoulders, who hunts in a pair with Raijin.',
      },
      visual: { art: 'fujin', tint: 'teal' },
    },
    {
      id: 'alpacaman',
      kind: 'character',
      revealedAtEpisode: 929,
      revealedAtChapter: 934,
      name: { it: 'Alpacaman', en: 'Alpacaman' },
      summary: {
        it: 'Una guardia del campo di lavoro di Udon con la testa e il collo di un alpaca, che interroga i prigionieri sputando loro addosso e ricorda che cosa succede a chi reagisce.',
        en: 'A guard of the Udon labour camp with the head and neck of an alpaca, who questions the prisoners by spitting on them and reminds them what happens to anyone who hits back.',
      },
      visual: { art: 'alpacaman', tint: 'ivory' },
    },
    {
      id: 'daifugo',
      kind: 'character',
      revealedAtEpisode: 929,
      revealedAtChapter: 935,
      name: { it: 'Daifugo', en: 'Daifugo' },
      summary: {
        it: 'Un vicedirettore del campo di lavoro di Udon con una coda di scorpione, che picchia un vecchio prigioniero perché mangia dango che non ha guadagnato con il proprio lavoro.',
        en: 'A vice warden of the Udon labour camp with a scorpion’s tail, who beats an old prisoner for eating dumplings he did not earn with his own work.',
      },
      visual: { art: 'daifugo', tint: 'orange' },
    },
    {
      id: 'babanuki',
      kind: 'character',
      revealedAtEpisode: 930,
      revealedAtChapter: 935,
      name: { it: 'Babanuki', en: 'Babanuki' },
      summary: {
        it: 'Il direttore del campo di lavoro di Udon, un omone con una testa d’elefante che gli spunta dal petto e uno starnuto che esplode come una cannonata.',
        en: 'The warden of the Udon labour camp, a huge man with an elephant’s head growing out of his chest and a sneeze that goes off like a cannon.',
      },
      visual: { art: 'babanuki', tint: 'sand' },
    },
    {
      id: 'solitaire',
      kind: 'character',
      revealedAtEpisode: 930,
      revealedAtChapter: 935,
      name: { it: 'Solitaire', en: 'Solitaire' },
      summary: {
        it: 'Una vicedirettrice del campo di lavoro di Udon con sei braccia e una coda di scimmia, che scopre che dalla sua torre sono sparite le chiavi delle manette dei prigionieri.',
        en: 'A vice warden of the Udon labour camp with six arms and a monkey’s tail, who learns that the keys to the prisoners’ cuffs have gone missing from her tower.',
      },
      visual: { art: 'solitaire', tint: 'magenta' },
    },
    {
      id: 'shimotsuki-ushimaru',
      kind: 'character',
      revealedAtEpisode: 954,
      revealedAtChapter: 962,
      name: { it: 'Shimotsuki Ushimaru', en: 'Shimotsuki Ushimaru' },
      summary: {
        it: 'Il defunto daimyo di Ringo, che aveva una volpe come compagna.',
        en: 'The late daimyo of Ringo, who had a fox for a companion.',
      },
      visual: { art: 'shimotsuki-ushimaru', tint: 'blue' },
    },
    {
      id: 'denjiro',
      kind: 'character',
      revealedAtEpisode: 960,
      revealedAtChapter: 960,
      name: { it: 'Denjiro', en: 'Denjiro' },
      summary: {
        it: 'Un ragazzo sveglio della Capitale fiorita, con gli occhiali scuri e il codino, che si arrangia come può e imbroglia un bottegaio su una pentola.',
        en: 'A sharp youth of the Flower Capital, in dark glasses and a ponytail, who gets by as he can and cheats a shopkeeper over a pot.',
      },
      visual: { art: 'denjiro', tint: 'cyan' },
    },
    // Met as himself before the reveal: the shogun of Oden's flashback at
    // 960. That he is Tenguyama Hitetsu is dated on both records at 1080.
    {
      id: 'kozuki-sukiyaki',
      kind: 'character',
      revealedAtEpisode: 960,
      revealedAtChapter: 960,
      name: { it: 'Kozuki Sukiyaki', en: 'Kozuki Sukiyaki' },
      summary: {
        it: 'Lo shogun del Paese di Wano ai tempi della giovinezza di Oden, un uomo severo che ascolta l’elenco delle malefatte del figlio e manda l’avviso che lo ripudia.',
        en: 'The shogun of Wano in Oden’s youth, a stern man who hears out the list of his son’s misdeeds and sends the notice that disowns him.',
      },
      visual: { art: 'kozuki-sukiyaki', tint: 'ivory' },
    },
    {
      id: 'hatcha',
      kind: 'character',
      revealedAtEpisode: 987,
      revealedAtChapter: 981,
      name: { it: 'Hatcha', en: 'Hatcha' },
      summary: {
        it: 'Un gigante enorme dei Pirati delle Cento Bestie, che si getta sugli intrusi di Onigashima roteando una grande mazza chiodata.',
        en: 'An enormous giant of the Beasts Pirates, who charges the intruders on Onigashima swinging a huge spiked club.',
      },
      visual: { art: 'hatcha', tint: 'yellow' },
    },
    {
      id: 'hotei',
      kind: 'character',
      revealedAtEpisode: 995,
      revealedAtChapter: 986,
      name: { it: 'Hotei', en: 'Hotei' },
      summary: {
        it: 'Il capitano con gli occhiali scuri della squadra di samurai dello shogun, due spade alla cintura, che alla caduta del suo signore ha messo i suoi uomini al servizio dell’Imperatore.',
        en: 'The captain in dark glasses of the shogun’s samurai squad, two swords at his waist, who put his men at the Emperor’s service the moment his master fell.',
      },
      visual: { art: 'hotei', tint: 'acid' },
    },
    {
      id: 'fuga',
      kind: 'character',
      revealedAtEpisode: 1055,
      revealedAtChapter: 1030,
      // "Fuga" is Italian for escape: episode 56 is “Fuga dall’isola”.
      commonWord: true,
      name: { it: 'Fuga', en: 'Fuga' },
      summary: {
        it: 'Uno dei tre giganti enormi che mangiano e bevono in una sala della fortezza di Kaido mentre fuori infuria la battaglia, e che Scratchmen Apoo conta dalla sua parte quando propone un’alleanza a X Drake.',
        en: 'One of three enormous giants eating and drinking in a chamber of Kaido’s fortress while the battle rages outside, whom Scratchmen Apoo counts on his side as he offers X Drake an alliance.',
      },
      visual: { art: 'fuga', tint: 'orange' },
    },
    {
      id: 'kazenbo',
      kind: 'character',
      revealedAtEpisode: 1055,
      revealedAtChapter: 1030,
      name: { it: 'Kazenbo', en: 'Kazenbo' },
      summary: {
        it: 'Uno spettro gigantesco di fiamme disegnato da Kanjuro in punto di morte su richiesta di Orochi: il rancore ardente del clan Kurozumi, lasciato libero di attraversare i muri del castello.',
        en: 'A giant specter of flame drawn by the dying Kanjuro at Orochi’s request: the Kurozumi Clan’s burning grudge, set loose to walk through the castle walls.',
      },
      visual: { art: 'kazenbo', tint: 'vermilion' },
    },
    {
      id: 'shimotsuki-kozaburo',
      kind: 'character',
      revealedAtEpisode: 1060,
      revealedAtChapter: 1033,
      name: { it: 'Shimotsuki Kozaburo', en: 'Shimotsuki Kozaburo' },
      summary: {
        it: 'Il vecchio che passava le giornate in riva al mare nel villaggio natale di Zoro, e che si rivela il leggendario forgiatore di Wano, l’autore di Enma e della Wado Ichimonji.',
        en: 'The old man who spent his days by the sea in Zoro’s home village, and who turns out to be Wano’s legendary swordsmith, the maker of Enma and Wado Ichimonji.',
      },
      visual: { art: 'shimotsuki-kozaburo', tint: 'teal' },
    },
    {
      id: 'maha',
      kind: 'character',
      revealedAtEpisode: 1068,
      revealedAtChapter: 1041,
      name: { it: 'Maha', en: 'Maha' },
      summary: {
        it: 'Un agente mascherato del CP0, altissimo, con un cappello a cilindro e un lungo bastone stretto in entrambe le mani, che dà la caccia ai Cappello di Paglia nella fortezza di Kaido.',
        en: 'A very tall masked agent of CP0 in a high hat, a long stick held upright in both hands, who hunts the Straw Hats through Kaido’s fortress.',
      },
      visual: { art: 'maha', tint: 'ivory' },
    },
    {
      id: 'guernica',
      kind: 'character',
      revealedAtEpisode: 1080,
      revealedAtChapter: 1053,
      name: { it: 'Guernica', en: 'Guernica' },
      summary: {
        it: 'Un agente mascherato del CP0 con una bombetta bianca e una sciarpa a pois, che si infila nel duello tra Rufy e Kaido sul tetto della fortezza.',
        en: 'A masked CP0 agent in a white bowler hat and a dotted scarf, who breaks into the duel between Luffy and Kaido on the fortress roof.',
      },
      visual: { art: 'guernica', tint: 'wine' },
    },
    // Met as herself before the reveal: Kin'emon's flashback at 910 shows
    // her, a small child in silhouette, in the burning castle and names her
    // there ("Hiyori- sama !"); chapter 920 does the same. That she is the
    // oiran Komurasaki is dated on both records at 935.
  ],

  dossiers: {
    'tama': {
      chronicle: wanoChronicles.tama,
      relationships: wanoRelationships.tama,
      role: [
        { episode: 893, value: { it: 'Bambina di Kuri', en: 'Girl of Kuri' } },
        // Hitetsu tells the village's history: chapter 912, titled after it,
        // and episode 894.
        {
          episode: 894,
          chapter: 912,
          value: {
            it: 'Bambina del villaggio di Amigasa',
            en: 'Child of Amigasa Village',
          },
        },
      ],
      log: {
        it: 'Due uomini la portano via in un sacco per qualcosa che ha detto. Quando uno sconosciuto sulla spiaggia ne stende uno, lei esce dal sacco, colpisce l’altro e si arrende subito allo sconosciuto. Un frutto del diavolo le permette di staccarsi dalla guancia uno gnocco di miglio, e l’animale che lo mangia le obbedisce come se fosse addomesticato. Allo sconosciuto conferma che è arrivato nel Paese di Wano, nella regione di Kuri.',
        en: 'Two men carry her off in a sack for something she said. When a stranger on the beach knocks one of them down, she gets out of the sack, hits the other and surrenders to the stranger on the spot. A devil fruit lets her pull a millet dumpling out of her own cheek, and any animal that eats one follows her as if tamed. She tells the stranger he has reached Wano, in the region of Kuri.',
      },
      status: [
        { episode: 893, value: 'alive' },
        // Episode 900 adapts chapter 914: while Luffy and Zoro fight, the
        // Gifter Gazelleman snatches the sleeping Tama and runs off with her.
        { episode: 900, chapter: 914, value: 'captured' },
        // Episode 905 adapts chapter 917: Luffy pulls Tama out of the
        // lion's mouth on the Bakura rooftops and knocks Holdem out.
        { episode: 905, chapter: 917, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 893,
          factions: ['independent'],
          value: { it: 'Kuri, Paese di Wano', en: 'Kuri, Wano' },
        },
        {
          episode: 894,
          chapter: 912,
          factions: ['independent'],
          value: {
            it: 'Kuri, Paese di Wano, bambina del villaggio di Amigasa',
            en: 'Kuri, Wano, a child of Amigasa Village',
          },
        },
        // Her plan turns Kaido’s Gifters to the raid’s side.
        inAlliance({
          episode: 1019,
          chapter: 1004,
          value: {
            it: 'Kuri, Paese di Wano, bambina del villaggio di Amigasa',
            en: 'Kuri, Wano, a child of Amigasa Village',
          },
        }),
        {
          episode: 1083,
          chapter: 1056,
          factions: ['kozuki-family'],
          value: {
            it: 'Servitori dei Kozuki, allieva',
            en: 'Kozuki retainers, apprentice',
          },
        },
      ],
      origin: [{ episode: 893, value: WANO }],
      devilFruit: [{ episode: 893, value: ['millet-millet-fruit'] }],
    },
    'tenguyama-hitetsu': {
      relationships: wanoRelationships['tenguyama-hitetsu'],
      role: { it: 'Fabbro di spade', en: 'Swordsmith' },
      log: {
        it: 'Tama lo chiama maestro: intreccia cappelli per vivere e il giorno del suo compleanno compra il riso al mercato. Lui rientra, trova uno sconosciuto accanto alla scodella vuota, sguaina la spada e lo scaraventa fuori di casa, finché Tama non dice di avergli dato lei il riso. Racconta a Rufy che circa un anno fa X Drake ha distrutto Amigasa, e che quattro anni fa, durante una carestia, Ace è approdato lì ed è rimasto qualche settimana: da allora Tama lo aspetta. Quando Rufy dice che Ace è morto, lo rimprovera per averglielo detto così bruscamente.',
        en: 'Tama calls him her master: she weaves hats for a living, and on her birthday she buys rice at the market. He comes home to find a stranger beside the empty bowl, draws his sword and throws him out of the house, until Tama says she gave him the rice. He tells Luffy that X Drake destroyed Amigasa about a year ago, and that four years ago, in a famine, Ace washed ashore there and stayed a few weeks; Tama has been waiting for him ever since. When Luffy says that Ace is dead, he scolds him for telling her so bluntly.',
      },
      status: [{ episode: 894, value: 'alive' }],
      affiliation: [
        {
          episode: 894,
          value: {
            it: 'Fabbro del villaggio di Amigasa',
            en: 'Swordsmith of Amigasa Village',
          },
        },
        {
          episode: 1080,
          value: {
            it: 'Kozuki Sukiyaki, ex shogun del Paese di Wano',
            en: 'Kozuki Sukiyaki, former shogun of Wano',
          },
        },
      ],
      origin: [{ episode: 894, value: WANO }],
    },
    'kiku': {
      chronicle: wanoChronicles.kiku,
      relationships: wanoRelationships.kiku,
      role: [
        {
          episode: 899,
          chapter: 914,
          value: { it: 'Cameriera della casa da tè', en: 'Tea house waitress' },
        },
        // She came from twenty years ago with Kin’emon’s group, chapter 919,
        // episode 909; the Scabbards are named later, in chapter 939.
        {
          episode: 909,
          chapter: 919,
          value: {
            it: 'Compagna di Kin’emon giunta da vent’anni prima',
            en: 'Kin’emon’s companion from twenty years ago',
          },
        },
      ],
      log: {
        it: 'Serve in una casa da tè di Okobore. Un famoso yokozuna della capitale entra e insiste perché diventi sua moglie, promettendole che non dovrà più lavorare. Lei risponde che le loro condizioni sociali sono troppo diverse e gli chiede di ordinare qualcosa o di andarsene.',
        en: 'She serves at a tea house in Okobore Town. A famous yokozuna from the capital comes in and presses her to become his wife, promising that she would never have to work again. She answers that their stations are too far apart, and asks him to order something or leave.',
      },
      status: [{ episode: 899, value: 'alive' }],
      affiliation: [
        {
          episode: 899,
          chapter: 914,
          value: {
            it: 'Casa da tè di Okobore, cameriera',
            en: 'Tea house of Okobore Town, waitress',
          },
        },
        // Kin’emon tells how Oden’s retainers fled the execution, her among them.
        {
          episode: 910,
          chapter: 920,
          factions: ['kozuki-family'],
          value: {
            it: 'Samurai di Wano al servizio della famiglia Kozuki',
            en: 'Samurai of Wano, retainer of the Kozuki family',
          },
        },
        // She gets her part in the alliance's plan: ch 921 / ep 911.
        ...allied(
          {
            episode: 911,
            chapter: 921,
            factions: ['kozuki-family'],
            value: {
              it: 'Samurai di Wano al servizio della famiglia Kozuki',
              en: 'Samurai of Wano, retainer of the Kozuki family',
            },
          },
          {
            episode: 936,
            chapter: 939,
            factions: ['nine-red-scabbards', 'kozuki-family'],
            value: RED_SCABBARDS,
          },
        ),
      ],
      origin: [{ episode: 899, value: WANO }],
      epithet: [
        // Only the anime has Hiyori say it here; the manga waits for Udon,
        // chapter 948 (p. 16-17).
        {
          episode: 936,
          source: 'episode',
          value: { it: 'Kikunojo', en: 'Kikunojo' },
        },
        {
          episode: 948,
          chapter: 948,
          value: {
            it: 'Kikunojo della Neve Persistente',
            en: 'Kikunojo of the Lingering Snow',
          },
        },
      ],
    },
    'ashura-doji': {
      relationships: wanoRelationships['ashura-doji'],
      role: [
        {
          episode: 910,
          chapter: 920,
          value: {
            it: 'Capo dei furfanti di Kuri',
            en: 'Leader of the Kuri ruffians',
          },
        },
        // Named among the Nine Red Scabbards in chapter 939, episode 936.
        {
          episode: 936,
          chapter: 939,
          value: {
            it: 'Uno dei Nove Foderi Rossi',
            en: 'One of the Nine Red Scabbards',
          },
        },
      ],
      log: {
        it: 'Ai tempi in cui Kuri era una terra senza legge, dove criminali e ronin cacciati da casa si derubavano e si uccidevano a vicenda, era l’uomo più pericoloso della regione e ne guidava i furfanti. Poi il figlio dello shogun, bandito dalla Capitale fiorita per le sue risse, arrivò a Kuri, e i due si scontrarono quasi subito. Ebbe la peggio, e i furfanti che aveva guidato furono messi a lavorare per costruire la regione.',
        en: 'In the days when Kuri was a lawless land, where criminals and ronin driven from home robbed and killed one another, he was the most dangerous man in the region and led its ruffians. Then the shogun’s son, banished from the Flower Capital for his brawling, walked into Kuri, and the two clashed almost at once. He lost, and the ruffians he had led were put to work building the region instead.',
      },
      status: [
        { episode: 910, value: 'unknown' },
        // Episode 912 says the bandit Shutenmaru is he; the manga confirms it
        // only in chapter 924 (p. 8), so all of this waits for it (#2258).
        { episode: 912, chapter: 924, value: 'alive' },
        // Episode 1025 adapts chapter 1008: he takes the exploding Oden
        // out of the window.
        { episode: 1025, chapter: 1008, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 912,
          chapter: 924,
          factions: ['mt-atama-thieves'],
          value: {
            it: 'Briganti della Testa montuosa, capo',
            en: 'Mt. Atama Thieves, boss',
          },
        },
        {
          episode: 936,
          chapter: 939,
          factions: ['nine-red-scabbards', 'mt-atama-thieves'],
          value: {
            it: 'Nove Foderi Rossi; Briganti della Testa montuosa, capo',
            en: 'Nine Red Scabbards; Mt. Atama Thieves, boss',
          },
        },
        // He has refused Kin’emon since 918 / 925. At the graves he joins, and
        // his gang with him.
        inAlliance({
          episode: 950,
          chapter: 950,
          factions: ['nine-red-scabbards', 'kozuki-family', 'mt-atama-thieves'],
          value: {
            it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki; Briganti della Testa montuosa, capo',
            en: 'Nine Red Scabbards, retainer of the Kozuki family; Mt. Atama Thieves, boss',
          },
        }),
      ],
      origin: [{ episode: 910, value: WANO }],
      epithet: [
        {
          episode: 912,
          chapter: 924,
          value: { it: 'Shutenmaru', en: 'Shutenmaru' },
        },
      ],
    },
    'page-one': {
      chronicle: wanoChronicles['page-one'],
      relationships: wanoRelationships['page-one'],
      role: [
        { episode: 923, chapter: 929, value: TOBIROPPO_ROLE },
        // On the cover of chapter 1148: no episode adapts it yet.
        {
          episode: 1180,
          chapter: 1148,
          source: 'chapter',
          value: { it: 'Al seguito di Yamato', en: 'Yamato’s follower' },
        },
      ],
      log: {
        it: 'È uno dei Tobiroppo, i sei headliner più forti dei Pirati delle Cento Bestie, e viene mandato in missione insieme a X Drake, un altro dei sei. Quando Drake chiede perché per questo lavoro servano proprio loro due, Page One risponde che serve a dare una lezione esemplare: tutta Wano deve vedere che cosa succede a chi si mette contro la ciurma.',
        en: 'He is one of the Tobiroppo, the six strongest headliners of the Beasts Pirates, and he is sent out with X Drake, another of the six. When Drake asks why the job needs the two of them, Page One says it is to set an example: everyone in Wano should see what happens to anyone who crosses the crew.',
      },
      status: [
        { episode: 923, chapter: 929, value: 'alive' },
        // Who’s-Who’s men hold him down on the cover of chapter 1140 (at 1139 the
        // two are silhouettes); Yamato has freed them on that of 1145. No
        // episode adapts it yet.
        { episode: 1180, chapter: 1140, source: 'chapter', value: 'captured' },
        { episode: 1180, chapter: 1145, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 923,
          chapter: 929,
          factions: ['beasts-pirates'],
          value: TOBIROPPO,
        },
        // On the cover of chapter 1148: no episode adapts it yet.
        {
          episode: 1180,
          chapter: 1148,
          source: 'chapter',
          factions: ['independent'],
          value: {
            it: 'Al seguito di Yamato; un tempo Tobiroppo dei Pirati delle Cento Bestie',
            en: 'Yamato’s follower; once a Beasts Pirates Tobiroppo',
          },
        },
      ],
      // Ep 923 adapts ch. 929 p. 13-18: he shows the spinosaurus and it is
      // named on p. 17-18.
      devilFruit: [
        {
          episode: 923,
          chapter: 929,
          value: ['dragon-dragon-fruit-ancient-model-spinosaurus'],
        },
      ],
    },
    'kurozumi-orochi': {
      chronicle: wanoChronicles['kurozumi-orochi'],
      relationships: wanoRelationships['kurozumi-orochi'],
      role: { it: 'Shogun del Paese di Wano', en: 'Shogun of Wano' },
      log: {
        it: 'Tiene il cibo pulito per la capitale mentre le campagne bevono da un fiume avvelenato, e i suoi funzionari danno la caccia a chiunque parli male di lui. Vent’anni fa si è alleato con l’Imperatore per abbattere la famiglia Kozuki, e ora che quei vent’anni sono passati teme che i loro samurai tornino a prenderlo. Nel suo castello aspetta l’oiran più famosa della capitale, e l’ombra dietro la porta scorrevole ha più di una testa.',
        en: 'He keeps the clean food for the capital while the countryside drinks from a poisoned river, and his officials hunt down anyone heard speaking ill of him. Twenty years ago he and the Emperor joined forces to bring down the Kozuki family, and now that the twenty years are up he fears that their samurai will come back for him. In his castle he waits for the capital’s most famous oiran, and the shadow behind the sliding door has more than one head.',
      },
      status: [
        { episode: 921, chapter: 927, value: 'alive' },
        { episode: 994, chapter: 985, value: 'presumed-dead' },
        // Episode 1025 adapts chapter 1008: he sets the castle on fire, alive.
        { episode: 1025, chapter: 1008, value: 'alive' },
        // Episode 1026 adapts chapter 1009, where the Scabbards cut off his
        // heads and he collapses.
        { episode: 1026, chapter: 1009, value: 'presumed-dead' },
        // Episode 1051 adapts chapter 1026 (page 17), where he watches Jack
        // fall from a window, alive.
        { episode: 1051, chapter: 1026, value: 'alive' },
        // Episode 1075 adapts chapter 1048: Denjiro cuts off his last head.
        { episode: 1075, chapter: 1048, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 921,
          chapter: 927,
          factions: ['independent'],
          value: { it: 'Shogun del Paese di Wano', en: 'Shogun of Wano' },
        },
        // Shinobu names the family that rules with him.
        {
          episode: 931,
          chapter: 935,
          factions: ['kurozumi-family'],
          value: {
            it: 'Shogun del Paese di Wano; famiglia Kurozumi',
            en: 'Shogun of Wano; Kurozumi family',
          },
        },
        {
          episode: 1078,
          chapter: 1051,
          factions: ['independent'],
          value: { it: 'Deposto', en: 'Deposed' },
        },
      ],
      origin: [{ episode: 921, value: WANO }],
      devilFruit: [
        {
          episode: 927,
          chapter: 933,
          value: ['snake-snake-fruit-mythical-model-yamata-no-orochi'],
        },
      ],
    },
    'shinobu': {
      relationships: wanoRelationships.shinobu,
      role: [
        {
          episode: 912,
          chapter: 930,
          value: {
            it: 'Kunoichi alleata dei Kozuki',
            en: 'Kunoichi allied with the Kozuki',
          },
        },
        // She asks to serve them, and does, in chapter 973 (p. 5), episode 975.
        {
          episode: 975,
          chapter: 973,
          value: {
            it: 'Kunoichi al servizio dei Kozuki',
            en: 'Kunoichi in the Kozuki’s service',
          },
        },
      ],
      log: {
        it: 'Kin’emon la presenta come alleata mentre la ciurma si traveste per muoversi nel Paese di Wano. È una kunoichi, e dice di eccellere nell’arte della seduzione.',
        en: 'Kin’emon brings her in as an ally while the crew put on disguises to move about Wano. She is a kunoichi, and says she excels in the art of seduction.',
      },
      status: [{ episode: 912, value: 'alive' }],
      affiliation: [
        {
          episode: 912,
          chapter: 930,
          factions: ['ninja-pirate-mink-samurai-alliance'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai, kunoichi',
            en: 'Ninja-Pirate-Mink-Samurai Alliance, kunoichi',
          },
        },
        // She says in chapter 935 (p. 15), episode 931, that she left Fukurokuju.
        {
          episode: 931,
          chapter: 935,
          factions: ['ninja-pirate-mink-samurai-alliance'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai, kunoichi; un tempo dei Guardiani del cortile',
            en: 'Ninja-Pirate-Mink-Samurai Alliance, kunoichi; once of the Oniwabanshu',
          },
        },
        // The flashback shows her among the shogun’s ninja until she defies
        // Fukurokuju, at 974 / 972.
        {
          episode: 972,
          chapter: 970,
          factions: [
            'ninja-pirate-mink-samurai-alliance',
            'orochi-oniwabanshu',
          ],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai, kunoichi; un tempo dei Guardiani del cortile',
            en: 'Ninja-Pirate-Mink-Samurai Alliance, kunoichi; once of the Oniwabanshu',
          },
        },
        {
          episode: 974,
          chapter: 972,
          factions: ['ninja-pirate-mink-samurai-alliance'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai, kunoichi; un tempo dei Guardiani del cortile',
            en: 'Ninja-Pirate-Mink-Samurai Alliance, kunoichi; once of the Oniwabanshu',
          },
        },
        // She becomes a retainer.
        {
          episode: 975,
          chapter: 973,
          factions: ['ninja-pirate-mink-samurai-alliance', 'kozuki-family'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai, kunoichi, al servizio della famiglia Kozuki; un tempo dei Guardiani del cortile',
            en: 'Ninja-Pirate-Mink-Samurai Alliance, kunoichi, retainer of the Kozuki family; once of the Oniwabanshu',
          },
        },
        {
          episode: 1083,
          chapter: 1056,
          factions: ['kozuki-family'],
          value: {
            it: 'Kunoichi al servizio della famiglia Kozuki; un tempo dei Guardiani del cortile',
            en: 'Kunoichi, retainer of the Kozuki family; once of the Oniwabanshu',
          },
        },
      ],
      origin: [{ episode: 912, value: WANO }],
      devilFruit: [{ episode: 916, value: ['ripe-ripe-fruit'] }],
    },
    'hyogoro': {
      chronicle: wanoChronicles.hyogoro,
      relationships: wanoRelationships.hyogoro,
      role: { it: 'Vecchio capo della yakuza', en: 'Old yakuza boss' },
      log: {
        it: 'Nel campo di lavoro di Udon è solo un vecchio fragile che a stento trascina le sue pietre, finché un nuovo arrivato comincia a regalargli i suoi buoni pasto e lui si fa picchiare piuttosto che dire chi è stato. Vent’anni fa era lo yakuza più potente del paese, seguito dai capi di ogni regione, e si rifiutò di servire lo shogun.',
        en: 'In the Udon labour camp he is only a frail old man who can barely haul his stones, until a newcomer starts giving him his meal tickets and he takes a beating rather than say who. Twenty years ago he was the most powerful yakuza in the country, followed by the bosses of every region, and he refused to serve the shogun.',
      },
      status: [
        { episode: 931, value: 'imprisoned' },
        // Episode 949 adapts chapter 949: the prisoners turn on the Udon
        // wardens and beat Daifugo and Solitaire, and the mine is theirs.
        { episode: 949, chapter: 949, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 931,
          chapter: 935,
          value: {
            it: 'Prigioniero del campo di lavoro di Udon; un tempo capo della yakuza di Wano',
            en: 'Prisoner of the Udon labour camp; once boss of the Wano yakuza',
          },
        },
        // Episode 937 adapts chapter 940 (pages 10–17): told that the Kozuki
        // retainers are back, Hyogoro asks to join their cause.
        {
          episode: 937,
          chapter: 940,
          factions: ['ninja-pirate-mink-samurai-alliance'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai',
            en: 'Ninja-Pirate-Mink-Samurai Alliance',
          },
        },
        // The flashback names his family here and ends it with his capture.
        {
          episode: 960,
          chapter: 960,
          factions: ['ninja-pirate-mink-samurai-alliance', 'hyogoro-family'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai; un tempo capo della famiglia Hyogoro',
            en: 'Ninja-Pirate-Mink-Samurai Alliance; once head of the Hyogoro family',
          },
        },
        {
          episode: 971,
          chapter: 969,
          factions: ['ninja-pirate-mink-samurai-alliance'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai; un tempo capo della famiglia Hyogoro',
            en: 'Ninja-Pirate-Mink-Samurai Alliance; once head of the Hyogoro family',
          },
        },
        {
          episode: 1083,
          chapter: 1056,
          value: {
            it: 'Un tempo capo della famiglia Hyogoro',
            en: 'Once head of the Hyogoro family',
          },
        },
      ],
      origin: [{ episode: 931, value: WANO }],
      epithet: [
        {
          episode: 931,
          value: { it: 'Hyogoro del Fiore', en: 'Hyogoro of the Flower' },
        },
      ],
    },
    'queen': {
      chronicle: wanoChronicles.queen,
      relationships: wanoRelationships.queen,
      role: {
        it: 'All-Star dei Pirati delle Cento Bestie',
        en: 'Beasts Pirates All-Star',
      },
      log: {
        it: 'Governa il campo di Udon come uno spettacolo: arriva tra musica e guardie che lo acclamano, e si esibisce sul palco in un numero di canto e ballo. È uno dei tre All-Star dell’Imperatore, ha un braccio meccanico e porta una taglia che pochi al mondo raggiungono. Quando un prigioniero prova a scavalcare il muro, gli sguinzaglia dietro i suoi uomini.',
        en: 'He runs the Udon camp like a stage show: he arrives to music and cheering guards, and puts on a song-and-dance number on stage. He is one of the Emperor’s three All-Stars, with a mechanical arm and a bounty few men in the world reach. When a prisoner tries to climb the wall out, he sends his men after him.',
      },
      status: [
        { episode: 930, value: 'alive' },
        // Episode 1080 adapts chapter 1053: beaten, Queen is held in the old
        // Udon prison mine, and Ryokugyu orders the Marines to take him.
        { episode: 1080, chapter: 1053, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 930,
          chapter: 935,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, All-Star, padrone del campo di prigionia di Udon',
            en: 'Beasts Pirates, All-Star, master of the Udon prison camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, All-Star',
            en: 'Beasts Pirates, All-Star',
          },
        },
      ],
      epithet: [
        {
          episode: 930,
          value: { it: 'Queen la Peste', en: 'Queen the Plague' },
        },
      ],
      devilFruit: [
        {
          episode: 944,
          chapter: 945,
          value: ['dragon-dragon-fruit-ancient-model-brachiosaurus'],
        },
      ],
      bounty: [{ episode: 930, value: 1_320_000_000 }],
    },
    'king': {
      chronicle: wanoChronicles.king,
      relationships: wanoRelationships.king,
      // The anime drops chapter 925's caption: the rank waits for 985 there
      // and the epithet for 1046.
      role: {
        it: 'Ufficiale dei Pirati delle Cento Bestie',
        en: 'Beasts Pirates officer',
      },
      log: {
        it: 'Sta a Onigashima, il volto coperto da una maschera. Insieme a un altro dei grandi della ciurma rimprovera Jack, che lo chiama fratello maggiore, perché le offerte di Kuri sono troppo scarse. Poi i due si danno dell’idiota e del rifiuto a vicenda. Di lui si sanno il nome, la maschera e poco altro.',
        en: 'He keeps to Onigashima, his face hidden behind a mask. With another of the crew’s big men he scolds Jack, who calls him big brother, because the offerings from Kuri are too low. Then the two of them call each other an idiot and a piece of scum. His name, his mask and very little else are known.',
      },
      status: [
        { episode: 923, value: 'alive' },
        // Episode 1080 adapts chapter 1053: beaten, King is held in the old
        // Udon prison mine, and Ryokugyu orders the Marines to take him.
        { episode: 1080, chapter: 1053, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 923,
          factions: ['beasts-pirates'],
          value: { it: 'Pirati delle Cento Bestie', en: 'Beasts Pirates' },
        },
        // The manga calls him an All-Star in chapter 925's caption (pp. 16–17),
        // before his record opens at 935; the anime drops it. This entry is
        // the manga's alone, and its episode only orders it.
        {
          episode: 985,
          chapter: 935,
          source: 'chapter',
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, All-Star',
            en: 'Beasts Pirates, All-Star',
          },
        },
        {
          // He tells Who's-Who and Sasaki they want "our positions as the Lead Performers".
          episode: 985,
          chapter: 979,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, All-Star',
            en: 'Beasts Pirates, All-Star',
          },
        },
      ],
      origin: [
        {
          episode: 1049,
          value: { it: 'Lunaria, la Red Line', en: 'Lunaria, the Red Line' },
        },
      ],
      epithet: [
        {
          // Marco: "King the 'Wildfire,' huh?"
          episode: 1046,
          chapter: 1022,
          value: { it: 'King l’Incendio', en: 'King the Wildfire' },
        },
      ],
      devilFruit: [
        {
          episode: 924,
          value: ['dragon-dragon-fruit-ancient-model-pteranodon'],
        },
      ],
    },
    'komurasaki': {
      relationships: wanoRelationships.komurasaki,
      role: {
        it: 'Oiran della Capitale fiorita',
        en: 'Oiran of the Flower Capital',
      },
      log: {
        it: 'Quando esce dalla casa di piacere la città intera si ferma a guardarla, e c’è chi si rovina per lei. A un uomo ha promesso che avrebbero vissuto insieme se avesse pagato la sua libertà, poi ha speso tutto il denaro. Quando lui e altri due provano a ucciderla per strada, vengono fermati, e lei non nasconde di averli usati. Una bambina le fa da assistente.',
        en: 'When she leaves the pleasure house the whole city stops to watch, and there are men who ruin themselves for her. She promised one of them a life together if he paid for her freedom, then spent all the money. When he and two others try to kill her in the street, they are stopped, and she does not hide that she used them. A small girl works as her attendant.',
      },
      status: [
        { episode: 921, value: 'alive' },
        // Episode 928 adapts chapter 933: Kyoshiro cuts Komurasaki down in
        // front of Orochi, and the whole banquet takes her for dead.
        { episode: 928, chapter: 933, value: 'presumed-dead' },
        // Episode 935 adapts chapter 938: Komurasaki tends Zoro's wound in
        // a cottage in Ringo and tells him she is Hiyori.
        { episode: 935, chapter: 938, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 921,
          value: {
            it: 'Capitale fiorita, oiran di rango più alto',
            en: 'The Flower Capital, top oiran',
          },
        },
        {
          episode: 935,
          chapter: 938,
          value: { it: 'Famiglia Kozuki, Hiyori', en: 'Kozuki family, Hiyori' },
        },
      ],
      origin: [{ episode: 921, value: WANO }],
    },
    'toko': {
      relationships: wanoRelationships.toko,
      role: { it: 'Kamuro di Komurasaki', en: 'Komurasaki’s kamuro' },
      log: {
        it: 'Fa da kamuro a Komurasaki, la cortigiana più famosa della capitale. Arriva tardi al lavoro perché voleva assaggiare la soba del banco di Sanji, e quando dei teppisti le fanno cadere la scodella continua a sorridere; Sanji le dà la soba che gli è rimasta. Scherza sul fatto che con una “O” davanti il suo nome vuol dire “uomo”, anche se lei è una bambina, poi corre a raggiungere il corteo.',
        en: 'She serves as kamuro to Komurasaki, the most famous courtesan in the capital. She is late for work because she wanted to try the soba at Sanji’s stand, and when thugs knock her bowl to the ground she keeps smiling; Sanji gives her the soba he has left. She jokes that with an “O” in front her name means “man”, though she is a girl, then runs off to join the procession.',
      },
      status: [{ episode: 921, value: 'alive' }],
      affiliation: [
        {
          episode: 921,
          value: {
            it: 'Capitale fiorita, kamuro al servizio di Komurasaki',
            en: 'The Flower Capital, kamuro attending Komurasaki',
          },
        },
        {
          episode: 939,
          chapter: 943,
          value: { it: 'Figlia di Yasuie', en: 'Yasuie’s daughter' },
        },
      ],
      origin: [{ episode: 921, value: WANO }],
    },
    'kyoshiro': {
      relationships: wanoRelationships.kyoshiro,
      role: {
        it: 'Capo della famiglia Kyoshiro',
        en: 'Boss of the Kyoshiro family',
      },
      log: {
        it: 'Comanda la famiglia yakuza che porta il suo nome e gestisce il denaro dello shogun. I suoi uomini pretendono soldi da chi vende per strada. Quando un cuoco di soba li sconfigge, lui non si scompone, e fa chiedere ai pirati di Kaido dei sicari per dare la caccia al cuoco.',
        en: 'He runs the yakuza family that bears his name and handles the shogun’s money. His men demand payment from people who sell in the street. When a soba cook beats them, he is unmoved, and sends word to Kaido’s pirates asking for assassins to go after the cook.',
      },
      status: [{ episode: 921, value: 'alive' }],
      affiliation: [
        {
          episode: 921,
          chapter: 933,
          factions: ['kyoshiro-family'],
          value: {
            it: 'Famiglia Kyoshiro, boss, cambiavalute di Orochi',
            en: 'Kyoshiro family, boss, Orochi’s money changer',
          },
        },
        // Each of his two records stands in the groups of its own name (#2017):
        // the Scabbards and the Kozuki are on `denjiro`.
        {
          episode: 976,
          chapter: 973,
          factions: ['kyoshiro-family'],
          value: {
            it: 'Famiglia Kyoshiro, boss; il samurai Denjiro',
            en: 'Kyoshiro family, boss; the samurai Denjiro',
          },
        },
      ],
      origin: [{ episode: 921, value: WANO }],
      epithet: [
        { episode: 976, chapter: 973, value: { it: 'Denjiro', en: 'Denjiro' } },
      ],
    },
    'shimotsuki-yasuie': {
      relationships: wanoRelationships['shimotsuki-yasuie'],
      role: { it: 'Ex daimyo di Hakumai', en: 'Former daimyo of Hakumai' },
      log: {
        it: 'Nel quartiere di Ebisu, la borgata povera alle porte della Capitale fiorita, tutti lo chiamano Tonoyasu. Per vivere fa il giullare, e il denaro che ha lo lascia ai malati e a chi ha fame, mentre lui mangia poco. Accompagna Zoro fino a Ebisu e più tardi lascia agli amici di Zoro una casa vuota del quartiere. Quando dichiara di essere un ladro ricercato, viene arrestato e legato a una croce per essere giustiziato nella capitale, e si scopre che Tonoyasu è un nome falso: è Shimotsuki Yasuie, un tempo daimyo di Hakumai.',
        en: 'In Ebisu Town, a poor neighbourhood just outside the Flower Capital, everyone calls him Tonoyasu. He makes his living as a male geisha, and the money he has he leaves to the sick and the hungry, though he eats little himself. He takes Zoro to Ebisu Town and later lets Zoro’s friends stay in an empty house there. When he claims to be a wanted thief, he is arrested and tied to a cross for execution in the capital, and it comes out that Tonoyasu is a false name: he is Shimotsuki Yasuie, once the daimyo of Hakumai.',
      },
      status: [
        { episode: 939, chapter: 943, value: 'alive' },
        // Shot at 940 (chapter 942); pinned at the record's own chapter, which
        // is later.
        { episode: 940, chapter: 943, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 939,
          chapter: 943,
          value: {
            it: 'Ex daimyo di Hakumai; Tonoyasu del quartiere di Ebisu',
            en: 'Former daimyo of Hakumai; Tonoyasu of Ebisu Town',
          },
        },
        // Chapter 953 names the family that ruled Hakumai, episode 965 only
        // later: one entry for each, so the pair does not anchor the chapter
        // table.
        {
          episode: 954,
          chapter: 953,
          source: 'chapter',
          factions: ['shimotsuki-family'],
          value: {
            it: 'Famiglia Shimotsuki, ex daimyo di Hakumai; Tonoyasu del quartiere di Ebisu',
            en: 'Shimotsuki family, former daimyo of Hakumai; Tonoyasu of Ebisu Town',
          },
        },
        {
          episode: 965,
          source: 'episode',
          factions: ['shimotsuki-family'],
          value: {
            it: 'Famiglia Shimotsuki, ex daimyo di Hakumai; Tonoyasu del quartiere di Ebisu',
            en: 'Shimotsuki family, former daimyo of Hakumai; Tonoyasu of Ebisu Town',
          },
        },
      ],
      origin: [{ episode: 939, value: WANO }],
      epithet: [
        {
          episode: 939,
          chapter: 943,
          value: { it: 'Tonoyasu', en: 'Tonoyasu' },
        },
      ],
    },
    // Onimaru gets no record of his own: he is named only at the reveal
    // (954), when the bridge monk turns back into Ushimaru's fox, so a
    // second record would announce the reveal by appearing. The name is a
    // dated epithet and affiliation here instead, like Denjiro's on kyoshiro.
    'gyukimaru': {
      relationships: wanoRelationships.gyukimaru,
      role: { it: 'Ladro di spade', en: 'Sword thief' },
      log: {
        it: 'Sta in piedi sul ponte di Oihagi con una naginata, e assale gli spadaccini per prendersi le loro spade. Sulla schiena porta un gran numero di armi. Combatte bene, e tiene testa a Zoro.',
        en: 'He stands on the Oihagi Bridge with a naginata, and attacks swordsmen to take their swords. On his back he carries a great many weapons. He fights well, and holds his own against Zoro.',
      },
      status: [{ episode: 934, value: 'alive' }],
      affiliation: [
        {
          episode: 934,
          chapter: 943,
          value: {
            it: 'Ponte di Oihagi, ladro di armi',
            en: 'Oihagi Bridge, robber of weapons',
          },
        },
        // Chapter 953 names the daimyo’s family as well; the anime only at 965.
        {
          episode: 954,
          source: 'episode',
          value: {
            it: 'Onimaru, la volpe del daimyo di Ringo, a guardia delle tombe della regione',
            en: 'Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
          },
        },
        {
          episode: 954,
          chapter: 953,
          source: 'chapter',
          factions: ['shimotsuki-family'],
          value: {
            it: 'Famiglia Shimotsuki, Onimaru, la volpe del daimyo di Ringo, a guardia delle tombe della regione',
            en: 'Shimotsuki family, Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
          },
        },
        {
          episode: 965,
          source: 'episode',
          factions: ['shimotsuki-family'],
          value: {
            it: 'Famiglia Shimotsuki, Onimaru, la volpe del daimyo di Ringo, a guardia delle tombe della regione',
            en: 'Shimotsuki family, Onimaru, fox of the daimyo of Ringo, guardian of the region’s graves',
          },
        },
      ],
      origin: [{ episode: 934, value: WANO }],
      epithet: [
        { episode: 954, chapter: 953, value: { it: 'Onimaru', en: 'Onimaru' } },
      ],
    },
    'fukurokuju': {
      relationships: wanoRelationships.fukurokuju,
      role: [
        {
          episode: 934,
          chapter: 943,
          value: {
            it: 'Capo dei Guardiani del cortile',
            en: 'Leader of the Oniwabanshu',
          },
        },
        {
          episode: 995,
          chapter: 986,
          value: {
            it: 'Ninja dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates ninja',
          },
        },
        {
          episode: 1025,
          chapter: 1008,
          value: {
            it: 'Ninja al fianco di Orochi',
            en: 'Ninja at Orochi’s side',
          },
        },
        {
          episode: 1075,
          chapter: 1048,
          value: {
            it: 'Ex capo dei Guardiani del cortile',
            en: 'Former leader of the Oniwabanshu',
          },
        },
      ],
      log: {
        it: 'Guida i Guardiani del cortile, i ninja al servizio dello shogun Orochi, e lo serve da quando Orochi ha preso il potere. Shinobu era una dei suoi ninja e se n’è andata. Quando i suoi uomini sorprendono Robin a frugare in una stanza del castello durante un banchetto, le concede una sola possibilità di dire chi è e perché si trova lì, e le promette una morte rapida se dice la verità. Lei dà un nome falso, e quando i ninja la colpiscono la donna che hanno preso si sfalda: era una copia. I ninja si sparpagliano a cercare quella vera senza disturbare il banchetto.',
        en: 'He leads the Oniwabanshu, the ninja who serve the shogun Orochi, and has served him since Orochi took power. Shinobu was one of his ninja and left. When his men catch Robin searching a room of the castle during a banquet, he gives her one chance to say who she is and why she is there, and promises her a quick death if she tells the truth. She gives a false name, and when his ninja strike, the woman they have caught falls apart: she was a double. The ninja spread out to find the real one without disturbing the banquet.',
      },
      status: [{ episode: 934, value: 'alive' }],
      affiliation: [
        {
          episode: 934,
          chapter: 943,
          factions: ['orochi-oniwabanshu'],
          value: {
            it: 'Guardiani del cortile di Orochi, capo',
            en: 'Orochi Oniwabanshu, leader',
          },
        },
        {
          episode: 995,
          chapter: 986,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie; un tempo capo dei Guardiani del cortile di Orochi',
            en: 'Beasts Pirates; once leader of the Orochi Oniwabanshu',
          },
        },
        // Orochi is alive and Fukurokuju is back with him (ch. 1008, ep 1025).
        {
          episode: 1025,
          chapter: 1008,
          value: {
            it: 'Di nuovo al fianco di Orochi',
            en: 'At Orochi’s side again',
          },
        },
        // Orochi dies (ch. 1048, ep 1075).
        {
          episode: 1075,
          chapter: 1048,
          value: {
            it: 'Un tempo capo dei Guardiani del cortile di Orochi',
            en: 'Once leader of the Orochi Oniwabanshu',
          },
        },
      ],
      origin: [{ episode: 934, value: WANO }],
    },
    'kawamatsu': {
      relationships: wanoRelationships.kawamatsu,
      role: [
        {
          episode: 936,
          chapter: 946,
          // Hiyori names him a Scabbard in chapter 939, below his record's
          // chapter, and episode 936 is his record's own episode: both facts
          // hold from his threshold.
          value: {
            it: 'Prigioniero di Udon, uno dei Nove Foderi Rossi',
            en: 'Prisoner of Udon, one of the Nine Red Scabbards',
          },
        },
        // He breaks out of the cell in chapter 948, the pair of his status,
        // so he is no longer a prisoner.
        {
          episode: 948,
          chapter: 948,
          value: {
            it: 'Uno dei Nove Foderi Rossi',
            en: 'One of the Nine Red Scabbards',
          },
        },
      ],
      log: {
        it: 'È incatenato in una cella della prigione di Udon. Le guardie gli danno pesce velenoso, e lui è ancora vivo. Quando una di loro attacca Rufy, appena arrivato, lui le sputa una lisca nel collo. Raizo lo ritrova lì e scopre che il suo vecchio compagno non è morto.',
        en: 'He is chained in a cell of the Udon jail. The guards feed him poisonous fish, and he is still alive. When one of them attacks Luffy, who has only just been brought in, he spits a fish bone into the man’s neck. Raizo finds him there, and learns that his old comrade is not dead.',
      },
      status: [
        { episode: 936, value: 'imprisoned' },
        // Episode 948 adapts chapter 948: Raizo throws Kawamatsu his sword
        // and the key to his cuffs, and he fights his way out of the cell.
        { episode: 948, chapter: 948, value: 'alive' },
      ],
      affiliation: [
        // Hiyori names him a Scabbard in ch 939 / ep 936, below his record’s
        // chapter, and he breaks out in ch 948 / ep 948: as his role.
        {
          episode: 936,
          chapter: 946,
          factions: ['nine-red-scabbards', 'kozuki-family'],
          value: {
            it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki; prigioniero del campo di lavoro di Udon',
            en: 'Nine Red Scabbards, retainer of the Kozuki family; prisoner of the Udon labour camp',
          },
        },
        ...allied({
          episode: 948,
          chapter: 948,
          factions: ['nine-red-scabbards', 'kozuki-family'],
          value: RED_SCABBARDS,
        }),
      ],
      origin: [{ episode: 936, value: WANO }],
      epithet: [
        {
          episode: 936,
          value: { it: 'Kawamatsu il Kappa', en: 'Kawamatsu the Kappa' },
        },
      ],
    },
    'rocks-d-xebec': {
      relationships: wanoRelationships['rocks-d-xebec'],
      role: {
        it: 'Capitano dei Pirati Rocks',
        en: 'Captain of the Rocks Pirates',
      },
      log: {
        it: 'Un vecchio grand’ammiraglio racconta di una ciurma che un tempo metteva insieme uomini che oggi sono leggende, e del capitano che li teneva tutti sotto di sé. Voleva prendersi il mondo, e la sua storia finisce su un’isola chiamata God Valley, dove qualcuno lo ferma. Il Governo Mondiale ha fatto sparire quel nome da ogni documento.',
        en: 'A retired fleet admiral tells of a crew that once held men who are legends today, and of the captain who kept every one of them under him. He meant to take the world, and his story ends on an island called God Valley, where somebody stopped him. The World Government struck his name out of every record it keeps.',
      },
      status: [{ episode: 958, chapter: 957, value: 'deceased' }],
      affiliation: [
        {
          episode: 958,
          chapter: 957,
          factions: ['rocks-pirates'],
          value: { it: 'Pirati Rocks, capitano', en: 'Rocks Pirates, captain' },
        },
        {
          episode: 1180,
          chapter: 1159,
          source: 'chapter',
          factions: ['rocks-pirates', 'davy-family'],
          value: {
            it: 'Pirati Rocks, capitano; Famiglia Davy',
            en: 'Rocks Pirates, captain; Davy family',
          },
        },
      ],
      // Chapter 1159 (p. 13-14): he tells Harald that God Valley is home. No
      // episode adapts it yet.
      origin: [
        {
          episode: 1180,
          chapter: 1159,
          source: 'chapter',
          value: { it: 'God Valley, West Blue', en: 'God Valley, West Blue' },
        },
      ],
    },
    'kozuki-oden': {
      chronicle: wanoChronicles['kozuki-oden'],
      relationships: wanoRelationships['kozuki-oden'],
      role: { it: 'Daimyo di Kuri', en: 'Daimyo of Kuri' },
      log: {
        it: 'A Wano lo ricordano come un disastro: portava via le donne, si azzuffava e metteva in imbarazzo il castello di suo padre, e la gente di Kuri lo adorava lo stesso. Prese il mare con la ciurma di Barbabianca e poi con quella del Re dei Pirati, e tornò a casa. Vent’anni fa lo giustiziarono nella capitale.',
        en: 'Wano remembers him as a walking disaster: he carried off women, he brawled and he shamed his father’s castle, and the people of Kuri loved him all the same. He took to the sea with Whitebeard’s crew and then with the King of the Pirates, and came home. Twenty years ago they executed him in the capital.',
      },
      status: [{ episode: 960, chapter: 960, value: 'deceased' }],
      affiliation: [
        // Dead when his record opens: a former member of all three.
        {
          episode: 960,
          chapter: 960,
          factions: ['kozuki-family', 'whitebeard-pirates', 'roger-pirates'],
          value: {
            it: 'Famiglia Kozuki, daimyo di Kuri; Pirati di Barbabianca, comandante della seconda divisione; Pirati di Roger',
            en: 'Kozuki family, daimyo of Kuri; Whitebeard Pirates, second division commander; Roger Pirates',
          },
        },
      ],
      origin: [{ episode: 960, value: WANO }],
    },
    'kozuki-toki': {
      relationships: wanoRelationships['kozuki-toki'],
      role: { it: 'Moglie di Oden', en: 'Oden’s wife' },
      log: {
        it: 'Una banda l’ha messa alle strette su un’isola quando Oden, in mare, sente le sue grida, viene a riva e mette tutti in fuga. Il suo frutto del diavolo manda le persone avanti nel tempo. Sposa Oden, il daimyo di Kuri.',
        en: 'A gang has cornered her on an island when Oden, out at sea, hears her scream, comes ashore and scares them off. Her devil fruit sends people forward through time. She marries Oden, the daimyo of Kuri.',
      },
      status: [{ episode: 963, value: 'deceased' }],
      affiliation: [
        // The manga’s record opens at 966, with the line below.
        {
          episode: 963,
          source: 'episode',
          factions: ['kozuki-family'],
          value: {
            it: 'Famiglia Kozuki, moglie di Oden',
            en: 'Kozuki family, Oden’s wife',
          },
        },
        {
          episode: 964,
          source: 'episode',
          factions: ['kozuki-family', 'whitebeard-pirates'],
          value: {
            it: 'Famiglia Kozuki, moglie di Oden; un tempo a bordo con i Pirati di Barbabianca',
            en: 'Kozuki family, Oden’s wife; once aboard with the Whitebeard Pirates',
          },
        },
        {
          episode: 966,
          chapter: 966,
          factions: ['kozuki-family', 'whitebeard-pirates', 'roger-pirates'],
          value: {
            it: 'Famiglia Kozuki, moglie di Oden; un tempo a bordo con i Pirati di Barbabianca e i Pirati di Roger',
            en: 'Kozuki family, Oden’s wife; once aboard with the Whitebeard Pirates and the Roger Pirates',
          },
        },
      ],
      origin: [
        // Episode 964 adapts chapters 964-965: her age, and her parents' country.
        // She does not know where she was born.
        {
          episode: 964,
          chapter: 966,
          value: {
            it: 'Ottocento anni fa, genitori del Paese di Wano',
            en: 'Eight hundred years ago, parents from Wano Country',
          },
        },
      ],
      devilFruit: [{ episode: 963, value: ['time-time-fruit'] }],
    },
    'kurozumi-higurashi': {
      relationships: wanoRelationships['kurozumi-higurashi'],
      role: { it: 'Anziana dei Kurozumi', en: 'Kurozumi elder' },
      log: {
        it: 'Porta il nome di una famiglia che a Wano tutti disprezzano, e sta accanto a Orochi quando Oden torna e pretende il trono. Con il frutto Clone Clone aveva preso l’aspetto di Sukiyaki, e i daimyo hanno creduto alle sue parole quando ha nominato Orochi reggente. Così nessuno può più sapere che cosa pensasse il vero shogun.',
        en: 'She carries a family name that everyone in Wano despises, and stands at Orochi’s side when Oden comes home and demands the throne. With the Clone-Clone Fruit she had taken Sukiyaki’s shape, and the daimyo believed her when she named Orochi proxy. Now nobody can know what the real shogun was thinking.',
      },
      status: [
        { episode: 970, chapter: 969, value: 'alive' },
        // Episode 974 adapts chapter 972, where Kaido says he killed her.
        { episode: 974, chapter: 972, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 970,
          chapter: 969,
          factions: ['kurozumi-family'],
          value: {
            it: 'Famiglia Kurozumi, anziana',
            en: 'Kurozumi family, elder',
          },
        },
      ],
      origin: [{ episode: 970, chapter: 969, value: WANO }],
      devilFruit: [
        { episode: 970, chapter: 969, value: ['clone-clone-fruit'] },
      ],
    },
    'kurozumi-semimaru': {
      relationships: wanoRelationships['kurozumi-semimaru'],
      role: {
        it: 'Uomo della famiglia Kurozumi',
        en: 'Man of the Kurozumi family',
      },
      log: {
        it: 'Monaco suonatore di biwa, sta accanto a Orochi con il resto della famiglia Kurozumi. Quando Oden torna e si scaglia contro Orochi, la sua spada si ferma a mezz’aria contro una barriera invisibile. Semimaru dice a Orochi di non avere paura: le sue barriere non lasciano avvicinare nessuno.',
        en: 'A biwa-playing priest, he stands at Orochi’s side with the rest of the Kurozumi family. When Oden comes home and goes for Orochi, his sword stops in mid-air against an invisible barrier. Semimaru tells Orochi not to be afraid: his barriers let nobody come closer.',
      },
      status: [{ episode: 970, chapter: 969, value: 'alive' }],
      affiliation: [
        {
          episode: 970,
          chapter: 969,
          factions: ['kurozumi-family'],
          value: { it: 'Famiglia Kurozumi', en: 'Kurozumi family' },
        },
      ],
      origin: [{ episode: 970, chapter: 969, value: WANO }],
      devilFruit: [
        { episode: 970, chapter: 969, value: ['barrier-barrier-fruit'] },
      ],
    },
    'izo': {
      relationships: wanoRelationships.izo,
      role: [
        {
          episode: 970,
          chapter: 971,
          value: {
            it: 'Pirata di Barbabianca nato a Wano',
            en: 'Whitebeard Pirate from Wano',
          },
        },
        {
          episode: 992,
          chapter: 984,
          value: {
            it: 'Al servizio della famiglia Kozuki',
            en: 'Retainer of the Kozuki family',
          },
        },
      ],
      log: {
        it: 'Da bambino balla per strada per qualche moneta, finché Oden non gli dà da mangiare e lui si unisce agli uomini che lo seguono. Più tardi, quando Oden sgattaiola via di notte dietro alla nave di Barbabianca, Izo gli corre dietro per riportarlo a casa e finisce a bordo anche lui. Da allora naviga con la ciurma di Barbabianca, e quando nasce Momonosuke insiste perché Oden torni a casa per il bene della sua famiglia. Quando Oden parte con Roger, Izo resta sulla nave di Barbabianca, perché, dice Oden, ormai è affiatato con la ciurma.',
        en: 'As a child he dances in the streets for a few coins, until Oden feeds him and he joins the men who follow him. Later, when Oden slips out at night after Whitebeard’s ship, Izo goes after him to bring him back and ends up on board himself. From then on he sails with Whitebeard’s crew, and after Momonosuke is born he urges Oden to go home for his family’s sake. When Oden leaves with Roger, Izo stays on Whitebeard’s ship, because, Oden says, he has meshed with the crew.',
      },
      status: [
        { episode: 970, value: 'alive' },
        // Episode 1068 shows Maha strike him dead. In chapter 1041 he only falls;
        // chapter 1052 plans his burial.
        { episode: 1068, chapter: 1041, source: 'episode', value: 'deceased' },
        { episode: 1079, chapter: 1052, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 970,
          chapter: 971,
          factions: ['whitebeard-pirates'],
          formerFactions: ['kozuki-family'],
          value: {
            it: 'Pirati di Barbabianca; un tempo al servizio della famiglia Kozuki',
            en: 'Whitebeard Pirates; once a retainer of the Kozuki family',
          },
        },
        // He goes back to Wano to fight for the family. Dead before the alliance
        // ends.
        inAlliance(
          {
            episode: 992,
            chapter: 984,
            factions: ['kozuki-family'],
            value: {
              it: 'Al servizio della famiglia Kozuki',
              en: 'Retainer of the Kozuki family',
            },
          },
          {
            it: 'un tempo dei Pirati di Barbabianca',
            en: 'once of the Whitebeard Pirates',
          },
        ),
      ],
      origin: [{ episode: 970, value: WANO }],
    },
    'ulti': {
      chronicle: wanoChronicles.ulti,
      relationships: wanoRelationships.ulti,
      role: [
        { episode: 982, chapter: 980, value: TOBIROPPO_ROLE },
        // On the cover of chapter 1146: no episode adapts it yet.
        {
          episode: 1180,
          chapter: 1146,
          source: 'chapter',
          value: { it: 'Al seguito di Yamato', en: 'Yamato’s follower' },
        },
      ],
      log: {
        it: 'È una dei sei ufficiali di punta dell’Imperatore, e Page One, che la chiama sorella maggiore, è un altro. Mentre i sei aspettano di essere chiamati, litiga con il fratello e dice a Sasaki di smetterla di scherzare quando lui lo punzecchia. Quando chiede se Kaido sia stupido, gli altri la rimproverano.',
        en: 'She is one of the Emperor’s six leading officers, and Page One, who calls her his elder sister, is another. While the six wait to be called, she quarrels with her brother and tells Sasaki to stop messing around when he needles him. When she asks whether Kaido is stupid, the others turn on her.',
      },
      status: [
        { episode: 982, value: 'alive' },
        // Who’s-Who has her chained to a dartboard on the cover of chapter 1140
        // (at 1139 the two are silhouettes); Yamato has freed her on that of
        // 1145. No episode adapts it yet.
        { episode: 1180, chapter: 1140, source: 'chapter', value: 'captured' },
        { episode: 1180, chapter: 1145, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 982,
          chapter: 980,
          factions: ['beasts-pirates'],
          value: TOBIROPPO,
        },
        // On the cover of chapter 1146: no episode adapts it yet.
        {
          episode: 1180,
          chapter: 1146,
          source: 'chapter',
          factions: ['independent'],
          value: {
            it: 'Al seguito di Yamato; un tempo Tobiroppo dei Pirati delle Cento Bestie',
            en: 'Yamato’s follower; once a Beasts Pirates Tobiroppo',
          },
        },
      ],
      devilFruit: [
        {
          episode: 990,
          chapter: 983,
          value: ['dragon-dragon-fruit-ancient-model-pachycephalosaurus'],
        },
      ],
    },
    'whos-who': {
      chronicle: wanoChronicles['whos-who'],
      relationships: wanoRelationships['whos-who'],
      role: TOBIROPPO_ROLE,
      log: {
        it: 'È uno dei sei ufficiali di punta dell’Imperatore. Porta una maschera rossa sulla metà superiore del viso, con due corna che coprono le sue, e tiene sempre una sigaretta in bocca. Mentre i sei aspettano di essere chiamati, dice a Ulti e a Page One di stare zitti.',
        en: 'He is one of the Emperor’s six leading officers. He wears a red mask over the top half of his face, with horns that fit over his own, and keeps a cigarette in his mouth. While the six wait to be called, he tells Ulti and Page One to be quiet.',
      },
      status: [{ episode: 982, value: 'alive' }],
      affiliation: [
        { episode: 982, factions: ['beasts-pirates'], value: TOBIROPPO },
        {
          // Jinbe recognises the old agent in chapter 1017.
          episode: 1039,
          chapter: 1017,
          factions: ['beasts-pirates'],
          formerFactions: ['cp9'],
          value: {
            it: 'Pirati delle Cento Bestie, Tobiroppo; un tempo Cipher Pol 9',
            en: 'Beasts Pirates, Tobiroppo; once Cipher Pol 9',
          },
        },
      ],
      devilFruit: [
        {
          episode: 1013,
          chapter: 998,
          value: ['cat-cat-fruit-ancient-model-sabre-tooth-tiger'],
        },
      ],
    },
    'black-maria': {
      chronicle: wanoChronicles['black-maria'],
      relationships: wanoRelationships['black-maria'],
      role: TOBIROPPO_ROLE,
      log: {
        it: 'È una dei sei ufficiali di punta dell’Imperatore, in kimono nero con una fascia a fiori, le corna in testa e due spade tra i capelli. Mentre i sei aspettano di essere chiamati, dice che Ulti le piace perché non si tira mai indietro.',
        en: 'She is one of the Emperor’s six leading officers, in a black kimono with a flowered sash, horns on her head and swords pinned in her hair. While the six wait to be called, she says she likes Ulti because she never backs down.',
      },
      status: [{ episode: 982, value: 'alive' }],
      affiliation: [
        { episode: 982, factions: ['beasts-pirates'], value: TOBIROPPO },
      ],
      devilFruit: [
        {
          episode: 1013,
          chapter: 998,
          value: ['spider-spider-fruit-ancient-model-rosamygale-grauvogeli'],
        },
      ],
    },
    'sasaki': {
      chronicle: wanoChronicles.sasaki,
      relationships: wanoRelationships.sasaki,
      role: TOBIROPPO_ROLE,
      log: {
        it: 'È uno dei sei ufficiali di punta dell’Imperatore, con un berretto militare con le corna, due lunghe zanne e un mantello sulle spalle. Mentre i sei aspettano di essere chiamati, punzecchia Page One, e Ulti gli dice di smetterla di scherzare.',
        en: 'He is one of the Emperor’s six leading officers, with a horned military cap, two long fangs and a cloak slung over his shoulders. While the six wait to be called, he needles Page One, and Ulti tells him to stop messing around.',
      },
      status: [
        { episode: 982, value: 'alive' },
        // Episode 989 adapts chapter 982: Denjiro's men chain him to a tree.
        { episode: 989, chapter: 982, value: 'captured' },
        // Episode 1000 adapts chapter 990: Big Mom's blast has destroyed the
        // tree, and he is free.
        { episode: 1000, chapter: 990, value: 'alive' },
      ],
      affiliation: [
        { episode: 982, factions: ['beasts-pirates'], value: TOBIROPPO },
      ],
      devilFruit: [
        {
          episode: 1013,
          chapter: 998,
          value: ['dragon-dragon-fruit-ancient-model-triceratops'],
        },
      ],
    },
    'yamato': {
      chronicle: wanoChronicles.yamato,
      relationships: wanoRelationships.yamato,
      role: { it: 'Figlio di Kaido', en: 'Kaido’s child' },
      log: {
        it: 'È il figlio di Kaido, sparito da Onigashima quel giorno. Kaido manda i suoi sei ufficiali di punta a cercarlo, promette a chi lo riporterà il diritto di sfidare uno degli All-Star, e dice che un annuncio che sta per fare riguarda lui. Yamato porta una maschera da demone con una lunga criniera blu e una mazza chiodata.',
        en: 'He is Kaido’s son, missing from Onigashima since earlier that day. Kaido sends his six leading officers to find him, promises whoever brings him back the right to challenge one of the All-Stars, and says that an announcement he is about to make concerns him. Yamato wears a demon mask with a long blue mane and carries a studded club.',
      },
      status: [{ episode: 990, value: 'alive' }],
      affiliation: [
        {
          episode: 993,
          chapter: 985,
          factions: ['independent'],
          value: {
            it: 'Nessuna: prigioniero di Kaido a Onigashima',
            en: 'None: Kaido’s prisoner on Onigashima',
          },
        },
        {
          episode: 995,
          chapter: 986,
          factions: ['independent'],
          value: {
            it: 'Nessuna: ha rinnegato suo padre, Kaido',
            en: 'None: has disowned his father, Kaido',
          },
        },
        {
          episode: 1007,
          chapter: 994,
          factions: ['ninja-pirate-mink-samurai-alliance'],
          value: {
            it: 'Alleanza ninja-pirati-visoni-samurai',
            en: 'Ninja-Pirate-Mink-Samurai Alliance',
          },
        },
        {
          episode: 1083,
          chapter: 1056,
          factions: ['independent'],
          value: {
            it: 'Nessuna: un tempo nell’Alleanza ninja-pirati-visoni-samurai',
            en: 'None: once of the Ninja-Pirate-Mink-Samurai Alliance',
          },
        },
      ],
      devilFruit: [
        {
          episode: 1042,
          chapter: 1020,
          value: ['dog-dog-fruit-model-okuchi-no-makami'],
        },
      ],
    },
    'bao-huang': {
      relationships: wanoRelationships['bao-huang'],
      role: {
        it: 'Headliner dei Pirati delle Cento Bestie',
        en: 'Beasts Pirates headliner',
      },
      log: {
        it: 'Ha mangiato uno SMILE dello scoiattolo volante, che le dà una coda da scoiattolo. Quando Kaido la chiama arriva subito e legge il programma della serata: un brindisi, i discorsi di Orochi e di Kaido, l’alleanza con la ciurma di Big Mom e, per ultimo, un annuncio importante che Kaido non vuole anticipare.',
        en: 'She ate a flying squirrel SMILE, which gives her a squirrel’s tail. When Kaido calls her she comes at once and reads out the night’s schedule: a toast, speeches by Orochi and Kaido, the alliance with Big Mom’s crew and, last, an important announcement that Kaido will not explain in advance.',
      },
      status: [{ episode: 985, chapter: 979, value: 'alive' }],
      affiliation: [
        {
          episode: 985,
          chapter: 979,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, headliner',
            en: 'Beasts Pirates, headliner',
          },
        },
      ],
    },
    'tsurujo': {
      relationships: wanoRelationships.tsurujo,
      chronicle: wanoChronicles.tsurujo,
      role: {
        it: 'Proprietaria della casa da tè di Okobore',
        en: 'Owner of the Okobore tea house',
      },
      log: {
        it: 'Tiene una casa da tè a Okobore e sa quale erba usare per chi è stato avvelenato dall’acqua del fiume di Kuri. Quando nella landa desolata due Pirati delle Cento Bestie la inseguono, uno spadaccino che chiede soltanto del sakè li abbatte, e lei si nasconde nella coda del grosso cane che lo porta via. Vedendo quanto sta male la bambina che è con lui, si offre di prepararle una medicina.',
        en: 'She keeps a tea house in Okobore Town and knows which herb to brew for someone poisoned by the river water of Kuri. When two Beasts Pirates go after her in the wasteland, a swordsman who asks only for sake cuts them down, and she hides in the tail of the great dog that carries him off. Seeing how ill the girl with him is, she offers to make her a medicine.',
      },
      status: [
        { episode: 899, value: 'alive' },
        // Episode 960 adapts chapter 959: Okobore Town was burned with its
        // people.
        { episode: 960, chapter: 959, value: 'presumed-dead' },
        // Episode 1080 adapts chapter 1053: she is seen alive, back with
        // Kin'emon. The burn her drawing shows is told at 1083 (ch. 1056).
        { episode: 1080, chapter: 1053, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 899,
          value: {
            it: 'Casa da tè di Okobore, proprietaria',
            en: 'Tea house of Okobore Town, owner',
          },
        },
        {
          episode: 911,
          chapter: 921,
          value: {
            it: 'Casa da tè di Okobore, proprietaria; moglie di Kin’emon',
            en: 'Tea house of Okobore Town, owner; Kin’emon’s wife',
          },
        },
      ],
      origin: [{ episode: 899, value: WANO }],
    },
    'urashima': {
      relationships: wanoRelationships.urashima,
      chronicle: wanoChronicles.urashima,
      role: { it: 'Yokozuna della capitale', en: 'Yokozuna of the capital' },
      log: {
        it: 'Yokozuna della capitale, corteggia Kiku nella casa da tè di Okobore vantando il proprio rango, e non prende sul serio il suo rifiuto. Quando insieme a O-Tsuru arriva uno spadaccino, se ne va, inquieto per quella presenza, non prima di aver parlato a Kiku di un torneo di sumo a Bakura.',
        en: 'A yokozuna of the capital, he courts Kiku at the Okobore tea house, bragging about his status, and does not take her brush-off seriously. When a swordsman arrives with Tsuru he leaves, uneasy about the man, after telling Kiku about a sumo tournament in Bakura Town.',
      },
      status: [{ episode: 902, value: 'alive' }],
      affiliation: [
        {
          episode: 902,
          value: {
            it: 'Grande sumo del Paese di Wano, yokozuna della Capitale fiorita; classe dei samurai',
            en: 'Wano Country grand sumo, yokozuna of the Flower Capital; samurai class',
          },
        },
      ],
      origin: [{ episode: 902, value: WANO }],
    },
    // No `devilFruit` line: what he ate is a SMILE, an artificial fruit, and
    // the archive files no SMILE as a devil fruit. The lion is in the log.
    'holdem': {
      relationships: wanoRelationships.holdem,
      chronicle: wanoChronicles.holdem,
      role: {
        it: 'Headliner dei Pirati delle Cento Bestie',
        en: 'Beasts Pirates headliner',
      },
      log: {
        it: 'È uno dei tre headliner dei Pirati delle Cento Bestie di Bakura, la città dei funzionari che vende i propri avanzi a Okobore. Una testa di leone gli sporge dalla pancia, e quando lui la prende a pugni perché lo fissa, il leone risponde con un colpo sotto la cintura che fa male a tutti e due. Quando un Gifter gli porta la bambina di Amigasa che ha addomesticato il babbuino feroce, sospetta il potere di un frutto del diavolo e intende costringerla a mostrarlo.',
        en: 'He is one of the three headliners of the Beasts Pirates in Bakura Town, the town of officials that sells its leftovers to Okobore. A lion’s head juts out of his belly, and when he punches it for staring at him it strikes back below the belt, which hurts them both. When a Gifter brings him the girl from Amigasa who tamed the savage baboon, he suspects a devil fruit power and means to make her show it.',
      },
      status: [{ episode: 901, value: 'alive' }],
      affiliation: [
        {
          episode: 901,
          chapter: 915,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, headliner di Bakura',
            en: 'Beasts Pirates, headliner in Bakura Town',
          },
        },
      ],
    },
    // No `devilFruit` line: what she ate is a SMILE, an artificial fruit, and
    // the archive files no SMILE as a devil fruit. The horse is in the log.
    'speed': {
      relationships: wanoRelationships.speed,
      chronicle: wanoChronicles.speed,
      role: [
        {
          episode: 904,
          chapter: 917,
          value: {
            it: 'Headliner dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates headliner',
          },
        },
        // Tamed by Tama in chapter 918, episode 906.
        {
          episode: 906,
          chapter: 918,
          value: { it: 'Al fianco di O-Tama', en: 'At Tama’s side' },
        },
      ],
      log: {
        it: 'Sorveglia il cibo della fattoria in fondo a Bakura, dove il raccolto finisce ai Pirati delle Cento Bestie e un lavoratore che si lamenta della paga viene picchiato. Dalla vita in giù è un cavallo, e i suoi occhi vedono quasi tutto intorno a lei, così il cibo alle sue spalle non le sfugge mai. Quando suona la campana dell’incendio fa spegnere il fuoco e trova in rovina la casa di Holdem, un altro headliner della città.',
        en: 'She keeps watch over the food of the farm at the far end of Bakura Town, where the harvest goes to the Beasts Pirates and a worker who complains about his pay is beaten. From the waist down she is a horse, and her eyes see nearly all the way round her, so the food behind her is never out of sight. When the fire bell rings she has the fire put out and finds the house of Holdem, another of the town’s headliners, in ruins.',
      },
      status: [{ episode: 904, value: 'alive' }],
      affiliation: [
        {
          episode: 904,
          chapter: 917,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, headliner di Bakura',
            en: 'Beasts Pirates, headliner in Bakura Town',
          },
        },
        {
          episode: 906,
          chapter: 918,
          value: {
            it: 'Al servizio di O-Tama, addomesticata da un suo dango',
            en: 'Tama’s servant, tamed by one of her dango',
          },
        },
        // Tama asks her to be her mother in chapter 1051, episode 1078.
        {
          episode: 1078,
          chapter: 1051,
          value: {
            it: 'Accanto a O-Tama, come una madre',
            en: 'At Tama’s side, like a mother to her',
          },
        },
      ],
    },
    // No `devilFruit` line: the hippo he sits in is a SMILE, and the archive
    // files no SMILE as a devil fruit; the log describes the hippo instead.
    'dobon': {
      relationships: wanoRelationships.dobon,
      chronicle: wanoChronicles.dobon,
      role: [
        {
          episode: 919,
          chapter: 926,
          value: {
            it: 'Vicedirettore del campo di lavoro di Udon',
            en: 'Vice warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          value: {
            it: 'Ex vicedirettore del campo di lavoro di Udon',
            en: 'Former vice warden of the Udon labour camp',
          },
        },
      ],
      log: {
        it: 'È uno dei vicedirettori del campo di lavoro di Udon, un gran mangione che considera suo il magazzino del cibo. Ha le gambe fuse con la mascella inferiore di un enorme ippopotamo che fa di testa sua e a volte chiude la bocca mentre lui sta ancora parlando. I prigionieri che lo sfidano vengono inghiottiti e puniti là dentro, in quella che le sue guardie chiamano la sua stanza del massacro.',
        en: 'He is one of the vice wardens of the Udon labour camp, a big eater who takes the camp’s food store for his own. His legs are fused into the lower jaw of a huge hippo that has a will of its own and sometimes shuts its mouth while he is still talking. Prisoners who cross him are swallowed and punished inside it, in what his guards call his slaughter room.',
      },
      status: [{ episode: 919, chapter: 926, value: 'alive' }],
      affiliation: [
        {
          episode: 919,
          chapter: 926,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner, vicedirettore del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner, vice warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner; un tempo vicedirettore del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner; once vice warden of the Udon labour camp',
          },
        },
      ],
    },
    // No `devilFruit` line: his alpaca head and neck are a SMILE, and the
    // archive files no SMILE as a devil fruit; the log describes them instead.
    'alpacaman': {
      relationships: wanoRelationships.alpacaman,
      chronicle: wanoChronicles.alpacaman,
      role: [
        {
          episode: 929,
          chapter: 934,
          value: {
            it: 'Guardia del campo di lavoro di Udon',
            en: 'Guard of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          value: {
            it: 'Ex guardia del campo di lavoro di Udon',
            en: 'Former guard of the Udon labour camp',
          },
        },
      ],
      log: {
        it: 'È un Gifter, una delle guardie del campo di lavoro di Udon, con il lungo collo e la testa di un alpaca al posto dei suoi. Interroga i prigionieri sputando loro addosso, e il suo sputo puzza. A chi gli risponde ricorda subito che cosa succede a chi reagisce.',
        en: 'He is a Gifter, one of the guards of the Udon labour camp, with the long neck and head of an alpaca in place of his own. He questions prisoners by spitting on them, and his spit stinks. Anyone who talks back is quickly reminded what happens to prisoners who hit back.',
      },
      status: [{ episode: 929, chapter: 934, value: 'alive' }],
      affiliation: [
        {
          episode: 929,
          chapter: 934,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Gifter, guardia del campo di lavoro di Udon',
            en: 'Beasts Pirates, Gifter, guard of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Gifter; un tempo guardia del campo di lavoro di Udon',
            en: 'Beasts Pirates, Gifter; once a guard of the Udon labour camp',
          },
        },
      ],
    },
    // No `devilFruit` line: his scorpion's tail is a SMILE, and the archive
    // files no SMILE as a devil fruit; the log describes the tail instead.
    'daifugo': {
      relationships: wanoRelationships.daifugo,
      chronicle: wanoChronicles.daifugo,
      role: [
        {
          episode: 929,
          chapter: 935,
          value: {
            it: 'Vicedirettore del campo di lavoro di Udon',
            en: 'Vice warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          value: {
            it: 'Ex vicedirettore del campo di lavoro di Udon',
            en: 'Former vice warden of the Udon labour camp',
          },
        },
      ],
      log: {
        it: 'È uno dei vicedirettori del campo di lavoro di Udon, con una coda di scorpione che gli si alza alle spalle, e tiene il conto di chi ha guadagnato che cosa. Lì i prigionieri mangiano soltanto quello che il loro lavoro gli frutta, e un vecchio che mangia con i buoni di un altro per lui è un imbroglione da picchiare davanti a tutti. Vuole sapere chi gli ha passato quei buoni.',
        en: 'He is one of the vice wardens of the Udon labour camp, a scorpion’s tail rising behind him, and he keeps count of who has earned what. Prisoners there eat only what their work earns them, and to him an old man eating on someone else’s tickets is a cheater to be beaten in front of everyone. He wants to know who handed those tickets over.',
      },
      status: [{ episode: 929, value: 'alive' }],
      affiliation: [
        {
          episode: 929,
          chapter: 935,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner, vicedirettore del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner, vice warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner; un tempo vicedirettore del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner; once vice warden of the Udon labour camp',
          },
        },
        // His page still gives him to the crew, unlike Speed’s.
        {
          episode: 1019,
          chapter: 1004,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner; addomesticato da O-Tama',
            en: 'Beasts Pirates, Headliner; tamed by Tama',
          },
        },
      ],
    },
    // No `devilFruit` line: the elephant on his chest is a SMILE, and the
    // archive files no SMILE as a devil fruit; the log describes it instead.
    'babanuki': {
      relationships: wanoRelationships.babanuki,
      chronicle: wanoChronicles.babanuki,
      role: [
        {
          episode: 930,
          chapter: 935,
          value: {
            it: 'Direttore del campo di lavoro di Udon',
            en: 'Warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          value: {
            it: 'Ex direttore del campo di lavoro di Udon',
            en: 'Former warden of the Udon labour camp',
          },
        },
      ],
      log: {
        it: 'Dirige il campo di lavoro di Udon per i Pirati delle Cento Bestie, e vicedirettori e guardie rispondono a lui. Dal petto gli spunta la testa di un elefante, e il suo starnuto esplode come una cannonata, abbastanza da scaraventare lontano un prigioniero con le manette di kairoseki. Quando arriva il suo superiore gli riferisce i guai del campo.',
        en: 'He runs the Udon labour camp for the Beasts Pirates, and the vice wardens and guards answer to him. An elephant’s head grows out of his chest, and its sneeze goes off like a cannonball, enough to throw a prisoner in Seastone cuffs across the yard. When his superior arrives, he reports the camp’s troubles to him.',
      },
      status: [{ episode: 930, value: 'alive' }],
      affiliation: [
        {
          episode: 930,
          chapter: 935,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner, direttore del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner, warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner; un tempo direttore del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner; once warden of the Udon labour camp',
          },
        },
        // Tamed, he tells Queen that all is well at the camp. His page still
        // gives him to the crew, unlike Speed’s.
        {
          episode: 953,
          chapter: 952,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner, un tempo direttore del campo di lavoro di Udon; addomesticato da O-Tama',
            en: 'Beasts Pirates, Headliner, once warden of the Udon labour camp; tamed by Tama',
          },
        },
      ],
    },
    // No `devilFruit` line: her extra arms and her tail are a SMILE, and the
    // archive files no SMILE as a devil fruit; the log describes them instead.
    'solitaire': {
      relationships: wanoRelationships.solitaire,
      chronicle: wanoChronicles.solitaire,
      role: [
        {
          episode: 930,
          chapter: 935,
          value: {
            it: 'Vicedirettrice del campo di lavoro di Udon',
            en: 'Vice warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          value: {
            it: 'Ex vicedirettrice del campo di lavoro di Udon',
            en: 'Former vice warden of the Udon labour camp',
          },
        },
      ],
      log: {
        it: 'È una dei vicedirettori del campo di lavoro di Udon, con sei braccia, una coda di scimmia e un casco da aviatore calato sugli occhi. Presta servizio nella torre di comando, dove sono custodite le chiavi delle manette di kairoseki dei prigionieri. Non ha pazienza per le guardie che si lasciano portare via quelle chiavi da un ladro.',
        en: 'She is one of the vice wardens of the Udon labour camp, with six arms, a monkey’s tail and a flier’s helmet pulled down over her eyes. She is posted in the Executive Tower, where the keys to the prisoners’ Seastone cuffs are kept. She has no patience for guards who let a thief walk off with them.',
      },
      status: [{ episode: 930, value: 'alive' }],
      affiliation: [
        {
          episode: 930,
          chapter: 935,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner, vicedirettrice del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner, vice warden of the Udon labour camp',
          },
        },
        // The prisoners take the camp in chapter 949, episode 949.
        {
          episode: 949,
          chapter: 949,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Headliner; un tempo vicedirettrice del campo di lavoro di Udon',
            en: 'Beasts Pirates, Headliner; once vice warden of the Udon labour camp',
          },
        },
      ],
    },
    'daikoku': {
      relationships: wanoRelationships.daikoku,
      chronicle: wanoChronicles.daikoku,
      role: [
        {
          episode: 928,
          chapter: 933,
          value: {
            it: 'Ninja dei Guardiani del cortile di Orochi',
            en: 'Orochi Oniwabanshu ninja',
          },
        },
        // The Oniwabanshu join Kaido in chapter 986, the pair of the
        // affiliation.
        {
          episode: 995,
          chapter: 986,
          value: {
            it: 'Ninja dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates ninja',
          },
        },
      ],
      log: {
        it: 'È uno dei ninja che sorvegliano il castello dello shogun, e quando la nuova geisha Orobi viene sorpresa dove non dovrebbe essere la cerca per tutto il banchetto. Mentre Orochi, diventato un serpente, stringe l’oiran tra le fauci, gli ospiti lo supplicano di fermare il suo padrone; lui risponde che lo shogun è libero di fare ciò che vuole e che conta di più l’intruso. Poi uno scheletro che attraversa i muri mette in fuga i suoi compagni, e una mano gigante fatta di braccia spazza via i ninja.',
        en: 'He is one of the ninja who guard the shogun’s castle, and once the new geisha Orobi is caught where she should not be he hunts her through the banquet. While Orochi, turned into a serpent, holds the oiran in his jaws, the guests beg him to stop his master; he answers that the shogun is free to do as he likes and that the invader matters more. Then a skeleton that floats through the walls sends his comrades running, and a giant hand made of arms sweeps the ninja aside.',
      },
      status: [{ episode: 928, chapter: 933, value: 'alive' }],
      affiliation: ONIWABANSHU_NINJA,
      origin: [{ episode: 928, value: WANO }],
    },
    'raijin': {
      relationships: wanoRelationships.raijin,
      chronicle: wanoChronicles.raijin,
      role: [
        {
          episode: 928,
          chapter: 933,
          value: {
            it: 'Ninja dei Guardiani del cortile di Orochi',
            en: 'Orochi Oniwabanshu ninja',
          },
        },
        // The Oniwabanshu join Kaido in chapter 986, the pair of the
        // affiliation.
        {
          episode: 995,
          chapter: 986,
          value: {
            it: 'Ninja dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates ninja',
          },
        },
      ],
      log: {
        it: 'È uno dei ninja che mettono alle strette la nuova geisha in una stanza del castello dello shogun, e uno di quelli che si sparpagliano per il banchetto a cercarla quando lei svanisce. Combatte con gli shuriken e si sposta in groppa a un pesce gatto gigante che cammina sulla terraferma. Quando uno scheletro fluttuante insegue lui e Fujin, scappa a gambe levate, convinto di avere davanti un gashadokuro.',
        en: 'He is one of the ninja who corner the new geisha in a room of the shogun’s castle, and one of those who scatter through the banquet to find her when she vanishes. He fights with shuriken and gets about on a giant catfish that moves on land. When a floating skeleton comes after him and Fujin, he runs for his life, taking it for a gashadokuro.',
      },
      status: [{ episode: 928, chapter: 933, value: 'alive' }],
      affiliation: ONIWABANSHU_NINJA,
      origin: [{ episode: 928, value: WANO }],
    },
    'fujin': {
      relationships: wanoRelationships.fujin,
      chronicle: wanoChronicles.fujin,
      role: [
        {
          episode: 928,
          chapter: 933,
          value: {
            it: 'Ninja dei Guardiani del cortile di Orochi',
            en: 'Orochi Oniwabanshu ninja',
          },
        },
        // The Oniwabanshu join Kaido in chapter 986, the pair of the
        // affiliation.
        {
          episode: 995,
          chapter: 986,
          value: {
            it: 'Ninja dei Pirati delle Cento Bestie',
            en: 'Beasts Pirates ninja',
          },
        },
      ],
      log: {
        it: 'È uno dei ninja che mettono alle strette la nuova geisha nel castello dello shogun e poi si sparpagliano per il banchetto a cercarla di nuovo. Lavora in coppia con Raijin e, come lui, va in groppa a un pesce gatto gigante che cammina sulla terraferma. Basta uno scheletro che fluttua perché i due scappino, convinti che sia un gashadokuro.',
        en: 'He is one of the ninja who corner the new geisha in the shogun’s castle and then scatter through the banquet to find her again. He works in a pair with Raijin and, like him, rides a giant catfish that moves on land. A floating skeleton is enough to send the two of them running, sure that it is a gashadokuro.',
      },
      status: [{ episode: 928, chapter: 933, value: 'alive' }],
      affiliation: ONIWABANSHU_NINJA,
      origin: [{ episode: 928, value: WANO }],
    },
    'hotei': {
      relationships: wanoRelationships.hotei,
      chronicle: wanoChronicles.hotei,
      role: {
        it: 'Samurai dei Pirati delle Cento Bestie',
        en: 'Beasts Pirates samurai',
      },
      log: {
        it: 'Comandava il Mimawarigumi, la squadra di samurai al servizio dello shogun, e quando Kaido ha decapitato Orochi e ha offerto ai suoi uomini un posto nella sua ciurma oppure la morte, non ha avuto esitazioni. Pur di non morire con il suo signore ha messo il Mimawarigumi al servizio dell’Imperatore, e da allora la squadra di samurai fa parte dei Pirati delle Cento Bestie.',
        en: 'He commanded the Mimawarigumi, the samurai squad that served the shogun, and when Kaido beheaded Orochi and offered the shogun’s men a place in his crew or death, he did not hesitate. He put the Mimawarigumi at the Emperor’s service rather than die with his lord, and from then on the samurai squad was part of the Beasts Pirates.',
      },
      status: [{ episode: 995, chapter: 986, value: 'alive' }],
      affiliation: [
        {
          episode: 995,
          chapter: 986,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie; un tempo capitano del Mimawarigumi di Orochi',
            en: 'Beasts Pirates; once captain of Orochi’s Mimawarigumi',
          },
        },
      ],
      origin: [{ episode: 995, chapter: 986, value: WANO }],
    },
    'maha': {
      relationships: wanoRelationships.maha,
      chronicle: wanoChronicles.maha,
      role: { it: 'Agente del CP0', en: 'CP0 agent' },
      log: {
        it: 'È uno degli agenti mascherati del CP0 venuti a Wano a trattare con lo shogun, che poi hanno seguito l’assalto a Onigashima da una stanza per gli ospiti; secondo Robin, quelli con la maschera sono l’élite dei servizi segreti del Governo. Quando arriva l’ordine di portare via Nico Robin, la insegue per la fortezza insieme al suo compagno e abbatte chiunque si metta in mezzo. In un sotterraneo Izo rifiuta di lasciarli passare, e Maha lo colpisce con uno Shigan nello stesso istante in cui Izo, con un colpo di pistola, lo abbatte a sua volta.',
        en: 'He is one of the masked CP0 agents who came to Wano to deal with the shogun and then watched the raid on Onigashima from a guest room; by Robin’s account, the masked ones are the elite of the Government’s intelligence. When the order comes to bring in Nico Robin, he chases her through the fortress beside his partner and cuts down anyone in the way. In a basement Izo refuses to let them pass, and Maha hits him with a Shigan in the same instant that Izo’s shot brings Maha down.',
      },
      status: [{ episode: 1068, value: 'unknown' }],
      affiliation: [
        {
          episode: 1068,
          chapter: 1041,
          factions: ['cp0'],
          value: { it: 'Cipher Pol 0', en: 'Cipher Pol 0' },
        },
      ],
    },
    'guernica': {
      relationships: wanoRelationships.guernica,
      chronicle: wanoChronicles.guernica,
      role: { it: 'Agente del CP0', en: 'CP0 agent' },
      log: {
        it: 'È uno dei tre agenti mascherati del CP0 venuti a Wano a trattare con lo shogun, che poi hanno seguito l’assalto a Onigashima da una stanza per gli ospiti. Quando i Cinque Anziani ordinano di eliminare subito Cappello di Paglia, sale sul tetto della cupola del teschio e si infila nel duello tra Rufy e Kaido, che non gli perdona l’interruzione. Il suo nome si sente solo dopo, quando un marine riferisce a uno dei Cinque Anziani chi ha mandato la fotografia di Rufy.',
        en: 'He is one of the three masked CP0 agents who came to Wano to deal with the shogun and then watched the raid on Onigashima from a guest room. When the Five Elders order Straw Hat erased at once, he climbs to the roof of the Skull Dome and breaks into the duel between Luffy and Kaido, who does not forgive the interruption. His name is heard only afterwards, when a Marine tells one of the Five Elders who sent in the photograph of Luffy.',
      },
      status: [{ episode: 1080, value: 'deceased' }],
      affiliation: [
        {
          episode: 1080,
          chapter: 1053,
          factions: ['cp0'],
          value: { it: 'Cipher Pol 0', en: 'Cipher Pol 0' },
        },
      ],
    },
    'kozuki-hiyori': {
      relationships: wanoRelationships['kozuki-hiyori'],
      chronicle: wanoChronicles['kozuki-hiyori'],
      role: {
        it: 'Sorella minore di Momonosuke',
        en: 'Momonosuke’s younger sister',
      },
      log: {
        it: 'Vent’anni fa, il giorno in cui suo padre fu giustiziato nella capitale, rimase con la madre e il fratello nel loro castello in fiamme. I samurai che si aprirono la strada fin dentro trovarono i tre intrappolati dal fuoco, e la madre mandò via soltanto il fratello, insieme a loro. Di che fine abbia fatto la bambina rimasta indietro, nessuno di loro sa niente.',
        en: 'Twenty years ago, on the day her father was executed in the capital, she was left with her mother and brother in their burning castle. The samurai who cut their way inside found the three of them trapped by the flames, and her mother sent only her brother away with them. What became of the little girl left behind, none of them knows.',
      },
      status: [
        { episode: 910, value: 'unknown' },
        // Episode 935 adapts chapter 938: she says she is Hiyori.
        { episode: 935, chapter: 938, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 910,
          chapter: 920,
          factions: ['kozuki-family'],
          value: {
            it: 'Famiglia Kozuki, sorella minore di Momonosuke',
            en: 'Kozuki family, Momonosuke’s younger sister',
          },
        },
        {
          episode: 935,
          chapter: 938,
          factions: ['kozuki-family'],
          value: {
            it: 'Famiglia Kozuki, sorella minore di Momonosuke; l’oiran Komurasaki della Capitale fiorita',
            en: 'Kozuki family, Momonosuke’s younger sister; Komurasaki, oiran of the Flower Capital',
          },
        },
      ],
      origin: [{ episode: 910, value: WANO }],
      epithet: [
        {
          episode: 935,
          chapter: 938,
          value: { it: 'Komurasaki', en: 'Komurasaki' },
        },
      ],
    },
    'denjiro': {
      relationships: wanoRelationships.denjiro,
      chronicle: wanoChronicles.denjiro,
      role: {
        it: 'Un tempo samurai al servizio di Oden',
        en: 'Once a samurai in Oden’s service',
      },
      log: {
        it: 'Cresce per le strade della Capitale fiorita, e per tirare avanti imbroglia un bottegaio su una pentola. È amico di Kin’emon, il cui cinghiale bianco rubato si tira dietro sulla città il suo genitore gigante. È uno dei nove samurai che servirono Oden, e dalla morte del suo signore nessuno sa che fine abbia fatto.',
        en: 'He grows up on the streets of the Flower Capital, cheating a shopkeeper over a pot to get by. He is a friend of Kin’emon’s, whose stolen white boar brings its giant parent down on the city. He is one of the nine samurai who served Oden, and since his lord’s death nobody knows what has become of him.',
      },
      status: [
        { episode: 960, chapter: 960, value: 'unknown' },
        { episode: 976, chapter: 973, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 960,
          chapter: 960,
          factions: ['nine-red-scabbards', 'kozuki-family'],
          value: RED_SCABBARDS,
        },
        // The Kyoshiro family is on `kyoshiro`, his other record (#2017).
        {
          episode: 976,
          chapter: 973,
          factions: ['nine-red-scabbards', 'kozuki-family'],
          value: {
            it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki; famiglia Kyoshiro, boss',
            en: 'Nine Red Scabbards, retainer of the Kozuki family; Kyoshiro family, boss',
          },
        },
        // He tells the others who he is, and joins them.
        ...allied({
          episode: 979,
          chapter: 975,
          factions: ['nine-red-scabbards', 'kozuki-family'],
          value: {
            it: 'Nove Foderi Rossi, al servizio della famiglia Kozuki; famiglia Kyoshiro, boss',
            en: 'Nine Red Scabbards, retainer of the Kozuki family; Kyoshiro family, boss',
          },
        }),
      ],
      origin: [{ episode: 960, chapter: 960, value: WANO }],
      epithet: [
        {
          episode: 976,
          chapter: 973,
          value: {
            it: 'Kyoshiro; Ushimitsu Kozo',
            en: 'Kyoshiro; Ushimitsu Kozo',
          },
        },
      ],
    },
    'kozuki-sukiyaki': {
      relationships: wanoRelationships['kozuki-sukiyaki'],
      chronicle: wanoChronicles['kozuki-sukiyaki'],
      role: { it: 'Ex shogun del Paese di Wano', en: 'Former shogun of Wano' },
      log: {
        it: 'Governa Wano dal castello della Capitale fiorita mentre il suo erede, Oden, disonora la famiglia a ogni occasione. Dopo aver ascoltato da un attendente l’elenco di quello che Oden ha combinato fin da quando era in fasce, manda al figlio un avviso di ripudio. È lui, più tardi, a dare a Oden il titolo di daimyo di Kuri, quando il figlio ha domato quella terra senza legge.',
        en: 'He rules Wano from the castle in the Flower Capital while his heir, Oden, shames the family at every turn. After hearing an aide list what Oden has done since he was a baby, he sends his son a notice of disavowal. It is he who later gives Oden the title of daimyo of Kuri, once his son has tamed that lawless land.',
      },
      status: [
        { episode: 960, chapter: 960, value: 'unknown' },
        // Episode 965 adapts chapter 965: news of his death spreads.
        { episode: 965, chapter: 965, value: 'presumed-dead' },
        // Episode 1080 adapts chapter 1053: Hitetsu says he is Sukiyaki.
        { episode: 1080, chapter: 1053, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 960,
          chapter: 960,
          factions: ['kozuki-family'],
          value: {
            it: 'Famiglia Kozuki, ex shogun del Paese di Wano',
            en: 'Kozuki family, former shogun of Wano',
          },
        },
        {
          episode: 1080,
          chapter: 1053,
          factions: ['kozuki-family'],
          value: {
            it: 'Famiglia Kozuki, ex shogun; Tengu Yama Hitetsu, fabbro di Amigasa',
            en: 'Kozuki family, former shogun; Tenguyama Hitetsu, swordsmith of Amigasa',
          },
        },
      ],
      origin: [{ episode: 960, chapter: 960, value: WANO }],
      epithet: [
        {
          episode: 1080,
          value: { it: 'Tengu Yama Hitetsu', en: 'Tenguyama Hitetsu' },
        },
      ],
    },
    'shimotsuki-ushimaru': {
      relationships: wanoRelationships['shimotsuki-ushimaru'],
      chronicle: wanoChronicles['shimotsuki-ushimaru'],
      role: { it: 'Defunto daimyo di Ringo', en: 'Late daimyo of Ringo' },
      log: {
        it: 'Ringo, una regione di Wano, era governata dal suo daimyo, che aveva una volpe come compagna. Di lui ormai si parla soltanto come del defunto signore. Nella sua terra ogni tomba è segnata dalla spada del morto, e la volpe ha continuato a sorvegliare quelle tombe anche dopo di lui.',
        en: 'Ringo, a region of Wano, was governed by its daimyo, who had a fox for a companion. He is spoken of now only as the late lord. In his land each grave is marked by the sword of the dead, and the fox went on guarding those graves long after he was gone.',
      },
      status: [{ episode: 954, value: 'deceased' }],
      affiliation: [
        // The anime names his family at 965.
        {
          episode: 954,
          source: 'episode',
          value: { it: 'Ringo, daimyo', en: 'Ringo, daimyo' },
        },
        {
          episode: 954,
          chapter: 962,
          source: 'chapter',
          factions: ['shimotsuki-family'],
          value: {
            it: 'Ringo, daimyo; famiglia Shimotsuki',
            en: 'Ringo, daimyo; Shimotsuki family',
          },
        },
        {
          episode: 965,
          source: 'episode',
          factions: ['shimotsuki-family'],
          value: {
            it: 'Ringo, daimyo; famiglia Shimotsuki',
            en: 'Ringo, daimyo; Shimotsuki family',
          },
        },
        {
          episode: 1046,
          chapter: 1023,
          factions: ['shimotsuki-family'],
          value: {
            it: 'Ringo, daimyo; famiglia Shimotsuki, discendente di Ryuma',
            en: 'Ringo, daimyo; Shimotsuki family, descendant of Ryuma',
          },
        },
      ],
      origin: [{ episode: 954, value: WANO }],
    },
    'hatcha': {
      relationships: wanoRelationships.hatcha,
      chronicle: wanoChronicles.hatcha,
      role: {
        it: 'Gigante dei Pirati delle Cento Bestie',
        en: 'Giant of the Beasts Pirates',
      },
      log: {
        it: 'Quando Queen dà ai suoi il permesso di uccidere i pirati evasi dentro la fortezza, si butta nella mischia roteando un’enorme mazza chiodata. Gli intrusi non si fermano a vedersela con lui: proseguono verso il castello.',
        en: 'When Queen gives his men leave to kill the escaped pirates inside the fortress, he wades in swinging a huge spiked club. The intruders do not stop to fight it out with him: they push on toward the castle.',
      },
      status: [{ episode: 987, value: 'alive' }],
      affiliation: [
        {
          episode: 987,
          chapter: 981,
          factions: ['beasts-pirates'],
          value: { it: 'Pirati delle Cento Bestie', en: 'Beasts Pirates' },
        },
        {
          episode: 1002,
          chapter: 1006,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Numbers',
            en: 'Beasts Pirates, Numbers',
          },
        },
      ],
      // Big Mom says the Numbers come from the Punk Hazard experiments in ch
      // 989, ep 999.
      origin: [
        {
          episode: 999,
          chapter: 989,
          place: 'punk-hazard',
          value: { it: 'Punk Hazard', en: 'Punk Hazard' },
        },
      ],
    },
    // No `devilFruit` line: from 1058 the anime shows him with a horse's body,
    // but never says what gave it to him (a SMILE only in SBS 103), and the
    // archive files no SMILE as a fruit.
    'fuga': {
      relationships: wanoRelationships.fuga,
      chronicle: wanoChronicles.fuga,
      role: { it: 'Gigante di Onigashima', en: 'Giant of Onigashima' },
      log: {
        it: 'Mangia insieme ad altri due giganti in una sala scavata nella roccia della fortezza, lontano dai combattimenti, mentre Scratchmen Apoo cerca di convincere X Drake a un’alleanza e conta tutti e tre dalla sua parte.',
        en: 'He sits eating with two other giants in a cave chamber of the fortress, well away from the fighting, while Scratchmen Apoo tries to talk X Drake into an alliance and counts the three of them on his side.',
      },
      status: [{ episode: 1055, value: 'alive' }],
      affiliation: [
        {
          episode: 1055,
          chapter: 1030,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Numbers',
            en: 'Beasts Pirates, Numbers',
          },
        },
        {
          // Yamato asks for his help against Kazenbo in chapter 1032, episode
          // 1059, and he gladly agrees.
          episode: 1059,
          chapter: 1032,
          factions: ['beasts-pirates'],
          value: {
            it: 'Pirati delle Cento Bestie, Numbers; al fianco di Yamato',
            en: 'Beasts Pirates, Numbers; at Yamato’s side',
          },
        },
      ],
      // Named as one of the Numbers in ch 1030, ep 1055; their Punk Hazard
      // origin is told in ch 989.
      origin: [
        {
          episode: 1055,
          chapter: 1030,
          place: 'punk-hazard',
          value: { it: 'Punk Hazard', en: 'Punk Hazard' },
        },
      ],
    },
    'kazenbo': {
      relationships: wanoRelationships.kazenbo,
      chronicle: wanoChronicles.kazenbo,
      role: {
        it: 'Spettro di fiamme disegnato da Kanjuro',
        en: 'Flame specter drawn by Kanjuro',
      },
      log: {
        it: 'In punto di morte, Kanjuro obbedisce a Orochi un’ultima volta e disegna l’odio ardente del clan Kurozumi. Lo spettro sfila per il castello, attraversa i muri e dà fuoco a tutto quello che tocca, e nella fortezza si sparge la voce che il castello è in fiamme.',
        en: 'Dying, Kanjuro obeys Orochi one last time and draws the burning hatred of the Kurozumi Clan. The specter parades through the castle, passing through walls and setting alight whatever it touches, and word spreads through the fortress that the castle is on fire.',
      },
      status: [{ episode: 1055, value: 'unknown' }],
      affiliation: [
        {
          episode: 1055,
          chapter: 1030,
          factions: ['kurozumi-family'],
          value: {
            it: 'Famiglia Kurozumi, creatura di Kanjuro',
            en: 'Kurozumi family, Kanjuro’s creation',
          },
        },
      ],
    },
    'shimotsuki-kozaburo': {
      relationships: wanoRelationships['shimotsuki-kozaburo'],
      chronicle: wanoChronicles['shimotsuki-kozaburo'],
      role: { it: 'Forgiatore leggendario', en: 'Legendary swordsmith' },
      log: {
        it: 'Nel villaggio natale di Zoro era il vecchio seduto in riva al mare, un samurai secondo le chiacchiere del dojo. Al piccolo Zoro regalò due spade per allenarsi e gli spiegò che una spada maledetta è soltanto una spada che i deboli temono. Il suo nome, Shimotsuki Kozaburo, Zoro lo ricostruisce anni dopo a Onigashima.',
        en: 'In Zoro’s home village he was the old man who sat by the sea, a samurai according to the dojo gossip. He gave young Zoro two swords to practise with, and told him that a cursed sword is only what the weak call a sword they fear. His name, Shimotsuki Kozaburo, Zoro pieces together years later on Onigashima.',
      },
      status: [{ episode: 1060, value: 'deceased' }],
      affiliation: [
        {
          episode: 1060,
          chapter: 1033,
          factions: ['shimotsuki-family'],
          value: {
            it: 'Famiglia Shimotsuki; Villaggio di Shimotsuki, nonno di Kuina',
            en: 'Shimotsuki family; Shimotsuki Village, Kuina’s grandfather',
          },
        },
      ],
      origin: [{ episode: 1060, value: WANO }],
    },
  },
}
