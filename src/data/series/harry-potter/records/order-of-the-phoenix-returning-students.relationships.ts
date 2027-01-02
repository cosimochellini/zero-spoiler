import type { Relationship, Timeline } from '~/data/types'

import { studentLinks as students } from './chamber-of-secrets-students.relationships'
import { gobletLaterLinks as gobletLater } from './goblet-of-fire-returning-later.relationships'
import { azkabanSecondLinks as azkabanSecond } from './prisoner-of-azkaban-returning-second.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the fifth story adds to the cards of the first story’s students.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixStudentsLinks = {
  angelinaHarryBanned5: {
    character: 'harry-potter',
    type: { en: 'Seeker she loses', it: 'Cercatore che perde' },
    summary: {
      en: 'Angelina is the captain of Gryffindor. After the match against Slytherin Umbridge bans Harry from playing, and Angelina has to find another Seeker.',
      it: 'Angelina è la capitana di Grifondoro. Dopo la partita contro Serpeverde la Umbridge vieta a Harry di giocare, e Angelina deve trovare un altro Cercatore.',
    },
  },
  leeGeorgeUntil5: {
    character: 'george-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Lee is a friend of the twins. He is at Hogwarts with them until the day they fly away on their brooms.',
      it: 'Lee è amico dei gemelli. Frequenta Hogwarts con loro fino al giorno in cui volano via sulle scope.',
    },
  },
  leeFredUntil5: {
    character: 'fred-weasley',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Lee is a friend of the twins. He is at Hogwarts with them until the day they fly away on their brooms.',
      it: 'Lee è amico dei gemelli. Frequenta Hogwarts con loro fino al giorno in cui volano via sulle scope.',
    },
  },
  // pansy-parkinson
  pansyDracoPrefect5: {
    character: 'draco-malfoy',
    type: { en: 'Prefect with her', it: 'Prefetto insieme a lei' },
    summary: {
      en: 'Pansy and Draco are chosen as prefects of Slytherin in the same year.',
      it: 'Pansy e Draco vengono scelti come prefetti di Serpeverde nello stesso anno.',
    },
  },
  pansyRonSong5: {
    character: 'ron-weasley',
    type: {
      en: 'Keeper she sings about',
      it: 'Portiere contro cui fa cantare',
    },
    summary: {
      en: 'The Slytherins have a song that makes fun of Ron. Pansy conducts them from the stands.',
      it: 'I Serpeverde hanno una canzone che prende in giro Ron. Pansy li dirige dagli spalti.',
    },
  },
  pansyHagridLesson5: {
    character: 'rubeus-hagrid',
    type: { en: 'Teacher she runs down', it: 'Insegnante che denigra' },
    summary: {
      en: 'Umbridge asks the class about Hagrid. Pansy says with a giggle that she cannot understand him when he speaks.',
      it: 'La Umbridge fa domande alla classe su Hagrid. Pansy dice ridacchiando che non lo capisce quando parla.',
    },
  },
  pansyUmbridgeList5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher she brings proof to',
      it: 'Insegnante a cui porta una prova',
    },
    summary: {
      en: 'Umbridge surprises Harry’s secret group. Pansy finds the list with all the names, and brings it to her.',
      it: 'La Umbridge sorprende il gruppo segreto di Harry. Pansy trova la lista con tutti i nomi, e gliela porta.',
    },
  },
  // bletchley
  bletchleyAliciaJinx5: {
    character: 'alicia-spinnet',
    type: {
      en: 'Player he puts a jinx on',
      it: 'Giocatrice a cui fa una fattura',
    },
    summary: {
      en: 'Before the match Bletchley jinxes Alicia from behind. Her eyebrows grow until they cover her eyes.',
      it: 'Prima della partita Bletchley colpisce Alicia alle spalle con una fattura. Le sopracciglia le crescono fino a coprirle gli occhi.',
    },
  },
  bletchleySnape5: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who will not punish him',
      it: 'Insegnante che non lo punisce',
    },
    summary: {
      en: 'Fourteen people saw Bletchley jinx Alicia. Snape does not listen to them, and lets him off.',
      it: 'Quattordici persone hanno visto Bletchley fare la fattura ad Alicia. Piton non le ascolta, e non lo punisce.',
    },
  },
  // millicent-bulstrode
  millicentUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress she agrees to help',
      it: 'Preside al cui servizio si mette',
    },
    summary: {
      en: 'When Umbridge is in charge, Millicent belongs to the group of students who help her to keep order.',
      it: 'Quando comanda la Umbridge, Millicent fa parte del gruppo di studenti che la aiutano a tenere l’ordine.',
    },
  },
  millicentHermioneHolds5: {
    character: 'hermione-granger',
    type: {
      en: 'Girl she pins to the wall',
      it: 'Ragazza che blocca contro il muro',
    },
    summary: {
      en: 'Umbridge catches Harry and his friends in her office. Millicent holds Hermione against the wall.',
      it: 'La Umbridge sorprende Harry e i suoi amici nel suo ufficio. Millicent blocca Hermione contro il muro.',
    },
  },
  // angelina-johnson
  angelinaHarryDetention5: {
    character: 'harry-potter',
    type: {
      en: 'Seeker who keeps missing training',
      it: 'Cercatore che salta gli allenamenti',
    },
    summary: {
      en: 'Angelina is the new captain of Gryffindor. She is furious with Harry, because his detentions make him miss the trials and training.',
      it: 'Angelina è la nuova capitana di Grifondoro. È furiosa con Harry, perché le punizioni gli fanno saltare provini e allenamenti.',
    },
  },
  angelinaRonKeeper5: {
    character: 'ron-weasley',
    type: { en: 'Keeper she chooses', it: 'Portiere che sceglie' },
    summary: {
      en: 'Angelina tries out several players, and picks Ron. He was not the best, but the others had problems.',
      it: 'Angelina prova diversi giocatori, e sceglie Ron. Non era il migliore, ma gli altri davano problemi.',
    },
  },
  angelinaUmbridgeTeam5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who ruins her team',
      it: 'Ispettrice che le rovina la squadra',
    },
    summary: {
      en: 'Umbridge bans Harry, Fred and George from playing. Angelina has to find three new players.',
      it: 'La Umbridge vieta di giocare a Harry, Fred e George. Angelina deve trovare tre giocatori nuovi.',
    },
  },
  angelinaGinnySeeker5: {
    character: 'ginny-weasley',
    type: { en: 'New Seeker', it: 'Nuova Cercatrice' },
    summary: {
      en: 'Angelina loses Harry as Seeker, and takes Ginny in his place. At the end of the year they win the Cup.',
      it: 'Angelina perde Harry come Cercatore, e prende Ginny al suo posto. A fine anno vincono la Coppa.',
    },
  },
  // katie-bell
  katieRonNosebleed5: {
    character: 'ron-weasley',
    type: {
      en: 'Keeper who hits her with the ball',
      it: 'Portiere che la colpisce con la palla',
    },
    summary: {
      en: 'At training Ron throws the ball at Katie by mistake, and hits her in the face. Her nose starts to bleed.',
      it: 'All’allenamento Ron per sbaglio tira la palla in faccia a Katie. Le esce il sangue dal naso.',
    },
  },
  katieFredSweet5: {
    character: 'fred-weasley',
    type: { en: 'Friend who makes it worse', it: 'Amico che peggiora le cose' },
    summary: {
      en: 'Katie’s nose is bleeding, and Fred gives her something to stop it. It gets much worse, and she ends up in the hospital wing.',
      it: 'A Katie sanguina il naso, e Fred le dà qualcosa per fermare il sangue. La cosa peggiora molto, e lei finisce in infermeria.',
    },
  },
  katieHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group she joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Katie joins Harry’s secret lessons in defence against the Dark Arts.',
      it: 'Katie partecipa alle lezioni segrete di Harry in difesa contro le Arti Oscure.',
    },
  },
  // alicia-spinnet
  aliciaBletchleyJinx5: {
    character: 'bletchley',
    type: {
      en: 'Slytherin who jinxes her',
      it: 'Serpeverde che le fa una fattura',
    },
    summary: {
      en: 'Bletchley jinxes Alicia from behind in the library. Her eyebrows grow over her eyes and down to her mouth.',
      it: 'In biblioteca Bletchley colpisce Alicia alle spalle con una fattura. Le sopracciglia le crescono sugli occhi e fino alla bocca.',
    },
  },
  aliciaSnapeUnfair5: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who does not believe her',
      it: 'Insegnante che non le crede',
    },
    summary: {
      en: 'Alicia’s eyebrows grow because of a jinx. Snape says that she must have tried a charm on her own hair.',
      it: 'Le sopracciglia di Alicia crescono per una fattura. Piton dice che avrà provato un incantesimo sui propri capelli.',
    },
  },
  aliciaHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group she joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Alicia is at the first meeting of Harry’s group, and joins his secret lessons.',
      it: 'Alicia è alla prima riunione del gruppo di Harry, e si unisce alle sue lezioni segrete.',
    },
  },
  // lee-jordan
  leeUmbridgeNifflers5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress whose office he wrecks',
      it: 'Preside a cui devasta l’ufficio',
    },
    summary: {
      en: 'Lee sends Nifflers, which dig for shiny things, through Umbridge’s window. They turn her office upside down.',
      it: 'Lee fa entrare dalla finestra della Umbridge degli Snasi, che scavano in cerca di oggetti luccicanti. Le mettono sottosopra l’ufficio.',
    },
  },
  leeHagridBlamed5: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher who gets the blame for him',
      it: 'Insegnante incolpato al posto suo',
    },
    summary: {
      en: 'Lee puts the Nifflers in Umbridge’s office. She thinks that Hagrid did it, and Lee is sorry.',
      it: 'È Lee a mettere gli Snasi nell’ufficio della Umbridge. Lei pensa che sia stato Hagrid, e a Lee dispiace.',
    },
  },
  leeFredLeaves5: {
    character: 'fred-weasley',
    type: {
      en: 'Friend who leaves without him',
      it: 'Amico che se ne va senza di lui',
    },
    summary: {
      en: 'Lee helps the twins to try out their joke sweets. When they leave Hogwarts, he is sad and misses them.',
      it: 'Lee aiuta i gemelli a provare i loro dolci. Quando lasciano Hogwarts, è triste e sente la loro mancanza.',
    },
  },
  leeHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Friend whose secret group he joins',
      it: 'Amico nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Lee joins Harry’s secret lessons, with Fred and George.',
      it: 'Lee si unisce alle lezioni segrete di Harry, con Fred e George.',
    },
  },
  // dean-thomas
  deanUmbridgeLupin5: {
    character: 'dolores-umbridge',
    type: { en: 'Teacher he answers back', it: 'Insegnante a cui risponde' },
    summary: {
      en: 'Umbridge speaks badly of Lupin in class. Dean tells her that he was the best teacher they ever had.',
      it: 'La Umbridge parla male di Lupin in classe. Dean le dice che è stato il miglior insegnante che abbiano avuto.',
    },
  },
  deanHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Classmate whose secret group he joins',
      it: 'Compagno nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Dean joins Harry’s secret group, and learns to defend himself.',
      it: 'Dean entra nel gruppo segreto di Harry, e impara a difendersi.',
    },
  },
  deanSeamusSplit5: {
    character: 'seamus-finnigan',
    type: {
      en: 'Friend he disagrees with',
      it: 'Amico con cui non è d’accordo',
    },
    summary: {
      en: 'Dean joins Harry’s secret lessons. Seamus does not believe Harry and stays away, until he changes his mind in spring.',
      it: 'Dean partecipa alle lezioni segrete di Harry. Seamus non crede a Harry e non ci va, finché in primavera cambia idea.',
    },
  },
  deanGinnyChoice5: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl who says she has chosen him',
      it: 'Ragazza che dice di averlo scelto',
    },
    summary: {
      en: 'On the train home Ginny tells Ron that she has chosen Dean.',
      it: 'Sul treno di ritorno Ginny dice a Ron che ha scelto Dean.',
    },
  },
  // seamus-finnigan
  seamusHarryLiar5: {
    character: 'harry-potter',
    type: {
      en: 'Classmate he does not believe',
      it: 'Compagno a cui non crede',
    },
    summary: {
      en: 'Seamus asks Harry what happened on the night Cedric died. Harry gets angry, and Seamus says that he is mad.',
      it: 'Seamus chiede a Harry che cosa è successo la notte della morte di Cedric. Harry si arrabbia, e Seamus dice che è pazzo.',
    },
  },
  seamusMotherPaper5: {
    character: 'mrs-finnigan',
    type: {
      en: 'Mother who believes the newspaper',
      it: 'Madre che crede al giornale',
    },
    summary: {
      en: 'Mrs Finnigan does not want Seamus to go back to Hogwarts. She believes what the newspaper says about Harry and Dumbledore.',
      it: 'La signora Finnigan non vuole che Seamus torni a Hogwarts. Crede a quello che il giornale dice di Harry e di Silente.',
    },
  },
  seamusRonDefends5: {
    character: 'ron-weasley',
    type: {
      en: 'Classmate who tells him to stop',
      it: 'Compagno che gli dice di smetterla',
    },
    summary: {
      en: 'Seamus quarrels with Harry over Voldemort’s return. Ron takes Harry’s side.',
      it: 'Seamus litiga con Harry per il ritorno di Voldemort. Ron prende le parti di Harry.',
    },
  },
  seamusHarrySorry5: {
    character: 'harry-potter',
    type: {
      en: 'Classmate he apologises to',
      it: 'Compagno a cui chiede scusa',
    },
    summary: {
      en: 'At the start of the year Seamus thinks that Harry is lying. Months later he believes him, and tells him so.',
      it: 'All’inizio dell’anno Seamus pensa che Harry menta. Mesi dopo gli crede, e glielo dice.',
    },
  },
  seamusMotherInterview5: {
    character: 'mrs-finnigan',
    type: {
      en: 'Mother he sends the truth to',
      it: 'Madre a cui manda la verità',
    },
    summary: {
      en: 'When the newspaper calls Harry a liar, Mrs Finnigan believes it. Seamus reads Harry’s own story, and sends her a copy.',
      it: 'Quando il giornale dà del bugiardo a Harry, la signora Finnigan gli crede. Seamus legge la storia raccontata da Harry, e ne manda una copia alla madre.',
    },
  },
  // parvati-patil
  parvatiHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Classmate whose secret group she joins',
      it: 'Compagno nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Parvati joins Harry’s secret lessons, to practise the spells that Umbridge will not teach.',
      it: 'Calì entra nel gruppo segreto di Harry, per provare gli incantesimi che la Umbridge non insegna.',
    },
  },
  parvatiPadmaArmy5: {
    character: 'padma-patil',
    type: {
      en: 'Twin sister who joins the same group',
      it: 'Gemella che entra nello stesso gruppo',
    },
    summary: {
      en: 'Parvati and Padma both join Harry’s secret group.',
      it: 'Calì e Padma entrano tutte e due nel gruppo segreto di Harry.',
    },
  },
  parvatiTrelawneyOut5: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher she sees dismissed',
      it: 'Insegnante che vede licenziare',
    },
    summary: {
      en: 'Umbridge dismisses Parvati’s Divination teacher, and the students watch the scene.',
      it: 'La Umbridge licenzia l’insegnante di Divinazione di Calì, e gli studenti assistono alla scena.',
    },
  },
  parvatiFirenze5: {
    character: 'firenze',
    type: {
      en: 'Teacher she finds handsome',
      it: 'Insegnante che trova bello',
    },
    summary: {
      en: 'Firenze takes over the Divination lessons. Parvati likes him very much, even if he is a centaur.',
      it: 'Fiorenzo prende il posto dell’insegnante di Divinazione. A Calì piace molto, anche se è un centauro.',
    },
  },
  // lavender-brown
  lavenderHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Classmate whose secret group she joins',
      it: 'Compagno nel cui gruppo segreto entra',
    },
    summary: {
      en: 'At first Lavender thinks that Harry is lying about Voldemort. Later she joins his secret lessons.',
      it: 'All’inizio Lavanda pensa che Harry menta su Voldemort. Più tardi entra nel suo gruppo segreto.',
    },
  },
  lavenderTrelawneyFlowers5: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher she is sorry for',
      it: 'Insegnante per cui è dispiaciuta',
    },
    summary: {
      en: 'Umbridge dismisses Trelawney. Lavender and Parvati go to see her, and bring her flowers.',
      it: 'La Umbridge licenzia la Cooman. Lavanda e Calì vanno a trovarla, e le portano dei fiori.',
    },
  },
  lavenderFirenze5: {
    character: 'firenze',
    type: { en: 'New teacher she likes', it: 'Nuovo insegnante che le piace' },
    summary: {
      en: 'Firenze teaches Divination in Trelawney’s place. Lavender looks at him with great interest.',
      it: 'Fiorenzo insegna Divinazione al posto della Cooman. Lavanda lo guarda con grande interesse.',
    },
  },
  // hannah-abbott
  hannahErniePrefect5: {
    character: 'ernie-macmillan',
    type: { en: 'Prefect with her', it: 'Prefetto insieme a lei' },
    summary: {
      en: 'Hannah and Ernie are chosen as prefects of Hufflepuff.',
      it: 'Hannah ed Ernie vengono scelti come prefetti di Tassorosso.',
    },
  },
  hannahHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group she joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Hannah joins Harry’s secret lessons in defence against the Dark Arts.',
      it: 'Hannah partecipa alle lezioni segrete di Harry in difesa contro le Arti Oscure.',
    },
  },
  hannahPomfreyCalms5: {
    character: 'madam-pomfrey',
    type: { en: 'Nurse who calms her down', it: 'Infermiera che la calma' },
    summary: {
      en: 'Before the exams Hannah bursts into tears in class. Madam Pomfrey gives her a potion to calm her.',
      it: 'Prima degli esami Hannah scoppia a piangere in classe. Madama Chips le dà una pozione per calmarla.',
    },
  },
  // justin-finch-fletchley
  justinHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group he joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Justin joins Harry’s secret lessons, with his friends from Hufflepuff.',
      it: 'Justin partecipa alle lezioni segrete di Harry, con i suoi amici di Tassorosso.',
    },
  },
  justinLunaPractice5: {
    character: 'luna-lovegood',
    type: { en: 'Girl he practises with', it: 'Ragazza con cui si esercita' },
    summary: {
      en: 'At the first secret lesson Justin practises with Luna. Her spells do all sorts of things to him.',
      it: 'Alla prima lezione segreta Justin si esercita con Luna. Gli incantesimi di lei gli fanno di tutto.',
    },
  },
  // susan-bones
  susanAunt5: {
    character: 'amelia-bones',
    type: { en: 'Aunt', it: 'Zia' },
    summary: {
      en: 'Susan’s aunt Amelia was one of the judges at Harry’s hearing. Susan has heard from her that Harry can cast a Patronus.',
      it: 'La zia di Susan, Amelia, era tra i giudici all’udienza di Harry. Susan ha saputo da lei che Harry sa evocare un Patronus.',
    },
  },
  susanHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose secret group she joins',
      it: 'Studente nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Susan is at the first meeting of Harry’s group, and joins his secret lessons.',
      it: 'Susan è alla prima riunione del gruppo di Harry, e si unisce alle sue lezioni segrete.',
    },
  },
  susanErnie5: {
    character: 'ernie-macmillan',
    type: { en: 'Friend from the same house', it: 'Amico della stessa Casa' },
    summary: {
      en: 'Susan, Ernie, Hannah and Justin are all in Hufflepuff. They join Harry’s group together.',
      it: 'Susan, Ernie, Hannah e Justin sono tutti di Tassorosso. Entrano insieme nel gruppo di Harry.',
    },
  },
  // terry-boot
  terryHarrySword5: {
    character: 'harry-potter',
    type: {
      en: 'Student he asks about a monster',
      it: 'Studente a cui chiede di un mostro',
    },
    summary: {
      en: 'Terry has heard from a portrait that Harry killed a Basilisk with a sword. He asks him about it in front of everyone, and joins his group.',
      it: 'Terry ha saputo da un ritratto che Harry ha ucciso un Basilisco con una spada. Glielo chiede davanti a tutti, ed entra nel suo gruppo.',
    },
  },
  terryHermioneCoins5: {
    character: 'hermione-granger',
    type: {
      en: 'Girl whose magic impresses him',
      it: 'Ragazza la cui magia lo colpisce',
    },
    summary: {
      en: 'Hermione puts a difficult charm on coins, to call the group together. Terry thinks that she should have been in Ravenclaw.',
      it: 'Hermione fa un incantesimo difficile su delle monete, per convocare il gruppo. Terry pensa che avrebbe dovuto essere a Corvonero.',
    },
  },
  terryAnthony5: {
    character: 'anthony-goldstein',
    type: { en: 'Friend from the same house', it: 'Amico della stessa Casa' },
    summary: {
      en: 'Terry and Anthony Goldstein are both in Ravenclaw. They go to the first meeting of Harry’s group together.',
      it: 'Terry e Anthony Goldstein sono tutti e due di Corvonero. Vanno insieme alla prima riunione del gruppo di Harry.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixStudentsLinks

export const phoenixReturningStudentRelationships = {
  'pansy-parkinson': [
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.pansyRonSong5,
        links.pansyHagridLesson5,
        links.pansyDracoPrefect5,
        gobletLater.pansyHermione4,
        students.pansyNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.pansyUmbridgeList5,
        links.pansyRonSong5,
        links.pansyHagridLesson5,
        links.pansyDracoPrefect5,
        gobletLater.pansyHermione4,
      ],
    },
  ],
  'bletchley': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.bletchleyAliciaJinx5,
        links.bletchleySnape5,
        students.bletchleyAngelina,
      ],
    },
  ],
  'millicent-bulstrode': [
    {
      ...NOT_SHOWN,
      chapter: 126,
      value: [links.millicentHermioneHolds5, links.millicentUmbridge5],
    },
  ],
  'angelina-johnson': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.angelinaHarryDetention5,
        links.angelinaRonKeeper5,
        gobletLater.angelinaFred4,
        students.angelinaAlicia,
        students.angelinaKatie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.angelinaUmbridgeTeam5,
        links.angelinaHarryBanned5,
        links.angelinaRonKeeper5,
        students.angelinaAlicia,
        students.angelinaKatie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.angelinaGinnySeeker5,
        links.angelinaUmbridgeTeam5,
        links.angelinaRonKeeper5,
        students.angelinaAlicia,
        students.angelinaKatie,
      ],
    },
  ],
  'katie-bell': [
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.katieRonNosebleed5,
        links.katieFredSweet5,
        students.katieAngelina,
        students.katieAlicia,
        azkabanSecond.katieMontague,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.katieHarryArmy5,
        links.katieRonNosebleed5,
        links.katieFredSweet5,
        students.katieAngelina,
        students.katieAlicia,
      ],
    },
  ],
  'alicia-spinnet': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.aliciaBletchleyJinx5,
        links.aliciaSnapeUnfair5,
        links.aliciaHarryArmy5,
        students.aliciaAngelina,
        students.aliciaKatie,
      ],
    },
  ],
  'lee-jordan': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.leeHarryArmy5,
        students.leeFred,
        students.leeGeorge,
        students.leeMcgonagall,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.leeHarryArmy5,
        links.leeFredUntil5,
        links.leeGeorgeUntil5,
        students.leeMcgonagall,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.leeUmbridgeNifflers5,
        links.leeFredLeaves5,
        links.leeHagridBlamed5,
        links.leeHarryArmy5,
        students.leeMcgonagall,
      ],
    },
  ],
  'dean-thomas': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: [
        links.deanUmbridgeLupin5,
        students.deanSeamus,
        azkabanSecond.deanHagrid,
        students.deanRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      film: 5,
      value: [links.deanHarryArmy5, students.deanSeamus],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.deanHarryArmy5,
        links.deanUmbridgeLupin5,
        students.deanSeamus,
        students.deanRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.deanGinnyChoice5,
        links.deanHarryArmy5,
        links.deanSeamusSplit5,
        links.deanUmbridgeLupin5,
        students.deanRon,
      ],
    },
  ],
  'seamus-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.seamusHarryLiar5,
        links.seamusMotherPaper5,
        links.seamusRonDefends5,
        students.seamusDean,
        gobletLater.seamusLavenderBall4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: [
        links.seamusHarrySorry5,
        links.seamusRonDefends5,
        students.seamusDean,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.seamusHarrySorry5,
        links.seamusMotherInterview5,
        students.seamusDean,
        links.seamusRonDefends5,
        gobletLater.seamusLavenderBall4,
      ],
    },
  ],
  'parvati-patil': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.parvatiHarryArmy5,
        links.parvatiPadmaArmy5,
        azkabanSecond.parvatiLavenderClass,
        azkabanSecond.parvatiTrelawney,
        gobletLater.parvatiGrubbly4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      film: 5,
      value: [
        links.parvatiHarryArmy5,
        links.parvatiPadmaArmy5,
        links.parvatiTrelawneyOut5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.parvatiHarryArmy5,
        links.parvatiFirenze5,
        links.parvatiTrelawneyOut5,
        azkabanSecond.parvatiLavenderClass,
        links.parvatiPadmaArmy5,
      ],
    },
  ],
  'lavender-brown': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.lavenderHarryArmy5,
        azkabanSecond.lavenderParvatiClass,
        azkabanSecond.lavenderTrelawney,
        gobletLater.lavenderSeamusBall4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.lavenderHarryArmy5,
        links.lavenderTrelawneyFlowers5,
        links.lavenderFirenze5,
        azkabanSecond.lavenderParvatiClass,
        gobletLater.lavenderSeamusBall4,
      ],
    },
  ],
  'hannah-abbott': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.hannahHarryArmy5,
        links.hannahErniePrefect5,
        students.hannahJustin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.hannahHarryArmy5,
        links.hannahErniePrefect5,
        links.hannahPomfreyCalms5,
      ],
    },
  ],
  'justin-finch-fletchley': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.justinHarryArmy5,
        links.justinLunaPractice5,
        students.justinNick,
        students.justinMonster,
      ],
    },
  ],
  'susan-bones': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [links.susanAunt5, links.susanHarryArmy5, links.susanErnie5],
    },
  ],
  'terry-boot': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.terryHarrySword5,
        links.terryHermioneCoins5,
        links.terryAnthony5,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
