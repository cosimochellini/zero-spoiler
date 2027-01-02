import type { Relationship, Timeline } from '~/data/types'

import { philosophersStoneLinks as first } from './philosophers-stone.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the second story adds to the cards of the first story’s characters. Each
 * entry follows the first story’s own, and carries the cards that still hold.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const returningLinks = {
  // albus-dumbledore
  dumbledoreFawkes: {
    character: 'fawkes',
    type: { en: 'His phoenix', it: 'La sua fenice' },
    summary: {
      en: 'Dumbledore keeps Fawkes in his office.',
      it: 'Silente tiene Fanny nel suo ufficio.',
    },
  },
  dumbledoreHarryHeir: {
    character: 'harry-potter',
    type: { en: 'Pupil he believes', it: 'Allievo a cui crede' },
    summary: {
      en: 'Many at Hogwarts think that Harry is behind the attacks. Dumbledore tells him that he does not.',
      it: 'In molti a Hogwarts pensano che dietro le aggressioni ci sia Harry. Silente gli dice che lui non lo pensa.',
    },
  },
  dumbledoreLucius: {
    character: 'lucius-malfoy',
    type: {
      en: 'Governor who has him suspended',
      it: 'Membro del consiglio che lo fa sospendere',
    },
    summary: {
      en: 'Lucius brings Dumbledore the order that suspends him.',
      it: 'Lucius porta a Silente l’ordine che lo sospende.',
    },
  },
  dumbledoreHagridDefend: {
    character: 'rubeus-hagrid',
    type: { en: 'Man he defends', it: 'Uomo che difende' },
    summary: {
      en: 'Dumbledore tells the Minister for Magic that he trusts Hagrid completely.',
      it: 'Silente dice al Ministro della Magia che si fida completamente di Hagrid.',
    },
  },
  dumbledoreHarryChoice: {
    character: 'harry-potter',
    type: { en: 'Pupil he reassures', it: 'Allievo che rassicura' },
    summary: {
      en: 'Harry fears that he belongs in Slytherin. Dumbledore tells him that our choices show who we are, more than our abilities.',
      it: 'Harry teme che il suo posto sia a Serpeverde. Silente gli dice che sono le nostre scelte a mostrare chi siamo, più delle nostre capacità.',
    },
  },
  dumbledoreLuciusBack: {
    character: 'lucius-malfoy',
    type: {
      en: 'Governor who wanted him gone',
      it: 'Membro del consiglio che lo voleva fuori',
    },
    summary: {
      en: 'Lucius has Dumbledore suspended, but Dumbledore comes back as headmaster.',
      it: 'Lucius fa sospendere Silente, ma Silente torna a fare il preside.',
    },
  },
  // minerva-mcgonagall
  mcgonagallHarryCar: {
    character: 'harry-potter',
    type: { en: 'Pupil she punishes', it: 'Allievo che punisce' },
    summary: {
      en: 'Harry and Ron fly to school in a car, and McGonagall gives them both a detention.',
      it: 'Harry e Ron arrivano a scuola su un’auto volante, e la McGranitt mette in punizione tutti e due.',
    },
  },
  mcgonagallRon: {
    character: 'ron-weasley',
    type: { en: 'Pupil she punishes', it: 'Allievo che punisce' },
    summary: {
      en: 'McGonagall gives Ron a detention, and his family gets a letter about the flying car.',
      it: 'La McGranitt mette in punizione Ron, e la sua famiglia riceve una lettera sull’auto volante.',
    },
  },
  mcgonagallHermionePetrified: {
    character: 'hermione-granger',
    type: { en: 'Pupil who is attacked', it: 'Allieva che viene aggredita' },
    summary: {
      en: 'McGonagall takes Harry and Ron to the hospital wing, to see Hermione petrified.',
      it: 'La McGranitt accompagna Harry e Ron in infermeria, dove c’è Hermione pietrificata.',
    },
  },
  // rubeus-hagrid
  hagridRiddle: {
    character: 'tom-riddle',
    type: { en: 'Student who accuses him', it: 'Studente che lo accusa' },
    summary: {
      en: 'In a memory fifty years old, Riddle accuses Hagrid of opening the Chamber of Secrets.',
      it: 'In un ricordo di cinquant’anni fa, Riddle accusa Hagrid di aver aperto la Camera dei Segreti.',
    },
  },
  hagridFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who takes him away',
      it: 'Ministro che lo porta via',
    },
    summary: {
      en: 'Fudge takes Hagrid to Azkaban because of the attacks at Hogwarts.',
      it: 'Caramell porta Hagrid ad Azkaban per via delle aggressioni a Hogwarts.',
    },
  },
  hagridAragog: {
    character: 'aragog',
    type: { en: 'Spider he raised', it: 'Ragno che ha cresciuto' },
    summary: {
      en: 'Hagrid kept Aragog hidden at Hogwarts when he was a student. Aragog tells Harry and Ron that Hagrid is innocent.',
      it: 'Hagrid teneva Aragog nascosto a Hogwarts quando era studente. Aragog dice a Harry e Ron che Hagrid è innocente.',
    },
  },
  hagridRiddleFramed: {
    character: 'tom-riddle',
    type: { en: 'Student who framed him', it: 'Studente che lo ha incastrato' },
    summary: {
      en: 'Riddle opened the Chamber of Secrets and let Hagrid take the blame.',
      it: 'Riddle ha aperto la Camera dei Segreti e ha fatto ricadere la colpa su Hagrid.',
    },
  },
  hagridFudgeFree: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who locks him up by mistake',
      it: 'Ministro che lo arresta per errore',
    },
    summary: {
      en: 'Fudge has Hagrid taken to Azkaban. He comes back to Hogwarts at the end of the year.',
      it: 'Caramell fa portare Hagrid ad Azkaban. Hagrid torna a Hogwarts alla fine dell’anno.',
    },
  },
  // harry-potter
  harryDobby: {
    character: 'dobby',
    type: {
      en: 'House-elf who warns him',
      it: 'Elfo domestico che lo avverte',
    },
    summary: {
      en: 'Dobby tells Harry that he is in danger if he goes back to Hogwarts. He has been keeping his friends’ letters from him.',
      it: 'Dobby dice a Harry che se torna a Hogwarts sarà in pericolo. Ha tenuto per sé le lettere dei suoi amici.',
    },
  },
  harryDobbyBludger: {
    character: 'dobby',
    type: {
      en: 'House-elf who wants him to leave',
      it: 'Elfo domestico che vuole mandarlo via',
    },
    summary: {
      en: 'Dobby stops Harry from getting on the school train, then sends a Bludger after him, so that he will go home and be safe.',
      it: 'Dobby impedisce a Harry di prendere il treno della scuola, poi gli manda contro un Bolide, perché torni a casa e sia al sicuro.',
    },
  },
  harryDobbyFree: {
    character: 'dobby',
    type: { en: 'House-elf he sets free', it: 'Elfo domestico che libera' },
    summary: {
      en: 'Harry tricks Lucius Malfoy into giving Dobby a sock, and Dobby is no longer his servant.',
      it: 'Harry fa in modo che Lucius Malfoy dia un calzino a Dobby, che così non è più il suo servo.',
    },
  },
  harryLockhart: {
    character: 'gilderoy-lockhart',
    type: {
      en: 'Writer who uses his fame',
      it: 'Scrittore che sfrutta la sua fama',
    },
    summary: {
      en: 'Lockhart makes Harry pose with him for a newspaper photograph.',
      it: 'Allock fa posare Harry con lui per la foto di un giornale.',
    },
  },
  harryRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy from the diary', it: 'Ragazzo del diario' },
    summary: {
      en: 'Harry finds Riddle’s old diary. When he writes in it, Riddle answers.',
      it: 'Harry trova il vecchio diario di Riddle. Quando ci scrive, Riddle gli risponde.',
    },
  },
  harryRiddleVoldemort: {
    character: 'tom-riddle',
    type: { en: 'Enemy from the diary', it: 'Nemico del diario' },
    summary: {
      en: 'Riddle tells Harry that he is Lord Voldemort at sixteen, and tries to kill him. Harry destroys the diary.',
      it: 'Riddle rivela a Harry di essere Lord Voldemort a sedici anni, e cerca di ucciderlo. Harry distrugge il diario.',
    },
  },
  harryRonChamber: {
    character: 'ron-weasley',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Ron goes with Harry to look for Ginny under the school, until a rockfall in the tunnel separates them.',
      it: 'Ron va con Harry a cercare Ginny sotto la scuola, finché una frana nella galleria li separa.',
    },
  },
  harryHermioneChamber: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who finds the answer',
      it: 'Amica che trova la risposta',
    },
    summary: {
      en: 'Hermione finds out what the monster is before it petrifies her. Harry reads it on the page in her hand.',
      it: 'Hermione scopre cos’è il mostro prima di essere pietrificata. Harry lo legge sulla pagina che lei ha in mano.',
    },
  },
  harryDumbledoreChoice: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who reassures him',
      it: 'Preside che lo rassicura',
    },
    summary: {
      en: 'Dumbledore tells Harry that our choices show who we are, more than our abilities.',
      it: 'Silente dice a Harry che sono le nostre scelte a mostrare chi siamo, più delle nostre capacità.',
    },
  },
  // lord-voldemort
  voldemortRiddle: {
    character: 'tom-riddle',
    type: { en: 'Himself at sixteen', it: 'Lui stesso a sedici anni' },
    summary: {
      en: 'Lord Voldemort’s real name is Tom Riddle. He left a memory of himself in a diary.',
      it: 'Il vero nome di Lord Voldemort è Tom Riddle. Ha lasciato un ricordo di sé in un diario.',
    },
  },
  voldemortSlytherin: {
    character: 'salazar-slytherin',
    type: { en: 'Ancestor', it: 'Antenato' },
    summary: {
      en: 'Voldemort is the heir of Slytherin who opens the Chamber of Secrets.',
      it: 'Voldemort è l’erede di Serpeverde che apre la Camera dei Segreti.',
    },
  },
  // vernon-dursley
  vernonMason: {
    character: 'mr-mason',
    type: {
      en: 'Client he invites to dinner',
      it: 'Cliente che invita a cena',
    },
    summary: {
      en: 'Vernon invites Mr Mason to dinner because he hopes to do business with him.',
      it: 'Vernon invita a cena il signor Mason perché spera di fare affari con lui.',
    },
  },
  vernonHarryBars: {
    character: 'harry-potter',
    type: { en: 'Nephew he locks in', it: 'Nipote che tiene sotto chiave' },
    summary: {
      en: 'Vernon locks Harry in his room, with bars on the window, so that he cannot go back to Hogwarts.',
      it: 'Vernon chiude Harry in camera, con le sbarre alla finestra, perché non torni a Hogwarts.',
    },
  },
  // ron-weasley
  ronMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Molly scolds Ron and the twins for taking the flying car to fetch Harry.',
      it: 'Molly sgrida Ron e i gemelli perché hanno preso l’auto volante per andare da Harry.',
    },
  },
  ronMollyHowler: {
    character: 'molly-weasley',
    type: {
      en: 'Mother who sends him a Howler',
      it: 'Madre che gli manda una Strillettera',
    },
    summary: {
      en: 'Molly’s letter shouts at Ron in front of the whole school, because he flew to Hogwarts in the car.',
      it: 'La lettera di Molly sgrida Ron davanti a tutta la scuola, perché è volato fino a Hogwarts con l’auto.',
    },
  },
  ronArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Arthur works at the Ministry of Magic, and put a spell on the car that Ron borrows.',
      it: 'Arthur lavora al Ministero della Magia, e ha incantato l’auto che Ron prende in prestito.',
    },
  },
  ronDracoSlugs: {
    character: 'draco-malfoy',
    type: { en: 'Boy he tries to curse', it: 'Ragazzo che cerca di colpire' },
    summary: {
      en: 'Draco insults Hermione. Ron tries to curse him, but his broken wand makes the spell hit Ron instead.',
      it: 'Draco insulta Hermione. Ron cerca di colpirlo, ma la sua bacchetta rotta gli ritorce contro l’incantesimo.',
    },
  },
  ronGinnyTaken: {
    character: 'ginny-weasley',
    type: { en: 'Sister he goes to save', it: 'Sorella che va a salvare' },
    summary: {
      en: 'Ginny is taken into the Chamber of Secrets, and Ron goes down with Harry to look for her.',
      it: 'Ginny viene portata nella Camera dei Segreti, e Ron scende con Harry a cercarla.',
    },
  },
  ronHarryChamber: {
    character: 'harry-potter',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Ron and his brothers free Harry from the Dursleys with a flying car. At the end of the year the two go to look for Ginny together.',
      it: 'Ron e i suoi fratelli liberano Harry dai Dursley con un’auto volante. Alla fine dell’anno i due vanno insieme a cercare Ginny.',
    },
  },
  // hermione-granger
  hermioneFather: {
    character: 'mr-granger',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Hermione’s father is a Muggle.',
      it: 'Il padre di Hermione è un Babbano.',
    },
  },
  hermioneMother: {
    character: 'mrs-granger',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Hermione’s mother is a Muggle.',
      it: 'La madre di Hermione è una Babbana.',
    },
  },
  hermioneDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy who insults her', it: 'Ragazzo che la insulta' },
    summary: {
      en: 'Draco calls Hermione a Mudblood, an insult for those who have Muggle parents.',
      it: 'Draco chiama Hermione Mezzosangue, un insulto per chi ha genitori Babbani.',
    },
  },
  hermioneMonster: {
    character: 'chamber-monster',
    type: { en: 'Monster that petrifies her', it: 'Mostro che la pietrifica' },
    summary: {
      en: 'Hermione works out that the monster is a Basilisk. She looks at it only in a mirror, so she does not die.',
      it: 'Hermione capisce che il mostro è un Basilisco. Lo guarda solo in uno specchio, e per questo non muore.',
    },
  },
  hermioneHarryPotion: {
    character: 'harry-potter',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Hermione makes a potion for Harry and Ron, so that they can find out if Draco is the heir of Slytherin.',
      it: 'Hermione prepara una pozione per Harry e Ron, perché possano scoprire se Draco è l’erede di Serpeverde.',
    },
  },
  // draco-malfoy
  dracoLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Draco’s father is a rich wizard. As a governor of Hogwarts, he has Dumbledore suspended.',
      it: 'Il padre di Draco è un mago ricco. Come membro del consiglio di Hogwarts, fa sospendere Silente.',
    },
  },
  dracoLuciusRich: {
    character: 'lucius-malfoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Draco’s father is a rich wizard.',
      it: 'Il padre di Draco è un mago ricco.',
    },
  },
  dracoHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl he insults', it: 'Ragazza che insulta' },
    summary: {
      en: 'Draco insults Hermione because her parents are Muggles.',
      it: 'Draco insulta Hermione perché i suoi genitori sono Babbani.',
    },
  },
  dracoHarrySeeker: {
    character: 'harry-potter',
    type: { en: 'Rival Seeker', it: 'Cercatore rivale' },
    summary: {
      en: 'Draco becomes Slytherin’s Seeker. Harry is Gryffindor’s.',
      it: 'Draco diventa il Cercatore di Serpeverde. Harry è quello di Grifondoro.',
    },
  },
  // crabbe
  crabbeRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who takes his place',
      it: 'Ragazzo che prende il suo posto',
    },
    summary: {
      en: 'At Christmas Ron uses a potion to take on Crabbe’s looks and question Draco.',
      it: 'A Natale Ron prende l’aspetto di Tiger con una pozione per fare domande a Draco.',
    },
  },
  // goyle
  goyleHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who takes his place',
      it: 'Ragazzo che prende il suo posto',
    },
    summary: {
      en: 'At Christmas Harry uses a potion to take on Goyle’s looks and question Draco.',
      it: 'A Natale Harry prende l’aspetto di Goyle con una pozione per fare domande a Draco.',
    },
  },
  // percy-weasley
  percyMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Percy is one of Molly’s older sons.',
      it: 'Percy è uno dei figli più grandi di Molly.',
    },
  },
  percyArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Percy’s father works at the Ministry of Magic.',
      it: 'Il padre di Percy lavora al Ministero della Magia.',
    },
  },
  percyPenelope: {
    character: 'penelope-clearwater',
    type: { en: 'Girlfriend', it: 'Ragazza' },
    summary: {
      en: 'At first Percy and Penelope keep their love a secret, until Ginny finds out.',
      it: 'All’inizio Percy e Penelope tengono segreto il loro amore, finché Ginny non li scopre.',
    },
  },
  // fred-weasley
  fredMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Molly scolds Fred for taking the flying car to fetch Harry.',
      it: 'Molly sgrida Fred perché ha preso l’auto volante per andare da Harry.',
    },
  },
  fredArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'The flying car that the twins borrow is Arthur’s.',
      it: 'L’auto volante che i gemelli prendono in prestito è di Arthur.',
    },
  },
  fredHarryCar: {
    character: 'harry-potter',
    type: { en: 'Friend he rescues', it: 'Amico che libera' },
    summary: {
      en: 'Fred, George and Ron fly to the Dursleys’ house and get Harry out of his room.',
      it: 'Fred, George e Ron volano fino a casa dei Dursley e fanno uscire Harry dalla sua camera.',
    },
  },
  // george-weasley
  georgeMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Molly scolds George for taking the flying car to fetch Harry.',
      it: 'Molly sgrida George perché ha preso l’auto volante per andare da Harry.',
    },
  },
  georgeArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'The flying car that the twins borrow is Arthur’s.',
      it: 'L’auto volante che i gemelli prendono in prestito è di Arthur.',
    },
  },
  georgeHarryCar: {
    character: 'harry-potter',
    type: { en: 'Friend he rescues', it: 'Amico che libera' },
    summary: {
      en: 'George, Fred and Ron fly to the Dursleys’ house and get Harry out of his room.',
      it: 'George, Fred e Ron volano fino a casa dei Dursley e fanno uscire Harry dalla sua camera.',
    },
  },
  // ginny-weasley
  ginnyMolly: {
    character: 'molly-weasley',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Ginny is the youngest of Molly’s children, and the only girl.',
      it: 'Ginny è la più piccola dei figli di Molly, e l’unica femmina.',
    },
  },
  ginnyArthur: {
    character: 'arthur-weasley',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Ginny’s father works at the Ministry of Magic.',
      it: 'Il padre di Ginny lavora al Ministero della Magia.',
    },
  },
  ginnyHarryShy: {
    character: 'harry-potter',
    type: {
      en: 'Guest she is shy with',
      it: 'Ospite che la mette in imbarazzo',
    },
    summary: {
      en: 'Harry comes to stay at the Burrow, and Ginny is too shy to talk to him.',
      it: 'Harry va a stare alla Tana, e Ginny è troppo timida per parlargli.',
    },
  },
  ginnyHarrySaved: {
    character: 'harry-potter',
    type: { en: 'Boy who saves her', it: 'Ragazzo che la salva' },
    summary: {
      en: 'Ginny is taken into the Chamber of Secrets, and Harry brings her back.',
      it: 'Ginny viene portata nella Camera dei Segreti, e Harry la riporta indietro.',
    },
  },
  ginnyRiddle: {
    character: 'tom-riddle',
    type: { en: 'Boy in the diary', it: 'Ragazzo del diario' },
    summary: {
      en: 'Ginny writes to Riddle in his diary and trusts him. He uses her to open the Chamber of Secrets.',
      it: 'Ginny scrive a Riddle nel suo diario e si fida di lui. Lui la usa per aprire la Camera dei Segreti.',
    },
  },
  ginnyLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Man who gives her the diary', it: 'Uomo che le dà il diario' },
    summary: {
      en: 'Lucius hides Tom Riddle’s diary among Ginny’s school things.',
      it: 'Lucius nasconde il diario di Tom Riddle tra le cose di scuola di Ginny.',
    },
  },
  // severus-snape
  snapeLockhart: {
    character: 'gilderoy-lockhart',
    type: { en: 'Colleague he disarms', it: 'Collega che disarma' },
    summary: {
      en: 'Snape knocks Lockhart down in front of the whole Duelling Club.',
      it: 'Piton butta a terra Allock davanti a tutto il Club dei Duellanti.',
    },
  },
  // filch
  filchNorrisPetrified: {
    character: 'mrs-norris',
    type: { en: 'His cat', it: 'La sua gatta' },
    summary: {
      en: 'Mrs Norris is found petrified on the night of Hallowe’en, and Filch is in despair.',
      it: 'Mrs Purr viene trovata pietrificata la sera di Halloween, e Gazza è disperato.',
    },
  },
  filchHarryBlame: {
    character: 'harry-potter',
    type: { en: 'Pupil he blames', it: 'Allievo a cui dà la colpa' },
    summary: {
      en: 'Filch finds Harry beside the petrified Mrs Norris, and accuses him.',
      it: 'Gazza trova Harry accanto a Mrs Purr pietrificata, e lo accusa.',
    },
  },
  // peeves
  peevesMyrtle: {
    character: 'moaning-myrtle',
    type: { en: 'Ghost he teases', it: 'Fantasma che prende in giro' },
    summary: {
      en: 'Peeves makes fun of Myrtle at Nick’s party, until she runs away in tears.',
      it: 'Pix prende in giro Mirtilla alla festa di Nick, finché lei non scappa in lacrime.',
    },
  },
  peevesHarryAttack: {
    character: 'harry-potter',
    type: { en: 'Pupil he gives away', it: 'Allievo che denuncia' },
    summary: {
      en: 'Peeves sees Harry beside the petrified Justin and Nick, and shouts it to the whole school.',
      it: 'Pix vede Harry accanto a Justin e Nick pietrificati, e lo urla a tutta la scuola.',
    },
  },
} satisfies Record<string, Relationship>

