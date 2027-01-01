import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the students the second story files.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const studentLinks = {
  // lee-jordan
  leeFred: {
    character: 'fred-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Lee is a friend of the twins, and is at Hogwarts with them.',
      it: 'Lee è amico dei gemelli e frequenta Hogwarts con loro.',
    },
  },
  leeGeorge: {
    character: 'george-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Lee is a friend of the twins, and is at Hogwarts with them.',
      it: 'Lee è amico dei gemelli e frequenta Hogwarts con loro.',
    },
  },
  leeHarry: {
    character: 'harry-potter',
    type: { en: 'Player he talks about', it: 'Giocatore di cui parla' },
    summary: {
      en: 'Lee does the commentary for Harry’s first Quidditch match.',
      it: 'Lee fa la cronaca della prima partita di Quidditch di Harry.',
    },
  },
  leeMcgonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who keeps him in order',
      it: 'Insegnante che lo tiene a bada',
    },
    summary: {
      en: 'McGonagall watches Lee during the match, because he takes Gryffindor’s side in his commentary.',
      it: 'La McGranitt sorveglia Lee durante la partita, perché nei suoi commenti tiene per Grifondoro.',
    },
  },
  // seamus-finnigan
  seamusNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost he questions', it: 'Fantasma a cui fa domande' },
    summary: {
      en: 'At the first feast Seamus asks Nick how he can be nearly headless. Nick shows him.',
      it: 'Al primo banchetto Seamus chiede a Nick come si possa essere quasi senza testa. Nick glielo mostra.',
    },
  },
  seamusDean: {
    character: 'dean-thomas',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Seamus and Dean are in Gryffindor, in the same year as Harry.',
      it: 'Seamus e Dean sono a Grifondoro, nello stesso anno di Harry.',
    },
  },
  // lavender-brown
  lavenderParvati: {
    character: 'parvati-patil',
    type: { en: 'Girl in her house', it: 'Ragazza della sua casa' },
    summary: {
      en: 'Parvati tells Lavender that Hermione is crying in the girls’ bathroom.',
      it: 'Parvati racconta a Lavanda che Hermione sta piangendo nel bagno delle ragazze.',
    },
  },
  lavenderLockhart: {
    character: 'gilderoy-lockhart',
    type: { en: 'Teacher she helps', it: 'Insegnante che aiuta' },
    summary: {
      en: 'Snape disarms Lockhart at the Duelling Club, and Lavender gives him back his wand.',
      it: 'Piton disarma Allock al Club dei Duellanti, e Lavanda gli restituisce la bacchetta.',
    },
  },
  // hannah-abbott
  hannahErnie: {
    character: 'ernie-macmillan',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'After the Duelling Club Ernie tells Hannah that Harry is behind the attacks, and she listens to him.',
      it: 'Dopo il Club dei Duellanti Ernie dice a Hannah che dietro le aggressioni c’è Harry, e lei gli dà ascolto.',
    },
  },
  hannahHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she is unsure about', it: 'Ragazzo di cui non è sicura' },
    summary: {
      en: 'Hannah finds it hard to believe that Harry attacks other students, because he has always seemed nice to her.',
      it: 'Hannah fa fatica a credere che Harry aggredisca altri studenti, perché le è sempre sembrato gentile.',
    },
  },
  hannahJustin: {
    character: 'justin-finch-fletchley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Justin is in Hufflepuff with Hannah. Ernie tells her that Harry is after him.',
      it: 'Justin è a Tassorosso con Hannah. Ernie le dice che Harry ce l’ha con lui.',
    },
  },
  hannahHarrySorry: {
    character: 'harry-potter',
    type: { en: 'Boy she apologises to', it: 'Ragazzo a cui chiede scusa' },
    summary: {
      en: 'Hannah apologises to Harry with Ernie when Hermione is attacked too.',
      it: 'Hannah chiede scusa a Harry insieme a Ernie quando viene aggredita anche Hermione.',
    },
  },
  // justin-finch-fletchley
  justinHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he is glad to meet',
      it: 'Ragazzo che è felice di conoscere',
    },
    summary: {
      en: 'Justin introduces himself to Harry in a Herbology lesson.',
      it: 'Justin si presenta a Harry a una lezione di Erbologia.',
    },
  },
  justinHarrySnake: {
    character: 'harry-potter',
    type: { en: 'Boy he is afraid of', it: 'Ragazzo di cui ha paura' },
    summary: {
      en: 'At the Duelling Club Harry tells a snake to leave Justin alone. Justin thinks that he was setting it on him.',
      it: 'Al Club dei Duellanti Harry dice a un serpente di lasciare stare Justin. Justin crede che glielo stesse aizzando contro.',
    },
  },
  justinHarrySorry: {
    character: 'harry-potter',
    type: { en: 'Boy he apologises to', it: 'Ragazzo a cui chiede scusa' },
    summary: {
      en: 'Justin thought that Harry had set a snake on him. At the end of the year he apologises.',
      it: 'Justin credeva che Harry gli avesse aizzato contro un serpente. Alla fine dell’anno gli chiede scusa.',
    },
  },
  justinErnie: {
    character: 'ernie-macmillan',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Ernie tells Justin to hide from Harry.',
      it: 'Ernie dice a Justin di nascondersi da Harry.',
    },
  },
  justinNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost found with him', it: 'Fantasma trovato con lui' },
    summary: {
      en: 'Justin and Nick are found petrified in the same corridor.',
      it: 'Justin e Nick vengono trovati pietrificati nello stesso corridoio.',
    },
  },
  justinMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster that petrifies him', it: 'Mostro che lo pietrifica' },
    summary: {
      en: 'Justin sees the Basilisk through Nick, who is a ghost, so he does not die.',
      it: 'Justin vede il Basilisco attraverso Nick, che è un fantasma, e per questo non muore.',
    },
  },
  // terry-boot
  terryLockhart: {
    character: 'gilderoy-lockhart',
    type: {
      en: 'Teacher who opens the Duelling Club',
      it: 'Insegnante che apre il Club dei Duellanti',
    },
    summary: {
      en: 'Terry is hurt at the Duelling Club, and Lockhart tells him to pinch the wound to stop the bleeding.',
      it: 'Terry si fa male al Club dei Duellanti, e Allock gli dice di stringere la ferita per fermare il sangue.',
    },
  },
  // millicent-bulstrode
  millicentHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl she fights', it: 'Ragazza con cui si azzuffa' },
    summary: {
      en: 'At the Duelling Club Millicent forgets her wand and puts Hermione in a headlock.',
      it: 'Al Club dei Duellanti Millicent lascia perdere la bacchetta e stringe Hermione per il collo.',
    },
  },
  millicentHermioneHair: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who wants to look like her',
      it: 'Ragazza che vuole prendere il suo aspetto',
    },
    summary: {
      en: 'Hermione wants to turn into Millicent with a potion, but the hair she has taken is a cat’s.',
      it: 'Hermione vuole trasformarsi in Millicent con una pozione, ma il pelo che ha preso è di un gatto.',
    },
  },
  // oliver-wood
  woodHarry: {
    character: 'harry-potter',
    type: { en: 'New Seeker', it: 'Nuovo Cercatore' },
    summary: {
      en: 'Wood is captain of Gryffindor’s Quidditch team. McGonagall brings him Harry.',
      it: 'Baston è il capitano della squadra di Quidditch di Grifondoro. La McGranitt gli porta Harry.',
    },
  },
  woodHarryTeach: {
    character: 'harry-potter',
    type: { en: 'Seeker he trains', it: 'Cercatore che allena' },
    summary: {
      en: 'Wood teaches Harry the rules of Quidditch.',
      it: 'Baston insegna a Harry le regole del Quidditch.',
    },
  },
  woodMcgonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who finds him a Seeker',
      it: 'Insegnante che gli trova un Cercatore',
    },
    summary: {
      en: 'McGonagall sees Harry fly and takes him straight to Wood.',
      it: 'La McGranitt vede Harry volare e lo porta subito da Baston.',
    },
  },
  woodFlint: {
    character: 'marcus-flint',
    type: { en: 'Rival captain', it: 'Capitano rivale' },
    summary: {
      en: 'Flint is captain of Slytherin’s team.',
      it: 'Flitt è il capitano della squadra di Serpeverde.',
    },
  },
  // parvati-patil
  parvatiNeville: {
    character: 'neville-longbottom',
    type: { en: 'Classmate she defends', it: 'Compagno che difende' },
    summary: {
      en: 'Neville falls in the first flying lesson and Draco laughs. Parvati tells Draco to shut up.',
      it: 'Neville cade alla prima lezione di volo e Draco ride. Parvati dice a Draco di stare zitto.',
    },
  },
  parvatiPansy: {
    character: 'pansy-parkinson',
    type: {
      en: 'Girl who makes fun of her',
      it: 'Ragazza che la prende in giro',
    },
    summary: {
      en: 'Pansy makes fun of Parvati because she defends Neville.',
      it: 'Pansy prende in giro Parvati perché difende Neville.',
    },
  },
  parvatiLavender: {
    character: 'lavender-brown',
    type: { en: 'Girl in her house', it: 'Ragazza della sua casa' },
    summary: {
      en: 'Parvati tells Lavender that Hermione is crying in the girls’ bathroom.',
      it: 'Parvati racconta a Lavanda che Hermione sta piangendo nel bagno delle ragazze.',
    },
  },
  // pansy-parkinson
  pansyParvati: {
    character: 'parvati-patil',
    type: { en: 'Girl she makes fun of', it: 'Ragazza che prende in giro' },
    summary: {
      en: 'Pansy makes fun of Parvati because she defends Neville.',
      it: 'Pansy prende in giro Parvati perché difende Neville.',
    },
  },
  pansyNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy she laughs at', it: 'Ragazzo di cui ride' },
    summary: {
      en: 'Pansy laughs at Neville with the other Slytherins when he falls off his broom.',
      it: 'Pansy ride di Neville con gli altri Serpeverde quando lui cade dalla scopa.',
    },
  },
  // dean-thomas
  deanSeamus: {
    character: 'seamus-finnigan',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Dean and Seamus are in Gryffindor, in the same year as Harry.',
      it: 'Dean e Seamus sono a Grifondoro, nello stesso anno di Harry.',
    },
  },
  deanRon: {
    character: 'ron-weasley',
    type: {
      en: 'Classmate who does not understand football',
      it: 'Compagno che non capisce il calcio',
    },
    summary: {
      en: 'Dean has a football poster by his bed. Ron prods it, trying to make the players move.',
      it: 'Dean ha un poster di calcio vicino al letto. Ron lo tocca per cercare di far muovere i giocatori.',
    },
  },
  deanHarry: {
    character: 'harry-potter',
    type: { en: 'Classmate he supports', it: 'Compagno per cui fa il tifo' },
    summary: {
      en: 'Dean helps to paint a banner for Harry’s first Quidditch match.',
      it: 'Dean aiuta a dipingere uno striscione per la prima partita di Quidditch di Harry.',
    },
  },
  // angelina-johnson
  angelinaWood: {
    character: 'oliver-wood',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'Wood is the captain of Angelina’s Quidditch team.',
      it: 'Baston è il capitano della squadra di Quidditch di Angelina.',
    },
  },
  angelinaAlicia: {
    character: 'alicia-spinnet',
    type: { en: 'Chaser with her', it: 'Cacciatrice con lei' },
    summary: {
      en: 'Angelina and Alicia are two of Gryffindor’s three Chasers.',
      it: 'Angelina e Alicia sono due delle tre Cacciatrici di Grifondoro.',
    },
  },
  angelinaKatie: {
    character: 'katie-bell',
    type: { en: 'Chaser with her', it: 'Cacciatrice con lei' },
    summary: {
      en: 'Angelina and Katie are two of Gryffindor’s three Chasers.',
      it: 'Angelina e Katie sono due delle tre Cacciatrici di Grifondoro.',
    },
  },
  // alicia-spinnet
  aliciaWood: {
    character: 'oliver-wood',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'Wood is the captain of Alicia’s Quidditch team.',
      it: 'Baston è il capitano della squadra di Quidditch di Alicia.',
    },
  },
  aliciaAngelina: {
    character: 'angelina-johnson',
    type: { en: 'Chaser with her', it: 'Cacciatrice con lei' },
    summary: {
      en: 'Alicia and Angelina are two of Gryffindor’s three Chasers.',
      it: 'Alicia e Angelina sono due delle tre Cacciatrici di Grifondoro.',
    },
  },
  aliciaKatie: {
    character: 'katie-bell',
    type: { en: 'Chaser with her', it: 'Cacciatrice con lei' },
    summary: {
      en: 'Alicia and Katie are two of Gryffindor’s three Chasers.',
      it: 'Alicia e Katie sono due delle tre Cacciatrici di Grifondoro.',
    },
  },
  aliciaDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy she shouts at', it: 'Ragazzo a cui grida contro' },
    summary: {
      en: 'Alicia is furious when Draco insults Hermione because her parents are Muggles.',
      it: 'Alicia si infuria quando Draco insulta Hermione perché i suoi genitori sono Babbani.',
    },
  },
  // katie-bell
  katieWood: {
    character: 'oliver-wood',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'Wood is the captain of Katie’s Quidditch team.',
      it: 'Baston è il capitano della squadra di Quidditch di Katie.',
    },
  },
  katieAngelina: {
    character: 'angelina-johnson',
    type: { en: 'Chaser with her', it: 'Cacciatrice con lei' },
    summary: {
      en: 'Katie and Angelina are two of Gryffindor’s three Chasers.',
      it: 'Katie e Angelina sono due delle tre Cacciatrici di Grifondoro.',
    },
  },
  katieAlicia: {
    character: 'alicia-spinnet',
    type: { en: 'Chaser with her', it: 'Cacciatrice con lei' },
    summary: {
      en: 'Katie and Alicia are two of Gryffindor’s three Chasers.',
      it: 'Katie e Alicia sono due delle tre Cacciatrici di Grifondoro.',
    },
  },
  // marcus-flint
  flintWood: {
    character: 'oliver-wood',
    type: { en: 'Rival captain', it: 'Capitano rivale' },
    summary: {
      en: 'Flint is captain of Slytherin’s Quidditch team, and Wood of Gryffindor’s.',
      it: 'Flitt è il capitano della squadra di Quidditch di Serpeverde, e Baston di quella di Grifondoro.',
    },
  },
  flintDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Seeker he brings into the team',
      it: 'Cercatore che porta in squadra',
    },
    summary: {
      en: 'Flint brings Draco to training as the team’s new Seeker.',
      it: 'Flitt porta Draco all’allenamento come nuovo Cercatore della squadra.',
    },
  },
  flintLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Man who pays for the brooms', it: 'Uomo che paga le scope' },
    summary: {
      en: 'Draco’s father gives the whole team new brooms.',
      it: 'Il padre di Draco regala scope nuove a tutta la squadra.',
    },
  },
  // adrian-pucey
  puceyFlint: {
    character: 'marcus-flint',
    type: {
      en: 'Captain in Harry’s first match',
      it: 'Capitano nella prima partita di Harry',
    },
    summary: {
      en: 'Flint leads Slytherin’s Quidditch team when Harry starts to play. Pucey is on it.',
      it: 'Flitt guida la squadra di Quidditch di Serpeverde quando Harry comincia a giocare. Pucey ne fa parte.',
    },
  },
  // bletchley
  bletchleyFlint: {
    character: 'marcus-flint',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'Flint is the captain of Bletchley’s Quidditch team.',
      it: 'Flitt è il capitano della squadra di Quidditch di Bletchley.',
    },
  },
  bletchleyAngelina: {
    character: 'angelina-johnson',
    type: {
      en: 'Player who scores against him',
      it: 'Giocatrice che gli segna',
    },
    summary: {
      en: 'Angelina scores against Bletchley in Harry’s first match.',
      it: 'Angelina segna a Bletchley nella prima partita di Harry.',
    },
  },
  // colin-creevey
  colinHarry: {
    character: 'harry-potter',
    type: { en: 'His hero', it: 'Il suo eroe' },
    summary: {
      en: 'Colin follows Harry around and asks to take his photograph.',
      it: 'Colin segue Harry dappertutto e gli chiede di fargli una foto.',
    },
  },
  colinHarryPetrified: {
    character: 'harry-potter',
    type: { en: 'His hero', it: 'Il suo eroe' },
    summary: {
      en: 'Colin follows Harry around with his camera. One night he is found petrified, with the camera in his hands.',
      it: 'Colin segue Harry dappertutto con la macchina fotografica. Una notte viene trovato pietrificato, con la macchina in mano.',
    },
  },
  colinDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who mocks him', it: 'Ragazzo che lo deride' },
    summary: {
      en: 'Draco makes fun of Colin for asking Harry to sign a photograph. Colin tells him that he is jealous.',
      it: 'Draco prende in giro Colin perché chiede a Harry di firmargli una foto. Colin gli risponde che è geloso.',
    },
  },
  colinMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster that petrifies him', it: 'Mostro che lo pietrifica' },
    summary: {
      en: 'Colin sees the Basilisk only through his camera, so he does not die.',
      it: 'Colin vede il Basilisco solo attraverso la macchina fotografica, e per questo non muore.',
    },
  },
  // ernie-macmillan
  ernieHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he accuses', it: 'Ragazzo che accusa' },
    summary: {
      en: 'Ernie thinks that Harry is the heir of Slytherin and is behind the attacks.',
      it: 'Ernie pensa che Harry sia l’erede di Serpeverde e che dietro le aggressioni ci sia lui.',
    },
  },
  ernieHarrySorry: {
    character: 'harry-potter',
    type: { en: 'Boy he apologises to', it: 'Ragazzo a cui chiede scusa' },
    summary: {
      en: 'Ernie thought that Harry was behind the attacks. He apologises when Hermione is attacked too.',
      it: 'Ernie pensava che dietro le aggressioni ci fosse Harry. Gli chiede scusa quando viene aggredita anche Hermione.',
    },
  },
  ernieJustin: {
    character: 'justin-finch-fletchley',
    type: {
      en: 'Friend he tells to hide',
      it: 'Amico a cui dice di nascondersi',
    },
    summary: {
      en: 'Ernie tells Justin to stay in the dormitory, away from Harry.',
      it: 'Ernie dice a Justin di restare nel dormitorio, lontano da Harry.',
    },
  },
  ernieHannah: {
    character: 'hannah-abbott',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'Ernie warns Hannah about Harry.',
      it: 'Ernie mette in guardia Hannah contro Harry.',
    },
  },
  // miss-fawcett
  fawcettLockhart: {
    character: 'gilderoy-lockhart',
    type: {
      en: 'Teacher who opens the Duelling Club',
      it: 'Insegnante che apre il Club dei Duellanti',
    },
    summary: {
      en: 'Fawcett is hurt at the Duelling Club, in front of Lockhart.',
      it: 'Fawcett si fa male al Club dei Duellanti, davanti ad Allock.',
    },
  },
  // olive-hornby
  oliveMyrtle: {
    character: 'moaning-myrtle',
    type: { en: 'Girl she teases', it: 'Ragazza che prende in giro' },
    summary: {
      en: 'Olive teases Myrtle about her glasses. Myrtle goes to cry in the bathroom, and dies there.',
      it: 'Olive prende in giro Mirtilla per i suoi occhiali. Mirtilla va a piangere nel bagno, e lì muore.',
    },
  },
  // penelope-clearwater
  penelopePercy: {
    character: 'percy-weasley',
    type: { en: 'Boyfriend', it: 'Ragazzo' },
    summary: {
      en: 'At first Penelope and Percy keep their love a secret, until Ginny sees them kissing.',
      it: 'All’inizio Penelope e Percy tengono segreto il loro amore, finché Ginny non li vede baciarsi.',
    },
  },
  penelopeHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl attacked with her', it: 'Ragazza aggredita con lei' },
    summary: {
      en: 'Penelope and Hermione are found petrified together near the library, with a mirror.',
      it: 'Penelope e Hermione vengono trovate pietrificate insieme vicino alla biblioteca, con uno specchio.',
    },
  },
} satisfies Record<string, Relationship>

