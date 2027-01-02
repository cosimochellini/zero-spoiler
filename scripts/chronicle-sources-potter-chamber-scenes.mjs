const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_2 = `${WIKI}Harry_Potter_and_the_Chamber_of_Secrets`
const ARAGOG = `${WIKI}Aragog`
const ARTHUR_WEASLEY = `${WIKI}Arthur_Weasley`
const AURORA_SINISTRA = `${WIKI}Aurora_Sinistra`
const BORGIN = `${WIKI}Borgin`
const CELESTINA_WARBECK = `${WIKI}Celestina_Warbeck`
const CHAMBER_OF_SECRETS = `${WIKI}Chamber_of_Secrets`
const COLIN_CREEVEY = `${WIKI}Colin_Creevey`
const CUTHBERT_BINNS = `${WIKI}Cuthbert_Binns`
const DOBBY = `${WIKI}Dobby`
const ERNEST_MACMILLAN = `${WIKI}Ernest_Macmillan`
const ERROL = `${WIKI}Errol`
const FAWKES = `${WIKI}Fawkes`
const FLOURISH_AND_BLOTTS = `${WIKI}Flourish_and_Blotts`
const GILDEROY_LOCKHART = `${WIKI}Gilderoy_Lockhart`
const GINEVRA_WEASLEY = `${WIKI}Ginevra_Weasley`
const GODRIC_GRYFFINDOR = `${WIKI}Godric_Gryffindor`
const HERMIONE_GRANGER = `${WIKI}Hermione_Granger`
const IRMA_PINCE = `${WIKI}Irma_Pince`
const JUSTIN_FINCH_FLETCHLEY = `${WIKI}Justin_Finch-Fletchley`
const MAFALDA_HOPKIRK = `${WIKI}Mafalda_Hopkirk`
const MOSAG = `${WIKI}Mosag`
const MYRTLE_WARREN = `${WIKI}Myrtle_Warren`
const SURNAME = 'Mimsy-Porpington'
const NICHOLAS_DE_MIMSY_PORPINGTON = `${WIKI}Nicholas_de_${SURNAME}`
const OGDEN = `${WIKI}Ogden`
const PENELOPE_CLEARWATER = `${WIKI}Penelope_Clearwater`
const POMONA_SPROUT = `${WIKI}Pomona_Sprout`
const RUBEUS_HAGRID = `${WIKI}Rubeus_Hagrid`
const S_FAWCETT = `${WIKI}S._Fawcett`
const SERPENT_OF_SLYTHERIN = `${WIKI}Serpent_of_Slytherin`
const THE_BURROW = `${WIKI}The_Burrow`
const TOM_RIDDLE = `${WIKI}Tom_Riddle`
const VERONICA_SMETHLEY = `${WIKI}Veronica_Smethley`
const Z_NETTLES = `${WIKI}Z._Nettles`

