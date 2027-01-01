const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK_5 = `${WIKI}Harry_Potter_and_the_Order_of_the_Phoenix`
const ALICIA_SPINNET = `${WIKI}Alicia_Spinnet`
const ANGELINA_JOHNSON = `${WIKI}Angelina_Johnson`
const ARGUS_FILCH = `${WIKI}Argus_Filch`
const BARNABAS_THE_BARMY = `${WIKI}Barnabas_the_Barmy`
const BARRY_RYAN = `${WIKI}Barry_Ryan`
const DENNIS_CREEVEY = `${WIKI}Dennis_Creevey`
const DOBBY = `${WIKI}Dobby`
const DOLORES_UMBRIDGE = `${WIKI}Dolores_Umbridge`
const DRACO_MALFOY = `${WIKI}Draco_Malfoy`
const OWN = '%27s_'
const DUMBLEDORE_S_ARMY = `${WIKI}Dumbledore${OWN}Army`
const DECREE = 'Educational_Decree_Number_'
const EDUCATIONAL_DECREE_NUMBER_TWENTY_FIVE = `${WIKI}${DECREE}Twenty-Five`
const EDUCATIONAL_DECREE_NUMBER_TWENTY_FOUR = `${WIKI}${DECREE}Twenty-Four`
const ENCHANTED_COIN = `${WIKI}Enchanted_coin`
const GINEVRA_WEASLEY = `${WIKI}Ginevra_Weasley`
const GRAHAM_MONTAGUE = `${WIKI}Graham_Montague`
const GRISELDA_MARCHBANKS = `${WIKI}Griselda_Marchbanks`
const HERMES = `${WIKI}Hermes`
const LUNA_LOVEGOOD_S_LION_TOPPED_HAT = `${WIKI}Luna_Lovegood${OWN}lion-topped_hat`
const MARIETTA_EDGECOMBE = `${WIKI}Marietta_Edgecombe`
const MICHAEL_CORNER = `${WIKI}Michael_Corner`
const MINERVA_MCGONAGALL = `${WIKI}Minerva_McGonagall`
const MUNDUNGUS_FLETCHER = `${WIKI}Mundungus_Fletcher`
const MURTLAP_ESSENCE = `${WIKI}Murtlap_Essence`
const NEVILLE_LONGBOTTOM = `${WIKI}Neville_Longbottom`
const NICHOLAS = 'Nicholas_de_'
const NICHOLAS_DE_MIMSY_PORPINGTON = `${WIKI}${NICHOLAS}Mimsy-Porpington`
const QUIRINUS_QUIRRELL = `${WIKI}Quirinus_Quirrell`
const ROOM_OF_REQUIREMENT = `${WIKI}Room_of_Requirement`
const SEVERUS_SNAPE = `${WIKI}Severus_Snape`
const STURGIS_PODMORE = `${WIKI}Sturgis_Podmore`
const SUSAN_BONES = `${WIKI}Susan_Bones`
const SYBILL_TRELAWNEY = `${WIKI}Sybill_Trelawney`
const TERRY_BOOT = `${WIKI}Terry_Boot`
const WEASLEY_IS_OUR_KING = `${WIKI}Weasley_is_Our_King`
const WILFRED_THE_WISTFUL = `${WIKI}Wilfred_the_Wistful`
const WILHELMINA_GRUBBLY_PLANK = `${WIKI}Wilhelmina_Grubbly-Plank`
const ZACHARIAS_SMITH = `${WIKI}Zacharias_Smith`

