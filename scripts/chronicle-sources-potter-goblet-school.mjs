const WIKI = 'https://harrypotter.fandom.com/wiki/'
const PAGE_1994_1995_TRIWIZARD_TOURNAMENT = `${WIKI}1994–1995_Triwizard_Tournament`
const BOOK_4 = `${WIKI}Harry_Potter_and_the_Goblet_of_Fire`
const ABERFORTH_DUMBLEDORE = `${WIKI}Aberforth_Dumbledore`
const ARGUS_FILCH = `${WIKI}Argus_Filch`
const OWN = '%27s_'
const BARTEMIUS_CROUCH_JUNIOR_S_MOTHER = `${WIKI}Bartemius_Crouch_Junior${OWN}mother`
const BARTEMIUS_CROUCH_SENIOR = `${WIKI}Bartemius_Crouch_Senior`
const BORIS_THE_BEWILDERED = `${WIKI}Boris_the_Bewildered`
const BOZO = `${WIKI}Bozo`
const CEDRIC_DIGGORY = `${WIKI}Cedric_Diggory`
const CHO_CHANG = `${WIKI}Cho_Chang`
const CORNELIUS_FUDGE_S_WIFE = `${WIKI}Cornelius_Fudge${OWN}wife`
const OWN_CAPITAL = '%27S_'
const DUMBLEDORE_S_GIANT_MISTAKE = `${WIKI}DUMBLEDORE${OWN_CAPITAL}GIANT_MISTAKE`
const DOBBY = `${WIKI}Dobby`
const ELOISE_MIDGEN = `${WIKI}Eloise_Midgen`
const FLEUR_DELACOUR = `${WIKI}Fleur_Delacour`
const FLYING_WITH_THE_CANNONS = `${WIKI}Flying_with_the_Cannons`
const GABRIELLE_DELACOUR = `${WIKI}Gabrielle_Delacour`
const GILLYWEED = `${WIKI}Gillyweed`
const GOLDEN_EGG = `${WIKI}Golden_egg`
const IGOR_KARKAROFF = `${WIKI}Igor_Karkaroff`
const MURCUS = `${WIKI}Murcus`
const PADMA_PATIL = `${WIKI}Padma_Patil`
const RONALD_WEASLEY = `${WIKI}Ronald_Weasley`
const RUBEUS_HAGRID = `${WIKI}Rubeus_Hagrid`
const SECOND_TASK = `${WIKI}Second_Task`
const STEBBINS_1990S_HOGWARTS_STUDENT = `${WIKI}Stebbins_(1990s_Hogwarts_student)`
const TRIWIZARD_TOURNAMENT = `${WIKI}Triwizard_Tournament`
const VIKTOR_KRUM = `${WIKI}Viktor_Krum`
const WEIRD_SISTERS = `${WIKI}Weird_Sisters`
const WILHELMINA_GRUBBLY_PLANK = `${WIKI}Wilhelmina_Grubbly-Plank`
const WILKES = `${WIKI}Wilkes`
const WINKY = `${WIKI}Winky`
const YULE_BALL = `${WIKI}Yule_Ball`
const ZOOLOGICAL_COLUMN = `${WIKI}Zoological_column`

