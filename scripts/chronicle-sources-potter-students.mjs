const WIKI = 'https://harrypotter.fandom.com/wiki/'
const STONE = 'Philosopher%27s_Stone'
const BOOK = `${WIKI}Harry_Potter_and_the_${STONE}`
const FILM = `${BOOK}_(film)`
const EPISODE_1 = `${WIKI}The_Boy_Who_Lived`
const EPISODE_2 = `${WIKI}The_Sorting_Hat`

const REFUSAL = {
  source: BOOK,
  note: `Shared by Draco, Crabbe and Goyle, so it links none of them. Chapter 6 and episode 2 (${EPISODE_2}) have the three come into Harry and Ron's compartment, Draco rude to Ron, and Harry refusing him. The film moves the scene to the castle, before the Sorting (${FILM}, “Differences from the book”, chapter 5), so the story says only that it is the day they start at Hogwarts. Their meeting in the robe shop and the rat's bite are not in all three and are left out.`,
}

const STANDS_FIGHT = {
  source: `${WIKI}Neville_Longbottom`,
  note: `Shared by Crabbe and Goyle. Book: Neville's page and Draco's have the taunts at the Gryffindor against Hufflepuff match, Ron on Draco, Neville alone against the two and knocked out by them; the match is chapter 13's. The film cuts it (${FILM}, “Differences from the book”, chapter 13). The show has not told it.`,
}

const BEATERS = {
  source: BOOK,
  note: `Shared by the twins. Book: chapter 11 has the match against Slytherin, the broom out of control, the twins in the air and the Snitch; the twins' pages make them Beaters since the year before. Film: the plot section of ${FILM} has the broom and the win, and its “Mistakes” place the twins in the match. That page does not call them Beaters; not viewed. The twins' attempt to rescue Harry is the book's alone and is left out.`,
}

const BREAKFAST = {
  source: EPISODE_1,
  note: 'Show only, shared by the twins. Episode 1 has Percy, Fred, George, Ron and their mother at breakfast at the Burrow, Percy made a prefect, Ron’s letter and their mother proud of both. The twins’ records open at episode 2, so the story is filed there.',
}

const JUMPERS = {
  source: `${WIKI}Fred_Weasley`,
  note: `Shared by the twins. Book: Fred's page and George's have the holidays in the castle, the jumpers for the brothers and Harry, “Gred and Forge”, and Percy taken away from the other prefects. George's page corrects Fred's, which says that the twins' jumpers had no initials. Christmas is chapter 12. The film shows Harry receive only the Cloak (${FILM}, “Differences from the book”, chapter 12). The show has not told it.`,
}

/**
 * Which wiki page settles each story of the Dursleys and the students in the
 * first Harry Potter story, and what it confirms for each medium the entry
 * reaches. Keyed by character id, then by the story's
 * `episode:chapter`. The pages were read at
 * the revisions pinned in `docs/content-provenance/sources.json`; no episode
 * or film was viewed.
 */
