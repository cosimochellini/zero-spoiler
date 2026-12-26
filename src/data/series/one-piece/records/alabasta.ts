import { allied } from '~/data/series/one-piece/steps'
import type { Faction } from '~/lib/view/faction'

import { alabastaChronicles } from './alabasta.chronicle'
import { alabastaRelationships } from './alabasta.relationships'
import type { OnePieceSaga } from './saga'

/**
 * The Alabasta saga, episodes 62 to 135: over Reverse Mountain into the
 * Grand Line, a whale, two giants, a snow kingdom, and a desert war run by
 * an organisation rather than a pirate.
 */

const STRAW_HATS = {
  it: 'Pirati di Cappello di Paglia',
  en: 'Straw Hat Pirates',
}

const BW_AGENT_ROLE = {
  it: 'Agente di Baroque Works',
  en: 'Baroque Works agent',
}

const BW = { it: 'Baroque Works', en: 'Baroque Works' }

const CROSS_GUILD_ROLE = {
  it: 'Membro della Cross Guild',
  en: 'Cross Guild member',
}

const BW_OFFICER_ROLE = {
  it: 'Agente ufficiale di Baroque Works',
  en: 'Baroque Works officer agent',
}

const BW_OFFICER = {
  it: 'Baroque Works, agente ufficiale',
  en: 'Baroque Works, officer agent',
}

const BW_FRONTIER_ROLE = { it: 'Agente di frontiera', en: 'Frontier agent' }

const BW_FRONTIER = {
  it: 'Baroque Works, agente di frontiera',
  en: 'Baroque Works, frontier agent',
}

const UNLUCKIES_ROLE = {
  it: 'Messaggero di Baroque Works',
  en: 'Baroque Works messenger',
}

const UNLUCKIES = {
  it: 'Baroque Works, gli Unluckies',
  en: 'Baroque Works, the Unluckies',
}

const DRUM_KINGDOM = { it: 'Regno di Drum', en: 'Drum Kingdom' }

const IMPEL_DOWN = {
  it: 'Prigioniero di Impel Down',
  en: 'Prisoner of Impel Down',
}

const FORMER_BW_OFFICER = {
  it: 'Ex agente ufficiale di Baroque Works',
  en: 'Former Baroque Works officer agent',
}

// Crocodile is beaten in chapter 210, episode 126, and Tashigi arrests him in
// chapter 211, episode 127: the company ends there, for the agents who are
// caught and for those who are not (#2010).
const COMPANY_FALLS = { episode: 127, chapter: 211 }

const INDEPENDENT: Faction[] = ['independent']

/** The last step of a fruit eater, whose entries always carry a tag. */
const OFFICER_LEAVES = {
  ...COMPANY_FALLS,
  factions: INDEPENDENT,
  value: FORMER_BW_OFFICER,
}

const FORMER_BW_FRONTIER = {
  it: 'Ex agente di frontiera di Baroque Works',
  en: 'Former Baroque Works frontier agent',
}

const FORMER_UNLUCKIES = {
  it: 'Ex messaggero di Baroque Works',
  en: 'Former Baroque Works messenger',
}

const MISS_FRIDAY_FORMER = {
  it: 'Ex messaggera di Baroque Works',
  en: 'Former Baroque Works messenger',
}

const GIANT_CAPTAIN = {
  it: 'Pirati Giganti Guerrieri, co-capitano',
  en: 'Giant Warrior Pirates, co-captain',
}

const ALABASTA = { it: 'Alabasta', en: 'Alabasta' }

const DRUM_ISLAND = { it: 'Isola di Drum', en: 'Drum Island' }

