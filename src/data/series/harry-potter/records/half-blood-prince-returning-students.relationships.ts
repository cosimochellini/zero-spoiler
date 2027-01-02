import type { Relationship, Timeline } from '~/data/types'

import { studentLinks as students } from './chamber-of-secrets-students.relationships'
import { gobletLaterLinks as gobletLater } from './goblet-of-fire-returning-later.relationships'
import { phoenixStudentsLinks as phoenixStudents } from './order-of-the-phoenix-returning-students.relationships'
import { azkabanSecondLinks as azkabanSecond } from './prisoner-of-azkaban-returning-second.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the sixth story adds to the cards of the first story’s students.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // pansy-parkinson
  pansyDracoTravels6: {
    character: 'draco-malfoy',
    type: { en: 'Friend from the same house', it: 'Amico della stessa casa' },
    summary: {
      en: 'Pansy is in Slytherin like Draco. At the start of their sixth year she travels to Hogwarts with him.',
      it: 'Pansy è di Serpeverde come Draco. All’inizio del sesto anno viaggia verso Hogwarts insieme a lui.',
    },
  },
  pansyBlaiseTravels6: {
    character: 'blaise-zabini',
    type: { en: 'Friend from the same house', it: 'Amico della stessa casa' },
    summary: {
      en: 'Pansy, Blaise and Draco are all in Slytherin. They sit together on the train to school.',
      it: 'Pansy, Blaise e Draco sono tutti di Serpeverde. Sul treno per la scuola siedono insieme.',
    },
  },
  pansyDracoLap6: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy she is proud to sit with',
      it: 'Ragazzo con cui è fiera di stare',
    },
    summary: {
      en: 'On the train Draco rests his head in Pansy’s lap, and she strokes his hair. She is impressed when he hints at his secret plans.',
      it: 'Sul treno Draco appoggia la testa in grembo a Pansy, e lei gli accarezza i capelli. Resta colpita quando lui accenna a piani segreti.',
    },
  },
  pansyBlaiseGinny6: {
    character: 'blaise-zabini',
    type: { en: 'Boy she teases', it: 'Ragazzo che stuzzica' },
    summary: {
      en: 'Pansy says that even Blaise, who is so hard to please, finds Ginny pretty. He answers with contempt.',
      it: 'Pansy dice che perfino Blaise, così difficile da accontentare, trova carina Ginny. Lui risponde con disprezzo.',
    },
  },
  pansySnapeCheers6: {
    character: 'severus-snape',
    type: { en: 'Teacher she cheers for', it: 'Insegnante che applaude' },
    summary: {
      en: 'Dumbledore announces that Snape will teach Defence Against the Dark Arts. Pansy claps loudly with the other Slytherins.',
      it: 'Silente annuncia che Piton insegnerà Difesa contro le Arti Oscure. Pansy applaude forte con gli altri Serpeverde.',
    },
  },
  pansyDracoVisit6: {
    character: 'draco-malfoy',
    type: { en: 'Boy she runs to visit', it: 'Ragazzo che corre a trovare' },
    summary: {
      en: 'Harry wounds Draco with a spell. As soon as Pansy hears of it, she hurries to the hospital wing to see him.',
      it: 'Harry ferisce Draco con un incantesimo. Appena Pansy lo viene a sapere, corre a trovarlo in infermeria.',
    },
  },
  pansyHarryBlames6: {
    character: 'harry-potter',
    type: {
      en: 'Student she speaks badly of',
      it: 'Studente di cui parla male',
    },
    summary: {
      en: 'Harry has wounded Draco with a spell. Pansy loses no time, and speaks badly of Harry to everyone.',
      it: 'Harry ha ferito Draco con un incantesimo. Pansy non perde tempo, e parla male di Harry con tutti.',
    },
  },
  // lavender-brown
  lavenderRonKiss6: {
    character: 'ron-weasley',
    type: { en: 'Boyfriend', it: 'Fidanzato' },
    summary: {
      en: 'Lavender has liked Ron since the start of the year. After the match against Slytherin they kiss, and from then on they are together.',
      it: 'A Lavanda Ron piace dall’inizio dell’anno. Dopo la partita contro Serpeverde si baciano, e da allora stanno insieme.',
    },
  },
  lavenderRonPoisoned6: {
    character: 'ron-weasley',
    type: { en: 'Boyfriend who avoids her', it: 'Fidanzato che la evita' },
    summary: {
      en: 'Ron is poisoned, and Lavender visits him in the hospital wing. Every time she comes, he pretends to be asleep.',
      it: 'Ron viene avvelenato, e Lavanda va a trovarlo in infermeria. Ogni volta che arriva, lui finge di dormire.',
    },
  },
  lavenderHarryAsks6: {
    character: 'harry-potter',
    type: {
      en: 'Boyfriend’s friend she questions',
      it: 'Amico del fidanzato a cui fa domande',
    },
    summary: {
      en: 'Lavender feels that Ron is keeping away from her. She keeps asking Harry what Ron really thinks.',
      it: 'Lavanda sente che Ron si allontana da lei. Continua a chiedere a Harry che cosa pensa davvero Ron.',
    },
  },
  lavenderRonEnd6: {
    character: 'ron-weasley',
    type: { en: 'Boyfriend she loses', it: 'Fidanzato che perde' },
    summary: {
      en: 'Lavender goes out with Ron for a few months, and has a pet name for him. Ron grows tired of it, and then it is over.',
      it: 'Lavanda sta con Ron per qualche mese, e gli dà un nomignolo affettuoso. Lui si stanca, e poi è finita.',
    },
  },
  lavenderHermioneJealous6: {
    character: 'hermione-granger',
    type: { en: 'Girl she is jealous of', it: 'Ragazza di cui è gelosa' },
    summary: {
      en: 'Lavender does not like to see Hermione near Ron. She is right to worry, because Ron cares more for Hermione.',
      it: 'A Lavanda non piace vedere Hermione vicino a Ron. Ha ragione di preoccuparsi, perché Ron tiene di più a Hermione.',
    },
  },
  // parvati-patil
  parvatiLavenderRon6: {
    character: 'lavender-brown',
    type: {
      en: 'Friend who embarrasses her',
      it: 'Amica che la mette in imbarazzo',
    },
    summary: {
      en: 'Parvati and Lavender whisper and giggle about Ron. But when Lavender goes out with him and kisses him in public, Parvati is embarrassed.',
      it: 'Calì e Lavanda bisbigliano e ridacchiano su Ron. Ma quando Lavanda si mette con lui e lo bacia in pubblico, Calì è in imbarazzo.',
    },
  },
  parvatiHermioneInvite6: {
    character: 'hermione-granger',
    type: {
      en: 'Classmate who has an invitation',
      it: 'Compagna che ha un invito',
    },
    summary: {
      en: 'Parvati would love to go to Slughorn’s Christmas party, but he has not invited her. Hermione tells her who she is going with.',
      it: 'Calì vorrebbe tanto andare alla festa di Natale di Lumacorno, ma non è invitata. Hermione le dice con chi ci andrà lei.',
    },
  },
  parvatiPadmaHome6: {
    character: 'padma-patil',
    type: {
      en: 'Twin sister who goes home with her',
      it: 'Gemella che torna a casa con lei',
    },
    summary: {
      en: 'The morning after Dumbledore’s death their parents take Parvati and Padma home. They miss the funeral.',
      it: 'La mattina dopo la morte di Silente i genitori portano a casa Calì e Padma. Le due non sono al funerale.',
    },
  },
  // dean-thomas
  deanGinnyKiss6: {
    character: 'ginny-weasley',
    type: { en: 'Girlfriend', it: 'Fidanzata' },
    summary: {
      en: 'Dean and Ginny are going out together. Ron and Harry find them kissing behind a tapestry.',
      it: 'Dean e Ginny stanno insieme. Ron e Harry li sorprendono a baciarsi dietro un arazzo.',
    },
  },
  deanHarryChaser6: {
    character: 'harry-potter',
    type: { en: 'Captain who picks him', it: 'Capitano che lo sceglie' },
    summary: {
      en: 'Gryffindor needs a Chaser while Katie is in hospital. Harry, the captain, chooses Dean.',
      it: 'A Grifondoro serve un Cacciatore finché Katie è in ospedale. Harry, il capitano, sceglie Dean.',
    },
  },
  deanKatiePlace6: {
    character: 'katie-bell',
    type: {
      en: 'Player whose place he takes',
      it: 'Giocatrice che sostituisce',
    },
    summary: {
      en: 'A cursed necklace puts Katie in hospital. Dean plays as Chaser in her place.',
      it: 'Una collana maledetta manda Katie in ospedale. Dean gioca come Cacciatore al suo posto.',
    },
  },
  deanSeamusTeam6: {
    character: 'seamus-finnigan',
    type: {
      en: 'Friend who wanted the same place',
      it: 'Amico che voleva lo stesso posto',
    },
    summary: {
      en: 'Dean and Seamus both hoped to play for Gryffindor. Dean was the better flyer at the trials, and Seamus is not pleased.',
      it: 'Dean e Seamus speravano tutti e due di giocare per Grifondoro. Ai provini Dean ha volato meglio, e Seamus non è contento.',
    },
  },
  deanRonCatches6: {
    character: 'ron-weasley',
    type: { en: 'Girlfriend’s brother', it: 'Fratello della fidanzata' },
    summary: {
      en: 'Ron does not like to see Dean with his sister. When he finds them kissing, he makes a scene.',
      it: 'A Ron non piace vedere Dean con sua sorella. Quando li trova che si baciano, fa una scenata.',
    },
  },
  deanGinnyBefore6: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl he goes out with for a while',
      it: 'Ragazza con cui sta per un po’',
    },
    summary: {
      en: 'Dean and Ginny go out together in the autumn. By the spring she is kissing Harry.',
      it: 'In autunno Dean e Ginny stanno insieme. In primavera lei bacia Harry.',
    },
  },
  deanGinnyEnd6: {
    character: 'ginny-weasley',
    type: { en: 'Girlfriend who leaves him', it: 'Fidanzata che lo lascia' },
    summary: {
      en: 'Ginny thinks that Dean fusses over her too much, and they often quarrel. In spring she breaks up with him.',
      it: 'Ginny trova che Dean sia troppo premuroso, e litigano spesso. In primavera lei lo lascia.',
    },
  },
  deanHarryGlass6: {
    character: 'harry-potter',
    type: {
      en: 'Classmate who kisses the girl he lost',
      it: 'Compagno che bacia la sua ex',
    },
    summary: {
      en: 'Ginny has only just left Dean when Harry kisses her in front of everyone. Dean breaks the glass in his hand.',
      it: 'Ginny ha appena lasciato Dean quando Harry la bacia davanti a tutti. Dean rompe il bicchiere che ha in mano.',
    },
  },
  deanSeamusFuneral6: {
    character: 'seamus-finnigan',
    type: {
      en: 'Friend he goes to the funeral with',
      it: 'Amico con cui va al funerale',
    },
    summary: {
      en: 'Dean and Seamus are still best friends. They go to Dumbledore’s funeral together.',
      it: 'Dean e Seamus sono ancora grandi amici. Vanno insieme al funerale di Silente.',
    },
  },
  // seamus-finnigan
  seamusDeanTeam6: {
    character: 'dean-thomas',
    type: { en: 'Friend who gets the place', it: 'Amico che ottiene il posto' },
    summary: {
      en: 'Seamus tried out as a Chaser for Gryffindor. When a place is free it goes to Dean, and Seamus takes it badly.',
      it: 'Seamus ha fatto il provino da Cacciatore per Grifondoro. Quando si libera un posto va a Dean, e Seamus la prende male.',
    },
  },
  seamusHarryTeam6: {
    character: 'harry-potter',
    type: {
      en: 'Captain who does not pick him',
      it: 'Capitano che non lo sceglie',
    },
    summary: {
      en: 'Harry needs a new Chaser. He knows that Seamus will be hurt, but he chooses Dean, who flies better.',
      it: 'A Harry serve un nuovo Cacciatore. Sa che Seamus ci resterà male, ma sceglie Dean, che vola meglio.',
    },
  },
  seamusFlitwickWater6: {
    character: 'flitwick',
    type: { en: 'Teacher he knocks over', it: 'Insegnante che butta a terra' },
    summary: {
      en: 'Seamus waves his wand without thinking, and a jet of water knocks Flitwick flat. Flitwick makes him write lines.',
      it: 'Seamus agita la bacchetta senza pensarci, e un getto d’acqua stende Vitious. Lui gli fa copiare una frase per punizione.',
    },
  },
  seamusFergus6: {
    character: 'fergus',
    type: {
      en: 'Cousin he wants to pay back',
      it: 'Cugino con cui vuole pareggiare i conti',
    },
    summary: {
      en: 'Seamus cannot wait to learn to Apparate. He dreams of getting his own back on his cousin Fergus.',
      it: 'Seamus non vede l’ora di imparare a Materializzarsi. Sogna di prendersi la rivincita sul cugino Fergus.',
    },
  },
  seamusMotherFuneral6: {
    character: 'mrs-finnigan',
    type: { en: 'Mother he stands up to', it: 'Madre a cui tiene testa' },
    summary: {
      en: 'After Dumbledore’s death Mrs Finnigan wants to take Seamus home. He refuses, and stays for the funeral.',
      it: 'Dopo la morte di Silente la signora Finnigan vuole portare a casa Seamus. Lui si rifiuta, e resta per il funerale.',
    },
  },
  // katie-bell
  katieHarryTrial6: {
    character: 'harry-potter',
    type: {
      en: 'New captain she gives advice to',
      it: 'Nuovo capitano a cui dà un consiglio',
    },
    summary: {
      en: 'Harry is the new captain. Katie asks him to test her like everybody else, because good teams are ruined by keeping old friends.',
      it: 'Harry è il nuovo capitano. Katie gli chiede di provarla come tutti, perché tenere i vecchi amici rovina le buone squadre.',
    },
  },
  katieGinnyChaser6: {
    character: 'ginny-weasley',
    type: {
      en: 'New Chaser beside her',
      it: 'Nuova Cacciatrice accanto a lei',
    },
    summary: {
      en: 'Angelina and Alicia have left Hogwarts. Ginny becomes a Chaser for Gryffindor with Katie.',
      it: 'Angelina e Alicia hanno lasciato Hogwarts. Ginny diventa Cacciatrice di Grifondoro insieme a Katie.',
    },
  },
  katieDemelza6: {
    character: 'demelza-robins',
    type: {
      en: 'New Chaser beside her',
      it: 'Nuova Cacciatrice accanto a lei',
    },
    summary: {
      en: 'Demelza joins the team this year. With Katie and Ginny she is one of Gryffindor’s three Chasers.',
      it: 'Demelza entra in squadra quest’anno. Con Katie e Ginny forma il trio delle Cacciatrici di Grifondoro.',
    },
  },
  katieLeanne6: {
    character: 'leanne',
    type: {
      en: 'Friend who sees it happen',
      it: 'Amica che assiste alla scena',
    },
    summary: {
      en: 'Leanne is with Katie on the road from Hogsmeade. She sees her touch a cursed necklace, and rise into the air.',
      it: 'Leanne è con Katie sulla strada di Hogsmeade. La vede toccare una collana maledetta, e sollevarsi in aria.',
    },
  },
  katieHagridCarries6: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who carries her to safety',
      it: 'Uomo che la porta in salvo',
    },
    summary: {
      en: 'Katie touches a cursed necklace on the road from Hogsmeade. Hagrid comes, and carries her up to the castle.',
      it: 'Katie tocca una collana maledetta sulla strada di Hogsmeade. Arriva Hagrid, e la porta di corsa al castello.',
    },
  },
  katieSnapeCurse6: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who stops the curse',
      it: 'Insegnante che ferma la maledizione',
    },
    summary: {
      en: 'Snape keeps the curse of the necklace from spreading fast. Katie is taken to St Mungo’s, the wizards’ hospital.',
      it: 'Piton impedisce alla maledizione della collana di diffondersi in fretta. Katie viene portata al San Mungo, l’ospedale dei maghi.',
    },
  },
  katieHarryAsks6: {
    character: 'harry-potter',
    type: {
      en: 'Student who asks who did it',
      it: 'Studente che le chiede chi è stato',
    },
    summary: {
      en: 'When Katie is back at school, Harry asks her who gave her the cursed necklace. She does not know.',
      it: 'Quando Katie torna a scuola, Harry le chiede chi le ha dato la collana maledetta. Lei non lo sa.',
    },
  },
  katieDracoCurse6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student behind the cursed necklace',
      it: 'Studente che c’è dietro la collana',
    },
    summary: {
      en: 'Draco wants a cursed necklace to reach Dumbledore, and Katie is bewitched into carrying it. It nearly kills her.',
      it: 'Draco vuole far arrivare a Silente una collana maledetta, e con un incantesimo la fa portare a Katie. Per poco lei non muore.',
    },
  },
  katieDumbledoreMeant6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man the necklace was meant for',
      it: 'Uomo a cui era destinata la collana',
    },
    summary: {
      en: 'The cursed necklace that Katie touches was meant to kill Dumbledore. She was only supposed to bring it to him.',
      it: 'La collana maledetta che Katie tocca doveva uccidere Silente. Lei avrebbe dovuto soltanto portargliela.',
    },
  },
  // hannah-abbott
  hannahSproutNews6: {
    character: 'professor-sprout',
    type: {
      en: 'Teacher whose lesson she is called from',
      it: 'Insegnante della lezione da cui la chiamano',
    },
    summary: {
      en: 'Hannah is called out of a Herbology lesson to hear that her mother has been found dead. She leaves Hogwarts.',
      it: 'Hannah viene chiamata fuori dalla lezione di Erbologia: hanno trovato morta sua madre. Lascia Hogwarts.',
    },
  },
  hannahErnieLeaves6: {
    character: 'ernie-macmillan',
    type: {
      en: 'Prefect she leaves behind',
      it: 'Prefetto che lascia a scuola',
    },
    summary: {
      en: 'Hannah and Ernie were prefects of Hufflepuff together. After her mother’s murder she goes home, and Ernie stays at school.',
      it: 'Hannah e Ernie erano prefetti di Tassorosso insieme. Dopo l’assassinio della madre lei torna a casa, e Ernie resta a scuola.',
    },
  },
  // susan-bones
  susanAuntDead6: {
    character: 'amelia-bones',
    type: { en: 'Aunt who is murdered', it: 'Zia assassinata' },
    summary: {
      en: 'Susan’s aunt Amelia held a high post at the Ministry. In the summer before Susan’s sixth year she is murdered.',
      it: 'La zia di Susan, Amelia, aveva un posto importante al Ministero. Nell’estate prima del sesto anno di Susan viene assassinata.',
    },
  },
  susanTwycross6: {
    character: 'wilkie-twycross',
    type: {
      en: 'Instructor who teaches her to Apparate',
      it: 'Istruttore che le insegna a Materializzarsi',
    },
    summary: {
      en: 'Susan takes Twycross’s lessons. At one of them she Apparates and leaves a leg behind, but it is put back at once.',
      it: 'Susan segue le lezioni di Twycross. Una volta si Materializza lasciando indietro una gamba, ma gliela riattaccano subito.',
    },
  },
  // terry-boot
  terrySlughorn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher he asks about a lucky potion',
      it: 'Insegnante a cui chiede della pozione della fortuna',
    },
    summary: {
      en: 'Terry asks why people do not drink the lucky potion all the time. Slughorn explains that too much of it is poisonous.',
      it: 'Terry chiede perché la gente non beva sempre la pozione che porta fortuna. Lumacorno spiega che in grandi quantità è velenosa.',
    },
  },
  // angelina-johnson
  angelinaHarryCaptain6: {
    character: 'harry-potter',
    type: { en: 'Captain after her', it: 'Capitano dopo di lei' },
    summary: {
      en: 'Angelina has finished school. Harry is the new captain of Gryffindor in her place.',
      it: 'Angelina ha finito la scuola. Al suo posto il nuovo capitano di Grifondoro è Harry.',
    },
  },
  angelinaGinnyChaser6: {
    character: 'ginny-weasley',
    type: {
      en: 'Player who takes her place',
      it: 'Giocatrice che prende il suo posto',
    },
    summary: {
      en: 'Angelina had chosen Ginny as Seeker when Harry was banned. Now Ginny is a Chaser, as Angelina was.',
      it: 'Angelina aveva scelto Ginny come Cercatrice quando Harry era stato escluso. Ora Ginny è Cacciatrice, come lo era Angelina.',
    },
  },
  angelinaAliciaLeft6: {
    character: 'alicia-spinnet',
    type: {
      en: 'Chaser who leaves with her',
      it: 'Cacciatrice che se ne va con lei',
    },
    summary: {
      en: 'Angelina and Alicia played together for years as Gryffindor Chasers. Both have now left Hogwarts.',
      it: 'Angelina e Alicia hanno giocato insieme per anni come Cacciatrici di Grifondoro. Ora hanno lasciato tutte e due Hogwarts.',
    },
  },
  angelinaKatieStays6: {
    character: 'katie-bell',
    type: { en: 'Chaser who stays', it: 'Cacciatrice che resta' },
    summary: {
      en: 'Angelina and Katie were in the same team for years. When Angelina leaves school, Katie stays, and keeps her place.',
      it: 'Angelina e Katie sono state per anni nella stessa squadra. Quando Angelina lascia la scuola, Katie resta, e conserva il suo posto.',
    },
  },
  // alicia-spinnet
  aliciaAngelinaLeft6: {
    character: 'angelina-johnson',
    type: {
      en: 'Chaser who leaves with her',
      it: 'Cacciatrice che se ne va con lei',
    },
    summary: {
      en: 'Alicia and Angelina were Gryffindor Chasers together for years. They have both finished school.',
      it: 'Alicia e Angelina sono state per anni Cacciatrici di Grifondoro insieme. Hanno finito la scuola tutte e due.',
    },
  },
  aliciaDemelza6: {
    character: 'demelza-robins',
    type: { en: 'New Chaser after her', it: 'Nuova Cacciatrice dopo di lei' },
    summary: {
      en: 'Alicia and Angelina have left two places free in the team. Demelza gets one of them.',
      it: 'Alicia e Angelina hanno lasciato liberi due posti in squadra. Uno va a Demelza.',
    },
  },
  aliciaKatieStays6: {
    character: 'katie-bell',
    type: { en: 'Chaser who stays', it: 'Cacciatrice che resta' },
    summary: {
      en: 'Alicia played with Katie for years. When Alicia leaves school, Katie is the only Chaser left from the old team.',
      it: 'Alicia ha giocato per anni con Katie. Quando Alicia lascia la scuola, Katie è l’unica Cacciatrice rimasta della vecchia squadra.',
    },
  },
  // lee-jordan
  leeZachariasAfter6: {
    character: 'zacharias-smith',
    type: { en: 'Commentator after him', it: 'Cronista dopo di lui' },
    summary: {
      en: 'Lee has finished school. Zacharias takes over the Quidditch commentary, and has nothing good to say about Gryffindor.',
      it: 'Lee ha finito la scuola. La cronaca del Quidditch passa a Zacharias, che non ha una parola buona per Grifondoro.',
    },
  },
} satisfies Record<string, Relationship>

