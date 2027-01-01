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
  // Winterfell and the North (#2767).
  'jon-snow': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Jon’s council, the maesters set to search for dragonglass, Tormund and the wildlings asked to man Eastwatch, every man and boy from 10 to 60 trained and every woman and girl as well; Sansa urging him to strip the Umbers and Karstarks of Last Hearth and Karhold for siding with the Boltons, Jon refusing to punish children for their fathers’ crimes, and Ned Umber and Alys Karstark kneeling to reaffirm their loyalty (Alys is left unnamed: her name is said in narration only, and her record is the books’); Jon chiding Sansa in private for questioning him before the lords; Wolkan’s message from Cersei demanding their submission. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Tyrion’s letter, Jon confirming it from the line Tyrion told him when they first met, Sansa’s view that it is too big a risk; Wolkan bringing Sam’s message from the Citadel of dragonglass beneath Dragonstone, Jon announcing to the lords that he will travel with Davos to White Harbor and sail to Dragonstone, Royce and Glover on Targaryens not being trusted, Lyanna urging the king to stay, Sansa appointed to rule in his absence; in the crypts Petyr’s declaration that he loves Sansa as he loved Catelyn, Jon seizing him by the throat and threatening to kill him if he touches her, and Jon riding south. Jon’s parentage stays out of every season-7 story. No book tells the season, so 344 orders it.',
    },
  },
  'sansa-stark': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Sansa urging Jon to strip the Umbers and Karstarks of their castles (the Ned Umber page, season 7: she suggests giving Last Hearth to an ally of Jon), Jon’s refusal, his rebuke in private that questioning him before the lords undermines him, her wish that he be smarter than their father and Robb, her warning not to underestimate Cersei; Brienne and Podrick sparring, Petyr asking whether she is happy, her answer that she is safe at Winterfell with Brienne as her sworn shield and wants only peace and quiet, Petyr leaving as Brienne comes over, and her reply that the Knights of the Vale turned the battle and that she knows what Petyr wants. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Tyrion’s letter, Sansa remembering that Tyrion was kind to her, wondering whether it is truly from him and calling it too big a risk; her renewed objection at the lords’ meeting, Jon appointing her to rule the North in his absence and her acceptance; their farewell, Sansa watching from the battlements as Jon and Davos ride south, and Petyr gazing at her as he comes out of the catacombs. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Wolkan’s count of about 4,000 bushels of wheat, Sansa seeing that there is not enough for the winter and calling for granaries, her order to Yohn Royce to have the armour outfitted with leather for warmth, Petyr urging her to fight every battle and look for threats in every corner, the guard announcing a visitor, Bran with Meera Reed, the reunion, the godswood, Sansa calling Bran the rightful Lord of Winterfell, his refusal as the Three-Eyed Raven, his recall of her wedding night with Ramsay and Sansa walking away in tears. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): the guards reporting to Sansa that the girl asked for Luwin and Rodrik Cassel, Sansa knowing where Arya has gone, the crypts and their father’s statue, the embrace, Joffrey (Sansa did not kill him but wished she had), Arya’s list, Rickon’s death understood from Sansa’s silence; Bran handing Arya the dagger Petyr gave him, Sansa saying Petyr never gives anything without expecting something in return; Sansa and Petyr watching from the walkway as Arya and Brienne spar to a stalemate, Sansa baffled and concerned at her sister’s skill. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): the council where Robett Glover and Yohn Royce imply that the lords chose wrong and that Sansa should take over, Sansa insisting that Jon is their true ruler and she his regent; Arya’s reproach that she should not let the lords insult Jon, her hint at killing them, her point that Sansa uses their parents’ chambers and may want the North for herself, and Sansa, hurt, ending with “work to do”. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Arya with the letter to Robb urging him to bend the knee to Joffrey, Sansa’s answer that Cersei forced her and that Arya did nothing to stop the execution either, her fear that the northern lords will turn on her; Sansa asking Petyr where Arya found it (unaware that he orchestrated it), his reminder that Brienne swore to protect both of Catelyn’s daughters; Wolkan’s news of Cersei’s letter, Brienne sent as Sansa’s representative (the Brienne of Tarth page, season 7: to the parley with Cersei), Brienne’s offer to leave Podrick refused; the case of faces in Arya’s room, the Faceless Men, Arya musing about Sansa’s face, and (the Arya Stark page, season 7) Arya handing her the dagger and heading out. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Petyr telling Sansa to ask herself Arya’s worst possible motive, Arya brought to the great hall before Stark and Arryn men, Sansa’s charges against Petyr (Lysa’s murder, his use of Lysa to murder Jon Arryn, the betrayal of Eddard), Bran recalling Petyr’s words with the knife at Ned’s throat, Royce refusing to take Petyr to safety, Petyr pleading on his knees, Sansa sentencing him, Arya slitting his throat with the Valyrian steel dagger; on the battlements their father’s saying about lone wolves and the pack. Petyr’s death is his status step at 67. Jon’s parentage, told at Winterfell in the same episode, stays out. No book tells the season, so 344 orders it.',
    },
  },
  'arya-stark': {
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): the guards refusing to believe her, her asking for Luwin and Rodrik Cassel, then Jon, and hearing that Lady Stark is in charge, slipping away from the courtyard, Sansa finding her at their father’s statue in the crypts, the list; in the godswood Bran having seen her at the Crossroads and knowing Cersei is on her list, then giving her the dagger; the sparring with Brienne, Needle knocked away, the stalemate with each blade at the other’s throat, her answer “no one”, and her distrustful look up at Littlefinger. Arya’s road at 61 and 62 is the war in the south’s (#2770). No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Arya watching the council, her reproach to Sansa and hint at killing the lords, her suggestion that Sansa may want the North; Arya stalking Littlefinger, the servant, Wolkan at Petyr’s door and the “only copy”, her search of his chamber, the scroll under the mattress (Sansa’s letter to Robb urging him to yield to Joffrey), and Littlefinger watching, grinning, as she leaves. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Bran’s bow, practising until she hit the bullseye, Eddard watching and applauding; the letter, Sansa’s answer that Cersei forced her, Arya’s that she was not tortured and that she saw Sansa at the execution, Arya preferring anger to fear; Sansa in Arya’s quarters with the case of faces, Walder Frey’s among them, the Faceless Men, Arya toying with taking Sansa’s face and approaching with her dagger; the Arya Stark page (season 7) for Arya handing Sansa the dagger and heading out. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Arya brought to the great hall, Sansa turning to Petyr with the charges, Bran using the Sight, Petyr pleading, Sansa’s sentence and Arya slitting his throat with the Valyrian steel dagger; the Petyr Baelish and Arya Stark pages (season 7) for Arya reminding him that he told their mother the dagger was Tyrion’s; on the battlements Arya telling Sansa she could not have survived what Sansa did, Sansa calling her the strongest person she knows, and their father’s saying about lone wolves and the pack. Petyr’s death is his status step at 67. No book tells the season, so 344 orders it.',
    },
  },
  'bran-stark': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall synopsis (GOT701): Bran and Meera Reed at the gate beneath Castle Black, Acting Lord Commander Eddison Tollett and armed black brothers asking whether they are wildlings, Meera introducing them, Edd asking for proof, Bran recognising Edd from the Fist of the First Men and Hardhome and observing that he has seen the army of the dead, and Edd bringing them inside. His role step at 61 has him at Castle Black with Meera. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Bran’s arrival with Meera, the tearful reunion, the godswood, Sansa wishing Jon were there and Bran needing to speak to him, Sansa calling him the rightful Lord of Winterfell as Ned’s last trueborn son, his refusal as the Three-Eyed Raven, his recall of her wedding night with Ramsay (the Bran Stark page, season 7: her white wedding dress), and Sansa walking away in tears. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Littlefinger’s gift of the Valyrian steel dagger the cutthroat used, Bran asking who it belonged to, the question that started the war, “Chaos is a ladder” (Littlefinger’s words to Varys), Petyr leaving as Meera enters; Meera going back to her family, Bran only thanking her, her anger that Hodor, Summer and Jojen died for him, Bran no longer Bran Stark, her tears and departure; in the godswood Bran having seen Arya at the Crossroads and giving her the dagger. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Bran warging into a flock of ravens over the Wall, the army of the dead led by the White Walkers and the Night King travelling toward Eastwatch, the Night King seeing the ravens, Bran severing the connection and telling Wolkan to send ravens at once. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Sansa and Bran seated at the great table, Arya brought in, the charges turned on Petyr, Bran recalling Petyr’s words as he held the knife to Ned’s throat, Sansa’s sentence and Arya slitting Petyr’s throat. Bran’s talk with Sam and the vision of the wedding, in the same episode, stay out: Jon’s parentage is told in no season-7 story. No book tells the season, so 344 orders it.',
    },
  },
  'petyr-baelish': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Petyr watching as Jon has Ned Umber and Alys Karstark (left unnamed) reaffirm their loyalty; Brienne and Podrick sparring, Petyr and Sansa watching, his probing whether she is happy, her answer that she is safe with Brienne as her sworn shield and wants only peace and quiet, and Petyr leaving as Brienne comes over. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Petyr finding Jon at his father’s tomb in the crypts, vouching for Tyrion, reminding Jon that he was saved from Ramsay, declaring that he loves Sansa as he loved Catelyn, Jon seizing him by the throat and slamming him into a wall with his threat, and Petyr gazing at Sansa as he comes out of the catacombs while Jon leaves. The Petyr Baelish page (season 7) has him in the Great Hall as Jon leaves Sansa in charge. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Wolkan’s count of the wheat with Sansa and Petyr, the two walking and talking of Cersei’s threat, Petyr urging her to fight every battle and look for threats in every corner, and the guard interrupting with word of a visitor, who is Bran. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): the dagger given to Bran, the question that started the war, Petyr remarking on the chaos Bran lived through, “Chaos is a ladder”, Petyr unnerved, startled by Meera and taking his leave with “Lord Stark”; Petyr watching Arya spar with Brienne, and Arya’s distrustful look. The Petyr Baelish page (season 7) has him bow from the walls and walk away. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Arya stalking Littlefinger, his talk with a servant, Wolkan at his door, the “only copy”, Petyr entering and leaving his room, Arya finding under the mattress the scroll Sansa wrote to Robb urging him to yield to Joffrey, and Petyr watching, grinning, from behind a wall. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Sansa asking Petyr where Arya got the letter, unaware that he orchestrated it, her 20,000 men who answer to Jon and not to her, his reply that they will trust her because she can rule, her fear that the letter will turn them, her trouble with Arya, and his suggestion that she talk to Brienne, sworn to protect both of Catelyn’s daughters. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Petyr telling Sansa to ask what Arya’s worst possible motive is, the great hall, his smile, Sansa asking how he answers the charges, Lysa, Jon Arryn, Eddard, his denial, Bran’s recall, Petyr demanding that Royce take him to safety (the Petyr Baelish page, season 7: back to the Eyrie) and the refusal, his plea on his knees of his love for Catelyn and Sansa, the sentence and Arya slitting his throat with the Valyrian steel dagger. His death is his status step at 67. No book tells the season, so 344 orders it.',
    },
  },
  'brienne-of-tarth': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701) for the sparring, Petyr leaving as Brienne comes over, Brienne asking why he is still at Winterfell and Sansa’s answer; the Brienne of Tarth page (season 7) for her smile at Lyanna Mormont’s eagerness, and for Tormund distracting her, Podrick striking her and Brienne punching him to the ground. Her role step at 61 makes her Sansa’s sworn sword at Winterfell. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Brienne and Podrick seeing Catelyn’s three surviving children together, Pod’s compliment, her answer that she did next to nothing and her thanks; the practice with Podrick, Arya asking to spar with the woman who beat the Hound, Brienne going easy then in earnest, Needle knocked from Arya’s hand, the Valyrian steel dagger, the stalemate with a blade at each throat, and Arya’s answer “no one”. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): Wolkan’s news of Cersei’s letter, Brienne advising Sansa not to leave Winterfell, Sansa sending Brienne as her representative since she could reason with Jaime, Brienne’s warning about leaving Sansa alone with Petyr, who might be bribing her men, her offer to leave Podrick, whose swordsmanship has improved, and Sansa’s refusal. The Brienne of Tarth page (season 7) gives the parley with Cersei; her role step at 66 sends her to King’s Landing in Sansa’s place. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Podrick arrived earlier with Brienne, Brienne and Sandor agreeing that they fought only to protect Arya and her answer that Arya needs no looking out for, only whoever stands in her way; Brienne among those representing the North; Cersei storming out, Brienne begging Jaime to reconsider since this goes beyond houses, honour and thrones, and Jaime walking away, not knowing what he could say to his sister. The Brienne of Tarth page (season 7) has her stand with Jon’s party. No book tells the season, so 344 orders it.',
    },
  },
  'podrick-payne': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the Podrick Payne page, season 7 (GOT701): Podrick witnessing Jon’s pardon of Houses Umber and Karstark in return for their fealty, training with Brienne in the courtyard and unable to best her, Tormund distracting her, Podrick striking her and being punched to the ground, and Tormund’s quip that he is a lucky man. the At Winterfell synopsis (GOT701) has Brienne and Podrick sparring and Tormund watching. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Podrick and Brienne seeing Catelyn’s surviving children together, Pod’s word that Catelyn would be proud of her, his disagreement, “my lady”, Brienne starting to correct him and thanking him; Brienne knocking him down when he overextends himself, and Arya asking to spar with Brienne. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the In King’s Landing synopsis (GOT707): Podrick arrived earlier with Brienne, Tyrion and Bronn greeting him, and Pod going off with Bronn; the Podrick Payne page (season 7) for his being glad to see his former lord again, not attending the discussions, and leaving with Bronn with Brienne’s approval. No book tells the season, so 344 orders it.',
    },
  },
  'meera-reed': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall synopsis (GOT701): Meera and Bran at the gate beneath Castle Black, Edd and the armed brothers asking if they are wildlings, Meera introducing herself and Bran, Edd asking for proof, Bran recognising Edd from the Fist of the First Men and Hardhome, and Edd bringing them inside. The Meera Reed page (season 7) has her introduce herself as Howland Reed’s daughter. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the At Winterfell synopsis (GOT704): Meera noticing Bran’s new wheelchair, telling him she is leaving to be with her family in the Neck when the White Walkers come, Bran only thanking her, her anger that Hodor, Summer and her brother Jojen died for him, Bran saying he is not really Bran Stark any more but the Three-Eyed Raven, and Meera crying that he died in the cave and leaving. No book tells the season, so 344 orders it.',
    },
  },
  'eddison-tollett': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At the Wall synopsis (GOT701): Acting Lord Commander Eddison Tollett and several armed black brothers greeting Bran and Meera at the gate beneath Castle Black, Edd asking if they are wildlings and for proof, Bran recognising him from the Fist of the First Men and Hardhome and observing that he has seen the army of the dead, and Edd bringing them inside, glancing nervously at the lands beyond the Wall. Bran’s 61 relationship card names Edd the acting Lord Commander. No book tells the season, so 344 orders it.',
    },
  },
  'lyanna-mormont': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Jon ordering men and boys from 10 to 60, and women and girls as well, trained; Robett Glover balking at arming his young granddaughter; Lyanna volunteering, with every girl on Bear Island trained alongside the boys, and the older lords agreeing. The Lyanna Mormont page (season 7) has her refuse to sit by her fire knitting while men fight, and Glover withdraw his complaint. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon announcing to the lords that he will sail to Dragonstone to meet Daenerys, Lyanna urging the King in the North to stay at home, Jon’s answer that the fight against the White Walkers needs Daenerys’s aid if the North is to be saved, and Sansa left to rule. The Lyanna Mormont page (season 7) has her say that with winter here the North needs its king. No book tells the season, so 344 orders it.',
    },
  },
  'yohn-royce': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Yohn Royce opining that Last Hearth and Karhold should be demolished for their lords’ treachery, Sansa answering that the castles committed no crimes and urging Jon to strip the Umbers and Karstarks of them, Jon refusing to punish the children, and Ned Umber and Alys Karstark (left unnamed) kneeling to reaffirm their loyalty. The Ned Umber page (season 7) has Sansa suggest giving Last Hearth to an ally of Jon. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon’s announcement in the main hall that he will go to Dragonstone to meet Daenerys, Royce and Glover voicing that a Targaryen cannot be trusted, citing the atrocities of Daenerys’s father, and Jon leaving Sansa to rule. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Sansa presiding over the northern lords, Glover and Royce saying that the King in the North should stay in the north, implying that they chose the wrong ruler and that she take over in Jon’s absence, and Sansa insisting that Jon is their true ruler and she his regent. No book tells the season, so 344 orders it.',
    },
    '67:344': {
      source: EPISODE_67,
      note: 'Show: the At Winterfell synopsis (GOT707): Royce among the lords in the great hall lined with Stark and Arryn men, Sansa’s charges against Petyr, the murder of Lysa first among them, Petyr demanding that Lord Royce take him, the Lord Protector of the Vale, to safety, Royce’s “I think not”, Petyr on his knees, Sansa’s sentence, Arya slitting his throat, and the Vale and northern men watching. The Yohn Royce page (season 7) has him watch the execution. No book tells the season, so 344 orders it.',
    },
  },
  'robett-glover': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Jon’s order that women and girls train too, Robett Glover balking at arming his young granddaughter, Lyanna Mormont’s answer that every girl on Bear Island will be trained. The Robett Glover page (season 7) has him come round after Lyanna speaks and support Jon’s pardon of Alys Karstark (left unnamed) and Ned Umber. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Jon telling the lords that Sam’s letter reveals dragonglass beneath Dragonstone and that he will travel there to meet Daenerys, Royce and Glover saying that a Targaryen cannot be trusted, and Sansa left to rule the North in Jon’s absence. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Arya watching Sansa preside over the council, Glover and Royce saying that the King in the North should stay in the north and implying that she take over, Sansa insisting that Jon is their true ruler and she his regent; Arya’s view that she should not let the lords insult Jon. No book tells the season, so 344 orders it.',
    },
  },
  'wolkan': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): Maester Wolkan delivering Cersei’s message demanding that they submit to her authority, Jon preoccupied with the Night King and Sansa warning him not to underestimate her. The Wolkan page (season 7) has him now serving House Stark; his role step at 61 makes him Winterfell’s maester under Jon. No book tells the season, so 344 orders it.',
    },
    '62:344': {
      source: EPISODE_62,
      note: 'Show: the At Winterfell synopsis (GOT702): Maester Wolkan bringing Jon a message from Sam at the Citadel, Jon gathering the lords in the main hall, the vein of dragonglass beneath Dragonstone, Jon’s decision to sail to Dragonstone to meet Daenerys, and Sansa appointed to rule the North in his absence. No book tells the season, so 344 orders it.',
    },
    '63:344': {
      source: EPISODE_63,
      note: 'Show: the At Winterfell synopsis (GOT703): Sansa and Petyr learning from Wolkan of about 4,000 bushels of wheat, not enough for the winter, and the granaries. The Wolkan page (season 7) has him agree that there is not enough food and promise to consult Maester Luwin’s notes on the longest winter of the past century. No book tells the season, so 344 orders it.',
    },
    '64:344': {
      source: EPISODE_64,
      note: 'Show: the Wolkan page, season 7 (GOT704): Wolkan builds a wheelchair for the returned Bran so that he can move around Winterfell more easily, and Meera asks about it and calls it a good idea. The At Winterfell synopsis (GOT704) has Meera notice the new wheelchair and Bran explain that Maester Wolkan built it for him. No book tells the season, so 344 orders it.',
    },
    '65:344': {
      source: EPISODE_65,
      note: 'Show: the At Winterfell synopsis (GOT705): Bran, back from warging into the ravens and seeing the army of the dead, telling Wolkan that they need to send ravens at once; Petyr at his quarters asking Wolkan whether this is the only copy and Wolkan assuring him, Arya eavesdropping, and the scroll she finds in Petyr’s chamber, Sansa’s old letter to Robb. No book tells the season, so 344 orders it.',
    },
    '66:344': {
      source: EPISODE_66,
      note: 'Show: the At Winterfell synopsis (GOT706): the following morning Wolkan informing Sansa of a letter from Cersei, Sansa sending Brienne as her representative, Brienne’s warning about Petyr and Sansa’s insistence that she can take care of herself. Brienne’s role step at 66 sends her to King’s Landing. No book tells the season, so 344 orders it.',
    },
  },
  'ned-umber': {
    '61:344': {
      source: EPISODE_61,
      note: 'Show: the At Winterfell synopsis (GOT701): the council, the Umbers and Karstarks who fought alongside the Boltons, Sansa’s proposal, Jon refusing to punish children for their fathers’ crimes, Ned Umber and Alys Karstark (left unnamed: her record is the books’, and her name is said in narration only) summoned, terrified, asked to reaffirm their loyalty and kneeling. The Ned Umber page (season 7) for Sansa suggesting Last Hearth go to an ally of Jon, his fear, the two swearing fealty, and his keeping Last Hearth. His record opens at 61. No book tells the season, so 344 orders it.',
    },
  },
}
