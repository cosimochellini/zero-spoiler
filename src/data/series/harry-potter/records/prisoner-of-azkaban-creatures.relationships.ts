import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the third story’s creatures and last characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const azkabanCreatureLinks = {
  // trevor
  trevorNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy he belongs to', it: 'Ragazzo a cui appartiene' },
    summary: {
      en: 'Trevor is Neville’s toad. On the train to Hogwarts he gets lost.',
      it: 'Oscar è il rospo di Neville. Sul treno per Hogwarts si perde.',
    },
  },
  trevorHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who looks for him', it: 'Ragazza che lo cerca' },
    summary: {
      en: 'Hermione goes along the train to help Neville find Trevor.',
      it: 'Hermione gira per il treno per aiutare Neville a trovare Oscar.',
    },
  },
  trevorSnape: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who tries a potion on him',
      it: 'Insegnante che prova su di lui una pozione',
    },
    summary: {
      en: 'Snape gives Trevor the potion Neville has made. It could poison him, but it only turns him into a tadpole.',
      it: 'Piton fa bere a Oscar la pozione preparata da Neville. Potrebbe avvelenarlo, invece lo trasforma solo in un girino.',
    },
  },
  trevorHermionePotion: {
    character: 'hermione-granger',
    type: { en: 'Girl who saves him', it: 'Ragazza che lo salva' },
    summary: {
      en: 'Hermione helps Neville to get his potion right, so Trevor comes to no harm.',
      it: 'Hermione aiuta Neville a preparare bene la pozione, e così a Oscar non succede niente di male.',
    },
  },
  // ripper
  ripperMarge: {
    character: 'aunt-marge',
    type: { en: 'Mistress', it: 'Padrona' },
    summary: {
      en: 'Ripper is Marge’s favourite. She takes him with her to Privet Drive and spoils him.',
      it: 'Squarta è il preferito di Marge. Lei lo porta con sé a Privet Drive e lo vizia.',
    },
  },
  ripperVernon: {
    character: 'vernon-dursley',
    type: { en: 'Man whose leg he bites', it: 'Uomo a cui morde la gamba' },
    summary: {
      en: 'Vernon tries to hold Marge down as she floats away, and Ripper bites his leg.',
      it: 'Vernon cerca di trattenere Marge che vola via, e Squarta gli morde la gamba.',
    },
  },
  ripperHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he once chased up a tree',
      it: 'Ragazzo che ha costretto a salire su un albero',
    },
    summary: {
      en: 'On an earlier visit Harry stepped on Ripper’s paw. The dog chased him up a tree, and Marge left him there until after midnight.',
      it: 'Durante una visita precedente Harry gli aveva pestato una zampa. Squarta lo ha inseguito fin su un albero, e Marge lo ha lasciato lì fin dopo mezzanotte.',
    },
  },
  ripperFubster: {
    character: 'colonel-fubster',
    type: {
      en: 'Neighbour he does not stay with',
      it: 'Vicino da cui non resta',
    },
    summary: {
      en: 'Marge leaves her other dogs with Colonel Fubster, but not Ripper, who pines without her.',
      it: 'Marge lascia gli altri cani al colonnello Fubster, ma non Squarta, che senza di lei si strugge.',
    },
  },
  // crookshanks
  crookshanksHermioneShop: {
    character: 'hermione-granger',
    type: { en: 'Girl who chooses him', it: 'Ragazza che lo sceglie' },
    summary: {
      en: 'Crookshanks has been in the shop for a long time, because nobody wants him. Hermione buys him.',
      it: 'Grattastinchi è nel negozio da molto tempo, perché nessuno lo vuole. Hermione lo compra.',
    },
  },
  crookshanksRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who complains about him',
      it: 'Ragazzo che si lamenta di lui',
    },
    summary: {
      en: 'From his first day with Hermione, Crookshanks goes after Ron’s rat. Ron complains to her.',
      it: 'Fin dal primo giorno con Hermione, Grattastinchi dà la caccia al topo di Ron. Ron se ne lamenta con lei.',
    },
  },
  crookshanksScabbers: {
    character: 'scabbers',
    type: { en: 'Rat he chases', it: 'Topo a cui dà la caccia' },
    summary: {
      en: 'Crookshanks goes for Scabbers as soon as he sees him.',
      it: 'Grattastinchi si lancia su Crosta appena lo vede.',
    },
  },
  crookshanksRonBlood: {
    character: 'ron-weasley',
    type: { en: 'Boy who accuses him', it: 'Ragazzo che lo accusa' },
    summary: {
      en: 'Scabbers disappears, and there is blood on Ron’s sheet. Ron accuses Crookshanks of eating his rat.',
      it: 'Crosta sparisce, e sul lenzuolo di Ron c’è del sangue. Ron accusa Grattastinchi di aver mangiato il suo topo.',
    },
  },
  crookshanksSiriusShield: {
    character: 'sirius-black',
    type: { en: 'Man he protects', it: 'Uomo che protegge' },
    summary: {
      en: 'In the Shrieking Shack Harry takes aim at Sirius with his wand. Crookshanks lies down on Sirius’s chest.',
      it: 'Nella Stamberga Strillante Harry punta la bacchetta contro Sirius. Grattastinchi si sdraia sul petto di Sirius.',
    },
  },
  crookshanksHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl he belongs to', it: 'Ragazza a cui appartiene' },
    summary: {
      en: 'Hermione takes Crookshanks to Hogwarts, and defends him when Ron complains about him.',
      it: 'Hermione porta Grattastinchi a Hogwarts, e lo difende quando Ron si lamenta di lui.',
    },
  },
  crookshanksPeter: {
    character: 'peter-pettigrew',
    type: { en: 'Man hidden in the rat', it: 'Uomo nascosto nel topo' },
    summary: {
      en: 'Crookshanks keeps chasing Ron’s rat. The rat is really Peter.',
      it: 'Grattastinchi continua a dare la caccia al topo di Ron. Il topo in realtà è Peter.',
    },
  },
  crookshanksSirius: {
    character: 'sirius-black',
    type: { en: 'Man he helps', it: 'Uomo che aiuta' },
    summary: {
      en: 'Crookshanks sees that the black dog is not a dog, and comes to trust him. He steals the passwords to Gryffindor Tower for Sirius.',
      it: 'Grattastinchi capisce che il cane nero non è un cane, e impara a fidarsi. Ruba per Sirius le parole d’ordine della Torre di Grifondoro.',
    },
  },
  crookshanksNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy he steals from', it: 'Ragazzo a cui ruba' },
    summary: {
      en: 'Neville writes down the passwords to Gryffindor Tower. Crookshanks takes the list and brings it to Sirius.',
      it: 'Neville scrive su un foglio le parole d’ordine della Torre di Grifondoro. Grattastinchi prende la lista e la porta a Sirius.',
    },
  },
  crookshanksSiriusBroom: {
    character: 'sirius-black',
    type: { en: 'Man he helps', it: 'Uomo che aiuta' },
    summary: {
      en: 'Crookshanks steals the passwords to Gryffindor Tower for Sirius. He also takes to the post Sirius’s order for Harry’s new broom.',
      it: 'Grattastinchi ruba per Sirius le parole d’ordine della Torre di Grifondoro. Porta anche alla posta l’ordine di Sirius per la nuova scopa di Harry.',
    },
  },
  crookshanksRonOwl: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who comes to trust him',
      it: 'Ragazzo che impara a fidarsi di lui',
    },
    summary: {
      en: 'All year Ron is angry with Crookshanks over his rat. In the end he lets him look over his new owl, to be sure it is a real one.',
      it: 'Per tutto l’anno Ron ce l’ha con Grattastinchi per via del topo. Alla fine gli fa esaminare il suo nuovo gufo, per essere certo che sia un vero gufo.',
    },
  },
  // dementors
  dementorsHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who faints near them',
      it: 'Ragazzo che sviene vicino a loro',
    },
    summary: {
      en: 'A Dementor comes into Harry’s compartment on the train, and Harry faints.',
      it: 'Un Dissennatore entra nello scompartimento di Harry sul treno, e Harry sviene.',
    },
  },
  dementorsSirius: {
    character: 'sirius-black',
    type: { en: 'Prisoner they look for', it: 'Prigioniero che cercano' },
    summary: {
      en: 'Sirius has escaped from Azkaban, which they guard. They search the train to Hogwarts for him.',
      it: 'Sirius è evaso da Azkaban, dove loro fanno la guardia. Lo cercano sul treno per Hogwarts.',
    },
  },
  dementorsLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Teacher who drives one away',
      it: 'Insegnante che ne scaccia uno',
    },
    summary: {
      en: 'On the train to Hogwarts, Lupin drives a Dementor away from Harry with a spell.',
      it: 'Sul treno per Hogwarts Lupin allontana un Dissennatore da Harry con un incantesimo.',
    },
  },
  dementorsDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who does not want them',
      it: 'Preside che non li vuole',
    },
    summary: {
      en: 'The Dementors are sent to guard Hogwarts because of Sirius. Dumbledore is not happy to have them there.',
      it: 'I Dissennatori vengono mandati a sorvegliare Hogwarts per via di Sirius. Silente non è contento di averli lì.',
    },
  },
  dementorsHarryFall: {
    character: 'harry-potter',
    type: {
      en: 'Boy who falls from his broom',
      it: 'Ragazzo che cade dalla scopa',
    },
    summary: {
      en: 'The Dementors come to the Quidditch match. Near them Harry hears his mother’s last moments, and he falls from his broom.',
      it: 'I Dissennatori arrivano alla partita di Quidditch. Vicino a loro Harry sente gli ultimi istanti di sua madre, e cade dalla scopa.',
    },
  },
  dementorsRosmerta: {
    character: 'madam-rosmerta',
    type: {
      en: 'Landlady whose customers they scare away',
      it: 'Proprietaria a cui spaventano i clienti',
    },
    summary: {
      en: 'The Dementors look for Sirius in Hogsmeade too. Madam Rosmerta complains that they frighten her customers.',
      it: 'I Dissennatori cercano Sirius anche a Hogsmeade. Madama Rosmerta si lamenta perché spaventano i clienti.',
    },
  },
  dementorsHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who has been their prisoner',
      it: 'Uomo che è stato loro prigioniero',
    },
    summary: {
      en: 'Hagrid tells Harry, Ron and Hermione how terrible his time in Azkaban with the Dementors was.',
      it: 'Hagrid racconta a Harry, Ron e Hermione quanto è stato terribile il tempo passato ad Azkaban con i Dissennatori.',
    },
  },
  dementorsHarryLessons: {
    character: 'harry-potter',
    type: {
      en: 'Boy who learns to fight them',
      it: 'Ragazzo che impara ad affrontarli',
    },
    summary: {
      en: 'After his fall Harry takes lessons with Lupin. He learns the Patronus Charm, which drives Dementors away.',
      it: 'Dopo la caduta Harry prende lezioni da Lupin. Impara l’Incanto Patronus, che allontana i Dissennatori.',
    },
  },
  dementorsSiriusKiss: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner they may destroy',
      it: 'Prigioniero che possono annientare',
    },
    summary: {
      en: 'The Ministry of Magic lets the Dementors give Sirius their Kiss when they find him. It sucks out a person’s soul.',
      it: 'Il Ministero della Magia permette ai Dissennatori di dare a Sirius il loro Bacio, quando lo troveranno. Il Bacio risucchia l’anima.',
    },
  },
  dementorsHarryWins: {
    character: 'harry-potter',
    type: {
      en: 'Boy who drives them all away',
      it: 'Ragazzo che li scaccia tutti',
    },
    summary: {
      en: 'By the lake the Dementors close in on Harry and Sirius. Harry goes back in time and drives them away with the Patronus Charm.',
      it: 'Vicino al lago i Dissennatori circondano Harry e Sirius. Harry torna indietro nel tempo e li scaccia con l’Incanto Patronus.',
    },
  },
  dementorsSiriusFree: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner who gets away from them',
      it: 'Prigioniero che riesce a sfuggire',
    },
    summary: {
      en: 'The Dementors nearly take Sirius’s soul. Harry saves him, and Sirius flies away before they can try again.',
      it: 'I Dissennatori stanno per prendere l’anima di Sirius. Harry lo salva, e Sirius vola via prima che possano riprovarci.',
    },
  },
  dementorsFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who sends them away',
      it: 'Ministro che li manda via',
    },
    summary: {
      en: 'The Dementors tried to take Harry’s soul. Fudge agrees to remove them from Hogwarts.',
      it: 'I Dissennatori hanno cercato di prendere l’anima di Harry. Caramell accetta di allontanarli da Hogwarts.',
    },
  },
  // buckbeak
  buckbeakHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher who shows him to his class',
      it: 'Insegnante che lo mostra alla classe',
    },
    summary: {
      en: 'At his first lesson, Hagrid shows the students how to approach Buckbeak.',
      it: 'Alla sua prima lezione Hagrid mostra agli studenti come avvicinarsi a Fierobecco.',
    },
  },
  buckbeakHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he lets ride him',
      it: 'Ragazzo da cui si lascia cavalcare',
    },
    summary: {
      en: 'Harry bows to Buckbeak, who bows back and takes him for a flight.',
      it: 'Harry si inchina a Fierobecco, che ricambia l’inchino e lo porta in volo.',
    },
  },
  buckbeakDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy he hurts', it: 'Ragazzo che ferisce' },
    summary: {
      en: 'Draco does not listen to Hagrid and insults Buckbeak, who strikes his arm.',
      it: 'Draco non ascolta Hagrid e insulta Fierobecco, che lo colpisce al braccio.',
    },
  },
  buckbeakHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who looks for a way to defend him',
      it: 'Ragazza che cerca come difenderlo',
    },
    summary: {
      en: 'Hermione helps Hagrid to prepare Buckbeak’s defence for the hearing.',
      it: 'Hermione aiuta Hagrid a preparare la difesa di Fierobecco per l’udienza.',
    },
  },
  buckbeakLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Man who wants him dead', it: 'Uomo che lo vuole morto' },
    summary: {
      en: 'Lucius is Draco’s father. He uses his influence to have Buckbeak sentenced to death.',
      it: 'Lucius è il padre di Draco. Usa la sua influenza per far condannare a morte Fierobecco.',
    },
  },
  buckbeakMacnair: {
    character: 'macnair',
    type: { en: 'Executioner sent for him', it: 'Boia mandato per lui' },
    summary: {
      en: 'Macnair comes to Hagrid’s hut with an axe. As they walk away, Harry, Ron and Hermione hear it fall.',
      it: 'Macnair arriva alla capanna di Hagrid con un’ascia. Mentre si allontanano, Harry, Ron e Hermione la sentono calare.',
    },
  },
  buckbeakHarrySaved: {
    character: 'harry-potter',
    type: { en: 'Boy who saves him', it: 'Ragazzo che lo salva' },
    summary: {
      en: 'Harry goes back in time and leads Buckbeak away before the execution. Then he flies on him to free Sirius.',
      it: 'Harry torna indietro nel tempo e porta via Fierobecco prima dell’esecuzione. Poi vola in groppa a lui per liberare Sirius.',
    },
  },
  buckbeakHermioneSaved: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who saves him with Harry',
      it: 'Ragazza che lo salva con Harry',
    },
    summary: {
      en: 'Hermione’s Time-Turner takes her and Harry back three hours, in time to save Buckbeak.',
      it: 'La Giratempo di Hermione riporta lei e Harry indietro di tre ore, in tempo per salvare Fierobecco.',
    },
  },
  buckbeakSirius: {
    character: 'sirius-black',
    type: { en: 'Man he escapes with', it: 'Uomo con cui fugge' },
    summary: {
      en: 'Sirius climbs on Buckbeak’s back, and the two fly away from Hogwarts.',
      it: 'Sirius sale in groppa a Fierobecco, e i due volano via da Hogwarts.',
    },
  },
  buckbeakMacnairLate: {
    character: 'macnair',
    type: {
      en: 'Executioner who does not find him',
      it: 'Boia che non lo trova',
    },
    summary: {
      en: 'Macnair comes to put Buckbeak to death, but Harry and Hermione have already taken him away.',
      it: 'Macnair viene per giustiziare Fierobecco, ma Harry e Hermione lo hanno già portato via.',
    },
  },
  buckbeakHagridGlad: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher who is happy for him',
      it: 'Insegnante felice per lui',
    },
    summary: {
      en: 'Hagrid thought that he was losing Buckbeak for ever. He is delighted that he got away.',
      it: 'Hagrid pensava di perdere Fierobecco per sempre. È felicissimo che sia riuscito a scappare.',
    },
  },
  // binky
  binkyLavender: {
    character: 'lavender-brown',
    type: { en: 'Girl he belonged to', it: 'Ragazza a cui apparteneva' },
    summary: {
      en: 'A letter from home tells Lavender that a fox has killed Binky. She is heartbroken.',
      it: 'Una lettera da casa dice a Lavanda che una volpe ha ucciso Binky. Lei è disperata.',
    },
  },
  binkyTrelawney: {
    character: 'sybill-trelawney',
    type: {
      en: 'Teacher whose warning Lavender remembers',
      it: 'Insegnante di cui Lavanda ricorda l’avvertimento',
    },
    summary: {
      en: 'Trelawney had told Lavender to fear 16 October. The news about Binky comes that day.',
      it: 'La Cooman aveva detto a Lavanda di temere il 16 ottobre. La notizia di Binky arriva quel giorno.',
    },
  },
  binkyHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who does not believe in the prediction',
      it: 'Ragazza che non crede alla profezia',
    },
    summary: {
      en: 'Hermione points out that Binky did not die on 16 October. Only the letter came that day.',
      it: 'Hermione fa notare che Binky non è morto il 16 ottobre. Quel giorno è arrivata solo la lettera.',
    },
  },
  // bilius
  biliusRon: {
    character: 'ron-weasley',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Ron says that his uncle Bilius saw the Grim, and died a day later.',
      it: 'Ron racconta che suo zio Bilius vide il Gramo, e morì il giorno dopo.',
    },
  },
  // peter-pettigrew
  peterSiriusStreet: {
    character: 'sirius-black',
    type: {
      en: 'School friend he confronts',
      it: 'Amico di scuola che affronta',
    },
    summary: {
      en: 'After the death of James and Lily, Peter goes after Sirius. Fudge says that Sirius killed him.',
      it: 'Dopo la morte di James e Lily, Peter va a cercare Sirius. Caramell dice che Sirius lo ha ucciso.',
    },
  },
  peterJames: {
    character: 'james-potter',
    type: { en: 'School friend he admires', it: 'Amico di scuola che ammira' },
    summary: {
      en: 'At Hogwarts Peter looks up to James and Sirius.',
      it: 'A Hogwarts Peter ammira James e Sirius.',
    },
  },
  peterMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who remembers him',
      it: 'Insegnante che si ricorda di lui',
    },
    summary: {
      en: 'McGonagall taught Peter at Hogwarts. She is sorry that she was often hard on him.',
      it: 'La McGranitt è stata insegnante di Peter a Hogwarts. Le dispiace di essere stata spesso dura con lui.',
    },
  },
  peterVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Peter tells Voldemort where James and Lily are hiding.',
      it: 'Peter rivela a Voldemort dove si nascondono James e Lily.',
    },
  },
  peterJamesBetrayed: {
    character: 'james-potter',
    type: { en: 'Friend he betrays', it: 'Amico che tradisce' },
    summary: {
      en: 'James trusts Peter, and dies because Peter gives him away to Voldemort.',
      it: 'James si fida di Peter, e muore perché Peter lo consegna a Voldemort.',
    },
  },
  peterSiriusBlamed: {
    character: 'sirius-black',
    type: {
      en: 'Friend he puts the blame on',
      it: 'Amico su cui fa ricadere la colpa',
    },
    summary: {
      en: 'Peter cuts off a finger and fakes his own death. Sirius spends twelve years in Azkaban in his place.',
      it: 'Peter si taglia un dito e si finge morto. Al suo posto Sirius passa dodici anni ad Azkaban.',
    },
  },
  peterRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy he lived with as a rat',
      it: 'Ragazzo con cui ha vissuto come topo',
    },
    summary: {
      en: 'For twelve years Peter hides in Ron’s family in the shape of a rat. Ron calls him Scabbers.',
      it: 'Per dodici anni Peter si nasconde nella famiglia di Ron sotto forma di topo. Ron lo chiama Crosta.',
    },
  },
  peterCrookshanks: {
    character: 'crookshanks',
    type: { en: 'Cat who sees through him', it: 'Gatto che lo smaschera' },
    summary: {
      en: 'Crookshanks understands that Scabbers is not a real rat, and keeps chasing him.',
      it: 'Grattastinchi capisce che Crosta non è un vero topo, e continua a dargli la caccia.',
    },
  },
  peterHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who spares him', it: 'Ragazzo che lo risparmia' },
    summary: {
      en: 'Harry does not let Sirius and Lupin kill Peter. That same night Peter turns back into a rat and escapes.',
      it: 'Harry non lascia che Sirius e Lupin uccidano Peter. Quella notte stessa Peter torna topo e scappa.',
    },
  },
  peterHarryDebt: {
    character: 'harry-potter',
    type: { en: 'Boy he owes his life to', it: 'Ragazzo a cui deve la vita' },
    summary: {
      en: 'Harry does not let Sirius and Lupin kill Peter, and Peter escapes. Dumbledore says that he is now in Harry’s debt.',
      it: 'Harry non lascia che Sirius e Lupin uccidano Peter, e Peter scappa. Silente dice che ora è in debito con Harry.',
    },
  },
} satisfies Record<string, Relationship>