export const princeReturningStudentRelationships = {
  'pansy-parkinson': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      film: 6,
      value: [links.pansyDracoTravels6, links.pansyBlaiseTravels6],
    },
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.pansyDracoLap6,
        links.pansyBlaiseGinny6,
        links.pansySnapeCheers6,
        phoenixStudents.pansyUmbridgeList5,
        phoenixStudents.pansyRonSong5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.pansyDracoVisit6,
        links.pansyHarryBlames6,
        links.pansyBlaiseGinny6,
        phoenixStudents.pansyUmbridgeList5,
        phoenixStudents.pansyRonSong5,
      ],
    },
  ],
  'lavender-brown': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.lavenderRonKiss6,
        phoenixStudents.lavenderHarryArmy5,
        azkabanSecond.lavenderParvatiClass,
        phoenixStudents.lavenderTrelawneyFlowers5,
        phoenixStudents.lavenderFirenze5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.lavenderRonPoisoned6,
        links.lavenderHarryAsks6,
        azkabanSecond.lavenderParvatiClass,
        phoenixStudents.lavenderTrelawneyFlowers5,
        phoenixStudents.lavenderFirenze5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      film: 6,
      value: [links.lavenderRonEnd6, links.lavenderHermioneJealous6],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.lavenderRonEnd6,
        links.lavenderHermioneJealous6,
        links.lavenderHarryAsks6,
        azkabanSecond.lavenderParvatiClass,
        phoenixStudents.lavenderTrelawneyFlowers5,
      ],
    },
  ],
  'parvati-patil': [
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.parvatiLavenderRon6,
        links.parvatiHermioneInvite6,
        phoenixStudents.parvatiPadmaArmy5,
        phoenixStudents.parvatiHarryArmy5,
        phoenixStudents.parvatiFirenze5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.parvatiPadmaHome6,
        links.parvatiLavenderRon6,
        links.parvatiHermioneInvite6,
        phoenixStudents.parvatiHarryArmy5,
      ],
    },
  ],
  'dean-thomas': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.deanGinnyKiss6,
        links.deanHarryChaser6,
        links.deanKatiePlace6,
        links.deanSeamusTeam6,
        links.deanRonCatches6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      film: 6,
      value: [
        links.deanGinnyBefore6,
        phoenixStudents.deanHarryArmy5,
        students.deanSeamus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.deanGinnyEnd6,
        links.deanHarryGlass6,
        links.deanKatiePlace6,
        links.deanRonCatches6,
        links.deanSeamusTeam6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.deanGinnyEnd6,
        links.deanHarryGlass6,
        links.deanSeamusFuneral6,
        links.deanKatiePlace6,
        links.deanRonCatches6,
      ],
    },
  ],
  'seamus-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.seamusDeanTeam6,
        links.seamusHarryTeam6,
        phoenixStudents.seamusMotherInterview5,
        phoenixStudents.seamusRonDefends5,
        gobletLater.seamusLavenderBall4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.seamusFlitwickWater6,
        links.seamusFergus6,
        links.seamusDeanTeam6,
        links.seamusHarryTeam6,
        phoenixStudents.seamusMotherInterview5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.seamusMotherFuneral6,
        students.seamusDean,
        links.seamusHarryTeam6,
        links.seamusFlitwickWater6,
        links.seamusFergus6,
      ],
    },
  ],
  'katie-bell': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.katieHarryTrial6,
        links.katieGinnyChaser6,
        links.katieDemelza6,
        phoenixStudents.katieRonNosebleed5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 144,
      value: [
        links.katieLeanne6,
        links.katieHagridCarries6,
        links.katieHarryTrial6,
        links.katieGinnyChaser6,
        links.katieDemelza6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.katieLeanne6,
        links.katieHagridCarries6,
        links.katieSnapeCurse6,
        links.katieHarryTrial6,
        links.katieGinnyChaser6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.katieHarryAsks6,
        links.katieLeanne6,
        links.katieSnapeCurse6,
        links.katieHagridCarries6,
        links.katieGinnyChaser6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.katieDracoCurse6,
        links.katieDumbledoreMeant6,
        links.katieHarryAsks6,
        links.katieLeanne6,
        links.katieHagridCarries6,
      ],
    },
  ],
  'hannah-abbott': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.hannahSproutNews6,
        links.hannahErnieLeaves6,
        phoenixStudents.hannahHarryArmy5,
        phoenixStudents.hannahPomfreyCalms5,
      ],
    },
  ],
  'susan-bones': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        links.susanAuntDead6,
        phoenixStudents.susanHarryArmy5,
        phoenixStudents.susanErnie5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 150,
      value: [
        links.susanAuntDead6,
        links.susanTwycross6,
        phoenixStudents.susanHarryArmy5,
        phoenixStudents.susanErnie5,
      ],
    },
  ],
  'terry-boot': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.terrySlughorn6,
        phoenixStudents.terryHarrySword5,
        phoenixStudents.terryHermioneCoins5,
        phoenixStudents.terryAnthony5,
      ],
    },
  ],
  'angelina-johnson': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.angelinaHarryCaptain6,
        links.angelinaGinnyChaser6,
        links.angelinaAliciaLeft6,
        links.angelinaKatieStays6,
        phoenixStudents.angelinaRonKeeper5,
      ],
    },
  ],
  'alicia-spinnet': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.aliciaAngelinaLeft6,
        links.aliciaDemelza6,
        links.aliciaKatieStays6,
        phoenixStudents.aliciaBletchleyJinx5,
        phoenixStudents.aliciaHarryArmy5,
      ],
    },
  ],
  'lee-jordan': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.leeZachariasAfter6,
        phoenixStudents.leeFredLeaves5,
        phoenixStudents.leeUmbridgeNifflers5,
        phoenixStudents.leeHagridBlamed5,
        phoenixStudents.leeHarryArmy5,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
