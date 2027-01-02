const WIKI = 'https://harrypotter.fandom.com/wiki/'
const PAGE_12_GRIMMAULD_PLACE = `${WIKI}12_Grimmauld_Place`
const BOOK_5 = `${WIKI}Harry_Potter_and_the_Order_of_the_Phoenix`
const ADVANCE_GUARD = `${WIKI}Advance_Guard`
const ALGIE_LONGBOTTOM = `${WIKI}Algie_Longbottom`
const ARABELLA_FIGG = `${WIKI}Arabella_Figg`
const ATTACK_IN_LITTLE_WHINGING = `${WIKI}Attack_in_Little_Whinging`
const BANE = `${WIKI}Bane`
const BARUFFIO = `${WIKI}Baruffio`
const BUNGY = `${WIKI}Bungy`
const CORNELIUS_FUDGE = `${WIKI}Cornelius_Fudge`
const DEDALUS_DIGGLE = `${WIKI}Dedalus_Diggle`
const OWN = '%27s_'
const DUDLEY_DURSLEY_S_GANG = `${WIKI}Dudley_Dursley${OWN}gang`
const EXTENDABLE_EARS = `${WIKI}Extendable_Ears`
const FLEUR_DELACOUR = `${WIKI}Fleur_Delacour`
const FRED_WEASLEY = `${WIKI}Fred_Weasley`
const GREGORY_THE_SMARMY = `${WIKI}Gregory_the_Smarmy`
const HARRY_HUNTING = `${WIKI}Harry_Hunting`
const HERMES = `${WIKI}Hermes`
const HESTIA_JONES = `${WIKI}Hestia_Jones`
const MAFALDA_HOPKIRK = `${WIKI}Mafalda_Hopkirk`
const MARK_EVANS = `${WIKI}Mark_Evans`
const MILLICENT_BAGNOLD = `${WIKI}Millicent_Bagnold`
const MR_PRENTICE = `${WIKI}Mr_Prentice`
const MR_TIBBLES = `${WIKI}Mr_Tibbles`
const ORDER_OF_THE_PHOENIX = `${WIKI}Order_of_the_Phoenix`
const PERCY_WEASLEY = `${WIKI}Percy_Weasley`
const PIERS_POLKISS = `${WIKI}Piers_Polkiss`
const RAGNOK = `${WIKI}Ragnok`
const REMEMBRALL = `${WIKI}Remembrall`
const RONAN = `${WIKI}Ronan`
const TROLL_LEG_UMBRELLA_STAND = `${WIKI}Troll-leg_umbrella_stand`
const WILL = `${WIKI}Will`

