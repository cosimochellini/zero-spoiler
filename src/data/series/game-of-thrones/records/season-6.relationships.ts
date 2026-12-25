import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 6 files (#1943), one cast group
 * per child, King's Landing first (#1963). Chapters are the site's absolute
 * ones: A Dance with Dragons' chapter N (prologue 0) is 272 + N, its
 * epilogue 344.
 *
 * An entry without `source` reads in both media; a fact one medium alone
 * tells sits in an entry of its own, whose other number only orders it. A
 * show entry is ordered by the Dance chapter its episode adapts (the Game of
 * Thrones Wiki's "In the books" lists): 326, Cersei I, for "Blood of My
 * Blood" (56), and 344, the epilogue, for "Oathbreaker" (53) and "The Winds
 * of Winter" (60); an episode no Dance chapter adapts sits at 344, past the
 * books. A book entry is ordered by the episode that adapts its chapter: 48
 * for Cersei I (326), 50 for Cersei II (337) and 60 for the epilogue (344),
 * or the owner's episode gate when that is later.
 *
 * A returning character's stage-6 snapshots stay in the relationships file
 * of the module that first filed it (`season-1.relationships.ts` to
 * `season-5.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // Unella, the show: "The Red Woman" (51), her gate, "Book of the
  // Stranger" (54), "The Broken Man" (57) and "The Winds of Winter" (60)
  // (Game of Thrones Wiki, Unella and the episode pages).
  unMargaery51: {
    character: 'margaery-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The young queen, held in a cell under the Great Sept. Unella reads to her of sin and tells her to confess before she asks after Loras. When Margaery insists, Unella moves to strike her.',
      it: 'La giovane regina, rinchiusa in una cella sotto il Grande Tempio di Baelor. Unella le legge passi sul peccato e le dice di confessare prima di chiedere di Loras. Quando Margaery insiste, Unella fa per colpirla.',
    },
  },
  unHighSparrow51: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon she serves. He stops her as she moves to strike Margaery and sends her to the Faith’s other prisoners. Once Unella is gone, he tells Margaery that the septa at times takes her devotion too far.',
      it: 'L’Alto Septon che serve. La ferma mentre fa per colpire Margaery e la manda dagli altri prigionieri della Fede. Uscita Unella, dice a Margaery che a volte la septa esagera con la devozione.',
    },
  },
  unCersei51: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The king’s mother, whom Unella kept in a cell, offering water only for a confession. On the walk of atonement Unella followed her through the city, ringing a bell and crying shame.',
      it: 'La madre del re, che Unella teneva in cella offrendole acqua solo in cambio di una confessione. Durante la camminata dell’espiazione Unella la seguiva per la città, suonando una campana e gridando vergogna.',
    },
  },
  unMargaery54: {
    character: 'margaery-tyrell',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The young queen in her charge, at whom Unella reads the Book of the Stranger. Unella takes Margaery from her cell to talk with the High Sparrow.',
      it: 'La giovane regina affidata a Unella, che le legge addosso il Libro dello Sconosciuto. Unella porta Margaery dalla cella a parlare con l’Alto Passero.',
    },
  },
  unMargaery57: {
    character: 'margaery-tyrell',
    type: { en: 'Queen under watch', it: 'Regina sorvegliata' },
    summary: {
      en: 'The young queen, who now speaks as a convert and is back beside the king. Unella sits in on her every meeting. When Olenna insults the septa, Margaery defends Unella as a true friend and teacher.',
      it: 'La giovane regina, che ora parla da convertita ed è tornata accanto al re. Unella assiste a ogni suo incontro. Quando Olenna insulta la septa, Margaery difende Unella come una vera amica e maestra.',
    },
  },
  unOlenna57: {
    character: 'olenna-tyrell',
    type: { en: 'Queen’s grandmother', it: 'Nonna della regina' },
    summary: {
      en: 'Margaery’s grandmother. Olenna insults the septa and threatens to call in the Tyrell guards, but Unella does not leave Margaery’s side.',
      it: 'La nonna di Margaery. Olenna insulta la septa e minaccia di chiamare le guardie dei Tyrell, ma Unella non si allontana da Margaery.',
    },
  },
  unCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Captor', it: 'Carceriera' },
    summary: {
      en: 'The woman she kept in a cell and followed through the city. After the Great Sept burns, Cersei has Unella strapped to a table in the Red Keep’s dungeons, wakes the septa with wine and mocks her with a confession of Cersei’s own crimes. Then Cersei leaves Unella to Ser Gregor, crying shame as she goes.',
      it: 'La donna che teneva in cella e che ha seguito per la città. Dopo che il Grande Tempio di Baelor brucia, Cersei fa legare Unella a un tavolo nelle segrete della Fortezza Rossa, sveglia la septa con il vino e la schernisce confessandole i propri crimini. Poi Cersei lascia Unella a ser Gregor e se ne va gridando vergogna.',
    },
  },
  unGregor60: {
    character: 'gregor-clegane',
    type: { en: 'Torturer', it: 'Torturatore' },
    summary: {
      en: 'The giant knight who guards Cersei. In the dungeon he takes off his helm, and Unella screams as Cersei leaves the two of them alone.',
      it: 'Il cavaliere gigantesco che fa da guardia a Cersei. Nella segreta si toglie l’elmo, e Unella urla mentre Cersei li lascia soli.',
    },
  },
  unHighSparrow60: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon she served, burned to death when wildfire destroys the Great Sept.',
      it: 'L’Alto Septon che serviva, morto bruciato quando l’altofuoco distrugge il Grande Tempio di Baelor.',
    },
  },
  unMargaery60: {
    character: 'margaery-tyrell',
    type: { en: 'Queen she watched', it: 'Regina che sorvegliava' },
    summary: {
      en: 'The young queen she watched over, killed when the Great Sept burns.',
      it: 'La giovane regina che sorvegliava, morta quando il Grande Tempio di Baelor brucia.',
    },
  },
  // Unella, the books: Cersei I (326), her gate, and Cersei II (337) (A Wiki
  // of Ice and Fire, Chapters 54 and 65 and Unella).
  unCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The queen held in a cell of the Great Sept. Unella and two other septas keep her from sleep until Cersei asks to confess. Unella takes her before the High Septon and writes the confession down.',
      it: 'La regina rinchiusa in una cella del Grande Tempio di Baelor. Unella e altre due septa non la lasciano dormire finché Cersei non chiede di confessarsi. Unella la porta davanti all’Alto Septon e mette per iscritto la confessione.',
    },
  },
  unHighSparrow326: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who hears Cersei’s confession and has Unella stay to record it.',
      it: 'L’Alto Septon, che ascolta la confessione di Cersei e fa restare Unella per metterla per iscritto.',
    },
  },
  unKevan326: {
    character: 'kevan-lannister',
    type: { en: 'Visitor', it: 'Visitatore' },
    summary: {
      en: 'Cersei’s uncle, the Lord Regent. Once the High Septon allows Cersei visitors, Unella summons Kevan to her.',
      it: 'Lo zio di Cersei, lord reggente. Quando l’Alto Septon concede visite a Cersei, Unella va a chiamare Kevan.',
    },
  },
  unCersei337: {
    character: 'cersei-lannister',
    type: { en: 'Penitent', it: 'Penitente' },
    summary: {
      en: 'The queen, who has confessed to the High Septon. On the morning of her walk of atonement Unella has the silent sisters shave her, then goes with the septas who lead Cersei, naked, from the Great Sept to the Red Keep.',
      it: 'La regina, che si è confessata all’Alto Septon. La mattina della camminata dell’espiazione Unella la fa rasare dalle sorelle silenziose, poi va con le septa che conducono Cersei, nuda, dal Grande Tempio di Baelor alla Fortezza Rossa.',
    },
  },
  // Robert Strong, books only: Cersei II (337), his gate, and the epilogue
  // (344) (A Wiki of Ice and Fire, Chapter 65, Epilogue and Robert Strong).
  // Nothing here says who he might be: the epilogue's suspicions are only
  // Kevan's thoughts.
  rsCersei337: {
    character: 'cersei-lannister',
    type: { en: 'Queen he champions', it: 'Regina che difende' },
    summary: {
      en: 'The queen, who collapses in the Red Keep’s yard at the end of her walk of atonement. He lifts her and carries her inside, and Qyburn presents him to her as her champion.',
      it: 'La regina, che crolla nel cortile della Fortezza Rossa alla fine della camminata dell’espiazione. Lui la solleva e la porta dentro, e Qyburn lo presenta alla regina come il campione che combatterà per lei.',
    },
  },
  rsQyburn337: {
    character: 'qyburn',
    type: { en: 'Patron', it: 'Patrono' },
    summary: {
      en: 'The queen’s man, who presents him to Cersei as a new knight of the Kingsguard. Ser Robert, Qyburn says, has taken a vow of silence.',
      it: 'L’uomo della regina, che lo presenta a Cersei come nuovo cavaliere della Guardia reale. Ser Robert, dice Qyburn, ha fatto voto di silenzio.',
    },
  },
  rsKevan337: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'The Lord Regent, who waits in the yard and orders the fallen queen covered.',
      it: 'Il lord reggente, che aspetta nel cortile e ordina di coprire la regina caduta a terra.',
    },
  },
  rsCersei344: {
    character: 'cersei-lannister',
    type: { en: 'Queen he champions', it: 'Regina che difende' },
    summary: {
      en: 'The queen, who chooses trial by combat and names him her champion.',
      it: 'La regina, che sceglie il processo per combattimento e nomina lui suo campione.',
    },
  },
  rsKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'The Lord Regent, who tells the small council that Ser Robert will fight for Cersei, and silences their doubts about the knight. That night Varys kills Kevan.',
      it: 'Il lord reggente, che annuncia al concilio ristretto che ser Robert combatterà per Cersei e mette a tacere i dubbi sul cavaliere. Quella notte Varys uccide Kevan.',
    },
  },
  rsMace344: {
    character: 'mace-tyrell',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'The Hand of the King, who demands to know who Ser Robert is and where he comes from.',
      it: 'Il Primo Cavaliere del re, che pretende di sapere chi sia ser Robert e da dove venga.',
    },
  },
} satisfies Record<string, Relationship>

// Meereen and the Dothraki (#1968). The show: Moro, from "The Red Woman" (51)
// to "Book of the Stranger" (54), where he dies and keeps the cards he died
// with. The books: Quentyn from The Windblown's Volantis (278), the Tattered
// Prince from The Windblown (297) and Skahaz from his gate (295).
const meereen = {
  moDaenerys51: {
    character: 'daenerys-targaryen',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'Drogo’s widow, whom Moro’s riders found in the Dothraki Sea and brought to him. When she told Moro who she was, he unbound her hands and promised that no one would harm her. She is told she must live among the widows of Vaes Dothrak.',
      it: 'La vedova di Drogo, che i cavalieri di Moro hanno trovato nel Mare Dothraki e gli hanno portato. Quando lei ha detto a Moro chi era, lui le ha slegato le mani e le ha promesso che nessuno le avrebbe fatto del male. Le viene detto che dovrà vivere tra le vedove di Vaes Dothrak.',
    },
  },
  moDaenerys54: {
    character: 'daenerys-targaryen',
    type: {
      en: 'Captive who burned him',
      it: 'Prigioniera che lo ha bruciato',
    },
    summary: {
      en: 'Drogo’s widow, whom he brought to Vaes Dothrak. Before the khals in the temple of the dosh khaleen she claimed to lead the Dothraki; when Moro laughed and threatened her, she overturned the braziers and burned him with the other khals.',
      it: 'La vedova di Drogo, che ha portato a Vaes Dothrak. Davanti ai khal nel tempio delle dosh khaleen lei ha preteso di guidare i dothraki; quando Moro ha riso e l’ha minacciata, lei ha rovesciato i bracieri e lo ha bruciato insieme agli altri khal.',
    },
  },
  // Quentyn, the books.
  quDaenerys278: {
    character: 'daenerys-targaryen',
    type: { en: 'Bride he seeks', it: 'Sposa che cerca' },
    summary: {
      en: 'The dragon queen in Meereen, whom Quentyn’s father sent him to marry. In Volantis Quentyn cannot find a ship willing to sail for Slaver’s Bay.',
      it: 'La regina dei draghi a Meereen, che il padre di Quentyn lo ha mandato a sposare. A Volantis Quentyn non trova una nave disposta a salpare per la Baia degli Schiavisti.',
    },
  },
  quDoran278: {
    character: 'doran-martell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'The Prince of Dorne, who sent Quentyn across the sea to win Daenerys as his bride.',
      it: 'Il principe di Dorne, che ha mandato Quentyn oltre il mare a conquistare Daenerys come sposa.',
    },
  },
  quDaenerys297: {
    character: 'daenerys-targaryen',
    type: { en: 'Bride he seeks', it: 'Sposa che cerca' },
    summary: {
      en: 'The dragon queen in Meereen, whom Quentyn’s father sent him to marry. Quentyn rides toward Meereen with the Windblown, a company in Yunkai’s pay against her.',
      it: 'La regina dei draghi a Meereen, che il padre di Quentyn lo ha mandato a sposare. Quentyn cavalca verso Meereen con la Compagnia del Vento, al soldo di Yunkai contro di lei.',
    },
  },
  quTatteredPrince297: {
    character: 'tattered-prince',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'The captain of the Windblown, whose company Quentyn joined under a false name to reach Slaver’s Bay. The Tattered Prince plays both sides, and sends Quentyn with others to Meereen to offer to go over to the queen.',
      it: 'Il capitano della Compagnia del Vento, in cui Quentyn è entrato sotto falso nome per raggiungere la Baia degli Schiavisti. Il Principe Straccione fa il doppio gioco, e manda Quentyn con altri a Meereen a offrire di passare con la regina.',
    },
  },
  quDaenerys315: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he came to marry', it: 'Regina che è venuto a sposare' },
    summary: {
      en: 'The dragon queen, to whom Quentyn brought an old pact that promised a Martell bride to her brother Viserys. She will not marry Quentyn, and weds Hizdahr for the peace of Meereen.',
      it: 'La regina dei draghi, a cui Quentyn ha portato un vecchio patto che prometteva una sposa Martell al fratello di lei, Viserys. Lei non sposerà Quentyn, e sposa Hizdahr per la pace di Meereen.',
    },
  },
  quDaario315: {
    character: 'daario-naharis',
    type: { en: 'Sellsword captain', it: 'Capitano mercenario' },
    summary: {
      en: 'The captain of the Stormcrows, to whom Quentyn and his two companions went over from the Windblown, and who brought them to the queen.',
      it: 'Il capitano dei Corvi della Tempesta, con cui Quentyn e i suoi due compagni sono passati lasciando la Compagnia del Vento, e che li ha portati dalla regina.',
    },
  },
  quTatteredPrince315: {
    character: 'tattered-prince',
    type: { en: 'Former captain', it: 'Ex capitano' },
    summary: {
      en: 'The captain of the Windblown, who sent Quentyn to Meereen to offer to change sides. Quentyn went over to the queen instead of coming back.',
      it: 'Il capitano della Compagnia del Vento, che ha mandato Quentyn a Meereen a offrire di cambiare parte. Quentyn è passato con la regina invece di tornare.',
    },
  },
  quDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he came to marry', it: 'Regina che è venuto a sposare' },
    summary: {
      en: 'The dragon queen, now Hizdahr’s wife. She showed Quentyn her dragons and warned him that he is not safe in Meereen; Quentyn will not leave.',
      it: 'La regina dei draghi, ora moglie di Hizdahr. Ha mostrato a Quentyn i suoi draghi e lo ha avvertito che a Meereen non è al sicuro; Quentyn non vuole partire.',
    },
  },
  quBarristan331: {
    character: 'barristan-selmy',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'The old knight who served in the Kingsguard with Quentyn’s uncle. Barristan told Quentyn of the poisoning, advised him to go home to Dorne, and offered to pay Quentyn’s passage.',
      it: 'Il vecchio cavaliere che ha servito nella Guardia reale con lo zio di Quentyn. Barristan ha raccontato a Quentyn dell’avvelenamento, gli ha consigliato di tornare a Dorne e si è offerto di pagare il viaggio a Quentyn.',
    },
  },
  quDaenerys331: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he came to marry', it: 'Regina che è venuto a sposare' },
    summary: {
      en: 'The dragon queen, Hizdahr’s wife, carried off from the great pit on Drogon’s back. Quentyn will not go home.',
      it: 'La regina dei draghi, moglie di Hizdahr, portata via dalla grande fossa in groppa a Drogon. Quentyn non vuole tornare a casa.',
    },
  },
  quTatteredPrince332: {
    character: 'tattered-prince',
    type: { en: 'Sellsword captain', it: 'Capitano mercenario' },
    summary: {
      en: 'The captain of the Windblown, still angry at the Dornishmen’s betrayal. When Quentyn told him of a plan to steal one of the queen’s dragons, the Tattered Prince named Pentos as his price.',
      it: 'Il capitano della Compagnia del Vento, ancora arrabbiato per il tradimento dei dorniani. Quando Quentyn gli ha parlato di un piano per rubare uno dei draghi della regina, il Principe Straccione ha chiesto Pentos come prezzo.',
    },
  },
  quRhaegal340: {
    character: 'rhaegal',
    type: { en: 'Queen’s dragon', it: 'Drago della regina' },
    summary: {
      en: 'The green and bronze dragon, who had broken his chains in the pit beneath the pyramid. When Quentyn struck Viserion with a whip, Rhaegal set Quentyn on fire.',
      it: 'Il drago verde e bronzo, che aveva spezzato le catene nella fossa sotto la piramide. Quando Quentyn ha colpito Viserion con una frusta, Rhaegal ha dato fuoco a Quentyn.',
    },
  },
  quViserion340: {
    character: 'viserion',
    type: { en: 'Queen’s dragon', it: 'Drago della regina' },
    summary: {
      en: 'The cream and gold dragon, who had made a lair in the roof of the pit. Quentyn came by night with the Windblown’s help and tried to master Viserion with a whip.',
      it: 'Il drago crema e oro, che si era fatto una tana nella volta della fossa. Quentyn è venuto di notte con l’aiuto della Compagnia del Vento e ha cercato di domare Viserion con una frusta.',
    },
  },
  // The Tattered Prince, the books.
  tpQuentyn297: {
    character: 'quentyn-martell',
    type: { en: 'Recruit', it: 'Recluta' },
    summary: {
      en: 'A young Dornishman who joined the Windblown under a false name. The Tattered Prince sends Quentyn with others to Meereen, to offer to go over to the queen.',
      it: 'Un giovane dorniano entrato nella Compagnia del Vento sotto falso nome. Il Principe Straccione manda Quentyn con altri a Meereen, a offrire di passare con la regina.',
    },
  },
  tpDaenerys297: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The dragon queen in Meereen, against whom Yunkai has hired the Windblown. The Tattered Prince plays both sides, and sends men to offer to go over to her.',
      it: 'La regina dei draghi a Meereen, contro cui Yunkai ha assoldato la Compagnia del Vento. Il Principe Straccione fa il doppio gioco, e manda degli uomini a offrire di passare con lei.',
    },
  },
  tpDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The dragon queen, whom he sat with among the sellsword captains at the peace feast. To win him over, she freed one of the captives from the Windblown.',
      it: 'La regina dei draghi, con cui lui era tra i capitani mercenari al banchetto per la pace. Per conquistarlo, lei ha liberato uno dei prigionieri della Compagnia del Vento.',
    },
  },
  tpQuentyn322: {
    character: 'quentyn-martell',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'The young Dornishman who joined the Windblown under a false name and, sent to Meereen, went over to the queen instead of coming back.',
      it: 'Il giovane dorniano entrato nella Compagnia del Vento sotto falso nome che, mandato a Meereen, è passato con la regina invece di tornare.',
    },
  },
  tpQuentyn332: {
    character: 'quentyn-martell',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'The Dornish prince who betrayed the Windblown. In a cellar in Meereen Quentyn offered him double Yunkai’s pay, then spoke of stealing one of the queen’s dragons; the Tattered Prince named Pentos as his price.',
      it: 'Il principe dorniano che ha tradito la Compagnia del Vento. In una cantina di Meereen Quentyn gli ha offerto il doppio della paga di Yunkai, poi ha parlato di rubare uno dei draghi della regina; il Principe Straccione ha chiesto Pentos come prezzo.',
    },
  },
  tpQuentyn342: {
    character: 'quentyn-martell',
    type: { en: 'Late prince', it: 'Principe defunto' },
    summary: {
      en: 'The Dornish prince who betrayed the Windblown, then promised Pentos for their help in reaching the queen’s dragons. Rhaegal burned Quentyn, and he died three days later.',
      it: 'Il principe dorniano che ha tradito la Compagnia del Vento, e poi ha promesso Pentos alla compagnia in cambio di aiuto per arrivare ai draghi della regina. Rhaegal ha bruciato Quentyn, che è morto tre giorni dopo.',
    },
  },
  tpBarristan342: {
    character: 'barristan-selmy',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The old knight who rules Meereen as the queen’s Hand. Barristan sends Quentyn’s two companions back to the Windblown, offering Pentos if the company frees the hostages in the coming battle.',
      it: 'Il vecchio cavaliere che governa Meereen come Primo Cavaliere della regina. Barristan rimanda alla Compagnia del Vento i due compagni di Quentyn, offrendo Pentos se la compagnia libera gli ostaggi nella battaglia imminente.',
    },
  },
  // Skahaz, the books.
  skDaenerys295: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves as commander of her city watch against the Sons of the Harpy.',
      it: 'La regina che serve come comandante della guardia cittadina di lei contro i Figli dell’Arpia.',
    },
  },
  skHizdahr295: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Suspect', it: 'Sospettato' },
    summary: {
      en: 'The nobleman put forward as the queen’s husband, who told her that Skahaz would soon have Hizdahr confessing to anything.',
      it: 'Il nobile proposto come marito della regina, che le ha detto che Skahaz farebbe presto confessare qualunque cosa a Hizdahr.',
    },
  },
  skHizdahr302: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Suspect', it: 'Sospettato' },
    summary: {
      en: 'The queen’s betrothed, whom Skahaz has had followed and believes is one of the Sons of the Harpy. The queen will not let Skahaz question Hizdahr.',
      it: 'Il promesso sposo della regina, che Skahaz ha fatto seguire e che crede uno dei Figli dell’Arpia. La regina non permette a Skahaz di interrogare Hizdahr.',
    },
  },
  skDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he served as commander of her city watch, until her husband gave the command to another.',
      it: 'La regina che ha servito come comandante della guardia cittadina di lei, finché il marito di lei non ha affidato il comando a un altro.',
    },
  },
  skHizdahr322: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The queen’s husband, now king, who took the command of the city watch from Skahaz and gave it to a cousin of Hizdahr’s.',
      it: 'Il marito della regina, ora re, che ha tolto a Skahaz il comando della guardia cittadina e lo ha affidato a un cugino di Hizdahr.',
    },
  },
  skDaenerys327: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he served as commander of her city watch. Drogon carried her off from the great pit.',
      it: 'La regina che ha servito come comandante della guardia cittadina di lei. Drogon l’ha portata via dalla grande fossa.',
    },
  },
  skBarristan327: {
    character: 'barristan-selmy',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The old knight of the queen’s guard. Skahaz told Barristan that the locusts meant for the queen were poisoned and that Hizdahr means to open the gates to the fleet from Volantis; Barristan agreed to act if Hizdahr’s guilt is proven.',
      it: 'Il vecchio cavaliere della guardia della regina. Skahaz ha detto a Barristan che le locuste destinate alla regina erano avvelenate e che Hizdahr vuole aprire le porte alla flotta di Volantis; Barristan ha accettato di agire se la colpa di Hizdahr sarà provata.',
    },
  },
  skHizdahr327: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The queen’s husband, who rules Meereen alone since she flew away. Skahaz believes Hizdahr is behind the poisoning.',
      it: 'Il marito della regina, che governa Meereen da solo da quando lei è volata via. Skahaz crede che dietro l’avvelenamento ci sia Hizdahr.',
    },
  },
  skBarristan339: {
    character: 'barristan-selmy',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The old knight with whom Skahaz plots to seize Hizdahr and the city. Barristan will not let Skahaz harm the children Meereen holds as hostages.',
      it: 'Il vecchio cavaliere con cui Skahaz trama per catturare Hizdahr e prendere la città. Barristan non permette a Skahaz di fare del male ai bambini che Meereen tiene in ostaggio.',
    },
  },
  skHizdahr339: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The queen’s husband, whom Skahaz and Barristan mean to seize that night.',
      it: 'Il marito della regina, che Skahaz e Barristan vogliono catturare quella notte.',
    },
  },
  skBarristan342: {
    character: 'barristan-selmy',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The old knight who rules Meereen as the queen’s Hand, with Skahaz holding the city. Barristan will not kill the hostages, as Skahaz urges.',
      it: 'Il vecchio cavaliere che governa Meereen come Primo Cavaliere della regina, mentre Skahaz tiene la città. Barristan non vuole uccidere gli ostaggi, come Skahaz lo esorta a fare.',
    },
  },
  skHizdahr342: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Deposed king', it: 'Re deposto' },
    summary: {
      en: 'The queen’s husband, held in a cell since Barristan and Skahaz took the city. A crowd outside the pyramid demands Hizdahr’s release.',
      it: 'Il marito della regina, chiuso in una cella da quando Barristan e Skahaz hanno preso la città. Una folla fuori dalla piramide chiede che Hizdahr sia liberato.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Beyond the Wall (#1966): the Night King, the show's alone, at his gate,
 * "The Door" (55), ordered at 344. Facts from the Game of Thrones Wiki's
 * "The Door" and its Night King and Bran Stark pages. The captive man the
 * children turn into the first White Walker is not named as the Night King:
 * the episode leaves it open (`game-of-thrones-season-6-beyond-the-wall.md`).
 */
const beyondTheWall = {
  nkBran55: {
    character: 'bran-stark',
    type: { en: 'Marked boy', it: 'Ragazzo marchiato' },
    summary: {
      en: 'A boy who goes into a vision alone and walks among the army of the dead. The Night King sees Bran there and grabs his arm. The mark it leaves lets the dead into the cave that hid Bran.',
      it: 'Un ragazzo che entra da solo in una visione e cammina tra l’esercito dei morti. Lì il Re della Notte vede Bran e gli afferra il braccio. Il segno che gli lascia apre ai morti la grotta che nascondeva Bran.',
    },
  },
  nkCrow55: {
    character: 'three-eyed-crow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The old man in the roots of the cave, who has taught Bran. The Night King finds the old man there and kills him.',
      it: 'Il vecchio tra le radici della grotta, maestro di Bran. Il Re della Notte trova il vecchio lì e lo uccide.',
    },
  },
  nkMeera55: {
    character: 'meera-reed',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The girl who kills one of his White Walkers in the cave with a dragonglass spear, then gets away with Bran.',
      it: 'La ragazza che nella grotta uccide uno dei suoi Estranei con una lancia di vetro di drago, poi fugge con Bran.',
    },
  },
  nkHodor55: {
    character: 'hodor',
    type: { en: 'Bran’s carrier', it: 'Chi porta Bran' },
    summary: {
      en: 'The man who holds a door shut against the dead so that Bran can get away. The dead kill Hodor at the door.',
      it: 'L’uomo che tiene chiusa una porta contro i morti perché Bran possa fuggire. I morti uccidono Hodor alla porta.',
    },
  },
} satisfies Record<string, Relationship>

export const season6Relationships = {
  // King's Landing (#1963). The show: "The Red Woman" (51), her gate, to
  // "The Winds of Winter" (60). The books: Cersei I (326), her gate, and
  // Cersei II (337). The two media give her different prisoners, so each
  // has its own entries.
  'unella': [
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unMargaery51,
        kingsLanding.unHighSparrow51,
        kingsLanding.unCersei51,
      ],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unMargaery54,
        kingsLanding.unHighSparrow51,
        kingsLanding.unCersei51,
      ],
    },
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unMargaery57,
        kingsLanding.unOlenna57,
        kingsLanding.unHighSparrow51,
        kingsLanding.unCersei51,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unCersei60,
        kingsLanding.unGregor60,
        kingsLanding.unHighSparrow60,
        kingsLanding.unMargaery60,
      ],
    },
    // Her book entries sit at her episode gate (51), which floors the
    // number that orders them.
    {
      episode: 51,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding.unCersei326,
        kingsLanding.unHighSparrow326,
        kingsLanding.unKevan326,
      ],
    },
    {
      episode: 51,
      chapter: 337,
      source: 'chapter',
      value: [
        kingsLanding.unCersei337,
        kingsLanding.unHighSparrow326,
        kingsLanding.unKevan326,
      ],
    },
  ],
  // Books only: Cersei II (337), his gate, and the epilogue (344).
  'robert-strong': [
    {
      episode: 50,
      chapter: 337,
      source: 'chapter',
      value: [
        kingsLanding.rsCersei337,
        kingsLanding.rsQyburn337,
        kingsLanding.rsKevan337,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding.rsCersei344,
        kingsLanding.rsKevan344,
        kingsLanding.rsMace344,
        kingsLanding.rsQyburn337,
      ],
    },
  ],
  // Meereen and the Dothraki (#1968). The show alone: "The Red Woman" (51),
  // his gate, and "Book of the Stranger" (54), where he burns.
  'moro': [
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [meereen.moDaenerys51],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [meereen.moDaenerys54],
    },
  ],
  // The books alone: The Windblown (278), his gate, to The Dragontamer
  // (340). He keeps the cards he died with.
  'quentyn-martell': [
    {
      episode: 51,
      chapter: 278,
      source: 'chapter',
      value: [meereen.quDaenerys278, meereen.quDoran278],
    },
    {
      episode: 54,
      chapter: 297,
      source: 'chapter',
      value: [
        meereen.quDaenerys297,
        meereen.quTatteredPrince297,
        meereen.quDoran278,
      ],
    },
    {
      episode: 56,
      chapter: 315,
      source: 'chapter',
      value: [
        meereen.quDaenerys315,
        meereen.quDaario315,
        meereen.quTatteredPrince315,
        meereen.quDoran278,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [
        meereen.quDaenerys322,
        meereen.quDaario315,
        meereen.quTatteredPrince315,
        meereen.quDoran278,
      ],
    },
    {
      episode: 59,
      chapter: 331,
      source: 'chapter',
      value: [
        meereen.quBarristan331,
        meereen.quDaenerys331,
        meereen.quDaario315,
        meereen.quTatteredPrince315,
        meereen.quDoran278,
      ],
    },
    {
      episode: 59,
      chapter: 332,
      source: 'chapter',
      value: [
        meereen.quTatteredPrince332,
        meereen.quBarristan331,
        meereen.quDaenerys331,
        meereen.quDaario315,
        meereen.quDoran278,
      ],
    },
    {
      episode: 52,
      chapter: 340,
      source: 'chapter',
      value: [
        meereen.quRhaegal340,
        meereen.quViserion340,
        meereen.quTatteredPrince332,
        meereen.quBarristan331,
        meereen.quDaenerys331,
      ],
    },
  ],
  // The books alone: The Windblown (297), his gate, to The Queen’s Hand
  // (342); ordered no earlier than his episode gate, 54.
  'tattered-prince': [
    {
      episode: 54,
      chapter: 297,
      source: 'chapter',
      value: [meereen.tpQuentyn297, meereen.tpDaenerys297],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [meereen.tpDaenerys322, meereen.tpQuentyn322],
    },
    {
      episode: 59,
      chapter: 332,
      source: 'chapter',
      value: [meereen.tpQuentyn332, meereen.tpDaenerys322],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen.tpQuentyn342,
        meereen.tpBarristan342,
        meereen.tpDaenerys322,
      ],
    },
  ],
  // The books alone: Daenerys IV (295), his gate, to The Queen’s Hand
  // (342); every entry sits at his episode gate, 58.
  'skahaz-mo-kandaq': [
    {
      episode: 58,
      chapter: 295,
      source: 'chapter',
      value: [meereen.skDaenerys295, meereen.skHizdahr295],
    },
    {
      episode: 58,
      chapter: 302,
      source: 'chapter',
      value: [meereen.skHizdahr302, meereen.skDaenerys295],
    },
    {
      episode: 58,
      chapter: 322,
      source: 'chapter',
      value: [meereen.skDaenerys322, meereen.skHizdahr322],
    },
    {
      episode: 58,
      chapter: 327,
      source: 'chapter',
      value: [
        meereen.skBarristan327,
        meereen.skHizdahr327,
        meereen.skDaenerys327,
      ],
    },
    {
      episode: 58,
      chapter: 339,
      source: 'chapter',
      value: [
        meereen.skBarristan339,
        meereen.skHizdahr339,
        meereen.skDaenerys327,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen.skBarristan342,
        meereen.skHizdahr342,
        meereen.skDaenerys327,
      ],
    },
  ],
  // The show only: "The Door" (55), his gate, ordered at 344 (#1966).
  'night-king': [
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        beyondTheWall.nkBran55,
        beyondTheWall.nkCrow55,
        beyondTheWall.nkMeera55,
        beyondTheWall.nkHodor55,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
