const WIKI = 'https://harrypotter.fandom.com/wiki/'
const BOOK = `${WIKI}Harry_Potter_and_the_Philosopher's_Stone`
const FILM = `${WIKI}Harry_Potter_and_the_Philosopher's_Stone_(film)`
const EPISODE_ONE = `${WIKI}The_Boy_Who_Lived`
const EPISODE_TWO = `${WIKI}The_Sorting_Hat`

const DOORSTEP = {
  source: BOOK,
  note: `The book page, chapter 1: Dumbledore arrives, the tabby cat turns into McGonagall, Hagrid lands on the flying motorbike with Harry, and they leave him asleep on the doorstep. Episode 1 tells the same (${EPISODE_ONE}), and so does the film's plot (${FILM}). The letter left with the baby is in the book and the film only, and Hagrid's tears differ, so both are left out. A story Harry, Dumbledore and Hagrid share, so it links none of them.`,
}

const SEEKER = {
  source: BOOK,
  note: `The book page, chapter 9: Neville's broken wrist, the Remembrall, Harry's catch, McGonagall taking him to Oliver Wood. The film tells the same, with the teacher's class and the place of the talk changed (${FILM}, plot and "Differences from the book", section 9); the story names neither. The show has not told it. A story Harry and McGonagall share, so it links neither.`,
}

const MIRROR = {
  source: BOOK,
  note: `The book page, chapter 12: the cloak at Christmas, the mirror with Harry's parents, Dumbledore's explanation and the mirror moved. The film's plot has all of it (${FILM}); there the visits fall on one Christmas and Harry sees only his parents, so the story counts no nights and names no other relative. That Dumbledore sent the cloak is told in the book's chapter 17 and never in the film, so it is left out. A story Harry and Dumbledore share, so it links neither.`,
}

const TURBAN = {
  source: BOOK,
  note: `The book page, chapter 17: Quirrell says whom he serves, takes off the turban, and burns at Harry's touch; Voldemort leaves him to die. The film's plot has the turban, the face, the refusal, the touch that kills Quirrell and Voldemort's spirit fleeing (${FILM}). How he dies differs (left by Voldemort in the book, turned to dust in the film), so the story says only that he dies. A story Quirrell and Voldemort share, so it links neither.`,
}

/**
 * Which Harry Potter Wiki page settles each story of Harry, the staff,
 * Voldemort, Ollivander and Firenze, and what it confirms for each medium the
 * story reaches. Keyed by character id, then by the story's
 * `episode:chapter`. The revisions read are in `sources.json`
 * under `hp-en-`. Neither the film nor the episodes were viewed.
 */
