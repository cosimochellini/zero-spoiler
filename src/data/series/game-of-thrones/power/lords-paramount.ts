import type { PowerBody } from '~/data/features'
import type { ThronesVocabulary } from '~/data/series/game-of-thrones/records/saga'

/**
 * Bran I (site chapter 2) and "Winter Is Coming" (episode 1) open with Lord
 * Eddard Stark of Winterfell, Warden of the North, the first head of a great
 * house the story meets. The body opens there, with his seat.
 */
const NAMED = { revealedAtEpisode: 1, revealedAtChapter: 2 }

/**
 * The Red Wedding's rewards: in Tyrion VI of A Storm of Swords (site chapter
 * 197) Tywin tells Tyrion that Roose Bolton becomes Warden of the North and
 * that the crown will grant Riverrun to Emmon Frey once the Blackfish yields.
 * In "Mhysa" (episode 30) Roose is Warden of the North and Lord Walder calls
 * himself lord of Riverrun. Roose's and Walder's role steps, and Edmure's
 * capture, share the pair.
 */
const REWARDED = { episode: 30, chapter: 197 }

/**
 * The Lords Paramount (#2509): the head of each great house, one seat per
 * house's castle, in the epic's order (#2504). A seat is the castle, not the
 * house, so a holder from another house can sit in it. Its holder is the one
 * who rules the region from it, granted it by the crown or raised by the
 * region: a title held elsewhere (Petyr Baelish, Lord Paramount of the
 * Trident from Harrenhal) or a lordship under a living father (Ramsay, Lord
 * of Winterfell by marriage in the books) is not the seat.
 *
 * A death the story tells empties a seat, as One Piece's and Hunter x
 * Hunter's do, even past episode 60 (owner, #2504). A captive keeps the
 * seat unless their own role step, or a grant to someone else, takes it:
 * Edmure's does at 30 / 197, while Eddard keeps his from his arrest to his
 * death, as the Kingsguard's captives keep theirs. A holder whose castle is taken keeps the seat
 * unless their own role step says they lost it (Walder Frey in the show). An
 * acting holder, a regent or a claimant takes no seat, as Feitan does not
 * take the Phantom Troupe's (#1445): Bran as Lord of Winterfell in Robb's
 * absence, Lysa and Petyr for Robin, Theon as Prince of Winterfell, the
 * claimants at the kingsmoot, and Ellaria, who rules Dorne in the show with
 * no title. Every holding is in
 * `docs/content-provenance/game-of-thrones-ranks-lords-paramount.md`.
 *
 * Season 7 (#2574) moves one seat, through Olenna's death at 63. Sansa
 * rules the North while Jon is away, acting, so he keeps Winterfell. The
 * Unsullied take Casterly Rock and the Lannisters Highgarden, and neither
 * names a lord; Randyll is promised the Wardenship of the South, not the
 * castle; and Littlefinger, Lord Protector of the Vale, rules for Robin.
 *
 * Season 8 (#2660) moves four seats: Sansa takes Winterfell at 68, Gendry
 * Storm's End at 71, Euron's death empties Pyke at 72, and Bronn takes
 * Highgarden at 73. The Dragonpit names Edmure and Yara with no title the
 * episode speaks, and the wiki's Tyrion at Casterly Rock is an inference,
 * so those seats stay vacant, as the unnamed Prince of Dorne leaves
 * Sunspear.
 */