/** The page behind each of these scenes, and what it confirms. */
export const GOBLET_SCHOOL_NOTES = {
  DRAWBAG: {
    source: BOOK_4,
    note: 'Book 4. Chapter 20 and the fourth film both have the tent, the models, the same four pairs and the golden egg. Bagman holds the bag in the book and Crouch in the film, so nobody is named.',
  },
  FIRSTTASK: {
    source: BOOK_4,
    note: 'Book 4. Chapter 20 and the fourth film both have Harry last, the spell for the Firebolt and the egg. The film has a long chase over the school: how he gets away is left open.',
  },
  WARNING: {
    source: CEDRIC_DIGGORY,
    note: 'Book 4. Chapter 20, quoted on his page, and the fourth film, where Cedric is grateful for the tip. That the other two champions already knew is not said, because the library gives it for the book only. How he repays Harry comes later.',
  },
  TRICKS: {
    source: PAGE_1994_1995_TRIWIZARD_TOURNAMENT,
    note: 'Book 4. Book only: chapter 20, as Ron tells it to Harry (quoted on the pages of Fleur and Krum). The film does not show their turns.',
  },
  MARKS: {
    source: IGOR_KARKAROFF,
    note: "Book 4. Book only: chapter 20. The pages of Maxime, Bagman and Karkaroff have the eight, the ten, the four and Bagman's anger, and the plot has the tie with Krum. The film leaves the marks out.",
  },
  FRIENDSAGAIN: {
    source: RONALD_WEASLEY,
    note: "Book 4. Chapter 20 and the fourth film both have Ron's change of mind after the task and the peace between the two. In the grounds in the book and at the party in the film, so the place is left out.",
  },
  KITCHENS: {
    source: DOBBY,
    note: "Book 4. Book only: his page cites chapter 21 for the pay, the two years and the hug; the plot of the chapter has Winky's shame. No elf is in the film.",
  },
  SCOOTS: {
    source: ZOOLOGICAL_COLUMN,
    note: 'Book 4. Book only: chapter 21. The page of the column quotes the exchange, and the plot has the lesson and the ban from the castle. The film has no such scene.',
  },
  JENKINS: {
    source: FLYING_WITH_THE_CANNONS,
    note: 'Book 4. Book only: chapter 22. The page of the book has the tenth reading, the picture and the gift from Ron, and his own page has the Bludger.',
  },
  UNKINDJOKE: {
    source: ELOISE_MIDGEN,
    note: "Book 4. Chapter 22 and the fourth film both have an unkind joke of Ron's about her before the ball: about her nose, to Hermione, in the book, and to Seamus at the dance lesson in the film. The words and the listener are left out. Her House is not told: it is only in the film.",
  },
  ASKFLEUR: {
    source: FLEUR_DELACOUR,
    note: "Book 4. Chapter 22 and the fourth film both have the question, the flight and Ginny who comforts him (the film's lines are quoted). That a charm of hers may have confused him is told only in the book and is left out.",
  },
  CHOASKED: {
    source: CHO_CHANG,
    note: 'Book 4. Chapter 22 and the fourth film both have the question, her regret and her promise to another boy, and both show her at the ball with Cedric. The book names him at once.',
  },
  PARTNERS: {
    source: PADMA_PATIL,
    note: "Book 4. Chapter 22 and the fourth film both give Parvati to Harry and Padma to Ron, just after Ron's bad moment with Fleur. In the film he runs after both sisters, and in the book Parvati brings her sister in, so how Padma is asked is left open. Padma's House differs and is not told.",
  },
  OPENING: {
    source: YULE_BALL,
    note: "Book 4. Chapter 23 and the fourth film both have the champions' dance and the same couples (the page of the ball shows them from the film). The date differs, Christmas Day or Christmas Eve, and is left out.",
  },
  KRUMDATE: {
    source: VIKTOR_KRUM,
    note: 'Book 4. Chapter 23 and the fourth film both have the partner she has told them about, the entrance, the dancing and the quarrel with its last line (quoted on both sides).',
  },
  LEFTSITTING: {
    source: PADMA_PATIL,
    note: "Book 4. Chapter 23 and the fourth film both have Harry's one dance with Parvati, the two boys' bad mood and the other boy: from Beauxbatons in the book and from Durmstrang in the film, so his school is left out.",
  },
  WEIRDSISTERS: {
    source: WEIRD_SISTERS,
    note: "Book 4. Book only: chapters 22 and 23. Their page has the rumour, the robes and the instruments, and the page of the champions' waltz the slow tune. The film's band has no name.",
  },
  ROSEBUSHES: {
    source: STEBBINS_1990S_HOGWARTS_STUDENT,
    note: 'Book 4. Book only: chapter 23. The page of Snape quotes the talk, and the pages of Stebbins and Fawcett have the bushes and the ten points. What is getting clearer is told later and is left as Karkaroff puts it. The film cut a like scene.',
  },
  BIGBONES: {
    source: RUBEUS_HAGRID,
    note: 'Book 4. Book only: chapter 23, quoted on his page and on hers. In the film Hagrid speaks of his parents in another scene and giants are not mentioned. Who else was listening is told later and is not hinted at.',
  },
  SOCKS: {
    source: DOBBY,
    note: 'Book 4. Book only: chapter 23. The plot of the chapter has the awakening, the odd socks and the wool, and his page has the tears.',
  },
  GIANTESS: {
    source: DUMBLEDORE_S_GIANT_MISTAKE,
    note: 'Book 4. Book only: chapter 24. The page of the article gives its text. How Rita heard of it is told at chapter 94 and is not hinted at; what she insinuates about Voldemort is left out.',
  },
  UNICORN: {
    source: WILHELMINA_GRUBBLY_PLANK,
    note: "Book 4. Book only: chapter 24. Her page has the looks, the exchange at the start and Parvati's words.",
  },
  PUBSTORY: {
    source: BOZO,
    note: "Book 4. Book only: chapter 24. Bozo's page has the visit to the pub and the story about the goblins, Bagman's has the goblins around him, and Rita's quotes Hermione. What the goblins want is told at chapter 94.",
  },
  GOAT: {
    source: ABERFORTH_DUMBLEDORE,
    note: "Book 4. Book only: the page quotes Dumbledore's words of chapter 24, and the plot of the chapter has the visit. The joke about reading is his.",
  },
  BUBBLES: {
    source: GOLDEN_EGG,
    note: "Book 4. Chapter 25 and the fourth film both have the prefects' bathroom, Cedric's advice, Myrtle's help and the song.",
  },
  BORIS: {
    source: BORIS_THE_BEWILDERED,
    note: "Book 4. Book only: chapter 23 has Cedric's directions (quoted on the page of the bathroom), and chapter 25 the gloves and Harry's visit, so the story is filed at 82.",
  },
  STAIRCASE: {
    source: ARGUS_FILCH,
    note: "Book 4. Book only: chapter 25. The pages of Filch and Peeves quote the exchange, and the plot has the broken-into office and Harry's leg. The name Harry reads on the map is left out, and so is the teacher who comes next.",
  },
  LITTLESISTER: {
    source: GABRIELLE_DELACOUR,
    note: "Book 4. Chapter 26 and the fourth film both have the four sleepers, the attack by grindylows, the double rescue and the kisses (the film's lines are quoted).",
  },
  HOSTAGES: {
    source: SECOND_TASK,
    note: "Book 4. Chapter 26 and the fourth film both have the same two couples. Krum's shark's head, the stone that Harry hands him and the marks are left out.",
  },
  MERCHIEF: {
    source: MURCUS,
    note: 'Book 4. Book only: chapter 26. The page of Murcus and that of the tournament have the report in Mermish, and the plot has the forty-five points. No pronoun is used for Murcus.',
  },
  GILLYWEED: {
    source: GILLYWEED,
    note: 'Book 4. Book only: chapter 26. In the film Neville gives Harry the weed. Who sent Dobby is told at chapter 92 and is not hinted at.',
  },
  CAVE: {
    source: BOOK_4,
    note: 'Book 4. Chapter 27 of the book: the letter, the food, the cave, Buckbeak and the newspapers. Book only: in the film Sirius never comes back to the area.',
  },
  WITCHWEEKLY: {
    source: BOOK_4,
    note: "Book 4. Chapter 27 of the book. Book only: in the film the article comes out after the first task, in another paper, and nobody reads it to the class. That Hermione is more scornful than upset is on Rita's page.",
  },
  HEARTOFSTONE: {
    source: BARTEMIUS_CROUCH_SENIOR,
    note: 'Book 4. Chapter 27 of the book and the fourth film both have Sirius telling Harry of it: in the cave in the book, from the common-room fire in the film, so the place is not named. The charge is shown at the hearing of the film. That the son died there is told only in the book and is left out.',
  },
  MRSCROUCH: {
    source: BARTEMIUS_CROUCH_JUNIOR_S_MOTHER,
    note: 'Book 4. Book only: chapter 27, told by Sirius. Her death "not long after" the visit stays true after 92. That the son died in prison is what Sirius believes, so it is left out; "lost his son" is fair both ways.',
  },
  GANG: {
    source: WILKES,
    note: 'Book 4. Book only: chapter 27, told by Sirius; the pages of Wilkes, Avery and Evan Rosier have his words. Wilkes has no pronoun in the source, and none is used.',
  },
  NOTONLY: {
    source: WINKY,
    note: 'Book 4. Book only: chapter 28, with her words quoted at the head of the chapter.',
  },
  HATEMAIL: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 28, with the sizes of the eggs on Molly's page. The film leaves out the letters and the eggs.",
  },
  HEDGES: {
    source: TRIWIZARD_TOURNAMENT,
    note: "Book 4. Book only: chapter 28, with Ludo's words on the page of the tournament. Ludo is not in the film.",
  },
  MADNESS: {
    source: BOOK_4,
    note: 'Book 4. Book only: chapter 28. In the film Mr Crouch never comes to warn anyone, and Harry finds him dead. What happened to him is kept for 92.',
  },
  SPAT: {
    source: IGOR_KARKAROFF,
    note: "Book 4. Book only: chapter 28, with the throat and the tree on Karkaroff's page. The film leaves it out.",
  },
  CONCERT: {
    source: CORNELIUS_FUDGE_S_WIFE,
    note: 'Book 4. Book only: chapter 28, with the speech quoted on her page. The death of Mrs Crouch is told at 84.',
  },
}
