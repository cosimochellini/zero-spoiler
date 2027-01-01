const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_4 = `${WIKI}Harry_Potter_and_the_Goblet_of_Fire`
const APOLLYON_PRINGLE = `${WIKI}Apollyon_Pringle`
const ATTACK_ON_FRANK_AND_ALICE_LONGBOTTOM = `${WIKI}Attack_on_Frank_and_Alice_Longbottom`
const BERTHA_JORKINS = `${WIKI}Bertha_Jorkins`
const BLAST_ENDED_SKREWT = `${WIKI}Blast-Ended_Skrewt`
const BODROD_THE_BEARDED = `${WIKI}Bodrod_the_Bearded`
const OWN = '%27s_'
const CEDRIC_DIGGORY_S_MOTHER = `${WIKI}Cedric_Diggory${OWN}mother`
const CORNELIUS_FUDGE = `${WIKI}Cornelius_Fudge`
const EVAN_ROSIER = `${WIKI}Evan_Rosier`
const LITTLE_HANGLETON_GRAVEYARD = `${WIKI}Little_Hangleton_graveyard`
const LUDOVIC_BAGMAN = `${WIKI}Ludovic_Bagman`
const PETER_PETTIGREW = `${WIKI}Peter_Pettigrew`
const RETURN_OF_LORD_VOLDEMORT = `${WIKI}Return_of_Lord_Voldemort`
const SPHINX = `${WIKI}Sphinx`
const TRIAL_OF_IGOR_KARKAROFF = `${WIKI}Trial_of_Igor_Karkaroff`
const TRIWIZARD_TOURNAMENT = `${WIKI}Triwizard_Tournament`