export const HARRY_POTTER_SOURCES = {
  'harry-potter': {
    '1:1': DOORSTEP,
    '1:4': {
      source: BOOK,
      note: `The book page, chapters 3 and 4: the letters, the hut, Hagrid at midnight with the letter, and the account of Voldemort. Episode 1 has the hut and the letter, and Hagrid tells of Voldemort later, on the Underground (${EPISODE_ONE}); the film has that account in the Leaky Cauldron (${FILM}, "Differences from the book", section 5). The story gives no place or order for it.`,
    },
    '2:7': {
      source: EPISODE_TWO,
      note: 'The episode page: the three sorted into Gryffindor, Percy leading the way, the Fat Lady on Harry’s parents, and the exchange with Ron. The differences page says that the Fat Lady’s talk is the show’s alone. The page does not say that the hat considered Slytherin, so the book and the film have their own story.',
    },
    '8:7': {
      source: BOOK,
      note: `The book page, chapters 5 to 7: Hagrid tells him what Slytherin is known for, and he asks the hat not to send him there. The film's plot has the same plea and result (${FILM}); there he hears it from Ron, so the story does not say who told him. That Voldemort was in Slytherin is said to Harry in the book only, so it is left out.`,
    },
    '8:9': SEEKER,
    '8:12': MIRROR,
    '8:17': {
      source: BOOK,
      note: `The book page, chapter 17: Quirrell before the mirror, the Stone in Harry's pocket, the blackout, the hospital wing and Dumbledore's explanation. The film's plot has each point (${FILM}). The ropes are the book's and the fire the film's; both are left out.`,
    },
  },
  'albus-dumbledore': {
    '1:1': DOORSTEP,
    '2:6': {
      source: EPISODE_TWO,
      note: 'The episode page: the figure who incapacitates a goblin, the vault Hagrid and Harry had just visited, and Dumbledore’s questions and magnetic instrument. The junior employee is Inga; she has no record, so the story gives her no name. The book only reports the break-in, in chapter 8. The chapter here only orders the entry.',
    },
    '8:7': {
      source: `${WIKI}Third-floor_corridor`,
      note: `The corridor's page quotes the warning, with the painful death, from the book's feast; the book page puts it in chapter 7 (${BOOK}). The film page has Dumbledore giving the start-of-term notices, before the Sorting (${FILM}, "Differences from the book", section 7), so the story does not say when in the evening. No page quotes the film's own words of the ban: that it repeats the warning rests on knowledge of the film.`,
    },
    '8:12': MIRROR,
    '8:17': {
      source: BOOK,
      note: `The book page, chapter 17: fifty points each to Ron and Hermione, sixty to Harry, the draw with Slytherin, then ten to Neville. The film's plot gives the same awards, and its totals (312 and 472) make the same draw (${FILM}).`,
    },
  },
  'minerva-mcgonagall': {
    '1:1': {
      source: EPISODE_ONE,
      note: 'The episode page: the talk about Voldemort’s defeat, Dumbledore’s suggestion that she join the celebrations, and her fear of Death Eaters who would want revenge on Harry.',
    },
    '1:3': {
      source: EPISODE_ONE,
      note: 'The episode page: McGonagall tells two Muggle parents that their daughter is invited to Hogwarts, and they are reluctant. The daughter is Hermione, whose record opens at episode 2, so the story names neither her nor her parents. The baby’s arrival is dated 1981 and the visit 1991.',
    },
    '8:1': {
      source: `${WIKI}Minerva_McGonagall`,
      note: `Her page: the whole day spent watching the Dursleys and her objections to leaving Harry with them, cited to the book's first chapter. The film's plot has the objection and Dumbledore's answer (${FILM}), and its differences list quotes her having watched them all day. The show's page tells no objection, so its reader does not get this story.`,
    },
    '8:9': SEEKER,
    '8:15': {
      source: BOOK,
      note: `The book page, chapter 15: fifty points each and the detention with Malfoy, in the forest. The film takes fifty points each and gives the same detention (${FILM}, plot and "Differences from the book", section 15). The third Gryffindor is Neville in the book and Ron in the film, and who catches them differs, so the story leaves both out.`,
    },
  },
  'rubeus-hagrid': {
    '1:1': DOORSTEP,
    '1:4': {
      source: EPISODE_ONE,
      note: 'The episode page: the door, Petunia’s words on Lily, James and Dumbledore, the spell that is deflected onto Dudley, and the boat. In the book and the film Vernon does the insulting and Hagrid aims at Dudley, so they have their own story.',
    },
    '2:5': {
      source: BOOK,
      note: `The book page, chapter 5: Harry's vault, then the package from vault 713, the robes and the wand. Episode 2 has the money, the package from vault 713, the robes and the wand (${EPISODE_TWO}). The film page does not describe the package being collected, so no film is filed. That Hagrid keeps its content secret is not on the episode's page and is left out.`,
    },
    '8:4': {
      source: BOOK,
      note: `The book page, chapter 4: the gun, Vernon's refusal and insult, the pig's tail and the request to keep quiet. The film has the same, with the barrel bent instead of knotted (${FILM}, plot and "Differences from the book", section 4). The film does not mention the expulsion, so the story does not either.`,
    },
    '8:11': {
      source: BOOK,
      note: `The book page, chapter 11: Hagrid reveals that Fluffy is his and names Nicolas Flamel. The film's plot has the slip when he is asked about Fluffy (${FILM}).`,
    },
    '8:14': {
      source: BOOK,
      note: `The book page, chapter 14, and Harry's page: the egg in the hut, the hatching, the name, Malfoy finding out, and the dragon handed over to go to Romania. In the film Dumbledore sends it to Romania (${FILM}, "Differences from the book", section 14, against the page's own plot), so the story does not say who sends it.`,
    },
    '8:16': {
      source: BOOK,
      note: `The book page, chapter 16: the stranger, the talk about Fluffy, and the trick to get past the dog. The film's plot has the man in the pub and the music (${FILM}). That the man was Quirrell is not confirmed for the film and is left out. That he gave Hagrid the egg is not on the film page either.`,
    },
  },
  'lord-voldemort': {
    '1:1': {
      source: BOOK,
      note: `The book page, chapter 1: Dumbledore and McGonagall on the deaths of James and Lily, Harry's survival and Voldemort's fall. Episode 1 shows the attack and has the same talk (${EPISODE_ONE}). The film tells it in the pub, with the scar (${FILM}). No page has the scar in chapter 1 or episode 1, so it is left out.`,
    },
    '8:15': {
      source: BOOK,
      note: `The book page, chapter 15: the figure, the unicorn's blood, and Harry understanding that it is Voldemort, who wants the Stone. The film's plot has him conclude the same (${FILM}). Who carried Voldemort is told in chapter 17 and is left out.`,
    },
    '8:17': TURBAN,
  },
  'severus-snape': {
    '2:7': {
      source: BOOK,
      note: `The book page, chapter 7: the stare from the teachers' table, the pain in the scar, and Harry asking for the name. Episode 2 has the look, the scar and the question (${EPISODE_TWO}). In the film it happens during the Sorting, by a still's caption on Harry's page, so the story names neither the feast nor his house. Percy answers in the book and Ron in the show, so the story does not say who.`,
    },
    '8:8': {
      source: BOOK,
      note: 'The book page, chapter 8, and Harry’s page: the celebrity remark, the questions, the point taken, and Hagrid’s answer. In the film the exchange about Hermione and the points is a deleted scene, so no film is filed.',
    },
    '8:11': {
      source: BOOK,
      note: `The book page, chapter 11: the broom, Snape's stare and muttering, Hermione's fire and the Snitch. The film's plot has the same (${FILM}). Who bumps into Quirrell differs and is left out.`,
    },
    '8:17': {
      source: BOOK,
      note: `The book page, chapter 17: Quirrell in the last room, and Snape protecting Harry. The film's plot has Quirrell admit the attempt at the match and says that Snape had been protecting Harry and trying to stop him (${FILM}). The debt to Harry's father is the book's alone and is left out.`,
    },
  },
  'quirrell': {
    '2:7': {
      source: EPISODE_TWO,
      note: `The episode page: the look from Snape, Quirrell coughing and turning around, and the scar. The meeting in the streets of Diagon Alley is on the wiki’s page of differences between the book and the TV series, revision 2049096 in sources.json.`,
    },
    '8:5': {
      source: `${WIKI}Quirinus_Quirrell`,
      note: `His page: the meeting in the Leaky Cauldron, the stammer, the subject and the book on vampires. The book page puts it in chapter 5 (${BOOK}). The show has the meeting elsewhere, and the film's dialogue was not read when the story was written, so it reaches the book alone.`,
    },
    '8:10': {
      source: BOOK,
      note: `The book page, chapter 10: the announcement, the students sent back, and the troll knocked out in the bathroom. The film has the same (${FILM}, plot and "Differences from the book", section 10). That Quirrell let the troll in is told in chapter 17 and is left out, and so is his faint, which only the film's dialogue on Wikiquote gives for the film.`,
    },
    '8:17': TURBAN,
  },
  'ollivander': {
    '2:5': {
      source: BOOK,
      note: `The book page, chapter 5: the holly wand with the phoenix feather, and its brother that gave Harry his scar. Episode 2 has the wand, the same core as Voldemort's and the talk about the scar (${EPISODE_TWO}). The film has the holly wand and the other wand that left the scar (${FILM}, "Differences from the book", section 5). How many wands Harry tries differs and is left out.`,
    },
  },
  'flitwick': {
    '8:10': {
      source: BOOK,
      note: `The book page, chapter 10: the lesson on making things fly, on Halloween. The film has the feathers, Ron's mistake and Hermione's correction before the feast (${FILM}, plot and "Differences from the book", section 10). The film does not name the subject, so the story does not either.`,
    },
    '8:16': {
      source: BOOK,
      note: 'The book page, chapter 16: Flitwick’s room, the keys, the broomsticks and the broken wing. In the film only Harry flies and nobody says which teacher set each obstacle, so no film is filed.',
    },
  },
  'firenze': {
    '8:15': {
      source: BOOK,
      note: `The book page, chapter 15: the dead unicorn, the figure, Malfoy running away, and Firenze saving Harry. The film's plot has the same (${FILM}), but there Hagrid comes back to find Harry, so the story says only that they meet again. The ride on his back and the other centaurs are the book's alone and are left out.`,
    },
  },
  'filch': {
    '8:9': {
      source: BOOK,
      note: `The book page, chapter 9: Filch and Mrs Norris, the flight and the three-headed dog. In the film the three get there while escaping from Filch and his cat (${FILM}, "Differences from the book", section 9). Neville and Malfoy's trick are the book's alone and are left out. The film page’s “Mistakes” have the three hide from Filch through a door.`,
    },
    '8:15': {
      source: `${WIKI}Argus_Filch`,
      note: `His page: he takes the students to Hagrid and tries to frighten them with the creatures of the forest. The book page puts it in chapter 15 (${BOOK}). In the film he warns Malfoy about the creatures (${FILM}, "Differences from the book", section 15). The fourth student differs, so the story says only who is there in both. The pages disagree on the book: Filch's page has him tell of dangerous creatures, and the film page says he speaks only of werewolves. The story follows what both have, that he talks of what lives there.`,
    },
  },
  'peeves': {
    '8:9': {
      source: `${WIKI}Peeves`,
      note: `His page and Harry's: the four students, Ron's swipe, the shouting, and Filch getting no answer. The book page puts that night in chapter 9 (${BOOK}). Peeves is not in the film.`,
    },
    '8:16': {
      source: `${WIKI}Peeves`,
      note: 'His page: Harry as the Bloody Baron, under the cloak, and Peeves kept away from the third floor. The film page places the scene in chapter 16, among what the film leaves out.',
    },
  },
}
