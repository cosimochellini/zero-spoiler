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
  unGregor72: {
    character: 'gregor-clegane',
    type: { en: 'Torturer', it: 'Torturatore' },
    summary: {
      en: 'The giant knight who then guarded Cersei. In the dungeon he takes off his helm, and Unella screams as Cersei leaves the two of them alone.',
      it: 'Il cavaliere gigantesco che allora faceva da guardia a Cersei. Nella segreta si toglie l’elmo, e Unella urla mentre Cersei li lascia soli.',
    },
  },
  // The High Sparrow dies in "The Winds of Winter" (60) (#2718).
  unHighSparrow60: {
    character: 'high-sparrow',
    type: { en: 'Late High Septon', it: 'Defunto Alto Septon' },
    summary: {
      en: 'The High Sparrow, then the High Septon she served, burned to death when wildfire destroys the Great Sept.',
      it: 'L’Alto Passero, allora l’Alto Septon che Unella serviva, morto bruciato quando l’altofuoco distrugge il Grande Tempio di Baelor.',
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
  // Older stale cards (#2720): the books’ card from unKevan326.
  unKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Visitor', it: 'Visitatore' },
    summary: {
      en: 'Cersei’s uncle Kevan, then Lord Regent. Once the High Septon allowed Cersei visitors, Unella summoned Kevan to her.',
      it: 'Lo zio di Cersei, Kevan, allora lord reggente. Quando l’Alto Septon ha concesso visite a Cersei, Unella è andata a chiamare Kevan.',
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
  // Older stale cards (#2720): reworded in its own book snapshot.
  rsKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    summary: {
      en: 'Kevan, then Lord Regent, who tells the small council that Ser Robert will fight for Cersei, and silences their doubts about the knight. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che annuncia al concilio ristretto che ser Robert combatterà per Cersei e mette a tacere i dubbi sul cavaliere. Quella notte Varys uccide Kevan.',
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

const road = {
  // Griff, books only: Tyrion III (280), his gate, Tyrion V (290), Tyrion
  // VI (294), The Lost Lord (296) and The Griffin Reborn (333) (A Wiki of
  // Ice and Fire, Chapters 8, 18, 22, 24 and 61). No card before 290 says
  // who he is.
  grTyrion280: {
    character: 'tyrion-lannister',
    type: { en: 'Passenger he distrusts', it: 'Passeggero di cui diffida' },
    summary: {
      en: 'The dwarf Haldon and Duck brought to Griff’s boat, whose crimes Illyrio’s letter tells. Tyrion swore to serve Daenerys, but Griff told him to guard his tongue or lose it.',
      it: 'Il nano che Haldon e Duck hanno portato sulla barca di Griff, e i cui delitti sono raccontati nella lettera di Illyrio. Tyrion ha giurato di servire Daenerys, ma Griff gli ha detto di tenere a freno la lingua, se non vuole perderla.',
    },
  },
  grHaldon280: {
    character: 'haldon',
    type: { en: 'Halfmaester', it: 'Mezzo maestro' },
    summary: {
      en: 'The halfmaester of Griff’s party, who brought Tyrion from Illyrio’s litter to the boat with Duck.',
      it: 'Il mezzo maestro del gruppo di Griff, che con Duck ha portato Tyrion dalla lettiga di Illyrio fino alla barca.',
    },
  },
  grDuck280: {
    character: 'duck',
    type: { en: 'Knight he made', it: 'Cavaliere da lui nominato' },
    summary: {
      en: 'A smith’s son from the Reach, whom Griff took on to teach a boy to fight and knighted a year later.',
      it: 'Il figlio di un fabbro dell’Altopiano, che Griff ha preso con sé per insegnare a un ragazzo a combattere e ha nominato cavaliere un anno dopo.',
    },
  },
  grIllyrio280: {
    character: 'illyrio-mopatis',
    type: { en: 'Ally in Pentos', it: 'Alleato a Pentos' },
    summary: {
      en: 'The magister of Pentos, who sent the dwarf to Griff with a letter telling what Tyrion has done.',
      it: 'Il magistro di Pentos, che ha mandato il nano da Griff con una lettera in cui racconta che cosa ha fatto Tyrion.',
    },
  },
  grDaenerys280: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen they go to meet', it: 'Regina che vanno a incontrare' },
    summary: {
      en: 'The queen across the sea, whom Griff’s party is going down the Rhoyne to meet.',
      it: 'La regina d’oltremare, che il gruppo di Griff va a incontrare scendendo lungo il Rhoyne.',
    },
  },
  grTyrion290: {
    character: 'tyrion-lannister',
    type: { en: 'Passenger he distrusts', it: 'Passeggero di cui diffida' },
    summary: {
      en: 'The dwarf on Griff’s boat. In the fog Tyrion reveals what he has guessed of the boy and says that he himself is a Lannister. Then stone men attack the boat, and one drags Tyrion into the river.',
      it: 'Il nano sulla barca di Griff. Nella nebbia Tyrion rivela ciò che ha intuito sul ragazzo e dice di essere un Lannister. Poi degli uomini di pietra assaltano la barca, e uno di loro trascina Tyrion nel fiume.',
    },
  },
  grTyrion294: {
    character: 'tyrion-lannister',
    type: { en: 'Passenger he lost', it: 'Passeggero perduto' },
    summary: {
      en: 'The dwarf whom Jon Connington pulled out of the river after the stone men’s attack. Jon sent Haldon into Selhorys for news, Haldon took Tyrion along, and there a stranger seized Tyrion.',
      it: 'Il nano che Jon Connington ha ripescato dal fiume dopo l’assalto degli uomini di pietra. Jon ha mandato Haldon a Selhorys a cercare notizie, Haldon ha portato con sé Tyrion, e lì uno sconosciuto ha catturato Tyrion.',
    },
  },
  grLemore294: {
    character: 'lemore',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'The septa of his party, who teaches the boy the Faith. At Selhorys she put off her robes and dressed as a merchant’s daughter.',
      it: 'La septa del suo gruppo, che insegna al ragazzo la Fede. A Selhorys si è tolta le vesti da septa e si è vestita da figlia di un mercante.',
    },
  },
  grYoungGriff296: {
    character: 'young-griff',
    type: { en: 'Ward', it: 'Pupillo' },
    summary: {
      en: 'The boy Jon Connington passed off as his son. In the Golden Company’s camp Jon presents him to the officers as Prince Aegon, Rhaegar’s son, and the boy talks them into sailing for Westeros at once.',
      it: 'Il ragazzo che Jon Connington ha fatto passare per suo figlio. Al campo della Compagnia Dorata Jon lo presenta agli ufficiali come il principe Aegon, figlio di Rhaegar, e il ragazzo li convince a salpare subito per Westeros.',
    },
  },
  grLemore296: {
    character: 'lemore',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'The septa of his party, whom Jon calls Lady. Lemore was against showing the boy to the Golden Company, but Jon did it all the same.',
      it: 'La septa del suo gruppo, che Jon chiama Lady. Lemore era contraria a mostrare il ragazzo alla Compagnia Dorata, ma Jon lo ha fatto lo stesso.',
    },
  },
  grDaenerys296: {
    character: 'daenerys-targaryen',
    type: {
      en: 'Queen they meant to join',
      it: 'Regina che volevano raggiungere',
    },
    summary: {
      en: 'Rhaegar’s sister, whom the party set out to join. Because she did not leave Meereen to meet them, the company chose to sail west without her, trusting that she would follow.',
      it: 'La sorella di Rhaegar, che il gruppo era partito per raggiungere. Poiché lei non era partita da Meereen per raggiungerli, la Compagnia Dorata ha scelto di salpare verso ovest senza di lei, confidando che la regina l’avrebbe seguita.',
    },
  },
  grYoungGriff333: {
    character: 'young-griff',
    type: { en: 'Ward', it: 'Pupillo' },
    summary: {
      en: 'The young man Jon presents as Prince Aegon. He reaches Griffin’s Roost four days after its taking, with Duck as the first knight of his Kingsguard, and means to lead the attack on Storm’s End himself.',
      it: 'Il giovane che Jon presenta come il principe Aegon. Arriva al Posatoio del Grifone quattro giorni dopo la presa del castello, con Duck come primo cavaliere della sua Guardia reale, e intende guidare di persona l’attacco a Capo Tempesta.',
    },
  },
  grDuck333: {
    character: 'duck',
    type: { en: 'Kingsguard knight', it: 'Cavaliere della Guardia reale' },
    summary: {
      en: 'The knight Jon made, whom the prince has named the first of his Kingsguard. Jon thinks Duck solid and true, but argued for knights of greater renown.',
      it: 'Il cavaliere nominato da Jon, che il principe ha fatto primo cavaliere della sua Guardia reale. Jon ritiene Duck solido e leale, ma voleva cavalieri di maggior fama.',
    },
  },
  grHaldon333: {
    character: 'haldon',
    type: { en: 'Acting maester', it: 'Facente funzione di maestro' },
    summary: {
      en: 'The halfmaester, who does the dead maester’s work at Griffin’s Roost and reads its letters for Jon. Haldon urges Jon to offer his own hand and the prince’s in marriage to win lords, but Jon refuses.',
      it: 'Il mezzo maestro, che al Posatoio del Grifone fa le veci del maestro morto e legge le lettere del castello per Jon. Haldon esorta Jon a offrire la propria mano e quella del principe in matrimonio per conquistare dei lord, ma Jon rifiuta.',
    },
  },
  grHarry333: {
    character: 'harry-strickland',
    type: { en: 'Captain-general', it: 'Capitano generale' },
    summary: {
      en: 'The captain-general of the Golden Company, whom Jon thinks a coward. Harry would wait at Griffin’s Roost for the scattered company to gather, but Jon and the prince choose to march on Storm’s End.',
      it: 'Il capitano generale della Compagnia Dorata, che Jon considera un codardo. Harry vorrebbe aspettare al Posatoio del Grifone che la compagnia dispersa si riunisca, ma Jon e il principe scelgono di marciare su Capo Tempesta.',
    },
  },
  grDaenerys333: {
    character: 'daenerys-targaryen',
    type: {
      en: 'Queen the prince may wed',
      it: 'Regina che il principe potrebbe sposare',
    },
    summary: {
      en: 'Rhaegar’s sister, still in the east. Jon will not promise the prince to any lord’s daughter, so that the prince stays free to wed Daenerys if she comes home.',
      it: 'La sorella di Rhaegar, ancora a oriente. Jon non vuole promettere il principe alla figlia di nessun lord, perché il principe resti libero di sposare Daenerys se lei tornerà.',
    },
  },
  // Haldon, books only: Tyrion III (280), his gate, Tyrion VI (294), The
  // Lost Lord (296) and The Griffin Reborn (333) (A Wiki of Ice and Fire,
  // Chapters 8, 22, 24 and 61, and Haldon).
  haTyrion280: {
    character: 'tyrion-lannister',
    type: { en: 'Dwarf he escorted', it: 'Nano da lui scortato' },
    summary: {
      en: 'The dwarf Haldon and Duck took from Illyrio’s litter to Griff’s boat. On the way Haldon and Tyrion tested each other’s learning from books.',
      it: 'Il nano che Haldon e Duck hanno portato dalla lettiga di Illyrio alla barca di Griff. Lungo la strada Haldon e Tyrion hanno messo alla prova a vicenda ciò che avevano imparato dai libri.',
    },
  },
  haDuck280: {
    character: 'duck',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'The knight of Griff’s party, who rode with Haldon to fetch the dwarf from Illyrio’s litter.',
      it: 'Il cavaliere del gruppo di Griff, che è andato con Haldon a prendere il nano dalla lettiga di Illyrio.',
    },
  },
  haGriff280: {
    character: 'griff',
    type: { en: 'Leader', it: 'Capo' },
    summary: {
      en: 'The leader of Haldon’s party, who waited for Haldon and Duck on a boat at Ghoyan Drohe.',
      it: 'Il capo del gruppo di Haldon, che ha aspettato Haldon e Duck su una barca a Ghoyan Drohe.',
    },
  },
  haIllyrio280: {
    character: 'illyrio-mopatis',
    type: { en: 'Magister of Pentos', it: 'Magistro di Pentos' },
    summary: {
      en: 'The magister whose litter Haldon and Duck met on the road, to take on his supplies and the dwarf.',
      it: 'Il magistro alla cui lettiga Haldon e Duck sono andati incontro lungo la strada, per caricare le sue provviste e prendere il nano.',
    },
  },
  haTyrion294: {
    character: 'tyrion-lannister',
    type: { en: 'Dwarf he lost', it: 'Nano perduto' },
    summary: {
      en: 'The dwarf whose toes and fingers Haldon pricked for greyscale after the stone men’s attack. Haldon took Tyrion into Selhorys for news and let him go off to a brothel, where a stranger seized Tyrion.',
      it: 'Il nano a cui Haldon ha punto le dita delle mani e dei piedi per cercare il morbo grigio dopo l’assalto degli uomini di pietra. Haldon ha portato Tyrion a Selhorys per avere notizie e lo ha lasciato andare in un bordello, dove uno sconosciuto ha catturato Tyrion.',
    },
  },
  haGriff294: {
    character: 'griff',
    type: { en: 'Leader', it: 'Capo' },
    summary: {
      en: 'Jon Connington, who goes by Griff and leads Haldon’s party. While the boat waits at Selhorys, Jon sends Haldon into the town for news.',
      it: 'Jon Connington, che si fa chiamare Griff e guida il gruppo di Haldon. Mentre la barca è ferma a Selhorys, Jon manda Haldon in città a cercare notizie.',
    },
  },
  haLemore294: {
    character: 'lemore',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'The septa of Griff’s party, who helped Haldon wash Tyrion with vinegar after the stone men’s attack.',
      it: 'La septa del gruppo di Griff, che ha aiutato Haldon a lavare Tyrion con l’aceto dopo l’assalto degli uomini di pietra.',
    },
  },
  haYoungGriff296: {
    character: 'young-griff',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy Haldon taught on the river, whom Griff presents to the Golden Company’s officers as Prince Aegon. Haldon came with them to the company’s camp.',
      it: 'Il ragazzo a cui Haldon faceva lezione sul fiume, e che Griff presenta agli ufficiali della Compagnia Dorata come il principe Aegon. Haldon li ha accompagnati al campo della compagnia.',
    },
  },
  haGriff296: {
    character: 'griff',
    type: { en: 'Leader', it: 'Capo' },
    summary: {
      en: 'Jon Connington, who went by Griff on the river and brings Haldon and the prince to the Golden Company’s camp.',
      it: 'Jon Connington, che sul fiume si faceva chiamare Griff e porta Haldon e il principe al campo della Compagnia Dorata.',
    },
  },
  haGriff333: {
    character: 'griff',
    type: { en: 'Lord', it: 'Lord' },
    summary: {
      en: 'Jon Connington, master of Griffin’s Roost again, for whom Haldon reads the castle’s letters. Haldon urges Jon to offer his own hand and the prince’s in marriage to win lords, but Jon refuses.',
      it: 'Jon Connington, di nuovo padrone del Posatoio del Grifone, per cui Haldon legge le lettere del castello. Haldon esorta Jon a offrire la propria mano e quella del principe in matrimonio per conquistare dei lord, ma Jon rifiuta.',
    },
  },
  haYoungGriff333: {
    character: 'young-griff',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The young man presented as Prince Aegon, who reaches Griffin’s Roost four days after its taking.',
      it: 'Il giovane presentato come il principe Aegon, che arriva al Posatoio del Grifone quattro giorni dopo la presa del castello.',
    },
  },
  haDuck333: {
    character: 'duck',
    type: { en: 'Kingsguard knight', it: 'Cavaliere della Guardia reale' },
    summary: {
      en: 'The knight who rode with Haldon in Griff’s party, whom the prince has named the first of his Kingsguard.',
      it: 'Il cavaliere che viaggiava con Haldon nel gruppo di Griff, e che il principe ha fatto primo cavaliere della sua Guardia reale.',
    },
  },
  // Duck, books only: Tyrion III (280), his gate, The Lost Lord (296) and
  // The Griffin Reborn (333) (A Wiki of Ice and Fire, Chapters 8, 24 and 61,
  // and Rolly Duckfield).
  duGriff280: {
    character: 'griff',
    type: {
      en: 'Man who knighted him',
      it: 'Uomo che lo ha nominato cavaliere',
    },
    summary: {
      en: 'The leader of Duck’s party, who took Duck on to teach a boy to fight and knighted Duck a year later. On the road to the river Duck told Tyrion the story.',
      it: 'Il capo del gruppo di Duck, che ha preso Duck con sé per insegnare a un ragazzo a combattere e un anno dopo ha nominato cavaliere Duck. Sulla strada per il fiume Duck ha raccontato la storia a Tyrion.',
    },
  },
  duTyrion280: {
    character: 'tyrion-lannister',
    type: { en: 'Dwarf he escorted', it: 'Nano da lui scortato' },
    summary: {
      en: 'The dwarf whom Duck and Haldon took from Illyrio’s litter to Griff’s boat, teasing him on the way with tales of river pirates.',
      it: 'Il nano che Duck e Haldon hanno portato dalla lettiga di Illyrio alla barca di Griff, prendendolo in giro lungo la strada con storie di pirati di fiume.',
    },
  },
  duHaldon280: {
    character: 'haldon',
    type: { en: 'Companion', it: 'Compagno' },
    summary: {
      en: 'The halfmaester of Griff’s party, who rode with Duck to fetch the dwarf from Illyrio’s litter.',
      it: 'Il mezzo maestro del gruppo di Griff, che è andato con Duck a prendere il nano dalla lettiga di Illyrio.',
    },
  },
  duGriff296: {
    character: 'griff',
    type: {
      en: 'Man who knighted him',
      it: 'Uomo che lo ha nominato cavaliere',
    },
    summary: {
      en: 'Jon Connington, who went by Griff on the river and knighted Duck after taking him on to teach a boy to fight.',
      it: 'Jon Connington, che sul fiume si faceva chiamare Griff e ha nominato cavaliere Duck, dopo averlo preso con sé per insegnare a un ragazzo a combattere.',
    },
  },
  duYoungGriff296: {
    character: 'young-griff',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy Duck trains with the sword, whom Griff presents to the Golden Company as Prince Aegon.',
      it: 'Il ragazzo che Duck addestra con la spada, e che Griff presenta alla Compagnia Dorata come il principe Aegon.',
    },
  },
  duYoungGriff333: {
    character: 'young-griff',
    type: { en: 'Prince he guards', it: 'Principe da proteggere' },
    summary: {
      en: 'The young man presented as Prince Aegon, who has named Duck the first knight of his Kingsguard and reaches Griffin’s Roost with him. The prince wants knights who will die for him, not men of renown.',
      it: 'Il giovane presentato come il principe Aegon, che ha fatto Duck primo cavaliere della sua Guardia reale e arriva con lui al Posatoio del Grifone. Il principe vuole cavalieri pronti a morire per lui, non uomini famosi.',
    },
  },
  duGriff333: {
    character: 'griff',
    type: { en: 'Lord', it: 'Lord' },
    summary: {
      en: 'Jon Connington, master of Griffin’s Roost again, who knighted Duck. Jon thinks Duck solid and true, but not the knight he wanted in the Kingsguard.',
      it: 'Jon Connington, di nuovo padrone del Posatoio del Grifone, che ha nominato cavaliere Duck. Jon ritiene Duck solido e leale, ma non il cavaliere che voleva nella Guardia reale.',
    },
  },
  // Lemore, books only: Tyrion VI (294), her gate, and The Lost Lord (296)
  // (A Wiki of Ice and Fire, Chapters 22 and 24, and Lemore). Nothing here
  // says who she was before.
  leTyrion294: {
    character: 'tyrion-lannister',
    type: { en: 'Dwarf she revived', it: 'Nano da lei rianimato' },
    summary: {
      en: 'The dwarf pulled from the river after the stone men’s attack. Lemore forced the water from his lungs and helped Haldon wash him with vinegar against greyscale.',
      it: 'Il nano ripescato dal fiume dopo l’assalto degli uomini di pietra. Lemore gli ha fatto uscire l’acqua dai polmoni e ha aiutato Haldon a lavarlo con l’aceto contro il morbo grigio.',
    },
  },
  leGriff294: {
    character: 'griff',
    type: { en: 'Leader', it: 'Capo' },
    summary: {
      en: 'Jon Connington, who goes by Griff and leads the boat’s party down the Rhoyne.',
      it: 'Jon Connington, che si fa chiamare Griff e guida il gruppo della barca lungo il Rhoyne.',
    },
  },
  leHaldon294: {
    character: 'haldon',
    type: { en: 'Halfmaester', it: 'Mezzo maestro' },
    summary: {
      en: 'The halfmaester of Griff’s party, with whom Lemore washed the dwarf with vinegar against greyscale.',
      it: 'Il mezzo maestro del gruppo di Griff, con cui Lemore ha lavato il nano con l’aceto contro il morbo grigio.',
    },
  },
  leYoungGriff296: {
    character: 'young-griff',
    type: { en: 'Pupil in the Faith', it: 'Allievo nella Fede' },
    summary: {
      en: 'The boy Lemore taught the Faith of the Seven on the river. Against Lemore’s wishes, Griff presented the boy to the Golden Company as Prince Aegon.',
      it: 'Il ragazzo a cui Lemore ha insegnato la Fede dei Sette sul fiume. Contro il volere di Lemore, Griff ha presentato il ragazzo alla Compagnia Dorata come il principe Aegon.',
    },
  },
  leGriff296: {
    character: 'griff',
    type: { en: 'Leader', it: 'Capo' },
    summary: {
      en: 'Jon Connington, who went by Griff on the river and calls her Lady. Lemore was against his showing the boy to the Golden Company.',
      it: 'Jon Connington, che sul fiume si faceva chiamare Griff e la chiama Lady. Lemore era contraria a che Jon mostrasse il ragazzo alla Compagnia Dorata.',
    },
  },
  // Young Griff, books only: The Lost Lord (296), his gate, and The Griffin
  // Reborn (333) (A Wiki of Ice and Fire, Chapters 22, 24 and 61). The cards
  // say "presented as": no chapter proves who he is.
  ygGriff296: {
    character: 'griff',
    type: { en: 'Guardian', it: 'Tutore' },
    summary: {
      en: 'Jon Connington, who went by Griff and raised him as his son. In the Golden Company’s camp Jon presents him to the officers as Prince Aegon, Rhaegar’s son.',
      it: 'Jon Connington, che si faceva chiamare Griff e lo ha cresciuto come suo figlio. Al campo della Compagnia Dorata Jon lo presenta agli ufficiali come il principe Aegon, figlio di Rhaegar.',
    },
  },
  ygTyrion296: {
    character: 'tyrion-lannister',
    type: { en: 'Dwarf who advised him', it: 'Nano che lo ha consigliato' },
    summary: {
      en: 'The dwarf who beat him at cyvasse and urged him to sail for Westeros instead of going to Daenerys, before Tyrion vanished at Selhorys. In the camp the prince made that plan his own, and the officers agreed.',
      it: 'Il nano che lo ha battuto a cyvasse e lo ha esortato a salpare per Westeros invece di andare da Daenerys, prima di sparire a Selhorys. Al campo il principe ha fatto suo quel piano, e gli ufficiali hanno accettato.',
    },
  },
  ygHaldon296: {
    character: 'haldon',
    type: { en: 'Tutor', it: 'Precettore' },
    summary: {
      en: 'The halfmaester who taught him on the river and came with him to the Golden Company’s camp.',
      it: 'Il mezzo maestro che gli faceva lezione sul fiume ed è venuto con lui al campo della Compagnia Dorata.',
    },
  },
  ygLemore296: {
    character: 'lemore',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'The septa who taught him the Faith on the river, and who was against Griff’s presenting him to the Golden Company.',
      it: 'La septa che gli ha insegnato la Fede sul fiume, e che era contraria a che Griff lo presentasse alla Compagnia Dorata.',
    },
  },
  ygDaenerys296: {
    character: 'daenerys-targaryen',
    type: { en: 'Aunt, by his account', it: 'Zia, a suo dire' },
    summary: {
      en: 'Rhaegar’s sister, whom the party set out to join. The prince chose to sail for Westeros without her, trusting that she will come to him there.',
      it: 'La sorella di Rhaegar, che il gruppo era partito per raggiungere. Il principe ha scelto di salpare per Westeros senza di lei, confidando che la regina lo raggiungerà là.',
    },
  },
  ygDuck333: {
    character: 'duck',
    type: { en: 'Kingsguard knight', it: 'Cavaliere della Guardia reale' },
    summary: {
      en: 'The knight who trained him with the sword, whom the prince named the first of his Kingsguard and brought to Griffin’s Roost. The prince wants knights who will die for him, not men of renown.',
      it: 'Il cavaliere che lo ha addestrato con la spada, e che il principe ha fatto primo cavaliere della sua Guardia reale e ha portato con sé al Posatoio del Grifone. Il principe vuole cavalieri pronti a morire per lui, non uomini famosi.',
    },
  },
  ygGriff333: {
    character: 'griff',
    type: { en: 'Guardian', it: 'Tutore' },
    summary: {
      en: 'Jon Connington, master of Griffin’s Roost again, whose men mean to take Storm’s End in ten days. The prince will lead the attack himself.',
      it: 'Jon Connington, di nuovo padrone del Posatoio del Grifone, i cui uomini intendono prendere Capo Tempesta entro dieci giorni. Il principe guiderà l’attacco di persona.',
    },
  },
  ygHarry333: {
    character: 'harry-strickland',
    type: { en: 'Captain-general', it: 'Capitano generale' },
    summary: {
      en: 'The captain-general of the Golden Company, the one officer who did not welcome the prince’s plan to sail west. At Griffin’s Roost Harry would wait for the company to gather, but the prince and Jon choose to march on Storm’s End.',
      it: 'Il capitano generale della Compagnia Dorata, l’unico ufficiale che non ha accolto bene il piano del principe di salpare verso ovest. Al Posatoio del Grifone Harry vorrebbe aspettare che la compagnia si riunisca, ma il principe e Jon scelgono di marciare su Capo Tempesta.',
    },
  },
  // The widow of the waterfront, books only: Tyrion VII (299), her one
  // scene (A Wiki of Ice and Fire, Chapter 27 and Widow of the waterfront).
  wiJorah299: {
    character: 'jorah-mormont',
    type: {
      en: 'Knight who asked for passage',
      it: 'Cavaliere che le ha chiesto un passaggio',
    },
    summary: {
      en: 'An exiled knight who brought her a pair of cheap gloves and asked for passage to Meereen, to serve Daenerys. The widow did not trust his reasons.',
      it: 'Un cavaliere in esilio che le ha portato un paio di guanti da poco e le ha chiesto un passaggio fino a Meereen, per servire Daenerys. La vedova non si fidava delle ragioni di Jorah.',
    },
  },
  wiTyrion299: {
    character: 'tyrion-lannister',
    type: { en: 'Dwarf Jorah brought', it: 'Nano portato da Jorah' },
    summary: {
      en: 'The chained dwarf Jorah brought with him. After Tyrion spoke honestly the widow began to relent, and since Volantis was no place for dwarfs she sent the two men to a cog bound for Qarth.',
      it: 'Il nano in catene che Jorah ha portato con sé. Dopo che Tyrion ha parlato con sincerità la vedova ha cominciato a cedere, e poiché Volantis non era un posto per i nani ha mandato i due uomini su una cocca diretta a Qarth.',
    },
  },
  wiDaenerys299: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen she favours', it: 'Regina che sostiene' },
    summary: {
      en: 'The queen who frees slaves. The widow gave Jorah and Tyrion a message for Daenerys: the slaves of Volantis are waiting for her.',
      it: 'La regina che libera gli schiavi. La vedova ha affidato a Jorah e Tyrion un messaggio per Daenerys: gli schiavi di Volantis la aspettano.',
    },
  },
  // Moqorro, books only: Tyrion VIII (305), his gate, Tyrion IX (312), The
  // Iron Suitor (328) and Victarion (335) (A Wiki of Ice and Fire,
  // Chapters 33, 40, 56 and 63, and Moqorro). His cards on Victarion match
  // Victarion's own on him (#1968).
  moTyrion305: {
    character: 'tyrion-lannister',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'A dwarf on the cog, held captive by an exiled knight. Moqorro tells Tyrion he has seen dragons in the flames, with Tyrion in their midst.',
      it: 'Un nano sulla cocca, prigioniero di un cavaliere in esilio. Moqorro dice a Tyrion di aver visto nelle fiamme dei draghi, con Tyrion in mezzo a loro.',
    },
  },
  moJorah305: {
    character: 'jorah-mormont',
    type: { en: 'Passenger', it: 'Passeggero' },
    summary: {
      en: 'The exiled knight taking Tyrion to Daenerys on the same cog.',
      it: 'Il cavaliere in esilio che porta Tyrion da Daenerys sulla stessa cocca.',
    },
  },
  moDaenerys305: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he is sent to', it: 'Regina a cui è mandato' },
    summary: {
      en: 'The dragon queen whom the red temple of Volantis has sent Moqorro to help.',
      it: 'La regina dei draghi che il tempio rosso di Volantis ha mandato Moqorro ad aiutare.',
    },
  },
  moTyrion312: {
    character: 'tyrion-lannister',
    type: { en: 'Fellow passenger', it: 'Compagno di viaggio' },
    summary: {
      en: 'The dwarf to whom Moqorro foretold dragons. He sailed with Moqorro until the storm the priest had foreseen swept Moqorro overboard.',
      it: 'Il nano a cui Moqorro ha predetto dei draghi. Ha viaggiato con Moqorro finché la tempesta prevista dal sacerdote non ha trascinato Moqorro in mare.',
    },
  },
  moJorah312: {
    character: 'jorah-mormont',
    type: { en: 'Fellow passenger', it: 'Compagno di viaggio' },
    summary: {
      en: 'The exiled knight who sailed with Moqorro on the cog until the storm swept the priest overboard.',
      it: 'Il cavaliere in esilio che ha viaggiato con Moqorro sulla cocca finché la tempesta non ha trascinato in mare il sacerdote.',
    },
  },
  moVictarion328: {
    character: 'victarion-greyjoy',
    type: { en: 'Lord Captain', it: 'Lord Capitano' },
    summary: {
      en: 'The ironborn captain of the Iron Fleet, sailing for Meereen, to whom one of the fleet’s ships brought Moqorro from the sea. Moqorro healed Victarion’s festering hand with fire, and Victarion had the fleet’s maester killed.',
      it: 'Il capitano della Flotta di Ferro, diretto a Meereen, al quale una delle navi della flotta ha portato Moqorro dopo averlo ripescato in mare. Moqorro ha guarito col fuoco la mano infetta di Victarion, e Victarion ha fatto uccidere il maestro della flotta.',
    },
  },
  moVictarion335: {
    character: 'victarion-greyjoy',
    type: { en: 'Lord Captain', it: 'Lord Capitano' },
    summary: {
      en: 'The captain of the Iron Fleet, whose hand Moqorro healed with fire and who keeps the priest aboard though the crew fear him. Moqorro reads the glyphs on Victarion’s dragon horn and tells Victarion he must claim it with blood.',
      it: 'Il capitano della Flotta di Ferro, a cui Moqorro ha guarito la mano col fuoco e che tiene il sacerdote a bordo anche se l’equipaggio ne ha paura. Moqorro legge i glifi sul corno di drago di Victarion e gli dice che deve reclamarlo col sangue.',
    },
  },
  // Yezzan zo Qaggaz, books only: Tyrion X (319), his gate, and Tyrion XI
  // (329), where he lies dying (A Wiki of Ice and Fire, Chapters 47 and 57,
  // and Yezzan zo Qaggaz). He dies at 332 and keeps the cards of 329.
  yeTyrion319: {
    character: 'tyrion-lannister',
    type: { en: 'Slave', it: 'Schiavo' },
    summary: {
      en: 'A dwarf Yezzan buys at the slave market outside Meereen, with a dwarf girl. The two joust for Yezzan’s guests, and Tyrion wins his master gold at cyvasse.',
      it: 'Un nano che Yezzan compra al mercato degli schiavi davanti a Meereen, insieme a una nana. I due giostrano per gli ospiti di Yezzan, e Tyrion fa vincere dell’oro al padrone a cyvasse.',
    },
  },
  yeJorah319: {
    character: 'jorah-mormont',
    type: { en: 'Slave', it: 'Schiavo' },
    summary: {
      en: 'A knight Yezzan buys after the dwarfs, beaten half to death for fighting the slavers.',
      it: 'Un cavaliere che Yezzan compra dopo i nani, picchiato quasi a morte per essersi battuto con gli schiavisti.',
    },
  },
  yeTyrion329: {
    character: 'tyrion-lannister',
    type: { en: 'Runaway slave', it: 'Schiavo fuggito' },
    summary: {
      en: 'The dwarf Yezzan bought, who slipped out of the camp while Yezzan lay dying of the bloody flux and took Jorah and the dwarf girl to the Second Sons.',
      it: 'Il nano comprato da Yezzan, che è sgattaiolato fuori dal campo mentre Yezzan era in punto di morte per la dissenteria e ha portato Jorah e la nana dai Secondi Figli.',
    },
  },
  yeJorah329: {
    character: 'jorah-mormont',
    type: { en: 'Runaway slave', it: 'Schiavo fuggito' },
    summary: {
      en: 'The knight Yezzan bought, sent out for water with the dwarfs while Yezzan lay dying, who fled with them to the Second Sons.',
      it: 'Il cavaliere comprato da Yezzan, mandato a prendere l’acqua con i nani mentre Yezzan era in punto di morte, e fuggito con loro dai Secondi Figli.',
    },
  },
  yeBenPlumm329: {
    character: 'ben-plumm',
    type: { en: 'Rival bidder', it: 'Rivale all’asta' },
    summary: {
      en: 'The commander of the Second Sons, whom Yezzan outbid for the dwarfs at the slave market and who lost a small fortune to Yezzan at cyvasse. Plumm takes in Yezzan’s runaway slaves.',
      it: 'Il comandante dei Secondi Figli, a cui Yezzan ha soffiato i nani al mercato degli schiavi e che ha perso una piccola fortuna con Yezzan a cyvasse. Plumm accoglie gli schiavi fuggiti a Yezzan.',
    },
  },
  // Ben Plumm, books only: Tyrion XI (329), his gate, and Tyrion XII (338)
  // (A Wiki of Ice and Fire, Chapters 57 and 66, and Ben Plumm).
  bpTyrion329: {
    character: 'tyrion-lannister',
    type: { en: 'Runaway he took in', it: 'Fuggiasco da lui accolto' },
    summary: {
      en: 'The dwarf Plumm tried to buy at the slave market. Fleeing his master, Tyrion comes to the company’s tents, speaks of Plumm’s Targaryen blood, and talks Plumm out of taking Tyrion’s head to Cersei for a lordship.',
      it: 'Il nano che Plumm ha cercato di comprare al mercato degli schiavi. In fuga dal suo padrone, Tyrion arriva alle tende della compagnia, parla a Plumm del sangue Targaryen di Plumm, e lo convince a non portare la testa di Tyrion a Cersei in cambio di un titolo di lord.',
    },
  },
  bpJorah329: {
    character: 'jorah-mormont',
    type: { en: 'Runaway he took in', it: 'Fuggiasco da lui accolto' },
    summary: {
      en: 'The exiled knight Plumm knows from Daenerys’s service, who comes to the tents with Tyrion.',
      it: 'Il cavaliere in esilio che Plumm conosce dai tempi al servizio di Daenerys, arrivato alle tende con Tyrion.',
    },
  },
  bpDaenerys329: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he left', it: 'Regina da lui lasciata' },
    summary: {
      en: 'The queen Plumm served in Meereen, before he took the Second Sons over to Yunkai.',
      it: 'La regina che Plumm ha servito a Meereen, prima di passare a Yunkai con i Secondi Figli.',
    },
  },
  bpTyrion338: {
    character: 'tyrion-lannister',
    type: { en: 'Recruit', it: 'Recluta' },
    summary: {
      en: 'The dwarf who has joined the Second Sons. Tyrion signed the company’s register in blood and wrote Plumm a promise of a hundred thousand gold dragons, land and a lordship.',
      it: 'Il nano che si è unito ai Secondi Figli. Tyrion ha firmato il registro della compagnia col sangue e ha promesso per iscritto a Plumm centomila dragoni d’oro, delle terre e un titolo di lord.',
    },
  },
  bpJorah338: {
    character: 'jorah-mormont',
    type: { en: 'Recruit', it: 'Recluta' },
    summary: {
      en: 'The exiled knight who joined the Second Sons with Tyrion and found himself a mismatch of armour.',
      it: 'Il cavaliere in esilio che si è unito ai Secondi Figli con Tyrion e si è procurato un’armatura spaiata.',
    },
  },
  // Harry Strickland, books only: The Griffin Reborn (333), his gate (A
  // Wiki of Ice and Fire, Chapters 24 and 61, and Harry Strickland).
  hsGriff333: {
    character: 'griff',
    type: { en: 'Lord Connington', it: 'Lord Connington' },
    summary: {
      en: 'Jon Connington, who once rode with the Golden Company and has retaken Griffin’s Roost with it. Harry would wait there for the scattered company to gather, but Jon and the prince choose to march on Storm’s End.',
      it: 'Jon Connington, che un tempo militava nella Compagnia Dorata e con la compagnia ha ripreso il Posatoio del Grifone. Harry vorrebbe aspettare lì che la compagnia dispersa si riunisca, ma Jon e il principe scelgono di marciare su Capo Tempesta.',
    },
  },
  hsYoungGriff333: {
    character: 'young-griff',
    type: { en: 'His prince', it: 'Il suo principe' },
    summary: {
      en: 'The young man presented to the Golden Company as Prince Aegon. His plan to sail for Westeros at once won over every officer but Harry, who had no choice but to go along.',
      it: 'Il giovane presentato alla Compagnia Dorata come il principe Aegon. Il suo piano di salpare subito per Westeros ha convinto tutti gli ufficiali tranne Harry, che ha dovuto adeguarsi.',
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

const braavos = {
  // Lady Crane, the show: "Blood of My Blood" (56) and "No One" (58), where
  // she is killed; she has no card at her gate, "The Door" (55), where Arya
  // only watches her (Game of Thrones Wiki, Lady Crane and the episode
  // pages).
  lcArya56: {
    character: 'arya-stark',
    type: { en: 'Girl who saved her', it: 'Ragazza che l’ha salvata' },
    summary: {
      en: 'A girl Lady Crane saw in the audience, who came backstage and talked with her about the play. As Lady Crane was about to drink her rum, the girl knocked it from Lady Crane’s hand and warned her about another actress.',
      it: 'Una ragazza che Lady Crane ha visto tra il pubblico, venuta dietro le quinte a parlare con lei dello spettacolo. Mentre Lady Crane stava per bere il rum, la ragazza le ha fatto cadere il bicchiere di mano e l’ha messa in guardia da un’altra attrice.',
    },
  },
  lcArya58: {
    character: 'arya-stark',
    type: { en: 'Girl she sheltered', it: 'Ragazza che lei ha accolto' },
    summary: {
      en: 'The girl who saved her, found wounded after a show. Lady Crane tended the girl’s wounds, gave the girl milk of the poppy and asked her to join the company bound for Pentos.',
      it: 'La ragazza che l’ha salvata, trovata ferita dopo uno spettacolo. Lady Crane ha medicato le ferite della ragazza, le ha dato del latte di papavero e le ha chiesto di unirsi alla compagnia diretta a Pentos.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Winterfell and the North (#1965): Wolkan, Harald, Lyanna, Wylla,
 * Barbrey and Arnolf, each from its gate.
 */
const north = {
  // Wolkan, the show.
  woRamsay51: {
    character: 'ramsay-snow',
    type: { en: 'Lord’s son', it: 'Figlio del lord' },
    summary: {
      en: 'Roose’s son, who mourns Myranda: she was the one who did not fear him. Ramsay has her body fed to the hounds.',
      it: 'Il figlio di Roose, che piange Myranda: lei era l’unica a non avere paura di lui. Ramsay fa dare il corpo di lei in pasto ai cani.',
    },
  },
  woMyranda51: {
    character: 'myranda',
    type: { en: 'Ramsay’s late lover', it: 'Defunta amante di Ramsay' },
    summary: {
      en: 'Ramsay’s lover, dead from a fall from the walls. Wolkan asks whether to bury her or burn her.',
      it: 'L’amante di Ramsay, morta cadendo dalle mura. Wolkan chiede se seppellirla o bruciarla.',
    },
  },
  woRoose52: {
    character: 'roose-bolton',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Lord Bolton, to whom he brings word that Walda has a son. Ramsay stabs Roose before his eyes.',
      it: 'Lord Bolton, a cui Wolkan porta la notizia che Walda ha avuto un figlio. Ramsay pugnala Roose sotto gli occhi di Wolkan.',
    },
  },
  woRamsay52: {
    character: 'ramsay-snow',
    type: { en: 'Lord Bolton', it: 'Lord Bolton' },
    summary: {
      en: 'Roose’s son and killer, who takes his place as Lord Bolton. Wolkan obeys Ramsay’s order to send word that enemies poisoned Roose.',
      it: 'Il figlio e assassino di Roose, che ne prende il posto come lord Bolton. Wolkan obbedisce all’ordine di Ramsay di far sapere che dei nemici hanno avvelenato Roose.',
    },
  },
  woWalda52: {
    character: 'walda-frey',
    type: { en: 'Late Lady Bolton', it: 'Defunta Lady Bolton' },
    summary: {
      en: 'Roose’s wife, who gives birth to a son. Ramsay feeds her and the baby to his hounds.',
      it: 'La moglie di Roose, che dà alla luce un figlio. Ramsay dà lei e il bambino in pasto ai propri cani.',
    },
  },
  woRamsay59: {
    character: 'ramsay-snow',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Roose’s son and killer, the lord he served. Jon Snow beats Ramsay at Winterfell, and Ramsay is fed to his own hounds.',
      it: 'Il figlio e assassino di Roose, il lord che Wolkan ha servito. Jon Snow sconfigge Ramsay a Grande Inverno, e Ramsay viene dato in pasto ai suoi stessi cani.',
    },
  },
  // Harald, the show.
  haRamsay53: {
    character: 'ramsay-snow',
    type: { en: 'Liege', it: 'Signore' },
    summary: {
      en: 'Lord Bolton, to whom he has sworn House Karstark. Harald was there when Ramsay stabbed Roose.',
      it: 'Lord Bolton, a cui Harald ha giurato fedeltà per Casa Karstark. Harald era presente quando Ramsay ha pugnalato Roose.',
    },
  },
  haSmalljon53: {
    character: 'smalljon-umber',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'The lord of Last Hearth, who reminds him that the Karstarks share Stark blood, and taunts him when Rickon is brought in.',
      it: 'Il lord di Ultimo Focolare, che gli ricorda che i Karstark hanno sangue degli Stark e lo schernisce quando viene portato dentro Rickon.',
    },
  },
  haRickard53: {
    character: 'rickard-karstark',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, beheaded by Robb Stark. Harald will never follow a Stark again.',
      it: 'Suo padre, decapitato da Robb Stark. Harald non seguirà mai più uno Stark.',
    },
  },
  haJon53: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Eddard Stark’s bastard son. Harald warned Roose that Jon is still a threat to the Boltons.',
      it: 'Il figlio bastardo di Eddard Stark. Harald ha avvertito Roose che Jon è ancora una minaccia per i Bolton.',
    },
  },
  haRoose53: {
    character: 'roose-bolton',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Lord Bolton, whom Ramsay killed in front of him.',
      it: 'Lord Bolton, che Ramsay ha ucciso davanti a Harald.',
    },
  },
  haRamsay59: {
    character: 'ramsay-snow',
    type: { en: 'Former liege', it: 'Ex signore' },
    summary: {
      en: 'Lord Bolton, beside whom Harald rides to the parley with Jon. In the battle Ramsay’s archers loose on friend and foe alike.',
      it: 'Lord Bolton, al cui fianco Harald va alla trattativa con Jon. In battaglia gli arcieri di Ramsay tirano su amici e nemici.',
    },
  },
  haJon59: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The bastard Harald rides out to meet in battle. Harald leads the Bolton horse against Jon, who stands alone on the field.',
      it: 'Il bastardo che Harald va ad affrontare in battaglia. Harald guida la cavalleria dei Bolton contro Jon, rimasto solo in mezzo al campo.',
    },
  },
  haSmalljon59: {
    character: 'smalljon-umber',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Umber, beside him at the parley before the battle.',
      it: 'Lord Umber, al fianco di Harald durante la trattativa prima della battaglia.',
    },
  },
  // Lyanna, the show.
  lyJon57: {
    character: 'jon-snow',
    type: { en: 'Petitioner', it: 'Postulante' },
    summary: {
      en: 'Eddard Stark’s bastard son, who asks her for men against Ramsay. She tells him he is a Snow.',
      it: 'Il figlio bastardo di Eddard Stark, che le chiede uomini contro Ramsay. Lei gli dice che è uno Snow.',
    },
  },
  lySansa57: {
    character: 'sansa-stark',
    type: { en: 'Petitioner', it: 'Postulante' },
    summary: {
      en: 'Eddard Stark’s daughter, who tries to flatter her. Lyanna tells her she is a Bolton.',
      it: 'La figlia di Eddard Stark, che cerca di lusingarla. Lyanna le dice che è una Bolton.',
    },
  },
  lyDavos57: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'Stannis’s former Hand, who wins her over by warning of the dead beyond the Wall. She pledges sixty-two men.',
      it: 'L’ex Primo Cavaliere di Stannis, che la convince parlandole dei morti oltre la Barriera. Lei promette sessantadue uomini.',
    },
  },
  lyMaege57: {
    character: 'maege-mormont',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, killed fighting for Robb Stark.',
      it: 'Sua madre, uccisa combattendo per Robb Stark.',
    },
  },
  lyJeor57: {
    character: 'jeor-mormont',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the late Lord Commander of the Night’s Watch, under whom Jon served.',
      it: 'Suo zio, il defunto Lord Comandante dei Guardiani della notte, sotto il quale Jon ha servito.',
    },
  },
  lyJon60: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Eddard Stark’s blood, bastard or not. Before the lords she names him her king.',
      it: 'Sangue di Eddard Stark, bastardo o no. Davanti ai lord Lyanna lo riconosce come suo re.',
    },
  },
  lyWyman60: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, whom Lyanna shames for ignoring the Starks’ call, though his son was murdered at the Red Wedding.',
      it: 'Lord Manderly, che Lyanna svergogna per aver ignorato la chiamata degli Stark, anche se suo figlio è stato assassinato alle Nozze Rosse.',
    },
  },
  lyRobett60: {
    character: 'robett-glover',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Glover, whom she reminds of the oath he swore to House Stark.',
      it: 'Lord Glover, a cui Lyanna ricorda il giuramento fatto a Casa Stark.',
    },
  },
  // Barbrey, the books.
  bdRoose304: {
    character: 'roose-bolton',
    type: { en: 'Warden of the North', it: 'Protettore del Nord' },
    summary: {
      en: 'Lord Bolton, who brings Theon before her at Barrowton as Theon Greyjoy.',
      it: 'Lord Bolton, che a Città delle Tombe le presenta Theon come Theon Greyjoy.',
    },
  },
  bdRamsay304: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Roose’s bastard, whom she hates. She holds him responsible for the death of Roose’s trueborn son Domeric, Roose says.',
      it: 'Il bastardo di Roose, che lei odia. Lo ritiene responsabile della morte di Domeric, il figlio legittimo di Roose, dice Roose.',
    },
  },
  bdTheon304: {
    character: 'theon-greyjoy',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'Theon Greyjoy, so broken that she asks Roose whether he has gone mad.',
      it: 'Theon Greyjoy, così distrutto che lei chiede a Roose se sia impazzito.',
    },
  },
  bdTheon309: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon, to whom she speaks frankly at the wedding feast of her distrust of Lord Manderly, the Boltons and the maesters.',
      it: 'Theon, a cui al banchetto di nozze Barbrey parla apertamente della propria diffidenza verso lord Manderly, i Bolton e i maestri.',
    },
  },
  bdWyman309: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, at the wedding feast, whom she does not trust.',
      it: 'Lord Manderly, al banchetto di nozze, di cui Barbrey non si fida.',
    },
  },
  bdJeyne309: {
    character: 'jeyne-poole',
    type: { en: 'Bride', it: 'Sposa' },
    summary: {
      en: 'The girl wed to Ramsay as Arya Stark.',
      it: 'La ragazza sposata a Ramsay come Arya Stark.',
    },
  },
  bdTheon313: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon, who shows her into the crypts. She asks him to make Ramsay treat his bride better, and tells him that Brandon Stark loved her though he was betrothed to Catelyn Tully.',
      it: 'Theon, che la accompagna nelle cripte. Lei gli chiede di convincere Ramsay a trattare meglio la sposa, e gli racconta che Brandon Stark la amava pur essendo promesso a Catelyn Tully.',
    },
  },
  bdEddard313: {
    character: 'eddard-stark',
    type: { en: 'Old grudge', it: 'Vecchio rancore' },
    summary: {
      en: 'Lord Eddard, whom Barbrey blames for her husband’s death in the rebellion. Eddard buried Lord Dustin in Dorne; she means to feed Eddard’s bones to her dogs.',
      it: 'Lord Eddard, che Barbrey incolpa della morte di suo marito durante la ribellione. Eddard ha sepolto lord Dustin a Dorne; lei intende dare le ossa di Eddard ai suoi cani.',
    },
  },
  bdJeyne313: {
    character: 'jeyne-poole',
    type: { en: 'Bride', it: 'Sposa' },
    summary: {
      en: 'The girl wed to Ramsay as Arya. Her tears, Lady Dustin warns, will do the Boltons more harm than Stannis can.',
      it: 'La ragazza sposata a Ramsay come Arya. Le sue lacrime, avverte lady Dustin, faranno ai Bolton più danno di quanto possa fare Stannis.',
    },
  },
  bdTheon318: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon, whom she and Lord Ryswell clear of the killings: he is too broken to have done them.',
      it: 'Theon, che lei e lord Ryswell scagionano dagli omicidi: è troppo distrutto per averli commessi.',
    },
  },
  bdWyman318: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, whom the Freys blame for their missing kin. She helps keep the quarrel from coming to a duel.',
      it: 'Lord Manderly, che i Frey accusano per i loro parenti scomparsi. Lei aiuta a evitare che la lite finisca in un duello.',
    },
  },
  // Arnolf, the books.
  akRamsay284: {
    character: 'ramsay-snow',
    type: { en: 'Roose’s heir', it: 'Erede di Roose' },
    summary: {
      en: 'Lord Ramsay, who mocks Reek before his guests at the Dreadfort, Arnolf among them.',
      it: 'Lord Ramsay, che a Forte Terrore deride Reek davanti ai suoi ospiti, tra cui Arnolf.',
    },
  },
  akTheon284: {
    character: 'theon-greyjoy',
    type: { en: 'Stark’s former ward', it: 'Ex pupillo di Stark' },
    summary: {
      en: 'The broken man Ramsay calls Reek, whom Arnolf knows for Stark’s former ward.',
      it: 'L’uomo distrutto che Ramsay chiama Reek, in cui Arnolf riconosce l’ex pupillo di Stark.',
    },
  },
  akStannis304: {
    character: 'stannis-baratheon',
    type: { en: 'King he baits', it: 'Re che inganna' },
    summary: {
      en: 'The king he has baited toward a trap at the Dreadfort. He means to turn on Stannis at Winterfell, as Roose tells Ramsay.',
      it: 'Il re che Arnolf ha attirato verso una trappola a Forte Terrore. Arnolf intende tradire Stannis a Grande Inverno, come Roose dice a Ramsay.',
    },
  },
  akRoose304: {
    character: 'roose-bolton',
    type: { en: 'Secret ally', it: 'Alleato segreto' },
    summary: {
      en: 'Lord Bolton, with whom he is secretly allied.',
      it: 'Lord Bolton, con cui Arnolf è segretamente alleato.',
    },
  },
  akStannis334: {
    character: 'stannis-baratheon',
    type: { en: 'King he baits', it: 'Re che inganna' },
    summary: {
      en: 'The snowbound king, whose camp he joins with his men. Rumour has it Arnolf may hold Winterfell for Stannis.',
      it: 'Il re bloccato dalla neve, al cui campo Arnolf si unisce con i suoi uomini. Si dice che Arnolf potrebbe tenere Grande Inverno per Stannis.',
    },
  },
  akTheon334: {
    character: 'theon-greyjoy',
    type: { en: 'Stark’s former ward', it: 'Ex pupillo di Stark' },
    summary: {
      en: 'Theon Greyjoy, brought to Stannis’s camp from Winterfell with a girl.',
      it: 'Theon Greyjoy, portato al campo di Stannis da Grande Inverno insieme a una ragazza.',
    },
  },
  // Wylla, the books.
  wyWyman301: {
    character: 'wyman-manderly',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'Her grandfather. Before his court she speaks up for Ser Davos, refuses the Frey match and reminds the hall of the Manderlys’ oaths to the Starks, until her mother pulls her out. Wyman later tells Davos how brave she was.',
      it: 'Suo nonno. Davanti alla corte del nonno Wylla prende le parti di ser Davos, rifiuta il matrimonio con un Frey e ricorda alla sala i giuramenti dei Manderly agli Stark, finché la madre non la porta fuori. In seguito Wyman dice a Davos quanto lei sia stata coraggiosa.',
    },
  },
  wyDavos301: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'Stannis’s Hand, whom her grandfather condemned before the court. He is alive after all: another man’s head was put on the gate in his place.',
      it: 'Il Primo Cavaliere di Stannis, che suo nonno ha condannato davanti alla corte. È vivo dopotutto: sulla porta è stata messa la testa di un altro uomo al suo posto.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Wall (#1964): the six book-only records the Wall's filing opened in
 * Jon's Dance chapters (#1947). Each entry is ordered by the season-6
 * episode at the same point of the stage, as that filing ordered its
 * steps: 56 for Jon VIII (311), 57 for Jon IX (316), Jon X (321) and Jon
 * XIII (341). Wun Weg Wun Dar Wun's show side stays pending: no page read
 * has his name said aloud in the show.
 */
