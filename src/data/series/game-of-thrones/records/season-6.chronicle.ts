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
      [53, 284],
      { it: 'Il pupillo degli Stark', en: 'Stark’s ward' },
      {
        it: 'Arnolf Karstark è a Forte Terrore con [[ramsay-snow|Ramsay]] e Hother Umber quando [[big-walder-frey|Big Walder]] e [[little-walder-frey|Little Walder]] portano su dalle segrete un prigioniero distrutto. Ramsay deride l’uomo davanti agli ospiti, e Arnolf riconosce in lui [[theon-greyjoy|Theon]], un tempo pupillo degli Stark. Ramsay dice al prigioniero che sta per partire per la guerra.',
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
      [54, 334],
      { it: 'Cavalieri da Karhold', en: 'Riders from Karhold' },
      {
        it: 'Gli uomini di Arnolf Karstark si sono uniti otto giorni fa all’esercito di [[stannis-baratheon|Stannis]], bloccato dalla neve nel villaggio di contadini tra i laghi. Il castellano di Karhold torna al villaggio con Stannis e ser Richard Horpe, dopo che il re ha passato quattro giorni sul tetto di una torre accanto a un fuoco. Si dice che Arnolf potrebbe tenere Grande Inverno per Stannis, se il re la riprenderà. Poi Stannis autorizza gli uomini della regina a bruciare quattro cannibali in sacrificio al Signore della Luce, e assiste fino alla fine.',
        en: 'Arnolf Karstark’s men have joined the snowbound host of [[stannis-baratheon|Stannis]] at the crofters’ village between the lakes, eight days ago. The castellan of Karhold returns to the village with Stannis and Ser Richard Horpe, after the king has spent four days on a tower roof beside a fire. Rumours say that Arnolf may hold Winterfell for Stannis if the king retakes it. Stannis then authorises the queen’s men to burn four cannibals in sacrifice to the Lord of Light, and watches to the end.',
      },
    ),
  ],
  'barbrey-dustin': [
    inBooks(
      [55, 304],
      { it: 'La lady di Città delle Tombe', en: 'The lady of Barrowton' },
      {
        it: 'Lady Barbrey Dustin governa Città delle Tombe, dove si trovano i Bolton. Era affezionata a Domeric, il defunto figlio legittimo di [[roose-bolton|Roose]], e ritiene [[ramsay-snow|Ramsay]] responsabile della morte di Domeric. Poiché Barbrey lo odia, Ramsay farebbe a meno del suo appoggio, anche se Barbrey è l’unica eccezione tra gli uomini del Nord, che accettano i Bolton solo a malincuore. Roose le porta [[theon-greyjoy|Theon]] a Barrow Hall e lo presenta come Theon Greyjoy, il vero signore delle Isole di Ferro. Theon è preso da convulsioni. Barbrey chiede se sia impazzito, e Roose risponde che probabilmente sì, ma che non importa.',
        en: 'Lady Barbrey Dustin rules Barrowton, where the Boltons are staying. She was fond of Domeric, the late trueborn son of [[roose-bolton|Roose]], and holds [[ramsay-snow|Ramsay]] responsible for Domeric’s death. Because she hates Ramsay, he would cast her support aside, though she is the one exception among the northmen, who accept the Boltons only grudgingly. Roose brings [[theon-greyjoy|Theon]] to her at Barrow Hall and presents him as Theon Greyjoy, the true Lord of the Iron Islands. Theon falls into fits. Barbrey asks whether he has gone mad, and Roose replies that he most likely has, but that it does not matter.',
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
        it: 'A Grande Inverno, bloccata dalla neve, lady Barbrey chiede a [[theon-greyjoy|Theon]] di mostrarle la via per le cripte. Gli chiede di convincere [[ramsay-snow|Ramsay]] a trattare meglio la sposa, perché gli uomini del Nord amano gli Stark e le lacrime di Arya Stark danneggiano i Bolton. Nelle cripte racconta a Theon che Brandon Stark preferiva lei alla propria promessa sposa, [[catelyn-stark|Catelyn Tully]]. Incolpa [[eddard-stark|Eddard Stark]] della morte del marito, e non gli perdona di aver sepolto lord Dustin a Dorne ma di aver riportato a casa il corpo della sorella. Intende dare in pasto ai cani le ossa di Ned, e ordina a Theon di non riferire nulla ai Bolton.',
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
      [57, 344],
      { it: 'La lady dell’Isola dell’Orso', en: 'The lady of Bear Island' },
      {
        it: 'Lyanna Mormont, a dieci anni a capo di Casa Mormont, riceve sull’Isola dell’Orso [[jon-snow|Jon Snow]], [[sansa-stark|Sansa Stark]] e [[davos-seaworth|Davos Seaworth]]. Liquida i loro convenevoli sulla madre [[maege-mormont|Maege]] e sullo zio [[jeor-mormont|Jeor]], e chiede che cosa vogliano. Dice che Casa Stark è morta, che i suoi uomini le servono per difendere l’isola, e che un bastardo e una ragazza sposata due volte con casate nemiche non possono dirsi Stark. Poi Davos le parla del proprio passato e della guerra tra i vivi e i morti. Lyanna accetta di concedere sessantadue uomini, tutti quelli che può, e promette che ogni Mormont combatte come dieci uomini.',
        en: 'Lyanna Mormont, the ten-year-old head of House Mormont, receives [[jon-snow|Jon Snow]], [[sansa-stark|Sansa Stark]] and [[davos-seaworth|Davos Seaworth]] on Bear Island. She brushes off their small talk about her mother [[maege-mormont|Maege]] and her uncle [[jeor-mormont|Jeor]], and asks what they want. She says that House Stark is dead, that she needs her men to defend her island, and that a bastard and a girl twice married into enemy houses can hardly be called Starks. Then Davos speaks of his background and of the war between the living and the dead. Lyanna agrees to give sixty-two men, all she can, and promises that each Mormont fights like ten men.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Il Nord ricorda', en: 'The North remembers' },
      {
        it: 'Nella sala grande di Grande Inverno i cavalieri della Valle, i lord del Nord e il popolo libero litigano. Lyanna si alza e rimprovera lord [[wyman-manderly|Wyman Manderly]], lord [[robett-glover|Robett Glover]] e lord Cerwyn per aver rifiutato la chiamata di [[jon-snow|Jon]] e [[sansa-stark|Sansa]]. Dichiara che Casa Mormont ricorda che il Nord non conosce altro re che il Re del Nord, il cui nome è Stark. Non le importa che Jon sia un bastardo: nelle sue vene scorre il sangue di Ned Stark, ed è lui il re di Lyanna. Wyman, Robett e gli altri seguono l’esempio di Lyanna, e lei esulta mentre acclamano Jon Re del Nord.',
        en: 'In the great hall of Winterfell, the knights of the Vale, the northern lords and the free folk bicker. Lyanna stands and calls out Lord [[wyman-manderly|Wyman Manderly]], Lord [[robett-glover|Robett Glover]] and Lord Cerwyn for refusing the call of [[jon-snow|Jon]] and [[sansa-stark|Sansa]]. She declares that House Mormont remembers that the North knows no king but the King in the North, whose name is Stark. She does not care that Jon is a bastard: Ned Stark’s blood runs in his veins, and he is her king. Wyman, Robett and the rest follow her lead, and Lyanna cheers as they hail Jon as King in the North.',
      },
    ),
  ],
  'wylla-manderly': [
    inBooks(
      [60, 301],
      { it: 'Una ragazza coraggiosa', en: 'A brave girl' },
      {
        it: 'Wylla è promessa a [[little-walder-frey|Little Walder Frey]] come parte della pace di Porto Bianco con re Tommen. Quando [[davos-seaworth|Davos]] si presenta nella Corte del Tritone davanti al nonno di Wylla, lord [[wyman-manderly|Wyman Manderly]], Wylla si dice d’accordo con l’appello di Davos a vendicare [[robb-stark|Robb Stark]], rifiuta di sposare Little Walder e ricorda le promesse di fedeltà dei Manderly a Casa Stark, finché la madre non la trascina fuori dalla sala. Più tardi, dopo aver finto l’esecuzione di Davos, Wyman rivela ciò che pensa davvero dei Frey e dice a Davos che Wylla è stata coraggiosa.',
        en: 'Wylla is betrothed to [[little-walder-frey|Little Walder Frey]] as part of White Harbor’s peace with King Tommen. When [[davos-seaworth|Davos]] comes before her grandfather, Lord [[wyman-manderly|Wyman Manderly]], in the Merman’s Court, Wylla speaks out in agreement with Davos’s call for vengeance for [[robb-stark|Robb Stark]], refuses to marry Little Walder and recalls the Manderlys’ promises of loyalty to House Stark, until her mother drags her from the hall. Later, after faking Davos’s execution, Wyman reveals his true feelings about the Freys and tells Davos that Wylla was brave.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
