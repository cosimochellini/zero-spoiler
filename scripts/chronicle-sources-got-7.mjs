// Verification sources for the Game of Thrones chronicles of seasons 7 and 8
// (#2763), the seventh and eighth stages, kept apart from the older files so
// that none outgrows react-doctor's source-length limit (#1931). Every story
// of these seasons is the show's alone, so its key is "episode:chapter" with
// chapter 344, which only orders it, or the episode alone. The shape is the
// older files': character id, then the key, then the page and the note.
// scripts/chronicle-verification.mjs merges the four files and fails on a key
// two of them hold, so a season-7 or season-8 note goes here alone.

/* eslint-disable @typescript-eslint/no-unused-vars -- cited by the season-7 and season-8 chronicles of #2763 */
const SHOW = 'https://gameofthrones.fandom.com/wiki/'
// Seasons 7 and 8. Each title is the Game of Thrones Wiki's episode page, as
// `npm run provenance:pin -- --series game-of-thrones` pinned it; a title a
// place, an event or a book already holds carries its qualifier.
const EPISODE_61 = `${SHOW}Dragonstone_(episode)`
const EPISODE_62 = `${SHOW}Stormborn`
const EPISODE_63 = `${SHOW}The_Queen's_Justice`
const EPISODE_64 = `${SHOW}The_Spoils_of_War`
const EPISODE_65 = `${SHOW}Eastwatch`
const EPISODE_66 = `${SHOW}Beyond_the_Wall_(episode)`
const EPISODE_67 = `${SHOW}The_Dragon_and_the_Wolf`
const EPISODE_68 = `${SHOW}Winterfell_(Game_of_Thrones)`
const EPISODE_69 = `${SHOW}A_Knight_of_the_Seven_Kingdoms_(Game_of_Thrones)`
const EPISODE_70 = `${SHOW}The_Long_Night`
const EPISODE_71 = `${SHOW}The_Last_of_the_Starks`
const EPISODE_72 = `${SHOW}The_Bells`
const EPISODE_73 = `${SHOW}The_Iron_Throne`
/* eslint-enable @typescript-eslint/no-unused-vars -- back on after the episode pages */

