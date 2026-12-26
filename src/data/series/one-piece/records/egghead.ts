import type { LocalizedText, Origin } from '~/data/types'

import { eggheadChronicles } from './egghead.chronicle'
import { eggheadRelationships } from './egghead.relationships'
import type { OnePieceAffiliation, OnePieceSaga } from './saga'

/**
 * The Egghead arc, episodes 1090 to 1155: the first island of the final
 * saga, a laboratory that lives in the future.
 */

const EGGHEAD = { it: 'Egghead', en: 'Egghead' }

const MARY_GEOISE = { it: 'Mary Geoise', en: 'Mary Geoise' }

type Undated = Omit<OnePieceAffiliation, 'chapter' | 'episode'>

/** A Seraphim's affiliation once the reader has met the group that made it. */
const SERAPHIM: Undated = {
  factions: ['world-government', 'ssg'],
  value: {
    it: 'Serafino, arma del Governo Mondiale; Special Science Group',
    en: 'Seraphim, World Government weapon; Special Science Group',
  },
}

const SERAPHIM_ROLE = { it: 'Serafino', en: 'Seraphim' }

/**
 * The four Seraphim's origin: Pythagoras says they were all made in the
 * Labophase in chapter 1074, episode 1107.
 */
const SERAPHIM_ORIGIN: Origin[] = [
  { episode: 1107, chapter: 1074, place: 'egghead-island', value: EGGHEAD },
]

/** A vice admiral of the fleet at Egghead. */
const VICE_ADMIRAL: Undated = {
  factions: ['marines'],
  value: { it: 'Marina, viceammiraglio', en: 'Marines, vice admiral' },
}

/** One of the Five Elders under his title, a World Noble like the others. */
const elder = (it: string, en: string): Undated => ({
  factions: ['five-elders', 'world-nobles'],
  value: {
    it: `Cinque Astri di Saggezza, Dio Guerriero ${it}; Nobili Mondiali`,
    en: `Five Elders, Warrior God of ${en}; World Nobles`,
  },
})

interface Gate {
  chapter: number
  episode: number
}

/** A satellite's step at the gate that names the group. */
const inTheSsg = ({ en, it }: LocalizedText): OnePieceAffiliation => ({
  episode: 1096,
  chapter: 1066,
  factions: ['ssg'],
  value: {
    it: `Special Science Group; ${it}`,
    en: `Special Science Group; ${en}`,
  },
})

/** Where a satellite first appears, and where it leaves the Government. */
interface SatelliteGates {
  leaves: Gate
  opens: Gate
}

/**
 * A satellite's steps, by its number and name. Episode 1096, chapter 1066,
 * calls Vegapunk the leader of the Special Science Group, whose page counts
 * his satellites as members: all six take the tag there, York included.
 */
const satellite = (
  name: string,
  { leaves, opens }: SatelliteGates,
): OnePieceAffiliation[] => {
  const it = `satellite di Vegapunk, ${name}`
  const en = `Vegapunk satellite, ${name}`

  return [
    { ...opens, value: { it: `Satellite di Vegapunk, ${name}`, en } },
    inTheSsg({ en, it }),
    {
      ...leaves,
      value: {
        it: `Satellite di Vegapunk, ${name}; un tempo nella Special Science Group`,
        en: `${en}; once of the Special Science Group`,
      },
    },
  ]
}

const ELDER_ROLE = {
  it: 'Uno dei Cinque Astri di Saggezza',
  en: 'One of the Five Elders',
}

const GARLING_OF_FIGARLAND = {
  it: 'Cinque Astri di Saggezza, Dio Guerriero della Scienza e della Difesa; Nobili Mondiali; Famiglia Figarland; un tempo comandante supremo dei Cavalieri divini',
  en: 'Five Elders, Warrior God of Science and Defence; World Nobles; Figarland family; once Supreme Commander of the Knights of God',
}

