import type { Dated, Story, Timeline } from '~/data/types'

import {
  OUT_OF_THE_CAGE,
  PH_CAGE,
  PRISONER_LIBRARY,
} from './east-blue.chronicle'
import { A_TOUCH_FROM_DEVON } from './egghead.chronicle'
import { KILLED_FOR_HIS_POWER } from './thriller-bark.chronicle'
import { FOR_A_BOUNTY } from './water-seven.chronicle'

// Scenes two or more of the cast share, filed under each owner with the same
// title and body; a chronicle may not link its own owner, so the owners go
// unlinked here.

/** The eleven rookies on Sabaody: Hawkins, Bege, Bonney, Kid, Killer, Apoo, Urouge, Drake. */
const ELEVEN_ROOKIES: Dated<Story> = {
  episode: 392,
  chapter: 498,
  value: {
    title: { it: 'Undici esordienti', en: 'Eleven rookies' },
    body: {
      it: 'Nel suo locale a Sabaody, [[shakky|Shakky]] racconta ai pirati di Cappello di Paglia che undici pirati esordienti, tutti con una taglia oltre i 100 milioni, sono arrivati nell’arcipelago nello stesso momento. Tra loro ci sono [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]]. Intanto gli altri sono sparsi per le isole. In un ristorante del Grove 24 Capone Bege guarda disgustato Jewelry Bonney che divora tutto ciò che ha davanti. A un altro tavolo un cameriere rovescia del cibo addosso a uno degli uomini di Basil Hawkins, e Hawkins gli dice che oggi è una giornata sfortunata. Scratchmen Apoo ed Eustass Kidd si affrontano, poi decidono di rimandare lo scontro al Nuovo Mondo. X Drake ferma una lotta fra Urouge e Killer e dice loro la stessa cosa. Mentre Drake si allontana, [[trafalgar-law|Law]] gli chiede quanti uomini abbia ucciso.',
      en: 'At her bar on Sabaody, [[shakky|Shakky]] tells the Straw Hats that eleven rookie pirates, each with a bounty over 100 million, have reached the archipelago at the same time. [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]] are two of them. The others are spread across the islands. In a restaurant in Grove 24, Capone Bege watches in disgust as Jewelry Bonney eats everything in front of her. At another table a waiter spills food on one of Basil Hawkins’s men, and Hawkins tells him it is an unlucky day. Scratchmen Apoo and Eustass Kid square up, then agree to save their fight for the New World. X Drake breaks up a fight between Urouge and Killer and tells them the same thing. As Drake walks away, [[trafalgar-law|Law]] asks him how many men he has killed.',
    },
  },
}

/** A World Noble on the street and Zoro in his path: Urouge, Apoo, Bege, Bonney. */
const THE_NOBLE_IN_THE_STREET: Dated<Story> = {
  episode: 393,
  chapter: 499,
  value: {
    title: {
      it: 'Un Nobile Mondiale per strada',
      en: 'A World Noble in the street',
    },
    body: {
      it: 'Un Nobile Mondiale attraversa Sabaody e tutti si inginocchiano, pirati compresi. Lo fa anche Urouge, pur chiamando i nobili piccole creature disgustose. Il nobile decide di prendersi in moglie un’infermiera e spara al suo fidanzato quando lui protesta. Poi [[roronoa-zoro|Zoro]], che non ha idea di chi sia, gli passa davanti. Il nobile spara, Zoro schiva e mette mano alla spada, e Jewelry Bonney gli salta addosso, gli spalma del succo di pomodoro sulla fronte e grida che hanno sparato a suo fratello. Il nobile se ne va soddisfatto. Bonney rimprovera Zoro: un incidente del genere farebbe arrivare un ammiraglio. Capone Bege lo trova pazzo, Scratchmen Apoo ha sentito il suo istinto omicida e Urouge si chiede che capitano possa avere.',
      en: 'A World Noble is coming through Sabaody and everyone kneels, pirates included. Urouge kneels too, though he calls the nobles nasty little things. The noble decides to take a nurse as his wife and shoots her fiancé when he objects. Then [[roronoa-zoro|Zoro]], who has no idea who he is, walks across his path. The noble fires, Zoro dodges and reaches for his sword, and Jewelry Bonney throws herself at him, smears tomato juice on his forehead and cries that her brother has been shot. The noble walks on, satisfied. Bonney scolds Zoro: an incident like that would bring an admiral down on them all. Capone Bege thinks Zoro is insane, Scratchmen Apoo felt his killing intent, and Urouge wonders what kind of captain he has.',
    },
  },
}

/** Outside the auction house and the beam that follows: Kid, Killer. */
const NO_MERCY_NEXT_TIME: Dated<Story> = {
  episode: 399,
  chapter: 505,
  value: {
    title: { it: 'La prossima volta niente pietà', en: 'No mercy next time' },
    body: {
      it: 'Fuori dalla casa d’aste Kidd, [[monkey-d-luffy|Rufy]] e [[trafalgar-law|Law]] ripuliscono insieme la strada dai Marine. Kidd avverte Rufy che la prossima volta che si incontreranno non avrà pietà. Rufy risponde che sarà lui a trovare lo One Piece. Mentre Kidd lo fissa, Killer abbatte un Marine che stava per colpirlo. Nel Nuovo Mondo, dice Kidd, chi non ha il coraggio di dire una cosa del genere è già morto. Le ciurme corrono verso le loro navi. Lungo la strada un raggio colpisce Kidd: a sparare è qualcuno identico al membro della Flotta dei Sette [[bartholomew-kuma|Orso]], e Kidd vuole sapere che ci fa uno di loro sull’isola.',
      en: 'Outside the auction house Kid, [[monkey-d-luffy|Luffy]] and [[trafalgar-law|Law]] clear the street of Marines together. Kid warns Luffy that next time they meet he will show no mercy. Luffy answers that he is the one who will find the One Piece. As Kid stares at him, Killer cuts down a Marine about to strike him. In the New World, Kid says, anyone without the nerve to say that is as good as dead. The crews head for their ships. On the way, a beam hits Kid, fired by someone who looks exactly like the Warlord [[bartholomew-kuma|Kuma]], and Kid demands to know why a Warlord is on the island.',
    },
  },
}

/** The admiral lands and the rookies stay: Hawkins, Urouge, Drake, Apoo. */
const AN_ADMIRAL_ON_THE_ISLAND: Dated<Story> = {
  episode: 401,
  chapter: 508,
  value: {
    title: { it: 'Un ammiraglio sull’isola', en: 'An admiral on the island' },
    body: {
      it: 'A Sabaody si sparge la voce che è arrivato un ammiraglio, e i pirati scappano per i grove. Scratchmen Apoo resta lì vicino a guardarlo. Quando l’ammiraglio trova Basil Hawkins, la sua ciurma lo supplica di fuggire, ma lui risponde con calma che oggi non è destinato a morire. Altrove Urouge combatte contro un gigante identico al membro della Flotta dei Sette [[bartholomew-kuma|Orso]]. X Drake, che un tempo era un contrammiraglio della Marina, si unisce alla lotta contro il gigante.',
      en: 'Word spreads that an admiral has landed on Sabaody, and pirates scatter across the groves. Scratchmen Apoo stays nearby to watch him. When the admiral finds Basil Hawkins, Hawkins’s crew begs him to run, but he calmly tells them he is not destined to die today. Elsewhere Urouge is fighting a giant who looks exactly like the Warlord [[bartholomew-kuma|Kuma]]. X Drake, once a Marine rear admiral himself, joins the fight against the giant.',
    },
  },
}

/** Kizaru against four rookies: Hawkins, Urouge, Drake, Apoo. */
const ONE_ADMIRAL: Dated<Story> = {
  episode: 402,
  chapter: 510,
  value: {
    title: {
      it: 'Un ammiraglio contro quattro',
      en: 'One admiral against four',
    },
    body: {
      it: 'Urouge mette a segno un pugno dopo l’altro sul gigante identico a [[bartholomew-kuma|Orso]], finché il gigante non lo abbatte con un raggio laser. Drake riconosce in quel raggio la stessa luce dell’ammiraglio [[borsalino|Kizaru]]. Mentre Urouge si rialza, Kizaru lo scaglia con un calcio attraverso diversi edifici. Poi acceca Basil Hawkins con un lampo di luce. Allora Scratchmen Apoo suona musica sul proprio corpo: un suono taglia via un braccio all’ammiraglio e un’esplosione lo manda a terra. Apoo scappa, ma Kizaru si ricompone, lo raggiunge e lo abbatte con un calcio. Con un altro calcio mette fuori combattimento Drake, poi spara a Hawkins. Mentre si avvicina per finirlo, il suo lumacofono squilla.',
      en: 'Urouge lands punch after punch on the giant who looks like [[bartholomew-kuma|Kuma]], until the giant brings him down with a laser. Drake knows that beam: it is the same light as Admiral [[borsalino|Kizaru]]’s. As Urouge gets back up, Kizaru kicks him through several buildings. Then he blinds Basil Hawkins with a flash of light. Then Scratchmen Apoo plays music on his own body: a sound cuts off one of the admiral’s arms and a blast knocks him to the ground. Apoo runs, but Kizaru pulls himself back together, catches him and kicks him down. Another kick takes out Drake, and Kizaru shoots Hawkins. As he walks over to finish him, his transponder snail rings.',
    },
  },
}

/** The Ox Bell read on a New World island: Kid, Killer. */
const SIXTEEN_STROKES: Dated<Story> = {
  episode: 511,
  chapter: 594,
  value: {
    title: { it: 'Sedici rintocchi', en: 'Sixteen strokes' },
    body: {
      it: 'Su un’isola del Nuovo Mondo, i Pirati di Kidd leggono che [[monkey-d-luffy|Rufy]] è tornato a Marineford per suonare sedici volte la Campana del Bue. Kidd chiede cosa sia quella campana, e Killer gli spiega l’usanza che c’è dietro quel numero. Fuori dal loro accampamento ci sono i pirati che hanno sconfitto, uomini che volevano arrendersi e tornare a casa. Kidd li ha uccisi per questo, e ride della loro debolezza.',
      en: 'On an island in the New World, the Kid Pirates read that [[monkey-d-luffy|Luffy]] has gone back to Marineford to ring the Ox Bell sixteen times. Kid asks what the bell is, and Killer explains the custom behind the number. Outside their camp are the pirates they have beaten, men who wanted to give up and go home. Kid has killed them for it, and he laughs at their weakness.',
    },
  },
}

/** Corazon dies with Law hidden in the chest: Trafalgar Law, Donquixote Rosinante. */
export const CHEST_SMILE = {
  episode: 706,
  chapter: 768,
  value: {
    title: {
      it: 'Il baule e il sorriso di Corazon',
      en: 'The chest and Corazon’s smile',
    },
    body: {
      it: 'Anni prima di diventare capitano, il chirurgo dal cappello a macchie è un bambino chiuso in un baule del tesoro da Corazon, un uomo goffo che tutti credevano muto. Corazon lo ha avvolto nel suo potere perché non ne esca alcun suono, e ha deciso che il ragazzo lo ricorderà sorridente. Fuori, [[donquixote-doflamingo|Do Flamingo]] mette alle strette il fratello, che gli dice che il ragazzo è finalmente libero da lui, e gli spara. La ciurma porta via il tesoro, e Law sguscia via senza farsi vedere, piangendo senza un suono. Corazon resiste per tenere il silenzio intorno a lui; solo quando muore Law ritrova la voce, coperta dai cannoni della Marina.',
      en: 'Before he was a captain, the surgeon in the spotted hat was a boy shut in a treasure chest by Corazon, a clumsy man everyone believed mute. Corazon has wrapped him in his power so no sound can get out, and has decided the boy will remember him smiling. Outside, [[donquixote-doflamingo|Doflamingo]] corners his brother, who tells him the boy is free of him at last, and shoots him. The crew carries off the treasure, and Law slips away unseen, weeping without a sound. Corazon holds on to keep the silence around him; only when he dies does Law’s voice come back, lost under the Marine cannons.',
    },
  },
} satisfies Dated<Story>

/** Fujitora’s die, rolled by Tsuru on Dressrosa: Issho, Tsuru. */
export const THE_DIE = {
  episode: 740,
  chapter: 796,
  value: {
    title: { it: 'Il dado', en: 'The die' },
    body: {
      it: 'Ogni giorno Fujitora tira un dado per decidere se dare la caccia ai Pirati di Cappello di Paglia: soltanto un uno li salva. Per due giorni esce uno. Il terzo giorno arrivano a Dressrosa [[sengoku|Sengoku]] e Tsuru, e Fujitora porge il dado a Tsuru. Lei tira un sei. Fujitora mobilita subito i marine contro i Pirati di Cappello di Paglia e contro i criminali ospitati nel palazzo reale.',
      en: 'Each day Fujitora rolls a die to decide whether to go after the Straw Hats: only a one spares them. For two days it comes up one. On the third day [[sengoku|Sengoku]] and Tsuru arrive on Dressrosa, and Fujitora hands Tsuru the die. She rolls a six. Fujitora mobilises the Marines at once against the Straw Hats and the criminals sheltered in the royal palace.',
    },
  },
} satisfies Dated<Story>

/** Whitebeard’s retreat and the frozen commander: Jozu, Blenheim. */
const TOO_HEAVY: Dated<Story> = {
  episode: 482,
  chapter: 573,
  value: {
    title: { it: 'Troppo pesante da portare', en: 'Too heavy to carry' },
    body: {
      it: '[[edward-newgate|Barbabianca]] ordina alla sua ciurma di lasciare Marineford e di tornare vivi nel Nuovo Mondo, mentre lui resta indietro a tenere a bada la Marina. I suoi uomini lo pregano di venire con loro, e lui non cambia idea. Durante la ritirata alcuni di loro cercano di sollevare Jozu, che [[kuzan|Aokiji]] ha congelato da capo a piedi, e non ci riescono: è troppo pesante. Chiamano Blenheim.',
      en: '[[edward-newgate|Whitebeard]] orders his crew to leave Marineford and get back to the New World alive, while he stays behind to hold off the Marines. His men beg him to come with them, and he will not change his mind. In the retreat, a group of them try to lift Jozu, whom [[kuzan|Aokiji]] has frozen solid, and cannot: he is too heavy. They call for Blenheim.',
    },
  },
}

/** The commanders in Akainu’s way after Whitebeard’s death: Vista, Atmos, Blenheim. */
const BETWEEN_AKAINU_AND_LUFFY: Dated<Story> = {
  episode: 487,
  chapter: 578,
  value: {
    title: { it: 'Fra Akainu e Rufy', en: 'Between Akainu and Luffy' },
    body: {
      it: '[[sakazuki|Akainu]] insegue [[jinbe|Jinbe]], che sta portando via [[monkey-d-luffy|Rufy]], e li ferisce entrambi. [[crocodile|Crocodile]] li allontana dall’ammiraglio con la sua sabbia. Quando Akainu alza gli occhi, davanti a lui ci sono i comandanti dei Pirati di Barbabianca, fra cui Vista, Atomos e Blenheim, insieme a Crocodile: non gli lasceranno raggiungere Rufy.',
      en: '[[sakazuki|Akainu]] chases [[jinbe|Jinbe]], who is carrying [[monkey-d-luffy|Luffy]] away, and wounds them both. [[crocodile|Crocodile]] blows the two of them clear of the admiral with his sand. When Akainu looks up, the Whitebeard Pirates’ commanders are standing in front of him, Vista, Atmos and Blenheim among them, with Crocodile beside them: they will not let him reach Luffy.',
    },
  },
}

/** The burial of Whitebeard and Ace: Jozu, Vista, Atmos, Blenheim. */
const TWO_GRAVES: Dated<Story> = {
  episode: 505,
  chapter: 590,
  value: {
    title: {
      it: 'Due tombe nel Nuovo Mondo',
      en: 'Two graves in the New World',
    },
    body: {
      it: 'Da qualche parte nel Nuovo Mondo, i Pirati di Barbabianca tornati da Marineford seppelliscono [[edward-newgate|Barbabianca]] e [[portgas-d-ace|Ace]], con i Pirati del Rosso accanto. Jozu, Vista, Atomos e Blenheim sono davanti alle tombe con il resto della ciurma. [[marco|Marco]] ringrazia [[shanks|Shanks]] per tutto quello che ha fatto per loro.',
      en: 'Somewhere in the New World, the Whitebeard Pirates who came back from Marineford bury [[edward-newgate|Whitebeard]] and [[portgas-d-ace|Ace]], with the Red Hair Pirates beside them. Jozu, Vista, Atmos and Blenheim stand at the graves with the rest of the crew. [[marco|Marco]] thanks [[shanks|Shanks]] for everything he has done for them.',
    },
  },
}

/** What Teach did on the sixth level, reported to Sengoku: Catarina Devon, Avalo Pizarro. */
const SURVIVORS_OF_LEVEL_SIX: Dated<Story> = {
  episode: 490,
  chapter: 581,
  value: {
    title: {
      it: 'I sopravvissuti del sesto livello',
      en: 'Survivors of Level 6',
    },
    body: {
      it: 'Dopo la guerra, un ufficiale della Marina racconta a [[sengoku|Sengoku]] che cosa è successo a Impel Down. Molti prigionieri sono evasi. Al sesto livello [[marshall-d-teach|Teach]] ha fatto combattere i detenuti fra loro fino alla morte, nelle loro celle, e ha preso con sé i sopravvissuti: fra loro Avalo Pizarro e Katarina Devon. Sengoku vuole diffondere subito i manifesti delle taglie, ma il Governo Mondiale ha ordinato di tenere nascosta tutta la faccenda, e lui va su tutte le furie.',
      en: 'After the war, a Marine officer tells [[sengoku|Sengoku]] what happened in Impel Down. Many prisoners have escaped. On the sixth level, [[marshall-d-teach|Teach]] had the prisoners fight one another to the death in their cells, and took the survivors into his crew: Avalo Pizarro and Catarina Devon among them. Sengoku wants wanted posters out at once, but the World Government has ordered the whole affair kept quiet, and he is furious.',
    },
  },
}

/** The Blackbeard Pirates fall on Whitebeard: Jesus Burgess, Catarina Devon, Avalo Pizarro. */
const THE_CREW_FALLS_ON_WHITEBEARD: Dated<Story> = {
  episode: 485,
  chapter: 577,
  value: {
    title: {
      it: 'Tutta la ciurma contro Barbabianca',
      en: 'The whole crew against Whitebeard',
    },
    body: {
      it: 'Sul patibolo di Marineford, [[edward-newgate|Barbabianca]] attacca [[marshall-d-teach|Teach]], che ha tradito la sua ciurma, e per poco non lo uccide. Allora tutti i Pirati di Barbanera si gettano insieme sul vecchio, con pistole e lame: fra loro Jesus Burgess, Katarina Devon e Avalo Pizarro, insieme a [[laffitte|Lafitte]] e [[shiryu|Shiryu]]. Barbabianca incassa ogni colpo e non cade. Muore in piedi.',
      en: 'On the Marineford scaffold, [[edward-newgate|Whitebeard]] attacks [[marshall-d-teach|Teach]], who betrayed his crew, and nearly kills him. Then the whole of the Blackbeard Pirates fall on the old man at once, with guns and blades: Jesus Burgess, Catarina Devon and Avalo Pizarro among them, with [[laffitte|Laffitte]] and [[shiryu|Shiryu]]. Whitebeard takes every blow and does not fall. He dies on his feet.',
    },
  },
}

/** Burgess calls his crewmates from the revolutionaries’ island: Jesus Burgess, Laffitte, Shiryu. */
const A_CALL_FROM_THE_REVOLUTIONARIES: Dated<Story> = {
  episode: 752,
  chapter: 803,
  value: {
    title: {
      it: 'Una chiamata dall’isola dei rivoluzionari',
      en: 'A call from the revolutionaries’ island',
    },
    body: {
      it: 'Due navi con la bandiera dei Pirati di Barbanera solcano il Nuovo Mondo. Su una delle due, Lafitte e Shiryu ricevono una chiamata da Jesus Burgess. Si è imbarcato di nascosto su una nave, e adesso si trova sull’isola dove l’Armata Rivoluzionaria ha il suo quartier generale. Dice loro di portare tutta la ciurma e attaccare, perché lì ci sono armi in quantità da prendere, e di portare anche [[doc-q|Doc Q]]: è ferito gravemente.',
      en: 'Two ships flying the Blackbeard Pirates’ flag sail through the New World. On one of them, Laffitte and Shiryu get a call from Jesus Burgess. He stowed away on a ship, and now he is on the island where the Revolutionary Army has its headquarters. He tells them to bring the whole crew and attack, because there are plenty of weapons to take, and to bring [[doc-q|Doc Q]] too: he is badly hurt.',
    },
  },
}

