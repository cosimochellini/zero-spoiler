import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the people of Hogwarts the fourth story files.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletHogwartsLinks = {
  // pigwidgeon
  pigwidgeonRon: {
    character: 'ron-weasley',
    type: { en: 'Boy he belongs to', it: 'Ragazzo a cui appartiene' },
    summary: {
      en: 'Ron keeps Pigwidgeon in his room because he gets on the other owls’ nerves. Ron finds him annoying too.',
      it: 'Ron tiene Leotordo in camera sua perché dà sui nervi agli altri gufi. Anche Ron lo trova fastidioso.',
    },
  },
  pigwidgeonGinny: {
    character: 'ginny-weasley',
    type: { en: 'Girl who names him', it: 'Ragazza che gli dà il nome' },
    summary: {
      en: 'Ginny thinks that Pigwidgeon is a cute name. By the time Ron tries to change it, the owl answers to nothing else.',
      it: 'Ginny trova carino il nome Leotordo. Quando Ron prova a cambiarlo, il gufo non risponde più a nessun altro nome.',
    },
  },
  pigwidgeonSirius: {
    character: 'sirius-black',
    type: { en: 'Man who gives him to Ron', it: 'Uomo che lo regala a Ron' },
    summary: {
      en: 'Ron has lost his rat, and Sirius feels partly to blame. He sends him a tiny owl.',
      it: 'Ron ha perso il suo topo, e Sirius si sente in parte responsabile. Gli manda un gufo minuscolo.',
    },
  },
  pigwidgeonErrol: {
    character: 'errol',
    type: { en: 'Old owl he annoys', it: 'Vecchio gufo che infastidisce' },
    summary: {
      en: 'Pigwidgeon never keeps still, and the Weasleys’ old owl cannot stand him.',
      it: 'Leotordo non sta mai fermo, e il vecchio gufo dei Weasley non lo sopporta.',
    },
  },
  pigwidgeonHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who borrows him',
      it: 'Ragazzo che lo prende in prestito',
    },
    summary: {
      en: 'After the first task Harry borrows Pigwidgeon from Ron to send a letter to Sirius.',
      it: 'Dopo la prima prova Harry si fa prestare Leotordo da Ron per mandare una lettera a Sirius.',
    },
  },
  pigwidgeonSiriusFood: {
    character: 'sirius-black',
    type: { en: 'Man he carries food to', it: 'Uomo a cui porta da mangiare' },
    summary: {
      en: 'Sirius gave Pigwidgeon to Ron. When he hides in a cave near Hogsmeade, the owl helps to bring him food.',
      it: 'Sirius ha regalato Leotordo a Ron. Quando si nasconde in una grotta vicino a Hogsmeade, il gufo aiuta a portargli da mangiare.',
    },
  },
  // winky
  winkyCrouch: {
    character: 'barty-crouch',
    type: { en: 'Master she obeys', it: 'Padrone a cui obbedisce' },
    summary: {
      en: 'Winky is afraid of heights, but Crouch wants her to keep him a seat at the top of the stadium. She goes.',
      it: 'Winky ha paura dell’altezza, ma Crouch vuole che gli tenga il posto in cima allo stadio. Lei ci va.',
    },
  },
  winkyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who takes her for Dobby',
      it: 'Ragazzo che la scambia per Dobby',
    },
    summary: {
      en: 'Harry sees a house-elf at the stadium and calls her Dobby. That is how he and Winky meet.',
      it: 'Harry vede un elfo domestico allo stadio e lo chiama Dobby. È così che conosce Winky.',
    },
  },
  winkyDobby: {
    character: 'dobby',
    type: { en: 'Elf she knows', it: 'Elfo che conosce' },
    summary: {
      en: 'Winky knows Dobby well, and she talks about him with Harry at the World Cup.',
      it: 'Winky conosce bene Dobby, e parla di lui con Harry alla Coppa del Mondo.',
    },
  },
  winkyCrouchSack: {
    character: 'barty-crouch',
    type: { en: 'Master who dismisses her', it: 'Padrone che la licenzia' },
    summary: {
      en: 'Winky is found in the wood under the Dark Mark. Crouch dismisses her in front of everyone, though she begs him not to.',
      it: 'Winky viene trovata nel bosco sotto il Marchio Nero. Crouch la licenzia davanti a tutti, anche se lei lo supplica.',
    },
  },
  winkyHarryWand: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose wand she holds',
      it: 'Ragazzo di cui ha in mano la bacchetta',
    },
    summary: {
      en: 'Harry loses his wand on the night of the World Cup. It is found in Winky’s hand.',
      it: 'La notte della Coppa del Mondo Harry perde la bacchetta. La ritrovano in mano a Winky.',
    },
  },
  winkyHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who takes her side',
      it: 'Ragazza che prende le sue difese',
    },
    summary: {
      en: 'Hermione sees Crouch dismiss Winky in front of everyone. She is furious about it.',
      it: 'Hermione vede Crouch licenziare Winky davanti a tutti. È furiosa.',
    },
  },
  winkyHermioneCampaign: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who takes her side',
      it: 'Ragazza che prende le sue difese',
    },
    summary: {
      en: 'Hermione is furious at the way Crouch treated Winky. Back at school she starts a campaign for the rights of house-elves.',
      it: 'Hermione è furiosa per come Crouch ha trattato Winky. Tornata a scuola, comincia una campagna per i diritti degli elfi domestici.',
    },
  },
  winkyDobbyWork: {
    character: 'dobby',
    type: { en: 'Friend she works with', it: 'Amico con cui lavora' },
    summary: {
      en: 'Dobby and Winky go to Hogwarts together to look for work. He is happy to be free, and she is ashamed of it.',
      it: 'Dobby e Winky vanno insieme a Hogwarts a cercare lavoro. Lui è felice di essere libero, lei se ne vergogna.',
    },
  },
  winkyCrouchLoyal: {
    character: 'barty-crouch',
    type: {
      en: 'Old master she still defends',
      it: 'Vecchio padrone che difende ancora',
    },
    summary: {
      en: 'Crouch has dismissed Winky, but she lets nobody speak badly of him. She worries about how he manages without her.',
      it: 'Crouch ha licenziato Winky, ma lei non permette a nessuno di parlarne male. Si preoccupa di come se la cavi senza di lei.',
    },
  },
  winkySon: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man she looked after in secret',
      it: 'Uomo di cui si è occupata in segreto',
    },
    summary: {
      en: 'For years Winky looks after Crouch’s son, hidden in his father’s house. When he confesses his crimes, she weeps.',
      it: 'Per anni Winky si occupa del figlio di Crouch, nascosto in casa del padre. Quando lui confessa i suoi crimini, lei piange.',
    },
  },
  winkyCrouchSecret: {
    character: 'barty-crouch',
    type: {
      en: 'Old master whose secret she kept',
      it: 'Vecchio padrone di cui custodiva il segreto',
    },
    summary: {
      en: 'The seat Winky keeps at the World Cup is not empty: Crouch’s son is in it, under an Invisibility Cloak. Crouch dismisses her for losing sight of him.',
      it: 'Il posto che Winky tiene alla Coppa del Mondo non è vuoto: c’è il figlio di Crouch, invisibile sotto un mantello. Crouch la licenzia perché lo ha perso di vista.',
    },
  },
  winkyMrsCrouch: {
    character: 'mrs-crouch',
    type: {
      en: 'Mistress whose wish she remembers',
      it: 'Padrona di cui ricorda il desiderio',
    },
    summary: {
      en: 'Mrs Crouch gives her life for her son’s freedom. Winky reminds Crouch of it, and he lets his son go to the World Cup.',
      it: 'La signora Crouch dà la vita per la libertà del figlio. Winky lo ricorda a Crouch, e lui lascia andare il figlio alla Coppa del Mondo.',
    },
  },
  winkyBertha: {
    character: 'bertha-jorkins',
    type: {
      en: 'Visitor who overhears her',
      it: 'Visitatrice che la sente parlare',
    },
    summary: {
      en: 'Bertha comes to the Crouches’ house with some papers. She hears Winky talking to the hidden son, and understands who he is.',
      it: 'Bertha va a casa dei Crouch con dei documenti. Sente Winky parlare con il figlio nascosto, e capisce chi è.',
    },
  },
  // dennis-creevey
  dennisColin: {
    character: 'colin-creevey',
    type: { en: 'Older brother', it: 'Fratello maggiore' },
    summary: {
      en: 'Colin cannot wait for Dennis to start at Hogwarts. The Sorting Hat puts them in the same house.',
      it: 'Colin non vede l’ora che Dennis cominci Hogwarts. Il Cappello Parlante li mette nella stessa casa.',
    },
  },
  dennisSquid: {
    character: 'giant-squid',
    type: { en: 'Creature that rescues him', it: 'Creatura che lo salva' },
    summary: {
      en: 'Dennis falls into the lake on his way to the castle, and something lifts him back into the boat. Colin thinks that it was the giant squid.',
      it: 'Dennis cade nel lago mentre va al castello, e qualcosa lo rimette sulla barca. Colin pensa che sia stata la piovra gigante.',
    },
  },
  dennisHarry: {
    character: 'harry-potter',
    type: {
      en: 'Famous boy in his house',
      it: 'Ragazzo famoso della sua casa',
    },
    summary: {
      en: 'Colin tells Harry that his brother is starting that year. Dennis joins him at the Gryffindor table.',
      it: 'Colin annuncia a Harry che quell’anno comincia suo fratello. Dennis si siede al suo stesso tavolo, quello di Grifondoro.',
    },
  },
  dennisHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Dennis is still dripping wet when he puts on the Sorting Hat. It sends him to Gryffindor.',
      it: 'Dennis è ancora tutto bagnato quando si mette il Cappello Parlante. Finisce a Grifondoro.',
    },
  },
  // stewart-ackerley
  stewartHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Stewart trembles as he walks up to the Sorting Hat. It puts him in Ravenclaw.',
      it: 'Stewart trema mentre si avvicina al Cappello Parlante. Viene mandato a Corvonero.',
    },
  },
  stewartMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls his name', it: 'Insegnante che lo chiama' },
    summary: {
      en: 'McGonagall reads the list of new students, and calls Stewart to be Sorted.',
      it: 'La McGranitt legge l’elenco dei nuovi studenti, e chiama Stewart per lo Smistamento.',
    },
  },
  stewartOrla: {
    character: 'orla-quirke',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studentessa smistata nella stessa casa',
    },
    summary: {
      en: 'Stewart and Orla are both sent to Ravenclaw on the same evening.',
      it: 'Stewart e Orla vengono mandati tutti e due a Corvonero la stessa sera.',
    },
  },
  // malcolm-baddock
  malcolmDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Older student who welcomes him',
      it: 'Studente più grande che lo accoglie',
    },
    summary: {
      en: 'Malcolm is sent to Slytherin. Draco claps as he comes to the table.',
      it: 'Malcolm viene mandato a Serpeverde. Draco applaude quando lui arriva al tavolo.',
    },
  },
  malcolmFred: {
    character: 'fred-weasley',
    type: {
      en: 'Gryffindor who hisses at him',
      it: 'Grifondoro che lo fischia',
    },
    summary: {
      en: 'Fred and his twin hiss when they hear that Malcolm is a Slytherin.',
      it: 'Fred e il suo gemello fischiano quando sentono che Malcolm è un Serpeverde.',
    },
  },
  malcolmGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Gryffindor who hisses at him',
      it: 'Grifondoro che lo fischia',
    },
    summary: {
      en: 'George joins his brother in hissing at the new Slytherin.',
      it: 'George si unisce al fratello e fischia il nuovo Serpeverde.',
    },
  },
  malcolmHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who wonders about him',
      it: 'Ragazzo che si fa domande su di lui',
    },
    summary: {
      en: 'Harry wonders if Malcolm knows what a bad name Slytherin has.',
      it: 'Harry si chiede se Malcolm sappia che Serpeverde ha una brutta fama.',
    },
  },
  malcolmGraham: {
    character: 'graham-pritchard',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Graham is sent to Slytherin on the same evening as Malcolm.',
      it: 'Graham viene mandato a Serpeverde la stessa sera di Malcolm.',
    },
  },
  // eleanor-branstone
  eleanorLaura: {
    character: 'laura-madley',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studentessa smistata nella stessa casa',
    },
    summary: {
      en: 'Eleanor and Laura start at Hogwarts together, and both of them are Hufflepuffs.',
      it: 'Eleanor e Laura cominciano Hogwarts insieme, e sono tutte e due di Tassorosso.',
    },
  },
  eleanorOwen: {
    character: 'owen-cauldwell',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Owen is another of the new students sent to Hufflepuff that evening.',
      it: 'Anche Owen è tra i nuovi studenti mandati a Tassorosso quella sera.',
    },
  },
  eleanorHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses her house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Eleanor puts on the Sorting Hat, and it sends her to Hufflepuff.',
      it: 'Eleanor si mette il Cappello Parlante, che la manda a Tassorosso.',
    },
  },
  eleanorMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls her name', it: 'Insegnante che la chiama' },
    summary: {
      en: 'McGonagall calls the new students one by one, and Eleanor is among them.',
      it: 'La McGranitt chiama i nuovi studenti uno alla volta, e tra loro c’è Eleanor.',
    },
  },
  // owen-cauldwell
  owenHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'The Sorting Hat shouts the name of Owen’s house for everyone to hear: Hufflepuff.',
      it: 'Il Cappello Parlante grida davanti a tutti il nome della casa di Owen: Tassorosso.',
    },
  },
  owenMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls his name', it: 'Insegnante che lo chiama' },
    summary: {
      en: 'McGonagall calls the new students by surname. Owen’s turn comes early, because his begins with C.',
      it: 'La McGranitt chiama i nuovi studenti per cognome. Il turno di Owen arriva presto, perché il suo comincia per C.',
    },
  },
  owenEleanor: {
    character: 'eleanor-branstone',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studentessa smistata nella stessa casa',
    },
    summary: {
      en: 'Eleanor is sent to Hufflepuff on the same evening as Owen.',
      it: 'Eleanor viene mandata a Tassorosso la stessa sera di Owen.',
    },
  },
  owenKevin: {
    character: 'kevin-whitby',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Kevin is a Hufflepuff too. He is the last one to be called that evening.',
      it: 'Anche Kevin è un Tassorosso. Quella sera è l’ultimo a essere chiamato.',
    },
  },
  // emma-dobbs
  emmaMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls her name', it: 'Insegnante che la chiama' },
    summary: {
      en: 'McGonagall reads Emma’s name from the list of new students.',
      it: 'La McGranitt legge il nome di Emma dall’elenco dei nuovi studenti.',
    },
  },
  emmaHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses her house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Emma is called up to the Sorting Hat with the other new students. The book does not tell its answer.',
      it: 'Emma viene chiamata davanti al Cappello Parlante con gli altri nuovi studenti. Il libro non racconta la risposta.',
    },
  },
  // laura-madley
  lauraEleanor: {
    character: 'eleanor-branstone',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studentessa smistata nella stessa casa',
    },
    summary: {
      en: 'Laura and Eleanor are both sent to Hufflepuff on their first evening at Hogwarts.',
      it: 'Laura ed Eleanor finiscono tutte e due a Tassorosso nella loro prima sera a Hogwarts.',
    },
  },
  lauraKevin: {
    character: 'kevin-whitby',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Kevin joins Laura’s house at the end of the same Sorting.',
      it: 'Kevin si unisce alla casa di Laura alla fine dello stesso Smistamento.',
    },
  },
  lauraHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses her house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'The Sorting Hat decides that Laura belongs in Hufflepuff.',
      it: 'Il Cappello Parlante decide che il posto di Laura è a Tassorosso.',
    },
  },
  lauraMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls her name', it: 'Insegnante che la chiama' },
    summary: {
      en: 'McGonagall calls Laura to the Sorting Hat in front of the whole school.',
      it: 'La McGranitt chiama Laura davanti al Cappello Parlante, sotto gli occhi di tutta la scuola.',
    },
  },
  // natalie-mcdonald
  natalieNick: {
    character: 'nearly-headless-nick',
    type: { en: 'Ghost who applauds her', it: 'Fantasma che la applaude' },
    summary: {
      en: 'Nick claps as Natalie comes to the Gryffindor table. He hopes that the new Gryffindors will be good enough.',
      it: 'Nick applaude quando Natalie arriva al tavolo di Grifondoro. Spera che i nuovi Grifondoro siano all’altezza.',
    },
  },
  natalieDennis: {
    character: 'dennis-creevey',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Dennis is sent to Gryffindor on the same evening as Natalie.',
      it: 'Dennis viene mandato a Grifondoro la stessa sera di Natalie.',
    },
  },
  natalieHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses her house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'The Sorting Hat sends Natalie to Gryffindor.',
      it: 'Il Cappello Parlante manda Natalie a Grifondoro.',
    },
  },
  natalieMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls her name', it: 'Insegnante che la chiama' },
    summary: {
      en: 'McGonagall calls Natalie to be Sorted. She is also the head of her new house.',
      it: 'La McGranitt chiama Natalie per lo Smistamento. È anche la direttrice della sua nuova casa.',
    },
  },
  // graham-pritchard
  grahamMalcolm: {
    character: 'malcolm-baddock',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Malcolm and Graham are both sent to Slytherin at the same Sorting.',
      it: 'Malcolm e Graham vengono mandati tutti e due a Serpeverde allo stesso Smistamento.',
    },
  },
  grahamHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'The Sorting Hat picks Slytherin for Graham.',
      it: 'Il Cappello Parlante sceglie Serpeverde per Graham.',
    },
  },
  grahamMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls his name', it: 'Insegnante che lo chiama' },
    summary: {
      en: 'Graham waits with the other new students until McGonagall calls him.',
      it: 'Graham aspetta con gli altri nuovi studenti finché la McGranitt non lo chiama.',
    },
  },
  // orla-quirke
  orlaStewart: {
    character: 'stewart-ackerley',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Stewart is a Ravenclaw too, and he starts at Hogwarts in the same year as Orla.',
      it: 'Anche Stewart è un Corvonero, e comincia Hogwarts nello stesso anno di Orla.',
    },
  },
  orlaHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses her house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'The Sorting Hat puts Orla in Ravenclaw.',
      it: 'Il Cappello Parlante mette Orla a Corvonero.',
    },
  },
  orlaMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls her name', it: 'Insegnante che la chiama' },
    summary: {
      en: 'McGonagall calls Orla when her turn comes to put on the Sorting Hat.',
      it: 'La McGranitt chiama Orla quando arriva il suo turno di mettersi il Cappello Parlante.',
    },
  },
  // kevin-whitby
  kevinHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that chooses his house',
      it: 'Cappello che sceglie la sua casa',
    },
    summary: {
      en: 'Kevin is the last one to put on the Sorting Hat. It sends him to Hufflepuff.',
      it: 'Kevin è l’ultimo a mettersi il Cappello Parlante. Viene mandato a Tassorosso.',
    },
  },
  kevinMcGonagall: {
    character: 'minerva-mcgonagall',
    type: { en: 'Teacher who calls his name', it: 'Insegnante che lo chiama' },
    summary: {
      en: 'Kevin’s is the last name on McGonagall’s list.',
      it: 'Quello di Kevin è l’ultimo nome sull’elenco della McGranitt.',
    },
  },
  kevinOwen: {
    character: 'owen-cauldwell',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studente smistato nella stessa casa',
    },
    summary: {
      en: 'Owen has already been sent to Hufflepuff when Kevin joins the same table.',
      it: 'Owen è già stato mandato a Tassorosso quando Kevin arriva allo stesso tavolo.',
    },
  },
  kevinLaura: {
    character: 'laura-madley',
    type: {
      en: 'Student sorted into the same house',
      it: 'Studentessa smistata nella stessa casa',
    },
    summary: {
      en: 'Laura is another of the new Hufflepuffs of that year.',
      it: 'Anche Laura è una dei nuovi Tassorosso di quell’anno.',
    },
  },
  // eloise-midgen
  eloiseHannah: {
    character: 'hannah-abbott',
    type: {
      en: 'Student who talks about her',
      it: 'Studentessa che parla di lei',
    },
    summary: {
      en: 'In a Herbology lesson Hannah tells how Eloise tried to get rid of her spots with a curse.',
      it: 'A lezione di Erbologia Hannah racconta che Eloise ha provato a togliersi i brufoli con una maledizione.',
    },
  },
  eloiseSprout: {
    character: 'professor-sprout',
    type: {
      en: 'Teacher who calls her silly',
      it: 'Insegnante che le dà della sciocca',
    },
    summary: {
      en: 'Sprout hears about the curse, and calls Eloise a silly girl.',
      it: 'La Sprite sente la storia della maledizione, e dice che Eloise è una sciocca.',
    },
  },
  eloisePomfrey: {
    character: 'madam-pomfrey',
    type: {
      en: 'Nurse who mends her nose',
      it: 'Infermiera che le aggiusta il naso',
    },
    summary: {
      en: 'The curse goes wrong, and Madam Pomfrey has to put Eloise’s nose back on.',
      it: 'La maledizione va storta, e Madama Chips deve riattaccare il naso a Eloise.',
    },
  },
  eloiseRonJoke: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who makes fun of her',
      it: 'Ragazzo che la prende in giro',
    },
    summary: {
      en: 'In the weeks before the Yule Ball, Ron makes fun of the way Eloise looks.',
      it: 'Nelle settimane prima del Ballo del Ceppo, Ron prende in giro Eloise per il suo aspetto.',
    },
  },
  eloiseRonBall: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who would not take her to the ball',
      it: 'Ragazzo che non la porterebbe al ballo',
    },
    summary: {
      en: 'Ron says that he would rather go to the Yule Ball alone than with Eloise, because of how she looks.',
      it: 'Ron dice che al Ballo del Ceppo preferirebbe andarci da solo piuttosto che con Eloise, per via del suo aspetto.',
    },
  },
  eloiseHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who stands up for her', it: 'Ragazza che la difende' },
    summary: {
      en: 'Hermione tells Ron that Eloise’s spots are much better, and that she is really nice.',
      it: 'Hermione dice a Ron che i brufoli di Eloise sono molto migliorati, e che lei è davvero simpatica.',
    },
  },
  // summers
  summersDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who draws the line',
      it: 'Preside che traccia la linea',
    },
    summary: {
      en: 'Dumbledore draws the Age Line around the goblet. Summers is too young, and the line stops him.',
      it: 'Silente traccia la Linea dell’Età intorno al calice. Summers è troppo giovane, e la linea lo ferma.',
    },
  },
  summersFawcett: {
    character: 'miss-fawcett',
    type: {
      en: 'Student who tries the same thing',
      it: 'Studentessa che prova la stessa cosa',
    },
    summary: {
      en: 'Fawcett, of Ravenclaw, also tries to make herself a little older. It works no better for her.',
      it: 'Anche Fawcett, di Corvonero, cerca di farsi un po’ più vecchia. Non le va meglio.',
    },
  },
  summersPomfrey: {
    character: 'madam-pomfrey',
    type: { en: 'Nurse who looks after him', it: 'Infermiera che lo cura' },
    summary: {
      en: 'Summers ends up in the hospital wing with a long white beard, and Madam Pomfrey takes care of it.',
      it: 'Summers finisce in infermeria con una lunga barba bianca, e se ne occupa Madama Chips.',
    },
  },
  summersFred: {
    character: 'fred-weasley',
    type: {
      en: 'Student who makes the same mistake',
      it: 'Studente che fa lo stesso errore',
    },
    summary: {
      en: 'Fred is under age too. Dumbledore sends him to the hospital wing, where Summers already is.',
      it: 'Anche Fred non ha l’età. Silente lo manda in infermeria, dove c’è già Summers.',
    },
  },
  summersGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Student who makes the same mistake',
      it: 'Studente che fa lo stesso errore',
    },
    summary: {
      en: 'George crosses the line with his twin. A long beard grows on him, as it did on Summers.',
      it: 'George supera la linea con il suo gemello. Gli cresce una lunga barba, come a Summers.',
    },
  },
  // violet
  violetFatLady: {
    character: 'fat-lady',
    type: {
      en: 'Friend she tells everything to',
      it: 'Amica a cui racconta tutto',
    },
    summary: {
      en: 'Violet leaves her own frame to visit the Fat Lady. She brings her the news of the four champions.',
      it: 'Violet lascia la sua cornice per andare dalla Signora Grassa. Le porta la notizia dei quattro campioni.',
    },
  },
  violetHarry: {
    character: 'harry-potter',
    type: {
      en: 'Champion she gossips about',
      it: 'Campione di cui spettegola',
    },
    summary: {
      en: 'Violet’s painting hangs in the room where the champions meet. She sees Harry come in as the fourth.',
      it: 'Il quadro di Violet è nella stanza in cui si riuniscono i campioni. Lei vede Harry entrare per quarto.',
    },
  },
  violetFatLadyChristmas: {
    character: 'fat-lady',
    type: { en: 'Friend she celebrates with', it: 'Amica con cui festeggia' },
    summary: {
      en: 'Violet tells the Fat Lady all the news. At Christmas the two of them drink too much together.',
      it: 'Violet racconta alla Signora Grassa tutte le novità. A Natale le due bevono troppo insieme.',
    },
  },
  // giant-squid
  squidFred: {
    character: 'fred-weasley',
    type: {
      en: 'Student who tickles it',
      it: 'Studente che le fa il solletico',
    },
    summary: {
      en: 'On a warm afternoon Fred tickles the squid’s tentacles in the shallow water. It does not mind.',
      it: 'In un pomeriggio caldo Fred fa il solletico ai tentacoli della piovra. Lei lo lascia fare.',
    },
  },
  squidGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Student who tickles it',
      it: 'Studente che le fa il solletico',
    },
    summary: {
      en: 'George plays with the squid at the edge of the lake, together with his twin.',
      it: 'George gioca con la piovra in riva al lago, insieme al suo gemello.',
    },
  },
  squidLee: {
    character: 'lee-jordan',
    type: {
      en: 'Student who tickles it',
      it: 'Studente che le fa il solletico',
    },
    summary: {
      en: 'Lee spends the afternoon by the lake with the Weasley twins and the squid.',
      it: 'Lee passa il pomeriggio al lago con i gemelli Weasley e la piovra.',
    },
  },
  squidDennis: {
    character: 'dennis-creevey',
    type: { en: 'Boy it is said to rescue', it: 'Ragazzo che avrebbe salvato' },
    summary: {
      en: 'Dennis falls into the lake, and something puts him back in his boat. His brother Colin thinks that it was the squid.',
      it: 'Dennis cade nel lago, e qualcosa lo rimette sulla barca. Suo fratello Colin pensa che sia stata la piovra.',
    },
  },
  squidHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who gives it some toast',
      it: 'Ragazzo che le dà del pane tostato',
    },
    summary: {
      en: 'Harry sits by the lake and throws a piece of toast to the squid. It takes it.',
      it: 'Harry è seduto in riva al lago e lancia alla piovra un pezzo di pane tostato. Lei lo prende.',
    },
  },
  squidKrum: {
    character: 'viktor-krum',
    type: {
      en: 'Champion who swims in its lake',
      it: 'Campione che nuota nel suo lago',
    },
    summary: {
      en: 'Krum goes swimming in the lake in winter. Ron hopes that the squid will catch him, but it leaves him alone.',
      it: 'Krum fa il bagno nel lago in pieno inverno. Ron spera che la piovra lo prenda, ma lei lo lascia in pace.',
    },
  },
  // padma-patil
  padmaParvati: {
    character: 'parvati-patil',
    type: { en: 'Twin sister', it: 'Sorella gemella' },
    summary: {
      en: 'Padma and Parvati are twins, and they are both students at Hogwarts.',
      it: 'Padma e Calì sono gemelle, e studiano tutte e due a Hogwarts.',
    },
  },
  padmaHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who needs a partner for Ron',
      it: 'Ragazzo che cerca una dama per Ron',
    },
    summary: {
      en: 'Harry has nobody to go to the Yule Ball with, and neither has Ron. He turns to the Patil sisters.',
      it: 'Harry non ha nessuno con cui andare al Ballo del Ceppo, e nemmeno Ron. Si rivolge alle sorelle Patil.',
    },
  },
  padmaRonDate: {
    character: 'ron-weasley',
    type: {
      en: 'Boy she agrees to go with',
      it: 'Ragazzo con cui accetta di andare',
    },
    summary: {
      en: 'Padma has not chosen Ron herself. Harry and Parvati arrange it, and she says yes.',
      it: 'Padma non ha scelto Ron di persona. Si mettono d’accordo Harry e Calì, e lei dice di sì.',
    },
  },
  padmaRonBall: {
    character: 'ron-weasley',
    type: {
      en: 'Partner at the Yule Ball',
      it: 'Cavaliere al Ballo del Ceppo',
    },
    summary: {
      en: 'Padma goes to the Yule Ball with Ron, while her sister goes with Harry.',
      it: 'Padma va al Ballo del Ceppo con Ron, mentre sua sorella ci va con Harry.',
    },
  },
  padmaRonLeft: {
    character: 'ron-weasley',
    type: {
      en: 'Partner who will not dance',
      it: 'Cavaliere che non vuole ballare',
    },
    summary: {
      en: 'At the Yule Ball Padma asks Ron if he is going to dance with her. He says no, and she leaves him there.',
      it: 'Al Ballo del Ceppo Padma chiede a Ron se ha intenzione di ballare con lei. Lui dice di no, e lei lo pianta lì.',
    },
  },
  padmaHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl Ron watches all evening',
      it: 'Ragazza che Ron guarda tutta la sera',
    },
    summary: {
      en: 'Hermione is at the ball with Krum. Ron is so cross about it that he takes no notice of Padma.',
      it: 'Hermione è al ballo con Krum. Ron è così arrabbiato che non bada a Padma.',
    },
  },
  // weird-sisters
  weirdSistersRumour: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster said to have booked them',
      it: 'Preside che li avrebbe ingaggiati',
    },
    summary: {
      en: 'There is a rumour at Hogwarts that Dumbledore has booked the Weird Sisters for the Yule Ball.',
      it: 'A Hogwarts gira voce che Silente abbia ingaggiato le Sorelle Stravagarie per il Ballo del Ceppo.',
    },
  },
  weirdSistersDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who books them', it: 'Preside che li ingaggia' },
    summary: {
      en: 'The rumour is true. Dumbledore brings the Weird Sisters to Hogwarts to play at the Yule Ball.',
      it: 'La voce era vera. Silente porta le Sorelle Stravagarie a Hogwarts per suonare al Ballo del Ceppo.',
    },
  },
  weirdSistersHarry: {
    character: 'harry-potter',
    type: {
      en: 'Champion who opens the dancing',
      it: 'Campione che apre le danze',
    },
    summary: {
      en: 'The band begins to play, and Harry has to open the dancing with the other champions.',
      it: 'Il gruppo comincia a suonare, e Harry deve aprire le danze con gli altri campioni.',
    },
  },
  weirdSistersParvati: {
    character: 'parvati-patil',
    type: {
      en: 'Girl who dances to their music',
      it: 'Ragazza che balla con la loro musica',
    },
    summary: {
      en: 'Parvati opens the dancing at the Yule Ball with Harry, while the Weird Sisters play.',
      it: 'Calì apre le danze al Ballo del Ceppo con Harry, mentre suonano le Sorelle Stravagarie.',
    },
  },
  // stebbins
  stebbinsFawcett: {
    character: 'miss-fawcett',
    type: {
      en: 'Girl he goes to the ball with',
      it: 'Ragazza con cui va al ballo',
    },
    summary: {
      en: 'Stebbins spends the Yule Ball with Fawcett. The two of them hide among the rose bushes.',
      it: 'Stebbins passa il Ballo del Ceppo con Fawcett. I due si nascondono tra i cespugli di rose.',
    },
  },
  stebbinsSnape: {
    character: 'severus-snape',
    type: { en: 'Teacher who catches him', it: 'Insegnante che lo sorprende' },
    summary: {
      en: 'Snape finds Stebbins in the garden with Fawcett. He takes ten points from each of them.',
      it: 'Piton trova Stebbins in giardino con Fawcett. Toglie dieci punti a ciascuno dei due.',
    },
  },
  // fridwulfa
  fridwulfaHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Son she leaves', it: 'Figlio che abbandona' },
    summary: {
      en: 'Fridwulfa goes away when Hagrid is very small. His father, a wizard, brings him up alone.',
      it: 'Fridwulfa se ne va quando Hagrid è molto piccolo. Lo cresce da solo il padre, che è un mago.',
    },
  },
  fridwulfaRita: {
    character: 'rita-skeeter',
    type: {
      en: 'Journalist who writes about her',
      it: 'Giornalista che scrive di lei',
    },
    summary: {
      en: 'Rita tells her readers that Hagrid’s mother is a giantess, and prints her name.',
      it: 'Rita racconta ai lettori che la madre di Hagrid è una gigantessa, e pubblica il suo nome.',
    },
  },
  // professor-grubbly-plank
  grubblyPlankHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Teacher she stands in for', it: 'Insegnante che sostituisce' },
    summary: {
      en: 'After Rita’s article Hagrid shuts himself in his hut. Professor Grubbly-Plank teaches his classes until he comes back.',
      it: 'Dopo l’articolo di Rita, Hagrid si chiude nella sua capanna. La professoressa Caporal fa lezione al suo posto finché lui non torna.',
    },
  },
  grubblyPlankParvati: {
    character: 'parvati-patil',
    type: {
      en: 'Student who likes her lesson',
      it: 'Studentessa a cui piace la sua lezione',
    },
    summary: {
      en: 'Parvati sees the unicorn and hopes that Professor Grubbly-Plank will stay.',
      it: 'Calì vede l’unicorno e spera che la professoressa Caporal rimanga.',
    },
  },
  grubblyPlankRon: {
    character: 'ron-weasley',
    type: {
      en: 'Student who asks who she is',
      it: 'Studente che le chiede chi è',
    },
    summary: {
      en: 'Ron expects to find Hagrid. He asks Professor Grubbly-Plank who she is, and where Hagrid has gone.',
      it: 'Ron si aspetta di trovare Hagrid. Chiede alla professoressa Caporal chi è lei, e dov’è finito Hagrid.',
    },
  },
  // florence
  florenceBertha: {
    character: 'bertha-jorkins',
    type: {
      en: 'Schoolmate who spies on her',
      it: 'Compagna di scuola che la spia',
    },
    summary: {
      en: 'Bertha sees Florence kissing a boy behind the greenhouses. She tells other people about it.',
      it: 'Bertha vede Florence baciare un ragazzo dietro le serre. Poi lo va a raccontare.',
    },
  },
  florenceDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who remembers the story',
      it: 'Preside che ricorda la storia',
    },
    summary: {
      en: 'Dumbledore remembers the young Bertha talking about Florence. He lets Harry see that memory.',
      it: 'Silente ricorda la giovane Bertha che parla di Florence. Mostra quel ricordo a Harry.',
    },
  },
  // mrs-diggory
  mrsDiggoryCedric: {
    character: 'cedric-diggory',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mrs Diggory comes to Hogwarts with her husband to see Cedric in the third task.',
      it: 'La signora Diggory va a Hogwarts con il marito per vedere Cedric nella terza prova.',
    },
  },
  mrsDiggoryAmos: {
    character: 'amos-diggory',
    type: { en: 'Husband she calms down', it: 'Marito che calma' },
    summary: {
      en: 'Amos is about to say something angry to Molly. His wife puts a hand on his arm, and he turns away.',
      it: 'Amos sta per rispondere male a Molly. La moglie gli mette una mano sul braccio, e lui lascia perdere.',
    },
  },
  mrsDiggoryMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Woman her husband argues with',
      it: 'Donna con cui litiga suo marito',
    },
    summary: {
      en: 'Molly defends Harry when Amos speaks sharply to him. Mrs Diggory keeps the peace.',
      it: 'Molly difende Harry quando Amos gli parla in modo sgarbato. La signora Diggory riporta la calma.',
    },
  },
  mrsDiggoryCedricLost: {
    character: 'cedric-diggory',
    type: { en: 'Son she loses', it: 'Figlio che perde' },
    summary: {
      en: 'Cedric dies on the night of the third task. His mother’s grief is too great for tears.',
      it: 'Cedric muore la notte della terza prova. Il dolore di sua madre è troppo grande per le lacrime.',
    },
  },
  mrsDiggoryHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who brings Cedric back',
      it: 'Ragazzo che riporta indietro Cedric',
    },
    summary: {
      en: 'Mrs Diggory thanks Harry for bringing her son’s body back. He offers her the prize money, and she refuses it.',
      it: 'La signora Diggory ringrazia Harry per aver riportato il corpo del figlio. Lui le offre il premio in denaro, e lei lo rifiuta.',
    },
  },
  mrsDiggoryAmosGrief: {
    character: 'amos-diggory',
    type: {
      en: 'Husband who mourns with her',
      it: 'Marito che piange con lei',
    },
    summary: {
      en: 'Amos and his wife visit Harry together after Cedric’s death. Amos cannot stop sobbing.',
      it: 'Amos e la moglie vanno insieme a trovare Harry dopo la morte di Cedric. Amos non smette di singhiozzare.',
    },
  },
  // apollyon-pringle
  pringleArthur: {
    character: 'arthur-weasley',
    type: { en: 'Student he punishes', it: 'Studente che punisce' },
    summary: {
      en: 'Pringle catches Arthur out of bed late at night. Arthur still has the marks of the punishment.',
      it: 'Pringle sorprende Arthur in giro a tarda notte. Arthur porta ancora i segni della punizione.',
    },
  },
  pringleMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Student who remembers him',
      it: 'Studentessa che si ricorda di lui',
    },
    summary: {
      en: 'Years later, on a visit to Hogwarts, Molly tells Harry and Bill Weasley about Pringle.',
      it: 'Anni dopo, durante una visita a Hogwarts, Molly racconta di Pringle a Harry e a Bill Weasley.',
    },
  },
  pringleFilch: {
    character: 'filch',
    type: {
      en: 'Caretaker who comes after him',
      it: 'Custode venuto dopo di lui',
    },
    summary: {
      en: 'Pringle is the caretaker when Arthur and Molly are at school. By Harry’s time the job is Filch’s.',
      it: 'Pringle è il custode quando Arthur e Molly vanno a scuola. Ai tempi di Harry il posto è di Gazza.',
    },
  },
  // ogg
  oggMolly: {
    character: 'molly-weasley',
    type: {
      en: 'Student who remembers him',
      it: 'Studentessa che si ricorda di lui',
    },
    summary: {
      en: 'Ogg is the gamekeeper when Molly is at school. She talks about him while she walks in the grounds with Harry.',
      it: 'Ogg è il guardiacaccia quando Molly va a scuola. Lei parla di lui mentre passeggia nel parco con Harry.',
    },
  },
  oggHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Gamekeeper who comes after him',
      it: 'Guardiacaccia venuto dopo di lui',
    },
    summary: {
      en: 'Ogg does at Hogwarts the work that later becomes Hagrid’s.',
      it: 'Ogg fa a Hogwarts il lavoro che poi passa a Hagrid.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletHogwartsLinks

export const gobletHogwartsRelationships = {
  'pigwidgeon': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        links.pigwidgeonRon,
        links.pigwidgeonGinny,
        links.pigwidgeonSirius,
        links.pigwidgeonErrol,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.pigwidgeonRon,
        links.pigwidgeonHarry,
        links.pigwidgeonGinny,
        links.pigwidgeonSirius,
        links.pigwidgeonErrol,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 85,
      value: [
        links.pigwidgeonRon,
        links.pigwidgeonSiriusFood,
        links.pigwidgeonHarry,
        links.pigwidgeonGinny,
        links.pigwidgeonErrol,
      ],
    },
  ],
  'winky': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.winkyCrouch, links.winkyHarry, links.winkyDobby],
    },
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [
        links.winkyCrouchSack,
        links.winkyHermione,
        links.winkyHarryWand,
        links.winkyDobby,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.winkyDobbyWork,
        links.winkyCrouchLoyal,
        links.winkyHermioneCampaign,
        links.winkyHarryWand,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.winkySon,
        links.winkyCrouchSecret,
        links.winkyMrsCrouch,
        links.winkyBertha,
        links.winkyDobbyWork,
      ],
    },
  ],
  'dennis-creevey': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.dennisColin,
        links.dennisSquid,
        links.dennisHarry,
        links.dennisHat,
      ],
    },
  ],
  'stewart-ackerley': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [links.stewartHat, links.stewartOrla, links.stewartMcGonagall],
    },
  ],
  'malcolm-baddock': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.malcolmDraco,
        links.malcolmFred,
        links.malcolmGeorge,
        links.malcolmHarry,
        links.malcolmGraham,
      ],
    },
  ],
  'eleanor-branstone': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.eleanorLaura,
        links.eleanorOwen,
        links.eleanorHat,
        links.eleanorMcGonagall,
      ],
    },
  ],
  'owen-cauldwell': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.owenHat,
        links.owenMcGonagall,
        links.owenEleanor,
        links.owenKevin,
      ],
    },
  ],
  'emma-dobbs': [
    { ...NOT_SHOWN, chapter: 69, value: [links.emmaMcGonagall, links.emmaHat] },
  ],
  'laura-madley': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.lauraEleanor,
        links.lauraKevin,
        links.lauraHat,
        links.lauraMcGonagall,
      ],
    },
  ],
  'natalie-mcdonald': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.natalieNick,
        links.natalieDennis,
        links.natalieHat,
        links.natalieMcGonagall,
      ],
    },
  ],
  'graham-pritchard': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [links.grahamMalcolm, links.grahamHat, links.grahamMcGonagall],
    },
  ],
  'orla-quirke': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [links.orlaStewart, links.orlaHat, links.orlaMcGonagall],
    },
  ],
  'kevin-whitby': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.kevinHat,
        links.kevinMcGonagall,
        links.kevinOwen,
        links.kevinLaura,
      ],
    },
  ],
  'eloise-midgen': [
    {
      ...NOT_SHOWN,
      chapter: 70,
      value: [links.eloiseHannah, links.eloiseSprout, links.eloisePomfrey],
    },
    { ...NOT_SHOWN, chapter: 79, film: 4, value: [links.eloiseRonJoke] },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.eloiseHermione,
        links.eloiseRonBall,
        links.eloiseHannah,
        links.eloisePomfrey,
        links.eloiseSprout,
      ],
    },
  ],
  'summers': [
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [
        links.summersDumbledore,
        links.summersFawcett,
        links.summersFred,
        links.summersGeorge,
        links.summersPomfrey,
      ],
    },
  ],
  'violet': [
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [links.violetFatLady, links.violetHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [links.violetFatLadyChristmas, links.violetHarry],
    },
  ],
  'giant-squid': [
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: [links.squidFred, links.squidGeorge, links.squidLee],
    },
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        links.squidDennis,
        links.squidFred,
        links.squidGeorge,
        links.squidLee,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.squidDennis,
        links.squidHarry,
        links.squidFred,
        links.squidGeorge,
        links.squidLee,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.squidDennis,
        links.squidHarry,
        links.squidKrum,
        links.squidFred,
        links.squidGeorge,
      ],
    },
  ],
  'padma-patil': [
    {
      ...NOT_SHOWN,
      chapter: 79,
      value: [links.padmaParvati, links.padmaHarry, links.padmaRonDate],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: [links.padmaRonBall, links.padmaParvati, links.padmaHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.padmaRonLeft,
        links.padmaParvati,
        links.padmaHarry,
        links.padmaHermione,
      ],
    },
  ],
  'weird-sisters': [
    { ...NOT_SHOWN, chapter: 79, value: [links.weirdSistersRumour] },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.weirdSistersDumbledore,
        links.weirdSistersHarry,
        links.weirdSistersParvati,
      ],
    },
  ],
  'stebbins': [
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [links.stebbinsFawcett, links.stebbinsSnape],
    },
  ],
  'fridwulfa': [
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [links.fridwulfaHagrid, links.fridwulfaRita],
    },
  ],
  'professor-grubbly-plank': [
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.grubblyPlankHagrid,
        links.grubblyPlankParvati,
        links.grubblyPlankRon,
      ],
    },
  ],
  'florence': [
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [links.florenceBertha, links.florenceDumbledore],
    },
  ],
  'mrs-diggory': [
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.mrsDiggoryCedric,
        links.mrsDiggoryAmos,
        links.mrsDiggoryMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.mrsDiggoryCedricLost,
        links.mrsDiggoryHarry,
        links.mrsDiggoryAmosGrief,
        links.mrsDiggoryMolly,
      ],
    },
  ],
  'apollyon-pringle': [
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [links.pringleArthur, links.pringleMolly, links.pringleFilch],
    },
  ],
  'ogg': [
    { ...NOT_SHOWN, chapter: 88, value: [links.oggMolly, links.oggHagrid] },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
