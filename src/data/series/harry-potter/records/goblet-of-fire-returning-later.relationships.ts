import type { Relationship, Timeline } from '~/data/types'

import { creatureLinks as creatures } from './chamber-of-secrets-creatures.relationships'
import { hogwartsLinks as hogwarts } from './chamber-of-secrets-hogwarts.relationships'
import { studentLinks as students } from './chamber-of-secrets-students.relationships'
import { wizardingWorldLinks as wizarding } from './chamber-of-secrets-wizarding-world.relationships'
import { azkabanCreatureLinks as azkabanCreatures } from './prisoner-of-azkaban-creatures.relationships'
import { azkabanHogwartsLinks as azkabanHogwarts } from './prisoner-of-azkaban-hogwarts.relationships'
import { azkabanSecondLinks as azkabanSecond } from './prisoner-of-azkaban-returning-second.relationships'
import { azkabanWorldLinks as azkabanWorld } from './prisoner-of-azkaban-wizarding-world.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the fourth story adds to the cards of the other characters filed earlier.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletLaterLinks = {
  // molly-weasley
  mollyFredSweets4: {
    character: 'fred-weasley',
    type: {
      en: 'Son whose jokes worry her',
      it: 'Figlio i cui scherzi la preoccupano',
    },
    summary: {
      en: 'Molly is angry with Fred and George about their joke sweets. She wants them to work at the Ministry.',
      it: 'Molly è arrabbiata con Fred e George per le loro caramelle da scherzo. Vorrebbe vederli lavorare al Ministero.',
    },
  },
  mollyFredHug4: {
    character: 'fred-weasley',
    type: {
      en: 'Son she hugs in tears',
      it: 'Figlio che abbraccia in lacrime',
    },
    summary: {
      en: 'Molly shouts at Fred and George before the World Cup. After the attack there, she hugs them in tears.',
      it: 'Molly sgrida Fred e George prima della Coppa del Mondo. Dopo l’attacco li abbraccia in lacrime.',
    },
  },
  mollyHarryTask4: {
    character: 'harry-potter',
    type: {
      en: 'Boy she comes to support',
      it: 'Ragazzo che viene a sostenere',
    },
    summary: {
      en: 'Molly comes to Hogwarts with Bill Weasley, to be with Harry before the last task.',
      it: 'Molly viene a Hogwarts con Bill Weasley, per stare con Harry prima dell’ultima prova.',
    },
  },
  mollyHermioneArticle4: {
    character: 'hermione-granger',
    type: { en: 'Girl she judges wrongly', it: 'Ragazza che giudica male' },
    summary: {
      en: 'Molly believes an article that says Hermione is playing with Harry’s heart. Harry tells her that it is not true, and she is kind to Hermione again.',
      it: 'Molly crede a un articolo che dice che Hermione gioca con il cuore di Harry. Harry le spiega che non è vero, e lei torna gentile con Hermione.',
    },
  },
  mollyAmos4: {
    character: 'amos-diggory',
    type: { en: 'Father she argues with', it: 'Padre con cui discute' },
    summary: {
      en: 'Before the last task Amos is rude to Harry, and Molly answers him angrily.',
      it: 'Prima dell’ultima prova Amos è scortese con Harry, e Molly gli risponde arrabbiata.',
    },
  },
  mollyHarryHug4: {
    character: 'harry-potter',
    type: {
      en: 'Boy she holds like a mother',
      it: 'Ragazzo che stringe come una madre',
    },
    summary: {
      en: 'After the graveyard Harry is sorry that he told Cedric to take the Cup with him. Molly puts her arms around him.',
      it: 'Dopo il cimitero Harry si pente di aver detto a Cedric di prendere la Coppa con lui. Molly lo stringe tra le braccia.',
    },
  },
  mollySirius4: {
    character: 'sirius-black',
    type: { en: 'Man who frightens her', it: 'Uomo che la spaventa' },
    summary: {
      en: 'Molly has always heard that Sirius is a murderer. She screams when he changes from a dog into a man in front of her, and then learns the truth.',
      it: 'Molly ha sempre sentito dire che Sirius è un assassino. Grida quando da cane lui torna uomo davanti a lei, e poi scopre la verità.',
    },
  },
  // arthur-weasley
  arthurVernon4: {
    character: 'vernon-dursley',
    type: {
      en: 'Man whose sitting room he wrecks',
      it: 'Uomo a cui distrugge il salotto',
    },
    summary: {
      en: 'Arthur comes for Harry through the Dursleys’ fireplace, and has to blast it open. Vernon is furious.',
      it: 'Arthur viene a prendere Harry dal camino dei Dursley, e deve farlo esplodere per uscire. Vernon è furibondo.',
    },
  },
  arthurAmos4: {
    character: 'amos-diggory',
    type: { en: 'Man he works with', it: 'Collega' },
    summary: {
      en: 'Arthur and Amos both work at the Ministry. They travel to the World Cup together, with their children and Harry.',
      it: 'Arthur e Amos lavorano tutti e due al Ministero. Vanno insieme alla Coppa del Mondo, con i figli e con Harry.',
    },
  },
  arthurLuciusCup4: {
    character: 'lucius-malfoy',
    type: {
      en: 'Man who insults his family',
      it: 'Uomo che insulta la sua famiglia',
    },
    summary: {
      en: 'At the World Cup Lucius meets Arthur and his children, and insults them.',
      it: 'Alla Coppa del Mondo Lucius incontra Arthur e i suoi figli, e li insulta.',
    },
  },
  arthurMoody4: {
    character: 'alastor-moody',
    type: {
      en: 'Wizard he gets out of trouble',
      it: 'Mago che tira fuori dai guai',
    },
    summary: {
      en: 'Moody says that someone has come into his yard, and the Ministry wants to punish him for the trouble. Arthur goes to help him.',
      it: 'Moody dice che qualcuno è entrato nel suo cortile, e il Ministero vuole punirlo per il disordine. Arthur va ad aiutarlo.',
    },
  },
  // bill-weasley
  billHarryTask4: {
    character: 'harry-potter',
    type: {
      en: 'Ron’s friend he comes to support',
      it: 'Amico di Ron che viene a sostenere',
    },
    summary: {
      en: 'Bill Weasley meets Harry before the World Cup. Later he comes to Hogwarts to support him before the last task.',
      it: 'Bill Weasley conosce Harry prima della Coppa del Mondo. Più tardi viene a Hogwarts per sostenerlo prima dell’ultima prova.',
    },
  },
  billHarryMeet4: {
    character: 'harry-potter',
    type: { en: 'Ron’s friend he meets', it: 'Amico di Ron che conosce' },
    summary: {
      en: 'Bill Weasley comes home for the World Cup, and meets Harry for the first time.',
      it: 'Bill Weasley torna a casa per la Coppa del Mondo, e conosce Harry.',
    },
  },
  billFleur4: {
    character: 'fleur-delacour',
    type: { en: 'Champion who notices him', it: 'Campionessa che lo nota' },
    summary: {
      en: 'Bill Weasley visits Hogwarts before the last task, and Fleur looks at him with interest.',
      it: 'Bill Weasley viene a Hogwarts prima dell’ultima prova, e Fleur lo guarda con interesse.',
    },
  },
  billDumbledore4: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he carries a message for',
      it: 'Preside per cui porta un messaggio',
    },
    summary: {
      en: 'Voldemort is back. For Dumbledore, Bill Weasley goes to tell his father at once.',
      it: 'Voldemort è tornato. Per conto di Silente, Bill Weasley va subito a dirlo al padre.',
    },
  },
  // charlie-weasley
  charlieHarryMeet4: {
    character: 'harry-potter',
    type: { en: 'Ron’s friend he meets', it: 'Amico di Ron che conosce' },
    summary: {
      en: 'Charlie comes home for the World Cup, and meets Harry for the first time.',
      it: 'Charlie torna a casa per la Coppa del Mondo, e conosce Harry.',
    },
  },
  charlieMollyDragons4: {
    character: 'molly-weasley',
    type: {
      en: 'Mother he keeps a secret from',
      it: 'Madre a cui nasconde un segreto',
    },
    summary: {
      en: 'Charlie brings the dragons for the first task. He does not dare to tell his mother that Harry will face one.',
      it: 'Charlie porta i draghi per la prima prova. Non osa dire alla madre che Harry ne affronterà uno.',
    },
  },
  charlieHarryDragon4: {
    character: 'harry-potter',
    type: {
      en: 'Champion he congratulates',
      it: 'Campione con cui si congratula',
    },
    summary: {
      en: 'Charlie helps to keep the dragons under control in the first task. Afterwards he congratulates Harry on getting past his.',
      it: 'Charlie aiuta a tenere a bada i draghi nella prima prova. Poi si congratula con Harry, che ha superato il suo.',
    },
  },
  charlieHorntail4: {
    character: 'hungarian-horntail',
    type: { en: 'Dragon he brings', it: 'Drago che porta' },
    summary: {
      en: 'Charlie and other keepers bring the Hungarian Horntail to Hogwarts for the first task.',
      it: 'Charlie e altri guardiani portano l’Ungaro Spinato a Hogwarts per la prima prova.',
    },
  },
  // cedric-diggory
  cedricAmos4: {
    character: 'amos-diggory',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Amos is very proud of Cedric. He boasts that his son beat Harry at Quidditch, and Cedric is embarrassed.',
      it: 'Amos è molto fiero di Cedric. Si vanta che il figlio abbia battuto Harry a Quidditch, e Cedric è in imbarazzo.',
    },
  },
  cedricHarryGoblet4: {
    character: 'harry-potter',
    type: {
      en: 'The other Hogwarts champion',
      it: 'L’altro campione di Hogwarts',
    },
    summary: {
      en: 'The Goblet of Fire names Cedric, and then Harry too. Cedric does not really believe that Harry did not enter.',
      it: 'Il Calice di Fuoco sceglie Cedric, e poi anche Harry. Cedric non crede davvero che Harry non si sia iscritto.',
    },
  },
  cedricHarryDragon4: {
    character: 'harry-potter',
    type: { en: 'Rival who warns him', it: 'Rivale che lo avverte' },
    summary: {
      en: 'Harry tells Cedric that the first task is about dragons. In return, Cedric tells him what to do with the golden egg.',
      it: 'Harry dice a Cedric che nella prima prova ci sono i draghi. In cambio Cedric gli dice che cosa fare con l’uovo d’oro.',
    },
  },
  cedricCho4: {
    character: 'cho-chang',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Cedric goes to the Yule Ball with Cho. In the second task he brings her up from the lake.',
      it: 'Cedric va al Ballo del Ceppo con Cho. Nella seconda prova la riporta su dal lago.',
    },
  },
  cedricHarryCup4: {
    character: 'harry-potter',
    type: {
      en: 'Rival he takes the Cup with',
      it: 'Rivale con cui prende la Coppa',
    },
    summary: {
      en: 'Cedric and Harry take the Cup together. After his death, an echo of Cedric asks Harry to take his body back.',
      it: 'Cedric e Harry prendono la Coppa insieme. Dopo la morte, un’eco di Cedric chiede a Harry di riportare indietro il suo corpo.',
    },
  },
  cedricPettigrew4: {
    character: 'peter-pettigrew',
    type: { en: 'Man who kills him', it: 'Uomo che lo uccide' },
    summary: {
      en: 'The Cup carries Cedric to a graveyard. Pettigrew kills him there, on Voldemort’s order.',
      it: 'La Coppa porta Cedric in un cimitero. Lì Minus lo uccide, per ordine di Voldemort.',
    },
  },
  cedricAmosLoss4: {
    character: 'amos-diggory',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Amos is very proud of Cedric, and goes with him to the World Cup. When Cedric is killed, his father’s heart is broken.',
      it: 'Amos è molto fiero di Cedric, e va con lui alla Coppa del Mondo. Quando Cedric viene ucciso, il padre ha il cuore spezzato.',
    },
  },
  // cho-chang
  choHarryWish4: {
    character: 'harry-potter',
    type: {
      en: 'Champion she wishes luck',
      it: 'Campione a cui augura buona fortuna',
    },
    summary: {
      en: 'Many students wear badges against Harry. Cho does not, and she wishes him luck for the first task.',
      it: 'Molti studenti portano spille contro Harry. Cho no, e gli augura buona fortuna per la prima prova.',
    },
  },
  choHarryBall4: {
    character: 'harry-potter',
    type: { en: 'Boy she has to refuse', it: 'Ragazzo a cui deve dire di no' },
    summary: {
      en: 'Harry asks Cho to the Yule Ball. She is sorry, because she has already said yes to Cedric.',
      it: 'Harry invita Cho al Ballo del Ceppo. Le dispiace, perché ha già detto di sì a Cedric.',
    },
  },
  choCedricBall4: {
    character: 'cedric-diggory',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Cho goes to the Yule Ball with Cedric.',
      it: 'Cho va al Ballo del Ceppo con Cedric.',
    },
  },
  choCedricLake4: {
    character: 'cedric-diggory',
    type: {
      en: 'Boy who brings her up from the lake',
      it: 'Ragazzo che la riporta su dal lago',
    },
    summary: {
      en: 'Cho goes to the Yule Ball with Cedric. In the second task he brings her up from the lake.',
      it: 'Cho va al Ballo del Ceppo con Cedric. Nella seconda prova lui la riporta su dal lago.',
    },
  },
  choCedricLoss4: {
    character: 'cedric-diggory',
    type: { en: 'Boy she loses', it: 'Ragazzo che perde' },
    summary: {
      en: 'Cho goes to the Yule Ball with Cedric, and he brings her up from the lake in the second task. On the night of the last task Cedric is killed.',
      it: 'Cho va al Ballo del Ceppo con Cedric, e nella seconda prova lui la riporta su dal lago. La sera dell’ultima prova Cedric viene ucciso.',
    },
  },
  // roger-davies
  daviesFleur4: {
    character: 'fleur-delacour',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Davies goes to the Yule Ball with Fleur.',
      it: 'Davies va al Ballo del Ceppo con Fleur.',
    },
  },
  daviesFleurStare4: {
    character: 'fleur-delacour',
    type: {
      en: 'Partner he cannot stop looking at',
      it: 'Compagna che non smette di guardare',
    },
    summary: {
      en: 'Davies goes to the Yule Ball with Fleur. He stares at her so much that he misses his mouth with his fork.',
      it: 'Davies va al Ballo del Ceppo con Fleur. La fissa tanto che con la forchetta manca la bocca.',
    },
  },
  // sirius-black
  siriusHarryLetter4: {
    character: 'harry-potter',
    type: { en: 'Godson who writes to him', it: 'Figlioccio che gli scrive' },
    summary: {
      en: 'Harry writes to Sirius that his scar hurts. Sirius is far away, and decides to come back.',
      it: 'Harry scrive a Sirius che la cicatrice gli fa male. Sirius è lontano, e decide di tornare.',
    },
  },
  siriusHarryFire4: {
    character: 'harry-potter',
    type: { en: 'Godson he warns', it: 'Figlioccio che mette in guardia' },
    summary: {
      en: 'Sirius appears to Harry in the fireplace. He tells him that whoever put his name in the Goblet wants to harm him.',
      it: 'Sirius appare a Harry nel camino. Gli dice che chi ha messo il suo nome nel Calice vuole fargli del male.',
    },
  },
  siriusKarkaroff4: {
    character: 'igor-karkaroff',
    type: {
      en: 'Former Death Eater he warns about',
      it: 'Ex Mangiamorte da cui mette in guardia',
    },
    summary: {
      en: 'Sirius knows that Karkaroff was a Death Eater, and tells Harry to watch out for him.',
      it: 'Sirius sa che Karkaroff era un Mangiamorte, e dice a Harry di stare attento a lui.',
    },
  },
  siriusHarryCave4: {
    character: 'harry-potter',
    type: { en: 'Godson he comes back for', it: 'Figlioccio per cui torna' },
    summary: {
      en: 'During the Triwizard Tournament Sirius hides in a cave near Hogsmeade and eats rats, to be close to Harry. Harry, Ron and Hermione bring him food.',
      it: 'Durante il Torneo Tremaghi Sirius si nasconde in una grotta vicino a Hogsmeade e mangia topi, per stare vicino a Harry. Harry, Ron e Hermione gli portano del cibo.',
    },
  },
  siriusCrouch4: {
    character: 'barty-crouch',
    type: {
      en: 'Man who sent him to prison',
      it: 'Uomo che lo ha mandato in prigione',
    },
    summary: {
      en: 'Crouch sent Sirius to Azkaban without a trial.',
      it: 'Crouch ha mandato Sirius ad Azkaban senza processo.',
    },
  },
  siriusSnapeHands4: {
    character: 'severus-snape',
    type: {
      en: 'Old enemy whose hand he shakes',
      it: 'Vecchio nemico a cui stringe la mano',
    },
    summary: {
      en: 'Sirius and Snape hate each other. Dumbledore makes them shake hands, now that Voldemort is back.',
      it: 'Sirius e Piton si odiano. Silente li costringe a stringersi la mano, ora che Voldemort è tornato.',
    },
  },
  siriusDumbledore4: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gives him a task',
      it: 'Preside che gli affida un compito',
    },
    summary: {
      en: 'Voldemort is back. Dumbledore sends Sirius to warn Lupin and other old friends.',
      it: 'Voldemort è tornato. Silente manda Sirius ad avvertire Lupin e altri vecchi amici.',
    },
  },
  // peter-pettigrew
  peterVoldemortNurse4: {
    character: 'lord-voldemort',
    type: { en: 'Master he looks after', it: 'Padrone di cui si prende cura' },
    summary: {
      en: 'Voldemort is weak, and Pettigrew looks after him in an old house. He serves him out of fear.',
      it: 'Voldemort è debole, e Minus si prende cura di lui in una vecchia casa. Lo serve per paura.',
    },
  },
  peterCedric4: {
    character: 'cedric-diggory',
    type: { en: 'Boy he kills', it: 'Ragazzo che uccide' },
    summary: {
      en: 'Cedric arrives in the graveyard with Harry. Pettigrew kills him on Voldemort’s order.',
      it: 'Cedric arriva nel cimitero con Harry. Minus lo uccide per ordine di Voldemort.',
    },
  },
  peterHarryBlood4: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose blood he takes',
      it: 'Ragazzo a cui prende il sangue',
    },
    summary: {
      en: 'Harry once saved Pettigrew’s life. In the graveyard Pettigrew takes some of his blood by force, for Voldemort.',
      it: 'Harry una volta ha salvato la vita a Minus. Nel cimitero Minus gli prende con la forza un po’ di sangue per Voldemort.',
    },
  },
  peterVoldemortBody4: {
    character: 'lord-voldemort',
    type: {
      en: 'Master he gives a body to',
      it: 'Padrone a cui ridà un corpo',
    },
    summary: {
      en: 'Pettigrew cuts off his own hand for the potion that gives Voldemort a body.',
      it: 'Minus si taglia una mano per la pozione che ridà un corpo a Voldemort.',
    },
  },
  peterVoldemortHand4: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who gives him a silver hand',
      it: 'Padrone che gli dà una mano d’argento',
    },
    summary: {
      en: 'Pettigrew cuts off his own hand for the potion that gives Voldemort a body. Voldemort gives him a new one, made of silver.',
      it: 'Minus si taglia una mano per la pozione che ridà un corpo a Voldemort. Voldemort gliene dà una nuova, d’argento.',
    },
  },
  peterBertha4: {
    character: 'bertha-jorkins',
    type: {
      en: 'Witch he brings to his master',
      it: 'Strega che porta al suo padrone',
    },
    summary: {
      en: 'Pettigrew meets Bertha on her travels and takes her to Voldemort, who kills her.',
      it: 'Minus incontra Bertha in viaggio e la porta da Voldemort, che la uccide.',
    },
  },
  // dobby
  dobbyHarryHug4: {
    character: 'harry-potter',
    type: {
      en: 'Wizard he is happy to see again',
      it: 'Mago che è felice di rivedere',
    },
    summary: {
      en: 'Dobby works in the kitchens of Hogwarts. When Harry comes in, Dobby runs to hug him.',
      it: 'Dobby lavora nelle cucine di Hogwarts. Quando Harry entra, Dobby corre ad abbracciarlo.',
    },
  },
  dobbyDumbledore4: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who pays him', it: 'Preside che lo paga' },
    summary: {
      en: 'Dobby wants to be paid for his work, and only Dumbledore agrees. He offers a lot, and Dobby asks for less.',
      it: 'Dobby vuole essere pagato per il suo lavoro, e solo Silente accetta. Gli offre molto, e Dobby chiede di meno.',
    },
  },
  dobbyWinky4: {
    character: 'winky',
    type: { en: 'Friend he takes care of', it: 'Amica di cui si prende cura' },
    summary: {
      en: 'Dobby brings Winky to work at Hogwarts with him. She is unhappy there, and he takes care of her.',
      it: 'Dobby porta Winky a lavorare con lui a Hogwarts. Lei è infelice, e lui se ne prende cura.',
    },
  },
  dobbyRonJumper4: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who promises him a jumper',
      it: 'Ragazzo che gli promette un maglione',
    },
    summary: {
      en: 'Ron promises Dobby a jumper made by his mother. Dobby is delighted.',
      it: 'Ron promette a Dobby un maglione fatto dalla madre. Dobby è felicissimo.',
    },
  },
  dobbyHarryWeed4: {
    character: 'harry-potter',
    type: {
      en: 'Wizard he helps in the tournament',
      it: 'Mago che aiuta nel torneo',
    },
    summary: {
      en: 'Harry falls asleep over his books before the second task. Dobby wakes him, and brings him a plant for breathing under water.',
      it: 'Harry si addormenta sui libri prima della seconda prova. Dobby lo sveglia, e gli porta una pianta per respirare sott’acqua.',
    },
  },
  dobbyImpostor4: {
    character: 'mr-crouchs-son',
    type: { en: 'Man who tricks him', it: 'Uomo che lo inganna' },
    summary: {
      en: 'The man teaching as Moody lets Dobby hear about a plant that would help Harry. Dobby takes it to Harry, without knowing that it is a trick.',
      it: 'L’uomo che insegna fingendosi Moody fa sentire a Dobby di una pianta che aiuterebbe Harry. Dobby la porta a Harry, senza sapere che è un inganno.',
    },
  },
  // cornelius-fudge
  fudgeLuciusGuest4: {
    character: 'lucius-malfoy',
    type: { en: 'Guest at the World Cup', it: 'Ospite alla Coppa del Mondo' },
    summary: {
      en: 'Fudge invites Lucius to watch the final of the Quidditch World Cup.',
      it: 'Caramell invita Lucius a vedere la finale della Coppa del Mondo di Quidditch.',
    },
  },
  fudgeDumbledoreQuarrel4: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he disagrees with',
      it: 'Preside con cui non è d’accordo',
    },
    summary: {
      en: 'Fudge comes to Hogwarts because of what has happened to Crouch. He and Dumbledore do not agree.',
      it: 'Caramell viene a Hogwarts per quello che è successo a Crouch. Lui e Silente non sono d’accordo.',
    },
  },
  fudgeDumbledoreBreak4: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he no longer listens to',
      it: 'Preside a cui non dà più ascolto',
    },
    summary: {
      en: 'Dumbledore tells Fudge that Voldemort is back and what he should do. Fudge is afraid, and refuses to believe him.',
      it: 'Silente dice a Caramell che Voldemort è tornato e che cosa bisogna fare. Caramell ha paura, e rifiuta di credergli.',
    },
  },
  fudgeHarryDoubt4: {
    character: 'harry-potter',
    type: { en: 'Boy he does not believe', it: 'Ragazzo a cui non crede' },
    summary: {
      en: 'Harry tells Fudge that he has seen Voldemort. Fudge thinks that he is not well in the head, and hands him his prize.',
      it: 'Harry dice a Caramell di aver visto Voldemort. Caramell pensa che non stia bene di mente, e gli consegna il premio.',
    },
  },
  fudgeImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Prisoner who can no longer speak',
      it: 'Prigioniero che non può più parlare',
    },
    summary: {
      en: 'Fudge comes in with a Dementor, and it takes the soul of Mr Crouch’s son. Now he cannot tell the Ministry the truth.',
      it: 'Caramell arriva con un Dissennatore, che prende l’anima del figlio del signor Crouch. Così lui non può più dire la verità al Ministero.',
    },
  },
  fudgeSnapeMark4: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who shows him proof',
      it: 'Insegnante che gli mostra una prova',
    },
    summary: {
      en: 'Snape shows Fudge the Dark Mark on his arm. Even so, Fudge does not believe that Voldemort is back.',
      it: 'Piton mostra a Caramell il Marchio Nero che ha sul braccio. Neanche così Caramell crede che Voldemort sia tornato.',
    },
  },
  // lucius-malfoy
  luciusFudgeGuest4: {
    character: 'cornelius-fudge',
    type: { en: 'Minister who invites him', it: 'Ministro che lo invita' },
    summary: {
      en: 'Lucius is the guest of Fudge at the final of the Quidditch World Cup.',
      it: 'Lucius è ospite di Caramell alla finale della Coppa del Mondo di Quidditch.',
    },
  },
  luciusArthurCup4: {
    character: 'arthur-weasley',
    type: { en: 'Man he insults', it: 'Uomo che insulta' },
    summary: {
      en: 'At the World Cup Lucius meets Arthur and his children, and insults them.',
      it: 'Alla Coppa del Mondo Lucius incontra Arthur e i suoi figli, e li insulta.',
    },
  },
  luciusVoldemort4: {
    character: 'lord-voldemort',
    type: { en: 'Master he goes back to', it: 'Padrone da cui torna' },
    summary: {
      en: 'Lucius is a Death Eater. He comes when Voldemort returns, and says that he has always been faithful to him.',
      it: 'Lucius è un Mangiamorte. Accorre quando Voldemort ritorna, e dice di essergli sempre stato fedele.',
    },
  },
  luciusHarryNames4: {
    character: 'harry-potter',
    type: { en: 'Boy who names him', it: 'Ragazzo che fa il suo nome' },
    summary: {
      en: 'Harry tells the Minister that he saw Lucius among the Death Eaters. The Minister does not believe him.',
      it: 'Harry dice al Ministro di aver visto Lucius tra i Mangiamorte. Il Ministro non gli crede.',
    },
  },
  // macnair
  macnairVoldemort4: {
    character: 'lord-voldemort',
    type: { en: 'Master he goes back to', it: 'Padrone da cui torna' },
    summary: {
      en: 'Macnair is a Death Eater, and comes when Voldemort returns.',
      it: 'Macnair è un Mangiamorte, e accorre quando Voldemort ritorna.',
    },
  },
  macnairVoldemortVictims4: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who makes him a promise',
      it: 'Padrone che gli fa una promessa',
    },
    summary: {
      en: 'Macnair is a Death Eater, and comes when Voldemort returns. Voldemort promises him better victims than animals.',
      it: 'Macnair è un Mangiamorte, e accorre quando Voldemort ritorna. Voldemort gli promette vittime migliori degli animali.',
    },
  },
  // moaning-myrtle
  myrtleHarryEgg4: {
    character: 'harry-potter',
    type: {
      en: 'Boy she helps with the egg',
      it: 'Ragazzo che aiuta con l’uovo',
    },
    summary: {
      en: 'Harry takes a bath with the golden egg. Myrtle tells him to put it under water, and he hears its message.',
      it: 'Harry fa il bagno con l’uovo d’oro. Mirtilla gli dice di metterlo sott’acqua, e lui ne sente il messaggio.',
    },
  },
  myrtleHarryLake4: {
    character: 'harry-potter',
    type: {
      en: 'Boy she helps with the tasks',
      it: 'Ragazzo che aiuta nelle prove',
    },
    summary: {
      en: 'Myrtle helps Harry to understand the golden egg. In the second task she shows him the way in the lake.',
      it: 'Mirtilla aiuta Harry a capire l’uovo d’oro. Nella seconda prova gli indica la strada nel lago.',
    },
  },
  myrtleCedric4: {
    character: 'cedric-diggory',
    type: { en: 'Boy she spies on', it: 'Ragazzo che spia' },
    summary: {
      en: 'Myrtle hides in the Prefects’ bathroom, and watches Cedric solve the mystery of his egg.',
      it: 'Mirtilla si nasconde nel bagno dei Prefetti, e guarda Cedric risolvere il mistero del suo uovo.',
    },
  },
  // james-potter
  jamesHarryEcho4: {
    character: 'harry-potter',
    type: { en: 'Son he helps to escape', it: 'Figlio che aiuta a scappare' },
    summary: {
      en: 'In the duel with Harry, an echo of James comes out of Voldemort’s wand. He tells Harry how to get away.',
      it: 'Nel duello con Harry, dalla bacchetta di Voldemort esce un’eco di James. Dice a Harry come fuggire.',
    },
  },
  // lily-potter
  lilyHarryEcho4: {
    character: 'harry-potter',
    type: { en: 'Son she helps to escape', it: 'Figlio che aiuta a scappare' },
    summary: {
      en: 'Lily dies to save Harry. Years later, in his duel with Voldemort, an echo of her comes out of Voldemort’s wand and encourages him.',
      it: 'Lily muore per salvare Harry. Anni dopo, nel suo duello con Voldemort, dalla bacchetta di Voldemort esce un’eco di lei che gli fa coraggio.',
    },
  },
  // tom-riddles-father
  fatherVoldemortBone4: {
    character: 'lord-voldemort',
    type: { en: 'Son who uses his bone', it: 'Figlio che usa un suo osso' },
    summary: {
      en: 'A bone from his grave goes into the potion that gives his son Voldemort a body.',
      it: 'Un osso preso dalla sua tomba finisce nella pozione che ridà un corpo al figlio, Voldemort.',
    },
  },
  fatherVoldemortKilled4: {
    character: 'lord-voldemort',
    type: { en: 'Son who kills him', it: 'Figlio che lo uccide' },
    summary: {
      en: 'Voldemort kills his father, who left his mother because she was a witch. Years later he uses a bone from the grave to get a body back.',
      it: 'Voldemort uccide il padre, che aveva lasciato sua madre perché era una strega. Anni dopo usa un osso della sua tomba per riavere un corpo.',
    },
  },
  // parvati-patil
  parvatiHarryBall4: {
    character: 'harry-potter',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Parvati goes to the Yule Ball with Harry. He hardly pays attention to her.',
      it: 'Calì va al Ballo del Ceppo con Harry. Lui non le dà quasi retta.',
    },
  },
  parvatiPadma4: {
    character: 'padma-patil',
    type: { en: 'Twin sister', it: 'Sorella gemella' },
    summary: {
      en: 'Parvati and Padma go to the Yule Ball with Harry and Ron.',
      it: 'Calì e Padma vanno al Ballo del Ceppo con Harry e Ron.',
    },
  },
  parvatiGrubbly4: {
    character: 'professor-grubbly-plank',
    type: {
      en: 'Teacher she likes better than Hagrid',
      it: 'Insegnante che preferisce a Hagrid',
    },
    summary: {
      en: 'Professor Grubbly-Plank takes Hagrid’s lesson and shows the class a unicorn. Parvati would like her to stay.',
      it: 'La professoressa Caporal fa lezione al posto di Hagrid e mostra alla classe un unicorno. Calì vorrebbe che restasse.',
    },
  },
  // angelina-johnson
  angelinaFred4: {
    character: 'fred-weasley',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Angelina goes to the Yule Ball with Fred.',
      it: 'Angelina va al Ballo del Ceppo con Fred.',
    },
  },
  // pansy-parkinson
  pansyDracoBall4: {
    character: 'draco-malfoy',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Pansy goes to the Yule Ball with Draco.',
      it: 'Pansy va al Ballo del Ceppo con Draco.',
    },
  },
  pansyHermione4: {
    character: 'hermione-granger',
    type: { en: 'Girl she laughs at', it: 'Ragazza di cui ride' },
    summary: {
      en: 'A magazine prints lies about Hermione. Pansy throws her the copy and laughs.',
      it: 'Una rivista pubblica bugie su Hermione. Pansy gliene lancia una copia e ride.',
    },
  },
  // lavender-brown
  lavenderSeamusBall4: {
    character: 'seamus-finnigan',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Lavender goes to the Yule Ball with Seamus.',
      it: 'Lavanda va al Ballo del Ceppo con Seamus.',
    },
  },
  // seamus-finnigan
  seamusMother4: {
    character: 'mrs-finnigan',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Seamus goes to the World Cup with his mother and Dean.',
      it: 'Seamus va alla Coppa del Mondo con la madre e con Dean.',
    },
  },
  seamusLavenderBall4: {
    character: 'lavender-brown',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Seamus goes to the Yule Ball with Lavender.',
      it: 'Seamus va al Ballo del Ceppo con Lavanda.',
    },
  },
  // ernie-macmillan
  ernieHarryCold4: {
    character: 'harry-potter',
    type: {
      en: 'Champion he turns cold towards',
      it: 'Campione con cui diventa freddo',
    },
    summary: {
      en: 'Ernie is a Hufflepuff, like Cedric. When the Goblet of Fire names Harry too, Ernie turns cold towards him.',
      it: 'Ernie è un Tassorosso, come Cedric. Quando il Calice di Fuoco sceglie anche Harry, Ernie diventa freddo con lui.',
    },
  },
  // justin-finch-fletchley
  justinHarryCold4: {
    character: 'harry-potter',
    type: { en: 'Champion he laughs at', it: 'Campione di cui ride' },
    summary: {
      en: 'Justin is a Hufflepuff, like Cedric. When the Goblet of Fire names Harry too, Justin laughs at him in Herbology.',
      it: 'Justin è un Tassorosso, come Cedric. Quando il Calice di Fuoco sceglie anche Harry, Justin ride di lui a Erbologia.',
    },
  },
  // colin-creevey
  colinDennis4: {
    character: 'dennis-creevey',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Dennis starts at Hogwarts two years after Colin. He tells him at once how he fell into the lake.',
      it: 'Dennis comincia Hogwarts due anni dopo Colin. Gli racconta subito di come è caduto nel lago.',
    },
  },
  // oliver-wood
  woodHarryParents4: {
    character: 'harry-potter',
    type: {
      en: 'Seeker he introduces to his parents',
      it: 'Cercatore che presenta ai genitori',
    },
    summary: {
      en: 'Wood has left Hogwarts, and plays for a professional team. At the World Cup he takes Harry to meet his parents.',
      it: 'Baston ha lasciato Hogwarts, e gioca in una squadra professionista. Alla Coppa del Mondo porta Harry a conoscere i suoi genitori.',
    },
  },
  // sybill-trelawney
  trelawneyHarryDream4: {
    character: 'harry-potter',
    type: { en: 'Student she questions', it: 'Studente a cui fa domande' },
    summary: {
      en: 'Harry falls asleep in Trelawney’s class and wakes up screaming, with his scar hurting. She wants to know what he saw, and he does not tell her.',
      it: 'Harry si addormenta alla lezione della Cooman e si sveglia urlando, con la cicatrice che gli fa male. Lei vuole sapere che cosa ha visto, e lui non glielo dice.',
    },
  },
  // madam-pomfrey
  pomfreyFredBeard4: {
    character: 'fred-weasley',
    type: { en: 'Patient with a beard', it: 'Paziente con la barba' },
    summary: {
      en: 'Fred drinks a potion to seem older, and grows a white beard. Madam Pomfrey has to put him right.',
      it: 'Fred beve una pozione per sembrare più grande, e gli cresce la barba bianca. Madama Chips deve rimetterlo a posto.',
    },
  },
  pomfreyHermioneTeeth4: {
    character: 'hermione-granger',
    type: {
      en: 'Patient who asks for a little more',
      it: 'Paziente che chiede qualcosa in più',
    },
    summary: {
      en: 'Madam Pomfrey shrinks the teeth that a spell had made too long. Hermione lets her make them smaller than before.',
      it: 'Madama Chips rimpicciolisce i denti che un incantesimo aveva allungato. Hermione lascia che li faccia più piccoli di prima.',
    },
  },
  // mundungus-fletcher
  mundungusPercy4: {
    character: 'percy-weasley',
    type: {
      en: 'Young man who does not believe him',
      it: 'Giovane che non gli crede',
    },
    summary: {
      en: 'Mundungus asks the Ministry to pay for a grand tent. Percy knows that he had nothing but a cloak propped on sticks.',
      it: 'Mundungus chiede al Ministero di pagargli una tenda di lusso. Percy sa che aveva solo un mantello retto da bastoni.',
    },
  },
  mundungusDumbledore4: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who sends for him',
      it: 'Preside che lo manda a chiamare',
    },
    summary: {
      en: 'Voldemort is back, and Dumbledore gathers people he can count on. Mundungus is one of them.',
      it: 'Voldemort è tornato, e Silente raduna le persone su cui può contare. Mundungus è una di loro.',
    },
  },
  // fawkes
  fawkesHarryWands4: {
    character: 'harry-potter',
    type: {
      en: 'Boy with one of his feathers',
      it: 'Ragazzo che ha una sua penna',
    },
    summary: {
      en: 'The feather in Harry’s wand is from Fawkes. After the graveyard Fawkes heals Harry’s leg with his tears.',
      it: 'La penna nella bacchetta di Harry è di Fanny. Dopo il cimitero Fanny guarisce la gamba di Harry con le sue lacrime.',
    },
  },
  fawkesVoldemort4: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard with his other feather',
      it: 'Mago che ha l’altra sua penna',
    },
    summary: {
      en: 'Voldemort’s wand holds a feather from Fawkes, like Harry’s. That is why the two wands do not work properly against each other.',
      it: 'La bacchetta di Voldemort contiene una penna di Fanny, come quella di Harry. Per questo le due bacchette non funzionano bene l’una contro l’altra.',
    },
  },
  // dementors
  dementorsImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man whose soul one of them takes',
      it: 'Uomo a cui uno di loro prende l’anima',
    },
    summary: {
      en: 'Fudge comes to the castle with a Dementor to protect him. It takes the soul of Mr Crouch’s son.',
      it: 'Caramell viene al castello con un Dissennatore che lo protegga. Il Dissennatore prende l’anima del figlio del signor Crouch.',
    },
  },
  // buckbeak
  buckbeakSiriusCave4: {
    character: 'sirius-black',
    type: { en: 'Wizard he hides with', it: 'Mago con cui si nasconde' },
    summary: {
      en: 'Buckbeak carried Sirius away from Hogwarts. Later the two hide together in a cave near Hogsmeade.',
      it: 'Fierobecco ha portato Sirius via da Hogwarts. Poi i due si nascondono insieme in una grotta vicino a Hogsmeade.',
    },
  },
  // hedwig
  hedwigSirius4: {
    character: 'sirius-black',
    type: { en: 'Godfather she flies to', it: 'Padrino da cui vola' },
    summary: {
      en: 'In the summer before his fourth year at Hogwarts, Harry writes to Sirius, who is hiding far away. Hedwig carries the letter.',
      it: 'Nell’estate prima del suo quarto anno a Hogwarts, Harry scrive a Sirius, che si nasconde lontano. Edvige porta la lettera.',
    },
  },
  hedwigPig4: {
    character: 'pigwidgeon',
    type: { en: 'Owl who gets on her nerves', it: 'Gufo che le dà sui nervi' },
    summary: {
      en: 'Ron’s new owl flies about without a moment’s peace. Hedwig looks at him with disapproval.',
      it: 'Il nuovo gufo di Ron svolazza senza un attimo di pace. Edvige lo guarda con disapprovazione.',
    },
  },
  // fat-lady
  fatLadyViolet4: {
    character: 'violet',
    type: {
      en: 'Friend who brings her the news',
      it: 'Amica che le porta le notizie',
    },
    summary: {
      en: 'Violet hurries to tell the Fat Lady that Harry has been chosen as a champion.',
      it: 'Violet corre a dire alla Signora Grassa che Harry è stato scelto come campione.',
    },
  },
  // miss-fawcett
  fawcettStebbins4: {
    character: 'stebbins',
    type: {
      en: 'Boy she is with at the ball',
      it: 'Ragazzo con cui è al ballo',
    },
    summary: {
      en: 'Fawcett and Stebbins hide among the rose bushes during the Yule Ball.',
      it: 'Fawcett e Stebbins si nascondono tra i cespugli di rose durante il Ballo del Ceppo.',
    },
  },
  fawcettSnape4: {
    character: 'severus-snape',
    type: { en: 'Teacher who punishes her', it: 'Insegnante che la punisce' },
    summary: {
      en: 'Snape finds Fawcett in the rose bushes during the ball, and takes points from her house.',
      it: 'Durante il ballo Piton trova Fawcett tra i cespugli di rose, e toglie punti alla sua casa.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletLaterLinks

export const gobletReturningLaterRelationships = {
  'molly-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        links.mollyFredSweets4,
        azkabanSecond.mollyPercy,
        azkabanSecond.mollyArthurArgue,
        wizarding.mollyRonHowler,
        wizarding.mollyHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 67,
      value: [
        links.mollyFredHug4,
        azkabanSecond.mollyPercy,
        azkabanSecond.mollyArthurArgue,
        wizarding.mollyRonHowler,
        wizarding.mollyHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.mollyHarryTask4,
        links.mollyFredHug4,
        links.mollyHermioneArticle4,
        links.mollyAmos4,
        azkabanSecond.mollyArthurArgue,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.mollyHarryHug4,
        links.mollyFredHug4,
        links.mollyHermioneArticle4,
        links.mollySirius4,
        azkabanSecond.mollyArthurArgue,
      ],
    },
  ],
  'arthur-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 61,
      value: [
        links.arthurVernon4,
        azkabanSecond.arthurHarryWarned,
        wizarding.arthurMolly,
        wizarding.arthurRon,
        wizarding.arthurLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 65,
      film: 4,
      value: [
        links.arthurLuciusCup4,
        links.arthurAmos4,
        azkabanSecond.arthurHarryWarned,
        wizarding.arthurMolly,
        wizarding.arthurRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [
        links.arthurLuciusCup4,
        links.arthurAmos4,
        links.arthurVernon4,
        wizarding.arthurMolly,
        azkabanSecond.arthurHarryWarned,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 68,
      value: [
        links.arthurLuciusCup4,
        links.arthurAmos4,
        links.arthurVernon4,
        links.arthurMoody4,
        wizarding.arthurMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.arthurLuciusCup4,
        links.arthurAmos4,
        links.arthurVernon4,
        wizarding.arthurMolly,
        azkabanSecond.arthurHarryWarned,
      ],
    },
  ],
  'bill-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        links.billHarryMeet4,
        wizarding.billMolly,
        wizarding.billArthur,
        wizarding.billCharlie,
        wizarding.billRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.billHarryTask4,
        links.billFleur4,
        wizarding.billMolly,
        wizarding.billArthur,
        wizarding.billCharlie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.billHarryTask4,
        links.billDumbledore4,
        links.billFleur4,
        wizarding.billMolly,
        wizarding.billArthur,
      ],
    },
  ],
  'charlie-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        links.charlieHarryMeet4,
        wizarding.charlieMolly,
        wizarding.charlieArthur,
        wizarding.charlieBill,
        wizarding.charlieRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [
        links.charlieMollyDragons4,
        links.charlieHorntail4,
        links.charlieHarryMeet4,
        wizarding.charlieHagrid,
        wizarding.charlieBill,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.charlieHarryDragon4,
        links.charlieMollyDragons4,
        links.charlieHorntail4,
        wizarding.charlieHagrid,
        wizarding.charlieBill,
      ],
    },
  ],
  'cedric-diggory': [
    {
      ...NOT_SHOWN,
      chapter: 63,
      value: [
        links.cedricAmos4,
        azkabanHogwarts.cedricHarryBroom,
        azkabanHogwarts.cedricWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.cedricHarryGoblet4,
        links.cedricAmos4,
        azkabanHogwarts.cedricWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.cedricHarryDragon4,
        links.cedricAmos4,
        azkabanHogwarts.cedricWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [
        links.cedricHarryDragon4,
        links.cedricCho4,
        links.cedricAmos4,
        azkabanHogwarts.cedricWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 89,
      value: [
        links.cedricHarryDragon4,
        links.cedricPettigrew4,
        links.cedricCho4,
        links.cedricAmos4,
        azkabanHogwarts.cedricWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.cedricHarryCup4,
        links.cedricPettigrew4,
        links.cedricCho4,
        links.cedricAmos4,
        azkabanHogwarts.cedricWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: [
        links.cedricHarryCup4,
        links.cedricPettigrew4,
        links.cedricCho4,
        links.cedricAmosLoss4,
      ],
    },
  ],
  'cho-chang': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [
        links.choHarryWish4,
        azkabanHogwarts.choDavies,
        azkabanHogwarts.choWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.choCedricBall4,
        links.choHarryBall4,
        azkabanHogwarts.choDavies,
        azkabanHogwarts.choWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [
        links.choCedricLake4,
        links.choHarryBall4,
        azkabanHogwarts.choDavies,
        azkabanHogwarts.choWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 89,
      film: 4,
      value: [links.choCedricLoss4, links.choHarryBall4],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [
        links.choCedricLoss4,
        links.choHarryBall4,
        azkabanHogwarts.choDavies,
        azkabanHogwarts.choWood,
      ],
    },
  ],
  'roger-davies': [
    { ...NOT_SHOWN, chapter: 80, film: 4, value: [links.daviesFleur4] },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.daviesFleurStare4,
        azkabanHogwarts.daviesCho,
        azkabanHogwarts.daviesHarry,
      ],
    },
  ],
  'sirius-black': [
    {
      ...NOT_SHOWN,
      chapter: 71,
      value: [
        links.siriusHarryLetter4,
        azkabanWorld.siriusPeterTraitor,
        azkabanWorld.siriusJamesLoyal,
        azkabanWorld.siriusLupinTruth,
        azkabanWorld.siriusBuckbeak,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: [
        links.siriusHarryFire4,
        links.siriusKarkaroff4,
        azkabanWorld.siriusPeterTraitor,
        azkabanWorld.siriusJamesLoyal,
        azkabanWorld.siriusLupinTruth,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.siriusHarryCave4,
        links.siriusCrouch4,
        links.siriusKarkaroff4,
        azkabanWorld.siriusPeterTraitor,
        azkabanWorld.siriusJamesLoyal,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.siriusHarryCave4,
        links.siriusSnapeHands4,
        links.siriusDumbledore4,
        links.siriusCrouch4,
        azkabanWorld.siriusPeterTraitor,
      ],
    },
  ],
  'peter-pettigrew': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [
        links.peterVoldemortNurse4,
        azkabanCreatures.peterJamesBetrayed,
        azkabanCreatures.peterSiriusBlamed,
        azkabanCreatures.peterHarryDebt,
        azkabanCreatures.peterRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 89,
      value: [
        links.peterVoldemortBody4,
        links.peterCedric4,
        links.peterHarryBlood4,
        azkabanCreatures.peterJamesBetrayed,
        azkabanCreatures.peterSiriusBlamed,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.peterVoldemortHand4,
        links.peterCedric4,
        links.peterHarryBlood4,
        azkabanCreatures.peterJamesBetrayed,
        azkabanCreatures.peterSiriusBlamed,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.peterVoldemortHand4,
        links.peterCedric4,
        links.peterHarryBlood4,
        links.peterBertha4,
        azkabanCreatures.peterJamesBetrayed,
      ],
    },
  ],
  'dobby': [
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.dobbyHarryHug4,
        links.dobbyDumbledore4,
        links.dobbyWinky4,
        links.dobbyRonJumper4,
        wizarding.dobbyLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [
        links.dobbyHarryWeed4,
        links.dobbyDumbledore4,
        links.dobbyWinky4,
        links.dobbyRonJumper4,
        wizarding.dobbyLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.dobbyHarryWeed4,
        links.dobbyDumbledore4,
        links.dobbyWinky4,
        links.dobbyImpostor4,
        wizarding.dobbyLucius,
      ],
    },
  ],
  'cornelius-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.fudgeLuciusGuest4,
        azkabanSecond.fudgeHarry,
        azkabanSecond.fudgeSiriusWrong,
        azkabanSecond.fudgeBuckbeak,
        wizarding.fudgeHagridFreed,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 86,
      film: 4,
      value: [
        links.fudgeDumbledoreQuarrel4,
        links.fudgeLuciusGuest4,
        azkabanSecond.fudgeHarry,
        azkabanSecond.fudgeSiriusWrong,
        wizarding.fudgeHagridFreed,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.fudgeDumbledoreBreak4,
        links.fudgeHarryDoubt4,
        links.fudgeImpostor4,
        links.fudgeSnapeMark4,
        links.fudgeLuciusGuest4,
      ],
    },
  ],
  'lucius-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.luciusFudgeGuest4,
        links.luciusArthurCup4,
        wizarding.luciusDraco,
        azkabanSecond.luciusBuckbeak,
        wizarding.luciusDobby,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.luciusVoldemort4,
        links.luciusFudgeGuest4,
        links.luciusArthurCup4,
        wizarding.luciusDraco,
        wizarding.luciusDobby,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.luciusVoldemort4,
        links.luciusHarryNames4,
        links.luciusFudgeGuest4,
        links.luciusArthurCup4,
        wizarding.luciusDraco,
      ],
    },
  ],
  'macnair': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.macnairVoldemort4,
        azkabanWorld.macnairBuckbeakGone,
        azkabanWorld.macnairHagrid,
        azkabanWorld.macnairFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.macnairVoldemortVictims4,
        azkabanWorld.macnairBuckbeakGone,
        azkabanWorld.macnairHagrid,
        azkabanWorld.macnairFudge,
        azkabanWorld.macnairSirius,
      ],
    },
  ],
  'moaning-myrtle': [
    {
      ...NOT_SHOWN,
      chapter: 82,
      film: 4,
      value: [
        links.myrtleHarryEgg4,
        hogwarts.myrtleOlive,
        hogwarts.myrtleMonster,
        hogwarts.myrtleRiddle,
        hogwarts.myrtleHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [
        links.myrtleHarryLake4,
        links.myrtleCedric4,
        hogwarts.myrtleOlive,
        hogwarts.myrtleMonster,
        hogwarts.myrtleRiddle,
      ],
    },
  ],
  'james-potter': [
    {
      ...NOT_SHOWN,
      chapter: 91,
      film: 4,
      value: [
        wizarding.jamesLily,
        links.jamesHarryEcho4,
        azkabanSecond.jamesSirius,
        azkabanSecond.jamesLupin,
        azkabanSecond.jamesPettigrewTraitor,
      ],
    },
  ],
  'lily-potter': [
    {
      ...NOT_SHOWN,
      chapter: 91,
      film: 4,
      value: [
        wizarding.lilyJames,
        links.lilyHarryEcho4,
        azkabanSecond.lilyPettigrew,
        wizarding.lilyVoldemort,
        wizarding.lilyPetunia,
      ],
    },
  ],
  'tom-riddles-father': [
    { ...NOT_SHOWN, chapter: 89, film: 4, value: [links.fatherVoldemortBone4] },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [links.fatherVoldemortKilled4, creatures.fatherRiddleLeft],
    },
  ],
  'parvati-patil': [
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: [
        links.parvatiHarryBall4,
        links.parvatiPadma4,
        azkabanSecond.parvatiLupin,
        azkabanSecond.parvatiTrelawneyClass,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.parvatiHarryBall4,
        links.parvatiPadma4,
        links.parvatiGrubbly4,
        azkabanSecond.parvatiLavenderClass,
        azkabanSecond.parvatiTrelawney,
      ],
    },
  ],
  'angelina-johnson': [
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: [
        links.angelinaFred4,
        students.angelinaAlicia,
        students.angelinaKatie,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.angelinaFred4,
        azkabanSecond.angelinaWoodCup,
        azkabanSecond.angelinaFlint,
        students.angelinaAlicia,
        students.angelinaKatie,
      ],
    },
  ],
  'pansy-parkinson': [
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.pansyDracoBall4,
        students.pansyParvati,
        students.pansyNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.pansyDracoBall4,
        links.pansyHermione4,
        students.pansyParvati,
        students.pansyNeville,
      ],
    },
  ],
  'lavender-brown': [
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.lavenderSeamusBall4,
        azkabanSecond.lavenderParvatiClass,
        azkabanSecond.lavenderTrelawney,
        azkabanSecond.lavenderBinky,
        azkabanSecond.lavenderHermione,
      ],
    },
  ],
  'seamus-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        students.seamusDean,
        links.seamusMother4,
        azkabanSecond.seamusLupin,
        azkabanSecond.seamusSirius,
        azkabanSecond.seamusHarryBroom,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        students.seamusDean,
        links.seamusLavenderBall4,
        links.seamusMother4,
        azkabanSecond.seamusLupin,
        azkabanSecond.seamusSirius,
      ],
    },
  ],
  'ernie-macmillan': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.ernieHarryCold4,
        students.ernieJustin,
        students.ernieHannah,
      ],
    },
  ],
  'justin-finch-fletchley': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.justinHarryCold4,
        students.justinNick,
        students.justinMonster,
      ],
    },
  ],
  'colin-creevey': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.colinDennis4,
        students.colinHarryPetrified,
        students.colinMonster,
      ],
    },
  ],
  'oliver-wood': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        links.woodHarryParents4,
        azkabanSecond.woodFlintCup,
        azkabanSecond.woodMcgonagallBroom,
        azkabanSecond.woodCedric,
      ],
    },
  ],
  'sybill-trelawney': [
    {
      ...NOT_SHOWN,
      chapter: 86,
      value: [
        links.trelawneyHarryDream4,
        azkabanWorld.trelawneyPeter,
        azkabanWorld.trelawneyDumbledoreSecond,
        azkabanWorld.trelawneyHermione,
        azkabanWorld.trelawneyLavender,
      ],
    },
  ],
  'madam-pomfrey': [
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [
        links.pomfreyFredBeard4,
        azkabanSecond.pomfreyHarryFall,
        azkabanSecond.pomfreyRon,
        azkabanSecond.pomfreyLupin,
        hogwarts.pomfreyHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.pomfreyHermioneTeeth4,
        links.pomfreyFredBeard4,
        azkabanSecond.pomfreyHarryFall,
        azkabanSecond.pomfreyRon,
        azkabanSecond.pomfreyLupin,
      ],
    },
  ],
  'mundungus-fletcher': [
    {
      ...NOT_SHOWN,
      chapter: 67,
      value: [links.mundungusPercy4, wizarding.mundungusArthur],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.mundungusDumbledore4,
        links.mundungusPercy4,
        wizarding.mundungusArthur,
      ],
    },
  ],
  'fawkes': [
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        creatures.fawkesDumbledore,
        links.fawkesHarryWands4,
        links.fawkesVoldemort4,
        creatures.fawkesMonster,
      ],
    },
  ],
  'dementors': [
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.dementorsImpostor4,
        azkabanCreatures.dementorsHarryWins,
        azkabanCreatures.dementorsSiriusFree,
        azkabanCreatures.dementorsFudge,
        azkabanCreatures.dementorsDumbledore,
      ],
    },
  ],
  'buckbeak': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.buckbeakSiriusCave4,
        azkabanCreatures.buckbeakHarrySaved,
        azkabanCreatures.buckbeakHermioneSaved,
        azkabanCreatures.buckbeakHagridGlad,
        azkabanCreatures.buckbeakDraco,
      ],
    },
  ],
  'hedwig': [
    {
      ...NOT_SHOWN,
      chapter: 60,
      value: [
        creatures.hedwigHarry,
        links.hedwigSirius4,
        creatures.hedwigHagrid,
        creatures.hedwigVernon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        creatures.hedwigHarry,
        links.hedwigSirius4,
        links.hedwigPig4,
        creatures.hedwigHagrid,
        creatures.hedwigVernon,
      ],
    },
  ],
  'fat-lady': [
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.fatLadyViolet4,
        azkabanSecond.fatLadySirius,
        azkabanSecond.fatLadyFilch,
        azkabanSecond.fatLadyCadogan,
        azkabanSecond.fatLadyDumbledore,
      ],
    },
  ],
  'miss-fawcett': [
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.fawcettStebbins4,
        links.fawcettSnape4,
        students.fawcettLockhart,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