const wall = {
  // Wun Weg Wun Dar Wun: Jon VIII (311), his gate, Jon IX (316) and Jon
  // XIII (341) (A Wiki of Ice and Fire, Chapters 39, 44 and 69 and Wun Weg
  // Wun Dar Wun).
  wwJon311: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander who brought him to Castle Black, and who talks with him as often as he can.',
      it: 'Il Lord Comandante che lo ha portato a Castello Nero, e che parla con lui ogni volta che può.',
    },
  },
  wwLeathers311: {
    character: 'leathers',
    type: { en: 'Interpreter', it: 'Interprete' },
    summary: {
      en: 'The wildling of the Watch who speaks with him in the Old Tongue and tells Jon his name.',
      it: 'Il bruto dei Guardiani che parla con lui nell’Antica Lingua e dice a Jon il suo nome.',
    },
  },
  wwSelyse316: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The southern queen. He kneels before her and her daughter, but his laugh frightens her party.',
      it: 'La regina del sud. Lui si inginocchia davanti a lei e alla figlia, ma la sua risata spaventa il seguito.',
    },
  },
  wwShireen316: {
    character: 'shireen-baratheon',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'The queen’s daughter, who stares at the giant in wonder.',
      it: 'La figlia della regina, che guarda il gigante con meraviglia.',
    },
  },
  wwJon316: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who warns the queen’s knight that the giant is a guest under guest right, and talks with him as often as he can.',
      it: 'Il Lord Comandante, che ricorda al cavaliere della regina che il gigante è protetto dal diritto dell’ospite, e che parla con lui ogni volta che può.',
    },
  },
  wwPatrek341: {
    character: 'patrek-of-kings-mountain',
    type: { en: 'Knight he kills', it: 'Cavaliere che uccide' },
    summary: {
      en: 'The queen’s knight, killed at Hardin’s Tower. Bleeding, the giant smashes Ser Patrek’s body against the tower.',
      it: 'Il cavaliere della regina, ucciso alla Torre di Hardin. Sanguinante, il gigante sbatte il corpo di ser Patrek contro la torre.',
    },
  },
  wwJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who tries to calm him after Ser Patrek’s death. Brothers of the Watch stab Jon as he does.',
      it: 'Il Lord Comandante, che cerca di calmarlo dopo la morte di ser Patrek. Mentre lo fa, alcuni confratelli dei Guardiani pugnalano Jon.',
    },
  },
  wwVal341: {
    character: 'val',
    type: { en: 'Woman he guards', it: 'Donna che protegge' },
    summary: {
      en: 'Dalla’s sister, whom he guards in Hardin’s Tower.',
      it: 'La sorella di Dalla, che lui protegge nella Torre di Hardin.',
    },
  },
  // Leathers: Jon VIII (311), his gate (A Wiki of Ice and Fire, Chapter 39
  // and Leathers).
  leJon311: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, before whom he swore his vows, and who makes him master-at-arms of Castle Black.',
      it: 'Il Lord Comandante, davanti al quale ha pronunciato i voti, e che lo nomina maestro d’armi di Castello Nero.',
    },
  },
  leBowen311: {
    character: 'bowen-marsh',
    type: { en: 'Lord Steward', it: 'Capo degli attendenti' },
    summary: {
      en: 'The head of the stewards, who objects to a wildling as master-at-arms.',
      it: 'Il capo degli attendenti, che protesta contro un bruto come maestro d’armi.',
    },
  },
  leWunWun311: {
    character: 'wun-weg-wun-dar-wun',
    type: { en: 'Giant', it: 'Gigante' },
    summary: {
      en: 'The giant he talked round in the weirwood grove, and whom he speaks with in the Old Tongue for Jon.',
      it: 'Il gigante che ha convinto nel boschetto di alberi-diga, e con cui parla nell’Antica Lingua per conto di Jon.',
    },
  },
  // Alys Karstark: Jon X (321), her gate (A Wiki of Ice and Fire, Chapters
  // 44 and 49 and Sigorn).
  akSigorn321: {
    character: 'sigorn',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The Magnar of Thenn, whom she marries at Castle Black. They leap a burning ditch together.',
      it: 'Il Magnar dei Thenn, che sposa a Castello Nero. I due saltano insieme un fossato in fiamme.',
    },
  },
  akJon321: {
    character: 'jon-snow',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The Lord Commander, to whom she fled from a forced marriage. She warns Jon that the Karstarks mean to betray Stannis, and Jon weds her to Sigorn.',
      it: 'Il Lord Comandante, presso cui si è rifugiata per sottrarsi a nozze forzate. Lo avverte che i Karstark vogliono tradire Stannis, e Jon le dà in sposo Sigorn.',
    },
  },
  akArnolf321: {
    character: 'arnolf-karstark',
    type: { en: 'Great-uncle', it: 'Prozio' },
    summary: {
      en: 'Her great-uncle, who meant to wed her to his son Cregan to take Karhold. Arnolf is secretly in league with the Boltons.',
      it: 'Il suo prozio, che voleva darla in sposa al figlio Cregan per prendersi Karhold. Arnolf è segretamente alleato dei Bolton.',
    },
  },
  akMelisandre321: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who performs her wedding to Sigorn.',
      it: 'La sacerdotessa rossa, che celebra le sue nozze con Sigorn.',
    },
  },
  // Sigorn: Jon X (321), his gate (A Wiki of Ice and Fire, Chapter 49 and
  // Sigorn).
  sgAlys321: {
    character: 'alys-karstark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Rickard Karstark’s daughter, whom he weds at Castle Black. She believes Karhold will open its gates to the couple and to Sigorn’s two hundred Thenns.',
      it: 'La figlia di Rickard Karstark, che lui sposa a Castello Nero. Lei crede che Karhold aprirà le porte agli sposi e ai duecento Thenn di Sigorn.',
    },
  },
  sgJon321: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who arranges his marriage to Alys Karstark.',
      it: 'Il Lord Comandante, che combina il suo matrimonio con Alys Karstark.',
    },
  },
  sgStyr321: {
    character: 'styr',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, the Magnar killed in the attack on Castle Black.',
      it: 'Suo padre, il Magnar ucciso nell’attacco a Castello Nero.',
    },
  },
  sgMelisandre321: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who performs his wedding to Alys.',
      it: 'La sacerdotessa rossa, che celebra le sue nozze con Alys.',
    },
  },
  // Patrek of King's Mountain: Jon X (321), his gate (A Wiki of Ice and
  // Fire, Chapters 44 and 49 and Patrek of King's Mountain). He dies in
  // Jon XIII (341) and keeps these cards.
  paSelyse321: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves, whom he escorts to Castle Black.',
      it: 'La regina che serve, e che scorta fino a Castello Nero.',
    },
  },
  paAlys321: {
    character: 'alys-karstark',
    type: { en: 'Bride he wanted', it: 'Sposa che voleva' },
    summary: {
      en: 'The Karstark girl wed to Sigorn. Ser Patrek thinks he would have made her a better husband.',
      it: 'La ragazza dei Karstark data in sposa a Sigorn. Ser Patrek pensa che sarebbe stato per lei un marito migliore.',
    },
  },
  paWunWun321: {
    character: 'wun-weg-wun-dar-wun',
    type: { en: 'Giant', it: 'Gigante' },
    summary: {
      en: 'The giant he drew his sword on when the queen reached Castle Black. Jon warned him that guest right protects the giant.',
      it: 'Il gigante contro cui ha sguainato la spada all’arrivo della regina a Castello Nero. Jon lo ha avvertito che il gigante è protetto dal diritto dell’ospite.',
    },
  },
  // Gerrick Kingsblood: Jon XIII (341), his gate (A Wiki of Ice and Fire,
  // Chapter 69 and Gerrick Kingsblood).
  geSelyse341: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, who hails him King of the Wildlings and dresses him in Stannis’s clothes. She betroths Gerrick’s three daughters to her knights.',
      it: 'La regina, che lo proclama Re dei bruti e lo veste con gli abiti di Stannis. Promette in sposa le tre figlie di Gerrick ai propri cavalieri.',
    },
  },
  geAxell341: {
    character: 'axell-florent',
    type: { en: 'Daughter’s betrothed', it: 'Promesso sposo della figlia' },
    summary: {
      en: 'The queen’s uncle, betrothed to one of Gerrick’s daughters.',
      it: 'Lo zio della regina, promesso sposo di una delle figlie di Gerrick.',
    },
  },
  geTormund341: {
    character: 'tormund',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'The wildling chief, who says Gerrick comes from Raymun Redbeard’s younger brother, not from Raymun.',
      it: 'Il capo dei bruti, che dice che Gerrick discende dal fratello minore di Raymun Barbarossa, non da Raymun.',
    },
  },
  geJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who agreed to present Gerrick’s three daughters to the queen.',
      it: 'Il Lord Comandante, che ha accettato di presentare alla regina le tre figlie di Gerrick.',
    },
  },
  paVal325: {
    character: 'val',
    type: { en: 'Woman he admires', it: 'Donna che ammira' },
    summary: {
      en: 'Dalla’s sister, back at Castle Black, whom he is smitten with.',
      it: 'La sorella di Dalla, tornata a Castello Nero, di cui si è invaghito.',
    },
  },
  jbJon300: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who sends him beyond the Wall at the head of one of three rangings.',
      it: 'Il Lord Comandante, che lo manda oltre la Barriera a capo di una delle tre perlustrazioni.',
    },
  },
  jbSam300: {
    character: 'samwell-tarly',
    type: { en: 'Brother he escorted', it: 'Confratello scortato' },
    summary: {
      en: 'The brother he and his rangers escorted from Castle Black toward Eastwatch, with Maester Aemon.',
      it: 'Il confratello che lui e i suoi ranger hanno scortato da Castello Nero verso Forte Orientale, con maestro Aemon.',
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

// Season 7 at Winterfell (#2615), the show alone: every snapshot is
// `source: 'episode'`, its chapter, 344, only ordering it (Game of Thrones
// Wiki, the synopses of episodes 61, 62, 64, 65 and 67, and the Wolkan page).
const north7 = {
  // Lyanna Mormont: Jon's councils in "Dragonstone" (61) and "Stormborn"
  // (62).
  lyJon61: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Her king, who orders every man and woman of the North trained to fight the dead. When Lord Glover balks, Lyanna answers that every girl on Bear Island will train beside the boys.',
      it: 'Il suo re, che ordina che ogni uomo e ogni donna del Nord impari a combattere contro i morti. Quando lord Glover esita, Lyanna risponde che ogni ragazza dell’Isola dell’Orso si addestrerà accanto ai ragazzi.',
    },
  },
  lyRobett61: {
    character: 'robett-glover',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Glover, who balks at arming his granddaughter until Lyanna speaks up for the girls of Bear Island.',
      it: 'Lord Glover, che esita ad armare la nipote finché Lyanna non prende la parola per le ragazze dell’Isola dell’Orso.',
    },
  },
  lyJon62: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Her king, who means to sail to Dragonstone and meet Daenerys. Lyanna urges him to stay in the North, but he goes.',
      it: 'Il suo re, che vuole salpare per Roccia del Drago e incontrare Daenerys. Lyanna lo esorta a restare nel Nord, ma lui parte.',
    },
  },
  lyJon68: {
    character: 'jon-snow',
    type: { en: 'King she hailed', it: 'Re che lei ha acclamato' },
    summary: {
      en: 'Jon, whom she hailed as king. He means to sail to Dragonstone and meet Daenerys. Lyanna urges him to stay in the North, but he goes.',
      it: 'Jon, che lei ha acclamato re. Jon vuole salpare per Roccia del Drago e incontrare Daenerys. Lyanna lo esorta a restare nel Nord, ma lui parte.',
    },
  },
  // Wolkan: Cersei's letter in "Dragonstone" (61), Bran's chair in "The
  // Spoils of War" (64), Petyr's letter and Bran's ravens in "Eastwatch"
  // (65), and Petyr's trial in "The Dragon and the Wolf" (67).
  woJon61: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'The King in the North. Wolkan brings him a letter from Cersei, who demands that the North bend the knee to her.',
      it: 'Il Re del Nord. Wolkan gli porta una lettera di Cersei, che pretende che il Nord si sottometta a lei.',
    },
  },
  woJon68: {
    character: 'jon-snow',
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    summary: {
      en: 'Jon Snow. Wolkan brings him a letter from Cersei, who demands that the North bend the knee to her.',
      it: 'Jon Snow. Wolkan gli porta una lettera di Cersei, che pretende che il Nord si sottometta a lei.',
    },
  },
  woSansa61: {
    character: 'sansa-stark',
    type: { en: 'Lady of Winterfell', it: 'Lady di Grande Inverno' },
    summary: {
      en: 'Jon’s half-sister, who is with him when Wolkan brings Cersei’s letter, and warns Jon not to underestimate Cersei.',
      it: 'La sorellastra di Jon, che è con lui quando Wolkan porta la lettera di Cersei, e avverte Jon di non sottovalutare Cersei.',
    },
  },
  woSansa73: {
    character: 'sansa-stark',
    type: { en: 'Queen in the North', it: 'Regina del Nord' },
    summary: {
      en: 'Jon’s half-sister, who is with him when Wolkan brings Cersei’s letter, and warns Jon not to underestimate Cersei.',
      it: 'La sorellastra di Jon, che è con lui quando Wolkan porta la lettera di Cersei, e avverte Jon di non sottovalutare Cersei.',
    },
  },
  woBran64: {
    character: 'bran-stark',
    type: { en: 'Sansa’s brother', it: 'Fratello di Sansa' },
    summary: {
      en: 'Sansa’s younger brother, home at Winterfell. Wolkan builds him a wheeled chair.',
      it: 'Il fratello più piccolo di Sansa, tornato a Grande Inverno. Wolkan gli costruisce una sedia a rotelle.',
    },
  },
  woBran65: {
    character: 'bran-stark',
    type: { en: 'Sansa’s brother', it: 'Fratello di Sansa' },
    summary: {
      en: 'Sansa’s younger brother. After a vision of the army of the dead marching south, Bran tells Wolkan to send ravens at once.',
      it: 'Il fratello più piccolo di Sansa. Dopo una visione dell’esercito dei morti in marcia verso sud, Bran dice a Wolkan di mandare subito i corvi.',
    },
  },
  woPetyr65: {
    character: 'petyr-baelish',
    type: { en: 'Lord Protector', it: 'Lord Protettore' },
    summary: {
      en: 'Littlefinger, who asks Wolkan whether what he holds is the only copy. Wolkan assures him that it is.',
      it: 'Ditocorto, che chiede a Wolkan se ciò che ha in mano sia l’unica copia. Wolkan gli assicura di sì.',
    },
  },
  woPetyr67: {
    character: 'petyr-baelish',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'Littlefinger, on trial in Winterfell’s great hall. Wolkan is there when Sansa sentences him to death and Arya cuts his throat.',
      it: 'Ditocorto, sotto processo nella sala grande di Grande Inverno. Wolkan è presente quando Sansa lo condanna a morte e Arya gli taglia la gola.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 8, Winterfell before the battle (#2642): the season-8 snapshots of
 * the group's returning characters, from "Winterfell" (68) and "A Knight of
 * the Seven Kingdoms" (69). The show only; chapter 344, the books' last, only
 * orders each entry. Every fact is from the Game of Thrones Wiki's synopses of
 * the two episodes; the inventory is
 * docs/content-provenance/game-of-thrones-season-8-winterfell.md. Each card is
 * worded to stay true through "The Iron Throne" (73).
 */
const winterfell8 = {
  lyJorah69: {
    character: 'jorah-mormont',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Jorah Mormont, her cousin. Before the battle he urged Lyanna to stay in the crypts, as the future of their house. She refused: she would fight with the rest.',
      it: 'Jorah Mormont, suo cugino. Prima della battaglia Jorah ha esortato Lyanna a restare nelle cripte, perché era il futuro della loro casata. Lei ha rifiutato: avrebbe combattuto con gli altri.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 8, the Long Night (#2646): the snapshots of the returning characters
 * of the Long Night group, at "The Long Night" (70), the battle of Winterfell.
 * The show only; chapter 344, the books' last, only orders each entry. Every
 * fact is from the Game of Thrones Wiki's page for the episode (its synopsis
 * and Quotes). Each card is worded to stay true through "The Iron Throne"
 * (73), and the later season-8 snapshots of #2634 carry it.
 */
const longNight8 = {
  lyNightKing70: {
    character: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'He led the White Walkers. When the dead attacked Winterfell, one of his dead giants broke through the gate and crushed Lyanna in its hand; she stabbed it in the eye with dragonglass and killed it, then died of her wounds. The Night King raised her with the fallen.',
      it: 'Guidava gli Estranei. Quando i morti hanno attaccato Grande Inverno, uno dei giganti morti del Re della Notte ha sfondato la porta e ha stritolato Lyanna nel pugno; Lyanna ha piantato il vetro di drago nell’occhio del gigante, uccidendolo, ed è morta delle ferite. Il Re della Notte l’ha rianimata insieme agli altri caduti.',
    },
  },
  nkArya70: {
    character: 'arya-stark',
    type: { en: 'Girl who killed him', it: 'Ragazza che lo ha ucciso' },
    summary: {
      en: 'Arya Stark. In the godswood of Winterfell, as he drew his sword on Bran, Arya leapt on the Night King from behind. He caught her by the throat, but she dropped the dagger into her free hand and drove it into his chest. He shattered, and the White Walkers and the dead fell with him.',
      it: 'Arya Stark. Nel parco degli dei di Grande Inverno, mentre sguainava la spada davanti a Bran, il Re della Notte è stato assalito alle spalle da Arya. L’ha afferrata per la gola, ma Arya ha fatto cadere il pugnale nell’altra mano e lo ha piantato nel petto del Re della Notte, che è andato in frantumi; con lui sono caduti gli Estranei e i morti.',
    },
  },
  nkBran70: {
    character: 'bran-stark',
    type: { en: 'Marked boy', it: 'Ragazzo marchiato' },
    summary: {
      en: 'Bran, who walked among the army of the dead in a vision. The Night King grabbed his arm, and the mark let the dead into the cave that hid him. At Winterfell Bran waited for him in the godswood. The Night King reached Bran and drew his sword, but was killed before he could strike.',
      it: 'Bran, che in una visione ha camminato tra l’esercito dei morti. Il Re della Notte gli ha afferrato il braccio, e il segno ha aperto ai morti la grotta che lo nascondeva. A Grande Inverno Bran lo ha atteso nel parco degli dei. Il Re della Notte ha raggiunto Bran e ha sguainato la spada, ma è stato ucciso prima di poter colpire.',
    },
  },
  nkTheon70: {
    character: 'theon-greyjoy',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Theon Greyjoy, the last of Bran’s guards in the godswood of Winterfell. Theon charged the Night King with a spear; the Night King snapped it and killed Theon with one of its halves.',
      it: 'Theon Greyjoy, l’ultimo rimasto a difendere Bran nel parco degli dei di Grande Inverno. Theon si è lanciato con una lancia contro il Re della Notte, che l’ha spezzata e ha ucciso Theon con uno dei due pezzi.',
    },
  },
  nkViserion70: {
    character: 'viserion',
    type: { en: 'Dragon he raised', it: 'Drago che ha rianimato' },
    summary: {
      en: 'One of Daenerys’s dragons, whom the Night King killed beyond the Wall and raised from the dead. He rode Viserion against Winterfell, until Drogon struck them and threw him off. Viserion fell for good when the Night King died.',
      it: 'Uno dei draghi di Daenerys: il Re della Notte lo ha ucciso oltre la Barriera e lo ha riportato in vita. Lo ha cavalcato contro Grande Inverno, finché Drogon non li ha travolti e ha disarcionato il Re della Notte. Viserion è caduto per sempre quando è morto il Re della Notte.',
    },
  },
  nkDaenerys70: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Daenerys, whose dragon he took. Riding Viserion over Winterfell, the Night King chased her and Drogon; later she had Drogon burn him, and he came out of the fire unharmed.',
      it: 'Daenerys, a cui ha preso un drago. In groppa a Viserion, il Re della Notte ha inseguito Daenerys e Drogon sopra Grande Inverno; più tardi Daenerys ha ordinato a Drogon di bruciare il Re della Notte, che è uscito illeso dal fuoco.',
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
    // Season 8 (#2692), "The Bells" (72): Gregor dies.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.unCersei60,
        kingsLanding.unGregor72,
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
    // Older stale cards (#2720), the Epilogue (344): Varys kills Kevan. Episode
    // 60 only orders the entry; the page copies the one before, one card
    // swapped.
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding.unCersei337,
        kingsLanding.unHighSparrow326,
        kingsLanding.unKevan344,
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
  // Tyrion's road and the Golden Company (#1969), books only. A book entry
  // is ordered by the episode at the same point of the stage, 51 + 10 ×
  // (chapter − 272) ÷ 73, rounded down, as the group's filing orders its
  // steps (#1957), and 55 for Tyrion VII and VIII, which "The Door" lists.
  'griff': [
    {
      episode: 52,
      chapter: 280,
      source: 'chapter',
      value: [
        road.grTyrion280,
        road.grHaldon280,
        road.grDuck280,
        road.grIllyrio280,
        road.grDaenerys280,
      ],
    },
    {
      episode: 53,
      chapter: 290,
      source: 'chapter',
      value: [
        road.grTyrion290,
        road.grHaldon280,
        road.grDuck280,
        road.grIllyrio280,
        road.grDaenerys280,
      ],
    },
    {
      episode: 54,
      chapter: 294,
      source: 'chapter',
      value: [
        road.grTyrion294,
        road.grLemore294,
        road.grHaldon280,
        road.grDuck280,
        road.grDaenerys280,
      ],
    },
    {
      episode: 54,
      chapter: 296,
      source: 'chapter',
      value: [
        road.grYoungGriff296,
        road.grLemore296,
        road.grDaenerys296,
        road.grHaldon280,
        road.grDuck280,
      ],
    },
    {
      episode: 59,
      chapter: 333,
      source: 'chapter',
      value: [
        road.grYoungGriff333,
        road.grDuck333,
        road.grHaldon333,
        road.grHarry333,
        road.grDaenerys333,
      ],
    },
  ],
  'haldon': [
    {
      episode: 52,
      chapter: 280,
      source: 'chapter',
      value: [
        road.haTyrion280,
        road.haDuck280,
        road.haGriff280,
        road.haIllyrio280,
      ],
    },
    {
      episode: 54,
      chapter: 294,
      source: 'chapter',
      value: [
        road.haTyrion294,
        road.haLemore294,
        road.haGriff294,
        road.haDuck280,
      ],
    },
    {
      episode: 54,
      chapter: 296,
      source: 'chapter',
      value: [
        road.haYoungGriff296,
        road.haGriff296,
        road.haLemore294,
        road.haTyrion294,
        road.haDuck280,
      ],
    },
    {
      episode: 59,
      chapter: 333,
      source: 'chapter',
      value: [road.haGriff333, road.haYoungGriff333, road.haDuck333],
    },
  ],
  'duck': [
    {
      episode: 52,
      chapter: 280,
      source: 'chapter',
      value: [road.duGriff280, road.duTyrion280, road.duHaldon280],
    },
    {
      episode: 54,
      chapter: 296,
      source: 'chapter',
      value: [
        road.duYoungGriff296,
        road.duGriff296,
        road.duHaldon280,
        road.duTyrion280,
      ],
    },
    {
      episode: 59,
      chapter: 333,
      source: 'chapter',
      value: [road.duYoungGriff333, road.duGriff333, road.duHaldon280],
    },
  ],
  'lemore': [
    {
      episode: 54,
      chapter: 294,
      source: 'chapter',
      value: [road.leTyrion294, road.leGriff294, road.leHaldon294],
    },
    {
      episode: 54,
      chapter: 296,
      source: 'chapter',
      value: [
        road.leYoungGriff296,
        road.leGriff296,
        road.leTyrion294,
        road.leHaldon294,
      ],
    },
  ],
  'young-griff': [
    {
      episode: 54,
      chapter: 296,
      source: 'chapter',
      value: [
        road.ygGriff296,
        road.ygTyrion296,
        road.ygHaldon296,
        road.ygLemore296,
        road.ygDaenerys296,
      ],
    },
    {
      episode: 59,
      chapter: 333,
      source: 'chapter',
      value: [
        road.ygDuck333,
        road.ygGriff333,
        road.ygHarry333,
        road.ygHaldon296,
      ],
    },
  ],
  'widow-of-the-waterfront': [
    {
      episode: 55,
      chapter: 299,
      source: 'chapter',
      value: [road.wiJorah299, road.wiTyrion299, road.wiDaenerys299],
    },
  ],
  // Moqorro keeps his cards while he is lost at sea (312 to 327).
  'moqorro': [
    {
      episode: 55,
      chapter: 305,
      source: 'chapter',
      value: [road.moTyrion305, road.moJorah305, road.moDaenerys305],
    },
    {
      episode: 56,
      chapter: 312,
      source: 'chapter',
      value: [road.moTyrion312, road.moJorah312, road.moDaenerys305],
    },
    {
      episode: 57,
      chapter: 328,
      source: 'chapter',
      value: [
        road.moVictarion328,
        road.moDaenerys305,
        road.moTyrion312,
        road.moJorah312,
      ],
    },
    {
      episode: 59,
      chapter: 335,
      source: 'chapter',
      value: [
        road.moVictarion335,
        road.moDaenerys305,
        road.moTyrion312,
        road.moJorah312,
      ],
    },
  ],
  // Yezzan dies at 332 and keeps the cards of 329.
  'yezzan-zo-qaggaz': [
    {
      episode: 57,
      chapter: 319,
      source: 'chapter',
      value: [road.yeTyrion319, road.yeJorah319],
    },
    {
      episode: 58,
      chapter: 329,
      source: 'chapter',
      value: [road.yeTyrion329, road.yeJorah329, road.yeBenPlumm329],
    },
  ],
  'ben-plumm': [
    {
      episode: 58,
      chapter: 329,
      source: 'chapter',
      value: [road.bpTyrion329, road.bpJorah329, road.bpDaenerys329],
    },
    {
      episode: 60,
      chapter: 338,
      source: 'chapter',
      value: [road.bpTyrion338, road.bpJorah338, road.bpDaenerys329],
    },
  ],
  'harry-strickland': [
    {
      episode: 59,
      chapter: 333,
      source: 'chapter',
      value: [road.hsGriff333, road.hsYoungGriff333],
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
  'wolkan': [
    // Show only: "The Red Woman" (51), his gate, "Home" (52) and "Battle of
    // the Bastards" (59), at his record's chapter, 344 (Game of Thrones Wiki,
    // Wolkan and the episode pages). He has no scene after "Home" in the
    // season; the 59 entry only marks the end of the lord he served.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [north.woRamsay51, north.woMyranda51],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        north.woRoose52,
        north.woRamsay52,
        north.woWalda52,
        north.woMyranda51,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        north.woRamsay59,
        north.woRoose52,
        north.woWalda52,
        north.woMyranda51,
      ],
    },
    // Season 7, the show (#2615): Cersei's letter at 61, Bran's chair at 64,
    // Petyr's letter and Bran's ravens at 65, Petyr's trial at 67.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        north7.woJon61,
        north7.woSansa61,
        north.woRamsay59,
        north.woRoose52,
        north.woWalda52,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        north7.woBran64,
        north7.woJon61,
        north7.woSansa61,
        north.woRamsay59,
        north.woRoose52,
      ],
    },
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [
        north7.woPetyr65,
        north7.woBran65,
        north7.woJon61,
        north7.woSansa61,
        north.woRamsay59,
      ],
    },
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        north7.woPetyr67,
        north7.woBran65,
        north7.woJon61,
        north7.woSansa61,
        north.woRamsay59,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        north7.woPetyr67,
        north7.woBran65,
        north7.woJon68,
        north7.woSansa61,
        north.woRamsay59,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Sansa is crowned Queen in the
    // North.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        north7.woPetyr67,
        north7.woBran65,
        north7.woJon68,
        north7.woSansa73,
        north.woRamsay59,
      ],
    },
  ],
  'harald-karstark': [
    // Show only: "Oathbreaker" (53), his gate, and "Battle of the Bastards"
    // (59), at his record's chapter, 344 (Game of Thrones Wiki, Harald
    // Karstark and the episode pages). His scene in "Home" (52) comes before
    // his gate; the 53 cards say what a viewer knows there.
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        north.haRamsay53,
        north.haSmalljon53,
        north.haRickard53,
        north.haJon53,
        north.haRoose53,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        north.haRamsay59,
        north.haJon59,
        north.haSmalljon59,
        north.haRickard53,
      ],
    },
  ],
  'lyanna-mormont': [
    // Show only: "The Broken Man" (57), her gate, and "The Winds of Winter"
    // (60), at her record's chapter, 344 (Game of Thrones Wiki, Lyanna Mormont
    // and the episode pages).
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        north.lyJon57,
        north.lySansa57,
        north.lyDavos57,
        north.lyMaege57,
        north.lyJeor57,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        north.lyJon60,
        north.lyWyman60,
        north.lyRobett60,
        north.lyDavos57,
        north.lyMaege57,
      ],
    },
    // Season 7, the show (#2615): Jon's councils at 61 and 62.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        north7.lyJon61,
        north7.lyRobett61,
        north.lyWyman60,
        north.lyDavos57,
        north.lyMaege57,
      ],
    },
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        north7.lyJon62,
        north7.lyRobett61,
        north.lyWyman60,
        north.lyDavos57,
        north.lyMaege57,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        north7.lyJon68,
        north7.lyRobett61,
        north.lyWyman60,
        north.lyDavos57,
        north.lyMaege57,
      ],
    },
    // Season 8 (#2642), "A Knight of the Seven Kingdoms" (69): Lyanna refuses
    // Jorah’s counsel to stay in the crypts.
    {
      episode: 69,
      chapter: 344,
      source: 'episode',
      value: [
        winterfell8.lyJorah69,
        north7.lyJon68,
        north7.lyRobett61,
        north.lyWyman60,
        north.lyMaege57,
      ],
    },
    // Season 8, the Long Night (#2646), "The Long Night" (70): Lyanna dies
    // killing a giant; her death snapshot keeps her cards true through 73.
    // Built on the Winterfell group's (#2642) page at 69.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        longNight8.lyNightKing70,
        winterfell8.lyJorah69,
        north7.lyJon68,
        north7.lyRobett61,
        north.lyMaege57,
      ],
    },
  ],
  'barbrey-dustin': [
    // Books only: Reek III (304), her gate, The Prince of Winterfell (309),
    // The Turncloak (313) and A Ghost in Winterfell (318), each ordered by the
    // season-6 episode that lists it or by the stage's pace, floored at her
    // episode gate (55) (A Wiki of Ice and Fire, Chapters 32, 37, 41 and 46).
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [north.bdRoose304, north.bdRamsay304, north.bdTheon304],
    },
    {
      episode: 60,
      chapter: 309,
      source: 'chapter',
      value: [
        north.bdTheon309,
        north.bdWyman309,
        north.bdJeyne309,
        north.bdRoose304,
        north.bdRamsay304,
      ],
    },
    {
      episode: 56,
      chapter: 313,
      source: 'chapter',
      value: [
        north.bdTheon313,
        north.bdEddard313,
        north.bdJeyne313,
        north.bdRoose304,
        north.bdRamsay304,
      ],
    },
    {
      episode: 55,
      chapter: 318,
      source: 'chapter',
      value: [
        north.bdTheon318,
        north.bdWyman318,
        north.bdEddard313,
        north.bdRoose304,
        north.bdRamsay304,
      ],
    },
  ],
  'arnolf-karstark': [
    // Books only: Reek I (284), his gate, Reek III (304) and The Sacrifice
    // (334), ordered as his role steps are (A Wiki of Ice and Fire, Chapters
    // 12, 32 and 62).
    {
      episode: 53,
      chapter: 284,
      source: 'chapter',
      value: [north.akRamsay284, north.akTheon284],
    },
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [north.akStannis304, north.akRoose304, north.akTheon284],
    },
    {
      episode: 54,
      chapter: 334,
      source: 'chapter',
      value: [north.akStannis334, north.akRoose304, north.akTheon334],
    },
  ],
  'wylla-manderly': [
    // Books only: Davos IV (301), her gate, at her episode gate (60). The
    // entry also tells her part in Davos III (291), which comes before her
    // gate (A Wiki of Ice and Fire, Chapters 19 and 29 and Wylla Manderly).
    {
      episode: 60,
      chapter: 301,
      source: 'chapter',
      value: [north.wyWyman301, north.wyDavos301],
    },
  ],
  // Braavos (#1967). Show only: "Blood of My Blood" (56) and "No One"
  // (58), where she is killed; she keeps the cards she dies with.
  'lady-crane': [
    { episode: 56, chapter: 344, source: 'episode', value: [braavos.lcArya56] },
    { episode: 58, chapter: 344, source: 'episode', value: [braavos.lcArya58] },
  ],
  // The Wall (#1964), books only: Jon VIII (311), his gate, Jon IX (316)
  // and Jon XIII (341).
  'wun-weg-wun-dar-wun': [
    {
      episode: 56,
      chapter: 311,
      source: 'chapter',
      value: [wall.wwJon311, wall.wwLeathers311],
    },
    {
      episode: 57,
      chapter: 316,
      source: 'chapter',
      value: [
        wall.wwSelyse316,
        wall.wwShireen316,
        wall.wwJon316,
        wall.wwLeathers311,
      ],
    },
    {
      episode: 57,
      chapter: 341,
      source: 'chapter',
      value: [
        wall.wwPatrek341,
        wall.wwJon341,
        wall.wwVal341,
        wall.wwShireen316,
        wall.wwLeathers311,
      ],
    },
  ],
  // Books only: Jon VIII (311), his gate.
  'leathers': [
    {
      episode: 56,
      chapter: 311,
      source: 'chapter',
      value: [wall.leJon311, wall.leBowen311, wall.leWunWun311],
    },
  ],
  // Books only: Jon VI (300), his gate.
  'jack-bulwer': [
    {
      episode: 54,
      chapter: 300,
      source: 'chapter',
      value: [wall.jbJon300, wall.jbSam300],
    },
  ],
  // Books only: Jon X (321), her gate.
  'alys-karstark': [
    {
      episode: 57,
      chapter: 321,
      source: 'chapter',
      value: [
        wall.akSigorn321,
        wall.akJon321,
        wall.akArnolf321,
        wall.akMelisandre321,
      ],
    },
  ],
  // Books only: Jon X (321), his gate.
  'sigorn': [
    {
      episode: 57,
      chapter: 321,
      source: 'chapter',
      value: [
        wall.sgAlys321,
        wall.sgJon321,
        wall.sgStyr321,
        wall.sgMelisandre321,
      ],
    },
  ],
  // Books only: Jon X (321), his gate. He dies in Jon XIII (341) and
  // keeps the cards he died with.
  'patrek-of-kings-mountain': [
    {
      episode: 57,
      chapter: 321,
      source: 'chapter',
      value: [wall.paSelyse321, wall.paAlys321, wall.paWunWun321],
    },
    // Jon XI (325): Val is back at Castle Black.
    {
      episode: 58,
      chapter: 325,
      source: 'chapter',
      value: [
        wall.paSelyse321,
        wall.paAlys321,
        wall.paWunWun321,
        wall.paVal325,
      ],
    },
  ],
  // Books only: Jon XIII (341), his gate.
  'gerrick-kingsblood': [
    {
      episode: 57,
      chapter: 341,
      source: 'chapter',
      value: [
        wall.geSelyse341,
        wall.geAxell341,
        wall.geTormund341,
        wall.geJon341,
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
    // Season 8, the Long Night (#2646), "The Long Night" (70): Arya kills the
    // Night King in the godswood.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        longNight8.nkArya70,
        longNight8.nkBran70,
        longNight8.nkTheon70,
        longNight8.nkViserion70,
        longNight8.nkDaenerys70,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