/** The dated stories for the characters Summit War introduces. */
export const summitWarChronicles = {
  'jinbe': [
    {
      episode: 430,
      value: {
        title: {
          it: 'La cella del Cavaliere del Mare',
          en: 'The Knight of the Sea’s cell',
        },
        body: {
          it: 'Nel livello più basso di Impel Down, nella stessa cella di [[portgas-d-ace|Ace]], siede un uomo-pesce enorme che nessuno degli altri detenuti osa provocare: Jinbe, il Cavaliere del Mare, uno dei Sette membri della Flotta. Non è lì per un crimine. Il Governo gli ha ordinato di prendere le armi contro [[edward-newgate|Barbabianca]] e lui ha rifiutato, e per questo ha scelto la catena. Dice ad Ace che rinuncerebbe al titolo pur di fermare la guerra che sta arrivando, perché quella guerra travolgerà anche il suo popolo.',
          en: 'On the lowest level of Impel Down, in the same cell as [[portgas-d-ace|Ace]], sits a huge fish-man none of the other inmates dares to provoke: Jinbe, the Knight of the Sea, one of the Seven Warlords. He is not there for a crime. The Government ordered him to take up arms against [[edward-newgate|Whitebeard]] and he refused, and for that he chose the chain. He tells Ace he would give up the title to stop the war that is coming, because that war will sweep over his people too.',
        },
      },
    },
    {
      episode: 443,
      value: {
        title: {
          it: 'Un cappello di paglia fra le sbarre',
          en: 'A straw hat among the bars',
        },
        body: {
          it: 'Al sesto livello di Impel Down, mentre trappole e gas soporifero rallentano tutti, un uomo-pesce enorme riconosce all’istante chi ha di fronte: quel cappello di paglia può appartenere solo al fratello di [[portgas-d-ace|Ace]]. Jinbe gli grida che le guardie hanno appena portato via Ace e che c’è ancora tempo per raggiungerlo, poi chiede di essere liberato anche lui, pronto a sacrificarsi pur di salvarlo. [[monkey-d-luffy|Rufy]] non esita, convinto dalla sua sola onestà, e lascia che Inazuma gli sciolga le manette insieme a quelle di [[crocodile|Crocodile]], appena reclutato con la stessa mossa.',
          en: 'On the sixth level of Impel Down, while traps and sleeping gas slow everyone down, a huge fish-man recognises at once who stands before him: that straw hat can only belong to [[portgas-d-ace|Ace]]’s brother. Jinbe shouts that the guards have just taken Ace away and there is still time to catch him, then asks to be freed as well, ready to risk everything to save him. [[monkey-d-luffy|Luffy]] does not hesitate, convinced by his honesty alone, and lets Inazuma unlock his cuffs along with [[crocodile|Crocodile]]’s, recruited by the same offer just moments before.',
        },
      },
    },
    {
      episode: 450,
      chapter: 547,
      value: {
        title: { it: 'Una nave per la fuga', en: 'A warship for the escape' },
        body: {
          it: 'Jinbe aiuta [[crocodile|Crocodile]] a impadronirsi di una nave della Marina mentre i detenuti cercano di evadere da Impel Down. Le altre navi si preparano a sparare, ma Jinbe attacca dall’acqua per fermarle. Si mette in contatto con [[monkey-d-luffy|Rufy]] e gli dice di tuffarsi in mare quando arriva a riva.',
          en: 'Jinbe helps [[crocodile|Crocodile]] seize a Marine warship while the prisoners try to escape from Impel Down. The other ships prepare to fire, but Jinbe attacks from the water to stop them. He makes contact with [[monkey-d-luffy|Luffy]] and tells him to jump into the sea when he reaches the shore.',
        },
      },
    },
    {
      episode: 466,
      chapter: 557,
      value: {
        title: {
          it: 'Le dimissioni gridate a Sengoku',
          en: 'Resignation shouted at Sengoku',
        },
        body: {
          it: 'Appena sbarcato a Marineford, Jinbe ripesca dall’acqua uno per uno gli utilizzatori di frutti del diavolo caduti in mare durante l’assalto, che da soli affogherebbero senza rimedio. Poi si volta verso [[sengoku|Sengoku]], in mezzo al caos della battaglia appena cominciata, e grida che si dimette dalla Flotta dei Sette, lì, davanti a tutti.',
          en: 'The moment he lands at Marineford, Jinbe fishes out of the water, one by one, the devil fruit users who fell in during the assault and would otherwise drown without hope. Then he turns to [[sengoku|Sengoku]], in the middle of the battle that has only just begun, and shouts that he resigns from the Seven Warlords, right there, in front of everyone.',
        },
      },
    },
    {
      episode: 505,
      value: {
        title: { it: 'Restare accanto a Rufy', en: 'Staying beside Luffy' },
        body: {
          it: 'A Impel Down Jinbe ha seguito [[monkey-d-luffy|Rufy]] fuori dalla cella per fermare la guerra; a Marineford ha combattuto per aprire una via di fuga, ma il fratello che Rufy voleva salvare muore comunque. Jinbe carica il ragazzo svenuto sulle spalle, si prende il pugno di magma destinato a lui e resta in piedi davanti all’ammiraglio finché i compagni non li portano via. Ad Amazon Lily, quando Rufy si sveglia e devasta la foresta per il dolore, è Jinbe a costringerlo a contare ciò che non ha perso: la sua ciurma.',
          en: 'At Impel Down Jinbe followed [[monkey-d-luffy|Luffy]] out of the cell to stop the war; at Marineford he fought to open an escape route, but the brother Luffy wanted to save dies anyway. Jinbe lifts the unconscious boy onto his shoulders, takes the magma fist meant for him and stays on his feet before the admiral until their companions carry them away. On Amazon Lily, when Luffy wakes and tears the forest apart in grief, it is Jinbe who makes him count what he has not lost: his crew.',
        },
      },
    },
    {
      episode: 516,
      value: {
        title: {
          it: 'L’appuntamento all’isola',
          en: 'An appointment at the island',
        },
        body: {
          it: 'Dopo la guerra Jinbe lascia [[monkey-d-luffy|Rufy]] alle cure di Rayleigh e gli promette che lo rivedrà all’Isola degli Uomini-Pesce. Per la prima volta parla senza il peso della Marina o di una cella: il suo vecchio titolo di membro della Flotta dei Sette non è più una protezione. Rufy deve allenarsi per due anni; Jinbe ha una comunità da difendere e una promessa da mantenere. Si separano come amici che sanno esattamente dove ritrovarsi.',
          en: 'After the war Jinbe leaves [[monkey-d-luffy|Luffy]] in Rayleigh’s care and promises to see him again at Fish-Man Island. For the first time he speaks without the weight of the Marines or a cell: his old Warlord title is no longer protection. Luffy must train for two years; Jinbe has a community to defend and a promise to keep. They part as friends who know exactly where to find each other again.',
        },
      },
    },
    {
      episode: 547,
      value: {
        title: {
          it: 'Fisher Tiger, Otohime, i Pirati del Sole',
          en: 'Fisher Tiger, Otohime, the Sun Pirates',
        },
        body: {
          it: 'Seduto accanto a [[nami|Nami]], Jinbe racconta la storia che porta ancora sulla pelle. Da giovane lascia l’esercito per seguire [[fisher-tiger|Fisher Tiger]], l’uomo-pesce che risale la Red Line e torna da Mary Geoise con una nave di schiavi liberati: nasce così la ciurma dei Pirati del Sole. Mentre Fisher Tiger porta ancora l’odio per chi l’ha incatenato, la regina [[otohime|Otohime]] gira l’isola con un foglio di firme, chiedendo che uomini e uomini-pesce vivano insieme. Fisher Tiger muore rifiutando sangue umano; anni dopo Otohime muore per lo stesso sogno, colpita da un proiettile. Jinbe li ha visti cadere entrambi, e ha scelto comunque da che parte restare.',
          en: 'Sitting beside [[nami|Nami]], Jinbe tells the story he still carries on his skin. As a young man he leaves the army to follow [[fisher-tiger|Fisher Tiger]], the fish-man who climbs the Red Line and returns from Mary Geoise with a ship of freed slaves: that is how the Sun Pirates are born. While Fisher Tiger still carries hatred for the men who chained him, [[otohime|Otohime]], the island’s ruler, walks it with a petition sheet, asking that humans and fish-men live together. Fisher Tiger dies refusing human blood; years later Otohime dies for the same dream, shot by a bullet. Jinbe watched them both fall, and chose which side to stand on anyway.',
        },
      },
    },
    {
      episode: 569,
      value: {
        title: {
          it: 'Rifiuta l’invito di Rufy: “Ho faccende in sospeso”',
          en: 'Declines Luffy’s invitation: “I have unfinished business”',
        },
        body: {
          it: 'L’isola festeggia la sconfitta di [[hody-jones|Hody]] quando [[monkey-d-luffy|Rufy]] gli chiede di entrare nella ciurma. La sera prima Jinbe ha dato il proprio sangue per tenerlo in vita; ora, davanti alla richiesta, esita. Ha una comunità appena uscita da una guerra civile, un debito con [[neptune|Nettuno]] e con la memoria di [[otohime|Otohime]], compiti che non può lasciare a metà. Dice a Rufy che non può salire a bordo, non ancora: ha faccende in sospeso. Non è un rifiuto, è un rinvio, e lo dice guardandolo negli occhi, certo che si ritroveranno.',
          en: 'The island celebrates [[hody-jones|Hody]]’s defeat when [[monkey-d-luffy|Luffy]] asks him to join the crew. The night before, Jinbe gave his own blood to keep him alive; now, faced with the offer, he hesitates. He has a community just out of a civil war, a debt to [[neptune|Neptune]] and to the memory of [[otohime|Otohime]], duties he cannot leave half done. He tells Luffy he cannot come aboard, not yet: he has unfinished business. It is not a refusal, it is a postponement, and he says it looking him in the eye, certain they will meet again.',
        },
      },
    },
    PRISONER_LIBRARY,
    {
      episode: 876,
      value: {
        title: {
          it: 'Le retrovie al largo di Cacao Island',
          en: 'The rear guard off Cacao Island',
        },
        body: {
          it: 'Al largo di Cacao Island, la vecchia ciurma di Jinbe, i Pirati del Sole, si getta contro la flotta dei Pirati di Big Mom per aprire una via di fuga alla Thousand Sunny, nascondendola nella bocca di un compagno gigante per farla scivolare sott’acqua oltre il blocco navale. Quando il trucco viene scoperto e l’inseguimento riprende, Jinbe ordina alla ciurma di svuotare la nave dall’acqua e riparare le vele, mentre lui resta indietro. Non può abbandonare i suoi vecchi compagni, dice, e anche se [[monkey-d-luffy|Rufy]] si offre di restare con lui, Jinbe insiste: l’unico modo perché tutti sopravvivano è che lui tenga a bada la flotta dalle retrovie. Rufy accetta, gli ricorda che è ancora il suo capitano, e gli dice di raggiungerli.',
          en: 'Off Cacao Island, Jinbe’s old crew, the Sun Pirates, throw themselves at the Big Mom Pirates’ fleet to clear a path for the Thousand Sunny, smuggling it to safety inside a giant crewmate’s mouth to slip past the blockade underwater. When the trick is spotted and the chase resumes, Jinbe tells the crew to bail water and mend the sails while he stays behind. He cannot abandon his old crewmates, he says, and though [[monkey-d-luffy|Luffy]] offers to stay too, Jinbe insists the only way anyone survives is if he holds the fleet off from the rear. Luffy accepts, reminding him he is still their captain, and tells him to catch up.',
        },
      },
    },
    {
      episode: 981,
      value: {
        title: {
          it: 'Il timoniere arriva a Wano',
          en: 'The helmsman reaches Wano',
        },
        body: {
          it: 'La battaglia per Wano è appena cominciata quando un uomo-pesce emerge dall’acqua e fa a pezzi l’ultima nave nemica con il karate degli uomini-pesce. È Jinbe, vivo, di ritorno da Whole Cake Island e pronto a mantenere la promessa. [[monkey-d-luffy|Rufy]] lo presenta all’alleanza come il timoniere dei Pirati di Cappello di Paglia. Jinbe non chiede permesso né cerimonie: prende il timone della Sunny, chiama il capitano e si mette al suo posto sulla nave.',
          en: 'The battle for Wano has just begun when a fish-man surfaces and smashes the last enemy ship to pieces with Fish-Man Karate. It is Jinbe, alive, back from Whole Cake Island and ready to keep his promise. [[monkey-d-luffy|Luffy]] introduces him to the alliance as helmsman of the Straw Hat Pirates. Jinbe asks for no permission and no ceremony: he takes the Sunny’s wheel, calls for his captain and takes his place aboard.',
        },
      },
    },
    {
      episode: 1040,
      value: {
        title: {
          it: 'Una storia sul Dio del Sole',
          en: 'A story about the Sun God',
        },
        body: {
          it: 'A Onigashima Jinbe affronta [[whos-who|Who’s Who]], che combatte con le tecniche del Governo Mondiale: è l’agente del CP9 evaso di prigione di cui Jinbe aveva sentito parlare. Tredici anni fa, racconta, custodiva un frutto del diavolo che fu rubato e mangiato da [[monkey-d-luffy|Rufy]]. In cella una guardia lo invitava per scherno a pregare Nika, il Dio del Sole, leggendario liberatore di schiavi, poi giustiziata; ora chiede all’uomo-pesce, il cui popolo ha conosciuto le catene, che cosa ne sa. Jinbe risponde che non ha niente da dirgli, gli spezza le dita e lo scaglia nel muro con un solo pugno: chi indaga sulla storia sia pronto a ciò che troverà.',
          en: 'On Onigashima Jinbe faces [[whos-who|Who’s-Who]], who fights with Government techniques: he is the escaped CP9 agent Jinbe once heard of. Thirteen years ago, he explains, he guarded a devil fruit that was stolen and eaten by [[monkey-d-luffy|Luffy]]. In his cell a guard mockingly told him to pray to Nika, the Sun God, a legendary freer of slaves, and that guard was executed; now he asks the fish-man, whose people knew chains, what he knows. Jinbe answers that he has nothing to tell him, breaks his fingers and drives him into the wall with a single punch: whoever digs into history had better be ready for what he finds.',
        },
      },
    },
    {
      episode: 1094,
      value: {
        title: { it: 'Ciò che si dice di Kuma', en: 'What is said of Kuma' },
        body: {
          it: 'Su Egghead un Pacifista insegue il gruppo di [[monkey-d-luffy|Rufy]], e [[jewelry-bonney|Bonney]] lo inganna col suo potere: trasforma sé stessa e Jinbe in bambini, Rufy e [[tony-tony-chopper|Chopper]] in vecchi, e il Pacifista non li riconosce più. Al riparo, Jinbe racconta ciò che ha sentito di [[bartholomew-kuma|Kuma]]: re tiranno del Regno di Sorbet, deposto dal suo stesso popolo, poi pirata e ufficiale dell’Armata Rivoluzionaria; arrestato e condannato a vita, gli fu offerta la libertà come membro della Flotta dei Sette, e in cambio Vegapunk ne fece un cyborg. Bonney si infuria: suo padre non si sarebbe mai piegato al Governo di sua volontà.',
          en: 'On Egghead a Pacifista chases [[monkey-d-luffy|Luffy]]’s group, and [[jewelry-bonney|Bonney]] fools it with her power: she turns herself and Jinbe into children, Luffy and [[tony-tony-chopper|Chopper]] into old men, and the Pacifista no longer recognises them. Safe for now, Jinbe tells what he has heard about [[bartholomew-kuma|Kuma]]: a tyrant king of the Sorbet Kingdom, deposed by his own people, then a pirate and an officer of the Revolutionary Army; arrested and sentenced to life, he was offered his freedom as a Warlord, and in exchange Vegapunk turned him into a cyborg. Bonney is furious: her father would never have bowed to the Government willingly.',
        },
      },
    },
    {
      episode: 1175,
      chapter: 1145,
      value: {
        title: {
          it: 'La proiezione sulle fiamme',
          en: 'A throw at the flames',
        },
        body: {
          it: 'La squadra antincendio dei giganti non riesce a spegnere l’incendio appiccato da [[loki|Loki]], e i bambini sonnambuli continuano a camminare verso le fiamme, con [[jaguar-d-saul|Sauro]] che gli corre dietro. Allora Jinbe lancia una massa enorme di nuvole marine sul fuoco con una proiezione sulla spalla e lo spegne. I bambini sono salvi per ora, anche se seguono ancora la freccia di [[manmayer-gunko|Gunko]]. I giganti si complimentano con i loro pompieri, che sanno bene di non essere stati loro, e Jinbe risale sulla nave di [[colon|Collon]] senza farsi vedere. Subito dopo Gunko compare a prua.',
          en: 'The giants’ firefighting team cannot put out the fire [[loki|Loki]] started, and the sleepwalking children keep walking toward it, with [[jaguar-d-saul|Saul]] running after them. Then Jinbe hurls a huge mass of sea clouds at the flames with a shoulder throw and puts the fire out. The children are safe for now, though they still follow [[manmayer-gunko|Gunko]]’s arrow. The giants praise their firefighters, who know it was not them, and Jinbe slips back aboard [[colon|Colon]]’s ship unseen. Then Gunko appears on its bow.',
        },
      },
    },
  ],

  'trafalgar-law': [
    {
      episode: 392,
      value: {
        title: {
          it: 'Il capitano del cappello a macchie',
          en: 'The captain in the spotted hat',
        },
        body: {
          it: 'Sull’arcipelago di Sabaody, fra le mangrovie e le bolle di sapone, un capitano con un cappello a macchie bianche siede su una panchina come se il resto del mondo potesse aspettare. Alle sue spalle sta in piedi un orso polare in tuta arancione, [[bepo|Bepo]]. Il capitano è uno degli undici pirati con una taglia sopra i cento milioni arrivati sull’arcipelago nello stesso mese, e il primo a non sembrare in cerca di una rissa. Lo chiamano il Chirurgo della Morte, e non alza mai la voce.',
          en: 'On the Sabaody Archipelago, among the mangroves and the rising soap bubbles, a captain in a white-spotted hat sits on a bench as though the rest of the world can wait. Behind him stands a polar bear in an orange boiler suit, [[bepo|Bepo]]. The captain is one of eleven pirates with a bounty above a hundred million to reach the archipelago in the same month, and the first who does not seem to be looking for a fight. They call him the Surgeon of Death, and he never raises his voice.',
        },
      },
    },
    {
      episode: 399,
      value: {
        title: {
          it: 'La promessa nel Nuovo Mondo',
          en: 'The promise in the New World',
        },
        body: {
          it: 'Fuori dalla Casa d’Aste, le ciurme di [[monkey-d-luffy|Rufy]], di [[eustass-kid|Kidd]] e quella del capitano dal cappello a macchie finiscono di ripulire la strada dai marine. I tre capitani si fissano un istante e si promettono di ritrovarsi nel Nuovo Mondo, da nemici o da rivali, non importa quale delle due. La promessa dura poco: una figura identica a [[bartholomew-kuma|Kuma]] li intercetta e apre il fuoco con raggi di luce, e il capitano scompare nel fumo insieme al suo secondo prima che qualcuno capisca cosa sia successo davvero.',
          en: 'Outside the Auction House, [[monkey-d-luffy|Luffy]]’s crew, [[eustass-kid|Kid]]’s crew and the crew of the captain in the spotted hat finish clearing the street of Marines. The three captains lock eyes for a moment and swear to meet again in the New World, as enemies or as rivals, it hardly matters which. The promise does not last: a figure identical to [[bartholomew-kuma|Kuma]] intercepts them and opens fire with beams of light, and the captain vanishes into the smoke with his first mate before anyone understands what has really happened.',
        },
      },
    },
    {
      episode: 489,
      value: {
        title: {
          it: 'Un chirurgo per un nemico morente',
          en: 'A surgeon for a dying enemy',
        },
        body: {
          it: 'La guerra di Marineford è finita mentre un sommergibile giallo si inabissa nella baia. Il capitano dal cappello a macchie non deve niente a [[monkey-d-luffy|Rufy]]: lo conosce appena, un altro nome fra gli undici di Sabaody. Eppure lo opera comunque, insieme a [[jinbe|Jinbe]], sul proprio tavolo operatorio, mentre fuori [[borsalino|Kizaru]] spara ancora contro lo scafo che si immerge. Non spiega perché lo stia salvando. Si limita a incidere, a ricucire, e a lasciare che il ragazzo viva un altro giorno.',
          en: 'The war of Marineford is over as a yellow submarine dives beneath the bay. The captain in the spotted hat owes [[monkey-d-luffy|Luffy]] nothing: he barely knows him, one more name among the eleven of Sabaody. Yet he operates on him anyway, together with [[jinbe|Jinbe]], on his own table, while outside [[borsalino|Kizaru]] keeps firing at the hull as it dives. He does not explain why he is saving him. He simply cuts, stitches, and lets the boy live another day.',
        },
      },
    },
    {
      episode: 594,
      value: {
        title: {
          it: 'L’alleanza di Punk Hazard',
          en: 'The Punk Hazard alliance',
        },
        body: {
          it: 'Sull’isola tossica di Punk Hazard il capitano dal cappello a macchie tende la mano a [[monkey-d-luffy|Rufy]]: un’alleanza fra due ciurme, contro un nemico comune. Gli altri Cappello di Paglia storcono il naso, ma lui avverte subito le regole: una volta iniziato, non si torna indietro, e il primo bersaglio è [[caesar-clown|Caesar Clown]], da rapire.',
          en: 'On the toxic island of Punk Hazard the captain in the spotted hat offers his hand to [[monkey-d-luffy|Luffy]]: an alliance between two crews, against a common enemy. The rest of the Straw Hats are unconvinced, but he lays out the rule at once: once it starts, there is no turning back, and the first target is [[caesar-clown|Caesar Clown]], whom they are to kidnap.',
        },
      },
    },
    PH_CAGE,
    OUT_OF_THE_CAGE,
    {
      episode: 662,
      chapter: 730,
      value: {
        title: { it: 'Portato a palazzo', en: 'Carried to the palace' },
        body: {
          it: 'Fuori dal Colosseo di Dressrosa Law è a terra, privo di sensi: [[donquixote-doflamingo|Do Flamingo]] gli ha sparato davanti a tutti. Alla folla dice che la falsa notizia della sua rinuncia al trono era opera di Law. A [[monkey-d-luffy|Rufy]], bloccato dietro le sbarre del Colosseo, dice che Law era un suo sottoposto e che punirlo spetta a lui. [[roronoa-zoro|Zoro]] e [[kinemon|Kin’emon]] provano a riprenderselo, ma [[issho|Fujitora]] ferma Zoro. Poi Do Flamingo e l’ammiraglio partono per il palazzo e si portano via Law.',
          en: 'Outside the Colosseum in Dressrosa Law is on the ground, unconscious: [[donquixote-doflamingo|Doflamingo]] has shot him in front of everyone. He tells the crowd that the false news of his giving up the throne was Law’s doing. He tells [[monkey-d-luffy|Luffy]], stuck behind the bars of the Colosseum, that Law used to be his subordinate and that punishing him is his business. [[roronoa-zoro|Zoro]] and [[kinemon|Kin’emon]] try to get him back, but [[issho|Fujitora]] stops Zoro. Then Doflamingo and the admiral leave for the palace and take Law with them.',
        },
      },
    },
    {
      episode: 680,
      chapter: 745,
      value: {
        title: {
          it: 'Buttato fuori con gli altri',
          en: 'Thrown out with the rest',
        },
        body: {
          it: '[[monkey-d-luffy|Rufy]] ha raggiunto Law nel palazzo reale, ma non è riuscito ad aprirgli le manette. [[donquixote-doflamingo|Do Flamingo]] ordina a [[pica|Pica]] di sgombrare la sala, e una mano di pietra butta fuori tutti. Rufy si gonfia come un pallone e attutisce la caduta. Law è ancora ammanettato, ma non è più nelle mani di Do Flamingo. Dal cielo scendono fili che chiudono l’isola come una gabbia, e Law spiega a che cosa servono: Do Flamingo vuole uccidere tutti prima che la verità esca da Dressrosa.',
          en: '[[monkey-d-luffy|Luffy]] has reached Law in the royal palace, but has not managed to open his handcuffs. [[donquixote-doflamingo|Doflamingo]] orders [[pica|Pica]] to clear the room, and a hand of stone throws everyone out. Luffy blows himself up like a balloon and breaks their fall. Law is still in handcuffs, but no longer in Doflamingo’s hands. Strings come down from the sky and close the island in like a cage, and Law explains what they are for: Doflamingo means to kill everyone before the truth gets out of Dressrosa.',
        },
      },
    },
    CHEST_SMILE,
    {
      episode: 708,
      chapter: 769,
      value: {
        title: { it: 'Il braccio di Law', en: 'Doflamingo takes Law’s arm' },
        body: {
          it: 'Law scaglia un pezzo del palazzo contro [[donquixote-doflamingo|Do Flamingo]], che lo para e gli afferra la mano destra quando tenta un altro attacco. Law dice di aver fatto tutto questo per vendicare [[donquixote-rosinante|Corazon]]. Do Flamingo gli taglia il braccio destro ed estrae la pistola. Prima che possa sparare, [[monkey-d-luffy|Rufy]] fa a pezzi il suo doppio di fili.',
          en: 'Law throws a piece of the palace at [[donquixote-doflamingo|Doflamingo]], who blocks it and catches his right hand as he tries another attack. Law says he has done all this to avenge [[donquixote-rosinante|Corazon]]. Doflamingo cuts off Law’s right arm and draws his pistol. Before he can shoot, [[monkey-d-luffy|Luffy]] breaks through his string double.',
        },
      },
    },
    {
      episode: 722,
      chapter: 781,
      value: {
        title: { it: 'Lo scambio sul tetto', en: 'Law’s switch on the roof' },
        body: {
          it: 'Sul tetto del palazzo, Law scambia il proprio posto con quello di [[monkey-d-luffy|Rufy]] e colpisce [[donquixote-doflamingo|Do Flamingo]] con il Gamma Knife. Do Flamingo credeva di averlo ucciso. Law spiega che dopo il primo sparo ha preso il posto di un membro della ciurma di Do Flamingo a terra, lasciando che gli altri colpi raggiungessero quel corpo al posto suo.',
          en: 'On the palace roof, Law switches places with [[monkey-d-luffy|Luffy]] and strikes [[donquixote-doflamingo|Doflamingo]] with Gamma Knife. Doflamingo thought he had shot Law dead. Law explains that after the first shot he traded places with a fallen member of Doflamingo’s crew, letting the other shots hit the body in his place.',
        },
      },
    },
    {
      episode: 1066,
      chapter: 1039,
      value: {
        title: {
          it: 'Puncture Wille contro Big Mom',
          en: 'Puncture Wille against Big Mom',
        },
        body: {
          it: 'Ridotto quasi allo stremo, il capitano dal cappello a macchie pianta la propria lama nel corpo di [[charlotte-linlin|Big Mom]] e la lascia scendere in profondità, prima di liberare un’onda d’urto che apre un cratere nel terreno. È Puncture Wille, una delle tecniche più devastanti che conosca, e insieme al magnetismo di [[eustass-kid|Kidd]] colpisce in pieno l’imperatrice più temuta del Nuovo Mondo. I due rivali di sempre, per una volta, combattono fianco a fianco.',
          en: 'Pushed almost to his limit, the captain in the spotted hat drives his blade into [[charlotte-linlin|Big Mom]]’s body and lets it sink deep, before releasing a shockwave that tears a crater into the ground. It is Puncture Wille, one of the most destructive techniques he knows, and together with [[eustass-kid|Kid]]’s magnetism it hits the most feared empress of the New World head-on. The two lifelong rivals, for once, fight side by side.',
        },
      },
    },
  ],

  'silvers-rayleigh': [
    {
      episode: 398,
      value: {
        title: { it: 'Il nome dietro l’Haki', en: 'The name behind the Haki' },
        body: {
          it: 'Dietro le quinte della Casa d’Aste di Sabaody, con i marine ormai in marcia verso l’edificio, il vecchio del rivestimento strappa via il collare esplosivo di [[camie|Kayme]] un attimo prima che possa scoppiare, senza il minimo segno di fretta. Nella sala restano in piedi solo i pirati appena arrivati, nessuno degli altri ha retto alla sua Haki. È [[eustass-kid|Kidd]] a smascherarlo per primo davanti a tutti: quel vecchio è il Re Nero, Silvers Rayleigh, un tempo pirata lui stesso, oggi solo un artigiano del rivestimento.',
          en: 'Backstage at the Sabaody Auction House, with the Marines already marching on the building, the old coating craftsman rips off [[camie|Camie]]’s exploding collar an instant before it can go off, without the smallest sign of hurry. Only the newly arrived pirates are still standing in the hall; nobody else held up against his Haki. It is [[eustass-kid|Kid]] who unmasks him first, in front of everyone: that old man is the Dark King, Silvers Rayleigh, once a pirate himself, now just a coating craftsman.',
        },
      },
    },
    {
      episode: 400,
      value: {
        title: { it: 'Il secondo di Roger', en: 'Roger’s first mate' },
        body: {
          it: 'Al bar di [[shakky|Shakky]], il vecchio del rivestimento racconta finalmente chi è stato: secondo di Gol D. Roger, il Re dei Pirati, morto per una malattia che nessuno ha mai reso pubblica. Quando [[nico-robin|Robin]] gli chiede del Secolo Vuoto e delle rune trovate a Skypiea, lui ammette che la sua ciurma conosceva la verità intera, ma le consiglia di scoprirla da sola: potrebbe arrivare a conclusioni diverse dalle loro. Non fa in tempo a finire che un boato scuote il porto: un ammiraglio è appena atterrato in piedi su una palla di cannone.',
          en: 'At [[shakky|Shakky]]’s bar, the old coating craftsman finally tells them who he was: Gol D. Roger’s first mate, the Pirate King, who died of an illness the world was never told about. When [[nico-robin|Robin]] asks him about the Void Century and the runes found on Skypiea, he admits his crew knew the whole truth, but tells her to find it herself: she might reach different conclusions than they did. He barely finishes before a boom shakes the harbour: an admiral has just landed standing on top of a cannonball.',
        },
      },
    },
    {
      episode: 404,
      value: {
        title: {
          it: 'Blocca la gamba dell’ammiraglio',
          en: 'He blocks the admiral’s leg',
        },
        body: {
          it: 'Il colpo di [[borsalino|Kizaru]] è diretto alla testa di [[roronoa-zoro|Zoro]], già a terra e senza più forze per schivare. All’ultimo istante il vecchio del rivestimento compare dal nulla e ferma la gamba dell’ammiraglio a mani nude, senza che il colpo lo scalfisca. Kizaru lo riconosce a fatica, sorpreso di trovarselo davanti; il vecchio non risponde, si limita a tenerlo occupato quel tanto che basta perché i Cappello di Paglia riescano a ritirarsi da una battaglia che stanno ormai perdendo.',
          en: '[[borsalino|Kizaru]]’s blow is aimed at [[roronoa-zoro|Zoro]]’s head, already down and with no strength left to dodge. At the last instant the old coating craftsman appears out of nowhere and stops the admiral’s leg bare-handed, without the blow so much as grazing him. Kizaru barely recognises him, surprised to find him standing there; the old man says nothing, and simply keeps him busy long enough for the Straw Hats to pull back from a fight they are already losing.',
        },
      },
    },
    {
      episode: 507,
      value: {
        title: { it: 'Il cappello ritrovato', en: 'The hat found again' },
        body: {
          it: 'Su un’isola sperduta del Nuovo Mondo, il vecchio del rivestimento uccide un Re del Mare con un solo colpo e appare davanti a [[jinbe|Jinbe]] e a un [[monkey-d-luffy|Rufy]] distrutto dal dolore. Gli restituisce il cappello di paglia perso a Sabaody e gli racconta cosa gli ha confidato [[bartholomew-kuma|Kuma]] prima di scagliarlo lì: non può riportarlo sull’arcipelago, farebbe la sua stessa fine. Gli offre invece due anni di addestramento, in un luogo che conosce bene, mentre [[boa-hancock|Hancock]] osserva in silenzio, decisa a proteggerli entrambi.',
          en: 'On a remote island of the New World, the old coating craftsman kills a Sea King with a single blow and appears before [[jinbe|Jinbe]] and a [[monkey-d-luffy|Luffy]] broken by grief. He hands back the straw hat lost at Sabaody and tells him what [[bartholomew-kuma|Kuma]] confided before hurling him there: he cannot take him back to the archipelago, or he would share Kuma’s own fate. Instead he offers two years of training, on ground he knows well, while [[boa-hancock|Hancock]] watches in silence, determined to protect them both.',
        },
      },
    },
    {
      episode: 516,
      value: {
        title: {
          it: 'Il cappello lasciato al sicuro',
          en: 'The hat left somewhere safe',
        },
        body: {
          it: 'Prima di cominciare l’addestramento, il vecchio del rivestimento porta [[monkey-d-luffy|Rufy]] su un’isola disabitata e gli mostra l’unico angolo sicuro della giungla, fra elefanti e belve che nessun altro allievo ha mai dovuto affrontare. Rufy vi posa sopra il proprio cappello di paglia, come se lasciarlo lì bastasse a proteggerlo per due anni, e comincia a imparare cos’è l’Haki nelle sue tre forme. Il vecchio lo osserva senza fretta: ha già visto un altro ragazzo con la stessa fame, tanti anni prima.',
          en: 'Before the training begins, the old coating craftsman takes [[monkey-d-luffy|Luffy]] to an uninhabited island and shows him the jungle’s only safe corner, among elephants and beasts no other student has ever had to face. Luffy sets his straw hat down there, as though leaving it were enough to keep it safe for two years, and starts learning what Haki is, in its three forms. The old man watches him without hurry: he has seen another boy with the same hunger before, many years ago.',
        },
      },
    },
    {
      episode: 1130,
      value: {
        title: {
          it: 'God Valley, prima di Sabaody',
          en: 'God Valley, before Sabaody',
        },
        body: {
          it: 'Decenni prima di Sabaody, un Rayleigh molto più giovane sfonda il blocco navale della Marina al fianco di Gol D. Roger, mentre i Pirati di Rocks fanno lo stesso dall’altra parte dell’isola. Nessuno dei due equipaggi è lì per caso: i Nobili Mondiali hanno messo in palio due frutti del diavolo per una battuta di caccia agli schiavi, e mezzo mondo pirata converge su God Valley per strapparglieli di mano. Quando la battaglia finisce, il Governo Mondiale farà sparire l’intero episodio dalla storia ufficiale, come se non fosse mai accaduto.',
          en: 'Decades before Sabaody, a much younger Rayleigh smashes through the Marine blockade at Roger’s side, while the Rocks Pirates do the same on the other side of the island. Neither crew is there by chance: the World Nobles have put up two Devil Fruits as the prize for a slave-hunting game, and half the pirate world converges on God Valley to snatch them away. When the battle ends, the World Government will erase the entire incident from official history, as though it had never happened.',
        },
      },
    },
  ],

  'borsalino': [
    {
      episode: 401,
      value: {
        title: {
          it: 'Un ammiraglio scende dal cielo',
          en: 'An admiral drops from the sky',
        },
        body: {
          it: 'Un boato squarcia il porto dell’arcipelago e un uomo atterra in piedi su quella che sembra una palla di cannone, gli occhiali storti e il passo lento come se non fosse appena sceso dal cielo. È un ammiraglio della Marina, e in un istante dimostra di cosa sia fatto il suo potere di luce, affrontando [[basil-hawkins|Hawkins]] mentre altrove le sue armi meccaniche, i Pacifista, tengono testa a [[urouge|Urouge]] e a [[x-drake|Drake]]. Non alza mai la voce. Non ne ha bisogno.',
          en: 'A boom tears through the archipelago’s harbour and a man lands standing on what looks like a cannonball, spectacles askew, walking as slowly as if he had not just dropped out of the sky. He is a Marine admiral, and within a moment he shows what his light ability is made of, taking on [[basil-hawkins|Hawkins]] while elsewhere his mechanical weapons, the Pacifista, hold off [[urouge|Urouge]] and [[x-drake|Drake]]. He never raises his voice. He does not need to.',
        },
      },
    },
    {
      episode: 404,
      value: {
        title: {
          it: 'Una gamba fermata a mani nude',
          en: 'A leg stopped bare-handed',
        },
        body: {
          it: 'L’ammiraglio scaglia un calcio di luce dritto verso [[roronoa-zoro|Zoro]], già a terra e incapace di difendersi, senza il minimo dubbio che il colpo lo finirà. Invece qualcuno gli ferma la gamba a mani nude, comparso dal nulla proprio mentre il piede lo sfiora: il vecchio artigiano del rivestimento che l’ammiraglio non si aspettava di rivedere. Per un attimo, mentre lo trattiene, la sua espressione annoiata scompare del tutto.',
          en: 'The admiral fires a light-kick straight at [[roronoa-zoro|Zoro]], already down and unable to defend himself, with no doubt at all that the blow will finish him. Instead, someone stops his leg bare-handed, appearing from nowhere just as the foot grazes it: the old coating craftsman the admiral did not expect to see again. For a moment, as the man holds him back, his bored expression disappears entirely.',
        },
      },
    },
    {
      episode: 476,
      chapter: 567,
      value: {
        title: {
          it: 'Serve più della volontà',
          en: 'It takes more than willpower',
        },
        body: {
          it: '[[monkey-d-luffy|Rufy]] carica di nuovo verso il patibolo, esausto, e l’ammiraglio lo colpisce con un fascio di luce prima ancora che possa avvicinarsi. Gli dice, con lo stesso tono annoiato di sempre, che gli servirà ben più della volontà per salvare suo fratello, poi lo scaraventa con un calcio verso [[edward-newgate|Barbabianca]], come si getta via un ostacolo di poco conto. Rufy perde i sensi per un istante, e la battaglia intorno a lui non si ferma nemmeno per un secondo.',
          en: '[[monkey-d-luffy|Luffy]] charges toward the scaffold again, exhausted, and the admiral hits him with a beam of light before he can even get close. He tells him, in the same bored tone as always, that it will take far more than willpower to save his brother, then kicks him toward [[edward-newgate|Whitebeard]] like an obstacle not worth the trouble. Luffy loses consciousness for a moment, and the battle around him does not stop for even a second.',
        },
      },
    },
    {
      episode: 544,
      value: {
        title: { it: 'L’arresto di Arlong', en: 'Arlong’s arrest' },
        body: {
          it: 'Anni prima di diventare ammiraglio, quando è ancora un viceammiraglio della Marina, l’uomo dai capelli chiari cattura [[arlong|Arlong]] dopo che questi ha tentato di vendicare la morte di [[fisher-tiger|Fisher Tiger]] su un intero villaggio. Lo riduce all’obbedienza senza fatica e lo porta via per l’interrogatorio, mentre Arlong racconta ai marine una bugia sulla morte di Tiger pur di salvargli l’onore. Il giorno dopo, leggendo il giornale, [[jinbe|Jinbe]] nota i dettagli che mancano e capisce, per la prima volta, quanto in fretta la Marina possa piegare chi credeva invincibile.',
          en: 'Years before he becomes an admiral, while he is still a Marine vice admiral, the fair-haired man captures [[arlong|Arlong]] after he tries to avenge [[fisher-tiger|Fisher Tiger]]’s death on an entire village. He puts him down without effort and takes him away for questioning, while Arlong tells the Marines a lie about Tiger’s death just to spare his honour. The next day, reading the newspaper, [[jinbe|Jinbe]] spots the missing details and understands, for the first time, how quickly the Marines can bring down a man he thought unbeatable.',
        },
      },
    },
    {
      episode: 1127,
      value: {
        title: {
          it: 'Scagliato lontano dal Labophase',
          en: 'Thrown far from the Labophase',
        },
        body: {
          it: 'Dentro il Labophase di Egghead, l’ammiraglio insiste che [[vegapunk|Vegapunk]] deve morire, anche se dice di eseguire soltanto degli ordini. [[monkey-d-luffy|Rufy]] non glielo permette: lo afferra e lo scaglia lontanissimo, ben oltre il campo di battaglia, come se fosse un peso qualunque da togliere di mezzo. L’ammiraglio si ferma prima di cadere in mare, si divide in raggi di luce e torna sull’isola a colpire di nuovo.',
          en: 'Inside Egghead’s Labophase, the admiral insists that [[vegapunk|Vegapunk]] must die, even though he says he is only following orders. [[monkey-d-luffy|Luffy]] will not allow it: he grabs him and throws him far away, well past the battlefield, as though he were just a weight to clear out of the way. The admiral stops himself before he falls into the sea, splits into beams of light and comes back to the island to strike again.',
        },
      },
    },
    {
      episode: 1141,
      chapter: 1107,
      value: {
        title: {
          it: 'Il raggio spezzato da un calcio',
          en: 'The beam kicked apart',
        },
        body: {
          it: 'Con [[vegapunk|Vegapunk]] ormai troppo ferito per muoversi, l’ammiraglio spara il proprio raggio di luce. Invece un cuoco manda in pezzi il raggio con un solo calcio. È [[sanji|Sanji]], e l’ammiraglio resta visibilmente sbalordito: Sanji dice che l’amore è più forte della luce, e l’ammiraglio si chiede se le leggi della fisica valgano ancora. L’unico modo per salvare la faccia, dice, è almeno prendersi le loro teste.',
          en: 'With [[vegapunk|Vegapunk]] now too injured to move, the admiral fires his beam of light. Instead a cook kicks the beam apart. It is [[sanji|Sanji]], and the admiral is visibly stunned: Sanji says love is stronger than light, and the admiral wonders whether the laws of physics still hold. The only way left to save face, he says, is at least to take their heads.',
        },
      },
    },
  ],

  'sakazuki': [
    {
      episode: 463,
      value: {
        title: { it: 'Il potere del magma', en: 'The power of magma' },
        body: {
          it: 'Fra i comandanti di [[edward-newgate|Barbabianca]] che si mostrano prima della battaglia, un ammiraglio della Marina lascia parlare il proprio corpo: ferma un enorme blocco di ghiaccio lanciato da [[jozu|Jozu]] trasformando le mani in magma incandescente, senza il minimo sforzo visibile. Il ghiaccio evapora al contatto in una nuvola di vapore, e per un istante tutti sulla baia capiscono che tipo di guerra li aspetta. Lo chiamano Sakazuki, e non ha bisogno di dire altro.',
          en: 'Among the commanders of [[edward-newgate|Whitebeard]] showing off their strength before the battle, a Marine admiral lets his own body do the talking: he stops a huge block of ice thrown by [[jozu|Jozu]] by turning his hands to glowing magma, with no visible effort at all. The ice evaporates on contact in a cloud of steam, and for a moment everyone in the bay understands what kind of war is coming. They call him Sakazuki, and he needs to say nothing more.',
        },
      },
    },
    {
      episode: 472,
      value: {
        title: {
          it: 'La bugia raccontata a Squardo',
          en: 'The lie told to Squard',
        },
        body: {
          it: 'Quando [[squard|Squardo]] pianta la spada nel petto di [[edward-newgate|Barbabianca]], tutta la baia resta paralizzata dal tradimento. Squardo grida di sapere che il vecchio intendeva sacrificare quarantatré capitani alleati pur di salvare [[portgas-d-ace|Ace]], e che un ammiraglio gliel’ha rivelato in cambio della salvezza dei suoi uomini. È stato Sakazuki a piantare quella bugia, parte di un piano preparato da [[sengoku|Sengoku]]: dividere i pirati dall’interno, senza sprecare un solo colpo di cannone.',
          en: 'When [[squard|Squard]] drives his sword into [[edward-newgate|Whitebeard]]’s chest, the whole bay freezes at the betrayal. Squard shouts that he knows the old man planned to sacrifice forty-three allied captains just to save [[portgas-d-ace|Ace]], and that an admiral told him so in exchange for sparing his men. It was Sakazuki who planted that lie, part of a plan drawn up by [[sengoku|Sengoku]]: split the pirates from within, without wasting a single cannon shot.',
        },
      },
    },
    {
      episode: 483,
      value: {
        title: { it: 'Il pugno che uccide Ace', en: 'The fist that kills Ace' },
        body: {
          it: 'Il pugno dell’ammiraglio attraversa la schiena di [[portgas-d-ace|Ace]] come se fosse fatto di lava, e il ragazzo cade fra le braccia di [[monkey-d-luffy|Rufy]] senza più forza per restare in piedi. [[marco|Marco]] e [[vista|Vista]] lo colpiscono con attacchi rivestiti di Haki, ma i loro colpi non lasciano nemmeno un segno. Quando tutti capiscono che gli organi di Ace sono bruciati oltre ogni cura, l’ammiraglio si è già fatto indietro, e si vanta che la Marina ha vinto.',
          en: 'The admiral’s fist punches through [[portgas-d-ace|Ace]]’s back as though made of lava, and the boy falls into [[monkey-d-luffy|Luffy]]’s arms with no strength left to stand. [[marco|Marco]] and [[vista|Vista]] strike him with Haki-coated attacks, but their blows do not leave so much as a mark. When everyone understands that Ace’s organs are burned beyond any cure, the admiral has already stepped back, and gloats that the Marines have won.',
        },
      },
    },
    {
      episode: 489,
      value: {
        title: {
          it: 'Un urlo, e Shanks arriva',
          en: 'A scream, and Shanks arrives',
        },
        body: {
          it: 'Con [[portgas-d-ace|Ace]] morto fra le sue braccia, [[monkey-d-luffy|Rufy]] urla un dolore che zittisce l’intera baia, marine compresi. È in quel silenzio che una nave dai capelli rossi entra nel porto: [[shanks|Shanks]] è arrivato a chiedere la fine della guerra, e nemmeno l’ammiraglio, che fino a un attimo prima voleva finire il lavoro, osa muovere un passo contro di lui. [[sengoku|Sengoku]] annuncia al mondo intero la vittoria della Marina, ma nella baia nessuno sembra avere davvero vinto qualcosa.',
          en: 'With [[portgas-d-ace|Ace]] dead in his arms, [[monkey-d-luffy|Luffy]] screams a grief that silences the whole bay, Marines included. It is into that silence that a red-haired man’s ship sails: [[shanks|Shanks]] has come to demand the war’s end, and not even the admiral, who a moment before wanted to finish the job, dares move a step against him. [[sengoku|Sengoku]] announces the Marines’ victory to the whole world, but in the bay nobody really looks like they have won anything.',
        },
      },
    },
    {
      episode: 582,
      value: {
        title: {
          it: 'Dieci giorni a Punk Hazard',
          en: 'Ten days at Punk Hazard',
        },
        body: {
          it: 'A Punk Hazard, [[smoker|Smoker]] spiega ai Cappello di Paglia perché metà dell’isola sia ghiacciata e l’altra metà bruciata: due anni prima, un altro ammiraglio e Sakazuki si sono scontrati proprio lì per il titolo di Grand’Ammiraglio, un duello durato dieci giorni interi. Ha vinto Sakazuki, e il rivale ha lasciato la Marina piuttosto che servire sotto di lui. Da allora quel titolo, e la giustizia che porta con sé, appartengono a lui solo.',
          en: 'On Punk Hazard, [[smoker|Smoker]] explains to the Straw Hats why half the island is frozen and the other half burned: two years earlier, another admiral and Sakazuki fought each other right there for the title of Fleet Admiral, a duel that lasted ten full days. Sakazuki won, and his rival left the Marines rather than serve under him. Since then that title, and the justice it carries, belong to him alone.',
        },
      },
    },
    {
      episode: 1154,
      value: {
        title: { it: 'Fratello', en: 'Brother' },
        body: {
          it: 'Al telefono, il Grand’Ammiraglio rimprovera [[borsalino|Kizaru]] per come ha condotto l’operazione di Egghead, senza un briciolo di comprensione per quello che è appena successo là fuori. Per una volta l’altro non incassa in silenzio: gli urla contro, distrutto per aver dovuto colpire qualcuno a cui teneva e per aver visto l’isola ridotta in macerie. Sakazuki resta spiazzato, si scusa, e lo chiama fratello: la prima parola gentile che qualcuno ricordi essere uscita dalla sua bocca.',
          en: 'On the call, the Fleet Admiral berates [[borsalino|Kizaru]] for how he handled the Egghead operation, without a shred of understanding for what has just happened out there. For once the other man does not take it quietly: he shouts back, wrecked from having to strike down someone he cared for and from watching the island reduced to rubble. Sakazuki is caught off guard, apologises, and calls him brother — the first kind word anyone can remember out of his mouth.',
        },
      },
    },
  ],

  'sabo': [
    {
      episode: 497,
      value: {
        title: {
          it: 'La base segreta nella Discarica Grigia',
          en: 'The secret base in the Gray Terminal',
        },
        body: {
          it: 'Dopo l’ennesima bastonata di [[monkey-d-garp|Garp]] per non aver rinunciato al sogno di fare il pirata, un bambino in cilindro e occhialoni passa la notte all’addiaccio con [[portgas-d-ace|Ace]] e [[monkey-d-luffy|Rufy]], e la mattina dopo decide che serve un nascondiglio tutto loro. Vanno a recuperare il materiale nella Discarica Grigia, dove nessun adulto li cerca, e costruiscono una base che, una volta finita, sembra proprio una nave pirata. È il primo posto al mondo che i tre chiamano loro.',
          en: 'After yet another beating from [[monkey-d-garp|Garp]] for refusing to give up on becoming a pirate, a boy in a top hat and goggles spends the night out in the cold with [[portgas-d-ace|Ace]] and [[monkey-d-luffy|Luffy]], and decides the next morning that they need a hideout of their own. They gather materials in the Gray Terminal, where no adult comes looking for them, and build a base that, once finished, looks just like a pirate ship. It is the first place in the world the three of them call theirs.',
        },
      },
    },
    {
      episode: 503,
      value: {
        title: {
          it: 'Una lettera e una vela verso il mare',
          en: 'A letter and a sail toward the sea',
        },
        body: {
          it: 'Convinto che a Goa non troverà mai la libertà, il ragazzo scrive una lettera per [[portgas-d-ace|Ace]], chiedendogli di badare a [[monkey-d-luffy|Rufy]], sale su una barca da pesca rubata e salpa senza voltarsi indietro, il giorno in cui un Nobile Mondiale arriva in visita al regno. La sua barca incrocia per sbaglio la rotta della nave del nobile, che si sente offeso e apre il fuoco con un cannone. La barca affonda in una nuvola di fumo, e a Goa arriva solo la notizia che il ragazzo è morto.',
          en: 'Convinced he will never find freedom in Goa, the boy writes a letter for [[portgas-d-ace|Ace]], asking him to look after [[monkey-d-luffy|Luffy]], boards a stolen fishing boat and sets sail without looking back, on the very day a World Noble arrives to visit the kingdom. His boat crosses the noble’s ship by mistake, and the noble, offended, opens fire with a cannon. The boat sinks in a cloud of smoke, and all that reaches Goa is word that the boy is dead.',
        },
      },
    },
    {
      episode: 663,
      value: {
        title: {
          it: 'Vivo, dopo dodici anni',
          en: 'Alive, after twelve years',
        },
        body: {
          it: 'Dodici anni dopo essere stato dato per morto, un uomo con un cilindro simile a quello di un bambino ormai dimenticato si avvicina a [[monkey-d-luffy|Rufy]] nel bel mezzo del Colosseo di Dressrosa. Gli basta una frase per farsi riconoscere: dice di non poter dimenticare la faccia del proprio fratellino. Rufy scoppia in lacrime e grida di sorpresa, aggrappandosi a lui, mentre l’uomo gli chiede il permesso di mangiare il frutto appartenuto ad [[portgas-d-ace|Ace]]. Rufy glielo concede senza esitare.',
          en: 'Twelve years after being given up for dead, a man in a top hat much like a forgotten boy’s approaches [[monkey-d-luffy|Luffy]] in the middle of the Corrida Colosseum at Dressrosa. It takes him one sentence to be recognised: he says he could never forget his little brother’s face. Luffy bursts into tears and screams in surprise, clinging to him, while the man asks his permission to eat the fruit that once belonged to [[portgas-d-ace|Ace]]. Luffy grants it without a moment’s hesitation.',
        },
      },
    },
    {
      episode: 678,
      value: {
        title: {
          it: 'Il fuoco di Ace torna a bruciare',
          en: 'Ace’s fire burns again',
        },
        body: {
          it: 'L’uomo dal cilindro spacca già l’arena con un pugno a mani nude, poi si lancia sul pesce corazzato che porta ancora in bocca il frutto appartenuto ad [[portgas-d-ace|Ace]]. Lo strappa via e ne morde un pezzo con una smorfia di disgusto: è suo, per la prima volta. Afferra al volo [[rebecca|Rebecca]] mentre precipita, poi avvolge finalmente il pugno di fiamme e sfonda quel che resta del Colosseo, aprendo un varco fino al porto sotterraneo sottostante.',
          en: 'The man in the top hat has already cracked the arena open with a bare-handed punch, then leaps onto the armoured fish still carrying the fruit that once belonged to [[portgas-d-ace|Ace]]. He tears it free and bites into it with a grimace of disgust: it is his now. He catches [[rebecca|Rebecca]] out of the air as she falls, then finally wraps his fist in flame and blasts through what is left of the Colosseum, tearing open a path down into the underground port below.',
        },
      },
    },
    {
      episode: 738,
      chapter: 794,
      value: {
        title: { it: 'Una carta per Zoro', en: 'A card for Zoro' },
        body: {
          it: 'Prima di lasciare Dressrosa, l’uomo dal cilindro racconta finalmente a [[roronoa-zoro|Zoro]], [[nico-robin|Robin]] e [[franky|Franky]] cosa gli è successo dopo che tutti lo credevano morto: come [[monkey-d-dragon|Dragon]] lo abbia tirato fuori dal relitto della sua barca e come sia diventato capo di stato maggiore dell’Armata Rivoluzionaria. Poi consegna a Zoro una Vivre Card ritagliata dalla propria, perché [[monkey-d-luffy|Rufy]] possa sempre trovarlo, e se ne va su un volo di uccelli, affidando ancora una volta suo fratello a una ciurma che sa come proteggerlo.',
          en: 'Before leaving Dressrosa, the man in the top hat finally tells [[roronoa-zoro|Zoro]], [[nico-robin|Robin]] and [[franky|Franky]] what happened to him after everyone believed him dead: how [[monkey-d-dragon|Dragon]] pulled him from the wreck of his boat, and how he became chief of staff of the Revolutionary Army. Then he hands Zoro a Vivre Card cut from his own, so that [[monkey-d-luffy|Luffy]] can always find him, and leaves on a flock of birds, entrusting his brother once again to a crew he trusts to protect him.',
        },
      },
    },
    {
      episode: 888,
      chapter: 908,
      value: {
        title: { it: 'Riuscire o morire', en: 'Success or death' },
        body: {
          it: 'Sabo entra a Mary Geoise travestito da guardia. Nel territorio dei Nobili Mondiali [[bartholomew-kuma|Orso Bartholomew]] è ormai uno schiavo: [[rosward|Sant Roswald]] gli va in groppa e lo colpisce quando gli pare. Sabo vuole lanciarsi contro di loro. In una cavità che [[morley|Morley]] ha scavato sotto il territorio, Morley, [[karasu|Karasu]] e [[lindbergh|Lindbergh]] lo trattengono. Anche liberandolo, dicono, Orso non tornerebbe mai più quello di prima, e il Governo ne ha fatto un esempio. Sabo risponde che se proveranno a salvarlo ci sono solo due possibilità: riuscire o morire.',
          en: 'Sabo slips into Mary Geoise disguised as a guard. In the domain of the World Nobles, [[bartholomew-kuma|Bartholomew Kuma]] is now a slave: [[rosward|Saint Roswald]] rides him and strikes him whenever he likes. Sabo wants to go after them. In a hollow [[morley|Morley]] has dug under the domain, Morley, [[karasu|Karasu]] and [[lindbergh|Lindbergh]] hold him back. Even if they freed Kuma, they say, he would never be himself again, and the Government has made an example of him. Sabo answers that if they try to rescue him, there are only two outcomes: success or death.',
        },
      },
    },
    {
      episode: 1120,
      chapter: 1086,
      value: {
        title: { it: 'Quel nome, Im', en: 'That name, Im' },
        body: {
          it: 'A Momoiro Island, l’uomo dal cilindro chiude il proprio rapporto raccontando a [[monkey-d-dragon|Dragon]] e a [[emporio-ivankov|Ivankov]] come ha visto sparire il Regno di Lulusia in un lampo, cancellato da un’arma di prova. Quando arriva a parlare di [[im|Im]], la figura incontrata oltre il Trono Vuoto, la sua stessa voce si incrina. Ivankov rompe il silenzio sussurrando che potrebbe trattarsi di uno dei Venti iniziali, vivo da secoli. L’uomo dal cilindro non ha più la forza di aggiungere altro: ha già dato tutto quello che sapeva.',
          en: 'On Momoiro Island, the man in the top hat closes his report by telling [[monkey-d-dragon|Dragon]] and [[emporio-ivankov|Ivankov]] how he watched the Lulusia Kingdom vanish in a flash, wiped out by a weapon test. When he gets to [[im|Im]], the figure he met beyond the Empty Throne, his own voice cracks. Ivankov breaks the silence, murmuring that it could be one of the original First Twenty, alive for centuries. The man in the top hat has nothing left to add: he has already given everything he knows.',
        },
      },
    },
  ],
  'shiki': [
    {
      episode: 425,
      value: {
        title: { it: 'L’unico evaso', en: 'The one who got out' },
        body: {
          it: 'Il grand’ammiraglio [[sengoku|Sengoku]] riceve un rapporto urgente da Impel Down: Cappello di Paglia [[monkey-d-luffy|Rufy]] si è infiltrato nella prigione. [[bartholomew-kuma|Orso Bartholomew]] avrebbe dovuto occuparsi di lui, e Sengoku non capisce perché un pirata voglia entrare di nascosto in un carcere. In ogni caso, dice, per quel ragazzo è la fine: Impel Down ha tenuto centinaia di migliaia di prigionieri e non ne ha mai lasciato evadere nessuno. Poi si corregge. Uno c’è stato. Vent’anni fa un pirata di nome Shiki il Leone dorato è diventato il primo e unico evaso nella storia della prigione.',
          en: 'Fleet Admiral [[sengoku|Sengoku]] gets an emergency report from Impel Down: Straw Hat [[monkey-d-luffy|Luffy]] has broken in. [[bartholomew-kuma|Kuma]] was supposed to have dealt with the boy, and Sengoku cannot see why a pirate would sneak into a prison. Either way, he says, it is the end of the road for him: Impel Down has held hundreds of thousands of prisoners and never let a single one escape. Then he corrects himself. There was one man. Twenty years ago a pirate named Shiki the Golden Lion became the first and only prisoner in the prison’s history to get out.',
        },
      },
    },
    {
      episode: 958,
      value: {
        title: { it: 'Una ciurma di leggende', en: 'A crew of legends' },
        body: {
          it: 'Quando arriva la notizia che [[kaido|Kaido]] e [[charlotte-linlin|Big Mom]] stanno per allearsi, [[sengoku|Sengoku]] spiega ai marine più giovani che cosa li lega: i Pirati di Rocks, una ciurma di pirati così violenti da battersi a morte anche sulla loro stessa nave. Ne facevano parte il capitano [[rocks-d-xebec|Rocks]], un giovane [[edward-newgate|Barbabianca]], Big Mom e Kaido. E poi altri che sarebbero diventati famigerati più tardi: il primo che nomina è Shiki il Leone dorato, un nome importante che un tempo si contendeva il dominio del Nuovo Mondo. La ciurma finì a God Valley, dove la fermò [[monkey-d-garp|Garp]].',
          en: 'When word comes that [[kaido|Kaido]] and [[charlotte-linlin|Big Mom]] are about to form an alliance, [[sengoku|Sengoku]] explains to the younger Marines what the two have in common: the Rocks Pirates, a crew so violent its members fought to the death even aboard their own ship. It held Captain [[rocks-d-xebec|Rocks]], a young [[edward-newgate|Whitebeard]], Big Mom and Kaido. Then there were others who became infamous later, and the first he names is Shiki the Golden Lion, a big name who once vied for supremacy in the New World. The crew met its end at God Valley, where [[monkey-d-garp|Garp]] stopped it.',
        },
      },
    },
  ],
  'boa-hancock': [
    {
      episode: 410,
      chapter: 516,
      value: {
        title: {
          it: 'Perdonata perché è bella',
          en: 'Forgiven because she is beautiful',
        },
        body: {
          it: 'Una nave da guerra della Marina aspetta al largo dell’isola delle donne, tenuta a distanza da un trattato, dopo aver ucciso un Re del Mare lungo la strada. Il suo viceammiraglio è venuto per l’Imperatrice Pirata: come membro della Flotta dei Sette deve rispondere alla chiamata per l’esecuzione di [[portgas-d-ace|Ace]], comandante della seconda divisione di [[edward-newgate|Barbabianca]], fra una settimana, o perderà il titolo. Boa Hancock esce sul ponte. Non vuole perdere il titolo e non vuole nemmeno andare, e pretende tutto il carico della nave della Marina. I marinai cominciano a consegnarlo. La sua ciurma dice che qualunque cosa faccia le viene perdonata, perché è bella. Lei trasforma in pietra gli uomini della nave; resiste soltanto il viceammiraglio, con un coltello piantato nella propria mano. Le concede due giorni.',
          en: 'A Marine warship waits off the island of women, kept at a distance by a treaty, after killing a Sea King on the way. Its vice admiral has come for the Pirate Empress: as one of the Seven Warlords she must answer the call for the execution of [[portgas-d-ace|Ace]], [[edward-newgate|Whitebeard]]’s second division commander, a week from now, or lose her title. Boa Hancock comes out on deck. She does not want to lose the title and will not go either, and she asks for all the cargo on the Marine ship. The sailors start to hand it over. Her crew says that whatever she does, she is forgiven, because she is beautiful. She turns the men on the ship to stone; the vice admiral alone holds out, a knife driven into his own hand. He gives her two days.',
        },
      },
    },
    {
      episode: 415,
      chapter: 521,
      value: {
        title: { it: 'Il marchio sulla schiena', en: 'The mark on her back' },
        body: {
          it: 'Hancock offre a [[monkey-d-luffy|Rufy]] una scelta: una nave per lasciare l’isola, oppure che le donne che lei ha pietrificato tornino com’erano. Rufy sceglie le donne senza esitare un istante. Nel palazzo lei gli mostra il marchio sulla schiena e gli chiede dove l’ha già visto. Poi vengono a sapere che Rufy ha preso a pugni un Nobile Mondiale. Hancock gli dice la verità: da ragazze lei e le sue sorelle, [[boa-sandersonia|Sandersonia]] e [[boa-marigold|Marigold]], sono state vendute come schiave ai Nobili Mondiali, e quel marchio è il loro. Rufy non la stima di meno per questo. Hancock sorride, dice che lui le piace e gli presta la sua nave.',
          en: 'Hancock offers [[monkey-d-luffy|Luffy]] a choice: a ship to leave the island, or the women she turned to stone brought back. Luffy asks for the women without a moment’s doubt. In the palace she shows him the mark on her back and asks where he has seen it before. Then they learn that Luffy punched a World Noble. Hancock tells him the truth: as girls, she and her sisters, [[boa-sandersonia|Sandersonia]] and [[boa-marigold|Marigold]], were sold as slaves to the World Nobles, and the mark is theirs. Luffy does not think any less of her. Hancock smiles, says she likes him, and lends him her ship.',
        },
      },
    },
    {
      episode: 417,
      chapter: 523,
      value: {
        title: { it: 'Mal d’amore', en: 'Love sickness' },
        body: {
          it: 'Hancock è a letto con una malattia a cui nessuno sa dare un nome. Quando [[nyon|Nyon]] le dice che [[monkey-d-luffy|Rufy]] vuole vederla, si alza subito. Rufy le chiede di rispondere alla convocazione della Marina, così che lui possa viaggiare con lei fino alla grande prigione e salvare suo fratello [[portgas-d-ace|Ace]]. Le sorelle protestano, ma Hancock dice che andrà volentieri ovunque lui voglia. Nyon dà un nome alla malattia: mal d’amore. Hancock parte sulla nave da guerra di [[momonga|Momonga]], con Rufy nascosto a bordo.',
          en: 'Hancock lies in bed with an illness no one can name. When [[nyon|Nyon]] tells her that [[monkey-d-luffy|Luffy]] wants to see her, she gets up at once. Luffy asks her to answer the Marines’ summons, so that he can travel with her to the great prison and save his brother [[portgas-d-ace|Ace]]. Her sisters protest, but Hancock says she will gladly go wherever he wishes. Nyon names the illness: love sickness. Hancock sails off on [[momonga|Momonga]]’s warship, with Luffy hidden aboard.',
        },
      },
    },
  ],
  'camie': [
    {
      episode: 385,
      chapter: 493,
      value: {
        title: {
          it: 'Sputata da un coniglio marino',
          en: 'Spat out by a sea rabbit',
        },
        body: {
          it: 'I pirati di Cappello di Paglia sono arrivati alla Red Line e si chiedono come scendere fino all’Isola degli Uomini-Pesce. [[monkey-d-luffy|Rufy]], [[nico-robin|Robin]] e [[brook|Brook]] vanno a dare un’occhiata con il piccolo sottomarino della nave, finché dal buio sbuca un coniglio marino che li attacca. In superficie Rufy lo stende con un pugno, e la bestia sputa sul ponte due creature: una stella marina che parla, [[pappag|Pappagu]], e una sirena, Kayme. L’equipaggio non crede ai propri occhi: c’è una sirena sulla loro nave.',
          en: 'The Straw Hats have reached the Red Line and are wondering how to get down to Fish-Man Island. [[monkey-d-luffy|Luffy]], [[nico-robin|Robin]] and [[brook|Brook]] take the ship’s small submarine down to look, until a sea rabbit comes out of the dark and attacks them. On the surface Luffy knocks the beast out with a punch, and it spits two creatures onto the deck: a talking starfish, [[pappag|Pappag]], and a mermaid, Camie. The crew can hardly believe it: there is a mermaid on their ship.',
        },
      },
    },
    {
      episode: 393,
      chapter: 499,
      value: {
        title: {
          it: 'Un giro sulla ruota panoramica',
          en: 'A ride on the Ferris wheel',
        },
        body: {
          it: 'Invece di cercare l’uomo che deve rivestire la loro nave, Kayme e i pirati di Cappello di Paglia passano la giornata al Sabaody Park. Lei riesce perfino a salire sulla ruota panoramica, un sogno che hanno tutte le sirene e tutti gli uomini-pesce. Nessuno si accorge che un rapitore, Peterman, li segue da quando ha saputo che lei è una sirena. Nel mezzo del divertimento la sua banda la rapisce per venderla come schiava. Sulla nave, [[sanji|Sanji]] riceve una chiamata: Kayme è stata rapita.',
          en: 'Instead of searching for the man who is to coat their ship, Camie and the Straw Hats spend the day at Sabaody Park. She even gets to ride the Ferris wheel, a dream every mermaid and fish-man shares. No one notices that a kidnapper, Peterman, has been following them since he learned she is a mermaid. In the middle of the fun his gang snatches her, to sell her as a slave. On the ship, [[sanji|Sanji]] gets a call: Camie has been kidnapped.',
        },
      },
    },
    {
      episode: 398,
      chapter: 504,
      value: {
        title: { it: 'Il collare', en: 'The collar' },
        body: {
          it: 'Kayme arriva alla casa d’aste chiusa in un sacco. Le mettono al collo un collare esplosivo e la mostrano ai compratori in una vasca di vetro. [[saint-charloss|Sant Charloss]] la compra per 500 milioni. Poi [[monkey-d-luffy|Rufy]] irrompe nella sala, Charloss spara a [[hatchan|Octy]] e Rufy prende a pugni il Nobile Mondiale. Nel caos [[roronoa-zoro|Zoro]] taglia in due la vasca. [[shalria|Santa Shalulia]] prende la mira su di lei, ma un’ondata di Haki la fa svenire. Viene da [[silvers-rayleigh|Rayleigh]], che strappa a mani nude il collare di Kayme prima che esploda. Fuori, la Marina ha circondato l’edificio.',
          en: 'Camie is brought to the auction house in a sack. She is fitted with an exploding collar and shown to the buyers in a glass tank. [[saint-charloss|Saint Charloss]] buys her for 500 million. Then [[monkey-d-luffy|Luffy]] crashes in, Charloss shoots [[hatchan|Hatchan]], and Luffy punches the World Noble. In the chaos [[roronoa-zoro|Zoro]] slices her tank open. [[shalria|Saint Shalria]] takes aim at her, but a wave of Haki knocks the noble out. It comes from [[silvers-rayleigh|Rayleigh]], who tears off Camie’s collar with his bare hands before it can explode. Outside, the Marines have surrounded the building.',
        },
      },
    },
  ],
  'shakky': [
    {
      episode: 392,
      chapter: 498,
      value: {
        title: {
          it: 'Una vecchia amica di Octy',
          en: 'An old friend of Hatchan’s',
        },
        body: {
          it: '[[hatchan|Octy]] porta i pirati di Cappello di Paglia in un locale di Sabaody gestito da una sua vecchia amica, Shakky. Sono venuti a cercare l’uomo che può rivestire la loro nave per il viaggio fino all’Isola degli Uomini-Pesce, e Shakky dice loro che è sparito da sei mesi. Anche lei è stata una pirata, una quarantina d’anni fa. Poi li avverte: undici pirati esordienti con una taglia oltre i 100 milioni sono arrivati nell’arcipelago nello stesso momento, e tra loro ci sono [[monkey-d-luffy|Rufy]] e [[roronoa-zoro|Zoro]].',
          en: '[[hatchan|Hatchan]] takes the Straw Hats to a bar on Sabaody run by his old friend Shakky. They have come to find the man who can coat their ship for the trip down to Fish-Man Island, and Shakky tells them he has been gone for six months. She was a pirate herself some forty years ago. Then she warns them: eleven rookie pirates with bounties over 100 million have reached the archipelago at the same time, and [[monkey-d-luffy|Luffy]] and [[roronoa-zoro|Zoro]] are among them.',
        },
      },
    },
    {
      episode: 507,
      chapter: 591,
      value: {
        title: { it: 'L’intuito di Shakky', en: 'Shakky’s hunch' },
        body: {
          it: 'Dopo la guerra, [[silvers-rayleigh|Rayleigh]] arriva ad Amazon Lily a nuoto, perché la sua barca è affondata, e chiede di [[monkey-d-luffy|Rufy]]. Dove [[bartholomew-kuma|Orso]] avesse mandato il ragazzo l’aveva saputo da lui stesso, e il resto l’ha indovinato Shakky: se fosse stata al posto di [[boa-hancock|Boa Hancock]], ha detto, avrebbe nascosto Rufy alla Marina sulla sua isola. Così Rayleigh è partito da solo, lasciando a Shakky la sua Vivre Card.',
          en: 'After the war, [[silvers-rayleigh|Rayleigh]] swims ashore on Amazon Lily, his boat sunk, and asks for [[monkey-d-luffy|Luffy]]. He had learned from [[bartholomew-kuma|Kuma]] himself where the boy was sent, and Shakky guessed the rest: if she were [[boa-hancock|Boa Hancock]], she said, she would hide Luffy from the Marines on her own island. So Rayleigh set out alone, leaving his Vivre Card with Shakky.',
        },
      },
    },
  ],
  'saint-charloss': [
    {
      episode: 396,
      chapter: 502,
      value: {
        title: { it: 'Cinquecento milioni', en: 'Five hundred million' },
        body: {
          it: 'Sant Charloss, un Nobile Mondiale, attraversa Sabaody a cavalcioni di uno schiavo. Butta giù dalla barella un uomo ferito, decide di prendersi in moglie l’infermiera che lo accompagna e spara al suo fidanzato quando lui protesta. All’asta di esseri umani offre 500 milioni per la sirena [[camie|Kayme]], e nessuno osa rilanciare. Quando [[monkey-d-luffy|Rufy]] irrompe nella sala per salvarla, Charloss spara a [[hatchan|Octy]] e dice che si prenderà come schiavo anche lui. Rufy gli va incontro e con un pugno lo scaraventa contro le panche.',
          en: 'Saint Charloss, a World Noble, rides through Sabaody on a slave’s back. He kicks a wounded man off his stretcher, decides to take the nurse with him as his wife and shoots her fiancé when he objects. At the human auction he bids 500 million for the mermaid [[camie|Camie]], and no one dares to bid against him. When [[monkey-d-luffy|Luffy]] crashes in to save her, Charloss shoots [[hatchan|Hatchan]] and says he will take him as a slave too. Luffy walks up to him and punches him into the benches.',
        },
      },
    },
  ],
  'sentomaru': [
    {
      episode: 403,
      chapter: 511,
      value: {
        title: {
          it: 'La difesa più forte del mondo',
          en: 'The strongest defence in the world',
        },
        body: {
          it: 'Nel Grove 12 i pirati di Cappello di Paglia hanno appena abbattuto uno dei giganti identici a [[bartholomew-kuma|Orso]], quando ne arriva un altro, guidato da un omone con un’ascia. Lui all’inizio non vuole dire come si chiama, poi se lo lascia sfuggire: è Sentomaru, e si vanta di avere la difesa più forte del mondo. [[monkey-d-luffy|Rufy]] ordina alla ciurma di dividersi in tre gruppi e di scappare. Sentomaru insegue Rufy, para il suo pugno e lo respinge con un colpo di palmo che gli fa male nonostante il corpo di gomma.',
          en: 'In Grove 12 the Straw Hats have just brought down one of the giants who look like [[bartholomew-kuma|Kuma]], when another arrives, led by a big man with an axe. At first he will not give his name, then lets it slip: he is Sentomaru, and he boasts of having the strongest defence in the world. [[monkey-d-luffy|Luffy]] orders his crew to split into three groups and run. Sentomaru goes after Luffy, blocks his punch and drives him back with a palm strike that hurts him despite his rubber body.',
        },
      },
    },
    {
      episode: 470,
      chapter: 561,
      value: {
        title: { it: 'Un esercito di Pacifista', en: 'An army of Pacifista' },
        body: {
          it: 'Un’ora e mezza dopo l’inizio della battaglia di Marineford, alle spalle della flotta di [[edward-newgate|Barbabianca]] compaiono altre navi da guerra. Non sono alleati dei pirati. Sentomaru è arrivato con un esercito di Pacifista, tutti con la faccia di [[bartholomew-kuma|Orso]]. [[emporio-ivankov|Ivankov]] li riconosce e riesce solo a balbettare il nome di Orso.',
          en: 'An hour and a half into the battle of Marineford, more warships appear behind [[edward-newgate|Whitebeard]]’s fleet. They are not the pirates’ allies. Sentomaru has arrived with an army of Pacifista, every one of them with [[bartholomew-kuma|Kuma]]’s face. [[emporio-ivankov|Ivankov]] recognises them and can only stammer Kuma’s name.',
        },
      },
    },
  ],
  'momonga': [
    {
      episode: 410,
      chapter: 523,
      value: {
        title: { it: 'L’Imperatrice rifiuta', en: 'The Empress refuses' },
        body: {
          it: 'Il viceammiraglio Momonga aspetta al largo di Amazon Lily, perché un trattato tiene le navi della Marina lontane dall’isola, e per restare lì ha dovuto uccidere un Re del Mare. Pretende di vedere [[boa-hancock|Boa Hancock]]: deve rispondere alla convocazione per la guerra contro [[edward-newgate|Barbabianca]], che fra una settimana verrà di sicuro a salvare [[portgas-d-ace|Ace]] dall’esecuzione, o perderà il suo posto nella Flotta dei Sette. Hancock rifiuta, pretende tutto il carico della nave e trasforma in pietra l’intero equipaggio. Momonga resta umano piantandosi un coltello nella mano. Le concede due giorni.',
          en: 'Vice Admiral Momonga waits off Amazon Lily, since a treaty keeps Marine ships away from the island, and he has had to kill a Sea King just to stay there. He demands to see [[boa-hancock|Boa Hancock]]: she must answer the summons to the war against [[edward-newgate|Whitebeard]], who is sure to come for [[portgas-d-ace|Ace]] at his execution in a week, or lose her place among the Warlords. Hancock refuses, demands all the cargo on his ship and turns his whole crew to stone. Momonga stays human by driving a knife into his own hand. He gives her two days.',
        },
      },
    },
    {
      episode: 476,
      chapter: 567,
      value: {
        title: {
          it: 'Una spada sulla strada di Rufy',
          en: 'A sword in Luffy’s way',
        },
        body: {
          it: 'All’inizio della battaglia di Marineford, Momonga e gli altri viceammiragli tagliano a metà le palle di cannone che i pirati sparano sulla piazza. Più tardi [[monkey-d-luffy|Rufy]] sfonda le linee e corre verso [[portgas-d-ace|Ace]]. Momonga lo affronta con la spada, un altro viceammiraglio lo colpisce a sua volta, e poi [[borsalino|Kizaru]] lo spedisce lontano con un calcio. [[edward-newgate|Barbabianca]] lo prende al volo e lo affida ai suoi uomini.',
          en: 'As the battle of Marineford begins, Momonga and the other vice admirals cut the pirates’ cannonballs in half before they reach the plaza. Later [[monkey-d-luffy|Luffy]] breaks through and runs for [[portgas-d-ace|Ace]]. Momonga meets him with his sword, another vice admiral strikes him too, and then [[borsalino|Kizaru]] kicks him far away. [[edward-newgate|Whitebeard]] catches him and hands him to his men.',
        },
      },
    },
  ],
  'emporio-ivankov': [
    {
      episode: 438,
      chapter: 540,
      value: {
        title: {
          it: 'Benvenuti a Newkama Land',
          en: 'Welcome to Newkama Land',
        },
        body: {
          it: 'Nella foresta ghiacciata del livello 5 di Impel Down, [[bon-clay|Bon Kure]] trascina [[monkey-d-luffy|Rufy]], avvelenato, in cerca di un uomo capace di miracoli che possa salvarlo. Un branco di lupi li attacca, ed entrambi finiscono svenuti nella neve. Bon Kure si risveglia in tutt’altro posto: una festa piena di okama, nascosta fra il livello 5 e il livello 6, dove le guardie non sanno di dover guardare. Sul palco un uomo enorme con un’acconciatura afro viola gli dà il benvenuto a Newkama Land. È Emporio Ivankov, l’ex regina del Regno di Kamabakka, l’uomo dei miracoli che cercava.',
          en: 'In the frozen forest on level 5 of Impel Down, [[bon-clay|Bon Clay]] drags the poisoned [[monkey-d-luffy|Luffy]] along, looking for a miracle worker who might save him. Wolves attack them, and both end up unconscious in the snow. Bon Clay wakes up somewhere else entirely: a party full of okama, hidden between levels 5 and 6, where the prison staff do not know to look. On the stage a huge man with a purple afro welcomes him to Newkama Land. It is Emporio Ivankov, the former queen of the Kamabakka Kingdom, the miracle worker he was looking for.',
        },
      },
    },
    {
      episode: 441,
      chapter: 540,
      value: {
        title: { it: 'Il figlio di Dragon', en: 'Dragon’s son' },
        body: {
          it: 'A Newkama Land [[monkey-d-luffy|Rufy]] esce dalla sua stanza vivo e affamato, e Ivankov resta ammirato dalla sua forza. Quando Rufy dice che suo padre è [[monkey-d-dragon|Dragon]], Ivankov ci mette un momento a capire, poi fa un balzo indietro per la sorpresa. Spiega di essere un amico di Dragon nell’Armata Rivoluzionaria. Non può lasciar morire davanti ai suoi occhi il figlio di un amico, quindi aiuterà Rufy, che lui lo voglia o no. Poi Ivankov, Rufy e un compagno di Ivankov attraversano di corsa il livello 5, diretti al livello 6, dove è rinchiuso [[portgas-d-ace|Ace]].',
          en: 'In Newkama Land [[monkey-d-luffy|Luffy]] walks out of his room alive and starving, and Ivankov marvels at the boy’s strength. When Luffy mentions that [[monkey-d-dragon|Dragon]] is his father, it takes Ivankov a moment to understand, and then he is thrown back by the shock. He explains that he is Dragon’s friend in the Revolutionary Army. He cannot let a friend’s son die in front of him, so he will help Luffy whether Luffy likes it or not. Then Ivankov, Luffy and one of Ivankov’s comrades race across level 5 towards level 6, where [[portgas-d-ace|Ace]] is held.',
        },
      },
    },
    {
      episode: 451,
      chapter: 548,
      value: {
        title: { it: 'Fuori da Impel Down', en: 'Out of Impel Down' },
        body: {
          it: 'Con [[magellan|Magellan]] alle calcagna, Ivankov e [[inazuma|Inazuma]] restano indietro al livello 3 per far guadagnare tempo ai prigionieri in fuga. Inazuma fa a pezzi la scalinata e Ivankov affronta da solo il direttore, finché il veleno di Magellan non lo mette a terra. Più tardi, all’ingresso principale, [[monkey-d-luffy|Rufy]] e i prigionieri sono stretti fra Magellan e il mare quando Ivankov sfonda il pavimento dal basso, portando con sé Inazuma avvelenato. Rufy grida a tutti di aggrapparsi alla testa enorme di Ivankov, e con un occhiolino lui li scaraventa tutti oltre l’acqua. Gli squali balena chiamati da [[jinbe|Jinbe]] li portano a una nave della Marina catturata, dove Ivankov manda a cercare medicine per Inazuma.',
          en: 'With [[magellan|Magellan]] closing in, Ivankov and [[inazuma|Inazuma]] stay behind on level 3 to buy the escaping prisoners time. Inazuma cuts the staircase apart and Ivankov fights the warden alone, until Magellan’s poison brings him down. Later, at the main gate, [[monkey-d-luffy|Luffy]] and the prisoners are trapped between Magellan and the sea when Ivankov bursts up through the floor, carrying the poisoned Inazuma. Luffy shouts at everyone to grab onto Ivankov’s huge head, and one wink blasts them all out over the water. Whale sharks called by [[jinbe|Jinbe]] carry them to a captured warship, where Ivankov sends for medicine for Inazuma.',
        },
      },
    },
    {
      episode: 469,
      chapter: 560,
      value: {
        title: { it: 'Orso non ricorda', en: 'Kuma does not remember' },
        body: {
          it: 'A Marineford [[bartholomew-kuma|Orso]] rivolge i suoi raggi contro Ivankov. Ivankov non capisce perché un vecchio compagno lo attacchi, e gli chiede se si è dimenticato di lui. Interviene [[donquixote-doflamingo|Do Flamingo]]: l’Orso che conosceva è morto. Il Governo ha finito di trasformarlo in un’arma che obbedisce ai suoi ordini. Quando Orso spazza via i Newkama, Ivankov risponde a colpi di occhiolino e lo manda a terra. Nessuno si è mai dimenticato di lui, dice, e a suon di botte gli farà tornare la memoria. Manda i suoi Newkama dietro a [[monkey-d-luffy|Rufy]] e resta a combattere.',
          en: 'At Marineford [[bartholomew-kuma|Kuma]] turns his beams on Ivankov. Ivankov cannot understand why an old comrade would attack him, and asks whether he has forgotten him. [[donquixote-doflamingo|Doflamingo]] steps in: the Kuma he knew is dead. The Government has finished turning him into a weapon that follows its orders. When Kuma sends the Newkamas flying, Ivankov hits back with his winks and knocks him down. Nobody has ever forgotten him, he says, and he will beat the memories back into Kuma. He sends his Newkamas on after [[monkey-d-luffy|Luffy]] and stays to fight.',
        },
      },
    },
    {
      episode: 487,
      chapter: 578,
      value: {
        title: { it: 'Sulla strada di Akainu', en: 'In Akainu’s way' },
        body: {
          it: '[[jinbe|Jinbe]] corre verso il mare portando [[monkey-d-luffy|Rufy]], sconvolto, quando [[sakazuki|Akainu]] gli sbarra la strada e pretende che gli consegni il ragazzo. Ivankov piomba dall’alto con la testa gonfia fino a dimensioni enormi e colpisce l’ammiraglio con un occhiolino. Insieme a [[inazuma|Inazuma]] si mette fra Akainu e Jinbe per far guadagnare tempo ai due. Non dura: Akainu li abbatte entrambi e riprende a inseguire Jinbe e Rufy.',
          en: '[[jinbe|Jinbe]] is running for the sea with the stricken [[monkey-d-luffy|Luffy]] when [[sakazuki|Akainu]] blocks his way and demands he hand the boy over. Ivankov drops in from above, his head swollen to a giant size, and blasts the admiral with a wink. With [[inazuma|Inazuma]] beside him he stands between Akainu and Jinbe to buy the two of them time. It does not last: Akainu strikes them both down and goes on after Jinbe and Luffy.',
        },
      },
    },
    {
      episode: 491,
      chapter: 582,
      value: {
        title: { it: 'Il suo compito è finito', en: 'His duty is done' },
        body: {
          it: 'Dopo la guerra Ivankov e i suoi Newkama raggiungono il sottomarino di [[trafalgar-law|Law]], che porta con sé [[monkey-d-luffy|Rufy]] privo di sensi. Ivankov chiede a Law se è un amico di Rufy. Law risponde che non sono alleati, e Ivankov gli dice che non ha bisogno di scuse: ha solo seguito il suo istinto. Quando la nave delle Kuja viene a prendere Rufy per portarlo ad Amazon Lily, Ivankov decide che il suo compito di proteggerlo è finito. Lo affida a [[jinbe|Jinbe]], [[boa-hancock|Boa Hancock]] e Law, saluta e riparte con i Newkama sopravvissuti.',
          en: 'After the war Ivankov and his Newkamas catch up with [[trafalgar-law|Law]]’s submarine, which carries the unconscious [[monkey-d-luffy|Luffy]]. Ivankov asks Law whether he is Luffy’s friend. Law says they are not allies, and Ivankov tells him he needs no excuse: he simply followed his instincts. When the Kuja ship comes to take Luffy to Amazon Lily, Ivankov decides his duty to protect the boy is done. He leaves Luffy to [[jinbe|Jinbe]], [[boa-hancock|Boa Hancock]] and Law, says goodbye and sails off with the surviving Newkamas.',
        },
      },
    },
    {
      episode: 514,
      chapter: 595,
      value: {
        title: { it: 'Una taglia che non somiglia', en: 'A poor likeness' },
        body: {
          it: 'Nel Regno di Kamabakka [[sanji|Sanji]] chiede una barca a Ivankov e gli dice di far parte della ciurma di [[monkey-d-luffy|Rufy]]. Ma il suo avviso di taglia non gli somiglia affatto, e Ivankov non gli crede. Sanji lo sfida e perde. Alla fine Ivankov gli dà il giornale con le notizie su Rufy, poi risponde a una chiamata di [[monkey-d-dragon|Dragon]]. Più tardi, a cena, Sanji scopre che la cucina d’attacco dell’isola rende il corpo più forte e ne chiede le ricette. Ivankov fissa il prezzo: Sanji dovrà battere i novantanove maestri dell’isola, mentre tutti gli altri cercano di mettergli un vestito.',
          en: 'In the Kamabakka Kingdom [[sanji|Sanji]] asks Ivankov for a boat and tells him he is one of [[monkey-d-luffy|Luffy]]’s crew. But his wanted poster looks nothing like him, and Ivankov does not believe it. Sanji challenges him and loses. In the end Ivankov hands him the newspaper with the news about Luffy, then takes a call from [[monkey-d-dragon|Dragon]]. Later, over dinner, Sanji learns that the island’s Attack Cuisine makes the body stronger and asks for its recipes. Ivankov sets the price: Sanji must beat the island’s ninety-nine masters, while everyone else tries to put him in a dress.',
        },
      },
    },
  ],
  'jewelry-bonney': [
    ELEVEN_ROOKIES,
    THE_NOBLE_IN_THE_STREET,
    {
      episode: 513,
      chapter: 595,
      value: {
        title: { it: 'Merce di scambio', en: 'A bargaining chip' },
        body: {
          it: 'Nel Nuovo Mondo Bonney ha perso uno scontro con la ciurma di [[marshall-d-teach|Barbanera]] ed è loro prigioniera. Non hanno una nave, così vogliono consegnarla alla Marina in cambio di una. Teach la prende in giro. Poi [[van-augur|Van Ooger]] vede che a guidare la Marina c’è [[sakazuki|Akainu]], e la ciurma fugge, abbandonando Bonney incatenata.',
          en: 'In the New World Bonney has lost a fight with [[marshall-d-teach|Blackbeard]]’s crew and is their prisoner. They have no ship, so they plan to hand her over to the Marines in exchange for one. Teach teases her. Then [[van-augur|Van Augur]] sees that [[sakazuki|Akainu]] is leading the Marines, and the crew flees, leaving Bonney behind in chains.',
        },
      },
    },
  ],
  'capone-bege': [ELEVEN_ROOKIES, THE_NOBLE_IN_THE_STREET],
  'basil-hawkins': [ELEVEN_ROOKIES, AN_ADMIRAL_ON_THE_ISLAND, ONE_ADMIRAL],
  'eustass-kid': [ELEVEN_ROOKIES, NO_MERCY_NEXT_TIME, SIXTEEN_STROKES],
  'killer': [ELEVEN_ROOKIES, NO_MERCY_NEXT_TIME, SIXTEEN_STROKES],
  'scratchmen-apoo': [
    ELEVEN_ROOKIES,
    THE_NOBLE_IN_THE_STREET,
    AN_ADMIRAL_ON_THE_ISLAND,
    ONE_ADMIRAL,
  ],
  'urouge': [
    ELEVEN_ROOKIES,
    THE_NOBLE_IN_THE_STREET,
    AN_ADMIRAL_ON_THE_ISLAND,
    ONE_ADMIRAL,
  ],
  'x-drake': [ELEVEN_ROOKIES, AN_ADMIRAL_ON_THE_ISLAND, ONE_ADMIRAL],
  'jesus-burgess': [
    {
      episode: 151,
      chapter: 234,
      value: {
        title: {
          it: 'Il campione di Mock Town',
          en: 'The champion of Mock Town',
        },
        body: {
          it: 'A Mock Town, Burgess stende un uomo e si lamenta che fosse troppo debole. Qualcuno fra la folla gli fa notare che quell’uomo era della ciurma di [[roshio|Roshio]]. Più tardi Burgess è in piedi su un tetto e grida in cerca di qualcuno che valga la pena di affrontare, e la gente in strada gli gira alla larga: è un campione che ha già battuto molti uomini. Poi il suo capitano, [[marshall-d-teach|Teach]], mette in moto la ciurma. Aspettano da tempo un uomo che valga cento milioni.',
          en: 'In Mock Town, Burgess knocks a man flat and complains that he was too weak. Someone in the crowd points out that the man belonged to [[roshio|Roshio]]’s crew. Later he stands on a rooftop, shouting for someone worth fighting, and people in the street keep their distance: he is a champion who has already beaten many men. Then his captain, [[marshall-d-teach|Teach]], sets the crew moving. They have been waiting a long time for a man worth a hundred million.',
        },
      },
    },
    {
      episode: 325,
      chapter: 441,
      value: {
        title: { it: 'Un edificio contro Ace', en: 'A building thrown at Ace' },
        body: {
          it: 'Sull’isola di Banaro, [[portgas-d-ace|Ace]] raggiunge [[marshall-d-teach|Teach]] e la sua ciurma, che stanno saccheggiando la città. Ace rifiuta di unirsi a loro, e [[van-augur|Van Ooger]] gli spara. Allora Burgess solleva un intero edificio e glielo scaglia contro alle spalle, e Ace lo riduce in cenere. Teach urla a Burgess e a Ooger che Ace è troppo forte per loro e che devono stare indietro. Quando Teach affronta Ace da solo, la ciurma scappa dalla città: il loro capitano sta per scatenarsi.',
          en: 'On Banaro Island, [[portgas-d-ace|Ace]] catches up with [[marshall-d-teach|Teach]] and his crew, who are looting the town. Ace refuses to join them, and [[van-augur|Augur]] shoots at him. Then Burgess picks up a whole building and throws it at Ace from behind, and Ace burns it to nothing. Teach yells at Burgess and Augur that Ace is far out of their league and that they should keep back. When Teach takes Ace on himself, the crew runs from the town: their captain is about to go wild.',
        },
      },
    },
    THE_CREW_FALLS_ON_WHITEBEARD,
    {
      episode: 634,
      chapter: 704,
      value: {
        title: {
          it: 'Il vincitore del primo blocco',
          en: 'Winner of the first block',
        },
        body: {
          it: 'Nel Colosseo Corrida di Dressrosa i combattenti si affrontano a blocchi per il premio finale, un Frutto del Diavolo. La battaglia reale del primo blocco finisce con un solo uomo in piedi, e l’annunciatore rivela chi è: Jesus Burgess, capitano della prima nave della ciurma di [[marshall-d-teach|Barbanera]].',
          en: 'In the Corrida Colosseum on Dressrosa, fighters battle in blocks for the grand prize, a Devil Fruit. The first block’s battle royale ends with one man standing, and the announcer reveals who he is: Jesus Burgess, captain of the first ship of [[marshall-d-teach|Blackbeard]]’s crew.',
        },
      },
    },
    {
      episode: 650,
      chapter: 720,
      value: {
        title: {
          it: 'Due parole con il capitano',
          en: 'A word with the captain',
        },
        body: {
          it: 'Burgess parla al lumacofono con il suo capitano, [[marshall-d-teach|Teach]], e gli dice che di [[kuzan|Aokiji]] non si fida. Quando vede [[monkey-d-luffy|Rufy]], ancora travestito da gladiatore con il nome di Lucy, lo dice a Teach, e Teach parla con Rufy: sarà Burgess a vincere il frutto per lui. Rufy risponde che non glielo permetterà.',
          en: 'Burgess talks to his captain, [[marshall-d-teach|Teach]], by Den Den Mushi, and tells him he does not trust [[kuzan|Aokiji]]. When he spots [[monkey-d-luffy|Luffy]], still disguised as the gladiator Lucy, he tells Teach, and Teach speaks to Luffy: Burgess will win the fruit for him. Luffy answers that he will not let that happen.',
        },
      },
    },
    {
      episode: 679,
      chapter: 744,
      value: {
        title: { it: 'La finale del Corrida', en: 'The Corrida final' },
        body: {
          it: 'Nella finale del Colosseo Corrida, Burgess affronta Lucy, il gladiatore mascherato che tutti credono [[monkey-d-luffy|Rufy]]: è [[sabo|Sabo]]. Quando si scambiano i colpi, il pugno di Sabo manda in frantumi il guanto d’arme di Burgess, e gli attacchi di Burgess scuotono il colosseo fin dalle fondamenta. Sabo arriva per primo al premio, mangia il frutto e fa crollare l’intera arena. Burgess precipita con le macerie nel porto sotto il colosseo, capisce che Lucy non era Rufy ed è furioso che il frutto sia perso per la sua ciurma.',
          en: 'In the Corrida Colosseum final, Burgess fights Lucy, the masked gladiator everyone takes for [[monkey-d-luffy|Luffy]]: it is [[sabo|Sabo]]. When they trade blows, Sabo’s fist shatters Burgess’s gauntlet, and Burgess’s attacks shake the colosseum to its foundations. Sabo reaches the prize first, eats the fruit and brings the whole arena down. Burgess falls with the rubble into the port beneath the colosseum, works out that Lucy was not Luffy, and is furious that the fruit is lost to his crew.',
        },
      },
    },
    {
      episode: 735,
      chapter: 792,
      value: {
        title: { it: 'La richiesta di Ace', en: 'Ace’s request' },
        body: {
          it: 'Dopo la sconfitta di [[donquixote-doflamingo|Do Flamingo]], Burgess è a terra, battuto, e [[sabo|Sabo]] se ne va senza finirlo. Burgess gli grida dietro: quando presero [[portgas-d-ace|Ace]] sull’isola di Banaro, Ace chiese loro di non dire niente a suo fratello. Sabo lo afferra per la testa. Burgess, con un pugnale nascosto dietro la schiena, lo deride perché non c’era a salvare Ace, e cerca di pugnalarlo. Sabo gli risponde con una vampata di fuoco a bruciapelo.',
          en: 'After [[donquixote-doflamingo|Doflamingo]]’s defeat, Burgess lies beaten, and [[sabo|Sabo]] walks away without finishing him. Burgess calls after him: when they caught [[portgas-d-ace|Ace]] on Banaro Island, Ace asked them not to tell his brother. Sabo grabs him by the head. Burgess, a dagger hidden behind his back, mocks him for not being there to save Ace, and lunges at him with it. Sabo answers with a blast of fire at point-blank range.',
        },
      },
    },
    A_CALL_FROM_THE_REVOLUTIONARIES,
    {
      episode: 1093,
      chapter: 1063,
      value: {
        title: { it: 'Una montagna scagliata', en: 'A mountain thrown' },
        body: {
          it: 'I Pirati Heart raggiungono un’isola dove i Pirati di Barbanera li aspettano in agguato. [[doc-q|Doc Q]] nota che [[trafalgar-law|Law]] ha curato la malattia che lui aveva diffuso fra i suoi uomini. Poi [[van-augur|Van Ooger]] trasporta Burgess sull’isola, e Burgess, sfoggiando una forza nuova, solleva da terra una montagna intera e la scaglia contro i Pirati Heart. Law fa a pezzi la montagna.',
          en: 'The Heart Pirates reach an island where the Blackbeard Pirates are lying in wait. [[doc-q|Doc Q]] notes that [[trafalgar-law|Law]] has cured the sickness he spread through Law’s crew. Then [[van-augur|Augur]] warps Burgess onto the island, and Burgess, showing off a new strength, lifts a whole mountain off the ground and hurls it at the Heart Pirates. Law cuts the mountain to pieces.',
        },
      },
    },
  ],
  'laffitte': [
    {
      episode: 151,
      chapter: 234,
      value: {
        title: { it: 'Ricordatevi questo nome', en: 'Remember the name' },
        body: {
          it: 'A Mary Geoise la Marina ha riunito la Flotta dei Sette per scegliere chi prenderà il posto di [[crocodile|Crocodile]], e ne sono venuti soltanto tre. Poi nella sala entra, senza essere invitato, un uomo alto e pallido con il cilindro in testa e un bastone in mano. Uno dei Marine lo riconosce: è Lafitte, un tempo sceriffo nel West Blue, cacciato per la sua crudeltà. È venuto a proporre un nome, quello del suo capitano: [[marshall-d-teach|Marshall D. Teach]]. [[sengoku|Sengoku]] non ne ha mai sentito parlare. Lafitte risponde che ci stanno lavorando, e chiede a tutti di ricordarsi il nome dei Pirati di Barbanera.',
          en: 'At Mary Geoise, the Marines have called the Seven Warlords of the Sea together to choose a successor to [[crocodile|Crocodile]], and only three of them have come. Then a tall, pale man in a top hat, a cane in his hand, walks into the room uninvited. One of the Marines recognises him: Laffitte, once a sheriff in the West Blue, driven out for his cruelty. He has come to put a name forward, his captain’s: [[marshall-d-teach|Marshall D. Teach]]. [[sengoku|Sengoku]] has never heard of him. Laffitte says they are working on that, and asks them all to remember the name of the Blackbeard Pirates.',
        },
      },
    },
    {
      episode: 444,
      chapter: 542,
      value: {
        title: { it: 'Le ali davanti al portone', en: 'Wings at the gate' },
        body: {
          it: 'Mentre [[monkey-d-luffy|Rufy]] e i prigionieri che ha liberato si aprono la strada verso l’alto attraverso il quarto livello di Impel Down, [[marshall-d-teach|Teach]] e la sua ciurma arrivano alla prigione da fuori e si fanno strada oltre i secondini dell’ingresso. Con loro c’è Lafitte. Davanti al portone trasforma le braccia in un paio di ali, come quelle di un uccello.',
          en: 'While [[monkey-d-luffy|Luffy]] and the prisoners he has freed fight their way up through the fourth level of Impel Down, [[marshall-d-teach|Teach]] and his crew arrive at the prison from outside and force their way in past the jailers at the entrance. Laffitte is with them. Outside the gate he turns his arms into a pair of wings, like a bird’s.',
        },
      },
    },
    {
      episode: 485,
      chapter: 576,
      value: {
        title: {
          it: 'Oltre le Porte della Giustizia',
          en: 'Through the Gates of Justice',
        },
        body: {
          it: 'Sul patibolo di Marineford, Lafitte spiega a [[sengoku|Sengoku]] come la ciurma è passata: ha ipnotizzato i Marine nella sala di controllo delle Porte della Giustizia. Poi [[edward-newgate|Barbabianca]] attacca [[marshall-d-teach|Teach]] e per poco non lo uccide, e tutta la ciurma apre il fuoco insieme sul vecchio. Lafitte spara con una pistola. Barbabianca muore in piedi.',
          en: 'On the Marineford scaffold, Laffitte tells [[sengoku|Sengoku]] how the crew got through: he hypnotised the Marines in the control room of the Gates of Justice. Then [[edward-newgate|Whitebeard]] attacks [[marshall-d-teach|Teach]] and nearly kills him, and the whole crew opens fire on the old man at once. Laffitte shoots with a pistol. Whitebeard dies on his feet.',
        },
      },
    },
    A_CALL_FROM_THE_REVOLUTIONARIES,
    {
      episode: 1115,
      chapter: 1081,
      value: {
        title: { it: 'Prendersi il suo frutto', en: 'Take his fruit' },
        body: {
          it: 'Un anno dopo aver lasciato la Marina, [[kuzan|Kuzan]] incontra i Pirati di Barbanera su un’isola, e dopo uno scontro finiscono tutti a bere insieme. Mentre parlano, Lafitte chiede a [[marshall-d-teach|Teach]] se non sia il caso di uccidere Kuzan e prendersi il suo Frutto del Diavolo. Kuzan lo sente e, furioso, ne congela parecchi. Teach dice che non ci ha mai pensato: vuole Kuzan nella sua ciurma. Kuzan accetta.',
          en: 'A year after he left the Marines, [[kuzan|Kuzan]] runs into the Blackbeard Pirates on an island, and after a scuffle they all end up drinking together. As they talk, Laffitte asks [[marshall-d-teach|Teach]] whether they should kill Kuzan and take his Devil Fruit. Kuzan hears it and, in a rage, freezes several of them. Teach says he never meant to: he wants Kuzan in his crew. Kuzan accepts.',
        },
      },
    },
    {
      episode: 1156,
      chapter: 1126,
      value: {
        title: {
          it: 'Di guardia ai rivoluzionari',
          en: 'Watching the revolutionaries',
        },
        body: {
          it: 'Lafitte tiene d’occhio l’Armata Rivoluzionaria, che assedia Mary Geoise. [[marshall-d-teach|Teach]] lo chiama per avere notizie. I rivoluzionari continuano a mettere fuori uso le gondole che portano il cibo fino a Mary Geoise, e ai Nobili Mondiali non arrivano più rifornimenti. Lafitte lo trova molto divertente. Teach gli dice di tenersi pronto.',
          en: 'Laffitte keeps watch on the Revolutionary Army, which is besieging Mary Geoise. [[marshall-d-teach|Teach]] calls him for news. The revolutionaries keep wrecking the gondolas that carry food up to Mary Geoise, and no supplies are getting through to the World Nobles. Laffitte finds it all very amusing. Teach tells him to get ready.',
        },
      },
    },
  ],
  'shiryu': [
    {
      episode: 445,
      chapter: 543,
      value: {
        title: {
          it: 'Fuori dalla cella per combattere',
          en: 'Let out to fight',
        },
        body: {
          it: '[[marshall-d-teach|Teach]] ha fatto irruzione a Impel Down, e [[magellan|Magellan]], il direttore, fa uscire Shiryu dalla sua cella al sesto livello perché lo fermi. Shiryu era il capo dei secondini della prigione, finché non è stato rinchiuso per aver ucciso i detenuti. Magellan lo avverte che non avrà una seconda occasione. Appena i secondini gli restituiscono la spada, Shiryu li fa a pezzi. Al primo livello trova la ciurma di Teach che combatte contro le guardie. I due parlano, poi Teach prosegue, sempre più giù nella prigione.',
          en: '[[marshall-d-teach|Teach]] has broken into Impel Down, and [[magellan|Magellan]], the chief warden, lets Shiryu out of his cell on the sixth level to stop him. Shiryu was the prison’s head jailer until he was locked up for killing inmates. Magellan warns him there will be no second chance. The moment the jailers hand him back his sword, Shiryu cuts them down. On the first level he finds Teach’s crew fighting the guards. The two men talk, and then Teach goes on, deeper into the prison.',
        },
      },
    },
    {
      episode: 452,
      chapter: 549,
      value: {
        title: {
          it: 'Un antidoto e una nuova ciurma',
          en: 'An antidote and a new crew',
        },
        body: {
          it: 'Shiryu uccide i secondini che sorvegliano la prigione e taglia fuori Impel Down dal mondo esterno. Intanto [[marshall-d-teach|Teach]] e la sua ciurma si sono imbattuti in [[magellan|Magellan]], e il suo veleno li ha messi tutti fuori combattimento. Shiryu li trova al quarto livello e dà loro l’antidoto. Teach lo ringrazia e gli chiede di unirsi alla ciurma, e Shiryu accetta.',
          en: 'Shiryu kills the jailers who keep watch over the prison and cuts Impel Down off from the outside. [[marshall-d-teach|Teach]] and his crew, meanwhile, have run into [[magellan|Magellan]], and his poison has brought them all down. Shiryu finds them on the fourth level and gives them the antidote. Teach thanks him and asks him to join the crew, and Shiryu accepts.',
        },
      },
    },
    {
      episode: 484,
      chapter: 575,
      value: {
        title: { it: 'Sul patibolo', en: 'On the scaffold' },
        body: {
          it: '[[portgas-d-ace|Ace]] è morto, e [[edward-newgate|Barbabianca]] ha spaccato in due la piazza di Marineford. Poi i Marine vedono delle figure sul patibolo: [[marshall-d-teach|Teach]] e la sua ciurma, con qualche faccia nuova. Una è quella di Shiryu, l’ex capo dei secondini, fuori dalla prigione. Teach guarda Barbabianca dall’alto e ride.',
          en: '[[portgas-d-ace|Ace]] is dead, and [[edward-newgate|Whitebeard]] has split the Marineford plaza in two. Then the Marines spot figures on the execution scaffold: [[marshall-d-teach|Teach]] and his crew, with new faces among them. One is Shiryu, the former head jailer, out of the prison. Teach laughs down at Whitebeard.',
        },
      },
    },
    {
      episode: 485,
      chapter: 576,
      value: {
        title: {
          it: 'Nessuna risposta per Sengoku',
          en: 'No answer for Sengoku',
        },
        body: {
          it: '[[sengoku|Sengoku]] vuole sapere che fine hanno fatto [[magellan|Magellan]] e Impel Down. Shiryu non glielo dice: adesso naviga con Barbanera. Poi [[edward-newgate|Barbabianca]] attacca [[marshall-d-teach|Teach]] e per poco non lo uccide, e tutta la ciurma si getta insieme sul vecchio. Shiryu lo colpisce con la spada. Barbabianca muore in piedi.',
          en: '[[sengoku|Sengoku]] demands to know what has become of [[magellan|Magellan]] and Impel Down. Shiryu will not tell him: he sails with Blackbeard now. Then [[edward-newgate|Whitebeard]] attacks [[marshall-d-teach|Teach]] and nearly kills him, and the whole crew falls on the old man at once. Shiryu cuts him with his sword. Whitebeard dies on his feet.',
        },
      },
    },
    {
      episode: 486,
      chapter: 577,
      value: {
        title: { it: 'Se non funziona', en: 'If it fails' },
        body: {
          it: '[[edward-newgate|Barbabianca]] è morto. I Pirati di Barbanera stendono un telo nero sul suo corpo, e [[marshall-d-teach|Teach]] ci si infila sotto insieme a lui. Mentre aspettano, Shiryu si chiede ad alta voce se la ciurma si scioglierà, e ognuno andrà per la sua strada, nel caso non funzioni. Funziona: quando il telo viene tolto, Teach ha il potere di Barbabianca oltre al suo.',
          en: '[[edward-newgate|Whitebeard]] is dead. The Blackbeard Pirates throw a black cloth over his body, and [[marshall-d-teach|Teach]] goes under it with him. While they wait, Shiryu wonders aloud whether the crew will break up, each going his own way, if it fails. It does not: when the cloth comes off, Teach has Whitebeard’s power as well as his own.',
        },
      },
    },
    A_CALL_FROM_THE_REVOLUTIONARIES,
    KILLED_FOR_HIS_POWER,
    {
      episode: 1121,
      chapter: 1087,
      value: {
        title: { it: 'Invisibile su Hachinosu', en: 'Unseen on Hachinosu' },
        body: {
          it: '[[monkey-d-garp|Garp]] e i suoi Marine hanno fatto abbastanza danni su Hachinosu e si preparano ad andarsene con [[koby|Kobi]], quando Kobi corre ad aiutare qualcuno che chiede aiuto, ed è una trappola. Shiryu lo attacca con la spada senza farsi vedere. Garp si getta in mezzo e la lama trafigge lui. Ferito, torna ad affrontare [[kuzan|Kuzan]].',
          en: '[[monkey-d-garp|Garp]] and his Marines have done enough damage on Hachinosu and are getting ready to leave with [[koby|Koby]] when Koby runs to help someone calling out, and it is a trap. Shiryu comes at him unseen with his sword. Garp throws himself in the way and takes the blade himself. Wounded, he turns back to face [[kuzan|Kuzan]].',
        },
      },
    },
  ],
  'catarina-devon': [
    {
      episode: 484,
      chapter: 577,
      value: {
        title: {
          it: 'La donna più pericolosa',
          en: 'The most dangerous woman',
        },
        body: {
          it: 'A Marineford, [[marshall-d-teach|Teach]] compare sul patibolo con dei nuovi compagni. Spiega a [[sengoku|Sengoku]] di aver usato il suo titolo della Flotta dei Sette per entrare a Impel Down e liberare alcuni prigionieri del sesto livello, criminali così crudeli che il mondo ne ha cancellato l’esistenza. I Marine li riconoscono. Una è Katarina Devon, la Cacciatrice della Luna Crescente, chiamata la donna più pericolosa del mondo.',
          en: 'At Marineford, [[marshall-d-teach|Teach]] appears on the execution scaffold with new crewmates. He tells [[sengoku|Sengoku]] he used his Warlord’s title to break into Impel Down and free prisoners from its sixth level, criminals so cruel the world erased them. The Marines know them. One is Catarina Devon, the Crescent Moon Hunter, called the most dangerous woman in the world.',
        },
      },
    },
    THE_CREW_FALLS_ON_WHITEBEARD,
    SURVIVORS_OF_LEVEL_SIX,
    {
      episode: 513,
      chapter: 595,
      value: {
        title: {
          it: 'Ancora vestita da prigioniera',
          en: 'Still in prison clothes',
        },
        body: {
          it: 'Su un’isola del Nuovo Mondo, i Pirati di Barbanera aspettano sulla loro zattera, che sta andando a pezzi. Tengono prigioniera [[jewelry-bonney|Jewelry Bonney]] e vogliono darla alla Marina in cambio di una nave da guerra. Devon si lamenta di avere ancora addosso i vestiti della prigione e vuole fermarsi su un’isola con una città. Poi [[van-augur|Van Ooger]] vede chi c’è sulla nave della Marina: l’ammiraglio [[sakazuki|Akainu]]. La ciurma scappa e lascia indietro Bonney.',
          en: 'On an island in the New World, the Blackbeard Pirates wait on their raft, which is falling apart. They hold [[jewelry-bonney|Jewelry Bonney]] prisoner and mean to trade her to the Marines for a warship. Devon complains that she is still in her prison clothes and wants to stop at an island with a town. Then [[van-augur|Augur]] sees who is aboard the Marine ship: Admiral [[sakazuki|Akainu]]. The crew flees and leaves Bonney behind.',
        },
      },
    },
    KILLED_FOR_HIS_POWER,
    {
      episode: 1088,
      chapter: 1059,
      value: {
        title: { it: 'Trasformata in pietra', en: 'Turned to stone' },
        body: {
          it: 'Qualche settimana prima, mentre la Marina attacca Amazon Lily, Devon sbarca sull’isola con [[marshall-d-teach|Teach]] e [[vasco-shot|Vasco Shot]]: Teach vuole il Frutto del Diavolo di [[boa-hancock|Boa Hancock]]. Quando Hancock si mostra, la sua bellezza colpisce pirati e Marine, e lei li trasforma in pietra, Devon e Vasco Shot compresi. Teach afferra Hancock, ma lei lo avverte che se la uccide tutti quelli che ha pietrificato resteranno di pietra. Poi arriva [[silvers-rayleigh|Rayleigh]], che costringe le due parti a lasciare l’isola, e Hancock fa tornare tutti come prima.',
          en: 'Weeks earlier, while the Marines attack Amazon Lily, Devon lands there with [[marshall-d-teach|Teach]] and [[vasco-shot|Vasco Shot]]: Teach wants [[boa-hancock|Boa Hancock]]’s Devil Fruit. When Hancock shows herself, her beauty catches pirates and Marines alike, and she turns them to stone, Devon and Vasco Shot among them. Teach seizes Hancock, but she warns him that if he kills her, everyone she has petrified stays stone. Then [[silvers-rayleigh|Rayleigh]] arrives and makes both sides leave the island, and Hancock turns everyone back.',
        },
      },
    },
    A_TOUCH_FROM_DEVON,
  ],
  'avalo-pizarro': [
    {
      episode: 484,
      chapter: 577,
      value: {
        title: { it: 'Il Re Corrotto', en: 'The Corrupt King' },
        body: {
          it: 'A Marineford, [[marshall-d-teach|Teach]] compare sul patibolo con dei nuovi compagni, liberati dal sesto livello di Impel Down, dove il mondo rinchiude i criminali che preferisce dimenticare. Teach dice a [[sengoku|Sengoku]] di aver usato il suo titolo della Flotta dei Sette solo per entrare nella prigione. I Marine ne riconoscono subito uno e lo chiamano per nome: Avalo Pizarro, il Re Corrotto.',
          en: 'At Marineford, [[marshall-d-teach|Teach]] appears on the execution scaffold with new crewmates, freed from the sixth level of Impel Down, where the world locks away the criminals it would rather forget. Teach tells [[sengoku|Sengoku]] he used his Warlord’s title only to get into the prison. The Marines know one of them at once and call him by his name: Avalo Pizarro, the Corrupt King.',
        },
      },
    },
    THE_CREW_FALLS_ON_WHITEBEARD,
    SURVIVORS_OF_LEVEL_SIX,
    {
      episode: 513,
      chapter: 595,
      value: {
        title: { it: 'Capitan Pizarro', en: 'Captain Pizarro' },
        body: {
          it: 'La zattera dei Pirati di Barbanera sta andando a pezzi, e loro aspettano che la Marina gli dia una nave da guerra in cambio della loro prigioniera, [[jewelry-bonney|Jewelry Bonney]]. Pizarro dice che il problema della nave potrebbe risolverlo lui, e per scherzo chiede a [[marshall-d-teach|Teach]] di farlo capitano. [[laffitte|Lafitte]] gli chiede con calma se ha voglia di morire: loro sono i Pirati di Barbanera.',
          en: 'The Blackbeard Pirates’ raft is falling apart, and they are waiting for the Marines to give them a warship in exchange for their prisoner, [[jewelry-bonney|Jewelry Bonney]]. Pizarro says he could solve the ship problem himself, and jokingly asks [[marshall-d-teach|Teach]] to make him captain. [[laffitte|Laffitte]] calmly asks him whether he wants to die: they are the Blackbeard Pirates.',
        },
      },
    },
    {
      episode: 1113,
      chapter: 1080,
      value: {
        title: { it: 'L’isola parla', en: 'The island speaks' },
        body: {
          it: '[[koby|Kobi]] è evaso dalla sua cella su Hachinosu e corre per la città insieme agli altri prigionieri. Poi è l’isola stessa a parlare: è Pizarro, che si è fuso con lei e sente tutto quello che succede sopra di lei. Dice ai pirati di catturare vivi gli evasi.',
          en: '[[koby|Koby]] has broken out of his cell on Hachinosu and is running through the town with the other prisoners. Then the island itself speaks: it is Pizarro, who has merged with it and feels everything that happens on it. He tells the pirates to catch the escaped prisoners alive.',
        },
      },
    },
    {
      episode: 1122,
      chapter: 1088,
      value: {
        title: { it: 'Una mano di roccia', en: 'A hand of rock' },
        body: {
          it: 'Mentre la nave della Marina si prepara a lasciare Hachinosu, Pizarro fa sorgere dall’isola una mano gigantesca per schiacciarla, deciso a prendersene il merito. [[monkey-d-garp|Garp]] spacca in due con un pugno il grande teschio di pietra dell’isola, e Pizarro sente il colpo nel proprio corpo. Poi [[koby|Kobi]] manda in frantumi la mano con un solo pugno. Pizarro si contorce dal dolore, e la nave riesce ad andarsene.',
          en: 'As the Marine ship gets ready to leave Hachinosu, Pizarro raises a giant hand out of the island to crush it, eager to be the one who gets the credit. [[monkey-d-garp|Garp]] splits the island’s great stone skull in two with a punch, and Pizarro feels the blow in his own body. Then [[koby|Koby]] shatters the hand with a single punch. Pizarro reels from the pain, and the ship gets away.',
        },
      },
    },
    {
      episode: 1156,
      chapter: 1126,
      value: {
        title: { it: 'Teach torna a casa', en: 'Teach comes home' },
        body: {
          it: '[[marshall-d-teach|Teach]] torna a Hachinosu ed è furioso con Pizarro, che in sua assenza si è lasciato scappare [[koby|Kobi]] e [[gecko-moria|Moria]]. Pizarro si scusa più e più volte. Teach si calma quando scopre che [[kuzan|Kuzan]] ha catturato [[monkey-d-garp|Garp]]: una merce di scambio ancora migliore. Poco dopo rientrano [[catarina-devon|Katarina Devon]] e [[van-augur|Van Ooger]], e Pizarro muove l’isola per portare la loro nave all’attracco.',
          en: '[[marshall-d-teach|Teach]] returns to Hachinosu and is furious with Pizarro for letting [[koby|Koby]] and [[gecko-moria|Moria]] escape while he was away. Pizarro apologises over and over. Teach calms down when he learns that [[kuzan|Kuzan]] has caught [[monkey-d-garp|Garp]]: an even better bargaining chip. Soon after, [[catarina-devon|Devon]] and [[van-augur|Augur]] sail back in, and Pizarro moves the island to bring their ship in to dock.',
        },
      },
    },
  ],
  'jozu': [
    {
      episode: 463,
      chapter: 556,
      value: {
        title: {
          it: 'Diamante contro il fendente',
          en: 'Diamond against the slash',
        },
        body: {
          it: 'A Marineford, [[dracule-mihawk|Mihawk]] scaglia contro [[edward-newgate|Barbabianca]], attraverso la baia ghiacciata, il fendente più potente del mondo. Jozu gli si para davanti, trasforma il proprio corpo in diamante e lo ferma. Poi dice alla ciurma di farsi indietro, stacca dal mare ghiacciato un blocco più grande dei giganti della Marina e glielo scaglia contro. L’ammiraglio [[sakazuki|Akainu]] trasforma il pugno in magma e distrugge il ghiaccio prima che arrivi.',
          en: 'At Marineford, [[dracule-mihawk|Mihawk]] sends the strongest slash in the world across the frozen bay at [[edward-newgate|Whitebeard]]. Jozu steps in front of it, turns his body to diamond and stops it. Then he tells his crew to stand back, breaks off a block of ice bigger than the Marines’ giants and hurls it at them. Admiral [[sakazuki|Akainu]] turns his fist to magma and destroys the ice before it lands.',
        },
      },
    },
    {
      episode: 470,
      chapter: 561,
      value: {
        title: {
          it: 'Un pugno di diamante per Crocodile',
          en: 'A diamond fist for Crocodile',
        },
        body: {
          it: '[[crocodile|Crocodile]] si apre la strada fra gli uomini di Barbabianca per arrivare al vecchio in persona. Jozu trasforma il pugno in diamante e lo respinge con un colpo che fa male. Prima che possa darne un secondo, [[donquixote-doflamingo|Do Flamingo]], che gli è saltato sulla schiena, lo blocca e chiede a Crocodile di allearsi con lui. Crocodile rifiuta, e una tempesta della sua sabbia li spazza via tutti e due, Do Flamingo e Jozu insieme, con i Marine e i pirati che hanno intorno.',
          en: '[[crocodile|Crocodile]] cuts through Whitebeard’s men to reach the old man himself. Jozu turns his fist to diamond and drives him back with a blow that hurts. Before he can land a second one, [[donquixote-doflamingo|Doflamingo]], who has jumped onto his back, stops him dead and asks Crocodile to team up. Crocodile refuses, and a storm of his sand blows them both away, Doflamingo and Jozu together, with the Marines and pirates around them.',
        },
      },
    },
    {
      episode: 478,
      chapter: 569,
      value: {
        title: { it: 'Congelato', en: 'Frozen solid' },
        body: {
          it: '[[kuzan|Aokiji]] cerca di imprigionare [[edward-newgate|Barbabianca]] nel ghiaccio, e il vecchio si libera. Prima che l’ammiraglio possa colpire ancora, Jozu lo manda in frantumi. Aokiji si ricompone, e i due si affrontano. Poi la luce di [[borsalino|Kizaru]] trapassa [[marco|Marco]], e Jozu si volta a guardare. Aokiji ne approfitta per congelargli un braccio, e poi tutto il corpo.',
          en: '[[kuzan|Aokiji]] tries to trap [[edward-newgate|Whitebeard]] in ice, and the old man breaks free. Before the admiral can strike again, Jozu shatters him to pieces. Aokiji pulls himself back together, and the two fight. Then [[borsalino|Kizaru]]’s light pierces [[marco|Marco]], and Jozu turns to look. Aokiji takes the moment to freeze his arm, and then the whole of him.',
        },
      },
    },
    TOO_HEAVY,
    TWO_GRAVES,
  ],
  'vista': [
    {
      episode: 462,
      chapter: 561,
      value: {
        title: { it: 'Da sotto la baia', en: 'From under the bay' },
        body: {
          it: 'Quarantatré navi alleate di [[edward-newgate|Barbabianca]] escono dalla nebbia davanti a Marineford, ma la sua non c’è. Poi sbuca da sotto l’acqua in mezzo alla baia, e Vista è sul ponte con gli altri comandanti, due spade alla cintura. Sono venuti per [[portgas-d-ace|Ace]], che aspetta la sua esecuzione sul patibolo.',
          en: 'Forty-three ships of [[edward-newgate|Whitebeard]]’s allies come out of the fog at Marineford, but his own ship is not among them. Then it bursts up from under the water in the middle of the bay, and Vista stands on its deck with the other commanders, two swords at his belt. They have come for [[portgas-d-ace|Ace]], who is waiting on the scaffold for his execution.',
        },
      },
    },
    {
      episode: 470,
      chapter: 561,
      value: {
        title: { it: 'Contro Mihawk', en: 'Against Mihawk' },
        body: {
          it: '[[dracule-mihawk|Mihawk]] continua a colpire [[monkey-d-luffy|Rufy]] da lontano mentre corre verso il patibolo. [[marco|Marco]] manda Vista a trattenere lo spadaccino, e Vista para la lama di Mihawk con le sue due. Mihawk sa chi è. Mentre i due combattono, Rufy si allontana verso [[portgas-d-ace|Ace]], e Mihawk, guardandolo andare, dice che quel ragazzo ha la capacità più pericolosa dei mari.',
          en: '[[dracule-mihawk|Mihawk]] keeps slashing at [[monkey-d-luffy|Luffy]] from a distance as he runs for the scaffold. [[marco|Marco]] sends Vista to hold the swordsman back, and Vista blocks Mihawk’s blade with his own two. Mihawk knows who he is. While they fight, Luffy gets away towards [[portgas-d-ace|Ace]], and Mihawk, watching him go, says that the boy has the most dangerous ability on the sea.',
        },
      },
    },
    {
      episode: 483,
      chapter: 574,
      value: {
        title: {
          it: 'Due fratelli fianco a fianco',
          en: 'Two brothers side by side',
        },
        body: {
          it: '[[portgas-d-ace|Ace]] è libero e combatte fianco a fianco con [[monkey-d-luffy|Rufy]], e Vista ammira l’intesa fra i due fratelli. Più tardi il pugno di magma di [[sakazuki|Akainu]] trapassa Ace. Vista e [[marco|Marco]] colpiscono insieme l’ammiraglio, con attacchi rivestiti di Haki, per tenerlo lontano da Rufy.',
          en: '[[portgas-d-ace|Ace]] is free and fights side by side with [[monkey-d-luffy|Luffy]], and Vista praises how well the two brothers work together. Later [[sakazuki|Akainu]]’s magma fist goes through Ace. Vista and [[marco|Marco]] strike the admiral together, their attacks coated in Haki, to keep him away from Luffy.',
        },
      },
    },
    BETWEEN_AKAINU_AND_LUFFY,
    TWO_GRAVES,
  ],
  'atmos': [
    {
      episode: 465,
      chapter: 556,
      value: {
        title: {
          it: 'Le spade contro i compagni',
          en: 'Swords turned on his crew',
        },
        body: {
          it: 'Un gigante che combatte per [[edward-newgate|Barbabianca]] è stato abbattuto nella baia, e [[donquixote-doflamingo|Do Flamingo]] ci ride sopra. Atomos, il comandante della tredicesima divisione, gli va dritto contro con i suoi uomini. Prima che possa colpire, il suo corpo smette di obbedirgli. Grida ai compagni di stare indietro, troppo tardi: Do Flamingo ha rivolto le spade di Atomos contro di loro, e ride dicendo che è chi sta in cima a decidere che cos’è la giustizia.',
          en: 'A giant fighting for [[edward-newgate|Whitebeard]] has been brought down in the bay, and [[donquixote-doflamingo|Doflamingo]] laughs about it. Atmos, the thirteenth division’s commander, goes straight at him with his men. Before he can strike, his body stops obeying him. He shouts at his crewmates to stay back, too late: Doflamingo has turned Atmos’s swords on them, and laughs that whoever comes out on top decides what justice is.',
        },
      },
    },
    BETWEEN_AKAINU_AND_LUFFY,
    TWO_GRAVES,
  ],
  'blenheim': [
    TOO_HEAVY,
    {
      episode: 483,
      chapter: 574,
      value: {
        title: { it: 'Con Jozu sulle spalle', en: 'With Jozu on his back' },
        body: {
          it: '[[portgas-d-ace|Ace]] è stato liberato, e i Pirati di Barbabianca ripiegano verso le navi mentre [[edward-newgate|Barbabianca]] tiene a bada la Marina. Blenheim porta [[jozu|Jozu]], congelato e legato alla sua schiena. Lungo la strada si volta e vede il pugno di magma di [[sakazuki|Akainu]] trapassare Ace, e [[monkey-d-luffy|Rufy]] che afferra il fratello mentre cade.',
          en: '[[portgas-d-ace|Ace]] has been freed, and the Whitebeard Pirates are pulling back towards their ships while [[edward-newgate|Whitebeard]] holds off the Marines. Blenheim carries the frozen [[jozu|Jozu]], tied to his back. On the way he turns and sees [[sakazuki|Akainu]]’s magma fist go through Ace, and [[monkey-d-luffy|Luffy]] catch his brother as he falls.',
        },
      },
    },
    BETWEEN_AKAINU_AND_LUFFY,
    TWO_GRAVES,
  ],
  'squard': [
    {
      episode: 462,
      chapter: 558,
      value: {
        title: { it: 'Nella baia ghiacciata', en: 'Into the frozen bay' },
        body: {
          it: 'La nave di Squardo è una delle quarantatré che rispondono alla chiamata di [[edward-newgate|Barbabianca]] e arrivano a Marineford per salvare [[portgas-d-ace|Ace]]. I loro capitani sono fra i più temuti del Nuovo Mondo, e Squardo, il Ragno di Mare, è uno di loro. Quando [[kuzan|Aokiji]] congela la baia e la battaglia scoppia sul ghiaccio, Squardo manda all’attacco i suoi uomini.',
          en: 'Squard’s ship is one of the forty-three that answer [[edward-newgate|Whitebeard]]’s call and sail to Marineford to save [[portgas-d-ace|Ace]]. Their captains are among the most feared in the New World, and Squard, the Maelstrom Spider, is one of them. When [[kuzan|Aokiji]] freezes the bay and the battle breaks out on the ice, Squard sends his men to charge.',
        },
      },
    },
    {
      episode: 471,
      chapter: 562,
      value: {
        title: { it: 'Una spada nel vecchio', en: 'A sword in the old man' },
        body: {
          it: 'Nel pieno della battaglia [[edward-newgate|Barbabianca]] cerca di mettersi in contatto con Squardo e non ci riesce: la sua ciurma dice che è sparito. Poi Squardo compare a bordo della nave di Barbabianca e si scusa per non esserci stato quando serviva. Barbabianca dice che adesso scenderà a combattere anche lui. Squardo lo trafigge con la spada.',
          en: 'In the middle of the battle, [[edward-newgate|Whitebeard]] tries to reach Squard and cannot: his crew says he has disappeared. Then Squard turns up aboard Whitebeard’s ship and apologises for not being there when he was needed. Whitebeard says he will join the fight himself. Squard drives his sword through him.',
        },
      },
    },
    {
      episode: 472,
      chapter: 563,
      value: {
        title: { it: 'Un figlio sciocco', en: 'A foolish son' },
        body: {
          it: '[[marco|Marco]] butta a terra Squardo e vuole sapere perché. Squardo grida che Barbabianca ha venduto i suoi alleati: ha fatto un patto con la Marina per salvare [[portgas-d-ace|Ace]] e la sua ciurma. E Ace è il figlio di [[gold-roger|Roger]], l’uomo che ha ucciso fino all’ultimo i compagni della prima ciurma di Squardo. [[edward-newgate|Barbabianca]] lo chiama figlio sciocco, gli dice che gli vuole bene lo stesso e lo abbraccia. Gli chiede chi lo ha messo contro di lui, e Squardo fa il nome di [[sakazuki|Akainu]], che gli ha promesso di risparmiare gli alleati se avesse ucciso Barbabianca. Poi Barbabianca spacca i due muri di ghiaccio che chiudono la baia e apre una via di fuga. Squardo resta in ginocchio, in lacrime.',
          en: '[[marco|Marco]] knocks Squard down and demands to know why. Squard shouts that Whitebeard has sold out his allies: he struck a deal with the Marines to save [[portgas-d-ace|Ace]] and his own crew. And Ace is the son of [[gold-roger|Roger]], the man who killed Squard’s first crew to the last man. [[edward-newgate|Whitebeard]] calls him a foolish son, says he loves him anyway, and hugs him. He asks who turned Squard against him, and Squard names [[sakazuki|Akainu]], who promised that the allies would be spared if he killed Whitebeard. Then Whitebeard cracks the two walls of ice that hem in the bay, opening an escape route. Squard is left on his knees, in tears.',
        },
      },
    },
    {
      episode: 481,
      chapter: 572,
      value: {
        title: { it: 'Per rimediare', en: 'To make amends' },
        body: {
          it: '[[marco|Marco]] ha detto a Squardo che piangere non rimedia a niente. Adesso Squardo lancia una nave a pale nella piazza di Marineford con la sua ciurma, i Pirati del Ragno di Mare, pronto a trattenere la Marina mentre gli altri fuggono: non ha altro modo per perdonarsi. [[edward-newgate|Barbabianca]] ferma la nave con una mano. Non lascerà che un suo figlio butti via la vita. Poi ordina a tutta la ciurma di ritirarsi.',
          en: '[[marco|Marco]] has told Squard that crying will not set anything right. Now Squard drives a paddle ship into the Marineford plaza with his crew, the Maelstrom Spider Pirates, ready to hold the Marines off while the others escape: he cannot forgive himself any other way. [[edward-newgate|Whitebeard]] stops the ship with one hand. He will not let a son of his throw his life away. Then he orders the whole crew to retreat.',
        },
      },
    },
  ],
  'lacroix': [
    {
      episode: 464,
      chapter: 555,
      value: {
        title: { it: 'Alzare gli occhi', en: 'Looking up' },
        body: {
          it: 'Lacroix è di guardia davanti al patibolo di Marineford insieme agli altri giganti della Marina. Poi un gigante più alto di tutti loro si lancia nella baia, e Lacroix ammette che è la prima volta in vita sua che deve alzare gli occhi per guardare qualcuno. È il primo ad attaccarlo, e la sua sciabola va in pezzi contro la lama dell’altro.',
          en: 'Lacroix stands guard before the Marineford scaffold with the other giants of the Marines. Then a giant taller than any of them charges into the bay, and Lacroix admits that this is the first time he has ever had to look up at someone. He is the first to go at him, and his sabre shatters against the other giant’s blade.',
        },
      },
    },
    {
      episode: 489,
      chapter: 580,
      value: {
        title: { it: 'Di nuovo in piedi', en: 'Back on his feet' },
        body: {
          it: '[[portgas-d-ace|Ace]] e [[edward-newgate|Barbabianca]] sono morti, e a Marineford si continua a combattere finché non arriva [[shanks|Shanks]] a chiedere che si smetta. [[marshall-d-teach|Teach]] e la sua ciurma se ne vanno piuttosto che affrontarlo, e [[sengoku|Sengoku]] dichiara finita la guerra. Lacroix, battuto all’inizio della battaglia da [[little-oars-jr|Ozu Junior]], viene aiutato a rimettersi in piedi dagli altri giganti della Marina.',
          en: '[[portgas-d-ace|Ace]] and [[edward-newgate|Whitebeard]] are dead, and the fighting at Marineford goes on until [[shanks|Shanks]] arrives and demands that it stop. [[marshall-d-teach|Teach]] and his crew leave rather than fight him, and [[sengoku|Sengoku]] declares the war over. Lacroix, beaten early in the battle by [[little-oars-jr|Little Oars Jr.]], is helped to his feet by the other giants of the Marines.',
        },
      },
    },
  ],
  'tsuru': [
    {
      episode: 461,
      chapter: 556,
      value: {
        title: { it: 'Non è colpa sua', en: 'Not his fault' },
        body: {
          it: 'Al quartier generale della Marina, prima dell’esecuzione di [[portgas-d-ace|Ace]], Tsuru dice a [[monkey-d-garp|Garp]] che non è colpa sua, e lui taglia corto. Poi dalla nebbia escono quarantatré navi pirata, le alleate di [[edward-newgate|Barbabianca]], ma di lui non c’è traccia. Tsuru si chiede se non abbiano sbagliato schieramento. Un attimo dopo la sua nave sbuca da sotto l’acqua in mezzo alla baia.',
          en: 'At Marine headquarters, before [[portgas-d-ace|Ace]]’s execution, Tsuru tells [[monkey-d-garp|Garp]] it is not his fault, and he brushes it off. Then forty-three pirate ships come out of the fog, the allies of [[edward-newgate|Whitebeard]], but there is no sign of him. Tsuru wonders whether they have got the lineup wrong. Moments later his ship bursts up from under the water in the middle of the bay.',
        },
      },
    },
    {
      episode: 465,
      chapter: 556,
      value: {
        title: { it: 'Nessun posto sicuro', en: 'No safe place' },
        body: {
          it: 'Quando la battaglia comincia, i Marine dicono a Tsuru che può restare indietro, e lei risponde che non esiste un posto sicuro, per quanto indietro si vada. Più tardi, quando dei pirati la attaccano nella baia, se ne sbarazza con il suo potere. Poi [[sengoku|Sengoku]] la chiama: è il momento di mettere in atto il suo piano.',
          en: 'As the battle begins, the Marines tell Tsuru she can stay back, and she answers that there is no safe place, however far back she goes. Later, when pirates come at her in the bay, she deals with them with her power. Then [[sengoku|Sengoku]] calls her: it is time to put his plan into action.',
        },
      },
    },
    {
      episode: 706,
      chapter: 767,
      value: {
        title: {
          it: 'La caccia nel North Blue',
          en: 'The chase in the North Blue',
        },
        body: {
          it: 'Tredici anni fa, nel North Blue, Tsuru dà la caccia alla ciurma di [[donquixote-doflamingo|Do Flamingo]]. Seguendo una soffiata, aspetta con le sue navi a Swallow Island, dove la ciurma dovrebbe arrivare, e dice ai suoi uomini di non abbassare la guardia. Poi la nave di vedetta che ha lasciato a Minion Island le segnala un incendio in un covo dell’isola, e lei le ordina di sorvegliare la costa senza farsi scoprire. Quando la ciurma di Do Flamingo si allontana da Minion Island, le sue navi da guerra aprono il fuoco, e i pirati fuggono.',
          en: 'Thirteen years ago, in the North Blue, Tsuru is after [[donquixote-doflamingo|Doflamingo]]’s crew. Acting on a tip, she waits with her ships at Swallow Island, where the crew is expected, and tells her men not to drop their guard. Then the lookout ship she left at Minion Island reports a fire at a hideout there, and she orders it to watch the coast without being seen. As Doflamingo’s crew sails away from Minion Island, her warships open fire on them, and the pirates flee.',
        },
      },
    },
    THE_DIE,
    {
      episode: 746,
      chapter: 801,
      value: {
        title: { it: 'Nella cella', en: 'In the brig' },
        body: {
          it: 'Un convoglio della Marina porta in prigione [[donquixote-doflamingo|Do Flamingo]] sconfitto. Sottocoperta, in catene nella sua cella, lui dice a Tsuru che [[issho|Fujitora]] avrebbe dovuto collaborare con lui. Tsuru gli dice di accettare la sconfitta, e gli chiede che cosa ne verrà fuori. Do Flamingo risponde che adesso in molti combatteranno per dominare i mari, e che i Nobili Mondiali di Mary Geoise verranno trascinati giù.',
          en: 'A Marine convoy carries the defeated [[donquixote-doflamingo|Doflamingo]] to prison. Below deck, chained in his cell, he tells Tsuru that [[issho|Fujitora]] should have worked with him. Tsuru tells him to accept that he lost, and asks what will come of it. Doflamingo answers that now many will fight to rule the seas, and that the World Nobles of Mary Geoise will be dragged down.',
        },
      },
    },
    FOR_A_BOUNTY,
  ],
  'kong': [
    {
      episode: 511,
      chapter: 594,
      value: {
        title: { it: 'Due dimissioni', en: 'Two resignations' },
        body: {
          it: 'Tre settimane dopo la guerra, il grand’ammiraglio [[sengoku|Sengoku]] si presenta da Kong, comandante in capo del Governo Mondiale, per dimettersi. [[monkey-d-garp|Garp]] lo ha già fatto. Kong è deluso di perderli tutti e due, due uomini che servono dai tempi di [[gold-roger|Roger]], ma li lascia andare a patto che nomi e gradi restino negli archivi: alla Marina servono ancora per formare le nuove leve. Sengoku propone l’ammiraglio [[kuzan|Aokiji]] come suo successore.',
          en: 'Three weeks after the war, Fleet Admiral [[sengoku|Sengoku]] goes to Kong, the World Government’s commander-in-chief, to resign. [[monkey-d-garp|Garp]] has already done the same. Kong is disappointed to lose both of them, two men who have served since [[gold-roger|Roger]]’s day, but he lets them go on condition that their names and ranks stay on the records: the Marines still need them to train the next generation. Sengoku recommends Admiral [[kuzan|Aokiji]] to succeed him.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
