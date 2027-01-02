import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './media'

/**
 * Season 6 and *A Dance with Dragons*: the stories of the characters the
 * sixth stage files (#1937), each at the first episode and the first site
 * chapter by whose end the reader knows all of it, on the earlier seasons'
 * rules (`season-1.chronicle.ts` to `season-5.chronicle.ts`). A returning
 * character's stage-6 stories go in the module that first filed them, so
 * this one holds only the stage's new cast. Nothing here is past episode 60
 * or site chapter 344.
 *
 * The King's Landing cast (#1972) comes first. The show and the books tell
 * Cersei's trial in different scenes, so every story is one medium's. A show
 * story sits at the King's Landing chapter its episode adapts (the episode
 * pages' "In the books" lists):
 *
 * - Cersei I, 326, for the Tyrell army and Margaery's release of 56;
 * - the Epilogue, 344, for 53 and 60, whose King's Landing scenes the pages
 *   give to it, and for 51, 52, 54, 57 and 58, which no book chapter tells.
 *
 * A book story sits at the episode that adapts its chapter: 56 for Cersei I
 * (326), the first of the episodes listing it at which every record its
 * stories link is open; 50 for Cersei II (337), the walk; 60 for the
 * Epilogue (344). A character's chronicle opens at its own gate, so
 * Unella's book stories sit at 51, her episode gate, and Robert Strong's
 * first at 50 / 337.
 *
 * The Wall's cast (#1973) follows. Its book stories tell the Jon chapters
 * and Melisandre I of the Dance, and each sits at the Wall's step rule
 * (#1947): the first season-6 episode whose "In the books" list names the
 * chapter and at which every record the story links is open, so 55 for
 * Jon VII (307), and 52 for Jon XIII (341), or 57 where a story links a
 * record that opens later (Wun Wun, Patrek, Gerrick); otherwise
 * 51 + ⌊10 × (chapter − 272) ÷ 73⌋, so 57 for Jon IX (316), whose only
 * listing episode, 52, comes before Wun Wun opens. A show story sits at
 * 344 unless its scene is listed: Jon XIII (341) for the giant at the gate
 * in 52 (the takeover, the capture of the mutineers and the rite), Ramsay's
 * letter in 54 and the wildling volunteers in 57; Jon VII (307) for the war
 * council in 55 and Edd's farewell after it. A story that links Lyanna Mormont, whose
 * record opens at 344, stays at 344. The six new records (Wun Wun,
 * Leathers, Alys Karstark, Sigorn, Patrek and Gerrick) are the books'
 * alone, and each chronicle opens at its own gate.
 *
 * Beyond the Wall (#1975) holds the one new record of that group, the Night
 * King, the show's alone; his story of "The Door" (55) sits at 344, as no
 * book chapter adapts it. The group's returning cast keeps its stories in
 * the modules that filed it, on the same two rules: Bran I (276), which no
 * season-6 page lists, at 51 by the formula; Bran II (285) at 56, "Blood of
 * My Blood"; Bran III (306) at 52, "Home". A show story sits at the chapter
 * its scene is listed for: Bran III for the visions of Winterfell in 52,
 * and 344 for the rest. The rescue in 56 is listed for Bran II (285), but its
 * stories link the three-eyed crow, whose book record opens at 306, so they
 * stay at 344 with the show's steps of 56.
 *
 * Braavos (#1976) holds Lady Crane, the show's alone; her stories of 55,
 * 56 and 58 sit at 344, since no Dance chapter tells the playhouse, and
 * open at her gate. The group's returning cast keeps its stories in the
 * modules that filed it: a show story at The Blind Girl (317) for 51 to
 * 53, whose pages list it, and at 344 after; a book story at the episode
 * its chapter's step takes, 53 for The Blind Girl and 49 for The Ugly
 * Little Girl (336).
 *
 * Meereen and the Dothraki (#1977) close the module: Moro, the show's alone,
 * and Quentyn Martell, the Tattered Prince and Skahaz mo Kandaq, the books'.
 * A show story sits at the Dance chapter its episode's page lists for the
 * scene (Chapter 5, 277, for the dragons unchained in 52; Daenerys VIII,
 * 322, for 54; Chapter 27, 299, for 55; Daenerys X, 343, for Drogon's
 * return in 56; The Iron Suitor, 328, for the Greyjoys in 57; The Queen's
 * Hand, 342, for 58), and at 344 when no chapter is listed. A book story
 * sits at the first episode whose page lists its chapter, otherwise at
 * 51 + ⌊10 × (chapter − 272) ÷ 73⌋, and never before an episode at which a
 * record it links, or its own, is still closed: Skahaz's stories, and the
 * two of Daenerys V (302) that link him, sit at 58.
 *
 * Tyrion's road and the Golden Company (#1978) is the books' alone: the
 * Tyrion chapters of the Dance, The Lost Lord (296), The Griffin Reborn (333)
 * and the two Victarion chapters that find Moqorro (328, 335). Each story
 * sits at the pair of its owner's relationship entries of the chapter
 * (#1969): the first season-6 episode whose "In the books" list names the
 * chapter (55 for Tyrion VII and VIII, 57 for The Iron Suitor), else
 * 51 + ⌊10 × (chapter − 272) ÷ 73⌋. The ten new records (Griff, Haldon,
 * Duck, Lemore, Young Griff, the widow of the waterfront, Moqorro, Yezzan,
 * Ben Plumm and Harry Strickland) open their chronicles at their own gates;
 * Tyrion's, Jorah's and Illyrio's book stories are in `season-1.chronicle.ts`.
 * No story says who Griff or his son is before Tyrion V (290), and the dwarf
 * girl, whose record is pending, stays unnamed.
 */
