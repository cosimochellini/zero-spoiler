import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 7 files (#2552), one cast group
 * per child of #2554: Winterfell and the North (#2563), and the war in the
 * south (#2572). The stage is the show's alone, so every snapshot is
 * `source: 'episode'`, and its chapter, 344, the books' last site chapter,
 * only orders it (#852). A card
 * opens no earlier than its owner, its person and the fact it states.
 *
 * A returning character's stage-7 snapshots stay in the relationships file
 * of the module that first filed it (`season-1.relationships.ts` to
 * `season-6.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const north = {
  // Ned Umber, "Dragonstone" (61), his gate: Sansa asks Jon to take Last
  // Hearth and Karhold from the Umbers and the Karstarks for siding with
  // the Boltons; Jon refuses, calls Ned forward, and Ned kneels and swears
  // fealty to House Stark (Game of Thrones Wiki, Ned Umber and the
  // episode's "At Winterfell"). His one other season-7 sight, "Stormborn"
  // (62), is in the background with no line, so it adds no card. Alys
  // Karstark, who swears beside him, is the books' record alone; that he is
  // the Smalljon's son comes only from HBO's viewer's guide.
  nuJon61: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'The new king, at Winterfell. Jon will not take Last Hearth from the Umbers for siding with the Boltons. He calls Ned before him, and the boy kneels and swears fealty to House Stark, now and always.',
      it: 'Il nuovo re, a Grande Inverno. Jon non vuole togliere l’Ultimo Focolare agli Umber per essersi schierati con i Bolton. Chiama Ned davanti a sé, e il ragazzo si inginocchia e giura fedeltà a Casa Stark, ora e per sempre.',
    },
  },
  // Older stale cards (#2716): Jon has bent the knee by "Winterfell" (68).
  nuJon68: {
    character: 'jon-snow',
    type: { en: 'King he knelt to', it: 'Re davanti a cui si è inginocchiato' },
    summary: {
      en: 'Jon, then King in the North, at Winterfell. Jon would not take Last Hearth from the Umbers for siding with the Boltons. He called Ned before him, and the boy knelt and swore fealty to House Stark, now and always.',
      it: 'Jon, allora Re del Nord, a Grande Inverno. Jon non ha voluto togliere l’Ultimo Focolare agli Umber per essersi schierati con i Bolton. Ha chiamato Ned davanti a sé, e il ragazzo si è inginocchiato e ha giurato fedeltà a Casa Stark, ora e per sempre.',
    },
  },
  nuSansa61: {
    character: 'sansa-stark',
    type: { en: 'Lady of House Stark', it: 'Lady di Casa Stark' },
    summary: {
      en: 'Eddard Stark’s daughter, at Jon’s council in Winterfell. Sansa asks Jon to give Last Hearth to a house that stayed loyal, as punishment for the Umbers siding with the Boltons. Jon refuses, and Ned keeps his castle.',
      it: 'La figlia di Eddard Stark, al consiglio di Jon a Grande Inverno. Sansa chiede a Jon di dare l’Ultimo Focolare a una casata rimasta fedele, per punire gli Umber che si erano schierati con i Bolton. Jon rifiuta, e Ned conserva il suo castello.',
    },
  },
  nuSansa68: {
    character: 'sansa-stark',
    type: { en: 'Lord Eddard’s daughter', it: 'Figlia di lord Eddard' },
    summary: {
      en: 'Eddard Stark’s daughter, at Jon’s council in Winterfell. Sansa asks Jon to give Last Hearth to a house that stayed loyal, as punishment for the Umbers siding with the Boltons. Jon refuses, and Ned keeps his castle.',
      it: 'La figlia di Eddard Stark, al consiglio di Jon a Grande Inverno. Sansa chiede a Jon di dare l’Ultimo Focolare a una casata rimasta fedele, per punire gli Umber che si erano schierati con i Bolton. Jon rifiuta, e Ned conserva il suo castello.',
    },
  },
  // Lyanna Stark and Rhaegar Targaryen, "The Dragon and the Wolf" (67),
  // their gate: at Winterfell Bran tells Sam that Jon is the son of Rhaegar
  // and Lyanna, born at a tower in Dorne; Sam recalls the High Septon's
  // annulment of Rhaegar's marriage; Bran sees the secret wedding before a
  // heart tree, hears Lyanna's dying words, and says that Rhaegar did not
  // kidnap her and that she loved him (Game of Thrones Wiki, the episode's
  // "At Winterfell", Lyanna Stark and Rhaegar Targaryen). Her earlier
  // visions are "Home" (52, a girl at Winterfell) and "The Winds of Winter"
  // (60, Eddard finds her dying and she begs him to keep her son safe from
  // Robert); Robert's grief and his killing of Rhaegar are told from
  // "Winter Is Coming" (1). The name Jon is given at birth is left out: the
  // books' Aegon Targaryen is Young Griff's claim.
  lyRhaegar67: {
    character: 'rhaegar-targaryen',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Prince Rhaegar Targaryen. The High Septon annulled his first marriage and married him to Lyanna in secret, before a heart tree. Bran sees the wedding and says that Rhaegar did not kidnap her: the two loved each other.',
      it: 'Il principe Rhaegar Targaryen. L’Alto Septon annullò il suo primo matrimonio e lo sposò in segreto a Lyanna, davanti a un albero del cuore. Bran vede le nozze e dice che Rhaegar non l’ha rapita: i due si amavano.',
    },
  },
  lyJon67: {
    character: 'jon-snow',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Her son by Rhaegar, born in a tower in Dorne and raised at Winterfell as Eddard’s bastard. Bran tells Samwell Tarly whose son Jon is. Sam knows that Rhaegar’s first marriage was annulled, so Jon is no bastard.',
      it: 'Il figlio avuto da Rhaegar, nato in una torre a Dorne e cresciuto a Grande Inverno come bastardo di Eddard. Bran rivela a Samwell Tarly di chi è figlio Jon. Sam sa che il primo matrimonio di Rhaegar era stato annullato, quindi Jon non è un bastardo.',
    },
  },
  lyEddard67: {
    character: 'eddard-stark',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother. He found her dying in a tower in Dorne after her son was born, and she made him promise to keep the boy safe from Robert.',
      it: 'Suo fratello. La trovò morente in una torre a Dorne dopo la nascita del figlio, e lei gli fece promettere di proteggere il bambino da Robert.',
    },
  },
  lyBran67: {
    character: 'bran-stark',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Eddard’s son. In his visions of the past Bran sees Lyanna as a girl at Winterfell, then dying in a tower in Dorne, then marrying Rhaegar before a heart tree.',
      it: 'Il figlio di Eddard. Nelle sue visioni del passato Bran vede Lyanna da ragazza a Grande Inverno, poi morente in una torre a Dorne, poi mentre sposa Rhaegar davanti a un albero del cuore.',
    },
  },
  lyRobert67: {
    character: 'robert-baratheon',
    type: { en: 'Betrothed', it: 'Promesso sposo' },
    summary: {
      en: 'The lord she was promised to. Robert believed that Rhaegar had kidnapped her, killed Rhaegar in the rebellion and mourned Lyanna long after.',
      it: 'Il lord a cui era promessa. Robert credeva che Rhaegar l’avesse rapita, uccise Rhaegar nella ribellione e pianse Lyanna per anni.',
    },
  },
  rhLyanna67: {
    character: 'lyanna-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Eddard Stark’s sister. After the High Septon annulled his first marriage, Rhaegar married Lyanna in secret, before a heart tree. Bran sees the wedding and says that Rhaegar did not kidnap her: the two loved each other.',
      it: 'La sorella di Eddard Stark. Dopo che l’Alto Septon ebbe annullato il suo primo matrimonio, Rhaegar sposò Lyanna in segreto, davanti a un albero del cuore. Bran vede le nozze e dice che Rhaegar non l’ha rapita: i due si amavano.',
    },
  },
  rhJon67: {
    character: 'jon-snow',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son by Lyanna, born in a tower in Dorne and raised at Winterfell as Eddard Stark’s bastard. With the first marriage annulled, Jon is Rhaegar’s trueborn son.',
      it: 'Il figlio avuto da Lyanna, nato in una torre a Dorne e cresciuto a Grande Inverno come bastardo di Eddard Stark. Annullato il primo matrimonio, Jon è figlio legittimo di Rhaegar.',
    },
  },
  rhRobert67: {
    character: 'robert-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The lord Lyanna was promised to. Robert killed Rhaegar in the rebellion, believing that Rhaegar had kidnapped her.',
      it: 'Il lord a cui Lyanna era promessa. Robert uccise Rhaegar nella ribellione, convinto che l’avesse rapita.',
    },
  },
  rhDaenerys67: {
    character: 'daenerys-targaryen',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His younger sister. Rhaegar died in the rebellion that took the throne from their family.',
      it: 'La sorella minore. Rhaegar è morto nella ribellione che ha tolto il trono alla loro famiglia.',
    },
  },
} satisfies Record<string, Relationship>

// The war in the south (#2572): Dickon Tarly, from "Stormborn" (62), his
// gate, to "Eastwatch" (65), where he dies and keeps the cards he died with.
// Every fact is from the Game of Thrones Wiki's pages of Dickon Tarly,
// Randyll Tarly and episodes 56 and 62 to 65. In "The Queen's Justice" (63)
// he is at his father's side when Highgarden falls; at 64 he calls it his
// first battle.
const south = {
  // "Stormborn" (62): Cersei gathers the lords of the Reach at court, Randyll
  // and Dickon among them; Jaime takes Dickon for "Rickard", then sees
  // Randyll alone (the episode's "In King's Landing" and Behind the scenes).
  // The dinner at Horn Hill is "Blood of My Blood" (56).
  dtRandyll62: {
    character: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Lord Randyll Tarly, a bannerman of House Tyrell. Dickon stands beside him when Queen Cersei gathers the lords of the Reach at court, where Randyll warns that Daenerys has three dragons.',
      it: 'Lord Randyll Tarly, alfiere dei Tyrell. Dickon è al suo fianco quando la regina Cersei raduna a corte i lord dell’Altopiano, e Randyll ricorda che Daenerys ha tre draghi.',
    },
  },
  dtSamwell62: {
    character: 'samwell-tarly',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His older brother. When Sam came home to Horn Hill with Gilly and her son, Dickon sat at the family table with them, and their father told Sam it was his last night there. Sam left with Gilly and the family’s Valyrian steel sword.',
      it: 'Il fratello maggiore. Quando Sam è tornato a Collina del Corno con Gilly e il figlio di lei, Dickon era a tavola con loro, e il padre ha detto a Sam che era la sua ultima notte lì. Sam è partito con Gilly e la spada di acciaio di Valyria della famiglia.',
    },
  },
  dtCersei62: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen in King’s Landing. She calls the lords of the Reach to court, Dickon’s father among them, and asks them to stand by the Iron Throne and not follow House Tyrell to Daenerys.',
      it: 'La regina, ad Approdo del Re. Convoca a corte i lord dell’Altopiano, tra cui il padre di Dickon, e chiede loro di restare fedeli al Trono di Spade invece di seguire Casa Tyrell al fianco di Daenerys.',
    },
  },
  dtJaime62: {
    character: 'jaime-lannister',
    type: { en: 'The queen’s commander', it: 'Comandante della regina' },
    summary: {
      en: 'Cersei’s brother, who leads her armies. At court he takes Dickon for a “Rickard”, and Dickon tells him his name. Jaime then asks to see Lord Randyll alone.',
      it: 'Il fratello di Cersei, a capo dei suoi eserciti. A corte scambia Dickon per un “Rickard”, e Dickon gli dice come si chiama. Poi Jaime chiede di parlare in privato con Lord Randyll.',
    },
  },
  // "The Queen's Justice" (63): Jaime, Randyll and Bronn lead the army that
  // takes Highgarden (the episode's "At Highgarden"), "with Dickon by his
  // side" (Game of Thrones Wiki, Dickon Tarly, citing the episode; he is in
  // its cast, and the Sack of Highgarden page lists him).
  dtRandyll63: {
    character: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Lord Randyll Tarly, who has left House Tyrell for the queen. Dickon is at his side when Jaime’s army takes Highgarden.',
      it: 'Lord Randyll Tarly, che ha lasciato Casa Tyrell per la regina. Dickon è al suo fianco quando l’esercito di Jaime prende Alto Giardino.',
    },
  },
  dtJaime63: {
    character: 'jaime-lannister',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'Cersei’s brother, who leads her armies. Dickon and his father march with him on Highgarden.',
      it: 'Il fratello di Cersei, a capo dei suoi eserciti. Dickon e il padre marciano con lui su Alto Giardino.',
    },
  },
  // "The Spoils of War" (64): after the sack of Highgarden the Tarlys gather
  // the Reach's grain; on the ride back Jaime calls Dickon "Rickon", Bronn
  // laughs at his name, and Dickon owns that he hunted with Tyrell men they
  // killed; on the Dothraki charge he stabs the warrior fighting Jaime (the
  // episode's "In the Reach", Behind the scenes, and Dickon Tarly).
  dtRandyll64: {
    character: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Lord Randyll Tarly, who has left House Tyrell for the queen. Dickon fought beside him when Jaime’s army took Highgarden, his first battle, and the two gather the Reach’s grain for King’s Landing until Dothraki riders and a dragon fall on the army.',
      it: 'Lord Randyll Tarly, che ha lasciato Casa Tyrell per la regina. Dickon ha combattuto al suo fianco quando l’esercito di Jaime ha preso Alto Giardino, la sua prima battaglia, e i due raccolgono il grano dell’Altopiano per Approdo del Re finché cavalieri dothraki e un drago non attaccano l’esercito.',
    },
  },
  dtJaime64: {
    character: 'jaime-lannister',
    type: { en: 'Commander he saved', it: 'Comandante da lui salvato' },
    summary: {
      en: 'Cersei’s brother, who leads her armies. On the road from Highgarden he gets Dickon’s name wrong again and asks about his first battle; Dickon admits he hunted with some of the Tyrell men they killed. When the Dothraki charge, Dickon stabs a warrior who has Jaime in trouble.',
      it: 'Il fratello di Cersei, a capo dei suoi eserciti. Sulla strada da Alto Giardino sbaglia di nuovo il nome di Dickon e gli chiede della sua prima battaglia; Dickon ammette di essere andato a caccia con alcuni degli uomini dei Tyrell che hanno ucciso. Alla carica dei dothraki, Dickon pugnala un guerriero che ha messo Jaime in difficoltà.',
    },
  },
  dtJaime67: {
    character: 'jaime-lannister',
    type: { en: 'Commander he saved', it: 'Comandante da lui salvato' },
    summary: {
      en: 'Cersei’s brother, then the leader of her armies. On the road from Highgarden he gets Dickon’s name wrong again and asks about his first battle; Dickon admits he hunted with some of the Tyrell men they killed. When the Dothraki charge, Dickon stabs a warrior who has Jaime in trouble.',
      it: 'Il fratello di Cersei, allora a capo dei suoi eserciti. Sulla strada da Alto Giardino sbaglia di nuovo il nome di Dickon e gli chiede della sua prima battaglia; Dickon ammette di essere andato a caccia con alcuni degli uomini dei Tyrell che hanno ucciso. Alla carica dei dothraki, Dickon pugnala un guerriero che ha messo Jaime in difficoltà.',
    },
  },
  dtBronn64: {
    character: 'bronn',
    type: { en: 'Jaime’s sellsword', it: 'Mercenario di Jaime' },
    summary: {
      en: 'He rides with Jaime’s army out of Highgarden. He laughs at Dickon’s name, and tells him what the songs about battle leave out.',
      it: 'Cavalca con l’esercito di Jaime da Alto Giardino. Ride del nome di Dickon, e gli dice che cosa le canzoni sulle battaglie non raccontano.',
    },
  },
  // "Eastwatch" (65): the prisoners are brought before Daenerys; Randyll
  // will not kneel, Dickon refuses with him, Tyrion urges him to kneel and
  // asks Daenerys for cells instead, and Drogon burns father and son at her
  // command (the episode's "In the Reach" and Deaths, and both Tarlys'
  // pages). Cersei and Bronn leave his page here for the five-card cap.
  dtRandyll65: {
    character: 'randyll-tarly',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Lord Randyll Tarly. After the battle they are among the prisoners brought before Daenerys. Randyll will not bend the knee, and Dickon refuses with him, though his father tries to silence him. Holding hands, the two are burned by Drogon at her command.',
      it: 'Lord Randyll Tarly. Dopo la battaglia sono tra i prigionieri portati davanti a Daenerys. Randyll non piega il ginocchio, e Dickon rifiuta con lui, anche se il padre cerca di zittirlo. Mano nella mano, i due vengono bruciati da Drogon per ordine di Daenerys.',
    },
  },
  dtDaenerys65: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    summary: {
      en: 'The Targaryen queen whose Dothraki and dragon broke the Lannister army. She offers the prisoners a choice, to bend the knee or die. Dickon refuses with his father, and she has Drogon burn them both.',
      it: 'La regina Targaryen i cui dothraki e il cui drago hanno travolto l’esercito dei Lannister. Offre ai prigionieri una scelta: piegare il ginocchio o morire. Dickon rifiuta con il padre, e lei li fa bruciare entrambi da Drogon.',
    },
  },
  dtDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    summary: {
      en: 'Daenerys Targaryen, whose Dothraki and dragon broke the Lannister army. She offers the prisoners a choice, to bend the knee or die. Dickon refuses with his father, and she has Drogon burn them both.',
      it: 'Daenerys Targaryen, i cui dothraki e il cui drago hanno travolto l’esercito dei Lannister. Offre ai prigionieri una scelta: piegare il ginocchio o morire. Dickon rifiuta con il padre, e lei li fa bruciare entrambi da Drogon.',
    },
  },
  dtTyrion65: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Daenerys’s Hand. He tells Dickon that he is the future of House Tarly, reminds him what became of House Tyrell and urges him to kneel. When Dickon will not, Tyrion asks Daenerys to hold the two in cells instead.',
      it: 'Il Primo Cavaliere di Daenerys. Ricorda a Dickon che è il futuro di Casa Tarly e che fine ha fatto Casa Tyrell, e lo esorta a inginocchiarsi. Quando Dickon rifiuta, Tyrion chiede a Daenerys di metterli invece in cella.',
    },
  },
  dtTyrion73: {
    character: 'tyrion-lannister',
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    summary: {
      en: 'Tyrion, then Daenerys’s Hand. He tells Dickon that he is the future of House Tarly, reminds him what became of House Tyrell and urges him to kneel. When Dickon will not, Tyrion asks Daenerys to hold the two in cells instead.',
      it: 'Tyrion, allora Primo Cavaliere di Daenerys. Ricorda a Dickon che è il futuro di Casa Tarly e che fine ha fatto Casa Tyrell, e lo esorta a inginocchiarsi. Quando Dickon rifiuta, Tyrion chiede a Daenerys di metterli invece in cella.',
    },
  },
} satisfies Record<string, Relationship>

export const season7Relationships = {
  // The show only: "Dragonstone" (61), his gate (#2563).
  'ned-umber': [
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [north.nuJon61, north.nuSansa61],
    },
    // Season 8 (#2634), "Winterfell" (68): Ned’s corpse is found at Last
    // Hearth; his death snapshot keeps his cards, reworded to stay true through
    // 73.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [north.nuJon68, north.nuSansa68],
    },
  ],
  // The show only: "The Dragon and the Wolf" (67), her gate (#2563). She is
  // dead long before the story, and keeps these cards.
  'lyanna-stark': [
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        north.lyRhaegar67,
        north.lyJon67,
        north.lyEddard67,
        north.lyBran67,
        north.lyRobert67,
      ],
    },
  ],
  // The show only: "The Dragon and the Wolf" (67), his gate (#2563).
  'rhaegar-targaryen': [
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        north.rhLyanna67,
        north.rhJon67,
        north.rhRobert67,
        north.rhDaenerys67,
      ],
    },
  ],
  // The show only: "Stormborn" (62), his gate, "The Queen's Justice" (63),
  // "The Spoils of War" (64) and "Eastwatch" (65), where he dies and keeps
  // these cards (#2572).
  'dickon-tarly': [
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        south.dtRandyll62,
        south.dtSamwell62,
        south.dtCersei62,
        south.dtJaime62,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        south.dtRandyll63,
        south.dtSamwell62,
        south.dtCersei62,
        south.dtJaime63,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        south.dtRandyll64,
        south.dtSamwell62,
        south.dtCersei62,
        south.dtJaime64,
        south.dtBronn64,
      ],
    },
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [
        south.dtRandyll65,
        south.dtSamwell62,
        south.dtJaime64,
        south.dtDaenerys65,
        south.dtTyrion65,
      ],
    },
    // Season 8 sweep (#2634), "The Dragon and the Wolf" (67): Jaime leaves
    // Cersei to fight the dead in the North.
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        south.dtRandyll65,
        south.dtSamwell62,
        south.dtJaime67,
        south.dtDaenerys65,
        south.dtTyrion65,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Tyrion resigns as Hand of the
    // Queen, and Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        south.dtRandyll65,
        south.dtSamwell62,
        south.dtJaime67,
        south.dtDaenerys73,
        south.dtTyrion73,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
