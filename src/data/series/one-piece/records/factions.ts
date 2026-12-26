import { ALABASTA_CREWS } from './alabasta.factions'
import { DRESSROSA_GROUPS } from './dressrosa.factions'
import { EAST_BLUE_GROUPS } from './east-blue.factions'
import { EGGHEAD_GROUPS } from './egghead.factions'
import { FISH_MAN_ISLAND_GROUPS } from './fish-man-island.factions'
import type { OnePieceEntity } from './saga'
import { SKYPIEA_GROUPS } from './skypiea.factions'
import { SUMMIT_WAR_GROUPS } from './summit-war.factions'
import { THRILLER_BARK_GROUPS } from './thriller-bark.factions'
import { WANO_GROUPS } from './wano.factions'
import { WATER_SEVEN_GROUPS } from './water-seven.factions'
import { WHOLE_CAKE_GROUPS } from './whole-cake.factions'

/**
 * One Piece's factions (#2006): one record per group of
 * `~/i18n/dictionaries/one-piece/factions`, under the group's own id and
 * label, spread into the saga that names each (`../sagas`). A group with a
 * body on the ranks page opens with it. Members are tagged on their
 * affiliation entries, or hold a seat. The scenes behind every gate, the
 * gates in doubt and the members left out are in
 * `docs/content-provenance/one-piece-factions.md`. The groups a saga's own
 * characters add are in its `<saga>.factions` (#2009 to #2019, #2420).
 */

/** Named in the East Blue. */
export const EAST_BLUE_FACTIONS: OnePieceEntity[] = [
  {
    // Shanks’s crew in the memory of Luffy’s village.
    id: 'red-hair-pirates',
    kind: 'faction',
    revealedAtEpisode: 4,
    revealedAtChapter: 1,
    name: { it: 'Pirati del Rosso', en: 'Red Hair Pirates' },
    summary: {
      it: 'La ciurma di Shanks, il pirata che ha affidato a Rufy il cappello di paglia. Si è fermata nel suo villaggio quando lui era bambino.',
      en: 'The crew of Shanks, the pirate who left Luffy his straw hat. It stayed in his village when he was a child.',
    },
    visual: { art: 'red-hair-pirates', tint: 'vermilion' },
  },
  {
    // Koby tells Luffy that he wants to join.
    id: 'marines',
    kind: 'faction',
    revealedAtEpisode: 1,
    revealedAtChapter: 2,
    name: { it: 'Marina', en: 'Marines' },
    summary: {
      it: 'La forza che dà la caccia ai pirati. Kobi vuole entrarci.',
      en: 'The force that hunts pirates. Koby wants to join it.',
    },
    visual: { art: 'marines', tint: 'azure' },
  },
  {
    // Zoro joins Luffy.
    id: 'straw-hat-pirates',
    kind: 'faction',
    revealedAtEpisode: 3,
    revealedAtChapter: 6,
    name: { it: 'Pirati di Cappello di Paglia', en: 'Straw Hat Pirates' },
    summary: {
      it: 'La ciurma che Rufy sta mettendo insieme per diventare Re dei Pirati. Zoro è il primo a entrarci.',
      en: 'The crew Luffy is putting together to become King of the Pirates. Zoro is the first to join.',
    },
    visual: { art: 'straw-hat-pirates', tint: 'yellow' },
  },
  {
    // Nami tells Luffy who holds the town.
    id: 'buggy-pirates',
    kind: 'faction',
    revealedAtEpisode: 5,
    revealedAtChapter: 9,
    name: { it: 'Pirati di Bagy', en: 'Buggy Pirates' },
    summary: {
      it: 'La ciurma di Bagy. Ha occupato una cittadina, e Nami le ha rubato qualcosa.',
      en: 'Buggy’s crew. It has taken over a small town, and Nami has stolen from it.',
    },
    visual: { art: 'buggy-pirates', tint: 'flamingo' },
  },
  {
    // Yosaku explains them on the way to Arlong.
    id: 'warlords',
    kind: 'faction',
    revealedAtEpisode: 31,
    revealedAtChapter: 69,
    name: { it: 'Flotta dei Sette', en: 'Seven Warlords of the Sea' },
    summary: {
      it: 'Sette pirati che agiscono con il permesso del governo. Yosaku ne parla a Rufy e Sanji: Mihawk è uno di loro.',
      en: 'Seven pirates who act with the government’s permission. Yosaku tells Luffy and Sanji about them: Mihawk is one.',
    },
    visual: { art: 'warlords', tint: 'wine' },
  },
  {
    // An officer orders Luffy down from the scaffold in Loguetown.
    id: 'world-government',
    kind: 'faction',
    revealedAtEpisode: 52,
    revealedAtChapter: 98,
    name: { it: 'Governo Mondiale', en: 'World Government' },
    summary: {
      it: 'Il governo a cui appartiene il patibolo di Rogue Town. Un ufficiale ordina a Rufy di scendere.',
      en: 'The government that owns the execution platform in Loguetown. An officer orders Luffy to come down from it.',
    },
    visual: { art: 'world-government', tint: 'blue' },
  },
  ...EAST_BLUE_GROUPS.eastBlue,
]