const links = returningLinks

export const returningRelationships = {
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 29,
      value: [
        links.dumbledoreHarryHeir,
        first.dumbledoreMcgonagallDeputy,
        first.dumbledoreHagrid,
        first.dumbledoreNeville,
        links.dumbledoreFawkes,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 31,
      value: [
        links.dumbledoreHarryHeir,
        first.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagridDefend,
        links.dumbledoreLucius,
        links.dumbledoreFawkes,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        links.dumbledoreHarryChoice,
        first.dumbledoreMcgonagallDeputy,
        links.dumbledoreHagridDefend,
        links.dumbledoreLuciusBack,
        links.dumbledoreFawkes,
      ],
    },
  ],
  'minerva-mcgonagall': [
    {
      ...NOT_SHOWN,
      chapter: 22,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryCar,
        links.mcgonagallRon,
        first.mcgonagallHermioneDetention,
        first.mcgonagallDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 31,
      film: 2,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryCar,
        links.mcgonagallRon,
        links.mcgonagallHermionePetrified,
      ],
    },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 30,
      value: [
        first.hagridHarryFriend,
        first.hagridRon,
        first.hagridHermioneDragon,
        first.hagridDumbledore,
        links.hagridRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 31,
      value: [
        first.hagridHarryFriend,
        first.hagridRon,
        first.hagridDumbledore,
        links.hagridRiddle,
        links.hagridFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 32,
      value: [
        first.hagridHarryFriend,
        first.hagridDumbledore,
        links.hagridRiddle,
        links.hagridFudge,
        links.hagridAragog,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        first.hagridHarryFriend,
        first.hagridDumbledore,
        links.hagridRiddleFramed,
        links.hagridFudgeFree,
        links.hagridAragog,
      ],
    },
  ],
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 19,
      value: [
        first.harryRonChess,
        first.harryHermioneTroll,
        first.harryDumbledore,
        first.harryVoldemortStone,
        links.harryDobby,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 21,
      value: [
        first.harryRonChess,
        first.harryHermioneTroll,
        first.harryVoldemortStone,
        links.harryDobby,
        links.harryLockhart,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 27,
      value: [
        first.harryRonChess,
        first.harryHermioneTroll,
        first.harryVoldemortStone,
        links.harryDobbyBludger,
        links.harryLockhart,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 30,
      value: [
        first.harryRonChess,
        first.harryHermioneTroll,
        first.harryVoldemortStone,
        links.harryDobbyBludger,
        links.harryRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      value: [
        links.harryRonChamber,
        links.harryHermioneChamber,
        first.harryVoldemortStone,
        links.harryDobbyBludger,
        links.harryRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      value: [
        links.harryRonChamber,
        links.harryHermioneChamber,
        first.harryDumbledore,
        links.harryDobbyBludger,
        links.harryRiddleVoldemort,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        links.harryRonChamber,
        links.harryHermioneChamber,
        links.harryDumbledoreChoice,
        links.harryDobbyFree,
        links.harryRiddleVoldemort,
      ],
    },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 34,
      film: 2,
      value: [
        first.voldemortHarryStone,
        links.voldemortRiddle,
        first.voldemortQuirrell,
        links.voldemortSlytherin,
        first.voldemortFirenze,
      ],
    },
  ],
  'vernon-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 18,
      value: [
        first.vernonPetunia,
        first.vernonDudley,
        first.vernonHarryLetters,
        first.vernonHagrid,
        links.vernonMason,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 19,
      film: 2,
      value: [
        first.vernonPetunia,
        first.vernonDudley,
        links.vernonHarryBars,
        links.vernonMason,
      ],
    },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      value: [
        first.ronHarryStone,
        first.ronHermione,
        first.ronDraco,
        links.ronMolly,
        links.ronArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 23,
      value: [
        first.ronHarryStone,
        first.ronHermione,
        first.ronDraco,
        links.ronMollyHowler,
        links.ronArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 24,
      value: [
        first.ronHarryStone,
        first.ronHermione,
        links.ronDracoSlugs,
        links.ronMollyHowler,
        links.ronArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      film: 2,
      value: [
        links.ronHarryChamber,
        first.ronHermione,
        links.ronDracoSlugs,
        links.ronGinnyTaken,
        links.ronMollyHowler,
      ],
    },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 21,
      value: [
        first.hermioneHarryFriend,
        first.hermioneRonFriend,
        first.hermioneHagrid,
        links.hermioneFather,
        links.hermioneMother,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 24,
      value: [
        first.hermioneHarryFriend,
        first.hermioneRonFriend,
        links.hermioneDraco,
        links.hermioneFather,
        links.hermioneMother,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 29,
      value: [
        links.hermioneHarryPotion,
        first.hermioneRonFriend,
        links.hermioneDraco,
        links.hermioneFather,
        links.hermioneMother,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 33,
      film: 2,
      value: [
        links.hermioneHarryPotion,
        first.hermioneRonFriend,
        links.hermioneDraco,
        links.hermioneMonster,
        first.hermioneHagrid,
      ],
    },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      value: [
        first.dracoHarryForest,
        first.dracoRon,
        first.dracoCrabbe,
        first.dracoGoyle,
        links.dracoLuciusRich,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 24,
      value: [
        links.dracoHarrySeeker,
        links.dracoHermione,
        first.dracoCrabbe,
        first.dracoGoyle,
        links.dracoLuciusRich,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 31,
      film: 2,
      value: [
        links.dracoHarrySeeker,
        links.dracoHermione,
        first.dracoCrabbe,
        first.dracoGoyle,
        links.dracoLucius,
      ],
    },
  ],
  'crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 29,
      film: 2,
      value: [first.crabbeDraco, first.crabbeGoyle, links.crabbeRon],
    },
  ],
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 29,
      film: 2,
      value: [first.goyleDraco, first.goyleCrabbe, links.goyleHarry],
    },
  ],
  'percy-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      film: 2,
      value: [
        links.percyMolly,
        first.percyRon,
        first.percyFred,
        first.percyGeorge,
        first.percyGinny,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      value: [
        links.percyPenelope,
        links.percyMolly,
        links.percyArthur,
        first.percyRon,
        first.percyGinny,
      ],
    },
  ],
  'fred-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      film: 2,
      value: [
        first.fredGeorge,
        first.fredRon,
        links.fredMolly,
        links.fredArthur,
        links.fredHarryCar,
      ],
    },
  ],
  'george-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      film: 2,
      value: [
        first.georgeFred,
        first.georgeRon,
        links.georgeMolly,
        links.georgeArthur,
        links.georgeHarryCar,
      ],
    },
  ],
  'ginny-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 20,
      value: [
        links.ginnyMolly,
        links.ginnyArthur,
        first.ginnyRon,
        first.ginnyPercy,
        links.ginnyHarryShy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 34,
      value: [
        links.ginnyHarrySaved,
        links.ginnyRiddle,
        first.ginnyRon,
        links.ginnyMolly,
        links.ginnyArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 35,
      film: 2,
      value: [
        links.ginnyHarrySaved,
        links.ginnyRiddle,
        links.ginnyLucius,
        first.ginnyRon,
        links.ginnyMolly,
      ],
    },
  ],
  'severus-snape': [
    {
      ...NOT_SHOWN,
      chapter: 28,
      film: 2,
      value: [
        first.snapeHarryTruth,
        first.snapeQuirrellTruth,
        first.snapeHermione,
        links.snapeLockhart,
        first.snapeFilch,
      ],
    },
  ],
  'filch': [
    {
      ...NOT_SHOWN,
      chapter: 26,
      film: 2,
      value: [
        links.filchHarryBlame,
        links.filchNorrisPetrified,
        first.filchSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 27,
      value: [
        links.filchHarryBlame,
        links.filchNorrisPetrified,
        first.filchHermione,
        first.filchSnape,
        first.filchPeeves,
      ],
    },
  ],
  'peeves': [
    {
      ...NOT_SHOWN,
      chapter: 25,
      value: [
        first.peevesFilch,
        first.peevesHarryBaron,
        links.peevesMyrtle,
        first.peevesPercy,
        first.peevesNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 28,
      value: [
        first.peevesFilch,
        links.peevesHarryAttack,
        links.peevesMyrtle,
        first.peevesPercy,
        first.peevesNeville,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
