import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 7 files (#2552), one cast group
 * per child of #2554, Winterfell and the North first (#2563). The stage is
 * the show's alone, so every snapshot is `source: 'episode'`, and its
 * chapter, 344, the books' last site chapter, only orders it (#852). A card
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
  nuSansa61: {
    character: 'sansa-stark',
    type: { en: 'Lady of House Stark', it: 'Dama di Casa Stark' },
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

export const season7Relationships = {
  // The show only: "Dragonstone" (61), his gate (#2563).
  'ned-umber': [
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [north.nuJon61, north.nuSansa61],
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
} satisfies Record<string, Timeline<Relationship[]>>
