import type { Relationship, Timeline } from '~/data/types'

import { creatureLinks as creatures } from './chamber-of-secrets-creatures.relationships'
import { hogwartsLinks as hogwarts } from './chamber-of-secrets-hogwarts.relationships'
import { wizardingWorldLinks as wizarding } from './chamber-of-secrets-wizarding-world.relationships'
import { gobletHogwartsLinks as gobletHogwarts } from './goblet-of-fire-hogwarts.relationships'
import { gobletLastLinks as gobletLast } from './goblet-of-fire-last.relationships'
import { gobletMinistryLinks as gobletMinistry } from './goblet-of-fire-ministry.relationships'
import { gobletLaterLinks as gobletLater } from './goblet-of-fire-returning-later.relationships'
import { gobletTournamentLinks as gobletTournament } from './goblet-of-fire-tournament.relationships'
import { gobletLeadLinks as gobletLead } from './goblet-of-fire.relationships'
import { phoenixHogwartsLinks as phoenixHogwarts } from './order-of-the-phoenix-hogwarts.relationships'
import { phoenixLastLinks as phoenixLast } from './order-of-the-phoenix-last.relationships'
import { phoenixMinistryLinks as phoenixMinistry } from './order-of-the-phoenix-ministry.relationships'
import { phoenixOrderLinks as phoenixOrder } from './order-of-the-phoenix-order.relationships'
import { phoenixPortraitsLinks as phoenixPortraits } from './order-of-the-phoenix-portraits.relationships'
import { phoenixLaterLinks as phoenixLater } from './order-of-the-phoenix-returning-later.relationships'
import { phoenixLeadLinks as phoenixLead } from './order-of-the-phoenix.relationships'
import { azkabanCreatureLinks as azkabanCreatures } from './prisoner-of-azkaban-creatures.relationships'
import { azkabanHogwartsLinks as azkabanHogwarts } from './prisoner-of-azkaban-hogwarts.relationships'
import { azkabanSecondLinks as azkabanSecond } from './prisoner-of-azkaban-returning-second.relationships'
import { azkabanWorldLinks as azkabanWorld } from './prisoner-of-azkaban-wizarding-world.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the sixth story adds to the cards of the other characters filed earlier.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // mrs-lestrange
  mrsLestrangeSnapeDoubts6: {
    character: 'severus-snape',
    type: {
      en: 'Man she warns her sister about',
      it: 'Uomo da cui mette in guardia la sorella',
    },
    summary: {
      en: 'Narcissa turns to Snape for help, and Bellatrix says that he cannot be trusted. Even so, she seals his vow with her wand.',
      it: 'Narcissa chiede aiuto a Piton, e Bellatrix dice che di lui non ci si può fidare. Eppure è lei a sigillare il voto con la bacchetta.',
    },
  },
  mrsLestrangeNarcissaVow6: {
    character: 'narcissa-malfoy',
    type: { en: 'Sister she goes with', it: 'Sorella che accompagna' },
    summary: {
      en: 'Narcissa wants Snape’s help for her son. Bellatrix goes with her, and thinks that Draco’s task is an honour.',
      it: 'Narcissa vuole che Piton aiuti suo figlio. Bellatrix va con lei, e pensa che il compito di Draco sia un onore.',
    },
  },
  mrsLestrangeDracoTeaches6: {
    character: 'draco-malfoy',
    type: { en: 'Nephew she gives lessons to', it: 'Nipote a cui dà lezioni' },
    summary: {
      en: 'Bellatrix teaches Draco to close his mind. Snape notices it when he tries to find out what the boy is hiding.',
      it: 'Bellatrix insegna a Draco a chiudere la mente. Piton se ne accorge quando cerca di scoprire che cosa nasconde il ragazzo.',
    },
  },
  // narcissa-malfoy
  narcissaSnapeVow6: {
    character: 'severus-snape',
    type: { en: 'Man who makes her a vow', it: 'Uomo che le fa un voto' },
    summary: {
      en: 'Narcissa goes to Snape in secret. With an Unbreakable Vow he swears to her that he will protect her son.',
      it: 'Narcissa va da Piton in segreto. Con un Voto Infrangibile lui le giura che proteggerà suo figlio.',
    },
  },
  narcissaDracoTask6: {
    character: 'draco-malfoy',
    type: { en: 'Son she is afraid for', it: 'Figlio per cui ha paura' },
    summary: {
      en: 'Draco has been given a secret and dangerous task. Narcissa thinks that he is too young for it.',
      it: 'Draco ha ricevuto un compito segreto e pericoloso. Narcissa pensa che sia troppo giovane.',
    },
  },
  narcissaVoldemortForbids6: {
    character: 'lord-voldemort',
    type: { en: 'Wizard she disobeys', it: 'Mago a cui disobbedisce' },
    summary: {
      en: 'Voldemort has forbidden Narcissa to speak about Draco’s task. She is so worried that she goes to Snape all the same.',
      it: 'Voldemort ha proibito a Narcissa di parlare del compito di Draco. Lei è così preoccupata che va lo stesso da Piton.',
    },
  },
  narcissaBellatrixBond6: {
    character: 'mrs-lestrange',
    type: { en: 'Sister who comes with her', it: 'Sorella che va con lei' },
    summary: {
      en: 'Bellatrix does not want Narcissa to trust Snape. She goes with her to his house, and seals the vow.',
      it: 'Bellatrix non vuole che Narcissa si fidi di Piton. La accompagna a casa di lui, e sigilla il voto.',
    },
  },
  narcissaLuciusPrison6: {
    character: 'lucius-malfoy',
    type: { en: 'Husband in Azkaban', it: 'Marito ad Azkaban' },
    summary: {
      en: 'Lucius is in prison after the battle at the Ministry. Narcissa has to look for help for their son without him.',
      it: 'Lucius è in prigione dopo la battaglia al Ministero. Narcissa deve cercare aiuto per il figlio senza di lui.',
    },
  },
  narcissaHarryRobes6: {
    character: 'harry-potter',
    type: {
      en: 'Boy she meets in a shop',
      it: 'Ragazzo che incontra in un negozio',
    },
    summary: {
      en: 'Narcissa meets Harry at Madam Malkin’s. He makes fun of her about her husband in prison, and she speaks coldly of Sirius’s death.',
      it: 'Narcissa incontra Harry da Madama McClan. Lui la provoca parlando del marito in prigione, e lei accenna con freddezza alla morte di Sirius.',
    },
  },
  narcissaDumbledoreOffer6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who offers to hide her',
      it: 'Mago che si offre di nasconderla',
    },
    summary: {
      en: 'On the tower Dumbledore tells Draco that the Order can hide him and his mother from Voldemort. There is no time for an answer.',
      it: 'Sulla torre Silente dice a Draco che l’Ordine può nascondere lui e sua madre da Voldemort. Non c’è il tempo per una risposta.',
    },
  },
  // lucius-malfoy
  luciusNarcissaAlone6: {
    character: 'narcissa-malfoy',
    type: {
      en: 'Wife who looks for help without him',
      it: 'Moglie che cerca aiuto senza di lui',
    },
    summary: {
      en: 'Lucius is in Azkaban. Narcissa goes to Snape, and asks him to help their son.',
      it: 'Lucius è ad Azkaban. Narcissa va da Piton a chiedergli di aiutare il figlio.',
    },
  },
  luciusDracoAngry6: {
    character: 'draco-malfoy',
    type: {
      en: 'Son who wants to avenge him',
      it: 'Figlio che vuole vendicarlo',
    },
    summary: {
      en: 'Draco is furious because his father is in prison. On the train he breaks Harry’s nose, and says that it is for Lucius.',
      it: 'Draco è furioso perché suo padre è in prigione. Sul treno rompe il naso a Harry, e dice che è da parte di Lucius.',
    },
  },
  luciusVoldemortDiary6: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who is furious with him',
      it: 'Padrone furioso con lui',
    },
    summary: {
      en: 'Lucius let Voldemort’s diary be destroyed, and then failed at the Ministry. Dumbledore tells Harry that Lucius may be glad to be safe in Azkaban.',
      it: 'Lucius ha lasciato distruggere il diario di Voldemort, e poi ha fallito al Ministero. Silente dice a Harry che forse Lucius è contento di essere al sicuro ad Azkaban.',
    },
  },
  // tom-riddle
  riddleMerope6: {
    character: 'merope-gaunt',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Merope, a poor witch, falls in love with a rich Muggle and marries him. He leaves her while she is expecting Tom.',
      it: 'Merope, una strega povera, si innamora di un Babbano ricco e lo sposa. Lui la lascia mentre aspetta Tom.',
    },
  },
  riddleFatherMuggle6: {
    character: 'tom-riddles-father',
    type: { en: 'Father he never knows', it: 'Padre che non conosce' },
    summary: {
      en: 'Tom has his father’s name. The man goes back to his rich family, and wants nothing to do with his wife and child.',
      it: 'Tom porta il nome di suo padre. L’uomo torna dalla sua ricca famiglia, e non vuole saperne della moglie e del figlio.',
    },
  },
  riddleDumbledoreOrphan6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Teacher who tells him that he is a wizard',
      it: 'Insegnante che gli dice che è un mago',
    },
    summary: {
      en: 'Dumbledore visits Tom at the orphanage. The boy tells him that he can hurt people who annoy him, and that he speaks to snakes.',
      it: 'Silente va a trovare Tom all’orfanotrofio. Il ragazzo gli dice che sa fare del male a chi gli dà fastidio, e che parla con i serpenti.',
    },
  },
  riddleMrsCole6: {
    character: 'mrs-cole',
    type: {
      en: 'Woman in charge of the orphanage',
      it: 'Donna che dirige l’orfanotrofio',
    },
    summary: {
      en: 'Tom grows up in Mrs Cole’s orphanage. She tells Dumbledore that nasty things happen to the other children.',
      it: 'Tom cresce nell’orfanotrofio della signora Cole. Lei dice a Silente che agli altri bambini succedono cose brutte.',
    },
  },
  riddleSlughornAsks6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher he asks about Horcruxes',
      it: 'Insegnante a cui chiede degli Horcrux',
    },
    summary: {
      en: 'Tom is one of Slughorn’s favourite students. One evening he stays behind, and asks him what a Horcrux is.',
      it: 'Tom è uno degli studenti preferiti di Lumacorno. Una sera si ferma dopo gli altri, e gli chiede che cos’è un Horcrux.',
    },
  },
  riddleMorfinBlamed6: {
    character: 'morfin-gaunt',
    type: {
      en: 'Uncle he lets take the blame',
      it: 'Zio su cui fa cadere la colpa',
    },
    summary: {
      en: 'Tom finds his uncle Morfin, and uses his wand to kill his own father and grandparents. Then he changes Morfin’s memory, so that Morfin confesses.',
      it: 'Tom trova lo zio Orfin, e usa la sua bacchetta per uccidere il proprio padre e i nonni. Poi gli modifica la memoria, e Orfin confessa.',
    },
  },
  riddleHepzibah6: {
    character: 'hepzibah-smith',
    type: {
      en: 'Rich woman he charms and kills',
      it: 'Donna ricca che lusinga e uccide',
    },
    summary: {
      en: 'Tom brings flowers to Hepzibah, and she shows him two treasures of the founders of Hogwarts. Two days later she is dead, and both are gone.',
      it: 'Tom porta dei fiori a Hepzibah, e lei gli mostra due tesori dei fondatori di Hogwarts. Due giorni dopo lei è morta, e i tesori sono spariti.',
    },
  },
  // igor-karkaroff
  karkaroffVoldemortDead6: {
    character: 'lord-voldemort',
    type: { en: 'Master he runs away from', it: 'Padrone da cui fugge' },
    summary: {
      en: 'Karkaroff has betrayed other Death Eaters, and flees when Voldemort comes back. A year later he is found dead in a shack, with the Dark Mark above it.',
      it: 'Karkaroff ha tradito altri Mangiamorte, e fugge quando Voldemort ritorna. Un anno dopo lo trovano morto in una baracca, con il Marchio Nero lì sopra.',
    },
  },
  karkaroffLupinNews6: {
    character: 'remus-lupin',
    type: {
      en: 'Wizard who brings the news of his death',
      it: 'Mago che porta la notizia della sua morte',
    },
    summary: {
      en: 'Lupin tells the Weasleys that Karkaroff is dead. He is surprised that he lived for even a year after leaving the Death Eaters.',
      it: 'Lupin racconta ai Weasley che Karkaroff è morto. Si stupisce che sia vissuto anche solo un anno dopo aver lasciato i Mangiamorte.',
    },
  },
  // nymphadora-tonks
  tonksMollyKitchen6: {
    character: 'molly-weasley',
    type: {
      en: 'Friend who invites her to dinner',
      it: 'Amica che la invita a cena',
    },
    summary: {
      en: 'Tonks is sad, and her hair is no longer pink. She comes to talk to Molly, who keeps asking her to dinner.',
      it: 'Tonks è triste, e i suoi capelli non sono più rosa. Viene a parlare con Molly, che continua a invitarla a cena.',
    },
  },
  tonksHarryTrain6: {
    character: 'harry-potter',
    type: {
      en: 'Boy she finds on the train',
      it: 'Ragazzo che trova sul treno',
    },
    summary: {
      en: 'Draco leaves Harry frozen on the floor of the train, under his cloak. Tonks finds him and gets him off in time.',
      it: 'Draco lascia Harry immobile sul pavimento del treno, sotto il mantello. Tonks lo trova e lo fa scendere in tempo.',
    },
  },
  tonksSnapePatronus6: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who mocks her Patronus',
      it: 'Insegnante che deride il suo Patronus',
    },
    summary: {
      en: 'Tonks sends her Patronus to the castle, and it has a new shape. Snape comes to the gates, and says that the old one was better.',
      it: 'Tonks manda al castello il suo Patronus, che ha una forma nuova. Piton arriva ai cancelli, e dice che quello vecchio era meglio.',
    },
  },
  tonksLupinLoves6: {
    character: 'remus-lupin',
    type: { en: 'Man she loves', it: 'Uomo che ama' },
    summary: {
      en: 'Tonks and Lupin both fight against Voldemort. Tonks is in love with him.',
      it: 'Tonks e Lupin combattono tutti e due contro Voldemort. Tonks è innamorata di lui.',
    },
  },
  tonksLupinHand6: {
    character: 'remus-lupin',
    type: { en: 'Man she loves', it: 'Uomo che ama' },
    summary: {
      en: 'Lupin says that he is too old, too poor and too dangerous for her. At Dumbledore’s funeral they are hand in hand, and Tonks’s hair is pink again.',
      it: 'Lupin dice di essere troppo vecchio, povero e pericoloso per lei. Al funerale di Silente si tengono per mano, e i capelli di Tonks sono di nuovo rosa.',
    },
  },
  tonksFleurExample6: {
    character: 'fleur-delacour',
    type: { en: 'Bride who gives her courage', it: 'Sposa che le dà coraggio' },
    summary: {
      en: 'Fleur wants to marry Bill Weasley even after a werewolf has hurt him. Tonks points to her, and tells Lupin that she does not care either.',
      it: 'Fleur vuole sposare Bill Weasley anche dopo che un lupo mannaro lo ha ferito. Tonks la indica a Lupin, e gli dice che nemmeno a lei importa.',
    },
  },
  // remus-lupin
  lupinGreybackBite6: {
    character: 'fenrir-greyback',
    type: { en: 'Werewolf who bit him', it: 'Lupo mannaro che lo ha morso' },
    summary: {
      en: 'Lupin’s father offended Greyback, who bit the boy in revenge. That is how Lupin became a werewolf.',
      it: 'Il padre di Lupin offese Greyback, che per vendetta morse il bambino. È così che Lupin è diventato un lupo mannaro.',
    },
  },
  lupinDumbledoreSpy6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who sent him to the werewolves',
      it: 'Mago che lo ha mandato tra i lupi mannari',
    },
    summary: {
      en: 'Dumbledore wanted a spy among the werewolves. Lupin lived with them for months, though most of them were on Voldemort’s side.',
      it: 'A Silente serviva una spia tra i lupi mannari. Lupin ha vissuto con loro per mesi, anche se quasi tutti stavano con Voldemort.',
    },
  },
  lupinSnapeTrust6: {
    character: 'severus-snape',
    type: {
      en: 'Man he trusts because Dumbledore does',
      it: 'Uomo di cui si fida perché lo fa Silente',
    },
    summary: {
      en: 'Harry tells Lupin that he suspects Snape. Lupin answers that Dumbledore trusts him, and that this is enough.',
      it: 'Harry racconta a Lupin che sospetta di Piton. Lupin risponde che Silente si fida di lui, e che questo gli basta.',
    },
  },
  lupinSnapeBetrays6: {
    character: 'severus-snape',
    type: {
      en: 'Man he was wrong to trust',
      it: 'Uomo di cui si è fidato a torto',
    },
    summary: {
      en: 'At Christmas Lupin tells Harry to trust Snape, because Dumbledore does. Some months later Snape kills Dumbledore.',
      it: 'A Natale Lupin dice a Harry di fidarsi di Piton, perché lo fa Silente. Qualche mese dopo Piton uccide Silente.',
    },
  },
  lupinTonksLoves6: {
    character: 'nymphadora-tonks',
    type: { en: 'Woman who loves him', it: 'Donna che lo ama' },
    summary: {
      en: 'Lupin and Tonks both fight against Voldemort. She is in love with him.',
      it: 'Lupin e Tonks combattono tutti e due contro Voldemort. Lei è innamorata di lui.',
    },
  },
  lupinTonksHand6: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Woman who will not give him up',
      it: 'Donna che non rinuncia a lui',
    },
    summary: {
      en: 'Lupin thinks that Tonks deserves someone young and healthy, and tells her no again and again. At Dumbledore’s funeral he is holding her hand.',
      it: 'Lupin pensa che Tonks meriti un uomo giovane e sano, e le dice di no molte volte. Al funerale di Silente la tiene per mano.',
    },
  },
  // bill-weasley
  billFleurEngaged6: {
    character: 'fleur-delacour',
    type: { en: 'Fiancée', it: 'Fidanzata' },
    summary: {
      en: 'Bill Weasley and Fleur met at work, and now they are going to get married. She is spending the summer with his family.',
      it: 'Bill Weasley e Fleur si sono conosciuti al lavoro, e ora stanno per sposarsi. Lei passa l’estate dalla famiglia di lui.',
    },
  },
  billMollyDoubts6: {
    character: 'molly-weasley',
    type: {
      en: 'Mother who is against the marriage',
      it: 'Madre contraria al matrimonio',
    },
    summary: {
      en: 'Molly thinks that Bill Weasley and Fleur have decided too quickly. She does not hide that she would prefer another girl.',
      it: 'Molly pensa che Bill Weasley e Fleur abbiano deciso troppo in fretta. Non nasconde che preferirebbe un’altra ragazza.',
    },
  },
  billGreybackWounds6: {
    character: 'fenrir-greyback',
    type: { en: 'Werewolf who wounds him', it: 'Lupo mannaro che lo ferisce' },
    summary: {
      en: 'Bill Weasley fights the Death Eaters at Hogwarts. Greyback bites and scratches his face, and the scars will stay.',
      it: 'Bill Weasley combatte contro i Mangiamorte a Hogwarts. Greyback lo morde e lo graffia in faccia, e le cicatrici resteranno.',
    },
  },
  billFleurStays6: {
    character: 'fleur-delacour',
    type: {
      en: 'Fiancée who stays with him',
      it: 'Fidanzata che resta con lui',
    },
    summary: {
      en: 'Bill Weasley’s face is badly hurt. Fleur says at once that she still wants to marry him.',
      it: 'Bill Weasley ha il viso sfigurato. Fleur dice subito che lo vuole sposare lo stesso.',
    },
  },
  billMollyWounds6: {
    character: 'molly-weasley',
    type: {
      en: 'Mother who sits at his bedside',
      it: 'Madre al suo capezzale',
    },
    summary: {
      en: 'Molly cleans Bill Weasley’s wounds in the hospital wing, and weeps. There she makes peace with the girl he is going to marry.',
      it: 'Molly pulisce le ferite di Bill Weasley in infermeria, e piange. Lì fa pace con la ragazza che lui sta per sposare.',
    },
  },
  // fleur-delacour
  fleurBillEngaged6: {
    character: 'bill-weasley',
    type: { en: 'Fiancé', it: 'Fidanzato' },
    summary: {
      en: 'Fleur came to London to improve her English, and met Bill Weasley at the bank. Now they are engaged.',
      it: 'Fleur è venuta a Londra per migliorare il suo inglese, e ha conosciuto Bill Weasley alla banca. Ora sono fidanzati.',
    },
  },
  fleurMollyCold6: {
    character: 'molly-weasley',
    type: { en: 'Future mother-in-law', it: 'Futura suocera' },
    summary: {
      en: 'Fleur is staying at The Burrow, so that the two families can get to know each other. Molly finds it hard to like her.',
      it: 'Fleur è ospite alla Tana, così le due famiglie possono conoscersi. Molly fa fatica a volerle bene.',
    },
  },
  fleurGinnyPhlegm6: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl who gives her a rude nickname',
      it: 'Ragazza che le dà un brutto soprannome',
    },
    summary: {
      en: 'Ginny cannot stand Fleur. She laughs at her accent, and gives her a nickname behind her back.',
      it: 'Ginny non sopporta Fleur. Ride del suo accento, e le dà un soprannome alle spalle.',
    },
  },
  fleurBillStays6: {
    character: 'bill-weasley',
    type: {
      en: 'Man she still wants to marry',
      it: 'Uomo che vuole sposare lo stesso',
    },
    summary: {
      en: 'A werewolf scars Bill Weasley’s face. Fleur says that the scars show how brave he is, and that she is beautiful enough for both of them.',
      it: 'Un lupo mannaro sfregia il viso di Bill Weasley. Fleur dice che le cicatrici mostrano quanto è coraggioso, e che lei è bella abbastanza per tutti e due.',
    },
  },
  fleurMollyPeace6: {
    character: 'molly-weasley',
    type: {
      en: 'Future mother-in-law who hugs her',
      it: 'Futura suocera che la abbraccia',
    },
    summary: {
      en: 'Molly thinks that Fleur will leave her wounded son. Fleur is offended by the idea, and the two end up crying in each other’s arms.',
      it: 'Molly crede che Fleur lascerà suo figlio ferito. Fleur si offende al solo pensiero, e le due finiscono a piangere abbracciate.',
    },
  },
  fleurMurielTiara6: {
    character: 'auntie-muriel',
    type: {
      en: 'Aunt whose tiara she may wear',
      it: 'Zia di cui potrà portare il diadema',
    },
    summary: {
      en: 'Molly offers to ask Auntie Muriel for her beautiful tiara. Fleur can wear it on her wedding day.',
      it: 'Molly si offre di chiedere a zia Muriel il suo bellissimo diadema. Fleur lo potrà portare il giorno delle nozze.',
    },
  },
  // molly-weasley
  mollyFleurDoubts6: {
    character: 'fleur-delacour',
    type: {
      en: 'Girl her son wants to marry',
      it: 'Ragazza che suo figlio vuole sposare',
    },
    summary: {
      en: 'Bill Weasley is engaged to Fleur, who stays at The Burrow all summer. Molly thinks that they are in too much of a hurry.',
      it: 'Bill Weasley è fidanzato con Fleur, che passa l’estate alla Tana. Molly pensa che abbiano troppa fretta.',
    },
  },
  mollyTonksSad6: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Friend who confides in her',
      it: 'Amica che si confida con lei',
    },
    summary: {
      en: 'Tonks is unhappy this year. Molly listens to her in the kitchen, and often invites her to dinner.',
      it: 'Quest’anno Tonks è infelice. Molly la ascolta in cucina, e la invita spesso a cena.',
    },
  },
  mollyPercyHug6: {
    character: 'percy-weasley',
    type: {
      en: 'Son she hugs at Christmas',
      it: 'Figlio che abbraccia a Natale',
    },
    summary: {
      en: 'Percy turns up at The Burrow with the Minister. Molly runs to hug him, but he has not come to make peace, and she cries when he goes.',
      it: 'Percy arriva alla Tana con il Ministro. Molly corre ad abbracciarlo, ma lui non è venuto a fare la pace, e quando se ne va lei piange.',
    },
  },
  mollyHarrySaves6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who keeps saving her family',
      it: 'Ragazzo che continua a salvare la sua famiglia',
    },
    summary: {
      en: 'Harry saves Ron from a poison. In the years before he had already helped to save Molly’s daughter Ginny, and her husband Arthur.',
      it: 'Harry salva Ron da un veleno. Negli anni prima aveva già aiutato a salvare Ginny, la figlia di Molly, e suo marito Arthur.',
    },
  },
  mollyBillWounds6: {
    character: 'bill-weasley',
    type: {
      en: 'Son who is hurt by a werewolf',
      it: 'Figlio ferito da un lupo mannaro',
    },
    summary: {
      en: 'Bill Weasley is wounded in the fight at Hogwarts. Molly treats his face, and weeps for her handsome boy.',
      it: 'Bill Weasley resta ferito nella battaglia a Hogwarts. Molly gli cura il viso, e piange per il suo bel ragazzo.',
    },
  },
  mollyFleurPeace6: {
    character: 'fleur-delacour',
    type: {
      en: 'Future daughter-in-law she accepts',
      it: 'Futura nuora che finalmente accetta',
    },
    summary: {
      en: 'Fleur says that she will marry Bill Weasley, scars and all. Molly understands how much she loves him, and the two hug.',
      it: 'Fleur dice che sposerà Bill Weasley, con tutte le cicatrici. Molly capisce quanto lo ama, e le due si abbracciano.',
    },
  },
  // arthur-weasley
  arthurMollyClock6: {
    character: 'molly-weasley',
    type: {
      en: 'Wife who waits up for him',
      it: 'Moglie che lo aspetta alzata',
    },
    summary: {
      en: 'Arthur has a more important post at the Ministry, and comes home late. Before he lets Molly open the door, they ask each other a secret question.',
      it: 'Arthur ha un posto più importante al Ministero, e torna a casa tardi. Prima che Molly apra la porta, si fanno a vicenda una domanda segreta.',
    },
  },
  arthurPercyVisit6: {
    character: 'percy-weasley',
    type: {
      en: 'Son who does not make peace',
      it: 'Figlio che non fa la pace',
    },
    summary: {
      en: 'At Christmas Percy comes to The Burrow with the Minister. He has not come to say sorry, and Arthur does not go to meet him.',
      it: 'A Natale Percy arriva alla Tana con il Ministro. Non è venuto a chiedere scusa, e Arthur non gli va incontro.',
    },
  },
  arthurHarryDraco6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who tells him his suspicions',
      it: 'Ragazzo che gli confida i suoi sospetti',
    },
    summary: {
      en: 'Harry tells Arthur that Draco is up to something. Arthur listens to him, and has the Malfoys’ house searched again.',
      it: 'Harry dice ad Arthur che Draco sta tramando qualcosa. Arthur lo ascolta, e fa perquisire di nuovo la casa dei Malfoy.',
    },
  },
  arthurBillWounds6: {
    character: 'bill-weasley',
    type: { en: 'Son who is badly hurt', it: 'Figlio ferito gravemente' },
    summary: {
      en: 'Bill Weasley fights the Death Eaters at Hogwarts, and a werewolf wounds him. Arthur rushes to his bedside.',
      it: 'Bill Weasley combatte contro i Mangiamorte a Hogwarts, e un lupo mannaro lo ferisce. Arthur accorre al suo capezzale.',
    },
  },
  arthurLupinAdvice6: {
    character: 'remus-lupin',
    type: {
      en: 'Friend he encourages to love',
      it: 'Amico che incoraggia ad amare',
    },
    summary: {
      en: 'Lupin says that Tonks deserves someone young and healthy. Arthur reminds him that nobody stays young and healthy for ever.',
      it: 'Lupin dice che Tonks merita un uomo giovane e sano. Arthur gli ricorda che nessuno resta giovane e sano per sempre.',
    },
  },
  // charlie-weasley
  charlieBillHurt6: {
    character: 'bill-weasley',
    type: { en: 'Brother who is wounded', it: 'Fratello ferito' },
    summary: {
      en: 'Bill Weasley is about to get married. A werewolf wounds his face in the fight at Hogwarts.',
      it: 'Bill Weasley sta per sposarsi. Nella battaglia a Hogwarts un lupo mannaro lo ferisce al viso.',
    },
  },
  // kreacher
  kreacherHarryMaster6: {
    character: 'harry-potter',
    type: {
      en: 'New master he does not want',
      it: 'Nuovo padrone che non vuole',
    },
    summary: {
      en: 'Sirius leaves everything to Harry, and so Kreacher belongs to him. The elf shouts that he will not obey, but he has to.',
      it: 'Sirius lascia tutto a Harry, e così Kreacher appartiene a lui. L’elfo grida che non obbedirà, ma è costretto a farlo.',
    },
  },
  kreacherDumbledoreTest6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who calls him to the Dursleys’ house',
      it: 'Mago che lo fa venire dai Dursley',
    },
    summary: {
      en: 'Dumbledore wants to know whether Kreacher really belongs to Harry. He has the boy give the elf an order, and Kreacher obeys.',
      it: 'Silente vuole sapere se Kreacher appartiene davvero a Harry. Fa dare un ordine al ragazzo, e l’elfo obbedisce.',
    },
  },
  kreacherDobbyFight6: {
    character: 'dobby',
    type: {
      en: 'House-elf he fights with',
      it: 'Elfo domestico con cui si azzuffa',
    },
    summary: {
      en: 'Kreacher insults Harry, and Dobby will not have it. The two elves fight in the hospital wing, and Kreacher loses half his teeth.',
      it: 'Kreacher insulta Harry, e Dobby non lo sopporta. I due elfi si azzuffano in infermeria, e Kreacher ci rimette metà dei denti.',
    },
  },
  kreacherDracoFollows6: {
    character: 'draco-malfoy',
    type: { en: 'Boy he has to spy on', it: 'Ragazzo che deve spiare' },
    summary: {
      en: 'Harry orders Kreacher to follow Draco. The elf admires the boy for his old family, and would much rather serve him.',
      it: 'Harry ordina a Kreacher di seguire Draco. L’elfo ammira il ragazzo per la sua antica famiglia, e preferirebbe di gran lunga servire lui.',
    },
  },
  // dobby
  dobbyKreacherFight6: {
    character: 'kreacher',
    type: {
      en: 'House-elf he fights with',
      it: 'Elfo domestico con cui si azzuffa',
    },
    summary: {
      en: 'Kreacher says terrible things about Harry. Dobby throws himself at him, and they roll on the floor of the hospital wing.',
      it: 'Kreacher dice cose orribili su Harry. Dobby gli salta addosso, e i due si rotolano sul pavimento dell’infermeria.',
    },
  },
  dobbyHarrySpy6: {
    character: 'harry-potter',
    type: {
      en: 'Friend he goes without sleep for',
      it: 'Amico per cui non dorme più',
    },
    summary: {
      en: 'Harry asks Dobby and Kreacher to follow Draco everywhere. Dobby takes it so seriously that he does not sleep for a week.',
      it: 'Harry chiede a Dobby e a Kreacher di seguire Draco dappertutto. Dobby lo prende così sul serio che non dorme per una settimana.',
    },
  },
  dobbyDracoFollows6: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy he follows for Harry',
      it: 'Ragazzo che segue per conto di Harry',
    },
    summary: {
      en: 'Dobby once served Draco’s family. Now he spies on the boy, and finds out that he keeps going to the Room of Requirement.',
      it: 'Un tempo Dobby serviva la famiglia di Draco. Ora spia il ragazzo, e scopre che va di continuo nella Stanza delle Necessità.',
    },
  },
  // buckbeak
  buckbeakHarryOwner6: {
    character: 'harry-potter',
    type: { en: 'Boy he now belongs to', it: 'Ragazzo a cui ora appartiene' },
    summary: {
      en: 'Sirius leaves Buckbeak to Harry with everything else. Harry wants him to live with Hagrid.',
      it: 'Insieme a tutto il resto Sirius lascia a Harry anche Fierobecco. Harry vuole che viva con Hagrid.',
    },
  },
  buckbeakHagridHome6: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Friend he lives with again',
      it: 'Amico con cui torna a vivere',
    },
    summary: {
      en: 'Buckbeak goes back to Hagrid after years in hiding. He has a new name, so that nobody will recognise him.',
      it: 'Dopo anni passati a nascondersi, Fierobecco torna da Hagrid. Ha un nome nuovo, così nessuno lo riconosce.',
    },
  },
  buckbeakSnapeAttacks6: {
    character: 'severus-snape',
    type: { en: 'Man he drives away', it: 'Uomo che mette in fuga' },
    summary: {
      en: 'Snape is about to hurt Harry in the grounds of Hogwarts. Buckbeak flies at him with his claws, and chases him to the gates.',
      it: 'Nel parco di Hogwarts Piton sta per fare del male a Harry. Fierobecco gli si lancia contro con gli artigli, e lo insegue fino ai cancelli.',
    },
  },
  // fawkes
  fawkesDumbledoreLament6: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard he mourns', it: 'Mago di cui piange la morte' },
    summary: {
      en: 'Fawkes was always at Dumbledore’s side. Now Dumbledore is dead, and Fawkes flies away from Hogwarts.',
      it: 'Fanny è sempre stata accanto a Silente. Ora Silente è morto, e Fanny vola via da Hogwarts.',
    },
  },
  // aragog
  aragogHagridCares6: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Friend who looks after him',
      it: 'Amico che si prende cura di lui',
    },
    summary: {
      en: 'Aragog is old and very ill. Hagrid brings him food, and is afraid that he will die.',
      it: 'Aragog è vecchio e molto malato. Hagrid gli porta da mangiare, e ha paura che muoia.',
    },
  },
  aragogHagridBuries6: {
    character: 'rubeus-hagrid',
    type: { en: 'Friend who buries him', it: 'Amico che lo seppellisce' },
    summary: {
      en: 'Hagrid has looked after Aragog since he was a boy himself. When the old spider dies, he buries him near his hut and weeps.',
      it: 'Hagrid ha allevato Aragog fin da ragazzo. Quando il vecchio ragno muore, lo seppellisce vicino alla capanna e piange.',
    },
  },
  aragogHarryBurial6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who comes to his burial',
      it: 'Ragazzo che viene alla sua sepoltura',
    },
    summary: {
      en: 'Years ago Aragog let his children attack Harry. Harry comes to his burial all the same, to be with Hagrid.',
      it: 'Anni fa Aragog lasciò che i suoi figli attaccassero Harry. Harry viene lo stesso alla sua sepoltura, per stare vicino a Hagrid.',
    },
  },
  aragogSlughornVenom6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who wants his venom',
      it: 'Insegnante che vuole il suo veleno',
    },
    summary: {
      en: 'The venom of a spider like Aragog is rare and precious. Slughorn speaks at the burial, and takes some of it away.',
      it: 'Il veleno di un ragno come Aragog è raro e prezioso. Lumacorno parla alla sepoltura, e se ne porta via un po’.',
    },
  },
  // mosag
  mosagAragogDead6: {
    character: 'aragog',
    type: { en: 'Mate who dies', it: 'Compagno che muore' },
    summary: {
      en: 'Mosag and Aragog had a large family in the Forbidden Forest. Aragog falls ill, and dies.',
      it: 'Mosag e Aragog hanno avuto una grande famiglia nella Foresta Proibita. Aragog si ammala, e muore.',
    },
  },
  // sybill-trelawney
  trelawneyFirenzeShares6: {
    character: 'firenze',
    type: {
      en: 'Centaur she has to share with',
      it: 'Centauro con cui deve dividere le classi',
    },
    summary: {
      en: 'Trelawney is teaching again, but Firenze keeps half of the classes. She finds it insulting, and calls him a nag.',
      it: 'La Cooman insegna di nuovo, ma Fiorenzo tiene metà delle classi. Lei lo trova offensivo, e lo chiama ronzino.',
    },
  },
  trelawneySnapeListens6: {
    character: 'severus-snape',
    type: {
      en: 'Man who listened at the door',
      it: 'Uomo che origliava alla porta',
    },
    summary: {
      en: 'Years ago Trelawney met Dumbledore at an inn about the post. She tells Harry that Snape was caught outside the door that evening.',
      it: 'Anni fa la Cooman incontrò Silente in una locanda per avere il posto. Racconta a Harry che quella sera Piton fu sorpreso fuori dalla porta.',
    },
  },
  trelawneyHarryTells6: {
    character: 'harry-potter',
    type: {
      en: 'Student she tells too much',
      it: 'Studente a cui dice troppo',
    },
    summary: {
      en: 'Someone throws Trelawney out of the Room of Requirement. She tells Harry about it, and then about the evening of her interview.',
      it: 'Qualcuno caccia la Cooman dalla Stanza delle Necessità. Lei lo racconta a Harry, e poi gli parla della sera del suo colloquio.',
    },
  },
  // madam-pomfrey
  pomfreyRonPoison6: {
    character: 'ron-weasley',
    type: {
      en: 'Patient who drank poison',
      it: 'Paziente che ha bevuto del veleno',
    },
    summary: {
      en: 'Ron drinks poisoned mead, and Harry saves him just in time. Madam Pomfrey looks after him in the hospital wing.',
      it: 'Ron beve dell’idromele avvelenato, e Harry lo salva appena in tempo. Madama Chips si prende cura di lui in infermeria.',
    },
  },
  pomfreyHarrySkull6: {
    character: 'harry-potter',
    type: {
      en: 'Patient with a cracked skull',
      it: 'Paziente con il cranio rotto',
    },
    summary: {
      en: 'McLaggen hits Harry on the head with a Quidditch bat. Madam Pomfrey mends his skull, and keeps him in bed.',
      it: 'McLaggen colpisce Harry alla testa con una mazza da Quidditch. Madama Chips gli aggiusta il cranio, e lo tiene a letto.',
    },
  },
  pomfreyBillBites6: {
    character: 'bill-weasley',
    type: {
      en: 'Patient she cannot cure completely',
      it: 'Paziente che non può guarire del tutto',
    },
    summary: {
      en: 'Greyback bites Bill Weasley’s face. Madam Pomfrey tries everything, but magic does not close those wounds.',
      it: 'Greyback morde Bill Weasley al viso. Madama Chips prova di tutto, ma la magia non chiude quelle ferite.',
    },
  },
  pomfreyDumbledoreTears6: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she weeps for', it: 'Preside per cui piange' },
    summary: {
      en: 'In the hospital wing Madam Pomfrey hears that Dumbledore is dead, and bursts into tears.',
      it: 'In infermeria Madama Chips sente che Silente è morto, e scoppia a piangere.',
    },
  },
  // professor-sprout
  sproutMcgonagallOpen6: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Headmistress she gives her opinion to',
      it: 'Preside a cui dà il suo parere',
    },
    summary: {
      en: 'After Dumbledore’s death McGonagall asks the heads of house what to do. Professor Sprout wants the school to stay open, even for one student.',
      it: 'Dopo la morte di Silente la McGranitt chiede consiglio ai direttori delle Case. La Sprite vuole che la scuola resti aperta, anche per un solo studente.',
    },
  },
  // madam-pince
  pinceHarryBook6: {
    character: 'harry-potter',
    type: {
      en: 'Student she throws out of the library',
      it: 'Studente che caccia dalla biblioteca',
    },
    summary: {
      en: 'Madam Pince sees that Harry’s schoolbook is full of notes. She is horrified, and chases him away.',
      it: 'Madama Pince vede che il libro di Harry è pieno di appunti. È inorridita, e lo caccia via.',
    },
  },
  pinceFilchFuneral6: {
    character: 'filch',
    type: {
      en: 'Colleague she stands beside',
      it: 'Collega accanto a cui sta',
    },
    summary: {
      en: 'Madam Pince wears a thick black veil on the day of Dumbledore’s funeral. She stands beside Filch.',
      it: 'Il giorno del funerale di Silente Madama Pince porta un fitto velo nero. Sta accanto a Gazza.',
    },
  },
  // phineas-nigellus
  phineasDumbledoreOrders6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gave him orders',
      it: 'Preside che gli dava ordini',
    },
    summary: {
      en: 'Phineas’s portrait hung in Dumbledore’s office, and he carried urgent messages for him. Now Dumbledore is dead.',
      it: 'Il ritratto di Phineas era appeso nell’ufficio di Silente, e lui portava i suoi messaggi urgenti. Ora Silente è morto.',
    },
  },
  phineasMundungusThief6: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Thief who steals his family’s things',
      it: 'Ladro che ruba gli oggetti della sua famiglia',
    },
    summary: {
      en: 'Phineas hears that Mundungus is selling the treasures of the Blacks. He is outraged, and leaves his frame.',
      it: 'Phineas sente che Mundungus vende i tesori dei Black. È indignato, e se ne va dalla sua cornice.',
    },
  },
  phineasDumbledorePortrait6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose portrait joins his',
      it: 'Preside il cui ritratto si unisce al suo',
    },
    summary: {
      en: 'For years Phineas took orders from Dumbledore. Dumbledore is dead now, and his portrait sleeps in the same office.',
      it: 'Per anni Phineas ha preso ordini da Silente. Ora Silente è morto, e il suo ritratto dorme nello stesso ufficio.',
    },
  },
  // sorting-hat
  hatDumbledoreKept6: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who kept it', it: 'Preside che lo custodiva' },
    summary: {
      en: 'As long as Dumbledore was Headmaster, the Hat was kept in his office between one Sorting and the next.',
      it: 'Finché Silente è stato preside, il Cappello restava nel suo ufficio tra uno Smistamento e l’altro.',
    },
  },
  // fang
  fangHagridFire6: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Master who saves him from the fire',
      it: 'Padrone che lo salva dal fuoco',
    },
    summary: {
      en: 'A Death Eater sets fire to the hut with Fang inside. Hagrid goes in and brings him out.',
      it: 'Un Mangiamorte dà fuoco alla capanna con Thor dentro. Hagrid entra e lo porta fuori.',
    },
  },
  // grawp
  grawpHagridFuneral6: {
    character: 'rubeus-hagrid',
    type: { en: 'Half-brother he comforts', it: 'Fratellastro che consola' },
    summary: {
      en: 'Grawp comes to Dumbledore’s funeral dressed like a human being. He sits by Hagrid, who is crying, and pats him on the head.',
      it: 'Grop viene al funerale di Silente vestito come un essere umano. Si siede accanto a Hagrid che piange, e gli dà delle pacche sulla testa.',
    },
  },
  // cornelius-fudge
  fudgeScrimgeourReplaces6: {
    character: 'rufus-scrimgeour',
    type: { en: 'Man who takes his place', it: 'Uomo che prende il suo posto' },
    summary: {
      en: 'The whole country wants Fudge to go, and he loses his post. He introduces Scrimgeour, the new Minister, to the Muggle Prime Minister.',
      it: 'Tutto il paese vuole che Caramell se ne vada, e lui perde il posto. Presenta Scrimgeour, il nuovo Ministro, al Primo Ministro babbano.',
    },
  },
  fudgeVoldemortThreat6: {
    character: 'lord-voldemort',
    type: { en: 'Wizard who threatens him', it: 'Mago che lo minaccia' },
    summary: {
      en: 'Voldemort tells Fudge to step aside, or there will be a massacre of Muggles. Fudge refuses, and a bridge collapses.',
      it: 'Voldemort ordina a Caramell di farsi da parte, o ci sarà una strage di Babbani. Caramell rifiuta, e crolla un ponte.',
    },
  },
  fudgeDumbledoreHarry6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who will not help him with Harry',
      it: 'Preside che non lo aiuta con Harry',
    },
    summary: {
      en: 'In his last days as Minister, Fudge wants Harry to speak well of the Ministry. He asks Dumbledore to arrange a meeting, and Dumbledore says no.',
      it: 'Nei suoi ultimi giorni da Ministro, Caramell vuole che Harry parli bene del Ministero. Chiede a Silente di organizzare un incontro, e Silente dice di no.',
    },
  },
  // rufus-scrimgeour
  scrimgeourFudgeReplaces6: {
    character: 'cornelius-fudge',
    type: { en: 'Minister he replaces', it: 'Ministro che sostituisce' },
    summary: {
      en: 'Fudge is dismissed, and Scrimgeour becomes Minister for Magic. He lets Fudge stay as an adviser.',
      it: 'Caramell viene destituito, e Scrimgeour diventa Ministro della Magia. Permette a Caramell di restare come consulente.',
    },
  },
  scrimgeourKingsleyGuard6: {
    character: 'kingsley-shacklebolt',
    type: {
      en: 'Auror he puts beside the Prime Minister',
      it: 'Auror che mette accanto al Primo Ministro',
    },
    summary: {
      en: 'The Muggle Prime Minister is in danger too. Kingsley guards him, and works in his office as a secretary.',
      it: 'Anche il Primo Ministro babbano è in pericolo. Kingsley lo protegge, e lavora nel suo ufficio come segretario.',
    },
  },
  scrimgeourChorley6: {
    character: 'herbert-chorley',
    type: {
      en: 'Muggle he sends to hospital',
      it: 'Babbano che manda in ospedale',
    },
    summary: {
      en: 'Chorley behaves strangely after a badly done curse. Scrimgeour sends him to St Mungo’s, because he may be dangerous.',
      it: 'Chorley si comporta in modo strano per colpa di una maledizione fatta male. Scrimgeour lo manda al San Mungo, perché potrebbe essere pericoloso.',
    },
  },
  scrimgeourHarryPoster6: {
    character: 'harry-potter',
    type: {
      en: 'Boy he wants on his side',
      it: 'Ragazzo che vuole dalla sua parte',
    },
    summary: {
      en: 'Scrimgeour asks Harry to be seen at the Ministry, so that people will feel safer. Harry refuses to be used.',
      it: 'Scrimgeour chiede a Harry di farsi vedere al Ministero, così la gente si sentirà più sicura. Harry non vuole farsi usare.',
    },
  },
  scrimgeourPercyPretext6: {
    character: 'percy-weasley',
    type: {
      en: 'Assistant he uses as an excuse',
      it: 'Assistente che usa come scusa',
    },
    summary: {
      en: 'Scrimgeour brings Percy to his family at Christmas. It is only a way to meet Harry.',
      it: 'A Natale Scrimgeour accompagna Percy dalla sua famiglia. È solo un modo per incontrare Harry.',
    },
  },
  scrimgeourDumbledoreSecrets6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose secrets he wants',
      it: 'Preside di cui vuole i segreti',
    },
    summary: {
      en: 'Dumbledore would not say where he went when he left the school. Scrimgeour had him followed, and learned nothing.',
      it: 'Silente non voleva dire dove andava quando lasciava la scuola. Scrimgeour lo ha fatto seguire, e non ha scoperto niente.',
    },
  },
  scrimgeourStanPrison6: {
    character: 'stan-shunpike',
    type: {
      en: 'Young man he keeps in prison',
      it: 'Ragazzo che tiene in prigione',
    },
    summary: {
      en: 'Harry tells Scrimgeour that Stan is innocent. The Minister will not let him out, because it looks good to have made arrests.',
      it: 'Harry dice a Scrimgeour che Stan è innocente. Il Ministro non lo lascia andare, perché fare degli arresti dà una buona impressione.',
    },
  },
  scrimgeourHarryFuneral6: {
    character: 'harry-potter',
    type: {
      en: 'Young man who refuses him twice',
      it: 'Ragazzo che gli dice di no due volte',
    },
    summary: {
      en: 'At Christmas Scrimgeour asks Harry to support the Ministry. He asks him again after Dumbledore’s funeral, and Harry says no both times.',
      it: 'A Natale Scrimgeour chiede a Harry di sostenere il Ministero. Glielo chiede di nuovo dopo il funerale di Silente, e Harry rifiuta tutte e due le volte.',
    },
  },
  // kingsley-shacklebolt
  kingsleyScrimgeourPost6: {
    character: 'rufus-scrimgeour',
    type: {
      en: 'Minister who gives him a new job',
      it: 'Ministro che gli dà un nuovo incarico',
    },
    summary: {
      en: 'Kingsley has to protect the Muggle Prime Minister. He works as his secretary, and is so good at it that the Muggle does not want to lose him.',
      it: 'Kingsley deve proteggere il Primo Ministro babbano. Lavora come suo segretario, ed è così bravo che il Babbano non vuole perderlo.',
    },
  },
  kingsleyDumbledoreFuneral6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard he served in secret',
      it: 'Mago che ha servito in segreto',
    },
    summary: {
      en: 'Kingsley works for the Ministry, and in secret he served Dumbledore’s Order too. He comes to Dumbledore’s funeral.',
      it: 'Kingsley lavora per il Ministero, e in segreto serviva anche l’Ordine di Silente. Viene al funerale di Silente.',
    },
  },
  // dolores-umbridge
  umbridgeScrimgeourKeeps6: {
    character: 'rufus-scrimgeour',
    type: {
      en: 'Minister who keeps her in her post',
      it: 'Ministro che le lascia il posto',
    },
    summary: {
      en: 'Umbridge still works at the Ministry under the new Minister. She has told Scrimgeour that Harry would like to be an Auror.',
      it: 'La Umbridge lavora ancora al Ministero con il nuovo Ministro. Ha raccontato a Scrimgeour che Harry vorrebbe fare l’Auror.',
    },
  },
  umbridgeDumbledoreFuneral6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose funeral she attends',
      it: 'Preside al cui funerale partecipa',
    },
    summary: {
      en: 'Umbridge comes to Dumbledore’s funeral with a sad face. Harry does not believe in her grief.',
      it: 'La Umbridge viene al funerale di Silente con un’aria triste. Harry non crede al suo dolore.',
    },
  },
  umbridgeFirenzeFright6: {
    character: 'firenze',
    type: {
      en: 'Centaur who makes her jump',
      it: 'Centauro che la fa sobbalzare',
    },
    summary: {
      en: 'Umbridge has been afraid of centaurs ever since they carried her off. When she sees Firenze at the funeral, she hurries away.',
      it: 'La Umbridge ha paura dei centauri da quando l’hanno trascinata via. Quando al funerale vede Fiorenzo, si allontana in fretta.',
    },
  },
  // dawlish
  dawlishTonksGuard6: {
    character: 'nymphadora-tonks',
    type: { en: 'Auror on guard with him', it: 'Auror di guardia con lui' },
    summary: {
      en: 'Hogwarts needs more protection this year. Dawlish is posted in Hogsmeade with Tonks and two other Aurors.',
      it: 'Quest’anno Hogwarts ha bisogno di più protezione. Dawlish è di guardia a Hogsmeade con Tonks e altri due Auror.',
    },
  },
  dawlishDumbledoreFollows6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he was told to follow',
      it: 'Preside che doveva pedinare',
    },
    summary: {
      en: 'The Minister wanted to know where Dumbledore went. Dawlish followed him, and Dumbledore had to jinx him for the second time.',
      it: 'Il Ministro voleva sapere dove andava Silente. Dawlish lo ha seguito, e Silente ha dovuto fargli un incantesimo per la seconda volta.',
    },
  },
  dawlishScrimgeourOrders6: {
    character: 'rufus-scrimgeour',
    type: { en: 'Minister who sends him', it: 'Ministro che lo manda' },
    summary: {
      en: 'Scrimgeour cannot get an answer from Dumbledore. He puts Dawlish on his trail.',
      it: 'Scrimgeour non riesce ad avere una risposta da Silente. Gli mette Dawlish alle calcagna.',
    },
  },
  // amelia-bones
  ameliaVoldemortMurder6: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard suspected of killing her',
      it: 'Mago sospettato di averla uccisa',
    },
    summary: {
      en: 'Amelia Bones is murdered in a room locked from the inside, after a hard fight. Fudge thinks that Voldemort may have killed her himself.',
      it: 'Amelia Bones viene assassinata in una stanza chiusa dall’interno, dopo una dura lotta. Caramell pensa che l’abbia uccisa Voldemort in persona.',
    },
  },
  ameliaFudgeMourns6: {
    character: 'cornelius-fudge',
    type: {
      en: 'Man who tells of her death',
      it: 'Uomo che racconta la sua morte',
    },
    summary: {
      en: 'Amelia Bones once voted against Fudge. When he speaks of her murder, he calls her a very gifted witch.',
      it: 'Una volta Amelia Bones ha votato contro Caramell. Quando lui parla del suo omicidio, dice che era una strega molto dotata.',
    },
  },
  // emmeline-vance
  emmelineFudgeNews6: {
    character: 'cornelius-fudge',
    type: {
      en: 'Man who tells of her death',
      it: 'Uomo che racconta la sua morte',
    },
    summary: {
      en: 'Emmeline Vance is murdered just round the corner from the Muggle Prime Minister. Fudge comes to tell him who she was.',
      it: 'Emmeline Vance viene assassinata a due passi dal Primo Ministro babbano. Caramell va a dirgli chi era.',
    },
  },
  emmelineSnapeClaims6: {
    character: 'severus-snape',
    type: {
      en: 'Man who takes credit for her death',
      it: 'Uomo che si vanta della sua morte',
    },
    summary: {
      en: 'Snape tells Bellatrix that his information helped the Death Eaters to get rid of Emmeline Vance.',
      it: 'Piton dice a Bellatrix che le sue informazioni hanno aiutato i Mangiamorte a sbarazzarsi di Emmeline Vance.',
    },
  },
  // mundungus-fletcher
  mundungusHarryThief6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who catches him stealing',
      it: 'Ragazzo che lo scopre a rubare',
    },
    summary: {
      en: 'Mundungus is in Hogsmeade with a suitcase full of things from Sirius’s house, which now belongs to Harry. Harry grabs him by the throat.',
      it: 'Mundungus è a Hogsmeade con una valigia piena di oggetti della casa di Sirius, che ora appartiene a Harry. Harry lo afferra per la gola.',
    },
  },
  mundungusSiriusSilver6: {
    character: 'sirius-black',
    type: { en: 'Dead man he steals from', it: 'Morto che deruba' },
    summary: {
      en: 'After Sirius’s death Mundungus goes back to his house. He takes the family’s silver, and sells it.',
      it: 'Dopo la morte di Sirius Mundungus torna a casa sua. Si prende l’argenteria della famiglia, e la vende.',
    },
  },
  mundungusPhineasAngry6: {
    character: 'phineas-nigellus',
    type: { en: 'Black who is outraged', it: 'Black indignato' },
    summary: {
      en: 'Mundungus sells the treasures of the Black family. Phineas hears of it in his portrait, and is furious.',
      it: 'Mundungus vende i tesori della famiglia Black. Phineas lo viene a sapere nel suo ritratto, e si infuria.',
    },
  },
  // mrs-figg
  figgDumbledoreFuneral6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard she helped for years',
      it: 'Mago che ha aiutato per anni',
    },
    summary: {
      en: 'Dumbledore asked Mrs Figg to keep an eye on Harry, and she did it for years. She comes to Dumbledore’s funeral.',
      it: 'Silente ha chiesto alla signora Figg di tenere d’occhio Harry, e lei lo ha fatto per anni. Viene al funerale di Silente.',
    },
  },
  // florean-fortescue
  floreanHarryMissed6: {
    character: 'harry-potter',
    type: {
      en: 'Customer who misses him',
      it: 'Cliente che sente la sua mancanza',
    },
    summary: {
      en: 'Florean used to give Harry free ice cream. Now he has disappeared, and Harry finds his shop boarded up.',
      it: 'Florian regalava il gelato a Harry. Ora è sparito, e Harry trova il suo negozio chiuso con delle assi.',
    },
  },
  floreanBillNews6: {
    character: 'bill-weasley',
    type: {
      en: 'Man who tells of his disappearance',
      it: 'Uomo che racconta la sua scomparsa',
    },
    summary: {
      en: 'Florean has been dragged away from his shop. Bill Weasley thinks that he must have upset the Death Eaters.',
      it: 'Florian è stato trascinato via dal suo negozio. Bill Weasley pensa che abbia fatto arrabbiare i Mangiamorte.',
    },
  },
  // mr-borgin
  borginDracoThreat6: {
    character: 'draco-malfoy',
    type: { en: 'Customer who threatens him', it: 'Cliente che lo minaccia' },
    summary: {
      en: 'Draco wants to know how to mend something, and orders Borgin to keep another object safe for him. He shows him something that frightens him.',
      it: 'Draco vuole sapere come riparare una cosa, e ordina a Sinister di tenergliene da parte un’altra. Gli mostra qualcosa che lo spaventa.',
    },
  },
  borginGreybackVisits6: {
    character: 'fenrir-greyback',
    type: { en: 'Man he is threatened with', it: 'Uomo con cui lo minacciano' },
    summary: {
      en: 'Draco tells Borgin that Greyback is a friend of his family. He will look in, to see that Borgin does as he is told.',
      it: 'Draco dice a Sinister che Greyback è un amico di famiglia. Passerà in negozio, per controllare che Sinister obbedisca.',
    },
  },
  borginHermioneTricks6: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who tries to fool him',
      it: 'Ragazza che cerca di ingannarlo',
    },
    summary: {
      en: 'Hermione pretends to be a friend of Draco, and asks Borgin what the boy has reserved. Borgin does not believe her, and sends her away.',
      it: 'Hermione finge di essere un’amica di Draco, e chiede a Sinister che cosa ha prenotato il ragazzo. Sinister non le crede, e la manda via.',
    },
  },
  borginDracoCabinet6: {
    character: 'draco-malfoy',
    type: {
      en: 'Customer who uses his cabinet',
      it: 'Cliente che usa il suo armadio',
    },
    summary: {
      en: 'Draco makes Borgin keep a Vanishing Cabinet in the shop. It is the twin of one at Hogwarts, and the Death Eaters pass through it.',
      it: 'Draco obbliga Sinister a tenere in negozio un Armadio Svanitore. È il gemello di uno che si trova a Hogwarts, e i Mangiamorte ci passano attraverso.',
    },
  },
  // madam-rosmerta
  rosmertaDracoCurse6: {
    character: 'draco-malfoy',
    type: { en: 'Student who controls her', it: 'Studente che la controlla' },
    summary: {
      en: 'Draco puts Madam Rosmerta under the Imperius Curse. For months she does what he wants, and nobody notices.',
      it: 'Draco lancia su Madama Rosmerta la Maledizione Imperius. Per mesi lei fa quello che vuole lui, e nessuno se ne accorge.',
    },
  },
  rosmertaKatieNecklace6: {
    character: 'katie-bell',
    type: {
      en: 'Girl she gives the necklace to',
      it: 'Ragazza a cui dà la collana',
    },
    summary: {
      en: 'Madam Rosmerta is under a curse. In the ladies’ room of her pub she gives Katie a cursed necklace for Dumbledore.',
      it: 'Madama Rosmerta è sotto una maledizione. Nel bagno delle donne del suo locale dà a Katie una collana maledetta destinata a Silente.',
    },
  },
  rosmertaDumbledoreBrooms6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster she lends brooms to',
      it: 'Preside a cui presta le scope',
    },
    summary: {
      en: 'Dumbledore comes back to Hogsmeade very weak. Madam Rosmerta shows him the Dark Mark over the school, and lends him two brooms.',
      it: 'Silente torna a Hogsmeade molto debole. Madama Rosmerta gli mostra il Marchio Nero sopra la scuola, e gli presta due scope.',
    },
  },
  // stan-shunpike
  stanHarryDoubts6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who thinks that he is innocent',
      it: 'Ragazzo che lo crede innocente',
    },
    summary: {
      en: 'Stan boasts in a pub about the plans of the Death Eaters, and is arrested. Harry remembers him from the bus, and cannot believe that he is one of them.',
      it: 'Stan si vanta in un pub di conoscere i piani dei Mangiamorte, e viene arrestato. Harry lo ricorda sull’autobus, e non può credere che sia uno di loro.',
    },
  },
  stanErnieBus6: {
    character: 'ernie-prang',
    type: { en: 'Driver he worked with', it: 'Autista con cui lavorava' },
    summary: {
      en: 'Stan took care of the passengers on the Knight Bus, and Ernie drove. Then Stan is sent to Azkaban.',
      it: 'Stan si occupava dei passeggeri del Nottetempo, ed Ernie guidava. Poi Stan finisce ad Azkaban.',
    },
  },
  stanScrimgeourKeeps6: {
    character: 'rufus-scrimgeour',
    type: {
      en: 'Minister who will not let him go',
      it: 'Ministro che non lo lascia andare',
    },
    summary: {
      en: 'Stan is in prison, though he is probably innocent. Scrimgeour wants people to see that the Ministry is arresting someone.',
      it: 'Stan è in prigione, anche se probabilmente è innocente. Scrimgeour vuole far vedere che il Ministero arresta qualcuno.',
    },
  },
  // ernie-prang
  ernieStanArrest6: {
    character: 'stan-shunpike',
    type: {
      en: 'Conductor who is arrested',
      it: 'Bigliettaio che viene arrestato',
    },
    summary: {
      en: 'Ernie drove the bus, and Stan did the talking. Now Stan is in Azkaban, accused of being a Death Eater.',
      it: 'Ernie guidava l’autobus, e Stan chiacchierava. Ora Stan è ad Azkaban, accusato di essere un Mangiamorte.',
    },
  },
  // madam-malkin
  malkinNarcissaLeaves6: {
    character: 'narcissa-malfoy',
    type: { en: 'Customer who walks out', it: 'Cliente che se ne va' },
    summary: {
      en: 'Narcissa does not like the people who shop at Madam Malkin’s. She says that she will buy Draco’s robes somewhere else.',
      it: 'A Narcissa non piace la gente che frequenta il negozio di Madama McClan. Dice che comprerà le vesti di Draco da un’altra parte.',
    },
  },
  malkinDracoInsult6: {
    character: 'draco-malfoy',
    type: {
      en: 'Customer who uses an ugly word',
      it: 'Cliente che usa una brutta parola',
    },
    summary: {
      en: 'Madam Malkin is fitting a robe on Draco when he insults Hermione. She is shocked to hear such a word in her shop.',
      it: 'Madama McClan sta provando una veste a Draco quando lui insulta Hermione. È sconvolta di sentire una parola simile nel suo negozio.',
    },
  },
  malkinHarryWands6: {
    character: 'harry-potter',
    type: {
      en: 'Customer who draws his wand',
      it: 'Cliente che tira fuori la bacchetta',
    },
    summary: {
      en: 'Harry and Ron take out their wands against Draco. Madam Malkin does not want a fight in her shop.',
      it: 'Harry e Ron tirano fuori la bacchetta contro Draco. Madama McClan non vuole duelli nel suo negozio.',
    },
  },
  // madame-maxime
  maximeHagridFuneral6: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Friend who holds her in his arms',
      it: 'Amico che la stringe tra le braccia',
    },
    summary: {
      en: 'Madame Maxime comes back to Hogwarts for Dumbledore’s funeral. Hagrid is waiting for her, and she falls into his arms.',
      it: 'Madame Maxime torna a Hogwarts per il funerale di Silente. Hagrid la aspetta, e lei gli cade tra le braccia.',
    },
  },
  maximeDumbledoreFuneral6: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she mourns', it: 'Preside di cui piange la morte' },
    summary: {
      en: 'Madame Maxime once faced the giants for Dumbledore. She comes to his funeral in her flying carriage.',
      it: 'Una volta Madame Maxime ha affrontato i giganti per Silente. Viene al suo funerale con la sua carrozza volante.',
    },
  },
  // rita-skeeter
  ritaDumbledoreFuneral6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose funeral she attends',
      it: 'Preside al cui funerale partecipa',
    },
    summary: {
      en: 'Rita is at Dumbledore’s funeral, with a notebook in her hand. Harry is furious when he sees her.',
      it: 'Rita è al funerale di Silente, con un taccuino in mano. Harry si infuria quando la vede.',
    },
  },
  // aberforth-dumbledore
  aberforthAlbusDead6: {
    character: 'albus-dumbledore',
    type: { en: 'Brother who is killed', it: 'Fratello che viene ucciso' },
    summary: {
      en: 'Albus once spoke of Aberforth to cheer up a friend. Now Albus has been killed at Hogwarts.',
      it: 'Una volta Albus ha parlato di Aberforth per tirare su di morale un amico. Ora Albus è stato ucciso a Hogwarts.',
    },
  },
  // nevilles-grandmother
  granNevilleProud6: {
    character: 'neville-longbottom',
    type: { en: 'Grandson she is proud of', it: 'Nipote di cui è fiera' },
    summary: {
      en: 'Neville has fought at the Ministry for Harry. His grandmother is very pleased with him, and buys him a new wand.',
      it: 'Neville ha combattuto al Ministero al fianco di Harry. La nonna è molto contenta di lui, e gli compra una bacchetta nuova.',
    },
  },
  granMcgonagallCharms6: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who knows her secret',
      it: 'Insegnante che conosce il suo segreto',
    },
    summary: {
      en: 'Neville’s grandmother thinks that Charms is an easy subject, not worth taking. McGonagall knows that the old lady once failed the exam.',
      it: 'La nonna di Neville pensa che Incantesimi sia una materia da poco. La McGranitt sa che la signora, da ragazza, a quell’esame è stata bocciata.',
    },
  },
  // professor-dippet
  dippetRiddleTeach6: {
    character: 'tom-riddle',
    type: {
      en: 'Student who wants to come back as a teacher',
      it: 'Studente che vuole tornare come insegnante',
    },
    summary: {
      en: 'When he leaves school, Riddle asks Dippet for a teaching post. Dippet says that he is too young, and can ask again in a few years.',
      it: 'Finita la scuola, Riddle chiede a Dippet un posto da insegnante. Dippet gli dice che è troppo giovane, e che può riprovare tra qualche anno.',
    },
  },
  dippetDumbledoreAdvice6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Teacher who gives him advice',
      it: 'Insegnante che gli dà un consiglio',
    },
    summary: {
      en: 'Dippet likes Riddle, and is sorry to see him go. Dumbledore advises him not to take him on.',
      it: 'A Dippet Riddle piace, e gli dispiace vederlo andare via. Silente gli consiglia di non assumerlo.',
    },
  },
  // marvolo
  marvoloMeropeHates6: {
    character: 'merope-gaunt',
    type: {
      en: 'Daughter he treats cruelly',
      it: 'Figlia che tratta con crudeltà',
    },
    summary: {
      en: 'Marvolo shouts at Merope and calls her a Squib. When he hears that she is in love with a Muggle, he tries to strangle her.',
      it: 'Orvoloson urla contro Merope e la chiama Maganò. Quando sente che è innamorata di un Babbano, cerca di strangolarla.',
    },
  },
  marvoloMorfinSon6: {
    character: 'morfin-gaunt',
    type: { en: 'Son who is like him', it: 'Figlio che gli somiglia' },
    summary: {
      en: 'Marvolo is proud that Morfin has attacked a Muggle. They fight the men from the Ministry together, and both end up in Azkaban.',
      it: 'Orvoloson è fiero che Orfin abbia aggredito un Babbano. Insieme affrontano gli uomini del Ministero, e finiscono tutti e due ad Azkaban.',
    },
  },
  marvoloSlytherinBlood6: {
    character: 'salazar-slytherin',
    type: { en: 'Ancestor he boasts about', it: 'Antenato di cui si vanta' },
    summary: {
      en: 'Marvolo is one of the last descendants of Slytherin. He has a ring and a locket to prove it, and nothing else.',
      it: 'Orvoloson è uno degli ultimi discendenti di Serpeverde. Ha un anello e un medaglione per dimostrarlo, e nient’altro.',
    },
  },
  marvoloOgdenRing6: {
    character: 'bob-ogden',
    type: {
      en: 'Man from the Ministry he shouts at',
      it: 'Uomo del Ministero contro cui urla',
    },
    summary: {
      en: 'Ogden comes to call Morfin to a hearing. Marvolo waves his ring in his face, and will not accept the Ministry’s orders.',
      it: 'Ogden viene a convocare Orfin a un’udienza. Orvoloson gli agita l’anello sotto il naso, e non accetta ordini dal Ministero.',
    },
  },
  // salazar-slytherin
  slytherinMarvoloHeir6: {
    character: 'marvolo',
    type: {
      en: 'Descendant who boasts of him',
      it: 'Discendente che si vanta di lui',
    },
    summary: {
      en: 'Centuries after Slytherin, the Gaunts were still proud to have his blood. Marvolo had a locket that had once been his.',
      it: 'Secoli dopo Serpeverde, i Gaunt erano ancora fieri di avere il suo sangue. Orvoloson aveva un medaglione che era stato suo.',
    },
  },
  // helga-hufflepuff
  hufflepuffHepzibahCup6: {
    character: 'hepzibah-smith',
    type: {
      en: 'Descendant who keeps her cup',
      it: 'Discendente che conserva la sua coppa',
    },
    summary: {
      en: 'Hepzibah Smith says that she comes from Hufflepuff’s family. She has a little golden cup that was hers, until it is stolen.',
      it: 'Hepzibah Smith dice di discendere da Tassorosso. Ha una piccola coppa d’oro che era sua, finché qualcuno la ruba.',
    },
  },
  // tom-riddles-father
  fatherMeropeBewitched6: {
    character: 'merope-gaunt',
    type: { en: 'Witch who bewitches him', it: 'Strega che lo incanta' },
    summary: {
      en: 'Merope loves him from afar. Dumbledore tells Harry that she probably used a love potion to marry him, and that he left her when it wore off.',
      it: 'Merope lo ama da lontano. Silente dice a Harry che forse lei lo ha sposato grazie a un filtro d’amore, e che lui l’ha lasciata a effetto finito.',
    },
  },
  fatherMorfinAttacks6: {
    character: 'morfin-gaunt',
    type: { en: 'Neighbour who attacks him', it: 'Vicino che lo aggredisce' },
    summary: {
      en: 'Morfin knows that his sister is in love with this rich Muggle. He attacks him with a spell, and is arrested for it.',
      it: 'Orfin sa che la sorella è innamorata di questo ricco Babbano. Lo colpisce con un incantesimo, e per questo viene arrestato.',
    },
  },
  fatherCeciliaRide6: {
    character: 'cecilia',
    type: {
      en: 'Young woman he goes riding with',
      it: 'Ragazza con cui va a cavallo',
    },
    summary: {
      en: 'He rides past the Gaunts’ shack with Cecilia, and makes fun of the people who live there.',
      it: 'Passa a cavallo con Cecilia davanti alla baracca dei Gaunt, e prende in giro chi ci abita.',
    },
  },
  // mr-riddle
  mrRiddleMorfinBlamed6: {
    character: 'morfin-gaunt',
    type: {
      en: 'Man who is blamed for his murder',
      it: 'Uomo incolpato del suo omicidio',
    },
    summary: {
      en: 'The Ministry finds that Morfin’s wand killed Mr Riddle. Morfin confesses, but the killer is young Tom Riddle.',
      it: 'Il Ministero scopre che è la bacchetta di Orfin ad aver ucciso il signor Riddle. Orfin confessa, ma l’assassino è il giovane Tom Riddle.',
    },
  },
  mrRiddleGrandsonKills6: {
    character: 'lord-voldemort',
    type: { en: 'Grandson who kills him', it: 'Nipote che lo uccide' },
    summary: {
      en: 'Voldemort is sixteen when he goes to Little Hangleton. He kills his father, his grandmother and Mr Riddle in one evening.',
      it: 'Voldemort ha sedici anni quando va a Little Hangleton. In una sera uccide il padre, la nonna e il signor Riddle.',
    },
  },
  // mrs-riddle
  mrsRiddleGrandsonKills6: {
    character: 'lord-voldemort',
    type: { en: 'Grandson who kills her', it: 'Nipote che la uccide' },
    summary: {
      en: 'Voldemort has never met Mrs Riddle before. He kills her with the Killing Curse, together with her husband and her son.',
      it: 'Voldemort non ha mai conosciuto la signora Riddle prima. La uccide con l’Anatema che Uccide, insieme al marito e al figlio.',
    },
  },
  mrsRiddleHusbandDead6: {
    character: 'mr-riddle',
    type: { en: 'Husband who dies with her', it: 'Marito che muore con lei' },
    summary: {
      en: 'Mr and Mrs Riddle are found dead in their drawing room. The Muggles do not understand how they died.',
      it: 'Il signore e la signora Riddle vengono trovati morti nel loro salotto. I Babbani non capiscono come siano morti.',
    },
  },
  mrsRiddleMorfinBlamed6: {
    character: 'morfin-gaunt',
    type: {
      en: 'Man who is blamed for her murder',
      it: 'Uomo incolpato del suo omicidio',
    },
    summary: {
      en: 'Morfin is sent to Azkaban for killing the Riddles. He believes it himself, because someone has changed his memory.',
      it: 'Orfin viene mandato ad Azkaban per aver ucciso i Riddle. Ci crede anche lui, perché qualcuno gli ha modificato la memoria.',
    },
  },
  // nagini
  naginiVoldemortSoul6: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who never lets her go far',
      it: 'Padrone che la tiene sempre con sé',
    },
    summary: {
      en: 'Dumbledore tells Harry that Voldemort may have hidden a piece of his soul in Nagini. Voldemort is fonder of her than of anyone else.',
      it: 'Silente dice a Harry che Voldemort potrebbe aver nascosto un pezzo della sua anima in Nagini. A lei Voldemort è più affezionato che a chiunque altro.',
    },
  },
  // lily-potter
  lilySlughornFavourite6: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who adored her', it: 'Insegnante che la adorava' },
    summary: {
      en: 'Lily was one of Slughorn’s favourite students. Years after her death he still talks about her to Harry.',
      it: 'Lily era una delle studentesse preferite di Lumacorno. Anni dopo la sua morte lui ne parla ancora a Harry.',
    },
  },
  // james-potter
  jamesAubreyHead6: {
    character: 'bertram-aubrey',
    type: {
      en: 'Boy he puts a spell on',
      it: 'Ragazzo a cui lancia un incantesimo',
    },
    summary: {
      en: 'At school James and Sirius make Aubrey’s head swell to twice its size, and are punished. Years later Harry finds the record of it.',
      it: 'A scuola James e Sirius fanno gonfiare la testa di Aubrey fino al doppio, e vengono puniti. Anni dopo Harry ne trova traccia nei registri.',
    },
  },
  // sirius-black
  siriusHarryHeir6: {
    character: 'harry-potter',
    type: {
      en: 'Godson who inherits everything',
      it: 'Figlioccio che eredita tutto',
    },
    summary: {
      en: 'Sirius dies trying to save Harry. In his will he leaves him his gold, his family’s house and everything in it.',
      it: 'Sirius muore per salvare Harry. Nel testamento gli lascia il suo oro, la casa di famiglia e tutto quello che contiene.',
    },
  },
  siriusMundungusSteals6: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Thief who empties his house',
      it: 'Ladro che gli svuota la casa',
    },
    summary: {
      en: 'Sirius is dead, and Mundungus steals the family silver from his house. Harry finds out, and is furious.',
      it: 'Sirius è morto, e Mundungus ruba l’argenteria di famiglia dalla sua casa. Harry lo scopre, e si infuria.',
    },
  },
  // peter-pettigrew
  peterSnapeHouse6: {
    character: 'severus-snape',
    type: {
      en: 'Man whose house he lives in',
      it: 'Uomo in casa del quale vive',
    },
    summary: {
      en: 'Pettigrew is staying at Snape’s house when Narcissa and Bellatrix call. Snape does not want him to hear, and shuts him out.',
      it: 'Minus sta a casa di Piton quando arrivano Narcissa e Bellatrix. Piton non vuole che ascolti, e lo chiude fuori.',
    },
  },
  // mrs-black
  mrsBlackKreacherLeaves6: {
    character: 'kreacher',
    type: {
      en: 'House-elf who now belongs to Harry',
      it: 'Elfo domestico che ora appartiene a Harry',
    },
    summary: {
      en: 'Kreacher is devoted to Mrs Black, and used to mutter to her portrait. Now Harry is his master, and sends him to work at Hogwarts.',
      it: 'Kreacher è devoto alla signora Black, e borbottava davanti al suo ritratto. Ora il suo padrone è Harry, che lo manda a lavorare a Hogwarts.',
    },
  },
  // luna-lovegood
  lunaHarryCool6: {
    character: 'harry-potter',
    type: { en: 'Friend who stands up for her', it: 'Amico che la difende' },
    summary: {
      en: 'On the train a girl looks down on Luna and Neville. Harry says that they are his friends, and that they fought beside him.',
      it: 'Sul treno una ragazza tratta Luna e Neville dall’alto in basso. Harry dice che sono suoi amici, e che hanno combattuto con lui.',
    },
  },
  lunaHarryParty6: {
    character: 'harry-potter',
    type: {
      en: 'Friend who takes her to a party',
      it: 'Amico che la porta a una festa',
    },
    summary: {
      en: 'Harry asks Luna to go with him to Slughorn’s Christmas party. She is very happy to be his guest.',
      it: 'Harry chiede a Luna di andare con lui alla festa di Natale di Lumacorno. Lei è felicissima di essere la sua ospite.',
    },
  },
  lunaHermioneCries6: {
    character: 'hermione-granger',
    type: { en: 'Girl she comforts', it: 'Ragazza che consola' },
    summary: {
      en: 'Luna finds Hermione crying in a bathroom because Ron has made fun of her. She stays with her and comforts her.',
      it: 'Luna trova Hermione che piange in un bagno, perché Ron l’ha presa in giro. Le resta accanto e la consola.',
    },
  },
  lunaGinnyKind6: {
    character: 'ginny-weasley',
    type: {
      en: 'Friend who defends her',
      it: 'Amica che la difende dalle prese in giro',
    },
    summary: {
      en: 'Two boys in class call Luna by a cruel nickname. Ginny makes them stop.',
      it: 'In classe due ragazzi chiamano Luna con un soprannome crudele. Ginny li fa smettere.',
    },
  },
  lunaZachariasLurgy6: {
    character: 'zacharias-smith',
    type: {
      en: 'Player she finds ill',
      it: 'Giocatore che secondo lei è malato',
    },
    summary: {
      en: 'Luna is the commentator of a Quidditch match. She never gives the score, but wonders if Zacharias has a strange illness that makes him lose.',
      it: 'Luna commenta una partita di Quidditch. Non dice mai il punteggio, ma si chiede se Zacharias abbia una strana malattia che fa perdere.',
    },
  },
  lunaRonFunny6: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who begins to like her',
      it: 'Ragazzo che comincia ad apprezzarla',
    },
    summary: {
      en: 'Ron hears Luna’s commentary from his bed in the hospital wing, and loves it. He hopes that she will always do it from now on.',
      it: 'Ron sente la cronaca di Luna dal suo letto in infermeria, e si diverte moltissimo. Spera che d’ora in poi la faccia sempre lei.',
    },
  },
  lunaNevilleSeat6: {
    character: 'neville-longbottom',
    type: {
      en: 'Friend she helps to his seat',
      it: 'Amico che aiuta a sedersi',
    },
    summary: {
      en: 'Luna and Neville both fight the Death Eaters in the castle, and he is hurt. At Dumbledore’s funeral she helps him to his seat.',
      it: 'Luna e Neville combattono tutti e due i Mangiamorte nel castello, e lui resta ferito. Al funerale di Silente lei lo aiuta a sedersi.',
    },
  },
  lunaHermioneWatch6: {
    character: 'hermione-granger',
    type: {
      en: 'Friend she keeps watch with',
      it: 'Amica con cui fa la guardia',
    },
    summary: {
      en: 'On the night of the attack Luna and Hermione watch Snape’s office. Harry had asked them not to lose sight of him.',
      it: 'La notte dell’attacco Luna e Hermione sorvegliano l’ufficio di Piton. Harry aveva chiesto di non perderlo di vista.',
    },
  },
  lunaSnapeTricks6: {
    character: 'severus-snape',
    type: { en: 'Teacher who deceives her', it: 'Insegnante che la inganna' },
    summary: {
      en: 'Snape tells Luna and Hermione to look after Flitwick, and hurries away. They find out too late that he has killed Dumbledore.',
      it: 'Piton dice a Luna e Hermione di occuparsi di Vitious, e corre via. Troppo tardi scoprono che ha ucciso Silente.',
    },
  },
  // padma-patil
  padmaParvatiHome6: {
    character: 'parvati-patil',
    type: {
      en: 'Twin sister who leaves with her',
      it: 'Gemella che parte con lei',
    },
    summary: {
      en: 'After Dumbledore’s death the Patil parents do not want to leave their daughters at Hogwarts. Padma and Parvati go home before the funeral.',
      it: 'Dopo la morte di Silente i genitori non vogliono lasciare le figlie a Hogwarts. Padma e Calì tornano a casa prima del funerale.',
    },
  },
  // zacharias-smith
  zachariasGinnyHex6: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl who puts a hex on him',
      it: 'Ragazza che gli fa una fattura',
    },
    summary: {
      en: 'Zacharias wants to know what happened at the Ministry, and will not leave Ginny alone. She puts a hex on him.',
      it: 'Zacharias vuole sapere che cosa è successo al Ministero, e non dà pace a Ginny. Lei gli fa una fattura.',
    },
  },
  zachariasGinnyCrash6: {
    character: 'ginny-weasley',
    type: {
      en: 'Player who flies into him',
      it: 'Giocatrice che gli vola addosso',
    },
    summary: {
      en: 'Zacharias makes nasty remarks about Gryffindor from the commentator’s stand. After the match Ginny crashes into it on her broom.',
      it: 'Zacharias fa commenti velenosi su Grifondoro dal podio del cronista. Dopo la partita Ginny ci si schianta contro con la scopa.',
    },
  },
  zachariasRonRemark6: {
    character: 'ron-weasley',
    type: { en: 'Keeper he runs down', it: 'Portiere che denigra' },
    summary: {
      en: 'In his commentary Zacharias says that Ron is in the team only because he is Harry’s friend. Then Ron saves every shot.',
      it: 'Nella sua cronaca Zacharias dice che Ron è in squadra solo perché è amico di Harry. Poi Ron para ogni tiro.',
    },
  },
  zachariasCoote6: {
    character: 'ritchie-coote',
    type: { en: 'Beater he criticises', it: 'Battitore che critica' },
    summary: {
      en: 'Ritchie is one of Gryffindor’s new Beaters. Zacharias speaks badly of them in front of the whole stadium.',
      it: 'Ritchie è uno dei nuovi Battitori di Grifondoro. Zacharias ne parla male davanti a tutto lo stadio.',
    },
  },
  zachariasLuna6: {
    character: 'luna-lovegood',
    type: {
      en: 'Commentator who makes fun of him',
      it: 'Cronista che lo mette in ridicolo',
    },
    summary: {
      en: 'Luna takes the commentator’s place when Zacharias plays. She says that he may have an illness that makes him lose the ball.',
      it: 'Quando Zacharias gioca, la cronaca la fa Luna. Dice che forse ha una malattia che gli fa perdere la palla.',
    },
  },
  // ernie-macmillan
  ernieSlughorn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who accepts him in Potions',
      it: 'Insegnante che lo accetta a Pozioni',
    },
    summary: {
      en: 'Ernie is good enough to go on with Potions. He is the only student from Hufflepuff in Slughorn’s class.',
      it: 'Ernie è abbastanza bravo da continuare Pozioni. È l’unico studente di Tassorosso nella classe di Lumacorno.',
    },
  },
  ernieHannahLeaves6: {
    character: 'hannah-abbott',
    type: { en: 'Prefect who has to leave', it: 'Prefetta che deve andarsene' },
    summary: {
      en: 'Ernie and Hannah were prefects together. When her mother is murdered, Hannah has to leave Hogwarts.',
      it: 'Ernie e Hannah erano prefetti insieme. Quando sua madre viene assassinata, Hannah deve lasciare Hogwarts.',
    },
  },
  ernieHarryRuns6: {
    character: 'harry-potter',
    type: {
      en: 'Student who runs past him',
      it: 'Studente che gli passa davanti di corsa',
    },
    summary: {
      en: 'Ernie hears a noise in the night, and comes out to look. Harry is running after Snape and Draco, and has no time to answer him.',
      it: 'Ernie sente un rumore nella notte, ed esce a vedere. Harry sta inseguendo Piton e Draco, e non ha tempo di rispondergli.',
    },
  },
  // moaning-myrtle
  myrtleHarryNever6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who never visits her',
      it: 'Ragazzo che non va mai a trovarla',
    },
    summary: {
      en: 'Myrtle is hurt because Harry never comes to see her. She tells him that another boy does, but will not say who he is.',
      it: 'Mirtilla è offesa perché Harry non va mai a trovarla. Gli dice che un altro ragazzo lo fa, ma non vuole rivelare chi è.',
    },
  },
  myrtleDraco6: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy who cries on her shoulder',
      it: 'Ragazzo che si confida con lei',
    },
    summary: {
      en: 'Draco comes to the bathroom to cry, and tells Myrtle how frightened he is. She tries to comfort him, and keeps his secret.',
      it: 'Draco va in bagno a piangere, e confida a Mirtilla quanta paura ha. Lei cerca di consolarlo, e mantiene il segreto.',
    },
  },
  myrtleHarryDuel6: {
    character: 'harry-potter',
    type: {
      en: 'Boy who wounds her friend',
      it: 'Ragazzo che ferisce il suo amico',
    },
    summary: {
      en: 'Harry and Draco fight in the bathroom where Myrtle is. When Draco falls, she screams so loudly that Snape comes running.',
      it: 'Harry e Draco si battono nel bagno dove si trova Mirtilla. Quando Draco cade, lei grida così forte che Piton accorre.',
    },
  },
  // cho-chang
  choHarrySilent6: {
    character: 'harry-potter',
    type: {
      en: 'Boy she no longer speaks to',
      it: 'Ragazzo con cui non parla più',
    },
    summary: {
      en: 'Cho sees Harry on the train back to Hogwarts. She says nothing to him, and goes back into her compartment.',
      it: 'Cho vede Harry sul treno che li riporta a Hogwarts. Non gli dice niente, e rientra nel suo scompartimento.',
    },
  },
  choMariettaTrain6: {
    character: 'marietta-edgecombe',
    type: { en: 'Friend she stays with', it: 'Amica a cui resta vicina' },
    summary: {
      en: 'Marietta gave Harry’s group away, and still has the marks on her face. Cho shares a compartment with her all the same.',
      it: 'Marietta ha tradito il gruppo di Harry, e ha ancora i segni sul viso. Cho viaggia lo stesso nello scompartimento con lei.',
    },
  },
  // michael-corner
  michaelSlughorn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher he asks about a lucky potion',
      it: 'Insegnante a cui chiede della pozione della fortuna',
    },
    summary: {
      en: 'Slughorn shows the class a potion that brings luck. Michael asks him if he has ever taken it, and he has, twice.',
      it: 'Lumacorno mostra alla classe una pozione che porta fortuna. Michael gli chiede se l’ha mai presa, e lui risponde di sì, due volte.',
    },
  },
  // marietta-edgecombe
  mariettaHermioneMarks6: {
    character: 'hermione-granger',
    type: {
      en: 'Girl whose jinx will not go away',
      it: 'Ragazza la cui fattura non passa',
    },
    summary: {
      en: 'Marietta broke her promise to Harry’s group, and Hermione’s jinx marked her face. Months later the marks still show.',
      it: 'Marietta ha tradito il gruppo di Harry, e la fattura di Hermione le ha segnato il viso. Mesi dopo i segni si vedono ancora.',
    },
  },
  mariettaChoTrain6: {
    character: 'cho-chang',
    type: { en: 'Friend who stays by her', it: 'Amica che le resta accanto' },
    summary: {
      en: 'Marietta gave away Harry’s secret group. Cho still travels to Hogwarts with her.',
      it: 'Marietta ha tradito il gruppo segreto. Cho viaggia ancora insieme a lei sul treno per Hogwarts.',
    },
  },
  // theodore-nott
  theodoreSlughorn6: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who does not invite him',
      it: 'Insegnante che non lo invita',
    },
    summary: {
      en: 'Slughorn was a friend of Theodore’s father. When he hears that Mr Nott was arrested, he does not invite his son.',
      it: 'Lumacorno era amico del padre di Theodore. Quando sa che il signor Nott è stato arrestato, non invita suo figlio.',
    },
  },
  theodoreFatherPrison6: {
    character: 'mr-nott',
    type: { en: 'Father in prison', it: 'Padre in prigione' },
    summary: {
      en: 'Theodore’s father is a Death Eater. He was caught at the Ministry, and is now in Azkaban.',
      it: 'Il padre di Theodore è un Mangiamorte. È stato catturato al Ministero, e ora è ad Azkaban.',
    },
  },
  theodoreDracoLaugh6: {
    character: 'draco-malfoy',
    type: {
      en: 'Classmate he sniggers with',
      it: 'Compagno con cui ridacchia',
    },
    summary: {
      en: 'Theodore and Draco sit at the same table in Potions. They laugh together about Hermione’s Muggle parents.',
      it: 'A Pozioni Theodore e Draco siedono allo stesso tavolo. Ridono insieme dei genitori Babbani di Hermione.',
    },
  },
  theodoreHermioneMocks6: {
    character: 'hermione-granger',
    type: { en: 'Girl he laughs at', it: 'Ragazza di cui ride' },
    summary: {
      en: 'Hermione tells Slughorn that her parents are Muggles. Draco whispers something to Theodore, and both of them snigger.',
      it: 'Hermione dice a Lumacorno che i suoi genitori sono Babbani. Draco sussurra qualcosa a Theodore, e tutti e due ridacchiano.',
    },
  },
  // andrew-kirke
  kirkeCootePlace6: {
    character: 'ritchie-coote',
    type: { en: 'Beater after him', it: 'Battitore dopo di lui' },
    summary: {
      en: 'Andrew was a Beater for one year. At the new trials Harry picks Ritchie and Jimmy for the two places.',
      it: 'Andrew è stato Battitore per un anno. Ai nuovi provini Harry sceglie Ritchie e Jimmy per i due posti.',
    },
  },
  kirkeSloperOut6: {
    character: 'jack-sloper',
    type: {
      en: 'Beater who loses his place too',
      it: 'Battitore che perde il posto come lui',
    },
    summary: {
      en: 'Andrew and Jack were Gryffindor’s Beaters for one season. Two new players now have their places.',
      it: 'Andrew e Jack sono stati i Battitori di Grifondoro per una stagione. Ora al loro posto ci sono due nuovi giocatori.',
    },
  },
  // jack-sloper
  sloperPeakesPlace6: {
    character: 'jimmy-peakes',
    type: { en: 'Beater after him', it: 'Battitore dopo di lui' },
    summary: {
      en: 'Jack was a Beater in Harry’s fifth year. The next autumn Harry chooses Jimmy and Ritchie.',
      it: 'Jack è stato Battitore al quinto anno di Harry. L’autunno dopo Harry sceglie Jimmy e Ritchie.',
    },
  },
  sloperKirkeOut6: {
    character: 'andrew-kirke',
    type: {
      en: 'Beater who loses his place too',
      it: 'Battitore che perde il posto come lui',
    },
    summary: {
      en: 'Jack and Andrew became Beaters together when the old ones were banned. After one season both are out of the team.',
      it: 'Jack e Andrew sono diventati Battitori insieme quando i vecchi erano stati esclusi. Dopo una stagione sono tutti e due fuori squadra.',
    },
  },
  // montague
  montagueUrquhart6: {
    character: 'urquhart',
    type: { en: 'Captain after him', it: 'Capitano dopo di lui' },
    summary: {
      en: 'Montague was the captain of Slytherin for a year. Now the captain is Urquhart.',
      it: 'Montague è stato capitano di Serpeverde per un anno. Ora il capitano è Urquhart.',
    },
  },
  montagueDracoCabinet6: {
    character: 'draco-malfoy',
    type: {
      en: 'Student who uses his story',
      it: 'Studente che sfrutta la sua storia',
    },
    summary: {
      en: 'Inside the broken cabinet Montague could hear sounds from a shop far away. Draco learns from this that it can be a way into Hogwarts.',
      it: 'Dentro l’armadio rotto Montague sentiva i rumori di un negozio lontano. Draco ne capisce che può essere una via per entrare a Hogwarts.',
    },
  },
  // eloise-midgen
  eloiseHannahGone6: {
    character: 'hannah-abbott',
    type: {
      en: 'Student who leaves school as well',
      it: 'Studentessa che lascia la scuola come lei',
    },
    summary: {
      en: 'Eloise’s father takes her away from Hogwarts, because the times are dangerous. Hannah leaves too, after her mother’s murder.',
      it: 'Il padre di Eloise la porta via da Hogwarts, perché i tempi sono pericolosi. Anche Hannah se ne va, dopo l’assassinio della madre.',
    },
  },
  // nearly-headless-nick
  nickHarryProud6: {
    character: 'harry-potter',
    type: {
      en: 'Friend he will not question',
      it: 'Amico a cui non fa domande',
    },
    summary: {
      en: 'The ghosts want news about Harry, and Nick is proud to know him. He promises Harry that he will not bother him with questions.',
      it: 'I fantasmi vogliono notizie di Harry, e Nick è fiero di conoscerlo. Gli promette che non lo tormenterà con le domande.',
    },
  },
  nickBaronNews6: {
    character: 'bloody-baron',
    type: {
      en: 'Ghost who brings him news',
      it: 'Fantasma che gli porta notizie',
    },
    summary: {
      en: 'The Baron sees Dumbledore come back to the castle late at night, and tells Nick. Nick passes it on to Harry.',
      it: 'Il Barone vede Silente rientrare al castello a notte fonda, e lo dice a Nick. Nick lo riferisce a Harry.',
    },
  },
  // bloody-baron
  baronNickNews6: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost he talks to', it: 'Fantasma con cui parla' },
    summary: {
      en: 'The Baron tells Nick that he has seen Dumbledore come back to the castle. So the news reaches Harry.',
      it: 'Il Barone dice a Nick di aver visto Silente rientrare al castello. Così la notizia arriva a Harry.',
    },
  },
  baronDumbledoreBack6: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he sees come back',
      it: 'Preside che vede rientrare',
    },
    summary: {
      en: 'Dumbledore has been away from Hogwarts. In the middle of the night the Baron sees him return.',
      it: 'Silente è stato lontano da Hogwarts. Nel cuore della notte il Barone lo vede tornare.',
    },
  },
} satisfies Record<string, Relationship>

