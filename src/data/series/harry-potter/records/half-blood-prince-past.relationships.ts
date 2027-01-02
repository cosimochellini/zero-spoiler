import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the names from the past.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // bob-ogden
  bobOgdenMarvolo: {
    character: 'marvolo',
    type: {
      en: 'Man who refuses to obey him',
      it: 'Uomo che rifiuta di obbedirgli',
    },
    summary: {
      en: 'Ogden stays polite while Marvolo insults him. In the end he comes back with more wizards and has him arrested.',
      it: 'Ogden resta gentile mentre Orvoloson lo insulta. Alla fine torna con altri maghi e lo fa arrestare.',
    },
  },
  bobOgdenMorfin: {
    character: 'morfin-gaunt',
    type: { en: 'Man he comes to summon', it: 'Uomo che viene a convocare' },
    summary: {
      en: 'Morfin has used magic on a Muggle, so Ogden calls him to a hearing. Morfin attacks him.',
      it: 'Orfin ha usato la magia contro un Babbano, e Ogden lo convoca a un’udienza. Orfin lo aggredisce.',
    },
  },
  bobOgdenMerope: {
    character: 'merope-gaunt',
    type: { en: 'Young woman he protects', it: 'Giovane donna che protegge' },
    summary: {
      en: 'Ogden is the only one who greets Merope kindly. When her father attacks her, he stops him with a spell.',
      it: 'Ogden è l’unico che saluta Merope con gentilezza. Quando il padre la aggredisce, lui lo ferma con un incantesimo.',
    },
  },
  bobOgdenDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man he gives his memory to',
      it: 'Uomo a cui affida il suo ricordo',
    },
    summary: {
      en: 'Dumbledore tracked Ogden down before he died. He persuaded him to hand over the memory of his visit to the Gaunts.',
      it: 'Silente ha rintracciato Ogden prima della sua morte. Lo ha convinto a dargli il ricordo della sua visita ai Gaunt.',
    },
  },
  bobOgdenHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who enters his memory',
      it: 'Ragazzo che entra nel suo ricordo',
    },
    summary: {
      en: 'Harry follows Ogden through the memory. He likes him more when Ogden does not care who has pure blood.',
      it: 'Harry segue Ogden nel ricordo. Lo apprezza di più quando vede che a Ogden non importa chi è Purosangue.',
    },
  },
  // morfin-gaunt
  morfinGauntMarvolo: {
    character: 'marvolo',
    type: { en: 'Father he takes after', it: 'Padre a cui somiglia' },
    summary: {
      en: 'Morfin and Marvolo both despise Muggles. They fight the Ministry’s wizards together and are sent to Azkaban.',
      it: 'Orfin e Orvoloson disprezzano entrambi i Babbani. Lottano insieme contro i maghi del Ministero e finiscono ad Azkaban.',
    },
  },
  morfinGauntMerope: {
    character: 'merope-gaunt',
    type: { en: 'Sister he torments', it: 'Sorella che tormenta' },
    summary: {
      en: 'Morfin finds out that Merope is in love with a Muggle. He tells their father, who attacks her.',
      it: 'Orfin scopre che Merope è innamorata di un Babbano. Lo dice al padre, che la aggredisce.',
    },
  },
  morfinGauntMuggle: {
    character: 'tom-riddles-father',
    type: { en: 'Muggle he attacks', it: 'Babbano che aggredisce' },
    summary: {
      en: 'Morfin puts a spell on Tom Riddle’s father that covers him in painful hives. He does it because Merope likes him.',
      it: 'Orfin lancia al padre di Tom Riddle un incantesimo che lo copre di bolle dolorose. Lo fa perché lui piace a Merope.',
    },
  },
  morfinGauntOgden: {
    character: 'bob-ogden',
    type: { en: 'Official he attacks', it: 'Funzionario che aggredisce' },
    summary: {
      en: 'Bob Ogden comes to call him to a hearing. Morfin fires spells at him and drives him out of the house.',
      it: 'Bob Ogden viene a convocarlo a un’udienza. Orfin gli lancia degli incantesimi e lo fa scappare di casa.',
    },
  },
  morfinGauntRiddle: {
    character: 'tom-riddle',
    type: { en: 'Nephew who frames him', it: 'Nipote che lo fa incolpare' },
    summary: {
      en: 'Tom Riddle steals Morfin’s wand and kills three people with it. Then he changes his uncle’s memory, and Morfin confesses.',
      it: 'Tom Riddle ruba la bacchetta di Orfin e uccide tre persone. Poi modifica la memoria dello zio, e Orfin confessa.',
    },
  },
  morfinGauntVictim: {
    character: 'tom-riddles-father',
    type: {
      en: 'Man he is blamed for killing',
      it: 'Uomo che è accusato di aver ucciso',
    },
    summary: {
      en: 'Morfin once put a spell on Tom Riddle’s father. So everybody believes him when he confesses to the murder.',
      it: 'Orfin aveva già lanciato un incantesimo al padre di Tom Riddle. Così tutti gli credono quando confessa l’omicidio.',
    },
  },
  morfinGauntDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who finds out the truth',
      it: 'Uomo che scopre la verità',
    },
    summary: {
      en: 'Dumbledore visits Morfin in Azkaban and finds his real memory. He tries to have him freed, but Morfin dies first.',
      it: 'Silente va a trovare Orfin ad Azkaban e trova il suo vero ricordo. Cerca di farlo liberare, ma Orfin muore prima.',
    },
  },
  morfinGauntMeropeGone: {
    character: 'merope-gaunt',
    type: { en: 'Sister who ran away', it: 'Sorella che è scappata' },
    summary: {
      en: 'Morfin comes home from Azkaban, and Merope is gone. He never forgives her for taking the family locket.',
      it: 'Orfin torna da Azkaban e Merope non c’è più. Non le perdona di aver preso il medaglione di famiglia.',
    },
  },
  // cecilia
  ceciliaTom: {
    character: 'tom-riddles-father',
    type: { en: 'Man she goes riding with', it: 'Uomo con cui va a cavallo' },
    summary: {
      en: 'Cecilia rides through the valley with Tom Riddle’s father, who calls her darling. Later he marries Merope.',
      it: 'Cecilia attraversa la valle a cavallo con il padre di Tom Riddle, che la chiama tesoro. Più tardi lui sposa Merope.',
    },
  },
  ceciliaMorfin: {
    character: 'morfin-gaunt',
    type: {
      en: 'Man whose door shocks her',
      it: 'Uomo la cui porta la spaventa',
    },
    summary: {
      en: 'Cecilia sees a snake nailed to the door of the shack. Her companion says that it must be Morfin’s work.',
      it: 'Cecilia vede un serpente inchiodato alla porta della baracca. Il suo compagno dice che deve essere stato Orfin.',
    },
  },
  ceciliaMerope: {
    character: 'merope-gaunt',
    type: {
      en: 'Woman who loves the same man',
      it: 'Donna che ama lo stesso uomo',
    },
    summary: {
      en: 'Merope hears Cecilia and Tom Riddle’s father talking outside. In the end it is Merope who marries him.',
      it: 'Merope sente Cecilia e il padre di Tom Riddle parlare lì fuori. Alla fine è Merope a sposarlo.',
    },
  },
  ceciliaOgden: {
    character: 'bob-ogden',
    type: { en: 'Man she laughs at', it: 'Uomo di cui ride' },
    summary: {
      en: 'Bob Ogden runs from the shack and bumps into a horse. Cecilia and her companion laugh at his odd clothes.',
      it: 'Bob Ogden scappa dalla baracca e va a sbattere contro un cavallo. Cecilia e il suo compagno ridono dei suoi strani vestiti.',
    },
  },
  // caractacus-burke
  caractacusBurkeMerope: {
    character: 'merope-gaunt',
    type: {
      en: 'Poor witch he takes advantage of',
      it: 'Strega povera di cui approfitta',
    },
    summary: {
      en: 'Burke sees that Merope needs money badly. He pays ten Galleons for her locket and calls it his best bargain ever.',
      it: 'Burke vede che Merope ha un gran bisogno di soldi. Le dà dieci galeoni per il medaglione, e lo chiama il suo miglior affare.',
    },
  },
  caractacusBurkeSlytherin: {
    character: 'salazar-slytherin',
    type: {
      en: 'First owner of the locket',
      it: 'Primo proprietario del medaglione',
    },
    summary: {
      en: 'Burke does not believe at first that the locket was Slytherin’s. His spells prove that it was.',
      it: 'All’inizio Burke non crede che il medaglione sia stato di Serpeverde. I suoi incantesimi gli dimostrano che è vero.',
    },
  },
  caractacusBurkeDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who shows his memory to Harry',
      it: 'Uomo che mostra il suo ricordo a Harry',
    },
    summary: {
      en: 'Dumbledore shows Harry Burke’s memory of the locket. He says that Burke was not known for being generous.',
      it: 'Silente mostra a Harry il ricordo di Burke sul medaglione. Dice che Burke non era famoso per la sua generosità.',
    },
  },
  caractacusBurkeBorgin: {
    character: 'mr-borgin',
    type: {
      en: 'Man who runs the shop now',
      it: 'Uomo che ora gestisce il negozio',
    },
    summary: {
      en: 'Burke helped to found Borgin and Burkes. In Harry’s time it is Mr Borgin who stands behind the counter.',
      it: 'Burke è uno dei fondatori di Magie Sinister. Ai tempi di Harry dietro il bancone c’è il signor Sinister.',
    },
  },
  caractacusBurkeRiddle: {
    character: 'tom-riddle',
    type: {
      en: 'Young man who works for him',
      it: 'Giovane che lavora per lui',
    },
    summary: {
      en: 'Burke hires Tom Riddle after Hogwarts. He sends him to persuade people to sell their treasures, and Tom is very good at it.',
      it: 'Burke assume Tom Riddle dopo Hogwarts. Lo manda a convincere la gente a vendere i propri tesori, e lui è bravissimo.',
    },
  },
  caractacusBurkeHepzibah: {
    character: 'hepzibah-smith',
    type: {
      en: 'Customer he sells the locket to',
      it: 'Cliente a cui vende il medaglione',
    },
    summary: {
      en: 'Hepzibah pays Burke a high price for the locket. She says that he would love to have it back.',
      it: 'Hepzibah paga caro a Burke il medaglione. Dice che lui sarebbe felice di riaverlo.',
    },
  },
  // mrs-cole
  mrsColeRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy who worries her', it: 'Bambino che la preoccupa' },
    summary: {
      en: 'Tom Riddle lives in the orphanage that Mrs Cole runs. She says that nasty things have happened between him and the other children.',
      it: 'Tom Riddle vive nell’orfanotrofio diretto dalla signora Cole. Lei dice che con gli altri bambini sono successe cose brutte.',
    },
  },
  mrsColeDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Visitor she takes to Tom',
      it: 'Visitatore che accompagna da Tom',
    },
    summary: {
      en: 'Dumbledore comes to speak to Tom Riddle about his school. Mrs Cole is surprised by the visit, but she takes him to the boy’s room.',
      it: 'Silente viene a parlare a Tom Riddle della sua scuola. La signora Cole è sorpresa, ma lo accompagna nella stanza del bambino.',
    },
  },
  mrsColeHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees her in a memory',
      it: 'Ragazzo che la vede in un ricordo',
    },
    summary: {
      en: 'Many years later Dumbledore shows Harry his memory of the orphanage. Harry sees Mrs Cole there.',
      it: 'Molti anni dopo Silente mostra a Harry il suo ricordo dell’orfanotrofio. Harry vede lì la signora Cole.',
    },
  },
  mrsColeMerope: {
    character: 'merope-gaunt',
    type: {
      en: 'Young woman who dies in her care',
      it: 'Giovane donna che muore nell’orfanotrofio',
    },
    summary: {
      en: 'Mrs Cole is new at the orphanage when Merope comes to the door. She helps her have her baby, but an hour later Merope is dead.',
      it: 'La signora Cole lavora lì da poco quando Merope arriva alla porta. La aiuta a far nascere il bambino, ma Merope muore dopo un’ora.',
    },
  },
  mrsColeAmy: {
    character: 'amy-benson',
    type: { en: 'Child who came back changed', it: 'Bambina tornata diversa' },
    summary: {
      en: 'On a trip to the sea, Amy Benson goes into a cave with Tom Riddle. Mrs Cole says that she was never the same again.',
      it: 'Durante una gita al mare Amy Benson entra in una caverna con Tom Riddle. La signora Cole dice che non fu più la stessa.',
    },
  },
  mrsColeBilly: {
    character: 'billy-stubbs',
    type: {
      en: 'Child whose rabbit was killed',
      it: 'Bambino a cui hanno ucciso il coniglio',
    },
    summary: {
      en: 'Billy Stubbs’s rabbit is found dead the day after a quarrel with Tom Riddle. Mrs Cole suspects Tom, but cannot prove it.',
      it: 'Il coniglio di Billy Stubbs viene trovato morto il giorno dopo un litigio con Tom Riddle. La signora Cole sospetta Tom, ma non ha prove.',
    },
  },
  // martha
  marthaCole: {
    character: 'mrs-cole',
    type: { en: 'Head of the orphanage', it: 'Direttrice dell’orfanotrofio' },
    summary: {
      en: 'Martha works at the orphanage that Mrs Cole runs. She looks after the sick children.',
      it: 'Martha lavora nell’orfanotrofio diretto dalla signora Cole. Si occupa dei bambini malati.',
    },
  },
  marthaBilly: {
    character: 'billy-stubbs',
    type: { en: 'Sick child she looks after', it: 'Bambino malato che cura' },
    summary: {
      en: 'Billy Stubbs has chicken pox when Dumbledore visits the orphanage. Martha is looking after him.',
      it: 'Billy Stubbs ha la varicella quando Silente visita l’orfanotrofio. Martha si occupa di lui.',
    },
  },
  marthaEric: {
    character: 'eric-whalley',
    type: {
      en: 'Another child she looks after',
      it: 'Un altro bambino che cura',
    },
    summary: {
      en: 'Eric Whalley is ill as well, and he too is in Martha’s care.',
      it: 'Anche Eric Whalley è malato, e anche lui è affidato a Martha.',
    },
  },
  marthaRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy who lives there', it: 'Bambino che vive lì' },
    summary: {
      en: 'Martha works at the orphanage while Tom Riddle grows up there. He is eleven when Dumbledore comes for him.',
      it: 'Martha lavora nell’orfanotrofio quando Tom Riddle ci vive da bambino. Lui ha undici anni quando arriva Silente.',
    },
  },
  // billy-stubbs
  billyStubbsRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy he argues with', it: 'Bambino con cui litiga' },
    summary: {
      en: 'Billy Stubbs quarrels with Tom Riddle. The next day his rabbit is found hanging from the rafters.',
      it: 'Billy Stubbs litiga con Tom Riddle. Il giorno dopo il suo coniglio viene trovato impiccato alle travi.',
    },
  },
  billyStubbsCole: {
    character: 'mrs-cole',
    type: {
      en: 'Woman who tells his story',
      it: 'Donna che racconta la sua storia',
    },
    summary: {
      en: 'Mrs Cole tells Dumbledore about Billy Stubbs’s rabbit. She thinks that Tom did it, but she does not know how.',
      it: 'La signora Cole racconta a Silente del coniglio di Billy Stubbs. Pensa che sia stato Tom, ma non sa come.',
    },
  },
  billyStubbsMartha: {
    character: 'martha',
    type: { en: 'Woman who looks after him', it: 'Donna che si occupa di lui' },
    summary: {
      en: 'Billy Stubbs has chicken pox, and Martha takes care of him.',
      it: 'Billy Stubbs ha la varicella, e Martha si prende cura di lui.',
    },
  },
  billyStubbsEric: {
    character: 'eric-whalley',
    type: {
      en: 'Boy with the same illness',
      it: 'Bambino con la stessa malattia',
    },
    summary: {
      en: 'Eric Whalley and Billy Stubbs catch chicken pox at the same time.',
      it: 'Eric Whalley e Billy Stubbs prendono la varicella nello stesso periodo.',
    },
  },
  // eric-whalley
  ericWhalleyMartha: {
    character: 'martha',
    type: { en: 'Woman who looks after him', it: 'Donna che si occupa di lui' },
    summary: {
      en: 'Martha takes care of Eric Whalley while he is ill.',
      it: 'Martha si prende cura di Eric Whalley mentre è malato.',
    },
  },
  ericWhalleyBilly: {
    character: 'billy-stubbs',
    type: {
      en: 'Boy with the same illness',
      it: 'Bambino con la stessa malattia',
    },
    summary: {
      en: 'Eric Whalley and Billy Stubbs both have chicken pox when Dumbledore comes.',
      it: 'Quando arriva Silente, Eric Whalley e Billy Stubbs hanno tutti e due la varicella.',
    },
  },
  ericWhalleyCole: {
    character: 'mrs-cole',
    type: { en: 'Head of the orphanage', it: 'Direttrice dell’orfanotrofio' },
    summary: {
      en: 'Mrs Cole runs the orphanage where Eric Whalley lives. She speaks of him on the day Dumbledore visits.',
      it: 'La signora Cole dirige l’orfanotrofio in cui vive Eric Whalley. Parla di lui il giorno della visita di Silente.',
    },
  },
  ericWhalleyRiddle: {
    character: 'tom-riddle',
    type: {
      en: 'Boy in the same orphanage',
      it: 'Bambino dello stesso orfanotrofio',
    },
    summary: {
      en: 'Eric Whalley lives in the same orphanage as Tom Riddle, whom the other children fear.',
      it: 'Eric Whalley vive nello stesso orfanotrofio di Tom Riddle, che fa paura agli altri bambini.',
    },
  },
  // amy-benson
  amyBensonRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy who frightens her', it: 'Bambino che la terrorizza' },
    summary: {
      en: 'Tom Riddle takes Amy Benson into a cave on a trip to the sea. She never says what he did there.',
      it: 'Durante una gita al mare Tom Riddle porta Amy Benson in una caverna. Lei non dice mai che cosa ha fatto lì dentro.',
    },
  },
  amyBensonDennis: {
    character: 'dennis-bishop',
    type: { en: 'Boy who was with her', it: 'Bambino che era con lei' },
    summary: {
      en: 'Dennis Bishop is in the cave with Amy Benson. Both come back changed, and both keep silent.',
      it: 'Dennis Bishop è nella caverna con Amy Benson. Tornano tutti e due cambiati, e tutti e due tacciono.',
    },
  },
  amyBensonCole: {
    character: 'mrs-cole',
    type: { en: 'Woman who asks her questions', it: 'Donna che le fa domande' },
    summary: {
      en: 'Mrs Cole wants to know what happened in the cave. Amy Benson and Dennis Bishop will not talk about it.',
      it: 'La signora Cole vuole sapere che cosa è successo nella caverna. Amy Benson e Dennis Bishop non ne vogliono parlare.',
    },
  },
  // dennis-bishop
  dennisBishopRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy who frightens him', it: 'Bambino che lo terrorizza' },
    summary: {
      en: 'Dennis Bishop follows Tom Riddle into a cave by the sea. Afterwards he is too scared to talk about it.',
      it: 'Dennis Bishop entra con Tom Riddle in una caverna sul mare. Dopo ha troppa paura per parlarne.',
    },
  },
  dennisBishopAmy: {
    character: 'amy-benson',
    type: { en: 'Girl who was with him', it: 'Bambina che era con lui' },
    summary: {
      en: 'Amy Benson and Dennis Bishop go through the same fright. Neither of them is the same afterwards.',
      it: 'Amy Benson e Dennis Bishop vivono lo stesso spavento. Dopo, nessuno dei due è più come prima.',
    },
  },
  dennisBishopCole: {
    character: 'mrs-cole',
    type: {
      en: 'Woman who worries about him',
      it: 'Donna che si preoccupa per lui',
    },
    summary: {
      en: 'Mrs Cole notices that Dennis Bishop has changed since the trip. She tells Dumbledore that she blames Tom.',
      it: 'La signora Cole si accorge che dopo la gita Dennis Bishop è cambiato. Dice a Silente che secondo lei è colpa di Tom.',
    },
  },
  // lestrange-riddles-year
  lestrangeRiddlesYearRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy he looks up to', it: 'Ragazzo che ammira' },
    summary: {
      en: 'Lestrange is one of the boys around Tom Riddle at school. They all treat Tom as their leader.',
      it: 'Lestrange è uno dei ragazzi intorno a Tom Riddle a scuola. Tutti lo trattano come il loro capo.',
    },
  },
  lestrangeRiddlesYearSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who scolds him', it: 'Insegnante che lo rimprovera' },
    summary: {
      en: 'Lestrange is among the guests in Slughorn’s rooms. Slughorn still wants his late essay, or he will give him detention.',
      it: 'Lestrange è tra gli ospiti nelle stanze di Lumacorno. Ma non ha ancora consegnato un tema, e Lumacorno minaccia di metterlo in punizione.',
    },
  },
  lestrangeRiddlesYearAvery: {
    character: 'avery-riddles-year',
    type: {
      en: 'Boy with the same late essay',
      it: 'Ragazzo con lo stesso tema in ritardo',
    },
    summary: {
      en: 'Avery has not handed in his essay either. Slughorn warns the two boys together.',
      it: 'Neanche Avery ha consegnato il tema. Lumacorno avverte tutti e due insieme.',
    },
  },
  // avery-riddles-year
  averyRiddlesYearRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy he looks up to', it: 'Ragazzo che ammira' },
    summary: {
      en: 'Avery belongs to Tom Riddle’s group at Hogwarts. Tom is the one the others follow.',
      it: 'Avery fa parte del gruppo di Tom Riddle a Hogwarts. È Tom quello che gli altri seguono.',
    },
  },
  averyRiddlesYearSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who scolds him', it: 'Insegnante che lo rimprovera' },
    summary: {
      en: 'Slughorn invites Avery to his evenings with his favourite students. That does not save him from a warning about his essay.',
      it: 'Lumacorno invita Avery alle serate con i suoi studenti preferiti. Questo non gli evita un rimprovero per il tema.',
    },
  },
  averyRiddlesYearLestrange: {
    character: 'lestrange-riddles-year',
    type: {
      en: 'Boy with the same late essay',
      it: 'Ragazzo con lo stesso tema in ritardo',
    },
    summary: {
      en: 'Lestrange is late with his essay too. Both boys may end up in detention.',
      it: 'Anche Lestrange è in ritardo con il tema. Tutti e due rischiano la punizione.',
    },
  },
  // hokey
  hokeyHepzibah: {
    character: 'hepzibah-smith',
    type: { en: 'Mistress she serves', it: 'Padrona che serve' },
    summary: {
      en: 'Hokey helps Hepzibah to dress and tells her that she looks lovely. Later she believes that she has poisoned her by mistake.',
      it: 'Hokey aiuta Hepzibah a vestirsi e le dice che è incantevole. Più tardi crede di averla avvelenata per errore.',
    },
  },
  hokeyRiddle: {
    character: 'tom-riddle',
    type: {
      en: 'Man who makes her look guilty',
      it: 'Uomo che la fa sembrare colpevole',
    },
    summary: {
      en: 'Tom Riddle kills Hepzibah and puts a false memory in Hokey’s mind. She confesses to something she never did.',
      it: 'Tom Riddle uccide Hepzibah e mette un falso ricordo nella mente di Hokey. Lei confessa una cosa che non ha mai fatto.',
    },
  },
  hokeyDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Man who looks for the truth', it: 'Uomo che cerca la verità' },
    summary: {
      en: 'Dumbledore finds Hokey before she dies and recovers her real memory. It is not enough to clear her name.',
      it: 'Silente trova Hokey prima che muoia e recupera il suo vero ricordo. Ma non basta a dimostrare la sua innocenza.',
    },
  },
  hokeyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees her memory',
      it: 'Ragazzo che vede il suo ricordo',
    },
    summary: {
      en: 'Harry has never seen such a small and old house-elf. He is angry that the Ministry blamed her so easily.',
      it: 'Harry non ha mai visto un’elfa così piccola e vecchia. Si arrabbia perché il Ministero l’ha incolpata senza farsi domande.',
    },
  },
  // hepzibah-smith
  hepzibahSmithRiddle: {
    character: 'tom-riddle',
    type: { en: 'Young man who poisons her', it: 'Giovane che la avvelena' },
    summary: {
      en: 'Hepzibah likes the handsome Tom Riddle, who brings her flowers. She shows him her two best treasures, and two days later she is dead.',
      it: 'A Hepzibah piace il bel Tom Riddle, che le porta dei fiori. Gli mostra i suoi due tesori più preziosi, e due giorni dopo è morta.',
    },
  },
  hepzibahSmithHokey: {
    character: 'hokey',
    type: { en: 'House-elf who serves her', it: 'Elfa domestica che la serve' },
    summary: {
      en: 'Hokey brings Hepzibah the boxes with her treasures. After the murder everybody believes that the elf did it.',
      it: 'Hokey porta a Hepzibah le scatole con i suoi tesori. Dopo l’omicidio tutti credono che sia stata l’elfa.',
    },
  },
  hepzibahSmithHufflepuff: {
    character: 'helga-hufflepuff',
    type: {
      en: 'Founder she claims as an ancestor',
      it: 'Fondatrice che considera sua antenata',
    },
    summary: {
      en: 'Hepzibah says that she descends from Helga Hufflepuff. She owns a golden cup that belonged to her.',
      it: 'Hepzibah dice di discendere da Tosca Tassorosso. Possiede una coppa d’oro che era sua.',
    },
  },
  hepzibahSmithBurke: {
    character: 'caractacus-burke',
    type: {
      en: 'Dealer who sold her a locket',
      it: 'Mercante che le ha venduto un medaglione',
    },
    summary: {
      en: 'Hepzibah bought Slytherin’s locket from Burke. She does not want him to know about the cup, or he would never leave her alone.',
      it: 'Hepzibah ha comprato da Burke il medaglione di Serpeverde. Non vuole che lui sappia della coppa, o non le darebbe più pace.',
    },
  },
  hepzibahSmithDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who looked into her death',
      it: 'Uomo che ha indagato sulla sua morte',
    },
    summary: {
      en: 'Dumbledore tells Harry that Tom Riddle killed Hepzibah to get the cup and the locket. Both vanished after her death.',
      it: 'Silente racconta a Harry che Tom Riddle uccise Hepzibah per la coppa e il medaglione. Dopo la sua morte sparirono entrambi.',
    },
  },
  // rosier-riddles-circle
  rosierRiddlesCircleVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Leader of the group', it: 'Capo del gruppo' },
    summary: {
      en: 'Rosier comes to Hogsmeade with Voldemort on a snowy night. Voldemort is at the school, asking for a post as a teacher.',
      it: 'Rosier arriva a Hogsmeade con Voldemort in una notte di neve. Voldemort è a scuola, a chiedere un posto da insegnante.',
    },
  },
  rosierRiddlesCircleDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who is not fooled',
      it: 'Preside che non si fa ingannare',
    },
    summary: {
      en: 'Dumbledore knows that Rosier and others are waiting at the Hog’s Head. He lets Voldemort know it.',
      it: 'Silente sa che Rosier e altri aspettano alla Testa di Porco. E lo fa capire a Voldemort.',
    },
  },
  rosierRiddlesCircleMulciber: {
    character: 'mulciber-riddles-circle',
    type: {
      en: 'Follower of the same leader',
      it: 'Tra i seguaci dello stesso capo',
    },
    summary: {
      en: 'Mulciber waits for Voldemort in Hogsmeade too. Dumbledore names the two one after the other.',
      it: 'Anche Mulciber aspetta Voldemort a Hogsmeade. Silente fa i loro nomi uno dopo l’altro.',
    },
  },
  // mulciber-riddles-circle
  mulciberRiddlesCircleVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Leader of the group', it: 'Capo del gruppo' },
    summary: {
      en: 'Voldemort says that Mulciber and the others are his friends. Dumbledore thinks that they are more like his servants.',
      it: 'Voldemort dice che Mulciber e gli altri sono suoi amici. Silente pensa che siano piuttosto i suoi servi.',
    },
  },
  mulciberRiddlesCircleDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who knows the name',
      it: 'Preside che conosce il suo nome',
    },
    summary: {
      en: 'Dumbledore tells Voldemort who has come with him to Hogsmeade. Mulciber is one of the names.',
      it: 'Silente dice a Voldemort chi è venuto con lui a Hogsmeade. Uno dei nomi è Mulciber.',
    },
  },
  mulciberRiddlesCircleRosier: {
    character: 'rosier-riddles-circle',
    type: {
      en: 'Follower of the same leader',
      it: 'Tra i seguaci dello stesso capo',
    },
    summary: {
      en: 'Rosier and Mulciber travel through the snow to go with Voldemort to Hogsmeade.',
      it: 'Rosier e Mulciber viaggiano nella neve per accompagnare Voldemort a Hogsmeade.',
    },
  },
  // eileen-prince
  eileenPrinceHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who finds her name',
      it: 'Ragazza che trova il suo nome',
    },
    summary: {
      en: 'Hermione finds out that a girl called Eileen Prince was once at Hogwarts. She tells Harry about her.',
      it: 'Hermione scopre che una ragazza di nome Eileen Prince ha studiato a Hogwarts. Ne parla a Harry.',
    },
  },
  eileenPrinceHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who is told about her',
      it: 'Ragazzo a cui parlano di lei',
    },
    summary: {
      en: 'Harry hears from Hermione that Eileen was captain of the school’s Gobstones team.',
      it: 'Harry viene a sapere da Hermione che Eileen era capitana della squadra di Gobbiglie della scuola.',
    },
  },
  eileenPrinceSnape: {
    character: 'severus-snape',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Snape is the son of Eileen and a Muggle. He made the nickname Half-Blood Prince from her surname.',
      it: 'Piton è figlio di Eileen e di un Babbano. Dal cognome di lei ha ricavato il soprannome di Principe Mezzosangue.',
    },
  },
  eileenPrinceTobias: {
    character: 'tobias-snape',
    type: { en: 'Muggle she marries', it: 'Babbano che sposa' },
    summary: {
      en: 'Eileen is a witch, and Tobias is a Muggle. Their wedding was announced in a newspaper.',
      it: 'Eileen è una strega e Tobias è un Babbano. Il loro matrimonio è stato annunciato su un giornale.',
    },
  },
  eileenPrinceHermioneProof: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who finds out who she was',
      it: 'Ragazza che scopre chi era',
    },
    summary: {
      en: 'Hermione goes on searching after Dumbledore’s death. Old newspapers tell her that Eileen was Snape’s mother.',
      it: 'Dopo la morte di Silente, Hermione continua a cercare. Dai vecchi giornali scopre che Eileen era la madre di Piton.',
    },
  },
  // tobias-snape
  tobiasSnapeSeverus: {
    character: 'severus-snape',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Tobias is a Muggle and Snape’s mother is a witch. That is why Snape calls himself half-blood.',
      it: 'Tobias è un Babbano, mentre la madre di Piton è una strega. Per questo Piton si definisce Mezzosangue.',
    },
  },
  tobiasSnapeEileen: {
    character: 'eileen-prince',
    type: { en: 'Witch he marries', it: 'Strega che sposa' },
    summary: {
      en: 'Tobias marries Eileen Prince. The newspaper later announces the birth of their son.',
      it: 'Tobias sposa Eileen Prince. Più tardi il giornale annuncia la nascita del loro bambino.',
    },
  },
  tobiasSnapeHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who finds his name',
      it: 'Ragazza che trova il suo nome',
    },
    summary: {
      en: 'Hermione reads about Tobias in an old newspaper. So she finds out that Snape had a Muggle father.',
      it: 'Hermione legge di Tobias su un vecchio giornale. Così scopre che Piton aveva un padre babbano.',
    },
  },
} satisfies Record<string, Relationship>

