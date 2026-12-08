import type { PlaceDossier } from '~/data/types'

import type { ThronesSaga, ThronesVocabulary } from './saga'

/**
 * Season 5 of the show and *A Feast for Crows*: the fifth stage (#1834),
 * episodes 41 to 50 and site chapters 226 to 271 (the book's prologue to its
 * chapter 45, the whole book). *A Dance with Dragons* (sites 272–344) waits
 * for stage 6. Each cast group's filing child adds its new characters here.
 * A character an earlier season filed keeps its dossier and its new dated
 * steps in the module that filed it. Chapters are site chapters: A Feast for
 * Crows' prologue is chapter 226, so its chapter N (prologue 0) is 226 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing in `../art/seasons.ts`,
 * which the home page's frame draws (#1601); the archive keeps it out until
 * the season files its first record.
 */
export const season5: ThronesSaga = {
  name: { it: 'Stagione 5', en: 'Season 5' },
  heading: {
    id: 'season-5',
    summary: {
      it: 'La quinta stagione della serie e il quarto libro, A Feast for Crows.',
      en: 'The show’s fifth season and the fourth book, A Feast for Crows.',
    },
    visual: { art: 'season-5', tint: 'teal' },
  },
  dossiers: {
    // #1845: the Wall, and Sam's road to Oldtown.
    // Show only: his log is what episodes 33 to 43 show. He is the boy from
    // a village in the Gift whose parents the wildlings killed ("Breaker of
    // Chains", 33); he trains in the yard of Castle Black ("The Wars To
    // Come", 41), and in "High Sparrow" (43) Jon has him bring his sword for
    // Janos Slynt's execution, and Davos has him recite the Night's Watch
    // oath (Game of Thrones Wiki, Olly and "High Sparrow").
    'olly': {
      role: [
        {
          episode: 43,
          chapter: 279,
          source: 'episode',
          value: {
            it: 'Attendente del Lord Comandante Jon Snow',
            en: 'Steward to Lord Commander Jon Snow',
          },
        },
        // "Mother's Mercy" (episode 50): he lures Jon out with word of his
        // uncle, and is the last of the mutineers to stab him (Game of
        // Thrones Wiki, Olly). Jon XIII of A Dance with Dragons (chapter
        // 341), which the episode adapts for the mutiny, only orders it.
        {
          episode: 50,
          chapter: 341,
          source: 'episode',
          value: {
            it: 'Attendente tra gli ammutinati contro Jon Snow',
            en: 'Steward among the mutineers against Jon Snow',
          },
        },
      ],
      log: {
        it: 'Viene da un villaggio del Dono, e i bruti hanno ucciso i suoi genitori. A Castello Nero si allena nel cortile con Jon Snow. Quando Jon diventa Lord Comandante, Olly è l’attendente di Jon: è Olly a portare a Jon la spada per l’esecuzione di Janos Slynt.',
        en: 'He comes from a village in the Gift, and wildlings killed his parents. At Castle Black he trains in the yard with Jon Snow. Once Jon is Lord Commander, Olly is Jon’s steward: Olly brings Jon the sword for Janos Slynt’s execution.',
      },
      status: [
        { episode: 43, chapter: 279, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 43,
          chapter: 279,
          source: 'episode',
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Show only: his log is what episodes 41 and 42 show. Sam tells Gilly
    // that Denys stands against Alliser Thorne and is a good man ("The Wars
    // To Come", 41); at the choosing a brother puts his name forward, Jon
    // wins, and Denys salutes him ("The House of Black and White", 42; Game
    // of Thrones Wiki, Denys Mallister).
    'denys-mallister': {
      role: {
        it: 'Comandante della Torre delle Ombre',
        en: 'Commander of the Shadow Tower',
      },
      log: {
        it: 'Comanda la Torre delle Ombre, uno dei castelli dei Guardiani della notte. Samwell Tarly dice a Gilly che Denys è un brav’uomo e che Denys contende ad Alliser Thorne il comando dei Guardiani. Alla scelta del nuovo Lord Comandante un confratello propone Denys, ma vince Jon Snow, e Denys saluta Jon.',
        en: 'He commands the Shadow Tower, one of the Night’s Watch’s castles. Samwell Tarly tells Gilly that Denys is a good man who stands against Alliser Thorne to lead the Watch. At the choosing of the new Lord Commander a brother puts Denys forward, but Jon Snow wins, and Denys salutes Jon.',
      },
      status: [
        { episode: 42, chapter: 222, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 222,
          source: 'episode',
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
    },
    // Books only: his log is Samwell III's (chapter 252). He watches Sam
    // fight Dareon at the Happy Port, dives into the canal after Sam, pounds
    // the water out of him, and tells him that he knows the dragons Sam has
    // asked about (A Wiki of Ice and Fire, Chapter 26 and Xhondo).
    'xhondo': {
      role: {
        it: 'Secondo su una nave delle Isole dell’Estate',
        en: 'Mate on a ship from the Summer Isles',
      },
      log: {
        it: 'È il secondo di una nave delle Isole dell’Estate. In un bordello di Braavos assiste alla rissa tra Samwell Tarly e Dareon, e quando Samwell viene gettato nel canale Xhondo si tuffa e tira fuori Samwell. Xhondo conosce i draghi di cui Samwell va chiedendo, e ne parla a Samwell.',
        en: 'He is the mate of a ship from the Summer Isles. In a Braavos brothel he watches Samwell Tarly fight Dareon, and when Samwell is thrown into the canal Xhondo dives in and pulls Samwell out. Xhondo knows of the dragons Samwell has been asking about, and tells Samwell so.',
      },
      status: [
        { episode: 42, chapter: 252, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 42,
          chapter: 252,
          source: 'chapter',
          value: { it: 'Nessuna casata', en: 'No house' },
        },
      ],
    },
    // Books only: his log is the prologue's (chapter 226), whose point of
    // view he is. Five years at the Citadel without a link, he tends an old
    // archmaester and his ravens; he steals the archmaester's key for a man
    // who calls himself an alchemist, takes the gold dragon in an alley, and
    // falls dead on the cobbles (A Wiki of Ice and Fire, Prologue and Pate
    // (novice); Ice and Fire Wiki, Pate). He opens dead, as the chapter
    // ends.
    'pate': {
      role: { it: 'Novizio della Cittadella', en: 'Novice of the Citadel' },
      log: {
        it: 'È arrivato alla Cittadella di Vecchia Città dalle Terre dell’Ovest, e in cinque anni non ha forgiato nemmeno un anello della sua catena. Si occupa di un vecchio arcimaestro e dei corvi dell’arcimaestro. Uno sconosciuto che si fa chiamare alchimista offre a Pate un dragone d’oro in cambio della chiave dell’arcimaestro. Pate ruba la chiave e in un vicolo riceve la moneta dall’alchimista. Pate consegna la chiave e cade morto sul selciato.',
        en: 'He came to the Citadel in Oldtown from the westerlands, and in five years he has not forged a single link of his chain. He looks after an old archmaester and the archmaester’s ravens. A stranger who calls himself an alchemist offers Pate a gold dragon for the archmaester’s key. Pate steals the key, and in an alley the alchemist gives Pate the coin. Pate hands over the key and falls dead on the cobbles.',
      },
      status: [
        { episode: 41, chapter: 226, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 41,
          chapter: 226,
          source: 'chapter',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // Books only: his log is what the prologue (226) and Samwell V (271)
    // tell. In the prologue a novice says that Marwyn believes the tales of
    // dragons and that a glass candle burns in his rooms; in Samwell V he
    // hears Sam's account of Aemon's belief about Daenerys, says the other
    // archmaesters might have killed Aemon, and leaves to find Daenerys,
    // telling Sam to forge his chain quickly and say nothing of dragons (A
    // Wiki of Ice and Fire, Prologue, Chapter 45 and Marwyn).
    'marwyn': {
      role: {
        it: 'Arcimaestro della Cittadella',
        en: 'Archmaester of the Citadel',
      },
      log: {
        it: 'Lo chiamano il Mago, e gli altri arcimaestri lo considerano inaffidabile. Si dice che nelle sue stanze bruci una candela di vetro. Ascolta Samwell Tarly riferire che maestro Aemon vedeva in Daenerys Targaryen la persona di cui parla la profezia, e Marwyn dice che gli altri arcimaestri avrebbero potuto uccidere Aemon per questo. Poi Marwyn parte per raggiungere Daenerys, e raccomanda a Samwell di forgiare in fretta la catena da maestro e di non parlare mai di draghi.',
        en: 'He is called the Mage, and the other archmaesters think him unsound. A glass candle is said to burn in his rooms. He hears Samwell Tarly tell how Maester Aemon believed Daenerys Targaryen to be the one the prophecy speaks of, and Marwyn says that the other archmaesters might have killed Aemon for it. Then Marwyn leaves to find Daenerys, telling Samwell to forge a maester’s chain quickly and never speak of dragons.',
      },
      status: [
        { episode: 50, chapter: 271, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 271,
          source: 'chapter',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
    // Books only: his log is what the prologue (226) and Samwell V (271)
    // tell. In the prologue he celebrates his copper link at an inn, splits
    // thrown apples with his arrows and tells his friends that Daenerys is
    // alive; in Samwell V he meets Sam at the Seneschal's Court, names
    // himself, takes Sam to Marwyn, and is told to look after Sam (A Wiki of
    // Ice and Fire, Prologue, Chapter 45 and Alleras).
    'alleras': {
      role: { it: 'Accolito della Cittadella', en: 'Acolyte of the Citadel' },
      log: {
        it: 'Lo chiamano la Sfinge: il padre era dorniano, la madre veniva dalle Isole dell’Estate. È un ottimo arciere. In una taverna di Vecchia Città festeggia un nuovo anello della sua catena e racconta agli amici che Daenerys Targaryen è viva. Quando Samwell Tarly arriva alla Cittadella, Alleras va incontro a Samwell e accompagna Samwell dall’arcimaestro Marwyn, che affida Samwell ad Alleras.',
        en: 'He is called the Sphinx: his father was Dornish, his mother from the Summer Isles. He is a fine archer. At an inn in Oldtown he celebrates a new link of his chain and tells his friends that Daenerys Targaryen is alive. When Samwell Tarly reaches the Citadel, Alleras meets Samwell and takes Samwell to Archmaester Marwyn, who leaves Samwell in Alleras’s care.',
      },
      status: [
        { episode: 50, chapter: 271, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 50,
          chapter: 271,
          source: 'chapter',
          value: { it: 'Cittadella', en: 'The Citadel' },
        },
      ],
    },
  },
  entries: [
    // #1845: the Wall, and Sam's road to Oldtown.
    // Show: "High Sparrow" (episode 43), Jon: "Take Lord Janos outside.
    // Olly, bring me my sword." (Game of Thrones Wiki, "High Sparrow",
    // quotes). Seasons 4 and 5 show him from "Breaker of Chains" (33) with
    // no spoken naming on the pages read (owner check). The books have no
    // Olly; Jon II of A Dance with Dragons (chapter 279), which the episode
    // adapts for the execution, only orders him. Italian: Italian
    // Wikipedia's Olly section.
    {
      id: 'olly',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 43,
      revealedAtChapter: 279,
      name: { it: 'Olly', en: 'Olly' },
      summary: {
        it: 'Un ragazzo dei Guardiani della notte, attendente del Lord Comandante Jon Snow.',
        en: 'A boy of the Night’s Watch, steward to Lord Commander Jon Snow.',
      },
      visual: { art: 'olly', tint: 'ice' },
    },
    // Show: "The House of Black and White" (episode 42), his first
    // appearance: at the choosing, a brother names Denys Mallister,
    // Commander of the Shadow Tower, as a candidate (Game of Thrones Wiki,
    // episode synopsis, reported). "The Wars To Come" (41) names him
    // before he is seen, Sam to Gilly: "Ser Denys Mallister has commanded
    // the Shadow Tower for 20 years" (Game of Thrones Wiki, Denys
    // Mallister, quoted). The gate stays at his first appearance, as
    // Brusco's does; whether that line moves it to 41 is an owner check.
    // Books: no quote read says his name in Samwell IV (219), Samwell V
    // (222) or Jon XII (223), as stage 4 found (#1752), so the record is
    // the show's alone; Samwell V, which the episode adapts for the
    // choosing, only orders it. Italian: the name is kept; Italian
    // Wikipedia has no section for him.
    {
      id: 'denys-mallister',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 42,
      revealedAtChapter: 222,
      name: { it: 'Denys Mallister', en: 'Denys Mallister' },
      summary: {
        it: 'Il comandante della Torre delle Ombre, uno dei castelli dei Guardiani della notte.',
        en: 'The commander of the Shadow Tower, one of the Night’s Watch’s castles.',
      },
      visual: { art: 'denys-mallister', tint: 'blue' },
    },
    // Books: Samwell III (site chapter 252), Xhondo to Sam after pulling him
    // from the canal: "Xhondo knows these dragons." (A Wiki of Ice and
    // Fire, Xhondo, quotes, citing Chapter 26). The show has no Xhondo;
    // episode 42, which adapts Samwell III for Arya's bravos, only orders
    // him. Italian: the name is kept; no Italian Wikipedia section, and the
    // Mondadori form is not checked.
    {
      id: 'xhondo',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 42,
      revealedAtChapter: 252,
      name: { it: 'Xhondo', en: 'Xhondo' },
      summary: {
        it: 'Un marinaio delle Isole dell’Estate che a Braavos salva Samwell Tarly dal canale.',
        en: 'A sailor from the Summer Isles who pulls Samwell Tarly from a canal in Braavos.',
      },
      visual: { art: 'xhondo', tint: 'orange' },
    },
    // Books: the prologue (site chapter 226), his own point of view; the
    // white ravens he tends call "Pate, Pate, Pate" whenever they see him
    // (A Wiki of Ice and Fire, Pate (novice): a paraphrase, not a quote
    // block, and not tied to the theft). No quote read has a person say his name in the chapter
    // (owner check). The show has no Pate; no season-5 episode adapts the
    // prologue, so the season's first episode, 41, only orders him.
    // Italian: Italian Wikipedia's Pate section.
    {
      id: 'pate',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 41,
      revealedAtChapter: 226,
      name: { it: 'Pate', en: 'Pate' },
      summary: {
        it: 'Un novizio della Cittadella di Vecchia Città, che in cinque anni non ha forgiato un solo anello.',
        en: 'A novice of the Citadel in Oldtown who forged not a single link in five years.',
      },
      visual: { art: 'pate', tint: 'sand' },
    },
    // Books: Samwell V (site chapter 271), his first appearance, where
    // Alleras tells Sam that one archmaester will believe him: Archmaester
    // Marwyn (A Wiki of Ice and Fire, Chapter 45, reported). The prologue
    // (226) names him aloud before he appears, Armen's "Marwyn is unsound"
    // (A Wiki of Ice and Fire, Marwyn, quotes); the gate is his first
    // appearance after it, as Brusco's is (owner check). The show has no
    // Marwyn; no season-5 episode adapts Samwell V, so the season's last
    // episode, 50, only orders him. Italian: the name is kept; no Italian
    // Wikipedia section, and the Mondadori form is not checked.
    {
      id: 'marwyn',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 271,
      name: { it: 'Marwyn', en: 'Marwyn' },
      summary: {
        it: 'Un arcimaestro della Cittadella, detto il Mago.',
        en: 'An archmaester of the Citadel, called the Mage.',
      },
      visual: { art: 'marwyn', tint: 'violet' },
    },
    // Books: Samwell V (site chapter 271), to Sam: "An acolyte. Alleras, by
    // some called Sphinx." (A Wiki of Ice and Fire, Alleras, quotes, citing
    // Chapter 45). The prologue (226) has him appear, named only in Pate's
    // narration on the pages read (owner check). The show has no Alleras;
    // the season's last episode, 50, only orders him. Italian: the name is
    // kept; no Italian Wikipedia section, and the Mondadori form is not
    // checked.
    {
      id: 'alleras',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 50,
      revealedAtChapter: 271,
      name: { it: 'Alleras', en: 'Alleras' },
      summary: {
        it: 'Un accolito della Cittadella e abile arciere, detto la Sfinge.',
        en: 'An acolyte of the Citadel and a fine archer, called the Sphinx.',
      },
      visual: { art: 'alleras', tint: 'green' },
    },
  ],
}

/**
 * The log entry of every season-5 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_4_PLACES` has season 4's. Empty until the
 * stage's places are filed.
 */
export const SEASON_5_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {}