export const HARRY_POTTER_STUDENT_SOURCES = {
  'petunia-dursley': {
    '1:1': {
      source: BOOK,
      note: `Chapter 1 and episode 1 (${EPISODE_1}) both have the strangely dressed people, the man who hugs Vernon, his question in the evening, Petunia's answer and the baby left at the door. Vernon's record opens at chapter 2, so he is “her husband”. The film starts with Harry's arrival (${FILM}, “Differences from the book”, chapter 1).`,
    },
    '1:2': {
      source: BOOK,
      note: `Chapter 2 has the cupboard, the hair that grew back after a haircut and Harry cooking on Dudley's birthday; episode 1 (${EPISODE_1}) has the haircut, the hair grown back, the breakfast and the cupboard. The film leaves the haircut out (${FILM}, “Differences from the book”, chapter 2).`,
    },
    '1:4': {
      source: BOOK,
      note: `Chapter 4 and episode 1 (${EPISODE_1}) have Hagrid's arrival on Harry's birthday and Petunia saying that her sister was a witch; the episode page has her speak of Lily with disparagement, and Petunia's page has the book's outburst. Film: ${FILM} has the hut, the birthday and Petunia and Vernon rebuked for having lied. Her speech about her sister is not on the film page; not viewed. The house is a shack in the book and a lighthouse in the show, so it is only “a remote house”.`,
    },
  },
  'dudley-dursley': {
    '1:2': {
      source: BOOK,
      note: `Chapter 2 and episode 1 (${EPISODE_1}) have the birthday, the zoo, the snake that does not move, Harry talking to it, Dudley pushing him aside and the glass vanishing. Film: ${FILM}, “Differences from the book”, chapter 2, has the 36 presents, the vanished glass and the snake's escape. What happens to Dudley next differs in each medium and is left out, as is his friend Piers, who is not in the film.`,
    },
    '1:3': {
      source: `${WIKI}Dudley_Dursley`,
      note: `Book only: Dudley's page and chapter 3 of ${BOOK} have the letter, the two boys sent out of the kitchen, the second bedroom given to Harry and the tantrum. In the film Harry gets the room only in the second one (${FILM}, “Differences from the book”, chapter 3), and the episode page does not mention it.`,
    },
    '1:4': {
      source: EPISODE_1,
      note: 'Show: Hagrid breaks the door down, Petunia speaks with contempt, and his spell is deflected onto Dudley. Shared with Hagrid, so it links neither.',
    },
    '8:4': {
      source: BOOK,
      note: `Chapter 4: the bent gun, the insult to Dumbledore, the umbrella and the tail. Film: ${FILM} has the same scene, though Hagrid keeps his temper, so the story does not say he is angry. Shared with Hagrid, so it links neither.`,
    },
  },
  'vernon-dursley': {
    '1:2': {
      source: BOOK,
      note: `The day is chapter 1's and Vernon's record opens at chapter 2. The book and episode 1 (${EPISODE_1}) have the cat with the map, the strange clothes, the hug, the Potters' name and the question to Petunia. The film leaves his day out (${FILM}, “Differences from the book”, chapter 1).`,
    },
    '1:3': {
      source: BOOK,
      note: `Chapter 3 has the first letter burned, those that follow and the journey to the hut; episode 1 (${EPISODE_1}) has the blender, the hotel and the hut; ${FILM} has the unsolicited letters and the hut. The film skips the hotel, so it is left out. That page's “Mistakes” have Vernon ripping up the letters in the film.`,
    },
    '1:4': {
      source: BOOK,
      note: `Chapter 4 has the rifle, the door, the letter and Vernon saying that he knew; episode 1 (${EPISODE_1}) has the shotgun, midnight, the letter and the family's admission; ${FILM} has the shotgun, midnight, the letter and the lie. Hagrid bends the gun in the book and the film only, so it is left out.`,
    },
    '2:6': {
      source: BOOK,
      note: `Chapter 6 and episode 2 (${EPISODE_2}) have Vernon take Harry to King's Cross, laugh at the platform's number and leave him there. In the film it is Hagrid who takes him (${FILM}, “Differences from the book”, chapter 6).`,
    },
  },
  'ron-weasley': {
    '2:6': {
      source: BOOK,
      note: `Chapter 6, episode 2 (${EPISODE_2}) and ${FILM} have Ron and Harry in one compartment and becoming friends. The rat is on the episode page, on Ron's page for the book and in the film's “Mistakes”.`,
    },
    '2:7': {
      source: EPISODE_2,
      note: 'Show only: the episode page has the two in Gryffindor, Harry asking Ron about Snape, Ron’s answer, and the exchange about home at the common room. In the book Harry asks Percy.',
    },
    '8:10': {
      source: BOOK,
      note: `Chapter 10 and Ron's page have the lesson, the remark, Hermione in tears, the troll and the club dropped on its head with the Levitation Charm. ${FILM}, “Differences from the book”, chapter 10, confirms the correction in class, the rescue and the club. The boys lock the troll in by mistake only in the book, so it is left out. The show has not told it.`,
    },
    '8:14': {
      source: `${WIKI}Draco_Malfoy`,
      note: `Book: Draco's page has the bite, the visit to the hospital wing and the book with Charlie's letter; chapter 14 of ${BOOK} has the bite and Harry and Hermione taking the dragon up the tower. In the film Dumbledore sends the dragon away and Ron is not bitten (${FILM}, “Differences from the book”, chapter 14). The show has not told it.`,
    },
    '8:16': {
      source: BOOK,
      note: `Chapter 16 and Ron's page have the giant chess set, the sacrifice and the checkmate; ${FILM}, “Differences from the book”, chapter 16, confirms the three as pieces, Ron directing, the white queen and Ron unconscious. The show has not told it.`,
    },
  },
  'hermione-granger': {
    '2:6': {
      source: BOOK,
      note: `Chapter 6 and episode 2 (${EPISODE_2}) have Hermione help Neville look for the toad; in the film she asks about it by herself and names Neville (${FILM}, “Differences from the book”, chapter 6), so the story does not say that they go round together. Her parents are Muggles in all three. Neville has the toad back after the arrival (Neville's page, episode page).`,
    },
    '2:7': {
      source: EPISODE_2,
      note: 'Show only: the episode page has her failed attempts to make friends, her wish for Ravenclaw, her dismay, and the Hat choosing Gryffindor for her rebellious streak. In the book she says on the train that Gryffindor sounds the best.',
    },
    '8:9': {
      source: `${WIKI}Hermione_Granger`,
      note: `Book: Hermione's page and chapter 9 of ${BOOK} have the duel, the locked door, Filch, the dog and the trapdoor that only she notices. The film cuts the duel (${FILM}, “Differences from the book”, chapter 9). The show has not told it.`,
    },
    '8:10': {
      source: BOOK,
      note: `Chapter 10 and Hermione's page have the rescue, the lie and the friendship; ${FILM}, “Differences from the book”, chapter 10, has her take the blame to keep the boys out of trouble, and says that the friendship is kept in the film. The show has not told it.`,
    },
    '8:11': {
      source: BOOK,
      note: `Chapter 11 and the plot of ${FILM} have the broom, Snape staring and muttering, and the fire. She knocks Quirrell over only in the book, so it is left out. The story gives what she believes; who jinxed the broom is chapter 17's. The show has not told it.`,
    },
    '8:13': {
      source: BOOK,
      note: `Chapter 13: Hermione has seen the name in a library book, and the three learn that Flamel is the only known maker of the Stone and what its Elixir does. Film: the plot of ${FILM} tells the same, and its “Differences from the book”, chapter 13, has them find it through a book. The Chocolate Frog card is the book's and a deleted scene's, so it is left out.`,
    },
    '8:16': {
      source: BOOK,
      note: `Chapter 16 has the seven bottles, the clues, logic and not magic, and the two potions. The film leaves the riddle out, and Hermione stays with Ron (${FILM}, “Differences from the book”, chapter 16). The show has not told it.`,
    },
  },
  'neville-longbottom': {
    '2:6': {
      source: `${WIKI}Neville_Longbottom`,
      note: `Book: the toad lost, Hermione's help, and the toad back from Hagrid at Hogsmeade station. Episode 2 (${EPISODE_2}): he looks for it with Hermione and finds it on the way to the castle. Film: ${FILM}, “Differences from the book”, chapter 6, has Hermione ask for him; that he finds it after the arrival is what the record's log already says, and is not on the film page.`,
    },
    '8:9': {
      source: BOOK,
      note: `Chapter 9 has the broom out of control, the broken wrist, the Remembrall and Harry's catch. ${FILM}, “Differences from the book”, chapter 9, has the broken wrist and Draco with the Remembrall, and the plot has Harry defend Neville from Draco. The show has not told it.`,
    },
    '8:13': {
      source: `${WIKI}Neville_Longbottom`,
      note: `Book: the page has the Leg-Locker Curse, Harry's “twelve Malfoys” and the fight at the match against Hufflepuff; chapter 13 of ${BOOK} has the curse and the words. The film cuts the fight (${FILM}, “Differences from the book”, chapter 13). The show has not told it.`,
    },
    '8:17': {
      source: BOOK,
      note: `Chapter 16 has Neville in the way and the Full Body-Bind; chapter 17 has the ten points and the House Cup, so the story is filed there. The plot of ${FILM} has the ten points for standing up to his friends and the Cup; the spell is in the captions of the film image on Neville's and Hermione's pages. The show has not told it.`,
    },
  },
  'draco-malfoy': {
    '2:6': REFUSAL,
    '8:9': {
      source: `${WIKI}Draco_Malfoy`,
      note: `Book: Draco's page has the challenge, the trophy room, the tip to Filch and Harry unpunished; Crabbe's page has him as the second. The film cuts the duel (${FILM}, “Differences from the book”, chapter 9). The show has not told it.`,
    },
    '8:15': {
      source: BOOK,
      note: `Draco is caught in chapter 14, and the detention is chapter 15's: the forest, the unicorn, Harry paired with Draco and the flight. The plot of ${FILM} has the detention from McGonagall, the hooded figure and Draco running off. Who the figure is stays out of the story. The show has not told it.`,
    },
  },
  'crabbe': { '2:6': REFUSAL, '8:13': STANDS_FIGHT },
  'goyle': {
    '2:6': REFUSAL,
    '2:7': {
      source: EPISODE_2,
      note: 'Show only: Draco orders Goyle to fight Ron, Scabbers bites his finger first and the three run off to their compartment. Ordered at chapter 7 so that it follows the refusal.',
    },
    '8:6': {
      source: `${WIKI}Gregory_Goyle`,
      note: `Book only: Goyle's page has him try to take the sweets after the refusal and be bitten; chapter 6 of ${BOOK} has the bite drive them off. The show gives him another reason, and the film page has no bite.`,
    },
    '8:13': STANDS_FIGHT,
  },
  'percy-weasley': {
    '2:6': {
      source: `${WIKI}Percy_Weasley`,
      note: `Book only: Percy's page has the fifth year, the badge, the owl and the robes as a reward, Scabbers passed to Ron and the twins' joke, which is on the platform in chapter 6. The show tells his appointment at breakfast in episode 1 (${EPISODE_1}).`,
    },
    '2:7': {
      source: BOOK,
      note: `Chapter 7 and episode 2 (${EPISODE_2}) have Percy lead the new Gryffindors to the common room and the portrait of the Fat Lady. ${FILM} lists Percy and the Fat Lady in its cast and does not describe the walk; not viewed.`,
    },
  },
  'fred-weasley': {
    '2:6': BREAKFAST,
    '8:6': {
      source: `${WIKI}Fred_Weasley`,
      note: `Book: the page quotes the whole exchange at King's Cross, before his third year. The film page (${FILM}) does not mention it, so no film number is given. The episode page has no such scene.`,
    },
    '8:11': BEATERS,
    '8:12': JUMPERS,
  },
  'george-weasley': {
    '2:6': BREAKFAST,
    '8:6': {
      source: BOOK,
      note: `Book: chapter 6 has the twins lift the trunk and recognise Harry; George's page quotes the owls and the toilet seat promised to Ginny. Neither the film page (${FILM}) nor the episode page has it.`,
    },
    '8:11': BEATERS,
    '8:12': JUMPERS,
  },
  'ginny-weasley': {
    '2:6': {
      source: `${WIKI}Ginevra_Weasley`,
      note: `Ginny's page has her at the station with her mother in the book; chapter 6 and episode 2 (${EPISODE_2}) have Harry ask their mother the way and get through. ${FILM}, “Differences from the book”, chapter 6, has the same question, and Ginny there. She wishes him luck only in the film, so it is left out.`,
    },
    '8:6': {
      source: `${WIKI}Ginevra_Weasley`,
      note: 'Book only: the page has her wish to see Harry on the train, her tears, the run along the platform and the wave. Neither the film page nor the episode page has it.',
    },
  },
}
