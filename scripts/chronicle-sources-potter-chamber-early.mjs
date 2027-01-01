const WIKI = 'https://harrypotter.fandom.com/wiki/'
const STONE = 'Philosopher%27s_Stone'
const BOOK_1 = `${WIKI}Harry_Potter_and_the_${STONE}`
const CHARLES_WEASLEY = `${WIKI}Charles_Weasley`
const CORNELIUS_FUDGE = `${WIKI}Cornelius_Fudge`
const FANG = `${WIKI}Fang`
const FAT_LADY = `${WIKI}Fat_Lady`
const LEE_JORDAN = `${WIKI}Lee_Jordan`
const MIRANDA_GOSHAWK = `${WIKI}Miranda_Goshawk`
const SURNAME = 'Mimsy-Porpington'
const NICHOLAS_DE_MIMSY_PORPINGTON = `${WIKI}Nicholas_de_${SURNAME}`
const OLIVER_WOOD = `${WIKI}Oliver_Wood`
const PARVATI_PATIL = `${WIKI}Parvati_Patil`
const POPPY_POMFREY = `${WIKI}Poppy_Pomfrey`
const ROLANDA_HOOCH = `${WIKI}Rolanda_Hooch`
const THE_SORTING_HAT = `${WIKI}The_Sorting_Hat`
const WILLIAM_WEASLEY = `${WIKI}William_Weasley`

/** The page behind each scene of the first story, and what it confirms. */
export const EARLY_SCENES = {
  POTTERS: {
    source: BOOK_1,
    note: 'Book 1. Chapter 1 has the deaths, the failed curse, the scar and the aunt who pretends to have no sister. Episode 1 and the film tell the same through Dumbledore, McGonagall and Hagrid.',
  },
  LOVE: {
    source: BOOK_1,
    note: "Book 1. Chapter 17 and the end of the first film have the burns and Dumbledore's explanation in the hospital wing.",
  },
  BOOKLIST: {
    source: MIRANDA_GOSHAWK,
    note: 'Book 1. Book only: her page cites the list of chapter 5 for the first volume of her Standard Book of Spells.',
  },
  ROBES: {
    source: THE_SORTING_HAT,
    note: "Book 1. Chapter 5 and episode 2 both have the shop, the boy's question about houses, his words on Hagrid at the window and on who should be let in. His name is left out: in the book Harry learns it in chapter 6. The film skips the shop.",
  },
  MINISTER: {
    source: CORNELIUS_FUDGE,
    note: "Book 1. Book only: his page cites chapter 5 for the letters asking for advice and for Hagrid's opinion of him.",
  },
  BROTHERS_SHOW: {
    source: THE_SORTING_HAT,
    note: "Episode 2. Show only: the list of appearances of episode 2 has Bill and Charlie as mentions, without the words said about them. The episode page has Percy, the common room and Ron's remark.",
  },
  SORTING_SHOW: {
    source: THE_SORTING_HAT,
    note: "Episode 2. Show only, as told: the episode page has the song, the three in Gryffindor and Hermione's wish for Ravenclaw.",
  },
  FATLADY_SHOW: {
    source: THE_SORTING_HAT,
    note: "Episode 2. Show only: the episode page has the walk, her words about Harry's parents and his reply to Ron. The book has no such talk.",
  },
  GRANGERS_SHOW: {
    source: THE_SORTING_HAT,
    note: 'Episode 2. Show only: the episode page has the goodbye to both parents, slightly confused and worried. The books first show them in book 2.',
  },
  HEDWIG_SHOW: {
    source: THE_SORTING_HAT,
    note: 'Episode 2. Show only: the episode page has the books and the name; the page of differences between the book and the show has the brown owlet Harry buys and her white plumage at Privet Drive.',
  },
  BROTHERS: {
    source: WILLIAM_WEASLEY,
    note: "Book 1. Book only: chapter 6 has Ron's talk on the train; the two pages confirm head boy, captain, Romania and Gringotts.",
  },
  RAT: {
    source: THE_SORTING_HAT,
    note: "Book 1. Chapter 6 and episode 2 both have the compartment, the rat shown to Harry, the three visitors and the bite on Goyle's finger. What Goyle reaches for differs and is left out. The film moves the meeting to the castle.",
  },
  SPIDERBOX: {
    source: LEE_JORDAN,
    note: 'Book 1. Book only: chapter 6 has the box on the platform and the tarantula further down the train.',
  },
  SORTING: {
    source: BOOK_1,
    note: "Book 1. Book only: each student's page cites chapter 7 for the house and the order. The film sorts other students on screen.",
  },
  GHOSTS: {
    source: NICHOLAS_DE_MIMSY_PORPINGTON,
    note: "Book 1. Book only: the three ghosts' pages cite chapter 7. Peeves is in no film.",
  },
  PASSWORD: {
    source: FAT_LADY,
    note: "Book 1. Chapter 7 and the first film both have Percy give the password on the first evening. The pink silk dress is the book's; the film's dress was not checked.",
  },
  LOCKEDOUT: {
    source: FAT_LADY,
    note: 'Book 1. Book only: chapter 9. The film has the children lost on a moving staircase instead.',
  },
  FLYING: {
    source: ROLANDA_HOOCH,
    note: "Book 1. Chapter 9 and the first film both have the brooms called up, Neville's wrist, the threat and the two boys in the air.",
  },
  TAUNTS: {
    source: PARVATI_PATIL,
    note: 'Book 1. Book only: both pages cite chapter 9. Nobody defends Neville in this way in the film.',
  },
  WRIST: {
    source: POPPY_POMFREY,
    note: 'Book 1. Book only: her page cites chapter 9 for the minute. The first film does not name her.',
  },
  NEWSEEKER: {
    source: OLIVER_WOOD,
    note: "Book 1. Chapter 9 and the first film both have McGonagall fetch Wood from Quirrell's class and give him a Seeker.",
  },
  CRYING: {
    source: PARVATI_PATIL,
    note: 'Book 1. Book only: chapter 10. In the film it is Neville who tells the boys.',
  },
  MATCH: {
    source: BOOK_1,
    note: "Book 1. Chapter 11 and the first film both have the match, the broom out of control and the Snitch caught in Harry's mouth. That Pucey is named in the film rests on his record.",
  },
  COMMENTARY: {
    source: BOOK_1,
    note: "Book 1. Book only: chapter 11; Bletchley's and Dean's pages have the goal, the banner and the red card.",
  },
  DRAGON: {
    source: CHARLES_WEASLEY,
    note: 'Book 1. Book only: chapter 14. In the film Dumbledore sends the dragon to Romania.',
  },
  FOREST: {
    source: FANG,
    note: 'Book 1. Chapter 15 and the first film both have Fang with Harry and Draco, the dead unicorn and the two running away.',
  },
}
