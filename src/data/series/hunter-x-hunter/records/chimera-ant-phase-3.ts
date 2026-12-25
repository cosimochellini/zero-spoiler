import type { Relationship } from '~/data/types'

import { chimeraAntPhase3Chronicles } from './chimera-ant-phase-3.chronicle'
import { chimeraAntPhase4Chronicles } from './chimera-ant-phase-4.chronicle'
import { chimeraAntPhase5Chronicles } from './chimera-ant-phase-5.chronicle'
import type { HunterSaga } from './saga'

const CHIMERA_ANTS = { it: 'Formichimere', en: 'Chimera Ants' }

/** Ants who answer to the King once the Queen is dead. */
const KINGS_SERVICE = {
  it: 'Formichimere, al servizio del re',
  en: 'Chimera Ants, in the King’s service',
}

/** The relationship rows more than one entry repeats. */
const rows = {
  ikalgoFlutter: {
    character: 'flutter',
    type: { it: 'Compagno', en: 'Comrade' },
    summary: {
      it: 'Gli passa per telepatia le coordinate di Killua, perché possa colpirlo da lontano.',
      en: 'Passes him Killua’s coordinates by telepathy, so he can hit him from afar.',
    },
  },
  meleoronGon: {
    character: 'gon-freecss',
    type: { it: 'Partner', en: 'Partner' },
    summary: {
      it: 'Lo segue senza farsi vedere, poi gli si presenta e lo chiama partner.',
      en: 'Follows him unseen, then introduces himself and calls him a partner.',
    },
  },
  // He sets out his plan and Gon agrees, chapter 242 / episode 102.
  meleoronGonPlan: {
    character: 'gon-freecss',
    type: { it: 'Partner', en: 'Partner' },
    summary: {
      it: 'Gli chiede di fare squadra contro il re e gli spiega il suo piano. Gon accetta.',
      en: 'Asks him to team up against the King and explains his plan. Gon agrees.',
    },
  },
}

/** Flutter's relationship rows, which each medium's snapshots share. */
const flutterRows = {
  hagya: {
    character: 'hagya',
    type: { it: 'Comandante di divisione', en: 'Squadron Leader' },
    summary: {
      it: 'Serve nella sua divisione: sorveglia la zona con le sue libellule e gli riferisce ciò che vede.',
      en: 'Serves in his squad, watching the area through his dragonflies and reporting what he sees.',
    },
  },
  ikalgo: {
    character: 'ikalgo',
    type: { it: 'Compagno', en: 'Comrade' },
    summary: {
      it: 'Gli passa le coordinate di Killua perché possa colpirlo da lontano.',
      en: 'Gives him Killua’s coordinates so he can hit him from afar.',
    },
  },
}

const IKALGO_KILLUA_FRIEND: Relationship = {
  character: 'killua',
  type: { it: 'Amico', en: 'Friend' },
  summary: {
    it: 'Gli ha salvato la vita e lo veglia in una clinica segreta. Killua lo invita a conoscere gli altri Hunter.',
    en: 'Saved his life and watches over him in a secret clinic. Killua invites him to meet the other Hunters.',
  },
}

const IKALGO_BLOSTER: Relationship = {
  character: 'bloster',
  type: { it: 'Avversario che risparmia', en: 'Opponent he spares' },
  summary: {
    it: 'Lo affronta nel sotterraneo e decide di non sparargli quando il gas lo fa addormentare.',
    en: 'Fights him in the basement and decides against shooting him after the gas puts him to sleep.',
  },
}

/**
 * The third phase's new records, chapters 223–260 and episodes 95–109.
 * Each opens at the first scene that says its name in each medium: an
 * introduction, the name in speech or a printed thought, a caption, or an
 * episode's title card. Narration alone opens nothing, so a medium that
 * only narrates a name waits, and the record is the other medium's alone.
 */
