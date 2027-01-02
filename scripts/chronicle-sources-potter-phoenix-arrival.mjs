const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_5 = `${WIKI}Harry_Potter_and_the_Order_of_the_Phoenix`
const ALPHARD_BLACK = `${WIKI}Alphard_Black`
const ANCIENT_PURPLE_ROBES = `${WIKI}Ancient_purple_robes`
const ANDROMEDA_TONKS = `${WIKI}Andromeda_Tonks`
const ARABELLA_FIGG = `${WIKI}Arabella_Figg`
const AUGUSTA_LONGBOTTOM = `${WIKI}Augusta_Longbottom`
const BLACK_QUILL = `${WIKI}Black_Quill`
const BLACK_FAMILY_TAPESTRY = `${WIKI}Black_family_tapestry`
const BOB = `${WIKI}Bob`
const BOGGART = `${WIKI}Boggart`
const COURT_SCRIBE = `${WIKI}Court_Scribe`
const DISCIPLINARY_HEARING_OF_HARRY_POTTER = `${WIKI}Disciplinary_hearing_of_Harry_Potter`
const DOLORES_UMBRIDGE = `${WIKI}Dolores_Umbridge`
const DORIS_PURKISS = `${WIKI}Doris_Purkiss`
const DOXYCIDE = `${WIKI}Doxycide`
const ELLADORA_BLACK = `${WIKI}Elladora_Black`
const EUAN_ABERCROMBIE = `${WIKI}Euan_Abercrombie`
const GIDEON_PREWETT = `${WIKI}Gideon_Prewett`
const KENNETH_TOWLER = `${WIKI}Kenneth_Towler`
const KREACHER = `${WIKI}Kreacher`
const LACHLAN_THE_LANKY = `${WIKI}Lachlan_the_Lanky`
const LUNA_LOVEGOOD = `${WIKI}Luna_Lovegood`
const MIMBULUS_MIMBLETONIA = `${WIKI}Mimbulus_mimbletonia`
const NYMPHADORA_TONKS = `${WIKI}Nymphadora_Tonks`
const ORDER_OF_THE_PHOENIX_PHOTOGRAPH = `${WIKI}Order_of_the_Phoenix_photograph`
const PERKINS = `${WIKI}Perkins`
const PREFECT = `${WIKI}Prefect`
const RABASTAN_LESTRANGE = `${WIKI}Rabastan_Lestrange`
const SEAMUS_FINNIGAN = `${WIKI}Seamus_Finnigan`
const SIRIUS_BLACK = `${WIKI}Sirius_Black`
const SKIVING_SNACKBOX = `${WIKI}Skiving_Snackbox`
const THE_DREAM_ORACLE = `${WIKI}The_Dream_Oracle`
const VICKY_FROBISHER = `${WIKI}Vicky_Frobisher`
const WILBERT_SLINKHARD = `${WIKI}Wilbert_Slinkhard`
const WILHELMINA_GRUBBLY_PLANK = `${WIKI}Wilhelmina_Grubbly-Plank`

