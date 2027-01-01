const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_3 = `${WIKI}Harry_Potter_and_the_Prisoner_of_Azkaban`
const ALBUS_DUMBLEDORE = `${WIKI}Albus_Dumbledore`
const ANTI_DEMENTOR_LESSONS = `${WIKI}Anti-Dementor_lessons`
const ATTACK_AT_THE_GREAT_LAKE = `${WIKI}Attack_at_the_Great_Lake`
const BUCKBEAK = `${WIKI}Buckbeak`
const CADOGAN = `${WIKI}Cadogan`
const CROOKSHANKS = `${WIKI}Crookshanks`
const DEREK = `${WIKI}Derek`
const ENCOUNTER_AT_THE_SHRIEKING_SHACK = `${WIKI}Encounter_at_the_Shrieking_Shack`
const GRYFFINDOR = 'Gryffindor_vs_'
const MATCH = '_Quidditch_match_'
const GRYFFINDOR_VS_RAVENCLAW_QUIDDITCH_MATCH_1994 = `${WIKI}${GRYFFINDOR}Ravenclaw${MATCH}(1994)`
const GRYFFINDOR_VS_SLYTHERIN_QUIDDITCH_MATCH_1994 = `${WIKI}${GRYFFINDOR}Slytherin${MATCH}(1994)`
const NEVILLE_LONGBOTTOM = `${WIKI}Neville_Longbottom`
const PETER_PETTIGREW = `${WIKI}Peter_Pettigrew`
const REMUS_LUPIN = `${WIKI}Remus_Lupin`
const RESCUE_OF_SIRIUS_BLACK_AND_BUCKBEAK = `${WIKI}Rescue_of_Sirius_Black_and_Buckbeak`
const SEPTIMA_VECTOR = `${WIKI}Septima_Vector`
const SEVERUS_SNAPE = `${WIKI}Severus_Snape`
const SIRIUS_BLACK = `${WIKI}Sirius_Black`
const SYBILL_TRELAWNEY = `${WIKI}Sybill_Trelawney`
const TIME_TURNER = `${WIKI}Time-Turner`

