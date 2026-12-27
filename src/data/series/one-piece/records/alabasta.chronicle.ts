import type { Dated, Story, Timeline } from '~/data/types'

import {
  OFF_THE_SUNNY,
  OUT_OF_THE_CAGE,
  OUT_OF_THE_CELL,
  PH_CAGE,
  TB_COFFIN,
  TB_OUT_OF_THE_COFFIN,
} from './east-blue.chronicle'

/**
 * Shaka tells Robin who saved Ohara’s books: Robin, Saul (#1999). Neither is
 * linked, as a story never links its own page.
 */
export const THE_BOOKS_OF_OHARA = {
  episode: 1097,
  chapter: 1066,
  value: {
    title: { it: 'I libri di Ohara', en: 'The books of Ohara' },
    body: {
      it: '[[shaka|Shaka]] racconta a Robin che dopo la distruzione di Ohara un gruppo di giganti recuperò dal lago i libri degli studiosi e li portò a Erbaf, dove più tardi il dottor [[vegapunk|Vegapunk]] andò a leggerli. Robin capisce che a guidare i giganti era Sauro, che da bambina la aiutò a fuggire dal Buster Call, e che è sopravvissuto a Ohara.',
      en: '[[shaka|Shaka]] tells Robin that after the destruction of Ohara a group of giants recovered the scholars’ books from the lake and took them to Elbaph, where Dr. [[vegapunk|Vegapunk]] later went to read them. Robin understands that the one who led the giants is Saul, who helped her escape the Buster Call as a child, and that he survived Ohara.',
    },
  },
} satisfies Dated<Story>

/**
 * The dated stories for characters introduced in this saga. Each entry is
 * filed at the first episode by whose end its full account is known.
 */