/** The page behind each of these scenes, and what it confirms. */
export const PHOENIX_ARRIVAL_NOTES = {
  PH1_MUTTERING: {
    source: KREACHER,
    note: 'Book 5. Chapter 100 (book 5, chapter 6) and film 5, where he speaks to the portrait and mutters about the guests. What he calls Hermione is quoted only from the book and left out. His later part is only in the book and not hinted at.',
  },
  PH1_FAMILYTREE: {
    source: BLACK_FAMILY_TAPESTRY,
    note: 'Book 5. Chapter 100 (book 5, chapter 6) and film 5, which sets the talk at Christmas: the text gives no date. The escape from Azkaban (119) is not mentioned, nor the age at which he left home, which only the book tells.',
  },
  PH1_MARRIEDOUT: {
    source: ANDROMEDA_TONKS,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): the pages of both and the plot. Book only: the film has her name at most on the prop. The sisters are left without names here; later books are not touched.',
  },
  PH1_UNCLEGOLD: {
    source: ALPHARD_BLACK,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): his page quotes Sirius, and the plot has the flight at sixteen. Book only.',
  },
  PH1_YOUNGERBROTHER: {
    source: BOOK_5,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): the plot and the two quotes of Sirius. Book only. Told as Sirius’s own account, with nothing added; the brother’s page is not cited because it tells later books.',
  },
  PH1_BLACKAUNTS: {
    source: ELLADORA_BLACK,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): the pages of the two and of the family’s elves, which quote Sirius. Book only.',
  },
  PH1_THREELESTRANGES: {
    source: RABASTAN_LESTRANGE,
    note: 'Book 5. Chapter 100 (book 5, chapter 6) for the first names and the tie; the crime and the trial are in book 4 (87). Book only. What happens to them from 119 on, and St Mungo’s, are left out.',
  },
  PH1_DOXYWAR: {
    source: DOXYCIDE,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): the pages of the potion and of the house, and the plot. Book only: the film leaves the cleaning out. Nothing is said of the objects found in the cabinets.',
  },
  PH1_PURPLEROBES: {
    source: ANCIENT_PURPLE_ROBES,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): the page of the robes names Ron, and Mundungus’s page has the cauldrons. Book only.',
  },
  PH1_SICKSWEETS: {
    source: SKIVING_SNACKBOX,
    note: 'Book 5. Chapter 100 (book 5, chapter 6): the page quotes the twins’ explanation, and the plot has Harry’s money and the mother kept in the dark. Book only.',
  },
  PH1_LIFTBOX: {
    source: BOB,
    note: 'Book 5. Chapter 101 (book 5, chapter 7) and film 5, where he carries the same chicken. What Bob says about a forbidden breed is quoted only from the book and left out.',
  },
  PH1_FRONTDESK: {
    source: BOOK_5,
    note: 'Book 5. Chapter 101 (book 5, chapter 7): his page has the robes, the checks, the scar and Arthur’s haste. Book only. His surname opens at 108, so his own page is not cited, and the arrest he makes is left out.',
  },
  PH1_COURTROOMTEN: {
    source: PERKINS,
    note: 'Book 5. Chapter 101 (book 5, chapter 7): the page quotes Perkins, and the plot has the race. Book only: in the film Kingsley brings the news, and they are in time.',
  },
  PH1_QUESTIONS: {
    source: NYMPHADORA_TONKS,
    note: 'Book 5. Chapter 101 (book 5, chapter 7): her page and the filed record have the questions. Book only. His first name and post are not given by this story and are left out. Losing the job is the plot’s word at chapter 99.',
  },
  PH1_HEARING: {
    source: DISCIPLINARY_HEARING_OF_HARRY_POTTER,
    note: 'Book 5. Chapter 102 (book 5, chapter 8) and film 5, which quotes the hearing. The order of the votes differs, and is not given. Why Dumbledore does not look at Harry is left out.',
  },
  PH1_OLDWITNESS: {
    source: ARABELLA_FIGG,
    note: 'Book 5. Chapter 102 (book 5, chapter 8) and film 5, which quotes her answers. That she is a Squib, and whether she really saw them, are only in the book and left out.',
  },
  PH1_SWEETVOICE: {
    source: DOLORES_UMBRIDGE,
    note: 'Book 5. Chapter 102 (book 5, chapter 8) and film 5, which quote her question and show her vote. Only what is said aloud is told, with no comment: what the book reveals at 126 must not be felt here.',
  },
  PH1_SCRIBE: {
    source: COURT_SCRIBE,
    note: 'Book 5. Chapter 102 (book 5, chapter 8): the page of the hearing and the plot; the walk past them opens the next chapter in the plot’s summary. Book only: in the film he stands beside Fudge, with no explanation.',
  },
  PH1_OLDPHOTO: {
    source: ORDER_OF_THE_PHOENIX_PHOTOGRAPH,
    note: 'Book 5. Chapter 103 (book 5, chapter 9) and film 5. In the book Moody shows it at Grimmauld Place, in the film Sirius at King’s Cross: the text does not say who or where. The hospital (117) is left out.',
  },
  PH1_BROTHERS: {
    source: GIDEON_PREWETT,
    note: 'Book 5. Chapter 103 (book 5, chapter 9): both pages quote Moody on the five Death Eaters. Book only. Their tie to another family is not told by this story and is left out.',
  },
  PH1_FACES: {
    source: ORDER_OF_THE_PHOENIX_PHOTOGRAPH,
    note: 'Book 5. Chapter 103 (book 5, chapter 9): the page of the photograph and those of the four. Book only: in the film Sirius shows it and names only three people.',
  },
  PH1_BADGES: {
    source: PREFECT,
    note: 'Book 5. Chapter 103 (book 5, chapter 9): the plot has the badges, the broom, Harry’s resentment and what Sirius tells him. Book only: the film cut it.',
  },
  PH1_WORSTFEAR: {
    source: BOGGART,
    note: 'Book 5. Chapter 103 (book 5, chapter 9): the pages of the Boggart and of Molly, and the plot. Book only: the film has no such scene.',
  },
  PH1_SINGERSTORY: {
    source: DORIS_PURKISS,
    note: 'Book 5. Chapter 104 (book 5, chapter 10): the pages of the two and of the magazine. Book only.',
  },
  PH1_UPSIDEDOWN: {
    source: LUNA_LOVEGOOD,
    note: 'Book 5. Chapter 104 (book 5, chapter 10) and film 5. They meet on the train in the book, by the carriage in the film: “on the way” covers both. The animals have no name here (115), and why only some see them is not said.',
  },
  PH1_STINKSAP: {
    source: MIMBULUS_MIMBLETONIA,
    note: 'Book 5. Chapter 104 (book 5, chapter 10): the pages of the plant and of Neville. Book only. Cho finding Harry covered in it is on her page.',
  },
  PH1_BLACKDOG: {
    source: SIRIUS_BLACK,
    note: 'Book 5. Chapter 104 (book 5, chapter 10): the plot and the pages of Tonks and Molly. Book only: the library does not show that the film tells the same.',
  },
  PH1_PREFECTS: {
    source: PREFECT,
    note: 'Book 5. Chapter 104 (book 5, chapter 10): the pages of the prefects and of 1995, and the plot. Book only: nobody is a prefect in the film.',
  },
  PH1_FIRSTANDLAST: {
    source: EUAN_ABERCROMBIE,
    note: 'Book 5. Chapter 105 (book 5, chapter 11): the pages of the two children and the plot for the warning. Book only: the Hat is not in the film.',
  },
  PH1_WELCOMESPEECH: {
    source: DOLORES_UMBRIDGE,
    note: 'Book 5. Chapter 105 (book 5, chapter 11) and film 5, which quotes the speech. That she interrupts Dumbledore is sure only for the book and left out; so is what Hermione understands.',
  },
  PH1_ROOMMATES: {
    source: SEAMUS_FINNIGAN,
    note: 'Book 5. Chapter 105 (book 5, chapter 11) and film 5, which quotes the quarrel. Dormitory in the book, common room in the film: the text does not say. That Seamus changes his mind comes later.',
  },
  PH1_CANCELLED: {
    source: AUGUSTA_LONGBOTTOM,
    note: 'Book 5. Chapter 105 (book 5, chapter 11): her page quotes Neville, and the plot has Dean’s answer. Book only. Her name is not used; the hospital (117) is not touched.',
  },
  PH1_EXAMNERVES: {
    source: KENNETH_TOWLER,
    note: 'Book 5. Chapter 106 (book 5, chapter 12): the pages of the two and the filed records, which quote the twins. Book only.',
  },
  PH1_NOSPELLS: {
    source: DOLORES_UMBRIDGE,
    note: 'Book 5. Chapter 106 (book 5, chapter 12) and film 5, which quotes the lesson. The book has two different titles in the two versions, so it has none here; the note to McGonagall is only in the book.',
  },
  PH1_SLINKHARD: {
    source: WILBERT_SLINKHARD,
    note: 'Book 5. Chapter 106 (book 5, chapter 12): his page has the approval, his views and the silent reading. Book only: the film uses another textbook. What he says about counter-jinxes comes at 109 and is left out.',
  },
  PH1_DREAMBOOK: {
    source: THE_DREAM_ORACLE,
    note: 'Book 5. Chapter 106 (book 5, chapter 12): the page of the book quotes the teacher and has the copies on the tables. The month of dream diary is on the page of dream interpretation. Book only.',
  },
  PH1_MUSTNOTLIE: {
    source: BLACK_QUILL,
    note: 'Book 5. Chapter 107 (book 5, chapter 13) and film 5. The book has a week of evenings, the film one: the text tells a single one. Which hand is not said, since it differs.',
  },
  PH1_KEEPERTRIAL: {
    source: VICKY_FROBISHER,
    note: 'Book 5. Chapter 107 (book 5, chapter 13): the pages of the three. Book only: there is no Quidditch in the film.',
  },
  PH1_HIDINGPLACE: {
    source: LACHLAN_THE_LANKY,
    note: 'Book 5. Chapter 107 (book 5, chapter 13): the page of the statue and the plot. Book only.',
  },
  PH1_TESTERS: {
    source: SKIVING_SNACKBOX,
    note: 'Book 5. Chapter 107 (book 5, chapter 13): the page of the sweets has the payment, the three boys, and the threat. Book only.',
  },
  PH1_HAGRIDGONE: {
    source: WILHELMINA_GRUBBLY_PLANK,
    note: 'Book 5. Chapter 107 (book 5, chapter 13): her page has the Bowtruckles and the brusque answer, and the plot has Draco’s words. Book only. Where Hagrid is comes at 114 and is not hinted at.',
  },
}
