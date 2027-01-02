import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the creatures and the last characters of the second story.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const creatureLinks = {
  // scabbers
  scabbersRon: {
    character: 'ron-weasley',
    type: { en: 'Boy he belongs to', it: 'Ragazzo a cui appartiene' },
    summary: {
      en: 'Scabbers belongs to Ron, who takes him to Hogwarts.',
      it: 'Crosta appartiene a Ron, che lo porta a Hogwarts.',
    },
  },
  // mrs-norris
  norrisFilch: {
    character: 'filch',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'Mrs Norris helps Filch to find students who break the rules.',
      it: 'Mrs Purr aiuta Gazza a trovare gli studenti che non rispettano le regole.',
    },
  },
  norrisHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who finds her', it: 'Ragazzo che la trova' },
    summary: {
      en: 'Harry, Ron and Hermione find Mrs Norris petrified on the night of Hallowe’en.',
      it: 'Harry, Ron e Hermione trovano Mrs Purr pietrificata la sera di Halloween.',
    },
  },
  norrisMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster that petrifies her', it: 'Mostro che la pietrifica' },
    summary: {
      en: 'Mrs Norris only sees the Basilisk’s reflection in the water on the floor, so she does not die.',
      it: 'Mrs Purr vede solo il riflesso del Basilisco nell’acqua sul pavimento, e per questo non muore.',
    },
  },
  // fang
  fangHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'Fang lives with Hagrid in his hut.',
      it: 'Thor vive con Hagrid nella sua capanna.',
    },
  },
  fangHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he goes into the forest with',
      it: 'Ragazzo con cui va nella foresta',
    },
    summary: {
      en: 'During a detention Fang goes into the Forbidden Forest with Harry and Draco. He runs away when a hooded figure appears.',
      it: 'Durante una punizione Thor va nella Foresta Proibita con Harry e Draco. Scappa quando compare una figura incappucciata.',
    },
  },
  fangDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy he goes into the forest with',
      it: 'Ragazzo con cui va nella foresta',
    },
    summary: {
      en: 'Fang goes into the Forbidden Forest with Draco and Harry for their detention.',
      it: 'Thor va nella Foresta Proibita con Draco e Harry per la loro punizione.',
    },
  },
  fangHarrySpiders: {
    character: 'harry-potter',
    type: {
      en: 'Boy he follows the spiders with',
      it: 'Ragazzo con cui segue i ragni',
    },
    summary: {
      en: 'With Hagrid away, Fang goes into the Forbidden Forest with Harry and Ron to follow the spiders.',
      it: 'Mentre Hagrid è via, Thor va nella Foresta Proibita con Harry e Ron per seguire i ragni.',
    },
  },
  fangRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy he follows the spiders with',
      it: 'Ragazzo con cui segue i ragni',
    },
    summary: {
      en: 'Fang goes into the forest with Ron and Harry, and the flying car brings all three back.',
      it: 'Thor va nella foresta con Ron e Harry, e l’auto volante riporta indietro tutti e tre.',
    },
  },
  // hedwig
  hedwigHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she belongs to', it: 'Ragazzo a cui appartiene' },
    summary: {
      en: 'Hedwig is Harry’s owl.',
      it: 'Edvige è la civetta di Harry.',
    },
  },
  hedwigHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who bought her', it: 'Uomo che l’ha comprata' },
    summary: {
      en: 'Hagrid gave Hedwig to Harry for his eleventh birthday.',
      it: 'Hagrid ha regalato Edvige a Harry per il suo undicesimo compleanno.',
    },
  },
  hedwigVernon: {
    character: 'vernon-dursley',
    type: {
      en: 'Man who locks her up one summer',
      it: 'Uomo che la tiene chiusa per un’estate',
    },
    summary: {
      en: 'In the summer after Harry’s first year, Vernon puts a padlock on Hedwig’s cage, so that Harry cannot send letters.',
      it: 'Nell’estate dopo il primo anno di Harry, Vernon mette un lucchetto alla gabbia di Edvige, così Harry non può mandare lettere.',
    },
  },
  // errol
  errolRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy whose letters he carries',
      it: 'Ragazzo di cui porta le lettere',
    },
    summary: {
      en: 'Errol is very old. Ron at first blames him when Harry does not answer his letters.',
      it: 'Errol è molto vecchio. All’inizio Ron dà la colpa a lui se Harry non risponde alle lettere.',
    },
  },
  errolRonHowler: {
    character: 'ron-weasley',
    type: {
      en: 'Boy he brings a Howler to',
      it: 'Ragazzo a cui porta una Strillettera',
    },
    summary: {
      en: 'Errol brings Ron a Howler from his mother, in front of the whole school.',
      it: 'Errol porta a Ron una Strillettera di sua madre, davanti a tutta la scuola.',
    },
  },
  errolMolly: {
    character: 'molly-weasley',
    type: { en: 'Witch who sends him', it: 'Strega che lo manda' },
    summary: {
      en: 'Molly sends Errol to Hogwarts with a Howler for Ron.',
      it: 'Molly manda Errol a Hogwarts con una Strillettera per Ron.',
    },
  },
  // fawkes
  fawkesDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard he lives with', it: 'Mago con cui vive' },
    summary: {
      en: 'Fawkes lives in Dumbledore’s office.',
      it: 'Fanny vive nell’ufficio di Silente.',
    },
  },
  fawkesHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who sees him burn', it: 'Ragazzo che la vede bruciare' },
    summary: {
      en: 'Harry sees Fawkes burst into flames and be reborn from the ashes.',
      it: 'Harry vede Fanny prendere fuoco e rinascere dalle ceneri.',
    },
  },
  fawkesHarrySaved: {
    character: 'harry-potter',
    type: { en: 'Boy he saves', it: 'Ragazzo che salva' },
    summary: {
      en: 'Fawkes flies to Harry in the Chamber of Secrets, and heals his wound with his tears.',
      it: 'Fanny raggiunge Harry nella Camera dei Segreti e gli guarisce la ferita con le sue lacrime.',
    },
  },
  fawkesMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster he blinds', it: 'Mostro che acceca' },
    summary: {
      en: 'Fawkes blinds the Basilisk, so that it can no longer kill with a look.',
      it: 'Fanny acceca il Basilisco, che così non può più uccidere con lo sguardo.',
    },
  },
  // tom-riddle
  riddleHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who writes in his diary',
      it: 'Ragazzo che scrive nel suo diario',
    },
    summary: {
      en: 'Harry writes in Riddle’s old diary, and Riddle answers and shows him a memory.',
      it: 'Harry scrive nel vecchio diario di Riddle, e Riddle gli risponde e gli mostra un ricordo.',
    },
  },
  riddleHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Student he accuses', it: 'Studente che accusa' },
    summary: {
      en: 'In the memory, Riddle accuses Hagrid of opening the Chamber of Secrets, when both are at Hogwarts.',
      it: 'Nel ricordo Riddle accusa Hagrid di aver aperto la Camera dei Segreti, quando sono entrambi a Hogwarts.',
    },
  },
  riddleDippet: {
    character: 'professor-dippet',
    type: { en: 'Headmaster', it: 'Preside' },
    summary: {
      en: 'Riddle asks Professor Dippet to let him stay at Hogwarts for the summer. Dippet says no, because of the attacks.',
      it: 'Riddle chiede al professor Dippet di restare a Hogwarts per l’estate. Dippet dice di no, per via delle aggressioni.',
    },
  },
  riddleFather: {
    character: 'tom-riddles-father',
    type: { en: 'Father he is named after', it: 'Padre di cui porta il nome' },
    summary: {
      en: 'Riddle’s first name is his father’s. His father was a Muggle.',
      it: 'Il nome di battesimo di Riddle è quello di suo padre, che era un Babbano.',
    },
  },
  riddleMarvolo: {
    character: 'marvolo',
    type: {
      en: 'Grandfather he is named after',
      it: 'Nonno di cui porta il nome',
    },
    summary: {
      en: 'Riddle’s middle name is his grandfather’s.',
      it: 'Il secondo nome di Riddle è quello di suo nonno.',
    },
  },
  riddleVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'The name he takes', it: 'Il nome che si dà' },
    summary: {
      en: 'Tom Riddle is Lord Voldemort. The boy from the diary is his memory at sixteen.',
      it: 'Tom Riddle è Lord Voldemort. Il ragazzo del diario è il suo ricordo a sedici anni.',
    },
  },
  riddleHarryKill: {
    character: 'harry-potter',
    type: { en: 'Boy he wants to kill', it: 'Ragazzo che vuole uccidere' },
    summary: {
      en: 'Riddle lures Harry into the Chamber of Secrets to kill him. Harry destroys the diary, and Riddle disappears with it.',
      it: 'Riddle attira Harry nella Camera dei Segreti per ucciderlo. Harry distrugge il diario, e Riddle sparisce con lui.',
    },
  },
  riddleGinny: {
    character: 'ginny-weasley',
    type: { en: 'Girl he controls', it: 'Ragazza che controlla' },
    summary: {
      en: 'Through the diary, Riddle makes Ginny open the Chamber of Secrets without knowing what she does.',
      it: 'Attraverso il diario Riddle fa aprire a Ginny la Camera dei Segreti, senza che lei sappia quello che fa.',
    },
  },
  riddleHagridFramed: {
    character: 'rubeus-hagrid',
    type: { en: 'Student he frames', it: 'Studente che incastra' },
    summary: {
      en: 'Riddle opened the Chamber of Secrets himself, and put the blame on Hagrid.',
      it: 'È stato Riddle ad aprire la Camera dei Segreti, e ha dato la colpa a Hagrid.',
    },
  },
  riddleSlytherin: {
    character: 'salazar-slytherin',
    type: { en: 'Ancestor', it: 'Antenato' },
    summary: {
      en: 'Riddle is the heir of Slytherin, the only one who could control the monster of the Chamber.',
      it: 'Riddle è l’erede di Serpeverde, l’unico che poteva controllare il mostro della Camera.',
    },
  },
  // tom-riddles-father
  fatherRiddle: {
    character: 'tom-riddle',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son Tom has his name, and grows up in an orphanage.',
      it: 'Suo figlio Tom porta il suo nome, e cresce in un orfanotrofio.',
    },
  },
  fatherRiddleLeft: {
    character: 'tom-riddle',
    type: { en: 'Son he leaves', it: 'Figlio che abbandona' },
    summary: {
      en: 'He leaves Tom’s mother before the boy is born, when he finds out that she is a witch. Tom hates his name.',
      it: 'Lascia la madre di Tom prima che il bambino nasca, quando scopre che è una strega. Tom odia il suo nome.',
    },
  },
  // marvolo
  marvoloRiddle: {
    character: 'tom-riddle',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Tom Riddle’s middle name is Marvolo’s.',
      it: 'Il secondo nome di Tom Riddle è quello di Orvoloson.',
    },
  },
  // aragog
  aragogHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who raised him', it: 'Uomo che lo ha cresciuto' },
    summary: {
      en: 'Hagrid kept Aragog hidden at Hogwarts when he was a student. When Aragog was accused of being the monster, Hagrid took him to the Forbidden Forest.',
      it: 'Hagrid teneva Aragog nascosto a Hogwarts quando era studente. Quando Aragog fu accusato di essere il mostro, Hagrid lo portò nella Foresta Proibita.',
    },
  },
  aragogHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he leaves to his children',
      it: 'Ragazzo che lascia ai suoi figli',
    },
    summary: {
      en: 'Aragog tells Harry and Ron that Hagrid is innocent, then lets his children attack them.',
      it: 'Aragog dice a Harry e Ron che Hagrid è innocente, poi lascia che i suoi figli li attacchino.',
    },
  },
  aragogMosag: {
    character: 'mosag',
    type: { en: 'Mate', it: 'Compagna' },
    summary: {
      en: 'Hagrid found Mosag for Aragog. They have a large family in the Forbidden Forest.',
      it: 'Hagrid ha trovato Mosag per Aragog. Hanno una grande famiglia nella Foresta Proibita.',
    },
  },
  aragogMonster: {
    character: 'chamber-monster',
    type: { en: 'Creature he fears', it: 'Creatura che teme' },
    summary: {
      en: 'Spiders fear the Basilisk more than anything else. Aragog will not even say its name.',
      it: 'I ragni temono il Basilisco più di ogni altra cosa. Aragog non vuole nemmeno dirne il nome.',
    },
  },
  aragogHagridEgg: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who raised him', it: 'Uomo che lo ha cresciuto' },
    summary: {
      en: 'Hagrid raised Aragog from an egg when he was a student at Hogwarts. Aragog has never harmed anyone there out of respect for him.',
      it: 'Hagrid ha cresciuto Aragog da un uovo quando era studente a Hogwarts. Per rispetto verso di lui, lì Aragog non ha mai fatto del male a nessuno.',
    },
  },
  // mosag
  mosagAragog: {
    character: 'aragog',
    type: { en: 'Mate', it: 'Compagno' },
    summary: {
      en: 'Mosag and Aragog have a large family in the Forbidden Forest.',
      it: 'Mosag e Aragog hanno una grande famiglia nella Foresta Proibita.',
    },
  },
  mosagHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who found her', it: 'Uomo che l’ha trovata' },
    summary: {
      en: 'Hagrid found Mosag so that Aragog would have a mate.',
      it: 'Hagrid ha trovato Mosag perché Aragog avesse una compagna.',
    },
  },
  // chamber-monster
  monsterSlytherin: {
    character: 'salazar-slytherin',
    type: { en: 'Wizard who left it there', it: 'Mago che lo ha lasciato lì' },
    summary: {
      en: 'Slytherin left the Basilisk in the Chamber of Secrets, for his heir to use.',
      it: 'Serpeverde ha lasciato il Basilisco nella Camera dei Segreti, perché lo usasse il suo erede.',
    },
  },
  monsterMyrtle: {
    character: 'moaning-myrtle',
    type: { en: 'Girl it killed', it: 'Ragazza che ha ucciso' },
    summary: {
      en: 'Myrtle died when she looked into the Basilisk’s eyes, fifty years ago.',
      it: 'Mirtilla è morta guardando negli occhi il Basilisco, cinquant’anni fa.',
    },
  },
  monsterHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who works out what it is',
      it: 'Ragazza che capisce cos’è',
    },
    summary: {
      en: 'Hermione finds out that the monster is a Basilisk. It petrifies her before she can tell Harry and Ron.',
      it: 'Hermione scopre che il mostro è un Basilisco. Viene pietrificata prima di poterlo dire a Harry e Ron.',
    },
  },
  monsterRiddle: {
    character: 'tom-riddle',
    type: {
      en: 'Heir who sets it on Harry',
      it: 'Erede che lo aizza contro Harry',
    },
    summary: {
      en: 'In the Chamber the Basilisk obeys Riddle, the heir of Slytherin, who sets it on Harry.',
      it: 'Nella Camera il Basilisco ubbidisce a Riddle, l’erede di Serpeverde, che lo aizza contro Harry.',
    },
  },
  monsterHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who kills it', it: 'Ragazzo che lo uccide' },
    summary: {
      en: 'Harry kills the Basilisk in the Chamber of Secrets, with a sword through the roof of its mouth.',
      it: 'Harry uccide il Basilisco nella Camera dei Segreti, con una spada che gli trafigge il palato.',
    },
  },
} satisfies Record<string, Relationship>