export const LORDS_PARAMOUNT: PowerBody<ThronesVocabulary> = {
  ...NAMED,
  id: 'lords-paramount',
  kind: 'council',
  description: [
    {
      episode: 1,
      chapter: 2,
      value: {
        en: 'The lords who rule the regions of the Seven Kingdoms, each from the castle of a great house.',
        it: 'I lord che governano le regioni dei Sette Regni, ognuno dal castello di una grande casata.',
      },
    },
    // The show's alone (#2660): the North leaves the realm, and the king is
    // hailed Lord of the Six Kingdoms, "The Iron Throne" (episode 73).
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: {
        en: 'The lords who rule the regions of Westeros, each from the castle of a great house. The North has left the realm, and the rest are now the Six Kingdoms.',
        it: 'I lord che governano le regioni di Westeros, ognuno dal castello di una grande casata. Il Nord ha lasciato il reame, e le altre regioni ora formano i Sei Regni.',
      },
    },
  ],
  seats: [
    {
      told: NAMED,
      title: { en: 'Winterfell', it: 'Grande Inverno' },
      holders: [
        { episode: 1, chapter: 2, value: 'eddard-stark' },
        // Beheaded: "Baelor" (episode 9), Arya V (site chapter 66), his
        // status step.
        { episode: 9, chapter: 66, value: null },
        // The news reaches Robb and his lords proclaim him King in the North:
        // "Fire and Blood" (episode 10), Catelyn XI (site chapter 72), his
        // role step. He keeps the seat while Theon holds the castle.
        { episode: 10, chapter: 72, value: 'robb-stark' },
        // Killed at the Red Wedding: his status step.
        { episode: 29, chapter: 195, value: null },
        { ...REWARDED, value: 'roose-bolton' },
        // Ramsay kills his father and is Lord Bolton, master of Winterfell:
        // "Home" (episode 52), the show's alone, his role step. The books
        // keep Roose alive.
        { episode: 52, chapter: 344, source: 'episode', value: 'ramsay-snow' },
        // Dead after the Battle of the Bastards: his status step.
        { episode: 59, chapter: 344, source: 'episode', value: null },
        // The northern lords proclaim him King in the North: "The Winds of
        // Winter" (episode 60), his role step.
        { episode: 60, chapter: 344, source: 'episode', value: 'jon-snow' },
        // The lords rebuke Jon for bending the knee, so he is a former king,
        // and Sansa is Lady of Winterfell: "Winterfell" (episode 68), both
        // role steps (#2660). Queen in the North from 73, she keeps it.
        { episode: 68, chapter: 344, source: 'episode', value: 'sansa-stark' },
      ],
    },
    {
      // Lord Tywin of Casterly Rock at his army's camp: Tyrion VII (site
      // chapter 57); "You Win or You Die" (episode 7), his gate.
      told: { revealedAtEpisode: 7, revealedAtChapter: 57 },
      title: { en: 'Casterly Rock', it: 'Castel Granito' },
      holders: [
        { episode: 7, chapter: 57, value: 'tywin-lannister' },
        // Shot by Tyrion: "The Children" (episode 40), Tyrion XI (site
        // chapter 221).
        { episode: 40, chapter: 221, value: null },
        // The books' alone: Cersei is acknowledged Lady of Casterly Rock; A
        // Feast for Crows' Cersei I (229) and Cersei II (233) index the
        // title, and the holding takes the later, safe one (Ice and Fire
        // Wiki, House Lannister). She keeps it as the Faith's captive from
        // 269. Episode 41 only orders it. The show never says who holds
        // Tywin's titles.
        {
          episode: 41,
          chapter: 233,
          source: 'chapter',
          value: 'cersei-lannister',
        },
      ],
    },
    {
      // The books meet Lord Hoster on his sickbed in Catelyn XI (site
      // chapter 72); the show meets him at his funeral in "Walk of
      // Punishment" (episode 23).
      told: { revealedAtEpisode: 23, revealedAtChapter: 72 },
      title: { en: 'Riverrun', it: 'Delta delle Acque' },
      holders: [
        // The books' alone: the show never has him alive. Episode 23 only
        // orders it.
        { episode: 23, chapter: 72, source: 'chapter', value: 'hoster-tully' },
        // The show's alone: Hoster is dead at his funeral, and the episode
        // has Edmure as lord (Game of Thrones Wiki, Edmure Tully, citing
        // GOT303). Chapter 179, Hoster's death in the books, only orders it.
        { episode: 23, chapter: 179, source: 'episode', value: 'edmure-tully' },
        // The books' alone: lord after his father, Catelyn IV of A Storm of
        // Swords (site chapter 179). Episode 26, his role step's, only
        // orders it.
        { episode: 26, chapter: 179, source: 'chapter', value: 'edmure-tully' },
        // A captive of the Freys, stripped of the seat as his role step is;
        // the books' crown promises it to Emmon once the castle yields.
        { ...REWARDED, source: 'chapter', value: null },
        // Lord Walder takes it in the show, his role step.
        { ...REWARDED, source: 'episode', value: 'walder-frey' },
        // The Blackfish retakes the castle: "The Door" (episode 55), the
        // show's alone; Walder's role step says he has lost it.
        { episode: 55, chapter: 344, source: 'episode', value: null },
        // Named Lord of Riverrun at Jaime V (259), he holds the castle once
        // it yields: Jaime VII of A Feast for Crows (site chapter 270), the
        // books' alone, his role step. Episode 58 only orders it.
        { episode: 58, chapter: 270, source: 'chapter', value: 'emmon-frey' },
        // Back in Frey hands after the surrender: "No One" (episode 58), the
        // show's alone, Walder's role step. Chapter 270 only orders it.
        { episode: 58, chapter: 270, source: 'episode', value: 'walder-frey' },
        // Killed by Arya: his status step.
        { episode: 60, chapter: 344, source: 'episode', value: null },
      ],
    },
    {
      // Lord Robert Arryn of the Eyrie, a child on his mother's lap: Catelyn
      // VI (site chapter 35), "The Wolf and the Lion" (episode 5), his gate
      // and role step. His mother, then Petyr Baelish, rule for him.
      told: { revealedAtEpisode: 5, revealedAtChapter: 35 },
      title: { en: 'The Eyrie', it: 'Nido dell’Aquila' },
      holders: [{ episode: 5, chapter: 35, value: 'robin-arryn' }],
    },
    {
      // Lord Mace Tyrell of Highgarden: Sansa VIII of A Clash of Kings (site
      // chapter 139), "The Lion and the Rose" (episode 32), his gate and
      // role step.
      told: { revealedAtEpisode: 32, revealedAtChapter: 139 },
      title: { en: 'Highgarden', it: 'Alto Giardino' },
      holders: [
        { episode: 32, chapter: 139, value: 'mace-tyrell' },
        // Mace dies in the Great Sept, and his mother is the head of House
        // Tyrell: "The Winds of Winter" (episode 60), the show's alone, her
        // role step. The books keep Mace alive.
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: 'olenna-tyrell',
        },
        // Dead at Highgarden: "The Queen's Justice" (episode 63), the show's
        // alone, her status step in `records/season-3.ts`. No one holds the
        // castle after her within season 7.
        { episode: 63, chapter: 344, source: 'episode', value: null },
        // Promised the castle by Tyrion at 71, Bronn holds it as King Bran's
        // master of coin: "The Iron Throne" (episode 73), his role step.
        { episode: 73, chapter: 344, source: 'episode', value: 'bronn' },
      ],
    },
    {
      // Prince Doran Martell: The Captain of Guards (site chapter 228), his
      // gate and the show's, episode 44.
      told: { revealedAtEpisode: 44, revealedAtChapter: 228 },
      title: { en: 'Sunspear', it: 'Lancia del Sole' },
      holders: [
        { episode: 44, chapter: 228, value: 'doran-martell' },
        // Killed by Ellaria: "The Red Woman" (episode 51), the show's alone,
        // his status step. She rules Dorne after him with no title.
        { episode: 51, chapter: 344, source: 'episode', value: null },
      ],
    },
    {
      // Lord Balon Greyjoy at Pyke: Theon I of A Clash of Kings (site chapter
      // 85), "The Night Lands" (episode 12), his gate and role step.
      told: { revealedAtEpisode: 12, revealedAtChapter: 85 },
      title: { en: 'Pyke', it: 'Pyke' },
      holders: [
        // He crowns himself King of the Iron Islands at 16 / 120 and keeps
        // the seat.
        { episode: 12, chapter: 85, value: 'balon-greyjoy' },
        // Fallen from a bridge at Pyke: his status step.
        { episode: 52, chapter: 189, value: null },
        // The kingsmoot shouts him king: "The Door" (episode 55), The Drowned
        // Man (site chapter 245). In the books he claims the Seastone Chair
        // before it (244), as a claimant.
        { episode: 55, chapter: 245, value: 'euron-greyjoy' },
        // Killed by Jaime below the Red Keep: "The Bells" (episode 72), the
        // show's alone, his status step (#2524).
        { episode: 72, chapter: 344, source: 'episode', value: null },
      ],
    },
    {
      // Renly is Lord of Storm's End from Sansa I (site chapter 16), and the
      // show has him lord at the parley near the castle in "Garden of Bones"
      // (episode 14). The seat's title names the castle, so it waits for the
      // castle's own record (`records/season-2.ts`): Catelyn III (site
      // chapter 105), where Renly's host camps below it, and "The Prince of
      // Winterfell" (episode 18) in the show, by when Renly is dead. So the
      // show's reader meets the seat held by Stannis, and the books' reader
      // meets Renly in it at 105 (owner, #2509: late, not a leak).
      told: { revealedAtEpisode: 18, revealedAtChapter: 105 },
      title: { en: 'Storm’s End', it: 'Capo Tempesta' },
      holders: [
        // Episode 18, the seat's, only orders the books' holdings.
        {
          episode: 18,
          chapter: 105,
          source: 'chapter',
          value: 'renly-baratheon',
        },
        // Killed by the shadow: his status step.
        { episode: 18, chapter: 107, source: 'chapter', value: null },
        // The show's alone: Renly's stormlords swear to Stannis in "The
        // Ghost of Harrenhal" (15), and he takes Storm's End as his own (Game
        // of Thrones Wiki, Stannis Baratheon, citing GOT205, and Lord of
        // Storm's End). He holds it when the seat opens; chapter 105, the
        // seat's, only orders it.
        {
          episode: 18,
          chapter: 105,
          source: 'episode',
          value: 'stannis-baratheon',
        },
        // Killed by Brienne: "Mother's Mercy" (episode 50), the show's alone,
        // his status step.
        { episode: 50, chapter: 344, source: 'episode', value: null },
        // Daenerys legitimizes Gendry as a Baratheon and names him Lord of
        // Storm's End at the feast: "The Last of the Starks" (episode 71),
        // the show's alone, his role step.
        { episode: 71, chapter: 344, source: 'episode', value: 'gendry' },
        // The castle yields to Stannis once Ser Cortnay is dead: Tyrion X of
        // A Clash of Kings (site chapter 118), the books' alone.
        {
          episode: 18,
          chapter: 118,
          source: 'chapter',
          value: 'stannis-baratheon',
        },
      ],
    },
  ],
}