const links = studentLinks

export const studentRelationships = {
  'lee-jordan': [
    { ...NOT_SHOWN, chapter: 6, value: [links.leeFred, links.leeGeorge] },
    {
      ...NOT_SHOWN,
      chapter: 11,
      value: [
        links.leeFred,
        links.leeGeorge,
        links.leeHarry,
        links.leeMcgonagall,
      ],
    },
  ],
  'seamus-finnigan': [
    { ...NOT_SHOWN, chapter: 7, value: [links.seamusNick] },
    { ...NOT_SHOWN, chapter: 11, value: [links.seamusDean, links.seamusNick] },
  ],
  'lavender-brown': [
    { ...NOT_SHOWN, chapter: 10, value: [links.lavenderParvati] },
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.lavenderParvati, links.lavenderLockhart],
    },
  ],
  'hannah-abbott': [
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.hannahErnie, links.hannahHarry, links.hannahJustin],
    },
    {
      ...NOT_SHOWN,
      chapter: 32,
      value: [links.hannahErnie, links.hannahHarrySorry, links.hannahJustin],
    },
  ],
  'justin-finch-fletchley': [
    { ...NOT_SHOWN, chapter: 23, value: [links.justinHarry] },
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.justinHarrySnake, links.justinErnie, links.justinNick],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      film: 2,
      value: [links.justinHarrySnake, links.justinNick, links.justinMonster],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      value: [links.justinHarrySorry, links.justinNick, links.justinMonster],
    },
  ],
  'terry-boot': [{ ...NOT_SHOWN, chapter: 28, value: [links.terryLockhart] }],
  'millicent-bulstrode': [
    { ...NOT_SHOWN, chapter: 28, value: [links.millicentHermione] },
    {
      ...NOT_SHOWN,
      chapter: 29,
      film: 2,
      value: [links.millicentHermioneHair],
    },
  ],
  'oliver-wood': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [links.woodHarry, links.woodMcgonagall],
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: [links.woodHarryTeach, links.woodMcgonagall, links.woodFlint],
    },
  ],
  'parvati-patil': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [links.parvatiNeville, links.parvatiPansy],
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      value: [links.parvatiNeville, links.parvatiPansy, links.parvatiLavender],
    },
  ],
  'pansy-parkinson': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [links.pansyParvati, links.pansyNeville],
    },
  ],
  'dean-thomas': [
    {
      ...NOT_SHOWN,
      chapter: 11,
      value: [links.deanSeamus, links.deanRon, links.deanHarry],
    },
  ],
  'angelina-johnson': [
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: [links.angelinaWood, links.angelinaAlicia, links.angelinaKatie],
    },
  ],
  'alicia-spinnet': [
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: [links.aliciaWood, links.aliciaAngelina, links.aliciaKatie],
    },
    {
      ...NOT_SHOWN,
      chapter: 24,
      value: [
        links.aliciaWood,
        links.aliciaAngelina,
        links.aliciaKatie,
        links.aliciaDraco,
      ],
    },
  ],
  'katie-bell': [
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: [links.katieWood, links.katieAngelina, links.katieAlicia],
    },
  ],
  'marcus-flint': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: [links.flintWood] },
    {
      ...NOT_SHOWN,
      chapter: 24,
      film: 2,
      value: [links.flintWood, links.flintDraco, links.flintLucius],
    },
  ],
  'adrian-pucey': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: [links.puceyFlint] },
  ],
  'bletchley': [
    {
      ...NOT_SHOWN,
      chapter: 11,
      value: [links.bletchleyFlint, links.bletchleyAngelina],
    },
  ],
  'colin-creevey': [
    { ...NOT_SHOWN, chapter: 23, value: [links.colinHarry, links.colinDraco] },
    {
      ...NOT_SHOWN,
      chapter: 27,
      value: [links.colinHarryPetrified, links.colinDraco],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      film: 2,
      value: [links.colinHarryPetrified, links.colinMonster],
    },
  ],
  'ernie-macmillan': [
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.ernieHarry, links.ernieJustin, links.ernieHannah],
    },
    {
      ...NOT_SHOWN,
      chapter: 32,
      value: [links.ernieHarrySorry, links.ernieJustin, links.ernieHannah],
    },
  ],
  'miss-fawcett': [
    { ...NOT_SHOWN, chapter: 28, value: [links.fawcettLockhart] },
  ],
  'olive-hornby': [
    { ...NOT_SHOWN, chapter: 33, film: 2, value: [links.oliveMyrtle] },
  ],
  'penelope-clearwater': [
    {
      ...NOT_SHOWN,
      chapter: 35,
      value: [links.penelopePercy, links.penelopeHermione],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
