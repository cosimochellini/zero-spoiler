import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the fifth story’s leads.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const phoenixLeadLinks = {
  kreacherSiriusDead: {
    character: 'sirius-black',
    type: { en: 'Master he despised', it: 'Padrone che disprezzava' },
    summary: {
      en: 'Sirius dies at the Ministry. Kreacher had to obey him, but said that he had broken his mother’s heart. Sirius treated him harshly.',
      it: 'Sirius muore al Ministero. Kreacher doveva obbedirgli, ma diceva che aveva spezzato il cuore di sua madre. Sirius lo trattava con durezza.',
    },
  },
  // nymphadora-tonks
  nymphadoraTonksHarry: {
    character: 'harry-potter',
    type: { en: 'Boy she comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Tonks comes to Privet Drive with the guard that fetches Harry. She helps him pack his trunk and admires his Firebolt.',
      it: 'Tonks arriva a Privet Drive con la scorta che viene a prendere Harry. Lo aiuta a fare il baule e ammira la sua Firebolt.',
    },
  },
  nymphadoraTonksMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of her guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Tonks teases Moody about all his precautions. When he wants to turn back in mid-flight, she refuses.',
      it: 'Tonks prende in giro Moody per tutte le sue precauzioni. Quando lui vuole tornare indietro in pieno volo, lei si rifiuta.',
    },
  },
  nymphadoraTonksVernon: {
    character: 'vernon-dursley',
    type: { en: 'Muggle she tricks', it: 'Babbano che inganna' },
    summary: {
      en: 'Tonks writes to the Dursleys that they are finalists in a contest for the best lawn. They drive off, and the house is empty.',
      it: 'Tonks scrive ai Dursley che sono finalisti in una gara per il prato più bello. Loro partono in auto e la casa resta vuota.',
    },
  },
  nymphadoraTonksPortrait: {
    character: 'mrs-black',
    type: { en: 'Portrait she wakes', it: 'Ritratto che sveglia' },
    summary: {
      en: 'Tonks trips over the umbrella stand in the hall, and the noise wakes the portrait of Mrs Black. It starts to scream.',
      it: 'Tonks inciampa nel portaombrelli dell’ingresso e il rumore sveglia il ritratto della Signora Black, che si mette a urlare.',
    },
  },
  nymphadoraTonksHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl at the same table', it: 'Ragazza alla stessa tavola' },
    summary: {
      en: 'At dinner Tonks changes the shape of her nose again and again. Hermione is at the table too.',
      it: 'A cena Tonks cambia più volte la forma del suo naso. A tavola c’è anche Hermione.',
    },
  },
  nymphadoraTonksAndromeda: {
    character: 'andromeda-tonks',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Tonks is the daughter of Andromeda, who was born a Black and was struck off the family tree.',
      it: 'Tonks è figlia di Andromeda, nata Black e cancellata dall’albero genealogico della famiglia.',
    },
  },
  nymphadoraTonksTed: {
    character: 'ted-tonks',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Tonks has a Muggle-born father, Ted. Her mother’s family never forgave that marriage.',
      it: 'Tonks ha un padre nato Babbano, Ted. La famiglia di sua madre non ha mai perdonato quel matrimonio.',
    },
  },
  nymphadoraTonksSirius: {
    character: 'sirius-black',
    type: { en: 'Cousin of her mother', it: 'Cugino di sua madre' },
    summary: {
      en: 'Andromeda is the cousin Sirius liked best. Tonks and Sirius are both on the side of the Order.',
      it: 'Andromeda è la cugina che Sirius preferiva. Tonks e Sirius stanno tutti e due dalla parte dell’Ordine.',
    },
  },
  nymphadoraTonksBellatrix: {
    character: 'mrs-lestrange',
    type: { en: 'Aunt and enemy', it: 'Zia e nemica' },
    summary: {
      en: 'Bellatrix is a sister of Tonks’s mother. She is also one of Voldemort’s most faithful Death Eaters.',
      it: 'Bellatrix è una sorella della madre di Tonks. È anche una delle Mangiamorte più fedeli a Voldemort.',
    },
  },
  nymphadoraTonksEscort: {
    character: 'harry-potter',
    type: { en: 'Boy she guards', it: 'Ragazzo che protegge' },
    summary: {
      en: 'Tonks made herself look like an old woman to walk Harry to King’s Cross. The Order does not let him go about alone.',
      it: 'Tonks ha preso l’aspetto di una vecchia per accompagnare Harry a King’s Cross. L’Ordine non lo lascia andare in giro da solo.',
    },
  },
  nymphadoraTonksArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Order member she visits',
      it: 'Membro dell’Ordine a cui fa visita',
    },
    summary: {
      en: 'Tonks goes to St Mungo’s with Moody to see Mr Weasley after the snake’s attack.',
      it: 'Tonks va al San Mungo con Moody a trovare il signor Weasley dopo l’attacco del serpente.',
    },
  },
  nymphadoraTonksGift: {
    character: 'harry-potter',
    type: { en: 'Boy she guards', it: 'Ragazzo che protegge' },
    summary: {
      en: 'For Christmas Tonks gives Harry a tiny Firebolt that really flies.',
      it: 'A Natale Tonks regala a Harry una minuscola Firebolt che vola davvero.',
    },
  },
  nymphadoraTonksHarryRescue: {
    character: 'harry-potter',
    type: { en: 'Boy she guards', it: 'Ragazzo che protegge' },
    summary: {
      en: 'Tonks flies in the guard that takes Harry away from Privet Drive. Later she comes to the Ministry to fight for him.',
      it: 'Tonks vola nella scorta che porta via Harry da Privet Drive. Più tardi accorre al Ministero a combattere per lui.',
    },
  },
  nymphadoraTonksMoodyFight: {
    character: 'alastor-moody',
    type: {
      en: 'Auror who fights beside her',
      it: 'Auror che combatte al suo fianco',
    },
    summary: {
      en: 'Tonks flies to London in the guard that Moody leads. At the Ministry they face the Death Eaters together.',
      it: 'Tonks vola fino a Londra nella scorta guidata da Moody. Al Ministero affrontano insieme i Mangiamorte.',
    },
  },
  nymphadoraTonksSiriusFight: {
    character: 'sirius-black',
    type: {
      en: 'Comrade lost in the battle',
      it: 'Compagno perso in battaglia',
    },
    summary: {
      en: 'Tonks and Sirius go to the Ministry together to save Harry. Sirius dies in that battle.',
      it: 'Tonks e Sirius vanno insieme al Ministero per salvare Harry. In quella battaglia Sirius muore.',
    },
  },
  nymphadoraTonksKingsley: {
    character: 'kingsley-shacklebolt',
    type: { en: 'Fellow Auror', it: 'Collega Auror' },
    summary: {
      en: 'Tonks and Kingsley both belong to the Order. They fly in Harry’s guard and fight at the Ministry on the same night.',
      it: 'Tonks e Kingsley fanno tutti e due parte dell’Ordine. Volano nella scorta di Harry e combattono al Ministero la stessa notte.',
    },
  },
  nymphadoraTonksDuel: {
    character: 'mrs-lestrange',
    type: { en: 'Aunt who wounds her', it: 'Zia che la ferisce' },
    summary: {
      en: 'At the Ministry Tonks duels her mother’s sister, Bellatrix. She is hit and falls down the stone steps.',
      it: 'Al Ministero Tonks duella con Bellatrix, la sorella di sua madre. Viene colpita e cade giù per i gradini di pietra.',
    },
  },
  nymphadoraTonksLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Death Eater she Stuns', it: 'Mangiamorte che Schianta' },
    summary: {
      en: 'The Order bursts in while Lucius Malfoy is trying to get the glass ball from Harry. Tonks Stuns him at once.',
      it: 'L’Ordine irrompe mentre Lucius Malfoy cerca di farsi dare la sfera di vetro da Harry. Tonks lo Schianta subito.',
    },
  },
  nymphadoraTonksSiriusCousin: {
    character: 'sirius-black',
    type: { en: 'Cousin of her mother', it: 'Cugino di sua madre' },
    summary: {
      en: 'Andromeda is the cousin Sirius liked best, and her daughter fights next to him. He dies on the night Tonks is wounded.',
      it: 'Andromeda è la cugina che Sirius preferiva, e sua figlia combatte accanto a lui. Sirius muore la notte in cui Tonks è ferita.',
    },
  },
  nymphadoraTonksVernonWarned: {
    character: 'vernon-dursley',
    type: { en: 'Muggle she warns', it: 'Babbano che mette in guardia' },
    summary: {
      en: 'Tonks is out of hospital in time to meet the Dursleys at King’s Cross. With the others she warns them to treat Harry well.',
      it: 'Tonks esce dall’ospedale in tempo per aspettare i Dursley a King’s Cross. Con gli altri li avverte di trattare bene Harry.',
    },
  },
  // kingsley-shacklebolt
  kingsleyShackleboltHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he comes to fetch', it: 'Ragazzo che viene a prendere' },
    summary: {
      en: 'Kingsley is in the guard that fetches Harry. He looks at him closely and finds him the image of James.',
      it: 'Kingsley è nella scorta che viene a prendere Harry. Lo osserva bene e lo trova identico a James.',
    },
  },
  kingsleyShackleboltMoody: {
    character: 'alastor-moody',
    type: { en: 'Leader of his guard', it: 'Capo della sua scorta' },
    summary: {
      en: 'Moody lists everything that could go wrong on the flight. Kingsley calmly says that nobody is going to die.',
      it: 'Moody elenca tutto quello che può andare storto in volo. Kingsley dice con calma che nessuno morirà.',
    },
  },
  kingsleyShackleboltSturgis: {
    character: 'sturgis-podmore',
    type: { en: 'Wizard of the same guard', it: 'Mago della stessa scorta' },
    summary: {
      en: 'Kingsley and Sturgis Podmore study the microwave in the Dursleys’ kitchen.',
      it: 'Kingsley e Sturgis Podmore studiano il microonde nella cucina dei Dursley.',
    },
  },
  kingsleyShackleboltHunt: {
    character: 'sirius-black',
    type: {
      en: 'Man he pretends to hunt',
      it: 'Uomo a cui finge di dare la caccia',
    },
    summary: {
      en: 'At the Ministry Kingsley leads the hunt for Sirius. He tells his bosses that Sirius is in Tibet.',
      it: 'Al Ministero Kingsley guida la caccia a Sirius. Ai suoi capi racconta che Sirius è in Tibet.',
    },
  },
  kingsleyShackleboltArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Secret ally at the Ministry',
      it: 'Alleato segreto al Ministero',
    },
    summary: {
      en: 'At work Kingsley talks to Mr Weasley as if they hardly knew each other. In secret he slips him a magazine for Sirius.',
      it: 'In ufficio Kingsley parla al signor Weasley come se si conoscessero appena. Di nascosto gli passa una rivista per Sirius.',
    },
  },
  kingsleyShackleboltTonks: {
    character: 'nymphadora-tonks',
    type: { en: 'Fellow Auror', it: 'Collega Auror' },
    summary: {
      en: 'Kingsley and Tonks are both Aurors and both in the Order. Their chief has begun to ask them awkward questions.',
      it: 'Kingsley e Tonks sono tutti e due Auror e tutti e due nell’Ordine. Il loro capo ha cominciato a fare domande scomode.',
    },
  },
  kingsleyShackleboltDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard he secretly serves', it: 'Mago che serve in segreto' },
    summary: {
      en: 'Kingsley goes with Fudge to arrest Dumbledore, but he is on Dumbledore’s side. Dumbledore knocks him out too, to protect his secret.',
      it: 'Kingsley va con Caramell ad arrestare Silente, ma sta dalla sua parte. Silente stordisce anche lui, per proteggere il segreto.',
    },
  },
  kingsleyShackleboltMarietta: {
    character: 'marietta-edgecombe',
    type: {
      en: 'Girl whose memory he changes',
      it: 'Ragazza a cui modifica la memoria',
    },
    summary: {
      en: 'Marietta is about to tell Fudge about the secret meetings. Kingsley changes her memory without anyone noticing.',
      it: 'Marietta sta per raccontare a Caramell delle riunioni segrete. Kingsley le modifica la memoria senza farsi notare.',
    },
  },
  kingsleyShackleboltUmbridge: {
    character: 'dolores-umbridge',
    type: { en: 'Official he stands up to', it: 'Funzionaria a cui si oppone' },
    summary: {
      en: 'Umbridge loses her temper and shakes Marietta. Kingsley warns her to leave the girl alone.',
      it: 'La Umbridge perde la calma e scuote Marietta. Kingsley la avverte di lasciare stare la ragazza.',
    },
  },
  kingsleyShackleboltFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister he deceives', it: 'Ministro che inganna' },
    summary: {
      en: 'Fudge has Kingsley with him when he comes to arrest Dumbledore. He does not know that the Auror is in the Order.',
      it: 'Caramell ha Kingsley con sé quando viene ad arrestare Silente. Non sa che l’Auror fa parte dell’Ordine.',
    },
  },
  kingsleyShackleboltDumbledoreF: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard he secretly serves', it: 'Mago che serve in segreto' },
    summary: {
      en: 'Kingsley works at the Ministry but belongs to the Order. He is there when Dumbledore escapes arrest in a flash of fire.',
      it: 'Kingsley lavora al Ministero ma fa parte dell’Ordine. È presente quando Silente sfugge all’arresto in una fiammata.',
    },
  },
  kingsleyShackleboltDawlish: {
    character: 'dawlish',
    type: {
      en: 'Auror sent along with him',
      it: 'Auror mandato insieme a lui',
    },
    summary: {
      en: 'Kingsley and Dawlish are the Aurors Fudge takes to Hogwarts to arrest Dumbledore. He gets away from both.',
      it: 'Kingsley e Dawlish sono gli Auror che Caramell porta a Hogwarts per arrestare Silente. Lui sfugge a entrambi.',
    },
  },
  kingsleyShackleboltHarryRescue: {
    character: 'harry-potter',
    type: { en: 'Boy he guards', it: 'Ragazzo che protegge' },
    summary: {
      en: 'Kingsley flies in the guard that takes Harry to London. Later he comes to the Ministry to fight for him.',
      it: 'Kingsley vola nella scorta che porta Harry a Londra. Più tardi accorre al Ministero a combattere per lui.',
    },
  },
  kingsleyShackleboltSiriusFight: {
    character: 'sirius-black',
    type: {
      en: 'Comrade lost in the battle',
      it: 'Compagno perso in battaglia',
    },
    summary: {
      en: 'Kingsley and Sirius go to the Ministry together to save Harry. Sirius dies in that battle.',
      it: 'Kingsley e Sirius vanno insieme al Ministero per salvare Harry. In quella battaglia Sirius muore.',
    },
  },
  kingsleyShackleboltBellatrix: {
    character: 'mrs-lestrange',
    type: {
      en: 'Death Eater who wounds him',
      it: 'Mangiamorte che lo ferisce',
    },
    summary: {
      en: 'When Sirius falls, Kingsley takes up the duel with Bellatrix. She hurts him and runs.',
      it: 'Quando Sirius cade, Kingsley prende il suo posto nel duello con Bellatrix. Lei lo ferisce e scappa.',
    },
  },
  kingsleyShackleboltSiriusTibet: {
    character: 'sirius-black',
    type: { en: 'Friend he covered for', it: 'Amico che proteggeva' },
    summary: {
      en: 'Kingsley leads the hunt for Sirius and sends it the wrong way. Then Sirius dies at the Ministry, where both have gone to fight.',
      it: 'Kingsley guida la caccia a Sirius e la manda fuori strada. Poi Sirius muore al Ministero, dove sono andati tutti e due a combattere.',
    },
  },
  // kreacher
  kreacherRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who thinks he is mad', it: 'Ragazzo che lo crede matto' },
    summary: {
      en: 'Ron tells Harry that Kreacher is a nutter. He has no patience with him.',
      it: 'Ron dice a Harry che Kreacher è tutto matto. Con lui non ha nessuna pazienza.',
    },
  },
  kreacherHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who stands up for him', it: 'Ragazza che lo difende' },
    summary: {
      en: 'Hermione will not hear Kreacher called mad. She thinks the house-elf deserves kindness.',
      it: 'Hermione non vuole sentire dare del matto a Kreacher. Pensa che l’elfo domestico meriti gentilezza.',
    },
  },
  kreacherHarry: {
    character: 'harry-potter',
    type: { en: 'Guest he insults', it: 'Ospite che insulta' },
    summary: {
      en: 'Kreacher knows who Harry is. He mutters insults about him and his friends as if nobody could hear.',
      it: 'Kreacher sa chi è Harry. Borbotta insulti su di lui e i suoi amici come se nessuno potesse sentirlo.',
    },
  },
  kreacherSirius: {
    character: 'sirius-black',
    type: {
      en: 'Son of the family he serves',
      it: 'Figlio della famiglia che serve',
    },
    summary: {
      en: 'Kreacher is the house-elf of the Black family. Sirius grew up in the house he serves.',
      it: 'Kreacher è l’elfo domestico della famiglia Black. Sirius è cresciuto nella casa in cui lui serve.',
    },
  },
  kreacherMistress: {
    character: 'mrs-black',
    type: { en: 'Mistress he mourns', it: 'Padrona che rimpiange' },
    summary: {
      en: 'Kreacher still adores his dead mistress. He talks to her portrait and hides her things to save them from the rubbish.',
      it: 'Kreacher adora ancora la sua padrona morta. Parla con il suo ritratto e nasconde le sue cose per salvarle dalla spazzatura.',
    },
  },
  kreacherSiriusHate: {
    character: 'sirius-black',
    type: { en: 'Master he despises', it: 'Padrone che disprezza' },
    summary: {
      en: 'Kreacher has to obey Sirius, but he says that Sirius broke his mother’s heart. Sirius treats him harshly.',
      it: 'Kreacher deve obbedire a Sirius, ma dice che ha spezzato il cuore di sua madre. Sirius lo tratta con durezza.',
    },
  },
  kreacherHermioneInsult: {
    character: 'hermione-granger',
    type: {
      en: 'Girl he calls a Mudblood',
      it: 'Ragazza che chiama Mezzosangue',
    },
    summary: {
      en: 'Hermione speaks kindly to Kreacher. He calls her a Mudblood, and she still defends him.',
      it: 'Hermione parla a Kreacher con gentilezza. Lui la chiama Mezzosangue, e lei lo difende lo stesso.',
    },
  },
  kreacherElladora: {
    character: 'elladora-black',
    type: {
      en: 'Witch whose custom he admires',
      it: 'Strega di cui ammira l’usanza',
    },
    summary: {
      en: 'Elladora began the custom of cutting off the heads of old house-elves. Kreacher hopes his own will hang on the wall one day.',
      it: 'Elladora iniziò l’usanza di tagliare la testa agli elfi domestici vecchi. Kreacher spera che un giorno la sua sia appesa al muro.',
    },
  },
  kreacherGift: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who gives him a present',
      it: 'Ragazza che gli fa un regalo',
    },
    summary: {
      en: 'Hermione has a Christmas present for Kreacher, though he calls her a Mudblood.',
      it: 'Hermione ha un regalo di Natale per Kreacher, anche se lui la chiama Mezzosangue.',
    },
  },
  kreacherLie: {
    character: 'harry-potter',
    type: { en: 'Boy he lies to', it: 'Ragazzo a cui mente' },
    summary: {
      en: 'Harry looks for Sirius through the fire. Kreacher tells him that Sirius is out, and it is a lie.',
      it: 'Harry cerca Sirius attraverso il camino. Kreacher gli dice che Sirius è uscito, ed è una bugia.',
    },
  },
  kreacherSiriusBetray: {
    character: 'sirius-black',
    type: { en: 'Master he betrays', it: 'Padrone che tradisce' },
    summary: {
      en: 'Sirius once shouted at Kreacher to get out. The elf took it as an order and went to his enemies. It helped to cost Sirius his life.',
      it: 'Una volta Sirius gridò a Kreacher di andarsene. L’elfo lo prese come un ordine e andò dai suoi nemici. Anche per questo Sirius è morto.',
    },
  },
  kreacherNarcissa: {
    character: 'narcissa-malfoy',
    type: {
      en: 'Black he chooses to serve',
      it: 'La Black che sceglie di servire',
    },
    summary: {
      en: 'Kreacher went to Narcissa at Christmas. He told her how much Harry and Sirius meant to each other.',
      it: 'A Natale Kreacher andò da Narcissa. Le raccontò quanto Harry e Sirius tenevano l’uno all’altro.',
    },
  },
  kreacherDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard who makes him talk', it: 'Mago che lo fa parlare' },
    summary: {
      en: 'Dumbledore gets the truth out of Kreacher. He had told Sirius to be kind to him.',
      it: 'Silente fa dire la verità a Kreacher. Aveva raccomandato a Sirius di trattarlo con gentilezza.',
    },
  },
  kreacherBuckbeak: {
    character: 'buckbeak',
    type: { en: 'Hippogriff he hurts', it: 'Ippogrifo che ferisce' },
    summary: {
      en: 'Kreacher hurts Buckbeak on purpose. Sirius is upstairs looking after him when Harry calls.',
      it: 'Kreacher ferisce Fierobecco apposta. Sirius è di sopra a curarlo quando Harry chiama.',
    },
  },
  // dolores-umbridge
  doloresUmbridgeFudge: {
    character: 'cornelius-fudge',
    type: { en: 'Minister she works for', it: 'Ministro per cui lavora' },
    summary: {
      en: 'Umbridge is Senior Undersecretary to the Minister for Magic. She sits beside Fudge at Harry’s hearing.',
      it: 'La Umbridge è Sottosegretario Anziano del Ministro della Magia. All’udienza di Harry siede accanto a Caramell.',
    },
  },
  doloresUmbridgeHarry: {
    character: 'harry-potter',
    type: { en: 'Boy on trial', it: 'Ragazzo sotto processo' },
    summary: {
      en: 'Umbridge wants Harry found guilty at his hearing. She votes against him.',
      it: 'La Umbridge vuole che Harry sia condannato all’udienza. Vota contro di lui.',
    },
  },
  doloresUmbridgeDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Wizard she laughs at', it: 'Mago di cui ride' },
    summary: {
      en: 'Dumbledore suggests that someone at the Ministry sent the Dementors. Umbridge finds the idea laughable.',
      it: 'Silente fa capire che qualcuno al Ministero può avere mandato i Dissennatori. La Umbridge trova l’idea ridicola.',
    },
  },
  doloresUmbridgeSpeech: {
    character: 'albus-dumbledore',
    type: { en: 'Headmaster she interrupts', it: 'Preside che interrompe' },
    summary: {
      en: 'Dumbledore is speaking to the whole school. Umbridge cuts him off to make a speech of her own.',
      it: 'Silente sta parlando a tutta la scuola. La Umbridge lo interrompe per fare un discorso suo.',
    },
  },
  doloresUmbridgeFilch: {
    character: 'filch',
    type: { en: 'Caretaker who likes her', it: 'Custode a cui piace' },
    summary: {
      en: 'The teachers hardly clap for Umbridge’s speech. Filch claps with all his might.',
      it: 'Gli insegnanti applaudono appena il discorso della Umbridge. Gazza invece batte le mani con tutte le forze.',
    },
  },
  doloresUmbridgeQuill: {
    character: 'harry-potter',
    type: { en: 'Pupil she torments', it: 'Studente che tormenta' },
    summary: {
      en: 'In detention Umbridge makes Harry write that he must not tell lies. The quill cuts the words into his own hand.',
      it: 'In punizione la Umbridge fa scrivere a Harry che non deve dire bugie. La piuma gli incide le parole sulla mano.',
    },
  },
  doloresUmbridgeHighFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who gives her power',
      it: 'Ministro che le dà potere',
    },
    summary: {
      en: 'Fudge sends Umbridge to Hogwarts and makes her High Inquisitor. She may inspect every teacher.',
      it: 'Caramell manda la Umbridge a Hogwarts e la nomina Inquisitore Supremo. Può ispezionare tutti gli insegnanti.',
    },
  },
  doloresUmbridgeMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who stands up to her',
      it: 'Insegnante che le tiene testa',
    },
    summary: {
      en: 'Umbridge keeps interrupting Professor McGonagall’s lesson. She gets only icy answers.',
      it: 'La Umbridge continua a interrompere la lezione della professoressa McGranitt. Riceve solo risposte gelide.',
    },
  },
  doloresUmbridgeTrelawney: {
    character: 'sybill-trelawney',
    type: { en: 'Teacher she inspects', it: 'Insegnante che ispeziona' },
    summary: {
      en: 'Umbridge sits in on Professor Trelawney’s lesson and takes notes. Trelawney feels insulted.',
      it: 'La Umbridge assiste alla lezione della professoressa Cooman e prende appunti. La Cooman si sente insultata.',
    },
  },
  doloresUmbridgeLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Werewolf she keeps out of work',
      it: 'Lupo mannaro a cui toglie il lavoro',
    },
    summary: {
      en: 'Umbridge wrote a law against werewolves. Since then Lupin has hardly been able to find a job.',
      it: 'La Umbridge ha scritto una legge contro i lupi mannari. Da allora Lupin non riesce quasi più a trovare lavoro.',
    },
  },
  doloresUmbridgeHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher she wants to be rid of',
      it: 'Insegnante di cui vuole liberarsi',
    },
    summary: {
      en: 'Umbridge despises Hagrid because he is half giant. She inspects his lesson and looks for faults.',
      it: 'La Umbridge disprezza Hagrid perché è un mezzo gigante. Ispeziona la sua lezione in cerca di difetti.',
    },
  },
  doloresUmbridgeFred: {
    character: 'fred-weasley',
    type: {
      en: 'Player she bans from Quidditch',
      it: 'Giocatore che esclude dal Quidditch',
    },
    summary: {
      en: 'After a fight on the pitch Umbridge bans Fred, George and Harry from Quidditch. The twins lose the game they love.',
      it: 'Dopo una rissa in campo la Umbridge vieta il Quidditch a Fred, George e Harry. I gemelli perdono lo sport che amano.',
    },
  },
  doloresUmbridgeSacked: {
    character: 'sybill-trelawney',
    type: { en: 'Teacher she sacks', it: 'Insegnante che licenzia' },
    summary: {
      en: 'Umbridge sacks Trelawney in front of everybody and tries to put her out. Dumbledore lets her stay in the castle.',
      it: 'La Umbridge licenzia la Cooman davanti a tutti e cerca di cacciarla. Silente la fa restare al castello.',
    },
  },
  doloresUmbridgeFirenze: {
    character: 'firenze',
    type: {
      en: 'Centaur hired against her wishes',
      it: 'Centauro assunto contro il suo volere',
    },
    summary: {
      en: 'Umbridge has just sacked a teacher. Dumbledore replaces her with Firenze, and Umbridge cannot bear half-humans.',
      it: 'La Umbridge ha appena licenziato un’insegnante. Silente la sostituisce con Fiorenzo, e lei non sopporta i semiumani.',
    },
  },
  doloresUmbridgeReplaced: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster whose place she takes',
      it: 'Preside di cui prende il posto',
    },
    summary: {
      en: 'Dumbledore takes the blame for the secret group and escapes. Umbridge becomes Headmistress in his place.',
      it: 'Silente si prende la colpa del gruppo segreto e fugge. La Umbridge diventa Preside al suo posto.',
    },
  },
  doloresUmbridgeMarietta: {
    character: 'marietta-edgecombe',
    type: { en: 'Girl who informs her', it: 'Ragazza che le fa la spia' },
    summary: {
      en: 'Marietta tells Umbridge about the secret Defence lessons. When she will not say more, Umbridge shakes her.',
      it: 'Marietta rivela alla Umbridge le lezioni segrete di Difesa. Quando non vuole dire altro, la Umbridge la scuote.',
    },
  },
  doloresUmbridgeDraco: {
    character: 'draco-malfoy',
    type: { en: 'Pupil who helps her', it: 'Studente che la aiuta' },
    summary: {
      en: 'Draco helps Umbridge keep order in the school. He catches Harry for her on the night the secret group is found out.',
      it: 'Draco aiuta la Umbridge a controllare la scuola. È lui a catturare Harry la notte in cui il gruppo segreto è scoperto.',
    },
  },
  doloresUmbridgeTwins: {
    character: 'fred-weasley',
    type: { en: 'Pupil who defies her', it: 'Studente che la sfida' },
    summary: {
      en: 'Umbridge has just become Headmistress. Fred and George fill the castle with fireworks, and she cannot get rid of them.',
      it: 'La Umbridge è appena diventata Preside. Fred e George riempiono il castello di fuochi d’artificio, e lei non riesce a liberarsene.',
    },
  },
  doloresUmbridgeDementors: {
    character: 'harry-potter',
    type: {
      en: 'Boy she sent the Dementors after',
      it: 'Ragazzo a cui ha mandato i Dissennatori',
    },
    summary: {
      en: 'Umbridge admits that she sent the Dementors to Little Whinging to silence Harry. She is even ready to torture him.',
      it: 'La Umbridge ammette di avere mandato i Dissennatori a Little Whinging per far tacere Harry. È pronta perfino a torturarlo.',
    },
  },
  doloresUmbridgeSnape: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who refuses to help',
      it: 'Insegnante che non la aiuta',
    },
    summary: {
      en: 'Umbridge wants Veritaserum to question Harry. Snape tells her that she has used it all up.',
      it: 'La Umbridge vuole il Veritaserum per interrogare Harry. Piton le dice che lo ha già usato tutto.',
    },
  },
  doloresUmbridgeHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who tricks her', it: 'Ragazza che la inganna' },
    summary: {
      en: 'Hermione makes up a secret weapon hidden in the Forest. Umbridge believes her and wants to be taken to it.',
      it: 'Hermione si inventa un’arma segreta nascosta nella Foresta. La Umbridge le crede e vuole farsi portare lì.',
    },
  },
  doloresUmbridgeStunners: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher hurt because of her',
      it: 'Insegnante ferita per causa sua',
    },
    summary: {
      en: 'Umbridge comes with Aurors to drive Hagrid out at night. Professor McGonagall runs to stop them and is hit by four Stunners.',
      it: 'La Umbridge va di notte con degli Auror a cacciare Hagrid. La professoressa McGranitt accorre ed è colpita da quattro Schiantesimi.',
    },
  },
  doloresUmbridgeHeadFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who gives her power',
      it: 'Ministro che le dà potere',
    },
    summary: {
      en: 'Fudge sends Umbridge to Hogwarts to keep the school in hand. When Dumbledore flees, she becomes Headmistress.',
      it: 'Caramell manda la Umbridge a Hogwarts per controllare la scuola. Quando Silente fugge, lei diventa Preside.',
    },
  },
  doloresUmbridgeMagorian: {
    character: 'magorian',
    type: { en: 'Centaur she insults', it: 'Centauro che insulta' },
    summary: {
      en: 'In the Forest Umbridge meets Magorian and his herd and insults them. The centaurs carry her off.',
      it: 'Nella Foresta la Umbridge incontra Magorian e il suo branco e li insulta. I centauri la portano via.',
    },
  },
  doloresUmbridgeBack: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who takes back the school',
      it: 'Preside che si riprende la scuola',
    },
    summary: {
      en: 'Dumbledore goes alone into the Forest and brings Umbridge back from the centaurs. Then he is Headmaster again.',
      it: 'Silente entra da solo nella Foresta e riporta indietro la Umbridge dai centauri. Poi torna a essere Preside.',
    },
  },
  doloresUmbridgePeeves: {
    character: 'peeves',
    type: {
      en: 'Poltergeist who chases her out',
      it: 'Poltergeist che la caccia via',
    },
    summary: {
      en: 'Umbridge tries to leave without being seen. Peeves chases her out, hitting her with Professor McGonagall’s walking stick.',
      it: 'La Umbridge cerca di andarsene senza farsi vedere. Pix la insegue e la colpisce con il bastone della professoressa McGranitt.',
    },
  },
  // luna-lovegood
  lunaLovegoodHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy she meets on the way to school',
      it: 'Ragazzo che conosce andando a scuola',
    },
    summary: {
      en: 'Luna sees the winged horses that pull the carriages, as Harry does. She tells him he is as sane as she is.',
      it: 'Luna vede i cavalli alati che tirano le carrozze, proprio come Harry. Gli dice che è sano di mente quanto lei.',
    },
  },
  lunaLovegoodGinny: {
    character: 'ginny-weasley',
    type: { en: 'Girl from her year', it: 'Ragazza del suo stesso anno' },
    summary: {
      en: 'Ginny knows Luna already. She introduces her to Harry and Neville on the train.',
      it: 'Ginny conosce già Luna. Sul treno la presenta a Harry e Neville.',
    },
  },
  lunaLovegoodRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who makes her laugh', it: 'Ragazzo che la fa ridere' },
    summary: {
      en: 'Ron makes a joke on the train. Luna laughs so long that everyone stares at her.',
      it: 'Sul treno Ron fa una battuta. Luna ride così a lungo che tutti la fissano.',
    },
  },
  lunaLovegoodHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who calls her magazine rubbish',
      it: 'Ragazza che critica la sua rivista',
    },
    summary: {
      en: 'Hermione says that The Quibbler is rubbish. Luna coldly tells her that her father is the editor.',
      it: 'Hermione dice che Il Cavillo è spazzatura. Luna le risponde gelida che il direttore è suo padre.',
    },
  },
  lunaLovegoodNeville: {
    character: 'neville-longbottom',
    type: {
      en: 'Boy in her compartment',
      it: 'Ragazzo del suo scompartimento',
    },
    summary: {
      en: 'Neville does not want to disturb Luna on the train. Ginny makes him and Harry sit down with her.',
      it: 'Sul treno Neville non vuole disturbare Luna. Ginny fa sedere lui e Harry accanto a lei.',
    },
  },
  lunaLovegoodBelieves: {
    character: 'harry-potter',
    type: { en: 'Boy she believes', it: 'Ragazzo a cui crede' },
    summary: {
      en: 'Many say that Harry is lying about Voldemort. Luna tells him in front of others that she believes him.',
      it: 'Molti dicono che Harry mente su Voldemort. Luna gli dice davanti ad altri che lei gli crede.',
    },
  },
  lunaLovegoodTeacher: {
    character: 'harry-potter',
    type: {
      en: 'Boy whose secret group she joins',
      it: 'Ragazzo nel cui gruppo segreto entra',
    },
    summary: {
      en: 'Luna believes Harry’s word about Voldemort. When he agrees to teach Defence in secret, she joins the group.',
      it: 'Luna crede alle parole di Harry su Voldemort. Quando lui accetta di insegnare Difesa in segreto, entra nel gruppo.',
    },
  },
  lunaLovegoodLion: {
    character: 'ron-weasley',
    type: { en: 'Keeper she cheers for', it: 'Portiere per cui fa il tifo' },
    summary: {
      en: 'Luna is in Ravenclaw, but she cheers for Gryffindor in Ron’s first match. Her lion hat really roars.',
      it: 'Luna è di Corvonero, ma alla prima partita di Ron tifa per Grifondoro. Il suo cappello a leone ruggisce davvero.',
    },
  },
  lunaLovegoodInterview: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who asks for her help',
      it: 'Ragazza che le chiede aiuto',
    },
    summary: {
      en: 'Hermione wants Harry’s story told. Luna gets her father to print it in The Quibbler.',
      it: 'Hermione vuole che la storia di Harry si sappia. Luna la fa pubblicare da suo padre sul Cavillo.',
    },
  },
  lunaLovegoodRita: {
    character: 'rita-skeeter',
    type: {
      en: 'Reporter who writes for her father',
      it: 'Giornalista che scrive per suo padre',
    },
    summary: {
      en: 'Rita interviews Harry while Luna sits at the table. She looks down on The Quibbler, but she has to write for it.',
      it: 'Rita intervista Harry mentre Luna è seduta al tavolo. Disprezza Il Cavillo, ma deve scrivere per quello.',
    },
  },
  lunaLovegoodHarryFight: {
    character: 'harry-potter',
    type: {
      en: 'Friend she follows to the Ministry',
      it: 'Amico che segue al Ministero',
    },
    summary: {
      en: 'Luna tells Harry that she believes him. She goes to the Ministry with him and hears the voices behind the veil as he does.',
      it: 'Luna dice a Harry che gli crede. Va con lui al Ministero e, come lui, sente le voci dietro il velo.',
    },
  },
  lunaLovegoodThestrals: {
    character: 'thestrals',
    type: { en: 'Creatures she can see', it: 'Creature che riesce a vedere' },
    summary: {
      en: 'Luna can see the Thestrals, as only those who have seen death can. They carry her and her friends to London.',
      it: 'Luna vede i Thestral, come può fare solo chi ha visto la morte. Portano lei e i suoi amici fino a Londra.',
    },
  },
  lunaLovegoodNevilleFight: {
    character: 'neville-longbottom',
    type: {
      en: 'Friend from Dumbledore’s Army',
      it: 'Amico dell’Esercito di Silente',
    },
    summary: {
      en: 'Luna and Neville train together in Dumbledore’s Army. Both go to the Ministry with Harry.',
      it: 'Luna e Neville si allenano insieme nell’Esercito di Silente. Tutti e due vanno al Ministero con Harry.',
    },
  },
  lunaLovegoodGinnyFight: {
    character: 'ginny-weasley',
    type: {
      en: 'Friend from Dumbledore’s Army',
      it: 'Amica dell’Esercito di Silente',
    },
    summary: {
      en: 'Ginny and Luna learn to defend themselves in the same secret lessons. They fight the Death Eaters on the same night.',
      it: 'Ginny e Luna imparano a difendersi alle stesse lezioni segrete. Affrontano i Mangiamorte la stessa notte.',
    },
  },
  lunaLovegoodHermioneFight: {
    character: 'hermione-granger',
    type: {
      en: 'Friend who thinks very differently',
      it: 'Amica che la pensa in tutt’altro modo',
    },
    summary: {
      en: 'Hermione trusts what can be proved, and Luna believes in creatures nobody has seen. They still fight on the same side.',
      it: 'Hermione si fida di ciò che si può provare, Luna crede a creature mai viste da nessuno. Combattono comunque dalla stessa parte.',
    },
  },
  lunaLovegoodComfort: {
    character: 'harry-potter',
    type: { en: 'Friend she comforts', it: 'Amico che consola' },
    summary: {
      en: 'After Sirius’s death Luna tells Harry that she lost her mother at nine. She is sure they will see the dead again.',
      it: 'Dopo la morte di Sirius Luna racconta a Harry che ha perso la madre a nove anni. È sicura che rivedranno i morti.',
    },
  },
  lunaLovegoodGinnyHurt: {
    character: 'ginny-weasley',
    type: { en: 'Friend she protects', it: 'Amica che protegge' },
    summary: {
      en: 'At the Ministry Ginny is hurt and can hardly walk. Luna stays with her against the Death Eaters.',
      it: 'Al Ministero Ginny è ferita e riesce appena a camminare. Luna resta con lei contro i Mangiamorte.',
    },
  },
  lunaLovegoodRonHurt: {
    character: 'ron-weasley',
    type: { en: 'Friend she looks after', it: 'Amico di cui si occupa' },
    summary: {
      en: 'A spell leaves Ron confused and giggling at the Ministry. Luna helps to get him away from the Death Eaters.',
      it: 'Al Ministero un incantesimo lascia Ron confuso e ridacchiante. Luna aiuta a portarlo via dai Mangiamorte.',
    },
  },
} satisfies Record<string, Relationship>