export const egghead: OnePieceSaga = {
  name: { it: 'Saga di Egghead', en: 'Egghead Saga' },
  entries: [
    {
      id: 'egghead',
      kind: 'arc',
      revealedAtEpisode: 1090,
      revealedAtChapter: 1061,
      name: { it: 'Egghead', en: 'Egghead' },
      summary: {
        it: 'La ciurma approda su un’isola che vive centinaia di anni nel futuro, costruita attorno al laboratorio di uno scienziato del Governo Mondiale.',
        en: 'The crew lands on an island living hundreds of years in the future, built around the laboratory of a World Government scientist.',
      },
      visual: { art: 'egghead', tint: 'cyan' },
    },
    {
      id: 'egghead-island',
      kind: 'place',
      revealedAtEpisode: 1090,
      revealedAtChapter: 1061,
      name: { it: 'Isola di Egghead', en: 'Egghead Island' },
      summary: {
        it: 'Un’isola-laboratorio nel Nuovo Mondo che, si dice, vive cinquecento anni nel futuro, piena di macchine che non dovrebbero esistere ancora.',
        en: 'A laboratory island in the New World, said to be five hundred years in the future and full of machines that should not exist yet.',
      },
      visual: { art: 'egghead-island', tint: 'orange' },
    },
    {
      id: 'vegapunk',
      kind: 'character',
      revealedAtEpisode: 1096,
      revealedAtChapter: 1066,
      // Koby tells Luffy of Dr. Vegapunk’s seastone hulls at 315, long before he is met.
      nameSaidAt: 315,
      name: { it: 'Vegapunk', en: 'Vegapunk' },
      summary: {
        it: 'Lo scienziato che il mondo insegue a cinquecento anni di distanza, un vecchio con la testa tagliata piatta in cima e una mela sopra, che vive dentro il suo laboratorio.',
        en: 'The scientist the world is five hundred years behind, an old man whose head is cut flat on top and crowned with an apple, who lives inside his own laboratory.',
      },
      visual: { art: 'vegapunk', tint: 'cyan' },
    },
    {
      id: 'hibari',
      kind: 'character',
      revealedAtEpisode: 1090,
      revealedAtChapter: 1061,
      name: { it: 'Hibari', en: 'Hibari' },
      summary: {
        it: 'Una giovane ufficiale della Marina con le cuffie sulle orecchie e un orsetto appeso allo zaino, che supplica un contrammiraglio di andare a salvare Kobi.',
        en: 'A young Marine officer with headphones over her ears and a teddy bear hanging from her backpack, who begs a rear admiral to go and rescue Koby.',
      },
      visual: { art: 'hibari', tint: 'pink' },
    },
    {
      id: 'prince-grus',
      kind: 'character',
      revealedAtEpisode: 1090,
      revealedAtChapter: 1061,
      name: { it: 'Prince Grus', en: 'Prince Grus' },
      // Every prince’s title.
      shortNames: { drop: ['Prince'] },
      summary: {
        it: 'Un contrammiraglio della Marina con la pelliccia e un berretto dalla visiera enorme, che si rifiuta di portare i più giovani sull’isola dei pirati dove è prigioniero Kobi.',
        en: 'A Marine rear admiral in a fur coat and a cap with an enormous bill, who refuses to take his juniors to the pirate island where Koby is being held.',
      },
      visual: { art: 'prince-grus', tint: 'green' },
    },
    {
      id: 'doll',
      kind: 'character',
      revealedAtEpisode: 1090,
      revealedAtChapter: 1061,
      name: { it: 'Doll', en: 'Doll' },
      summary: {
        it: 'Viceammiraglio al comando della base G-14 della Marina, capelli neri corti e collare borchiato, che chiede a Tashigi di far tacere Hermeppo.',
        en: 'The vice admiral in command of the G-14 naval branch, short black hair and a spiked choker, who asks Tashigi to make Helmeppo stop his pleading.',
      },
      visual: { art: 'doll', tint: 'violet' },
    },
    {
      id: 'shaka',
      kind: 'character',
      revealedAtEpisode: 1091,
      revealedAtChapter: 1062,
      name: { it: 'Shaka', en: 'Shaka' },
      summary: {
        it: 'Un Vegapunk che rappresenta il bene, un uomo con la testa chiusa in un elmo di metallo, che ferma l’assalto di Lilith con poche parole calme e si fa portare i pirati.',
        en: 'A Vegapunk that stands for good, a man whose head is hidden inside a metal helmet, who calls off Lilith’s raid with a few calm words and has the pirates brought to him.',
      },
      visual: { art: 'shaka', tint: 'ivory' },
    },
    {
      id: 'lilith',
      kind: 'character',
      revealedAtEpisode: 1091,
      revealedAtChapter: 1062,
      name: { it: 'Lilith', en: 'Lilith' },
      summary: {
        it: 'Un Vegapunk che rappresenta il male, una donna alta con i capelli arruffati su un occhio, che cavalca un robot gigante e scatena le sue bestie marine meccaniche contro ogni nave che si avvicina.',
        en: 'A Vegapunk that stands for evil, a tall woman with wild hair over one eye, who rides a giant robot and sets her mechanical sea beasts on any ship that comes near.',
      },
      visual: { art: 'lilith', tint: 'magenta' },
    },
    {
      id: 's-snake',
      kind: 'character',
      revealedAtEpisode: 1099,
      revealedAtChapter: 1069,
      name: { it: 'S-Snake', en: 'S-Snake' },
      // An ordinary word (Nola, the giant snake).
      shortNames: { drop: ['Snake'] },
      summary: {
        it: 'Un’arma del Governo Mondiale con l’aspetto di una bambina, ali nere, una fiamma che le arde sulla schiena e il volto che l’Imperatrice Pirata aveva da piccola.',
        en: 'A World Government weapon shaped like a child, with black wings, a flame burning at her back and the face the Pirate Empress had as a little girl.',
      },
      visual: { art: 's-snake', tint: 'magenta' },
    },
    {
      id: 's-hawk',
      kind: 'character',
      revealedAtEpisode: 1099,
      revealedAtChapter: 1069,
      name: { it: 'S-Hawk', en: 'S-Hawk' },
      // Luffy’s Red Hawk and Mihawk’s Hawk-Eye.
      shortNames: { drop: ['Hawk'] },
      summary: {
        it: 'Un serafino con la faccia da bambino e una grande spada a forma di croce.',
        en: 'A Seraphim with a child’s face and a large cross-shaped sword.',
      },
      visual: { art: 's-hawk', tint: 'ocher' },
    },
    {
      id: 's-bear',
      kind: 'character',
      revealedAtEpisode: 1098,
      revealedAtChapter: 1068,
      name: { it: 'S-Bear', en: 'S-Bear' },
      // Bear King, the Clockwork Island pirate, is another man.
      shortNames: { drop: ['Bear'] },
      summary: {
        it: 'Un serafino con la faccia da bambino su un corpo da gigante, le orecchie d’orso e gli occhiali spessi di Bartholomew Kuma, che il CP0 riporta a Egghead sulla sua nave.',
        en: 'A Seraphim with a child’s face on a giant’s body, Bartholomew Kuma’s bear ears and thick glasses, that CP0 bring back to Egghead on their ship.',
      },
      visual: { art: 's-bear', tint: 'sand' },
    },
    {
      id: 's-shark',
      kind: 'character',
      revealedAtEpisode: 1095,
      revealedAtChapter: 1065,
      name: { it: 'S-Shark', en: 'S-Shark' },
      // Lu Feld, the Loan Shark King, and Bastille’s Shark Cutter.
      shortNames: { drop: ['Shark'] },
      summary: {
        it: 'Un serafino costruito sul modello di un uomo-pesce, che nuota nel terreno e nei pavimenti di Egghead come se fossero acqua.',
        en: 'A Seraphim built on the pattern of a fish-man, who swims through the ground and the floors of Egghead as if they were water.',
      },
      visual: { art: 's-shark', tint: 'blue' },
    },
    {
      id: 'edison',
      kind: 'character',
      revealedAtEpisode: 1095,
      revealedAtChapter: 1065,
      name: { it: 'Edison', en: 'Edison' },
      summary: {
        it: 'Il satellite che ha le idee, un piccolo robot con due punte a forma di spina elettrica in cima alla testa, che grida ogni volta che gli viene un’idea e vola via a disegnare i progetti.',
        en: 'The satellite that has the ideas, a small robot with two prongs like a plug on top of his head, who shouts whenever an idea comes and flies off to draw the blueprints.',
      },
      visual: { art: 'edison', tint: 'yellow' },
    },
    {
      id: 'pythagoras',
      kind: 'character',
      revealedAtEpisode: 1095,
      revealedAtChapter: 1065,
      name: { it: 'Pythagoras', en: 'Pythagoras' },
      summary: {
        it: 'Il satellite che rappresenta la saggezza, un grosso robot con la testa rotonda e una chiave da carica in cima, che segue i test del laboratorio e annuncia ogni numero che ne esce.',
        en: 'The satellite that stands for wisdom, a large robot with a round head and a wind-up key on top, who watches the laboratory’s tests and calls out every number they produce.',
      },
      visual: { art: 'pythagoras', tint: 'teal' },
    },
    {
      id: 'atlas',
      kind: 'character',
      revealedAtEpisode: 1091,
      revealedAtChapter: 1062,
      name: { it: 'Atlas', en: 'Atlas' },
      summary: {
        it: 'Un Vegapunk che rappresenta la violenza, una ragazza alta quanto Kaido con dei guanti che le permettono di prendere a pugni gli ologrammi, e che colpisce tutto ciò che la fa arrabbiare.',
        en: 'A Vegapunk that stands for violence, a girl as tall as Kaido who wears gloves that let her punch holograms, and hits whatever frustrates her.',
      },
      visual: { art: 'atlas', tint: 'orange' },
    },
    {
      id: 'york',
      kind: 'character',
      revealedAtEpisode: 1095,
      revealedAtChapter: 1065,
      name: { it: 'York', en: 'York' },
      summary: {
        it: 'Il satellite che rappresenta l’avidità, una donna che mangia, dorme e va in bagno, e lo fa per conto degli altri satelliti perché non debbano mai smettere di lavorare.',
        en: 'The satellite that stands for greed, a woman who eats, sleeps and goes to the bathroom, and does all of it on behalf of the other satellites so they never have to stop working.',
      },
      visual: { art: 'york', tint: 'acid' },
    },
    {
      id: 'jaygarcia-saturn',
      kind: 'character',
      revealedAtEpisode: 1105,
      revealedAtChapter: 1073,
      name: { it: 'Jaygarcia Saturn', en: 'Jaygarcia Saturn' },
      summary: {
        it: 'Uno dei cinque uomini che stanno sopra il Governo Mondiale, un vecchio massiccio con una lunga barba bianca, un piccolo cappello nero e un bastone, diretto a Egghead sulla nave dell’ammiraglio Kizaru.',
        en: 'One of the five men who sit above the World Government, a heavy old man with a long white beard, a small black hat and a cane, on his way to Egghead aboard Admiral Kizaru’s ship.',
      },
      visual: { art: 'jaygarcia-saturn', tint: 'violet' },
    },
    {
      id: 'ginny',
      kind: 'character',
      revealedAtEpisode: 1129,
      revealedAtChapter: 1095,
      name: { it: 'Ginny', en: 'Ginny' },
      summary: {
        it: 'Una bambina schiava con le lentiggini e i capelli rosa corti e spettinati, che a God Valley compare accanto a un giovane Ivankov e offre agli altri schiavi un modo per uscirne vivi.',
        en: 'A freckled slave girl with short, messy pink hair, who turns up at God Valley beside a young Ivankov and offers the other slaves a way out alive.',
      },
      visual: { art: 'ginny', tint: 'orange' },
    },
    {
      id: 'kujaku',
      kind: 'character',
      revealedAtEpisode: 1113,
      revealedAtChapter: 1080,
      name: { it: 'Kujaku', en: 'Kujaku' },
      summary: {
        it: 'Contrammiraglio della Marina, membro dello SWORD e nipote di Tsuru, con un vestito rosa e un cappello a campana, che frusta gli edifici di Hachinosu finché non si spostano dove dice lei.',
        en: 'A Marine rear admiral, member of SWORD and granddaughter of Tsuru, in a pink dress and a cloche hat, who whips the buildings of Hachinosu until they move where she tells them.',
      },
      visual: { art: 'kujaku', tint: 'flamingo' },
    },
    // The four deputy commanders of the Revolutionary Army, each captioned
    // with name and army as they watch Sabo's ship come in to Momoiro:
    // chapter 1082 (p. 12), episode 1116. Three of them stand unnamed beside
    // Belo Betty at chapter 905, episode 883.
    {
      id: 'ahiru',
      kind: 'character',
      revealedAtEpisode: 1116,
      revealedAtChapter: 1082,
      name: { it: 'Ahiru', en: 'Ahiru' },
      summary: {
        it: 'Vicecomandante dell’armata dell’Est dei rivoluzionari, sotto Belo Betty, con un braccio sinistro meccanico e un paio di occhialoni sulla testa. Sulla costa di Momoiro punta il braccio su una nave in arrivo, pronta a sparare.',
        en: 'Deputy commander of the Revolutionary Army’s East Army, under Belo Betty, with a mechanical left arm and a pair of goggles on her head. On the coast of Momoiro she aims the arm at an incoming ship, ready to shoot.',
      },
      visual: { art: 'ahiru', tint: 'pink' },
    },
    {
      id: 'ushiano',
      kind: 'character',
      revealedAtEpisode: 1116,
      revealedAtChapter: 1082,
      name: { it: 'Ushiano', en: 'Ushiano' },
      summary: {
        it: 'Vicecomandante dell’armata dell’Ovest dei rivoluzionari, sotto Morley: un visone bovino dal collo lunghissimo, con il manto pezzato e un casco da aviatore tra le corna.',
        en: 'Deputy commander of the Revolutionary Army’s West Army, under Morley: a cattle mink with a very long neck, a spotted coat and an aviator helmet between his horns.',
      },
      visual: { art: 'ushiano', tint: 'sand' },
    },
    {
      id: 'jiron',
      kind: 'character',
      revealedAtEpisode: 1116,
      revealedAtChapter: 1082,
      name: { it: 'Jiron', en: 'Jiron' },
      summary: {
        it: 'Vicecomandante dell’armata del Nord dei rivoluzionari, sotto Karasu, con una maschera a forma di occhialoni, le cuffie e un mantello di pelliccia. Scommette che sulla nave in arrivo c’è Sabo, e vince.',
        en: 'Deputy commander of the Revolutionary Army’s North Army, under Karasu, with a goggle-shaped mask, headphones and a fur cape. He bets that the incoming ship carries Sabo, and wins.',
      },
      visual: { art: 'jiron', tint: 'acid' },
    },
    {
      id: 'gambo',
      kind: 'character',
      revealedAtEpisode: 1116,
      revealedAtChapter: 1082,
      name: { it: 'Gambo', en: 'Gambo' },
      summary: {
        it: 'Vicecomandante dell’armata del Sud dei rivoluzionari, sotto Lindbergh: un uomo tondo come un uovo, con i baffi a mezzaluna e un cappello a forma di puntina. Propone una scommessa su chi arriva a Momoiro, e la perde.',
        en: 'Deputy commander of the Revolutionary Army’s South Army, under Lindbergh: a man as round as an egg, with a crescent moustache and a hat shaped like a thumbtack. He proposes a bet on who is coming to Momoiro, and loses it.',
      },
      visual: { art: 'gambo', tint: 'ocher' },
    },
    {
      id: 'nefertari-lili',
      kind: 'character',
      revealedAtEpisode: 1118,
      revealedAtChapter: 1084,
      name: { it: 'Nefertari Lili', en: 'Nefertari Lili' },
      // The initial her family hid.
      shortNames: {
        add: [
          {
            episode: 1119,
            chapter: 1085,
            name: { it: 'Nefertari D.', en: 'Nefertari D.' },
          },
        ],
      },
      summary: {
        it: 'Una regina di Alabasta di ottocento anni fa, tra i venti sovrani che fondarono il Governo Mondiale, partita per tornare a casa e mai arrivata.',
        en: 'A queen of Alabasta eight hundred years ago, one of the twenty monarchs who founded the World Government, who set off for home and never arrived.',
      },
      visual: { art: 'nefertari-lili', tint: 'ocher' },
    },
    {
      id: 'figarland-garling',
      kind: 'character',
      revealedAtEpisode: 1120,
      revealedAtChapter: 1086,
      name: { it: 'Figarland Garling', en: 'Figarland Garling' },
      summary: {
        it: 'Il comandante supremo dei Cavalieri divini, capelli tirati in punte rigide e occhiali rotondi rossi, che a Mary Geoise giustizia un Drago Celeste.',
        en: 'The Supreme Commander of the Knights of God, his hair set in stiff spikes behind round red glasses, who executes a Celestial Dragon at Mary Geoise.',
      },
      visual: { art: 'figarland-garling', tint: 'red' },
    },
    {
      id: 'marcus-mars',
      kind: 'character',
      revealedAtEpisode: 1120,
      revealedAtChapter: 1086,
      name: { it: 'Marcus Mars', en: 'Marcus Mars' },
      summary: {
        it: 'Uno dei cinque che comandano il Governo Mondiale, un vecchio altissimo e magro con i capelli bianchi lunghi e un pizzetto bianco che gli arriva al petto.',
        en: 'One of the five who command the World Government, a very tall, thin old man with long white hair and a white goatee that reaches his chest.',
      },
      visual: { art: 'marcus-mars', tint: 'ice' },
    },
    {
      id: 'topman-warcury',
      kind: 'character',
      revealedAtEpisode: 1120,
      revealedAtChapter: 1086,
      name: { it: 'Topman Warcury', en: 'Topman Warcury' },
      summary: {
        it: 'Uno dei Cinque Astri di Saggezza, un vecchio tondo e calvo con enormi baffi bianchi e delle macchie scure sulla fronte e su una guancia.',
        en: 'One of the Five Elders, a round, bald old man with an enormous white moustache and dark spots on his forehead and cheek.',
      },
      visual: { art: 'topman-warcury', tint: 'wine' },
    },
    {
      id: 'ethanbaron-v-nusjuro',
      kind: 'character',
      revealedAtEpisode: 1120,
      revealedAtChapter: 1086,
      name: { it: 'Ethanbaron V. Nusjuro', en: 'Ethanbaron V. Nusjuro' },
      summary: {
        it: 'Uno dei Cinque Astri di Saggezza, un vecchio calvo dal naso adunco, con occhiali rotondi e un’ampia veste bianca da allenamento, che tiene in mano una katana.',
        en: 'One of the Five Elders, a bald, hook-nosed old man in round glasses and a loose white training robe, who keeps a katana in his hand.',
      },
      visual: { art: 'ethanbaron-v-nusjuro', tint: 'ivory' },
    },
    {
      id: 'shepherd-ju-peter',
      kind: 'character',
      revealedAtEpisode: 1120,
      revealedAtChapter: 1086,
      name: { it: 'Shepherd Ju Peter', en: 'Shepherd Ju Peter' },
      summary: {
        it: 'Uno dei Cinque Astri di Saggezza, più alto di tutti tranne uno, con i capelli corti che si uniscono alla barba sul mento e una cicatrice che si vede sopra il colletto aperto.',
        en: 'One of the Five Elders, taller than all but one of them, with short hair joined to a chin beard and a scar showing above his open collar.',
      },
      visual: { art: 'shepherd-ju-peter', tint: 'sand' },
    },
    {
      id: 'bluegrass',
      kind: 'character',
      revealedAtEpisode: 1128,
      revealedAtChapter: 1094,
      name: { it: 'Bluegrass', en: 'Bluegrass' },
      summary: {
        it: 'Un’anziana viceammiraglio della Marina, minuta, con le cuffie, gli occhiali da sole e i codini biondi sotto un caschetto, che prende il comando di qualunque macchina su cui sale.',
        en: 'A small old Marine vice admiral in headphones and sunglasses, blonde pigtails under a bowl cut, who takes command of any machine she climbs onto.',
      },
      visual: { art: 'bluegrass', tint: 'yellow' },
    },
    {
      id: 'pomsky',
      kind: 'character',
      // The anime names him with a caption at 1128, which adapts chapter
      // 1094; the manga names him only in chapter 1108. The pair says
      // nothing about the chapters between, so the record stays out of the
      // chapter table (#509).
      revealedAtEpisode: 1128,
      revealedAtChapter: 1108,
      unanchored: true,
      name: { it: 'Pomsky', en: 'Pomsky' },
      summary: {
        it: 'Un viceammiraglio della Marina massiccio, con i baffi a manubrio e una cicatrice sulla guancia, che diventa per metà lontra e colpisce con una mazza dalla testa a conchiglia.',
        en: 'A burly Marine vice admiral with a handlebar moustache and a scar on his cheek, who turns half into a sea otter and swings a maul with a seashell for a head.',
      },
      visual: { art: 'pomsky', tint: 'flamingo' },
    },
    {
      id: 'clapp',
      kind: 'character',
      revealedAtEpisode: 1129,
      revealedAtChapter: 1095,
      name: { it: 'Klap', en: 'Clapp' },
      summary: {
        it: 'Il padre di Kuma, un Bucaniere ridotto in schiavitù con la moglie e il figlio, che dice al bambino che Nika verrà a liberarlo e balla per tirarlo su.',
        en: 'Kuma’s father, a Buccaneer taken into slavery with his wife and son, who tells the boy that Nika will come to set him free, and dances to cheer him up.',
      },
      visual: { art: 'clapp', tint: 'ocher' },
    },
    {
      id: 'bekori',
      kind: 'character',
      revealedAtEpisode: 1131,
      revealedAtChapter: 1097,
      name: { it: 'Bekori', en: 'Bekori' },
      summary: {
        it: 'Il nuovo re del Regno di Sorbet, un uomo corpulento con la corona in testa: un tiranno che imprigiona chi non può pagare il tributo celeste.',
        en: 'The new king of the Sorbet Kingdom, a stout man in a crown and a tyrant who imprisons those who cannot pay the Heavenly Tribute.',
      },
      visual: { art: 'bekori', tint: 'wine' },
    },
    {
      id: 'conney',
      kind: 'character',
      revealedAtEpisode: 1133,
      revealedAtChapter: 1099,
      name: { it: 'Conney', en: 'Conney' },
      summary: {
        it: 'La regina madre del Regno di Sorbet, una vecchina minuta e piena di rughe che si prende cura di Bonney quando Kuma va a combattere.',
        en: 'The queen dowager of the Sorbet Kingdom, a tiny, wrinkled old woman who takes care of Bonney when Kuma goes to fight.',
      },
      visual: { art: 'conney', tint: 'yellow' },
    },
    {
      id: 'bulldog',
      kind: 'character',
      revealedAtEpisode: 1133,
      revealedAtChapter: 1099,
      name: { it: 'Bulldog', en: 'Bulldog' },
      summary: {
        it: 'Un vecchio con un colbacco a paraorecchie, re di Sorbet prima di Bekori, che aiuta re Kuma a governare il paese e torna sul trono quando lui deve fuggire.',
        en: 'An old man in a fur hat with ear flaps, who reigned in Sorbet before Bekori, helps King Kuma run the country and takes the throne back when Kuma has to flee.',
      },
      visual: { art: 'bulldog', tint: 'azure' },
    },
    {
      id: 'alpha',
      kind: 'character',
      revealedAtEpisode: 1134,
      revealedAtChapter: 1100,
      name: { it: 'Alpha', en: 'Alpha' },
      summary: {
        it: 'Un’infermiera con gli occhiali che arriva alla chiesa di Sorbet per badare a Bonney dopo la cura.',
        en: 'A nurse in glasses who comes to the church in Sorbet to look after Bonney after her treatment.',
      },
      visual: { art: 'alpha', tint: 'teal' },
    },
    {
      id: 'red-king',
      kind: 'character',
      revealedAtEpisode: 1141,
      revealedAtChapter: 1107,
      name: { it: 'Red King', en: 'Red King' },
      // An ordinary word (the Red Hair Pirates).
      shortNames: { drop: ['Red'] },
      summary: {
        it: 'Un viceammiraglio della Marina enorme e calvo, con un collo lungo pieno di menti e un guanto gigante sul braccio destro, che colpisce con un getto di vapore.',
        en: 'A huge bald Marine vice admiral with a long neck of stacked chins and one giant gauntlet on his right arm, who punches with a blast of steam.',
      },
      visual: { art: 'red-king', tint: 'red' },
    },
    {
      id: 'hound',
      kind: 'character',
      revealedAtEpisode: 1142,
      revealedAtChapter: 1108,
      name: { it: 'Hound', en: 'Hound' },
      summary: {
        it: 'Un viceammiraglio della Marina alto e spettinato, con il rossetto e gli occhiali a punta, che davanti alla flotta in rovina chiede se il Buster Call si possa ancora annullare.',
        en: 'A tall, messy-haired Marine vice admiral with lipstick and pointed glasses, who watches the fleet take a beating and asks whether the Buster Call could still be called off.',
      },
      visual: { art: 'hound', tint: 'blue' },
    },
    {
      id: 'guillotine',
      kind: 'character',
      revealedAtEpisode: 1142,
      revealedAtChapter: 1108,
      name: { it: 'Guillotine', en: 'Guillotine' },
      summary: {
        it: 'Un viceammiraglio della Marina alto, con una lunga barba arancione arricciata e una lama a mezzaluna sulla testa, che non vuole fermare il Buster Call perché a comandare i Pacifista è una pirata.',
        en: 'A tall Marine vice admiral with a long curled orange beard and a crescent blade worn on his head, who will not stop the Buster Call because a pirate commands the Pacifistas.',
      },
      visual: { art: 'guillotine', tint: 'green' },
    },
    {
      id: 'tosa',
      kind: 'character',
      revealedAtEpisode: 1142,
      revealedAtChapter: 1108,
      name: { it: 'Tosa', en: 'Tosa' },
      summary: {
        it: 'Un viceammiraglio della Marina grosso e barbuto, con un berretto con la scritta MARINES, che insegue la ragazza pirata in fuga e morde con le mani, dieci dita dure come artigli.',
        en: 'A big bearded Marine vice admiral in a cap that reads MARINES, who chases down the fleeing pirate girl and bites with his hands, ten fingers hard as claws.',
      },
      visual: { art: 'tosa', tint: 'ocher' },
    },
    {
      id: 'urban',
      kind: 'character',
      revealedAtEpisode: 1142,
      revealedAtChapter: 1108,
      name: { it: 'Urban', en: 'Urban' },
      summary: {
        it: 'Un viceammiraglio della Marina alto e pallido, con le zanne e i capelli rossi fino ai piedi, sotto un cilindro nero che sa trasformare in un cannone.',
        en: 'A tall, pale Marine vice admiral with fangs and red hair down to his feet, under a black top hat that he can turn into a cannon.',
      },
      visual: { art: 'urban', tint: 'wine' },
    },
    {
      id: 'joy-boy',
      kind: 'character',
      revealedAtEpisode: 1148,
      revealedAtChapter: 1115,
      // The name on the Poneglyph Robin reads at 548, long before the show puts him on screen.
      nameSaidAt: 548,
      name: { it: 'Joy Boy', en: 'Joy Boy' },
      // An ordinary word.
      shortNames: { drop: ['Boy'] },
      summary: {
        it: 'Il primo uomo a essere chiamato pirata, nato novecento anni fa in un regno molto più avanzato del suo tempo, che combatteva con un corpo elastico come Nika, il Dio del Sole.',
        en: 'The first man ever called a pirate, born nine hundred years ago in a kingdom far ahead of its time, who fought with an elastic body like Nika, the Sun God.',
      },
      visual: { art: 'joy-boy', tint: 'orange' },
    },
    {
      id: 'emet',
      kind: 'character',
      revealedAtEpisode: 1151,
      revealedAtChapter: 1119,
      name: { it: 'Emet', en: 'Emet' },
      // The robot that guards Vegapunk’s message, before it has a name.
      shortNames: {
        add: [
          {
            episode: 1150,
            chapter: 1117,
            name: { it: 'Gigante di Ferro', en: 'Iron Giant' },
          },
        ],
      },
      summary: {
        it: 'Un enorme robot arrugginito nascosto su Egghead, con un corno mancante sull’elmo, che si risveglia dopo secoli e attraversa le fiamme dell’isola chiamando Joy Boy.',
        en: 'An enormous rusted robot hidden on Egghead, one horn missing from its helmet, that wakes after centuries and walks through the island’s fires calling for Joy Boy.',
      },
      visual: { art: 'emet', tint: 'ocher' },
    },
  ],

  dossiers: {
    // Filed at 1096, where he is first seen: the shadow in Caesar’s
    // flashback at 610 shows nothing of him, and at 1090 it is Lilith who
    // calls herself Vegapunk.
    'vegapunk': {
      relationships: eggheadRelationships.vegapunk,
      chronicle: eggheadChronicles.vegapunk,
      role: [
        {
          episode: 1096,
          chapter: 1066,
          value: {
            it: 'Scienziato capo del Governo Mondiale',
            en: 'World Government chief scientist',
          },
        },
        {
          episode: 1100,
          chapter: 1069,
          value: {
            it: 'Un tempo scienziato capo del Governo Mondiale',
            en: 'Once the World Government’s chief scientist',
          },
        },
      ],
      log: {
        it: 'Il Governo Mondiale lo tiene su un’isola tutta sua nel Nuovo Mondo, e dal suo lavoro escono le navi, le armi e i Pacifista che la Marina usa da anni. Chi approda su Egghead trova un vecchio gentile e distratto che, dopo un teletrasporto fallito, resta incastrato dentro un robot e deve gridare aiuto. Bonney lo riconosce subito: è il vero Vegapunk, l’uomo che si dice abbia il cervello migliore del mondo.',
        en: 'The World Government keeps him on an island of his own in the New World, and out of his work come the ships, the weapons and the Pacifista the Marines have used for years. Whoever lands on Egghead finds a kindly, scatterbrained old man who gets himself stuck inside a robot after a failed warp and has to shout for help. Bonney knows him at once as the real Vegapunk, the man said to have the best brain in the world.',
      },
      status: [
        { episode: 1096, value: 'alive' },
        // Episode 1108 adapts chapter 1076: he is sealed in a tube in the
        // Labophase with the vanished Cipher Pol agents (#1554: held by an
        // enemy is captured).
        { episode: 1108, chapter: 1076, value: 'captured' },
        // Episode 1123 adapts chapter 1089 (pages 16-17): he is free again
        // in the control room around the chained York.
        { episode: 1123, chapter: 1089, value: 'alive' },
        // Episode 1142 adapts chapter 1108: Kizaru runs him through, and his
        // heart monitor flatlines.
        { episode: 1142, chapter: 1108, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1096,
          chapter: 1066,
          factions: ['ssg', 'world-government'],
          value: {
            it: 'Special Science Group, capo; Governo Mondiale, scienziato capo',
            en: 'Special Science Group, leader; World Government, chief scientist',
          },
        },
        // Chapter 1069, episode 1100: CP0 has come to kill him, and Sentomaru
        // would be a traitor too if he helped him.
        {
          episode: 1100,
          chapter: 1069,
          factions: ['ssg'],
          value: {
            it: 'Special Science Group, capo; un tempo scienziato capo del Governo Mondiale',
            en: 'Special Science Group, leader; once the World Government’s chief scientist',
          },
        },
      ],
      origin: [
        {
          episode: 1096,
          value: {
            it: 'Baldimore, Isola di Karakuri',
            en: 'Baldimore, Karakuri Island',
          },
        },
      ],
      epithet: [
        { episode: 1096, value: { it: 'Dr. Vegapunk', en: 'Dr. Vegapunk' } },
      ],
      // The Brain-Brain Fruit is named at 1097, in chapter 1067.
      devilFruit: [
        { episode: 1097, chapter: 1067, value: ['brain-brain-fruit'] },
      ],
    },
    'shaka': {
      relationships: eggheadRelationships.shaka,
      role: {
        it: 'Il Vegapunk che rappresenta il bene',
        en: 'The Vegapunk that stands for good',
      },
      log: {
        it: 'È il Vegapunk che rappresenta il bene, ed è Shaka a parlare a nome del laboratorio e a dire chi può entrare. Porta un elmo di metallo che gli copre tutta la testa e ha una voce calma. Riconosce i pirati dalle loro taglie prima che abbiano detto una parola, e li invita a entrare perché è curioso di conoscerli.',
        en: 'He is the Vegapunk that stands for good, and it is Shaka who answers for the laboratory and says who is let in. He wears a metal helmet over his whole head and has a calm voice. He knows the pirates by their bounties before they have said a word, and invites them in because he is curious about them.',
      },
      status: [
        { episode: 1091, value: 'alive' },
        // Episode 1110 adapts chapter 1077, where Shaka is shot in the head
        // in the basement while trying to free Vegapunk.
        { episode: 1110, chapter: 1077, value: 'presumed-dead' },
        // Episode 1155 adapts chapter 1125: on Punk Records, Edison rebuilds
        // his body from the destroyed satellites and Shaka speaks from it.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: satellite('Punk-01 Good', {
        leaves: { episode: 1155, chapter: 1125 },
        opens: { episode: 1092, chapter: 1065 },
      }),
      origin: [
        {
          episode: 1091,
          chapter: 1062,
          place: 'egghead-island',
          value: EGGHEAD,
        },
      ],
      epithet: [{ episode: 1091, value: { it: 'Good', en: 'Good' } }],
    },
    'lilith': {
      relationships: eggheadRelationships.lilith,
      role: {
        it: 'Il Vegapunk che rappresenta il male, Punk-02',
        en: 'The Vegapunk that stands for evil, Punk-02',
      },
      log: {
        it: 'È Punk-02, il Vegapunk malvagio, e non fa nulla per nasconderlo. Accoglie le navi che si avvicinano a Egghead con un esercito di bestie marine meccaniche e la richiesta di consegnare gli oggetti di valore, perché i fondi per la ricerca sono sempre pochi e a preoccuparsene è lei. Chi la ringrazia per un salvataggio scopre che non aveva nessuna intenzione di salvarlo.',
        en: 'She is Punk-02, the evil Vegapunk, and does nothing to hide it. She greets the ships that come near Egghead with an army of mechanical sea beasts and a demand for their valuables, because the research budget is always short and she is the one worrying about it. Anyone who thanks her for a rescue learns that she never meant to save them.',
      },
      status: [{ episode: 1091, value: 'alive' }],
      affiliation: satellite('Punk-02 Evil', {
        leaves: { episode: 1155, chapter: 1124 },
        opens: { episode: 1092, chapter: 1062 },
      }),
      origin: [
        {
          episode: 1091,
          chapter: 1062,
          place: 'egghead-island',
          value: EGGHEAD,
        },
      ],
      epithet: [{ episode: 1091, value: { it: 'Evil', en: 'Evil' } }],
    },
    // The four Seraphim point at the fruits themselves rather than at a
    // record of their own: what they carry is a copy grown from another
    // body, not a second fruit, and the summary of each of them already says
    // whose body it recalls. A record per copy would put four near-identical
    // drawings on the sheet and say nothing more. Each of the four points at
    // the fruit the archive files for the body it was copied from.
    's-snake': {
      relationships: eggheadRelationships['s-snake'],
      role: SERAPHIM_ROLE,
      log: {
        it: 'È uno dei serafini custoditi su Egghead: bambini con le ali nere e una fiamma sulla schiena, costruiti per prendere il posto della Flotta dei Sette; due di loro sono usciti senza un graffio dallo scontro su Amazon Lily. Su Amazon Lily questa ha tolto di mezzo una guerriera Kuja con uno schiaffo, a una mano sola, e le Kuja che l’hanno vista da vicino l’hanno trovata identica alla loro Imperatrice da bambina.',
        en: 'She is one of the Seraphim kept on Egghead: children with black wings and a flame at their backs, made to take the place of the Seven Warlords; two of them came out of the fight on Amazon Lily without a scratch. On Amazon Lily this one slapped a Kuja warrior aside with one hand, and the Kuja who saw her up close thought she looked just like their Empress as a child.',
      },
      status: [
        { episode: 1099, value: 'alive' },
        // Episode 1124 adapts chapter 1090, where the four Seraphim sit
        // trapped in seastone bubbles in the laboratory basement.
        { episode: 1124, chapter: 1090, value: 'captured' },
        // Episode 1155 adapts chapter 1125, where CP0 order the Seraphim
        // moved to their ship once they are recharged.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: [{ episode: 1099, chapter: 1069, ...SERAPHIM }],
      origin: SERAPHIM_ORIGIN,
      devilFruit: [{ episode: 1101, value: ['love-love-fruit'] }],
    },
    's-hawk': {
      relationships: eggheadRelationships['s-hawk'],
      role: SERAPHIM_ROLE,
      log: {
        it: 'Uno dei quattro serafini su Egghead, con la faccia da bambino su un corpo più alto di un uomo, ali nere e una fiamma che gli arde sulla schiena. Su Amazon Lily un solo colpo della sua spada ha respinto un Imperatore e tagliato via parte della montagna dell’isola. Non parla e non esita.',
        en: 'One of the four Seraphim on Egghead, with a child’s face on a body taller than a man, black wings and a flame burning at his back. On Amazon Lily a single stroke of his sword knocked an Emperor back and sliced away part of the island’s mountain. He does not speak and does not hesitate.',
      },
      status: [
        { episode: 1099, value: 'alive' },
        // Episode 1124 adapts chapter 1090, where the four Seraphim sit
        // trapped in seastone bubbles in the laboratory basement.
        { episode: 1124, chapter: 1090, value: 'captured' },
        // Episode 1155 adapts chapter 1125, where CP0 order the Seraphim
        // moved to their ship once they are recharged.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: [{ episode: 1099, chapter: 1069, ...SERAPHIM }],
      origin: SERAPHIM_ORIGIN,
      devilFruit: [{ episode: 1108, value: ['dice-dice-fruit'] }],
    },
    's-bear': {
      relationships: eggheadRelationships['s-bear'],
      role: SERAPHIM_ROLE,
      log: {
        it: 'Ha la faccia di un bambino e la stazza di un gigante. Il Cipher Pol lo riporta a Egghead su una nave del Governo Mondiale, e dal laboratorio rispondono che da lì S-Bear sa tornare a casa da solo e che gli agenti possono andarsene. Sotto i capelli bianchi e le orecchie d’orso c’è la faccia di un uomo che la ciurma ha già incontrato, tornato giovane.',
        en: 'It has a child’s face and a giant’s build. Cipher Pol carry it back to Egghead aboard a World Government ship, and the laboratory answers that S-Bear can find its own way home from there and the agents can turn back. Under the white hair and the bear ears, the face is the face of a man the crew has met before, made young again.',
      },
      status: [
        { episode: 1098, value: 'alive' },
        // Episode 1124 adapts chapter 1090, where the four Seraphim sit
        // trapped in seastone bubbles in the laboratory basement.
        { episode: 1124, chapter: 1090, value: 'captured' },
        // Episode 1155 adapts chapter 1125, where CP0 order the Seraphim
        // moved to their ship once they are recharged.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: [{ episode: 1098, chapter: 1068, ...SERAPHIM }],
      origin: SERAPHIM_ORIGIN,
      devilFruit: [{ episode: 1099, value: ['paw-paw-fruit'] }],
    },
    's-shark': {
      relationships: eggheadRelationships['s-shark'],
      role: SERAPHIM_ROLE,
      log: {
        it: 'Questo serafino è costruito sul modello di un uomo-pesce e combatte con il karate degli uomini-pesce. Si immerge nel terreno come si nuota in mare, e riemerge sotto chi ha davanti. Ha ali nere con il fuoco dietro e la faccia di un bambino, e si ferma solo quando glielo ordina Shaka.',
        en: 'This Seraphim is built on the pattern of a fish-man and fights with fish-man karate. It dives into the ground the way a man swims in the sea, and comes up underneath whoever it is fighting. It has black wings with fire behind them and a child’s face, and it stops only when Shaka orders it to.',
      },
      status: [
        { episode: 1095, value: 'alive' },
        // Episode 1124 adapts chapter 1090, where the four Seraphim sit
        // trapped in seastone bubbles in the laboratory basement.
        { episode: 1124, chapter: 1090, value: 'captured' },
        // Episode 1155 adapts chapter 1125, where CP0 order the Seraphim
        // moved to their ship once they are recharged.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: [
        // Met before the group is told, at 1096 (chapter 1066).
        {
          episode: 1095,
          chapter: 1065,
          factions: ['world-government'],
          value: {
            it: 'Serafino, arma del Governo Mondiale',
            en: 'Seraphim, World Government weapon',
          },
        },
        { episode: 1096, chapter: 1066, ...SERAPHIM },
      ],
      origin: SERAPHIM_ORIGIN,
      devilFruit: [{ episode: 1101, value: ['swim-swim-fruit'] }],
    },
    // Edison, Pythagoras and York are filed at 1095, where they are first
    // seen: at 1092 they are only shadows in the picture of the six that CP0
    // is shown.
    'edison': {
      relationships: eggheadRelationships.edison,
      role: {
        it: 'Satellite di Vegapunk, Punk-03',
        en: 'Vegapunk satellite, Punk-03',
      },
      log: {
        it: 'La terza delle sei parti di Vegapunk è quella incaricata di avere le idee. È un piccolo robot, non più alto di un bambino, e le idee gli vengono di continuo. Abbandona il test che dovrebbe seguire per andare a disegnare progetti, e fa mangiare York al posto suo per non doversi fermare.',
        en: 'The third of Vegapunk’s six parts is the one whose job is having ideas. He is a small robot, no taller than a child, and ideas come to him all the time. He walks out of the test he is meant to be watching to draw blueprints, and has York eat for him so he does not have to stop.',
      },
      // He flies through the Frontier Dome badly hurt at 1148 (ch. 1114) and
      // is last heard at 1149 (ch. 1115), telling Stussy to run. The anime
      // adds the crew grieving for him at 1153; the manga leaves him for dead
      // earlier, through York's count.
      status: [
        { episode: 1095, value: 'alive' },
        // Episode 1151 adapts chapter 1118, where York asks Punk Records how
        // many Vegapunks are still alive and is told two, Lilith and Atlas
        // (p. 5).
        { episode: 1151, chapter: 1118, value: 'presumed-dead' },
        // Episode 1155 adapts chapter 1125: York finds that Edison survived,
        // and he rebuilds a body for the three others.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: satellite('Punk-03 Thinker', {
        leaves: { episode: 1155, chapter: 1125 },
        opens: { episode: 1095, chapter: 1065 },
      }),
      origin: [
        {
          episode: 1095,
          chapter: 1065,
          place: 'egghead-island',
          value: EGGHEAD,
        },
      ],
      epithet: [{ episode: 1095, value: { it: 'Thinker', en: 'Thinker' } }],
    },
    'pythagoras': {
      relationships: eggheadRelationships.pythagoras,
      role: {
        it: 'Satellite di Vegapunk, Punk-04',
        en: 'Vegapunk satellite, Punk-04',
      },
      log: {
        it: 'La quarta parte di Vegapunk è quella che raccoglie il sapere: durante un test legge ad alta voce ogni cifra che vede e ne trae subito le conclusioni. Ha una testa rotonda con una chiave da carica in cima, gli occhi assonnati e braccia e gambe fatte di aste di metallo pieghevoli. Piuttosto che perdere un secondo di dati buoni rinuncia ad andare in bagno, e lascia che ci vada York al posto suo.',
        en: 'The fourth part of Vegapunk is the one that collects knowledge: during a test he reads out every figure he sees and draws conclusions from it on the spot. He has a round head with a wind-up key on top, sleepy-looking eyes, and arms and legs made of bendable metal rods. He would rather skip the bathroom than miss a second of good data, so he leaves that to York.',
      },
      status: [
        { episode: 1095, value: 'alive' },
        // Episode 1111 adapts chapter 1078, where S-Snake stamps on
        // Pythagoras's severed head and crushes it.
        { episode: 1111, chapter: 1078, value: 'presumed-dead' },
        // Episode 1155 adapts chapter 1125: on Punk Records, Edison rebuilds
        // his body from the destroyed satellites and Pythagoras speaks from it.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: satellite('Punk-04 Wisdom', {
        leaves: { episode: 1155, chapter: 1125 },
        opens: { episode: 1095, chapter: 1065 },
      }),
      origin: [
        {
          episode: 1095,
          chapter: 1065,
          place: 'egghead-island',
          value: EGGHEAD,
        },
      ],
      epithet: [{ episode: 1095, value: { it: 'Wisdom', en: 'Wisdom' } }],
    },
    'atlas': {
      relationships: eggheadRelationships.atlas,
      role: {
        it: 'Il Vegapunk che rappresenta la violenza',
        en: 'The Vegapunk that stands for violence',
      },
      log: {
        it: 'Atlas è il Vegapunk che rappresenta la violenza, e perde la pazienza in fretta. I suoi guanti a pressione di luce le permettono di toccare la luce come se fosse solida, così può colpire un ologramma con la stessa forza di una persona. Costruisce anche le macchine dell’isola, dal condizionatore che tiene calda un’isola invernale a una macchina da cucina che serve cinquecento piatti, e si lamenta che nel mondo manchino i tecnici e i soldi per produrle in serie.',
        en: 'Atlas is the Vegapunk that stands for violence, and she loses her temper fast. Her Light-Pressure Gloves let her touch light as if it were solid, so she can punch a hologram as hard as a person. She also builds the island’s machines, from the air conditioning that keeps a winter island warm to a cooking machine that serves five hundred dishes, and complains that the world lacks the technicians and the money to mass-produce them.',
      },
      status: [
        { episode: 1091, value: 'alive' },
        // Episode 1152 adapts chapter 1120, where Atlas holds off Nusjuro so
        // the Sunny can take off, loses an arm and explodes.
        { episode: 1152, chapter: 1120, value: 'presumed-dead' },
        // Episode 1155 adapts chapter 1125: on Punk Records, Edison rebuilds
        // his body from the destroyed satellites and Atlas speaks from it.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: satellite('Punk-05 Violence', {
        leaves: { episode: 1155, chapter: 1125 },
        opens: { episode: 1092, chapter: 1062 },
      }),
      origin: [
        {
          episode: 1091,
          chapter: 1062,
          place: 'egghead-island',
          value: EGGHEAD,
        },
      ],
      epithet: [{ episode: 1091, value: { it: 'Violence', en: 'Violence' } }],
    },
    'york': {
      relationships: eggheadRelationships.york,
      role: [
        {
          episode: 1095,
          chapter: 1065,
          value: {
            it: 'Satellite di Vegapunk, Punk-06',
            en: 'Vegapunk satellite, Punk-06',
          },
        },
        {
          episode: 1111,
          chapter: 1078,
          value: {
            it: 'Traditrice degli altri Vegapunk',
            en: 'Traitor to the other Vegapunks',
          },
        },
      ],
      log: {
        it: 'La sesta e ultima parte di Vegapunk è quella che vuole tutto: dorme quanto può e mangia per tutti. Quando Edison è troppo occupato per mangiare o Pythagoras per andare in bagno, ci pensa York al posto loro. Così mangia, va in bagno e dorme più volte al giorno.',
        en: 'The sixth and last part of Vegapunk is the one that wants everything: she sleeps as much as she can and eats for all of them. When Edison is too busy to eat or Pythagoras too busy to go to the bathroom, York does it for them. So she eats, goes to the bathroom and sleeps several times a day.',
      },
      status: [
        { episode: 1095, value: 'alive' },
        // Episode 1123 adapts chapter 1089, where York, chained up by the
        // Straw Hats, begs the Five Elders to rescue her.
        { episode: 1123, chapter: 1089, value: 'captured' },
        // Episode 1146 adapts chapter 1112, where York is free and with Mars;
        // the anime adds Mars flying in and breaking her shackles.
        { episode: 1146, chapter: 1112, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1095,
          chapter: 1065,
          value: {
            it: 'Satellite di Vegapunk, Punk-06 Greed',
            en: 'Vegapunk satellite, Punk-06 Greed',
          },
        },
        inTheSsg({
          it: 'satellite di Vegapunk, Punk-06 Greed',
          en: 'Vegapunk satellite, Punk-06 Greed',
        }),
        // Chapter 1078, episode 1111: she shoots Shaka and gives herself
        // away.
        {
          episode: 1111,
          chapter: 1078,
          factions: ['ssg'],
          value: {
            it: 'Special Science Group; traditrice degli altri Vegapunk',
            en: 'Special Science Group; traitor to the other Vegapunks',
          },
        },
        // Chapter 1089, episode 1123: chained up, she begs the Five Elders to
        // rescue her.
        {
          episode: 1123,
          chapter: 1089,
          factions: ['world-government', 'ssg'],
          value: {
            it: 'Governo Mondiale, in combutta con i Cinque Astri di Saggezza; Special Science Group; traditrice degli altri Vegapunk',
            en: 'World Government, in league with the Five Elders; Special Science Group; traitor to the other Vegapunks',
          },
        },
      ],
      origin: [
        {
          episode: 1095,
          chapter: 1065,
          place: 'egghead-island',
          value: EGGHEAD,
        },
      ],
      epithet: [{ episode: 1095, value: { it: 'Greed', en: 'Greed' } }],
    },
    // No `devilFruit` line: his form is named at 1144 (chapter 1110), a
    // gyuki, but nobody has named the fruit that gives it to him.
    'jaygarcia-saturn': {
      relationships: eggheadRelationships['jaygarcia-saturn'],
      chronicle: eggheadChronicles['jaygarcia-saturn'],
      role: [
        { episode: 1105, chapter: 1073, value: ELDER_ROLE },
        // Garling has his seat in chapter 1125 (p. 9-10), episode 1155, the
        // pair of Garling's own steps.
        {
          episode: 1155,
          chapter: 1125,
          value: { it: 'Ex Astro di Saggezza', en: 'Former Elder' },
        },
      ],
      log: {
        it: 'Finora i cinque che decidono per il mondo non si erano mai visti fuori da Mary Geoise. Questo naviga verso Egghead sulla nave dell’ammiraglio Kizaru, dove è l’ammiraglio in persona a servirgli il tè e i dolci vengono prima controllati per escludere il veleno. Ha una lunga barba bianca, una cicatrice sull’occhio sinistro, un piccolo cappello nero e un bastone. Dice di aver incontrato Vegapunk una volta sola, molto tempo fa, e che quello che è successo è un peccato.',
        en: 'Until now the five who decide for the world have never been seen outside Mary Geoise. This one sails toward Egghead on Admiral Kizaru’s ship, where the admiral brings him his tea himself and the cakes are checked for poison first. He has a long white beard, a scar across his left eye, a small black hat and a cane. He says he met Vegapunk once, a long time ago, and that what has happened is a shame.',
      },
      status: [
        { episode: 1105, value: 'alive' },
        // Episode 1155 adapts chapter 1125: Im kills him for his failure.
        { episode: 1155, chapter: 1125, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1105,
          chapter: 1073,
          factions: ['five-elders', 'world-nobles'],
          value: {
            it: 'Cinque Astri di Saggezza; Nobili Mondiali',
            en: 'Five Elders; World Nobles',
          },
        },
        {
          episode: 1120,
          chapter: 1086,
          ...elder('della Scienza e della Difesa', 'Science and Defence'),
        },
        // Dead there, so former in both groups whatever the tags say.
        {
          episode: 1155,
          chapter: 1125,
          factions: ['five-elders', 'world-nobles'],
          value: {
            it: 'Ex membro dei Cinque Astri di Saggezza; Nobili Mondiali',
            en: 'Former member of the Five Elders; World Nobles',
          },
        },
      ],
      origin: [
        {
          episode: 1105,
          chapter: 1073,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    // Filed at 1129, where she is first named, a slave like Ivankov. She
    // lives in Sorbet from 1130 but is not from there: Porco Kingdom comes
    // from her Vivre Card alone, so there is no origin line. The anime
    // caption at 1131 makes her a captain, not a commander.
    'ginny': {
      relationships: eggheadRelationships.ginny,
      role: [
        {
          episode: 1129,
          chapter: 1095,
          value: { it: 'Schiava a God Valley', en: 'Slave at God Valley' },
        },
        // Out of God Valley in chapter 1096, episode 1130.
        {
          episode: 1130,
          chapter: 1096,
          value: {
            it: 'Ex schiava dei Draghi Celesti',
            en: 'Former slave of the Celestial Dragons',
          },
        },
        // East Army captain in chapter 1097 (p. 13), the pair of her status.
        {
          episode: 1131,
          chapter: 1097,
          value: {
            it: 'Capitano dell’armata dell’Est dei rivoluzionari',
            en: 'East Army captain of the Revolutionary Army',
          },
        },
      ],
      log: {
        it: 'È una degli schiavi portati a God Valley per la gara di caccia dei Draghi Celesti. Quando gli altri schiavi trascinano indietro il bambino bucaniere che ha cercato di scappare, lei e un giovane Ivankov, che chiama fratellone, li fermano. Dicono agli schiavi che hanno tutti l’aria infelice e chiedono se vogliono morire o vivere. Se gli altri li seguono, dicono, hanno un piano magnifico.',
        en: 'She is one of the slaves brought to God Valley for the Celestial Dragons’ hunting competition. When the other slaves drag back the Buccaneer boy who tried to run, she and a young Ivankov, whom she calls her big bro, stop them. They tell the slaves they all look miserable and ask whether they want to die or to live. If the others follow them, they say, they have a great plan.',
      },
      status: [
        { episode: 1129, value: 'alive' },
        // Episode 1131 adapts chapter 1097, which ends with her taken by an
        // unknown enemy.
        { episode: 1131, chapter: 1097, value: 'captured' },
        // Episode 1132 adapts chapter 1098: Kuma finds her dead.
        { episode: 1132, chapter: 1098, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 1129,
          chapter: 1095,
          value: {
            it: 'Schiava dei Draghi Celesti',
            en: 'Slave of the Celestial Dragons',
          },
        },
        {
          episode: 1130,
          chapter: 1096,
          factions: ['sorbet-kingdom'],
          value: {
            it: 'Regno di Sorbet; un tempo schiava dei Draghi Celesti',
            en: 'Sorbet Kingdom; formerly a slave of the Celestial Dragons',
          },
        },
        {
          episode: 1131,
          chapter: 1097,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, capitano dell’Armata dell’Est',
            en: 'Revolutionary Army, East Army captain',
          },
        },
      ],
    },
    // No `devilFruit` line: his form is named at 1144 (chapter 1110), an
    // itsumade, but nobody has named the fruit that gives it to him.
    'marcus-mars': {
      relationships: eggheadRelationships['marcus-mars'],
      chronicle: eggheadChronicles['marcus-mars'],
      role: ELDER_ROLE,
      log: {
        it: 'Siede con gli altri quattro nella loro stanza del castello di Pangaea, a Mary Geoise, quando Im chiama per far provare la Fiamma Madre di Vegapunk sul Regno di Lulusia. È Mars a far notare che il popolo di Lulusia mostra segni di rivolta. Quando Sabo li ha attaccati per Cobra, si è trasformato con gli altri in un’enorme sagoma nel buio.',
        en: 'He sits with the other four in their room in Pangaea Castle, at Mary Geoise, when Im calls to have Vegapunk’s Mother Flame tried out on the Kingdom of Lulusia. Mars is the one who points out that the people of Lulusia have been showing signs of revolt. When Sabo attacked them over Cobra, he changed with the others into a huge shape in the dark.',
      },
      status: [{ episode: 1120, value: 'alive' }],
      affiliation: [
        {
          episode: 1120,
          chapter: 1086,
          ...elder('dell’Ambiente', 'Environment'),
        },
      ],
      origin: [
        {
          episode: 1120,
          chapter: 1086,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    // No `devilFruit` line: his form is named at 1144 (chapter 1110), a
    // fengxi, but nobody has named the fruit that gives it to him.
    'topman-warcury': {
      relationships: eggheadRelationships['topman-warcury'],
      chronicle: eggheadChronicles['topman-warcury'],
      role: ELDER_ROLE,
      log: {
        it: 'Siede con gli altri quattro nella loro stanza di Mary Geoise quando Im sceglie il Regno di Lulusia come luogo in cui provare la Fiamma Madre di Vegapunk, abitanti compresi. Il suo unico commento è che servirà da lezione per tutti. Porta il titolo di Dio Guerriero della Giustizia.',
        en: 'He sits with the other four in their room at Mary Geoise when Im chooses the Kingdom of Lulusia as the place to test Vegapunk’s Mother Flame, people and all. His only comment is that it will serve as a good lesson for everyone. He holds the title of Warrior God of Justice.',
      },
      status: [{ episode: 1120, value: 'alive' }],
      affiliation: [
        {
          episode: 1120,
          chapter: 1086,
          ...elder('della Giustizia', 'Justice'),
        },
      ],
      origin: [
        {
          episode: 1120,
          chapter: 1086,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    // No `devilFruit` line: his form is named at 1144 (chapter 1110), a
    // bakotsu, but nobody has named the fruit that gives it to him.
    'ethanbaron-v-nusjuro': {
      relationships: eggheadRelationships['ethanbaron-v-nusjuro'],
      chronicle: eggheadChronicles['ethanbaron-v-nusjuro'],
      role: ELDER_ROLE,
      log: {
        it: 'È l’unico dei cinque a non portare un completo, e tiene la spada in mano: quando gli altri hanno puntato le pistole su Cobra, lui l’ha sguainata. Quando Im ordina di provare la Fiamma Madre di Vegapunk sul Regno di Lulusia, lui pensa già al giorno in cui quel potere sarà a loro disposizione.',
        en: 'He is the only one of the five who wears no suit, and he keeps his sword in his hand: when the others drew pistols on Cobra, he drew it. When Im orders Vegapunk’s Mother Flame tried out on the Kingdom of Lulusia, he is already thinking of the day that power will be theirs to use.',
      },
      status: [{ episode: 1120, value: 'alive' }],
      affiliation: [
        { episode: 1120, chapter: 1086, ...elder('della Finanza', 'Finance') },
      ],
      origin: [
        {
          episode: 1120,
          chapter: 1086,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    // No `devilFruit` line: his form is named at 1144 (chapter 1110), a
    // sandworm, but nobody has named the fruit that gives it to him.
    'shepherd-ju-peter': {
      relationships: eggheadRelationships['shepherd-ju-peter'],
      chronicle: eggheadChronicles['shepherd-ju-peter'],
      role: ELDER_ROLE,
      log: {
        it: 'Siede con gli altri quattro nella loro stanza di Mary Geoise quando Im sceglie il Regno di Lulusia per provare la Fiamma Madre di Vegapunk. Ha il viso più giovane dei cinque e l’ultima parola: quando quel potere sarà loro, dice, la lunga battaglia finirà.',
        en: 'He sits with the other four in their room at Mary Geoise when Im picks the Kingdom of Lulusia to test Vegapunk’s Mother Flame on. He has the youngest face of the five, and the last word: once that power is theirs, he says, the long battle will come to an end.',
      },
      status: [{ episode: 1120, value: 'alive' }],
      affiliation: [
        {
          episode: 1120,
          chapter: 1086,
          ...elder('dell’Agricoltura', 'Agriculture'),
        },
      ],
      origin: [
        {
          episode: 1120,
          chapter: 1086,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    // North Blue comes from her Vivre Card alone, so there is no origin line.
    'hibari': {
      relationships: eggheadRelationships.hibari,
      chronicle: eggheadChronicles.hibari,
      role: { it: 'Capitano di fregata della Marina', en: 'Marine commander' },
      log: {
        it: 'Ha il grado di capitano di fregata al Quartier Generale della Marina e si trova alla base G-14 con Hermeppo. Porta le cuffie sulle orecchie e uno zaino con un orsetto appeso, e parla con un forte accento di provincia. Insieme a Hermeppo supplica il contrammiraglio che chiamano “Principe” di aiutarli a salvare Kobi, prigioniero sull’isola dei pirati.',
        en: 'She holds the rank of commander at Marine Headquarters and is at the G-14 naval branch with Helmeppo. She wears headphones over her ears and a backpack with a teddy bear hanging from it, and speaks with a strong regional accent. Together with Helmeppo she begs the rear admiral they call the Prince to help them rescue Koby, who is held on the Pirate Island.',
      },
      status: [{ episode: 1090, value: 'alive' }],
      affiliation: [
        // Chapter 1061 calls her a member of SWORD; episode 1090 does not, and
        // the anime waits for the landing on Hachinosu, episode 1114.
        {
          episode: 1090,
          chapter: 1061,
          source: 'episode',
          factions: ['marines'],
          value: {
            it: 'Marina, capitano di fregata',
            en: 'Marines, commander',
          },
        },
        {
          episode: 1090,
          chapter: 1061,
          source: 'chapter',
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, capitano di fregata, membro dello SWORD',
            en: 'Marines, commander, member of SWORD',
          },
        },
        {
          episode: 1114,
          chapter: 1080,
          source: 'episode',
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, capitano di fregata, membro dello SWORD',
            en: 'Marines, commander, member of SWORD',
          },
        },
      ],
    },
    // No `devilFruit` line: the Glorp-Glorp Fruit is named at 1114, but the
    // wiki gives its type as unknown, so no fruit record can be filed for it
    // yet. West Blue comes from his Vivre Card alone, so
    // there is no origin line.
    'prince-grus': {
      relationships: eggheadRelationships['prince-grus'],
      chronicle: eggheadChronicles['prince-grus'],
      role: { it: 'Contrammiraglio della Marina', en: 'Marine rear admiral' },
      log: {
        it: 'È un contrammiraglio del Quartier Generale della Marina che i più giovani chiamano “Principe”. Porta una pelliccia sopra la camicia aperta e un berretto della Marina con una visiera che sporge molto oltre il viso. Quando Hermeppo e Hibari gli chiedono di aiutarli a salvare Kobi, prigioniero sull’isola dei pirati, rifiuta: l’isola è il territorio di Barbanera, e senza Drake, che non si riesce a contattare, nessuno può muoversi.',
        en: 'A rear admiral at Marine Headquarters whom his juniors call the Prince. He wears a fur coat over an open shirt and a Marine cap whose bill sticks far out in front of his face. When Helmeppo and Hibari ask him to help rescue Koby, who is held on the Pirate Island, he refuses: the island is Blackbeard’s home ground, and without Drake, who cannot be reached, nobody is in a position to act.',
      },
      status: [{ episode: 1090, value: 'alive' }],
      affiliation: [
        // Chapter 1061 calls him a member of SWORD; episode 1090 does not, and
        // the anime waits for the landing on Hachinosu, episode 1114.
        {
          episode: 1090,
          chapter: 1061,
          source: 'episode',
          factions: ['marines'],
          value: { it: 'Marina, contrammiraglio', en: 'Marines, rear admiral' },
        },
        {
          episode: 1090,
          chapter: 1061,
          source: 'chapter',
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, contrammiraglio, membro dello SWORD',
            en: 'Marines, rear admiral, member of SWORD',
          },
        },
        {
          episode: 1114,
          chapter: 1080,
          source: 'episode',
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, contrammiraglio, membro dello SWORD',
            en: 'Marines, rear admiral, member of SWORD',
          },
        },
      ],
    },
    'doll': {
      relationships: eggheadRelationships.doll,
      chronicle: eggheadChronicles.doll,
      role: {
        it: 'Viceammiraglio, comandante della base G-14',
        en: 'Vice admiral, G-14 base commander',
      },
      log: {
        it: 'Comanda la base G-14 della Marina con il grado di viceammiraglio, dove Tashigi si prende cura dei bambini salvati a Punk Hazard. Ha i capelli neri corti, un collare borchiato e due cerchi alle orecchie. Hermeppo supplica perché qualcuno salvi Kobi, e lei chiede a Tashigi di fare qualcosa per farlo smettere.',
        en: 'She commands the G-14 naval branch with the rank of vice admiral, where Tashigi is caring for the children rescued from Punk Hazard. She has short black hair, a spiked choker and hoops at her ears. Helmeppo is pleading for Koby to be rescued, and she asks Tashigi to do something to quiet him.',
      },
      status: [{ episode: 1090, value: 'alive' }],
      affiliation: [
        {
          episode: 1090,
          chapter: 1061,
          factions: ['marines'],
          value: {
            it: 'Marina, viceammiraglio, comandante della base G-14',
            en: 'Marines, vice admiral, commander of Naval Branch G-14',
          },
        },
        {
          episode: 1142,
          chapter: 1108,
          factions: ['marines'],
          value: {
            it: 'Marina, viceammiraglio, comandante della base G-14; un tempo sotto Hagwor D. Sauro',
            en: 'Marines, vice admiral, commander of Naval Branch G-14; once under Jaguar D. Saul',
          },
        },
      ],
    },
    // Filed at 1113, not 1090: the wiki shows her at G-14 in 1090, and 1113 is
    // the first episode whose summary names her. North Blue comes from her Vivre
    // Card alone, so there is no origin line.
    'kujaku': {
      relationships: eggheadRelationships.kujaku,
      chronicle: eggheadChronicles.kujaku,
      role: { it: 'Contrammiraglio della Marina', en: 'Marine rear admiral' },
      log: {
        it: 'È contrammiraglio al Quartier Generale della Marina, fa parte dello SWORD ed è la nipote di Tsuru. Sbarca a Hachinosu con un vestito rosa e un cappello a campana, il cappotto della Marina sulle spalle e una frusta in mano. Tutto ciò che frusta le obbedisce, edifici compresi.',
        en: 'She is a rear admiral at Marine Headquarters, a member of SWORD and the granddaughter of Tsuru. She comes ashore on Hachinosu in a pink dress and a cloche hat, a Marine coat over her shoulders and a whip in her hand. Whatever she whips obeys her, buildings included.',
      },
      status: [{ episode: 1113, value: 'alive' }],
      affiliation: [
        {
          episode: 1113,
          chapter: 1080,
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, contrammiraglio, membro dello SWORD',
            en: 'Marines, rear admiral, member of SWORD',
          },
        },
      ],
      devilFruit: [{ episode: 1113, value: ['whip-whip-fruit'] }],
    },
    'ahiru': {
      relationships: eggheadRelationships.ahiru,
      chronicle: eggheadChronicles.ahiru,
      role: {
        it: 'Vicecomandante dell’armata dell’Est',
        en: 'East Army deputy commander',
      },
      log: {
        it: 'È la vicecomandante dell’armata dell’Est dell’Armata Rivoluzionaria, agli ordini di Belo Betty. Il braccio sinistro è una protesi meccanica, e sulla testa porta un paio di occhialoni. Sulla costa di Momoiro, con gli altri tre vicecomandanti, vede una nave avvicinarsi e punta il braccio verso di lei, pronta a sparare se è un nemico. Quando a bordo compare Sabo, è sollevata.',
        en: 'She is the deputy commander of the Revolutionary Army’s East Army, under Belo Betty. Her left arm is a mechanical prosthesis, and she wears a pair of goggles on her head. On the coast of Momoiro, with the other three deputy commanders, she sees a ship approaching and aims the arm at it, ready to shoot if it is an enemy. When Sabo appears on board, she is relieved.',
      },
      status: [{ episode: 1116, value: 'alive' }],
      affiliation: [
        {
          episode: 1116,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, vicecomandante dell’armata dell’Est',
            en: 'Revolutionary Army, East Army deputy commander',
          },
        },
      ],
    },
    'ushiano': {
      relationships: eggheadRelationships.ushiano,
      chronicle: eggheadChronicles.ushiano,
      role: {
        it: 'Vicecomandante dell’armata dell’Ovest',
        en: 'West Army deputy commander',
      },
      log: {
        it: 'È il vicecomandante dell’armata dell’Ovest dell’Armata Rivoluzionaria, agli ordini di Morley. È un visone bovino con il collo lunghissimo, il manto pezzato e un casco da aviatore. Parla a frasi spezzate. Sulla costa di Momoiro, con gli altri tre vicecomandanti, guarda arrivare una nave e si chiede se sia un nemico o Sabo. Quando vede che è Sabo, esulta.',
        en: 'He is the deputy commander of the Revolutionary Army’s West Army, under Morley. He is a cattle mink with a very long neck, a spotted coat and an aviator helmet. He speaks in broken sentences. On the coast of Momoiro, with the other three deputy commanders, he watches a ship come in and wonders whether it is an enemy or Sabo. When he sees it is Sabo, he cheers.',
      },
      status: [{ episode: 1116, value: 'alive' }],
      affiliation: [
        {
          episode: 1116,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, vicecomandante dell’armata dell’Ovest',
            en: 'Revolutionary Army, West Army deputy commander',
          },
        },
      ],
    },
    'jiron': {
      relationships: eggheadRelationships.jiron,
      chronicle: eggheadChronicles.jiron,
      role: {
        it: 'Vicecomandante dell’armata del Nord',
        en: 'North Army deputy commander',
      },
      log: {
        it: 'È il vicecomandante dell’armata del Nord dell’Armata Rivoluzionaria, agli ordini di Karasu. Ha i capelli rasati a strisce, una maschera a forma di occhialoni sugli occhi, le cuffie e un mantello di pelliccia sulle spalle. Sulla costa di Momoiro, con gli altri tre vicecomandanti, accetta la scommessa di Gambo sulla nave in arrivo e punta su Sabo. Vince, Gambo lo accusa di aver barato con un cannocchiale, e Jiron si mangia il cannocchiale.',
        en: 'He is the deputy commander of the Revolutionary Army’s North Army, under Karasu. He has shaved, striped hair, a goggle-shaped mask over his eyes, headphones and a fur cape over his shoulders. On the coast of Momoiro, with the other three deputy commanders, he takes Gambo’s bet on the incoming ship and bets on Sabo. He wins, Gambo accuses him of cheating with a telescope, and Jiron eats the telescope.',
      },
      status: [{ episode: 1116, value: 'alive' }],
      affiliation: [
        {
          episode: 1116,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, vicecomandante dell’armata del Nord',
            en: 'Revolutionary Army, North Army deputy commander',
          },
        },
      ],
    },
    'gambo': {
      relationships: eggheadRelationships.gambo,
      chronicle: eggheadChronicles.gambo,
      role: {
        it: 'Vicecomandante dell’armata del Sud',
        en: 'South Army deputy commander',
      },
      log: {
        it: 'È il vicecomandante dell’armata del Sud dell’Armata Rivoluzionaria, agli ordini di Lindbergh. È tondo come un uovo, con grandi baffi a mezzaluna, una salopette a quadri, il papillon e un cappello a forma di puntina. Sulla costa di Momoiro, con gli altri tre vicecomandanti, propone una scommessa sulla nave in arrivo: un nemico o Sabo. Jiron punta su Sabo e vince, ma Gambo non vuole pagare e lo accusa di aver barato con un cannocchiale.',
        en: 'He is the deputy commander of the Revolutionary Army’s South Army, under Lindbergh. He is as round as an egg, with a large crescent moustache, checked overalls, a bow tie and a hat shaped like a thumbtack. On the coast of Momoiro, with the other three deputy commanders, he proposes a bet on the incoming ship: an enemy or Sabo. Jiron bets on Sabo and wins, but Gambo refuses to pay and accuses him of cheating with a telescope.',
      },
      status: [{ episode: 1116, value: 'alive' }],
      affiliation: [
        {
          episode: 1116,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, vicecomandante dell’armata del Sud',
            en: 'Revolutionary Army, South Army deputy commander',
          },
        },
      ],
    },
    // Filed as the bare "Nefertari Lili": at 1118 (chapter 1084) she is
    // Queen Lili of the Nefertari family, and the D. in her name is
    // the reveal of 1119 (chapter 1085), so the full name is a dated
    // epithet here instead, as Onimaru's is on gyukimaru. Seen at 1118
    // only as a silhouette, which counts as on screen, as Hiyori's
    // silhouette at 910 does in wano.ts.
    'nefertari-lili': {
      relationships: eggheadRelationships['nefertari-lili'],
      chronicle: eggheadChronicles['nefertari-lili'],
      role: {
        it: 'Regina di Alabasta, ottocento anni fa',
        en: 'Queen of Alabasta, eight hundred years ago',
      },
      log: {
        it: 'Ottocento anni fa venti sovrani fondarono il Governo Mondiale, e le loro famiglie diventarono i Draghi Celesti. La regina di Alabasta era una dei venti, e l’unica a non seguire quella strada: ripartì per il suo paese. Secondo Cobra non ci arrivò mai, e nessuno dei documenti successivi al Secolo Vuoto che lui è riuscito a trovare la nomina.',
        en: 'Eight hundred years ago twenty monarchs founded the World Government, and their families became the Celestial Dragons. The queen of Alabasta was one of the twenty, and the only one who did not become one: she set off back to her own country. According to Cobra she never got there, and none of the records from after the Void Century that he has been able to find mentions her.',
      },
      status: [{ episode: 1118, value: 'missing' }],
      affiliation: [
        {
          episode: 1118,
          value: {
            it: 'Regno di Alabasta, regina; tra i venti sovrani fondatori del Governo Mondiale',
            en: 'Alabasta Kingdom, queen; one of the twenty founding monarchs of the World Government',
          },
        },
      ],
      origin: [{ episode: 1118, value: { it: 'Alabasta', en: 'Alabasta' } }],
      epithet: [
        {
          episode: 1119,
          chapter: 1085,
          value: { it: 'Nefertari D. Lili', en: 'Nefertari D. Lili' },
        },
      ],
    },
    // Nothing here says whose father he is: the anime does not say it by
    // the last episode filed, and the manga says it only from chapter 1137.
    // The Five Elders title is dated at 1155, the episode that gives it
    // (Figarland Garling page, Qref chap=1125 page=9-10 ep=1155).
    'figarland-garling': {
      relationships: eggheadRelationships['figarland-garling'],
      chronicle: eggheadChronicles['figarland-garling'],
      role: [
        {
          episode: 1120,
          chapter: 1086,
          value: {
            it: 'Comandante supremo dei Cavalieri divini',
            en: 'Supreme Commander of the Knights of God',
          },
        },
        // He joins the Elders in chapter 1125 (p. 9-10), episode 1155.
        {
          episode: 1155,
          chapter: 1125,
          value: {
            it: 'Uno dei Cinque Astri di Saggezza',
            en: 'One of the Five Elders',
          },
        },
      ],
      log: {
        it: 'A Mary Geoise Donquijote Myosgard viene giustiziato per aver difeso la famiglia reale del Regno di Ryugu. A eseguire la condanna è San Figarland Garling, comandante supremo dei Cavalieri divini: capelli tirati in punte rigide, occhiali rotondi rossi. Intanto i Draghi Celesti si lamentano perché il cibo sta finendo.',
        en: 'At Mary Geoise, Donquixote Mjosgard is executed for defending the royal family of the Ryugu Kingdom. The man who carries out the execution is Saint Figarland Garling, Supreme Commander of the Knights of God, his hair set in stiff spikes behind round red glasses. Meanwhile the Celestial Dragons complain that their food is running out.',
      },
      status: [{ episode: 1120, value: 'alive' }],
      affiliation: [
        {
          episode: 1120,
          chapter: 1086,
          factions: ['knights-of-god', 'world-nobles'],
          value: {
            it: 'Cavalieri divini, comandante supremo; Nobili Mondiali',
            en: 'Knights of God, Supreme Commander; World Nobles',
          },
        },
        // The wiki’s Garling page: "prior to this, he held the position of Supreme
        // Commander of the Knights of God".
        {
          episode: 1155,
          chapter: 1125,
          factions: ['five-elders', 'world-nobles'],
          value: {
            it: 'Cinque Astri di Saggezza, Dio Guerriero della Scienza e della Difesa; Nobili Mondiali; un tempo comandante supremo dei Cavalieri divini',
            en: 'Five Elders, Warrior God of Science and Defence; World Nobles; once Supreme Commander of the Knights of God',
          },
        },
        // Shamrock’s father. The family is named at 1167, and in chapter 1138.
        {
          episode: 1167,
          chapter: 1137,
          source: 'episode',
          factions: ['five-elders', 'world-nobles', 'figarland-family'],
          value: GARLING_OF_FIGARLAND,
        },
        {
          episode: 1168,
          chapter: 1138,
          source: 'chapter',
          factions: ['five-elders', 'world-nobles', 'figarland-family'],
          value: GARLING_OF_FIGARLAND,
        },
      ],
      origin: [
        {
          episode: 1120,
          chapter: 1086,
          place: 'mary-geoise',
          value: MARY_GEOISE,
        },
      ],
    },
    'bluegrass': {
      relationships: eggheadRelationships.bluegrass,
      chronicle: eggheadChronicles.bluegrass,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È una dei viceammiragli che combattono su Egghead con la flotta della Marina: una donna anziana e minuta, con le cuffie in testa e il cappotto sulle spalle. Tutto ciò che cavalca le obbedisce, e un Pacifista che il laboratorio ha rivoltato contro la Marina risponde ancora a lei finché gli sta in groppa, qualunque sia la gerarchia di comando. Lo usa per dare la caccia alla ragazza pirata che la Marina cerca.',
        en: 'She is one of the vice admirals on Egghead with the Marine fleet, a small old woman with headphones on her head and her coat over her shoulders. Whatever she rides obeys her: a Pacifista the laboratory has turned against the Marines still answers to her while she sits on its back, whatever the chain of command says. She uses it to go after the pirate girl the Marines are hunting.',
      },
      status: [{ episode: 1128, value: 'alive' }],
      affiliation: [
        {
          episode: 1128,
          factions: ['marines'],
          value: { it: 'Marina, viceammiraglio', en: 'Marines, vice admiral' },
        },
      ],
      // Pinned at 1094, where the manga names her and the fruit.
      devilFruit: [
        { episode: 1128, chapter: 1094, value: ['ride-ride-fruit'] },
      ],
    },
    // No `devilFruit` line: the otter form is on screen from 1128, but the
    // fruit (the Ott-Ott Fruit) is named only in SBS volume 110, never in an
    // episode.
    'pomsky': {
      relationships: eggheadRelationships.pomsky,
      chronicle: eggheadChronicles.pomsky,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È uno dei viceammiragli che sbarcano su Egghead, e il primo a trovare la ragazza pirata che la Marina cerca. Lei gli stende gli uomini con un colpo che fa credere loro di essere morti. Quando un cuoco della ciurma di Cappello di Paglia arriva a portarla via, Pomsky si trasforma per metà in lontra e cala sul cuoco e sulla ragazza una mazza con una conchiglia per testa.',
        en: 'He is one of the vice admirals who land on Egghead, and the first to find the pirate girl the Marines are hunting. She drops his men with a move that makes them believe they have died. When a Straw Hat cook comes to take her away, Pomsky changes into a half-otter shape and brings down on the two of them a maul with a seashell for a head.',
      },
      status: [{ episode: 1128, value: 'alive' }],
      affiliation: [{ episode: 1128, chapter: 1108, ...VICE_ADMIRAL }],
    },
    // Dies in the same flashback that names him, decades before the present,
    // so the fate a viewer holds at the threshold is already `deceased`, as
    // for Shimotsuki Ushimaru. The Clapp page
    // gives the origin, South Blue and the Sorbet Kingdom, from 1129 (Qref
    // debut chap=1095 ep=1129).
    'clapp': {
      relationships: eggheadRelationships.clapp,
      chronicle: eggheadChronicles.clapp,
      role: { it: 'Padre di Kuma', en: 'Kuma’s father' },
      log: {
        it: 'È un Bucaniere sposato con un’umana, e loro figlio Kuma nasce nel Regno di Sorbet. Il Governo Mondiale li cattura tutti e tre, e diventano schiavi dei Nobili Mondiali. Quando la moglie muore in prigionia, dice a Kuma di resistere e sopravvivere, perché un giorno Nika verrà a liberarlo.',
        en: 'He is a Buccaneer with a human wife, and their son Kuma is born in the Sorbet Kingdom. The World Government captures all three, and they become slaves of the World Nobles. After his wife dies in captivity, he tells Kuma to endure and survive, because one day Nika will come to set him free.',
      },
      status: [{ episode: 1129, value: 'deceased' }],
      affiliation: [
        {
          episode: 1129,
          chapter: 1095,
          factions: ['sorbet-kingdom'],
          value: {
            it: 'Bucanieri; dal Regno di Sorbet, schiavo dei Draghi Celesti',
            en: 'Buccaneers; from the Sorbet Kingdom, slave of the Celestial Dragons',
          },
        },
      ],
      origin: [
        {
          episode: 1129,
          value: {
            it: 'Regno di Sorbet, South Blue',
            en: 'Sorbet Kingdom, South Blue',
          },
        },
      ],
    },
    // `unknown` from 1133, where Kuma sinks his fleet. Bekori page: "It is
    // unknown whether Bekori survived".
    'bekori': {
      relationships: eggheadRelationships.bekori,
      chronicle: eggheadChronicles.bekori,
      role: [
        {
          episode: 1131,
          chapter: 1097,
          value: {
            it: 'Re del Regno di Sorbet',
            en: 'King of the Sorbet Kingdom',
          },
        },
        // Kuma drives him out in chapter 1099, the pair of his status.
        {
          episode: 1133,
          chapter: 1099,
          value: {
            it: 'Re deposto del Regno di Sorbet',
            en: 'Deposed king of the Sorbet Kingdom',
          },
        },
      ],
      log: {
        it: 'È il nuovo re di Sorbet, ed è un tiranno: chi non può pagare il tributo celeste finisce in prigione. Poi ridisegna il regno. Il Regno di Sorbet è ormai soltanto il nord dell’isola, così il tributo si riduce, e i suoi soldati sono liberi di rendere schiava la gente del sud.',
        en: 'He is the new king of Sorbet, and a tyrant: whoever cannot pay the Heavenly Tribute goes to prison. Then he redraws the kingdom. Only the north of the island is still the Sorbet Kingdom, which lowers the tribute, and his soldiers are free to enslave the people of the South.',
      },
      status: [
        { episode: 1131, value: 'alive' },
        // Episode 1133 adapts chapter 1099: Kuma sinks his fleet.
        { episode: 1133, chapter: 1099, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 1131,
          chapter: 1097,
          factions: ['sorbet-kingdom'],
          value: { it: 'Regno di Sorbet, re', en: 'Sorbet Kingdom, king' },
        },
        {
          episode: 1133,
          chapter: 1099,
          value: {
            it: 'Re deposto del Regno di Sorbet, in esilio',
            en: 'Deposed king of the Sorbet Kingdom, in exile',
          },
        },
      ],
      origin: [
        {
          episode: 1131,
          value: {
            it: 'Regno di Sorbet, South Blue',
            en: 'Sorbet Kingdom, South Blue',
          },
        },
      ],
    },
    // No origin line: the anime makes her the queen dowager of Sorbet
    // but never says where she was born.
    'conney': {
      relationships: eggheadRelationships.conney,
      chronicle: eggheadChronicles.conney,
      role: {
        it: 'Regina madre del Regno di Sorbet',
        en: 'Queen dowager of Sorbet',
      },
      log: {
        it: 'È la madre di Bulldog e la regina madre di Sorbet. Quando Bekori si muove per riprendersi il trono, re Kuma affida Bonney a lei e a Bulldog e va a difendere il paese.',
        en: 'She is Bulldog’s mother and the queen dowager of Sorbet. When Bekori moves to take the throne back, King Kuma leaves Bonney in her care and in Bulldog’s, and goes to defend the country.',
      },
      status: [{ episode: 1133, value: 'alive' }],
      affiliation: [
        {
          episode: 1133,
          chapter: 1099,
          factions: ['sorbet-kingdom'],
          value: {
            it: 'Regno di Sorbet, regina madre',
            en: 'Sorbet Kingdom, queen dowager',
          },
        },
      ],
    },
    'bulldog': {
      relationships: eggheadRelationships.bulldog,
      chronicle: eggheadChronicles.bulldog,
      role: { it: 'Re del Regno di Sorbet', en: 'King of Sorbet' },
      log: {
        it: 'Ha regnato a Sorbet prima di Bekori. Ora che Kuma ha rovesciato Bekori ed è diventato re, Bulldog lo aiuta a svolgere il suo compito. Quando Bekori si muove per riprendersi il trono, con il Governo Mondiale dalla sua, Kuma affida Bonney a Bulldog e a Conney e va a difendere il paese. Diventato un ricercato, Kuma se ne va, e Bulldog torna re.',
        en: 'He reigned in Sorbet before Bekori. Now that Kuma has overthrown Bekori and become king, Bulldog helps him do the job. When Bekori moves to take the throne back with the World Government behind him, Kuma entrusts Bonney to Bulldog and Conney and goes to defend the country. A fugitive after that, Kuma leaves, and Bulldog is king again.',
      },
      status: [{ episode: 1133, value: 'alive' }],
      affiliation: [
        // He helps King Kuma govern, and takes the throne back in the same chapter,
        // when Kuma becomes a fugitive.
        {
          episode: 1133,
          chapter: 1099,
          factions: ['sorbet-kingdom'],
          value: { it: 'Regno di Sorbet, re', en: 'Sorbet Kingdom, king' },
        },
      ],
      origin: [
        {
          episode: 1133,
          value: {
            it: 'Regno di Sorbet, South Blue',
            en: 'Sorbet Kingdom, South Blue',
          },
        },
      ],
    },
    // Never Kalifa's sister: that is SBS 109 alone. The Alpha page
    // already gives her as Cipher Pol at 1134, but the affiliation waits for
    // 1135, where the story says what she and her people are; later is safe.
    'alpha': {
      relationships: eggheadRelationships.alpha,
      chronicle: eggheadChronicles.alpha,
      role: [
        {
          episode: 1134,
          chapter: 1100,
          value: { it: 'Infermiera di Bonney', en: 'Bonney’s nurse' },
        },
        // Conney learns she is a government agent in chapter 1101, episode
        // 1135.
        {
          episode: 1135,
          chapter: 1101,
          value: {
            it: 'Agente del Governo Mondiale',
            en: 'World Government agent',
          },
        },
      ],
      log: {
        it: 'Arriva alla chiesa di Sorbet quando Bonney torna dal laboratorio di Vegapunk, per badare a lei finché non sarà guarita. La bambina è l’ostaggio del Governo Mondiale: Kuma ne ha accettato le condizioni, e se verrà meno ai patti lei diventerà una schiava.',
        en: 'She comes to the church in Sorbet when Bonney returns from Vegapunk’s laboratory, to look after her for the rest of her recovery. The girl is the World Government’s hostage: Kuma has accepted its terms, and if he breaks the deal she will be made a slave.',
      },
      status: [{ episode: 1134, value: 'alive' }],
      affiliation: [
        {
          episode: 1134,
          chapter: 1100,
          value: { it: 'Infermiera di Bonney', en: 'Bonney’s nurse' },
        },
        {
          episode: 1135,
          chapter: 1101,
          factions: ['cp8'],
          value: {
            it: 'Cipher Pol 8, agente del Governo Mondiale',
            en: 'Cipher Pol 8, World Government agent',
          },
        },
      ],
    },
    'red-king': {
      relationships: eggheadRelationships['red-king'],
      chronicle: eggheadChronicles['red-king'],
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È uno dei viceammiragli della flotta che assedia Egghead: un omone calvo con una pila di menti su un collo lungo e un solo guanto enorme, con cui manda a terra le bestie marine meccaniche del laboratorio in una sbuffata di vapore. Quando i Pacifista si rivoltano contro la flotta, fa sparare le navi da guerra su di loro, anche se sono armi della Marina.',
        en: 'He is one of the vice admirals of the fleet besieging Egghead, a bald giant of a man with a stack of chins on a long neck and one enormous gauntlet, which he drives into the laboratory’s Sea Beast Weapons in a burst of steam. When the Pacifistas turn on the fleet, he has the warships fire on them, although they are the Marines’ own weapons.',
      },
      status: [{ episode: 1141, value: 'alive' }],
      affiliation: [{ episode: 1141, chapter: 1107, ...VICE_ADMIRAL }],
    },
    // No `devilFruit` line: the Dog-Dog Fruit, Model: Hound is named only in
    // SBS volume 110, and no episode up to the end of Egghead says it or
    // shows him transform.
    'hound': {
      chronicle: eggheadChronicles.hound,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È uno dei viceammiragli della flotta che assedia Egghead: alto, la mascella squadrata, un completo gessato, i guanti neri e un paio di occhiali che finiscono a punta. Quando i Pacifista si rivoltano contro le navi, è lui a chiedere se il Buster Call si possa ancora annullare. Un collega non vuole sentirne parlare, e l’ordine che parte è un altro: uccidere la ragazza che comanda i Pacifista.',
        en: 'He is one of the vice admirals of the fleet besieging Egghead: tall and square-jawed, in a pinstriped suit, black gloves and a pair of glasses that end in points. When the Pacifistas turn on the ships, he is the one who asks whether the Buster Call could still be called off. A colleague will not hear of it, and the order that goes out is a different one: kill the girl who commands the Pacifistas.',
      },
      status: [{ episode: 1142, value: 'alive' }],
      affiliation: [{ episode: 1142, chapter: 1108, ...VICE_ADMIRAL }],
    },
    'guillotine': {
      relationships: eggheadRelationships.guillotine,
      chronicle: eggheadChronicles.guillotine,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È uno dei viceammiragli della flotta che assedia Egghead: alto, occhiali da sole, una barba arancione che gli arriva alla pancia e una lama a mezzaluna posata sulla testa come un ornamento. Quando i Pacifista si rivoltano contro le navi e un collega chiede se il Buster Call si possa annullare, Guillotine dice di no: è stato lo scienziato del laboratorio a lasciare a una pirata il controllo di quelle armi della Marina.',
        en: 'He is one of the vice admirals of the fleet besieging Egghead: tall, in sunglasses, with an orange beard down to his stomach and a crescent-shaped blade sitting on his head like an ornament. When the Pacifistas turn on the ships and a colleague asks whether the Buster Call could be called off, he says no: the laboratory’s own scientist let a pirate take control of those Marine weapons.',
      },
      status: [{ episode: 1142, value: 'alive' }],
      affiliation: [{ episode: 1142, chapter: 1108, ...VICE_ADMIRAL }],
    },
    // Status opens as `unknown`: episode 1142 ends with him smashed into the
    // ground and his line dead, and only 1155 shows him back on his feet.
    'tosa': {
      relationships: eggheadRelationships.tosa,
      chronicle: eggheadChronicles.tosa,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È uno dei viceammiragli della flotta che assedia Egghead: un uomo massiccio con una barba nera e tonda, braccia pelose e un berretto con la scritta MARINES. Quando arriva l’ordine di uccidere la ragazza che comanda i Pacifista, le va dietro di persona. Le sue dita sono dure abbastanza da forare una corazza, e le chiude sulla preda come una mascella, con una tecnica che porta il suo nome.',
        en: 'He is one of the vice admirals of the fleet besieging Egghead, a heavy man with a round black beard, hairy arms and a cap that reads MARINES. When the order comes to kill the girl who commands the Pacifistas, he goes after her himself. His fingers are hard enough to pierce armour, and he closes them on his prey like a jaw, with a move that carries his own name.',
      },
      status: [
        { episode: 1142, value: 'unknown' },
        // Episode 1155 adapts chapter 1125: he is at the vice admirals'
        // meeting with Saturn.
        { episode: 1155, chapter: 1125, value: 'alive' },
      ],
      affiliation: [{ episode: 1142, chapter: 1108, ...VICE_ADMIRAL }],
    },
    // No `devilFruit` line: the cannon is on screen from 1129, but the fruit
    // (the Barrel-Barrel Fruit) is named only in SBS volume 110.
    'urban': {
      relationships: eggheadRelationships.urban,
      chronicle: eggheadChronicles.urban,
      role: { it: 'Viceammiraglio della Marina', en: 'Marine vice admiral' },
      log: {
        it: 'È uno dei viceammiragli della flotta che assedia Egghead: alto, pallido, con le zanne in bocca e i capelli rossi che gli arrivano ai piedi. Quando Saturn tiene sollevata la ragazza pirata perché i marine le sparino, la cima del suo cilindro diventa la bocca di un cannone puntata su di lei. Tiene d’occhio anche i compagni: si accorge quando il contatto con uno di loro si interrompe.',
        en: 'He is one of the vice admirals of the fleet besieging Egghead, tall and pale, with fangs in his mouth and red hair that reaches his feet. When Saturn holds the pirate girl up for the Marines to shoot, the top of his hat turns into the mouth of a cannon aimed at her. He keeps track of his comrades too: he notices when contact with one of them is lost.',
      },
      status: [{ episode: 1142, value: 'alive' }],
      affiliation: [{ episode: 1142, chapter: 1108, ...VICE_ADMIRAL }],
    },
    // No devil fruit: at 1148 the wiki gives him a body like rubber, as
    // Nika's (Joy_Boy, Qref chap=1114 page=14-15 ep=1148); which fruit he
    // ate is not told there.
    'joy-boy': {
      relationships: eggheadRelationships['joy-boy'],
      chronicle: eggheadChronicles['joy-boy'],
      role: { it: 'Il primo pirata', en: 'The first pirate' },
      log: {
        it: 'Per molto tempo è stato solo un nome: l’uomo che lasciò una lettera di scuse su un Poneglifo dell’Isola degli Uomini-Pesce, e il cui tesoro, sull’ultima isola, fece ridere fino alle lacrime la ciurma del Re dei Pirati. Poi il messaggio di Vegapunk racconta al mondo chi era: nato novecento anni fa in un regno molto più avanzato del suo tempo, combatteva con un corpo elastico come Nika, il Dio del Sole, ed è stato il primo uomo a essere chiamato pirata. La sua parte era così forte che venti regni si allearono contro di lei.',
        en: 'For a long time he was only a name: the man who left an apology on a Poneglyph at Fish-Man Island, and whose treasure on the last island made the King of the Pirates’ crew laugh until they cried. Then Vegapunk’s broadcast tells the world who he was: born nine hundred years ago in a kingdom far ahead of its time, he fought with an elastic body like Nika, the Sun God, and was the first man ever called a pirate. His side was so strong that twenty kingdoms joined forces against it.',
      },
      status: [{ episode: 1148, value: 'deceased' }],
      affiliation: [{ episode: 1148, value: { it: 'Pirata', en: 'Pirate' } }],
    },
    // No status: the robot powers down at 1153, and "deceased" would say
    // more than the show does about a machine. No origin: at 1098
    // nobody knows where the iron giant came from (Emet page, Qref c1067
    // ep=1098). The waking in the log and the
    // summary, through the fire and saying sorry to Joy Boy, is 1145 (ch 1111).
    'emet': {
      relationships: eggheadRelationships.emet,
      chronicle: eggheadChronicles.emet,
      role: { it: 'Robot antico', en: 'Ancient robot' },
      log: {
        it: 'Vegapunk lo tiene nascosto su Egghead: un robot enorme, che duecento anni fa scalò la Linea Rossa e attaccò Mary Geoise, poi rimase senza energia prima di fare danni. Il Governo Mondiale ne ordinò la distruzione, ma alcuni scienziati lo conservarono, e nemmeno Vegapunk è riuscito a copiarne la fonte di energia. Quando si risveglia attraversa le fiamme chiedendo scusa a Joy Boy, e protegge il lumacofono che trasmette il messaggio di Vegapunk.',
        en: 'Vegapunk keeps it hidden on Egghead: an enormous robot, which two hundred years ago climbed the Red Line and attacked Mary Geoise, then ran out of power before doing any damage. The World Government ordered it destroyed, but scientists kept it, and not even Vegapunk has managed to copy its power source. When it wakes it walks through the flames apologising to Joy Boy, and it guards the transponder snail that sends out Vegapunk’s broadcast.',
      },
      status: [
        { episode: 1151, value: 'alive' },
        // Episode 1153 adapts chapter 1122, where Emet unties Joy Boy's knot
        // of Haki to save Luffy and then powers down on Egghead.
        { episode: 1153, chapter: 1122, value: 'unknown' },
      ],
      affiliation: [
        {
          episode: 1151,
          value: {
            it: 'Custodito da Vegapunk su Egghead',
            en: 'In Vegapunk’s keeping on Egghead',
          },
        },
      ],
      epithet: [
        { episode: 1151, value: { it: 'Gigante di Ferro', en: 'Iron Giant' } },
      ],
    },
  },
}
