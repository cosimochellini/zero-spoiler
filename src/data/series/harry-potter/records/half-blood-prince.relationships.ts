import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the sixth story’s leads.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // merope-gaunt
  meropeGauntMarvolo: {
    character: 'marvolo',
    type: { en: 'Father who mistreats her', it: 'Padre che la maltratta' },
    summary: {
      en: 'Marvolo shouts at Merope and calls her a Squib. When he hears that she likes a Muggle, he goes for her throat.',
      it: 'Orvoloson urla contro Merope e la chiama Maganò. Quando scopre che le piace un Babbano, la prende per la gola.',
    },
  },
  meropeGauntMorfin: {
    character: 'morfin-gaunt',
    type: {
      en: 'Brother who betrays her secret',
      it: 'Fratello che svela il suo segreto',
    },
    summary: {
      en: 'Morfin tells their father that Merope watches a Muggle from the window. He enjoys seeing her afraid.',
      it: 'Orfin racconta al padre che Merope guarda un Babbano dalla finestra. Si diverte a vederla spaventata.',
    },
  },
  meropeGauntHusband: {
    character: 'tom-riddles-father',
    type: { en: 'Muggle she loves and marries', it: 'Babbano che ama e sposa' },
    summary: {
      en: 'Merope marries Tom Riddle’s father, probably with the help of a love potion. He leaves her while she is expecting their child.',
      it: 'Merope sposa il padre di Tom Riddle, probabilmente con un filtro d’amore. Lui la lascia mentre lei aspetta il loro bambino.',
    },
  },
  meropeGauntOgden: {
    character: 'bob-ogden',
    type: { en: 'Wizard who protects her', it: 'Mago che la protegge' },
    summary: {
      en: 'Bob Ogden sees Marvolo attack Merope. He uses magic to push him away from her.',
      it: 'Bob Ogden vede Orvoloson aggredire Merope. Usa la magia per allontanarlo da lei.',
    },
  },
  meropeGauntSon: {
    character: 'lord-voldemort',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Voldemort is the son of Merope and the Muggle she loved. Harry learns it from Dumbledore.',
      it: 'Voldemort è figlio di Merope e del Babbano che lei amava. Harry lo scopre da Silente.',
    },
  },
  meropeGauntSonBirth: {
    character: 'lord-voldemort',
    type: {
      en: 'Son she never sees grow up',
      it: 'Figlio che non vede crescere',
    },
    summary: {
      en: 'Merope gives birth to Voldemort in an orphanage and names him Tom Marvolo Riddle. An hour later she is dead.',
      it: 'Merope dà alla luce Voldemort in un orfanotrofio e lo chiama Tom Orvoloson Riddle. Un’ora dopo è morta.',
    },
  },
  meropeGauntBurke: {
    character: 'caractacus-burke',
    type: {
      en: 'Man who buys her locket',
      it: 'Uomo che compra il suo medaglione',
    },
    summary: {
      en: 'Merope is poor and alone in London. She sells Burke a locket worth a fortune, and he gives her ten Galleons.',
      it: 'Merope è povera e sola a Londra. Vende a Burke un medaglione che vale una fortuna, e lui le dà dieci galeoni.',
    },
  },
  meropeGauntCole: {
    character: 'mrs-cole',
    type: { en: 'Woman who takes her in', it: 'Donna che la accoglie' },
    summary: {
      en: 'Mrs Cole lets Merope into the orphanage on a snowy New Year’s Eve. She hears her last words.',
      it: 'La signora Cole fa entrare Merope nell’orfanotrofio, una notte di Capodanno con la neve. Ascolta le sue ultime parole.',
    },
  },
  // fenrir-greyback
  fenrirGreybackVoldemort: {
    character: 'lord-voldemort',
    type: { en: 'Leader he serves', it: 'Capo che serve' },
    summary: {
      en: 'Greyback did not look for Voldemort after his fall. In the new war he is on his side again.',
      it: 'Greyback non ha cercato Voldemort dopo la sua caduta. Nella nuova guerra è di nuovo dalla sua parte.',
    },
  },
  fenrirGreybackSnape: {
    character: 'severus-snape',
    type: { en: 'Man who names him', it: 'Uomo che fa il suo nome' },
    summary: {
      en: 'Snape reminds Bellatrix of all those who believed that Voldemort was finished. Greyback is on his list.',
      it: 'Piton ricorda a Bellatrix tutti quelli che credevano Voldemort finito. Nella sua lista c’è anche Greyback.',
    },
  },
  fenrirGreybackYaxley: {
    character: 'yaxley',
    type: {
      en: 'Follower who did the same',
      it: 'Seguace che ha fatto lo stesso',
    },
    summary: {
      en: 'Yaxley gave Voldemort up for lost, just as Greyback did.',
      it: 'Yaxley ha dato Voldemort per spacciato, proprio come Greyback.',
    },
  },
  fenrirGreybackDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy who uses his name as a threat',
      it: 'Ragazzo che minaccia con il suo nome',
    },
    summary: {
      en: 'Draco tells Mr Borgin that Greyback is a friend of the family, and that he will drop in now and then.',
      it: 'Draco dice al signor Sinister che Greyback è un amico di famiglia, e che ogni tanto passerà a controllare.',
    },
  },
  fenrirGreybackBorgin: {
    character: 'mr-borgin',
    type: {
      en: 'Shopkeeper who is afraid of him',
      it: 'Negoziante che ha paura di lui',
    },
    summary: {
      en: 'Draco wants Mr Borgin to keep quiet and help him. The name of Greyback is enough to scare him.',
      it: 'Draco vuole che il signor Sinister lo aiuti e non dica niente. Il nome di Greyback basta a spaventarlo.',
    },
  },
  fenrirGreybackLupin: {
    character: 'remus-lupin',
    type: { en: 'Man he bit as a child', it: 'Uomo che ha morso da bambino' },
    summary: {
      en: 'Lupin was a small boy when Greyback made him a werewolf. It was Greyback’s revenge on Lupin’s father, who had offended him.',
      it: 'Lupin era piccolo quando Greyback lo ha reso un lupo mannaro. Era la vendetta di Greyback contro suo padre, che lo aveva offeso.',
    },
  },
  fenrirGreybackPrey: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard who promises him victims',
      it: 'Mago che gli promette delle vittime',
    },
    summary: {
      en: 'Greyback wants to bite as many people as he can, above all children. Voldemort has promised him victims for his services.',
      it: 'Greyback vuole mordere più persone possibile, soprattutto bambini. Voldemort gli ha promesso delle vittime in cambio dei suoi servizi.',
    },
  },
  fenrirGreybackMontgomery: {
    character: 'montgomery-sisters',
    type: {
      en: 'Girls whose brother he kills',
      it: 'Ragazze a cui uccide il fratello',
    },
    summary: {
      en: 'Greyback attacks the sisters’ little brother, who is only five. The boy dies in hospital.',
      it: 'Greyback aggredisce il fratellino delle sorelle, che ha solo cinque anni. Il bambino muore in ospedale.',
    },
  },
  fenrirGreybackDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he wanted to kill',
      it: 'Preside che voleva uccidere',
    },
    summary: {
      en: 'Greyback finds Dumbledore weak and without a wand at the top of a tower. He offers to finish him off, but he is not allowed to.',
      it: 'Greyback trova Silente debole e senza bacchetta in cima a una torre. Si offre di finirlo lui, ma non glielo permettono.',
    },
  },
  fenrirGreybackDracoTower: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy who lets his group in',
      it: 'Ragazzo che fa entrare il suo gruppo',
    },
    summary: {
      en: 'Draco opens a way into Hogwarts for the Death Eaters, and Greyback comes with them. He sees that Draco cannot kill Dumbledore.',
      it: 'Draco apre ai Mangiamorte una via per entrare a Hogwarts, e Greyback è con loro. Vede che Draco non riesce a uccidere Silente.',
    },
  },
  fenrirGreybackSnapeTower: {
    character: 'severus-snape',
    type: { en: 'Man who kills Dumbledore', it: 'Uomo che uccide Silente' },
    summary: {
      en: 'Snape comes up the tower while Draco hesitates. It is he who kills Dumbledore, in front of Greyback and the others.',
      it: 'Piton sale sulla torre mentre Draco esita. È lui a uccidere Silente, davanti a Greyback e agli altri.',
    },
  },
  fenrirGreybackVoldemortWar: {
    character: 'lord-voldemort',
    type: { en: 'Leader he fights for', it: 'Capo per cui combatte' },
    summary: {
      en: 'Greyback fights for Voldemort in the new war. He goes into Hogwarts with the Death Eaters.',
      it: 'Greyback combatte per Voldemort nella nuova guerra. Entra a Hogwarts con i Mangiamorte.',
    },
  },
  fenrirGreybackAmycus: {
    character: 'amycus-carrow',
    type: {
      en: 'Death Eater on the tower with him',
      it: 'Mangiamorte sulla torre con lui',
    },
    summary: {
      en: 'Amycus and Greyback are in the group that corners Dumbledore.',
      it: 'Amycus e Greyback sono nel gruppo che mette Silente con le spalle al muro.',
    },
  },
  fenrirGreybackBill: {
    character: 'bill-weasley',
    type: { en: 'Man he scars for life', it: 'Uomo che sfregia per sempre' },
    summary: {
      en: 'Greyback savages Bill Weasley’s face in the battle at Hogwarts. He is not a wolf that night, so he does not make Bill a real werewolf.',
      it: 'Greyback sfregia Bill Weasley nella battaglia di Hogwarts. Quella notte non è un lupo, quindi Bill non diventa un vero lupo mannaro.',
    },
  },
  fenrirGreybackHarry: {
    character: 'harry-potter',
    type: { en: 'Boy he attacks', it: 'Ragazzo che aggredisce' },
    summary: {
      en: 'Greyback throws himself on Harry as he runs after Snape. A spell freezes him before he can bite.',
      it: 'Greyback si getta su Harry mentre lui insegue Piton. Un incantesimo lo blocca prima che possa mordere.',
    },
  },
  // horace-slughorn
  horaceSlughornHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who changes his mind',
      it: 'Ragazzo che gli fa cambiare idea',
    },
    summary: {
      en: 'Slughorn says no to Dumbledore, but then he talks to Harry. He likes to have famous students around him, and he agrees to go back.',
      it: 'Lumacorno dice di no a Silente, ma poi parla con Harry. Gli piace avere intorno studenti famosi, e accetta di tornare.',
    },
  },
  horaceSlughornDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Old colleague who wants him back',
      it: 'Vecchio collega che lo rivuole a scuola',
    },
    summary: {
      en: 'Slughorn hides as an armchair, but Dumbledore is not fooled. He has come to ask him to teach at Hogwarts again.',
      it: 'Lumacorno si nasconde trasformandosi in poltrona, ma Silente non ci casca. È venuto a chiedergli di insegnare di nuovo a Hogwarts.',
    },
  },
  horaceSlughornLily: {
    character: 'lily-potter',
    type: { en: 'Favourite student', it: 'Studentessa preferita' },
    summary: {
      en: 'Slughorn taught Harry’s mother and was very fond of her. He tells Harry how clever and lively she was.',
      it: 'Lumacorno è stato insegnante della madre di Harry e le voleva molto bene. Racconta a Harry quanto era brava e vivace.',
    },
  },
  horaceSlughornGwenog: {
    character: 'gwenog-jones',
    type: { en: 'Famous former student', it: 'Ex studentessa famosa' },
    summary: {
      en: 'Slughorn keeps her photograph with those of his other favourites. She gives him free tickets for her matches.',
      it: 'Lumacorno tiene la sua foto con quelle degli altri preferiti. Lei gli regala i biglietti per le sue partite.',
    },
  },
  horaceSlughornDirk: {
    character: 'dirk-cresswell',
    type: {
      en: 'Former student who brings him news',
      it: 'Ex studente che gli porta notizie',
    },
    summary: {
      en: 'Slughorn remembers Dirk Cresswell as a very gifted student. Dirk still tells him what goes on at Gringotts.',
      it: 'Lumacorno ricorda Dirk Cresswell come uno studente molto dotato. Dirk gli racconta ancora che cosa succede alla Gringott.',
    },
  },
  horaceSlughornArthur: {
    character: 'arthur-weasley',
    type: {
      en: 'Student he took little notice of',
      it: 'Studente a cui badava poco',
    },
    summary: {
      en: 'Slughorn taught both Mr and Mrs Weasley. He did not think that Mr Weasley would go far, and Mr Weasley has never liked him much.',
      it: 'Lumacorno è stato insegnante dei signori Weasley. Non credeva che il signor Weasley avrebbe fatto strada, e a lui non è mai piaciuto molto.',
    },
  },
  horaceSlughornFlume: {
    character: 'ambrosius-flume',
    type: {
      en: 'Former student who sends him sweets',
      it: 'Ex studente che gli manda dolci',
    },
    summary: {
      en: 'Slughorn helped Ambrosius Flume to find his first job. Every birthday a hamper arrives from him.',
      it: 'Lumacorno ha aiutato Ambrosius Flume a trovare il primo lavoro. A ogni compleanno riceve da lui un cesto di dolci.',
    },
  },
  horaceSlughornTrain: {
    character: 'harry-potter',
    type: { en: 'Guest he is proudest of', it: 'Ospite di cui va più fiero' },
    summary: {
      en: 'On the Hogwarts Express Slughorn invites a few students to lunch. Harry is the one he most wants to show off.',
      it: 'Sull’Espresso di Hogwarts Lumacorno invita a pranzo alcuni studenti. Harry è quello che più desidera mettere in mostra.',
    },
  },
  horaceSlughornGinny: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl whose hex impresses him',
      it: 'Ragazza che lo colpisce con una fattura',
    },
    summary: {
      en: 'Slughorn sees Ginny put a Bat-Bogey Hex on another student. Instead of punishing her, he invites her to lunch.',
      it: 'Lumacorno vede Ginny lanciare una Fattura Orcovolante a un altro studente. Invece di punirla, la invita a pranzo.',
    },
  },
  horaceSlughornCormac: {
    character: 'cormac-mclaggen',
    type: {
      en: 'Guest with an important uncle',
      it: 'Ospite con uno zio importante',
    },
    summary: {
      en: 'Slughorn knows all about Cormac’s uncle Tiberius and the people he goes hunting with. Cormac is welcome at his table.',
      it: 'Lumacorno sa tutto di Tiberius, lo zio di Cormac, e delle persone con cui va a caccia. Cormac è il benvenuto alla sua tavola.',
    },
  },
  horaceSlughornBlaise: {
    character: 'blaise-zabini',
    type: { en: 'Guest with a rich mother', it: 'Ospite con una madre ricca' },
    summary: {
      en: 'Slughorn asks Blaise about his family. His mother is famous for her beauty, and seven husbands have left her their gold.',
      it: 'Lumacorno chiede a Blaise della sua famiglia. La madre è famosa per la sua bellezza, e sette mariti le hanno lasciato il loro oro.',
    },
  },
  horaceSlughornMarcus: {
    character: 'marcus-belby',
    type: { en: 'Guest who disappoints him', it: 'Ospite che lo delude' },
    summary: {
      en: 'Slughorn invites Marcus because of his famous uncle. When he hears that they hardly ever meet, he loses interest.',
      it: 'Lumacorno invita Marcus per via dello zio famoso. Quando sente che i due non si vedono quasi mai, perde interesse.',
    },
  },
  horaceSlughornSnape: {
    character: 'severus-snape',
    type: {
      en: 'Teacher whose subject he takes over',
      it: 'Insegnante di cui prende la materia',
    },
    summary: {
      en: 'Slughorn teaches Potions again. Snape moves to Defence Against the Dark Arts, the post that he has wanted for years.',
      it: 'Lumacorno torna a insegnare Pozioni. Piton passa a Difesa contro le Arti Oscure, il posto che voleva da anni.',
    },
  },
  horaceSlughornReturn: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who gives him his post back',
      it: 'Preside che gli ridà il posto',
    },
    summary: {
      en: 'At the feast Dumbledore tells the school that Slughorn is the Potions teacher again. Harry had expected another subject.',
      it: 'Al banchetto Silente annuncia alla scuola che Lumacorno è di nuovo l’insegnante di Pozioni. Harry si aspettava un’altra materia.',
    },
  },
  horaceSlughornPrize: {
    character: 'harry-potter',
    type: {
      en: 'Student who wins his prize',
      it: 'Studente che vince il suo premio',
    },
    summary: {
      en: 'Slughorn offers a tiny bottle of lucky potion for the best work in class. Harry wins it, and Slughorn thinks he has his mother’s gift.',
      it: 'Lumacorno offre una boccetta di pozione della fortuna per il lavoro migliore. La vince Harry, e lui crede che abbia il talento della madre.',
    },
  },
  horaceSlughornHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Student who knows every answer',
      it: 'Studentessa che sa ogni risposta',
    },
    summary: {
      en: 'Hermione names every potion that Slughorn shows the class. He gives her twenty points, and understands that she is the clever friend Harry told him about.',
      it: 'Hermione riconosce tutte le pozioni che Lumacorno mostra alla classe. Lui le dà venti punti, e capisce che è l’amica di cui gli ha parlato Harry.',
    },
  },
  horaceSlughornDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Student he keeps at a distance',
      it: 'Studente che tiene a distanza',
    },
    summary: {
      en: 'Draco speaks of his grandfather to win Slughorn over. Slughorn answers politely, but he does not invite him.',
      it: 'Draco parla del nonno per conquistare Lumacorno. Lui risponde con cortesia, ma non lo invita.',
    },
  },
  horaceSlughornSupper: {
    character: 'harry-potter',
    type: { en: 'Guest who cannot come', it: 'Ospite che non può venire' },
    summary: {
      en: 'Slughorn asks Harry to supper in his rooms. Harry has a detention with Snape that evening, and is not sorry to miss it.',
      it: 'Lumacorno invita Harry a cena nelle sue stanze. Quella sera Harry è in punizione da Piton, e non gli dispiace mancare.',
    },
  },
  horaceSlughornMelinda: {
    character: 'melinda-bobbin',
    type: {
      en: 'Guest from a family with shops',
      it: 'Ospite di una famiglia di commercianti',
    },
    summary: {
      en: 'Slughorn finds Melinda Bobbin charming. He also likes the fact that her family owns many apothecaries.',
      it: 'Lumacorno trova Melinda Bobbin incantevole. Gli piace anche che la sua famiglia possieda molte farmacie.',
    },
  },
  horaceSlughornParty: {
    character: 'harry-potter',
    type: { en: 'Guest he shows to everyone', it: 'Ospite che mostra a tutti' },
    summary: {
      en: 'Slughorn picks an evening when Harry is free for his Christmas party. He leads him from one guest to the next.',
      it: 'Per la festa di Natale Lumacorno sceglie una sera in cui Harry è libero. Lo porta da un ospite all’altro.',
    },
  },
  horaceSlughornGatecrasher: {
    character: 'draco-malfoy',
    type: {
      en: 'Boy who comes without an invitation',
      it: 'Ragazzo che arriva senza invito',
    },
    summary: {
      en: 'Filch drags Draco into the party. Slughorn is in a good mood and says that he may stay, but Snape takes him away.',
      it: 'Gazza trascina Draco alla festa. Lumacorno è di buon umore e gli permette di restare, ma Piton lo porta via.',
    },
  },
  horaceSlughornPraise: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who hears him praise Harry',
      it: 'Insegnante a cui loda Harry',
    },
    summary: {
      en: 'At the party Slughorn tells Snape how good Harry is at Potions. Snape had never noticed it.',
      it: 'Alla festa Lumacorno dice a Piton quanto Harry è bravo in Pozioni. Piton non se n’era mai accorto.',
    },
  },
  horaceSlughornWorple: {
    character: 'eldred-worple',
    type: { en: 'Former student he invites', it: 'Ex studente che invita' },
    summary: {
      en: 'Slughorn introduces Harry to Eldred Worple, a writer he once taught. Worple wants to write a book about Harry.',
      it: 'Lumacorno presenta a Harry Eldred Worple, uno scrittore che è stato suo allievo. Worple vuole scrivere un libro su Harry.',
    },
  },
  horaceSlughornTomAltered: {
    character: 'tom-riddle',
    type: {
      en: 'Student he does not want to talk about',
      it: 'Studente di cui non vuole parlare',
    },
    summary: {
      en: 'In Slughorn’s memory, young Riddle asks him about Horcruxes and is sent away. Dumbledore is sure that Slughorn has altered it.',
      it: 'Nel ricordo di Lumacorno, il giovane Riddle gli chiede degli Horcrux e viene cacciato. Silente è sicuro che lui lo abbia modificato.',
    },
  },
  horaceSlughornAvoids: {
    character: 'harry-potter',
    type: {
      en: 'Student he starts to avoid',
      it: 'Studente che comincia a evitare',
    },
    summary: {
      en: 'Harry asks Slughorn about Horcruxes after class. Slughorn sees that Dumbledore has sent him, and walks out.',
      it: 'Dopo la lezione Harry chiede a Lumacorno degli Horcrux. Lui capisce che lo manda Silente, e se ne va.',
    },
  },
  horaceSlughornFalseMemory: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster he does not tell the truth',
      it: 'Preside a cui non dice la verità',
    },
    summary: {
      en: 'Slughorn has given Dumbledore a false memory. Dumbledore asks Harry to get the real one.',
      it: 'Lumacorno ha dato a Silente un ricordo falso. Silente chiede a Harry di farsi dare quello vero.',
    },
  },
  horaceSlughornMerrythought: {
    character: 'galatea-merrythought',
    type: { en: 'Colleague of long ago', it: 'Collega di molto tempo fa' },
    summary: {
      en: 'In the memory Riddle asks whether Professor Merrythought is going to retire. Slughorn answers that he could not tell him.',
      it: 'Nel ricordo Riddle chiede se la professoressa Gaiamens andrà in pensione. Lumacorno risponde che non potrebbe dirglielo.',
    },
  },
  horaceSlughornRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy poisoned in his office',
      it: 'Ragazzo avvelenato nel suo ufficio',
    },
    summary: {
      en: 'Slughorn gives Ron an antidote to a love potion. Then he pours him some mead, and does not know that it is poisoned.',
      it: 'Lumacorno dà a Ron un antidoto contro un filtro d’amore. Poi gli versa dell’idromele, e non sa che è avvelenato.',
    },
  },
  horaceSlughornBezoar: {
    character: 'harry-potter',
    type: {
      en: 'Student quicker than he is',
      it: 'Studente più svelto di lui',
    },
    summary: {
      en: 'Ron falls to the floor in Slughorn’s office. Slughorn does not know what to do, and it is Harry who saves Ron with a bezoar.',
      it: 'Ron cade a terra nell’ufficio di Lumacorno. Lui non sa che cosa fare, ed è Harry a salvare Ron con un bezoar.',
    },
  },
  horaceSlughornMead: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster the mead was meant for',
      it: 'Preside a cui era destinato l’idromele',
    },
    summary: {
      en: 'Slughorn meant to give Dumbledore the bottle of mead for Christmas. He kept it, and Ron was the one who was poisoned.',
      it: 'Lumacorno voleva regalare a Silente la bottiglia di idromele per Natale. L’ha tenuta, e a essere avvelenato è stato Ron.',
    },
  },
  horaceSlughornRomilda: {
    character: 'romilda-vane',
    type: {
      en: 'Girl whose potion he cures',
      it: 'Ragazza di cui annulla il filtro',
    },
    summary: {
      en: 'Ron has eaten the chocolates Romilda gave to Harry. Slughorn mixes the antidote, and Ron forgets his great love at once.',
      it: 'Ron ha mangiato i cioccolatini che Romilda ha dato a Harry. Lumacorno prepara l’antidoto, e Ron dimentica subito il suo grande amore.',
    },
  },
  horaceSlughornGives: {
    character: 'harry-potter',
    type: {
      en: 'Student he gives the true memory to',
      it: 'Studente a cui dà il ricordo vero',
    },
    summary: {
      en: 'After Aragog’s burial Harry asks Slughorn to be brave. Slughorn is ashamed of the memory, but he gives it to him.',
      it: 'Dopo la sepoltura di Aragog Harry chiede a Lumacorno di essere coraggioso. Lui si vergogna del ricordo, ma glielo dà.',
    },
  },
  horaceSlughornBrave: {
    character: 'lily-potter',
    type: {
      en: 'Favourite student he lost',
      it: 'Studentessa preferita che ha perso',
    },
    summary: {
      en: 'Slughorn has never got over Lily’s death. Harry asks him to be as brave as she was, and he gives in.',
      it: 'Lumacorno non ha mai superato la morte di Lily. Harry gli chiede di essere coraggioso come lei, e lui cede.',
    },
  },
  horaceSlughornHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Friend for one evening', it: 'Amico per una sera' },
    summary: {
      en: 'Slughorn speaks at Aragog’s burial, and Hagrid is moved. Afterwards the two drink and sing together in the hut.',
      it: 'Lumacorno parla alla sepoltura di Aragog, e Hagrid si commuove. Poi i due bevono e cantano insieme nella capanna.',
    },
  },
  horaceSlughornAragog: {
    character: 'aragog',
    type: {
      en: 'Spider whose venom he wants',
      it: 'Ragno di cui vuole il veleno',
    },
    summary: {
      en: 'The venom of a spider like Aragog is rare and worth a lot. Slughorn goes to the burial to collect some.',
      it: 'Il veleno di un ragno come Aragog è raro e vale molto. Lumacorno va alla sepoltura per prenderne un po’.',
    },
  },
  horaceSlughornTomTruth: {
    character: 'tom-riddle',
    type: {
      en: 'Student he told too much',
      it: 'Studente a cui ha detto troppo',
    },
    summary: {
      en: 'Young Riddle asks Slughorn about Horcruxes, and Slughorn explains what they are. He has been ashamed of it ever since.',
      it: 'Il giovane Riddle chiede a Lumacorno degli Horcrux, e lui gli spiega che cosa sono. Da allora se ne vergogna.',
    },
  },
  horaceSlughornProof: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who sees his true memory',
      it: 'Preside che vede il suo ricordo vero',
    },
    summary: {
      en: 'Dumbledore has waited a long time for Slughorn’s true memory. It shows him that Riddle wanted to make more than one Horcrux.',
      it: 'Silente aspettava da tempo il ricordo vero di Lumacorno. Gli mostra che Riddle voleva creare più di un Horcrux.',
    },
  },
  horaceSlughornDumbledoreDead: {
    character: 'albus-dumbledore',
    type: {
      en: 'Old colleague who is killed',
      it: 'Vecchio collega che viene ucciso',
    },
    summary: {
      en: 'Dumbledore persuades Slughorn to teach again, and later sees his true memory. Before the year is over Snape kills him.',
      it: 'Silente convince Lumacorno a insegnare di nuovo, e poi vede il suo ricordo vero. Prima della fine dell’anno Piton lo uccide.',
    },
  },
  horaceSlughornSnapeTaught: {
    character: 'severus-snape',
    type: {
      en: 'Former student who shocks him',
      it: 'Ex studente che lo sconvolge',
    },
    summary: {
      en: 'Slughorn taught Snape and thought that he knew him. He is shaken when he hears that Snape has killed Dumbledore.',
      it: 'Lumacorno è stato insegnante di Piton e credeva di conoscerlo. È sconvolto quando sente che Piton ha ucciso Silente.',
    },
  },
  horaceSlughornMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Colleague who asks his opinion',
      it: 'Collega che chiede il suo parere',
    },
    summary: {
      en: 'After Dumbledore’s death McGonagall asks the teachers whether the school can stay open. Slughorn fears that parents will keep their children at home.',
      it: 'Dopo la morte di Silente la McGranitt chiede agli insegnanti se la scuola può restare aperta. Lumacorno teme che i genitori terranno a casa i figli.',
    },
  },
  horaceSlughornFuneral: {
    character: 'albus-dumbledore',
    type: {
      en: 'Old colleague he says goodbye to',
      it: 'Vecchio collega a cui dice addio',
    },
    summary: {
      en: 'It was Dumbledore who brought Slughorn back to Hogwarts. At the end of the year Slughorn is at his funeral.',
      it: 'È stato Silente a riportare Lumacorno a Hogwarts. Alla fine dell’anno Lumacorno è al suo funerale.',
    },
  },
  // romilda-vane
  romildaVaneHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy she wants to sit with',
      it: 'Ragazzo con cui vuole sedersi',
    },
    summary: {
      en: 'Romilda is the only one of her friends brave enough to speak to Harry on the train. He turns her invitation down.',
      it: 'Romilda è l’unica delle sue amiche ad avere il coraggio di parlare a Harry sul treno. Lui rifiuta l’invito.',
    },
  },
  romildaVaneLuna: {
    character: 'luna-lovegood',
    type: { en: 'Girl she looks down on', it: 'Ragazza che disprezza' },
    summary: {
      en: 'Romilda tells Harry that he does not have to sit with Luna. Harry answers that Luna is his friend.',
      it: 'Romilda dice a Harry che non è obbligato a stare con Luna. Lui risponde che Luna è sua amica.',
    },
  },
  romildaVaneNeville: {
    character: 'neville-longbottom',
    type: { en: 'Boy she looks down on', it: 'Ragazzo che disprezza' },
    summary: {
      en: 'Romilda thinks that Neville is not good enough company for Harry. She says so in front of him.',
      it: 'Romilda pensa che Neville non sia una compagnia adatta a Harry. Lo dice davanti a lui.',
    },
  },
  romildaVaneTrials: {
    character: 'harry-potter',
    type: { en: 'Captain who sends her away', it: 'Capitano che la manda via' },
    summary: {
      en: 'Romilda comes to the Quidditch trials with her friends. They only giggle and fall over each other, and Harry asks them to leave.',
      it: 'Romilda viene alle prove di Quidditch con le amiche. Ridacchiano e si cadono addosso, e Harry chiede loro di andarsene.',
    },
  },
  romildaVanePotion: {
    character: 'harry-potter',
    type: {
      en: 'Boy she tries to trick',
      it: 'Ragazzo che cerca di ingannare',
    },
    summary: {
      en: 'Romilda hopes that Harry will take her to Slughorn’s party. She gives him chocolates with a love potion in them, but he does not eat them.',
      it: 'Romilda spera che Harry la porti alla festa di Lumacorno. Gli dà dei cioccolatini con un filtro d’amore, ma lui non li mangia.',
    },
  },
  romildaVaneOverheard: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who gives her plan away',
      it: 'Ragazza che svela il suo piano',
    },
    summary: {
      en: 'In the bathroom Hermione hears Romilda and her friends talk about love potions. She warns Harry to be careful what he drinks.',
      it: 'In bagno Hermione sente Romilda e le amiche parlare di filtri d’amore. Avverte Harry di stare attento a quello che beve.',
    },
  },
  romildaVaneLunaParty: {
    character: 'luna-lovegood',
    type: {
      en: 'Girl Harry invites instead',
      it: 'Ragazza che Harry invita al suo posto',
    },
    summary: {
      en: 'Romilda has dropped many hints about Slughorn’s party. Harry goes with Luna, as friends.',
      it: 'Romilda ha fatto molte allusioni alla festa di Lumacorno. Harry ci va con Luna, da amici.',
    },
  },
  romildaVaneRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who eats the chocolates',
      it: 'Ragazzo che mangia i cioccolatini',
    },
    summary: {
      en: 'Ron eats the chocolates that were meant for Harry. He is sure that he loves Romilda, until he gets an antidote.',
      it: 'Ron mangia i cioccolatini destinati a Harry. È sicuro di amare Romilda, finché non gli danno un antidoto.',
    },
  },
  romildaVaneChosen: {
    character: 'harry-potter',
    type: { en: 'Boy she likes', it: 'Ragazzo che le piace' },
    summary: {
      en: 'Romilda likes Harry because people call him the Chosen One. She gives him chocolates with a love potion, but he is not the one who eats them.',
      it: 'A Romilda piace Harry perché lo chiamano il Prescelto. Gli dà dei cioccolatini con un filtro d’amore, ma non è lui a mangiarli.',
    },
  },
  romildaVaneWarning: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who warns Harry about her',
      it: 'Ragazza che mette in guardia Harry',
    },
    summary: {
      en: 'Hermione knows that Romilda wants to give Harry a love potion. She tells him before Slughorn’s party.',
      it: 'Hermione sa che Romilda vuole dare a Harry un filtro d’amore. Glielo dice prima della festa di Lumacorno.',
    },
  },
  romildaVaneSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who undoes her potion',
      it: 'Insegnante che annulla il suo filtro',
    },
    summary: {
      en: 'Harry takes Ron to Slughorn’s office. Slughorn gives Ron an antidote, and the love potion stops working.',
      it: 'Harry porta Ron nell’ufficio di Lumacorno. Lui dà a Ron un antidoto, e il filtro d’amore smette di funzionare.',
    },
  },
  romildaVaneKiss: {
    character: 'ginny-weasley',
    type: { en: 'Girl Harry kisses', it: 'Ragazza che Harry bacia' },
    summary: {
      en: 'Harry kisses Ginny in front of the whole common room. Romilda looks as if she wants to throw something.',
      it: 'Harry bacia Ginny davanti a tutta la sala comune. Romilda ha l’aria di voler lanciare qualcosa.',
    },
  },
  romildaVaneGivesUp: {
    character: 'harry-potter',
    type: {
      en: 'Boy she stops chasing',
      it: 'Ragazzo che smette di inseguire',
    },
    summary: {
      en: 'Romilda had tried to win Harry with a love potion. When he starts going out with Ginny, she gives up.',
      it: 'Romilda aveva cercato di conquistare Harry con un filtro d’amore. Quando lui si mette con Ginny, lei rinuncia.',
    },
  },
  romildaVaneTattoo: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl she asks about Harry',
      it: 'Ragazza a cui chiede di Harry',
    },
    summary: {
      en: 'Romilda wants to know if Harry really has a Hippogriff tattooed on his chest. She asks Ginny, who is going out with him.',
      it: 'Romilda vuole sapere se Harry ha davvero un Ippogrifo tatuato sul petto. Lo chiede a Ginny, che sta con lui.',
    },
  },
  // cormac-mclaggen
  cormacMclaggenLunch: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who invites him', it: 'Insegnante che lo invita' },
    summary: {
      en: 'Slughorn asks Cormac to lunch on the train. He has seen a picture of him hunting with his uncle.',
      it: 'Lumacorno invita Cormac a pranzo sul treno. Ha visto una sua foto a caccia con lo zio.',
    },
  },
  cormacMclaggenTiberius: {
    character: 'tiberius',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Cormac sees a lot of his uncle Tiberius. The two have been hunting Nogtails together.',
      it: 'Cormac vede spesso lo zio Tiberius. I due sono andati insieme a caccia di Nogtail.',
    },
  },
  cormacMclaggenScrimgeour: {
    character: 'rufus-scrimgeour',
    type: { en: 'Hunting companion', it: 'Compagno di caccia' },
    summary: {
      en: 'Cormac went hunting with his uncle and Scrimgeour. He likes to add that it was before Scrimgeour became Minister.',
      it: 'Cormac è andato a caccia con lo zio e Scrimgeour. Ci tiene ad aggiungere che non era ancora Ministro.',
    },
  },
  cormacMclaggenBertie: {
    character: 'bertie-higgs',
    type: { en: 'Hunting companion', it: 'Compagno di caccia' },
    summary: {
      en: 'Bertie Higgs was on the same hunt as Cormac and his uncle. Cormac mentions him to Slughorn.',
      it: 'Bertie Higgs era alla stessa battuta di caccia di Cormac e dello zio. Cormac lo nomina a Lumacorno.',
    },
  },
  cormacMclaggenGuest: {
    character: 'harry-potter',
    type: { en: 'Guest at the same lunch', it: 'Ospite allo stesso pranzo' },
    summary: {
      en: 'Slughorn starts to talk about Harry and the Chosen One. Cormac stares at Harry, like the other guests.',
      it: 'Lumacorno si mette a parlare di Harry e del Prescelto. Cormac fissa Harry, come gli altri ospiti.',
    },
  },
  cormacMclaggenTrials: {
    character: 'harry-potter',
    type: { en: 'Captain he argues with', it: 'Capitano con cui litiga' },
    summary: {
      en: 'Cormac saves four shots out of five and demands another try. Harry refuses, and thinks that Cormac may hit him.',
      it: 'Cormac para quattro tiri su cinque e pretende un’altra prova. Harry rifiuta, e pensa che Cormac possa colpirlo.',
    },
  },
  cormacMclaggenRon: {
    character: 'ron-weasley',
    type: { en: 'Rival who beats him', it: 'Rivale che lo batte' },
    summary: {
      en: 'Cormac and Ron both want to be Gryffindor’s Keeper. Ron makes one save more and gets the place.',
      it: 'Cormac e Ron vogliono tutti e due fare il Portiere di Grifondoro. Ron fa una parata in più e ottiene il posto.',
    },
  },
  cormacMclaggenConfunded: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who puts a spell on him',
      it: 'Ragazza che gli fa un incantesimo',
    },
    summary: {
      en: 'Hermione hears Cormac speak badly of Ron and Ginny. At the trials she secretly confuses him with a spell.',
      it: 'Hermione sente Cormac parlare male di Ron e Ginny. Alle prove lo confonde di nascosto con un incantesimo.',
    },
  },
  cormacMclaggenGinny: {
    character: 'ginny-weasley',
    type: { en: 'Girl he accuses', it: 'Ragazza che accusa' },
    summary: {
      en: 'Cormac claims that Ginny gave her brother an easy shot to save. Harry tells him that it is not true.',
      it: 'Cormac sostiene che Ginny ha fatto al fratello un tiro facile da parare. Harry gli dice che non è vero.',
    },
  },
  cormacMclaggenParty: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who takes him to the party',
      it: 'Ragazza che lo porta alla festa',
    },
    summary: {
      en: 'Hermione goes to Slughorn’s Christmas party with Cormac to annoy Ron. She soon runs away from him.',
      it: 'Hermione va alla festa di Natale di Lumacorno con Cormac per far arrabbiare Ron. Ben presto scappa da lui.',
    },
  },
  cormacMclaggenKeeper: {
    character: 'ron-weasley',
    type: {
      en: 'Rival for the place of Keeper',
      it: 'Rivale per il posto di Portiere',
    },
    summary: {
      en: 'Cormac and Ron both want to be Gryffindor’s Keeper. Hermione secretly confuses Cormac with a spell, and Ron gets the place.',
      it: 'Cormac e Ron vogliono tutti e due fare il Portiere di Grifondoro. Hermione confonde Cormac con un incantesimo, e il posto va a Ron.',
    },
  },
  cormacMclaggenCovers: {
    character: 'harry-potter',
    type: { en: 'Boy who does not help him', it: 'Ragazzo che non lo aiuta' },
    summary: {
      en: 'At the party Cormac is looking for Hermione and asks Harry where she is. Harry does not tell him that she is hiding.',
      it: 'Alla festa Cormac cerca Hermione e chiede a Harry dove sia. Harry non gli dice che si sta nascondendo.',
    },
  },
  cormacMclaggenSupper: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who likes his company',
      it: 'Insegnante che lo vuole tra i suoi ospiti',
    },
    summary: {
      en: 'Slughorn chooses his guests among the students he thinks will go far. Cormac goes to his suppers and to his Christmas party.',
      it: 'Lumacorno sceglie gli ospiti tra gli studenti che secondo lui faranno strada. Cormac va alle sue cene e alla festa di Natale.',
    },
  },
  cormacMclaggenMatch: {
    character: 'harry-potter',
    type: {
      en: 'Captain he knocks out',
      it: 'Capitano che mette fuori combattimento',
    },
    summary: {
      en: 'Cormac plays one match and tells everybody what to do. He hits a Bludger the wrong way, and it cracks Harry’s skull.',
      it: 'Cormac gioca una partita e dà ordini a tutti. Colpisce male un Bolide, che rompe la testa a Harry.',
    },
  },
  cormacMclaggenSubstitute: {
    character: 'ron-weasley',
    type: {
      en: 'Keeper he replaces for one match',
      it: 'Portiere che sostituisce per una partita',
    },
    summary: {
      en: 'Ron is in the hospital wing, so Cormac plays in his place against Hufflepuff. Gryffindor lose badly.',
      it: 'Ron è in infermeria, così Cormac gioca al suo posto contro Tassorosso. Grifondoro perde malamente.',
    },
  },
  cormacMclaggenPeakes: {
    character: 'jimmy-peakes',
    type: {
      en: 'Beater whose bat he takes',
      it: 'Battitore a cui prende la mazza',
    },
    summary: {
      en: 'In the middle of the match Cormac takes Jimmy Peakes’s bat. He wants to show him how to hit a Bludger.',
      it: 'In mezzo alla partita Cormac prende la mazza a Jimmy Peakes. Vuole mostrargli come si colpisce un Bolide.',
    },
  },
} satisfies Record<string, Relationship>

