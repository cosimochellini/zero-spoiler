import type { PlaceDossier, Relationship } from '~/data/types'

import { chimeraAntPhase2Chronicles } from './chimera-ant-phase-2.chronicle'
import { greedIslandChronicles } from './greed-island.chronicle'
import { greedIslandRelationships } from './greed-island.relationships'
import { kakinChronicles } from './kakin.chronicle'
import type { HunterSaga, HunterVocabulary } from './saga'

/** Biscuit's last selection, from which Wing and Hisoka carry on (#1021). */
const BISCUIT_ROWS = greedIslandRelationships['biscuit-krueger']
const BISCUIT_LAST = BISCUIT_ROWS.at(-1)?.value ?? []

const BISCUIT_AGAIN: Relationship[] = [
  {
    character: 'gon-freecss',
    type: { it: 'Allievo che allena di nuovo', en: 'Pupil she trains again' },
    summary: {
      it: 'Biscuit ritrova Gon e lo allena con Killua per lo scontro con Nackul e Schult.',
      en: 'Biscuit finds Gon again and trains him with Killua for their fight with Knuckle and Shoot.',
    },
  },
  {
    character: 'killua',
    type: { it: 'Allievo che allena di nuovo', en: 'Pupil she trains again' },
    summary: {
      it: 'Biscuit allena di nuovo Killua con Gon e gli fa mantenere il Ren per ore.',
      en: 'Biscuit trains Killua again with Gon and has him hold Ren for hours.',
    },
  },
  {
    character: 'palm-siberia',
    type: {
      it: 'Allieva di un Hunter che la chiama',
      en: 'Hunter’s student who calls her in',
    },
    summary: {
      it: 'Pahm chiama Biscuit perché alleni Gon e Killua.',
      en: 'Palm calls Biscuit in to train Gon and Killua.',
    },
  },
]

/**
 * Greed Island: episodes 59–75 of the 2011 anime and chapters 120–185, as the
 * English Hunter x Hunter Wiki's arc page gives them.
 * Verified Greed Island cast and visited places through the finale (#1019).
 * Battera is interviewed by name in chapter 120; he calls Tsezguerra in
 * chapter 121. Puhat introduces himself in chapter 125. The 2011 anime
 * puts the first two in episode 59 and Puhat in episode 60.
 */
