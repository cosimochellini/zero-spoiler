import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './media'

/**
 * Season 4 and the rest of *A Storm of Swords*: the stories of the characters
 * the fourth stage files (#1739), each at the first episode and the first
 * site chapter by whose end the reader knows all of it, on the earlier
 * seasons' rules (`season-1.chronicle.ts` to `season-3.chronicle.ts`). A
 * returning character's stage-4 stories go in the module that first filed
 * them, so this one holds only the stage's new cast.
 *
 * The King's Landing cast (#1771) comes first. The show and the books tell
 * the royal wedding, the trial, the escape and the deaths of Tywin and Shae
 * in different scenes, so every story is one medium's. A show story sits at
 * the King's Landing chapter its episode adapts: Tyrion VI, 197, stays with
 * the third stage's episode 30; Tyrion VII, 202, for the Shae scenes of 31
 * and 32; Jaime VII, 206, for the Red Keep of 31 and the sept of 33; Jaime
 * VIII, 211, for the White Book of 31; Tyrion VIII, 204, for the wedding of
 * 32; Sansa V, 205, for Dontos's 33; Tyrion IX, 210, for the cell and the
 * judges of 33, 36 and 37; Jaime IX, 216, for the crowning and Margaery of
 * 34 and 35; Tyrion X, 214, for the trial's end of 36 and the combat of 38;
 * Tyrion XI, 221, for Jaime's visit of 34 and the escape of 40. A book story
 * sits at the episode that adapts its chapter: 30 for Tyrion VI, 32 for
 * Sansa IV and Tyrion VIII, 33 for Sansa V and the sept of Jaime VII, 31 for
 * the rest of Jaime VII, 35 for Jaime IX (Tommen's king step), 36 for Tyrion
 * IX (Taena's gate) and Shae's testimony, 37 for Bronn's betrothal, 38 for
 * Tyrion X's combat and 40 for Tyrion XI. Taena Merryweather is the books'
 * alone, so her one story is a book story, at her gate.
 *
 * The Eyrie cast (#1773) follows, on the same rules. The show and the books
 * part over Sansa's escape, Lysa's wedding, the snow castle and Lysa's death,
 * so every story is again one medium's. A show story sits at the chapter its
 * episode adapts: Tyrion VII, 202, for the garden and the godswood of 31;
 * Tyrion VIII, 204, for the feast of 32; Sansa V, 205, for the ship of 33
 * and 34; Sansa VI, 212, for the Eyrie of 35; Sansa VII, 224, for the snow
 * of 37; and Sansa I of A Feast for Crows, 236, past the stage, for the
 * lords' questions of 38, which only orders those stories (#852). A book
 * story sits at the episode that adapts its chapter: 32 for Sansa IV and
 * Tyrion VIII, 33 for Sansa V, 35 for Sansa VI and 37 for Sansa VII. Oswell
 * Kettleblack is the books' alone, so his one story is a book story, at his
 * gate, 35 / 212.
 *
 * Dorne's visitors (#1772) file no new character: Oberyn's and Ellaria's
 * stories go in `season-3.chronicle.ts`, Gregor's in `season-1.chronicle.ts`.
 * The show and the books tell Oberyn's arrival, his bargain and the trial by
 * combat in different scenes, so here too every story is one medium's. A
 * show story sits at the chapter its scene adapts, on the King's Landing
 * pins: Tyrion V, 182, for Oberyn's arrival in 31; Tyrion VIII, 204, for the
 * wedding of 32; Tyrion IX, 210, for the bargain of 33 and the cells of 37;
 * Jaime IX, 216, for the gardens of 35; Tyrion X, 214, for the trial of 36
 * and the combat of 38. Gregor's 40 sits at Cersei II of A Feast for Crows,
 * 233, the chapter that tells Qyburn and the venom (#852), as Qyburn's step
 * does. A book story sits at the episode that adapts its chapter, or at 31,
 * Oberyn's show gate, when it names him: Tyrion VI (197) and Jaime VII (206)
 * at 31, Sansa IV and Tyrion VIII (203, 204) at 32, Tyrion IX (210) at 37,
 * and Tyrion X and Jaime IX (214, 216) at 38, after the combat they follow.
 *
 * Brienne, Pod and Jaime’s road (#1775) files no new character either:
 * Jaime’s, Podrick’s and Hot Pie’s stories go in `season-1.chronicle.ts`,
 * Brienne’s in `season-2.chronicle.ts`, Qyburn’s and Steelshanks Walton’s in
 * `season-3.chronicle.ts`. The show sends Brienne out with Podrick; the books
 * send her alone at Jaime IX (216), and Podrick and her search wait for A
 * Feast for Crows. A show story in King’s Landing sits at the chapter its
 * scene adapts, on the King’s Landing pins; one on Brienne’s road at the
 * Brienne chapter of A Feast for Crows its episode page lists (#852):
 * Brienne III (240) for 35, Brienne VI (257) for 37 and Brienne VIII (268)
 * for 40. Qyburn’s 40 sits at Cersei II (233), as Gregor’s does. A book
 * story sits at the episode that adapts its chapter: 33 for Jaime VII (206,
 * the sept), 32 for Jaime VIII (211, after the show’s 31), 35 for Jaime IX
 * (216), 38 for Tyrion X (214) and 40 for Tyrion XI (221); Brienne’s and
 * Steelshanks’s 206 at 31.
 *
 * Arya and the Hound (#1774) file no new character either: Arya's, Sandor's
 * and Lommy's stories go in `season-1.chronicle.ts`, Polliver's and the
 * Tickler's in `season-2.chronicle.ts`. The show parts the pair at Brienne's
 * fight and lets Arya kill Polliver; the books part them after the inn at
 * the crossroads, where the Hound kills Polliver and Arya the Tickler, and
 * the Hound's wound turns to fever. So every story is one medium's, and none
 * says the Hound dies. A show story sits at the Arya chapter its episode
 * adapts: Arya XIII, 218, for 31, 37 and 40; Arya XII, 209, for 33 and for
 * the road of 35; Cat of the Canals of A Feast for Crows, 260, for the
 * Bloody Gate of 38 (#852). A book story sits at the episode that adapts its
 * part: 37 for Arya XII, 31 for the inn of Arya XIII and 40 for the road
 * after it. Rorge and Biter have no show record (#1490), so the show's 37
 * leaves them unnamed, and the harbour and the Braavosi captain stay
 * unnamed in both media. Sally, the farmer's daughter of 33, is the show's
 * alone (#2601), so her one story is a show story at her own pair, 33 /
 * 344: a story's chapter is never below its record's, so the farm, which
 * Sandor's telling orders at Arya XII, 209, sits at 344 here (#2605). Her
 * father stays unnamed, and her story says nothing of season 7.
 *
 * Essos and Meereen (#1778) file one new character, Oznak zo Pahl, the
 * books' alone, whose one story is a book story at his gate, 33 / 201.
 * Daenerys's, Jorah's and Barristan's stories go in `season-1.chronicle.ts`, Arstan's, Belwas's and Drogon's in
 * `season-2.chronicle.ts`, Missandei's, Grey Worm's, Daario's and Mero's in
 * `season-3.chronicle.ts`. The show takes Meereen through Grey Worm's
 * uprising and Daario's champion and unmasks Jorah with Robert's pardon;
 * the books take it through the sewers after Belwas's duel, and unmask Arstan
 * and Jorah together in Daenerys V. So every story is one medium's. A show
 * story sits at the latest chapter its episode page lists for its scenes:
 * Daenerys V, 201, for 31, 33 and 34; Daenerys VI, 215, for 38; and, past
 * the stage (#852), A Dance with Dragons' Daenerys I, 274, for 36, Daenerys
 * II, 283, for 40, Daenerys III, 288, for 35 and Daenerys VI, 308, for 37.
 * A book story sits at 33 for Daenerys V (Oznak's gate) and at 38 for
 * Daenerys VI. Hizdahr, Fennesz, Zalla, Ben Plumm and the butcher of Astapor
 * stay unnamed, and Rhaegal and Viserion, whose show records open at 41.
 *
 * The Wall and beyond (#1776) files four new characters here: Karl Tanner,
 * the show's, Coldhands and Cotter Pyke, the books', and the three-eyed
 * crow, who opens on screen at 40 and in the books only at 306; Mag the
 * Mighty's stories go in `season-3.chronicle.ts` and the returning cast's
 * in the module that first filed each. The media tell the stage in
 * different scenes: Craster's Keep, Karl and the show's battle and deaths
 * are the show's; Coldhands, Cotter Pyke, Jon's trial and the choosing at
 * 223 are the books'. So every story is one medium's. A show story sits at
 * the chapter its episode adapts: Bran I of A Dance with Dragons, 276, for
 * the road north and Craster's Keep (32, 34, 35), Jon VII, 199, for the
 * raids (33, 38) and the deaths of 39, Jon VIII, 208, for the rest of the
 * battle, Jon X and XI, 217 and 220, for 40, Davos I of A Dance with
 * Dragons, 281, for Braavos (36), Bran II, 285, and Bran III, 306, for the
 * cave (#852), and Jojen's show death at its pair, 40 / 344. A book story sits at the episode that
 * adapts its chapter, or at the step it tells. The show's Thenn leader stays
 * unnamed (the record named Styr is the books'), and so do Locke, Olly and
 * the child of the forest; Mag is named only from episode 40.
 *
 * The Dreadfort (#1777) files no new character either: Theon's and Roose's
 * stories go in `season-1.chronicle.ts`, Ramsay's and Yara's in
 * `season-2.chronicle.ts`, Myranda's in `season-3.chronicle.ts`. The books
 * tell the Dreadfort, Theon as Reek and Moat Cailin in A Dance with Dragons,
 * past the stage (#852), and the raid and Myranda belong to the show alone,
 * so every show story sits at the Reek chapter that orders it, as the
 * group's relationships do: Reek I, 284, for the hunt of 32 (Roose's 32 at
 * Reek II, 292, where the books bring him north); Reek II, 292, for the
 * bath of 36 and Moat Cailin of 38; The Wayward Bride, 298, for Yara's raid
 * of 36. Inside the stage the books reach only Jaime IX (216), where the
 * crown legitimises Ramsay and names Roose Warden of the North, so Roose's
 * and Ramsay's book stories sit there, at episode 38, the show's
 * legitimisation (#1788). Moat Cailin opens at 38 (#1741), so the 32 and 36
 * stories call it the ironborn's stronghold that bars the road north. The
 * hunted girl, Roose's wife, the man he sends after the Stark boys and
 * Moat Cailin's commander and his killer stay unnamed (#1788).
 */
