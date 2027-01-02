const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_5 = `${WIKI}Harry_Potter_and_the_Order_of_the_Phoenix`
const AGNES_ST_MUNGO_S = `${WIKI}Agnes_(St_Mungo%27s)`
const ALBUS_DUMBLEDORE = `${WIKI}Albus_Dumbledore`
const ALICE_LONGBOTTOM = `${WIKI}Alice_Longbottom`
const ANDREW_KIRKE = `${WIKI}Andrew_Kirke`
const ARMANDO_DIPPET = `${WIKI}Armando_Dippet`
const ATTACK_ON_ARTHUR_WEASLEY = `${WIKI}Attack_on_Arthur_Weasley`
const AUGUSTA_LONGBOTTOM = `${WIKI}Augusta_Longbottom`
const AUGUSTUS_PYE = `${WIKI}Augustus_Pye`
const CHO_CHANG = `${WIKI}Cho_Chang`
const DAI_LLEWELLYN = `${WIKI}Dai_Llewellyn`
const DILYS_DERWENT = `${WIKI}Dilys_Derwent`
const DOLORES_UMBRIDGE = `${WIKI}Dolores_Umbridge`
const ELFRIDA_CRAGG = `${WIKI}Elfrida_Cragg`
const EVERARD = `${WIKI}Everard`
const GILDEROY_LOCKHART = `${WIKI}Gilderoy_Lockhart`
const GINEVRA_WEASLEY = `${WIKI}Ginevra_Weasley`
const GOLGOMATH = `${WIKI}Golgomath`
const OWN = '%27s_'
const HARRY_POTTER_AND_SEVERUS_SNAPE_S_PRIVATE_LESSONS = `${WIKI}Harry_Potter_and_Severus_Snape${OWN}private_lessons`
const HIPPOCRATES = 'Hippocrates_'
const HIPPOCRATES_SMETHWYCK = `${WIKI}${HIPPOCRATES}Smethwyck`
const JANUS_THICKEY = `${WIKI}Janus_Thickey`
const KARKUS = `${WIKI}Karkus`
const KREACHER_S_DEN = `${WIKI}Kreacher${OWN}den`
const MOLLY_WEASLEY = `${WIKI}Molly_Weasley`
const OLYMPE_MAXIME = `${WIKI}Olympe_Maxime`
const PHINEAS_NIGELLUS_BLACK = `${WIKI}Phineas_Nigellus_Black`
const RONALD_WEASLEY = `${WIKI}Ronald_Weasley`
const RUBEUS_HAGRID = `${WIKI}Rubeus_Hagrid`
const SIRIUS_BLACK = `${WIKI}Sirius_Black`
const STAN_SHUNPIKE = `${WIKI}Stan_Shunpike`
const TENEBRUS = `${WIKI}Tenebrus`
const THESTRAL = `${WIKI}Thestral`
const URQUHART_RACKHARROW = `${WIKI}Urquhart_Rackharrow`
const WILLY_WIDDERSHINS = `${WIKI}Willy_Widdershins`

