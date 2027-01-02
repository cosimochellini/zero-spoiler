const WIKI = 'https://harrypotter.fandom.com/wiki/'
const PAGE_1994_1995_TRIWIZARD_TOURNAMENT = `${WIKI}1994–1995_Triwizard_Tournament`
const BOOK_4 = `${WIKI}Harry_Potter_and_the_Goblet_of_Fire`
const ALASTOR_MOODY = `${WIKI}Alastor_Moody`
const OWN = '%27s_'
const ALASTOR_MOODY_S_DUSTBINS = `${WIKI}Alastor_Moody${OWN}dustbins`
const BLAST_ENDED_SKREWT = `${WIKI}Blast-Ended_Skrewt`
const CARRIAGE_CLOCK = `${WIKI}Carriage_clock`
const CHARLES_WEASLEY = `${WIKI}Charles_Weasley`
const COLIN_CREEVEY = `${WIKI}Colin_Creevey`
const DENNIS_CREEVEY = `${WIKI}Dennis_Creevey`
const DRACO_MALFOY = `${WIKI}Draco_Malfoy`
const DRESS_ROBES = `${WIKI}Dress_robes`
const ELOISE_MIDGEN = `${WIKI}Eloise_Midgen`
const EMMA_DOBBS = `${WIKI}Emma_Dobbs`
const GOBLET_OF_FIRE = `${WIKI}Goblet_of_Fire`
const IGOR_KARKAROFF = `${WIKI}Igor_Karkaroff`
const IMPERIUS_CURSE = `${WIKI}Imperius_Curse`
const KEVIN_WHITBY = `${WIKI}Kevin_Whitby`
const MALCOLM_BADDOCK = `${WIKI}Malcolm_Baddock`
const MOLLY_WEASLEY = `${WIKI}Molly_Weasley`
const NARCISSA_MALFOY = `${WIKI}Narcissa_Malfoy`
const NATALIE_MCDONALD = `${WIKI}Natalie_McDonald`
const OLYMPE_MAXIME = `${WIKI}Olympe_Maxime`
const PEEVES = `${WIKI}Peeves`
const POLIAKOFF = `${WIKI}Poliakoff`
const QUICK_QUOTES_QUILL = `${WIKI}Quick-Quotes_Quill`
const REAPPEARANCE_OF_THE_DARK_MARK = `${WIKI}Reappearance_of_the_Dark_Mark`
const RITA_SKEETER = `${WIKI}Rita_Skeeter`
const ROBERTS_S_WIFE = `${WIKI}Roberts${OWN}wife`
const ROBERTS_20TH_CENTURY = `${WIKI}Roberts_(20th_century)`
const RONALD_WEASLEY = `${WIKI}Ronald_Weasley`
const SCENES_OF_TERROR_AT_THE_QUIDDITCH_WORLD_CUP = `${WIKI}SCENES_OF_TERROR_AT_THE_QUIDDITCH_WORLD_CUP`
const SOCIETY_FOR_THE_PROMOTION_OF_ELFISH_WELFARE = `${WIKI}Society_for_the_Promotion_of_Elfish_Welfare`
const STEWART_ACKERLEY = `${WIKI}Stewart_Ackerley`
const SUMMERS = `${WIKI}Summers`
const UNFORGIVABLE_CURSES = `${WIKI}Unforgivable_Curses`
const VIOLET = `${WIKI}Violet`
const WAND_WEIGHING_CEREMONY = `${WIKI}Wand_weighing_ceremony`
const WILLIAM_WEASLEY = `${WIKI}William_Weasley`
const WINKY = `${WIKI}Winky`

