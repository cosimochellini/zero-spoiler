import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './chronicle'

/**
 * Season 3 and the first part of *A Storm of Swords*: the stories of the
 * characters the third stage files (#1629), each at the first episode and
 * the first site chapter by whose end the reader knows all of it, on the
 * earlier seasons' rules (`season-1.chronicle.ts`, `season-2.chronicle.ts`).
 * A returning character's stage-3 stories go in the module that first filed
 * them, so this one holds only the stage's new cast.
 *
 * The Essos cast (#1659) comes first. The show and the books tell Astapor
 * and Yunkai in different words and with different people: the show has
 * Barristan Selmy at Daenerys's side, Mero and Daario of one company and
 * Razdal mo Eraz; the books have Arstan Whitebeard, the Stormcrows apart
 * from the Second Sons, Grazdan mo Eraz and Drogon burning his tokar. So
 * every story is one medium's. A show story sits at the chapter its episode
 * adapts, or at a linked record's book gate when that is later: Daenerys IV
 * (chapter 186) orders everything from episode 25 on. A book story sits at
 * the episode that adapts its chapter, or at the owner's or a linked
 * record's show gate when that is later: every story that links Kraznys mo
 * Nakloz is at episode 24 or after. Kraznys and Prendahl na Ghezn are on
 * screen too, but only the books name them, so their records and stories are
 * the books'.
 *
 * The King's Landing cast (#1660) follows. The show and the books tell the
 * court in different scenes, so here too every story is one medium's. A show
 * story sits at the King's Landing chapter its episode adapts (Tyrion I, 148,
 * for episode 21; Sansa I, 150, for 22 and 24; Tyrion III, 163, for 23 and
 * 25; Sansa III, 172, for 26 to 28; Tyrion VI, 197, for 30). A book story sits
 * at the episode that adapts its chapter, or at the owner's show gate: the
 * three cousins' stories open at 22, Oberyn's at 31 and Ellaria's at 32.
 * Mace Tyrell opens on screen only at 32, so the show stories and the book
 * stories before that episode leave him unnamed.
 */