/** The page behind each of these scenes, and what it confirms. */
export const PHOENIX_WINTER_NOTES = {
  PH2_GIANTSTRIP: {
    source: RUBEUS_HAGRID,
    note: "Book 5. Chapter 114 (book 5, chapter 20) and film 5: the film's dialogue has Dumbledore's errand and the joke on their size; its list of differences has the visit to the hut and Umbridge there. Left out: his wounds, which have no explanation yet, Madame Maxime (not in the film) and the outcome.",
  },
  PH2_TWOGIFTS: {
    source: KARKUS,
    note: 'Book 5. Chapter 114 (book 5, chapter 20): his page has the lake, the fire, the helmet and the talk. Twenty-three feet is about seven metres. His death is in the next story, same chapter. Book only.',
  },
  PH2_NEWCHIEF: {
    source: GOLGOMATH,
    note: 'Book 5. Chapter 114 (book 5, chapter 20): the pages of Golgomath and Macnair have the night, the helmet, the attack and the visits. Buckbeak is not linked. Book only.',
  },
  PH2_FASTSPELL: {
    source: OLYMPE_MAXIME,
    note: "Book 5. Chapter 114 (book 5, chapter 20): her page and the one of the mission have the two giants, the curse in the eyes and Hagrid's praise. Why they part on the way home (124) is left out. Book only: she is not in film 5.",
  },
  PH2_NEWTEAM: {
    source: ANDREW_KIRKE,
    note: 'Book 5. Chapter 115 (book 5, chapter 21): the pages of the two boys and of Alicia have the try-outs and how she tells Harry. Book only.',
  },
  PH2_SEENDEATH: {
    source: THESTRAL,
    note: 'Book 5. Chapter 115 (book 5, chapter 21) and film 5: both tell who can see them. Who explains it differs (Hagrid in the book, Luna in the film) and is left out.',
  },
  PH2_FIRSTBORN: {
    source: TENEBRUS,
    note: 'Book 5. Chapter 115 (book 5, chapter 21): his page has the first birth, the favourite, the first to come and the eyes; the page of the herd has the carcass the others see being eaten. Book only.',
  },
  PH2_SPEAKSLOWLY: {
    source: DOLORES_UMBRIDGE,
    note: "Book 5. Chapter 115 (book 5, chapter 21): Draco's page has the laughter, and Hermione's quotes her anger about the giantess and the troll. His wounds are not mentioned. Book only: the class is not in the finished film.",
  },
  PH2_MISTLETOE: {
    source: CHO_CHANG,
    note: "Book 5. Chapter 115 (book 5, chapter 21) and film 5: the film's dialogue has Cedric, the praise, the mistletoe and the Nargles; the pages of Cho, the mistletoe and the Nargle give the same for the book.",
  },
  PH2_TEASPOON: {
    source: RONALD_WEASLEY,
    note: "Book 5. Chapter 115 (book 5, chapter 21) and film 5: the film's dialogue and the quotations of the book have the wet kiss, the explanation and the teaspoon. The other worries differ and are left general.",
  },
  PH2_SNAKEDREAM: {
    source: ATTACK_ON_ARTHUR_WEASLEY,
    note: "Book 5. Chapter 115 (book 5, chapter 21) and film 5: the page of the attack and the film's plot and dialogue have the guard duty, the vision and Dumbledore. What he guards and whose snake it is are left out.",
  },
  PH2_RAISEALARM: {
    source: EVERARD,
    note: "Book 5. Chapter 116 (book 5, chapter 22) and film 5: the film's dialogue has the errand and the news; his page has the two portraits and the same errand in the book.",
  },
  PH2_MESSENGER: {
    source: PHINEAS_NIGELLUS_BLACK,
    note: "Book 5. Chapter 116 (book 5, chapter 22) and film 5: the film's dialogue has the whole order; his page has the same message in the book. That he pretends to sleep is the book's alone and is in another story.",
  },
  PH2_LOOKAWAY: {
    source: ALBUS_DUMBLEDORE,
    note: "Book 5. Chapter 116 (book 5, chapter 22) and film 5: the film's dialogue has the question, the turned back and Harry's shout; the book's page has Dumbledore who barely looks at him. The reason comes at the end of both and is left out.",
  },
  PH2_NOTHISFAULT: {
    source: SIRIUS_BLACK,
    note: "Book 5. Chapter 116 (book 5, chapter 22) and film 5: the book's page has Harry who tells him he was the snake and Sirius who calms him; the film has the talk at Grimmauld Place at Christmas. The film's words about light and dark are left out.",
  },
  PH2_TWOPLACES: {
    source: DILYS_DERWENT,
    note: "Book 5. Chapter 116 (book 5, chapter 22): her page and the hospital's have the two jobs, the two portraits and the errand. Book only: she is not in the film.",
  },
  PH2_SHAMEONYOU: {
    source: ARMANDO_DIPPET,
    note: 'Book 5. Chapter 116 (book 5, chapter 22): the pages of Phineas, Dippet and the unnamed headmistress have the feigned sleep, the rebuke and the wand. The red-nosed portrait has no name until 121 and is left out. Book only.',
  },
  PH2_WORTHDYING: {
    source: BOOK_5,
    note: "Book 5. Chapter 116 (book 5, chapter 22): the book's page quotes Sirius's answer, and Molly's page has the reason for waiting. Book only.",
  },
  PH2_OVERHEARD: {
    source: BOOK_5,
    note: "Book 5. Chapter 116 (book 5, chapter 22): the book's page has the visit, the Ears and what Moody suspects. Book only: there is no hospital in the film. The answer comes at 117.",
  },
  PH2_TOILETS: {
    source: WILLY_WIDDERSHINS,
    note: 'Book 5. Chapter 116 (book 5, chapter 22): his page and the one of the toilets have the summer, the jinx, the accident and the arrest. His other part (121) is left out and not hinted at. Book only.',
  },
  PH2_IKNOWHOW: {
    source: GINEVRA_WEASLEY,
    note: "Book 5. Chapter 117 (book 5, chapter 23): the book's page quotes her words and has his relief. Her own possession is told in book 2. Book only.",
  },
  PH2_STAYTHERE: {
    source: PHINEAS_NIGELLUS_BLACK,
    note: "Book 5. Chapter 117 (book 5, chapter 23): his page quotes the exchange and has the messages he carries to Harry's room. The message itself is quoted on the book’s page. Book only.",
  },
  PH2_SENTBACK: {
    source: MOLLY_WEASLEY,
    note: 'Book 5. Chapter 117 (book 5, chapter 23): the pages of Molly, of Percy and of the jumper have the parcel sent back and who comforts her. Book only.',
  },
  PH2_QUILT: {
    source: KREACHER_S_DEN,
    note: 'Book 5. Chapter 117 (book 5, chapter 23): the page of the den has the door, the boiler, the rags, the photographs and the quilt. Where he is that day is not said, and nothing is hinted. Book only.',
  },
  PH2_MUGGLESTITCHES: {
    source: AUGUSTUS_PYE,
    note: "Book 5. Chapter 117 (book 5, chapter 23): his page and Arthur's have the idea, the failure, the bandages and Molly's anger. Book only.",
  },
  PH2_JOINEDUP: {
    source: GILDEROY_LOCKHART,
    note: "Book 5. Chapter 117 (book 5, chapter 23): his page and Gladys's have the autographs, the letters, the missing visitors and Ron's guilt. The Healer has no name until 119. Book only.",
  },
  PH2_BARKING: {
    source: AGNES_ST_MUNGO_S,
    note: "Book 5. Chapter 117 (book 5, chapter 23): her page has the fur, the bark and the son's visit. The Healer is not named before 119. Book only.",
  },
  PH2_NOTASHAMED: {
    source: AUGUSTA_LONGBOTTOM,
    note: "Book 5. Chapter 117 (book 5, chapter 23): her page has the vulture, the greeting, the anger and the pride; Neville's has who knew. Her first name is not in this book. Book only: the film has no hospital.",
  },
  PH2_WRAPPER: {
    source: ALICE_LONGBOTTOM,
    note: "Book 5. Chapter 117 (book 5, chapter 23): her page and Neville's quote the scene, the grandmother's words and the pocket. Book only.",
  },
  PH2_ANTIDOTE: {
    source: HIPPOCRATES_SMETHWYCK,
    note: "Book 5. Chapter 118 (book 5, chapter 24): his page has the antidote, and the page of the attack has the potion and Arthur's return. Book only.",
  },
  PH2_KITCHENROW: {
    source: SIRIUS_BLACK,
    note: "Book 5. Chapter 118 (book 5, chapter 24): the pages of Sirius and Arthur have the quarrel, its words and the return in the middle of it. Sirius's doubt is only his, as the book tells it. Book only: the film moves a few of the words to the summer.",
  },
  PH2_BUSRIDE: {
    source: STAN_SHUNPIKE,
    note: 'Book 5. Chapter 118 (book 5, chapter 24): the pages of Stan, Tonks and Madam Marsh have the disguise, the shouted name, the threat and the sick passenger let off first. Book only: the bus is not in film 5.',
  },
  PH2_CLOSEMIND: {
    source: HARRY_POTTER_AND_SEVERUS_SNAPE_S_PRIVATE_LESSONS,
    note: "Book 5. Chapter 118 (book 5, chapter 24) and film 5: the page of the lessons and the film's dialogue have Dumbledore's choice, the spell, the memories and the dislike. How the lessons end (122) is left out.",
  },
  PH4_GOODVIEW: {
    source: ELFRIDA_CRAGG,
    note: 'Book 5. Chapter 116 (book 5, chapter 22): her page quotes what Everard tells Dumbledore. Book only.',
  },
  PH4_OLDINVENTOR: {
    source: URQUHART_RACKHARROW,
    note: 'Book 5. Chapter 116 (book 5, chapter 22): his page has the dates 1612 to 1697, the curse and the portrait in the ward. Book only.',
  },
  PH4_DANGEROUS: {
    source: DAI_LLEWELLYN,
    note: 'Book 5. Chapter 116 (book 5, chapter 22): his page has the ward for serious bites that bears his name. That he played Quidditch is told elsewhere, so the story leaves it out. Book only.',
  },
  PH4_LONGSTAY: {
    source: JANUS_THICKEY,
    note: 'Book 5. Chapter 117 (book 5, chapter 23): his page has the ward that bears his name; Lockhart’s has the Christmas meeting. Who Thickey was is told elsewhere, so the story leaves it out. Book only.',
  },
}