export const greedIsland: HunterSaga = {
  name: { it: 'Greed Island', en: 'Greed Island' },
  entries: [
    {
      id: 'greed-island-arc',
      kind: 'arc',
      revealedAtEpisode: 59,
      revealedAtChapter: 120,
      name: { it: 'Greed Island', en: 'Greed Island' },
      summary: {
        it: 'Un videogioco rarissimo, messo all’asta a York Shin City, che contiene un indizio per trovare Ging.',
        en: 'A very rare video game, up for sale at the Yorknew auction, that holds a lead to Ging.',
      },
      visual: { art: 'greed-island-arc', tint: 'orange' },
    },
    {
      id: 'battera',
      kind: 'character',
      revealedAtEpisode: 59,
      revealedAtChapter: 120,
      name: { it: 'Battera', en: 'Battera' },
      summary: {
        it: 'Un miliardario interessato alle copie di Greed Island vendute all’asta.',
        en: 'A billionaire interested in the copies of Greed Island being sold at auction.',
      },
      visual: { art: 'battera', tint: 'pink' },
    },
    {
      id: 'tsezguerra',
      kind: 'character',
      revealedAtEpisode: 59,
      revealedAtChapter: 121,
      name: { it: 'Tsezgerah', en: 'Tsezguerra' },
      summary: {
        it: 'L’uomo che Battera incarica di esaminare il Ren di Gon e Killua prima di ammetterli al gioco.',
        en: 'The man Battera asks to assess Gon and Killua’s Ren before letting them play the game.',
      },
      visual: { art: 'tsezguerra', tint: 'green' },
    },
    {
      id: 'puhat',
      kind: 'character',
      revealedAtEpisode: 60,
      revealedAtChapter: 125,
      name: { it: 'Puhat', en: 'Puhat' },
      summary: {
        it: 'Un candidato alla selezione per Greed Island che spiega a Gon e Killua perché non serve mettersi subito in fila.',
        en: 'An applicant at the Greed Island tryouts who explains to Gon and Killua why they need not rush to line up.',
      },
      visual: { art: 'puhat', tint: 'violet' },
    },
    // Episode 62 explicitly ends with her naming herself; chapter 137
    // introduces her as Biscuit Krueger. Episode 63 repeats the introduction.
    {
      id: 'biscuit-krueger',
      kind: 'character',
      revealedAtEpisode: 62,
      revealedAtChapter: 137,
      name: { it: 'Biscuit Krueger', en: 'Biscuit Krueger' },
      summary: {
        it: 'Una giocatrice che offre a Gon e Killua di insegnare loro a usare meglio il Nen.',
        en: 'A player who offers to teach Gon and Killua to use Nen more effectively.',
      },
      visual: { art: 'biscuit-krueger', tint: 'pink' },
    },
    {
      id: 'binolt',
      kind: 'character',
      revealedAtEpisode: 63,
      revealedAtChapter: 138,
      name: { it: 'Binolt', en: 'Binolt' },
      summary: {
        it: 'Un cacciatore di taglie ricercato che Biscuit costringe a combattere contro Gon e Killua.',
        en: 'A wanted Bounty Hunter whom Biscuit makes fight Gon and Killua.',
      },
      visual: { art: 'binolt', tint: 'wine' },
    },
    // He introduces himself in chapter 132 and is absent from the 2011 anime.
    {
      id: 'kosofftro',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 62,
      revealedAtChapter: 132,
      name: { it: 'Kosofftro', en: 'Kosofftro' },
      summary: {
        it: 'Un giocatore che accoglie le nuove reclute di un’alleanza di Greed Island.',
        en: 'A player who welcomes new recruits to a Greed Island alliance.',
      },
      visual: { art: 'kosofftro', tint: 'ocher' },
    },
    // Chapter 144 names the Bomber's leader and reports Jispa's death.
    // No personal-name disclosure in the anime has been established for either.
    {
      id: 'genthru',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 65,
      revealedAtChapter: 144,
      name: { it: 'Gensul', en: 'Genthru' },
      // The killer’s name, when he says he is the one.
      shortNames: {
        add: [
          { episode: 64, chapter: 142, name: { it: 'Boomer', en: 'Bomber' } },
        ],
      },
      summary: {
        it: 'Il capo del gruppo del Boomer, che ricatta un’alleanza di giocatori con bombe Nen.',
        en: 'The leader of the Bomber group, who blackmails a player alliance with Nen bombs.',
      },
      visual: { art: 'genthru', tint: 'ocher' },
    },
    {
      id: 'jispa',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 65,
      revealedAtChapter: 144,
      name: { it: 'Jispa', en: 'Jispa' },
      summary: {
        it: 'Un membro dell’alleanza di giocatori morto dopo aver cercato di fermare il Boomer.',
        en: 'A member of the player alliance who dies after trying to stop the Bomber.',
      },
      visual: { art: 'jispa', tint: 'sand' },
    },
    // He introduces himself in chapter 145. The anime gate waits for the
    // NPC's explicit naming in episode 67; episode 65's introduction is unverified.
    {
      id: 'razor',
      kind: 'character',
      revealedAtEpisode: 67,
      revealedAtChapter: 145,
      name: { it: 'Razer', en: 'Razor' },
      summary: {
        it: 'Uno dei creatori di Greed Island, incaricato di allontanare chi arriva sull’isola senza giocare.',
        en: 'One of Greed Island’s creators, who removes people arriving on the island without playing.',
      },
      visual: { art: 'razor', tint: 'orange' },
    },
    // Named on the episode's tournament schedule and, later than the
    // manga visit, on the chapter 134 map alongside Shiso Tree.
    {
      id: 'antokiba',
      kind: 'place',
      revealedAtEpisode: 61,
      revealedAtChapter: 134,
      name: { it: 'Antokiba', en: 'Antokiba' },
      summary: {
        it: 'La città di Greed Island dove Gon e Killua scoprono un torneo mensile.',
        en: 'The Greed Island town where Gon and Killua find a monthly tournament.',
      },
      visual: { art: 'antokiba', tint: 'orange' },
    },
    {
      id: 'masadora',
      kind: 'place',
      revealedAtEpisode: 63,
      revealedAtChapter: 140,
      name: { it: 'Masadora', en: 'Masadora' },
      summary: {
        it: 'La città dove i giocatori di Greed Island comprano carte incantesimo.',
        en: 'The town where Greed Island players buy spell cards.',
      },
      visual: { art: 'masadora', tint: 'violet' },
    },
    // The starting structure has already been visited in chapter 127;
    // chapter 134's map supplies its proper name. No anime naming scene is verified.
    {
      id: 'shiso-tree',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 62,
      revealedAtChapter: 134,
      name: { it: 'Albero Shiso', en: 'Shiso Tree' },
      summary: {
        it: 'L’albero che segna il punto d’arrivo dei giocatori a Greed Island.',
        en: 'The tree marking the arrival point for players entering Greed Island.',
      },
      visual: { art: 'shiso-tree', tint: 'sand' },
    },
    // Named and pictured in the manga's auction introduction; the anime
    // names no owner in the corresponding scene.
    {
      id: 'jeitsari',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 59,
      revealedAtChapter: 121,
      name: { it: 'Jeitsari', en: 'Jeitsari' },
      summary: {
        it: 'Un Hunter le cui sette copie di Greed Island vengono messe all’asta.',
        en: 'A Hunter whose seven copies of Greed Island are put up for auction.',
      },
      visual: { art: 'jeitsari', tint: 'azure' },
    },
    // Killua asks the intercom "Does Michael live here?" and meets him, both in
    // chapter 148; the room is apartment 603. Episode 66's synopsis shows only
    // "a man" (#1032).
    {
      id: 'michael',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 66,
      revealedAtChapter: 148,
      name: { it: 'Michael', en: 'Michael' },
      summary: {
        it: 'L’uomo che consegna a Killua una carta per raggiungere la sede dell’esame Hunter.',
        en: 'The man who gives Killua a card for reaching the Hunter Exam site.',
      },
      visual: { art: 'michael', tint: 'blue' },
    },

    // The trader names Dorias and sets a rendezvous there in chapter 151.
    // Episode 66's synopsis confirms the visit, but not a naming scene.
    {
      id: 'dorias',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 66,
      revealedAtChapter: 151,
      name: { it: 'Dorias', en: 'Dorias' },
      summary: {
        it: 'La città dei casinò di Greed Island, dove Killua usa i Dadi del Rischio per vincere carte.',
        en: 'Greed Island’s casino town, where Killua uses Risky Dice to win cards.',
      },
      visual: { art: 'dorias', tint: 'vermilion' },
    },
    // Guidepost supplies the destination at chapter 154; the next chapter
    // shows the visited coast and lighthouse used by the drawing.
    {
      id: 'soufrabi',
      kind: 'place',
      revealedAtEpisode: 67,
      revealedAtChapter: 155,
      name: { it: 'Soufrabi', en: 'Soufrabi' },
      summary: {
        it: 'Una città portuale di Greed Island occupata da una banda di pirati.',
        en: 'A Greed Island port town occupied by a band of pirates.',
      },
      visual: { art: 'soufrabi', tint: 'azure' },
    },
    // Hisoka proposes the City of Love by name in episode 68. Chapter
    // 159's title alone is not treated as an in-story naming scene.
    {
      id: 'aiai',
      kind: 'place',
      source: 'episode',
      revealedAtEpisode: 68,
      revealedAtChapter: 159,
      name: { it: 'Aiai', en: 'Aiai' },
      summary: {
        it: 'La città dell’amore di Greed Island, dove gli abitanti inscenano incontri romantici.',
        en: 'Greed Island’s City of Love, where the inhabitants act out romantic encounters.',
      },
      visual: { art: 'aiai', tint: 'pink' },
    },

    // Named in the original manga's news report; Viz omits the name and
    // neither anime adaptation includes the report. Japanese/translated
    // edition difference is recorded in provenance, not inferred away.
    {
      id: 'jitonoda',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 61,
      revealedAtChapter: 129,
      name: { it: 'Jitonoda', en: 'Jitonoda' },
      summary: {
        it: 'Il sindaco di York Shin City, che cerca di rassicurare i visitatori dopo gli attentati all’asta.',
        en: 'The mayor of Yorknew City, who tries to reassure visitors after the attacks on the auction.',
      },
      visual: { art: 'jitonoda', tint: 'blue' },
    },
    {
      id: 'dwun',
      kind: 'character',
      revealedAtEpisode: 75,
      revealedAtChapter: 184,
      name: { it: 'Doon', en: 'Dwun' },
      summary: {
        it: 'Un creatore di Greed Island che consegna a Gon l’ultima carta e gli spiega come portarne tre fuori dal gioco.',
        en: 'A creator of Greed Island who gives Gon the final card and explains how to take three cards out of the game.',
      },
      visual: { art: 'dwun', tint: 'ocher' },
    },
    // The chapter names all four game masters. Episode 75's synopsis only
    // positively establishes Dwun's personal name, so these stay manga-only.
    {
      id: 'list',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 75,
      revealedAtChapter: 184,
      name: { it: 'List', en: 'List' },
      summary: {
        it: 'Un creatore di Greed Island che accoglie Gon nel castello e gli presenta Doon.',
        en: 'A creator of Greed Island who welcomes Gon to the castle and introduces him to Dwun.',
      },
      visual: { art: 'list', tint: 'violet' },
    },
    {
      id: 'eta',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 75,
      revealedAtChapter: 184,
      name: { it: 'Ether', en: 'Eta' },
      summary: {
        it: 'Una creatrice di Greed Island che spiega le regole ai nuovi giocatori e conduce il quiz finale.',
        en: 'A creator of Greed Island who explains the rules to new players and runs the final quiz.',
      },
      visual: { art: 'eta', tint: 'azure' },
    },
    {
      id: 'elena',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 75,
      revealedAtChapter: 184,
      name: { it: 'Elena', en: 'Elena' },
      summary: {
        it: 'Una creatrice di Greed Island che si occupa dei giocatori in uscita dal gioco.',
        en: 'A creator of Greed Island who handles players leaving the game.',
      },
      visual: { art: 'elena', tint: 'pink' },
    },
    {
      id: 'limeiro',
      kind: 'place',
      revealedAtEpisode: 75,
      revealedAtChapter: 183,
      name: { it: 'Riimeilo', en: 'Limeiro' },
      summary: {
        it: 'La capitale di Greed Island, dove Gon viene invitato a ritirare l’ultima carta del gioco.',
        en: 'The capital of Greed Island, where Gon is invited to receive the game’s final card.',
      },
      visual: { art: 'limeiro', tint: 'orange' },
    },
  ],
  dossiers: {
    'jitonoda': {
      chronicle: greedIslandChronicles.jitonoda,
      role: { it: 'Sindaco di York Shin City', en: 'Mayor of Yorknew City' },
      log: {
        it: 'Una notizia riferisce che cerca di rassicurare i partecipanti all’asta sulla sicurezza della città. Nonostante le sue dichiarazioni, l’affluenza cala rispetto agli anni precedenti. La mafia finanzia gran parte della sua campagna elettorale.',
        en: 'A news report describes his attempts to reassure auction visitors about the city’s safety. Despite his statements, attendance falls compared with previous years. The Mafia funds much of his election campaign.',
      },
      status: [
        { episode: 61, chapter: 129, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 61,
          chapter: 129,
          source: 'chapter',
          value: {
            it: 'Amministrazione di York Shin City',
            en: 'Yorknew City administration',
          },
        },
      ],
      // Relationships omitted: the manga news report names the mayor but
      // establishes no directed interaction with an archived character.
    },
    'dwun': {
      chronicle: greedIslandChronicles.dwun,
      relationships: greedIslandRelationships.dwun,
      role: { it: 'Creatore di Greed Island', en: 'Greed Island creator' },
      log: {
        it: 'Vive nel castello in una stanza piena di giochi e rifiuti. Consegna a Gon l’ultima carta e la custodia per portare tre carte fuori dal gioco. Conosce Ging, che gli ha fatto cambiare il nome per inserirne l’iniziale nel titolo di Greed Island.',
        en: 'He lives in the castle in a room crowded with games and rubbish. He gives Gon the final card and a case for taking three cards out of the game. He knows Ging, who had his name changed so that its initial would fit the title of Greed Island.',
      },
      status: [{ episode: 75, chapter: 184, value: 'alive' }],
      affiliation: [
        {
          episode: 75,
          chapter: 184,
          value: {
            it: 'Greed Island, creatore del gioco',
            en: 'Greed Island game creator',
          },
        },
      ],
    },
    'list': {
      chronicle: greedIslandChronicles.list,
      relationships: greedIslandRelationships.list,
      role: { it: 'Creatore di Greed Island', en: 'Greed Island creator' },
      log: {
        it: 'Accoglie Gon nel castello e lo accompagna nella stanza di Doon. Si presenta come amico di Ging e spiega che il nome del gioco deriva dalle iniziali dei suoi undici creatori. Organizza la conclusione del gioco per Gon.',
        en: 'He welcomes Gon to the castle and takes him to Dwun’s room. He introduces himself as Ging’s friend and explains that the game’s name comes from the initials of its eleven creators. He arranges the end of the game for Gon.',
      },
      status: [
        { episode: 75, chapter: 184, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 75,
          chapter: 184,
          source: 'chapter',
          value: {
            it: 'Greed Island, creatore del gioco',
            en: 'Greed Island game creator',
          },
        },
      ],
    },
    'eta': {
      chronicle: greedIslandChronicles.eta,
      relationships: greedIslandRelationships.eta,
      role: { it: 'Creatrice di Greed Island', en: 'Greed Island creator' },
      log: {
        it: 'Accoglie chi entra nel gioco e spiega come usare le carte. Quando Gon raccoglie novantanove carte, conduce il quiz che assegna l’ultima. List rivela che lei ed Elena sono gemelle e che le loro iniziali fanno parte del nome Greed Island.',
        en: 'She welcomes people entering the game and explains how to use the cards. When Gon collects ninety-nine cards, she runs the quiz for the final one. List reveals that she and Elena are twins whose initials form part of the name Greed Island.',
      },
      status: [
        { episode: 75, chapter: 184, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 75,
          chapter: 184,
          source: 'chapter',
          value: {
            it: 'Greed Island, accoglienza dei giocatori',
            en: 'Greed Island player reception',
          },
        },
      ],
    },
    'elena': {
      chronicle: greedIslandChronicles.elena,
      relationships: greedIslandRelationships.elena,
      role: { it: 'Creatrice di Greed Island', en: 'Greed Island creator' },
      log: {
        it: 'Si occupa dei giocatori che lasciano il gioco. Accompagna l’uscita di Killua quando parte per l’esame Hunter. List rivela che lei ed Ether sono gemelle e che hanno partecipato alla creazione di Greed Island.',
        en: 'She handles players leaving the game. She sends Killua out when he leaves for the Hunter Exam. List reveals that she and Eta are twins who helped create Greed Island.',
      },
      status: [
        { episode: 75, chapter: 184, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 75,
          chapter: 184,
          source: 'chapter',
          value: {
            it: 'Greed Island, uscita dei giocatori',
            en: 'Greed Island player departures',
          },
        },
        {
          episode: 76,
          chapter: 185,
          source: 'chapter',
          value: {
            it: 'Greed Island; indirizza i viaggi di Gon secondo le istruzioni di Ging',
            en: 'Greed Island; directs Gon’s travels according to Ging’s instructions',
          },
        },
      ],
    },
    'genthru': {
      // He blows up Jispa's face with Little Flower in chapter 142 and
      // explains Countdown in chapter 143, before chapter 144 names him; the
      // anime never names him (#1019). His type is told only outside the
      // story.
      nen: [{ episode: 65, chapter: 144, source: 'chapter', value: 'unknown' }],
      ability: [
        {
          episode: 65,
          chapter: 144,
          source: 'chapter',
          value: ['little-flower', 'countdown-bomb'],
        },
      ],
      chronicle: greedIslandChronicles.genthru,
      relationships: greedIslandRelationships.genthru,
      role: { it: 'Capo del Boomer', en: 'Bomber leader' },
      log: {
        it: 'Si infiltra nell’alleanza e piazza bombe Nen sui suoi membri. Pretende le loro carte in cambio della rimozione delle bombe. Uccide Puhat durante le trattative e, ottenute le carte, provoca l’esplosione delle bombe insieme ai suoi due complici.',
        en: 'He infiltrates the alliance and plants Nen bombs on its members. He demands their cards in exchange for removing the bombs. He kills Puhat during the negotiations and, after receiving the cards, detonates the bombs with his two accomplices.',
      },
      status: [
        { episode: 65, chapter: 144, source: 'chapter', value: 'alive' },
        { episode: 74, chapter: 181, source: 'chapter', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 65,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Greed Island, gruppo del Boomer',
            en: 'Greed Island, Bomber group',
          },
        },
        {
          episode: 74,
          chapter: 181,
          source: 'chapter',
          value: {
            it: 'Greed Island; sconfitto e catturato da Gon',
            en: 'Greed Island; defeated and captured by Gon',
          },
        },
      ],
    },
    'jispa': {
      chronicle: greedIslandChronicles.jispa,
      relationships: greedIslandRelationships.jispa,
      role: { it: 'Giocatore di Greed Island', en: 'Greed Island player' },
      log: {
        it: 'Accompagna le nuove reclute al nascondiglio dell’alleanza e spiega il sistema delle carte. Quando Gensul si rivela come il Boomer, cerca di attaccarlo alle spalle. Un’esplosione gli ferisce il volto; la sua morte viene annunciata prima della consegna delle carte.',
        en: 'He takes new recruits to the alliance hideout and explains the card system. When Genthru reveals himself as the Bomber, he tries to attack him from behind. An explosion injures his face; his death is reported before the cards are handed over.',
      },
      status: [
        { episode: 65, chapter: 144, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 65,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Greed Island, alleanza di giocatori',
            en: 'Greed Island player alliance',
          },
        },
      ],
    },
    'razor': {
      // He spikes a ball of aura into the Troupe's boat, chapter 145 and
      // episode 65, before episode 67 names him: pinned at his gate. The
      // story never tells his type.
      nen: [{ episode: 67, chapter: 145, value: 'unknown' }],
      // He summons his devils for the dodgeball match, chapter 161 and
      // episode 69.
      ability: [{ episode: 69, chapter: 161, value: ['fourteen-devils'] }],
      chronicle: greedIslandChronicles.razor,
      relationships: greedIslandRelationships.razor,
      role: { it: 'Creatore di Greed Island', en: 'Greed Island creator' },
      log: {
        it: 'Intercetta i membri della Brigata Fantasma arrivati sull’isola in barca. Spiega di occuparsi dei sistemi a Emissione del gioco e usa una carta riservata ai creatori per allontanare gli intrusi. Poi distrugge la loro barca con una palla d’aura.',
        en: 'He intercepts the Phantom Troupe members who reach the island by boat. He explains that he handles the game’s Emissive systems and uses a card reserved for its creators to remove the intruders. He then destroys their boat with a ball of aura.',
      },
      status: [{ episode: 67, chapter: 145, value: 'alive' }],
      affiliation: [
        {
          episode: 67,
          chapter: 145,
          value: {
            it: 'Greed Island, creatori del gioco',
            en: 'Greed Island game creators',
          },
        },
        {
          episode: 69,
          chapter: 161,
          value: {
            it: 'Greed Island; affronta la squadra di Gon in una partita di palla avvelenata',
            en: 'Greed Island; faces Gon’s team in a dodgeball match',
          },
        },
        {
          episode: 71,
          chapter: 169,
          value: {
            it: 'Greed Island; creatore scelto da Ging dopo la sua condanna',
            en: 'Greed Island; game creator recruited by Ging after his conviction',
          },
        },
      ],
    },
    'jeitsari': {
      chronicle: greedIslandChronicles.jeitsari,
      role: { it: 'Hunter', en: 'Hunter' },
      log: {
        it: 'Possedeva sette copie di Greed Island. Aveva stabilito che fossero affidate all’asta se nessuno avesse completato il gioco entro la data indicata nel suo contratto.',
        en: 'He owned seven copies of Greed Island. He arranged for them to be entrusted to the auction if nobody completed the game by the date specified in his contract.',
      },
      // No in-scope scene establishes his current whereabouts or fate.
      affiliation: [
        {
          episode: 59,
          chapter: 121,
          source: 'chapter',
          factions: ['hunter-association'],
          value: { it: 'Associazione Hunter', en: 'Hunter Association' },
        },
      ],
    },
    'michael': {
      chronicle: greedIslandChronicles.michael,
      role: {
        it: 'Guida per la sede dell’esame',
        en: 'Guide to the exam site',
      },
      log: {
        it: 'Killua lo trova chiedendo di lui al citofono di un condominio. Gli consegna una carta da mostrare in un negozio vicino alla stazione, da cui si scende alla sede dell’esame Hunter.',
        en: 'Killua finds him by asking for him at the intercom of an apartment block. He gives Killua a card to show at a shop by the station, from which a lift goes down to the Hunter Exam site.',
      },
      status: [
        { episode: 66, chapter: 148, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 66,
          chapter: 148,
          source: 'chapter',
          value: { it: 'Esame Hunter', en: 'Hunter Exam' },
        },
      ],
    },

    'biscuit-krueger': {
      nen: [
        // She shows Gon and Killua a number drawn in aura, chapter 136 and
        // episode 62, before chapter 137 names her: pinned at her gate.
        { episode: 62, chapter: 137, value: 'unknown' },
        // Hisoka judges her a Transmuter on meeting her, chapter 158; episode
        // 68 leaves the line out.
        { episode: 68, chapter: 158, source: 'chapter', value: 'transmuter' },
      ],
      ability: [
        // She shows Killua Cookie, chapter 171 and episode 72.
        { episode: 72, chapter: 171, value: ['magical-esthetician'] },
        // Chimera Ant (#2095): Cookie's Piano Massage rests Gon and Killua,
        // chapter 201 and episode 86.
        {
          episode: 86,
          chapter: 201,
          value: ['magical-esthetician', 'piano-massage'],
        },
      ],
      chronicle: [
        ...greedIslandChronicles['biscuit-krueger'],
        ...chimeraAntPhase2Chronicles['biscuit-krueger'],
        ...kakinChronicles['biscuit-krueger'],
      ],
      relationships: [
        ...BISCUIT_ROWS,
        {
          episode: 86,
          chapter: 201,
          value: [
            ...BISCUIT_AGAIN,
            ...BISCUIT_LAST.filter(
              ({ character }) => character === 'wing' || character === 'hisoka',
            ),
          ],
        },
      ],
      role: [
        {
          episode: 62,
          chapter: 137,
          value: { it: 'Maestra di Nen', en: 'Nen teacher' },
        },
        {
          episode: 141,
          chapter: 326,
          value: {
            it: 'Hunter a due stelle, maestra di Nen',
            en: 'Double-Star Hunter, Nen teacher',
          },
        },
      ],
      log: {
        it: 'Segue Gon e Killua nel gioco e osserva le loro difficoltà contro i mostri. Interviene per mostrare come usare Gyo e offre di allenarli. Studia il Nen da quarant’anni.',
        en: 'She follows Gon and Killua through the game and watches them struggle against its monsters. She intervenes to demonstrate Gyo and offers to train them. She has studied Nen for forty years.',
      },
      status: [{ episode: 62, chapter: 137, value: 'alive' }],
      affiliation: [
        {
          episode: 62,
          chapter: 137,
          value: {
            it: 'Greed Island; propone di allenare Gon e Killua',
            en: 'Greed Island; offers to train Gon and Killua',
          },
        },
        // The boys explicitly accept after she defeats their attacker.
        {
          episode: 63,
          chapter: 138,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; maestra di Gon e Killua',
            en: 'Hunter Association; Gon and Killua’s teacher',
          },
        },
        {
          episode: 64,
          chapter: 141,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; insegna a Gon e Killua a studiare i mostri e a difendersi con Ken',
            en: 'Hunter Association; teaches Gon and Killua to study monsters and defend with Ken',
          },
        },
        {
          // Episode 64 already opens the earlier training stage. Keep the
          // manga pin and delay this later anime stage by one episode.
          episode: 65,
          chapter: 142,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; insegna a Gon e Killua a distribuire l’aura durante il combattimento',
            en: 'Hunter Association; teaches Gon and Killua to distribute aura during combat',
          },
        },
        {
          episode: 65,
          chapter: 142,
          source: 'episode',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; insegna a Gon e Killua a distribuire l’aura durante il combattimento',
            en: 'Hunter Association; teaches Gon and Killua to distribute aura during combat',
          },
        },
        {
          episode: 66,
          chapter: 150,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; raccoglie carte con Gon e Killua dopo l’allenamento',
            en: 'Hunter Association; collects cards with Gon and Killua after their training',
          },
        },
        {
          episode: 69,
          chapter: 160,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; partecipa con Gon e Killua alla sfida contro i pirati',
            en: 'Hunter Association; joins Gon and Killua in challenging the pirates',
          },
        },
        {
          episode: 72,
          chapter: 170,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; prepara Gon e Killua ad affrontare il Boomer',
            en: 'Hunter Association; prepares Gon and Killua to fight the Bomber',
          },
        },
        {
          episode: 73,
          chapter: 177,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; sconfigge uno dei complici del Boomer',
            en: 'Hunter Association; defeats one of the Bomber’s accomplices',
          },
        },
        {
          episode: 75,
          chapter: 185,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; saluta Gon e Killua dopo aver completato Greed Island con loro',
            en: 'Hunter Association; says goodbye to Gon and Killua after completing Greed Island with them',
          },
        },
        {
          episode: 86,
          chapter: 201,
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; allena di nuovo Gon e Killua per lo scontro con Nackul e Schult',
            en: 'Hunter Association; trains Gon and Killua again for their fight with Knuckle and Shoot',
          },
        },
        {
          episode: 148,
          chapter: 350,
          source: 'chapter',
          factions: ['hunter-association'],
          value: {
            it: 'Associazione Hunter; scorta di Marayam',
            en: 'Hunter Association; Marayam’s bodyguards',
          },
        },
      ],
    },
    'binolt': {
      // He cuts and eats Biscuit's hair in chapter 137 and episode 63, a
      // chapter before he is named: pinned at his gate. The story never
      // tells his type.
      nen: [{ episode: 63, chapter: 138, value: 'unknown' }],
      ability: [{ episode: 63, chapter: 138, value: ['scissor-hands'] }],
      chronicle: greedIslandChronicles.binolt,
      relationships: greedIslandRelationships.binolt,
      role: {
        it: 'Cacciatore di taglie ricercato',
        en: 'Wanted Bounty Hunter',
      },
      log: {
        it: 'Segue Gon e Killua, poi prende di mira Biscuit quando si separa da loro. Dopo averle tagliato e mangiato una ciocca di capelli, scopre quanto è forte e le chiede un combattimento senza Nen. Lei lo sconfigge e lo costringe a restare in una conca per affrontare i due ragazzi.',
        en: 'He follows Gon and Killua, then targets Biscuit when she separates from them. After cutting and eating a lock of her hair, he learns how strong she is and asks for a fight without Nen. She defeats him and makes him stay in a hollow to fight the two boys.',
      },
      // The entire capture and release occur in episode 63; its end state
      // is free. Manga readers can stop between the two scenes.
      status: [
        { episode: 63, chapter: 138, source: 'chapter', value: 'captured' },
        { episode: 63, chapter: 138, source: 'episode', value: 'alive' },
        { episode: 64, chapter: 139, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 63,
          chapter: 138,
          value: { it: 'Greed Island, giocatore', en: 'Greed Island player' },
        },
      ],
    },
    'kosofftro': {
      chronicle: greedIslandChronicles.kosofftro,
      role: { it: 'Giocatore di Greed Island', en: 'Greed Island player' },
      log: {
        it: 'Accoglie le nuove reclute trasportate con un incantesimo. Chiede loro di ricordare il suo nome, necessario per raggiungerlo con le carte di viaggio senza rivelare il nascondiglio del gruppo.',
        en: 'He welcomes the new recruits brought by a spell. He asks them to remember his name, which lets travel cards reach him without revealing the group’s hideout.',
      },
      status: [
        { episode: 62, chapter: 132, source: 'chapter', value: 'alive' },
        // Chapter 144: the Bombers detonate every bomb planted on the
        // alliance. The wiki only assumes he dies with it, so presumed dead;
        // the manga alone tells it (filed at episode 148).
        {
          episode: 148,
          chapter: 144,
          source: 'chapter',
          value: 'presumed-dead',
        },
      ],
      affiliation: [
        {
          episode: 62,
          chapter: 132,
          source: 'chapter',
          value: {
            it: 'Greed Island, alleanza di giocatori',
            en: 'Greed Island player alliance',
          },
        },
      ],
    },

    'battera': {
      chronicle: greedIslandChronicles.battera,
      relationships: greedIslandRelationships.battera,
      role: { it: 'Miliardario', en: 'Billionaire' },
      log: {
        it: 'Arriva all’asta di Sazan Piece, a York Shin City, dove vengono vendute le copie di Greed Island. Vuole aggiungere questo raro videogioco alla sua collezione. Le copie in vendita sono sette, e l’offerta minima è di 8,9 miliardi di Jenny. Il gioco è stato creato da utilizzatori di Nen, e solo chi usa il Nen può giocarci: chi lo avvia viene trascinato dentro, e chi muore nel gioco muore davvero. Gon e Killua sono alla stessa asta, perché Gon spera che il gioco lo porti da suo padre, Ging.',
        en: 'He arrives at the Southernpiece auction in Yorknew City, where copies of Greed Island are being sold. He wants to collect this rare video game. Seven copies are up for sale, and the minimum bid is 8.9 billion Jenny. The game was made by Nen users, and only a Nen user can play it: whoever starts it is pulled inside, and a player who dies in the game dies for real. Gon and Killua are at the same auction, because Gon hopes the game will lead him to his father, Ging.',
      },
      status: [{ episode: 59, chapter: 120, value: 'alive' }],
      affiliation: [
        {
          episode: 59,
          chapter: 120,
          value: {
            it: 'Collezionista di Greed Island',
            en: 'Greed Island collector',
          },
        },
        {
          episode: 72,
          chapter: 173,
          value: {
            it: 'Interrompe il finanziamento dei giocatori di Greed Island',
            en: 'Withdraws his support for the Greed Island players',
          },
        },
        {
          episode: 73,
          chapter: 174,
          value: {
            it: 'Abbandona Greed Island dopo la morte della donna che voleva curare',
            en: 'Abandons Greed Island after the death of the woman he wanted to heal',
          },
        },
        {
          episode: 74,
          chapter: 182,
          value: {
            it: 'Risarcisce i giocatori per il contratto interrotto',
            en: 'Compensates the players for ending their contract',
          },
        },
      ],
    },
    'tsezguerra': {
      // He leaps with aura in his feet to prove his worth, chapter 160 and
      // episode 69. The story never tells his type.
      nen: [{ episode: 69, chapter: 160, value: 'unknown' }],
      chronicle: greedIslandChronicles.tsezguerra,
      relationships: greedIslandRelationships.tsezguerra,
      role: [
        {
          episode: 59,
          chapter: 121,
          value: {
            it: 'Esaminatore per Greed Island',
            en: 'Greed Island examiner',
          },
        },
        {
          episode: 69,
          chapter: 160,
          value: {
            it: 'Caposquadra a Greed Island',
            en: 'Greed Island team leader',
          },
        },
        {
          episode: 73,
          chapter: 174,
          value: {
            it: 'Hunter ritirato da Greed Island',
            en: 'Hunter who has left Greed Island',
          },
        },
      ],
      log: {
        it: 'Accompagna Battera all’asta. Quando Gon e Killua si offrono di completare Greed Island, Battera lo chiama per valutarli. Gli basta osservare il loro Ren per rifiutarli: ritiene che nel gioco morirebbero.',
        en: 'He accompanies Battera to the auction. When Gon and Killua offer to clear Greed Island, Battera calls him to assess them. Watching their Ren is enough for him to reject them: he thinks they would die in the game.',
      },
      status: [{ episode: 59, chapter: 121, value: 'alive' }],
      affiliation: [
        {
          episode: 59,
          chapter: 121,
          value: { it: 'Al servizio di Battera', en: 'Working for Battera' },
        },
        {
          episode: 69,
          chapter: 160,
          value: {
            it: 'Al servizio di Battera; si allea con Gon per affrontare i pirati',
            en: 'Working for Battera; joins Gon’s alliance against the pirates',
          },
        },
        {
          episode: 72,
          chapter: 170,
          value: {
            it: 'Al servizio di Battera; tiene occupato il Boomer per permettere a Gon di prepararsi',
            en: 'Working for Battera; keeps the Bomber occupied so Gon can prepare',
          },
        },
        {
          episode: 73,
          chapter: 174,
          value: {
            it: 'Lascia Greed Island con la propria squadra e Battera',
            en: 'Leaves Greed Island with his team and Battera',
          },
        },
      ],
    },
    'puhat': {
      chronicle: greedIslandChronicles.puhat,
      relationships: greedIslandRelationships.puhat,
      role: [
        {
          episode: 60,
          chapter: 125,
          value: {
            it: 'Candidato per Greed Island',
            en: 'Greed Island applicant',
          },
        },
        {
          episode: 60,
          chapter: 126,
          source: 'chapter',
          value: { it: 'Giocatore di Greed Island', en: 'Greed Island player' },
        },
        {
          // Naming and hiring both occur in episode 60, but roles cannot
          // share an episode. Delay the anime role by one without moving
          // the manga pin or creating an episode/chapter anchor.
          episode: 61,
          chapter: 126,
          source: 'episode',
          value: { it: 'Giocatore di Greed Island', en: 'Greed Island player' },
        },
      ],
      log: {
        it: 'Resta seduto dietro Gon e Killua mentre gli altri candidati fanno la fila. Spiega che Battera non riempirà tutti i posti se non trova giocatori abbastanza capaci. Apprezza il ragionamento di Gon, poi si presenta e va a sostenere la prova.',
        en: 'He stays seated behind Gon and Killua while other applicants line up. He explains that Battera will leave places open if he cannot find capable enough players. He approves of Gon’s reasoning, then introduces himself and goes to take the test.',
      },
      status: [
        { episode: 60, chapter: 125, value: 'alive' },
        // Episode 64 shows the killing; 65 only recalls it.
        { episode: 64, chapter: 143, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 60,
          chapter: 126,
          value: { it: 'Al servizio di Battera', en: 'Working for Battera' },
        },
        // The group's leader is not named by this phase of #904.
        {
          episode: 61,
          chapter: 131,
          value: {
            it: 'Al servizio di Battera, in un’alleanza di giocatori',
            en: 'Working for Battera, in an alliance of players',
          },
        },
      ],
    },
  },
}

