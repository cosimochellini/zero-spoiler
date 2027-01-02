import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the families, shops and officials of the second story.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const wizardingWorldLinks = {
  // james-potter
  jamesLily: {
    character: 'lily-potter',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'James and Lily are Harry’s parents. Lord Voldemort kills them both.',
      it: 'James e Lily sono i genitori di Harry. Lord Voldemort li uccide entrambi.',
    },
  },
  jamesHarry: {
    character: 'harry-potter',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'James dies when Harry is a baby.',
      it: 'James muore quando Harry è molto piccolo.',
    },
  },
  jamesVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Wizard who kills him', it: 'Mago che lo uccide' },
    summary: {
      en: 'Voldemort kills both James and his wife.',
      it: 'Voldemort uccide sia James sia sua moglie.',
    },
  },
  // lily-potter
  lilyJames: {
    character: 'james-potter',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Lily and James are Harry’s parents. Lord Voldemort kills them both.',
      it: 'Lily e James sono i genitori di Harry. Lord Voldemort li uccide entrambi.',
    },
  },
  lilyHarry: {
    character: 'harry-potter',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Lily dies when Harry is a baby.',
      it: 'Lily muore quando Harry è molto piccolo.',
    },
  },
  lilyHarrySaved: {
    character: 'harry-potter',
    type: { en: 'Son she dies for', it: 'Figlio per cui muore' },
    summary: {
      en: 'Lily dies to save Harry, and her love goes on protecting him.',
      it: 'Lily muore per salvare Harry, e il suo amore continua a proteggerlo.',
    },
  },
  lilyPetunia: {
    character: 'petunia-dursley',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Petunia is Lily’s sister. Harry is left at her door.',
      it: 'Petunia è la sorella di Lily. Harry viene lasciato davanti alla sua porta.',
    },
  },
  lilyVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Wizard who kills her', it: 'Mago che la uccide' },
    summary: {
      en: 'Voldemort kills both Lily and her husband.',
      it: 'Voldemort uccide sia Lily sia suo marito.',
    },
  },
  // madam-malkin
  malkinHarry: {
    character: 'harry-potter',
    type: { en: 'Customer', it: 'Cliente' },
    summary: {
      en: 'Madam Malkin fits Harry for his first Hogwarts robes.',
      it: 'Madama McClan prende le misure a Harry per la sua prima divisa di Hogwarts.',
    },
  },
  // bill-weasley
  billRon: {
    character: 'ron-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Ron is Bill’s youngest brother.',
      it: 'Ron è il fratello più piccolo di Bill.',
    },
  },
  billCharlie: {
    character: 'charlie-weasley',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Bill and Charlie have both left Hogwarts when Ron starts there.',
      it: 'Bill e Charlie hanno già finito Hogwarts quando Ron comincia.',
    },
  },
  billGinny: {
    character: 'ginny-weasley',
    type: { en: 'Younger sister', it: 'Sorella minore' },
    summary: {
      en: 'Ginny is Bill’s only sister.',
      it: 'Ginny è l’unica sorella di Bill.',
    },
  },
  billMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Bill is the eldest of Molly’s seven children.',
      it: 'Bill è il maggiore dei sette figli di Molly.',
    },
  },
  billArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Bill is Arthur’s eldest child.',
      it: 'Bill è il primo figlio di Arthur.',
    },
  },
  // charlie-weasley
  charlieRon: {
    character: 'ron-weasley',
    type: { en: 'Younger brother', it: 'Fratello minore' },
    summary: {
      en: 'Ron is Charlie’s youngest brother.',
      it: 'Ron è il fratello più piccolo di Charlie.',
    },
  },
  charlieGinny: {
    character: 'ginny-weasley',
    type: { en: 'Younger sister', it: 'Sorella minore' },
    summary: {
      en: 'Ginny is the youngest of Charlie’s family.',
      it: 'Ginny è la più piccola della famiglia di Charlie.',
    },
  },
  charlieBill: {
    character: 'bill-weasley',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Bill and Charlie have both left Hogwarts when Ron starts there.',
      it: 'Bill e Charlie hanno già finito Hogwarts quando Ron comincia.',
    },
  },
  charlieHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Friend with a dragon', it: 'Amico con un drago' },
    summary: {
      en: 'Hagrid hides a baby dragon at Hogwarts. Charlie, who works with dragons, has it taken to Romania.',
      it: 'Hagrid nasconde un cucciolo di drago a Hogwarts. Charlie, che lavora con i draghi, lo fa portare in Romania.',
    },
  },
  charlieMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Charlie is the second of Molly’s seven children.',
      it: 'Charlie è il secondo dei sette figli di Molly.',
    },
  },
  charlieArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Charlie is Arthur’s second child.',
      it: 'Charlie è il secondo figlio di Arthur.',
    },
  },
  // mr-granger
  mrGrangerWife: {
    character: 'mrs-granger',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Mr and Mrs Granger are both Muggles. Their daughter is a witch.',
      it: 'Il signore e la signora Granger sono entrambi Babbani. La loro figlia è una strega.',
    },
  },
  mrGrangerHermione: {
    character: 'hermione-granger',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Hermione is the daughter of two Muggles.',
      it: 'Hermione è figlia di due Babbani.',
    },
  },
  mrGrangerArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wizard who is glad to meet him',
      it: 'Mago felice di conoscerlo',
    },
    summary: {
      en: 'Arthur meets the Grangers in Diagon Alley, and is delighted because they are Muggles.',
      it: 'Arthur incontra i Granger a Diagon Alley, ed è entusiasta perché sono Babbani.',
    },
  },
  // mrs-granger
  mrsGrangerHusband: {
    character: 'mr-granger',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mr and Mrs Granger are both Muggles. Their daughter is a witch.',
      it: 'Il signore e la signora Granger sono entrambi Babbani. La loro figlia è una strega.',
    },
  },
  mrsGrangerHermione: {
    character: 'hermione-granger',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Hermione is the daughter of two Muggles.',
      it: 'Hermione è figlia di due Babbani.',
    },
  },
  mrsGrangerArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wizard who is glad to meet her',
      it: 'Mago felice di conoscerla',
    },
    summary: {
      en: 'Arthur meets the Grangers in Diagon Alley, and is delighted because they are Muggles.',
      it: 'Arthur incontra i Granger a Diagon Alley, ed è entusiasta perché sono Babbani.',
    },
  },
  // cornelius-fudge
  fudgeDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he turns to for advice',
      it: 'Preside a cui chiede consigli',
    },
    summary: {
      en: 'Hagrid tells Harry that Fudge writes to Dumbledore every day to ask for advice.',
      it: 'Hagrid racconta a Harry che Caramell scrive ogni giorno a Silente per chiedergli consiglio.',
    },
  },
  fudgeHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he takes to prison', it: 'Uomo che porta in prigione' },
    summary: {
      en: 'After the attacks at Hogwarts, Fudge comes to take Hagrid to Azkaban, the wizards’ prison.',
      it: 'Dopo le aggressioni a Hogwarts, Caramell viene a prendere Hagrid per portarlo ad Azkaban, la prigione dei maghi.',
    },
  },
  fudgeHagridFreed: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man he wrongly sends to prison',
      it: 'Uomo che manda in prigione a torto',
    },
    summary: {
      en: 'Fudge has Hagrid taken to Azkaban for the attacks at Hogwarts. Hagrid goes free once the truth is known.',
      it: 'Caramell fa portare Hagrid ad Azkaban per le aggressioni a Hogwarts. Hagrid torna libero quando si scopre la verità.',
    },
  },
  fudgeDumbledoreHagrid: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who defends Hagrid',
      it: 'Preside che difende Hagrid',
    },
    summary: {
      en: 'Dumbledore tells Fudge that he trusts Hagrid completely, but Fudge takes Hagrid away all the same.',
      it: 'Silente dice a Caramell che si fida completamente di Hagrid, ma Caramell lo porta via lo stesso.',
    },
  },
  fudgeLucius: {
    character: 'lucius-malfoy',
    type: {
      en: 'School governor who joins him',
      it: 'Membro del consiglio che lo raggiunge',
    },
    summary: {
      en: 'Lucius comes to Hagrid’s hut the same evening, with the order that suspends Dumbledore.',
      it: 'Lucius arriva alla capanna di Hagrid la stessa sera, con l’ordine che sospende Silente.',
    },
  },
  // mr-mason
  mrMasonWife: {
    character: 'mrs-mason',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Mr and Mrs Mason go to dinner at the Dursleys’ together.',
      it: 'Il signore e la signora Mason vanno insieme a cena dai Dursley.',
    },
  },
  mrMasonVernon: {
    character: 'vernon-dursley',
    type: { en: 'Man who invites him', it: 'Uomo che lo invita' },
    summary: {
      en: 'Vernon invites Mr Mason to dinner because he hopes to do business with him.',
      it: 'Vernon invita a cena il signor Mason perché spera di fare affari con lui.',
    },
  },
  mrMasonVernonRuined: {
    character: 'vernon-dursley',
    type: { en: 'Man who invites him', it: 'Uomo che lo invita' },
    summary: {
      en: 'Vernon invites Mr Mason to dinner because he hopes to do business with him. Dobby ruins the evening.',
      it: 'Vernon invita a cena il signor Mason perché spera di fare affari con lui. Dobby rovina la serata.',
    },
  },
  // mrs-mason
  mrsMasonHusband: {
    character: 'mr-mason',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mr and Mrs Mason go to dinner at the Dursleys’ together.',
      it: 'Il signore e la signora Mason vanno insieme a cena dai Dursley.',
    },
  },
  mrsMasonVernon: {
    character: 'vernon-dursley',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'Vernon has Mrs Mason and her husband to dinner.',
      it: 'Vernon ha a cena la signora Mason e suo marito.',
    },
  },
  // mafalda-hopkirk
  mafaldaHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she warns', it: 'Ragazzo che ammonisce' },
    summary: {
      en: 'Mafalda Hopkirk writes to Harry that he must not do magic outside school. The spell was not his.',
      it: 'Mafalda Hopkirk scrive a Harry che non deve fare magie fuori dalla scuola. L’incantesimo non era suo.',
    },
  },
  mafaldaDobby: {
    character: 'dobby',
    type: {
      en: 'House-elf behind the spell',
      it: 'Elfo domestico dietro l’incantesimo',
    },
    summary: {
      en: 'Dobby does the magic in the Dursleys’ kitchen for which Mafalda Hopkirk warns Harry.',
      it: 'È Dobby a fare, nella cucina dei Dursley, la magia per cui Mafalda Hopkirk ammonisce Harry.',
    },
  },
  // molly-weasley
  mollyArthur: {
    character: 'arthur-weasley',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Molly and Arthur live at the Burrow with their children.',
      it: 'Molly e Arthur vivono alla Tana con i figli.',
    },
  },
  mollyRon: {
    character: 'ron-weasley',
    type: { en: 'Son she scolds', it: 'Figlio che sgrida' },
    summary: {
      en: 'Molly scolds Ron and the twins for taking their father’s flying car to fetch Harry.',
      it: 'Molly sgrida Ron e i gemelli perché hanno preso l’auto volante del padre per andare da Harry.',
    },
  },
  mollyRonHowler: {
    character: 'ron-weasley',
    type: {
      en: 'Son she shouts at by letter',
      it: 'Figlio che sgrida per lettera',
    },
    summary: {
      en: 'Ron flies to Hogwarts in his father’s car. Molly sends him a Howler, a letter that shouts at him in front of everyone.',
      it: 'Ron vola fino a Hogwarts con l’auto del padre. Molly gli manda una Strillettera, una lettera che gli urla contro davanti a tutti.',
    },
  },
  mollyFred: {
    character: 'fred-weasley',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Fred is one of the three who take the flying car to fetch Harry.',
      it: 'Fred è uno dei tre che prendono l’auto volante per andare da Harry.',
    },
  },
  mollyGinny: {
    character: 'ginny-weasley',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Ginny is the youngest of Molly’s children, and the only girl.',
      it: 'Ginny è la più piccola dei figli di Molly, e l’unica femmina.',
    },
  },
  mollyHarry: {
    character: 'harry-potter',
    type: { en: 'Friend of her son', it: 'Amico di suo figlio' },
    summary: {
      en: 'Molly welcomes Harry to the Burrow, where he spends the end of the summer.',
      it: 'Molly accoglie Harry alla Tana, dove lui passa la fine dell’estate.',
    },
  },
  // arthur-weasley
  arthurMolly: {
    character: 'molly-weasley',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Arthur has put a spell on a car to make it fly. Molly is angry when their sons take it.',
      it: 'Arthur ha incantato un’auto per farla volare. Molly si arrabbia quando i figli la prendono.',
    },
  },
  arthurRon: {
    character: 'ron-weasley',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Ron and the twins borrow Arthur’s flying car to fetch Harry.',
      it: 'Ron e i gemelli prendono in prestito l’auto volante di Arthur per andare da Harry.',
    },
  },
  arthurGinny: {
    character: 'ginny-weasley',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Ginny is the youngest of Arthur’s children.',
      it: 'Ginny è la più piccola dei figli di Arthur.',
    },
  },
  arthurHarry: {
    character: 'harry-potter',
    type: {
      en: 'Guest he asks about Muggles',
      it: 'Ospite a cui chiede dei Babbani',
    },
    summary: {
      en: 'Arthur is happy to meet Harry and asks him about the things Muggles use.',
      it: 'Arthur è felice di conoscere Harry e gli fa domande sulle cose che usano i Babbani.',
    },
  },
  arthurPerkins: {
    character: 'perkins',
    type: { en: 'Colleague', it: 'Collega' },
    summary: {
      en: 'Arthur and Perkins work in the same office at the Ministry of Magic.',
      it: 'Arthur e Perkins lavorano nello stesso ufficio al Ministero della Magia.',
    },
  },
  arthurLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Arthur and Lucius quarrel in a bookshop in Diagon Alley. Lucius mocks him for being poor and for his liking for Muggles.',
      it: 'Arthur e Lucius litigano in una libreria di Diagon Alley. Lucius lo deride perché è povero e perché ama i Babbani.',
    },
  },
  // lucius-malfoy
  luciusDraco: {
    character: 'draco-malfoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Draco is Lucius’s son, and is at Hogwarts in Harry’s year.',
      it: 'Draco è il figlio di Lucius e frequenta Hogwarts nello stesso anno di Harry.',
    },
  },
  luciusArthur: {
    character: 'arthur-weasley',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Lucius insults Arthur in a bookshop in Diagon Alley, because he is poor and likes Muggles.',
      it: 'Lucius insulta Arthur in una libreria di Diagon Alley, perché è povero e ama i Babbani.',
    },
  },
  luciusBorgin: {
    character: 'mr-borgin',
    type: { en: 'Shopkeeper he sells to', it: 'Negoziante a cui vende' },
    summary: {
      en: 'Lucius sells Mr Borgin some objects he does not want the Ministry of Magic to find in his house.',
      it: 'Lucius vende al signor Sinister degli oggetti che non vuole far trovare in casa sua al Ministero della Magia.',
    },
  },
  luciusDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he has suspended',
      it: 'Preside che fa sospendere',
    },
    summary: {
      en: 'Lucius brings Dumbledore the order of the school governors that suspends him.',
      it: 'Lucius porta a Silente l’ordine del consiglio della scuola che lo sospende.',
    },
  },
  luciusDumbledoreBack: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he fails to remove',
      it: 'Preside che non riesce a cacciare',
    },
    summary: {
      en: 'Lucius brings Dumbledore the order that suspends him, but Dumbledore comes back as headmaster.',
      it: 'Lucius porta a Silente l’ordine che lo sospende, ma Silente torna a fare il preside.',
    },
  },
  luciusDobby: {
    character: 'dobby',
    type: { en: 'House-elf he loses', it: 'Elfo domestico che perde' },
    summary: {
      en: 'Dobby is Lucius’s servant. Harry tricks Lucius into giving him a sock, and that sets Dobby free.',
      it: 'Dobby è il servo di Lucius. Harry fa in modo che Lucius gli dia un calzino, e così Dobby è libero.',
    },
  },
  luciusGinny: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl he slips the diary to',
      it: 'Ragazza a cui rifila il diario',
    },
    summary: {
      en: 'Lucius hid Tom Riddle’s diary among Ginny’s school things, in the bookshop in Diagon Alley.',
      it: 'Lucius ha nascosto il diario di Tom Riddle tra le cose di scuola di Ginny, nella libreria di Diagon Alley.',
    },
  },
  // perkins
  perkinsArthur: {
    character: 'arthur-weasley',
    type: { en: 'Colleague', it: 'Collega' },
    summary: {
      en: 'Perkins works with Arthur in the office that deals with enchanted Muggle objects.',
      it: 'Perkins lavora con Arthur nell’ufficio che si occupa degli oggetti Babbani incantati.',
    },
  },
  // mundungus-fletcher
  mundungusArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Wizard he attacks from behind',
      it: 'Mago che cerca di colpire alle spalle',
    },
    summary: {
      en: 'Arthur is out on a raid for the Ministry of Magic. When he turns his back, Mundungus tries to put a hex on him.',
      it: 'Arthur sta facendo una perquisizione per il Ministero della Magia. Quando gli volta le spalle, Mundungus cerca di lanciargli una fattura.',
    },
  },
  // mr-borgin
  borginLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Customer he flatters', it: 'Cliente che adula' },
    summary: {
      en: 'Mr Borgin is all politeness while Lucius is in the shop, and mutters against him as soon as he has left.',
      it: 'Il signor Sinister è tutto complimenti finché Lucius è nel negozio, e borbotta contro di lui appena esce.',
    },
  },
  borginDraco: {
    character: 'draco-malfoy',
    type: { en: 'Customer’s son', it: 'Figlio del cliente' },
    summary: {
      en: 'Draco asks about the Hand of Glory, and Mr Borgin praises him for his taste.',
      it: 'Draco chiede della Mano della Gloria, e il signor Sinister si complimenta per il suo gusto.',
    },
  },
  // gladys-gudgeon
  gladysLockhart: {
    character: 'gilderoy-lockhart',
    type: { en: 'Writer she admires', it: 'Scrittore che ammira' },
    summary: {
      en: 'Gladys Gudgeon is a great admirer of Lockhart. During a detention Harry helps him answer her letter.',
      it: 'Gladys Gudgeon è una grande ammiratrice di Allock. Durante una punizione Harry lo aiuta a rispondere alla sua lettera.',
    },
  },
  // veronica-smethley
  veronicaLockhart: {
    character: 'gilderoy-lockhart',
    type: { en: 'Writer she admires', it: 'Scrittore che ammira' },
    summary: {
      en: 'Veronica Smethley writes to Lockhart. During a detention Harry has to write her address on his reply.',
      it: 'Veronica Smethley scrive ad Allock. Durante una punizione Harry deve scrivere l’indirizzo di lei sulla risposta.',
    },
  },
  // gilderoy-lockhart
  lockhartHarry: {
    character: 'harry-potter',
    type: { en: 'Famous boy he poses with', it: 'Ragazzo famoso con cui posa' },
    summary: {
      en: 'At a book signing in Diagon Alley, Lockhart makes Harry pose with him for a newspaper photograph.',
      it: 'Mentre firma i suoi libri a Diagon Alley, Allock fa posare Harry con lui per la foto di un giornale.',
    },
  },
  lockhartHarryFraud: {
    character: 'harry-potter',
    type: {
      en: 'Boy he tries to silence',
      it: 'Ragazzo che cerca di far tacere',
    },
    summary: {
      en: 'Lockhart admits to Harry and Ron that other people did the deeds in his books. Then he tries to wipe the boys’ memories.',
      it: 'Allock ammette con Harry e Ron che le imprese dei suoi libri le hanno compiute altri. Poi cerca di cancellare la memoria ai due ragazzi.',
    },
  },
  lockhartRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy whose wand he takes',
      it: 'Ragazzo a cui prende la bacchetta',
    },
    summary: {
      en: 'Lockhart takes Ron’s broken wand to cast a Memory Charm. The spell hits Lockhart himself, and he forgets who he is.',
      it: 'Allock prende la bacchetta rotta di Ron per lanciare un Incantesimo di Memoria. L’incantesimo colpisce lui, che dimentica chi è.',
    },
  },
  lockhartSnape: {
    character: 'severus-snape',
    type: { en: 'Teacher who disarms him', it: 'Insegnante che lo disarma' },
    summary: {
      en: 'At the Duelling Club, Snape knocks Lockhart down with a single spell.',
      it: 'Al Club dei Duellanti Piton butta a terra Allock con un solo incantesimo.',
    },
  },
  lockhartRonSpell: {
    character: 'ron-weasley',
    type: {
      en: 'Boy whose wand he takes',
      it: 'Ragazzo a cui prende la bacchetta',
    },
    summary: {
      en: 'Lockhart takes Ron’s broken wand to cast a Memory Charm on the boys, but the spell backfires on him.',
      it: 'Allock prende la bacchetta rotta di Ron per lanciare un Incantesimo di Memoria sui ragazzi, ma l’incantesimo gli si ritorce contro.',
    },
  },
  // dobby
  dobbyHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he warns', it: 'Ragazzo che mette in guardia' },
    summary: {
      en: 'Dobby comes to Harry’s room to tell him not to go back to Hogwarts. He has been keeping his friends’ letters from him.',
      it: 'Dobby va nella camera di Harry per dirgli di non tornare a Hogwarts. Ha tenuto per sé le lettere dei suoi amici.',
    },
  },
  dobbyHarryBludger: {
    character: 'harry-potter',
    type: {
      en: 'Boy he wants to send home',
      it: 'Ragazzo che vuole rimandare a casa',
    },
    summary: {
      en: 'Dobby closes the way to the school train, then bewitches a Bludger to hurt Harry, so that he will leave Hogwarts.',
      it: 'Dobby chiude il passaggio per il treno della scuola, poi strega un Bolide perché ferisca Harry, così che lasci Hogwarts.',
    },
  },
  dobbyHarryFree: {
    character: 'harry-potter',
    type: { en: 'Boy who sets him free', it: 'Ragazzo che lo libera' },
    summary: {
      en: 'All year Dobby tries to keep Harry away from Hogwarts to protect him. In the end Harry tricks Dobby’s master into setting him free.',
      it: 'Per tutto l’anno Dobby cerca di tenere Harry lontano da Hogwarts per proteggerlo. Alla fine Harry fa in modo che il padrone di Dobby lo liberi.',
    },
  },
  dobbyLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Master he leaves', it: 'Padrone che lascia' },
    summary: {
      en: 'Lucius gives Dobby a sock without knowing it, so Dobby is free. When Lucius tries to attack Harry, Dobby stops him.',
      it: 'Lucius dà a Dobby un calzino senza saperlo, e così Dobby è libero. Quando Lucius cerca di aggredire Harry, Dobby lo ferma.',
    },
  },
} satisfies Record<string, Relationship>

