import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './media'

/**
 * Season 5 and *A Feast for Crows*: the stories of the characters the fifth
 * stage files (#1834), each at the first episode and the first site chapter
 * by whose end the reader knows all of it, on the earlier seasons' rules
 * (`season-1.chronicle.ts` to `season-4.chronicle.ts`). A returning
 * character's stage-5 stories go in the module that first filed them, so
 * this one holds only the stage's new cast. *A Dance with Dragons* (sites
 * 272–344) waits for stage 6: no book story here is past site 271.
 *
 * The King's Landing cast (#1866) comes first. The show and the books tell
 * Cersei's regency in different scenes, so every story is one medium's. A
 * show story sits at the King's Landing chapter its episode adapts:
 *
 * - Cersei II, 233, for the wake of 41 and Qyburn's Mountain in 43; Cersei's
 *   own 41 sits at Cersei VIII, 262, for the witch;
 * - Cersei IV, 243, for the council of 42;
 * - Cersei III, 238, for the wedding of 43;
 * - Cersei VII, 258, for Loras's arrest of 44;
 * - Cersei X, 269, for the hearing and Margaery's arrest of 46 (the chapter
 *   the episode page's "In the books" list names) and the cells of 47.
 *
 * A story that links the High Sparrow sits at 262 or later, his chapter
 * gate. The books tell Kevan's return as Hand in Cersei I of A Dance with
 * Dragons (326) and the walk of atonement in Cersei II (337), so the show's
 * 48 and 50 are ordered there (#852); Mace's mission to Braavos, which no
 * book tells, sits at 344 with his step. A book story sits at the episode
 * that adapts its chapter: 41 for Cersei I, Cersei II and Jaime I (229, 233,
 * 234), 42 for Jaime II, Cersei IV and Jaime III (242, 243, 253), 43 for
 * Cersei III and V (238, 250), 44 for Cersei VI to VIII and Jaime IV (254,
 * 256, 258, 262), 46 for Cersei IX (265) and 47 for Cersei X (269). The High
 * Sparrow is told by both media; the other eight are the books' alone, so
 * their stories are book stories, the first at the gate. Before 262 the
 * books' High Sparrow is the new High Septon, unnamed and unlinked, and the
 * show's knight in golden armour stays unnamed.
 *
 * Meereen (#1871) is the show's alone: A Feast for Crows has no Meereen
 * chapter, and the books tell this Meereen in A Dance with Dragons. Hizdahr,
 * the group's one new record, opens on screen at 44; the returning cast's
 * Meereen stories sit in their own modules.
 *
 * The Winterfell cast (#1870) follows. The show tells Sansa's road north,
 * her wedding and Stannis's march; the books tell those in A Dance with
 * Dragons (#852), so every Winterfell show story is the show's alone and
 * sits at the chapter its episode page lists: Alayne II, 267, for the Vale
 * and the road of 41 and the inn of 42, which no book tells; Brienne IV,
 * 246, for Brienne and Podrick past Moat Cailin in 43; Reek II, 292, for
 * Sansa and Petyr in 43 and 44, and Reek III, 304, for Roose's rebuke of 43;
 * The Prince of Winterfell, 309, for 43 to 46 at Winterfell; The King's
 * Prize, 314, for Stannis's camp in 47 and A Ghost in Winterfell, 318, for
 * Winterfell in 47; Theon I, 323, for 48 and the leap of 50; The Sacrifice,
 * 334, for Ramsay's raid in 49; and 344, the last, for Shireen's pyre and
 * Stannis's end, as their show deaths are. Petyr's King's Landing scenes of
 * 46 and 47 sit at Cersei X, 269. The book stories are the Vale's: Sansa I,
 * 236, ordered at 41; Alayne I, 249, at 43; Alayne II, 267, at 41, as the
 * chapters' steps are. Walda is told only on screen here: her book gate is
 * Reek III (304), past the stage. Lothor is the books' alone; the chapter
 * synopses never name him, so his stories rest on his own page.
 *
 * The Wall cast (#1869) splits by medium too: the show keeps Jon's command,
 * Stannis's household at Castle Black and Hardhome, the books Sam's voyage
 * with Gilly and Aemon through Braavos to Oldtown. Jon's own book chapters
 * are in A Dance with Dragons, so his only book story here is Samwell I
 * (231). A show story sits at the chapter its episode adapts for the scene:
 *
 * - Jon III of A Dance with Dragons, 282, for Mance's burning in 41;
 * - Jon XII of A Storm of Swords, 223, for the choosing in 42 (Samwell V,
 *   222, for Denys Mallister, at his gate);
 * - Jon II, 279, for 43 and 44 (Samwell I, 231, for Sam's letter in 44);
 * - Samwell IV, 261, for Aemon in 45 and 47; Jon XI, 325, for the alliance
 *   of 45; 314, Stannis's march step, for his household's 45;
 * - Jon XIII, 341, for Hardhome in 48 and the mutiny in 50, at the gates of
 *   Hardhome and of the mutiny steps; Jon XII, 330, for the gate of 49;
 * - Samwell I, 231, for Sam and Gilly's 50, at their steps.
 *
 * Stannis's household on the march (Davos and Melisandre at 47 and 49,
 * Shireen at 49, Selyse at 49 and 50, Melisandre at 50) is the Wall group's
 * too, left to it by the Winterfell writer (#1870); Stannis's own 47, 49
 * and 50 are Winterfell's. They sit where his do: 314 for 47, The King's
 * Prize, and 344 for 49 and 50, the chapter of the show's deaths.
 *
 * A book story sits at the episode that adapts its chapter, or at the step
 * it tells: 41 for the prologue (226) and Cat of the Canals (260), 42 for
 * Samwell I (Jon's and Aemon's, 231) and Samwell III (252), 43 for Samwell
 * II (241), 47 for Samwell IV (261), 50 for Sam's and Gilly's Samwell I and
 * for Samwell V (271). The show's Hardhome names neither the Lord of Bones
 * nor the giant, the Thenn, the wildling woman or the White Walkers' leader,
 * whose names no spoken line of the season gives.
 *
 * The Dorne cast (#1867) follows. The show sends Jaime and Bronn to the
 * Water Gardens and gives the plot to Ellaria and the Sand Snakes; the books
 * give it to Arianne, Arys Oakheart and Gerold Dayne. No scene is told the
 * same way, so every story is one medium's. A show story sits at the Dorne
 * chapter its episode adapts (the episode pages' "In the books" lists):
 *
 * - The Captain of Guards, 228, for Ellaria's 42; Jaime's and Bronn's 42 sit
 *   at Jaime II, 242, with Bronn's Dorne step;
 * - The Soiled Knight, 239, for 44;
 * - The Queenmaker, 247, for 46, with the captures;
 * - The Princess in the Tower, 266, for 47;
 * - The Watcher of A Dance with Dragons, 310, for 49, with Myrcella's and
 *   Trystane's steps (#852);
 * - 344, Myrcella's show death step, for the stories of 50 that tell it.
 *
 * A book story sits at the episode that adapts its chapter: 42 for The
 * Captain of Guards and The Soiled Knight, 46 for The Queenmaker, 49 for The
 * Princess in the Tower. A character's first story sits at the character's
 * own gate (Doran and Obara 44 / 228, Areo 46 / 228), so a book story there
 * links no one the show opens later. Nym, Arianne and Gerold Dayne are the
 * books' alone, and so are Tyene's stories (her show side opens at 63,
 * #2599): the show stories leave the two Sand Snakes unnamed.
 *
 * The Riverlands and Iron Islands cast (#1873) is the books' alone here:
 * season 5 shows none of Brienne's search, Jaime at Riverrun or the
 * kingsmoot, whose show scenes come in season 6, and the show's Brienne and
 * Jaime of season 5 are the Winterfell and Dorne stories. A book story sits
 * at the season-5 episode that lists its chapter: 41 for Jaime I (234), 42
 * for Jaime II and III (242, 253), 43 for Brienne I, III and IV (230, 240,
 * 246). Elsewhere it takes the pair the records' dated steps give the
 * chapter (#1849): 43 for Brienne II (235) and The Kraken's Daughter (237),
 * before Cersei III's 238; 44 for Jaime IV and Brienne VI (256, 257), by
 * Cersei VII's 258; 55, Aeron's gate and Euron's, for The Prophet, The Iron
 * Captain, The Drowned Man and The Reaver (227, 244, 245, 255); 57, "The
 * Broken Man", for Brienne V and Jaime V (251, 259); 58, "No One", for Jaime
 * VI, Brienne VIII and Jaime VII (264, 268, 270). A death step keeps its own
 * pair, and so does the story that tells it: 37 for Rorge (263) and Biter
 * (268), 38 for Vargo Hoat (253), 70 for Beric (268). Brienne VII (263)
 * takes Rorge's 37. Hyle Hunt and Nimble Dick open at their gate, 42 / 240.
 * Euron is named at 244: Aeron's 227 calls him another of Aeron's brothers,
 * and Asha's 237, ordered at 43, names neither the brother nor Aeron, whose
 * record opens at episode 55.
 */