export const season4Chronicles = {
  // King’s Landing (#1771).
  'taena-merryweather': [
    inBooks(
      [36, 210],
      { it: 'La testimone della regina', en: 'The queen’s witness' },
      {
        it: 'Taena Merryweather è la moglie di lord Merryweather, venuto ad Approdo del Re con l’esercito dei Tyrell per il fidanzamento di [[margaery-tyrell|Margaery]] con re [[joffrey-baratheon|Joffrey]]. È al banchetto di nozze in cui il re muore. Al processo a [[tyrion-lannister|Tyrion]] è una dei molti testimoni di [[cersei-lannister|Cersei]], e giura di aver visto Tyrion versare qualcosa nel vino del re.',
        en: 'Taena Merryweather is the wife of Lord Merryweather, who came to King’s Landing with the Tyrell host for [[margaery-tyrell|Margaery]]’s betrothal to King [[joffrey-baratheon|Joffrey]]. She is at the wedding feast where the king dies. At [[tyrion-lannister|Tyrion]]’s trial she is one of [[cersei-lannister|Cersei]]’s many witnesses, and swears that she saw Tyrion drop something into the king’s wine.',
      },
    ),
    // King’s Landing, the fifth stage (#1866).
    inBooks(
      [43, 238],
      { it: 'Una spia tra le ancelle', en: 'A spy among the maids' },
      {
        it: 'Durante il banchetto di nozze di [[tommen-baratheon|Tommen]], [[cersei-lannister|Cersei]] esce a prendere aria, e Taena la raggiunge. Taena le dice che una delle ancelle di Cersei spia per le cugine di [[margaery-tyrell|Margaery]]. Cersei intuisce di quale ancella si tratti, e promette a lady Merryweather una ricompensa se sarà vero. Quando Cersei le chiede perché glielo racconti, Taena risponde che vuole il meglio per il marito e per il figlio, e che Cersei può far salire la famiglia di Taena.',
        en: 'During [[tommen-baratheon|Tommen]]’s wedding feast, [[cersei-lannister|Cersei]] goes out for some air, and Taena meets her there. Taena tells Cersei that one of Cersei’s maids is a spy for [[margaery-tyrell|Margaery]]’s cousins. Cersei guesses which maid it is, and promises Lady Merryweather a reward if it proves true. Asked by Cersei why she brings this to her, Taena answers that she wants what is best for her husband and her son, and that Cersei can help Taena’s family rise.',
      },
    ),
    inBooks(
      [42, 243],
      { it: 'Un ammiratore segreto', en: 'A secret admirer' },
      {
        it: 'Negli appartamenti di [[cersei-lannister|Cersei]] Taena le racconta che Dorcas ha un debole per [[osney-kettleblack|Osney Kettleblack]], e lascia capire che a lei stessa piacciono gli uomini pericolosi e sfregiati. Quando Cersei cerca di sapere il nome di una vecchia fiamma di Taena, Taena elude la domanda. Quella notte Cersei affida a Taena un compito: far sapere a [[margaery-tyrell|Margaery]] che Margaery ha un ammiratore segreto, e fare il nome di Osney solo se Margaery lo chiede.',
        en: 'In [[cersei-lannister|Cersei]]’s rooms Taena tells her that Dorcas fancies [[osney-kettleblack|Osney Kettleblack]], and hints that she herself likes dangerous, scarred men. When Cersei tries to learn the name of Taena’s old flame, Taena turns the question aside. That night Cersei gives Taena a task: to let [[margaery-tyrell|Margaery]] know that Margaery has a secret admirer, and to name Osney only if Margaery asks.',
      },
    ),
    inBooks(
      [44, 258],
      { it: 'Domande a letto', en: 'Questions in bed' },
      {
        it: 'Nel letto di [[cersei-lannister|Cersei]] Taena fa domande, e quando Cersei teme che Taena riferisca le risposte a [[margaery-tyrell|Margaery]], Taena giura che i segreti di Cersei sono al sicuro con lei. Una guardia le interrompe: [[falyse-stokeworth|Falyse Stokeworth]] implora di vedere la regina. Quando Cersei torna a letto, ubriaca, comincia ad accarezzare Taena, reclamando i suoi diritti di regina, come faceva [[robert-baratheon|Robert]] con Cersei quando era ubriaco.',
        en: 'In [[cersei-lannister|Cersei]]’s bed, Taena asks questions, and when Cersei worries that Taena will carry the answers to [[margaery-tyrell|Margaery]], Taena swears that Cersei’s secrets are safe with her. A guard interrupts them: [[falyse-stokeworth|Falyse Stokeworth]] begs to see the queen. When Cersei comes back to bed, drunk, she begins to fondle Taena, claiming her rights as queen, as [[robert-baratheon|Robert]] used to do with Cersei when he was drunk.',
      },
    ),
    inBooks(
      [46, 265],
      { it: 'Un cantore a cena', en: 'A singer to dinner' },
      {
        it: 'Quando [[pycelle|Pycelle]] confessa di preparare il tè della luna per [[margaery-tyrell|Margaery]], Taena si chiede ad alta voce come Margaery possa essere stata così sciocca. [[cersei-lannister|Cersei]] chiede a Taena e al marito, [[orton-merryweather|lord Orton]], di portare a cena quella sera il cantore preferito di Margaery, il [[blue-bard|Bardo Blu]]. Dopo che il cantore è stato piegato, Taena convince Cersei a far dichiarare innocente [[alla-tyrell|Alla]], la cugina di Margaery, perché Alla possa testimoniare contro Margaery e le altre cugine.',
        en: 'When [[pycelle|Pycelle]] confesses to brewing moon tea for [[margaery-tyrell|Margaery]], Taena wonders aloud how Margaery could be so foolish. [[cersei-lannister|Cersei]] asks Taena and her husband, [[orton-merryweather|Lord Orton]], to bring Margaery’s favourite singer, the [[blue-bard|Blue Bard]], to dinner that night. After the singer has been broken, Taena persuades Cersei to have Margaery’s cousin [[alla-tyrell|Alla]] named innocent, so that Alla may bear witness against Margaery and the other cousins.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Il giudizio per combattimento', en: 'Trial by battle' },
      {
        it: 'Taena va con [[cersei-lannister|Cersei]] in lettiga al Grande Tempio di Baelor, dove è trattenuta [[margaery-tyrell|Margaery]]. Lungo la strada Taena chiede che cosa succederà se Margaery pretenderà un giudizio per combattimento. Cersei sorride: il campione di Margaery deve essere un cavaliere della Guardia reale, ser [[osmund-kettleblack|Osmund]] è fratello di uno degli accusatori di Margaery, e ser [[meryn-trant|Meryn Trant]], dice Cersei, quel giorno non si sentirà bene. Al tempio Taena va a parlare con le cugine di Margaery. Quando la Fede si rivolta contro Cersei, Cersei teme ciò che Taena potrebbe raccontare ai septon. Poco dopo Taena e il marito [[orton-merryweather|Orton]] fuggono da corte.',
        en: 'Taena rides with [[cersei-lannister|Cersei]] in a litter to the Great Sept, where [[margaery-tyrell|Margaery]] is held. On the way Taena asks what will happen if Margaery demands a trial by battle. Cersei smiles: Margaery’s champion must be a knight of the Kingsguard, Ser [[osmund-kettleblack|Osmund]] is brother to one of her accusers, and Ser [[meryn-trant|Meryn Trant]], Cersei says, will not be feeling well when the time comes. At the sept Taena goes to speak with Margaery’s cousins. When the Faith turns on Cersei, Cersei fears what Taena might tell the septons. Soon after, Taena and her husband [[orton-merryweather|Orton]] flee the court.',
      },
    ),
  ],
  // The Eyrie (#1773).
  'oswell-kettleblack': [
    inBooks(
      [35, 212],
      { it: 'Il rematore', en: 'The oarsman' },
      {
        it: 'La notte in cui muore re [[joffrey-baratheon|Joffrey]], Oswell aspetta su una piccola barca alla riva del fiume e porta [[sansa-stark|Sansa Stark]] e ser [[dontos-hollard|Dontos]] fino alla nave di [[petyr-baelish|Petyr Baelish]]. Nelle Dita aiuta a portare a terra Sansa e Petyr. Alla torre Petyr lo fa avvicinare perché Sansa lo guardi bene, e lei lo riconosce come un Kettleblack. Petyr le racconta che, quando [[bronn|Bronn]], l’uomo di [[tyrion-lannister|Tyrion]], cercava spade da assoldare, è stato Petyr stesso a consigliare a Oswell di mandare i tre figli ad Approdo del Re, tra cui [[osmund-kettleblack|Osmund]].',
        en: 'On the night King [[joffrey-baratheon|Joffrey]] dies, Oswell waits in a skiff on the riverbank and rows [[sansa-stark|Sansa Stark]] and Ser [[dontos-hollard|Dontos]] out to [[petyr-baelish|Petyr Baelish]]’s ship. In the Fingers he helps row Sansa and Petyr ashore. At the tower Petyr calls him up so that Sansa can take a good look at him, and she knows him for a Kettleblack. Petyr tells her that when [[bronn|Bronn]], [[tyrion-lannister|Tyrion]]’s man, was hiring swords, it was Petyr who advised Oswell to send his three sons to King’s Landing, [[osmund-kettleblack|Osmund]] among them.',
      },
    ),
  ],
  // Arya and the Hound (#2605).
  'sally': [
    onScreen(
      [33, 344],
      { it: 'Lo stufato di coniglio', en: 'Rabbit stew' },
      {
        it: 'Sally vive con il padre in una fattoria delle Terre dei Fiumi. Sua madre è morta da tempo. Sally e il padre trovano [[arya-stark|Arya]] e [[sandor-clegane|Sandor]] sulla loro terra. Arya dice che Sandor è suo padre, un cavaliere al servizio di Casa Tully, e il padre di Sally li ospita per la notte e divide con loro il cibo. Racconta che Sally cucina lo stufato di coniglio come faceva sua madre. Offre anche a Sandor una paga perché resti a lavorare alla fattoria e a scacciare i predoni, e Sandor accetta. Al mattino le urla di Sally svegliano Arya: Sandor ha picchiato il padre di Sally e gli ha preso l’argento.',
        en: 'Sally lives with her father on a farm in the Riverlands. Her mother died some time ago. Sally and her father come upon [[arya-stark|Arya]] and [[sandor-clegane|Sandor]] on their land. Arya says that Sandor is her father, a knight in the service of House Tully, and Sally’s father takes the two of them in for the night and shares his food. He says that Sally makes rabbit stew as her mother used to. He also offers Sandor pay to stay, work the farm and drive off raiders, and Sandor agrees. In the morning Sally’s screams wake Arya: Sandor has beaten Sally’s father and taken his silver.',
      },
    ),
  ],
  // Essos and Meereen (#1778).
  'oznak-zo-pahl': [
    inBooks(
      [33, 201],
      { it: 'L’eroe di Meereen', en: 'The hero of Meereen' },
      {
        it: 'Oznak appartiene alla casata Pahl, un’antica famiglia di schiavisti di Meereen: suo padre comanda la guardia cittadina e suo zio è l’uomo più ricco della città. Quando [[daenerys-targaryen|Daenerys]] assedia Meereen, Oznak esce su un destriero bianco, armato di una lancia di quattordici piedi, e la sfida a mandargli contro un campione. Per un’ora insulta gli uomini della regina, e guida i difensori della città a orinare verso l’esercito di Daenerys. Daenerys manda [[strong-belwas|Belwas il Forte]]. Belwas schiva le cariche di Oznak, ne ferisce il cavallo e si lascia colpire una volta dalla spada di Oznak, poi uccide Oznak e gli taglia la testa.',
        en: 'Oznak is a scion of the House of Pahl, an old slaving family of Meereen: his father commands the city guard and his uncle is the richest man in the city. When [[daenerys-targaryen|Daenerys]] lays siege to Meereen, Oznak rides out on a white charger with a fourteen-foot lance and challenges her to send a champion. For an hour he insults her men, and leads the city’s defenders in urinating toward her host. Daenerys sends [[strong-belwas|Strong Belwas]]. Belwas sidesteps Oznak’s charges, wounds Oznak’s horse and takes one cut from Oznak’s sword, then kills Oznak and cuts off his head.',
      },
    ),
  ],
  // The Wall and beyond (#1776).
  'karl-tanner': [
    onScreen(
      [34, 276],
      { it: 'Il teschio di Mormont', en: 'Mormont’s skull' },
      {
        it: 'Alla Fortezza di Craster gli ammutinati mangiano le scorte di Craster e abusano delle sue mogli. Karl, un sicario di Approdo del Re prima di prendere il nero, beve vino dal teschio del Lord Comandante [[jeor-mormont|Jeor Mormont]] e si vanta del proprio passato. Una delle mogli di Craster porta l’ultimo figlio maschio come dono agli dèi, e Karl fa lasciare il neonato all’aperto da [[rast|Rast]]. Poi gli ammutinati catturano [[bran-stark|Bran]] e i suoi compagni. Karl minaccia di uccidere i Reed finché Bran non rivela chi è.',
        en: 'At Craster’s Keep the mutineers eat Craster’s stores and abuse his wives. Karl, a hired killer in King’s Landing before he took the black, drinks wine from the skull of Lord Commander [[jeor-mormont|Jeor Mormont]] and boasts of his past. One of Craster’s wives brings the last son as a gift to the gods, and Karl has [[rast|Rast]] leave the baby out on open ground. Then the mutineers catch [[bran-stark|Bran]] and his companions. Karl threatens to kill the Reeds until Bran says who he is.',
      },
    ),
    onScreen(
      [35, 276],
      { it: 'Lo scontro alla fortezza', en: 'The fight at the keep' },
      {
        it: 'Quella notte Karl tenta di violentare [[meera-reed|Meera]], finché [[jojen-reed|Jojen]] non dice di aver visto Karl morto prima della fine della notte. Poi arriva di corsa [[rast|Rast]]: la fortezza è sotto attacco. I confratelli guidati da [[jon-snow|Jon]] abbattono gli ammutinati, e Karl affronta Jon in duello. Karl combatte sporco e ha la meglio, finché una delle mogli di Craster non pugnala Karl alle spalle. Quando Karl si volta contro di lei, Jon gli pianta Lungo Artiglio nella nuca.',
        en: 'That night Karl tries to rape [[meera-reed|Meera]], until [[jojen-reed|Jojen]] claims a vision of Karl dead before the night is out. Then [[rast|Rast]] rushes in: the keep is under attack. Brothers of the Watch led by [[jon-snow|Jon]] cut down the mutineers, and Karl meets Jon in single combat. Karl fights dirty and gets the upper hand, until one of Craster’s wives stabs Karl from behind. When Karl turns on her, Jon drives Longclaw through the back of Karl’s skull.',
      },
    ),
  ],
  'coldhands': [
    inBooks(
      [30, 200],
      { it: 'Il cavaliere in nero', en: 'The rider in black' },
      {
        it: 'Manifredde è vestito di nero come un confratello giurato, ma la sua pelle e il gelo del suo corpo ricordano a [[samwell-tarly|Sam]] un non morto. Eppure Manifredde parla, i suoi occhi non ardono di azzurro, e Manifredde e i suoi corvi hanno salvato Sam e [[gilly|Gilly]] dai non morti. Manifredde li guida fino alla Porta Nera, sotto il Forte della Notte, ma gli antichi incantesimi della Barriera non lo lasciano passare. Affida a Sam e a Gilly il compito di portare [[bran-stark|Bran]] alla Porta Nera, e [[jojen-reed|Jojen]] dice a Sam che è Bran quello che Manifredde cerca.',
        en: 'Coldhands is dressed all in black like a sworn brother, but his skin and the cold of his body remind [[samwell-tarly|Sam]] of a wight. Yet Coldhands speaks, his eyes do not burn blue, and he and his ravens saved Sam and [[gilly|Gilly]] from the wights. Coldhands leads them to the Black Gate beneath the Nightfort, but the old spells of the Wall will not let him pass. He charges Sam and Gilly with bringing [[bran-stark|Bran]] to the gate, and [[jojen-reed|Jojen]] tells Sam that Bran is the one Coldhands seeks.',
      },
    ),
    // The sixth stage, beyond the Wall (#1975).
    inBooks(
      [51, 276],
      { it: 'Nemici senza nome', en: 'Foes he will not name' },
      {
        it: 'Manifredde cavalca un grande alce attraverso la Foresta Stregata, circondato dai suoi corvi, e guida [[bran-stark|Bran]], [[hodor|Hodor]], [[meera-reed|Meera]] e [[jojen-reed|Jojen]] verso il corvo con tre occhi. Torna indietro da solo per occuparsi di nemici che non vuole nominare, e manda gli altri avanti fino a un villaggio abbandonato. Più tardi Manifredde ritorna con un maiale e permette di accendere un fuoco prima dell’alba, pur tenendosi lontano dalle fiamme. Non nega che i nemici siano morti per mano sua. Spiega che le sue mani sono nere perché il sangue di un morto vi si raccoglie, ma rifiuta di mostrare il viso a Meera. Bran capisce che Manifredde è morto.',
        en: 'Coldhands rides a great elk through the haunted forest, his ravens around him, guiding [[bran-stark|Bran]], [[hodor|Hodor]], [[meera-reed|Meera]] and [[jojen-reed|Jojen]] toward the three-eyed crow. He turns back alone to deal with foes he will not name, and sends the others on to an abandoned village. Later Coldhands returns with a pig and allows a fire before dawn, though he keeps away from the flames. He does not deny that the foes are dead by his hand. He explains that his hands are black because a dead man’s blood gathers there, but he refuses to show Meera his face. Bran realises that Coldhands is dead.',
      },
    ),
    inBooks(
      [56, 285],
      { it: 'Fuori dalla grotta', en: 'Outside the cave' },
      {
        it: 'Quando il suo alce crolla, Manifredde sussurra una benedizione in una lingua sconosciuta, gli taglia la gola e lo macella con [[meera-reed|Meera]]. Il suo stormo di corvi si assottiglia mentre guida [[bran-stark|Bran]], [[hodor|Hodor]], Meera e [[jojen-reed|Jojen]] su per una collina verso una grotta, dove lui e i corvi sentono vicini gli Estranei. Quando i non morti sbucano dalla neve, Manifredde li respinge mentre i suoi compagni salgono verso l’ingresso. Una dei figli della foresta conduce Bran e gli altri all’interno, ma gli incantesimi della grotta tengono fuori i morti, e Manifredde non può seguirli. Quando Bran teme per Manifredde, rimasto fuori, la figlia della foresta risponde che è stato ucciso molto tempo fa.',
        en: 'When his elk collapses, Coldhands whispers a blessing in an unknown tongue, cuts the beast’s throat and butchers it with [[meera-reed|Meera]]. His flock of ravens dwindles as he leads [[bran-stark|Bran]], [[hodor|Hodor]], Meera and [[jojen-reed|Jojen]] up a hill toward a cave, where he and his ravens sense the Others close by. When the wights burst out of the snow, Coldhands fights them off as his companions climb to the entrance. A child of the forest leads Bran and the others inside, but the cave’s wards keep out the dead, and Coldhands cannot follow. When Bran fears for the ranger left outside, the child answers that he was killed long ago.',
      },
    ),
  ],
  'cotter-pyke': [
    inBooks(
      [40, 222],
      {
        it: 'Il comandante del Forte Orientale',
        en: 'The commander of Eastwatch',
      },
      {
        it: 'Cotter Pyke comanda il Forte Orientale. Nell’elezione del nuovo Lord Comandante è uno dei due candidati più votati, insieme a un rivale della Torre delle Ombre, che Cotter detesta, e la loro divisione fa guadagnare voti a [[janos-slynt|Janos Slynt]]. [[samwell-tarly|Sam]] incontra Cotter, che sa di non poter vincere e dice di candidarsi solo per sbarrare la strada al rivale. Cotter è d’accordo che Janos sarebbe una pessima scelta. Facendo leva sull’odio di Cotter per il rivale, Sam lo convince a sostenere [[jon-snow|Jon]].',
        en: 'Cotter Pyke commands Eastwatch-by-the-Sea. In the choosing of a new Lord Commander he is one of the two leading candidates, with a rival from the Shadow Tower whom he hates, and their split lets [[janos-slynt|Janos Slynt]] gain votes. [[samwell-tarly|Sam]] meets Cotter, who knows he will not be chosen and says he stands only to keep his rival out. Cotter agrees that Janos would be a bad choice. Playing on Cotter’s hatred of the rival, Sam persuades Cotter to back [[jon-snow|Jon]].',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [57, 321],
      { it: 'La flotta per Aspra Dimora', en: 'The fleet for Hardhome' },
      {
        it: 'Per ordine del Lord Comandante [[jon-snow|Jon Snow]], Cotter Pyke salpa dal Forte Orientale verso Aspra Dimora con undici navi, per salvare i bruti radunati lì. Una strega dei boschi ha promesso loro che arriveranno navi a portarli a sud. Il maltempo ha ritardato la flotta. Cotter lascia al comando del Forte Orientale ser Glendon Hewett, della cui lealtà Jon non è sicuro. La notizia arriva a Castello Nero con un corvo durante il banchetto nuziale di [[alys-karstark|Alys Karstark]] e [[sigorn|Sigorn]].',
        en: 'By the command of Lord Commander [[jon-snow|Jon Snow]], Cotter Pyke sails from Eastwatch for Hardhome with eleven ships, to rescue the wildlings gathered there. A woods witch has promised them that ships will come to carry them south. Bad weather has delayed the fleet. Cotter leaves Ser Glendon Hewett in command of Eastwatch, a man of whose loyalty Jon is unsure. The news reaches Castle Black by raven during the wedding feast of [[alys-karstark|Alys Karstark]] and [[sigorn|Sigorn]].',
      },
    ),
    inBooks(
      [58, 330],
      { it: 'Bloccato ad Aspra Dimora', en: 'Stranded at Hardhome' },
      {
        it: 'Cotter Pyke scrive a [[jon-snow|Jon]] da Aspra Dimora. Ha perso cinque navi, e i bruti lì mangiano i propri morti. I capitani braavosiani prestati dalla Banca di Ferro accettano a bordo soltanto donne e bambini, e la strega dei boschi ora li chiama schiavisti. Nei boschi e nell’acqua ci sono cose morte. Cotter supplica Jon di mandare aiuto via terra, perché il mare è troppo ostile.',
        en: 'Cotter Pyke writes to [[jon-snow|Jon]] from Hardhome. He has lost five ships, and the wildlings there are eating their own dead. The Braavosi captains lent by the Iron Bank will take only women and children aboard, and the woods witch now calls them slavers. There are dead things in the woods and in the water. Cotter begs Jon to send help by land, since the sea is too harsh.',
      },
    ),
  ],
  'three-eyed-crow': [
    onScreen(
      [40, 306],
      { it: 'Tra le radici', en: 'Among the roots' },
      {
        it: 'Il Corvo con tre occhi è apparso a [[bran-stark|Bran]] nelle visioni. Quando Bran, [[meera-reed|Meera]] e [[hodor|Hodor]] raggiungono la grotta sotto il grande albero del cuore, una bambina dei Figli della Foresta li conduce da lui: un vecchio seduto tra le radici dell’albero-diga, che gli sono cresciute intorno e attraverso il corpo. Dice di averli osservati per tutta la vita. Dice a Meera che [[jojen-reed|Jojen]] sapeva che sarebbe morto per portare lì Bran, e dice a Bran che Bran non camminerà mai più, ma volerà.',
        en: 'The Three-Eyed Raven has appeared to [[bran-stark|Bran]] in visions. When Bran, [[meera-reed|Meera]] and [[hodor|Hodor]] reach the cave beneath the great heart tree, a girl of the Children of the Forest leads them to him: an old man seated among the weirwood roots, which have grown around and through his body. He says he has watched them all their lives. He tells Meera that [[jojen-reed|Jojen]] knew he would die to bring Bran there, and tells Bran that Bran will never walk again, but will fly.',
      },
    ),
    // The sixth stage, beyond the Wall (#1975).
    inBooks(
      [52, 306],
      { it: 'Il maestro tra le radici', en: 'The teacher in the roots' },
      {
        it: 'Il corvo con tre occhi siede sul suo trono di radici nella grotta dei figli della foresta e diventa il maestro di [[bran-stark|Bran]]. Gli insegna a entrare nella mente dei corvi e a guardare nel passato attraverso gli alberi-diga. Racconta di essere stato un tempo un lord di nome Brynden. Ammette di avere anche lui i suoi fantasmi: due fratelli, uno amato e uno odiato, e una donna che desiderava. Eppure avverte Bran che il passato non si può cambiare. Quando è stanco, il corvo manda Bran a dormire.',
        en: 'The three-eyed crow sits on his throne of roots in the cave of the children of the forest and becomes [[bran-stark|Bran]]’s teacher. He shows Bran how to slip into ravens and how to look into the past through the weirwoods. He says he was once a lord named Brynden. He has ghosts of his own, he admits: two brothers, one loved and one hated, and a woman he wanted. Yet he warns Bran that the past cannot be changed. When the crow grows tired, he sends Bran away to sleep.',
      },
    ),
    onScreen(
      [52, 306, 'winterfell-years-ago'],
      { it: 'Troppo a lungo nel passato', en: 'Too long in the past' },
      {
        it: 'Il Corvo con tre occhi continua ad addestrare [[bran-stark|Bran]] presso l’albero. Insieme guardano Grande Inverno com’era quando il padre di Bran, [[eddard-stark|Ned]], era un ragazzo e si allenava nel cortile con il fratello [[benjen-stark|Benjen]]. Bran vede lì un giovane [[hodor|Hodor]] e vorrebbe restare, ma il Corvo trascina Bran fuori dalla visione. Restare troppo a lungo nel passato è pericoloso, avverte il Corvo: Bran potrebbe amarlo tanto da non voler più tornare.',
        en: 'The Three-Eyed Raven goes on training [[bran-stark|Bran]] at the tree. Together they watch Winterfell as it was when Bran’s father, [[eddard-stark|Ned]], was a boy, training in the yard with his brother [[benjen-stark|Benjen]]. Bran sees a young [[hodor|Hodor]] there and longs to stay, but the Raven pulls Bran out of the vision. Staying too long in the past is dangerous, the Raven warns: Bran could come to love it so much that he would not want to come back.',
      },
    ),
    onScreen(
      [53, 344],
      { it: 'Mille anni di attesa', en: 'A thousand years of waiting' },
      {
        it: 'Il Corvo con tre occhi porta [[bran-stark|Bran]] nel passato, davanti a una torre di Dorne dove il giovane [[eddard-stark|Ned]] combatte contro due cavalieri della Guardia reale. Il Corvo indica tra gli uomini di Ned il padre di [[meera-reed|Meera]], e dice a Bran che uno dei due cavalieri è uno spadaccino migliore di Ned. Quando Bran chiama il padre e Ned sembra sentirlo, il Corvo riporta Bran nella grotta. Bran è arrabbiato, ma il Corvo gli ricorda che il passato non si può cambiare. Il Corvo ha aspettato Bran per mille anni, e Bran deve imparare tutto prima di lasciare la grotta.',
        en: 'The Three-Eyed Raven takes [[bran-stark|Bran]] into the past, to a tower in Dorne where young [[eddard-stark|Ned]] fights two knights of the Kingsguard. The Raven points out [[meera-reed|Meera]]’s father among Ned’s men, and tells Bran that one of the knights is a better swordsman than Ned. When Bran calls out to his father and Ned seems to hear, the Raven pulls Bran back to the cave. Bran is angry, but the Raven reminds him that the past cannot be changed. The Raven has waited a thousand years for Bran, and Bran must learn everything before leaving the cave.',
      },
    ),
    onScreen(
      [55, 344],
      { it: 'Non ancora pronto', en: 'Not ready' },
      {
        it: 'Il Corvo con tre occhi mostra a [[bran-stark|Bran]] i Figli della Foresta che creano il primo Estraneo. Quando più tardi Bran entra da solo in una visione e il [[night-king|Re della Notte]] lo tocca e gli lascia un segno sul braccio, il Corvo spiega che quel segno permette al Re della Notte di trovare Bran e di superare le difese della grotta. Devono andarsene, e Bran deve diventare il Corvo con tre occhi. Bran chiede se è pronto, e il Corvo risponde di no. Poi i due condividono un’ultima visione: il giovane [[eddard-stark|Ned]] che lascia Grande Inverno. Mentre i morti invadono la grotta, il Corvo dice a Bran di ascoltare [[meera-reed|Meera]]. Il Re della Notte entra nella grotta e uccide il Corvo, la cui figura nella visione si dissolve in cenere.',
        en: 'The Three-Eyed Raven shows [[bran-stark|Bran]] the Children of the Forest making the first White Walker. When Bran later enters a vision alone and the [[night-king|Night King]] touches him and leaves a mark on his arm, the Raven explains that the mark lets the Night King find Bran and pass the cave’s defences. They must leave, and Bran must become the Three-Eyed Raven. Bran asks if he is ready, and the Raven says no. Then the two share one more vision, of young [[eddard-stark|Ned]] leaving Winterfell. While the dead overrun the cave, the Raven tells Bran to listen to [[meera-reed|Meera]]. The Night King enters the cave and kills the Raven, whose figure in the vision blows away as ash.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