export const alabasta: OnePieceSaga = {
  name: { it: 'Saga di Alabasta', en: 'Alabasta Saga' },
  entries: [
    {
      id: 'reverse-mountain',
      kind: 'arc',
      revealedAtEpisode: 62,
      revealedAtChapter: 101,
      name: { it: 'Reverse Mountain', en: 'Reverse Mountain' },
      summary: {
        it: 'Una montagna al confine della Rotta Maggiore dove il mare scorre in salita: le correnti dei quattro mari la risalgono fino alla vetta, e da lì le navi precipitano nella Rotta Maggiore.',
        en: 'A mountain at the edge of the Grand Line where the sea runs uphill: the currents of the four seas climb it to the summit, and from there ships drop into the Grand Line.',
      },
      visual: { art: 'reverse-mountain', tint: 'teal' },
    },
    {
      id: 'laboon',
      kind: 'character',
      revealedAtEpisode: 62,
      revealedAtChapter: 105,
      name: { it: 'Lovon', en: 'Laboon' },
      summary: {
        it: 'Una balena grande come un’isola che aspetta davanti alla Reverse Mountain, con la fronte piena di cicatrici perché la sbatte contro la scogliera.',
        en: 'A whale the size of an island waiting at Reverse Mountain, his forehead scarred from beating it against the cliff.',
      },
      visual: { art: 'laboon', tint: 'ivory' },
    },
    {
      id: 'crocus',
      kind: 'character',
      revealedAtEpisode: 62,
      revealedAtChapter: 105,
      name: { it: 'Crocus', en: 'Crocus' },
      summary: {
        it: 'Il guardiano del faro dei Promontori Gemelli, un vecchio con la camicia a fiori che vive dentro la balena di cui si prende cura.',
        en: 'The keeper of the Twin Cape lighthouse, an old man in a flowered shirt who lives inside the whale he looks after.',
      },
      visual: { art: 'crocus', tint: 'teal' },
    },
    {
      id: 'twin-cape',
      kind: 'place',
      revealedAtEpisode: 62,
      revealedAtChapter: 105,
      // Gated with Crocus, whose summary names his lighthouse: he introduces
      // himself as its keeper in chapter 103, so 105 is the safe later pin.
      name: { it: 'Promontori Gemelli', en: 'Twin Cape' },
      summary: {
        it: 'I due fari ai piedi della Reverse Mountain, uno per lato del canale da cui le navi scendono nella Rotta Maggiore. Un vecchio ne custodisce uno, e lì una balena aspetta da cinquant’anni.',
        en: 'The two lighthouses at the foot of Reverse Mountain, one on each side of the channel that brings ships down into the Grand Line. An old man keeps one of them, and a whale has waited there for fifty years.',
      },
      visual: { art: 'twin-cape', tint: 'teal' },
    },
    {
      id: 'mr-9',
      kind: 'character',
      revealedAtEpisode: 63,
      revealedAtChapter: 107,
      name: { it: 'Mr. Nine', en: 'Mr. 9' },
      summary: {
        it: 'Un uomo con la corona in testa che entra con la sua socia nello stomaco di una balena per ucciderla e non dice per chi lavora.',
        en: 'A man in a crown who gets into a whale’s stomach with his partner to kill it, and will not say who he works for.',
      },
      visual: { art: 'mr-9', tint: 'blue' },
    },
    {
      id: 'whisky-peak-arc',
      kind: 'arc',
      revealedAtEpisode: 64,
      revealedAtChapter: 106,
      name: { it: 'Whisky Peak', en: 'Whisky Peak' },
      summary: {
        it: 'Una città della Rotta Maggiore dove gli abitanti accolgono i pirati con un banchetto.',
        en: 'A Grand Line town where the townspeople welcome pirates with a banquet.',
      },
      visual: { art: 'whisky-peak-arc', tint: 'acid' },
    },
    {
      id: 'igaram',
      kind: 'character',
      revealedAtEpisode: 64,
      revealedAtChapter: 114,
      name: { it: 'Igaram', en: 'Igaram' },
      summary: {
        it: 'Il capo di una città che accoglie i pirati a braccia aperte, un uomo con i capelli a boccoli che li vuole vivi per incassare la taglia.',
        en: 'The head of a town that welcomes pirates with open arms, a man with his hair in curls who wants them alive to collect the bounty.',
      },
      visual: { art: 'igaram', tint: 'yellow' },
    },
    {
      id: 'miss-monday',
      kind: 'character',
      revealedAtEpisode: 64,
      revealedAtChapter: 114,
      name: { it: 'Miss Monday', en: 'Miss Monday' },
      summary: {
        it: 'Un’agente vestita da suora che al banchetto sfida i pirati a chi beve di più, finché non crollano addormentati.',
        en: 'An agent dressed as a nun who takes on the pirates in a drinking contest at the banquet, until they fall asleep.',
      },
      visual: { art: 'miss-monday', tint: 'sand' },
    },
    {
      id: 'karoo',
      kind: 'character',
      revealedAtEpisode: 65,
      revealedAtChapter: 114,
      name: { it: 'Karl', en: 'Karoo' },
      summary: {
        it: 'Un’anatra da corsa con la sella sul dorso e la borraccia al collo, che porta in groppa la sua padrona.',
        en: 'A racing duck with a saddle on his back and a canteen at his neck, who carries his mistress.',
      },
      visual: { art: 'karoo', tint: 'orange' },
    },
    {
      id: 'whisky-peak',
      kind: 'place',
      revealedAtEpisode: 64,
      revealedAtChapter: 107,
      name: { it: 'Whisky Peak', en: 'Whisky Peak' },
      summary: {
        it: 'La prima isola della Rotta Maggiore su cui la ciurma sbarca, una città che accoglie i pirati con applausi e liquore, tra rocce a forma di cactus coperte di tombe.',
        en: 'The crew’s first island on the Grand Line, a town that cheers pirates ashore with liquor and a party, among cactus-shaped rocks covered in graves.',
      },
      visual: { art: 'whisky-peak', tint: 'lavender' },
    },
    {
      id: 'mr-5',
      kind: 'character',
      revealedAtEpisode: 66,
      revealedAtChapter: 114,
      name: { it: 'Mr. Five', en: 'Mr. 5' },
      summary: {
        it: 'Un agente il cui corpo è esplosivo: si stacca di dosso un pezzetto qualsiasi e lo lancia come una pallottola che scoppia.',
        en: 'An agent whose body is an explosive: he flicks away some small piece of himself and it goes off like a bullet.',
      },
      visual: { art: 'mr-5', tint: 'ocher' },
    },
    {
      id: 'miss-valentine',
      kind: 'character',
      revealedAtEpisode: 66,
      revealedAtChapter: 114,
      name: { it: 'Miss Valentine', en: 'Miss Valentine' },
      summary: {
        it: 'Un’agente che scende dal cielo ridendo appesa a un ombrello, e che cambia peso per schiacciare chi sta sotto.',
        en: 'An agent who drifts down laughing under an umbrella, changing her weight to crush whoever is below.',
      },
      visual: { art: 'miss-valentine', tint: 'yellow' },
    },
    {
      id: 'nefertari-vivi',
      kind: 'character',
      revealedAtEpisode: 67,
      revealedAtChapter: 114,
      name: { it: 'Nefertari Bibi', en: 'Nefertari Vivi' },
      // Her codename, from her first scene inside Laboon.
      shortNames: {
        add: [
          {
            episode: 62,
            chapter: 103,
            name: { it: 'Miss Wednesday', en: 'Miss Wednesday' },
          },
        ],
      },
      summary: {
        it: 'Una principessa che si è infiltrata sotto falso nome in un’organizzazione criminale per scoprire chi vuole rovesciare il suo regno, e che ora quell’organizzazione vuole morta.',
        en: 'A princess who joined a criminal organisation under a false name to learn who is trying to topple her kingdom, and whom that organisation now wants dead.',
      },
      visual: { art: 'nefertari-vivi', tint: 'azure' },
    },
    {
      id: 'little-garden-arc',
      kind: 'arc',
      revealedAtEpisode: 70,
      revealedAtChapter: 115,
      name: { it: 'Little Garden', en: 'Little Garden' },
      summary: {
        it: 'Un’isola preistorica della Rotta Maggiore, coperta di giungla e abitata dai dinosauri.',
        en: 'A prehistoric island on the Grand Line, covered in jungle and home to dinosaurs.',
      },
      visual: { art: 'little-garden-arc', tint: 'green' },
    },
    {
      id: 'mr-3',
      kind: 'character',
      revealedAtEpisode: 70,
      revealedAtChapter: 120,
      name: { it: 'Mr. Three', en: 'Mr. 3' },
      // His real name.
      shortNames: {
        add: [
          {
            episode: 433,
            chapter: 532,
            name: { it: 'Galdino', en: 'Galdino' },
          },
        ],
      },
      summary: {
        it: 'Un agente con i capelli a forma di tre, che beve tè in vacanza quando viene a sapere che Mr. Five è stato sconfitto.',
        en: 'An agent with hair shaped like a three, drinking tea on holiday when he learns that Mr. 5 has been beaten.',
      },
      visual: { art: 'mr-3', tint: 'ivory' },
    },
    {
      id: 'miss-goldenweek',
      kind: 'character',
      revealedAtEpisode: 70,
      revealedAtChapter: 120,
      name: { it: 'Miss Golden Week', en: 'Miss Goldenweek' },
      summary: {
        it: 'Una ragazzina in vacanza con il suo socio, che aspetta giorni prima di dirgli che sono arrivati i loro nuovi ordini.',
        en: 'A girl on holiday with her partner, who waits days before telling him that their next orders have come.',
      },
      visual: { art: 'miss-goldenweek', tint: 'pink' },
    },
    {
      id: 'dorry',
      kind: 'character',
      revealedAtEpisode: 71,
      revealedAtChapter: 116,
      name: { it: 'Dori', en: 'Dorry' },
      summary: {
        it: 'Un gigante alto quanto una torre che vive a Little Garden, con uno scudo rotondo e una spada, e duella da cento anni con un altro gigante.',
        en: 'A giant as tall as a tower living on Little Garden, round shield and sword in hand, a hundred years into a duel with another giant.',
      },
      visual: { art: 'dorry', tint: 'green' },
    },
    {
      id: 'brogy',
      kind: 'character',
      revealedAtEpisode: 71,
      revealedAtChapter: 116,
      name: { it: 'Brogi', en: 'Brogy' },
      summary: {
        it: 'Un gigante con la barba a forma di lama d’ascia, un’ascia enorme e un duello che va avanti da cento anni.',
        en: 'A giant with a beard shaped like an axe blade, an enormous axe and a duel a hundred years old.',
      },
      visual: { art: 'brogy', tint: 'vermilion' },
    },
    {
      id: 'little-garden',
      kind: 'place',
      revealedAtEpisode: 70,
      revealedAtChapter: 115,
      name: { it: 'Little Garden', en: 'Little Garden' },
      summary: {
        it: 'Un’isola di giungla della Rotta Maggiore rimasta ferma all’età dei dinosauri, che prende il nome da ciò che è per chi ci abita: un piccolo giardino.',
        en: 'A jungle island on the Grand Line still living in the age of the dinosaurs, named for what it is to those who live there: a small garden.',
      },
      visual: { art: 'little-garden', tint: 'teal' },
    },
    {
      id: 'drum-island-arc',
      kind: 'arc',
      revealedAtEpisode: 80,
      revealedAtChapter: 130,
      name: { it: 'Isola di Drum', en: 'Drum Island' },
      summary: {
        it: 'La navigatrice ha la febbre alta e a bordo non c’è un medico: prima di Alabasta, la ciurma deve trovarne uno.',
        en: 'The navigator is burning with fever and there is no doctor on board: before Alabasta, the crew has to find one.',
      },
      visual: { art: 'drum-island-arc', tint: 'ice' },
    },
    {
      id: 'wapol',
      kind: 'character',
      revealedAtEpisode: 79,
      revealedAtChapter: 133,
      name: { it: 'Wapol', en: 'Wapol' },
      summary: {
        it: 'Un capitano pirata con la mascella di latta, che emerge accanto alla Going Merry cercando la rotta per il Regno di Drum, mangia una spada insieme alla carne infilzata e poi comincia a mangiarsi la nave.',
        en: 'A pirate captain with a tin-plate jaw, who comes up beside the Going Merry looking for the way to Drum Kingdom, eats a sword along with the meat on it and then starts on the ship.',
      },
      visual: { art: 'wapol', tint: 'wine' },
    },
    {
      id: 'bon-clay',
      kind: 'character',
      revealedAtEpisode: 78,
      revealedAtChapter: 133,
      name: { it: 'Mr. Two Bon Kure', en: 'Bon Clay' },
      // His real name.
      shortNames: {
        add: [
          {
            episode: 433,
            chapter: 532,
            name: { it: 'Bentham', en: 'Bentham' },
          },
        ],
      },
      summary: {
        it: 'Un ballerino con il cappotto da cigno, mandato a Little Garden a occuparsi di Mr. Three.',
        en: 'A dancer in a swan coat, sent to Little Garden to deal with Mr. 3.',
      },
      visual: { art: 'bon-clay', tint: 'flamingo' },
    },
    {
      id: 'dalton',
      kind: 'character',
      revealedAtEpisode: 80,
      revealedAtChapter: 135,
      name: { it: 'Dolton', en: 'Dalton' },
      summary: {
        it: 'Il capitano della guardia dell’isola di Drum, un uomo enorme con una grossa vanga nel fodero sulla schiena, che ordina ai pirati di andarsene e poi, quando chinano la testa, li accoglie.',
        en: 'The captain of Drum Island’s guard, a huge man with an outsized spade sheathed on his back, who orders the pirates away and then, once they bow their heads, takes them in.',
      },
      visual: { art: 'dalton', tint: 'teal' },
    },
    {
      id: 'mr-11',
      kind: 'character',
      revealedAtEpisode: 79,
      revealedAtChapter: 130,
      name: { it: 'Mr. Eleven', en: 'Mr. 11' },
      summary: {
        it: 'Un agente catturato dalla Marina e legato all’albero maestro della nave di Smoker, che giura di non aver mai sentito parlare dell’organizzazione per cui lavora.',
        en: 'An agent caught by the Marines and tied to the mast of Smoker’s ship, who swears he has never heard of the organisation he works for.',
      },
      visual: { art: 'mr-11', tint: 'azure' },
    },
    {
      id: 'drum-island',
      kind: 'place',
      revealedAtEpisode: 80,
      revealedAtChapter: 134,
      name: { it: 'Isola di Drum', en: 'Drum Island' },
      // The kingdom Wapol asks the way to.
      shortNames: {
        add: [{ episode: 79, chapter: 131, name: { it: 'Drum', en: 'Drum' } }],
      },
      summary: {
        it: 'Un’isola invernale della Rotta Maggiore sotto montagne a forma di tamburo, un paese che per ora non ha un nome e una sola dottoressa, che vive nel castello sulla vetta più alta.',
        en: 'A winter island on the Grand Line under drum-shaped mountains, a country with no name for now, and a single doctor, who lives in the castle on the highest peak.',
      },
      visual: { art: 'drum-island', tint: 'blue' },
    },
    {
      id: 'kureha',
      kind: 'character',
      revealedAtEpisode: 82,
      revealedAtChapter: 136,
      name: { it: 'Kureha', en: 'Kureha' },
      summary: {
        it: 'Una dottoressa di centotrentanove anni che vive nel castello sulla vetta e per una visita chiede metà dei soldi di una taverna.',
        en: 'A doctor of a hundred and thirty-nine who lives in the castle on the peak and asks half a tavern’s money for a visit.',
      },
      visual: { art: 'kureha', tint: 'violet' },
    },
    {
      id: 'tony-tony-chopper',
      kind: 'character',
      revealedAtEpisode: 83,
      revealedAtChapter: 134,
      name: { it: 'TonyTony Chopper', en: 'Tony Tony Chopper' },
      summary: {
        it: 'Una renna che accompagna una dottoressa di 139 anni nelle visite e le fa da assistente.',
        en: 'A reindeer who goes with a 139-year-old doctor on her visits and assists her.',
      },
      visual: { art: 'tony-tony-chopper', tint: 'pink' },
    },
    {
      id: 'hiluluk',
      kind: 'character',
      revealedAtEpisode: 85,
      revealedAtChapter: 143,
      name: { it: 'Hirurukù', en: 'Hiluluk' },
      summary: {
        it: 'Un ciarlatano con una bandiera pirata tutta sua, convinto che nessuna malattia sia incurabile, che ha raccolto una renna e le ha dato un nome.',
        en: 'A quack with a pirate flag of his own, certain that no illness is incurable, who took in a reindeer and gave him a name.',
      },
      visual: { art: 'hiluluk', tint: 'pink' },
    },
    {
      id: 'chess',
      kind: 'character',
      revealedAtEpisode: 87,
      revealedAtChapter: 147,
      name: { it: 'Scacco', en: 'Chess' },
      summary: {
        it: 'Il capo di stato maggiore di Wapol, un arciere dalla faccia triste in costume da giullare che mette per iscritto le leggi del suo re e scocca frecce che bruciano.',
        en: 'Wapol’s chief of staff, a sad-faced archer in a jester’s costume who writes down his king’s laws and fires arrows that burn.',
      },
      visual: { art: 'chess', tint: 'violet' },
    },
    {
      id: 'kuromarimo',
      kind: 'character',
      revealedAtEpisode: 87,
      revealedAtChapter: 147,
      name: { it: 'Kuromarino', en: 'Kuromarimo' },
      summary: {
        it: 'Il magistrato di Wapol, un pugile coperto di capigliature afro che lancia ciuffi di capelli contro i nemici perché gli restino attaccati addosso.',
        en: 'Wapol’s magistrate, a boxer covered in afros who throws tufts of his hair at his enemies so that they stick.',
      },
      visual: { art: 'kuromarimo', tint: 'wine' },
    },
    {
      id: 'mr-13',
      kind: 'character',
      revealedAtEpisode: 91,
      revealedAtChapter: 155,
      name: { it: 'Mr. Thirteen', en: 'Mr. 13' },
      summary: {
        it: 'Una lontra con gli occhiali da sole e una tuta a pois che, in coppia con un avvoltoio, porta gli ordini del capo e punisce gli agenti che falliscono.',
        en: 'An otter in sunglasses and a polka-dot jumpsuit who, with a vulture for a partner, carries the boss’s orders and punishes the agents who fail him.',
      },
      visual: { art: 'mr-13', tint: 'lavender' },
    },
    {
      id: 'miss-friday',
      kind: 'character',
      revealedAtEpisode: 91,
      revealedAtChapter: 155,
      name: { it: 'Miss Friday', en: 'Miss Friday' },
      summary: {
        it: 'Un avvoltoio con cuffia e occhiali da aviatore che porta in volo una lontra sopra la Rotta Maggiore e sgancia bombe sugli agenti che deludono il capo.',
        en: 'A vulture in an aviator’s cap and goggles who flies an otter over the Grand Line and drops bombs on the agents who fail the boss.',
      },
      visual: { art: 'miss-friday', tint: 'orange' },
    },
    {
      id: 'alabasta',
      kind: 'arc',
      revealedAtEpisode: 92,
      revealedAtChapter: 155,
      name: { it: 'Saga di Alabasta', en: 'Alabasta Saga' },
      // The kingdom, named when Vivi is unmasked at Whisky Peak.
      shortNames: {
        add: [
          {
            episode: 65,
            chapter: 110,
            name: { it: 'Alabasta', en: 'Alabasta' },
          },
        ],
      },
      summary: {
        it: 'Un regno del deserto sull’orlo della guerra civile, e la prima volta che la ciurma si oppone a un’organizzazione invece che a un pirata.',
        en: 'A desert kingdom on the edge of civil war, and the first time the crew stands against an organisation rather than a pirate.',
      },
      visual: { art: 'alabasta', tint: 'sand' },
    },
    {
      id: 'crocodile',
      kind: 'character',
      revealedAtEpisode: 92,
      revealedAtChapter: 155,
      name: { it: 'Crocodile', en: 'Crocodile' },
      // His codename, on the call Sanji answers.
      shortNames: {
        add: [
          { episode: 76, chapter: 126, name: { it: 'Mr. Zero', en: 'Mr. 0' } },
        ],
      },
      summary: {
        it: 'Un pirata autorizzato dal Governo, con un uncino d’oro al posto della mano sinistra, che ad Alabasta viene acclamato come un eroe e dirige in segreto l’organizzazione che il regno teme.',
        en: 'A government-sanctioned pirate with a golden hook for a left hand, hailed as a hero in Alabasta and secretly running the organisation the kingdom fears.',
      },
      visual: { art: 'crocodile', tint: 'sand' },
    },
    {
      id: 'alubarna',
      kind: 'place',
      revealedAtEpisode: 92,
      revealedAtChapter: 161,
      name: { it: 'Alubarna', en: 'Alubarna' },
      summary: {
        it: 'La città del palazzo reale di Alabasta, un edificio a cupole tra due torri, dove regna il padre di Bibi e dove si ringrazia Crocodile per aver tenuto lontani i pirati.',
        en: 'The city of Alabasta’s royal palace, a domed building between two towers, where Vivi’s father reigns and Crocodile is thanked for keeping the pirates away.',
      },
      visual: { art: 'alubarna', tint: 'ivory' },
    },
    {
      id: 'nefertari-cobra',
      kind: 'character',
      revealedAtEpisode: 93,
      revealedAtChapter: 160,
      name: { it: 'Nefertari Cobra', en: 'Nefertari Cobra' },
      summary: {
        it: 'Il re di Alabasta e padre di Bibi, che ringrazia Crocodile per aver difeso il paese dai pirati.',
        en: 'The king of Alabasta and Vivi’s father, who thanks Crocodile for defending the country from pirates.',
      },
      visual: { art: 'nefertari-cobra', tint: 'sand' },
    },
    {
      id: 'portgas-d-ace',
      kind: 'character',
      // Episode 95 adapts chapter 159: the fire fist on the Billions' ships
      // and the man he is hunting. Chapter 157 names him, but his fire is
      // chapter 158 and the rest of his texts are chapter 159.
      revealedAtEpisode: 95,
      revealedAtChapter: 159,
      name: { it: 'Portuguese D. Ace', en: 'Portgas D. Ace' },
      summary: {
        it: 'Il fratello maggiore di Rufy, comandante di divisione in una ciurma famosa, che gira a torso nudo e dà la caccia a un uomo che ha ucciso un suo compagno.',
        en: 'Luffy’s older brother, a division commander in a famous crew, who goes about bare-chested and is hunting a man who killed one of his crewmates.',
      },
      visual: { art: 'portgas-d-ace', tint: 'orange' },
    },
    {
      id: 'matsuge',
      kind: 'character',
      revealedAtEpisode: 97,
      revealedAtChapter: 162,
      name: { it: 'Ciglione', en: 'Matsuge' },
      summary: {
        it: 'Un cammello del deserto con la sella e le ciglia lunghe, che porta in groppa Nami e Bibi.',
        en: 'A saddled desert camel with long eyelashes, who carries Nami and Vivi on his back.',
      },
      visual: { art: 'matsuge', tint: 'ocher' },
    },
    {
      id: 'kohza',
      kind: 'character',
      // His ep 93 scene at the rebel base is anime-original (Matsuge left it
      // for the same reason in #107). The story makes him the rebel leader in
      // ch 164 p19, and ep 100 tells it with Vivi's flashback of the boy.
      revealedAtEpisode: 100,
      revealedAtChapter: 164,
      // Ep 93's anime-original scene says his name ("Where's Koza?"), and so
      // does ch 163's flashback, which is where Toto's log names him.
      nameSaidAt: 93,
      name: { it: 'Kosa', en: 'Kohza' },
      summary: {
        it: 'Il capo dell’esercito ribelle, che da bambino ha steso un bandito con una mazza di legno per proteggere la principessa.',
        en: 'The leader of the rebel army, who as a boy knocked down a bandit with a wooden club to protect the princess.',
      },
      visual: { art: 'kohza', tint: 'ocher' },
    },
    {
      id: 'pell',
      kind: 'character',
      // He rides to Nanohana unnamed in ep 92 / ch 155. The first name said
      // on screen is in Vivi's flashback at ep 100 ("Chaka! Pell!"), where
      // ch 164 shows him only in shadow; ch 167 names him in its caption.
      // The same holds for Chaka.
      revealedAtEpisode: 100,
      revealedAtChapter: 167,
      name: { it: 'Pell', en: 'Pell' },
      summary: {
        it: 'Una guardia reale di Alabasta con una lunga veste bianca a stelle e la spada al fianco.',
        en: 'A royal guard of Alabasta in a long white robe patterned with stars, with a sword at his hip.',
      },
      visual: { art: 'pell', tint: 'azure' },
    },
    {
      id: 'chaka',
      kind: 'character',
      revealedAtEpisode: 100,
      revealedAtChapter: 167,
      name: { it: 'Chaka', en: 'Chaka' },
      summary: {
        it: 'Una guardia reale di Alabasta con un’enorme spada al fianco, fedele al re.',
        en: 'A royal guard of Alabasta with a massive sword at his hip, loyal to the king.',
      },
      visual: { art: 'chaka', tint: 'ivory' },
    },
    {
      id: 'mr-1',
      kind: 'character',
      revealedAtEpisode: 103,
      revealedAtChapter: 170,
      name: { it: 'Mr. One', en: 'Mr. 1' },
      summary: {
        it: 'L’agente di grado più alto di Baroque Works, un uomo freddo che alla prima riunione si scontra con un collega.',
        en: 'The highest-ranked agent of Baroque Works, a cold man who gets into a fight with a colleague at their first meeting.',
      },
      visual: { art: 'mr-1', tint: 'ivory' },
    },
    {
      id: 'miss-doublefinger',
      kind: 'character',
      revealedAtEpisode: 103,
      revealedAtChapter: 170,
      name: { it: 'Miss Double Finger', en: 'Miss Doublefinger' },
      summary: {
        it: 'La proprietaria dello Spiders Cafe, che si fa chiamare Paula e serve il tè agli agenti, finché non ferma una lite fra due di loro e si rivela un’agente anche lei.',
        en: 'The owner of the Spiders Cafe, who goes by Paula and serves the agents their tea, until she stops a fight between two of them and turns out to be an agent herself.',
      },
      visual: { art: 'miss-doublefinger', tint: 'magenta' },
    },
    {
      id: 'mr-4',
      kind: 'character',
      revealedAtEpisode: 103,
      revealedAtChapter: 170,
      name: { it: 'Mr. Four', en: 'Mr. 4' },
      summary: {
        it: 'Un agente lentissimo con una mazza da baseball, che porta con sé un fucile a forma di cane e lascia parlare la sua compagna.',
        en: 'An extremely slow agent with a baseball bat, who carries a dog-shaped gun and leaves the talking to his partner.',
      },
      visual: { art: 'mr-4', tint: 'blue' },
    },
    {
      id: 'miss-merry-christmas',
      kind: 'character',
      revealedAtEpisode: 103,
      revealedAtChapter: 170,
      name: { it: 'Miss Merry Christmas', en: 'Miss Merry Christmas' },
      summary: {
        it: 'Un’agente non più giovane, con la schiena e i fianchi doloranti e la lingua svelta, che parla al posto del suo compagno lentissimo.',
        en: 'An older agent with an aching back and hips and a quick tongue, who does the talking for her slow partner.',
      },
      visual: { art: 'miss-merry-christmas', tint: 'red' },
    },
    {
      id: 'toto',
      kind: 'character',
      revealedAtEpisode: 103,
      revealedAtChapter: 163,
      name: { it: 'Toto', en: 'Toto' },
      summary: {
        it: 'L’ultimo uomo rimasto in un’oasi prosciugata, smagrito da tre anni passati a scavare nella sabbia in cerca d’acqua.',
        en: 'The last man left in a dried-up oasis, worn thin by three years of digging in the sand for water.',
      },
      visual: { art: 'toto', tint: 'sand' },
    },
    {
      id: 'rainbase',
      kind: 'place',
      revealedAtEpisode: 105,
      revealedAtChapter: 168,
      name: { it: 'Rainbase', en: 'Rainbase' },
      summary: {
        it: 'La città di Crocodile nel deserto di Alabasta, che se la passa bene anche con la siccità grazie ai casinò, il più grande dei quali è una piramide con un coccodrillo d’oro sul tetto.',
        en: 'Crocodile’s town in the Alabasta desert, doing well in the drought thanks to its casinos, the largest of them a pyramid with a golden crocodile on the roof.',
      },
      visual: { art: 'rainbase', tint: 'yellow' },
    },
    {
      id: 'hasami',
      kind: 'character',
      revealedAtEpisode: 111,
      revealedAtChapter: 179,
      name: { it: 'Chelotto', en: 'Hasami' },
      summary: {
        it: 'Un granchio del deserto grande come una casa, amico del cammello della ciurma, che porta la ciurma attraverso il deserto verso Alubarna.',
        en: 'A desert crab as big as a house, a friend of the crew’s camel, who carries the crew across the desert towards Alubarna.',
      },
      visual: { art: 'hasami', tint: 'red' },
    },
    {
      id: 'lassoo',
      kind: 'character',
      revealedAtEpisode: 113,
      revealedAtChapter: 184,
      name: { it: 'Laassiù', en: 'Lassoo' },
      summary: {
        it: 'Un bazooka a forma di bassotto, sempre raffreddato, che starnutisce palle da baseball che esplodono qualche secondo dopo essere cadute.',
        en: 'A bazooka shaped like a dachshund, with a permanent cold, who sneezes out baseballs that explode a few seconds after they land.',
      },
      visual: { art: 'lassoo', tint: 'vermilion' },
    },
    {
      id: 'tsumegeri-guards',
      kind: 'character',
      revealedAtEpisode: 120,
      revealedAtChapter: 196,
      name: { it: 'Squadra Tsumegeri', en: 'Tsumegeri Guards' },
      // “Squadra” is the Italian word for squad.
      shortNames: { drop: ['Squadra'] },
      summary: {
        it: 'Quattro guardie reali scelte di Alabasta che bevono un’acqua capace di dare cinque minuti di forza enorme, e poi di uccidere chi l’ha bevuta.',
        en: 'Four elite royal guards of Alabasta who drink a water that gives five minutes of enormous strength and then kills whoever drank it.',
      },
      visual: { art: 'tsumegeri-guards', tint: 'cyan' },
    },
    {
      id: 'mr-7',
      kind: 'character',
      revealedAtEpisode: 125,
      revealedAtChapter: 206,
      name: { it: 'Mr. Seven', en: 'Mr. 7' },
      summary: {
        it: 'Un cecchino nella torre dell’orologio sopra la piazza di Alubarna, che ride accanto a un cannone che ha l’ordine di sparare all’ora stabilita.',
        en: 'A sniper in the clock tower above the square of Alubarna, laughing beside a cannon he has orders to fire at a set time.',
      },
      visual: { art: 'mr-7', tint: 'yellow' },
    },
    {
      id: 'miss-fathers-day',
      kind: 'character',
      revealedAtEpisode: 125,
      revealedAtChapter: 206,
      name: { it: 'Miss Father’s Day', en: 'Miss Father’s Day' },
      // An ordinary word.
      shortNames: { drop: ['Father'] },
      summary: {
        it: 'Una cecchina vestita da rana che abbatte in volo una guardia reale e sorveglia con il suo compagno un cannone puntato sulla piazza.',
        en: 'A sniper in a frog costume who shoots a royal guard out of the sky and keeps watch with her partner over a cannon aimed at the square.',
      },
      visual: { art: 'miss-fathers-day', tint: 'green' },
    },
    {
      id: 'hina',
      kind: 'character',
      revealedAtEpisode: 128,
      revealedAtChapter: 217,
      name: { it: 'Hina', en: 'Hina' },
      summary: {
        it: 'Un ufficiale della Marina che fuma senza fretta, parla di sé in terza persona e fa chiudere i porti di Alabasta da una flotta di trenta navi.',
        en: 'A Marine officer who smokes without hurry, speaks of herself in the third person, and has every dock in Alabasta blockaded by thirty ships.',
      },
      visual: { art: 'hina', tint: 'wine' },
    },
    {
      id: 'terracotta',
      kind: 'character',
      revealedAtEpisode: 128,
      revealedAtChapter: 213,
      name: { it: 'Terracotta', en: 'Terracotta' },
      summary: {
        it: 'La capocuoca del palazzo di Alubarna, moglie di Igaram, tanto somigliante al marito da essere scambiata per lui travestito.',
        en: 'The head chef of the palace of Alubarna, Igaram’s wife, so like her husband that she is taken for him in a dress.',
      },
      visual: { art: 'terracotta', tint: 'flamingo' },
    },
    {
      id: 'nico-robin',
      kind: 'character',
      revealedAtEpisode: 130,
      revealedAtChapter: 218,
      name: { it: 'Nico Robin', en: 'Nico Robin' },
      // Her codename, from her first scene on the Going Merry.
      shortNames: {
        add: [
          {
            episode: 67,
            chapter: 114,
            name: { it: 'Miss All Sunday', en: 'Miss All Sunday' },
          },
        ],
      },
      summary: {
        it: 'Un’archeologa con una taglia sulla testa da quando aveva otto anni, l’unica persona al mondo che sa leggere una certa scrittura antica, che si imbarca su una nave che non l’ha invitata.',
        en: 'An archaeologist with a bounty on her head since she was eight, the only person alive who can read a certain ancient script, who boards a ship that did not invite her.',
      },
      visual: { art: 'nico-robin', tint: 'violet' },
    },
  ],

  dossiers: {
    'laboon': {
      relationships: alabastaRelationships.laboon,
      role: {
        it: 'Balena della Reverse Mountain',
        en: 'Whale of Reverse Mountain',
      },
      log: {
        it: 'Sta ferma davanti alla Reverse Mountain e sbatte la testa contro la scogliera, lanciando un richiamo a cui nessuno risponde. È grande quanto un’isola e ha la fronte coperta di cicatrici. Il vecchio che vive dentro di lei dice che la balena aspetta da cinquant’anni un gruppo di pirati.',
        en: 'He holds station in front of Reverse Mountain, beating his head against the cliff and calling out to nobody who answers. He is the size of an island and his forehead is covered in scars. The old man who lives inside him says the whale has been waiting fifty years for a group of pirates.',
      },
      status: [{ episode: 62, value: 'alive' }],
      affiliation: [
        {
          episode: 62,
          value: {
            it: 'Nessuna: aspetta una ciurma alla Reverse Mountain',
            en: 'None: waits at Reverse Mountain for a crew',
          },
        },
        // Brook's memory: "they are his crew mates" (chapter 487, #2013).
        {
          episode: 379,
          chapter: 487,
          factions: ['rumbar-pirates'],
          value: {
            it: 'Aspetta ai Promontori Gemelli la sua ciurma di cinquant’anni fa, i Pirati Rumbar',
            en: 'Waits at Twin Cape for his crew of fifty years ago, the Rumbar Pirates',
          },
        },
        // The crew is buried, and Brook has joined another.
        {
          episode: 381,
          chapter: 489,
          value: {
            it: 'Nessuna: sta ai Promontori Gemelli; un tempo con i Pirati Rumbar',
            en: 'None: at Twin Cape; once with the Rumbar Pirates',
          },
        },
      ],
      origin: [{ episode: 62, value: { it: 'West Blue', en: 'West Blue' } }],
    },
    'crocus': {
      relationships: alabastaRelationships.crocus,
      role: { it: 'Guardiano del faro', en: 'Lighthouse keeper' },
      log: {
        it: 'Vive dentro la balena che sorveglia, su un’isoletta nel suo stomaco, sotto quello che sembra un cielo aperto. Quando la balena si scaglia contro la roccia, la calma con una siringa enorme di sedativo. Quando due sconosciuti cercano di ucciderla per la sua carne, si mette davanti ai loro colpi.',
        en: 'He lives inside the whale he watches over, on a small island in its stomach, under what looks like open sky. When the whale throws itself at the rock, he calms it with an enormous syringe of sedative. When two strangers try to kill it for its meat, he puts himself in the way of their shots.',
      },
      status: [{ episode: 62, value: 'alive' }],
      affiliation: [
        {
          episode: 62,
          value: {
            it: 'Guardiano del faro dei Promontori Gemelli',
            en: 'Keeper of the Twin Cape lighthouse',
          },
        },
        // Rayleigh tells it at 400 / 506.
        {
          episode: 400,
          chapter: 506,
          formerFactions: ['roger-pirates'],
          value: {
            it: 'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
            en: 'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
          },
        },
        // The flashback has him in the crew until Roger disbands it (#2017).
        {
          episode: 966,
          chapter: 966,
          factions: ['roger-pirates'],
          value: {
            it: 'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
            en: 'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
          },
        },
        {
          episode: 969,
          chapter: 968,
          value: {
            it: 'Guardiano del faro dei Promontori Gemelli; un tempo medico di bordo dei Pirati di Roger',
            en: 'Keeper of the Twin Cape lighthouse; once ship’s doctor of the Roger Pirates',
          },
        },
      ],
      chronicle: alabastaChronicles.crocus,
    },
    'mr-9': {
      relationships: alabastaRelationships['mr-9'],
      // Ep 63 never names Baroque Works: he hunts the whale and says that
      // their work is secret. Zoro names the organisation at the end of ep 64, in
      // the ch 107 scene where Mr. 9 stands with the agents. The role keeps
      // his cover until then, the pair of his affiliation.
      role: [
        {
          episode: 63,
          chapter: 107,
          value: { it: 'Cacciatore di balene', en: 'Whale hunter' },
        },
        { episode: 64, chapter: 107, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
      log: {
        it: 'Porta una corona. Con la sua socia entra nello stomaco di una balena gigante per ucciderla, perché la sua carne servirebbe alla loro città, e dall’interno prova ad aprirle un buco a colpi di bazooka. Messi fuori combattimento e buttati in mare, i due chiedono un passaggio fino a casa, e sul loro lavoro dicono solo che è segreto.',
        en: 'He wears a crown. With his partner he gets inside the stomach of a giant whale to kill it, because its meat would serve their town, and tries to blast a hole in it from inside with a bazooka. Knocked out and thrown overboard, the two of them beg a ride home, and say only that their work is secret.',
      },
      status: [{ episode: 63, value: 'alive' }],
      affiliation: [
        { episode: 64, chapter: 107, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_FRONTIER },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
    },
    'igaram': {
      relationships: alabastaRelationships.igaram,
      role: [
        {
          episode: 64,
          chapter: 114,
          value: { it: 'Capo di Whisky Peak', en: 'Head of Whisky Peak' },
        },
        // Revealed as captain of the royal guard in chapter 110 (p. 14), below
        // his record’s chapter, so at 114, on his affiliation’s episode, 67.
        {
          episode: 67,
          chapter: 114,
          value: {
            it: 'Capitano della guardia reale di Alabasta',
            en: 'Captain of Alabasta’s royal guard',
          },
        },
      ],
      log: {
        it: 'Accoglie i pirati che arrivano a Whisky Peak con un banchetto e tutto il liquore che riescono a bere, poi aspetta che crollino. Porta i capelli a boccoli e si veste da gentiluomo. Sotto il nome in codice di Mr. Eight comanda agenti travestiti da cittadini ospitali.',
        en: 'He greets the pirates who reach Whisky Peak with a banquet and all the liquor they can drink, then waits for them to fall over. He wears his hair in curls and dresses like a gentleman. Under the code name Mr. 8 he commands agents dressed as hospitable townsfolk.',
      },
      status: [
        { episode: 64, value: 'alive' },
        // Episode 67 adapts chapters 113 and 114: his decoy ship blows up as it
        // leaves Whisky Peak, and chapter 114 opens on the wreck with Vivi
        // taking him for dead.
        { episode: 67, chapter: 114, value: 'presumed-dead' },
        // Episode 111 adapts chapters 179 and 180; page 8 of chapter 180 shows
        // him alive in Nanohana, having survived the explosion.
        { episode: 111, chapter: 180, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 64,
          factions: ['baroque-works'],
          value: { it: 'Baroque Works, Mr. Eight', en: 'Baroque Works, Mr. 8' },
        },
        {
          episode: 67,
          chapter: 114,
          factions: ['alabasta-kingdom'],
          value: {
            it: 'Regno di Alabasta, capitano della guardia reale',
            en: 'Kingdom of Alabasta, captain of the royal guard',
          },
        },
      ],
      origin: [{ episode: 67, value: ALABASTA }],
      chronicle: alabastaChronicles.igaram,
    },
    'miss-monday': {
      relationships: alabastaRelationships['miss-monday'],
      role: [
        { episode: 64, chapter: 114, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
      log: {
        it: 'Al banchetto, vestita da suora, sfida Nami a chi beve di più. Quando i pirati si addormentano si toglie il velo, e si vede che è una donna alta e muscolosa.',
        en: 'At the banquet, in a nun’s habit, she takes on Nami in a drinking contest. When the pirates fall asleep the veil comes off, and she turns out to be a tall, muscular woman.',
      },
      status: [{ episode: 64, value: 'alive' }],
      affiliation: [
        { episode: 64, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_FRONTIER },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
    },
    'karoo': {
      relationships: alabastaRelationships.karoo,
      role: { it: 'Anatra da corsa', en: 'Racing duck' },
      log: {
        it: 'È un’anatra grande quanto un uomo, con la sella sul dorso e la borraccia al collo. Risponde a gesti agli ordini della sua padrona, e spesso li capisce male.',
        en: 'He is a duck the size of a man, a saddle on his back and a canteen at his neck. He answers his mistress’s orders in gestures, and often gets them wrong.',
      },
      status: [{ episode: 65, value: 'alive' }],
      // Whose duck he is opens with Vivi at ch 114 / ep 67; Alabasta and his
      // squad wait for "Captain Karoo" at ch 183 p. 13 / ep 113 (#2243).
      affiliation: [
        {
          episode: 65,
          value: {
            it: 'Cavalcatura di Miss Wednesday',
            en: 'Miss Wednesday’s mount',
          },
        },
        {
          episode: 67,
          chapter: 114,
          value: { it: 'Cavalcatura di Bibi', en: 'Vivi’s mount' },
        },
        {
          episode: 113,
          chapter: 183,
          factions: ['super-spot-billed-duck-squad', 'alabasta-kingdom'],
          value: {
            it: 'Cavalcatura di Bibi; Squadra di anatre combattenti di Alabasta, capitano',
            en: 'Vivi’s mount; Alabasta’s Super Spot-Billed Duck Squad, captain',
          },
        },
      ],
      origin: [{ episode: 113, chapter: 183, value: ALABASTA }],
    },
    'mr-5': {
      relationships: alabastaRelationships['mr-5'],
      role: [
        { episode: 66, chapter: 114, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'Il suo corpo è esplosivo: gli basta una briciola tolta dal naso e lanciata come una pallottola, o un braccio che colpisce. Lavora in coppia con una collega che ride di continuo. Ha ricevuto l’ordine di eliminare chi ha scoperto il segreto del capo.',
        en: 'His body is an explosive: a crumb picked from his nose and flicked like a bullet will do, or an arm that lands a blow. He works in a pair with a colleague who laughs all the time. His orders are to kill the people who have learned the boss’s secret.',
      },
      status: [{ episode: 66, value: 'alive' }],
      affiliation: [
        { episode: 66, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
      ],
      devilFruit: [{ episode: 66, value: ['bomb-bomb-fruit'] }],
    },
    'miss-valentine': {
      relationships: alabastaRelationships['miss-valentine'],
      role: [
        { episode: 66, chapter: 114, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'Ride di continuo, anche mentre lavora, e scende dal cielo appesa a un ombrello. Può rendersi leggerissima o pesante diecimila chili, e si lascia cadere addosso a chi sta sotto. Lavora con un collega dal corpo esplosivo.',
        en: 'She laughs all the time, even at work, and comes down out of the sky under an umbrella. She can make herself almost weightless or ten thousand kilos heavy, and drops on whoever is underneath. She works with a colleague whose body is an explosive.',
      },
      status: [{ episode: 66, value: 'alive' }],
      affiliation: [
        { episode: 66, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
      ],
      devilFruit: [{ episode: 66, value: ['kilo-kilo-fruit'] }],
    },
    'nefertari-vivi': {
      relationships: alabastaRelationships['nefertari-vivi'],
      role: { it: 'Principessa di Alabasta', en: 'Princess of Alabasta' },
      log: {
        it: 'È stata Miss Wednesday, un’agente dell’organizzazione di cui voleva scoprire il capo. Ora che lo conosce, quel nome la condanna a morte e l’unico modo per tornare a casa è una nave di pirati che ha appena incontrato. Ha un’anatra da corsa che risponde al nome di Karl.',
        en: 'She was Miss Wednesday, an agent of the organisation whose leader she set out to unmask. Now that she knows him, that name marks her for death and the only way home is a pirate ship she has just met. She has a racing duck who answers to Karoo.',
      },
      status: [
        { episode: 67, value: 'alive' },
        // Episode 73 adapts chapter 120, where Mr. 5 grabs her by the neck to
        // take her to Mr. 3, who sets her in his wax (#2144).
        { episode: 73, chapter: 120, value: 'captured' },
        // Episode 76 adapts chapter 126, where the burning wax frees her.
        { episode: 76, chapter: 126, value: 'alive' },
        // Episode 106 adapts chapter 170: Miss All Sunday beats Pell and takes
        // her to Crocodile's casino (#2168).
        { episode: 106, chapter: 170, value: 'captured' },
        // Episode 108 adapts chapter 174: she gets out of the room she is held
        // in. The anime unties her earlier in the episode; the chapters from
        // 172 only show her crawling and running inside the room.
        { episode: 108, chapter: 174, value: 'alive' },
        // Ch 1054 / ep 1081: reported missing after the Levely.
        { episode: 1081, chapter: 1054, value: 'missing' },
        // Ch 1074 / ep 1106: seen aboard Morgans’s airship.
        { episode: 1106, chapter: 1074, value: 'alive' },
      ],
      // Her past in Baroque Works is not tagged: a timeline takes one entry per
      // episode, and her record opens on both (#2010).
      affiliation: [
        {
          episode: 67,
          chapter: 114,
          factions: ['alabasta-kingdom'],
          formerFactions: ['baroque-works'],
          value: {
            it: 'Regno di Alabasta, principessa; un tempo infiltrata in Baroque Works',
            en: 'Kingdom of Alabasta, princess; once undercover in Baroque Works',
          },
        },
        // Doflamingo names her family to Law: ch 722 / ep 653.
        {
          episode: 653,
          chapter: 722,
          factions: ['alabasta-kingdom', 'nefertari-family'],
          value: {
            it: 'Regno di Alabasta, principessa; famiglia Nefertari; un tempo infiltrata in Baroque Works',
            en: 'Kingdom of Alabasta, princess; Nefertari family; once undercover in Baroque Works',
          },
        },
      ],
      origin: [
        { episode: 67, value: ALABASTA },
        {
          episode: 92,
          chapter: 161,
          place: 'alubarna',
          value: { it: 'Alubarna, Alabasta', en: 'Alubarna, Alabasta' },
        },
      ],
      chronicle: alabastaChronicles['nefertari-vivi'],
    },
    'mr-3': {
      chronicle: alabastaChronicles['mr-3'],
      relationships: alabastaRelationships['mr-3'],
      role: [
        { episode: 70, chapter: 120, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
        // One of Buggy’s escapees in chapter 593 (p. 19), told in episode 512.
        {
          episode: 512,
          chapter: 593,
          value: {
            it: 'Membro della ciurma di Bagy',
            en: 'Member of Buggy’s crew',
          },
        },
        { episode: 1086, chapter: 1058, value: CROSS_GUILD_ROLE },
      ],
      log: {
        it: 'È in vacanza su un’isola con la sua socia e beve tè. Quando viene a sapere che Mr. Five è stato sconfitto non si stupisce: per lui è uno sciocco che si è fidato troppo dei poteri del suo frutto. Decide di dare una lezione a chi lo ha battuto.',
        en: 'He is on holiday on an island with his partner, drinking tea. When he learns that Mr. 5 has been beaten he is not surprised: to him the man is a fool who trusted too much in his devil fruit’s powers. He decides to teach whoever beat him a lesson.',
      },
      status: [
        { episode: 70, value: 'alive' },
        // Episode 104 adapts chapter 166: Crocodile dries him up and feeds
        // him to the Bananawani.
        { episode: 104, chapter: 166, value: 'presumed-dead' },
        // Episode 109 adapts chapter 176: a Bananawani spits out the wax ball
        // he sealed himself in.
        { episode: 109, chapter: 176, value: 'alive' },
        // Episode 424 adapts chapter 527 (page 19), which shows him in a cell
        // on Level 2 of Impel Down.
        { episode: 424, chapter: 527, value: 'imprisoned' },
        // Episode 451 adapts chapter 548: the escapees sail out through the
        // Gates of Justice.
        { episode: 451, chapter: 548, value: 'alive' },
      ],
      affiliation: [
        { episode: 70, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
        {
          episode: 424,
          chapter: 527,
          factions: ['independent'],
          value: IMPEL_DOWN,
        },
        {
          episode: 451,
          chapter: 548,
          factions: ['independent'],
          value: FORMER_BW_OFFICER,
        },
        // Ch 593 p. 19 / ep 512, with Buggy's escapees.
        {
          episode: 512,
          chapter: 593,
          factions: ['buggy-pirates'],
          value: { it: 'Ciurma di Bagy', en: 'Buggy’s crew' },
        },
        // Ch 1058 p. 8 / ep 1086: he works for Crocodile again, and says he
        // never joined Buggy's crew.
        {
          episode: 1086,
          chapter: 1058,
          factions: ['cross-guild'],
          value: { it: 'Cross Guild', en: 'Cross Guild' },
        },
      ],
      devilFruit: [{ episode: 73, chapter: 120, value: ['wax-wax-fruit'] }],
    },
    'miss-goldenweek': {
      relationships: alabastaRelationships['miss-goldenweek'],
      role: [
        { episode: 70, chapter: 120, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'È in vacanza su un’isola con il suo socio, che beve tè. I nuovi ordini del capo sono arrivati da giorni, ma lei non glielo ha detto. Quando lui lo scopre, partono insieme per dare una lezione a chi ha sconfitto Mr. Five.',
        en: 'She is on holiday on an island with her partner, who is drinking tea. The boss’s next orders came days ago, but she has not told him. When he finds out, they set off together to teach whoever beat Mr. 5 a lesson.',
      },
      status: [{ episode: 70, value: 'alive' }],
      affiliation: [
        { episode: 70, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_OFFICER },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
    },
    'dorry': {
      relationships: alabastaRelationships.dorry,
      role: { it: 'Guerriero gigante di Erbaf', en: 'Giant warrior of Elbaph' },
      log: {
        it: 'È alto come una torre, porta uno scudo rotondo e una spada, e si presenta come il guerriero più forte di Erbaf. A Little Garden invita Rufy e Bibi a casa sua. Da cento anni, ogni volta che il vulcano al centro dell’isola erutta, duella con un altro gigante, e nessuno dei due ha ancora vinto.',
        en: 'He stands as tall as a tower, carries a round shield and a sword, and calls himself the strongest warrior of Elbaph. On Little Garden he invites Luffy and Vivi to his home. For a hundred years, every time the volcano at the centre of the island erupts, he has duelled another giant, and neither has won yet.',
      },
      status: [
        { episode: 71, chapter: 116, value: 'alive' },
        // Episode 73 adapts chapter 120: Brogy's blow to the chest fells him
        // and he lies still as if dead.
        { episode: 73, chapter: 120, value: 'presumed-dead' },
        // Episode 77 adapts chapter 127, where he sits up: the old weapons only
        // knocked him out.
        { episode: 77, chapter: 127, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 71,
          chapter: 118,
          factions: ['giant-warrior-pirates'],
          value: GIANT_CAPTAIN,
        },
      ],
      // Episode 71 adapts chapter 116, where he calls himself the mightiest
      // warrior of Elbaph.
      origin: [
        {
          episode: 71,
          chapter: 116,
          place: 'elbaf-island',
          value: { it: 'Erbaf', en: 'Elbaph' },
        },
      ],
      epithet: [{ episode: 71, value: { it: 'Orco Blu', en: 'Blue Ogre' } }],
      bounty: [
        { episode: 71, value: 100_000_000 },
        { episode: 1160, value: 1_800_000_000 },
      ],
    },
    'brogy': {
      relationships: alabastaRelationships.brogy,
      chronicle: alabastaChronicles.brogy,
      role: { it: 'Guerriero gigante di Erbaf', en: 'Giant warrior of Elbaph' },
      log: {
        it: 'Ha una barba a forma di lama d’ascia, combatte con un’ascia enorme e si presenta come il guerriero più forte di Erbaf. A casa sua arrostisce carne di dinosauro per gli ospiti. Ogni volta che il vulcano erutta affronta lo stesso avversario, come fa da cento anni.',
        en: 'He has a beard shaped like an axe blade, fights with an enormous axe and calls himself the strongest warrior of Elbaph. At his home he roasts dinosaur meat for his guests. Every time the volcano erupts he faces the same opponent, as he has for a hundred years.',
      },
      status: [
        { episode: 71, chapter: 116, value: 'alive' },
        // Episode 73 adapts chapter 120, where Mr. 3 locks his feet in wax and
        // pins him to the ground (#2144).
        { episode: 73, chapter: 120, value: 'captured' },
        // Chapter 126 shows him free of the wax swords through his hands and
        // feet. No summary of episode 76 shows him free; episode 77 opens on
        // him mourning Dorry, so the anime frees him there (#2144).
        { episode: 77, chapter: 126, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 71,
          chapter: 118,
          factions: ['giant-warrior-pirates'],
          value: GIANT_CAPTAIN,
        },
      ],
      // Episode 71 adapts chapter 116, where he calls himself the mightiest
      // warrior of Elbaph.
      origin: [
        {
          episode: 71,
          chapter: 116,
          place: 'elbaf-island',
          value: { it: 'Erbaf', en: 'Elbaph' },
        },
      ],
      epithet: [{ episode: 71, value: { it: 'Orco Rosso', en: 'Red Ogre' } }],
      bounty: [
        { episode: 71, value: 100_000_000 },
        { episode: 1160, value: 1_800_000_000 },
      ],
    },
    'wapol': {
      chronicle: alabastaChronicles.wapol,
      relationships: alabastaRelationships.wapol,
      role: [
        {
          episode: 79,
          chapter: 133,
          value: { it: 'Capitano del Bliking', en: 'Captain of the Bliking' },
        },
        {
          episode: 80,
          chapter: 133,
          // He fled his country; it holds while he retakes the castle.
          value: {
            it: 'Re di Drum che ha abbandonato il regno',
            en: 'King of Drum who abandoned his country',
          },
        },
        // Luffy sends him flying out of the kingdom in chapter 151, and the
        // villagers celebrate the end of his rule; episode 89 adapts it ("When
        // the Kingdom's Rule Is Over").
        {
          episode: 89,
          chapter: 151,
          value: { it: 'Ex re di Drum', en: 'Former king of Drum' },
        },
        // Preparing for the Reverie as its king: ch 823 p. 8 / ep 778.
        {
          episode: 778,
          chapter: 823,
          value: {
            it: 'Re del Regno di Black Drum',
            en: 'King of the Black Drum Kingdom',
          },
        },
      ],
      log: {
        it: 'La sua nave, il Bliking, emerge accanto alla Going Merry e i suoi uomini salgono a bordo, mentre lui chiede alla ciurma la rotta per il Regno di Drum. Uno dei suoi dice che ha mangiato un frutto del diavolo che gli permette di mangiare qualunque cosa: si mangia una spada insieme alla carne infilzata, poi comincia a mangiarsi la nave. Rufy lo fa volare via con un colpo, e la sua ciurma si ritira.',
        en: 'His ship, the Bliking, comes up beside the Going Merry and his men board her, while he asks the crew for the way to Drum Kingdom. One of his men says he ate a devil fruit that lets him eat anything: he eats a sword along with the meat on it, then starts eating the ship. Luffy sends him flying with a punch, and his crew retreats.',
      },
      status: [{ episode: 79, value: 'alive' }],
      // Episode 79 shows a pirate captain looking for Drum Kingdom; Dalton
      // tells the Straw Hats that Wapol was its king and fled in episode 80,
      // which adapts chapter 133 (page 20).
      affiliation: [
        {
          episode: 79,
          chapter: 133,
          factions: ['bliking-pirates'],
          value: {
            it: 'Pirati Bliking, capitano',
            en: 'Bliking Pirates, captain',
          },
        },
        {
          episode: 80,
          chapter: 133,
          factions: ['bliking-pirates', 'drum-kingdom'],
          value: {
            it: 'Re di Drum, in esilio; Pirati Bliking, capitano',
            en: 'King of Drum, in exile; Bliking Pirates, captain',
          },
        },
        // Ch 151 / ep 89: Luffy sends him flying out of the kingdom.
        {
          episode: 89,
          chapter: 151,
          factions: ['independent'],
          value: { it: 'Deposto', en: 'Deposed' },
        },
        // Preparing for the Reverie as its king: ch 823 p. 8 / ep 778.
        {
          episode: 778,
          chapter: 823,
          factions: ['black-drum-kingdom'],
          value: {
            it: 'Re del Regno di Black Drum',
            en: 'King of the Black Drum Kingdom',
          },
        },
      ],
      origin: [
        {
          episode: 80,
          chapter: 133,
          place: 'drum-island',
          value: DRUM_KINGDOM,
        },
      ],
      epithet: [
        { episode: 79, value: { it: 'Wapol di Latta', en: 'Tin-Plate' } },
      ],
      devilFruit: [{ episode: 79, value: ['munch-munch-fruit'] }],
    },
    'bon-clay': {
      chronicle: alabastaChronicles['bon-clay'],
      relationships: alabastaRelationships['bon-clay'],
      role: [
        { episode: 78, chapter: 133, value: BW_AGENT_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'Veste da ballerino, con un cappotto a tema cigno. Viene mandato a Little Garden a occuparsi di Mr. Three.',
        en: 'He dresses as a ballet dancer, in a coat with a swan theme. He is sent to Little Garden to deal with Mr. 3.',
      },
      status: [
        { episode: 78, value: 'alive' },
        // Episode 431 adapts chapter 530 (pages 18-19), which finds him dancing
        // in a cell on Level 3 of Impel Down.
        { episode: 431, chapter: 530, value: 'imprisoned' },
        // Episode 451 adapts chapter 548: he stays behind at the Gates of
        // Justice to face Magellan, and the anime never shows his fate.
        { episode: 451, chapter: 548, value: 'unknown' },
      ],
      // No queen-of-level-5.5 entry: only the chapter 666 cover says it.
      affiliation: [
        { episode: 78, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
        // Still a prisoner at 451: he stays behind at the Gates of Justice.
        {
          episode: 431,
          chapter: 530,
          factions: ['independent'],
          value: IMPEL_DOWN,
        },
      ],
      devilFruit: [{ episode: 92, chapter: 156, value: ['clone-clone-fruit'] }],
    },
    'dalton': {
      relationships: alabastaRelationships.dalton,
      role: [
        {
          episode: 80,
          chapter: 135,
          value: {
            it: 'Capitano della guardia dell’isola di Drum',
            en: 'Captain of Drum Island’s guard',
          },
        },
        {
          episode: 324,
          chapter: 440,
          value: { it: 'Re dell’isola di Drum', en: 'King of Drum Island' },
        },
      ],
      log: {
        it: 'È un uomo enorme con una lunga tunica bordata di pelliccia e una grossa vanga nel fodero sulla schiena, e gli abitanti fanno quello che dice. Prima ordina ai pirati di lasciare l’isola, poi li porta a casa sua a Bighorn quando chinano la testa e chiedono un medico. Racconta loro della strega che vive nel castello sulla montagna, dei cinque pirati che hanno devastato il paese e del re che è fuggito davanti a loro.',
        en: 'He is a huge man in a long fur-lined tunic, with an outsized spade in a sheath on his back, and the villagers do as he says. He first orders the pirates off the island, then takes them to his own house in Bighorn once they bow their heads and ask for a doctor. He tells them about the witch who lives in the castle on the mountain, about the five pirates who ravaged the country, and about the king who fled from them.',
      },
      status: [{ episode: 80, value: 'alive' }],
      // No election entry at 91: the episode has the villagers ask him what
      // to do, and only the chapter 243 cover shows him elected. Kureha first
      // calls him king in 324, on page 8 of chapter 440.
      affiliation: [
        {
          episode: 80,
          factions: ['drum-kingdom'],
          value: {
            it: 'Regno di Drum, capitano della guardia dell’isola',
            en: 'Drum Kingdom, captain of the island’s guard',
          },
        },
        {
          episode: 324,
          chapter: 440,
          factions: ['drum-kingdom'],
          value: { it: 'Re dell’isola di Drum', en: 'King of Drum Island' },
        },
      ],
      origin: [
        { episode: 80, chapter: 135, place: 'drum-island', value: DRUM_ISLAND },
      ],
      devilFruit: [
        { episode: 82, chapter: 136, value: ['ox-ox-fruit-model-bison'] },
      ],
    },
    'mr-11': {
      relationships: alabastaRelationships['mr-11'],
      role: BW_AGENT_ROLE,
      log: {
        it: 'La Marina lo ha catturato e lo tiene legato all’albero maestro della nave di Smoker. Giura di non aver mai sentito parlare di nessuna organizzazione né di nessun Mr. Zero. Smoker, che non gli crede, finge di avergli trovato degli ordini in tasca, e lui si tradisce da solo.',
        en: 'The Marines have caught him and keep him tied to the mast of Smoker’s ship. He swears he has never heard of any organisation, or of anyone called Mr. 0. Smoker, who believes none of it, bluffs that orders were found in his pocket, and he gives himself away.',
      },
      status: [
        { episode: 79, chapter: 130, value: 'captured' },
        // Episode 95 adapts chapter 159: he was done in while tied up on the
        // ship.
        { episode: 95, chapter: 159, value: 'deceased' },
      ],
      affiliation: [
        { episode: 79, chapter: 130, factions: ['baroque-works'], value: BW },
        { episode: 91, factions: ['baroque-works'], value: BW_FRONTIER },
      ],
    },
    'kureha': {
      chronicle: alabastaChronicles.kureha,
      relationships: alabastaRelationships.kureha,
      role: { it: 'Dottoressa di Drum', en: 'Doctor of Drum' },
      log: {
        it: 'Ha centotrentanove anni, li dichiara a voce alta e ne va fiera. Vive nel castello in cima alla vetta, è l’unico medico rimasto sull’isola e scende in paese solo quando le va. Per aver curato un bambino in una taverna chiede metà dei soldi del locale.',
        en: 'She is a hundred and thirty-nine, says so out loud and is proud of it. She lives in the castle at the top of the peak, she is the only doctor left on the island, and she comes down to the town only when she feels like it. For treating a boy in a tavern she asks for half the place’s money.',
      },
      status: [{ episode: 82, value: 'alive' }],
      affiliation: [
        {
          episode: 82,
          value: {
            it: 'Dottoressa di Drum, 139 anni',
            en: 'Doctor of Drum, 139 years old',
          },
        },
      ],
      origin: [
        { episode: 82, chapter: 136, place: 'drum-island', value: DRUM_ISLAND },
      ],
      // Chapter 139 says it first; the first page with it in the anime is that
      // of episode 85, so both wait for the later pair.
      epithet: [
        {
          episode: 85,
          chapter: 143,
          value: { it: 'Dottorina', en: 'Doctorine' },
        },
      ],
    },
    'tony-tony-chopper': {
      relationships: alabastaRelationships['tony-tony-chopper'],
      chronicle: alabastaChronicles['tony-tony-chopper'],
      // Chapter 134 shows a reindeer who assists Kureha. He tends Nami and she
      // asks him to be the crew’s doctor in chapter 140, episode 84 (#2340).
      role: [
        {
          episode: 83,
          chapter: 134,
          value: {
            it: 'Assistente della dottoressa',
            en: 'Doctor’s assistant',
          },
        },
        { episode: 84, chapter: 140, value: { it: 'Medico', en: 'Doctor' } },
      ],
      log: {
        it: 'Segue la dottoressa del castello quando scende dalla montagna a curare i malati. Se un paziente si agita per il dolore, è lui a stenderlo con un colpo, al posto dell’anestesia.',
        en: 'He follows the doctor from the castle when she comes down the mountain to treat the sick. When a patient thrashes about in pain, he is the one who knocks him out, in place of an anaesthetic.',
      },
      status: [
        { episode: 83, chapter: 134, value: 'alive' },
        // Episode 344 adapts chapter 451: struck down in the doctor’s house,
        // he lies in a coffin the zombies carry off (#2312).
        { episode: 344, chapter: 451, value: 'captured' },
        // Episode 345 adapts chapter 451: the squirrels drop the coffin.
        { episode: 345, chapter: 451, value: 'alive' },
        // Episode 580 adapts chapter 656: men in hazmat suits gas the crew on
        // the Sunny and carry off four of them (#2294).
        { episode: 580, chapter: 656, value: 'captured' },
        // Episode 582 adapts chapter 657: Franky blasts a way out of the cell.
        { episode: 582, chapter: 657, value: 'alive' },
        // Episode 797 adapts chapter 836: Brûlée shows him and Carrot shut in
        // her mirror (#2294). At 796/835 the trees only overrun him.
        { episode: 797, chapter: 836, value: 'captured' },
        // Episode 815 adapts chapter 849: out of his chains since 814, he and
        // Carrot beat the last of Brûlée’s house.
        { episode: 815, chapter: 849, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 83,
          chapter: 136,
          factions: ['independent'],
          value: {
            it: 'Assistente della dottoressa Kureha',
            en: 'Doctor Kureha’s assistant',
          },
        },
        // Luffy talks him into joining as their doctor in chapter 152 (p.
        // 10–19), episode 90.
        {
          episode: 90,
          chapter: 152,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        }),
      ],
      origin: [
        {
          episode: 83,
          chapter: 134,
          place: 'drum-island',
          value: {
            it: 'Isola di Drum, Rotta Maggiore',
            en: 'Drum Island, Grand Line',
          },
        },
      ],
      epithet: [
        {
          episode: 320,
          value: {
            it: 'Amante dello zucchero filato',
            en: 'Cotton Candy Lover',
          },
        },
      ],
      devilFruit: [{ episode: 84, chapter: 140, value: ['human-human-fruit'] }],
      bounty: [
        { episode: 320, value: 50 },
        { episode: 746, value: 100 },
        { episode: 1086, value: 1000 },
      ],
    },
    'hiluluk': {
      chronicle: alabastaChronicles.hiluluk,
      relationships: alabastaRelationships.hiluluk,
      role: { it: 'Ciarlatano', en: 'Quack doctor' },
      log: {
        it: 'Cercava di curare chiunque, con rimedi che quasi sempre peggioravano le cose. Aveva una bandiera pirata tutta sua, simbolo della sua lotta contro le malattie, e sognava di far fiorire i ciliegi su un’isola di neve. Ha raccolto una renna cacciata dal branco e l’ha chiamata Chopper.',
        en: 'He tried to treat anyone he could, with remedies that nearly always made things worse. He had a pirate flag of his own, the sign of his fight against disease, and dreamed of making cherry trees bloom on an island of snow. He took in a reindeer his herd had driven out and called him Chopper.',
      },
      status: [
        { episode: 85, value: 'alive' },
        // Episode 86 adapts chapter 145, his last stand.
        { episode: 86, chapter: 145, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 85,
          value: { it: 'Ciarlatano di Drum', en: 'Quack doctor of Drum' },
        },
      ],
      // Kureha says he lived in the Drum Kingdom on the last page of chapter
      // 140, which episode 85 adapts, below his record's chapter.
      origin: [
        { episode: 85, chapter: 143, place: 'drum-island', value: DRUM_ISLAND },
      ],
    },
    'chess': {
      relationships: alabastaRelationships.chess,
      role: {
        it: 'Capo di stato maggiore di Wapol',
        en: 'Wapol’s chief of staff',
      },
      log: {
        it: 'Sta accanto al suo re con una penna e mette per iscritto ogni legge che Wapol si inventa, per quanto crudele sia. In combattimento scocca raffiche di frecce da un arco lungo, alcune in fiamme, senza quasi cambiare espressione. È fuggito da Drum con Wapol quando sono arrivati i pirati, e con lui è tornato a riprendersi il castello.',
        en: 'He stands beside his king with a quill and writes down every law Wapol invents, however cruel. In a fight he looses volleys of arrows from a longbow, some of them burning, and hardly changes his expression. He fled Drum with Wapol when the pirates came, and has come back with him to take the castle again.',
      },
      status: [{ episode: 87, value: 'alive' }],
      affiliation: [
        {
          episode: 87,
          factions: ['bliking-pirates', 'drum-kingdom'],
          value: {
            it: 'Pirati Bliking; Regno di Drum, capo di stato maggiore di Wapol',
            en: 'Bliking Pirates; Drum Kingdom, Wapol’s chief of staff',
          },
        },
        // Wapol is thrown out of the kingdom, and his rule and his crew end
        // there: ch 151 / ep 89.
        {
          episode: 89,
          chapter: 151,
          value: {
            it: 'Ex capo di stato maggiore del Regno di Drum',
            en: 'Former chief of staff of the Drum Kingdom',
          },
        },
      ],
      origin: [
        {
          episode: 87,
          chapter: 147,
          place: 'drum-island',
          value: DRUM_KINGDOM,
        },
      ],
    },
    'kuromarimo': {
      relationships: alabastaRelationships.kuromarimo,
      role: { it: 'Magistrato di Wapol', en: 'Wapol’s magistrate' },
      log: {
        it: 'È un pugile con una capigliatura afro in testa e altre sulle spalle e sui guantoni, e i ciuffi che lancia restano attaccati a chiunque colpiscano. Incendiati dalle frecce del suo collega, bruciano dove si sono attaccati. Quando loro due non bastano, Wapol li inghiotte entrambi e li fonde in un unico guerriero.',
        en: 'He is a boxer with an afro on his head and more on his shoulders and gloves, and the tufts he throws cling to whatever they hit. Set alight by his colleague’s arrows, they burn where they cling. When the two of them are not enough, Wapol swallows them both and merges them into a single fighter.',
      },
      status: [{ episode: 87, value: 'alive' }],
      affiliation: [
        {
          episode: 87,
          factions: ['bliking-pirates', 'drum-kingdom'],
          value: {
            it: 'Pirati Bliking; Regno di Drum, magistrato di Wapol',
            en: 'Bliking Pirates; Drum Kingdom, Wapol’s magistrate',
          },
        },
        // Wapol is thrown out of the kingdom, and his rule and his crew end
        // there: ch 151 / ep 89.
        {
          episode: 89,
          chapter: 151,
          value: {
            it: 'Ex magistrato del Regno di Drum',
            en: 'Former magistrate of the Drum Kingdom',
          },
        },
      ],
      origin: [
        {
          episode: 87,
          chapter: 147,
          place: 'drum-island',
          value: DRUM_KINGDOM,
        },
      ],
    },
    'mr-13': {
      relationships: alabastaRelationships['mr-13'],
      role: [
        { episode: 91, chapter: 155, value: UNLUCKIES_ROLE },
        { ...COMPANY_FALLS, value: FORMER_UNLUCKIES },
      ],
      log: {
        it: 'Lui e la sua compagna sono gli Unluckies, la coppia che porta gli ordini di Mr. Zero e si occupa degli agenti che falliscono. Accende le bombe che sganciano sui traditori con due conchiglie artigliate, e con le stesse conchiglie combatte. A Whisky Peak ha sentito pronunciare il nome del capo e ha disegnato i volti dei pirati che lo avevano sentito.',
        en: 'He and his partner are the Unluckies, the pair who carry Mr. 0’s orders and deal with the agents who fail. He lights the bombs they drop on traitors with a pair of clawed clam shells, and fights with the same shells. At Whisky Peak he overheard the boss’s name said aloud, and sketched the faces of the pirates who heard it.',
      },
      status: [{ episode: 91, value: 'alive' }],
      affiliation: [
        { episode: 91, factions: ['baroque-works'], value: UNLUCKIES },
        { ...COMPANY_FALLS, value: FORMER_UNLUCKIES },
      ],
    },
    'miss-friday': {
      relationships: alabastaRelationships['miss-friday'],
      role: [
        {
          episode: 91,
          chapter: 155,
          value: {
            it: 'Messaggera di Baroque Works',
            en: 'Baroque Works messenger',
          },
        },
        { ...COMPANY_FALLS, value: MISS_FRIDAY_FORMER },
      ],
      log: {
        it: 'È l’avvoltoio degli Unluckies e porta in volo il suo compagno lontra ovunque Mr. Zero li mandi. Dall’alto sganciano pacchi bomba sugli agenti che falliscono o scappano, e da vicino apre il fuoco con le mitragliatrici legate sulla schiena. Capisce ogni parola che si dice vicino a lei, e la riferisce.',
        en: 'She is the vulture of the Unluckies, and flies her otter partner wherever Mr. 0 sends them. From the air they drop parcel bombs on the agents who fail or run, and at close range she opens fire with the machine guns strapped to her back. She understands every word said near her, and passes it on.',
      },
      status: [{ episode: 91, value: 'alive' }],
      affiliation: [
        { episode: 91, factions: ['baroque-works'], value: UNLUCKIES },
        { ...COMPANY_FALLS, value: MISS_FRIDAY_FORMER },
      ],
    },
    'crocodile': {
      relationships: alabastaRelationships.crocodile,
      role: [
        {
          episode: 92,
          chapter: 155,
          value: {
            it: 'Membro della Flotta dei Sette',
            en: 'One of the Seven Warlords',
          },
        },
        // Tashigi arrests him and his title is revoked in chapter 211, the pair
        // of his status.
        {
          episode: 127,
          chapter: 211,
          value: {
            it: 'Ex membro della Flotta dei Sette',
            en: 'Former Warlord',
          },
        },
        { episode: 1083, chapter: 1056, value: CROSS_GUILD_ROLE },
      ],
      log: {
        it: 'Ad Alabasta ferma i pirati che assalgono le città della costa, e la gente grida il suo nome. In segreto dirige Baroque Works, una rete di agenti con nomi in codice che non lo hanno mai visto in faccia. Le spade non lo feriscono, e i pirati che lo affrontano restano prosciugati nella sabbia.',
        en: 'In Alabasta he stops the pirates who raid the towns on the coast, and the people call out his name. In secret he runs Baroque Works, a network of code-named agents who have never seen his face. Swords do not hurt him, and the pirates who face him are left dried out in the sand.',
      },
      status: [
        { episode: 92, chapter: 155, value: 'alive' },
        // Episode 127 adapts chapter 211, where Tashigi arrests him.
        { episode: 127, chapter: 211, value: 'imprisoned' },
        // Episode 451 adapts chapter 548: the escapees sail out through the
        // Gates of Justice.
        { episode: 451, chapter: 548, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 92,
          chapter: 155,
          factions: ['warlords', 'baroque-works'],
          value: {
            it: 'Flotta dei Sette; Baroque Works, capo',
            en: 'Seven Warlords; Baroque Works, head',
          },
        },
        // Tashigi tells him his title is revoked as he is arrested: 127
        // (chapter 211 p.13).
        {
          episode: 127,
          chapter: 211,
          factions: ['independent'],
          value: {
            it: 'Ex membro della Flotta dei Sette, in arresto',
            en: 'Former Warlord, under arrest',
          },
        },
        // Out of Impel Down through the Gates of Justice at 451 (chapter 548).
        {
          episode: 451,
          chapter: 548,
          factions: ['independent'],
          value: {
            it: 'Ex membro della Flotta dei Sette',
            en: 'Former Warlord',
          },
        },
        // Kid's poster puts him in Cross Guild at 1083 (chapter 1056).
        {
          episode: 1083,
          chapter: 1056,
          factions: ['cross-guild'],
          value: { it: 'Cross Guild', en: 'Cross Guild' },
        },
      ],
      epithet: [
        { episode: 92, value: { it: 'Sir Crocodile', en: 'Sir Crocodile' } },
      ],
      // He names it to Vivi and the crew in his casino.
      devilFruit: [{ episode: 106, chapter: 170, value: ['sand-sand-fruit'] }],
      bounty: [{ episode: 1086, value: 1_965_000_000 }],
      chronicle: alabastaChronicles.crocodile,
    },
    'nefertari-cobra': {
      chronicle: alabastaChronicles['nefertari-cobra'],
      relationships: alabastaRelationships['nefertari-cobra'],
      role: { it: 'Re di Alabasta', en: 'King of Alabasta' },
      log: {
        it: 'Dal palazzo reale regna su un paese deserto in cui è scoppiata una ribellione. Quando Crocodile sconfigge i pirati che saccheggiavano una città di porto, dice che il paese deve essergli grato. Sua figlia è partita con Igaram per infiltrarsi nella Baroque Works.',
        en: 'From the royal palace he rules a desert country where a rebellion has broken out. When Crocodile beats the pirates raiding a port town, he says the country owes him its thanks. His daughter has left with Igaram to infiltrate Baroque Works.',
      },
      status: [
        { episode: 93, chapter: 160, value: 'alive' },
        // Episode 107 adapts chapter 172 (page 8), where Mr. 4 and Miss Merry
        // Christmas carry him off while Mr. 2 wears his face in Nanohana.
        { episode: 107, chapter: 172, value: 'captured' },
        // Episode 127 adapts chapter 211, where he comes up out of the tomb
        // carrying Luffy.
        { episode: 127, chapter: 211, value: 'alive' },
        // Episode 1081 adapts chapter 1054: the headline says Sabo murdered
        // him, and Kurouma speaks of the assassination.
        { episode: 1081, chapter: 1054, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 93,
          chapter: 160,
          factions: ['alabasta-kingdom'],
          value: { it: 'Re di Alabasta', en: 'King of Alabasta' },
        },
        // Doflamingo names his family to Law: ch 722 / ep 653.
        {
          episode: 653,
          chapter: 722,
          factions: ['alabasta-kingdom', 'nefertari-family'],
          value: {
            it: 'Re di Alabasta; famiglia Nefertari',
            en: 'King of Alabasta; Nefertari family',
          },
        },
      ],
      origin: [
        {
          episode: 93,
          chapter: 161,
          place: 'alubarna',
          value: { it: 'Alubarna, Alabasta', en: 'Alubarna, Alabasta' },
        },
      ],
    },
    'kohza': {
      relationships: alabastaRelationships.kohza,
      role: [
        {
          episode: 100,
          chapter: 164,
          value: {
            it: 'Capo dell’esercito ribelle',
            en: 'Leader of the rebel army',
          },
        },
        // The truth comes out, both armies lay down their weapons and the
        // rebellion ends in chapter 211, episode 127: the pair of Crocodile's
        // arrest.
        {
          episode: 127,
          chapter: 211,
          value: {
            it: 'Ex capo dell’esercito ribelle',
            en: 'Former leader of the rebel army',
          },
        },
      ],
      log: {
        it: 'Guida i ribelli, convinti che il re rubi la pioggia alle loro città. Da bambino era a capo di una banda di ragazzini che combattevano con mazze di legno, e quando dei banditi hanno provato a rapire la figlia del re ne ha steso uno con la sua mazza, prendendosi un taglio sopra l’occhio sinistro.',
        en: 'He leads the rebels, who believe the king has been stealing the rain from their towns. As a boy he led a gang of children who fought with wooden clubs, and when bandits tried to carry off the king’s daughter he knocked one of them down with his club and took a cut over his left eye.',
      },
      status: [{ episode: 100, chapter: 164, value: 'alive' }],
      // Ch 164 / ep 100: the boy leaves the palace to build Yuba with his
      // father, and Vivi tells Nami he leads the rebels (ch 164 p19).
      affiliation: [
        {
          episode: 100,
          chapter: 164,
          factions: ['alabasta-rebel-army'],
          value: {
            it: 'Esercito ribelle di Alabasta, capo',
            en: 'Rebel army of Alabasta, leader',
          },
        },
        // The rebellion ends in ch 211 / ep 127, the pair of his role. No
        // minister entry: only the chapter 638 cover says it.
        {
          episode: 127,
          chapter: 211,
          value: {
            it: 'Esercito ribelle di Alabasta, ex capo',
            en: 'Rebel army of Alabasta, former leader',
          },
        },
      ],
      origin: [
        {
          episode: 100,
          chapter: 164,
          value: { it: 'Yuba, Alabasta', en: 'Yuba, Alabasta' },
        },
      ],
    },
    'pell': {
      relationships: alabastaRelationships.pell,
      role: { it: 'Guardia reale di Alabasta', en: 'Royal guard of Alabasta' },
      log: {
        it: 'Indossa la lunga veste bianca della guardia reale, decorata a stelle, e porta la spada sul fianco destro. Quando i pirati assaltano una città di porto parte con un’altra guardia reale, ma arrivano a combattimento finito.',
        en: 'He wears the long white robe of the royal guard, patterned with stars, and carries his sword on his right hip. When pirates raid a port town he sets out with another royal guard, and the fight is over before they arrive.',
      },
      status: [
        { episode: 100, value: 'alive' },
        // Episode 125 adapts chapter 208: he flies the bomb into the sky.
        { episode: 125, chapter: 208, value: 'presumed-dead' },
        // Episode 130 adapts chapter 217: he stands at his own grave.
        { episode: 130, chapter: 217, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 100,
          factions: ['alabasta-kingdom'],
          value: {
            it: 'Regno di Alabasta, guardia reale',
            en: 'Kingdom of Alabasta, royal guard',
          },
        },
      ],
      origin: [{ episode: 100, value: ALABASTA }],
      // Said first at ep 106 ("Pell the Falcon?"), when he changes into a
      // falcon in ch 169. Ch 167 prints it in his caption; ep 105 never says it.
      epithet: [
        {
          episode: 106,
          chapter: 169,
          value: { it: 'Pell il Falco', en: 'Falcon Pell' },
        },
      ],
      devilFruit: [
        { episode: 106, chapter: 169, value: ['bird-bird-fruit-model-falcon'] },
      ],
    },
    'chaka': {
      relationships: alabastaRelationships.chaka,
      role: { it: 'Guardia reale di Alabasta', en: 'Royal guard of Alabasta' },
      log: {
        it: 'Indossa una lunga tunica aperta sul petto e un mantello sulle spalle, e porta un’enorme spada al fianco. Con un’altra guardia reale accorre in una città di porto assaltata dai pirati, e la trova con il combattimento già finito.',
        en: 'He wears a long tunic open over his chest and a coat across his shoulders like a cape, and carries a massive sword at his hip. He and another royal guard hurry to a port town under attack by pirates, and find the fight already over.',
      },
      status: [{ episode: 100, value: 'alive' }],
      affiliation: [
        {
          episode: 100,
          factions: ['alabasta-kingdom'],
          value: {
            it: 'Regno di Alabasta, guardia reale',
            en: 'Kingdom of Alabasta, royal guard',
          },
        },
      ],
      origin: [{ episode: 100, value: ALABASTA }],
      // Said first at ep 120 ("The jackal!"), when he changes into a jackal
      // in ch 196. Ch 167 prints it in his caption; ep 105 never says it.
      epithet: [
        {
          episode: 120,
          chapter: 196,
          value: { it: 'Chaka lo Sciacallo', en: 'Jackal Chaka' },
        },
      ],
      devilFruit: [
        { episode: 120, chapter: 196, value: ['dog-dog-fruit-model-jackal'] },
      ],
    },
    'portgas-d-ace': {
      relationships: alabastaRelationships['portgas-d-ace'],
      chronicle: alabastaChronicles['portgas-d-ace'],
      role: { it: 'Comandante di divisione', en: 'Division commander' },
      log: {
        it: 'Si addormenta a metà pasto e a metà frase, e si sveglia come se niente fosse. Il suo corpo prende fuoco quando vuole, e con un solo pugno di fuoco affonda una fila di navi nemiche. Il suo capitano è Barbabianca. È venuto ad Alabasta inseguendo un uomo che ha ucciso un loro compagno.',
        en: 'He falls asleep mid-meal and mid-sentence, and wakes as if nothing happened. His body turns to fire at will, and with one fist of fire he sinks a line of enemy ships. His captain is Whitebeard. He came to Alabasta on the trail of a man who killed one of their crewmates.',
      },
      status: [
        { episode: 95, chapter: 159, value: 'alive' },
        // Episode 378 adapts chapter 486: the paper Absalom reads says he is
        // now held in Impel Down.
        { episode: 378, chapter: 486, value: 'imprisoned' },
        // Episode 480 adapts chapter 571: the scaffold he is held on falls,
        // his cuffs come off and he fights on as a free man (#2168).
        { episode: 480, chapter: 571, value: 'alive' },
        // Episode 483 adapts chapter 574, where he dies in Luffy's arms.
        { episode: 483, chapter: 574, value: 'deceased' },
      ],
      affiliation: [
        // He tells Luffy his crew and his division in chapter 159, episode 95.
        {
          episode: 95,
          chapter: 159,
          factions: ['whitebeard-pirates'],
          value: {
            it: 'Pirati di Barbabianca, comandante della seconda divisione',
            en: 'Whitebeard Pirates, second division commander',
          },
        },
        // Sengoku names his first crew from the scaffold (#2014).
        {
          episode: 460,
          chapter: 551,
          factions: ['whitebeard-pirates', 'spade-pirates'],
          value: {
            it: 'Pirati di Barbabianca, comandante della seconda divisione; un tempo capitano dei Pirati di Picche',
            en: 'Whitebeard Pirates, second division commander; once captain of the Spade Pirates',
          },
        },
        // The flashback ends with his crew aboard Whitebeard's ship.
        {
          episode: 461,
          chapter: 552,
          factions: ['whitebeard-pirates'],
          value: {
            it: 'Pirati di Barbabianca, comandante della seconda divisione; un tempo capitano dei Pirati di Picche',
            en: 'Whitebeard Pirates, second division commander; once captain of the Spade Pirates',
          },
        },
      ],
      origin: [
        {
          episode: 493,
          value: { it: 'Baterilla, South Blue', en: 'Baterilla, South Blue' },
        },
      ],
      epithet: [
        { episode: 95, value: { it: 'Pugno di Fuoco', en: 'Fire Fist' } },
      ],
      devilFruit: [{ episode: 95, value: ['flame-flame-fruit'] }],
    },
    'matsuge': {
      relationships: alabastaRelationships.matsuge,
      role: { it: 'Cammello del deserto', en: 'Desert camel' },
      log: {
        it: 'La ciurma lo ha incontrato nel deserto, il giorno in cui ha sconfitto una lucertola gigante. Accetta di portare Nami e Bibi nel deserto. Nami lo ha chiamato Ciglione, per via delle ciglia.',
        en: 'The crew met him in the desert, on the day it beat a giant lizard. He agrees to carry Nami and Vivi across the desert. Nami named him Matsuge, for his eyelashes.',
      },
      status: [{ episode: 97, value: 'alive' }],
      affiliation: [
        {
          episode: 97,
          value: {
            it: 'Cavalcatura di Nami e Bibi',
            en: 'Nami’s and Vivi’s mount',
          },
        },
        // The soldiers say Vivi made him one of the squad: ch 217 p. 11 / ep 130.
        {
          episode: 130,
          chapter: 217,
          factions: ['super-spot-billed-duck-squad', 'alabasta-kingdom'],
          value: {
            it: 'Squadra di anatre combattenti di Alabasta',
            en: 'Alabasta’s Super Spot-Billed Duck Squad',
          },
        },
      ],
      origin: [
        {
          episode: 110,
          chapter: 176,
          place: 'rainbase',
          value: { it: 'Rainbase, Alabasta', en: 'Rainbase, Alabasta' },
        },
      ],
    },
    'mr-1': {
      relationships: alabastaRelationships['mr-1'],
      role: [
        { episode: 103, chapter: 170, value: BW_OFFICER_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
        { episode: 1086, chapter: 1058, value: CROSS_GUILD_ROLE },
      ],
      log: {
        it: 'È l’agente di grado più alto dell’organizzazione. Al caffè dove si riuniscono gli agenti se la prende con gli uomini di uno di loro, un ballerino, e i due si azzuffano. La sua socia ferma la lite prima che vada oltre.',
        en: 'He is the highest-ranked agent in the organisation. At the cafe where the agents meet he goes for the men of one of them, a dancer, and the two come to blows. His partner stops the fight before it goes further.',
      },
      status: [
        { episode: 103, value: 'alive' },
        // Episode 127 adapts chapter 211 (pages 14-15), where the Marines
        // arrest the beaten officer agents along with Crocodile.
        { episode: 127, chapter: 211, value: 'imprisoned' },
        // Episode 451 adapts chapter 548: he breaks out of Impel Down with
        // Crocodile and sails through the Gates of Justice.
        { episode: 451, chapter: 548, value: 'alive' },
      ],
      affiliation: [
        { episode: 103, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
        // Episode 434 adapts chapter 533, where he is first seen in Impel
        // Down, hauling lumber on Level 4.
        {
          episode: 434,
          chapter: 533,
          factions: ['independent'],
          value: IMPEL_DOWN,
        },
        {
          episode: 451,
          chapter: 548,
          factions: ['independent'],
          value: FORMER_BW_OFFICER,
        },
        // Sinks the Navy ships at Karai Bari beside Crocodile at 1086
        // (chapter 1058); he is not on the 1083 poster.
        {
          episode: 1086,
          chapter: 1058,
          factions: ['cross-guild'],
          value: { it: 'Cross Guild', en: 'Cross Guild' },
        },
      ],
      devilFruit: [{ episode: 116, chapter: 190, value: ['dice-dice-fruit'] }],
    },
    'miss-doublefinger': {
      relationships: alabastaRelationships['miss-doublefinger'],
      role: [
        { episode: 103, chapter: 170, value: BW_OFFICER_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'Allo Spiders Cafe si fa chiamare Paula, porta occhiali colorati e una bandana a rombi, e offre il tè agli agenti. Quando Mr. One e il ballerino si azzuffano, è lei a fermarli. Lavora accanto a lui, ed è lei a riferire l’ordine di partire per incontrare il capo.',
        en: 'At the Spiders Cafe she goes by Paula, wears tinted glasses and a diamond-patterned bandanna, and offers tea to the agents. When Mr. 1 and the dancer come to blows, she is the one who stops them. She works beside him, and she passes on the order to leave and meet the boss.',
      },
      status: [
        { episode: 103, value: 'alive' },
        // Episode 127 adapts chapter 211 (pages 14-15), where the Marines
        // arrest the beaten officer agents along with Crocodile.
        { episode: 127, chapter: 211, value: 'imprisoned' },
      ],
      affiliation: [
        { episode: 103, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
      ],
      devilFruit: [
        { episode: 117, chapter: 190, value: ['spike-spike-fruit'] },
      ],
    },
    'mr-4': {
      relationships: alabastaRelationships['mr-4'],
      role: [
        { episode: 103, chapter: 170, value: BW_OFFICER_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'È lentissimo: gli serve molto tempo anche solo per dire poche parole. Porta con sé una mazza da baseball e un fucile a forma di cane. La collega con cui lavora parla per tutti e due, e dà a lui la colpa dei suoi dolori.',
        en: 'He is extremely slow: it takes him a long time to get out even a few words. He carries a baseball bat and a dog-shaped gun. The colleague he works with does the talking for both of them, and blames him for her aches.',
      },
      status: [
        { episode: 103, value: 'alive' },
        // Episode 127 adapts chapter 211 (page 14), where the Marines arrest
        // the beaten officer agents along with Crocodile.
        { episode: 127, chapter: 211, value: 'imprisoned' },
      ],
      affiliation: [
        { episode: 103, factions: ['baroque-works'], value: BW_OFFICER },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
    },
    'miss-merry-christmas': {
      relationships: alabastaRelationships['miss-merry-christmas'],
      role: [
        { episode: 103, chapter: 170, value: BW_OFFICER_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_OFFICER },
      ],
      log: {
        it: 'È una donna bassa e robusta che entra allo Spiders Cafe lamentandosi della schiena e dei fianchi e dandone la colpa al suo compagno. Parla in fretta. Lavora con un agente lentissimo e parla al posto suo.',
        en: 'She is a short, stout woman who walks into the Spiders Cafe complaining about her back and hips and blaming her partner for it. She talks fast. She works with an extremely slow agent and speaks for him.',
      },
      status: [
        { episode: 103, value: 'alive' },
        // Episode 127 adapts chapter 211 (pages 14-15), where the Marines
        // arrest the beaten officer agents along with Crocodile.
        { episode: 127, chapter: 211, value: 'imprisoned' },
        // Episode 1149 adapts chapter 1115 (page 15), where she listens to
        // Vegapunk's broadcast at large beside Miss Goldenweek and Miss
        // Valentine.
        { episode: 1149, chapter: 1115, value: 'alive' },
      ],
      affiliation: [
        { episode: 103, factions: ['baroque-works'], value: BW_OFFICER },
        OFFICER_LEAVES,
      ],
      devilFruit: [{ episode: 113, chapter: 184, value: ['mole-mole-fruit'] }],
    },
    'toto': {
      relationships: alabastaRelationships.toto,
      role: { it: 'Abitante di Yuba', en: 'Resident of Yuba' },
      log: {
        it: 'Yuba era la base dei ribelli finché la sabbia non l’ha sepolta, e lui è l’unico rimasto. Scava ogni giorno in cerca dell’acqua sparita tre anni fa, e all’inizio ha scambiato i viaggiatori per ribelli e li ha aggrediti. È il padre di Kosa, e tra i viaggiatori riconosce Bibi.',
        en: 'Yuba was the rebels’ base until the sand buried it, and he is the only one who stayed. He digs every day for the water that dried up three years ago, and at first took the travellers for rebels and went for them. He is Kohza’s father, and he recognises Vivi among the travellers.',
      },
      status: [{ episode: 103, chapter: 163, value: 'alive' }],
      affiliation: [
        {
          episode: 103,
          chapter: 163,
          value: { it: 'Yuba, ultimo abitante', en: 'Yuba, its last resident' },
        },
      ],
      origin: [{ episode: 103, value: ALABASTA }],
    },
    'hasami': {
      relationships: alabastaRelationships.hasami,
      role: { it: 'Granchio del deserto', en: 'Desert crab' },
      log: {
        it: 'È un granchio corridore grande come una casa, amico di Ciglione, e viene dal deserto vicino a Rainbase. Corre di lato sulla sabbia verso Alubarna, con la ciurma sul dorso. Il nome gliel’ha dato Nami.',
        en: 'He is a Moving Crab as big as a house, a friend of Matsuge’s from the desert near Rainbase. He runs sideways over the sand towards Alubarna with the crew on his back. Nami gave him his name.',
      },
      status: [{ episode: 111, chapter: 179, value: 'alive' }],
      affiliation: [
        {
          episode: 111,
          chapter: 179,
          value: { it: 'Amico di Ciglione', en: 'Matsuge’s friend' },
        },
      ],
    },
    'lassoo': {
      relationships: alabastaRelationships.lassoo,
      role: { it: 'Cane-fucile di Mr. Four', en: 'Mr. 4’s gun-dog' },
      log: {
        it: 'È un bazooka a cui è stato fatto mangiare un frutto del diavolo, e così è diventato un bassotto vivo, perennemente raffreddato. Quando starnutisce spara palle da baseball pesanti come palle di cannone, che esplodono qualche secondo dopo essere cadute. Mr. Four le rilancia con la mazza contro chiunque abbia davanti.',
        en: 'He is a bazooka that was fed a devil fruit, and so became a living dachshund with a permanent cold. When he sneezes he fires baseballs as heavy as cannonballs, which go off a few seconds after they land. Mr. 4 bats them at whoever is in front of him.',
      },
      status: [
        { episode: 113, value: 'alive' },
        // Episode 127 adapts chapter 211 (page 14), where the Marines take him
        // in with the beaten officer agents.
        { episode: 127, chapter: 211, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 113,
          factions: ['baroque-works'],
          value: {
            it: 'Baroque Works, arma di Mr. Four',
            en: 'Baroque Works, Mr. 4’s weapon',
          },
        },
        {
          ...COMPANY_FALLS,
          factions: ['independent'],
          value: {
            it: 'Arma di Mr. Four, un tempo di Baroque Works',
            en: 'Mr. 4’s weapon, formerly of Baroque Works',
          },
        },
      ],
      devilFruit: [{ episode: 113, value: ['dog-dog-fruit-model-dachshund'] }],
    },
    'tsumegeri-guards': {
      relationships: alabastaRelationships['tsumegeri-guards'],
      role: { it: 'Guardie reali di Alabasta', en: 'Royal guards of Alabasta' },
      log: {
        it: 'Sono quattro delle migliori guardie reali, e irrompono per salvare il loro re da Crocodile contro i suoi stessi ordini. Prima di attaccare bevono l’acqua potente, che dà cinque minuti di forza enorme e poi uccide chi l’ha bevuta. Crocodile si limita a farsi di sabbia e ad aspettare che faccia effetto.',
        en: 'They are four of the royal guard’s best, and they burst in to save their king from Crocodile against his own orders. Before they attack they drink the Hero Water, which gives five minutes of enormous strength and then kills whoever drank it. Crocodile simply turns to sand and waits for it to work.',
      },
      status: [{ episode: 120, chapter: 196, value: 'deceased' }],
      affiliation: [
        {
          episode: 120,
          chapter: 196,
          factions: ['alabasta-kingdom'],
          value: {
            it: 'Regno di Alabasta, guardia reale',
            en: 'Kingdom of Alabasta, royal guard',
          },
        },
      ],
      origin: [{ episode: 120, value: ALABASTA }],
    },
    'mr-7': {
      relationships: alabastaRelationships['mr-7'],
      role: [
        { episode: 125, chapter: 206, value: BW_FRONTIER_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
      log: {
        it: 'Lui e la sua compagna sono i cecchini che Crocodile ha piazzato nella torre dell’orologio, accanto a un cannone che deve sparare sulla piazza all’ora stabilita. Si veste di sette, ride mentre aspetta di accendere la miccia e spara a chiunque provi ad avvicinarsi alla torre.',
        en: 'He and his partner are the snipers Crocodile has placed in the clock tower, beside a cannon set to fire on the square at a set time. He dresses in sevens, laughs as he waits to light the fuse and shoots at anyone who comes near the tower.',
      },
      status: [{ episode: 125, chapter: 206, value: 'alive' }],
      affiliation: [
        {
          episode: 125,
          chapter: 206,
          factions: ['baroque-works'],
          value: BW_FRONTIER,
        },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
    },
    'miss-fathers-day': {
      relationships: alabastaRelationships['miss-fathers-day'],
      role: [
        { episode: 125, chapter: 206, value: BW_FRONTIER_ROLE },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
      log: {
        it: 'Veste da rana, ride come una rana e porta una pistola intonata al costume. Dalla torre dell’orologio ha abbattuto in volo una guardia reale. Lei e il suo compagno contano su quest’ultima missione per ottenere una promozione.',
        en: 'She wears a frog costume, laughs like a frog and carries a gun to match. From the clock tower she shot a royal guard out of the sky. She and her partner are counting on this last mission to earn them a promotion.',
      },
      status: [{ episode: 125, chapter: 206, value: 'alive' }],
      affiliation: [
        {
          episode: 125,
          chapter: 206,
          factions: ['baroque-works'],
          value: BW_FRONTIER,
        },
        { ...COMPANY_FALLS, value: FORMER_BW_FRONTIER },
      ],
    },
    'hina': {
      relationships: alabastaRelationships.hina,
      role: { it: 'Ufficiale della Marina', en: 'Marine officer' },
      log: {
        it: 'Comanda una flotta della Marina e parla di sé in terza persona, con la stessa calma con cui accende una sigaretta. Quando due dei suoi uomini tornano in ritardo con una nave catturata, dice che Hina è scontenta. Le sue trenta navi bloccano tutti i porti di Alabasta, e vuole che la nave di Cappello di Paglia sia cercata da una costa all’altra.',
        en: 'She commands a Marine fleet and speaks of herself in the third person, with the same calm she lights a cigarette with. When two of her men come back late with a captured ship, she says Hina is unhappy. Her thirty ships blockade every dock in Alabasta, and she wants the Straw Hats’ ship searched for from coast to coast.',
      },
      status: [{ episode: 128, value: 'alive' }],
      affiliation: [
        {
          episode: 128,
          factions: ['marines'],
          value: { it: 'Marina', en: 'Marines' },
        },
        {
          episode: 129,
          factions: ['marines'],
          value: { it: 'Marina, capitano', en: 'Marines, captain' },
        },
        // Captioned at 777 (chapter 823), her first scene after the two years.
        {
          episode: 777,
          chapter: 823,
          factions: ['marines'],
          value: { it: 'Marina, contrammiraglio', en: 'Marines, rear admiral' },
        },
      ],
      epithet: [
        { episode: 129, value: { it: 'Gabbia Nera', en: 'Black Cage' } },
      ],
      devilFruit: [{ episode: 130, chapter: 217, value: ['cage-cage-fruit'] }],
    },
    'terracotta': {
      relationships: alabastaRelationships.terracotta,
      role: { it: 'Capocuoca del palazzo', en: 'Palace head chef' },
      log: {
        it: 'Dirige le cucine del palazzo di Alubarna ed è sposata con Igaram, al quale somiglia tanto da essere scambiata per lui travestito da donna. Quando Rufy si sveglia dopo tre giorni di sonno, entra con un vassoio di cibo prima ancora che lo chieda. A cena prende il suo appetito come una sfida e continua a far arrivare piatti.',
        en: 'She runs the kitchens of the palace of Alubarna, and is married to Igaram, whom she resembles so closely that she is taken for him in a dress. When Luffy wakes after three days of sleep she comes in with a tray of food before he can even ask for it. At dinner she takes his appetite as a challenge and keeps the dishes coming.',
      },
      status: [{ episode: 128, chapter: 213, value: 'alive' }],
      affiliation: [
        {
          episode: 128,
          chapter: 213,
          factions: ['alabasta-kingdom'],
          value: {
            it: 'Regno di Alabasta, capocuoca del palazzo',
            en: 'Kingdom of Alabasta, palace head chef',
          },
        },
      ],
    },
    'nico-robin': {
      relationships: alabastaRelationships['nico-robin'],
      chronicle: alabastaChronicles['nico-robin'],
      role: { it: 'Archeologa', en: 'Archaeologist' },
      log: {
        it: 'Era Miss All Sunday, la vicepresidente di Baroque Works, e per tutto il tempo ha seguito il suo capo per una ragione sua: una stele scritta in una lingua che solo lei legge. Fa spuntare braccia dove vuole, dal pavimento o dalla schiena di un nemico. Dopo che Rufy le ha salvato la vita contro la sua volontà, sale sulla Going Merry e dichiara di farne parte.',
        en: 'She was Miss All Sunday, vice-president of Baroque Works, and all along she followed her boss for a reason of her own: a stone slab written in a language only she can read. She sprouts arms wherever she likes, from the floor or from an enemy’s back. After Luffy saves her life against her will, she boards the Going Merry and declares herself part of the crew.',
      },
      status: [
        { episode: 130, value: 'alive' },
        // Episode 599 adapts chapter 673: six prisoners in Caesar’s cage. They
        // are tied up from 598/672; the step waits for the story (#2294).
        { episode: 599, chapter: 673, value: 'captured' },
        // Episode 603 adapts chapter 677: the six get out.
        { episode: 603, chapter: 677, value: 'alive' },
        // Episode 1178 adapts chapter 1148, where Sommers restrains her with
        // his thorns just before Gaban arrives (#1554). Sanji burns them away in chapter 1175,
        // past the last aired episode.
        { episode: 1178, chapter: 1148, value: 'captured' },
      ],
      affiliation: [
        // Vice-president until Alabasta: ch 114 / ep 67 has her say so.
        {
          episode: 130,
          factions: ['straw-hat-pirates'],
          formerFactions: ['baroque-works'],
          value: {
            it: 'Pirati di Cappello di Paglia; un tempo vicepresidente di Baroque Works',
            en: 'Straw Hat Pirates; once vice-president of Baroque Works',
          },
        },
        // Ch 340 / ep 240: she tells Sanji and Chopper goodbye and walks away.
        {
          episode: 240,
          chapter: 340,
          factions: ['independent'],
          value: {
            it: 'Ha lasciato i Pirati di Cappello di Paglia',
            en: 'Left the Straw Hat Pirates',
          },
        },
        // The flashback of Ohara: the scholars are dead at 278 / 398 (#2012).
        {
          episode: 275,
          chapter: 392,
          factions: ['scholars-of-ohara'],
          value: {
            it: 'Ha lasciato i Pirati di Cappello di Paglia; un tempo studiosa di Ohara',
            en: 'Left the Straw Hat Pirates; once a scholar of Ohara',
          },
        },
        // Ch 398 p. 18 / ep 278: she tells Luffy she wants to live.
        {
          episode: 278,
          chapter: 398,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        }),
      ],
      origin: [
        { episode: 130, value: { it: 'West Blue', en: 'West Blue' } },
        {
          episode: 275,
          value: { it: 'Ohara, West Blue', en: 'Ohara, West Blue' },
        },
      ],
      epithet: [
        {
          episode: 130,
          value: { it: 'Figlia del Demonio', en: 'Devil Child' },
        },
      ],
      devilFruit: [{ episode: 130, value: ['flower-flower-fruit'] }],
      bounty: [
        { episode: 130, value: 79_000_000 },
        { episode: 320, value: 80_000_000 },
        { episode: 746, value: 130_000_000 },
        { episode: 1086, value: 930_000_000 },
      ],
    },
  },
}