/** Named on the way to Alabasta. */
export const ALABASTA_FACTIONS: OnePieceEntity[] = [
  {
    // Zoro names it to the agents of Whisky Peak.
    id: 'baroque-works',
    kind: 'faction',
    revealedAtEpisode: 64,
    revealedAtChapter: 107,
    name: { it: 'Baroque Works', en: 'Baroque Works' },
    summary: {
      it: 'Una società segreta. I cacciatori di taglie di Whisky Peak lavorano per lei, e Zoro ne conosce il nome.',
      en: 'A secret company. The bounty hunters of Whisky Peak work for it, and Zoro knows its name.',
    },
    visual: { art: 'baroque-works', tint: 'ocher' },
  },
  {
    // Mr. 5 and Miss Valentine say who Miss Wednesday is.
    id: 'alabasta-kingdom',
    kind: 'faction',
    revealedAtEpisode: 65,
    revealedAtChapter: 110,
    name: { it: 'Regno di Alabasta', en: 'Kingdom of Alabasta' },
    summary: {
      it: 'Il regno di cui Miss Wednesday è la principessa. Due agenti della Baroque Works hanno l’ordine di ucciderla.',
      en: 'The kingdom whose princess is Miss Wednesday. Two Baroque Works agents have orders to kill her.',
    },
    visual: { art: 'alabasta-kingdom', tint: 'sand' },
  },
  {
    // Smoker recognises one of its commanders.
    id: 'whitebeard-pirates',
    kind: 'faction',
    revealedAtEpisode: 94,
    revealedAtChapter: 157,
    name: { it: 'Pirati di Barbabianca', en: 'Whitebeard Pirates' },
    summary: {
      it: 'I pirati di Barbabianca. In un ristorante Smoker riconosce il comandante della loro seconda divisione.',
      en: 'Whitebeard’s pirates. In a restaurant Smoker recognises the commander of their second division.',
    },
    visual: { art: 'whitebeard-pirates', tint: 'ivory' },
  },
  ...ALABASTA_CREWS,
]

/** Named in Jaya and on Skypiea. */
export const SKYPIEA_FACTIONS: OnePieceEntity[] = [
  {
    // Laffitte asks the meeting to remember the name.
    id: 'blackbeard-pirates',
    kind: 'faction',
    revealedAtEpisode: 151,
    revealedAtChapter: 234,
    name: { it: 'Pirati di Barbanera', en: 'Blackbeard Pirates' },
    summary: {
      it: 'La ciurma di Marshall D. Teach, ancora poco conosciuta. Lafitte propone il suo capitano per il posto lasciato libero nella Flotta dei Sette.',
      en: 'The crew of Marshall D. Teach, still little known. Laffitte puts its captain forward for the free seat among the Seven Warlords.',
    },
    visual: { art: 'blackbeard-pirates', tint: 'violet' },
  },
  ...SKYPIEA_GROUPS,
]

