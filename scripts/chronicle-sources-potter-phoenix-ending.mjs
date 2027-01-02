const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_5 = `${WIKI}Harry_Potter_and_the_Order_of_the_Phoenix`
const ANTONIN_DOLOHOV = `${WIKI}Antonin_Dolohov`
const BATTLE_OF_THE_DEPARTMENT_OF_MYSTERIES = `${WIKI}Battle_of_the_Department_of_Mysteries`
const BELLATRIX_LESTRANGE = `${WIKI}Bellatrix_Lestrange`
const CORNELIUS_FUDGE = `${WIKI}Cornelius_Fudge`
const DOLORES_UMBRIDGE = `${WIKI}Dolores_Umbridge`
const DRACO_MALFOY = `${WIKI}Draco_Malfoy`
const DUEL_IN_THE_MINISTRY_ATRIUM = `${WIKI}Duel_in_the_Ministry_Atrium`
const FAWKES = `${WIKI}Fawkes`
const GINEVRA_WEASLEY = `${WIKI}Ginevra_Weasley`
const KREACHER = `${WIKI}Kreacher`
const LUNA_LOVEGOOD = `${WIKI}Luna_Lovegood`
const MICHAEL_CORNER = `${WIKI}Michael_Corner`
const NEARLY_HEADLESS_NICK = `${WIKI}Nearly_Headless_Nick`
const NOTT = `${WIKI}Nott`
const PEEVES = `${WIKI}Peeves`
const PHINEAS_NIGELLUS_BLACK = `${WIKI}Phineas_Nigellus_Black`
const PORTABLE_SWAMP = `${WIKI}Portable_Swamp`
const RABASTAN_LESTRANGE = `${WIKI}Rabastan_Lestrange`
const RONALD_WEASLEY = `${WIKI}Ronald_Weasley`
const RONAN = `${WIKI}Ronan`
const SIRIUS_BLACK = `${WIKI}Sirius_Black`
const SKIRMISH_IN_THE_FORBIDDEN_FOREST = `${WIKI}Skirmish_in_the_Forbidden_Forest`
const SYBILL_TRELAWNEY = `${WIKI}Sybill_Trelawney`
const VERNON_DURSLEY = `${WIKI}Vernon_Dursley`
const WALDEN_MACNAIR = `${WIKI}Walden_Macnair`
const WILLIAMSON = `${WIKI}Williamson`

