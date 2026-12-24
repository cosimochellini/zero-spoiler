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
      [51, 344],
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
      [54, 344],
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
      [57, 344],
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
      [50, 337],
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
      [57, 316],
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
  ],
} satisfies Record<string, Timeline<Story>>