/** The notes of seasons 7 and 8, by character; each cast group's child adds its own. */
export const GAME_OF_THRONES_STAGE_7_SOURCES = {
  // King’s Landing (#2766).
  'cersei-lannister': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the King’s Landing synopsis (GOT701): the map of Westeros Cersei is having painted on a floor, Tyrion’s return with Daenerys at the head of an armada, Jaime’s warning that they are losing the war with no Lannister line left to inherit the throne, Cersei’s answer that Tommen betrayed them, the ironborn fleet sailing into King’s Landing and her plan to ally with Euron, his offer in the throne room and his proposal of marriage, her refusal over his oath-breaking and his murder of his brother Balon, and his promise to return with a gift. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the King’s Landing synopsis (GOT702): Cersei’s speech urging the Reach lords, Randyll Tarly among them, to stay loyal and not follow House Tyrell to Daenerys, her warning that the Dothraki and Unsullied would pillage their lands, Randyll’s point about the three dragons and Qyburn’s answer that he is at work on a solution; Qyburn leading her to the dragon skulls beneath the Red Keep, his spies’ report of the dragon wounded by a spear at Meereen, the scorpion, and its bolt piercing the skull of Balerion, Aegon the Conqueror’s dragon, which pleases her. The Qyburn page (season 7) has him invite Cersei to test the scorpion on the skull. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703): Euron parading Yara, Ellaria and Tyene through the city to the Red Keep, Cersei accepting the gift and the alliance, the reward once the war is over, Euron named commander of her naval forces and Jaime of her armies; the cell with Gregor and Qyburn, Cersei kissing Tyene with the poison as justice for Myrcella, Qyburn confirming that the girl will die though not when, Ellaria kept alive to watch; the next morning the visitor from Braavos, the Iron Bank’s representative, and Cersei’s vow to pay the Crown’s debts in full within a fortnight. The banker is left unnamed: his record is pending (season-7 King’s Landing inventory). No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the King’s Landing synopsis (GOT704): the gold of Highgarden on its way to the capital while the army seizes grain in the Reach, the Iron Bank’s envoy received again by the floor map, the gold paying the Crown’s debt, his flattery that she is as cunning as Tywin if not more so, her wish for new loans to hire sellswords, Qyburn’s overtures to the Golden Company, the largest company of the Free Cities, and the envoy’s approval once the bank receives her gold. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the King’s Landing synopsis (GOT705): Jaime’s report of the defeat, that no soldiers or sellswords can match the Dothraki and Qyburn’s scorpion only angered Drogon, Olenna’s confession to Joffrey’s murder and Tyrion’s innocence, Cersei’s fury that Olenna ought to have died screaming and her resolve to fight rather than surrender; later Jaime finding Qyburn with Cersei in her chambers (the Qyburn page, season 7: she dismisses Qyburn when Jaime walks in), Jaime’s account of the meeting with Tyrion and Daenerys’s armistice against the army of the dead, Cersei knowing that Bronn arranged it, her pregnancy with Jaime’s child and her warning never to betray her again. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Qyburn’s word of the arrival, Cersei’s order to Gregor to kill Daenerys, Tyrion and Jon if anything goes wrong; at the Dragonpit the wight charging Cersei before Sandor pulls it back on its chain, her offered terms for the war against the dead on condition that Jon stay out of her war with Daenerys, Jon’s declaration for Daenerys and Cersei storming out; Tyrion alone with her, Gregor at hand and no order given; her agreement to march the army north; then in the map room her telling Jaime that Euron has gone to Essos for the Golden Company, Gregor blocking Jaime, and no order given to kill him as he leaves. No book tells the season, so 344 orders it.',
    },
  },
  'jaime-lannister': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the King’s Landing synopsis (GOT701): the painted map, Jaime’s guess that Daenerys will land at Dragonstone, his warning that they are losing the war, with all their children dead and no Lannister line to inherit, that they need allies and that House Frey has been exterminated; Cersei’s alliance with Euron, whose fleet sails in, Jaime calling the Greyjoys oath breakers, questioning Euron’s trustworthiness in the throne room, and Euron praising his swordsmanship while implying that his lost hand makes him inadequate for the wars ahead. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the King’s Landing synopsis (GOT702): after Cersei’s audience, Jaime meeting Randyll Tarly in private and wanting him as his general, Randyll’s unwillingness to break fealty to Olenna and wariness of Lannisters who cut throats at weddings, Jaime’s reminder of Randyll’s oath to the Iron Throne, his argument that Cersei is preferable to Daenerys and her foreign armies, and his promise that Cersei will make Randyll Warden of the South. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703) for the commands given to Euron and Jaime and Euron asking for tips about her tastes to Jaime’s silent fury; the Highgarden synopsis for Jaime, Randyll and Bronn leading the army, Olenna alone in her study, Casterly Rock a set-up with a token garrison and its stores emptied, Jaime having talked Cersei out of having her flayed or beheaded, the poison poured into her wine with the promise of a painless death, Olenna drinking, then her confession to Joffrey’s murder and her wish that Cersei know. Her death is her status step at 63; the story does not tell it. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the Reach synopsis (GOT704): the Tyrell gold sent ahead to King’s Landing, the bag of gold for Bronn short of the promised castle; the Dothraki charge on the army, Drogon burning through its lines, Jaime rallying his men, Dickon Tarly stabbing the Dothraki who has Jaime, Jaime sending Bronn to Qyburn’s scorpion, the bolt in Drogon’s shoulder and his fall, Daenerys dismounted beside him, Jaime’s charge with a spear, Bronn tackling him off his horse as Drogon breathes fire, and Jaime sinking in the river under his armour. His rescue is episode 65’s. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the Reach synopsis (GOT705) for Bronn pulling Jaime from the Blackwater Rush; the King’s Landing synopsis for Jaime’s report to Cersei, that they cannot beat Daenerys, Olenna’s confession, Cersei’s resolve, Bronn’s pretended sparring beneath the Red Keep among the dragon skulls, Tyrion waiting, Jaime’s anger that Tyrion killed Tywin, Tyrion’s answer that Tywin knew him innocent and still condemned him, Daenerys’s terms; then Jaime telling Cersei of the meeting, which she already knows of, her pregnancy and her warning never to betray her again. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Jaime and Bronn on the walls watching the Unsullied and the Dothraki; at the Dragonpit Jaime ordering Euron to sit down, his horror at the wight, Cersei storming out and Brienne begging him to reconsider; Jaime meeting Tyrion on his way to Cersei, unable to convince her, wishing him luck; Cersei’s agreement to march north, then in the map room her revelation that Euron has gone for the Golden Company, Jaime’s resolve to honour the pledge, Gregor blocking his way, no order given, and Jaime riding out of the city as snow begins to fall. No book tells the season, so 344 orders it.',
    },
  },
  'bronn': {
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the Reach synopsis (GOT704): the bag of gold from Jaime short of the promised noble wife and castle, Bronn asking for Highgarden and Jaime’s refusal, Bronn sent to help Randyll and Dickon Tarly seize grain and taunting Dickon after his first battle; Bronn urging Jaime to ride for King’s Landing when the Dothraki come, Jaime staying, Bronn sent to the scorpion, losing his gold, killing a Dothraki with a bolt and hitting Drogon in the right shoulder, jumping clear as Drogon burns the scorpion, and tackling Jaime off his horse into the river as Drogon breathes fire. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the Reach synopsis (GOT705): Bronn pulling Jaime from the Blackwater Rush, his reason (nobody kills Jaime before Bronn is paid), Jaime’s fear of three dragons, Bronn’s plan not to be around and his quip that the river is safer than Cersei; the King’s Landing synopsis for Bronn leading Jaime to a sparring session among the dragon skulls beneath the Red Keep, in truth a secret meeting with Tyrion, and Jaime’s anger that Bronn arranged it. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Jaime and Bronn on the walls as the Unsullied line up and the Dothraki ride in, Bronn’s unease at soldiers who fight with no promise of sex; at the arrival Tyrion reconnecting with Bronn, who concedes it is good to see him, the two greeting Podrick, who came with Brienne, and Podrick going off with Bronn. No book tells the season, so 344 orders it.',
    },
  },
  'gregor-clegane': {
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Cersei’s order to Gregor to kill Daenerys, Tyrion and Jon, in that order, if anything goes wrong; at the Dragonpit Sandor face to face with his brother for the first time in years, wondering what has happened to him and promising to end him yet; Gregor escorting Tyrion into Cersei’s office and closing the door, Cersei refraining from the order; Gregor blocking Jaime in the map room, Cersei not giving the order, and Jaime leaving. No book tells the season, so 344 orders it.',
    },
  },
  'qyburn': {
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the King’s Landing synopsis (GOT702): Randyll’s point about Daenerys’s dragons and Qyburn’s answer that he is at work on a solution; Qyburn leading Cersei to the dragon skulls beneath the Red Keep, his spies’ report of the dragon wounded by a spear at Meereen, proof the dragons are not invincible, the scorpion, a long-range weapon, and its bolt piercing Balerion’s skull, which pleases Cersei. The Qyburn page (season 7) has him invite her to test it on the skull. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703): the cell with Cersei and Gregor, Ellaria and Tyene chained, Cersei’s kiss with the long farewell for Myrcella’s murder, Qyburn confirming that when the girl dies is uncertain but that she will, Ellaria kept alive to watch. The Long farewell page (season 7) gives the poison’s name, Cersei misnaming it and Qyburn correcting her, and its prose (season 5) that Ellaria poisoned Myrcella with it; the same page says the time it takes depends on the victim’s constitution. The Italian name, il lungo addio (Lungo Addio), is Italian Wikipedia’s “Casa Martell” (https://it.wikipedia.org/wiki/Casa_Martell, pinned), which names Ellaria’s poison so. Tyene’s death is her status step at 63; the story says only that it is certain. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: `${SHOW}Qyburn`,
      note: 'Show: the Qyburn page, season 7 (GOT705): upon Jaime’s return to King’s Landing and his secret meeting with Tyrion, Qyburn reveals to Cersei that she is pregnant, and she dismisses Qyburn after Jaime walks in, to tell her brother in private. The Eastwatch synopsis has Qyburn visiting Cersei when Jaime enters. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Qyburn telling Cersei of the arrival of Daenerys’s party with no sign of Daenerys; Cersei, Jaime, Qyburn and Euron representing the Iron Throne at the Dragonpit; Sandor freeing the wight from its crate and slicing it in half, the Lannisters recoiling, a fascinated Qyburn briefly examining it before Jon shows fire and a dragonglass dagger destroying it. The episode says Sandor slices off one of the wight’s hands; the Qyburn page (season 7, its caption and text) says Qyburn examines the severed hand and gives it to Jon. No book tells the season, so 344 orders it.',
    },
  },
  'euron-greyjoy': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the King’s Landing synopsis (GOT701): the Greyjoy fleet sailing into King’s Landing and Cersei’s planned alliance; Euron in the throne room seeking revenge on Yara and Theon for leaving with part of the fleet and proposing to murder their enemies, Tyrion included; his praise of Jaime’s swordsmanship with the hint about Jaime’s lost hand; his boast of the Iron Fleet as the greatest Westeros has seen; his proposal of marriage, refused for his oath-breaking and his murder of Balon; his promise of a gift on his return. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the Blackwater Bay synopsis (GOT702): Euron’s fleet ambushing Yara’s, which carries her Dornish allies, the Silence ramming Yara’s ship with Euron leading the boarding party, Euron killing Obara with her own spear and strangling Nymeria Sand, Obara’s half-sister, with her whip (left unnamed: the archive’s Nymeria Sand is the books’ record), Ellaria and her daughter Tyene taken captive (Tyene left unnamed: her show record opens at 63), the axe fight and Yara’s capture, Euron goading Theon to save her, Theon jumping overboard as Euron laughs, and the fleet sailing for King’s Landing while Yara’s burns. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the King’s Landing synopsis (GOT703): Euron parading Yara, Ellaria and Tyene through the streets to the Red Keep as the crowd pelts them with rotting fruit, Cersei accepting the gift and the alliance, his reward deferred until the war is over, his command of her naval forces, and his asking Jaime about her tastes; the Casterly Rock synopsis for the Iron Fleet coming up behind the Unsullied fleet and setting many ships ablaze, and the Euron Greyjoy page (season 7) for Euron, ordered to sail again, leading the Iron Fleet west to Casterly Rock. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the King’s Landing synopsis (GOT707): Euron at the Dragonpit among those representing the Iron Throne, threatening to kill Yara unless Theon yields to him and deriding Tyrion’s dwarfism, Jaime ordering him to sit and Cersei repeating it before he obeys; after the wight, his question whether the dead can swim, Jon’s no, his announced withdrawal of his fleet to the Iron Islands, nothing having terrified him until now, and his parting words to Daenerys to find him when they are the only two left alive; Cersei later telling Jaime that Euron has gone to Essos to ferry the Golden Company back. No book tells the season, so 344 orders it.',
    },
  },
}