export const princeReturningLaterRelationships = {
  'mrs-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      film: 6,
      value: [
        links.mrsLestrangeSnapeDoubts6,
        links.mrsLestrangeNarcissaVow6,
        phoenixLater.mrsLestrangeSiriusKills5,
        phoenixLater.mrsLestrangeVoldemortFree5,
        phoenixLater.mrsLestrangeFrankTorture5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.mrsLestrangeSnapeDoubts6,
        links.mrsLestrangeDracoTeaches6,
        links.mrsLestrangeNarcissaVow6,
        phoenixLater.mrsLestrangeSiriusKills5,
        phoenixLater.mrsLestrangeVoldemortTakes5,
      ],
    },
  ],
  'narcissa-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      film: 6,
      value: [
        links.narcissaSnapeVow6,
        links.narcissaDracoTask6,
        links.narcissaVoldemortForbids6,
        links.narcissaBellatrixBond6,
        links.narcissaLuciusPrison6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [
        links.narcissaSnapeVow6,
        links.narcissaDracoTask6,
        links.narcissaHarryRobes6,
        links.narcissaLuciusPrison6,
        links.narcissaBellatrixBond6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.narcissaSnapeVow6,
        links.narcissaDracoTask6,
        links.narcissaDumbledoreOffer6,
        links.narcissaHarryRobes6,
        links.narcissaLuciusPrison6,
      ],
    },
  ],
  'lucius-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.luciusNarcissaAlone6,
        phoenixLater.luciusHarryProphecy5,
        phoenixLater.luciusVoldemortTask5,
        phoenixLater.luciusBellatrixBattle5,
        wizarding.luciusDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      film: 6,
      value: [
        links.luciusDracoAngry6,
        links.luciusNarcissaAlone6,
        phoenixLater.luciusHarryProphecy5,
        phoenixLater.luciusVoldemortTask5,
        phoenixLater.luciusBellatrixBattle5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        links.luciusVoldemortDiary6,
        links.luciusDracoAngry6,
        links.luciusNarcissaAlone6,
        phoenixLater.luciusHarryProphecy5,
        phoenixLater.luciusBellatrixBattle5,
      ],
    },
  ],
  'tom-riddle': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.riddleMerope6,
        links.riddleFatherMuggle6,
        creatures.riddleVoldemort,
        creatures.riddleHarryKill,
        creatures.riddleSlytherin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 145,
      film: 6,
      value: [
        links.riddleDumbledoreOrphan6,
        links.riddleMrsCole6,
        creatures.riddleVoldemort,
        creatures.riddleHarryKill,
        creatures.riddleGinny,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      film: 6,
      value: [
        links.riddleSlughornAsks6,
        links.riddleDumbledoreOrphan6,
        links.riddleMrsCole6,
        creatures.riddleVoldemort,
        creatures.riddleHarryKill,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.riddleHepzibah6,
        links.riddleMorfinBlamed6,
        links.riddleSlughornAsks6,
        links.riddleDumbledoreOrphan6,
        creatures.riddleVoldemort,
      ],
    },
  ],
  'igor-karkaroff': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [
        links.karkaroffVoldemortDead6,
        links.karkaroffLupinNews6,
        gobletLead.karkaroffSnapeMark,
        gobletLead.karkaroffCrouch,
        gobletLead.karkaroffMoodyHunt,
      ],
    },
  ],
  'nymphadora-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.tonksMollyKitchen6,
        phoenixLead.nymphadoraTonksHarryRescue,
        phoenixLead.nymphadoraTonksDuel,
        phoenixLead.nymphadoraTonksSiriusCousin,
        phoenixLead.nymphadoraTonksAndromeda,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.tonksHarryTrain6,
        links.tonksSnapePatronus6,
        links.tonksMollyKitchen6,
        phoenixLead.nymphadoraTonksDuel,
        phoenixLead.nymphadoraTonksSiriusCousin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      film: 6,
      value: [
        links.tonksLupinLoves6,
        phoenixLead.nymphadoraTonksHarryRescue,
        phoenixLead.nymphadoraTonksSiriusFight,
        phoenixLead.nymphadoraTonksMoodyFight,
        phoenixLead.nymphadoraTonksKingsley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.tonksLupinHand6,
        links.tonksFleurExample6,
        links.tonksSnapePatronus6,
        links.tonksHarryTrain6,
        phoenixLead.nymphadoraTonksDuel,
      ],
    },
  ],
  'remus-lupin': [
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.lupinGreybackBite6,
        links.lupinDumbledoreSpy6,
        links.lupinSnapeTrust6,
        phoenixLater.lupinHarryHolds5,
        phoenixLater.lupinSiriusLoss5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      film: 6,
      value: [
        links.lupinTonksLoves6,
        links.lupinSnapeBetrays6,
        phoenixLater.lupinHarryHolds5,
        phoenixLater.lupinSiriusLoss5,
        azkabanWorld.lupinPeter,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.lupinTonksHand6,
        links.lupinGreybackBite6,
        links.lupinSnapeBetrays6,
        links.lupinDumbledoreSpy6,
        phoenixLater.lupinSiriusLoss5,
      ],
    },
  ],
  'bill-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.billFleurEngaged6,
        links.billMollyDoubts6,
        phoenixLater.billDumbledoreOrder5,
        phoenixLater.billRagnok5,
        gobletLater.billHarryTask4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.billGreybackWounds6,
        links.billFleurStays6,
        links.billMollyWounds6,
        phoenixLater.billArthurHospital5,
        gobletLater.billHarryTask4,
      ],
    },
  ],
  'fleur-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.fleurBillEngaged6,
        links.fleurMollyCold6,
        links.fleurGinnyPhlegm6,
        gobletLead.fleurGabrielle,
        gobletLead.fleurMaxime,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.fleurBillStays6,
        links.fleurMollyPeace6,
        links.fleurMurielTiara6,
        gobletLead.fleurMaxime,
        gobletLead.fleurGabrielle,
      ],
    },
  ],
  'molly-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.mollyFleurDoubts6,
        links.mollyTonksSad6,
        phoenixLater.mollyPercyDoor5,
        phoenixLater.mollyArthurSaved5,
        phoenixLater.mollyHarryBoggart5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.mollyPercyHug6,
        links.mollyFleurDoubts6,
        links.mollyTonksSad6,
        phoenixLater.mollyArthurSaved5,
        phoenixLater.mollyHarryBoggart5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.mollyHarrySaves6,
        links.mollyPercyHug6,
        links.mollyFleurDoubts6,
        links.mollyTonksSad6,
        phoenixLater.mollyArthurSaved5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.mollyBillWounds6,
        links.mollyFleurPeace6,
        links.mollyHarrySaves6,
        links.mollyPercyHug6,
        phoenixLater.mollyArthurSaved5,
      ],
    },
  ],
  'arthur-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.arthurMollyClock6,
        phoenixLater.arthurNagini5,
        phoenixLater.arthurHarryVision5,
        phoenixLater.arthurPercyQuarrel5,
        phoenixLater.arthurPye5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.arthurPercyVisit6,
        links.arthurHarryDraco6,
        links.arthurMollyClock6,
        phoenixLater.arthurNagini5,
        phoenixLater.arthurPye5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.arthurBillWounds6,
        links.arthurLupinAdvice6,
        links.arthurPercyVisit6,
        links.arthurHarryDraco6,
        links.arthurMollyClock6,
      ],
    },
  ],
  'charlie-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.charlieBillHurt6,
        gobletLater.charlieHarryDragon4,
        gobletLater.charlieMollyDragons4,
        wizarding.charlieHagrid,
      ],
    },
  ],
  'kreacher': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.kreacherHarryMaster6,
        links.kreacherDumbledoreTest6,
        phoenixLead.kreacherSiriusBetray,
        phoenixLead.kreacherNarcissa,
        phoenixLead.kreacherBuckbeak,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.kreacherHarryMaster6,
        links.kreacherDobbyFight6,
        links.kreacherDumbledoreTest6,
        phoenixLead.kreacherSiriusBetray,
        phoenixLead.kreacherNarcissa,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.kreacherHarryMaster6,
        links.kreacherDracoFollows6,
        links.kreacherDobbyFight6,
        phoenixLead.kreacherSiriusBetray,
        phoenixLead.kreacherNarcissa,
      ],
    },
  ],
  'dobby': [
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.dobbyKreacherFight6,
        phoenixLater.dobbyHarryRoom5,
        phoenixLater.dobbyHermioneHats5,
        gobletLater.dobbyWinky4,
        gobletLater.dobbyDumbledore4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.dobbyHarrySpy6,
        links.dobbyDracoFollows6,
        links.dobbyKreacherFight6,
        phoenixLater.dobbyHermioneHats5,
        gobletLater.dobbyWinky4,
      ],
    },
  ],
  'buckbeak': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.buckbeakHarryOwner6,
        links.buckbeakHagridHome6,
        phoenixLater.buckbeakSiriusLost5,
        phoenixLater.buckbeakKreacherHurts5,
        azkabanCreatures.buckbeakHermioneSaved,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.buckbeakSnapeAttacks6,
        links.buckbeakHarryOwner6,
        links.buckbeakHagridHome6,
        phoenixLater.buckbeakSiriusLost5,
        azkabanCreatures.buckbeakHermioneSaved,
      ],
    },
  ],
  'fawkes': [
    {
      ...NOT_SHOWN,
      chapter: 161,
      film: 6,
      value: [
        links.fawkesDumbledoreLament6,
        creatures.fawkesHarrySaved,
        creatures.fawkesMonster,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.fawkesDumbledoreLament6,
        phoenixLater.fawkesVoldemortCurse5,
        gobletLater.fawkesHarryWands4,
        creatures.fawkesMonster,
      ],
    },
  ],
  'aragog': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.aragogHagridCares6,
        creatures.aragogMosag,
        creatures.aragogHarry,
        creatures.aragogMonster,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 154,
      film: 6,
      value: [
        links.aragogHagridBuries6,
        links.aragogHarryBurial6,
        links.aragogSlughornVenom6,
      ],
    },
  ],
  'mosag': [
    {
      ...NOT_SHOWN,
      chapter: 154,
      value: [links.mosagAragogDead6, creatures.mosagHagrid],
    },
  ],
  'sybill-trelawney': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.trelawneyFirenzeShares6,
        phoenixLater.trelawneyVoldemortProphecy5,
        phoenixLater.trelawneyDumbledoreHears5,
        phoenixLater.trelawneyUmbridgeDismisses5,
        phoenixLater.trelawneyMcgonagallHelps5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.trelawneySnapeListens6,
        links.trelawneyHarryTells6,
        links.trelawneyFirenzeShares6,
        phoenixLater.trelawneyVoldemortProphecy5,
        phoenixLater.trelawneyUmbridgeDismisses5,
      ],
    },
  ],
  'madam-pomfrey': [
    {
      ...NOT_SHOWN,
      chapter: 150,
      film: 6,
      value: [
        links.pomfreyRonPoison6,
        hogwarts.pomfreyHarryBones,
        hogwarts.pomfreyHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.pomfreyRonPoison6,
        links.pomfreyHarrySkull6,
        gobletLater.pomfreyHermioneTeeth4,
        gobletLater.pomfreyFredBeard4,
        azkabanSecond.pomfreyLupin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.pomfreyBillBites6,
        links.pomfreyDumbledoreTears6,
        links.pomfreyRonPoison6,
        links.pomfreyHarrySkull6,
        gobletLater.pomfreyHermioneTeeth4,
      ],
    },
  ],
  'professor-sprout': [
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.sproutMcgonagallOpen6,
        hogwarts.sproutHermione,
        hogwarts.sproutNorris,
      ],
    },
  ],
  'madam-pince': [
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [links.pinceHarryBook6, hogwarts.pinceHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.pinceHarryBook6,
        links.pinceFilchFuneral6,
        hogwarts.pinceHermione,
      ],
    },
  ],
  'phineas-nigellus': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.phineasMundungusThief6,
        phoenixPortraits.phineasNigellusSiriusDeath,
        phoenixPortraits.phineasNigellusDumbledore,
        phoenixPortraits.phineasNigellusHarry,
        phoenixPortraits.phineasNigellusFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.phineasDumbledoreOrders6,
        phoenixPortraits.phineasNigellusMessage,
        phoenixPortraits.phineasNigellusArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.phineasDumbledorePortrait6,
        links.phineasMundungusThief6,
        phoenixPortraits.phineasNigellusSiriusDeath,
        phoenixPortraits.phineasNigellusHarry,
        phoenixPortraits.phineasNigellusFudge,
      ],
    },
  ],
  'sorting-hat': [
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        hogwarts.hatHarrySword,
        links.hatDumbledoreKept6,
        hogwarts.hatFawkes,
      ],
    },
  ],
  'fang': [
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.fangHagridFire6,
        azkabanSecond.fangBuckbeak,
        creatures.fangHarrySpiders,
        creatures.fangRon,
      ],
    },
  ],
  'grawp': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.grawpHagridFuneral6,
        phoenixLast.grawpHarrySaved,
        phoenixLast.grawpHermione,
        phoenixLast.grawpFridwulfa,
      ],
    },
  ],
  'cornelius-fudge': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        links.fudgeScrimgeourReplaces6,
        links.fudgeVoldemortThreat6,
        phoenixLater.fudgeDumbledoreArrest5,
        phoenixLater.fudgeHarryHearing5,
        phoenixLater.fudgeUmbridgeSends5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.fudgeScrimgeourReplaces6,
        links.fudgeVoldemortThreat6,
        links.fudgeDumbledoreHarry6,
        phoenixLater.fudgeHarryHearing5,
        phoenixLater.fudgeUmbridgeSends5,
      ],
    },
  ],
  'rufus-scrimgeour': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        links.scrimgeourFudgeReplaces6,
        links.scrimgeourKingsleyGuard6,
        links.scrimgeourChorley6,
        phoenixMinistry.rufusScrimgeourTonks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.scrimgeourHarryPoster6,
        links.scrimgeourStanPrison6,
        links.scrimgeourPercyPretext6,
        links.scrimgeourFudgeReplaces6,
        links.scrimgeourKingsleyGuard6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.scrimgeourHarryPoster6,
        links.scrimgeourDumbledoreSecrets6,
        links.scrimgeourStanPrison6,
        links.scrimgeourPercyPretext6,
        links.scrimgeourFudgeReplaces6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.scrimgeourHarryFuneral6,
        links.scrimgeourDumbledoreSecrets6,
        links.scrimgeourStanPrison6,
        links.scrimgeourPercyPretext6,
        links.scrimgeourFudgeReplaces6,
      ],
    },
  ],
  'kingsley-shacklebolt': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        links.kingsleyScrimgeourPost6,
        phoenixLead.kingsleyShackleboltSiriusTibet,
        phoenixLead.kingsleyShackleboltDumbledore,
        phoenixLead.kingsleyShackleboltBellatrix,
        phoenixLead.kingsleyShackleboltHarryRescue,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.kingsleyScrimgeourPost6,
        links.kingsleyDumbledoreFuneral6,
        phoenixLead.kingsleyShackleboltSiriusTibet,
        phoenixLead.kingsleyShackleboltBellatrix,
        phoenixLead.kingsleyShackleboltHarryRescue,
      ],
    },
  ],
  'dolores-umbridge': [
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.umbridgeScrimgeourKeeps6,
        phoenixLead.doloresUmbridgeDementors,
        phoenixLead.doloresUmbridgeBack,
        phoenixLead.doloresUmbridgeMagorian,
        phoenixLead.doloresUmbridgeStunners,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.umbridgeDumbledoreFuneral6,
        links.umbridgeFirenzeFright6,
        links.umbridgeScrimgeourKeeps6,
        phoenixLead.doloresUmbridgeDementors,
        phoenixLead.doloresUmbridgeMagorian,
      ],
    },
  ],
  'dawlish': [
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.dawlishTonksGuard6,
        phoenixMinistry.dawlishDumbledoreDuel,
        phoenixMinistry.dawlishHagrid,
        phoenixMinistry.dawlishMcGonagall,
        phoenixMinistry.dawlishWilliamson,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.dawlishDumbledoreFollows6,
        links.dawlishScrimgeourOrders6,
        links.dawlishTonksGuard6,
        phoenixMinistry.dawlishHagrid,
        phoenixMinistry.dawlishMcGonagall,
      ],
    },
  ],
  'amelia-bones': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        links.ameliaVoldemortMurder6,
        links.ameliaFudgeMourns6,
        phoenixMinistry.ameliaBonesHarry,
        phoenixMinistry.ameliaBonesSusan,
        phoenixMinistry.ameliaBonesEdgar,
      ],
    },
  ],
  'emmeline-vance': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [
        links.emmelineFudgeNews6,
        phoenixOrder.emmelineVanceHarry,
        phoenixOrder.emmelineVancePhoto,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.emmelineSnapeClaims6,
        links.emmelineFudgeNews6,
        phoenixOrder.emmelineVanceHarry,
        phoenixOrder.emmelineVancePhoto,
      ],
    },
  ],
  'mundungus-fletcher': [
    {
      ...NOT_SHOWN,
      chapter: 144,
      value: [
        links.mundungusHarryThief6,
        links.mundungusSiriusSilver6,
        phoenixLater.mundungusFigg5,
        phoenixLater.mundungusMolly5,
        phoenixLater.mundungusFredShop5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.mundungusHarryThief6,
        links.mundungusSiriusSilver6,
        links.mundungusPhineasAngry6,
        phoenixLater.mundungusFigg5,
        phoenixLater.mundungusMolly5,
      ],
    },
  ],
  'mrs-figg': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        phoenixLater.mrsFiggHarryWatched5,
        links.figgDumbledoreFuneral6,
        phoenixLater.mrsFiggFudgeWitness5,
        phoenixLater.mrsFiggMundungusHit5,
        phoenixLater.mrsFiggDudleyHome5,
      ],
    },
  ],
  'florean-fortescue': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [links.floreanHarryMissed6, links.floreanBillNews6],
    },
  ],
  'mr-borgin': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [
        links.borginDracoThreat6,
        links.borginGreybackVisits6,
        links.borginHermioneTricks6,
        wizarding.borginLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.borginDracoCabinet6,
        links.borginGreybackVisits6,
        links.borginHermioneTricks6,
        wizarding.borginLucius,
      ],
    },
  ],
  'madam-rosmerta': [
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.rosmertaDracoCurse6,
        links.rosmertaKatieNecklace6,
        links.rosmertaDumbledoreBrooms6,
        azkabanWorld.rosmertaSirius,
        azkabanWorld.rosmertaDementors,
      ],
    },
  ],
  'stan-shunpike': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.stanHarryDoubts6,
        links.stanErnieBus6,
        azkabanWorld.stanSirius,
        azkabanWorld.stanMarsh,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.stanHarryDoubts6,
        links.stanScrimgeourKeeps6,
        links.stanErnieBus6,
        azkabanWorld.stanSirius,
        azkabanWorld.stanMarsh,
      ],
    },
  ],
  'ernie-prang': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [links.ernieStanArrest6, azkabanWorld.ernieHarry],
    },
  ],
  'madam-malkin': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [
        links.malkinNarcissaLeaves6,
        links.malkinDracoInsult6,
        links.malkinHarryWands6,
      ],
    },
  ],
  'madame-maxime': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.maximeHagridFuneral6,
        links.maximeDumbledoreFuneral6,
        phoenixLater.maximeKarkus5,
        phoenixLater.maximeGolgomath5,
        gobletTournament.maximeFleur,
      ],
    },
  ],
  'rita-skeeter': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        phoenixLater.ritaSkeeterHermioneForces5,
        phoenixLater.ritaSkeeterHarryStory5,
        links.ritaDumbledoreFuneral6,
        phoenixLater.ritaSkeeterUmbridge5,
        gobletLead.ritaSkeeterHagridSpied,
      ],
    },
  ],
  'aberforth-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.aberforthAlbusDead6,
        gobletMinistry.aberforthDumbledoreHagrid,
      ],
    },
  ],
  'nevilles-grandmother': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.granNevilleProud6,
        links.granMcgonagallCharms6,
        phoenixHogwarts.nevillesGrandmotherFrankWard,
        phoenixHogwarts.nevillesGrandmotherAlice,
        phoenixHogwarts.nevillesGrandmotherHarry,
      ],
    },
  ],
  'professor-dippet': [
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.dippetRiddleTeach6,
        links.dippetDumbledoreAdvice6,
        hogwarts.dippetHagrid,
      ],
    },
  ],
  'marvolo': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.marvoloMeropeHates6,
        links.marvoloMorfinSon6,
        links.marvoloSlytherinBlood6,
        links.marvoloOgdenRing6,
        creatures.marvoloRiddle,
      ],
    },
  ],
  'salazar-slytherin': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        hogwarts.slytherinRiddle,
        hogwarts.slytherinMonster,
        links.slytherinMarvoloHeir6,
        hogwarts.slytherinGryffindor,
        hogwarts.slytherinHufflepuff,
      ],
    },
  ],
  'helga-hufflepuff': [
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.hufflepuffHepzibahCup6,
        hogwarts.ravenclawSlytherin,
        hogwarts.hufflepuffGryffindor,
        hogwarts.hufflepuffRavenclaw,
      ],
    },
  ],
  'tom-riddles-father': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.fatherMeropeBewitched6,
        gobletLater.fatherVoldemortKilled4,
        creatures.fatherRiddleLeft,
        links.fatherMorfinAttacks6,
        links.fatherCeciliaRide6,
      ],
    },
  ],
  'mr-riddle': [
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.mrRiddleGrandsonKills6,
        links.mrRiddleMorfinBlamed6,
        gobletLast.mrRiddleSon,
        gobletLast.mrRiddleWife,
        gobletLast.mrRiddleFrankBryce,
      ],
    },
  ],
  'mrs-riddle': [
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.mrsRiddleGrandsonKills6,
        links.mrsRiddleHusbandDead6,
        links.mrsRiddleMorfinBlamed6,
        gobletLast.mrsRiddleSon,
        gobletLast.mrsRiddleFrankBryce,
      ],
    },
  ],
  'nagini': [
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        links.naginiVoldemortSoul6,
        phoenixLater.naginiArthurBites5,
        phoenixLater.naginiHarryEyes5,
        gobletLast.naginiFrankBryce,
      ],
    },
  ],
  'lily-potter': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      film: 6,
      value: [
        links.lilySlughornFavourite6,
        gobletLater.lilyHarryEcho4,
        wizarding.lilyJames,
        azkabanSecond.lilyPettigrew,
        wizarding.lilyVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.lilySlughornFavourite6,
        gobletLater.lilyHarryEcho4,
        phoenixLater.lilyJamesBully5,
        phoenixLater.lilySnapeInsult5,
        phoenixLater.lilyPetuniaBlood5,
      ],
    },
  ],
  'james-potter': [
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        phoenixLater.jamesHarryDoubts5,
        phoenixLater.jamesSnapeBully5,
        phoenixLater.jamesLilyRefuses5,
        phoenixLater.jamesSiriusShelter5,
        links.jamesAubreyHead6,
      ],
    },
  ],
  'sirius-black': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        links.siriusHarryHeir6,
        phoenixLater.siriusBellatrixKills5,
        phoenixLater.siriusKreacherBetrays5,
        phoenixLater.siriusJamesHome5,
        phoenixLater.siriusSnapeQuarrel5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 144,
      value: [
        links.siriusHarryHeir6,
        phoenixLater.siriusBellatrixKills5,
        phoenixLater.siriusKreacherBetrays5,
        phoenixLater.siriusJamesHome5,
        links.siriusMundungusSteals6,
      ],
    },
  ],
  'peter-pettigrew': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      film: 6,
      value: [
        links.peterSnapeHouse6,
        gobletLater.peterVoldemortHand4,
        gobletLater.peterCedric4,
        gobletLater.peterHarryBlood4,
        azkabanCreatures.peterSiriusBlamed,
      ],
    },
  ],
  'mrs-black': [
    {
      ...NOT_SHOWN,
      chapter: 135,
      value: [
        phoenixPortraits.mrsBlackDisowned,
        links.mrsBlackKreacherLeaves6,
        phoenixPortraits.mrsBlackRegulus,
        phoenixPortraits.mrsBlackAlphard,
        phoenixPortraits.mrsBlackAraminta,
      ],
    },
  ],
  'luna-lovegood': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.lunaHarryCool6,
        phoenixLead.lunaLovegoodGinnyHurt,
        phoenixLead.lunaLovegoodThestrals,
        phoenixLead.lunaLovegoodNevilleFight,
        phoenixLead.lunaLovegoodInterview,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      film: 6,
      value: [
        links.lunaHarryParty6,
        phoenixLead.lunaLovegoodGinnyFight,
        phoenixLead.lunaLovegoodNevilleFight,
        phoenixLead.lunaLovegoodHermioneFight,
        phoenixLead.lunaLovegoodThestrals,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.lunaHarryParty6,
        links.lunaZachariasLurgy6,
        links.lunaHermioneCries6,
        links.lunaGinnyKind6,
        links.lunaRonFunny6,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.lunaNevilleSeat6,
        links.lunaHarryParty6,
        links.lunaHermioneWatch6,
        links.lunaSnapeTricks6,
        links.lunaGinnyKind6,
      ],
    },
  ],
  'padma-patil': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.padmaParvatiHome6,
        phoenixLater.padmaHarryArmy5,
        gobletHogwarts.padmaRonLeft,
      ],
    },
  ],
  'zacharias-smith': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.zachariasGinnyHex6,
        phoenixHogwarts.zachariasSmithHarryLessons,
        phoenixHogwarts.zachariasSmithSummerby,
        phoenixHogwarts.zachariasSmithFredTrick,
        phoenixHogwarts.zachariasSmithKirke,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.zachariasGinnyCrash6,
        links.zachariasRonRemark6,
        links.zachariasCoote6,
        phoenixHogwarts.zachariasSmithHarryLessons,
        phoenixHogwarts.zachariasSmithSummerby,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.zachariasLuna6,
        links.zachariasGinnyCrash6,
        links.zachariasRonRemark6,
        links.zachariasCoote6,
        phoenixHogwarts.zachariasSmithHarryLessons,
      ],
    },
  ],
  'ernie-macmillan': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.ernieSlughorn6,
        phoenixLater.ernieHarryBelieves5,
        phoenixLater.ernieDracoTrain5,
        phoenixLater.ernieHannahPrefect5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.ernieHannahLeaves6,
        links.ernieSlughorn6,
        phoenixLater.ernieHarryBelieves5,
        phoenixLater.ernieDracoTrain5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.ernieHarryRuns6,
        links.ernieHannahLeaves6,
        links.ernieSlughorn6,
        phoenixLater.ernieDracoTrain5,
      ],
    },
  ],
  'moaning-myrtle': [
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.myrtleHarryNever6,
        gobletLater.myrtleCedric4,
        hogwarts.myrtleOlive,
        hogwarts.myrtleMonster,
        hogwarts.myrtleRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.myrtleDraco6,
        links.myrtleHarryDuel6,
        hogwarts.myrtleOlive,
        hogwarts.myrtleMonster,
        hogwarts.myrtleRiddle,
      ],
    },
  ],
  'cho-chang': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.choHarrySilent6,
        phoenixLater.choMichael5,
        gobletLater.choCedricLoss4,
        links.choMariettaTrain6,
        phoenixLater.choGinnySnitch5,
      ],
    },
  ],
  'michael-corner': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.michaelSlughorn6,
        phoenixHogwarts.michaelCornerCho,
        phoenixHogwarts.michaelCornerGinnyEnd,
        phoenixHogwarts.michaelCornerTerry,
        phoenixHogwarts.michaelCornerAnthony,
      ],
    },
  ],
  'marietta-edgecombe': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.mariettaHermioneMarks6,
        links.mariettaChoTrain6,
        phoenixHogwarts.mariettaEdgecombeUmbridge,
        phoenixHogwarts.mariettaEdgecombeMother,
        phoenixHogwarts.mariettaEdgecombeKingsley,
      ],
    },
  ],
  'theodore-nott': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.theodoreSlughorn6,
        links.theodoreFatherPrison6,
        phoenixHogwarts.theodoreNottDraco,
        phoenixHogwarts.theodoreNottHarry,
        phoenixHogwarts.theodoreNottHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.theodoreSlughorn6,
        links.theodoreDracoLaugh6,
        links.theodoreHermioneMocks6,
        links.theodoreFatherPrison6,
        phoenixHogwarts.theodoreNottHarry,
      ],
    },
  ],
  'andrew-kirke': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.kirkeCootePlace6,
        links.kirkeSloperOut6,
        phoenixHogwarts.andrewKirkeRon,
        phoenixHogwarts.andrewKirkeZacharias,
        phoenixHogwarts.andrewKirkeFred,
      ],
    },
  ],
  'jack-sloper': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.sloperPeakesPlace6,
        links.sloperKirkeOut6,
        phoenixHogwarts.jackSloperAngelinaHit,
        phoenixHogwarts.jackSloperGeorge,
      ],
    },
  ],
  'montague': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.montagueUrquhart6,
        phoenixLater.montagueFredCabinet5,
        phoenixLater.montagueUmbridge5,
        azkabanHogwarts.montagueKatie,
        azkabanHogwarts.montagueHooch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.montagueDracoCabinet6,
        links.montagueUrquhart6,
        phoenixLater.montagueFredCabinet5,
        phoenixLater.montagueUmbridge5,
        azkabanHogwarts.montagueKatie,
      ],
    },
  ],
  'eloise-midgen': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.eloiseHannahGone6,
        gobletHogwarts.eloiseHermione,
        gobletHogwarts.eloiseRonBall,
        gobletHogwarts.eloisePomfrey,
        gobletHogwarts.eloiseSprout,
      ],
    },
  ],
  'nearly-headless-nick': [
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.nickHarryProud6,
        phoenixLater.nickSirius5,
        phoenixLater.nickPeeves5,
        hogwarts.nickJustin,
        hogwarts.nickMonster,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        links.nickHarryProud6,
        links.nickBaronNews6,
        phoenixLater.nickSirius5,
        phoenixLater.nickPeeves5,
        hogwarts.nickJustin,
      ],
    },
  ],
  'bloody-baron': [
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        hogwarts.baronPeeves,
        links.baronNickNews6,
        links.baronDumbledoreBack6,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
