const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_5 = `${WIKI}Harry_Potter_and_the_Order_of_the_Phoenix`
const ALBUS_DUMBLEDORE = `${WIKI}Albus_Dumbledore`
const AUGUSTUS_ROOKWOOD = `${WIKI}Augustus_Rookwood`
const BELLATRIX_LESTRANGE = `${WIKI}Bellatrix_Lestrange`
const BRODERICK_BODE = `${WIKI}Broderick_Bode`
const CHAMBERS = `${WIKI}Chambers`
const DAWLISH = `${WIKI}Dawlish`
const DOBBY = `${WIKI}Dobby`
const DRACO_MALFOY = `${WIKI}Draco_Malfoy`
const EDDIE_CARMICHAEL = `${WIKI}Eddie_Carmichael`
const DECREE = 'Educational_Decree_Number_'
const EDUCATIONAL_DECREE_NUMBER_TWENTY_SEVEN = `${WIKI}${DECREE}Twenty-Seven`
const FILIUS_FLITWICK = `${WIKI}Filius_Flitwick`
const FIRENZE = `${WIKI}Firenze`
const FRED_WEASLEY = `${WIKI}Fred_Weasley`
const GRAWP = `${WIKI}Grawp`
const GRISELDA_MARCHBANKS = `${WIKI}Griselda_Marchbanks`
const HARRY_POTTER = `${WIKI}Harry_Potter`
const LEE_JORDAN = `${WIKI}Lee_Jordan`
const LILY_J_POTTER = `${WIKI}Lily_J._Potter`
const OWN = '%27s_'
const MADAM_PUDDIFOOT_S_TEA_SHOP = `${WIKI}Madam_Puddifoot${OWN}Tea_Shop`
const MARIETTA_EDGECOMBE = `${WIKI}Marietta_Edgecombe`
const MONTAGUE = `${WIKI}Montague`
const ORDINARY_WIZARDING_LEVEL = `${WIKI}Ordinary_Wizarding_Level`
const PATRONUS_CHARM = `${WIKI}Patronus_Charm`
const PEEVES = `${WIKI}Peeves`
const PIERRE_BONACCORD = `${WIKI}Pierre_Bonaccord`
const REMUS_LUPIN = `${WIKI}Remus_Lupin`
const RITA_SKEETER = `${WIKI}Rita_Skeeter`
const SEAMUS_FINNIGAN = `${WIKI}Seamus_Finnigan`
const SEVERUS_SNAPE = `${WIKI}Severus_Snape`
const STEBBINS_1970S_HOGWARTS_STUDENT = `${WIKI}Stebbins_(1970s_Hogwarts_student)`
const SUMMERBY = `${WIKI}Summerby`
const SYBILL_TRELAWNEY = `${WIKI}Sybill_Trelawney`
const THEODORE_NOTT = `${WIKI}Theodore_Nott`
const TOFTY = `${WIKI}Tofty`
const WEASLEY_IS_OUR_KING = `${WIKI}Weasley_Is_Our_King`
const WILLY_WIDDERSHINS = `${WIKI}Willy_Widdershins`

