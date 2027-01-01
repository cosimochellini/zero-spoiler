const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_3 = `${WIKI}Harry_Potter_and_the_Prisoner_of_Azkaban`
const ALBUS_DUMBLEDORE = `${WIKI}Albus_Dumbledore`
const ARTHUR_WEASLEY = `${WIKI}Arthur_Weasley`
const BATHILDA_BAGSHOT = `${WIKI}Bathilda_Bagshot`
const BILIUS = `${WIKI}Bilius`
const BINKY = `${WIKI}Binky`
const BOGGART = `${WIKI}Boggart`
const BUCKBEAK = `${WIKI}Buckbeak`
const CADOGAN = `${WIKI}Cadogan`
const CASSANDRA_VABLATSKY = `${WIKI}Cassandra_Vablatsky`
const CORNELIUS_FUDGE = `${WIKI}Cornelius_Fudge`
const CROOKSHANKS = `${WIKI}Crookshanks`
const DAVEY_GUDGEON = `${WIKI}Davey_Gudgeon`
const DEMENTOR_SEARCH_ON_THE_HOGWARTS_EXPRESS = `${WIKI}Dementor_search_on_the_Hogwarts_Express`
const DRACO_MALFOY = `${WIKI}Draco_Malfoy`
const FAT_LADY = `${WIKI}Fat_Lady`
const FLOREAN_FORTESCUE = `${WIKI}Florean_Fortescue`
const FUBSTER = `${WIKI}Fubster`
const GRYFFINDOR = 'Gryffindor_vs_'
const MATCH = '_Quidditch_match_'
const GRYFFINDOR_VS_HUFFLEPUFF_QUIDDITCH_MATCH_1993 = `${WIKI}${GRYFFINDOR}Hufflepuff${MATCH}(1993)`
const KNIGHT_BUS = `${WIKI}Knight_Bus`
const MARAUDER_S_MAP = `${WIKI}Marauder%27s_Map`
const MARJORIE_DURSLEY = `${WIKI}Marjorie_Dursley`
const MARSH = `${WIKI}Marsh`
const PERCY_WEASLEY = `${WIKI}Percy_Weasley`
const PETER_PETTIGREW = `${WIKI}Peter_Pettigrew`
const REMUS_LUPIN = `${WIKI}Remus_Lupin`
const RIPPER = `${WIKI}Ripper`
const ROSMERTA = `${WIKI}Rosmerta`
const SILVANUS_KETTLEBURN = `${WIKI}Silvanus_Kettleburn`
const MOTORBIKE = 'motorbike'
const SIRIUS_BLACK_S_MOTORBIKE = `${WIKI}Sirius_Black%27s_${MOTORBIKE}`
const SYBILL_TRELAWNEY = `${WIKI}Sybill_Trelawney`
const TOM = `${WIKI}Tom`
const TREVOR = `${WIKI}Trevor`
const VERNON_DURSLEY = `${WIKI}Vernon_Dursley`
const WENDELIN_THE_WEIRD = `${WIKI}Wendelin_the_Weird`

