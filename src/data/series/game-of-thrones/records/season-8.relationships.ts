import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 8 files (#2638), one cast group
 * per child: King's Landing (#2649), the road south and the fall (#2653)
 * and the aftermath (#2657). The stage is the show's alone, so every
 * snapshot is `source: 'episode'`, and its chapter, 344, the books' last site
 * chapter, only orders it (#852). A card opens no earlier than its owner, its
 * person and the fact it states, and stays true through the show's last
 * episode, 73.
 *
 * A returning character's stage-8 snapshots stay in the relationships file
 * of the module that first filed it (`season-1.relationships.ts` to
 * `season-7.relationships.ts`). The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const kingsLanding = {
  // Eddie, "Winterfell" (68), his gate. "Dragonstone" (61): he leads the
  // Lannister soldiers in a song at their campfire in the Riverlands when
  // Arya comes upon them; they share their food and wine with her, and he
  // laughs with the others when she says she is going to King's Landing to
  // kill Cersei, taking it for a joke (Game of Thrones Wiki, Eddie, citing
  // the episode). He is unnamed there, so the card waits for his gate.
  edArya68: {
    character: 'arya-stark',
    type: { en: 'Girl at the campfire', it: 'Ragazza al bivacco' },
    summary: {
      en: 'Eddard Stark’s daughter. In the Riverlands she came upon the camp as Eddie led his comrades in a song, and the soldiers shared their food and wine with her. When Arya said she was going to King’s Landing to kill Cersei, he laughed with the others, taking it for a joke.',
      it: 'La figlia di Eddard Stark. Nelle Terre dei Fiumi è arrivata all’accampamento mentre Eddie intonava una canzone con i compagni, e i soldati hanno diviso con Arya il cibo e il vino. Quando Arya ha detto che andava ad Approdo del Re per uccidere Cersei, Eddie ha riso con gli altri, credendo che scherzasse.',
    },
  },
  // "Winterfell" (68): in King's Landing Craya tells Dirah, another of the
  // women with Bronn, that Eddie survived the battle on the Goldroad, but
  // Drogon burned his face off, leaving him without eyelids (Eddie, Craya; the episode's
  // "In King's Landing" has the women talk of the Lannister men the
  // Targaryen dragon burned in that battle). The women have no record, so
  // no card names them, and the battle, with no record, stays unnamed.
  edDrogon68: {
    character: 'drogon',
    type: { en: 'Dragon that burned him', it: 'Drago che lo ha bruciato' },
    summary: {
      en: 'Daenerys’s black dragon. Eddie survived a battle against Daenerys’s army, but Drogon’s fire burned Eddie’s face away and left him without eyelids. In King’s Landing, one of the women with Bronn told another about it.',
      it: 'Il drago nero di Daenerys. Eddie è sopravvissuto a una battaglia contro l’esercito di Daenerys, ma il fuoco di Drogon ha bruciato via il volto di Eddie, lasciandolo senza palpebre. Ad Approdo del Re una delle donne che erano con Bronn lo ha raccontato a un’altra.',
    },
  },
  // Eddie fights in the battle on the Goldroad (Eddie), where Daenerys's
  // Dothraki ambush the Lannister army and she rides Drogon in combat
  // (Battle of the Goldroad, citing "The Spoils of War", 64, and that
  // episode's page). She never meets
  // him, so the card tells only the battle.
  edDaenerys68: {
    character: 'daenerys-targaryen',
    type: {
      en: 'Queen he fought against',
      it: 'Regina contro cui ha combattuto',
    },
    summary: {
      en: 'Daenerys Targaryen. Eddie fought for the Lannisters in the battle against her army, and survived it. She rode Drogon in that battle.',
      it: 'Daenerys Targaryen. Eddie ha combattuto per i Lannister nella battaglia contro l’esercito di Daenerys, ed è sopravvissuto. In quella battaglia Daenerys cavalcava Drogon.',
    },
  },
  // Alanna, "The Bells" (72), her gate and her death: during the battle for
  // King's Landing a man shouts for his wife Alanna and asks Arya whether she
  // has seen her (Game of Thrones Wiki, Alanna, citing the episode). The
  // husband has no record, so no card is his. How she dies is not told.
  alArya72: {
    character: 'arya-stark',
    type: {
      en: 'Stranger her husband asked',
      it: 'Sconosciuta interpellata dal marito',
    },
    summary: {
      en: 'Eddard Stark’s daughter. During the battle for King’s Landing, a man shouted for his wife, Alanna, and asked Arya if she had seen her.',
      it: 'La figlia di Eddard Stark. Durante la battaglia per Approdo del Re, il marito di Alanna ha gridato il nome della moglie e ha chiesto ad Arya se avesse visto Alanna.',
    },
  },
} satisfies Record<string, Relationship>

const roadSouth = {
  // Martha, "The Bells" (72), her gate. On Dragonstone one of Varys's spies
  // tells him that Daenerys has not eaten in days; he says they will try
  // again at supper, she adds that Daenerys's soldiers are always on alert,
  // and he sends her back to the kitchen (the episode's "On Dragonstone").
  // She is the girl who hid with Varys in the crypts of Winterfell in "The
  // Long Night" (70; Game of Thrones Wiki, Martha). She is unnamed at 70, so
  // the card waits for her gate. Varys dies at 72, so the card tells the
  // scenes as done. The wiki's reading of a poisoning is no line read, so the
  // card does not say it.
  maVarys72: {
    character: 'varys',
    type: { en: 'Man she spied for', it: 'Uomo per cui faceva la spia' },
    summary: {
      en: 'Varys. During the battle against the dead, Martha hid with Varys in the crypts of Winterfell. On Dragonstone she worked in the kitchens, and told Varys that Daenerys had not eaten in days. Varys answered that they would try again at supper, and sent Martha back to the kitchen.',
      it: 'Varys. Durante la battaglia contro i morti Martha si è nascosta con Varys nelle cripte di Grande Inverno. A Roccia del Drago Martha lavorava nelle cucine, e ha riferito a Varys che Daenerys non mangiava da giorni. Varys ha risposto che avrebbero riprovato a cena, e ha rimandato Martha in cucina.',
    },
  },
  // The same scene (72): Daenerys has not eaten in days, and her soldiers
  // are always on alert (the episode's "On Dragonstone"). She dies at 73,
  // so the card gives her no title.
  maDaenerys72: {
    character: 'daenerys-targaryen',
    type: { en: 'Woman she reported on', it: 'Donna su cui riferiva' },
    summary: {
      en: 'Daenerys Targaryen. On Dragonstone, Martha told Varys that Daenerys had not eaten in days, and that Daenerys’s soldiers were always on alert.',
      it: 'Daenerys Targaryen. A Roccia del Drago Martha ha riferito a Varys che Daenerys non mangiava da giorni, e che i soldati di Daenerys erano sempre all’erta.',
    },
  },
} satisfies Record<string, Relationship>

const aftermath = {
  // Ebrose, "The Iron Throne" (73), his gate, where he is only spoken of.
  // Sam helps him dissect Weyland's body ("Dragonstone", 61); against his
  // orders Sam treats Jorah's greyscale ("Stormborn", 62); Ebrose sets Sam
  // to copying old manuscripts ("The Queen's Justice", 63); Sam, now Grand
  // Maester, says he helped him with the title of his history (73; Game of
  // Thrones Wiki, Ebrose, Samwell Tarly and "A Song of Ice and Fire
  // (Ebrose)"). Every season-7 scene is unnamed for him, so the cards wait
  // for his gate. The book's title is left out, as on his log.
  ebSamwell73: {
    character: 'samwell-tarly',
    type: {
      en: 'Former student who helped name his history',
      it: 'Ex allievo che ha aiutato a dare il titolo alla storia di Ebrose',
    },
    summary: {
      en: 'Samwell Tarly. At the Citadel Sam helped Ebrose dissect Maester Weyland’s body. Against Ebrose’s orders, Sam cured Jorah Mormont’s greyscale, and Ebrose set Sam to copying old manuscripts. Sam later helped Ebrose with the title of Ebrose’s history.',
      it: 'Samwell Tarly. Alla Cittadella Samwell ha aiutato Ebrose a sezionare il corpo del maestro Weyland. Contro gli ordini di Ebrose, Samwell ha guarito Jorah Mormont dal morbo grigio, ed Ebrose ha messo Samwell a copiare vecchi manoscritti. In seguito Samwell ha aiutato Ebrose a scegliere il titolo della storia scritta da Ebrose.',
    },
  },
  // "Stormborn" (62): Ebrose judges Jorah's greyscale too advanced to treat
  // and allows him one more night; "The Queen's Justice" (63): in the
  // morning he finds Jorah cured and sees at once that Sam treated him
  // (Ebrose, Jorah Mormont). Jorah dies at 70, so the card gives him no
  // title.
  ebJorah73: {
    character: 'jorah-mormont',
    type: { en: 'Patient he gave up on', it: 'Paziente dato per spacciato' },
    summary: {
      en: 'Jorah Mormont. Ebrose judged Jorah’s greyscale too far gone to treat. The next morning Ebrose found Jorah cured, and saw at once that Samwell Tarly had treated Jorah.',
      it: 'Jorah Mormont. Ebrose ha giudicato il morbo grigio di Jorah troppo avanzato per essere curato. La mattina dopo Ebrose ha trovato Jorah guarito, e ha capito subito che a curare Jorah era stato Samwell Tarly.',
    },
  },
  // "Eastwatch" (65): the Conclave reads Bran's message about the army of
  // the dead and doubts it, and the archmaesters agree to send a letter to
  // Winterfell to look into his claims (Ebrose, the episode's synopsis).
  // Bran is king at 73, so the card names him by his father.
  ebBran73: {
    character: 'bran-stark',
    type: {
      en: 'Sender of a letter he doubted',
      it: 'Autore di una lettera messa in dubbio da Ebrose',
    },
    summary: {
      en: 'Eddard Stark’s son. At the Conclave, Ebrose and the other archmaesters doubted Bran’s letter about the army of the dead. The archmaesters agreed to send a letter to Winterfell to look into Bran’s claims.',
      it: 'Il figlio di Eddard Stark. Al Conclave Ebrose e gli altri arcimaestri hanno dubitato della lettera di Bran sull’esercito dei morti. Gli arcimaestri hanno deciso di scrivere a Grande Inverno per verificare le parole di Bran.',
    },
  },
  // "The Iron Throne" (73): at the small council Sam presents Ebrose's
  // history of the wars after King Robert's death, and tells Tyrion he is
  // not mentioned in it ("A Song of Ice and Fire (Ebrose)", the episode's
  // synopsis).
  ebTyrion73: {
    character: 'tyrion-lannister',
    type: {
      en: 'Man his history leaves out',
      it: 'Uomo escluso dalla storia di Ebrose',
    },
    summary: {
      en: 'Tywin Lannister’s son. At the small council, Samwell Tarly showed Tyrion Ebrose’s history of the wars that followed King Robert’s death. Samwell said that Tyrion was not mentioned in it.',
      it: 'Il figlio di Tywin Lannister. Al concilio ristretto Samwell Tarly ha mostrato a Tyrion la storia di Ebrose sulle guerre seguite alla morte di re Robert. Samwell ha detto che nel libro Tyrion non era nominato.',
    },
  },
  // "Dragonstone" (61): Sam assists Ebrose with the autopsy of Maester
  // Weyland, and Ebrose puts the death down to drink (Ebrose, Weyland).
  ebWeyland73: {
    character: 'weyland',
    type: {
      en: 'Maester whose body he dissected',
      it: 'Maestro di cui ha sezionato il corpo',
    },
    summary: {
      en: 'A maester who had died at the Citadel. With Samwell Tarly’s help, Ebrose dissected Weyland’s body, and judged from the liver that Weyland had drunk heavily.',
      it: 'Un maestro morto alla Cittadella. Con l’aiuto di Samwell Tarly, Ebrose ha sezionato il corpo di Weyland, e dal fegato ha giudicato che Weyland beveva molto.',
    },
  },
} satisfies Record<string, Relationship>

export const season8Relationships = {
  // The show only: "Winterfell" (68), his gate (#2649).
  eddie: [
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.edArya68,
        kingsLanding.edDrogon68,
        kingsLanding.edDaenerys68,
      ],
    },
  ],
  // The show only: "The Bells" (72), her gate and her death (#2649). She
  // keeps this card to the end of the show.
  alanna: [
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [kingsLanding.alArya72],
    },
  ],
  // The show only: "The Bells" (72), her gate (#2653). Varys dies in the
  // same episode, so both cards tell his scenes as done.
  martha: [
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [roadSouth.maVarys72, roadSouth.maDaenerys72],
    },
  ],
  // The show only: "The Iron Throne" (73), his gate, the show's last
  // episode (#2657).
  ebrose: [
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        aftermath.ebSamwell73,
        aftermath.ebJorah73,
        aftermath.ebBran73,
        aftermath.ebTyrion73,
        aftermath.ebWeyland73,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
