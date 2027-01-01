const WIKI = 'https://harrypotter.fandom.com/wiki/'
const PAGE_1994_QUIDDITCH_WORLD_CUP = `${WIKI}1994_Quidditch_World_Cup`
const BOOK_4 = `${WIKI}Harry_Potter_and_the_Goblet_of_Fire`
const AIDAN_LYNCH = `${WIKI}Aidan_Lynch`
const ALI_BASHIR = `${WIKI}Ali_Bashir`
const AMOS_DIGGORY = `${WIKI}Amos_Diggory`
const ARABELLA_FIGG = `${WIKI}Arabella_Figg`
const ARCHIE_AYMSLOWE = `${WIKI}Archie_Aymslowe`
const ARTHUR_WEASLEY = `${WIKI}Arthur_Weasley`
const BASIL = `${WIKI}Basil`
const BERTHA_JORKINS = `${WIKI}Bertha_Jorkins`
const BRODERICK_BODE = `${WIKI}Broderick_Bode`
const BULGARIAN_NATIONAL_QUIDDITCH_TEAM = `${WIKI}Bulgarian_National_Quidditch_team`
const CEDRIC_DIGGORY = `${WIKI}Cedric_Diggory`
const CHOCOLATE_CAKE = `${WIKI}Chocolate_cake`
const CLARA_IVANOVA = `${WIKI}Clara_Ivanova`
const COBBING = `${WIKI}Cobbing`
const DOT = `${WIKI}Dot`
const FRANK_BRYCE = `${WIKI}Frank_Bryce`
const HOGWARTS_GIANT_SQUID = `${WIKI}Hogwarts_Giant_Squid`
const KEVIN_WIZARD = `${WIKI}Kevin_(wizard)`
const LEPRECHAUN_GOLD = `${WIKI}Leprechaun_gold`
const LUCIUS_MALFOY = `${WIKI}Lucius_Malfoy`
const LUDOVIC_BAGMAN = `${WIKI}Ludovic_Bagman`
const OWN = '%27s_'
const MOLLY_WEASLEY_S_LETTER_TO_VERNON_AND_PETUNIA_DURSLEY = `${WIKI}Molly_Weasley${OWN}letter_to_Vernon_and_Petunia_Dursley`
const MURDER_OF_THE_RIDDLE_FAMILY = `${WIKI}Murder_of_the_Riddle_family`
const NARCISSA_MALFOY = `${WIKI}Narcissa_Malfoy`
const OBLANSK = `${WIKI}Oblansk`
const OLIVER_WOOD = `${WIKI}Oliver_Wood`
const OTTO_BAGMAN = `${WIKI}Otto_Bagman`
const PERCY_WEASLEY = `${WIKI}Percy_Weasley`
const PERKINS_S_TENT = `${WIKI}Perkins${OWN}tent`
const PIGWIDGEON = `${WIKI}Pigwidgeon`
const ROBERTS_20TH_CENTURY = `${WIKI}Roberts_(20th_century)`
const SEAMUS_FINNIGAN_S_MOTHER = `${WIKI}Seamus_Finnigan${OWN}mother`
const TON_TONGUE_TOFFEE = `${WIKI}Ton-Tongue_Toffee`
const TROY = `${WIKI}Troy`
const VEELA = `${WIKI}Veela`
const VIKTOR_KRUM = `${WIKI}Viktor_Krum`
const WEASLEYS_WIZARD_WHEEZES = `${WIKI}Weasleys%27_Wizard_Wheezes`
const WILLIAM_WEASLEY = `${WIKI}William_Weasley`
const WINKY = `${WIKI}Winky`