/** The page behind each scene from chapter 46 on, and what it confirms. */
export const AZKABAN_SCENES = {
  HEARING: {
    source: BOOK_3,
    note: 'Book 3. Book only: chapter 11. In the film they do not help with the defence.',
  },
  NONOTE: {
    source: BOOK_3,
    note: 'Book 3. Book only: chapter 11. The silence between the friends comes in chapter 12, and is left out. In the film the broom arrives at the end.',
  },
  SAUSAGES: {
    source: DEREK,
    note: 'Book 3. Book only: his page cites chapter 11 for the first year, the question and the blush.',
  },
  VAPOUR: {
    source: ANTI_DEMENTOR_LESSONS,
    note: 'Book 3. Chapter 12 and the third film both have the lessons after the holidays, the happy memory, a failure and a success. Both also use a Boggart that takes the shape of a Dementor. Which memory works, and how many tries it takes, differ and are not told.',
  },
  TWOPLACES: {
    source: SEPTIMA_VECTOR,
    note: 'Book 3. Book only: her page quotes Ron in chapter 12. His puzzle is told as he tells it, with no hint at the answer of 56.',
  },
  BLOODSTAIN: {
    source: CROOKSHANKS,
    note: "Book 3. Book only: the pages of Crookshanks and Ron cite chapter 12 for the blood, the charge and the broken peace; Peter Pettigrew's page has the fur and the weight. The film only says that the rat is missing. Nothing here says what really happened.",
  },
  ONLYGIRL: {
    source: GRYFFINDOR_VS_RAVENCLAW_QUIDDITCH_MATCH_1994,
    note: "Book 3. Book only: chapter 13. The page of the match has the day, the block and the chase; Davies's page has him as captain. The film has no such match.",
  },
  DISGUISE: {
    source: GRYFFINDOR_VS_RAVENCLAW_QUIDDITCH_MATCH_1994,
    note: "Book 3. Book only: chapter 13. Draco's page has Goyle's shoulders, the detention and the points.",
  },
  LETIN: {
    source: CADOGAN,
    note: "Book 3. Book only: chapter 13 has the admission, the list and McGonagall's question to the students.",
  },
  CURTAINS: {
    source: BOOK_3,
    note: 'Book 3. Book only: chapter 13. The film left the scene out. The second search is told at the start of chapter 14, and is left out. No reason for the choice of bed is suggested.',
  },
  SHAME: {
    source: NEVILLE_LONGBOTTOM,
    note: 'Book 3. Book only: his page cites chapter 14 for the punishments and the Howler, and chapter 12 for the lost list. In the film the scene was cut. Who took the list is told at 54 and is not hinted at.',
  },
  INSULTS: {
    source: BOOK_3,
    note: 'Book 3. Chapter 14 and the third film both have the pockets, the insult, Lupin and the lecture. In the book Ron backs up the joke-shop story. The names signed on the map are left out.',
  },
  SENTENCE: {
    source: BUCKBEAK,
    note: 'Book 3. Chapter 14 and the third film both have the sentence and Lucius Malfoy behind it. The details of the hearing are told only by the book, in chapter 15, and are left out.',
  },
  SMACK: {
    source: BOOK_3,
    note: 'Book 3. Chapter 15 and the third film both have the blow, a slap in the book and a punch in the film, so it is only called a blow. The film sets it on the day of the execution.',
  },
  WALKOUT: {
    source: SYBILL_TRELAWNEY,
    note: 'Book 3. Chapter 15 and the third film both have the crystal ball, the insult and the exit.',
  },
  ROUGHPLAY: {
    source: GRYFFINDOR_VS_SLYTHERIN_QUIDDITCH_MATCH_1994,
    note: "Book 3. Book only: chapter 15. The pages of the two players and of the match have Lee's remark, the Bludger, the foul and the penalty.",
  },
  CLUBS: {
    source: GRYFFINDOR_VS_SLYTHERIN_QUIDDITCH_MATCH_1994,
    note: 'Book 3. Book only: chapter 15. The page of the match has the crash, Alicia and the Bludgers at Wood; the penalties follow the two fouls.',
  },
  CUP: {
    source: GRYFFINDOR_VS_SLYTHERIN_QUIDDITCH_MATCH_1994,
    note: 'Book 3. Book only: chapter 15. The film has no final.',
  },
  TRANCE: {
    source: SYBILL_TRELAWNEY,
    note: 'Book 3. Chapter 16 and the third film both have the trance, the voice and the words, which are paraphrased. At an exam in the book and after a lesson in the film: the occasion is not told.',
  },
  SUNSET: {
    source: BOOK_3,
    note: "Book 3. Chapter 16 and the third film both have the visit, the party from the castle and the belief that he is dead. The story gives only the sound they hear, which stays true after 56. Hermione's tears are only in the film, and are left out.",
  },
  FOUNDRAT: {
    source: BOOK_3,
    note: 'Book 3. Chapter 16 and the third film both have the rat found in the hut: Hermione finds him in a jug in the book and Hagrid hands him over in the film, so the finder is not named.',
  },
  DRAGGED: {
    source: BOOK_3,
    note: 'Book 3. Chapter 17 and the third film both have the flight, the dog, the hole, the hurt leg and the tunnel. By the arm in the book and by the leg in the film: how he is seized is not told.',
  },
  PAWPRINTS: {
    source: ENCOUNTER_AT_THE_SHRIEKING_SHACK,
    note: "Book 3. Chapter 17 and the third film both have the warning, the Animagus, one death that night, Harry's attack, Lupin and the embrace.",
  },
  ESSAYTRUTH: {
    source: ENCOUNTER_AT_THE_SHRIEKING_SHACK,
    note: "Book 3. Chapter 17 and the third film both have the accusation, the essay, the absences and his admission; his praise is in the film's quotations and is paraphrased.",
  },
  KNOT: {
    source: CROOKSHANKS,
    note: 'Book 3. Book only: chapter 17; Harry sees the two together in chapter 15. In the film the cat never meets Sirius.',
  },
  FULLMOONS: {
    source: REMUS_LUPIN,
    note: "Book 3. Book only: chapter 18, with the map's makers in chapter 17. The film leaves the story out. The friends are not named and their animals are not listed, because what James turns into is told at 56.",
  },
  TRICK: {
    source: SEVERUS_SNAPE,
    note: 'Book 3. Book only: chapter 18, told by Lupin. The pages of Snape and Lupin have the trick and the rescue; that Snape thought James was part of it is in the plot of the chapter. The film leaves it out.',
  },
  VENGEANCE: {
    source: BOOK_3,
    note: "Book 3. Chapter 19 and the third film both have Snape's arrival, the threat and the spell. In the book Ron and Hermione cast it at the same moment; the story only says what Harry does.",
  },
  MISSINGTOE: {
    source: PETER_PETTIGREW,
    note: 'Book 3. Chapter 19 and the third film both have the twelve years, the toe, the spell, the finger and the betrayal.',
  },
  INNOCENT: {
    source: SIRIUS_BLACK,
    note: 'Book 3. Chapter 19 and the third film both have the false charges, the confession and his answer, which is paraphrased.',
  },
  SPARED: {
    source: BOOK_3,
    note: "Book 3. Chapter 19 and the third film both have the two wands, the plea and Harry's reason; the last point is his own in the film's quotations and follows from the plan in the book.",
  },
  PHOTOGRAPH: {
    source: SIRIUS_BLACK,
    note: "Book 3. Book only: chapter 19, with his words quoted on his page; the Minister's newspaper is first told in chapter 10.",
  },
  SWITCH: {
    source: PETER_PETTIGREW,
    note: 'Book 3. Book only: chapter 19 has the switch, the spy, the street and the twelve Muggles. The film names none of these details.',
  },
  ALLY: {
    source: CROOKSHANKS,
    note: 'Book 3. Book only: chapter 19, told by Sirius. The film has nothing of it.',
  },
  HOMEOFFER: {
    source: BOOK_3,
    note: 'Book 3. Chapter 20 and the third film both have the offer and the shyness of it, and what it means to Harry. They talk in the tunnel in the book and in front of the castle in the film, so the story only says on the way.',
  },
  MOONRISE: {
    source: BOOK_3,
    note: 'Book 3. Chapter 20 and the third film both have the moon, the missed potion, the fight, the stolen wand and the escape. Whom Peter strikes differs, and is not told. In the film Lupin runs off towards a howl and is next seen in the forest.',
  },
  LAKESIDE: {
    source: ATTACK_AT_THE_GREAT_LAKE,
    note: "Book 3. Chapter 20 and the third film both have the lake, the swarm, Harry's failed spell, the light and the figure. Hermione is there only in the book. Who the figure is, and the shape of the light, are kept for 56.",
  },
  THREETURNS: {
    source: BOOK_3,
    note: 'Book 3. Chapter 21 and the third film both have his trust, the lack of proof, the three turns and the two lives. Which tower it is differs.',
  },
  HOURGLASS: {
    source: TIME_TURNER,
    note: 'Book 3. Chapter 21 and the third film both have the hourglass, McGonagall, the three hours and the rule.',
  },
  FLIGHT: {
    source: RESCUE_OF_SIRIUS_BLACK_AND_BUCKBEAK,
    note: 'Book 3. Chapter 21 and the third film both have the untying, the forest, the tower, the goodbye and the flight.',
  },
  FARBANK: {
    source: ATTACK_AT_THE_GREAT_LAKE,
    note: "Book 3. Chapter 21 and the third film both have the wait, the stag and the truth about the figure. In the film he understands just after the spell, as he says on Buckbeak's back, and in the book just before: the last two sentences do not say when.",
  },
  STAG: {
    source: BOOK_3,
    note: 'Book 3. Book only: chapter 21 has the stag coming back and the name Prongs; Lupin confirms it in chapter 22. The film does not say why it is a stag. The Italian nickname is the one Italian Wikipedia gives.',
  },
  RESIGNS: {
    source: REMUS_LUPIN,
    note: 'Book 3. Chapter 22 and the third film both have the resignation, the reason, the map given back and the farewell. The talk about Pettigrew is left out: Dumbledore has it in the book and Lupin in the film. That he is the best teacher is said only in the book, and is left out.',
  },
  FIREBOLTGIFT: {
    source: SIRIUS_BLACK,
    note: "Book 3. Chapter 22 has the letter in which he says it was he; in the third film the broom arrives at the end with one of Buckbeak's feathers. When Harry received it is not told, because the two differ.",
  },
  WORDSLIPS: {
    source: SEVERUS_SNAPE,
    note: 'Book 3. Book only: chapter 22. The film does not say who gave the secret away.',
  },
  LIFEDEBT: {
    source: ALBUS_DUMBLEDORE,
    note: 'Book 3. Book only: chapter 22. His pages have the bond and the day Harry may be glad; the line on the dead is on the quotations page and is paraphrased.',
  },
  SECONDTIME: {
    source: SYBILL_TRELAWNEY,
    note: 'Book 3. Book only: chapter 22, with her lost memory in chapter 16. Her page has the two real predictions and the pay rise.',
  },
  TINYOWL: {
    source: CROOKSHANKS,
    note: 'Book 3. Book only: chapter 22. The film has no owl. Its name comes in a later book and is not used.',
  },
  GODFATHER: {
    source: BOOK_3,
    note: 'Book 3. Book only: chapter 22; the exchange is on the quotations page and is paraphrased. The film leaves it out.',
  },
}
