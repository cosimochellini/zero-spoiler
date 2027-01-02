import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the tournament’s schools and creatures.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletTournamentLinks = {
  // madame-maxime
  maximeRonWood: {
    character: 'ron-weasley',
    type: {
      en: 'Boy her student asks about her',
      it: 'Ragazzo a cui una studentessa chiede di lei',
    },
    summary: {
      en: 'After the World Cup a lost student asks Ron in French where Madame Maxime is. He does not understand.',
      it: 'Dopo la Coppa del Mondo una studentessa che si è persa chiede a Ron in francese dov’è Madame Maxime. Lui non capisce.',
    },
  },
  maximeHermioneWood: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who knows her school',
      it: 'Ragazza che conosce la sua scuola',
    },
    summary: {
      en: 'Hermione hears the student talk, and works out that she comes from Beauxbatons.',
      it: 'Hermione sente parlare la studentessa, e capisce che viene da Beauxbatons.',
    },
  },
  maximeDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who welcomes her', it: 'Preside che la accoglie' },
    summary: {
      en: 'Madame Maxime brings her students to Hogwarts for the tournament, and Dumbledore welcomes her.',
      it: 'Madame Maxime porta i suoi studenti a Hogwarts per il torneo, e Silente le dà il benvenuto.',
    },
  },
  maximeHagridHorses: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who looks after her horses',
      it: 'Uomo che si occupa dei suoi cavalli',
    },
    summary: {
      en: 'Madame Maxime’s flying horses are very strong. Dumbledore assures her that Hagrid can handle them.',
      it: 'I cavalli alati di Madame Maxime sono molto forti. Silente le assicura che Hagrid sa come trattarli.',
    },
  },
  maximeFleur: {
    character: 'fleur-delacour',
    type: {
      en: 'Student chosen as champion',
      it: 'Studentessa scelta come campionessa',
    },
    summary: {
      en: 'Fleur comes to Hogwarts with Madame Maxime, and competes in the tournament for Beauxbatons.',
      it: 'Fleur arriva a Hogwarts con Madame Maxime, e partecipa al torneo per Beauxbatons.',
    },
  },
  maximeHarry: {
    character: 'harry-potter',
    type: { en: 'Champion she objects to', it: 'Campione a cui si oppone' },
    summary: {
      en: 'Madame Maxime protests when Harry is chosen too. She does not believe that he did not enter his own name.',
      it: 'Madame Maxime protesta quando viene scelto anche Harry. Non crede che non sia stato lui a mettere il suo nome.',
    },
  },
  maximeHagridDragons: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who shows her the dragons',
      it: 'Uomo che le mostra i draghi',
    },
    summary: {
      en: 'Hagrid wants to impress Madame Maxime. At night he takes her to see the dragons of the first task, which are still a secret.',
      it: 'Hagrid vuole fare colpo su Madame Maxime. Di notte la porta a vedere i draghi della prima prova, che sono ancora un segreto.',
    },
  },
  maximeHagridBall: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who is fond of her', it: 'Uomo a cui lei piace' },
    summary: {
      en: 'Hagrid is very taken with Madame Maxime. The two dance together at the Yule Ball.',
      it: 'Madame Maxime piace molto a Hagrid. I due ballano insieme al Ballo del Ceppo.',
    },
  },
  maximeHagridGiant: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who offends her', it: 'Uomo che la offende' },
    summary: {
      en: 'Hagrid tells Madame Maxime that he is half-giant, and that he thinks she is too. She says that she only has big bones, and walks away.',
      it: 'Hagrid confida a Madame Maxime di essere un mezzogigante, e dice che secondo lui lo è anche lei. Lei risponde che ha solo le ossa grosse, e se ne va.',
    },
  },
  maximeFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who suspects her',
      it: 'Ministro che sospetta di lei',
    },
    summary: {
      en: 'Crouch disappears near the Beauxbatons carriage. Fudge suspects Madame Maxime, because of what people say about her giant blood.',
      it: 'Crouch sparisce vicino alla carrozza di Beauxbatons. Caramell sospetta di Madame Maxime, per quello che si dice del suo sangue di gigante.',
    },
  },
  maximeDumbledoreDefends: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who defends her', it: 'Preside che la difende' },
    summary: {
      en: 'Fudge speaks badly of Madame Maxime. Dumbledore says that she is a very able headmistress and an excellent dancer.',
      it: 'Caramell parla male di Madame Maxime. Silente risponde che è un’ottima preside e una ballerina eccellente.',
    },
  },
  maximeHagridMission: {
    character: 'rubeus-hagrid',
    type: { en: 'Man she makes peace with', it: 'Uomo con cui fa pace' },
    summary: {
      en: 'Madame Maxime and Hagrid quarrel after the Yule Ball. By the summer they have made up, and have an errand to do together.',
      it: 'Madame Maxime e Hagrid litigano dopo il Ballo del Ceppo. Prima dell’estate hanno fatto pace, e hanno una cosa da fare insieme.',
    },
  },
  // blast-ended-skrewts
  skrewtsHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who raises them', it: 'Uomo che li alleva' },
    summary: {
      en: 'Hagrid is fond of the skrewts, though they burn and sting. He makes his students look after them.',
      it: 'Hagrid è affezionato agli Schiopodi, anche se bruciano e pungono. Li fa accudire ai suoi studenti.',
    },
  },
  skrewtsDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Student who sees no use in them',
      it: 'Studente che li trova inutili',
    },
    summary: {
      en: 'Draco asks Hagrid what the point of the skrewts is. He makes fun of them in front of the class.',
      it: 'Draco chiede a Hagrid a che cosa servono gli Schiopodi. Li prende in giro davanti alla classe.',
    },
  },
  skrewtsRita: {
    character: 'rita-skeeter',
    type: {
      en: 'Journalist who shows interest in them',
      it: 'Giornalista che si interessa a loro',
    },
    summary: {
      en: 'Rita meets the skrewts during one of Hagrid’s lessons. She says that she would like to interview him about them.',
      it: 'Rita vede gli Schiopodi durante una lezione di Hagrid. Gli dice che vorrebbe intervistarlo su di loro.',
    },
  },
  skrewtsHarry: {
    character: 'harry-potter',
    type: {
      en: 'Champion one of them attacks',
      it: 'Campione attaccato da uno di loro',
    },
    summary: {
      en: 'In the maze of the third task Harry meets a huge skrewt. Its armour throws back his spells, so he aims at its belly.',
      it: 'Nel labirinto della terza prova Harry incontra uno Schiopodo enorme. La corazza respinge gli incantesimi, e lui mira alla pancia.',
    },
  },
  // poliakoff
  poliakoffKarkaroff: {
    character: 'igor-karkaroff',
    type: { en: 'Headmaster who scolds him', it: 'Preside che lo sgrida' },
    summary: {
      en: 'Poliakoff asks for some wine. Karkaroff says that the offer was not for him, and scolds him for his dirty robes.',
      it: 'Poliakoff chiede del vino. Karkaroff gli dice che l’offerta non era per lui, e lo sgrida per la veste sporca.',
    },
  },
  poliakoffKrum: {
    character: 'viktor-krum',
    type: {
      en: 'Schoolmate who gets all the attention',
      it: 'Compagno di scuola che ha tutte le attenzioni',
    },
    summary: {
      en: 'Poliakoff and Krum come to Hogwarts together. Karkaroff is kind only to Krum, and it is Krum the goblet chooses.',
      it: 'Poliakoff e Krum arrivano insieme a Hogwarts. Karkaroff è gentile solo con Krum, ed è Krum che il calice sceglie.',
    },
  },
  poliakoffHarry: {
    character: 'harry-potter',
    type: { en: 'Famous boy he points at', it: 'Ragazzo famoso che indica' },
    summary: {
      en: 'Poliakoff recognises Harry. He points at the scar on his forehead.',
      it: 'Poliakoff riconosce Harry. Indica la cicatrice che ha sulla fronte.',
    },
  },
  // gregorovitch
  gregorovitchKrum: {
    character: 'viktor-krum',
    type: { en: 'Customer', it: 'Cliente' },
    summary: {
      en: 'The wand that Krum uses in the tournament was made by Gregorovitch.',
      it: 'La bacchetta che Krum usa nel torneo l’ha fatta Gregorovitch.',
    },
  },
  gregorovitchOllivander: {
    character: 'ollivander',
    type: { en: 'Fellow wand maker', it: 'Collega che fabbrica bacchette' },
    summary: {
      en: 'Ollivander recognises Gregorovitch’s work at once. He admires it, but he does not quite like its style.',
      it: 'Olivander riconosce subito il lavoro di Gregorovitch. Lo ammira, ma lo stile non lo convince del tutto.',
    },
  },
  // hungarian-horntail
  horntailHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who shows her to Harry',
      it: 'Uomo che lo mostra a Harry',
    },
    summary: {
      en: 'Before the first task Hagrid takes Harry into the forest at night, and shows him the dragons.',
      it: 'Prima della prima prova Hagrid porta Harry nella foresta di notte, e gli mostra i draghi.',
    },
  },
  horntailCharlie: {
    character: 'charlie-weasley',
    type: {
      en: 'Keeper who looks after her',
      it: 'Guardiano che si occupa di lui',
    },
    summary: {
      en: 'Charlie is one of the wizards who look after the dragons. He warns Hagrid to keep away from the Horntail.',
      it: 'Charlie è uno dei maghi che si occupano dei draghi. Avverte Hagrid di stare lontano dall’Ungaro Spinato.',
    },
  },
  horntailHarry: {
    character: 'harry-potter',
    type: { en: 'Champion who faces her', it: 'Campione che lo affronta' },
    summary: {
      en: 'Harry has to take a golden egg from the Horntail. He calls his broom to him, and wins the egg by flying.',
      it: 'Harry deve prendere un uovo d’oro all’Ungaro Spinato. Chiama a sé la sua scopa, e conquista l’uovo volando.',
    },
  },
  // chinese-fireball
  fireballCharlie: {
    character: 'charlie-weasley',
    type: {
      en: 'Keeper who looks after her',
      it: 'Guardiano che si occupa di lui',
    },
    summary: {
      en: 'Charlie helps to bring the Chinese Fireball to Hogwarts. He tells Hagrid what breed she is.',
      it: 'Charlie aiuta a portare il Petardo Cinese a Hogwarts. Spiega a Hagrid di che razza è.',
    },
  },
  fireballHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who comes to admire her',
      it: 'Uomo che viene ad ammirarlo',
    },
    summary: {
      en: 'Hagrid loves dragons. He comes into the forest at night to see the Fireball and the other three.',
      it: 'Hagrid adora i draghi. Va nella foresta di notte a vedere il Petardo Cinese e gli altri tre.',
    },
  },
  fireballKrum: {
    character: 'viktor-krum',
    type: { en: 'Champion who faces her', it: 'Campione che lo affronta' },
    summary: {
      en: 'Krum picks a small model of the Fireball out of a bag. He has to take the golden egg that she guards.',
      it: 'Krum pesca da un sacchetto un modellino del Petardo Cinese. Deve prendere l’uovo d’oro che il drago protegge.',
    },
  },
  fireballKrumEyes: {
    character: 'viktor-krum',
    type: {
      en: 'Champion who blinds her for a moment',
      it: 'Campione che lo acceca per un momento',
    },
    summary: {
      en: 'Krum hits the Fireball in the eyes with a spell. He gets the golden egg, but she tramples half of her own eggs and he loses points.',
      it: 'Krum colpisce il Petardo Cinese agli occhi con un incantesimo. Prende l’uovo d’oro, ma il drago calpesta metà delle sue uova e lui perde punti.',
    },
  },
  // swedish-short-snout
  shortSnoutCharlie: {
    character: 'charlie-weasley',
    type: {
      en: 'Keeper who looks after her',
      it: 'Guardiano che si occupa di lui',
    },
    summary: {
      en: 'Charlie comes to Hogwarts with the dragons of the first task. The Short-Snout is one of them.',
      it: 'Charlie va a Hogwarts con i draghi della prima prova. Il Grugnocorto Svedese è uno di loro.',
    },
  },
  shortSnoutHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who comes to admire her',
      it: 'Uomo che viene ad ammirarlo',
    },
    summary: {
      en: 'Hagrid stands in the forest looking at the dragons, and asks Charlie about their breeds.',
      it: 'Hagrid resta nella foresta a guardare i draghi, e chiede a Charlie di che razze sono.',
    },
  },
  shortSnoutCedric: {
    character: 'cedric-diggory',
    type: { en: 'Champion who faces her', it: 'Campione che lo affronta' },
    summary: {
      en: 'Cedric draws the Short-Snout for the first task. He has to take a golden egg from her.',
      it: 'A Cedric tocca il Grugnocorto Svedese nella prima prova. Deve prendergli un uovo d’oro.',
    },
  },
  shortSnoutCedricDog: {
    character: 'cedric-diggory',
    type: { en: 'Champion she burns', it: 'Campione che ustiona' },
    summary: {
      en: 'Cedric turns a rock into a dog to distract the Short-Snout. She loses interest in it and burns his face, but he gets the egg.',
      it: 'Cedric trasforma una roccia in un cane per distrarre il Grugnocorto. Il drago si stanca del cane e gli ustiona il viso, ma lui prende l’uovo.',
    },
  },
  // common-welsh-green
  welshGreenCharlie: {
    character: 'charlie-weasley',
    type: {
      en: 'Keeper who looks after her',
      it: 'Guardiano che si occupa di lui',
    },
    summary: {
      en: 'Charlie and the other keepers guard the Welsh Green in the forest until the first task.',
      it: 'Charlie e gli altri guardiani sorvegliano il Gallese Verde nella foresta fino alla prima prova.',
    },
  },
  welshGreenHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who comes to admire her',
      it: 'Uomo che viene ad ammirarlo',
    },
    summary: {
      en: 'Hagrid goes to look at the dragons in secret, and the Welsh Green is among them.',
      it: 'Hagrid va a guardare i draghi di nascosto, e tra loro c’è il Gallese Verde.',
    },
  },
  welshGreenFleur: {
    character: 'fleur-delacour',
    type: { en: 'Champion who faces her', it: 'Campionessa che lo affronta' },
    summary: {
      en: 'Fleur finds the Welsh Green in the bag of models. She has to get past her to a golden egg.',
      it: 'Fleur trova il Gallese Verde nel sacchetto dei modellini. Deve superarlo per prendere un uovo d’oro.',
    },
  },
  welshGreenFleurSleep: {
    character: 'fleur-delacour',
    type: {
      en: 'Champion who sends her to sleep',
      it: 'Campionessa che lo addormenta',
    },
    summary: {
      en: 'Fleur sends the Welsh Green to sleep with a charm. The dragon snores out a flame and sets her skirt on fire, but she gets the egg.',
      it: 'Fleur addormenta il Gallese Verde con un incantesimo. Il drago russa, una fiammata le incendia la gonna, ma lei prende l’uovo.',
    },
  },
  // gabrielle-delacour
  gabrielleFleur: {
    character: 'fleur-delacour',
    type: { en: 'Older sister', it: 'Sorella maggiore' },
    summary: {
      en: 'Gabrielle is the person Fleur has to save in the second task. Fleur does not reach her, and is very frightened for her.',
      it: 'Gabrielle è la persona che Fleur deve salvare nella seconda prova. Fleur non la raggiunge, e ha molta paura per lei.',
    },
  },
  gabrielleHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who saves her', it: 'Ragazzo che la salva' },
    summary: {
      en: 'Harry finds Gabrielle tied up at the bottom of the lake. Nobody comes for her, so he takes her to the surface himself.',
      it: 'Harry trova Gabrielle legata in fondo al lago. Nessuno viene a prenderla, e allora la porta in superficie lui.',
    },
  },
  gabrielleRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who is saved with her',
      it: 'Ragazzo salvato insieme a lei',
    },
    summary: {
      en: 'Harry pulls Ron and Gabrielle up through the water together. Ron helps her too.',
      it: 'Harry riporta in superficie Ron e Gabrielle insieme. Anche Ron la aiuta.',
    },
  },
  gabrielleHarryWave: {
    character: 'harry-potter',
    type: { en: 'Boy she waves to', it: 'Ragazzo che saluta con la mano' },
    summary: {
      en: 'Harry has saved Gabrielle from the lake. She comes to Hogwarts again for the third task, and waves to him.',
      it: 'Harry ha salvato Gabrielle dal lago. Lei torna a Hogwarts per la terza prova, e lo saluta con la mano.',
    },
  },
  // murcus
  murcusDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Judge she reports to', it: 'Giudice a cui riferisce' },
    summary: {
      en: 'Dumbledore speaks the language of the merpeople. Murcus tells him what happened at the bottom of the lake.',
      it: 'Silente parla la lingua dei Maridi. Murcus gli racconta che cosa è successo in fondo al lago.',
    },
  },
  murcusHarry: {
    character: 'harry-potter',
    type: {
      en: 'Champion she speaks up for',
      it: 'Campione in favore del quale parla',
    },
    summary: {
      en: 'Murcus says that Harry found the prisoners first, and stayed to see them all safe. The judges give him more points for it.',
      it: 'Murcus dice che Harry ha trovato i prigionieri per primo, ed è rimasto per salvarli tutti. Per questo i giudici gli danno più punti.',
    },
  },
  // maze-sphinx
  mazeSphinxHarry: {
    character: 'harry-potter',
    type: {
      en: 'Champion who solves her riddle',
      it: 'Campione che risolve il suo indovinello',
    },
    summary: {
      en: 'Harry can answer the sphinx’s riddle or walk away. He answers, and he gets it right.',
      it: 'Harry può rispondere all’indovinello della sfinge o andarsene. Risponde, e indovina.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletTournamentLinks

export const gobletTournamentRelationships = {
  'madame-maxime': [
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [links.maximeRonWood, links.maximeHermioneWood],
    },
    {
      ...NOT_SHOWN,
      chapter: 72,
      value: [
        links.maximeDumbledore,
        links.maximeHagridHorses,
        links.maximeRonWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [
        links.maximeFleur,
        links.maximeDumbledore,
        links.maximeHagridHorses,
        links.maximeRonWood,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      value: [
        links.maximeFleur,
        links.maximeHarry,
        links.maximeDumbledore,
        links.maximeHagridHorses,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [
        links.maximeHagridDragons,
        links.maximeFleur,
        links.maximeHarry,
        links.maximeDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: [
        links.maximeHagridBall,
        links.maximeFleur,
        links.maximeDumbledore,
        links.maximeHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 81,
      value: [
        links.maximeHagridGiant,
        links.maximeFleur,
        links.maximeDumbledore,
        links.maximeHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 86,
      value: [
        links.maximeHagridGiant,
        links.maximeFudge,
        links.maximeDumbledoreDefends,
        links.maximeFleur,
        links.maximeHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.maximeHagridMission,
        links.maximeFleur,
        links.maximeDumbledoreDefends,
        links.maximeFudge,
        links.maximeHarry,
      ],
    },
  ],
  'blast-ended-skrewts': [
    {
      ...NOT_SHOWN,
      chapter: 70,
      value: [links.skrewtsHagrid, links.skrewtsDraco],
    },
    {
      ...NOT_SHOWN,
      chapter: 79,
      value: [links.skrewtsHagrid, links.skrewtsDraco, links.skrewtsRita],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.skrewtsHagrid,
        links.skrewtsHarry,
        links.skrewtsDraco,
        links.skrewtsRita,
      ],
    },
  ],
  'poliakoff': [
    {
      ...NOT_SHOWN,
      chapter: 73,
      value: [
        links.poliakoffKarkaroff,
        links.poliakoffKrum,
        links.poliakoffHarry,
      ],
    },
  ],
  'gregorovitch': [
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [links.gregorovitchKrum, links.gregorovitchOllivander],
    },
  ],
  'hungarian-horntail': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [links.horntailHagrid, links.horntailCharlie],
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      film: 4,
      value: [links.horntailHarry, links.horntailHagrid],
    },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [links.horntailHarry, links.horntailCharlie, links.horntailHagrid],
    },
  ],
  'chinese-fireball': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [links.fireballCharlie, links.fireballHagrid],
    },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: [links.fireballKrum] },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.fireballKrumEyes,
        links.fireballCharlie,
        links.fireballHagrid,
      ],
    },
  ],
  'swedish-short-snout': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [links.shortSnoutCharlie, links.shortSnoutHagrid],
    },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: [links.shortSnoutCedric] },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.shortSnoutCedricDog,
        links.shortSnoutCharlie,
        links.shortSnoutHagrid,
      ],
    },
  ],
  'common-welsh-green': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      value: [links.welshGreenCharlie, links.welshGreenHagrid],
    },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: [links.welshGreenFleur] },
    {
      ...NOT_SHOWN,
      chapter: 78,
      value: [
        links.welshGreenFleurSleep,
        links.welshGreenCharlie,
        links.welshGreenHagrid,
      ],
    },
  ],
  'gabrielle-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: [links.gabrielleFleur, links.gabrielleHarry, links.gabrielleRon],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.gabrielleFleur,
        links.gabrielleHarryWave,
        links.gabrielleRon,
      ],
    },
  ],
  'murcus': [
    {
      ...NOT_SHOWN,
      chapter: 83,
      value: [links.murcusDumbledore, links.murcusHarry],
    },
  ],
  'maze-sphinx': [
    { ...NOT_SHOWN, chapter: 88, value: [links.mazeSphinxHarry] },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
