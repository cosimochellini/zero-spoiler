import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of Hogwarts’ staff, ghosts and founders.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const hogwartsLinks = {
  // sorting-hat
  hatHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student it puts in Gryffindor',
      it: 'Studente che assegna a Grifondoro',
    },
    summary: {
      en: 'The Hat puts Harry in Gryffindor.',
      it: 'Il Cappello assegna Harry a Grifondoro.',
    },
  },
  hatHarrySlytherin: {
    character: 'harry-potter',
    type: { en: 'Student it hesitates over', it: 'Studente su cui esita' },
    summary: {
      en: 'The Hat thinks of Slytherin for Harry. He asks it not to, and it puts him in Gryffindor.',
      it: 'Il Cappello pensa a Serpeverde per Harry. Lui gli chiede di no, e il Cappello lo assegna a Grifondoro.',
    },
  },
  hatHarrySword: {
    character: 'harry-potter',
    type: { en: 'Boy it gives a sword', it: 'Ragazzo a cui dà una spada' },
    summary: {
      en: 'The Hat first thought of Slytherin for Harry, then put him in Gryffindor. In the Chamber of Secrets it gives him a sword.',
      it: 'Il Cappello aveva pensato a Serpeverde per Harry, poi lo ha assegnato a Grifondoro. Nella Camera dei Segreti gli dà una spada.',
    },
  },
  hatDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who keeps it', it: 'Preside che lo custodisce' },
    summary: {
      en: 'Between one Sorting and the next, the Hat stays in Dumbledore’s office.',
      it: 'Tra uno Smistamento e l’altro il Cappello sta nell’ufficio di Silente.',
    },
  },
  hatFawkes: {
    character: 'fawkes',
    type: { en: 'Phoenix that carries it', it: 'Fenice che lo porta' },
    summary: {
      en: 'Fawkes brings the Hat to Harry in the Chamber of Secrets.',
      it: 'Fanny porta il Cappello a Harry nella Camera dei Segreti.',
    },
  },
  // fat-lady
  fatLadyPercy: {
    character: 'percy-weasley',
    type: {
      en: 'Student who gives her the password',
      it: 'Studente che le dice la parola d’ordine',
    },
    summary: {
      en: 'On the first evening Percy gives the Fat Lady the password, and she lets the new students in.',
      it: 'La prima sera Percy dice alla Signora Grassa la parola d’ordine, e lei fa entrare i nuovi studenti.',
    },
  },
  fatLadyNeville: {
    character: 'neville-longbottom',
    type: { en: 'Student left outside', it: 'Studente rimasto fuori' },
    summary: {
      en: 'Neville forgets the password, and the Fat Lady does not let him in.',
      it: 'Neville dimentica la parola d’ordine, e la Signora Grassa non lo fa entrare.',
    },
  },
  // madam-hooch
  hoochNeville: {
    character: 'neville-longbottom',
    type: { en: 'Student who falls', it: 'Studente che cade' },
    summary: {
      en: 'Neville falls off his broom in the first flying lesson, and Madam Hooch takes him to the hospital wing.',
      it: 'Neville cade dalla scopa alla prima lezione di volo, e Madama Bumb lo porta in infermeria.',
    },
  },
  hoochHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student who does not listen',
      it: 'Studente che non la ascolta',
    },
    summary: {
      en: 'Madam Hooch tells the class to stay on the ground while she is away. Harry goes up after Draco all the same.',
      it: 'Madama Bumb dice alla classe di restare a terra mentre lei non c’è. Harry si alza in volo lo stesso, dietro a Draco.',
    },
  },
  // nearly-headless-nick
  nickHarry: {
    character: 'harry-potter',
    type: { en: 'Student of his house', it: 'Studente della sua casa' },
    summary: {
      en: 'Nick is the ghost of Gryffindor, and meets Harry at the first feast.',
      it: 'Nick è il fantasma di Grifondoro, e conosce Harry al primo banchetto.',
    },
  },
  nickFriar: {
    character: 'fat-friar',
    type: { en: 'Ghost he argues with', it: 'Fantasma con cui discute' },
    summary: {
      en: 'The Fat Friar wants to give Peeves another chance. Nick thinks he has had too many already.',
      it: 'Il Frate Grasso vuole dare a Pix un’altra possibilità. Nick pensa che ne abbia già avute troppe.',
    },
  },
  nickHarryParty: {
    character: 'harry-potter',
    type: { en: 'Guest at his party', it: 'Ospite alla sua festa' },
    summary: {
      en: 'Nick gets Harry out of trouble with Filch. In return Harry goes to the party for the anniversary of Nick’s death.',
      it: 'Nick toglie Harry dai guai con Gazza. In cambio Harry va alla festa per l’anniversario della morte di Nick.',
    },
  },
  nickPodmore: {
    character: 'patrick-delaney-podmore',
    type: { en: 'Ghost who turns him down', it: 'Fantasma che lo rifiuta' },
    summary: {
      en: 'Sir Patrick does not let Nick join the Headless Hunt, because his head is not completely cut off.',
      it: 'Sir Patrick non ammette Nick alla Caccia dei Senzatesta, perché la sua testa non è staccata del tutto.',
    },
  },
  nickHarryFinds: {
    character: 'harry-potter',
    type: { en: 'Student who finds him', it: 'Studente che lo trova' },
    summary: {
      en: 'Harry finds Nick petrified in a corridor, beside Justin.',
      it: 'Harry trova Nick pietrificato in un corridoio, accanto a Justin.',
    },
  },
  nickJustin: {
    character: 'justin-finch-fletchley',
    type: { en: 'Student attacked with him', it: 'Studente aggredito con lui' },
    summary: {
      en: 'Nick and Justin are found petrified in the same corridor.',
      it: 'Nick e Justin vengono trovati pietrificati nello stesso corridoio.',
    },
  },
  nickMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster that petrifies him', it: 'Mostro che lo pietrifica' },
    summary: {
      en: 'The Basilisk looks straight at Nick. He is already a ghost, so he cannot die again.',
      it: 'Il Basilisco guarda Nick negli occhi. Lui è già un fantasma, quindi non può morire di nuovo.',
    },
  },
  // bloody-baron
  baronPeeves: {
    character: 'peeves',
    type: {
      en: 'Poltergeist who fears him',
      it: 'Poltergeist che ha paura di lui',
    },
    summary: {
      en: 'The Bloody Baron is the only ghost Peeves obeys.',
      it: 'Il Barone Sanguinario è l’unico fantasma a cui Pix ubbidisce.',
    },
  },
  baronNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost of another house', it: 'Fantasma di un’altra casa' },
    summary: {
      en: 'The Baron is the ghost of Slytherin, and Nick of Gryffindor. Nick does not know why the Baron is covered in blood.',
      it: 'Il Barone è il fantasma di Serpeverde e Nick di Grifondoro. Nick non sa perché il Barone sia coperto di sangue.',
    },
  },
  // fat-friar
  friarPeeves: {
    character: 'peeves',
    type: {
      en: 'Poltergeist he wants to forgive',
      it: 'Poltergeist che vuole perdonare',
    },
    summary: {
      en: 'The Fat Friar thinks that Peeves deserves another chance.',
      it: 'Il Frate Grasso pensa che Pix meriti un’altra possibilità.',
    },
  },
  friarNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost he argues with', it: 'Fantasma con cui discute' },
    summary: {
      en: 'Nick does not agree with him about Peeves.',
      it: 'Nick non è d’accordo con lui su Pix.',
    },
  },
  // madam-pomfrey
  pomfreyNeville: {
    character: 'neville-longbottom',
    type: { en: 'Student she heals', it: 'Studente che cura' },
    summary: {
      en: 'Madam Pomfrey mends Neville’s broken wrist in about a minute.',
      it: 'Madama Chips guarisce il polso rotto di Neville in circa un minuto.',
    },
  },
  pomfreyHarry: {
    character: 'harry-potter',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'Madam Pomfrey looks after Harry when he comes back from his meeting with Quirrell and Voldemort.',
      it: 'Madama Chips si prende cura di Harry dopo il suo scontro con Raptor e Voldemort.',
    },
  },
  pomfreyHarryBones: {
    character: 'harry-potter',
    type: {
      en: 'Patient whose bones she grows back',
      it: 'Paziente a cui fa ricrescere le ossa',
    },
    summary: {
      en: 'Lockhart makes the bones of Harry’s arm disappear. Madam Pomfrey gives him a potion to grow them back.',
      it: 'Allock fa sparire le ossa del braccio di Harry. Madama Chips gli dà una pozione per farle ricrescere.',
    },
  },
  pomfreyHermione: {
    character: 'hermione-granger',
    type: { en: 'Patient', it: 'Paziente' },
    summary: {
      en: 'A potion goes wrong and gives Hermione the face of a cat. She has to stay in the hospital wing.',
      it: 'Una pozione va storta e dà a Hermione la faccia di un gatto. Deve restare in infermeria.',
    },
  },
  // professor-sprout
  sproutHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Student who knows the answer',
      it: 'Studentessa che sa la risposta',
    },
    summary: {
      en: 'In a lesson Hermione explains what Mandrakes are for, and Professor Sprout gives Gryffindor points.',
      it: 'A lezione Hermione spiega a cosa servono le mandragole, e la professoressa Sprite dà dei punti a Grifondoro.',
    },
  },
  sproutNorris: {
    character: 'mrs-norris',
    type: {
      en: 'Cat her plants can cure',
      it: 'Gatta che le sue piante possono guarire',
    },
    summary: {
      en: 'When Mrs Norris is petrified, Professor Sprout grows the Mandrakes needed to cure her.',
      it: 'Quando Mrs Purr viene pietrificata, la professoressa Sprite coltiva le mandragole che servono a guarirla.',
    },
  },
  // patrick-delaney-podmore
  podmoreNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost he does not let in', it: 'Fantasma che non ammette' },
    summary: {
      en: 'Sir Patrick leads the Headless Hunt and turns Nick down. Then he comes to Nick’s party and steals the show.',
      it: 'Sir Patrick guida la Caccia dei Senzatesta e non ammette Nick. Poi va alla sua festa e gli ruba la scena.',
    },
  },
  // wailing-widow
  widowNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost who invites her', it: 'Fantasma che la invita' },
    summary: {
      en: 'The Wailing Widow comes all the way from Kent for Nick’s party.',
      it: 'La Vedova Velata viene fin dal Kent per la festa di Nick.',
    },
  },
  // moaning-myrtle
  myrtlePeeves: {
    character: 'peeves',
    type: {
      en: 'Poltergeist who teases her',
      it: 'Poltergeist che la prende in giro',
    },
    summary: {
      en: 'Peeves makes fun of Myrtle at Nick’s party, until she runs away in tears.',
      it: 'Pix prende in giro Mirtilla alla festa di Nick, finché lei non scappa in lacrime.',
    },
  },
  myrtleHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who makes a potion in her bathroom',
      it: 'Ragazza che prepara una pozione nel suo bagno',
    },
    summary: {
      en: 'Hermione, Harry and Ron make a forbidden potion in Myrtle’s bathroom, because nobody goes there.',
      it: 'Hermione, Harry e Ron preparano una pozione proibita nel bagno di Mirtilla, perché non ci va nessuno.',
    },
  },
  myrtleHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who asks how she died',
      it: 'Ragazzo che le chiede come è morta',
    },
    summary: {
      en: 'Myrtle tells Harry that she died in that bathroom, after seeing two big yellow eyes.',
      it: 'Mirtilla racconta a Harry di essere morta in quel bagno, dopo aver visto due grandi occhi gialli.',
    },
  },
  myrtleOlive: {
    character: 'olive-hornby',
    type: { en: 'Girl who teased her', it: 'Ragazza che la prendeva in giro' },
    summary: {
      en: 'Myrtle was hiding in the bathroom because Olive Hornby had made fun of her glasses.',
      it: 'Mirtilla si era nascosta nel bagno perché Olive Hornby l’aveva presa in giro per i suoi occhiali.',
    },
  },
  myrtleMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster that killed her', it: 'Mostro che l’ha uccisa' },
    summary: {
      en: 'The Basilisk killed Myrtle with a look, fifty years ago.',
      it: 'Il Basilisco ha ucciso Mirtilla con uno sguardo, cinquant’anni fa.',
    },
  },
  myrtleRiddle: {
    character: 'tom-riddle',
    type: {
      en: 'Boy who let the monster out',
      it: 'Ragazzo che ha liberato il mostro',
    },
    summary: {
      en: 'Riddle had opened the Chamber of Secrets when the Basilisk killed Myrtle.',
      it: 'Era stato Riddle ad aprire la Camera dei Segreti quando il Basilisco uccise Mirtilla.',
    },
  },
  // professor-binns
  binnsHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Student who asks about the Chamber',
      it: 'Studentessa che chiede della Camera',
    },
    summary: {
      en: 'Hermione asks Professor Binns about the Chamber of Secrets in the middle of a lesson. He tells the legend, but does not believe it.',
      it: 'Hermione chiede al professor Rüf della Camera dei Segreti nel mezzo di una lezione. Lui racconta la leggenda, ma non ci crede.',
    },
  },
  binnsSlytherin: {
    character: 'salazar-slytherin',
    type: {
      en: 'Founder he tells the class about',
      it: 'Fondatore di cui parla alla classe',
    },
    summary: {
      en: 'Professor Binns tells the class how Slytherin quarrelled with the other founders and left.',
      it: 'Il professor Rüf racconta alla classe come Serpeverde litigò con gli altri fondatori e se ne andò.',
    },
  },
  // godric-gryffindor
  gryffindorSlytherin: {
    character: 'salazar-slytherin',
    type: { en: 'Founder he quarrels with', it: 'Fondatore con cui litiga' },
    summary: {
      en: 'Slytherin wants only students from families of wizards. The other founders do not agree, and he leaves the school.',
      it: 'Serpeverde vuole solo studenti di famiglie di maghi. Gli altri fondatori non sono d’accordo, e lui lascia la scuola.',
    },
  },
  gryffindorHufflepuff: {
    character: 'helga-hufflepuff',
    type: { en: 'Founder with him', it: 'Fondatrice con lui' },
    summary: {
      en: 'Gryffindor and Hufflepuff found Hogwarts with two others.',
      it: 'Grifondoro e Tassorosso fondano Hogwarts insieme ad altri due.',
    },
  },
  gryffindorRavenclaw: {
    character: 'rowena-ravenclaw',
    type: { en: 'Founder with him', it: 'Fondatrice con lui' },
    summary: {
      en: 'Gryffindor and Ravenclaw found Hogwarts with two others.',
      it: 'Grifondoro e Corvonero fondano Hogwarts insieme ad altri due.',
    },
  },
  gryffindorHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who finds his sword',
      it: 'Ragazzo che trova la sua spada',
    },
    summary: {
      en: 'The sword that Harry pulls out of the Sorting Hat has Gryffindor’s name on it.',
      it: 'La spada che Harry tira fuori dal Cappello Parlante porta il nome di Grifondoro.',
    },
  },
  // helga-hufflepuff
  hufflepuffSlytherin: {
    character: 'salazar-slytherin',
    type: { en: 'Founder she quarrels with', it: 'Fondatore con cui litiga' },
    summary: {
      en: 'Slytherin wants only students from families of wizards. The other founders do not agree, and he leaves the school.',
      it: 'Serpeverde vuole solo studenti di famiglie di maghi. Gli altri fondatori non sono d’accordo, e lui lascia la scuola.',
    },
  },
  hufflepuffGryffindor: {
    character: 'godric-gryffindor',
    type: { en: 'Founder with her', it: 'Fondatore con lei' },
    summary: {
      en: 'Hufflepuff and Gryffindor found Hogwarts with two others.',
      it: 'Tassorosso e Grifondoro fondano Hogwarts insieme ad altri due.',
    },
  },
  hufflepuffRavenclaw: {
    character: 'rowena-ravenclaw',
    type: { en: 'Founder with her', it: 'Fondatrice con lei' },
    summary: {
      en: 'Hufflepuff and Ravenclaw found Hogwarts with two others.',
      it: 'Tassorosso e Corvonero fondano Hogwarts insieme ad altri due.',
    },
  },
  // rowena-ravenclaw
  ravenclawSlytherin: {
    character: 'salazar-slytherin',
    type: { en: 'Founder she quarrels with', it: 'Fondatore con cui litiga' },
    summary: {
      en: 'Slytherin wants only students from families of wizards. The other founders do not agree, and he leaves the school.',
      it: 'Serpeverde vuole solo studenti di famiglie di maghi. Gli altri fondatori non sono d’accordo, e lui lascia la scuola.',
    },
  },
  ravenclawGryffindor: {
    character: 'godric-gryffindor',
    type: { en: 'Founder with her', it: 'Fondatore con lei' },
    summary: {
      en: 'Ravenclaw and Gryffindor found Hogwarts with two others.',
      it: 'Corvonero e Grifondoro fondano Hogwarts insieme ad altri due.',
    },
  },
  ravenclawHufflepuff: {
    character: 'helga-hufflepuff',
    type: { en: 'Founder with her', it: 'Fondatrice con lei' },
    summary: {
      en: 'Ravenclaw and Hufflepuff found Hogwarts with two others.',
      it: 'Corvonero e Tassorosso fondano Hogwarts insieme ad altri due.',
    },
  },
  // salazar-slytherin
  slytherinGryffindor: {
    character: 'godric-gryffindor',
    type: { en: 'Founder he quarrels with', it: 'Fondatore con cui litiga' },
    summary: {
      en: 'Slytherin and Gryffindor do not agree on which students to teach. Slytherin leaves the school.',
      it: 'Serpeverde e Grifondoro non sono d’accordo su quali studenti accogliere. Serpeverde lascia la scuola.',
    },
  },
  slytherinHufflepuff: {
    character: 'helga-hufflepuff',
    type: { en: 'Founder he quarrels with', it: 'Fondatrice con cui litiga' },
    summary: {
      en: 'Hufflepuff does not want to teach only students from families of wizards, as Slytherin does.',
      it: 'Tassorosso non vuole accogliere solo studenti di famiglie di maghi, come vorrebbe Serpeverde.',
    },
  },
  slytherinRavenclaw: {
    character: 'rowena-ravenclaw',
    type: { en: 'Founder he quarrels with', it: 'Fondatrice con cui litiga' },
    summary: {
      en: 'Ravenclaw does not want to teach only students from families of wizards, as Slytherin does.',
      it: 'Corvonero non vuole accogliere solo studenti di famiglie di maghi, come vorrebbe Serpeverde.',
    },
  },
  slytherinMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster he leaves behind', it: 'Mostro che si lascia dietro' },
    summary: {
      en: 'Slytherin leaves a Basilisk in the Chamber of Secrets, for his heir to use.',
      it: 'Serpeverde lascia un Basilisco nella Camera dei Segreti, perché lo usi il suo erede.',
    },
  },
  slytherinRiddle: {
    character: 'tom-riddle',
    type: { en: 'Heir', it: 'Erede' },
    summary: {
      en: 'Tom Riddle is Slytherin’s heir, and opens the Chamber of Secrets.',
      it: 'Tom Riddle è l’erede di Serpeverde, e apre la Camera dei Segreti.',
    },
  },
  // madam-pince
  pinceHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Student with a signed note',
      it: 'Studentessa con un permesso firmato',
    },
    summary: {
      en: 'Hermione gives Madam Pince a note signed by Lockhart, to take out a book from the Restricted Section.',
      it: 'Hermione dà a Madama Pince un permesso firmato da Allock, per avere un libro del Reparto Proibito.',
    },
  },
  // professor-sinistra
  sinistraJustin: {
    character: 'justin-finch-fletchley',
    type: { en: 'Student she carries', it: 'Studente che trasporta' },
    summary: {
      en: 'Professor Sinistra helps to take the petrified Justin to the hospital wing.',
      it: 'La professoressa Sinistra aiuta a portare in infermeria Justin, pietrificato.',
    },
  },
  sinistraFlitwick: {
    character: 'flitwick',
    type: { en: 'Colleague who helps her', it: 'Collega che la aiuta' },
    summary: {
      en: 'Professor Sinistra and Flitwick carry Justin together.',
      it: 'La professoressa Sinistra e Vitious trasportano Justin insieme.',
    },
  },
  // professor-dippet
  dippetRiddle: {
    character: 'tom-riddle',
    type: { en: 'Student he cannot help', it: 'Studente che non può aiutare' },
    summary: {
      en: 'Riddle asks to stay at Hogwarts for the summer. Professor Dippet says no, because a girl has died in the attacks.',
      it: 'Riddle chiede di restare a Hogwarts per l’estate. Il professor Dippet dice di no, perché una ragazza è morta nelle aggressioni.',
    },
  },
  dippetDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Teacher at his school', it: 'Insegnante nella sua scuola' },
    summary: {
      en: 'Fifty years ago Dumbledore is a teacher, and Professor Dippet is the headmaster.',
      it: 'Cinquant’anni fa Silente è un insegnante, e il preside è il professor Dippet.',
    },
  },
  dippetHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Student he expels', it: 'Studente che espelle' },
    summary: {
      en: 'Hagrid is accused of opening the Chamber of Secrets, and is expelled while Professor Dippet is headmaster.',
      it: 'Hagrid viene accusato di aver aperto la Camera dei Segreti, ed è espulso quando il preside è il professor Dippet.',
    },
  },
} satisfies Record<string, Relationship>

