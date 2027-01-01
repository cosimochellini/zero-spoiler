import type { Relationship, Timeline } from '~/data/types'

import { returningLinks as second } from './chamber-of-secrets-returning.relationships'
import { philosophersStoneLinks as first } from './philosophers-stone.relationships'
import { azkabanReturningLinks as azkabanReturning } from './prisoner-of-azkaban-returning.relationships'
import { NOT_SHOWN } from './saga'

/**
 * What the fourth story adds to the cards of the first story’s characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletReturningLinks = {
  // harry-potter
  harrySiriusLetter4: {
    character: 'sirius-black',
    type: { en: 'Godfather he writes to', it: 'Padrino a cui scrive' },
    summary: {
      en: 'Harry dreams of Voldemort, and his scar hurts. He tells Sirius about his scar in a letter.',
      it: 'Harry sogna Voldemort, e la cicatrice gli fa male. In una lettera racconta a Sirius della cicatrice.',
    },
  },
  harryVoldemortDream4: {
    character: 'lord-voldemort',
    type: { en: 'Enemy he dreams of', it: 'Nemico che sogna' },
    summary: {
      en: 'In a dream Harry sees Voldemort and Pettigrew in an old house. They are planning to kill him.',
      it: 'In sogno Harry vede Voldemort e Minus in una vecchia casa. Stanno progettando di ucciderlo.',
    },
  },
  harryRonGoblet4: {
    character: 'ron-weasley',
    type: {
      en: 'Friend who does not believe him',
      it: 'Amico che non gli crede',
    },
    summary: {
      en: 'The Goblet of Fire names Harry, who did not enter. Ron thinks that he did, and the two stop speaking.',
      it: 'Il Calice di Fuoco sceglie Harry, che non si è iscritto. Ron pensa che lo abbia fatto, e i due smettono di parlarsi.',
    },
  },
  harryHermioneGoblet4: {
    character: 'hermione-granger',
    type: { en: 'Friend who stands by him', it: 'Amica che resta con lui' },
    summary: {
      en: 'The Goblet of Fire names Harry, who did not enter. Ron turns against him, but Hermione stays at his side.',
      it: 'Il Calice di Fuoco sceglie Harry, che non si è iscritto. Ron si mette contro di lui, ma Hermione resta al suo fianco.',
    },
  },
  harryCedricGoblet4: {
    character: 'cedric-diggory',
    type: {
      en: 'The other Hogwarts champion',
      it: 'L’altro campione di Hogwarts',
    },
    summary: {
      en: 'The Goblet of Fire names Cedric, and then Harry too. Cedric does not really believe that Harry stayed out of it.',
      it: 'Il Calice di Fuoco sceglie Cedric, e poi anche Harry. Cedric non crede davvero che Harry non c’entri.',
    },
  },
  harryRonDragon4: {
    character: 'ron-weasley',
    type: { en: 'Best friend again', it: 'Di nuovo migliore amico' },
    summary: {
      en: 'Ron sees how dangerous the first task is, and makes peace with Harry.',
      it: 'Ron vede quanto è pericolosa la prima prova, e fa pace con Harry.',
    },
  },
  harryHermioneSummon4: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who helps him practise',
      it: 'Amica che lo aiuta a esercitarsi',
    },
    summary: {
      en: 'Hermione helps Harry to learn the Summoning Charm. With it he calls his broom in the first task.',
      it: 'Hermione aiuta Harry a imparare l’Incantesimo di Appello. Con quello lui chiama la sua scopa nella prima prova.',
    },
  },
  harryCedricDragon4: {
    character: 'cedric-diggory',
    type: { en: 'Rival he warns', it: 'Rivale che avverte' },
    summary: {
      en: 'Harry finds out that the first task is about dragons. He tells Cedric, who is the only champion who does not know.',
      it: 'Harry scopre che nella prima prova ci sono i draghi. Lo dice a Cedric, l’unico campione che non lo sa.',
    },
  },
  harryMoody4: {
    character: 'alastor-moody',
    type: {
      en: 'Teacher who gives him advice',
      it: 'Insegnante che gli dà consigli',
    },
    summary: {
      en: 'Moody teaches Harry to fight the Imperius Curse. Before the first task he tells him to use what he is good at.',
      it: 'Moody insegna a Harry a resistere alla Maledizione Imperius. Prima della prima prova gli dice di usare ciò che sa fare meglio.',
    },
  },
  harrySiriusFire4: {
    character: 'sirius-black',
    type: {
      en: 'Godfather who warns him',
      it: 'Padrino che lo mette in guardia',
    },
    summary: {
      en: 'Sirius speaks to Harry from the fireplace, and warns him about Karkaroff.',
      it: 'Sirius parla a Harry dal camino, e lo mette in guardia da Karkaroff.',
    },
  },
  harryChoBall4: {
    character: 'cho-chang',
    type: { en: 'Girl he asks to the ball', it: 'Ragazza che invita al ballo' },
    summary: {
      en: 'Harry asks Cho to the Yule Ball. She is sorry, but she is already going with Cedric.',
      it: 'Harry invita Cho al Ballo del Ceppo. A lei dispiace, ma ci va già con Cedric.',
    },
  },
  harryRonLake4: {
    character: 'ron-weasley',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Ron does not believe Harry about the Goblet, but they make peace after the first task. In the second, Harry brings him up from the lake.',
      it: 'Ron non crede a Harry sulla storia del Calice, ma dopo la prima prova fanno pace. Nella seconda Harry lo riporta su dal lago.',
    },
  },
  harryCedricEgg4: {
    character: 'cedric-diggory',
    type: {
      en: 'Rival who returns the favour',
      it: 'Rivale che ricambia il favore',
    },
    summary: {
      en: 'Harry warns Cedric about the dragons. In return, Cedric tells him to take a bath with the golden egg.',
      it: 'Harry avverte Cedric dei draghi. In cambio Cedric gli dice di fare un bagno con l’uovo d’oro.',
    },
  },
  harryDobbyWeed4: {
    character: 'dobby',
    type: { en: 'Elf who helps him', it: 'Elfo che lo aiuta' },
    summary: {
      en: 'Dobby wakes Harry just before the second task, and gives him a plant that lets him breathe under water.',
      it: 'Dobby sveglia Harry poco prima della seconda prova, e gli dà una pianta che fa respirare sott’acqua.',
    },
  },
  harrySiriusCave4: {
    character: 'sirius-black',
    type: {
      en: 'Godfather who comes back for him',
      it: 'Padrino che torna per lui',
    },
    summary: {
      en: 'During the tournament Sirius comes back to be near Harry. He hides in a cave by Hogsmeade, and Harry, Ron and Hermione bring him food there.',
      it: 'Durante il torneo Sirius torna per stare vicino a Harry. Si nasconde in una grotta vicino a Hogsmeade, e Harry, Ron e Hermione gli portano lì da mangiare.',
    },
  },
  harryVoldemortBlood4: {
    character: 'lord-voldemort',
    type: {
      en: 'Enemy who takes his blood',
      it: 'Nemico che prende il suo sangue',
    },
    summary: {
      en: 'Voldemort uses Harry’s blood to get a body back. Then he fights a duel with him, and Harry escapes.',
      it: 'Voldemort usa il sangue di Harry per riavere un corpo. Poi lo affronta in duello, e Harry riesce a scappare.',
    },
  },
  harryCedricCup4: {
    character: 'cedric-diggory',
    type: {
      en: 'Champion he brings home',
      it: 'Campione che riporta indietro',
    },
    summary: {
      en: 'Harry and Cedric take the Cup together, and it carries them to a graveyard. Cedric is killed there, and Harry brings back his body.',
      it: 'Harry e Cedric prendono la Coppa insieme, e la Coppa li porta in un cimitero. Lì Cedric viene ucciso, e Harry ne riporta indietro il corpo.',
    },
  },
  harryImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Death Eater who taught him',
      it: 'Mangiamorte che gli ha fatto lezione',
    },
    summary: {
      en: 'The man teaching as Moody put Harry’s name in the Goblet and led him to the Cup. He then tries to kill him, but Dumbledore comes in time.',
      it: 'L’uomo che insegnava fingendosi Moody ha messo il nome di Harry nel Calice e lo ha guidato fino alla Coppa. Poi cerca di ucciderlo, ma Silente arriva in tempo.',
    },
  },
  // ron-weasley
  ronPig4: {
    character: 'pigwidgeon',
    type: { en: 'His owl', it: 'Il suo gufo' },
    summary: {
      en: 'Ron’s new owl is tiny and never keeps still. Ron complains about him all the time.',
      it: 'Il nuovo gufo di Ron è minuscolo e non sta mai fermo. Ron se ne lamenta di continuo.',
    },
  },
  ronHarryGoblet4: {
    character: 'harry-potter',
    type: { en: 'Friend he envies', it: 'Amico che invidia' },
    summary: {
      en: 'The Goblet of Fire names Harry. Ron thinks that he entered in secret, and stops speaking to him.',
      it: 'Il Calice di Fuoco sceglie Harry. Ron pensa che si sia iscritto di nascosto, e smette di parlargli.',
    },
  },
  ronHarryDragon4: {
    character: 'harry-potter',
    type: { en: 'Best friend again', it: 'Di nuovo migliore amico' },
    summary: {
      en: 'Harry faces a dragon in the first task. Ron understands that he did not enter by himself, and they make peace.',
      it: 'Harry affronta un drago nella prima prova. Ron capisce che non si è iscritto da solo, e fanno pace.',
    },
  },
  ronHarryLake4: {
    character: 'harry-potter',
    type: { en: 'Best friend', it: 'Migliore amico' },
    summary: {
      en: 'Ron does not believe Harry at first, and they make peace after the first task. In the second, Harry brings him up from the lake.',
      it: 'All’inizio Ron non crede a Harry, e dopo la prima prova fanno pace. Nella seconda Harry lo riporta su dal lago.',
    },
  },
  ronHermioneBall4: {
    character: 'hermione-granger',
    type: {
      en: 'Friend he quarrels with at the ball',
      it: 'Amica con cui litiga al ballo',
    },
    summary: {
      en: 'Ron asks Hermione to the Yule Ball too late. She goes with Krum, and Ron is so angry that they quarrel.',
      it: 'Ron invita Hermione al Ballo del Ceppo troppo tardi. Lei ci va con Krum, e Ron si arrabbia tanto che litigano.',
    },
  },
  ronKrum4: {
    character: 'viktor-krum',
    type: { en: 'Player he admires', it: 'Giocatore che ammira' },
    summary: {
      en: 'Ron is a great admirer of Krum, the Bulgarian Seeker. At the Yule Ball he cannot bear to see him with Hermione.',
      it: 'Ron ammira moltissimo Krum, il Cercatore della Bulgaria. Al Ballo del Ceppo non sopporta di vederlo con Hermione.',
    },
  },
  ronFleur4: {
    character: 'fleur-delacour',
    type: {
      en: 'Girl he shouts an invitation at',
      it: 'Ragazza a cui urla un invito',
    },
    summary: {
      en: 'Ron asks Fleur to the ball by shouting at her, and runs away.',
      it: 'Ron invita Fleur al ballo urlando, e scappa via.',
    },
  },
  ronPadma4: {
    character: 'padma-patil',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Ron goes to the Yule Ball with Padma, but he does not dance with her.',
      it: 'Ron va al Ballo del Ceppo con Padma, ma non balla con lei.',
    },
  },
  // hermione-granger
  hermioneWinky4: {
    character: 'winky',
    type: { en: 'House-elf she defends', it: 'Elfa domestica che difende' },
    summary: {
      en: 'Crouch sends Winky away in front of everyone. Hermione is furious with him, and takes her side.',
      it: 'Crouch caccia via Winky davanti a tutti. Hermione è furiosa con lui, e prende le parti di Winky.',
    },
  },
  hermioneWinkyRights4: {
    character: 'winky',
    type: { en: 'House-elf she defends', it: 'Elfa domestica che difende' },
    summary: {
      en: 'Crouch sends Winky away in front of everyone. Hermione is furious, and starts to fight for the rights of house-elves.',
      it: 'Crouch caccia via Winky davanti a tutti. Hermione è furiosa, e comincia a battersi per i diritti degli elfi domestici.',
    },
  },
  hermioneNevilleStop4: {
    character: 'neville-longbottom',
    type: { en: 'Classmate she protects', it: 'Compagno che protegge' },
    summary: {
      en: 'In a lesson on the Unforgivable Curses, Hermione sees how upset Neville is. She shouts to the teacher to stop.',
      it: 'In una lezione sulle Maledizioni Senza Perdono, Hermione vede quanto è sconvolto Neville. Grida all’insegnante di smettere.',
    },
  },
  hermioneHarryGoblet4: {
    character: 'harry-potter',
    type: { en: 'Friend she stands by', it: 'Amico a cui resta vicina' },
    summary: {
      en: 'The Goblet of Fire names Harry, and many think that he cheated. Hermione stays at his side.',
      it: 'Il Calice di Fuoco sceglie Harry, e molti pensano che abbia imbrogliato. Hermione resta al suo fianco.',
    },
  },
  hermioneSnapeTeeth4: {
    character: 'severus-snape',
    type: { en: 'Teacher who humiliates her', it: 'Insegnante che la umilia' },
    summary: {
      en: 'A spell makes Hermione’s teeth grow. Snape looks at them and says that he sees no difference.',
      it: 'Un incantesimo fa crescere i denti di Hermione. Piton li guarda e dice che non vede differenze.',
    },
  },
  hermioneRonBall4: {
    character: 'ron-weasley',
    type: {
      en: 'Friend who asks her too late',
      it: 'Amico che la invita troppo tardi',
    },
    summary: {
      en: 'Ron thinks of asking Hermione to the Yule Ball only at the end. She is already going with Krum, and the two of them quarrel.',
      it: 'Ron pensa a invitare Hermione al Ballo del Ceppo solo alla fine. Lei ci va già con Krum, e i due litigano.',
    },
  },
  hermioneKrum4: {
    character: 'viktor-krum',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Hermione goes to the Yule Ball with Krum. In the second task he brings her up from the lake.',
      it: 'Hermione va al Ballo del Ceppo con Krum. Nella seconda prova lui la riporta su dal lago.',
    },
  },
  hermioneRita4: {
    character: 'rita-skeeter',
    type: { en: 'Reporter she catches', it: 'Giornalista che cattura' },
    summary: {
      en: 'Rita writes lies about Hermione. Hermione finds out that she can turn into a beetle, and shuts her in a jar.',
      it: 'Rita scrive bugie su Hermione. Lei scopre che sa trasformarsi in uno scarabeo, e la chiude in un barattolo.',
    },
  },
  // draco-malfoy
  dracoLuciusCup4: {
    character: 'lucius-malfoy',
    type: {
      en: 'Father he goes to the World Cup with',
      it: 'Padre con cui va alla Coppa del Mondo',
    },
    summary: {
      en: 'Draco watches the Quidditch World Cup with his father, as a guest of the Minister.',
      it: 'Draco guarda la Coppa del Mondo di Quidditch con il padre, ospite del Ministro.',
    },
  },
  dracoMoody4: {
    character: 'alastor-moody',
    type: {
      en: 'Teacher who turns him into a ferret',
      it: 'Insegnante che lo trasforma in furetto',
    },
    summary: {
      en: 'Draco attacks Harry from behind. Moody turns Draco into a ferret and bounces him up and down.',
      it: 'Draco attacca Harry alle spalle. Moody lo trasforma in un furetto e lo fa rimbalzare su e giù.',
    },
  },
  dracoHarryBadges4: {
    character: 'harry-potter',
    type: { en: 'Champion he mocks', it: 'Campione che deride' },
    summary: {
      en: 'Draco hands out badges that support Cedric and insult Harry.',
      it: 'Draco distribuisce spille che sostengono Cedric e insultano Harry.',
    },
  },
  dracoHermioneTeeth4: {
    character: 'hermione-granger',
    type: {
      en: 'Girl his spell hits',
      it: 'Ragazza colpita dal suo incantesimo',
    },
    summary: {
      en: 'Draco aims a spell at Harry. It hits Hermione instead, and her teeth grow longer and longer.',
      it: 'Draco lancia un incantesimo contro Harry. Colpisce invece Hermione, e i denti le diventano sempre più lunghi.',
    },
  },
  dracoPansyBall4: {
    character: 'pansy-parkinson',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Draco goes to the Yule Ball with Pansy.',
      it: 'Draco va al Ballo del Ceppo con Pansy.',
    },
  },
  dracoHagridRita4: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher he speaks against',
      it: 'Insegnante di cui parla male',
    },
    summary: {
      en: 'Rita Skeeter writes an article against Hagrid, and Draco helps her by telling her about his lessons.',
      it: 'Rita Skeeter scrive un articolo contro Hagrid, e Draco la aiuta raccontandole delle sue lezioni.',
    },
  },
  dracoHarryBack4: {
    character: 'harry-potter',
    type: {
      en: 'Rival he attacks from behind',
      it: 'Rivale che attacca alle spalle',
    },
    summary: {
      en: 'Draco tries to hit Harry with a spell when his back is turned.',
      it: 'Draco cerca di colpire Harry con un incantesimo mentre è di spalle.',
    },
  },
  dracoImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man who turned him into a ferret',
      it: 'Uomo che lo ha trasformato in furetto',
    },
    summary: {
      en: 'The teacher who turned Draco into a ferret was not Moody. It was Mr Crouch’s son, a Death Eater.',
      it: 'L’insegnante che ha trasformato Draco in un furetto non era Moody. Era il figlio del signor Crouch, un Mangiamorte.',
    },
  },
  dracoHarryTrain4: {
    character: 'harry-potter',
    type: {
      en: 'Rival he taunts on the train',
      it: 'Rivale che provoca sul treno',
    },
    summary: {
      en: 'On the train home Draco laughs at Cedric’s death and says that Harry has chosen the losing side. Harry and his friends knock him out with their spells.',
      it: 'Sul treno del ritorno Draco ride della morte di Cedric e dice che Harry ha scelto la parte che perde. Harry e i suoi amici lo stendono con i loro incantesimi.',
    },
  },
  // crabbe
  crabbeFather4: {
    character: 'mr-crabbe',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Crabbe’s father is one of the Death Eaters who come when Voldemort returns.',
      it: 'Il padre di Tiger è uno dei Mangiamorte che accorrono quando Voldemort ritorna.',
    },
  },
  // goyle
  goyleHarrySpell4: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose spell hits him',
      it: 'Ragazzo che lo colpisce con un incantesimo',
    },
    summary: {
      en: 'Harry aims a spell at Draco. It hits Goyle instead, and his face is covered in boils.',
      it: 'Harry lancia un incantesimo contro Draco. Colpisce invece Goyle, che si ritrova la faccia piena di bolle.',
    },
  },
  goyleFather4: {
    character: 'mr-goyle',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Goyle’s father is one of the Death Eaters who come when Voldemort returns.',
      it: 'Il padre di Goyle è uno dei Mangiamorte che accorrono quando Voldemort ritorna.',
    },
  },
  // percy-weasley
  percyCrouch4: {
    character: 'barty-crouch',
    type: { en: 'Boss he admires', it: 'Capo che ammira' },
    summary: {
      en: 'Percy works for Crouch at the Ministry, and talks about him all the time.',
      it: 'Percy lavora per Crouch al Ministero, e parla sempre di lui.',
    },
  },
  percyCrouchName4: {
    character: 'barty-crouch',
    type: { en: 'Boss he admires', it: 'Capo che ammira' },
    summary: {
      en: 'Percy works for Crouch at the Ministry and talks about him all the time. Crouch gets his name wrong, and calls him Weatherby.',
      it: 'Percy lavora per Crouch al Ministero e parla sempre di lui. Crouch sbaglia il suo nome, e lo chiama Weatherby.',
    },
  },
  percyHermioneElf4: {
    character: 'hermione-granger',
    type: { en: 'Girl he argues with', it: 'Ragazza con cui discute' },
    summary: {
      en: 'Crouch sends his house-elf away. Percy says that he is right, and Hermione argues with him.',
      it: 'Crouch caccia la sua elfa domestica. Percy gli dà ragione, e Hermione discute con lui.',
    },
  },
  percyCrouchPlace4: {
    character: 'barty-crouch',
    type: {
      en: 'Boss whose place he takes at the tournament',
      it: 'Capo di cui prende il posto al torneo',
    },
    summary: {
      en: 'Percy works hard for Crouch, and becomes his assistant. When Crouch stays away from the tournament, Percy goes instead of him.',
      it: 'Percy lavora sodo per Crouch, e diventa il suo assistente. Quando Crouch non viene al torneo, Percy ci va al posto suo.',
    },
  },
  percyMundungus4: {
    character: 'mundungus-fletcher',
    type: {
      en: 'Wizard whose lie he spots',
      it: 'Mago di cui scopre la bugia',
    },
    summary: {
      en: 'Mundungus asks the Ministry to pay for a grand tent. Percy knows that he slept under a cloak propped on sticks.',
      it: 'Mundungus chiede al Ministero di pagargli una tenda di lusso. Percy sa che ha dormito sotto un mantello retto da bastoni.',
    },
  },
  // fred-weasley
  fredDudley4: {
    character: 'dudley-dursley',
    type: { en: 'Boy he plays a joke on', it: 'Ragazzo a cui fa uno scherzo' },
    summary: {
      en: 'Fred drops a sweet at the Dursleys’ house on purpose. Dudley eats it, and his tongue grows enormous.',
      it: 'Fred lascia cadere apposta una caramella in casa dei Dursley. Dudley la mangia, e la lingua gli diventa enorme.',
    },
  },
  fredMollySweets4: {
    character: 'molly-weasley',
    type: {
      en: 'Mother who is against his jokes',
      it: 'Madre contraria ai suoi scherzi',
    },
    summary: {
      en: 'Fred and George want to sell magic jokes. Their mother wants them to work at the Ministry instead.',
      it: 'Fred e George vogliono vendere scherzi magici. La madre invece vorrebbe vederli lavorare al Ministero.',
    },
  },
  fredLudoBet4: {
    character: 'ludo-bagman',
    type: { en: 'Man he bets with', it: 'Uomo con cui scommette' },
    summary: {
      en: 'Fred and George bet all their savings with Bagman on the final of the World Cup.',
      it: 'Fred e George scommettono con Bagman tutti i loro risparmi sulla finale della Coppa del Mondo.',
    },
  },
  fredGeorgeBeard4: {
    character: 'george-weasley',
    type: { en: 'Twin', it: 'Gemello' },
    summary: {
      en: 'Fred and George are too young for the tournament. They drink a potion to seem older, and end up with long beards.',
      it: 'Fred e George sono troppo giovani per il torneo. Bevono una pozione per sembrare più grandi, e si ritrovano con la barba lunga.',
    },
  },
  fredAngelina4: {
    character: 'angelina-johnson',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Fred goes to the Yule Ball with Angelina.',
      it: 'Fred va al Ballo del Ceppo con Angelina.',
    },
  },
  fredLudoGold4: {
    character: 'ludo-bagman',
    type: { en: 'Man who cheats him', it: 'Uomo che lo imbroglia' },
    summary: {
      en: 'Fred and George win a bet against Bagman. He pays them in gold that vanishes, and never gives their money back.',
      it: 'Fred e George vincono una scommessa con Bagman. Lui li paga con oro che svanisce, e non restituisce mai i loro soldi.',
    },
  },
  fredHarryPrize4: {
    character: 'harry-potter',
    type: {
      en: 'Friend who pays for the joke shop',
      it: 'Amico che paga il negozio di scherzi',
    },
    summary: {
      en: 'Harry does not want the prize he won in the tournament. He gives it to Fred and George for their joke shop.',
      it: 'Harry non vuole il premio che ha vinto al torneo. Lo dà a Fred e George per il loro negozio di scherzi.',
    },
  },
  // george-weasley
  georgeMollySweets4: {
    character: 'molly-weasley',
    type: {
      en: 'Mother who is against his jokes',
      it: 'Madre contraria ai suoi scherzi',
    },
    summary: {
      en: 'George and Fred invent magic sweets that play tricks. Their mother is angry when she finds out.',
      it: 'George e Fred inventano caramelle magiche che fanno scherzi. Quando la madre lo scopre si arrabbia.',
    },
  },
  georgeLudoBet4: {
    character: 'ludo-bagman',
    type: { en: 'Man he bets with', it: 'Uomo con cui scommette' },
    summary: {
      en: 'George and Fred bet all their savings with Bagman on the final of the World Cup.',
      it: 'George e Fred scommettono con Bagman tutti i loro risparmi sulla finale della Coppa del Mondo.',
    },
  },
  georgeFredBeard4: {
    character: 'fred-weasley',
    type: { en: 'Twin', it: 'Gemello' },
    summary: {
      en: 'George and Fred drink a potion to seem old enough for the tournament. It goes wrong, and both grow a long beard.',
      it: 'George e Fred bevono una pozione per sembrare abbastanza grandi per il torneo. Va storto qualcosa, e a tutti e due cresce la barba lunga.',
    },
  },
  georgeLudoGold4: {
    character: 'ludo-bagman',
    type: { en: 'Man who cheats him', it: 'Uomo che lo imbroglia' },
    summary: {
      en: 'George and Fred win a bet against Bagman. He pays them in gold that vanishes, and never gives their money back.',
      it: 'George e Fred vincono una scommessa con Bagman. Lui li paga con oro che svanisce, e non restituisce mai i loro soldi.',
    },
  },
  georgeHarryPrize4: {
    character: 'harry-potter',
    type: {
      en: 'Friend who pays for the joke shop',
      it: 'Amico che paga il negozio di scherzi',
    },
    summary: {
      en: 'Harry gives George and Fred the prize he won in the tournament. He asks them to buy Ron new dress robes with some of it.',
      it: 'Harry dà a George e Fred il premio che ha vinto al torneo. Chiede loro di usarne una parte per comprare a Ron un nuovo abito da cerimonia.',
    },
  },
  // ginny-weasley
  ginnyPig4: {
    character: 'pigwidgeon',
    type: { en: 'Owl she names', it: 'Gufo a cui dà il nome' },
    summary: {
      en: 'Ginny chooses the name of Ron’s new owl. He will not answer to any other.',
      it: 'Ginny sceglie il nome del nuovo gufo di Ron. Lui non risponde a nessun altro.',
    },
  },
  ginnyRonFleur4: {
    character: 'ron-weasley',
    type: { en: 'Brother she comforts', it: 'Fratello che consola' },
    summary: {
      en: 'Ron shouts an invitation to the ball at Fleur, and runs away. Ginny comforts him.',
      it: 'Ron urla a Fleur un invito al ballo, e scappa via. Ginny lo consola.',
    },
  },
  ginnyNeville4: {
    character: 'neville-longbottom',
    type: { en: 'Partner at the ball', it: 'Compagno al ballo' },
    summary: {
      en: 'Ginny is too young to go to the Yule Ball alone. She goes with Neville, who treads on her toes.',
      it: 'Ginny è troppo piccola per andare da sola al Ballo del Ceppo. Ci va con Neville, che le pesta i piedi.',
    },
  },
  // neville-longbottom
  nevilleHermioneStop4: {
    character: 'hermione-granger',
    type: {
      en: 'Classmate who speaks up for him',
      it: 'Compagna che interviene per lui',
    },
    summary: {
      en: 'In class the teacher shows the curse that causes pain. Hermione sees how upset Neville is, and shouts to him to stop.',
      it: 'In classe l’insegnante mostra la maledizione che provoca dolore. Hermione vede quanto è sconvolto Neville, e gli grida di smettere.',
    },
  },
  nevilleMoody4: {
    character: 'alastor-moody',
    type: {
      en: 'Teacher who gives him a book',
      it: 'Insegnante che gli regala un libro',
    },
    summary: {
      en: 'After a hard lesson Moody takes Neville to have tea, and gives him a book on Herbology.',
      it: 'Dopo una lezione difficile Moody offre a Neville un tè, e gli dà un libro di Erbologia.',
    },
  },
  nevilleGinny4: {
    character: 'ginny-weasley',
    type: { en: 'Partner at the ball', it: 'Compagna al ballo' },
    summary: {
      en: 'Neville goes to the Yule Ball with Ginny, and treads on her toes.',
      it: 'Neville va al Ballo del Ceppo con Ginny, e le pesta i piedi.',
    },
  },
  nevilleFather4: {
    character: 'frank-longbottom',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Death Eaters tortured Neville’s parents until they lost their minds. Neville goes to see them in hospital with his grandmother.',
      it: 'I Mangiamorte hanno torturato i genitori di Neville fino a farli impazzire. Neville va a trovarli in ospedale con la nonna.',
    },
  },
  nevilleImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man who taught him under a false name',
      it: 'Uomo che gli ha fatto lezione sotto falso nome',
    },
    summary: {
      en: 'The man teaching as Moody was Mr Crouch’s son. He had been sent to Azkaban for the torture of Neville’s parents.',
      it: 'L’uomo che insegnava fingendosi Moody era il figlio del signor Crouch. Era stato mandato ad Azkaban per le torture ai genitori di Neville.',
    },
  },
  // albus-dumbledore
  dumbledoreMoody4: {
    character: 'alastor-moody',
    type: { en: 'Auror he gives a post to', it: 'Auror a cui affida un posto' },
    summary: {
      en: 'Dumbledore gives Moody, a retired Auror, the post of teacher of Defence Against the Dark Arts.',
      it: 'Silente affida a Moody, un Auror in pensione, il posto di insegnante di Difesa contro le Arti Oscure.',
    },
  },
  dumbledoreDobby4: {
    character: 'dobby',
    type: { en: 'Elf he pays', it: 'Elfo che paga' },
    summary: {
      en: 'Dumbledore gives Dobby work in the kitchens of Hogwarts. He offers him more money than Dobby wants.',
      it: 'Silente dà lavoro a Dobby nelle cucine di Hogwarts. Gli offre più soldi di quanti Dobby ne voglia.',
    },
  },
  dumbledoreHagridResign4: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Friend he will not let go',
      it: 'Amico che non lascia andare via',
    },
    summary: {
      en: 'An article tells everyone that Hagrid’s mother is a giantess, and he wants to leave. Dumbledore goes to his hut and refuses.',
      it: 'Un articolo rivela a tutti che la madre di Hagrid è una gigantessa, e lui vuole andarsene. Silente va alla sua capanna e rifiuta.',
    },
  },
  dumbledoreSnapeSpy4: {
    character: 'severus-snape',
    type: {
      en: 'Former Death Eater he trusts',
      it: 'Ex Mangiamorte di cui si fida',
    },
    summary: {
      en: 'Snape was a Death Eater. Dumbledore speaks up for him, because he turned against Voldemort and spied for Dumbledore’s side.',
      it: 'Piton era un Mangiamorte. Silente garantisce per lui, perché si era rivoltato contro Voldemort e faceva la spia per la parte di Silente.',
    },
  },
  dumbledoreHarrySaved4: {
    character: 'harry-potter',
    type: { en: 'Boy he comes to save', it: 'Ragazzo che viene a salvare' },
    summary: {
      en: 'Harry comes back from the graveyard, and a false Moody leads him away. Dumbledore understands, and comes in time to save him.',
      it: 'Harry torna dal cimitero, e un falso Moody lo porta via. Silente capisce, e arriva in tempo per salvarlo.',
    },
  },
  dumbledoreImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man who deceives him for a year',
      it: 'Uomo che lo inganna per un anno',
    },
    summary: {
      en: 'For a whole year the man teaching as Moody deceives Dumbledore. In the end Dumbledore makes him tell the truth with a potion.',
      it: 'Per un anno intero l’uomo che insegna fingendosi Moody inganna Silente. Alla fine Silente lo costringe a dire la verità con una pozione.',
    },
  },
  dumbledoreFudgeBreak4: {
    character: 'cornelius-fudge',
    type: { en: 'Minister he breaks with', it: 'Ministro con cui rompe' },
    summary: {
      en: 'Dumbledore tells Fudge that Voldemort is back. Fudge will not believe it, and their ways part.',
      it: 'Silente dice a Caramell che Voldemort è tornato. Caramell non vuole crederci, e le loro strade si dividono.',
    },
  },
  dumbledoreCedric4: {
    character: 'cedric-diggory',
    type: { en: 'Student he honours', it: 'Studente a cui rende onore' },
    summary: {
      en: 'Dumbledore tells the whole school that Voldemort killed Cedric. The Ministry did not want him to say it.',
      it: 'Silente dice a tutta la scuola che Cedric è stato ucciso da Voldemort. Il Ministero non voleva che lo dicesse.',
    },
  },
  // minerva-mcgonagall
  mcgonagallDracoFerret4: {
    character: 'draco-malfoy',
    type: { en: 'Student she rescues', it: 'Studente che salva' },
    summary: {
      en: 'A teacher turns Draco into a ferret to punish him. McGonagall is shocked, and turns him back.',
      it: 'Un insegnante trasforma Draco in un furetto per punirlo. La McGranitt è sconvolta, e lo fa tornare com’era.',
    },
  },
  mcgonagallHarryTask4: {
    character: 'harry-potter',
    type: {
      en: 'Student she is worried about',
      it: 'Studente per cui è preoccupata',
    },
    summary: {
      en: 'The Goblet of Fire names Harry, who is too young for the tournament. McGonagall takes his side.',
      it: 'Il Calice di Fuoco sceglie Harry, che è troppo giovane per il torneo. La McGranitt prende le sue parti.',
    },
  },
  mcgonagallImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'False teacher she helps to stop',
      it: 'Falso insegnante che aiuta a fermare',
    },
    summary: {
      en: 'McGonagall goes with Dumbledore and Snape to save Harry from the man teaching as Moody.',
      it: 'La McGranitt va con Silente e Piton a salvare Harry dall’uomo che insegnava fingendosi Moody.',
    },
  },
  mcgonagallFudge4: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister she is furious with',
      it: 'Ministro con cui è furibonda',
    },
    summary: {
      en: 'Fudge brings a Dementor into the castle, and it takes the soul of Mr Crouch’s son. McGonagall is furious with him.',
      it: 'Caramell porta nel castello un Dissennatore, che prende l’anima del figlio del signor Crouch. La McGranitt è furibonda con lui.',
    },
  },
  // severus-snape
  snapeHermioneTeeth4: {
    character: 'hermione-granger',
    type: { en: 'Student he humiliates', it: 'Studentessa che umilia' },
    summary: {
      en: 'A spell makes Hermione’s teeth grow. Snape looks at them and says that he sees no difference.',
      it: 'Un incantesimo fa crescere i denti di Hermione. Piton li guarda e dice che non vede differenze.',
    },
  },
  snapeHarryPotion4: {
    character: 'harry-potter',
    type: { en: 'Student he threatens', it: 'Studente che minaccia' },
    summary: {
      en: 'Snape thinks that Harry steals from his stores. He threatens to give him a potion that makes people tell the truth.',
      it: 'Piton crede che Harry rubi dalle sue scorte. Minaccia di dargli una pozione che fa dire la verità.',
    },
  },
  snapeDumbledoreSpy4: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who trusts him', it: 'Preside che si fida di lui' },
    summary: {
      en: 'Snape was a Death Eater, and then became a spy against Voldemort. Dumbledore speaks up for him before the Ministry’s court.',
      it: 'Piton era un Mangiamorte, e poi è diventato una spia contro Voldemort. Silente garantisce per lui davanti alla corte del Ministero.',
    },
  },
  snapeKarkaroff4: {
    character: 'igor-karkaroff',
    type: {
      en: 'Former Death Eater who named him',
      it: 'Ex Mangiamorte che ha fatto il suo nome',
    },
    summary: {
      en: 'To leave prison, Karkaroff gives the names of other Death Eaters, and Snape’s is one of them. At Hogwarts he comes to Snape with his fears.',
      it: 'Per uscire di prigione Karkaroff fa i nomi di altri Mangiamorte, e tra questi quello di Piton. A Hogwarts va da lui a parlargli delle sue paure.',
    },
  },
  snapeImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'False teacher he makes speak',
      it: 'Falso insegnante che fa parlare',
    },
    summary: {
      en: 'The man teaching as Moody is a Death Eater. Snape’s potion makes him tell the truth.',
      it: 'L’uomo che insegnava fingendosi Moody è un Mangiamorte. La pozione di Piton gli fa dire la verità.',
    },
  },
  snapeSiriusHands4: {
    character: 'sirius-black',
    type: {
      en: 'Old enemy whose hand he shakes',
      it: 'Vecchio nemico a cui stringe la mano',
    },
    summary: {
      en: 'Snape and Sirius hate each other. Dumbledore makes them shake hands, now that Voldemort is back.',
      it: 'Piton e Sirius si odiano. Silente li costringe a stringersi la mano, ora che Voldemort è tornato.',
    },
  },
  snapeFudgeMark4: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister he shows his Mark to',
      it: 'Ministro a cui mostra il Marchio',
    },
    summary: {
      en: 'Fudge does not believe that Voldemort is back. Snape shows him the Dark Mark on his own arm.',
      it: 'Caramell non crede che Voldemort sia tornato. Piton gli mostra il Marchio Nero sul proprio braccio.',
    },
  },
  // rubeus-hagrid
  hagridHarryDragons4: {
    character: 'harry-potter',
    type: {
      en: 'Friend he shows a secret to',
      it: 'Amico a cui mostra un segreto',
    },
    summary: {
      en: 'Hagrid takes Harry into the forest at night. He shows him the dragons of the first task.',
      it: 'Hagrid porta Harry nella foresta di notte. Gli mostra i draghi della prima prova.',
    },
  },
  hagridMaxime4: {
    character: 'madame-maxime',
    type: { en: 'Headmistress he admires', it: 'Preside che ammira' },
    summary: {
      en: 'Hagrid is charmed by the headmistress of Beauxbatons, and takes her to see the dragons.',
      it: 'Hagrid è affascinato dalla preside di Beauxbatons, e la porta a vedere i draghi.',
    },
  },
  hagridMaximeGiant4: {
    character: 'madame-maxime',
    type: {
      en: 'Headmistress he tells his secret to',
      it: 'Preside a cui confida il suo segreto',
    },
    summary: {
      en: 'At the Yule Ball Hagrid tells Maxime that he is half giant, and says that she must be too. She is offended and walks off.',
      it: 'Al Ballo del Ceppo Hagrid confida a Maxime di essere mezzo gigante, e dice che deve esserlo anche lei. Lei si offende e se ne va.',
    },
  },
  hagridMother4: {
    character: 'fridwulfa',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Hagrid’s mother is a giantess. She left when he was small.',
      it: 'La madre di Hagrid è una gigantessa. Se ne è andata quando lui era piccolo.',
    },
  },
  hagridRita4: {
    character: 'rita-skeeter',
    type: {
      en: 'Reporter who reveals his secret',
      it: 'Giornalista che svela il suo segreto',
    },
    summary: {
      en: 'Rita writes in the Daily Prophet that Hagrid is half giant. He shuts himself in his hut.',
      it: 'Rita scrive sulla Gazzetta del Profeta che Hagrid è mezzo gigante. Lui si chiude nella sua capanna.',
    },
  },
  hagridDumbledoreStay4: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who wants him to stay',
      it: 'Preside che vuole che resti',
    },
    summary: {
      en: 'Hagrid wants to leave Hogwarts when his secret comes out. Dumbledore refuses to let him go.',
      it: 'Quando il suo segreto viene fuori, Hagrid vuole lasciare Hogwarts. Silente non glielo permette.',
    },
  },
  // lord-voldemort
  voldemortHarryPlan4: {
    character: 'harry-potter',
    type: { en: 'Boy he needs', it: 'Ragazzo di cui ha bisogno' },
    summary: {
      en: 'Voldemort wants to get hold of Harry, and no other wizard will do.',
      it: 'Voldemort vuole mettere le mani su Harry, e nessun altro mago va bene.',
    },
  },
  voldemortPettigrewNurse4: {
    character: 'peter-pettigrew',
    type: {
      en: 'Servant who looks after him',
      it: 'Servo che si prende cura di lui',
    },
    summary: {
      en: 'In the Riddle House Voldemort is weak, and Pettigrew looks after him. Voldemort knows that he does it out of fear.',
      it: 'Nella casa dei Riddle Voldemort è debole, e Minus si prende cura di lui. Voldemort sa che lo fa per paura.',
    },
  },
  voldemortFrank4: {
    character: 'frank-bryce',
    type: { en: 'Muggle he kills', it: 'Babbano che uccide' },
    summary: {
      en: 'Frank hears Voldemort talk about his plans in the Riddle House. Voldemort kills him.',
      it: 'Frank sente Voldemort parlare dei suoi piani nella casa dei Riddle. Voldemort lo uccide.',
    },
  },
  voldemortNagini4: {
    character: 'nagini',
    type: { en: 'His snake', it: 'Il suo serpente' },
    summary: {
      en: 'Nagini stays at Voldemort’s side. The two talk in the language of snakes.',
      it: 'Nagini sta al fianco di Voldemort. I due si parlano nella lingua dei serpenti.',
    },
  },
  voldemortBertha4: {
    character: 'bertha-jorkins',
    type: { en: 'Witch he kills', it: 'Strega che uccide' },
    summary: {
      en: 'Bertha works at the Ministry. Voldemort makes her tell him what she knows, and then kills her.',
      it: 'Bertha lavora al Ministero. Voldemort si fa dire quello che sa, e poi la uccide.',
    },
  },
  voldemortHarryDuel4: {
    character: 'harry-potter',
    type: { en: 'Boy who escapes him', it: 'Ragazzo che gli sfugge' },
    summary: {
      en: 'Voldemort uses Harry’s blood to get a body back. He wants to kill him in a duel, but Harry escapes.',
      it: 'Voldemort usa il sangue di Harry per riavere un corpo. Vuole ucciderlo in duello, ma Harry gli sfugge.',
    },
  },
  voldemortHarryBlood4: {
    character: 'harry-potter',
    type: { en: 'Boy whose blood he uses', it: 'Ragazzo di cui usa il sangue' },
    summary: {
      en: 'Voldemort uses Harry’s blood in the potion that gives him a body.',
      it: 'Voldemort usa il sangue di Harry nella pozione che gli ridà un corpo.',
    },
  },
  voldemortPettigrewHand4: {
    character: 'peter-pettigrew',
    type: {
      en: 'Servant who gives him a hand',
      it: 'Servo che gli dona una mano',
    },
    summary: {
      en: 'Pettigrew cuts off his own hand, so that Voldemort can have a body again. Voldemort gives him a silver one.',
      it: 'Minus si taglia una mano perché Voldemort riabbia un corpo. Voldemort gliene dà una d’argento.',
    },
  },
  voldemortCedric4: {
    character: 'cedric-diggory',
    type: { en: 'Boy he has killed', it: 'Ragazzo che fa uccidere' },
    summary: {
      en: 'Cedric arrives in the graveyard with Harry. Voldemort orders Pettigrew to kill him.',
      it: 'Cedric arriva nel cimitero con Harry. Voldemort ordina a Minus di ucciderlo.',
    },
  },
  voldemortLucius4: {
    character: 'lucius-malfoy',
    type: {
      en: 'Follower who never looked for him',
      it: 'Seguace che non lo ha mai cercato',
    },
    summary: {
      en: 'Lucius comes when Voldemort returns. Voldemort reproaches him, because he never tried to find him.',
      it: 'Lucius accorre quando Voldemort ritorna. Voldemort lo rimprovera, perché non ha mai cercato di trovarlo.',
    },
  },
  voldemortFather4: {
    character: 'tom-riddles-father',
    type: { en: 'Father he kills', it: 'Padre che uccide' },
    summary: {
      en: 'Voldemort’s father was a Muggle, and left his mother before he was born. Voldemort killed him.',
      it: 'Il padre di Voldemort era un Babbano, e ha lasciato sua madre prima che lui nascesse. Voldemort lo ha ucciso.',
    },
  },
  voldemortImpostor4: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Servant he sends to Hogwarts',
      it: 'Servo che manda a Hogwarts',
    },
    summary: {
      en: 'For a whole year Mr Crouch’s son pretends to be Moody at Hogwarts, on Voldemort’s orders. He sees to it that Harry reaches the Cup.',
      it: 'Per un anno intero il figlio del signor Crouch si finge Moody a Hogwarts, per ordine di Voldemort. Fa in modo che Harry arrivi alla Coppa.',
    },
  },
  // vernon-dursley
  vernonSiriusLetter4: {
    character: 'sirius-black',
    type: { en: 'Godfather he is afraid of', it: 'Padrino di cui ha paura' },
    summary: {
      en: 'Vernon does not want Harry to go to the World Cup. Harry mentions his godfather Sirius, and Vernon lets him go.',
      it: 'Vernon non vuole che Harry vada alla Coppa del Mondo. Harry nomina il suo padrino Sirius, e Vernon lo lascia andare.',
    },
  },
  vernonArthur4: {
    character: 'arthur-weasley',
    type: {
      en: 'Wizard who wrecks his sitting room',
      it: 'Mago che gli distrugge il salotto',
    },
    summary: {
      en: 'Arthur comes out of Vernon’s fireplace in a cloud of dust. When he tries to help Dudley, Vernon throws ornaments at him.',
      it: 'Arthur esce dal camino di Vernon in una nuvola di polvere. Quando cerca di aiutare Dudley, Vernon gli tira addosso i soprammobili.',
    },
  },
  // dudley-dursley
  dudleyFred4: {
    character: 'fred-weasley',
    type: {
      en: 'Wizard who plays a joke on him',
      it: 'Mago che gli fa uno scherzo',
    },
    summary: {
      en: 'Fred drops a sweet on the floor. Dudley eats it, and his tongue grows more than a metre long.',
      it: 'Fred lascia cadere una caramella sul pavimento. Dudley la mangia, e la lingua gli diventa lunga più di un metro.',
    },
  },
  dudleyArthur4: {
    character: 'arthur-weasley',
    type: { en: 'Wizard who helps him', it: 'Mago che lo aiuta' },
    summary: {
      en: 'A joke sweet makes Dudley’s tongue grow. Arthur puts it right, while the Dursleys panic.',
      it: 'Una caramella da scherzo fa crescere la lingua di Dudley. Arthur rimette tutto a posto, mentre i Dursley sono nel panico.',
    },
  },
  // petunia-dursley
  petuniaDudleyTongue4: {
    character: 'dudley-dursley',
    type: {
      en: 'Son she is terrified for',
      it: 'Figlio per cui è terrorizzata',
    },
    summary: {
      en: 'Dudley eats a magic sweet, and his tongue grows enormous. Petunia is beside herself.',
      it: 'Dudley mangia una caramella magica, e la lingua gli diventa enorme. Petunia è fuori di sé.',
    },
  },
  // filch
  filchPeevesEgg4: {
    character: 'peeves',
    type: { en: 'Poltergeist he blames', it: 'Poltergeist a cui dà la colpa' },
    summary: {
      en: 'Filch finds the golden egg on the stairs at night. He thinks that Peeves has stolen it from a champion.',
      it: 'Di notte Gazza trova l’uovo d’oro sulle scale. Crede che Pix lo abbia rubato a un campione.',
    },
  },
  // ollivander
  ollivanderFleur4: {
    character: 'fleur-delacour',
    type: {
      en: 'Champion whose wand he checks',
      it: 'Campionessa a cui controlla la bacchetta',
    },
    summary: {
      en: 'Ollivander checks the champions’ wands. Fleur’s holds a hair from her grandmother, who is a Veela.',
      it: 'Olivander controlla le bacchette dei campioni. Quella di Fleur contiene un capello della nonna, che è una Veela.',
    },
  },
  ollivanderKrum4: {
    character: 'viktor-krum',
    type: {
      en: 'Champion whose wand he checks',
      it: 'Campione a cui controlla la bacchetta',
    },
    summary: {
      en: 'Ollivander sees that Krum’s wand was made by Gregorovitch, another wandmaker.',
      it: 'Olivander vede che la bacchetta di Krum è stata fatta da Gregorovitch, un altro fabbricante di bacchette.',
    },
  },
  ollivanderCedric4: {
    character: 'cedric-diggory',
    type: { en: 'Customer he remembers', it: 'Cliente che ricorda' },
    summary: {
      en: 'Ollivander made Cedric’s wand. He checks it before the tournament, and finds it in good order.',
      it: 'Olivander ha fatto la bacchetta di Cedric. La controlla prima del torneo, e la trova in ordine.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletReturningLinks

export const gobletReturningRelationships = {
  'harry-potter': [
    {
      ...NOT_SHOWN,
      chapter: 59,
      value: [
        azkabanReturning.harryRonShack,
        azkabanReturning.harryHermioneTime,
        links.harrySiriusLetter4,
        links.harryVoldemortDream4,
        azkabanReturning.harryLupinGoodbye,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.harryHermioneGoblet4,
        links.harryRonGoblet4,
        links.harryCedricGoblet4,
        links.harrySiriusLetter4,
        links.harryVoldemortDream4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.harryRonDragon4,
        links.harryHermioneSummon4,
        links.harryCedricDragon4,
        links.harrySiriusFire4,
        links.harryMoody4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 79,
      value: [
        links.harryRonDragon4,
        links.harryHermioneSummon4,
        links.harryChoBall4,
        links.harrySiriusFire4,
        links.harryMoody4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [
        links.harryRonLake4,
        links.harryHermioneSummon4,
        links.harryCedricEgg4,
        links.harryDobbyWeed4,
        links.harryMoody4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.harryRonLake4,
        links.harryHermioneSummon4,
        links.harryCedricEgg4,
        links.harrySiriusCave4,
        links.harryMoody4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.harryVoldemortBlood4,
        links.harryCedricCup4,
        links.harryRonLake4,
        links.harryHermioneSummon4,
        links.harrySiriusCave4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.harryVoldemortBlood4,
        links.harryCedricCup4,
        links.harryRonLake4,
        links.harryHermioneGoblet4,
        links.harryImpostor4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.harryVoldemortBlood4,
        links.harryCedricCup4,
        links.harryRonLake4,
        links.harryHermioneSummon4,
        links.harrySiriusCave4,
      ],
    },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        azkabanReturning.ronHarryShack,
        azkabanReturning.ronHermioneFriends,
        links.ronPig4,
        azkabanReturning.ronPettigrew,
        azkabanReturning.ronCrookshanksOwl,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.ronHarryGoblet4,
        azkabanReturning.ronHermioneFriends,
        links.ronPig4,
        azkabanReturning.ronPettigrew,
        azkabanReturning.ronCrookshanksOwl,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      value: [
        links.ronHarryDragon4,
        azkabanReturning.ronHermioneFriends,
        links.ronPig4,
        azkabanReturning.ronPettigrew,
        azkabanReturning.ronCrookshanksOwl,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.ronHarryDragon4,
        links.ronHermioneBall4,
        links.ronKrum4,
        links.ronFleur4,
        links.ronPadma4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: [
        links.ronHarryLake4,
        links.ronHermioneBall4,
        links.ronKrum4,
        links.ronFleur4,
        links.ronPadma4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.ronHarryLake4,
        links.ronHermioneBall4,
        links.ronKrum4,
        links.ronFleur4,
        links.ronPig4,
      ],
    },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [
        azkabanReturning.hermioneHarryTime,
        azkabanReturning.hermioneRonFriends,
        links.hermioneWinky4,
        azkabanReturning.hermioneLupin,
        azkabanReturning.hermioneDracoHit,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.hermioneHarryGoblet4,
        azkabanReturning.hermioneRonFriends,
        links.hermioneWinkyRights4,
        links.hermioneNevilleStop4,
        links.hermioneSnapeTeeth4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.hermioneHarryGoblet4,
        links.hermioneRonBall4,
        links.hermioneWinkyRights4,
        links.hermioneNevilleStop4,
        links.hermioneSnapeTeeth4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: [
        links.hermioneHarryGoblet4,
        links.hermioneRonBall4,
        links.hermioneKrum4,
        links.hermioneNevilleStop4,
        azkabanReturning.hermioneDracoHit,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.hermioneHarryGoblet4,
        links.hermioneRonBall4,
        links.hermioneKrum4,
        links.hermioneWinkyRights4,
        links.hermioneSnapeTeeth4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.hermioneHarryGoblet4,
        links.hermioneRonBall4,
        links.hermioneKrum4,
        links.hermioneRita4,
        links.hermioneWinkyRights4,
      ],
    },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        second.dracoHarrySeeker,
        azkabanReturning.dracoHermioneHit,
        links.dracoLuciusCup4,
        azkabanReturning.dracoBuckbeak,
        azkabanReturning.dracoHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 70,
      value: [
        links.dracoMoody4,
        second.dracoHarrySeeker,
        azkabanReturning.dracoHermioneHit,
        links.dracoLuciusCup4,
        azkabanReturning.dracoHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.dracoHarryBadges4,
        links.dracoMoody4,
        links.dracoHermioneTeeth4,
        links.dracoLuciusCup4,
        azkabanReturning.dracoHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.dracoHarryBadges4,
        links.dracoMoody4,
        links.dracoHermioneTeeth4,
        links.dracoPansyBall4,
        links.dracoHagridRita4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.dracoHarryBack4,
        links.dracoImpostor4,
        links.dracoLuciusCup4,
        azkabanReturning.dracoHermioneHit,
        azkabanReturning.dracoHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.dracoHarryBadges4,
        links.dracoImpostor4,
        links.dracoHermioneTeeth4,
        links.dracoPansyBall4,
        links.dracoHagridRita4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.dracoHarryTrain4,
        links.dracoImpostor4,
        links.dracoHermioneTeeth4,
        links.dracoPansyBall4,
        links.dracoHagridRita4,
      ],
    },
  ],
  'crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        first.crabbeDraco,
        first.crabbeGoyle,
        links.crabbeFather4,
        azkabanReturning.crabbeHarryCloak,
        second.crabbeRon,
      ],
    },
  ],
  'goyle': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [first.goyleDraco, first.goyleCrabbe, links.goyleHarrySpell4],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [first.goyleDraco, first.goyleCrabbe, links.goyleFather4],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        first.goyleDraco,
        first.goyleCrabbe,
        links.goyleFather4,
        links.goyleHarrySpell4,
      ],
    },
  ],
  'percy-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        links.percyCrouch4,
        azkabanReturning.percyPenelopeBet,
        azkabanReturning.percyHarryGuard,
        azkabanReturning.percyFredPyramid,
        second.percyMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 67,
      value: [
        links.percyCrouchName4,
        links.percyHermioneElf4,
        links.percyMundungus4,
        azkabanReturning.percyPenelopeBet,
        azkabanReturning.percyFredPyramid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.percyCrouchPlace4,
        links.percyHermioneElf4,
        links.percyMundungus4,
        azkabanReturning.percyPenelopeBet,
        azkabanReturning.percyFredPyramid,
      ],
    },
  ],
  'fred-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        first.fredGeorge,
        azkabanReturning.fredHarryMap,
        links.fredMollySweets4,
        links.fredDudley4,
        first.fredRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        first.fredGeorge,
        azkabanReturning.fredHarryMap,
        links.fredMollySweets4,
        links.fredDudley4,
        links.fredLudoBet4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [
        links.fredGeorgeBeard4,
        azkabanReturning.fredHarryMap,
        links.fredMollySweets4,
        links.fredDudley4,
        links.fredLudoBet4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: [
        links.fredGeorgeBeard4,
        azkabanReturning.fredHarryMap,
        links.fredAngelina4,
        first.fredRon,
        second.fredMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.fredGeorgeBeard4,
        azkabanReturning.fredHarryMap,
        links.fredAngelina4,
        links.fredMollySweets4,
        links.fredLudoBet4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.fredGeorgeBeard4,
        links.fredHarryPrize4,
        links.fredAngelina4,
        links.fredMollySweets4,
        links.fredLudoGold4,
      ],
    },
  ],
  'george-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        first.georgeFred,
        azkabanReturning.georgeHarryMap,
        links.georgeMollySweets4,
        azkabanReturning.georgePercyPyramid,
        first.georgeRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        first.georgeFred,
        azkabanReturning.georgeHarryMap,
        links.georgeMollySweets4,
        links.georgeLudoBet4,
        first.georgeRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      film: 4,
      value: [
        links.georgeFredBeard4,
        azkabanReturning.georgeHarryMap,
        first.georgeRon,
        second.georgeMolly,
        second.georgeArthur,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.georgeFredBeard4,
        azkabanReturning.georgeHarryMap,
        links.georgeMollySweets4,
        links.georgeLudoBet4,
        first.georgeRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.georgeFredBeard4,
        links.georgeHarryPrize4,
        links.georgeMollySweets4,
        links.georgeLudoGold4,
        first.georgeRon,
      ],
    },
  ],
  'ginny-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        second.ginnyHarrySaved,
        second.ginnyRiddle,
        links.ginnyPig4,
        first.ginnyRon,
        second.ginnyMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: [
        second.ginnyHarrySaved,
        second.ginnyRiddle,
        links.ginnyRonFleur4,
        second.ginnyLucius,
        second.ginnyMolly,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        second.ginnyHarrySaved,
        links.ginnyNeville4,
        links.ginnyRonFleur4,
        links.ginnyPig4,
        second.ginnyRiddle,
      ],
    },
  ],
  'neville-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 71,
      film: 4,
      value: [
        links.nevilleHermioneStop4,
        azkabanReturning.nevilleSnape,
        azkabanReturning.nevilleLupin,
        first.nevilleHarryBall,
        first.nevilleDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 72,
      value: [
        links.nevilleHermioneStop4,
        links.nevilleMoody4,
        azkabanReturning.nevilleSnape,
        azkabanReturning.nevilleLupin,
        azkabanReturning.nevilleTrevor,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.nevilleHermioneStop4,
        links.nevilleGinny4,
        links.nevilleMoody4,
        azkabanReturning.nevilleSnape,
        azkabanReturning.nevilleLupin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.nevilleFather4,
        links.nevilleHermioneStop4,
        links.nevilleGinny4,
        links.nevilleMoody4,
        azkabanReturning.nevilleSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.nevilleFather4,
        links.nevilleImpostor4,
        links.nevilleHermioneStop4,
        links.nevilleGinny4,
        azkabanReturning.nevilleSnape,
      ],
    },
  ],
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      value: [
        azkabanReturning.dumbledoreHarryBelieved,
        azkabanReturning.dumbledoreHermione,
        azkabanReturning.dumbledoreHagridPost,
        links.dumbledoreMoody4,
        first.dumbledoreMcgonagallDeputy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        azkabanReturning.dumbledoreHarryBelieved,
        links.dumbledoreDobby4,
        azkabanReturning.dumbledoreHagridPost,
        links.dumbledoreMoody4,
        first.dumbledoreMcgonagallDeputy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        azkabanReturning.dumbledoreHarryBelieved,
        links.dumbledoreDobby4,
        links.dumbledoreHagridResign4,
        links.dumbledoreMoody4,
        first.dumbledoreMcgonagallDeputy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        azkabanReturning.dumbledoreHarryBelieved,
        links.dumbledoreSnapeSpy4,
        links.dumbledoreDobby4,
        links.dumbledoreHagridResign4,
        links.dumbledoreMoody4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.dumbledoreHarrySaved4,
        links.dumbledoreImpostor4,
        links.dumbledoreSnapeSpy4,
        links.dumbledoreHagridResign4,
        links.dumbledoreDobby4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.dumbledoreHarrySaved4,
        links.dumbledoreFudgeBreak4,
        links.dumbledoreImpostor4,
        links.dumbledoreSnapeSpy4,
        links.dumbledoreHagridResign4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: [
        links.dumbledoreHarrySaved4,
        links.dumbledoreCedric4,
        links.dumbledoreImpostor4,
        links.dumbledoreSnapeSpy4,
        first.dumbledoreMcgonagallDeputy,
      ],
    },
  ],
  'minerva-mcgonagall': [
    {
      ...NOT_SHOWN,
      chapter: 70,
      value: [
        first.mcgonagallDumbledoreHead,
        azkabanReturning.mcgonagallHermioneTurner,
        azkabanReturning.mcgonagallHarryBroomBack,
        links.mcgonagallDracoFerret4,
        azkabanReturning.mcgonagallSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryTask4,
        azkabanReturning.mcgonagallHermioneTurner,
        links.mcgonagallDracoFerret4,
        azkabanReturning.mcgonagallSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryTask4,
        links.mcgonagallImpostor4,
        links.mcgonagallDracoFerret4,
        azkabanReturning.mcgonagallHermioneTurner,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        first.mcgonagallDumbledoreHead,
        links.mcgonagallHarryTask4,
        links.mcgonagallFudge4,
        links.mcgonagallImpostor4,
        links.mcgonagallDracoFerret4,
      ],
    },
  ],
  'severus-snape': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        azkabanReturning.snapeHarryShack,
        azkabanReturning.snapeSirius,
        azkabanReturning.snapeLupinSecret,
        links.snapeHermioneTeeth4,
        azkabanReturning.snapeNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.snapeHarryPotion4,
        azkabanReturning.snapeSirius,
        azkabanReturning.snapeLupinSecret,
        links.snapeHermioneTeeth4,
        azkabanReturning.snapeNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.snapeDumbledoreSpy4,
        links.snapeHarryPotion4,
        links.snapeKarkaroff4,
        azkabanReturning.snapeSirius,
        links.snapeHermioneTeeth4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.snapeDumbledoreSpy4,
        links.snapeHarryPotion4,
        links.snapeKarkaroff4,
        links.snapeImpostor4,
        azkabanReturning.snapeSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.snapeDumbledoreSpy4,
        links.snapeSiriusHands4,
        links.snapeFudgeMark4,
        links.snapeHarryPotion4,
        links.snapeKarkaroff4,
      ],
    },
  ],
  'rubeus-hagrid': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: [
        links.hagridHarryDragons4,
        links.hagridMaxime4,
        azkabanReturning.hagridBuckbeakFree,
        azkabanReturning.hagridLucius,
        azkabanReturning.hagridDumbledorePost,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      value: [
        links.hagridHarryDragons4,
        links.hagridMaximeGiant4,
        azkabanReturning.hagridBuckbeakFree,
        azkabanReturning.hagridLucius,
        azkabanReturning.hagridDumbledorePost,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.hagridHarryDragons4,
        links.hagridMaximeGiant4,
        links.hagridDumbledoreStay4,
        links.hagridMother4,
        links.hagridRita4,
      ],
    },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [
        links.voldemortHarryPlan4,
        links.voldemortPettigrewNurse4,
        links.voldemortNagini4,
        links.voldemortFrank4,
        links.voldemortBertha4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 89,
      value: [
        links.voldemortHarryBlood4,
        links.voldemortPettigrewNurse4,
        links.voldemortCedric4,
        links.voldemortNagini4,
        links.voldemortBertha4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [
        links.voldemortHarryBlood4,
        links.voldemortPettigrewHand4,
        links.voldemortCedric4,
        links.voldemortLucius4,
        links.voldemortFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.voldemortHarryDuel4,
        links.voldemortPettigrewHand4,
        links.voldemortCedric4,
        links.voldemortLucius4,
        links.voldemortFather4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.voldemortHarryDuel4,
        links.voldemortPettigrewHand4,
        links.voldemortImpostor4,
        links.voldemortCedric4,
        links.voldemortLucius4,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.voldemortHarryDuel4,
        links.voldemortPettigrewHand4,
        links.voldemortImpostor4,
        links.voldemortCedric4,
        links.voldemortFather4,
      ],
    },
  ],
  'vernon-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 60,
      value: [
        links.vernonSiriusLetter4,
        azkabanReturning.vernonHarryForm,
        azkabanReturning.vernonMarge,
        first.vernonPetunia,
        first.vernonDudley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 61,
      value: [
        links.vernonSiriusLetter4,
        links.vernonArthur4,
        azkabanReturning.vernonHarryForm,
        first.vernonPetunia,
        first.vernonDudley,
      ],
    },
  ],
  'dudley-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 62,
      value: [
        links.dudleyFred4,
        links.dudleyArthur4,
        first.dudleyPetunia,
        first.dudleyVernon,
        first.dudleyHarry,
      ],
    },
  ],
  'petunia-dursley': [
    {
      ...NOT_SHOWN,
      chapter: 61,
      value: [
        links.petuniaDudleyTongue4,
        first.petuniaVernon,
        first.petuniaHarryKnew,
        azkabanReturning.petuniaMarge,
      ],
    },
  ],
  'filch': [
    {
      ...NOT_SHOWN,
      chapter: 82,
      value: [
        links.filchPeevesEgg4,
        azkabanReturning.filchFatLady,
        azkabanReturning.filchSirius,
        azkabanReturning.filchFred,
        second.filchNorrisPetrified,
      ],
    },
  ],
  'ollivander': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        first.ollivanderHarry,
        links.ollivanderCedric4,
        links.ollivanderFleur4,
        links.ollivanderKrum4,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