/** Named visited locations; their records carry the medium restrictions. */
export const GREED_ISLAND_PLACES: Record<
  string,
  PlaceDossier<HunterVocabulary>
> = {
  'limeiro': {
    form: 'city',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'Il castello, simbolo della città',
      en: "The castle, the city's symbol",
    },
    log: {
      it: 'Gon riceve un invito per ritirare l’ultima carta nel castello. Killua raggiunge la città con una carta di viaggio, poi torna dagli altri per condurli lì insieme.',
      en: 'Gon receives an invitation to collect the final card at the castle. Killua reaches the city with a Drift card, then returns to bring the others there together.',
    },
    filedHere: ['dwun', 'list'],
  },
  'dorias': {
    form: 'city',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'La torre merlata sopra le case',
      en: 'The battlemented tower above the houses',
    },
    log: {
      it: 'Gon, Killua e Biscuit scambiano carte nei pressi della città, poi entrano in un casinò. Killua usa i Dadi del Rischio per vincere alle slot machine e a poker; Biscuit lo ferma prima che rischi ancora.',
      en: 'Gon, Killua and Biscuit trade cards near the town, then enter a casino. Killua uses Risky Dice to win at the slots and at poker; Biscuit stops him before he takes another risk.',
    },
    filedHere: [],
  },
  'soufrabi': {
    form: 'port',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'Il faro sul promontorio',
      en: 'The lighthouse on the headland',
    },
    log: {
      it: 'Un gruppo di quindici giocatori arriva insieme per cercare una carta rara. Gli abitanti chiedono aiuto contro i pirati che occupano la città e indicano il loro nascondiglio.',
      en: 'Fifteen players arrive together to search for a rare card. The inhabitants ask for help against the pirates occupying the town and point out their hideout.',
    },
    filedHere: [],
  },
  'aiai': {
    form: 'city',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'Il cuore sospeso sopra la città',
      en: 'The heart floating above the city',
    },
    log: {
      it: 'Hisoka accompagna qui il gruppo. Gli abitanti propongono incontri da gioco romantico, ma Killua e Biscuit preferiscono riprendere la ricerca di compagni per affrontare i pirati.',
      en: 'Hisoka brings the group here. The inhabitants offer dating-game encounters, but Killua and Biscuit prefer to resume the search for teammates to face the pirates.',
    },
    filedHere: [],
  },
  'antokiba': {
    form: 'city',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'I manifesti dei premi e l’elenco delle gare mensili',
      en: 'The reward posters and the monthly contest list',
    },
    log: {
      it: 'Gon e Killua raggiungono la città dopo essere entrati nel gioco. Scoprono che il torneo del mese è una gara di morra cinese.',
      en: 'Gon and Killua reach the town after entering the game. They learn that the month’s tournament is a rock-paper-scissors contest.',
    },
    filedHere: ['genthru'],
  },
  'masadora': {
    form: 'city',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'Le torri tonde e a strisce della città',
      en: 'The city’s round, striped towers',
    },
    log: {
      it: 'Biscuit accompagna Gon e Killua in città. Invece di comprare gli incantesimi che i ragazzi vogliono, acquista attrezzi e li riporta tra le rocce per continuare l’allenamento.',
      en: 'Biscuit takes Gon and Killua into town. Instead of buying the spells the boys want, she buys tools and takes them back to the rocks to continue their training.',
    },
    filedHere: [],
  },
  'shiso-tree': {
    form: 'building',
    region: 'islands',
    arc: 'greed-island-arc',
    landmark: {
      it: 'La torre con la scala attorno al pilastro centrale',
      en: 'The tower with its stair round the central pillar',
    },
    log: {
      it: 'Gon arriva qui entrando a Greed Island e attende Killua. Una donna gli spiega le regole del gioco prima che esca sull’isola. La mappa indica il luogo come Albero Shiso.',
      en: 'Gon arrives here on entering Greed Island and waits for Killua. A woman explains the game’s rules before he steps out onto the island. The map labels the location Shiso Tree.',
    },
    filedHere: ['eta'],
  },
}
