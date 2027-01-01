const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_4 = `${WIKI}Harry_Potter_and_the_Goblet_of_Fire`
const ALASTOR_MOODY = `${WIKI}Alastor_Moody`
const BARTEMIUS_CROUCH_JUNIOR = `${WIKI}Bartemius_Crouch_Junior`
const OWN = '%27s_'
const BARTEMIUS_CROUCH_JUNIOR_S_MOTHER = `${WIKI}Bartemius_Crouch_Junior${OWN}mother`
const BARTEMIUS_CROUCH_SENIOR = `${WIKI}Bartemius_Crouch_Senior`
const BERTHA_JORKINS = `${WIKI}Bertha_Jorkins`
const CEDRIC_DIGGORY_S_MOTHER = `${WIKI}Cedric_Diggory${OWN}mother`
const DUEL_IN_LITTLE_HANGLETON = `${WIKI}Duel_in_Little_Hangleton`
const FAWKES = `${WIKI}Fawkes`
const IGOR_KARKAROFF = `${WIKI}Igor_Karkaroff`
const LUDOVIC_BAGMAN = `${WIKI}Ludovic_Bagman`
const MEMORIAL_FEAST_TO_CEDRIC_DIGGORY = `${WIKI}Memorial_feast_to_Cedric_Diggory`
const RITA_SKEETER = `${WIKI}Rita_Skeeter`
const WALDEN_MACNAIR = `${WIKI}Walden_Macnair`
const WINKY = `${WIKI}Winky`

/** The page behind each of these scenes, and what it confirms. */
export const GOBLET_ENDING_MORE_NOTES = {
  WAYSIDEINN: {
    source: BERTHA_JORKINS,
    note: 'Book 4. Book only: chapter 33. Bertha is not in the film. Who the Death Eater is, and who cast the Memory Charm, are kept for 92.',
  },
  THREADOFLIGHT: {
    source: DUEL_IN_LITTLE_HANGLETON,
    note: 'Book 4. Chapter 34 and the fourth film both have the bow, the curse, the gravestone, the joined wands and the escape. He resists the Imperius Curse only in the book.',
  },
  SHADOWS: {
    source: DUEL_IN_LITTLE_HANGLETON,
    note: "Book 4. Chapter 34 and the fourth film both have the four echoes, the plan, Cedric's request and the diversion. A fifth, Bertha, is only in the book and has a story of her own. Who tells Harry to let go differs, and is not told. They are called shadows, never ghosts.",
  },
  DONTLETGO: {
    source: BERTHA_JORKINS,
    note: 'Book 4. Book only: chapter 34, with her words on her page. The film has no Bertha.',
  },
  HOMECOMING: {
    source: BOOK_4,
    note: 'Book 4. Chapter 35 and the fourth film both have the return, Fudge, the words to Dumbledore and the father who is there. Amos pushing through the crowd and his cries are only in the film, and are left out.',
  },
  WRONGMOODY: {
    source: BARTEMIUS_CROUCH_JUNIOR,
    note: 'Book 4. Chapter 35 and the fourth film both have the office, the confession, the rescue, the truth potion and the change. The potion comes before the change in the film and after it in the book; the order of the two sentences claims nothing.',
  },
  TRUNK: {
    source: ALASTOR_MOODY,
    note: 'Book 4. Chapter 35 and the fourth film both have the trunk, the missing leg and eye, the flask and the Polyjuice Potion. He is asleep in the book and awake in the film, and that his hair was needed is told only in the book.',
  },
  HIDDENHELP: {
    source: BARTEMIUS_CROUCH_JUNIOR,
    note: "Book 4. Chapter 35 and the fourth film both have all four. In the book the plan with Neville's book fails, because Harry never asks him, and Dobby brings the plant; the story only says that Neville was given the book.",
  },
  FATHERANDSON: {
    source: BARTEMIUS_CROUCH_SENIOR,
    note: 'Book 4. Chapter 35 and the fourth film both have the murder by the son in disguise. His body is found in the forest in the film and turned into a bone in the book: neither is told, nor why he was killed, which differs too.',
  },
  TRADEPLACES: {
    source: BARTEMIUS_CROUCH_JUNIOR_S_MOTHER,
    note: 'Book 4. Book only: chapter 35. The film does not explain how the son got out.',
  },
  ELFSECRET: {
    source: WINKY,
    note: 'Book 4. Book only: chapter 35. Winky is not in the film.',
  },
  MEMORYCHARM: {
    source: BERTHA_JORKINS,
    note: 'Book 4. Book only: chapter 35. Bertha is not in the film.',
  },
  RANAWAY: {
    source: IGOR_KARKAROFF,
    note: 'Book 4. Book only: chapter 35. The film does not say what becomes of him.',
  },
  OVERHEARDPLANT: {
    source: BOOK_4,
    note: 'Book 4. Book only: chapter 35. In the film Neville finds the plant, and there is no Dobby.',
  },
  SOULTAKEN: {
    source: BARTEMIUS_CROUCH_JUNIOR,
    note: 'Book 4. Book only: chapter 36. The film last shows him under guard.',
  },
  PARTING: {
    source: BOOK_4,
    note: 'Book 4. Book only: chapter 36. The film leaves the scene out.',
  },
  NAMESREFUSED: {
    source: WALDEN_MACNAIR,
    note: 'Book 4. Book only: chapter 36, with the objection about Macnair on his page. The film has no such scene.',
  },
  SAMEFEATHER: {
    source: FAWKES,
    note: "Book 4. Book only: chapter 36, with the tears on Fawkes's page. The film does not explain the joined wands.",
  },
  TRUCE: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 36, with Ron's part on Molly's page. Who the old friends are is left out.",
  },
  TELLARTHUR: { source: BOOK_4, note: 'Book 4. Book only: chapter 36.' },
  COMFORT: { source: WINKY, note: 'Book 4. Book only: chapter 36.' },
  REMEMBER: {
    source: MEMORIAL_FEAST_TO_CEDRIC_DIGGORY,
    note: "Book 4. Chapter 37 and the fourth film both have the speech, the Ministry's wish, the murder, the insult and the friendship between the schools; the words are paraphrased. What he says about Harry is only in the book.",
  },
  GOODBYES: {
    source: BOOK_4,
    note: "Book 4. Chapter 37 and the fourth film both have the departure and the two goodbyes. Krum's talk with Harry and the autograph are only in the book, and Fleur's kiss for Ron only in the film.",
  },
  KEEPIT: {
    source: CEDRIC_DIGGORY_S_MOTHER,
    note: 'Book 4. Book only: chapter 37, with the words on her page. The film leaves the meeting out.',
  },
  JOKEGOLD: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 37, with Harry's words in the book's quotations. The film has no prize money.",
  },
  LUDORUNS: {
    source: LUDOVIC_BAGMAN,
    note: 'Book 4. Book only: chapter 37, told by the twins on the train. Ludo is not in the film.',
  },
  JARREDBEETLE: {
    source: RITA_SKEETER,
    note: 'Book 4. Book only: chapter 37. The film does not mention the beetle.',
  },
  REALMOODY: {
    source: ALASTOR_MOODY,
    note: 'Book 4. Book only: chapter 37 has him at the staff table; the attack is told at 92. The film does not show him after the trunk.',
  },
  SECRETJOB: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 37, with his words in the book's quotations. What the job is stays secret here.",
  },
  TRAINHEXES: {
    source: BOOK_4,
    note: 'Book 4. Book only: chapter 37. The train ride is not in the film.',
  },
}