export const CHIMERA_ANT_PHASE_3: Pick<HunterSaga, 'dossiers' | 'entries'> = {
  entries: [
    {
      id: 'meleoron',
      kind: 'character',
      // Episode 98's summary names him as he watches Gon from hiding;
      // the manga names him only when he shows himself, chapter 241
      // (episode 100). Too far out of step to anchor the chapter table.
      revealedAtEpisode: 98,
      revealedAtChapter: 241,
      unanchored: true,
      name: { it: 'Meleolon', en: 'Meleoron' },
      summary: {
        it: 'Una formichimera dall’aspetto di camaleonte, capace di nascondere la propria presenza.',
        en: 'A chameleon-like Chimera Ant who can hide his presence.',
      },
      visual: { art: 'meleoron', tint: 'teal' },
    },
    {
      id: 'bihorn',
      kind: 'character',
      revealedAtEpisode: 97,
      revealedAtChapter: 227,
      source: 'chapter',
      name: { it: 'Bihorn', en: 'Bihorn' },
      summary: {
        it: 'Un comandante di divisione delle formichimere.',
        en: 'A Squadron Leader of the Chimera Ants.',
      },
      visual: { art: 'bihorn', tint: 'ocher' },
    },
    {
      id: 'flutter',
      kind: 'character',
      revealedAtEpisode: 100,
      revealedAtChapter: 235,
      name: { it: 'Flatta', en: 'Flutter' },
      summary: { it: 'Formichimera.', en: 'Chimera Ant.' },
      visual: { art: 'flutter', tint: 'ocher' },
    },
    {
      id: 'pell',
      kind: 'character',
      revealedAtEpisode: 96,
      revealedAtChapter: 226,
      source: 'episode',
      name: { it: 'Pell', en: 'Pell' },
      summary: {
        it: 'Una formichimera che Shalnark uccide nella Città delle Stelle Cadenti.',
        en: 'A Chimera Ant whom Shalnark kills in Meteor City.',
      },
      visual: { art: 'pell', tint: 'azure' },
    },
    {
      id: 'komugi',
      kind: 'character',
      // Episode 103 is chapter 244's scene; the manga names her only at
      // 257. Too far out of step to anchor the chapter table.
      unanchored: true,
      revealedAtEpisode: 103,
      revealedAtChapter: 257,
      name: { it: 'Komugi', en: 'Komugi' },
      summary: { it: 'Campionessa di gungi.', en: 'Gungi champion.' },
      visual: { art: 'komugi', tint: 'ocher' },
    },
    // Named in chapter 238; the anime only narrates the name, so episode
    // 101 only orders him.
    {
      id: 'remora',
      kind: 'character',
      revealedAtEpisode: 101,
      revealedAtChapter: 238,
      source: 'chapter',
      name: { it: 'Remora', en: 'Remora' },
      summary: { it: 'Formichimera.', en: 'Chimera Ant.' },
      visual: { art: 'remora', tint: 'ocher' },
    },
    {
      id: 'tsukuma',
      kind: 'character',
      revealedAtEpisode: 96,
      revealedAtChapter: 224,
      source: 'chapter',
      name: { it: 'Tsukuma', en: 'Tsukuma' },
      summary: { it: 'Agente di polizia.', en: 'Police officer.' },
      visual: { art: 'tsukuma', tint: 'ocher' },
    },
    // Killua puzzles over the squid word in his name, chapter 238; the
    // title card of episode 101 names him.
    {
      id: 'ikalgo',
      kind: 'character',
      revealedAtEpisode: 101,
      revealedAtChapter: 238,
      name: { it: 'Calamaro', en: 'Ikalgo' },
      summary: {
        it: 'Un capitano delle formichimere dall’aspetto di polpo, che spara pulci con il suo fucile.',
        en: 'An octopus-like Chimera Ant captain who shoots fleas from his rifle.',
      },
      visual: { art: 'ikalgo', tint: 'flamingo' },
    },
    // Leol plans to have the two of them chase off the Hunters' foot
    // soldiers, chapter 246 / episode 104.
    {
      id: 'welfin',
      kind: 'character',
      revealedAtEpisode: 104,
      revealedAtChapter: 246,
      name: { it: 'Welfang', en: 'Welfin' },
      summary: {
        it: 'Una formichimera dall’aspetto di lupo al servizio del re.',
        en: 'A wolf-like Chimera Ant in the King’s service.',
      },
      visual: { art: 'welfin', tint: 'ice' },
    },
    {
      id: 'bloster',
      kind: 'character',
      revealedAtEpisode: 104,
      revealedAtChapter: 246,
      name: { it: 'Bloburda', en: 'Bloster' },
      summary: {
        it: 'Una formichimera dall’aspetto di aragosta al servizio del re.',
        en: 'A lobster-like Chimera Ant in the King’s service.',
      },
      visual: { art: 'bloster', tint: 'blue' },
    },
    // A caption names the director in chapter 250. The anime names him
    // in the news report at episode 135. Episode 105 is narration.
    {
      id: 'bizeff',
      kind: 'character',
      revealedAtEpisode: 135,
      revealedAtChapter: 250,
      unanchored: true,
      name: { it: 'Bizeff', en: 'Bizeff' },
      summary: {
        it: 'Il direttore che governa il Golt Orientale per conto del re, uno dei pochi umani rimasti nel palazzo.',
        en: 'The director who runs East Gorteau for the King, one of the few humans left in the palace.',
      },
      visual: { art: 'bizeff', tint: 'sand' },
    },
  ],
  dossiers: {
    meleoron: {
      // Perfect Plan, chapter 242, and God's Accomplice, chapter 243, both
      // in episode 102 (#2146).
      nen: [{ episode: 102, chapter: 242, value: 'unknown' }],
      ability: [
        {
          episode: 102,
          chapter: 242,
          value: ['perfect-plan'],
          source: 'chapter',
        },
        {
          episode: 102,
          chapter: 243,
          value: ['perfect-plan', 'gods-accomplice'],
        },
      ],
      chronicle: [
        ...chimeraAntPhase3Chronicles.meleoron,
        ...chimeraAntPhase4Chronicles.meleoron,

        ...chimeraAntPhase5Chronicles.meleoron,
      ],
      relationships: [
        // He shows himself to Gon, chapter 241 / episode 100.
        { episode: 100, chapter: 241, value: [rows.meleoronGon] },
        // Peggy's record is the manga's alone, so the anime has its own
        // snapshot of the same scene without him.
        {
          episode: 102,
          chapter: 242,
          source: 'episode',
          value: [rows.meleoronGonPlan],
        },
        {
          episode: 102,
          chapter: 242,
          source: 'chapter',
          value: [
            rows.meleoronGonPlan,
            {
              character: 'peggy',
              type: { it: 'Padre adottivo', en: 'Foster father' },
              summary: {
                it: 'Nella sua vita da umano Pegyi lo aveva cresciuto. Vuole vendicarne la morte per mano del re.',
                en: 'In his human life Peggy raised him. He wants to avenge Peggy’s death at the King’s hands.',
              },
            },
          ],
        },
      ],
      role: [
        {
          episode: 98,
          chapter: 241,
          value: { it: 'Formichimera', en: 'Chimera Ant' },
        },
        // He tells Gon he led a squad under the Queen, chapter 241 /
        // episode 100.
        {
          episode: 100,
          chapter: 241,
          value: {
            it: 'Ex comandante di divisione',
            en: 'Former Squadron Leader',
          },
        },
      ],
      log: {
        it: 'Osserva Gon di nascosto, senza farsi notare, mentre altre formichimere lo attaccano.',
        en: 'Watches Gon from hiding, unnoticed, while other Chimera Ants attack him.',
      },
      affiliation: [
        {
          episode: 98,
          chapter: 241,
          factions: ['chimera-ants'],
          value: CHIMERA_ANTS,
        },
        // He tells Gon he means to kill the King, and they shake hands as
        // partners.
        {
          episode: 102,
          chapter: 242,
          value: {
            it: 'Alleato di Gon contro il re',
            en: 'Gon’s ally against the King',
          },
        },
      ],
      status: [
        { episode: 98, chapter: 241, value: 'alive' },
        { episode: 132, chapter: 308, value: 'captured' },
        { episode: 136, chapter: 316, value: 'alive' },
      ],
    },
    bihorn: {
      chronicle: chimeraAntPhase3Chronicles.bihorn,
      // Pike calls him the strongest of the Squadron Leaders, chapter 227:
      // the ranks page seats him from here (#1447).
      role: { it: 'Comandante di divisione', en: 'Squadron Leader' },
      log: {
        it: 'Pike lo cita durante uno scontro: nemmeno lui, il più forte dei comandanti di divisione, saprebbe spezzare la tela di Pike.',
        en: 'Pike mentions him during a fight: not even he, the strongest of the Squadron Leaders, could break Pike’s web.',
      },
      affiliation: [
        {
          episode: 97,
          chapter: 227,
          factions: ['chimera-ants'],
          value: CHIMERA_ANTS,
        },
      ],
      status: [{ episode: 97, chapter: 227, value: 'alive' }],
    },
    flutter: {
      // Satellite Dragonflies and Super Eye guide Ikalgo's shots, chapter
      // 237 and episode 100 (#2146).
      nen: [{ episode: 100, chapter: 237, value: 'unknown' }],
      ability: [
        {
          episode: 100,
          chapter: 237,
          value: ['satellite-dragonflies', 'super-eye'],
        },
      ],
      chronicle: chimeraAntPhase3Chronicles.flutter,
      // He spies for Hagya's squad from chapter 235 / episode 100 and
      // guides Ikalgo's shots in chapter 238 / episode 101, but the anime
      // opens Hagya only at 106 (chapter 252's scene): each medium keeps
      // its own snapshots, so no entry vouches for a false pair. The card
      // tells of his dragonflies, first shown in chapter 237 (#2157).
      relationships: [
        {
          episode: 100,
          chapter: 237,
          source: 'chapter',
          value: [flutterRows.hagya],
        },
        {
          episode: 101,
          chapter: 238,
          source: 'chapter',
          value: [flutterRows.hagya, flutterRows.ikalgo],
        },
        {
          episode: 101,
          chapter: 238,
          source: 'episode',
          value: [flutterRows.ikalgo],
        },
        {
          episode: 106,
          chapter: 252,
          source: 'episode',
          value: [flutterRows.hagya, flutterRows.ikalgo],
        },
      ],
      role: { it: 'Formichimera', en: 'Chimera Ant' },
      log: {
        it: 'Avverte un compagno del pericolo.',
        en: 'Warns an ally of danger.',
      },
      affiliation: [
        {
          episode: 100,
          chapter: 235,
          factions: ['chimera-ants'],
          value: CHIMERA_ANTS,
        },
      ],
      // Knov leaves him unconscious in his dimension, chapter 248 /
      // episode 104; the first sign he is dead is his corpse among the
      // Extermination Team, chapter 262 / episode 110.
      status: [
        { episode: 100, chapter: 235, value: 'alive' },
        { episode: 110, chapter: 262, value: 'deceased' },
      ],
    },
    pell: {
      chronicle: chimeraAntPhase3Chronicles.pell,
      relationships: [
        {
          episode: 96,
          chapter: 226,
          source: 'episode',
          value: [
            {
              character: 'shalnark',
              type: { it: 'Nemico che lo uccide', en: 'Enemy who kills him' },
              summary: {
                it: 'Lo stringe nella sua presa finché Shalnark non usa su sé stesso la propria abilità e lo schiaccia.',
                en: 'Holds him in his grip until Shalnark turns his own ability on himself and crushes him.',
              },
            },
          ],
        },
      ],
      role: { it: 'Formichimera', en: 'Chimera Ant' },
      log: {
        it: 'Combatte contro Shalnark, che lo uccide.',
        en: 'Fights Shalnark, who kills him.',
      },
      affiliation: [
        {
          episode: 96,
          chapter: 226,
          factions: ['chimera-ants'],
          value: CHIMERA_ANTS,
        },
      ],
      // Shalnark kills him in the episode that names him, episode 96, so
      // the record opens on his death and keeps its first drawing.
      status: [{ episode: 96, chapter: 226, value: 'deceased' }],
    },
    komugi: {
      // The King sees that she has awakened to Nen as she plays, chapter 257
      // and episode 108 (#2146).
      nen: [{ episode: 108, chapter: 257, value: 'unknown' }],
      chronicle: [
        ...chimeraAntPhase3Chronicles.komugi,
        ...chimeraAntPhase4Chronicles.komugi,

        ...chimeraAntPhase5Chronicles.komugi,
      ],
      relationships: [
        {
          episode: 103,
          chapter: 257,
          value: [
            {
              character: 'meruem',
              type: { it: 'Avversario', en: 'Opponent' },
              summary: {
                it: 'Gioca a gungi contro il re una partita dopo l’altra, e lui non riesce a batterla.',
                en: 'Plays gungi against the King game after game, and he cannot beat her.',
              },
            },
          ],
        },
        {
          episode: 135,
          chapter: 318,
          value: [
            {
              character: 'meruem',
              type: { it: 'Compagno di gungi', en: 'Gungi partner' },
              summary: {
                it: 'Continua a giocare con lui dopo che le parla del veleno. Gli tiene la mano fino alla fine.',
                en: 'Keeps playing after he tells her about the poison. She holds his hand to the end.',
              },
            },
          ],
        },
      ],
      role: { it: 'Campionessa di gungi', en: 'Gungi champion' },
      log: {
        it: 'Si presenta al re durante una partita.',
        en: 'Introduces herself to the King during a game.',
      },
      affiliation: [
        {
          episode: 103,
          chapter: 257,
          value: { it: 'Giocatrici di gungi', en: 'Gungi players' },
        },
      ],
      // Chapter 318 leaves her alive beside the dying King, sure she will
      // follow him. Chapter 339 shows the two of them dead in the palace,
      // hands still joined, and episode 148 adapts it.
      status: [
        { episode: 103, chapter: 257, value: 'alive' },
        { episode: 148, chapter: 339, value: 'deceased' },
      ],
    },
    remora: {
      chronicle: chimeraAntPhase3Chronicles.remora,
      relationships: [
        {
          episode: 101,
          chapter: 238,
          source: 'chapter',
          value: [
            {
              character: 'killua',
              type: { it: 'Bersaglio', en: 'Target' },
              summary: {
                it: 'Mentre Killua combatte una formichimera squalo, gli attacca sulla schiena una spilla per il gioco di altre due formichimere.',
                en: 'While Killua fights a shark-like ant, he fixes a pin to Killua’s back for two other Chimera Ants’ game.',
              },
            },
          ],
        },
      ],
      role: { it: 'Formichimera', en: 'Chimera Ant' },
      log: {
        it: 'Aiuta due formichimere a prendere di mira Killua.',
        en: 'Helps two Chimera Ants target Killua.',
      },
      affiliation: [
        {
          episode: 101,
          chapter: 238,
          factions: ['chimera-ants'],
          value: CHIMERA_ANTS,
        },
      ],
      status: [{ episode: 101, chapter: 238, value: 'alive' }],
    },
    ikalgo: {
      // Fleadom from chapter 236 and Living Dead Dolls's host body, chapter
      // 238; both are pinned at his gate, chapter 238 and episode 101
      // (#2146).
      nen: [{ episode: 101, chapter: 238, value: 'unknown' }],
      ability: [
        { episode: 101, chapter: 238, value: ['fleadom', 'living-dead-dolls'] },
        // Moving Flutter's body, he searches the basement through its
        // Satellite Dragonflies, chapter 273 and episode 115, as Hagya
        // borrowed them (#2147).
        {
          episode: 115,
          chapter: 273,
          value: ['fleadom', 'living-dead-dolls', 'satellite-dragonflies'],
        },
        // He sees Bloster through a dragonfly, chapter 279, and episode 118
        // names Super Eye with the dragonflies: the later pair of both
        // media (#2147).
        {
          episode: 118,
          chapter: 279,
          value: [
            'fleadom',
            'living-dead-dolls',
            'satellite-dragonflies',
            'super-eye',
          ],
        },
      ],
      chronicle: [
        ...chimeraAntPhase3Chronicles.ikalgo,
        ...chimeraAntPhase4Chronicles.ikalgo,

        ...chimeraAntPhase5Chronicles.ikalgo,
      ],
      // Episode 101 tells both the cave (chapter 238) and his turn
      // (chapter 241), and a timeline takes one entry per episode, so the
      // cave is the manga's alone and the anime opens on the turn.
      relationships: [
        {
          episode: 101,
          chapter: 238,
          source: 'chapter',
          value: [
            {
              character: 'killua',
              type: {
                it: 'Nemico che lo risparmia',
                en: 'Enemy who spares him',
              },
              summary: {
                it: 'Lo colpisce da lontano con le pulci, poi lo affronta nel lago sotterraneo. Killua lo salva dai pesci e gli dice che lo trova forte.',
                en: 'Shoots him from afar with fleas, then fights him in the underground lake. Killua saves him from the fish and tells him he finds him cool.',
              },
            },
            rows.ikalgoFlutter,
          ],
        },
        // He betrays his comrades and carries Killua off to a doctor,
        // chapter 241 / episode 101.
        {
          episode: 101,
          chapter: 241,
          value: [
            {
              character: 'killua',
              type: { it: 'Nemico che salva', en: 'Enemy he saves' },
              summary: {
                it: 'Dopo lo scontro nel lago, Killua lo risparmia e gli dice che lo trova forte. Ikalgo tradisce i suoi compagni per salvarlo e lo porta via da un medico.',
                en: 'After their fight in the lake, Killua spares him and tells him he finds him cool. He betrays his comrades to save him and carries him off to a doctor.',
              },
            },
            {
              ...rows.ikalgoFlutter,
              type: { it: 'Ex compagno', en: 'Former comrade' },
            },
          ],
        },
        // At the clinic, chapter 255 / episode 107.
        {
          episode: 107,
          chapter: 255,
          value: [
            IKALGO_KILLUA_FRIEND,
            {
              ...rows.ikalgoFlutter,
              type: { it: 'Ex compagno', en: 'Former comrade' },
            },
          ],
        },
        {
          episode: 119,
          chapter: 283,
          value: [IKALGO_KILLUA_FRIEND, IKALGO_BLOSTER],
        },
        {
          episode: 123,
          chapter: 296,
          value: [
            IKALGO_KILLUA_FRIEND,
            IKALGO_BLOSTER,
            {
              character: 'welfin',
              type: {
                it: 'Gli indica il bozzolo',
                en: 'Tells him where the cocoon is',
              },
              summary: {
                it: 'Lo affronta nel sotterraneo. Dopo la resa, Welfang gli dice dove trovare il bozzolo della prigioniera.',
                en: 'Fights him in the basement. After surrendering, Welfin tells him where to find the captive woman’s cocoon.',
              },
            },
          ],
        },
      ],
      role: [
        {
          episode: 101,
          chapter: 238,
          value: { it: 'Capitano', en: 'Officer' },
        },
        {
          episode: 107,
          chapter: 255,
          value: {
            it: 'Ex capitano, alleato degli Hunter',
            en: 'Former officer, allied with the Hunters',
          },
        },
      ],
      log: {
        it: 'Colpisce Killua da lontano con pulci a forma di proiettile, seguendo le coordinate di Flatta, poi lo attira in un lago sotterraneo. Killua gli taglia i tentacoli. Il suo nome gli ricorda un calamaro, ma lui è un polpo: non vuole sentirselo dire.',
        en: 'He hits Killua from afar with bullet-shaped fleas, following Flutter’s coordinates, then lures him into an underground lake. Killua cuts off his tentacles. His name says squid, though he is an octopus, and he will not be called one.',
      },
      status: [{ episode: 101, chapter: 238, value: 'alive' }],
      affiliation: [
        {
          episode: 101,
          chapter: 238,
          source: 'chapter',
          factions: ['chimera-ants'],
          value: CHIMERA_ANTS,
        },
        // He turns on his comrades to save Killua, chapter 241 / episode
        // 101: the anime's first entry, as above.
        {
          episode: 101,
          chapter: 241,
          value: {
            it: 'Ha lasciato le formichimere per salvare Killua',
            en: 'Has left the Chimera Ants to save Killua',
          },
        },
        {
          episode: 107,
          chapter: 255,
          value: {
            it: 'Ha lasciato le formichimere; segue Killua dagli Hunter',
            en: 'Has left the Chimera Ants; follows Killua to the Hunters',
          },
        },
      ],
    },
    welfin: {
      // Missileman, which he readies when he senses Meleoron, chapter 276
      // and episode 115 (#2147).
      nen: [{ episode: 115, chapter: 276, value: 'unknown' }],
      ability: [{ episode: 115, chapter: 276, value: ['missileman'] }],
      chronicle: [
        ...chimeraAntPhase3Chronicles.welfin,
        ...chimeraAntPhase4Chronicles.welfin,

        ...chimeraAntPhase5Chronicles.welfin,
      ],
      relationships: [
        {
          episode: 104,
          chapter: 246,
          value: [
            {
              character: 'bloster',
              type: { it: 'Compagno', en: 'Comrade' },
              summary: {
                it: 'Lasciano insieme il palazzo per dare man forte nella caccia agli Hunter, parlando del re e delle sue partite.',
                en: 'They leave the palace together to help hunt the Hunters, talking about the King and his games.',
              },
            },
          ],
        },
      ],
      role: { it: 'Formichimera', en: 'Chimera Ant' },
      log: {
        it: 'Dice che il re è così preso dal gungi da saltare i pasti, e che le guardie reali sono su un altro livello. Ferma Bloburda quando propone di rubare il cibo del re.',
        en: 'He says the King is so taken with gungi that he skips meals, and that the Royal Guards are on another level. He stops Bloster when he suggests stealing the King’s food.',
      },
      status: [{ episode: 104, chapter: 246, value: 'alive' }],
      affiliation: [
        {
          episode: 104,
          chapter: 246,
          factions: ['chimera-ants'],
          value: KINGS_SERVICE,
        },
        {
          episode: 136,
          chapter: 315,
          value: {
            it: 'In viaggio per cercare Gyro',
            en: 'Travelling to find Gyro',
          },
        },
      ],
    },
    bloster: {
      // He tears Flutter's body apart with shots from his claws, chapter
      // 279 and episode 118 (#2147).
      nen: [{ episode: 118, chapter: 279, value: 'unknown' }],
      chronicle: [
        ...chimeraAntPhase3Chronicles.bloster,
        ...chimeraAntPhase4Chronicles.bloster,

        ...chimeraAntPhase5Chronicles.bloster,
      ],
      relationships: [
        {
          episode: 104,
          chapter: 246,
          value: [
            {
              character: 'welfin',
              type: { it: 'Compagno', en: 'Comrade' },
              summary: {
                it: 'Lasciano insieme il palazzo per dare man forte nella caccia agli Hunter. Welfang lo ferma quando propone di rubare il cibo del re.',
                en: 'They leave the palace together to help hunt the Hunters. Welfin stops him when he suggests stealing the King’s food.',
              },
            },
          ],
        },
      ],
      role: { it: 'Formichimera', en: 'Chimera Ant' },
      log: {
        it: 'Si preoccupa del cibo sprecato perché il re salta i pasti, e propone di prenderlo. Poi ammette che le guardie reali sono su un altro livello.',
        en: 'He worries about the food going to waste while the King skips meals, and suggests taking it. Then he agrees that the Royal Guards are on another level.',
      },
      status: [{ episode: 104, chapter: 246, value: 'alive' }],
      affiliation: [
        {
          episode: 104,
          chapter: 246,
          factions: ['chimera-ants'],
          value: KINGS_SERVICE,
        },
        {
          episode: 136,
          chapter: 315,
          value: { it: 'Abitante di NGL', en: 'Resident of NGL' },
        },
      ],
    },
    bizeff: {
      chronicle: [
        ...chimeraAntPhase3Chronicles.bizeff,
        ...chimeraAntPhase5Chronicles.bizeff,
      ],
      relationships: [
        {
          episode: 135,
          chapter: 250,
          source: 'chapter',
          value: [
            {
              character: 'meruem',
              type: { it: 'Re che serve', en: 'King he serves' },
              summary: {
                it: 'Il re lo lascia vivere perché nessun altro sa mandare avanti il paese, e lo tiene al suo fianco.',
                en: 'The King lets him live because no one else can run the country, and keeps him at his side.',
              },
            },
            {
              character: 'palm-siberia',
              type: { it: 'Donna che sceglie', en: 'Woman he picks' },
              summary: {
                it: 'La sceglie tra le foto delle donne che gli offrono, senza sapere che è una Hunter.',
                en: 'Picks her from the pictures of women he is offered, unaware that she is a Hunter.',
              },
            },
          ],
        },
      ],
      role: { it: 'Direttore', en: 'Director' },
      log: {
        it: 'Dal palazzo tratta con gli altri paesi e con le organizzazioni del Golt Orientale. Stremato dal lavoro, sceglie cinque donne da farsi mandare.',
        en: 'From the palace he deals with other countries and with East Gorteau’s organisations. Worn out by the work, he picks five women to be sent to him.',
      },
      status: [
        { episode: 135, chapter: 250, source: 'chapter', value: 'alive' },
        { episode: 135, chapter: 315, source: 'episode', value: 'missing' },
        { episode: 136, chapter: 315, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 135,
          chapter: 250,
          source: 'chapter',
          value: {
            it: 'Repubblica del Golt Orientale, al servizio del re',
            en: 'Republic of East Gorteau, in the King’s service',
          },
        },
      ],
    },
    tsukuma: {
      chronicle: chimeraAntPhase3Chronicles.tsukuma,
      role: { it: 'Agente di polizia', en: 'Police officer' },
      log: {
        it: 'Parla in un servizio televisivo.',
        en: 'Speaks in a television report.',
      },
      affiliation: [
        { episode: 96, chapter: 224, value: { it: 'Polizia', en: 'Police' } },
      ],
      status: [{ episode: 96, chapter: 224, value: 'alive' }],
    },
  },
}