const links = hogwartsLinks

export const hogwartsRelationships = {
  'sorting-hat': [
    { episode: 2, chapter: 7, source: 'episode', value: [links.hatHarry] },
    { ...NOT_SHOWN, chapter: 7, film: 1, value: [links.hatHarrySlytherin] },
    {
      ...NOT_SHOWN,
      chapter: 29,
      value: [links.hatHarrySlytherin, links.hatDumbledore],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [links.hatHarrySword, links.hatDumbledore, links.hatFawkes],
    },
  ],
  'fat-lady': [
    { ...NOT_SHOWN, chapter: 7, film: 1, value: [links.fatLadyPercy] },
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [links.fatLadyPercy, links.fatLadyNeville],
    },
  ],
  'madam-hooch': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      film: 1,
      value: [links.hoochNeville, links.hoochHarry],
    },
  ],
  'nearly-headless-nick': [
    { ...NOT_SHOWN, chapter: 7, film: 1, value: [links.nickHarry] },
    { ...NOT_SHOWN, chapter: 8, value: [links.nickHarry, links.nickFriar] },
    {
      ...NOT_SHOWN,
      chapter: 25,
      value: [links.nickHarryParty, links.nickFriar, links.nickPodmore],
    },
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.nickHarryFinds, links.nickJustin, links.nickPodmore],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      film: 2,
      value: [links.nickHarryFinds, links.nickJustin, links.nickMonster],
    },
  ],
  'bloody-baron': [
    { ...NOT_SHOWN, chapter: 7, value: [links.baronPeeves, links.baronNick] },
  ],
  'fat-friar': [
    { ...NOT_SHOWN, chapter: 7, value: [links.friarPeeves, links.friarNick] },
  ],
  'madam-pomfrey': [
    { ...NOT_SHOWN, chapter: 9, value: [links.pomfreyNeville] },
    {
      ...NOT_SHOWN,
      chapter: 17,
      value: [links.pomfreyNeville, links.pomfreyHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 27,
      value: [links.pomfreyNeville, links.pomfreyHarryBones],
    },
    {
      ...NOT_SHOWN,
      chapter: 29,
      film: 2,
      value: [links.pomfreyHarryBones, links.pomfreyHermione],
    },
  ],
  'professor-sprout': [
    { ...NOT_SHOWN, chapter: 23, value: [links.sproutHermione] },
    {
      ...NOT_SHOWN,
      chapter: 26,
      film: 2,
      value: [links.sproutHermione, links.sproutNorris],
    },
  ],
  'patrick-delaney-podmore': [
    { ...NOT_SHOWN, chapter: 25, value: [links.podmoreNick] },
  ],
  'wailing-widow': [{ ...NOT_SHOWN, chapter: 25, value: [links.widowNick] }],
  'moaning-myrtle': [
    { ...NOT_SHOWN, chapter: 25, value: [links.myrtlePeeves] },
    {
      ...NOT_SHOWN,
      chapter: 27,
      value: [links.myrtlePeeves, links.myrtleHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      value: [
        links.myrtleHarry,
        links.myrtleOlive,
        links.myrtleMonster,
        links.myrtleHermione,
        links.myrtlePeeves,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [
        links.myrtleHarry,
        links.myrtleOlive,
        links.myrtleMonster,
        links.myrtleRiddle,
        links.myrtleHermione,
      ],
    },
  ],
  'professor-binns': [
    {
      ...NOT_SHOWN,
      chapter: 26,
      value: [links.binnsHermione, links.binnsSlytherin],
    },
  ],
  'godric-gryffindor': [
    {
      ...NOT_SHOWN,
      chapter: 26,
      value: [
        links.gryffindorSlytherin,
        links.gryffindorHufflepuff,
        links.gryffindorRavenclaw,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        links.gryffindorHarry,
        links.gryffindorSlytherin,
        links.gryffindorHufflepuff,
        links.gryffindorRavenclaw,
      ],
    },
  ],
  'helga-hufflepuff': [
    {
      ...NOT_SHOWN,
      chapter: 26,
      film: 2,
      value: [
        links.hufflepuffSlytherin,
        links.hufflepuffGryffindor,
        links.hufflepuffRavenclaw,
      ],
    },
  ],
  'rowena-ravenclaw': [
    {
      ...NOT_SHOWN,
      chapter: 26,
      film: 2,
      value: [
        links.ravenclawSlytherin,
        links.ravenclawGryffindor,
        links.ravenclawHufflepuff,
      ],
    },
  ],
  'salazar-slytherin': [
    {
      ...NOT_SHOWN,
      chapter: 26,
      value: [
        links.slytherinGryffindor,
        links.slytherinHufflepuff,
        links.slytherinRavenclaw,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      value: [
        links.slytherinGryffindor,
        links.slytherinHufflepuff,
        links.slytherinRavenclaw,
        links.slytherinMonster,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [
        links.slytherinGryffindor,
        links.slytherinHufflepuff,
        links.slytherinRavenclaw,
        links.slytherinMonster,
        links.slytherinRiddle,
      ],
    },
  ],
  'madam-pince': [{ ...NOT_SHOWN, chapter: 27, value: [links.pinceHermione] }],
  'professor-sinistra': [
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.sinistraJustin, links.sinistraFlitwick],
    },
  ],
  'professor-dippet': [
    {
      ...NOT_SHOWN,
      chapter: 30,
      value: [links.dippetRiddle, links.dippetDumbledore, links.dippetHagrid],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
