import type { Relationship, Timeline } from '~/data/types'

import { returningLinks as second } from './chamber-of-secrets-returning.relationships'
import { gobletReturningLinks as gobletReturning } from './goblet-of-fire-returning.relationships'
import { philosophersStoneLinks as first } from './philosophers-stone.relationships'
import { azkabanReturningLinks as azkabanReturning } from './prisoner-of-azkaban-returning.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the fifth story adds to the cards of the first story’s characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixReturningLinks = {
  hagridMotherDead5: {
    character: 'fridwulfa',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Hagrid’s mother was a giantess, and left when he was small. In the mountains he learns that she died years ago.',
      it: 'La madre di Hagrid era una gigantessa, e se ne andò quando lui era piccolo. Sulle montagne lui scopre che è morta da anni.',
    },
  },
  mcgonagallDumbledoreFlees5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster she is ready to fight for',
      it: 'Preside per cui è pronta a battersi',
    },
    summary: {
      en: 'Fudge wants to arrest Dumbledore, and McGonagall is ready to fight at his side. Dumbledore tells her that Hogwarts needs her, and disappears.',
      it: 'Caramell vuole arrestare Silente, e la McGranitt è pronta a battersi al suo fianco. Silente le dice che Hogwarts ha bisogno di lei, e scompare.',
    },
  },
  // harry-potter
  harryDudleySaved5: {
    character: 'dudley-dursley',
    type: { en: 'Cousin he saves', it: 'Cugino che salva' },
    summary: {
      en: 'Two Dementors attack Harry and Dudley near home. Harry drives them off with the Patronus Charm and brings his cousin back.',
      it: 'Due Dissennatori attaccano Harry e Dudley vicino a casa. Harry li scaccia con l’Incanto Patronus e riporta indietro il cugino.',
    },
  },
  harryFiggGuard5: {
    character: 'mrs-figg',
    type: {
      en: 'Neighbour who watches over him',
      it: 'Vicina che veglia su di lui',
    },
    summary: {
      en: 'Mrs Figg finds Harry after the Dementors attack. He learns that she knows all about magic, and that Dumbledore asked her to watch over him.',
      it: 'La signora Figg trova Harry dopo l’attacco dei Dissennatori. Lui scopre che sa tutto della magia, e che Silente le ha chiesto di vegliare su di lui.',
    },
  },
  harrySiriusHouse5: {
    character: 'sirius-black',
    type: { en: 'Godfather shut in the house', it: 'Padrino chiuso in casa' },
    summary: {
      en: 'Harry finds Sirius again in the old house of the Black family. The Ministry is still looking for him, and he cannot go out.',
      it: 'Harry ritrova Sirius nella vecchia casa della famiglia Black. Il Ministero lo cerca ancora, e lui non può uscire.',
    },
  },
  harryRonSilence5: {
    character: 'ron-weasley',
    type: {
      en: 'Friend who told him nothing',
      it: 'Amico che non gli ha detto niente',
    },
    summary: {
      en: 'All summer Ron and Hermione write to Harry without telling him what is going on. Dumbledore made them promise, and Harry shouts at them both.',
      it: 'Per tutta l’estate Ron e Hermione scrivono a Harry senza dirgli che cosa succede. Lo hanno promesso a Silente, e Harry se la prende con tutti e due.',
    },
  },
  harrySeamusLiar5: {
    character: 'seamus-finnigan',
    type: {
      en: 'Classmate who does not believe him',
      it: 'Compagno che non gli crede',
    },
    summary: {
      en: 'Seamus and his mother believe the newspaper, which calls Harry a liar. The two boys quarrel on the first evening of term.',
      it: 'Seamus e sua madre credono al giornale, che dà del bugiardo a Harry. I due ragazzi litigano la prima sera di scuola.',
    },
  },
  harryUmbridgeQuill5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher who makes him write in blood',
      it: 'Insegnante che lo fa scrivere col sangue',
    },
    summary: {
      en: 'Harry tells the class that Voldemort is back. Umbridge punishes him with a quill that cuts the words into his own hand.',
      it: 'Harry dice in classe che Voldemort è tornato. La Umbridge lo punisce con una piuma che gli incide le parole sulla mano.',
    },
  },
  harryHermioneTeach5: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who makes him a teacher',
      it: 'Amica che fa di lui un insegnante',
    },
    summary: {
      en: 'Umbridge’s lessons are useless. Hermione persuades Harry to teach the others how to defend themselves.',
      it: 'Le lezioni della Umbridge non servono a niente. Hermione convince Harry a insegnare agli altri a difendersi.',
    },
  },
  harryChoKiss5: {
    character: 'cho-chang',
    type: { en: 'Girl he kisses', it: 'Ragazza che bacia' },
    summary: {
      en: 'Harry kisses Cho under the mistletoe after one of the secret lessons. She is crying for Cedric.',
      it: 'Harry bacia Cho sotto il vischio, dopo una delle lezioni segrete. Lei piange per Cedric.',
    },
  },
  harryArthurSnake5: {
    character: 'arthur-weasley',
    type: {
      en: 'Man he saves with a dream',
      it: 'Uomo che salva con un sogno',
    },
    summary: {
      en: 'In a dream Harry sees a snake attack Arthur, as if he were the snake himself. He raises the alarm, and Arthur is found in time.',
      it: 'In sogno Harry vede un serpente attaccare Arthur, come se il serpente fosse lui. Dà l’allarme, e Arthur viene trovato in tempo.',
    },
  },
  harrySnapeMemory5: {
    character: 'severus-snape',
    type: { en: 'Teacher who throws him out', it: 'Insegnante che lo caccia' },
    summary: {
      en: 'Snape teaches Harry to close his mind against Voldemort. Harry sees one of his worst memories, and Snape ends the lessons.',
      it: 'Piton insegna a Harry a chiudere la mente a Voldemort. Harry vede uno dei suoi ricordi peggiori, e Piton mette fine alle lezioni.',
    },
  },
  harryJamesDoubt5: {
    character: 'james-potter',
    type: { en: 'Father who disappoints him', it: 'Padre che lo delude' },
    summary: {
      en: 'In Snape’s memory Harry sees James as a boy, bullying Snape for fun. He asks Sirius and Lupin to explain it to him.',
      it: 'Nel ricordo di Piton Harry vede James da ragazzo che tormenta Piton per divertirsi. Chiede a Sirius e a Lupin di spiegarglielo.',
    },
  },
  harryChoBreak5: {
    character: 'cho-chang',
    type: { en: 'Girl he quarrels with', it: 'Ragazza con cui litiga' },
    summary: {
      en: 'Harry and Cho kiss at Christmas. In spring she defends the friend who gave the group away, and they stop seeing each other.',
      it: 'Harry e Cho si baciano a Natale. In primavera lei difende l’amica che ha tradito il gruppo, e smettono di vedersi.',
    },
  },
  harrySiriusLoss5: {
    character: 'sirius-black',
    type: { en: 'Godfather he loses', it: 'Padrino che perde' },
    summary: {
      en: 'Harry goes to the Department of Mysteries to save Sirius, who is not there. Sirius comes to help him in the fight, and is killed before his eyes.',
      it: 'Harry va all’Ufficio Misteri per salvare Sirius, che non è lì. Sirius arriva ad aiutarlo nella battaglia, e viene ucciso davanti ai suoi occhi.',
    },
  },
  harryVoldemortMinistry5: {
    character: 'lord-voldemort',
    type: {
      en: 'Enemy who enters his mind',
      it: 'Nemico che gli entra nella mente',
    },
    summary: {
      en: 'Voldemort sends Harry a false vision to lure him to the Ministry. There he tries to take over his mind, but he cannot stay in it.',
      it: 'Voldemort manda a Harry una falsa visione per attirarlo al Ministero. Lì cerca di impadronirsi della sua mente, ma non riesce a restarci.',
    },
  },
  harryBellatrixChase5: {
    character: 'mrs-lestrange',
    type: { en: 'Woman he chases', it: 'Donna che insegue' },
    summary: {
      en: 'Bellatrix kills Sirius. Harry runs after her in a rage, and uses an Unforgivable Curse on her.',
      it: 'Bellatrix uccide Sirius. Harry la insegue pieno di rabbia, e usa contro di lei una Maledizione Senza Perdono.',
    },
  },
  harryDumbledoreAvoids5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who keeps away from him',
      it: 'Preside che lo evita',
    },
    summary: {
      en: 'Dumbledore defends Harry at his hearing, but avoids him all year. At the Ministry he comes in time to save him from Voldemort.',
      it: 'Silente difende Harry all’udienza, ma lo evita per tutto l’anno. Al Ministero arriva in tempo per salvarlo da Voldemort.',
    },
  },
  harryVoldemortProphecy5: {
    character: 'lord-voldemort',
    type: {
      en: 'Enemy a prophecy ties him to',
      it: 'Nemico a cui lo lega una profezia',
    },
    summary: {
      en: 'A prophecy says that neither Harry nor Voldemort can live while the other survives. Voldemort knows only the first part of it.',
      it: 'Una profezia dice che né Harry né Voldemort può vivere se l’altro sopravvive. Voldemort ne conosce solo la prima parte.',
    },
  },
  harryDumbledoreTruth5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who tells him everything',
      it: 'Preside che gli dice tutto',
    },
    summary: {
      en: 'After Sirius’s death Dumbledore tells Harry the prophecy. He admits that he should have told him sooner, and that he kept away to protect him.',
      it: 'Dopo la morte di Sirius Silente rivela a Harry la profezia. Ammette che doveva farlo prima, e che si è tenuto lontano per proteggerlo.',
    },
  },
  harryNevilleMinistry5: {
    character: 'neville-longbottom',
    type: {
      en: 'Classmate who fights beside him',
      it: 'Compagno che combatte al suo fianco',
    },
    summary: {
      en: 'Neville learns to defend himself in Harry’s lessons. He goes to the Ministry with him, and is at his side to the end of the fight.',
      it: 'Neville impara a difendersi alle lezioni di Harry. Va con lui al Ministero, e gli resta accanto fino alla fine della battaglia.',
    },
  },
  // ron-weasley
  ronHarryStand5: {
    character: 'harry-potter',
    type: { en: 'Friend he defends', it: 'Amico che difende' },
    summary: {
      en: 'Seamus says that Harry is lying about Voldemort. Ron takes Harry’s side at once.',
      it: 'Seamus dice che Harry mente su Voldemort. Ron prende subito le parti di Harry.',
    },
  },
  ronHermionePrefect5: {
    character: 'hermione-granger',
    type: { en: 'Prefect with him', it: 'Prefetta insieme a lui' },
    summary: {
      en: 'Ron and Hermione are made prefects of Gryffindor. He had not expected it, and neither had anyone else.',
      it: 'Ron e Hermione diventano prefetti di Grifondoro. Lui non se lo aspettava, e nemmeno gli altri.',
    },
  },
  ronMollyPrefect5: {
    character: 'molly-weasley',
    type: { en: 'Mother who is proud of him', it: 'Madre orgogliosa di lui' },
    summary: {
      en: 'Ron becomes a prefect. Molly is overjoyed, and buys him a new broom.',
      it: 'Ron diventa prefetto. Molly è felicissima, e gli compra una scopa nuova.',
    },
  },
  ronAngelinaKeeper5: {
    character: 'angelina-johnson',
    type: { en: 'Captain who picks him', it: 'Capitana che lo sceglie' },
    summary: {
      en: 'Angelina is the new captain, and chooses Ron as Gryffindor’s Keeper.',
      it: 'Angelina è la nuova capitana, e sceglie Ron come Portiere di Grifondoro.',
    },
  },
  ronPercyLetter5: {
    character: 'percy-weasley',
    type: {
      en: 'Brother whose letter he tears up',
      it: 'Fratello di cui strappa la lettera',
    },
    summary: {
      en: 'Percy writes to Ron that he should stay away from Harry. Ron tears the letter to pieces.',
      it: 'Percy scrive a Ron che farebbe meglio a stare lontano da Harry. Ron fa a pezzi la lettera.',
    },
  },
  ronDracoSong5: {
    character: 'draco-malfoy',
    type: {
      en: 'Rival with a cruel song',
      it: 'Rivale con una canzone crudele',
    },
    summary: {
      en: 'Draco and his friends make up a song that says Ron lets every ball in. The Slytherins sing it at the match, and Ron plays worse and worse.',
      it: 'Draco e i suoi amici inventano una canzone che dice che Ron fa passare ogni palla. I Serpeverde la cantano alla partita, e Ron gioca sempre peggio.',
    },
  },
  ronDracoSongEnd5: {
    character: 'draco-malfoy',
    type: {
      en: 'Rival whose song he turns around',
      it: 'Rivale a cui rovescia la canzone',
    },
    summary: {
      en: 'Draco and the Slytherins mock Ron’s saves with a song. In the last match Ron plays well, and Gryffindor sings it to praise him.',
      it: 'Draco e i Serpeverde prendono in giro le parate di Ron con una canzone. All’ultima partita Ron gioca bene, e Grifondoro la canta per lodarlo.',
    },
  },
  ronHarryMinistry5: {
    character: 'harry-potter',
    type: {
      en: 'Friend he follows to the Ministry',
      it: 'Amico che segue al Ministero',
    },
    summary: {
      en: 'Ron defends Harry when Seamus calls him a liar. At the end of the year he flies to the Ministry with him, to look for Sirius.',
      it: 'Ron difende Harry quando Seamus gli dà del bugiardo. A fine anno vola con lui al Ministero, a cercare Sirius.',
    },
  },
  ronArthurSnake5: {
    character: 'arthur-weasley',
    type: { en: 'Father he nearly loses', it: 'Padre che rischia di perdere' },
    summary: {
      en: 'A snake attacks Arthur at the Ministry. Harry sees it in a dream, and Ron’s father is saved.',
      it: 'Un serpente attacca Arthur al Ministero. Harry lo vede in sogno, e il padre di Ron si salva.',
    },
  },
  ronSeamusStand5: {
    character: 'seamus-finnigan',
    type: { en: 'Classmate he stands up to', it: 'Compagno a cui tiene testa' },
    summary: {
      en: 'When school starts again, Seamus does not believe what Harry says about Voldemort. Ron tells him to stop.',
      it: 'Quando ricomincia la scuola, Seamus non crede a quello che Harry dice di Voldemort. Ron gli dice di smetterla.',
    },
  },
  ronDracoSquad5: {
    character: 'draco-malfoy',
    type: {
      en: 'Student who catches him for Umbridge',
      it: 'Studente che lo cattura per la Umbridge',
    },
    summary: {
      en: 'Draco joins the group of students who help Umbridge. They catch Ron and his friends, but Ron and the others get free.',
      it: 'Draco entra nel gruppo di studenti che aiutano la Umbridge. Catturano Ron e i suoi amici, ma Ron e gli altri si liberano.',
    },
  },
  ronHermioneLessons5: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who plans the lessons with him',
      it: 'Amica con cui prepara le lezioni',
    },
    summary: {
      en: 'Umbridge teaches them nothing useful. Ron and Hermione ask Harry to give lessons in secret.',
      it: 'La Umbridge non insegna niente di utile. Ron e Hermione chiedono a Harry di dare lezioni in segreto.',
    },
  },
  // hermione-granger
  hermioneKreacher5: {
    character: 'kreacher',
    type: {
      en: 'House-elf she is kind to',
      it: 'Elfo domestico con cui è gentile',
    },
    summary: {
      en: 'Kreacher insults Hermione because her parents are Muggles. She is polite to him all the same.',
      it: 'Kreacher insulta Hermione perché i suoi genitori sono Babbani. Lei resta gentile con lui.',
    },
  },
  hermioneRonPrefect5: {
    character: 'ron-weasley',
    type: { en: 'Prefect with her', it: 'Prefetto insieme a lei' },
    summary: {
      en: 'Hermione and Ron are made prefects of Gryffindor in the same summer.',
      it: 'Hermione e Ron diventano prefetti di Grifondoro nella stessa estate.',
    },
  },
  hermioneHarryTeach5: {
    character: 'harry-potter',
    type: {
      en: 'Friend she asks to teach',
      it: 'Amico a cui chiede di insegnare',
    },
    summary: {
      en: 'Umbridge will not let them practise any spells. It is Hermione’s idea that Harry should teach the others in secret.',
      it: 'La Umbridge non permette di provare nessun incantesimo. È di Hermione l’idea che Harry insegni agli altri in segreto.',
    },
  },
  hermioneDobbyHats5: {
    character: 'dobby',
    type: {
      en: 'House-elf who takes her hats',
      it: 'Elfo domestico che prende i suoi cappelli',
    },
    summary: {
      en: 'Hermione leaves knitted hats about to free the elves of Hogwarts. Dobby takes them all, and she does not know.',
      it: 'Hermione lascia in giro cappelli di lana per liberare gli elfi di Hogwarts. Li prende tutti Dobby, e lei non lo sa.',
    },
  },
  hermioneRitaForced5: {
    character: 'rita-skeeter',
    type: {
      en: 'Reporter who has to obey her',
      it: 'Giornalista che deve ubbidirle',
    },
    summary: {
      en: 'Hermione knows that Rita can turn into a beetle. To keep the secret, she makes her write Harry’s true story for no money.',
      it: 'Hermione sa che Rita può trasformarsi in uno scarabeo. In cambio del silenzio le fa scrivere la vera storia di Harry, senza compenso.',
    },
  },
  hermioneMariettaJinx5: {
    character: 'marietta-edgecombe',
    type: {
      en: 'Girl marked by her spell',
      it: 'Ragazza segnata dal suo incantesimo',
    },
    summary: {
      en: 'Hermione puts a jinx on the list of the group. When Marietta gives them away, spots spell out the word “sneak” across her face.',
      it: 'Hermione mette una fattura sulla lista del gruppo. Quando Marietta li tradisce, sul viso le spuntano dei brufoli che formano la parola “SPIA”.',
    },
  },
  hermioneUmbridgeForest5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher she leads into the forest',
      it: 'Insegnante che attira nella foresta',
    },
    summary: {
      en: 'Umbridge is about to torture Harry. Hermione invents a secret weapon and leads her into the forest, where the centaurs carry her off.',
      it: 'La Umbridge sta per torturare Harry. Hermione si inventa un’arma segreta e la porta nella foresta, dove i centauri la trascinano via.',
    },
  },
  hermioneGrawp5: {
    character: 'grawp',
    type: {
      en: 'Giant she is introduced to',
      it: 'Gigante che le viene presentato',
    },
    summary: {
      en: 'Hagrid hides his half-brother Grawp in the forest. He takes Hermione and Harry to meet him.',
      it: 'Hagrid nasconde nella foresta il fratellastro Grop. Porta Hermione e Harry a conoscerlo.',
    },
  },
  hermioneRonLessons5: {
    character: 'ron-weasley',
    type: {
      en: 'Friend who backs her plan',
      it: 'Amico che appoggia il suo piano',
    },
    summary: {
      en: 'Ron agrees with Hermione that Harry should teach them. He joins the secret group with her.',
      it: 'Ron è d’accordo con Hermione: deve essere Harry a insegnare. Entra con lei nel gruppo segreto.',
    },
  },
  hermioneDolohov5: {
    character: 'antonin-dolohov',
    type: {
      en: 'Death Eater who wounds her',
      it: 'Mangiamorte che la ferisce',
    },
    summary: {
      en: 'In the Department of Mysteries Dolohov hits Hermione with a curse. She falls unconscious, and has to be treated in the hospital wing.',
      it: 'Nell’Ufficio Misteri Dolohov colpisce Hermione con una maledizione. Lei perde i sensi, e deve essere curata in infermeria.',
    },
  },
  // neville-longbottom
  nevilleHarryBelieves5: {
    character: 'harry-potter',
    type: { en: 'Classmate he believes', it: 'Compagno a cui crede' },
    summary: {
      en: 'The newspaper calls Harry a liar. Neville and his grandmother believe that he is telling the truth.',
      it: 'Il giornale dà del bugiardo a Harry. Neville e sua nonna credono che dica la verità.',
    },
  },
  nevilleHarryLessons5: {
    character: 'harry-potter',
    type: {
      en: 'Classmate whose secret group he joins',
      it: 'Compagno nel cui gruppo segreto entra',
    },
    summary: {
      en: 'In Harry’s secret lessons Neville learns to defend himself, and gets better and better.',
      it: 'Alle lezioni segrete di Harry Neville impara a difendersi, e diventa sempre più bravo.',
    },
  },
  nevilleDracoJoke5: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy he throws himself at',
      it: 'Ragazzo contro cui si scaglia',
    },
    summary: {
      en: 'Draco jokes about people who are out of their minds in hospital. Neville goes for him, and Harry and Ron hold him back.',
      it: 'Draco scherza sulla gente ricoverata perché ha perso la ragione. Neville gli si scaglia contro, e Harry e Ron lo trattengono.',
    },
  },
  nevilleAlice5: {
    character: 'alice-longbottom',
    type: {
      en: 'Mother who gives him a wrapper',
      it: 'Madre che gli regala una cartina',
    },
    summary: {
      en: 'Neville visits his mother at St Mungo’s. She does not know him, but gives him an empty gum wrapper, and he keeps it.',
      it: 'Neville va a trovare sua madre al San Mungo. Lei non lo riconosce, ma gli dà una cartina di gomma da masticare, e lui la conserva.',
    },
  },
  nevilleBellatrixFree5: {
    character: 'mrs-lestrange',
    type: {
      en: 'Woman who tortured his parents',
      it: 'Donna che ha torturato i suoi genitori',
    },
    summary: {
      en: 'Bellatrix tortured Neville’s parents until they lost their minds. When she escapes from Azkaban, he works harder than ever.',
      it: 'Bellatrix ha torturato i genitori di Neville fino a far perdere loro la ragione. Quando lei evade da Azkaban, lui si impegna più che mai.',
    },
  },
  nevilleBellatrixMeets5: {
    character: 'mrs-lestrange',
    type: {
      en: 'Woman who tortured his parents',
      it: 'Donna che ha torturato i suoi genitori',
    },
    summary: {
      en: 'Bellatrix tortured Neville’s parents, and went to Azkaban for it. She escapes, and he finds her in front of him at the Ministry.',
      it: 'Bellatrix ha torturato i genitori di Neville, ed è finita ad Azkaban. Evade, e lui se la ritrova davanti al Ministero.',
    },
  },
  nevilleFrankOrder5: {
    character: 'frank-longbottom',
    type: { en: 'Father in the first Order', it: 'Padre nel primo Ordine' },
    summary: {
      en: 'Neville’s father was in the first Order of the Phoenix. Bellatrix tortured him and his wife, and they have never recovered.',
      it: 'Il padre di Neville era nel primo Ordine della Fenice. Bellatrix ha torturato lui e la moglie, e non si sono mai ripresi.',
    },
  },
  nevilleGinnyMinistry5: {
    character: 'ginny-weasley',
    type: { en: 'Friend who comes with them', it: 'Amica che va con loro' },
    summary: {
      en: 'Neville and Ginny both learn to defend themselves in Harry’s secret lessons. They fly to the Ministry together, with Harry and the others.',
      it: 'Neville e Ginny imparano tutti e due a difendersi alle lezioni segrete di Harry. Volano insieme al Ministero, con Harry e gli altri.',
    },
  },
  nevilleHarryEnd5: {
    character: 'harry-potter',
    type: {
      en: 'Friend he stays with to the end',
      it: 'Amico con cui resta fino all’ultimo',
    },
    summary: {
      en: 'Harry’s lessons give Neville confidence. In the Department of Mysteries he keeps fighting beside him when their friends are hurt.',
      it: 'Le lezioni di Harry danno sicurezza a Neville. Nell’Ufficio Misteri continua a combattere accanto a lui quando i loro amici sono feriti.',
    },
  },
  nevilleBellatrixCurse5: {
    character: 'mrs-lestrange',
    type: {
      en: 'Woman who tortures him too',
      it: 'Donna che tortura anche lui',
    },
    summary: {
      en: 'Bellatrix tortured Neville’s parents. At the Ministry she uses the same curse on him, to make Harry give in.',
      it: 'Bellatrix ha torturato i genitori di Neville. Al Ministero usa la stessa maledizione su di lui, per far cedere Harry.',
    },
  },
  nevilleVoldemortChoice5: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard who could have chosen him',
      it: 'Mago che poteva scegliere lui',
    },
    summary: {
      en: 'The prophecy about Voldemort’s enemy fitted Neville as well as Harry. Voldemort decided that it meant Harry.',
      it: 'La profezia sul nemico di Voldemort poteva riguardare Neville quanto Harry. Voldemort decise che si trattava di Harry.',
    },
  },
  nevilleDolohov5: {
    character: 'antonin-dolohov',
    type: {
      en: 'Death Eater who breaks his father’s wand',
      it: 'Mangiamorte che spezza la bacchetta di suo padre',
    },
    summary: {
      en: 'In the fight Dolohov breaks Neville’s nose and wand. The wand had been his father’s.',
      it: 'Nella battaglia Dolohov rompe a Neville il naso e la bacchetta. La bacchetta era stata di suo padre.',
    },
  },
  // ginny-weasley
  ginnyMichael5: {
    character: 'michael-corner',
    type: { en: 'Boyfriend', it: 'Fidanzato' },
    summary: {
      en: 'Ginny goes out with Michael Corner, and brings him to the meeting of the secret group.',
      it: 'Ginny sta con Michael Corner, e lo porta alla riunione del gruppo segreto.',
    },
  },
  ginnyHarrySeeker5: {
    character: 'harry-potter',
    type: { en: 'Seeker she replaces', it: 'Cercatore che sostituisce' },
    summary: {
      en: 'Umbridge bans Harry from Quidditch. Ginny becomes Gryffindor’s Seeker in his place.',
      it: 'La Umbridge vieta il Quidditch a Harry. Ginny diventa la Cercatrice di Grifondoro al suo posto.',
    },
  },
  ginnyHarryPossessed5: {
    character: 'harry-potter',
    type: { en: 'Friend she sets right', it: 'Amico a cui apre gli occhi' },
    summary: {
      en: 'Harry is afraid that Voldemort controls him. Ginny, who has been through it, explains to him why that is not so.',
      it: 'Harry ha paura che Voldemort lo controlli. Ginny, che ci è passata, gli spiega perché non è così.',
    },
  },
  ginnyArthurSnake5: {
    character: 'arthur-weasley',
    type: { en: 'Father who is attacked', it: 'Padre che viene attaccato' },
    summary: {
      en: 'Ginny’s father is attacked by a snake at the Ministry. He is found in time, and gets better.',
      it: 'Il padre di Ginny viene attaccato da un serpente al Ministero. Lo trovano in tempo, e guarisce.',
    },
  },
  ginnyChoSnitch5: {
    character: 'cho-chang',
    type: { en: 'Seeker she beats', it: 'Cercatrice che batte' },
    summary: {
      en: 'In the last match Ginny catches the Snitch under Cho’s nose, and Gryffindor wins the Cup.',
      it: 'All’ultima partita Ginny prende il Boccino sotto il naso di Cho, e Grifondoro vince la Coppa.',
    },
  },
  ginnyHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Friend she goes to fight with',
      it: 'Amico con cui va a combattere',
    },
    summary: {
      en: 'Ginny joins Harry’s secret lessons. Then she flies to the Ministry with him, and fights the Death Eaters.',
      it: 'Ginny partecipa alle lezioni segrete di Harry. Poi vola con lui al Ministero, e combatte contro i Mangiamorte.',
    },
  },
  ginnyMichaelEnd5: {
    character: 'michael-corner',
    type: { en: 'Boyfriend she leaves', it: 'Fidanzato che lascia' },
    summary: {
      en: 'Michael Corner sulks when Gryffindor beats his house at Quidditch. Ginny breaks up with him.',
      it: 'Michael Corner mette il broncio quando Grifondoro batte la sua Casa a Quidditch. Ginny lo lascia.',
    },
  },
  ginnyDean5: {
    character: 'dean-thomas',
    type: {
      en: 'Boy she says she has chosen',
      it: 'Ragazzo che dice di aver scelto',
    },
    summary: {
      en: 'On the train home Ron hopes that Ginny will choose someone better. She answers that she has chosen Dean.',
      it: 'Sul treno di ritorno Ron spera che Ginny scelga qualcuno di meglio. Lei risponde che ha scelto Dean.',
    },
  },
  // fred-weasley
  fredMundungus5: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Wizard who sells him ingredients',
      it: 'Mago che gli vende ingredienti',
    },
    summary: {
      en: 'Fred and George need rare things for their joke shop. Mundungus gets them, and asks no questions.',
      it: 'A Fred e George servono cose rare per il negozio di scherzi. Mundungus gliele procura, senza fare domande.',
    },
  },
  fredUmbridgeBan5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher who bans him from Quidditch',
      it: 'Insegnante che gli vieta il Quidditch',
    },
    summary: {
      en: 'Harry and George attack Draco after a match. Umbridge bans both of them from Quidditch for life, and Fred with them.',
      it: 'Dopo una partita Harry e George attaccano Draco. La Umbridge vieta a tutti e due il Quidditch a vita, e a Fred insieme a loro.',
    },
  },
  fredMontague5: {
    character: 'montague',
    type: {
      en: 'Slytherin he pushes into a cabinet',
      it: 'Serpeverde che spinge in un armadio',
    },
    summary: {
      en: 'Montague wants to take points from Gryffindor. Fred and George push him head first into a broken Vanishing Cabinet.',
      it: 'Montague vuole togliere punti a Grifondoro. Fred e George lo spingono a testa in giù in un Armadio Svanitore rotto.',
    },
  },
  fredUmbridgeLeaves5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he leaves behind',
      it: 'Preside che si lascia alle spalle',
    },
    summary: {
      en: 'Fred and George throw Umbridge’s school into chaos. Then they fly away on their brooms, and do not come back to class.',
      it: 'Fred e George gettano nel caos la scuola della Umbridge. Poi volano via sulle scope, e non tornano più in classe.',
    },
  },
  fredGeorgeLeaves5: {
    character: 'george-weasley',
    type: {
      en: 'Twin he leaves school with',
      it: 'Gemello con cui lascia la scuola',
    },
    summary: {
      en: 'Fred and George invent sweets that make people ill, and sell them to students. They leave Hogwarts together before the end of the year.',
      it: 'Fred e George inventano dolci che fanno star male, e li vendono agli studenti. Lasciano Hogwarts insieme prima della fine dell’anno.',
    },
  },
  fredHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Friend whose secret group he joins',
      it: 'Amico nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Umbridge’s lessons are useless. Fred and George join the ones that Harry gives in secret.',
      it: 'Le lezioni della Umbridge non servono a niente. Fred e George si uniscono a quelle che Harry tiene in segreto.',
    },
  },
  fredArthurSnake5: {
    character: 'arthur-weasley',
    type: { en: 'Father who is attacked', it: 'Padre che viene attaccato' },
    summary: {
      en: 'One night a snake attacks Fred’s father at the Ministry. Harry has seen it in a dream, and help comes in time.',
      it: 'Una notte un serpente attacca il padre di Fred al Ministero. Harry lo ha visto in sogno, e gli aiuti arrivano in tempo.',
    },
  },
  fredPeeves5: {
    character: 'peeves',
    type: {
      en: 'Poltergeist who salutes him',
      it: 'Poltergeist che lo saluta',
    },
    summary: {
      en: 'As he leaves, Fred asks Peeves to make Umbridge’s life hard. Peeves, who never obeys students, salutes the twins and does it.',
      it: 'Mentre se ne va, Fred chiede a Pix di rendere la vita difficile alla Umbridge. Pix, che non ubbidisce mai agli studenti, saluta i gemelli e lo fa.',
    },
  },
  fredHarryShop5: {
    character: 'harry-potter',
    type: {
      en: 'Friend who made his shop possible',
      it: 'Amico che ha reso possibile il negozio',
    },
    summary: {
      en: 'Harry gave Fred and George his prize from the tournament. With it they open their joke shop in Diagon Alley.',
      it: 'Harry ha regalato a Fred e George il premio del torneo. Con quei soldi aprono il loro negozio di scherzi a Diagon Alley.',
    },
  },
  // george-weasley
  georgeMundungus5: {
    character: 'mundungus-fletcher',
    type: { en: 'Wizard who gets him supplies', it: 'Mago che lo rifornisce' },
    summary: {
      en: 'George and Fred are getting ready to open a joke shop. Mundungus brings them what they cannot find in the shops.',
      it: 'George e Fred si preparano ad aprire un negozio di scherzi. Mundungus porta loro quello che nei negozi non si trova.',
    },
  },
  georgeDracoFight5: {
    character: 'draco-malfoy',
    type: { en: 'Boy he hits', it: 'Ragazzo che picchia' },
    summary: {
      en: 'After the match Draco insults George’s parents. George and Harry throw themselves at him, and hit him with their fists.',
      it: 'Dopo la partita Draco insulta i genitori di George. George e Harry gli si buttano addosso, e lo prendono a pugni.',
    },
  },
  georgeUmbridgeBan5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher who bans him from Quidditch',
      it: 'Insegnante che gli vieta il Quidditch',
    },
    summary: {
      en: 'Umbridge punishes George for the fight with Draco. He may never play Quidditch at Hogwarts again.',
      it: 'La Umbridge punisce George per la lite con Draco. Non potrà mai più giocare a Quidditch a Hogwarts.',
    },
  },
  georgeUmbridgeLeaves5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he rebels against',
      it: 'Preside a cui si ribella',
    },
    summary: {
      en: 'George and Fred have had enough of Umbridge’s rules. They turn the school upside down, and fly off on their brooms.',
      it: 'George e Fred ne hanno abbastanza delle regole della Umbridge. Mettono la scuola sottosopra, e volano via sulle scope.',
    },
  },
  georgeFredLeaves5: {
    character: 'fred-weasley',
    type: {
      en: 'Twin he leaves school with',
      it: 'Gemello con cui lascia la scuola',
    },
    summary: {
      en: 'George leaves Hogwarts with Fred before the end of their last year. They would rather sell jokes than sit exams.',
      it: 'George lascia Hogwarts con Fred prima della fine dell’ultimo anno. Agli esami preferiscono la vendita di scherzi.',
    },
  },
  georgeHarryArmy5: {
    character: 'harry-potter',
    type: {
      en: 'Friend whose secret group he joins',
      it: 'Amico nel cui gruppo segreto entra',
    },
    summary: {
      en: 'George joins Harry’s secret lessons, together with Fred and Ginny.',
      it: 'George partecipa alle lezioni segrete di Harry, insieme a Fred e Ginny.',
    },
  },
  georgeArthurSnake5: {
    character: 'arthur-weasley',
    type: { en: 'Father who is attacked', it: 'Padre che viene attaccato' },
    summary: {
      en: 'George’s father is badly hurt by a snake while he is on guard for the Order of the Phoenix. He recovers.',
      it: 'Il padre di George viene ferito gravemente da un serpente mentre è di guardia per l’Ordine della Fenice. Si riprende.',
    },
  },
  georgeHarryShop5: {
    character: 'harry-potter',
    type: {
      en: 'Friend who made his shop possible',
      it: 'Amico che ha reso possibile il negozio',
    },
    summary: {
      en: 'Everyone wonders where the twins found the money for a shop. It is Harry’s prize from the tournament.',
      it: 'Tutti si chiedono dove i gemelli abbiano trovato i soldi per un negozio. Sono quelli del premio che Harry ha vinto al torneo.',
    },
  },
  georgeFilchWhip5: {
    character: 'filch',
    type: {
      en: 'Caretaker who wants to whip him',
      it: 'Custode che vuole frustarlo',
    },
    summary: {
      en: 'Umbridge lets Filch whip students. He hurries to fetch the twins, but they are already flying away.',
      it: 'La Umbridge dà a Gazza il permesso di frustare gli studenti. Lui corre a prendere i gemelli, ma loro stanno già volando via.',
    },
  },
  // percy-weasley
  percyArthurQuarrel5: {
    character: 'arthur-weasley',
    type: { en: 'Father he breaks with', it: 'Padre con cui rompe' },
    summary: {
      en: 'Arthur thinks that the Ministry only wants Percy as a spy on the family. They have a terrible quarrel, and Percy leaves home.',
      it: 'Arthur pensa che il Ministero voglia Percy solo per spiare la famiglia. Litigano in modo terribile, e Percy se ne va di casa.',
    },
  },
  percyMollyDoor5: {
    character: 'molly-weasley',
    type: {
      en: 'Mother he shuts the door on',
      it: 'Madre a cui chiude la porta in faccia',
    },
    summary: {
      en: 'Molly goes to London to make peace with Percy. He slams the door in her face.',
      it: 'Molly va a Londra per fare pace con Percy. Lui le sbatte la porta in faccia.',
    },
  },
  percyFudgeAssistant5: {
    character: 'cornelius-fudge',
    type: { en: 'Minister he works for', it: 'Ministro per cui lavora' },
    summary: {
      en: 'Fudge makes Percy his Junior Assistant. Percy takes the Minister’s side against Dumbledore.',
      it: 'Caramell fa di Percy il suo assistente junior. Percy si schiera con il Ministro contro Silente.',
    },
  },
  percyHarryHearing5: {
    character: 'harry-potter',
    type: { en: 'Boy he will not look at', it: 'Ragazzo che non guarda' },
    summary: {
      en: 'Percy takes notes at Harry’s hearing and agrees with everything Fudge says. He acts as if he did not know Harry.',
      it: 'Percy scrive il verbale all’udienza di Harry e dà sempre ragione a Caramell. Fa finta di non conoscere Harry.',
    },
  },
  percyRonLetter5: {
    character: 'ron-weasley',
    type: {
      en: 'Brother he gives bad advice to',
      it: 'Fratello a cui dà un cattivo consiglio',
    },
    summary: {
      en: 'Percy is pleased that Ron is a prefect. He writes to him that he should stop being friends with Harry.',
      it: 'Percy è contento che Ron sia prefetto. Gli scrive che dovrebbe smettere di essere amico di Harry.',
    },
  },
  percyFudgeSide5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister he stands beside',
      it: 'Ministro al cui fianco si schiera',
    },
    summary: {
      en: 'Percy stands by Fudge when the Ministry turns against Harry and Dumbledore.',
      it: 'Percy sta dalla parte di Caramell quando il Ministero si mette contro Harry e Silente.',
    },
  },
  percyDumbledoreArrest5: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster he sees accused', it: 'Preside che vede accusare' },
    summary: {
      en: 'Percy is in Dumbledore’s office with Fudge when the Minister wants to arrest the headmaster.',
      it: 'Percy è nell’ufficio di Silente con Caramell quando il Ministro vuole arrestare il preside.',
    },
  },
  percyHarryTrial5: {
    character: 'harry-potter',
    type: { en: 'Boy he sees on trial', it: 'Ragazzo che vede sotto processo' },
    summary: {
      en: 'Harry has to answer for using magic away from school. Percy attends the hearing on the Ministry’s side.',
      it: 'Harry deve rispondere di una magia fatta fuori dalla scuola. Percy assiste all’udienza dalla parte del Ministero.',
    },
  },
  percyMollyJumper5: {
    character: 'molly-weasley',
    type: {
      en: 'Mother whose present he sends back',
      it: 'Madre a cui rimanda il regalo',
    },
    summary: {
      en: 'Percy slams the door on Molly when she wants to make peace. At Christmas he sends back the jumper she has made him.',
      it: 'Percy sbatte la porta in faccia a Molly quando lei vuole fare pace. A Natale le rimanda indietro il maglione fatto da lei.',
    },
  },
  // severus-snape
  snapeUmbridgeInspects5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who asks about his past',
      it: 'Ispettrice che gli chiede del passato',
    },
    summary: {
      en: 'Umbridge comes to Snape’s lesson. She asks him why he never gets the post he wants, Defence Against the Dark Arts.',
      it: 'La Umbridge assiste alla lezione di Piton. Gli chiede perché non ottiene mai il posto che vuole, quello di Difesa contro le Arti Oscure.',
    },
  },
  snapeHarryLessons5: {
    character: 'harry-potter',
    type: {
      en: 'Student he teaches against his will',
      it: 'Studente a cui insegna controvoglia',
    },
    summary: {
      en: 'Dumbledore orders Snape to teach Harry how to close his mind to Voldemort. Neither of them likes it.',
      it: 'Silente ordina a Piton di insegnare a Harry a chiudere la mente a Voldemort. A nessuno dei due piace.',
    },
  },
  snapeSiriusQuarrel5: {
    character: 'sirius-black',
    type: { en: 'Old enemy he taunts', it: 'Vecchio nemico che provoca' },
    summary: {
      en: 'Snape comes to Sirius’s house to speak with Harry. He taunts Sirius because he is not allowed out, and they nearly fight.',
      it: 'Piton va a casa di Sirius per parlare con Harry. Provoca Sirius perché non può uscire, e per poco non si battono.',
    },
  },
  snapeHarryMemory5: {
    character: 'harry-potter',
    type: {
      en: 'Student who sees his memory',
      it: 'Studente che vede il suo ricordo',
    },
    summary: {
      en: 'Snape has to teach Harry to close his mind. Harry sees a memory that shames him, and Snape refuses to go on.',
      it: 'Piton deve insegnare a Harry a chiudere la mente. Harry vede un ricordo umiliante, e Piton si rifiuta di continuare.',
    },
  },
  snapeJamesBully5: {
    character: 'james-potter',
    type: { en: 'Boy who bullies him', it: 'Ragazzo che lo tormenta' },
    summary: {
      en: 'When they are at Hogwarts together, James attacks Snape for fun in front of his friends. Snape never forgets it.',
      it: 'Quando sono insieme a Hogwarts, James attacca Piton per divertimento davanti agli amici. Piton non lo dimentica.',
    },
  },
  snapeLilyDefends5: {
    character: 'lily-potter',
    type: { en: 'Girl who defends him', it: 'Ragazza che lo difende' },
    summary: {
      en: 'James hangs Snape upside down by a spell. Lily takes Snape’s side, and he answers her with an ugly insult.',
      it: 'James appende Piton a testa in giù con un incantesimo. Lily prende le difese di Piton, e lui le risponde con un brutto insulto.',
    },
  },
  snapeUmbridgePotion5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he gives no potion to',
      it: 'Preside a cui non dà la pozione',
    },
    summary: {
      en: 'Umbridge wants a truth potion to question Harry. Snape tells her that she has already used all he had.',
      it: 'La Umbridge vuole una pozione della verità per interrogare Harry. Piton le dice che ha già usato tutta quella che aveva.',
    },
  },
  snapeHarryWarns5: {
    character: 'harry-potter',
    type: {
      en: 'Student whose warning he passes on',
      it: 'Studente di cui riferisce l’avviso',
    },
    summary: {
      en: 'Harry tells Snape in hidden words that Sirius is in danger. Snape seems not to understand, and then warns the Order.',
      it: 'Harry dice a Piton con parole nascoste che Sirius è in pericolo. Piton sembra non capire, e poi avverte l’Ordine.',
    },
  },
  snapeSiriusWarned5: {
    character: 'sirius-black',
    type: {
      en: 'Old enemy he checks on',
      it: 'Vecchio nemico di cui si accerta',
    },
    summary: {
      en: 'Snape and Sirius hated each other from their school days. When Harry fears for Sirius, Snape makes sure that he is safe at home.',
      it: 'Piton e Sirius si odiavano dai tempi della scuola. Quando Harry teme per Sirius, Piton si accerta che sia al sicuro in casa.',
    },
  },
  // albus-dumbledore
  dumbledoreHarryHearing5: {
    character: 'harry-potter',
    type: {
      en: 'Student he defends before the court',
      it: 'Studente che difende davanti alla corte',
    },
    summary: {
      en: 'Dumbledore comes to Harry’s hearing and proves that he acted to save his life. Then he leaves without looking at him.',
      it: 'Silente si presenta all’udienza di Harry e dimostra che ha agito per salvarsi la vita. Poi se ne va senza guardarlo.',
    },
  },
  dumbledoreFudgeFear5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who is afraid of him',
      it: 'Ministro che ha paura di lui',
    },
    summary: {
      en: 'Fudge thinks that Dumbledore wants his job. He uses the newspaper to make him look foolish.',
      it: 'Caramell pensa che Silente voglia il suo posto. Si serve del giornale per farlo passare da sciocco.',
    },
  },
  dumbledoreFiggWatch5: {
    character: 'mrs-figg',
    type: {
      en: 'Neighbour who watches for him',
      it: 'Vicina che tiene d’occhio Harry per lui',
    },
    summary: {
      en: 'Dumbledore asks Mrs Figg to keep an eye on Harry. When he needs a witness at the hearing, she comes.',
      it: 'Silente chiede alla signora Figg di tenere d’occhio Harry. Quando all’udienza serve un testimone, lei si presenta.',
    },
  },
  dumbledoreTrelawneyStays5: {
    character: 'sybill-trelawney',
    type: { en: 'Teacher he lets stay', it: 'Insegnante che fa restare' },
    summary: {
      en: 'Umbridge dismisses Trelawney and wants her out of the castle. Dumbledore says that she may go on living there.',
      it: 'La Umbridge licenzia la Cooman e la vuole fuori dal castello. Silente dice che può continuare a viverci.',
    },
  },
  dumbledoreFirenzePost5: {
    character: 'firenze',
    type: {
      en: 'Centaur he makes a teacher',
      it: 'Centauro che nomina insegnante',
    },
    summary: {
      en: 'Dumbledore finds a new Divination teacher before Umbridge can choose one. He gives the post to the centaur Firenze.',
      it: 'Silente trova un nuovo insegnante di Divinazione prima che lo scelga la Umbridge. Dà il posto al centauro Fiorenzo.',
    },
  },
  dumbledoreFudgeEscape5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who tries to arrest him',
      it: 'Ministro che cerca di arrestarlo',
    },
    summary: {
      en: 'Dumbledore says that the secret group was his idea, to protect Harry. Fudge tries to arrest him in his office, and he disappears.',
      it: 'Silente dice che il gruppo segreto era una sua idea, per proteggere Harry. Caramell cerca di arrestarlo nel suo ufficio, e lui scompare.',
    },
  },
  dumbledoreFawkesFlight5: {
    character: 'fawkes',
    type: {
      en: 'Phoenix who helps him to flee',
      it: 'Fenice che lo aiuta a fuggire',
    },
    summary: {
      en: 'The Ministry’s people are in Dumbledore’s office to take him away. He takes hold of Fawkes, and the two vanish in a flash of fire.',
      it: 'Gli uomini del Ministero sono nell’ufficio di Silente per portarlo via. Lui si aggrappa a Fanny, e i due spariscono in una fiammata.',
    },
  },
  dumbledoreVoldemortDuel5: {
    character: 'lord-voldemort',
    type: {
      en: 'Enemy he duels with',
      it: 'Nemico con cui si batte in duello',
    },
    summary: {
      en: 'Voldemort wants to kill Harry at the Ministry. Dumbledore arrives and fights him, until Voldemort flees.',
      it: 'Voldemort vuole uccidere Harry al Ministero. Silente arriva e lo affronta, finché Voldemort fugge.',
    },
  },
  dumbledoreHarryKept5: {
    character: 'harry-potter',
    type: {
      en: 'Student he keeps away from',
      it: 'Studente da cui si tiene lontano',
    },
    summary: {
      en: 'Dumbledore defends Harry at his hearing. For the rest of the year he keeps away from him, and Harry suffers for it.',
      it: 'Silente difende Harry all’udienza. Per il resto dell’anno si tiene lontano da lui, e Harry ne soffre.',
    },
  },
  dumbledoreHarryTruth5: {
    character: 'harry-potter',
    type: {
      en: 'Student he tells the prophecy',
      it: 'Studente a cui rivela la profezia',
    },
    summary: {
      en: 'Dumbledore avoids Harry all year, so that Voldemort will not use the boy against him. After Sirius’s death he tells him everything.',
      it: 'Silente evita Harry per tutto l’anno, perché Voldemort non si serva di lui. Dopo la morte di Sirius gli racconta tutto.',
    },
  },
  dumbledoreTrelawneyProphecy5: {
    character: 'sybill-trelawney',
    type: {
      en: 'Woman whose prophecy he hears',
      it: 'Donna di cui ascolta la profezia',
    },
    summary: {
      en: 'Years ago Dumbledore met Trelawney at the Hog’s Head, to see if she could teach. In a trance she spoke the prophecy about Voldemort.',
      it: 'Anni fa Silente incontrò la Cooman alla Testa di Porco, per decidere se darle il posto. In trance lei pronunciò la profezia su Voldemort.',
    },
  },
  // minerva-mcgonagall
  mcgonagallHarryWarned5: {
    character: 'harry-potter',
    type: { en: 'Student she warns', it: 'Studente che mette in guardia' },
    summary: {
      en: 'Harry shouts at Umbridge in class. McGonagall offers him a biscuit, and warns him to be careful with her.',
      it: 'Harry grida contro la Umbridge in classe. La McGranitt gli offre un biscotto, e lo avverte di stare attento con lei.',
    },
  },
  mcgonagallUmbridgeCold5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector she puts in her place',
      it: 'Ispettrice che mette al suo posto',
    },
    summary: {
      en: 'Umbridge comes to inspect McGonagall’s lesson. McGonagall answers her so coldly that she soon stops interrupting.',
      it: 'La Umbridge viene a ispezionare la lezione della McGranitt. Lei le risponde con tale freddezza che presto la Umbridge smette di interromperla.',
    },
  },
  mcgonagallTrelawneyComfort5: {
    character: 'sybill-trelawney',
    type: { en: 'Colleague she comforts', it: 'Collega che consola' },
    summary: {
      en: 'Umbridge dismisses Trelawney in front of the whole school. McGonagall goes to her and takes her back inside.',
      it: 'La Umbridge licenzia la Cooman davanti a tutta la scuola. La McGranitt le va vicino e la riporta dentro.',
    },
  },
  mcgonagallUmbridgeArgues5: {
    character: 'dolores-umbridge',
    type: { en: 'Woman she stands up to', it: 'Donna a cui tiene testa' },
    summary: {
      en: 'McGonagall tells Umbridge that she does not accept the way she treats the students. The two of them argue openly.',
      it: 'La McGranitt dice alla Umbridge che non accetta il modo in cui tratta gli studenti. Le due litigano apertamente.',
    },
  },
  mcgonagallHagridStunned5: {
    character: 'rubeus-hagrid',
    type: { en: 'Friend she runs to help', it: 'Amico che corre ad aiutare' },
    summary: {
      en: 'Umbridge and some Aurors attack Hagrid at night. McGonagall runs out to stop them, and four spells hit her in the chest.',
      it: 'Di notte la Umbridge e alcuni Auror attaccano Hagrid. La McGranitt corre fuori a fermarli, e quattro incantesimi la colpiscono al petto.',
    },
  },
  mcgonagallHarryAuror5: {
    character: 'harry-potter',
    type: {
      en: 'Student she promises to help',
      it: 'Studente che promette di aiutare',
    },
    summary: {
      en: 'Harry would like to be an Auror, and Umbridge says that he never will. McGonagall swears that she will help him to become one.',
      it: 'Harry vorrebbe diventare Auror, e la Umbridge dice che non succederà mai. La McGranitt giura che lo aiuterà a diventarlo.',
    },
  },
  mcgonagallPeevesStick5: {
    character: 'peeves',
    type: {
      en: 'Poltergeist she lends her stick',
      it: 'Poltergeist a cui presta il bastone',
    },
    summary: {
      en: 'When Umbridge leaves, Peeves chases her out of the castle. McGonagall is sorry that she cannot do it herself: Peeves has her walking stick.',
      it: 'Quando la Umbridge se ne va, Pix la insegue fuori dal castello. Alla McGranitt dispiace non poterlo fare lei: il suo bastone lo ha Pix.',
    },
  },
  // rubeus-hagrid
  hagridMaximeGiants5: {
    character: 'madame-maxime',
    type: { en: 'Headmistress he travels with', it: 'Preside con cui viaggia' },
    summary: {
      en: 'Hagrid and Madame Maxime go to the mountains together, to win over the giants. She saves him when two of them catch him.',
      it: 'Hagrid e Madame Maxime vanno insieme sulle montagne, per convincere i giganti. Lei lo salva quando due di loro lo afferrano.',
    },
  },
  hagridDumbledoreErrand5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who sends him to the giants',
      it: 'Preside che lo manda dai giganti',
    },
    summary: {
      en: 'Dumbledore wants the giants on his side before Voldemort reaches them. He sends Hagrid to talk to them.',
      it: 'Silente vuole i giganti dalla sua parte prima che li raggiunga Voldemort. Manda Hagrid a parlare con loro.',
    },
  },
  hagridGolgomath5: {
    character: 'golgomath',
    type: {
      en: 'Giant who will not listen',
      it: 'Gigante che non vuole ascoltarlo',
    },
    summary: {
      en: 'Golgomath becomes chief of the giants. He prefers Voldemort’s men, and has Hagrid seized.',
      it: 'Golgomath diventa capo dei giganti. Preferisce gli uomini di Voldemort, e fa afferrare Hagrid.',
    },
  },
  hagridUmbridgeMocks5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who wants him out',
      it: 'Ispettrice che vuole cacciarlo',
    },
    summary: {
      en: 'Umbridge comes to Hagrid’s lesson on the Thestrals. She speaks to him as if he could not understand her.',
      it: 'La Umbridge assiste alla lezione di Hagrid sui Thestral. Gli parla come se lui non potesse capirla.',
    },
  },
  hagridGrawpHidden5: {
    character: 'grawp',
    type: {
      en: 'Half-brother he brings back with him',
      it: 'Fratellastro che porta con sé',
    },
    summary: {
      en: 'Hagrid brings his half-brother Grawp back from the mountains. In secret, in the forest, he tries to teach him to speak.',
      it: 'Hagrid porta via dalle montagne il fratellastro Grop. Di nascosto, nella foresta, cerca di insegnargli a parlare.',
    },
  },
  hagridUmbridgeAsks5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Teacher who questions him',
      it: 'Insegnante che lo interroga',
    },
    summary: {
      en: 'Hagrid comes back to Hogwarts after a long absence. Umbridge goes to his hut and wants to know where he has been.',
      it: 'Hagrid torna a Hogwarts dopo una lunga assenza. La Umbridge va nella sua capanna e vuole sapere dove è stato.',
    },
  },
  hagridHarryGrawp5: {
    character: 'harry-potter',
    type: {
      en: 'Friend he asks for a favour',
      it: 'Amico a cui chiede un favore',
    },
    summary: {
      en: 'Hagrid is afraid that Umbridge will send him away. He shows Harry his half-brother, and asks him to look after him.',
      it: 'Hagrid ha paura che la Umbridge lo cacci. Mostra a Harry il fratellastro, e gli chiede di occuparsene.',
    },
  },
  hagridFirenzeSaved5: {
    character: 'firenze',
    type: { en: 'Centaur he rescues', it: 'Centauro che salva' },
    summary: {
      en: 'The centaurs attack Firenze because he has agreed to teach. Hagrid steps in and saves his life.',
      it: 'I centauri attaccano Fiorenzo perché ha accettato di insegnare. Hagrid interviene e gli salva la vita.',
    },
  },
  hagridUmbridgeChased5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress who sends Aurors after him',
      it: 'Preside che gli manda contro gli Auror',
    },
    summary: {
      en: 'Umbridge comes at night with Aurors to drive Hagrid out. Their spells bounce off him, and he escapes.',
      it: 'La Umbridge arriva di notte con gli Auror per cacciare Hagrid. I loro incantesimi gli rimbalzano addosso, e lui fugge.',
    },
  },
  hagridMcgonagallHelps5: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Colleague who is hurt for him',
      it: 'Collega che viene ferita per lui',
    },
    summary: {
      en: 'McGonagall runs to help Hagrid when the Aurors attack him. They stun her, and he is beside himself with anger.',
      it: 'La McGranitt corre ad aiutare Hagrid quando gli Auror lo attaccano. La schiantano, e lui è fuori di sé dalla rabbia.',
    },
  },
  // firenze
  firenzeDumbledorePost5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he agrees to work for',
      it: 'Preside per cui accetta di lavorare',
    },
    summary: {
      en: 'Dumbledore asks Firenze to teach Divination at Hogwarts. Firenze agrees.',
      it: 'Silente chiede a Fiorenzo di insegnare Divinazione a Hogwarts. Fiorenzo accetta.',
    },
  },
  firenzeUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who did not want him',
      it: 'Ispettrice che non lo voleva',
    },
    summary: {
      en: 'Umbridge means to choose the new Divination teacher herself. Dumbledore brings in Firenze, and she is horrified.',
      it: 'La Umbridge vuole scegliere lei il nuovo insegnante di Divinazione. Silente fa entrare Fiorenzo, e lei è inorridita.',
    },
  },
  firenzeParvati5: {
    character: 'parvati-patil',
    type: { en: 'Student who admires him', it: 'Studentessa che lo ammira' },
    summary: {
      en: 'Firenze teaches Parvati’s class in a room that looks like a forest. She finds him very handsome.',
      it: 'Fiorenzo insegna alla classe di Calì in un’aula che sembra una foresta. Lei lo trova molto bello.',
    },
  },
  firenzeHagridRescue5: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who saves his life', it: 'Uomo che gli salva la vita' },
    summary: {
      en: 'The other centaurs attack Firenze when he leaves them to teach. Hagrid stops them before they kill him.',
      it: 'Gli altri centauri attaccano Fiorenzo quando li lascia per insegnare. Hagrid li ferma prima che lo uccidano.',
    },
  },
  // flitwick
  flitwickHarryMice5: {
    character: 'harry-potter',
    type: {
      en: 'Student he rewards in secret',
      it: 'Studente che premia in segreto',
    },
    summary: {
      en: 'Harry tells his story to a magazine, and Umbridge forbids it at school. Flitwick slips him a box of sweets.',
      it: 'Harry racconta la sua storia a una rivista, e la Umbridge la vieta a scuola. Vitious gli allunga di nascosto una scatola di dolci.',
    },
  },
  flitwickUmbridgeMeasure5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Inspector who visits his class',
      it: 'Ispettrice che assiste alla sua lezione',
    },
    summary: {
      en: 'Umbridge inspects the teachers of Hogwarts one by one. Flitwick is among them.',
      it: 'La Umbridge ispeziona uno per uno gli insegnanti di Hogwarts. Tocca anche a Vitious.',
    },
  },
  // filch
  filchHarryOwlery5: {
    character: 'harry-potter',
    type: { en: 'Student he suspects', it: 'Studente di cui sospetta' },
    summary: {
      en: 'Someone tells Filch that Harry is ordering Dungbombs. He runs to the Owlery and wants to see the letter.',
      it: 'Qualcuno dice a Gazza che Harry sta ordinando Caccabombe. Lui corre nella Guferia e vuole vedere la lettera.',
    },
  },
  filchUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he is happy to help',
      it: 'Preside che aiuta volentieri',
    },
    summary: {
      en: 'Umbridge believes in hard punishments, and so does Filch. He works for her gladly when she takes over the school.',
      it: 'La Umbridge crede nelle punizioni severe, e anche Gazza. Lavora volentieri per lei quando prende in mano la scuola.',
    },
  },
  filchFredEscapes5: {
    character: 'fred-weasley',
    type: {
      en: 'Student who gets away from him',
      it: 'Studente che gli sfugge',
    },
    summary: {
      en: 'Umbridge at last gives Filch permission to whip students. Fred and George fly away before he can use it.',
      it: 'La Umbridge dà finalmente a Gazza il permesso di frustare gli studenti. Fred e George volano via prima che possa usarlo.',
    },
  },
  // peeves
  peevesKatieInk5: {
    character: 'katie-bell',
    type: {
      en: 'Student he pours ink on',
      it: 'Studentessa a cui versa addosso l’inchiostro',
    },
    summary: {
      en: 'Peeves throws ink at the students in an empty classroom. He empties a whole bottle over Katie.',
      it: 'Pix tira inchiostro agli studenti in un’aula. Ne rovescia una bottiglia intera addosso a Katie.',
    },
  },
  peevesFredSalute5: {
    character: 'fred-weasley',
    type: { en: 'Student he obeys', it: 'Studente a cui ubbidisce' },
    summary: {
      en: 'Peeves never takes orders from students. When Fred asks him to torment Umbridge, he salutes him and does it.',
      it: 'Pix non prende mai ordini dagli studenti. Quando Fred gli chiede di tormentare la Umbridge, gli fa il saluto e ubbidisce.',
    },
  },
  peevesUmbridgeChase5: {
    character: 'dolores-umbridge',
    type: { en: 'Headmistress he chases away', it: 'Preside che caccia via' },
    summary: {
      en: 'Umbridge tries to leave Hogwarts without being seen. Peeves runs after her, hitting her with a stick and a sock full of chalk.',
      it: 'La Umbridge cerca di lasciare Hogwarts senza farsi vedere. Pix la insegue, colpendola con un bastone e con un calzino pieno di gessetti.',
    },
  },
  peevesMcgonagallStick5: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher whose stick he borrows',
      it: 'Insegnante a cui prende il bastone',
    },
    summary: {
      en: 'Peeves chases Umbridge with McGonagall’s walking stick. She does nothing to stop him.',
      it: 'Pix insegue la Umbridge con il bastone della McGranitt. Lei non fa niente per fermarlo.',
    },
  },
  // dudley-dursley
  dudleyHarrySaved5: {
    character: 'harry-potter',
    type: { en: 'Cousin who saves him', it: 'Cugino che lo salva' },
    summary: {
      en: 'Dudley makes fun of Harry’s nightmares. Then two Dementors attack, and Harry drives them away from him.',
      it: 'Dudley prende in giro gli incubi di Harry. Poi arrivano due Dissennatori, e Harry li allontana da lui.',
    },
  },
  dudleyDementors5: {
    character: 'dementors',
    type: { en: 'Creatures that attack him', it: 'Creature che lo attaccano' },
    summary: {
      en: 'Dudley cannot see the Dementors, but he feels the cold and the fear. Afterwards he can hardly walk.',
      it: 'Dudley non vede i Dissennatori, ma sente il freddo e la paura. Dopo riesce a malapena a camminare.',
    },
  },
  // vernon-dursley
  vernonHarryBlamed5: {
    character: 'harry-potter',
    type: { en: 'Nephew he blames', it: 'Nipote a cui dà la colpa' },
    summary: {
      en: 'Dudley comes home ill after the Dementors attack. Vernon is sure that Harry has done something to him.',
      it: 'Dudley torna a casa malridotto dopo l’attacco dei Dissennatori. Vernon è sicuro che Harry gli abbia fatto qualcosa.',
    },
  },
  vernonDudleyIll5: {
    character: 'dudley-dursley',
    type: { en: 'Son he is worried about', it: 'Figlio per cui è preoccupato' },
    summary: {
      en: 'Dudley can hardly stand, and Vernon does not understand why. He shouts at Harry for an answer.',
      it: 'Dudley si regge in piedi a fatica, e Vernon non capisce perché. Urla a Harry di spiegarglielo.',
    },
  },
  vernonPetuniaStops5: {
    character: 'petunia-dursley',
    type: {
      en: 'Wife who makes him change his mind',
      it: 'Moglie che gli fa cambiare idea',
    },
    summary: {
      en: 'Vernon wants to throw Harry out. A letter that shouts arrives for Petunia, and she says that the boy has to stay.',
      it: 'Vernon vuole cacciare Harry di casa. Arriva una Strillettera per Petunia, e lei dice che il ragazzo deve restare.',
    },
  },
  vernonMoodyWarns5: {
    character: 'alastor-moody',
    type: { en: 'Wizard who threatens him', it: 'Mago che lo minaccia' },
    summary: {
      en: 'Moody and his friends wait for Vernon at King’s Cross. They tell him to treat Harry well, or they will come to see him.',
      it: 'Moody e i suoi amici aspettano Vernon a King’s Cross. Gli dicono di trattare bene Harry, o verranno a trovarlo.',
    },
  },
  vernonArthurWarns5: {
    character: 'arthur-weasley',
    type: {
      en: 'Another wizard who warns him',
      it: 'Un altro mago che lo avverte',
    },
    summary: {
      en: 'Arthur and Molly are at King’s Cross too, with Moody, Lupin and Tonks. They do not like the way Vernon treats Harry, and tell him so.',
      it: 'Anche Arthur e Molly sono a King’s Cross, con Moody, Lupin e Tonks. Non gli piace come Vernon tratta Harry, e glielo dicono.',
    },
  },
  // petunia-dursley
  petuniaDudleyIll5: {
    character: 'dudley-dursley',
    type: {
      en: 'Son who comes home ill',
      it: 'Figlio che torna a casa malato',
    },
    summary: {
      en: 'Dudley comes home pale and shaking after the Dementors attack. Petunia is terrified for him.',
      it: 'Dudley torna a casa pallido e tremante dopo l’attacco dei Dissennatori. Petunia è terrorizzata per lui.',
    },
  },
  petuniaDementorsKnows5: {
    character: 'dementors',
    type: {
      en: 'Creatures she has heard of',
      it: 'Creature di cui ha sentito parlare',
    },
    summary: {
      en: 'Harry speaks of Dementors, and Petunia says that they guard the wizards’ prison. Nobody thought that she knew.',
      it: 'Harry parla dei Dissennatori, e Petunia dice che sorvegliano la prigione dei maghi. Nessuno pensava che lo sapesse.',
    },
  },
  petuniaHarryStays5: {
    character: 'harry-potter',
    type: {
      en: 'Nephew she keeps in the house',
      it: 'Nipote che tiene in casa',
    },
    summary: {
      en: 'Vernon wants to throw Harry out. Petunia receives a letter that shouts, and insists that he must stay.',
      it: 'Vernon vuole cacciare Harry. Petunia riceve una Strillettera, e insiste che deve restare.',
    },
  },
  petuniaDumbledoreLetter5: {
    character: 'albus-dumbledore',
    type: {
      en: 'Wizard who reminds her of a promise',
      it: 'Mago che le ricorda una promessa',
    },
    summary: {
      en: 'Dumbledore left Harry with Petunia, and explained why in a letter. When Vernon wants to throw the boy out, he reminds her of it.',
      it: 'Silente lasciò Harry a Petunia, e le spiegò il motivo in una lettera. Quando Vernon vuole cacciare il ragazzo, lui gliela ricorda.',
    },
  },
  petuniaHarryShelter5: {
    character: 'harry-potter',
    type: {
      en: 'Nephew who is safe with her',
      it: 'Nipote che da lei è al sicuro',
    },
    summary: {
      en: 'Harry’s mother died to save him, and Petunia is her sister. While he can call her house home, Voldemort cannot touch him there.',
      it: 'La madre di Harry morì per salvarlo, e Petunia è sua sorella. Finché quella è casa sua, lì Voldemort non può toccarlo.',
    },
  },
  // draco-malfoy
  dracoPansyPrefect5: {
    character: 'pansy-parkinson',
    type: { en: 'Prefect with him', it: 'Prefetta insieme a lui' },
    summary: {
      en: 'Draco and Pansy are the new prefects of Slytherin. They use it to bully the younger students.',
      it: 'Draco e Pansy sono i nuovi prefetti di Serpeverde. Ne approfittano per fare i prepotenti con i più piccoli.',
    },
  },
  dracoRonSong5: {
    character: 'ron-weasley',
    type: { en: 'Keeper he makes fun of', it: 'Portiere che prende in giro' },
    summary: {
      en: 'Ron is nervous at his first match. Draco and his friends have made up a song about how badly he plays, and the Slytherins sing it from the stands.',
      it: 'Alla sua prima partita Ron è nervoso. Draco e i suoi amici hanno inventato una canzone su quanto è scarso, e i Serpeverde la cantano dagli spalti.',
    },
  },
  dracoHarryFight5: {
    character: 'harry-potter',
    type: { en: 'Rival who hits him', it: 'Rivale che lo picchia' },
    summary: {
      en: 'Gryffindor wins, and Draco insults Harry’s mother and the Weasleys. Harry and George hit him with their fists.',
      it: 'Grifondoro vince, e Draco insulta la madre di Harry e i Weasley. Harry e George lo prendono a pugni.',
    },
  },
  dracoUmbridgeServes5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he agrees to help',
      it: 'Preside al cui servizio si mette',
    },
    summary: {
      en: 'When Umbridge is in charge, she picks students to help her keep order. Draco is one of them, and enjoys his new power.',
      it: 'Quando comanda la Umbridge, sceglie degli studenti che la aiutino a tenere l’ordine. Draco è uno di loro, e si gode il nuovo potere.',
    },
  },
  dracoHarryCaught5: {
    character: 'harry-potter',
    type: { en: 'Rival he helps to catch', it: 'Rivale che aiuta a catturare' },
    summary: {
      en: 'Harry leads a secret group, and breaks into Umbridge’s office. Both times Draco is among those who help her to catch him.',
      it: 'Harry guida un gruppo segreto, e si introduce nell’ufficio della Umbridge. Tutte e due le volte Draco è tra quelli che la aiutano a prenderlo.',
    },
  },
  dracoLuciusCaught5: {
    character: 'lucius-malfoy',
    type: { en: 'Father who is caught', it: 'Padre che viene catturato' },
    summary: {
      en: 'Lucius leads the Death Eaters at the Ministry against Harry. They fail, and he is caught.',
      it: 'Lucius guida i Mangiamorte al Ministero contro Harry. Falliscono, e lui viene catturato.',
    },
  },
  dracoHarryRevenge5: {
    character: 'harry-potter',
    type: {
      en: 'Rival he wants revenge on',
      it: 'Rivale di cui vuole vendicarsi',
    },
    summary: {
      en: 'Lucius is in prison, and Draco blames Harry. He attacks him on the train with Crabbe and Goyle, but Harry’s friends stop them with their spells.',
      it: 'Lucius è in prigione, e Draco dà la colpa a Harry. Lo attacca sul treno con Tiger e Goyle, ma gli amici di Harry li fermano con gli incantesimi.',
    },
  },
  // crabbe
  crabbeHarryBludger5: {
    character: 'harry-potter',
    type: {
      en: 'Seeker he hits after the whistle',
      it: 'Cercatore che colpisce a partita finita',
    },
    summary: {
      en: 'Crabbe is a new Beater for Slytherin. Harry has already caught the Snitch when Crabbe sends a Bludger into his back.',
      it: 'Tiger è un nuovo Battitore di Serpeverde. Harry ha già preso il Boccino quando Tiger gli scaglia un Bolide nella schiena.',
    },
  },
  crabbeUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he agrees to help',
      it: 'Preside al cui servizio si mette',
    },
    summary: {
      en: 'When Umbridge is in charge, Crabbe is one of the students who help her to keep order, together with Draco and Goyle.',
      it: 'Quando comanda la Umbridge, Tiger è uno degli studenti che la aiutano a tenere l’ordine, insieme a Draco e Goyle.',
    },
  },
  crabbeNevilleGrip5: {
    character: 'neville-longbottom',
    type: { en: 'Boy he nearly chokes', it: 'Ragazzo che quasi soffoca' },
    summary: {
      en: 'Umbridge’s helpers catch Harry’s friends. Crabbe holds Neville so tightly by the neck that he can hardly breathe.',
      it: 'Gli aiutanti della Umbridge catturano gli amici di Harry. Tiger stringe Neville al collo così forte che lui respira a fatica.',
    },
  },
  crabbeFatherCaught5: {
    character: 'mr-crabbe',
    type: { en: 'Father who is arrested', it: 'Padre che viene arrestato' },
    summary: {
      en: 'Crabbe’s father is one of the Death Eaters caught at the Ministry of Magic.',
      it: 'Il padre di Tiger è uno dei Mangiamorte catturati al Ministero della Magia.',
    },
  },
  crabbeHarryAmbush5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he attacks on the train',
      it: 'Ragazzo che attacca sul treno',
    },
    summary: {
      en: 'Crabbe wants revenge for his father. He attacks Harry with Draco and Goyle, and Harry’s friends turn the three of them into something like slugs.',
      it: 'Tiger vuole vendicare il padre. Attacca Harry con Draco e Goyle, e gli amici di Harry riducono i tre a una specie di lumaconi.',
    },
  },
  // goyle
  goyleUmbridge5: {
    character: 'dolores-umbridge',
    type: {
      en: 'Headmistress he agrees to help',
      it: 'Preside al cui servizio si mette',
    },
    summary: {
      en: 'When Umbridge is in charge, she chooses students to watch the others for her. Goyle is one of them, like Draco and Crabbe.',
      it: 'Quando comanda la Umbridge, sceglie degli studenti che sorveglino gli altri per lei. Goyle è uno di loro, come Draco e Tiger.',
    },
  },
  goyleHarryAmbush5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he attacks on the train',
      it: 'Ragazzo che attacca sul treno',
    },
    summary: {
      en: 'Draco wants revenge on Harry, and Goyle and Crabbe go with him. Harry’s friends see them, and cover them with spells.',
      it: 'Draco vuole vendicarsi di Harry, e Goyle e Tiger vanno con lui. Gli amici di Harry li vedono, e li riempiono di incantesimi.',
    },
  },
  // lord-voldemort
  voldemortBellatrixFree5: {
    character: 'mrs-lestrange',
    type: {
      en: 'Follower who comes back to him',
      it: 'Seguace che torna da lui',
    },
    summary: {
      en: 'Bellatrix stayed faithful to Voldemort in Azkaban. She escapes with nine others, and joins him again.',
      it: 'Ad Azkaban Bellatrix è rimasta fedele a Voldemort. Evade con altri nove, e si unisce di nuovo a lui.',
    },
  },
  voldemortRookwoodTells5: {
    character: 'augustus-rookwood',
    type: {
      en: 'Former spy who tells him the truth',
      it: 'Ex spia che gli dice la verità',
    },
    summary: {
      en: 'Voldemort does not know why his plan at the Ministry failed. Rookwood, who worked there, explains it to him.',
      it: 'Voldemort non sa perché il suo piano al Ministero è fallito. Glielo spiega Rookwood, che lavorava lì.',
    },
  },
  voldemortAveryPunished5: {
    character: 'avery',
    type: { en: 'Servant he punishes', it: 'Servo che punisce' },
    summary: {
      en: 'Avery has given Voldemort wrong advice, and months have been lost. Voldemort tortures him.',
      it: 'Avery ha dato a Voldemort un consiglio sbagliato, e si sono persi dei mesi. Voldemort lo tortura.',
    },
  },
  voldemortHarryLured5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he lures into a trap',
      it: 'Ragazzo che attira in una trappola',
    },
    summary: {
      en: 'Voldemort makes Harry see Sirius in danger, and Harry comes to the Ministry. He enters the boy’s mind, but cannot bear what he finds there.',
      it: 'Voldemort fa vedere a Harry Sirius in pericolo, e Harry va al Ministero. Entra nella mente del ragazzo, ma non sopporta quello che ci trova.',
    },
  },
  voldemortDumbledoreDuel5: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard he cannot beat', it: 'Mago che non riesce a battere' },
    summary: {
      en: 'Voldemort and Dumbledore fight a duel at the Ministry. Voldemort cannot defeat him, and disappears.',
      it: 'Voldemort e Silente si battono in duello al Ministero. Voldemort non riesce a sconfiggerlo, e scompare.',
    },
  },
  voldemortLuciusFails5: {
    character: 'lucius-malfoy',
    type: { en: 'Servant who fails him', it: 'Servo che lo delude' },
    summary: {
      en: 'Voldemort sends Lucius to get the prophecy. It is broken in the fight, and Lucius is arrested.',
      it: 'Voldemort manda Lucius a prendere la profezia. Nella battaglia la profezia si rompe, e Lucius viene arrestato.',
    },
  },
  voldemortFudgeSees5: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who sees him at last',
      it: 'Ministro che alla fine lo vede',
    },
    summary: {
      en: 'Fudge will not admit that Voldemort is back. One night he sees him at the Ministry with his own eyes.',
      it: 'Caramell non vuole ammettere che Voldemort è tornato. Una notte lo vede al Ministero con i suoi occhi.',
    },
  },
  voldemortHarryProphecy5: {
    character: 'harry-potter',
    type: {
      en: 'Boy he chose as his enemy',
      it: 'Ragazzo che scelse come nemico',
    },
    summary: {
      en: 'A prophecy spoke of a child who could defeat Voldemort. He heard only half of it, and attacked Harry.',
      it: 'Una profezia parlava di un bambino che avrebbe potuto sconfiggere Voldemort. Lui ne sentì solo metà, e attaccò Harry.',
    },
  },
  voldemortNevilleOther5: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy he could have chosen',
      it: 'Ragazzo che avrebbe potuto scegliere',
    },
    summary: {
      en: 'The prophecy fitted two boys born at the end of July. Voldemort chose Harry, and not Neville.',
      it: 'La profezia poteva riguardare due bambini nati alla fine di luglio. Voldemort scelse Harry, e non Neville.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixReturningLinks

export const phoenixReturningRelationships = {
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      value: [
        links.harryDudleySaved5,
        links.harryFiggGuard5,
        gobletReturning.harryVoldemortBlood4,
        gobletReturning.harryCedricCup4,
        gobletReturning.harrySiriusCave4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [
        links.harrySiriusHouse5,
        links.harryRonSilence5,
        links.harryDudleySaved5,
        links.harryFiggGuard5,
        gobletReturning.harryVoldemortBlood4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.harryUmbridgeQuill5,
        links.harrySiriusHouse5,
        links.harrySeamusLiar5,
        links.harryRonSilence5,
        links.harryDudleySaved5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: [
        links.harryHermioneTeach5,
        links.harryUmbridgeQuill5,
        links.harrySiriusHouse5,
        links.harrySeamusLiar5,
        links.harryRonSilence5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 116,
      value: [
        links.harryArthurSnake5,
        links.harryChoKiss5,
        links.harryHermioneTeach5,
        links.harryUmbridgeQuill5,
        links.harrySiriusHouse5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.harrySnapeMemory5,
        links.harryJamesDoubt5,
        links.harryChoBreak5,
        links.harryUmbridgeQuill5,
        links.harryHermioneTeach5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.harrySiriusLoss5,
        links.harryVoldemortMinistry5,
        links.harryDumbledoreAvoids5,
        links.harryUmbridgeQuill5,
        links.harryBellatrixChase5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.harrySiriusLoss5,
        links.harryVoldemortProphecy5,
        links.harryDumbledoreTruth5,
        links.harryUmbridgeQuill5,
        links.harryNevilleMinistry5,
      ],
    },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.ronMollyPrefect5,
        links.ronHermionePrefect5,
        gobletReturning.ronHarryLake4,
        gobletReturning.ronPig4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.ronPercyLetter5,
        links.ronHarryStand5,
        links.ronAngelinaKeeper5,
        links.ronHermionePrefect5,
        links.ronMollyPrefect5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.ronDracoSong5,
        links.ronHarryStand5,
        links.ronHermionePrefect5,
        links.ronPercyLetter5,
        links.ronAngelinaKeeper5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.ronDracoSongEnd5,
        links.ronHarryStand5,
        links.ronHermionePrefect5,
        links.ronArthurSnake5,
        links.ronPercyLetter5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.ronHarryMinistry5,
        links.ronHermioneLessons5,
        links.ronArthurSnake5,
        links.ronSeamusStand5,
        links.ronDracoSquad5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.ronHarryMinistry5,
        links.ronHermionePrefect5,
        links.ronArthurSnake5,
        links.ronDracoSongEnd5,
        links.ronPercyLetter5,
      ],
    },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 103,
      value: [
        links.hermioneRonPrefect5,
        links.hermioneKreacher5,
        gobletReturning.hermioneHarryGoblet4,
        gobletReturning.hermioneRita4,
        gobletReturning.hermioneKrum4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.hermioneHarryTeach5,
        links.hermioneRonPrefect5,
        links.hermioneDobbyHats5,
        links.hermioneKreacher5,
        gobletReturning.hermioneRita4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.hermioneHarryTeach5,
        links.hermioneMariettaJinx5,
        links.hermioneRitaForced5,
        links.hermioneRonPrefect5,
        links.hermioneDobbyHats5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: [
        links.hermioneHarryTeach5,
        links.hermioneUmbridgeForest5,
        links.hermioneRonLessons5,
        links.hermioneGrawp5,
        gobletReturning.hermioneKrum4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.hermioneHarryTeach5,
        links.hermioneUmbridgeForest5,
        links.hermioneDolohov5,
        links.hermioneMariettaJinx5,
        links.hermioneRitaForced5,
      ],
    },
  ],
  'neville-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.nevilleHarryBelieves5,
        gobletReturning.nevilleFather4,
        azkabanReturning.nevilleSnape,
        gobletReturning.nevilleGinny4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.nevilleHarryLessons5,
        links.nevilleDracoJoke5,
        gobletReturning.nevilleFather4,
        azkabanReturning.nevilleSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.nevilleAlice5,
        gobletReturning.nevilleFather4,
        links.nevilleHarryLessons5,
        links.nevilleDracoJoke5,
        azkabanReturning.nevilleSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.nevilleBellatrixFree5,
        links.nevilleAlice5,
        gobletReturning.nevilleFather4,
        links.nevilleHarryLessons5,
        links.nevilleDracoJoke5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.nevilleBellatrixMeets5,
        links.nevilleHarryLessons5,
        links.nevilleFrankOrder5,
        links.nevilleGinnyMinistry5,
        azkabanReturning.nevilleSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.nevilleHarryEnd5,
        links.nevilleBellatrixCurse5,
        links.nevilleVoldemortChoice5,
        links.nevilleAlice5,
        links.nevilleDolohov5,
      ],
    },
  ],
  'ginny-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 110,
      value: [
        links.ginnyMichael5,
        second.ginnyHarrySaved,
        second.ginnyRiddle,
        gobletReturning.ginnyNeville4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.ginnyHarrySeeker5,
        links.ginnyMichael5,
        second.ginnyRiddle,
        gobletReturning.ginnyNeville4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.ginnyHarryPossessed5,
        links.ginnyArthurSnake5,
        links.ginnyMichael5,
        second.ginnyRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.ginnyHarryPossessed5,
        links.ginnyChoSnitch5,
        links.ginnyArthurSnake5,
        second.ginnyRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.ginnyHarryArmy5,
        links.ginnyArthurSnake5,
        second.ginnyRiddle,
        second.ginnyMolly,
        second.ginnyLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.ginnyHarryArmy5,
        links.ginnyDean5,
        links.ginnyMichaelEnd5,
        links.ginnyChoSnitch5,
        links.ginnyArthurSnake5,
      ],
    },
  ],
  'fred-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.fredMundungus5,
        gobletReturning.fredHarryPrize4,
        gobletReturning.fredGeorgeBeard4,
        gobletReturning.fredMollySweets4,
        gobletReturning.fredLudoGold4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.fredUmbridgeBan5,
        gobletReturning.fredHarryPrize4,
        links.fredMundungus5,
        gobletReturning.fredGeorgeBeard4,
        gobletReturning.fredMollySweets4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      film: 5,
      value: [
        links.fredUmbridgeLeaves5,
        links.fredGeorgeLeaves5,
        links.fredHarryArmy5,
        links.fredArthurSnake5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.fredUmbridgeLeaves5,
        links.fredGeorgeLeaves5,
        links.fredHarryShop5,
        links.fredPeeves5,
        links.fredMontague5,
      ],
    },
  ],
  'george-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.georgeMundungus5,
        gobletReturning.georgeHarryPrize4,
        gobletReturning.georgeFredBeard4,
        gobletReturning.georgeMollySweets4,
        gobletReturning.georgeLudoGold4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.georgeDracoFight5,
        links.georgeUmbridgeBan5,
        gobletReturning.georgeHarryPrize4,
        links.georgeMundungus5,
        gobletReturning.georgeFredBeard4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      film: 5,
      value: [
        links.georgeUmbridgeLeaves5,
        links.georgeFredLeaves5,
        links.georgeHarryArmy5,
        links.georgeArthurSnake5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.georgeUmbridgeLeaves5,
        links.georgeFredLeaves5,
        links.georgeHarryShop5,
        links.georgeDracoFight5,
        links.georgeFilchWhip5,
      ],
    },
  ],
  'percy-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [
        links.percyArthurQuarrel5,
        links.percyFudgeAssistant5,
        links.percyMollyDoor5,
        gobletReturning.percyCrouchPlace4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 102,
      value: [
        links.percyArthurQuarrel5,
        links.percyFudgeAssistant5,
        links.percyMollyDoor5,
        links.percyHarryHearing5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.percyArthurQuarrel5,
        links.percyRonLetter5,
        links.percyFudgeAssistant5,
        links.percyMollyDoor5,
        links.percyHarryHearing5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      film: 5,
      value: [
        links.percyFudgeSide5,
        links.percyHarryTrial5,
        links.percyDumbledoreArrest5,
        second.percyMolly,
        first.percyRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.percyArthurQuarrel5,
        links.percyMollyJumper5,
        links.percyFudgeAssistant5,
        links.percyRonLetter5,
        links.percyHarryHearing5,
      ],
    },
  ],
  'severus-snape': [
    {
      ...NOT_SHOWN,
      chapter: 111,
      value: [
        links.snapeUmbridgeInspects5,
        gobletReturning.snapeDumbledoreSpy4,
        gobletReturning.snapeSiriusHands4,
        gobletReturning.snapeHarryPotion4,
        gobletReturning.snapeKarkaroff4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 118,
      value: [
        links.snapeHarryLessons5,
        links.snapeSiriusQuarrel5,
        gobletReturning.snapeDumbledoreSpy4,
        links.snapeUmbridgeInspects5,
        gobletReturning.snapeKarkaroff4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.snapeHarryMemory5,
        links.snapeJamesBully5,
        links.snapeLilyDefends5,
        gobletReturning.snapeDumbledoreSpy4,
        links.snapeSiriusQuarrel5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      film: 5,
      value: [
        links.snapeHarryWarns5,
        links.snapeJamesBully5,
        links.snapeUmbridgePotion5,
        gobletReturning.snapeDumbledoreSpy4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.snapeHarryMemory5,
        links.snapeJamesBully5,
        links.snapeLilyDefends5,
        gobletReturning.snapeDumbledoreSpy4,
        links.snapeSiriusWarned5,
      ],
    },
  ],
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 102,
      value: [
        links.dumbledoreHarryHearing5,
        links.dumbledoreFudgeFear5,
        links.dumbledoreFiggWatch5,
        gobletReturning.dumbledoreSnapeSpy4,
        first.dumbledoreMcgonagallDeputy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.dumbledoreHarryHearing5,
        links.dumbledoreFudgeFear5,
        links.dumbledoreTrelawneyStays5,
        links.dumbledoreFirenzePost5,
        gobletReturning.dumbledoreSnapeSpy4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.dumbledoreFudgeEscape5,
        links.dumbledoreFawkesFlight5,
        links.dumbledoreHarryHearing5,
        links.dumbledoreTrelawneyStays5,
        links.dumbledoreFirenzePost5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.dumbledoreVoldemortDuel5,
        links.dumbledoreHarryKept5,
        links.dumbledoreFudgeEscape5,
        links.dumbledoreFawkesFlight5,
        links.dumbledoreTrelawneyStays5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.dumbledoreHarryTruth5,
        links.dumbledoreVoldemortDuel5,
        links.dumbledoreTrelawneyProphecy5,
        links.dumbledoreFudgeEscape5,
        links.dumbledoreFirenzePost5,
      ],
    },
  ],
  'minerva-mcgonagall': [
    {
      ...NOT_SHOWN,
      chapter: 106,
      value: [
        links.mcgonagallHarryWarned5,
        first.mcgonagallDumbledoreHead,
        gobletReturning.mcgonagallFudge4,
        gobletReturning.mcgonagallImpostor4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.mcgonagallUmbridgeCold5,
        links.mcgonagallHarryWarned5,
        first.mcgonagallDumbledoreHead,
        gobletReturning.mcgonagallFudge4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.mcgonagallUmbridgeCold5,
        links.mcgonagallTrelawneyComfort5,
        links.mcgonagallHarryWarned5,
        first.mcgonagallDumbledoreHead,
        gobletReturning.mcgonagallFudge4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.mcgonagallUmbridgeCold5,
        links.mcgonagallTrelawneyComfort5,
        links.mcgonagallHarryWarned5,
        links.mcgonagallDumbledoreFlees5,
        gobletReturning.mcgonagallFudge4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      film: 5,
      value: [
        links.mcgonagallUmbridgeArgues5,
        links.mcgonagallTrelawneyComfort5,
        gobletReturning.mcgonagallImpostor4,
        gobletReturning.mcgonagallHarryTask4,
        azkabanReturning.mcgonagallHermioneTurner,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.mcgonagallHagridStunned5,
        links.mcgonagallUmbridgeArgues5,
        links.mcgonagallHarryAuror5,
        links.mcgonagallTrelawneyComfort5,
        gobletReturning.mcgonagallFudge4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.mcgonagallUmbridgeArgues5,
        links.mcgonagallHagridStunned5,
        links.mcgonagallHarryAuror5,
        links.mcgonagallTrelawneyComfort5,
        links.mcgonagallPeevesStick5,
      ],
    },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 114,
      value: [
        links.hagridMaximeGiants5,
        links.hagridDumbledoreErrand5,
        links.hagridGolgomath5,
        links.hagridMotherDead5,
        gobletReturning.hagridHarryDragons4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.hagridMaximeGiants5,
        links.hagridUmbridgeMocks5,
        links.hagridDumbledoreErrand5,
        links.hagridGolgomath5,
        links.hagridMotherDead5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      film: 5,
      value: [
        links.hagridGrawpHidden5,
        links.hagridHarryGrawp5,
        links.hagridDumbledoreErrand5,
        links.hagridUmbridgeAsks5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 125,
      value: [
        links.hagridGrawpHidden5,
        links.hagridUmbridgeChased5,
        links.hagridMcgonagallHelps5,
        links.hagridMaximeGiants5,
        links.hagridFirenzeSaved5,
      ],
    },
  ],
  'firenze': [
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.firenzeDumbledorePost5,
        links.firenzeUmbridge5,
        first.firenzeHarry,
        first.firenzeVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.firenzeDumbledorePost5,
        links.firenzeUmbridge5,
        links.firenzeParvati5,
        first.firenzeHarry,
        first.firenzeVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 124,
      value: [
        links.firenzeDumbledorePost5,
        links.firenzeHagridRescue5,
        links.firenzeUmbridge5,
        links.firenzeParvati5,
        first.firenzeHarry,
      ],
    },
  ],
  'flitwick': [
    {
      ...NOT_SHOWN,
      chapter: 109,
      film: 5,
      value: [
        links.flitwickUmbridgeMeasure5,
        first.flitwickHermione,
        first.flitwickRon,
        first.flitwickHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.flitwickHarryMice5,
        links.flitwickUmbridgeMeasure5,
        azkabanReturning.flitwickSirius,
        first.flitwickHermione,
        first.flitwickRon,
      ],
    },
  ],
  'filch': [
    {
      ...NOT_SHOWN,
      chapter: 108,
      value: [
        links.filchHarryOwlery5,
        gobletReturning.filchPeevesEgg4,
        azkabanReturning.filchFred,
        second.filchNorrisPetrified,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      film: 5,
      value: [
        links.filchUmbridge5,
        azkabanReturning.filchSirius,
        second.filchNorrisPetrified,
        second.filchHarryBlame,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.filchUmbridge5,
        links.filchFredEscapes5,
        links.filchHarryOwlery5,
        gobletReturning.filchPeevesEgg4,
        second.filchNorrisPetrified,
      ],
    },
  ],
  'peeves': [
    {
      ...NOT_SHOWN,
      chapter: 112,
      value: [
        links.peevesKatieInk5,
        first.peevesFilch,
        azkabanReturning.peevesLupin,
        second.peevesMyrtle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 123,
      value: [
        links.peevesFredSalute5,
        links.peevesKatieInk5,
        first.peevesFilch,
        azkabanReturning.peevesLupin,
        second.peevesMyrtle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.peevesUmbridgeChase5,
        links.peevesFredSalute5,
        links.peevesMcgonagallStick5,
        links.peevesKatieInk5,
        first.peevesFilch,
      ],
    },
  ],
  'dudley-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: [
        links.dudleyHarrySaved5,
        links.dudleyDementors5,
        first.dudleyPetunia,
        first.dudleyVernon,
      ],
    },
  ],
  'vernon-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: [
        links.vernonHarryBlamed5,
        links.vernonDudleyIll5,
        first.vernonPetunia,
        azkabanReturning.vernonMarge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.vernonHarryBlamed5,
        links.vernonPetuniaStops5,
        links.vernonDudleyIll5,
        gobletReturning.vernonArthur4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.vernonHarryBlamed5,
        links.vernonPetuniaStops5,
        links.vernonMoodyWarns5,
        links.vernonDudleyIll5,
        links.vernonArthurWarns5,
      ],
    },
  ],
  'petunia-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 96,
      film: 5,
      value: [
        links.petuniaDudleyIll5,
        first.petuniaHarryKnew,
        first.petuniaVernon,
        azkabanReturning.petuniaMarge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.petuniaHarryStays5,
        links.petuniaDementorsKnows5,
        links.petuniaDudleyIll5,
        first.petuniaVernon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.petuniaHarryShelter5,
        links.petuniaDumbledoreLetter5,
        links.petuniaDementorsKnows5,
        links.petuniaDudleyIll5,
        first.petuniaVernon,
      ],
    },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.dracoPansyPrefect5,
        gobletReturning.dracoHarryTrain4,
        gobletReturning.dracoHagridRita4,
        gobletReturning.dracoHermioneTeeth4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.dracoRonSong5,
        links.dracoHarryFight5,
        links.dracoPansyPrefect5,
        gobletReturning.dracoHagridRita4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.dracoUmbridgeServes5,
        links.dracoRonSong5,
        links.dracoHarryFight5,
        links.dracoPansyPrefect5,
        gobletReturning.dracoHagridRita4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.dracoHarryCaught5,
        links.dracoUmbridgeServes5,
        links.dracoLuciusCaught5,
        azkabanReturning.dracoHermioneHit,
        azkabanReturning.dracoHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.dracoHarryRevenge5,
        links.dracoUmbridgeServes5,
        links.dracoLuciusCaught5,
        links.dracoRonSong5,
        links.dracoPansyPrefect5,
      ],
    },
  ],
  'crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.crabbeHarryBludger5,
        first.crabbeDraco,
        first.crabbeGoyle,
        gobletReturning.crabbeFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: [
        links.crabbeUmbridge5,
        first.crabbeDraco,
        first.crabbeGoyle,
        gobletReturning.crabbeFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.crabbeHarryAmbush5,
        links.crabbeFatherCaught5,
        first.crabbeDraco,
        links.crabbeUmbridge5,
        links.crabbeNevilleGrip5,
      ],
    },
  ],
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 126,
      film: 5,
      value: [
        links.goyleUmbridge5,
        first.goyleDraco,
        first.goyleCrabbe,
        gobletReturning.goyleFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.goyleHarryAmbush5,
        first.goyleDraco,
        first.goyleCrabbe,
        links.goyleUmbridge5,
        gobletReturning.goyleFather4,
      ],
    },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.voldemortBellatrixFree5,
        links.voldemortRookwoodTells5,
        links.voldemortAveryPunished5,
        gobletReturning.voldemortHarryDuel4,
        gobletReturning.voldemortPettigrewHand4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      film: 5,
      value: [
        links.voldemortHarryLured5,
        links.voldemortDumbledoreDuel5,
        links.voldemortBellatrixFree5,
        links.voldemortLuciusFails5,
        links.voldemortFudgeSees5,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.voldemortHarryProphecy5,
        links.voldemortDumbledoreDuel5,
        links.voldemortNevilleOther5,
        links.voldemortBellatrixFree5,
        links.voldemortLuciusFails5,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
