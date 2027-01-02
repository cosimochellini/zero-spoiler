import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './media'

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
 * The Jaime, Brienne and Harrenhal cast (#1663) comes next. The show's Locke
 * and the books' Brave Companions take Jaime and Brienne in different
 * scenes, so every story is one medium's. A show story sits at the Jaime
 * chapter its episode adapts (Jaime III, 165, for episodes 22 and 23; Jaime
 * IV, 175, for 24 and Qyburn's and Roose's 25; Jaime V, 181, for Jaime's and
 * Brienne's 25 and for 26; Jaime VI, 188, for 27; Jaime VII, 206, for 30), or
 * at Qyburn's book gate (175) for his first story at 21. A book story sits at
 * the episode that adapts its chapter; Jaime I and II (145 and 155), which no
 * season-3 episode adapts, sit at 21 and 22. Steelshanks Walton is the books'
 * record alone, so the show stories call him the captain of the escort.
 *
 * The Dragonstone cast (#1665) follows. Axell Florent, Alester Florent and
 * Edric Storm are the books' alone, so their one story each is a book
 * story, at Davos IV (chapter 180), their gate, ordered at episode 28, their
 * show gate; each tells from that chapter what Davos II and III (154, 169)
 * showed of them before their names were said. The returning cast's
 * stories are in `season-2.chronicle.ts`. A show story sits at the Davos
 * chapter its episode adapts: Davos II (154) for episode 21, Davos III (169)
 * for 23 and for Stannis's and Selyse's 25, Davos IV (180) for 26 to 28,
 * Davos V (198) for the reading lessons of 25, and Davos VI (207) for 30. A
 * book story sits at the episode that adapts its chapter, or at 25,
 * Shireen's show gate, when it names her.
 *
 * Bran’s road and Theon (#1666) follow, with the Iron Islands. Here too
 * every story is one medium’s. Theon’s captivity is the show’s alone (owner,
 * 2026-11-28): its stories sit at Reek I of A Dance with Dragons (284), the
 * chapter they adapt, and call his captor “the young man” until “Mhysa”
 * (30), Ramsay’s show gate. Myranda, the show’s alone, opens at 27. Bran’s
 * show stories sit at the Bran chapter of A Storm of Swords nearest their
 * episode (Bran I, 153, for 22; Bran II, 168, for 24 to 27; Bran III, 184,
 * for 29) and at Bran IV (200) for 30; the Iron Islands’ at The Wayward
 * Bride (298), except Dagmer’s, at 30/344, the pair of his `deceased`
 * step. A book story sits at the episode that adapts its chapter.
 *
 * The Wall and beyond cast (#1664) follows. The show's wildlings are
 * Tormund's band and Orell; the books' are Styr's Thenns and Jarl's raiders,
 * with Dalla and Val in Mance's tent, and the books' mutineers at Craster's
 * Keep are Chett's plotters. A show story sits at the Jon or Samwell chapter
 * its episode adapts: beyond the Wall, Jon I, 151, for 21 and 22; Jon II,
 * 159, for 23; Jon III, 170, for 25; Jon IV, 174, for 26; Jon V, 185, for 27
 * and 29. With the Night's Watch, Samwell I, 162, for 21 and 22; Samwell II,
 * 177, for 23 and 24; Samwell III, 190, for 26 and 28. At Castle Black, Jon
 * VI, 192, for 30. A book story sits at the episode that adapts its chapter
 * (21 for the prologue, Samwell I and Jon I, 23 for Jon II, 24 for Samwell
 * II, 25 for Jon III, 26 for Jon IV, 28 for Samwell III, 29 for Jon V, 30 for
 * Jon VI), or at the owner's show gate: Tormund's open at 23. Orell is dead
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
    onScreen(
      [33, 201],
      { it: 'Insulti in valyriano', en: 'Insults in Valyrian' },
      {
        it: 'Alle porte di Meereen Missandei traduce per [[daenerys-targaryen|Daenerys]] le parole del campione della città. È restia a ripeterle come sono, e ne addolcisce il linguaggio. Quando [[daario-naharis|Daario Naharis]] viene scelto come campione della regina, Missandei ne parla bene a Daenerys, che lascia cadere il discorso. Daario uccide il campione, e Daenerys parla di libertà agli schiavi della città prima che le catapulte lancino oltre le mura le catene spezzate degli schiavi liberati.',
        en: 'At the gates of Meereen, Missandei translates for [[daenerys-targaryen|Daenerys]] the words of the city’s champion. She is reluctant to repeat them as they are, and softens the language. When [[daario-naharis|Daario Naharis]] is chosen as the queen’s champion, Missandei speaks well of him to Daenerys, who brushes it off. Daario kills the champion, and Daenerys speaks of freedom to the slaves of the city before her catapults throw the broken chains of freed slaves over the walls.',
      },
    ),
    onScreen(
      [34, 201],
      { it: 'Lezioni di lingua comune', en: 'Lessons in the Common Tongue' },
      {
        it: 'Missandei insegna la lingua comune a [[grey-worm|Verme Grigio]]. Verme Grigio ricorda solo di essere nato nelle Isole dell’Estate; lei ricorda di aver visto bruciare Naath quando l’hanno presa come schiava per la Baia degli Schiavisti. Verme Grigio dice che la sua vita non aveva senso prima di diventare un Immacolato, e parla della sua voglia di uccidere i padroni. Poi [[daenerys-targaryen|Daenerys]] lo chiama: deve entrare di nascosto a Meereen e armarne gli schiavi. La città cade dall’interno, e Missandei si stabilisce nella Grande Piramide con il resto della corte della regina.',
        en: 'Missandei teaches [[grey-worm|Grey Worm]] the Common Tongue. Grey Worm remembers only that he was born in the Summer Isles; she remembers seeing Naath burn when she was taken as a slave for Slaver’s Bay. Grey Worm says that his life had no meaning before he became Unsullied, and speaks of his eagerness to kill the masters. Then [[daenerys-targaryen|Daenerys]] calls him away: he is to slip into Meereen and arm its slaves. The city falls from within, and Missandei takes up residence in the Great Pyramid with the rest of the queen’s household.',
      },
    ),
    onScreen(
      [38, 215],
      { it: 'Al fiume', en: 'By the river' },
      {
        it: 'Mentre fa il bagno in un torrente fuori Meereen con altre donne, Missandei si accorge che [[grey-worm|Verme Grigio]] la guarda dall’acqua. Si alza lentamente per farsi vedere, poi si copre. [[daenerys-targaryen|Daenerys]] dice che gli Immacolati non si interessano alle donne; Missandei risponde che Verme Grigio invece era interessato, e ammette di essersi chiesta che cosa abbiano tolto loro i padroni. Verme Grigio viene a scusarsi, e le dice che le lezioni di Missandei sono preziose per lui, una parola che gli ha insegnato [[jorah-mormont|ser Jorah]]. Missandei gli dice che le dispiace per ciò che gli hanno fatto; Verme Grigio risponde che senza quello non l’avrebbe mai conosciuta. Missandei è contenta che Verme Grigio l’abbia vista. Più tardi Missandei è presente quando Jorah viene bandito.',
        en: 'Bathing in a stream outside Meereen with other women, Missandei notices [[grey-worm|Grey Worm]] watching her from the water. She stands up slowly to let him see her, then covers herself. [[daenerys-targaryen|Daenerys]] says the Unsullied have no interest in women; Missandei answers that Grey Worm was interested all the same, and admits she has wondered what the masters took from them. Grey Worm comes to apologize, and tells her that her lessons are precious to him, a word [[jorah-mormont|Ser Jorah]] taught him. Missandei tells Grey Worm that she is sorry for what was done to him; Grey Worm answers that without it he would never have met her. She is glad Grey Worm saw her. Later Missandei is there when Jorah is banished.',
      },
    ),
    onScreen(
      [40, 283],
      {
        it: 'Un capraio nella sala del trono',
        en: 'A goatherd in the throne room',
      },
      {
        it: 'Missandei traduce per un capraio che non parla la lingua comune. Davanti a [[daenerys-targaryen|Daenerys]] l’uomo apre un fagotto e mostra le ossa bruciate della figlia di tre anni, uccisa da [[drogon|Drogon]]. Missandei e [[grey-worm|Verme Grigio]] si riuniscono in privato con la regina; Verme Grigio riferisce che Drogon non si vede più da tre giorni. Daenerys dice a Missandei e a [[grey-worm|Verme Grigio]] di raggiungerla nelle catacombe sotto la città, dove incatena gli altri due draghi.',
        en: 'Missandei translates for a goatherd who cannot speak the Common Tongue. Before [[daenerys-targaryen|Daenerys]] the man opens a bundle and shows the burned bones of his three-year-old daughter, killed by [[drogon|Drogon]]. Missandei and [[grey-worm|Grey Worm]] meet the queen in private; Grey Worm reports that Drogon has not been seen for three days. Daenerys tells Missandei and [[grey-worm|Grey Worm]] to make for the catacombs beneath the city, where she chains her other two dragons.',
      },
    ),
    inBooks(
      [33, 201],
      { it: 'Visita agli accampamenti', en: 'A visit to the camps' },
      {
        it: 'Fuori Meereen i liberti di [[daenerys-targaryen|Daenerys]] stanno consumando le terre intorno alla città. Missandei accompagna la regina e il vecchio scudiero [[arstan-whitebeard|Arstan]] a visitare gli accampamenti. Lì [[mero|Mero]] di Braavos attacca Daenerys, e Arstan lo abbatte con il solo bastone. Quando la regina torna al suo padiglione, Arstan dice di essere un cavaliere, e [[jorah-mormont|ser Jorah]] lo riconosce: è ser [[barristan-selmy|Barristan Selmy]].',
        en: 'Outside Meereen, [[daenerys-targaryen|Daenerys]]’s freedmen are eating bare the lands around the city. Missandei goes with the queen and the old squire [[arstan-whitebeard|Arstan]] to visit the camps. There [[mero|Mero]] of Braavos attacks Daenerys, and Arstan strikes him down with his staff alone. When the queen reaches her pavilion, Arstan says that he is a knight, and [[jorah-mormont|Ser Jorah]] knows him: he is Ser [[barristan-selmy|Barristan Selmy]].',
      },
    ),
    // Meereen (#1871). The show's alone: A Feast for Crows has no Meereen
    // chapter, and the books tell this Meereen in A Dance with Dragons, past
    // the stage (#852). Each story is ordered by a Meereen chapter its
    // episode page lists, or by the pair of the step it tells.
    onScreen(
      [45, 295],
      { it: 'Accanto a Verme Grigio', en: 'At Grey Worm’s side' },
      {
        it: 'Missandei veglia [[grey-worm|Verme Grigio]], privo di sensi per le ferite ricevute dai Figli dell’Arpia. Quando Verme Grigio si sveglia e chiede di [[barristan-selmy|ser Barristan]], Missandei scuote la testa. Verme Grigio si vergogna di aver avuto paura, e Missandei gli dice che tutti temono la morte; lui risponde che temeva di non rivedere mai più Missandei, e lei lo bacia. Più tardi [[daenerys-targaryen|Daenerys]] chiede a Missandei se debba riaprire le fosse da combattimento. Missandei risponde che la regina ascolta i consiglieri quando le manca l’esperienza, e li ignora quando la regina li ritiene in errore.',
        en: 'Missandei watches over [[grey-worm|Grey Worm]], unconscious from the wounds the Sons of the Harpy gave him. When he wakes and asks after [[barristan-selmy|Ser Barristan]], Missandei shakes her head. Grey Worm is ashamed of having been afraid, and Missandei tells him that everyone fears death; Grey Worm answers that he feared never seeing Missandei again, and she kisses him. Later [[daenerys-targaryen|Daenerys]] asks Missandei whether to reopen the fighting pits. Missandei answers that the queen listens to her advisers where her own experience falls short, and ignores them when the queen believes they are wrong.',
      },
    ),
    onScreen(
      [49, 324],
      { it: 'Pronta a morire', en: 'Ready to die' },
      {
        it: 'Missandei accompagna [[daenerys-targaryen|Daenerys]] nel palco reale della grande fossa, con [[tyrion-lannister|Tyrion]], [[daario-naharis|Daario]] e [[hizdahr-zo-loraq|Hizdahr]], e guarda [[jorah-mormont|Jorah]] vincere la mischia. Quando i Figli dell’Arpia insorgono in tutta l’arena, Daario e Jorah portano via Daenerys, e Tyrion salva Missandei. Accerchiata con gli Immacolati al centro della fossa, Daenerys prende la mano di Missandei, pronta a morire. Allora scende [[drogon|Drogon]] e disperde gli assalitori, e Missandei guarda Daenerys salire in groppa al drago e volare via.',
        en: 'Missandei attends [[daenerys-targaryen|Daenerys]] in the royal box of the great pit, with [[tyrion-lannister|Tyrion]], [[daario-naharis|Daario]] and [[hizdahr-zo-loraq|Hizdahr]], and watches [[jorah-mormont|Jorah]] win the melee. When the Sons of the Harpy rise across the arena, Daario and Jorah hurry Daenerys away, and Tyrion rescues Missandei. Surrounded with the Unsullied in the middle of the pit, Daenerys takes Missandei’s hand, ready to die. Then [[drogon|Drogon]] comes down and scatters the attackers, and Missandei watches Daenerys climb onto the dragon’s back and fly away.',
      },
    ),
    onScreen(
      [50, 327, 'the-search'],
      { it: 'Tenere Meereen', en: 'Holding Meereen' },
      {
        it: 'Ora che [[daenerys-targaryen|Daenerys]] è volata via su Drogon, Missandei porta [[grey-worm|Verme Grigio]] da [[tyrion-lannister|Tyrion]], [[jorah-mormont|Jorah]] e [[daario-naharis|Daario]], che stanno discutendo. Missandei cerca di spiegare come Tyrion l’abbia salvata senza usare la parola dell’alto valyriano per “nano”, e Tyrion la corregge. Jorah e Daario decidono di partire in cerca della regina, e Daario dice agli altri di restare: Missandei, la confidente più vicina a Daenerys, servirà ad aiutare Verme Grigio e Tyrion a governare Meereen in assenza della regina.',
        en: 'With [[daenerys-targaryen|Daenerys]] gone, Missandei brings [[grey-worm|Grey Worm]] to [[tyrion-lannister|Tyrion]], [[jorah-mormont|Jorah]] and [[daario-naharis|Daario]], who are arguing. Missandei tries to explain how Tyrion saved her without using the High Valyrian word for “dwarf”, and Tyrion corrects her. Jorah and Daario decide to go after the queen, and Daario tells the others to stay: Missandei, as Daenerys’s closest confidante, is needed to help Grey Worm and Tyrion run Meereen while the queen is away.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [52, 277, 'dragons-that-will-not-eat'],
      { it: 'Draghi che non mangiano', en: 'Dragons that will not eat' },
      {
        it: 'Missandei e [[grey-worm|Verme Grigio]] dicono a [[tyrion-lannister|Tyrion]] che [[rhaegal|Rhaegal]] e [[viserion|Viserion]] non mangiano da quando [[daenerys-targaryen|Daenerys]] è partita. Tyrion spiega che i draghi in cattività deperiscono e che probabilmente torneranno a mangiare se verranno liberati dalle catene. Aggiunge che i draghi sono abbastanza intelligenti da ricordare gli amici, e che probabilmente non faranno del male a Missandei, che ha passato tanto tempo con loro quando erano piccoli. Poi Tyrion scende sotto la piramide per liberarli.',
        en: 'Missandei and [[grey-worm|Grey Worm]] tell [[tyrion-lannister|Tyrion]] that [[rhaegal|Rhaegal]] and [[viserion|Viserion]] have not been eating since [[daenerys-targaryen|Daenerys]] left. Tyrion explains that dragons do not do well in captivity and will probably eat again if they are unchained. He adds that dragons are clever enough to remember their friends, and that they will probably not harm Missandei, who spent so much time with them when they were small. Then Tyrion goes down beneath the pyramid to free them.',
      },
    ),
    onScreen(
      [53, 344, 'games-nobody-plays'],
      { it: 'Chi paga l’Arpia', en: 'Who pays the Harpy' },
      {
        it: 'Missandei e [[grey-worm|Verme Grigio]] non sono interessati quando [[tyrion-lannister|Tyrion]] cerca di passare il tempo con chiacchiere e giochi. [[varys|Varys]] porta la notizia che i padroni di Yunkai e di Astapor e la città di Volantis finanziano in segreto i Figli dell’Arpia. Verme Grigio vuole attaccarli, ma Missandei lo sconsiglia, perché Meereen resterebbe senza protezione. Tyrion chiede invece a Varys di mandare un messaggio a tutti e tre tramite i suoi uccelletti.',
        en: 'Missandei and [[grey-worm|Grey Worm]] are not interested when [[tyrion-lannister|Tyrion]] tries to pass the time with small talk and games. [[varys|Varys]] brings word that the masters of Yunkai and Astapor and the city of Volantis are secretly funding the Sons of the Harpy. Grey Worm wants to attack them, but Missandei advises against it, since it would leave Meereen unprotected. Tyrion instead asks Varys to send the three a message through his little birds.',
      },
    ),
    onScreen(
      [54, 322, 'seven-years'],
      { it: 'Schiavo per un giorno', en: 'One day a slave' },
      {
        it: 'Mentre gli inviati delle città schiaviste entrano nel porto di Meereen, [[tyrion-lannister|Tyrion]] dice di capire gli schiavi perché lo è stato per un giorno; Missandei risponde che lui non ha conosciuto la schiavitù. Quando Missandei difende la regina per aver liberato gli schiavi, i padroni rispondono che la schiavitù esiste da secoli. Tyrion offre loro sette anni per abolirla. Missandei e [[grey-worm|Verme Grigio]] chiedono che venga abolita subito, ma quando alcuni liberti protestano nella sala del trono, i due sostengono Tyrion davanti a loro, e solo in privato lo avvertono che i padroni lo raggireranno.',
        en: 'As envoys of the slaving cities sail into Meereen, [[tyrion-lannister|Tyrion]] says that he can understand slaves because he was one for a day; Missandei answers that he has not known slavery. When Missandei defends the queen for freeing the slaves, the masters answer that slavery has existed for centuries. Tyrion offers them seven years to end it. Missandei and [[grey-worm|Grey Worm]] insist on abolition, but when freedmen in the throne room protest, the two back Tyrion in front of them, and only in private warn him that the masters will outmanoeuvre him.',
      },
    ),
    onScreen(
      [58, 342, 'back-in-meereen'],
      { it: 'La flotta degli schiavisti', en: 'The slavers’ fleet' },
      {
        it: 'Nella Grande Piramide [[tyrion-lannister|Tyrion]] convince Missandei e [[grey-worm|Verme Grigio]] a bere del vino in onore della regina. Missandei, che lo trova buono, racconta una barzelletta su due interpreti, e ride quando Verme Grigio ne fa una tutta sua. Poi comincia il bombardamento. È arrivata una grande flotta di Astapor, di Yunkai e di Volantis, e Missandei dice a Tyrion che gli schiavisti sono venuti a riprendersi ciò che considerano loro. Tyrion affida il comando a Verme Grigio, e i tre scoprono che [[daenerys-targaryen|Daenerys]] è tornata in groppa a [[drogon|Drogon]].',
        en: 'In the Great Pyramid, [[tyrion-lannister|Tyrion]] talks Missandei and [[grey-worm|Grey Worm]] into drinking wine in the queen’s honour. Enjoying it, Missandei tells a joke about two translators, and laughs when Grey Worm makes one of his own. Then the bombardment starts. A great fleet from Astapor, Yunkai and Volantis has come, and Missandei tells Tyrion that the slavers have come to take back their property. Tyrion hands command to Grey Worm, and they find that [[daenerys-targaryen|Daenerys]] has returned on [[drogon|Drogon]].',
      },
    ),
    onScreen(
      [59, 344, 'terms-of-surrender'],
      { it: 'Non in vendita', en: 'Not for sale' },
      {
        it: 'Missandei accompagna [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]] e [[grey-worm|Verme Grigio]] all’incontro con tre padroni delle città schiaviste. Le loro condizioni sono che Daenerys e Tyrion potranno lasciare Meereen se gli Immacolati e Missandei saranno consegnati per essere rivenduti come schiavi, e se i draghi saranno uccisi. Daenerys risponde di essere venuta a offrire loro la possibilità di arrendersi, e [[drogon|Drogon]] arriva in volo da lei.',
        en: 'Missandei goes with [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]] and [[grey-worm|Grey Worm]] to meet three masters of the slaving cities. Their terms are that Daenerys and Tyrion may leave Meereen if the Unsullied and Missandei are handed over to be sold into slavery again, and the dragons are killed. Daenerys answers that she came to offer them a chance to surrender, and [[drogon|Drogon]] flies in to meet her.',
      },
    ),
    onScreen(
      [60, 344, 'the-hands-pin'],
      { it: 'Verso ovest', en: 'Sailing west' },
      {
        it: 'Missandei è sul ponte della nave ammiraglia con [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]] e [[varys|Varys]]; Varys sta subito dietro la regina, accanto a Missandei. Daenerys veste il nero di Casa Targaryen. [[drogon|Drogon]], [[rhaegal|Rhaegal]] e [[viserion|Viserion]] sorvolano la flotta che porta verso Westeros i dothraki, gli uomini di ferro, i dorniani, gli uomini dell’Altopiano e gli Immacolati.',
        en: 'Missandei stands on the deck of the flagship with [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]] and [[varys|Varys]]; Varys is just behind the queen, beside Missandei. Daenerys wears the black of House Targaryen. [[drogon|Drogon]], [[rhaegal|Rhaegal]] and [[viserion|Viserion]] fly over the fleet, which carries the Dothraki, the ironborn, Dornishmen, men of the Reach and the Unsullied toward Westeros.',
      },
    ),
    inBooks(
      [52, 283],
      { it: 'Più al sicuro con la regina', en: 'Safer with the queen' },
      {
        it: 'I Figli dell’Arpia uccidono nove persone, tra cui degli Immacolati, per le strade di Meereen, e uno dei morti è un fratello di Missandei. Quella notte [[daenerys-targaryen|Daenerys]] offre a Missandei la possibilità di tornare a casa, a Naath, ma Missandei risponde che si sente più al sicuro con la regina, e resta.',
        en: 'The Sons of the Harpy kill nine people, Unsullied among them, in the streets of Meereen, and one of the dead is a brother of Missandei’s. That night [[daenerys-targaryen|Daenerys]] offers Missandei the chance to go home to Naath, but Missandei answers that she feels safer with the queen, and stays.',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'Racconti di Naath', en: 'Talk of Naath' },
      {
        it: 'Dopo il banchetto della pace, [[hizdahr-zo-loraq|Hizdahr]] arriva ubriaco nel letto di [[daenerys-targaryen|Daenerys]] e si addormenta. Missandei entra, trova la regina infelice e la consola, parlandole della sua terra, Naath. Alla fine Daenerys si addormenta, temendo il mattino, quando le arene riapriranno e scorrerà il sangue.',
        en: 'After the peace feast, [[hizdahr-zo-loraq|Hizdahr]] comes drunk to [[daenerys-targaryen|Daenerys]]’s bed and falls asleep. Missandei comes in, finds the queen unhappy and comforts her, talking of her home, Naath. At last Daenerys falls asleep, dreading the morning, when the fighting pits will reopen and blood will be spilled.',
      },
    ),
    inBooks(
      [58, 327],
      { it: 'Non ci lascerebbe', en: 'She would not leave us' },
      {
        it: 'Partita la regina in groppa a [[drogon|Drogon]], Missandei è l’unica dei suoi servitori rimasta negli appartamenti reali. Trova [[barristan-selmy|ser Barristan]] immerso nei suoi pensieri, e gli dice che la regina non se ne andrebbe senza di loro. Poi gli riferisce un messaggio: [[skahaz-mo-kandaq|Skahaz]] desidera incontrarlo in segreto.',
        en: 'With the queen gone on [[drogon|Drogon]]’s back, Missandei is the only one of her servants left in the royal apartments. She finds [[barristan-selmy|Ser Barristan]] brooding, and tells him that the queen would not leave without them. Then she gives him a message: [[skahaz-mo-kandaq|Skahaz]] wishes to meet with him in secret.',
      },
    ),
    inBooks(
      [58, 342],
      { it: 'Tre giorni', en: 'Three days' },
      {
        it: 'Missandei è l’unica che aiuta [[barristan-selmy|ser Barristan]] a curare [[quentyn-martell|Quentyn Martell]], ustionato dai draghi, nel letto della regina; nessuno dei coppieri è disposto a farlo, e i guaritori non vengono mai. Dopo tre giorni Quentyn muore. Missandei chiede che cosa si farà del suo corpo, e Barristan risponde che troveranno un modo per rimandarlo a casa, a Dorne. Lei gli dice di dormire un po’, perché dorme molto poco.',
        en: 'Missandei is the only one who helps [[barristan-selmy|Ser Barristan]] tend [[quentyn-martell|Quentyn Martell]], burned by the dragons, in the queen’s bed; none of the cupbearers is willing, and the healers never come. After three days Quentyn dies. Missandei asks what is to be done with his body, and Barristan answers that they will find a way to send him home to Dorne. She tells him to get some sleep, as he sleeps very little.',
      },
    ),
    // The seventh stage, Dragonstone (#2765): show-only, ordered at 344.
    onScreen(
      [61, 344, 'landing-on-dragonstone'],
      { it: 'Un passo indietro', en: 'Holding back' },
      {
        it: 'Missandei sbarca a Roccia del Drago con [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] e [[grey-worm|Verme Grigio]], sotto i tre draghi della regina. Daenerys si inginocchia a toccare la terra, e tutti salgono con gli Immacolati fino al castello vuoto. Nella sala del trono, quando Verme Grigio fa per mettersi accanto alla regina, Missandei lo trattiene, e aspettano mentre Daenerys guarda il trono da sola. Poi la regina passa davanti al trono ed entra nella sala della tavola dipinta.',
        en: 'Missandei comes ashore on Dragonstone with [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] and [[grey-worm|Grey Worm]], under the queen’s three dragons. Daenerys kneels to touch the ground, and they climb with the Unsullied to the empty castle. In the throne room, when Grey Worm moves to stand beside the queen, Missandei holds him back, and they wait while Daenerys looks at the throne alone. Then the queen walks past it, to the chamber of the painted table.',
      },
    ),
    onScreen(
      [62, 344, 'before-casterly-rock'],
      { it: 'Prima di Castel Granito', en: 'Before Casterly Rock' },
      {
        it: 'Quando [[melisandre|Melisandre]] parla a [[daenerys-targaryen|Daenerys]] del principe promesso, Missandei spiega che in alto valyriano la parola vale tanto per un principe quanto per una principessa. Più tardi va a salutare [[grey-worm|Verme Grigio]] prima che parta per Castel Granito. Verme Grigio le racconta come i padroni di Astapor costringevano gli Immacolati ad affrontare le loro paure, e che non aveva paura di niente finché non l’ha conosciuta; lei è la sua debolezza. Missandei risponde che anche lei ha paura, e lo bacia. Si spoglia e comincia a spogliare anche lui; Verme Grigio esita, poi cede, e fanno l’amore.',
        en: 'When [[melisandre|Melisandre]] tells [[daenerys-targaryen|Daenerys]] of the prince who was promised, Missandei explains that the High Valyrian word means a prince or a princess alike. Later she visits [[grey-worm|Grey Worm]] to say goodbye before he leaves for Casterly Rock. Grey Worm tells her how the masters of Astapor made the Unsullied face their fears, and that he feared nothing until he met her; she is his weakness. Missandei answers that she is afraid too, and kisses him. She undresses and begins to undress him; he hesitates but gives in, and they make love.',
      },
    ),
    onScreen(
      [63, 344],
      { it: 'I titoli della regina', en: 'The queen’s titles' },
      {
        it: 'Missandei e [[tyrion-lannister|Tyrion]] accolgono [[jon-snow|Jon Snow]] e [[davos-seaworth|Davos]] sulla spiaggia, e Missandei chiede loro di consegnare le armi. Salendo al castello racconta a Davos di venire da Naath. Quando due draghi passano bassi sul sentiero, gli ospiti si gettano a terra, mentre Missandei e Tyrion guardano divertiti. Nella sala del trono annuncia [[daenerys-targaryen|Daenerys]] con tutti i suoi titoli, e più tardi la regina la incarica di dare cibo e alloggio a Jon e ai suoi uomini. Alla tavola dipinta Missandei si unisce a Tyrion per sconsigliare alla regina di volare a caccia della flotta di [[euron-greyjoy|Euron]]: basterebbe una freccia vagante per ucciderla.',
        en: 'Missandei and [[tyrion-lannister|Tyrion]] meet [[jon-snow|Jon Snow]] and [[davos-seaworth|Davos]] on the beach, and she asks them to give up their weapons. On the walk to the castle she tells Davos that she comes from Naath. When two dragons swoop low over the path, the visitors throw themselves down, while Missandei and Tyrion look on, amused. In the throne room she announces [[daenerys-targaryen|Daenerys]] by all her titles, and later the queen asks her to see that Jon and his party are fed and housed. At the painted table Missandei joins Tyrion in arguing against the queen flying out to hunt [[euron-greyjoy|Euron]]’s fleet: one stray arrow could kill her.',
      },
    ),
    onScreen(
      [64, 344],
      { it: 'Per scelta', en: 'By choice' },
      {
        it: 'Scendendo verso la spiaggia, Missandei confida a [[daenerys-targaryen|Daenerys]] di essere in pensiero per [[grey-worm|Verme Grigio]], perché da Castel Granito non arrivano notizie. Quando la regina le chiede che cosa sia successo tra loro, Missandei sorride e risponde che sono successe molte cose. Più tardi, sulla strada rialzata, chiede a [[jon-snow|Jon]] perché si chiami Snow, e Jon spiega di essere un bastardo. A Naath, racconta a [[davos-seaworth|Davos]], il matrimonio non esiste, e quindi nemmeno i bastardi. Alcuni schiavisti l’hanno portata via dall’isola, e anni dopo Daenerys l’ha liberata. Lei e gli altri liberti servono la regina per scelta: se Missandei volesse tornare a casa, la regina le darebbe una nave.',
        en: 'On the way down to the beach, Missandei tells [[daenerys-targaryen|Daenerys]] that she is worried about [[grey-worm|Grey Worm]], since no news has come from Casterly Rock. When the queen asks what happened between them, Missandei smiles and says that many things did. Later, on the causeway, she asks [[jon-snow|Jon]] why he is called Snow, and he explains that he is a bastard. On Naath, she tells [[davos-seaworth|Davos]], there is no marriage, so no bastards. Slavers took her from the island, and Daenerys freed her years later. She and the other freed people serve the queen by choice: if Missandei wished to go home, the queen would give her a ship.',
      },
    ),
    onScreen(
      [67, 344, 'past-eurons-fleet'],
      { it: 'Con il seguito della regina', en: 'With the queen’s court' },
      {
        it: 'Missandei arriva in nave ad Approdo del Re con [[tyrion-lannister|Tyrion]], [[varys|Varys]], [[jon-snow|Jon]] e [[davos-seaworth|Davos]], oltre la flotta di [[euron-greyjoy|Euron]], mentre [[grey-worm|Verme Grigio]] e gli Immacolati si schierano fuori dalle mura. Alla Fossa del Drago sta con il seguito di [[daenerys-targaryen|Daenerys]] mentre [[sandor-clegane|il Mastino]] mostra a [[cersei-lannister|Cersei]] un non morto. Cersei se ne va quando Jon dichiara di aver giurato fedeltà a Daenerys, poi torna dopo aver parlato con Tyrion, e promette di mandare a nord il suo esercito contro i morti.',
        en: 'Missandei sails into King’s Landing with [[tyrion-lannister|Tyrion]], [[varys|Varys]], [[jon-snow|Jon]] and [[davos-seaworth|Davos]], past [[euron-greyjoy|Euron]]’s fleet, while [[grey-worm|Grey Worm]] and the Unsullied line up outside the walls. At the Dragonpit she stands with [[daenerys-targaryen|Daenerys]]’s court as [[sandor-clegane|the Hound]] shows [[cersei-lannister|Cersei]] a wight. Cersei walks out when Jon says he has pledged himself to Daenerys, then comes back after Tyrion talks with her, and promises to send her army north against the dead.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'through-the-winter-town'],
      { it: 'Attraverso il borgo', en: 'Through the winter town' },
      {
        it: 'Missandei attraversa il borgo accanto a [[grey-worm|Verme Grigio]], con l’esercito straniero di [[daenerys-targaryen|Daenerys]] diretto a Grande Inverno. La gente del Nord guarda passare gli Immacolati e i dothraki con diffidenza, e riserva a Missandei e a Verme Grigio gli sguardi più sospettosi. I due si scambiano un’occhiata di conforto prima di arrivare al castello.',
        en: 'Missandei rides through the winter town beside [[grey-worm|Grey Worm]], with [[daenerys-targaryen|Daenerys]]’s foreign army on its way to Winterfell. The northerners watch the Unsullied and the Dothraki pass with distrust, and they give Missandei and Grey Worm the most suspicious looks of all. The two of them exchange a look of comfort before they reach the castle.',
      },
    ),
    onScreen(
      [69, 344, 'far-from-home'],
      { it: 'Lontano da casa', en: 'Far from home' },
      {
        it: 'A Grande Inverno Missandei saluta due bambine del Nord, che scappano via. [[grey-worm|Verme Grigio]] vede come la tratta la gente del posto, e le chiede se davvero vuole passare la vita in un luogo simile quando [[daenerys-targaryen|Daenerys]] avrà il trono. Quando le chiede dove andrebbe, Missandei dice che le piacerebbe rivedere le spiagge di Naath, e lui promette di portarcela. Quella notte Missandei bacia Verme Grigio per salutarlo prima che parta con gli Immacolati.',
        en: 'At Winterfell Missandei greets two northern girls, who run away from her. [[grey-worm|Grey Worm]] sees how the northerners treat her, and asks whether she truly means to spend her life in such a place once [[daenerys-targaryen|Daenerys]] sits the throne. When he asks where she would go, Missandei says she longs to see Naath’s beaches once more, and he promises to take her there. That night she kisses Grey Worm goodbye before he leaves with the Unsullied.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344, 'in-the-crypts'],
      { it: 'Una parola per Daenerys', en: 'A word for Daenerys' },
      {
        it: 'Durante la battaglia Missandei si rifugia nelle cripte di Grande Inverno con [[sansa-stark|Sansa]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] e gli altri che non possono combattere. Quando Sansa dice a Tyrion che la fedeltà di Tyrion a [[daenerys-targaryen|Daenerys]] li dividerebbe, Missandei ribatte seccata che senza la regina sarebbero già tutti morti. Quando il [[night-king|Re della Notte]] risveglia i morti, i cadaveri sepolti nelle cripte escono dalle tombe e aggrediscono chi vi si nasconde. Missandei sopravvive alla notte.',
        en: 'Missandei shelters in the crypts of Winterfell during the battle, with [[sansa-stark|Sansa]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] and the others who cannot fight. When Sansa tells Tyrion that Tyrion’s loyalty to [[daenerys-targaryen|Daenerys]] would stand between them, Missandei snaps back that without the queen they would all be dead already. When the [[night-king|Night King]] raises the dead, the corpses buried in the crypts break out of their tombs and attack the people hiding there. Missandei lives through the night.',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344],
      { it: 'In catene alla porta', en: 'In chains at the gate' },
      {
        it: 'Missandei è accanto a [[daenerys-targaryen|Daenerys]] al consiglio di guerra di Grande Inverno. Durante il viaggio verso Roccia del Drago tiene per mano [[grey-worm|Verme Grigio]] sul ponte. Quando le navi di [[euron-greyjoy|Euron]] uccidono [[rhaegal|Rhaegal]] e aprono il fuoco sulla flotta, Verme Grigio la manda verso una scialuppa, e i due si perdono nel caos. Euron la fa prigioniera, e ad Approdo del Re Missandei viene portata in catene davanti a [[cersei-lannister|Cersei]], che si fa beffe del titolo di Daenerys, Distruttrice di catene. A una porta della città Cersei tiene Missandei sulle mura accanto alla [[gregor-clegane|Montagna]] mentre [[tyrion-lannister|Tyrion]] implora dal basso, poi dice a Missandei di pronunciare le sue ultime parole. Missandei guarda Verme Grigio e la sua regina e grida “Dracarys”. A un cenno di Cersei la Montagna le taglia la testa, e Missandei muore.',
        en: 'Missandei stands by [[daenerys-targaryen|Daenerys]] at the war council in Winterfell. On the voyage to Dragonstone she holds hands with [[grey-worm|Grey Worm]] on deck. When [[euron-greyjoy|Euron]]’s ships kill [[rhaegal|Rhaegal]] and open fire on the fleet, Grey Worm sends her to a skiff, and they lose each other in the chaos. Euron takes her captive, and in King’s Landing she is brought in chains before [[cersei-lannister|Cersei]], who mocks Daenerys’s title of breaker of chains. At a gate of the city Cersei keeps Missandei on the walls beside [[gregor-clegane|the Mountain]] while [[tyrion-lannister|Tyrion]] pleads below, then tells Missandei to say her last words. Missandei looks to Grey Worm and to her queen and cries “Dracarys”. At Cersei’s nod the Mountain cuts off her head, and Missandei dies.',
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
    onScreen(
      [31, 201],
      { it: 'Spade in equilibrio', en: 'Balanced swords' },
      {
        it: 'Verme Grigio e [[daario-naharis|Daario Naharis]] saltano la riunione del mattino con la regina: da mezzanotte gareggiano a chi tiene più a lungo la spada in equilibrio, e il premio è cavalcare al suo fianco. [[daenerys-targaryen|Daenerys]] li manda entrambi a sorvegliare il bestiame in coda, e dice che il vincitore dovrà trovarsi un’altra regina: i due lasciano subito cadere le spade. Quando lo sguardo di Verme Grigio indugia su [[missandei|Missandei]], Daario gli fa notare che per un eunuco è un problema. Verme Grigio risponde a Daario che dire certe cose non è da uomo intelligente.',
        en: 'Grey Worm and [[daario-naharis|Daario Naharis]] miss the queen’s morning meeting: since midnight they have been seeing who can balance his sword longer, and the prize is riding beside her. [[daenerys-targaryen|Daenerys]] sends them both to guard the livestock at the rear, and says the winner will have to find a new queen: both drop their swords at once. When Grey Worm’s gaze lingers on [[missandei|Missandei]], Daario points out that this is a problem for a eunuch. Grey Worm answers Daario that a smart man would not say such things.',
      },
    ),
    onScreen(
      [34, 201],
      { it: 'Attraverso le fogne', en: 'Through the sewers' },
      {
        it: 'Mentre [[missandei|Missandei]] gli insegna la lingua comune, Verme Grigio dice di ricordare solo di essere nato nelle Isole dell’Estate. [[daenerys-targaryen|Daenerys]] gli affida una missione segreta: con alcuni Immacolati entra a Meereen attraverso le fogne, travestito da schiavo. In un recinto di schiavi un giovane cerca di convincere gli altri a combattere, mentre i più vecchi dicono che i padroni hanno schiacciato ogni rivolta. Verme Grigio dice loro che solo loro stessi possono liberarsi, e distribuisce le armi. Gli schiavi si ribellano, e la città cade dall’interno.',
        en: 'While [[missandei|Missandei]] teaches him the Common Tongue, Grey Worm says that he remembers only being born in the Summer Isles. [[daenerys-targaryen|Daenerys]] gives him a secret mission: with a few Unsullied he slips into Meereen through the sewers, disguised as a slave. In a slave pen a young slave is urging the others to fight, while the older ones say that the masters have crushed every revolt. Grey Worm tells them that only they can free themselves, and hands out weapons. The slaves rise, and the city falls from within.',
      },
    ),
    onScreen(
      [38, 215],
      { it: 'Prezioso', en: 'Precious' },
      {
        it: 'Mentre nuota con altri Immacolati fuori Meereen, Verme Grigio vede [[missandei|Missandei]] fare il bagno più a valle e la guarda; lei si alza lentamente per farsi vedere. Più tardi Verme Grigio va a scusarsi. Nella lingua comune le dice che le lezioni di Missandei sono preziose per lui, una parola che ha imparato da [[jorah-mormont|ser Jorah]]. Non ricorda il suo nome di nascita, né quando l’hanno castrato. Quando Missandei dice che le dispiace per ciò che gli hanno fatto, Verme Grigio risponde che senza quello non sarebbe diventato un Immacolato, non sarebbe stato liberato e scelto per guidarli, e non l’avrebbe conosciuta. Missandei è contenta che l’abbia vista, e Verme Grigio è contento a sua volta. Verme Grigio è presente quando [[daenerys-targaryen|Daenerys]] bandisce Jorah.',
        en: 'Swimming with other Unsullied outside Meereen, Grey Worm sees [[missandei|Missandei]] bathing downstream and watches her; she stands up slowly to let him see her. Later he comes to apologize. In the Common Tongue he tells her that her lessons are precious to him, a word he learned from [[jorah-mormont|Ser Jorah]]. He remembers neither his birth name nor when he was cut. When Missandei says she is sorry for what was done to him, Grey Worm answers that without it he would never have become Unsullied, been freed and chosen to lead them, or met her. She is glad he saw her, and so is he. He is there when [[daenerys-targaryen|Daenerys]] banishes Jorah.',
      },
    ),
    onScreen(
      [40, 283],
      { it: 'Sopra le Scogliere Nere', en: 'Over the Black Cliffs' },
      {
        it: 'Verme Grigio è presente quando un capraio depone davanti a [[daenerys-targaryen|Daenerys]] le ossa bruciate della figlia piccola, uccisa da [[drogon|Drogon]]. In privato con la regina e [[missandei|Missandei]], Verme Grigio riferisce che Drogon è stato visto l’ultima volta in volo sopra le Scogliere Nere tre giorni prima, e che non lo si trova più. Daenerys, che non riesce più a controllare i suoi draghi, porta Verme Grigio e Missandei nelle catacombe sotto la città, dove incatena gli altri due draghi.',
        en: 'Grey Worm is there when a goatherd lays before [[daenerys-targaryen|Daenerys]] the burned bones of his small daughter, killed by [[drogon|Drogon]]. In private with the queen and [[missandei|Missandei]], Grey Worm reports that Drogon was last seen flying over the Black Cliffs three days ago, and can no longer be found. Daenerys, who can no longer control her dragons, takes Grey Worm and Missandei down to the catacombs beneath the city, where she chains her other two dragons.',
      },
    ),
    inBooks(
      [33, 201],
      { it: 'Olio bollente', en: 'Boiling oil' },
      {
        it: 'Al consiglio di guerra di [[daenerys-targaryen|Daenerys]] davanti a Meereen, [[daario-naharis|Daario Naharis]] dice che gli Immacolati potrebbero abbattere le porte con le asce, perché per loro l’olio bollente non è che un bagno caldo. Verme Grigio risponde che non è vero: gli Immacolati non sentono le ustioni come gli altri uomini, ma l’olio li accecherebbe e li ucciderebbe. Che diano loro un ariete, dice, e abbatteranno la porta o moriranno. Daenerys non vuole sprecare le vite degli Immacolati. Quando si propone di entrare in città attraverso le fogne, non li conta tra quelli da mandare.',
        en: 'At [[daenerys-targaryen|Daenerys]]’s war council before Meereen, [[daario-naharis|Daario Naharis]] says that the Unsullied could hack down the gates with axes, since boiling oil is no more than a warm bath to them. Grey Worm says that is false: the Unsullied do not feel burns as other men do, but the oil would blind and kill them. Give them a ram, he says, and they will batter down the gate or die. Daenerys will not throw away Unsullied lives. When a way into the city through the sewers is put forward, she does not count them among those to send.',
      },
    ),
    // Meereen (#1871). The show's alone: A Feast for Crows has no Meereen
    // chapter, and the books tell this Meereen in A Dance with Dragons, past
    // the stage (#852). Each story is ordered by a Meereen chapter its
    // episode page lists, or by the pair of the step it tells.
    onScreen(
      [41, 274],
      { it: 'Perché un bordello', en: 'Why a brothel' },
      {
        it: 'Uno degli Immacolati viene ucciso in un bordello dai Figli dell’Arpia, e Verme Grigio ne riferisce a [[daenerys-targaryen|Daenerys]]. Daenerys gli ordina di trovare i colpevoli e fa seppellire il soldato nel Tempio delle Grazie. Più tardi [[missandei|Missandei]] chiede a Verme Grigio perché uno degli Immacolati dovrebbe andare in un bordello. Verme Grigio risponde di non saperlo, e se ne va.',
        en: 'One of the Unsullied is killed in a brothel by the Sons of the Harpy, and Grey Worm reports it to [[daenerys-targaryen|Daenerys]]. Daenerys orders him to find those responsible, and has the soldier buried in the Temple of the Graces. Later [[missandei|Missandei]] asks Grey Worm why one of the Unsullied would go to a brothel. Grey Worm answers that he does not know, and leaves.',
      },
    ),
    onScreen(
      [42, 215],
      { it: 'Il falso muro', en: 'The false wall' },
      {
        it: '[[daario-naharis|Daario]] guida Verme Grigio alla casa di un Figlio dell’Arpia ritenuto responsabile dell’uccisione del soldato. Daario spiega di usare i Secondi Figli come spie in tutta Meereen, perché danno meno nell’occhio degli Immacolati e condividono i vizi dei loro informatori, poi pianta il pugnale in un falso muro e ferisce gravemente l’uomo nascosto dietro. Verme Grigio siede nel consiglio di [[daenerys-targaryen|Daenerys]] quando si discute del prigioniero, ed è presente quando il liberto che ha ucciso il prigioniero viene giustiziato. Quando scoppia una rivolta, Verme Grigio guida gli Immacolati che portano via Daenerys.',
        en: '[[daario-naharis|Daario]] leads Grey Worm to the house of a Son of the Harpy said to be behind the soldier’s murder. Daario explains that he uses the Second Sons as spies throughout Meereen, since they draw less notice than the Unsullied and share the vices of their informants, then stabs his dagger through a false wall and badly wounds the man hiding behind it. Grey Worm sits in [[daenerys-targaryen|Daenerys]]’s council when it debates the prisoner, and is there when the freedman who killed the prisoner is executed. When a riot breaks out, Grey Worm leads the Unsullied who escort Daenerys away.',
      },
    ),
    onScreen(
      [44, 283],
      { it: 'L’agguato nel vicolo', en: 'Ambush in the alley' },
      {
        it: 'Mentre Verme Grigio pattuglia Meereen con altri Immacolati, una prostituta li indirizza in un vicolo stretto, dove li circonda un numero molto più grande di Figli dell’Arpia. Verme Grigio uccide molti assalitori, ma perde l’elmo, viene ferito a una gamba e pugnalato al fianco; si strappa il pugnale e lo usa per uccidere un nemico. Presto è l’ultimo degli Immacolati ancora in piedi. Arriva [[barristan-selmy|ser Barristan]], che attira gli assalitori su di sé e ne uccide sette prima che l’ottavo lo pugnali. Verme Grigio pianta la lancia nella schiena di quell’uomo prima che possa tagliare la gola a Barristan, raggiunge a fatica il cavaliere e crolla accanto a lui.',
        en: 'While Grey Worm patrols Meereen with other Unsullied, a prostitute points them into a narrow alley, where a much larger number of Sons of the Harpy surround them. Grey Worm kills many attackers, but loses his helmet, is slashed in the leg and stabbed in the side; he pulls out the dagger and kills a foe with it. Soon he is the last of the Unsullied standing. [[barristan-selmy|Ser Barristan]] arrives and draws the attackers away, killing seven of them before the eighth stabs him. Grey Worm drives his spear into that man’s back before the man can cut Barristan’s throat, staggers over to the knight and collapses beside him.',
      },
    ),
    onScreen(
      [45, 295],
      { it: 'La paura', en: 'Afraid' },
      {
        it: '[[missandei|Missandei]] veglia Verme Grigio, privo di sensi per le ferite. Quando si sveglia, Verme Grigio chiede se [[barristan-selmy|ser Barristan]] sia sopravvissuto, e Missandei scuote la testa. Verme Grigio dice di aver deluso Barristan, i suoi uomini e [[daenerys-targaryen|Daenerys]], e di vergognarsi di aver avuto paura quando è stato pugnalato. Missandei risponde che tutti temono la morte, ma Verme Grigio dice che a spaventarlo non era la morte: era il pensiero di non rivedere mai più Missandei. Missandei lo bacia.',
        en: '[[missandei|Missandei]] watches over Grey Worm while he lies unconscious from his wounds. When he wakes, Grey Worm asks whether [[barristan-selmy|Ser Barristan]] survived, and Missandei shakes her head. Grey Worm says that he failed Barristan, his men and [[daenerys-targaryen|Daenerys]], and that he is ashamed to have been afraid when he was stabbed. Missandei answers that everyone fears death, but Grey Worm says that it was not death that frightened him: it was the thought of never seeing Missandei again. Missandei kisses him.',
      },
    ),
    onScreen(
      [50, 327],
      { it: 'In assenza della regina', en: 'In the queen’s absence' },
      {
        it: 'Ora che [[daenerys-targaryen|Daenerys]] è volata via su [[drogon|Drogon]], [[missandei|Missandei]] porta Verme Grigio, ancora convalescente, dai consiglieri della regina, dove [[tyrion-lannister|Tyrion]], [[jorah-mormont|Jorah]] e [[daario-naharis|Daario]] stanno discutendo. Drogon è stato visto portare Daenerys verso nord, e Jorah e Daario andranno a cercarla. Verme Grigio si offre di andare con loro, ma Daario rifiuta: Verme Grigio serve al comando degli Immacolati, per tenere la città sotto controllo. Con l’aiuto di Missandei, Verme Grigio e Tyrion dovranno tenere Meereen finché Daenerys non tornerà.',
        en: 'With [[daenerys-targaryen|Daenerys]] flown away on [[drogon|Drogon]], [[missandei|Missandei]] brings Grey Worm, still recovering from his wounds, to the queen’s advisers, where [[tyrion-lannister|Tyrion]], [[jorah-mormont|Jorah]] and [[daario-naharis|Daario]] are arguing. Drogon was seen carrying Daenerys north, and Jorah and Daario will go in search of her. Grey Worm offers to go with them, but Daario refuses: Grey Worm is needed to command the Unsullied and keep the city under control. With Missandei’s help, Grey Worm and Tyrion are to hold Meereen until Daenerys returns.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [52, 277, 'dragons-that-will-not-eat'],
      { it: 'Il digiuno dei draghi', en: 'Not eating' },
      {
        it: 'Verme Grigio e [[missandei|Missandei]] dicono a [[tyrion-lannister|Tyrion]] che [[rhaegal|Rhaegal]] e [[viserion|Viserion]] non mangiano nulla da quando [[daenerys-targaryen|Daenerys]] è partita. Tyrion risponde che i draghi in cattività deperiscono, e che probabilmente torneranno a mangiare se verranno liberati dalle catene. Dice anche che i draghi ricordano gli amici, quindi probabilmente non faranno del male a Missandei, che ha passato tanto tempo con loro quando erano piccoli. Poi Tyrion scende sotto la piramide per liberarli.',
        en: 'Grey Worm and [[missandei|Missandei]] tell [[tyrion-lannister|Tyrion]] that [[rhaegal|Rhaegal]] and [[viserion|Viserion]] have eaten nothing since [[daenerys-targaryen|Daenerys]] left. Tyrion answers that dragons do not do well in captivity, and that they will probably start eating again if they are unchained. He also says that dragons remember their friends, so they will probably not hurt Missandei, who spent so much time with them when they were young. Tyrion then goes down beneath the pyramid to unchain them.',
      },
    ),
    onScreen(
      [53, 344, 'games-nobody-plays'],
      { it: 'Attaccare le città', en: 'Attack the cities' },
      {
        it: 'Verme Grigio e [[missandei|Missandei]] rifiutano le chiacchiere e i giochi di [[tyrion-lannister|Tyrion]]. [[varys|Varys]] torna con i nomi di chi finanzia in segreto i Figli dell’Arpia: i padroni di Yunkai e di Astapor e la città di Volantis. Verme Grigio vuole attaccare quelle città, ma Missandei avverte che Meereen resterebbe senza protezione. Tyrion chiede invece a Varys di mandare loro un messaggio tramite i suoi uccelletti.',
        en: 'Grey Worm and [[missandei|Missandei]] turn down [[tyrion-lannister|Tyrion]]’s small talk and games. [[varys|Varys]] returns with the names of those secretly funding the Sons of the Harpy: the masters of Yunkai and Astapor and the city of Volantis. Grey Worm wants to attack those cities, but Missandei warns that it would leave Meereen unprotected. Tyrion asks Varys to send them a message through his little birds instead.',
      },
    ),
    onScreen(
      [54, 322, 'seven-years'],
      { it: 'Trattative con i padroni', en: 'Talks with the masters' },
      {
        it: 'Mentre gli inviati di Astapor, di Yunkai e di Volantis entrano nel porto, Verme Grigio vorrebbe usare la forza. All’incontro [[tyrion-lannister|Tyrion]] offre ai padroni sette anni per abolire la schiavitù, con un compenso per le perdite, se smetteranno di sostenere i Figli dell’Arpia. Verme Grigio e [[missandei|Missandei]] insistono perché la schiavitù finisca. Nella sala del trono alcuni liberti diffidano di Tyrion e si rivolgono a Verme Grigio e a Missandei, che lo sostengono entrambi in pubblico. In privato avvertono Tyrion che i padroni lo raggireranno.',
        en: 'As the envoys of Astapor, Yunkai and Volantis enter the harbour, Grey Worm argues for using force. At the meeting [[tyrion-lannister|Tyrion]] offers the masters seven years to end slavery, with payment for their losses, if they stop backing the Sons of the Harpy. Grey Worm and [[missandei|Missandei]] insist that slavery must end. Freedmen in the throne room distrust Tyrion and look to Grey Worm and Missandei, who both back him in public. In private they warn Tyrion that the masters will outmanoeuvre him.',
      },
    ),
    onScreen(
      [58, 342],
      { it: 'La barzelletta peggiore', en: 'The worst joke' },
      {
        it: '[[tyrion-lannister|Tyrion]] convince Verme Grigio e [[missandei|Missandei]] a bere con lui nella Grande Piramide. Verme Grigio si lamenta del sapore, e non capisce che cosa sia una barzelletta. Quando Missandei ne racconta una, lui dice che è la peggiore che abbia mai sentito, poi rivela che stava scherzando, e sorride. Poi una flotta di Astapor, di Yunkai e di Volantis comincia a bombardare la città. Tyrion ammette che la diplomazia ha fallito e lascia il comando a Verme Grigio; Verme Grigio vuole difendere la piramide invece di combattere sulla spiaggia. Allora [[daenerys-targaryen|Daenerys]] atterra in groppa a [[drogon|Drogon]].',
        en: '[[tyrion-lannister|Tyrion]] gets Grey Worm and [[missandei|Missandei]] to drink with him in the Great Pyramid. Grey Worm complains of the taste, and does not understand what a joke is. When Missandei tells one, he says it is the worst he has ever heard, then reveals that he was joking, and smiles. Then a fleet from Astapor, Yunkai and Volantis begins to bombard the city. Tyrion admits that diplomacy has failed and lets Grey Worm take command; Grey Worm means to defend the pyramid rather than fight on the beach. Then [[daenerys-targaryen|Daenerys]] lands on [[drogon|Drogon]].',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'Due gole', en: 'Two throats' },
      {
        it: 'Verme Grigio è al fianco di [[daenerys-targaryen|Daenerys]] quando tre padroni chiedono gli Immacolati, [[missandei|Missandei]] e i draghi. Dopo che i draghi hanno bruciato alcune delle loro navi, i soldati dei padroni li abbandonano su invito di Verme Grigio. [[tyrion-lannister|Tyrion]] dice che uno dei tre deve morire. Gli altri due indicano quello di nascita più umile, che si inginocchia e implora Verme Grigio di risparmiarlo; Verme Grigio invece taglia la gola agli altri due, tra cui [[grazdan-mo-eraz|Razdal mo Eraz]], con un solo colpo di pugnale.',
        en: 'Grey Worm stands with [[daenerys-targaryen|Daenerys]] when three masters demand the Unsullied, [[missandei|Missandei]] and the dragons. After the dragons burn some of their ships, the masters’ soldiers abandon them at Grey Worm’s invitation. [[tyrion-lannister|Tyrion]] says that one of the three must die. The other two offer up the lowest-born of them, who kneels and begs Grey Worm for his life; Grey Worm instead cuts the throats of the other two, [[grazdan-mo-eraz|Razdal mo Eraz]] among them, with one stroke of his dagger.',
      },
    ),
    inBooks(
      [55, 302],
      { it: 'Astapor in fiamme', en: 'Astapor burning' },
      {
        it: 'Verme Grigio porta una notizia a [[daenerys-targaryen|Daenerys]]: i primi profughi di Astapor stanno arrivando a Meereen, e Astapor brucia. Molti superstiti si sono ammalati di dissenteria durante l’assedio, e dicono di aver aspettato ogni giorno che la regina venisse a salvarli. Daenerys non vuole farli entrare in città, e li fa tenere in un campo fuori dalle mura finché la malattia non sarà passata.',
        en: 'Grey Worm comes to [[daenerys-targaryen|Daenerys]] with news: the first refugees from Astapor are reaching Meereen, and Astapor is burning. Many of the survivors caught the bloody flux during the siege, and they say that they waited every day for the queen to come and save them. Daenerys will not let them into the city, and has them kept in a camp outside the walls until the flux passes.',
      },
    ),
    inBooks(
      [54, 308],
      { it: 'Lavati nel mare', en: 'Washed in the sea' },
      {
        it: '[[daenerys-targaryen|Daenerys]] manda a chiamare Verme Grigio e cinquanta Immacolati perché la aiutino tra gli astapori che muoiono di dissenteria fuori da Meereen: devono lavare e sfamare i vivi e bruciare i morti. Verme Grigio le chiede il permesso di lasciare che alcuni Immacolati si bagnino poi nel mare, per essere purificati dalla loro dea.',
        en: '[[daenerys-targaryen|Daenerys]] sends for Grey Worm and fifty Unsullied to help her among the Astapori dying of the flux outside Meereen: to wash and feed the living and burn the dead. Grey Worm asks her leave to let some of the Unsullied bathe in the sea afterwards, to be purified by their goddess.',
      },
    ),
    inBooks(
      [58, 342],
      { it: 'Nel consiglio', en: 'On the council' },
      {
        it: 'Verme Grigio siede nel consiglio che governa Meereen in assenza della regina, sotto [[barristan-selmy|ser Barristan]], con i capitani delle compagnie di liberti e [[strong-belwas|Belwas il Forte]]. Vengono a sapere che [[quentyn-martell|Quentyn Martell]] è morto, e tengono chiuse le arene perché il rumore e il sangue non attirino i draghi. Poiché Yunkai non accetterà altro che la morte dei draghi, preparano la battaglia: dove schierare gli uomini, che cosa colpire e come usare al meglio gli Immacolati.',
        en: 'Grey Worm sits on the council that rules Meereen in the queen’s absence, under [[barristan-selmy|Ser Barristan]], with the captains of the freedmen’s companies and [[strong-belwas|Strong Belwas]]. They learn that [[quentyn-martell|Quentyn Martell]] has died, and keep the fighting pits closed so that the noise and the blood do not draw the dragons. Since Yunkai will accept nothing but the dragons’ deaths, they plan battle: where to send their men, what to strike, and how best to use the Unsullied.',
      },
    ),
    // The seventh stage, Dragonstone (#2765): show-only, ordered at 344.
    onScreen(
      [61, 344, 'landing-on-dragonstone'],
      { it: 'Il castello vuoto', en: 'The empty castle' },
      {
        it: 'Verme Grigio sbarca a Roccia del Drago con [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] e [[missandei|Missandei]], e con altri Immacolati scorta la regina mentre sale al castello. Passano per porte senza guardie ed entrano in un cortile deserto. Nella sala del trono vuota Verme Grigio fa per mettersi accanto alla regina, ma Missandei lo trattiene. Aspettano mentre Daenerys osserva il trono dei Targaryen; poi la regina passa davanti al trono ed entra nella sala della tavola dipinta.',
        en: 'Grey Worm lands on Dragonstone with [[daenerys-targaryen|Daenerys]], [[tyrion-lannister|Tyrion]], [[varys|Varys]] and [[missandei|Missandei]], and with other Unsullied he guards the queen as she climbs to the castle. They pass through unguarded gates into a deserted yard. In the empty throne room Grey Worm moves to stand beside the queen, but Missandei holds him back. They wait while Daenerys studies the throne of the Targaryens; then she walks past it, into the chamber of the painted table.',
      },
    ),
    onScreen(
      [62, 344, 'before-casterly-rock'],
      { it: 'La sua debolezza', en: 'His weakness' },
      {
        it: 'Prima che Verme Grigio salpi per Castel Granito, [[missandei|Missandei]] va a salutarlo. Verme Grigio le racconta che i padroni di Astapor costringevano gli Immacolati ad affrontare le loro paure peggiori, e che lui non è mai stato il più grosso, il più veloce o il più forte, ma non aveva paura di niente finché non ha conosciuto lei. Missandei è la sua debolezza, le dice. Lei risponde che anche lei ha paura, e lo bacia. Verme Grigio esita a spogliarsi davanti a lei, poi cede, e fanno l’amore.',
        en: 'Before Grey Worm sails for Casterly Rock, [[missandei|Missandei]] comes to bid him farewell. He tells her that the masters of Astapor made the Unsullied face their worst fears, and that he was never the biggest, fastest or strongest, but was without fear until he met her. She is his weakness, he says. Missandei answers that she is afraid too, and kisses him. Grey Worm is reluctant to undress before her, then gives in, and they make love.',
      },
    ),
    onScreen(
      [63, 344],
      { it: 'La presa di Castel Granito', en: 'The taking of Casterly Rock' },
      {
        it: 'Verme Grigio guida gli Immacolati contro Castel Granito. Le porte e le mura resistono, ma un gruppo di Immacolati entra dal passaggio che [[tyrion-lannister|Tyrion]] costruì da giovane, e dopo una lotta feroce prendono il castello. Verme Grigio trova solo una piccola guarnigione. Interrogando un soldato Lannister ferito sul grosso dell’esercito Lannister, capisce che è altrove, e che gli Immacolati sono caduti in una trappola. Poi la flotta di [[euron-greyjoy|Euron]] arriva alle spalle delle navi degli Immacolati e ne incendia molte.',
        en: 'Grey Worm leads the Unsullied against Casterly Rock. The gates and walls hold, but a force of Unsullied gets in through the tunnel [[tyrion-lannister|Tyrion]] built in his youth, and after fierce fighting they take the castle. Grey Worm finds only a small garrison. Questioning a wounded Lannister soldier about the main Lannister army, he realises that it is elsewhere, and that the Unsullied have walked into a trap. Then [[euron-greyjoy|Euron]]’s fleet comes up behind the Unsullied ships and sets many of them on fire.',
      },
    ),
    onScreen(
      [67, 344],
      { it: 'Fuori dalle mura', en: 'Outside the walls' },
      {
        it: 'Verme Grigio schiera gli Immacolati in formazione serrata fuori dalle mura di Approdo del Re, e nessuno di loro batte ciglio mentre centinaia di dothraki gli passano accanto a cavallo. Dalle mura, [[jaime-lannister|Jaime]] e [[bronn|Bronn]] li osservano. Alla Fossa del Drago [[daenerys-targaryen|Daenerys]] ottiene da [[cersei-lannister|Cersei]] la promessa dell’esercito Lannister contro i morti. A Roccia del Drago, poi, la regina stabilisce che gli Immacolati vadano per mare con [[jon-snow|Jon]] fino a Porto Bianco, mentre i dothraki cavalcano verso nord per raggiungerli lì.',
        en: 'Grey Worm draws up the Unsullied in close ranks before the walls of King’s Landing, and none of them blinks as the Dothraki ride past in their hundreds. From the walls, [[jaime-lannister|Jaime]] and [[bronn|Bronn]] watch them. At the Dragonpit [[daenerys-targaryen|Daenerys]] wins [[cersei-lannister|Cersei]]’s promise of the Lannister army against the dead. Back on Dragonstone the queen’s plan is for the Unsullied to sail with [[jon-snow|Jon]] to White Harbor, while the Dothraki ride north to meet them there.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'through-the-winter-town'],
      { it: 'Sguardi diffidenti', en: 'Wary eyes' },
      {
        it: 'Verme Grigio guida gli Immacolati attraverso il borgo sulla strada per Grande Inverno, accanto a [[missandei|Missandei]]. La gente del Nord guarda passare l’esercito di [[daenerys-targaryen|Daenerys]] con sospetto, e gli sguardi più freddi e severi cadono su Verme Grigio e Missandei. Prima di arrivare al castello, i due si scambiano un’occhiata rassicurante.',
        en: 'Grey Worm rides at the head of the Unsullied through the winter town on the road to Winterfell, beside [[missandei|Missandei]]. The people of the North watch [[daenerys-targaryen|Daenerys]]’s army go by with suspicion, and the coldest, most judging looks fall on Grey Worm and Missandei. Before they reach the castle, the two share a glance of reassurance.',
      },
    ),
    onScreen(
      [69, 344, 'far-from-home'],
      { it: 'Le spiagge di Naath', en: 'The beaches of Naath' },
      {
        it: 'Dopo il processo di [[jaime-lannister|Jaime]], Verme Grigio restituisce a Jaime la spada. Vedendo l’ostilità della gente del Nord verso [[missandei|Missandei]], le dice che a guerra vinta non ci sarà posto per loro a Westeros, e le chiede dove vorrebbe andare. Lei nomina le spiagge di Naath, e Verme Grigio promette di portarcela, con gli Immacolati a proteggere il suo popolo. Quella notte si baciano prima che lui guidi gli Immacolati fuori dalle porte ad aspettare i morti.',
        en: 'After [[jaime-lannister|Jaime]]’s trial, Grey Worm hands Jaime back his sword. Seeing the northerners’ hostility towards [[missandei|Missandei]], he tells her that there will be no place for them in Westeros once the war is won, and asks where she would like to go. She names the beaches of Naath, and Grey Worm promises to take her there, with the Unsullied to protect her people. That night they kiss before he leads the Unsullied out of the gates to await the dead.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'La retroguardia', en: 'The rearguard' },
      {
        it: 'Verme Grigio guida gli Immacolati al centro dello schieramento davanti a Grande Inverno. Quando i morti si abbattono su di loro, gli Immacolati tengono le formazioni più a lungo di tutti, e quando l’esercito ripiega, Verme Grigio ordina loro di coprire la ritirata. Rientrato il grosso dell’esercito, ordina di incendiare la trincea anche se la retroguardia è ancora fuori, e fa crollare il ponte, lasciando alcuni dei suoi uomini dall’altra parte. Quando le frecce infuocate falliscono, [[melisandre|Melisandre]] accende la trincea, e Verme Grigio si ritira oltre le porte con i superstiti. I morti soffocano le fiamme e irrompono nel castello, e Verme Grigio li combatte dentro le mura finché [[arya-stark|Arya]] non uccide il [[night-king|Re della Notte]].',
        en: 'Grey Worm leads the Unsullied in the centre of the line before Winterfell. When the dead crash into them, the Unsullied hold their formations longer than anyone, and as the army falls back, Grey Worm has them cover the retreat. With the last of the host inside, he orders the trench set alight though his rearguard is still out by it, and brings down the bridge, leaving some of his men on the far side. When the fire arrows fail, [[melisandre|Melisandre]] lights the trench, and Grey Worm withdraws behind the gates with the survivors. The dead smother the flames and break into the castle, and Grey Worm fights them inside the walls until [[arya-stark|Arya]] kills the [[night-king|Night King]].',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344],
      { it: 'La scialuppa', en: 'The skiff' },
      {
        it: 'Al consiglio di guerra Verme Grigio riferisce che circa metà degli Immacolati è caduta in battaglia. Durante la navigazione verso Roccia del Drago tiene per mano [[missandei|Missandei]] sul ponte. Quando le navi di [[euron-greyjoy|Euron]] aprono il fuoco sulla flotta, Verme Grigio la spinge verso una scialuppa, ma lo scontro li separa, e sulla riva di Roccia del Drago scopre che Missandei non è tra i superstiti. Alla tavola dipinta vuole assaltare subito Approdo del Re. A una porta della città guarda [[cersei-lannister|Cersei]] tenere Missandei sulle mura, e quando la [[gregor-clegane|Montagna]] la decapita a un cenno di Cersei, Verme Grigio distoglie lo sguardo.',
        en: 'At the war council Grey Worm reports that about half the Unsullied fell in the battle. Sailing for Dragonstone, he holds [[missandei|Missandei]]’s hand on deck. When [[euron-greyjoy|Euron]]’s ships open fire on the fleet, he urges her into a skiff, but the fighting tears them apart, and on the shore of Dragonstone he finds that she is not among the survivors. At the painted table he wants to storm King’s Landing at once. At a gate of the city he watches [[cersei-lannister|Cersei]] hold Missandei on the walls, and when [[gregor-clegane|the Mountain]] beheads her at Cersei’s nod, Grey Worm turns his face away.',
      },
    ),
    onScreen(
      [72, 344],
      { it: 'Dopo la resa', en: 'After the surrender' },
      {
        it: 'A Roccia del Drago Verme Grigio e i suoi Immacolati vanno a prendere [[varys|Varys]] con le catene e lo portano sulla spiaggia, dove [[drogon|Drogon]] lo brucia per ordine di [[daenerys-targaryen|Daenerys]]. Daenerys ordina a Verme Grigio di preparare gli Immacolati all’attacco contro Approdo del Re. Quando Drogon sfonda una porta, Verme Grigio guida l’esercito oltre la breccia e fa strage della Compagnia Dorata, trafiggendo alla schiena il suo comandante in fuga. Nelle strade i soldati Lannister depongono le armi e le campane suonano. Ma Daenerys comincia a bruciare la città, e Verme Grigio scaglia la lancia contro il capitano Lannister che si è arreso, uccidendolo. L’esercito si avventa su soldati e cittadini, e Verme Grigio continua a uccidere, incurante di [[jon-snow|Jon]], che cerca di trattenere i propri uomini.',
        en: 'On Dragonstone Grey Worm and his Unsullied come for [[varys|Varys]] with shackles and take him to the shore, where [[drogon|Drogon]] burns him at [[daenerys-targaryen|Daenerys]]’s command. Daenerys orders Grey Worm to ready the Unsullied for the attack on King’s Landing. When Drogon blasts a gate open, Grey Worm leads the army through and cuts down the Golden Company, spearing its fleeing captain in the back. In the streets the Lannister soldiers lay down their weapons and the bells ring. But Daenerys begins to burn the city, and Grey Worm hurls his spear into the Lannister captain, who has surrendered. The army falls on soldiers and townsfolk alike, and Grey Worm keeps killing, ignoring [[jon-snow|Jon]], who tries to hold his own men back.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344],
      { it: 'Giustizia per la regina', en: 'Justice for the queen' },
      {
        it: 'Ad Approdo del Re Verme Grigio sta per giustiziare i prigionieri Lannister quando [[jon-snow|Jon]] gli afferra il braccio. Gli Immacolati puntano le lance contro Jon finché [[davos-seaworth|Davos]] non lo porta via, e Verme Grigio taglia la gola ai prigionieri. Alle porte [[daenerys-targaryen|Daenerys]] nomina Verme Grigio maestro della guerra, a capo di tutto l’esercito. Dopo che Jon l’ha uccisa, gli Immacolati tengono prigioniero Jon. Settimane dopo Verme Grigio conduce [[tyrion-lannister|Tyrion]] alla Fossa del Drago, ricambia le minacce di [[sansa-stark|Sansa]], rifiuta le terre dell’Altopiano offerte da Davos e chiede giustizia per la regina. Lascia ai lord scegliere un sovrano, ma protesta quando re [[bran-stark|Bran]] nomina Tyrion Primo Cavaliere. Al porto gli sguardi di Verme Grigio e di Jon si incrociano, quello di Verme Grigio carico di rabbia, e gli Immacolati salpano per Naath, per proteggere il popolo di [[missandei|Missandei]].',
        en: 'In the streets of King’s Landing Grey Worm is about to execute the Lannister prisoners when [[jon-snow|Jon]] grabs Grey Worm’s arm. The Unsullied turn their spears on Jon until [[davos-seaworth|Davos]] leads Jon away, and Grey Worm cuts the prisoners’ throats. At the gates [[daenerys-targaryen|Daenerys]] makes Grey Worm her Master of War, at the head of all her forces. After Jon kills her, the Unsullied keep Jon prisoner. Weeks later Grey Worm brings [[tyrion-lannister|Tyrion]] to the Dragonpit, trades threats with [[sansa-stark|Sansa]], turns down Davos’s offer of land in the Reach, and demands justice for the queen. He leaves the choice of a ruler to the lords, but objects when King [[bran-stark|Bran]] makes Tyrion his Hand. At the harbour Grey Worm glares at Jon as their eyes meet, and the Unsullied sail for Naath, to protect [[missandei|Missandei]]’s people.',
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
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [54, 322, 'envoys-by-sea'],
      { it: 'Un’offerta per la regina', en: 'An offer for the queen' },
      {
        it: 'Razdal mo Eraz arriva a Meereen dal mare con gli inviati di Astapor e di Volantis, per incontrare [[tyrion-lannister|Tyrion]], [[grey-worm|Verme Grigio]], [[missandei|Missandei]] e [[varys|Varys]]. I padroni offrono di pagare la regina perché lasci la Baia degli Schiavisti. Quando Missandei difende la regina per aver liberato gli schiavi, Razdal risponde che la schiavitù esiste da secoli. Tyrion offre sette anni per abolirla, con un compenso ai padroni per le perdite, se smetteranno di sostenere i Figli dell’Arpia, e lascia loro il tempo di pensarci.',
        en: 'Razdal mo Eraz comes to Meereen by sea with envoys of Astapor and Volantis to meet [[tyrion-lannister|Tyrion]], [[grey-worm|Grey Worm]], [[missandei|Missandei]] and [[varys|Varys]]. The masters offer to pay the queen to sail away from Slaver’s Bay. When Missandei defends the queen for freeing the slaves, Razdal answers that slavery has existed for centuries. Tyrion offers seven years to end it, with payment for the owners’ losses, if the masters stop backing the Sons of the Harpy, and gives them time to consider.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'Le condizioni dei padroni', en: 'The masters’ terms' },
      {
        it: 'Mentre la loro flotta bombarda Meereen, Razdal mo Eraz e altri due padroni incontrano [[daenerys-targaryen|Daenerys]]. Lasceranno andare lei e [[tyrion-lannister|Tyrion]] se consegnerà gli Immacolati e [[missandei|Missandei]] per essere rivenduti e lascerà uccidere i suoi draghi. Daenerys risponde di essere venuta a offrire loro la possibilità di arrendersi, e i suoi draghi bruciano alcune navi della loro flotta. I loro soldati li abbandonano, e Tyrion dice che uno dei padroni deve morire. Razdal e l’altro padrone di alto lignaggio accusano il terzo per la sua nascita umile, ma [[grey-worm|Verme Grigio]] taglia la gola a entrambi.',
        en: 'While their fleet bombards Meereen, Razdal mo Eraz and two other masters meet [[daenerys-targaryen|Daenerys]]. They will let her and [[tyrion-lannister|Tyrion]] leave if she hands over the Unsullied and [[missandei|Missandei]] to be sold again and lets her dragons be killed. Daenerys answers that she came to offer them a chance to surrender, and her dragons burn ships of their fleet. Their soldiers abandon them, and Tyrion says that one master must die. Razdal and the other highborn master blame the third for his low birth, but [[grey-worm|Grey Worm]] cuts both their throats.',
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
    inBooks(
      [33, 201],
      { it: 'Fuori Meereen', en: 'Outside Meereen' },
      {
        it: 'Mero, il Bastardo del Titano, è scomparso durante la battaglia di Yunkai, e i Secondi Figli hanno scelto un nuovo comandante. Fuori Meereen Mero trova [[daenerys-targaryen|Daenerys]] che visita gli accampamenti dei liberti con [[missandei|Missandei]] e il vecchio scudiero [[arstan-whitebeard|Arstan]], e la attacca. Arstan lo abbatte con il solo bastone, e Mero muore lì, nell’accampamento. Al padiglione della regina [[jorah-mormont|ser Jorah]] resta sconvolto nel sapere che uno scudiero con un bastone ha battuto Mero con tanta facilità.',
        en: 'Mero, the Titan’s Bastard, vanished during the fight at Yunkai, and the Second Sons have chosen a new commander. Outside Meereen Mero finds [[daenerys-targaryen|Daenerys]] visiting the camps of her freedmen with [[missandei|Missandei]] and the old squire [[arstan-whitebeard|Arstan]], and attacks her. Arstan strikes him down with his staff alone, and Mero dies there in the camp. At the queen’s pavilion [[jorah-mormont|Ser Jorah]] is shocked to learn that a squire with a staff could beat Mero so easily.',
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
    onScreen(
      [31, 201],
      { it: 'Una lezione di botanica', en: 'A lesson in botany' },
      {
        it: 'Daario e [[grey-worm|Verme Grigio]] passano la notte a vedere chi tiene più a lungo la spada in equilibrio, per l’onore di cavalcare accanto a [[daenerys-targaryen|Daenerys]]. Lei li manda entrambi in coda con il bestiame, ed entrambi lasciano cadere le spade quando dice che il vincitore dovrà trovarsi un’altra regina. Daario prende in giro Verme Grigio per come guarda [[missandei|Missandei]]. Più tardi lascia il suo posto per portare dei fiori a Daenerys, e ne fa una lezione sulle piante della Baia degli Schiavisti: Daenerys deve conoscere la terra che vuole governare.',
        en: 'Daario and [[grey-worm|Grey Worm]] spend the night seeing who can balance his sword longer, for the honor of riding beside [[daenerys-targaryen|Daenerys]]. She sends them both to the rear with the livestock, and both drop their swords when she says the winner will need a new queen. Daario teases Grey Worm about the way he looks at [[missandei|Missandei]]. Later Daario slips away from his post to bring Daenerys flowers, and makes them a lesson in the plants of Slaver’s Bay: she must know the land she means to rule.',
      },
    ),
    onScreen(
      [33, 201],
      { it: 'Un campione a piedi', en: 'A champion on foot' },
      {
        it: 'Alle porte di Meereen la città manda fuori un campione a cavallo. [[daenerys-targaryen|Daenerys]] rifiuta [[grey-worm|Verme Grigio]], [[jorah-mormont|ser Jorah]] e [[barristan-selmy|ser Barristan]], e accetta Daario, il comandante dei Secondi Figli. Daario rinuncia al cavallo, dicendo che i cavalli non sono intelligenti come gli uomini. Quando il campione carica, Daario abbatte il cavallo con il suo stiletto e taglia con l’arakh la testa del cavaliere stordito. Quando quelli di Meereen rispondono con una raffica di frecce, Daario orina in segno di sfida.',
        en: 'At the gates of Meereen the city sends out a mounted champion. [[daenerys-targaryen|Daenerys]] refuses [[grey-worm|Grey Worm]], [[jorah-mormont|Ser Jorah]] and [[barristan-selmy|Ser Barristan]], and accepts Daario, the commander of the Second Sons. Daario declines a horse, saying that horses are not as clever as men. When the champion charges, Daario brings the horse down with his stiletto and cuts off the dazed rider’s head with his arakh. When the Meereenese answer with a volley of arrows, Daario urinates in defiance.',
      },
    ),
    onScreen(
      [35, 288],
      { it: 'Novantatré navi', en: 'Ninety-three ships' },
      {
        it: 'A un consiglio nella Grande Piramide Daario annuncia che i Secondi Figli hanno preso, per suo ordine, le novantatré navi della flotta di Meereen. Quando [[daenerys-targaryen|Daenerys]] gli chiede perché l’abbia fatto senza che nessuno glielo ordinasse, Daario risponde di aver sentito che a lei piacciono le navi. Con Joffrey morto, la regina pensa di salpare per Westeros, ma arriva la notizia che i Saggi Padroni hanno ripreso Yunkai e che ad Astapor comanda un macellaio. Daenerys decide di restare a Meereen e governare.',
        en: 'At a council in the Great Pyramid, Daario announces that the Second Sons have taken the ninety-three ships of Meereen’s fleet on his orders. When [[daenerys-targaryen|Daenerys]] asks why he did so without being told, Daario answers that he heard she liked ships. With Joffrey dead, the queen weighs sailing for Westeros, but word comes that the Wise Masters have retaken Yunkai and that a butcher rules in Astapor. Daenerys decides to stay in Meereen and rule.',
      },
    ),
    onScreen(
      [37, 308],
      { it: 'La guerra e le donne', en: 'War and women' },
      {
        it: 'Daario va con dei fiori negli appartamenti di [[daenerys-targaryen|Daenerys]] nella Grande Piramide. Quando lei lo respinge, dice di avere solo due talenti, la guerra e le donne, giura che la propria spada e la propria vita sono di lei, e le chiede di mandarlo a uccidere i suoi nemici. Daenerys sceglie l’altro talento e gli ordina di togliersi i vestiti. La mattina dopo, uscendo dalla camera della regina, Daario incontra [[jorah-mormont|ser Jorah]] e gli dice che è un buon momento per parlarle, perché è di ottimo umore. Daenerys manda Daario e i Secondi Figli a riprendere Yunkai; su consiglio di Jorah, ai padroni della città verrà offerta una scelta invece della morte.',
        en: 'Daario comes to [[daenerys-targaryen|Daenerys]]’s chambers in the Great Pyramid with flowers. When she refuses him, he says he has only two talents, war and women, swears that his sword and his life are hers, and asks to be sent to kill her enemies. Daenerys chooses the other talent and orders him to take off his clothes. The next morning, leaving the queen’s bedchamber, Daario meets [[jorah-mormont|Ser Jorah]] and tells him that it is a good time to see her, as she is in a very good mood. Daenerys sends Daario and the Second Sons to retake Yunkai; at Jorah’s urging, the masters there will be offered a choice instead of death.',
      },
    ),
    inBooks(
      [33, 201],
      { it: 'Occhi azzurri', en: 'Blue eyes' },
      {
        it: 'Nella marcia verso Meereen Daario guida l’avanguardia di [[daenerys-targaryen|Daenerys]]. Ogni giorno le porta fiori e piante, e cerca di risparmiarle la vista dei bambini schiavi che i Grandi Padroni hanno ucciso lungo la strada. Al consiglio di guerra dice che gli Immacolati potrebbero prendere le porte con le asce, perché per loro l’olio bollente è un bagno caldo; [[grey-worm|Verme Grigio]] risponde che l’olio li accecherebbe e li ucciderebbe. Daenerys continua a pensare agli occhi azzurri di Daario, ma ha una città da prendere.',
        en: 'On the march to Meereen Daario leads [[daenerys-targaryen|Daenerys]]’s van. Each day he brings her flowers and plants, and he tries to spare her the sight of the slave children the Great Masters have killed along the road. At the war council he says the Unsullied could take the gates with axes, since to them boiling oil is a warm bath; [[grey-worm|Grey Worm]] answers that the oil would blind and kill them. Daenerys keeps thinking of Daario’s blue eyes, but she has a city to take.',
      },
    ),
    inBooks(
      [38, 215],
      { it: 'Un decimo di ogni vendita', en: 'A tenth of every sale' },
      {
        it: 'Meereen è caduta, e i Corvi della Tempesta di Daario riscuotono un decimo ogni volta che qualcuno si vende come schiavo. Quando [[daenerys-targaryen|Daenerys]] esilia [[jorah-mormont|ser Jorah]], Daario la avverte che non avrebbe dovuto lasciar andare Jorah: potrebbe pentirsi di non averlo tenuto vicino, o di non averlo fatto uccidere. Poi la regina decide di restare a Meereen e di imparare a governare, prima di pensare al trono di Westeros.',
        en: 'Meereen has fallen, and Daario’s Stormcrows collect a tenth whenever someone sells themselves into slavery. When [[daenerys-targaryen|Daenerys]] exiles [[jorah-mormont|Ser Jorah]], Daario warns her that she should not have let Jorah go: she may come to regret not keeping him near, or not having him killed. Then the queen decides to stay in Meereen and learn to rule, before she thinks of the throne of Westeros.',
      },
    ),
    // Meereen (#1871). The show's alone: A Feast for Crows has no Meereen
    // chapter, and the books tell this Meereen in A Dance with Dragons, past
    // the stage (#852). Each story is ordered by a Meereen chapter its
    // episode page lists, or by the pair of the step it tells.
    onScreen(
      [41, 274],
      { it: 'Il ragazzo delle fosse', en: 'The boy from the pits' },
      {
        it: 'Daario e un nobile di Meereen tornano da Yunkai e riferiscono a [[daenerys-targaryen|Daenerys]]: i Saggi Padroni cederanno il potere a un consiglio di ex schiavi ed ex padroni, ma chiedono che Daenerys riapra le fosse da combattimento. Daenerys rifiuta. Più tardi Daario le racconta di essere cresciuto combattendo nelle fosse, che gli hanno dato l’abilità per entrare nei Secondi Figli, dove ha conosciuto Daenerys, e la convince a ripensarci. Saputo che [[drogon|Drogon]] non si vede da settimane, Daario sottolinea l’ironia di una regina dei draghi senza draghi.',
        en: 'Daario and a Meereenese nobleman come back from Yunkai and report to [[daenerys-targaryen|Daenerys]]: the Wise Masters will hand power to a council of former slaves and former masters, but they ask Daenerys to reopen the fighting pits. Daenerys refuses. Later Daario tells her that he grew up fighting in the pits, which gave him the skills that took him into the Second Sons, where he met Daenerys, and he persuades her to reconsider. Hearing that [[drogon|Drogon]] has not been seen in weeks, Daario remarks on the irony of a dragon queen with no dragons.',
      },
    ),
    onScreen(
      [42, 215],
      { it: 'Spie in città', en: 'Spies in the city' },
      {
        it: 'Daario guida [[grey-worm|Verme Grigio]] alla casa di un Figlio dell’Arpia ritenuto responsabile dell’uccisione del soldato. I suoi Secondi Figli, spiega Daario, sono spie migliori degli Immacolati, perché danno meno nell’occhio e condividono i vizi dei loro informatori. Per dimostrarlo, Daario pianta il pugnale in un falso muro e ferisce gravemente l’uomo nascosto dietro. Al consiglio di [[daenerys-targaryen|Daenerys]] Daario riferisce che il prigioniero sa ben poco. Quando un liberto del consiglio uccide il prigioniero, Daenerys fa decapitare il liberto da Daario in pubblico, e scoppia una rivolta.',
        en: 'Daario leads [[grey-worm|Grey Worm]] to the house of a Son of the Harpy said to be behind the soldier’s murder. His Second Sons, Daario explains, make better spies than the Unsullied, since they draw less notice and share the vices of their informants. To prove it, Daario stabs his dagger through a false wall and badly wounds the man hiding behind it. At [[daenerys-targaryen|Daenerys]]’s council Daario reports that the prisoner knows very little. When a freedman of the council kills the prisoner, Daenerys has Daario behead the freedman in public, and a riot breaks out.',
      },
    ),
    onScreen(
      [44, 283, 'rhaegars-songs'],
      { it: 'I supplici del giorno', en: 'The day’s supplicants' },
      {
        it: 'Daario annuncia a [[daenerys-targaryen|Daenerys]] che i supplici del giorno la aspettano nella sala del trono, e primo fra tutti [[hizdahr-zo-loraq|Hizdahr zo Loraq]]. Daario la proteggerà, e Daenerys dà a [[barristan-selmy|ser Barristan]] il giorno libero. Daario è accanto a Daenerys quando Hizdahr le chiede ancora una volta di riaprire le fosse da combattimento, e lei rifiuta di nuovo. Intanto i Figli dell’Arpia attaccano nelle strade, e Barristan, uscito in città, muore combattendo contro di loro.',
        en: 'Daario tells [[daenerys-targaryen|Daenerys]] that the day’s supplicants are waiting in the throne room, [[hizdahr-zo-loraq|Hizdahr zo Loraq]] first among them. Assured that Daario will guard her, Daenerys gives [[barristan-selmy|Ser Barristan]] the day off. Daario is beside Daenerys when Hizdahr asks her once more to reopen the fighting pits, and she refuses again. Meanwhile the Sons of the Harpy attack in the streets, and Barristan, out in the city, dies fighting them.',
      },
    ),
    onScreen(
      [45, 295],
      { it: 'Le grandi famiglie', en: 'The great families' },
      {
        it: 'Daario e [[daenerys-targaryen|Daenerys]] vegliano il corpo di [[barristan-selmy|ser Barristan]], e [[hizdahr-zo-loraq|Hizdahr]] viene a porgere le condoglianze. Daario propone di ritirarsi intorno alla piramide e dare la caccia ai Figli dell’Arpia da lì; Daenerys sceglie invece un’altra idea di Daario e fa arrestare i capi delle grandi famiglie, Hizdahr compreso. Nelle catacombe Daario spinge uno dei prigionieri verso i draghi, e [[rhaegal|Rhaegal]] brucia vivo quell’uomo prima che Rhaegal e [[viserion|Viserion]] lo divorino. Più tardi Daenerys racconta a [[missandei|Missandei]] che Daario vorrebbe farle giustiziare tutti i Grandi Padroni.',
        en: 'Daario and [[daenerys-targaryen|Daenerys]] keep watch over [[barristan-selmy|Ser Barristan]]’s body, and [[hizdahr-zo-loraq|Hizdahr]] comes to offer his condolences. Daario suggests pulling back around the pyramid and hunting the Sons of the Harpy from there; instead Daenerys takes up another of his ideas and has the heads of the great families seized, Hizdahr among them. In the catacombs Daario pushes one of the captives toward the dragons, and [[rhaegal|Rhaegal]] burns that man alive before Rhaegal and [[viserion|Viserion]] devour him. Later Daenerys tells [[missandei|Missandei]] that Daario wants her to execute all the Great Masters.',
      },
    ),
    onScreen(
      [47, 315],
      { it: 'Una proposta', en: 'A proposal' },
      {
        it: 'A letto con [[daenerys-targaryen|Daenerys]], Daario le chiede se presto [[hizdahr-zo-loraq|Hizdahr]] prenderà lì il posto di Daario, e Daenerys trova divertente la gelosia di Daario. Daario si propone come marito al posto di Hizdahr, e Daenerys rifiuta. Allora Daario le consiglia di far arrestare tutti i Grandi, i Saggi e i Buoni Padroni il giorno in cui riapriranno le fosse da combattimento, e di farli giustiziare. Daenerys inorridisce: è una regina, non una macellaia.',
        en: 'In bed with [[daenerys-targaryen|Daenerys]], Daario asks whether [[hizdahr-zo-loraq|Hizdahr]] will soon take Daario’s place there, and Daenerys finds Daario’s jealousy amusing. Daario offers himself as her husband instead of Hizdahr, and Daenerys refuses. Daario then advises her to seize all the Great, Wise and Good Masters on the day the fighting pits reopen, and have them executed. Daenerys is horrified: she is a queen, not a butcher.',
      },
    ),
    onScreen(
      [49, 324],
      { it: 'Velocità contro stazza', en: 'Speed against size' },
      {
        it: 'Nel palco reale della grande fossa Daario consiglia a [[daenerys-targaryen|Daenerys]] di puntare sul combattente più piccolo, perché la velocità batte la stazza, mentre fa roteare il pugnale intorno alla testa di [[hizdahr-zo-loraq|Hizdahr]]; vince il più grosso, come aveva previsto Hizdahr. [[jorah-mormont|Jorah]] vince la mischia, poi scaglia una lancia contro un Figlio dell’Arpia che si avvicinava alle spalle di Daario. Quando attaccano i Figli dell’Arpia, Daario ne uccide molti e vede Hizdahr pugnalato più e più volte. Con Jorah, Daario porta Daenerys al centro della fossa, dove li accerchiano, finché scende [[drogon|Drogon]]. Daario guarda Daenerys volare via in groppa al drago.',
        en: 'In the royal box of the great pit, Daario tells [[daenerys-targaryen|Daenerys]] to bet on the smaller fighter, since speed beats size, while twirling his dagger around [[hizdahr-zo-loraq|Hizdahr]]’s head; the larger man wins, as Hizdahr predicted. [[jorah-mormont|Jorah]] wins the melee, then hurls a spear into a Son of the Harpy creeping up behind Daario. As the Sons of the Harpy attack, Daario kills many of them and sees Hizdahr stabbed again and again. With Jorah, Daario takes Daenerys to the middle of the pit, where they are surrounded, until [[drogon|Drogon]] comes down. Daario watches Daenerys fly away on the dragon’s back.',
      },
    ),
    onScreen(
      [50, 327, 'the-search'],
      { it: 'La partenza', en: 'Riding out' },
      {
        it: 'Ora che [[daenerys-targaryen|Daenerys]] è volata via su [[drogon|Drogon]], Daario discute nella sala del trono con [[tyrion-lannister|Tyrion]] e [[jorah-mormont|Jorah]] del tradimento di Jorah, ma decidono di non giudicare nulla senza la regina. Drogon è stato visto portarla verso nord, e Daario e Jorah andranno a cercarla. Daario rifiuta di portare con sé Tyrion o [[grey-worm|Verme Grigio]], ancora convalescente: Verme Grigio deve comandare gli Immacolati e tenere la città sotto controllo, e Tyrion è l’unico con esperienza politica. Con l’aiuto di [[missandei|Missandei]], dice Daario, i due terranno Meereen. Poi Daario e Jorah partono a cavallo.',
        en: 'With [[daenerys-targaryen|Daenerys]] gone, Daario argues in the throne room with [[tyrion-lannister|Tyrion]] and [[jorah-mormont|Jorah]] over Jorah’s betrayal, but they agree to judge nothing without the queen. [[drogon|Drogon]] was seen carrying her north, and Daario and Jorah will go after her. Daario refuses to take Tyrion or [[grey-worm|Grey Worm]], who is still recovering: Grey Worm must command the Unsullied and keep the city under control, while Tyrion is the only one with political experience. With [[missandei|Missandei]]’s help, Daario says, the two can hold Meereen. Then Daario and Jorah ride out.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    onScreen(
      [51, 344, 'the-ring-in-the-grass'],
      { it: 'Impronte di zoccoli', en: 'Hoof prints' },
      {
        it: 'Daario e [[jorah-mormont|Jorah]] cercano [[daenerys-targaryen|Daenerys]] nel Mare Dothraki. Lungo la strada Daario fa ammettere a Jorah di amare Daenerys. Trovano i resti di un montone carbonizzato dal fuoco di [[drogon|Drogon]], e così sanno di essere sulla pista giusta. Lì vicino il terreno è segnato da molte impronte di zoccoli, e Jorah capisce che di lì sono passati dei dothraki. Poi Jorah trova l’anello che Daenerys ha lasciato cadere a terra.',
        en: 'Daario and [[jorah-mormont|Jorah]] search the Dothraki Sea for [[daenerys-targaryen|Daenerys]]. On the way Daario gets Jorah to admit that he loves Daenerys. They find the remains of a ram charred by [[drogon|Drogon]]’s fire, so they know that they are on the right track. Numerous hoof prints mark the ground nearby, and Jorah realises that Dothraki have passed that way. Jorah then finds the ring that Daenerys dropped on the ground.',
      },
    ),
    onScreen(
      [54, 344],
      { it: 'Lo stiletto', en: 'The stiletto' },
      {
        it: 'Daario e [[jorah-mormont|Jorah]] lasciano le armi fuori da Vaes Dothrak, ma Daario ha portato con sé di nascosto uno stiletto. Prima di entrare, Daario vede il morbo grigio di Jorah. Quando due cavalieri dothraki non credono alla storia di Jorah, Daario si occupa di uno, poi salva Jorah dall’altro con lo stiletto, e spacca la testa dell’uomo con una pietra per nascondere la ferita della lama. I due trovano [[daenerys-targaryen|Daenerys]], che annulla la loro fuga e dice di avere un piano. Daario e Jorah uccidono le guardie del tempio e ne sbarrano la porta. Quando Daenerys esce illesa dal tempio dei khal in fiamme, Daario si inchina con la folla, sbalordito.',
        en: 'Daario and [[jorah-mormont|Jorah]] discard their weapons outside Vaes Dothrak, but Daario has smuggled in a stiletto. Before they go in, Daario sees Jorah’s greyscale. When two Dothraki riders see through Jorah’s story, Daario deals with one, then saves Jorah from the other with the stiletto, and smashes the man’s skull with a rock to hide the blade. They find [[daenerys-targaryen|Daenerys]], who cancels their escape and tells them she has a plan. Daario and Jorah kill the temple’s guards and bar its door. When she walks unharmed out of the burning temple of the khals, Daario bows with the crowd, awestruck.',
      },
    ),
    onScreen(
      [56, 343, 'all-of-them-bloodriders'],
      { it: 'Mille navi', en: 'A thousand ships' },
      {
        it: '[[daenerys-targaryen|Daenerys]] cavalca con Daario alla testa del suo nuovo khalasar e chiede quanto ci vorrà per arrivare a Meereen e quante navi servano per portare il suo esercito oltre il Mare Stretto. Una settimana, risponde Daario, e almeno mille navi. Daario le dice che non è una sovrana, ma una conquistatrice. Daenerys ferma il khalasar e va avanti da sola. Quando Daario sta per andarla a cercare, sopra di loro passa l’ombra di un drago, e [[drogon|Drogon]] atterra davanti ai dothraki con Daenerys in groppa.',
        en: '[[daenerys-targaryen|Daenerys]] rides with Daario at the head of her new khalasar and asks how long it will take to reach Meereen and how many ships would carry her army across the Narrow Sea. A week, Daario answers, and at least a thousand ships. Daario tells her that she is not a ruler but a conqueror. Daenerys halts the khalasar and rides ahead alone. When Daario is about to go after her, a dragon’s shadow passes overhead, and [[drogon|Drogon]] lands before the Dothraki with Daenerys on his back.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'I dothraki alle porte', en: 'The Dothraki at the gates' },
      {
        it: 'Mentre [[daenerys-targaryen|Daenerys]] vola su [[drogon|Drogon]] sopra la baia, e [[rhaegal|Rhaegal]] e [[viserion|Viserion]] si liberano per bruciare con loro le navi degli schiavisti, Daario arriva a Meereen alla testa dell’orda dothraki della regina. Alle porte della città Daario e i dothraki piombano sui Figli dell’Arpia e li mettono in rotta.',
        en: 'While [[daenerys-targaryen|Daenerys]] rides [[drogon|Drogon]] out over the bay, and [[rhaegal|Rhaegal]] and [[viserion|Viserion]] break free to burn the slavers’ ships with them, Daario arrives at Meereen at the head of the queen’s Dothraki horde. At the city gates Daario and the Dothraki fall on the Sons of the Harpy and rout them.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Lasciato indietro', en: 'Left behind' },
      {
        it: 'Daario dice a [[daenerys-targaryen|Daenerys]] che la flotta è quasi pronta. Lei gli dice che non salperà con lei: resterà a Meereen con i Secondi Figli per mantenere la pace finché la città non potrà scegliersi da sola chi la governa, e lei non può portare il suo amante a Westeros finché il matrimonio è il suo modo migliore per trovare alleati. Daario la supplica di portarlo con sé, poi capisce che è stato [[tyrion-lannister|Tyrion]] a consigliarla e ammette che è una mossa saggia. Daenerys gli promette istruzioni per governare quella che ora si chiama Baia dei Draghi, e Daario prende congedo.',
        en: 'Daario tells [[daenerys-targaryen|Daenerys]] that the fleet is nearly ready. She tells him that he will not sail with her: he will stay in Meereen with the Second Sons to keep the peace until the city can choose its own ruler, and she cannot bring her lover to Westeros while marriage is her best way to win allies. Daario begs her to take him, then sees that [[tyrion-lannister|Tyrion]] has advised her and admits that it is a sound move. Daenerys promises him instructions for governing what is now called the Bay of Dragons, and Daario takes his leave.',
      },
    ),
    inBooks(
      [58, 295],
      { it: 'Di ritorno dal passo', en: 'Back from the pass' },
      {
        it: 'Daario è tornato a Meereen dopo aver portato i suoi Corvi della Tempesta a Lhazar e aver combattuto una compagnia rivale al passo di Khyzai. [[daenerys-targaryen|Daenerys]] lo fa chiamare subito, ma quando lui le suggerisce di fare strage dei padroni che si raduneranno per il suo banchetto di nozze, lei si arrabbia e lo manda via. Ordina ai Corvi della Tempesta di sorvegliare le campagne e il passo, e dice a [[barristan-selmy|ser Barristan]] che Daario dovrà riferire a lui e non incontrarla mai più di persona.',
        en: 'Daario has come back to Meereen after taking his Stormcrows to Lhazar and fighting a rival company at the Khyzai Pass. [[daenerys-targaryen|Daenerys]] sends for him at once, but when he suggests that she slaughter the masters who will gather for her wedding feast, she is angered and sends him away. She orders the Stormcrows out to guard the hinterlands and the pass, and tells [[barristan-selmy|Ser Barristan]] that Daario must report to him and never meet with her directly again.',
      },
    ),
    inBooks(
      [54, 308],
      { it: 'Voltagabbana', en: 'Turncloaks' },
      {
        it: 'Daario rientra a Meereen con una ferita di balestra alla tempia. Dice a [[daenerys-targaryen|Daenerys]] che diversi mercenari di Yunkai sono passati dalla sua parte, ma che i Secondi Figli sono passati dalla parte di Yunkai; dice di aver ucciso uno dei suoi sergenti che voleva disertare. Quelli di Yunkai marciano sulla città. Daenerys fa chiudere le porte, e alla fine porta Daario nel suo letto.',
        en: 'Daario rides back into Meereen with a crossbow wound at his temple. He tells [[daenerys-targaryen|Daenerys]] that several of Yunkai’s sellswords have come over to him, but that the Second Sons have gone over to Yunkai; he says that he killed one of his own serjeants who wanted to defect. The Yunkai’i are marching on the city. Daenerys orders the gates closed, and at last takes Daario to her bed.',
      },
    ),
    inBooks(
      [56, 315],
      { it: 'Tre dorniani', en: 'Three Dornishmen' },
      {
        it: 'Daario si sveglia accanto a [[daenerys-targaryen|Daenerys]] e le chiede di sposare lui invece di [[hizdahr-zo-loraq|Hizdahr]], anche se sa che lei non può. Le porta tre dorniani che hanno lasciato la loro compagnia per i suoi Corvi della Tempesta, e che rivelano che uno di loro è [[quentyn-martell|Quentyn Martell]], venuto con un patto di nozze. Daario non si fida di loro. Bacia la regina in pubblico, facendo infuriare [[barristan-selmy|ser Barristan]], e non va alle sue nozze con Hizdahr.',
        en: 'Daario wakes beside [[daenerys-targaryen|Daenerys]] and asks her to marry him instead of [[hizdahr-zo-loraq|Hizdahr]], though he knows that she cannot. He brings her three Dornishmen who have deserted their company for his Stormcrows, and who reveal that one of them is [[quentyn-martell|Quentyn Martell]], come with a marriage pact. Daario distrusts them. He kisses the queen in public, angering [[barristan-selmy|Ser Barristan]], and stays away from her wedding to Hizdahr.',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'Ostaggio di Yunkai', en: 'A hostage of Yunkai' },
      {
        it: 'Daario è scontento del matrimonio della regina. Quando [[quentyn-martell|Quentyn]] ha rivelato che il suo gruppo della Compagnia del Vento aveva l’ordine di disertare, Daario stava per ucciderli tutti nella sua furia, finché [[grey-worm|Verme Grigio]] non lo ha fermato e ha fatto imprigionare il gruppo. Ora Daario è uno dei sette ostaggi che [[daenerys-targaryen|Daenerys]] consegna al campo di Yunkai per la pace, insieme a [[jhogo|Jhogo]] e al suo ammiraglio. Daenerys è sollevata che lui non sia al banchetto, dove tra i suoi ospiti siede il capitano dei Secondi Figli.',
        en: 'Daario is unhappy with the queen’s marriage. When [[quentyn-martell|Quentyn]] revealed that his band of Windblown had been ordered to defect, Daario nearly killed them all in his rage, until [[grey-worm|Grey Worm]] stopped him and had the band imprisoned. Now Daario is one of seven hostages [[daenerys-targaryen|Daenerys]] gives to the Yunkish camp for the peace, with [[jhogo|Jhogo]] and her admiral. Daenerys is relieved that he is not at the feast, where the captain of the Second Sons sits among her guests.',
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
    // King’s Landing, the fourth stage (#1771).
    onScreen(
      [34, 216],
      { it: 'La partenza per Alto Giardino', en: 'Leaving for Highgarden' },
      {
        it: 'Olenna annuncia alla nipote [[margaery-tyrell|Margaery]] la propria partenza per Alto Giardino. Le parla delle prossime nozze con il nuovo re, [[tommen-baratheon|Tommen]], e la avverte che [[cersei-lannister|Cersei]] metterà Tommen contro Margaery se lei non agisce in fretta. Per ora Cersei è occupata ad accusare il fratello [[tyrion-lannister|Tyrion]] dell’omicidio del figlio. Margaery chiede come possa Olenna essere certa che Tyrion sia innocente; Olenna risponde che lo è di sicuro, e chiude il discorso.',
        en: 'Olenna tells her granddaughter [[margaery-tyrell|Margaery]] that she herself is about to leave for Highgarden. She speaks of Margaery’s coming marriage to the new king, [[tommen-baratheon|Tommen]], and warns that [[cersei-lannister|Cersei]] will turn Tommen against Margaery unless she acts fast. For now Cersei is busy accusing her brother [[tyrion-lannister|Tyrion]] of murdering her son. Margaery asks how Olenna can be sure Tyrion is innocent; Olenna says he certainly is, and firmly ends the talk.',
      },
    ),
    inBooks(
      [32, 204],
      { it: 'Le nozze reali', en: 'The royal wedding' },
      {
        it: 'Mentre gli ospiti entrano nel salone per il banchetto di nozze di re [[joffrey-baratheon|Joffrey]] e della nipote [[margaery-tyrell|Margaery]], Olenna va da [[sansa-stark|Sansa]] a dirle quanto è bella. Durante il banchetto Joffrey costringe lo zio [[tyrion-lannister|Tyrion]] a servirgli il vino. Quando il re comincia a soffocare, Olenna e Margaery gridano aiuto, ma la Guardia reale non può fare nulla, e Joffrey muore. [[cersei-lannister|Cersei]] fa arrestare Tyrion.',
        en: 'As the guests enter the ballroom for the wedding feast of King [[joffrey-baratheon|Joffrey]] and her granddaughter [[margaery-tyrell|Margaery]], Olenna comes over to tell [[sansa-stark|Sansa]] how beautiful she looks. During the feast Joffrey makes his uncle [[tyrion-lannister|Tyrion]] serve him wine. When the king begins to choke, Olenna and Margaery cry out for help, but the Kingsguard can do nothing, and Joffrey dies. [[cersei-lannister|Cersei]] has Tyrion arrested.',
      },
    ),
    // King’s Landing, the fifth stage (#1866).
    onScreen(
      [46, 269],
      { it: 'Chi sfama la città', en: 'Who feeds the city' },
      {
        it: 'Olenna torna ad Approdo del Re dopo aver saputo dell’arresto del nipote [[loras-tyrell|Loras]], e cerca di convincere [[cersei-lannister|Cersei]] a farlo liberare. Cersei insiste che ad arrestare Loras è stato il Credo Militante, non lei. Olenna avverte Cersei che Cersei sta mettendo in pericolo l’alleanza tra Lannister e Tyrell, la stessa che sfama la capitale. All’udienza della Fede l’[[high-sparrow|Alto Passero]] fa arrestare Loras in vista dell’inchiesta e fa arrestare anche [[margaery-tyrell|Margaery]]. Olenna guarda con disprezzo Cersei, che a stento nasconde la propria soddisfazione.',
        en: 'Olenna comes back to King’s Landing after hearing of her grandson [[loras-tyrell|Loras]]’s arrest, and tries to talk [[cersei-lannister|Cersei]] into freeing him. Cersei insists that the Faith Militant took Loras, not she. Olenna warns that Cersei is putting at risk the alliance of the Lannisters and the Tyrells, the alliance that feeds the capital. At the Faith’s hearing the [[high-sparrow|High Sparrow]] orders Loras held for the inquest and has [[margaery-tyrell|Margaery]] arrested too. Olenna looks with contempt at Cersei, who can barely hide her satisfaction.',
      },
    ),
    onScreen(
      [47, 269],
      { it: 'I molti e i pochi', en: 'The many and the few' },
      {
        it: 'Nel Grande Tempio di Baelor Olenna pretende che l’[[high-sparrow|Alto Passero]] liberi i nipoti, [[loras-tyrell|Loras]] e [[margaery-tyrell|Margaery]]. Lui rifiuta: le leggi degli dèi valgono per tutti allo stesso modo. Olenna prova a comprarlo, poi minaccia di fermare le forniture di cibo dei Tyrell alla città. L’Alto Passero le dice di pensare a che cosa accadrà quando i molti smetteranno di temere i pochi. Poi Olenna incontra [[petyr-baelish|Ditocorto]] nel bordello devastato di Ditocorto e gli ricorda la parte che entrambi hanno avuto nell’omicidio di [[joffrey-baratheon|Joffrey]]. Ditocorto promette a Olenna ciò che ha dato a Cersei: un bel giovane.',
        en: 'In the Great Sept, Olenna demands that the [[high-sparrow|High Sparrow]] free her grandchildren, [[loras-tyrell|Loras]] and [[margaery-tyrell|Margaery]]. He refuses: the gods’ laws apply to everyone alike. She tries to buy him, then threatens to stop the Tyrells’ shipments of food to the city. The High Sparrow tells her to think about what will happen when the many stop fearing the few. Olenna then meets [[petyr-baelish|Littlefinger]] in his ransacked brothel and reminds him of the part they both played in [[joffrey-baratheon|Joffrey]]’s murder. Littlefinger promises Olenna what he gave Cersei: a handsome young man.',
      },
    ),
    inBooks(
      [41, 233],
      { it: 'L’odore nel tempio', en: 'The smell in the sept' },
      {
        it: 'Alla veglia di [[tywin-lannister|lord Tywin]] nel Grande Tempio di Baelor, Olenna è accanto al figlio [[mace-tyrell|Mace]] quando [[cersei-lannister|Cersei]] gli dice che la carica di maestro del conio, destinata allo zio Garth, è andata a [[gyles-rosby|Gyles Rosby]]. Olenna fa notare il terribile odore nel tempio. Cersei non desidera altro che liberarsi di quella vecchia astuta, ma Olenna dice che non partirà finché la nipote [[margaery-tyrell|Margaery]] non avrà sposato [[tommen-baratheon|Tommen]].',
        en: 'At the wake for [[tywin-lannister|Lord Tywin]] in the Great Sept, Olenna stands with her son [[mace-tyrell|Mace]] when [[cersei-lannister|Cersei]] tells him that the post of master of coin, meant for his uncle Garth, has gone to [[gyles-rosby|Gyles Rosby]]. Olenna remarks on the terrible smell in the sept. Cersei would like nothing better than to be rid of the clever old woman, but Olenna says she will not leave until her granddaughter [[margaery-tyrell|Margaery]] is wed to [[tommen-baratheon|Tommen]].',
      },
    ),
    // The sixth stage, King’s Landing (#1972).
    onScreen(
      [53, 344, 'little-birds'],
      { it: 'La regina legittima', en: 'The rightful queen' },
      {
        it: 'Olenna partecipa al concilio ristretto di ser [[kevan-lannister|Kevan]] per chiedere la liberazione dei nipoti, [[margaery-tyrell|Margaery]] e [[loras-tyrell|Loras]]. [[cersei-lannister|Cersei]] entra con [[jaime-lannister|Jaime]] e ser [[gregor-clegane|Gregor]], e rivendica il suo posto di regina. Olenna la corregge: la regina è quella sposata con il re, ed è Margaery. Quando Cersei e Jaime avanzano le loro pretese, Kevan e il concilio escono dalla sala.',
        en: 'Olenna attends the small council of Ser [[kevan-lannister|Kevan]] to press for the release of her grandchildren, [[margaery-tyrell|Margaery]] and [[loras-tyrell|Loras]]. [[cersei-lannister|Cersei]] walks in with [[jaime-lannister|Jaime]] and Ser [[gregor-clegane|Gregor]], and claims her place as the queen. Olenna corrects her: the queen is the one married to the king, and that is Margaery. When Cersei and Jaime press their own demands, Kevan and the council walk out of the hall.',
      },
    ),
    onScreen(
      [54, 344],
      { it: 'Meglio il loro sangue', en: 'Better their blood' },
      {
        it: 'Olenna è con ser [[kevan-lannister|Kevan]] e [[jaime-lannister|Jaime]] quando [[cersei-lannister|Cersei]] rivela che l’[[high-sparrow|Alto Passero]] vuole costringere [[margaery-tyrell|Margaery]] alla camminata dell’espiazione. Olenna inorridisce. Jaime propone che l’esercito dei Tyrell entri in città e circondi il Grande Tempio mentre i soldati Lannister si fanno da parte. Olenna accetta: qualunque cosa facciano, si verserà sangue, e allora è meglio che sia quello dei passeri anziché il loro.',
        en: 'Olenna is with Ser [[kevan-lannister|Kevan]] and [[jaime-lannister|Jaime]] when [[cersei-lannister|Cersei]] tells them that the [[high-sparrow|High Sparrow]] means to make [[margaery-tyrell|Margaery]] walk in atonement. Olenna is horrified. Jaime proposes that the Tyrell army march into the city and surround the Great Sept while the Lannister soldiers stand aside. Olenna agrees: blood will be shed whatever they do, so it had better be the sparrows’ blood than their own.',
      },
    ),
    onScreen(
      [56, 326],
      { it: 'Battuti', en: 'Beaten' },
      {
        it: 'Olenna arriva al Grande Tempio in lettiga con l’esercito dei Tyrell, guidato dal figlio, [[mace-tyrell|Mace]], e da ser [[jaime-lannister|Jaime]], per fermare la camminata dell’espiazione di [[margaery-tyrell|Margaery]]. L’[[high-sparrow|Alto Passero]] annuncia che Margaery ha espiato portando un’altra anima alla Fede, e re [[tommen-baratheon|Tommen]] esce dal tempio per proclamare unite la Corona e la Fede. Quando Mace chiede che cosa stia succedendo, Olenna risponde disgustata che l’Alto Passero li ha battuti.',
        en: 'Olenna comes to the Great Sept in a litter with the Tyrell army, led by her son, [[mace-tyrell|Mace]], and Ser [[jaime-lannister|Jaime]], to stop [[margaery-tyrell|Margaery]]’s walk of atonement. The [[high-sparrow|High Sparrow]] announces that Margaery has atoned by bringing another into the Faith, and King [[tommen-baratheon|Tommen]] comes out of the sept to proclaim the crown and the Faith united. When Mace asks what is happening, Olenna answers in disgust that the High Sparrow has beaten them.',
      },
    ),
    onScreen(
      [57, 344],
      { it: 'Lasciare la capitale', en: 'Leaving the capital' },
      {
        it: 'Olenna incontra la nipote [[margaery-tyrell|Margaery]] sotto gli occhi della septa [[unella|Unella]], che Olenna insulta. Margaery difende la septa, parla della misericordia degli dèi e si rifiuta di lasciare re [[tommen-baratheon|Tommen]] per tornare ad Alto Giardino. Esorta invece Olenna a tornare a casa, e le fa scivolare in mano un foglio. Da sola, Olenna vi trova disegnata una rosa. Più tardi [[cersei-lannister|Cersei]] chiede a Olenna di restare e salvare la loro alleanza. Olenna accusa Cersei di aver armato la Fede, le dice che non le resta nessun amico e annuncia che lascerà la città appena possibile.',
        en: 'Olenna meets her granddaughter [[margaery-tyrell|Margaery]] under the eyes of Septa [[unella|Unella]], whom Olenna insults. Margaery defends the septa, speaks of the gods’ mercy and refuses to leave King [[tommen-baratheon|Tommen]]’s side for Highgarden. She urges Olenna to go home instead, and slips a paper into her hand. Alone, Olenna finds a rose drawn on it. Later [[cersei-lannister|Cersei]] asks Olenna to stay and save their alliance. Olenna blames Cersei for arming the Faith, tells her that she has no friends left, and says she will leave the city as soon as she can.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [60, 344, 'an-offer-in-the-water-gardens'],
      {
        it: 'Un’offerta nei Giardini dell’Acqua',
        en: 'An offer in the Water Gardens',
      },
      {
        it: 'Nei Giardini dell’Acqua Olenna, in lutto per il figlio e per i nipoti, incontra [[ellaria-sand|Ellaria]] e le Serpi delle Sabbie. Dice di non fidarsi di Ellaria, per la morte di [[doran-martell|Doran]] e del figlio di Doran, [[trystane-martell|Trystane]], e zittisce le Serpi delle Sabbie quando cercano di parlare. Ellaria sostiene che devono collaborare per sopravvivere, perché [[cersei-lannister|Cersei]] ha mosso guerra a entrambe. Olenna risponde che, ora che alla sua casata è stato tolto il futuro, la sopravvivenza non le interessa più. Ellaria offre a Olenna giustizia e vendetta. Allora [[varys|Varys]] si fa avanti e dà un nome allo scopo dell’alleanza: fuoco e sangue.',
        en: 'In the Water Gardens, Olenna, in mourning for her son and her grandchildren, meets [[ellaria-sand|Ellaria]] and the Sand Snakes. Olenna says she distrusts Ellaria for the deaths of [[doran-martell|Doran]] and of Doran’s son, [[trystane-martell|Trystane]], and silences the Sand Snakes when they try to speak. Ellaria argues that the two of them must work together to survive, since [[cersei-lannister|Cersei]] has made war on them both. Olenna answers that with her house’s future taken from her, survival is not what she wants. Ellaria offers Olenna justice and vengeance. Then [[varys|Varys]] steps out and names the aim of the alliance: fire and blood.',
      },
    ),
    // The war in the south (#2770).
    onScreen(
      [62, 344],
      { it: 'Sii un drago', en: 'Be a dragon' },
      {
        it: 'A Roccia del Drago Olenna siede al consiglio di [[daenerys-targaryen|Daenerys]], alla tavola dipinta. Quando Daenerys dice di non voler diventare la regina delle ceneri, Olenna la deride, come se il trono si potesse chiedere con gentilezza, e le ricorda che [[margaery-tyrell|Margaery]], amata dal popolo, è morta quando [[cersei-lannister|Cersei]] ha fatto saltare il Grande Tempio. Olenna non vuole mandare i soldati dei Tyrell contro Approdo del Re come propone [[tyrion-lannister|Tyrion]], ma accetta. Rimasta sola con Olenna, Daenerys dice di sapere che Olenna combatte per vendicarsi di Cersei, non per affetto verso Daenerys, e promette la pace. Olenna risponde che nessun Targaryen ha mai portato una pace duratura. Tyrion è intelligente, dice, ma Olenna è sopravvissuta a molti uomini intelligenti non dando loro ascolto. I lord sono pecore; Daenerys è un drago, e deve comportarsi da drago.',
        en: 'On Dragonstone, Olenna sits at [[daenerys-targaryen|Daenerys]]’s council around the painted table. When Daenerys says she will not become the queen of the ashes, Olenna scoffs at the thought of winning the throne by asking nicely, and reminds her that [[margaery-tyrell|Margaery]], though the people loved her, died when [[cersei-lannister|Cersei]] blew up the Great Sept. Olenna dislikes [[tyrion-lannister|Tyrion]]’s plan to send Tyrell soldiers against King’s Landing, but agrees to it. Alone with Olenna, Daenerys says she knows Olenna fights for revenge on Cersei, not for love of Daenerys, and promises peace. Olenna answers that no Targaryen ever brought a peace that lasted. Tyrion is clever, Olenna says, but she has outlived many clever men by not listening to them. The lords are sheep; Daenerys is a dragon, and should behave like one.',
      },
    ),
    onScreen(
      [63, 344, 'wine-with-olenna'],
      { it: 'L’ultima coppa', en: 'The last cup' },
      {
        it: 'Da un balcone di Alto Giardino Olenna guarda arrivare l’esercito Lannister, guidato da [[jaime-lannister|Jaime]], [[randyll-tarly|Randyll Tarly]] e [[bronn|Bronn]]. I soldati dei Tyrell cadono in fretta. Jaime trova Olenna sola nello studio e le spiega che Castel Granito, svuotato e difeso da pochi uomini, era un’esca per gli Immacolati, e che la flotta di [[euron-greyjoy|Euron]] si occuperà delle loro navi. Olenna chiama [[cersei-lannister|Cersei]] un mostro e avverte Jaime che l’amore per la sorella lo rovinerà. Jaime dice di aver dissuaso Cersei da morti più crudeli, versa del veleno in una coppa di vino e promette a Olenna che non soffrirà. Olenna beve. Poi racconta a Jaime come [[joffrey-baratheon|Joffrey]] è morto soffocando, perché è stata Olenna ad avvelenarlo, e vuole che Jaime lo dica a Cersei.',
        en: 'From a balcony of Highgarden, Olenna watches the Lannister army come, led by [[jaime-lannister|Jaime]], [[randyll-tarly|Randyll Tarly]] and [[bronn|Bronn]]. The Tyrell soldiers fall quickly. Jaime finds Olenna alone in her study and explains that Casterly Rock, emptied and lightly held, was bait for the Unsullied, and that [[euron-greyjoy|Euron]]’s fleet will deal with their ships. Olenna calls [[cersei-lannister|Cersei]] a monster and warns Jaime that his love for his sister will ruin him. Jaime says he talked Cersei out of crueller deaths, tips a vial of poison into Olenna’s wine and promises Olenna it will not hurt. Olenna drinks. Then she tells Jaime how [[joffrey-baratheon|Joffrey]] died choking, because Olenna poisoned him, and wants Jaime to tell Cersei.',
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
    // Dorne’s visitors (#1772).
    onScreen(
      [31, 182],
      { it: 'Un bordello prima dell’alba', en: 'A brothel before dawn' },
      {
        it: 'Il principe Doran resta a Lancia del Sole, malato, e al suo posto arriva ad Approdo del Re per le nozze del re il fratello Oberyn, giunto prima dell’alba e in anticipo sui lord dorniani. [[tyrion-lannister|Tyrion]] lo trova in uno dei bordelli di [[petyr-baelish|Ditocorto]]: Oberyn sta aiutando la sua amante a scegliere una ragazza. Quando alcuni soldati dei Lannister cantano “Le piogge di Castamere”, Oberyn trapassa con un pugnale il polso di uno di loro. Fuori racconta a Tyrion della sorella Elia, moglie di Rhaegar Targaryen, dei figli di lei massacrati nel sacco della città e della voce secondo cui [[gregor-clegane|Gregor Clegane]] l’ha violentata e uccisa. Se è stata la Montagna, dice Oberyn, l’ordine l’ha dato [[tywin-lannister|Tywin]], e i Lannister non sono i soli a pagare i propri debiti.',
        en: 'Prince Doran stays at Sunspear in poor health, and his brother Oberyn comes to King’s Landing for the king’s wedding in his place, arriving before dawn, ahead of the Dornish lords. [[tyrion-lannister|Tyrion]] finds him in one of [[petyr-baelish|Littlefinger]]’s brothels, where Oberyn is helping his paramour choose a girl. When Lannister soldiers sing “The Rains of Castamere”, Oberyn drives a dagger through one man’s wrist. Outside, he tells Tyrion of his sister Elia, wife of Rhaegar Targaryen, of her children butchered in the sack of the city, and of the story that [[gregor-clegane|Gregor Clegane]] raped and killed her. If the Mountain did it, Oberyn says, [[tywin-lannister|Tywin]] gave the order, and the Lannisters are not the only ones who pay their debts.',
      },
    ),
    onScreen(
      [32, 204],
      { it: 'Una figlia a Dorne', en: 'A daughter in Dorne' },
      {
        it: 'Alle nozze di re [[joffrey-baratheon|Joffrey]] e [[margaery-tyrell|Margaery]], Oberyn presenta la sua amante, [[ellaria-sand|Ellaria Sand]], a [[tywin-lannister|Tywin]] e a [[cersei-lannister|Cersei]]. Tywin è cortese, ma Cersei deride Ellaria perché è bastarda, e si finisce a discutere di quanto i costumi di Dorne siano diversi da quelli del resto del regno. Oberyn mette a confronto il trattamento che i Lannister hanno riservato ai figli di Elia con le cure che Dorne dedica alla figlia di Cersei, [[myrcella-baratheon|Myrcella]], e ricorda alla regina che la ragazza si trova a Dorne. Al banchetto Oberyn guarda con evidente disgusto la finta battaglia dei nani. Più tardi, insieme a Ellaria, assiste alla morte del re.',
        en: 'At the wedding of King [[joffrey-baratheon|Joffrey]] and [[margaery-tyrell|Margaery]], Oberyn presents his paramour, [[ellaria-sand|Ellaria Sand]], to [[tywin-lannister|Tywin]] and [[cersei-lannister|Cersei]]. Tywin is courteous, but Cersei mocks Ellaria’s bastard birth, and the talk turns to how the ways of Dorne differ from those of the rest of the realm. Oberyn compares the Lannisters’ treatment of Elia’s children with the care Dorne gives Cersei’s daughter, [[myrcella-baratheon|Myrcella]], and reminds the queen that the girl is in Dorne. At the feast Oberyn watches the dwarves’ mock battle with open disgust. Later he and Ellaria witness the king’s death.',
      },
    ),
    onScreen(
      [33, 210],
      { it: 'Tywin ha bisogno di Dorne', en: 'Tywin needs Dorne' },
      {
        it: 'Qualche giorno dopo la morte del re, [[tywin-lannister|Tywin]] sorprende Oberyn ed [[ellaria-sand|Ellaria]] al bordello e chiede di parlare con Oberyn da solo. Tywin tira in ballo ciò che Oberyn sa dei veleni, perché c’è chi dice che il re sia stato avvelenato. Oberyn dice di ritenere Tywin responsabile della morte di Elia. Tywin nega di aver dato l’ordine e promette di organizzare un incontro tra Oberyn e la Montagna. Poi offre a Oberyn un seggio nel Concilio ristretto in cambio di un posto come terzo giudice al processo a [[tyrion-lannister|Tyrion]]: i Greyjoy sono in rivolta, i bruti marciano sulla Barriera, una ragazza Targaryen in Oriente ha dei draghi, e solo Dorne ha mai resistito ai draghi. Oberyn osserva asciutto che Tywin ha bisogno di Dorne, e il seggio convince Oberyn.',
        en: 'Some days after the king’s death, [[tywin-lannister|Tywin]] walks in on Oberyn and [[ellaria-sand|Ellaria]] at the brothel and asks to speak with Oberyn alone. Tywin raises what Oberyn knows of poisons, since some say the king was poisoned. Oberyn says he holds Tywin to blame for Elia’s death. Tywin denies giving the order and promises to arrange a meeting between Oberyn and the Mountain. Tywin then offers Oberyn a seat on the small council in return for sitting as the third judge at [[tyrion-lannister|Tyrion]]’s trial: the Greyjoys are in rebellion, wildlings march on the Wall, a Targaryen girl in the east has dragons, and only Dorne ever withstood dragons. Oberyn notes dryly that Tywin needs Dorne, and the seat wins Oberyn over.',
      },
    ),
    onScreen(
      [35, 216],
      { it: 'Una nave per Myrcella', en: 'A ship for Myrcella' },
      {
        it: 'Dopo l’incoronazione di [[tommen-baratheon|Tommen]], Oberyn siede nei giardini e scrive dei versi per la figlia Elia, che porta il nome della sorella di lui. [[cersei-lannister|Cersei]] chiede di parlargli, e i due parlano dei figli: Oberyn ha otto figlie. Cersei non vede la propria figlia, [[myrcella-baratheon|Myrcella]], da più di un anno. Oberyn le dice che la ragazza sta bene, e che l’ultima volta che l’ha vista giocava con due delle figlie di lui nei Giardini dell’Acqua. Cersei ha mancato l’ultimo giorno del nome di Myrcella e chiede a Oberyn di portare a Myrcella un dono, una nave. Oberyn promette di farla mandare a Lancia del Sole.',
        en: 'After [[tommen-baratheon|Tommen]] is crowned, Oberyn sits in the gardens writing verses for his daughter Elia, named after his sister. [[cersei-lannister|Cersei]] asks for a word, and they speak of their children: Oberyn has eight daughters. Cersei has not seen her own daughter, [[myrcella-baratheon|Myrcella]], in more than a year. Oberyn says the girl is well, and that when he last saw her she was playing with two of his daughters in the Water Gardens. Cersei missed Myrcella’s last name day and asks Oberyn to take Myrcella a gift, a ship. Oberyn promises to have it sent to Sunspear.',
      },
    ),
    onScreen(
      [36, 214],
      { it: 'Un seggio nel Concilio', en: 'A seat on the council' },
      {
        it: 'Oberyn prende il suo posto nel Concilio ristretto. Si lamenta dell’ora mattutina, non si alza quando entra [[tywin-lannister|Tywin]] e avverte gli altri di non sottovalutare gli Immacolati in battaglia. Dopo, nella sala del trono, parla con [[varys|Varys]] di Essos, dove ha passato diversi anni, e indovina che Varys viene da Lys. Quel pomeriggio re [[tommen-baratheon|Tommen]] nomina Tywin, [[mace-tyrell|Mace Tyrell]] e Oberyn giudici del processo a [[tyrion-lannister|Tyrion]], e Oberyn interroga alcuni dei testimoni. Quando Tyrion chiede un processo per combattimento, Oberyn si mostra interessato.',
        en: 'Oberyn takes his seat on the small council. He complains about the early hour, does not rise when [[tywin-lannister|Tywin]] enters and warns the others not to underestimate the Unsullied in battle. Afterwards, in the throne room, he talks with [[varys|Varys]] about Essos, where he spent several years, and guesses that Varys comes from Lys. That afternoon King [[tommen-baratheon|Tommen]] names Tywin, [[mace-tyrell|Mace Tyrell]] and Oberyn as the judges at [[tyrion-lannister|Tyrion]]’s trial, and Oberyn questions some of the witnesses. When Tyrion demands a trial by combat, Oberyn looks on with interest.',
      },
    ),
    onScreen(
      [37, 210],
      { it: 'Un’offerta in cella', en: 'An offer in the cells' },
      {
        it: 'Oberyn va a trovare [[tyrion-lannister|Tyrion]] in cella. Gli racconta che da bambini Oberyn ed Elia sentivano storie su un mostro dei Lannister, e che durante una visita a Castel Granito [[cersei-lannister|Cersei]] mostrò loro il fratellino appena nato. Non videro nessun mostro, solo un bambino. Cersei disse che il bambino le aveva ucciso la madre, e fece del male al piccolo finché [[jaime-lannister|Jaime]] non la fermò. Oberyn dice di essere venuto a cercare giustizia per Elia. Tyrion risponde che Approdo del Re è il posto sbagliato, ma per Oberyn è il posto giusto: tutti quelli che vuole punire per la morte della sorella sono a portata di mano. Oberyn comincerà da [[gregor-clegane|Gregor Clegane]], e si offre come campione di Tyrion nel processo per combattimento.',
        en: 'Oberyn visits [[tyrion-lannister|Tyrion]] in his cell. He tells Tyrion how, as children, Oberyn and Elia heard tales of a Lannister monster, and how on a visit to Casterly Rock [[cersei-lannister|Cersei]] showed them her newborn brother. They saw no monster, only a baby. Cersei said the baby had killed her mother, and hurt the infant until [[jaime-lannister|Jaime]] made her stop. Oberyn says he has come for justice for Elia. Tyrion answers that King’s Landing is the wrong place for it, but Oberyn says it is the right one: all those he means to punish for her death are close at hand. Oberyn will begin with [[gregor-clegane|Gregor Clegane]], and offers to be Tyrion’s champion in the trial by combat.',
      },
    ),
    onScreen(
      [38, 214],
      { it: 'Il processo per combattimento', en: 'The trial by combat' },
      {
        it: 'Oberyn arriva al processo per combattimento bevendo, senza elmo e con un’armatura leggera, e spiega a [[tyrion-lannister|Tyrion]] che beve sempre prima di battersi e che preferisce la velocità. [[ellaria-sand|Ellaria]] è turbata dalla mole di [[gregor-clegane|Gregor Clegane]], ma Oberyn è sicuro di vincere. Con la lancia resta fuori dalla portata di Gregor, lo ferisce più volte e pretende una confessione dello stupro e dell’omicidio di Elia e dell’uccisione dei figli di lei. Quando Gregor è a terra, trafitto, Oberyn gli gira intorno chiedendo la confessione e il nome di chi diede l’ordine. Ma si avvicina troppo: Gregor lo fa cadere, gli spacca i denti e gli cava gli occhi, poi urla la propria confessione mentre gli schiaccia il cranio. [[tywin-lannister|Tywin]] condanna a morte Tyrion.',
        en: 'Oberyn comes to the trial by combat drinking, without a helm and in light armour, and tells [[tyrion-lannister|Tyrion]] that he always drinks before a fight and favours speed. [[ellaria-sand|Ellaria]] is shaken by the size of [[gregor-clegane|Gregor Clegane]], but Oberyn is sure of victory. With his spear he keeps out of Gregor’s reach, wounds him again and again and demands a confession to the rape and murder of Elia and the killing of her children. When Gregor lies pinned, Oberyn circles him, demanding the confession and the name of the man who gave the order. But Oberyn stands too close. He is tripped, his teeth are knocked out and his eyes gouged, and Gregor roars his confession as he crushes the prince’s skull. [[tywin-lannister|Tywin]] condemns Tyrion to death.',
      },
    ),
    inBooks(
      [31, 197],
      { it: 'Trecento dorniani', en: 'Three hundred Dornishmen' },
      {
        it: 'I trecento dorniani venuti con Oberyn alloggiano nella Fortezza Rossa, il più lontano possibile dai Tyrell, come ha voluto [[tyrion-lannister|Tyrion]]; eppure una rissa tra soldati dei Tyrell e dorniani ha già lasciato un morto. Ogni volta che vede Tyrion, Oberyn chiede giustizia per la sorella Elia e per i figli di lei. Per [[tywin-lannister|Tywin]], Oberyn è mezzo matto e il principe Doran un uomo ragionevole. Tywin conferma che un tempo Oberyn cercò di continuare la guerra per [[viserys-targaryen|Viserys Targaryen]], finché i colloqui di Jon Arryn a Lancia del Sole non vi misero fine. Con [[tywin-lannister|Tywin]], Tyrion scherza sul portare Oberyn nei bordelli della città, e avverte che la sola testa di [[gregor-clegane|Gregor Clegane]] non basterà a Oberyn.',
        en: 'The three hundred Dornishmen who came with Oberyn are lodged in the Red Keep as far from the Tyrells as [[tyrion-lannister|Tyrion]] can put them, yet a brawl between Tyrell and Dornish soldiers has already left a man dead. Each time he sees Tyrion, Oberyn asks for justice for his sister Elia and her children. To [[tywin-lannister|Tywin]], Oberyn is half-mad and Prince Doran a reasoned man. Tywin confirms that Oberyn once tried to carry on the war for [[viserys-targaryen|Viserys Targaryen]], until Jon Arryn’s talks at Sunspear ended it. To [[tywin-lannister|Tywin]], Tyrion jokes about showing Oberyn the city’s brothels, and warns that the head of [[gregor-clegane|Gregor Clegane]] alone will not satisfy Oberyn.',
      },
    ),
    inBooks(
      [37, 210],
      { it: 'Un giudice in cella', en: 'A judge in the cell' },
      {
        it: 'Oberyn è uno dei tre giudici del processo a [[tyrion-lannister|Tyrion]], con [[tywin-lannister|Tywin]] e [[mace-tyrell|Mace Tyrell]]. Va a trovare Tyrion nella cella della torre dove è rinchiuso e racconta che [[cersei-lannister|Cersei]] ha cercato di comprare il voto di Oberyn parlando di matrimonio. Ricorda che per la legge di Dorne l’erede è [[myrcella-baratheon|Myrcella]], e che il principe Doran, di cui è pupilla, potrebbe incoronarla. Oberyn riferisce la versione di Tywin, secondo cui Elia e i suoi figli furono uccisi da [[amory-lorch|Amory Lorch]]. Tyrion gli dice la verità: Amory uccise solo la figlia di Elia, Rhaenys, mentre [[gregor-clegane|Gregor Clegane]] uccise il figlio, Aegon, e violentò e uccise Elia. Allora Oberyn parla di salvare Tyrion, non come giudice ma come campione.',
        en: 'Oberyn is one of the three judges at [[tyrion-lannister|Tyrion]]’s trial, with [[tywin-lannister|Tywin]] and [[mace-tyrell|Mace Tyrell]]. He visits the tower cell where Tyrion is held. [[cersei-lannister|Cersei]], he says, has tried to buy his vote with talk of marriage. He notes that by Dornish law [[myrcella-baratheon|Myrcella]] is the heir, and that Prince Doran, whose ward she is, may crown her. Oberyn repeats Tywin’s tale that [[amory-lorch|Amory Lorch]] killed Elia and her children. Tyrion tells him the truth: Amory killed only Elia’s daughter, Rhaenys, while [[gregor-clegane|Gregor Clegane]] killed her son, Aegon, and raped and murdered Elia. Oberyn then speaks of saving Tyrion, not as his judge but as his champion.',
      },
    ),
    inBooks(
      [38, 214],
      { it: 'Nel cortile esterno', en: 'In the outer yard' },
      {
        it: 'Quando [[shae|Shae]], l’ultima testimone della regina, accusa [[tyrion-lannister|Tyrion]] e [[sansa-stark|Sansa]], Tyrion chiede un processo per combattimento e nomina suo campione Oberyn, uno dei giudici. Prima del duello Oberyn, con un’armatura leggera e una lancia che Tyrion non deve toccare, racconta di quando da ragazzo andò a Castel Granito con la madre e la sorella Elia. Le due madri speravano di unire Elia a [[jaime-lannister|Jaime]], o Oberyn a [[cersei-lannister|Cersei]], ma la madre di Tyrion era morta e [[tywin-lannister|Tywin]] rifiutò entrambe le proposte. Oberyn crede che sia per questo che Tywin fece uccidere Elia. Nel cortile esterno ferisce gravemente [[gregor-clegane|Gregor Clegane]], accusandolo senza sosta, ma Gregor lo trascina a terra e lo uccide a mani nude, ammettendo di aver violentato e ucciso Elia e di averne ucciso i figli.',
        en: 'When [[shae|Shae]], the queen’s last witness, accuses [[tyrion-lannister|Tyrion]] and [[sansa-stark|Sansa]], Tyrion demands a trial by battle and names Oberyn, one of his judges, as his champion. Before the fight Oberyn, in light armour with a spear Tyrion must not touch, tells of coming to Casterly Rock as a boy with his mother and his sister Elia. The two mothers hoped to match Elia with [[jaime-lannister|Jaime]], or Oberyn with [[cersei-lannister|Cersei]], but Tyrion’s mother had died and [[tywin-lannister|Tywin]] refused both matches. Oberyn believes that is why Tywin had Elia killed. In the outer yard he wounds [[gregor-clegane|Gregor Clegane]] badly, accusing him all the while, but Gregor drags Oberyn down and kills him with his bare hands, admitting to the rape and murder of Elia and the killing of her children.',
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
    // Dorne’s visitors (#1772).
    onScreen(
      [32, 204],
      { it: 'Una Sand alle nozze', en: 'A Sand at the wedding' },
      {
        it: 'Ellaria Sand è l’amante del [[oberyn-martell|principe Oberyn]] ed è venuta con lui ad Approdo del Re. In un bordello, quando un uomo si rivolge a lei come a una signora, Ellaria gli dice di chiamarla per quello che è: una bastarda. Alle nozze di re [[joffrey-baratheon|Joffrey]] e [[margaery-tyrell|Margaery]], Oberyn la presenta a [[tywin-lannister|Tywin]], che è cortese, e a [[cersei-lannister|Cersei]], che la deride perché è bastarda. Si finisce a parlare di quanto Dorne sia diversa dal resto del regno, e Oberyn ricorda alla regina che [[myrcella-baratheon|Myrcella]] si trova a Dorne. Più tardi Ellaria e Oberyn assistono alla morte del re durante il banchetto.',
        en: 'Ellaria Sand is the paramour of [[oberyn-martell|Prince Oberyn]], and has come with him to King’s Landing. At a brothel, when a man there addresses her as a lady, she tells him to call her what she is, a bastard. At the wedding of King [[joffrey-baratheon|Joffrey]] and [[margaery-tyrell|Margaery]], Oberyn presents her to [[tywin-lannister|Tywin]], who is courteous, and to [[cersei-lannister|Cersei]], who mocks her bastard birth. The talk turns to how Dorne differs from the rest of the realm, and Oberyn reminds the queen that [[myrcella-baratheon|Myrcella]] is in Dorne. Later Ellaria and Oberyn witness the king’s death at the feast.',
      },
    ),
    onScreen(
      [38, 214],
      { it: 'A guardare il duello', en: 'Watching the fight' },
      {
        it: 'Al processo per combattimento di [[tyrion-lannister|Tyrion]], Ellaria ha sentito parlare della Montagna per anni, ma la mole di [[gregor-clegane|Gregor Clegane]] la turba lo stesso. Bacia [[oberyn-martell|Oberyn]] e gli chiede di non lasciarla sola al mondo. Guarda il duello a bordo campo insieme a Tyrion, felice quando Oberyn sembra aver vinto, e annuisce quando il principe pretende che Gregor, a terra, confessi. Poi Gregor fa cadere Oberyn e gli schiaccia il cranio, ed Ellaria urla di orrore.',
        en: 'At [[tyrion-lannister|Tyrion]]’s trial by combat, Ellaria has heard tales of the Mountain for years, but the size of [[gregor-clegane|Gregor Clegane]] still shakes her. She kisses [[oberyn-martell|Oberyn]] and begs him not to leave her alone in the world. She watches from the side with Tyrion, delighted when Oberyn seems to have won, and nods when the prince demands that the fallen Gregor confess. Then Gregor trips Oberyn and crushes the prince’s skull, and Ellaria screams in horror.',
      },
    ),
    inBooks(
      [32, 204],
      { it: 'Un posto d’onore', en: 'A place of honour' },
      {
        it: 'Nel cortile della Fortezza Rossa lady [[olenna-tyrell|Olenna Tyrell]], che non ha perdonato a [[oberyn-martell|Oberyn]] di aver reso storpio il proprio nipote in un torneo, insulta Ellaria chiamandola la sgualdrina di Oberyn, e ne nasce un brutto scontro. La mattina delle nozze reali [[sansa-stark|Sansa]] passeggia con Ellaria e Oberyn, e parlano di re Targaryen come Baelor il Benedetto. Al banchetto per re [[joffrey-baratheon|Joffrey]] e [[margaery-tyrell|Margaery]], Ellaria siede con i dorniani in un posto d’onore, lontano dai Tyrell. Durante i festeggiamenti il re muore soffocato.',
        en: 'In the yard of the Red Keep, Lady [[olenna-tyrell|Olenna Tyrell]], who has not forgiven [[oberyn-martell|Oberyn]] for crippling her grandson in a tourney, insults Ellaria by calling her Oberyn’s whore, and there is an ugly confrontation. On the morning of the royal wedding, [[sansa-stark|Sansa]] walks with Ellaria and Oberyn, and they talk of Targaryen kings such as Baelor the Blessed. At the feast for King [[joffrey-baratheon|Joffrey]] and [[margaery-tyrell|Margaery]], Ellaria sits with the Dornishmen in a place of honour, away from the Tyrells. The king chokes to death during the festivities.',
      },
    ),
    inBooks(
      [38, 214],
      { it: 'Il giorno del duello', en: 'The day of the combat' },
      {
        it: '[[tyrion-lannister|Tyrion]], processato per l’omicidio del re, chiede un processo per combattimento e nomina suo campione [[oberyn-martell|Oberyn]], uno dei giudici, contro il campione della regina, [[gregor-clegane|Gregor Clegane]]. La mattina dopo Ellaria è nel cortile esterno della Fortezza Rossa, dove Oberyn si batte con una lancia e un’armatura leggera, accusando Gregor dello stupro e dell’omicidio di Elia, la sorella del principe, e dell’uccisione dei figli di lei. Oberyn ferisce gravemente Gregor, ma Gregor lo trascina a terra e lo uccide a mani nude, ammettendo gli omicidi. Ellaria urla di terrore davanti alla morte del suo amante.',
        en: '[[tyrion-lannister|Tyrion]], on trial for the king’s murder, demands a trial by battle and names [[oberyn-martell|Oberyn]], one of his judges, as his champion against the queen’s, [[gregor-clegane|Gregor Clegane]]. The next morning Ellaria is in the outer yard of the Red Keep, where Oberyn fights with a spear and light armour, accusing Gregor of the rape and murder of Elia, the prince’s sister, and the killing of her children. Oberyn wounds Gregor badly, but Gregor drags him down and kills him with his bare hands, admitting to the murders. Ellaria wails in terror at her lover’s death.',
      },
    ),
    // Dorne, the fifth stage (#1867), the show alone: A Feast for Crows only
    // mentions her. A show story sits at the chapter its episode adapts
    // (`season-5.chronicle.ts`).
    onScreen(
      [42, 228],
      { it: 'Un pezzo alla volta', en: 'Piece by piece' },
      {
        it: 'Tornata a Dorne, ai Giardini dell’Acqua, Ellaria pretende in modo sgarbato di parlare con il principe che governa Dorne. La guardia del principe le sbarra la strada, ma il principe la lascia passare. Ellaria vuole prendere la principessa [[myrcella-baratheon|Myrcella]], che è nei giardini con il suo promesso sposo, e mandarla a [[cersei-lannister|Cersei]] un pezzo alla volta, per vendicare la morte di [[oberyn-martell|Oberyn]]. Il principe rifiuta: Oberyn è morto in un processo per combattimento, quindi la sua morte è legittima e non un assassinio, e finché governerà lui Dorne non mutilerà dei bambini, anche se le Serpi delle Sabbie stanno con Ellaria. Ellaria gli chiede per quanto tempo crede di governare ancora, ed esce infuriata.',
        en: 'Back in Dorne, at the Water Gardens, Ellaria rudely demands to see the ruling Prince of Dorne. The prince’s bodyguard blocks her path, but the prince lets her pass. She wants to take Princess [[myrcella-baratheon|Myrcella]], who is in the gardens with her betrothed, and send her to [[cersei-lannister|Cersei]] piece by piece, as revenge for [[oberyn-martell|Oberyn]]’s death. The prince refuses: Oberyn died in a trial by combat, so his death was lawful and no murder, and Dorne will not mutilate children while the prince rules, even if the Sand Snakes side with Ellaria. Ellaria asks how long he expects to rule, and storms out.',
      },
    ),
    onScreen(
      [44, 239],
      { it: 'La corsa per Myrcella', en: 'The race for Myrcella' },
      {
        it: 'Fuori da Lancia del Sole, Ellaria incontra tre delle Serpi delle Sabbie, le figlie bastarde di [[oberyn-martell|Oberyn]], tra cui la maggiore, [[obara-sand|Obara]]. Dice loro che il principe [[doran-martell|Doran]] non chiamerà a raccolta gli eserciti di Dorne per vendicare Oberyn. Per cominciare una guerra non serve un esercito: basta uccidere la figlia di [[cersei-lannister|Cersei]], [[myrcella-baratheon|Myrcella]]. Obara rivela che il capitano pentoshi che ha portato [[jaime-lannister|Jaime Lannister]] a Dorne ha cercato di venderle la notizia dell’arrivo di Jaime; le sorelle lo hanno sepolto fino al collo nella sabbia, sotto un secchio di scorpioni. Ora è una corsa tra Jaime e loro per arrivare a Myrcella. Ellaria chiede se sono con lei, e tutte e tre rispondono di sì.',
        en: 'Outside Sunspear, Ellaria meets three of the Sand Snakes, [[oberyn-martell|Oberyn]]’s bastard daughters, among them the eldest, [[obara-sand|Obara]]. She tells them that [[doran-martell|Prince Doran]] will not raise Dorne’s armies to avenge Oberyn. To start a war they need no army: they need only kill [[cersei-lannister|Cersei]]’s daughter, [[myrcella-baratheon|Myrcella]]. Obara reveals that the Pentoshi captain who brought [[jaime-lannister|Jaime Lannister]] to Dorne tried to sell her news of Jaime’s arrival; the sisters have buried the man to the neck in the sand, under a bucket of scorpions. Now it is a race to Myrcella between Jaime and themselves. Ellaria asks whether they are with her, and all three say yes.',
      },
    ),
    onScreen(
      [46, 247, 'for-oberyn'],
      { it: 'Per Oberyn', en: 'For Oberyn' },
      {
        it: 'Dentro i Giardini dell’Acqua, Ellaria manda le Serpi delle Sabbie a rapire [[myrcella-baratheon|Myrcella]], per [[oberyn-martell|Oberyn]]. Le sorelle trovano la principessa con [[jaime-lannister|Jaime Lannister]] e [[bronn|Bronn]], venuti a prenderla travestiti da dorniani, e li attaccano. [[obara-sand|Obara]] allontana Jaime da Myrcella con la lancia e ordina a una sorella di prendere la ragazza. Ma [[areo-hotah|Areo Hotah]] e le guardie del principe [[doran-martell|Doran]] tagliano loro la strada e costringono tutti a gettare le armi. Ellaria, le Serpi delle Sabbie, Jaime e Bronn vengono arrestati.',
        en: 'Inside the Water Gardens, Ellaria sends the Sand Snakes to abduct [[myrcella-baratheon|Myrcella]], for [[oberyn-martell|Oberyn]]’s sake. The sisters find the princess with [[jaime-lannister|Jaime Lannister]] and [[bronn|Bronn]], who have come for her in Dornish disguise, and attack them. [[obara-sand|Obara]] drives Jaime away from Myrcella with her spear, and orders one of her sisters to take the girl. But [[areo-hotah|Areo Hotah]] and [[doran-martell|Prince Doran]]’s guards cut them off and force everyone to drop their weapons. Ellaria, the Sand Snakes, Jaime and Bronn are all taken into custody.',
      },
    ),
    onScreen(
      [49, 310],
      { it: 'Una seconda possibilità', en: 'A second chance' },
      {
        it: 'Il principe [[doran-martell|Doran]] riceve [[jaime-lannister|Jaime Lannister]] alla presenza di Ellaria. Quando sente della vipera mandata ad Approdo del Re, Doran fulmina Ellaria con lo sguardo. Doran brinda a re [[tommen-baratheon|Tommen]], ed Ellaria versa il vino sul pavimento. Ellaria dice a Doran che non ha spina dorsale, e Doran la avverte a bassa voce che, se gli parlerà ancora così, la sua vita non sarà lunga. Nel cortile, Doran fa scegliere a Ellaria tra la fedeltà e la morte, ed Ellaria si inginocchia e gli bacia la mano; Doran la perdona, ma non concede una terza possibilità. Più tardi Ellaria dice a Jaime di sapere che [[myrcella-baratheon|Myrcella]] non ha avuto parte nella morte di [[oberyn-martell|Oberyn]].',
        en: '[[doran-martell|Prince Doran]] receives [[jaime-lannister|Jaime Lannister]] with Ellaria present. When he hears of the viper sent to King’s Landing, Doran glares at Ellaria. Doran toasts King [[tommen-baratheon|Tommen]], and Ellaria pours her wine onto the floor. Ellaria tells Doran that he has no spine, and Doran quietly warns her that if she speaks to him that way again, her life will not be long. In the courtyard, Doran makes Ellaria choose between allegiance and death, and Ellaria kneels and kisses his hand; Doran forgives her, but grants no third chance. Later Ellaria tells Jaime that she knows [[myrcella-baratheon|Myrcella]] had no part in [[oberyn-martell|Oberyn]]’s death.',
      },
    ),
    onScreen(
      [50, 344],
      { it: 'Saluti al molo', en: 'Goodbye at the dock' },
      {
        it: 'A un molo di Dorne, Ellaria e i Martell salutano [[jaime-lannister|Jaime Lannister]], [[bronn|Bronn]], [[myrcella-baratheon|Myrcella]] e [[trystane-martell|Trystane]], in partenza per Approdo del Re. Salutandola, Ellaria bacia Myrcella sulle labbra. In mare, a bordo della nave, a Myrcella esce sangue dal naso e la ragazza si accascia tra le braccia di Jaime. A riva, Ellaria si asciuga il sangue dal proprio naso e prende l’antidoto del veleno che le ricopriva le labbra.',
        en: 'At a dock in Dorne, Ellaria and the Martells see off [[jaime-lannister|Jaime Lannister]], [[bronn|Bronn]], [[myrcella-baratheon|Myrcella]] and [[trystane-martell|Trystane]], who sail for King’s Landing. Saying goodbye, Ellaria kisses Myrcella on the lips. Out at sea, aboard the ship, Myrcella’s nose starts to bleed and she collapses in Jaime’s arms. Back on shore, Ellaria wipes the blood from her own nose and takes the antidote to the poison that coated her lips.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [51, 344, 'the-people-of-dorne'],
      { it: 'Il popolo di Dorne', en: 'The people of Dorne' },
      {
        it: 'Nei Giardini dell’Acqua Ellaria aiuta il principe [[doran-martell|Doran]] a sedersi sulla sedia a rotelle, e i due ricordano [[oberyn-martell|Oberyn]]. Ellaria dice che Doran sarebbe stato un pessimo avventuriero, e Oberyn un pessimo sovrano. Quando il maestro di Doran porta la notizia che [[myrcella-baratheon|Myrcella]] è morta, una delle Serpi delle Sabbie pugnala alla schiena [[areo-hotah|Areo Hotah]], ed Ellaria pugnala Doran al petto. Le altre guardie non fanno nulla. Rigirando il pugnale, Ellaria rinfaccia a Doran di non aver fatto niente quando sono stati uccisi la sorella e il fratello del principe, e gli dice che ora il popolo di Dorne sta con lei. Doran la supplica di risparmiare il figlio, [[trystane-martell|Trystane]]. Ellaria lo deride, e Doran muore.',
        en: 'In the Water Gardens, Ellaria helps Prince [[doran-martell|Doran]] into his wheelchair, and the two remember [[oberyn-martell|Oberyn]]. Ellaria says that Doran would have made a bad adventurer, and Oberyn a bad ruler. When Doran’s maester brings word that [[myrcella-baratheon|Myrcella]] is dead, one of the Sand Snakes stabs [[areo-hotah|Areo Hotah]] in the back, and Ellaria stabs Doran in the chest. The other guards do nothing. Twisting the knife, Ellaria tells Doran that he did nothing when his sister and his brother were killed, and that Dorne’s people now stand with her. Doran begs Ellaria to spare his son, [[trystane-martell|Trystane]]. Ellaria scoffs, and Doran dies.',
      },
    ),
    onScreen(
      [60, 344, 'an-offer-in-the-water-gardens'],
      { it: 'Giustizia e vendetta', en: 'Justice and vengeance' },
      {
        it: 'Nei Giardini dell’Acqua Ellaria e le Serpi delle Sabbie ricevono [[olenna-tyrell|Olenna Tyrell]], in lutto per il figlio e per i nipoti. Olenna dice di non fidarsi di Ellaria, per la morte del fratello di [[oberyn-martell|Oberyn]], [[doran-martell|Doran]], e del figlio di Doran, [[trystane-martell|Trystane]], e zittisce le Serpi delle Sabbie quando cercano di parlare. Ellaria dice che devono collaborare per sopravvivere, perché [[cersei-lannister|Cersei]] ha mosso guerra a entrambe. Olenna risponde che, ora che alla sua casata è stato tolto il futuro, la sopravvivenza non le interessa più. Ellaria promette allora a Olenna ciò che Olenna desidera ora: giustizia e vendetta. In quel momento [[varys|Varys]] si fa avanti e lo dice con altre parole: fuoco e sangue.',
        en: 'In the Water Gardens, Ellaria and the Sand Snakes receive [[olenna-tyrell|Olenna Tyrell]], who is in mourning for her son and grandchildren. Olenna says she distrusts Ellaria for the deaths of [[oberyn-martell|Oberyn]]’s brother, [[doran-martell|Doran]], and of Doran’s son, [[trystane-martell|Trystane]], and cuts the Sand Snakes short when they try to speak. Ellaria says that they must work together to survive, since [[cersei-lannister|Cersei]] has made war on both of them. Olenna answers that with her house’s future taken from her, survival is not what she wants. Ellaria promises Olenna what Olenna now wants: justice and vengeance. Then [[varys|Varys]] steps out and puts it in other words: fire and blood.',
      },
    ),
    inBooks(
      [51, 310],
      { it: 'La fine della vendetta', en: 'An end to vengeance' },
      {
        it: 'Al banchetto di Lancia del Sole per ser [[balon-swann|Balon Swann]], Ellaria mormora una preghiera quando viene aperta la scatola con il teschio di ser [[gregor-clegane|Gregor Clegane]], e beve per cortesia alla salute di re [[tommen-baratheon|Tommen]]. Più tardi Ellaria raggiunge nel solario il principe [[doran-martell|Doran]], la figlia di Doran, [[arianne-martell|Arianne]], e le Serpi delle Sabbie. Quando [[obara-sand|Obara]] definisce la morte della Montagna un inizio, Ellaria è sconvolta. Ora che sono morti tutti gli uomini responsabili della morte di Elia e dei suoi bambini, Ellaria vuole che sia la fine, e ha paura di dove la vendetta porterà le sue figlie, che ammirano Obara, [[nymeria-sand|lady Nym]] e [[tyene-sand|Tyene]]. Doran la conforta e la rimanda dalle figlie di lei, promettendo che non verrà fatto loro alcun male.',
        en: 'At the feast in Sunspear for Ser [[balon-swann|Balon Swann]], Ellaria murmurs a prayer when the box holding the skull of Ser [[gregor-clegane|Gregor Clegane]] is opened, and she courteously drinks to King [[tommen-baratheon|Tommen]]. Afterwards Ellaria joins Prince [[doran-martell|Doran]], his daughter [[arianne-martell|Arianne]] and the Sand Snakes in his solar. When [[obara-sand|Obara]] calls the Mountain’s death a start, Ellaria is distraught. With every man behind the deaths of Elia and her children now dead, Ellaria wants it to be an end, and she fears where vengeance will lead her own daughters, who admire Obara, [[nymeria-sand|Lady Nym]] and [[tyene-sand|Tyene]]. Doran comforts Ellaria and sends her to her girls, promising that they will come to no harm.',
      },
    ),
    // The war in the south (#2770).
    onScreen(
      [62, 344],
      { it: 'Presa in mare', en: 'Taken at sea' },
      {
        it: 'Alla tavola dipinta di [[daenerys-targaryen|Daenerys]], Ellaria e [[asha-greyjoy|Yara]] vogliono attaccare Approdo del Re. Quando [[tyrion-lannister|Tyrion]] le rinfaccia di aver avvelenato la nipote di Tyrion, [[myrcella-baratheon|Myrcella]], Ellaria non nega, e dice che il suo rimpianto più grande è che [[oberyn-martell|Oberyn]] sia morto combattendo per Tyrion. Daenerys le ordina di rispettare il Primo Cavaliere. Ellaria non vuole mandare i propri soldati contro la città, ma accetta il piano di Tyrion. In viaggio verso Dorne con la flotta di Yara, Ellaria trova il liquore degli uomini di ferro peggiore del vino dorniano, e lei e Yara cominciano a baciarsi. Poi attacca [[euron-greyjoy|Euron]]. Ellaria è sotto coperta con la figlia, che lotta per difendere la madre finché non vengono sopraffatte. Ellaria supplica gli uomini di Euron di ucciderle in fretta, ma le due vengono prese vive.',
        en: 'At [[daenerys-targaryen|Daenerys]]’s painted table, Ellaria and [[asha-greyjoy|Yara]] want to attack King’s Landing. When [[tyrion-lannister|Tyrion]] throws in her face that she poisoned his niece, [[myrcella-baratheon|Myrcella]], Ellaria does not deny it, and says that what she regrets most is that [[oberyn-martell|Oberyn]] died fighting for Tyrion. Daenerys orders her to respect the queen’s Hand. Ellaria balks at sending her own soldiers against the city, but accepts Tyrion’s plan. Sailing for Dorne with Yara’s fleet, Ellaria finds ironborn liquor poor beside Dornish wine, and she and Yara begin to kiss. Then [[euron-greyjoy|Euron]] attacks. Ellaria is below deck with her daughter, who fights to protect her mother until both are overwhelmed. Ellaria begs Euron’s men to kill them quickly, but the two are taken alive.',
      },
    ),
    onScreen(
      [63, 344, 'eurons-gift'],
      { it: 'Catene in una cella', en: 'Chains in a cell' },
      {
        it: '[[euron-greyjoy|Euron]] fa sfilare Ellaria per Approdo del Re con [[tyene-sand|Tyene]] e [[asha-greyjoy|Yara]], sotto una pioggia di frutta marcia, e getta Ellaria e Tyene ai piedi di [[cersei-lannister|Cersei]]. Ellaria sputa davanti alla regina. In una cella della Fortezza Rossa, Ellaria e Tyene vengono imbavagliate e incatenate a due pareti opposte. Cersei tormenta Ellaria ricordandole come [[oberyn-martell|Oberyn]] è morto per mano di ser [[gregor-clegane|Gregor]], e l’assassinio di [[myrcella-baratheon|Myrcella]]. Poi Cersei bacia Tyene sulle labbra, con lo stesso veleno che Ellaria ha usato su Myrcella. [[qyburn|Qyburn]] conferma che Tyene morirà, anche se non si sa quando. Ellaria sarà tenuta in vita, nutrita a forza se serve, per vedere la figlia morire e disfarsi. Uscita Cersei, madre e figlia si tendono l’una verso l’altra, ma le catene sono troppo corte.',
        en: '[[euron-greyjoy|Euron]] parades Ellaria through King’s Landing with [[tyene-sand|Tyene]] and [[asha-greyjoy|Yara]], under a rain of rotten fruit, and throws Ellaria and Tyene at [[cersei-lannister|Cersei]]’s feet. Ellaria spits before the queen. In a cell of the Red Keep, Ellaria and Tyene are gagged and chained to opposite walls. Cersei torments Ellaria with the memory of [[oberyn-martell|Oberyn]]’s death at Ser [[gregor-clegane|Gregor]]’s hands, and with the murder of [[myrcella-baratheon|Myrcella]]. Then Cersei kisses Tyene on the lips, with the poison Ellaria once gave Myrcella. [[qyburn|Qyburn]] confirms that Tyene will die, though no one knows when. Ellaria is to be kept alive, fed by force if need be, to watch her daughter die and rot. Once Cersei is gone, mother and daughter strain toward each other, but their chains are too short.',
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
        it: 'Jeyne Westerling arriva a Delta delle Acque al seguito di [[robb-stark|Robb]], con la madre, lady Sybell, lo zio [[rolph-spicer|ser Rolph]] e il fratello [[raynald-westerling|Raynald]]. Quando la sala grande si svuota, Robb la presenta a [[catelyn-stark|Catelyn]] come sua moglie. Robb era stato ferito espugnando il Crag, il castello della famiglia di lei, e Jeyne lo aveva curato. La notte in cui lui aveva saputo che i suoi fratelli erano stati uccisi, lei lo aveva consolato e avevano dormito insieme, e Robb l’aveva sposata il mattino dopo, per l’onore di lei. I Westerling erano vassalli dei Lannister, e sono venuti via con lei per sfuggire alla loro vendetta. Jeyne ha paura di [[grey-wind|Vento Grigio]], così il meta-lupo viene tenuto lontano da Robb.',
        en: 'Jeyne Westerling comes to Riverrun in [[robb-stark|Robb]]’s company, with her mother, Lady Sybell, her uncle [[rolph-spicer|Ser Rolph]] and her brother [[raynald-westerling|Raynald]]. When the great hall empties, Robb presents her to [[catelyn-stark|Catelyn]] as his lady wife. He took a wound storming the Crag, her family’s castle, and Jeyne nursed him. The night he heard that his brothers had been killed, she comforted him and they slept together, and he married her the next morning, for her honour. Her family were Lannister vassals, and they came away with her to escape the Lannisters’ revenge. Jeyne is afraid of [[grey-wind|Grey Wind]], so the direwolf is kept away from Robb’s side.',
      },
    ),
    inBooks(
      [25, 164],
      { it: 'Un decotto per i gemelli', en: 'A posset for twins' },
      {
        it: 'Dopo che [[robb-stark|Robb]] ha decapitato [[rickard-karstark|lord Karstark]] nel parco degli dei, una notte Jeyne va da [[catelyn-stark|Catelyn]] a chiederle consiglio su come confortarlo. Catelyn ha passato la sera al capezzale del padre morente. Jeyne le racconta che sua madre, lady Sybell, le fa bere un decotto perché diventi fertile, e le promette che presto darà un figlio a Robb: due gemelli, se gli dei ascolteranno le sue preghiere.',
        en: 'After [[robb-stark|Robb]] beheads [[rickard-karstark|Lord Karstark]] in the godswood, Jeyne comes to [[catelyn-stark|Catelyn]] one night to ask how she can comfort him. Catelyn has spent the evening at the bedside of her dying father. Jeyne tells her that her mother, Lady Sybell, has been giving her a posset to make her fertile, and promises that she will soon give Robb a child: twins, if the gods answer her prayers.',
      },
    ),
    inBooks(
      [27, 189],
      { it: 'Rimasta a Delta delle Acque', en: 'Left at Riverrun' },
      {
        it: 'Quando [[robb-stark|Robb]] parte per le Torri Gemelle, per le nozze di [[edmure-tully|Edmure]] con una figlia di lord [[walder-frey|Walder Frey]], lascia Jeyne a Delta delle Acque. Della famiglia di lei, solo il fratello [[raynald-westerling|Raynald]] cavalca con il re, e lo zio [[rolph-spicer|ser Rolph]] è stato mandato al Dente d’Oro con un prigioniero Lannister. Durante la marcia Robb dice a [[catelyn-stark|Catelyn]] che, se lui e Jeyne non avranno figli, intende nominare suo erede il fratello [[jon-snow|Jon]].',
        en: 'When [[robb-stark|Robb]] rides for the Twins, to the wedding of [[edmure-tully|Edmure]] and a daughter of Lord [[walder-frey|Walder Frey]], he leaves Jeyne behind at Riverrun. Of her family, only her brother [[raynald-westerling|Raynald]] rides with the king, and her uncle [[rolph-spicer|Ser Rolph]] has been sent to the Golden Tooth with a Lannister prisoner. On the march Robb tells [[catelyn-stark|Catelyn]] that, should he and Jeyne have no child, he means to name his brother [[jon-snow|Jon]] his heir.',
      },
    ),
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [58, 270],
      { it: 'Uno schiaffo fermato', en: 'A slap stopped' },
      {
        it: 'Dopo la resa di Delta delle Acque, Jeyne Westerling e la madre, lady Sybell, vengono portate davanti a ser [[jaime-lannister|Jaime Lannister]]. Jeyne porta il lutto per il marito, [[robb-stark|Robb]], e sfida la madre; quando Sybell fa per schiaffeggiare Jeyne, Jaime si mette in mezzo e chiede gentilmente a Jeyne di uscire. Jaime dice a Sybell che Casa Westerling è stata perdonata e che per le figlie di Sybell verranno combinati dei matrimoni, ma Jeyne dovrà aspettare due anni prima di risposarsi, perché nessuno dica che i figli di Jeyne sono di Robb. Jeyne parte sotto scorta per Castel Granito con la madre ed [[edmure-tully|Edmure Tully]]: Jaime ordina alla scorta di uccidere Jeyne, come Edmure, se tenta la fuga, perché Jeyne è due volte più pericolosa di Edmure.',
        en: 'After Riverrun yields, Jeyne Westerling and her mother, Lady Sybell, are brought before Ser [[jaime-lannister|Jaime Lannister]]. Jeyne is in mourning for her husband, [[robb-stark|Robb]], and defies her mother; when Sybell moves to slap Jeyne, Jaime steps in and kindly asks Jeyne to leave. Jaime tells Sybell that House Westerling has its pardon and that marriages will be arranged for Sybell’s daughters, though Jeyne must wait two years before marrying again, so that no one can claim that children of Jeyne’s are Robb’s. Jeyne leaves under guard for Casterly Rock with her mother and [[edmure-tully|Edmure Tully]]: Jaime orders the escort to kill Jeyne, as Edmure, if she tries to escape, since Jeyne is twice as dangerous as Edmure.',
      },
    ),
  ],
  'rolph-spicer': [
    inBooks(
      [23, 158],
      { it: 'Il ringhio del lupo', en: 'The wolf’s growl' },
      {
        it: 'Ser Rolph Spicer arriva a Delta delle Acque al seguito di [[robb-stark|Robb]], con la sorella, lady Sybell, e i figli di lei, tra cui [[jeyne-westerling|Jeyne]], che Robb ha sposato. La famiglia era vassalla dei Lannister, ed è venuta via con lei per sfuggire alla loro vendetta. [[catelyn-stark|Catelyn]] nota che [[grey-wind|Vento Grigio]] viene tenuto lontano da Robb, perché Jeyne ne ha paura, e che il meta-lupo ringhia ogni volta che Rolph si avvicina. La cosa non le piace. Convince Robb ad allontanare Rolph con un incarico, perché Vento Grigio possa restare al fianco del re.',
        en: 'Ser Rolph Spicer comes to Riverrun in [[robb-stark|Robb]]’s company with his sister, Lady Sybell, and her children, among them [[jeyne-westerling|Jeyne]], whom Robb has married. The family were Lannister vassals, and came away with her to escape the Lannisters’ revenge. [[catelyn-stark|Catelyn]] notices that [[grey-wind|Grey Wind]] is kept away from Robb, because Jeyne fears him, and that the direwolf growls whenever Rolph comes near. She does not like it. She persuades Robb to send Rolph away on some errand, so that Grey Wind can stay at the king’s side.',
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
        it: 'Ser Raynald Westerling cavalca con [[robb-stark|Robb]], che ha sposato la sorella di Raynald, [[jeyne-westerling|Jeyne]], e arriva con lui a Delta delle Acque insieme alla madre, lady Sybell, allo zio [[rolph-spicer|ser Rolph]] e ai fratelli Eleyna e Rollam. Quando la sala grande si è svuotata, Robb presenta la famiglia a [[catelyn-stark|Catelyn]]. I Westerling erano vassalli dei Lannister, e sono passati dalla parte di Robb insieme a Jeyne per sfuggire alla vendetta dei Lannister.',
        en: 'Ser Raynald Westerling rides with [[robb-stark|Robb]], who has married Raynald’s sister [[jeyne-westerling|Jeyne]]. He comes with Robb to Riverrun with his mother, Lady Sybell, his uncle [[rolph-spicer|Ser Rolph]], and his sister and brother, Eleyna and Rollam. When the great hall has emptied, Robb presents the family to [[catelyn-stark|Catelyn]]. The Westerlings were Lannister vassals, and they came over to Robb with Jeyne to escape the Lannisters’ revenge.',
      },
    ),
    inBooks(
      [29, 193],
      { it: 'Lo stendardo del re', en: 'The king’s banner' },
      {
        it: 'Raynald è l’unico Westerling a cavalcare con [[robb-stark|Robb]] verso le Torri Gemelle, e porta lo stendardo del re accanto a Robb, a [[catelyn-stark|Catelyn]] e a [[edmure-tully|Edmure]]. [[ryman-frey|Ser Ryman Frey]], che esce loro incontro, è irritato perché la sorella di Raynald, la regina [[jeyne-westerling|Jeyne]], non è venuta. Alla porta [[grey-wind|Vento Grigio]] si rifiuta di andare avanti e ulula. Uno dei figli di lord Walder si offre di affidare il meta-lupo al maestro dei cani, ma Robb fa restare Raynald fuori con Vento Grigio.',
        en: 'Raynald is the only Westerling to ride with [[robb-stark|Robb]] to the Twins, and he bears the king’s banner beside Robb, [[catelyn-stark|Catelyn]] and [[edmure-tully|Edmure]]. [[ryman-frey|Ser Ryman Frey]], who rides out to meet them, is angry that Raynald’s sister, Queen [[jeyne-westerling|Jeyne]], has not come. At the gatehouse [[grey-wind|Grey Wind]] will go no further and howls. One of Lord Walder’s sons offers to hand the direwolf to the master of hounds, but Robb has Raynald stay outside with Grey Wind instead.',
      },
    ),
    // A change of the earlier stages (#2083).
    inBooks(
      [58, 270],
      {
        it: 'Una scia di sangue fino al fiume',
        en: 'A trail of blood to the river',
      },
      {
        it: 'A Delta delle Acque la madre di Raynald chiede a [[jaime-lannister|Jaime Lannister]] di scoprire che fine ha fatto il figlio, che era andato alle Torri Gemelle con [[robb-stark|Robb]]. Jaime interroga i Frey. Raccontano che alle Nozze Rosse Raynald ha consegnato la spada, poi ha afferrato un’ascia e ha liberato [[grey-wind|Vento Grigio]] dalle catene mentre i balestrieri cercavano di uccidere il meta-lupo. I dardi hanno colpito Raynald alla spalla e al ventre, ma è riuscito lo stesso a gettarsi nel fiume. Nessuno ha riconosciuto il suo corpo tra i cadaveri. Una scia di sangue arrivava ai gradini del fiume.',
        en: 'At Riverrun, Raynald’s mother asks [[jaime-lannister|Jaime Lannister]] to find out what happened to her son, who went to the Twins with [[robb-stark|Robb]]. Jaime asks the Freys. They tell Jaime that at the Red Wedding Raynald gave up his sword, then seized an axe and cut [[grey-wind|Grey Wind]] loose from his chains while crossbowmen were trying to kill the direwolf. Bolts struck Raynald in the shoulder and the gut, but he still threw himself into the river. Nobody recognised his body among the corpses. A trail of blood led to the river steps.',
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
        it: 'Martyn Lannister e il fratello [[willem-lannister|Willem]], scudieri di quindici e quattordici anni, sono stati catturati quando gli uomini di [[edmure-tully|Edmure Tully]] hanno respinto i Lannister ai guadi, e sono tenuti in una cella a Delta delle Acque. [[talisa-maegyr|Talisa]] scende a medicare la mano ferita di Martyn. Lui le chiede se sia vero che [[robb-stark|Robb]] di notte si trasforma in lupo e mangia la carne dei suoi nemici. Talisa risponde di sì, ma non quella dei bambini, tranne con la luna piena. Chiede a una guardia se stanotte la luna è piena, poi rassicura il ragazzo spaventato: è al sicuro.',
        en: 'Martyn Lannister and his brother [[willem-lannister|Willem]], squires of fifteen and fourteen, were taken when [[edmure-tully|Edmure Tully]]’s men drove back the Lannisters at the fords, and are held in a cell at Riverrun. [[talisa-maegyr|Talisa]] comes down to dress Martyn’s wounded hand. He asks her whether it is true that [[robb-stark|Robb]] turns into a wolf at night and eats the flesh of his enemies. Talisa says yes, but not the flesh of children, except at the full moon. She asks a guard whether the moon is full tonight, then tells the frightened boy that he is safe.',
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
        it: 'Lothar Frey, uno dei figli di lord [[walder-frey|Walder Frey]], arriva a Delta delle Acque con il fratellastro [[walder-rivers|Walder Rivers]] per trattare con [[robb-stark|Robb]], che ha rotto la promessa di sposare una Frey. Come gesto verso la casata dei Frey, Robb gli chiede di aiutare a spingere in acqua la barca funebre di [[hoster-tully|lord Hoster]]. A cena Lothar racconta a [[catelyn-stark|Catelyn]] che Grande Inverno è bruciata, che [[rodrik-cassel|ser Rodrik]] è morto e che il bastardo di [[roose-bolton|Roose Bolton]] ha salvato i sopravvissuti. Poi espone le condizioni del padre: Robb deve venire alle Torri Gemelle a scusarsi di persona, e [[edmure-tully|Edmure]] deve sposare subito [[roslin-frey|Roslin]].',
        en: 'Lothar Frey, one of Lord [[walder-frey|Walder Frey]]’s sons, comes to Riverrun with his half-brother [[walder-rivers|Walder Rivers]] to treat with [[robb-stark|Robb]], who broke his vow to marry a Frey. As a gesture to House Frey, Robb asks him to help launch [[hoster-tully|Lord Hoster]]’s funeral boat. At dinner Lothar tells [[catelyn-stark|Catelyn]] that Winterfell has burned, that [[rodrik-cassel|Ser Rodrik]] is dead, and that [[roose-bolton|Roose Bolton]]’s bastard saved the survivors. Then he gives his father’s terms: Robb must come to the Twins and apologise in person, and [[edmure-tully|Edmure]] must marry [[roslin-frey|Roslin]] at once.',
      },
    ),
    inBooks(
      [60, 193],
      { it: 'Alla porta delle Torri Gemelle', en: 'At the gatehouse' },
      {
        it: 'Quando l’esercito di [[robb-stark|Robb]] arriva alle Torri Gemelle per le nozze di [[edmure-tully|Edmure]], Lothar va incontro al re alla porta. Lì [[grey-wind|Vento Grigio]] si rifiuta di passare e ulula. Lothar dice che il meta-lupo deve avere paura dell’acqua, e si offre di affidarlo al maestro dei cani, ma Robb lascia Vento Grigio fuori con [[raynald-westerling|ser Raynald]]. Lothar è cortese con Robb e con [[catelyn-stark|Catelyn]]. Dentro, suo padre accoglie Robb nella sala grande con insulti velati, accetta le sue scuse e offre agli ospiti pane e sale.',
        en: 'When [[robb-stark|Robb]]’s host reaches the Twins for [[edmure-tully|Edmure]]’s wedding, Lothar meets the king at the gatehouse. There [[grey-wind|Grey Wind]] will not go through, and howls. Lothar says that the direwolf must fear the water, and offers to hand him to the master of hounds, but Robb leaves Grey Wind outside with [[raynald-westerling|Ser Raynald]]. Lothar is courteous to Robb and to [[catelyn-stark|Catelyn]]. Inside, his father receives Robb in his great hall with veiled insults, accepts his apology and offers his guests bread and salt.',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [60, 344],
      {
        it: 'Mandato a riprendere Delta delle Acque',
        en: 'Sent to retake Riverrun',
      },
      {
        it: 'Lothar è uno dei figli di [[walder-frey|Walder Frey]]. Con il fratellastro [[walder-rivers|Walder Rivers]] ha riferito al padre che [[brynden-tully|Brynden Tully]] ha ripreso Delta delle Acque, e lord Walder ha mandato i due a riconquistarla, con [[edmure-tully|Edmure]] come ostaggio. Davanti alle mura hanno minacciato invano di impiccare Edmure. Il loro assedio è andato male, [[jaime-lannister|Jaime]] ne ha preso il comando, e Lothar si è lamentato che, lasciando andare Edmure verso il castello, hanno perso il loro ostaggio migliore. Ora, dopo il banchetto per la presa di Delta delle Acque, lord Walder si lamenta che Lothar e Walder Rivers sono in ritardo. La serva che gli porta il pasticcio, [[arya-stark|Arya Stark]], gli dice che sono lì dentro: li ha uccisi e cotti nel pasticcio.',
        en: 'Lothar is one of [[walder-frey|Walder Frey]]’s sons. With his half-brother [[walder-rivers|Walder Rivers]] he has told his father that [[brynden-tully|Brynden Tully]] has retaken Riverrun, and Lord Walder has sent the two of them to win it back, with [[edmure-tully|Edmure]] as their hostage. Before the walls they have threatened to hang Edmure, in vain. Their siege has gone badly, [[jaime-lannister|Jaime]] has taken it out of their hands, and Lothar has complained that letting Edmure walk to the castle has cost them their best hostage. Now, after the feast for the taking of Riverrun, Lord Walder complains that Lothar and Walder Rivers are late. The serving girl who brings his pie, [[arya-stark|Arya Stark]], tells him that they are in it: she has killed them and baked them into it.',
      },
    ),
  ],
  'walder-rivers': [
    inBooks(
      [60, 179],
      { it: 'Senza giri di parole', en: 'A soldier’s bluntness' },
      {
        it: 'Walder Rivers, figlio bastardo di lord [[walder-frey|Walder Frey]], guida la scorta di quaranta uomini che accompagna a Delta delle Acque il fratellastro [[lothar-frey|Lothar]], latore delle condizioni del padre per [[robb-stark|Robb]]. A cena Walder è un uomo duro e scontroso, che parla poco e bada soprattutto a carne e idromele. Quando [[edmure-tully|Edmure]] chiede di vedere [[roslin-frey|Roslin]] prima di accettare di sposarla, Walder risponde che Edmure deve accettarla subito, altrimenti l’offerta è ritirata. Robb ascolta le condizioni e congeda i due inviati.',
        en: 'Walder Rivers, Lord [[walder-frey|Walder Frey]]’s bastard son, commands the escort of forty that rides to Riverrun with his half-brother [[lothar-frey|Lothar]], who carries their father’s terms to [[robb-stark|Robb]]. At supper Walder is a harsh, sour man who speaks seldom and gives most of his attention to the meat and mead. When [[edmure-tully|Edmure]] asks to see [[roslin-frey|Roslin]] before he agrees to marry her, Walder answers that Edmure must accept her now, or the offer is withdrawn. Robb hears the terms and dismisses the two envoys.',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [60, 344],
      { it: 'Un cappio per Edmure', en: 'A noose for Edmure' },
      {
        it: 'Walder Rivers è il figlio bastardo di [[walder-frey|Walder Frey]]. Con il fratellastro [[lothar-frey|Lothar]] ha riferito al padre che [[brynden-tully|Brynden Tully]] ha ripreso Delta delle Acque, e i due sono stati mandati a riconquistarla. Davanti alle mura Walder Rivers ha minacciato di impiccare [[edmure-tully|Edmure]], poi di tagliargli la gola, e Brynden ha smascherato il suo bluff. Walder Rivers ha risposto con insolenza a [[jaime-lannister|Jaime]], che ha tolto l’assedio dalle mani dei Frey, e Jaime lo ha colpito. Ora, dopo il banchetto per la presa di Delta delle Acque, lord Walder si lamenta che i suoi due figli sono in ritardo. La serva che gli porta il pasticcio, [[arya-stark|Arya Stark]], gli dice che sono lì dentro: li ha uccisi e cotti nel pasticcio.',
        en: 'Walder Rivers is [[walder-frey|Walder Frey]]’s bastard son. With his half-brother [[lothar-frey|Lothar]] he has told his father that [[brynden-tully|Brynden Tully]] has retaken Riverrun, and the two have been sent to win it back. Before the walls Walder Rivers has threatened to hang [[edmure-tully|Edmure]], then to cut his throat, and Brynden has called his bluff. Walder Rivers has talked back to [[jaime-lannister|Jaime]], who has taken the siege out of the Freys’ hands, and Jaime has struck him. Now, after the feast for the taking of Riverrun, Lord Walder complains that his two sons are late. The serving girl who brings his pie, [[arya-stark|Arya Stark]], tells him that they are in it: she has killed them and baked them into it.',
      },
    ),
  ],
  'roslin-frey': [
    onScreen(
      [26, 179],
      { it: 'Il prezzo di un’alleanza', en: 'The price of an alliance' },
      {
        it: 'Per attaccare Castel Granito [[robb-stark|Robb]] ha di nuovo bisogno degli uomini di lord [[walder-frey|Walder Frey]], e due figli di lord Walder arrivano a Delta delle Acque con le condizioni del padre. Vuole delle scuse formali da Robb, Harrenhal con tutte le sue terre e rendite, e un matrimonio: [[edmure-tully|Edmure Tully]] deve sposare Roslin, una delle loro sorelle, e subito, perché a lord Walder sono passati i fidanzamenti lunghi. Edmure non vuole sposare una donna che non ha mai visto, ma alla fine cede.',
        en: 'To attack Casterly Rock, [[robb-stark|Robb]] needs Lord [[walder-frey|Walder Frey]]’s men again, and two of Lord Walder’s sons come to Riverrun with their father’s terms. He wants a formal apology from Robb, Harrenhal with all its lands and incomes, and a marriage: [[edmure-tully|Edmure Tully]] must wed Roslin, one of their sisters, and at once, since Lord Walder has gone off long engagements. Edmure does not want to marry a woman he has never met, but in the end he gives way.',
      },
    ),
    inBooks(
      [26, 179],
      { it: 'Un carattere gentile', en: 'A gentle nature' },
      {
        it: 'Lord [[walder-frey|Walder Frey]] manda due figli a Delta delle Acque con le sue condizioni per una nuova alleanza con [[robb-stark|Robb]], che ha rotto la promessa di sposare una Frey. Robb deve venire alle Torri Gemelle a scusarsi di persona, ed [[edmure-tully|Edmure]] deve sposare subito Roslin. È la figlia più giovane di lord Walder e della sua sesta moglie, lady Bethany Rosby, spiega il fratello di lei, ha un carattere gentile e un talento per la musica. Edmure chiede di vederla in viso prima, ma gli rispondono che deve accettarla subito, o l’offerta sarà ritirata.',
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
        it: 'Roslin sposa [[edmure-tully|Edmure]] alle Torri Gemelle. Al banchetto senza allegria che segue, Edmure è tutto per la sposa, mentre i tamburi rimbombano nella sala. Quando lord [[walder-frey|Walder]] chiama la cerimonia della messa a letto, il [[greatjon-umber|Greatjon]] porta Roslin in lacrime nella camera nuziale. Più tardi [[catelyn-stark|Catelyn]] capisce perché Roslin piangeva: il massacro degli uomini del Nord comincia appena gli sposi se ne sono andati.',
        en: 'Roslin is married to [[edmure-tully|Edmure]] at the Twins. At the joyless feast that follows, Edmure dotes on his bride while drums pound in the hall. When Lord [[walder-frey|Walder]] calls for the bedding, the [[greatjon-umber|Greatjon]] carries the weeping Roslin to the bridal chamber. Later [[catelyn-stark|Catelyn]] understands why Roslin was crying: the slaughter of the northmen begins once the bride and groom are gone.',
      },
    ),
  ],
  'ryman-frey': [
    inBooks(
      [29, 193],
      { it: 'Senza la regina', en: 'No queen' },
      {
        it: 'Ser Ryman Frey, nipote di lord [[walder-frey|Walder]], esce dalle Torri Gemelle con tre dei suoi figli incontro all’esercito di [[robb-stark|Robb]], che arriva per le nozze di [[edmure-tully|Edmure]]. Quando si avvicinano, [[grey-wind|Vento Grigio]] ringhia e balza in avanti, e uno dei figli viene disarcionato dal suo cavallo. Ryman è irritato perché la regina [[jeyne-westerling|Jeyne]] non è con loro. [[catelyn-stark|Catelyn]] porge le sue scuse, ma uno dei figli avverte che lord Walder ne sarà scontento. Le stanze sono pronte per Robb e i suoi lord, mentre l’esercito dovrà passare il ponte e accamparsi con gli uomini dei Frey e di [[roose-bolton|Roose Bolton]].',
        en: 'Ser Ryman Frey, Lord [[walder-frey|Walder]]’s grandson, rides out from the Twins with three of his sons to meet [[robb-stark|Robb]]’s host as it comes for [[edmure-tully|Edmure]]’s wedding. As they draw near, [[grey-wind|Grey Wind]] growls and leaps forward, and one of the sons is thrown by his horse. Ryman is angry that Queen [[jeyne-westerling|Jeyne]] is not with them. [[catelyn-stark|Catelyn]] offers her apologies, but one of the sons warns that Lord Walder will be displeased. Rooms are ready for Robb and his lords, but the army is to cross the bridge and camp with the men of the Freys and of [[roose-bolton|Roose Bolton]].',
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
    // The Riverlands and the Iron Islands, the fifth stage (#1873), books only.
    inBooks(
      [58, 264],
      { it: 'Un pugno d’oro', en: 'A golden fist' },
      {
        it: 'Ser Ryman Frey è troppo ubriaco per partecipare al consiglio di guerra di [[jaime-lannister|Jaime Lannister]] davanti a Delta delle Acque. Quando Jaime arriva all’accampamento dei Frey e fa liberare [[edmure-tully|Edmure Tully]], Ryman protesta di essere l’erede delle Torri Gemelle. Jaime colpisce Ryman in faccia con la mano d’oro e, stanco del vino e delle donne di Ryman, lo rimanda alle Torri Gemelle, ordinandogli di lasciare la corona di lame che porta la prostituta di Ryman. Jaime mette a capo dei Frey il figlio di Ryman, Edwyn, che lascia intravedere il disprezzo per il padre. Jaime prende per sé anche il cantastorie di Ryman.',
        en: 'Ser Ryman Frey is too drunk to attend [[jaime-lannister|Jaime Lannister]]’s war council before Riverrun. When Jaime comes to the Frey camp and has [[edmure-tully|Edmure Tully]] cut loose, Ryman protests that he is the heir to the Twins. Jaime punches Ryman in the face with his golden hand and, sick of Ryman’s whoring and drinking, sends him back to the Twins, ordering him to leave behind the bladed crown that Ryman’s whore wears. Jaime puts Ryman’s son Edwyn in charge of the Freys, and Edwyn’s contempt for his father shows. Jaime also takes Ryman’s singer for himself.',
      },
    ),
    inBooks(
      [58, 270],
      { it: 'Vicino a Fairmarket', en: 'Near Fairmarket' },
      {
        it: 'A Delta delle Acque Edwyn Frey racconta a ser [[jaime-lannister|Jaime Lannister]] che il padre di Edwyn, ser Ryman Frey, è stato impiccato con tutto il suo seguito vicino a Fairmarket dai fuorilegge di Lady Stoneheart, a un solo giorno di cavallo dalle Torri Gemelle. Edwyn dà la colpa a Jaime, che aveva rimandato indietro Ryman, anche se Jaime sa che a Edwyn non importa nulla della morte del padre. Morto Ryman, ora l’erede delle Torri Gemelle è Edwyn. A Jaime preoccupa soltanto che i fuorilegge stiano diventando più audaci, se uccidono l’erede di [[walder-frey|lord Walder]] così vicino alle Torri Gemelle.',
        en: 'At Riverrun, Edwyn Frey tells Ser [[jaime-lannister|Jaime Lannister]] that Edwyn’s father, Ser Ryman Frey, has been hanged with his whole retinue near Fairmarket by Lady Stoneheart’s outlaws, only a day’s ride from the Twins. Edwyn blames Jaime, who sent Ryman back, though Jaime knows that Edwyn could not care less that his father is dead. With Ryman dead, Edwyn is now heir to the Twins. Jaime’s only real worry is that the outlaws must be growing bolder, to kill [[walder-frey|Lord Walder]]’s heir so close to the Twins.',
      },
    ),
  ],
  'aegon-frey': [
    inBooks(
      [29, 195],
      { it: 'Un figlio per un figlio', en: 'A son for a son' },
      {
        it: 'Aegon Frey, detto Campanello, è un nipote di lord [[walder-frey|Walder]] dalla mente semplice. Quando [[robb-stark|Robb]] arriva alle Torri Gemelle, lord Walder fa comparire Campanello con una corona da giullare, cosa che [[catelyn-stark|Catelyn]] prende per un insulto. Robb lo saluta con gentilezza e loda il defunto padre del ragazzo, ser [[stevron-frey|Stevron]]. Al banchetto di nozze Campanello saltella e ruba il cibo dai piatti degli ospiti. Quando comincia il massacro, Catelyn lo afferra, gli punta un pugnale alla gola e offre la vita del ragazzo per quella di Robb: un figlio per un figlio. Lord Walder risponde che è solo un nipote, e che non è mai servito a molto. Quando Robb viene ucciso, Catelyn taglia la gola a Campanello.',
        en: 'Aegon Frey, called Jinglebell, is a halfwit grandson of Lord [[walder-frey|Walder]]. When [[robb-stark|Robb]] arrives at the Twins, Lord Walder has Jinglebell present in a fool’s crown, which [[catelyn-stark|Catelyn]] takes as an insult. Robb greets him kindly and praises the boy’s late father, Ser [[stevron-frey|Stevron]]. At the wedding feast Jinglebell prances and steals food from the guests’ plates. When the slaughter begins, Catelyn seizes him, puts a dagger to his throat and offers his life for Robb’s: a son for a son. Lord Walder answers that he is only a grandson, and never was much use. When Robb is killed, Catelyn cuts Jinglebell’s throat.',
      },
    ),
  ],
  // The Brotherhood Without Banners (#1662). Every record here is the
  // books' alone, so every story is too. A book story sits at the episode
  // where the show tells the same stretch of the road: 22 for Arya I and
  // II (site chapters 147 and 157), 23 for Arya III and IV (161, 166), 24
  // for Arya V (173), 25 for Arya VI and VII (178, 183) and 27 for Arya
  // VIII (187). A new record's first story sits at its own gate, so
  // Jack-Be-Lucky's opens at 22 / 161 and Greenbeard's at 22 / 166. The
  // ghost of High Heart and Edric Dayne open at 187, so the stories before
  // it leave them unnamed, and no story names Oldstones (189).
  'anguy': [
    inBooks(
      [22, 157],
      { it: 'Un arciere sulla strada', en: 'An archer on the road' },
      {
        it: 'Anguy è con [[tom-of-sevenstreams|Tom di Settecorrenti]] e [[lem|Lem]] quando trovano [[arya-stark|Arya]], [[gendry|Gendry]] e [[hot-pie|Frittella]] in un orto vicino al Tridente. Arya ha la spada in pugno, e i tre fuorilegge le chiedono di rimetterla via. Anguy mostra che cosa sa fare con l’arco, e Arya capisce di non avere scampo e accetta di seguirli a una locanda. Lungo la strada Anguy abbatte un’anatra vicino a un ruscello, e alla locanda i fuorilegge la danno all’ostessa, Sharna. Quando il marito di Sharna accusa Tom di aver messo incinta una ragazza, il cantante risponde che alla ragazza interessava Anguy.',
        en: 'Anguy is with [[tom-of-sevenstreams|Tom of Sevenstreams]] and [[lem|Lem]] when they come upon [[arya-stark|Arya]], [[gendry|Gendry]] and [[hot-pie|Hot Pie]] in a garden by the Trident. Arya has her sword out, and the three outlaws ask her to put it away. Anguy shows what he can do with a bow, and Arya sees that she stands no chance and agrees to go with them to an inn. On the way he brings down a duck by a brook, and at the inn the outlaws give it to the innkeep, Sharna. When her husband accuses Tom of getting a girl with child, the singer answers that the girl was interested in Anguy.',
      },
    ),
    inBooks(
      [24, 173],
      { it: 'Le gabbie di Tempio di Pietra', en: 'The cages of Stoney Sept' },
      {
        it: 'In viaggio con i fuorilegge che portano [[arya-stark|Arya]] da lord [[beric-dondarrion|Beric]], Anguy le racconta storie delle Marche di Dorne. Arya non riesce a tendere l’arco lungo di Anguy, e lui promette di farle un arco leggero quando arriveranno a Delta delle Acque. A Tempio di Pietra trovano uomini del Nord che muoiono di fame nelle gabbie per i corvi, catturati dal [[mad-huntsman|Cacciatore Pazzo]] per stupri e saccheggi. Arya dà da bere a uno di loro. Anguy pone fine con le sue frecce alle sofferenze dei sopravvissuti. Quella notte i fuorilegge dormono in un bordello, dove Anguy fa il galante con una ragazza lentigginosa.',
        en: 'Riding with the outlaws who are taking [[arya-stark|Arya]] to Lord [[beric-dondarrion|Beric]], Anguy tells her tales of the Dornish Marches. She cannot draw his longbow, and he offers to make her a light bow once they reach Riverrun. At Stoney Sept they find northmen starving in crow cages, caught by the [[mad-huntsman|Mad Huntsman]] for rape and plunder. Arya gives one of them water. Anguy uses his arrows to put the survivors out of their misery. That night the outlaws stay at a brothel, where Anguy flirts with a freckled girl.',
      },
    ),
    inBooks(
      [25, 183],
      { it: 'Di guardia', en: 'On watch' },
      {
        it: 'Nella battaglia al monastero in fiamme contro i Bravi Camerati, Anguy abbatte con le frecce diversi mercenari. Dopo, mentre la fratellanza impicca i prigionieri, racconta di aver sperperato tutta la sua fortuna in un bordello di Approdo del Re, con tre delle ragazze del posto. Lord [[beric-dondarrion|Beric]] ha lasciato andare [[sandor-clegane|Sandor Clegane]] dopo avergli preso l’oro. Il Mastino torna a reclamarlo, dicendo di aver ucciso le sentinelle, che invece dormivano soltanto, e Beric ordina ad Anguy di aiutare a sorvegliare nel caso torni.',
        en: 'In the battle at the burning septry against the Brave Companions, Anguy shoots down several of the sellswords. Afterwards, as the brotherhood hangs its captives, he tells how he squandered his whole fortune at a brothel in King’s Landing, with three of its girls. Lord [[beric-dondarrion|Beric]] has let [[sandor-clegane|Sandor Clegane]] go after taking his gold. The Hound comes back to demand it, claiming he has killed the sentries, who were only asleep, and Beric orders Anguy to help keep watch for him.',
      },
    ),
  ],
  'tom-of-sevenstreams': [
    inBooks(
      [22, 157],
      { it: 'Il cantante della banda', en: 'The band’s singer' },
      {
        it: 'Tom di Settecorrenti sta cantando sulla strada del fiume quando lui, [[lem|Lem]] e [[anguy|Anguy]] trovano [[arya-stark|Arya]], [[gendry|Gendry]] e [[hot-pie|Frittella]]. I tre dicono di essere uomini del re, al servizio del defunto re Robert, e Tom chiede ai ragazzi di seguirli a una locanda poco lontano. Lungo la strada chiede una canzone, e Frittella si unisce a lui in quella dell’orso e della fanciulla. Alla locanda Tom dà ad Arya un foglio che promette tre draghi d’oro per i loro cavalli, da pagare dopo la guerra. Arya protesta: senza cavalli, come arriverà a Delta delle Acque?',
        en: 'Tom of Sevenstreams is singing on the river road when he, [[lem|Lem]] and [[anguy|Anguy]] come upon [[arya-stark|Arya]], [[gendry|Gendry]] and [[hot-pie|Hot Pie]]. The three say they are king’s men, serving the late King Robert, and Tom asks the youths to come with them to an inn nearby. On the way he asks for a song, and Hot Pie joins him in “The Bear and the Maiden Fair”. At the inn Tom gives Arya a paper that promises three golden dragons for their horses, to be paid after the war. Arya protests: without horses, how will she reach Riverrun?',
      },
    ),
    inBooks(
      [23, 166],
      { it: 'Canzoni lungo la strada', en: 'Songs along the way' },
      {
        it: 'Mentre i fuorilegge cercano lord [[beric-dondarrion|Beric]], Tom racconta ad [[arya-stark|Arya]] di Cuore Alto, una collina sacra ai figli della foresta, dove degli alberi del cuore restano solo i ceppi. Lì una vecchia nana parla in disparte dei suoi sogni con Tom, [[lem|Lem]] e [[greenbeard|Barbaverde]], e si fa cantare una canzone da Tom. A Sala delle Ghiande lady Ravella Smallwood, che un tempo è stata la sua amante, lo accusa di sedurre le mungitrici con una delle sue canzoni. Quando Arya e [[gendry|Gendry]] tornano dalla forgia del castello, Tom canta un’altra canzone d’amore.',
        en: 'As the outlaws look for Lord [[beric-dondarrion|Beric]], Tom tells [[arya-stark|Arya]] about High Heart, a hill sacred to the children of the forest, where only the stumps of its weirwoods remain. There an old dwarf woman speaks in private about her dreams with Tom, [[lem|Lem]] and [[greenbeard|Greenbeard]], and has Tom sing her a song. At Acorn Hall Lady Ravella Smallwood, once his lover, accuses him of seducing milkmaids with one of his songs. When Arya and [[gendry|Gendry]] come back from the castle forge, Tom sings another love song.',
      },
    ),
    inBooks(
      [25, 178],
      { it: 'I morti dei Lannister', en: 'The Lannisters’ dead' },
      {
        it: 'Quando il [[mad-huntsman|Cacciatore Pazzo]] torna a Tempio di Pietra con un prigioniero, Tom calma i cani del Cacciatore con l’arpa. Nella collina cava, davanti a lord [[beric-dondarrion|Beric]], elenca al prigioniero, [[sandor-clegane|Sandor Clegane]], le vittime della violenza dei Lannister, e tra i morti dei fuorilegge c’è anche [[alyn|Alyn]], uno degli uomini di Eddard Stark. Sandor risponde che quei crimini sono di suo fratello e di altri, non suoi. Poi [[arya-stark|Arya]] lo accusa di aver ucciso [[mycah|Mycah]], e Beric lo condanna a un processo per combattimento.',
        en: 'When the [[mad-huntsman|Mad Huntsman]] comes back to Stoney Sept with a prisoner, Tom soothes the Huntsman’s hounds with his woodharp. In the hollow hill, before Lord [[beric-dondarrion|Beric]], he lists for the prisoner, [[sandor-clegane|Sandor Clegane]], the victims of House Lannister’s violence, and among the outlaws’ own dead is [[alyn|Alyn]], one of Eddard Stark’s men. Sandor answers that those crimes were his brother’s and others’, not his. Then [[arya-stark|Arya]] accuses him of murdering [[mycah|Mycah]], and Beric sentences him to a trial by battle.',
      },
    ),
  ],
  'lem': [
    inBooks(
      [22, 157],
      { it: 'Un boccale in faccia', en: 'A tankard in the face' },
      {
        it: 'Lem, un omone dal mantello giallo, è con [[tom-of-sevenstreams|Tom di Settecorrenti]] e [[anguy|Anguy]] quando trovano [[arya-stark|Arya]], [[gendry|Gendry]] e [[hot-pie|Frittella]]. Lungo la strada spiega che quei boschi sono loro, e che saprebbero se ci fossero nemici in giro. Alla locanda Gendry corre dentro ad avvertire che una dozzina di soldati scende per la strada del fiume. Arya teme che siano gli uomini di [[gregor-clegane|ser Gregor Clegane]], sbatte un boccale in faccia a Lem e prova a scappare. Ma gli uomini che entrano sono amici dei fuorilegge, e tra loro c’è [[harwin|Harwin]]. Il boccale di Arya ha rotto il naso a Lem.',
        en: 'Lem, a big man in a yellow cloak, is with [[tom-of-sevenstreams|Tom of Sevenstreams]] and [[anguy|Anguy]] when they come upon [[arya-stark|Arya]], [[gendry|Gendry]] and [[hot-pie|Hot Pie]]. On the road he explains that these woods are theirs, and they would know if enemies were near. At the inn Gendry runs in to warn that a dozen soldiers are coming down the river road. Arya fears they are [[gregor-clegane|Ser Gregor Clegane]]’s men, slams a tankard into Lem’s face and tries to run. But the men who come in are the outlaws’ friends, and [[harwin|Harwin]] is among them. Arya’s tankard has broken Lem’s nose.',
      },
    ),
    inBooks(
      [23, 166],
      { it: 'Il naso storto', en: 'A crooked nose' },
      {
        it: 'Il naso di Lem guarisce storto mentre i fuorilegge attraversano le Terre dei Fiumi in cerca di lord [[beric-dondarrion|Beric]]. Dove si fermano hanno sentito solo voci sulla sua morte, impiccato una volta e ucciso più volte ancora, ma Lem e [[tom-of-sevenstreams|Tom di Settecorrenti]] sanno che è vivo. A Cuore Alto Lem, Tom e [[greenbeard|Barbaverde]] ascoltano in disparte i sogni di una vecchia nana che dorme tra i ceppi degli alberi del cuore, e Lem non le crede. I fuorilegge vogliono chiedere un riscatto per [[arya-stark|Arya]] a Delta delle Acque, dopo aver trovato Beric e [[thoros-of-myr|Thoros di Myr]].',
        en: 'Lem’s nose heals crooked as the outlaws ride through the riverlands looking for Lord [[beric-dondarrion|Beric]]. Wherever they stop, people have heard only rumours of his death, hanged once and killed several times over, but Lem and [[tom-of-sevenstreams|Tom of Sevenstreams]] know he is alive. At High Heart Lem, Tom and [[greenbeard|Greenbeard]] listen in private to the dreams of an old dwarf woman who sleeps among the weirwood stumps, and Lem is skeptical of her. The outlaws mean to ransom [[arya-stark|Arya]] at Riverrun once they have found Beric and [[thoros-of-myr|Thoros of Myr]].',
      },
    ),
    inBooks(
      [25, 183],
      { it: 'Il cavallo del Mastino', en: 'The Hound’s horse' },
      {
        it: 'Nella battaglia al monastero in fiamme contro i Bravi Camerati, Lem travolge a cavallo il mercenario che ha ucciso uno dei fuorilegge, Kyle. Dopo, la fratellanza impicca i prigionieri. Lord [[beric-dondarrion|Beric]] ha lasciato andare [[sandor-clegane|Sandor Clegane]] dopo avergli preso tutto l’oro. Quando Sandor torna a reclamarlo, dicendo di aver ucciso le sentinelle, Lem propone di uccidere il Mastino e prendersi il suo cavallo. [[thoros-of-myr|Thoros]] rifiuta di ridargli l’oro e gli ordina di andarsene, e Sandor se ne va. Le sentinelle, si scopre, stavano soltanto dormendo.',
        en: 'In the battle at the burning septry against the Brave Companions, Lem rides down the sellsword who killed one of the outlaws, Kyle. Afterwards the brotherhood hangs its captives. Lord [[beric-dondarrion|Beric]] has let [[sandor-clegane|Sandor Clegane]] go after taking all his gold. When Sandor comes back to demand it, claiming he has killed the sentries, Lem says they should kill the Hound and take his horse. [[thoros-of-myr|Thoros]] refuses to return the gold and orders him away, and Sandor leaves. The sentries turn out to have been only asleep.',
      },
    ),
  ],
  'jack-be-lucky': [
    inBooks(
      [22, 161],
      { it: 'Il corno di Jack', en: 'Jack’s horn' },
      {
        it: 'Jack Fortunello cavalca con i fuorilegge che portano via [[arya-stark|Arya]] dalla locanda. In un villaggio che sembra abbandonato suona il corno, e gli abitanti escono ad accogliere la banda e mangiano con loro. Lì i fuorilegge vengono a sapere che lo Sterminatore di re è fuggito da Delta delle Acque, e [[tom-of-sevenstreams|Tom di Settecorrenti]] canta di una vecchia banda di fuorilegge. Il mattino dopo la banda lascia la strada. Quando Arya si accorge che vanno a sud, i fuorilegge ammettono di portarla da lord [[beric-dondarrion|Beric]], come fanno con tutti i prigionieri di nobile nascita. Arya prova a scappare a cavallo, ma [[harwin|Harwin]] la riprende.',
        en: 'Jack-Be-Lucky rides with the outlaws who take [[arya-stark|Arya]] away from the inn. At a village that seems abandoned he blows his horn, and the villagers come out to greet the band and eat with them. There the outlaws learn that the Kingslayer has escaped from Riverrun, and [[tom-of-sevenstreams|Tom of Sevenstreams]] sings of an old band of outlaws. The next morning the band leaves the road. When Arya sees they are heading south, the outlaws admit they are taking her to Lord [[beric-dondarrion|Beric]], as they do with every highborn captive. She tries to ride away, but [[harwin|Harwin]] catches her.',
      },
    ),
    inBooks(
      [25, 183],
      { it: 'Il septon sotto i gradini', en: 'The septon under the steps' },
      {
        it: 'Jack combatte con la fratellanza nella battaglia al monastero in fiamme, contro i Bravi Camerati. Dopo trova septon Utt, uno dei mercenari, nascosto sotto i gradini della cantina, e i fuorilegge impiccano il septon con gli altri per i loro crimini. Ai dadi contro [[anguy|Anguy]] Jack non ha fortuna. Quando [[gendry|Gendry]] si unisce ai fuorilegge come fabbro e lord [[beric-dondarrion|Beric]] lo nomina cavaliere, Jack approva.',
        en: 'Jack fights with the brotherhood in the battle at the burning septry, against the Brave Companions. Afterwards he finds Septon Utt, one of the sellswords, hiding under the cellar steps, and the outlaws hang the septon with the others for their crimes. At dice against [[anguy|Anguy]] Jack has no luck. When [[gendry|Gendry]] joins the outlaws as their smith and Lord [[beric-dondarrion|Beric]] knights him, Jack approves.',
      },
    ),
  ],
  'greenbeard': [
    inBooks(
      [22, 166],
      { it: 'I sogni della vecchia nana', en: 'The dwarf woman’s dreams' },
      {
        it: 'Barbaverde è uno dei fuorilegge che portano [[arya-stark|Arya]] da lord [[beric-dondarrion|Beric]] invece che a Delta delle Acque, dove lei vuole andare. A Cuore Alto, una collina sacra ai figli della foresta, lui, [[lem|Lem]] e [[tom-of-sevenstreams|Tom di Settecorrenti]] parlano in disparte con una vecchia nana, e Arya ascolta di nascosto. La donna sogna dormendo tra i ceppi degli alberi del cuore, e racconta di un’ombra dal cuore in fiamme che uccide un cervo d’oro. A Sala delle Ghiande Barbaverde parla con lady Smallwood, che dice alla banda che [[thoros-of-myr|Thoros]] è passato di lì da poco.',
        en: 'Greenbeard is one of the outlaws taking [[arya-stark|Arya]] to Lord [[beric-dondarrion|Beric]] instead of to Riverrun, where she wants to go. At High Heart, a hill sacred to the children of the forest, he, [[lem|Lem]] and [[tom-of-sevenstreams|Tom of Sevenstreams]] speak in private with an old dwarf woman, and Arya overhears. The woman dreams as she sleeps among the weirwood stumps, and tells of a shadow with a burning heart killing a golden stag. At Acorn Hall Greenbeard speaks with Lady Smallwood, who tells the band that [[thoros-of-myr|Thoros]] passed through not long ago.',
      },
    ),
    inBooks(
      [25, 183],
      { it: 'L’oro del Mastino', en: 'The Hound’s gold' },
      {
        it: 'Barbaverde è a Tempio di Pietra quando il [[mad-huntsman|Cacciatore Pazzo]] porta in città [[sandor-clegane|Sandor Clegane]], e va con i fuorilegge che portano il prigioniero da lord [[beric-dondarrion|Beric]] nella collina cava. Lì assiste al processo per combattimento in cui Sandor abbatte Beric, e Beric torna in vita. Prima di lasciare andare Sandor, Beric gli prende tutto l’oro, e con quell’oro manda Barbaverde e il Cacciatore Pazzo a comprare grano a sud del Mander.',
        en: 'Greenbeard is in Stoney Sept when the [[mad-huntsman|Mad Huntsman]] brings in [[sandor-clegane|Sandor Clegane]], and he goes with the outlaws who take the prisoner to Lord [[beric-dondarrion|Beric]] in the hollow hill. There he sees the trial by battle in which Sandor strikes Beric down, and Beric comes back to life. Before letting Sandor go, Beric takes all his gold, and with it he sends Greenbeard and the Mad Huntsman to buy grain south of the Mander.',
      },
    ),
  ],
  'mad-huntsman': [
    inBooks(
      [24, 173],
      { it: 'Un prigioniero in catene', en: 'A prisoner in chains' },
      {
        it: 'Il Cacciatore Pazzo è uno dei capi di Tempio di Pietra. Durante la guerra i Lannister gli hanno violentato la moglie e la sorella, bruciato il raccolto, mangiato o ucciso le pecore, ucciso sei dei suoi cani e gettato le carcasse nel pozzo. Quando degli uomini del Nord hanno stuprato e ucciso dopo aver cercato invano lo Sterminatore di re alle Cascate di Tumbler, lui li ha catturati e li ha chiusi in città nelle gabbie per i corvi, a morire di fame. Una notte torna a Tempio di Pietra con un nuovo prigioniero in catene, e [[arya-stark|Arya]], che guarda da una finestra, riconosce [[sandor-clegane|Sandor Clegane]].',
        en: 'The Mad Huntsman is one of the leaders of Stoney Sept. In the war the Lannisters raped his wife and his sister, burned his crops, ate or killed his sheep, killed six of his dogs and threw them into his well. When northmen raped and murdered after failing to find the Kingslayer at Tumbler’s Falls, he caught them and shut them in crow cages in the town to starve. One night he comes back into Stoney Sept with a new prisoner in chains, and [[arya-stark|Arya]], watching from a window, recognizes [[sandor-clegane|Sandor Clegane]].',
      },
    ),
    inBooks(
      [25, 178],
      { it: 'Davanti a lord Beric', en: 'Before Lord Beric' },
      {
        it: 'Il Cacciatore Pazzo vuole chiudere [[sandor-clegane|Sandor Clegane]] in una gabbia per i corvi, ma dopo un teso confronto con [[lem|Lem]], [[greenbeard|Barbaverde]] e [[anguy|Anguy]] accetta a malincuore di portare il prigioniero da lord [[beric-dondarrion|Beric]]. Nella collina cava accusa Sandor di aver preso parte ai crimini dei Lannister a Sherrer e a Mummer’s Ford, e Sandor nega. Beric condanna Sandor a un processo per combattimento e lo affronta di persona. Sandor abbatte Beric, ma [[thoros-of-myr|Thoros]] lo riporta in vita.',
        en: 'The Mad Huntsman means to put [[sandor-clegane|Sandor Clegane]] in a crow cage, but after a tense standoff with [[lem|Lem]], [[greenbeard|Greenbeard]] and [[anguy|Anguy]] he reluctantly agrees to take his prisoner to Lord [[beric-dondarrion|Beric]]. In the hollow hill he accuses Sandor of taking part in the Lannisters’ crimes at Sherrer and at the Mummer’s Ford, and Sandor denies it. Beric sentences Sandor to a trial by battle and fights him himself. Sandor strikes Beric down, but [[thoros-of-myr|Thoros]] brings him back to life.',
      },
    ),
  ],
  'edric-dayne': [
    inBooks(
      [27, 187],
      { it: 'Un altro Ned', en: 'Another Ned' },
      {
        it: 'Edric Dayne, che chiamano Ned, è lo scudiero di lord [[beric-dondarrion|Beric]] e il giovane lord di Stelle al Tramonto. Lungo la strada cerca di fare amicizia con [[arya-stark|Arya]], diffidente, e le racconta di aver visto [[eddard-stark|Eddard Stark]] al torneo del Primo Cavaliere. Dice che la sua balia, Wylla, è la madre del fratellastro di Arya, [[jon-snow|Jon Snow]], e che quindi loro due sono fratelli di latte. Si stupisce che il padre di Arya non le abbia mai parlato della zia di Edric, Ashara, che si è tolta la vita dopo la guerra: lei ed Eddard, dice, si erano innamorati al torneo di Harrenhal. Arya non vuole crederci e si allontana a cavallo.',
        en: 'Edric Dayne, called Ned, is Lord [[beric-dondarrion|Beric]]’s squire and the young Lord of Starfall. On the road he tries to befriend a wary [[arya-stark|Arya]], and tells her he saw [[eddard-stark|Eddard Stark]] at the Hand’s tourney. He says his wet nurse, Wylla, is the mother of Arya’s half-brother, [[jon-snow|Jon Snow]], which makes the two of them milk brothers. He is surprised her father never spoke of Edric’s aunt Ashara, who killed herself after the war: she and Eddard, he says, fell in love at the tourney at Harrenhal. Arya does not want to believe it and rides away from him.',
      },
    ),
  ],
  'ghost-of-high-heart': [
    inBooks(
      [27, 187],
      { it: 'Di nuovo a Cuore Alto', en: 'Back at High Heart' },
      {
        it: 'Il Fantasma di Cuore Alto è una minuscola vecchia che dorme tra i ceppi degli alberi del cuore di Cuore Alto, e sogna. Al primo passaggio dei fuorilegge ha raccontato i suoi sogni in disparte a [[lem|Lem]], [[tom-of-sevenstreams|Tom di Settecorrenti]] e [[greenbeard|Barbaverde]]. Ora tornano con lord [[beric-dondarrion|Beric]], e lei lo chiama signore dei cadaveri, perché ha addosso il fetore fresco della tomba. Racconta nuovi sogni: lord [[hoster-tully|Hoster]] è morto, e una fanciulla a un banchetto ha serpenti viola tra i capelli. A un tratto vede [[arya-stark|Arya]], la chiama figlia del sangue e cuore oscuro, e la scaccia. Saputo che la portano a Delta delle Acque, dice di cercare la madre della ragazza alle Torri Gemelle, dove ci sarà un matrimonio. Come compenso vuole la sua solita canzone da Tom.',
        en: 'The ghost of High Heart is a tiny old woman who sleeps among the weirwood stumps of High Heart, and dreams. When the outlaws first came through, she told [[lem|Lem]], [[tom-of-sevenstreams|Tom of Sevenstreams]] and [[greenbeard|Greenbeard]] her dreams in private. Now they come back with Lord [[beric-dondarrion|Beric]], and she calls him the Lord of Corpses, for the stink of the grave is fresh on him. She tells new dreams: Lord [[hoster-tully|Hoster]] is dead, and a maid at a feast has purple serpents in her hair. Suddenly she sees [[arya-stark|Arya]], calls her a blood child and a dark heart, and bids her leave. Told that Arya is bound for Riverrun, she says to seek the girl’s mother at the Twins, where there is to be a wedding. As payment she wants her usual song from Tom.',
      },
    ),
  ],
  // Jaime, Brienne and Harrenhal (#1663).
  'qyburn': [
    onScreen(
      [21, 175],
      { it: 'Vivo tra i morti', en: 'Alive among the dead' },
      {
        it: 'Quando l’esercito di [[robb-stark|Robb Stark]] prende Harrenhal, trova il castello abbandonato e i cortili pieni dei corpi di duecento prigionieri del Nord e delle Terre dei Fiumi, uccisi dai Lannister prima di andarsene. Un solo uomo è sopravvissuto, con una ferita alla gola. Si risveglia all’arrivo degli uomini del Nord e dice a Robb il proprio nome, Qyburn, mentre la moglie di Robb, [[talisa-maegyr|Talisa]], gli cura la ferita.',
        en: 'When [[robb-stark|Robb Stark]]’s host takes Harrenhal, it finds the castle abandoned and the courtyards choked with the bodies of two hundred northern and river prisoners, killed by the Lannisters before they left. Only one man has survived, with a wound in his throat. He wakes when the northmen arrive and gives Robb his name, Qyburn, while Robb’s wife, [[talisa-maegyr|Talisa]], tends the wound.',
      },
    ),
    onScreen(
      [25, 175],
      { it: 'Troppo audace per la Cittadella', en: 'Too bold for the Citadel' },
      {
        it: 'A Harrenhal [[roose-bolton|Roose Bolton]] fa chiamare Qyburn per curare [[jaime-lannister|Jaime Lannister]], arrivato con il moncherino della mano della spada in cancrena. Qyburn dice che Jaime vivrà, ma che la cosa più sicura sarebbe amputare il braccio. Jaime nota che Qyburn non porta la catena da maestro: la Cittadella gliel’ha tolta, spiega, per esperimenti giudicati troppo audaci. Quando Qyburn propone di salvare almeno il gomito, Jaime lo afferra alla gola con la mano sinistra e minaccia di ucciderlo. Qyburn accetta allora di asportare la carne marcia e di bruciare la ferita con vino bollente. Jaime rifiuta il latte di papavero, e Qyburn comincia mentre Jaime urla.',
        en: 'At Harrenhal, [[roose-bolton|Roose Bolton]] calls for Qyburn to tend [[jaime-lannister|Jaime Lannister]], brought in with the stump of his sword hand badly infected. Qyburn says Jaime will live, but that it would be safest to take the arm. Jaime notices that Qyburn wears no maester’s chain: the Citadel stripped him of it, he explains, for experiments it thought too bold. When Qyburn offers to save at least the elbow, Jaime grabs him by the throat with his left hand and threatens to kill him. Qyburn instead agrees to cut out the rotten flesh and burn the wound with boiling wine. Jaime refuses the milk of the poppy, and Qyburn begins as Jaime screams.',
      },
    ),
    onScreen(
      [27, 188],
      { it: 'Aprire i vivi', en: 'Cutting open the living' },
      {
        it: 'Qyburn lascia Harrenhal con [[jaime-lannister|Jaime]] e con i soldati dei Bolton che lo portano ad Approdo del Re, per continuare a curargli il braccio. Lord Bolton pensa che Qyburn speri di riavere la catena grazie a lord Tywin. Lungo la strada Jaime chiede a Qyburn perché l’ha persa. Qyburn risponde di aver aperto dei vivi per imparare a salvare vite, e chiede a Jaime quanti ne abbia uccisi lui. Jaime ribatte di averne salvati mezzo milione uccidendo il Re Folle. Interrogato su [[brienne-of-tarth|Brienne]], Qyburn dice che il padre di lei ha offerto trecento dragoni d’oro, ma Locke li ha rifiutati, convinto che Tarth sia piena di zaffiri, e che probabilmente gli uomini la uccideranno per divertimento. Qyburn torna a Harrenhal con Jaime e la scorta.',
        en: 'Qyburn leaves Harrenhal with [[jaime-lannister|Jaime]] and the Bolton soldiers taking him to King’s Landing, to keep treating his arm. Lord Bolton thinks Qyburn hopes Lord Tywin will have his chain restored. On the road Jaime asks Qyburn why he lost it. Qyburn says he cut open the living to learn how to save lives, and asks Jaime how many he has killed. Jaime answers that he saved half a million when he killed the Mad King. Asked about [[brienne-of-tarth|Brienne]], Qyburn says her father offered three hundred gold dragons for her, but Locke refused, sure that Tarth is full of sapphires, and that the men will likely kill her for sport. Qyburn rides back to Harrenhal with Jaime and the escort.',
      },
    ),
    inBooks(
      [25, 175],
      { it: 'Il moncherino di Jaime', en: 'Jaime’s stump' },
      {
        it: 'Qyburn è a Harrenhal quando dei mercenari portano al castello [[jaime-lannister|Jaime Lannister]] e [[brienne-of-tarth|Brienne]]. Lungo la strada a Jaime hanno tagliato la mano della spada, il moncherino si è infettato e Jaime ha la febbre. [[roose-bolton|Roose Bolton]], che tiene il castello, è disgustato che i mercenari abbiano mozzato la mano a un prigioniero di tanto valore, e incarica Qyburn di pulire e fasciare il moncherino. Jaime chiede a Qyburn di occuparsi anche delle ferite di Brienne.',
        en: 'Qyburn is at Harrenhal when sellswords bring in [[jaime-lannister|Jaime Lannister]] and [[brienne-of-tarth|Brienne]]. Jaime’s sword hand was cut off on the road, the stump is infected and he is feverish. [[roose-bolton|Roose Bolton]], who holds the castle, is disgusted that the sellswords hacked off the hand of so valuable a captive, and sets Qyburn to clean and bandage the stump. Jaime asks Qyburn to see to Brienne’s wounds as well.',
      },
    ),
    inBooks(
      [27, 188],
      { it: 'Con la scorta', en: 'With the escort' },
      {
        it: 'Quando [[roose-bolton|Roose Bolton]] manda [[jaime-lannister|Jaime]] da lord Tywin, Qyburn viaggia con la scorta di [[steelshanks-walton|Walton Gambe d’Acciaio]]. Chiede a Jaime se la sera prima si è goduto Pia, e scopre che Jaime l’ha mandata via. Gli racconta che lord Selwyn Tarth ha promesso a [[vargo-hoat|Vargo Hoat]] trecento dragoni d’oro perché [[brienne-of-tarth|Brienne]] torni sana e salva, ma che Vargo vuole di più, convinto che a Tarth ci siano zaffiri. Quando di notte Jaime grida per un sogno febbrile, Qyburn e Walton vanno a vedere come sta. Jaime fa tornare la colonna a Harrenhal, e Qyburn va con lui.',
        en: 'When [[roose-bolton|Roose Bolton]] sends [[jaime-lannister|Jaime]] to Lord Tywin, Qyburn rides with the escort of [[steelshanks-walton|Steelshanks Walton]]. He asks Jaime whether he enjoyed Pia the night before, and learns that Jaime sent her away. He tells Jaime that Lord Selwyn Tarth has promised [[vargo-hoat|Vargo Hoat]] three hundred gold dragons for [[brienne-of-tarth|Brienne]]’s safe return, but that Vargo wants more, sure there are sapphires on Tarth. When Jaime cries out from a fever dream in the night, Qyburn and Walton come to check on him. Jaime turns the column back to Harrenhal, and Qyburn goes with it.',
      },
    ),
    // Brienne, Pod and Jaime’s road (#1775). His show 40 sits at Cersei II
    // of A Feast for Crows (233), the chapter its episode page lists for
    // Qyburn and the venom (#852), as Gregor’s story and Qyburn’s step do.
    onScreen(
      [31, 206],
      { it: 'La mano di Qyburn', en: 'Qyburn’s fitting' },
      {
        it: 'Nelle stanze di [[cersei-lannister|Cersei]], Qyburn, che a Harrenhal aveva curato il moncherino di [[jaime-lannister|Jaime]], gli applica la mano d’oro che la regina ha fatto fare per il fratello. Jaime la trova inutile. Qyburn chiede a Cersei come stia, e lei risponde che i sintomi sono passati.',
        en: 'In [[cersei-lannister|Cersei]]’s rooms, Qyburn, who tended [[jaime-lannister|Jaime]]’s stump at Harrenhal, fits him with the golden hand the queen has had made for her brother. Jaime finds it useless. Qyburn asks Cersei about her symptoms, and she answers that they are gone.',
      },
    ),
    onScreen(
      [40, 233],
      { it: 'Metodi poco ortodossi', en: 'Less orthodox means' },
      {
        it: '[[gregor-clegane|Gregor Clegane]] è gravemente ferito dopo il duello con [[oberyn-martell|Oberyn Martell]]. Qyburn e il Gran Maestro [[pycelle|Pycelle]] concordano che la lancia di Oberyn era intinta nel veleno di manticora. Pycelle dice a [[cersei-lannister|Cersei]] che per Gregor probabilmente non c’è speranza, ma Qyburn sostiene di poter salvare Gregor con metodi meno ortodossi. Pycelle ricorda alla regina che Qyburn non è un maestro e che è stato cacciato dalla Cittadella per esperimenti contro natura. Cersei congeda Pycelle e ordina a Qyburn di fare ciò che serve. Qyburn avverte la regina che il trattamento potrebbe cambiare Gregor; quando è sicura che il trattamento non indebolirà Gregor, Cersei dice a Qyburn di procedere.',
        en: '[[gregor-clegane|Gregor Clegane]] lies badly wounded after his fight with [[oberyn-martell|Oberyn Martell]]. Qyburn and Grand Maester [[pycelle|Pycelle]] agree that Oberyn’s spear was coated in manticore venom. Pycelle tells [[cersei-lannister|Cersei]] that Gregor probably cannot be saved, but Qyburn says that he may be able to save Gregor by less orthodox means. Pycelle reminds the queen that Qyburn is no maester and was expelled from the Citadel for unnatural experiments. Cersei dismisses Pycelle and orders Qyburn to do what is necessary. Qyburn warns the queen that the process may change Gregor; once she is sure that it will not weaken him, Cersei tells Qyburn to go ahead.',
      },
    ),
    // King’s Landing, the fifth stage (#1866).
    onScreen(
      [42, 243],
      { it: 'Maestro dei sussurri', en: 'Master of whisperers' },
      {
        it: 'Dei cacciatori di taglie portano a [[cersei-lannister|Cersei]] la testa dell’ennesimo nano che non è Tyrion. Cersei vuole che sia buttata via, ma Qyburn chiede con garbo di tenerla, perché potrebbe servirgli per i suoi esperimenti. Al concilio ristretto Cersei annuncia che il re ha nominato Qyburn maestro dei sussurri. Il Gran Maestro [[pycelle|Pycelle]] è indignato: l’ordine dei maestri ha cacciato Qyburn per i suoi esperimenti sugli esseri umani.',
        en: 'Bounty hunters bring [[cersei-lannister|Cersei]] the head of another dwarf who is not Tyrion. Cersei wants it disposed of, but Qyburn politely asks to keep it, as it might be of use in his experiments. At the small council Cersei announces that the king has named Qyburn master of whisperers. Grand Maester [[pycelle|Pycelle]] is outraged: the order of maesters threw Qyburn out for experimenting on people.',
      },
    ),
    onScreen(
      [43, 233],
      { it: 'Sotto il lenzuolo', en: 'Under the sheet' },
      {
        it: 'Qyburn ora serve [[cersei-lannister|Cersei]] come maestro dei sussurri. Tornata alla Fortezza Rossa dopo aver incontrato il capo dei passeri, Cersei fa scrivere a Qyburn un messaggio per [[petyr-baelish|Petyr Baelish]]. Mentre Qyburn scrive, il corpo di [[gregor-clegane|Gregor Clegane]], steso sotto un lenzuolo alle sue spalle, comincia a tremare. Qyburn lo zittisce con calma e continua a scrivere.',
        en: 'Qyburn now serves [[cersei-lannister|Cersei]] as master of whisperers. Back in the Red Keep after meeting the leader of the sparrows, Cersei has Qyburn write a message to [[petyr-baelish|Petyr Baelish]]. As Qyburn writes, the body of [[gregor-clegane|Gregor Clegane]], lying under a sheet behind him, begins to shake. Qyburn hushes it calmly and goes on writing.',
      },
    ),
    onScreen(
      [48, 326, 'water-from-the-floor'],
      { it: 'Visita in cella', en: 'A visit to the cell' },
      {
        it: 'Qyburn va a trovare [[cersei-lannister|Cersei]] nella cella di lei nel Grande Tempio di Baelor. Le dice che presto comincerà il processo, per fornicazione, tradimento, incesto e l’omicidio di re [[robert-baratheon|Robert]], e Cersei chiama ogni accusa una menzogna. Qyburn le dice che il Gran Maestro [[pycelle|Pycelle]] ha convocato lo zio di lei, [[kevan-lannister|Kevan]], come Primo Cavaliere, e che [[tommen-baratheon|Tommen]] non vede nessuno e non mangia. Prima di andarsene, Qyburn assicura a Cersei che il lavoro sul loro progetto segreto continua.',
        en: 'Qyburn visits [[cersei-lannister|Cersei]] in her cell in the Great Sept. He tells her that her trial will begin soon, for fornication, treason, incest and the murder of King [[robert-baratheon|Robert]], and Cersei calls every charge a lie. Qyburn tells Cersei that Grand Maester [[pycelle|Pycelle]] has summoned her uncle [[kevan-lannister|Kevan]] to serve as Hand, and that [[tommen-baratheon|Tommen]] will see no one and will not eat. Before leaving, Qyburn assures Cersei that the work on their secret project goes on.',
      },
    ),
    onScreen(
      [50, 337, 'the-walk-of-atonement'],
      { it: 'Un mantello ai cancelli', en: 'A cloak at the gates' },
      {
        it: '[[cersei-lannister|Cersei]] arriva alla Fortezza Rossa alla fine della sua camminata nuda per la città, con i piedi che sanguinano. Qyburn la aspetta ai cancelli con [[kevan-lannister|Kevan]] e [[pycelle|Pycelle]], e copre Cersei con un mantello. Si sentono passi pesanti. Qyburn presenta il nuovo cavaliere della Guardia reale, un gigante in armatura d’oro, che ha fatto voto di silenzio finché tutti i loro nemici non saranno sconfitti. Qyburn si offre di curare i piedi di Cersei, e l’enorme cavaliere la solleva e la porta dentro.',
        en: '[[cersei-lannister|Cersei]] reaches the Red Keep at the end of her naked walk through the city, her feet bleeding. Qyburn is waiting at the gates with [[kevan-lannister|Kevan]] and [[pycelle|Pycelle]], and covers Cersei with a cloak. Heavy footsteps approach. Qyburn presents the newest knight of the Kingsguard, a giant in golden armour, who has sworn a vow of silence until all their enemies are defeated. Qyburn offers to tend Cersei’s feet, and the huge knight lifts her and carries her inside.',
      },
    ),
    inBooks(
      [41, 233],
      { it: 'La moneta dei re giardinieri', en: 'The Gardener coin' },
      {
        it: 'Qyburn porta a [[cersei-lannister|Cersei]] una moneta d’oro dei tempi dei re giardinieri dell’Altopiano, trovata nella cella dove dormiva il sottocarceriere, e Cersei torna a sospettare dei Tyrell. Poi Qyburn chiede di poter lavorare sul morente [[gregor-clegane|Gregor Clegane]], nelle celle nere: dice di sapere sulla morte più di qualunque arcimaestro della Cittadella. Cersei acconsente, ma gli dice di portarle la testa di Gregor quando Gregor sarà morto, perché il padre di Cersei l’ha promessa a Dorne.',
        en: 'Qyburn brings [[cersei-lannister|Cersei]] a gold coin from the days of the Gardener Kings of the Reach, found in the undergaoler’s sleeping cell, and Cersei again suspects the Tyrells. Then Qyburn asks leave to work on the dying [[gregor-clegane|Gregor Clegane]] in the black cells: he claims to know more of death than any archmaester of the Citadel. Cersei agrees, but tells him to bring her Gregor’s head when Gregor dies, for her father promised it to Dorne.',
      },
    ),
    inBooks(
      [42, 243],
      { it: 'Uno scrigno d’ebano', en: 'An ebony box' },
      {
        it: 'Qyburn accompagna [[cersei-lannister|Cersei]] al concilio ristretto, dove prende il posto di Varys come maestro dei sussurri, elevato al rango di lord. Ha preparato un teschio in uno scrigno d’ebano per il principe di Dorne, senza dire di chi sia. [[pycelle|Pycelle]] è quasi fuori di sé per l’ascesa di Qyburn. Quando il concilio parla dei Guardiani della notte, Qyburn propone di mandare cento uomini alla Barriera, e Cersei coglie il senso della proposta: saranno assassini inviati a eliminare [[jon-snow|Jon Snow]].',
        en: 'Qyburn walks with [[cersei-lannister|Cersei]] to the small council, where he takes Varys’s place as master of whisperers, raised to a lordship. He has prepared a skull in an ebony box for the prince of Dorne, without saying whose skull it is. [[pycelle|Pycelle]] is nearly apoplectic at Qyburn’s rise. When the council speaks of the Night’s Watch, Qyburn suggests sending a hundred men to the Wall, and Cersei seizes on his meaning: they will be killers sent to remove [[jon-snow|Jon Snow]].',
      },
    ),
    inBooks(
      [43, 250],
      { it: 'I burattinai', en: 'The puppeteers' },
      {
        it: 'Qyburn porta a [[cersei-lannister|Cersei]] notizie da Dorne, e la voce di uno spettacolo di burattini sedizioso. Cersei ordina di mettere a morte i quattro burattinai, ma Qyburn chiede le donne per i suoi esperimenti. Cersei gli ha già dato la sua ancella Senelle, e Qyburn dice che Senelle non è durata. Cersei ricorda le urla di Senelle nel buio delle celle nere, e concede le donne a Qyburn.',
        en: 'Qyburn brings [[cersei-lannister|Cersei]] news from Dorne, and word of a treasonous puppet show. Cersei orders the four puppeteers put to death, but Qyburn asks for the women for his experiments. Cersei has already given him her maid Senelle, and Qyburn says that Senelle did not last. Cersei remembers Senelle screaming in the dark of the black cells, and grants Qyburn the women.',
      },
    ),
    inBooks(
      [44, 258],
      { it: 'Un campione pronto', en: 'A champion ready' },
      {
        it: 'Qyburn dice a [[cersei-lannister|Cersei]] di avere un campione pronto a prendere il posto di [[loras-tyrell|Loras]], se Loras dovesse cadere a Roccia del Drago. Cersei ne dubita: i fabbri che ha assoldato dicono che nessun uomo potrebbe reggere il peso dell’armatura chiesta da Qyburn. Quella notte [[falyse-stokeworth|Falyse Stokeworth]] arriva malconcia, e Cersei, temendo ciò che Falyse potrebbe dire, chiama Qyburn perché la porti nelle celle nere.',
        en: 'Qyburn tells [[cersei-lannister|Cersei]] that he has a champion ready to take [[loras-tyrell|Loras]]’s place, should Loras fall at Dragonstone. Cersei doubts it: the smiths she hired say that no man could bear the weight of the armour Qyburn has asked for. That night [[falyse-stokeworth|Falyse Stokeworth]] arrives battered, and Cersei, fearing what Falyse may say, summons Qyburn to take Falyse down to the black cells.',
      },
    ),
    inBooks(
      [44, 262],
      { it: 'Maegi', en: 'Maegi' },
      {
        it: 'Svegliata da un incubo sulla strega che le predisse il futuro, [[cersei-lannister|Cersei]] manda a chiamare Qyburn. Prima gli chiede se [[falyse-stokeworth|lady Falyse]] possa ancora servire contro [[bronn|Bronn]], e Qyburn le dice che ormai è troppo tardi. Poi Cersei gli chiede se sia possibile vedere il futuro. Qyburn le spiega che il nome della strega, Maggy, era probabilmente una storpiatura di maegi, e che la magia del sangue è molto potente. Le suggerisce che forse Cersei sa già come impedire che la profezia si avveri, e lei si aggrappa a quell’idea.',
        en: 'Woken by a nightmare of the witch who foretold her future, [[cersei-lannister|Cersei]] sends for Qyburn. First she asks whether [[falyse-stokeworth|Lady Falyse]] could still be used against [[bronn|Bronn]], and Qyburn tells her it is too late for that. Then Cersei asks whether the future can be seen. Qyburn tells her that the witch’s name, Maggy, was likely a mangled maegi, and that blood magic is very powerful. He suggests that Cersei may already know how to forestall the prophecy, and she seizes on the idea.',
      },
    ),
    inBooks(
      [46, 265],
      { it: 'La canzone che vogliono', en: 'The song they want' },
      {
        it: '[[cersei-lannister|Cersei]] accusa il [[blue-bard|Bardo Blu]], il cantore preferito di [[margaery-tyrell|Margaery]], di essere stato l’amante di Margaery, e il cantore nega. Continua a negare nelle celle nere, interrogato da Qyburn. Qyburn lo tortura finché non cede e non dice ciò che Qyburn e Cersei vogliono sentire, facendo anche i nomi di altri amanti di Margaery. Allora Cersei promette al cantore che, dopo aver confessato davanti alla corte, potrà prendere il nero.',
        en: '[[cersei-lannister|Cersei]] accuses the [[blue-bard|Blue Bard]], [[margaery-tyrell|Margaery]]’s favourite singer, of lying with Margaery, and the singer denies it. He goes on denying it in the black cells, under Qyburn’s questioning. Qyburn tortures him until he gives in and says what Qyburn and Cersei want him to say, naming others who have known Margaery too. Cersei then promises the singer that once he has confessed before the court, he may take the black.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Fuori dal concilio', en: 'Off the council' },
      {
        it: 'Dopo due giorni in cui a [[cersei-lannister|Cersei]] è stato impedito di dormire, Qyburn va da lei in cella. Non può riportarla a casa: sarà processata per omicidio, tradimento e fornicazione, dallo stesso tribunale di [[margaery-tyrell|Margaery]]. Qyburn ha consegnato il [[blue-bard|Bardo Blu]] alla Fede, e sotto la loro tortura il cantore canta ancora la canzone che gli hanno insegnato Qyburn e Cersei. Dalla caduta di Cersei, Qyburn è stato escluso dal concilio ristretto, ma dirige ancora gli informatori. Qyburn dice che il proprio campione è pronto, e su ordine di Cersei scrive a [[jaime-lannister|Jaime]], supplicandolo di venire a salvarla.',
        en: 'After two days in which [[cersei-lannister|Cersei]] has been kept from sleep in her cell, Qyburn comes to her. He cannot take her home: she will be tried for murder, treason and fornication, by the same court as [[margaery-tyrell|Margaery]]. Qyburn has handed the [[blue-bard|Blue Bard]] to the Faith, and under their torture the singer still sings the song Qyburn and Cersei taught him. Since her fall, Qyburn has been put off the small council, though he still runs the whisperers. Qyburn says his champion is ready, and at Cersei’s bidding he writes to [[jaime-lannister|Jaime]], begging Jaime to come and save her.',
      },
    ),
    // The sixth stage, King’s Landing (#1972).
    onScreen(
      [53, 344],
      { it: 'Gli uccelletti di Varys', en: 'Varys’s birds' },
      {
        it: 'Qyburn si conquista i bambini che un tempo spiavano per [[varys|Varys]] con prugne candite di Dorne. [[cersei-lannister|Cersei]], [[jaime-lannister|Jaime]] e ser [[gregor-clegane|Gregor]] lo raggiungono, e Cersei ordina a Qyburn di far raccogliere ai suoi uccelletti notizie da Dorne, da Alto Giardino e dal Nord, e da ovunque si complotti contro di loro. Al concilio ristretto il Gran Maestro [[pycelle|Pycelle]] si lamenta di Qyburn e dei suoi esperimenti.',
        en: 'Qyburn wins over the children who once spied for [[varys|Varys]] with candied plums from Dorne. [[cersei-lannister|Cersei]], [[jaime-lannister|Jaime]] and Ser [[gregor-clegane|Gregor]] join him, and Cersei tells Qyburn to have his little birds gather word from Dorne, Highgarden and the North, and from anywhere else people are plotting against them. At the small council, Grand Maester [[pycelle|Pycelle]] complains about Qyburn and his experiments.',
      },
    ),
    onScreen(
      [58, 344, 'seven-septons'],
      { it: 'Più di una voce', en: 'More than a rumour' },
      {
        it: 'Qyburn avverte [[cersei-lannister|Cersei]] che il Credo Militante è stato fatto entrare nella Fortezza Rossa e chiede di vederla. Più tardi segue Cersei e ser [[gregor-clegane|Gregor]] nella sala del trono, dove re [[tommen-baratheon|Tommen]] vieta il processo per combattimento, rovinando il piano di Cersei di far combattere Gregor per lei. Mentre Tommen esce, Qyburn dice a Cersei, sconvolta, che gli uccelletti di Qyburn hanno indagato su una vecchia voce di cui lei gli aveva parlato, e che è molto più di una voce.',
        en: 'Qyburn tells [[cersei-lannister|Cersei]] that the Faith Militant have been let into the Red Keep and demand to see her. Later he follows Cersei and Ser [[gregor-clegane|Gregor]] into the throne room, where King [[tommen-baratheon|Tommen]] forbids trial by combat, ruining Cersei’s plan to have Gregor fight for her. As Tommen leaves, Qyburn tells the shaken Cersei that Qyburn’s little birds have looked into an old rumour she told him about, and that it is much more than a rumour.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Primo Cavaliere della regina', en: 'Hand of the Queen' },
      {
        it: 'Il giorno dei processi, Qyburn attende in una stanza il Gran Maestro [[pycelle|Pycelle]], condotto lì da uno degli uccelletti di Qyburn. Qyburn si scusa per il disturbo, e i bambini pugnalano Pycelle a morte. Sotto il Grande Tempio, gli uccelletti di Qyburn hanno lasciato candele che si consumano verso l’altofuoco. Dopo la distruzione del Grande Tempio e la morte di re [[tommen-baratheon|Tommen]], [[cersei-lannister|Cersei]] ordina a Qyburn di far bruciare il corpo del re e seppellirne le ceneri dove sorgeva il tempio. Nella sala del trono Qyburn, ora suo Primo Cavaliere, proclama Cersei regina dei Sette Regni e le pone la corona sul capo.',
        en: 'On the day of the trials, Qyburn waits in a room for Grand Maester [[pycelle|Pycelle]], led there by one of Qyburn’s little birds. Qyburn apologises for the inconvenience, and the children stab Pycelle to death. Beneath the Great Sept, Qyburn’s little birds have left candles burning down toward the wildfire. After the Great Sept is destroyed and King [[tommen-baratheon|Tommen]] is dead, [[cersei-lannister|Cersei]] orders Qyburn to have the king’s body burned and the ashes buried where the sept stood. In the throne room Qyburn, now her Hand, proclaims Cersei Queen of the Seven Kingdoms and sets the crown on her head.',
      },
    ),
    onScreen(
      [62, 344, 'lords-of-the-reach'],
      { it: 'Una soluzione', en: 'A solution' },
      {
        it: 'Quando lord [[randyll-tarly|Randyll Tarly]] fa notare alla corte di [[cersei-lannister|Cersei]] che [[daenerys-targaryen|Daenerys]] ha tre draghi, Qyburn risponde che sta lavorando a una soluzione. Porta Cersei sotto la Fortezza Rossa, tra i teschi dei draghi dei Targaryen. Le spie di Qyburn riferiscono che a Meereen uno dei draghi di Daenerys è stato ferito da una lancia: i draghi non sono invincibili. Qyburn mostra a Cersei uno scorpione, un’arma che scaglia dardi da lontano, e glielo fa provare: il dardo trapassa il teschio di Balerion, il drago di Aegon il Conquistatore. Cersei ne è soddisfatta.',
        en: 'When Lord [[randyll-tarly|Randyll Tarly]] points out to [[cersei-lannister|Cersei]]’s court that [[daenerys-targaryen|Daenerys]] has three dragons, Qyburn answers that he is looking for a way to deal with them. He takes Cersei beneath the Red Keep, among the skulls of the Targaryen dragons. His spies report that one of Daenerys’s dragons was wounded by a spear in Meereen, so the beasts are not invincible. He shows Cersei a scorpion, a weapon that shoots bolts from afar, and when Cersei tries it, the bolt pierces the skull of Balerion, the dragon of Aegon the Conqueror. Cersei is pleased.',
      },
    ),
    onScreen(
      [63, 344, 'eurons-gift'],
      { it: 'Il nome del veleno', en: 'The poison’s name' },
      {
        it: 'Qyburn va con [[cersei-lannister|Cersei]] e ser [[gregor-clegane|Gregor]] nella cella dove sono incatenate [[ellaria-sand|Ellaria]] e [[tyene-sand|Tyene]]. Cersei bacia Tyene con il veleno che Ellaria ha usato su [[myrcella-baratheon|Myrcella]], e quando Cersei ne sbaglia il nome, Qyburn la corregge: è il lungo addio. Quanto tempo ci metta, spiega Qyburn a Cersei, dipende dalla costituzione della vittima: ore o giorni. Ma la morte della ragazza è certa. Cersei lascia in vita Ellaria perché guardi morire la figlia.',
        en: 'Qyburn goes with [[cersei-lannister|Cersei]] and Ser [[gregor-clegane|Gregor]] to the cell where [[ellaria-sand|Ellaria]] and [[tyene-sand|Tyene]] are chained. Cersei kisses Tyene with the poison that Ellaria used on [[myrcella-baratheon|Myrcella]], and when Cersei misnames it, Qyburn gives its name: the long farewell. How long it takes, he tells Cersei, depends on the victim’s constitution: hours or days. But the girl’s death is certain. Cersei leaves Ellaria alive to watch her daughter die.',
      },
    ),
    onScreen(
      [65, 344, 'fight-to-the-end'],
      { it: 'Una notizia per la regina', en: 'News for the queen' },
      {
        it: 'Dopo che [[jaime-lannister|Jaime]] è tornato sconfitto e ha incontrato [[tyrion-lannister|Tyrion]] in segreto sotto la Fortezza Rossa, Qyburn va da [[cersei-lannister|Cersei]] nelle stanze della regina e le rivela che è incinta. Quando entra Jaime, Cersei congeda Qyburn. Rimasta sola con Jaime, Cersei gli rivela che è lui il padre.',
        en: 'After [[jaime-lannister|Jaime]] comes back defeated and meets [[tyrion-lannister|Tyrion]] in secret beneath the Red Keep, Qyburn visits [[cersei-lannister|Cersei]] in her chambers and tells her that she is pregnant. When Jaime walks in, Cersei sends Qyburn away. Alone with Jaime, Cersei tells him that the child is his.',
      },
    ),
    onScreen(
      [67, 344],
      { it: 'Il non morto', en: 'The wight' },
      {
        it: 'Qyburn annuncia a [[cersei-lannister|Cersei]] che la delegazione di [[daenerys-targaryen|Daenerys]] è arrivata ad Approdo del Re, ma di Daenerys non c’è traccia. Va con Cersei, [[jaime-lannister|Jaime]] ed [[euron-greyjoy|Euron]] all’incontro alla Fossa del Drago. Lì [[sandor-clegane|Sandor]] libera un non morto dalla cassa, lo taglia in due e gli mozza una mano. I Lannister arretrano, ma Qyburn, affascinato, si avvicina a esaminare la mano mozzata, prima che [[jon-snow|Jon Snow]] mostri come il fuoco e il vetro di drago distruggano i morti.',
        en: 'Qyburn tells [[cersei-lannister|Cersei]] that [[daenerys-targaryen|Daenerys]]’s party has arrived in King’s Landing, though with no sign of Daenerys herself. He goes with Cersei, [[jaime-lannister|Jaime]] and [[euron-greyjoy|Euron]] to the meeting at the Dragonpit. There [[sandor-clegane|Sandor]] lets a wight loose from its crate, cuts it in half and slices off one of its hands. The Lannisters recoil, but Qyburn, fascinated, steps up to examine the severed hand, before [[jon-snow|Jon Snow]] shows how fire and dragonglass destroy the dead.',
      },
    ),
    inBooks(
      [50, 337, 'at-the-castle-gates'],
      { it: 'Ser Robert', en: 'Ser Robert' },
      {
        it: '[[cersei-lannister|Cersei]] conclude la camminata dell’espiazione, nuda per la città, crollando nel cortile della Fortezza Rossa. Lo zio, [[kevan-lannister|Kevan]], ordina di coprirla, e un cavaliere gigantesco con l’armatura e il mantello bianco della Guardia reale la solleva. Qyburn lo presenta come ser [[robert-strong|Robert Strong]], il campione della regina e di suo figlio, e Cersei ne è molto compiaciuta.',
        en: '[[cersei-lannister|Cersei]] ends her walk of atonement, naked through the city, by collapsing in the yard of the Red Keep. Her uncle, [[kevan-lannister|Kevan]], orders her covered, and a giant knight in the armour and white cloak of the Kingsguard picks her up. Qyburn presents him as Ser [[robert-strong|Robert Strong]], the champion of the queen and of her son, and Cersei is greatly pleased.',
      },
    ),
    // King's Landing (#2773).
    onScreen(
      [68, 344, 'a-wagon-of-gold'],
      { it: 'La balestra di Joffrey', en: 'Joffrey’s crossbow' },
      {
        it: 'Sulle mura di Approdo del Re Qyburn riferisce a [[cersei-lannister|Cersei]] che l’esercito dei morti ha superato la Barriera, e assiste all’udienza con [[euron-greyjoy|Euron]] e il capitano della Compagnia Dorata. Su ordine di Cersei, Qyburn trova poi [[bronn|Bronn]] a letto con tre donne. Gli offre il castello, il titolo di lord e la sposa nobile che un tempo gli erano stati promessi, con un carro d’oro che attende Bronn fuori come anticipo. Quando Bronn immagina che il bersaglio sia [[daenerys-targaryen|Daenerys]], Qyburn lo corregge: Cersei vuole morti i propri fratelli, [[tyrion-lannister|Tyrion]] e [[jaime-lannister|Jaime]], se sopravvivranno alla guerra nel Nord. Qyburn consegna a Bronn la balestra che era di [[joffrey-baratheon|Joffrey]], quella con cui Tyrion uccise [[tywin-lannister|Tywin]].',
        en: 'On the walls of King’s Landing Qyburn tells [[cersei-lannister|Cersei]] that the army of the dead is through the Wall, and he attends her audience with [[euron-greyjoy|Euron]] and the Golden Company’s captain. Sent by Cersei, Qyburn then finds [[bronn|Bronn]] in bed with three women. He offers Bronn the castle, the lordship and the noble bride once promised him, with a wagon of gold waiting outside as an advance. When Bronn guesses that the target is [[daenerys-targaryen|Daenerys]], Qyburn corrects him: Cersei wants her brothers, [[tyrion-lannister|Tyrion]] and [[jaime-lannister|Jaime]], dead, should they survive the war in the North. Qyburn hands Bronn the crossbow that was [[joffrey-baratheon|Joffrey]]’s, the one Tyrion killed [[tywin-lannister|Tywin]] with.',
      },
    ),
    onScreen(
      [71, 344, 'over-the-city-gate'],
      { it: 'Condizioni alle porte', en: 'Terms at the gate' },
      {
        it: 'Qyburn riferisce a [[cersei-lannister|Cersei]] che migliaia di popolani hanno accettato l’offerta di rifugiarsi nella Fortezza Rossa: Cersei li vuole come scudo contro un attacco di [[daenerys-targaryen|Daenerys]]. Quando Cersei dice a [[euron-greyjoy|Euron]] che aspetta un figlio da lui, Euron si volta verso Qyburn, che annuisce. Da Primo Cavaliere della regina, Qyburn esce da solo dalle porte della città per trattare con [[tyrion-lannister|Tyrion]]. Tyrion chiede la resa incondizionata di Cersei; Qyburn risponde che Cersei chiede lo stesso a Daenerys, i cui eserciti sono sfiniti, mentre la città ha la Compagnia Dorata e gli scorpioni sulle torri. Tyrion oltrepassa Qyburn per supplicare Cersei, e la trattativa si chiude con l’esecuzione di [[missandei|Missandei]] sulle mura.',
        en: 'Qyburn tells [[cersei-lannister|Cersei]] that thousands of smallfolk have taken up her offer of shelter in the Red Keep; she means them as a shield against an attack by [[daenerys-targaryen|Daenerys]]. When Cersei tells [[euron-greyjoy|Euron]] that she is carrying his child, Euron turns to Qyburn, and Qyburn nods. As Hand of the Queen, Qyburn goes out of the city gates alone to parley with [[tyrion-lannister|Tyrion]]. Tyrion asks for Cersei’s unconditional surrender; Qyburn replies that Cersei asks the same of Daenerys, whose armies are worn out, while the city holds the Golden Company and scorpions on its towers. Tyrion steps past Qyburn to plead with Cersei, and the parley ends with [[missandei|Missandei]]’s execution on the walls.',
      },
    ),
    onScreen(
      [72, 344],
      {
        it: 'Un ordine che la Montagna ignora',
        en: 'An order the Mountain ignores',
      },
      {
        it: 'Mentre [[drogon|Drogon]] brucia Approdo del Re e fa crollare parti della Fortezza Rossa, Qyburn convince [[cersei-lannister|Cersei]] a lasciare le sue stanze per mettersi al sicuro più in basso. Scende con lei e con le guardie, e ser [[gregor-clegane|Gregor]] li ripara dalle pietre che cadono. Sulle scale incontrano [[sandor-clegane|Sandor]], che abbatte le guardie e sfida il fratello. Cersei ordina a Gregor di restare con lei, ma Gregor vuole combattere, e Qyburn ripete l’ordine. Gregor afferra Qyburn, lo sbatte contro il muro e lo scaglia sulle macerie, uccidendolo. Cersei fugge oltre il corpo di Qyburn.',
        en: 'As [[drogon|Drogon]] burns King’s Landing and brings down parts of the Red Keep, Qyburn convinces [[cersei-lannister|Cersei]] that she must leave her chambers for safety below. He goes with her and her guards, and Ser [[gregor-clegane|Gregor]] shields them from falling stone. On the stairs they meet [[sandor-clegane|Sandor]], who cuts down the guards and calls on his brother to fight. Cersei orders Gregor to stay with her, but Gregor wants the fight, and Qyburn repeats the order. Gregor seizes Qyburn, smashes him against the wall and hurls him onto the rubble, killing him. Cersei flees past Qyburn’s body.',
      },
    ),
  ],
  'steelshanks-walton': [
    inBooks(
      [27, 181],
      { it: 'Un soldato di ferrea lealtà', en: 'A soldier of iron loyalty' },
      {
        it: 'Walton Gambe d’Acciaio è uno degli uomini di [[roose-bolton|Roose Bolton]] a Harrenhal, alto e cupo, e deve il nome agli schinieri d’acciaio che porta sulle lunghe gambe. Era con le forze di Roose quando hanno preso il castello. Quando [[jaime-lannister|Jaime Lannister]] e [[brienne-of-tarth|Brienne]] vengono condotti da Roose, Roose accetta di rimandare Jaime da lord Tywin. A Harrenhal Roose parla di lui a Jaime come di Gambe d’Acciaio, un soldato di ferrea lealtà.',
        en: 'Steelshanks Walton is one of [[roose-bolton|Roose Bolton]]’s men at Harrenhal, a tall, dour man who takes his name from the steel greaves over his long legs. He was with Roose’s force when it took the castle. When [[jaime-lannister|Jaime Lannister]] and [[brienne-of-tarth|Brienne]] are brought before Roose, Roose agrees to send Jaime on to Lord Tywin. At Harrenhal Roose names Steelshanks to Jaime: a soldier of iron loyalty.',
      },
    ),
    inBooks(
      [27, 188],
      { it: 'Ritorno a Harrenhal', en: 'Back to Harrenhal' },
      {
        it: 'Walton guida i duecento uomini di Forte Terrore che scortano [[jaime-lannister|Jaime Lannister]] da Harrenhal ad Approdo del Re, insieme a [[qyburn|Qyburn]]. Prende una strada lungo la riva orientale dell’Occhio degli Dei e vorrebbe fermarsi in un villaggio bruciato, ma Jaime insiste per proseguire. Dopo un sogno febbrile, Jaime vuole tornare indietro. Walton rifiuta, finché Jaime non minaccia di dire a lord Tywin che a tagliargli la mano è stato Walton, non Zollo. A Harrenhal Jaime salta nella fossa dell’orso per salvare [[brienne-of-tarth|Brienne]], e gli uomini di Walton crivellano l’orso di quadrelli. In inferiorità di due a uno, i Bravi Camerati non possono fermarli.',
        en: 'Steelshanks leads the two hundred Dreadfort men who escort [[jaime-lannister|Jaime Lannister]] from Harrenhal to King’s Landing, with [[qyburn|Qyburn]] riding along. He takes a lake road on the eastern shore of the Gods Eye and wants to rest in a burned village, but Jaime insists they go on. After a fever dream, Jaime wants to turn back. Steelshanks refuses until Jaime threatens to tell Lord Tywin that it was Walton, not Zollo, who cut off his hand. At Harrenhal Jaime jumps into the bear pit to save [[brienne-of-tarth|Brienne]], and Walton’s men fill the bear with quarrels. Outnumbered two to one, the Brave Companions cannot stop them.',
      },
    ),
    // Brienne, Pod and Jaime’s road (#1775): Jaime VII (206) and Jaime IX
    // (216), ordered at the episodes of Jaime’s book stories there.
    inBooks(
      [31, 206],
      { it: 'L’oro promesso', en: 'The promised gold' },
      {
        it: 'Walton Gambe d’Acciaio e i suoi uomini di Forte Terrore portano a termine il viaggio da Harrenhal e conducono [[jaime-lannister|Jaime Lannister]] e [[brienne-of-tarth|Brienne]] ad Approdo del Re, con [[qyburn|Qyburn]] al seguito. Lì Walton e i suoi uomini ricevono l’oro che Jaime aveva promesso loro per tornare indietro a Harrenhal, e [[balon-swann|ser Balon Swann]] trova un alloggio per gli uomini dei Bolton.',
        en: 'Steelshanks Walton and his Dreadfort men finish the journey from Harrenhal and bring [[jaime-lannister|Jaime Lannister]] and [[brienne-of-tarth|Brienne]] to King’s Landing, with [[qyburn|Qyburn]] riding along. There Walton and his men are paid the gold that Jaime promised them for turning back to Harrenhal, and [[balon-swann|Ser Balon Swann]] finds quarters for the Bolton men.',
      },
    ),
    inBooks(
      [35, 216],
      { it: 'Una ragazza per il Nord', en: 'A girl for the north' },
      {
        it: 'Walton Gambe d’Acciaio e i suoi uomini si preparano a lasciare Approdo del Re per il Nord con una ragazza che dice di essere [[arya-stark|Arya Stark]]. La ragazza sarà presentata a [[roose-bolton|Roose Bolton]], che il re ha appena nominato Protettore del Nord, e al figlio di Roose, Ramsay, a Forte Terrore. [[jaime-lannister|Jaime]] li guarda partire, ed è quasi certo che la ragazza non sia la vera Arya.',
        en: 'Steelshanks Walton and his men make ready to leave King’s Landing for the north with a girl who claims to be [[arya-stark|Arya Stark]]. She is to be presented to [[roose-bolton|Roose Bolton]], whom the king has just named Warden of the North, and to Roose’s son Ramsay at the Dreadfort. [[jaime-lannister|Jaime]] watches them go, and is fairly sure the girl is not the real Arya.',
      },
    ),
  ],
  // Dragonstone (#1665).
  'axell-florent': [
    inBooks(
      [28, 180],
      { it: 'La torcia e la minaccia', en: 'The torch and the threat' },
      {
        it: 'Axell Florent, zio della regina e castellano di Roccia del Drago, ha arrestato [[davos-seaworth|Davos]], appena tornato, per aver tramato contro la vita di [[melisandre|Melisandre]], e poi ha gettato nella cella di Davos il proprio fratello [[alester-florent|Alester]]. Ora porta Davos dal re e si prende la torcia, lasciando Alester al buio. In privato dice a Davos di aver visto nelle fiamme la vittoria di [[stannis-baratheon|Stannis]]: se Davos non lo aiuterà a diventare Primo Cavaliere, Axell farà uccidere Davos. Davanti al re, Axell espone il suo piano per attaccare l’isola di un lord che si è piegato a Joffrey. Davos lo definisce una follia, e Stannis congeda Axell, che se ne va furioso.',
        en: 'Axell Florent, the queen’s uncle and castellan of Dragonstone, arrested [[davos-seaworth|Davos]], newly returned, for plotting to kill [[melisandre|Melisandre]], and later threw his own brother [[alester-florent|Alester]] into Davos’s cell. Now he takes Davos up to the king, and takes the torch with him, leaving Alester in the dark. In private he tells Davos that he has seen [[stannis-baratheon|Stannis]]’s victory in the flames: if Davos does not help make him Hand, Axell will see Davos killed. Before the king, Axell lays out his plan to attack the island of a lord who has bent the knee to Joffrey. Davos calls it a folly, and Stannis sends Axell out in a rage.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [57, 321],
      { it: 'Domande su Val', en: 'Asking for Val' },
      {
        it: 'Ser Axell Florent, zio della regina [[selyse-baratheon|Selyse]], è arrivato a Castello Nero con la regina. Chiede al Lord Comandante [[jon-snow|Jon Snow]] di vedere [[val|Val]], e Jon intuisce che Axell sa che lei se n’è andata. Al banchetto nuziale di [[alys-karstark|Alys Karstark]] e [[sigorn|Sigorn]], Axell insiste di nuovo perché Jon gli dica dove si trova Val, perché vuole sposarla. Jon trova l’idea ridicola.',
        en: 'Ser Axell Florent, Queen [[selyse-baratheon|Selyse]]’s uncle, has come to Castle Black with the queen. He asks Lord Commander [[jon-snow|Jon Snow]] to see [[val|Val]], and Jon guesses that Axell knows she is gone. At the wedding feast of [[alys-karstark|Alys Karstark]] and [[sigorn|Sigorn]], Axell presses Jon again to tell him where Val is, for Axell means to marry her. Jon scoffs at the idea.',
      },
    ),
    inBooks(
      [57, 341],
      {
        it: 'Una sposa da oltre la Barriera',
        en: 'A bride from beyond the Wall',
      },
      {
        it: 'La regina [[selyse-baratheon|Selyse]] veste [[gerrick-kingsblood|Gerrick Sanguereale]] con gli abiti del marito e sostiene che sia il Re dei bruti, della stirpe di Raymun Barbarossa. Ser Axell Florent, Primo Cavaliere della regina, presenta Gerrick alla corte come membro di Casa Barbarossa e Re dei bruti. La regina promette in sposa le tre figlie di Gerrick ad Axell e a due degli uomini della regina, ser Brus Buckler e ser Malegorn di Redpool.',
        en: 'Queen [[selyse-baratheon|Selyse]] dresses [[gerrick-kingsblood|Gerrick Kingsblood]] in her husband’s clothes and holds that he is King of the Wildlings, of the line of Raymun Redbeard. Ser Axell Florent, the queen’s Hand, presents Gerrick to the court as of House Redbeard, King of the Wildlings. The queen betroths Gerrick’s three daughters to Axell and to two of her queen’s men, Ser Brus Buckler and Ser Malegorn of Redpool.',
      },
    ),
  ],
  'alester-florent': [
    inBooks(
      [28, 180],
      { it: 'Una lettera a Tywin', en: 'A letter to Tywin' },
      {
        it: 'Quando [[davos-seaworth|Davos]] viene portato su dalle segrete, [[axell-florent|Axell Florent]] si prende la torcia e lascia il fratello Alester da solo al buio. Davanti a Davos, re [[stannis-baratheon|Stannis]] proclama che Alester morirà per tradimento. Alester era il Primo Cavaliere di Stannis dopo le Acque Nere. Gettato da Axell nella cella di Davos, gli aveva raccontato la sua colpa: una lettera a [[tywin-lannister|Tywin Lannister]] che offriva la pace. Stannis si sarebbe piegato a Joffrey tenendo Roccia del Drago e Capo Tempesta, i Florent avrebbero riavuto Brightwater e [[shireen-baratheon|Shireen]] avrebbe sposato [[tommen-baratheon|Tommen]]. Alester chiamava follia i discorsi di [[melisandre|Melisandre]] sul drago di pietra. Davos gli aveva risposto che Stannis preferirebbe morire da re piuttosto che piegare il ginocchio.',
        en: 'When [[davos-seaworth|Davos]] is brought up from the dungeon, [[axell-florent|Axell Florent]] takes the torch and leaves his brother Alester alone in the dark. Before Davos, King [[stannis-baratheon|Stannis]] proclaims that Alester will die for treason. Alester was Stannis’s Hand after the Blackwater. Thrown into Davos’s cell by Axell, he had told Davos of his crime: a letter to [[tywin-lannister|Tywin Lannister]] offering peace. Stannis would bend the knee to Joffrey and keep Dragonstone and Storm’s End, the Florents would get Brightwater back, and [[shireen-baratheon|Shireen]] would marry [[tommen-baratheon|Tommen]]. Alester called [[melisandre|Melisandre]]’s talk of a stone dragon madness. Davos had answered that Stannis would rather die a king than bend the knee.',
      },
    ),
  ],
  'edric-storm': [
    inBooks(
      [28, 180],
      { it: 'Tre sanguisughe', en: 'Three leeches' },
      {
        it: 'Edric Storm è un figlio bastardo del defunto re [[robert-baratheon|Robert]] e vive a Roccia del Drago. Al ritorno di [[davos-seaworth|Davos]] giocava a mostri e fanciulle nel giardino del castello con [[shireen-baratheon|Shireen]] e il giullare di lei. Il ragazzo, che somiglia a Robert e lo venera, aveva detto a Davos che suo zio [[stannis-baratheon|Stannis]] non avrebbe mai dovuto tagliare le dita a Davos. Ora [[melisandre|Melisandre]] vuole che Edric Storm sia dato al fuoco: nel sangue di un re c’è potere, e lei crede che la morte del ragazzo risveglierebbe il drago di pietra. Stannis non vuole sentirne parlare. Getta invece in un braciere tre sanguisughe gonfie del sangue del ragazzo, una alla volta, e per ognuna nomina un falso re: Joffrey, Balon Greyjoy e Robb Stark.',
        en: 'Edric Storm is a bastard son of the late King [[robert-baratheon|Robert]], and lives on Dragonstone. When [[davos-seaworth|Davos]] came back, he found him playing monsters and maidens in the castle garden with [[shireen-baratheon|Shireen]] and her fool. The boy, who has Robert’s looks and reveres him, told Davos that his uncle [[stannis-baratheon|Stannis]] should never have cut off Davos’s fingers. Now [[melisandre|Melisandre]] wants Edric Storm given to the fire: there is power in a king’s blood, and she believes his death would wake the stone dragon. Stannis will not hear of it. Instead he throws three leeches fat with the boy’s blood into a brazier, one at a time, naming a false king for each: Joffrey, Balon Greyjoy and Robb Stark.',
      },
    ),
  ],
  // Bran’s road and Theon (#1666).
  'myranda': [
    onScreen(
      [27, 284],
      { it: 'L’erede di Pyke', en: 'The heir to Pyke' },
      {
        it: 'Myranda e un’altra giovane donna entrano nella segreta dove [[theon-greyjoy|Theon]] è legato a una croce. Lo liberano, lo stendono su un letto e lo accarezzano. Hanno sentito dire, raccontano, che l’erede di Pyke è ben dotato, e vogliono vederlo di persona. Theon teme un altro inganno del suo aguzzino, ma quando Myranda, spogliata dalla compagna, gli sale sopra, cede. Poi suona un corno ed entra il giovane che lo tortura. Theon cerca di fuggire e viene gettato a terra. Due uomini lo tengono fermo mentre il giovane lo evira, e Myranda guarda divertita.',
        en: 'Myranda and another young woman come into the cellar where [[theon-greyjoy|Theon]] is chained to a cross. They free him, lay him on a bed and fondle him. They have heard, they say, that the heir to Pyke is well endowed, and they want to see for themselves. Theon fears another of his tormentor’s tricks, but when Myranda, stripped by her companion, straddles him, he gives in. Then a horn sounds and the young man who tortures him walks in. Theon tries to run and is knocked to the floor. Two men hold him down while the young man gelds him, and Myranda watches, amused.',
      },
    ),
    // Stage 4 (#1777), the show's: "The Lion and the Rose" (32) and "The Laws
    // of Gods and Men" (36). Reek I and II (284 and 292) only order them.
    onScreen(
      [32, 284],
      { it: 'La caccia', en: 'The hunt' },
      {
        it: 'Myranda dà la caccia a una ragazza nei boschi vicino a Forte Terrore, insieme a [[ramsay-snow|Ramsay Snow]], ai cani di Ramsay e a [[theon-greyjoy|Theon]], che ora serve Ramsay con il nome di Reek. La ragazza è un’altra delle amanti di Ramsay, e Myranda è gelosa. Myranda e Ramsay inseguono la ragazza con gli archi, e Myranda si gode il terrore della fuggitiva. Alla fine Myranda abbatte la ragazza con una freccia nella gamba, e Reek loda il tiro. Poi Ramsay aizza i cani contro la ragazza, e Myranda guarda i cani sbranare la ragazza.',
        en: 'Myranda hunts a girl through the woods near the Dreadfort with [[ramsay-snow|Ramsay Snow]], Ramsay’s dogs and [[theon-greyjoy|Theon]], who now serves Ramsay as Reek. The girl is another of Ramsay’s bedwarmers, and Myranda is jealous of her. Myranda and Ramsay chase the girl with bows, and Myranda enjoys the girl’s terror. At last Myranda brings the girl down with an arrow through the leg, and Reek praises the shot. Then Ramsay sets the dogs on the girl, and Myranda watches the dogs tear the girl apart.',
      },
    ),
    onScreen(
      [36, 292],
      { it: 'Una notte a Forte Terrore', en: 'A night at the Dreadfort' },
      {
        it: 'Myranda passa la notte a letto con [[ramsay-snow|Ramsay Snow]], e i gemiti di Myranda risuonano in tutto il castello. Intanto [[asha-greyjoy|Yara]] e un gruppo di uomini di ferro scalano le mura per liberare il fratello di Yara, [[theon-greyjoy|Theon]]. Trovano Theon nei canili, ma Theon, ormai Reek, il servo di Ramsay, rifiuta di andare con loro. Ramsay arriva con i soldati e scaccia gli uomini di ferro con i cani.',
        en: 'Myranda spends the night in bed with [[ramsay-snow|Ramsay Snow]], and Myranda’s moans echo through the Dreadfort. Meanwhile [[asha-greyjoy|Yara]] and a band of ironborn climb the castle walls to free Yara’s brother, [[theon-greyjoy|Theon]]. They find Theon in the kennels, but Theon, now Ramsay’s servant Reek, refuses to go with them. Ramsay arrives with his soldiers and drives the ironborn out with his dogs.',
      },
    ),
    // Winterfell, the fifth stage (#1870).
    onScreen(
      [45, 309],
      { it: 'I canili', en: 'The kennels' },
      {
        it: 'Myranda confessa a [[ramsay-snow|Ramsay]] di essere gelosa di [[sansa-stark|Sansa]], perché quando era un bastardo Ramsay aveva promesso di sposare lei. Quando Myranda dice che forse si sposerà anche lei, Ramsay le ricorda che è sua e che sta cominciando ad annoiarlo, e Myranda sa che cosa fa Ramsay a chi lo annoia. Giura di non annoiarlo mai più. Più tardi avvicina Sansa con finta gentilezza, le parla della morte della madre di Sansa e la porta nei canili, dove Sansa trova [[theon-greyjoy|Reek]] in una gabbia.',
        en: 'Myranda admits to [[ramsay-snow|Ramsay]] that she is jealous of [[sansa-stark|Sansa]], since he promised to marry Myranda when he was a bastard. When Myranda says that she may marry too, Ramsay tells her that she is his and that she is starting to bore him, and Myranda knows what Ramsay does to people who bore him. She swears never to bore him again. Later she approaches Sansa with false friendliness, speaks of the death of Sansa’s mother and leads her down to the kennels, where Sansa finds [[theon-greyjoy|Reek]] in a cage.',
      },
    ),
    onScreen(
      [46, 309],
      { it: 'Il bagno', en: 'The bath' },
      {
        it: 'Myranda si offre di aiutare [[sansa-stark|Sansa]] a fare il bagno, perché Sansa sia presentabile per [[ramsay-snow|Ramsay]] alle nozze. Mentre le lava la schiena, Myranda le parla di altre tre ragazze con cui Ramsay è stato, e di come se la sia presa con loro quando lo hanno annoiato. Sansa capisce dove vuole arrivare e le chiede da quanto tempo Myranda ami Ramsay. Poi Sansa le ricorda di essere una Stark di Grande Inverno, che non si lascia intimidire, e la manda via per finire il bagno da sola.',
        en: 'Myranda offers to help [[sansa-stark|Sansa]] bathe, so that Sansa will be presentable to [[ramsay-snow|Ramsay]] at the wedding. As she washes Sansa’s back, Myranda tells her of three other girls Ramsay has been with, and how he turned on them once they bored him. Sansa sees what Myranda is after and asks how long Myranda has loved Ramsay. Then Sansa says that she is a Stark of Winterfell, who will not be intimidated, and sends Myranda away to finish the bath alone.',
      },
    ),
    onScreen(
      [50, 323, 'over-the-walls'],
      { it: 'L’arco', en: 'The bow' },
      {
        it: 'Durante la battaglia contro [[stannis-baratheon|Stannis]], Myranda e [[theon-greyjoy|Reek]] fermano [[sansa-stark|Sansa]] sui bastioni di Grande Inverno mentre cerca di scappare. Myranda punta l’arco contro Sansa e le dice che a [[ramsay-snow|Ramsay]] Sansa serve soltanto per avere un erede, e che per quello non gli serve tutta intera. Mentre Myranda tende l’arco, Theon si libera del potere dei Bolton, le fa sbagliare il tiro e la getta giù dai bastioni. Myranda muore sul colpo nel cortile sottostante.',
        en: 'During the battle against [[stannis-baratheon|Stannis]], Myranda and [[theon-greyjoy|Reek]] stop [[sansa-stark|Sansa]] on the ramparts of Winterfell as she tries to slip away. Myranda aims her bow at Sansa and says that [[ramsay-snow|Ramsay]] needs Sansa only for an heir, and does not need all of her in one piece for that. As Myranda draws, Theon breaks free of the Boltons’ hold, spoils the shot and hurls Myranda over the ramparts. Myranda dies instantly in the courtyard below.',
      },
    ),
  ],
  // The Wall and beyond (#1664).
  'mance-rayder': [
    onScreen(
      [21, 151],
      { it: 'Nessuno si inginocchia', en: 'No one kneels' },
      {
        it: 'Nell’accampamento dei bruti Jon Snow si inginocchia davanti a un uomo grosso e barbuto e lo chiama “Vostra Grazia”: tutti scoppiano a ridere. Mance Rayder è un uomo qualunque seduto in un angolo. Si presenta e dice a [[jon-snow|Jon]] di alzarsi, perché tra il popolo libero nessuno si inginocchia. È contento che Jon abbia ucciso [[qhorin-halfhand|Qhorin il Monco]], che un tempo era suo confratello. Chiede a Jon perché voglia unirsi a loro. Jon racconta di aver visto [[craster|Craster]] lasciare un figlio neonato nel bosco a una creatura, e che il lord comandante lo sapeva. Jon dice di voler combattere per i vivi. Mance gli dice di procurarsi un mantello nuovo.',
        en: 'In the wildling camp, Jon Snow kneels to a big bearded man and calls him “Your Grace”, and everyone bursts out laughing. Mance Rayder is an unassuming man sitting in a corner. He introduces himself and tells [[jon-snow|Jon]] to stand, because among the free folk no one kneels. He is glad that Jon killed [[qhorin-halfhand|Qhorin Halfhand]], who was his brother once. He asks Jon why he wants to join them. Jon tells him he saw [[craster|Craster]] leave a newborn son in the woods for a creature, and that the Lord Commander knew. Jon says he wants to fight for the living. Mance tells him to get a new cloak.',
      },
    ),
    inBooks(
      [21, 151],
      { it: 'Il cantore nella tenda', en: 'The singer in the tent' },
      {
        it: 'La banda del [[lord-of-bones|Lord delle Ossa]] porta Jon Snow nella tenda del Re oltre la Barriera. [[jon-snow|Jon]] scambia il Magnar di Thenn per il re, ma il re è l’uomo dai capelli grigi che suona il liuto e canta. Mance Rayder presenta i suoi: [[styr|Styr]], [[dalla|Dalla]], che aspetta un figlio, [[val|Val]], sorella di Dalla, e [[jarl|Jarl]], amante di Val. Da solo con Jon, Mance racconta di averlo già visto due volte a Grande Inverno, l’ultima travestito da cantore alla festa di re [[robert-baratheon|Robert]]. Ha disertato quando i Guardiani della notte gli hanno sostituito il mantello che una vecchia dei bruti gli aveva rammendato con la seta rossa. Jon gli ricorda dove sedeva lui, il bastardo, a quella festa. Mance risponde che gli troveranno un mantello nuovo.',
        en: 'The [[lord-of-bones|Lord of Bones]]’s band brings Jon Snow to the tent of the King-Beyond-the-Wall. [[jon-snow|Jon]] takes the Magnar of Thenn for the king, but the king is the grey-haired man playing the lute and singing. Mance Rayder introduces his companions: [[styr|Styr]], the pregnant [[dalla|Dalla]], her sister [[val|Val]] and Val’s lover [[jarl|Jarl]]. Alone with Jon, Mance says he has seen him twice at Winterfell, the second time disguised as a singer at King [[robert-baratheon|Robert]]’s feast. He deserted after the Night’s Watch replaced the cloak an old wildling woman had mended for him with scarlet silk. Jon reminds him where he, the bastard, was seated at that feast. Mance answers that they will find him a new cloak.',
      },
    ),
    onScreen(
      [22, 151],
      { it: 'Novanta clan', en: 'Ninety clans' },
      {
        it: 'In marcia verso sud con il suo esercito, Mance spiega a [[jon-snow|Jon]] che i bruti sono novanta clan diversi, che parlano sette lingue e hanno molte rivalità tra loro. Li ha uniti dicendo loro la verità: se restano a nord della Barriera, moriranno tutti. Poi porta Jon da uno dei suoi esploratori, [[orell|Orell]], seduto con gli occhi rovesciati mentre un’aquila gli vola sopra. Orell è un warg, spiega Mance, uno che entra nella mente di un animale e vede quello che vede lui. Gli chiede cosa ha visto, e Orell risponde: il Pugno dei Primi Uomini, e molti corvi morti.',
        en: 'Marching south with his host, Mance explains to [[jon-snow|Jon]] that the wildlings are some ninety clans who speak seven languages and have many rivalries. He united them by telling them the truth: if they stay north of the Wall, they will all die. Then he takes Jon to one of his scouts, [[orell|Orell]], who sits with his eyes rolled back while an eagle circles above him. Orell is a warg, Mance explains, a man who can enter an animal’s mind and see what it sees. Mance asks him what he has seen, and Orell answers: the Fist of the First Men, and many dead crows.',
      },
    ),
    onScreen(
      [23, 159, 'always-the-artists'],
      { it: 'Sempre artisti', en: 'Always the artists' },
      {
        it: 'Al Pugno dei Primi Uomini Mance guarda i cavalli morti dei Guardiani della notte, disposti a spirale: gli Estranei, dice, sono sempre artisti. Dei trecento confratelli di cui parla [[jon-snow|Jon]] non resta nessun corpo. Mance ammette che il lord comandante può essere scappato, ma i morti del Pugno ora servono gli Estranei. Poi ordina a [[tormund|Tormund]] di prendere venti uomini, scalare la Barriera e attaccare Castello Nero alle spalle quando Mance accenderà il fuoco più grande che il Nord abbia mai visto. Con loro manda Jon, che conosce il castello. Se Jon si rivela falso, Tormund può buttarlo giù dalla Barriera.',
        en: 'At the Fist of the First Men, Mance looks at the dead horses of the Night’s Watch, laid out in a spiral: the White Walkers, he says, are always the artists. Of the three hundred brothers [[jon-snow|Jon]] speaks of, no body is left. Mance allows that the Lord Commander may have escaped, but the dead of the Fist now serve the White Walkers. Then he orders [[tormund|Tormund]] to take twenty men, climb the Wall and attack Castle Black from behind when Mance lights the biggest fire the North has ever seen. He sends Jon with them, since Jon knows the castle. If Jon proves false, Tormund can throw him off the Wall.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'Domande al Pugno', en: 'Questions at the Fist' },
      {
        it: 'Mance fa portare di nuovo [[jon-snow|Jon]] davanti a sé, questa volta al Pugno dei Primi Uomini, tra cavalli morti e sangue gelato ma senza un corpo umano. Gli chiede quanti uomini erano lì e chi li guidava. Jon teme che una bugia gli costi la vita e dice la verità: trecento, sotto [[jeor-mormont|Jeor Mormont]]. [[styr|Styr]] e il [[lord-of-bones|Lord delle Ossa]] non si fidano di Jon, ma [[ygritte|Ygritte]] lo salva dicendo che sono amanti. Mance manda Jon e Ygritte con Styr e [[jarl|Jarl]] a scalare la Barriera, perché Styr si serva di quello che Jon sa dei Guardiani. Mance guiderà il resto dell’esercito verso sud.',
        en: 'Mance has [[jon-snow|Jon]] brought before him again, this time at the Fist of the First Men, among dead horses and frozen blood but no human bodies. He asks how many men were there and who led them. Jon fears that a lie will cost him his life and tells the truth: three hundred, under [[jeor-mormont|Jeor Mormont]]. [[styr|Styr]] and the [[lord-of-bones|Lord of Bones]] do not trust him, but [[ygritte|Ygritte]] saves him by saying they are lovers. Mance sends Jon and Ygritte with Styr and [[jarl|Jarl]] to climb the Wall, so that Styr can use what Jon knows of the Watch. Mance will lead the rest of the host south.',
      },
    ),
    onScreen(
      [40, 217],
      { it: 'Patti per i Guardiani', en: 'Terms for the Watch' },
      {
        it: '[[jon-snow|Jon]] arriva all’accampamento di Mance di nuovo vestito di nero. Mance viene a sapere che [[ygritte|Ygritte]] è morta, e i due brindano a lei, poi a [[mag-the-mighty|Mag il Possente]], re dei giganti, e a [[grenn|Grenn]], che ha fermato Mag al cancello. Mance rivela che quattrocento dei suoi uomini sono pronti a scalare la Barriera e a prendere Castello Nero da sud. Offre di risparmiare i Guardiani se apriranno i cancelli: la sua gente fugge dagli Estranei. Capisce che Jon vuole ucciderlo. Poi [[stannis-baratheon|Stannis]] e [[davos-seaworth|Davos]] caricano nell’accampamento, e Mance si arrende, ma non si inginocchia.',
        en: '[[jon-snow|Jon]] comes to Mance’s camp wearing black again. Mance hears that [[ygritte|Ygritte]] is dead, and they drink to her, then to [[mag-the-mighty|Mag the Mighty]], king of the giants, and to [[grenn|Grenn]], who stopped Mag at the gate. Mance reveals that four hundred of his men are ready to climb the Wall and take Castle Black from the south. He offers to spare the Watch if it opens the gates: his people are fleeing the White Walkers. Mance sees that Jon means to kill him. Then [[stannis-baratheon|Stannis]] and [[davos-seaworth|Davos]] charge into the camp, and Mance surrenders, but will not kneel.',
      },
    ),
    inBooks(
      [40, 217],
      { it: 'Il Corno dell’Inverno', en: 'The Horn of Winter' },
      {
        it: '[[jon-snow|Jon]] viene a trattare con Mance per conto dei Guardiani, con l’ordine segreto di ucciderlo. Mance sa che i Guardiani hanno quasi finito le provviste. Mostra a Jon il Corno dell’Inverno e dice che non lo suonerà: senza la Barriera la sua gente, in fuga dagli Estranei, non troverebbe rifugio. Offre il Corno in cambio del passaggio a sud, e minaccia, in caso di rifiuto, di far suonare a [[tormund|Tormund]] il Corno dell’Inverno entro tre giorni. Dei cavalieri attaccano da est e da nord gridando il nome di [[stannis-baratheon|Stannis]], e Mance viene circondato e catturato. Nella tenda di Mance [[dalla|Dalla]] partorisce, con [[val|Val]] accanto.',
        en: '[[jon-snow|Jon]] comes from the Watch to treat with Mance, under secret orders to kill him. Mance knows the Watch is nearly out of supplies. He shows Jon the Horn of Winter and says he will not blow it: without the Wall his people, fleeing the Others, would find no refuge. He offers the Horn for passage south, and threatens to have [[tormund|Tormund]] blow the Horn of Winter in three days if refused. Knights attack from the east and the north, shouting for [[stannis-baratheon|Stannis]], and Mance is surrounded and taken. In Mance’s tent [[dalla|Dalla]] gives birth, with [[val|Val]] at her side.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [41, 282, 'a-king-on-the-wall'],
      { it: 'Il re del popolo libero', en: 'The free folk’s king' },
      {
        it: '[[stannis-baratheon|Stannis]] vuole che i bruti combattano per lui contro i Bolton, e manda [[jon-snow|Jon Snow]] a convincere Mance a piegare il ginocchio in cambio di libertà e terre. Mance rifiuta: agli occhi della sua gente inginocchiarsi sarebbe una debolezza imperdonabile. Poiché non combatterà per Stannis, viene condannato al rogo. La notte dell’esecuzione Mance si presenta davanti a Stannis e, pur non potendo piegare il ginocchio, augura al re buona fortuna nelle guerre che verranno. [[melisandre|Melisandre]] accende la pira. Quando Mance comincia a urlare, una freccia scoccata da Jon gli trafigge il petto, e Mance muore prima che le fiamme facciano il peggio.',
        en: '[[stannis-baratheon|Stannis]] wants the wildlings to fight for him against the Boltons, and sends [[jon-snow|Jon Snow]] to persuade Mance to bend the knee in exchange for freedom and land. Mance refuses: in the eyes of his people, kneeling would be an unforgivable weakness. Since he will not fight for Stannis, he is sentenced to burn. On the night of the execution Mance stands before Stannis, and though he cannot bend the knee, he wishes the king luck in the wars to come. [[melisandre|Melisandre]] lights the pyre. As Mance begins to scream, an arrow shot by Jon pierces his chest, and he dies before the flames do their worst.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [52, 282, 'arrows-for-the-cage'],
      { it: 'La gabbia', en: 'The cage' },
      {
        it: 'A Castello Nero [[melisandre|Melisandre]] brucia Mance Rayder come disertore dei Guardiani della notte, in una gabbia di legno della Foresta Stregata, nonostante [[jon-snow|Jon]] abbia supplicato [[stannis-baratheon|Stannis]] di risparmiarlo. Alla vista della gabbia il coraggio abbandona Mance, che va incontro alla morte implorando pietà, negando di essere un re e urlando alla stregoneria. Jon ordina ai suoi arcieri di colpire Mance con le frecce, una fine degna di un uomo dei Guardiani della notte. Con Mance, Melisandre brucia anche il Corno di Joramun.',
        en: 'At Castle Black, [[melisandre|Melisandre]] burns Mance Rayder as a deserter of the Night’s Watch, in a cage of wood from the haunted forest, despite [[jon-snow|Jon]]’s pleas to [[stannis-baratheon|Stannis]] to spare him. At the sight of the cage Mance’s courage fails. He goes to his death begging for mercy, denying that he is a king and shrieking of witchcraft. Jon orders his archers to shoot Mance, a fitting end for a man of the Night’s Watch. Melisandre burns the Horn of Joramun with him.',
      },
    ),
    inBooks(
      [55, 303, 'the-man-in-the-bones'],
      { it: 'Vivo sotto un incantesimo', en: 'Alive under a glamour' },
      {
        it: 'Mance Rayder è vivo. L’uomo che si aggira per Castello Nero come il [[lord-of-bones|Lord delle Ossa]], con le ossa addosso e un rubino al polso, è Mance, nascosto da un incantesimo di [[melisandre|Melisandre]], e l’uomo bruciato nella gabbia era il Lord delle Ossa. Melisandre ha chiesto a Mance di andare a prendere la ragazza che ha visto nel fuoco su un cavallo morente, e Mance pensa che sia a ovest del Lago Lungo. Nelle sue stanze Melisandre scioglie l’incantesimo davanti a [[jon-snow|Jon]], e gli dice che Mance gli riporterà la sorella.',
        en: 'Mance Rayder is alive. The man who goes about Castle Black as the [[lord-of-bones|Lord of Bones]], wearing his bones and a ruby on his wrist, is Mance under a glamour cast by [[melisandre|Melisandre]], and the man burned in the cage was the Lord of Bones. Melisandre has asked Mance to fetch the girl she has seen in her fires on a dying horse, and he guesses she is west of the Long Lake. In her chambers Melisandre lifts the glamour before [[jon-snow|Jon]], and tells him that Mance will bring back his sister.',
      },
    ),
    inBooks(
      [55, 307],
      { it: 'Partito verso sud', en: 'Gone south' },
      {
        it: 'Mance Rayder ha lasciato Castello Nero con sei mogli di lancia per salvare la ragazza che [[jon-snow|Jon]] crede sua sorella [[arya-stark|Arya]], come gli ha chiesto [[melisandre|Melisandre]]. L’uomo che a Castello Nero tutti credevano il Lord delle Ossa non è più al castello. Jon si chiede se la ragazza che Mance cerca sia davvero Arya.',
        en: 'Mance Rayder has left Castle Black with six spearwives to rescue the girl [[jon-snow|Jon]] believes is his sister [[arya-stark|Arya]], as [[melisandre|Melisandre]] asked. The man Castle Black took for the Lord of Bones is no longer at the castle. Jon wonders whether the girl Mance seeks is truly Arya.',
      },
    ),
  ],
  'tormund': [
    inBooks(
      [23, 151],
      { it: 'Tormund Veleno dei Giganti', en: 'Tormund Giantsbane' },
      {
        it: 'Tormund è nella tenda di [[mance-rayder|Mance Rayder]], nella valle del Fiumelatte, quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Jon scambia il Magnar di Thenn per il re, finché il cantore con il liuto non si rivela Mance. Il re presenta a Jon i suoi compagni, e tra loro Tormund Veleno dei Giganti. Il Lord delle Ossa non si fida del corvo, ma [[ygritte|Ygritte]] spiega che Jon è un disertore e che ha ucciso [[qhorin-halfhand|Qhorin il Monco]]. Mance vuole parlare con Jon da solo.',
        en: 'Tormund is in [[mance-rayder|Mance Rayder]]’s tent in the valley of the Milkwater when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Jon takes the Magnar of Thenn for the king, until the singer with the lute turns out to be Mance. The king introduces his companions to Jon, Tormund Giantsbane among them. The Lord of Bones does not trust the crow, but [[ygritte|Ygritte]] explains that Jon is a deserter who killed [[qhorin-halfhand|Qhorin Halfhand]]. Mance wishes to speak with Jon alone.',
      },
    ),
    onScreen(
      [23, 159, 'always-the-artists'],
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
        it: 'Tormund guida i venti bruti mandati avanti a scalare la Barriera, e [[jon-snow|Jon Snow]] è con loro. Mentre Jon e [[ygritte|Ygritte]] raccolgono legna, [[orell|Orell]] lo interroga sulle pattuglie dei Guardiani della notte e sui castelli presidiati. Minacciato da Orell, Jon dice che a Castello Nero ci sono mille uomini. Tormund dice a Jon che gli piace. Ma se Jon sta mentendo, aggiunge, gli strapperà le budella dalla gola.',
        en: 'Tormund leads the twenty wildlings sent ahead to climb the Wall, and [[jon-snow|Jon Snow]] is with them. While Jon and [[ygritte|Ygritte]] gather firewood, [[orell|Orell]] questions him about the patrols of the Night’s Watch and the castles it still mans. Threatened by Orell, Jon says there are a thousand men at Castle Black. Tormund tells Jon that he likes him. But if Jon is lying, Tormund adds, he will rip Jon’s guts out through his throat.',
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
      { it: 'Una prova per Jon', en: 'A test for Jon' },
      {
        it: 'A sud della Barriera la banda trova un vecchio che alleva cavalli per i Guardiani della notte. Tormund e [[orell|Orell]] vogliono ucciderlo perché non dia l’allarme. [[jon-snow|Jon]] lo avverte e il vecchio scappa, ma viene ripreso. Tormund sta per ucciderlo, quando Orell gli dice di farlo fare a Jon, per metterlo alla prova. Jon non ci riesce, e [[ygritte|Ygritte]] uccide il vecchio con una freccia. Ora Tormund sa da che parte sta Jon e ordina ai suoi di ucciderlo, tenendo ferma Ygritte che vuole aiutarlo. Jon uccide Orell e fugge a cavallo.',
        en: 'South of the Wall the band finds an old man who breeds horses for the Night’s Watch. Tormund and [[orell|Orell]] want to kill him so that he cannot raise the alarm. [[jon-snow|Jon]] warns him and the old man runs, but he is caught. Tormund moves to kill him, until Orell tells him to make Jon do it, as a test. Jon cannot, and [[ygritte|Ygritte]] kills the old man with an arrow. Now sure where Jon’s loyalty lies, Tormund orders his men to kill him, holding back Ygritte when she tries to help. Jon kills Orell and escapes on a horse.',
      },
    ),
    onScreen(
      [33, 199],
      { it: 'I Thenn', en: 'The Thenns' },
      {
        it: 'A sud della Barriera Tormund rimprovera [[ygritte|Ygritte]] per aver lasciato vivere [[jon-snow|Jon]]. Da una gola arriva una banda di Thenn guidata dal loro Magnar. Tormund detesta i Thenn, ma il Magnar si vanta di un villaggio che hanno razziato e prende in giro Tormund per essersi fatto sfuggire Jon. Più tardi i predoni di Tormund e i Thenn massacrano un altro villaggio, e lasciano in vita un solo ragazzo perché porti l’avvertimento a Castello Nero.',
        en: 'South of the Wall, Tormund chides [[ygritte|Ygritte]] for letting [[jon-snow|Jon]] live. A band of Thenns comes through a ravine, led by their Magnar. Tormund hates Thenns, but the Magnar boasts of a village his men have raided and mocks Tormund for losing Jon. Later Tormund’s raiders and the Thenns massacre another village, leaving one boy alive to carry a warning to Castle Black.',
      },
    ),
    onScreen(
      [39, 208],
      { it: 'Sulle passerelle', en: 'On the catwalks' },
      {
        it: 'La banda di Tormund si accampa fuori dal cancello sud di Castello Nero, e Tormund si vanta di essere andato a letto con un’orsa. Al segnale assaltano il castello. Sulle passerelle Tormund affronta [[alliser-thorne|Alliser Thorne]] e lo ferisce gravemente. Alla fine della notte Tormund è l’ultimo bruto vivo nel castello e combatte ancora, coperto di ferite, finché [[jon-snow|Jon]] non lo abbatte con una balestra e i Guardiani lo fanno prigioniero.',
        en: 'Tormund’s band camps outside the southern gate of Castle Black, and Tormund boasts of a bear he once lay with. When the signal comes they storm the castle. On the catwalks Tormund duels [[alliser-thorne|Alliser Thorne]] and wounds Alliser badly. By the end of the night Tormund is the last wildling alive in the castle and still fighting, covered in wounds, until [[jon-snow|Jon]] brings him down with a crossbow and the Watch takes him prisoner.',
      },
    ),
    onScreen(
      [40, 220],
      { it: 'Il vero Nord', en: 'The real north' },
      {
        it: 'Prigioniero a Castello Nero, Tormund chiede perché maestro [[aemon|Aemon]] gli abbia curato le ferite di freccia, e [[jon-snow|Jon]] risponde che Aemon ha giurato di curare qualunque ferito. Tormund dice a Jon che [[ygritte|Ygritte]] amava Jon: non parlava d’altro che di ucciderlo. Tormund chiede a Jon di dare a Ygritte riposo nel vero Nord. Jon porta il corpo di Ygritte oltre la Barriera e lo brucia accanto a un albero del cuore.',
        en: 'Held at Castle Black, Tormund asks why Maester [[aemon|Aemon]] tended his arrow wounds, and [[jon-snow|Jon]] answers that Aemon is sworn to heal any wounded man. Tormund tells Jon that [[ygritte|Ygritte]] loved Jon: all she ever talked about was killing him. Tormund asks Jon to give Ygritte her rest in the real north. Jon carries Ygritte’s body beyond the Wall and burns it beside a heart tree.',
      },
    ),
    inBooks(
      [40, 217],
      { it: 'Tre file di lance', en: 'Three lines of spears' },
      {
        it: 'Quando [[jon-snow|Jon]] arriva a trattare con [[mance-rayder|Mance]], Tormund è il primo ad accoglierlo. Tormund porta Jon alla tenda di Mance e difende il diritto di Jon a parlare. Mance minaccia di far suonare a Tormund il Corno dell’Inverno e di far crollare la Barriera. Poi i cavalieri di [[stannis-baratheon|Stannis]] piombano sull’accampamento. Tormund guida contro di loro tre file di lancieri, ma i cavalieri li prendono sul fianco e le file si spezzano.',
        en: 'When [[jon-snow|Jon]] comes to treat with [[mance-rayder|Mance]], Tormund is the first to greet him. Tormund brings Jon to Mance’s tent and stands up for Jon’s right to speak. Mance threatens to have Tormund blow the Horn of Winter and bring down the Wall. Then [[stannis-baratheon|Stannis]]’s knights fall on the camp. Tormund leads three lines of spearmen against them, but the knights strike their flank and the lines break.',
      },
    ),
    // The Wall, the fifth stage (#1869).
    onScreen(
      [45, 325],
      { it: 'Senza catene', en: 'Unchained' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon Snow]] offre un’alleanza a Tormund, che è in catene: se Tormund radunerà i bruti oltre la Barriera, Jon aprirà i cancelli e darà loro terre a sud, e in cambio i bruti combatteranno al fianco dei Guardiani della notte quando arriveranno gli Estranei. Tormund è riluttante, così Jon gli toglie le catene. Allora Tormund rivela dove si è radunata la maggior parte dei bruti. Jon offre cavalli e uomini, ma Tormund dice che serviranno delle navi, e Jon le chiederà a [[stannis-baratheon|Stannis]]. L’ultima condizione di Tormund è che Jon vada con lui, perché il popolo libero non tema una trappola.',
        en: 'Lord Commander [[jon-snow|Jon Snow]] offers the chained Tormund an alliance: if Tormund rallies the wildlings beyond the Wall, Jon will open the gates and give them land south of it, and in return they will fight beside the Night’s Watch when the White Walkers come. Tormund is reluctant, so Jon unlocks his chains. Tormund then reveals where most of the wildlings have gathered. Jon offers horses and men, but Tormund says they will need ships, which Jon will borrow from [[stannis-baratheon|Stannis]]. Tormund’s last condition is that Jon come with him, so that the free folk fear no trap.',
      },
    ),
    onScreen(
      [48, 341],
      { it: 'Il bastone del capo', en: 'A chief’s staff' },
      {
        it: 'Tormund e [[jon-snow|Jon Snow]] sbarcano ad Aspra Dimora. Un capo dei bruti insulta Tormund perché sta con un corvo, e Tormund lo uccide a colpi del bastone dello stesso capo. Quando gli anziani scoprono che Jon ha ucciso [[mance-rayder|Mance]] con una freccia, fanno per ucciderlo, ma Tormund racconta come Jon abbia risparmiato a Mance il fuoco voluto da [[stannis-baratheon|Stannis]]. Alcuni capi si convincono, altri se ne vanno. Mentre si caricano le barche, gli Estranei attaccano con un esercito di morti, e Tormund combatte per trattenerli. Con Jon ed [[eddison-tollett|Edd]] raggiunge l’ultima barca, e dall’acqua guardano i bruti uccisi rialzarsi.',
        en: 'Tormund and [[jon-snow|Jon Snow]] land at Hardhome. A wildling chief insults Tormund for siding with a crow, and Tormund beats him to death with the chief’s own staff. When the elders learn that Jon shot [[mance-rayder|Mance]], they move to kill him, but Tormund tells how Jon spared Mance the fire [[stannis-baratheon|Stannis]] meant for him. Some leaders are convinced, others leave. As the boats load, the White Walkers attack with a host of the dead, and Tormund fights to hold them off. With Jon and [[eddison-tollett|Edd]] he reaches the last boat, and from the water they watch the slain wildlings rise.',
      },
    ),
    onScreen(
      [49, 330, 'through-the-gate'],
      { it: 'Di nuovo alla Barriera', en: 'Back to the Wall' },
      {
        it: 'Tormund e [[jon-snow|Jon Snow]] tornano alla Barriera con le poche migliaia di bruti sopravvissuti ad Aspra Dimora. Davanti al cancello di Castello Nero [[alliser-thorne|Alliser Thorne]] esita per un momento di tensione, poi dà l’ordine di aprirlo. Migliaia di bruti attraversano la Barriera ed entrano a Castello Nero, tra cui molte donne e bambini e perfino un gigante, sotto gli sguardi ostili di molti uomini dei Guardiani della notte.',
        en: 'Tormund and [[jon-snow|Jon Snow]] come back to the Wall with the few thousand wildlings who survived Hardhome. Before the gate of Castle Black [[alliser-thorne|Alliser Thorne]] hesitates for a tense moment, then gives the order to open it. Thousands of wildlings come through the Wall into Castle Black, many women and children among them and even a giant, while many men of the Night’s Watch glare at them.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    onScreen(
      [52, 341],
      { it: 'La presa di Castello Nero', en: 'Taking Castle Black' },
      {
        it: '[[eddison-tollett|Edd]] porta Tormund e i bruti a Castello Nero proprio mentre gli uomini di [[alliser-thorne|Alliser Thorne]] stanno per fare irruzione dove si trova [[davos-seaworth|Davos]]. Tormund abbatte l’unico confratello che combatte; quando un arciere colpisce il gigante, il gigante sbatte l’arciere contro un muro, e gli altri si arrendono. Tormund disarma [[olly|Olly]], che gli si scaglia contro con una spada. Edd accompagna Tormund dal corpo di [[jon-snow|Jon]], e Tormund dice a bassa voce che i suoi uomini raccoglieranno la legna per le pire. È nella stanza quando [[melisandre|Melisandre]] tenta di riportare in vita Jon, ed è il primo ad andarsene.',
        en: '[[eddison-tollett|Edd]] brings Tormund and the wildlings to Castle Black just as [[alliser-thorne|Alliser Thorne]]’s men are about to break in on [[davos-seaworth|Davos]]. Tormund cuts down the one brother who fights; when an archer shoots the giant, the giant smashes him against a wall, and the rest surrender. Tormund disarms [[olly|Olly]], who rushes at him with a sword. Edd takes Tormund to see [[jon-snow|Jon]]’s body, and Tormund says quietly that his men will gather wood for the pyres. He is in the room when [[melisandre|Melisandre]] tries to revive Jon, and is the first to leave.',
      },
    ),
    onScreen(
      [53, 344, 'the-end-of-a-watch'],
      { it: 'Non un dio', en: 'Not a god' },
      {
        it: 'Tormund è nel cortile tra il popolo libero e i confratelli quando [[davos-seaworth|Davos]] accompagna fuori dalle sue stanze [[jon-snow|Jon]], vivo. Tormund dice a Jon che i bruti lo credono un dio, scherza in modo volgare dicendo di sapere che non è così, e abbraccia Jon così forte da fargli male alle ferite. Più tardi, tra la folla, Tormund assiste all’impiccagione dei quattro ammutinati.',
        en: 'Tormund is in the yard among the free folk and the brothers when [[davos-seaworth|Davos]] brings [[jon-snow|Jon]] out of his chambers, alive. Tormund tells Jon that the wildlings think he is a god, jokes crudely that he knows otherwise, and hugs him so hard that Jon’s wounds hurt. Later Tormund watches from the crowd as Jon hangs the four mutineers.',
      },
    ),
    onScreen(
      [54, 341, 'sansa-at-castle-black'],
      { it: 'Duemila combattenti', en: 'Two thousand fighters' },
      {
        it: 'Tormund guarda [[sansa-stark|Sansa]] arrivare a Castello Nero con [[brienne-of-tarth|Brienne]] e [[podrick-payne|Podrick]], e non riesce a staccare gli occhi da Brienne. A cena, [[jon-snow|Jon]] legge una lettera di [[ramsay-snow|Ramsay]], che minaccia di massacrare i bruti di Castello Nero. Tormund smette di mangiare per ascoltare. Sansa dice che Ramsay ha circa cinquemila uomini; delle migliaia di bruti salvati ad Aspra Dimora, dice Tormund a Jon, solo duemila possono combattere.',
        en: 'Tormund watches [[sansa-stark|Sansa]] arrive at Castle Black with [[brienne-of-tarth|Brienne]] and [[podrick-payne|Podrick]], and cannot stop staring at Brienne. At supper, [[jon-snow|Jon]] reads a letter from [[ramsay-snow|Ramsay]], who threatens to slaughter the wildlings at Castle Black. Tormund stops eating to listen. Sansa says that Ramsay has some five thousand men; of the thousands saved at Hardhome, Tormund tells Jon, only two thousand can fight.',
      },
    ),
    onScreen(
      [57, 341],
      { it: 'Codardi o popolo libero', en: 'Cowards or free folk' },
      {
        it: 'Tormund è al fianco di [[jon-snow|Jon]] quando Jon chiede agli anziani dei bruti di combattere i Bolton, che altrimenti verrebbero a cercare il popolo libero stabilito nel Dono. Quando gli anziani obiettano che combattere non faceva parte dell’accordo, Tormund ricorda che Jon è morto per loro, e dice che se non sono disposti a fare lo stesso per Jon sono dei codardi. Il gigante si alza e si schiera con Jon, e gli anziani accettano. Poi Tormund assicura a Jon che il popolo libero mantiene la parola.',
        en: 'Tormund stands with [[jon-snow|Jon]] as Jon asks the wildling elders to fight the Boltons, who would otherwise come for the free folk settled in the Gift. When the elders say that fighting was never part of the bargain, Tormund reminds them that Jon died for them, and calls them cowards if they will not do the same for him. The giant stands and pledges himself to Jon, and the elders agree. Afterwards Tormund assures Jon that the free folk keep their word.',
      },
    ),
    onScreen(
      [59, 344],
      { it: 'Il re sbagliato', en: 'The wrong king' },
      {
        it: 'Prima della battaglia, Tormund mette in guardia [[jon-snow|Jon]] dalla cavalleria di [[ramsay-snow|Ramsay]]. Fuori dalla tenda, Tormund e [[davos-seaworth|Davos]] parlano di [[mance-rayder|Mance]] e di [[stannis-baratheon|Stannis]], i re in cui hanno creduto. In battaglia Tormund salva Jon da un soldato dei Bolton e lotta per sfondare il muro di scudi dei Bolton. Quando arrivano i cavalieri della Valle, Tormund uccide [[smalljon-umber|Smalljon Umber]], prima mordendogli il collo e poi pugnalandolo, quindi segue Jon e il gigante dentro Grande Inverno.',
        en: 'Before the battle, Tormund warns [[jon-snow|Jon]] of [[ramsay-snow|Ramsay]]’s cavalry. Outside the tent he and [[davos-seaworth|Davos]] talk of [[mance-rayder|Mance]] and [[stannis-baratheon|Stannis]], the kings they believed in. In the battle Tormund saves Jon from a Bolton soldier and fights to break the Bolton shield wall. When the knights of the Vale arrive, he kills [[smalljon-umber|Smalljon Umber]], biting his neck and then stabbing him, and then follows Jon and the giant into Winterfell.',
      },
    ),
    onScreen(
      [60, 344, 'invited-not-invaders'],
      { it: 'Invitati, non invasori', en: 'Invited, not invaders' },
      {
        it: 'Nella sala grande di Grande Inverno, lord [[yohn-royce|Yohn Royce]] si oppone all’alleanza tra i cavalieri della Valle e gli invasori bruti. Tormund risponde che il popolo libero è stato invitato. [[jon-snow|Jon]] ricorda ai lord che i bruti hanno combattuto al fianco degli uomini del Nord e dei cavalieri della Valle, e hanno vinto. Dopo il discorso della giovane [[lyanna-mormont|Lyanna Mormont]], i lord acclamano Jon Re del Nord.',
        en: 'In the great hall of Winterfell, Lord [[yohn-royce|Yohn Royce]] speaks against allying the knights of the Vale with wildling invaders. Tormund answers that the free folk were invited. [[jon-snow|Jon]] reminds the lords that the free folk fought beside the northmen and the knights of the Vale, and won. After the young [[lyanna-mormont|Lyanna Mormont]]’s speech, the lords hail Jon as King in the North.',
      },
    ),
    inBooks(
      [58, 325],
      { it: 'Patti a Castello Nero', en: 'Terms at Castle Black' },
      {
        it: 'Tormund raggiunge un accordo con [[jon-snow|Jon]] per il popolo libero che lo segue, circa quattromila persone. Potranno passare la Barriera, anche i giganti e i mammut, anche se i mammut dovranno fare il giro lungo, dal Forte Orientale. In cambio dovranno lasciare a Castello Nero cento ragazzi in ostaggio e cedere i loro beni per pagare il cibo. Il popolo libero presidierà i castelli abbandonati lungo la Barriera. Tormund è il primo a cedere i suoi bracciali d’oro; Jon gli dice che può tenerli, ma Tormund rifiuta: nessuno dirà che ha fatto cedere i beni alla sua gente tenendosi i propri.',
        en: 'Tormund comes to terms with [[jon-snow|Jon]] for the free folk who follow him, some four thousand. They may pass the Wall, giants and mammoths too, though the mammoths must go the long way round by Eastwatch. In return they must leave a hundred boys as hostages at Castle Black and give up their valuables to pay for food. The free folk will hold the abandoned castles along the Wall. Tormund is the first to give up his gold arm bands; Jon says he may keep them, but Tormund refuses: no one will say he made his people give up their wealth and kept his own.',
      },
    ),
    inBooks(
      [58, 330, 'the-hostages'],
      {
        it: 'Il passaggio a Castello Nero',
        en: 'The crossing at Castle Black',
      },
      {
        it: 'Tormund guida più di tremila bruti del popolo libero attraverso la Barriera a Castello Nero, mentre [[jon-snow|Jon]] sorveglia gli ostaggi e i beni che lasciano. Tormund consegna anche suo figlio tra i cento ostaggi, e Jon prende il ragazzo al proprio servizio. Tormund racconta a Jon che il corno bruciato da [[melisandre|Melisandre]] non era il vero Corno di Joramun. Nella retroguardia cammina un warg con il suo cinghiale, e [[ghost-direwolf|Spettro]] si innervosisce alla vista della bestia.',
        en: 'Tormund leads more than three thousand free folk through the Wall at Castle Black, with [[jon-snow|Jon]] watching the hostages and the valuables they leave. Tormund gives his own son as one of the hundred hostages, and Jon takes the boy into his service. Tormund tells Jon that the horn [[melisandre|Melisandre]] burned was not the true Horn of Joramun. In the rear guard a warg walks with his boar, and [[ghost-direwolf|Ghost]] bristles at it.',
      },
    ),
    inBooks(
      [52, 341],
      { it: 'Al comando per Aspra Dimora', en: 'Command for Hardhome' },
      {
        it: 'Tormund prepara con [[jon-snow|Jon]] il soccorso al popolo libero bloccato ad Aspra Dimora; Jon vuole guidarlo di persona. Poi arriva una lettera di [[ramsay-snow|Ramsay]], e Jon cambia i suoi piani. Sentita la lettera, Tormund accetta di guidare lui la spedizione ad Aspra Dimora, mentre Jon andrà a Grande Inverno a far rispondere Ramsay delle sue parole. Quando Jon chiede chi cavalcherà con lui, i bruti nella sala rispondono con un boato.',
        en: 'Tormund plans the rescue of the free folk stranded at Hardhome with [[jon-snow|Jon]], who means to lead it himself. Then a letter comes from [[ramsay-snow|Ramsay]], and Jon changes his plans. Having heard the letter, Tormund agrees to lead the ranging to Hardhome himself, while Jon goes to Winterfell to make Ramsay answer for his words. When Jon asks who will ride with him, the free folk in the hall roar their support.',
      },
    ),
    // Beyond the Wall (#2769).
    onScreen(
      [61, 344],
      { it: 'I bruti a Forte Orientale', en: 'The free folk at Eastwatch' },
      {
        it: 'Al consiglio di Grande Inverno, [[jon-snow|Jon]] chiede a Tormund e al popolo libero di presidiare Forte Orientale, il castello più vicino ad Aspra Dimora, dove hanno visto il [[night-king|Re della Notte]]. Tormund accetta di difenderlo. Più tardi, nel cortile, Tormund guarda [[brienne-of-tarth|Brienne]] che si allena con [[podrick-payne|Podrick]], e dice a Podrick che ha ancora molta strada da fare. Tormund non stacca gli occhi da Brienne, e quando Brienne manda a terra Podrick, Tormund dice che Podrick è un uomo fortunato.',
        en: 'At the council in Winterfell, [[jon-snow|Jon]] asks Tormund and the free folk to man Eastwatch, the castle closest to Hardhome, where they saw the [[night-king|Night King]]. Tormund agrees to hold it. Later, in the yard, Tormund watches [[brienne-of-tarth|Brienne]] spar with [[podrick-payne|Podrick]], and tells Podrick that he still has a long way to go. Tormund cannot take his eyes off Brienne, and when Brienne knocks Podrick down, Tormund calls Podrick a lucky man.',
      },
    ),
    onScreen(
      [65, 344, 'a-wight-for-cersei'],
      { it: 'Le celle di ghiaccio', en: 'The ice cells' },
      {
        it: 'A Forte Orientale Tormund accoglie [[jon-snow|Jon]], [[jorah-mormont|Jorah]], [[gendry|Gendry]] e [[davos-seaworth|Davos]], e giudica un suicidio il loro piano di catturare un non morto da mostrare alle due regine. Tormund dice che non sono gli unici a essere arrivati, e porta Jon alle celle di ghiaccio, dove i bruti tengono [[sandor-clegane|Sandor]], [[beric-dondarrion|Beric]] e [[thoros-of-myr|Thoros]]. Sentito il nome di Jorah, Tormund ricorda che [[jeor-mormont|Jeor]], il padre di Jorah, dava la caccia al popolo libero; Jorah ribatte che i bruti facevano lo stesso con i Guardiani della notte. Alla fine Tormund parte oltre la Barriera con Jon, Jorah, Gendry e i tre prigionieri, mentre Davos resta a Forte Orientale.',
        en: 'At Eastwatch Tormund greets [[jon-snow|Jon]], [[jorah-mormont|Jorah]], [[gendry|Gendry]] and [[davos-seaworth|Davos]], and calls their plan to catch a wight to show the two queens suicide. Tormund says they are not the only ones to have come, and leads Jon to the ice cells, where the wildlings hold [[sandor-clegane|Sandor]], [[beric-dondarrion|Beric]] and [[thoros-of-myr|Thoros]]. On hearing Jorah’s name, Tormund recalls that Jorah’s father, [[jeor-mormont|Jeor]], hunted the free folk; Jorah replies that the free folk hunted the Watch just as hard. In the end Tormund sets out beyond the Wall with Jon, Jorah, Gendry and the three prisoners, while Davos stays at Eastwatch.',
      },
    ),
    onScreen(
      [66, 344],
      { it: 'Salvato dall’acqua', en: 'Pulled from the water' },
      {
        it: 'Oltre la Barriera, Tormund avverte [[jon-snow|Jon]] che l’orgoglio può costare troppe vite, come accadde a [[mance-rayder|Mance]], e confida a [[sandor-clegane|Sandor]] la sua passione per [[brienne-of-tarth|Brienne]], tra lo sconcerto di Sandor. Quando [[gendry|Gendry]] torna di corsa a Forte Orientale, Tormund gli fa lasciare indietro il martello. Bloccato con gli altri su un’isola nel lago ghiacciato, Tormund respinge i morti finché due non morti lo trascinano verso l’acqua, e Sandor tira indietro Tormund. [[daenerys-targaryen|Daenerys]] e i suoi draghi portano via i superstiti. A Forte Orientale Tormund aiuta Sandor a caricare il non morto su una barca.',
        en: 'Beyond the Wall, Tormund warns [[jon-snow|Jon]] that pride can cost too many lives, pointing to [[mance-rayder|Mance]], and confides to [[sandor-clegane|Sandor]] his passion for [[brienne-of-tarth|Brienne]], to Sandor’s bewilderment. When [[gendry|Gendry]] runs back to Eastwatch, Tormund makes Gendry leave the hammer behind. Stranded with the others on an island in the frozen lake, Tormund fights off the dead until two wights drag him towards the water, and Sandor pulls Tormund back. [[daenerys-targaryen|Daenerys]] and her dragons carry the survivors away. At Eastwatch Tormund helps Sandor load the wight onto a boat.',
      },
    ),
    onScreen(
      [67, 344, 'on-the-walls-of-eastwatch'],
      { it: 'In cima alla Barriera', en: 'On top of the Wall' },
      {
        it: 'Tormund e [[beric-dondarrion|Beric]] ispezionano le difese in cima alla Barriera a Forte Orientale; Tormund ammette che all’altezza non si è ancora abituato. L’esercito dei morti esce dalla foresta e si ferma prima della Barriera, e Tormund è sollevato, perché i morti non hanno modo di superare la Barriera. Poi arriva il [[night-king|Re della Notte]] in groppa a [[viserion|Viserion]], ormai morto, e il fuoco azzurro del drago si abbatte sulla Barriera. Tormund urla a tutti di scappare, e con Beric vede l’estremità orientale della Barriera crollare in mare.',
        en: 'Tormund and [[beric-dondarrion|Beric]] inspect the defences on top of the Wall at Eastwatch; Tormund admits that he is not yet used to the height. The army of the dead comes out of the forest and halts short of the Wall, and Tormund is relieved, since the dead have no way over the Wall. Then the [[night-king|Night King]] arrives on the dead [[viserion|Viserion]], and the dragon’s blue fire pours onto the Wall. Tormund shouts at everyone to run, and with Beric sees the eastern end of the Wall fall into the sea.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344, 'the-burning-spiral'],
      { it: 'La spirale di Ultimo Focolare', en: 'The spiral at Last Hearth' },
      {
        it: 'Tormund e [[beric-dondarrion|Beric]] guidano a sud i superstiti del Forte Orientale fino a Ultimo Focolare, e trovano il castello degli Umber vuoto, pieno di sangue e senza cadaveri. Per poco non si scontrano con [[eddison-tollett|Edd]] e i suoi confratelli dei Guardiani della notte, e Edd scambia gli occhi azzurri di Tormund per quelli di un non morto. Nella sala trovano il giovane [[ned-umber|Ned Umber]] inchiodato a un muro al centro di una spirale di membra mozzate, che secondo Beric è un messaggio del [[night-king|Re della Notte]]. Tormund calcola che, mettendo insieme i cavalli, possono arrivare a Grande Inverno prima dei morti. Poi il ragazzo si risveglia come non morto e si avventa su Tormund, e Beric lo brucia.',
        en: 'Tormund and [[beric-dondarrion|Beric]] lead the survivors of Eastwatch south to Last Hearth and find the Umbers’ castle empty, with blood everywhere and no bodies. They almost come to blows with [[eddison-tollett|Edd]] and his brothers of the Night’s Watch, and Edd takes Tormund’s blue eyes for a wight’s. In the hall they find young [[ned-umber|Ned Umber]] pinned to a wall inside a spiral of severed limbs, which Beric reads as a message from the [[night-king|Night King]]. Tormund reckons that with their horses together they can reach Winterfell ahead of the dead. Then the boy wakes as a wight and lunges at Tormund, and Beric burns him.',
      },
    ),
    onScreen(
      [69, 344],
      { it: 'Veleno dei Giganti', en: 'Giantsbane' },
      {
        it: 'Tormund arriva a Grande Inverno con [[beric-dondarrion|Beric]] e [[eddison-tollett|Edd]], si butta addosso a [[jon-snow|Jon]] in un abbraccio pieno di gioia e lo avverte che i morti arriveranno prima dell’alba. Al consiglio di guerra dice che almeno moriranno tutti insieme. Quella notte raggiunge [[tyrion-lannister|Tyrion]], [[jaime-lannister|Jaime]], [[davos-seaworth|Davos]], [[brienne-of-tarth|Brienne]] e [[podrick-payne|Podrick]] davanti al fuoco, fa il galante con Brienne e racconta come si è guadagnato il suo nome: a dieci anni uccise un gigante e la moglie del gigante lo allattò per tre mesi. Scoperto che Brienne non è mai stata nominata cavaliere, Tormund dice che la nominerebbe cavaliere dieci volte, e applaude quando lo fa Jaime.',
        en: 'Tormund reaches Winterfell with [[beric-dondarrion|Beric]] and [[eddison-tollett|Edd]], tackles [[jon-snow|Jon]] in a joyful embrace and warns him that the dead will arrive before sunrise. At the war council he says that at least they will all die together. That night he joins [[tyrion-lannister|Tyrion]], [[jaime-lannister|Jaime]], [[davos-seaworth|Davos]], [[brienne-of-tarth|Brienne]] and [[podrick-payne|Podrick]] by the fire, flirts with Brienne, and tells how he earned his name: he killed a giant at ten and was nursed by the giant’s wife for three months. Learning that Brienne was never knighted, Tormund says he would knight her “ten times over”, and he cheers when Jaime does it.',
      },
    ),
    // The Long Night (#2772).
    onScreen(
      [70, 344],
      { it: 'La fine dei morti', en: 'The end of the dead' },
      {
        it: 'Tormund combatte per i vivi nella battaglia di Grande Inverno e aiuta a difendere il castello dall’esercito dei morti. Nel corso della notte i morti travolgono l’esercito fuori dalle mura, superano la trincea in fiamme e dilagano nel castello. Quando [[arya-stark|Arya]] uccide il [[night-king|Re della Notte]], i non morti crollano all’istante e i vivi hanno vinto. Tormund è tra i sopravvissuti, ma molti sono caduti, tra cui [[jorah-mormont|Jorah]], [[lyanna-mormont|Lyanna Mormont]], [[beric-dondarrion|Beric]] e [[theon-greyjoy|Theon]].',
        en: 'Tormund fights for the living at the battle of Winterfell, helping to defend the castle against the army of the dead. Through the night the dead overrun the army outside the walls, cross the burning trench and swarm into the castle. When [[arya-stark|Arya]] kills the [[night-king|Night King]], the wights collapse at once and the living have won. Tormund is among the survivors, but many have fallen, among them [[jorah-mormont|Jorah]], [[lyanna-mormont|Lyanna Mormont]], [[beric-dondarrion|Beric]] and [[theon-greyjoy|Theon]].',
      },
    ),
    // The road south (#2774).
    onScreen(
      [71, 344, 'the-secret-in-the-godswood'],
      { it: 'Casa oltre la Barriera', en: 'Home beyond the Wall' },
      {
        it: 'Alla festa dopo la battaglia Tormund alza il corno in onore di [[daenerys-targaryen|Daenerys]], la Regina dei Draghi, poi elogia [[jon-snow|Jon]] davanti alla sala: Jon si è fatto amici i nemici, è morto per questo, è tornato, ed è andato in battaglia in groppa a un drago. Tormund corteggia [[brienne-of-tarth|Brienne]], ma lei lascia la sala e [[jaime-lannister|Jaime]] la segue. Abbattuto, Tormund beve accanto al [[sandor-clegane|Mastino]] finché alcune donne del Nord non portano via Tormund. Il giorno dopo Tormund dice a Jon che il popolo libero andrà al Castello Nero e, quando la neve si scioglierà, tornerà oltre la Barriera, a casa. Jon gli chiede di portare con sé [[ghost-direwolf|Spettro]], che al sud non ha posto. I due si abbracciano, e Tormund guarda Jon partire.',
        en: 'At the feast after the battle Tormund raises his horn to [[daenerys-targaryen|Daenerys]] as the Dragon Queen, then praises [[jon-snow|Jon]] to the hall: Jon made friends of his enemies, died for it, came back, and rode a dragon into battle. Tormund courts [[brienne-of-tarth|Brienne]], but she leaves the hall and [[jaime-lannister|Jaime]] follows her. Downcast, Tormund drinks beside [[sandor-clegane|the Hound]] until some northern women lead Tormund away. The next day Tormund tells Jon that the free folk will go to Castle Black and, once the snows clear, back beyond the Wall, where they belong. Jon asks him to take [[ghost-direwolf|Ghost]], who has no place in the south. They embrace, and Tormund watches Jon ride out.',
      },
    ),
    // The aftermath (#2775).
    onScreen(
      [73, 344, 'sent-back-to-the-wall'],
      { it: 'A nord della Barriera', en: 'North of the Wall' },
      {
        it: 'Tormund è sulle mura di Castello Nero quando arriva [[jon-snow|Jon]], vestito del nero dei Guardiani della notte, mandato lì per aver ucciso [[daenerys-targaryen|Daenerys]]. Tormund rivolge a Jon uno sguardo partecipe, e Jon ritrova [[ghost-direwolf|Spettro]], che Tormund ha portato a nord. Poi Tormund e Jon guidano il popolo libero, uomini, donne e bambini, fuori dal cancello. Il cancello si chiude alle loro spalle, e il gruppo si incammina verso nord attraverso la foresta oltre la Barriera, dove la neve comincia a sciogliersi.',
        en: 'Tormund is on the walls of Castle Black when [[jon-snow|Jon]] arrives, dressed in the black of the Night’s Watch, sent there for killing [[daenerys-targaryen|Daenerys]]. Tormund gives Jon a look of sympathy, and Jon is reunited with [[ghost-direwolf|Ghost]], whom Tormund took north. Then Tormund and Jon lead the free folk, men, women and children, out through the gate. The gate closes behind them, and they set off north through the forest beyond the Wall, where the snow is beginning to thaw.',
      },
    ),
  ],
  'orell': [
    onScreen(
      [22, 151],
      { it: 'Il warg', en: 'The warg' },
      {
        it: 'Orell è uno degli esploratori di [[mance-rayder|Mance Rayder]]. Quando Mance gli porta [[jon-snow|Jon Snow]], Orell è seduto in silenzio con gli occhi rovesciati, mentre un’aquila gira in cerchio sopra di lui. Mance spiega che Orell è un warg: può entrare nella mente di un animale, vedere quello che vede e guidarne le azioni. [[ygritte|Ygritte]] si stupisce che Jon non sappia cosa sia. Orell manda i suoi animali a esplorare per miglia davanti all’esercito. Quando Mance gli chiede cosa ha visto, risponde: il Pugno dei Primi Uomini, e molti corvi morti.',
        en: 'Orell is one of [[mance-rayder|Mance Rayder]]’s scouts. When Mance brings [[jon-snow|Jon Snow]] to him, Orell sits silently with his eyes rolled back while an eagle circles above him. Mance explains that Orell is a warg: he can enter an animal’s mind, see what it sees and steer what it does. [[ygritte|Ygritte]] is surprised that Jon does not know what a warg is. Orell sends his animals to scout for miles ahead of the host. Asked what he has seen, he answers: the Fist of the First Men, and many dead crows.',
      },
    ),
    inBooks(
      [23, 159],
      { it: 'L’aquila', en: 'The eagle' },
      {
        it: 'Orell era il bruto di guardia nel Passo Skirling che [[jon-snow|Jon Snow]] ha abbattuto accanto al fuoco, mentre la mente di Orell era nella sua aquila. Una parte di lui è rimasta nell’uccello, che odia Jon. Ora Jon marcia con i bruti lungo il Fiumelatte, insieme a [[ygritte|Ygritte]], che era di guardia con Orell nel passo ed è stata presa viva. Mentre la banda di [[tormund|Tormund]] finisce una canzone, l’aquila che un tempo era Orell piomba su Jon e gli riga il viso con gli artigli. Subito dopo arriva il [[lord-of-bones|Lord delle Ossa]] per portare Jon da [[mance-rayder|Mance]].',
        en: 'Orell was the wildling watcher in the Skirling Pass whom [[jon-snow|Jon Snow]] cut down by the fire while Orell’s mind was in his eagle. Part of him stayed in the bird, which hates Jon. Now Jon marches with the wildlings along the Milkwater, with [[ygritte|Ygritte]], who kept watch with Orell in the pass and was taken alive. As [[tormund|Tormund]]’s band finishes a song, the eagle that was once Orell swoops on Jon and rakes his face with its talons. Then the [[lord-of-bones|Lord of Bones]] arrives to take Jon to [[mance-rayder|Mance]].',
      },
    ),
    onScreen(
      [25, 170],
      { it: 'Diciannove castelli', en: 'Nineteen castles' },
      {
        it: 'In marcia con la banda di [[tormund|Tormund]], Orell interroga [[jon-snow|Jon]] mentre Jon e [[ygritte|Ygritte]] raccolgono legna. Con gli occhi della sua aquila ha visto pattuglie sulla Barriera e vuole sapere quanto spesso passano. Jon risponde che vanno in quattro, due costruttori e due ranger, ma a intervalli che cambiano. Orell sa che i castelli lungo la Barriera sono diciannove e chiede quanti sono presidiati. Jon dice tre: Castello Nero, Forte Orientale e la Torre delle Ombre. Minacciato, aggiunge che a Castello Nero ci sono mille uomini.',
        en: 'Marching with [[tormund|Tormund]]’s band, Orell questions [[jon-snow|Jon]] while Jon and [[ygritte|Ygritte]] gather firewood. Through his eagle’s eyes he has seen patrols on top of the Wall, and he wants to know how often they pass. Jon says they go in fours, two builders and two rangers, but at times that change. Orell knows there are nineteen castles along the Wall and asks how many are manned. Jon says three: Castle Black, Eastwatch and the Shadow Tower. Under threat, he adds that there are a thousand men at Castle Black.',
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
        it: 'In marcia verso Castello Nero, [[jon-snow|Jon]] affronta Orell, che sulla Barriera ha tagliato la corda e per poco non ha ucciso Jon e [[ygritte|Ygritte]]. Orell risponde che Ygritte non se ne lamenta: è una bruta e ha capito che andava fatto. Per questo, aggiunge, Jon non riuscirà mai a tenersela. Più tardi, nel bosco, Orell dice a Ygritte che sarebbe un uomo migliore per lei di Jon, e torna a dire che di Jon non si fida.',
        en: 'On the march to Castle Black, [[jon-snow|Jon]] confronts Orell for cutting the rope on the Wall and nearly killing him and [[ygritte|Ygritte]]. Orell answers that Ygritte does not complain: she is a wildling, and she understood that it had to be done. That, he adds, is why Jon will never keep her. Later, in the woods, Orell tells Ygritte that he would be a better man for her than Jon, and says again that he does not trust Jon.',
      },
    ),
    onScreen(
      [29, 185],
      { it: 'L’ultimo volo', en: 'The last flight' },
      {
        it: 'A sud della Barriera Orell vuole uccidere il vecchio che alleva cavalli per i Guardiani della notte, perché non dia l’allarme. Quando il vecchio viene preso, Orell dice a [[tormund|Tormund]] di farlo uccidere da [[jon-snow|Jon]], per mettere Jon alla prova. Jon non ci riesce, e [[ygritte|Ygritte]] uccide il vecchio con una freccia. Tormund ordina di uccidere Jon, e Orell si batte con Jon fino alla morte. Jon uccide Orell. Con le ultime forze Orell entra nella sua aquila, che piomba su Jon e gli artiglia il viso prima che lui riesca a scacciarla.',
        en: 'South of the Wall, Orell wants to kill the old man who breeds horses for the Night’s Watch, so that he cannot raise the alarm. When the old man is caught, Orell tells [[tormund|Tormund]] to have [[jon-snow|Jon]] kill the old man, as a test. Jon cannot, and [[ygritte|Ygritte]] kills him with an arrow. Tormund orders Jon killed, and Orell fights Jon to the death. Jon kills Orell. With his last strength Orell wargs into his eagle, which swoops on Jon and claws his face before he beats it off.',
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
        it: 'Al Pugno dei Primi Uomini [[mance-rayder|Mance]] ha mandato Styr e [[jarl|Jarl]] a scalare la Barriera e prendere Castello Nero alle spalle, con [[jon-snow|Jon]], perché Styr si serva di quello che Jon sa dei Guardiani. Styr ha cento Thenn, cinque volte gli uomini di Jarl. Il comando è diviso, ma Styr non lo accetta e spesso agisce da unico capo. Nella banda c’è anche [[ygritte|Ygritte]], che ha salvato Jon. In una grotta vicino alla Barriera, Styr e Jarl costringono Jon a parlare delle pattuglie, e scelgono di salire dove una collina si appoggia al muro di ghiaccio.',
        en: 'At the Fist of the First Men, [[mance-rayder|Mance]] sent Styr and [[jarl|Jarl]] to climb the Wall and take Castle Black from behind, with [[jon-snow|Jon]], so that Styr could use what Jon knows of the Watch. Styr has a hundred Thenns, five times Jarl’s men. The command is shared, but Styr resents it and often acts as sole leader. [[ygritte|Ygritte]], who saved Jon, is in the band too. In a cave near the Wall, Styr and Jarl force Jon to tell them about the patrols, and they choose to climb where a hill rests against the ice.',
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
    inBooks(
      [39, 199],
      { it: 'La parte bassa della scala', en: 'The lower stair' },
      {
        it: 'Styr guida i suoi Thenn e gli altri predoni contro Castello Nero da sud. [[donal-noye|Donal Noye]] e [[jon-snow|Jon]] lo hanno fortificato come potevano. Durante lo scontro Jon vede il Magnar scalare la barricata. I difensori intrappolano Styr e i Thenn tra due fuochi sulla scala, e un pezzo della Barriera crolla sul terzo inferiore della scala, seppellendo Styr e i suoi uomini. Nello stesso attacco [[ygritte|Ygritte]] muore, colpita da un dardo.',
        en: 'Styr leads his Thenns and the other raiders against Castle Black from the south. [[donal-noye|Donal Noye]] and [[jon-snow|Jon]] have fortified it as well as they could. In the fighting Jon sees the Magnar climbing the barricade. The defenders trap Styr and his Thenns between fires on the stair, and part of the Wall comes down on the lower third of the stair, burying Styr and his men. In the same attack [[ygritte|Ygritte]] is killed by a crossbow bolt.',
      },
    ),
  ],
  'dalla': [
    inBooks(
      [21, 151],
      { it: 'Nella tenda di Mance', en: 'In Mance’s tent' },
      {
        it: 'Dalla, incinta, sta cucinando un paio di galline nella tenda di [[mance-rayder|Mance Rayder]] quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Mance la presenta a Jon insieme alla sorella di lei, [[val|Val]], e agli altri suoi compagni. Jon si chiede se Mance abbia lasciato i Guardiani della notte per lei. Mance spiega di averla conosciuta solo dopo il suo ritorno oltre la Barriera, dopo essere stato di nascosto alla visita di re [[robert-baratheon|Robert]] a Grande Inverno.',
        en: 'The pregnant Dalla is cooking a brace of hens in [[mance-rayder|Mance Rayder]]’s tent when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Mance introduces her to Jon, along with her sister [[val|Val]] and his other companions. Jon wonders whether Mance left the Night’s Watch for her. Mance explains that he met her only after his return beyond the Wall, after secretly attending King [[robert-baratheon|Robert]]’s visit to Winterfell.',
      },
    ),
    inBooks(
      [40, 219],
      { it: 'Il figlio di Mance', en: 'Mance’s son' },
      {
        it: 'Dalla è all’ultimo mese di gravidanza nell’accampamento di [[mance-rayder|Mance]] quando i cavalieri di [[stannis-baratheon|Stannis]] lo attaccano. [[jon-snow|Jon]] sorveglia la tenda di Mance durante lo scontro, e [[val|Val]], sorella di Dalla, le fa da levatrice. Dalla dà alla luce un maschio, ma muore di parto. A Castello Nero il neonato viene nutrito con latte di capra e con le pozioni di maestro [[aemon|Aemon]], poi viene affidato a [[gilly|Gilly]], che lo allatta insieme al proprio figlio.',
        en: 'Dalla is near her time in [[mance-rayder|Mance]]’s camp when [[stannis-baratheon|Stannis]]’s knights attack it. [[jon-snow|Jon]] guards Mance’s tent during the fighting, and [[val|Val]], Dalla’s sister, acts as midwife. Dalla gives birth to a son, but dies in childbirth. At Castle Black the baby is fed goat’s milk and Maester [[aemon|Aemon]]’s potions, and then given to [[gilly|Gilly]], who nurses him alongside her own son.',
      },
    ),
  ],
  'val': [
    inBooks(
      [21, 151],
      { it: 'La sorella di Dalla', en: 'Dalla’s sister' },
      {
        it: 'Val è nella tenda di [[mance-rayder|Mance Rayder]], con la sorella [[dalla|Dalla]], moglie del re e incinta, quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Mance presenta a Jon i suoi compagni, Val compresa, e l’amante di lei, il giovane razziatore [[jarl|Jarl]]. Mance chiama Jarl l’ultimo cucciolo di Val. Poi il re resta solo con Jon per chiedergli perché ha lasciato i Guardiani della notte.',
        en: 'Val is in [[mance-rayder|Mance Rayder]]’s tent with her sister [[dalla|Dalla]], the king’s pregnant wife, when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Mance introduces his companions to Jon, Val among them, and her lover, the young raider [[jarl|Jarl]]. Mance calls Jarl her latest pet. Then the king stays alone with Jon, to ask him why he left the Night’s Watch.',
      },
    ),
    // A change of the earlier stages (#2083).
    inBooks(
      [40, 219],
      { it: 'Prigioniera con il neonato', en: 'A prisoner with the baby' },
      {
        it: 'Quando i cavalieri di [[stannis-baratheon|Stannis]] attaccano l’accampamento dei bruti, Val è nella tenda di [[mance-rayder|Mance]] e aiuta la sorella [[dalla|Dalla]] a partorire. Dalla muore, ma suo figlio vive. [[jon-snow|Jon]] protegge Val e il neonato dai saccheggiatori finché arrivano i ranger, che li fanno prigionieri. A Castello Nero Val vuole portare il bambino dal padre, anche lui prigioniero. Jon le dice che solo maestro [[aemon|Aemon]] ha il permesso di vedere Mance.',
        en: 'When [[stannis-baratheon|Stannis]]’s knights attack the wildling camp, Val is in [[mance-rayder|Mance]]’s tent, helping her sister [[dalla|Dalla]] give birth. Dalla dies, but her son lives. [[jon-snow|Jon]] protects Val and the baby from looters until the rangers arrive and take them prisoner. At Castle Black Val wants to bring the boy to his father, who is a prisoner too. Jon tells her that only Maester [[aemon|Aemon]] is allowed to see Mance.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    inBooks(
      [52, 282],
      { it: 'Un cerchietto di bronzo', en: 'A circlet of bronze' },
      {
        it: 'Confinata nelle sue stanze a Castello Nero, Val tenta di fuggire e per poco non uccide un uomo d’arme con il pugnale di lui. Al rogo di [[mance-rayder|Mance Rayder]], che il Lord Comandante [[jon-snow|Jon Snow]] abbrevia con i suoi arcieri, Val porta un semplice cerchietto di bronzo scuro e non si unisce alle preghiere al Signore della Luce.',
        en: 'Confined to her chambers at Castle Black, Val tries to escape and nearly kills a man-at-arms with his own dagger. At the burning of [[mance-rayder|Mance Rayder]], which Lord Commander [[jon-snow|Jon Snow]] cuts short with his archers, she wears a simple circlet of dark bronze and does not join the prayers to the Lord of Light.',
      },
    ),
    inBooks(
      [56, 311],
      { it: 'Mandata da Tormund', en: 'Sent to Tormund' },
      {
        it: '[[jon-snow|Jon]] libera Val e la manda a nord, nella Foresta Stregata, su un cavallo mezzo cieco, a cercare [[tormund|Tormund]] e a offrire a lui e alla sua gente rifugio a sud della Barriera. Prima che parta, Jon le spiega che il suo amante [[jarl|Jarl]] è stato ucciso dalla Barriera, non da Jon. Val racconta a Jon di aver dato al figlio di [[gilly|Gilly]] il nome da latte di Mostro, e gli consiglia di tenere il bambino lontano da [[melisandre|Melisandre]]. Promette di tornare la prima notte di luna piena.',
        en: '[[jon-snow|Jon]] frees Val and sends her north into the haunted forest on a half-blind garron, to find [[tormund|Tormund]] and offer him and his people shelter south of the Wall. Before she goes, Jon tells Val that her lover [[jarl|Jarl]] was killed by the Wall, not by Jon. Val tells Jon that she has given [[gilly|Gilly]]’s son the milk name Monster, and warns him to keep the boy away from [[melisandre|Melisandre]]. She promises to return on the first night of the full moon.',
      },
    ),
    inBooks(
      [58, 325],
      { it: 'Di ritorno con il popolo libero', en: 'Back with the free folk' },
      {
        it: 'Val ritrova [[tormund|Tormund]] e la sua gente, che molti esploratori esperti non erano riusciti a trovare, e torna con loro a Castello Nero. [[jon-snow|Jon]] la sposta dalla Torre del Re, ora occupata dalla regina [[selyse-baratheon|Selyse]], all’ultimo piano della Torre di Hardin, sorvegliata dal gigante [[wun-weg-wun-dar-wun|Wun Wun]]. Davanti alla regina e alla principessa [[shireen-baratheon|Shireen]], Val si inginocchia, ma quando Selyse si aspetta che i bruti si inginocchino a [[stannis-baratheon|Stannis]], Val le risponde che il popolo libero non lo fa. Val vede il morbo grigio sul viso di Shireen e avverte Jon che la bambina non è pulita e andrebbe uccisa; Jon è grato che gli uomini della regina non l’abbiano sentita.',
        en: 'Val finds [[tormund|Tormund]] and his people where many seasoned rangers have failed, and comes back with them to Castle Black. [[jon-snow|Jon]] moves her from the King’s Tower, now claimed by Queen [[selyse-baratheon|Selyse]], to the top floor of Hardin’s Tower, which the giant [[wun-weg-wun-dar-wun|Wun Wun]] guards. Before the queen and Princess [[shireen-baratheon|Shireen]], Val kneels, but when Selyse expects the wildlings to kneel to [[stannis-baratheon|Stannis]], Val tells her that the free folk do not. Val sees the greyscale on Shireen’s face and warns Jon that the child is unclean and should be killed; Jon is grateful that the queen’s men do not hear.',
      },
    ),
    inBooks(
      [57, 341],
      { it: 'Promessa a un cavaliere', en: 'Promised to a knight' },
      {
        it: 'Una lettera di [[ramsay-snow|Ramsay]] a [[jon-snow|Jon]] reclama anche Val, insieme alla regina e a [[melisandre|Melisandre]]. La regina [[selyse-baratheon|Selyse]] decide che Val sposerà ser [[patrek-of-kings-mountain|Patrek]], un cavaliere invaghito di lei. Jon spiega che tra il popolo libero un uomo deve rapire la propria sposa per dimostrare la sua forza. Poco dopo il gigante [[wun-weg-wun-dar-wun|Wun Wun]], che sorveglia la torre di Val, uccide ser Patrek alla Torre di Hardin.',
        en: 'A letter from [[ramsay-snow|Ramsay]] to [[jon-snow|Jon]] demands Val among those Ramsay wants sent to him, with the queen and [[melisandre|Melisandre]]. Queen [[selyse-baratheon|Selyse]] decides that Val shall marry Ser [[patrek-of-kings-mountain|Patrek]], a knight who is taken with her. Jon explains that a man of the free folk must steal his bride to prove his strength. Soon after, the giant [[wun-weg-wun-dar-wun|Wun Wun]], who guards Val’s tower, kills Ser Patrek at Hardin’s Tower.',
      },
    ),
  ],
  'jarl': [
    inBooks(
      [21, 151],
      { it: 'L’ultimo cucciolo di Val', en: 'Val’s latest pet' },
      {
        it: 'Jarl è nella tenda di [[mance-rayder|Mance Rayder]] quando la banda del [[lord-of-bones|Lord delle Ossa]] vi porta [[jon-snow|Jon Snow]]. Jon scambia il Magnar di Thenn per il re, finché il cantore con il liuto non si rivela Mance. Il re presenta i suoi compagni: sua moglie [[dalla|Dalla]], la sorella di lei [[val|Val]], [[styr|Styr]] e Jarl, l’amante di Val, che Mance chiama l’ultimo cucciolo di lei. Poi Mance chiede di parlare con Jon da solo.',
        en: 'Jarl is in [[mance-rayder|Mance Rayder]]’s tent when the [[lord-of-bones|Lord of Bones]]’s band brings in [[jon-snow|Jon Snow]]. Jon takes the Magnar of Thenn for the king, until the singer with the lute turns out to be Mance. The king introduces his companions: his wife [[dalla|Dalla]], her sister [[val|Val]], [[styr|Styr]] and Jarl, Val’s lover, whom Mance calls her latest pet. Then Mance asks to speak with Jon alone.',
      },
    ),
    inBooks(
      [26, 174],
      { it: 'La caduta', en: 'The fall' },
      {
        it: '[[mance-rayder|Mance]] ha mandato Jarl e [[styr|Styr]] a scalare la Barriera, e con loro [[jon-snow|Jon]], che Jarl tiene d’occhio. In una grotta vicino al muro di ghiaccio Jarl interroga Jon sui castelli lungo la Barriera e capisce subito quando Jon mente sugli uomini di Castello Nero, Forte Orientale e la Torre delle Ombre. Alla Barriera divide i suoi undici uomini in squadre da quattro, e il dodicesimo a salire è lui. I suoi fanno a gara con quelli del Magnar. Alla sesta ora di salita si stacca un blocco di ghiaccio, e Jarl precipita con i tre della sua squadra. Il suo corpo viene ritrovato infilzato su un albero.',
        en: '[[mance-rayder|Mance]] sent Jarl and [[styr|Styr]] to climb the Wall, and with them [[jon-snow|Jon]], whom Jarl keeps a suspicious eye on. In a cave near the Wall, Jarl questions Jon about the castles along it, and is quick to see when Jon lies about the men at Castle Black, Eastwatch and the Shadow Tower. At the Wall he splits his eleven men into teams of four, himself the twelfth climber. His men race the Magnar’s. In the sixth hour of the climb a great piece of ice breaks away, and Jarl falls with the three of his team. His body is found impaled on a tree.',
      },
    ),
  ],
  'small-paul': [
    inBooks(
      [21, 144],
      { it: 'Il corvo del lord comandante', en: 'The Lord Commander’s raven' },
      {
        it: 'Oltre la Barriera, Piccolo Paul va a caccia di un orso vicino al Fiumelatte con [[chett|Chett]] e un altro confratello, senza prenderlo. È uno dei quattordici che tramano con Chett di disertare. A lui spetta uccidere il lord comandante [[jeor-mormont|Jeor Mormont]], con l’aiuto di un altro confratello. Piccolo Paul vuole per sé il corvo di Mormont. Quella notte però comincia a nevicare: nella neve fresca i disertori lascerebbero tracce, e il piano salta. Poco dopo un corno suona tre volte.',
        en: 'Beyond the Wall, Small Paul hunts a bear near the Milkwater with [[chett|Chett]] and another brother, without success. He is one of the fourteen plotting with Chett to desert. His part is to kill Lord Commander [[jeor-mormont|Jeor Mormont]], with another brother’s help. Small Paul wants Mormont’s raven for himself. That night, though, it starts to snow: in fresh snow the deserters would leave tracks, and the plan is ruined. Soon after, a horn sounds three times.',
      },
    ),
    inBooks(
      [21, 162],
      { it: 'Sam sulle spalle', en: 'Carrying Sam' },
      {
        it: 'Nella fuga dal Pugno dei Primi Uomini, [[samwell-tarly|Sam]] crolla nella neve e non ce la fa più. Piccolo Paul se lo carica in spalla e gli chiede un corvo come animale, ma al Pugno sono stati liberati tutti. Lui, Sam e [[grenn|Grenn]] restano indietro rispetto alle torce degli altri. Dalla neve esce un Estraneo in sella a un cavallo morto. Piccolo Paul lo carica con l’ascia, ma la spada dell’Estraneo lo trafigge. Morendo, Piccolo Paul crolla addosso all’Estraneo e gli strappa la spada di mano, e Sam pugnala l’Estraneo con il vetro di drago. Grenn chiude gli occhi a Piccolo Paul.',
        en: 'On the flight from the Fist of the First Men, [[samwell-tarly|Sam]] falls in the snow and cannot go on. Small Paul carries him, and asks Sam for a raven as a pet, but every bird was released at the Fist. He, Sam and [[grenn|Grenn]] fall behind the others’ torches. An Other comes out of the snow on a dead horse. Small Paul charges it with his axe, but the Other’s sword runs him through. Dying, he crashes into the Other and tears the sword from its hands, and Sam stabs it with dragonglass. Grenn closes Small Paul’s eyes.',
      },
    ),
    inBooks(
      [28, 190],
      { it: 'Il morto nella capanna', en: 'The dead man in the hut' },
      {
        it: 'A Whitetree, sulla strada per la Barriera, il cadavere di Piccolo Paul esce dalla neve ed entra nella capanna dove si riparano [[samwell-tarly|Sam]] e [[gilly|Gilly]]. Il pugnale di vetro di drago di Sam si spezza contro la maglia di ferro del morto, che comincia a strangolarlo, finché Sam non gli caccia in bocca un tizzone acceso e il cadavere prende fuoco.',
        en: 'At Whitetree, on the road to the Wall, Small Paul’s corpse comes out of the snow into the hut where [[samwell-tarly|Sam]] and [[gilly|Gilly]] are sheltering. Sam’s dragonglass dagger shatters on the dead man’s mail, and the corpse starts to strangle him, until Sam thrusts a burning stick into its mouth and the corpse goes up in flames.',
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
        it: 'Dirk è tra i sopravvissuti del Pugno dei Primi Uomini che raggiungono la Fortezza di Craster. C’è poco cibo, e [[craster|Craster]] sembra nascondere le sue scorte. Quando muore un ferito, Dirk ne dà la colpa a Craster. I confratelli accusano Craster di non dividere il cibo, finché Craster non si scaglia contro [[clubfoot-karl|Karl Piededuro]]. Allora Dirk taglia la gola a Craster. Il lord comandante [[jeor-mormont|Jeor Mormont]] grida che non c’è crimine peggiore che uccidere un padrone di casa alla sua tavola, e [[ollo-lophand|Ollo Lophand]] pugnala Mormont.',
        en: 'Dirk is among the survivors of the Fist of the First Men who reach Craster’s Keep. There is little food, and [[craster|Craster]] seems to be hiding his stores. When one of the wounded dies, Dirk blames Craster. The brothers accuse Craster of not sharing his food, until he goes for [[clubfoot-karl|Clubfoot Karl]]. Then Dirk slits Craster’s throat. Lord Commander [[jeor-mormont|Jeor Mormont]] cries out that there is no worse crime than murdering a host at his own table, and [[ollo-lophand|Ollo Lophand]] stabs Mormont.',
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
        it: 'Ollo Lophand sopravvive al Pugno dei Primi Uomini e raggiunge la Fortezza di Craster con gli altri. Accudisce i cavalli rimasti, ed è convinto che [[craster|Craster]] nasconda il cibo. Quando Craster si scaglia contro [[clubfoot-karl|Karl Piededuro]], [[dirk|Dirk]] taglia la gola a Craster. Il lord comandante [[jeor-mormont|Jeor Mormont]] grida che non c’è crimine peggiore, e Ollo, armato insieme a un altro confratello, gli impedisce di intervenire. Quando Mormont mette mano al pugnale, Ollo lo pugnala a morte. Poi violenta una delle mogli di Craster.',
        en: 'Ollo Lophand survives the Fist of the First Men and reaches Craster’s Keep with the others. He tends the horses that are left, and he is sure that [[craster|Craster]] is hiding food. When Craster goes for [[clubfoot-karl|Clubfoot Karl]], [[dirk|Dirk]] slits Craster’s throat. Lord Commander [[jeor-mormont|Jeor Mormont]] cries that there is no worse crime, and Ollo, blade drawn with another brother, keeps him from stepping in. When Mormont reaches for his dagger, Ollo stabs him, mortally. Then he rapes one of Craster’s wives.',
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
        it: 'Karl Piededuro sopravvive al Pugno dei Primi Uomini e raggiunge la Fortezza di Craster con gli altri. Si lamenta del cibo che [[craster|Craster]] e le sue mogli danno ai confratelli, e gli altri accusano Craster di nascondere le scorte. Quando la lite si fa più accesa, Craster si scaglia contro Karl, e la rivolta comincia: [[dirk|Dirk]] taglia la gola a Craster, e [[ollo-lophand|Ollo Lophand]] pugnala il lord comandante [[jeor-mormont|Jeor Mormont]]. Nella confusione Karl sta dalla parte di Dirk.',
        en: 'Clubfoot Karl survives the Fist of the First Men and reaches Craster’s Keep with the others. He complains about the food [[craster|Craster]] and his wives give the brothers, and others accuse their host of hiding his stores. As the quarrel grows, Craster goes for Karl, and the mutiny begins: [[dirk|Dirk]] slits Craster’s throat, and [[ollo-lophand|Ollo Lophand]] stabs Lord Commander [[jeor-mormont|Jeor Mormont]]. In the chaos Karl sides with Dirk.',
      },
    ),
  ],
  // The Wall and beyond (#1776): Mag’s first stories.
  'mag-the-mighty': [
    inBooks(
      [40, 208],
      { it: 'Il cancello di Castello Nero', en: 'The gate of Castle Black' },
      {
        it: 'Mag il Possente guida i giganti che marciano con l’esercito di [[mance-rayder|Mance]]. Nell’attacco alla Barriera guida l’assalto al cancello di Castello Nero e strappa la porta esterna di quercia borchiata. Nel tunnel viene colpito da una dozzina di dardi di balestra e trafitto dalle lance, eppure forza la grata di ferro e uccide un confratello. Spezza la schiena all’ultimo difensore, [[donal-noye|Donal Noye]], ma Noye gli pianta la spada in gola. [[jon-snow|Jon]] li trova morti insieme nel tunnel.',
        en: 'Mag the Mighty leads the giants who march with [[mance-rayder|Mance]]’s host. In the attack on the Wall he leads the assault on the gate of Castle Black and tears off its outer door of studded oak. In the tunnel he is struck by a dozen crossbow bolts and stabbed with spears, yet he wrenches at the iron gate and kills a brother. He crushes the spine of the last defender, [[donal-noye|Donal Noye]], but Noye drives his sword into Mag’s throat. [[jon-snow|Jon]] finds the two of them dead together in the tunnel.',
      },
    ),
    onScreen(
      [40, 217],
      { it: 'Re dei giganti', en: 'King of the giants' },
      {
        it: 'Durante l’attacco a Castello Nero un gigante tempesta di pugni il cancello esterno e comincia a sollevarlo. [[grenn|Grenn]] e pochi confratelli tengono contro di lui il cancello interno, e nessuno sopravvive. Il giorno dopo [[mance-rayder|Mance]] chiede a [[jon-snow|Jon]] del gigante che non è più tornato, e dice che si chiamava Mag il Possente, re dei giganti, l’ultimo di una stirpe più antica dei Primi Uomini. Jon risponde che Grenn, che ha fermato Mag, veniva da una fattoria, e i due brindano a entrambi.',
        en: 'During the attack on Castle Black a giant pounds the outer gate with his fists and begins to lift it. [[grenn|Grenn]] and a few brothers hold the inner gate against him, and none of them survives. The next day [[mance-rayder|Mance]] asks [[jon-snow|Jon]] about the giant who never came back, and says the giant was Mag the Mighty, king of the giants, the last of a line older than the First Men. Jon answers that Grenn, who stopped Mag, came from a farm, and they drink to both.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