/** The page behind each of these scenes, and what it confirms. */
export const GOBLET_TOURNAMENT_NOTES = {
  UNDERTHEMARK: {
    source: REAPPEARANCE_OF_THE_DARK_MARK,
    note: 'Book 4. Chapter 66 (book 4, chapter 9) and film 4. In the book the three are in the wood and hear a voice, in the film Harry sees a man in the burnt camp: only what both tell is here. Left out: who it was, Winky, the wand and the accusation, which the library gives for the book only.',
  },
  DISMISSED: {
    source: WINKY,
    note: "Book 4. Chapter 66 (book 4, chapter 9): the pages of Winky, Amos and the event. That she picked the wand up is given as Arthur's defence. Who used it comes in chapter 92 and is not hinted at. Book only: Winky is not in the film.",
  },
  UPINTHEAIR: {
    source: ROBERTS_S_WIFE,
    note: 'Book 4. Chapter 66 (book 4, chapter 9): the pages of the couple and of the event. Book only: in the film they are only in the trailer.',
  },
  WARNINGWOOD: {
    source: REAPPEARANCE_OF_THE_DARK_MARK,
    note: "Book 4. Chapter 66 (book 4, chapter 9): the page of the event has his pleasure, the warning and Ron's worry. His hints about his parents are left out. Who was under the masks is told in chapter 90 and is not. Book only: the film has no scene in the wood.",
  },
  BROTHERSHELP: {
    source: WILLIAM_WEASLEY,
    note: 'Book 4. Chapter 66 (book 4, chapter 9): the pages of Bill and Percy for the wounds, of Charlie for his part, and of the event for the talk in the tent. Book only: none of the three is in the film.',
  },
  LOSTINWOOD: {
    source: OLYMPE_MAXIME,
    note: 'Book 4. Chapter 66 (book 4, chapter 9): her page has the students and the question put to Ron. Her first name and her size are left out. Book only: the film has no scene in the wood.',
  },
  MERRYCHRISTMAS: {
    source: ROBERTS_20TH_CENTURY,
    note: "Book 4. Chapter 67 (book 4, chapter 10): his page has the greeting and Arthur's explanation. Book only.",
  },
  RUMOURS: {
    source: SCENES_OF_TERROR_AT_THE_QUIDDITCH_WORLD_CUP,
    note: 'Book 4. Chapter 67 (book 4, chapter 10): the page of the article. Book only: in the film a newspaper with the news is seen, with no link to her.',
  },
  LASTWORDS: {
    source: MOLLY_WEASLEY,
    note: 'Book 4. Chapter 67 (book 4, chapter 10): the plot quotes her, and her page has the hug and the quarrel of chapter 63. Book only: she is not in film 4.',
  },
  LACE: {
    source: DRESS_ROBES,
    note: 'Book 4. Chapter 67 (book 4, chapter 10): the plot and the page of the robes. In film 4 he gets them later, at school, so this is book only. What the occasion is comes later.',
  },
  BADDREAM: {
    source: BOOK_4,
    note: "Book 4. Chapter 67 (book 4, chapter 10), where Harry tells his friends of the dream, and film 4, where Hermione knows of it on the train. He writes to Sirius before the World Cup in the book and after it in the film, so the order and the words of the letter are not told. The third man of the film's dream is left out.",
  },
  DUSTBINS: {
    source: ALASTOR_MOODY_S_DUSTBINS,
    note: 'Book 4. Chapter 68 (book 4, chapter 11): the pages of the dustbins and of Amos. The false alarm is only what Amos thinks, so the story stays true after chapter 92, which tells what happened that night; nothing here hints at it. Book only.',
  },
  DURMSTRANG: {
    source: NARCISSA_MALFOY,
    note: "Book 4. Chapter 68 (book 4, chapter 11): the pages of Lucius and Narcissa. Durmstrang's headmaster is not named before chapter 72. Book only.",
  },
  MADEYE: {
    source: ALASTOR_MOODY,
    note: "Book 4. Chapter 69 (book 4, chapter 12), with the cells of Azkaban from chapter 68, and film 4, whose quotes have the Great Hall and Ron's words. Every sentence about Moody himself stays true after chapter 92; the announcement is told as Dumbledore's words.",
  },
  SEVENTEEN: {
    source: BOOK_4,
    note: "Book 4. Chapter 69 (book 4, chapter 12) and film 4, whose page and quotes have the three schools, the three tasks, the rule and the twins' shout. The film has Mr Crouch give the rule, so who says it is not told. The prize differs and is left out.",
  },
  INTHELAKE: {
    source: DENNIS_CREEVEY,
    note: 'Book 4. Chapter 69 (book 4, chapter 12): the pages of both brothers and of the squid. Book only: neither brother is in film 4.',
  },
  RAVENCLAWS: {
    source: STEWART_ACKERLEY,
    note: 'Book 4. Chapter 69 (book 4, chapter 12): the pages of both students. The order follows from the alphabet and the names read out. Book only.',
  },
  SLYTHERINS: {
    source: MALCOLM_BADDOCK,
    note: "Book 4. Chapter 69 (book 4, chapter 12): the pages of both students have the applause, the hisses and Harry's thought. Book only.",
  },
  HUFFLEPUFFS: {
    source: KEVIN_WHITBY,
    note: "Book 4. Chapter 69 (book 4, chapter 12): the pages of the four students; Owen's quotes the call, and Kevin's says that he is the last. Cedric's house is known from book 3. Book only.",
  },
  UNKNOWNHOUSE: {
    source: EMMA_DOBBS,
    note: "Book 4. Chapter 69 (book 4, chapter 12): her page gives no house, as the record says. The rest is the Sorting as the plot and the other students' pages have it. Book only.",
  },
  UPTOSCRATCH: {
    source: NATALIE_MCDONALD,
    note: 'Book 4. Chapter 69 (book 4, chapter 12): her page quotes his words and has the applause. The three cups are those of books 1 to 3. Book only: neither is in film 4.',
  },
  NOTINVITED: {
    source: PEEVES,
    note: 'Book 4. Chapter 69 (book 4, chapter 12): the pages of Peeves and Nick. The kitchens and the balloons are told with no exact order between them. Book only: Peeves is in no film.',
  },
  EMPTYPLATE: {
    source: SOCIETY_FOR_THE_PROMOTION_OF_ELFISH_WELFARE,
    note: "Book 4. Chapter 69 (book 4, chapter 12): the plot and the page of her society, which has the words about slaves and Ron's attempts. Book only: the film has no house-elves.",
  },
  FERRET: {
    source: DRACO_MALFOY,
    note: "Book 4. Chapter 13 of book 4 and the fourth film both have the attack from behind, the ferret, McGonagall's shock and her rebuke (quoted on both sides). Indoors in the book and in a courtyard in the film, with another quarrel: neither is told. The teacher is not named, because of what chapter 92 tells.",
  },
  PIMPLES: {
    source: ELOISE_MIDGEN,
    note: "Book 4. Book only: chapter 13. Her page and Hannah's quote the exchange, and the page of the bubotuber has the plant, the smell and the cure. Her House is not told.",
  },
  SKREWTS: {
    source: BLAST_ENDED_SKREWT,
    note: "Book 4. Book only: the page quotes chapter 13 for the looks, the smell, the feeding and Draco's question with Hagrid's answer. How they were bred is told later and is left out.",
  },
  CURSES: {
    source: UNFORGIVABLE_CURSES,
    note: "Book 4. Chapter 14 and the fourth film both have the three curses, Neville's distress, Hermione's shout and the line about the survivor (quoted on both sides). Several spiders in the book and one in the film: the text says “a spider”. Why Neville suffers is told later and is not hinted at. That the curse cannot be blocked is found for the book only and is left out.",
  },
  SPEW: {
    source: SOCIETY_FOR_THE_PROMOTION_OF_ELFISH_WELFARE,
    note: 'Book 4. Book only: chapter 14. The plot has the library and the invitation, and her page quotes the talk about the members. The film never mentions the society.',
  },
  ARRIVAL: {
    source: BOOK_4,
    note: 'Book 4. Chapter 15 and the fourth film both have the two arrivals, the two heads and Krum among the students. Outside the castle in the book and in the Great Hall in the film, so the place, the carriage and the ship are left out.',
  },
  IMPERIUS: {
    source: IMPERIUS_CURSE,
    note: "Book 4. Book only: chapter 15. The plot has Harry's resistance, his knees and the further tries, and Neville's page has the gymnastics. The film leaves the lesson out. The teacher is not named, because of what chapter 92 tells.",
  },
  WINE: {
    source: POLIAKOFF,
    note: 'Book 4. Book only: the page quotes the exchange of chapter 16.',
  },
  BEARDS: {
    source: GOBLET_OF_FIRE,
    note: 'Book 4. Chapter 16 and the fourth film both have the potion, the line, the fall and the beards. In the film they drop their names in first and then fight; in the book Dumbledore comes in: both are left out.',
  },
  BEARDWARD: {
    source: SUMMERS,
    note: "Book 4. Book only: the pages of Summers, Fawcett and Madam Pomfrey cite chapter 16, and the plot of the chapter has Dumbledore's remark. The film has only the twins.",
  },
  CHAMPIONS: {
    source: GOBLET_OF_FIRE,
    note: "Book 4. Chapter 16 and the fourth film both have the three names and then Harry's. Who put it in is told at chapter 92 and is not hinted at.",
  },
  TROPHYROOM: {
    source: PAGE_1994_1995_TRIWIZARD_TOURNAMENT,
    note: "Book 4. Chapter 17 and the fourth film both have the two questions, the protests and Crouch's answer (the film's are quoted). Calm in the book and harsh in the film: Dumbledore's manner is left out. Karkaroff's anger at the two champions is found for the book only and is left out; the man he answers is not named, because of what chapter 92 tells.",
  },
  CLOCK: {
    source: CARRIAGE_CLOCK,
    note: "Book 4. Book only: Karkaroff's line of chapter 17, quoted on his page and on the clock's. It is about the real Moody before the school year, so it stays true after chapter 92.",
  },
  VIOLET: {
    source: VIOLET,
    note: 'Book 4. Book only: chapter 17. The page of the wizard with the moustache has the whisper, and the page of the Fat Lady quotes her welcome.',
  },
  NOTBELIEVED: {
    source: RONALD_WEASLEY,
    note: "Book 4. Chapter 17 and the fourth film both have the talk in the dormitory, the doubt, the jealousy and the silence that follows (the film's lines are quoted).",
  },
  WANDS: {
    source: WAND_WEIGHING_CEREMONY,
    note: 'Book 4. Book only: chapter 18. The pages of the two wands have the hair, the flowers, the birds and the words on Gregorovitch. The film leaves Ollivander out.',
  },
  CUPBOARD: {
    source: QUICK_QUOTES_QUILL,
    note: "Book 4. Chapter 18 and the fourth film both have the broom cupboard, the green quill that writes by itself and the words it makes up. Harry's tears and his parents are in the article of the book and are left out. That Dumbledore interrupts is only in the book.",
  },
  DRAGONS: {
    source: BOOK_4,
    note: 'Book 4. Chapter 19 and the fourth film both have Hagrid, Harry and Maxime with the dragons in the forest, and the Horntail as the worst: Charlie says so in the book and Hagrid in the film, where Charlie is only mentioned, so the text does not say whose opinion it is. Who suggested the visit is told later and is left out.',
  },
  NESTING: {
    source: CHARLES_WEASLEY,
    note: "Book 4. Book only: chapter 19. Charlie's page has the nesting mothers, the sleeping potion and his mother, and the plot has him naming the breeds to Hagrid; the colours are on the pages of the breeds. In the film Charlie is only mentioned.",
  },
  OLDFOES: {
    source: IGOR_KARKAROFF,
    note: "Book 4. Chapter 19 and the fourth film both have the talk by the fire and Karkaroff's past; the film shows his prison and the hearing later on. Moody's career is in both (Ron says it in the film, quoted). What is said of Moody is about the real one, before the school year.",
  },
  BADGES: {
    source: COLIN_CREEVEY,
    note: 'Book 4. Book only: his page cites chapter 19 for the badges and the two attempts. Neither brother is in the film.',
  },
  LOVESTORY: {
    source: RITA_SKEETER,
    note: 'Book 4. Chapter 19 has the article that makes Hermione his girlfriend; in the fourth film Rita hints at a romance after she catches the two in a hug, and writes of it again later. Krum is left out, because that article comes later in the book.',
  },
}