/** The page behind each scene up to chapter 45, and what it confirms. */
export const AZKABAN_EARLY_SCENES = {
  MOTORBIKE: {
    source: SIRIUS_BLACK_S_MOTORBIKE,
    note: "Book 1. Book only: the page of the motorbike quotes Hagrid's answer in book 1, chapter 1, and the page of Sirius Black cites that chapter for the plan to return it. The page of the first film says the film drops the question.",
  },
  WHELK: {
    source: MARJORIE_DURSLEY,
    note: "Book 1. Chapter 3 of book 1 and the first film both have the postcard with the whelk; the page of the Isle of Wight lists the film too. The place is left out. Harry's letter is only touched on: it has a story of its own.",
  },
  WELCOME: {
    source: TOM,
    note: "Book 1. Chapter 5 of book 1: his page quotes the greeting, the Hogwarts business and his surprise. The record already says that he greets Hagrid and recognises Harry in film 1 and episode 2. Quirrell's story has the handshakes and the teacher, so they are left out here.",
  },
  TEXTBOOK: {
    source: BATHILDA_BAGSHOT,
    note: "Book 1. Book only: her page cites book 1, chapter 5, for her History of Magic on the list. Another story of the same chapter tells Miranda Goshawk's book of spells.",
  },
  TOAD: {
    source: TREVOR,
    note: "Book 1. Chapter 6 of book 1, the first film and episode 2, as the record says. The same search is told from Hermione's side and from Neville's in the students' chronicle; this one adds the question to Harry and Ron.",
  },
  FLAMES: {
    source: WENDELIN_THE_WEIRD,
    note: "Book 3. Book only: her page quotes the passage of chapter 1 and names Bathilda's book and Harry's essay.",
  },
  EGYPT: {
    source: ARTHUR_WEASLEY,
    note: 'Book 3. Book only for the letter and the wand: chapter 1. In the film Harry hears of Egypt later, at the pub. The rat in the photograph is left out.',
  },
  KENNELS: {
    source: FUBSTER,
    note: 'Book 3. Book only: his page cites chapter 2 for the dogs, the retirement and the puppy, and quotes Marge.',
  },
  FORM: {
    source: VERNON_DURSLEY,
    note: 'Book 3. Chapter 2 and the third film both have the request, the condition, the invented school and the form left unsigned. In the book Harry asks before Marge arrives and in the film after, so the order is not told.',
  },
  INFLATED: {
    source: MARJORIE_DURSLEY,
    note: "Book 3. Chapter 2 and the third film both have the drink, the insults to both parents, the swelling and Harry's flight. A week in the book and one day in the film: no length is given. In the book she stays under the ceiling and in the film she goes out of the window, so only the floating is told.",
  },
  RIPPERLEG: {
    source: RIPPER,
    note: 'Book 3. Chapter 2 and the third film both have the baby talk, the drink and the bite. It is tea from her saucer in the book and brandy in the film, so the drink is not named.',
  },
  MARSH: {
    source: MARSH,
    note: "Book 3. Book only: her page cites chapter 3, and Ernie's page quotes his order to wake her. The beds are on the page of the Knight Bus.",
  },
  NIGHTRIDE: {
    source: KNIGHT_BUS,
    note: "Book 3. Chapter 3 and the third film both have the bus, the conductor's speech, the speed, the talk about Black and the pub. The film's talking head and the false name Harry gives in the book are left out.",
  },
  BREAKOUT: {
    source: BOOK_3,
    note: "Book 3. Chapter 3 and the third film both have the escape, the newspaper, the fame as Voldemort's follower and the murder. What people say is kept as what they say, so it holds at the end. Nobody had escaped: also said by Ron in the film. In the book Harry has already seen his face on the Muggle news without knowing who he is.",
  },
  NOPUNISH: {
    source: CORNELIUS_FUDGE,
    note: 'Book 3. Chapter 3 and the third film both have the Minister at the pub, no expulsion and the line about Azkaban, which is paraphrased. The repair of Marge is told differently in the two and is left out.',
  },
  ROOM: {
    source: TOM,
    note: "Book 3. Chapter 3 and the third film both have the room, Hedwig and Tom's remark. The owl comes five minutes after Harry in the book and five before in the film, so the story only says five minutes apart.",
  },
  SUNDAES: {
    source: FLOREAN_FORTESCUE,
    note: 'Book 3. Book only: his page quotes the passage of chapter 4.',
  },
  FOGGING: {
    source: CASSANDRA_VABLATSKY,
    note: "Book 3. Book only: her page cites chapter 4 for the textbook. Trelawney's page says Harry chose the subject because Ron had.",
  },
  MENAGERIE: {
    source: CROOKSHANKS,
    note: "Book 3. Book only: his page cites chapter 4 for the jump, the chase and the seller's words. In the film Hermione already has him. The seller is unnamed and is left out.",
  },
  CATANDRAT: {
    source: CROOKSHANKS,
    note: "Book 3. Chapter 4 and the third film both have the chase and the quarrel; the film's quarrel at the pub is quoted on its quotations page. Only the scene is told, with no reason for the cat's interest.",
  },
  SLEEPER: {
    source: REMUS_LUPIN,
    note: 'Book 3. Chapter 5 and the third film both have the full train, the name on the case, the spell, the chocolate and the explanation.',
  },
  TRAIN: {
    source: DEMENTOR_SEARCH_ON_THE_HOGWARTS_EXPRESS,
    note: "Book 3. Chapter 5 and the third film both have the stop, the dark, the cold, the search for Black and Harry's faint. Ginny and Neville are there only in the book and are left out, and so is the scream Harry hears.",
  },
  PROMISE: {
    source: ARTHUR_WEASLEY,
    note: 'Book 3. Chapter 5 has the promise on the platform, after the talk Harry overhears in chapter 4; in the film Arthur says it all at the pub. The place is left out. What the Ministry believes is told as a belief.',
  },
  FEAST: {
    source: ALBUS_DUMBLEDORE,
    note: 'Book 3. Chapter 5 and the third film both have the speech, the two teachers and the Dementors; the warning is quoted from the film and paraphrased.',
  },
  RETIRED: {
    source: SILVANUS_KETTLEBURN,
    note: "Book 3. Chapter 5 and, as the record says, the same speech in the third film. The record's log already has the reason he gives; the story adds who takes his place.",
  },
  TEALEAVES: {
    source: SYBILL_TRELAWNEY,
    note: 'Book 3. Chapter 6 and the third film both have the lesson, the tea and the Grim; who explains the word changes between the two, so it is not said.',
  },
  QUEST: {
    source: CADOGAN,
    note: 'Book 3. Book only: his page cites chapter 6 for the challenge, the directions and the ladies in crinolines. The film cut him.',
  },
  UNCLEBILIUS: {
    source: BILIUS,
    note: 'Book 3. Book only: his page cites chapter 6 for the sighting and the death a day later.',
  },
  BOWING: {
    source: BUCKBEAK,
    note: 'Book 3. Chapter 6 and the third film both have the bows and the ride; once round the paddock in the book and over the lake in the film, so the route is not told. The attack is in the story of Hagrid and Draco.',
  },
  LESSON: {
    source: DRACO_MALFOY,
    note: 'Book 3. Chapter 6 and the third film both have the lesson, the insult, the wound and the cries. How bad the wound is differs, and is not told.',
  },
  TADPOLE: {
    source: TREVOR,
    note: 'Book 3. Book only: the pages of Trevor and Neville cite chapter 7. The film has no Potions lesson.',
  },
  BOGGART: {
    source: BOGGART,
    note: "Book 3. Chapter 7 and the third film both have the wardrobe, Neville, Snape in the grandmother's clothes and Lupin stepping in. What the Boggart turns into for Lupin is left out, because it gives away what is told at 52.",
  },
  BINKYDIES: {
    source: BINKY,
    note: "Book 3. Book only: chapter 8, with the prediction of chapter 6. The pages of Binky and Lavender have both dates, Parvati's words and Hermione's objection.",
  },
  SLASHED: {
    source: FAT_LADY,
    note: 'Book 3. Chapter 8 and the third film both have the slashed canvas, the search, the other painting and the name. Peeves says who did it in the book and she does in the film, so the story does not say who tells it. In the book she is found in chapter 9, but chapter 8 has her seen running through another picture.',
  },
  SUBSTITUTE: {
    source: BOOK_3,
    note: "Book 3. Chapter 9 and the third film both have the substitute, the chapter weeks ahead, the insult, the five points and the essay. The subject of the lesson is left out on purpose: next to Lupin's absence it would give away what is told at 52.",
  },
  GREATHALL: {
    source: BOOK_3,
    note: "Book 3. Chapter 9 and the third film both have the night, the search and the talk between the two. In the film Snape's doubt is about the choice of a teacher; no name is given here.",
  },
  BODYGUARD: {
    source: PERCY_WEASLEY,
    note: "Book 3. Book only: chapter 9. His page has the night in charge, the Fat Lady's page quotes his question, and the plot of the chapter has his mother's orders and the guard dog.",
  },
  PASSWORDS: {
    source: CADOGAN,
    note: 'Book 3. Book only: his page and the plot of the book cite chapter 9. The film cut the scene.',
  },
  FAIRPLAY: {
    source: GRYFFINDOR_VS_HUFFLEPUFF_QUIDDITCH_MATCH_1993,
    note: 'Book 3. Book only: chapter 9. In the film the Hufflepuff Seeker is struck by lightning and has no name.',
  },
  FALL: {
    source: BOOK_3,
    note: "Book 3. Chapter 9 and the third film both have the storm, the Dementors, the fall, Dumbledore's spell and the broom in the Willow. Who wins is told only by the book.",
  },
  EYE: {
    source: DAVEY_GUDGEON,
    note: 'Book 3. Book only: his page quotes Lupin in chapter 10.',
  },
  MAP: {
    source: MARAUDER_S_MAP,
    note: 'Book 3. Chapter 10 and the third film both have the gift, what the map shows and the passage. Who made it is not told before 52, and never in the film, so it is not mentioned.',
  },
  PARLOUR: {
    source: ROSMERTA,
    note: "Book 3. Chapter 10 and the third film both have the landlady's complaint, the hiding place, the accusation and the godfather. It is told as what the two believe, because it proves false at 54. Flitwick and Hagrid are there only in the book.",
  },
  FINGER: {
    source: PETER_PETTIGREW,
    note: "Book 3. Chapter 10 and the third film both have the boy who followed the other two, the meeting with Black and the finger. In the film the meeting comes before the Potters' death, so the order is not told. That Black killed him is given as what the Minister says, because it proves false at 54.",
  },
  OVERHEARD: {
    source: BOOK_3,
    note: 'Book 3. Chapter 10 and the third film both have Harry hidden and the news; the film has the vow right after, and the page of Fudge has the wish for revenge in the book. Under a table in the book and under the cloak in the film: how he hides is not said.',
  },
  SECRETKEEPER: {
    source: BOOK_3,
    note: 'Book 3. Book only: the talk in chapter 10. All of it stays true after 54, where the book adds that the friend was changed at the last moment. That change has its own story, and this one does not say who kept the secret in the end.',
  },
}
