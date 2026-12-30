import type { PlaceDossier } from '~/data/types'

import { mutineer, type ThronesSaga, type ThronesVocabulary } from './saga'
import { season4Chronicles } from './season-4.chronicle'
import { season4Relationships } from './season-4.relationships'

/**
 * Season 4 of the show and the rest of *A Storm of Swords*: the fourth stage
 * (#1739), episodes 31 to 40 and site chapters 197 to 225 (the book's
 * Tyrion VI to its epilogue). Each cast group's filing child adds its new
 * characters here. A character an earlier season filed
 * keeps its dossier and its new dated steps in the module that filed it.
 * Chapters are site chapters: A Storm of Swords' prologue is chapter 144, so
 * its chapter N (prologue 0) is 144 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 */
export const season4: ThronesSaga = {
  name: { it: 'Stagione 4', en: 'Season 4' },
  heading: {
    id: 'season-4',
    summary: {
      it: 'La quarta stagione della serie e la seconda parte del terzo libro, A Storm of Swords.',
      en: 'The show’s fourth season and the second part of the third book, A Storm of Swords.',
    },
    visual: { art: 'season-4', tint: 'wine' },
  },
  dossiers: {
    // #1747: King's Landing, the court after the royal wedding and through
    // Tyrion's trial.
    // Books only: her log is Tyrion IX's (chapter 210), where she is at the
    // king's wedding feast and testifies at the trial that she saw Tyrion
    // drop something into the king's wine (A Wiki of Ice and Fire,
    // Chapter 66; Ice and Fire Wiki, Taena Merryweather).
    'taena-merryweather': {
      relationships: season4Relationships['taena-merryweather'],
      role: [
        {
          episode: 36,
          chapter: 210,
          source: 'chapter',
          value: {
            it: 'Moglie di lord Merryweather',
            en: 'Wife of Lord Merryweather',
          },
        },
        // Stage 5 (#1842): Jaime asks Cersei why she keeps Lady Taena around
        // all the time, Jaime II of A Feast for Crows (site chapter 242); in
        // Cersei III (238) she only warns of a spy and asks advancement.
        // Episode 42, which adapts Jaime II, only orders it.
        {
          episode: 42,
          chapter: 242,
          source: 'chapter',
          value: {
            it: 'Confidente della regina Cersei',
            en: 'Queen Cersei’s confidante',
          },
        },
        // Qyburn tells the imprisoned Cersei that Lord Orton and Taena have
        // fled the city, Cersei X (site chapter 269).
        {
          episode: 47,
          chapter: 269,
          source: 'chapter',
          value: {
            it: 'Fuggita dalla corte con il marito',
            en: 'Fled from court with her husband',
          },
        },
      ],
      log: {
        it: 'È a corte con il marito, che arriva ad Approdo del Re con i Tyrell. Siede al banchetto di nozze del re. Al processo di Tyrion Lannister giura di averlo visto versare qualcosa nella coppa del re.',
        en: 'She is at court with her husband, who comes to King’s Landing with the Tyrells. She sits at the king’s wedding feast. At Tyrion Lannister’s trial she swears she saw him drop something into the king’s cup.',
      },
      status: [
        { episode: 36, chapter: 210, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 36,
          chapter: 210,
          source: 'chapter',
          value: { it: 'Casa Merryweather', en: 'House Merryweather' },
        },
      ],
      chronicle: season4Chronicles['taena-merryweather'],
    },
    // #1749: the Eyrie, Sansa and Petyr's road to the Vale.
    // Books only: his log is Sansa VI's (chapter 212), where Petyr calls him
    // up to let Sansa look at him and she knows him for a Kettleblack; he
    // had rowed her out of King's Landing in Sansa V (chapter 205) (A Wiki
    // of Ice and Fire, Chapters 61 and 68 and Oswell Kettleblack).
    'oswell-kettleblack': {
      relationships: season4Relationships['oswell-kettleblack'],
      chronicle: season4Chronicles['oswell-kettleblack'],
      role: {
        it: 'Uomo al servizio di Petyr Baelish',
        en: 'Man in Petyr Baelish’s service',
      },
      log: {
        it: 'È lui a portare in barca Sansa Stark da Approdo del Re alla nave di Petyr Baelish la notte della fuga. Alle Dita Petyr lo presenta a Sansa: è il padre dei tre fratelli Kettleblack, che lui stesso ha mandato ad Approdo del Re su consiglio di Petyr.',
        en: 'He is the one who rows Sansa Stark from King’s Landing to Petyr Baelish’s ship the night she flees. In the Fingers Petyr has Sansa take a look at him: he is the father of the three Kettleblack brothers, whom he sent to King’s Landing on Petyr’s advice.',
      },
      status: [
        { episode: 35, chapter: 212, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 35,
          chapter: 212,
          source: 'chapter',
          value: { it: 'Casa Kettleblack', en: 'House Kettleblack' },
        },
      ],
    },
    // #1754: Essos and Meereen, Daenerys at Meereen.
    // Books only: his log is Daenerys V's (chapter 201), where he rides out
    // of Meereen to challenge Daenerys to send a champion, insults her host,
    // and Strong Belwas kills him and cuts off his head (A Wiki of Ice and
    // Fire, Chapter 57 and Oznak zo Pahl). He dies in the chapter that names
    // him, so the record opens dead, as Kraznys mo Nakloz's does.
    'oznak-zo-pahl': {
      relationships: season4Relationships['oznak-zo-pahl'],
      chronicle: season4Chronicles['oznak-zo-pahl'],
      role: { it: 'Campione di Meereen', en: 'Champion of Meereen' },
      log: {
        it: 'È un nobile di Meereen. Quando Daenerys assedia la città, esce a cavallo e la sfida a mandargli contro un campione, poi insulta a lungo lei e il suo esercito. Belwas il Forte lo affronta, lo uccide e gli taglia la testa.',
        en: 'He is a noble of Meereen. When Daenerys lays siege to the city, he rides out and challenges her to send a champion against him, then insults her and her army at length. Strong Belwas fights him, kills him and cuts off his head.',
      },
      status: [
        { episode: 33, chapter: 201, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 33,
          chapter: 201,
          source: 'chapter',
          value: { it: 'Grandi Padroni', en: 'Great Masters' },
        },
      ],
    },
    // #1752: the Wall and beyond.
    // Show only: his log is "Oathkeeper"'s (episode 34), where he drinks
    // from Mormont's skull at Craster's Keep, has Craster's last son left in
    // the woods and takes Bran's party prisoner. The mutiny of "And Now His
    // Watch Is Ended" (episode 24), where he kills Craster, is behind it
    // (Game of Thrones Wiki, Karl Tanner and the episode pages).
    'karl-tanner': {
      relationships: season4Relationships['karl-tanner'],
      chronicle: season4Chronicles['karl-tanner'],
      role: {
        it: 'Capo degli ammutinati alla Fortezza di Craster',
        en: 'Leader of the mutineers at Craster’s Keep',
      },
      log: {
        it: 'Un tagliagole di Gin Alley, ad Approdo del Re, finito nei Guardiani della notte. Nell’ammutinamento alla Fortezza di Craster uccide Craster. Ora tiene la fortezza con gli altri ammutinati, beve vino dal teschio del Lord Comandante Mormont e fa lasciare nel bosco l’ultimo figlio maschio di Craster. Quando i suoi uomini catturano Bran Stark e i suoi compagni, scopre che Bran è il fratello di Jon Snow.',
        en: 'A cutthroat from Gin Alley in King’s Landing who ended up in the Night’s Watch. In the mutiny at Craster’s Keep he kills Craster. Now he holds the keep with the other mutineers, drinks wine from Lord Commander Mormont’s skull and has Craster’s last son left in the woods. When his men take Bran Stark and his companions, he learns that Bran is Jon Snow’s brother.',
      },
      status: [
        { episode: 34, chapter: 276, source: 'episode', value: 'alive' },
        // Jon kills him with Longclaw when Jon's party storms the keep in
        // "First of His Name" (episode 35), after one of Craster's wives
        // stabs him in the back.
        { episode: 35, chapter: 276, source: 'episode', value: 'deceased' },
      ],
      // Mutiny ends membership, as desertion does (owner, 2026-12-28,
      // #2028): he opens as the mutineers' leader, so his one entry is a
      // former brother's, as the deserters Stiv and Wallen are.
      affiliation: [mutineer({ episode: 34, chapter: 276 }, 'episode')],
    },
    // Books only: his log is Bran IV's (chapter 200), where Gilly and Sam
    // tell Bran's party of the rider who saved them; Samwell III (chapter
    // 190) shows the rescue with the rider unnamed (A Wiki of Ice and Fire,
    // Chapter 56 and Coldhands).
    'coldhands': {
      relationships: season4Relationships.coldhands,
      chronicle: season4Chronicles.coldhands,
      role: [
        {
          episode: 30,
          chapter: 200,
          source: 'chapter',
          value: {
            it: 'Cavaliere vestito di nero oltre la Barriera',
            en: 'Rider in black beyond the Wall',
          },
        },
        // #1951, books only: he leads Bran Stark, the Reeds and Hodor
        // through the haunted forest toward the three-eyed crow in Bran I
        // of A Dance with Dragons (chapter 276) (A Wiki of Ice and Fire,
        // Chapter 4).
        // "Oathkeeper" (episode 34), the first episode to list Bran I, only
        // orders it.
        {
          episode: 34,
          chapter: 276,
          source: 'chapter',
          value: {
            it: 'Guida di Bran Stark e dei suoi compagni oltre la Barriera',
            en: 'Guide to Bran Stark and his companions beyond the Wall',
          },
        },
        // #1951, books only: the wards of the cave keep him out, and he
        // stays outside when the others go down into it, in Bran II
        // (chapter 285) (A Wiki of Ice and Fire, Chapter 13). "Blood of My
        // Blood" (episode 56), which lists Bran II, only orders it.
        {
          episode: 56,
          chapter: 285,
          source: 'chapter',
          value: {
            it: 'Cavaliere vestito di nero, rimasto fuori dalla grotta oltre la Barriera',
            en: 'Rider in black, left outside the cave beyond the Wall',
          },
        },
      ],
      log: {
        it: 'Salva Samwell Tarly, Gilly e il suo bambino dai morti nel bosco, con i suoi corvi, e li porta sul suo alce fino alla Porta Nera sotto il Forte della Notte, che lui non può attraversare. Sam e Gilly lo chiamano così perché ha le mani fredde come il ghiaccio. Veste di nero come un confratello dei Guardiani della notte ed è pallido come un non-morto, ma parla e non ha gli occhi azzurri. Jojen Reed dice a Sam che è Bran Stark la persona che lui cerca.',
        en: 'He saves Samwell Tarly, Gilly and her baby from the dead in the woods, with his ravens, and brings them on his elk to the Black Gate beneath the Nightfort, which he cannot pass. Sam and Gilly call him that because his hands are cold as ice. He dresses in black like a brother of the Night’s Watch and is pale as a wight, but he speaks and his eyes are not blue. Jojen Reed tells Sam that Bran Stark is the one he is looking for.',
      },
      status: [
        { episode: 30, chapter: 200, source: 'chapter', value: 'alive' },
      ],
      // He dresses like a brother of the Watch, but Bran IV says no more
      // of whom he serves.
      affiliation: [
        {
          episode: 30,
          chapter: 200,
          source: 'chapter',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
      ],
    },
    // Books only: his log is Samwell V's (chapter 222), where Sam meets him
    // in the Shieldhall during the choosing (A Wiki of Ice and Fire,
    // Chapter 78 and Cotter Pyke).
    'cotter-pyke': {
      relationships: season4Relationships['cotter-pyke'],
      chronicle: season4Chronicles['cotter-pyke'],
      role: [
        {
          episode: 40,
          chapter: 222,
          source: 'chapter',
          value: {
            it: 'Comandante del Forte Orientale',
            en: 'Commander of Eastwatch-by-the-Sea',
          },
        },
        // Stage 6 (#1947), books only, Hardhome by report: a raven tells Jon
        // in Jon X (chapter 321) that Cotter has sailed from Eastwatch for
        // Hardhome with the fleet, and his letter in Jon XII (chapter 330)
        // says he is stranded there, with ships lost and the dead in the
        // woods (A Wiki of Ice and Fire, Chapters 49 and 58 and Cotter Pyke).
        // Their episodes, at the same point of the stage, only order them.
        // #1984: the texts name Hardhome, whose books' side opens at Jon VIII
        // (chapter 311), before both steps.
        {
          episode: 57,
          chapter: 321,
          source: 'chapter',
          value: {
            it: 'Comandante del Forte Orientale, salpato con la flotta verso Aspra Dimora per salvare i bruti',
            en: 'Commander of Eastwatch-by-the-Sea, sailing with the fleet to Hardhome to rescue the free folk',
          },
        },
        {
          episode: 58,
          chapter: 330,
          source: 'chapter',
          value: {
            it: 'Comandante del Forte Orientale, bloccato ad Aspra Dimora con i bruti',
            en: 'Commander of Eastwatch-by-the-Sea, stranded at Hardhome with the free folk',
          },
        },
      ],
      log: {
        it: 'Comanda il Forte Orientale, all’estremità est della Barriera, ed è venuto a Castello Nero per la scelta del nuovo Lord Comandante, dove è uno dei due candidati con più voti. Disprezza l’altro, il comandante della Torre delle Ombre, e non vuole lasciargli i Guardiani della notte. Samwell Tarly lo convince a sostenere Jon Snow.',
        en: 'He commands Eastwatch-by-the-Sea, at the eastern end of the Wall, and has come to Castle Black for the choosing of the new Lord Commander, where he is one of the two candidates with the most votes. He despises the other, the commander of the Shadow Tower, and will not hand him the Night’s Watch. Samwell Tarly talks him into backing Jon Snow.',
      },
      status: [
        { episode: 40, chapter: 222, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 40,
          chapter: 222,
          source: 'chapter',
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Both media: his log is what "The Children" (episode 40) shows and Bran
    // II of A Dance with Dragons (chapter 285) tells, before the record's
    // book gate: a child of the forest leads Bran's party down through the
    // roots to him.
    'three-eyed-crow': {
      relationships: season4Relationships['three-eyed-crow'],
      chronicle: season4Chronicles['three-eyed-crow'],
      role: [
        {
          episode: 40,
          chapter: 306,
          value: {
            it: 'Veggente verde nella grotta oltre la Barriera',
            en: 'Greenseer in the cave beyond the Wall',
          },
        },
        // #1986, the books' alone: he tells Bran the name his mother gave
        // him and that he was once a lord, in Bran III of A Dance with
        // Dragons (chapter 306) (A Wiki of Ice and Fire, Chapter 34 and
        // Brynden Rivers, quote cited to it). "Home" (episode 52), which
        // lists Bran III, only orders it. Which lord he was stays out: no
        // quote read from the chapter has him say it.
        {
          episode: 52,
          chapter: 306,
          source: 'chapter',
          value: {
            it: 'Veggente verde nella grotta oltre la Barriera, un tempo un lord di nome Brynden',
            en: 'Greenseer in the cave beyond the Wall, once a lord named Brynden',
          },
        },
      ],
      log: {
        it: 'Un vecchio seduto tra le radici di un albero-diga, che gli sono cresciute attorno e dentro il corpo, in fondo a una grotta oltre la Barriera. I figli della foresta vivono con lui. Bran Stark lo ha visto nei suoi sogni, e lui gli dice di averlo osservato per tutta la vita.',
        en: 'An old man seated among the roots of a weirwood, which have grown around and through his body, deep in a cave beyond the Wall. The children of the forest live with him. Bran Stark has seen him in his dreams, and he tells Bran he has watched him all his life.',
      },
      status: [
        { episode: 40, chapter: 306, value: 'alive' },
        // #1951, the show's alone: the Night King kills him in the cave
        // while Bran is still in a vision with him, in "The Door" (episode
        // 55) (Game of Thrones Wiki, Three-Eyed Raven and "The Door"). The
        // books leave him alive in the cave; chapter 344 only orders it.
        { episode: 55, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 40,
          chapter: 306,
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
      ],
    },
    // #2601: a named corpse of season 7, filed at her season-4 naming (owner,
    // 2026-12-30: a corpse named on screen counts as a character). Every
    // fact is the show's alone.
    // Show only: her log is "Breaker of Chains"'s (episode 33). Arya and the
    // Hound are seen on a farmer's land; Arya says the Hound is a knight in
    // the service of House Tully, so the farmer takes them in for the night,
    // and the next morning the Hound beats him and takes his silver (Game
    // of Thrones Wiki, the episode's synopsis and Sally). That her mother is
    // dead is her page's Background section (GOT403); the rabbit stew is the
    // farmer's line her page quotes.
    'sally': {
      chronicle: season4Chronicles.sally,
      role: { it: 'Figlia di un contadino', en: 'A farmer’s daughter' },
      log: {
        it: 'È la figlia di un contadino delle Terre dei Fiumi. Sua madre è morta. Arya Stark e Sandor Clegane arrivano alla fattoria, Arya dice che Sandor è un cavaliere al servizio di Casa Tully e il contadino li ospita per la notte. Il contadino racconta che Sally cucina lo stufato di coniglio come faceva sua madre. La mattina dopo Sandor picchia il contadino e lo deruba del suo argento.',
        en: 'She is the daughter of a farmer in the Riverlands. Her mother is dead. Arya Stark and Sandor Clegane come to the farm, Arya says that Sandor is a knight in the service of House Tully, and the farmer takes them in for the night. The farmer says that Sally makes rabbit stew as her mother did. The next morning Sandor beats the farmer and robs him of his silver.',
      },
      status: [
        { episode: 33, chapter: 344, source: 'episode', value: 'alive' },
        // "Dragonstone" (episode 61): the Brotherhood, riding north with
        // Sandor, shelter at the farmhouse and find her and her father dead
        // inside, and Sandor and Thoros bury them (Game of Thrones Wiki, the
        // episode's "In the Riverlands", and Sally).
        { episode: 61, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      // Smallfolk sworn to no house: the farmer only welcomes a man who bled
      // for House Tully (Game of Thrones Wiki, Farmer, quote).
      affiliation: [
        {
          episode: 33,
          chapter: 344,
          source: 'episode',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // #2601 end.
  },
  entries: [
    // #1747: King's Landing.
    // Books: Tyrion IX (site chapter 210), she is among the queen's witnesses
    // at Tyrion's trial (A Wiki of Ice and Fire, Chapter 66). Sansa I
    // (150), Sansa III (172) and Tyrion VIII (204) list her as appearing,
    // with no scene of her own. The show has no Taena; episode 36, its
    // trial, only orders her.
    {
      id: 'taena-merryweather',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 36,
      revealedAtChapter: 210,
      name: { it: 'Taena Merryweather', en: 'Taena Merryweather' },
      summary: {
        it: 'Una dama di corte, moglie di un lord giunto ad Approdo del Re con i Tyrell.',
        en: 'A lady at court, the wife of a lord who came to King’s Landing with the Tyrells.',
      },
      visual: { art: 'taena-merryweather', tint: 'magenta' },
    },
    // #1749: the Eyrie.
    // Books: Sansa VI (site chapter 212), Petyr says, "Oswell, come up here
    // and let the Lady Sansa have a look at you" (A Wiki of Ice and Fire,
    // Oswell Kettleblack, quotes). He rows Sansa out in Sansa V (205), where
    // the page calls him Oswell without a quote (owner check). The show has
    // no Oswell; episode 35, where Sansa reaches the Vale, only orders him.
    {
      id: 'oswell-kettleblack',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 35,
      revealedAtChapter: 212,
      name: { it: 'Oswell Kettleblack', en: 'Oswell Kettleblack' },
      summary: {
        it: 'Un vecchio al servizio di Petyr Baelish, padre dei tre fratelli Kettleblack.',
        en: 'An old man in Petyr Baelish’s service, the father of the three Kettleblack brothers.',
      },
      visual: { art: 'oswell-kettleblack', tint: 'ocher' },
    },
    // #1754: Essos and Meereen.
    // Books: Daenerys V (site chapter 201), Brown Ben Plumm tells Daenerys
    // of a man named Scarb, "this Oznak cut his liver out" (A Wiki of Ice
    // and Fire, Oznak zo Pahl, quotes, cited to Chapter 57). The show's
    // champion in "Breaker of Chains" (episode 33) has no name said: the
    // Game of Thrones Wiki names him in narration and the credits only, and
    // its one quote is Missandei translating his insults (an owner check).
    // Episode 33, where Daario kills the show's champion, only orders him.
    {
      id: 'oznak-zo-pahl',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 33,
      revealedAtChapter: 201,
      name: { it: 'Oznak zo Pahl', en: 'Oznak zo Pahl' },
      summary: {
        it: 'Un nobile di Meereen, che esce come campione della città quando Daenerys l’assedia.',
        en: 'A noble of Meereen, who rides out as the city’s champion when Daenerys lays siege to it.',
      },
      visual: { art: 'oznak-zo-pahl', tint: 'pink' },
    },
    // #1752: the Wall and beyond.
    // Show: "Oathkeeper" (episode 34), drunk at Craster's Keep, he names
    // himself in a boast about drinking from Lord Commander Mormont's skull
    // (Game of Thrones Wiki, Karl Tanner, quotes). Lower
    // points, owner checks: "Walk of Punishment" (23) and "And Now His Watch
    // Is Ended" (24) name him in narration only, and in "Breaker of
    // Chains" (33) the synopsis has Jon name Rast and Karl Tanner as the
    // mutineers who would betray the Watch, reported, not quoted. The books'
    // Karl is Clubfoot Karl, a record of his own (#1638); A Dance with
    // Dragons' Bran I (chapter 276), the chapter these episodes adapt for
    // the mutineers' end, only orders him.
    {
      id: 'karl-tanner',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 34,
      revealedAtChapter: 276,
      name: { it: 'Karl Tanner', en: 'Karl Tanner' },
      summary: {
        it: 'Un ex confratello dei Guardiani della notte venuto dai bassifondi di Approdo del Re, a capo degli ammutinati che tengono la Fortezza di Craster.',
        en: 'A former brother of the Night’s Watch from the slums of King’s Landing, at the head of the mutineers who hold Craster’s Keep.',
      },
      visual: { art: 'karl-tanner', tint: 'red' },
    },
    // Books: Bran IV (site chapter 200), Jojen asks, "This ... Coldhands?",
    // and Gilly answers that it was not his true name, only what she and
    // Sam called him (A Wiki of Ice and Fire, Coldhands, quotes cited to
    // Chapter 56). He saves Sam and Gilly unnamed in Samwell III (190), a
    // floor. The show has no Coldhands; episode 30, which adapts Bran IV,
    // only orders him.
    {
      id: 'coldhands',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 30,
      revealedAtChapter: 200,
      name: { it: 'Manifredde', en: 'Coldhands' },
      summary: {
        it: 'Un cavaliere vestito di nero, dalle mani gelide, che salva Samwell Tarly e Gilly oltre la Barriera.',
        en: 'A rider in black with ice-cold hands who saves Samwell Tarly and Gilly beyond the Wall.',
      },
      visual: { art: 'coldhands', tint: 'ice' },
    },
    // Books: Samwell V (site chapter 222), Ser Denys Mallister names Cotter
    // Pyke to Sam in quoted speech, as a man violent since boyhood (A Wiki
    // of Ice and Fire, Cotter Pyke, quotes cited to Chapter 78). Owner check: he first appears in Samwell IV (219), where the
    // synopsis has Pyp suggest Sam win over Ser Denys or Cotter Pyke,
    // reported, not quoted; Jon X (217) has Mance say his name with him off
    // the page (owner check: if that line is quoted, the gate is 217). The show has no Cotter Pyke in season 4; episode 40 only
    // orders him.
    {
      id: 'cotter-pyke',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 40,
      revealedAtChapter: 222,
      name: { it: 'Cotter Pyke', en: 'Cotter Pyke' },
      summary: {
        it: 'Il comandante del Forte Orientale, all’estremità est della Barriera.',
        en: 'The commander of Eastwatch-by-the-Sea, at the eastern end of the Wall.',
      },
      visual: { art: 'cotter-pyke', tint: 'teal' },
    },
    // Show: "The Children" (episode 40), Bran crawls to the old man in the
    // roots and asks if he is the Three-Eyed Raven of his visions, and he
    // says he is (Game of Thrones Wiki, synopsis; reported, an owner check).
    // Books: the three-eyed crow of Bran's dreams is met in the flesh in
    // Bran II of A Dance with Dragons (chapter 285). Meera says the name in
    // Bran I (276), before he is met, and no quote read says it in Bran II,
    // so the gate stays at the safe later Bran III (chapter 306), where he
    // teaches Bran (checked by #1986, still unverified). The books never
    // call him a raven and the show never a crow, so the record keeps the
    // books' name and an episode reader gets the show's (`episodeName`, past
    // the last chapter).
    // Tint: lavender (#1981); ivory, the ink itself, did not show on the
    // pale root his drawing's accent is.
    {
      id: 'three-eyed-crow',
      kind: 'character',
      episodeName: {
        name: { it: 'Corvo con tre occhi', en: 'Three-Eyed Raven' },
        chapter: 345,
      },
      revealedAtEpisode: 40,
      revealedAtChapter: 306,
      name: { it: 'Corvo con tre occhi', en: 'Three-Eyed Crow' },
      // An ordinary word (the Stone Crows).
      shortNames: { drop: ['Crow'] },
      summary: {
        it: 'Un vecchio che vive tra le radici di un albero-diga, in una grotta oltre la Barriera.',
        en: 'An old man who lives among the roots of a weirwood, in a cave beyond the Wall.',
      },
      visual: { art: 'three-eyed-crow', tint: 'lavender' },
    },
    // #1743: the places of the stage, as `game-of-thrones-season-4-places.md`
    // lists them: the places both media name in the stage and neither
    // visits, each at its first naming in each medium in the stage, and the
    // one place only the books visit.
    // Show: "Two Swords" (episode 31), Lord Blackmont tells Tyrion that
    // Prince Doran's health keeps him at Sunspear. Books: Tyrion VI (site
    // chapter 197), Tywin recalls Jon Arryn's talks with Prince Doran at
    // Sunspear. The books name it from A Clash of Kings on (site chapter
    // 115), and Myrcella's books-only story there, ordered at episode 16,
    // says it.
    {
      id: 'sunspear',
      kind: 'place',
      nameSaidAt: 16,
      revealedAtEpisode: 31,
      revealedAtChapter: 197,
      name: { it: 'Lancia del Sole', en: 'Sunspear' },
      summary: {
        it: 'La sede dei Martell, i principi di Dorne.',
        en: 'The seat of the Martells, the princes of Dorne.',
      },
      visual: { art: 'sunspear', tint: 'orange' },
    },
    // Show: "Oathkeeper" (episode 34), Missandei tells Grey Worm she comes
    // from the island of Naath, the first time the show says the name.
    // Books: Daenerys VI (site chapter 215), A Wiki of Ice and Fire's
    // chapter page listing it among the places mentioned (the line not
    // read); the books named it first in Daenerys II (167), before the show.
    {
      id: 'naath',
      kind: 'place',
      revealedAtEpisode: 34,
      revealedAtChapter: 215,
      name: { it: 'Naath', en: 'Naath' },
      summary: {
        it: 'Un’isola nei mari del sud.',
        en: 'An island in the southern seas.',
      },
      visual: { art: 'naath', tint: 'green' },
    },
    // Show: "The Children" (episode 40), Maester Aemon says the dead
    // brothers came to the Watch from White Harbor and Barrowton, among
    // other places; the show first named it in "The Ghost of Harrenhal"
    // (episode 15). Books: Jon VII (site chapter 199), A Wiki of Ice and
    // Fire's chapter page listing it among the places mentioned (the line
    // not read).
    {
      id: 'barrowton',
      kind: 'place',
      revealedAtEpisode: 40,
      revealedAtChapter: 199,
      name: { it: 'Città delle Tombe', en: 'Barrowton' },
      summary: { it: 'Una città del Nord.', en: 'A town in the North.' },
      visual: { art: 'barrowton', tint: 'sand' },
    },
    // Books: Arya XIII (site chapter 218), Sandor says they will make for
    // the Saltpans to find a ship, and Arya rides on there alone. The show's
    // Arya reaches an unnamed harbour in "The Children" (episode 40): the
    // Game of Thrones Wiki gives the town's name as a book conjecture, so
    // the episode only orders it.
    {
      id: 'saltpans',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 40,
      revealedAtChapter: 218,
      name: { it: 'Saltpans', en: 'the Saltpans' },
      summary: {
        it: 'Un borgo sulla costa delle Terre dei Fiumi, con un piccolo castello sopra il porto.',
        en: 'A town on the coast of the Riverlands, with a small castle above its harbour.',
      },
      visual: { art: 'saltpans', tint: 'teal' },
    },
    // #2601: a named corpse of season 7, filed at her season-4 naming.
    // Show: "Breaker of Chains" (episode 33), the farmer names her to Arya
    // and the Hound: "Sally here makes rabbit stew" (Game of Thrones Wiki,
    // Sally, quote cited to the episode). The episode's synopsis calls her
    // only his young daughter. In "Dragonstone" (episode 61) the synopsis
    // names her body in narration only, so 33 is her gate. The books have no
    // Sally; chapter 344 only orders her. Italian: the name is kept, as
    // Italian Wikipedia's season-4 cast list writes it; no page or section
    // has her.
    {
      id: 'sally',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 33,
      revealedAtChapter: 344,
      name: { it: 'Sally', en: 'Sally' },
      summary: {
        it: 'La figlia di un contadino delle Terre dei Fiumi, nella cui fattoria Arya Stark e Sandor Clegane passano una notte.',
        en: 'A farmer’s daughter in the Riverlands, at whose farm Arya Stark and Sandor Clegane spend a night.',
      },
      visual: { art: 'sally', tint: 'ocher' },
    },
    // #2601 end.
  ],
}

/**
 * The log entry of every season-4 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_3_PLACES` has season 3's (#1743).
 */
export const SEASON_4_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  sunspear: {
    form: 'castle',
    region: 'dorne',
    landmark: {
      it: 'Un castello sul mare, con una lancia d’acciaio in cima alla torre più alta',
      en: 'A castle on the sea, a steel spear on top of its tallest tower',
    },
    log: {
      it: 'È la sede dei principi di Dorne, dove vive il principe Doran Martell.',
      en: 'It is the seat of the princes of Dorne, where Prince Doran Martell lives.',
    },
    filedHere: ['tyene-sand', 'arianne-martell'],
    // #2599: the books meet Tyene here, in The Captain of Guards (228); the
    // show's Tyene, whose record opens at "The Queen's Justice" (63), never
    // comes here.
    filedHereIn: { 'tyene-sand': 'chapter' },
    // #1838: the first visit, the books' alone, The Captain of the Guards
    // (site chapter 228). The show's Doran stays at the Water Gardens in
    // season 5; episode 42, which adapts the chapter, only orders it.
    visits: [
      {
        episode: 42,
        chapter: 228,
        source: 'chapter',
        value: {
          it: 'Il principe Doran torna qui dai Giardini dell’Acqua e fa rinchiudere le Serpi delle Sabbie in una torre.',
          en: 'Prince Doran comes back here from the Water Gardens and has the Sand Snakes locked up in a tower.',
        },
      },
    ],
  },
  naath: {
    form: 'island',
    region: 'the-seas',
    landmark: {
      it: 'Una piccola isola con le palme in un mare caldo',
      en: 'A small island with palms in a warm sea',
    },
    log: {
      it: 'È un’isola lontana, nei mari a sud di Essos.',
      en: 'It is a far island, in the seas south of Essos.',
    },
    filedHere: [],
  },
  barrowton: {
    form: 'town',
    region: 'the-north',
    landmark: {
      it: 'Una sala di legno in cima a un grande tumulo erboso',
      en: 'A timber hall on top of a great grassy barrow',
    },
    log: { it: 'È una città del Nord.', en: 'It is a town in the North.' },
    filedHere: ['barbrey-dustin'],
    // Stage 6 (#1985), the books' alone: Reek III of A Dance with Dragons
    // (site chapter 304; A Wiki of Ice and Fire, Chapter 32). No season-6
    // episode lists it; 55, at the same point of the stage, orders it.
    visits: [
      {
        episode: 55,
        chapter: 304,
        source: 'chapter',
        value: {
          it: 'I Bolton si sono stabiliti in città con i loro uomini. Roose Bolton porta Theon Greyjoy, che ora chiamano Reek, da lady Barbrey Dustin.',
          en: 'The Boltons have settled in the town with their men. Roose Bolton takes Theon Greyjoy, now called Reek, to Lady Barbrey Dustin.',
        },
      },
    ],
  },
  saltpans: {
    form: 'town',
    region: 'the-riverlands',
    landmark: {
      it: 'Un piccolo castello sopra un porto, con una nave alla banchina',
      en: 'A small castle above a harbour, with a ship at the quay',
    },
    log: {
      it: 'Arya Stark ci arriva da sola e trova le botteghe del porto in parte saccheggiate dalla guerra. Cerca una nave per il Nord e trova invece passaggio per Braavos, mostrando al capitano una moneta di ferro.',
      en: 'Arya Stark rides in alone and finds the harbour’s shops partly plundered by the war. She looks for a ship to the North and finds passage to Braavos instead, by showing the captain an iron coin.',
    },
    filedHere: ['ternesio-terys'],
  },
}