/** The page behind each scene of the second story, and what it confirms. */
export const CHAMBER_SCENES = {
  WARNING: {
    source: BOOK_2,
    note: 'Book 2. Chapter 2 and the second film both have the visit, the letters and the pudding. He sits on the bed in the book and jumps on it in the film; the pudding falls in the kitchen in the book and on the guest in the film.',
  },
  DINNER: {
    source: BOOK_2,
    note: "Book 2. Chapters 1 and 2 and the second film both have the dinner, the noises, the pudding and the bars. In the book it is the Ministry's owl that ends the evening, so the story does not say what does; the pudding lands in different places.",
  },
  NOTICE: {
    source: MAFALDA_HOPKIRK,
    note: 'Book 2. Book only: chapter 2. The film has no letter that night.',
  },
  RESCUE: {
    source: BOOK_2,
    note: 'Book 2. Chapter 3 and the second film both have the car, the bars, the trunk, the owl and Vernon at the window.',
  },
  BURROW: {
    source: THE_BURROW,
    note: "Book 2. Chapter 3 and the second film both have the scolding, the breakfast, Ginny running off and Arthur's question.",
  },
  RAIDS: {
    source: ARTHUR_WEASLEY,
    note: 'Book 2. Book only: chapter 3; the three pages cite it for the hex, the ferrets and the office.',
  },
  RADIO: {
    source: CELESTINA_WARBECK,
    note: 'Book 2. Book only: her page cites chapter 3 for the radio programme.',
  },
  OLDOWL: {
    source: ERROL,
    note: 'Book 2. Book only: his page cites chapter 3.',
  },
  KNOCKTURN: {
    source: BORGIN,
    note: 'Book 2. Book only: chapter 4. The scene with the Malfoys was cut from the film.',
  },
  BOOKSHOP: {
    source: FLOURISH_AND_BLOTTS,
    note: "Book 2. Chapter 4 and the second film both have the signing, the photograph, the Grangers, the books and the quarrel. The fist fight is the book's alone and is left out.",
  },
  FLYINGCAR: {
    source: BOOK_2,
    note: "Book 2. Chapter 5 and the second film both have the closed barrier, the car, the newspaper, the tree, the wand and the detentions. That the film's paper names the two rests on their records.",
  },
  HOWLER: {
    source: ERROL,
    note: 'Book 2. Chapter 6 and the second film both have the owl, the red envelope and the threat to bring Ron home. The time of day differs and is left out.',
  },
  MANDRAKES: {
    source: POMONA_SPROUT,
    note: "Book 2. Chapter 6 and the second film both have the lesson, Hermione's answer and the earmuffs.",
  },
  HERBOLOGY: {
    source: JUSTIN_FINCH_FLETCHLEY,
    note: 'Book 2. Book only: his page cites chapter 6.',
  },
  PIXIES: {
    source: GILDEROY_LOCKHART,
    note: "Book 2. Chapter 6 and the second film both have the lesson with the pixies, Neville on the chandelier and the three left to clear up. The ink is the book's alone and is left out.",
  },
  WHISKY: {
    source: OGDEN,
    note: 'Book 2. Book only: chapter 6 has the test and the whisky.',
  },
  CAMERA: {
    source: COLIN_CREEVEY,
    note: 'Book 2. Book only as told: chapter 6 has the milkman father, the letter and the request. The film has Colin and his camera, but his family is not confirmed there.',
  },
  SLUGS: {
    source: BOOK_2,
    note: 'Book 2. Chapter 7 and the second film both have the two teams, the brooms, the insult and the slugs.',
  },
  FANMAIL: {
    source: VERONICA_SMETHLEY,
    note: 'Book 2. Book only for the names: chapter 7. The film has the detention and the voice, without these two.',
  },
  DEATHDAY: {
    source: NICHOLAS_DE_MIMSY_PORPINGTON,
    note: 'Book 2. Book only: chapter 8. The party was cut from the film.',
  },
  KWIKSPELL: {
    source: Z_NETTLES,
    note: "Book 2. Book only: chapter 8 has the letter, the two who recommend the course and Filch's embarrassment.",
  },
  HALLOWEEN: {
    source: BOOK_2,
    note: 'Book 2. Chapter 8 and the second film both have the voice, the water, the cat and the writing. Where Harry has just been differs and is left out.',
  },
  LEGEND: {
    source: CHAMBER_OF_SECRETS,
    note: 'Book 2. Chapter 9 and the second film both have the legend told in class. Binns tells it in the book and McGonagall in the film, so the story does not say who.',
  },
  BINNS: {
    source: CUTHBERT_BINNS,
    note: 'Book 2. Book only: chapter 9. In the film McGonagall tells the legend.',
  },
  PERMISSION: { source: IRMA_PINCE, note: 'Book 2. Book only: chapter 10.' },
  BONES: {
    source: BOOK_2,
    note: "Book 2. Chapter 10 and the second film both have the arm, the bones, the potion and Dobby's confession.",
  },
  COLIN: {
    source: COLIN_CREEVEY,
    note: 'Book 2. Chapter 10 and the second film both have Colin brought in and the camera that saved no picture; how it was ruined differs.',
  },
  DUEL: {
    source: BOOK_2,
    note: 'Book 2. Chapter 11 and the second film both have the club, Lockhart disarmed, the snake, Justin and Parseltongue.',
  },
  PAIRS: {
    source: S_FAWCETT,
    note: 'Book 2. Book only: chapter 11 has Millicent, Boot and Miss Fawcett at the club.',
  },
  RUMOUR: {
    source: ERNEST_MACMILLAN,
    note: 'Book 2. Book only: chapter 11 has the talk in the library. In the film Ernie does not speak.',
  },
  DOUBLE: {
    source: JUSTIN_FINCH_FLETCHLEY,
    note: 'Book 2. Chapter 11 and the second film both have the two victims together and Harry taken to the office.',
  },
  SINISTRA: {
    source: AURORA_SINISTRA,
    note: 'Book 2. Book only: chapter 11 has the two teachers carry Justin away.',
  },
  ASHES: {
    source: FAWKES,
    note: "Book 2. Chapter 12 and the second film both have the burning, the ashes, the loads, the tears and Dumbledore's question.",
  },
  POLYJUICE: {
    source: BOOK_2,
    note: "Book 2. Chapter 12 and the second film both have the potion, the two asleep, Draco's answer and the cat hair.",
  },
  VALENTINE: {
    source: GINEVRA_WEASLEY,
    note: 'Book 2. Book only: chapter 13.',
  },
  DIARY: {
    source: TOM_RIDDLE,
    note: 'Book 2. Chapter 13 and the second film both have the blank diary, the answers, the memory, Dippet and the accusation.',
  },
  PENELOPE: {
    source: PENELOPE_CLEARWATER,
    note: "Book 2. Book only: her page cites chapter 18 for the letters and the secret, and chapter 14 for the attack and Percy's distress. Her name is told only at the end.",
  },
  HERMIONE: {
    source: HERMIONE_GRANGER,
    note: 'Book 2. Chapter 14 and the second film both have the visit, the warning, the library and the mirror.',
  },
  ARREST: {
    source: BOOK_2,
    note: 'Book 2. Chapter 14 and the second film both have the arrest, the suspension, the cloak and the spiders.',
  },
  SPIDERS: {
    source: ARAGOG,
    note: "Book 2. Chapter 15 and the second film both have the walk, Aragog's account, the attack and the car.",
  },
  MOSAG: {
    source: MOSAG,
    note: 'Book 2. Book only: chapter 15 has the wife Hagrid found and the family.',
  },
  APOLOGY: {
    source: ERNEST_MACMILLAN,
    note: 'Book 2. Book only: chapter 15 has the apology in Herbology.',
  },
  PAGE: {
    source: SERPENT_OF_SLYTHERIN,
    note: 'Book 2. Chapter 16 and the second film both have the page, the Basilisk, the reflections and the word.',
  },
  MYRTLE: {
    source: MYRTLE_WARREN,
    note: 'Book 2. Chapter 16 and the second film both have Olive Hornby, the glasses, the voice, the eyes and the sink.',
  },
  TAKEN: {
    source: BOOK_2,
    note: 'Book 2. Chapter 16 and the second film both have the message, the decision and the two boys.',
  },
  FRAUD: {
    source: GILDEROY_LOCKHART,
    note: 'Book 2. Chapter 16 has the bags, the confession, the tunnel and the spell that backfires; the second film has the same. What the spell did to him is told a chapter later, so it is left out.',
  },
  HEIR: {
    source: TOM_RIDDLE,
    note: 'Book 2. Chapter 17 and the second film both have the memory, the possession and the letters in the air.',
  },
  NAME: { source: TOM_RIDDLE, note: 'Book 2. Book only: chapter 17.' },
  FANG34: {
    source: BOOK_2,
    note: 'Book 2. Chapter 17 and the second film both have the hat, the blinding, the sword, the tooth, the tears and the diary. The film destroys the diary before the tears and the book after them, so the story gives no order.',
  },
  FORGETS: {
    source: GILDEROY_LOCKHART,
    note: "Book 2. Chapter 17 and the second film both have his question and Ron's answer. The book tells it after the fight and the film before it.",
  },
  WAKES: {
    source: GINEVRA_WEASLEY,
    note: 'Book 2. Chapter 17 and the second film both have Riddle gone, Ginny awake and sorry, and the phoenix carrying them out. Filed with the last chapter, after the scene in which Riddle says who he is.',
  },
  SWORD: {
    source: GODRIC_GRYFFINDOR,
    note: 'Book 2. Chapter 18 and the second film both have the fear, the choices and the name on the sword.',
  },
  SOCK: {
    source: DOBBY,
    note: 'Book 2. Chapter 18 and the second film both have the diary returned with the sock, the freedom and Lucius thrown back. The room, and whether the sock is in the diary or around it, differ and are left out.',
  },
  RETURN: {
    source: RUBEUS_HAGRID,
    note: "Book 2. Chapter 18 and the second film both have the cure, the feast and Hagrid's return.",
  },
}