const links = phoenixLeadLinks

export const phoenixLeadRelationships = {
  'nymphadora-tonks': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.nymphadoraTonksHarry,
        links.nymphadoraTonksMoody,
        links.nymphadoraTonksVernon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [
        links.nymphadoraTonksHarry,
        links.nymphadoraTonksMoody,
        links.nymphadoraTonksPortrait,
        links.nymphadoraTonksVernon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [
        links.nymphadoraTonksHarry,
        links.nymphadoraTonksMoody,
        links.nymphadoraTonksHermione,
        links.nymphadoraTonksPortrait,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      value: [
        links.nymphadoraTonksAndromeda,
        links.nymphadoraTonksSirius,
        links.nymphadoraTonksBellatrix,
        links.nymphadoraTonksTed,
        links.nymphadoraTonksHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.nymphadoraTonksEscort,
        links.nymphadoraTonksAndromeda,
        links.nymphadoraTonksSirius,
        links.nymphadoraTonksMoody,
        links.nymphadoraTonksBellatrix,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.nymphadoraTonksGift,
        links.nymphadoraTonksAndromeda,
        links.nymphadoraTonksSirius,
        links.nymphadoraTonksArthur,
        links.nymphadoraTonksMoody,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.nymphadoraTonksHarryRescue,
        links.nymphadoraTonksSiriusFight,
        links.nymphadoraTonksMoodyFight,
        links.nymphadoraTonksKingsley,
        links.nymphadoraTonksHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.nymphadoraTonksDuel,
        links.nymphadoraTonksSiriusCousin,
        links.nymphadoraTonksHarryRescue,
        links.nymphadoraTonksLucius,
        links.nymphadoraTonksAndromeda,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.nymphadoraTonksHarryRescue,
        links.nymphadoraTonksDuel,
        links.nymphadoraTonksSiriusCousin,
        links.nymphadoraTonksAndromeda,
        links.nymphadoraTonksVernonWarned,
      ],
    },
  ],
  'kingsley-shacklebolt': [
    {
      ...NOT_SHOWN,
      chapter: 97,
      value: [
        links.kingsleyShackleboltHarry,
        links.kingsleyShackleboltMoody,
        links.kingsleyShackleboltSturgis,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 99,
      value: [
        links.kingsleyShackleboltHunt,
        links.kingsleyShackleboltHarry,
        links.kingsleyShackleboltMoody,
        links.kingsleyShackleboltSturgis,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: [
        links.kingsleyShackleboltHunt,
        links.kingsleyShackleboltArthur,
        links.kingsleyShackleboltTonks,
        links.kingsleyShackleboltHarry,
        links.kingsleyShackleboltMoody,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 121,
      value: [
        links.kingsleyShackleboltDumbledore,
        links.kingsleyShackleboltFudge,
        links.kingsleyShackleboltMarietta,
        links.kingsleyShackleboltUmbridge,
        links.kingsleyShackleboltHunt,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.kingsleyShackleboltDumbledoreF,
        links.kingsleyShackleboltHarryRescue,
        links.kingsleyShackleboltFudge,
        links.kingsleyShackleboltSiriusFight,
        links.kingsleyShackleboltDawlish,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.kingsleyShackleboltSiriusTibet,
        links.kingsleyShackleboltDumbledore,
        links.kingsleyShackleboltBellatrix,
        links.kingsleyShackleboltFudge,
        links.kingsleyShackleboltHarryRescue,
      ],
    },
  ],
  'kreacher': [
    {
      ...NOT_SHOWN,
      chapter: 98,
      value: [links.kreacherHermione, links.kreacherRon],
    },
    {
      ...NOT_SHOWN,
      chapter: 100,
      film: 5,
      value: [links.kreacherSirius, links.kreacherHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 101,
      value: [
        links.kreacherMistress,
        links.kreacherSiriusHate,
        links.kreacherHarry,
        links.kreacherHermioneInsult,
        links.kreacherElladora,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 117,
      value: [
        links.kreacherMistress,
        links.kreacherSiriusHate,
        links.kreacherGift,
        links.kreacherHarry,
        links.kreacherElladora,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      value: [
        links.kreacherMistress,
        links.kreacherSiriusDead,
        links.kreacherGift,
        links.kreacherHarry,
        links.kreacherElladora,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 131,
      value: [
        links.kreacherSiriusBetray,
        links.kreacherLie,
        links.kreacherNarcissa,
        links.kreacherDumbledore,
        links.kreacherBuckbeak,
      ],
    },
  ],
  'dolores-umbridge': [
    {
      ...NOT_SHOWN,
      chapter: 102,
      value: [
        links.doloresUmbridgeFudge,
        links.doloresUmbridgeHarry,
        links.doloresUmbridgeDumbledore,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 105,
      value: [
        links.doloresUmbridgeSpeech,
        links.doloresUmbridgeFudge,
        links.doloresUmbridgeHarry,
        links.doloresUmbridgeFilch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.doloresUmbridgeQuill,
        links.doloresUmbridgeSpeech,
        links.doloresUmbridgeFudge,
        links.doloresUmbridgeFilch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 109,
      value: [
        links.doloresUmbridgeQuill,
        links.doloresUmbridgeHighFudge,
        links.doloresUmbridgeMcGonagall,
        links.doloresUmbridgeTrelawney,
        links.doloresUmbridgeLupin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 115,
      value: [
        links.doloresUmbridgeQuill,
        links.doloresUmbridgeHighFudge,
        links.doloresUmbridgeHagrid,
        links.doloresUmbridgeMcGonagall,
        links.doloresUmbridgeFred,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 120,
      value: [
        links.doloresUmbridgeQuill,
        links.doloresUmbridgeHighFudge,
        links.doloresUmbridgeSacked,
        links.doloresUmbridgeFirenze,
        links.doloresUmbridgeHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 122,
      value: [
        links.doloresUmbridgeReplaced,
        links.doloresUmbridgeQuill,
        links.doloresUmbridgeTwins,
        links.doloresUmbridgeDraco,
        links.doloresUmbridgeMarietta,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 126,
      value: [
        links.doloresUmbridgeDementors,
        links.doloresUmbridgeHermione,
        links.doloresUmbridgeReplaced,
        links.doloresUmbridgeSnape,
        links.doloresUmbridgeStunners,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 127,
      film: 5,
      value: [
        links.doloresUmbridgeQuill,
        links.doloresUmbridgeHeadFudge,
        links.doloresUmbridgeHermione,
        links.doloresUmbridgeMagorian,
        links.doloresUmbridgeSacked,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 128,
      value: [
        links.doloresUmbridgeDementors,
        links.doloresUmbridgeReplaced,
        links.doloresUmbridgeHermione,
        links.doloresUmbridgeMagorian,
        links.doloresUmbridgeStunners,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.doloresUmbridgeDementors,
        links.doloresUmbridgeBack,
        links.doloresUmbridgePeeves,
        links.doloresUmbridgeMagorian,
        links.doloresUmbridgeStunners,
      ],
    },
  ],
  'luna-lovegood': [
    {
      ...NOT_SHOWN,
      chapter: 104,
      value: [
        links.lunaLovegoodHarry,
        links.lunaLovegoodGinny,
        links.lunaLovegoodHermione,
        links.lunaLovegoodRon,
        links.lunaLovegoodNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 107,
      value: [
        links.lunaLovegoodBelieves,
        links.lunaLovegoodGinny,
        links.lunaLovegoodHermione,
        links.lunaLovegoodRon,
        links.lunaLovegoodNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 113,
      value: [
        links.lunaLovegoodTeacher,
        links.lunaLovegoodLion,
        links.lunaLovegoodGinny,
        links.lunaLovegoodHermione,
        links.lunaLovegoodNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 119,
      value: [
        links.lunaLovegoodTeacher,
        links.lunaLovegoodInterview,
        links.lunaLovegoodRita,
        links.lunaLovegoodLion,
        links.lunaLovegoodGinny,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 129,
      film: 5,
      value: [
        links.lunaLovegoodHarryFight,
        links.lunaLovegoodThestrals,
        links.lunaLovegoodNevilleFight,
        links.lunaLovegoodGinnyFight,
        links.lunaLovegoodHermioneFight,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 130,
      value: [
        links.lunaLovegoodHarryFight,
        links.lunaLovegoodThestrals,
        links.lunaLovegoodGinnyHurt,
        links.lunaLovegoodRonHurt,
        links.lunaLovegoodNevilleFight,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 132,
      value: [
        links.lunaLovegoodComfort,
        links.lunaLovegoodGinnyHurt,
        links.lunaLovegoodThestrals,
        links.lunaLovegoodNevilleFight,
        links.lunaLovegoodInterview,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