/** The page behind each of these scenes, and what it confirms. */
export const GOBLET_ENDING_NOTES = {
  CLASSNAP: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 29, with Voldemort's words to the snake on Nagini's page. The film leaves this dream out. Who is dead is not said before 92.",
  },
  SUSPECT: {
    source: CORNELIUS_FUDGE,
    note: 'Book 4. Book only: chapter 29. In the film they argue about calling off the tournament. The man who tells them that Harry is there is not named, because of 92.',
  },
  NAMES: {
    source: TRIAL_OF_IGOR_KARKAROFF,
    note: 'Book 4. Chapter 30 and the fourth film both have the memory, the deal, Rookwood and the return to prison. The useless names before Rookwood are Dolohov, Rosier, Travers and Mulciber in the book and only Rosier in the film, so they are not counted.',
  },
  ROSIERPIECE: {
    source: EVAN_ROSIER,
    note: "Book 4. Chapter 30 and the fourth film both have the name, the answer and Moody's remark. The piece is from his nose in the book and is taken as his eye in the film, so it is not named. This is the real Moody, in a memory.",
  },
  VOUCHED: {
    source: TRIAL_OF_IGOR_KARKAROFF,
    note: "Book 4. Chapter 30 and the fourth film both have the name, and Dumbledore's evidence, which makes it worthless to Karkaroff; his shouts are in the film's quotations only and are left out. Dumbledore's words are paraphrased from the film's quotations.",
  },
  NOSON: {
    source: ATTACK_ON_FRANK_AND_ALICE_LONGBOTTOM,
    note: "Book 4. Chapter 30 and the fourth film both have the charge, the curse, the father as judge and the words that disown him. The son has a trial of his own in the book and is named at Karkaroff's hearing in the film; he begs in one and is defiant in the other, so neither is told. That it happened after Voldemort's fall is said only in the book.",
  },
  TOOLATE: {
    source: TRIAL_OF_IGOR_KARKAROFF,
    note: 'Book 4. Book only: chapter 30, with the crimes on the pages of the three. The film leaves these names out.',
  },
  LESTRANGETRIAL: {
    source: ATTACK_ON_FRANK_AND_ALICE_LONGBOTTOM,
    note: 'Book 4. Book only: chapter 30, with the quotations on the page of the attack. The Lestranges have their surname only, and the third of them is not named. What the son says is told as his own claim.',
  },
  NEVILLEPARENTS: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 30. The film does not say that Frank is Neville's father.",
  },
  LUDOTRIAL: {
    source: LUDOVIC_BAGMAN,
    note: 'Book 4. Book only: chapter 30. Ludo is not in the film.',
  },
  GREENHOUSE: {
    source: BERTHA_JORKINS,
    note: 'Book 4. Book only: chapter 30.',
  },
  GOBLINNAMES: {
    source: BODROD_THE_BEARDED,
    note: "Book 4. Book only: chapter 31. That the champions are excused from the tests is in Dumbledore's words on the page of the tournament.",
  },
  OLDDAYS: {
    source: APOLLYON_PRINGLE,
    note: 'Book 4. Book only: chapter 31, with her words quoted on the pages of Pringle and Ogg.',
  },
  FAMILYDAY: {
    source: CEDRIC_DIGGORY_S_MOTHER,
    note: 'Book 4. Book only: chapter 31. Mrs Diggory and Mrs Weasley are not in the film.',
  },
  DISTURBED: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 31; that she comes back from the library is on Molly's page. What Hermione has worked out is kept for 94.",
  },
  PERCYTROUBLE: {
    source: BOOK_4,
    note: 'Book 4. Book only: chapter 31, with Fudge as the fifth judge on his page too. Percy is not in the film.',
  },
  LASTSKREWT: {
    source: BLAST_ENDED_SKREWT,
    note: 'Book 4. Book only: chapter 31. There are no creatures in the maze of the film.',
  },
  RIDDLE: {
    source: SPHINX,
    note: 'Book 4. Book only: chapter 31. There is no sphinx in the film.',
  },
  TOGETHER: {
    source: TRIWIZARD_TOURNAMENT,
    note: "Book 4. Chapter 31 and the fourth film both have Fleur out first, Krum's attack, the help, the cup taken together and the graveyard. Who stops Fleur and who stops Krum differ, and are not told. Why Krum attacks is kept for 92.",
  },
  SPARE: {
    source: RETURN_OF_LORD_VOLDEMORT,
    note: 'Book 4. Chapter 32 and the fourth film both have the arrival, the wand out, the order and the curse. What Cedric says to Pettigrew is only in the film.',
  },
  CAULDRON: {
    source: RETURN_OF_LORD_VOLDEMORT,
    note: 'Book 4. Chapter 32 and the fourth film both have the grave, the bone, the hand, the blood and the new body. Harry is tied with ropes in the book and held by a statue in the film: he is only said to be held.',
  },
  FORETOLD: {
    source: BOOK_4,
    note: 'Book 4. Book only: the summary of chapter 32 says that it fulfils the whole prophecy of chapter 16 of book 3. The film does not recall it.',
  },
  OLDFRIENDS: {
    source: RETURN_OF_LORD_VOLDEMORT,
    note: 'Book 4. Chapter 33 and the fourth film both have the mark, the masks, the reproach, these four names and the exchange with Lucius. Voldemort pulls the masks off only in the film.',
  },
  SILVERHAND: {
    source: PETER_PETTIGREW,
    note: 'Book 4. Chapter 33 and the fourth film both have the wait, the reproaches and the silver hand. He sobs and tests the hand only in the book.',
  },
  OLDMAGIC: {
    source: RETURN_OF_LORD_VOLDEMORT,
    note: 'Book 4. Chapter 33 and the fourth film both have the explanation, the old magic, the blood and the touch: on the cheek in the book, on the scar in the film, so only the face is named.',
  },
  FAMILYGRAVE: {
    source: LITTLE_HANGLETON_GRAVEYARD,
    note: "Book 4. Chapter 33 and the fourth film both have the words about his father's bones; the gravestone of the film has the names of all three. Who killed them is not told in the film and is left out.",
  },
  ABANDONED: {
    source: BOOK_4,
    note: 'Book 4. Book only: chapter 33. The film leaves the story of his parents out.',
  },
  BEGGING: {
    source: RETURN_OF_LORD_VOLDEMORT,
    note: "Book 4. Book only: chapter 33, with the words of the two on the pages Avery II and Nott. The film cut Avery's torture and does not name Nott.",
  },
  EMPTYPLACES: {
    source: RETURN_OF_LORD_VOLDEMORT,
    note: 'Book 4. Book only: chapter 33. The film has no Lestranges. That he will free them is his plan, told as such.',
  },
  ALBANIA: {
    source: BOOK_4,
    note: "Book 4. Book only: chapter 33, with the venom on Nagini's page. The film cut this part of his speech.",
  },
}
