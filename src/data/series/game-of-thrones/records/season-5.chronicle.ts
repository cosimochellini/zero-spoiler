import type { Story, Timeline } from '~/data/types'

import { inBooks, onScreen } from './chronicle'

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
 */
export const season5Chronicles = {
  // King’s Landing (#1866).
  'high-sparrow': [
    onScreen(
      [43, 262],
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
      [46, 269],
      { it: 'Un’inchiesta sacra', en: 'A holy inquest' },
      {
        it: 'L’Alto Passero tiene un’udienza sulle accuse contro [[loras-tyrell|Loras Tyrell]]. Interroga prima Loras, che le nega, poi la sorella [[margaery-tyrell|Margaery]], che dice di non saperne nulla. Poi chiama Olyvar, che conferma le accuse, racconta che una volta Margaery lo sorprese con Loras e descrive una voglia a forma di Dorne sul corpo di Loras. L’Alto Passero lo giudica sufficiente per un’inchiesta sacra e fa arrestare Loras in vista dell’inchiesta. Poiché Margaery ha testimoniato il falso davanti agli dèi, fa arrestare anche lei.',
        en: 'The High Sparrow holds a hearing on the charges against [[loras-tyrell|Loras Tyrell]]. He questions Loras first, who denies them, then Loras’s sister [[margaery-tyrell|Margaery]], who says she knows nothing. Then he calls in Olyvar, who confirms the charges, says Margaery once walked in on Loras and him, and describes a birthmark on Loras shaped like Dorne. The High Sparrow judges this enough for a holy inquest and orders Loras held for the inquest. Because Margaery bore false witness before the gods, he has her arrested too.',
      },
    ),
    onScreen(
      [47, 269],
      { it: 'I molti e i pochi', en: 'The many and the few' },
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
      [44, 262],
      { it: 'Notizie da Roccia del Drago', en: 'News from Dragonstone' },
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
  'falyse-stokeworth': [
    inBooks(
      [43, 250],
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
      [43, 250],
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
      [48, 341],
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
      [50, 341],
      { it: 'Notizie di Benjen', en: 'Word of Benjen' },
      {
        it: 'Olly viene mandato nella stanza del Lord Comandante [[jon-snow|Jon Snow]] a dirgli che un bruto sa dove si trova lo zio di Jon, [[benjen-stark|Benjen]], scomparso da tempo. Jon corre fuori con [[alliser-thorne|Alliser Thorne]] e trova un cartello con la scritta traditore. Alliser pugnala Jon per primo, e gli altri confratelli lo seguono, uno dopo l’altro. Olly arriva per ultimo, in lacrime. Jon pronuncia a fatica il nome di Olly, e Olly sferra il colpo finale. I confratelli lasciano Jon a morire da solo nella neve.',
        en: 'Olly is sent to Lord Commander [[jon-snow|Jon Snow]]’s room to tell him that a wildling knows where Jon’s long-missing uncle [[benjen-stark|Benjen]] is. Jon hurries out with [[alliser-thorne|Alliser Thorne]] and finds a placard reading traitor. Alliser stabs Jon first, and the other brothers follow, one after another. Olly comes last, in tears. Jon gasps Olly’s name, and Olly delivers the final blow. The brothers leave Jon to die alone in the snow.',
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
      [42, 252],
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
} satisfies Record<string, Timeline<Story>>