const links = creatureLinks

export const creatureRelationships = {
  'scabbers': [{ episode: 2, chapter: 6, film: 1, value: [links.scabbersRon] }],
  'mrs-norris': [
    { ...NOT_SHOWN, chapter: 8, film: 1, value: [links.norrisFilch] },
    {
      ...NOT_SHOWN,
      chapter: 26,
      value: [links.norrisFilch, links.norrisHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      film: 2,
      value: [links.norrisFilch, links.norrisHarry, links.norrisMonster],
    },
  ],
  'fang': [
    { ...NOT_SHOWN, chapter: 8, value: [links.fangHagrid] },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: [links.fangHagrid, links.fangHarry, links.fangDraco],
    },
    {
      ...NOT_SHOWN,
      chapter: 32,
      film: 2,
      value: [links.fangHagrid, links.fangHarrySpiders, links.fangRon],
    },
  ],
  'hedwig': [
    { episode: 2, chapter: 20, source: 'episode', value: [links.hedwigHarry] },
    {
      ...NOT_SHOWN,
      chapter: 20,
      film: 2,
      value: [links.hedwigHarry, links.hedwigHagrid, links.hedwigVernon],
    },
  ],
  'errol': [
    { ...NOT_SHOWN, chapter: 20, value: [links.errolRon] },
    {
      ...NOT_SHOWN,
      chapter: 23,
      film: 2,
      value: [links.errolRonHowler, links.errolMolly],
    },
  ],
  'fawkes': [
    {
      ...NOT_SHOWN,
      chapter: 29,
      value: [links.fawkesDumbledore, links.fawkesHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [
        links.fawkesDumbledore,
        links.fawkesHarrySaved,
        links.fawkesMonster,
      ],
    },
  ],
  'tom-riddle': [
    {
      ...NOT_SHOWN,
      chapter: 30,
      value: [
        links.riddleHarry,
        links.riddleHagrid,
        links.riddleDippet,
        links.riddleFather,
        links.riddleMarvolo,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [
        links.riddleVoldemort,
        links.riddleHarryKill,
        links.riddleGinny,
        links.riddleHagridFramed,
        links.riddleSlytherin,
      ],
    },
  ],
  'tom-riddles-father': [
    { ...NOT_SHOWN, chapter: 30, value: [links.fatherRiddle] },
    { ...NOT_SHOWN, chapter: 34, value: [links.fatherRiddleLeft] },
  ],
  'marvolo': [{ ...NOT_SHOWN, chapter: 30, value: [links.marvoloRiddle] }],
  'aragog': [
    {
      ...NOT_SHOWN,
      chapter: 32,
      film: 2,
      value: [links.aragogHagrid, links.aragogHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      value: [
        links.aragogHagridEgg,
        links.aragogMosag,
        links.aragogHarry,
        links.aragogMonster,
      ],
    },
  ],
  'mosag': [
    {
      ...NOT_SHOWN,
      chapter: 32,
      value: [links.mosagAragog, links.mosagHagrid],
    },
  ],
  'chamber-monster': [
    {
      ...NOT_SHOWN,
      chapter: 33,
      value: [
        links.monsterSlytherin,
        links.monsterMyrtle,
        links.monsterHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [
        links.monsterRiddle,
        links.monsterHarry,
        links.monsterSlytherin,
        links.monsterMyrtle,
        links.monsterHermione,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