export const season3Chronicles = {
  'missandei': [
    onScreen(
      [23, 171],
      { it: 'Valar morghulis', en: 'Valar morghulis' },
      {
        it: 'Missandei è la schiava che fa da interprete al Buon Padrone che vende gli Immacolati ad Astapor. Ne addolcisce gli insulti a [[daenerys-targaryen|Daenerys]] ed esita davanti ai più volgari. Quando Daenerys scambia un drago con l’intero esercito, chiede anche Missandei, come pegno di buona fede, e la ottiene. Daenerys le chiede se ha una famiglia, e Missandei non ne ha più. Avvertita che la aspettano guerra, malattie e morte, risponde “Valar morghulis”. Daenerys traduce: tutti gli uomini devono morire. Ma noi, aggiunge, non siamo uomini.',
        en: 'Missandei is the slave who interprets for the Good Master selling the Unsullied in Astapor. She softens his insults to [[daenerys-targaryen|Daenerys]], and hesitates over the coarsest. When Daenerys trades a dragon for the whole army, she asks for Missandei too, as a token of good faith, and gets her. Daenerys asks about her family, and Missandei has none left. Warned that war, sickness and death lie ahead, she answers “Valar morghulis”. Daenerys gives the meaning, all men must die, and adds: but we are not men.',
      },
    ),
    onScreen(
      [28, 186],
      { it: 'Diciannove lingue', en: 'Nineteen languages' },
      {
        it: 'Quando i capitani dei Secondi Figli vengono nella tenda di [[daenerys-targaryen|Daenerys]] fuori Yunkai, [[mero|Mero]] palpeggia Missandei e le dà una pacca sul sedere. Quella notte, mentre Daenerys fa il bagno, scopre che Missandei parla diciannove lingue. Daenerys passa al dothraki per mostrare quanto lo parla bene, e Missandei le corregge la pronuncia. Poi un uomo con l’armatura degli Immacolati entra di nascosto e punta un coltello alla gola di Missandei. È [[daario-naharis|Daario Naharis]], venuto con le teste dei suoi capitani, e lascia andare Missandei.',
        en: 'When the captains of the Second Sons come to [[daenerys-targaryen|Daenerys]]’s tent outside Yunkai, [[mero|Mero]] gropes Missandei and slaps her backside. That night, as Daenerys bathes, she learns that Missandei speaks nineteen languages. Daenerys switches to Dothraki to show how well she speaks it, and Missandei corrects her pronunciation. Then a man in Unsullied armor slips in and holds a knife to Missandei’s throat. He is [[daario-naharis|Daario Naharis]], come with the heads of his captains, and he lets Missandei go.',
      },
    ),
    onScreen(
      [30, 186],
      { it: 'Madre in ghiscari', en: 'Mother in Ghiscari' },
      {
        it: 'Missandei aspetta con [[daenerys-targaryen|Daenerys]] mentre [[jorah-mormont|ser Jorah]], [[grey-worm|Verme Grigio]] e [[daario-naharis|Daario]] entrano di nascosto a Yunkai, ed è con lei quando le porte della città si aprono e gli schiavi escono in massa. Comincia un discorso su come Daenerys la Non Bruciata li abbia liberati, ma Daenerys la interrompe: la libertà devono prendersela da soli. Gli schiavi liberati cominciano a gridare “mhysa”, e Missandei spiega che in antico ghiscari vuol dire “madre”. La folla solleva Daenerys.',
        en: 'Missandei waits with [[daenerys-targaryen|Daenerys]] while [[jorah-mormont|Ser Jorah]], [[grey-worm|Grey Worm]] and [[daario-naharis|Daario]] steal into Yunkai, and is with her when the city’s gates open and the slaves pour out. She begins a speech on how Daenerys the Unburnt has freed them, but Daenerys cuts in: they must take their freedom for themselves. The freed slaves start calling out “mhysa”, and Missandei explains that it is Old Ghiscari for “mother”. The crowd lifts Daenerys up.',
      },
    ),
    inBooks(
      [24, 171],
      { it: 'Libera in alto valyriano', en: 'Freed in High Valyrian' },
      {
        it: 'Missandei è la giovane schiava che fa da interprete a [[kraznys-mo-nakloz|Kraznys mo Nakloz]] quando lui mostra gli Immacolati a [[daenerys-targaryen|Daenerys]]. Daenerys finge di non conoscere l’alto valyriano e capisce ogni parola, insulti compresi. Quando compra tutti gli Immacolati della città, Daenerys libera Missandei e la prende al suo servizio, parlandole in alto valyriano e rivelando così di conoscere la lingua. Avvertita dei pericoli che la aspettano, Missandei risponde “valar morghulis”: tutti gli uomini devono morire.',
        en: 'Missandei is the young slave who interprets for [[kraznys-mo-nakloz|Kraznys mo Nakloz]] when he shows [[daenerys-targaryen|Daenerys]] the Unsullied. Daenerys pretends not to know High Valyrian and understands every word, insults included. When she buys every Unsullied in the city, Daenerys frees Missandei and takes her into her service, speaking to her in High Valyrian and so revealing that she knows the language. Warned of the dangers ahead, Missandei answers “valar morghulis”: all men must die.',
      },
    ),
  ],
  'kraznys-mo-nakloz': [
    inBooks(
      [24, 171],
      { it: 'L’affare del Buon Padrone', en: 'The Good Master’s bargain' },
      {
        it: 'Kraznys mo Nakloz mostra gli Immacolati a [[daenerys-targaryen|Daenerys]] tramite la sua interprete, [[missandei|Missandei]], e insulta Daenerys a piacimento, sicuro che lei non capisca il suo alto valyriano. I suoi eunuchi obbediscono a ogni ordine e quasi non sentono dolore, e ne ha ottomila da vendere. Accetta di venderli tutti a Daenerys, insieme ai ragazzi ancora in addestramento, in cambio delle tre navi di lei e di un drago, Drogon. Sulla piazza prende la catena del drago, ma Drogon non gli obbedisce. Daenerys dice che un drago non è uno schiavo e ordina “dracarys”: Drogon gli lancia una vampata in faccia, e gli Immacolati, ormai di Daenerys, non muovono un dito per lui. Al suo ordine uccidono gli schiavisti, e Kraznys muore sulla piazza.',
        en: 'Kraznys mo Nakloz shows [[daenerys-targaryen|Daenerys]] the Unsullied through his interpreter, [[missandei|Missandei]], and insults her freely, sure she cannot understand his High Valyrian. His eunuchs obey every command and hardly feel pain, and he has eight thousand to sell. He agrees to sell her all of them, and the boys still in training, for her three ships and a dragon, Drogon. On the plaza he takes the dragon’s chain, but Drogon will not obey him. Daenerys says that a dragon is no slave and commands “dracarys”: Drogon sends a jet of flame into his face, and the Unsullied, hers now, do not lift a finger for him. At her order they kill the slavers, and Kraznys dies on the plaza.',
      },
    ),
  ],
  'grey-worm': [
    onScreen(
      [25, 186],
      { it: 'Un nome fortunato', en: 'A lucky name' },
      {
        it: 'Liberati da [[daenerys-targaryen|Daenerys]], gli Immacolati scelgono uno di loro come capo, e Verme Grigio si fa avanti. [[missandei|Missandei]] spiega che i padroni davano a ogni Immacolato un nome fatto di un colore e di un parassita, per ricordargli cosa era. Daenerys dice loro di scegliersi nomi nuovi o di riprendere quelli con cui sono nati. Verme Grigio tiene il suo: il nome di nascita è maledetto, perché lo aveva quando è stato fatto schiavo, mentre Verme Grigio è un nome fortunato, quello che aveva il giorno in cui Daenerys Nata dalla Tempesta lo ha liberato.',
        en: 'Freed by [[daenerys-targaryen|Daenerys]], the Unsullied choose one of their own to lead them, and Grey Worm steps forward. [[missandei|Missandei]] explains that the masters gave every Unsullied a name made of a color and a vermin, to remind him what he was. Daenerys tells them to pick new names or take back the ones they were born with. Grey Worm keeps his: his birth name is cursed, the name he had when he was enslaved, while Grey Worm is lucky, the name he had the day Daenerys Stormborn set him free.',
      },
    ),
    onScreen(
      [29, 186],
      { it: 'Dentro Yunkai', en: 'Into Yunkai' },
      {
        it: 'Fuori Yunkai, Verme Grigio manda un uomo alle porte con il messaggio di [[daenerys-targaryen|Daenerys]]. Quando [[mero|Mero]] insulta Daenerys e [[missandei|Missandei]] nella tenda della regina, Verme Grigio si offre di tagliargli la lingua, e Daenerys lo ferma. Quando lei gli chiede se si fida di [[daario-naharis|Daario Naharis]], esita a dare un’opinione sua, poi risponde di sì. Quella notte entra in città da una porta secondaria con Daario e [[jorah-mormont|ser Jorah]], respinge le guardie con la lancia e torna illeso: Yunkai è presa.',
        en: 'Outside Yunkai, Grey Worm sends a man to the gates with [[daenerys-targaryen|Daenerys]]’s message. When [[mero|Mero]] insults her and [[missandei|Missandei]] in her tent, he offers to cut out the sellsword’s tongue, and Daenerys has him stand down. Asked whether he trusts [[daario-naharis|Daario Naharis]], he is slow to give an opinion of his own, then says he does. That night he slips into the city through a back gate with Daario and [[jorah-mormont|Ser Jorah]], fights off the guards with his spear and comes back unhurt: Yunkai is taken.',
      },
    ),
    inBooks(
      [25, 186],
      { it: 'Un nome per sempre', en: 'One name for good' },
      {
        it: 'Liberati da [[daenerys-targaryen|Daenerys]], gli Immacolati scelgono i propri ufficiali, e Verme Grigio è tra i più capaci. Viene affidato a [[jorah-mormont|ser Jorah]] perché impari a comandare. Gli Immacolati non hanno un nome proprio: ogni giorno ne ricevevano uno nuovo, estratto a sorte. Daenerys abolisce l’usanza, e Verme Grigio sceglie di tenere il nome che aveva il giorno in cui lei lo ha liberato.',
        en: 'Once [[daenerys-targaryen|Daenerys]] has freed the Unsullied, they choose their own officers, and Grey Worm is among the most able. He is placed under [[jorah-mormont|Ser Jorah]] to learn how to command. The Unsullied have no names of their own: each day they were given a new one, drawn by lot. Daenerys ends the custom, and Grey Worm chooses to keep the name he had the day she set him free.',
      },
    ),
  ],
  'grazdan-mo-eraz': [
    onScreen(
      [27, 186],
      { it: 'L’offerta dei Saggi Padroni', en: 'The Wise Masters’ offer' },
      {
        it: 'Portato su una lettiga nell’accampamento di [[daenerys-targaryen|Daenerys]], l’inviato di Yunkai viene annunciato da [[missandei|Missandei]] come uno dei Saggi Padroni. I draghi di Daenerys ringhiano quando le si avvicina troppo. Le offre oro e navi per portare il suo esercito a Westeros, se lascerà in pace Yunkai. Daenerys chiede invece che ogni schiavo sia liberato e pagato. L’inviato la avverte che Yunkai ha amici potenti, che ridurranno in schiavitù i sopravvissuti e lei con loro. I draghi gli soffiano contro, e lui se ne va senza i suoi forzieri d’oro.',
        en: 'Carried into [[daenerys-targaryen|Daenerys]]’s camp in a litter, the envoy of Yunkai is announced by [[missandei|Missandei]] as one of the Wise Masters. Daenerys’s dragons snarl when he comes too close. He offers gold and ships to carry her army to Westeros if she leaves Yunkai in peace. Daenerys wants every slave freed and paid instead. He warns her that Yunkai has powerful friends, who will enslave the survivors and her with them. The dragons hiss at him, and he leaves without his chests of gold.',
      },
    ),
    inBooks(
      [27, 186],
      { it: 'Il tokar in fiamme', en: 'A burning tokar' },
      {
        it: 'L’inviato dei Saggi Padroni arriva all’accampamento di [[daenerys-targaryen|Daenerys]] fuori Yunkai con uno scrigno d’oro, perché lei lasci in pace la città. Minaccia che Yunkai ridurrà in schiavitù i sopravvissuti, e che lei renderebbe bene come schiava di piacere in una delle Città Libere. A un ordine di Daenerys, Drogon dà fuoco al tokar dell’inviato, che protesta: gli era stato promesso un salvacondotto. Yunkai riempirà il cielo di frecce, dice: non è difficile uccidere un drago. Più difficile che uccidere uno schiavista, risponde Daenerys, e lo rimanda indietro con il suo oro.',
        en: 'The envoy of the Wise Masters comes to [[daenerys-targaryen|Daenerys]]’s camp outside Yunkai with a chest of gold, to make her leave the city alone. He warns that Yunkai will enslave the survivors, and that she would fetch a good price as a bedslave in one of the Free Cities. At her word, Drogon sets his tokar alight, and he protests that he was promised safe conduct. Yunkai will fill the air with arrows, he says: it is not so hard to kill a dragon. Harder than to kill a slaver, Daenerys answers, and sends him away with his gold.',
      },
    ),
  ],
  'mero': [
    onScreen(
      [28, 186],
      { it: 'Un’offerta rifiutata', en: 'An offer refused' },
      {
        it: 'Mero arriva nella tenda di [[daenerys-targaryen|Daenerys]] fuori Yunkai con l’altro capitano dei Secondi Figli e con il loro luogotenente, [[daario-naharis|Daario Naharis]]. Invita Daenerys a sedersi sulle sue ginocchia, la paragona a una prostituta che conosce a Lys e palpeggia [[missandei|Missandei]]. Rifiuta l’offerta di passare con Daenerys e se ne va con una botte di vino in regalo. Tornati al campo, i capitani decidono di uccidere Daenerys, e una schiava distribuisce tre monete: quella di Braavos tocca a Daario. Quella notte Daario porta a Daenerys le teste di Mero e dell’altro capitano.',
        en: 'Mero comes to [[daenerys-targaryen|Daenerys]]’s tent outside Yunkai with the other captain of the Second Sons and their lieutenant, [[daario-naharis|Daario Naharis]]. He invites her to sit on his lap, compares her to a whore he knows in Lys and gropes [[missandei|Missandei]]. He turns down Daenerys’s offer to change sides and leaves with a barrel of her wine. Back in camp the captains decide to kill Daenerys, and a slave hands out three coins: the Braavosi one goes to Daario. That night Daario brings Daenerys the heads of Mero and the other captain.',
      },
    ),
    inBooks(
      [28, 186],
      { it: 'Un carro di vino', en: 'A wagon of wine' },
      {
        it: 'Mero è il capitano dei Secondi Figli, una delle due compagnie di mercenari che Yunkai ha assoldato contro [[daenerys-targaryen|Daenerys]]. All’accampamento di Daenerys ride dell’offerta di passare con lei, ma accetta un carro di vino da portare ai suoi uomini. Appena se ne è andato, Daenerys dice ai suoi comandanti che attaccheranno quella notte stessa, quando nessuno dei difensori di Yunkai se lo aspetta. Con i Corvi della Tempesta dalla parte di Daenerys e i Secondi Figli troppo ubriachi per combattere, l’esercito di lei vince facilmente.',
        en: 'Mero is the captain of the Second Sons, one of the two sellsword companies Yunkai has hired against [[daenerys-targaryen|Daenerys]]. At her camp he laughs at her offer to join her, but accepts a wagonload of wine to take back to his men. Once he has gone, she tells her commanders that they will attack that very night, when none of Yunkai’s defenders expect it. With the Stormcrows on her side and the Second Sons too drunk to fight, her army wins easily.',
      },
    ),
  ],
  'daario-naharis': [
    onScreen(
      [28, 186],
      { it: 'La moneta di Braavos', en: 'The Braavosi coin' },
      {
        it: 'Daario Naharis arriva nella tenda di [[daenerys-targaryen|Daenerys]] come luogotenente dei capitani dei Secondi Figli, tra cui [[mero|Mero]]. Quando Daenerys dice di avere diecimila Immacolati, lui le ricorda che sono ottomila. Tornati al campo, i capitani decidono di farla uccidere, e Daario pesca la moneta di Braavos che fa di lui l’assassino. Quella notte entra nella tenda di Daenerys con l’armatura di un Immacolato, punta un coltello alla gola di [[missandei|Missandei]], poi mostra a Daenerys le teste dei suoi capitani. Le giura i Secondi Figli, la sua spada, la sua vita e il suo cuore.',
        en: 'Daario Naharis comes to [[daenerys-targaryen|Daenerys]]’s tent as lieutenant to the captains of the Second Sons, [[mero|Mero]] among them. When she claims ten thousand Unsullied, he reminds her that she has eight. Back in camp the captains decide to have her killed, and Daario draws the Braavosi coin that makes him the killer. That night he slips into her tent in Unsullied armor, holds a knife to [[missandei|Missandei]]’s throat, then shows Daenerys the heads of his captains. He swears her the Second Sons, his sword, his life and his heart.',
      },
    ),
    onScreen(
      [29, 186],
      { it: 'Lo stendardo di Yunkai', en: 'Yunkai’s flag' },
      {
        it: 'Daario propone un piano a [[daenerys-targaryen|Daenerys]]: pochi uomini possono entrare a Yunkai da una porta secondaria poco sorvegliata e aprire le porte principali al suo esercito. [[jorah-mormont|Ser Jorah]] diffida del piano e di lui, ma [[grey-worm|Verme Grigio]] dice di fidarsi di Daario. Quella notte i tre si fanno strada tra più guardie di quante Daario si aspettasse. Jorah e Verme Grigio tornano per primi; poi arriva Daario, che si inginocchia e depone davanti a Daenerys lo stendardo strappato di Yunkai: la città è sua.',
        en: 'Daario puts a plan to [[daenerys-targaryen|Daenerys]]: a few men can get into Yunkai through a lightly guarded back gate and open the main gates to her army. [[jorah-mormont|Ser Jorah]] distrusts both the plan and him, but [[grey-worm|Grey Worm]] says he trusts Daario. That night the three of them fight their way through more guards than Daario expected. Jorah and Grey Worm come back first; then Daario arrives, kneels and lays Yunkai’s torn flag before Daenerys: the city is hers.',
      },
    ),
    inBooks(
      [28, 186],
      { it: 'Le teste di due capitani', en: 'The heads of two captains' },
      {
        it: 'Daario Naharis è uno dei tre capitani dei Corvi della Tempesta, una compagnia di mercenari assoldata per difendere Yunkai. Alla trattativa [[daenerys-targaryen|Daenerys]] offre loro oro e bottino perché cambino parte; [[prendahl-na-ghezn|Prendahl na Ghezn]] rifiuta, ma Daario le sorride mentre se ne vanno. Mentre la compagnia discute l’offerta, Daario uccide Prendahl e Sallor il Calvo e porta le loro teste a Daenerys, come prova che i Corvi della Tempesta passano con lei. [[jorah-mormont|Ser Jorah]] la avverte di non fidarsi di Daario, ma i Corvi della Tempesta la aiutano a vincere la battaglia.',
        en: 'Daario Naharis is one of the three captains of the Stormcrows, a sellsword company hired to defend Yunkai. At the parley [[daenerys-targaryen|Daenerys]] offers them gold and plunder to change sides; [[prendahl-na-ghezn|Prendahl na Ghezn]] refuses, but Daario smiles at her as they leave. While the company argues over the offer, Daario kills Prendahl and Sallor the Bald, and brings their heads to Daenerys as proof that the Stormcrows are hers. [[jorah-mormont|Ser Jorah]] warns her not to trust Daario, but the Stormcrows help her win the battle.',
      },
    ),
  ],
  'prendahl-na-ghezn': [
    inBooks(
      [28, 186],
      {
        it: 'La risposta dei Corvi della Tempesta',
        en: 'The Stormcrows’ answer',
      },
      {
        it: 'Prendahl na Ghezn, un ghiscariano, è uno dei tre capitani dei Corvi della Tempesta, assoldati da Yunkai contro [[daenerys-targaryen|Daenerys]]. I tre sono i primi a presentarsi alla trattativa fuori città. Daenerys offre loro oro e bottino perché passino con lei, e Prendahl respinge l’offerta. Tornati al loro accampamento, i Corvi della Tempesta mettono la scelta ai voti di ogni uomo. Mentre discutono, [[daario-naharis|Daario Naharis]] uccide Prendahl e l’altro capitano, Sallor il Calvo, e porta le due teste a Daenerys.',
        en: 'Prendahl na Ghezn, a Ghiscari, is one of the three captains of the Stormcrows, hired by Yunkai against [[daenerys-targaryen|Daenerys]]. The three are the first to come to her parley outside the city. She offers them gold and plunder to join her, and Prendahl rebuffs her. Back in their camp the Stormcrows put the question to every man. While they argue, [[daario-naharis|Daario Naharis]] kills Prendahl and his fellow captain Sallor the Bald, and brings both heads to Daenerys.',
      },
    ),
  ],
  // King’s Landing (#1660).
  'olenna-tyrell': [
    onScreen(
      [22, 150],
      { it: 'La verità sul re', en: 'The truth about the king' },
      {
        it: 'Olenna Tyrell riceve [[sansa-stark|Sansa]] nei giardini insieme alla nipote [[margaery-tyrell|Margaery]]. Dice quello che pensa: suo figlio è stato uno sciocco ad appoggiare la pretesa di [[renly-baratheon|Renly]]. Poi insiste perché Sansa le dica come sia davvero [[joffrey-baratheon|Joffrey]], promettendo di non ripetere una parola. Sansa si sfoga con rabbia sulla morte del padre, poi ritratta, e infine si lascia sfuggire che Joffrey è un mostro. Olenna è delusa ma non sorpresa. Il figlio di Olenna, assicura lei a Sansa, vuole che Margaery diventi regina, quindi le nozze non saranno annullate.',
        en: 'Olenna Tyrell receives [[sansa-stark|Sansa]] in the gardens with her granddaughter [[margaery-tyrell|Margaery]]. She speaks her mind: her son was a fool to back [[renly-baratheon|Renly]]’s claim. Then she insists that Sansa tell her what [[joffrey-baratheon|Joffrey]] is really like, promising not to repeat a word. After an angry outburst about her father’s death, Sansa takes it back, then blurts out that Joffrey is a monster. Olenna is disappointed but not surprised. Her son wants Margaery to be queen, she assures Sansa, so the wedding will not be called off.',
      },
    ),
    onScreen(
      [24, 150],
      { it: 'Crescere forti', en: 'Growing Strong' },
      {
        it: 'Nei giardini Olenna si lamenta che Casa Tyrell abbia lo stemma e il motto più noiosi del regno. Quando arriva [[varys|Varys]], manda via le cugine di Margaery e vede subito oltre i convenevoli dell’eunuco. Varys teme che [[petyr-baelish|Petyr Baelish]] voglia impadronirsi di [[sansa-stark|Sansa]]: con i fratelli minori creduti morti, se [[robb-stark|Robb]] cade l’erede del Nord è lei. Petyr brucerebbe il regno pur di essere re delle ceneri. Olenna è d’accordo, e dice che la soluzione è ovvia.',
        en: 'In the gardens Olenna complains that House Tyrell has the dullest sigil and words in the realm. When [[varys|Varys]] arrives she sends Margaery’s cousins away and sees through his pleasantries. He fears that [[petyr-baelish|Petyr Baelish]] means to take [[sansa-stark|Sansa]]: with her younger brothers thought dead, she is the heir to the North if [[robb-stark|Robb]] falls. Petyr would burn the realm to be king of the ashes. Olenna agrees, and says the answer is obvious.',
      },
    ),
    onScreen(
      [25, 163],
      { it: 'Metà della spesa', en: 'Half the cost' },
      {
        it: '[[tyrion-lannister|Tyrion]], il nuovo maestro del conio, solleva con Olenna la questione del costo delle nozze del re. Annoiata dai discorsi di denaro, lei elenca comunque con precisione i soldati e le provviste che i Tyrell hanno dato alla corona per la guerra e per l’inverno in arrivo. Le nozze devono farsi per tirare su il morale della città, dice, altrimenti il popolo tornerà a dare la colpa della guerra ai Lannister. Alla fine decide da sola che nessuno dirà che Casa Tyrell non ha fatto la sua parte, e accetta di pagare la metà.',
        en: '[[tyrion-lannister|Tyrion]], the new master of coin, raises the cost of the royal wedding with Olenna. Bored by talk of money, she still lists exactly the soldiers and supplies the Tyrells have given the crown for the war and the winter to come. The wedding must go ahead to lift the city’s spirits, she says, or the people will blame the Lannisters for the war again. In the end she decides on her own that no one will say House Tyrell did not do its part, and agrees to pay half.',
      },
    ),
    onScreen(
      [26, 172],
      { it: 'Loras per Cersei', en: 'Loras for Cersei' },
      {
        it: '[[tywin-lannister|Tywin]] propone che il nipote di Olenna, [[loras-tyrell|Loras]], sposi sua figlia [[cersei-lannister|Cersei]]. Olenna scambia frecciate con lui sull’età di Cersei, sulle voci su di lei e [[jaime-lannister|Jaime]] e sui gusti ben noti di Loras, e rifiuta, lasciando intendere che [[joffrey-baratheon|Joffrey]] sia nato da un incesto. Allora i Tyrell hanno gettato un fiore nel fango, risponde Tywin, e Olenna non ne getterà un altro se Cersei non può dare loro eredi. Tywin allora minaccia di fare di Loras un cavaliere della Guardia reale, che non può sposarsi né ereditare Alto Giardino. Olenna cede e acconsente alle nozze.',
        en: '[[tywin-lannister|Tywin]] proposes that her grandson [[loras-tyrell|Loras]] marry his daughter [[cersei-lannister|Cersei]]. Olenna trades barbs with him about Cersei’s age, the talk about her and [[jaime-lannister|Jaime]], and Loras’s well-known tastes, and refuses, hinting that [[joffrey-baratheon|Joffrey]] was born of incest. Then the Tyrells have thrown a flower into the dirt, Tywin answers, and Olenna will not throw another if Cersei cannot give them heirs. Tywin then threatens to make Loras a knight of the Kingsguard, who can neither marry nor inherit Highgarden. Olenna gives in and consents to the match.',
      },
    ),
    inBooks(
      [22, 150],
      { it: 'La Regina di Spine', en: 'The Queen of Thorns' },
      {
        it: 'Olenna Tyrell, la Regina di Spine, cena con la nipote [[margaery-tyrell|Margaery]] e con [[sansa-stark|Sansa]], ed è lei a interessarsi di più alla ragazza. Si fa beffe delle ambizioni di [[renly-baratheon|Renly]] e chiama il proprio figlio uno zuccone per essersi alleato con i Lannister. Vuole la verità su [[joffrey-baratheon|Joffrey]], e quando Sansa teme di essere ascoltata, fa cantare a squarciagola il suo giullare. Sansa sussurra che Joffrey è un mostro. Le nozze si faranno, dice Olenna, e propone a Sansa di sposare il proprio nipote Willas.',
        en: 'Olenna Tyrell, the Queen of Thorns, joins her granddaughter [[margaery-tyrell|Margaery]] for supper with [[sansa-stark|Sansa]] and takes the most interest in her. She scoffs at [[renly-baratheon|Renly]]’s ambitions and calls her own son an oaf for allying with the Lannisters. She wants the truth about [[joffrey-baratheon|Joffrey]], and when Sansa fears listeners, has her fool sing at the top of his voice. Sansa whispers that Joffrey is a monster. The wedding will go on, Olenna says, and she proposes that Sansa marry her grandson Willas.',
      },
    ),
  ],
  'megga-tyrell': [
    inBooks(
      [22, 150],
      { it: 'Le cugine di Margaery', en: 'Margaery’s cousins' },
      {
        it: 'Megga Tyrell è una delle cugine che fanno compagnia a [[margaery-tyrell|Margaery Tyrell]] ad Approdo del Re. Quando Margaery invita [[sansa-stark|Sansa]] a cena con lei e con la nonna, [[olenna-tyrell|lady Olenna]], Sansa conosce Megga e le altre, tra cui [[alla-tyrell|Alla]] ed [[elinor-tyrell|Elinor]]. È però l’anziana signora a interessarsi di più a Sansa e a interrogarla sul re.',
        en: 'Megga Tyrell is one of the cousins who keep [[margaery-tyrell|Margaery Tyrell]] company in King’s Landing. When Margaery invites [[sansa-stark|Sansa]] to sup with her and her grandmother, [[olenna-tyrell|Lady Olenna]], Sansa is introduced to Megga and the others, among them [[alla-tyrell|Alla]] and [[elinor-tyrell|Elinor]]. It is the old lady, though, who takes the most interest in Sansa, and questions her about the king.',
      },
    ),
    inBooks(
      [28, 172],
      { it: 'Un ballo con il principe', en: 'A dance with the prince' },
      {
        it: 'Rumorosa e rotondetta, Megga è diventata amica di [[sansa-stark|Sansa]] insieme ad [[alla-tyrell|Alla]], e tutte e due seguono la cugina [[elinor-tyrell|Elinor]]; Megga sogna di essere baciata da un uomo. Quando Sansa sposa [[tyrion-lannister|Tyrion]] invece di Willas Tyrell, Megga e le cugine partecipano al banchetto di nozze ma ignorano la sposa, per mostrare cosa pensano del matrimonio. Megga balla con il principe [[tommen-baratheon|Tommen]].',
        en: 'Loud and round, Megga has become one of [[sansa-stark|Sansa]]’s friends, with [[alla-tyrell|Alla]], and both of them follow their cousin [[elinor-tyrell|Elinor]]; Megga dreams of being kissed by a man. When Sansa is married to [[tyrion-lannister|Tyrion]] instead of Willas Tyrell, Megga and her cousins come to the wedding feast but ignore the bride, to show how they feel about the match. Megga dances with Prince [[tommen-baratheon|Tommen]].',
      },
    ),
  ],
  'alla-tyrell': [
    inBooks(
      [22, 150],
      { it: 'Una nuova amica', en: 'A new friend' },
      {
        it: 'Alla Tyrell è una delle cugine che accompagnano sempre [[margaery-tyrell|Margaery Tyrell]] ad Approdo del Re. Conosce [[sansa-stark|Sansa]] quando Margaery la invita a cena con i Tyrell, e Sansa la incontra insieme a [[megga-tyrell|Megga]], a [[elinor-tyrell|Elinor]] e alle altre compagne di Margaery. Alla stessa cena [[olenna-tyrell|lady Olenna]] incalza Sansa perché dica la verità sul re.',
        en: 'Alla Tyrell is one of the cousins who are [[margaery-tyrell|Margaery Tyrell]]’s constant companions in King’s Landing. She meets [[sansa-stark|Sansa]] when Margaery invites her to sup with the Tyrells, and Sansa is introduced to her with [[megga-tyrell|Megga]], [[elinor-tyrell|Elinor]] and the rest of Margaery’s companions. At the same supper [[olenna-tyrell|Lady Olenna]] presses Sansa for the truth about the king.',
      },
    ),
    inBooks(
      [26, 160],
      { it: 'Canzoni di cavalieri', en: 'Songs of chivalry' },
      {
        it: 'Alla è diventata una delle amiche di [[sansa-stark|Sansa]] tra le dame di [[margaery-tyrell|Margaery]]. È timida e graziosa, ha più o meno l’età di Sansa e, come [[megga-tyrell|Megga]], segue la cugina [[elinor-tyrell|Elinor]], che è già una donna. Alla ha una bella voce e, se la si prega, suona l’arpa e canta canzoni di cavalieri e di amori perduti. A volte gioca con Megga a un gioco di baci.',
        en: 'Alla has become one of [[sansa-stark|Sansa]]’s friends among [[margaery-tyrell|Margaery]]’s ladies. She is shy and pretty, close to Sansa in age, and, like [[megga-tyrell|Megga]], follows their cousin [[elinor-tyrell|Elinor]], who has flowered. Alla has a lovely voice, and when coaxed she plays the woodharp and sings songs of chivalry and lost loves. Sometimes she and Megga play a kissing game.',
      },
    ),
  ],
  'elinor-tyrell': [
    inBooks(
      [22, 150],
      { it: 'Tra le dame di Margaery', en: 'Among Margaery’s ladies' },
      {
        it: 'Elinor Tyrell è una delle dame al servizio della cugina [[margaery-tyrell|Margaery Tyrell]] ad Approdo del Re. Quando Margaery invita [[sansa-stark|Sansa]] a cena con lei e con [[olenna-tyrell|lady Olenna]], Sansa conosce Elinor insieme alle altre cugine, [[megga-tyrell|Megga]] e [[alla-tyrell|Alla]], e alle altre compagne di Margaery. La cena si chiude con Olenna che chiede a Sansa di sposare il proprio nipote Willas.',
        en: 'Elinor Tyrell is one of the ladies who attend her cousin [[margaery-tyrell|Margaery Tyrell]] in King’s Landing. When Margaery invites [[sansa-stark|Sansa]] to sup with her and [[olenna-tyrell|Lady Olenna]], Sansa is introduced to Elinor along with the other cousins, [[megga-tyrell|Megga]] and [[alla-tyrell|Alla]], and the rest of Margaery’s companions. The supper ends with Olenna asking Sansa to marry her grandson Willas.',
      },
    ),
    inBooks(
      [28, 172],
      { it: 'Il pegno di Alyn', en: 'Alyn’s favour' },
      {
        it: 'Elinor, già donna e seguita dalle cugine [[megga-tyrell|Megga]] e [[alla-tyrell|Alla]], è tra le amiche più strette di [[margaery-tyrell|Margaery]], e ora anche di [[sansa-stark|Sansa]]. Il suo promesso sposo, Alyn Ambrose, ha portato il pegno di Elinor nella battaglia delle Acque Nere. Quando Sansa sposa [[tyrion-lannister|Tyrion]] invece di Willas, Elinor e le cugine vengono al banchetto ma fanno finta di non conoscere la sposa. Elinor balla con Alyn.',
        en: 'Elinor, who has flowered and whom her cousins [[megga-tyrell|Megga]] and [[alla-tyrell|Alla]] follow, is one of [[margaery-tyrell|Margaery]]’s closest friends, and now [[sansa-stark|Sansa]]’s too. Her betrothed, Alyn Ambrose, wore her favour in the Battle of the Blackwater. When Sansa is married to [[tyrion-lannister|Tyrion]] instead of Willas, Elinor and her cousins come to the feast but act as if they do not know the bride. Elinor dances with Alyn.',
      },
    ),
  ],
  'oberyn-martell': [
    inBooks(
      [31, 182],
      { it: 'Giustizia per Elia', en: 'Justice for Elia' },
      {
        it: 'Oberyn Martell, la Vipera Rossa di Dorne, guida i trecento dorniani ad Approdo del Re al posto del fratello, il principe Doran. È noto per le armi avvelenate, per una compagnia di mercenari tutta sua, per aver studiato alla Cittadella e per un torneo in cui ha reso storpio l’erede dei Tyrell, cosa che i Tyrell non hanno dimenticato. Accogliendo [[tyrion-lannister|Tyrion]], ricorda di essere stato a Castel Granito con la sorella Elia quando Tyrion era in fasce. Poi chiede quando sarà fatta giustizia: intende uccidere [[gregor-clegane|Gregor Clegane]], e sapere da lui chi diede gli ordini.',
        en: 'Oberyn Martell, the Red Viper of Dorne, leads the three hundred Dornishmen to King’s Landing in place of his brother, Prince Doran. He is known for poisoned weapons, a sellsword company of his own, a time at the Citadel, and a tourney in which he crippled the Tyrell heir, which the Tyrells have not forgotten. Greeting [[tyrion-lannister|Tyrion]], he recalls visiting Casterly Rock with his sister Elia when Tyrion was a baby. Then he asks when justice will be served: he means to kill [[gregor-clegane|Gregor Clegane]], and learn from him who gave the orders.',
      },
    ),
  ],
  'ellaria-sand': [
    inBooks(
      [32, 182],
      { it: 'Ellaria è curiosa', en: 'Ellaria is curious' },
      {
        it: 'Ellaria Sand arriva ad Approdo del Re al fianco del suo amante, il [[oberyn-martell|principe Oberyn]], venuto per le nozze del re al posto del fratello Doran. Di nascita umile e amante di un principe, Ellaria dà a [[tyrion-lannister|Tyrion]] una nuova preoccupazione: dove farla sedere alle nozze di [[joffrey-baratheon|Joffrey]] e [[margaery-tyrell|Margaery]]. Oberyn allude ai gusti di Ellaria. Lui ed Ellaria hanno condiviso molto, dice a Tyrion, ma mai una bella donna bionda, ed Ellaria è curiosa.',
        en: 'Ellaria Sand rides to King’s Landing at the side of her lover, [[oberyn-martell|Prince Oberyn]], who comes for the king’s wedding in his brother Doran’s place. Baseborn and a paramour, she gives [[tyrion-lannister|Tyrion]] a new worry: where to seat her at the wedding of [[joffrey-baratheon|Joffrey]] and [[margaery-tyrell|Margaery]]. Oberyn hints at her tastes. The two of them have shared much, he tells Tyrion, but never a beautiful blonde woman, and Ellaria is curious.',
      },
    ),
  ],
  // Robb's war and the Riverlands (#1661). The show and the books tell the
  // riverlands in different scenes, with different people: the show has
  // Talisa, Martyn Lannister and a Red Wedding where Roose Bolton kills Robb;
  // the books have the Westerlings, Ryman Frey and Jinglebell, and Robb's
  // killer is a man in dark armour and a pink cloak. So every story is one
  // medium's. A show story sits at the Catelyn chapter its episode adapts
  // (Catelyn I, 146, for episode 21, or 175 where it links Qyburn; Catelyn
  // III, 164, for 23 and 25; Catelyn IV, 179, for 22 to 26; Catelyn V, 189,
  // for 27; Catelyn VII, 195, for 29), or at a linked record's step: Grey
  // Wind's death is at 198, Edmure's capture at 197. A book story sits at the
  // episode that adapts its chapter, or at the owner's or a linked record's
  // show gate when that is later: Lothar's and Walder Rivers's open at 60, so
  // every book story before that episode leaves them unnamed.
  'jeyne-westerling': [
    inBooks(
      [23, 158],
      { it: 'La moglie del re', en: 'The king’s wife' },
      {
        it: 'Jeyne Westerling arriva a Delta delle Acque al seguito di [[robb-stark|Robb]], con la madre, lady Sybell, lo zio [[rolph-spicer|ser Rolph]] e il fratello [[raynald-westerling|Raynald]]. Quando la sala grande si svuota, Robb la presenta a [[catelyn-stark|Catelyn]] come sua moglie. Robb era stato ferito espugnando il Crag, il castello della famiglia di lei, e Jeyne lo aveva curato. La notte in cui lui aveva saputo che i suoi fratelli erano stati uccisi, lei lo aveva consolato e avevano dormito insieme, e Robb l’aveva sposata il mattino dopo, per il suo onore. I Westerling erano vassalli dei Lannister, e sono venuti via con lei per sfuggire alla loro vendetta. Jeyne ha paura di [[grey-wind|Vento Grigio]], così il meta-lupo viene tenuto lontano da Robb.',
        en: 'Jeyne Westerling comes to Riverrun in [[robb-stark|Robb]]’s company, with her mother, Lady Sybell, her uncle [[rolph-spicer|Ser Rolph]] and her brother [[raynald-westerling|Raynald]]. When the great hall empties, Robb presents her to [[catelyn-stark|Catelyn]] as his lady wife. He took a wound storming the Crag, her family’s castle, and Jeyne nursed him. The night he heard that his brothers had been killed, she comforted him and they slept together, and he married her the next morning, for her honour. Her family were Lannister vassals, and they came away with her to escape the Lannisters’ revenge. Jeyne is afraid of [[grey-wind|Grey Wind]], so the direwolf is kept away from Robb’s side.',
      },
    ),
    inBooks(
      [25, 164],
      { it: 'Un decotto per i gemelli', en: 'A posset for twins' },
      {
        it: 'Dopo che [[robb-stark|Robb]] ha decapitato [[rickard-karstark|lord Karstark]] nel parco degli dei, una notte Jeyne va da [[catelyn-stark|Catelyn]] a chiederle consiglio su come confortarlo. Catelyn ha passato la sera al capezzale del padre morente. Jeyne le racconta che sua madre le fa bere un decotto perché diventi fertile, e le promette che presto darà un figlio a Robb: due gemelli, se gli dei ascolteranno le sue preghiere.',
        en: 'After [[robb-stark|Robb]] beheads [[rickard-karstark|Lord Karstark]] in the godswood, Jeyne comes to [[catelyn-stark|Catelyn]] one night to ask how she can comfort him. Catelyn has spent the evening at the bedside of her dying father. Jeyne tells her that her mother has been giving her a posset to make her fertile, and promises that she will soon give Robb a child: twins, if the gods answer her prayers.',
      },
    ),
    inBooks(
      [27, 189],
      { it: 'Rimasta a Delta delle Acque', en: 'Left at Riverrun' },
      {
        it: 'Quando [[robb-stark|Robb]] parte per le Torri Gemelle, per le nozze di [[edmure-tully|Edmure]] con una figlia di lord [[walder-frey|Walder Frey]], lascia Jeyne a Delta delle Acque. Della sua famiglia, solo il fratello [[raynald-westerling|Raynald]] cavalca con il re, e lo zio [[rolph-spicer|ser Rolph]] è stato mandato al Dente d’Oro con un prigioniero Lannister. Durante la marcia Robb dice a [[catelyn-stark|Catelyn]] che, se lui e Jeyne non avranno figli, intende nominare suo erede il fratello [[jon-snow|Jon]].',
        en: 'When [[robb-stark|Robb]] rides for the Twins, to the wedding of [[edmure-tully|Edmure]] and a daughter of Lord [[walder-frey|Walder Frey]], he leaves Jeyne behind at Riverrun. Of her family, only her brother [[raynald-westerling|Raynald]] rides with the king, and her uncle [[rolph-spicer|Ser Rolph]] has been sent to the Golden Tooth with a Lannister prisoner. On the march Robb tells [[catelyn-stark|Catelyn]] that, should he and Jeyne have no child, he means to name his brother [[jon-snow|Jon]] his heir.',
      },
    ),
  ],
  'rolph-spicer': [
    inBooks(
      [23, 158],
      { it: 'Il ringhio del lupo', en: 'The wolf’s growl' },
      {
        it: 'Ser Rolph Spicer arriva a Delta delle Acque al seguito di [[robb-stark|Robb]], con la sorella, lady Sybell, e i figli di lei, tra cui [[jeyne-westerling|Jeyne]], che Robb ha sposato. La famiglia era vassalla dei Lannister, ed è venuta via con lei per sfuggire alla loro vendetta. [[catelyn-stark|Catelyn]] nota che [[grey-wind|Vento Grigio]] viene tenuto lontano da Robb, perché Jeyne ne ha paura, e che il meta-lupo ringhia ogni volta che Rolph si avvicina. La cosa non le piace. Convince Robb ad allontanare Rolph con un incarico, perché Vento Grigio possa restare al suo fianco.',
        en: 'Ser Rolph Spicer comes to Riverrun in [[robb-stark|Robb]]’s company with his sister, Lady Sybell, and her children, among them [[jeyne-westerling|Jeyne]], whom Robb has married. The family were Lannister vassals, and came away with her to escape the Lannisters’ revenge. [[catelyn-stark|Catelyn]] notices that [[grey-wind|Grey Wind]] is kept away from Robb, because Jeyne fears him, and that the direwolf growls whenever Rolph comes near. She does not like it. She persuades Robb to send Rolph away on some errand, so that Grey Wind can stay at his side.',
      },
    ),
    inBooks(
      [27, 189],
      { it: 'Al Dente d’Oro', en: 'To the Golden Tooth' },
      {
        it: 'Prima di partire per le Torri Gemelle, per le nozze di [[edmure-tully|Edmure]], [[robb-stark|Robb]] manda ser Rolph al Dente d’Oro con un prigioniero Lannister, da consegnare in uno scambio di prigionieri. In cambio il fratello di [[galbart-glover|Galbart Glover]], prigioniero a Duskendale, sarà imbarcato su una nave. La nipote di Rolph, [[jeyne-westerling|Jeyne]], resta a Delta delle Acque, e della famiglia solo il fratello di lei, [[raynald-westerling|Raynald]], cavalca con il re.',
        en: 'Before riding to the Twins for [[edmure-tully|Edmure]]’s wedding, [[robb-stark|Robb]] sends Ser Rolph to the Golden Tooth with a Lannister prisoner, to hand him over in an exchange of captives. In return the brother of [[galbart-glover|Galbart Glover]], a captive at Duskendale, is to be put on a ship. Rolph’s niece, [[jeyne-westerling|Jeyne]], stays behind at Riverrun, and of the family only her brother, [[raynald-westerling|Raynald]], rides with the king.',
      },
    ),
  ],
  'raynald-westerling': [
    inBooks(
      [23, 158],
      { it: 'Il fratello della regina', en: 'The queen’s brother' },
      {
        it: 'Ser Raynald Westerling cavalca con [[robb-stark|Robb]], che ha sposato sua sorella [[jeyne-westerling|Jeyne]], e arriva con lui a Delta delle Acque insieme alla madre, lady Sybell, allo zio [[rolph-spicer|ser Rolph]] e ai fratelli più giovani, Eleyna e Rollam. Quando la sala grande si è svuotata, Robb presenta la famiglia a [[catelyn-stark|Catelyn]]. I Westerling erano vassalli dei Lannister, e sono passati dalla parte di Robb insieme a Jeyne per sfuggire alla vendetta dei Lannister.',
        en: 'Ser Raynald Westerling rides with [[robb-stark|Robb]], who has married his sister [[jeyne-westerling|Jeyne]], and comes with him to Riverrun with his mother, Lady Sybell, his uncle [[rolph-spicer|Ser Rolph]], and his younger sister and brother, Eleyna and Rollam. When the great hall has emptied, Robb presents the family to [[catelyn-stark|Catelyn]]. The Westerlings were Lannister vassals, and they came over to Robb with Jeyne to escape the Lannisters’ revenge.',
      },
    ),
    inBooks(
      [29, 193],
      { it: 'Lo stendardo del re', en: 'The king’s banner' },
      {
        it: 'Raynald è l’unico Westerling a cavalcare con [[robb-stark|Robb]] verso le Torri Gemelle, e porta lo stendardo del re accanto a Robb, a [[catelyn-stark|Catelyn]] e a [[edmure-tully|Edmure]]. [[ryman-frey|Ser Ryman Frey]], che esce loro incontro, è irritato perché la sorella di Raynald, la regina [[jeyne-westerling|Jeyne]], non è venuta. Alla porta [[grey-wind|Vento Grigio]] si rifiuta di andare avanti e ulula. Uno dei figli di lord Walder si offre di affidare il meta-lupo al maestro dei cani, ma Robb fa restare Raynald fuori con lui.',
        en: 'Raynald is the only Westerling to ride with [[robb-stark|Robb]] to the Twins, and he bears the king’s banner beside Robb, [[catelyn-stark|Catelyn]] and [[edmure-tully|Edmure]]. [[ryman-frey|Ser Ryman Frey]], who rides out to meet them, is angry that Raynald’s sister, Queen [[jeyne-westerling|Jeyne]], has not come. At the gatehouse [[grey-wind|Grey Wind]] will go no further and howls. One of Lord Walder’s sons offers to hand the direwolf to the master of hounds, but Robb has Raynald stay outside with him instead.',
      },
    ),
  ],
  'willem-lannister': [
    onScreen(
      [23, 164],
      { it: 'Ostaggio a Delta delle Acque', en: 'A hostage at Riverrun' },
      {
        it: 'Willem Lannister e il fratello [[martyn-lannister|Martyn]], scudieri di quattordici e quindici anni, sono stati catturati quando gli uomini di [[edmure-tully|Edmure Tully]] hanno respinto i Lannister ai guadi, e sono tenuti in una cella a Delta delle Acque. Edmure li considera prigionieri preziosi, ma [[robb-stark|Robb]] gli risponde che [[tywin-lannister|Tywin]] non ha smesso di combattere quando gli hanno preso il figlio, e i suoi nipoti non cambieranno nulla. [[talisa-maegyr|Talisa]] scende a medicare le loro ferite. Willem guarda in silenzio, mentre Martyn le chiede se Robb si trasformi davvero in lupo e mangi i suoi nemici.',
        en: 'Willem Lannister and his brother [[martyn-lannister|Martyn]], squires of fourteen and fifteen, were taken when [[edmure-tully|Edmure Tully]]’s men drove back the Lannisters at the fords, and are held in a cell at Riverrun. Edmure counts them as valuable captives, but [[robb-stark|Robb]] answers that [[tywin-lannister|Tywin]] did not stop fighting when his own son was taken, so his nephews will change nothing. [[talisa-maegyr|Talisa]] comes down to dress their wounds. Willem watches in silence while Martyn asks her whether Robb really turns into a wolf and eats his enemies.',
      },
    ),
    onScreen(
      [25, 164],
      { it: 'Un salvataggio?', en: 'A rescue?' },
      {
        it: 'Willem e [[martyn-lannister|Martyn]] si svegliano nella loro cella a Delta delle Acque sentendo grida e rumore di lotta dietro la porta. [[rickard-karstark|Lord Rickard Karstark]] fa irruzione con i suoi uomini, e una guardia muore cercando di fermarli. Willem chiede se sia un salvataggio, e gli uomini dei Karstark lo uccidono. Lord Karstark pugnala Martyn. I loro corpi vengono deposti davanti a [[robb-stark|Robb]], che dice che erano solo ragazzi, e che i figli di Karstark li ha uccisi [[jaime-lannister|Jaime]], non loro.',
        en: 'Willem and [[martyn-lannister|Martyn]] wake in their cell at Riverrun to shouting and fighting outside the door. [[rickard-karstark|Lord Rickard Karstark]] breaks in with his men, and a guard is killed trying to stop them. Willem asks whether this is a rescue, and the Karstark men kill him. Lord Karstark stabs Martyn. Their bodies are laid before [[robb-stark|Robb]], who says that they were only boys, and that Karstark’s sons were killed by [[jaime-lannister|Jaime]], not by them.',
      },
    ),
    inBooks(
      [25, 164],
      { it: 'Ucciso nella sua cella', en: 'Killed in his cell' },
      {
        it: 'Willem Lannister, uno scudiero fatto prigioniero insieme al cugino [[jaime-lannister|Jaime]] e tenuto a Delta delle Acque, è stato assassinato nella sua cella con l’altro prigioniero, Tion Frey. Dopo che [[catelyn-stark|Catelyn]] ha liberato Jaime, [[rickard-karstark|lord Karstark]], privato della vendetta per i due figli che Jaime gli ha ucciso, è andato a prendere i ragazzi con i suoi uomini, uccidendo due guardie. I due corpi vengono deposti davanti a [[robb-stark|Robb]] nella sala grande, e il [[greatjon-umber|Greatjon]] porta dentro lord Karstark e quattro dei suoi uomini, prigionieri.',
        en: 'Willem Lannister, a squire taken prisoner with his cousin [[jaime-lannister|Jaime]] and held at Riverrun, was murdered in his cell with his fellow captive, Tion Frey. After [[catelyn-stark|Catelyn]] set Jaime free, [[rickard-karstark|Lord Karstark]], robbed of his vengeance for the two sons Jaime killed, came for the boys with his men, killing two guards on the way. The two bodies are laid before [[robb-stark|Robb]] in the great hall, and the [[greatjon-umber|Greatjon]] brings in Lord Karstark and four of his men as prisoners.',
      },
    ),
  ],
  'martyn-lannister': [
    onScreen(
      [23, 164],
      { it: 'Le storie sul lupo', en: 'Tales of the wolf' },
      {
        it: 'Martyn Lannister e il fratello [[willem-lannister|Willem]], scudieri di quattordici e quindici anni, sono stati catturati quando gli uomini di [[edmure-tully|Edmure Tully]] hanno respinto i Lannister ai guadi, e sono tenuti in una cella a Delta delle Acque. [[talisa-maegyr|Talisa]] scende a medicare la mano ferita di Martyn. Lui le chiede se sia vero che [[robb-stark|Robb]] di notte si trasforma in lupo e mangia la carne dei suoi nemici. Talisa risponde di sì, ma non quella dei bambini, tranne con la luna piena. Chiede a una guardia se stanotte la luna è piena, poi rassicura il ragazzo spaventato: è al sicuro.',
        en: 'Martyn Lannister and his brother [[willem-lannister|Willem]], squires of fourteen and fifteen, were taken when [[edmure-tully|Edmure Tully]]’s men drove back the Lannisters at the fords, and are held in a cell at Riverrun. [[talisa-maegyr|Talisa]] comes down to dress Martyn’s wounded hand. He asks her whether it is true that [[robb-stark|Robb]] turns into a wolf at night and eats the flesh of his enemies. Talisa says yes, but not the flesh of children, except at the full moon. She asks a guard whether the moon is full tonight, then tells the frightened boy that he is safe.',
      },
    ),
    onScreen(
      [25, 164],
      { it: 'Solo uno scudiero', en: 'Only a squire' },
      {
        it: 'Martyn e [[willem-lannister|Willem]] si svegliano nella loro cella sentendo grida e rumore di lotta. [[rickard-karstark|Lord Rickard Karstark]] si apre la strada fino a loro con i suoi uomini, e gli uomini dei Karstark uccidono Willem. Martyn implora: è solo uno scudiero, non ha fatto niente. Lord Karstark non lo ascolta e lo pugnala al ventre. I due corpi vengono deposti davanti a [[robb-stark|Robb]], che fa impiccare gli uomini dei Karstark e decapita il loro signore.',
        en: 'Martyn and [[willem-lannister|Willem]] wake in their cell to shouting and fighting outside. [[rickard-karstark|Lord Rickard Karstark]] fights his way in with his men, and the Karstark men kill Willem. Martyn begs: he is only a squire, and has done nothing. Lord Karstark ignores him and stabs him in the belly with a dagger. The two bodies are laid before [[robb-stark|Robb]], who has the Karstark men hanged and beheads their lord.',
      },
    ),
  ],
  'lothar-frey': [
    inBooks(
      [60, 179],
      { it: 'Le condizioni di lord Walder', en: 'Lord Walder’s terms' },
      {
        it: 'Lothar Frey, uno dei figli di lord [[walder-frey|Walder Frey]], arriva a Delta delle Acque con il fratellastro [[walder-rivers|Walder Rivers]] per trattare con [[robb-stark|Robb]], che ha rotto la promessa di sposare una Frey. Come gesto verso la sua casata, Robb gli chiede di aiutare a spingere in acqua la barca funebre di [[hoster-tully|lord Hoster]]. A cena Lothar racconta a [[catelyn-stark|Catelyn]] che Grande Inverno è bruciata, che [[rodrik-cassel|ser Rodrik]] è morto e che il bastardo di [[roose-bolton|Roose Bolton]] ha salvato i sopravvissuti. Poi espone le condizioni del padre: Robb deve venire alle Torri Gemelle a scusarsi di persona, e [[edmure-tully|Edmure]] deve sposare subito [[roslin-frey|Roslin]].',
        en: 'Lothar Frey, one of Lord [[walder-frey|Walder Frey]]’s sons, comes to Riverrun with his half-brother [[walder-rivers|Walder Rivers]] to treat with [[robb-stark|Robb]], who broke his vow to marry a Frey. As a gesture to his house, Robb asks him to help launch [[hoster-tully|Lord Hoster]]’s funeral boat. At dinner Lothar tells [[catelyn-stark|Catelyn]] that Winterfell has burned, that [[rodrik-cassel|Ser Rodrik]] is dead, and that [[roose-bolton|Roose Bolton]]’s bastard saved the survivors. Then he gives his father’s terms: Robb must come to the Twins and apologise in person, and [[edmure-tully|Edmure]] must marry [[roslin-frey|Roslin]] at once.',
      },
    ),
    inBooks(
      [60, 193],
      { it: 'Alla porta delle Torri Gemelle', en: 'At the gatehouse' },
      {
        it: 'Quando l’esercito di [[robb-stark|Robb]] arriva alle Torri Gemelle per le nozze di [[edmure-tully|Edmure]], Lothar va incontro al re alla porta. Lì [[grey-wind|Vento Grigio]] si rifiuta di passare e ulula. Lothar dice che il meta-lupo deve avere paura dell’acqua, e si offre di affidarlo al maestro dei cani, ma Robb lo lascia fuori con [[raynald-westerling|ser Raynald]]. Lothar è cortese con Robb e con [[catelyn-stark|Catelyn]]. Dentro, suo padre accoglie Robb nella sala grande con insulti velati, accetta le sue scuse e offre agli ospiti pane e sale.',
        en: 'When [[robb-stark|Robb]]’s host reaches the Twins for [[edmure-tully|Edmure]]’s wedding, Lothar meets the king at the gatehouse. There [[grey-wind|Grey Wind]] will not go through, and howls. Lothar says that the direwolf must fear the water, and offers to hand him to the master of hounds, but Robb leaves him outside with [[raynald-westerling|Ser Raynald]]. Lothar is courteous to Robb and to [[catelyn-stark|Catelyn]]. Inside, his father receives Robb in his great hall with veiled insults, accepts his apology and offers his guests bread and salt.',
      },
    ),
  ],
  'walder-rivers': [
    inBooks(
      [60, 179],
      { it: 'Senza giri di parole', en: 'A soldier’s bluntness' },
      {
        it: 'Walder Rivers, figlio bastardo di lord [[walder-frey|Walder Frey]], guida la scorta di quaranta uomini che accompagna a Delta delle Acque il fratellastro [[lothar-frey|Lothar]], latore delle condizioni del padre per [[robb-stark|Robb]]. A cena Walder è un uomo duro e scontroso, che parla poco e bada soprattutto a carne e idromele. Quando [[edmure-tully|Edmure]] chiede di vedere [[roslin-frey|Roslin]] prima di accettare di sposarla, Walder risponde che deve accettarla subito, altrimenti l’offerta è ritirata. Robb ascolta le condizioni e congeda i due inviati.',
        en: 'Walder Rivers, Lord [[walder-frey|Walder Frey]]’s bastard son, commands the escort of forty that rides to Riverrun with his half-brother [[lothar-frey|Lothar]], who carries their father’s terms to [[robb-stark|Robb]]. At supper Walder is a harsh, sour man who speaks seldom and gives most of his attention to the meat and mead. When [[edmure-tully|Edmure]] asks to see [[roslin-frey|Roslin]] before he agrees to marry her, Walder answers that he must accept her now, or the offer is withdrawn. Robb hears the terms and dismisses the two envoys.',
      },
    ),
  ],
  'roslin-frey': [
    onScreen(
      [26, 179],
      { it: 'Il prezzo di un’alleanza', en: 'The price of an alliance' },
      {
        it: 'Per attaccare Castel Granito [[robb-stark|Robb]] ha di nuovo bisogno degli uomini di lord [[walder-frey|Walder Frey]], e due figli di lord Walder arrivano a Delta delle Acque con le condizioni del padre. Vuole delle scuse formali da Robb, Harrenhal con tutte le sue terre e rendite, e un matrimonio: [[edmure-tully|Edmure Tully]] deve sposare Roslin, una delle sue figlie, e subito, perché a lord Walder sono passati i fidanzamenti lunghi. Edmure non vuole sposare una donna che non ha mai visto, ma alla fine cede.',
        en: 'To attack Casterly Rock, [[robb-stark|Robb]] needs Lord [[walder-frey|Walder Frey]]’s men again, and two of Lord Walder’s sons come to Riverrun with their father’s terms. He wants a formal apology from Robb, Harrenhal with all its lands and incomes, and a marriage: [[edmure-tully|Edmure Tully]] must wed Roslin, one of his daughters, and at once, since Lord Walder has gone off long engagements. Edmure does not want to marry a woman he has never met, but in the end he gives way.',
      },
    ),
    inBooks(
      [26, 179],
      { it: 'Un carattere gentile', en: 'A gentle nature' },
      {
        it: 'Lord [[walder-frey|Walder Frey]] manda due figli a Delta delle Acque con le sue condizioni per una nuova alleanza con [[robb-stark|Robb]], che ha rotto la promessa di sposare una Frey. Robb deve venire alle Torri Gemelle a scusarsi di persona, ed [[edmure-tully|Edmure]] deve sposare subito Roslin. È la figlia più giovane di lord Walder e della sua sesta moglie, lady Bethany Rosby, spiega suo fratello, ha un carattere gentile e un talento per la musica. Edmure chiede di vederla in viso prima, ma gli rispondono che deve accettarla subito, o l’offerta sarà ritirata.',
        en: 'Lord [[walder-frey|Walder Frey]] sends two of his sons to Riverrun with his terms for a new alliance with [[robb-stark|Robb]], who broke his vow to marry a Frey. Robb must come to the Twins to apologise in person, and [[edmure-tully|Edmure]] must marry Roslin at once. She is Lord Walder’s youngest daughter by his sixth wife, Lady Bethany Rosby, her brother says, with a gentle nature and a gift for music. Edmure asks to see her face first, but he is told to accept her now, or the offer will be withdrawn.',
      },
    ),
    inBooks(
      [29, 193],
      { it: 'La più bella', en: 'The fairest of the Freys' },
      {
        it: 'Quando [[robb-stark|Robb]] arriva alle Torri Gemelle e si scusa con lord [[walder-frey|Walder]] nella sua sala grande, Roslin viene condotta davanti al suo promesso sposo, [[edmure-tully|Edmure]]. È di gran lunga la più bella dei figli di lord Walder. Dopo le presentazioni [[catelyn-stark|Catelyn]] chiede qualcosa da mangiare, e lord Walder offre pane e sale, accogliendo gli ospiti alla sua tavola.',
        en: 'When [[robb-stark|Robb]] arrives at the Twins and apologises to Lord [[walder-frey|Walder]] in his great hall, Roslin is brought out to meet her betrothed, [[edmure-tully|Edmure]]. She is by far the most beautiful of Lord Walder’s children. After the introductions [[catelyn-stark|Catelyn]] asks for food, and Lord Walder offers bread and salt, welcoming his guests to his table.',
      },
    ),
    onScreen(
      [29, 195],
      { it: 'Il velo', en: 'The veil' },
      {
        it: 'Alle Torri Gemelle [[edmure-tully|Edmure]] osserva nervoso le figlie di lord [[walder-frey|Walder]], cercando di indovinare quale sarà sua moglie. Alla cerimonia lord Walder solleva il velo di Roslin, ed è una bellezza, con gran sollievo di Edmure. Lei lancia uno sguardo a [[robb-stark|Robb]]. Al banchetto lei ed Edmure vanno d’accordo, finché lord Walder e Robb chiamano la cerimonia della messa a letto e Roslin viene portata nella camera nuziale. Dopo che se n’è andata, le porte si chiudono e comincia il massacro degli Stark.',
        en: 'At the Twins, [[edmure-tully|Edmure]] nervously eyes Lord [[walder-frey|Walder]]’s daughters, trying to guess which is to be his wife. At the ceremony Lord Walder lifts Roslin’s veil, and she is a beauty, to Edmure’s relief. She glances at [[robb-stark|Robb]]. At the feast she and Edmure get along well, until Lord Walder and Robb call for the bedding and Roslin is carried off to the bridal chamber. After she has gone, the doors close and the slaughter of the Starks begins.',
      },
    ),
    inBooks(
      [29, 195],
      { it: 'In lacrime', en: 'Tears at the feast' },
      {
        it: 'Roslin sposa [[edmure-tully|Edmure]] alle Torri Gemelle. Al banchetto senza allegria che segue, Edmure è tutto per la sposa, mentre i tamburi rimbombano nella sala. Quando lord [[walder-frey|Walder]] chiama la cerimonia della messa a letto, il [[greatjon-umber|Greatjon]] porta Roslin in lacrime nella camera nuziale. Più tardi [[catelyn-stark|Catelyn]] capisce perché piangeva: il massacro degli uomini del Nord comincia appena gli sposi se ne sono andati.',
        en: 'Roslin is married to [[edmure-tully|Edmure]] at the Twins. At the joyless feast that follows, Edmure dotes on his bride while drums pound in the hall. When Lord [[walder-frey|Walder]] calls for the bedding, the [[greatjon-umber|Greatjon]] carries the weeping Roslin to the bridal chamber. Later [[catelyn-stark|Catelyn]] understands why she was crying: the slaughter of the northmen begins once the bride and groom are gone.',
      },
    ),
  ],
  'ryman-frey': [
    inBooks(
      [29, 193],
      { it: 'Senza la regina', en: 'No queen' },
      {
        it: 'Ser Ryman Frey, nipote di lord [[walder-frey|Walder]], esce dalle Torri Gemelle con tre dei suoi figli incontro all’esercito di [[robb-stark|Robb]], che arriva per le nozze di [[edmure-tully|Edmure]]. Quando si avvicinano, [[grey-wind|Vento Grigio]] ringhia e balza in avanti, e il cavallo di uno dei figli lo disarciona. Ryman è irritato perché la regina [[jeyne-westerling|Jeyne]] non è con loro. [[catelyn-stark|Catelyn]] porge le sue scuse, ma uno dei figli avverte che lord Walder ne sarà scontento. Le stanze sono pronte per Robb e i suoi lord, mentre l’esercito dovrà passare il ponte e accamparsi con gli uomini dei Frey e di [[roose-bolton|Roose Bolton]].',
        en: 'Ser Ryman Frey, Lord [[walder-frey|Walder]]’s grandson, rides out from the Twins with three of his sons to meet [[robb-stark|Robb]]’s host as it comes for [[edmure-tully|Edmure]]’s wedding. As they draw near, [[grey-wind|Grey Wind]] growls and leaps forward, and one son’s horse throws him. Ryman is angry that Queen [[jeyne-westerling|Jeyne]] is not with them. [[catelyn-stark|Catelyn]] offers her apologies, but one of the sons warns that Lord Walder will be displeased. Rooms are ready for Robb and his lords, but the army is to cross the bridge and camp with the men of the Freys and of [[roose-bolton|Roose Bolton]].',
      },
    ),
    inBooks(
      [29, 195],
      { it: 'L’ascia di Ryman', en: 'Ryman’s axe' },
      {
        it: 'Al banchetto di nozze Ryman siede accanto a [[catelyn-stark|Catelyn]], e suda mentre beve. Le conferma che Olyvar e Alesander Frey, amici degli Stark, non sono alle nozze, poi esce barcollando dalla sala. Quando i musici si rivelano balestrieri, Ryman rientra dalla porta in armatura, alla testa di uomini dei Frey armati di lunghe asce. [[dacey-mormont|Dacey Mormont]] corre verso quella porta, e lui le pianta l’ascia nel ventre. Quando Catelyn punta un pugnale alla gola di [[aegon-frey|Campanello]], Ryman e uno dei suoi figli le girano alle spalle.',
        en: 'At the wedding feast Ryman sits beside [[catelyn-stark|Catelyn]], sweating as he drinks. He confirms that Olyvar and Alesander Frey, who are friendly to the Starks, are not at the wedding, then staggers out of the hall. When the musicians turn out to be crossbowmen, Ryman comes back through the door in armour, at the head of Frey men-at-arms with longaxes. [[dacey-mormont|Dacey Mormont]] is running for that door, and he sinks his axe into her belly. When Catelyn holds a dagger to [[aegon-frey|Jinglebell]]’s throat, Ryman and one of his sons circle behind her.',
      },
    ),
  ],
  'aegon-frey': [
    inBooks(
      [29, 195],
      { it: 'Un figlio per un figlio', en: 'A son for a son' },
      {
        it: 'Aegon Frey, detto Campanello, è un nipote di lord [[walder-frey|Walder]] dalla mente semplice. Quando [[robb-stark|Robb]] arriva alle Torri Gemelle, lord Walder lo fa stare presente con una corona da giullare, cosa che [[catelyn-stark|Catelyn]] prende per un insulto. Robb lo saluta con gentilezza e loda il suo defunto padre, ser [[stevron-frey|Stevron]]. Al banchetto di nozze Campanello saltella e ruba il cibo dai piatti degli ospiti. Quando comincia il massacro, Catelyn lo afferra, gli punta un pugnale alla gola e offre la sua vita per quella di Robb: un figlio per un figlio. Lord Walder risponde che è solo un nipote, e che non è mai servito a molto. Quando Robb viene ucciso, Catelyn taglia la gola a Campanello.',
        en: 'Aegon Frey, called Jinglebell, is a halfwit grandson of Lord [[walder-frey|Walder]]. When [[robb-stark|Robb]] arrives at the Twins, Lord Walder has him present in a fool’s crown, which [[catelyn-stark|Catelyn]] takes as an insult. Robb greets him kindly and praises his late father, Ser [[stevron-frey|Stevron]]. At the wedding feast Jinglebell prances and steals food from the guests’ plates. When the slaughter begins, Catelyn seizes him, puts a dagger to his throat and offers his life for Robb’s: a son for a son. Lord Walder answers that he is only a grandson, and never was much use. When Robb is killed, Catelyn cuts Jinglebell’s throat.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