/** The page behind each of these scenes, and what it confirms. */
export const PHOENIX_SPRING_NOTES = {
  PH3_ESCAPE: {
    source: BELLATRIX_LESTRANGE,
    note: 'Book 5. Chapter 119 (book 5, chapter 25) and film 5 both have the ten, Bellatrix and the newspaper. The film shows the escape, the book only reads of it. Who the Ministry blames is left out: not found for the film.',
  },
  PH3_POTPLANT: {
    source: BRODERICK_BODE,
    note: 'Book 5. Book only: chapter 25 (119), with the plant of chapter 23. The film has no hospital. The sender and the reason are not told.',
  },
  PH3_TEASHOP: {
    source: MADAM_PUDDIFOOT_S_TEA_SHOP,
    note: 'Book 5. Book only: chapter 25 (119). The pages of the shop, of Cho and of Roger have the cherubs, the coffee, the kissing and the tears. The film leaves the date out.',
  },
  PH3_UNPAID: {
    source: RITA_SKEETER,
    note: 'Book 5. Book only: chapter 25 (119), on her page. Her secret is that of chapter 94. Rita is not in the film.',
  },
  PH3_SORRY: {
    source: SEAMUS_FINNIGAN,
    note: 'Book 5. Chapter 26 (120) and film 5 both have the apology. What convinces him differs: the interview in the book, the news of the escape in the film. So the text only says that he reads.',
  },
  PH3_BANNED: {
    source: EDUCATIONAL_DECREE_NUMBER_TWENTY_SEVEN,
    note: 'Book 5. Book only: chapter 26 (120). The pages of the decree, of the magazine and of Flitwick have the letters, the ban and the sugar mice.',
  },
  PH3_FOURSONS: {
    source: THEODORE_NOTT,
    note: 'Book 5. Book only: chapter 26 (120), which gives his first name. His page has the library, the whisper and the four fathers.',
  },
  PH3_BADADVICE: {
    source: AUGUSTUS_ROOKWOOD,
    note: 'Book 5. Book only: chapter 26 (120). The dialogue on his page and the page of Bode have the advice and the wasted months. What Voldemort wants is not named before 129.',
  },
  PH3_SNEEZE: {
    source: SUMMERBY,
    note: 'Book 5. Book only: chapter 26 (120). The pages of Summerby, Kirke and Zacharias have the sneeze, the fall and the ten points. No Quidditch in the film.',
  },
  PH3_TEARSINHALL: {
    source: SYBILL_TRELAWNEY,
    note: 'Book 5. Chapter 26 (120) and film 5 have the same scene, with the same words of Dumbledore. The hall, the sherry and the new teacher are only in the book. That she gets her post back is left out.',
  },
  PH3_FORESTROOM: {
    source: FIRENZE,
    note: 'Book 5. Book only: chapters 26 and 27, all told by 121. His page has the lesson, the dialogue with Parvati and the exile. The fight with the herd is told at 124 and is left out.',
  },
  PH3_SWANOTTER: {
    source: PATRONUS_CHARM,
    note: 'Book 5. Book only as told: chapter 27 (121). The film has a Patronus lesson earlier in the year and no Seamus there. The pages of the spell, of Cho and of Hermione have the two animals.',
  },
  PH3_DOBBYWARNS: {
    source: DOBBY,
    note: "Book 5. Book only: chapter 27 (121). His page and the book's have the warning, the order and the capture. Dobby is not in the film.",
  },
  PH3_SNEAK: {
    source: MARIETTA_EDGECOMBE,
    note: 'Book 5. Book only: chapter 27 (121). Her page has the mother’s job, the jinx and the Memory Charm. In the film Cho is the one who tells.',
  },
  PH3_BANDAGES: {
    source: WILLY_WIDDERSHINS,
    note: 'Book 5. Book only: chapter 27 (121), with the dialogue of Umbridge, McGonagall and Fortescue on his page.',
  },
  PH3_WONTCOME: {
    source: ALBUS_DUMBLEDORE,
    note: 'Book 5. Chapter 27 (121) and film 5 both have the list, the false confession, the two Aurors and the phoenix. The spells that knock the officials out are only in the book.',
  },
  PH3_WORSTDAY: {
    source: SEVERUS_SNAPE,
    note: 'Book 5. Chapter 28 (122) and film 5 both have the memory and the end of the lessons. How Harry gets to see it differs, and is left open. Lily is only in the book.',
  },
  PH3_LEAVEHIM: {
    source: LILY_J_POTTER,
    note: 'Book 5. Book only: chapter 28 (122), with the quotation on Snape’s page. The film cuts Lily from the memory. Nothing is said of what she was to Snape.',
  },
  PH3_PENSDOWN: {
    source: STEBBINS_1970S_HOGWARTS_STUDENT,
    note: 'Book 5. Book only: chapter 28 (122). The page of Flitwick has the second call and the fall. The gender of Stebbins is not given, so no pronoun is used. Not the Stebbins of book 4.',
  },
  PH3_WHIZZBANGS: {
    source: FILIUS_FLITWICK,
    note: 'Book 5. Book only as told: chapter 28 (122). The pages of Flitwick and Filch have the broom, the soot and the words about authority. The film joins the fireworks to the twins’ departure.',
  },
  PH3_MINUSFIVE: {
    source: DRACO_MALFOY,
    note: 'Book 5. Book only: chapter 28 (122), with the quotation on his page and the scene on Ernie’s. The film has the Squad, but not the points.',
  },
  PH3_CABINET: {
    source: MONTAGUE,
    note: 'Book 5. Book only: chapter 28 (122). His page has the cabinet and the toilet, and Malfoy’s page the errand. What he heard while he was inside is told in a later book and is left out.',
  },
  PH3_LASTTHING: {
    source: BOOK_5,
    note: 'Book 5. Book only: chapter 29 (123), with the quotation on the book’s page. The film has no careers talk.',
  },
  PH3_FIRESIDE: {
    source: REMUS_LUPIN,
    note: 'Book 5. Book only: chapter 29 (123). The page of Lupin and the book’s have the talk, the growing up and the anger about the lessons. Cut from the film.',
  },
  PH3_FLYOUT: {
    source: FRED_WEASLEY,
    note: 'Book 5. Chapter 29 (123) and film 5 both have the uproar, the brooms and the cheering. The book has a swamp, the film fireworks during an exam: neither is named. The shop is only in the book.',
  },
  PH3_LITTLEBROTHER: {
    source: GRAWP,
    note: 'Book 5. Chapter 30 (124) and film 5 both have the walk, the half-brother and the request. In the film Ron is there too, and Grawp picks Hermione up; in the book he only tries.',
  },
  PH3_OURKING: {
    source: WEASLEY_IS_OUR_KING,
    note: 'Book 5. Book only: chapter 30 (124). The pages of the song and of Lee have the first goal, the swearing and the new words. No Quidditch in the film.',
  },
  PH3_CHANDELIER: {
    source: PEEVES,
    note: 'Book 5. Book only: chapters 29 and 30, all told by 124. His page has the salute, the tricks and the chandelier. Peeves is in no film.',
  },
  PH3_NIFFLER: {
    source: LEE_JORDAN,
    note: 'Book 5. Book only: chapters 30 and 31, all told by 125, when it is known that it was Lee. His page has the two Nifflers and the worry about Hagrid.',
  },
  PH3_BRAINELIXIR: {
    source: EDDIE_CARMICHAEL,
    note: 'Book 5. Book only: chapter 31 (125). The pages of the two boys have the elixir, the toilet and the droppings.',
  },
  PH3_OLDEXAMINER: {
    source: GRISELDA_MARCHBANKS,
    note: 'Book 5. Book only: chapter 31 (125). Her page has the scorn, the old exam and the boast, and the page of the exams the palm. In the film she is only a name in a newspaper.',
  },
  PH3_FLAMINGOS: {
    source: ORDINARY_WIZARDING_LEVEL,
    note: 'Book 5. Book only: chapter 31 (125). The page of the exams has the order and the flamingos, Hannah’s the tears, Daphne’s that she takes the exam with Hermione. The house of Daphne is not said.',
  },
  PH3_EXTRAPOINT: {
    source: TOFTY,
    note: 'Book 5. Book only: chapter 31 (125). His page has the friend and the extra point.',
  },
  PH3_TROLLRIGHTS: {
    source: PIERRE_BONACCORD,
    note: 'Book 5. Book only: chapter 31 (125). His page quotes Harry’s answer and explains the trolls.',
  },
  PH3_BYNIGHT: {
    source: DAWLISH,
    note: 'Book 5. Book only: chapter 31 (125). The pages of Dawlish, Hagrid and McGonagall have the words, the throw and the four spells. The film cuts the scene.',
  },
  PH3_RAVENSHOTS: {
    source: CHAMBERS,
    note: 'Book 5. Book only: chapters 30 and 31, all told by 125. The page of Chambers has Ron’s save, the cast notes the one against Bradley. The gender of Chambers is not given, so no pronoun is used.',
  },
  PH3_VISION: {
    source: HARRY_POTTER,
    note: 'Book 5. Chapter 31 (125) and film 5 both have the vision, the order and the refusal. The book puts it in the exam, the film on the same day. The text says only what Harry sees; that it is a trick is told at 129.',
  },
}