export const alabastaChronicles = {
  'tony-tony-chopper': [
    {
      episode: 83,
      value: {
        title: {
          it: 'Una renna alla porta del castello',
          en: 'A reindeer at the castle door',
        },
        body: {
          it: '[[monkey-d-luffy|Rufy]] arriva in cima alla montagna di Drum con [[nami|Nami]] febbricitante sulla schiena e [[sanji|Sanji]] quasi privo di sensi, dopo aver scalato la parete a mani nude nel gelo. Davanti al castello le forze lo abbandonano, e a raccoglierlo è una renna dal naso blu che cammina su due zampe e porta un cappello rosa. Appena si accorge di essere stata vista, la creatura si nasconde dietro un muro, dal lato sbagliato, con metà del corpo in vista. Si chiama Chopper, parla, e assiste la dottoressa [[kureha|Kureha]]: prepara le medicine, controlla i malati e scappa appena qualcuno gli rivolge la parola. È lui a trascinare dentro i tre viaggiatori mezzi congelati.',
          en: '[[monkey-d-luffy|Luffy]] reaches the top of the Drum mountain with a feverish [[nami|Nami]] on his back and [[sanji|Sanji]] barely conscious, after climbing the cliff bare-handed in the cold. At the castle gate his strength gives out, and the one who catches him is a blue-nosed reindeer that walks on two legs and wears a pink hat. The moment he realises he has been seen, the creature hides behind a wall, on the wrong side, half his body showing. His name is Chopper; he talks, and he assists doctor [[kureha|Kureha]], preparing medicines and checking on the patients, and he runs the moment anyone speaks to him. He is the one who drags the three half-frozen travellers inside.',
        },
      },
    },
    {
      episode: 86,
      value: {
        title: { it: 'La bandiera di Hirurukù', en: 'Hiluluk’s flag' },
        body: {
          it: '[[kureha|Kureha]] racconta da dove viene la renna. Cacciato dal branco per il naso blu e preso a fucilate dagli uomini perché parlava, Chopper è stato raccolto da [[hiluluk|Hirurukù]], un ciarlatano con la bandiera dei pirati cucita sulla giacca, che gli ha dato un nome e un tetto. Quando Hirurukù si ammala, Chopper attraversa la montagna per portargli un fungo che nel libro di medicina ha il teschio dei pirati: lo prende per il segno di una cura, ed è veleno. Hirurukù lo mangia sorridendo. Poi risponde alla chiamata di [[wapol|Wapol]], scopre che è una trappola e sceglie di finire con le sue mani, gridando che un uomo muore solo quando viene dimenticato.',
          en: '[[kureha|Kureha]] tells where the reindeer comes from. Driven out by his herd over the blue nose and shot at by men because he talked, Chopper was taken in by [[hiluluk|Hiluluk]], a quack with a pirate flag stitched to his coat, who gave him a name and a roof. When Hiluluk falls ill, Chopper crosses the mountain to bring him a mushroom that carries a skull and crossbones in the medical book: he takes it for the sign of a cure, and it is poison. Hiluluk eats it smiling. Then he answers [[wapol|Wapol]]’s summons, finds out it is a trap and chooses to end things with his own hands, shouting that a man dies only when he is forgotten.',
        },
      },
    },
    {
      episode: 88,
      chapter: 149,
      value: {
        title: { it: 'Sette forme, da solo', en: 'Seven forms, alone' },
        body: {
          it: "Con la bandiera di [[hiluluk|Hirurukù]] piantata sulla torre e [[wapol|Wapol]] in fuga, [[monkey-d-luffy|Rufy]] lascia Chessmarimo a Chopper da solo e gli chiede se può cavarsela; Chopper risponde che sarà uno scherzo. Ingoia una Rumble Ball e passa in rassegna le sue sette forme una dopo l'altra: Guard Point per spezzare due martelli, Brain Point per leggere lo scontro e trovare l'unico varco nella guardia dell'avversario, Arm Point per sferrare il colpo che chiude tutto. È la prima volta che qualcuno lo vede combattere così, e persino Rufy resta a fissarlo, stupito da cosa sappia fare davvero quella renna.",
          en: 'With [[hiluluk|Hiluluk]]’s flag planted on the tower and [[wapol|Wapol]] fleeing, [[monkey-d-luffy|Luffy]] leaves Chessmarimo to Chopper alone and asks if he can handle it; Chopper says it will be easy. He swallows a Rumble Ball and cycles through his seven forms one by one: Guard Point to shatter a pair of hammers, Brain Point to read the fight and find the one gap in his opponent’s guard, Arm Point to land the blow that ends it. It is the first time anyone has watched him fight like this, and even Luffy stares, amazed at what the reindeer can actually do.',
        },
      },
    },
    {
      episode: 91,
      chapter: 154,
      value: {
        title: { it: 'Ciliegi nella neve', en: 'Cherry blossoms in the snow' },
        body: {
          it: '[[wapol|Wapol]] spara alla bandiera di [[hiluluk|Hirurukù]] e [[monkey-d-luffy|Rufy]] la difende senza sapere di chi sia, poi scaccia il re dal suo stesso regno. Quando Rufy gli chiede di venire con lui, Chopper risponde che è una renna, un mostro, e che non può; Rufy gli urla di stare zitto e di salire a bordo. Chopper annuncia la sua decisione a [[kureha|Kureha]], che lo insegue per il castello lanciando coltelli e poi lo lascia andare. Mentre la slitta scende verso il villaggio, Kureha spara nel cielo la polvere rosa del dottore: sopra la neve fioriscono ciliegi enormi, e Chopper piange. Poi è a bordo della Going Merry, il nuovo medico della ciurma.',
          en: '[[wapol|Wapol]] fires at [[hiluluk|Hiluluk]]’s flag and [[monkey-d-luffy|Luffy]] defends it without knowing whose it is, then knocks the king out of his own country. When Luffy asks him to come along, Chopper answers that he is a reindeer, a monster, and cannot; Luffy yells at him to shut up and get on board. Chopper announces his decision to [[kureha|Kureha]], who chases him through the castle throwing knives and then lets him go. As the sled runs down towards the village, Kureha fires the doctor’s pink powder into the sky: over the snow, enormous cherry trees bloom, and Chopper cries. Then he is aboard the Going Merry, the crew’s new doctor.',
        },
      },
    },
    {
      episode: 162,
      chapter: 248,
      value: {
        title: {
          it: 'Il fischietto sulla Going Merry',
          en: 'The whistle on the Going Merry',
        },
        body: {
          it: 'Chopper è solo sulla Going Merry quando un sacerdote arriva per ucciderlo. Suona il fischietto che gli ha dato [[gan-fall|Gan Foll]]. Il sacerdote incendia la nave con la lancia e dice a Chopper che deve pagare perché gli altri hanno lasciato l’altare. Prima che il sacerdote possa colpire di nuovo, Gan Foll arriva e affronta l’aggressore.',
          en: 'Chopper is alone on the Going Merry when a priest comes to kill him. He blows the whistle [[gan-fall|Gan Fall]] gave him. The priest sets the ship alight with his lance and tells Chopper he must pay for the others leaving the altar. Before the priest can strike again, Gan Fall arrives and takes on the attacker himself.',
        },
      },
    },
    {
      episode: 172,
      value: {
        title: {
          it: 'Solo contro due sacerdoti',
          en: 'Alone against two priests',
        },
        body: {
          it: "Lasciato solo a guardia della Going Merry, Chopper viene assalito da [[shura|Shura]], uno dei sacerdoti di [[enel|Enel]], che dà fuoco alla nave con la sua lancia prima che arrivi [[gan-fall|Gan Foll]] a incassare i colpi al posto suo. Giorni dopo, separato dagli altri da un pitone gigante, Chopper finisce da solo nell'Ordalia della Palude e trova ad aspettarlo [[gedatsu|Gedatsu]]. Convinto di essere finalmente senza aiuto, si getta nello scontro con tutto quello che ha e manda il sacerdote a precipitare giù dal cielo, verso il mare sottostante.",
          en: 'Left alone to guard the Going Merry, Chopper is ambushed by [[shura|Shura]], one of [[enel|Enel]]’s priests, who sets the ship on fire with a spear before [[gan-fall|Gan Fall]] arrives and takes the beating meant for him. Days later, cut off from the others by a giant python, Chopper stumbles onto the Ordeal of Swamp and finds [[gedatsu|Gedatsu]] waiting there instead. Certain he is finally on his own, he fights back with everything he has and sends the priest plunging out of the sky, down toward the sea below.',
        },
      },
    },
    {
      episode: 293,
      value: {
        title: { it: 'La terza Rumble Ball', en: 'The third Rumble Ball' },
        body: {
          it: 'A Enies Lobby, per riprendersi [[nico-robin|Robin]], Chopper affronta [[kumadori|Kumadori]] del CP9, un uomo con i capelli che si muovono da soli e un bastone che gli passa attraverso il corpo. La sua Rumble Ball dura tre minuti e non basta: ne mangia una seconda e perde il controllo delle trasformazioni, che cambiano da sole. Ferito e inchiodato a terra, ne ingoia una terza, quella che aveva promesso a [[kureha|Kureha]] di non prendere mai più. Il suo corpo cresce fino al soffitto, diventa una bestia enorme dagli occhi vuoti che sfonda le pareti della torre, batte Kumadori e lo scaglia giù nella piazza. Ma il mostro non riconosce nessuno e non sa fermarsi.',
          en: 'At Enies Lobby, to take [[nico-robin|Robin]] back, Chopper faces [[kumadori|Kumadori]] of CP9, a man whose hair moves on its own and whose staff goes straight through his body. His Rumble Ball lasts three minutes and it is not enough: he eats a second one and loses control of his transformations, which shift by themselves. Wounded and pinned to the floor, he swallows a third, the one he had promised [[kureha|Kureha]] never to take again. His body grows to the ceiling and becomes a huge blank-eyed beast that smashes through the tower walls, beats Kumadori and hurls him down into the square. But the monster recognises nobody and cannot stop.',
        },
      },
    },
    {
      episode: 320,
      value: {
        title: { it: 'Cinquanta berry', en: 'Fifty berries' },
        body: {
          it: 'A Enies Lobby ha ingoiato tre Rumble Ball per battere un agente del CP9, e ora il Governo Mondiale risponde. [[zambai|Zanbai]] e la Franky Family portano i nuovi avvisi di taglia: [[monkey-d-luffy|Rufy]] sale a trecento milioni e ogni membro della ciurma ha un prezzo, perfino Sogeking, il cecchino mascherato, trenta milioni. Chopper cerca il suo. Il soprannome è Amante dello zucchero filato, la cifra è cinquanta berry: i Marine lo hanno preso per l’animale domestico della ciurma. Mentre Rufy festeggia la taglia triplicata, Chopper è sconvolto.',
          en: 'At Enies Lobby he swallowed three Rumble Balls to beat a CP9 agent, and now the World Government gives its answer. [[zambai|Zambai]] and the Franky Family bring the new wanted posters: [[monkey-d-luffy|Luffy]] rises to three hundred million and every member of the crew has a price, even Sogeking, the masked sniper, at thirty million. Chopper looks for his own. The epithet is Cotton Candy Lover, the figure is fifty berries: the Marines have taken him for the crew’s pet. While Luffy celebrates his tripled bounty, Chopper is devastated.',
        },
      },
    },
    TB_COFFIN,
    TB_OUT_OF_THE_COFFIN,
    {
      episode: 363,
      chapter: 468,
      value: {
        title: { it: 'Quella non è medicina', en: 'That is not medicine' },
        body: {
          it: 'Nel laboratorio del dottor [[hogback|Hogback]], Chopper lo ascolta raccontare perché resuscita i morti: dice che è per lenire il cuore di chi ha perso qualcuno. Chopper, che lo ammira come medico, si offre persino di aiutarlo. Ma quando vede come tratta [[victoria-cindry|Cindry]], la cameriera zombie che ha resuscitato solo per tenerla con sé dopo che lei in vita lo aveva rifiutato, capisce la verità: quei corpi si muovono, ma non sono vivi, e Hogback lo sa. Gli dice che non può più lasciarlo continuare a rovinare vite per costruire cadaveri felici, e la sua rabbia da medico esplode tutta insieme.',
          en: 'In Dr. [[hogback|Hogback]]’s laboratory, Chopper listens to him explain why he resurrects the dead: he says it is to ease the hearts of those who have lost someone. Chopper, who admires him as a doctor, even offers to help him with his research. But when he sees how he treats [[victoria-cindry|Cindry]], the zombie maid he brought back only to keep her close after she rejected him in life, he understands the truth: those bodies move, but they are not alive, and Hogback knows it. He tells him he cannot let him keep ruining lives to build happy corpses, and all his anger as a doctor comes out at once.',
        },
      },
    },
    {
      episode: 404,
      value: {
        title: {
          it: 'Tre Rumble Ball in una volta sola',
          en: 'Three Rumble Balls at once',
        },
        body: {
          it: "A Sabaody la ciurma si sfalda sotto la luce di [[borsalino|Kizaru]] e i pugni di [[sentomaru|Sentomaru]]: [[roronoa-zoro|Zoro]] è a terra e [[monkey-d-luffy|Rufy]] è inchiodato al suolo. Chopper ha già bruciato una Rumble Ball contro i marine della casa d'aste e una seconda contro un Pacifista: non gli resta che quella che aveva giurato di non prendere mai due volte, e la ingoia sopra le altre due. La bestia che si alza non riconosce nessuno e non ubbidisce a ordini: si scaglia su Sentomaru senza mira né freni, pericolosa per la sua ciurma quanto per il nemico, finché non compare [[bartholomew-kuma|Orso Bartholomew]] e lo scontro smette di contare qualcosa.",
          en: "At Sabaody the crew comes apart under [[borsalino|Kizaru]]'s light and [[sentomaru|Sentomaru]]'s fists: [[roronoa-zoro|Zoro]] lies broken and [[monkey-d-luffy|Luffy]] is pinned to the ground. Chopper has already burned through one Rumble Ball against the Marines at the auction house and another against a Pacifista, and there is nothing left to try but the one he swore never to use twice: he swallows a third on top of the other two. The beast that rises knows no one and takes no orders; it hurls itself at Sentomaru with no aim and no brakes, as dangerous to its own crew as to the enemy, until [[bartholomew-kuma|Kuma]] appears and the fight stops mattering.",
        },
      },
    },
    {
      episode: 512,
      value: {
        title: {
          it: 'Il messaggio sull’isola degli uccelli',
          en: 'The message on the island of birds',
        },
        body: {
          it: 'A Sabaody [[bartholomew-kuma|Orso Bartholomew]] ha fatto sparire la ciurma un membro alla volta, e Chopper si è risvegliato nel regno di Torino, nel South Blue: uccelli giganti lo usano come giocattolo e gli abitanti dell’isola vogliono cucinarlo. Passano settimane senza notizie. Poi arriva il giornale: [[monkey-d-luffy|Rufy]] ha perso il fratello [[portgas-d-ace|Ace]] nella grande guerra di Marineford, ed è tornato là da solo, a suonare una campana sedici volte e a pregare davanti ai giornalisti. Chopper guarda la fotografia e legge il messaggio nascosto sul braccio del capitano. In groppa a uno degli uccelli giganti, grida verso il mare che ha capito.',
          en: 'At Sabaody [[bartholomew-kuma|Bartholomew Kuma]] made the crew vanish one member at a time, and Chopper woke up in the Torino Kingdom, in the South Blue: giant birds use him as a toy and the islanders want to cook him. Weeks pass without news. Then the newspaper arrives: [[monkey-d-luffy|Luffy]] has lost his brother [[portgas-d-ace|Ace]] in the great war at Marineford, and has gone back there alone to ring a bell sixteen times and pray in front of the reporters. Chopper studies the photograph and reads the message hidden on his captain’s arm. Riding one of the giant birds, he shouts out to the sea that he has understood.',
        },
      },
    },
    {
      episode: 524,
      value: {
        title: {
          it: 'Il Guard Point ferma un kraken',
          en: 'Guard Point stops a kraken',
        },
        body: {
          it: "Diretta verso l'Isola degli Uomini-Pesce, la Thousand Sunny finisce nella morsa di un kraken gigantesco che le si avventa contro con i tentacoli. [[franky|Franky]] spara con i suoi nuovi lanciarazzi e [[nico-robin|Robin]] fa spuntare una mano enorme che ferma un macigno diretto sullo scafo. Chopper non ha bisogno della Rumble Ball: si trasforma nel suo nuovo Guard Point, una corazza di muscoli e pelliccia, e incassa un colpo che avrebbe spaccato in due la nave. [[monkey-d-luffy|Rufy]], [[roronoa-zoro|Zoro]] e [[sanji|Sanji]] si preparano a finire il mostro mentre il resto della ciurma tiene.",
          en: 'Heading for Fish-Man Island, the Thousand Sunny gets caught in the grip of a giant kraken lashing out with its tentacles. [[franky|Franky]] fires his new rocket launchers and [[nico-robin|Robin]] grows an enormous hand that stops a boulder aimed at the hull. Chopper needs no Rumble Ball this time: he shifts into his new Guard Point, a wall of muscle and fur, and takes a blow that would have split the ship in two. [[monkey-d-luffy|Luffy]], [[roronoa-zoro|Zoro]] and [[sanji|Sanji]] get ready to finish the monster while the rest of the crew holds on.',
        },
      },
    },
    {
      episode: 566,
      value: {
        title: {
          it: 'Tre minuti di Monster Point contro Sbam',
          en: 'Three minutes of Monster Point against Dosun',
        },
        body: {
          it: 'Contro [[dosun|Sbam]], il colosso che sfascia un palazzo con un colpo di martello, Chopper ingoia una sola Rumble Ball e si lascia diventare Monster Point, la forma che un tempo lo trasformava in una bestia cieca. Questa volta resta se stesso: risponde a [[usopp|Usop]], che lo guarda a bocca aperta, si imbarazza per i complimenti e conta i minuti che gli restano, tre soli, prima di tornare piccolo. Sbam lo sfida ancora convinto di poterlo scaraventare in mare, ma il colpo che segue gli spacca il martello in mano e lo stende a terra in un solo istante.',
          en: 'Against [[dosun|Dosun]], a colossus who can flatten a building with one swing of his hammer, Chopper swallows a single Rumble Ball and lets himself become Monster Point, the form that once turned him into a blind beast. This time he stays himself: he answers [[usopp|Usopp]], who watches him open-mouthed, gets embarrassed at the compliments and counts down the minutes he has left, three only, before shrinking back. Dosun charges again, sure he can still knock him into the sea, but the blow that follows shatters the hammer in his hands and drops him in a single instant.',
        },
      },
    },
    OFF_THE_SUNNY,
    OUT_OF_THE_CELL,
    {
      episode: 622,
      value: {
        title: {
          it: 'La caramella e la bambina',
          en: 'The candy and the girl',
        },
        body: {
          it: 'I bambini dell’isola non mangiavano caramelle ma una droga, e quando gliela tolgono inseguono urlando quel che ne resta. [[mocha|Mocia]] scappa con tutta la scorta e, messa alle strette, se la ingoia tutta lei perché nessun altro possa. Chopper resta a dover scegliere fra sedare gli altri e salvare lei, finché [[sanji|Sanji]] e i marine non arrivano e mettono giù i bambini al posto suo. Raggiunge Mocia mentre crolla sputando sangue e la tiene in vita. Poi [[trafalgar-law|Law]] toglie la droga dal corpo di ognuno di loro, e Mocia è l’ultima a svegliarsi.',
          en: 'The children on the island were not eating sweets but a drug, and when it is taken away they chase the last of it screaming. [[mocha|Mocha]] runs with the whole batch and, cornered, swallows all of it herself so that none of them can. Chopper is left choosing between sedating the rest and saving her, until [[sanji|Sanji]] and the marines arrive and put the children down for him. He reaches Mocha as she goes down coughing blood and keeps her breathing. Afterwards [[trafalgar-law|Law]] takes the drug out of every one of them, and Mocha is the last to wake.',
        },
      },
    },
    {
      episode: 797,
      chapter: 836,
      value: {
        title: { it: 'Dentro lo specchio', en: 'Inside the mirror' },
        body: {
          it: 'Nella Foresta della Seduzione [[charlotte-brulee|Brulee]] fa tornare animali le copie che ha fatto della ciurma. Quelli veri, Chopper e [[carrot|Carrot]], sono suoi prigionieri, e li mostra a [[monkey-d-luffy|Rufy]] chiusi in uno specchio. Poi lo lascia cadere dall’alto e lo specchio va in pezzi. I due non si sono fatti niente e parlano ancora con Rufy, ma restano dall’altra parte.',
          en: 'In the Seducing Woods [[charlotte-brulee|Brûlée]] turns the copies she has made of the crew back into animals. The real Chopper and [[carrot|Carrot]] are her prisoners, and she shows them to [[monkey-d-luffy|Luffy]] shut inside a mirror. Then she drops it from high up and the mirror shatters. The two are unhurt and still talk to Luffy, but they stay on the other side.',
        },
      },
    },
    {
      episode: 815,
      chapter: 849,
      value: {
        event: 'prisoners-in-the-mirro-world',
        title: {
          it: 'Prigionieri nel Mirro-World',
          en: 'Prisoners in the Mirro-World',
        },
        body: {
          it: 'Nella casa di [[charlotte-brulee|Brulee]], nel Mirro-World, Chopper è in catene mentre tutti aspettano di mangiare [[carrot|Carrot]] in una zuppa. Ma quella appesa sopra la pentola bollente è una rana: la vera Carrot salta giù dalla soffitta e rovescia la pentola addosso a Brulee. Nella confusione Chopper torna piccolo, scivola fuori dalle catene, mangia una Rumble Ball e diventa Monster Point. Afferra un coccodrillo e lo sbatte sulla schiena. L’ultimo rimasto corre ad avvisare [[charlotte-linlin|Big Mom]], ma Carrot gli copre gli occhi e lui si schianta. Liberi tutti e due, si preparano a cercare i compagni attraverso gli specchi.',
          en: 'In [[charlotte-brulee|Brûlée]]’s house in the Mirro-World, Chopper is in chains while everyone waits to eat [[carrot|Carrot]] in a soup. But the one hanging over the boiling pot is a frog: the real Carrot drops from the attic and kicks the pot over Brûlée. In the confusion Chopper turns small again, slips out of his chains, eats a Rumble Ball and becomes Monster Point. He grabs a crocodile and slams it onto its back. The last one standing runs to warn [[charlotte-linlin|Big Mom]], but Carrot covers his eyes and he crashes. Both free, they get ready to look for their friends through the mirrors.',
        },
      },
    },
    {
      episode: 928,
      value: {
        title: {
          it: 'Un’Imperatrice di nome Olin',
          en: 'An Emperor called Olin',
        },
        body: {
          it: 'Sulla spiaggia di Kuri, dove si allena con [[tama|O-Tama]] e [[momonosuke|Momonosuke]], Chopper avvista qualcosa di enorme sulla sabbia: è [[charlotte-linlin|Big Mom]], trascinata a riva priva di sensi dopo l’attacco di [[king|King]]. Quando si sveglia non ricorda nulla, nemmeno il proprio nome. Chopper, terrorizzato all’idea di ricordarle che è un’Imperatrice, le dice che si chiama Olin, e lei gli crede. Il giorno dopo il gruppo, con [[kiku|Kiku]], la porta a Okobore, dove [[tsurujo|O-Tsuru]] le dà da mangiare zuppa di fagioli rossi, e O-Tama ha un’idea: dirle che ce n’è ancora a Udon, la prigione dove è rinchiuso [[monkey-d-luffy|Rufy]]. Big Mom si prepara a partire subito.',
          en: 'On Kuri beach, where he is training with [[tama|Tama]] and [[momonosuke|Momonosuke]], Chopper spots something huge on the sand: [[charlotte-linlin|Big Mom]], washed ashore unconscious after [[king|King]]’s attack. When she wakes she remembers nothing, not even her own name. Chopper, terrified of reminding her that she is an Emperor, tells her she is called Olin, and she believes him. The next day the group, with [[kiku|Kiku]], takes her to Okobore Town, where [[tsurujo|Tsuru]] feeds her red bean soup, and Tama has an idea: tell her there is more of it in Udon, the prison where [[monkey-d-luffy|Luffy]] is held. Big Mom gets ready to leave at once.',
        },
      },
    },
    {
      episode: 1023,
      chapter: 1007,
      value: {
        title: {
          it: 'La cura per i demoni di ghiaccio',
          en: 'A cure for the ice demons',
        },
        body: {
          it: 'A Onigashima [[queen|Queen]] spara sulla folla proiettili che diffondono un virus: chi viene infettato si copre di ghiaccio, perde la ragione e morde chiunque gli sia vicino, passando il contagio. Chopper analizza l’antidoto che [[roronoa-zoro|Zoro]] ha strappato ad [[scratchmen-apoo|Apoo]] mentre l’epidemia si allarga di piano in piano, poi scopre dal braccio che gli sta gelando di essere infetto anche lui. Con la fiamma di [[marco|Marco]] che gli restituisce il braccio, in poche ore completa un antidoto che si riproduce da solo, il Chopperphage, lo fa sparare con un cannone su tutta la sala e cura anche i soldati di Queen, insieme a [[hyogoro|Hyogoro]] a un passo dalla morte. Poi urla a tutti che non è un tanuki e colpisce Queen in faccia.',
          en: 'On Onigashima [[queen|Queen]] fires bullets into the crowd that spread a virus: whoever is infected grows a coat of ice, loses his mind and bites anyone nearby, passing the disease on. Chopper analyses the antidote [[roronoa-zoro|Zoro]] has snatched from [[scratchmen-apoo|Apoo]] while the outbreak spreads floor by floor, then learns from his own freezing arm that he is infected too. With [[marco|Marco]]’s flame giving him his arm back, in a few hours he completes an antidote that reproduces on its own, the Chopperphage, has it fired from a cannon across the whole hall and cures Queen’s own soldiers along with [[hyogoro|Hyogoro]], a breath from death. Then he yells at everyone that he is not a tanuki and hits Queen in the face.',
        },
      },
    },
    {
      episode: 1036,
      chapter: 1015,
      value: {
        title: {
          it: 'Trenta minuti contro Queen',
          en: 'Thirty minutes against Queen',
        },
        body: {
          it: 'Sul Live Floor Chopper tiene testa in Monster Point a [[queen|Queen]], mentre [[charlotte-perospero|Perospero]] fa piovere frecce sui samurai. Un tempo [[caesar-clown|Caesar]] gli ha offerto di allungare la durata della Rumble Ball fino a trenta minuti, al prezzo di un effetto collaterale che Chopper ha accettato. Sbatte Queen sul pavimento e lo scaraventa contro un muro, ma Queen si rialza illeso. Poi [[bao-huang|Bao Huang]] annuncia che [[kaido|Kaido]] ha sconfitto [[monkey-d-luffy|Rufy]]: Chopper si perde d’animo e Queen spalanca le fauci per finirlo. Un calcio di [[sanji|Sanji]] gli fa girare la testa come una trottola; Sanji loda Chopper per aver resistito, gli dice di continuare a credere in Rufy e gli affida [[roronoa-zoro|Zoro]] ferito.',
          en: 'On the Live Floor Chopper holds his ground in Monster Point against [[queen|Queen]], while [[charlotte-perospero|Perospero]] rains arrows on the samurai. Once, [[caesar-clown|Caesar]] offered to stretch his Rumble Ball to thirty minutes, at the price of a side effect Chopper agreed to. He slams Queen into the floor and hurls him into a wall, and Queen gets up unharmed. Then [[bao-huang|Bao Huang]] announces that [[kaido|Kaido]] has beaten [[monkey-d-luffy|Luffy]]: Chopper loses heart, and Queen opens his jaws to finish him. [[sanji|Sanji]]’s kick sends Queen’s head spinning; Sanji praises Chopper for holding out, tells him to keep trusting Luffy and hands him the wounded [[roronoa-zoro|Zoro]].',
        },
      },
    },
  ],
  'portgas-d-ace': [
    {
      episode: 95,
      chapter: 159,
      value: {
        title: { it: 'Il fratello maggiore', en: 'The older brother' },
        body: {
          it: 'In un ristorante di Nanohana, un ragazzo si addormenta con la faccia nel piatto, poi si sveglia e continua a mangiare. [[smoker|Smoker]], arrivato ad Alabasta sulle tracce dei Cappello di Paglia, lo riconosce: è Portuguese D. Ace, comandante della seconda divisione dei pirati di Barbabianca, venuto a cercare il fratello minore. Poi [[monkey-d-luffy|Rufy]] piomba nel ristorante e li manda entrambi attraverso i muri. Quando Smoker insegue Rufy, Ace lo ferma con il suo fuoco: il suo corpo è fiamma. Rufy racconta alla ciurma che Ace è suo fratello maggiore. Ace li invita a unirsi a Barbabianca, e Rufy dice di no. Lui sta inseguendo un uomo chiamato Barbanera, che ha ucciso un suo compagno. Quando le navi di Baroque Works si avvicinano, le brucia tutte con un solo pugno di fuoco.',
          en: 'In a restaurant in Nanohana, a young man falls asleep face down in his food, then wakes up and goes on eating. [[smoker|Smoker]], in Alabasta on the trail of the Straw Hats, knows him: Portgas D. Ace, commander of the second division of the Whitebeard Pirates, here looking for his little brother. Then [[monkey-d-luffy|Luffy]] crashes into the restaurant and sends them both through the walls. When Smoker goes after Luffy, Ace stops him with his fire: his body is flame. Luffy tells his crew that Ace is his older brother. Ace asks them to join Whitebeard, and Luffy says no. He is chasing a man called Blackbeard, who killed one of his crewmates. When the Baroque Works ships close in, he burns them all with one fist of fire.',
        },
      },
    },
    {
      episode: 145,
      chapter: 233,
      value: {
        title: {
          it: 'Un pasto gratis, e una promessa',
          en: 'A free meal, and a promise',
        },
        body: {
          it: "Da qualche parte tra un'isola e l'altra, Ace sale a bordo della nave di [[buggy|Bagy]] in cerca soltanto di un pasto gratis, e si addormenta subito. L'equipaggio di Bagy vorrebbe finirlo mentre non può difendersi, ma Bagy si rifiuta categoricamente, per paura di quello che i compagni di Ace farebbero in cambio. Al risveglio, Ace si getta nella festa già in corso sulla nave di Bagy, e prima di ripartire fa un favore al suo improbabile ospite: promette di indicargli la strada per [[monkey-d-luffy|Rufy]].",
          en: 'Somewhere between islands, Ace climbs aboard [[buggy|Buggy]]’s ship looking for nothing more than a free meal, and promptly falls asleep. Buggy’s own crew want to finish him off while he can’t fight back, but Buggy refuses outright, unwilling to risk what Ace’s crewmates would do to them in return. When Ace wakes, he throws himself into the party already going on Buggy’s ship, and before he moves on he does one favor for his unlikely host: he promises to point him toward [[monkey-d-luffy|Luffy]].',
        },
      },
    },
    {
      episode: 325,
      value: {
        title: {
          it: 'Barbabianca re, o la morte',
          en: 'Whitebeard as King, or death',
        },
        body: {
          it: 'Sull’isola di Banaro, Ace raggiunge finalmente l’uomo che insegue: [[marshall-d-teach|Teach]], che ha ucciso [[thatch|Satch]], comandante della quarta divisione, per il frutto del diavolo che Satch aveva trovato. Teach lo chiama comandante; Ace risponde che non ne ha più il diritto. Teach gli offre un posto nella sua ciurma e annuncia che andrà a Water Seven a uccidere [[monkey-d-luffy|Rufy]], per farne un regalo al Governo Mondiale. Ace non lascerà che tocchi il suo fratellino. Le sue fiamme vanno a segno, ma l’oscurità lo trascina a sé e i pugni di Teach lo raggiungono. In ginocchio, Ace rifiuta ancora: farà di [[edward-newgate|Barbabianca]] il Re, o morirà provandoci.',
          en: 'On Banaro Island, Ace finally catches up with the man he has been chasing: [[marshall-d-teach|Teach]], who killed [[thatch|Thatch]], commander of the fourth division, for the Devil Fruit Thatch had found. Teach calls him Commander; Ace answers that he has lost the right to. Teach offers him a place in his crew and announces he is heading to Water Seven to kill [[monkey-d-luffy|Luffy]] as a gift for the World Government. Ace will not let him touch his little brother. His flames strike home, but the darkness drags him in and Teach’s fists find him. On his knees, Ace refuses again: he will make [[edward-newgate|Whitebeard]] the King, or die trying.',
        },
      },
    },
    {
      episode: 378,
      chapter: 486,
      value: {
        event: 'a-new-name-among-the-seven',
        title: {
          it: 'Un nome nuovo tra i Sette',
          en: 'A new name among the Seven',
        },
        body: {
          it: '[[hogback|Hogback]] e [[absalom|Absalom]] lasciano Thriller Bark con [[gecko-moria|Moria]] svenuto, e parlano delle ultime notizie. Un pirata chiamato [[marshall-d-teach|Barbanera]] ha sconfitto Ace ed è entrato nella Flotta dei Sette. Un giornale dice che Ace, il comandante della seconda divisione dei Pirati di Barbabianca, è ora prigioniero del Governo Mondiale.',
          en: '[[hogback|Hogback]] and [[absalom|Absalom]] leave Thriller Bark with an unconscious [[gecko-moria|Moria]], and talk over the latest news. A pirate called [[marshall-d-teach|Blackbeard]] has defeated Ace and become one of the Seven Warlords. A newspaper says that Ace, the commander of the Whitebeard Pirates’ second division, is now a prisoner of the World Government.',
        },
      },
    },
    {
      episode: 416,
      value: {
        title: { it: 'La carta brucia', en: 'The card burns' },
        body: {
          it: 'La vivre card che Ace ha lasciato a [[monkey-d-luffy|Rufy]] si è ridotta a un frammento che brucia. Ad Amazon Lily il giornale spiega il resto: Ace ha perso il duello con [[marshall-d-teach|Barbanera]], è stato consegnato al Governo e sarà giustiziato in pubblico, in un giorno già fissato. Rufy legge la data e non esita: non andrà al patibolo, dove il fratello arriverà solo per morire, ma alla grande prigione dove lo tengono adesso, e chiede di farsi portare là dentro. La carta è la sola prova che Ace è ancora vivo, e continua a rimpicciolire.',
          en: 'The vivre card Ace left with [[monkey-d-luffy|Luffy]] has shrunk to a burning scrap. On Amazon Lily the newspaper explains the rest: Ace lost his duel with [[marshall-d-teach|Blackbeard]], was handed to the Government and will be executed in public, on a day already set. Luffy reads the date and does not hesitate: he will not go to the scaffold, where his brother will only arrive to die, but to the great prison where they hold him now, and asks to be smuggled inside it. The card is the one proof that Ace is still alive, and it keeps shrinking.',
        },
      },
    },
    {
      episode: 461,
      value: {
        title: {
          it: 'Cento tentativi, una parola',
          en: 'A hundred tries, one word',
        },
        body: {
          it: 'Nel pieno della battaglia di Marineford, Ace ripensa a come è arrivato fin lì. Aveva rifiutato un posto nella ciurma di [[edward-newgate|Barbabianca]] ed era stato portato a bordo comunque, svenuto, passando i giorni successivi a provare a uccidere il vecchio nel sonno senza riuscirci mai. Dopo il centesimo tentativo, [[marco|Marco]] gli spiega finalmente perché tutta la ciurma chiama il capitano Papà, poi gli offre una scelta: andarsene e tornare più forte, oppure restare e smettere di volerlo uccidere. Ace resta, si fa marchiare la schiena e, anni dopo, trascinato in una guerra che nessuno dei due ha scelto, lo chiama qualcosa di molto vicino a un padre.',
          en: "Amid the fighting at Marineford, Ace remembers how he got here. He turned down a place on [[edward-newgate|Whitebeard]]'s crew and was carried aboard anyway, unconscious, and spent every day after trying to kill the old man in his sleep and failing every single time. After his hundredth attempt, [[marco|Marco]] finally tells him why the whole crew calls their captain Pops, then gives him a choice: leave and come back stronger, or stay and stop trying to kill him. Ace stays, takes the mark on his back, and years later, dragged into a war neither of them chose, calls him something closer to father.",
        },
      },
    },
    {
      episode: 480,
      chapter: 571,
      value: {
        title: { it: 'Fuori dalle catene', en: 'Out of the shackles' },
        body: {
          it: 'Il colpo di [[sengoku|Sengoku]] fa crollare il patibolo, e Ace cade insieme a [[monkey-d-luffy|Rufy]] e [[mr-3|Mr. Three]]. Durante la caduta Rufy gli apre le manette con la chiave di cera che Mr. Three ha appena fatto. Le cannonate della Marina li raggiungono, ma Ace si trasforma in fuoco e protegge gli altri due. È libero.',
          en: '[[sengoku|Sengoku]]’s blow brings the scaffold down, and Ace falls with [[monkey-d-luffy|Luffy]] and [[mr-3|Mr. 3]]. As they fall, Luffy opens his cuffs with the wax key Mr. 3 has just made. The Marines’ cannon fire reaches them, but Ace turns to flame and shields the other two. He is free.',
        },
      },
    },
    {
      episode: 481,
      chapter: 572,
      value: {
        title: { it: 'Fianco a fianco', en: 'Side by side' },
        body: {
          it: 'Ace e [[monkey-d-luffy|Rufy]] combattono fianco a fianco per aprirsi una strada tra i marine. Quando [[kuzan|Aokiji]] li attacca con il ghiaccio, Ace lo ferma con il fuoco. Poi [[edward-newgate|Barbabianca]] dà il suo ultimo ordine: i suoi uomini devono tornare vivi nel Nuovo Mondo, senza di lui.',
          en: 'Ace and [[monkey-d-luffy|Luffy]] fight side by side to open a way through the Marines. When [[kuzan|Aokiji]] attacks them with ice, Ace stops it with fire. Then [[edward-newgate|Whitebeard]] gives his last order: his men must return to the New World alive, without him.',
        },
      },
    },
    {
      episode: 483,
      value: {
        event: 'ace-dies-in-his-arms',
        title: { it: 'Grazie per avermi amato', en: 'Thank you for loving me' },
        body: {
          it: 'Durante la fuga l’ammiraglio Akainu provoca Ace insultando Barbabianca. Ace si volta; [[monkey-d-luffy|Rufy]], sfinito, cade davanti a lui. Il pugno di magma punta al fratello minore, e Ace gli si mette davanti. Ferito mortalmente, resta nelle braccia di Rufy abbastanza a lungo da dire quello che non aveva mai saputo chiedere: grazie a tutti per averlo amato. Poi il fuoco si spegne. La vivre card di Rufy diventa cenere.',
          en: 'During the escape Admiral Akainu provokes Ace by insulting Whitebeard. Ace turns back; [[monkey-d-luffy|Luffy]], exhausted, falls in front of him. The magma fist is aimed at his younger brother, and Ace steps in front. Mortally wounded, he remains in Luffy’s arms long enough to say what he never knew how to ask for: thank you all for loving me. Then the fire goes out. Luffy’s vivre card turns to ash.',
        },
      },
    },
    {
      episode: 497,
      value: {
        title: { it: 'Tre tazze di sakè', en: 'Three cups of sake' },
        body: {
          it: 'Anni prima di Marineford, a Dawn Island, Ace divide ramen rubato e un travestimento improvvisato con [[monkey-d-luffy|Rufy]] e un figlio di nobili scappato di casa di nome [[sabo|Sabo]], che ha nascosto a entrambi la sua vera famiglia. Quando la verità viene fuori e nessuno se ne va sbattendo la porta, i tre ragazzini riempiono tazze di sakè che sono troppo piccoli per bere e giurano di diventare fratelli, qualunque cosa capiti a ciascuno di loro dopo. Ace brinda per ultimo, il meno disposto ad ammettere di avere bisogno di qualcuno. Nessuno dei tre sa ancora come sarà mantenuta quella promessa, né a che prezzo.',
          en: "Years before Marineford, on Dawn Island, Ace shares stolen ramen and a made-up disguise with [[monkey-d-luffy|Luffy]] and a runaway noble's son named [[sabo|Sabo]], who has been hiding his real family from both of them. Once the truth comes out and nobody storms off, the three boys fill cups with sake they are much too young to drink and swear to become brothers, whatever happens to each of them afterward. Ace toasts last, the one least willing to admit he needed anyone. None of them yet knows how the promise will be kept, or at what cost.",
        },
      },
    },
    {
      episode: 505,
      chapter: 590,
      value: {
        event: 'the-last-farewell-to-whitebeard-and-ace',
        title: { it: 'Quel che resta di lui', en: "What's left of him" },
        body: {
          it: "Su un'isola del New World, i Pirati di Barbabianca e la ciurma di [[shanks|Shanks]] seppelliscono i due capitani fianco a fianco. Il cappello di Ace, il suo coltello e la collana che portava sempre diventano il suo segno di tomba, piantati nella terra accanto alla lapide del vecchio e coperti di fiori e delle spade che i compagni lasciano lì. Marco ringrazia Shanks per la tregua che ha reso possibile il funerale. Prima che le navi si separino, Shanks pensa a [[monkey-d-luffy|Rufy]], lontano e in lutto, e spera che si conceda di piangere adesso, per poi trovare il modo di andare avanti.",
          en: "On an island in the New World, the Whitebeard Pirates and [[shanks|Shanks]]'s crew lay both captains to rest side by side. Ace's hat, his knife and the necklace he always wore become his marker, planted in the ground next to the old man's grave and buried under flowers and the swords his crewmates leave behind. Marco thanks Shanks for arranging the ceasefire that made the burial possible at all. Before the ships part, Shanks thinks of [[monkey-d-luffy|Luffy]], grieving somewhere far off, and hopes he lets himself cry now, then finds a way to keep going.",
        },
      },
    },
    {
      episode: 678,
      value: {
        event: 'the-flame-changes-hands',
        title: { it: 'La fiamma cambia mano', en: 'The flame changes hands' },
        body: {
          it: 'Il suo frutto non è morto con lui. È riaffiorato come premio di un torneo a Dressrosa, e il fratello minore si è iscritto per riprenderselo. Quando [[monkey-d-luffy|Rufy]] ha dovuto lasciare il torneo per correre da un amico, ha ceduto il posto e il travestimento a [[sabo|Sabo]], che ha sbriciolato l’arena, ha attraversato l’acqua saltando di pesce in pesce fino al forziere, l’ha aperto e ha mangiato quel che c’era dentro sul posto. Poi si è tolto il travestimento, si è trovato il fuoco attorno al pugno e l’ha lanciato: la mossa di Ace, con il nome che Ace le aveva dato.',
          en: 'His fruit did not die with him. It surfaced again as the prize of a tournament on Dressrosa, and his younger brother entered to win it back. When [[monkey-d-luffy|Luffy]] had to leave the ring to go after a friend, he handed his place and his disguise to [[sabo|Sabo]], who shattered the arena, crossed the water fish by fish to reach the chest, broke it open and ate what was inside on the spot. Then he pulled off the disguise, found fire around his fist and threw it: Ace’s own move, under the name Ace gave it.',
        },
      },
    },
    {
      episode: 897,
      value: {
        title: {
          it: 'La promessa che O-Tama aspetta',
          en: 'The promise Tama is waiting on',
        },
        body: {
          it: 'Qualche anno fa, racconta [[tenguyama-hitetsu|Hitetsu]] a [[monkey-d-luffy|Rufy]], Ace e una manciata di pirati naufragarono vicino a questo villaggio di Wano. Gli abitanti, affamati, li legarono e mangiarono le loro provviste; Ace li lasciò finire, si liberò con il suo potere e invece di vendicarsi andò nella foresta a cercare altro cibo per loro. Rimase per settimane, e una bambina, [[tama|O-Tama]], si affezionò a lui più di tutti. Quando lei chiese di salpare con lui, le disse di aspettare: sarebbe tornato quando fosse diventata una kunoichi affascinante. Lei aspetta ancora, in un villaggio in rovina, quando Rufy le dice che Ace è morto, e lo prende a pugni dandogli del bugiardo.',
          en: 'Years ago, [[tenguyama-hitetsu|Hitetsu]] tells [[monkey-d-luffy|Luffy]], Ace and a few pirates washed ashore near this Wano village. The starving villagers tied them up and ate their supplies; Ace let them finish, freed himself with his power and, instead of taking revenge, went into the forest to find them more food. He stayed for weeks, and a little girl, [[tama|Tama]], grew fonder of him than anyone. When she asked to sail with him, he told her to wait: he would come back once she had grown into an enchanting kunoichi. She is still waiting when Luffy tells her Ace is dead, and she hits him and calls him a liar.',
        },
      },
    },
    {
      episode: 1015,
      chapter: 1006,
      value: {
        title: { it: 'Un amico a Onigashima', en: 'A friend on Onigashima' },
        body: {
          it: '[[yamato|Yamato]] racconta a [[momonosuke|Momonosuke]] di quando Ace venne a Onigashima con la sua ciurma per liberare i bambini rapiti, mentre [[kaido|Kaido]] era via. Mentre i suoi uomini li riportavano a casa, Ace affrontò Yamato, di guardia all’isola, e gli raccontò cosa significava essere figlio dell’odiato [[gold-roger|Roger]]. Ace spinse Yamato, che manette esplosive tengono sull’isola, a sfidare Kaido, e Yamato distrusse la statua del drago di Kaido. Diventarono amici. Accanto al fuoco Ace parlò del fratellino [[monkey-d-luffy|Rufy]] e del suo sogno; Yamato ricavò una Vivre Card da una sua unghia e la tenne finché non si sbriciolò, quando Ace morì a Marineford.',
          en: '[[yamato|Yamato]] tells [[momonosuke|Momonosuke]] how Ace once came to Onigashima with his crew to free kidnapped children, while [[kaido|Kaido]] was away. As his men sent them home, Ace fought Yamato, the island’s guard, and spoke of what it meant to be the son of a man as hated as [[gold-roger|Roger]]. Ace urged Yamato, held on the island by exploding cuffs, to defy Kaido, and Yamato smashed Kaido’s dragon statue. They became friends. By a campfire Ace talked about his little brother [[monkey-d-luffy|Luffy]] and his dream; Yamato made a Vivre Card from his fingernail and kept it until it crumbled away, the day Ace died at Marineford.',
        },
      },
    },
  ],
  'nico-robin': [
    {
      episode: 130,
      value: {
        title: { it: 'Miss All Sunday', en: 'Miss All Sunday' },
        body: {
          it: 'Dopo Whisky Peak, una donna con un cappello bianco sale da sola sulla Going Merry e dice di lavorare per [[crocodile|Crocodile]]. Si fa chiamare Miss All Sunday e ha già sentito parlare di [[monkey-d-luffy|Rufy]]. Offre un Eternal Pose per un’isola deserta vicino ad Alabasta, e Rufy lo frantuma senza pensarci; lei se ne va senza che nessuno riesca a fermarla. La sua calma è più inquietante di una minaccia: ha molte mani, molti segreti e un legame con la guerra che aspetta la ciurma nel deserto.',
          en: 'After Whisky Peak, a woman in a white hat boards the Going Merry alone and says she works for [[crocodile|Crocodile]]. She calls herself Miss All Sunday and has already heard of [[monkey-d-luffy|Luffy]]. She offers an Eternal Pose to a deserted island near Alabasta, and Luffy crushes it without a thought; she leaves before anyone can stop her. Her calm is more unsettling than a threat: she has many hands, many secrets and a connection to the war waiting for the crew in the desert.',
        },
      },
    },
    {
      episode: 131,
      value: {
        title: { it: 'Una compagna senza invito', en: 'An uninvited crewmate' },
        body: {
          it: 'Dopo la caduta di [[crocodile|Crocodile]], Robin riappare nella cabina della Going Merry. [[monkey-d-luffy|Rufy]] l’ha salvata nella tomba reale quando lei aveva smesso di voler vivere, dice, e ora deve prendersi la responsabilità: la porterà con sé. La ciurma diffida di lei; Rufy accetta subito. Robin racconta di essere un’archeologa e di non avere un posto dove andare. Quando la nave lascia Alabasta, una ex agente di Baroque Works ride per la prima volta accanto ai pirati che l’hanno sconfitta.',
          en: 'After [[crocodile|Crocodile]] falls, Robin reappears in the Going Merry’s cabin. [[monkey-d-luffy|Luffy]] saved her in the royal tomb when she had given up on living, she says, so now he must take responsibility: he will take her with him. The crew mistrusts her; Luffy accepts at once. Robin says she is an archaeologist and has nowhere to go. When the ship leaves Alabasta, a former Baroque Works agent laughs for the first time beside the pirates who defeated her.',
        },
      },
    },
    {
      episode: 194,
      value: {
        title: { it: 'La mano di Gol D. Roger', en: 'Gol D. Roger’s own hand' },
        body: {
          it: "Dopo che la Campana d'Oro viene issata su dal mare del cielo, Robin legge ad alta voce il Poneglifo alla sua base davanti agli Shandia riuniti, poi nota un'iscrizione più antica incisa sulla campana stessa, sfuggita a tutti. Il nome è quello di [[gold-roger|Gold Roger]]: una riga che dichiara di essere arrivato fin lì e di voler portare questo passaggio fino ai confini della terra. [[gan-fall|Gan Foll]] le racconta che il Re dei Pirati visitò davvero Skypiea, più di vent'anni prima, anche se nessuno quassù sa spiegare come riuscisse a leggere lettere così antiche.",
          en: 'After the Golden Bell is hauled up from the sky sea, Robin reads the Poneglyph fixed to its base aloud for the gathered Shandia, then notices older writing carved into the bell itself, missed by everyone else. It names [[gold-roger|Gold Roger]]: a line declaring that he made it here and means to carry this passage to the ends of the earth. [[gan-fall|Gan Fall]] tells her the Pirate King really did visit Skypiea, over twenty years before, though nobody up here could explain how he ever read letters this old.',
        },
      },
    },
    {
      episode: 245,
      value: {
        title: { it: 'Addio dalla finestra', en: 'Goodbye through the window' },
        body: {
          it: 'Nella stanza di Iceburg le maschere sono cadute: [[rob-lucci|Lucci]], [[kaku|Kaku]], [[kalifa|Califa]] e [[blueno|Blueno]] sono il CP9, l’unità segreta del Governo autorizzata a uccidere, e Robin sta con loro. Quando [[monkey-d-luffy|Rufy]] le chiede perché, risponde che lo fa per realizzare il suo desiderio, e che sacrificherà qualunque cosa. [[roronoa-zoro|Zoro]] le ricorda che questo include far accusare di omicidio la sua vecchia ciurma; [[iceburg|Iceburg]] protesta, e lei lo blocca a terra con il suo potere. Mancano pochi minuti all’incendio che cancellerà le prove. Lucci si complimenta per il lavoro svolto. I compagni la pregano di tornare; Robin salta dalla finestra e sparisce.',
          en: 'In Iceburg’s room the masks are off: [[rob-lucci|Lucci]], [[kaku|Kaku]], [[kalifa|Kalifa]] and [[blueno|Blueno]] are CP9, the Government’s secret unit licensed to kill, and Robin stands with them. When [[monkey-d-luffy|Luffy]] asks her why, she answers that she is doing it to make her wish come true, and that she will sacrifice anything. [[roronoa-zoro|Zoro]] reminds her that this includes framing her old crew for murder; [[iceburg|Iceburg]] protests, and she pins him to the floor with her power. Minutes remain before the fire that will erase the evidence. Lucci compliments her on a job well done. Her crewmates beg her to come back; Robin jumps out of the window and is gone.',
        },
      },
    },
    {
      episode: 277,
      value: {
        title: { it: 'Ohara brucia', en: 'Ohara burns' },
        body: {
          it: 'Vent’anni prima, sull’isola di Ohara, è una studiosa di archeologia di otto anni, respinta dagli studiosi dell’Albero della Conoscenza quando chiede di studiare il Secolo Buio. [[jaguar-d-saul|Sauro]], un gigante naufragato sulla spiaggia, le insegna a ridere. Poi il Governo Mondiale viene a prendere gli studiosi. Sua madre [[nico-olvia|Olvia]], tornata dopo anni, nega di essere sua madre per proteggerla; il professor [[clover|Clover]] viene ucciso per aver detto troppo su una civiltà scomparsa. Con la biblioteca in fiamme e i cannoni del Buster Call che piovono sull’isola, Robin confessa di saper leggere i Poneglyph, abbraccia finalmente la madre e viene affidata a Sauro perché fugga.',
          en: 'Twenty years earlier, on the island of Ohara, she is an eight-year-old scholar of archaeology, turned away by the scholars of the Tree of Knowledge when she asks to study the Void Century. [[jaguar-d-saul|Saul]], a giant washed up on the beach, teaches her to laugh. Then the World Government comes for the scholars. Her mother [[nico-olvia|Olvia]], back after years away, denies being her mother to protect her; Professor [[clover|Clover]] is shot for saying too much about a vanished civilisation. With the library in flames and the Buster Call’s cannons raining down, Robin confesses she can read the Poneglyphs, embraces her mother at last and is sent to flee with Saul.',
        },
      },
    },
    {
      episode: 278,
      value: {
        event: 'war-on-the-world-government',
        title: { it: 'Voglio vivere', en: 'I want to live' },
        body: {
          it: 'A Enies Lobby Robin spiega che il Governo la insegue da quando era bambina e che ha sempre lasciato gli altri prima che potessero tradirla. [[monkey-d-luffy|Rufy]] non accetta questa resa: fa bruciare la bandiera del Governo e le chiede soltanto cosa desideri. Robin guarda la ciurma che è venuta a prenderla e grida che vuole vivere, che vuole andare in mare con loro. Da quel momento non fugge più da sola.',
          en: 'At Enies Lobby Robin explains that the Government has hunted her since childhood and that she always left others before they could betray her. [[monkey-d-luffy|Luffy]] will not accept that surrender: he has the Government flag burned and asks only what she wants. Robin looks at the crew that came to take her back and cries that she wants to live, that she wants to go to sea with them. From that moment she no longer runs alone.',
        },
      },
    },
    {
      episode: 400,
      value: {
        title: {
          it: 'Quello che Rayleigh non le regala',
          en: "What Rayleigh won't just hand her",
        },
        body: {
          it: 'Al bar di [[shakky|Shakky]], dopo che [[silvers-rayleigh|Rayleigh]] ha finito di raccontare alla ciurma chi è stato davvero, Robin resta indietro per chiedergli del Secolo Vuoto, e di una nota che [[gold-roger|Gold Roger]] lasciò tempo fa su un Poneglifo a Skypiea. Rayleigh ammette che la ciurma del suo vecchio capitano ha scoperto tutta la storia, ma le dice di continuare a cercarla da sola: potrebbe leggere le pietre in modo diverso da come le hanno lette loro. Le offre perfino di raccontarle tutto su due piedi. Robin rifiuta e gli dà ragione. È la prima volta che qualcuno che conosce la verità le dice di continuare a cercarla.',
          en: "At [[shakky|Shakky]]'s bar, once [[silvers-rayleigh|Rayleigh]] has finished telling the crew who he really was, Robin stays behind to ask about the Void Century, and about the note [[gold-roger|Gold Roger]] once left on a Poneglyph in Skypiea. Rayleigh admits his old captain's crew learned the whole history, but tells her to keep looking for it herself: she might read the stones differently than they did. He even offers to simply tell her everything. Robin turns him down and agrees with his own advice. It is the first time anyone with the truth in hand has told her to go on searching.",
        },
      },
    },
    {
      episode: 455,
      value: {
        title: {
          it: 'Il debito di Tequila Wolf',
          en: 'The debt of Tequila Wolf',
        },
        body: {
          it: "La zampa di [[bartholomew-kuma|Orso Bartholomew]] manda Robin da sola a Tequila Wolf, un ponte dell'East Blue che i prigionieri costruiscono da settecento anni senza mai lasciarlo. Messa al lavoro come tutti gli altri, viene incatenata con manette di kairoseki e portata nella torre del campo non appena le guardie capiscono quanto sia pericolosa. Fra le schiave che dividono con lei il poco cibo nonostante il rischio, un'anziana alla fine la riconosce. Prima che le guardie possano consegnarla al Governo, i soldati dell'Armata Rivoluzionaria sfondano il campo e aprono ogni cella del ponte. Robin esce libera, in debito con persone che conosceva da pochi giorni.",
          en: "[[bartholomew-kuma|Kuma]]'s paw sends Robin alone to Tequila Wolf, an East Blue bridge that prisoners have been building for seven hundred years without ever leaving it. Put to labour like everyone else, she is caught, seastone-cuffed and dragged to the camp's prison tower once the guards work out how dangerous she is. Among the slaves who share their rations with her despite the risk, an old woman finally names her. Before the guards can hand her to the Government, soldiers of the Revolutionary Army tear through the camp and open every cell on the bridge. Robin walks free owing her life to people she had known for days.",
        },
      },
    },
    {
      episode: 548,
      value: {
        title: {
          it: 'Il Poneglifo che chiede scusa',
          en: 'The Poneglyph that says sorry',
        },
        body: {
          it: "Nella Foresta Marina Robin trova un Poneglifo diverso da tutti quelli letti finora: non racconta la storia del Secolo Vuoto, ma si legge come una lettera di scuse. A scriverla è stato un uomo della superficie chiamato Joy Boy, che chiede perdono agli abitanti dell'isola per non aver mantenuto una promessa fatta loro, qualcosa che riguardava il tornare a completare lo scopo di Noah. Robin non ha mai visto una pietra antica piangere invece di raccontare, e resta a fissarla chiedendosi chi fosse davvero quell'uomo e cosa avesse promesso a un popolo che ancora oggi ne porta il peso.",
          en: "In the Sea Forest Robin finds a Poneglyph unlike any she has read before: it does not tell the history of the Void Century, it reads like a letter of apology. It was written by a man from the surface called Joy Boy, who begs forgiveness from the islanders for breaking a promise he made them, something to do with coming back to fulfil Noah's purpose. Robin has never seen an ancient stone weep instead of report, and she stays there staring at it, wondering who that man really was and what he had promised a people who still carry the weight of it.",
        },
      },
    },
    {
      episode: 569,
      value: {
        title: { it: 'Chi era Joy Boy', en: 'Who Joy Boy was' },
        body: {
          it: 'Alla festa per la vittoria su [[hody-jones|Hody Jones]], Robin porta [[neptune|Nettuno]] in disparte e, appena lui smette di pensare che lei lo stia corteggiando, gli chiede chi fosse Joy Boy. Il re, di colpo sobrio, le racconta la leggenda tramandata nella sua famiglia: un uomo della superficie vissuto durante il Secolo Vuoto, che aveva scritto quel messaggio per la principessa sirena di allora, chiedendo scusa per una promessa non mantenuta. In cambio gli uomini-pesce avevano giurato di proteggere Noah fino al giorno stabilito, quello in cui il suo vero scopo si sarebbe finalmente rivelato. Robin ascolta e capisce di aver trovato solo il primo pezzo.',
          en: "At the victory banquet after [[hody-jones|Hody Jones]]'s defeat, Robin pulls [[neptune|Neptune]] aside and, once he stops assuming she is coming on to him, asks him plainly who Joy Boy was. The king, suddenly sober, tells her the legend passed down in his family: a man from the surface who lived during the Void Century, who wrote that message to the mermaid princess of that age, apologising for a broken promise. In exchange, the merfolk had sworn to protect Noah until the appointed day, the one on which its true purpose would finally be revealed. Robin listens and realises she has only found the first piece.",
        },
      },
    },
    PH_CAGE,
    OUT_OF_THE_CAGE,
    {
      episode: 671,
      chapter: 738,
      value: {
        title: { it: 'Un diversivo al porto', en: 'A diversion at the port' },
        body: {
          it: 'Robin ferma [[leo|Leo]] quando vede [[trebol|Trebol]] colpire una mosca fra gli occhi. Dice a Trebol che al porto ci sono dei pirati che vogliono parlare con un ufficiale. Lui va a controllare e i nani riescono a entrare nella torre. Quando si lanciano contro [[sugar|Sugar]], lei ne trasforma alcuni in giocattoli e ordina loro di attaccare gli altri.',
          en: 'Robin stops [[leo|Leo]] when she sees [[trebol|Trebol]] shoot a fly between the eyes. She tells Trebol there are pirates at the port who demand to speak to an officer. He goes to investigate, giving the dwarves a chance to enter the tower. When they charge [[sugar|Sugar]], she turns some of them into toys and orders them to attack the others.',
        },
      },
    },
    {
      episode: 713,
      value: {
        title: {
          it: 'Cento mani sul colle',
          en: 'A hundred hands on the hill',
        },
        body: {
          it: 'Sale i livelli dell’altopiano su gradini fatti spuntare dalle pareti, con [[bartolomeo|Bartolomeo]] che per tutta la salita incassa al posto suo i colpi di [[gladius|Gladius]] e [[cavendish|Cavendish]] che la porta all’ultimo tratto a una velocità che non controlla. Li fa atterrare entrambi su una rete di braccia sue. Sul colle [[diamante|Diamante]] ha messo all’angolo [[rebecca|Rebecca]] e [[kyros|Kyros]], con il terreno che ondeggia sotto di loro. Robin arriva insieme alla lama, la devia con una falena di mani intrecciate e dice che alla ragazza ci pensa lei.',
          en: 'She climbs the levels of the plateau on steps sprouted from the walls, with [[bartolomeo|Bartolomeo]] taking [[gladius|Gladius]]’s blasts for her the whole way and [[cavendish|Cavendish]] carrying her the last stretch at a speed he does not control. She lands the pair of them on a net of her own arms. On the hill above, [[diamante|Diamante]] has [[rebecca|Rebecca]] and [[kyros|Kyros]] cornered and the ground rippling under them. Robin arrives with the blade, turns it aside with a moth made of linked hands, and says she will look after the girl.',
        },
      },
    },
    {
      episode: 746,
      value: {
        title: {
          it: 'Una taglia da rivoluzionaria',
          en: 'A revolutionary bounty',
        },
        body: {
          it: 'Dopo Dressrosa il mondo legge che la ciurma di [[monkey-d-luffy|Rufy]] ha abbattuto Doflamingo, e la taglia di Robin sale a 130 milioni di berry. Per anni il Governo l’ha chiamata Figlia del Diavolo e l’ha trattata come una minaccia da eliminare. Ora la cifra riconosce anche il suo posto nella ciurma che ha sfidato un Drago Celeste, salvato un regno e continua a cercare la storia proibita sulle pietre antiche.',
          en: 'After Dressrosa the world learns that [[monkey-d-luffy|Luffy]]’s crew brought down Doflamingo, and Robin’s bounty rises to 130 million berries. For years the Government called her the Devil Child and treated her as a threat to erase. Now the figure also recognises her place in the crew that challenged a Celestial Dragon, saved a kingdom and still searches for forbidden history on ancient stones.',
        },
      },
    },
    {
      episode: 769,
      value: {
        title: { it: 'Il Poneglifo rosso', en: 'The red Poneglyph' },
        body: {
          it: "Nel cuore dell'Albero Balena di Zo, a Robin viene concesso il raro permesso di leggere un Poneglifo inciso in rosso anziché in blu, il primo che vede di quel colore. Ricordando gli anni di studio delle pietre a Ohara, lo traduce in una sequenza di coordinate nautiche che [[nami|Nami]] può segnare su una mappa. [[inuarashi|Cane-tempesta]] le spiega cosa ha appena trovato: un Poneglifo della Rotta, uno dei quattro sparsi per il mondo, ciascuno indica un'isola. Solo quando tutti e quattro saranno letti e collegati si potrà trovare Laugh Tale e, con esso, lo One Piece.",
          en: 'Inside the Whale Tree on Zou, Robin is given rare permission to read a Poneglyph carved in red instead of blue, the first she has ever seen in this colour. Recalling her years studying the stones on Ohara, she translates it into a string of nautical coordinates that [[nami|Nami]] can plot on a chart. [[inuarashi|Inuarashi]] explains what she has just found: a Road Poneglyph, one of four scattered across the world, each pointing to an island. Only once all four are read and connected can anyone find Laugh Tale and, with it, the One Piece.',
        },
      },
    },
    {
      episode: 1044,
      value: {
        title: { it: 'Volti nella nebbia', en: 'Faces in the mist' },
        body: {
          it: 'A Onigashima, in una nebbia, Robin rivede sua madre [[nico-olvia|Olvia]], [[jaguar-d-saul|Sauro]] e [[clover|Clover]], vivi. È l’illusione di [[black-maria|Black Maria]]: Robin scaccia gli impostori e [[brook|Brook]], immune alla nebbia, resta con lei finché non le lascia l’avversaria. Robin fa sbocciare un proprio corpo gigante, ma ogni taglio che Black Maria gli infligge si apre su di lei, e ragnatele e fuoco la inchiodano mentre Black Maria la deride, utile solo a leggere i Poneglifi. Robin ricorda una lezione imparata con l’Armata Rivoluzionaria, fa crollare il soffitto sulle fiamme, poi si erge come un demone gigantesco e la stringe fra le braccia finché non perde i sensi.',
          en: 'In a mist on Onigashima Robin sees her mother [[nico-olvia|Olvia]], [[jaguar-d-saul|Saul]] and [[clover|Clover]] alive again. It is [[black-maria|Black Maria]]’s illusion: Robin knocks the impostors away, and [[brook|Brook]], immune to the mist, stays at her side, then leaves the fight to her. Robin grows a giant body of her own, but every cut Black Maria gives it opens on Robin, and webs and fire pin her down while Black Maria mocks her as useful only for reading Poneglyphs. Robin remembers a lesson learned with the Revolutionary Army, brings the ceiling down on the flames, then rises as a giant demon and crushes her in its arms until she passes out.',
        },
      },
    },
    {
      episode: 1083,
      chapter: 1056,
      value: {
        title: { it: 'Ciò che giace sotto Wano', en: 'What lies beneath Wano' },
        body: {
          it: 'La pietra di Alabasta aveva detto a Robin che Pluton, una delle armi ancestrali, si trova a Wano; finita la guerra lo chiede al vecchio spadaio [[tenguyama-hitetsu|Hitetsu]], che in realtà è l’ex shogun [[kozuki-sukiyaki|Sukiyaki]], e lui glielo conferma. Porta lei e [[trafalgar-law|Law]] giù per un passaggio fino a una finestra su una città in fondo al mare, la vecchia Wano, sommersa otto secoli fa dopo che furono alzate le sue mura, e fino al Poneglifo della Rotta. Pluton giace ancora più in basso, e l’unico modo per raggiungerlo è abbattere le mura che chiudono il paese. Tornata dalla ciurma, Robin racconta tutto; [[monkey-d-luffy|Rufy]] decide di lasciare l’arma dov’è.',
          en: 'A stone in Alabasta told Robin that the ancient weapon Pluton lies in Wano; after the war she asks the old swordsmith [[tenguyama-hitetsu|Hitetsu]], who is really the former shogun [[kozuki-sukiyaki|Sukiyaki]], and he confirms it. He leads her and [[trafalgar-law|Law]] down a passage to a window on a city at the bottom of the sea, the old Wano, flooded eight centuries ago after its walls went up, and on to the Road Poneglyph. Pluton lies deeper still, and the only way to reach it is to tear down the walls that close the country. Back with the crew, Robin tells them everything; [[monkey-d-luffy|Luffy]] decides to leave the weapon where it is.',
        },
      },
    },
    THE_BOOKS_OF_OHARA,
    {
      episode: 1148,
      value: {
        title: { it: 'La bambina di Ohara', en: 'The child of Ohara' },
        body: {
          it: 'Sul Labophase, mentre il gruppo di [[nami|Nami]] cerca un modo per lasciare Egghead, [[jaygarcia-saturn|Saturn]] si arrampica fino a loro e riconosce Robin: è la bambina sopravvissuta a Ohara. Davanti a lui Robin rivive l’incidente di Ohara, sconvolta, e quando l’Anziano prova a ucciderla sono i suoi compagni a mettersi in mezzo per proteggerla. Saturn li spazza via; Robin li afferra al volo con una rete di braccia. Poi la trasmissione di [[vegapunk|Vegapunk]] continua a risuonare per il mondo, e Saturn abbandona la lotta per correre alla centrale e zittirla.',
          en: 'On the Labophase, while [[nami|Nami]]’s group looks for a way off Egghead, [[jaygarcia-saturn|Saturn]] climbs up to them and recognises Robin as the child who survived Ohara. Facing him, Robin relives the Ohara Incident, shaken, and when the Elder moves to kill her it is her crewmates who throw themselves in the way to protect her. Saturn sweeps them aside; Robin catches them in a net of arms. Then [[vegapunk|Vegapunk]]’s broadcast keeps ringing out across the world, and Saturn abandons the fight to rush to the power plant and silence it.',
        },
      },
    },
    {
      episode: 1168,
      chapter: 1138,
      value: {
        event: 'the-three-worlds',
        title: { it: 'I tre mondi', en: 'The three worlds' },
        body: {
          it: 'In biblioteca, [[jaguar-d-saul|Sauro]] mostra a Robin l’Harley, il testo da cui nascono le leggende di Erbaf. Ciascuno lo interpreta a modo suo, spiega Sauro, e si fa un’idea diversa del dio del sole. Sauro racconta che le leggende su Nika si tramandano in tutto il mondo e hanno un tratto in comune: Nika appare ridendo a un ritmo preciso. Robin legge i tre capitoli. Secondo Sauro, il terzo parla del mondo in cui vivono e di ciò che deve ancora accadere.',
          en: 'In the library, [[jaguar-d-saul|Saul]] shows Robin the Harley, the text behind Elbaph’s legends. Saul explains that people read it differently and imagine the sun god differently too. Saul tells her that tales of Nika are told around the world and share one detail: Nika appears laughing to a particular rhythm. Robin reads the three chapters. According to Saul, the third speaks of the world they live in and of events still to come.',
        },
      },
    },
    {
      episode: 1178,
      chapter: 1148,
      value: {
        title: { it: 'Trenta secondi', en: 'Thirty seconds' },
        body: {
          it: 'I Cavalieri divini scelgono Ronja, una dei bambini rapiti, come prima vittima: se [[jarul|Jarl]] non ordina di distruggere la scuola e la biblioteca entro trenta secondi, verrà lasciata cadere negli Inferi. Robin attacca [[shepherd-sommers|Sommers]] e gli spezza la schiena con le sue braccia, ma lui guarisce e il conto alla rovescia continua. Una copia di Robin lo getta giù dal ramo mentre la vera Robin prova a tagliare le frecce di Gunko. Sommers risale e la cattura con le sue spine, e sta per ucciderla quando [[scopper-gaban|Gabin]] gli taglia un braccio. A quel punto Jarl ha già detto ad [[ange|Ange]] di dare fuoco alla scuola.',
          en: 'The Knights of God pick Ronja, one of the kidnapped children, as the first to die: unless [[jarul|Jarul]] orders the school and the library destroyed within thirty seconds, she will be dropped into the Underworld. Robin attacks [[shepherd-sommers|Sommers]] and breaks his back with her arms, but he heals and the countdown goes on. A copy of Robin tackles him off the branch while the real Robin tries to cut Gunko’s arrows. Sommers climbs back and captures her in his thorns, and is about to kill her when [[scopper-gaban|Gaban]] cuts off his arm. By then Jarul has told [[ange|Ange]] to burn the school.',
        },
      },
    },
  ],
  'nefertari-vivi': [
    {
      episode: 67,
      value: {
        title: {
          it: 'Miss Wednesday è una principessa',
          en: 'Miss Wednesday is a princess',
        },
        body: {
          it: "Bibi ha viaggiato con la ciurma come Miss Wednesday, un'agente di Baroque Works pagata per guidare estranei nel pericolo, e nessuno a bordo sa ancora che è davvero Nefertari Bibi, principessa di un regno che si sta sfasciando dall'interno. Quando la verità le sfugge per sbaglio, due sicari appostati su un tetto vicino la sentono anche loro. [[monkey-d-luffy|Rufy]] si limita ad alzare le spalle davanti al pericolo; [[nami|Nami]] fissa un prezzo di un miliardo di berry per riportarla a casa, pagata o no. Tra loro, [[roronoa-zoro|Zoro]], [[usopp|Usop]] e [[sanji|Sanji]] non si chiedono mai se in cinque contro un'intera organizzazione sia un incontro alla pari.",
          en: 'She has been travelling with the crew as Miss Wednesday, a Baroque Works agent paid to guide strangers into danger, and no one aboard yet knows she is really Nefertari Vivi, princess of a kingdom coming apart from within. When the truth slips out of her by accident, two assassins perched on a nearby rooftop overhear it too. [[monkey-d-luffy|Luffy]] only shrugs at the danger; [[nami|Nami]] fixes a price of one billion berries to take her home regardless of payment. Between them, [[roronoa-zoro|Zoro]], [[usopp|Usopp]] and [[sanji|Sanji]] never once ask whether five against an entire organisation is a fair fight.',
        },
      },
    },
    {
      episode: 73,
      chapter: 120,
      value: {
        title: { it: 'Catturata da Mr. Five', en: 'Caught by Mr. 5' },
        body: {
          it: 'Mentre [[monkey-d-luffy|Rufy]] è bloccato sotto una roccia, [[mr-5|Mr. Five]] e [[miss-valentine|Miss Valentine]] escono dal bosco con [[karoo|Karl]], che hanno pestato. Bibi e [[usopp|Usop]] li attaccano, ma i due agenti li sconfiggono in fretta. Mr. Five mette Bibi a terra con un’esplosione e la afferra per il collo: non la ucciderà, dice, ma la porterà da [[mr-3|Mr. Three]].',
          en: 'While [[monkey-d-luffy|Luffy]] lies pinned under a rock, [[mr-5|Mr. 5]] and [[miss-valentine|Miss Valentine]] come out of the woods with [[karoo|Karoo]], whom they have beaten. Vivi and [[usopp|Usopp]] go for them, but the two agents soon put them down. Mr. 5 floors Vivi with a blast and grabs her by the neck: he will not kill her, he says, but take her to [[mr-3|Mr. 3]].',
        },
      },
    },
    {
      episode: 80,
      chapter: 132,
      value: {
        title: {
          it: 'Chiedere invece di combattere',
          en: 'Asking instead of fighting',
        },
        body: {
          it: 'Su un’isola invernale, dove la ciurma spera di trovare un medico per [[nami|Nami]], gli abitanti armati intimano ai pirati di andarsene, e uno di loro spara a [[sanji|Sanji]]. Bibi impedisce a Sanji di reagire e viene colpita lei. [[monkey-d-luffy|Rufy]] è pronto ad attaccarli tutti, ma Bibi lo trattiene e gli dice che non tutto si risolve combattendo. Lei e Rufy chiedono invece aiuto agli abitanti. Il loro capo li lascia sbarcare.',
          en: 'On a winter island, where the crew hopes to find a doctor for [[nami|Nami]], armed villagers order the pirates to leave, and one of them fires at [[sanji|Sanji]]. Vivi stops Sanji from hitting back and is shot herself. [[monkey-d-luffy|Luffy]] is ready to attack them all, but Vivi holds him back and tells him that not everything has to be settled with a fight. She and Luffy ask the villagers for help instead. Their leader lets them come ashore.',
        },
      },
    },
    {
      episode: 104,
      value: {
        title: {
          it: 'Mettere in gioco la vita insieme',
          en: 'Put our lives on the line together',
        },
        body: {
          it: "A Baroque Works arriva la notizia che il loro capo, Mr. Zero, è in realtà [[crocodile|Crocodile]], intenzionato a lasciare che Alabasta si sfasci da sola in guerra civile prima di impadronirsene del tutto. [[monkey-d-luffy|Rufy]] raggiunge Bibi ed espone il suo piano per battere Crocodile direttamente; lei lo definisce sconsiderato e insiste che sia solo la sua vita a dover essere rischiata, per risparmiare il suo popolo e i suoi amici. Rufy non accetta l'offerta. Le dice che gli amici devono mettere in gioco la vita insieme, altrimenti la parola non significa niente. Bibi non trova altra risposta che le lacrime.",
          en: 'Word reaches Baroque Works that their leader, Mr. 0, is really [[crocodile|Crocodile]], and that he means to let Alabasta tear itself apart in civil war before seizing it outright. [[monkey-d-luffy|Luffy]] catches up with Vivi and lays out his own plan to beat Crocodile directly; she calls it reckless and insists that only her own life should be risked, to spare her people and her friends alike. Luffy will not accept the offer. He tells her that friends are supposed to put their lives on the line together, or the word means nothing at all. Vivi has no answer for him but tears.',
        },
      },
    },
    {
      episode: 106,
      chapter: 170,
      value: {
        title: { it: 'Portata da Crocodile', en: 'Taken to Crocodile' },
        body: {
          it: 'Per le strade di Rainbase gli uomini di Baroque Works circondano Bibi. [[pell|Pell]] arriva a salvarla, ma Miss All Sunday sconfigge tutti e due e porta Bibi al casinò di [[crocodile|Crocodile]], dove [[monkey-d-luffy|Rufy]] e gli altri sono chiusi in una gabbia. Bibi si scaglia contro Crocodile, ma il corpo di lui diventa sabbia e il colpo non gli fa niente. Crocodile annuncia che il piano per distruggere Alabasta sta per cominciare.',
          en: 'In the streets of Rainbase, Baroque Works’ men surround Vivi. [[pell|Pell]] comes to her rescue, but Miss All Sunday beats them both and takes Vivi to [[crocodile|Crocodile]]’s casino, where [[monkey-d-luffy|Luffy]] and the others are shut in a cage. Vivi goes for Crocodile, but his body turns to sand and the blow does nothing to him. Crocodile announces that the plan to destroy her kingdom is about to begin.',
        },
      },
    },
    {
      episode: 108,
      chapter: 174,
      value: {
        event: 'a-call-from-mr-prince',
        title: {
          it: 'Fuori dalla stanza che si allaga',
          en: 'Out of the flooding room',
        },
        body: {
          it: 'Bibi vede la chiave della gabbia finire nella fossa sotto la stanza, dove uno dei Bananawani di [[crocodile|Crocodile]], i suoi coccodrilli giganti, la ingoia, ed entro un’ora l’acqua riempirà tutto. Poi la telefonata di qualcuno che si fa chiamare Mr. Prince spinge Crocodile a uscire dal casinò. Lei riesce a lasciare la stanza per cercare aiuto, ma il ponte del casinò crolla prima che possa attraversarlo. Si crede in trappola, finché [[sanji|Sanji]] non le spiega che l’ha fatto crollare lui, per tenere fuori i nemici.',
          en: 'Vivi sees the key to the cage drop into the pit below the room, where one of [[crocodile|Crocodile]]’s Bananawani, his giant crocodiles, swallows it, and within an hour water will fill the place. Then a phone call from someone calling himself Mr. Prince makes Crocodile leave the casino. She gets out of the room to look for help, but the casino’s bridge collapses before she can cross it. She thinks she is trapped, until [[sanji|Sanji]] tells her that he brought it down to keep their enemies out.',
        },
      },
    },
    {
      episode: 121,
      value: {
        title: {
          it: 'Gettata dalla scogliera, presa al volo',
          en: 'Thrown from the cliff, caught in the air',
        },
        body: {
          it: "Una tempesta di sabbia orchestrata da Crocodile acceca ribelli e guardie reali, spingendoli a spararsi a vicenda nella piazza del palazzo, e [[nefertari-cobra|Cobra]] ordina a Bibi di scappare. Lei rifiuta, ancora intenta ad avvertire tutti di una bomba che esploderà entro pochi minuti. Crocodile la afferra invece per il collo, deride i due anni passati a spiarlo dall'interno della sua stessa organizzazione, e la lascia cadere dalla scogliera sotto il palazzo verso quella che dovrebbe essere la sua morte. [[monkey-d-luffy|Rufy]] la afferra al volo prima che tocchi terra, poi torna subito indietro per finire quello che Crocodile ha iniziato.",
          en: 'A sandstorm engineered by Crocodile blinds the rebels and the royal guard into shooting at each other across the palace square, and [[nefertari-cobra|Cobra]] orders Vivi to run. She refuses, still trying to warn everyone about a bomb timed to explode within minutes. Crocodile grabs her by the throat instead, mocks the two years she spent spying inside his own organisation, and drops her from the cliff below the palace to what should be her death. [[monkey-d-luffy|Luffy]] catches her clean out of the air before she lands, then turns straight back to finish what Crocodile started.',
        },
      },
    },
    {
      episode: 129,
      value: {
        title: { it: "L'addio al porto", en: 'The harbour farewell' },
        body: {
          it: "[[bon-clay|Bon Kure]] attira su di sé la flotta della Marina che insegue la Going Merry, comprando la fuga della ciurma al prezzo della propria cattura. Bibi ha scelto di restare a ricostruire il suo regno invece di salpare con i pirati che l'hanno salvato, e arriva al porto solo per chiedere loro un'ultima cosa: se dovessero rivedersi, la considererebbero ancora un'amica? [[monkey-d-luffy|Rufy]] apre la bocca per rispondere ad alta voce, ma [[nami|Nami]] lo ferma: i marine in ascolto lo prenderebbero come una confessione. Così tutta la ciurma alza insieme il braccio sinistro, una X disegnata su ogni palmo, senza dire una parola.",
          en: '[[bon-clay|Bon Clay]] draws off the Marine fleet chasing the Going Merry, buying the crew’s escape at the cost of his own capture. Vivi has chosen to stay behind and rebuild her kingdom rather than sail on with the pirates who saved it, and she comes to the harbour only to ask them one last thing: if they ever meet again, will they still call her a friend? [[monkey-d-luffy|Luffy]] opens his mouth to answer aloud, but [[nami|Nami]] stops him: the watching Marines would hear it as a confession. So the whole crew raises its left arm together, an X inked across each palm, and says nothing at all.',
        },
      },
    },
    {
      episode: 885,
      chapter: 906,
      value: {
        event: 'old-friends-from-drum',
        title: { it: 'Vecchi amici di Drum', en: 'Old friends from Drum' },
        body: {
          it: 'Nella sala dove i reali si incontrano prima della Reverie, Bibi parla di [[monkey-d-luffy|Rufy]] con [[rebecca|Rebecca]] e [[shirahoshi|Shirahoshi]], altre due principesse i cui paesi sono stati aiutati dalla sua ciurma. Poi arriva [[wapol|Wapol]], ora re di un altro paese, e la tratta con arroganza. Da Drum arrivano [[dalton|Dolton]] e [[kureha|Kureha]]. Dolton, che ora è re anche lui, tiene testa al suo vecchio padrone. Bibi è felice di rivederli tutti e due.',
          en: 'In the hall where the royals meet before the Reverie, Vivi talks about [[monkey-d-luffy|Luffy]] with [[rebecca|Rebecca]] and [[shirahoshi|Shirahoshi]], two more princesses whose countries his crew has helped. Then [[wapol|Wapol]] turns up, now the king of another country, and he is rude to her. [[dalton|Dalton]] and [[kureha|Kureha]] arrive from Drum. Dalton, a king himself now, stands up to his old master. Vivi is happy to see the two of them again.',
        },
      },
    },
    {
      episode: 886,
      value: {
        title: {
          it: 'Una voce alzata alla Reverie',
          en: 'A voice raised at the Reverie',
        },
        body: {
          it: 'Alla Reverie, il Nobile Mondiale Charlos fa trascinare via [[shirahoshi|Shirahoshi]] da uno schiavo per tenerla come animale domestico, mentre la famiglia reale degli Uomini di Mare e ogni delegato presente restano immobili, troppo spaventati dalla legge dei Draghi Celesti per muovere un dito. Bibi non riesce a tacere: dice in faccia a [[rob-lucci|Lucci]] che lasciare che un uomo ne possieda un altro solo perché nato come un dio non ha alcun senso, poi gli si scaglia contro lei stessa piuttosto che restare a guardare. Ci vuole un altro Nobile Mondiale, vergognoso della propria stessa gente, per abbattere Charlos prima che le guardie la raggiungano.',
          en: 'At the Reverie, a World Noble named Charlos has [[shirahoshi|Shirahoshi]] dragged off the street by a slave to keep as a pet, while Fish-Man royalty and every delegate present stand frozen, too afraid of Celestial Dragon law to move a finger. Vivi cannot stay quiet: she tells [[rob-lucci|Lucci]] to his face that letting one man own another just because he was born a god makes no sense at all, then lunges at him herself rather than watch it happen. It takes another World Noble, one ashamed of his own kind, to strike Charlos down before the guards can reach her.',
        },
      },
    },
    {
      episode: 1120,
      chapter: 1086,
      value: {
        title: {
          it: 'Fuori dai denti di Wapol',
          en: "Out through Wapol's teeth",
        },
        body: {
          it: 'La notizia della sorte di suo padre non l’ha ancora raggiunta quando CP0 le spiega, con calma assoluta, che intendono venderla come proprietà a un Nobile Mondiale anche lei. Poi il muro accanto a lei semplicemente si apre: [[wapol|Wapol]], in fuga dal proprio stesso panico, l’ha masticato da parte a parte. Bibi gli salta in bocca prima che gli agenti possano reagire, e i due scappano insieme. Lasciano Mary Geoise da clandestini su una nave, e la principessa in fuga deve la propria salvezza proprio all’uomo che un tempo vide [[monkey-d-luffy|Rufy]] scacciare dal suo stesso regno.',
          en: 'Word of her father’s fate has not yet reached her when CP0 explains, quite calmly, that they mean to sell her off as property to some World Noble too. Then the wall beside her simply comes apart: [[wapol|Wapol]], fleeing in a panic of his own, has chewed straight through the stone. Vivi jumps into his mouth before the agents can react, and the two of them run. They leave Mary Geoise as stowaways on a ship, and the princess on the run owes her escape to the very man she once watched [[monkey-d-luffy|Luffy]] drive out of his own kingdom.',
        },
      },
    },
  ],
  'crocodile': [
    {
      episode: 92,
      chapter: 155,
      value: {
        title: { it: 'Sabbia a Nanohana', en: 'Sand at Nanohana' },
        body: {
          it: 'Dei pirati sono sbarcati a Nanohana, un porto di Alabasta, e saccheggiano la città. Poi arriva Crocodile, uno della Flotta dei Sette, e la gente grida il suo nome. Il capitano dei pirati lo deride e lo chiama il cane del Governo Mondiale. I pirati gli piantano le spade nel corpo e non riescono più a estrarle. Crocodile alza un braccio, e la sabbia si solleva in una tempesta che gira su sé stessa. Quando si posa, i pirati sono tutti morti, prosciugati e mezzi sepolti. Poco prima, nella sua base nascosta, aveva detto alla sua socia che dei pirati si sarebbe occupato lui, come uno della Flotta dei Sette.',
          en: 'Pirates have landed at Nanohana, a port of Alabasta, and are looting the town. Then Crocodile, one of the Seven Warlords, is there, and the people call out his name. The pirate captain mocks him as the World Government’s dog. The pirates drive their swords into him and cannot pull them out again. Crocodile raises his arm, and sand rises in a twisting storm. When it settles, every one of the pirates is dead, dried out and half buried. Earlier, at his hidden base, he told his partner that he would see to the pirates himself, as a Warlord.',
        },
      },
    },
    {
      episode: 108,
      chapter: 174,
      value: {
        title: { it: 'La chiave e l’allagamento', en: 'The key and the flood' },
        body: {
          it: 'Con quasi tutta la ciurma chiusa in una gabbia nel suo casinò, Crocodile mostra a [[nefertari-vivi|Bibi]] la chiave e la mette davanti a una scelta: fermare la guerra o salvare i suoi amici. Poi la chiave cade attraverso una botola in una fossa di Bananawani, i suoi coccodrilli giganti, e uno di loro la ingoia. Crocodile annuncia che entro un’ora l’acqua riempirà la stanza. Mentre sta per andarsene, riceve una chiamata sul lumacofono: dall’altra parte c’è qualcuno che si fa chiamare Mr. Prince.',
          en: 'With most of the crew locked in a cage in his casino, Crocodile shows [[nefertari-vivi|Vivi]] the key and puts a choice to her: stop the war or save her friends. Then the key falls through a trapdoor into a pit of Bananawani, his giant crocodiles, and one of them swallows it. Crocodile says that water will fill the room within an hour. As he is about to leave, he gets a call on his transponder snail from someone calling himself Mr. Prince.',
        },
      },
    },
    {
      episode: 111,
      value: {
        title: {
          it: 'Sepolto nelle sabbie mobili',
          en: 'Buried in the quicksand',
        },
        body: {
          it: "Tre minuti sono tutto il divertimento che [[monkey-d-luffy|Rufy]] merita ai suoi occhi; quando la clessidra finisce, Crocodile smette di giocare, prosciuga l'acqua dal suo braccio, lo trafigge e lo seppellisce vivo nelle sabbie mobili fuori Alubarna. Prima di andarsene, solleva un'altra tempesta di sabbia, puntata a sud verso la città di Yuba, solo per completare quello che la siccità su Alabasta aveva già iniziato. Se ne va convinto che il ragazzo sia finito. Non sa che l'acqua sta già tornando a scorrere a Yuba, né che un braccio testardo sta per trascinarsi fuori dalla sabbia proprio alle sue spalle.",
          en: 'Three minutes is all the amusement [[monkey-d-luffy|Luffy]] is worth to him; when the timer runs out, Crocodile stops playing, drains the water clean out of his arm, impales him, and buries him alive in the quicksand outside Alubarna. Before leaving, he raises one more sandstorm, aimed south at the town of Yuba, purely to finish what the drought over Alabasta had already started. He walks away certain the boy is finished. He has no idea that water is already flowing back into Yuba, or that a stubborn arm is about to drag itself out of the sand behind him.',
        },
      },
    },
    {
      episode: 126,
      chapter: 210,
      value: {
        event: 'rain-over-alubarna',
        title: {
          it: 'Attraverso il soffitto, nella pioggia',
          en: 'Through the ceiling, into the rain',
        },
        body: {
          it: 'Sottoterra, nella tomba reale che crolla, Crocodile crede di aver già vinto: [[nefertari-cobra|Cobra]], Miss All Sunday e persino [[monkey-d-luffy|Rufy]] giacciono immobili intorno a lui. Poi Rufy si rialza. Il suo uncino, la sua sabbia, ogni trucco che possiede non spiegano come un ragazzo che ha avvelenato e sepolto due volte sia ancora in piedi, tanto meno che riesca a colpirlo tanto forte da scaraventarlo tra le rovine. Rufy alla fine lo scaglia attraverso il soffitto e per centinaia di metri nel cielo sopra Alubarna. Ricade a pezzi in strada, e per la prima volta in tre anni comincia a piovere sulla città che ha cercato di conquistare.',
          en: 'Underground, in the crumbling royal tomb, Crocodile believes he has already won: [[nefertari-cobra|Cobra]], Miss All Sunday and even [[monkey-d-luffy|Luffy]] all lie still around him. Then Luffy gets up. Crocodile’s hook, his sand, every trick he owns fail to explain how a boy he poisoned and buried twice is still standing, let alone landing punches that send him through the ruins. Luffy finally drives him clean through the ceiling and hundreds of feet into the sky above Alubarna. He comes down broken in the street below, and for the first time in three years, rain begins to fall on the city he tried to take.',
        },
      },
    },
    {
      episode: 475,
      value: {
        title: {
          it: 'Un signore della guerra che non si allea con nessuno',
          en: 'A warlord who teams up with nobody',
        },
        body: {
          it: "A Marineford, Sengoku ordina che l'esecuzione proceda non appena le forze di Barbabianca raggiungono la piazza, e i boia alzano le lame su [[portgas-d-ace|Ace]]. Prima che possano calare, un'ondata di sabbia dall'altro capo della piazza li spazza via dalla piattaforma. Crocodile non offre alleanza né scuse: si rifiuta soltanto di lasciare che i marine vincano così a buon mercato, e quando [[donquixote-doflamingo|Do Flamingo]] lo deride per l'interferenza, risponde che non si allea con nessuno, tanto meno con Barbabianca. Quali che siano le sue ragioni, un'esecuzione che doveva concludersi in pochi secondi si è appena guadagnata un po' più di tempo.",
          en: 'At Marineford, Sengoku orders the execution to proceed the moment Whitebeard’s forces reach the plaza, and the executioners raise their blades over [[portgas-d-ace|Ace]]. Before the swords can fall, a wave of sand from across the square knocks them clean off the platform. Crocodile offers no ally and no apology: he simply refuses to let the Marines win this cheaply, and when [[donquixote-doflamingo|Doflamingo]] mocks him for the interference, he answers that he is teaming up with nobody, least of all Whitebeard. Whatever his reasons, an execution due to finish in seconds has just bought itself a little more time.',
        },
      },
    },
    {
      episode: 1086,
      value: {
        event: 'the-wrong-name-on-the-door',
        title: {
          it: 'Capo Ufficiale della gilda di un pagliaccio',
          en: "Chief Officer of a clown's guild",
        },
        body: {
          it: "A Karai Bari arriva la notizia che dei volantini per qualcosa chiamato Cross Guild circolano con [[buggy|Bagy]] al centro, più grande in ogni immagine dei due uomini che in realtà la dirigono. Crocodile e [[dracule-mihawk|Mihawk]] arrivano pronti a ucciderlo per l'umiliazione, finché non notano cosa hanno ottenuto davvero quei manifesti: dipingere un pagliaccio innocuo come il nuovo Imperatore del Mare, lasciando loro la libertà di agire nell'ombra come suoi Capi Ufficiali. Decidono insieme che una gilda di cacciatori di taglie costruita sulla faccia di qualcun altro gli va benissimo, e lasciano a Bagy la vita e il suo nuovo titolo.",
          en: 'Word reaches Karai Bari Island that flyers for something called Cross Guild have been circulating with [[buggy|Buggy]] front and centre, larger in every picture than either of the two men who actually run it. Crocodile and [[dracule-mihawk|Mihawk]] arrive ready to kill him for the humiliation, until they notice what the posters have actually done: painted an unthreatening clown as the newest Emperor of the Sea, and left themselves free to work from the shadows as its Chief Officers. Together they decide a bounty-hunting guild built on someone else’s face suits them just fine, and let Buggy keep his life and his new title.',
        },
      },
    },
  ],
  'brogy': [
    {
      episode: 71,
      chapter: 116,
      value: {
        title: {
          it: 'Il guerriero più forte di Erbaf',
          en: 'The strongest warrior of Elbaph',
        },
        body: {
          it: 'A Little Garden un gigante chiede a [[nami|Nami]] e [[usopp|Usop]] dell’alcol. Un dinosauro lo morde alle spalle, e lui gli stacca la testa e dice di chiamarsi Brogi, il guerriero più forte di Erbaf. Chiama i due suoi ospiti, e loro sono così spaventati che fanno i morti. A casa sua arrostisce carne di dinosauro per loro. È nel mezzo di un duello che dura da cent’anni contro un altro gigante, [[dorry|Dori]], e ogni volta che il vulcano dell’isola erutta i due si affrontano di nuovo.',
          en: 'On Little Garden a giant asks [[nami|Nami]] and [[usopp|Usopp]] for alcohol. A dinosaur bites him from behind, and he cuts off its head and says his name is Brogy, the strongest warrior of Elbaph. He calls the two his guests, and they are so frightened that they play dead. At his home he roasts dinosaur meat for them. He is in the middle of a duel that has lasted a hundred years against another giant, [[dorry|Dorry]], and each time the island’s volcano erupts the two face each other again.',
        },
      },
    },
    {
      // Chapter 126 alone: no summary of episode 76 shows him free, and the
      // wax swords are the manga's (#2144).
      episode: 76,
      chapter: 126,
      source: 'chapter',
      value: {
        title: { it: 'Libero dalla cera', en: 'Free of the wax' },
        body: {
          it: '[[mr-3|Mr. Three]] ha inchiodato Brogi a terra con spade di cera piantate nelle mani e nei piedi, mentre [[nami|Nami]], [[roronoa-zoro|Zoro]] e [[nefertari-vivi|Bibi]] diventano piano piano statue di cera sul suo candelabro. [[monkey-d-luffy|Rufy]] dà fuoco al candelabro con i capelli in fiamme di Mr. Three, e il fuoco libera i tre, che sconfiggono [[mr-5|Mr. Five]] e [[miss-valentine|Miss Valentine]]. Brogi si libera dalle spade e raggiunge la ciurma: restano ancora due nemici.',
          en: '[[mr-3|Mr. 3]] has pinned Brogy to the ground with wax swords through his hands and feet, while [[nami|Nami]], [[roronoa-zoro|Zoro]] and [[nefertari-vivi|Vivi]] slowly turn into wax statues on his candle stand. [[monkey-d-luffy|Luffy]] sets the stand alight with Mr. 3’s burning hair, and the fire frees the three, who beat [[mr-5|Mr. 5]] and [[miss-valentine|Miss Valentine]]. Brogy pulls himself free of the swords and walks over to the Straw Hats: two enemies are still standing.',
        },
      },
    },
    {
      episode: 77,
      chapter: 129,
      value: {
        title: { it: 'Dori si risveglia', en: 'Dorry wakes up' },
        body: {
          it: 'Brogi piange su [[dorry|Dori]], convinto di averlo ucciso in un duello truccato da qualcun altro. Poi Dori si risveglia: il colpo di Brogi lo ha soltanto stordito. I due giganti salutano la ciurma dalla riva. Quando l’enorme pesce che sorveglia l’uscita da Little Garden inghiotte la Going Merry, colpiscono insieme con le loro armi consumate e squarciano il pesce da un capo all’altro, aprendo alla nave una strada dritta verso il mare. La ciurma riparte verso Alabasta, e i giganti la guardano allontanarsi.',
          en: 'Brogy weeps over [[dorry|Dorry]], whom he believes he has killed in a duel someone rigged. Then Dorry wakes up: Brogy’s blow only knocked him out. The two giants see the crew off from the shore. When the huge fish that guards the way out of Little Garden swallows the Going Merry, they strike together with their worn weapons and cut the fish open from end to end, giving the ship a straight path out to sea. The crew sails on towards Alabasta, and the giants watch them go.',
        },
      },
    },
    {
      episode: 1180,
      chapter: 1150,
      value: {
        title: { it: 'Re demoni', en: 'Demon kings' },
        body: {
          it: '[[im|Im]], che parla attraverso il corpo di [[gunko|Gunko]], osserva che Erbaf non ha un re da quando [[harald|Harald]] è morto e decide che [[dorry|Dori]] e Brogi saranno i nuovi re di Erbaf, come demoni. Brogi afferra il corpo di Gunko, e Im gli spara via una mano, apre un cerchio magico sotto i suoi piedi e lo lega a sé: immortalità e una forza immensa in cambio di parte della sua vita. Brogi esce dal cerchio trasformato in un demone, e anche Dori si trasforma, insieme ai membri dei Pirati Giganti Guerrieri che sono vicini. Ricevono l’ordine di uccidere [[jarul|Jarl]], che si rifiuta di scappare.',
          en: '[[im|Im]], speaking through the body of [[gunko|Gunko]], notes that Elbaph has had no king since [[harald|Harald]] died and decides that [[dorry|Dorry]] and Brogy will be Elbaph’s new kings, as demons. Brogy grabs Gunko’s body, and Im shoots off his hand, opens a magic circle beneath his feet and binds him to Im: immortality and immense strength in exchange for part of his lifespan. Brogy comes out of the circle a demon, and Dorry is transformed too, together with the nearby members of the Giant Warrior Pirates. They are ordered to kill [[jarul|Jarul]], who refuses to run away.',
        },
      },
    },
  ],
  'crocus': [
    {
      episode: 62,
      chapter: 105,
      value: {
        title: {
          it: 'Un guardiano del faro dentro una balena',
          en: 'A lighthouse keeper inside a whale',
        },
        body: {
          it: 'La balena ai piedi di Reverse Mountain inghiotte la Going Merry intera, e nel suo stomaco la ciurma trova un’isoletta sotto quello che sembra un cielo aperto. Ci vive un vecchio che si presenta come Crocus, il guardiano del faro dei Promontori Gemelli. Quando la balena comincia a sbattere la testa contro la Red Line, lui va in una stanza dove una siringa gigante gli permette di sedarla. Due sconosciuti armati di bazooka sono entrati per uccidere la balena e prenderne la carne. Crocus si prende il colpo con il proprio corpo, e [[monkey-d-luffy|Rufy]] li mette fuori combattimento tutti e due. La balena è [[laboon|Lovon]], e Crocus racconta che da cinquant’anni aspetta una ciurma di pirati.',
          en: 'The whale at the foot of Reverse Mountain swallows the Going Merry whole, and in its stomach the crew finds a small island under what looks like open sky. On it lives an old man who introduces himself as Crocus, the keeper of the Twin Cape lighthouse. When the whale starts ramming its head against the Red Line, he goes to a room where a giant syringe lets him sedate it. Two strangers with bazookas have got inside to kill the whale for its meat. Crocus takes their shot with his own body, and [[monkey-d-luffy|Luffy]] knocks them both out. The whale is [[laboon|Laboon]], and Crocus says it has been waiting fifty years for a crew of pirates.',
        },
      },
    },
    {
      episode: 400,
      chapter: 506,
      value: {
        title: {
          it: 'Il medico della ciurma di Roger',
          en: 'The doctor of Roger’s crew',
        },
        body: {
          it: 'Tornati al bar sull’Arcipelago Sabaody, [[silvers-rayleigh|Rayleigh]] racconta alla ciurma gli anni in cui navigava come vicecapitano di [[gold-roger|Gold Roger]]. Quattro anni prima di morire, Roger si è ammalato di un male che nessuno sapeva curare, e la sua ciurma ha chiesto a Crocus, all’ingresso della Rotta Maggiore, di unirsi a loro. Crocus ha tenuto a bada la malattia come medico di bordo per tre anni, finché non hanno attraversato tutta la Rotta Maggiore. Si era unito a loro, dice Rayleigh, per cercare un’altra ciurma: quella di [[brook|Brook]], che aveva lasciato [[laboon|Lovon]] al capo.',
          en: 'Back at the bar on the Sabaody Archipelago, [[silvers-rayleigh|Rayleigh]] tells the crew about the years he sailed as [[gold-roger|Gold Roger]]’s first mate. Four years before his death, Roger fell ill with a disease no one could cure, and his crew asked Crocus, at the entrance to the Grand Line, to come with them. Crocus kept the illness in check as their ship’s doctor for three years, until they had crossed the whole Grand Line. He joined them, Rayleigh says, to look for another crew: [[brook|Brook]]’s, the one that left [[laboon|Laboon]] at the cape.',
        },
      },
    },
  ],
  'igaram': [
    {
      episode: 64,
      chapter: 114,
      value: {
        title: { it: 'Benvenuti a Whisky Peak', en: 'Welcome to Whisky Peak' },
        body: {
          it: 'Igaram, che si fa chiamare Igarappoi, accoglie la ciurma a Whisky Peak, e tutta la città organizza un banchetto per i pirati. [[nami|Nami]] e [[roronoa-zoro|Zoro]] battono gli abitanti a chi beve di più, [[usopp|Usop]] racconta le sue storie, [[sanji|Sanji]] si siede tra le donne e [[monkey-d-luffy|Rufy]] mangia. Quando la ciurma è crollata, Igaram smette di recitare. È Mr. Eight della Baroque Works, e la città è piena di cacciatori di taglie. Ordina di prendere i pirati vivi, perché un capitano morto vale meno dei trenta milioni di berry che pendono sulla testa di Rufy. Poi Zoro, che non si è mai addormentato, li chiama dall’alto di un tetto.',
          en: 'Igaram, calling himself Igarappoi, welcomes the crew to Whisky Peak, and the whole town throws a feast for the pirates. [[nami|Nami]] and [[roronoa-zoro|Zoro]] outdrink the townspeople, [[usopp|Usopp]] tells his stories, [[sanji|Sanji]] sits among the women and [[monkey-d-luffy|Luffy]] eats. Once the crew has passed out, Igaram drops the act. He is Mr. 8 of Baroque Works, and the town is full of bounty hunters. He orders the pirates taken alive, because a dead captain is worth less than the thirty million berries on Luffy’s head. Then Zoro, who never fell asleep, calls down to them from a rooftop.',
        },
      },
    },
    {
      episode: 66,
      chapter: 114,
      value: {
        title: { it: 'Una richiesta al nemico', en: 'A request to the enemy' },
        body: {
          it: 'Messo al tappeto da [[roronoa-zoro|Zoro]], Igaram si rimette in piedi e si trova alle spalle due agenti ufficiali della Baroque Works, [[mr-5|Mr. Five]] e [[miss-valentine|Miss Valentine]]. Sono venuti a uccidere le spie che un regno ha infiltrato nell’organizzazione: Igaram e la principessa che serve. Igaram attacca Mr. Five e le grida di scappare, e Mr. Five lo abbatte con un’esplosione. Ferito gravemente, afferra la gamba di Zoro e lo supplica di proteggere la principessa al posto suo, promettendo che il suo regno lo ricompenserà. Da un tetto, [[nami|Nami]] fa il suo prezzo: un miliardo di berry.',
          en: 'Cut down by [[roronoa-zoro|Zoro]], Igaram gets back on his feet and finds two officer agents of Baroque Works behind him, [[mr-5|Mr. 5]] and [[miss-valentine|Miss Valentine]]. They have come to kill the spies a kingdom slipped into the organisation: Igaram and the princess he serves. Igaram attacks Mr. 5 and shouts to her to run, and Mr. 5 brings him down with an explosion. Badly hurt, he grabs Zoro’s leg and begs him to protect the princess in his place, promising that her kingdom will reward him. From a rooftop, [[nami|Nami]] names her price: a billion berries.',
        },
      },
    },
    {
      episode: 67,
      chapter: 114,
      value: {
        title: { it: 'La nave esca', en: 'The decoy ship' },
        body: {
          it: 'Igaram torna dalla ciurma travestito da [[nefertari-vivi|Bibi]], con tre manichini vestiti come i Cappelli di Paglia. Ora che il segreto della principessa è venuto fuori, la Baroque Works le manderà dietro i suoi sicari. Il suo piano è puntare dritto su Alabasta con l’Eternal Pose della principessa e attirare gli inseguitori su di sé, mentre lei viaggia con i pirati di isola in isola seguendo il Log Pose. [[monkey-d-luffy|Rufy]] accetta di riportarla a casa. Igaram la saluta al porto e salpa. Pochi istanti dopo la sua nave esplode in una palla di fuoco, e Rufy corre a radunare la ciurma sulla Going Merry.',
          en: 'Igaram comes back to the crew dressed as [[nefertari-vivi|Vivi]], carrying three dummies dressed as the Straw Hats. Now that the princess’s secret is out, Baroque Works will send assassins after her. His plan is to sail straight for Alabasta with her Eternal Pose and draw the pursuers onto himself, while she travels with the pirates from island to island along the Log Pose. [[monkey-d-luffy|Luffy]] agrees to take her home. Igaram says goodbye at the harbour and sets sail. Moments later his ship blows up in a ball of fire, and Luffy runs to get the crew aboard the Going Merry.',
        },
      },
    },
    {
      episode: 111,
      chapter: 180,
      value: {
        title: { it: 'Ancora vivo', en: 'Still alive' },
        body: {
          it: 'L’esplosione che ha distrutto la nave di Igaram mentre lasciava Whisky Peak non lo ha ucciso. È riuscito a tornare ad Alabasta. Mentre i ribelli marciano verso la capitale, e la ciurma corre per portarci [[nefertari-vivi|Bibi]] in tempo per fermarli, Igaram sa di dover fare in fretta anche lui, se vuole fermare la guerra civile prima che sia troppo tardi.',
          en: 'The explosion that blew up Igaram’s ship as he sailed from Whisky Peak did not kill him. He has made it back to Alabasta. While the rebels ride towards the capital, and the crew races to bring [[nefertari-vivi|Vivi]] there in time to stop them, Igaram knows he has to hurry too, if the civil war is to be stopped before it is too late.',
        },
      },
    },
  ],
  // The Alabasta leads and seat holders that had no chronicle (#2129).
  'mr-3': [
    {
      episode: 70,
      chapter: 120,
      value: {
        title: { it: 'Ordini in vacanza', en: 'Orders on holiday' },
        body: {
          it: 'Mr. Three è in vacanza su un’isola con la sua socia [[miss-goldenweek|Miss Golden Week]] e beve tè. Lei ha da giorni i nuovi ordini del capo, ma non glielo ha detto. Quando finalmente li legge, lui scopre che [[mr-5|Mr. Five]] è stato sconfitto. Non si stupisce: per lui Mr. Five è uno sciocco che si è fidato troppo dei poteri del suo frutto del diavolo. Decide di andare a cercare chi lo ha battuto, per insegnargli cosa significa mettersi contro la loro organizzazione.',
          en: 'Mr. 3 is on holiday on an island with his partner [[miss-goldenweek|Miss Goldenweek]], drinking tea. She has had the boss’s next orders for days, but has not told him. When he reads them at last, he learns that [[mr-5|Mr. 5]] has been beaten. He is not surprised: to him Mr. 5 is a fool who trusted too much in the powers of his devil fruit. He decides to go after whoever beat him and teach them what it means to make an enemy of their organisation.',
        },
      },
    },
    {
      episode: 73,
      chapter: 120,
      value: {
        title: { it: 'Un’opera d’arte di cera', en: 'A work of art in wax' },
        body: {
          it: 'A Little Garden, Mr. Three si è costruito una casa di cera in mezzo alla giungla. [[mr-5|Mr. Five]] e [[miss-valentine|Miss Valentine]], che non sono riusciti a uccidere [[nefertari-vivi|Bibi]], lo trovano lì a bere tè, e lui offre loro una seconda occasione. Il suo bersaglio è più grosso dei pirati: i due giganti, sulle cui teste pende ancora la taglia di cento anni fa. L’esplosione nella bevanda di [[dorry|Dori]] faceva parte del suo piano. Quando [[brogy|Brogi]] abbatte Dori e piange per la vittoria, Mr. Three si fa avanti, si presenta e gli indica i piedi, già bloccati nella cera. Poi lo inchioda a terra e annuncia che ne farà un’opera d’arte.',
          en: 'On Little Garden, Mr. 3 has built himself a house of wax in the middle of the jungle. [[mr-5|Mr. 5]] and [[miss-valentine|Miss Valentine]], who failed to kill [[nefertari-vivi|Vivi]], find him there drinking tea, and he offers them a second chance. His target is bigger than the pirates: the two giants, whose bounties from a hundred years ago are still valid. The explosion in [[dorry|Dorry]]’s drink was part of his plan. When [[brogy|Brogy]] fells Dorry and weeps over his victory, Mr. 3 steps out, introduces himself and points at the giant’s feet, already locked in wax. Then he pins him to the ground and announces that he will make a work of art out of him.',
        },
      },
    },
    {
      episode: 76,
      chapter: 126,
      value: {
        title: { it: 'Acceso dai suoi capelli', en: 'Lit by his own hair' },
        body: {
          it: '[[nefertari-vivi|Bibi]], [[nami|Nami]] e [[roronoa-zoro|Zoro]] si stanno trasformando in statue di cera sul candelabro gigante di Mr. Three, quando lui si chiude in un’armatura di cera per affrontare [[monkey-d-luffy|Rufy]]. [[usopp|Usop]] e [[karoo|Karl]] fanno girare intorno al candelabro una corda imbevuta d’olio. Rufy afferra Mr. Three per i capelli a forma di tre, che bruciano come uno stoppino, e li usa per dare fuoco alla corda. Le fiamme sciolgono la cera, e Bibi, Nami e Zoro ne escono vivi. Mr. Three scappa nella foresta, ma Rufy lo insegue e lo batte. Intanto [[sanji|Sanji]], partito a cercare gli altri, si imbatte nella sua casa di cera.',
          en: '[[nefertari-vivi|Vivi]], [[nami|Nami]] and [[roronoa-zoro|Zoro]] are turning into wax statues on Mr. 3’s giant candle stand when he shuts himself inside a suit of wax armour to fight [[monkey-d-luffy|Luffy]]. [[usopp|Usopp]] and [[karoo|Karoo]] run an oil-soaked rope around the stand. Luffy grabs Mr. 3 by his three-shaped hair, which burns like a wick, and uses it to set the rope alight. The fire melts the wax, and Vivi, Nami and Zoro walk out of the flames. Mr. 3 runs off into the forest, but Luffy chases him down and beats him. Meanwhile [[sanji|Sanji]], out looking for the others, stumbles on his house of wax.',
        },
      },
    },
    {
      episode: 104,
      chapter: 166,
      value: {
        title: { it: 'Nessuna seconda occasione', en: 'No second chance' },
        body: {
          it: 'Mr. Three si infila nella riunione degli agenti ufficiali a Rain Dinners subito dopo che il capo, Mr. Zero, ha rivelato di essere [[crocodile|Crocodile]]. È venuto a chiedere un’altra occasione. Chiedendola, si lascia sfuggire che i Cappelli di Paglia e [[nefertari-vivi|Bibi]] sono ancora vivi, mentre il capo li credeva morti. Crocodile non gliela concede. Lo afferra per il collo, gli prosciuga tutta l’acqua dal corpo e lo getta nella fossa dei suoi Bananawani, i coccodrilli giganti tenuti sotto il casinò.',
          en: 'Mr. 3 slips into the officer agents’ meeting at Rain Dinners just after the boss, Mr. 0, has shown them that he is [[crocodile|Crocodile]]. He has come to ask for another chance. In asking, he gives away that the Straw Hats and [[nefertari-vivi|Vivi]] are still alive, though the boss believed them dead. Crocodile does not give him the chance. He grabs Mr. 3 by the neck, drains the water out of his body and drops him into the pit of his Bananawani, the giant crocodiles kept under the casino.',
        },
      },
    },
    {
      episode: 109,
      chapter: 176,
      value: {
        title: { it: 'Una via d’uscita di cera', en: 'A way out made of wax' },
        body: {
          it: 'Sotto il casinò di [[crocodile|Crocodile]], [[sanji|Sanji]] cerca la chiave della gabbia in cui è chiusa la ciurma, e per averla prende a calci i Bananawani, i coccodrilli giganti. Dallo stomaco di uno di loro salta fuori Mr. Three, vivo. La chiave è lì con lui, ma Mr. Three la getta via. [[usopp|Usop]] ha un’idea: con la sua cera Mr. Three può aprire la gabbia lui stesso. Quando Crocodile ritorna, la gabbia è vuota.',
          en: 'Under [[crocodile|Crocodile]]’s casino, [[sanji|Sanji]] is after the key to the cage that holds the crew, and he kicks the Bananawani, the giant crocodiles, to get it. Out of the stomach of one of them comes Mr. 3, alive. The key is there with him, but Mr. 3 throws it away. [[usopp|Usopp]] has an idea: with his wax, Mr. 3 can open the cage himself. When Crocodile comes back, the cage is empty.',
        },
      },
    },
    {
      episode: 424,
      chapter: 527,
      value: {
        title: {
          it: 'Una cella nell’inferno delle bestie demoniache',
          en: 'A cell in the Wild Beast Hell',
        },
        body: {
          it: 'Mr. Three è prigioniero a Impel Down, il grande carcere del Governo Mondiale sotto il mare. La sua cella è al secondo livello, l’inferno delle bestie demoniache, dove animali enormi si aggirano tra i corridoi. Oggi le belve sono più agitate del solito e ruggiscono davanti alle sbarre. Mr. Three non può fare altro che restare seduto dietro le sbarre e aspettare. Molto più in alto, [[monkey-d-luffy|Rufy]] e [[buggy|Bagy]] stanno precipitando di livello in livello verso il suo piano.',
          en: 'Mr. 3 is a prisoner in Impel Down, the World Government’s great prison beneath the sea. His cell is on the second level, the Wild Beast Hell, where huge animals prowl the corridors. Today the beasts are wilder than usual and roar in front of the bars. Mr. 3 can do nothing but sit behind the bars and wait. Far above him, [[monkey-d-luffy|Luffy]] and [[buggy|Buggy]] are falling level by level towards his floor.',
        },
      },
    },
    {
      episode: 449,
      chapter: 546,
      value: {
        title: {
          it: 'Un muro contro il veleno',
          en: 'A wall against the poison',
        },
        body: {
          it: 'I prigionieri in fuga da Impel Down sono vicini all’uscita quando li raggiunge [[magellan|Magellan]], il direttore del carcere. La sua idra di veleno si abbatte su [[monkey-d-luffy|Rufy]], e Mr. Three alza un muro di cera che il veleno non riesce ad attraversare. Rufy resta indietro a trattenere il direttore, con Mr. Three e qualche altro prigioniero al suo fianco. Poi Rufy chiede a Mr. Three qualcosa di più: uno strato di cera su pugni e piedi. Così Rufy può finalmente colpire Magellan senza toccare il veleno.',
          en: 'The prisoners breaking out of Impel Down are close to the exit when [[magellan|Magellan]], the chief warden, catches up with them. His poison hydra comes down on [[monkey-d-luffy|Luffy]], and Mr. 3 throws up a wall of wax that the poison cannot get through. Luffy stays behind to hold the warden back, with Mr. 3 and a few other prisoners beside him. Then Luffy asks Mr. 3 for more: a coat of wax over his fists and feet. With it, Luffy can finally hit Magellan without touching the poison.',
        },
      },
    },
    {
      episode: 480,
      chapter: 571,
      value: {
        title: { it: 'Una chiave per Ace', en: 'A key for Ace' },
        body: {
          it: 'A Marineford, uno dei boia sul patibolo di [[portgas-d-ace|Ace]] è Mr. Three travestito. Messo fuori combattimento con gli altri, rinviene proprio quando [[monkey-d-luffy|Rufy]] arriva in cima con la chiave delle manette di Ace. [[borsalino|Kizaru]] la spezza con un raggio di luce, [[sengoku|Sengoku]] si trasforma in un Buddha gigante per schiacciarli e il patibolo crolla sotto il fuoco della Marina. In mezzo a tutto questo, Mr. Three modella una nuova chiave di cera e la mette in mano a Rufy.',
          en: 'At Marineford, one of the executioners on [[portgas-d-ace|Ace]]’s scaffold is Mr. 3 in disguise. Knocked out with the others, he comes to just as [[monkey-d-luffy|Luffy]] reaches the top with the key to Ace’s handcuffs. [[borsalino|Kizaru]] shatters the key with a beam of light, [[sengoku|Sengoku]] turns into a giant Buddha to crush them, and the scaffold comes down under the Marines’ fire. In the middle of it all, Mr. 3 shapes a new key out of wax and puts it in Luffy’s hand.',
        },
      },
    },
  ],
  'bon-clay': [
    {
      episode: 78,
      chapter: 133,
      value: {
        title: { it: 'Mandato contro Mr. Three', en: 'Sent after Mr. 3' },
        body: {
          it: 'Ad Alabasta una nave è pronta a salpare, e il suo capitano viene chiamato a bordo. È Mr. Two Bon Kure di Baroque Works, un ballerino con un cappotto a forma di cigno. I suoi ordini lo mandano a Little Garden, dove [[mr-3|Mr. Three]] è andato a uccidere la principessa e i pirati che viaggiano con lei. Bon Kure non è mandato ad aiutarlo. Il suo compito è occuparsi proprio di Mr. Three.',
          en: 'In Alabasta, a ship is ready to sail and its captain is called aboard. He is Bon Clay of Baroque Works, known as Mr. 2: a dancer in a swan coat. His orders send him to Little Garden, where [[mr-3|Mr. 3]] went to kill the princess and the pirates travelling with her. Bon Clay is not being sent to help him. His job is to deal with Mr. 3 himself.',
        },
      },
    },
    {
      episode: 92,
      chapter: 156,
      value: {
        title: {
          it: 'Un amico ripescato dal mare',
          en: 'A friend fished out of the sea',
        },
        body: {
          it: 'In una nube di vapore vulcanico, [[monkey-d-luffy|Rufy]] e [[usopp|Usop]] ripescano dal mare un uomo che sta annegando: un ballerino vestito da cigno, che ha mangiato un frutto del diavolo e non sa nuotare. Mentre aspetta la sua nave, mostra alla ciurma il suo potere: gli basta toccare il viso di qualcuno con la mano destra per prendere quella faccia come sua. Copia tutti tranne [[sanji|Sanji]], che è in cucina, e Rufy, Usop e [[tony-tony-chopper|Chopper]] lo adorano. Quando la sua nave viene a prenderlo se ne va da amico, e i suoi uomini lo salutano come Mr. Two Bon Kure. La ciurma capisce di aver appena regalato le proprie facce a un agente ufficiale di Baroque Works.',
          en: 'In a cloud of volcanic steam, [[monkey-d-luffy|Luffy]] and [[usopp|Usopp]] pull a drowning man out of the sea: a dancer dressed as a swan, who ate a devil fruit and cannot swim. While he waits for his ship, he shows the crew his power: a touch of his right hand on someone’s face, and he can take that face as his own. He copies every one of them except [[sanji|Sanji]], who is in the kitchen, and Luffy, Usopp and [[tony-tony-chopper|Chopper]] are delighted with him. When his ship comes for him he leaves as their friend, and his men hail him as Mr. 2 Bon Clay. The crew realises they have just given their faces to an officer agent of Baroque Works.',
        },
      },
    },
    {
      episode: 107,
      chapter: 172,
      value: {
        title: {
          it: 'Il re che incendia Nanohana',
          en: 'The king who burns Nanohana',
        },
        body: {
          it: 'Con il vero re portato via dal palazzo, Bon Kure entra nel porto di Nanohana con la faccia di [[nefertari-cobra|Cobra]] e una scorta di guardie armate. Parlando da re, annuncia che Nanohana deve essere distrutta. [[kohza|Kosa]], il capo dei ribelli, arriva ad affrontarlo e viene colpito da una delle guardie. Una nave si schianta nel porto con a bordo [[mr-1|Mr. One]] e [[miss-doublefinger|Miss Double Finger]], e la città va in fiamme. Un ragazzino che ha capito l’inganno viene abbattuto da Mr. One e Miss Double Finger prima di poterlo dire a qualcuno. Ferito, Kosa ordina ai ribelli di marciare su Alubarna.',
          en: 'With the real king carried off from the palace, Bon Clay walks into the port of Nanohana wearing [[nefertari-cobra|Cobra]]’s face, with an escort of armed guards. Speaking as the king, he announces that Nanohana is to be destroyed. [[kohza|Kohza]], the rebel leader, comes to face him and is shot by one of the guards. A ship crashes into the harbour with [[mr-1|Mr. 1]] and [[miss-doublefinger|Miss Doublefinger]] aboard, and the town goes up in flames. A boy who sees through the disguise is struck down by Mr. 1 and Miss Doublefinger before he can tell anyone. Wounded, Kohza orders the rebels to march on Alubarna.',
        },
      },
    },
    {
      episode: 116,
      chapter: 189,
      value: {
        title: { it: 'La faccia di Nami', en: 'Nami’s face' },
        body: {
          it: 'Nelle strade di Alubarna, Bon Kure e [[sanji|Sanji]] si affrontano calcio contro calcio, e nessuno dei due cede. Bon Kure trova il punto debole di Sanji: ogni volta che prende la faccia di [[nami|Nami]], Sanji non riesce a colpirlo. Ma Sanji si accorge che per attaccare Bon Kure deve tornare alla sua faccia, e aspetta quei momenti. Alla fine Bon Kure finisce a terra e si dichiara sconfitto, convinto che Baroque Works lo ucciderà per aver perso. Sanji gli tende la mano per il bel combattimento. Bon Kure la stringe in lacrime: questa, pensa, è l’amicizia che nasce dalla lotta.',
          en: 'In the streets of Alubarna, Bon Clay and [[sanji|Sanji]] fight kick for kick, and neither gives way. Bon Clay finds Sanji’s weak spot: whenever he takes [[nami|Nami]]’s face, Sanji cannot bring himself to hit him. But Sanji notices that Bon Clay has to switch back to his own face to attack, and he waits for those moments. In the end Bon Clay is knocked flat and admits defeat, sure that Baroque Works will kill him for losing. Sanji offers him his hand for a good fight. Bon Clay takes it, in tears: this, he tells himself, is the friendship of a fight.',
        },
      },
    },
    {
      episode: 129,
      chapter: 215,
      value: {
        title: { it: 'Amici fino in fondo', en: 'Friends to the end' },
        body: {
          it: 'Bon Kure chiama i Cappelli di Paglia per dire che ha la loro nave. Ha nascosto la Going Merry alla Marina, che blocca la costa, e lo ha fatto, dice, perché sono amici. La mattina dopo una flotta della Marina li circonda in mare, e Bon Kure li supplica di scappare finché possono. Loro rifiutano: hanno promesso di incontrare un’amica al porto orientale. Allora lui prende la faccia di [[monkey-d-luffy|Rufy]], i suoi uomini si travestono da resto della ciurma, e la Marina insegue la nave sbagliata mentre la Going Merry si allontana. Poi Bon Kure e i suoi salgono all’arrembaggio delle navi della Marina. Guardandoli da lontano, Rufy e gli altri piangono e giurano di non dimenticarli mai.',
          en: 'Bon Clay calls the Straw Hats to tell them he has their ship. He has hidden the Going Merry from the Marines who are blocking the coast, and he did it, he says, because they are friends. The next morning a Marine fleet surrounds them at sea, and Bon Clay begs them to escape while they can. They refuse: they have promised to meet a friend at the eastern harbour. So he takes [[monkey-d-luffy|Luffy]]’s face, his men dress up as the rest of the crew, and the Marines chase the wrong ship while the Going Merry gets away. Then Bon Clay and his men board the Marine ships to fight. Watching from afar, Luffy and the others cry and swear never to forget them.',
        },
      },
    },
    {
      episode: 432,
      chapter: 531,
      value: {
        title: {
          it: 'Danze all’inferno della fame',
          en: 'Dancing in the Starvation Hell',
        },
        body: {
          it: 'Al terzo livello di Impel Down, dove il calore sale dal piano di sotto e ai prigionieri non si dà quasi niente da mangiare, Bon Kure insegna a ballare ai suoi compagni di cella. [[buggy|Bagy]] e [[mr-3|Mr. Three]], in fuga dentro la prigione, trovano la sua cella, e Mr. Three preferirebbe lasciarlo lì dentro. Poco dopo, fuori dalla cella, Bon Kure compare al fianco di [[monkey-d-luffy|Rufy]] con la faccia di [[roronoa-zoro|Zoro]], e insieme battono la sfinge che lo insegue. Poi mostra la sua vera faccia, e i due amici festeggiano il loro incontro. Tutti e due vanno più giù: Rufy per liberare suo fratello, Bon Kure per trovare qualcuno che vuole vedere.',
          en: 'On the third level of Impel Down, where the heat rises from below and prisoners are given almost nothing to eat, Bon Clay is teaching his cellmates to dance. [[buggy|Buggy]] and [[mr-3|Mr. 3]], on the run inside the prison, find his cell, and Mr. 3 would rather leave him in it. Soon after, out of the cell, Bon Clay turns up at [[monkey-d-luffy|Luffy]]’s side wearing [[roronoa-zoro|Zoro]]’s face, and together they beat the sphinx that is chasing Luffy. Then he shows his own face, and the two friends celebrate meeting again. Both are heading further down: Luffy to free his brother, Bon Clay to find someone he wants to see.',
        },
      },
    },
    {
      episode: 441,
      chapter: 539,
      value: {
        title: { it: 'Un tifo lungo ore', en: 'Hours of cheering' },
        body: {
          it: 'Travestito da [[hannyabal|Hannyabal]], il vicedirettore, Bon Kure scende all’inferno ghiacciato, il quinto livello di Impel Down, con [[buggy|Bagy]] e [[mr-3|Mr. Three]] come finti prigionieri. Cerca [[monkey-d-luffy|Rufy]], avvelenato da [[magellan|Magellan]] e senza antidoto, e qualcuno che si dice capace di fare miracoli. Quando i lupi della prigione li circondano, Bagy e Mr. Three scappano, e Bon Kure li affronta da solo. Arriva alla cella di Rufy coperto di sangue e mezzo congelato, e i due vengono portati nel rifugio nascosto di chi cercava. Lì Bon Kure fa il tifo per Rufy per ore, durante la cura, finché non crolla sfinito. Rufy si rialza guarito e lo ringrazia.',
          en: 'Disguised as [[hannyabal|Hannyabal]], the vice warden, Bon Clay goes down to the Freezing Hell, the fifth level of Impel Down, with [[buggy|Buggy]] and [[mr-3|Mr. 3]] as his pretend prisoners. He is looking for [[monkey-d-luffy|Luffy]], poisoned by [[magellan|Magellan]] and beyond any antidote, and for someone said to work miracles. When the prison’s wolves surround them, Buggy and Mr. 3 run, and Bon Clay fights them alone. He reaches Luffy’s cell covered in blood and half frozen, and the two are taken to the hidden refuge of the one he was looking for. There Bon Clay cheers Luffy on for hours through the treatment, until he collapses from exhaustion. Luffy gets up healed and thanks him.',
        },
      },
    },
    {
      episode: 451,
      chapter: 548,
      value: {
        title: { it: 'Le Porte della Giustizia', en: 'The Gates of Justice' },
        body: {
          it: 'I prigionieri evasi si sono impadroniti di una nave della Marina, ma davanti a loro le Porte della Giustizia restano chiuse, e si possono aprire solo da dentro Impel Down. Poi le porte si aprono. Bon Kure non è a bordo: è rimasto indietro con la faccia di [[magellan|Magellan]] per dare l’ordine. [[jinbe|Jinbe]] lo dice a [[monkey-d-luffy|Rufy]] e gli dà un piccolo lumacofono per chiamarlo. Il vero Magellan ha già scoperto Bon Kure. Rufy lo ringrazia e lo saluta, e Bon Kure, in lacrime, gli dice di andare a salvare suo fratello. Le porte si chiudono dietro la nave, e Bon Kure si volta ad affrontare il direttore.',
          en: 'The escaped prisoners have seized a Marine ship, but the Gates of Justice stand shut in front of them, and they can be opened only from inside Impel Down. Then the gates open. Bon Clay is not aboard: he has stayed behind with [[magellan|Magellan]]’s face to give the order. [[jinbe|Jinbe]] tells [[monkey-d-luffy|Luffy]], and hands him a small transponder snail to call him with. The real Magellan has already found Bon Clay out. Luffy thanks him and says goodbye, and Bon Clay, in tears, tells him to go and save his brother. The gates close behind the ship, and Bon Clay turns to face the chief warden.',
        },
      },
    },
  ],
  'wapol': [
    {
      episode: 79,
      chapter: 133,
      value: {
        title: {
          it: 'L’uomo che mangia le navi',
          en: 'The man who eats ships',
        },
        body: {
          it: 'Una nave chiamata Bliking emerge accanto alla Going Merry, e i suoi uomini salgono a bordo e circondano la ciurma. Il loro capitano, un uomo con la mascella di latta, vuole sapere la rotta per il Regno di Drum, e a bordo nessuno sa dirgliela. Intanto mangia uno spiedo di carne, spada compresa, e uno dei suoi spiega che il suo frutto del diavolo gli permette di mangiare qualunque cosa. Poi comincia a mangiarsi la nave. [[monkey-d-luffy|Rufy]] perde la pazienza e lo spedisce lontano in mare con un colpo, e la ciurma del Bliking si ritira a ripescare il suo capitano.',
          en: 'A ship called the Bliking surfaces beside the Going Merry, and its men board her and surround the crew. Their captain, a man with a tin-plate jaw, wants the way to Drum Kingdom, and nobody on board can tell him. While he waits he eats a skewer of meat, sword and all, and one of his men explains that his devil fruit lets him eat anything. Then he starts eating the ship. [[monkey-d-luffy|Luffy]] loses his temper and sends him flying far out to sea with one blow, and the Bliking’s crew pulls back to fish their captain out.',
        },
      },
    },
    {
      episode: 82,
      chapter: 136,
      value: {
        title: { it: 'Di nuovo a Drum', en: 'Back on Drum' },
        body: {
          it: 'Wapol è di nuovo sull’isola di Drum. I suoi uomini battono le sentinelle sulla costa, e lui si dirige verso il suo castello finché non avvista la Going Merry. Allora marcia su Bighorn per vendicarsi dei Cappelli di Paglia, e lì viene a sapere che la dottoressa [[kureha|Kureha]] vive nel suo castello. Poi arriva di corsa [[dalton|Dolton]], un tempo capitano della sua guardia, e lo abbatte con la sua lama. Ma Wapol si è tenuto per sé i venti migliori medici del regno, e i suoi dottori personali lo rimettono insieme sul posto. Dolton si prepara a combattere di nuovo.',
          en: 'Wapol is back on Drum Island. His men beat the watchmen on the coast, and he heads for his castle until he spots the Going Merry. Then he marches on Bighorn to take his revenge on the Straw Hats, and there he learns that the doctor [[kureha|Kureha]] is living in his castle. [[dalton|Dalton]], once the captain of his guard, comes running and cuts him down with his blade. But Wapol kept the kingdom’s twenty best doctors for himself, and his personal doctors put him back together on the spot. Dalton gets ready to fight him again.',
        },
      },
    },
    {
      episode: 87,
      chapter: 147,
      value: {
        title: {
          it: 'Una bandiera sul suo castello',
          en: 'A flag on his castle',
        },
        body: {
          it: 'Wapol torna finalmente al suo castello con i suoi uomini [[chess|Scacco]] e [[kuromarimo|Kuromarino]], e trova una bandiera pirata dove prima sventolava la sua. [[kureha|Kureha]] e [[tony-tony-chopper|Chopper]] gli dicono che ora il castello è la tomba di [[hiluluk|Hirurukù]], e [[monkey-d-luffy|Rufy]] gli tira un pugno in faccia. Wapol risponde con il suo frutto del diavolo: si trasforma in una casa con due cannoni al posto delle braccia, ingoia Scacco e Kuromarino e li fa uscire fusi in un solo combattente, poi abbatte a cannonate la bandiera di Hirurukù. Rufy si arrampica sulla torre, rimette in piedi la bandiera e la tiene su mentre Wapol gli spara di nuovo.',
          en: 'Wapol finally reaches his castle with his men [[chess|Chess]] and [[kuromarimo|Kuromarimo]], and finds a pirate flag flying where his own used to be. [[kureha|Kureha]] and [[tony-tony-chopper|Chopper]] tell him the castle is now [[hiluluk|Hiluluk]]’s grave, and [[monkey-d-luffy|Luffy]] punches him in the face. Wapol answers with his devil fruit: he turns into a house with cannons for arms, swallows Chess and Kuromarimo and lets them out fused into a single fighter, then shoots down Hiluluk’s flag. Luffy climbs the tower, puts the flag back up and holds it there while Wapol fires at him again.',
        },
      },
    },
    {
      episode: 89,
      chapter: 151,
      value: {
        event: 'a-flag-wapol-may-not-touch',
        title: { it: 'Fuori dal regno', en: 'Out of the kingdom' },
        body: {
          it: 'Mentre [[tony-tony-chopper|Chopper]] combatte, Wapol sparisce nel castello. Attacca [[nami|Nami]], che lo ha urtato poco prima, e [[monkey-d-luffy|Rufy]] la salva. Il suo piano è mangiare tutte le armi dell’armeria e diventare un’arma vivente, ma la chiave non c’è più: Nami gliel’ha rubata nell’urto, convinta che aprisse il tesoro. In cima al castello la sua ultima carta, un cannone gigante, è piena degli uccelli amici di Chopper. Afferrato da Rufy, Wapol minaccia l’ira del Governo Mondiale e gli spara con un cannone uscito dalla bocca. Rufy lo scaglia sul tetto, accanto alla bandiera pirata, e quando Wapol allunga la mano per tirarla giù lo spedisce lontano con un pugno.',
          en: 'While [[tony-tony-chopper|Chopper]] fights, Wapol slips away into the castle. He attacks [[nami|Nami]], who bumped into him earlier, and [[monkey-d-luffy|Luffy]] saves her. His plan is to eat every weapon in the armoury and turn himself into a living weapon, but the key is gone: Nami stole it in that bump, thinking it opened the treasure room. At the top of the castle his last card, a giant cannon, is full of Chopper’s bird friends. Grabbed by Luffy, Wapol threatens him with the wrath of the World Government and fires a cannon out of his mouth. Luffy throws him up onto the roof beside the pirate flag, and when Wapol reaches out to pull it down, Luffy punches him out of sight.',
        },
      },
    },
    {
      episode: 885,
      chapter: 906,
      value: {
        event: 'old-friends-from-drum',
        title: { it: 'Un re alla Reverie', en: 'A king at the Reverie' },
        body: {
          it: 'Wapol arriva a Mary Geoise per la Reverie da re di un paese tutto suo, il Regno di Black Drum, con la regina al suo fianco. Va dritto da [[nefertari-vivi|Bibi]] per prenderla in giro. Intervengono [[dalton|Dolton]], ora re dell’isola di Drum, e [[kureha|Kureha]], che salutano Bibi come una vecchia amica. Wapol prova a rimettere Dolton al suo posto chiamandolo servo, ma Dolton si trasforma in bisonte e gli torreggia sopra: qui sono tutti e due re. Poi gli volta le spalle e parla con Bibi.',
          en: 'Wapol arrives at Mary Geoise for the Reverie as king of a country of his own, the Black Drum Kingdom, with his queen at his side. He goes straight to [[nefertari-vivi|Vivi]] to mock her. [[dalton|Dalton]], now king of Drum Island, and [[kureha|Kureha]] step in and greet Vivi as an old friend. Wapol tries to put Dalton back in his place by calling him a servant, but Dalton turns into a bison and towers over him: here they are both kings. Then he turns his back on Wapol and talks with Vivi.',
        },
      },
    },
    {
      episode: 1119,
      chapter: 1085,
      value: {
        title: {
          it: 'Quello che ha visto dal muro',
          en: 'What he saw through the wall',
        },
        body: {
          it: 'Durante la Reverie, Wapol spia da un buco nel muro l’udienza tra [[nefertari-cobra|Cobra]] e i Cinque Astri di Saggezza. E vede [[im|Im]] uccidere Cobra. Sa che quello che ha visto può costargli la vita, e scappa. Si apre la strada mangiando un muro dopo l’altro, e in una delle stanze in cui irrompe trova [[nefertari-vivi|Bibi]]. Lei gli salta in bocca e fugge con lui. Lungo la strada incrociano sua moglie, convinta che Wapol stia scappando con un’altra donna.',
          en: 'During the Reverie, Wapol spies through a hole in a wall on the audience between [[nefertari-cobra|Cobra]] and the Five Elders. He sees [[im|Im]] kill Cobra. He knows that what he has seen can cost him his life, and he runs. He eats his way through wall after wall, and in one of the rooms he bursts into he finds [[nefertari-vivi|Vivi]]. She jumps into his mouth and flees with him. On the way out they run into his wife, who is sure Wapol is running off with another woman.',
        },
      },
    },
  ],
  'kureha': [
    {
      episode: 82,
      chapter: 136,
      value: {
        title: {
          it: 'La dottoressa che scende quando le va',
          en: 'The doctor who comes down when she likes',
        },
        body: {
          it: 'Kureha è l’unica dottoressa rimasta sull’isola di Drum. Vive nel castello sulla vetta più alta e scende nei villaggi solo quando le va, con una strana creaturina come assistente. In una taverna di un villaggio salva un bambino che stava morendo, poi chiede un compenso che lascia il padre e i vicini senza parole. Solo il bambino la ringrazia. Quando [[dalton|Dolton]], [[nefertari-vivi|Bibi]] e [[usopp|Usop]] arrivano al villaggio a cercarla, se n’è già andata. Intanto [[wapol|Wapol]], tornato sull’isola, scopre che lei si è stabilita nel suo castello.',
          en: 'Kureha is the only doctor left on Drum Island. She lives in the castle on the highest peak and comes down to the villages only when she feels like it, with a strange little creature as her assistant. In a village tavern she saves a dying boy, then demands a fee that leaves his father and the neighbours speechless. Only the boy thanks her. By the time [[dalton|Dalton]], [[nefertari-vivi|Vivi]] and [[usopp|Usopp]] reach the village to fetch her, she has already left. Meanwhile [[wapol|Wapol]], back on the island, learns that she has made his castle her home.',
        },
      },
    },
    {
      episode: 84,
      chapter: 140,
      value: {
        title: { it: 'Pazienti al castello', en: 'Patients in the castle' },
        body: {
          it: '[[nami|Nami]] si sveglia nel castello sulla vetta, e Kureha le dice che era a due giorni dalla morte per una malattia portata dal morso di un insetto: dovrà restare altri tre giorni. [[monkey-d-luffy|Rufy]] e [[sanji|Sanji]] sono già in piedi e inseguono per il castello il suo assistente per mangiarlo, e Kureha a sua volta insegue loro. Rufy le chiede di unirsi alla ciurma, e lei rifiuta. Quando Nami chiede a [[tony-tony-chopper|Chopper]] di diventare il loro medico, Kureha le dice che non ha niente in contrario, ma che non sarà facile. Scacciato dal branco per il naso blu e preso per un mostro dagli uomini, Chopper è sempre stato solo.',
          en: '[[nami|Nami]] wakes up in the castle on the peak, and Kureha tells her she was two days from dying of a disease carried by an insect bite; she has to stay three more days. [[monkey-d-luffy|Luffy]] and [[sanji|Sanji]] are already up and chasing her assistant around the castle to eat him, and Kureha chases them in turn. Luffy asks her to join his crew, and she refuses. When Nami asks [[tony-tony-chopper|Chopper]] to become their doctor, Kureha tells her she has nothing against it, but that it will not be easy. Driven out of his herd for his blue nose and taken for a monster by people, the reindeer has always been alone.',
        },
      },
    },
    {
      episode: 86,
      chapter: 145,
      value: {
        title: { it: 'Veleno nella zuppa', en: 'Poison in the soup' },
        body: {
          it: 'Anni fa, Kureha e [[hiluluk|Hirurukù]] erano gli ultimi medici liberi dell’isola, e lei gli aveva detto che gli restava poco da vivere. Qualche giorno dopo trova [[tony-tony-chopper|Chopper]] a casa di Hirurukù, fiero della zuppa di funghi che lo ha guarito. Quel fungo è velenoso. Kureha gli spiega che nessuna medicina cura tutte le malattie, e che un cuore gentile non salva nessuno senza le conoscenze per farlo. Hirurukù è già salito al castello, dove [[wapol|Wapol]] gli ha teso una trappola, e lì muore. Chopper diventa allievo di Kureha, e lei gli insegna la medicina.',
          en: 'Years ago, Kureha and [[hiluluk|Hiluluk]] were the last free doctors on the island, and she had told him he had little time left to live. Days later she finds [[tony-tony-chopper|Chopper]] at Hiluluk’s home, proud of the mushroom soup that cured him. The mushroom is poisonous. Kureha tells the reindeer that no medicine cures every disease, and that a kind heart saves nobody without the knowledge to go with it. Hiluluk has already gone up to the castle, where [[wapol|Wapol]] has laid a trap for him, and he dies there. The reindeer becomes Kureha’s pupil, and she teaches him medicine.',
        },
      },
    },
    {
      episode: 91,
      chapter: 154,
      value: {
        title: { it: 'Neve rosa', en: 'Pink snow' },
        body: {
          it: 'Quando [[tony-tony-chopper|Chopper]] le dice che parte per fare il pirata, Kureha lo insegue per il castello lanciandogli addosso armi, finché lui non scappa con i Cappelli di Paglia sulla sua slitta. Allora fa sparare in cielo i cannoni del castello, caricati con la polvere di [[hiluluk|Hirurukù]]. La neve sull’isola diventa rosa, come fiori di ciliegio. Seduta lì sotto con [[dalton|Dolton]], vede l’avviso di taglia di [[monkey-d-luffy|Rufy]]. Leggendo il suo nome completo dice che la volontà della D. è ancora viva, e che il vero nome del Re dei Pirati non era Gold Roger, ma Gol D. Roger.',
          en: 'When [[tony-tony-chopper|Chopper]] tells her he is leaving to be a pirate, Kureha chases him through the castle throwing weapons at him, until he escapes with the Straw Hats on her own sleigh. Then she has the castle’s cannons fired into the sky, loaded with [[hiluluk|Hiluluk]]’s powder. The snow over the island turns pink, like cherry blossoms. Sitting under it with [[dalton|Dalton]], she is shown [[monkey-d-luffy|Luffy]]’s wanted poster. Reading his full name, she says that the will of D. is still alive, and that the Pirate King’s real name was not Gold Roger but Gol D. Roger.',
        },
      },
    },
    {
      episode: 324,
      chapter: 440,
      value: {
        title: { it: 'Un avviso dal mare', en: 'A poster from the sea' },
        body: {
          it: 'Kureha scende dal castello quando [[dalton|Dolton]] la manda a chiamare. Ora lui è il re dell’isola, e ha in mano i nuovi avvisi di taglia dei Cappelli di Paglia. Tra questi c’è quello di [[tony-tony-chopper|Chopper]]. Dolton è sicuro che la Marina abbia sbagliato: sulla sua testa ci sono cinquanta berry. A Kureha la cifra non importa. È contenta solo di rivedere la sua faccia.',
          en: 'Kureha comes down from the castle when [[dalton|Dalton]] sends for her. He is the island’s king now, and he has the Straw Hats’ new wanted posters in his hands. Among them is [[tony-tony-chopper|Chopper]]’s. Dalton is sure the Marines have made a mistake: the bounty on him is fifty berries. Kureha does not care about the figure. She is just glad to see his face again.',
        },
      },
    },
  ],
  'hiluluk': [
    {
      episode: 85,
      chapter: 143,
      value: {
        title: {
          it: 'Il ciarlatano e la renna',
          en: 'The quack and the reindeer',
        },
        body: {
          it: 'Hirurukù è un ciarlatano in fuga dai soldati di [[wapol|Wapol]], che danno la caccia a ogni medico non al servizio del re, e le sue cure lasciano i pazienti peggio di prima. Un giorno d’inverno trova nella neve un animale ferito dalle fucilate degli abitanti: una renna. L’animale lo colpisce, e Hirurukù si spoglia nel gelo per mostrargli che non ha armi. Lo porta a casa, lo sente parlare senza spaventarsi, lo chiama [[tony-tony-chopper|Chopper]], gli regala un cappello e gli racconta di un malato guarito alla vista dei ciliegi in fiore. Un anno dopo lo caccia via a fucilate. Hirurukù sta morendo, e non vuole che Chopper lo veda.',
          en: 'Hiluluk is a quack on the run from [[wapol|Wapol]]’s soldiers, who hunt down every doctor not in the king’s service, and his treatments leave his patients worse than before. One winter day he finds a reindeer in the snow, wounded by the villagers’ guns. The reindeer strikes him, so Hiluluk strips naked in the cold to show he carries no weapon. He takes him home, hears him talk without being afraid, names him [[tony-tony-chopper|Chopper]], gives him a hat and tells him of a sick man cured by the sight of cherry blossoms. A year later he chases the reindeer away with gunfire. Hiluluk is dying, and he does not want him to see it.',
        },
      },
    },
    {
      episode: 86,
      chapter: 145,
      value: {
        title: { it: 'Quando un uomo muore', en: 'When a man dies' },
        body: {
          it: '[[tony-tony-chopper|Chopper]] torna dalle montagne malconcio, con un fungo raccolto per Hirurukù. Hirurukù mangia la zuppa, commosso. Quando si sparge la voce che i medici personali di [[wapol|Wapol]] si sono ammalati, sale al castello per curarli, e trova ad aspettarlo una trappola e un plotone d’esecuzione. Hirurukù dice ai soldati di non sprecare i proiettili. Un uomo muore, dice, solo quando viene dimenticato. Beve una delle sue medicine fallite, che esplode, e di lui resta soltanto il cappello. Wapol ride.',
          en: '[[tony-tony-chopper|Chopper]] comes back from the mountains battered, with a mushroom he picked for Hiluluk. Hiluluk eats the soup, moved. When word spreads that [[wapol|Wapol]]’s personal doctors have fallen ill, he goes up to the castle to treat them, and finds a trap and a firing squad waiting. Hiluluk tells the soldiers not to waste their bullets. A man dies, he says, only when he is forgotten. He drinks one of his own failed medicines, which explodes, and nothing is left of him but his hat. Wapol laughs.',
        },
      },
    },
    {
      episode: 90,
      chapter: 153,
      value: {
        title: { it: 'Ciliegi su Drum', en: 'Cherry blossoms on Drum' },
        body: {
          it: 'Hirurukù voleva far fiorire i ciliegi su un’isola di neve, convinto che quella vista potesse guarire il cuore malato del suo paese. Prima di morire aveva chiesto a [[kureha|Kureha]] di portare avanti la sua ricerca. Anni dopo la sua morte, [[tony-tony-chopper|Chopper]] lascia l’isola di Drum da pirata. Kureha fa caricare i cannoni del castello con la polvere di Hirurukù e li fa sparare in cielo. Sulla montagna cade neve rosa, finché non sembra un enorme ciliegio in fiore. Tutta l’isola alza gli occhi, e Chopper piange.',
          en: 'Hiluluk wanted to make cherry trees bloom on an island of snow, sure that the sight could cure the sickness in his country’s heart. Before he died he had asked [[kureha|Kureha]] to carry on his research. Years after his death, [[tony-tony-chopper|Chopper]] leaves Drum Island as a pirate. Kureha has the castle’s cannons loaded with Hiluluk’s powder and fired into the sky. Pink snow falls on the mountain until it looks like a giant cherry tree in bloom. The whole island looks up, and Chopper cries.',
        },
      },
    },
  ],
  'nefertari-cobra': [
    {
      episode: 93,
      chapter: 160,
      value: {
        title: { it: 'Il re di Alabasta', en: 'The king of Alabasta' },
        body: {
          it: 'Cobra è il re di Alabasta. Anni fa, a una riunione mondiale dei re, rimproverò [[wapol|Wapol]], re di Drum, perché aveva liquidato con un’alzata di spalle un pericolo di cui tutti venivano avvertiti. Wapol si vendicò colpendo la figlia di Cobra, [[nefertari-vivi|Bibi]], ancora bambina, e spacciandolo per un incidente. Bibi fermò [[igaram|Igaram]], furioso, e si prese la colpa, e pianse solo più tardi, da sola con lui. Oggi, nel suo palazzo, Cobra riceve la notizia che il membro della Flotta dei Sette [[crocodile|Crocodile]] ha cacciato da Nanohana una ciurma di pirati. Il popolo acclama Crocodile come un eroe.',
          en: 'Cobra is the king of Alabasta. Years ago, at a world meeting of kings, he rebuked [[wapol|Wapol]], king of Drum, for shrugging off a danger everyone was being warned about. Wapol took his revenge by striking Cobra’s young daughter, [[nefertari-vivi|Vivi]], and calling it an accident. Vivi held back an angry [[igaram|Igaram]] and took the blame herself, and cried only later, alone with him. Now, in his palace, Cobra receives word that the Warlord [[crocodile|Crocodile]] has driven a pirate crew out of Nanohana. The people cheer Crocodile as a hero.',
        },
      },
    },
    {
      episode: 118,
      chapter: 193,
      value: {
        title: { it: 'La domanda di Crocodile', en: 'Crocodile’s question' },
        body: {
          it: 'Cobra è prigioniero nel suo stesso palazzo, inchiodato a un muro sotto gli occhi di [[nefertari-vivi|Bibi]], e [[crocodile|Crocodile]] vuole da lui una cosa sola: dove si trova Pluton, un’arma antica che si dice capace di cancellare un’isola. Cobra è sconvolto che conosca quel nome, e gli risponde che nessuno sa nemmeno se l’arma esista davvero. Allora Crocodile rivela una bomba nascosta nella piazza dove i due eserciti stanno per scontrarsi, e gli chiede invece dove sia il Poneglyph. Cobra, senza più speranze, accetta di portarlo lì.',
          en: 'Cobra is a prisoner in his own palace, pinned to a wall with [[nefertari-vivi|Vivi]] there to see it, and [[crocodile|Crocodile]] wants only one thing from him: the location of Pluton, an ancient weapon said to be able to wipe out an island. Cobra is shocked that he knows the name, and tells him nobody even knows whether the weapon exists. Crocodile then reveals a bomb hidden in the square where the two armies are about to clash, and asks instead where the poneglyph is. Cobra, with no hope left, agrees to take him there.',
        },
      },
    },
    {
      episode: 127,
      chapter: 211,
      value: {
        title: { it: 'Fuori dalla tomba', en: 'Out of the tomb' },
        body: {
          it: 'Nella tomba reale sotto Alubarna, Cobra guarda [[monkey-d-luffy|Rufy]] rialzarsi nonostante il veleno e scagliare [[crocodile|Crocodile]] attraverso la roccia fino al cielo. Lo ringrazia. La tomba comincia a crollare, e Rufy trova la forza di portare Cobra in superficie prima di svenire; Cobra lo porta in braccio per il resto della strada, fino ai Cappelli di Paglia e a sua figlia. In città è arrivata la pioggia, gli eserciti hanno posato le armi, e tutti hanno saputo che il re visto a Nanohana era un impostore. Cobra dice al suo popolo di lasciarsi alle spalle quello che è successo e di ricostruire il paese insieme.',
          en: 'In the royal tomb under Alubarna, Cobra watches [[monkey-d-luffy|Luffy]] get back up despite the poison and beat [[crocodile|Crocodile]] up through the solid rock and into the sky. He thanks him. The tomb starts to collapse, and Luffy finds the strength to carry Cobra to the surface before he passes out; Cobra carries him the rest of the way, to the Straw Hats and his daughter. In the city the rain has come, the armies have laid down their weapons, and everyone has learned that the king seen in Nanohana was an impostor. Cobra tells his people to put what happened behind them and rebuild the country together.',
        },
      },
    },
    {
      episode: 957,
      chapter: 956,
      value: {
        title: {
          it: 'La fine della Flotta dei Sette',
          en: 'The end of the Warlords',
        },
        body: {
          it: 'La notizia arriva in tutto il mondo dalla Reverie: il sistema della Flotta dei Sette è stato abolito. Dietro la proposta ci sono due re i cui paesi hanno sofferto per mano di quei pirati: Cobra, con l’Alabasta che [[crocodile|Crocodile]] ha quasi distrutto, e [[riku-doldo-iii|Riku Dold III]] di Dressrosa. La maggioranza dei re ha votato con loro. Gli ex membri della Flotta dei Sette perdono la protezione del Governo Mondiale e tornano a essere pirati come tutti gli altri, ricercati dalla Marina.',
          en: 'The news reaches the whole world from the Reverie: the Seven Warlords system has been abolished. Behind the proposal are two kings whose countries suffered at the hands of those pirates: Cobra, whose Alabasta [[crocodile|Crocodile]] nearly destroyed, and [[riku-doldo-iii|Riku Doldo III]] of Dressrosa. A majority of the kings voted with them. The former Warlords lose the World Government’s protection and become pirates like any others, hunted by the Marines.',
        },
      },
    },
    {
      episode: 1081,
      chapter: 1054,
      value: {
        title: { it: 'Notizie dalla Reverie', en: 'News from the Reverie' },
        body: {
          it: 'Al quartier generale della Marina, il grandammiraglio [[sakazuki|Sakazuki]] e [[borsalino|Kizaru]] fanno il punto su quello che è successo alla Reverie. L’Armata Rivoluzionaria ha attaccato Mary Geoise, e durante la Reverie Cobra, il re di Alabasta, è stato ucciso. L’uomo accusato del suo omicidio è [[sabo|Sabo]], e la notizia lo ha reso un eroe per i ribelli di tutto il mondo. Nello stesso momento è sparita anche la figlia di Cobra, [[nefertari-vivi|Bibi]].',
          en: 'At Marine Headquarters, Fleet Admiral [[sakazuki|Sakazuki]] and [[borsalino|Kizaru]] go over what happened at the Reverie. The Revolutionary Army attacked Mary Geoise, and during the Reverie Cobra, the king of Alabasta, was killed. The man blamed for his murder is [[sabo|Sabo]], and the news has made him a hero to rebels all over the world. Cobra’s daughter [[nefertari-vivi|Vivi]] disappeared at the same time.',
        },
      },
    },
    {
      episode: 1119,
      chapter: 1085,
      value: {
        event: 'cobras-last-message',
        title: {
          it: 'L’ultimo messaggio di Cobra',
          en: 'Cobra’s last message',
        },
        body: {
          it: 'Alla Reverie, Cobra ha chiesto di vedere da solo i Cinque Astri di Saggezza, davanti al trono vuoto. Chiede che fine abbia fatto la sua antenata [[nefertari-lili|Nefertari Lili]], l’unica dei sovrani fondatori che rifiutò di diventare un Nobile Mondiale, e che cosa significhi la D. nel suo nome. Compare [[im|Im]] e si siede sul trono. La D., dice Im, è il nome del loro nemico, ed è stata Lili a spargere i Poneglyph per il mondo. Quando gli chiedono il nome completo di lei, Cobra sa che non uscirà vivo da quella stanza e lo pronuncia: Nefertari D. Lili. Im lo trafigge. [[sabo|Sabo]], che ascoltava di nascosto, prova a salvarlo. Cobra gli chiede di lasciarlo lì e di portare un messaggio a [[monkey-d-luffy|Rufy]] e [[nefertari-vivi|Bibi]]: tutta la famiglia Nefertari porta la D. Poi Im lo uccide.',
          en: 'At the Reverie, Cobra has asked to see the Five Elders alone, before the empty throne. He asks what became of his ancestor [[nefertari-lili|Nefertari Lili]], the one founding monarch who refused to become a World Noble, and what the D. in her name means. [[im|Im]] appears and sits on the throne. The D., Im says, is the name of their enemy, and it was Lili who spread the Poneglyphs across the world. Asked for her full name, Cobra knows he will not leave the room alive and gives it: Nefertari D. Lili. Im runs him through. [[sabo|Sabo]], who has been listening, tries to save him. Cobra makes him leave him behind and take a message to [[monkey-d-luffy|Luffy]] and [[nefertari-vivi|Vivi]]: the whole Nefertari family carries the D. Then Im kills him.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