const links = wizardingWorldLinks

export const wizardingWorldRelationships = {
  'james-potter': [
    {
      episode: 1,
      chapter: 1,
      film: 1,
      value: [links.jamesLily, links.jamesHarry, links.jamesVoldemort],
    },
  ],
  'lily-potter': [
    {
      episode: 1,
      chapter: 1,
      value: [
        links.lilyJames,
        links.lilyHarry,
        links.lilyPetunia,
        links.lilyVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: [
        links.lilyJames,
        links.lilyHarrySaved,
        links.lilyPetunia,
        links.lilyVoldemort,
      ],
    },
  ],
  'madam-malkin': [{ ...NOT_SHOWN, chapter: 5, value: [links.malkinHarry] }],
  'bill-weasley': [
    {
      episode: 2,
      chapter: 6,
      value: [links.billCharlie, links.billRon, links.billGinny],
    },
    {
      ...NOT_SHOWN,
      chapter: 21,
      value: [
        links.billMolly,
        links.billArthur,
        links.billCharlie,
        links.billRon,
        links.billGinny,
      ],
    },
  ],
  'charlie-weasley': [
    {
      episode: 2,
      chapter: 6,
      film: 1,
      value: [links.charlieRon, links.charlieGinny],
    },
    {
      ...NOT_SHOWN,
      chapter: 14,
      value: [
        links.charlieBill,
        links.charlieRon,
        links.charlieGinny,
        links.charlieHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 21,
      value: [
        links.charlieMolly,
        links.charlieArthur,
        links.charlieBill,
        links.charlieRon,
        links.charlieHagrid,
      ],
    },
  ],
  'mr-granger': [
    {
      episode: 2,
      chapter: 21,
      source: 'episode',
      value: [links.mrGrangerWife, links.mrGrangerHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 21,
      film: 2,
      value: [
        links.mrGrangerWife,
        links.mrGrangerHermione,
        links.mrGrangerArthur,
      ],
    },
  ],
  'mrs-granger': [
    {
      episode: 2,
      chapter: 21,
      source: 'episode',
      value: [links.mrsGrangerHusband, links.mrsGrangerHermione],
    },
    {
      ...NOT_SHOWN,
      chapter: 21,
      film: 2,
      value: [
        links.mrsGrangerHusband,
        links.mrsGrangerHermione,
        links.mrsGrangerArthur,
      ],
    },
  ],
  'cornelius-fudge': [
    { ...NOT_SHOWN, chapter: 5, value: [links.fudgeDumbledore] },
    {
      ...NOT_SHOWN,
      chapter: 31,
      value: [
        links.fudgeHagrid,
        links.fudgeDumbledoreHagrid,
        links.fudgeLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        links.fudgeHagridFreed,
        links.fudgeDumbledoreHagrid,
        links.fudgeLucius,
      ],
    },
  ],
  'mr-mason': [
    {
      ...NOT_SHOWN,
      chapter: 18,
      value: [links.mrMasonWife, links.mrMasonVernon],
    },
    {
      ...NOT_SHOWN,
      chapter: 19,
      film: 2,
      value: [links.mrMasonWife, links.mrMasonVernonRuined],
    },
  ],
  'mrs-mason': [
    {
      ...NOT_SHOWN,
      chapter: 18,
      film: 2,
      value: [links.mrsMasonHusband, links.mrsMasonVernon],
    },
  ],
  'mafalda-hopkirk': [
    {
      ...NOT_SHOWN,
      chapter: 19,
      value: [links.mafaldaHarry, links.mafaldaDobby],
    },
  ],
  'molly-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      value: [
        links.mollyArthur,
        links.mollyRon,
        links.mollyGinny,
        links.mollyHarry,
        links.mollyFred,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 23,
      film: 2,
      value: [
        links.mollyArthur,
        links.mollyRonHowler,
        links.mollyGinny,
        links.mollyHarry,
        links.mollyFred,
      ],
    },
  ],
  'arthur-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      value: [
        links.arthurMolly,
        links.arthurRon,
        links.arthurGinny,
        links.arthurHarry,
        links.arthurPerkins,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 21,
      film: 2,
      value: [
        links.arthurMolly,
        links.arthurRon,
        links.arthurGinny,
        links.arthurHarry,
        links.arthurLucius,
      ],
    },
  ],
  'lucius-malfoy': [
    { ...NOT_SHOWN, chapter: 20, value: [links.luciusDraco] },
    {
      ...NOT_SHOWN,
      chapter: 21,
      value: [links.luciusDraco, links.luciusArthur, links.luciusBorgin],
    },
    {
      ...NOT_SHOWN,
      chapter: 31,
      value: [
        links.luciusDraco,
        links.luciusArthur,
        links.luciusBorgin,
        links.luciusDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        links.luciusDraco,
        links.luciusArthur,
        links.luciusDumbledoreBack,
        links.luciusDobby,
        links.luciusGinny,
      ],
    },
  ],
  'perkins': [{ ...NOT_SHOWN, chapter: 20, value: [links.perkinsArthur] }],
  'mundungus-fletcher': [
    { ...NOT_SHOWN, chapter: 20, value: [links.mundungusArthur] },
  ],
  'mr-borgin': [
    {
      ...NOT_SHOWN,
      chapter: 21,
      value: [links.borginLucius, links.borginDraco],
    },
  ],
  'gladys-gudgeon': [
    { ...NOT_SHOWN, chapter: 24, value: [links.gladysLockhart] },
  ],
  'veronica-smethley': [
    { ...NOT_SHOWN, chapter: 24, value: [links.veronicaLockhart] },
  ],
  'gilderoy-lockhart': [
    { ...NOT_SHOWN, chapter: 21, value: [links.lockhartHarry] },
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [links.lockhartHarry, links.lockhartSnape],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      value: [
        links.lockhartHarryFraud,
        links.lockhartRonSpell,
        links.lockhartSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [links.lockhartHarryFraud, links.lockhartRon, links.lockhartSnape],
    },
  ],
  'dobby': [
    { ...NOT_SHOWN, chapter: 19, value: [links.dobbyHarry] },
    { ...NOT_SHOWN, chapter: 27, value: [links.dobbyHarryBludger] },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [links.dobbyHarryFree, links.dobbyLucius],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
