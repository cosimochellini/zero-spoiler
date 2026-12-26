import { allied } from '~/data/series/one-piece/steps'

import type { OnePieceSaga } from './saga'
import { thrillerBarkChronicles } from './thriller-bark.chronicle'
import { thrillerBarkRelationships } from './thriller-bark.relationships'

/**
 * The Thriller Bark saga, episodes 326 to 384: a ghost ship, an island that
 * is a ship, and a skeleton who plays the violin.
 */

const STRAW_HATS = {
  it: 'Pirati di Cappello di Paglia',
  en: 'Straw Hat Pirates',
}

export const thrillerBark: OnePieceSaga = {
  name: { it: 'Saga di Thriller Bark', en: 'Thriller Bark Saga' },
  entries: [
    {
      id: 'thriller-bark-arc',
      kind: 'arc',
      revealedAtEpisode: 337,
      revealedAtChapter: 442,
      name: { it: 'Thriller Bark', en: 'Thriller Bark' },
      summary: {
        it: 'La ciurma apre un barile trovato alla deriva ed entra in una nebbia così fitta che di giorno sembra notte. Dalla nebbia esce una nave fantasma, e a bordo uno scheletro canta.',
        en: 'The crew opens a barrel found adrift and sails into a fog so thick that day looks like night. A ghost ship drifts out of it, and a skeleton is singing aboard.',
      },
      visual: { art: 'thriller-bark-arc', tint: 'lavender' },
    },
    {
      id: 'florian-triangle',
      kind: 'place',
      revealedAtEpisode: 337,
      revealedAtChapter: 442,
      // Kokoro warns of the Florian Triangle at 320, in the same breath as Fish-Man Island.
      nameSaidAt: 320,
      name: { it: 'Triangolo Florian', en: 'Florian Triangle' },
      summary: {
        it: 'Un tratto della Rotta Maggiore sotto una nebbia così fitta che il giorno sembra notte, dove ogni anno spariscono più di cento navi.',
        en: 'A stretch of the Grand Line under a fog so thick that day looks like night, where more than a hundred ships vanish every year.',
      },
      visual: { art: 'florian-triangle', tint: 'ice' },
    },
    {
      id: 'brook',
      kind: 'character',
      revealedAtEpisode: 339,
      revealedAtChapter: 443,
      name: { it: 'Brook', en: 'Brook' },
      // The star he has become after two years.
      shortNames: {
        add: [
          {
            episode: 517,
            chapter: 598,
            name: { it: 'Soul King', en: 'Soul King' },
          },
        ],
      },
      summary: {
        it: 'Uno scheletro con la permanente afro che suona il violino, chiede alle signore di mostrargli le mutandine e beve il tè con le buone maniere, molto tempo dopo essere morto.',
        en: 'A skeleton with an afro who plays the violin, asks ladies to show him their panties and takes his tea with good manners, long after he died.',
      },
      visual: { art: 'brook', tint: 'lavender' },
    },
    {
      id: 'perona',
      kind: 'character',
      // A ghost from 338 and named at 341, she is first seen whole at 343.
      revealedAtEpisode: 343,
      revealedAtChapter: 449,
      name: { it: 'Perona', en: 'Perona' },
      summary: {
        it: 'La principessa fantasma di Thriller Bark, con un ombrellino e un orso di peluche al seguito, i cui spettri fanno sentire chiunque tocchino indegno di vivere.',
        en: 'The ghost princess of Thriller Bark, a parasol and a stuffed bear in tow, whose spectres leave anyone they touch feeling unworthy of living.',
      },
      visual: { art: 'perona', tint: 'pink' },
    },
    {
      id: 'lola',
      kind: 'character',
      revealedAtEpisode: 345,
      revealedAtChapter: 455,
      name: { it: 'Laura', en: 'Lola' },
      summary: {
        it: 'Una sposa zombie con il velo impigliato nelle zanne di un cinghiale, che insegue Absalom per farsi sposare e non accetta un no.',
        en: 'A zombie bride whose veil hangs from a warthog’s tusks, who chases Absalom to make him marry her and will not take no for an answer.',
      },
      visual: { art: 'lola', tint: 'pink' },
    },
    {
      id: 'gecko-moria',
      kind: 'character',
      // Woken at 343 as a shape in the dark; his face and body are first
      // shown at 349, when his three officers stand before him.
      revealedAtEpisode: 349,
      revealedAtChapter: 455,
      // Named at 343, by the old man in the forest and in the title.
      nameSaidAt: 343,
      name: { it: 'Gekko Moria', en: 'Gecko Moria' },
      summary: {
        it: 'Il padrone di Thriller Bark, un gigante pallido con due corna e una fila di punti di sutura lungo il viso, che stacca le ombre alle persone con un paio di forbici e le mette dentro i morti.',
        en: 'The master of Thriller Bark, a pale giant with two horns and a row of stitches down his face, who cuts people’s shadows off with a pair of scissors and puts them into the dead.',
      },
      visual: { art: 'gecko-moria', tint: 'violet' },
    },
    {
      id: 'absalom',
      kind: 'character',
      // Invisible from 339 and named at 341, he is first seen at 343.
      revealedAtEpisode: 343,
      revealedAtChapter: 449,
      name: { it: 'Absalom', en: 'Absalom' },
      summary: {
        it: 'Un uomo dal lungo cappotto che diventa invisibile a comando, entra dove gli pare e richiama gli zombie del cimitero da sotto terra.',
        en: 'A man in a long coat who turns invisible at will, walks in wherever he likes, and calls the graveyard’s zombies up out of the ground.',
      },
      visual: { art: 'absalom', tint: 'wine' },
    },
    {
      id: 'hogback',
      kind: 'character',
      revealedAtEpisode: 340,
      revealedAtChapter: 452,
      name: { it: 'Hogback', en: 'Hogback' },
      summary: {
        it: 'Un chirurgo celebre sparito senza lasciare traccia, che vive in una villa nella foresta di Thriller Bark e dice di essere lì per studiare gli zombie.',
        en: 'A celebrated surgeon who vanished without a trace, living in a mansion in the forest of Thriller Bark, where he says he studies the zombies.',
      },
      visual: { art: 'hogback', tint: 'acid' },
    },
    {
      id: 'victoria-cindry',
      kind: 'character',
      revealedAtEpisode: 342,
      revealedAtChapter: 452,
      name: { it: 'Victoria Cindry', en: 'Victoria Cindry' },
      summary: {
        it: 'Una cameriera zombie dal viso cucito, che odia i piatti: li tira a un ospite sulla porta e serve il dolce senza.',
        en: 'A zombie maid with a stitched face who hates plates: she throws them at a guest on the doorstep and serves dessert without them.',
      },
      visual: { art: 'victoria-cindry', tint: 'ivory' },
    },
    {
      id: 'ryuma',
      kind: 'character',
      revealedAtEpisode: 345,
      revealedAtChapter: 462,
      name: { it: 'Ryuma', en: 'Ryuma' },
      summary: {
        it: 'Uno zombie vestito da samurai con una lama nera al fianco, così veloce che chi viene colpito se ne accorge solo qualche passo dopo.',
        en: 'A zombie dressed as a samurai with a black blade at his hip, so fast that whoever he strikes notices only a few steps later.',
      },
      visual: { art: 'ryuma', tint: 'ice' },
    },
    {
      id: 'oars',
      kind: 'character',
      revealedAtEpisode: 358,
      revealedAtChapter: 472,
      name: { it: 'Ozu', en: 'Oars' },
      summary: {
        it: 'Il cadavere di un gigante antico, alto quanto la villa e con due grandi corna sulla testa, che si rialza appena gli cuciono dentro un’ombra nuova.',
        en: 'The corpse of an ancient giant, as tall as the mansion, with two great horns on his head, which stands back up once a new shadow is sewn inside it.',
      },
      visual: { art: 'oars', tint: 'red' },
    },
    {
      id: 'yorki',
      kind: 'character',
      revealedAtEpisode: 380,
      // He gives his name on page 9; his illness and the parting follow (#2013).
      revealedAtChapter: 487,
      name: { it: 'Yooki', en: 'Yorki' },
      summary: {
        it: 'Il capitano che cinquant’anni fa portò nella Rotta Maggiore una ciurma di musicisti.',
        en: 'The captain who took a crew of musicians into the Grand Line fifty years ago.',
      },
      visual: { art: 'yorki', tint: 'teal' },
    },
    {
      id: 'hildon',
      kind: 'character',
      revealedAtEpisode: 339,
      revealedAtChapter: 444,
      name: { it: 'Hildon', en: 'Hildon' },
      summary: {
        it: 'Una creatura bendata con le ali da pipistrello e i canini da vampiro, che se ne sta appesa a testa in giù a un ramo e offre ai viaggiatori smarriti un passaggio in carrozza fino alla villa di un dottore.',
        en: 'A bandaged creature with a bat’s wings and a vampire’s fangs, who hangs upside down from a branch and offers lost travellers a carriage ride to a doctor’s mansion.',
      },
      visual: { art: 'hildon', tint: 'wine' },
    },
    {
      id: 'cerberus-thriller-bark',
      kind: 'character',
      revealedAtEpisode: 339,
      revealedAtChapter: 444,
      name: { it: 'Cerbero', en: 'Cerberus' },
      summary: {
        it: 'Un cane a tre teste, pieno di cuciture e bende, che sta all’ingresso dell’isola; una delle teste è di volpe, e non sopporta che glielo si faccia notare.',
        en: 'A three-headed dog, stitched and bandaged all over, posted at the entrance to the island; one of its heads is a fox’s, and it hates to have that pointed out.',
      },
      visual: { art: 'cerberus-thriller-bark', tint: 'red' },
    },
    {
      id: 'buhichuck',
      kind: 'character',
      revealedAtEpisode: 341,
      revealedAtChapter: 447,
      name: { it: 'Grunfchuck', en: 'Buhichuck' },
      summary: {
        it: 'Una testa di maiale appesa come un trofeo alla parete della sala da pranzo, con due spade sotto il mento, che a un tratto si mette a ridere e annuncia di essere il capo degli zombie della stanza.',
        en: 'A pig’s head mounted like a trophy on the dining-room wall, two swords hanging beneath its chin, which suddenly starts laughing and announces that it leads the zombies of the room.',
      },
      visual: { art: 'buhichuck', tint: 'flamingo' },
    },
    {
      id: 'thriller-bark',
      kind: 'place',
      revealedAtEpisode: 343,
      revealedAtChapter: 449,
      name: { it: 'Thriller Bark', en: 'Thriller Bark' },
      summary: {
        it: 'La nave pirata più grande del mondo, un’isola con una villa, una foresta di alberi morti e un cimitero, chiusa da un portale a forma di bocca.',
        en: 'The largest pirate ship in the world, an island with a mansion, a forest of dead trees and a graveyard, shut in behind a gate shaped like a mouth.',
      },
      visual: { art: 'thriller-bark', tint: 'violet' },
    },
    {
      id: 'kumashi',
      kind: 'character',
      revealedAtEpisode: 345,
      revealedAtChapter: 451,
      name: { it: 'Kumacy', en: 'Kumashi' },
      summary: {
        it: 'Un enorme orsacchiotto di pezza rattoppato, con una mascherina da chirurgo sulla bocca, che esegue gli ordini di Perona e viene sgridato ogni volta che apre bocca, perché la sua voce è troppo profonda per essere carina.',
        en: 'A huge patchwork teddy bear with a surgical mask over his mouth, who carries out Perona’s orders and is scolded every time he opens it, because his voice is far too deep to be cute.',
      },
      visual: { art: 'kumashi', tint: 'azure' },
    },
    {
      id: 'john',
      kind: 'character',
      revealedAtEpisode: 345,
      revealedAtChapter: 455,
      // Kept at 455, past his debut chapter: it holds chapters 451 to 454 at
      // episode 344, and lowering it needs its own check of what they reach.
      name: { it: 'John', en: 'John' },
      summary: {
        it: 'Un capitano pirata famigerato in vita, rialzato dalla tomba come zombie con due spade ancora conficcate nella pancia, che si trascina dietro agli altri tra un singhiozzo e un sorso dalla bottiglia.',
        en: 'A pirate captain notorious in life, raised from the grave as a zombie with two swords still stuck in his belly, who shuffles after the others hiccuping over his bottle.',
      },
      visual: { art: 'john', tint: 'vermilion' },
    },
    {
      id: 'jigoro',
      kind: 'character',
      revealedAtEpisode: 346,
      revealedAtChapter: 452,
      name: { it: 'Jigoro', en: 'Jigoro' },
      summary: {
        it: 'Un general zombie coperto di cicatrici che maneggia le sciabole con le tecniche e con le parole di Zoro, ma quando gli chiedono chi sia risponde con un nome tutto suo.',
        en: 'A General Zombie covered in scars who swings his sabres with Zoro’s techniques and Zoro’s words, yet answers with a name of his own when asked who he is.',
      },
      visual: { art: 'jigoro', tint: 'sand' },
    },
    {
      id: 'tararan',
      kind: 'character',
      revealedAtEpisode: 349,
      revealedAtChapter: 456,
      name: { it: 'Tararan', en: 'Tararan' },
      summary: {
        it: 'Uno zombie gigantesco, metà scimmia e metà ragno, che spara ragnatele dai palmi delle mani e comanda uno sciame di topi-ragno che non si lascia sfuggire nessuna preda.',
        en: 'A gigantic zombie, half monkey and half spider, who shoots webs from the palms of his hands and commands a swarm of spider mice that never lets its prey get away.',
      },
      visual: { art: 'tararan', tint: 'yellow' },
    },
    {
      id: 'gyoro-nin-and-bao',
      kind: 'character',
      revealedAtEpisode: 350,
      revealedAtChapter: 486,
      name: { it: 'Gyoro, Nin e Bao', en: 'Gyoro, Nin and Bao' },
      summary: {
        it: 'Tre piccoli zombie al servizio di Moria, uno spadaccino con un occhio solo, un arciere e uno con un secchio per testa, che lo svegliano con una freccia e corrono da lui con ogni notizia.',
        en: 'Three little zombies who wait on Moria, a one-eyed swordsman, an archer and one with a bucket for a head, who wake him with an arrow and run to him with every piece of news.',
      },
      visual: { art: 'gyoro-nin-and-bao', tint: 'orange' },
    },
    {
      id: 'risky-brothers',
      kind: 'character',
      revealedAtEpisode: 370,
      revealedAtChapter: 476,
      name: { it: 'Fratelli Risky', en: 'Risky Brothers' },
      // Ordinary words (the Nyaban Brothers).
      shortNames: { drop: ['Brothers', 'Fratelli'] },
      summary: {
        it: 'Due pirati, uno basso e mascherato e uno alto e allampanato, che vivono senza ombra nella foresta di Thriller Bark e intanto collezionano quelle degli altri.',
        en: 'Two pirates, one short and masked and one tall and lanky, who live without their shadows in the forest of Thriller Bark, collecting other people’s in the meantime.',
      },
      visual: { art: 'risky-brothers', tint: 'azure' },
    },
    {
      id: 'spoil',
      kind: 'character',
      revealedAtEpisode: 375,
      revealedAtChapter: 483,
      // Only the anime names him; 483 is the chapter episode 375 adapts, by
      // the rule for anime-only names in `~/data/series/one-piece/entities`.
      name: { it: 'Spoil', en: 'Spoil' },
      summary: {
        it: 'Un vecchio così magro e segnato dalle cicatrici che tutti lo prendono per uno zombie, che ha girato la foresta di Thriller Bark con una lanterna finché gli è mancata l’ombra.',
        en: 'An old man so thin and scarred that everyone takes him for a zombie, who walked the Thriller Bark forest with a lantern for as long as his shadow was missing.',
      },
      visual: { art: 'spoil', tint: 'yellow' },
    },
  ],

  dossiers: {
    'brook': {
      relationships: thrillerBarkRelationships.brook,
      chronicle: thrillerBarkChronicles.brook,
      role: { it: 'Musicista', en: 'Musician' },
      log: {
        it: 'Ha vagato a lungo su una nave fantasma in un mare senza sole, senza compagni e senza ombra. È morto una volta e il suo frutto lo ha riportato indietro, ma il corpo che ha ritrovato era già solo ossa. Chiede alla navigatrice di mostrargli le mutandine, poi accetta su due piedi l’invito di Rufy a unirsi alla ciurma.',
        en: 'He drifted for a long time on a ghost ship in a sunless sea, with no crew and no shadow. He died once and his fruit brought him back, but the body he found again was already bare bones. He asks the navigator to show him her panties, then accepts Luffy’s invitation to join the crew on the spot.',
      },
      status: [
        { episode: 339, chapter: 443, value: 'alive' },
        // Episode 820 adapts chapter 853: Big Mom beats him in the Room of
        // Treasure and keeps hold of him (#2294).
        { episode: 820, chapter: 853, value: 'captured' },
        // Episode 823 adapts chapter 855: Nami and Jinbe get him out from
        // under her while she sleeps.
        { episode: 823, chapter: 855, value: 'alive' },
        // Episode 1177 adapts chapter 1147, where he is bound in Gunko's
        // arrows when she asks him to write music for her forever (#1554).
        // She loosens them herself in chapter 1173, past the last aired episode.
        { episode: 1177, chapter: 1147, value: 'captured' },
      ],
      affiliation: [
        // Chapter 443 and episode 338: once a pirate, he saw his crew die.
        {
          episode: 339,
          chapter: 443,
          factions: ['independent'],
          value: {
            it: 'Nessuna: un tempo pirata, unico rimasto della sua ciurma',
            en: 'None: once a pirate, the last of his crew',
          },
        },
        // His infobox cites the crew to chapter 487, episode 379 (#2329).
        // Chapter 486 already names it, but nothing shows that episode 378 does.
        {
          episode: 379,
          chapter: 487,
          factions: ['rumbar-pirates'],
          value: { it: 'Pirati Rumbar, un tempo', en: 'Rumbar Pirates, once' },
        },
        // Luffy takes him on in chapter 489, episode 381.
        {
          episode: 381,
          chapter: 489,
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
      // His infobox cites it to chapter 487 (page 9), episode 379. In chapter
      // 443 he only says that Thriller Bark is from there (#2329).
      origin: [
        {
          episode: 379,
          chapter: 487,
          value: { it: 'West Blue', en: 'West Blue' },
        },
      ],
      epithet: [{ episode: 517, value: { it: 'Soul King', en: 'Soul King' } }],
      devilFruit: [{ episode: 339, value: ['revive-revive-fruit'] }],
      bounty: [
        { episode: 381, value: 33_000_000 },
        { episode: 746, value: 83_000_000 },
        { episode: 1086, value: 383_000_000 },
      ],
    },
    'perona': {
      chronicle: thrillerBarkChronicles.perona,
      relationships: thrillerBarkRelationships.perona,
      role: { it: 'Principessa fantasma', en: 'Ghost princess' },
      log: {
        it: 'I fantasmi che vagano per Thriller Bark, attraverso i muri e le persone, sono suoi, e grazie a loro vede quello che succede sull’isola: chi viene attraversato da un fantasma si accascia a terra, dispiaciuto di essere al mondo. Quando loro sono in giro, anche lei è in giro con loro. Comanda un reparto di zombie dell’isola, e nelle sue stanze la serve un grosso orso rattoppato.',
        en: 'The ghosts that drift through Thriller Bark, through walls and through people, are hers, and she sees through them what goes on across the island: whoever a ghost passes through drops to the floor, sorry to be alive. While they are out, she is out with them. She commands a unit of the island’s zombies, and a big patchwork bear waits on her in her rooms.',
      },
      status: [{ episode: 343, chapter: 449, value: 'alive' }],
      affiliation: [
        {
          episode: 343,
          chapter: 452,
          factions: ['independent'],
          value: { it: 'Thriller Bark', en: 'Thriller Bark' },
        },
        {
          // One of Moria's officers in chapter 455, pages 11-13, which
          // episode 349 adapts.
          episode: 349,
          chapter: 455,
          factions: ['thriller-bark-pirates'],
          value: { it: 'Pirati di Thriller Bark', en: 'Thriller Bark Pirates' },
        },
      ],
      epithet: [
        {
          episode: 343,
          value: { it: 'Principessa Fantasma', en: 'Ghost Princess' },
        },
      ],
      devilFruit: [
        { episode: 356, chapter: 461, value: ['hollow-hollow-fruit'] },
      ],
    },
    'lola': {
      relationships: thrillerBarkRelationships.lola,
      role: [
        {
          episode: 345,
          chapter: 455,
          value: { it: 'Sposa zombie', en: 'Zombie bride' },
        },
        // The real Lola, captain of the Rolling Pirates, in chapter 476, the
        // pair of her status.
        {
          episode: 370,
          chapter: 476,
          value: {
            it: 'Capitano dei Pirati Rolling',
            en: 'Captain of the Rolling Pirates',
          },
        },
      ],
      log: {
        it: 'Si aggira per la villa con l’abito da sposa addosso e il velo fermato tra le zanne, e vuole sposare Absalom. Lui le dice che ha scelto Nami. Laura non si arrende: parte a caccia della rivale, con la forza di un cinghiale sotto il velo.',
        en: 'She wanders the mansion in a wedding dress, her veil caught between two tusks, and wants to marry Absalom. He tells her that he has chosen Nami. Lola does not give up: she sets off to hunt down her rival, a warthog’s strength under the veil.',
      },
      // The zombie carries someone's shadow, and whose is not known until the
      // real Lola comes on at 370, which adapts chapter 476.
      status: [
        { episode: 345, chapter: 455, value: 'unknown' },
        { episode: 370, chapter: 476, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 370,
          chapter: 476,
          factions: ['rolling-pirates'],
          value: {
            it: 'Pirati Rolling, capitano',
            en: 'Rolling Pirates, captain',
          },
        },
        // She recognises Spoil, the association’s chairman (#2013).
        {
          episode: 375,
          chapter: 483,
          factions: ['rolling-pirates', 'thriller-bark-victims-association'],
          value: {
            it: 'Pirati Rolling, capitano; Associazione vittime del furto d’ombra',
            en: 'Rolling Pirates, captain; Thriller Bark Victims’ Association',
          },
        },
        // Revealed as Big Mom's daughter in chapter 835, page 19, which
        // episode 797 adapts.
        {
          episode: 797,
          chapter: 835,
          factions: [
            'rolling-pirates',
            'thriller-bark-victims-association',
            'charlotte-family',
          ],
          value: {
            it: 'Pirati Rolling, capitano; figlia di Big Mom, famiglia Charlotte; Associazione vittime del furto d’ombra',
            en: 'Rolling Pirates, captain; Big Mom’s daughter, Charlotte family; Thriller Bark Victims’ Association',
          },
        },
      ],
      origin: [
        {
          episode: 797,
          chapter: 835,
          value: { it: 'Totto Land', en: 'Totto Land' },
        },
      ],
      epithet: [
        { episode: 370, value: { it: 'La Proponente', en: 'the Proposer' } },
      ],
    },
    'gecko-moria': {
      relationships: thrillerBarkRelationships['gecko-moria'],
      chronicle: thrillerBarkChronicles['gecko-moria'],
      role: { it: 'Padrone di Thriller Bark', en: 'Master of Thriller Bark' },
      log: {
        it: 'Governa la nave-isola dall’albero maestro, con un esercito di cadaveri cuciti che si muovono grazie alle ombre rubate ai vivi. Afferra un’ombra dal pavimento, la stacca con un paio di forbici e il suo padrone perde i sensi; chi resta senza ombra svanisce alla prima luce del sole. Fa parte della Flotta dei Sette, e ai suoi ufficiali dice quanto vuole diventare Re dei Pirati.',
        en: 'He rules the island-ship from its main mast, with an army of stitched corpses that move with shadows taken from the living. He grabs a shadow off the floor, cuts it loose with a pair of scissors, and its owner falls unconscious; whoever lives on without one vanishes in the first sunlight. He sits among the Seven Warlords, and tells his officers how badly he wants to be Pirate King.',
      },
      // Episode 349 adapts chapter 455, where he is first seen whole.
      status: [
        { episode: 349, chapter: 455, value: 'alive' },
        // Episode 509 adapts chapter 592, where Perona cries over the
        // newspaper that says he died in the war, and Mihawk doubts it.
        { episode: 509, chapter: 592, value: 'presumed-dead' },
        // Episode 917 adapts chapter 925, where Perona reads that he is
        // alive and he raids Hachinosu looking for Absalom.
        { episode: 917, chapter: 925, value: 'alive' },
        // Episode 1113 adapts chapter 1080, where Perona frees Koby so he
        // will free Moria, locked up for turning Blackbeard down.
        { episode: 1113, chapter: 1080, value: 'imprisoned' },
        // Episode 1156 adapts chapter 1126, where Blackbeard learns that he
        // has escaped.
        { episode: 1156, chapter: 1126, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 349,
          chapter: 455,
          factions: ['thriller-bark-pirates', 'warlords'],
          value: {
            it: 'Pirati di Thriller Bark, capitano; Flotta dei Sette',
            en: 'Thriller Bark Pirates, captain; Seven Warlords of the Sea',
          },
        },
        // Doflamingo tells him the government has dropped him from the
        // Warlords, too weak to keep the title: 490 (chapter 581 p.17). No
        // page has his crew end: chapter 925 still names it with him (#2013).
        {
          episode: 490,
          chapter: 581,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Pirati di Thriller Bark, capitano; ex membro della Flotta dei Sette',
            en: 'Thriller Bark Pirates, captain; former Warlord',
          },
        },
      ],
      devilFruit: [
        { episode: 349, chapter: 455, value: ['shadow-shadow-fruit'] },
      ],
      bounty: [{ episode: 917, value: 320_000_000 }],
    },
    'absalom': {
      chronicle: thrillerBarkChronicles.absalom,
      relationships: thrillerBarkRelationships.absalom,
      role: { it: 'Generale degli zombie', en: 'General of the zombies' },
      log: {
        it: 'Senza farsi vedere trattiene cinque pirati sulla loro nave, poi sorprende una ragazza nel bagno della villa e le annuncia che sarà la sua sposa. Al cimitero richiama i soldati zombie fuori dalle tombe, e si lascia vedere solo quando sono in piedi. Loro scandiscono il suo nome e, nello stesso fiato, gli danno del pervertito.',
        en: 'Unseen, he holds five pirates back on their own ship, then corners a woman in the mansion bath and tells her she will be his bride. In the graveyard he calls the zombie soldiers up out of their graves, and lets himself be seen only once they are standing. They chant his name, and in the same breath they call him a pervert.',
      },
      status: [
        { episode: 343, chapter: 449, value: 'alive' },
        // Episode 917 adapts chapter 925, where Moria finds Shiryu turning
        // invisible with his fruit and learns he was killed for it.
        { episode: 917, chapter: 925, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 343,
          chapter: 452,
          factions: ['independent'],
          value: {
            it: 'Thriller Bark, generale dei soldati zombie',
            en: 'Thriller Bark, general of the zombie soldiers',
          },
        },
        {
          // One of Moria's officers in chapter 455, pages 11-13, which
          // episode 349 adapts.
          episode: 349,
          chapter: 455,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Pirati di Thriller Bark, generale dei soldati zombie',
            en: 'Thriller Bark Pirates, general of the zombie soldiers',
          },
        },
      ],
      epithet: [
        { episode: 343, value: { it: 'Il Cimitero', en: 'the Graveyard' } },
      ],
      devilFruit: [
        { episode: 359, chapter: 464, value: ['clear-clear-fruit'] },
      ],
    },
    'hogback': {
      chronicle: thrillerBarkChronicles.hogback,
      relationships: thrillerBarkRelationships.hogback,
      role: { it: 'Chirurgo', en: 'Surgeon' },
      log: {
        it: 'Era un chirurgo famoso in tutto il mondo, poi è sparito senza spiegazioni. Lo si ritrova in una villa nella foresta di Thriller Bark, con una cameriera che odia i piatti. Dice di essere lì per studiare gli zombie, ma il suo laboratorio, avverte, non deve vederlo nessuno.',
        en: 'He was a surgeon known across the world, and then he vanished without explanation. He turns up in a mansion in the forest of Thriller Bark, with a maid who hates plates. He says he is there to study the zombies, but nobody, he warns, may ever see his laboratory.',
      },
      status: [{ episode: 340, value: 'alive' }],
      affiliation: [
        {
          episode: 340,
          value: {
            it: 'Thriller Bark, chirurgo',
            en: 'Thriller Bark, surgeon',
          },
        },
        {
          // One of Moria's officers in chapter 455, pages 11-13, which
          // episode 349 adapts.
          episode: 349,
          chapter: 455,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Pirati di Thriller Bark, chirurgo',
            en: 'Thriller Bark Pirates, surgeon',
          },
        },
      ],
      epithet: [
        {
          episode: 340,
          value: { it: 'Il Chirurgo Geniale', en: 'the Genius Surgeon' },
        },
      ],
    },
    'victoria-cindry': {
      relationships: thrillerBarkRelationships['victoria-cindry'],
      role: { it: 'Cameriera zombie', en: 'Zombie maid' },
      log: {
        it: 'Accoglie gli ospiti della villa tirando piatti a uno di loro, e il dolce lo serve senza piattini, perché i piatti li odia. Le cuciture le attraversano il viso e le braccia. Risponde al chirurgo con una voce piatta, e spera che la sua ultima creatura sia un fallimento. In vita era un’attrice famosa, morta cadendo dal palcoscenico.',
        en: 'She greets the mansion’s guests by throwing plates at one of them, and serves dessert without any, because she hates plates. Stitches cross her face and her arms. She answers the surgeon in a flat voice, and hopes his latest creature will be a failure. In life she was a famous actress, who died in a fall from the stage.',
      },
      status: [{ episode: 342, value: 'deceased' }],
      affiliation: [
        {
          episode: 342,
          value: {
            it: 'Thriller Bark, cameriera zombie; un tempo attrice di teatro',
            en: 'Thriller Bark, zombie maid; once a stage actress',
          },
        },
        // Moria’s Shadow’s Asgard takes back every shadow (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo cameriera zombie dei Pirati di Thriller Bark; in vita attrice di teatro',
            en: 'Once a zombie maid of the Thriller Bark Pirates; in life a stage actress',
          },
        },
      ],
    },
    'ryuma': {
      chronicle: thrillerBarkChronicles.ryuma,
      relationships: thrillerBarkRelationships.ryuma,
      role: { it: 'Generale zombie', en: 'Zombie general' },
      log: {
        it: 'È un Generale Zombie, di un altro livello, dice Hogback, rispetto agli zombie che la ciurma ha incontrato finora: il corpo di un samurai del Paese di Wano, riportato in piedi dopo la morte. Una leggenda tramandata da secoli racconta che abbatté un drago volante. Porta una lama nera al fianco, e ride e si comporta proprio come lo scheletro che la ciurma ha incontrato in mare.',
        en: 'He is a General Zombie, on another level, Hogback says, from the zombies the crew has met so far: the body of a samurai from Wano Country, brought back to his feet after death. A legend handed down for centuries says that he cut down a flying dragon. He carries a black blade at his hip, and he laughs and behaves very much like the skeleton the crew met at sea.',
      },
      status: [{ episode: 345, value: 'deceased' }],
      affiliation: [
        {
          episode: 345,
          value: {
            it: 'Thriller Bark, generale zombie; un tempo samurai di Wano',
            en: 'Thriller Bark, zombie general; once a samurai of Wano',
          },
        },
        // He loses to Zoro, and Brook’s shadow leaves him (#2013).
        {
          episode: 362,
          chapter: 467,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo generale zombie dei Pirati di Thriller Bark; in vita samurai di Wano',
            en: 'Once a zombie general of the Thriller Bark Pirates; in life a samurai of Wano',
          },
        },
        // Hyogoro names him Ushimaru’s ancestor (#2017).
        {
          episode: 1046,
          chapter: 1023,
          factions: ['shimotsuki-family', 'thriller-bark-pirates'],
          value: {
            it: 'Famiglia Shimotsuki, samurai di Wano; un tempo generale zombie dei Pirati di Thriller Bark',
            en: 'Shimotsuki family, samurai of Wano; once a zombie general of the Thriller Bark Pirates',
          },
        },
      ],
      origin: [
        { episode: 345, value: { it: 'Paese di Wano', en: 'Wano Country' } },
      ],
      epithet: [
        // Told on Oihagi Bridge in Wano: chapter 937 (p. 7), episode 933.
        {
          episode: 933,
          chapter: 937,
          value: { it: 'Il Dio della Spada', en: 'the Sword God' },
        },
      ],
    },
    'oars': {
      chronicle: thrillerBarkChronicles.oars,
      relationships: thrillerBarkRelationships.oars,
      role: { it: 'Zombie speciale', en: 'Special zombie' },
      log: {
        it: 'È il pezzo più grosso della collezione del padrone dell’isola: un gigante morto da secoli, tenuto in una cella di ghiaccio finché non arriva l’ombra giusta da mettergli dentro. Quando si rialza sfonda con un pugno la parete della cella, e ha la testa di un bambino che scopre il mondo. Le leggende dicono che in vita trascinasse i continenti.',
        en: 'He is the largest piece in the island master’s collection: a giant dead for centuries, kept in an ice cellar until the right shadow comes along to put inside him. Once he stands he punches through the freezer wall, and he has the mind of a child discovering the world. The legends say that in life he dragged continents about.',
      },
      status: [{ episode: 358, chapter: 472, value: 'deceased' }],
      affiliation: [
        {
          episode: 358,
          chapter: 472,
          value: {
            it: 'Thriller Bark, zombie speciale',
            en: 'Thriller Bark, special zombie',
          },
        },
        // Moria’s Shadow’s Asgard pulls Luffy’s shadow out of him (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo zombie speciale dei Pirati di Thriller Bark',
            en: 'Once a special zombie of the Thriller Bark Pirates',
          },
        },
      ],
      epithet: [
        {
          episode: 358,
          value: {
            it: 'Il Trascinatore di Continenti',
            en: 'the Continent Puller',
          },
        },
      ],
    },
    'yorki': {
      relationships: thrillerBarkRelationships.yorki,
      role: [
        {
          episode: 380,
          chapter: 487,
          value: {
            it: 'Capitano dei Pirati Rumbar',
            en: 'Rumbar Pirates captain',
          },
        },
        // The crew is buried; Brook says that he was its captain later on.
        {
          episode: 381,
          chapter: 489,
          value: {
            it: 'Ex capitano dei Pirati Rumbar',
            en: 'Former captain of the Rumbar Pirates',
          },
        },
      ],
      log: {
        it: 'Guidava i Pirati Rumbar, una ciurma che cantava in ogni occasione e voleva far sorridere i bambini che piangono. Poi si ammalò, e per non contagiare gli altri ordinò a chi era sano di proseguire su un’altra nave. Prima di separarsi chiese a Brook di suonare la sua canzone preferita.',
        en: 'He led the Rumbar Pirates, a crew that sang at every chance and wanted to make crying children smile. Then he fell ill, and so as not to infect the others he ordered those still healthy to go on aboard another ship. Before they parted he asked Brook to play his favourite song.',
      },
      status: [{ episode: 380, chapter: 487, value: 'unknown' }],
      affiliation: [
        {
          episode: 380,
          chapter: 487,
          factions: ['rumbar-pirates'],
          value: {
            it: 'Pirati Rumbar, capitano',
            en: 'Rumbar Pirates, captain',
          },
        },
        {
          episode: 381,
          chapter: 489,
          value: {
            it: 'Ex capitano dei Pirati Rumbar',
            en: 'Former captain of the Rumbar Pirates',
          },
        },
      ],
      origin: [
        {
          episode: 380,
          chapter: 487,
          value: { it: 'West Blue', en: 'West Blue' },
        },
      ],
      epithet: [
        { episode: 380, chapter: 487, value: { it: 'Calico', en: 'Calico' } },
      ],
    },
    'hildon': {
      relationships: thrillerBarkRelationships.hildon,
      chronicle: thrillerBarkChronicles.hildon,
      role: { it: 'Guida per la villa', en: 'Guide to the mansion' },
      log: {
        it: 'Appeso a un ramo, trova tre pirati appena sbarcati che si nascondono da un cane a tre teste, e offre loro un passaggio in carrozza fino alla villa di un celebre dottore. Sopra l’occhio destro ha un numero impresso.',
        en: 'Hanging from a branch, he finds three newly landed pirates hiding from a three-headed dog, and offers them a carriage ride to the mansion of a celebrated doctor. A number is stamped above his right eye.',
      },
      status: [
        { episode: 339, value: 'unknown' },
        // Episode 343 adapts chapter 449: Moria's zombies are the dead, brought
        // back with stolen shadows.
        { episode: 343, chapter: 449, value: 'deceased' },
      ],
      affiliation: [
        { episode: 339, value: { it: 'Thriller Bark', en: 'Thriller Bark' } },
        {
          episode: 348,
          value: {
            it: 'Thriller Bark, messaggero di Gekko Moria',
            en: 'Thriller Bark, Gecko Moria’s messenger',
          },
        },
        // Moria’s Shadow’s Asgard takes back every shadow (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo messaggero di Gekko Moria nei Pirati di Thriller Bark',
            en: 'Once Gecko Moria’s messenger in the Thriller Bark Pirates',
          },
        },
      ],
    },
    'cerberus-thriller-bark': {
      relationships: thrillerBarkRelationships['cerberus-thriller-bark'],
      chronicle: thrillerBarkChronicles['cerberus-thriller-bark'],
      role: { it: 'Cane da guardia', en: 'Guard dog' },
      log: {
        it: 'Sta all’ingresso dell’isola, e insegue tre pirati appena sbarcati su per una scalinata fino alla foresta. Due teste sono di cane e la terza di volpe: Chopper glielo fa notare, e questo lo fa solo arrabbiare di più. Quando i tre si nascondono su un albero, li perde e continua a cercarli.',
        en: 'It stands at the entrance to the island, and chases three newly landed pirates up a flight of stairs and into the forest. Two of its heads are a dog’s and the third is a fox’s: Chopper points this out, which only makes it angrier. When the three hide up a tree, it loses them and goes on looking.',
      },
      status: [
        { episode: 339, value: 'unknown' },
        // Episode 343 adapts chapter 449: Moria's zombies are the dead, brought
        // back with stolen shadows.
        { episode: 343, chapter: 449, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 339,
          value: {
            it: 'Thriller Bark, guardiano dell’ingresso',
            en: 'Thriller Bark, guard of the entrance',
          },
        },
        // Moria’s Shadow’s Asgard takes back every shadow (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo guardiano dell’ingresso per i Pirati di Thriller Bark',
            en: 'Once guard of the entrance for the Thriller Bark Pirates',
          },
        },
      ],
    },
    'buhichuck': {
      chronicle: thrillerBarkChronicles.buhichuck,
      role: {
        it: 'Capo degli zombie della sala da pranzo',
        en: 'Leader of the dining-room zombies',
      },
      log: {
        it: 'Per tutta una cena resta appeso alla parete come un trofeo di caccia qualunque. Quando i ritratti e il tappeto prendono vita intorno agli ospiti, ride e si proclama capo degli zombie della stanza. Il tappeto di pelle d’orso viene trafitto e si avventa su Usop.',
        en: 'Through a whole dinner he hangs on the wall like any hunting trophy. When the portraits and the rug come to life around the guests, he laughs and declares himself the leader of the zombies in the room. The bear-skin rug is stabbed and goes for Usopp.',
      },
      status: [{ episode: 341, chapter: 447, value: 'deceased' }],
      affiliation: [
        {
          episode: 341,
          chapter: 452,
          value: {
            it: 'Villa di Hogback, capo degli zombie della sala da pranzo',
            en: 'Hogback’s mansion, leader of the dining-room zombies',
          },
        },
        {
          episode: 344,
          value: {
            it: 'Zombie a sorpresa, capo della sala da pranzo',
            en: 'Surprise Zombies, leader in the dining room',
          },
        },
        // Moria’s Shadow’s Asgard takes back every shadow (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo capo degli zombie della sala da pranzo dei Pirati di Thriller Bark',
            en: 'Once leader of the dining-room zombies of the Thriller Bark Pirates',
          },
        },
      ],
    },
    'kumashi': {
      relationships: thrillerBarkRelationships.kumashi,
      chronicle: thrillerBarkChronicles.kumashi,
      role: { it: 'Servitore di Perona', en: 'Perona’s servant' },
      log: {
        it: 'Dà il bentornato a Perona quando i suoi fantasmi rientrano alla villa, e lei gli risponde di stare zitto: un orso con quell’aspetto non ha il diritto di avere una voce così profonda. Esegue i suoi ordini, e viene sgridato ogni volta che risponde a voce alta. Quando lei parte per la nave dei pirati, la saluta con la zampa.',
        en: 'He welcomes Perona home when her ghosts drift back to the mansion, and she answers by telling him to be quiet: a bear who looks like him has no business with such a deep voice. He takes her orders, and is scolded whenever he answers aloud. When she leaves for the pirates’ ship, he waves her goodbye.',
      },
      status: [
        { episode: 345, chapter: 451, value: 'unknown' },
        // Episode 348 adapts chapter 454: the trio realise he is a zombie.
        { episode: 348, chapter: 454, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 345,
          chapter: 451,
          value: {
            it: 'Thriller Bark, servitore di Perona',
            en: 'Thriller Bark, Perona’s servant',
          },
        },
        // Sogeking’s salt drives the borrowed shadow out of him (#2013).
        {
          episode: 360,
          chapter: 465,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo servitore di Perona nei Pirati di Thriller Bark',
            en: 'Once Perona’s servant in the Thriller Bark Pirates',
          },
        },
      ],
    },
    'john': {
      relationships: thrillerBarkRelationships.john,
      chronicle: thrillerBarkChronicles.john,
      role: { it: 'Generale zombie', en: 'Zombie general' },
      log: {
        it: 'Absalom lo richiama da sotto terra insieme agli altri generali per la caccia notturna, e lui è l’ultimo a passare dalla porta, con il singhiozzo e una bottiglia che non molla mai. Absalom gli ricorda che da vivo era un pirata famigerato, e si dispera nel vedere che cosa ne è rimasto. Sotto la giacca da capitano, due spade gli sono ancora conficcate nella pancia.',
        en: 'Absalom calls him up out of the ground with the other generals for the night hunt, and he is the last one through the door, hiccuping over a bottle he never puts down. Absalom reminds him that he was a notorious pirate while he lived, and despairs at what is left of him. Under his captain’s coat, two swords are still stuck in his belly.',
      },
      status: [{ episode: 345, chapter: 455, value: 'deceased' }],
      affiliation: [
        {
          episode: 345,
          chapter: 455,
          value: {
            it: 'Thriller Bark, generale zombie; un tempo pirata famigerato',
            en: 'Thriller Bark, zombie general; once a notorious pirate',
          },
        },
        // Moria’s Shadow’s Asgard takes back every shadow (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo generale zombie dei Pirati di Thriller Bark; in vita pirata famigerato',
            en: 'Once a zombie general of the Thriller Bark Pirates; in life a notorious pirate',
          },
        },
        // Sengoku counts him in the crew (#2017).
        {
          episode: 958,
          chapter: 957,
          factions: ['thriller-bark-pirates', 'rocks-pirates'],
          value: {
            it: 'Un tempo generale zombie dei Pirati di Thriller Bark; in vita pirata famigerato, un tempo dei Pirati Rocks',
            en: 'Once a zombie general of the Thriller Bark Pirates; in life a notorious pirate, once of the Rocks Pirates',
          },
        },
      ],
      epithet: [
        { episode: 345, value: { it: 'Capitano John', en: 'Captain John' } },
      ],
    },
    'spoil': {
      relationships: thrillerBarkRelationships.spoil,
      chronicle: thrillerBarkChronicles.spoil,
      role: {
        it: 'Presidente dell’associazione delle vittime',
        en: 'Chairman of the Victims’ Association',
      },
      log: {
        it: 'Quando vede una manciata di pirati stendere gli zombie del cimitero, esce dal buio e li supplica di battere l’uomo che gli ha rubato l’ombra, Moria della Flotta dei Sette. Li avverte che chi resta senza ombra brucia alla luce del sole e che l’isola è in realtà una nave gigantesca. Tutti lo hanno preso per uno zombie, ma è soltanto una delle vittime di Moria, un vecchio pieno di cicatrici.',
        en: 'When he sees a handful of pirates flatten the graveyard zombies, he steps out of the dark and begs them to beat the man who stole his shadow, Moria of the Seven Warlords. He warns them that anyone left without a shadow burns in the sunlight, and that the island is really a gigantic ship. Everyone took him for a zombie, but he is only one of Moria’s victims, an old man covered in scars.',
      },
      status: [{ episode: 375, chapter: 483, value: 'alive' }],
      affiliation: [
        {
          episode: 375,
          chapter: 483,
          factions: ['thriller-bark-victims-association'],
          value: {
            it: 'Associazione vittime del furto d’ombra, presidente',
            en: 'Thriller Bark Victims’ Association, chairman',
          },
        },
      ],
    },
    'gyoro-nin-and-bao': {
      relationships: thrillerBarkRelationships['gyoro-nin-and-bao'],
      chronicle: thrillerBarkChronicles['gyoro-nin-and-bao'],
      role: { it: 'Servitori zombie di Moria', en: 'Moria’s zombie servants' },
      log: {
        it: 'Tengono gli orari del padrone: quando è ora dell’attacco notturno corrono per i corridoi a svegliarlo, e l’arciere gli fa scoppiare con una freccia la bolla che gli pende dal naso. Gli portano ogni notizia, dai pirati in giro per l’isola all’arrivo dei suoi ufficiali nella sala, e al suo ordine corrono ad aprire la porta della cella frigorifera dove riposa il suo cadavere più grande.',
        en: 'They keep their master’s hours: when the night attack is due they run through the corridors to wake him, and the archer pops the bubble at his nose with an arrow. They bring him every piece of news, from the pirates loose on the island to his officers arriving in his hall, and at his order they run to open the door of the freezer where his largest corpse lies.',
      },
      status: [{ episode: 350, value: 'deceased' }],
      affiliation: [
        {
          episode: 350,
          value: {
            it: 'Thriller Bark, servitori di Moria',
            en: 'Thriller Bark, Moria’s servants',
          },
        },
        // Moria takes back their shadows at 373 (chapter 481); their record opens
        // at chapter 486, where the entry above resolves too, so it has no chapter.
        {
          episode: 373,
          chapter: 486,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo servitori di Moria nei Pirati di Thriller Bark',
            en: 'Once Moria’s servants in the Thriller Bark Pirates',
          },
        },
      ],
    },
    'jigoro': {
      relationships: thrillerBarkRelationships.jigoro,
      chronicle: thrillerBarkChronicles.jigoro,
      role: { it: 'Generale zombie', en: 'Zombie general' },
      log: {
        it: 'È uno dei general zombie della villa, un cadavere pieno di cicatrici con le sue sciabole e un uccellino in testa, rimesso in piedi insieme a guerrieri che in vita si erano fatti un nome. Lancia i fendenti volanti di Zoro e ne ripete le frasi parola per parola, al punto che Rufy lo scambia per il suo compagno. Alla domanda risponde che si chiama Jigoro.',
        en: 'He is one of the mansion’s General Zombies, a scarred corpse with his sabres and a little bird on his head, set back on his feet alongside warriors who made names for themselves in life. He throws Zoro’s flying slashes and repeats Zoro’s words to the letter, so closely that Luffy takes him for his crewmate. Asked, he says his name is Jigoro.',
      },
      status: [{ episode: 346, chapter: 452, value: 'deceased' }],
      affiliation: [
        {
          episode: 346,
          chapter: 452,
          value: {
            it: 'Thriller Bark, generale zombie',
            en: 'Thriller Bark, zombie general',
          },
        },
        {
          // Hogback's two guards face Chopper and Robin: chapter 461, page 6.
          episode: 356,
          chapter: 461,
          value: {
            it: 'Thriller Bark, generale zombie; guardia del corpo di Hogback',
            en: 'Thriller Bark, zombie general; Hogback’s bodyguard',
          },
        },
        // Moria’s Shadow’s Asgard pulls Zoro’s shadow out of him (#2013).
        {
          episode: 373,
          chapter: 481,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo generale zombie dei Pirati di Thriller Bark',
            en: 'Once a zombie general of the Thriller Bark Pirates',
          },
        },
      ],
    },
    'tararan': {
      relationships: thrillerBarkRelationships.tararan,
      chronicle: thrillerBarkChronicles.tararan,
      role: { it: 'Capitano dei topi-ragno', en: 'Captain of the spider mice' },
      log: {
        it: 'Era lui a tessere la ragnatela che ha intrappolato la Sunny, e i suoi topi-ragno hanno portato via i Cappello di Paglia uno alla volta, sbucando dal buio o da un angolo cieco. Fermava gli intrusi sui ponti della villa sparando dai palmi una tela che il fuoco distrugge. Uno spadaccino scheletro lo ha fatto a pezzi con un fendente solo, e la sua ombra è volata via.',
        en: 'He spun the web that trapped the Sunny, and his spider mice carried the Straw Hats off one at a time, out of the dark or from a blind spot. He stopped intruders on the mansion’s bridges by shooting from his palms a web that fire destroys. A skeleton swordsman cut through him with a single stroke, and his shadow flew away.',
      },
      status: [{ episode: 349, chapter: 456, value: 'deceased' }],
      affiliation: [
        {
          episode: 349,
          // His shadow has just left him (chapter 455).
          chapter: 456,
          factions: ['thriller-bark-pirates'],
          value: {
            it: 'Un tempo capitano dei topi-ragno dei Pirati di Thriller Bark',
            en: 'Once captain of the spider mice of the Thriller Bark Pirates',
          },
        },
      ],
    },
    'risky-brothers': {
      relationships: thrillerBarkRelationships['risky-brothers'],
      chronicle: thrillerBarkChronicles['risky-brothers'],
      role: { it: 'Membri dei Pirati Rolling', en: 'Rolling Pirates crewmen' },
      log: {
        it: 'Sono salpati con i Pirati Rolling agli ordini di Laura, e si nascondono nella foresta di Thriller Bark senza ombra, insieme alle altre vittime dell’isola. Hanno imparato che un’ombra rubata si può catturare e infilare in un corpo vivo, e ne hanno messe da parte parecchie. Da soli non possono battere Moria, così aspettano qualcuno abbastanza forte a cui prestarle.',
        en: 'They sailed with the Rolling Pirates under Lola, and they hide without shadows in the forest of Thriller Bark, with the island’s other victims. They have learned that a stolen shadow can be caught and pushed into a living body, and they have put a good many aside. They cannot beat Moria on their own, so they wait for someone strong enough to lend them to.',
      },
      status: [{ episode: 370, chapter: 476, value: 'alive' }],
      affiliation: [
        {
          episode: 370,
          chapter: 476,
          factions: ['rolling-pirates'],
          value: { it: 'Pirati Rolling', en: 'Rolling Pirates' },
        },
        // Spoil, its president, names the association.
        {
          episode: 375,
          chapter: 483,
          factions: ['rolling-pirates', 'thriller-bark-victims-association'],
          value: {
            it: 'Pirati Rolling; Associazione vittime del furto d’ombra',
            en: 'Rolling Pirates; Thriller Bark Victims’ Association',
          },
        },
      ],
    },
  },
}