/** Named in Water Seven and at Enies Lobby. */
export const WATER_SEVEN_FACTIONS: OnePieceEntity[] = [
  {
    // A man in the crowd explains the company to Luffy.
    id: 'galley-la',
    kind: 'faction',
    revealedAtEpisode: 230,
    revealedAtChapter: 324,
    name: { it: 'Galley-La Company', en: 'Galley-La Company' },
    summary: {
      it: 'L’azienda dei carpentieri navali di Water Seven. Sono bravi anche a combattere, e la città ne va fiera.',
      en: 'The company of Water Seven’s shipwrights. They are good fighters too, and the city is proud of them.',
    },
    visual: { art: 'galley-la', tint: 'orange' },
  },
  {
    // The masked agents show Iceburg their faces.
    id: 'cp9',
    kind: 'faction',
    revealedAtEpisode: 244,
    revealedAtChapter: 345,
    name: { it: 'Cipher Pol 9', en: 'Cipher Pol 9' },
    summary: {
      it: 'Un gruppo di agenti segreti. Si tolgono le maschere davanti a Iceburg: lui li conosceva con un altro lavoro.',
      en: 'A group of secret agents. They take off their masks in front of Iceburg, who knew them in other jobs.',
    },
    visual: { art: 'cp9', tint: 'lavender' },
  },
  {
    // Clover speaks to them, and they answer with the order.
    id: 'five-elders',
    kind: 'faction',
    revealedAtEpisode: 277,
    revealedAtChapter: 395,
    name: { it: 'Cinque Astri di Saggezza', en: 'Five Elders' },
    summary: {
      it: 'I cinque uomini al vertice del Governo Mondiale. Quando sentono quanto sa Clover, ordinano di distruggere Ohara.',
      en: 'The five men at the top of the World Government. When they hear how much Clover knows, they order Ohara destroyed.',
    },
    visual: { art: 'five-elders', tint: 'ivory' },
  },
  {
    // Garp explains them to Luffy.
    id: 'emperors',
    kind: 'faction',
    revealedAtEpisode: 314,
    revealedAtChapter: 432,
    name: { it: 'Imperatori', en: 'Emperors' },
    summary: {
      it: 'Quattro capitani pirata che dominano una parte della Rotta Maggiore. Garp dice a Rufy che Shanks è uno di loro.',
      en: 'Four pirate captains who rule part of the Grand Line. Garp tells Luffy that Shanks is one of them.',
    },
    visual: { art: 'emperors', tint: 'magenta' },
  },
  {
    // Garp names Luffy’s father.
    id: 'revolutionary-army',
    kind: 'faction',
    revealedAtEpisode: 314,
    revealedAtChapter: 432,
    name: { it: 'Armata Rivoluzionaria', en: 'Revolutionary Army' },
    summary: {
      it: 'L’esercito guidato da Monkey D. Dragon, l’uomo più ricercato del mondo. Garp rivela che è il padre di Rufy.',
      en: 'The army led by Monkey D. Dragon, the most wanted man in the world. Garp reveals that he is Luffy’s father.',
    },
    visual: { art: 'revolutionary-army', tint: 'green' },
  },
  ...WATER_SEVEN_GROUPS,
]