export const season5Chronicles = {
  // King’s Landing (#1866).
  'high-sparrow': [
    onScreen(
      [43, 262, 'two-queens'],
      { it: 'Pane per i poveri', en: 'Bread for the poor' },
      {
        it: 'L’Alto Passero guida i passeri. I suoi seguaci irrompono in un bordello, trovano l’Alto Septon con delle prostitute vestite come i Sette e lo fanno sfilare nudo per le strade, proclamandolo peccatore. L’Alto Septon vuole che il concilio ristretto faccia arrestare i passeri e giustiziare il loro capo. Invece la regina madre, [[cersei-lannister|Cersei]], va a incontrare l’Alto Passero, e trova un uomo umile e scalzo che serve cibo ai poveri. Lui non nasconde ciò che hanno fatto i passeri. Cersei gli dice che non sarà punito, e che in cella è finito l’Alto Septon, cosa che sorprende l’Alto Passero.',
        en: 'The High Sparrow leads the sparrows. His followers burst into a brothel, find the High Septon with prostitutes dressed as the Seven and march him naked through the streets, proclaiming him a sinner. The High Septon wants the small council to arrest the sparrows and execute their leader. Instead the queen mother, [[cersei-lannister|Cersei]], comes to meet the High Sparrow, and finds a humble, barefoot man serving food to the poor. He does not hide what the sparrows did. Cersei tells him that he will not be punished, and that it is the High Septon who has been locked up, which surprises the High Sparrow.',
      },
    ),
    onScreen(
      [44, 262],
      { it: 'Il Credo Militante', en: 'The Faith Militant' },
      {
        it: 'Grazie a [[cersei-lannister|Cersei]] l’Alto Passero è stato eletto Alto Septon. Cersei gli dice che la guerra ha bruciato templi e lasciato uomini santi morti per le strade, e l’Alto Passero conviene che in guerra gli uomini obbediscono alla spada più che agli dèi. Cersei si offre di far riarmare dal re il Credo Militante, sciolto dai Targaryen molto tempo prima, e gli parla di un grande peccatore protetto dall’oro e dal potere. L’Alto Passero risponde che il Padre lo giudicherà con giustizia. Il Credo Militante arresta [[loras-tyrell|Loras Tyrell]] e respinge re [[tommen-baratheon|Tommen]] davanti al tempio mentre l’Alto Passero prega.',
        en: 'Through [[cersei-lannister|Cersei]]’s influence the High Sparrow has been elected High Septon. Cersei tells him that the war has burned septs and left holy men dead in the streets, and the High Sparrow agrees that war makes men obey the sword more than the gods. Cersei offers to have the king let the Faith Militant, disbanded by the Targaryens long ago, arm again, and speaks of a great sinner shielded by gold and power. The High Sparrow answers that the Father will judge him justly. The Faith Militant take [[loras-tyrell|Loras Tyrell]], and turn back King [[tommen-baratheon|Tommen]] at the sept while the High Sparrow prays.',
      },
    ),
    onScreen(
      [46, 269, 'the-birthmark'],
      { it: 'Un’inchiesta sacra', en: 'A holy inquest' },
      {
        it: 'L’Alto Passero tiene un’udienza sulle accuse contro [[loras-tyrell|Loras Tyrell]]. Interroga prima Loras, che le nega, poi la sorella [[margaery-tyrell|Margaery]], che dice di non saperne nulla. Poi chiama Olyvar, che conferma le accuse, racconta che una volta Margaery lo sorprese con Loras e descrive una voglia a forma di Dorne sul corpo di Loras. L’Alto Passero lo giudica sufficiente per un’inchiesta sacra e fa arrestare Loras in vista dell’inchiesta. Poiché Margaery ha testimoniato il falso davanti agli dèi, fa arrestare anche lei.',
        en: 'The High Sparrow holds a hearing on the charges against [[loras-tyrell|Loras Tyrell]]. He questions Loras first, who denies them, then Loras’s sister [[margaery-tyrell|Margaery]], who says she knows nothing. Then he calls in Olyvar, who confirms the charges, says Margaery once walked in on Loras and him, and describes a birthmark on Loras shaped like Dorne. The High Sparrow judges this enough for a holy inquest and orders Loras held for the inquest. Because Margaery bore false witness before the gods, he has her arrested too.',
      },
    ),
    onScreen(
      [47, 269],
      { it: 'La regina madre in custodia', en: 'The queen mother in custody' },
      {
        it: '[[olenna-tyrell|Olenna Tyrell]] pretende che l’Alto Passero liberi i nipoti, [[loras-tyrell|Loras]] e [[margaery-tyrell|Margaery]]. Lui rifiuta: le leggi degli dèi devono valere per tutti allo stesso modo. Olenna non riesce a comprarlo, e quando minaccia di fermare il cibo dei Tyrell, l’Alto Passero le dice di pensare a che cosa accade quando i molti smettono di temere i pochi. Poi [[cersei-lannister|Cersei]] lo raggiunge in una cappella più antica del Grande Tempio di Baelor per parlare del processo a Margaery. L’Alto Passero rivolge il discorso contro Cersei, entra fratello [[lancel-lannister|Lancel]], e l’Alto Passero fa prendere in custodia la regina madre da alcune septa.',
        en: '[[olenna-tyrell|Olenna Tyrell]] demands that the High Sparrow free her grandchildren, [[loras-tyrell|Loras]] and [[margaery-tyrell|Margaery]]. He refuses: the gods’ laws must apply to everyone alike. Olenna cannot buy him, and when she threatens to stop the Tyrells’ food, he tells her to think about what happens when the many stop fearing the few. Then [[cersei-lannister|Cersei]] comes to him in a chapel older than the Great Sept to talk about Margaery’s trial. The High Sparrow turns the talk on Cersei, Brother [[lancel-lannister|Lancel]] steps in, and the High Sparrow has septas take the queen mother into custody.',
      },
    ),
    onScreen(
      [50, 326],
      { it: 'La confessione', en: 'The confession' },
      {
        it: 'Dalla cella, [[cersei-lannister|Cersei]] viene portata davanti all’Alto Passero a confessare i suoi peccati. Confessa di essere stata l’amante del cugino [[lancel-lannister|Lancel]], ma nega di esserlo stata del fratello [[jaime-lannister|Jaime]]. Cersei implora di poter tornare alla Fortezza Rossa a vedere il figlio, [[tommen-baratheon|Tommen]]. L’Alto Passero glielo concede, ma le dice che ci sarà comunque un processo per accertare la verità sulle accuse che nega: incesto e assassinio di un re.',
        en: 'From her cell, [[cersei-lannister|Cersei]] is brought before the High Sparrow to confess her sins. She confesses that she lay with her cousin [[lancel-lannister|Lancel]], but denies lying with her brother [[jaime-lannister|Jaime]]. Cersei begs to be allowed to go back to the Red Keep to see her son, [[tommen-baratheon|Tommen]]. The High Sparrow grants it, but tells her there will still be a trial to find the truth of the charges she denies: incest and the murder of a king.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Sette giudici', en: 'Seven judges' },
      {
        it: 'L’Alto Passero, ora Alto Septon, permette a [[cersei-lannister|Cersei]] di far visita a [[margaery-tyrell|Margaery]] in cella. Poi, nelle profondità sotto il tempio, le dice che sette giudici processeranno Margaery e le sue cugine, come faceva la Fede prima che un re Targaryen le togliesse quel potere. Si rifiuta di consegnarle [[osney-kettleblack|Osney Kettleblack]], incatenato e frustato: più usavano la frusta, dice l’Alto Passero, più la storia di Osney cambiava. Quando chiedono a Osney se abbia conosciuto la regina, Osney indica Cersei, e confessa che è stata lei a ordinargli di uccidere il vecchio Alto Septon. Cersei fugge, ma alcune septa la raggiungono.',
        en: 'The High Sparrow, now High Septon, lets [[cersei-lannister|Cersei]] visit [[margaery-tyrell|Margaery]] in her cell. Then, deep beneath the sept, he tells Cersei that seven judges will try Margaery and her cousins, as the Faith did before a Targaryen king took that power away. He refuses to hand over [[osney-kettleblack|Osney Kettleblack]], chained and whipped: the more the scourge was used, the High Sparrow says, the more Osney’s story changed. Asked now whether he has known the queen, Osney points at Cersei, and confesses that she ordered him to kill the old High Septon. When Cersei runs, septas catch her.',
      },
    ),
    // The sixth stage, King’s Landing (#1972).
    onScreen(
      [51, 344, 'the-septas-hand'],
      { it: 'Sulla buona strada', en: 'On the right path' },
      {
        it: 'L’Alto Passero visita [[margaery-tyrell|Margaery]] in cella proprio mentre la septa [[unella|Unella]] fa per colpirla. Ferma Unella, la manda dagli altri ospiti della Fede e ammette che a volte la septa spinge troppo in là la sua devozione. Margaery chiede del fratello, [[loras-tyrell|Loras]], ma l’Alto Passero le risponde che prima deve confessare. Quando lei concede che nessuno è senza peccato, lui le dice che è sulla buona strada, ma che ne ha ancora molta da fare.',
        en: 'The High Sparrow visits [[margaery-tyrell|Margaery]] in her cell just as Septa [[unella|Unella]] moves to strike her. He stops Unella, sends her to the Faith’s other guests and admits that the septa sometimes takes her devotion too far. Margaery asks about her brother, [[loras-tyrell|Loras]], but the High Sparrow says she must confess first. When she grants that no one is without sin, he tells her she is on the right path, but still has a long way to go.',
      },
    ),
    onScreen(
      [52, 344, 'a-threat-in-the-sept'],
      { it: 'Molti e senza nome', en: 'Many and nameless' },
      {
        it: 'L’Alto Passero entra nel Grande Tempio durante il funerale di [[myrcella-baratheon|Myrcella]]. Ser [[jaime-lannister|Jaime]] lo minaccia, chiedendogli perché [[cersei-lannister|Cersei]] debba essere punita per i suoi peccati quando Jaime ha ucciso il re che aveva giurato di proteggere. L’Alto Passero non mostra paura di morire. Se Jaime lo ucciderà, dice, molti passeri moriranno combattendo, e non avrà importanza: da soli non hanno né nome né potere, ma insieme possono rovesciare un impero.',
        en: 'The High Sparrow enters the Great Sept during [[myrcella-baratheon|Myrcella]]’s funeral. Ser [[jaime-lannister|Jaime]] threatens him, asking why [[cersei-lannister|Cersei]] should be punished for her sins when Jaime killed the king he swore to protect. The High Sparrow shows no fear of death. If Jaime kills him, he says, many sparrows will die fighting, and it will not matter: they have no names and no power alone, but together they can overthrow an empire.',
      },
    ),
    onScreen(
      [53, 344, 'the-will-of-the-seven'],
      { it: 'L’amore della Madre', en: 'The love of the Mother' },
      {
        it: 'Re [[tommen-baratheon|Tommen]] arriva con la Guardia reale a pretendere che la madre, [[cersei-lannister|Cersei]], possa visitare la tomba di [[myrcella-baratheon|Myrcella]] nel Grande Tempio. L’Alto Passero rifiuta: Cersei non è stata assolta dalle altre accuse. Ammira l’amore di Cersei per il figlio, dice, che è l’amore della Madre, ed esegue soltanto la volontà dei Sette. Esorta Tommen a cercarne la saggezza, e gli dice che i Sette hanno agito attraverso il nonno e la madre di Tommen, che lo sapessero o no.',
        en: 'King [[tommen-baratheon|Tommen]] comes with his Kingsguard to demand that his mother, [[cersei-lannister|Cersei]], may visit [[myrcella-baratheon|Myrcella]]’s resting place in the Great Sept. The High Sparrow refuses: Cersei has not been cleared of the other charges. He admires Cersei’s love for her son, he says, which is the love of the Mother, and he only carries out the will of the Seven. He urges Tommen to seek their wisdom, and tells him that the Seven have worked through Tommen’s grandfather and mother, whether or not they knew it.',
      },
    ),
    onScreen(
      [54, 344, 'the-cobblers-story'],
      { it: 'Il calzolaio', en: 'The cobbler' },
      {
        it: 'L’Alto Passero chiede a [[margaery-tyrell|Margaery]] che cosa farebbe se la lasciasse andare. Rispetta il suo amore per la famiglia, ma le dice che l’attaccamento porta al peccato. Le racconta la propria giovinezza da calzolaio, tra vino e donne, finché una mattina, tra gli ospiti ubriachi, vide quanto era vuota la sua vita e la dedicò ai poveri. Margaery riconosce il Libro dello Sconosciuto, che la septa [[unella|Unella]] le legge spesso, e lui ride: Unella legge alle persone senza mai parlare con loro. Le permette di visitare [[loras-tyrell|Loras]].',
        en: 'The High Sparrow asks [[margaery-tyrell|Margaery]] what she would do if he let her go. He respects her love for her family, but tells her that attachment leads to sin. He tells her of his own youth as a cobbler, drinking and whoring, until one morning, among his drunken guests, he saw how empty his life was and gave it to the poor. Margaery recognises The Book of the Stranger, which Septa [[unella|Unella]] reads at her, and he laughs that Unella reads at people, not to them. He lets Margaery visit [[loras-tyrell|Loras]].',
      },
    ),
    onScreen(
      [56, 326],
      { it: 'Due pilastri', en: 'Two pillars' },
      {
        it: 'L’Alto Passero permette a re [[tommen-baratheon|Tommen]] di vedere [[margaery-tyrell|Margaery]] in cella. Il giorno della camminata dell’espiazione di Margaery, l’esercito dei Tyrell circonda il Grande Tempio, e ser [[jaime-lannister|Jaime]] pretende che l’Alto Passero liberi Margaery e [[loras-tyrell|Loras]]. L’Alto Passero risponde che ogni passero desidera morire al servizio degli dèi, poi dichiara che non ci sarà nessuna camminata: Margaery ha espiato portando un’altra anima alla Fede. Tommen esce dal tempio e si mette al suo fianco, la folla esulta, e la Corona e la Fede vengono proclamate unite.',
        en: 'The High Sparrow lets King [[tommen-baratheon|Tommen]] see [[margaery-tyrell|Margaery]] in her cell. On the day of her walk of atonement, the Tyrell army surrounds the Great Sept, and Ser [[jaime-lannister|Jaime]] demands that the High Sparrow free Margaery and [[loras-tyrell|Loras]]. The High Sparrow answers that every sparrow longs to die serving the gods, then declares that there will be no walk: Margaery has atoned by bringing another into the Faith. Tommen steps out of the sept to stand beside him, the crowd cheers, and the crown and the Faith are proclaimed united.',
      },
    ),
    onScreen(
      [57, 344],
      { it: 'Un erede per il re', en: 'An heir for the king' },
      {
        it: 'L’Alto Passero trova [[margaery-tyrell|Margaery]] che legge La Stella a Sette Punte nel tempio, un passo sulla misericordia della Madre. Lei gli dice che un tempo provava pietà per i poveri anziché amarli. Lui le chiede perché non abbia diviso il letto con re [[tommen-baratheon|Tommen]], e quando Margaery dice che il desiderio non la muove più, risponde che il desiderio non serve: lei ha il dovere di dare un erede al re. Aggiunge che la nonna di Margaery, [[olenna-tyrell|Olenna]], una donna notevole, è anche una peccatrice impenitente.',
        en: 'The High Sparrow finds [[margaery-tyrell|Margaery]] reading The Seven-Pointed Star in the sept, a passage on the Mother’s mercy. She tells him that she once pitied the poor rather than loved them. He asks why she has not shared King [[tommen-baratheon|Tommen]]’s bed, and when she says desire no longer moves her, he answers that desire is not needed: she has a duty to give the king an heir. He adds that her grandmother, [[olenna-tyrell|Olenna]], a remarkable woman, is also an unrepentant sinner.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'L’ultimo processo', en: 'The last trial' },
      {
        it: 'Nel Grande Tempio l’Alto Passero ascolta [[loras-tyrell|Loras]], che confessa, rinuncia al proprio nome e ad Alto Giardino, e chiede di servire la Fede. I passeri gli incidono sulla fronte la stella a sette punte. L’Alto Passero dice a [[margaery-tyrell|Margaery]] di aver promesso di liberare Loras solo dopo il processo di [[cersei-lannister|Cersei]]. Manda fratello [[lancel-lannister|Lancel]] a prendere Cersei, che non ha lasciato la Fortezza Rossa. Margaery avverte che è una trappola, ma l’Alto Passero non la ascolta. L’altofuoco sfonda il pavimento e lo brucia dov’è.',
        en: 'In the Great Sept the High Sparrow hears [[loras-tyrell|Loras]], who confesses, renounces his name and Highgarden, and asks to serve the Faith. The sparrows carve the seven-pointed star into his forehead. The High Sparrow tells [[margaery-tyrell|Margaery]] that he promised only to release Loras after [[cersei-lannister|Cersei]]’s trial. He sends Brother [[lancel-lannister|Lancel]] to fetch Cersei, who has not left the Red Keep. Margaery warns that it is a trap, but the High Sparrow will not listen. Wildfire bursts through the floor and burns him where he stands.',
      },
    ),
    inBooks(
      [56, 326],
      { it: 'La regina confessa', en: 'The queen confesses' },
      {
        it: '[[cersei-lannister|Cersei]], prigioniera della Fede, chiede di confessarsi. Davanti all’Alto Passero, ora Alto Septon, dice di essere andata a letto con il cugino [[lancel-lannister|Lancel]] e con i fratelli Kettleblack, sostenendo di averlo fatto per conquistarsi uomini che le servivano per il bene dei figli. Nega il resto, e chiama l’accusa di incesto una menzogna diffusa da [[stannis-baratheon|Stannis]], cosa che piace a una Fede ansiosa di condannare il dio rosso di Stannis. L’Alto Passero intende comunque processarla: decideranno gli dèi, con un processo davanti alla Fede o con un processo per combattimento, in cui un cavaliere della Guardia reale sarà il suo campione. Le concede visite, e arriva lo zio [[kevan-lannister|Kevan]].',
        en: '[[cersei-lannister|Cersei]], held by the Faith, asks to confess. Before the High Sparrow, now High Septon, she says she lay with her cousin [[lancel-lannister|Lancel]] and with the Kettleblack brothers, claiming she did it to win men she needed for her children’s sake. She denies the rest, and calls the charge of incest a lie spread by [[stannis-baratheon|Stannis]], which pleases a Faith eager to condemn Stannis’s red god. The High Sparrow still means to try her: the gods will decide, at a trial before the Faith or a trial by combat with a knight of the Kingsguard as her champion. He allows her visitors, and her uncle [[kevan-lannister|Kevan]] comes.',
      },
    ),
  ],
  'osney-kettleblack': [
    inBooks(
      [42, 243],
      { it: 'Due compiti', en: 'Two tasks' },
      {
        it: 'Osney Kettleblack è un fratello di ser [[osmund-kettleblack|Osmund]] della Guardia reale. [[cersei-lannister|Cersei]] lo manda a chiamare e lo lusinga con l’offerta di un mantello bianco, e di nuovo del proprio letto, se porterà a termine due compiti. Prima dovrà sedurre la [[margaery-tyrell|regina Margaery]], e portarla a letto se ci riesce, perché Cersei possa farla mettere a morte secondo la legge. Poi, mandato alla Barriera come per punizione, dovrà guidarvi un gruppo di uomini a uccidere [[jon-snow|Jon Snow]]. Cersei promette che non dovranno restare nei Guardiani della notte, e che Osney avrà un titolo di lord.',
        en: 'Osney Kettleblack is a brother of Ser [[osmund-kettleblack|Osmund]] of the Kingsguard. [[cersei-lannister|Cersei]] sends for Osney and flatters him with the offer of a white cloak, and of her bed again, if he carries out two tasks. First he must seduce [[margaery-tyrell|Queen Margaery]], and bed her if he can, so that Cersei can have Margaery lawfully put to death. Then, sent to the Wall as if in punishment, he must lead a band of men there to kill [[jon-snow|Jon Snow]]. Cersei promises that they will not have to stay in the Watch, and that Osney will have a lordship.',
      },
    ),
    inBooks(
      [46, 265],
      {
        it: 'Una bugia con un po’ di verità',
        en: 'A lie with some truth in it',
      },
      {
        it: '[[cersei-lannister|Cersei]] fa l’ultima mossa del suo piano contro [[margaery-tyrell|Margaery]]. Ordina a Osney di presentarsi all’Alto Septon e di confessare il peccato di essere andato a letto con Margaery e con le cugine [[elinor-tyrell|Elinor]] e [[megga-tyrell|Megga]]. Osney accetta, ma osserva che le bugie migliori contengono un po’ di verità, per dar loro sapore. Così Cersei gli si concede.',
        en: '[[cersei-lannister|Cersei]] makes the last move of her plan against [[margaery-tyrell|Margaery]]. She commands Osney to go before the High Septon and confess the sin of bedding Margaery and her cousins [[elinor-tyrell|Elinor]] and [[megga-tyrell|Megga]]. Osney agrees, but remarks that the best lies hold some truth, to give them flavour. So Cersei lets him have his way with her.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Sotto la frusta', en: 'Under the scourge' },
      {
        it: 'Osney ha confessato alla Fede, che lo tiene in una cella, incatenato al soffitto e frustato senza pietà. [[cersei-lannister|Cersei]] chiede che le venga consegnato, ma l’[[high-sparrow|Alto Passero]] rifiuta. Sotto la frusta la storia di Osney è cambiata: ora dice di non aver mai toccato [[margaery-tyrell|Margaery]]. Quando chiedono a Osney se abbia conosciuto la regina, Osney indica Cersei. Confessa anche che è stata Cersei a ordinargli di uccidere il vecchio Alto Septon.',
        en: 'Osney has confessed to the Faith, which holds him in a cell, chained to its ceiling and brutally whipped. [[cersei-lannister|Cersei]] asks to have him released to her, but the [[high-sparrow|High Sparrow]] refuses. Under the scourge Osney’s story has changed: he now says he never touched [[margaery-tyrell|Margaery]]. Asked whether he has known the queen, Osney points at Cersei. He also confesses that Cersei ordered him to kill the old High Septon.',
      },
    ),
  ],
  'aurane-waters': [
    inBooks(
      [42, 243],
      { it: 'Grande ammiraglio', en: 'Grand admiral' },
      {
        it: 'Aurane Waters, il Bastardo di Driftmark, entra nel nuovo concilio ristretto di [[cersei-lannister|Cersei]]. Cersei dà a ogni carica un titolo preso dalle Città Libere, e Aurane diventa il suo grande ammiraglio, il maestro delle navi. Il concilio rifiuta qualunque patto con gli uomini di ferro. Aurane avrà invece una flotta di nuovi dromoni, e Cersei trova il denaro rinviando i debiti della corona verso la Fede e la Banca di Ferro di Braavos, nonostante l’avvertimento di [[pycelle|Pycelle]].',
        en: 'Aurane Waters, the Bastard of Driftmark, joins [[cersei-lannister|Cersei]]’s new small council. Cersei gives each post a title from the Free Cities, and Aurane becomes her grand admiral, the master of ships. The council refuses any pact with the ironborn. Aurane will have his fleet of new dromonds instead, and Cersei finds the coin for it by putting off the crown’s debts to the Faith and to the Iron Bank of Braavos, over [[pycelle|Pycelle]]’s warning.',
      },
    ),
    inBooks(
      [44, 262, 'the-assault-on-dragonstone'],
      {
        it: 'Migliaia di morti nell’assalto',
        en: 'Thousands dead in the assault',
      },
      {
        it: 'Lord Aurane torna da Roccia del Drago con una notizia per [[cersei-lannister|Cersei]]: la fortezza è caduta. Ser [[loras-tyrell|Loras Tyrell]] è stato ferito gravemente durante l’assalto, colpito dall’olio bollente versato dalle mura, e sta morendo. Aurane accusa Loras di aver trasformato l’attacco in un massacro: migliaia di soldati della corona sono morti nell’assalto al mastio, molti di loro cavalieri e lord. Cersei, euforica, porta lei stessa la notizia a [[margaery-tyrell|Margaery]].',
        en: 'Lord Aurane comes back from Dragonstone with news for [[cersei-lannister|Cersei]]: the fortress has fallen. Ser [[loras-tyrell|Loras Tyrell]] was grievously wounded in the assault, with boiling oil poured on him from the walls, and lies dying. Aurane blames Loras for turning the attack into a massacre: thousands of the crown’s soldiers died storming the keep, many of them knights and lords. Cersei, delighted, carries the news to [[margaery-tyrell|Margaery]] herself.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'La flotta salpa', en: 'The fleet sails' },
      {
        it: 'Quando la Fede imprigiona [[margaery-tyrell|Margaery]], Aurane chiede a [[cersei-lannister|Cersei]] il permesso di varare i suoi nuovi dromoni, nel caso il padre di Margaery, [[mace-tyrell|Mace Tyrell]], marci su Approdo del Re per liberarla. Cersei acconsente. Poi la Fede imprigiona anche Cersei. [[qyburn|Qyburn]] le porta la notizia che Aurane ha preso il mare con la flotta reale e se n’è andato, forse per unirsi a [[stannis-baratheon|Stannis Baratheon]].',
        en: 'When the Faith imprisons [[margaery-tyrell|Margaery]], Aurane asks [[cersei-lannister|Cersei]] for leave to launch his new dromonds, in case Margaery’s father [[mace-tyrell|Mace Tyrell]] marches on King’s Landing to free her. Cersei agrees. Then the Faith imprisons Cersei as well. [[qyburn|Qyburn]] brings her word that Aurane has taken the royal fleet out to sea and sailed away, perhaps to join [[stannis-baratheon|Stannis Baratheon]].',
      },
    ),
  ],
  'orton-merryweather': [
    inBooks(
      [42, 243],
      { it: 'Il giustiziere', en: 'The justiciar' },
      {
        it: 'Lord Orton Merryweather, marito di [[taena-merryweather|Taena]], è uno degli uomini che [[cersei-lannister|Cersei]] sceglie per il suo nuovo concilio ristretto. Lei vuole uomini che giudica docili e leali, e dà a ogni carica un titolo preso dalle Città Libere, perché nessuno sieda accanto a lei come maestro. Orton diventa il suo giustiziere, il maestro delle leggi, accanto ad [[aurane-waters|Aurane Waters]] grande ammiraglio e a [[harys-swyft|Harys Swift]] Primo Cavaliere.',
        en: 'Lord Orton Merryweather, husband of [[taena-merryweather|Taena]], is one of the men [[cersei-lannister|Cersei]] chooses for her new small council. She wants men she thinks meek and loyal, and gives each post a title from the Free Cities, so that no one sits with her as a master. Orton becomes her justiciar, the master of laws, beside [[aurane-waters|Aurane Waters]] as grand admiral and [[harys-swyft|Harys Swyft]] as Hand.',
      },
    ),
    inBooks(
      [46, 265],
      { it: 'Primo Cavaliere a cena', en: 'Hand at dinner' },
      {
        it: 'Su richiesta di [[cersei-lannister|Cersei]], Orton e la moglie [[taena-merryweather|Taena]] portano a cena il [[blue-bard|Bardo Blu]], il cantore preferito di [[margaery-tyrell|Margaery]]. Durante il pasto Cersei nomina [[harys-swyft|Harys Swift]] lord tesoriere e offre a Orton la carica di Primo Cavaliere, rimasta vacante. Orton accetta, ma per tutta la cena è visibilmente a disagio, soprattutto con il cantore a tavola.',
        en: 'At [[cersei-lannister|Cersei]]’s request, Orton and his wife [[taena-merryweather|Taena]] bring the [[blue-bard|Blue Bard]], [[margaery-tyrell|Margaery]]’s favourite singer, to dinner. During the meal Cersei makes [[harys-swyft|Harys Swyft]] lord treasurer, and offers the Hand, now empty, to Orton. Orton accepts, but he is plainly uneasy through the dinner, above all with the singer at the table.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Un processo della Fede', en: 'A trial by the Faith' },
      {
        it: 'Quando una septa annuncia alla corte che la Fede ha imprigionato [[margaery-tyrell|Margaery]], Orton osserva che l’Alto Septon potrebbe voler processare personalmente la giovane regina, come faceva la Fede un tempo. [[cersei-lannister|Cersei]] spera che Orton abbia ragione. Ma poi la Fede imprigiona anche Cersei, e [[qyburn|Qyburn]] le porta la notizia che Orton e la moglie [[taena-merryweather|Taena]] sono fuggiti da corte.',
        en: 'When a septa tells the court that the Faith has imprisoned [[margaery-tyrell|Margaery]], Orton remarks that the High Septon may want to try the young queen himself, as the Faith did in the old days. [[cersei-lannister|Cersei]] hopes Orton is right. But the Faith then imprisons Cersei too, and [[qyburn|Qyburn]] brings her word that Orton and his wife [[taena-merryweather|Taena]] have fled the court.',
      },
    ),
  ],
  'harys-swyft': [
    inBooks(
      [42, 243],
      { it: 'Uno scudo contro Kevan', en: 'A shield against Kevan' },
      {
        it: 'Ser Harys Swift è il suocero di [[kevan-lannister|Kevan]], lo zio di [[cersei-lannister|Cersei]]. Cersei nomina Harys suo Primo Cavaliere nel nuovo concilio ristretto, un concilio di uomini che giudica docili e leali. Considera quella scelta uno scudo contro qualunque minaccia possa venire da Kevan. Harys è nel concilio, con [[orton-merryweather|Orton Merryweather]] e [[aurane-waters|Aurane Waters]], quando Cersei decide di rinviare i debiti della corona verso la Fede e la Banca di Ferro, nonostante l’avvertimento di [[pycelle|Pycelle]].',
        en: 'Ser Harys Swyft is the father-in-law of [[cersei-lannister|Cersei]]’s uncle [[kevan-lannister|Kevan]]. Cersei names Harys her Hand on her new small council, a council of men she thinks meek and loyal. She sees the choice as a shield against any threat Kevan might pose. Harys is on the council, with [[orton-merryweather|Orton Merryweather]] and [[aurane-waters|Aurane Waters]], when Cersei decides to put off the crown’s debts to the Faith and to the Iron Bank, over [[pycelle|Pycelle]]’s warning.',
      },
    ),
    inBooks(
      [46, 265],
      { it: 'Lord tesoriere', en: 'Lord treasurer' },
      {
        it: '[[gyles-rosby|Lord Gyles Rosby]], il maestro del conio, è morto, e [[cersei-lannister|Cersei]] fa annunciare a Pycelle che Gyles ha lasciato alla Corona tutte le sue terre e le sue rendite. A una cena con [[orton-merryweather|Orton Merryweather]] e [[taena-merryweather|Taena]], Cersei retrocede Harys da Primo Cavaliere a lord tesoriere. Rimasta vacante la carica di Primo Cavaliere, la offre a Orton, che accetta.',
        en: '[[gyles-rosby|Lord Gyles Rosby]], the master of coin, has died, and [[cersei-lannister|Cersei]] has Pycelle announce that Gyles left all his lands and incomes to the Crown. At a dinner with [[orton-merryweather|Orton Merryweather]] and [[taena-merryweather|Taena]], Cersei demotes Harys from Hand to lord treasurer. With the Hand now empty, she offers it to Orton, who accepts.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'Governare senza la regina', en: 'Governing without the queen' },
      {
        it: 'La Fede imprigiona [[cersei-lannister|Cersei]] nel Grande Tempio di Baelor. In sua assenza il regno è governato da Harys e dal Gran Maestro [[pycelle|Pycelle]]. I due rimuovono il comandante che Cersei aveva dato alle cappe dorate, escludono [[qyburn|Qyburn]] dal concilio ristretto e mandano a chiamare lo zio di Cersei, [[kevan-lannister|Kevan]], perché assuma la reggenza. È Qyburn a portare la notizia a Cersei, in cella.',
        en: 'The Faith imprisons [[cersei-lannister|Cersei]] in the Great Sept. In her absence the realm is governed by Harys and Grand Maester [[pycelle|Pycelle]]. The two remove the commander Cersei gave the gold cloaks, put [[qyburn|Qyburn]] off the small council and send for her uncle [[kevan-lannister|Kevan]] to take over the regency. Qyburn brings Cersei the news in her cell.',
      },
    ),
    // The sixth stage, King’s Landing (#1972).
    inBooks(
      [60, 344],
      { it: 'Un tesoro vuoto', en: 'An empty treasury' },
      {
        it: 'Harys è maestro del conio nel concilio ristretto del lord reggente, [[kevan-lannister|Kevan]]. Quando [[pycelle|Pycelle]] propone di comprare la Compagnia Dorata, Harys risponde che dopo il governo di [[cersei-lannister|Cersei]] il tesoro è quasi vuoto: la Banca di Ferro di Braavos vuole ancora il suo denaro, Myr non concede nuovi prestiti e la speranza di un tesoro a Roccia del Drago è svanita. Kevan suggerisce a Harys di rivolgersi ai prestatori di Pentos, o di andare a Braavos a trattare di persona con la Banca di Ferro. Harys propone di lasciare [[griff|Jon Connington]] e il suo pretendente ai dorniani, e Kevan è d’accordo.',
        en: 'Harys is master of coin on the small council of the Lord Regent, [[kevan-lannister|Kevan]]. When [[pycelle|Pycelle]] proposes buying off the Golden Company, Harys answers that the treasury is nearly empty after [[cersei-lannister|Cersei]]’s rule: the Iron Bank of Braavos still wants its money, Myr offers no new loans, and the hope of treasure on Dragonstone has come to nothing. Kevan suggests that Harys try the moneylenders of Pentos, or go to Braavos and deal with the Iron Bank himself. Harys proposes leaving [[griff|Jon Connington]] and his pretender to the Dornish, and Kevan agrees.',
      },
    ),
  ],
  'gyles-rosby': [
    inBooks(
      [41, 233],
      { it: 'Un’offerta tardiva', en: 'A belated offer' },
      {
        it: 'Alla veglia di [[tywin-lannister|lord Tywin]], [[mace-tyrell|Mace Tyrell]] dice a [[cersei-lannister|Cersei]] che lo zio Garth sta arrivando per assumere la carica di maestro del conio. Cersei non vuole altri Tyrell nel concilio ristretto, e risponde che la carica l’ha già accettata lord Gyles Rosby. In realtà Cersei non l’ha ancora chiesto a Gyles. Tornando dal Grande Tempio di Baelor alla Fortezza Rossa insieme a Gyles, Cersei gli chiede di essere il suo maestro del conio, e Gyles accetta.',
        en: 'At the wake for [[tywin-lannister|Lord Tywin]], [[mace-tyrell|Mace Tyrell]] tells [[cersei-lannister|Cersei]] that his uncle Garth is coming to take up the post of master of coin. Cersei wants no more Tyrells on the small council, and answers that Lord Gyles Rosby has already accepted it. She has not yet asked him. Riding back from the Great Sept to the Red Keep with Gyles, Cersei asks him to be her master of coin, and Gyles accepts.',
      },
    ),
    inBooks(
      [46, 265],
      { it: 'Le ultime volontà', en: 'A dying wish' },
      {
        it: 'Lord Gyles è morto. [[cersei-lannister|Cersei]] accusa il Gran Maestro [[pycelle|Pycelle]] di averlo lasciato morire perché ora Pycelle prende ordini da [[margaery-tyrell|Margaery]], e lo costringe a confessare di preparare il tè della luna per la giovane regina. Poi Cersei ordina a Pycelle di annunciare che l’ultimo desiderio di lord Rosby è stato lasciare alla Corona tutte le sue terre e le sue rendite. A cena nomina [[harys-swyft|Harys Swift]] lord tesoriere.',
        en: 'Lord Gyles has died. [[cersei-lannister|Cersei]] accuses Grand Maester [[pycelle|Pycelle]] of letting him die because Pycelle now takes his orders from [[margaery-tyrell|Margaery]], and forces Pycelle to confess that he brews moon tea for the young queen. Then Cersei commands Pycelle to announce that Lord Rosby’s dying wish was to leave all his lands and incomes to the Crown. At dinner she makes [[harys-swyft|Harys Swyft]] lord treasurer.',
      },
    ),
  ],
  // Books only, filed with the Iron Throne's ranks (#2506).
  'paxter-redwyne': [
    inBooks(
      [42, 242],
      { it: 'Un consiglio respinto', en: 'Advice refused' },
      {
        it: 'L’esercito dei Lannister accampato fuori Approdo del Re si imbarcherà sulla flotta dei Redwyne per assediare Roccia del Drago. A corte si dice che la regina [[cersei-lannister|Cersei]] voglia nominare maestro delle navi [[aurane-waters|Aurane Waters]]. [[jaime-lannister|Jaime]] le consiglia piuttosto lord Paxter Redwyne, ma Cersei non vuole nel suo concilio ristretto nessun alfiere dei Tyrell.',
        en: 'The Lannister host camped outside King’s Landing is to board the Redwyne fleet and lay siege to Dragonstone. At court the rumour is that Queen [[cersei-lannister|Cersei]] means to make [[aurane-waters|Aurane Waters]] master of ships. [[jaime-lannister|Jaime]] urges her to name Lord Paxter Redwyne instead, but Cersei will have none of the Tyrells’ bannermen on her small council.',
      },
    ),
    inBooks(
      [44, 258],
      { it: 'L’assedio di Roccia del Drago', en: 'The siege of Dragonstone' },
      {
        it: 'La flotta di lord Paxter assedia Roccia del Drago, e lui conta di prendere il castello per fame. Gli uomini di ferro hanno preso le Isole Scudo, e [[loras-tyrell|Loras Tyrell]] chiede a [[cersei-lannister|Cersei]] di ritirare la flotta dei Redwyne perché i suoi fratelli possano riprenderle. Cersei rifiuta finché Roccia del Drago non sarà caduta. Allora Loras chiede di guidare lui l’assalto al castello, e Cersei glielo concede.',
        en: 'Lord Paxter’s fleet is besieging Dragonstone, and he means to starve the castle out. The ironborn have taken the Shields, and [[loras-tyrell|Loras Tyrell]] asks [[cersei-lannister|Cersei]] to pull the Redwyne fleet away so that his brothers can win them back. Cersei refuses until Dragonstone falls. Loras then asks to lead the assault on the castle himself, and Cersei grants it.',
      },
    ),
    // The sixth stage: Cersei I of A Dance with Dragons (326), at 56, the
    // first episode that lists it with Randyll Tarly open, as Cersei's and
    // Jaime's stories of the chapter are.
    inBooks(
      [56, 326],
      { it: 'L’ammiraglio del re', en: 'The king’s admiral' },
      {
        it: 'Il lord reggente, [[kevan-lannister|Kevan Lannister]], va a trovare [[cersei-lannister|Cersei]], prigioniera della Fede, e le dice chi siede ora nel concilio ristretto: [[mace-tyrell|Mace Tyrell]] è il Primo Cavaliere, [[randyll-tarly|Randyll Tarly]] il giustiziere e Paxter Redwyne l’ammiraglio del re. I Tyrell hanno radunato un esercito da quando la Fede ha imprigionato [[margaery-tyrell|Margaery]].',
        en: 'The Lord Regent, [[kevan-lannister|Kevan Lannister]], visits [[cersei-lannister|Cersei]], a prisoner of the Faith, and tells her who now sits on the small council: [[mace-tyrell|Mace Tyrell]] is Hand, [[randyll-tarly|Randyll Tarly]] justiciar and Paxter Redwyne the king’s admiral. The Tyrells have raised an army since the Faith seized [[margaery-tyrell|Margaery]].',
      },
    ),
    // The books' epilogue (344).
    inBooks(
      [60, 344],
      { it: 'Contro gli uomini di ferro', en: 'Against the ironborn' },
      {
        it: 'Il concilio del lord reggente, [[kevan-lannister|Kevan]], si riunisce mentre gli uomini di ferro attaccano le terre dell’ovest. Kevan avverte che sfidare ora la Fede farebbe il gioco di [[griff|Jon Connington]] o di [[stannis-baratheon|Stannis]]. [[mace-tyrell|Mace Tyrell]] non se ne preoccupa: agli uomini di ferro penserà Paxter Redwyne, risponde, mentre Stannis ha già contro [[roose-bolton|Roose Bolton]] e il freddo del Nord.',
        en: 'The council of the Lord Regent, [[kevan-lannister|Kevan]], meets while the ironborn attack the western lands. Kevan warns that defying the Faith now would play into the hands of [[griff|Jon Connington]] or [[stannis-baratheon|Stannis]]. [[mace-tyrell|Mace Tyrell]] is not worried: Paxter Redwyne can deal with the ironborn, he answers, while Stannis already has [[roose-bolton|Roose Bolton]] and the northern cold against him.',
      },
    ),
  ],
  'falyse-stokeworth': [
    inBooks(
      [43, 250, 'dinner-with-the-queen'],
      { it: 'A cena con la regina', en: 'Dinner with the queen' },
      {
        it: 'Falyse Stokeworth e il marito, [[balman-byrch|ser Balman Byrch]], cenano con [[cersei-lannister|Cersei]]. Falyse porta la notizia che la madre, lady Tanda, è caduta da cavallo e si è rotta l’anca. Cersei induce i due a credere che tema che [[bronn|Bronn]] nasconda Tyrion o raccolga spade per lui, e che Bronn voglia uccidere [[tommen-baratheon|Tommen]]. Falyse e Balman assicurano a Cersei che chiamare Tyrion il figlio della sorella di Falyse, [[lollys-stokeworth|Lollys]], è stata un’idea soltanto di Bronn, e Balman capisce che la regina vorrebbe vedere Bronn tolto di mezzo.',
        en: 'Falyse Stokeworth and her husband, [[balman-byrch|Ser Balman Byrch]], dine with [[cersei-lannister|Cersei]]. Falyse brings word that her mother, Lady Tanda, has been thrown from her horse and broken her hip. Cersei leads the pair to believe that she fears [[bronn|Bronn]] is hiding Tyrion or gathering swords for him, and that Bronn may mean to kill [[tommen-baratheon|Tommen]]. Falyse and Balman assure Cersei that naming the son of Falyse’s sister [[lollys-stokeworth|Lollys]] Tyrion was Bronn’s doing alone, and Balman understands that the queen would like Bronn removed.',
      },
    ),
    inBooks(
      [44, 258],
      { it: 'Lord Stokeworth', en: 'Lord Stokeworth' },
      {
        it: 'A notte fonda Falyse si presenta da [[cersei-lannister|Cersei]], malconcia, e implora di essere ascoltata. Il marito, [[balman-byrch|ser Balman]], è morto: [[bronn|Bronn]] lo ha battuto in duello, lo ha costretto a confessare chi lo aveva mandato, poi lo ha ucciso. Bronn ha detto a Falyse di andarsene se non voleva fare la stessa fine, e quando lei ha ordinato alle guardie della madre di arrestarlo, quelle hanno riso e le hanno detto di obbedire a lord Stokeworth. Temendo che Falyse sveli il ruolo della regina, Cersei chiama [[qyburn|Qyburn]] perché porti Falyse nelle celle nere.',
        en: 'Late one night Falyse comes to [[cersei-lannister|Cersei]], battered, and begs to be heard. Her husband, [[balman-byrch|Ser Balman]], is dead: [[bronn|Bronn]] beat him in single combat, made him confess who had put him up to it, then killed him. Bronn told Falyse to leave or share Balman’s fate, and when she ordered her mother’s guards to seize Bronn, they laughed and told her to obey Lord Stokeworth. Fearing that Falyse will spread word of Cersei’s part in it, Cersei summons [[qyburn|Qyburn]] to take Falyse down to the black cells.',
      },
    ),
  ],
  'balman-byrch': [
    inBooks(
      [43, 250, 'dinner-with-the-queen'],
      { it: 'Il messaggio implicito', en: 'The hint' },
      {
        it: 'Ser Balman Byrch e la moglie, [[falyse-stokeworth|Falyse Stokeworth]], sono ospiti a cena di [[cersei-lannister|Cersei]]. Cersei dice loro di temere che [[bronn|Bronn]] nasconda Tyrion o raccolga spade per lui, e che Bronn voglia uccidere [[tommen-baratheon|Tommen]]. I due assicurano a Cersei che il nome dato al figlio della sorella di Falyse, [[lollys-stokeworth|Lollys]], cioè Tyrion, è stato un’idea soltanto di Bronn. Balman coglie il messaggio: la regina vorrebbe vedere Bronn tolto di mezzo. E le dice di non preoccuparsi più.',
        en: 'Ser Balman Byrch and his wife, [[falyse-stokeworth|Falyse Stokeworth]], are [[cersei-lannister|Cersei]]’s guests at dinner. Cersei tells them she fears that [[bronn|Bronn]] is hiding Tyrion or gathering swords for him, and that Bronn may mean to kill [[tommen-baratheon|Tommen]]. The couple assure Cersei that the name given to the son of Falyse’s sister [[lollys-stokeworth|Lollys]], Tyrion, was Bronn’s doing alone. Balman takes the hint that the queen would like Bronn disposed of, and tells her not to worry any further.',
      },
    ),
    inBooks(
      [44, 258],
      { it: 'Il duello', en: 'Single combat' },
      {
        it: 'Balman affronta [[bronn|Bronn]] e perde. La moglie, [[falyse-stokeworth|Falyse]], va da [[cersei-lannister|Cersei]] di notte, malconcia, e le racconta com’è andata. Bronn ha battuto Balman in duello. Prima di ucciderlo, Bronn lo ha costretto a confessare chi lo aveva mandato. Poi Bronn ha detto a Falyse di andarsene se non voleva fare la stessa fine.',
        en: 'Balman goes after [[bronn|Bronn]] and loses. His wife, [[falyse-stokeworth|Falyse]], comes to [[cersei-lannister|Cersei]] at night, battered, and tells her how it went. Bronn beat Balman in single combat. Before he killed Balman, Bronn forced him to confess who had put him up to it. Then Bronn told Falyse to leave or meet the same end.',
      },
    ),
  ],
  'blue-bard': [
    inBooks(
      [46, 265],
      { it: 'Il liuto', en: 'The lute' },
      {
        it: 'Il Bardo Blu, il cantore preferito di [[margaery-tyrell|Margaery]], viene portato da [[taena-merryweather|Taena]] e dal marito a cena da [[cersei-lannister|Cersei]]. Cersei lo accusa di essere stato l’amante di Margaery. Lui nega, anche quando Cersei gli spacca in faccia il suo stesso liuto, e continua a negare nelle celle nere. Lì [[qyburn|Qyburn]] lo tortura finché non dice ciò che vogliono, facendo i nomi di altri uomini che sono stati con Margaery. Cersei gli promette che, dopo aver confessato davanti alla corte, potrà prendere il nero.',
        en: 'The Blue Bard, [[margaery-tyrell|Margaery]]’s favourite singer, is brought to dinner with [[cersei-lannister|Cersei]] by [[taena-merryweather|Taena]] and her husband. Cersei accuses him of lying with Margaery. He denies it, even when Cersei smashes his own lute into his face, and goes on denying it in the black cells. There [[qyburn|Qyburn]] tortures him until he says what they want, and names other men who have known Margaery too. Cersei promises him that once he confesses before the court, he may take the black.',
      },
    ),
    inBooks(
      [47, 269],
      { it: 'La stessa canzone', en: 'The same song' },
      {
        it: 'La Fede imprigiona [[margaery-tyrell|Margaery]] e le sue cugine nel Grande Tempio di Baelor per adulterio e tradimento, e [[qyburn|Qyburn]] consegna il Bardo Blu all’Alto Septon. A sua volta la Fede tortura il cantore, ma lui continua a cantare la canzone che gli hanno insegnato Qyburn e [[cersei-lannister|Cersei]]. Qyburn lo racconta a Cersei nella cella di lei, quando la Fede ha imprigionato anche lei, e aggiunge che Margaery sarà processata dallo stesso tribunale di Cersei.',
        en: 'The Faith imprisons [[margaery-tyrell|Margaery]] and her cousins at the Great Sept for adultery and treason, and [[qyburn|Qyburn]] hands the Blue Bard over to the High Septon. The Faith tortures the singer in turn, but he keeps singing the song Qyburn and [[cersei-lannister|Cersei]] taught him. Qyburn tells Cersei so in her own cell, once the Faith has imprisoned her too, and adds that Margaery will be tried by the same court as Cersei.',
      },
    ),
  ],
  // Winterfell (#1870).
  'walda-frey': [
    onScreen(
      [45, 309],
      { it: 'La cena a Grande Inverno', en: 'Dinner at Winterfell' },
      {
        it: 'Walda, la moglie di [[roose-bolton|Roose Bolton]], cena a Grande Inverno con Roose, con il figlio di lui, [[ramsay-snow|Ramsay]], e con la promessa sposa di Ramsay, [[sansa-stark|Sansa]]. Ramsay brinda alle nozze, poi costringe [[theon-greyjoy|Reek]] a scusarsi con Sansa per quella che Sansa crede l’uccisione dei suoi fratelli. Vedendo Ramsay troppo sicuro di sé, Roose fa annunciare a Walda la loro notizia: aspetta un maschio. Ramsay è visibilmente turbato, e Sansa ne gode. Dopo cena Ramsay confida al padre di temere che il bambino minacci il suo diritto sul Nord.',
        en: 'Walda, the wife of [[roose-bolton|Roose Bolton]], dines at Winterfell with Roose, his son [[ramsay-snow|Ramsay]] and Ramsay’s bride-to-be, [[sansa-stark|Sansa]]. Ramsay toasts the wedding, then makes [[theon-greyjoy|Reek]] apologise to Sansa for what Sansa believes is the murder of her brothers. Seeing Ramsay grow complacent, Roose has Walda share their news: she is pregnant with a boy. Ramsay is clearly distressed, which delights Sansa. After dinner Ramsay tells his father that he fears the child will threaten his claim on the North.',
      },
    ),
    // The sixth stage, the North (#1974).
    onScreen(
      [52, 344],
      { it: 'Un figlio appena nato', en: 'A newborn son' },
      {
        it: 'A Grande Inverno Walda dà alla luce un maschio, e il maestro [[wolkan|Wolkan]] porta la notizia al marito di lei, [[roose-bolton|Roose]]. Temendo che il bambino gli tolga l’eredità, [[ramsay-snow|Ramsay]] uccide il padre a pugnalate. Poi ordina a Wolkan di portargli Walda e il figlio. Wolkan risponde che lady Walda sta riposando, ma lo sguardo di Ramsay lo spaventa e il maestro obbedisce. Da nuovo lord Bolton, Ramsay dà in pasto ai suoi cani Walda e il neonato.',
        en: 'At Winterfell, Walda gives birth to a boy, and Maester [[wolkan|Wolkan]] brings the news to her husband, [[roose-bolton|Roose]]. Fearing that the baby will take his inheritance, [[ramsay-snow|Ramsay]] stabs his father to death. Ramsay then has Wolkan bring Walda and her son to him. Wolkan says that she is resting, but Ramsay’s glare frightens the maester into obeying. As the new Lord Bolton, Ramsay feeds Walda and her newborn son to his hounds.',
      },
    ),
    inBooks(
      [55, 304, 'the-millers-wife'],
      { it: 'Una moglie feconda', en: 'A fertile wife' },
      {
        it: 'Walda è venuta a nord con il marito [[roose-bolton|Roose]], e ha conosciuto il figliastro [[ramsay-snow|Ramsay]] e [[theon-greyjoy|Theon]] dopo la caduta di Moat Cailin. Durante la cavalcata verso Barrow Hall, Roose confida a Theon di essersi stranamente affezionato alla sua giovane moglie grassoccia, e che lei potrebbe dargli molti figli. Roose si aspetta che Ramsay li uccida tutti, e pensa che sia meglio così, perché non vivrà abbastanza da vederli crescere e i lord bambini sono la rovina di ogni casata. Walda, aggiunge, soffrirà nel vederli morire.',
        en: 'Walda has travelled north with her husband [[roose-bolton|Roose]], and has met her stepson [[ramsay-snow|Ramsay]] and [[theon-greyjoy|Theon]] after the fall of Moat Cailin. On the ride to Barrow Hall, Roose tells Theon that he has grown oddly fond of his plump young wife, and that she may give him many sons. He expects Ramsay to kill them all, and thinks that is for the best, since he will not live to see new sons grown and boy lords are the bane of any house. Walda, he adds, will grieve to see them die.',
      },
    ),
    inBooks(
      [51, 323],
      { it: 'Il lutto per il fratello', en: 'Mourning her brother' },
      {
        it: 'Durante la permanenza dei Bolton a Grande Inverno, bloccata dalla neve, Walda è incinta, come nota [[theon-greyjoy|Theon]]. Il fratello minore di Walda, [[little-walder-frey|Piccolo Walder]], cresciuto a Grande Inverno come pupillo, viene trovato assassinato. Lo zio Hosteen Frey annuncia la morte nella sala grande, e scoppia una rissa sanguinosa con gli uomini dei Manderly, finché [[roose-bolton|Roose]] e [[ramsay-snow|Ramsay]] non la fermano. Walda piange il fratello. La morte del ragazzo scioglie anche il fidanzamento che lo legava a una nipote di lord Wyman Manderly.',
        en: 'Walda is with child during the Boltons’ stay at snowbound Winterfell, as [[theon-greyjoy|Theon]] notices. Her younger brother [[little-walder-frey|Little Walder]], who was fostered at Winterfell, is found murdered. Their uncle Hosteen Frey announces the death in the Great Hall, and a bloody fight breaks out with the Manderly men, until [[roose-bolton|Roose]] and [[ramsay-snow|Ramsay]] stop it. Walda grieves for her brother. His death also ends the betrothal that bound him to a granddaughter of Lord Wyman Manderly.',
      },
    ),
  ],
  'lothor-brune': [
    inBooks(
      [41, 236],
      { it: 'Brune sorveglia Kettleblack', en: 'Brune watches Kettleblack' },
      {
        it: 'Al Nido dell’Aquila [[petyr-baelish|Petyr]] dice a [[sansa-stark|Sansa]] che ser Lothor Brune sa chi è lei, come lo sa [[oswell-kettleblack|Oswell Kettleblack]]. Brune è di poche parole, dice Petyr, e i due si sorvegliano a vicenda per conto di Petyr. Per impedire al giovane [[robin-arryn|Robin]] di infilarsi nel suo letto, Sansa chiede a Lothor di chiudere a chiave la porta di Robin. Quando Robin ha una crisi e scivola giù dal trono di albero-diga, Lothor lo afferra, e il ragazzo, in preda agli spasmi, colpisce Lothor in faccia con un calcio.',
        en: 'At the Eyrie, [[petyr-baelish|Petyr]] tells [[sansa-stark|Sansa]] that Ser Lothor Brune knows who she is, as [[oswell-kettleblack|Oswell Kettleblack]] does. Brune is close-mouthed, Petyr says, and the two men watch each other for Petyr. To keep young [[robin-arryn|Robin]] from climbing into her bed, Sansa asks Lothor to lock Robin’s door. When Robin has a shaking fit and slips from the weirwood throne, Lothor catches him, and the spasming boy kicks Lothor in the face.',
      },
    ),
    inBooks(
      [43, 249],
      { it: 'Alla porta del solar', en: 'At the solar door' },
      {
        it: 'I lord dichiaranti salgono al Nido dell’Aquila per trattare con [[petyr-baelish|Petyr Baelish]], e ser Lothor sta di guardia alla porta del solar di Petyr. Quando Petyr rifiuta di lasciare la Valle e di consegnare [[robin-arryn|Robin]], [[lyn-corbray|Lyn Corbray]] sguaina la sua spada di acciaio di Valyria, e Lothor porta la mano alla propria. Prima che accada qualcosa, gli altri lord dichiaranti convincono Lyn a rinfoderare la lama. Petyr volge a suo vantaggio la rabbia dei lord e ottiene un anno per rimettere in ordine la Valle.',
        en: 'The Lords Declarant come up to the Eyrie to parley with [[petyr-baelish|Petyr Baelish]], and Ser Lothor stands guard at the door of Petyr’s solar. When Petyr refuses to leave the Vale or give up [[robin-arryn|Robin]], [[lyn-corbray|Lyn Corbray]] draws his Valyrian steel sword, and Lothor goes for his own. Before anything can happen, the other Lords Declarant persuade Lyn to put his blade away. Petyr turns the lords’ anger to his advantage and wins a year to set the Vale right.',
      },
    ),
    inBooks(
      [41, 267],
      { it: 'Sorrisi per Mya', en: 'Smiles for Mya' },
      {
        it: 'Quando la corte lascia il Nido dell’Aquila per le Porte della Luna, il giovane [[robin-arryn|Robin]] non vuole alzarsi dal letto e tira il vaso da notte addosso a maestro Colemon, così ser Lothor va a cercare [[sansa-stark|Sansa]] perché convinca il ragazzo a uscire. Lothor aiuta a caricare le provviste nella stanza dell’argano prima di scendere dalla montagna. Sansa pensa che Lothor abbia un debole per [[mya-stone|Mya Stone]], che guida la corte giù dalla montagna, perché sorride sempre quando parla di lei; la figlia di lord Nestor dubita che abbia speranze.',
        en: 'When the Eyrie’s household leaves for the Gates of the Moon, young [[robin-arryn|Robin]] will not leave his bed and throws his chamber pot at Maester Colemon, so Ser Lothor seeks out [[sansa-stark|Sansa]] to coax the boy out. Lothor helps load supplies in the winch room before going down the mountain. Sansa thinks that Lothor fancies [[mya-stone|Mya Stone]], who leads the household down, since he always smiles when he speaks of her; Lord Nestor’s daughter doubts his chances.',
      },
    ),
  ],
  // The Wall (#1869).
  'olly': [
    onScreen(
      [43, 279],
      { it: 'La spada del Lord Comandante', en: 'The Lord Commander’s sword' },
      {
        it: 'Olly è l’attendente del nuovo Lord Comandante, [[jon-snow|Jon Snow]], ed è presente all’incontro di Jon con [[stannis-baratheon|Stannis]] e [[davos-seaworth|Davos]]. Davos fa recitare a Olly il giuramento dei Guardiani della notte e lo ferma allo scudo che protegge i regni degli uomini. Nella sala, quando [[janos-slynt|Janos Slynt]] rifiuta l’ordine di Jon di restaurare Guardia Grigia e insulta il Lord Comandante, Jon fa portare fuori Janos e chiede a Olly di portargli la spada. Olly guarda Jon decapitare Janos nel cortile.',
        en: 'Olly is the steward of the new Lord Commander, [[jon-snow|Jon Snow]], and stands by at Jon’s meeting with [[stannis-baratheon|Stannis]] and [[davos-seaworth|Davos]]. Davos has Olly recite the Night’s Watch oath and stops him at the shield that guards the realms of men. In the hall, when [[janos-slynt|Janos Slynt]] refuses Jon’s order to restore Greyguard and insults Jon, the Lord Commander has Janos taken outside and calls for Olly to bring his sword. Olly watches as Jon beheads Janos in the yard.',
      },
    ),
    onScreen(
      [45, 325],
      { it: 'Il villaggio di Olly', en: 'Olly’s village' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon Snow]] propone di far passare i bruti oltre la Barriera, e [[bowen-marsh|Bowen Marsh]] ricorda quello che i bruti hanno fatto alla famiglia e agli amici di Olly nel Dono. Più tardi, nelle stanze di Jon, Olly gli chiede se intenda attirare i bruti in una trappola. Jon dice di no: nonostante tutto quello che i Guardiani hanno perso per mano dei bruti, serviranno tutti gli aiuti possibili per avere una speranza contro gli Estranei.',
        en: 'Lord Commander [[jon-snow|Jon Snow]] proposes letting the wildlings through the Wall, and [[bowen-marsh|Bowen Marsh]] points out what the wildlings did to Olly’s family and friends in the Gift. Later, in Jon’s rooms, Olly asks whether Jon means to lure the wildlings into a trap. Jon says no: despite all that the Watch has lost to the wildlings, it will need all the help it can get to stand a chance against the White Walkers.',
      },
    ),
    onScreen(
      [48, 341, 'ollys-question'],
      { it: 'Cibo per Sam', en: 'Food for Sam' },
      {
        it: 'Saputo quello che è successo, Olly porta da mangiare a [[samwell-tarly|Sam]], le cui ferite sono curate da [[gilly|Gilly]]. Uscita Gilly, Olly chiede perché [[jon-snow|Jon]] voglia allearsi con i bruti, soprattutto con [[tormund|Tormund]], che ha guidato la razzia in cui sono stati uccisi i genitori di Olly. Sam lo rassicura: Jon sa quello che fa, e se non ci riesce, né i Guardiani né Westeros hanno speranza contro gli Estranei. Jon torna sempre, dice Sam. Olly non sembra convinto.',
        en: 'Having heard what happened, Olly brings food to [[samwell-tarly|Sam]], whose wounds [[gilly|Gilly]] is tending. Once Gilly leaves, Olly asks why [[jon-snow|Jon]] would join forces with the wildlings, above all with [[tormund|Tormund]], who led the raid in which Olly’s parents were killed. Sam reassures him that Jon knows what he is doing, and that unless Jon succeeds, neither the Watch nor Westeros stands a chance against the White Walkers. Jon always comes back, Sam says. Olly does not look convinced.',
      },
    ),
    onScreen(
      [49, 330],
      { it: 'Un sorriso senza risposta', en: 'A smile not returned' },
      {
        it: 'Il Lord Comandante [[jon-snow|Jon Snow]] torna da Aspra Dimora con migliaia di bruti, e [[alliser-thorne|Alliser Thorne]] fa aprire per loro il cancello di Castello Nero. Olly è tra i molti confratelli che guardano con disgusto i bruti che passano, e il Lord Comandante che li fa entrare. Quando Jon gli sorride, Olly se ne va arrabbiato.',
        en: 'Lord Commander [[jon-snow|Jon Snow]] comes back from Hardhome with thousands of wildlings, and [[alliser-thorne|Alliser Thorne]] has the gate of Castle Black opened for them. Olly is among the many brothers who watch with disgust as the wildlings pass, and as their Lord Commander lets them in. When Jon smiles at Olly, the boy walks away angrily.',
      },
    ),
    onScreen(
      [50, 341, 'news-of-an-uncle'],
      { it: 'Notizie di Benjen', en: 'Word of Benjen' },
      {
        it: 'Olly viene mandato nella stanza del Lord Comandante [[jon-snow|Jon Snow]] a dirgli che un bruto sa dove si trova lo zio di Jon, [[benjen-stark|Benjen]], scomparso da tempo. Jon corre fuori con [[alliser-thorne|Alliser Thorne]] e trova un cartello con la scritta traditore. Alliser pugnala Jon per primo, e gli altri confratelli lo seguono, uno dopo l’altro. Olly arriva per ultimo, in lacrime. Jon pronuncia a fatica il nome di Olly, e Olly sferra il colpo finale. I confratelli lasciano Jon a morire da solo nella neve.',
        en: 'Olly is sent to Lord Commander [[jon-snow|Jon Snow]]’s room to tell him that a wildling knows where Jon’s long-missing uncle [[benjen-stark|Benjen]] is. Jon hurries out with [[alliser-thorne|Alliser Thorne]] and finds a placard reading traitor. Alliser stabs Jon first, and the other brothers follow, one after another. Olly comes last, in tears. Jon gasps Olly’s name, and Olly delivers the final blow. The brothers leave Jon to die alone in the snow.',
      },
    ),
    // The sixth stage, the Wall (#1973).
    onScreen(
      [52, 341],
      { it: 'Una spada contro Tormund', en: 'A sword against Tormund' },
      {
        it: 'Olly è tra gli ammutinati quando [[alliser-thorne|Alliser Thorne]] spiega ai confratelli perché hanno ucciso [[jon-snow|Jon]], e quando gli uomini di Alliser cercano di fare irruzione dove [[davos-seaworth|Davos]] veglia il corpo di Jon. Quando [[eddison-tollett|Edd]] torna con i bruti e un gigante, i confratelli si arrendono, ma Olly si scaglia con una spada contro [[tormund|Tormund]]. Tormund lo disarma con facilità e lo spinge tra le braccia di chi aspetta. Olly viene portato nelle celle di ghiaccio con Alliser e gli altri ammutinati.',
        en: 'Olly is among the mutineers when [[alliser-thorne|Alliser Thorne]] tells the brothers why they killed [[jon-snow|Jon]], and when Alliser’s men try to break in on [[davos-seaworth|Davos]] and Jon’s body. When [[eddison-tollett|Edd]] returns with the wildlings and a giant, the brothers surrender, but Olly rushes [[tormund|Tormund]] with a sword. Tormund easily disarms him and pushes him into waiting arms. Olly is led away to the ice cells with Alliser and the other mutineers.',
      },
    ),
    onScreen(
      [53, 344, 'the-end-of-a-watch'],
      { it: 'Silenzio sul patibolo', en: 'Silence on the gallows' },
      {
        it: 'Olly viene portato al patibolo con [[alliser-thorne|Alliser Thorne]], [[othell-yarwyck|Othell Yarwyck]] e [[bowen-marsh|Bowen Marsh]], per essere impiccato per l’omicidio di [[jon-snow|Jon]], che è tornato in vita. Quando Jon chiede a ciascuno le ultime parole, Olly tace e fissa Jon con odio. Jon taglia la corda, e Olly viene impiccato con gli altri. Poi Jon guarda il corpo di Olly.',
        en: 'Olly is brought to the gallows with [[alliser-thorne|Alliser Thorne]], [[othell-yarwyck|Othell Yarwyck]] and [[bowen-marsh|Bowen Marsh]], to be hanged for the murder of [[jon-snow|Jon]], who has come back to life. When Jon asks each of them for last words, Olly says nothing and glares at Jon with hatred. Jon cuts the rope, and Olly is hanged with the others. Afterwards Jon looks at Olly’s body.',
      },
    ),
  ],
  'denys-mallister': [
    onScreen(
      [42, 222],
      {
        it: 'Candidato a Lord Comandante',
        en: 'A candidate for Lord Commander',
      },
      {
        it: 'Alla scelta del nuovo Lord Comandante dei Guardiani della notte, dopo che [[janos-slynt|Janos Slynt]] ha proposto [[alliser-thorne|Alliser Thorne]], un confratello propone Denys, comandante della Torre delle Ombre. Poi [[samwell-tarly|Sam]] propone [[jon-snow|Jon Snow]]. Al conteggio dei voti Jon e Alliser sono pari, e maestro [[aemon|Aemon]] dà il voto decisivo a Jon. Denys perde, e saluta Jon per congratularsi con lui.',
        en: 'Denys, Commander of the Shadow Tower, is put forward by a brother at the choosing of the new Lord Commander of the Night’s Watch, after [[janos-slynt|Janos Slynt]] names [[alliser-thorne|Alliser Thorne]]. [[samwell-tarly|Sam]] then names [[jon-snow|Jon Snow]]. When the votes are counted, Jon and Alliser are tied, and Maester [[aemon|Aemon]] casts the deciding vote for Jon. Denys loses, and salutes Jon to congratulate him.',
      },
    ),
  ],
  'xhondo': [
    inBooks(
      [42, 252, 'into-the-canal'],
      { it: 'Un tuffo nel canale', en: 'A dive into the canal' },
      {
        it: 'Xhondo, un uomo enorme delle Isole dell’Estate, secondo su una nave del suo paese, sta giocando a tessere in un bordello di Braavos quando [[samwell-tarly|Sam]] si batte con [[dareon|Dareon]], che ha abbandonato i Guardiani della notte. Sam viene gettato nel canale e per poco non annega. Xhondo si tuffa, lo tira fuori e gli fa sputare l’acqua dai polmoni. Poi Xhondo dice a Sam di sapere dei draghi di cui Sam va chiedendo per conto di maestro [[aemon|Aemon]].',
        en: 'Xhondo, a huge Summer Islander and mate on a ship from the Summer Isles, is playing tiles at a brothel in Braavos when [[samwell-tarly|Sam]] fights [[dareon|Dareon]], who has given up the Night’s Watch. Sam is thrown into the canal and almost drowns. Xhondo dives in after him, pulls him out and pounds the water from his lungs. Then Xhondo tells Sam that he knows of the dragons Sam has been asking about on behalf of Maester [[aemon|Aemon]].',
      },
    ),
    inBooks(
      [47, 261],
      { it: 'Il mantello rovinato', en: 'The ruined cloak' },
      {
        it: 'La notizia di [[daenerys-targaryen|Daenerys]] e dei suoi draghi, che Xhondo ha visto a Qarth, ridà forza per un po’ a maestro [[aemon|Aemon]]. Xhondo fa da interprete per il suo capitano mentre [[samwell-tarly|Sam]] paga il passaggio per Vecchia Città con quasi tutto ciò che ha, e Sam dà a Xhondo la spada e il fodero in cambio del mantello di piume rovinato nel canale. Dopo il funerale di Aemon, Xhondo fa aprire all’equipaggio un barile di rum speziato per bere alla sua memoria. Quando Sam evita [[gilly|Gilly]] per il senso di colpa, Xhondo lo trascina dalla figlia del capitano.',
        en: 'Xhondo’s news of [[daenerys-targaryen|Daenerys]] and her dragons, which he saw in Qarth, revives Maester [[aemon|Aemon]] for a while. Xhondo translates for his captain as [[samwell-tarly|Sam]] pays for passage to Oldtown with nearly all he has, and Sam gives Xhondo his sword and scabbard for the feather cloak ruined in the canal. After Aemon’s funeral, Xhondo has the crew open a cask of spiced rum to drink to his memory. When Sam avoids [[gilly|Gilly]] out of guilt, Xhondo drags him to the captain’s daughter.',
      },
    ),
    inBooks(
      [50, 271],
      { it: 'Relitti in mare', en: 'Wreckage at sea' },
      {
        it: 'Mentre la nave degli isolani dell’Estate si avvicina a Vecchia Città, Xhondo e [[samwell-tarly|Sam]] osservano i relitti di una battaglia navale nello stretto davanti a Vecchia Città. Sam si chiede chi possa essere tanto folle da compiere razzie così vicino alla città, e Xhondo indica una nave lunga mezza affondata con uno stendardo che nessuno dei due riconosce. Attraversando gli stretti di Redwyne la nave è sfuggita due volte alle navi lunghe degli uomini di ferro, e una volta le ha respinte.',
        en: 'As the Summer Islanders’ ship nears Oldtown, Xhondo and [[samwell-tarly|Sam]] look over the wreckage of a sea battle in the sound before Oldtown. Sam wonders who would be mad enough to raid so close to Oldtown, and Xhondo points out a half-sunken longship flying a banner neither of them recognizes. On the way through the Redwyne Straits the ship has twice evaded the ironborn’s longships and once driven them off.',
      },
    ),
  ],
  'pate': [
    inBooks(
      [41, 226],
      { it: 'La chiave dell’arcimaestro', en: 'The archmaester’s key' },
      {
        it: 'Pate siede con altri studenti della Cittadella in una locanda di Vecchia Città, dove si discute se i draghi esistano ancora, e uno di loro dice che [[daenerys-targaryen|Daenerys]] è viva. Pate aspetta un alchimista che gli ha promesso un dragone d’oro in cambio di una chiave di ferro, che Pate ha rubato dal forziere di un arcimaestro insieme a un sacchetto d’argento. L’alchimista non viene, e all’alba Pate se ne va. Per strada l’alchimista lo trova e lo porta in un vicolo. Dà a Pate la moneta. Pate consegna la chiave, si volta con la testa che gli gira e cade morto sul selciato.',
        en: 'Pate sits with other students of the Citadel at an inn in Oldtown, where they argue over whether dragons still exist, and one of them says that [[daenerys-targaryen|Daenerys]] is alive. Pate is waiting for an alchemist who has promised him a gold dragon for an iron key, which Pate has stolen from an archmaester’s strongbox along with a sack of silver. The alchemist does not come, and at dawn Pate leaves. In the streets the alchemist finds him and leads him into an alley. He gives Pate the coin. Pate hands over the key, turns away feeling light-headed, and falls dead on the cobblestones.',
      },
    ),
  ],
  'marwyn': [
    inBooks(
      [50, 271],
      { it: 'La candela di vetro', en: 'The glass candle' },
      {
        it: '[[alleras|Alleras]] porta [[samwell-tarly|Sam]] da Marwyn il Mago. Marwyn spiega come i Valyriani usassero il vetro di drago per la magia, e nota l’interesse di Sam per la candela di ossidiana. Sam ripete che maestro [[aemon|Aemon]] vedeva in [[daenerys-targaryen|Daenerys]] la persona promessa dalla profezia. Le profezie sono volubili e infide, dice Marwyn, ma la cosa lo incuriosisce, e avverte Sam che gli arcimaestri avrebbero potuto uccidere Aemon se Aemon avesse detto quello che pensava. Marwyn dice ad Alleras di occuparsi di Sam, e parte per la Baia degli Schiavisti per raggiungere Daenerys prima degli altri arcimaestri, raccomandando a Sam di forgiare in fretta la catena e di non parlare mai di draghi.',
        en: '[[alleras|Alleras]] brings [[samwell-tarly|Sam]] to Marwyn the Mage. Marwyn explains how the Valyrians used dragonglass for magic, noticing Sam’s interest in the obsidian candle. Sam repeats that Maester [[aemon|Aemon]] believed [[daenerys-targaryen|Daenerys]] to be the one the prophecy promised. Prophecy is fickle and treacherous, Marwyn says, but he is intrigued, and he warns Sam that the archmaesters might have killed Aemon had Aemon spoken his mind. Marwyn tells Alleras to look after Sam, and leaves for Slaver’s Bay to reach Daenerys before the other archmaesters, advising Sam to forge his chain quickly and never speak of dragons.',
      },
    ),
  ],
  'alleras': [
    inBooks(
      [50, 271],
      { it: 'La Sfinge', en: 'The Sphinx' },
      {
        it: 'Alla corte del siniscalco, [[samwell-tarly|Sam]], stanco di aspettare, viene avvicinato da Alleras, un accolito, che dice che per passare ci vuole un soldo e si presenta come la Sfinge. Sam racconta ad Alleras come sia arrivato a Vecchia Città, tacendo solo i segreti che ha giurato di custodire. Saputo che maestro [[aemon|Aemon]] voleva che la Cittadella sapesse di [[daenerys-targaryen|Daenerys]], Alleras dice a Sam di lasciar perdere il siniscalco: solo un arcimaestro gli crederà, [[marwyn|Marwyn]]. Marwyn affida Sam ad Alleras. Dopo, Alleras dice a Sam che il loro incontro non è stato un caso: il Mago sapeva che Sam stava arrivando.',
        en: 'At the Seneschal’s Court, a weary [[samwell-tarly|Sam]] is approached by Alleras, an acolyte, who says it will take a penny to get past him and introduces himself as the Sphinx. Sam tells Alleras how he reached Oldtown, keeping back only the secrets he has sworn to keep. Hearing of Maester [[aemon|Aemon]]’s plea that the Citadel learn of [[daenerys-targaryen|Daenerys]], Alleras tells Sam to forget the Seneschal: only one archmaester will believe him, [[marwyn|Marwyn]]. Marwyn charges Alleras with looking after Sam. Afterwards Alleras tells Sam that their meeting was no chance: the Mage knew that Sam was coming.',
      },
    ),
  ],
  // Dorne (#1867).
  'doran-martell': [
    inBooks(
      [44, 228],
      {
        it: 'Il principe ai Giardini dell’Acqua',
        en: 'The prince at the Water Gardens',
      },
      {
        it: 'Il principe Doran vive da quasi due anni ai Giardini dell’Acqua, dove guarda i bambini giocare nelle vasche mentre combatte con la gotta. [[obara-sand|Obara Sand]], la maggiore delle figlie bastarde di [[oberyn-martell|Oberyn]], chiede giustizia per il padre: metà dell’esercito di Dorne per bruciare Vecchia Città, l’altra metà alla sorella [[nymeria-sand|lady Nym]] per marciare lungo la strada del Re. Doran risponde che Oberyn non è stato assassinato ma è morto in singolar tenzone, e che lord [[tywin-lannister|Tywin]] ha promesso loro la testa di ser [[gregor-clegane|Gregor]]. Sulla strada del ritorno a Lancia del Sole, a Nym basta la sorella [[tyene-sand|Tyene]], per uccidere Cersei, Jaime, Tywin e Tommen, e nella sala del trono Tyene lo esorta a incoronare [[myrcella-baratheon|Myrcella]]. Doran fa rinchiudere le tre sorelle in cima alla Torre della Lancia e confina ai Giardini dell’Acqua le figlie piccole di [[ellaria-sand|Ellaria]].',
        en: 'Prince Doran has spent nearly two years at the Water Gardens, watching the children play in the pools while he struggles with his gout. [[obara-sand|Obara Sand]], the eldest of [[oberyn-martell|Oberyn]]’s bastard daughters, demands justice for her father: half the Dornish army to burn Oldtown, the other half for her sister [[nymeria-sand|Lady Nym]] to march up the kingsroad. Doran answers that Oberyn was not murdered but died in single combat, and that Lord [[tywin-lannister|Tywin]] has promised them Ser [[gregor-clegane|Gregor]]’s head. On the road back to Sunspear, Nym says she needs only her sister [[tyene-sand|Tyene]], to kill Cersei, Jaime, Tywin and Tommen, and in the throne room Tyene urges him to crown [[myrcella-baratheon|Myrcella]]. Doran has the three sisters locked at the top of the Spear Tower, and confines [[ellaria-sand|Ellaria]]’s young daughters to the Water Gardens.',
      },
    ),
    onScreen(
      [46, 247, 'watching-from-above'],
      { it: 'Dall’alto dei giardini', en: 'Watching from above' },
      {
        it: 'Dall’alto dei Giardini dell’Acqua il principe Doran e la sua guardia del corpo, [[areo-hotah|Areo Hotah]], guardano [[myrcella-baratheon|Myrcella]] passeggiare con il figlio di Doran, [[trystane-martell|Trystane]]. Doran dice che i due stanno bene insieme, ma che non si rendono conto di quanto sia pericoloso il loro fidanzamento, e che Areo e lui devono proteggerli. Chiede ad Areo se ricorda ancora come si usa la sua ascia dal lungo manico, e Areo gli assicura di sì. Poco dopo [[jaime-lannister|Jaime Lannister]], [[bronn|Bronn]] e le Serpi delle Sabbie vengono a prendere Myrcella, e Areo e le guardie di Doran li arrestano tutti, insieme a [[ellaria-sand|Ellaria]].',
        en: 'From above the Water Gardens, Prince Doran and his bodyguard, [[areo-hotah|Areo Hotah]], watch [[myrcella-baratheon|Myrcella]] stroll with Doran’s son, [[trystane-martell|Trystane]]. Doran says the two look lovely together, but do not realize how dangerous their betrothal is, and that Areo and he must protect them. He asks whether Areo still remembers how to use his longaxe, and Areo assures him that he does. Soon [[jaime-lannister|Jaime Lannister]], [[bronn|Bronn]] and the Sand Snakes come for Myrcella, and Areo and Doran’s guards take them all into custody, with [[ellaria-sand|Ellaria]].',
      },
    ),
    onScreen(
      [49, 310],
      { it: 'Un brindisi al re', en: 'A toast to the king' },
      {
        it: 'Il principe Doran riceve [[jaime-lannister|Jaime Lannister]] in un salotto dei Giardini dell’Acqua, con [[ellaria-sand|Ellaria]], il figlio [[trystane-martell|Trystane]] e [[myrcella-baratheon|Myrcella]]. Quando Jaime racconta della vipera mandata ad Approdo del Re, Doran fulmina Ellaria con lo sguardo. Doran non farà decapitare Jaime: ha visto che cosa fa la guerra e non ne vuole, e brinda a re [[tommen-baratheon|Tommen]]. Myrcella tornerà ad Approdo del Re, e Trystane con lei, a prendere il seggio di [[oberyn-martell|Oberyn]], fratello di Doran, nel concilio ristretto e a mantenere il fidanzamento. Quando Ellaria dice che a Doran manca la spina dorsale, Doran la avverte a bassa voce. Più tardi, nel cortile, Doran fa scegliere a Ellaria tra la fedeltà e la morte: Ellaria si inginocchia, e Doran la perdona, ma non concede terze possibilità.',
        en: 'Prince Doran receives [[jaime-lannister|Jaime Lannister]] in a solar of the Water Gardens, with [[ellaria-sand|Ellaria]], his son [[trystane-martell|Trystane]] and [[myrcella-baratheon|Myrcella]]. When Jaime tells of the viper sent to King’s Landing, Doran glares at Ellaria. Doran will not behead Jaime: he has seen what war does and wants none, and he toasts King [[tommen-baratheon|Tommen]]. Myrcella will go back to King’s Landing, and Trystane with her, to take the seat of his uncle, Doran’s brother [[oberyn-martell|Oberyn]], on the small council and keep the betrothal. When Ellaria says Doran has no spine, Doran quietly warns her. Later, in the courtyard, Doran makes Ellaria choose between allegiance and death: Ellaria kneels, and Doran forgives her, but grants no third chance.',
      },
    ),
    inBooks(
      [49, 266],
      { it: 'I piani del principe', en: 'The prince’s plans' },
      {
        it: 'Il principe Doran fa portare la figlia [[arianne-martell|Arianne]] giù dalla Torre della Lancia da [[areo-hotah|Areo Hotah]]. [[gerold-dayne|Gerold Dayne]] non è stato preso, e la cicatrice che ha lasciato alla principessa [[myrcella-baratheon|Myrcella]], pupilla della loro casa, disonora i Martell. Dorne, ammette Doran, è il meno popoloso dei Sette Regni e non sopravvivrebbe a una guerra aperta con il Trono di Spade, e ser [[balon-swann|Balon Swann]] è in viaggio verso Lancia del Sole. Doran non ha imprigionato i compagni di Arianne, ma li ha mandati lontano, e non le dice chi l’ha tradita. Le rivela che lavora alla rovina di lord [[tywin-lannister|Tywin]] da quando ha saputo di Elia e dei suoi figli, che Dorne sarà di Arianne e che l’aveva promessa al principe [[viserys-targaryen|Viserys]]. Il fratello di Arianne è oltremare per volere di Doran.',
        en: 'Prince Doran has [[areo-hotah|Areo Hotah]] bring his daughter [[arianne-martell|Arianne]] down from the Spear Tower. [[gerold-dayne|Gerold Dayne]] has not been caught, and the scar he left on Princess [[myrcella-baratheon|Myrcella]], a ward of their house, dishonours the Martells. Dorne, Doran admits, is the least populous of the Seven Kingdoms and could not survive open war with the Iron Throne, and Ser [[balon-swann|Balon Swann]] is on his way to Sunspear. Doran has not imprisoned Arianne’s companions but sent them away, and will not tell her who betrayed her. He tells her that he has worked at Lord [[tywin-lannister|Tywin]]’s downfall since he heard of Elia and her children, that Dorne will be Arianne’s, and that he had promised her to Prince [[viserys-targaryen|Viserys]]. Arianne’s brother is overseas on Doran’s errand.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [51, 344, 'the-people-of-dorne'],
      { it: 'Un messaggio per il principe', en: 'A message for the prince' },
      {
        it: 'Nei Giardini dell’Acqua [[ellaria-sand|Ellaria]] aiuta Doran a sedersi sulla sedia a rotelle, e i due ricordano [[oberyn-martell|Oberyn]]. Doran confessa di aver invidiato al fratello la sua vita avventurosa. Poi il maestro di Doran gli porta un messaggio: [[myrcella-baratheon|Myrcella]] è morta. Prima che Doran possa reagire, una delle Serpi delle Sabbie pugnala alla schiena [[areo-hotah|Areo Hotah]], ed Ellaria pugnala Doran al petto. Le altre guardie non fanno nulla. Ellaria rinfaccia a Doran di non aver fatto niente quando sono stati uccisi la sorella e il fratello del principe, e gli dice che ora il popolo di Dorne sta con lei. Doran la supplica di risparmiare il figlio, [[trystane-martell|Trystane]], ma Ellaria lo deride, e Doran muore sul pavimento.',
        en: 'In the Water Gardens, [[ellaria-sand|Ellaria]] helps Doran into his wheelchair, and the two remember [[oberyn-martell|Oberyn]]. Doran says he envied his brother’s adventurous life. Then Doran’s maester brings him a message: [[myrcella-baratheon|Myrcella]] is dead. Before Doran can react, one of the Sand Snakes stabs [[areo-hotah|Areo Hotah]] in the back, and Ellaria stabs Doran in the chest. The other guards do nothing. Ellaria tells Doran that he did nothing when his sister and his brother were killed, and that Dorne’s people now stand with her. Doran begs Ellaria to spare his son, [[trystane-martell|Trystane]], but she scoffs, and Doran dies on the floor.',
      },
    ),
    inBooks(
      [51, 310],
      { it: 'Un’imboscata sulla strada', en: 'An ambush on the road' },
      {
        it: 'A Lancia del Sole Doran offre un banchetto a ser [[balon-swann|Balon Swann]], con la figlia [[arianne-martell|Arianne]] alla sua destra. Balon gli presenta il teschio di ser [[gregor-clegane|Gregor Clegane]], lo invita a occupare il seggio di Dorne nel concilio ristretto e chiede che [[myrcella-baratheon|Myrcella]] e il figlio più piccolo di Doran vadano ad Approdo del Re. Quando Doran propone il mare, Balon obietta che è troppo pericoloso. Poi, nel solario, Doran rivela ad Arianne e alle Serpi delle Sabbie ciò che sa da un amico a corte: [[cersei-lannister|Cersei]] vuole far uccidere il ragazzo lungo la strada per mano di fuorilegge, e l’obiezione di Balon lo conferma. Doran vieta di fare del male ai suoi ospiti. Manda [[obara-sand|Obara]] con Balon a dare la caccia a [[gerold-dayne|Gerold Dayne]], [[nymeria-sand|lady Nym]] al concilio con Myrcella e [[tyene-sand|Tyene]] dal nuovo Alto Septon.',
        en: 'At Sunspear, Doran holds a feast for Ser [[balon-swann|Balon Swann]], with his daughter [[arianne-martell|Arianne]] at his right. Balon presents the skull of Ser [[gregor-clegane|Gregor Clegane]], invites Doran to take Dorne’s seat on the small council, and asks that [[myrcella-baratheon|Myrcella]] and Doran’s youngest son come to King’s Landing. When Doran suggests going by ship, Balon argues that the sea is too dangerous. Afterwards Doran tells Arianne and the Sand Snakes in his solar what a friend at court has told him: [[cersei-lannister|Cersei]] plans to have Doran’s youngest son killed on the road by outlaws, and Balon’s objection to the sea confirms it. Doran forbids any harm to his guests. He sends [[obara-sand|Obara]] with Balon to hunt [[gerold-dayne|Gerold Dayne]], [[nymeria-sand|Lady Nym]] to the council with Myrcella, and [[tyene-sand|Tyene]] to the new High Septon.',
      },
    ),
  ],
  'areo-hotah': [
    inBooks(
      [46, 228],
      { it: 'Il capitano delle guardie', en: 'The captain of guards' },
      {
        it: 'Areo Hotah è il capitano delle guardie del principe [[doran-martell|Doran]] ai Giardini dell’Acqua. Quando [[obara-sand|Obara Sand]] viene a cercare il principe, Areo le sbarra la strada, finché Doran non la fa entrare prima che vengano alle mani. Doran dice ad Areo che deve tornare lui stesso a Lancia del Sole, e Areo gli ricorda che lì c’è la principessa [[myrcella-baratheon|Myrcella]] e che [[arys-oakheart|ser Arys Oakheart]] scrive alla regina [[cersei-lannister|Cersei]]. Areo pensa che un giorno lui e quel cavaliere incroceranno le spade, e che Areo lo ucciderà. Nella sala del trono, quando [[tyene-sand|Tyene]] allunga la mano verso lo zio, Areo batte il calcio dell’ascia sul pavimento e la fa scendere dal palco. Poi, per ordine di Doran, Areo fa rinchiudere Obara, [[nymeria-sand|Nym]] e Tyene nella Torre della Lancia.',
        en: 'Areo Hotah is the captain of [[doran-martell|Prince Doran]]’s guards at the Water Gardens. When [[obara-sand|Obara Sand]] comes to see the prince, Areo bars her way, until Doran calls her in before they come to blows. Doran tells Areo that he himself must go back to Sunspear, and Areo reminds Doran that Princess [[myrcella-baratheon|Myrcella]] is there and that [[arys-oakheart|Ser Arys Oakheart]] writes to Queen [[cersei-lannister|Cersei]]. Areo thinks that one day he and that knight will cross swords, and that Areo will kill him. In the throne room, when [[tyene-sand|Tyene]] reaches out to her uncle, Areo brings the butt of his longaxe down on the floor and orders her off the dais. Then, on Doran’s orders, Areo has Obara, [[nymeria-sand|Nym]] and Tyene locked in the Spear Tower.',
      },
    ),
    onScreen(
      [46, 247, 'watching-from-above'],
      { it: 'Le guardie nei giardini', en: 'Guards in the gardens' },
      {
        it: 'Areo Hotah è con il principe [[doran-martell|Doran]] sopra i Giardini dell’Acqua e guarda [[myrcella-baratheon|Myrcella]] passeggiare con il figlio del principe, [[trystane-martell|Trystane]]. Doran dice che il fidanzamento è pericoloso e che devono proteggere i due ragazzi, e chiede ad Areo se ricorda ancora come si usa la sua ascia dal lungo manico. Areo gli assicura di sì. Quando [[jaime-lannister|Jaime Lannister]] e [[bronn|Bronn]] cercano di portare via Myrcella e le Serpi delle Sabbie li attaccano, Areo e le guardie del principe li circondano tutti e li costringono a gettare le armi. Jaime, Bronn, [[ellaria-sand|Ellaria]] e le Serpi delle Sabbie vengono arrestati.',
        en: 'Areo Hotah stands with [[doran-martell|Prince Doran]] above the Water Gardens, watching [[myrcella-baratheon|Myrcella]] walk with the prince’s son, [[trystane-martell|Trystane]]. Doran says that the betrothal is dangerous and that they must protect the pair, and asks whether Areo still remembers how to use his longaxe. Areo assures him that he does. When [[jaime-lannister|Jaime Lannister]] and [[bronn|Bronn]] try to take Myrcella and the Sand Snakes attack them, Areo and the prince’s guards surround them all and force them to drop their weapons. Jaime, Bronn, [[ellaria-sand|Ellaria]] and the Sand Snakes are taken into custody.',
      },
    ),
    inBooks(
      [46, 247],
      { it: 'La chiatta sul Sangue Verde', en: 'The barge on the Greenblood' },
      {
        it: 'Sul Sangue Verde, Areo Hotah aspetta nella cabina della chiatta su cui la principessa [[arianne-martell|Arianne]] vuole portare [[myrcella-baratheon|Myrcella]] verso ovest. Quando i cavalieri si avvicinano, Areo esce con una dozzina di balestrieri. [[arys-oakheart|Ser Arys Oakheart]] carica la barca: colpito da diversi dardi, raggiunge il ponte e cade sotto l’ascia di Areo. Areo manda dei cavalieri all’inseguimento di [[gerold-dayne|Gerold Dayne]], che è fuggito. Myrcella è carponi, con il sangue che le cola lungo le braccia. Arianne viene portata davanti ad Areo e lo implora di dirle come il padre abbia scoperto il piano; Areo le risponde soltanto che qualcuno ha parlato.',
        en: 'On the Greenblood, Areo Hotah waits in the cabin of the barge on which [[arianne-martell|Princess Arianne]] means to take [[myrcella-baratheon|Myrcella]] west. When the riders draw near, Areo steps out with a dozen crossbowmen. [[arys-oakheart|Ser Arys Oakheart]] charges the boat: struck by several bolts, Arys reaches the deck and falls to Areo’s longaxe. Areo sends horsemen after [[gerold-dayne|Gerold Dayne]], who has fled. Myrcella is on her hands and knees, blood streaming down her arms. Arianne is brought before Areo and begs to know how her father learned of the plan; Areo tells her only that someone told.',
      },
    ),
    onScreen(
      [49, 310],
      { it: 'La condizione del principe', en: 'The prince’s condition' },
      {
        it: 'Areo Hotah scorta [[jaime-lannister|Jaime Lannister]] nel salotto dove il principe [[doran-martell|Doran]] lo riceve. Più tardi Areo porta [[bronn|Bronn]] dalle celle al salotto, dove Bronn chiede scusa a [[trystane-martell|Trystane]] per averlo colpito. I Martell lasceranno partire Bronn con Jaime a una condizione, e Areo la mette in pratica senza dire una parola: colpisce Bronn in faccia con il gomito, così forte da mandarlo a terra. Nel cortile, Areo porta [[ellaria-sand|Ellaria]] e le Serpi delle Sabbie davanti a Doran, che fa scegliere a Ellaria tra giurargli fedeltà e la morte.',
        en: 'Areo Hotah escorts [[jaime-lannister|Jaime Lannister]] into the solar where [[doran-martell|Prince Doran]] receives him. Later Areo leads [[bronn|Bronn]] from the cells to the solar, where Bronn apologizes to [[trystane-martell|Trystane]] for hitting Trystane. The Martells will let Bronn go with Jaime on one condition, and Areo delivers it without a word, striking Bronn in the face with his elbow so hard that Bronn falls to the floor. In the courtyard, Areo brings [[ellaria-sand|Ellaria]] and the Sand Snakes before Doran, who makes Ellaria choose between swearing allegiance to him and death.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [51, 344],
      { it: 'Al fianco del principe', en: 'At the prince’s side' },
      {
        it: 'Areo Hotah è con il principe [[doran-martell|Doran]] nei Giardini dell’Acqua mentre [[ellaria-sand|Ellaria]] aiuta il principe a sedersi sulla sedia a rotelle e i due parlano di [[oberyn-martell|Oberyn]]. Poi il maestro di Doran porta la notizia che [[myrcella-baratheon|Myrcella]] è morta. Prima che Doran possa reagire, una delle Serpi delle Sabbie pugnala Areo alla schiena e lo uccide, ed Ellaria pugnala Doran al petto. Le altre guardie non fanno nulla. Rigirando il pugnale, Ellaria dice a Doran che ora il popolo di Dorne sta con lei.',
        en: 'Areo Hotah is with Prince [[doran-martell|Doran]] in the Water Gardens as [[ellaria-sand|Ellaria]] helps the prince into his wheelchair and the two talk of [[oberyn-martell|Oberyn]]. Then Doran’s maester brings word that [[myrcella-baratheon|Myrcella]] is dead. Before Doran can react, one of the Sand Snakes stabs Areo in the back and kills him, and Ellaria stabs Doran in the chest. The other guards do nothing. Twisting her knife, Ellaria tells Doran that the people of Dorne are with her now.',
      },
    ),
    inBooks(
      [51, 310],
      { it: 'Un avversario più duro', en: 'A harder foe' },
      {
        it: 'Areo Hotah è al banchetto di Lancia del Sole in cui ser [[balon-swann|Balon Swann]] della Guardia reale porta al principe [[doran-martell|Doran]] il teschio di ser [[gregor-clegane|Gregor Clegane]]. Osservando Balon, Areo lo giudica un avversario più duro di quanto fosse ser [[arys-oakheart|Arys Oakheart]], e si chiede se anche con lui si arriverà a combattere. Areo nota che le figlie di Oberyn non si uniscono al brindisi a re [[tommen-baratheon|Tommen]]. Dopo il banchetto Areo è nel solario del principe mentre Doran espone i suoi piani ad [[arianne-martell|Arianne]], [[obara-sand|Obara]], [[nymeria-sand|lady Nym]] e [[tyene-sand|Tyene]]: [[myrcella-baratheon|Myrcella]] dovrà dire a Balon che è stato [[gerold-dayne|Gerold Dayne]] a uccidere Arys.',
        en: 'Areo Hotah is at the feast in Sunspear where Ser [[balon-swann|Balon Swann]] of the Kingsguard brings Prince [[doran-martell|Doran]] the skull of Ser [[gregor-clegane|Gregor Clegane]]. Watching Balon, Areo judges him a harder foe than Ser [[arys-oakheart|Arys Oakheart]] was, and wonders whether it will come to a fight between them too. Areo notes that Oberyn’s daughters do not join the toast to King [[tommen-baratheon|Tommen]]. After the feast Areo is in Doran’s solar while the prince shares his plans with [[arianne-martell|Arianne]], [[obara-sand|Obara]], [[nymeria-sand|Lady Nym]] and [[tyene-sand|Tyene]]: [[myrcella-baratheon|Myrcella]] is to tell Balon that it was [[gerold-dayne|Gerold Dayne]] who killed Arys.',
      },
    ),
  ],
  'trystane-martell': [
    onScreen(
      [46, 247, 'dornish-robes'],
      { it: 'Due sconosciuti', en: 'Two strangers' },
      {
        it: 'Trystane Martell, il figlio del principe [[doran-martell|Doran]], passeggia per i Giardini dell’Acqua con la promessa sposa, la principessa [[myrcella-baratheon|Myrcella]], mentre Doran e [[areo-hotah|Areo Hotah]] li guardano dall’alto. Mentre i due si baciano, [[jaime-lannister|Jaime Lannister]] e [[bronn|Bronn]] li sorprendono in vesti dorniane, e Jaime cerca di convincere Myrcella a partire con lui. Insospettito dalle macchie di sangue sulle loro vesti, Trystane cerca di sguainare la spada, ma Bronn lo stende subito. Poi le Serpi delle Sabbie attaccano gli intrusi, finché Areo e le guardie del principe non li circondano tutti e li arrestano.',
        en: 'Trystane Martell, [[doran-martell|Prince Doran]]’s son, strolls through the Water Gardens with his betrothed, Princess [[myrcella-baratheon|Myrcella]], while Doran and [[areo-hotah|Areo Hotah]] watch from above. As the two kiss, [[jaime-lannister|Jaime Lannister]] and [[bronn|Bronn]] come upon them in Dornish robes, and Jaime tries to convince Myrcella to leave with him. Suspicious of the bloodstains on their robes, Trystane tries to draw his sword, but Bronn quickly knocks him down. Then the Sand Snakes attack the intruders, until Areo and the prince’s guards surround them all and take them into custody.',
      },
    ),
    onScreen(
      [49, 310],
      { it: 'Un seggio nel concilio', en: 'A seat on the council' },
      {
        it: 'Trystane siede accanto alla principessa [[myrcella-baratheon|Myrcella]] quando il padre, il principe [[doran-martell|Doran]], riceve [[jaime-lannister|Jaime Lannister]]. Doran accetta di rimandare Myrcella ad Approdo del Re, come ordina re [[tommen-baratheon|Tommen]], ma Trystane partirà con lei per prendere il seggio dello zio [[oberyn-martell|Oberyn]] nel concilio ristretto, e il fidanzamento resterà valido. Myrcella è felicissima. Quando si parla di [[bronn|Bronn]], che ha steso Trystane nei giardini, Trystane dice di aver imparato da Doran il valore della clemenza, ma pone una condizione: [[areo-hotah|Areo Hotah]] colpisce Bronn in faccia con il gomito, per ripagarlo.',
        en: 'Trystane sits with Princess [[myrcella-baratheon|Myrcella]] when his father, [[doran-martell|Prince Doran]], receives [[jaime-lannister|Jaime Lannister]]. Doran agrees to send Myrcella back to King’s Landing, as King [[tommen-baratheon|Tommen]] commands, but Trystane will go with her, to take his uncle [[oberyn-martell|Oberyn]]’s seat on the small council, and the betrothal will stand. Myrcella is delighted. When talk turns to [[bronn|Bronn]], who knocked Trystane down in the gardens, Trystane says he has learned the value of mercy from Doran, but sets one condition: [[areo-hotah|Areo Hotah]] strikes Bronn in the face with his elbow, as payback.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [51, 310, 'aboard-the-princes-ship'],
      { it: 'La scelta dell’avversaria', en: 'A choice of opponent' },
      {
        it: 'Trystane è sulla sua nave quando due delle Serpi delle Sabbie, [[obara-sand|Obara]] e un’altra delle sorelle, salgono a bordo e annunciano di essere venute a ucciderlo. La sorella di Obara lascia scegliere a Trystane quale delle due affrontare, e Trystane sceglie la sorella. Mentre Trystane la fronteggia, Obara gli trafigge la nuca con una lancia, e il principe muore.',
        en: 'Trystane is on his ship when two of the Sand Snakes, [[obara-sand|Obara]] and another of the sisters, board it and announce that they have come to kill him. Obara’s sister lets Trystane choose which of the two he will fight, and Trystane chooses the sister. As Trystane faces her, Obara drives a spear through the back of his head, and he dies.',
      },
    ),
  ],
  'obara-sand': [
    inBooks(
      [44, 228],
      { it: 'Metà dell’esercito', en: 'Half the army' },
      {
        it: 'Obara Sand è la maggiore delle figlie bastarde di [[oberyn-martell|Oberyn Martell]]. Ai Giardini dell’Acqua Areo Hotah le sbarra la strada, finché lo zio, il principe [[doran-martell|Doran]], non la fa entrare. Obara chiede giustizia per il padre: metà dell’esercito di Dorne per marciare su Vecchia Città e bruciarla, l’altra metà alla sorella [[nymeria-sand|lady Nym]] per risalire la strada del Re. Doran risponde che Oberyn è morto in singolar tenzone e non è stato assassinato, e che lord [[tywin-lannister|Tywin]] ha promesso loro la testa di ser [[gregor-clegane|Gregor]]. Obara deride lo zio per la sua mitezza e se ne va a grandi passi, con l’ordine di aspettare la sua parola a Lancia del Sole. Più tardi Doran la fa rinchiudere in una cella in cima alla Torre della Lancia.',
        en: 'Obara Sand is the eldest of [[oberyn-martell|Oberyn Martell]]’s bastard daughters. At the Water Gardens Areo Hotah bars her way, until her uncle, [[doran-martell|Prince Doran]], calls her in. Obara demands justice for her father: half the Dornish army, to march on Oldtown and burn it, and the other half for her sister [[nymeria-sand|Lady Nym]], to march up the kingsroad. Doran answers that Oberyn died in single combat and was not murdered, and that Lord [[tywin-lannister|Tywin]] has promised them Ser [[gregor-clegane|Gregor]]’s head. Obara mocks her uncle for his meekness and stalks off, told to await his word in Sunspear. Later Doran has her locked in a cell at the top of the Spear Tower.',
      },
    ),
    onScreen(
      [44, 239],
      { it: 'La lancia', en: 'The spear' },
      {
        it: 'Obara è la maggiore delle figlie bastarde di [[oberyn-martell|Oberyn Martell]], le Serpi delle Sabbie, ed è figlia di una contadina. Fuori da Lancia del Sole, Obara e due delle sorelle incontrano [[ellaria-sand|Ellaria Sand]], che vuole uccidere [[myrcella-baratheon|Myrcella]] per scatenare una guerra. Obara racconta a Ellaria che il capitano pentoshi che ha portato [[jaime-lannister|Jaime Lannister]] a Dorne ha cercato di venderle a Planky Town la notizia dell’arrivo di Jaime, e le sorelle lo hanno sepolto fino al collo nella sabbia sotto un secchio di scorpioni. Quando Ellaria le chiede se è con lei, Obara racconta di quando Oberyn venne a prenderla, gettò la lancia ai suoi piedi, indicò le lacrime della madre di Obara e le disse di scegliere. Obara scelse la lancia tanto tempo fa, dice, e con la sua lancia trafigge la testa del capitano.',
        en: 'Obara is the eldest of [[oberyn-martell|Oberyn Martell]]’s bastard daughters, the Sand Snakes, and the daughter of a peasant woman. Outside Sunspear, Obara and two of her sisters meet [[ellaria-sand|Ellaria Sand]], who wants to kill [[myrcella-baratheon|Myrcella]] to start a war. Obara tells Ellaria that the Pentoshi captain who brought [[jaime-lannister|Jaime Lannister]] to Dorne tried to sell her news of Jaime’s arrival in Planky Town, and the sisters have buried him to the neck in the sand under a bucket of scorpions. When Ellaria asks whether she is with her, Obara tells how Oberyn once came for her, threw his spear at her feet, pointed to her mother’s tears and told her to choose. Obara chose the spear long ago, she says, and throws hers through the captain’s head.',
      },
    ),
    onScreen(
      [46, 247, 'for-oberyn'],
      { it: 'Lo scontro nei giardini', en: 'The fight in the gardens' },
      {
        it: 'Mandate da [[ellaria-sand|Ellaria]], Obara e due delle sorelle vanno a rapire [[myrcella-baratheon|Myrcella]] ai Giardini dell’Acqua. Trovano già lì [[jaime-lannister|Jaime Lannister]] e [[bronn|Bronn]], che cercano di portarla via. Obara attacca Jaime con la lancia e lo allontana da Myrcella, mentre le sorelle combattono contro Bronn. Obara ordina a una sorella di staccarsi e prendere la principessa, ma [[areo-hotah|Areo Hotah]] e le guardie del principe [[doran-martell|Doran]] le tagliano la strada e costringono tutti a gettare le armi. Obara viene arrestata con le sorelle, Ellaria, Jaime e Bronn.',
        en: 'Sent by [[ellaria-sand|Ellaria]], Obara and two of her sisters go to abduct [[myrcella-baratheon|Myrcella]] in the Water Gardens. They find [[jaime-lannister|Jaime Lannister]] and [[bronn|Bronn]] already there, trying to take her away. Obara attacks Jaime with her spear and drives him away from Myrcella, while her sisters fight Bronn. Obara orders one sister to break away and take the princess, but [[areo-hotah|Areo Hotah]] and [[doran-martell|Prince Doran]]’s guards cut them off and force them all to drop their weapons. Obara is taken into custody with her sisters, Ellaria, Jaime and Bronn.',
      },
    ),
    onScreen(
      [49, 310],
      { it: 'Davanti al principe', en: 'Before the prince' },
      {
        it: 'Nelle celle dei Giardini dell’Acqua, Obara cerca di dormire mentre due delle sorelle si allenano a combattere per noia, e le guardie vengono a liberare [[bronn|Bronn]]. Più tardi [[areo-hotah|Areo Hotah]] porta Obara, le sorelle ed [[ellaria-sand|Ellaria]] davanti al principe [[doran-martell|Doran]], nel cortile. Doran lascia a Ellaria la scelta tra giurargli fedeltà e la morte. Trattenendo le lacrime, Ellaria si inginocchia e gli bacia la mano, e Doran la perdona, avvertendola che non crede nelle terze possibilità.',
        en: 'In the cells of the Water Gardens, Obara tries to sleep while two of her sisters spar out of boredom, and the guards come to free [[bronn|Bronn]]. Later [[areo-hotah|Areo Hotah]] brings Obara, her sisters and [[ellaria-sand|Ellaria]] before [[doran-martell|Prince Doran]] in the courtyard. Doran gives Ellaria the choice between swearing allegiance to him and death. Holding back tears, Ellaria kneels and kisses his hand, and Doran forgives her, warning that he does not believe in third chances.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    onScreen(
      [51, 310, 'aboard-the-princes-ship'],
      { it: 'Sulla nave del principe', en: 'Aboard the prince’s ship' },
      {
        it: 'Obara e un’altra delle Serpi delle Sabbie salgono sulla nave di [[trystane-martell|Trystane]], il figlio del principe Doran, e annunciano di essere venute a ucciderlo. La sorella di Obara lascia scegliere a Trystane quale delle due affrontare, e Trystane sceglie la sorella. Mentre Trystane la fronteggia, Obara gli trafigge la nuca con una lancia, e il principe cade morto.',
        en: 'Obara and another of the Sand Snakes come aboard the ship of Prince Doran’s son, [[trystane-martell|Trystane]], and announce that they have come to kill him. Obara’s sister lets Trystane choose which of the two he will fight, and Trystane chooses the sister. While Trystane faces her, Obara drives a spear through the back of his head, and he falls dead.',
      },
    ),
    onScreen(
      [60, 344],
      { it: 'Zittita', en: 'Cut short' },
      {
        it: 'Obara e le altre Serpi delle Sabbie sono con [[ellaria-sand|Ellaria]] nei Giardini dell’Acqua quando arriva [[olenna-tyrell|Olenna Tyrell]], in lutto per il figlio e per i nipoti. Quando Obara prova a parlare, Olenna la deride per il nome e per l’aspetto, e zittisce anche le altre Serpi delle Sabbie. Ellaria propone di allearsi contro [[cersei-lannister|Cersei]], che ha mosso guerra a entrambe le parti. Olenna risponde che non è la sopravvivenza ciò che cerca, ed Ellaria le offre giustizia e vendetta. In quel momento [[varys|Varys]] si fa avanti e dà un nome allo scopo dell’alleanza: fuoco e sangue.',
        en: 'Obara and the other Sand Snakes are with [[ellaria-sand|Ellaria]] in the Water Gardens when [[olenna-tyrell|Olenna Tyrell]] comes, in mourning for her son and grandchildren. When Obara tries to speak, Olenna mocks Obara’s name and looks, and silences the other Sand Snakes too. Ellaria proposes that the two sides work together against [[cersei-lannister|Cersei]], who has made war on them both. Olenna answers that survival is not what she is after, and Ellaria offers her justice and vengeance. At that, [[varys|Varys]] steps out and gives the alliance its aim: fire and blood.',
      },
    ),
    inBooks(
      [51, 310],
      { it: 'Verso Alto Eremo', en: 'To High Hermitage' },
      {
        it: 'Liberata dalla Torre della Lancia per ordine del principe [[doran-martell|Doran]], Obara è al banchetto di Lancia del Sole in cui ser [[balon-swann|Balon Swann]] porta il teschio di ser [[gregor-clegane|Gregor Clegane]], e non si unisce al brindisi a re [[tommen-baratheon|Tommen]]. Più tardi Obara spinge la sedia di Doran fino al solario, con troppa foga per i gusti del principe, e dà al teschio un bacio beffardo. Quando Obara definisce la morte della Montagna un inizio e invoca la guerra contro i Lannister, [[ellaria-sand|Ellaria]] si allarma. Doran si fa giurare fedeltà da Obara e dalle sorelle prima di rivelare il complotto di [[cersei-lannister|Cersei]] contro il figlio più piccolo di Doran. Poi Doran ordina a Obara di guidare ser Balon fino ad Alto Eremo, per dare la caccia a [[gerold-dayne|Gerold Dayne]].',
        en: 'Freed from the Spear Tower by Prince [[doran-martell|Doran]], Obara is at the feast in Sunspear where Ser [[balon-swann|Balon Swann]] brings the skull of Ser [[gregor-clegane|Gregor Clegane]], and she does not join the toast to King [[tommen-baratheon|Tommen]]. Afterwards Obara wheels Doran to his solar, too roughly for his liking, and gives the skull a mocking kiss. When Obara calls the Mountain’s death a start and speaks for war with the Lannisters, [[ellaria-sand|Ellaria]] is alarmed. Doran has Obara and her sisters swear loyalty to him before he tells them of [[cersei-lannister|Cersei]]’s plot against Doran’s youngest son. Then Doran orders Obara to lead Ser Balon to High Hermitage, to hunt down [[gerold-dayne|Gerold Dayne]].',
      },
    ),
    // The war in the south (#2770).
    onScreen(
      [62, 344],
      { it: 'La sua stessa lancia', en: 'Her own spear' },
      {
        it: 'Obara è in mare con le sorellastre e con [[ellaria-sand|Ellaria]], sulla flotta di [[asha-greyjoy|Yara]] diretta a Dorne. Sotto coperta Obara e una delle sorelle scherzano sull’uccidere i Lannister e prendono in giro la terza, la figlia di Ellaria. Quando di notte le navi di [[euron-greyjoy|Euron]] attaccano, Obara affronta Euron con la lancia e lo ferisce. Euron la disarma e la trafigge con la sua stessa lancia, poi strangola la sorellastra di Obara con la frusta della sorellastra stessa. I corpi delle due sorelle restano sulla prua della nave di Yara, dove [[theon-greyjoy|Theon]], in acqua, li vede.',
        en: 'Obara is at sea with her half-sisters and [[ellaria-sand|Ellaria]], on [[asha-greyjoy|Yara]]’s fleet, bound for Dorne. Below deck Obara and one sister joke about killing Lannisters and tease the third, Ellaria’s daughter. When [[euron-greyjoy|Euron]]’s ships attack by night, Obara faces Euron with her spear and wounds him. Euron disarms her and runs her through with her own spear, then strangles Obara’s half-sister with the half-sister’s whip. The two sisters’ bodies are left on the prow of Yara’s ship, where [[theon-greyjoy|Theon]], in the water, sees them.',
      },
    ),
  ],
  'nymeria-sand': [
    inBooks(
      [42, 228],
      { it: 'Diciassette anni', en: 'Seventeen years' },
      {
        it: 'Sulla strada del ritorno verso Lancia del Sole, il seguito del principe Doran incontra lady Nym, una delle figlie bastarde di [[oberyn-martell|Oberyn Martell]]. È molto più diplomatica della sorella maggiore Obara, ma decisa quanto lei a vendicare il padre. Nym si fa beffe della guerra chiesta da Obara: le basta la sorella [[tyene-sand|Tyene]], e insieme uccideranno la regina [[cersei-lannister|Cersei]], [[jaime-lannister|Jaime]], lord [[tywin-lannister|Tywin]] e re [[tommen-baratheon|Tommen]]. Doran dice che Oberyn doveva soltanto prendere la misura della corte di [[joffrey-baratheon|Joffrey]], non vendicare Elia. Nym risponde che le sorelle e lei non aspetteranno diciassette anni per la loro vendetta. Più tardi Doran fa rinchiudere Nym nella Torre della Lancia.',
        en: 'On the road back to Sunspear, Prince Doran’s party comes upon Lady Nym, one of [[oberyn-martell|Oberyn Martell]]’s bastard daughters. She is far more tactful than her elder sister Obara, but just as set on avenging their father. Nym scoffs at Obara’s call for war: she needs only her sister [[tyene-sand|Tyene]], and the two of them will kill Queen [[cersei-lannister|Cersei]], [[jaime-lannister|Jaime]], Lord [[tywin-lannister|Tywin]] and King [[tommen-baratheon|Tommen]]. Doran says that Oberyn was only meant to take the measure of [[joffrey-baratheon|Joffrey]]’s court, not to avenge Elia. Nym answers that her sisters and she will not wait seventeen years for their vengeance. Later Doran has Nym locked in the Spear Tower.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    inBooks(
      [51, 310],
      { it: 'Il seggio di Dorne', en: 'Dorne’s seat' },
      {
        it: 'Liberata dalla Torre della Lancia, lady Nym è al banchetto di Lancia del Sole in cui ser [[balon-swann|Balon Swann]] presenta il teschio di ser [[gregor-clegane|Gregor Clegane]], e come le sorelle non si unisce al brindisi a re [[tommen-baratheon|Tommen]]. Più tardi, nel solario del principe [[doran-martell|Doran]], Doran si fa giurare fedeltà da Nym, da [[obara-sand|Obara]] e da [[tyene-sand|Tyene]], poi rivela che [[cersei-lannister|Cersei]] trama per far uccidere il figlio più piccolo di Doran lungo la strada. Le sorelle sono furiose, ma Doran vieta loro di fare del male a Balon, che è suo ospite. Nym dovrà invece riportare [[myrcella-baratheon|Myrcella]] ad Approdo del Re e occupare il seggio di Dorne nel concilio ristretto.',
        en: 'Released from the Spear Tower, Lady Nym is at the feast in Sunspear where Ser [[balon-swann|Balon Swann]] presents the skull of Ser [[gregor-clegane|Gregor Clegane]], and like her sisters she does not join the toast to King [[tommen-baratheon|Tommen]]. Afterwards, in Prince [[doran-martell|Doran]]’s solar, Doran has Nym, [[obara-sand|Obara]] and [[tyene-sand|Tyene]] swear loyalty to him, then tells them that [[cersei-lannister|Cersei]] plots to have Doran’s youngest son killed on the road. The sisters are enraged, but Doran forbids them to harm Balon, a guest under his roof. Instead Nym is to take [[myrcella-baratheon|Myrcella]] back to King’s Landing and claim Dorne’s seat on the small council.',
      },
    ),
  ],
  'tyene-sand': [
    inBooks(
      [42, 228],
      { it: 'Il ricamo', en: 'The embroidery' },
      {
        it: 'Tyene Sand, un’altra delle figlie bastarde di [[oberyn-martell|Oberyn Martell]], aspetta lo zio, il principe Doran, nella sala del trono di Lancia del Sole, ricamando. Gli offre la stoffa, che ritrae il padre su un destriero delle sabbie, perché Doran non dimentichi Oberyn. Lo esorta a dare subito in sposa [[myrcella-baratheon|Myrcella]] a suo figlio e a incoronarla, come si usa a Dorne: la regina reggente e Alto Giardino marcerebbero su Dorne e si dissanguerebbero nei suoi passi e nei suoi deserti. Quando Tyene allunga la mano verso lo zio, il capitano delle guardie batte il calcio dell’ascia sul pavimento e le ordina di scendere dal palco. Dopo che se n’è andata, un maestro controlla che il principe non sia stato punto dagli aghi di Tyene. Poco dopo Doran la fa rinchiudere nella Torre della Lancia.',
        en: 'Tyene Sand, another of [[oberyn-martell|Oberyn Martell]]’s bastard daughters, waits for her uncle, Prince Doran, in the throne room at Sunspear, embroidering. She offers him the cloth, which shows her father on a sand steed, so that Doran will not forget Oberyn. She urges him to wed his son to [[myrcella-baratheon|Myrcella]] now and crown her, as is the Dornish way: the queen regent and Highgarden would march on Dorne and bleed in its passes and deserts. When Tyene reaches out to her uncle, the captain of his guards brings the butt of his longaxe down on the floor and orders her off the dais. After she leaves, a maester checks the prince for pricks from her needles. Soon after, Doran has her locked in the Spear Tower.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    inBooks(
      [51, 310],
      { it: 'Vicina all’Alto Septon', en: 'Close to the High Septon' },
      {
        it: 'Liberata con le sorelle dalla Torre della Lancia, Tyene è al banchetto di Lancia del Sole quando ser [[balon-swann|Balon Swann]] porta al principe [[doran-martell|Doran]] il teschio di ser [[gregor-clegane|Gregor Clegane]]. Tyene è contenta di sapere che la Montagna ha urlato per giorni prima che il veleno lo uccidesse, e quando si brinda a re [[tommen-baratheon|Tommen]] declina con un mormorio. Più tardi, nel solario di Doran, il principe si fa giurare fedeltà da Tyene, da [[obara-sand|Obara]] e da [[nymeria-sand|lady Nym]] prima di rivelare i suoi piani. Tyene andrà ad Approdo del Re con Nym e, vestita da septa, cercherà di conquistare la fiducia del nuovo Alto Septon.',
        en: 'Freed with her sisters from the Spear Tower, Tyene is at the feast in Sunspear when Ser [[balon-swann|Balon Swann]] brings Prince [[doran-martell|Doran]] the skull of Ser [[gregor-clegane|Gregor Clegane]]. Tyene is pleased to learn that the Mountain screamed for days before the poison killed him, and when a toast is raised to King [[tommen-baratheon|Tommen]], she declines with a murmur. Afterwards, in Doran’s solar, the prince has Tyene, [[obara-sand|Obara]] and [[nymeria-sand|Lady Nym]] swear their loyalty before he shares his plans. Tyene is to go to King’s Landing with Nym and, dressed as a septa, win the confidence of the new High Septon.',
      },
    ),
    // The war in the south (#2770).
    onScreen(
      [63, 344, 'eurons-gift'],
      { it: 'Un bacio nella cella', en: 'A kiss in the cell' },
      {
        it: 'Catturata in mare con la madre, [[ellaria-sand|Ellaria]], Tyene viene fatta sfilare da [[euron-greyjoy|Euron]] per Approdo del Re insieme a [[asha-greyjoy|Yara]], sotto il lancio di frutta marcia, e lasciata ai piedi di [[cersei-lannister|Cersei]], che Tyene fissa con aria di sfida. In una cella della Fortezza Rossa, Tyene ed Ellaria vengono imbavagliate e incatenate a pareti opposte. Cersei loda la bellezza di Tyene, le toglie il bavaglio e la bacia sulle labbra. Tyene chiama la madre prima che [[qyburn|Qyburn]] la imbavagli di nuovo. Il bacio portava il veleno con cui Ellaria ha ucciso [[myrcella-baratheon|Myrcella]]: Qyburn dice che Tyene morirà di certo, ma nessuno sa quando. Rimaste sole, madre e figlia cercano di raggiungersi, ma le catene le tengono separate.',
        en: 'Taken at sea with her mother, [[ellaria-sand|Ellaria]], Tyene is paraded through King’s Landing by [[euron-greyjoy|Euron]] along with [[asha-greyjoy|Yara]], pelted with rotten fruit, and left at the feet of [[cersei-lannister|Cersei]], at whom Tyene stares in defiance. In a cell of the Red Keep, Tyene and Ellaria are gagged and chained to facing walls. Cersei praises Tyene’s beauty, removes Tyene’s gag and kisses her on the lips. Tyene cries out to her mother until [[qyburn|Qyburn]] puts the gag back. The kiss carried the poison Ellaria used to kill [[myrcella-baratheon|Myrcella]]: Qyburn says that Tyene will surely die, though no one knows when. Left alone, mother and daughter try to reach each other, but the chains keep them apart.',
      },
    ),
  ],
  'arianne-martell': [
    inBooks(
      [42, 228],
      { it: 'Il ritorno del principe', en: 'The prince comes home' },
      {
        it: 'Il principe Doran torna dai Giardini dell’Acqua a Lancia del Sole, dove la folla assale il suo seguito chiedendo vendetta per la Vipera Rossa, suo fratello [[oberyn-martell|Oberyn]]. Al Palazzo Vecchio la figlia di Doran, la principessa Arianne, accoglie il padre e gli dice che la cugina [[tyene-sand|Tyene Sand]] lo aspetta nella sala del trono. Tyene esorta Doran a incoronare la principessa [[myrcella-baratheon|Myrcella]]. Poco dopo Doran fa rinchiudere Tyene e le sorellastre, Obara e [[nymeria-sand|lady Nym]], nella Torre della Lancia, e confina ai Giardini dell’Acqua le figlie piccole di [[ellaria-sand|Ellaria]].',
        en: 'Prince Doran returns from the Water Gardens to Sunspear, where townspeople accost his retinue, calling for vengeance for the Red Viper, his brother [[oberyn-martell|Oberyn]]. In the Old Palace, Doran’s daughter, Princess Arianne, greets her father and tells him that her cousin [[tyene-sand|Tyene Sand]] awaits him in the throne room. Tyene urges Doran to crown Princess [[myrcella-baratheon|Myrcella]]. Soon after, Doran has Tyene and her half-sisters, Obara and [[nymeria-sand|Lady Nym]], locked in the Spear Tower, and confines [[ellaria-sand|Ellaria]]’s young daughters to the Water Gardens.',
      },
    ),
    inBooks(
      [42, 239, 'two-princesses'],
      { it: 'Un incontro segreto', en: 'A secret meeting' },
      {
        it: 'In un luogo segreto di Lancia del Sole, Arianne incontra il suo amante, [[arys-oakheart|ser Arys Oakheart]], venuto con l’intenzione di chiudere la loro storia. Arianne risponde a ogni suo dubbio: altri cavalieri della Guardia reale hanno infranto i voti, e lo disonorano i mostri che ha servito. Gli dice che a Dorne regna il primogenito, quindi il trono spetterebbe a [[myrcella-baratheon|Myrcella]] e non al fratello [[tommen-baratheon|Tommen]], e che il principe Doran vuole portare Myrcella ai Giardini dell’Acqua per tenerla lontana da chi vorrebbe incoronarla. Se le Serpi delle Sabbie possono essere rinchiuse per averlo voluto, dice Arianne, può esserlo anche lei. Crede che suo fratello, a cui una lettera del padre prometteva Dorne, sia oltre il Mare Stretto ad assoldare la Compagnia Dorata. Arys giura di difendere il diritto di Myrcella al trono, e quello di Arianne.',
        en: 'In a secret place in Sunspear, Arianne meets her lover, [[arys-oakheart|Ser Arys Oakheart]], who has come meaning to end it. Arianne answers each of his doubts: other Kingsguard broke their vows, and it is the monsters he has served that dishonour him. She tells him that in Dorne the eldest child rules, so the throne should be [[myrcella-baratheon|Myrcella]]’s and not her brother [[tommen-baratheon|Tommen]]’s, and that Prince Doran means to move Myrcella to the Water Gardens to keep her from those who would crown her. If the Sand Snakes can be locked up for wanting that, Arianne says, so can she. She believes that her brother, whom a letter of their father’s promised Dorne, is across the narrow sea hiring the Golden Company. Arys swears to defend Myrcella’s right to rule, and Arianne’s.',
      },
    ),
    inBooks(
      [46, 247],
      { it: 'Il pozzo di Shandystone', en: 'The well at Shandystone' },
      {
        it: 'A un pozzo nascosto a Shandystone, Arianne e i suoi compagni aspettano [[myrcella-baratheon|Myrcella]] e [[arys-oakheart|ser Arys]]. Arianne si fida di tutti tranne che di [[gerold-dayne|Gerold Dayne]], la Stella Nera, che le dice che il piano non funzionerà e che una guerra si comincia con l’acciaio. Quando Myrcella arriva, Arianne le presenta i compagni. Durante la cavalcata notturna verso il Sangue Verde, Arianne spiega a Myrcella che vogliono incoronarla regina, perché il fratello di Myrcella, [[tommen-baratheon|Tommen]], è nelle mani di cattivi consiglieri. Al fiume, dalla chiatta esce [[areo-hotah|Areo Hotah]] con una dozzina di balestrieri. Arys carica e cade sotto l’ascia di Areo; Gerold fugge. Arianne cade da cavallo e vede Myrcella carponi, con il sangue che le cola lungo le braccia. Davanti ad Areo, Arianne chiede come l’abbia saputo il padre, e Areo risponde soltanto che qualcuno ha parlato.',
        en: 'At a hidden well at Shandystone, Arianne and her companions wait for [[myrcella-baratheon|Myrcella]] and [[arys-oakheart|Ser Arys]]. Arianne trusts them all except [[gerold-dayne|Gerold Dayne]], the Darkstar, who tells her the plan will not work and that a war is begun with steel. When Myrcella arrives, Arianne introduces her to the companions. On the night ride to the Greenblood, Arianne tells Myrcella that they mean to crown her queen, because Myrcella’s brother [[tommen-baratheon|Tommen]] is in the hands of evil councillors. At the river, [[areo-hotah|Areo Hotah]] steps from the barge with a dozen crossbowmen. Arys charges and falls to Areo’s longaxe; Gerold flees. Arianne falls from her horse and sees Myrcella on her hands and knees, blood streaming down her arms. Brought before Areo, Arianne asks how her father knew, and Areo answers only that someone told.',
      },
    ),
    inBooks(
      [49, 266],
      { it: 'Settimane nella torre', en: 'Weeks in the tower' },
      {
        it: 'Arianne è prigioniera in cima alla Torre della Lancia. Non si aspettava che [[gerold-dayne|Gerold Dayne]] attaccasse [[myrcella-baratheon|Myrcella]]: Gerold è fuggito, ma ha lasciato una terribile cicatrice sul viso di Myrcella. Passano settimane in cui nessuno le rivolge la parola; una giovane serva accetta di portare una sua lettera a lord Fowler e non torna più. Poi [[areo-hotah|Areo Hotah]] la conduce dal padre. Il principe [[doran-martell|Doran]] le dice che la ferita di Myrcella ha disonorato la loro casa, che Dorne non sopravvivrebbe a una guerra con il Trono di Spade e che ser [[balon-swann|Balon Swann]] sta arrivando a Lancia del Sole. Arianne lo accusa di averla delusa per anni. Doran le rivela che Dorne sarà sua, che l’aveva promessa al principe [[viserys-targaryen|Viserys]] e che il fratello di Arianne è oltremare per volere del padre.',
        en: 'Arianne is a prisoner at the top of the Spear Tower. She never expected [[gerold-dayne|Gerold Dayne]] to attack [[myrcella-baratheon|Myrcella]]: Gerold escaped, but left a terrible scar on Myrcella’s face. Weeks pass with no one speaking to her; a young serving girl agrees to carry a letter of hers to Lord Fowler and never comes back. Then [[areo-hotah|Areo Hotah]] brings her before her father. [[doran-martell|Prince Doran]] tells her that Myrcella’s wound has dishonoured their house, that Dorne could not survive a war with the Iron Throne, and that Ser [[balon-swann|Balon Swann]] is on his way to Sunspear. Arianne tells him he has disappointed her for years. Doran reveals that Dorne will be hers, that he had promised her to Prince [[viserys-targaryen|Viserys]], and that Arianne’s brother is overseas on their father’s errand.',
      },
    ),
    // The sixth stage, Dorne and the Reach (#1980).
    inBooks(
      [51, 310],
      { it: 'Alla destra del padre', en: 'At her father’s right' },
      {
        it: 'Liberata dalla Torre della Lancia e ormai a conoscenza dei piani del padre, Arianne siede alla destra del principe [[doran-martell|Doran]], un posto di grande onore, al banchetto di Lancia del Sole per ser [[balon-swann|Balon Swann]], e guarda Balon presentare il teschio di ser [[gregor-clegane|Gregor Clegane]]. Arianne flirta con Balon, ma lui è più difficile da sviare di quanto fosse [[arys-oakheart|Arys]]. Più tardi Arianne raggiunge il padre e le Serpi delle Sabbie nel solario del principe. Arianne ha convinto [[myrcella-baratheon|Myrcella]] a dire a Balon che è stato [[gerold-dayne|Gerold Dayne]] a ferirla e a uccidere Arys, e Doran spiega che [[obara-sand|Obara]] guiderà Balon fino ad Alto Eremo. Doran rivela anche che [[cersei-lannister|Cersei]] vuole far uccidere lungo la strada per Approdo del Re il fratello più piccolo di Arianne.',
        en: 'Freed from the Spear Tower and now aware of her father’s plans, Arianne sits at Prince [[doran-martell|Doran]]’s right, a place of high honour, at the feast in Sunspear for Ser [[balon-swann|Balon Swann]], and watches Balon present the skull of Ser [[gregor-clegane|Gregor Clegane]]. Arianne flirts with Balon, but he is harder to sway than [[arys-oakheart|Arys]] was. Afterwards Arianne joins her father and the Sand Snakes in his solar. Arianne has persuaded [[myrcella-baratheon|Myrcella]] to tell Balon that it was [[gerold-dayne|Gerold Dayne]] who wounded her and killed Arys, and Doran explains that [[obara-sand|Obara]] is to lead Balon to High Hermitage. Doran also reveals that [[cersei-lannister|Cersei]] means to have Arianne’s youngest brother killed on the road to King’s Landing.',
      },
    ),
  ],
  'gerold-dayne': [
    inBooks(
      [46, 247],
      { it: 'La Stella Nera', en: 'The Darkstar' },
      {
        it: 'Gerold Dayne, la Stella Nera, cavaliere di Alto Eremo, aspetta con la principessa [[arianne-martell|Arianne]] e i suoi compagni a un pozzo nascosto a Shandystone. Arianne non è sicura di lui, ma potrebbe avere bisogno della sua spada e del suo castello. Gerold le dice che il piano per incoronare [[myrcella-baratheon|Myrcella]] non andrà come Arianne spera, sguaina la spada e dice che una guerra si comincia con l’acciaio. Quando Myrcella arriva e lo conosce, ricorda Arthur Dayne, il famoso cugino di Gerold, e la cosa lo irrita. Sul Sangue Verde [[areo-hotah|Areo Hotah]] fa scattare la trappola con i suoi balestrieri, e Gerold fugge, inseguito dai cavalieri di Areo.',
        en: 'Gerold Dayne, the Darkstar, a knight of High Hermitage, waits with [[arianne-martell|Princess Arianne]] and her companions at a hidden well at Shandystone. Arianne is unsure of him, but may need his sword and his castle. Gerold tells her the scheme to crown [[myrcella-baratheon|Myrcella]] will not go as Arianne hopes, draws his sword and says that a war is begun with steel. When Myrcella arrives and meets him, she recalls Arthur Dayne, Gerold’s famous cousin, which irks him. On the Greenblood [[areo-hotah|Areo Hotah]] springs his trap with crossbowmen, and Gerold flees, with Areo’s horsemen sent after him.',
      },
    ),
    inBooks(
      [49, 266],
      { it: 'La cicatrice', en: 'The scar' },
      {
        it: 'Si scopre ora che sul Sangue Verde Gerold ha colpito [[myrcella-baratheon|Myrcella]]: il colpo non l’ha decapitata, ma le ha lasciato una terribile cicatrice sul viso. Gerold è sfuggito agli uomini di [[areo-hotah|Areo Hotah]] e non è stato preso. La principessa [[arianne-martell|Arianne]], prigioniera nella Torre della Lancia, non si aspettava quell’attacco. Il principe [[doran-martell|Doran]] dice ad Arianne che la ferita inflitta da Gerold a Myrcella, pupilla della loro casa, ha portato ai Martell soltanto disonore.',
        en: 'Gerold, it now turns out, struck at [[myrcella-baratheon|Myrcella]] on the Greenblood: the blow missed her neck but left a terrible scar on her face. He has escaped [[areo-hotah|Areo Hotah]]’s men and has not been caught. [[arianne-martell|Princess Arianne]], held in the Spear Tower, never expected the attack. [[doran-martell|Prince Doran]] tells Arianne that the wound Gerold gave Myrcella, a ward of their house, has brought the Martells nothing but dishonour.',
      },
    ),
  ],
  // Braavos (#1868). The waif and Ternesio Terys are the books' alone, so
  // their stories are book stories, each first at the record's gate (43 /
  // 248 and 42 / 232); a book story sits at the episode that adapts its
  // chapter, 50 for Cat of the Canals (260). Brusco is two men under one
  // name: the books' fishmonger opens at his gate, 49 / 260, and the show's
  // brothel doorman sits at 336, The Ugly Little Girl of A Dance with
  // Dragons, the chapter "The Dance of Dragons" (49) adapts for Arya, as
  // Arya's own 49 does (#852). The show's girl of the temple is unnamed.
  'waif': [
    inBooks(
      [43, 248],
      { it: 'Leggere una bugia', en: 'Reading a lie' },
      {
        it: 'L’Orfana serve nella Casa del Bianco e del Nero, dove [[arya-stark|Arya]] viene accolta. Quando Arya diventa novizia, il vecchio sacerdote del tempio fa sì che l’Orfana e Arya si insegnino a vicenda le loro lingue. Mentre Arya impara il braavosiano, l’Orfana le insegna a leggere una bugia su un volto. L’Orfana sembra una bambina pallida, ma Arya scopre che l’Orfana ha ben più di trent’anni: ha preso dei veleni come parte del proprio sacrificio per diventare una degli Uomini senza volto.',
        en: 'The waif serves in the House of Black and White, where [[arya-stark|Arya]] is taken in. Once Arya is a novice, the temple’s old priest has the waif and Arya teach each other their languages. As Arya learns Braavosi, the waif teaches her to read a lie on a face. The waif looks like a pale little girl, but Arya learns that the waif is well over thirty: the waif has taken poisons as part of her sacrifice to become one of the Faceless Men.',
      },
    ),
    inBooks(
      [50, 260],
      { it: 'La storia dell’Orfana', en: 'The waif’s story' },
      {
        it: 'Alla luna nera l’Orfana insegna ad [[arya-stark|Arya]] a riconoscere alcuni veleni. Poi l’Orfana racconta come è arrivata lei al tempio: è la figlia maggiore di un’antica casata, e quando la matrigna ha avuto una figlia propria, la matrigna ha cercato di avvelenare l’Orfana. Il padre dell’Orfana ha dato due terzi delle proprie ricchezze alla Casa del Bianco e del Nero, e poco dopo la matrigna era morta. L’Orfana ammette che una parte della storia è una bugia. Prima che Arya possa indovinare quale, arriva il vecchio sacerdote. Il sacerdote interroga Arya, poi fa portare ad Arya dall’Orfana del latte caldo per aiutarla a dormire. La mattina dopo Arya si sveglia cieca.',
        en: 'At the black moon the waif teaches [[arya-stark|Arya]] to recognize certain poisons. Then the waif tells how she came to the temple: she is the eldest child of an ancient house, and when her stepmother had a daughter of her own, the stepmother tried to poison the waif. The waif’s father gave two-thirds of his wealth to the House of Black and White, and soon the stepmother was dead. The waif admits that part of the tale is a lie. Before Arya can guess which part, the old priest comes. The priest questions Arya, then has the waif bring Arya warm milk to help her sleep. The next morning Arya wakes blind.',
      },
    ),
    // The sixth stage, Braavos (#1976). The books alone: The Blind Girl
    // (317) at 53 and The Ugly Little Girl (336) at 49, the episodes Arya's
    // steps for those chapters take.
    inBooks(
      [53, 317],
      { it: 'Lezioni al buio', en: 'Lessons in the dark' },
      {
        it: 'Ogni notte l’Orfana porta ad [[arya-stark|Arya]] una tazza di latte che la tiene cieca, e Arya la beve senza lamentarsi: se chiedesse di riavere la vista, la manderebbero via. L’Orfana insegna ad Arya a combattere con un bastone, a riconoscere una bugia dalla voce e dai muscoli di un volto, e a distinguere le monete al tatto. Quando Arya esce a chiedere l’elemosina come Beth, l’Orfana la trucca perché sembri davvero una mendicante. Poco dopo che Arya ha superato l’ultima prova da cieca, la vista le ritorna.',
        en: 'Each night the waif brings [[arya-stark|Arya]] a cup of milk that keeps her blind, and Arya drinks it without complaint: if she asks for her sight, she will be sent away. The waif teaches Arya to fight with a staff, to tell a lie by the voice and by the muscles of a face, and to tell coins apart by touch. When Arya goes out to beg as Beth, the waif makes her up to look the part. Soon after Arya passes her last test as a blind girl, she can see again.',
      },
    ),
    inBooks(
      [49, 336, 'cat-of-the-canals-again'],
      { it: 'Il veleno e il volto', en: 'The poison and the face' },
      {
        it: 'Nel tempio, l’Orfana partecipa all’adunanza di chi serve il Dio dei Mille Volti. Dopo, ad [[arya-stark|Arya]] viene affidata la sua prima uccisione per il tempio: un vecchio che vende assicurazioni. Arya sceglie il veleno, che l’Orfana la aiuta a preparare. Il vecchio sacerdote dice che per quel compito Arya ha bisogno di un volto nuovo. Lui e l’Orfana portano Arya in una sala nascosta nel profondo del tempio, con le pareti coperte dai volti dei morti. Lì l’Orfana aiuta il sacerdote a dare ad Arya il volto di una ragazza brutta. Quando la moneta avvelenata di Arya ha raggiunto il vecchio, Arya torna al tempio e viene fatta accolita.',
        en: 'In the temple, the waif attends a meeting of those who serve the Many-Faced God. After it, [[arya-stark|Arya]] is given her first killing for the temple: an old man who sells insurance. Arya chooses poison, which the waif helps her prepare. The old priest says that Arya needs a new face for the task. He and the waif take Arya down to a hidden hall deep beneath the temple, its walls hung with the faces of the dead. There the waif helps the priest give Arya the face of an ugly girl. Once Arya’s poisoned coin has reached the old man, Arya returns to the temple and is made an acolyte.',
      },
    ),
  ],
  'ternesio-terys': [
    inBooks(
      [42, 232],
      { it: 'Ritorno a Braavos', en: 'Home to Braavos' },
      {
        it: 'Ternesio Terys è il capitano della nave braavosiana che porta [[arya-stark|Arya]] attraverso il Mare Stretto. Arya voleva che il capitano la portasse alla Barriera, ma la nave torna a casa, a Braavos. Durante il viaggio il capitano e i marinai cercano di farle imparare i loro nomi, e molti dell’equipaggio sembrano avere paura di lei. Il figlio minore del capitano racconta ad Arya di Braavos e del Titano che ne sorveglia il porto. All’arrivo, Ternesio fa portare Arya a terra in barca dal figlio maggiore prima che salgano a bordo gli uomini della dogana, e il figlio la lascia al molo della Casa del Bianco e del Nero.',
        en: 'Ternesio Terys is the captain of the Braavosi ship that carries [[arya-stark|Arya]] across the narrow sea. Arya wanted the captain to sail for the Wall, but the ship is going home to Braavos. On the voyage the captain and his sailors try to make Arya learn their names, and many of the crew seem afraid of her. The captain’s younger son tells Arya about Braavos and the Titan that guards its harbour. When they arrive, Ternesio has his elder son row Arya ashore before the customs men come aboard, and the son leaves her at the quay of the House of Black and White.',
      },
    ),
  ],
  'brusco': [
    inBooks(
      [49, 260],
      { it: 'Le vongole di Brusco', en: 'Brusco’s clams' },
      {
        it: 'Brusco è un pescivendolo di Braavos. [[arya-stark|Arya]], che si fa chiamare Cat dei Canali, di giorno vende le vongole di Brusco e di notte dorme in un letto con le figlie del pescivendolo. A ogni luna nera Arya torna per tre giorni alla Casa del Bianco e del Nero. La notte in cui comincia una luna nera, Arya porta a Brusco le monete guadagnate con i molluschi, insieme a un paio di stivali nuovi, poi parte per il tempio.',
        en: 'Brusco is a fishmonger in Braavos. [[arya-stark|Arya]], who calls herself Cat of the Canals, sells Brusco’s clams by day and sleeps in a bed with his daughters by night. For three days at each black moon she goes back to the House of Black and White. On the night a black moon begins, Arya brings Brusco the coin she has made selling his shellfish, together with a pair of new boots, and then leaves for the temple.',
      },
    ),
    onScreen(
      [49, 336],
      { it: 'Alla porta del bordello', en: 'At the brothel door' },
      {
        it: 'Brusco fa il buttafuori in un bordello di Braavos. Una notte arriva ser [[meryn-trant|Meryn Trant]] con alcune guardie dei Lannister, e [[arya-stark|Arya]], che nei panni di Lanna vende ostriche e vongole da un cesto, cerca di entrare dietro a Meryn. Brusco non vuole farla entrare, ma una delle donne, che compra spesso da Arya, dice a Brusco di lasciar restare Arya, perché le ostriche sono ritenute afrodisiache. Arya ne vende qualcuna, poi scivola nelle stanze sul retro a spiare Meryn, finché la tenutaria non la incontra e la caccia fuori.',
        en: 'Brusco keeps the door of a brothel in Braavos. One night Ser [[meryn-trant|Meryn Trant]] comes with a few Lannister guards, and [[arya-stark|Arya]], selling oysters and clams from a basket as Lanna, tries to follow Meryn in. Brusco does not want to let her in, but one of the women, who often buys from Arya, tells Brusco to let Arya stay, since oysters are held to stir desire. Arya sells a few, then slips into the back rooms to spy on Meryn, until the madam runs into her and shoos her out.',
      },
    ),
    // The sixth stage, Braavos (#1976). The books alone: The Ugly Little
    // Girl (336) at 49, the episode Arya's step for that chapter takes.
    inBooks(
      [49, 336],
      { it: 'Il ritorno di Cat', en: 'Cat comes back' },
      {
        it: 'Quando ad [[arya-stark|Arya]] viene affidata la prima uccisione per il tempio, Arya torna a essere Cat dei Canali e rientra nella casa di Brusco come se non se ne fosse mai andata. Vende i frutti di mare di Brusco al porto, e così può osservare il suo bersaglio, un vecchio che assicura capitani e armatori. Quando Arya sa come ucciderà il vecchio, lascia la casa di Brusco e torna alla Casa del Bianco e del Nero, dove le vengono preparati un veleno e un volto nuovo.',
        en: 'When [[arya-stark|Arya]] is given her first killing for the temple, she takes up the part of Cat of the Canals again and returns to Brusco’s household as if she had never been away. She sells Brusco’s seafood at the harbour, which lets her watch her target, an old man who insures captains and shipowners. Once Arya knows how she will kill the old man, she leaves Brusco’s house for the House of Black and White, where a poison and a new face are made ready for her.',
      },
    ),
  ],
  // The Riverlands and the Iron Islands (#1873).
  'hyle-hunt': [
    inBooks(
      [42, 240],
      { it: 'Un cavaliere di lord Tarly', en: 'One of Lord Tarly’s knights' },
      {
        it: 'Ser Hyle Hunt è un cavaliere di alto grado nell’esercito di lord Randyll Tarly a Maidenpool. Alle porte della città risparmia a [[brienne-of-tarth|Brienne di Tarth]] uno scontro con le guardie, che vogliono prendere a un contadino le uova e la moglie. Hyle si prende gioco di Brienne, poi la porta da lord Randyll al porto. Più tardi Hyle cerca di scusarsi per ciò che fece ad Alto Giardino, e Brienne lo manda via. Ad Alto Giardino Hyle era stato uno dei giovani cavalieri che avevano corteggiato Brienne per una scommessa.',
        en: 'Ser Hyle Hunt is a knight highly placed in Lord Randyll Tarly’s army at Maidenpool. At the town’s gates he spares [[brienne-of-tarth|Brienne of Tarth]] a fight with the guards, who mean to take a farmer’s eggs and his wife. Hyle mocks Brienne, then takes her to Lord Randyll at the harbour. Later Hyle tries to apologize for what he did at Highgarden, and Brienne sends him away. At Highgarden, Hyle was one of the young knights who courted Brienne for a wager.',
      },
    ),
    inBooks(
      [43, 246, 'the-ruins-of-the-whispers'],
      { it: 'Il cavaliere alle loro spalle', en: 'The rider behind them' },
      {
        it: 'Un cavaliere segue [[brienne-of-tarth|Brienne]], [[podrick-payne|Podrick]] e [[nimble-dick|Dick lo Svelto]] attraverso Punta della Chela Spezzata, un paio di miglia dietro di loro, come nota Podrick. Alle rovine dei Sussurri Brienne uccide Shagwell e i suoi due compagni, fa scavare una fossa per Dick e lascia due draghi d’oro sulla tomba. Poi sente una risata dal muro in rovina: è Hyle. Lord Randyll Tarly ha mandato Hyle a restare al fianco di Brienne, nel caso Brienne trovi [[sansa-stark|Sansa Stark]].',
        en: 'A rider follows [[brienne-of-tarth|Brienne]], [[podrick-payne|Podrick]] and [[nimble-dick|Nimble Dick]] across Crackclaw Point, a couple of miles behind them, as Podrick notices. At the ruins of the Whispers Brienne kills Shagwell and his two companions, has a grave dug for Dick and leaves two gold dragons on it. Then she hears a laugh from the ruined wall: it is Hyle. Lord Randyll Tarly has sent Hyle to stay at Brienne’s side, in case Brienne finds [[sansa-stark|Sansa Stark]].',
      },
    ),
    inBooks(
      [57, 251, 'with-septon-meribald'],
      { it: 'Un septon esperto', en: 'A septon who knows the way' },
      {
        it: 'Tornato a Maidenpool, Hyle riferisce a lord Randyll Tarly che [[brienne-of-tarth|Brienne]] ha ucciso tre dei Bravi Camerati. Il mattino dopo raggiunge Brienne e [[podrick-payne|Podrick]] con un piano per trovare [[sandor-clegane|Sandor Clegane]]. Il Mastino non si è unito a [[beric-dondarrion|Beric Dondarrion]], spiega Hyle, e la parte di Beric nella scorreria a Saltpans è una voce messa in giro da lord Randyll per mettere il popolo contro Beric. Hyle conosce un septon esperto delle Terre dei Fiumi, e propone di andare a Saltpans con il septon. Quando Brienne rifiuta di viaggiare con Hyle, lui le dice di non essere più al servizio di lord Tarly. Partono con septon Meribald.',
        en: 'Back in Maidenpool, Hyle tells Lord Randyll Tarly that [[brienne-of-tarth|Brienne]] has killed three of the Brave Companions. The next morning he meets Brienne and [[podrick-payne|Podrick]] with a plan to find [[sandor-clegane|Sandor Clegane]]. The Hound has not joined [[beric-dondarrion|Beric Dondarrion]], Hyle explains, and Beric’s part in the raid on the Saltpans is a rumour Lord Randyll spread to turn the smallfolk against Beric. Hyle knows a septon who knows the riverlands well, and proposes that they go to the Saltpans with the septon. When Brienne refuses to travel with Hyle, he tells her that he is no longer in Lord Tarly’s service. They set out with Septon Meribald.',
      },
    ),
    inBooks(
      [58, 268, 'the-hooded-woman'],
      {
        it: 'Davanti al capo dei fuorilegge',
        en: 'Before the outlaws’ leader',
      },
      {
        it: 'I fuorilegge portano Hyle, [[brienne-of-tarth|Brienne]] e [[podrick-payne|Podrick]] in una grotta, perché li giudichi il loro capo, Lady Stoneheart. Davanti a Lady Stoneheart vengono posati la spada di Brienne e il mandato di re [[tommen-baratheon|Tommen]], prova che Brienne serve i Lannister. Lady Stoneheart si toglie il cappuccio: è [[catelyn-stark|Catelyn Stark]]. Dice a Brienne di uccidere [[jaime-lannister|Jaime Lannister]] o di essere impiccata, e quando Brienne non sceglie, Lady Stoneheart li condanna tutti e tre all’impiccagione. Hyle implora pietà, ma i cappi vengono stretti intorno al collo dei tre, che vengono issati.',
        en: 'The outlaws take Hyle, [[brienne-of-tarth|Brienne]] and [[podrick-payne|Podrick]] to a cave, to be judged by their leader, Lady Stoneheart. Brienne’s sword and her writ from King [[tommen-baratheon|Tommen]] are laid before Lady Stoneheart as proof that Brienne serves the Lannisters. Lady Stoneheart lowers her hood: she is [[catelyn-stark|Catelyn Stark]]. She tells Brienne to kill [[jaime-lannister|Jaime Lannister]] or hang, and when Brienne will not choose, Lady Stoneheart condemns all three to hang. Hyle pleads for mercy, but the nooses are looped around their necks, and the three are hoisted up.',
      },
    ),
  ],
  'nimble-dick': [
    inBooks(
      [42, 240],
      { it: 'Un giullare e due ragazze', en: 'A fool and two girls' },
      {
        it: 'In una taverna di Maidenpool Dick lo Svelto incontra [[brienne-of-tarth|Brienne di Tarth]], che gli offre da bere mentre lui racconta. Le parla di un giullare spaventato che lo aveva pagato per trovare una nave oltre il Mare Stretto per sé e per due ragazze, e che non poteva rischiare i porti di Maidenpool. Dick aveva preso le monete del giullare e lo aveva mandato lungo la costa, a una vecchia cala di contrabbandieri oltre Punta della Chela Spezzata. Per una grossa somma Dick accetta di portarci Brienne, visto che è di quelle parti, e la mette in guardia dai Sussurri, una rocca costruita da un leggendario antenato di Dick, ser Clarence Crabb.',
        en: 'In a tavern in Maidenpool, Nimble Dick meets [[brienne-of-tarth|Brienne of Tarth]], who buys him drinks while he talks. He tells her of a frightened fool who paid him to find a ship across the narrow sea for himself and two girls, and who could not risk the ports of Maidenpool. Dick took the fool’s coin and sent him along the shore to an old smugglers’ cove past Crackclaw Point. For a large sum Dick agrees to take Brienne there, since he is from those parts, and warns her of the Whispers, a keep built by a legendary ancestor of Dick’s, Ser Clarence Crabb.',
      },
    ),
    inBooks(
      [43, 246, 'the-ruins-of-the-whispers'],
      { it: 'La trappola ai Sussurri', en: 'The trap at the Whispers' },
      {
        it: 'Dick lo Svelto guida [[brienne-of-tarth|Brienne]] e [[podrick-payne|Podrick]] verso la cala dove aveva mandato il giullare. Podrick sorprende Dick a frugare nelle bisacce di Brienne, e Dick racconta loro la storia della regione. Brienne, già diffidente, arriva a sospettare che Dick sia un disertore. Alle rovine dei Sussurri Brienne e Dick trovano un fuoco spento da poco. Poi scatta la trappola: il giullare è Shagwell, uno dei Bravi Camerati, e uccide Dick con la sua mazza ferrata. Brienne sconfigge Shagwell e i suoi compagni, costringe Shagwell a scavare una fossa per Dick e poi uccide Shagwell. Sulla tomba di Dick lascia due draghi d’oro.',
        en: 'Nimble Dick leads [[brienne-of-tarth|Brienne]] and [[podrick-payne|Podrick]] toward the cove where he sent the fool. Podrick catches Dick going through Brienne’s saddlebags, and Dick tells them the history of the region. Brienne, already wary, comes to suspect that Dick may be a deserter. At the ruins of the Whispers, Brienne and Dick find a cookfire recently put out. Then the trap is sprung: the fool is Shagwell, one of the Brave Companions, and he kills Dick with his morningstar. Brienne defeats Shagwell and his companions, makes Shagwell dig a grave for Dick and then kills Shagwell. She leaves two gold dragons on Dick’s grave.',
      },
    ),
  ],
  'genna-lannister': [
    inBooks(
      [57, 259],
      { it: 'Una zia all’accampamento', en: 'An aunt in the camp' },
      {
        it: 'Lady Genna Lannister, sorella di Tywin, va con il marito [[emmon-frey|Emmon Frey]] alla tenda del nipote [[jaime-lannister|Jaime]] davanti a Delta delle Acque. Quando Emmon ha finito di lamentarsi, Genna lo manda via per parlare con Jaime da sola. Giudica una follia la scelta di [[cersei-lannister|Cersei]] di riarmare la Fede, critica i consiglieri di Cersei, l’affronto al fratello di Genna, [[kevan-lannister|Kevan]] e la sciocchezza di [[lancel-lannister|Lancel]], e dice che Jaime farebbe meglio a decapitare [[edmure-tully|Edmure Tully]] che a trattare. Racconta che [[tywin-lannister|Tywin]], a dieci anni, si oppose quando il loro padre promise Genna, che ne aveva sette, a Emmon, e che per questo Genna volle bene a Tywin. Quando Jaime insiste di essere figlio del padre, Genna risponde che il figlio di Tywin è [[tyrion-lannister|Tyrion]], non Jaime.',
        en: 'Lady Genna Lannister, Tywin’s sister, comes with her husband [[emmon-frey|Emmon Frey]] to her nephew [[jaime-lannister|Jaime]]’s tent before Riverrun. When Emmon has finished complaining, Genna sends him away to speak with Jaime alone. She calls [[cersei-lannister|Cersei]]’s rearming of the Faith a folly, and criticizes Cersei’s councillors, the slight to Genna’s brother [[kevan-lannister|Kevan]] and [[lancel-lannister|Lancel]]’s foolishness, and says that Jaime would do better to behead [[edmure-tully|Edmure Tully]] than to parley. She tells Jaime that [[tywin-lannister|Tywin]], at ten, objected when their father promised the seven-year-old Genna to Emmon, and that Genna loved Tywin for it. When Jaime insists that he is his father’s son, Genna answers that [[tyrion-lannister|Tyrion]] is Tywin’s son, not Jaime.',
      },
    ),
  ],
  'emmon-frey': [
    inBooks(
      [57, 259],
      { it: 'Le lamentele di Emmon', en: 'Emmon’s complaints' },
      {
        it: 'Ser Emmon Frey, figlio di [[walder-frey|lord Walder Frey]] e marito di [[genna-lannister|Genna]], sorella di Tywin Lannister, è stato nominato lord di Delta delle Acque, ma il castello resiste ancora. Agli accampamenti Emmon mette alla prova la pazienza di [[daven-lannister|Daven Lannister]] lamentandosi che l’assedio rovinerà il suo nuovo castello. Emmon e Genna vanno a trovare il nipote di Genna, [[jaime-lannister|Jaime]], nella sua tenda, e Jaime mente dicendo che il loro figlio [[cleos-frey|Cleos]] è morto da valoroso. Emmon si lamenta dell’assedio anche con Jaime, e si indigna quando Jaime gli spiega che il lord di Delta delle Acque è vassallo di [[petyr-baelish|Petyr Baelish]], lord supremo del Tridente. Poi Genna manda via Emmon per parlare con Jaime da sola.',
        en: 'Ser Emmon Frey, [[walder-frey|Lord Walder Frey]]’s son and husband to Tywin Lannister’s sister [[genna-lannister|Genna]], has been named Lord of Riverrun, but the castle still holds out. In the camps Emmon tries the patience of [[daven-lannister|Daven Lannister]] by complaining that a siege will damage his new seat. Emmon and Genna visit Genna’s nephew [[jaime-lannister|Jaime]] in his tent, and Jaime lies that their son [[cleos-frey|Cleos]] died bravely. Emmon complains to Jaime about the siege too, and is outraged when Jaime explains that the Lord of Riverrun is a vassal of [[petyr-baelish|Petyr Baelish]], the Lord Paramount of the Trident. Then Genna sends Emmon away so that she can speak with Jaime alone.',
      },
    ),
    inBooks(
      [58, 270],
      { it: 'La testa di Edmure', en: 'Edmure’s head' },
      {
        it: 'Il castello di Delta delle Acque è passato ai Lannister, ed Emmon Frey ora ne è lord di fatto oltre che di nome. Poiché [[edmure-tully|Edmure Tully]] ha aiutato lo zio [[brynden-tully|Brynden]] a fuggire quando ha consegnato il castello, Emmon chiede a [[jaime-lannister|Jaime]] la testa di Edmure, ma Jaime rifiuta e manda Edmure prigioniero a ovest, a Castel Granito. Più tardi Emmon tiene un discorso al popolo di Delta delle Acque. Durante il discorso il cantastorie che Jaime ha preso a [[ryman-frey|Ryman Frey]] si rivela a Jaime come [[tom-of-sevenstreams|Tom di Settecorrenti]], e dice di sperare di suonare per [[genna-lannister|lady Genna]] e lord Emmon durante l’inverno.',
        en: 'Riverrun has passed to the Lannisters, and Emmon Frey is now its lord in fact as well as in name. Because [[edmure-tully|Edmure Tully]] helped his uncle [[brynden-tully|Brynden]] escape when Edmure handed over the castle, Emmon demands Edmure’s head from [[jaime-lannister|Jaime]], but Jaime refuses and sends Edmure west to Casterly Rock as a prisoner. Later Emmon makes a speech to the people of Riverrun. During the speech, the singer Jaime took from [[ryman-frey|Ryman Frey]] reveals himself to Jaime as [[tom-of-sevenstreams|Tom of Sevenstreams]], and says he hopes to play for [[genna-lannister|Lady Genna]] and Lord Emmon over the winter.',
      },
    ),
  ],
  'daven-lannister': [
    inBooks(
      [57, 259],
      { it: 'Le lamentele del campo', en: 'Complaints from the camps' },
      {
        it: 'Ser Daven Lannister comanda gli accampamenti che assediano Delta delle Acque. Sputa quando viene a sapere che fu [[vargo-hoat|Vargo Hoat]] a far tagliare la mano al cugino [[jaime-lannister|Jaime]]. Daven si lamenta dei Frey: [[emmon-frey|Emmon Frey]] teme che l’assedio rovini il suo nuovo castello, e ogni mattina [[ryman-frey|Ryman Frey]] mette un cappio al collo di [[edmure-tully|Edmure Tully]], anche se [[brynden-tully|Brynden Tully]] ha capito da tempo che la minaccia è vuota. Daven racconta a Jaime che [[kevan-lannister|Kevan]] è passato dagli accampamenti diretto a ovest, e che la moglie di Edmure, [[roslin-frey|Roslin]], è incinta.',
        en: 'Ser Daven Lannister commands the camps besieging Riverrun. He spits when he learns that it was [[vargo-hoat|Vargo Hoat]] who had his cousin [[jaime-lannister|Jaime]]’s hand cut off. Daven complains of the Freys: [[emmon-frey|Emmon Frey]] fears a siege will damage his new seat, and every morning [[ryman-frey|Ryman Frey]] puts a noose around [[edmure-tully|Edmure Tully]]’s neck, though [[brynden-tully|Brynden Tully]] has long seen that the threat is empty. Daven tells Jaime that [[kevan-lannister|Kevan]] passed through the camps heading west, and that Edmure’s wife, [[roslin-frey|Roslin]], is pregnant.',
      },
    ),
  ],
  'euron-greyjoy': [
    inBooks(
      [55, 244],
      { it: 'Di ritorno per l’acclamazione', en: 'Back for the kingsmoot' },
      {
        it: 'Euron Greyjoy arriva a Vecchia Wyk per l’acclamazione di re, quasi tre anni dopo che il fratello [[balon-greyjoy|Balon]] lo ha esiliato, e sembra non essere invecchiato di un giorno. Il fratello [[aeron-greyjoy|Aeron]] dice a Euron che nessun uomo senza dio può sedere sul trono delle isole, ma Euron intimidisce Aeron fino a farlo uscire dalla sala. La nipote [[asha-greyjoy|Asha]] accusa Euron della morte del padre di lei, ed Euron nega. Quando per poco non scoppia una rissa tra Asha e uno degli uomini di Euron, l’altro fratello di Euron, [[victarion-greyjoy|Victarion]], ordina a Euron di andarsene, ed Euron se ne va. Fuori, Victarion racconta ad Asha che Balon esiliò Euron perché Euron aveva messo incinta la moglie di Victarion.',
        en: 'Euron Greyjoy arrives on Old Wyk for the kingsmoot, almost three years after his brother [[balon-greyjoy|Balon]] banished him, and seems not to have aged a day. His brother [[aeron-greyjoy|Aeron]] tells Euron that no godless man may sit the throne of the islands, but Euron cows Aeron into leaving the hall. Euron’s niece [[asha-greyjoy|Asha]] accuses him of her father’s death, and Euron denies it. When a fight nearly breaks out between Asha and one of Euron’s men, Euron’s other brother, [[victarion-greyjoy|Victarion]], demands that Euron leave, and Euron goes. Outside, Victarion tells Asha that Balon banished Euron because Euron got Victarion’s wife with child.',
      },
    ),
    inBooks(
      [55, 245],
      { it: 'Il corno del drago', en: 'The dragon horn' },
      {
        it: 'All’acclamazione di re su Vecchia Wyk, mentre i capitani gridano il nome di [[asha-greyjoy|Asha]], suona un enorme corno da guerra cerchiato di glifi valyriani: uno degli uomini di Euron lo suona finché le labbra dell’uomo non si coprono di vesciche e sangue. Euron si fa avanti e dice di aver navigato più lontano e osato più di qualunque altro uomo di ferro. Offre agli uomini di ferro non solo pace e terre, ma tutto Westeros. Quando Asha gli chiede come, Euron risponde che conquisterà i Sette Regni con i draghi, come fece Aegon il Conquistatore, grazie al corno trovato tra le ceneri di Valyria, che piega i draghi alla volontà di Euron; e sa dove trovare tre draghi. I capitani acclamano re Euron.',
        en: 'At the kingsmoot on Old Wyk, as the captains cheer for [[asha-greyjoy|Asha]], a giant war horn bound with Valyrian glyphs sounds: one of Euron’s men blows it until the man’s lips blister and bleed. Euron steps forward and says he has sailed further and braved more than any other ironman. He offers the ironborn not only peace and land but all of Westeros. When Asha asks how, Euron answers that he will conquer the Seven Kingdoms with dragons, as Aegon the Conqueror did, with the horn he found in the ashes of Valyria, which binds dragons to Euron’s will; and he knows where three dragons are. The captains acclaim Euron king.',
      },
    ),
    inBooks(
      [55, 255],
      { it: 'Una sposa per il re', en: 'A bride for the king' },
      {
        it: 'La flotta di re Euron prende le Isole Scudo, e gli uomini acclamano Euron per l’audace attacco, anche se a comandare la battaglia è stato il fratello [[victarion-greyjoy|Victarion]]. Al banchetto su Oakenshield Euron nomina quattro capitani lord delle Isole Scudo, sottraendo i luogotenenti ai suoi avversari. Annuncia che la flotta salperà per le Città Libere e poi andrà a cercare i draghi promessi, ed esce dalla sala quando molti capitani si oppongono. In privato Euron dice a Victarion che soltanto la Flotta di Ferro può raggiungere la Baia degli Schiavisti, e promette a Victarion il trono delle Isole di Ferro se Victarion tornerà con [[daenerys-targaryen|Daenerys]], che Euron vuole sposare per prendersi il Trono di Spade.',
        en: 'King Euron’s fleet takes the Shield Islands, and the men cheer Euron for the bold attack, though his brother [[victarion-greyjoy|Victarion]] commanded the battle. At the feast on Oakenshield, Euron raises four captains to be lords of the Shields, stealing away his rivals’ lieutenants. He announces that the fleet will sail to the Free Cities and on to find the dragons he promised, and stalks from the hall when many captains object. In private Euron tells Victarion that only the Iron Fleet can reach Slaver’s Bay, and promises Victarion the throne of the Iron Islands if Victarion brings back [[daenerys-targaryen|Daenerys]], whom Euron means to marry, and so take the Iron Throne.',
      },
    ),
    // The sixth stage, the Riverlands and the Iron Islands (#1979).
    onScreen(
      [55, 298],
      { it: 'Una sposa oltre il mare', en: 'A bride across the sea' },
      {
        it: 'Euron è il fratello minore che ha gettato [[balon-greyjoy|Balon]] giù da un ponte di corda a Pyke. Arriva all’acclamazione di re mentre gli uomini di ferro stanno per scegliere la nipote [[asha-greyjoy|Yara]], reclama il trono e deride il nipote [[theon-greyjoy|Theon]] per le sue sconfitte e la sua mutilazione. Quando Yara lo accusa di aver assassinato Balon, Euron lo ammette davanti ai capitani: Balon li ha trascinati in guerre che non potevano vincere, ed Euron rimpiange solo di non averlo ucciso prima. Promette di salpare per la Baia degli Schiavisti, sposare [[daenerys-targaryen|Daenerys]] e portare a Westeros il suo esercito e i suoi draghi, e gli uomini di ferro scelgono lui. Il fratello [[aeron-greyjoy|Aeron]] lo annega in mare e, quando Euron torna a respirare, lo incorona. Scoperto che Yara e Theon sono fuggiti con le navi migliori, Euron ordina di costruirne mille.',
        en: 'Euron is the younger brother who has thrown [[balon-greyjoy|Balon]] off a rope bridge at Pyke. He arrives at the kingsmoot as the ironborn are about to choose his niece [[asha-greyjoy|Yara]], claims the throne and mocks his nephew [[theon-greyjoy|Theon]]’s defeats and maiming. When Yara accuses him of murdering Balon, Euron admits it before the captains: Balon led them into wars they could not win, and Euron regrets only not killing him sooner. He promises to sail to Slaver’s Bay, marry [[daenerys-targaryen|Daenerys]] and bring her army and dragons to Westeros, and the ironborn choose him. His brother [[aeron-greyjoy|Aeron]] drowns him in the sea, and once Euron revives, Aeron crowns him. Finding that Yara and Theon have fled with the best ships, Euron orders a thousand ships built.',
      },
    ),
    onScreen(
      [61, 344],
      { it: 'Una proposta', en: 'A proposal' },
      {
        it: 'La flotta di Euron entra ad Approdo del Re, dove [[cersei-lannister|Cersei]] cerca un’alleanza con lui. Nella sala del trono Euron, che vuole vendicarsi di [[asha-greyjoy|Yara]] e [[theon-greyjoy|Theon]], fuggiti con parte della flotta, propone alla regina di uccidere insieme i loro nemici, [[tyrion-lannister|Tyrion]] compreso. Quando [[jaime-lannister|Jaime]] dubita di lui, Euron loda l’abilità di Jaime con la spada e lascia intendere che un uomo con una mano sola serve a poco. Si vanta che la Flotta di Ferro sia la più grande mai vista a Westeros, e chiede la mano di Cersei. Cersei lo respinge, per i giuramenti che Euron ha tradito e per il fratello che ha ucciso. Euron, per nulla turbato, promette di tornare con un dono.',
        en: 'Euron’s fleet sails into King’s Landing, where [[cersei-lannister|Cersei]] seeks an alliance with him. In the throne room Euron, who wants revenge on [[asha-greyjoy|Yara]] and [[theon-greyjoy|Theon]] for fleeing with part of the fleet, offers to kill the queen’s enemies with her, [[tyrion-lannister|Tyrion]] among them. When [[jaime-lannister|Jaime]] doubts him, Euron praises Jaime’s swordsmanship and hints that a one-handed man is of little use. He boasts that Westeros has never seen a fleet to match his, and asks for Cersei’s hand. She refuses him for his broken oaths and his murdered brother. Unruffled, Euron promises to come back with a gift.',
      },
    ),
    onScreen(
      [62, 344],
      { it: 'L’imboscata', en: 'The ambush' },
      {
        it: 'Di notte le navi di Euron piombano sulla flotta di [[asha-greyjoy|Yara]], che viaggia con gli alleati dorniani. La nave di Euron sperona quella di Yara, ed Euron guida l’abbordaggio. Uccide [[obara-sand|Obara]] con la lancia di lei e strangola con la frusta la sorellastra di Obara; [[ellaria-sand|Ellaria]] e la figlia di Ellaria vengono prese vive. Euron batte Yara in un duello con le asce, la tiene prigioniera e sfida [[theon-greyjoy|Theon]] a venire a salvare la sorella. Theon invece si getta in mare, ed Euron ride. La flotta di Euron salpa verso Approdo del Re, lasciando bruciare quella di Yara.',
        en: 'By night Euron’s ships fall on the fleet of [[asha-greyjoy|Yara]], who sails with her Dornish allies. Euron’s ship rams hers, and Euron leads the boarding party. He kills [[obara-sand|Obara]] with her own spear and strangles Obara’s half-sister with her whip; [[ellaria-sand|Ellaria]] and Ellaria’s daughter are taken alive. Euron beats Yara in a fight with axes, holds her captive and goads [[theon-greyjoy|Theon]] to come and save his sister. Theon jumps overboard instead, and Euron laughs. His fleet sails for King’s Landing, leaving Yara’s to burn.',
      },
    ),
    onScreen(
      [63, 344],
      { it: 'La sfilata delle prigioniere', en: 'The captives’ parade' },
      {
        it: 'Euron fa sfilare le sue prigioniere, [[asha-greyjoy|Yara]], [[ellaria-sand|Ellaria]] e [[tyene-sand|Tyene]], per le strade di Approdo del Re fino alla Fortezza Rossa, mentre la folla le bersaglia di frutta marcia. [[cersei-lannister|Cersei]] accetta il dono e l’alleanza, e nomina Euron comandante della propria flotta, ma Euron avrà la sua ricompensa solo a guerra vinta. Euron provoca [[jaime-lannister|Jaime]] chiedendogli che cosa piaccia a Cersei a letto. Più tardi Euron guida la Flotta di Ferro a ovest, fino a Castel Granito, dove sorprende alle spalle le navi degli Immacolati e ne incendia molte.',
        en: 'Euron marches his captives, [[asha-greyjoy|Yara]], [[ellaria-sand|Ellaria]] and [[tyene-sand|Tyene]], in a procession across King’s Landing up to the Red Keep, while the crowd pelts them with rotting fruit. [[cersei-lannister|Cersei]] accepts the gift and the alliance, and makes Euron commander of her fleet, but his reward must wait until the war is won. Euron goads [[jaime-lannister|Jaime]] by asking what pleases Cersei in bed. Later Euron heads west with the Iron Fleet to Casterly Rock, where it comes up behind the Unsullied ships and sets many of them ablaze.',
      },
    ),
    onScreen(
      [67, 344],
      { it: 'Fuori dalla Fossa del Drago', en: 'Out of the Dragonpit' },
      {
        it: 'Alla Fossa del Drago Euron siede accanto a [[cersei-lannister|Cersei]]. Minaccia di uccidere [[asha-greyjoy|Yara]] se [[theon-greyjoy|Theon]] non si sottomette a Euron, e deride la statura di [[tyrion-lannister|Tyrion]]. [[jaime-lannister|Jaime]] ordina a Euron di sedersi, ed Euron obbedisce solo quando Cersei ripete l’ordine. Dopo che il non morto è stato mostrato, Euron chiede se i morti sanno nuotare. [[jon-snow|Jon Snow]] risponde di no, ed Euron annuncia che riporterà la flotta alle Isole di Ferro: niente lo aveva mai spaventato prima. Uscendo, dice a [[daenerys-targaryen|Daenerys]] di venirlo a cercare quando saranno rimasti vivi solo loro due. Più tardi Cersei rivela a Jaime che in realtà Euron è andato in Essos a prendere la Compagnia Dorata.',
        en: 'At the Dragonpit Euron sits with [[cersei-lannister|Cersei]]. He threatens [[theon-greyjoy|Theon]] that [[asha-greyjoy|Yara]] will die if Theon does not surrender to him, and mocks [[tyrion-lannister|Tyrion]]’s size. [[jaime-lannister|Jaime]] orders Euron to sit down, and he obeys only when Cersei repeats the order. After the wight is shown, Euron asks whether the dead can swim. [[jon-snow|Jon Snow]] says they cannot, and Euron announces that he is taking his fleet home to the Iron Islands: nothing has ever frightened him until now. As he leaves, he tells [[daenerys-targaryen|Daenerys]] to find him when they are the last two alive. Cersei later tells Jaime that Euron has in fact gone to Essos to bring back the Golden Company.',
      },
    ),
    // King's Landing (#2773).
    onScreen(
      [68, 344],
      { it: 'La compagnia consegnata', en: 'The company delivered' },
      {
        it: 'Euron riporta la Flotta di Ferro ad Approdo del Re con a bordo la Compagnia Dorata. Sul Silenzio va a trovare la nipote [[asha-greyjoy|Yara]], sua prigioniera, che rifiuta il suo vino e gli dice che ha scelto la parte perdente; Euron risponde che all’occorrenza lascerebbe la regina. Nella Fortezza Rossa presenta a [[cersei-lannister|Cersei]] il capitano della compagnia, e si lascia sfuggire di aver ucciso alcuni uomini per una partita a dadi. Uscito il capitano, Euron pretende da Cersei una ricompensa per l’esercito e la flotta che le ha portato, e lei lo porta a letto. Dopo, Euron le chiede come se la cava rispetto a [[robert-baratheon|Robert]] e a [[jaime-lannister|Jaime]], e andandosene dice che le darà un principe. Mentre Euron è lontano, [[theon-greyjoy|Theon]] libera Yara dal Silenzio.',
        en: 'Euron returns to King’s Landing with the Iron Fleet, the Golden Company aboard. On the Silence he visits his captive niece [[asha-greyjoy|Yara]], who refuses his wine and tells him he has backed the losing side; Euron answers that he would leave the queen if it came to that. At the Red Keep he presents the company’s captain to [[cersei-lannister|Cersei]], and lets slip that he killed some of the men over dice. Once the captain has left, Euron demands from Cersei a reward for the army and the fleet he has brought her, and she takes him to bed. Afterwards he asks how he compares with [[robert-baratheon|Robert]] and with [[jaime-lannister|Jaime]], and on his way out says he will father a prince with her. While he is away, [[theon-greyjoy|Theon]] frees Yara from the Silence.',
      },
    ),
    onScreen(
      [71, 344],
      {
        it: 'Scorpioni al largo di Roccia del Drago',
        en: 'Scorpions off Dragonstone',
      },
      {
        it: 'La flotta di Euron attende in agguato al largo di Roccia del Drago, con le navi armate di scorpioni. Mentre [[daenerys-targaryen|Daenerys]] vola verso l’isola con [[rhaegal|Rhaegal]], i dardi colpiscono Rhaegal al petto, all’ala e alla gola, e il drago precipita in mare e affonda. Daenerys lancia [[drogon|Drogon]] contro il Silenzio, la nave ammiraglia di Euron, ma la pioggia di dardi la respinge. Le navi di Euron fanno a pezzi la flotta di Daenerys e catturano [[missandei|Missandei]]. Ad Approdo del Re [[cersei-lannister|Cersei]] festeggia la vittoria con Euron e gli dice che aspetta un figlio da lui, e [[qyburn|Qyburn]] annuisce quando Euron lo guarda. Alla trattativa davanti alle porte Euron è accanto a Cersei sopra l’ingresso della città, mentre ser [[gregor-clegane|Gregor]] decapita Missandei.',
        en: 'Euron’s fleet lies in wait off Dragonstone, its ships armed with scorpions. As [[daenerys-targaryen|Daenerys]] flies toward the island with [[rhaegal|Rhaegal]], bolts strike Rhaegal in the chest, the wing and the throat, and the dragon plunges into the sea and sinks. Daenerys turns [[drogon|Drogon]] on the Silence, Euron’s flagship, but the barrage drives her off. Euron’s ships smash her fleet and take [[missandei|Missandei]] prisoner. In King’s Landing [[cersei-lannister|Cersei]] celebrates the victory with him and says that she is carrying his child, and [[qyburn|Qyburn]] nods when Euron looks to him. At the parley Euron stands beside Cersei above the city gate while Ser [[gregor-clegane|Gregor]] beheads Missandei.',
      },
    ),
    onScreen(
      [72, 344],
      { it: 'Duello sulla riva', en: 'A duel on the shore' },
      {
        it: 'Nella Baia delle Acque Nere la Flotta di Ferro attende l’attacco, ma [[daenerys-targaryen|Daenerys]] piomba su di essa dal sole. Gli scorpioni non riescono a colpire [[drogon|Drogon]], e il suo fuoco brucia una nave dopo l’altra, compreso il Silenzio. Euron si getta in mare e raggiunge a fatica la riva sotto la Fortezza Rossa, dove incontra [[jaime-lannister|Jaime]], che cerca di arrivare da [[cersei-lannister|Cersei]]. Jaime gli chiede aiuto; Euron, vedendo che la città è perduta, lo attacca invece, deciso a essere lui a uccidere Jaime. Euron ferisce Jaime più volte, ma Jaime lo trafigge con la spada e si allontana. Euron muore sulla riva, sorridendo, convinto di aver ucciso Jaime.',
        en: 'In Blackwater Bay the Iron Fleet waits for the attack, but [[daenerys-targaryen|Daenerys]] dives on it out of the sun. The scorpions cannot hit [[drogon|Drogon]], and his fire burns ship after ship, the Silence among them. Euron jumps into the sea and struggles ashore below the Red Keep, where he meets [[jaime-lannister|Jaime]], who is trying to reach [[cersei-lannister|Cersei]]. Jaime asks for his help; Euron, seeing that the city is lost, attacks him instead, eager to be the one who kills Jaime. Euron stabs Jaime more than once, but Jaime runs him through with his sword and walks away. Euron dies on the shore, smiling, sure that he has killed Jaime.',
      },
    ),
  ],
  // Meereen (#1871). Hizdahr opens on screen at 44 and in the books at 274,
  // past the stage; every story is the show's, each ordered by a Meereen
  // chapter its episode page lists, or by the pair of the step it tells.
  'hizdahr-zo-loraq': [
    onScreen(
      [44, 283],
      { it: 'La stagione dei combattimenti', en: 'The fighting season' },
      {
        it: 'Hizdahr zo Loraq è il primo dei supplici del giorno nella sala del trono di [[daenerys-targaryen|Daenerys]]. È il giorno in cui per tradizione comincia la stagione dei combattimenti, e Hizdahr le chiede ancora una volta di riaprire le fosse da combattimento di Meereen. Quando lei rifiuta di nuovo, Hizdahr sostiene che le fosse sono uno spettacolo che padroni e schiavi hanno sempre amato, una delle poche cose capaci di unire la città. Riaprirle non risolverà tutti i problemi della regina, ammette, ma sarebbe un inizio. Intanto i Figli dell’Arpia attaccano nelle strade.',
        en: 'Hizdahr zo Loraq is first among the day’s supplicants in [[daenerys-targaryen|Daenerys]]’s throne room. It is the day the fighting season traditionally begins, and Hizdahr asks her once more to reopen the fighting pits of Meereen. When she refuses again, Hizdahr argues that the pits are a spectacle that masters and slaves have always enjoyed, one of the few things that can bring the city together. Reopening them will not solve all the queen’s problems, he concedes, but it would be a start. Meanwhile the Sons of the Harpy attack in the streets.',
      },
    ),
    onScreen(
      [45, 302, 'the-heads-of-the-great-families'],
      { it: 'In ginocchio', en: 'On his knees' },
      {
        it: 'Dopo la morte di [[barristan-selmy|ser Barristan]], Hizdahr porge le condoglianze a [[daenerys-targaryen|Daenerys]]. Daenerys fa arrestare i capi delle grandi famiglie di Meereen, Hizdahr compreso, e li fa portare nelle catacombe, dove [[rhaegal|Rhaegal]] dà fuoco a uno dei prigionieri e Rhaegal e [[viserion|Viserion]] divorano quel prigioniero. Daenerys tocca la schiena di Hizdahr come per spingerlo avanti, poi lascia portare via gli altri. Più tardi Daenerys va da Hizdahr nella sua cella, e lui implora di avere salva la vita. Daenerys gli annuncia che riaprirà le fosse da combattimento, solo per uomini liberi, e che sposerà il capo di un’antica famiglia di Meereen, uno già in ginocchio davanti a lei.',
        en: 'After [[barristan-selmy|Ser Barristan]]’s death, Hizdahr offers [[daenerys-targaryen|Daenerys]] his condolences. Daenerys has the heads of the great families of Meereen seized, Hizdahr among them, and brought to the catacombs, where [[rhaegal|Rhaegal]] sets one of the captives on fire and Rhaegal and [[viserion|Viserion]] devour that captive. Daenerys touches Hizdahr’s back as if to push him forward, then lets the rest be led away. Later Daenerys visits Hizdahr in his cell, and he begs for his life. Daenerys tells Hizdahr that she will reopen the fighting pits, for free men only, and that she will marry the head of an old Meereenese family, one already on his knees before her.',
      },
    ),
    onScreen(
      [47, 315, 'the-lower-pits'],
      { it: 'La tradizione', en: 'Tradition' },
      {
        it: 'Hizdahr, ormai promesso sposo di [[daenerys-targaryen|Daenerys]], la convince che chi governa Meereen deve visitare di tanto in tanto le fosse minori, dove si mettono alla prova i combattenti per la grande fossa. La violenza turba Daenerys, ma Hizdahr la convince a restare per rispetto della tradizione. Un combattente batte tutti gli altri senza uccidere nessuno, poi scopre il volto: è [[jorah-mormont|ser Jorah]], e Daenerys ordina di portarlo via. Jorah dice di averle portato un dono, e [[tyrion-lannister|Tyrion Lannister]] entra nella fossa e le rivela chi è. Hizdahr assiste a tutto.',
        en: 'Hizdahr, now betrothed to [[daenerys-targaryen|Daenerys]], persuades her that the ruler of Meereen should visit the lower pits from time to time, where fighters are tested for the great pit. The violence disturbs Daenerys, but Hizdahr persuades her to stay out of respect for tradition. One fighter beats all the others without killing anyone, then shows his face: he is [[jorah-mormont|Ser Jorah]], and Daenerys orders him taken away. Jorah says that he has brought her a gift, and [[tyrion-lannister|Tyrion Lannister]] walks into the pit and tells her who he is. Hizdahr witnesses it all.',
      },
    ),
    onScreen(
      [49, 324],
      { it: 'Il palco reale', en: 'The royal box' },
      {
        it: 'Hizdahr arriva in ritardo alla grande fossa, dove [[daenerys-targaryen|Daenerys]] aspetta nel palco reale con [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] e [[daario-naharis|Daario]], e le fa dare inizio ai giochi con un battito di mani. Daario punzecchia Hizdahr per tutto il primo scontro, che finisce come Hizdahr aveva previsto. Daenerys e Tyrion sminuiscono le lodi di Hizdahr alle fosse. Quando attaccano i Figli dell’Arpia, Hizdahr cerca di portare Daenerys in salvo, ma quattro di loro lo afferrano e lo uccidono a pugnalate nel petto.',
        en: 'Hizdahr arrives late at the great pit, where [[daenerys-targaryen|Daenerys]] waits in the royal box with [[tyrion-lannister|Tyrion]], [[missandei|Missandei]] and [[daario-naharis|Daario]], and has her start the games with a clap of her hands. Daario taunts Hizdahr through the first fight, which ends as Hizdahr predicted. Daenerys and Tyrion belittle Hizdahr’s praise of the pits. When the Sons of the Harpy attack, Hizdahr tries to lead Daenerys to safety, but four of them seize him and stab him to death in the chest.',
      },
    ),
    // The sixth stage, Meereen and the Dothraki (#1977).
    inBooks(
      [51, 274],
      { it: 'La sesta supplica', en: 'The sixth petition' },
      {
        it: 'Hizdahr zo Loraq, un ricco nobile di Meereen che ha comprato le arene della città, si presenta a corte davanti a [[daenerys-targaryen|Daenerys]] e le chiede, per la sesta volta, di riaprirle. Per la sesta volta lei rifiuta. Daenerys ricorda che il suo siniscalco e la somma sacerdotessa della città la esortano a prendere come marito un nobile di Meereen, per riconciliare la città con il suo governo, e pensa che Hizdahr potrebbe essere uno da considerare.',
        en: 'Hizdahr zo Loraq, a wealthy nobleman of Meereen who has bought the city’s fighting pits, comes before [[daenerys-targaryen|Daenerys]] at court and asks her, for the sixth time, to reopen them. For the sixth time she refuses. Daenerys recalls that her seneschal and the high priestess of the city urge her to take a Meereenese nobleman as her husband, to reconcile the city to her rule, and she thinks that Hizdahr might be one to consider.',
      },
    ),
    inBooks(
      [52, 283],
      { it: 'La supplica dei combattenti', en: 'The pit fighters’ plea' },
      {
        it: 'Per la sua settima supplica Hizdahr si presenta a corte con i capelli corti e la barba rasata, con una semplice veste al posto del tokar. Porta con sé degli ex combattenti delle arene, che chiedono loro stessi a [[daenerys-targaryen|Daenerys]] di poter tornare a combattere nelle arene riaperte. Davanti a ciò che chiede la sua stessa gente, Daenerys promette di riflettere su tutto ciò che hanno detto, e chiude l’udienza.',
        en: 'For his seventh petition Hizdahr comes to court with his hair cut and his beard shaved, in a simple robe instead of a tokar. He brings former pit fighters, who themselves ask [[daenerys-targaryen|Daenerys]] to let them fight again in the reopened pits. Faced with what her own people ask, Daenerys promises to consider everything they have said, and ends the session.',
      },
    ),
    inBooks(
      [58, 295, 'ninety-days'],
      { it: 'La promessa di un pretendente', en: 'A suitor’s promise' },
      {
        it: 'La somma sacerdotessa di Meereen propone Hizdahr come marito a [[daenerys-targaryen|Daenerys]], e lui aspetta di essere convocato. Nessuno dei due mostra per l’altro molto amore o desiderio, ma Hizdahr promette di porre fine agli attacchi dei Figli dell’Arpia. Daenerys gli concede novanta giorni senza un solo omicidio; se ci riuscirà, potrà accettare la sua proposta. Quando Hizdahr se ne va, [[barristan-selmy|ser Barristan]] dice di disapprovare.',
        en: 'The high priestess of Meereen puts Hizdahr forward to [[daenerys-targaryen|Daenerys]] as a husband, and he waits to be summoned. Neither shows the other much love or desire, but Hizdahr promises to put an end to the attacks of the Sons of the Harpy. Daenerys gives him ninety days without a single killing; if he succeeds, she may accept his proposal. [[barristan-selmy|Ser Barristan]] disapproves once he has gone.',
      },
    ),
    inBooks(
      [54, 308],
      { it: 'Il prezzo di Yunkai', en: 'Yunkai’s price' },
      {
        it: 'Prima delle nozze, a [[daenerys-targaryen|Daenerys]] viene detto che la casa di Hizdahr deve esaminare il suo corpo, come vuole la tradizione, e lei cede. Si rifiuta di riaprire le arene come dono di nozze. Mentre aspettano di cenare, Hizdahr le dice che Yunkai farà la pace in cambio di un compenso e della libertà di tornare a commerciare schiavi. Poi [[barristan-selmy|ser Barristan]] annuncia che quelli di Yunkai sono in marcia e che [[daario-naharis|Daario]] è tornato, e Daenerys se ne va prima di cena.',
        en: 'Before their wedding, [[daenerys-targaryen|Daenerys]] is told that Hizdahr’s house must inspect her body, as tradition demands, and she gives in. She refuses to reopen the fighting pits as a wedding gift. As they wait to dine, Hizdahr tells her that Yunkai will make peace for a fee and the freedom to trade in slaves again. Then [[barristan-selmy|Ser Barristan]] brings word that the Yunkai’i are on the march and that [[daario-naharis|Daario]] is back, and Daenerys leaves before dinner.',
      },
    ),
    inBooks(
      [56, 315, 'the-suns-son'],
      { it: 'Le nozze', en: 'The wedding' },
      {
        it: 'Il giorno delle nozze [[daenerys-targaryen|Daenerys]] esita ancora. Fuori dalle mura quelli di Yunkai radunano navi e costruiscono macchine per lanciare pietre sulla città. Daenerys ascolta tre dorniani, tra cui [[quentyn-martell|Quentyn Martell]], che le mostrano un vecchio patto di nozze tra Dorne e la sua casa, e respinge Quentyn. Poi sposa Hizdahr come stabilito. Non prova alcun desiderio per lui; lo sposa per la pace di Meereen.',
        en: 'On the day of her wedding, [[daenerys-targaryen|Daenerys]] still hesitates. Outside the walls the Yunkai’i mass ships and build engines to throw stones at the city. She hears out three Dornishmen, among them [[quentyn-martell|Quentyn Martell]], who show her an old marriage pact between Dorne and her house, and she refuses Quentyn. Then she goes through with her marriage to Hizdahr. She has no desire for him; she marries him for peace in Meereen.',
      },
    ),
    inBooks(
      [54, 322],
      { it: 'Il banchetto di re Hizdahr', en: 'King Hizdahr’s feast' },
      {
        it: 'Hizdahr, ora re, dà un banchetto con i signori di Yunkai e i capitani dei loro mercenari per firmare la pace e festeggiare l’imminente riapertura delle arene. Quando [[daenerys-targaryen|Daenerys]] protesta per il mercato di schiavi che quelli di Yunkai tengono fuori dalle mura, lui le dice di lasciarglielo per un po’, e avranno la pace. Sua sorella e due suoi cugini sono tra gli ostaggi che la regina consegna a Yunkai, e lui ha messo un altro cugino al comando della guardia cittadina al posto del comandante della regina. Quella notte aspetta Daenerys nel letto di lei, ubriaco.',
        en: 'Hizdahr, now king, holds a feast with the lords of Yunkai and their sellsword captains to sign the peace and celebrate the coming reopening of the fighting pits. When [[daenerys-targaryen|Daenerys]] objects to the slave market the Yunkai’i hold outside the walls, he tells her to let them have it for a time, and they will have their peace. His sister and two of his cousins are among the queen’s hostages to Yunkai, and he has put another cousin at the head of the city watch in place of the queen’s commander. That night he waits for Daenerys in her bed, drunk.',
      },
    ),
    inBooks(
      [58, 324, 'daznaks-pit'],
      { it: 'Locuste speziate', en: 'Spiced locusts' },
      {
        it: 'Hizdahr porta [[daenerys-targaryen|Daenerys]] alla grande fossa per la riapertura dei combattimenti. Le offre delle locuste speziate, che lei rifiuta, e [[strong-belwas|Belwas il Forte]] le mangia. Hizdahr annuncia i combattimenti e vuole liberare dei leoni contro due nani che giostrano, finché Daenerys non lo vieta. Quando [[drogon|Drogon]] scende nell’arena e un uomo lo colpisce con una lancia, Hizdahr ordina ai suoi lancieri di uccidere il drago. Daenerys salta nell’arena e vola via in groppa a Drogon, e Hizdahr resta un re senza la sua regina.',
        en: 'Hizdahr takes [[daenerys-targaryen|Daenerys]] to the great pit for the reopening of the fights. He offers her spiced locusts, which she declines, and [[strong-belwas|Strong Belwas]] eats them. Hizdahr announces the fights and wants lions loosed on two jousting dwarfs, until Daenerys forbids it. When [[drogon|Drogon]] comes down into the pit and a man spears him, Hizdahr orders his spearmen to kill the dragon. Daenerys leaps into the pit and flies away on Drogon’s back, and Hizdahr is left a king without his queen.',
      },
    ),
    inBooks(
      [59, 331],
      { it: 'Deve rifletterci', en: 'He must ponder' },
      {
        it: 'Senza la sua regina, re Hizdahr tiene corte con suo cugino a capo della guardia cittadina e il suo siniscalco al fianco. Arrivano gli inviati di Yunkai con uno dei loro capitani mercenari e gli mostrano la testa dell’ammiraglio della regina, uno degli ostaggi, per vendicare un signore di Yunkai morto nella grande fossa. Chiedono che i draghi siano uccisi prima di liberare gli ultimi ostaggi. Hizdahr dice che deve riflettere sulla loro richiesta, e [[barristan-selmy|ser Barristan]] trova sospetta la sua calma.',
        en: 'Without his queen, King Hizdahr holds court with his cousin at the head of the city watch and his seneschal at his side. Envoys of Yunkai arrive with one of their sellsword captains and show him the head of the queen’s admiral, one of the hostages, in revenge for a Yunkish lord who died at the great pit. They demand that the dragons be killed before they free the last hostages. Hizdahr says that he must ponder their request, and [[barristan-selmy|Ser Barristan]] finds his calm suspicious.',
      },
    ),
    inBooks(
      [60, 339, 'the-signal'],
      { it: 'Un cavaliere alla porta', en: 'A knight at the door' },
      {
        it: 'Di notte [[barristan-selmy|ser Barristan]] arriva negli appartamenti di Hizdahr in armatura, con la scusa di un messaggio, e gli chiede se sia in combutta con i Figli dell’Arpia e se abbia avuto parte nell’attentato alla regina. Hizdahr nega. Quando Barristan sguaina la spada, Hizdahr chiama in sua difesa uno dei suoi combattenti delle arene, e Barristan uccide l’uomo. Hizdahr implora di avere salva la vita; Barristan gli dice che intende portarlo in una cella fino al ritorno della regina. Poi arriva un coppiere con la notizia che i draghi sono liberi in città.',
        en: 'At night [[barristan-selmy|Ser Barristan]] comes to Hizdahr’s chambers in armour, on the pretext of a message, and asks whether he is in league with the Sons of the Harpy and whether he had a hand in the attempt on the queen. Hizdahr denies it. When Barristan draws his sword, Hizdahr calls one of his pit fighters to defend him, and Barristan kills the man. Hizdahr begs for his life; Barristan tells him that he means to take him to a cell until the queen returns. Then a cupbearer arrives with word that the dragons are loose in the city.',
      },
    ),
    inBooks(
      [58, 342],
      { it: 'Una folla davanti alla piramide', en: 'A crowd at the pyramid' },
      {
        it: 'Hizdahr è prigioniero da quando [[barristan-selmy|ser Barristan]] e [[skahaz-mo-kandaq|Skahaz]] hanno preso la città, e ora un consiglio guidato da Barristan governa Meereen fino al ritorno della regina. Una folla inferocita si raduna davanti alla piramide per chiedere la liberazione di Hizdahr e la morte dei draghi. Da quando è stato catturato, i Figli dell’Arpia hanno ripreso a uccidere, ogni notte di più. Il consiglio si riunisce senza di lui e si prepara alla guerra contro Yunkai.',
        en: 'Hizdahr has been a prisoner since [[barristan-selmy|Ser Barristan]] and [[skahaz-mo-kandaq|Skahaz]] seized the city, and a council under Barristan now rules Meereen until the queen returns. An angry crowd gathers outside the pyramid to demand Hizdahr’s release and the death of the dragons. Since his capture the Sons of the Harpy have taken up their killings again, more each night. The council meets without him and prepares to go to war against Yunkai.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
