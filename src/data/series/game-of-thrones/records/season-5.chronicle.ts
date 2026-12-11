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
  // Winterfell (#1870).
  'walda-frey': [
    onScreen(
      [45, 309],
      { it: 'La cena a Grande Inverno', en: 'Dinner at Winterfell' },
      {
        it: 'Walda, la moglie di [[roose-bolton|Roose Bolton]], cena a Grande Inverno con Roose, con il figlio di lui, [[ramsay-snow|Ramsay]], e con la promessa sposa di Ramsay, [[sansa-stark|Sansa]]. Ramsay brinda alle nozze, poi costringe [[theon-greyjoy|Reek]] a scusarsi con Sansa per aver ucciso i fratelli di lei. Vedendo Ramsay troppo sicuro di sé, Roose fa annunciare a Walda la loro notizia: aspetta un maschio. Ramsay è visibilmente turbato, e Sansa ne gode. Dopo cena Ramsay confida al padre di temere che il bambino minacci il suo diritto sul Nord.',
        en: 'Walda, the wife of [[roose-bolton|Roose Bolton]], dines at Winterfell with Roose, his son [[ramsay-snow|Ramsay]] and Ramsay’s bride-to-be, [[sansa-stark|Sansa]]. Ramsay toasts the wedding, then makes [[theon-greyjoy|Reek]] apologise to Sansa for murdering her brothers. Seeing Ramsay grow complacent, Roose has Walda share their news: she is pregnant with a boy. Ramsay is clearly distressed, which delights Sansa. After dinner Ramsay tells his father that he fears the child will threaten his claim on the North.',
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
} satisfies Record<string, Timeline<Story>>
