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
 *
 * The Wall and beyond cast (#1664) follows. The show's wildlings are
 * Tormund's band and Orell; the books' are Styr's Thenns and Jarl's raiders,
 * with Dalla and Val in Mance's tent, and the books' mutineers at Craster's
 * Keep are Chett's plotters. A show story sits at the Jon chapter its
 * episode adapts (Jon I, 151, for 21 and 22; Jon II, 159, for 23; Jon III,
 * 170, for 25; Jon IV, 174, for 26; Jon V, 185, for 27 and 29). A book story
 * sits at the episode that adapts its chapter (21 for the prologue and Jon
 * I, 23 for Jon II, 24 for Samwell II, 25 for Jon III, 26 for Jon IV, 29 for
 * Jon V), or at the owner's show gate: Tormund's open at 23. Orell is dead
 * in the books from his gate, so his book story tells his eagle.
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
  // The Wall and beyond (#1664).
  'mance-rayder': [
    onScreen(
      [21, 151],
      { it: 'Per chi combatte per i vivi', en: 'For the living' },
      {
        it: 'Nell’accampamento dei bruti Jon Snow si inginocchia davanti a un uomo grosso e barbuto e lo chiama “Vostra Grazia”: tutti scoppiano a ridere. Mance Rayder è un uomo qualunque seduto in un angolo. Si presenta e dice a [[jon-snow|Jon]] di alzarsi, perché tra il popolo libero nessuno si inginocchia. È contento che Jon abbia ucciso [[qhorin-halfhand|Qhorin il Monco]], che un tempo era suo confratello. Chiede a Jon perché voglia unirsi a loro. Jon racconta di aver visto [[craster|Craster]] lasciare un figlio neonato nel bosco a una creatura, e che il lord comandante lo sapeva: vuole combattere per i vivi. Mance gli dice di procurarsi un mantello nuovo.',
        en: 'In the wildling camp, Jon Snow kneels to a big bearded man and calls him “Your Grace”, and everyone bursts out laughing. Mance Rayder is an unassuming man sitting in a corner. He introduces himself and tells [[jon-snow|Jon]] to stand, because among the free folk no one kneels. He is glad that Jon killed [[qhorin-halfhand|Qhorin Halfhand]], who was his brother once. He asks Jon why he wants to join them. Jon tells him he saw [[craster|Craster]] leave a newborn son in the woods for a creature, and that the Lord Commander knew: he wants to fight for the living. Mance tells him to get a new cloak.',
      },
    ),
    inBooks(
      [21, 151],
      { it: 'Il cantore nella tenda', en: 'The singer in the tent' },
      {
        it: 'La banda del [[lord-of-bones|Lord delle Ossa]] porta Jon Snow nella tenda del Re oltre la Barriera. [[jon-snow|Jon]] scambia il Magnar di Thenn per il re, ma il re è l’uomo dai capelli grigi che suona il liuto e canta. Mance Rayder presenta i suoi: [[styr|Styr]], [[dalla|Dalla]], che aspetta un figlio, sua sorella [[val|Val]] e [[jarl|Jarl]], l’amante di lei. Da solo con Jon, Mance racconta di averlo già visto due volte a Grande Inverno, l’ultima travestito da cantore alla festa di re [[robert-baratheon|Robert]]. Ha disertato quando i Guardiani della notte gli hanno sostituito il mantello che una vecchia dei bruti gli aveva rammendato con la seta rossa. Jon gli ricorda dove sedeva lui, il bastardo, a quella festa. Mance risponde che gli troveranno un mantello nuovo.',
        en: 'The [[lord-of-bones|Lord of Bones]]’s band brings Jon Snow to the tent of the King-Beyond-the-Wall. [[jon-snow|Jon]] takes the Magnar of Thenn for the king, but the king is the grey-haired man playing the lute and singing. Mance Rayder introduces his companions: [[styr|Styr]], the pregnant [[dalla|Dalla]], her sister [[val|Val]] and Val’s lover [[jarl|Jarl]]. Alone with Jon, Mance says he has seen him twice at Winterfell, the second time disguised as a singer at King [[robert-baratheon|Robert]]’s feast. He deserted after the Night’s Watch replaced the cloak an old wildling woman had mended for him with scarlet silk. Jon reminds him where he, the bastard, was seated at that feast. Mance answers that they will find him a new cloak.',
      },
    ),
    onScreen(
      [22, 151],
      { it: 'Novanta clan', en: 'Ninety clans' },
      {
        it: 'In marcia verso sud con il suo esercito, Mance spiega a [[jon-snow|Jon]] che i bruti sono novanta clan diversi, che parlano sette lingue e hanno molte rivalità tra loro. Li ha uniti dicendo loro la verità: se restano a nord della Barriera, moriranno tutti. Poi porta Jon da uno dei suoi esploratori, [[orell|Orell]], seduto con gli occhi rovesciati mentre un’aquila gli vola sopra. È un warg, spiega Mance, uno che entra nella mente di un animale e vede quello che vede lui. Gli chiede cosa ha visto, e Orell risponde: il Pugno dei Primi Uomini, e molti corvi morti.',
        en: 'Marching south with his host, Mance explains to [[jon-snow|Jon]] that the wildlings are some ninety clans who speak seven languages and have many rivalries. He united them by telling them the truth: if they stay north of the Wall, they will all die. Then he takes Jon to one of his scouts, [[orell|Orell]], who sits with his eyes rolled back while an eagle circles above him. He is a warg, Mance explains, a man who can enter an animal’s mind and see what it sees. He asks what Orell has seen, and Orell answers: the Fist of the First Men, and many dead crows.',
      },
    ),
    onScreen(
      [23, 159],
      { it: 'Sempre artisti', en: 'Always the artists' },
      {
        it: 'Al Pugno dei Primi Uomini Mance guarda i cavalli morti dei Guardiani della notte, disposti a spirale: gli Estranei, dice, sono sempre artisti. Dei trecento confratelli di cui parla [[jon-snow|Jon]] non resta nessun corpo. Mance ammette che il lord comandante può essere scappato, ma i morti del Pugno ora servono gli Estranei. Poi ordina a [[tormund|Tormund]] di prendere venti uomini, scalare la Barriera e attaccare Castello Nero alle spalle quando Mance accenderà il fuoco più grande che il Nord abbia mai visto. Con loro manda Jon, che conosce il castello. Se si rivela falso, Tormund può buttarlo giù dalla Barriera.',
        en: 'At the Fist of the First Men, Mance looks at the dead horses of the Night’s Watch, laid out in a spiral: the White Walkers, he says, are always the artists. Of the three hundred brothers [[jon-snow|Jon]] speaks of, no body is left. Mance allows that the Lord Commander may have escaped, but the dead of the Fist now serve the White Walkers. Then he orders [[tormund|Tormund]] to take twenty men, climb the Wall and attack Castle Black from behind when Mance lights the biggest fire the North has ever seen. He sends Jon with them, since Jon knows the castle. If he proves false, Tormund can throw him off the Wall.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'Domande al Pugno', en: 'Questions at the Fist' },
      {
        it: 'Mance fa portare di nuovo [[jon-snow|Jon]] davanti a sé, questa volta al Pugno dei Primi Uomini, tra cavalli morti e sangue gelato ma senza un corpo umano. Gli chiede quanti uomini erano lì e chi li guidava. Jon teme che una bugia gli costi la vita e dice la verità: trecento, sotto [[jeor-mormont|Jeor Mormont]]. [[styr|Styr]] e il [[lord-of-bones|Lord delle Ossa]] non si fidano di lui, ma [[ygritte|Ygritte]] lo salva dicendo che sono amanti. Mance manda Jon e Ygritte con Styr e [[jarl|Jarl]] a scalare la Barriera, perché Styr si serva di quello che Jon sa dei Guardiani. Lui guiderà il resto dell’esercito verso sud.',
        en: 'Mance has [[jon-snow|Jon]] brought before him again, this time at the Fist of the First Men, among dead horses and frozen blood but no human bodies. He asks how many men were there and who led them. Jon fears that a lie will cost him his life and tells the truth: three hundred, under [[jeor-mormont|Jeor Mormont]]. [[styr|Styr]] and the [[lord-of-bones|Lord of Bones]] do not trust him, but [[ygritte|Ygritte]] saves him by saying they are lovers. Mance sends Jon and Ygritte with Styr and [[jarl|Jarl]] to climb the Wall, so that Styr can use what Jon knows of the Watch. He will lead the rest of the host south.',
      },
    ),
  ],
  'tormund': [
    inBooks(
      [23, 151],
      { it: 'Tormund Veleno dei Giganti', en: 'Tormund Giantsbane' },
      {
        it: 'Tormund è nella tenda di [[mance-rayder|Mance Rayder]], nella valle del Fiumelatte, quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Jon scambia il Magnar di Thenn per il re, finché il cantore con il liuto non si rivela Mance. Il re presenta a Jon i suoi compagni, e tra loro Tormund Veleno dei Giganti. Il Lord delle Ossa non si fida del corvo, ma [[ygritte|Ygritte]] spiega che è un disertore e che ha ucciso [[qhorin-halfhand|Qhorin il Monco]]. Mance vuole parlare con Jon da solo.',
        en: 'Tormund is in [[mance-rayder|Mance Rayder]]’s tent in the valley of the Milkwater when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Jon takes the Magnar of Thenn for the king, until the singer with the lute turns out to be Mance. The king introduces his companions to Jon, Tormund Giantsbane among them. The Lord of Bones does not trust the crow, but [[ygritte|Ygritte]] explains that he is a deserter who killed [[qhorin-halfhand|Qhorin Halfhand]]. Mance wishes to speak with Jon alone.',
      },
    ),
    onScreen(
      [23, 159],
      { it: 'Venti uomini oltre la Barriera', en: 'Twenty men over the Wall' },
      {
        it: 'Nell’accampamento dei bruti [[jon-snow|Jon Snow]] si era inginocchiato davanti a Tormund scambiandolo per il re, tra le risate di tutti. Al Pugno dei Primi Uomini, davanti ai cavalli morti dei Guardiani della notte, [[mance-rayder|Mance]] ordina a Tormund di prendere venti uomini, scalare la Barriera e attaccare Castello Nero alle spalle. Il segnale sarà un grande fuoco acceso da Mance. Tormund deve portare con sé Jon, che conosce il castello: se Jon si rivela falso, Tormund può buttarlo giù dalla Barriera.',
        en: 'In the wildling camp, [[jon-snow|Jon Snow]] knelt to Tormund, taking him for the king, as everyone laughed. At the Fist of the First Men, by the dead horses of the Night’s Watch, [[mance-rayder|Mance]] orders Tormund to take twenty men, climb the Wall and attack Castle Black from behind. The signal will be a great fire lit by Mance. Tormund is to take Jon with him, since Jon knows the castle: if Jon proves false, Tormund can throw him off the Wall.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'Storie esagerate', en: 'Tall tales' },
      {
        it: 'Lungo il Fiumelatte [[jon-snow|Jon]] e [[ygritte|Ygritte]] lasciano la banda del [[lord-of-bones|Lord delle Ossa]] e passano a quella di Tormund. Tormund parla con il capo dei giganti e racconta a Jon storie esagerate su sé stesso. Gli consiglia di andare a letto con Ygritte. Quando i suoi uomini cantano dell’ultimo dei giganti, Ygritte piange. Alla fine della canzone arriva il Lord delle Ossa, che porta via Jon per condurlo da [[mance-rayder|Mance]] al Pugno dei Primi Uomini.',
        en: 'Along the Milkwater, [[jon-snow|Jon]] and [[ygritte|Ygritte]] leave the [[lord-of-bones|Lord of Bones]]’s band and join Tormund’s. Tormund speaks with the leader of the giants and tells Jon tall tales about himself. He advises Jon to sleep with Ygritte. When his men sing of the last of the giants, Ygritte weeps. As the song ends the Lord of Bones arrives, to take Jon to [[mance-rayder|Mance]] at the Fist of the First Men.',
      },
    ),
    onScreen(
      [25, 170],
      { it: 'Le budella dalla gola', en: 'Guts through the throat' },
      {
        it: 'Tormund guida i venti bruti mandati avanti a scalare la Barriera, e [[jon-snow|Jon Snow]] è con loro. Mentre Jon e [[ygritte|Ygritte]] raccolgono legna, [[orell|Orell]] lo interroga sulle pattuglie dei Guardiani della notte e sui castelli presidiati. Minacciato da Orell, Jon dice che a Castello Nero ci sono mille uomini. Tormund gli dice che gli piace. Ma se sta mentendo, aggiunge, gli strapperà le budella dalla gola.',
        en: 'Tormund leads the twenty wildlings sent ahead to climb the Wall, and [[jon-snow|Jon Snow]] is with them. While Jon and [[ygritte|Ygritte]] gather firewood, [[orell|Orell]] questions him about the patrols of the Night’s Watch and the castles it still mans. Threatened by Orell, Jon says there are a thousand men at Castle Black. Tormund tells Jon that he likes him. But if he is lying, he adds, he will rip his guts out through his throat.',
      },
    ),
    onScreen(
      [26, 174],
      { it: 'Sulla corda di Orell', en: 'On Orell’s rope' },
      {
        it: 'La banda di Tormund si accampa ai piedi della Barriera e comincia a scalarla. Durante la salita un colpo di [[ygritte|Ygritte]] apre una grossa crepa nel ghiaccio, e una lastra si stacca portando alla morte diversi bruti. Ygritte e [[jon-snow|Jon]] restano appesi alla corda che li lega a Tormund e a [[orell|Orell]]. Il loro peso trascina giù Tormund, così Orell comincia a tagliare la corda. Jon si sposta di lato e pianta un uncino nel ghiaccio, salvando sé stesso e Ygritte. La banda raggiunge la cima.',
        en: 'Tormund’s band makes camp at the foot of the Wall and begins to climb. On the way up a blow from [[ygritte|Ygritte]] opens a great crack in the ice, and a sheet of it breaks away, carrying several wildlings to their deaths. Ygritte and [[jon-snow|Jon]] are left hanging from the rope that ties them to Tormund and [[orell|Orell]]. Their weight is dragging Tormund down, so Orell begins to cut the rope. Jon swings to one side and plants a hook in the ice, saving himself and Ygritte. The band reaches the top.',
      },
    ),
    onScreen(
      [29, 185],
      { it: 'Il vecchio allevatore', en: 'The old horse breeder' },
      {
        it: 'A sud della Barriera la banda trova un vecchio che alleva cavalli per i Guardiani della notte. Tormund e [[orell|Orell]] vogliono ucciderlo perché non dia l’allarme. [[jon-snow|Jon]] lo avverte e il vecchio scappa, ma viene ripreso. Tormund sta per ucciderlo, quando Orell gli dice di farlo fare a Jon, per metterlo alla prova. Jon non ci riesce, e [[ygritte|Ygritte]] uccide il vecchio con una freccia. Ora Tormund sa da che parte sta Jon e ordina ai suoi di ucciderlo, tenendo ferma Ygritte che vuole aiutarlo. Jon uccide Orell e fugge a cavallo.',
        en: 'South of the Wall the band finds an old man who breeds horses for the Night’s Watch. Tormund and [[orell|Orell]] want to kill him so that he cannot raise the alarm. [[jon-snow|Jon]] warns him and the old man runs, but he is caught. Tormund moves to kill him, until Orell tells him to make Jon do it, as a test. Jon cannot, and [[ygritte|Ygritte]] kills the old man with an arrow. Now sure where Jon’s loyalty lies, Tormund orders his men to kill him, holding back Ygritte when she tries to help. Jon kills Orell and escapes on a horse.',
      },
    ),
  ],
  'orell': [
    onScreen(
      [22, 151],
      { it: 'Il warg', en: 'The warg' },
      {
        it: 'Orell è uno degli esploratori di [[mance-rayder|Mance Rayder]]. Quando Mance gli porta [[jon-snow|Jon Snow]], Orell è seduto in silenzio con gli occhi rovesciati, mentre un’aquila gira in cerchio sopra di lui. Mance spiega che è un warg: può entrare nella mente di un animale, vedere quello che vede e guidarne le azioni. [[ygritte|Ygritte]] si stupisce che Jon non sappia cosa sia. Orell manda i suoi animali a esplorare per miglia davanti all’esercito. Quando Mance gli chiede cosa ha visto, risponde: il Pugno dei Primi Uomini, e molti corvi morti.',
        en: 'Orell is one of [[mance-rayder|Mance Rayder]]’s scouts. When Mance brings [[jon-snow|Jon Snow]] to him, Orell sits silently with his eyes rolled back while an eagle circles above him. Mance explains that he is a warg: he can enter an animal’s mind, see what it sees and steer what it does. [[ygritte|Ygritte]] is surprised that Jon does not know what a warg is. Orell sends his animals to scout for miles ahead of the host. Asked what he has seen, he answers: the Fist of the First Men, and many dead crows.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'L’aquila', en: 'The eagle' },
      {
        it: 'Orell era il bruto di guardia nel Passo Skirling che [[jon-snow|Jon Snow]] ha abbattuto accanto al fuoco, mentre la sua mente era nella sua aquila. Una parte di lui è rimasta nell’uccello, che odia Jon. Ora Jon marcia con i bruti lungo il Fiumelatte, insieme a [[ygritte|Ygritte]], che era di guardia con Orell nel passo ed è stata presa viva. Mentre la banda di [[tormund|Tormund]] finisce una canzone, l’aquila che un tempo era Orell piomba su Jon e gli riga il viso con gli artigli. Subito dopo arriva il [[lord-of-bones|Lord delle Ossa]] per portare Jon da [[mance-rayder|Mance]].',
        en: 'Orell was the wildling watcher in the Skirling Pass whom [[jon-snow|Jon Snow]] cut down by the fire while his mind was in his eagle. Part of him stayed in the bird, which hates Jon. Now Jon marches with the wildlings along the Milkwater, with [[ygritte|Ygritte]], who kept watch with Orell in the pass and was taken alive. As [[tormund|Tormund]]’s band finishes a song, the eagle that was once Orell swoops on Jon and rakes his face with its talons. Then the [[lord-of-bones|Lord of Bones]] arrives to take Jon to [[mance-rayder|Mance]].',
      },
    ),
    onScreen(
      [25, 170],
      { it: 'Diciannove castelli', en: 'Nineteen castles' },
      {
        it: 'In marcia con la banda di [[tormund|Tormund]], Orell interroga [[jon-snow|Jon]] mentre lui e [[ygritte|Ygritte]] raccolgono legna. Con gli occhi della sua aquila ha visto pattuglie sulla Barriera e vuole sapere quanto spesso passano. Jon risponde che vanno in quattro, due costruttori e due ranger, ma a intervalli che cambiano. Orell sa che i castelli lungo la Barriera sono diciannove e chiede quanti sono presidiati. Jon dice tre: Castello Nero, Forte Orientale e la Torre delle Ombre. Minacciato, aggiunge che a Castello Nero ci sono mille uomini.',
        en: 'Marching with [[tormund|Tormund]]’s band, Orell questions [[jon-snow|Jon]] while he and [[ygritte|Ygritte]] gather firewood. Through his eagle’s eyes he has seen patrols on top of the Wall, and he wants to know how often they pass. Jon says they go in fours, two builders and two rangers, but at times that change. Orell knows there are nineteen castles along the Wall and asks how many are manned. Jon says three: Castle Black, Eastwatch and the Shadow Tower. Under threat, he adds that there are a thousand men at Castle Black.',
      },
    ),
    onScreen(
      [26, 174],
      { it: 'La corda tagliata', en: 'The cut rope' },
      {
        it: 'Orell scala la Barriera legato alla stessa corda di [[tormund|Tormund]], [[jon-snow|Jon]] e [[ygritte|Ygritte]]. Quando un colpo di Ygritte spacca il ghiaccio e una lastra si stacca, lei e Jon restano appesi nel vuoto. Il loro peso trascina giù Tormund, e Orell decide che così non si può salire: comincia a tagliare la corda. Jon se ne accorge, si sposta di lato appena in tempo e pianta un uncino nel ghiaccio, salvando sé stesso e Ygritte. Tutti raggiungono la cima.',
        en: 'Orell climbs the Wall on the same rope as [[tormund|Tormund]], [[jon-snow|Jon]] and [[ygritte|Ygritte]]. When a blow from Ygritte cracks the ice and a sheet of it breaks away, she and Jon are left hanging in the air. Their weight is dragging Tormund down, and Orell decides they cannot go on like this: he begins to cut the rope. Jon sees it, swings to one side just in time and plants a hook in the ice, saving himself and Ygritte. They all reach the top.',
      },
    ),
    onScreen(
      [27, 185],
      { it: 'Un uomo migliore', en: 'A better man' },
      {
        it: 'In marcia verso Castello Nero, [[jon-snow|Jon]] affronta Orell per aver tagliato la corda sulla Barriera, rischiando di uccidere lui e [[ygritte|Ygritte]]. Orell risponde che Ygritte non se ne lamenta: è una bruta e ha capito che andava fatto. Per questo, aggiunge, Jon non riuscirà mai a tenersela. Più tardi, nel bosco, Orell dice a Ygritte che sarebbe un uomo migliore per lei di Jon, e torna a dire che di Jon non si fida.',
        en: 'On the march to Castle Black, [[jon-snow|Jon]] confronts Orell for cutting the rope on the Wall and nearly killing him and [[ygritte|Ygritte]]. Orell answers that Ygritte does not complain: she is a wildling, and she understood that it had to be done. That, he adds, is why Jon will never keep her. Later, in the woods, Orell tells Ygritte that he would be a better man for her than Jon, and says again that he does not trust Jon.',
      },
    ),
    onScreen(
      [29, 185],
      { it: 'L’ultimo volo', en: 'The last flight' },
      {
        it: 'A sud della Barriera Orell vuole uccidere il vecchio che alleva cavalli per i Guardiani della notte, perché non dia l’allarme. Quando il vecchio viene preso, dice a [[tormund|Tormund]] di farlo uccidere da [[jon-snow|Jon]], per metterlo alla prova. Jon non ci riesce, e [[ygritte|Ygritte]] uccide il vecchio con una freccia. Tormund ordina di uccidere Jon, e Orell si batte con lui fino alla morte. Jon lo uccide. Con le ultime forze Orell entra nella sua aquila, che piomba su Jon e gli artiglia il viso prima che lui riesca a scacciarla.',
        en: 'South of the Wall, Orell wants to kill the old man who breeds horses for the Night’s Watch, so that he cannot raise the alarm. When the old man is caught, he tells [[tormund|Tormund]] to have [[jon-snow|Jon]] kill him, as a test. Jon cannot, and [[ygritte|Ygritte]] kills the old man with an arrow. Tormund orders Jon killed, and Orell fights him to the death. Jon kills him. With his last strength Orell wargs into his eagle, which swoops on Jon and claws his face before he beats it off.',
      },
    ),
  ],
  'styr': [
    inBooks(
      [21, 151],
      { it: 'Scambiato per il re', en: 'Taken for the king' },
      {
        it: 'Quando la banda del [[lord-of-bones|Lord delle Ossa]] porta [[jon-snow|Jon Snow]] nella tenda di [[mance-rayder|Mance Rayder]], Jon scambia Styr per il re e lo chiama “Vostra Grazia”. Il re è invece il cantore con il liuto, che presenta Styr come il Magnar di Thenn, insieme agli altri suoi compagni. Jon dice di aver disertato i Guardiani della notte, e [[ygritte|Ygritte]] aggiunge che ha ucciso [[qhorin-halfhand|Qhorin il Monco]]. Styr diffida di lui.',
        en: 'When the [[lord-of-bones|Lord of Bones]]’s band brings [[jon-snow|Jon Snow]] into [[mance-rayder|Mance Rayder]]’s tent, Jon takes Styr for the king and calls him “Your Grace”. The king is the singer with the lute instead, who introduces Styr as the Magnar of Thenn, along with his other companions. Jon claims to have deserted the Night’s Watch, and [[ygritte|Ygritte]] adds that he killed [[qhorin-halfhand|Qhorin Halfhand]]. Styr is wary of him.',
      },
    ),
    inBooks(
      [25, 170],
      { it: 'Cento Thenn', en: 'A hundred Thenns' },
      {
        it: 'Al Pugno dei Primi Uomini [[mance-rayder|Mance]] ha mandato Styr e [[jarl|Jarl]] a scalare la Barriera e prendere Castello Nero alle spalle, con [[jon-snow|Jon]], perché Styr si serva di quello che sa dei Guardiani. Styr ha cento Thenn, cinque volte gli uomini di Jarl. Il comando è diviso, ma Styr non lo accetta e spesso agisce da unico capo. Nella banda c’è anche [[ygritte|Ygritte]], che ha salvato Jon. In una grotta vicino alla Barriera, lui e Jarl costringono Jon a parlare delle pattuglie, e scelgono di salire dove una collina si appoggia al muro di ghiaccio.',
        en: 'At the Fist of the First Men, [[mance-rayder|Mance]] sent Styr and [[jarl|Jarl]] to climb the Wall and take Castle Black from behind, with [[jon-snow|Jon]], so that Styr could use what Jon knows of the Watch. Styr has a hundred Thenns, five times Jarl’s men. The command is shared, but Styr resents it and often acts as sole leader. [[ygritte|Ygritte]], who saved Jon, is in the band too. In a cave near the Wall, he and Jarl force Jon to tell them about the patrols, and they choose to climb where a hill rests against the ice.',
      },
    ),
    inBooks(
      [29, 185],
      { it: 'Il vecchio sul lago', en: 'The old man by the lake' },
      {
        it: 'Dopo la scalata, in cui [[jarl|Jarl]] è precipitato, Styr guida i bruti sopravvissuti a sud della Barriera, e diffida di [[ygritte|Ygritte]], che difende Jon. A Corona della Regina, un villaggio sulle rive di un lago, i Thenn catturano un vecchio accampato tra le case in rovina. Styr ordina a [[jon-snow|Jon]] di ucciderlo. Jon esita, e Ygritte taglia la gola al vecchio con il pugnale. Mentre Styr dà ordini ai suoi nella Lingua Antica, un meta-lupo si avventa sui Thenn e ne uccide diversi. Nella confusione Jon fugge sul cavallo del vecchio.',
        en: 'After the climb, in which [[jarl|Jarl]] fell, Styr leads the surviving wildlings south of the Wall, distrusting [[ygritte|Ygritte]] for standing up for Jon. At Queenscrown, a village by a lake, the Thenns capture an old man camped among the ruined houses. Styr orders [[jon-snow|Jon]] to kill him. Jon balks, and Ygritte slits the old man’s throat with her dagger. As Styr gives orders to his men in the Old Tongue, a direwolf falls on the Thenns and kills several of them. In the confusion Jon flees on the old man’s horse.',
      },
    ),
  ],
  'dalla': [
    inBooks(
      [21, 151],
      { it: 'La moglie del re', en: 'The king’s wife' },
      {
        it: 'Dalla, incinta, sta cucinando un paio di galline nella tenda di [[mance-rayder|Mance Rayder]] quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Mance la presenta a Jon insieme alla sorella di lei, [[val|Val]], e agli altri suoi compagni. Jon si chiede se Mance abbia lasciato i Guardiani della notte per lei. Mance spiega di averla conosciuta solo dopo il suo ritorno oltre la Barriera, dopo essere stato di nascosto alla visita di re [[robert-baratheon|Robert]] a Grande Inverno.',
        en: 'The pregnant Dalla is cooking a brace of hens in [[mance-rayder|Mance Rayder]]’s tent when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Mance introduces her to Jon, along with her sister [[val|Val]] and his other companions. Jon wonders whether Mance left the Night’s Watch for her. Mance explains that he met her only after his return beyond the Wall, after secretly attending King [[robert-baratheon|Robert]]’s visit to Winterfell.',
      },
    ),
  ],
  'val': [
    inBooks(
      [21, 151],
      { it: 'La sorella di Dalla', en: 'Dalla’s sister' },
      {
        it: 'Val è nella tenda di [[mance-rayder|Mance Rayder]], con la sorella [[dalla|Dalla]], moglie del re e incinta, quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Mance presenta a Jon i suoi compagni, Val compresa, e il suo amante, il giovane razziatore [[jarl|Jarl]]. Mance chiama Jarl l’ultimo cucciolo di Val. Poi il re resta solo con Jon per chiedergli perché ha lasciato i Guardiani della notte.',
        en: 'Val is in [[mance-rayder|Mance Rayder]]’s tent with her sister [[dalla|Dalla]], the king’s pregnant wife, when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Mance introduces his companions to Jon, Val among them, and her lover, the young raider [[jarl|Jarl]]. Mance calls Jarl her latest pet. Then the king stays alone with Jon, to ask him why he left the Night’s Watch.',
      },
    ),
  ],
  'jarl': [
    inBooks(
      [21, 151],
      { it: 'L’ultimo cucciolo di Val', en: 'Val’s latest pet' },
      {
        it: 'Jarl è nella tenda di [[mance-rayder|Mance Rayder]] quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Jon scambia il Magnar di Thenn per il re, finché il cantore con il liuto non si rivela Mance. Il re presenta i suoi compagni: [[styr|Styr]], la moglie [[dalla|Dalla]], la sorella di lei [[val|Val]] e Jarl, l’amante di Val, che Mance chiama l’ultimo cucciolo di lei. Poi Mance chiede di parlare con Jon da solo.',
        en: 'Jarl is in [[mance-rayder|Mance Rayder]]’s tent when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Jon takes the Magnar of Thenn for the king, until the singer with the lute turns out to be Mance. The king introduces his companions: [[styr|Styr]], his wife [[dalla|Dalla]], her sister [[val|Val]] and Jarl, Val’s lover, whom Mance calls her latest pet. Then Mance asks to speak with Jon alone.',
      },
    ),
    inBooks(
      [26, 174],
      { it: 'La caduta', en: 'The fall' },
      {
        it: '[[mance-rayder|Mance]] ha mandato Jarl e [[styr|Styr]] a scalare la Barriera, e con loro [[jon-snow|Jon]], che Jarl tiene d’occhio. In una grotta vicino al muro di ghiaccio Jarl interroga Jon sui castelli lungo la Barriera e capisce subito quando mente sugli uomini di Castello Nero, Forte Orientale e la Torre delle Ombre. Alla Barriera divide i suoi undici uomini in squadre da quattro, e il dodicesimo a salire è lui. I suoi fanno a gara con quelli del Magnar. Alla sesta ora di salita si stacca un blocco di ghiaccio, e Jarl precipita con i tre della sua squadra. Il suo corpo viene ritrovato infilzato su un albero.',
        en: '[[mance-rayder|Mance]] sent Jarl and [[styr|Styr]] to climb the Wall, and with them [[jon-snow|Jon]], whom Jarl keeps a suspicious eye on. In a cave near the Wall, Jarl questions Jon about the castles along it, and is quick to see when he lies about the men at Castle Black, Eastwatch and the Shadow Tower. At the Wall he splits his eleven men into teams of four, himself the twelfth climber. His men race the Magnar’s. In the sixth hour of the climb a great piece of ice breaks away, and Jarl falls with the three of his team. His body is found impaled on a tree.',
      },
    ),
  ],
  'small-paul': [
    inBooks(
      [21, 144],
      { it: 'Il corvo del lord comandante', en: 'The Lord Commander’s raven' },
      {
        it: 'Oltre la Barriera, Small Paul va a caccia di un orso vicino al Fiumelatte con [[chett|Chett]] e un altro confratello, senza prenderlo. È uno dei quattordici che tramano con Chett di disertare. A lui spetta uccidere il lord comandante [[jeor-mormont|Jeor Mormont]], con l’aiuto di un altro confratello. Small Paul vuole per sé il corvo di Mormont. Quella notte però comincia a nevicare: nella neve fresca i disertori lascerebbero tracce, e il piano salta. Poco dopo un corno suona tre volte.',
        en: 'Beyond the Wall, Small Paul hunts a bear near the Milkwater with [[chett|Chett]] and another brother, without success. He is one of the fourteen plotting with Chett to desert. His part is to kill Lord Commander [[jeor-mormont|Jeor Mormont]], with another brother’s help. Small Paul wants Mormont’s raven for himself. That night, though, it starts to snow: in fresh snow the deserters would leave tracks, and the plan is ruined. Soon after, a horn sounds three times.',
      },
    ),
    inBooks(
      [21, 162],
      { it: 'Sam sulle spalle', en: 'Carrying Sam' },
      {
        it: 'Nella fuga dal Pugno dei Primi Uomini, [[samwell-tarly|Sam]] crolla nella neve e non ce la fa più. Small Paul se lo carica in spalla e gli chiede un corvo come animale, ma al Pugno sono stati liberati tutti. Lui, Sam e [[grenn|Grenn]] restano indietro rispetto alle torce degli altri. Dalla neve esce un Estraneo in sella a un cavallo morto. Small Paul lo carica con l’ascia, ma la spada dell’Estraneo lo trafigge. Morendo gli crolla addosso e gli strappa la spada di mano, e Sam pugnala l’Estraneo con il vetro di drago. Grenn chiude gli occhi a Small Paul.',
        en: 'On the flight from the Fist of the First Men, [[samwell-tarly|Sam]] falls in the snow and cannot go on. Small Paul carries him, and asks Sam for a raven as a pet, but every bird was released at the Fist. He, Sam and [[grenn|Grenn]] fall behind the others’ torches. An Other comes out of the snow on a dead horse. Small Paul charges it with his axe, but the Other’s sword runs him through. Dying, he crashes into the Other and tears the sword from its hands, and Sam stabs it with dragonglass. Grenn closes Small Paul’s eyes.',
      },
    ),
    inBooks(
      [28, 190],
      { it: 'Il morto nella capanna', en: 'The dead man in the hut' },
      {
        it: 'A Whitetree, sulla strada per la Barriera, il cadavere di Small Paul esce dalla neve ed entra nella capanna dove si riparano [[samwell-tarly|Sam]] e [[gilly|Gilly]]. Il pugnale di vetro di drago di Sam si spezza contro la sua maglia di ferro, e il morto comincia a strangolarlo, finché Sam non gli caccia in bocca un tizzone acceso e il cadavere prende fuoco.',
        en: 'At Whitetree, on the road to the Wall, Small Paul’s corpse comes out of the snow into the hut where [[samwell-tarly|Sam]] and [[gilly|Gilly]] are sheltering. Sam’s dragonglass dagger shatters on his mail, and the dead man starts to strangle him, until Sam thrusts a burning stick into his mouth and the corpse goes up in flames.',
      },
    ),
  ],
  'dirk': [
    inBooks(
      [21, 144],
      { it: 'Quattordici congiurati', en: 'Fourteen plotters' },
      {
        it: 'Dirk è uno dei ranger della grande spedizione oltre la Barriera, accampata sul Pugno dei Primi Uomini. È tra i quattordici confratelli che tramano con [[chett|Chett]] di uccidere il lord comandante [[jeor-mormont|Jeor Mormont]] e altri ufficiali, per poi disertare senza che nessuno dia loro la caccia. A Dirk tocca uccidere un severo ufficiale. Nella notte stabilita comincia a nevicare: nella neve fresca i disertori lascerebbero tracce, e Chett annulla il piano. Poco dopo un corno suona tre volte.',
        en: 'Dirk is one of the rangers on the great ranging beyond the Wall, camped on the Fist of the First Men. He is among the fourteen brothers plotting with [[chett|Chett]] to kill Lord Commander [[jeor-mormont|Jeor Mormont]] and other officers, then desert with no one to hunt them. Dirk’s part is to kill a stern officer. On the chosen night it starts to snow: in fresh snow the deserters would leave tracks, and Chett calls the plan off. Soon after, a horn sounds three times.',
      },
    ),
    inBooks(
      [24, 177],
      { it: 'Alla tavola di Craster', en: 'At Craster’s table' },
      {
        it: 'Dirk è tra i sopravvissuti del Pugno dei Primi Uomini che raggiungono la Fortezza di Craster. C’è poco cibo, e [[craster|Craster]] sembra nascondere le sue scorte. Quando muore un ferito, Dirk ne dà la colpa a Craster. I confratelli lo accusano di non dividere il cibo, finché Craster non si scaglia contro [[clubfoot-karl|Karl Piededuro]]. Allora Dirk gli taglia la gola. Il lord comandante [[jeor-mormont|Jeor Mormont]] grida che non c’è crimine peggiore che uccidere un padrone di casa alla sua tavola, e [[ollo-lophand|Ollo Lophand]] lo pugnala.',
        en: 'Dirk is among the survivors of the Fist of the First Men who reach Craster’s Keep. There is little food, and [[craster|Craster]] seems to be hiding his stores. When one of the wounded dies, Dirk blames Craster. The brothers accuse him of not sharing his food, until Craster goes for [[clubfoot-karl|Clubfoot Karl]]. Then Dirk slits his throat. Lord Commander [[jeor-mormont|Jeor Mormont]] cries out that there is no worse crime than murdering a host at his own table, and [[ollo-lophand|Ollo Lophand]] stabs him.',
      },
    ),
  ],
  'ollo-lophand': [
    inBooks(
      [21, 144],
      { it: 'Ritorno a Tyrosh', en: 'Back to Tyrosh' },
      {
        it: 'Ollo Lophand è nella grande spedizione dei Guardiani della notte oltre la Barriera, accampata sul Pugno dei Primi Uomini. È uno dei quattordici confratelli che tramano con [[chett|Chett]] di uccidere il lord comandante [[jeor-mormont|Jeor Mormont]] e altri ufficiali, per poi disertare. Se il piano riesce, Ollo pensa di tornare a Tyrosh. Nella notte stabilita, però, comincia a nevicare, e Chett annulla tutto: nella neve fresca sarebbero facili da seguire. Poco dopo un corno suona tre volte.',
        en: 'Ollo Lophand is on the great ranging of the Night’s Watch beyond the Wall, camped on the Fist of the First Men. He is one of the fourteen brothers plotting with [[chett|Chett]] to kill Lord Commander [[jeor-mormont|Jeor Mormont]] and other officers, then desert. If the plan succeeds, Ollo means to go back to Tyrosh. On the chosen night, though, it starts to snow, and Chett calls everything off: in fresh snow they would be easy to follow. Soon after, a horn sounds three times.',
      },
    ),
    inBooks(
      [24, 177],
      {
        it: 'Il pugnale nel lord comandante',
        en: 'A blade for the Lord Commander',
      },
      {
        it: 'Ollo Lophand sopravvive al Pugno dei Primi Uomini e raggiunge la Fortezza di Craster con gli altri. Accudisce i cavalli rimasti, ed è convinto che [[craster|Craster]] nasconda il cibo. Quando Craster si scaglia contro [[clubfoot-karl|Karl Piededuro]], [[dirk|Dirk]] gli taglia la gola. Il lord comandante [[jeor-mormont|Jeor Mormont]] grida che non c’è crimine peggiore, e Ollo, armato insieme a un altro confratello, gli impedisce di intervenire. Quando Mormont mette mano al pugnale, Ollo lo pugnala a morte. Poi violenta una delle mogli di Craster.',
        en: 'Ollo Lophand survives the Fist of the First Men and reaches Craster’s Keep with the others. He tends the horses that are left, and he is sure that [[craster|Craster]] is hiding food. When Craster goes for [[clubfoot-karl|Clubfoot Karl]], [[dirk|Dirk]] slits his throat. Lord Commander [[jeor-mormont|Jeor Mormont]] cries that there is no worse crime, and Ollo, blade drawn with another brother, keeps him from stepping in. When Mormont reaches for his dagger, Ollo stabs him, mortally. Then he rapes one of Craster’s wives.',
      },
    ),
  ],
  'clubfoot-karl': [
    inBooks(
      [21, 144],
      { it: 'Le corde dei cavalli', en: 'The horse lines' },
      {
        it: 'Karl Piededuro è nella grande spedizione dei Guardiani della notte oltre la Barriera, accampata sul Pugno dei Primi Uomini. È uno dei quattordici confratelli che tramano con [[chett|Chett]] di uccidere il lord comandante [[jeor-mormont|Jeor Mormont]] e altri ufficiali, per poi disertare. A Karl tocca tagliare le corde che legano i cavalli. Nella notte stabilita, però, comincia a nevicare, e Chett annulla il piano: nella neve fresca i disertori lascerebbero tracce. Poco dopo un corno suona tre volte.',
        en: 'Clubfoot Karl is on the great ranging of the Night’s Watch beyond the Wall, camped on the Fist of the First Men. He is one of the fourteen brothers plotting with [[chett|Chett]] to kill Lord Commander [[jeor-mormont|Jeor Mormont]] and other officers, then desert. Karl’s part is to cut the tethers of the horse lines. On the chosen night, though, it starts to snow, and Chett calls the plan off: in fresh snow the deserters would leave tracks. Soon after, a horn sounds three times.',
      },
    ),
    inBooks(
      [24, 177],
      { it: 'Il primo colpo', en: 'The first blow' },
      {
        it: 'Karl Piededuro sopravvive al Pugno dei Primi Uomini e raggiunge la Fortezza di Craster con gli altri. Si lamenta del cibo che [[craster|Craster]] e le sue mogli danno ai confratelli, e gli altri lo accusano di nascondere le scorte. Quando la lite si fa più accesa, Craster si scaglia contro Karl, e la rivolta comincia: [[dirk|Dirk]] gli taglia la gola, e [[ollo-lophand|Ollo Lophand]] pugnala il lord comandante [[jeor-mormont|Jeor Mormont]]. Nella confusione Karl sta dalla parte di Dirk.',
        en: 'Clubfoot Karl survives the Fist of the First Men and reaches Craster’s Keep with the others. He complains about the food [[craster|Craster]] and his wives give the brothers, and others accuse their host of hiding his stores. As the quarrel grows, Craster goes for Karl, and the mutiny begins: [[dirk|Dirk]] slits his throat, and [[ollo-lophand|Ollo Lophand]] stabs Lord Commander [[jeor-mormont|Jeor Mormont]]. In the chaos Karl sides with Dirk.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