/** Met on Thriller Bark. */
export const THRILLER_BARK_FACTIONS: OnePieceEntity[] = [
  {
    // Moria gathers his officers, whose crew his own record names.
    id: 'thriller-bark-pirates',
    kind: 'faction',
    revealedAtEpisode: 349,
    revealedAtChapter: 455,
    name: { it: 'Pirati di Thriller Bark', en: 'Thriller Bark Pirates' },
    summary: {
      it: 'La ciurma di Gekko Moria. Con lui ci sono Hogback, Absalom e Perona, e un esercito di zombie mosso dalle ombre rubate.',
      en: 'Gecko Moria’s crew. Hogback, Absalom and Perona are with him, and an army of zombies moved by stolen shadows.',
    },
    visual: { art: 'thriller-bark-pirates', tint: 'lavender' },
  },
  ...THRILLER_BARK_GROUPS,
]

/** Named between Sabaody and Amazon Lily. */
export const SUMMIT_WAR_FACTIONS: OnePieceEntity[] = [
  {
    // Shakky counts them for the crew.
    id: 'supernovae',
    kind: 'faction',
    revealedAtEpisode: 392,
    revealedAtChapter: 498,
    name: { it: 'Supernove', en: 'Supernovas' },
    summary: {
      it: 'Undici pirati esordienti con taglie da oltre 100 milioni di berry, che si trovano tutti nello stesso momento all’Arcipelago Sabaody. Shakky ne parla ai Cappello di Paglia.',
      en: 'Eleven rookie pirates with bounties over 100 million berries, all on the Sabaody Archipelago at once. Shakky tells the Straw Hats about them.',
    },
    visual: { art: 'supernovae', tint: 'cyan' },
  },
  {
    // Momonga’s men remember the stories told about them.
    id: 'kuja-pirates',
    kind: 'faction',
    revealedAtEpisode: 410,
    revealedAtChapter: 516,
    name: { it: 'Pirate Kuja', en: 'Kuja Pirates' },
    summary: {
      it: 'Le piratesse guidate da Boa Hancock. I marine ricordano storie spaventose su di loro.',
      en: 'The women pirates led by Boa Hancock. The Marines remember frightening stories about them.',
    },
    visual: { art: 'kuja-pirates', tint: 'pink' },
  },
  ...EAST_BLUE_GROUPS.summitWar,
  ...WHOLE_CAKE_GROUPS.summitWar,
  ...SUMMIT_WAR_GROUPS,
]

/** Named on Fish-Man Island. */
export const FISH_MAN_ISLAND_FACTIONS: OnePieceEntity[] = [
  {
    // Tamago speaks for them at the sweet factory.
    id: 'big-mom-pirates',
    kind: 'faction',
    revealedAtEpisode: 571,
    revealedAtChapter: 653,
    name: { it: 'Pirati di Big Mom', en: 'Big Mom Pirates' },
    summary: {
      it: 'La ciurma di Big Mom. Protegge l’isola degli uomini-pesce in cambio di dolci, e manda i suoi a ritirarli.',
      en: 'Big Mom’s crew. It protects Fish-Man Island in exchange for sweets, and sends its members to collect them.',
    },
    visual: { art: 'big-mom-pirates', tint: 'flamingo' },
  },
  ...FISH_MAN_ISLAND_GROUPS,
]