/** The page behind each of these scenes, and what it confirms. */
export const PHOENIX_OPENING_NOTES = {
  PH1_HANDSHAKES: {
    source: DEDALUS_DIGGLE,
    note: 'Book 1. Chapter 5 (book 1, chapter 5) for the Leaky Cauldron and the handshakes; the bow in the shop is in chapter 2, without his name. Book only: the library does not show that film 1 tells it. His part in book 5 is not touched.',
  },
  PH1_TELLTALE: {
    source: PIERS_POLKISS,
    note: 'Book 1. Chapter 2 (book 1, chapter 2): his page has the zoo, the snake and the words that bring the punishment. Book only: Piers is not in film 1, and the library does not say what the show gives him. That Mrs Polkiss brings him is the filed record’s log.',
  },
  PH1_HARRYHUNT: {
    source: HARRY_HUNTING,
    note: 'Book 1. Chapter 3 (book 1, chapter 3), quoted on the page of the game and on Dennis’s page. Book only. Piers is left to his own story.',
  },
  PH1_BOUNCED: {
    source: ALGIE_LONGBOTTOM,
    note: 'Book 1. Chapter 7 (book 1, chapter 7): Neville tells it at his first feast; the page has the pier, the ankles, the meringue and the road. Book only. Who offers the meringue, and the grandmother’s name, are left out.',
  },
  PH1_REMEMBER: {
    source: REMEMBRALL,
    note: 'Book 1. Chapter 9 (book 1, chapter 9): the page of the Remembrall quotes Neville and Draco. Book only: the library does not show that film 1 says who sent it.',
  },
  PH1_BEHINDSTATUE: {
    source: GREGORY_THE_SMARMY,
    note: 'Book 1. Chapter 9 (book 1, chapter 9): the page quotes the twins. Book only. Who he was comes from trading cards and games and is left out.',
  },
  PH1_BUFFALO: {
    source: BARUFFIO,
    note: 'Book 1. Chapter 10 (book 1, chapter 10): his page and the filed record quote the warning. Book only. The elixir of book 5 is not touched.',
  },
  PH1_MARSBRIGHT: {
    source: RONAN,
    note: 'Book 1. Chapter 15 (book 1, chapter 15): his page has the night, the unicorns and the lack of help; the line on Mars is the filed record’s log. Book only: film 1 leaves both centaurs out.',
  },
  PH1_NORIDING: {
    source: BANE,
    note: 'Book 1. Chapter 15 (book 1, chapter 15): the pages of Bane and Firenze have the mule, the stars and Ronan’s milder words. Book only: Bane is not in film 1. Who the hooded figure is stays out.',
  },
  PH1_PREFECTOWL: {
    source: HERMES,
    note: 'Book 2. Chapter 20 (book 2, chapter 3), which gives the owl’s name; the reward is in book 1, chapter 6. Book only: film 2 shows him without a name. The letter of book 5 is not touched, nor anything about Scabbers that book 3 tells.',
  },
  PH1_PARKEVENING: {
    source: DUDLEY_DURSLEY_S_GANG,
    note: 'Book 5. Chapter 95 (book 5, chapter 1) and film 5. In the book Harry speaks to Dudley once the gang has gone, in the film in front of it: the text does not say who is listening. The boy’s name is only in the book.',
  },
  PH1_COLDNIGHT: {
    source: ATTACK_IN_LITTLE_WHINGING,
    note: 'Book 5. Chapter 95 (book 5, chapter 1) and film 5: an alley in the book, an underpass in the film, so the text names neither. Who sent them is told at 126 and only by the book: nothing is said or asked about it.',
  },
  PH1_TENYEARSOLD: {
    source: MARK_EVANS,
    note: 'Book 5. Chapter 95 (book 5, chapter 1): the page of the gang quotes the whole exchange. Book only: in the film the boy has no name.',
  },
  PH1_WATERSKI: {
    source: BUNGY,
    note: 'Book 5. Chapter 95 (book 5, chapter 1): the pages of the bird, of the reporter and of the book. Book only: the film does not have the news.',
  },
  PH1_WATCHING: {
    source: ARABELLA_FIGG,
    note: 'Book 5. Chapter 96 (book 5, chapter 2) and film 5, whose plot has Dumbledore’s request and the walk home. That she is a Squib, and the boring afternoons, are only in the book and left out.',
  },
  PH1_CATFOOD: {
    source: MR_TIBBLES,
    note: 'Book 5. Chapter 96 (book 5, chapter 2): the pages of the cat, of Mundungus and of Mrs Figg. Book only: neither the cat nor Mundungus is in the film. The name of the Order is not used, as the book explains it at 98.',
  },
  PH1_WANDOUT: {
    source: MR_PRENTICE,
    note: 'Book 5. Chapter 96 (book 5, chapter 2): his page has the street and the wand kept out in spite of him. Book only.',
  },
  PH1_EXPELLED: {
    source: MAFALDA_HOPKIRK,
    note: 'Book 5. Chapter 96 (book 5, chapter 2) and film 5, where the letter speaks and Kingsley later tells Harry of the hearing. Left out: the second letter and the wand to be destroyed, only in the book, and the hour, which differs.',
  },
  PH1_REDENVELOPE: {
    source: BOOK_5,
    note: 'Book 5. Chapter 96 (book 5, chapter 2): the plot has the Howler, its words and the change of mind. Book only. Whose voice it is comes at the end of the book and is not hinted at; the page of the Howler is not cited here, since its title says who sent it.',
  },
  PH1_BESTLAWN: {
    source: ADVANCE_GUARD,
    note: 'Book 5. Chapter 97 (book 5, chapter 3): the page of the guard and the plot. Book only: the film does not mention the competition.',
  },
  PH1_GUARD: {
    source: ADVANCE_GUARD,
    note: 'Book 5. Chapter 97 (book 5, chapter 3) and film 5, which quotes Moody’s warning and Tonks’s anger. The film leaves Lupin, Dedalus, Sturgis and Hestia out, and the book has them: the text says only who is in both. The place they go to is not named.',
  },
  PH1_KITCHENVISIT: {
    source: HESTIA_JONES,
    note: 'Book 5. Chapter 97 (book 5, chapter 3): the pages of the three, and the passage quoted on the page of the potato peeler. Book only: the three are not in the film’s guard.',
  },
  PH1_NONEWS: {
    source: PAGE_12_GRIMMAULD_PLACE,
    note: 'Book 5. Chapter 98 (book 5, chapter 4) and film 5, which quotes the explanation and Harry’s one line. In the book he shouts for a long time, in the film he does not: the text only says that he is angry. Dumbledore’s order to keep quiet is left out, as no line of the film was found for it.',
  },
  PH1_LISTENING: {
    source: EXTENDABLE_EARS,
    note: 'Book 5. Chapter 98 (book 5, chapter 4): the page of the Ears. Book only as written: the film has the Ears, but not Molly’s anger, and there Crookshanks pulls one away.',
  },
  PH1_CURTAINS: {
    source: TROLL_LEG_UMBRELLA_STAND,
    note: 'Book 5. Chapter 98 (book 5, chapter 4): the pages of the stand and of the portrait, and the plot. Book only: the film credits a voice behind a curtain and has no such scene. Her first name is never given, and the page of the portrait is not cited because its title holds it.',
  },
  PH1_JUNIORASSISTANT: {
    source: PERCY_WEASLEY,
    note: 'Book 5. Chapter 98 (book 5, chapter 4): his page and the plot have the promotion, the father’s suspicion and the break. Book only: the film does not explain it.',
  },
  PH1_ENGLISHLESSONS: {
    source: FLEUR_DELACOUR,
    note: 'Book 5. Chapter 98 (book 5, chapter 4): the plot has the move, her job and the lessons. Book only: the film drops both. Nothing about later books.',
  },
  PH1_TOADS: {
    source: WILL,
    note: 'Book 5. Chapter 99 (book 5, chapter 5): the pages of Will, Warty Harris and Mundungus. Book only. A possible link between Will and a later character is a guess of the wiki and is left out.',
  },
  PH1_GOBLINGOLD: {
    source: RAGNOK,
    note: 'Book 5. Chapter 99 (book 5, chapter 5): his page has Bill’s attempt and the debt. Book only. That he works at the bank himself is not sure in the book and is not said.',
  },
  PH1_WANDSFOREVERYTHING: {
    source: FRED_WEASLEY,
    note: 'Book 5. Chapter 99 (book 5, chapter 5) and film 5, which quotes Molly’s words as the twins appear behind her. The cauldron and the knife that go wrong are only in the book and left out.',
  },
  PH1_TELLHIM: {
    source: ORDER_OF_THE_PHOENIX,
    note: 'Book 5. Chapter 99 (book 5, chapter 5) and film 5, which quotes the whole talk. What the thing is comes at the end of the story: the text leaves Harry’s question open, as the scene does.',
  },
  PH1_FUDGEFEAR: {
    source: CORNELIUS_FUDGE,
    note: 'Book 5. Chapter 99 (book 5, chapter 5) and film 5, which quotes Lupin and Sirius. A scene of that evening, so it stays true after chapter 130.',
  },
  PH1_EMPTYCHAIR: {
    source: MILLICENT_BAGNOLD,
    note: 'Book 5. Chapter 99 (book 5, chapter 5): Lupin names her, as the filed record has it; the advice Fudge asked for is already in book 1. Book only. Nothing of what other sources say about her is used.',
  },
}