/** The page behind each of these scenes, and what it confirms. */
export const PHOENIX_AUTUMN_NOTES = {
  PH2_PERCYLETTER: {
    source: HERMES,
    note: "Book 5. Chapter 108 (book 5, chapter 14): the pages of Hermes, Ron and the book have the owl, the advice and the fire. Book only: the film's list of differences says the letter is cut.",
  },
  PH2_DUNGBOMBS: {
    source: ARGUS_FILCH,
    note: "Book 5. Chapter 108 (book 5, chapter 14): the pages of Filch, Cho and the book have the parcel, the tip-off and Cho's word. Who gave the tip is left out: Hermione only guesses it at 112. Book only.",
  },
  PH2_BUST: {
    source: NICHOLAS_DE_MIMSY_PORPINGTON,
    note: 'Book 5. Chapter 108 (book 5, chapter 14): the pages of Nick and Peeves have the bust, the plan, the warning to Harry and the Baron. Book only: neither ghost nor poltergeist is in film 5.',
  },
  PH2_ONEOCLOCK: {
    source: STURGIS_PODMORE,
    note: 'Book 5. Chapter 108 (book 5, chapter 14): his page quotes the newspaper article. The reason, told at 120, is left out. Book only: he is cut from the film.',
  },
  PH2_WEREWOLFLAW: {
    source: BOOK_5,
    note: "Book 5. Chapter 108 (book 5, chapter 14): the book's page has the fire, the law, Lupin's trouble and Fudge's fear. Book only: the film has no talk through the fire.",
  },
  PH2_RESIGN: {
    source: GRISELDA_MARCHBANKS,
    note: 'Book 5. Chapter 109 (book 5, chapter 15): her page quotes the newspaper; his has the resignation. Book only: in the film her name is at most on a prop.',
  },
  PH2_INQUISITOR: {
    source: DOLORES_UMBRIDGE,
    note: "Book 5. Chapter 109 (book 5, chapter 15) and film 5: the film's plot and cast notes have the post and the inspections of Flitwick and Trelawney, as the book does. Only what both tell; no dismissal is told.",
  },
  PH2_SEER: {
    source: SYBILL_TRELAWNEY,
    note: "Book 5. Chapter 109 (book 5, chapter 15): her page has the clipboard, the request and the danger; Cassandra's page has the family tie. What comes of it is left out. Book only: the film does not name Cassandra.",
  },
  PH2_COUGH: {
    source: MINERVA_MCGONAGALL,
    note: "Book 5. Chapter 109 (book 5, chapter 15): her page and the book's have the cough, the silence and the cold answers. Book only: in film 5 the two argue, but no inspection of her class is listed.",
  },
  PH2_DRAWBACK: {
    source: QUIRINUS_QUIRRELL,
    note: "Book 5. Chapter 109 (book 5, chapter 15): the book's page quotes the exchange and has the week, Angelina and the five points. Book only.",
  },
  PH2_MURTLAP: {
    source: MURTLAP_ESSENCE,
    note: 'Book 5. Chapter 109 (book 5, chapter 15): the pages of the remedy, of Hermione and of Ron have the bowl, the idea and the refusal. Book only: the film has no bowl.',
  },
  PH2_HOGSHEAD: {
    source: DUMBLEDORE_S_ARMY,
    note: "Book 5. Chapter 110 (book 5, chapter 16) and film 5: the film's dialogue has the meeting, the need for a proper teacher, Cedric, the Patronus and the Basilisk; the page of the parchment describes the signed list in both. The name of the group is left out (112).",
  },
  PH2_SWORDTALE: {
    source: TERRY_BOOT,
    note: "Book 5. Chapter 110 (book 5, chapter 16): Terry's page has the visit, the portrait and the question; Anthony's has his support. Book only: in the film Neville tells of the Basilisk.",
  },
  PH2_DARKONE: {
    source: MICHAEL_CORNER,
    note: "Book 5. Chapter 110 (book 5, chapter 16): his page and Ron's have the ball, the end of the year and Ron's temper. That it ends later is left out, and nothing says it lasts. Book only: the film does not tell it.",
  },
  PH2_WHERESPROOF: {
    source: ZACHARIAS_SMITH,
    note: 'Book 5. Chapter 110 (book 5, chapter 16): his page and the one of the parchment have how he came, Cedric, the metal instrument and the last signature. Book only: the film does not name him.',
  },
  PH2_AUNTSNEWS: {
    source: SUSAN_BONES,
    note: 'Book 5. Chapter 110 (book 5, chapter 16): her page has the plait, the Patronus and the aunt. Book only: in the film Luna asks. That the Patronus is a stag is known since book 3.',
  },
  PH2_TOOYOUNG: {
    source: DENNIS_CREEVEY,
    note: 'Book 5. Chapter 110 (book 5, chapter 16): the pages of the two brothers have the broken rule, the surprise and the group they join. Book only: in the film they are at most names on the list.',
  },
  PH2_BANNED: {
    source: EDUCATIONAL_DECREE_NUMBER_TWENTY_FOUR,
    note: "Book 5. Chapter 111 (book 5, chapter 17) and film 5: the decree's page has both wordings: groups disbanded and expulsion are in book and film; the three students and the permission are the book’s alone and left out. Who told her is left out (121).",
  },
  PH2_OBVIOUSLY: {
    source: SEVERUS_SNAPE,
    note: "Book 5. Chapter 111 (book 5, chapter 17) and film 5: the film's dialogue has the two questions; his page cites the same chapter for the refused post, and the book's page has Harry listening. Harry's ruined potion and Ron's knock on the head are left out: one medium each.",
  },
  PH2_WRONGJOKE: {
    source: DRACO_MALFOY,
    note: "Book 5. Chapter 111 (book 5, chapter 17): Draco's page and the book's have the taunt, the attack and his surprise. What happened to the parents is known since book 4 (87); where they are now is left for 117. Book only.",
  },
  PH2_HURTWING: {
    source: WILHELMINA_GRUBBLY_PLANK,
    note: "Book 5. Chapter 111 (book 5, chapter 17): her page and the book's have the injury, the care and the warning. Who hurt the owl is left out: a guess of Hermione's at 112. Book only: the film's list of differences says it is cut.",
  },
  PH2_HANDINFIRE: {
    source: BOOK_5,
    note: "Book 5. Chapter 111 (book 5, chapter 17): the book's page has the talk, his approval and the hand in the fire. Book only: the film's list of differences says it is cut.",
  },
  PH2_BLACKVEIL: {
    source: MUNDUNGUS_FLETCHER,
    note: "Book 5. Chapter 111 (book 5, chapter 17): his page and the pub's have the veil, the ban and Sirius who tells it. Who banned him, and why, is left out. Book only: Mundungus is not in film 5.",
  },
  PH2_ROOMFORUS: {
    source: ROOM_OF_REQUIREMENT,
    note: "Book 5. Chapter 112 (book 5, chapter 18) and film 5: both have the room, what it does and Harry's lessons. How it is found differs (Dobby in the book, Neville in the film) and is left out.",
  },
  PH2_ELFTIP: {
    source: DOBBY,
    note: "Book 5. Chapter 112 (book 5, chapter 18): his page has the hats, the room and Winky; the book's has Hedwig's return. Book only: Dobby is not in film 5.",
  },
  PH2_TROLLBALLET: {
    source: BARNABAS_THE_BARMY,
    note: 'Book 5. Chapter 112 (book 5, chapter 18): his page has the trolls, the tapestry and the place; the page of the room has the three walks past the wall. Book only.',
  },
  PH2_SLEEVE: {
    source: MARIETTA_EDGECOMBE,
    note: "Book 5. Chapter 112 (book 5, chapter 18), where she gets her first name: her page and Cho's have the distrust, the list and the sleeve. Her surname (121) and later part are left out; the look is told as the book tells it. Book only.",
  },
  PH2_DANAME: {
    source: GINEVRA_WEASLEY,
    note: 'Book 5. Chapter 112 (book 5, chapter 18): her page quotes the exchange with Cho. Book only: in the film the name is on the list already. The Italian has Esercitazioni Segrete, in short ES, as the Italian wiki gives it.',
  },
  PH2_FIRSTWIN: {
    source: NEVILLE_LONGBOTTOM,
    note: 'Book 5. Chapter 112 (book 5, chapter 18): his page has the missing partner, the disarming of Harry and the change to Ron and Hermione. Book only: how the film shows the lesson was not found.',
  },
  PH2_COINS: {
    source: ENCHANTED_COIN,
    note: "Book 5. Chapter 113 (book 5, chapter 19): the coin's page has the numbers and the warmth; her page quotes Terry. Book only.",
  },
  PH2_EYEBROWS: {
    source: ALICIA_SPINNET,
    note: "Book 5. Chapter 113 (book 5, chapter 19): the pages of Alicia, Bletchley and Madam Pomfrey have the jinx, the fourteen witnesses, Snape's answer and the cure. Book only: there is no Quidditch in film 5.",
  },
  PH2_NOHOMEWORK: {
    source: ANGELINA_JOHNSON,
    note: 'Book 5. Chapter 113 (book 5, chapter 19): her page quotes McGonagall, and the page of the match has the booked pitch. Book only.',
  },
  PH2_LIONHAT: {
    source: LUNA_LOVEGOOD_S_LION_TOPPED_HAT,
    note: "Book 5. Chapter 113 (book 5, chapter 19): the hat's page has the lion, the wand and the roar Harry hears; Angelina's has the goal. Book only.",
  },
  PH2_KINGSONG: {
    source: WEASLEY_IS_OUR_KING,
    note: 'Book 5. Chapter 113 (book 5, chapter 19): the pages of the song, the match and Angelina have the badges, the four goals, the Snitch and Ron who leaves. Book only.',
  },
  PH2_LATEBLUDGER: {
    source: GRAHAM_MONTAGUE,
    note: 'Book 5. Chapter 113 (book 5, chapter 19): the pages of Montague, Angelina, Madam Hooch and Alicia have the choice, the late Bludger, the scolding and the lines. Book only.',
  },
  PH2_LIFEBAN: {
    source: EDUCATIONAL_DECREE_NUMBER_TWENTY_FIVE,
    note: 'Book 5. Chapter 113 (book 5, chapter 19): the pages of the match, of Katie and of the decree have the insults, the fight, the three Chasers and the ban. It is told as what she says; the ban ends at 132. Book only.',
  },
  PH4_STATUE: {
    source: WILFRED_THE_WISTFUL,
    note: 'Book 5. Chapter 108 (book 5, chapter 14): his page has the statue and the cat that disappears behind it. Book only.',
  },
  PH4_BOOTSAVE: {
    source: BARRY_RYAN,
    note: 'Book 5. Chapter 113 (book 5, chapter 19): Barry Ryan’s page has the save and that Ron copies it by accident; Zamojski’s has the best Chaser in Poland. Book only.',
  },
}