/** Named from Punk Hazard to Dressrosa. */
export const DRESSROSA_FACTIONS: OnePieceEntity[] = [
  {
    // The men in protective suits report to their Master.
    id: 'punk-hazard-laboratory',
    kind: 'faction',
    revealedAtEpisode: 584,
    revealedAtChapter: 659,
    name: { it: 'Laboratorio di Punk Hazard', en: 'Punk Hazard laboratory' },
    summary: {
      it: 'Un laboratorio sull’isola di Punk Hazard. Ci lavorano uomini in tuta protettiva, agli ordini di qualcuno che chiamano Maestro.',
      en: 'A laboratory on the island of Punk Hazard. Men in protective suits work there, under someone they call Master.',
    },
    visual: { art: 'punk-hazard-laboratory', tint: 'acid' },
  },
  {
    // Baby 5 and Buffalo are introduced over the sea.
    id: 'donquixote-pirates',
    kind: 'faction',
    revealedAtEpisode: 618,
    revealedAtChapter: 692,
    name: { it: 'Pirati di Donquijote', en: 'Donquixote Pirates' },
    summary: {
      it: 'I pirati di Do Flamingo. Baby 5 e Buffalo arrivano a Punk Hazard, e lui ordina di riportargli Caesar.',
      en: 'Doflamingo’s pirates. Baby 5 and Buffalo reach Punk Hazard, and he orders them to bring Caesar back to him.',
    },
    visual: { art: 'donquixote-pirates', tint: 'pink' },
  },
  {
    // Law sees its agents arrive.
    id: 'cp0',
    kind: 'faction',
    revealedAtEpisode: 635,
    revealedAtChapter: 705,
    name: { it: 'Cipher Pol 0', en: 'Cipher Pol 0' },
    summary: {
      it: 'L’agenzia di informazioni più forte del mondo. I suoi agenti arrivano a Dressrosa, dove Do Flamingo ha appena rinunciato al trono.',
      en: 'The strongest intelligence agency in the world. Its agents arrive in Dressrosa, where Doflamingo has just given up the throne.',
    },
    visual: { art: 'cp0', tint: 'ivory' },
  },
  {
    // Robin wakes up among the dwarves.
    id: 'tontatta',
    kind: 'faction',
    revealedAtEpisode: 641,
    revealedAtChapter: 711,
    name: { it: 'Regno di Tontatta', en: 'Tontatta Kingdom' },
    summary: {
      it: 'Il regno dei nani, sotto la foresta di Green Bit. Robin ci si risveglia prigioniera, e promette di mantenere il segreto.',
      en: 'The kingdom of the dwarves, under the forest of Green Bit. Robin wakes up a prisoner there, and promises to keep its secret.',
    },
    visual: { art: 'tontatta', tint: 'green' },
  },
  {
    // Kaido is introduced.
    id: 'beasts-pirates',
    kind: 'faction',
    revealedAtEpisode: 739,
    revealedAtChapter: 795,
    name: { it: 'Pirati delle Cento Bestie', en: 'Beasts Pirates' },
    summary: {
      it: 'La ciurma di Kaido, uno dei Quattro Imperatori, che nessuno è mai riuscito a uccidere.',
      en: 'The crew of Kaido, one of the Four Emperors, whom nobody has ever managed to kill.',
    },
    visual: { art: 'beasts-pirates', tint: 'violet' },
  },
  {
    // Seven captains drink the cups Luffy refuses.
    id: 'straw-hat-grand-fleet',
    kind: 'faction',
    revealedAtEpisode: 745,
    revealedAtChapter: 800,
    name: {
      it: 'Grande Flotta di Cappello di Paglia',
      en: 'Straw Hat Grand Fleet',
    },
    summary: {
      it: 'Le sette ciurme che giurano fedeltà a Rufy dopo Dressrosa. Lui rifiuta, ma i capitani bevono lo stesso le coppe di sakè.',
      en: 'The seven crews that swear loyalty to Luffy after Dressrosa. He refuses, but their captains drink the cups of sake anyway.',
    },
    visual: { art: 'straw-hat-grand-fleet', tint: 'yellow' },
  },
  ...DRESSROSA_GROUPS,
]