export const princePastRelationships = {
  'bob-ogden': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.bobOgdenMorfin,
        links.bobOgdenMarvolo,
        links.bobOgdenMerope,
        links.bobOgdenDumbledore,
        links.bobOgdenHarry,
      ],
    },
  ],
  'morfin-gaunt': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.morfinGauntMerope,
        links.morfinGauntMarvolo,
        links.morfinGauntMuggle,
        links.morfinGauntOgden,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.morfinGauntRiddle,
        links.morfinGauntDumbledore,
        links.morfinGauntVictim,
        links.morfinGauntMeropeGone,
        links.morfinGauntMarvolo,
      ],
    },
  ],
  'cecilia': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.ceciliaTom,
        links.ceciliaMerope,
        links.ceciliaMorfin,
        links.ceciliaOgden,
      ],
    },
  ],
  'caractacus-burke': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.caractacusBurkeMerope,
        links.caractacusBurkeDumbledore,
        links.caractacusBurkeSlytherin,
        links.caractacusBurkeBorgin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.caractacusBurkeMerope,
        links.caractacusBurkeRiddle,
        links.caractacusBurkeHepzibah,
        links.caractacusBurkeDumbledore,
        links.caractacusBurkeBorgin,
      ],
    },
  ],
  'mrs-cole': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      film: 6,
      value: [links.mrsColeRiddle, links.mrsColeDumbledore, links.mrsColeHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.mrsColeRiddle,
        links.mrsColeMerope,
        links.mrsColeDumbledore,
        links.mrsColeBilly,
        links.mrsColeAmy,
      ],
    },
  ],
  'martha': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.marthaCole,
        links.marthaBilly,
        links.marthaEric,
        links.marthaRiddle,
      ],
    },
  ],
  'billy-stubbs': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.billyStubbsRiddle,
        links.billyStubbsCole,
        links.billyStubbsMartha,
        links.billyStubbsEric,
      ],
    },
  ],
  'eric-whalley': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.ericWhalleyBilly,
        links.ericWhalleyMartha,
        links.ericWhalleyCole,
        links.ericWhalleyRiddle,
      ],
    },
  ],
  'amy-benson': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.amyBensonRiddle,
        links.amyBensonDennis,
        links.amyBensonCole,
      ],
    },
  ],
  'dennis-bishop': [
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.dennisBishopRiddle,
        links.dennisBishopAmy,
        links.dennisBishopCole,
      ],
    },
  ],
  'lestrange-riddles-year': [
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.lestrangeRiddlesYearRiddle,
        links.lestrangeRiddlesYearSlughorn,
        links.lestrangeRiddlesYearAvery,
      ],
    },
  ],
  'avery-riddles-year': [
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.averyRiddlesYearRiddle,
        links.averyRiddlesYearSlughorn,
        links.averyRiddlesYearLestrange,
      ],
    },
  ],
  'hokey': [
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.hokeyHepzibah,
        links.hokeyRiddle,
        links.hokeyDumbledore,
        links.hokeyHarry,
      ],
    },
  ],
  'hepzibah-smith': [
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.hepzibahSmithRiddle,
        links.hepzibahSmithHokey,
        links.hepzibahSmithHufflepuff,
        links.hepzibahSmithBurke,
        links.hepzibahSmithDumbledore,
      ],
    },
  ],
  'rosier-riddles-circle': [
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.rosierRiddlesCircleVoldemort,
        links.rosierRiddlesCircleDumbledore,
        links.rosierRiddlesCircleMulciber,
      ],
    },
  ],
  'mulciber-riddles-circle': [
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.mulciberRiddlesCircleVoldemort,
        links.mulciberRiddlesCircleDumbledore,
        links.mulciberRiddlesCircleRosier,
      ],
    },
  ],
  'eileen-prince': [
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [links.eileenPrinceHermione, links.eileenPrinceHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.eileenPrinceSnape,
        links.eileenPrinceTobias,
        links.eileenPrinceHermioneProof,
      ],
    },
  ],
  'tobias-snape': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.tobiasSnapeSeverus,
        links.tobiasSnapeEileen,
        links.tobiasSnapeHermione,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