export const princeLeadRelationships = {
  'merope-gaunt': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [
        links.meropeGauntSon,
        links.meropeGauntHusband,
        links.meropeGauntMarvolo,
        links.meropeGauntMorfin,
        links.meropeGauntOgden,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.meropeGauntSonBirth,
        links.meropeGauntHusband,
        links.meropeGauntMarvolo,
        links.meropeGauntBurke,
        links.meropeGauntCole,
      ],
    },
  ],
  'fenrir-greyback': [
    {
      ...NOT_SHOWN,
      chapter: 134,
      value: [
        links.fenrirGreybackVoldemort,
        links.fenrirGreybackSnape,
        links.fenrirGreybackYaxley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [
        links.fenrirGreybackDraco,
        links.fenrirGreybackBorgin,
        links.fenrirGreybackVoldemort,
        links.fenrirGreybackSnape,
        links.fenrirGreybackYaxley,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.fenrirGreybackLupin,
        links.fenrirGreybackPrey,
        links.fenrirGreybackDraco,
        links.fenrirGreybackBorgin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 154,
      value: [
        links.fenrirGreybackLupin,
        links.fenrirGreybackPrey,
        links.fenrirGreybackMontgomery,
        links.fenrirGreybackDraco,
        links.fenrirGreybackBorgin,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.fenrirGreybackDumbledore,
        links.fenrirGreybackDracoTower,
        links.fenrirGreybackVoldemortWar,
        links.fenrirGreybackSnapeTower,
        links.fenrirGreybackAmycus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.fenrirGreybackBill,
        links.fenrirGreybackLupin,
        links.fenrirGreybackDumbledore,
        links.fenrirGreybackPrey,
        links.fenrirGreybackHarry,
      ],
    },
  ],
  'horace-slughorn': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [
        links.horaceSlughornHarry,
        links.horaceSlughornDumbledore,
        links.horaceSlughornLily,
        links.horaceSlughornGwenog,
        links.horaceSlughornDirk,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 137,
      value: [
        links.horaceSlughornHarry,
        links.horaceSlughornDumbledore,
        links.horaceSlughornArthur,
        links.horaceSlughornLily,
        links.horaceSlughornFlume,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.horaceSlughornTrain,
        links.horaceSlughornGinny,
        links.horaceSlughornCormac,
        links.horaceSlughornBlaise,
        links.horaceSlughornMarcus,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.horaceSlughornReturn,
        links.horaceSlughornSnape,
        links.horaceSlughornTrain,
        links.horaceSlughornGinny,
        links.horaceSlughornCormac,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.horaceSlughornPrize,
        links.horaceSlughornHermione,
        links.horaceSlughornDraco,
        links.horaceSlughornSnape,
        links.horaceSlughornReturn,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.horaceSlughornSupper,
        links.horaceSlughornHermione,
        links.horaceSlughornCormac,
        links.horaceSlughornMelinda,
        links.horaceSlughornDraco,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.horaceSlughornParty,
        links.horaceSlughornGatecrasher,
        links.horaceSlughornPraise,
        links.horaceSlughornWorple,
        links.horaceSlughornHermione,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.horaceSlughornTomAltered,
        links.horaceSlughornFalseMemory,
        links.horaceSlughornMerrythought,
        links.horaceSlughornLily,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 150,
      value: [
        links.horaceSlughornRon,
        links.horaceSlughornBezoar,
        links.horaceSlughornMead,
        links.horaceSlughornAvoids,
        links.horaceSlughornRomilda,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 154,
      value: [
        links.horaceSlughornGives,
        links.horaceSlughornBrave,
        links.horaceSlughornHagrid,
        links.horaceSlughornAragog,
        links.horaceSlughornRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 155,
      value: [
        links.horaceSlughornTomTruth,
        links.horaceSlughornGives,
        links.horaceSlughornProof,
        links.horaceSlughornBrave,
        links.horaceSlughornHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.horaceSlughornTomTruth,
        links.horaceSlughornGives,
        links.horaceSlughornDumbledoreDead,
        links.horaceSlughornBrave,
        links.horaceSlughornRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 161,
      value: [
        links.horaceSlughornSnapeTaught,
        links.horaceSlughornDumbledoreDead,
        links.horaceSlughornMcGonagall,
        links.horaceSlughornTomTruth,
        links.horaceSlughornGives,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.horaceSlughornTomTruth,
        links.horaceSlughornGives,
        links.horaceSlughornFuneral,
        links.horaceSlughornSnapeTaught,
        links.horaceSlughornBrave,
      ],
    },
  ],
  'romilda-vane': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.romildaVaneHarry,
        links.romildaVaneLuna,
        links.romildaVaneNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.romildaVaneTrials,
        links.romildaVaneLuna,
        links.romildaVaneNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.romildaVanePotion,
        links.romildaVaneOverheard,
        links.romildaVaneLunaParty,
        links.romildaVaneNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 150,
      film: 6,
      value: [
        links.romildaVaneRon,
        links.romildaVaneChosen,
        links.romildaVaneWarning,
        links.romildaVaneSlughorn,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.romildaVaneKiss,
        links.romildaVanePotion,
        links.romildaVaneRon,
        links.romildaVaneOverheard,
        links.romildaVaneSlughorn,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 157,
      value: [
        links.romildaVaneGivesUp,
        links.romildaVaneTattoo,
        links.romildaVaneRon,
        links.romildaVaneOverheard,
        links.romildaVaneSlughorn,
      ],
    },
  ],
  'cormac-mclaggen': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.cormacMclaggenLunch,
        links.cormacMclaggenTiberius,
        links.cormacMclaggenScrimgeour,
        links.cormacMclaggenBertie,
        links.cormacMclaggenGuest,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.cormacMclaggenRon,
        links.cormacMclaggenTrials,
        links.cormacMclaggenConfunded,
        links.cormacMclaggenGinny,
        links.cormacMclaggenLunch,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      film: 6,
      value: [
        links.cormacMclaggenParty,
        links.cormacMclaggenKeeper,
        links.cormacMclaggenCovers,
        links.cormacMclaggenSupper,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.cormacMclaggenMatch,
        links.cormacMclaggenSubstitute,
        links.cormacMclaggenPeakes,
        links.cormacMclaggenParty,
        links.cormacMclaggenLunch,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
