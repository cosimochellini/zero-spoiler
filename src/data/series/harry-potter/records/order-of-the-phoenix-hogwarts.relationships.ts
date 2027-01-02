import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the people of Hogwarts the fifth story files.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixHogwartsLinks = {
  // anthony-goldstein
  anthonyGoldsteinPadma: {
    character: 'padma-patil',
    type: { en: 'Other Ravenclaw prefect', it: 'Altra Prefetta di Corvonero' },
    summary: {
      en: 'Anthony and Padma are the new prefects of Ravenclaw in their fifth year.',
      it: 'Al quinto anno Anthony e Padma sono i nuovi Prefetti di Corvonero.',
    },
  },
  anthonyGoldsteinHermione: {
    character: 'hermione-granger',
    type: { en: 'Prefect of another house', it: 'Prefetta di un’altra casa' },
    summary: {
      en: 'Hermione is a prefect too. On the train she tells Harry that Anthony is one of those of Ravenclaw.',
      it: 'Anche Hermione è Prefetta. Sul treno dice a Harry che Anthony è uno di quelli di Corvonero.',
    },
  },
  anthonyGoldsteinHermioneMeeting: {
    character: 'hermione-granger',
    type: { en: 'Girl he agrees with', it: 'Ragazza con cui è d’accordo' },
    summary: {
      en: 'Hermione says that Umbridge’s lessons teach nothing useful. Anthony is at the Hog’s Head, and he agrees.',
      it: 'Hermione dice che le lezioni della Umbridge non insegnano niente di utile. Anthony è alla Testa di Porco, ed è d’accordo.',
    },
  },
  anthonyGoldsteinMichael: {
    character: 'michael-corner',
    type: { en: 'Friend in his house', it: 'Amico della sua casa' },
    summary: {
      en: 'Michael and Anthony are both in Ravenclaw. They come to the meeting in the Hog’s Head together.',
      it: 'Michael e Anthony sono tutti e due a Corvonero. Vanno insieme alla riunione alla Testa di Porco.',
    },
  },
  anthonyGoldsteinTerry: {
    character: 'terry-boot',
    type: { en: 'Friend in his house', it: 'Amico della sua casa' },
    summary: {
      en: 'Terry is a Ravenclaw like Anthony. He joins the students who want to learn from Harry too.',
      it: 'Terry è di Corvonero come Anthony. Anche lui si unisce agli studenti che vogliono imparare da Harry.',
    },
  },
  anthonyGoldsteinZacharias: {
    character: 'zacharias-smith',
    type: { en: 'Boy he practises with', it: 'Ragazzo con cui si esercita' },
    summary: {
      en: 'At the first lesson Anthony practises disarming with Zacharias. For fun, the twins keep making Zacharias’s wand fly away.',
      it: 'Alla prima lezione Anthony si esercita a disarmare con Zacharias. Per divertirsi, i gemelli fanno volare via la bacchetta di Zacharias.',
    },
  },
  anthonyGoldsteinHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose secret group he joins',
      it: 'Ragazzo nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Anthony puts his name on the list and joins Dumbledore’s Army. Harry shows the secret group how to disarm an enemy.',
      it: 'Anthony mette il suo nome sulla lista ed entra nell’Esercito di Silente. Harry mostra al gruppo segreto come disarmare un nemico.',
    },
  },
  anthonyGoldsteinHarryTrain: {
    character: 'harry-potter',
    type: {
      en: 'Friend he defends on the train',
      it: 'Amico che difende sul treno',
    },
    summary: {
      en: 'Harry has taught Anthony to defend himself. When three boys attack Harry on the train home, Anthony helps to stop them.',
      it: 'Harry ha insegnato ad Anthony a difendersi. Quando tre ragazzi lo aggrediscono sul treno, Anthony aiuta a fermarli.',
    },
  },
  anthonyGoldsteinDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy he jinxes on the train',
      it: 'Ragazzo che colpisce sul treno',
    },
    summary: {
      en: 'Draco, Crabbe and Goyle try to attack Harry on the train. Anthony and his friends jinx them until they look like slugs.',
      it: 'Draco, Tiger e Goyle cercano di aggredire Harry sul treno. Anthony e gli amici li colpiscono finché sembrano lumaconi.',
    },
  },
  // great-uncle-algie
  greatUncleAlgieNeville: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy he tries to scare into magic',
      it: 'Ragazzo che spaventa per far uscire la magia',
    },
    summary: {
      en: 'Algie wants to see if Neville can do magic. One day he drops him from a window by accident, and the boy bounces.',
      it: 'Algie vuole vedere se Neville è capace di fare magie. Un giorno lo fa cadere per sbaglio da una finestra, e il bambino rimbalza.',
    },
  },
  greatUncleAlgieTrevor: {
    character: 'trevor',
    type: { en: 'Toad he gives to Neville', it: 'Rospo che regala a Neville' },
    summary: {
      en: 'Neville gets a place at Hogwarts, and Algie is so pleased that he buys him a toad.',
      it: 'Neville viene ammesso a Hogwarts, e Algie è così contento che gli compra un rospo.',
    },
  },
  greatUncleAlgieGran: {
    character: 'nevilles-grandmother',
    type: { en: 'Woman who weeps with joy', it: 'Donna che piange di gioia' },
    summary: {
      en: 'Neville bounces down the garden and does not hurt himself. His grandmother is so happy that she cries.',
      it: 'Neville rimbalza per il giardino e non si fa male. La nonna è così felice che piange.',
    },
  },
  greatUncleAlgiePlant: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy he brings a rare plant',
      it: 'Ragazzo a cui porta una pianta rara',
    },
    summary: {
      en: 'Algie once dropped Neville from a window, and found out that he had magic. For his birthday he brings him a rare plant from Assyria.',
      it: 'Una volta Algie ha fatto cadere Neville da una finestra, e ha scoperto che era un mago. Per il compleanno gli porta una pianta rara dall’Assiria.',
    },
  },
  // nevilles-grandmother
  nevillesGrandmotherNeville: {
    character: 'neville-longbottom',
    type: { en: 'Her grandson', it: 'Suo nipote' },
    summary: {
      en: 'As he leaves for his first year at Hogwarts, Neville has to tell his grandmother that he has lost his toad again.',
      it: 'Mentre parte per il primo anno a Hogwarts, Neville deve dire alla nonna che ha perso di nuovo il rospo.',
    },
  },
  nevillesGrandmotherNevilleRaised: {
    character: 'neville-longbottom',
    type: { en: 'Grandson she brings up', it: 'Nipote che cresce' },
    summary: {
      en: 'Neville grows up with his grandmother. For years the family is afraid that he has no magic.',
      it: 'Neville cresce con la nonna. Per anni la famiglia teme che non abbia poteri magici.',
    },
  },
  nevillesGrandmotherAlgie: {
    character: 'great-uncle-algie',
    type: {
      en: 'Relative who tests Neville’s magic',
      it: 'Parente che mette alla prova Neville',
    },
    summary: {
      en: 'Algie drops Neville from a window, and the boy bounces. His grandmother cries with joy: he is a wizard.',
      it: 'Algie fa cadere Neville da una finestra, e il bambino rimbalza. La nonna piange di gioia: è un mago.',
    },
  },
  nevillesGrandmotherRemembrall: {
    character: 'neville-longbottom',
    type: {
      en: 'Grandson who forgets things',
      it: 'Nipote che dimentica le cose',
    },
    summary: {
      en: 'Neville grows up with his grandmother. She sends him a Remembrall, a glass ball that shows when he has forgotten something.',
      it: 'Neville cresce con la nonna. Lei gli manda una Ricordella, una palla di vetro che avverte quando si dimentica qualcosa.',
    },
  },
  nevillesGrandmotherSnape: {
    character: 'severus-snape',
    type: {
      en: 'Teacher seen in her clothes',
      it: 'Insegnante visto con i suoi vestiti',
    },
    summary: {
      en: 'Neville’s Boggart looks like Snape. To beat it, Neville imagines him in his grandmother’s clothes, and the class laughs.',
      it: 'Il Molliccio di Neville ha l’aspetto di Piton. Per batterlo Neville lo immagina con i vestiti della nonna, e la classe ride.',
    },
  },
  nevillesGrandmotherLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher who asks about her clothes',
      it: 'Insegnante che chiede dei suoi vestiti',
    },
    summary: {
      en: 'Lupin asks Neville to think of his grandmother’s clothes. That is how the boy makes his Boggart funny.',
      it: 'Lupin chiede a Neville di pensare ai vestiti della nonna. È così che il ragazzo rende ridicolo il suo Molliccio.',
    },
  },
  nevillesGrandmotherHowler: {
    character: 'neville-longbottom',
    type: {
      en: 'Grandson she sends a Howler',
      it: 'Nipote a cui manda una Strillettera',
    },
    summary: {
      en: 'Neville grows up with his grandmother. When he loses a list of passwords, she sends him a Howler in front of everyone.',
      it: 'Neville cresce con la nonna. Quando perde un elenco di parole d’ordine, lei gli manda una Strillettera davanti a tutti.',
    },
  },
  nevillesGrandmotherFrank: {
    character: 'frank-longbottom',
    type: { en: 'Her son', it: 'Suo figlio' },
    summary: {
      en: 'Frank and his wife were tortured by Voldemort’s followers. Since then his mother has brought up Neville.',
      it: 'Frank e la moglie sono stati torturati dai seguaci di Voldemort. Da allora è la madre di lui a crescere Neville.',
    },
  },
  nevillesGrandmotherHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she believes', it: 'Ragazzo a cui crede' },
    summary: {
      en: 'Neville’s grandmother believes Harry when he says that Voldemort is back. She has stopped taking the Daily Prophet.',
      it: 'La nonna di Neville crede a Harry quando dice che Voldemort è tornato. Ha disdetto la Gazzetta del Profeta.',
    },
  },
  nevillesGrandmotherDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she trusts', it: 'Preside di cui si fida' },
    summary: {
      en: 'When the newspaper attacks Dumbledore, Neville’s grandmother goes on trusting him, as she always has.',
      it: 'Quando il giornale attacca Silente, la nonna di Neville continua a fidarsi di lui, come ha sempre fatto.',
    },
  },
  nevillesGrandmotherNevilleWard: {
    character: 'neville-longbottom',
    type: {
      en: 'Grandson who kept a secret',
      it: 'Nipote che teneva un segreto',
    },
    summary: {
      en: 'Neville has not told his friends about his parents. His grandmother tells him that he should be proud of them.',
      it: 'Neville non ha parlato agli amici dei suoi genitori. La nonna gli dice che dovrebbe esserne fiero.',
    },
  },
  nevillesGrandmotherFrankWard: {
    character: 'frank-longbottom',
    type: {
      en: 'Son she visits in hospital',
      it: 'Figlio che va a trovare in ospedale',
    },
    summary: {
      en: 'Frank was tortured and never got better. His mother takes Neville to see him at St Mungo’s, and is proud of him.',
      it: 'Frank è stato torturato e non è più guarito. La madre porta Neville a trovarlo al San Mungo, ed è fiera di lui.',
    },
  },
  nevillesGrandmotherAlice: {
    character: 'alice-longbottom',
    type: {
      en: 'Son’s wife, in hospital',
      it: 'Moglie del figlio, in ospedale',
    },
    summary: {
      en: 'Alice was tortured with her husband. At Christmas she gives Neville an empty gum wrapper in front of his grandmother.',
      it: 'Alice è stata torturata con il marito. A Natale dà a Neville la carta vuota di una gomma davanti alla nonna.',
    },
  },
  // euan-abercrombie
  euanAbercrombieHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Euan is the first new student to be Sorted that year. The hat puts him in Gryffindor.',
      it: 'Quell’anno Euan è il primo dei nuovi studenti a essere Smistato. Il cappello lo manda a Grifondoro.',
    },
  },
  euanAbercrombieMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls his name', it: 'Insegnante che lo chiama' },
    summary: {
      en: 'McGonagall reads the names of the new students from a long list. Euan’s is the first.',
      it: 'La McGranitt legge i nomi dei nuovi studenti da un lungo elenco. Quello di Euan è il primo.',
    },
  },
  euanAbercrombieHarry: {
    character: 'harry-potter',
    type: {
      en: 'Older boy who frightens him',
      it: 'Ragazzo più grande che gli fa paura',
    },
    summary: {
      en: 'Harry smiles at Euan at the Gryffindor table. Euan has heard the stories about him, and looks scared.',
      it: 'Al tavolo di Grifondoro Harry sorride a Euan. Euan ha sentito le storie su di lui, e sembra spaventato.',
    },
  },
  euanAbercrombieRose: {
    character: 'rose-zeller',
    type: {
      en: 'Student Sorted the same evening',
      it: 'Studentessa Smistata la stessa sera',
    },
    summary: {
      en: 'Euan and Rose start at Hogwarts on the same day. He is the first to be called, and she is the last.',
      it: 'Euan e Rose cominciano Hogwarts lo stesso giorno. Lui è il primo a essere chiamato, lei l’ultima.',
    },
  },
  // rose-zeller
  roseZellerHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses her house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Rose is the last new student to put on the hat. She goes to Hufflepuff, and the feast can begin.',
      it: 'Rose è l’ultima dei nuovi studenti a mettersi il cappello. Va a Tassorosso, e il banchetto può cominciare.',
    },
  },
  roseZellerMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls her name', it: 'Insegnante che la chiama' },
    summary: {
      en: 'McGonagall calls the new students one by one. Rose’s name is at the end of the list.',
      it: 'La McGranitt chiama i nuovi studenti uno per uno. Il nome di Rose è in fondo all’elenco.',
    },
  },
  roseZellerEuan: {
    character: 'euan-abercrombie',
    type: {
      en: 'Student Sorted the same evening',
      it: 'Studente Smistato la stessa sera',
    },
    summary: {
      en: 'Euan goes up to the hat first and Rose last. He joins Gryffindor, and she joins Hufflepuff.',
      it: 'Euan va per primo davanti al cappello e Rose per ultima. Lui finisce a Grifondoro, lei a Tassorosso.',
    },
  },
  // patricia-stimpson
  patriciaStimpsonGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Boy who remembers her fainting',
      it: 'Ragazzo che ricorda i suoi svenimenti',
    },
    summary: {
      en: 'George tells the others how hard the O.W.L. year was. He remembers that Patricia kept feeling faint.',
      it: 'George racconta agli altri quanto era duro l’anno dei G.U.F.O. Ricorda che Patricia si sentiva sempre svenire.',
    },
  },
  patriciaStimpsonFred: {
    character: 'fred-weasley',
    type: { en: 'Boy in the same year', it: 'Ragazzo dello stesso anno' },
    summary: {
      en: 'Fred takes his O.W.L.s in the same year as Patricia. Half of the students break down from nerves.',
      it: 'Fred fa i G.U.F.O. nello stesso anno di Patricia. Metà degli studenti crolla per i nervi.',
    },
  },
  patriciaStimpsonKenneth: {
    character: 'kenneth-towler',
    type: { en: 'Boy in the same year', it: 'Ragazzo dello stesso anno' },
    summary: {
      en: 'The twins talk about Kenneth and Patricia together. He came out in boils that year, and she felt faint.',
      it: 'I gemelli parlano insieme di Kenneth e di Patricia. Quell’anno lui si coprì di bolle, e lei si sentiva svenire.',
    },
  },
  // kenneth-towler
  kennethTowlerFred: {
    character: 'fred-weasley',
    type: { en: 'Boy who tricks him', it: 'Ragazzo che gli fa uno scherzo' },
    summary: {
      en: 'Fred puts a powder in Kenneth’s pyjamas, and Kenneth comes out in boils. Later Fred has almost forgotten it.',
      it: 'Fred mette una polvere nel pigiama di Kenneth, e Kenneth si copre di bolle. Dopo, Fred se n’è quasi dimenticato.',
    },
  },
  kennethTowlerGeorge: {
    character: 'george-weasley',
    type: { en: 'Boy who knows the reason', it: 'Ragazzo che sa il perché' },
    summary: {
      en: 'Fred says that Kenneth got boils in the exam year. George reminds him whose fault it was.',
      it: 'Fred dice che Kenneth si riempì di bolle nell’anno degli esami. George gli ricorda di chi era la colpa.',
    },
  },
  kennethTowlerPatricia: {
    character: 'patricia-stimpson',
    type: { en: 'Girl in the same year', it: 'Ragazza dello stesso anno' },
    summary: {
      en: 'Patricia is in the same year as Kenneth. She feels faint when the O.W.L.s come near.',
      it: 'Patricia è dello stesso anno di Kenneth. Si sente svenire quando si avvicinano i G.U.F.O.',
    },
  },
  // vicky-frobisher
  vickyFrobisherAngelina: {
    character: 'angelina-johnson',
    type: {
      en: 'Captain who turns her down',
      it: 'Capitana che non la sceglie',
    },
    summary: {
      en: 'Vicky tries out for Keeper and flies well. But her Charms Club comes first for her, so Angelina chooses someone else.',
      it: 'Vicky fa il provino da Portiere e vola bene. Ma per lei il Club di Incantesimi viene prima, e Angelina sceglie un altro.',
    },
  },
  vickyFrobisherRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who gets the place', it: 'Ragazzo che ottiene il posto' },
    summary: {
      en: 'Ron does not fly as well as Vicky at the trial. He becomes the new Gryffindor Keeper all the same.',
      it: 'Al provino Ron non vola bene quanto Vicky. Diventa comunque il nuovo Portiere di Grifondoro.',
    },
  },
  vickyFrobisherGeoffrey: {
    character: 'geoffrey-hooper',
    type: { en: 'Rival at the trial', it: 'Rivale al provino' },
    summary: {
      en: 'Geoffrey wants the Keeper’s place as well. He flies better than Ron too, and he is not chosen either.',
      it: 'Anche Geoffrey vuole il posto di Portiere. Vola meglio di Ron anche lui, e nemmeno lui viene scelto.',
    },
  },
  // geoffrey-hooper
  geoffreyHooperAngelina: {
    character: 'angelina-johnson',
    type: {
      en: 'Captain who turns him down',
      it: 'Capitana che non lo sceglie',
    },
    summary: {
      en: 'Geoffrey flies well when he tries out for Keeper. Angelina does not pick him, because he complains all the time.',
      it: 'Geoffrey vola bene al provino da Portiere. Angelina non lo prende, perché si lamenta sempre.',
    },
  },
  geoffreyHooperRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who gets the place', it: 'Ragazzo che ottiene il posto' },
    summary: {
      en: 'Geoffrey does better than Ron at the trial. Ron gets into the Gryffindor team in his place.',
      it: 'Al provino Geoffrey se la cava meglio di Ron. È Ron a entrare nella squadra di Grifondoro al suo posto.',
    },
  },
  geoffreyHooperVicky: {
    character: 'vicky-frobisher',
    type: { en: 'Rival at the trial', it: 'Rivale al provino' },
    summary: {
      en: 'Vicky tries out for the same place as Geoffrey. Angelina has a reason to say no to each of them.',
      it: 'Vicky fa il provino per lo stesso posto di Geoffrey. Angelina ha un motivo per dire di no a tutti e due.',
    },
  },
  // griselda-marchbanks
  griseldaMarchbanksUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inquisitor she protests against',
      it: 'Inquisitore contro cui protesta',
    },
    summary: {
      en: 'Umbridge becomes High Inquisitor of Hogwarts. Griselda Marchbanks leaves the Wizengamot in protest.',
      it: 'La Umbridge diventa Inquisitore Supremo di Hogwarts. Griselda Marchbanks lascia il Wizengamot per protesta.',
    },
  },
  griseldaMarchbanksOgden: {
    character: 'tiberius-ogden',
    type: {
      en: 'Colleague who resigns with her',
      it: 'Collega che si dimette con lei',
    },
    summary: {
      en: 'Tiberius Ogden gives up his seat in the Wizengamot together with Griselda Marchbanks.',
      it: 'Tiberius Ogden lascia il suo posto nel Wizengamot insieme a Griselda Marchbanks.',
    },
  },
  griseldaMarchbanksFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister she criticises', it: 'Ministro che critica' },
    summary: {
      en: 'Griselda Marchbanks says that Hogwarts is a school. It should not be run from Fudge’s office.',
      it: 'Griselda Marchbanks dice che Hogwarts è una scuola. Non deve essere comandata dall’ufficio di Caramell.',
    },
  },
  griseldaMarchbanksDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose side she takes',
      it: 'Preside di cui prende le parti',
    },
    summary: {
      en: 'The Ministry wants more power over Dumbledore’s school. Griselda Marchbanks takes his side.',
      it: 'Il Ministero vuole più potere sulla scuola di Silente. Griselda Marchbanks sta dalla parte di lui.',
    },
  },
  griseldaMarchbanksDumbledoreExam: {
    character: 'albus-dumbledore',
    type: {
      en: 'Student she once examined',
      it: 'Studente che ha esaminato un tempo',
    },
    summary: {
      en: 'Long ago Griselda Marchbanks examined Dumbledore. She had never seen anyone do such things with a wand.',
      it: 'Molto tempo fa Griselda Marchbanks ha esaminato Silente. Non aveva mai visto nessuno fare cose simili con una bacchetta.',
    },
  },
  griseldaMarchbanksUmbridgeExam: {
    character: 'dolores-umbridge',
    type: {
      en: 'Woman she is not afraid of',
      it: 'Donna che non la intimidisce',
    },
    summary: {
      en: 'On the day she arrives at Hogwarts Umbridge tells her that the Ministry will soon catch Dumbledore. Griselda Marchbanks answers that she doubts it.',
      it: 'Il giorno del suo arrivo a Hogwarts la Umbridge le dice che il Ministero prenderà presto Silente. Griselda Marchbanks risponde che ne dubita.',
    },
  },
  griseldaMarchbanksHarry: {
    character: 'harry-potter',
    type: { en: 'Student she examines', it: 'Studente che esamina' },
    summary: {
      en: 'Harry reads her palm in the Divination exam. He mixes up the lines, and tells her that she should already be dead.',
      it: 'All’esame di Divinazione Harry le legge la mano. Confonde le linee, e le dice che dovrebbe essere già morta.',
    },
  },
  griseldaMarchbanksTofty: {
    character: 'professor-tofty',
    type: { en: 'Fellow examiner', it: 'Collega esaminatore' },
    summary: {
      en: 'Professor Tofty comes to Hogwarts with Griselda Marchbanks. They examine the students for their O.W.L.s.',
      it: 'Il professor Tofty arriva a Hogwarts con Griselda Marchbanks. Esaminano gli studenti per i G.U.F.O.',
    },
  },
  griseldaMarchbanksNeville: {
    character: 'neville-longbottom',
    type: { en: 'Her friend’s grandson', it: 'Nipote della sua amica' },
    summary: {
      en: 'Draco boasts that his family knows Griselda Marchbanks. Neville says that she is a friend of his grandmother’s.',
      it: 'Draco si vanta che la sua famiglia conosce Griselda Marchbanks. Neville dice che è un’amica di sua nonna.',
    },
  },
  // michael-corner
  michaelCornerGinny: {
    character: 'ginny-weasley',
    type: { en: 'His girlfriend', it: 'La sua ragazza' },
    summary: {
      en: 'Michael and Ginny met at the Yule Ball. He comes to the meeting in the Hog’s Head because of her.',
      it: 'Michael e Ginny si sono conosciuti al Ballo del Ceppo. Lui va alla riunione alla Testa di Porco grazie a lei.',
    },
  },
  michaelCornerRon: {
    character: 'ron-weasley',
    type: { en: 'Girlfriend’s brother', it: 'Fratello della sua ragazza' },
    summary: {
      en: 'Ron finds out from Hermione that his sister is going out with Michael. He is not happy about it.',
      it: 'Ron scopre da Hermione che la sorella sta con Michael. Non ne è contento.',
    },
  },
  michaelCornerAnthony: {
    character: 'anthony-goldstein',
    type: { en: 'Friend in his house', it: 'Amico della sua casa' },
    summary: {
      en: 'Anthony is in Ravenclaw like Michael. They join Harry’s secret lessons together.',
      it: 'Anthony è a Corvonero come Michael. Si uniscono insieme alle lezioni segrete di Harry.',
    },
  },
  michaelCornerTerry: {
    character: 'terry-boot',
    type: { en: 'Friend in his house', it: 'Amico della sua casa' },
    summary: {
      en: 'Terry comes to the Hog’s Head with Michael and Anthony. All three are in Ravenclaw.',
      it: 'Terry va alla Testa di Porco con Michael e Anthony. Sono tutti e tre di Corvonero.',
    },
  },
  michaelCornerHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who agrees to teach him defence',
      it: 'Ragazzo che accetta di insegnargli a difendersi',
    },
    summary: {
      en: 'Michael wants to learn how to defend himself, and Harry agrees to teach.',
      it: 'Michael vuole imparare a difendersi, e Harry accetta di insegnare.',
    },
  },
  michaelCornerGinnyEnd: {
    character: 'ginny-weasley',
    type: { en: 'Girl who leaves him', it: 'Ragazza che lo lascia' },
    summary: {
      en: 'Gryffindor beats Ravenclaw at Quidditch, and Michael sulks about it. Ginny ends things with him.',
      it: 'Grifondoro batte Corvonero a Quidditch, e Michael ci resta male. Ginny lo lascia.',
    },
  },
  michaelCornerCho: {
    character: 'cho-chang',
    type: { en: 'Girl he goes out with next', it: 'Ragazza con cui esce dopo' },
    summary: {
      en: 'Michael comforts Cho after the lost match. By the end of the year the two are going out together.',
      it: 'Michael consola Cho dopo la partita persa. Alla fine dell’anno i due stanno insieme.',
    },
  },
  // zacharias-smith
  zachariasSmithHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he does not trust', it: 'Ragazzo di cui non si fida' },
    summary: {
      en: 'Zacharias asks Harry for proof that Voldemort is back. He wants to hear how Cedric died.',
      it: 'Zacharias chiede a Harry le prove che Voldemort è tornato. Vuole sentire come è morto Cedric.',
    },
  },
  zachariasSmithHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who calls the meeting',
      it: 'Ragazza che organizza la riunione',
    },
    summary: {
      en: 'Hermione wants the meeting to be about learning defence. Zacharias keeps asking about Voldemort.',
      it: 'Hermione vuole che alla riunione si parli di imparare a difendersi. Zacharias continua a chiedere di Voldemort.',
    },
  },
  zachariasSmithFred: {
    character: 'fred-weasley',
    type: { en: 'Boy who threatens him', it: 'Ragazzo che lo minaccia' },
    summary: {
      en: 'Zacharias keeps criticising at the meeting. He stops only when Fred and George threaten him with a long metal tool.',
      it: 'Alla riunione Zacharias continua a criticare. Smette solo quando Fred e George lo minacciano con un lungo attrezzo di metallo.',
    },
  },
  zachariasSmithRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who cannot stand him', it: 'Ragazzo che non lo sopporta' },
    summary: {
      en: 'Zacharias doubts what Harry says about Voldemort. Ron takes a dislike to him at once.',
      it: 'Zacharias dubita di quello che Harry dice su Voldemort. A Ron diventa subito antipatico.',
    },
  },
  zachariasSmithHarryLessons: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose lessons he looks down on',
      it: 'Ragazzo di cui disprezza le lezioni',
    },
    summary: {
      en: 'Harry starts with the spell to disarm. Zacharias thinks that it is useless against Voldemort, but he stays.',
      it: 'Harry comincia con l’incantesimo per disarmare. Zacharias pensa che contro Voldemort sia inutile, ma resta.',
    },
  },
  zachariasSmithAnthony: {
    character: 'anthony-goldstein',
    type: { en: 'Boy he practises with', it: 'Ragazzo con cui si esercita' },
    summary: {
      en: 'Zacharias practises with Anthony. His wand keeps flying out of his hand, and he cannot see why.',
      it: 'Zacharias si esercita con Anthony. La bacchetta continua a volargli via di mano, e lui non capisce perché.',
    },
  },
  zachariasSmithFredTrick: {
    character: 'fred-weasley',
    type: {
      en: 'Boy who disarms him in secret',
      it: 'Ragazzo che lo disarma di nascosto',
    },
    summary: {
      en: 'Each time Zacharias opens his mouth to cast a spell, Fred and George make his wand fly away.',
      it: 'Ogni volta che Zacharias apre bocca per lanciare un incantesimo, Fred e George gli fanno volare via la bacchetta.',
    },
  },
  zachariasSmithKirke: {
    character: 'andrew-kirke',
    type: { en: 'Player he frightens', it: 'Giocatore che spaventa' },
    summary: {
      en: 'Hufflepuff plays Gryffindor. Zacharias flies at Andrew, who cries out and falls off his broom.',
      it: 'Tassorosso gioca contro Grifondoro. Zacharias vola addosso ad Andrew, che grida e cade dalla scopa.',
    },
  },
  zachariasSmithSummerby: {
    character: 'summerby',
    type: { en: 'Team-mate', it: 'Compagno di squadra' },
    summary: {
      en: 'Summerby is the Seeker of Hufflepuff, and Zacharias plays in the same team. They win against Gryffindor by ten points.',
      it: 'Summerby è nella squadra di Tassorosso come Zacharias, e gioca da Cercatore. Battono Grifondoro per dieci punti.',
    },
  },
  // marietta-edgecombe
  mariettaEdgecombeCho: {
    character: 'cho-chang',
    type: {
      en: 'Friend who brings her along',
      it: 'Amica che la porta con sé',
    },
    summary: {
      en: 'Cho takes Marietta to the secret lessons. Marietta would rather not be there.',
      it: 'Cho porta Marietta alle lezioni segrete. Marietta preferirebbe non esserci.',
    },
  },
  mariettaEdgecombeHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who teaches the group',
      it: 'Ragazzo che insegna al gruppo',
    },
    summary: {
      en: 'Harry teaches the group how to defend itself. Marietta comes only because her friend wants to.',
      it: 'Harry insegna al gruppo a difendersi. Marietta viene solo perché lo vuole la sua amica.',
    },
  },
  mariettaEdgecombeUmbridge: {
    character: 'dolores-umbridge',
    type: {
      en: 'Woman she tells the secret to',
      it: 'Donna a cui rivela il segreto',
    },
    summary: {
      en: 'Marietta goes to Umbridge and tells her where the students meet. Umbridge catches Harry that same evening.',
      it: 'Marietta va dalla Umbridge e le dice dove si riuniscono gli studenti. La sera stessa la Umbridge cattura Harry.',
    },
  },
  mariettaEdgecombeHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who jinxed the list',
      it: 'Ragazza che ha stregato la lista',
    },
    summary: {
      en: 'Hermione put a jinx on the list of names. When Marietta gives the group away, the word SNEAK appears on her face.',
      it: 'Hermione ha stregato la lista dei nomi. Quando Marietta tradisce il gruppo, sul viso le compare la parola SPIA.',
    },
  },
  mariettaEdgecombeMother: {
    character: 'madam-edgecombe',
    type: { en: 'Her mother', it: 'Sua madre' },
    summary: {
      en: 'Marietta’s mother works for the Ministry. She has told her daughter not to cross Umbridge.',
      it: 'La madre di Marietta lavora per il Ministero. Ha detto alla figlia di non mettersi contro la Umbridge.',
    },
  },
  mariettaEdgecombeKingsley: {
    character: 'kingsley-shacklebolt',
    type: {
      en: 'Auror who changes her memory',
      it: 'Auror che le modifica la memoria',
    },
    summary: {
      en: 'Marietta is about to be questioned in front of Fudge. Kingsley secretly changes her memory, and she denies everything.',
      it: 'Marietta sta per essere interrogata davanti a Caramell. Kingsley le modifica la memoria di nascosto, e lei nega tutto.',
    },
  },
  mariettaEdgecombeChoLoyal: {
    character: 'cho-chang',
    type: { en: 'Friend who defends her', it: 'Amica che la difende' },
    summary: {
      en: 'Marietta gives the secret group away. Cho tells Harry that she made a mistake, and stays her friend.',
      it: 'Marietta tradisce il gruppo segreto. Cho dice a Harry che ha fatto un errore, e resta sua amica.',
    },
  },
  // barnabas-the-barmy
  barnabasTheBarmyDobby: {
    character: 'dobby',
    type: {
      en: 'Elf who knows the room opposite',
      it: 'Elfo che conosce la stanza di fronte',
    },
    summary: {
      en: 'A tapestry shows Barnabas and his trolls. Dobby knows that the Room of Requirement is just opposite.',
      it: 'Un arazzo mostra Barnaba e i suoi troll. Dobby sa che proprio di fronte c’è la Stanza delle Necessità.',
    },
  },
  barnabasTheBarmyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who looks for the room',
      it: 'Ragazzo che cerca la stanza',
    },
    summary: {
      en: 'Harry walks up and down in front of Barnabas’s tapestry, thinking of what he needs. A door appears in the wall.',
      it: 'Harry cammina avanti e indietro davanti all’arazzo di Barnaba, pensando a ciò che gli serve. Nel muro compare una porta.',
    },
  },
  // theodore-nott
  theodoreNottMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls his name', it: 'Insegnante che lo chiama' },
    summary: {
      en: 'McGonagall calls the new students one at a time. Nott is on the list in the same year as Harry.',
      it: 'La McGranitt chiama i nuovi studenti uno alla volta. Nott è nell’elenco, nello stesso anno di Harry.',
    },
  },
  theodoreNottHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Like every new student, Nott puts on the Sorting Hat in front of the whole school.',
      it: 'Come ogni nuovo studente, Nott si mette il Cappello Parlante davanti a tutta la scuola.',
    },
  },
  theodoreNottFather: {
    character: 'mr-nott',
    type: { en: 'His father', it: 'Suo padre' },
    summary: {
      en: 'In The Quibbler Harry gives the names of the Death Eaters who came back to Voldemort. Theodore’s father is one of them.',
      it: 'Sul Cavillo Harry fa i nomi dei Mangiamorte tornati da Voldemort. Il padre di Theodore è uno di loro.',
    },
  },
  theodoreNottHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who names his father',
      it: 'Ragazzo che fa il nome di suo padre',
    },
    summary: {
      en: 'Harry’s interview names Theodore’s father. In the library Theodore and his friends look at him and whisper.',
      it: 'Nella sua intervista Harry fa il nome del padre di Theodore. In biblioteca Theodore e gli altri lo guardano e bisbigliano.',
    },
  },
  theodoreNottDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy with the same trouble',
      it: 'Ragazzo con lo stesso problema',
    },
    summary: {
      en: 'Draco’s father is named in the interview as well. Harry sees him in the library with Theodore, Crabbe and Goyle.',
      it: 'L’intervista fa anche il nome del padre di Draco. Harry lo vede in biblioteca con Theodore, Tiger e Goyle.',
    },
  },
  theodoreNottHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who knows who he is', it: 'Ragazza che sa chi è' },
    summary: {
      en: 'Harry does not know the thin boy in the library. Hermione tells him that it is Theodore Nott.',
      it: 'Harry non conosce il ragazzo magro in biblioteca. Hermione gli dice che è Theodore Nott.',
    },
  },
  // andrew-kirke
  andrewKirkeSloper: {
    character: 'jack-sloper',
    type: { en: 'Other new Beater', it: 'Altro nuovo Battitore' },
    summary: {
      en: 'Andrew and Jack are the new Beaters of Gryffindor. Neither of them is very good.',
      it: 'Andrew e Jack sono i nuovi Battitori di Grifondoro. Nessuno dei due è un granché.',
    },
  },
  andrewKirkeFred: {
    character: 'fred-weasley',
    type: {
      en: 'Beater whose place is empty',
      it: 'Battitore di cui si è liberato il posto',
    },
    summary: {
      en: 'Umbridge bans Fred and George from Quidditch for life. Andrew is one of the two who take over.',
      it: 'La Umbridge vieta per sempre il Quidditch a Fred e George. Andrew è uno dei due che li sostituiscono.',
    },
  },
  andrewKirkeAngelina: {
    character: 'angelina-johnson',
    type: { en: 'Captain who picks him', it: 'Capitana che lo sceglie' },
    summary: {
      en: 'Angelina has to find two new Beaters in a hurry. She takes Andrew, though he does not impress her.',
      it: 'Angelina deve trovare in fretta due nuovi Battitori. Prende Andrew, anche se non la convince.',
    },
  },
  andrewKirkeZacharias: {
    character: 'zacharias-smith',
    type: {
      en: 'Opponent who frightens him',
      it: 'Avversario che lo spaventa',
    },
    summary: {
      en: 'Zacharias does nothing but fly towards him. Andrew cries out and falls off his broom.',
      it: 'Zacharias non fa altro che volare verso di lui. Andrew grida e cade dalla scopa.',
    },
  },
  andrewKirkeRon: {
    character: 'ron-weasley',
    type: {
      en: 'Keeper he carries in triumph',
      it: 'Portiere che porta in trionfo',
    },
    summary: {
      en: 'Ron saves the last match, and Gryffindor wins the Cup. Andrew helps to carry him on their shoulders.',
      it: 'Ron salva l’ultima partita, e Grifondoro vince la Coppa. Andrew è tra quelli che lo portano in spalla.',
    },
  },
  // jack-sloper
  jackSloperKirke: {
    character: 'andrew-kirke',
    type: { en: 'Other new Beater', it: 'Altro nuovo Battitore' },
    summary: {
      en: 'Jack and Andrew become Beaters together, after Gryffindor has lost its old ones.',
      it: 'Jack e Andrew diventano Battitori insieme, dopo che Grifondoro ha perso quelli di prima.',
    },
  },
  jackSloperGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Beater whose place is empty',
      it: 'Battitore di cui si è liberato il posto',
    },
    summary: {
      en: 'Umbridge bans George and Fred from Quidditch. Jack gets one of their places.',
      it: 'La Umbridge vieta il Quidditch a George e Fred. Jack prende uno dei loro posti.',
    },
  },
  jackSloperAngelina: {
    character: 'angelina-johnson',
    type: { en: 'Captain who picks him', it: 'Capitana che lo sceglie' },
    summary: {
      en: 'Jack tries out for Beater in front of Angelina. She has nobody better, and takes him.',
      it: 'Jack fa il provino da Battitore davanti ad Angelina. Lei non ha nessuno di meglio, e lo prende.',
    },
  },
  jackSloperAngelinaHit: {
    character: 'angelina-johnson',
    type: {
      en: 'Captain he hits by mistake',
      it: 'Capitana che colpisce per sbaglio',
    },
    summary: {
      en: 'In the match against Hufflepuff Jack swings his bat at a Bludger. He hits Angelina in the mouth instead.',
      it: 'Nella partita contro Tassorosso Jack cerca di colpire un Bolide con la mazza. Colpisce invece Angelina sulla bocca.',
    },
  },
  // madam-puddifoot
  madamPuddifootHarry: {
    character: 'harry-potter',
    type: {
      en: 'Customer on Valentine’s Day',
      it: 'Cliente il giorno di San Valentino',
    },
    summary: {
      en: 'Harry comes to Madam Puddifoot’s tea shop with Cho. He feels out of place among all the couples.',
      it: 'Harry va con Cho nella sala da tè di Madama Piediburro. In mezzo a tutte quelle coppie si sente a disagio.',
    },
  },
  madamPuddifootCho: {
    character: 'cho-chang',
    type: {
      en: 'Customer on Valentine’s Day',
      it: 'Cliente il giorno di San Valentino',
    },
    summary: {
      en: 'Cho likes Madam Puddifoot’s tea shop, and takes Harry there. They quarrel, and she leaves in tears.',
      it: 'A Cho piace la sala da tè di Madama Piediburro, e ci porta Harry. I due litigano, e lei se ne va in lacrime.',
    },
  },
  madamPuddifootRoger: {
    character: 'roger-davies',
    type: { en: 'Customer at the next table', it: 'Cliente al tavolo accanto' },
    summary: {
      en: 'Roger is in the tea shop with his girlfriend that day. They sit right beside Harry and Cho.',
      it: 'Quel giorno Roger è nella sala da tè con la sua ragazza. Sono seduti proprio accanto a Harry e Cho.',
    },
  },
  // summerby
  summerbyGinny: {
    character: 'ginny-weasley',
    type: {
      en: 'Seeker who beats him to the Snitch',
      it: 'Cercatrice che gli soffia il Boccino',
    },
    summary: {
      en: 'Ginny catches the Snitch from under Summerby’s nose. Hufflepuff still wins by ten points.',
      it: 'Ginny prende il Boccino sotto il naso a Summerby. Tassorosso vince lo stesso per dieci punti.',
    },
  },
  summerbyCedric: {
    character: 'cedric-diggory',
    type: { en: 'Seeker before him', it: 'Cercatore prima di lui' },
    summary: {
      en: 'Cedric was the Seeker of Hufflepuff until he died. Summerby plays in his place.',
      it: 'Cedric era il Cercatore di Tassorosso fino alla sua morte. Summerby gioca al suo posto.',
    },
  },
  summerbyZacharias: {
    character: 'zacharias-smith',
    type: { en: 'Team-mate', it: 'Compagno di squadra' },
    summary: {
      en: 'Zacharias plays for Hufflepuff too. In the match against Gryffindor he frightens one of the other team’s Beaters.',
      it: 'Anche Zacharias gioca per Tassorosso. Nella partita contro Grifondoro spaventa uno dei Battitori avversari.',
    },
  },
  // bradley
  bradleyRon: {
    character: 'ron-weasley',
    type: { en: 'Keeper who stops the shot', it: 'Portiere che para il tiro' },
    summary: {
      en: 'Bradley comes flying towards the Gryffindor goal. Ron guesses right, and saves the shot.',
      it: 'Bradley arriva in volo verso la porta di Grifondoro. Ron indovina, e para il tiro.',
    },
  },
  bradleyRoger: {
    character: 'roger-davies',
    type: { en: 'Team captain', it: 'Capitano della squadra' },
    summary: {
      en: 'Roger is the captain of Ravenclaw. In the final he scores first, and Bradley plays beside him as a Chaser.',
      it: 'Roger è il capitano di Corvonero. Nella finale segna per primo, e Bradley gioca con lui da Cacciatore.',
    },
  },
  bradleyCho: {
    character: 'cho-chang',
    type: {
      en: 'Seeker in the same team',
      it: 'Cercatrice della stessa squadra',
    },
    summary: {
      en: 'Cho is the Seeker of Ravenclaw, where Bradley is a Chaser. Ginny catches the Snitch before her, and they lose.',
      it: 'Cho è la Cercatrice di Corvonero, dove Bradley gioca da Cacciatore. Ginny prende il Boccino prima di lei, e perdono.',
    },
  },
  bradleyChambers: {
    character: 'chambers',
    type: {
      en: 'Chaser in the same team',
      it: 'Cacciatore della stessa squadra',
    },
    summary: {
      en: 'Chambers plays for Ravenclaw too. Ron keeps out a shot from each of them.',
      it: 'Anche Chambers gioca per Corvonero. Ron para un tiro a tutti e due.',
    },
  },
  // chambers
  chambersRon: {
    character: 'ron-weasley',
    type: { en: 'Keeper who stops the shot', it: 'Portiere che para il tiro' },
    summary: {
      en: 'Ron is proud of his saves in the final. He tells his friends how he kept out the shot from Chambers.',
      it: 'Ron è fiero delle sue parate nella finale. Racconta agli amici come ha fermato il tiro di Chambers.',
    },
  },
  chambersBradley: {
    character: 'bradley',
    type: {
      en: 'Chaser in the same team',
      it: 'Cacciatore della stessa squadra',
    },
    summary: {
      en: 'Bradley and Chambers both try to score against Gryffindor. Ron stops them both.',
      it: 'Sia Bradley sia Chambers cercano di segnare contro Grifondoro. Ron li ferma tutti e due.',
    },
  },
  chambersRoger: {
    character: 'roger-davies',
    type: { en: 'Team captain', it: 'Capitano della squadra' },
    summary: {
      en: 'Roger leads the Ravenclaw team in which Chambers plays. Gryffindor wins the final against them.',
      it: 'Roger guida la squadra di Corvonero in cui gioca Chambers. Grifondoro vince la finale contro di loro.',
    },
  },
  chambersCho: {
    character: 'cho-chang',
    type: {
      en: 'Seeker in the same team',
      it: 'Cercatrice della stessa squadra',
    },
    summary: {
      en: 'Cho looks for the Snitch for Ravenclaw while Chambers tries to score.',
      it: 'Cho cerca il Boccino per Corvonero mentre Chambers prova a segnare.',
    },
  },
  // eddie-carmichael
  eddieCarmichaelHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Prefect who pours his potion away',
      it: 'Prefetta che butta via la sua pozione',
    },
    summary: {
      en: 'Hermione catches Eddie selling a potion for the brain. She takes the bottle and pours it away.',
      it: 'Hermione sorprende Eddie mentre vende una pozione per il cervello. Gli toglie la bottiglia e la svuota.',
    },
  },
  eddieCarmichaelRon: {
    character: 'ron-weasley',
    type: {
      en: 'Student who wants to buy it',
      it: 'Studente che vuole comprarla',
    },
    summary: {
      en: 'Ron is worried about the exams. Eddie offers him a potion for twelve Galleons, and he is ready to pay.',
      it: 'Ron è preoccupato per gli esami. Eddie gli offre una pozione per dodici galeoni, e lui è pronto a pagare.',
    },
  },
  eddieCarmichaelHarry: {
    character: 'harry-potter',
    type: { en: 'Student he offers it to', it: 'Studente a cui la offre' },
    summary: {
      en: 'Eddie tells Harry and Ron that the potion helped him to get nine top marks.',
      it: 'Eddie racconta a Harry e Ron che grazie alla pozione ha preso nove voti eccellenti.',
    },
  },
  eddieCarmichaelBaruffio: {
    character: 'baruffio',
    type: {
      en: 'Wizard whose name is on the potion',
      it: 'Mago che dà il nome alla pozione',
    },
    summary: {
      en: 'Eddie’s potion is called Baruffio’s Brain Elixir. Baruffio is known for a spell that he got wrong.',
      it: 'La pozione di Eddie porta il nome di Baruffio. Baruffio è noto per un incantesimo sbagliato.',
    },
  },
  // harold-dingle
  haroldDingleHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Prefect who takes his powder',
      it: 'Prefetta che gli sequestra la polvere',
    },
    summary: {
      en: 'Harold says that he sells powdered dragon claw. Hermione takes it away: it is only dried Doxy droppings.',
      it: 'Harold dice di vendere artiglio di drago in polvere. Hermione glielo sequestra: è solo sterco di Doxy essiccato.',
    },
  },
  haroldDingleRon: {
    character: 'ron-weasley',
    type: {
      en: 'Student who wants the powder',
      it: 'Studente che vuole la polvere',
    },
    summary: {
      en: 'Ron likes the idea of dragon claw before the exams. Hermione tells him what Harold is really selling.',
      it: 'A Ron piace l’idea dell’artiglio di drago prima degli esami. Hermione gli spiega che cosa vende davvero Harold.',
    },
  },
  haroldDingleSeamus: {
    character: 'seamus-finnigan',
    type: {
      en: 'Student he offers a drink',
      it: 'Studente a cui offre da bere',
    },
    summary: {
      en: 'The exams are almost over, and Seamus wants to celebrate. Harold says that he can get some Firewhisky.',
      it: 'Gli esami sono quasi finiti, e Seamus vuole festeggiare. Harold dice che può procurare del Whisky Incendiario.',
    },
  },
  haroldDingleDean: {
    character: 'dean-thomas',
    type: {
      en: 'Student he offers a drink',
      it: 'Studente a cui offre da bere',
    },
    summary: {
      en: 'Dean plans with Seamus how to celebrate the end of the exams. Harold has offered them Firewhisky.',
      it: 'Dean progetta con Seamus come festeggiare la fine degli esami. Harold ha offerto loro del Whisky Incendiario.',
    },
  },
  // daphne-greengrass
  daphneGreengrassHermione: {
    character: 'hermione-granger',
    type: { en: 'Student called with her', it: 'Studentessa chiamata con lei' },
    summary: {
      en: 'Daphne and Hermione go in together for the practical Charms exam. The names are called in alphabetical order.',
      it: 'Daphne e Hermione entrano insieme per l’esame pratico di Incantesimi. I nomi vengono chiamati in ordine alfabetico.',
    },
  },
  daphneGreengrassGoyle: {
    character: 'goyle',
    type: { en: 'Student called with her', it: 'Studente chiamato con lei' },
    summary: {
      en: 'Goyle is in the same small group as Daphne when the Charms exam begins.',
      it: 'All’inizio dell’esame di Incantesimi Goyle è nello stesso gruppetto di Daphne.',
    },
  },
  daphneGreengrassAnthony: {
    character: 'anthony-goldstein',
    type: { en: 'Student called with her', it: 'Studente chiamato con lei' },
    summary: {
      en: 'Anthony is called to the Charms exam at the same time as Daphne.',
      it: 'Anthony viene chiamato all’esame di Incantesimi insieme a Daphne.',
    },
  },
  // professor-tofty
  professorToftyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student he asks for a Patronus',
      it: 'Studente a cui chiede un Patronus',
    },
    summary: {
      en: 'Professor Tofty examines Harry in Defence Against the Dark Arts. For an extra point he asks him to conjure his Patronus.',
      it: 'Il professor Tofty esamina Harry in Difesa contro le Arti Oscure. Per un punto in più gli chiede di evocare il suo Patronus.',
    },
  },
  professorToftyOgden: {
    character: 'tiberius-ogden',
    type: {
      en: 'Friend who tells him about Harry',
      it: 'Amico che gli parla di Harry',
    },
    summary: {
      en: 'Tiberius Ogden has told Professor Tofty that Harry can conjure a Patronus. That is why he asks to see it.',
      it: 'Tiberius Ogden ha detto al professor Tofty che Harry sa evocare un Patronus. Per questo lui chiede di vederlo.',
    },
  },
  professorToftyMarchbanks: {
    character: 'griselda-marchbanks',
    type: { en: 'Fellow examiner', it: 'Collega esaminatrice' },
    summary: {
      en: 'Griselda Marchbanks leads the examiners who come to Hogwarts. Professor Tofty is one of them.',
      it: 'Griselda Marchbanks guida gli esaminatori che arrivano a Hogwarts. Il professor Tofty è uno di loro.',
    },
  },
  professorToftyHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he sees attacked', it: 'Uomo che vede aggredire' },
    summary: {
      en: 'During the Astronomy exam Hagrid is attacked outside his hut. Professor Tofty watches from the tower with the students.',
      it: 'Durante l’esame di Astronomia Hagrid viene aggredito davanti alla capanna. Il professor Tofty guarda dalla torre con gli studenti.',
    },
  },
  professorToftyMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher he sees struck down',
      it: 'Insegnante che vede cadere',
    },
    summary: {
      en: 'Four spells hit McGonagall without warning. Professor Tofty is outraged, and forgets about the exam.',
      it: 'Quattro incantesimi colpiscono la McGranitt senza preavviso. Il professor Tofty è indignato, e si dimentica dell’esame.',
    },
  },
  // stebbins-snapes-year
  stebbinsSnapesYearFlitwick: {
    character: 'flitwick',
    type: { en: 'Teacher at the exam', it: 'Insegnante all’esame' },
    summary: {
      en: 'The time for the exam is over, but Stebbins is still writing. Flitwick says to put the quill down.',
      it: 'Il tempo dell’esame è scaduto, ma Stebbins scrive ancora. Vitious dice di posare la penna.',
    },
  },
  stebbinsSnapesYearJames: {
    character: 'james-potter',
    type: { en: 'Student at the same exam', it: 'Studente allo stesso esame' },
    summary: {
      en: 'James takes the exam in the same hall as Stebbins. Harry sees them both in Snape’s memory.',
      it: 'James fa l’esame nella stessa sala di Stebbins. Harry li vede tutti e due nel ricordo di Piton.',
    },
  },
  stebbinsSnapesYearSnape: {
    character: 'severus-snape',
    type: { en: 'Student at the same exam', it: 'Studente allo stesso esame' },
    summary: {
      en: 'Snape takes the exam with Stebbins. Harry sees them because he is inside Snape’s memory.',
      it: 'Piton fa l’esame insieme a Stebbins. Harry li vede perché si trova nel ricordo di Piton.',
    },
  },
  stebbinsSnapesYearSirius: {
    character: 'sirius-black',
    type: { en: 'Student at the same exam', it: 'Studente allo stesso esame' },
    summary: {
      en: 'Sirius takes the same exam as Stebbins, together with his friend James.',
      it: 'Sirius fa lo stesso esame di Stebbins, insieme al suo amico James.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixHogwartsLinks

export const phoenixHogwartsRelationships = {
  'anthony-goldstein': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [links.anthonyGoldsteinPadma, links.anthonyGoldsteinHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: [
        links.anthonyGoldsteinMichael,
        links.anthonyGoldsteinTerry,
        links.anthonyGoldsteinHermioneMeeting,
        links.anthonyGoldsteinPadma,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.anthonyGoldsteinHarry,
        links.anthonyGoldsteinMichael,
        links.anthonyGoldsteinTerry,
        links.anthonyGoldsteinZacharias,
        links.anthonyGoldsteinPadma,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.anthonyGoldsteinHarryTrain,
        links.anthonyGoldsteinDraco,
        links.anthonyGoldsteinMichael,
        links.anthonyGoldsteinTerry,
        links.anthonyGoldsteinPadma,
      ],
    },
  ],
  'great-uncle-algie': [
    {
      ...NOT_SHOWN,
      chapter: 7,
      value: [
        links.greatUncleAlgieNeville,
        links.greatUncleAlgieTrevor,
        links.greatUncleAlgieGran,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.greatUncleAlgiePlant,
        links.greatUncleAlgieTrevor,
        links.greatUncleAlgieGran,
      ],
    },
  ],
  'nevilles-grandmother': [
    {
      ...NOT_SHOWN,
      chapter: 6,
      film: 1,
      value: [links.nevillesGrandmotherNeville],
    },
    {
      ...NOT_SHOWN,
      chapter: 7,
      value: [
        links.nevillesGrandmotherNevilleRaised,
        links.nevillesGrandmotherAlgie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: [
        links.nevillesGrandmotherRemembrall,
        links.nevillesGrandmotherAlgie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 42,
      film: 3,
      value: [
        links.nevillesGrandmotherNeville,
        links.nevillesGrandmotherSnape,
        links.nevillesGrandmotherLupin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.nevillesGrandmotherHowler,
        links.nevillesGrandmotherSnape,
        links.nevillesGrandmotherLupin,
        links.nevillesGrandmotherAlgie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.nevillesGrandmotherHowler,
        links.nevillesGrandmotherFrank,
        links.nevillesGrandmotherSnape,
        links.nevillesGrandmotherAlgie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.nevillesGrandmotherHowler,
        links.nevillesGrandmotherFrank,
        links.nevillesGrandmotherHarry,
        links.nevillesGrandmotherDumbledore,
        links.nevillesGrandmotherAlgie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.nevillesGrandmotherNevilleWard,
        links.nevillesGrandmotherFrankWard,
        links.nevillesGrandmotherAlice,
        links.nevillesGrandmotherHarry,
        links.nevillesGrandmotherDumbledore,
      ],
    },
  ],
  'euan-abercrombie': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.euanAbercrombieHat,
        links.euanAbercrombieHarry,
        links.euanAbercrombieMcGonagall,
        links.euanAbercrombieRose,
      ],
    },
  ],
  'rose-zeller': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.roseZellerHat,
        links.roseZellerMcGonagall,
        links.roseZellerEuan,
      ],
    },
  ],
  'patricia-stimpson': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: [
        links.patriciaStimpsonGeorge,
        links.patriciaStimpsonFred,
        links.patriciaStimpsonKenneth,
      ],
    },
  ],
  'kenneth-towler': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: [
        links.kennethTowlerFred,
        links.kennethTowlerGeorge,
        links.kennethTowlerPatricia,
      ],
    },
  ],
  'vicky-frobisher': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.vickyFrobisherAngelina,
        links.vickyFrobisherRon,
        links.vickyFrobisherGeoffrey,
      ],
    },
  ],
  'geoffrey-hooper': [
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.geoffreyHooperAngelina,
        links.geoffreyHooperRon,
        links.geoffreyHooperVicky,
      ],
    },
  ],
  'griselda-marchbanks': [
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.griseldaMarchbanksUmbridge,
        links.griseldaMarchbanksOgden,
        links.griseldaMarchbanksFudge,
        links.griseldaMarchbanksDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.griseldaMarchbanksDumbledoreExam,
        links.griseldaMarchbanksUmbridgeExam,
        links.griseldaMarchbanksHarry,
        links.griseldaMarchbanksTofty,
        links.griseldaMarchbanksNeville,
      ],
    },
  ],
  'michael-corner': [
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: [
        links.michaelCornerGinny,
        links.michaelCornerAnthony,
        links.michaelCornerTerry,
        links.michaelCornerRon,
        links.michaelCornerHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.michaelCornerGinnyEnd,
        links.michaelCornerCho,
        links.michaelCornerAnthony,
        links.michaelCornerTerry,
        links.michaelCornerHarry,
      ],
    },
  ],
  'zacharias-smith': [
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: [
        links.zachariasSmithHarry,
        links.zachariasSmithFred,
        links.zachariasSmithHermione,
        links.zachariasSmithRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.zachariasSmithHarryLessons,
        links.zachariasSmithFredTrick,
        links.zachariasSmithAnthony,
        links.zachariasSmithRon,
        links.zachariasSmithHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.zachariasSmithHarryLessons,
        links.zachariasSmithKirke,
        links.zachariasSmithFredTrick,
        links.zachariasSmithSummerby,
        links.zachariasSmithAnthony,
      ],
    },
  ],
  'marietta-edgecombe': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [links.mariettaEdgecombeCho, links.mariettaEdgecombeHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.mariettaEdgecombeUmbridge,
        links.mariettaEdgecombeHermione,
        links.mariettaEdgecombeCho,
        links.mariettaEdgecombeMother,
        links.mariettaEdgecombeKingsley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.mariettaEdgecombeUmbridge,
        links.mariettaEdgecombeHermione,
        links.mariettaEdgecombeChoLoyal,
        links.mariettaEdgecombeMother,
        links.mariettaEdgecombeKingsley,
      ],
    },
  ],
  'barnabas-the-barmy': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [links.barnabasTheBarmyHarry, links.barnabasTheBarmyDobby],
    },
  ],
  'theodore-nott': [
    {
      ...NOT_SHOWN,
      chapter: 7,
      value: [links.theodoreNottHat, links.theodoreNottMcGonagall],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.theodoreNottFather,
        links.theodoreNottDraco,
        links.theodoreNottHarry,
        links.theodoreNottHermione,
      ],
    },
  ],
  'andrew-kirke': [
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.andrewKirkeSloper,
        links.andrewKirkeFred,
        links.andrewKirkeAngelina,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.andrewKirkeZacharias,
        links.andrewKirkeSloper,
        links.andrewKirkeFred,
        links.andrewKirkeAngelina,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.andrewKirkeRon,
        links.andrewKirkeZacharias,
        links.andrewKirkeSloper,
        links.andrewKirkeFred,
        links.andrewKirkeAngelina,
      ],
    },
  ],
  'jack-sloper': [
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.jackSloperKirke,
        links.jackSloperGeorge,
        links.jackSloperAngelina,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.jackSloperAngelinaHit,
        links.jackSloperKirke,
        links.jackSloperGeorge,
      ],
    },
  ],
  'madam-puddifoot': [
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.madamPuddifootHarry,
        links.madamPuddifootCho,
        links.madamPuddifootRoger,
      ],
    },
  ],
  'summerby': [
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.summerbyGinny,
        links.summerbyCedric,
        links.summerbyZacharias,
      ],
    },
  ],
  'bradley': [
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [links.bradleyRoger, links.bradleyCho],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.bradleyRon,
        links.bradleyChambers,
        links.bradleyRoger,
        links.bradleyCho,
      ],
    },
  ],
  'chambers': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.chambersRon,
        links.chambersBradley,
        links.chambersRoger,
        links.chambersCho,
      ],
    },
  ],
  'eddie-carmichael': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.eddieCarmichaelHermione,
        links.eddieCarmichaelRon,
        links.eddieCarmichaelHarry,
        links.eddieCarmichaelBaruffio,
      ],
    },
  ],
  'harold-dingle': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [links.haroldDingleHermione, links.haroldDingleRon],
    },
    {
      ...NOT_SHOWN,
      chapter: 126,
      value: [
        links.haroldDingleHermione,
        links.haroldDingleSeamus,
        links.haroldDingleDean,
        links.haroldDingleRon,
      ],
    },
  ],
  'daphne-greengrass': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.daphneGreengrassHermione,
        links.daphneGreengrassGoyle,
        links.daphneGreengrassAnthony,
      ],
    },
  ],
  'professor-tofty': [
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.professorToftyHarry,
        links.professorToftyOgden,
        links.professorToftyMarchbanks,
        links.professorToftyMcGonagall,
        links.professorToftyHagrid,
      ],
    },
  ],
  'stebbins-snapes-year': [
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.stebbinsSnapesYearFlitwick,
        links.stebbinsSnapesYearSnape,
        links.stebbinsSnapesYearJames,
        links.stebbinsSnapesYearSirius,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
