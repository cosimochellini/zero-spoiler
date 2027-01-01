import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the fourth story’s last characters.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletLastLinks = {
  // frank-bryce
  frankBryceVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Wizard who kills him', it: 'Mago che lo uccide' },
    summary: {
      en: 'Frank Bryce finds Voldemort hiding in an old house. Voldemort kills him with a curse.',
      it: 'Frank Bryce trova Voldemort nascosto in una vecchia casa. Voldemort lo uccide con una maledizione.',
    },
  },
  frankBryceNagini: {
    character: 'nagini',
    type: { en: 'Snake that gives him away', it: 'Serpente che lo tradisce' },
    summary: {
      en: 'Frank Bryce is listening outside the door when Nagini slides past him. She tells her master that he is there.',
      it: 'Frank Bryce sta origliando dietro la porta quando Nagini gli passa accanto. È lei ad avvertire il suo padrone.',
    },
  },
  frankBrycePeter: {
    character: 'peter-pettigrew',
    type: { en: 'Servant he overhears', it: 'Servitore che sente parlare' },
    summary: {
      en: 'Frank Bryce hears Peter and Voldemort talk about their plans. They need a boy for them.',
      it: 'Frank Bryce sente Peter e Voldemort parlare dei loro piani. Hanno bisogno di un ragazzo.',
    },
  },
  frankBryceMrRiddle: {
    character: 'mr-riddle',
    type: { en: 'Man he worked for', it: 'Uomo per cui lavorava' },
    summary: {
      en: 'Frank Bryce is the gardener of the Riddle family. When they are found dead, the police arrest him, and then let him go.',
      it: 'Frank Bryce è il giardiniere della famiglia Riddle. Quando li trovano morti la polizia lo arresta, e poi lo lascia andare.',
    },
  },
  frankBryceDot: {
    character: 'dot',
    type: {
      en: 'Villager who thinks he is guilty',
      it: 'Donna del villaggio che lo crede colpevole',
    },
    summary: {
      en: 'Dot has known Frank Bryce since he was a boy. She is sure that he killed the Riddles.',
      it: 'Dot conosce Frank Bryce da quando era bambino. È sicura che sia stato lui a uccidere i Riddle.',
    },
  },
  frankBryceHarryDream: {
    character: 'harry-potter',
    type: {
      en: 'Boy who dreams of his death',
      it: 'Ragazzo che sogna la sua morte',
    },
    summary: {
      en: 'Harry sees Frank Bryce’s death in a dream. He wakes up with his scar hurting.',
      it: 'Harry vede in sogno la morte di Frank Bryce. Si sveglia con la cicatrice che fa male.',
    },
  },
  frankBryceHarryEcho: {
    character: 'harry-potter',
    type: {
      en: 'Boy he helps after his death',
      it: 'Ragazzo che aiuta dopo la morte',
    },
    summary: {
      en: 'Harry saw Frank Bryce die in a dream. In his duel with Voldemort, an echo of Frank Bryce comes out of the wand and helps Harry escape.',
      it: 'Harry ha visto in sogno la morte di Frank Bryce. Nel duello con Voldemort, un’eco di Frank Bryce esce dalla bacchetta e aiuta Harry a fuggire.',
    },
  },
  // dot
  dotFrankBryce: {
    character: 'frank-bryce',
    type: { en: 'Neighbour she accuses', it: 'Vicino che accusa' },
    summary: {
      en: 'Dot remembers Frank Bryce’s temper when he was a boy. She says that he killed the Riddles, whatever the police think.',
      it: 'Dot ricorda il caratteraccio di Frank Bryce da bambino. Dice che è stato lui a uccidere i Riddle, qualunque cosa pensi la polizia.',
    },
  },
  dotMrRiddle: {
    character: 'mr-riddle',
    type: { en: 'Rich man of her village', it: 'Riccone del suo villaggio' },
    summary: {
      en: 'Mr Riddle and his family are found dead. That night Dot talks about it at the pub with the rest of the village.',
      it: 'Il signor Riddle e la sua famiglia vengono trovati morti. Quella sera Dot ne parla al pub con il resto del villaggio.',
    },
  },
  // nagini
  naginiVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who speaks her language',
      it: 'Padrone che parla la sua lingua',
    },
    summary: {
      en: 'Voldemort understands what Nagini says to him. She is with him in the old house on the night Frank Bryce finds them.',
      it: 'Voldemort capisce quello che Nagini gli dice. Lei è con lui nella vecchia casa la notte in cui Frank Bryce li trova.',
    },
  },
  naginiFrankBryce: {
    character: 'frank-bryce',
    type: {
      en: 'Man she finds at the door',
      it: 'Uomo che trova dietro la porta',
    },
    summary: {
      en: 'Nagini sees Frank Bryce listening in the corridor. She tells Voldemort, who kills him.',
      it: 'Nagini vede Frank Bryce che origlia in corridoio. Lo dice a Voldemort, che lo uccide.',
    },
  },
  naginiPeter: {
    character: 'peter-pettigrew',
    type: {
      en: 'Servant she might get to eat',
      it: 'Servitore che rischia di finirle in pasto',
    },
    summary: {
      en: 'Peter makes a mistake, and Voldemort threatens to feed him to Nagini. In the end he spares him.',
      it: 'Peter fa un errore, e Voldemort minaccia di darlo in pasto a Nagini. Alla fine lo risparmia.',
    },
  },
  naginiHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy her master promises her',
      it: 'Ragazzo che il padrone le promette',
    },
    summary: {
      en: 'In the graveyard Nagini circles around Harry. Voldemort has promised him to her, but Harry escapes.',
      it: 'Nel cimitero Nagini striscia intorno a Harry. Voldemort glielo ha promesso in pasto, ma Harry fugge.',
    },
  },
  // mr-riddle
  mrRiddleWife: {
    character: 'mrs-riddle',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Mr and Mrs Riddle live in the big house above Little Hangleton. They die on the same night and share a grave.',
      it: 'I signori Riddle vivono nella grande casa sopra Little Hangleton. Muoiono la stessa notte e hanno una sola tomba.',
    },
  },
  mrRiddleWifeGrave: {
    character: 'mrs-riddle',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Mr Riddle is buried with his wife, in the graveyard where Voldemort returns.',
      it: 'Il signor Riddle è sepolto con la moglie, nel cimitero in cui ritorna Voldemort.',
    },
  },
  mrRiddleFrankBryce: {
    character: 'frank-bryce',
    type: {
      en: 'Gardener who worked for him',
      it: 'Giardiniere che lavorava per lui',
    },
    summary: {
      en: 'Frank Bryce keeps the Riddles’ garden. The village blames him for their death, but the police find no proof.',
      it: 'Frank Bryce cura il giardino dei Riddle. Il villaggio dà a lui la colpa della loro morte, ma la polizia non trova prove.',
    },
  },
  mrRiddleSon: {
    character: 'tom-riddles-father',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mr Riddle’s son is buried with him. He is the father of Lord Voldemort.',
      it: 'Il figlio del signor Riddle è sepolto con lui. È il padre di Lord Voldemort.',
    },
  },
  mrRiddleVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Voldemort is the child of Mr Riddle’s son. He gets his body back beside the family grave.',
      it: 'Voldemort è il figlio del figlio del signor Riddle. Riacquista il suo corpo accanto alla tomba di famiglia.',
    },
  },
  // mrs-riddle
  mrsRiddleHusband: {
    character: 'mr-riddle',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mrs Riddle is found dead in the drawing room with her husband. Nobody can tell what killed them.',
      it: 'La signora Riddle viene trovata morta in salotto insieme al marito. Nessuno capisce che cosa li abbia uccisi.',
    },
  },
  mrsRiddleHusbandGrave: {
    character: 'mr-riddle',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mrs Riddle rests in the same grave as her husband and her son.',
      it: 'La signora Riddle riposa nella stessa tomba del marito e del figlio.',
    },
  },
  mrsRiddleFrankBryce: {
    character: 'frank-bryce',
    type: {
      en: 'Gardener who is blamed for her death',
      it: 'Giardiniere accusato della sua morte',
    },
    summary: {
      en: 'Frank Bryce has a key to the Riddles’ house. Many in the village think that he killed all three of them.',
      it: 'Frank Bryce ha una chiave di casa Riddle. Molti nel villaggio pensano che li abbia uccisi lui, tutti e tre.',
    },
  },
  mrsRiddleSon: {
    character: 'tom-riddles-father',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mrs Riddle’s son lies in the same grave. Lord Voldemort is his child.',
      it: 'Il figlio della signora Riddle riposa nella stessa tomba. Lord Voldemort è suo figlio.',
    },
  },
  mrsRiddleVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Grandson', it: 'Nipote' },
    summary: {
      en: 'Mrs Riddle is the mother of Voldemort’s father. Voldemort returns to the graveyard where she is buried.',
      it: 'La signora Riddle è la madre del padre di Voldemort. Voldemort torna nel cimitero dove lei è sepolta.',
    },
  },
  // mrs-figg
  mrsFiggHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she looks after', it: 'Ragazzo a cui bada' },
    summary: {
      en: 'The Dursleys leave Harry with Mrs Figg when they go out. He is bored by all the photographs of her cats.',
      it: 'Quando escono, i Dursley lasciano Harry dalla signora Figg. Lui si annoia con tutte le fotografie dei gatti.',
    },
  },
  mrsFiggVernon: {
    character: 'vernon-dursley',
    type: {
      en: 'Neighbour who leaves Harry with her',
      it: 'Vicino che le lascia Harry',
    },
    summary: {
      en: 'Vernon takes Dudley out for his birthday every year. Harry stays with Mrs Figg.',
      it: 'Ogni anno Vernon porta fuori Dudley per il suo compleanno. Harry resta dalla signora Figg.',
    },
  },
  mrsFiggPetunia: {
    character: 'petunia-dursley',
    type: {
      en: 'Neighbour who needs her help',
      it: 'Vicina che ha bisogno di lei',
    },
    summary: {
      en: 'On Dudley’s birthday Mrs Figg has a broken leg. Petunia does not know who else can take Harry.',
      it: 'Il giorno del compleanno di Dudley la signora Figg ha una gamba rotta. Petunia non sa a chi altro lasciare Harry.',
    },
  },
  mrsFiggDudley: {
    character: 'dudley-dursley',
    type: { en: 'Boy who knocks her down', it: 'Ragazzo che la butta a terra' },
    summary: {
      en: 'Mrs Figg crosses Privet Drive on her crutches. Dudley runs into her with his new bike.',
      it: 'La signora Figg attraversa Privet Drive con le stampelle. Dudley la investe con la sua bicicletta nuova.',
    },
  },
  // mr-crouchs-son
  crouchSonFather: {
    character: 'barty-crouch',
    type: {
      en: 'Father who sends him to prison',
      it: 'Padre che lo manda in prigione',
    },
    summary: {
      en: 'Crouch’s son is caught with a group of Death Eaters. His own father sends him to Azkaban.',
      it: 'Il figlio di Crouch viene catturato con un gruppo di Mangiamorte. È suo padre a mandarlo ad Azkaban.',
    },
  },
  crouchSonMother: {
    character: 'mrs-crouch',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Mrs Crouch visits her son in Azkaban with her husband. Soon after, she dies.',
      it: 'La signora Crouch va a trovare il figlio ad Azkaban con il marito. Poco dopo muore.',
    },
  },
  crouchSonSirius: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner who remembers him',
      it: 'Prigioniero che si ricorda di lui',
    },
    summary: {
      en: 'Sirius is in Azkaban when Crouch’s son is brought in. He hears him cry out for his mother.',
      it: 'Sirius è ad Azkaban quando arriva il figlio di Crouch. Lo sente chiamare la madre.',
    },
  },
  crouchSonFatherTrial: {
    character: 'barty-crouch',
    type: { en: 'Father who judges him', it: 'Padre che lo giudica' },
    summary: {
      en: 'In court the son begs for mercy and says that he is innocent. Crouch answers that he has no son.',
      it: 'In tribunale il figlio chiede pietà e dice di essere innocente. Crouch risponde che lui non ha figli.',
    },
  },
  crouchSonMotherTrial: {
    character: 'mrs-crouch',
    type: {
      en: 'Mother who weeps at his trial',
      it: 'Madre che piange al suo processo',
    },
    summary: {
      en: 'Mrs Crouch sobs all through her son’s trial. When she hears the sentence she faints.',
      it: 'La signora Crouch singhiozza per tutto il processo del figlio. Quando sente la condanna sviene.',
    },
  },
  crouchSonFrank: {
    character: 'frank-longbottom',
    type: {
      en: 'Auror he is accused of torturing',
      it: 'Auror che è accusato di aver torturato',
    },
    summary: {
      en: 'Crouch’s son is tried with three others for the torture of Frank Longbottom.',
      it: 'Il figlio di Crouch viene processato con altri tre per le torture a Frank Paciock.',
    },
  },
  crouchSonMoody: {
    character: 'alastor-moody',
    type: {
      en: 'Auror whose place he takes',
      it: 'Auror di cui prende il posto',
    },
    summary: {
      en: 'Crouch’s son shuts Moody in a trunk for the whole school year. He drinks Polyjuice Potion to look like him, and teaches in his place.',
      it: 'Il figlio di Crouch chiude Moody in un baule per tutto l’anno scolastico. Beve la Pozione Polisucco per avere il suo aspetto, e insegna al suo posto.',
    },
  },
  crouchSonHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he sends into a trap',
      it: 'Ragazzo che manda in trappola',
    },
    summary: {
      en: 'Crouch’s son puts Harry’s name in the goblet and helps him to win. The cup takes Harry to Voldemort.',
      it: 'Il figlio di Crouch mette il nome di Harry nel calice e lo aiuta a vincere. La coppa porta Harry da Voldemort.',
    },
  },
  crouchSonVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Voldemort gives Crouch’s son the task of bringing him Harry. He expects a great reward for it.',
      it: 'Voldemort affida al figlio di Crouch il compito di portargli Harry. Lui si aspetta una grande ricompensa.',
    },
  },
  crouchSonDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster who unmasks him', it: 'Preside che lo smaschera' },
    summary: {
      en: 'Dumbledore stops Crouch’s son as he is about to kill Harry. A potion makes him tell the truth.',
      it: 'Silente ferma il figlio di Crouch mentre sta per uccidere Harry. Una pozione lo costringe a dire la verità.',
    },
  },
  crouchSonFatherPrison: {
    character: 'barty-crouch',
    type: {
      en: 'Father who sends him to Azkaban',
      it: 'Padre che lo manda ad Azkaban',
    },
    summary: {
      en: 'Crouch sends his own son to Azkaban. Years later the two are both at Hogwarts, and the son is there under a false name.',
      it: 'Crouch manda il proprio figlio ad Azkaban. Anni dopo sono tutti e due a Hogwarts, e il figlio è lì sotto falso nome.',
    },
  },
  crouchSonFatherKilled: {
    character: 'barty-crouch',
    type: { en: 'Father he kills', it: 'Padre che uccide' },
    summary: {
      en: 'Crouch gets his son out of Azkaban and keeps him hidden at home under a curse. Once free, the son kills him.',
      it: 'Crouch fa uscire il figlio da Azkaban e lo tiene nascosto in casa con una maledizione. Una volta libero, il figlio lo uccide.',
    },
  },
  crouchSonMotherSwap: {
    character: 'mrs-crouch',
    type: {
      en: 'Mother who dies in his place',
      it: 'Madre che muore al suo posto',
    },
    summary: {
      en: 'Mrs Crouch is dying. She takes her son’s looks and stays in Azkaban, so that he can get out.',
      it: 'La signora Crouch sta morendo. Prende l’aspetto del figlio e resta ad Azkaban, così lui può uscire.',
    },
  },
  crouchSonFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who brings a Dementor',
      it: 'Ministro che porta un Dissennatore',
    },
    summary: {
      en: 'Fudge comes to see the prisoner with a Dementor at his side. It sucks out his soul before he can repeat his confession.',
      it: 'Caramell va dal prigioniero con un Dissennatore al fianco. Il Dissennatore gli succhia via l’anima prima che possa ripetere la confessione.',
    },
  },
  // mrs-crouch
  mrsCrouchHusband: {
    character: 'barty-crouch',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Crouch is an important man at the Ministry, so he and his wife are allowed to visit their son in Azkaban.',
      it: 'Crouch è un uomo importante del Ministero, e così lui e la moglie possono far visita al figlio ad Azkaban.',
    },
  },
  mrsCrouchSon: {
    character: 'mr-crouchs-son',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mrs Crouch’s son is sent to Azkaban. She falls ill, and dies not long after her visit to him.',
      it: 'Il figlio della signora Crouch viene mandato ad Azkaban. Lei si ammala, e muore poco dopo essere andata a trovarlo.',
    },
  },
  mrsCrouchSirius: {
    character: 'sirius-black',
    type: {
      en: 'Prisoner who sees her visit',
      it: 'Prigioniero che la vede passare',
    },
    summary: {
      en: 'Sirius watches from his cell as the Crouches go by on their visit. Years later he tells Harry about it.',
      it: 'Dalla sua cella Sirius vede passare i Crouch il giorno della visita. Anni dopo lo racconta a Harry.',
    },
  },
  mrsCrouchHusbandTrial: {
    character: 'barty-crouch',
    type: {
      en: 'Husband who sentences their son',
      it: 'Marito che condanna il figlio',
    },
    summary: {
      en: 'Mrs Crouch sits beside her husband at their son’s trial. He sends the boy to prison for life, and she faints.',
      it: 'La signora Crouch è seduta accanto al marito al processo del figlio. Lui condanna il ragazzo alla prigione a vita, e lei sviene.',
    },
  },
  mrsCrouchSonTrial: {
    character: 'mr-crouchs-son',
    type: { en: 'Son who calls to her', it: 'Figlio che la chiama' },
    summary: {
      en: 'In court her son cries out to her for help. Mrs Crouch can do nothing but weep.',
      it: 'In tribunale il figlio chiede aiuto a lei. La signora Crouch non può fare altro che piangere.',
    },
  },
  mrsCrouchSonSwap: {
    character: 'mr-crouchs-son',
    type: { en: 'Son she dies for', it: 'Figlio per cui muore' },
    summary: {
      en: 'Mrs Crouch drinks Polyjuice Potion to look like her son, and changes places with him. She dies in Azkaban, and is buried under his name.',
      it: 'La signora Crouch beve la Pozione Polisucco per avere l’aspetto del figlio e prende il suo posto. Muore ad Azkaban, e la seppelliscono con il nome di lui.',
    },
  },
  mrsCrouchHusbandWish: {
    character: 'barty-crouch',
    type: {
      en: 'Husband who grants her last wish',
      it: 'Marito che esaudisce il suo ultimo desiderio',
    },
    summary: {
      en: 'Mrs Crouch is dying, and asks her husband to save their son. He loves her, and agrees to free him.',
      it: 'La signora Crouch sta morendo, e chiede al marito di salvare il figlio. Lui la ama, e accetta di liberarlo.',
    },
  },
  mrsCrouchWinky: {
    character: 'winky',
    type: {
      en: 'House-elf who remembers her wish',
      it: 'Elfa domestica che ricorda il suo desiderio',
    },
    summary: {
      en: 'After Mrs Crouch’s death Winky looks after her son. She reminds Crouch that his wife wanted him to be free.',
      it: 'Dopo la morte della signora Crouch, Winky si occupa del figlio. Ricorda a Crouch che la moglie lo voleva libero.',
    },
  },
  // evan-rosier
  rosierSnape: {
    character: 'severus-snape',
    type: { en: 'School friend', it: 'Compagno di scuola' },
    summary: {
      en: 'At Hogwarts Rosier and Snape are in the same group of Slytherins. Sirius says that nearly all of them became Death Eaters.',
      it: 'A Hogwarts Rosier e Piton fanno parte dello stesso gruppo di Serpeverde. Sirius dice che quasi tutti sono diventati Mangiamorte.',
    },
  },
  rosierWilkes: {
    character: 'wilkes',
    type: {
      en: 'Death Eater who dies in the same year',
      it: 'Mangiamorte che muore lo stesso anno',
    },
    summary: {
      en: 'Rosier and Wilkes are at school together. The Aurors kill both of them in the year before Voldemort’s fall.',
      it: 'Rosier e Wilkes vanno a scuola insieme. Gli Auror li uccidono tutti e due nell’anno prima della caduta di Voldemort.',
    },
  },
  rosierVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he served', it: 'Padrone che serviva' },
    summary: {
      en: 'Rosier was one of Voldemort’s Death Eaters. He died before his master’s fall.',
      it: 'Rosier era uno dei Mangiamorte di Voldemort. Morì prima della caduta del suo padrone.',
    },
  },
  rosierVoldemortFilm: {
    character: 'lord-voldemort',
    type: { en: 'Master he served', it: 'Padrone che serviva' },
    summary: {
      en: 'Rosier was a Death Eater, one of Voldemort’s followers.',
      it: 'Rosier era un Mangiamorte, uno dei seguaci di Voldemort.',
    },
  },
  rosierMoody: {
    character: 'alastor-moody',
    type: { en: 'Auror he wounds', it: 'Auror che ferisce' },
    summary: {
      en: 'Rosier fights Moody before he dies. Moody says that Rosier took a piece of him with him.',
      it: 'Prima di morire Rosier combatte contro Moody. Moody dice che Rosier si è portato via un pezzo di lui.',
    },
  },
  rosierKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Death Eater who gives his name',
      it: 'Mangiamorte che fa il suo nome',
    },
    summary: {
      en: 'Karkaroff names Rosier in court to win his own freedom. It is no use, because Rosier is already dead.',
      it: 'Karkaroff fa il nome di Rosier in tribunale per ottenere la libertà. Non serve a niente, perché Rosier è già morto.',
    },
  },
  // wilkes
  wilkesSnape: {
    character: 'severus-snape',
    type: { en: 'School friend', it: 'Compagno di scuola' },
    summary: {
      en: 'Sirius tells Harry that Wilkes was in the same group of Slytherins as Snape at Hogwarts.',
      it: 'Sirius racconta a Harry che a Hogwarts Wilkes era nello stesso gruppo di Serpeverde di Piton.',
    },
  },
  wilkesRosier: {
    character: 'evan-rosier',
    type: {
      en: 'Companion killed in the same year',
      it: 'Compagno ucciso lo stesso anno',
    },
    summary: {
      en: 'Wilkes and Rosier both become Death Eaters, and both are killed by the Aurors.',
      it: 'Wilkes e Rosier entrano tutti e due nei Mangiamorte, e tutti e due vengono uccisi dagli Auror.',
    },
  },
  wilkesVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he served', it: 'Padrone che serviva' },
    summary: {
      en: 'Wilkes is among the Death Eaters who die before Voldemort’s fall.',
      it: 'Wilkes è tra i Mangiamorte che muoiono prima della caduta di Voldemort.',
    },
  },
  // avery
  averySnape: {
    character: 'severus-snape',
    type: { en: 'School friend', it: 'Compagno di scuola' },
    summary: {
      en: 'At Hogwarts Avery is in the same group of Slytherins as Snape. Years later Sirius tells Harry about them.',
      it: 'A Hogwarts Avery è nello stesso gruppo di Serpeverde di Piton. Anni dopo Sirius ne parla a Harry.',
    },
  },
  averySirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who does not believe his story',
      it: 'Uomo che non crede alla sua storia',
    },
    summary: {
      en: 'Sirius says that Avery wormed his way out of trouble, by claiming that he was under the Imperius Curse.',
      it: 'Sirius dice che Avery se l’è cavata con l’astuzia, sostenendo di essere sotto la Maledizione Imperius.',
    },
  },
  averyRosier: {
    character: 'evan-rosier',
    type: { en: 'School friend', it: 'Compagno di scuola' },
    summary: {
      en: 'Avery and Rosier are at Hogwarts together. Rosier dies fighting the Aurors, and Avery stays free.',
      it: 'Avery e Rosier sono a Hogwarts insieme. Rosier viene ucciso dagli Auror, mentre Avery resta libero.',
    },
  },
  averyVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master who punishes him', it: 'Padrone che lo punisce' },
    summary: {
      en: 'In the graveyard Avery throws himself at Voldemort’s feet and begs to be forgiven. Voldemort tortures him.',
      it: 'Nel cimitero Avery si getta ai piedi di Voldemort e chiede perdono. Voldemort lo tortura.',
    },
  },
  // mrs-lestrange
  mrsLestrangeHusband: {
    character: 'mr-lestrange',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mrs Lestrange and her husband knew each other at Hogwarts. They are both in Azkaban.',
      it: 'La signora Lestrange e il marito si conoscevano già a Hogwarts. Sono tutti e due ad Azkaban.',
    },
  },
  mrsLestrangeSnape: {
    character: 'severus-snape',
    type: { en: 'School friend', it: 'Compagno di scuola' },
    summary: {
      en: 'As a girl Mrs Lestrange is in the same group of Slytherins as Snape.',
      it: 'Da ragazza la signora Lestrange è nello stesso gruppo di Serpeverde di Piton.',
    },
  },
  mrsLestrangeSirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who tells Harry about her',
      it: 'Uomo che parla di lei a Harry',
    },
    summary: {
      en: 'Sirius lists the Slytherins who became Death Eaters, and the Lestranges are among them.',
      it: 'Sirius elenca i Serpeverde che sono diventati Mangiamorte, e tra loro ci sono i Lestrange.',
    },
  },
  mrsLestrangeVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master who praises her', it: 'Padrone che la loda' },
    summary: {
      en: 'On the night of his return Voldemort says that the Lestranges went to Azkaban rather than deny him. He promises to reward them.',
      it: 'La notte del suo ritorno Voldemort dice che i Lestrange sono andati ad Azkaban pur di non rinnegarlo. Promette di ricompensarli.',
    },
  },
  // mr-lestrange
  mrLestrangeWife: {
    character: 'mrs-lestrange',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Mr Lestrange and his wife are both Death Eaters, and both are prisoners in Azkaban.',
      it: 'Il signor Lestrange e la moglie sono tutti e due Mangiamorte, e tutti e due prigionieri ad Azkaban.',
    },
  },
  mrLestrangeSnape: {
    character: 'severus-snape',
    type: { en: 'School friend', it: 'Compagno di scuola' },
    summary: {
      en: 'At Hogwarts Mr Lestrange and Snape go around with the same Slytherins.',
      it: 'A Hogwarts il signor Lestrange e Piton frequentano gli stessi Serpeverde.',
    },
  },
  mrLestrangeSirius: {
    character: 'sirius-black',
    type: {
      en: 'Man who tells Harry about him',
      it: 'Uomo che parla di lui a Harry',
    },
    summary: {
      en: 'Sirius tells Harry, Ron and Hermione that the Lestranges are a married couple, and that they are in Azkaban.',
      it: 'Sirius spiega a Harry, Ron e Hermione che i Lestrange sono una coppia sposata, e che sono ad Azkaban.',
    },
  },
  mrLestrangeVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master who praises him', it: 'Padrone che lo loda' },
    summary: {
      en: 'Voldemort tells the Death Eaters that the Lestranges were faithful to him. Most of the others did not look for him.',
      it: 'Voldemort dice ai Mangiamorte che i Lestrange gli sono rimasti fedeli. Quasi tutti gli altri non lo hanno cercato.',
    },
  },
  // antonin-dolohov
  dolohovKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Death Eater who gives his name',
      it: 'Mangiamorte che fa il suo nome',
    },
    summary: {
      en: 'Karkaroff tells the court that he saw Dolohov torture countless Muggles.',
      it: 'Karkaroff racconta al tribunale di aver visto Dolohov torturare moltissimi Babbani.',
    },
  },
  dolohovCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Judge who already has him',
      it: 'Giudice che lo ha già preso',
    },
    summary: {
      en: 'Crouch tells Karkaroff that Dolohov was caught shortly after him. The name is worth nothing.',
      it: 'Crouch dice a Karkaroff che Dolohov è stato preso poco dopo di lui. Il nome non vale niente.',
    },
  },
  dolohovVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Dolohov tortures Muggles, and those who do not support Voldemort.',
      it: 'Dolohov tortura i Babbani e chi non sta dalla parte di Voldemort.',
    },
  },
  // travers
  traversKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Death Eater who gives his name',
      it: 'Mangiamorte che fa il suo nome',
    },
    summary: {
      en: 'Karkaroff wants to leave Azkaban. He tells the court that Travers helped to murder the McKinnons.',
      it: 'Karkaroff vuole uscire da Azkaban. Racconta al tribunale che Travers ha aiutato a uccidere i McKinnon.',
    },
  },
  traversCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Judge who already has him',
      it: 'Giudice che lo ha già preso',
    },
    summary: {
      en: 'Crouch leads the court. He tells Karkaroff that Travers has already been caught.',
      it: 'Crouch guida il tribunale. Dice a Karkaroff che Travers è già stato catturato.',
    },
  },
  traversVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Travers is one of the Death Eaters caught by the Ministry after they had served Voldemort.',
      it: 'Travers è uno dei Mangiamorte che hanno servito Voldemort e sono stati presi dal Ministero.',
    },
  },
  // mulciber
  mulciberKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Death Eater who gives his name',
      it: 'Mangiamorte che fa il suo nome',
    },
    summary: {
      en: 'Karkaroff offers Mulciber’s name too. He says that he was an expert in the Imperius Curse.',
      it: 'Karkaroff offre anche il nome di Mulciber. Dice che era un esperto della Maledizione Imperius.',
    },
  },
  mulciberCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Judge who already has him',
      it: 'Giudice che lo ha già preso',
    },
    summary: {
      en: 'The court already has Mulciber, and Crouch is losing patience with Karkaroff.',
      it: 'Il tribunale ha già preso Mulciber, e Crouch sta perdendo la pazienza con Karkaroff.',
    },
  },
  mulciberVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he serves', it: 'Padrone che serve' },
    summary: {
      en: 'Mulciber is one of Voldemort’s Death Eaters. He uses a curse to make people do what he wants.',
      it: 'Mulciber è uno dei Mangiamorte di Voldemort. Con una maledizione costringe le persone a fare quello che vuole lui.',
    },
  },
  // augustus-rookwood
  rookwoodKarkaroff: {
    character: 'igor-karkaroff',
    type: {
      en: 'Death Eater who exposes him',
      it: 'Mangiamorte che lo denuncia',
    },
    summary: {
      en: 'Nobody at the Ministry suspects Rookwood. Karkaroff reveals in court that he is a spy.',
      it: 'Al Ministero nessuno sospetta di Rookwood. Karkaroff rivela in tribunale che è una spia.',
    },
  },
  rookwoodVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master he spied for', it: 'Padrone per cui faceva la spia' },
    summary: {
      en: 'Rookwood worked in the Department of Mysteries, and passed what he learned to Voldemort.',
      it: 'Rookwood lavorava nell’Ufficio Misteri, e passava a Voldemort quello che scopriva.',
    },
  },
  rookwoodCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Judge surprised by his name',
      it: 'Giudice sorpreso dal suo nome',
    },
    summary: {
      en: 'Crouch leads the court that hears Karkaroff. Rookwood’s is a name he was not expecting.',
      it: 'Crouch guida il tribunale che ascolta Karkaroff. Il nome di Rookwood non se lo aspettava.',
    },
  },
  rookwoodBagman: {
    character: 'ludo-bagman',
    type: { en: 'Man he deceives', it: 'Uomo che inganna' },
    summary: {
      en: 'Bagman passes information to Rookwood, an old friend of his father’s. He says that he did not know he was a Death Eater.',
      it: 'Bagman passa informazioni a Rookwood, un vecchio amico di suo padre. Dice che non sapeva che fosse un Mangiamorte.',
    },
  },
  // frank-longbottom
  frankLongbottomSon: {
    character: 'mr-crouchs-son',
    type: {
      en: 'Man accused of torturing him',
      it: 'Uomo accusato di averlo torturato',
    },
    summary: {
      en: 'Frank Longbottom and his wife are tortured with the Cruciatus Curse. Crouch’s son is accused of it.',
      it: 'Frank Paciock e la moglie vengono torturati con la Maledizione Cruciatus. Ne è accusato il figlio di Crouch.',
    },
  },
  frankLongbottomCrouch: {
    character: 'barty-crouch',
    type: {
      en: 'Judge who hears of the crime',
      it: 'Giudice a cui raccontano il crimine',
    },
    summary: {
      en: 'Crouch leads the court where the torture of Frank Longbottom is spoken of. His own son is accused of it.',
      it: 'Crouch guida il tribunale in cui si parla delle torture a Frank Paciock. Ne è accusato suo figlio.',
    },
  },
  frankLongbottomNeville: {
    character: 'neville-longbottom',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Neville visits his parents in hospital in the holidays. They do not recognise him.',
      it: 'Nelle vacanze Neville va a trovare i genitori in ospedale. Loro non lo riconoscono.',
    },
  },
  frankLongbottomDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who tells his story',
      it: 'Uomo che racconta la sua storia',
    },
    summary: {
      en: 'Dumbledore tells Harry what happened to Frank Longbottom. He asks him to keep it to himself, for Neville’s sake.',
      it: 'Silente racconta a Harry che cosa è successo a Frank Paciock. Gli chiede di non dirlo a nessuno, per rispetto di Neville.',
    },
  },
  frankLongbottomVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard his attackers were looking for',
      it: 'Mago che i suoi aggressori cercavano',
    },
    summary: {
      en: 'After Voldemort’s fall his followers think that Frank Longbottom knows where he is. They torture him to find out.',
      it: 'Dopo la caduta di Voldemort i suoi seguaci credono che Frank Paciock sappia dov’è. Lo torturano per scoprirlo.',
    },
  },
  // mr-crabbe
  mrCrabbeVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who is disappointed in him',
      it: 'Padrone deluso da lui',
    },
    summary: {
      en: 'Voldemort calls, and Mr Crabbe comes to the graveyard. In thirteen years he has never looked for his master.',
      it: 'Voldemort chiama, e il signor Tiger va al cimitero. In tredici anni non ha mai cercato il suo padrone.',
    },
  },
  mrCrabbeMrGoyle: {
    character: 'mr-goyle',
    type: { en: 'Fellow Death Eater', it: 'Compagno tra i Mangiamorte' },
    summary: {
      en: 'Mr Crabbe and Mr Goyle are in the graveyard together, and Voldemort reproaches them both.',
      it: 'Il signor Tiger e il signor Goyle sono insieme al cimitero, e Voldemort rimprovera tutti e due.',
    },
  },
  mrCrabbeLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Fellow Death Eater', it: 'Compagno tra i Mangiamorte' },
    summary: {
      en: 'Lucius is in the same circle of Death Eaters. He too has to explain himself to Voldemort.',
      it: 'Lucius è nello stesso cerchio di Mangiamorte. Anche lui deve giustificarsi con Voldemort.',
    },
  },
  mrCrabbeSon: {
    character: 'crabbe',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mr Crabbe’s son is a Slytherin at Hogwarts. He goes everywhere with Draco, the son of Lucius.',
      it: 'Il figlio del signor Tiger è un Serpeverde di Hogwarts. Va dappertutto con Draco, il figlio di Lucius.',
    },
  },
  mrCrabbeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who gives his name', it: 'Ragazzo che fa il suo nome' },
    summary: {
      en: 'Harry escapes from the graveyard and tells Fudge who was there. Mr Crabbe is on his list.',
      it: 'Harry fugge dal cimitero e racconta a Caramell chi c’era. Nel suo elenco c’è anche il signor Tiger.',
    },
  },
  mrCrabbeFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who does not believe it',
      it: 'Ministro che non ci crede',
    },
    summary: {
      en: 'Fudge says that Mr Crabbe was cleared years ago. He will not listen to Harry.',
      it: 'Caramell dice che il signor Tiger è stato assolto anni fa. Non vuole ascoltare Harry.',
    },
  },
  // mr-goyle
  mrGoyleVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Master who is disappointed in him',
      it: 'Padrone deluso da lui',
    },
    summary: {
      en: 'Mr Goyle answers Voldemort’s call. Voldemort reproaches him for thirteen years of silence.',
      it: 'Il signor Goyle risponde alla chiamata di Voldemort. Lui gli rinfaccia tredici anni di silenzio.',
    },
  },
  mrGoyleMrCrabbe: {
    character: 'mr-crabbe',
    type: { en: 'Fellow Death Eater', it: 'Compagno tra i Mangiamorte' },
    summary: {
      en: 'Voldemort speaks to Mr Crabbe and Mr Goyle on the same night, and has the same reproach for both.',
      it: 'Voldemort parla al signor Tiger e al signor Goyle la stessa notte, e fa a tutti e due lo stesso rimprovero.',
    },
  },
  mrGoyleLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Fellow Death Eater', it: 'Compagno tra i Mangiamorte' },
    summary: {
      en: 'Lucius comes back to Voldemort that night, like Mr Goyle.',
      it: 'Quella notte torna da Voldemort anche Lucius, come il signor Goyle.',
    },
  },
  mrGoyleSon: {
    character: 'goyle',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mr Goyle’s son is at Hogwarts, in the same year as Harry. He is a friend of Draco’s.',
      it: 'Il figlio del signor Goyle è a Hogwarts, nello stesso anno di Harry. È amico di Draco.',
    },
  },
  mrGoyleHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who gives his name', it: 'Ragazzo che fa il suo nome' },
    summary: {
      en: 'Harry has heard Voldemort call Mr Goyle by name. Back at Hogwarts he repeats it to Fudge.',
      it: 'Harry ha sentito Voldemort chiamare per nome il signor Goyle. Tornato a Hogwarts, lo riferisce a Caramell.',
    },
  },
  mrGoyleFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who does not believe it',
      it: 'Ministro che non ci crede',
    },
    summary: {
      en: 'For Fudge Mr Goyle is an innocent man. He thinks that Harry has read the name in an old newspaper.',
      it: 'Per Caramell il signor Goyle è innocente. Pensa che Harry abbia letto il nome su un vecchio giornale.',
    },
  },
  // mr-nott
  mrNottVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Master who cuts him short', it: 'Padrone che lo interrompe' },
    summary: {
      en: 'Mr Nott bows and says that he is Voldemort’s most faithful servant. Voldemort does not let him finish.',
      it: 'Il signor Nott si inchina e dice di essere il servo più fedele di Voldemort. Lui non lo lascia finire.',
    },
  },
  mrNottMrCrabbe: {
    character: 'mr-crabbe',
    type: { en: 'Fellow Death Eater', it: 'Compagno tra i Mangiamorte' },
    summary: {
      en: 'Mr Nott and Mr Crabbe come back to Voldemort on the same night. Neither of them had looked for him.',
      it: 'Il signor Nott e il signor Tiger tornano da Voldemort la stessa notte. Nessuno dei due lo aveva cercato.',
    },
  },
  mrNottMrGoyle: {
    character: 'mr-goyle',
    type: { en: 'Fellow Death Eater', it: 'Compagno tra i Mangiamorte' },
    summary: {
      en: 'Mr Goyle is in the circle of Death Eaters too, in the graveyard.',
      it: 'Anche il signor Goyle è nel cerchio dei Mangiamorte, al cimitero.',
    },
  },
  mrNottHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who gives his name', it: 'Ragazzo che fa il suo nome' },
    summary: {
      en: 'Harry tells Fudge the names of the Death Eaters he has seen. One of them is Mr Nott.',
      it: 'Harry dice a Caramell i nomi dei Mangiamorte che ha visto. Uno è il signor Nott.',
    },
  },
  mrNottFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who does not believe it',
      it: 'Ministro che non ci crede',
    },
    summary: {
      en: 'Mr Nott was cleared after Voldemort’s fall. That is enough for Fudge, who takes no notice of what Harry says.',
      it: 'Il signor Nott è stato assolto dopo la caduta di Voldemort. A Caramell basta questo, e non dà retta a Harry.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletLastLinks

export const gobletLastRelationships = {
  'frank-bryce': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [
        links.frankBryceVoldemort,
        links.frankBryceNagini,
        links.frankBrycePeter,
        links.frankBryceMrRiddle,
        links.frankBryceDot,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 59,
      value: [
        links.frankBryceVoldemort,
        links.frankBryceHarryDream,
        links.frankBryceNagini,
        links.frankBrycePeter,
        links.frankBryceMrRiddle,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      film: 4,
      value: [
        links.frankBryceVoldemort,
        links.frankBryceHarryEcho,
        links.frankBryceNagini,
        links.frankBrycePeter,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.frankBryceVoldemort,
        links.frankBryceHarryEcho,
        links.frankBryceNagini,
        links.frankBryceMrRiddle,
        links.frankBryceDot,
      ],
    },
  ],
  'dot': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [links.dotFrankBryce, links.dotMrRiddle],
    },
  ],
  'nagini': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      film: 4,
      value: [links.naginiVoldemort, links.naginiFrankBryce],
    },
    {
      ...NOT_SHOWN,
      chapter: 86,
      value: [links.naginiVoldemort, links.naginiFrankBryce, links.naginiPeter],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.naginiVoldemort,
        links.naginiHarry,
        links.naginiFrankBryce,
        links.naginiPeter,
      ],
    },
  ],
  'mr-riddle': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [links.mrRiddleWife, links.mrRiddleFrankBryce],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.mrRiddleSon,
        links.mrRiddleVoldemort,
        links.mrRiddleWifeGrave,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.mrRiddleSon,
        links.mrRiddleVoldemort,
        links.mrRiddleWife,
        links.mrRiddleFrankBryce,
      ],
    },
  ],
  'mrs-riddle': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      value: [links.mrsRiddleHusband, links.mrsRiddleFrankBryce],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.mrsRiddleSon,
        links.mrsRiddleVoldemort,
        links.mrsRiddleHusbandGrave,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.mrsRiddleSon,
        links.mrsRiddleVoldemort,
        links.mrsRiddleHusband,
        links.mrsRiddleFrankBryce,
      ],
    },
  ],
  'mrs-figg': [
    {
      ...NOT_SHOWN,
      chapter: 2,
      value: [links.mrsFiggHarry, links.mrsFiggPetunia, links.mrsFiggVernon],
    },
    {
      ...NOT_SHOWN,
      chapter: 3,
      value: [
        links.mrsFiggHarry,
        links.mrsFiggDudley,
        links.mrsFiggPetunia,
        links.mrsFiggVernon,
      ],
    },
  ],
  'mr-crouchs-son': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.crouchSonFather,
        links.crouchSonMother,
        links.crouchSonSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.crouchSonFatherTrial,
        links.crouchSonMotherTrial,
        links.crouchSonFrank,
        links.crouchSonSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: [
        links.crouchSonMoody,
        links.crouchSonHarry,
        links.crouchSonVoldemort,
        links.crouchSonDumbledore,
        links.crouchSonFatherPrison,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.crouchSonMoody,
        links.crouchSonHarry,
        links.crouchSonFatherKilled,
        links.crouchSonMotherSwap,
        links.crouchSonFudge,
      ],
    },
  ],
  'mrs-crouch': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.mrsCrouchSon,
        links.mrsCrouchHusband,
        links.mrsCrouchSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.mrsCrouchSonTrial,
        links.mrsCrouchHusbandTrial,
        links.mrsCrouchSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      value: [
        links.mrsCrouchSonSwap,
        links.mrsCrouchHusbandWish,
        links.mrsCrouchWinky,
        links.mrsCrouchSirius,
      ],
    },
  ],
  'evan-rosier': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [links.rosierSnape, links.rosierWilkes, links.rosierVoldemort],
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: [
        links.rosierMoody,
        links.rosierKarkaroff,
        links.rosierVoldemortFilm,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.rosierMoody,
        links.rosierKarkaroff,
        links.rosierSnape,
        links.rosierWilkes,
        links.rosierVoldemort,
      ],
    },
  ],
  'wilkes': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [links.wilkesSnape, links.wilkesRosier, links.wilkesVoldemort],
    },
  ],
  'avery': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [links.averySnape, links.averySirius, links.averyRosier],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [
        links.averyVoldemort,
        links.averySnape,
        links.averySirius,
        links.averyRosier,
      ],
    },
  ],
  'mrs-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.mrsLestrangeHusband,
        links.mrsLestrangeSnape,
        links.mrsLestrangeSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [
        links.mrsLestrangeVoldemort,
        links.mrsLestrangeHusband,
        links.mrsLestrangeSnape,
        links.mrsLestrangeSirius,
      ],
    },
  ],
  'mr-lestrange': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      value: [
        links.mrLestrangeWife,
        links.mrLestrangeSnape,
        links.mrLestrangeSirius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [
        links.mrLestrangeVoldemort,
        links.mrLestrangeWife,
        links.mrLestrangeSnape,
        links.mrLestrangeSirius,
      ],
    },
  ],
  'antonin-dolohov': [
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.dolohovKarkaroff,
        links.dolohovCrouch,
        links.dolohovVoldemort,
      ],
    },
  ],
  'travers': [
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.traversKarkaroff,
        links.traversCrouch,
        links.traversVoldemort,
      ],
    },
  ],
  'mulciber': [
    {
      ...NOT_SHOWN,
      chapter: 87,
      value: [
        links.mulciberKarkaroff,
        links.mulciberCrouch,
        links.mulciberVoldemort,
      ],
    },
  ],
  'augustus-rookwood': [
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: [
        links.rookwoodKarkaroff,
        links.rookwoodVoldemort,
        links.rookwoodCrouch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.rookwoodKarkaroff,
        links.rookwoodVoldemort,
        links.rookwoodBagman,
        links.rookwoodCrouch,
      ],
    },
  ],
  'frank-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: [links.frankLongbottomSon, links.frankLongbottomCrouch],
    },
    {
      ...NOT_SHOWN,
      chapter: 88,
      value: [
        links.frankLongbottomNeville,
        links.frankLongbottomSon,
        links.frankLongbottomVoldemort,
        links.frankLongbottomDumbledore,
        links.frankLongbottomCrouch,
      ],
    },
  ],
  'mr-crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.mrCrabbeVoldemort,
        links.mrCrabbeMrGoyle,
        links.mrCrabbeLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.mrCrabbeVoldemort,
        links.mrCrabbeSon,
        links.mrCrabbeMrGoyle,
        links.mrCrabbeLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.mrCrabbeVoldemort,
        links.mrCrabbeSon,
        links.mrCrabbeHarry,
        links.mrCrabbeFudge,
        links.mrCrabbeMrGoyle,
      ],
    },
  ],
  'mr-goyle': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: [
        links.mrGoyleVoldemort,
        links.mrGoyleMrCrabbe,
        links.mrGoyleLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      value: [
        links.mrGoyleVoldemort,
        links.mrGoyleSon,
        links.mrGoyleMrCrabbe,
        links.mrGoyleLucius,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.mrGoyleVoldemort,
        links.mrGoyleSon,
        links.mrGoyleHarry,
        links.mrGoyleFudge,
        links.mrGoyleMrCrabbe,
      ],
    },
  ],
  'mr-nott': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      value: [links.mrNottVoldemort, links.mrNottMrCrabbe, links.mrNottMrGoyle],
    },
    {
      ...NOT_SHOWN,
      chapter: 93,
      value: [
        links.mrNottVoldemort,
        links.mrNottHarry,
        links.mrNottFudge,
        links.mrNottMrCrabbe,
        links.mrNottMrGoyle,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