/** Named on Zou. */
export const WHOLE_CAKE_FACTIONS: OnePieceEntity[] = [
  {
    // Kin’emon says whose retainer he is.
    id: 'kozuki-family',
    kind: 'faction',
    revealedAtEpisode: 767,
    revealedAtChapter: 816,
    name: { it: 'Famiglia Kozuki', en: 'Kozuki family' },
    summary: {
      it: 'Una famiglia del Paese di Wano. Kin’emon dice di essere al suo servizio, e i visoni si inginocchiano: sono suoi alleati.',
      en: 'A family of Wano Country. Kin’emon says that he serves it, and the minks kneel: they are its allies.',
    },
    visual: { art: 'kozuki-family', tint: 'red' },
  },
  {
    // The allies of Zou say what they will do next.
    id: 'ninja-pirate-mink-samurai-alliance',
    kind: 'faction',
    revealedAtEpisode: 772,
    revealedAtChapter: 820,
    name: {
      it: 'Alleanza ninja-pirati-visoni-samurai',
      en: 'Ninja-Pirate-Mink-Samurai Alliance',
    },
    summary: {
      it: 'Samurai fedeli ai Kozuki, visoni, ninja e pirati uniti contro lo shogun di Wano e Kaido.',
      en: 'Samurai loyal to the Kozuki, minks, ninja and pirates united against the shogun of Wano and Kaido.',
    },
    visual: { art: 'ninja-pirate-mink-samurai-alliance', tint: 'orange' },
  },
  ...EAST_BLUE_GROUPS.wholeCake,
  ...EGGHEAD_GROUPS.wholeCake,
  ...WHOLE_CAKE_GROUPS.wholeCake,
]

/** Named in Wano Country. */
export const WANO_FACTIONS: OnePieceEntity[] = [
  {
    // Orochi names them at his banquet.
    id: 'nine-red-scabbards',
    kind: 'faction',
    revealedAtEpisode: 927,
    revealedAtChapter: 932,
    name: { it: 'Nove Foderi Rossi', en: 'Nine Red Scabbards' },
    summary: {
      it: 'Nove samurai della famiglia Kozuki. Lo shogun Orochi teme che siano tornati, guidati da Kin’emon, per riprendersi Wano.',
      en: 'Nine samurai of the Kozuki family. The shogun Orochi fears that they have come back, led by Kin’emon, to retake Wano.',
    },
    visual: { art: 'nine-red-scabbards', tint: 'vermilion' },
  },
  {
    // Shinobu tells the crew about Hyogoro.
    id: 'kurozumi-family',
    kind: 'faction',
    revealedAtEpisode: 931,
    revealedAtChapter: 935,
    name: { it: 'Famiglia Kurozumi', en: 'Kurozumi family' },
    summary: {
      it: 'La famiglia dello shogun Orochi. Shinobu racconta che Hyogoro è stato ucciso perché si era rifiutato di servirla.',
      en: 'The family of the shogun Orochi. Shinobu says that Hyogoro was killed because he refused to serve it.',
    },
    visual: { art: 'kurozumi-family', tint: 'wine' },
  },
  {
    // Kid shows the Straw Hats what he has heard about Buggy.
    id: 'cross-guild',
    kind: 'faction',
    revealedAtEpisode: 1083,
    revealedAtChapter: 1056,
    name: { it: 'Cross Guild', en: 'Cross Guild' },
    summary: {
      it: 'Una nuova organizzazione che unisce Bagy, Crocodile e Mihawk. Kidd ne porta la notizia a Rufy.',
      en: 'A new organisation that joins Buggy, Crocodile and Mihawk. Kid brings Luffy the news of it.',
    },
    visual: { art: 'cross-guild', tint: 'teal' },
  },
  ...EAST_BLUE_GROUPS.wano,
  ...WANO_GROUPS,
  ...EGGHEAD_GROUPS.wano,
]

/** Named after Wano. */
export const EGGHEAD_FACTIONS: OnePieceEntity[] = [
  {
    // Dragon names them when Sabo comes back from Mary Geoise.
    id: 'knights-of-god',
    kind: 'faction',
    revealedAtEpisode: 1117,
    revealedAtChapter: 1083,
    name: { it: 'Cavalieri divini', en: 'Knights of God' },
    summary: {
      it: 'Cavalieri al servizio del Governo Mondiale. Dragon ne parla quando Sabo torna da Mary Geoise.',
      en: 'Knights who serve the World Government. Dragon speaks of them when Sabo comes back from Mary Geoise.',
    },
    visual: { art: 'knights-of-god', tint: 'sand' },
  },
  ...EGGHEAD_GROUPS.egghead,
]