/** The page behind each of these scenes, and what it confirms. */
export const PHOENIX_ENDING_NOTES = {
  PH3_ELFINFIRE: {
    source: KREACHER,
    note: 'Book 5. Book only: chapter 32 (126), on his page and the book’s. The text gives the elf’s words as his own; that they are a lie is told at 131.',
  },
  PH3_NOPOTION: {
    source: DOLORES_UMBRIDGE,
    note: 'Book 5. Chapter 32 (126) and film 5 both have the capture, the missing potion, the message and the answer. Whether Snape understood is not said. Her confession about the Dementors is only in the book.',
  },
  PH3_WHOSENT: {
    source: DOLORES_UMBRIDGE,
    note: 'Book 5. Book only: chapter 32 (126). The film never says who sent them, as its page notes.',
  },
  PH3_HELDFAST: {
    source: GINEVRA_WEASLEY,
    note: 'Book 5. Book only: chapter 32 (126). The pages of Ginny, Warrington and Millicent have the gas, the capture and the hold. In the film Malfoy is the one who brings Neville in.',
  },
  PH3_TREES: {
    source: SKIRMISH_IN_THE_FORBIDDEN_FOREST,
    note: 'Book 5. Chapters 32 and 33 (told by 127) and film 5 both have the lie, the insult, the arrow, the ropes and Grawp. When he arrives and what he does differ (no fight with the herd in the film), and both are left open. The film has the two centaurs in its cast only.',
  },
  PH3_FOALS: {
    source: RONAN,
    note: 'Book 5. Book only: chapter 33 (127). His page and that of the skirmish have the foals, Hermione’s mistake and Grawp. In the film the centaurs leave the two alone.',
  },
  PH3_BATBOGEY: {
    source: GINEVRA_WEASLEY,
    note: 'Book 5. Book only: chapter 33 (127). Her page, the skirmish’s and Millicent’s have the hex on Malfoy and Neville’s jinx. In the film Ron tricks the guards with sweets.',
  },
  PH3_SIXFLY: {
    source: LUNA_LOVEGOOD,
    note: 'Book 5. Chapter 33 (127) and film 5 both have Harry’s doubts, the friends who insist, Luna’s idea and the flight. Ginny is one of the six; she has the escape of the book at the same chapter.',
  },
  PH3_VOICES: {
    source: LUNA_LOVEGOOD,
    note: 'Book 5. Chapter 34 (128) and film 5 both have the arch, the voices and Luna who hears them. In the film the friends reach the room after the glass balls, so nothing is said of before and after. What the arch is stays open.',
  },
  PH3_GLASSBALL: {
    source: BATTLE_OF_THE_DEPARTMENT_OF_MYSTERIES,
    note: 'Book 5. Chapters 34 and 35 (told by 129) and film 5 both have the ball, the trap, the prophecy and the signal. What the prophecy says is left out: the book tells it at 131.',
  },
  PH3_SILENCED: {
    source: ANTONIN_DOLOHOV,
    note: 'Book 5. Book only: chapter 35 (129). The pages of Dolohov, Jugson and the battle have the Silencing Charm, the Body-Bind and the purple flame. In the film Hermione is not hurt.',
  },
  PH3_LEFTBEHIND: {
    source: NOTT,
    note: 'Book 5. Book only: chapter 35 (129). His page has the arm, the spell, the shelves and Lucius’s order.',
  },
  PH3_BABYHEAD: {
    source: RABASTAN_LESTRANGE,
    note: 'Book 5. Book only: chapter 35 (129). The pages of the two men and of the battle have the pair, the room and the bell. Which of them gets the baby’s head is not known, so it is not said.',
  },
  PH3_PLUTO: {
    source: BATTLE_OF_THE_DEPARTMENT_OF_MYSTERIES,
    note: 'Book 5. Book only: chapter 35 (129). The pages of Luna, Ginny and Rodolphus have the pursuers, Pluto and the ankle. Which Death Eater caught her is not known.',
  },
  PH3_BRAINS: {
    source: RONALD_WEASLEY,
    note: 'Book 5. Book only: chapter 35 (129). The dialogue on his page and the page of the battle have the spell, the brain and Harry’s attempt. The film has no such room.',
  },
  PH3_WANDINEYE: {
    source: WALDEN_MACNAIR,
    note: 'Book 5. Book only: chapter 35 (129). The pages of Macnair and of the battle have the broken wand, the curse, the throat and the eyehole.',
  },
  PH3_RESCUE: {
    source: BATTLE_OF_THE_DEPARTMENT_OF_MYSTERIES,
    note: 'Book 5. Chapter 35 (129) and film 5 both have the five, the fight and the broken ball. It falls from Neville’s pocket in the book and from Lucius’s hand in the film: not said.',
  },
  PH3_ARCH: {
    source: SIRIUS_BLACK,
    note: 'Book 5. Chapter 35 (129) and film 5 both have the cousin, the spell, the fall and Lupin. The spell is named only in the film. What the arch is stays open.',
  },
  PH3_CHASE: {
    source: BELLATRIX_LESTRANGE,
    note: 'Book 5. Chapter 36 (130) and film 5 both have the chase, the curse and the escape. She says the words about meaning it in the book, Voldemort in the film: so no speaker is named.',
  },
  PH3_DUEL: {
    source: DUEL_IN_THE_MINISTRY_ATRIUM,
    note: 'Book 5. Chapter 36 (130) and film 5 both have the name, the snake, the water and the possession. That love drives Voldemort out is in both; Sirius is named as one of the people Harry loves. The statues and Fawkes are only in the book, Harry’s words only in the film.',
  },
  PH3_HESBACK: {
    source: CORNELIUS_FUDGE,
    note: 'Book 5. Chapter 36 (130) and film 5 both have the arrival, the glimpse and the admission. That he resigns is only in a newspaper of the film, and is left out.',
  },
  PH3_SWALLOWED: {
    source: FAWKES,
    note: 'Book 5. Book only: chapter 36, with the return to the office. In the film the phoenix is not in the duel.',
  },
  PH3_REDROBES: {
    source: WILLIAMSON,
    note: 'Book 5. Book only: chapter 36 (130). The pages of the two Aurors have the sighting and the errand.',
  },
  PH3_TIEDUP: {
    source: BATTLE_OF_THE_DEPARTMENT_OF_MYSTERIES,
    note: 'Book 5. Book only: chapters 35 and 36, all told by 130. The battle’s page has all but one captured. Avery is not named, since his own page calls his fate unknown.',
  },
  PH3_WHYNOT: {
    source: BOOK_5,
    note: 'Book 5. Chapter 37 (131) and film 5 both have the talk, the distance, the prophecy and the reason. Harry’s rage and the rest of what Dumbledore explains are only in the book.',
  },
  PH3_ELFLIED: {
    source: KREACHER,
    note: 'Book 5. Book only: chapter 37 (131). The pages of Kreacher, Narcissa and Buckbeak have the order, the visit, the wound and the lie. In the film Kreacher has no part in it.',
  },
  PH3_OTHERBOY: {
    source: SYBILL_TRELAWNEY,
    note: 'Book 5. Book only: chapter 37 (131). The pages of Trelawney, Neville and the battle have the interview, the prophecy and the two boys. That somebody listened at the door is left out.',
  },
  PH3_LASTBLACK: {
    source: PHINEAS_NIGELLUS_BLACK,
    note: 'Book 5. Book only: chapters 27 and 37, all told by 131. His page has the words about style, the last of the name and the grief. In the film Kingsley says the line.',
  },
  PH3_WALKINGSTICK: {
    source: PEEVES,
    note: 'Book 5. Book only: chapter 38 (132). The pages of Peeves, Umbridge and Filch have the hooves, the sock and the stick. In the film only a newspaper tells that she has lost her post.',
  },
  PH3_SWAMPPATCH: {
    source: PORTABLE_SWAMP,
    note: 'Book 5. Book only: chapters 29, 30 and 38, all told by 132. The pages of the swamp, of Filch and of Flitwick have the boat and the patch. No swamp in the film.',
  },
  PH3_THREESLUGS: {
    source: DRACO_MALFOY,
    note: 'Book 5. Book only: chapter 38 (132). The pages of Malfoy, Ernie, Hannah and Susan have the ambush, the spells and the luggage rack.',
  },
  PH3_NOGHOST: {
    source: NEARLY_HEADLESS_NICK,
    note: 'Book 5. Book only: chapter 38 (132). His page and the book’s have the mirror, the question and the answer. No ghosts in the film.',
  },
  PH3_LOSTTHINGS: {
    source: LUNA_LOVEGOOD,
    note: 'Book 5. Chapter 38 (132) and film 5 both have the notices and the talk. What she says about the voices and her mother is at this point only in the book, and the shoes only in the film.',
  },
  PH3_STATION: {
    source: VERNON_DURSLEY,
    note: 'Book 5. Book only: chapter 38 (132). The pages of Moody, Petunia and Tonks have the meeting, the warning and the eye. The film ends before the train leaves.',
  },
  PH3_BADLOSER: {
    source: MICHAEL_CORNER,
    note: 'Book 5. Book only: chapter 38 (132). The page of Michael and the book’s have the match, the sulking, Cho and Dean. In the film Michael has no such story.',
  },
}