export const season6Chronicles = {
  // King’s Landing (#1972).
  'unella': [
    inBooks(
      [51, 326],
      { it: 'Il desiderio di confessare', en: 'A wish to confess' },
      {
        it: 'La septa Unella è una delle septa che tengono sveglia [[cersei-lannister|Cersei]] nella sua cella del Grande Tempio, a ogni ora, intimandole di confessare. Alla fine Cersei cede e dice a Unella di voler confessare i suoi peccati all’Alto Septon. Unella è tra le septa che conducono Cersei davanti all’[[high-sparrow|Alto Passero]], il quale chiede a Unella di restare e mettere per iscritto la confessione. Quando a Cersei vengono concesse visite, Unella manda a chiamare lo zio di Cersei, ser [[kevan-lannister|Kevan]].',
        en: 'Septa Unella is one of the septas who keep [[cersei-lannister|Cersei]] awake in her cell in the Great Sept, at every hour, telling her to confess. At last Cersei gives in and tells Unella that she wishes to confess her sins to the High Septon. Unella is among the septas who bring Cersei before the [[high-sparrow|High Sparrow]], who asks Unella to stay and record the confession. When Cersei is allowed visitors, Unella summons Cersei’s uncle, Ser [[kevan-lannister|Kevan]].',
      },
    ),
    onScreen(
      [51, 344, 'the-septas-hand'],
      { it: 'Prima la confessione', en: 'Confession first' },
      {
        it: 'La septa Unella legge a [[margaery-tyrell|Margaery]] del peccato nella cella sotto il Grande Tempio. Quando Margaery chiede del fratello, [[loras-tyrell|Loras]], Unella le risponde che prima deve confessare, e quando Margaery insiste, Unella fa per colpirla. L’[[high-sparrow|Alto Passero]] interviene, ferma Unella e la manda a occuparsi degli altri ospiti della Fede. Uscita Unella, ammette con Margaery che a volte Unella spinge troppo in là la sua devozione.',
        en: 'Septa Unella reads to [[margaery-tyrell|Margaery]] about sin in her cell beneath the Great Sept. When Margaery asks about her brother, [[loras-tyrell|Loras]], Unella tells her that she must confess first, and when Margaery insists, Unella moves to strike her. The [[high-sparrow|High Sparrow]] steps in, stops Unella and sends her to tend the Faith’s other guests. Once Unella has gone, he admits to Margaery that Unella sometimes takes her devotion too far.',
      },
    ),
    inBooks(
      [51, 337],
      { it: 'Le sorelle silenziose', en: 'The silent sisters' },
      {
        it: 'Prima che [[cersei-lannister|Cersei]] lasci il Grande Tempio per la camminata dell’espiazione, la septa Unella arriva all’alba con le altre carceriere e un gruppo di sorelle silenziose, che spogliano la regina e le radono ogni pelo dal corpo. Poi Unella e altre due septa si uniscono alla scorta che conduce Cersei nel cortile, dove le septa gridano i suoi peccati alla folla, e poi per le strade, nuda, fino alla Fortezza Rossa.',
        en: 'Before [[cersei-lannister|Cersei]] leaves the Great Sept on her walk of atonement, Septa Unella comes at dawn with the other gaolers and a group of silent sisters, who strip the queen and shave every hair from her body. Then Unella and two other septas join the escort that leads Cersei out to the courtyard, where the septas call out her sins to the crowd, and on through the streets, naked, to the Red Keep.',
      },
    ),
    onScreen(
      [54, 344, 'the-cobblers-story'],
      { it: 'Leggere senza parlare', en: 'Reading at people' },
      {
        it: 'La septa Unella va a prendere [[margaery-tyrell|Margaery]] in cella e la conduce a un incontro privato con l’[[high-sparrow|Alto Passero]]. Quando l’Alto Passero racconta a Margaery la propria giovinezza, lei riconosce la storia dal Libro dello Sconosciuto, e spiega che Unella gliel’ha letto spesso, senza mai parlarle. L’Alto Passero ride, e conviene che Unella ha l’abitudine di leggere alle persone senza parlare con loro.',
        en: 'Septa Unella fetches [[margaery-tyrell|Margaery]] from her cell and leads her to a private meeting with the [[high-sparrow|High Sparrow]]. When the High Sparrow tells Margaery of his youth, she recognises the story from The Book of the Stranger, and explains that Unella has often read it at her. The High Sparrow laughs and agrees that Unella has a habit of reading at people rather than to them.',
      },
    ),
    onScreen(
      [56, 326],
      { it: 'La campana muta', en: 'The bell unrung' },
      {
        it: 'La septa Unella è sui gradini del Grande Tempio con l’[[high-sparrow|Alto Passero]], pronta a suonare di nuovo la campana, questa volta per la camminata dell’espiazione di [[margaery-tyrell|Margaery]]. Resta in silenzio mentre arriva l’esercito dei Tyrell con ser [[jaime-lannister|Jaime]], mentre l’Alto Passero annuncia che non ci sarà nessuna camminata, e mentre re [[tommen-baratheon|Tommen]] esce dal tempio a proclamare unite la Corona e la Fede.',
        en: 'Septa Unella stands on the steps of the Great Sept with the [[high-sparrow|High Sparrow]], ready to ring the bell again, this time for [[margaery-tyrell|Margaery]]’s walk of atonement. She stays silent as the Tyrell army arrives with Ser [[jaime-lannister|Jaime]], as the High Sparrow announces that there will be no walk, and as King [[tommen-baratheon|Tommen]] comes out of the sept to proclaim the crown and the Faith united.',
      },
    ),
    onScreen(
      [57, 344, 'a-rose-on-paper'],
      { it: 'Un’amica e una maestra', en: 'A friend and teacher' },
      {
        it: 'Ora la septa Unella sorveglia [[margaery-tyrell|Margaery]] a ogni ora, anche quando viene a trovarla la nonna, [[olenna-tyrell|Olenna]]. Olenna insulta la septa, e quando porta Margaery in un’altra stanza Unella le segue. Olenna minaccia di chiamare le guardie, ma Margaery difende ancora la septa. Margaery difende Unella come una vera amica e maestra, e quando Margaery dice di essere devota alla Fede, Unella quasi sorride. Unella non vede Margaery far scivolare in mano a Olenna il disegno di una rosa.',
        en: 'Septa Unella now watches over [[margaery-tyrell|Margaery]] at every hour, even when Margaery’s grandmother, [[olenna-tyrell|Olenna]], comes to see her. Olenna insults the septa, and when Olenna takes Margaery into another room, Unella follows them. Olenna threatens to call her guards, but Margaery again defends the septa. Margaery defends Unella as a true friend and teacher, and when Margaery says she is devoted to the Faith, Unella almost smiles. Unella does not see Margaery slip a drawing of a rose into Olenna’s hand.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Vergogna', en: 'Shame' },
      {
        it: 'Dopo la distruzione del Grande Tempio, la septa Unella si risveglia legata a un tavolo nelle segrete della Fortezza Rossa, mentre [[cersei-lannister|Cersei]] le versa del vino in faccia. Cersei fa la propria confessione beffarda: è andata a letto con il fratello, ha fatto uccidere re [[robert-baratheon|Robert]], ha distrutto il tempio, e tutto questo le è piaciuto. Unella dice di non avere paura di morire. Cersei le risponde che non morirà oggi, fa entrare ser [[gregor-clegane|Gregor]] e chiude la porta, ripetendo la parola “vergogna”, come aveva fatto Unella durante la camminata di Cersei.',
        en: 'After the Great Sept is destroyed, Septa Unella wakes strapped to a table in the dungeons of the Red Keep as [[cersei-lannister|Cersei]] pours wine on her face. Cersei makes her own mocking confession: she lay with her brother, she had King [[robert-baratheon|Robert]] killed, she destroyed the sept, and all of it felt good. Unella says she is not afraid to die. Cersei tells her she will not die today, lets in Ser [[gregor-clegane|Gregor]] and shuts the door, repeating the word “shame”, as Unella did during Cersei’s walk.',
      },
    ),
  ],
  'robert-strong': [
    inBooks(
      [50, 337, 'naked-through-the-city'],
      { it: 'Il campione della regina', en: 'The queen’s champion' },
      {
        it: 'Ser Robert Strong è il più recente cavaliere della Guardia reale, un gigante alto otto piedi con armatura e mantello bianchi. Quando [[cersei-lannister|Cersei]] crolla nel cortile della Fortezza Rossa al termine della camminata dell’espiazione, lui la solleva tra le braccia. [[qyburn|Qyburn]] le presenta il cavaliere come il campione della regina e del re suo figlio, e spiega che ser Robert ha fatto voto di silenzio. Cersei ne è molto compiaciuta.',
        en: 'Ser Robert Strong is the newest knight of the Kingsguard, a giant eight feet tall in white armour and cloak. When [[cersei-lannister|Cersei]] collapses in the yard of the Red Keep at the end of her walk of atonement, he lifts her in his arms. [[qyburn|Qyburn]] presents him to her as her champion and her son’s, and explains that Ser Robert has taken a vow of silence. Cersei is greatly pleased.',
      },
    ),
    inBooks(
      [60, 344],
      { it: 'Domande su ser Robert', en: 'Questions about Ser Robert' },
      {
        it: 'Il lord reggente, [[kevan-lannister|Kevan]], comunica al concilio ristretto che [[cersei-lannister|Cersei]] ha scelto il processo per combattimento, con ser Robert come campione. [[randyll-tarly|Randyll Tarly]] fa una smorfia, e [[mace-tyrell|Mace Tyrell]] chiede chi sia ser Robert e da dove venga. Kevan ricorda che ser [[meryn-trant|Meryn Trant]] dice di non aver mai visto ser Robert mangiare né bere, e che ser [[boros-blount|Boros Blount]] sostiene di non averlo mai visto usare la latrina. Kevan ha i suoi sospetti, ma insiste che ser Robert deve vincere: se Cersei perde, anche il diritto di re [[tommen-baratheon|Tommen]] al trono viene messo in dubbio.',
        en: 'The Lord Regent, [[kevan-lannister|Kevan]], tells the small council that [[cersei-lannister|Cersei]] has chosen trial by combat, with Ser Robert as her champion. [[randyll-tarly|Randyll Tarly]] grimaces, and [[mace-tyrell|Mace Tyrell]] asks who Ser Robert is and where he came from. Kevan recalls that Ser [[meryn-trant|Meryn Trant]] says he has never seen Ser Robert eat or drink, and that Ser [[boros-blount|Boros Blount]] claims never to have seen the knight use the privy. Kevan has his own suspicions, but insists that Ser Robert must win: if Cersei loses, King [[tommen-baratheon|Tommen]]’s claim to the throne is in doubt too.',
      },
    ),
  ],
  // The Wall (#1973).
  'wun-weg-wun-dar-wun': [
    inBooks(
      [56, 311],
      { it: 'Un gigante a Castello Nero', en: 'A giant at Castle Black' },
      {
        it: 'Wun Weg Wun Dar Wun è un gigante trovato con un gruppo di bruti nel boschetto di alberi-diga oltre la Barriera, quando [[jon-snow|Jon]] vi porta le nuove reclute a pronunciare i voti. La recluta [[leathers|Leathers]] parla con il gigante nell’Antica Lingua ed evita lo scontro, e il gruppo torna con loro a Castello Nero. Leathers chiama il gigante Wun Wun. Jon parla con Wun Wun appena può, con l’aiuto di Leathers, per imparare qualcosa sui giganti e sulle loro storie.',
        en: 'Wun Weg Wun Dar Wun is a giant found with a band of wildlings in the weirwood grove beyond the Wall, when [[jon-snow|Jon]] brings new recruits there to say their vows. The recruit [[leathers|Leathers]] talks with the giant in the Old Tongue and keeps it from a fight, and the band comes back to Castle Black with them. Leathers calls the giant Wun Wun. Jon speaks with Wun Wun as often as he can, with Leathers’s help, to learn about giants and their stories.',
      },
    ),
    inBooks(
      [57, 316, 'the-giant'],
      { it: 'In ginocchio davanti alla regina', en: 'Kneeling to the queen' },
      {
        it: 'Quando la regina [[selyse-baratheon|Selyse]] arriva a Castello Nero, Wun Wun si inginocchia davanti a lei e alla principessa [[shireen-baratheon|Shireen]], che resta affascinata dal gigante. Il gigante dice qualche parola gentile, ma la storpia, perché sta appena imparando la lingua comune. Quando il giullare saltella via e cade in un cumulo di neve, Wun Wun ride forte, e uno dei cavalieri della regina sguaina la spada. [[jon-snow|Jon]] avverte il cavaliere di non sguainare mai la spada contro un gigante protetto dal diritto dell’ospite. Prima di Castello Nero Wun Wun non aveva mai assaggiato il vino, e gli piace.',
        en: 'When Queen [[selyse-baratheon|Selyse]] comes to Castle Black, Wun Wun kneels before her and Princess [[shireen-baratheon|Shireen]], who is fascinated by the giant. He speaks a few kind words, but mangles them, for he is only learning the Common Tongue. When the fool hops away and falls into a snowdrift, Wun Wun laughs loudly, and one of the queen’s knights draws his sword. [[jon-snow|Jon]] warns the knight never to draw against a giant protected by guest right. Wun Wun has never tasted wine before Castle Black, and he likes it.',
      },
    ),
    inBooks(
      [57, 341],
      { it: 'Il cavaliere alla torre', en: 'The knight at the tower' },
      {
        it: 'Wun Wun dorme nell’ingresso della Torre di Hardin e fa la guardia a [[val|Val]], che vive all’ultimo piano. Dopo che [[jon-snow|Jon]] ha ricevuto una lettera di [[ramsay-snow|Ramsay]], il gigante ruggisce e un uomo urla. Jon accorre e trova Wun Wun sanguinante, che sbatte contro il muro della torre il corpo di ser [[patrek-of-kings-mountain|Patrek]], dopo avergli strappato il braccio della spada. Mentre Jon cerca di calmare il gigante e la gente accorsa, alcuni confratelli dei Guardiani pugnalano Jon.',
        en: 'Wun Wun sleeps in the entry hall of Hardin’s Tower and guards [[val|Val]], who lives at the top. After [[jon-snow|Jon]] receives a letter from [[ramsay-snow|Ramsay]], the giant roars and a man screams. Jon arrives to find Wun Wun bleeding and smashing Ser [[patrek-of-kings-mountain|Patrek]]’s body against the tower wall, after tearing off the knight’s sword arm. While Jon tries to calm the giant and the people who come running, brothers of the Watch stab Jon.',
      },
    ),
  ],
  'leathers': [
    inBooks(
      [56, 311],
      { it: 'Maestro d’armi', en: 'Master-at-arms' },
      {
        it: 'Leathers è un bruto, uno dei sessantatré che il Lord Comandante [[jon-snow|Jon Snow]] porta da Città della Talpa a Castello Nero. Con Jax, è il primo di loro a unirsi ai Guardiani della notte, e pronuncia i voti nel boschetto di alberi-diga oltre la Barriera. Lì calma un gruppo di bruti parlando con il loro gigante nell’Antica Lingua. Jon nomina Leathers maestro d’armi di Castello Nero, nonostante le obiezioni del capo degli attendenti, [[bowen-marsh|Bowen Marsh]]. Jon parla con il gigante appena può, con l’aiuto di Leathers.',
        en: 'Leathers is a wildling, one of the sixty-three that Lord Commander [[jon-snow|Jon Snow]] brings to Castle Black from Mole’s Town. With Jax, Leathers is the first of them to join the Night’s Watch, and swears his vows at the weirwood grove beyond the Wall. There he calms a band of wildlings by talking to their giant in the Old Tongue. Jon makes Leathers master-at-arms of Castle Black, over the objections of the head of the stewards, [[bowen-marsh|Bowen Marsh]]. Jon speaks with the giant as often as he can, with Leathers’s help.',
      },
    ),
  ],
  'jack-bulwer': [
    inBooks(
      [54, 300],
      { it: 'Tre perlustrazioni', en: 'Three rangings' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon Snow]] manda oltre la Barriera tre piccole perlustrazioni, di tre uomini ciascuna. Una parte con ser [[alliser-thorne|Alliser Thorne]], e un’altra è guidata da Black Jack Bulwer, il ranger che ha scortato [[samwell-tarly|Samwell Tarly]] e [[aemon|maestro Aemon]] verso Forte Orientale.',
        en: 'Lord Commander [[jon-snow|Jon Snow]] sends three small rangings beyond the Wall, three men in each. One goes with Ser [[alliser-thorne|Alliser Thorne]], and Black Jack Bulwer leads another. He is the ranger who escorted [[samwell-tarly|Samwell Tarly]] and [[aemon|Maester Aemon]] toward Eastwatch.',
      },
    ),
    inBooks(
      [55, 303],
      { it: 'A nord di Castello Nero', en: 'North of Castle Black' },
      {
        it: 'La perlustrazione di Black Jack Bulwer non torna dalle terre oltre la Barriera. Di notte, a nord di Castello Nero, vengono piantate delle lance con la sua testa e quelle dei due uomini partiti con lui, gli occhi strappati. [[jon-snow|Jon]] fa togliere le lance e bruciare le teste fino alle ossa.',
        en: 'Black Jack Bulwer’s ranging does not come back from the lands beyond the Wall. In the night, north of Castle Black, spears are set up with his head and the heads of the two men who went with him, their eyes plucked out. [[jon-snow|Jon]] has the spears taken down and the heads burned to the bone.',
      },
    ),
  ],
  'alys-karstark': [
    inBooks(
      [57, 321],
      { it: 'Oltre il fossato in fiamme', en: 'Over the burning ditch' },
      {
        it: 'Alys Karstark, figlia di [[rickard-karstark|Rickard Karstark]], è fuggita a Castello Nero su un cavallo morente. Il prozio [[arnolf-karstark|Arnolf]] vuole darla in sposa al proprio figlio e prendersi Karhold, e Alys avverte il Lord Comandante [[jon-snow|Jon Snow]] che i Karstark sono d’accordo con [[roose-bolton|Roose Bolton]] contro [[stannis-baratheon|Stannis]]. Quando il parente che la insegue arriva alla Barriera, Jon lo fa rinchiudere in una cella di ghiaccio. Jon fa sposare Alys a [[sigorn|Sigorn]], il Magnar di Thenn: con i duecento Thenn di Sigorn, Alys spera di tenere Karhold. [[melisandre|Melisandre]] celebra il rito, e Alys e Sigorn saltano insieme un fossato in fiamme.',
        en: 'Alys Karstark, the daughter of [[rickard-karstark|Rickard Karstark]], has fled to Castle Black on a dying horse. Her great-uncle [[arnolf-karstark|Arnolf]] means to marry her to his son and take Karhold, and she warns Lord Commander [[jon-snow|Jon Snow]] that the Karstarks are in league with [[roose-bolton|Roose Bolton]] against [[stannis-baratheon|Stannis]]. When the kinsman who follows her reaches the Wall, Jon locks him in an ice cell. Jon has Alys marry [[sigorn|Sigorn]], the Magnar of Thenn, whose two hundred Thenns may help her hold Karhold. [[melisandre|Melisandre]] performs the rite, and Alys and Sigorn leap together over a burning ditch.',
      },
    ),
  ],
  'sigorn': [
    inBooks(
      [57, 321],
      { it: 'Una moglie da Karhold', en: 'A wife from Karhold' },
      {
        it: 'Sigorn, nuovo Magnar di Thenn dopo la morte del padre [[styr|Styr]], è restio a unirsi ai Guardiani della notte. Il Lord Comandante [[jon-snow|Jon Snow]] gli fa sposare [[alys-karstark|Alys Karstark]], erede di Karhold mentre il fratello di lei è prigioniero, e nasce così una nuova casata. [[melisandre|Melisandre]] celebra il rito a Castello Nero, e Sigorn salta un fossato in fiamme insieme alla sposa. Al banchetto all’inizio Sigorn non vuole ballare, ma dopo molto vino speziato raggiunge Alys, e Jon nota che il feroce Magnar è tenero con la moglie.',
        en: 'Sigorn, the new Magnar of Thenn since the death of his father, [[styr|Styr]], has been reluctant to join the Night’s Watch. Lord Commander [[jon-snow|Jon Snow]] weds him to [[alys-karstark|Alys Karstark]], heir to Karhold while her brother is a captive, and so founds a new house. [[melisandre|Melisandre]] performs the rite at Castle Black, and Sigorn leaps across a burning ditch with his bride. At the feast Sigorn will not dance at first, but after much mulled wine he joins Alys, and Jon sees that the fierce Magnar is tender with his wife.',
      },
    ),
  ],
  'patrek-of-kings-mountain': [
    inBooks(
      [57, 321],
      { it: 'Un partito migliore', en: 'A better match' },
      {
        it: 'Ser Patrek della Montagna del Re ha perso le sue terre nel sud da quando [[stannis-baratheon|Stannis]] è salpato per la Barriera. Cavaliere al servizio della regina [[selyse-baratheon|Selyse]], la scorta a Castello Nero, dove ha già sguainato la spada contro il gigante [[wun-weg-wun-dar-wun|Wun Wun]]. Alle nozze di [[alys-karstark|Alys Karstark]] e [[sigorn|Sigorn]], Patrek è furioso: pensa che sarebbe stato per Alys un marito migliore del Magnar. È ostile verso l’attendente Satin.',
        en: 'Ser Patrek of King’s Mountain has lost his lands in the south since [[stannis-baratheon|Stannis]] sailed for the Wall. A knight of Queen [[selyse-baratheon|Selyse]]’s, he escorts her to Castle Black, where he has already drawn his sword on the giant [[wun-weg-wun-dar-wun|Wun Wun]]. At the wedding of [[alys-karstark|Alys Karstark]] and [[sigorn|Sigorn]], Patrek is angry, thinking he would have made Alys a better husband than the Magnar. He is hostile towards the steward Satin.',
      },
    ),
    inBooks(
      [57, 341],
      { it: 'Ai piedi della torre', en: 'At the foot of the tower' },
      {
        it: 'La regina [[selyse-baratheon|Selyse]] decide che ser Patrek sposerà [[val|Val]]; Patrek è invaghito di Val. Il Lord Comandante [[jon-snow|Jon Snow]] spiega che tra il popolo libero un uomo deve rapire la propria sposa e dimostrare la sua forza. Poco dopo Patrek viene ucciso alla Torre di Hardin, dove vive Val, dal gigante [[wun-weg-wun-dar-wun|Wun Wun]] che la sorveglia: il gigante strappa al cavaliere il braccio della spada e ne sbatte il corpo contro la torre.',
        en: 'Queen [[selyse-baratheon|Selyse]] decides that Ser Patrek shall marry [[val|Val]]; Patrek is taken with Val. Lord Commander [[jon-snow|Jon Snow]] explains that among the free folk a man must steal his wife and prove his strength. Soon after, Patrek is killed at Hardin’s Tower, where Val is staying, by the giant [[wun-weg-wun-dar-wun|Wun Wun]] who guards it: the giant tears off the knight’s sword arm and smashes his body against the tower.',
      },
    ),
  ],
  'gerrick-kingsblood': [
    inBooks(
      [57, 341],
      { it: 'Re dei bruti', en: 'King of the Wildlings' },
      {
        it: 'Gerrick ha attraversato la Barriera con il popolo libero di [[tormund|Tormund]], consegnando come ostaggio il figlio dai capelli rossi. Quando presta giuramento porta con sé le tre figlie, e il Lord Comandante [[jon-snow|Jon Snow]] accetta di presentarle alla regina [[selyse-baratheon|Selyse]]. La regina veste Gerrick con abiti del marito, [[stannis-baratheon|Stannis]], e lo acclama Re dei bruti, discendente in linea maschile ininterrotta da Raymun Barbarossa, e ser [[axell-florent|Axell Florent]] lo presenta con questo titolo. Selyse promette in sposa le figlie di Gerrick ad Axell e a due uomini della regina. Tormund dubita di quella discendenza.',
        en: 'Gerrick has come through the Wall with [[tormund|Tormund]]’s free folk, giving up his red-haired son as one of the hostages. When Gerrick swears his oath, he brings his three daughters, and Lord Commander [[jon-snow|Jon Snow]] agrees to present them to Queen [[selyse-baratheon|Selyse]]. The queen dresses Gerrick in clothes of her husband, [[stannis-baratheon|Stannis]], and hails him King of the Wildlings, of the unbroken male line of Raymun Redbeard, and Ser [[axell-florent|Axell Florent]] presents him so. Selyse betroths Gerrick’s daughters to Axell and two queen’s men. Tormund doubts the claim.',
      },
    ),
  ],
  // Beyond the Wall (#1975).
  'night-king': [
    onScreen(
      [55, 344],
      { it: 'L’esercito alla grotta', en: 'The army at the cave' },
      {
        it: 'Quando [[bran-stark|Bran]] entra da solo in una visione, cammina tra l’esercito dei morti fino al punto in cui il Re della Notte sta con altri tre Estranei. Il Re della Notte vede Bran e lo afferra per il braccio, lasciandogli un segno. Grazie a quel segno il Re della Notte trova la grotta del [[three-eyed-crow|Corvo con tre occhi]], e la magia della grotta non può più tenerlo fuori. Arriva con tre Estranei e i morti. I non morti travolgono i Figli della Foresta, e il Re della Notte entra nella grotta e uccide il Corvo con la sua lama, mentre [[meera-reed|Meera]] e [[hodor|Hodor]] portano via Bran.',
        en: 'When [[bran-stark|Bran]] enters a vision alone, he walks among the army of the dead to where the Night King stands with three other White Walkers. The Night King sees Bran and grabs him by the arm, leaving a mark. Through it the Night King finds the cave of the [[three-eyed-crow|Three-Eyed Raven]], and the cave’s magic no longer keeps him out. He comes with three White Walkers and the dead. The wights overrun the Children of the Forest, and the Night King enters the cave and kills the Raven with his blade, while [[meera-reed|Meera]] and [[hodor|Hodor]] get Bran away.',
      },
    ),
    // Beyond the Wall (#2769).
    onScreen(
      [61, 344],
      { it: 'La marcia verso sud', en: 'The march south' },
      {
        it: 'In una tormenta oltre la Barriera, l’esercito del Re della Notte lascia le Terre dell’Eterno Inverno e si dirige a sud, finalmente verso la Barriera: Estranei su cavalli morti cavalcano in testa a un’orda di non morti, tra cui almeno tre giganti. A Grande Inverno [[jon-snow|Jon]] ordina a tutto il Nord di addestrarsi e di cercare vetro di drago contro il Re della Notte, mentre [[sansa-stark|Sansa]] avverte Jon che anche [[cersei-lannister|Cersei]] è un pericolo.',
        en: 'Through a snowstorm beyond the Wall, the Night King’s army leaves the Land of Always Winter and heads south, towards the Wall at last: White Walkers on dead horses ride at the front of a horde of wights, at least three giants among them. At Winterfell [[jon-snow|Jon]] orders the whole North to train and to look for dragonglass against the Night King, while [[sansa-stark|Sansa]] warns Jon that [[cersei-lannister|Cersei]] is a danger too.',
      },
    ),
    onScreen(
      [65, 344, 'ravens-beyond-the-wall'],
      { it: 'Visto dai corvi', en: 'Seen by the ravens' },
      {
        it: 'Con gli occhi di uno stormo di corvi, [[bran-stark|Bran]] vola oltre la Barriera e trova l’esercito dei morti in marcia verso Forte Orientale, guidato dagli Estranei e dal Re della Notte in persona. Il Re della Notte alza lo sguardo verso i corvi, e Bran interrompe subito la visione. Nel parco degli dei di Grande Inverno, Bran dice al maestro [[wolkan|Wolkan]] di mandare corvi senza perdere tempo.',
        en: 'Through the eyes of a flock of ravens, [[bran-stark|Bran]] flies beyond the Wall and finds the army of the dead marching on Eastwatch, led by the White Walkers and by the Night King himself. The Night King looks up at the ravens, and Bran breaks off the vision at once. In the godswood of Winterfell, Bran tells Maester [[wolkan|Wolkan]] to send ravens without delay.',
      },
    ),
    onScreen(
      [66, 344],
      { it: 'La lancia di ghiaccio', en: 'The ice spear' },
      {
        it: 'Il Re della Notte arriva a cavallo dove il suo esercito tiene bloccati gli uomini di [[jon-snow|Jon]] su un’isola in un lago ghiacciato, e li osserva da in mezzo ai morti. [[beric-dondarrion|Beric]] propone di uccidere il Re della Notte per distruggere tutti i non morti in un colpo, ma Jon lo ritiene troppo pericoloso. Quando arriva [[daenerys-targaryen|Daenerys]] con i draghi, il Re della Notte prende una lancia di ghiaccio da un Estraneo e abbatte [[viserion|Viserion]]. Scaglia una seconda lancia contro [[drogon|Drogon]], che la schiva. Poi il Re della Notte fa tirare fuori Viserion dal lago, gli posa una mano sul muso, e Viserion apre gli occhi, azzurri.',
        en: 'The Night King rides up where his army has [[jon-snow|Jon]]’s party trapped on an island in a frozen lake, and watches the men from among the dead. [[beric-dondarrion|Beric]] proposes killing the Night King to destroy every wight at a stroke, but Jon judges it too dangerous. When [[daenerys-targaryen|Daenerys]] comes with her dragons, the Night King takes an ice spear from a White Walker and brings [[viserion|Viserion]] down. He hurls a second spear at [[drogon|Drogon]], who dodges it. Afterwards the Night King has Viserion pulled out of the lake, lays a hand on the dragon’s snout, and Viserion opens his eyes, blue.',
      },
    ),
    onScreen(
      [67, 344, 'on-the-walls-of-eastwatch'],
      { it: 'Attraverso la Barriera', en: 'Through the Wall' },
      {
        it: 'L’esercito del Re della Notte esce dalla Foresta Stregata e si ferma davanti alla Barriera a Forte Orientale, dove [[tormund|Tormund]] e [[beric-dondarrion|Beric]] guardano dall’alto. Poi il Re della Notte arriva in volo in groppa a [[viserion|Viserion]], ormai morto. Il fuoco azzurro di Viserion squarcia la Barriera finché l’estremità orientale crolla in mare, e gli Estranei guidano i morti attraverso il varco, mentre il Re della Notte li sorvola.',
        en: 'The Night King’s army comes out of the Haunted Forest and halts before the Wall at Eastwatch, where [[tormund|Tormund]] and [[beric-dondarrion|Beric]] watch from the top. Then the Night King flies in on the dead [[viserion|Viserion]]. Viserion’s blue fire tears into the Wall until its eastern end collapses into the sea, and the White Walkers lead the dead through the gap, while the Night King flies above them.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      {
        it: 'L’ultima marcia su Grande Inverno',
        en: 'The last march on Winterfell',
      },
      {
        it: 'Il Re della Notte guida l’esercito dei morti contro Grande Inverno in groppa a [[viserion|Viserion]]. Quando [[melisandre|Melisandre]] incendia la trincea, il Re della Notte soffoca le fiamme con i corpi dei non morti. Sopra il castello [[jon-snow|Jon]], in sella a [[rhaegal|Rhaegal]], attacca il Re della Notte, e [[drogon|Drogon]] si scaglia contro Viserion e fa cadere a terra il Re della Notte. Il fuoco di Drogon, al comando di [[daenerys-targaryen|Daenerys]], non scalfisce il Re della Notte, che risveglia i difensori caduti, poi entra nel parco degli dei con gli Estranei, uccide [[theon-greyjoy|Theon]] e sguaina la spada contro [[bran-stark|Bran]]. [[arya-stark|Arya]] si lancia sul Re della Notte alle spalle; lui la afferra, ma Arya passa il pugnale nella mano libera e gli pianta la lama nel petto. Il Re della Notte va in frantumi, e con lui cadono gli Estranei e i morti.',
        en: 'From the back of [[viserion|Viserion]], the Night King leads his dead against Winterfell. When [[melisandre|Melisandre]] sets the trench alight, he smothers the flames with the bodies of his wights. Over the castle [[jon-snow|Jon]], riding [[rhaegal|Rhaegal]], attacks the Night King, and [[drogon|Drogon]] slams into Viserion and throws the Night King to the ground. [[daenerys-targaryen|Daenerys]] has Drogon burn him, but he walks out of the fire unhurt. He raises every fallen defender, then enters the godswood with the White Walkers, kills [[theon-greyjoy|Theon]] and draws his sword on [[bran-stark|Bran]]. [[arya-stark|Arya]] leaps at the Night King from behind; he seizes her, but she switches the dagger to her free hand and stabs him in the chest. He shatters, and the White Walkers and the dead fall with him.',
      },
    ),
  ],
  // Winterfell and the North (#1974).
  'wolkan': [
    onScreen(
      [51, 344],
      { it: 'Seppellire o bruciare', en: 'Bury or burn' },
      {
        it: 'Il maestro Wolkan assiste [[ramsay-snow|Ramsay]] a Grande Inverno, accanto al corpo di [[myranda|Myranda]]. Ramsay ricorda la prima volta che l’ha incontrata, e dice che, mentre gli altri avevano paura di lui, maestro compreso, lei non ne ha mai avuta. Wolkan chiede se debbano seppellirla o prepararle una pira funebre. Ramsay gli ordina di darla in pasto ai cani.',
        en: 'Maester Wolkan attends [[ramsay-snow|Ramsay]] at Winterfell, beside the body of [[myranda|Myranda]]. Ramsay recalls the first time he met her, and says that while other people were afraid of him, the maester among them, she never was. Wolkan asks whether they should bury her or build her a funeral pyre. Ramsay orders him to feed her to the hounds.',
      },
    ),
    onScreen(
      [52, 344],
      { it: 'Notizie false per il Nord', en: 'False news for the North' },
      {
        it: 'Il maestro Wolkan annuncia a [[roose-bolton|Roose]] e a [[ramsay-snow|Ramsay]] che lady [[walda-frey|Walda]] ha dato alla luce un maschio, poi vede Ramsay uccidere il padre a pugnalate. Terrorizzato, Wolkan obbedisce all’ordine del nuovo lord Bolton di annunciare alle casate del Nord che Roose è stato avvelenato dai nemici. Quando Ramsay gli ordina di portargli Walda e il bambino, Wolkan risponde che lady Walda sta riposando, per supplicare a modo suo che li risparmi, ma lo sguardo di Ramsay lo spaventa e il maestro obbedisce.',
        en: 'Maester Wolkan announces to [[roose-bolton|Roose]] and [[ramsay-snow|Ramsay]] that Lady [[walda-frey|Walda]] has given birth to a boy, then sees Ramsay stab his father to death. Terrified, Wolkan obeys the new Lord Bolton’s order to tell the northern houses that Roose was poisoned by their enemies. When Ramsay tells him to bring Walda and the baby, Wolkan answers that she is resting, as a quiet plea for their lives, but Ramsay’s glare scares him into obeying.',
      },
    ),
    // Winterfell and the North (#2767).
    onScreen(
      [61, 344, 'the-first-council'],
      { it: 'Una lettera della regina', en: 'A letter from the queen' },
      {
        it: 'Il maestro Wolkan ora serve Casa Stark a Grande Inverno. Dopo il primo consiglio di [[jon-snow|Jon]], Wolkan porta a Jon e a [[sansa-stark|Sansa]] una lettera della regina [[cersei-lannister|Cersei]], che pretende che il Nord pieghi il ginocchio davanti a lei. Jon ha in mente il Re della Notte, e Sansa avverte Jon di non sottovalutare Cersei.',
        en: 'Maester Wolkan now serves House Stark at Winterfell. After [[jon-snow|Jon]]’s first council, Wolkan brings Jon and [[sansa-stark|Sansa]] a letter from Queen [[cersei-lannister|Cersei]], who demands that the North bend the knee to her. Jon’s mind is on the Night King, and Sansa warns Jon not to underestimate Cersei.',
      },
    ),
    onScreen(
      [62, 344],
      { it: 'Notizie dalla Cittadella', en: 'Word from the Citadel' },
      {
        it: 'Il maestro Wolkan porta a [[jon-snow|Jon]] una lettera di [[samwell-tarly|Sam]] dalla Cittadella. Jon riunisce i lord nella sala grande e riferisce che cosa ha scoperto Sam: sotto Roccia del Drago c’è vetro di drago in grande quantità. Jon decide di andarci per mare a incontrare [[daenerys-targaryen|Daenerys]], e affida a [[sansa-stark|Sansa]] il governo del Nord.',
        en: 'Maester Wolkan brings [[jon-snow|Jon]] a letter from [[samwell-tarly|Sam]] at the Citadel. Jon calls the lords to the great hall and tells them what Sam has found: dragonglass, in great quantity, beneath Dragonstone. Jon decides to sail there and meet [[daenerys-targaryen|Daenerys]], and leaves [[sansa-stark|Sansa]] to rule the North.',
      },
    ),
    onScreen(
      [63, 344],
      { it: 'Quattromila staia', en: 'Four thousand bushels' },
      {
        it: 'Il maestro Wolkan dice a [[sansa-stark|Sansa]] e a [[petyr-baelish|Ditocorto]] che nei magazzini di Grande Inverno ci sono circa quattromila staia di grano. Sansa calcola che non basteranno per l’inverno, e Wolkan conviene che il Nord non ha cibo a sufficienza. Sansa ordina di costruire granai per fare scorte, e Wolkan promette di consultare gli appunti del maestro Luwin sull’inverno più lungo degli ultimi cento anni.',
        en: 'Maester Wolkan tells [[sansa-stark|Sansa]] and [[petyr-baelish|Littlefinger]] that Winterfell’s stores hold about four thousand bushels of wheat. Sansa works out that it will not last the winter, and Wolkan agrees that the North does not have enough food. Sansa orders granaries built to stockpile grain, and Wolkan promises to look through Maester Luwin’s records of the longest winter of the last hundred years.',
      },
    ),
    onScreen(
      [64, 344],
      { it: 'Una sedia per Bran', en: 'A chair for Bran' },
      {
        it: 'Il maestro Wolkan ha costruito una sedia a rotelle per [[bran-stark|Bran]], così che Bran possa spostarsi più facilmente per Grande Inverno. Quando [[meera-reed|Meera]] viene a salutare Bran prima di partire e nota la sedia nuova, Bran le spiega che l’ha costruita Wolkan. A Meera la sedia sembra una buona idea.',
        en: 'Maester Wolkan has built a wheeled chair for [[bran-stark|Bran]], so that Bran can move around Winterfell more easily. When [[meera-reed|Meera]] comes to say goodbye and notices the new chair, Bran tells her that Wolkan made it for him. Meera thinks the chair is a good idea.',
      },
    ),
    onScreen(
      [65, 344],
      { it: 'Corvi e una copia', en: 'Ravens and a copy' },
      {
        it: 'Dopo aver visto l’esercito dei morti con gli occhi dei corvi, [[bran-stark|Bran]] dice al maestro Wolkan di mandare subito dei corvi. Più tardi, alla porta della propria stanza, [[petyr-baelish|Ditocorto]] chiede a Wolkan se sia davvero l’unica copia, e Wolkan gli assicura di sì. [[arya-stark|Arya]], nascosta lì vicino, li sente, e poco dopo trova nella stanza di Petyr una lettera che [[sansa-stark|Sansa]] scrisse tempo fa a Robb.',
        en: 'Back from watching the dead through the eyes of ravens, [[bran-stark|Bran]] tells Maester Wolkan to send ravens at once. Later, at the door of Petyr’s room, [[petyr-baelish|Littlefinger]] asks Wolkan whether it is truly the only copy, and Wolkan assures him that it is. [[arya-stark|Arya]], hidden nearby, overhears them, and soon finds in Petyr’s room a letter that [[sansa-stark|Sansa]] wrote to Robb long ago.',
      },
    ),
    onScreen(
      [66, 344],
      { it: 'Una lettera per Sansa', en: 'A letter for Sansa' },
      {
        it: 'Una mattina il maestro Wolkan avvisa [[sansa-stark|Sansa]] che è arrivata una lettera della regina [[cersei-lannister|Cersei]]. Sansa decide di non andare di persona, e manda [[brienne-of-tarth|Brienne]] ad Approdo del Re a parlare per lei. Brienne la mette in guardia dal restare sola con [[petyr-baelish|Ditocorto]], ma Sansa insiste di sapersela cavare da sola.',
        en: 'One morning Maester Wolkan tells [[sansa-stark|Sansa]] that a letter has come from Queen [[cersei-lannister|Cersei]]. Sansa decides not to go herself, and sends [[brienne-of-tarth|Brienne]] to King’s Landing to speak for her. Brienne warns against leaving Sansa alone with [[petyr-baelish|Littlefinger]], but Sansa insists that she can look after herself.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [69, 344],
      { it: 'Notizie di Theon', en: 'Word of Theon' },
      {
        it: 'Il maestro Wolkan è a Grande Inverno mentre il castello si prepara all’arrivo dei morti. In biblioteca interrompe [[daenerys-targaryen|Daenerys]] e [[sansa-stark|Sansa]] subito dopo che Sansa ha chiesto che ne sarà del Nord a guerra finita, per annunciare che è arrivato [[theon-greyjoy|Theon]]. Nella sala grande Theon chiede di poter combattere per Grande Inverno, e Sansa lo abbraccia.',
        en: 'Maester Wolkan is at Winterfell as the castle prepares for the dead. In the library he interrupts [[daenerys-targaryen|Daenerys]] and [[sansa-stark|Sansa]] just after Sansa has asked what will become of the North once the war is over, to tell them that [[theon-greyjoy|Theon]] has arrived. In the great hall Theon asks leave to fight for Winterfell, and Sansa embraces him.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344],
      { it: 'Una corona per Sansa', en: 'A crown for Sansa' },
      {
        it: 'Wolkan è al servizio di Grande Inverno mentre ad Approdo del Re, dopo la morte di [[daenerys-targaryen|Daenerys]], i lord e le lady riuniti nella Fossa del Drago scelgono [[bran-stark|Bran]] come re. Lì [[sansa-stark|Sansa]] ha ottenuto l’indipendenza del Nord, e Bran ha acconsentito. Quando Sansa torna a Grande Inverno, è Wolkan a incoronarla Regina del Nord, e il Nord torna a essere un regno a sé.',
        en: 'Wolkan serves at Winterfell while, in King’s Landing, after the death of [[daenerys-targaryen|Daenerys]], the lords and ladies gathered in the Dragonpit choose [[bran-stark|Bran]] as king. There [[sansa-stark|Sansa]] has won the North its independence, and Bran has agreed. When Sansa comes home to Winterfell, it is Wolkan who crowns her Queen in the North, and the North stands as a kingdom of its own once more.',
      },
    ),
  ],
  'harald-karstark': [
    onScreen(
      [53, 344],
      { it: 'Fedele ai Bolton', en: 'Pledged to the Boltons' },
      {
        it: 'Harald Karstark, lord di Karhold, è con [[ramsay-snow|Ramsay]] a Grande Inverno quando [[smalljon-umber|Smalljon Umber]] arriva per stringere un’alleanza con i Bolton. Harald osserva che gli Umber sono stati fedeli a Casa Stark, e Smalljon ribatte che i Karstark hanno sangue in comune con gli Stark, eppure Harald ora è al servizio di Ramsay. Harald dubita che i bruti possano prendere Grande Inverno, ma secondo Smalljon potrebbero riuscirci, con [[jon-snow|Jon Snow]] al comando. Quando Smalljon fa entrare [[osha|Osha]] e [[rickon-stark|Rickon Stark]], insinua che Harald abbia un debole per i ragazzini, e Harald si infuria visibilmente.',
        en: 'Harald Karstark, lord of Karhold, is with [[ramsay-snow|Ramsay]] at Winterfell when [[smalljon-umber|Smalljon Umber]] comes to forge an alliance with the Boltons. Harald notes that the Umbers have been loyal to House Stark, and the Smalljon retorts that the Karstarks share blood with the Starks, yet Harald is now sworn to Ramsay. Harald doubts that the wildlings could take Winterfell, but the Smalljon thinks they could with [[jon-snow|Jon Snow]] in command. When the Smalljon brings in [[osha|Osha]] and [[rickon-stark|Rickon Stark]], he quips that Harald likes young boys, and Harald is visibly angered.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'La carica della cavalleria', en: 'The cavalry charge' },
      {
        it: 'Harald accompagna [[ramsay-snow|Ramsay]] al colloquio con [[jon-snow|Jon Snow]] e [[sansa-stark|Sansa]], e torna con Ramsay a Grande Inverno quando la trattativa fallisce. In battaglia Harald guida la carica della cavalleria dei Bolton contro Jon, rimasto solo in mezzo al campo. La cavalleria degli Stark affronta la carica di petto, e per ordine di Ramsay gli arcieri dei Bolton tirano anche sui loro stessi uomini. Harald muore nella carneficina.',
        en: 'Harald rides with [[ramsay-snow|Ramsay]] to the parley with [[jon-snow|Jon Snow]] and [[sansa-stark|Sansa]], and returns with Ramsay to Winterfell when the talks turn sour. In the battle Harald leads the Bolton cavalry charge against Jon, who stands alone in the middle of the field. The Stark cavalry meets the charge head on, and Ramsay’s archers fire on their own men at his order. Harald is killed in the carnage.',
      },
    ),
  ],
  'arnolf-karstark': [
    inBooks(
      [53, 284, 'a-bath-for-reek'],
      { it: 'Il pupillo degli Stark', en: 'Stark’s ward' },
      {
        it: 'Arnolf Karstark è a Forte Terrore con [[ramsay-snow|Ramsay]] e Hother Umber quando [[big-walder-frey|Grande Walder]] e [[little-walder-frey|Piccolo Walder]] portano su dalle segrete un prigioniero distrutto. Ramsay deride l’uomo davanti agli ospiti, e Arnolf riconosce in lui [[theon-greyjoy|Theon]], un tempo pupillo degli Stark. Ramsay dice al prigioniero che sta per partire per la guerra.',
        en: 'Arnolf Karstark is at the Dreadfort with [[ramsay-snow|Ramsay]] and Hother Umber when [[big-walder-frey|Big Walder]] and [[little-walder-frey|Little Walder]] bring up a broken prisoner from the dungeons. Ramsay taunts the man in front of his guests, and Arnolf recognises him as [[theon-greyjoy|Theon]], once Stark’s ward. Ramsay tells the prisoner that he is riding to war.',
      },
    ),
    inBooks(
      [55, 304],
      { it: 'Una trappola per Stannis', en: 'A trap for Stannis' },
      {
        it: 'A Città delle Tombe [[roose-bolton|Roose]] dice a [[ramsay-snow|Ramsay]] che [[stannis-baratheon|Stannis]] ha lasciato la Barriera, ma non è diretto verso la trappola di Forte Terrore che i Karstark gli hanno teso. Arnolf Karstark si è schierato con Stannis solo per tradirlo. Roose decide che Ramsay sposerà la sua promessa a Grande Inverno invece che a Città delle Tombe, così che i clan delle montagne al seguito di Stannis siano spinti a marciare sul castello. Quando Stannis assedierà Grande Inverno, Arnolf gli si rivolterà contro.',
        en: 'At Barrowton, [[roose-bolton|Roose]] tells [[ramsay-snow|Ramsay]] that [[stannis-baratheon|Stannis]] has marched from the Wall, but not towards the trap at the Dreadfort that the Karstarks baited for him. Arnolf Karstark has declared for Stannis only to betray him. Roose decides that Ramsay will wed his bride at Winterfell instead of Barrowton, so that the clansmen who follow Stannis are drawn to march on the castle. Once Stannis lays siege to Winterfell, Arnolf will turn on him there.',
      },
    ),
    inBooks(
      [54, 334, 'fire-against-the-snow'],
      { it: 'Cavalieri da Karhold', en: 'Riders from Karhold' },
      {
        it: 'Gli uomini di Arnolf Karstark si sono uniti otto giorni fa all’esercito di [[stannis-baratheon|Stannis]], bloccato dalla neve nel villaggio di contadini tra i laghi. Arnolf, castellano di Karhold, torna al villaggio con Stannis e ser Richard Horpe, dopo che il re ha passato quattro giorni sul tetto di una torre accanto a un fuoco. Si dice che Arnolf potrebbe tenere Grande Inverno per Stannis, se il re la riprenderà. Poi Stannis autorizza gli uomini della regina a bruciare quattro cannibali in sacrificio al Signore della Luce, e assiste fino alla fine.',
        en: 'Arnolf Karstark’s men joined the snowbound host of [[stannis-baratheon|Stannis]] at the crofters’ village between the lakes eight days ago. Arnolf, the castellan of Karhold, returns with Stannis and Ser Richard Horpe, after the king has spent four days on a tower roof beside a fire. Rumours say that Arnolf may hold Winterfell for Stannis if the king retakes it. Stannis then authorises the queen’s men to burn four cannibals in sacrifice to the Lord of Light, and watches to the end.',
      },
    ),
  ],
  'barbrey-dustin': [
    inBooks(
      [55, 304],
      { it: 'La lady di Città delle Tombe', en: 'The lady of Barrowton' },
      {
        it: 'Lady Barbrey Dustin governa Città delle Tombe, dove si trovano i Bolton. Era affezionata a Domeric, il defunto figlio legittimo di [[roose-bolton|Roose]], e ritiene [[ramsay-snow|Ramsay]] responsabile della morte di Domeric. Roose dice a Ramsay che gli uomini del Nord accettano i Bolton solo a malincuore. Barbrey è l’unica eccezione, eppure Ramsay sarebbe pronto a perdere il suo appoggio perché lei lo odia. Roose le porta [[theon-greyjoy|Theon]] a Barrow Hall e lo presenta come Theon Greyjoy, il vero signore delle Isole di Ferro. Theon è preso da convulsioni. Barbrey chiede se sia impazzito, e Roose risponde che probabilmente sì, ma che non importa.',
        en: 'Lady Barbrey Dustin rules Barrowton, where the Boltons are staying. She was fond of Domeric, the late trueborn son of [[roose-bolton|Roose]], and holds [[ramsay-snow|Ramsay]] responsible for Domeric’s death. Roose tells Ramsay that the northmen accept the Boltons only grudgingly. Barbrey is the one exception, yet Ramsay would throw her support away because she hates him. Roose brings [[theon-greyjoy|Theon]] to her at Barrow Hall and presents him as Theon Greyjoy, the true Lord of the Iron Islands. Theon falls into fits. Barbrey asks whether he has gone mad, and Roose replies that he most likely has, but that it does not matter.',
      },
    ),
    inBooks(
      [60, 309],
      { it: 'Diffidenza al banchetto', en: 'Mistrust at the feast' },
      {
        it: 'A Grande Inverno lady Barbrey assiste alle nozze di [[ramsay-snow|Ramsay]] con la ragazza presentata come Arya Stark, che in realtà è [[jeyne-poole|Jeyne Poole]], accompagnata all’altare da [[theon-greyjoy|Theon]]. Al banchetto che segue nella sala grande, tra molti ospiti del Nord, Barbrey parla apertamente con Theon. Gli confida di non fidarsi di lord [[wyman-manderly|Wyman Manderly]], dei Bolton e dei maestri della Cittadella.',
        en: 'At Winterfell, Lady Barbrey attends the wedding of [[ramsay-snow|Ramsay]] and the girl presented as Arya Stark, [[jeyne-poole|Jeyne Poole]] in truth, whom [[theon-greyjoy|Theon]] gives away. At the feast in the Great Hall that follows, among many northern guests, Barbrey talks frankly with Theon. She tells him that she mistrusts Lord [[wyman-manderly|Wyman Manderly]], the Boltons and the maesters of the Citadel.',
      },
    ),
    inBooks(
      [56, 313],
      { it: 'Le ossa di Ned Stark', en: 'Ned Stark’s bones' },
      {
        it: 'A Grande Inverno, bloccata dalla neve, lady Barbrey chiede a [[theon-greyjoy|Theon]] di mostrarle la via per le cripte. Gli chiede di convincere [[ramsay-snow|Ramsay]] a trattare meglio la sposa, perché gli uomini del Nord amano gli Stark e le lacrime di Arya Stark danneggiano i Bolton. Nelle cripte racconta a Theon che Brandon Stark preferiva lei alla propria promessa sposa, [[catelyn-stark|Catelyn Tully]]. Incolpa [[eddard-stark|Eddard Stark]] della morte del marito, e non gli perdona di aver riportato a casa il corpo della sorella lasciando invece lord Dustin sepolto a Dorne. Intende dare in pasto ai cani le ossa di Ned, e ordina a Theon di non riferire nulla ai Bolton.',
        en: 'At snowbound Winterfell, Lady Barbrey asks [[theon-greyjoy|Theon]] to show her the way into the crypts. She asks him to persuade [[ramsay-snow|Ramsay]] to treat his bride better, because the northmen love the Starks and the tears of Arya Stark harm the Boltons. In the crypts she tells Theon that Brandon Stark preferred her to his betrothed, [[catelyn-stark|Catelyn Tully]]. She blames [[eddard-stark|Eddard Stark]] for her husband’s death, and resents that Ned buried Lord Dustin in Dorne but brought his sister’s body home. She means to feed Ned’s bones to her dogs, and tells Theon to repeat nothing to the Boltons.',
      },
    ),
    inBooks(
      [57, 318],
      { it: 'Calmare i Frey', en: 'Calming the Freys' },
      {
        it: 'Nella sala grande di Grande Inverno, bloccata dalla neve, Hosteen e Aenys Frey accusano lord Wyman Manderly della morte dei loro tre parenti, e si arriva quasi a un duello, finché lady Barbrey e Roger Ryswell non li calmano. Quando [[roose-bolton|Roose]] interroga [[theon-greyjoy|Theon]], visto dove sono stati trovati morti diversi uomini, Barbrey e Roger osservano che Theon è troppo debole nel corpo e nella mente per essere l’assassino.',
        en: 'In the Great Hall of snowbound Winterfell, Hosteen and Aenys Frey blame Lord Wyman Manderly for the deaths of their three kinsmen, and it almost comes to a duel before Lady Barbrey and Roger Ryswell calm them down. When [[roose-bolton|Roose]] questions [[theon-greyjoy|Theon]], who has been seen where several men were found dead, Barbrey and Roger remark that Theon is too weak in body and mind to be the killer.',
      },
    ),
  ],
  'lyanna-mormont': [
    onScreen(
      [57, 344, 'sixty-two-men'],
      { it: 'La lady dell’Isola dell’Orso', en: 'The lady of Bear Island' },
      {
        it: 'Lyanna Mormont, a dieci anni a capo di Casa Mormont, riceve sull’Isola dell’Orso [[jon-snow|Jon Snow]], [[sansa-stark|Sansa Stark]] e [[davos-seaworth|Davos Seaworth]]. Liquida i loro convenevoli sulla madre [[maege-mormont|Maege]] e sullo zio [[jeor-mormont|Jeor]], e chiede che cosa vogliano. Dice che Casa Stark è morta, che i suoi uomini le servono per difendere l’isola, e che un bastardo e una ragazza sposata due volte con casate nemiche non possono dirsi Stark. Poi Davos le parla del proprio passato e della guerra tra i vivi e i morti. Lyanna accetta di concedere sessantadue uomini, tutti quelli che può, e promette che ogni Mormont combatte come dieci uomini.',
        en: 'Lyanna Mormont, the ten-year-old head of House Mormont, receives [[jon-snow|Jon Snow]], [[sansa-stark|Sansa Stark]] and [[davos-seaworth|Davos Seaworth]] on Bear Island. She brushes off their small talk about her mother [[maege-mormont|Maege]] and her uncle [[jeor-mormont|Jeor]], and asks what they want. She says that House Stark is dead, that she needs her men to defend her island, and that a bastard and a girl twice married into enemy houses can hardly be called Starks. Then Davos speaks of his background and of the war between the living and the dead. Lyanna agrees to give sixty-two men, all she can, and promises that each Mormont fights like ten men.',
      },
    ),
    onScreen(
      [60, 344, 'king-in-the-north'],
      { it: 'Il Nord ricorda', en: 'The North remembers' },
      {
        it: 'Nella sala grande di Grande Inverno i cavalieri della Valle, i lord del Nord e il popolo libero litigano. Lyanna si alza e rimprovera lord [[wyman-manderly|Wyman Manderly]], lord [[robett-glover|Robett Glover]] e lord Cerwyn per aver rifiutato la chiamata di [[jon-snow|Jon]] e [[sansa-stark|Sansa]]. Dichiara che Casa Mormont ricorda che il Nord non conosce altro re che il Re del Nord, il cui nome è Stark. Non le importa che Jon sia un bastardo: nelle sue vene scorre il sangue di Ned Stark, ed è lui il re di Lyanna. Wyman, Robett e gli altri seguono l’esempio di Lyanna, e lei esulta mentre acclamano Jon Re del Nord.',
        en: 'In the great hall of Winterfell, the knights of the Vale, the northern lords and the free folk bicker. Lyanna stands and calls out Lord [[wyman-manderly|Wyman Manderly]], Lord [[robett-glover|Robett Glover]] and Lord Cerwyn for refusing the call of [[jon-snow|Jon]] and [[sansa-stark|Sansa]]. She declares that House Mormont has not forgotten: the only king the North accepts is a Stark, the King in the North. She does not care that Jon is a bastard: Ned Stark’s blood runs in his veins, and he is her king. Wyman, Robett and the rest follow her lead, and Lyanna cheers as they hail Jon as King in the North.',
      },
    ),
    // Winterfell and the North (#2767).
    onScreen(
      [61, 344, 'arming-the-girls'],
      {
        it: 'Ogni ragazza dell’Isola dell’Orso',
        en: 'Every girl on Bear Island',
      },
      {
        it: 'Al consiglio di [[jon-snow|Jon]] a Grande Inverno, il re ordina che tutto il Nord si addestri contro i morti, donne e ragazze come uomini e ragazzi. Quando [[robett-glover|Robett Glover]] esita ad armare la nipotina, Lyanna risponde che non si lascerà tenere fuori dai combattimenti, e che ogni ragazza dell’Isola dell’Orso si addestrerà accanto ai ragazzi. Robett ritira l’obiezione, e i lord più anziani si adeguano.',
        en: 'At [[jon-snow|Jon]]’s council in Winterfell, the king orders the whole North to train against the dead, women and girls as well as men and boys. When [[robett-glover|Robett Glover]] balks at arming his young granddaughter, Lyanna answers that she will not be kept out of the fighting, and that every girl on Bear Island will train beside the boys. Robett takes back his objection, and the older lords fall in line.',
      },
    ),
    onScreen(
      [62, 344, 'a-letter-from-tyrion'],
      { it: 'Resta nel Nord', en: 'Stay in the North' },
      {
        it: 'Quando [[jon-snow|Jon]] annuncia ai lord, nella sala grande di Grande Inverno, che andrà per mare a Roccia del Drago per incontrare [[daenerys-targaryen|Daenerys]], Lyanna esorta il re a restare: l’inverno è arrivato, e il Nord ha bisogno del suo re a casa. Jon risponde che deve andare, se il Nord vuole sopravvivere, e affida a [[sansa-stark|Sansa]] il governo in sua vece.',
        en: 'When [[jon-snow|Jon]] tells the lords in Winterfell’s great hall that he will sail to Dragonstone to meet [[daenerys-targaryen|Daenerys]], Lyanna urges the king to stay: winter is here, and the North needs its king at home. Jon answers that he must go if the North is to survive, and leaves [[sansa-stark|Sansa]] to rule in his place.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344],
      { it: 'Un re in ginocchio', en: 'A king who knelt' },
      {
        it: 'Lyanna Mormont è nel cortile di Grande Inverno quando [[jon-snow|Jon]] torna a casa con [[daenerys-targaryen|Daenerys]], e guarda la regina con aperta diffidenza. Nella sala grande Lyanna si fa voce dei molti lord irritati perché Jon si è inginocchiato a Daenerys dopo che loro lo avevano proclamato Re del Nord, e gli chiede che cosa sia diventato. Jon risponde di aver giurato di proteggere il Nord e di non poterlo fare senza alleati, che sia re o no. Lyanna torna a sedersi.',
        en: 'Lyanna Mormont is in Winterfell’s courtyard when [[jon-snow|Jon]] comes home with [[daenerys-targaryen|Daenerys]], and she looks at the queen with open distrust. In the great hall Lyanna speaks for the many lords who are angry that Jon has knelt to Daenerys after they named him King in the North, and questions what Jon now is. Jon answers that he swore to protect the North and cannot do it without allies, whether or not he is king. Lyanna sits down.',
      },
    ),
    onScreen(
      [69, 344],
      { it: 'Una scelta sua', en: 'Her own choice' },
      {
        it: 'Mentre Grande Inverno si prepara all’arrivo dei morti, [[jorah-mormont|Jorah]] trova la giovane cugina Lyanna nel cortile e la prega di restare nelle cripte con le donne e i bambini, perché è il futuro di casa Mormont. Lyanna rifiuta: vuole combattere insieme agli altri. Jorah cede e la lascia decidere da sola, e Lyanna gli augura buona fortuna e se ne va alla testa dei suoi uomini.',
        en: 'As Winterfell prepares for the dead, [[jorah-mormont|Jorah]] finds his young cousin Lyanna in the courtyard and begs her to stay in the crypts with the women and children, since she is the future of House Mormont. Lyanna refuses: she means to fight alongside the rest. Jorah gives way and lets her decide for herself, and Lyanna wishes him luck and leads her men away.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'Il gigante alla porta', en: 'The giant at the gate' },
      {
        it: 'Lyanna Mormont comanda la difesa del cortile principale di Grande Inverno. Quando i morti superano la trincea in fiamme e assaltano le mura, un gigante morto sfonda la porta, e Lyanna viene scaraventata da parte mentre i non morti si riversano dentro. Ferita, si rialza, afferra una lama di vetro di drago e corre urlando contro il gigante. Il gigante la solleva e la stritola nel pugno. Con le ultime forze Lyanna gli pianta il vetro di drago in un occhio, e il gigante cade morto. Lyanna scivola dalla mano del gigante e muore per le ferite. Quando il [[night-king|Re della Notte]] risveglia i caduti, anche lei si rialza tra loro.',
        en: 'Lyanna Mormont commands the defence of Winterfell’s main courtyard. When the dead cross the burning trench and swarm the walls, a dead giant smashes through the gate, and Lyanna is flung aside as the wights pour in behind it. Hurt, she gets up, takes a dragonglass blade and runs at the giant with a cry. It snatches her up and crushes her in its fist. With her last strength Lyanna drives the dragonglass into its eye, and the giant falls dead. Lyanna drops from its hand and dies of her injuries. When the [[night-king|Night King]] raises the fallen, she rises among them.',
      },
    ),
  ],
  'wylla-manderly': [
    inBooks(
      [60, 301],
      { it: 'Una ragazza coraggiosa', en: 'A brave girl' },
      {
        it: 'Wylla è promessa a [[little-walder-frey|Piccolo Walder Frey]] come parte della pace di Porto Bianco con re Tommen. Quando [[davos-seaworth|Davos]] si presenta nella Corte del Tritone davanti al nonno di Wylla, lord [[wyman-manderly|Wyman Manderly]], Wylla si dice d’accordo con l’appello di Davos a vendicare [[robb-stark|Robb Stark]], rifiuta di sposare Piccolo Walder e ricorda le promesse di fedeltà dei Manderly a Casa Stark, finché la madre non la trascina fuori dalla sala. Più tardi, dopo aver finto l’esecuzione di Davos, Wyman rivela ciò che pensa davvero dei Frey e dice a Davos che Wylla è stata coraggiosa.',
        en: 'Wylla is betrothed to [[little-walder-frey|Little Walder Frey]] as part of White Harbor’s peace with King Tommen. When [[davos-seaworth|Davos]] comes before her grandfather, Lord [[wyman-manderly|Wyman Manderly]], in the Merman’s Court, Wylla speaks out in agreement with Davos’s call for vengeance for [[robb-stark|Robb Stark]], refuses to marry Little Walder and recalls the Manderlys’ promises of loyalty to House Stark, until her mother drags her from the hall. Later, after faking Davos’s execution, Wyman reveals his true feelings about the Freys and tells Davos that Wylla was brave.',
      },
    ),
  ],
  // Braavos (#1976).
  'lady-crane': [
    onScreen(
      [55, 344, 'a-task-at-the-playhouse'],
      {
        it: 'L’attrice che interpreta Cersei',
        en: 'The actress who plays Cersei',
      },
      {
        it: 'Lady Crane è un’attrice di una compagnia teatrale di Braavos. In uno spettacolo sulla guerra a Westeros interpreta [[cersei-lannister|Cersei Lannister]]. [[jaqen-hghar|Jaqen]] affida ad [[arya-stark|Arya]] il compito di uccidere l’attrice. Arya guarda lo spettacolo, poi si intrufola dietro le quinte per osservare Lady Crane, che le sembra intelligente e perbene. Lady Crane è l’unica della compagnia a bere rum, e Arya pensa di avvelenarlo. Arya sospetta che a pagare per quella morte sia stata un’attrice più giovane della compagnia.',
        en: 'Lady Crane is an actress in a company of players in Braavos. In a play about the war in Westeros she plays [[cersei-lannister|Cersei Lannister]]. [[jaqen-hghar|Jaqen]] gives [[arya-stark|Arya]] the task of killing the actress. Arya watches the play, then slips backstage to observe Lady Crane, who seems clever and decent. Lady Crane is the only one in the company who drinks rum, and Arya plans to poison it. Arya suspects that a younger actress in the company has paid for the death.',
      },
    ),
    onScreen(
      [56, 344],
      { it: 'Dietro le quinte', en: 'Backstage' },
      {
        it: 'A un’altra replica, [[arya-stark|Arya]] avvelena dietro le quinte il rum di Lady Crane. Lady Crane la trova lì e la riconosce, perché l’ha vista tra il pubblico. Le due parlano della vita a teatro, e Lady Crane racconta di essere scappata da una casa povera per unirsi a una compagnia. Arya dice che la vera Cersei non piangerebbe il figlio, ma vorrebbe vendetta. Quando Lady Crane le chiede se le piace fingere di essere un’altra, Arya se ne va. Più tardi Lady Crane insiste per migliorare il copione. Proprio mentre sta per bere il rum, Arya torna di corsa, le fa cadere la tazza di mano e la mette in guardia da un’attrice più giovane.',
        en: 'At another showing, [[arya-stark|Arya]] poisons Lady Crane’s rum backstage. Lady Crane finds her there and knows her from the audience. They talk about life in the theatre, and Lady Crane tells how she ran away from a poor home to join the players. Arya says that the real Cersei would not weep for her son but want revenge. When Lady Crane asks whether Arya likes pretending to be someone else, Arya leaves. Later Lady Crane argues for changes to the script. Lady Crane is raising the rum to drink when Arya rushes back, knocks the cup from Lady Crane’s hand and warns her about a younger actress.',
      },
    ),
    onScreen(
      [58, 344],
      { it: 'Riparo per una ragazza ferita', en: 'Shelter for a wounded girl' },
      {
        it: 'Ora Lady Crane recita la scena come le ha suggerito [[arya-stark|Arya]]: davanti alla morte del figlio, Cersei giura vendetta invece di limitarsi a piangere. Uscita di scena, Lady Crane trova Arya gravemente ferita, venuta da lei in cerca di rifugio. Lady Crane le cura le ferite, la nutre, le propone di unirsi alla compagnia in partenza per Pentos e le dà del latte di papavero perché dorma e guarisca. Il mattino dopo Lady Crane vede qualcuno nella sua stanza. È la ragazza del tempio, venuta per Arya, e uccide Lady Crane. Il rumore sveglia Arya, che trova l’attrice morta.',
        en: 'Lady Crane now plays the scene as [[arya-stark|Arya]] suggested: faced with her son’s death, Cersei swears revenge instead of only weeping. Leaving the stage, Lady Crane finds Arya badly wounded, come to her for shelter. Lady Crane dresses Arya’s wounds, feeds her, asks her to join the company on its way to Pentos, and gives her milk of the poppy so that she can sleep and heal. The next morning Lady Crane sees someone in her room. It is the girl of the temple, come for Arya, and she kills Lady Crane. The noise wakes Arya, who finds the actress dead.',
      },
    ),
  ],
  // Meereen and the Dothraki (#1977).
  'moro': [
    onScreen(
      [51, 344, 'drogos-widow'],
      { it: 'Un dono per il khal', en: 'A gift for the khal' },
      {
        it: 'Due dothraki portano in dono a khal Moro una donna con le mani legate: [[daenerys-targaryen|Daenerys]]. Moro vuole violentarla, ma Daenerys gli dice di essere la vedova di khal Drogo. Moro la slega e le promette che non le sarà fatto alcun male. Quando Daenerys chiede a Moro di riaccompagnarla a Meereen, in cambio di mille cavalli, la moglie di Moro le dice che dovrà passare il resto dei suoi giorni tra le dosh khaleen, le vedove dei khal, nel tempio di Vaes Dothrak.',
        en: 'Two Dothraki bring Khal Moro a woman with her hands bound as a gift: [[daenerys-targaryen|Daenerys]]. Moro means to rape her, but Daenerys tells him that she is the widow of Khal Drogo. Moro unbinds her and promises that she will not be harmed. When Daenerys asks Moro to escort her back to Meereen, in exchange for a thousand horses, Moro’s wife tells her that she must spend the rest of her days among the dosh khaleen, the khals’ widows, in the temple of Vaes Dothrak.',
      },
    ),
    onScreen(
      [54, 344],
      { it: 'Il khalar vezhven', en: 'The khalar vezhven' },
      {
        it: 'I khal si riuniscono nel loro tempio a Vaes Dothrak. Quando discutono di due cavalieri morti, Moro dice che uno era del suo khalasar e che non gli importa chi abbia ucciso un uomo tanto stupido da farsi uccidere. Viene portata dentro [[daenerys-targaryen|Daenerys]]. Moro vuole che entri tra le dosh khaleen; un altro khal la vuole in moglie, e un altro ancora la darebbe ai Saggi Padroni in cambio di diecimila cavalli. Quando Daenerys dice che guiderà lei i dothraki, Moro e i khal ridono, e Moro stabilisce che la violenteranno i khal, poi i loro cavalieri di sangue e poi i loro cavalli. Daenerys rovescia i bracieri. La porta è sbarrata, e Moro muore tra le fiamme con gli altri khal.',
        en: 'The khals meet in their temple in Vaes Dothrak. When they argue over two dead riders, Moro says that one was of his khalasar and that he does not care who killed a man stupid enough to get himself killed. [[daenerys-targaryen|Daenerys]] is brought in. Moro wants her to join the dosh khaleen; another khal wants her as his wife, and another would give her to the Wise Masters for ten thousand horses. When Daenerys says she will lead the Dothraki herself, Moro and the khals laugh, and Moro decrees that the khals, their bloodriders and their horses will rape her. Daenerys tips over the braziers. The door is barred, and Moro burns to death with the other khals.',
      },
    ),
  ],
  'quentyn-martell': [
    inBooks(
      [51, 278],
      { it: 'Nessuna nave per Meereen', en: 'No ship for Meereen' },
      {
        it: 'Quentyn Martell, figlio del principe di Dorne, è a Volantis, travestito da servitore di un mercante di vino. Suo padre lo ha mandato a Meereen da [[daenerys-targaryen|Daenerys]], che lui intende sposare. Durante il viaggio i corsari hanno ucciso tre dei suoi compagni. Con la guerra alle porte, nessuna nave vuole rischiare la Baia degli Schiavisti, tranne una nave di contrabbandieri il cui capitano chiede il triplo del prezzo; Quentyn è sicuro che voglia ucciderli o renderli schiavi. Quentyn non vuole tornare indietro. Mentre va a incontrare uno dei suoi due compagni, incrocia dei mercenari della Compagnia del Vento che reclutano uomini per Yunkai, e quando si incontrano il compagno dice che c’è un’altra strada per Meereen.',
        en: 'Quentyn Martell, son of the Prince of Dorne, is in Volantis, disguised as a wine merchant’s servant. His father has sent him to [[daenerys-targaryen|Daenerys]] in Meereen, whom he means to marry. Corsairs killed three of his companions on the voyage. With war brewing, no ship will risk Slaver’s Bay, save a smugglers’ ship whose captain asks three times the fare; Quentyn is sure that he means to kill or enslave them. Quentyn will not turn back. On the way to meet one of his two companions, he passes sellswords of the Windblown who are recruiting for Yunkai, and when they meet, his companion says there is another way to Meereen.',
      },
    ),
    inBooks(
      [54, 297],
      { it: 'Sotto falso nome', en: 'Under a false name' },
      {
        it: 'Quentyn e i suoi due compagni si sono uniti sotto falso nome alla Compagnia del Vento, una compagnia di mercenari guidata dal [[tattered-prince|Principe Straccione]], per raggiungere [[daenerys-targaryen|Daenerys]] a Meereen. Yunkai ha pagato la compagnia per combattere Astapor, e dal campo davanti alla città Quentyn sente voci su Daenerys, alcune più vere di altre. La Compagnia del Vento marcerà su Meereen, ma il suo capitano vuole tenere il piede in due staffe. Sceglie un gruppo di uomini di Westeros, tra cui Quentyn e i suoi compagni, perché vadano avanti a Meereen e offrano alla regina di passare dalla sua parte.',
        en: 'Quentyn and his two companions have joined the Windblown, a sellsword company led by the [[tattered-prince|Tattered Prince]], under false names, to reach [[daenerys-targaryen|Daenerys]] in Meereen. Yunkai has paid the company to fight Astapor, and from its camp before the city Quentyn hears rumours about Daenerys, some truer than others. The Windblown are to march on Meereen, but their captain means to play both sides. He picks a band of men from Westeros, Quentyn and his companions among them, to go ahead to Meereen and offer to defect to the queen.',
      },
    ),
    inBooks(
      [56, 315, 'the-suns-son'],
      { it: 'Un patto stretto a Braavos', en: 'A pact made in Braavos' },
      {
        it: 'Lasciata la Compagnia del Vento per la compagnia di [[daario-naharis|Daario]], Quentyn e i suoi due compagni vengono portati davanti a [[daenerys-targaryen|Daenerys]] e rivelano chi sono. Quentyn le mostra un patto segreto, firmato molto tempo prima, per suggellare un’alleanza tra Dorne e la sua casa con le nozze di suo fratello Viserys e di una principessa di Dorne. Daenerys ride quando scopre chi è Quentyn. Si rifiuta di sposarlo, e quando i dorniani le rivolgono un’ultima supplica prima delle sue nozze, lei la respinge e sposa [[hizdahr-zo-loraq|Hizdahr]].',
        en: 'Having left the Windblown for [[daario-naharis|Daario]]’s company, Quentyn and his two companions are brought before [[daenerys-targaryen|Daenerys]] and reveal who they are. Quentyn shows her a secret pact, signed long ago, to seal an alliance between Dorne and her house by wedding her brother Viserys to a princess of Dorne. Daenerys laughs when she learns who Quentyn is. She refuses to marry him, and when the Dornishmen make one last plea before her wedding, she denies it and marries [[hizdahr-zo-loraq|Hizdahr]].',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'Davanti ai draghi', en: 'Shown the dragons' },
      {
        it: 'Quentyn ha rivelato che il suo gruppo della Compagnia del Vento aveva l’ordine di disertare, e [[daario-naharis|Daario]] stava per ucciderli tutti nella sua furia prima che [[grey-worm|Verme Grigio]] lo fermasse. Dopo il banchetto della pace, su consiglio di [[barristan-selmy|ser Barristan]], [[daenerys-targaryen|Daenerys]] fa chiamare Quentyn e lo porta nella fossa a vedere i suoi figli, [[rhaegal|Rhaegal]] e [[viserion|Viserion]]; gli dice che anche lei è un drago. Consiglia a Quentyn di lasciare Meereen, dove uomini come Daario o [[hizdahr-zo-loraq|Hizdahr]] potrebbero vederlo come una minaccia. Quentyn rifiuta.',
        en: 'Quentyn revealed that his band of Windblown was ordered to defect, and [[daario-naharis|Daario]] nearly killed them all in his rage before [[grey-worm|Grey Worm]] stopped him. After the peace feast, at [[barristan-selmy|Ser Barristan]]’s suggestion, [[daenerys-targaryen|Daenerys]] sends for Quentyn and takes him to the pit to see her children, [[rhaegal|Rhaegal]] and [[viserion|Viserion]]; she tells him that she is a dragon too. She advises Quentyn to leave Meereen, where men like Daario or [[hizdahr-zo-loraq|Hizdahr]] could see him as a threat. Quentyn declines.',
      },
    ),
    inBooks(
      [59, 331, 'a-head-at-court'],
      { it: 'Torna a Dorne', en: 'Go home to Dorne' },
      {
        it: 'Alla corte di re [[hizdahr-zo-loraq|Hizdahr]], [[barristan-selmy|ser Barristan]], che un tempo ha servito nella Guardia reale con il principe Lewyn Martell di Dorne, vede Quentyn e i suoi compagni e si chiede se le locuste avvelenate dovessero aprire la strada a un matrimonio dorniano. Poi gli inviati di Yunkai mostrano la testa dell’ammiraglio della regina. In seguito Barristan esorta i dorniani a tornare subito a casa, perché il re ha notato Quentyn, e si offre di pagare il loro viaggio. Quando Barristan racconta loro del tentativo di avvelenare la regina o il suo consorte, lo sgomento di Quentyn convince Barristan che i dorniani non c’entrano.',
        en: 'At King [[hizdahr-zo-loraq|Hizdahr]]’s court, [[barristan-selmy|Ser Barristan]], who once served in the Kingsguard with Prince Lewyn Martell of Dorne, sees Quentyn and his companions and wonders whether the poisoned locusts were meant to clear the way for a Dornish match. Then envoys of Yunkai show the head of the queen’s admiral. Afterwards Barristan urges the Dornishmen to go home at once, since the king has taken notice of Quentyn, and offers to pay their passage. When Barristan tells them of the attempt to poison the queen or her consort, Quentyn’s shock convinces Barristan that the Dornishmen had no part in it.',
      },
    ),
    inBooks(
      [59, 332],
      { it: 'Il loto viola', en: 'The purple lotus' },
      {
        it: 'Uno dei compagni di Quentyn ha pagato tre uomini della Compagnia del Vento perché chiedano un incontro al [[tattered-prince|Principe Straccione]], e esorta Quentyn a dare retta a [[barristan-selmy|ser Barristan]] e tornare a casa. Quentyn teme di tornare a Dorne a mani vuote; dice agli amici che possono partire senza di lui, e loro restano. L’incontro è fissato dietro una porta segnata da un loto viola. Lungo la strada Quentyn ricorda loro che sono venuti per i draghi della regina: lui ha sangue Targaryen, e intende domarne uno. Nella cantina Quentyn offre il doppio di quanto paga Yunkai, ma il Principe Straccione resta impassibile, finché Quentyn non rivela il suo piano di rubare un drago. Il Principe Straccione indica il suo prezzo: Pentos.',
        en: 'One of Quentyn’s companions has paid three men of the Windblown to ask the [[tattered-prince|Tattered Prince]] for a meeting, and urges Quentyn to heed [[barristan-selmy|Ser Barristan]] and go home. Quentyn fears returning to Dorne empty-handed; he tells his friends they may go without him, and they stay. The meeting is set behind a door marked with a purple lotus. On the way there, Quentyn reminds them that they came for the queen’s dragons: he has Targaryen blood, and means to tame one. In the cellar Quentyn offers twice what Yunkai pays, but the Tattered Prince is unmoved, until Quentyn reveals his plan to steal a dragon. The Tattered Prince names his price: Pentos.',
      },
    ),
    inBooks(
      [52, 340],
      { it: 'Il domatore di draghi', en: 'The dragontamer' },
      {
        it: 'Con l’aiuto di alcuni uomini della Compagnia del Vento, Quentyn e i suoi compagni raggiungono la fossa dove sono tenuti [[rhaegal|Rhaegal]] e [[viserion|Viserion]]. Combattono contro le quattro guardie alla porta e le uccidono, e Quentyn per poco non viene trafitto da una lancia. Dentro, Rhaegal ha spezzato le catene, e Viserion si è fatto una tana nel soffitto della fossa. Quentyn cerca di dominare i draghi come ha visto fare a [[daenerys-targaryen|Daenerys]] con [[drogon|Drogon]], ma quando colpisce Viserion con una frusta, Rhaegal sputa il fuoco addosso a Quentyn e lo incendia.',
        en: 'With the help of men of the Windblown, Quentyn and his companions make their way to the pit where [[rhaegal|Rhaegal]] and [[viserion|Viserion]] are kept. They fight the four guards at the door and kill them, and Quentyn is nearly speared. Inside, Rhaegal has broken his chains, and Viserion has made himself a lair in the ceiling of the pit. Quentyn tries to master the dragons as he saw [[daenerys-targaryen|Daenerys]] master [[drogon|Drogon]], but when he strikes Viserion with a whip, Rhaegal breathes fire on Quentyn and sets him alight.',
      },
    ),
    inBooks(
      [58, 342],
      { it: 'Ossa per Dorne', en: 'Bones for Dorne' },
      {
        it: 'Tre giorni dopo essere stato ustionato da [[rhaegal|Rhaegal]], Quentyn muore nel letto della regina, dove [[barristan-selmy|ser Barristan]] lo ha fatto adagiare; solo [[missandei|Missandei]] ha aiutato a curarlo. Barristan intende rimandarlo a Dorne. Quasi tutto il consiglio che ora governa Meereen disprezza ciò che Quentyn ha fatto, e molti vogliono che i suoi compagni, chiusi in una cella, siano messi a morte per aver scatenato i draghi sulla città. Barristan offre invece ai due una nave per tornare a casa e le ossa di Quentyn per suo padre, se porteranno un’offerta al [[tattered-prince|Principe Straccione]].',
        en: 'Three days after [[rhaegal|Rhaegal]] burned him, Quentyn dies in the queen’s bed, where [[barristan-selmy|Ser Barristan]] had him laid; only [[missandei|Missandei]] helped to tend him. Barristan means to send him back to Dorne. Most of the council that now rules Meereen scorns what Quentyn did, and many want his companions, held in a cell, put to death for loosing the dragons on the city. Instead Barristan offers the two a ship home and Quentyn’s bones for his father, if they carry an offer to the [[tattered-prince|Tattered Prince]].',
      },
    ),
  ],
  'tattered-prince': [
    inBooks(
      [54, 297],
      { it: 'Il piede in due staffe', en: 'Playing both sides' },
      {
        it: 'Il Principe Straccione, un nobile di Pentos, guida la Compagnia del Vento, duemila mercenari pagati da Yunkai per combattere Astapor. Durante la marcia verso Meereen, Yunkai gli ordina di scacciare lontano da Yunkai i superstiti di Astapor. Intanto lui decide di tenere il piede in due staffe. Sceglie un gruppo di uomini di Westeros, tra cui [[quentyn-martell|Quentyn]] e i suoi due compagni, senza sapere chi siano, e li manda a Meereen, guidati da uno dei suoi, perché offrano di passare ai mercenari di [[daenerys-targaryen|Daenerys]] con ragioni credibili per il loro tradimento.',
        en: 'The Tattered Prince, a nobleman of Pentos, leads the Windblown, two thousand sellswords paid by Yunkai to fight Astapor. On the march toward Meereen, Yunkai orders him to drive the survivors of Astapor away from Yunkai. Meanwhile he decides to play both sides. He picks a band of Westerosi men, [[quentyn-martell|Quentyn]] and his two companions among them, unaware of who they are, and sends them to Meereen, led by one of his own, to offer to defect to [[daenerys-targaryen|Daenerys]]’s sellswords with believable reasons for turning their cloaks.',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'Ostaggio al banchetto', en: 'A hostage at the feast' },
      {
        it: 'Il Principe Straccione partecipa al banchetto della pace di [[hizdahr-zo-loraq|Hizdahr]] a Meereen come uno dei quattro capitani mercenari al servizio di Yunkai, che restano in città come ostaggi mentre sette ostaggi della regina sono trattenuti nel campo di Yunkai. [[daenerys-targaryen|Daenerys]] spera di portare la Compagnia del Vento via da Yunkai. Tramite [[barristan-selmy|ser Barristan]] libera una donna della Compagnia del Vento, una del gruppo che ha disertato per Meereen, e la rimanda al Principe Straccione in segno di stima, sapendo che lui capirà il messaggio.',
        en: 'The Tattered Prince comes to [[hizdahr-zo-loraq|Hizdahr]]’s peace feast in Meereen as one of the four sellsword captains in Yunkai’s service, who stay in the city as hostages while seven hostages of the queen’s are held in the Yunkish camp. [[daenerys-targaryen|Daenerys]] hopes to win the Windblown away from Yunkai. Through [[barristan-selmy|Ser Barristan]] she frees a woman of the Windblown, one of the band that defected to Meereen, and sends her back to the Tattered Prince as a token of her regard, knowing that he will understand the message.',
      },
    ),
    inBooks(
      [59, 332],
      { it: 'Il prezzo è Pentos', en: 'The price is Pentos' },
      {
        it: 'Il Principe Straccione accetta di incontrare [[quentyn-martell|Quentyn]] nella cantina di una casa segnata da un loto viola. Arriva con la cotta di maglia, con un accompagnatore in più del previsto, ed è ancora risentito: il tradimento dei dorniani gli è costato alcuni dei suoi uomini migliori, ora prigionieri a Meereen. Racconta a Quentyn di aver visto morire un signore di Yunkai nella grande fossa. Quentyn gli offre il doppio di quanto paga Yunkai, e il Principe Straccione resta impassibile. Poi Quentyn rivela di voler rubare uno dei due draghi della regina, e il Principe Straccione indica il prezzo del suo aiuto: Pentos.',
        en: 'The Tattered Prince agrees to meet [[quentyn-martell|Quentyn]] in the cellar of a house marked with a purple lotus. He comes in mail, with one more companion than agreed, and is still resentful: the Dornishmen’s betrayal cost him several of his best men, now imprisoned in Meereen. He tells Quentyn that he saw a Yunkish lord die at the great pit. Quentyn offers him twice what Yunkai pays, and the Tattered Prince is unmoved. Then Quentyn reveals that he means to steal one of the queen’s two dragons, and the Tattered Prince names the price of his help: Pentos.',
      },
    ),
  ],
  'skahaz-mo-kandaq': [
    inBooks(
      [58, 302],
      { it: 'Undici piramidi', en: 'Eleven pyramids' },
      {
        it: 'Per ordine della regina, Skahaz mo Kandaq ha fatto seguire [[hizdahr-zo-loraq|Hizdahr]]. Riferisce a [[daenerys-targaryen|Daenerys]] che Hizdahr ha visitato undici piramidi e che da ventisei giorni nessuno ha tentato un omicidio, quindi Hizdahr deve essere uno dei Figli dell’Arpia, altrimenti gli altri non gli obbedirebbero. Skahaz chiede di interrogare Hizdahr; Daenerys rifiuta. Le consiglia anche di prendere in ostaggio i parenti dei capitani della flotta che blocca il porto, che vivono a Meereen, e lei rifiuta anche questo.',
        en: 'At the queen’s order Skahaz mo Kandaq has had [[hizdahr-zo-loraq|Hizdahr]] followed. He reports to [[daenerys-targaryen|Daenerys]] that Hizdahr has visited eleven pyramids and that no killing has been tried for twenty-six days, so Hizdahr must be one of the Sons of the Harpy, or the others would not obey him. Skahaz asks to question Hizdahr; Daenerys refuses. He also advises her to take as hostages the kin of the blockading captains who live in Meereen, and she refuses that too.',
      },
    ),
    inBooks(
      [58, 327, 'a-meeting-in-the-stables'],
      { it: 'Veleno nelle locuste', en: 'Poison in the locusts' },
      {
        it: 'Skahaz, che non comanda più la guardia cittadina, fa sapere tramite [[missandei|Missandei]] che desidera incontrare in segreto [[barristan-selmy|ser Barristan]]. Nelle stalle, al tramonto, dice a Barristan che i Figli dell’Arpia hanno avvelenato le locuste mangiate da [[strong-belwas|Belwas il Forte]] per uccidere la regina; che Volantis ha mandato la sua flotta; e che [[hizdahr-zo-loraq|Hizdahr]] intende aprirle le porte. Skahaz chiede a Barristan di convincere [[grey-worm|Verme Grigio]]. Barristan accetta di agire contro Hizdahr, se la sua colpa potrà essere provata.',
        en: 'Skahaz, no longer in command of the city watch, sends word through [[missandei|Missandei]] that he wishes to meet [[barristan-selmy|Ser Barristan]] in secret. At the stables at sunset he tells Barristan that the Sons of the Harpy poisoned the locusts [[strong-belwas|Strong Belwas]] ate, meaning to kill the queen; that Volantis has sent its fleet; and that [[hizdahr-zo-loraq|Hizdahr]] means to open the gates to it. Skahaz asks Barristan to win over [[grey-worm|Grey Worm]]. Barristan agrees to act against Hizdahr, if his guilt can be proven.',
      },
    ),
    inBooks(
      [60, 339],
      { it: 'Che il capitano muoia', en: 'Let the captain die' },
      {
        it: 'Skahaz e [[barristan-selmy|ser Barristan]] mettono a punto il piano per catturare [[hizdahr-zo-loraq|Hizdahr]] e governare con un consiglio fino al ritorno della regina. Skahaz dice di essere stato nella sala del trono quando quelli di Yunkai hanno mostrato la testa dell’ammiraglio, che i suoi uomini li avrebbero abbattuti a un solo cenno, e che l’orrore di Hizdahr era una finzione, per avere un pretesto per uccidere i draghi. Vuole lasciare gli ostaggi al loro destino, [[daario-naharis|Daario]] più di tutti, e ripagare ogni torto fatto a loro sui bambini che Meereen tiene in ostaggio, ma Barristan rifiuta. Skahaz promette che tutto sarà pronto per il calar della notte.',
        en: 'Skahaz and [[barristan-selmy|Ser Barristan]] settle their plan to seize [[hizdahr-zo-loraq|Hizdahr]] and rule through a council until the queen returns. Skahaz says that he was in the throne room when the Yunkai’i showed the admiral’s head, that his men would have cut them down at a word, and that Hizdahr’s horror was a sham, meant to give him a pretext to kill the dragons. He wants to leave the hostages to their fate, [[daario-naharis|Daario]] most of all, and to repay any harm done to them on the children Meereen holds as hostages, but Barristan refuses. Skahaz promises that all will be ready by nightfall.',
      },
    ),
    inBooks(
      [58, 342],
      { it: 'Cadaveri oltre le mura', en: 'Bodies over the walls' },
      {
        it: 'All’alba Skahaz dice a [[barristan-selmy|ser Barristan]] che la somma sacerdotessa mandata a trattare con Yunkai non è tornata, che una folla davanti alla piramide chiede la liberazione di [[hizdahr-zo-loraq|Hizdahr]], e che nella notte i Figli dell’Arpia hanno ucciso ventinove persone. Insiste di nuovo con Barristan perché uccida gli ostaggi, e di nuovo Barristan rifiuta. Dopo il consiglio, mentre la somma sacerdotessa torna con il rifiuto di Yunkai, Skahaz arriva di corsa: i sei trabucchi hanno cominciato a scagliare cadaveri in città.',
        en: 'At dawn Skahaz tells [[barristan-selmy|Ser Barristan]] that the high priestess sent to treat with Yunkai has not returned, that a crowd outside the pyramid demands [[hizdahr-zo-loraq|Hizdahr]]’s release, and that the Sons of the Harpy killed twenty-nine people in the night. He urges Barristan again to kill the hostages, and again Barristan refuses. After the council, as the high priestess comes back with Yunkai’s refusal, Skahaz runs in: the six trebuchets have begun to hurl corpses into the city.',
      },
    ),
  ],
  // Tyrion’s road and the Golden Company (#1978).
  'griff': [
    inBooks(
      [52, 280],
      { it: 'Una lettera da Pentos', en: 'A letter from Pentos' },
      {
        it: 'Griff, un mercenario, attende con il figlio, su una barca a Ghoyan Drohe, l’arrivo di [[haldon|Haldon]] e [[duck|Duck]], che portano le provviste di [[illyrio-mopatis|Illyrio]] e un nano, [[tyrion-lannister|Tyrion]]. Griff legge la lettera di Illyrio, in cui si racconta come Tyrion abbia ucciso il proprio padre, e diffida del nano. Quando Tyrion promette di servire [[daenerys-targaryen|Daenerys]], ma chiede che cosa succederebbe se i draghi della regina si rivelassero una storia da marinai, Griff intima a Tyrion di tenere a freno la lingua, se non vuole perderla. Tyrion dubita che Griff sia un mercenario qualunque: Griff sa leggere, e ha nominato cavaliere Duck di persona.',
        en: 'Griff, a sellsword, waits with his son on a poleboat at Ghoyan Drohe for [[haldon|Haldon]] and [[duck|Duck]], who bring supplies from [[illyrio-mopatis|Illyrio]] and a dwarf, [[tyrion-lannister|Tyrion]]. Griff reads Illyrio’s letter, which tells how Tyrion killed his own father, and distrusts the dwarf. When Tyrion promises to serve [[daenerys-targaryen|Daenerys]] but asks what if the talk of her dragons proves a sailor’s tale, Griff warns Tyrion to mind his tongue if Tyrion wants to keep it. Tyrion doubts that Griff is a common sellsword: Griff can read, and knighted Duck himself.',
      },
    ),
    inBooks(
      [52, 286, 'no-wine-for-the-dwarf'],
      { it: 'Niente vino per il nano', en: 'No wine for the dwarf' },
      {
        it: 'Mentre la barca di Griff scende lungo il Rhoyne, Griff proibisce il vino al nano [[tyrion-lannister|Tyrion]] e gli ordina di mettere per iscritto tutto ciò che sa dei draghi, anche se Tyrion fa il buffone per l’equipaggio vestito da giullare. Mentre [[duck|Duck]] addestra con la spada il figlio di Griff, Griff butta Duck nel fiume con una spallata. Quando Tyrion ride, Griff getta in acqua anche Tyrion.',
        en: 'As Griff’s boat goes down the Rhoyne, Griff forbids the dwarf [[tyrion-lannister|Tyrion]] wine and sets him to write down all he knows of dragons, though Tyrion plays the fool for the crew in motley. While [[duck|Duck]] trains Griff’s son with swords, Griff shoulders Duck into the river. When Tyrion laughs, Griff throws Tyrion overboard as well.',
      },
    ),
    inBooks(
      [53, 290, 'fog-on-the-river'],
      { it: 'Uomini di pietra nella nebbia', en: 'Stone men in the fog' },
      {
        it: 'In una fitta nebbia sul fiume, oltre le rovine di Chroyane, Griff teme un attacco e ordina al figlio di scendere sottocoperta con la septa. Allora [[tyrion-lannister|Tyrion]] rivela che secondo lui il ragazzo è il principe Aegon, figlio di Rhaegar, e Griff è Jon Connington, un tempo Primo Cavaliere del Re Folle; Tyrion rivela anche di essere un Lannister. Non c’è tempo per parlarne: degli uomini di pietra saltano sulla barca, e uno di loro trascina Tyrion nel fiume.',
        en: 'In a heavy fog on the river, past the ruins of Chroyane, Griff fears an attack and orders his son below deck with the septa. [[tyrion-lannister|Tyrion]] then reveals that he takes the boy for Prince Aegon, Rhaegar’s son, and Griff for Jon Connington, once Hand to the Mad King; Tyrion also says that he is a Lannister. There is no time to talk it through: stone men leap onto the boat, and one of them drags Tyrion into the river.',
      },
    ),
    inBooks(
      [54, 294],
      { it: 'In attesa a Selhorys', en: 'Waiting at Selhorys' },
      {
        it: 'Jon Connington, che si fa chiamare Griff, ha ripescato [[tyrion-lannister|Tyrion]] dal fiume dopo l’attacco degli uomini di pietra, e [[haldon|Haldon]] e [[lemore|Lemore]] hanno curato il nano contro il morbo grigio. A Selhorys, che teme l’arrivo di un’orda dothraki, Jon tiene a bordo il ragazzo che chiama figlio e manda Haldon in città a cercare notizie. Haldon porta con sé Tyrion, e lì uno sconosciuto cattura Tyrion.',
        en: 'Jon Connington, who goes by Griff, has pulled [[tyrion-lannister|Tyrion]] out of the river after the stone men’s attack, and [[haldon|Haldon]] and [[lemore|Lemore]] have treated the dwarf against greyscale. At Selhorys, which fears a Dothraki host, Jon keeps the boy he calls his son on board and sends Haldon into the town for news. Haldon takes Tyrion along, and there a stranger seizes Tyrion.',
      },
    ),
    inBooks(
      [54, 296, 'the-golden-companys-camp'],
      {
        it: 'Il campo della Compagnia Dorata',
        en: 'The Golden Company’s camp',
      },
      {
        it: 'Dopo la scomparsa di [[tyrion-lannister|Tyrion]], Jon Connington, che sul fiume si faceva chiamare Griff, porta [[young-griff|Griff il Giovane]] e [[haldon|Haldon]] al campo della Compagnia Dorata vicino a Volon Therys. Contro il parere di [[lemore|Lemore]], Jon presenta Griff il Giovane agli ufficiali come il principe Aegon, figlio di Rhaegar. Gli ufficiali sono sgomenti perché [[daenerys-targaryen|Daenerys]] è rimasta a Meereen, e il loro comandante parla di altre offerte. Allora Griff il Giovane propone di salpare subito per Westeros, come gli aveva consigliato Tyrion; tutti gli ufficiali tranne il comandante accolgono il piano. Da solo nei suoi alloggi, Jon è soddisfatto del principe. Jon spera di vivere abbastanza da vedere Griff il Giovane sul Trono di Spade, ma il morbo grigio si sta diffondendo nella mano di Jon.',
        en: 'After [[tyrion-lannister|Tyrion]] vanishes, Jon Connington, who went by Griff on the river, brings [[young-griff|Young Griff]] and [[haldon|Haldon]] to the Golden Company’s camp near Volon Therys. Against [[lemore|Lemore]]’s wishes, Jon presents Young Griff to the officers as Prince Aegon, Rhaegar’s son. The officers are dismayed that [[daenerys-targaryen|Daenerys]] has stayed in Meereen, and their commander speaks of other offers. Young Griff then proposes to sail for Westeros at once, as Tyrion had advised; every officer but the commander welcomes the plan. Alone in his quarters, Jon is pleased with the prince. Jon hopes to live to see Young Griff on the Iron Throne, but greyscale is spreading in Jon’s hand.',
      },
    ),
    inBooks(
      [59, 333, 'back-at-griffins-roost'],
      { it: 'Di nuovo al Posatoio del Grifone', en: 'Back at Griffin’s Roost' },
      {
        it: 'Jon Connington e la Compagnia Dorata sono sbarcati nelle Terre della Tempesta e hanno preso di sorpresa il Posatoio del Grifone, perdendo solo quattro uomini. Lasciati gli ufficiali, Jon percorre i camminamenti e ricorda la propria sconfitta a Tempio di Pietra, che costò cara a Rhaegar; giura che non deluderà [[young-griff|il principe]] come allora. Quasi tutto il castello giura fedeltà a Jon. [[haldon|Haldon]], che ora svolge il lavoro del maestro ucciso, esorta Jon a conquistarsi i lord offrendo in matrimonio la mano dello stesso Jon e quella del principe, ma Jon rifiuta. In privato Jon cura il morbo grigio con il vino. Quattro giorni dopo arriva il principe, con [[duck|Duck]] come primo cavaliere della propria Guardia reale, una scelta che Jon aveva osteggiato. Jon intende prendere Capo Tempesta entro dieci giorni, e il principe dice che guiderà l’attacco di persona.',
        en: 'Jon Connington has come ashore in the stormlands with the Golden Company and taken Griffin’s Roost by surprise, losing only four men. Leaving the officers, Jon walks the battlements and remembers his failure at Stoney Sept, which cost Rhaegar dearly; he vows not to fail [[young-griff|the prince]] in turn. Most of the castle’s people swear loyalty to Jon. [[haldon|Haldon]], who now does the dead maester’s work, urges Jon to win lords by offering Jon’s own hand and the prince’s in marriage, but Jon refuses. In private, Jon treats his greyscale with wine. Four days later the prince arrives with [[duck|Duck]], the first knight of his Kingsguard, a choice Jon opposed. Jon plans to take Storm’s End in ten days, and the prince says he will lead the attack himself.',
      },
    ),
  ],
  'young-griff': [
    inBooks(
      [54, 296, 'the-golden-companys-camp'],
      { it: 'Salpare subito a ovest', en: 'Sail west at once' },
      {
        it: 'Griff il Giovane arriva al campo della Compagnia Dorata vicino a Volon Therys con [[griff|Jon Connington]], che lo ha cresciuto come un figlio, e con [[haldon|Haldon]]. Lì Jon presenta Griff il Giovane agli ufficiali come il principe Aegon, figlio di Rhaegar. Gli ufficiali sono turbati perché [[daenerys-targaryen|Daenerys]] è rimasta a Meereen. Griff il Giovane propone invece di salpare subito per Westeros e di cercare appoggio a Dorne, confidando che Daenerys si unirà alla guerra una volta cominciata. Il piano, che per primo gli aveva suggerito [[tyrion-lannister|Tyrion]], conquista tutti gli ufficiali tranne il comandante della compagnia. Poi Griff il Giovane viene accompagnato a visitare il campo.',
        en: 'Young Griff comes to the Golden Company’s camp near Volon Therys with [[griff|Jon Connington]], who raised the boy as his son, and with [[haldon|Haldon]]. There Jon presents Young Griff to the officers as Prince Aegon, Rhaegar’s son. The officers are troubled that [[daenerys-targaryen|Daenerys]] has stayed in Meereen. Young Griff proposes instead to sail for Westeros at once and seek support in Dorne, trusting that Daenerys will come to join the war once it has begun. The plan, first urged on Young Griff by [[tyrion-lannister|Tyrion]], wins over every officer but the company’s commander. Then Young Griff is taken on a tour of the camp.',
      },
    ),
    inBooks(
      [59, 333, 'back-at-griffins-roost'],
      { it: 'La Guardia reale del principe', en: 'The prince’s Kingsguard' },
      {
        it: 'Quattro giorni dopo la presa del Posatoio del Grifone, Griff il Giovane, presentato come il principe Aegon, vi arriva con [[duck|Duck]], che il principe ha nominato primo cavaliere della propria Guardia reale. [[griff|Jon Connington]] avrebbe voluto lasciare posti per cavalieri famosi e per i figli cadetti dei grandi lord, ma al principe interessano solo uomini pronti a morire per lui. Jon intende prendere Capo Tempesta entro dieci giorni. Il principe è d’accordo, con un cambiamento: guiderà l’attacco di persona.',
        en: 'Four days after the taking of Griffin’s Roost, Young Griff, presented as Prince Aegon, arrives there with [[duck|Duck]], whom the prince has named the first knight of his Kingsguard. [[griff|Jon Connington]] had argued for keeping places for famous knights and the younger sons of great lords, but the prince wants only men who will die for him. Jon plans to take Storm’s End within ten days. The prince agrees, with one change: he will lead the attack himself.',
      },
    ),
  ],
  'haldon': [
    inBooks(
      [52, 280, 'fetching-the-dwarf'],
      { it: 'A prendere il nano', en: 'Fetching the dwarf' },
      {
        it: 'All’alba Haldon, un mezzo maestro, e [[duck|Duck]] raggiungono lungo la strada la lettiga di [[illyrio-mopatis|Illyrio]]. Prendono in consegna le provviste di Illyrio e un nano, [[tyrion-lannister|Tyrion]], che Illyrio chiama Yollo, e cavalcano con il nano fino al fiume. Lungo la strada Haldon e Tyrion mettono alla prova l’uno la cultura libresca dell’altro, e Tyrion capisce che con Haldon deve stare attento. A Ghoyan Drohe raggiungono la barca dove li aspetta il loro capo, [[griff|Griff]].',
        en: 'At dawn Haldon, a halfmaester, and [[duck|Duck]] meet the litter of [[illyrio-mopatis|Illyrio]] on the road. They take on Illyrio’s supplies and a dwarf, [[tyrion-lannister|Tyrion]], whom Illyrio calls Yollo, and ride with the dwarf to the river. On the way Haldon and Tyrion test each other’s learning from books, and Tyrion sees that he must be careful around Haldon. At Ghoyan Drohe they reach the boat where their leader, [[griff|Griff]], waits.',
      },
    ),
    inBooks(
      [52, 286],
      { it: 'Una scommessa di segreti', en: 'A wager of secrets' },
      {
        it: 'Sulla barca che scende lungo il Rhoyne, Haldon insegna geometria, lingue e storia al figlio di [[griff|Griff]], e il nano [[tyrion-lannister|Tyrion]] si unisce alla lezione. Poi Haldon e Tyrion giocano a cyvasse. Tyrion non ha mai battuto Haldon e, non avendo denaro, propone di giocarsi delle informazioni. Haldon, sicuro di vincere, accetta la scommessa, e Haldon perde.',
        en: 'On the boat going down the Rhoyne, Haldon teaches [[griff|Griff]]’s son geometry, languages and history, and the dwarf [[tyrion-lannister|Tyrion]] joins the lesson. Afterwards Haldon and Tyrion play cyvasse. Tyrion has never beaten Haldon, and having no coin he proposes to play for information. Haldon, sure of winning, takes the bet, and Haldon loses.',
      },
    ),
    inBooks(
      [54, 294],
      { it: 'Notizie da Selhorys', en: 'News from Selhorys' },
      {
        it: 'Dopo l’attacco degli uomini di pietra, Haldon punge le dita delle mani e dei piedi del nano [[tyrion-lannister|Tyrion]] per scoprire se ha il morbo grigio, e lava Tyrion con l’aceto, aiutato da [[lemore|Lemore]]. A Selhorys [[griff|Griff]] manda Haldon in città a cercare notizie, e Haldon porta con sé Tyrion. In città hanno la conferma che [[daenerys-targaryen|Daenerys]] è ancora a Meereen; poi, in una locanda, corrompono un funzionario della dogana e scoprono che Yunkai cerca di schierare Volantis contro la regina, e che i sacerdoti rossi predicano a favore di Daenerys. Poi Haldon lascia andare Tyrion in un bordello, dove uno sconosciuto cattura Tyrion.',
        en: 'After the stone men’s attack, Haldon pricks the toes and fingers of the dwarf [[tyrion-lannister|Tyrion]] to test for greyscale, and washes Tyrion with vinegar, helped by [[lemore|Lemore]]. At Selhorys, [[griff|Griff]] sends Haldon into the town for news, and Haldon takes Tyrion along. In the town they confirm that [[daenerys-targaryen|Daenerys]] is still in Meereen; then, at an inn, they bribe a customs officer and learn that Yunkai is courting Volantis against her, and that the red priests preach for her. Then Haldon lets Tyrion go off to a brothel, where a stranger seizes Tyrion.',
      },
    ),
    inBooks(
      [59, 333],
      { it: 'Le lettere del castello', en: 'The castle’s letters' },
      {
        it: 'Al Posatoio del Grifone, preso dalla Compagnia Dorata, Haldon svolge il lavoro del maestro ucciso e legge le lettere del castello per [[griff|Jon Connington]], cercando di capire dove sia sbarcato il resto della compagnia dispersa. Haldon esorta Jon a conquistare i lord esitanti offrendo matrimoni, con la mano dello stesso Jon e quella del [[young-griff|principe]], ma Jon rifiuta.',
        en: 'At Griffin’s Roost, taken by the Golden Company, Haldon does the work of the castle’s dead maester and reads its letters for [[griff|Jon Connington]], trying to learn where the rest of the scattered company has landed. Haldon urges Jon to win over wavering lords by offering marriages, with Jon’s own hand and that of [[young-griff|the prince]], but Jon refuses.',
      },
    ),
  ],
  'duck': [
    inBooks(
      [52, 280, 'fetching-the-dwarf'],
      { it: 'Storie di pirati di fiume', en: 'Tales of river pirates' },
      {
        it: 'Duck, un cavaliere robusto, cavalca con [[haldon|Haldon]] incontro alla lettiga di [[illyrio-mopatis|Illyrio]] per prendere un nano, [[tyrion-lannister|Tyrion]], e portarlo al loro capo, [[griff|Griff]]. Sulla strada per il fiume Duck stuzzica Tyrion con storie di pirati di fiume, e racconta di come Griff lo abbia preso con sé e nominato cavaliere, e di come Duck abbia avuto il suo nome. A Ghoyan Drohe raggiungono la barca di Griff.',
        en: 'Duck, a brawny knight, rides with [[haldon|Haldon]] to meet the litter of [[illyrio-mopatis|Illyrio]] and fetch a dwarf, [[tyrion-lannister|Tyrion]], for their leader, [[griff|Griff]]. On the road to the river Duck teases Tyrion with tales of river pirates, and tells how Griff took Duck on and knighted him, and how Duck came by his name. At Ghoyan Drohe they reach Griff’s boat.',
      },
    ),
    inBooks(
      [52, 286, 'no-wine-for-the-dwarf'],
      { it: 'Allenamento con la spada', en: 'Sword practice' },
      {
        it: 'Duck scende lungo il Rhoyne sulla barca di [[griff|Griff]] con il resto del gruppo e un nano, [[tyrion-lannister|Tyrion]]. Dopo la colazione, Duck addestra con la spada il figlio di Griff. Durante l’allenamento Griff butta Duck nel fiume con una spallata, e quando Tyrion ride, Griff getta in acqua anche Tyrion.',
        en: 'Duck travels down the Rhoyne on [[griff|Griff]]’s boat with the rest of the party and a dwarf, [[tyrion-lannister|Tyrion]]. After the party breaks its fast, Duck trains Griff’s son with swords. During the practice Griff shoulders Duck into the river, and when Tyrion laughs, Griff throws Tyrion overboard as well.',
      },
    ),
    inBooks(
      [59, 333, 'back-at-griffins-roost'],
      { it: 'Primo della Guardia reale', en: 'First of the Kingsguard' },
      {
        it: 'Duck è sbarcato nelle Terre della Tempesta con la Compagnia Dorata. [[young-griff|Griff il Giovane]], presentato come il principe Aegon, ha nominato Duck primo cavaliere della Guardia reale del principe, e quattro giorni dopo la presa del Posatoio del Grifone Duck vi arriva con il principe. [[griff|Jon Connington]], che ha nominato cavaliere Duck, ritiene Duck solido e leale, ma avrebbe voluto cavalieri di maggior fama; il principe vuole cavalieri pronti a morire per lui.',
        en: 'Duck has landed in the stormlands with the Golden Company. [[young-griff|Young Griff]], presented as Prince Aegon, has named Duck the first knight of the prince’s Kingsguard, and four days after the taking of Griffin’s Roost Duck arrives there with the prince. [[griff|Jon Connington]], who knighted Duck, thinks Duck solid and true, but argued for knights of greater renown; the prince wants knights who will die for him.',
      },
    ),
  ],
  'lemore': [
    inBooks(
      [54, 294],
      { it: 'La figlia di un mercante', en: 'A merchant’s daughter' },
      {
        it: 'Lemore, la septa del gruppo di [[griff|Griff]], fa uscire l’acqua dai polmoni del nano [[tyrion-lannister|Tyrion]] dopo che è stato ripescato dal fiume, e aiuta [[haldon|Haldon]] a lavare il nano con l’aceto contro il morbo grigio. A Selhorys, dove si venera il dio rosso e una tunica da septa farebbe pensare a Westeros, Lemore si toglie la tunica bianca e si veste da figlia di un mercante. Tyrion ha capito chi siano Griff e il ragazzo, ma non riesce a capire chi sia Lemore.',
        en: 'Lemore, the septa of [[griff|Griff]]’s party, forces the water from the lungs of the dwarf [[tyrion-lannister|Tyrion]] after he is pulled from the river, and helps [[haldon|Haldon]] wash the dwarf with vinegar against greyscale. At Selhorys, where the people worship the red god and a septa’s robes would make them think of Westeros, Lemore puts off her white robes and dresses as a merchant’s daughter. Tyrion has worked out who Griff and the boy are, but cannot work out who Lemore is.',
      },
    ),
    inBooks(
      [54, 296],
      { it: 'Contro il suo parere', en: 'Against her wishes' },
      {
        it: 'Lemore è contraria al piano di [[griff|Jon Connington]] di mostrare [[young-griff|Griff il Giovane]] alla Compagnia Dorata come il principe Aegon. Jon, che sul fiume si faceva chiamare Griff, la chiama Lady. Jon si è affezionato a Lemore, ma non ha bisogno dell’approvazione di lei, e al campo vicino a Volon Therys presenta comunque Griff il Giovane agli ufficiali.',
        en: 'Lemore is against [[griff|Jon Connington]]’s plan to show [[young-griff|Young Griff]] to the Golden Company as Prince Aegon. Jon, who went by Griff on the river, calls her Lady. Jon is fond of Lemore, but needs no approval from her, and at the camp near Volon Therys presents Young Griff to the officers all the same.',
      },
    ),
  ],
  'widow-of-the-waterfront': [
    inBooks(
      [55, 299],
      { it: 'Doni per la vedova', en: 'Gifts for the widow' },
      {
        it: 'La vedova del porto, un tempo schiava e ora potente vedova di un triarca di Volantis, riceve ser [[jorah-mormont|Jorah Mormont]] e il nano in catene di Jorah, [[tyrion-lannister|Tyrion]]. Jorah le regala dei guanti da poco e le chiede un passaggio rapido per raggiungere [[daenerys-targaryen|Daenerys]]. La vedova racconta ai due uomini che la Compagnia Dorata sta salpando verso ovest. Diffida delle intenzioni di Jorah, ma comincia a cedere quando Tyrion parla con sincerità. Dopo che una nana ha aggredito Tyrion, la vedova fa portare la ragazza nelle proprie stanze e le fa dare vino e abiti nuovi. Poiché Volantis non è un posto per i nani, manda i due uomini su una cocca diretta a Qarth, anche se il sommo sacerdote del tempio rosso ha previsto che non arriverà. Il messaggio della vedova per Daenerys: gli schiavi di Volantis aspettano.',
        en: 'The widow of the waterfront, once a slave, now the powerful widow of one of Volantis’s triarchs, receives Ser [[jorah-mormont|Jorah Mormont]] and Jorah’s chained dwarf, [[tyrion-lannister|Tyrion]]. Jorah gives her a pair of cheap gloves and asks for swift passage to [[daenerys-targaryen|Daenerys]]. The widow tells the two men that the Golden Company is sailing west. She distrusts Jorah’s motives, but begins to relent when Tyrion speaks honestly. After a dwarf girl attacks Tyrion, the widow has the girl taken up to her rooms, with wine and fresh clothes. Judging Volantis no place for dwarfs, she sends the two men to a cog bound for Qarth, though the high priest of the red temple has foreseen that it will not arrive. The widow’s message for Daenerys: the slaves of Volantis are waiting.',
      },
    ),
  ],
  'moqorro': [
    inBooks(
      [55, 305, 'dragons-in-the-flames'],
      { it: 'Le preghiere della sera', en: 'The evening prayers' },
      {
        it: 'Moqorro, un sacerdote rosso che il tempio di Volantis ha mandato a [[daenerys-targaryen|Daenerys]], viaggia sulla Selaesori Qhoran con cinque soldati del tempio. Sul ponte guida le preghiere della sera. Quando il nano [[tyrion-lannister|Tyrion]] chiede a Moqorro che cosa veda nelle fiamme, Moqorro risponde draghi, con Tyrion in mezzo a loro. Vicino alla costa di Valyria, Moqorro dice a Tyrion che altri cercano Daenerys, e che ne vede le ombre, soprattutto quella di una cosa alta e contorta con un solo occhio nero e dieci braccia, che naviga su un mare di sangue.',
        en: 'Moqorro, a red priest whom the temple of Volantis has sent to [[daenerys-targaryen|Daenerys]], sails on the Selaesori Qhoran with five soldiers of the temple. He leads the evening prayers on deck. When the dwarf [[tyrion-lannister|Tyrion]] asks what Moqorro sees in the flames, Moqorro answers dragons, with Tyrion in their midst. Near the coast of Valyria, Moqorro tells Tyrion that others are seeking Daenerys, and that he sees their shadows, above all a tall, twisted thing with one black eye and ten arms, on a sea of blood.',
      },
    ),
    inBooks(
      [56, 312],
      { it: 'La tempesta prevista', en: 'The storm foreseen' },
      {
        it: 'Moqorro viaggia sulla Selaesori Qhoran, ferma in bonaccia, con il nano [[tyrion-lannister|Tyrion]] e il carceriere di Tyrion, [[jorah-mormont|Jorah]]. Quando la cocca finalmente riprende a muoversi, all’orizzonte si avvicina una tempesta, e Moqorro dichiara che è la tempesta delle sue visioni, il motivo per cui la cocca non arriverà mai a Qarth. La tempesta spezza l’albero maestro, e Moqorro è tra quelli che finiscono in mare.',
        en: 'Moqorro sails on the becalmed Selaesori Qhoran with the dwarf [[tyrion-lannister|Tyrion]] and Tyrion’s captor, [[jorah-mormont|Jorah]]. When the cog at last starts to move, a storm looms on the horizon, and Moqorro declares that it is the storm of his visions, the reason the cog will never reach Qarth. The storm breaks the mast, and Moqorro is among those swept overboard.',
      },
    ),
    inBooks(
      [57, 328, 'a-priest-from-the-sea'],
      { it: 'Fuoco per una mano infetta', en: 'Fire for a festering hand' },
      {
        it: 'Dieci giorni dopo la tempesta, la Grief, una delle navi della Flotta di Ferro, trova Moqorro aggrappato a un relitto e lo porta da [[victarion-greyjoy|Victarion Greyjoy]], vicino all’Isola dei Cedri. Gli uomini di ferro vogliono mettere a morte il sacerdote, ma Moqorro resta calmo. Moqorro dice a Victarion di sapere che Victarion cerca [[daenerys-targaryen|Daenerys]], e che senza l’aiuto del sacerdote Victarion morirà per la mano ferita. Con il fuoco Moqorro guarisce la mano infetta, e Victarion fa uccidere il maestro della flotta.',
        en: 'Ten days after the storm, the Grief, one of the Iron Fleet’s ships, finds Moqorro clinging to wreckage and brings him to [[victarion-greyjoy|Victarion Greyjoy]] near the Isle of Cedars. The ironborn want the priest put to death, but Moqorro stays calm. Moqorro tells Victarion that he knows Victarion is seeking [[daenerys-targaryen|Daenerys]], and that without the priest’s help Victarion will die of his wounded hand. With fire Moqorro heals the festering hand, and Victarion has the fleet’s maester killed.',
      },
    ),
    inBooks(
      [59, 335],
      { it: 'I glifi sul corno', en: 'The glyphs on the horn' },
      {
        it: 'Moqorro prosegue il viaggio con la Flotta di Ferro di [[victarion-greyjoy|Victarion]], i cui equipaggi temono il sacerdote. Guidata dalle profezie di Moqorro, la flotta cattura una nave dopo l’altra fino a contarne sessanta, e Victarion brucia sette schiave da letto in onore del Dio Abissale e del dio rosso; poi si leva un vento favorevole. Quella notte Moqorro legge i glifi valyriani sul corno di drago che [[euron-greyjoy|Euron]] ha dato a Victarion, e spiega a Victarion che nessun mortale può suonarlo e vivere, e che per piegare i draghi al proprio volere Victarion deve reclamare il corno con il sangue.',
        en: 'Moqorro sails on with the Iron Fleet of [[victarion-greyjoy|Victarion]], whose crews fear the priest. Guided by Moqorro’s prophecies, the fleet captures ship after ship until it numbers sixty, and Victarion burns seven bed slaves to the Drowned God and the red god; a favourable wind follows. That night Moqorro reads the Valyrian glyphs on the dragon horn [[euron-greyjoy|Euron]] gave Victarion, and tells Victarion that no mortal man can blow it and live, and that Victarion must claim it with blood to bind dragons to his will.',
      },
    ),
  ],
  'yezzan-zo-qaggaz': [
    inBooks(
      [57, 319, 'sold-outside-meereen'],
      { it: 'Un’asta contesa', en: 'A bidding war' },
      {
        it: 'Al mercato degli schiavi davanti a Meereen, Yezzan zo Qaggaz, un Saggio Padrone di Yunkai enormemente grasso, batte gli altri offerenti, tra cui un capitano mercenario, e si aggiudica il nano [[tyrion-lannister|Tyrion]] e una nana. Su insistenza di Tyrion, il sorvegliante di Yezzan compra anche [[jorah-mormont|Jorah]]. Nel padiglione di Yezzan i due nani conoscono gli altri schiavi preziosi del padrone e ricevono il collare. Quella sera Yezzan fa giostrare i due nani per i suoi ospiti, tra cui il comandante yunkai, e vince dell’oro scommettendo su Tyrion a cyvasse. Soddisfatto, Yezzan annuncia che i nani giostreranno di nuovo nella Fossa di Daznak.',
        en: 'At the slave market outside Meereen, Yezzan zo Qaggaz, an immensely fat Wise Master of Yunkai, outbids the others, a sellsword captain among them, for the dwarf [[tyrion-lannister|Tyrion]] and a dwarf girl. At Tyrion’s urging, Yezzan’s overseer buys [[jorah-mormont|Jorah]] too. In Yezzan’s pavilion the two dwarfs meet his other prized slaves and are fitted with collars. That evening Yezzan has the two dwarfs joust for his guests, the Yunkish commander among them, and wins gold betting on Tyrion at cyvasse. Pleased, Yezzan announces that the dwarfs will joust again in Daznak’s Pit.',
      },
    ),
    inBooks(
      [58, 329],
      { it: 'Acqua pulita', en: 'Clean water' },
      {
        it: 'Yezzan è malato di dissenteria nel suo campo davanti a Meereen, e un guaritore dice che l’unico rimedio è l’acqua pulita. Il sorvegliante di Yezzan è morto di dissenteria la notte prima. Uno dei soldati schiavi di Yezzan manda il nano [[tyrion-lannister|Tyrion]], una nana e [[jorah-mormont|Jorah]] a prendere acqua da un pozzo. Mentre Yezzan sta morendo, i tre non tornano: Tyrion guida gli altri due alle tende dei Secondi Figli.',
        en: 'Yezzan lies sick with the bloody flux in his camp outside Meereen, and a healer says that the only help for him is clean water. Yezzan’s overseer died of the flux the night before. One of Yezzan’s soldier slaves sends the dwarf [[tyrion-lannister|Tyrion]], a dwarf girl and [[jorah-mormont|Jorah]] to fetch water from a well. While Yezzan lies dying, the three do not come back: Tyrion takes the other two to the Second Sons’ camp.',
      },
    ),
  ],
  'ben-plumm': [
    inBooks(
      [58, 329, 'out-of-the-camp'],
      { it: 'Un nano tra le tende', en: 'A dwarf at the tents' },
      {
        it: 'Ben Plumm, detto Ben il Marrone, comanda i Secondi Figli, mercenari passati dalla parte di Yunkai. Quando il nano [[tyrion-lannister|Tyrion]] arriva alle tende della compagnia con [[jorah-mormont|Jorah]] e una nana, in fuga dal loro padrone morente, [[yezzan-zo-qaggaz|Yezzan]], i mercenari riconoscono in Tyrion il nano che Plumm aveva cercato di comprare al mercato degli schiavi e lo portano da Plumm. Tyrion fa capire di sapere che Plumm l’ha riconosciuto, e parla del sangue Targaryen nella famiglia di Plumm. Plumm riconosce Jorah a prima vista. Tyrion convince Plumm a non portare la testa di Tyrion a [[cersei-lannister|Cersei]] in cambio di un titolo di lord, ma a prendere Tyrion e Jorah nella compagnia; poi Tyrion propone una partita a cyvasse.',
        en: 'Ben Plumm, called Brown Ben, commands the Second Sons, sellswords who have gone over to Yunkai. When the dwarf [[tyrion-lannister|Tyrion]] comes to the company’s tents with [[jorah-mormont|Jorah]] and a dwarf girl, fleeing their dying master [[yezzan-zo-qaggaz|Yezzan]], the sellswords know Tyrion as the dwarf Plumm tried to buy at the slave market and bring him to Plumm. Tyrion shows that he knows Plumm has recognised him, and speaks of the Targaryen blood in Plumm’s family. Plumm knows Jorah on sight. Tyrion talks Plumm out of taking Tyrion’s head to [[cersei-lannister|Cersei]] for a lordship, and into letting Tyrion and Jorah join the company; then Tyrion proposes a game of cyvasse.',
      },
    ),
    inBooks(
      [60, 338],
      { it: 'Il registro della compagnia', en: 'The company’s register' },
      {
        it: 'Ben Plumm prende il nano [[tyrion-lannister|Tyrion]] e [[jorah-mormont|Jorah]] nei Secondi Figli. Tyrion firma promesse d’oro per gli ufficiali della compagnia, e per Plumm in persona la promessa di centomila dragoni d’oro, delle terre e un titolo di lord. Poi Tyrion firma il registro della compagnia col proprio sangue e viene mandato a cercarsi un’armatura.',
        en: 'Ben Plumm takes the dwarf [[tyrion-lannister|Tyrion]] and [[jorah-mormont|Jorah]] into the Second Sons. Tyrion signs promises of gold to the company’s officers, and for Plumm himself a promise of a hundred thousand gold dragons, land and a lordship. Then Tyrion signs the company’s register in his own blood and is sent to find armour.',
      },
    ),
  ],
  'harry-strickland': [
    inBooks(
      [59, 333],
      { it: 'Aspettare o marciare', en: 'Wait or march' },
      {
        it: 'Harry Strickland, capitano generale della Compagnia Dorata, è sbarcato con la compagnia nelle Terre della Tempesta, dispersa lungo la costa dalle navi che l’hanno portata da Essos. Harry è sbarcato stanco e restio a combattere, e [[griff|Jon Connington]] lo considera un codardo. Al consiglio di guerra nel castello, Harry consiglia di aspettare lì finché la compagnia dispersa non si sia riunita, ma Jon e il [[young-griff|principe]] decidono di marciare su Capo Tempesta.',
        en: 'Harry Strickland, captain-general of the Golden Company, has landed with the company in the stormlands, scattered along the coast by the ships that carried it from Essos. Harry has come ashore weary and unwilling to fight, and [[griff|Jon Connington]] thinks him a coward. At the war council in the castle, Harry advises waiting there until the scattered company has gathered again, but Jon and [[young-griff|the prince]] decide to march on Storm’s End.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