const links = azkabanCreatureLinks

export const azkabanCreatureRelationships = {
  'trevor': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: [links.trevorNeville, links.trevorHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 42,
      value: [
        links.trevorNeville,
        links.trevorSnape,
        links.trevorHermionePotion,
      ],
    },
  ],
  'ripper': [
    {
      ...NOT_SHOWN,
      chapter: 37,
      film: 3,
      value: [links.ripperMarge, links.ripperVernon],
    },
    {
      ...NOT_SHOWN,
      chapter: 38,
      value: [
        links.ripperMarge,
        links.ripperHarry,
        links.ripperVernon,
        links.ripperFubster,
      ],
    },
  ],
  'crookshanks': [
    {
      ...NOT_SHOWN,
      chapter: 39,
      value: [
        links.crookshanksHermioneShop,
        links.crookshanksRon,
        links.crookshanksScabbers,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        links.crookshanksHermioneShop,
        links.crookshanksRonBlood,
        links.crookshanksScabbers,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 52,
      value: [
        links.crookshanksHermioneShop,
        links.crookshanksSiriusShield,
        links.crookshanksRonBlood,
        links.crookshanksScabbers,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      film: 3,
      value: [
        links.crookshanksHermione,
        links.crookshanksPeter,
        links.crookshanksRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 55,
      value: [
        links.crookshanksHermione,
        links.crookshanksSirius,
        links.crookshanksPeter,
        links.crookshanksNeville,
        links.crookshanksRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.crookshanksHermione,
        links.crookshanksSiriusBroom,
        links.crookshanksPeter,
        links.crookshanksNeville,
        links.crookshanksRonOwl,
      ],
    },
  ],
  'dementors': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      value: [
        links.dementorsHarry,
        links.dementorsSirius,
        links.dementorsLupin,
        links.dementorsDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [
        links.dementorsHarryFall,
        links.dementorsSirius,
        links.dementorsLupin,
        links.dementorsDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [
        links.dementorsHarryFall,
        links.dementorsSirius,
        links.dementorsLupin,
        links.dementorsDumbledore,
        links.dementorsRosmerta,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 46,
      value: [
        links.dementorsHarryFall,
        links.dementorsSirius,
        links.dementorsHagrid,
        links.dementorsDumbledore,
        links.dementorsRosmerta,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [
        links.dementorsHarryLessons,
        links.dementorsSiriusKiss,
        links.dementorsHagrid,
        links.dementorsDumbledore,
        links.dementorsRosmerta,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.dementorsHarryWins,
        links.dementorsSiriusFree,
        links.dementorsLupin,
        links.dementorsDumbledore,
        links.dementorsRosmerta,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.dementorsHarryWins,
        links.dementorsSiriusFree,
        links.dementorsFudge,
        links.dementorsDumbledore,
        links.dementorsHagrid,
      ],
    },
  ],
  'buckbeak': [
    {
      ...NOT_SHOWN,
      chapter: 41,
      value: [links.buckbeakHagrid, links.buckbeakHarry, links.buckbeakDraco],
    },
    {
      ...NOT_SHOWN,
      chapter: 46,
      value: [
        links.buckbeakHagrid,
        links.buckbeakHarry,
        links.buckbeakDraco,
        links.buckbeakHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.buckbeakHagrid,
        links.buckbeakLucius,
        links.buckbeakDraco,
        links.buckbeakHermione,
        links.buckbeakHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 51,
      value: [
        links.buckbeakMacnair,
        links.buckbeakHagrid,
        links.buckbeakLucius,
        links.buckbeakDraco,
        links.buckbeakHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      film: 3,
      value: [
        links.buckbeakHarrySaved,
        links.buckbeakSirius,
        links.buckbeakHermioneSaved,
        links.buckbeakHagrid,
        links.buckbeakMacnairLate,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.buckbeakHarrySaved,
        links.buckbeakSirius,
        links.buckbeakHermioneSaved,
        links.buckbeakHagridGlad,
        links.buckbeakDraco,
      ],
    },
  ],
  'binky': [
    {
      ...NOT_SHOWN,
      chapter: 43,
      value: [links.binkyLavender, links.binkyTrelawney, links.binkyHermione],
    },
  ],
  'bilius': [{ ...NOT_SHOWN, chapter: 41, value: [links.biliusRon] }],
  'peter-pettigrew': [
    {
      ...NOT_SHOWN,
      chapter: 45,
      value: [links.peterSiriusStreet, links.peterJames, links.peterMcGonagall],
    },
    {
      ...NOT_SHOWN,
      chapter: 54,
      value: [
        links.peterVoldemort,
        links.peterJamesBetrayed,
        links.peterSiriusBlamed,
        links.peterRon,
        links.peterCrookshanks,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 55,
      film: 3,
      value: [
        links.peterVoldemort,
        links.peterJamesBetrayed,
        links.peterSiriusBlamed,
        links.peterHarry,
        links.peterRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 57,
      value: [
        links.peterVoldemort,
        links.peterJamesBetrayed,
        links.peterSiriusBlamed,
        links.peterHarryDebt,
        links.peterRon,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