/** The page behind each of these scenes, and what it confirms. */
export const GOBLET_OPENING_NOTES = {
  BROKENLEG: {
    source: ARABELLA_FIGG,
    note: 'Book 1. Book 1, chapter 2, for the photographs, the cat, the leg and the zoo. Book only: no film names her, and the show only mentions her cats in episode 1. Her first name and everything from book 5 are left out.',
  },
  STALECAKE: {
    source: CHOCOLATE_CAKE,
    note: 'Book 1. Book 1, chapter 3: the page of the cake quotes the passage with the television, and the pages of Mrs Figg, Dudley and his bike have the crutches. Book only.',
  },
  TICKLED: {
    source: HOGWARTS_GIANT_SQUID,
    note: "Book 1. Book 1, chapter 16: the squid's page has the three boys, the cheerful afternoon and the lack of any hostility. Book only.",
  },
  AWARDGUESS: {
    source: HOGWARTS_GIANT_SQUID,
    note: "Book 2. Book 2, chapter 13: the squid's page cites it for Ron's guess and says that it was wrong. Book only.",
  },
  LISTENER: {
    source: FRANK_BRYCE,
    note: 'Book 4. Chapter 58 (book 4, chapter 1) and film 4, whose page and quotes have the stairs, the voices, the snake and the curse. Left out: the third man of the film, who is not there in the book; Frank’s past and his talk with Voldemort, which the film drops. The plan is not explained.',
  },
  DINNERCLOTHES: {
    source: MURDER_OF_THE_RIDDLE_FAMILY,
    note: 'Book 4. Chapter 58 (book 4, chapter 1). Book only: the film leaves out the past of the house. Who killed them, and how they are related to Voldemort, comes later and is not touched.',
  },
  PUBTALK: {
    source: DOT,
    note: 'Book 4. Chapter 58 (book 4, chapter 1): her page has the pub, the temper and her words after the release. Book only.',
  },
  NEVERBACK: {
    source: BERTHA_JORKINS,
    note: 'Book 4. Chapter 58 (book 4, chapter 1): the plot has her capture, the information and the murder, heard by Frank. What she knew, and where and how Pettigrew met her, is told later and is left out. Book only: the film never mentions her.',
  },
  SCARLETTER: {
    source: BOOK_4,
    note: 'Book 4. Chapter 59 (book 4, chapter 2): the plot has the scar, the three choices and what the letter leaves out. Book only: in the film Harry wakes at The Burrow and writes from the train.',
  },
  STAMPS: {
    source: MOLLY_WEASLEY_S_LETTER_TO_VERNON_AND_PETUNIA_DURSLEY,
    note: "Book 4. Chapter 60 (book 4, chapter 3): the page of the letter, the plot and Vernon's page. Book only: the film has no Dursleys.",
  },
  TONGUE: {
    source: TON_TONGUE_TOFFEE,
    note: 'Book 4. Chapter 61 (book 4, chapter 4): the page of the toffee and the pages of Dudley and Petunia. How long the tongue gets is told a chapter later and is left out. Book only.',
  },
  WHEEZES: {
    source: WEASLEYS_WIZARD_WHEEZES,
    note: 'Book 4. Chapter 62 (book 4, chapter 5): the page of the business and the plot. Book only: the film does not mention it.',
  },
  PIGNAME: {
    source: PIGWIDGEON,
    note: "Book 4. Chapter 62 (book 4, chapter 5), and the end of book 3 for the gift. Book only. The short name is Pig in English and Leo in Italian, as the Italian wiki's page of the owl has it.",
  },
  LAWNMOWER: {
    source: OTTO_BAGMAN,
    note: 'Book 4. Chapter 62 (book 4, chapter 5): his page quotes Arthur. Book only.',
  },
  CAULDRONS: {
    source: PERCY_WEASLEY,
    note: "Book 4. Chapter 62 (book 4, chapter 5): the pages of Percy, Mr Crouch and the cauldrons. Mr Crouch's page cites this chapter for the joke. Book only: Percy is not in the film.",
  },
  EARRING: {
    source: WILLIAM_WEASLEY,
    note: "Book 4. Chapter 62 (book 4, chapter 5): the pages of both brothers, with Harry's first impression and the talk at dinner. Book only: neither brother is in the film.",
  },
  OLDBOOT: {
    source: AMOS_DIGGORY,
    note: 'Book 4. Chapter 63 (book 4, chapter 6) and film 4: the quotes of the film have the meeting, the shared job, the surprise and the boot. The boasting about Quidditch is book only and has its own story. How each of them lands differs and is left out.',
  },
  SORELOSERS: {
    source: CEDRIC_DIGGORY,
    note: 'Book 4. Chapter 63 (book 4, chapter 6): the plot and the page of Cedric. The fall is in book 3, chapter 9. Book only: in the film Amos does not boast, and the twins do not know Cedric.',
  },
  TWOFIELDS: {
    source: BASIL,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): his page quotes the directions and has the clothes; the page of Payne has the Diggorys. Book only: nobody checks in at the campsite in the film.',
  },
  MEMORY: {
    source: ROBERTS_20TH_CENTURY,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): his page has the coins, the wizard at the door and the charms repeated every day. Book only.',
  },
  MATCHBOX: {
    source: ARTHUR_WEASLEY,
    note: "Book 4. Chapter 64 (book 4, chapter 7): his page has the tents, the matches and Hermione's help. Book only: in the film the tent is already up.",
  },
  SAMESMELL: {
    source: PERKINS_S_TENT,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): the page of the tent quotes the passage. It is a likeness Harry notices and nothing more. Book only.',
  },
  SLUG: {
    source: KEVIN_WIZARD,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): his page has the wand, the slug and the accident. Book only.',
  },
  NIGHTDRESS: {
    source: ARCHIE_AYMSLOWE,
    note: "Book 4. Chapter 64 (book 4, chapter 7): his page has the nightdress, the trousers and Hermione's laughter. His surname comes from elsewhere and is left out. Book only.",
  },
  SHAMROCKS: {
    source: SEAMUS_FINNIGAN_S_MOTHER,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): her page has the tent, the Ministry and the question. Book only: in the film they meet nobody from school but Draco.',
  },
  RESERVE: {
    source: OLIVER_WOOD,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): his page quotes the passage. Book only: he is not in film 4.',
  },
  PASSERSBY: {
    source: BRODERICK_BODE,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): the pages of the five men, all pointed out by Arthur. First names told later are left out. Book only.',
  },
  WAGERS: {
    source: LUDOVIC_BAGMAN,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): the plot and the pages of Ludo, Roddy and Agatha. Book only: Ludo is not in the film.',
  },
  CARPETS: {
    source: ALI_BASHIR,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): his page quotes Mr Crouch and has the ban. Book only.',
  },
  WRONGNAME: {
    source: PERCY_WEASLEY,
    note: 'Book 4. Chapter 64 (book 4, chapter 7): his page has the wrong name and his embarrassment. Book only: Percy is not in the film.',
  },
  RONSHERO: {
    source: VIKTOR_KRUM,
    note: 'Book 4. Chapter 64 (book 4, chapter 7), where Ron calls him a genius before the match, and film 4, whose page says that Ron is obsessed with him. In the book he says it before the final and in the film after it, so the moment is not told, and neither is the match.',
  },
  MALFOYBOX: {
    source: LUCIUS_MALFOY,
    note: 'Book 4. Chapter 65 (book 4, chapter 8) and film 4, with a different remark in each: both are about the seats (which the film does not call good), so its words are not told. In the book they share one box and in the film they do not, so that is left out.',
  },
  TOPBOX: {
    source: NARCISSA_MALFOY,
    note: 'Book 4. Chapter 65 (book 4, chapter 8): her page quotes the look; the pages of Draco and Lucius have the gift and the seats. Book only: she is not in film 4.',
  },
  NOTDOBBY: {
    source: WINKY,
    note: 'Book 4. Chapter 65 (book 4, chapter 8): her page quotes the first words, and the plot has the seat. Told as Harry sees it: what the seat was really for comes in chapter 92 and is not hinted at. Book only.',
  },
  MIMING: {
    source: OBLANSK,
    note: 'Book 4. Chapter 65 (book 4, chapter 8): his page has the introductions, the name and the reply. Book only.',
  },
  GOLDRAIN: {
    source: LEPRECHAUN_GOLD,
    note: 'Book 4. Chapter 65 (book 4, chapter 8), with the binoculars from chapter 64: the pages of the gold and of the Omnioculars. What the gold is worth is told much later and is left out. Book only: the film has only a firework.',
  },
  BEWITCHED: {
    source: VEELA,
    note: 'Book 4. Chapter 65 (book 4, chapter 8): the pages of the Veela and of the referee. Book only.',
  },
  FIRSTGOAL: {
    source: TROY,
    note: "Book 4. Chapter 65 (book 4, chapter 8): his page has Levski's loss and the goal; the page of the World Cup quotes the speed of the passes. Book only: the film does not show the match.",
  },
  ONLYGOAL: {
    source: CLARA_IVANOVA,
    note: "Book 4. Chapter 65 (book 4, chapter 8): her page has the only goal, and the page of the World Cup the three Irish ones before it and the Snitch that saves Bulgaria's dignity. Book only.",
  },
  ELBOWS: {
    source: COBBING,
    note: "Book 4. Chapter 65 (book 4, chapter 8): the pages of the two fouls, Cobbing and Blatching, and Zograf's page for the goals. Book only.",
  },
  CRASH: {
    source: AIDAN_LYNCH,
    note: "Book 4. Chapter 65 (book 4, chapter 8): his page has both crashes, and Connolly's the help in the box. Book only.",
  },
  BLOODYNOSE: {
    source: PAGE_1994_QUIDDITCH_WORLD_CUP,
    note: "Book 4. Chapter 65 (book 4, chapter 8): the page of the World Cup has the nose, the race and the score of 170 to 160, and Krum's page the match ended on his terms. Book only: the film does not show the match.",
  },
  BEATERS: {
    source: BULGARIAN_NATIONAL_QUIDDITCH_TEAM,
    note: 'Book 4. Chapter 65 (book 4, chapter 8): the page of the team for the robes and the score, and the page of the Top Box for the handshakes. The library tells nothing that either man does alone in the match. Book only.',
  },
  PAYUP: {
    source: LUDOVIC_BAGMAN,
    note: "Book 4. Chapter 65 (book 4, chapter 8): the plot quotes Ludo's words to the twins. How he pays is told in chapter 94 and is left out. Book only.",
  },
}
