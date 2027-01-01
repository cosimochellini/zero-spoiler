import type { Story, Timeline } from '~/data/types'

import { GOBLET_OPENING_SCENES } from './goblet-of-fire-opening.scenes'
import { GOBLET_SCHOOL_SCENES } from './goblet-of-fire-school.scenes'
import { GOBLET_TOURNAMENT_SCENES } from './goblet-of-fire-tournament.scenes'
import { NOT_SHOWN } from './saga'

/**
 * The scenes of the last chapters of the fourth story.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
const GOBLET_ENDING_SCENES = {
  CLASSNAP: {
    title: { en: 'Asleep in Divination', it: 'Addormentato a Divinazione' },
    body: {
      en: 'Harry falls asleep in Professor Trelawney’s lesson. In his dream Voldemort gets good news. Pettigrew has made a mistake, but it has been put right: someone is dead. So Nagini is out of luck, says Voldemort. She will not be given Pettigrew to eat after all. He punishes Pettigrew with a curse. Harry wakes up on the floor, clutching his scar. Trelawney is thrilled and wants to know everything. Harry says that he is going to the hospital wing. He goes to [[albus-dumbledore|Dumbledore]] instead.',
      it: 'Harry si addormenta a lezione dalla professoressa Cooman. Nel sogno Voldemort riceve una buona notizia. Minus ha fatto uno sbaglio, ma è stato rimediato: qualcuno è morto. Nagini è sfortunata, dice Voldemort. Alla fine non avrà Minus da mangiare. Poi punisce Minus con una maledizione. Harry si sveglia sul pavimento, stringendosi la cicatrice. La Cooman è entusiasta e vuole sapere tutto. Harry dice che va in infermeria. Invece va da [[albus-dumbledore|Silente]].',
    },
  },
  SUSPECT: {
    title: { en: 'The Minister’s suspect', it: 'La sospettata del Ministro' },
    body: {
      en: '[[barty-crouch|Mr Crouch]] vanished close to the carriage where Madame Maxime is staying. For Fudge that is enough. She has giant’s blood, he tells Dumbledore, and he thinks that she could have done it. Dumbledore answers that this is only prejudice. Fudge replies that Dumbledore is blind because he is fond of [[rubeus-hagrid|Hagrid]]. They are still arguing in the headmaster’s office when they find out that [[harry-potter|Harry]] is outside the door, and has heard them.',
      it: '[[barty-crouch|Il signor Crouch]] è scomparso vicino alla carrozza dove alloggia Madame Maxime. A Caramell basta questo. Ha sangue di gigante, dice a Silente, e secondo lui potrebbe essere stata lei. Silente risponde che è soltanto un pregiudizio. Caramell ribatte che Silente è cieco perché è affezionato a [[rubeus-hagrid|Hagrid]]. Stanno ancora discutendo nell’ufficio del preside quando scoprono che [[harry-potter|Harry]] è fuori dalla porta, e li ha sentiti.',
    },
  },
  NAMES: {
    title: { en: 'The price of freedom', it: 'Il prezzo della libertà' },
    body: {
      en: 'In one of [[albus-dumbledore|Dumbledore]]’s memories, Harry sees a hearing from years ago. Karkaroff has been brought from Azkaban. He was a Death Eater, and wants to buy his way out with the names of others. At first he has nothing useful to offer. Then he says Augustus Rookwood, who works in the Department of Mysteries. Rookwood has been spying for Voldemort inside the Ministry. [[barty-crouch|Mr Crouch]], who leads the hearing, did not know that. But Karkaroff has to go back to his cell while they decide.',
      it: 'In un ricordo di [[albus-dumbledore|Silente]], Harry vede un’udienza di molti anni prima. Karkaroff è stato portato lì da Azkaban. Era un Mangiamorte, e vuole comprarsi la libertà con i nomi degli altri. All’inizio non ha niente di utile da offrire. Poi dice Augustus Rookwood, che lavora all’Ufficio Misteri. Rookwood ha fatto la spia per Voldemort dentro il Ministero. [[barty-crouch|Il signor Crouch]], che guida l’udienza, non lo sapeva. Ma Karkaroff deve tornare in cella finché non avranno deciso.',
    },
  },
  ROSIERPIECE: {
    title: {
      en: 'He took a piece of Moody with him',
      it: 'Si portò via un pezzo di Moody',
    },
    body: {
      en: 'At a hearing years ago, [[igor-karkaroff|Karkaroff]] gives the court the name of a fellow Death Eater, Evan Rosier. He hopes to be set free for it. [[barty-crouch|Mr Crouch]] tells him that Rosier is dead. Karkaroff did not know. Moody is there, next to [[albus-dumbledore|Dumbledore]]. He spent years hunting Dark wizards, and his face shows it. Rosier took a piece of him with him, he remarks. [[harry-potter|Harry]] hears it all many years later, in one of Dumbledore’s memories.',
      it: 'In un’udienza di molti anni prima, [[igor-karkaroff|Karkaroff]] fa ai giudici il nome di un altro Mangiamorte, Evan Rosier. Spera di essere liberato in cambio. [[barty-crouch|Il signor Crouch]] gli dice che Rosier è morto. Karkaroff non lo sapeva. C’è anche Moody, accanto a [[albus-dumbledore|Silente]]. Ha passato anni a dare la caccia ai maghi oscuri, e gli si vede in faccia. Rosier si è portato via un pezzo di lui, commenta. [[harry-potter|Harry]] sente tutto molti anni dopo, in un ricordo di Silente.',
    },
  },
  VOUCHED: {
    title: { en: 'Dumbledore stands up', it: 'Silente si alza in piedi' },
    body: {
      en: '[[igor-karkaroff|Karkaroff]] is desperate. He needs another name for the court, and he gives them Snape’s. Dumbledore rises to answer. It is true that Snape was a Death Eater, he says. But before [[lord-voldemort|Voldemort]] fell he came over to their side, and spied for them at great risk. He is no more a Death Eater now than Dumbledore is himself. So this name does not help Karkaroff. [[harry-potter|Harry]] sees this in a memory, and learns what his teacher used to be.',
      it: '[[igor-karkaroff|Karkaroff]] è disperato. Gli serve un altro nome per i giudici, e fa quello di Piton. Silente si alza per rispondere. È vero che Piton era un Mangiamorte, dice. Ma prima della caduta di [[lord-voldemort|Voldemort]] passò dalla loro parte, e fece la spia per loro correndo grandi rischi. Ormai non è un Mangiamorte più di quanto lo sia Silente stesso. Così questo nome non aiuta Karkaroff. [[harry-potter|Harry]] lo vede in un ricordo, e scopre che cos’era un tempo il suo insegnante.',
    },
  },
  NOSON: {
    title: {
      en: 'A father in the judge’s seat',
      it: 'Un padre al posto del giudice',
    },
    body: {
      en: 'Frank Longbottom and his wife were captured and tortured with the Cruciatus Curse. Frank was an Auror. In one of [[albus-dumbledore|Dumbledore]]’s memories, [[harry-potter|Harry]] sees what came next. A young man is accused of taking part in it, and he is the son of Mr Crouch. And it is Mr Crouch who leads the court. The whole room is watching him. He says to his son’s face that he is no son of his. He sends him to Azkaban, like the others.',
      it: 'Frank Paciock e sua moglie furono catturati e torturati con la Maledizione Cruciatus. Frank era un Auror. In un ricordo di [[albus-dumbledore|Silente]], [[harry-potter|Harry]] vede che cosa accadde dopo. Un giovane è accusato di aver partecipato, ed è il figlio del signor Crouch. E a guidare il tribunale è proprio il signor Crouch. Tutta la sala lo guarda. Dice in faccia al figlio che non è più figlio suo. Lo manda ad Azkaban, come gli altri.',
    },
  },
  TOOLATE: {
    title: { en: 'Three names too late', it: 'Tre nomi arrivati tardi' },
    body: {
      en: '[[igor-karkaroff|Karkaroff]] hopes to leave Azkaban by naming other Death Eaters. He starts with Antonin Dolohov, whom he saw torture countless Muggles. Dolohov has already been caught, says [[barty-crouch|Mr Crouch]]. Travers helped to murder the McKinnons. They have him too. Mulciber used the Imperius Curse, and forced people to do horrific things. He is in prison as well. Karkaroff has betrayed three of his companions, and it has got him nothing. He starts to panic.',
      it: '[[igor-karkaroff|Karkaroff]] spera di uscire da Azkaban facendo i nomi di altri Mangiamorte. Comincia da Antonin Dolohov, che ha visto torturare un gran numero di babbani. Dolohov è già stato preso, dice [[barty-crouch|il signor Crouch]]. Travers ha aiutato a uccidere i McKinnon. Hanno già anche lui. Mulciber usava la Maledizione Imperius, e costringeva la gente a fare cose orribili. È in prigione anche lui. Karkaroff ha tradito tre dei suoi compagni, e non ci ha guadagnato niente. Comincia a farsi prendere dal panico.',
    },
  },
  LESTRANGETRIAL: {
    title: { en: 'Sent away for life', it: 'Condannati a vita' },
    body: {
      en: 'The Lestranges are brought before the court with [[mr-crouchs-son|Mr Crouch’s son]]. They are accused of torturing the Longbottoms. They had hoped to learn where Voldemort was. The young man cries that he did not do it, and calls for his mother. Mrs Crouch sobs beside her [[barty-crouch|husband]], who sends all of them to Azkaban for life. She faints. Mrs Lestrange is not sorry at all. The Dark Lord will rise again, she says, and will reward those who stayed faithful.',
      it: 'I Lestrange vengono portati davanti al tribunale insieme al [[mr-crouchs-son|figlio del signor Crouch]]. Sono accusati di aver torturato i Paciock. Speravano di scoprire dov’era Voldemort. Il giovane grida che non è stato lui, e chiama la madre. La signora Crouch singhiozza accanto al [[barty-crouch|marito]], che li manda tutti ad Azkaban a vita. Lei sviene. La signora Lestrange non è affatto pentita. Il Signore Oscuro risorgerà, dice, e ricompenserà chi gli è rimasto fedele.',
    },
  },
  NEVILLEPARENTS: {
    title: {
      en: 'Why Neville lives with his grandmother',
      it: 'Perché Neville vive con la nonna',
    },
    body: {
      en: '[[harry-potter|Harry]] has known Neville since their first year, but he does not know why he lives with his grandmother. Now [[albus-dumbledore|Dumbledore]] tells him. Neville’s father is [[frank-longbottom|Frank Longbottom]], the Auror who was tortured together with his wife. They are both alive, but they lost their minds. Neville visits them with his grandmother, and they do not know who he is. Dumbledore asks Harry not to tell anyone. Neville has the right to say it himself, when he is ready.',
      it: '[[harry-potter|Harry]] conosce Neville dal primo anno, ma non sa perché viva con la nonna. Ora glielo dice [[albus-dumbledore|Silente]]. Il padre di Neville è [[frank-longbottom|Frank Paciock]], l’Auror che fu torturato insieme alla moglie. Sono vivi tutti e due, ma hanno perso la ragione. Neville va a trovarli con la nonna, e loro non sanno chi sia. Silente chiede a Harry di non dirlo a nessuno. Spetta a Neville raccontarlo, quando sarà pronto.',
    },
  },
  LUDOTRIAL: {
    title: {
      en: 'The court that asked for no punishment',
      it: 'Il tribunale che non voleva punirlo',
    },
    body: {
      en: 'In a memory of [[albus-dumbledore|Dumbledore]]’s, a young Ludo Bagman is on trial. He passed information to [[augustus-rookwood|Rookwood]], who was spying for Voldemort. Ludo says that he had no idea. Rookwood was an old friend of his father’s, and had promised him a job at the Ministry. [[barty-crouch|Mr Crouch]] wants him in prison. But Ludo is a famous Quidditch player. A witch stands up only to congratulate him on his last match, and the others clap. He walks out free, and Mr Crouch is furious.',
      it: 'In un ricordo di [[albus-dumbledore|Silente]], un giovane Ludo Bagman è sotto processo. Ha passato informazioni a [[augustus-rookwood|Rookwood]], che faceva la spia per Voldemort. Ludo dice che non ne sapeva niente. Rookwood era un vecchio amico di suo padre, e gli aveva promesso un lavoro al Ministero. [[barty-crouch|Il signor Crouch]] lo vuole in prigione. Ma Ludo è un famoso giocatore di Quidditch. Una strega si alza solo per fargli i complimenti per l’ultima partita, e gli altri applaudono. Ludo esce libero, e il signor Crouch è furioso.',
    },
  },
  GREENHOUSE: {
    title: {
      en: 'A kiss behind the greenhouses',
      it: 'Un bacio dietro le serre',
    },
    body: {
      en: '[[albus-dumbledore|Dumbledore]] shows [[harry-potter|Harry]] one more memory. In it Bertha Jorkins is still a schoolgirl, and very upset. She saw a boy kissing Florence behind the greenhouses, and teased him about it. He put a hex on her. She has come to Dumbledore to complain. Bertha always liked to know other people’s business. Now Dumbledore is worried about her, because she has been missing for months.',
      it: '[[albus-dumbledore|Silente]] mostra a [[harry-potter|Harry]] un altro ricordo. Bertha Jorkins è ancora una studentessa, ed è molto turbata. Ha visto un ragazzo che baciava Florence dietro le serre, e l’ha preso in giro. Lui le ha lanciato una fattura. È andata da Silente a lamentarsi. A Bertha è sempre piaciuto sapere i fatti degli altri. Adesso Silente è preoccupato per lei, perché è scomparsa da mesi.',
    },
  },
  GOBLINNAMES: {
    title: { en: 'Names made up in an exam', it: 'Nomi inventati all’esame' },
    body: {
      en: 'The end-of-year exams have come, and Ron sits the one in History of Magic. He has to write about the goblin rebels, and he has forgotten some of their names. So he makes a few up. It is not hard, he tells [[harry-potter|Harry]] and [[hermione-granger|Hermione]]. They are all called something like Bodrod the Bearded or Urg the Unclean. Harry has no exams, because he is a champion. But he still has the third task to face, in the maze.',
      it: 'Sono arrivati gli esami di fine anno, e Ron fa quello di Storia della Magia. Deve scrivere dei folletti ribelli, e ha dimenticato alcuni nomi. Così ne inventa qualcuno. Non è difficile, racconta a [[harry-potter|Harry]] e [[hermione-granger|Hermione]]. Si chiamano tutti più o meno come Bodrod il Barbuto o Urg l’Impuro. Harry non ha esami, perché è un campione. Ma deve ancora affrontare la terza prova, nel labirinto.',
    },
  },
  OLDDAYS: {
    title: { en: 'Hogwarts before Hagrid', it: 'Hogwarts prima di Hagrid' },
    body: {
      en: '[[molly-weasley|Mrs Weasley]] is at Hogwarts for the day, and it brings back her school years. The gamekeeper then was a man called Ogg. She talks about him at length. The caretaker was Apollyon Pringle, and he was not a man to cross. One night she and Arthur stayed out late, walking together. Arthur was caught by Pringle. He still has the marks, she tells [[harry-potter|Harry]] and [[bill-weasley|Bill Weasley]].',
      it: '[[molly-weasley|La signora Weasley]] passa la giornata a Hogwarts, e le tornano in mente gli anni di scuola. Allora il guardiacaccia era un uomo di nome Ogg. Ne parla a lungo. Il custode era Apollyon Pringle, e con lui non si scherzava. Una notte lei e Arthur restarono fuori fino a tardi, a passeggio. Arthur fu preso da Pringle. Porta ancora i segni, racconta a [[harry-potter|Harry]] e a [[bill-weasley|Bill Weasley]].',
    },
  },
  FAMILYDAY: {
    title: { en: 'A hand on his arm', it: 'Una mano sul braccio' },
    body: {
      en: 'The champions’ families have come to watch the third task. [[harry-potter|Harry]] is afraid of finding the Dursleys there. Instead it is Mrs Weasley and [[bill-weasley|Bill Weasley]] who have come for him. Amos Diggory has a bone to pick. Harry has had all the attention this year, in his view, and his son [[cedric-diggory|Cedric]] is a Hogwarts champion too. Mrs Weasley is furious, and takes Harry’s side. Amos is about to lose his temper. His wife lays a hand on his arm, and he turns away.',
      it: 'Le famiglie dei campioni sono venute a vedere la terza prova. [[harry-potter|Harry]] ha paura di trovarci i Dursley. Invece per lui sono venuti la signora Weasley e [[bill-weasley|Bill Weasley]]. Amos Diggory ha qualcosa da ridire. Secondo lui quest’anno tutte le attenzioni sono state per Harry, e anche suo figlio [[cedric-diggory|Cedric]] è un campione di Hogwarts. La signora Weasley è furiosa, e prende le parti di Harry. Amos sta per perdere la pazienza. Sua moglie gli posa una mano sul braccio, e lui si volta dall’altra parte.',
    },
  },
  DISTURBED: {
    title: {
      en: 'News she should not have had',
      it: 'Notizie che non poteva avere',
    },
    body: {
      en: 'On the morning of the third task there is a new article by Rita Skeeter. It calls [[harry-potter|Harry]] disturbed and dangerous. Draco has been only too happy to talk to her. But the article also says that Harry’s scar hurt during Divination. Rita is not allowed inside Hogwarts, and that classroom is at the top of a tower. How did she hear? Suddenly Hermione has an idea. She runs off to the library to check it, and does not say what it is.',
      it: 'La mattina della terza prova esce un nuovo articolo di Rita Skeeter. Definisce [[harry-potter|Harry]] disturbato e pericoloso. Draco è stato ben felice di parlare con lei. Ma l’articolo dice anche che a Harry ha fatto male la cicatrice durante Divinazione. Rita non può entrare a Hogwarts, e quell’aula è in cima a una torre. Come ha fatto a saperlo? All’improvviso Hermione ha un’idea. Corre in biblioteca a controllare, e non dice di che si tratta.',
    },
  },
  PERCYTROUBLE: {
    title: {
      en: 'An empty seat among the judges',
      it: 'Un posto vuoto tra i giudici',
    },
    body: {
      en: 'For months Percy has run the office in place of [[barty-crouch|Mr Crouch]], who sent him his orders by letter. Now Mr Crouch has disappeared, and the Ministry has questions. Did those letters really come from him? Percy never noticed anything wrong. He is called in to explain himself, and cannot be a judge at the third task. The Minister, Fudge, takes the seat. [[molly-weasley|Mrs Weasley]] tells [[harry-potter|Harry]] about it. The matter is being kept quiet.',
      it: 'Per mesi Percy ha mandato avanti l’ufficio al posto del [[barty-crouch|signor Crouch]], che gli dava gli ordini per lettera. Ora il signor Crouch è scomparso, e il Ministero ha delle domande. Quelle lettere erano davvero sue? Percy non si è mai accorto di niente. Viene chiamato a spiegarsi, e non può fare il giudice alla terza prova. Il suo posto lo prende il Ministro, Caramell. È [[molly-weasley|la signora Weasley]] a raccontarlo a [[harry-potter|Harry]]. La faccenda viene tenuta nascosta.',
    },
  },
  LASTSKREWT: {
    title: { en: 'Ten feet long', it: 'Lunghi tre metri' },
    body: {
      en: 'In September [[rubeus-hagrid|Hagrid]]’s Blast-Ended Skrewts were so small that a hundred fitted in one crate. Nobody knew what they ate. They killed one another, and by June only a few were left. Now they are about ten feet long, with a sting, and armour that spells bounce off. One of them is in the maze of the third task. [[harry-potter|Harry]] comes face to face with it. At last one of his spells hits it underneath, where it has no armour, and it stops just in time.',
      it: 'A settembre gli Schiopodi Sparacoda di [[rubeus-hagrid|Hagrid]] erano così piccoli che in una cassa ce ne stavano cento. Nessuno sapeva che cosa mangiassero. Si uccidevano tra loro, e a giugno ne restavano solo alcuni. Ora sono lunghi circa tre metri, con un pungiglione e una corazza che respinge gli incantesimi. Uno è nel labirinto della terza prova. [[harry-potter|Harry]] se lo trova davanti. Alla fine un suo incantesimo lo colpisce di sotto, dove non ha corazza, e lo ferma appena in tempo.',
    },
  },
  RIDDLE: {
    title: {
      en: 'The riddle on the shortest way',
      it: 'L’indovinello sulla via più breve',
    },
    body: {
      en: '[[harry-potter|Harry]] is close to the middle of the maze when a sphinx blocks his path. She has the body of a huge lion and the head of a woman. This is the quickest way to the cup, she tells him, but he must solve her riddle. If he gets it wrong, she will attack. If he says nothing, he can turn back unharmed. Harry works it out, one piece at a time. The answer is a spider. The sphinx steps aside. A little further on, he meets a real one.',
      it: '[[harry-potter|Harry]] è vicino al centro del labirinto quando una sfinge gli sbarra la strada. Ha il corpo di un enorme leone e la testa di donna. Questa è la via più breve per la coppa, gli dice, ma deve risolvere il suo indovinello. Se sbaglia, lei lo attaccherà. Se non dice niente, può tornare indietro senza danni. Harry lo risolve un pezzo alla volta. La risposta è un ragno. La sfinge si fa da parte. Poco più avanti, Harry ne incontra uno vero.',
    },
  },
  TOGETHER: {
    title: { en: 'Two hands on one cup', it: 'Due mani su una coppa' },
    body: {
      en: 'The third task is a maze, and the Triwizard Cup is somewhere inside it. [[albus-dumbledore|Dumbledore]] and the whole school wait outside. Fleur is soon out of the contest. Then Krum attacks Cedric, and is left lying Stunned. Only the two Hogwarts champions are still in it. They reach the cup at the same time, and Harry has helped Cedric on the way. Neither of them wants to beat the other now. They take hold of it together. But the cup is not only a prize. It carries them both far away from Hogwarts, to a dark graveyard.',
      it: 'La terza prova è un labirinto, e da qualche parte, lì dentro, c’è la Coppa Tremaghi. [[albus-dumbledore|Silente]] e tutta la scuola aspettano fuori. Fleur è presto fuori gara. Poi Krum attacca Cedric, e resta a terra Schiantato. Rimangono solo i due campioni di Hogwarts. Arrivano alla coppa nello stesso momento, e lungo la strada Harry ha aiutato Cedric. Ormai nessuno dei due vuole battere l’altro. La afferrano insieme. Ma la coppa non è soltanto un premio. Li porta tutti e due lontano da Hogwarts, in un cimitero buio.',
    },
  },
  SPARE: {
    title: {
      en: 'The one who was not expected',
      it: 'Quello che nessuno aspettava',
    },
    body: {
      en: 'The cup has brought Cedric and [[harry-potter|Harry]] to a graveyard. Cedric has no idea where they are. He stays beside Harry, with his wand ready. A man comes towards them out of the dark, carrying a bundle. It is [[peter-pettigrew|Peter Pettigrew]], and the bundle is [[lord-voldemort|Voldemort]]. Only Harry was supposed to come. A cold voice gives the order to kill the other one. Pettigrew obeys at once. Cedric has no time to defend himself.',
      it: 'La coppa ha portato Cedric e [[harry-potter|Harry]] in un cimitero. Cedric non ha idea di dove siano. Resta accanto a Harry, con la bacchetta pronta. Dal buio viene verso di loro un uomo con un fagotto in braccio. È [[peter-pettigrew|Peter Minus]], e il fagotto è [[lord-voldemort|Voldemort]]. Doveva arrivare soltanto Harry. Una voce gelida ordina di uccidere l’altro. Minus obbedisce subito. Cedric non ha il tempo di difendersi.',
    },
  },
  CAULDRON: {
    title: { en: 'Bone, flesh and blood', it: 'Osso, carne e sangue' },
    body: {
      en: 'Harry is held fast at a grave, and can only watch. Pettigrew lowers Voldemort into a cauldron. Then he adds three things. The first is a bone of Voldemort’s father, taken from his grave. The second is his own hand, which he cuts off himself. The third is Harry’s blood. A man rises from the cauldron, tall and white, with a face like a snake’s. Thirteen years after he lost his body, Voldemort is back. All this happens a few steps from [[cedric-diggory|Cedric]], who is dead.',
      it: 'Harry è bloccato contro una tomba, e può soltanto guardare. Minus immerge Voldemort in un calderone. Poi aggiunge tre cose. La prima è un osso del padre di Voldemort, preso dalla sua tomba. La seconda è la propria mano, che si taglia da solo. La terza è il sangue di Harry. Dal calderone si alza un uomo alto e bianco, con il viso simile a quello di un serpente. Tredici anni dopo aver perso il corpo, Voldemort è tornato. Tutto questo accade a pochi passi da [[cedric-diggory|Cedric]], che è morto.',
    },
  },
  FORETOLD: {
    title: { en: 'The prophecy comes true', it: 'La profezia si avvera' },
    body: {
      en: 'A year ago Professor Trelawney spoke to [[harry-potter|Harry]] in a strange, deep voice. Voldemort’s servant would break free and go back to his master, she said. With his help Voldemort would rise again, greater and more terrible than before. Afterwards she remembered nothing. That same night [[peter-pettigrew|Pettigrew]] escaped. Now the rest has come true as well: Pettigrew has given Voldemort a body. Most of what Trelawney foretells is nonsense. This was not.',
      it: 'Un anno fa la professoressa Cooman parlò a [[harry-potter|Harry]] con una voce strana e profonda. Il servo di Voldemort si sarebbe liberato e sarebbe tornato dal suo padrone, disse. Con il suo aiuto Voldemort sarebbe risorto, più grande e più terribile di prima. Dopo non ricordava niente. Quella notte stessa [[peter-pettigrew|Minus]] fuggì. Ora si è avverato anche il resto: Minus ha ridato un corpo a Voldemort. Quasi tutto quello che la Cooman prevede è senza senso. Questo no.',
    },
  },
  OLDFRIENDS: {
    title: { en: 'Thirteen years late', it: 'Con tredici anni di ritardo' },
    body: {
      en: 'Voldemort touches the mark on [[peter-pettigrew|Pettigrew]]’s arm, and his followers feel it. They appear among the graves in masks and dark cloaks. He is not pleased to see them. For thirteen years not one of them looked for him. He goes from one to the next: Crabbe, Goyle, Macnair. Lucius Malfoy, [[draco-malfoy|Draco]]’s father, swears that he would have come at the first sign. Voldemort answers that there were plenty of signs. [[harry-potter|Harry]] hears every name.',
      it: 'Voldemort tocca il marchio sul braccio di [[peter-pettigrew|Minus]], e i suoi seguaci lo sentono. Compaiono tra le tombe, con maschere e mantelli scuri. Lui non è contento di vederli. In tredici anni nessuno di loro l’ha cercato. Passa dall’uno all’altro: Tiger, Goyle, Macnair. Lucius Malfoy, il padre di [[draco-malfoy|Draco]], giura che sarebbe venuto al primo segno. Voldemort risponde che di segni ce n’erano molti. [[harry-potter|Harry]] sente tutti i nomi.',
    },
  },
  SILVERHAND: {
    title: { en: 'A reward in silver', it: 'Una ricompensa d’argento' },
    body: {
      en: 'Pettigrew has cut off his own hand to bring his master back. He is holding the stump and is in great pain. [[lord-voldemort|Voldemort]] makes him wait. First he calls his other followers, and tells them what he thinks of them. They never looked for him. Pettigrew at least came back. So in the end Voldemort raises his wand and gives him a new hand, made of shining silver. Pettigrew looks at it in wonder.',
      it: 'Minus si è tagliato una mano per far tornare il suo padrone. Si stringe il moncherino, e soffre molto. [[lord-voldemort|Voldemort]] lo fa aspettare. Prima chiama gli altri suoi seguaci, e dice loro quello che pensa. Non l’hanno mai cercato. Minus almeno è tornato. Così alla fine Voldemort alza la bacchetta e gli dà una mano nuova, d’argento lucente. Minus la guarda meravigliato.',
    },
  },
  OLDMAGIC: {
    title: {
      en: 'What a mother left behind',
      it: 'Quello che lascia una madre',
    },
    body: {
      en: 'In the graveyard [[lord-voldemort|Voldemort]] explains to his followers how he lost his powers. It was not the strength of a baby. Lily Potter gave her life for her son, and her love protected him. It was old magic, and Voldemort had not thought of it. After that he could not touch the boy. But now he has Harry’s blood in his own veins. He reaches out a finger and touches Harry’s face. It no longer hurts him. It is Harry who screams.',
      it: 'Nel cimitero [[lord-voldemort|Voldemort]] spiega ai suoi seguaci come perse i suoi poteri. Non fu per la forza di un neonato. Lily Potter diede la vita per suo figlio, e il suo amore lo protesse. Era una magia antica, e Voldemort non ci aveva pensato. Da allora non poteva toccare il bambino. Ma adesso nelle sue vene c’è il sangue di Harry. Allunga un dito e tocca il viso di Harry. A lui non fa più male. È Harry a gridare.',
    },
  },
  FAMILYGRAVE: {
    title: {
      en: 'The family under the stone',
      it: 'La famiglia sotto la lapide',
    },
    body: {
      en: '[[harry-potter|Harry]] is a prisoner in the graveyard where the Riddles are buried, father, mother and grown-up son. [[lord-voldemort|Voldemort]] has just used a bone of the son to get his body back. Now he tells Harry whose bones he is standing on: [[tom-riddles-father|his own father’s]]. So the couple buried there with him were Voldemort’s grandparents. They had a grandson who became the most feared wizard of all.',
      it: '[[harry-potter|Harry]] è prigioniero nel cimitero dove sono sepolti i Riddle, padre, madre e figlio adulto. [[lord-voldemort|Voldemort]] ha appena usato un osso del figlio per riavere il suo corpo. Ora dice a Harry su quali ossa si trova: [[tom-riddles-father|quelle di suo padre]]. Quindi i due sepolti lì con lui erano i nonni di Voldemort. Avevano un nipote che è diventato il mago più temuto di tutti.',
    },
  },
  ABANDONED: {
    title: { en: 'The man who walked out', it: 'L’uomo che se ne andò' },
    body: {
      en: '[[lord-voldemort|Voldemort]] points to the big house on the hill, and tells [[harry-potter|Harry]] about his father. He was a Muggle and lived up there. A witch from the village fell in love with him, and they married. When she told him what she was, he left her. She died giving birth to their son, who grew up in a Muggle orphanage. The boy had his father’s name, and hated it. He swore to find him. He did, and he killed him.',
      it: '[[lord-voldemort|Voldemort]] indica la grande casa sulla collina, e parla a [[harry-potter|Harry]] di suo padre. Era un babbano, e viveva lassù. Una strega del villaggio si innamorò di lui, e si sposarono. Quando lei gli disse che cos’era, lui la lasciò. Lei morì dando alla luce il figlio, che crebbe in un orfanotrofio babbano. Il ragazzo portava il nome del padre, e lo odiava. Giurò di trovarlo. Lo trovò, e lo uccise.',
    },
  },
  BEGGING: {
    title: { en: 'No good asking for mercy', it: 'Inutile chiedere pietà' },
    body: {
      en: 'The Death Eaters stand in a circle, and [[lord-voldemort|Voldemort]] tells them that they let him down. Avery cannot bear it. He throws himself at his master’s feet and begs him to forgive them all. Voldemort answers with the Cruciatus Curse. He does not forgive, he says. He wants thirteen years of service first. Nott tries another way. He bows low, and says that he is his most faithful servant. Voldemort cuts him short. [[harry-potter|Harry]] sees it all.',
      it: 'I Mangiamorte sono in cerchio, e [[lord-voldemort|Voldemort]] dice che l’hanno deluso. Avery non resiste. Si getta ai piedi del padrone e lo supplica di perdonarli tutti. Voldemort risponde con la Maledizione Cruciatus. Lui non perdona, dice. Prima vuole tredici anni di servizio. Nott prova in un altro modo. Si inchina fino a terra, e dice di essere il suo servo più fedele. Voldemort lo interrompe. [[harry-potter|Harry]] vede tutto.',
    },
  },
  EMPTYPLACES: {
    title: { en: 'A gap in the circle', it: 'Un vuoto nel cerchio' },
    body: {
      en: '[[lord-voldemort|Voldemort]] stops at a wide gap between two of his followers. The Lestranges should be standing there, he says. They are in Azkaban. The others told everyone that they had never been on his side, or that they had been forced. The Lestranges went to prison rather than deny him. Voldemort means to set them free, and to honour them beyond their dreams. [[lucius-malfoy|Lucius Malfoy]] and the rest have to stand there and listen.',
      it: '[[lord-voldemort|Voldemort]] si ferma davanti a un largo vuoto tra due dei suoi seguaci. Lì dovrebbero esserci i Lestrange, dice. Sono ad Azkaban. Gli altri hanno raccontato a tutti di non essere mai stati dalla sua parte, o di esserci stati costretti. I Lestrange sono andati in prigione piuttosto che rinnegarlo. Voldemort vuole liberarli, e onorarli oltre ogni loro sogno. [[lucius-malfoy|Lucius Malfoy]] e gli altri devono restare ad ascoltare.',
    },
  },
  ALBANIA: {
    title: { en: 'Years without a body', it: 'Anni senza un corpo' },
    body: {
      en: '[[lord-voldemort|Voldemort]] tells his followers where he has been. He hid in a forest in Albania, weaker than a ghost, and lived inside animals. Then a young teacher came by: Quirrell. He was easy to win over, and Voldemort shared his body. But the plan to steal the Philosopher’s Stone failed. Quirrell died, and Voldemort went back to the forest. Later [[peter-pettigrew|Pettigrew]] found him. A potion made with venom from Nagini, his snake, gave him a small, weak body, strong enough to travel.',
      it: '[[lord-voldemort|Voldemort]] racconta ai suoi seguaci dov’è stato. Si nascondeva in una foresta in Albania, più debole di un fantasma, e viveva dentro gli animali. Poi passò di lì un giovane insegnante: Raptor. Fu facile da conquistare, e Voldemort divise il suo corpo. Ma il piano per rubare la Pietra Filosofale fallì. Raptor morì, e Voldemort tornò nella foresta. Più tardi lo trovò [[peter-pettigrew|Minus]]. Una pozione fatta con il veleno di Nagini, il suo serpente, gli diede un corpo piccolo e debole, ma abbastanza forte per viaggiare.',
    },
  },
  WAYSIDEINN: {
    title: {
      en: 'The wrong person at the inn',
      it: 'La persona sbagliata alla locanda',
    },
    body: {
      en: 'Bertha Jorkins was on holiday in Albania when she stopped at an inn. There she saw [[peter-pettigrew|Peter Pettigrew]], whom everyone thought dead. She recognised him. He talked her into a walk in the forest, and took her to [[lord-voldemort|Voldemort]]. Under torture she told him about the Triwizard Tournament, and about a faithful Death Eater who was ready to help him. Someone had put a Memory Charm on her, and he broke through it. Then he had no more use for her, and killed her.',
      it: 'Bertha Jorkins era in vacanza in Albania quando si fermò in una locanda. Lì vide [[peter-pettigrew|Peter Minus]], che tutti credevano morto. Lo riconobbe. Lui la convinse a fare una passeggiata nella foresta, e la portò da [[lord-voldemort|Voldemort]]. Sotto tortura lei gli parlò del Torneo Tremaghi, e di un Mangiamorte fedele, pronto ad aiutarlo. Qualcuno le aveva fatto un Incantesimo di Memoria, e lui lo spezzò. Poi non gli serviva più, e la uccise.',
    },
  },
  THREADOFLIGHT: {
    title: { en: 'Bow to me', it: 'Inchinati' },
    body: {
      en: 'Voldemort wants a duel, so that his followers can see who is stronger. He orders Harry to bow, and forces him to when he will not. He hurts him with the Cruciatus Curse. Harry does not want to die hiding behind a gravestone. He comes out and raises his wand. The two spells meet in the air, and a beam of light ties the wands together. [[lucius-malfoy|Lucius Malfoy]] and the others can only watch. Harry holds on with all his strength. Then he lets go and runs, and the cup carries him away.',
      it: 'Voldemort vuole un duello, perché i suoi seguaci vedano chi è il più forte. Ordina a Harry di inchinarsi, e quando lui non lo fa lo costringe. Lo tormenta con la Maledizione Cruciatus. Harry non vuole morire nascosto dietro una lapide. Esce allo scoperto e alza la bacchetta. I due incantesimi si incontrano a mezz’aria, e un raggio di luce lega le bacchette. [[lucius-malfoy|Lucius Malfoy]] e gli altri possono solo guardare. Harry resiste con tutte le sue forze. Poi lascia la presa e corre, e la coppa lo porta via.',
    },
  },
  SHADOWS: {
    title: { en: 'Four against Voldemort', it: 'In quattro contro Voldemort' },
    body: {
      en: '[[harry-potter|Harry]]’s wand and [[lord-voldemort|Voldemort]]’s are joined by a beam of light. Then the dead begin to come out of Voldemort’s wand, like shadows. There is Cedric. There is Frank Bryce, the old man whom Harry saw die in a dream. There are James and Lily, his parents. James tells him to run for the cup when the light breaks. They will hold Voldemort back for a moment. Cedric asks him to take his body home. Then Harry lets go, and the shadows close in on Voldemort.',
      it: 'La bacchetta di [[harry-potter|Harry]] e quella di [[lord-voldemort|Voldemort]] sono unite da un raggio di luce. Poi dalla bacchetta di Voldemort cominciano a uscire i morti, come ombre. C’è Cedric. C’è Frank Bryce, il vecchio che Harry ha visto morire in un sogno. Ci sono James e Lily, i suoi genitori. James gli dice di correre alla coppa quando la luce si spezza. Loro tratterranno Voldemort per un momento. Cedric gli chiede di riportare a casa il suo corpo. Poi Harry lascia la presa, e le ombre si stringono intorno a Voldemort.',
    },
  },
  DONTLETGO: {
    title: {
      en: 'Bertha comes back for a moment',
      it: 'Bertha torna per un momento',
    },
    body: {
      en: 'For months nobody at the Ministry worried about Bertha Jorkins. She was forgetful, and they thought that she had got lost on holiday. [[harry-potter|Harry]] finds out the truth in a graveyard. During his duel with [[lord-voldemort|Voldemort]], people who were killed by that wand come out of it like shadows. One of them is Bertha. She looks at the two wands tied together, and shouts to Harry not to let go. When he runs for his life, she helps to shield him.',
      it: 'Per mesi nessuno al Ministero si è preoccupato per Bertha Jorkins. Era smemorata, e pensavano che si fosse persa in vacanza. [[harry-potter|Harry]] scopre la verità in un cimitero. Durante il duello con [[lord-voldemort|Voldemort]], dalla sua bacchetta escono come ombre le persone che ha ucciso. Una è Bertha. Guarda le due bacchette unite, e grida a Harry di non lasciare la presa. Quando lui corre per salvarsi, lei aiuta a proteggerlo.',
    },
  },
  HOMECOMING: {
    title: { en: 'Back on the grass', it: 'Di nuovo sul prato' },
    body: {
      en: '[[harry-potter|Harry]] lands on the grass in front of the crowd, holding the cup and Cedric’s body. At first people think that the task is over. Then they see that Cedric is dead. Fudge, the Minister, hurries over, horrified. Harry tells [[albus-dumbledore|Dumbledore]] that Voldemort is back, and that Cedric asked to be taken home. Amos Diggory was there to see his son win. Instead, Cedric is brought back to him dead.',
      it: '[[harry-potter|Harry]] atterra sull’erba davanti alla folla, stringendo la coppa e il corpo di Cedric. All’inizio la gente pensa che la prova sia finita. Poi vede che Cedric è morto. Caramell, il Ministro, accorre inorridito. Harry dice a [[albus-dumbledore|Silente]] che Voldemort è tornato, e che Cedric ha chiesto di essere riportato a casa. Amos Diggory era venuto a vedere vincere suo figlio. Invece Cedric gli viene riportato morto.',
    },
  },
  WRONGMOODY: {
    title: { en: 'The man who was not Moody', it: 'L’uomo che non era Moody' },
    body: {
      en: 'In the confusion, the man teaching as [[alastor-moody|Moody]] leads Harry away to his office. He wants to hear all about [[lord-voldemort|Voldemort]]. Little by little it becomes clear what he has done. It was he who put Harry’s name in the Goblet of Fire, and made sure that he won. Now he means to kill him. Dumbledore breaks in with Snape and McGonagall, and overpowers him. They give him a potion that forces him to tell the truth. His face begins to change. He is Barty Crouch Junior, the son whom Mr Crouch sent to prison.',
      it: 'Nella confusione, l’uomo che insegnava come [[alastor-moody|Moody]] porta via Harry, nel suo ufficio. Vuole sapere tutto di [[lord-voldemort|Voldemort]]. A poco a poco si capisce che cosa ha fatto. È stato lui a mettere il nome di Harry nel Calice di Fuoco, e a fare in modo che vincesse. Ora vuole ucciderlo. Silente irrompe con Piton e la McGranitt, e lo mette fuori combattimento. Gli danno una pozione che costringe a dire la verità. Il suo viso comincia a cambiare. È Barty Crouch Jr., il figlio che il signor Crouch mandò in prigione.',
    },
  },
  TRUNK: {
    title: { en: 'At the bottom of the trunk', it: 'In fondo al baule' },
    body: {
      en: 'In Moody’s office there is a big trunk. When it is opened, the real Alastor Moody is lying at the very bottom. He has been a prisoner there for most of the year. His wooden leg and his magical eye are gone. [[mr-crouchs-son|Barty Crouch Junior]] took them, and took his place as well. He drank Polyjuice Potion from a flask all day long, to look like him. [[albus-dumbledore|Dumbledore]] is an old friend of Moody’s. Even he did not notice until that night.',
      it: 'Nell’ufficio di Moody c’è un grande baule. Quando viene aperto, in fondo c’è il vero Alastor Moody. È rimasto lì prigioniero per quasi tutto l’anno. Non ha più la gamba di legno né l’occhio magico. Li ha presi [[mr-crouchs-son|Barty Crouch Jr.]], che ha preso anche il suo posto. Beveva tutto il giorno Pozione Polisucco da una fiaschetta, per avere il suo aspetto. [[albus-dumbledore|Silente]] è un vecchio amico di Moody. Nemmeno lui se n’è accorto fino a quella notte.',
    },
  },
  HIDDENHELP: {
    title: { en: 'Help from the wrong man', it: 'L’aiuto dell’uomo sbagliato' },
    body: {
      en: '[[harry-potter|Harry]] had more help in the tournament than he knew. [[mr-crouchs-son|Barty Crouch Junior]], disguised as [[alastor-moody|Alastor Moody]], needed him to win. He put it into Hagrid’s head to show Harry the dragons. He gave Neville a book that told how to breathe under water. He told [[cedric-diggory|Cedric]] how to listen to the golden egg, sure that he would pass it on. And in the maze he bewitched Krum and made him attack Cedric. None of them knew that they were being used.',
      it: '[[harry-potter|Harry]] ha avuto nel torneo più aiuto di quanto sapesse. [[mr-crouchs-son|Barty Crouch Jr.]], travestito da [[alastor-moody|Alastor Moody]], aveva bisogno che vincesse. Fu lui a mettere in testa a Hagrid di mostrargli i draghi. Diede a Neville un libro che spiegava come respirare sott’acqua. Disse a [[cedric-diggory|Cedric]] come ascoltare l’uovo d’oro, sicuro che l’avrebbe detto a Harry. E nel labirinto stregò Krum e gli fece attaccare Cedric. Nessuno di loro sapeva di essere usato.',
    },
  },
  FATHERANDSON: {
    title: {
      en: 'The last person he met',
      it: 'L’ultima persona che incontrò',
    },
    body: {
      en: 'Mr Crouch once led the court that judged the Death Eaters. He sent his own [[mr-crouchs-son|son]] to Azkaban, and said that he was no son of his. He did not live to see the end of the tournament. He was killed near the Forbidden Forest, beside the school. The murderer was that same son, who was teaching at Hogwarts with [[alastor-moody|Alastor Moody]]’s face. Everyone took him for the real one. Who he really is comes out on the night when [[harry-potter|Harry]] returns from the graveyard.',
      it: 'Un tempo il signor Crouch guidava il tribunale che giudicava i Mangiamorte. Mandò ad Azkaban il suo stesso [[mr-crouchs-son|figlio]], e disse che non era più figlio suo. Non visse abbastanza da vedere la fine del torneo. Fu ucciso vicino alla Foresta Proibita, accanto alla scuola. L’assassino era proprio quel figlio, che insegnava a Hogwarts con la faccia di [[alastor-moody|Alastor Moody]]. Tutti lo credevano quello vero. Chi è davvero si scopre la notte in cui [[harry-potter|Harry]] torna dal cimitero.',
    },
  },
  TRADEPLACES: {
    title: {
      en: 'A mother’s last wish',
      it: 'L’ultimo desiderio di una madre',
    },
    body: {
      en: 'Mrs Crouch knew that she was dying. She asked her [[barty-crouch|husband]] for one last favour: to save their [[mr-crouchs-son|son]] from Azkaban. He loved her, and he agreed. When they visited the prison, mother and son drank Polyjuice Potion, and each took the other’s face. The son walked out with his father. She stayed in the cell, and went on drinking the potion until she died. She was buried there under her son’s name. The Dementors are blind, and noticed nothing.',
      it: 'La signora Crouch sapeva di essere in fin di vita. Chiese al [[barty-crouch|marito]] un ultimo favore: salvare il loro [[mr-crouchs-son|figlio]] da Azkaban. Lui la amava, e accettò. Durante la visita alla prigione, madre e figlio bevvero la Pozione Polisucco, e ognuno prese l’aspetto dell’altra. Il figlio uscì con il padre. Lei rimase nella cella, e continuò a bere la pozione finché morì. Fu sepolta lì con il nome del figlio. I Dissennatori sono ciechi, e non si accorsero di niente.',
    },
  },
  ELFSECRET: {
    title: { en: 'The secret Winky kept', it: 'Il segreto di Winky' },
    body: {
      en: '[[severus-snape|Snape]] brings Winky up from the kitchens, and she sees [[mr-crouchs-son|Barty Crouch Junior]] on the floor. Now her secret comes out. For years his father hid him at home under an Invisibility Cloak, and Winky looked after him. She felt sorry for him. She begged [[barty-crouch|Mr Crouch]] to let him see the World Cup. He sat beside her, and nobody could see him. But he stole a wand, and made the Dark Mark with it. Now she hears him say that he has killed her old master, and she breaks down.',
      it: '[[severus-snape|Piton]] porta Winky su dalle cucine, e lei vede [[mr-crouchs-son|Barty Crouch Jr.]] sul pavimento. Ora il suo segreto viene fuori. Per anni il padre lo nascose in casa sotto un Mantello dell’Invisibilità, e Winky si prendeva cura di lui. Le faceva pena. Supplicò [[barty-crouch|il signor Crouch]] di fargli vedere la Coppa del Mondo. Era seduto accanto a lei, e nessuno poteva vederlo. Ma rubò una bacchetta, e con quella evocò il Marchio Nero. Ora Winky lo sente dire che ha ucciso il suo vecchio padrone, e crolla.',
    },
  },
  MEMORYCHARM: {
    title: {
      en: 'Why Bertha forgot things',
      it: 'Perché Bertha dimenticava tutto',
    },
    body: {
      en: 'One day Bertha Jorkins took some papers to [[barty-crouch|Mr Crouch]]’s house. He was out. While she waited, she heard [[winky|Winky]] talking to someone who could not be seen. Bertha was curious, and worked out who it was: [[mr-crouchs-son|the son]], whom everyone thought dead. Mr Crouch came home and cast a Memory Charm on her, to make her forget. It was so strong that it harmed her for good. At the Ministry people laughed at her bad memory. None of them knew where it came from.',
      it: 'Un giorno Bertha Jorkins portò dei documenti a casa del [[barty-crouch|signor Crouch]]. Lui non c’era. Mentre aspettava, sentì [[winky|Winky]] parlare con qualcuno che non si vedeva. Bertha era curiosa, e capì chi era: [[mr-crouchs-son|il figlio]], che tutti credevano morto. Il signor Crouch tornò a casa e le fece un Incantesimo di Memoria, per farle dimenticare tutto. Era così forte che la danneggiò per sempre. Al Ministero si rideva della sua cattiva memoria. Nessuno sapeva da dove venisse.',
    },
  },
  RANAWAY: {
    title: { en: 'The headmaster who ran', it: 'Il preside che scappò' },
    body: {
      en: 'All year the mark on Karkaroff’s arm has been getting darker, and he has been more and more afraid. On the night of the third task it burns. [[lord-voldemort|Voldemort]] is calling his followers. Karkaroff cannot go to him: he gave the names of too many of them to the Ministry. So he runs away, and leaves [[viktor-krum|Krum]] and his other students behind. [[harry-potter|Harry]] had thought that he was the one who put his name in the Goblet. He was wrong.',
      it: 'Per tutto l’anno il marchio sul braccio di Karkaroff è diventato più scuro, e lui ha avuto sempre più paura. La notte della terza prova il marchio brucia. [[lord-voldemort|Voldemort]] chiama i suoi seguaci. Karkaroff non può andare da lui: ha fatto i nomi di troppi di loro al Ministero. Così scappa, e abbandona [[viktor-krum|Krum]] e gli altri suoi studenti. [[harry-potter|Harry]] credeva che fosse stato lui a mettere il suo nome nel Calice. Si sbagliava.',
    },
  },
  OVERHEARDPLANT: {
    title: {
      en: 'A conversation meant for Dobby',
      it: 'Una conversazione per Dobby',
    },
    body: {
      en: 'Before the second task, Dobby brought [[harry-potter|Harry]] gillyweed, so that he could breathe under water. He was very proud of it. Now Harry learns how Dobby knew. The man teaching as [[alastor-moody|Moody]] had talked about gillyweed with [[minerva-mcgonagall|McGonagall]], and had made sure that Dobby could hear. Dobby ran to take some from [[severus-snape|Snape]]’s office. He only wanted to help a friend. He did not know that somebody had planned it.',
      it: 'Prima della seconda prova, Dobby portò a [[harry-potter|Harry]] l’algabranchia, per farlo respirare sott’acqua. Ne era molto orgoglioso. Ora Harry scopre come faceva Dobby a saperlo. L’uomo che insegnava come [[alastor-moody|Moody]] aveva parlato dell’algabranchia con la [[minerva-mcgonagall|McGranitt]], facendo in modo che Dobby sentisse. Dobby corse a prenderne un po’ nell’ufficio di [[severus-snape|Piton]]. Voleva soltanto aiutare un amico. Non sapeva che qualcuno l’aveva previsto.',
    },
  },
  SOULTAKEN: {
    title: {
      en: 'A witness nobody can question',
      it: 'Un testimone che nessuno può interrogare',
    },
    body: {
      en: 'Barty Crouch Junior has confessed, and McGonagall is guarding him. He could tell the whole Ministry that [[lord-voldemort|Voldemort]] is back. Then [[cornelius-fudge|Fudge]] arrives, with a Dementor to protect him. McGonagall is furious: she does not want that thing in the castle. But the Dementor goes straight to the prisoner and takes his soul. He is still breathing, and there is nobody left inside. Fudge says that it is no great loss. The man was mad, in his opinion. They are still quarrelling when they reach the hospital wing.',
      it: 'Barty Crouch Jr. ha confessato, e la McGranitt gli fa la guardia. Potrebbe dire a tutto il Ministero che [[lord-voldemort|Voldemort]] è tornato. Poi arriva [[cornelius-fudge|Caramell]], con un Dissennatore per proteggerlo. La McGranitt è furiosa: non vuole quella cosa nel castello. Ma il Dissennatore va dritto dal prigioniero e gli toglie l’anima. Respira ancora, ma dentro non c’è più nessuno. Caramell dice che non è una gran perdita. Secondo lui quell’uomo era pazzo. Stanno ancora litigando quando arrivano in infermeria.',
    },
  },
  PARTING: {
    title: {
      en: 'The Minister will not listen',
      it: 'Il Ministro non vuole ascoltare',
    },
    body: {
      en: 'Dumbledore tells Fudge that Voldemort is back. He asks him to take the [[dementors|Dementors]] away from Azkaban, and to send messengers to the giants. Fudge is horrified. He has read that [[harry-potter|Harry]] is disturbed, and will not believe him. Snape rolls up his sleeve and shows him the mark on his arm. It burned that night, when Voldemort called. It is no use. Fudge is afraid of losing everything he has. From now on, says Dumbledore, they will go separate ways.',
      it: 'Silente dice a Caramell che Voldemort è tornato. Gli chiede di togliere i [[dementors|Dissennatori]] da Azkaban, e di mandare dei messaggeri ai giganti. Caramell è inorridito. Ha letto che [[harry-potter|Harry]] è disturbato, e non gli crede. Piton si tira su la manica e gli mostra il marchio sul braccio. Quella notte ha bruciato, quando Voldemort ha chiamato. È inutile. Caramell ha paura di perdere tutto quello che ha. D’ora in poi, dice Silente, le loro strade si dividono.',
    },
  },
  NAMESREFUSED: {
    title: {
      en: 'Names the Minister knows',
      it: 'Nomi che il Ministro conosce',
    },
    body: {
      en: '[[harry-potter|Harry]] saw the Death Eaters come back to Voldemort, and he can say who they were. He starts with Lucius Malfoy. [[cornelius-fudge|Fudge]] is offended. Malfoy was cleared long ago, and he gives money to good causes. Harry names Macnair. He works for the Ministry, and Fudge will not hear a word against him. All these names were in the newspapers years ago, answers Fudge, and Harry could have read them there. So the two of them go on with their lives as if nothing had happened.',
      it: '[[harry-potter|Harry]] ha visto i Mangiamorte tornare da Voldemort, e può dire chi erano. Comincia da Lucius Malfoy. [[cornelius-fudge|Caramell]] si offende. Malfoy è stato assolto tanto tempo fa, e dà soldi per buone cause. Harry nomina Macnair. Lavora per il Ministero, e Caramell non vuole sentire una parola contro di lui. Questi nomi erano sui giornali anni fa, risponde Caramell, e Harry può averli letti lì. Così quei due continuano la loro vita come se niente fosse.',
    },
  },
  SAMEFEATHER: {
    title: {
      en: 'Two feathers from one bird',
      it: 'Due piume dello stesso uccello',
    },
    body: {
      en: 'Harry tells [[albus-dumbledore|Dumbledore]] and [[sirius-black|Sirius]] how the two wands were joined. Dumbledore can explain it. Inside each of them is a feather from the same bird, and wands like that will not fight properly against each other. The bird is Fawkes, who is in the room with them. Ollivander made both wands. He wrote to Dumbledore as soon as Harry bought his. While Harry is telling his story, Fawkes cries on his injured leg, and the wound closes.',
      it: 'Harry racconta a [[albus-dumbledore|Silente]] e a [[sirius-black|Sirius]] come si sono unite le due bacchette. Silente sa spiegarlo. In ognuna c’è una piuma dello stesso uccello, e bacchette così non combattono davvero l’una contro l’altra. L’uccello è Fanny, che è nella stanza con loro. Le bacchette le fece tutte e due Ollivander. Scrisse a Silente appena Harry comprò la sua. Mentre Harry racconta, Fanny piange sulla sua gamba ferita, e la ferita si chiude.',
    },
  },
  TRUCE: {
    title: { en: 'The dog by the bed', it: 'Il cane accanto al letto' },
    body: {
      en: 'A big black dog is keeping [[harry-potter|Harry]] company in the hospital wing. [[albus-dumbledore|Dumbledore]] asks it to take its real shape. Mrs Weasley is shocked: it is Sirius Black, and she thinks that he is a murderer. [[ron-weasley|Ron]] has to convince her that he is not. [[severus-snape|Snape]] is there too, and looks at Sirius with hatred. Dumbledore says that they are on the same side now, and makes them shake hands. Then he sends Sirius off to warn their old friends. He has to leave Harry again.',
      it: 'In infermeria un grosso cane nero tiene compagnia a [[harry-potter|Harry]]. [[albus-dumbledore|Silente]] gli chiede di riprendere il suo vero aspetto. La signora Weasley è sconvolta: è Sirius Black, e lei lo crede un assassino. [[ron-weasley|Ron]] deve convincerla che non è vero. C’è anche [[severus-snape|Piton]], che guarda Sirius con odio. Silente dice che ormai sono dalla stessa parte, e li fa stringere la mano. Poi manda Sirius ad avvertire i loro vecchi amici. Lui deve lasciare Harry un’altra volta.',
    },
  },
  TELLARTHUR: {
    title: {
      en: 'A message that cannot wait',
      it: 'Un messaggio che non può aspettare',
    },
    body: {
      en: '[[cornelius-fudge|The Minister]] refuses to believe that Voldemort is back. So [[albus-dumbledore|Dumbledore]] needs people inside the Ministry who will. He thinks of Arthur Weasley at once. Arthur works there, and knows who can be trusted. But it must be done quietly, so that Fudge does not notice. Bill Weasley is in the hospital wing with his [[molly-weasley|mother]], and goes to tell his father himself. He leaves straight away.',
      it: '[[cornelius-fudge|Il Ministro]] si rifiuta di credere che Voldemort sia tornato. Perciò a [[albus-dumbledore|Silente]] serve qualcuno, dentro il Ministero, che ci creda. Pensa subito ad Arthur Weasley. Arthur lavora lì, e sa di chi ci si può fidare. Ma bisogna farlo con discrezione, perché Caramell non se ne accorga. Bill Weasley è in infermeria con la [[molly-weasley|madre]], e va lui stesso ad avvertire il padre. Parte subito.',
    },
  },
  COMFORT: {
    title: {
      en: 'A patient from the kitchens',
      it: 'Una paziente dalle cucine',
    },
    body: {
      en: 'Madam Pomfrey has a full hospital wing that night: [[harry-potter|Harry]], and the real [[alastor-moody|Moody]] as well. Then [[albus-dumbledore|Dumbledore]] asks her for one more thing. There is a house-elf in despair. Winky has lost the whole family she used to serve. [[barty-crouch|Mr Crouch]] is dead, and his son’s soul is gone. Madam Pomfrey is to do what she can for her. After that [[dobby|Dobby]] will look after her.',
      it: 'Quella notte Madama Chips ha l’infermeria piena: c’è [[harry-potter|Harry]], e anche il vero [[alastor-moody|Moody]]. Poi [[albus-dumbledore|Silente]] le chiede un’altra cosa. C’è un’elfa domestica disperata. Winky ha perso tutta la famiglia che serviva. [[barty-crouch|Il signor Crouch]] è morto, e suo figlio non ha più l’anima. Madama Chips deve fare quello che può per lei. Poi si prenderà cura di lei [[dobby|Dobby]].',
    },
  },
  REMEMBER: {
    title: { en: 'The truth about Cedric', it: 'La verità su Cedric' },
    body: {
      en: 'The whole school is in the Great Hall, and nobody feels like celebrating. Dumbledore speaks about Cedric. He was a good friend, he worked hard, and he was fair to everyone. The Ministry does not want Dumbledore to say how he died. He says it all the same. [[lord-voldemort|Voldemort]] murdered him. To hide it would be an insult to Cedric’s memory. The students from the three schools have come to know one another this year, and they must stay united.',
      it: 'Tutta la scuola è nella Sala Grande, e nessuno ha voglia di festeggiare. Silente parla di Cedric. Era un buon amico, lavorava sodo ed era leale con tutti. Il Ministero non vuole che Silente dica com’è morto. Lui lo dice lo stesso. L’ha ucciso [[lord-voldemort|Voldemort]]. Nasconderlo sarebbe un insulto alla memoria di Cedric. Quest’anno gli studenti delle tre scuole hanno imparato a conoscersi, e devono restare uniti.',
    },
  },
  GOODBYES: {
    title: { en: 'The guests go home', it: 'Gli ospiti tornano a casa' },
    body: {
      en: 'The year is over, and the guests are leaving Hogwarts. Everywhere people are saying goodbye. Krum says goodbye to Hermione, who went to the Yule Ball with him. Fleur comes to say goodbye to Ron, who has always been shy with her. A year ago they were all strangers. [[harry-potter|Harry]] is there with his two best friends. They know that [[lord-voldemort|Voldemort]] is back, and that a hard time is coming. They will have to face it together.',
      it: 'L’anno è finito, e gli ospiti lasciano Hogwarts. Dappertutto c’è gente che si saluta. Krum saluta Hermione, che è andata con lui al Ballo del Ceppo. Fleur viene a salutare Ron, che con lei è sempre stato timido. Un anno fa erano tutti sconosciuti. [[harry-potter|Harry]] è lì con i suoi due migliori amici. Sanno che [[lord-voldemort|Voldemort]] è tornato, e che li aspettano tempi duri. Dovranno affrontarli insieme.',
    },
  },
  KEEPIT: {
    title: { en: 'They do not blame Harry', it: 'Non danno la colpa a Harry' },
    body: {
      en: '[[cedric-diggory|Cedric]]’s parents come to see [[harry-potter|Harry]]. They do not blame him for anything. They thank him for bringing their son back to them. Amos Diggory cries almost the whole time. His wife does not cry: her grief is too great for tears. Harry offers them the gold that he won. They will not take it. It is his, says Mrs Diggory, and he must look after himself.',
      it: 'I genitori di [[cedric-diggory|Cedric]] vanno a trovare [[harry-potter|Harry]]. Non gli danno nessuna colpa. Lo ringraziano per aver riportato loro il figlio. Amos Diggory piange quasi per tutto il tempo. Sua moglie non piange: il suo dolore è troppo grande per le lacrime. Harry offre loro l’oro che ha vinto. Non lo vogliono. È suo, dice la signora Diggory, e deve avere cura di sé.',
    },
  },
  JOKEGOLD: {
    title: { en: 'Gold for a joke shop', it: 'Oro per un negozio di scherzi' },
    body: {
      en: 'Harry has won a thousand Galleons, and he does not want them. [[cedric-diggory|Cedric]]’s parents have refused them too. At the end of the journey he calls the twins aside and gives them the bag. They dream of opening a joke shop, and have lost all their savings. Take it, says Harry, or he will throw it down a drain. Before long everybody is going to need a laugh. He is thinking of [[lord-voldemort|Voldemort]], who is back.',
      it: 'Harry ha vinto mille galeoni, e non li vuole. Li hanno rifiutati anche i genitori di [[cedric-diggory|Cedric]]. Alla fine del viaggio chiama in disparte i gemelli e dà loro il sacchetto. Sognano di aprire un negozio di scherzi, e hanno perso tutti i risparmi. Prendetelo, dice Harry, o lo butto in un tombino. Presto tutti avranno bisogno di farsi una risata. Pensa a [[lord-voldemort|Voldemort]], che è tornato.',
    },
  },
  LUDORUNS: {
    title: {
      en: 'The bet Ludo could not win',
      it: 'La scommessa che Ludo non poteva vincere',
    },
    body: {
      en: 'Ludo Bagman owes a lot of gold to the goblins. He lost it gambling. He even cheated [[fred-weasley|Fred]] and [[george-weasley|George]], and paid their winnings in gold that vanishes. To get out of trouble he bet the goblins that [[harry-potter|Harry]] would win the tournament. That is why he was always so keen to help him. Harry did win, but together with [[cedric-diggory|Cedric]], so the goblins say that the bet is lost. Ludo runs away right after the third task.',
      it: 'Ludo Bagman deve molto oro ai folletti. L’ha perso scommettendo. Ha imbrogliato perfino [[fred-weasley|Fred]] e [[george-weasley|George]], e ha pagato la loro vincita con oro che svanisce. Per togliersi dai guai ha scommesso con i folletti che [[harry-potter|Harry]] avrebbe vinto il torneo. Ecco perché voleva sempre aiutarlo. Harry ha vinto, ma insieme a [[cedric-diggory|Cedric]], e per i folletti la scommessa è persa. Ludo scappa subito dopo la terza prova.',
    },
  },
  JARREDBEETLE: {
    title: {
      en: 'A beetle on the window sill',
      it: 'Uno scarabeo sul davanzale',
    },
    body: {
      en: 'On the train [[hermione-granger|Hermione]] shows her friends a glass jar with a beetle in it. It is Rita Skeeter. She can turn into a beetle, and has never told the Ministry, which is against the law. That is how she listened to so many private talks. Hermione caught her on a window sill of the hospital wing. She makes one condition. Rita must not write a word for a whole year. Otherwise Hermione will tell the Ministry her secret.',
      it: 'Sul treno [[hermione-granger|Hermione]] mostra agli amici un barattolo di vetro con dentro uno scarabeo. È Rita Skeeter. Sa trasformarsi in uno scarabeo, e non l’ha mai detto al Ministero, cosa vietata dalla legge. Ecco come ha ascoltato tante conversazioni private. Hermione l’ha catturata su un davanzale dell’infermeria. Le mette una condizione. Per un anno intero Rita non deve scrivere una parola. Altrimenti Hermione dirà il suo segreto al Ministero.',
    },
  },
  REALMOODY: {
    title: { en: 'His own chair at last', it: 'Finalmente al suo posto' },
    body: {
      en: 'At the last feast of the year, Alastor Moody is sitting at the teachers’ table. It is the first time that the real one is there. [[harry-potter|Harry]] knows that face well. He spent a year learning from a man who wore it, and that man wanted him dead. Moody was asked to teach by [[albus-dumbledore|Dumbledore]], and he has not given a single lesson all year. [[mr-crouchs-son|Barty Crouch Junior]] attacked him at home before the school year had even begun.',
      it: 'All’ultimo banchetto dell’anno, Alastor Moody è seduto al tavolo degli insegnanti. È la prima volta che c’è quello vero. [[harry-potter|Harry]] conosce bene quella faccia. Per un anno ha imparato da un uomo che la portava, e quell’uomo lo voleva morto. Era stato [[albus-dumbledore|Silente]] a chiedere a Moody di insegnare, e lui in tutto l’anno non ha fatto una sola lezione. [[mr-crouchs-son|Barty Crouch Jr.]] lo aggredì in casa prima ancora che cominciasse la scuola.',
    },
  },
  SECRETJOB: {
    title: { en: 'A job for the summer', it: 'Un lavoro per l’estate' },
    body: {
      en: '[[harry-potter|Harry]] and his friends go to see Hagrid. He and Madame Maxime quarrelled at Christmas, but now they get on well again. [[albus-dumbledore|Dumbledore]] has a job for Hagrid this summer. It is a secret, and he must not talk about it. Perhaps Madame Maxime will go with him. Hagrid always knew that [[lord-voldemort|Voldemort]] would come back one day. There is no use in worrying, he says. What is coming will come, and they will face it then.',
      it: '[[harry-potter|Harry]] e i suoi amici vanno a trovare Hagrid. Lui e Madame Maxime avevano litigato a Natale, ma ora vanno di nuovo d’accordo. [[albus-dumbledore|Silente]] ha un lavoro per Hagrid, quest’estate. È un segreto, e non ne può parlare. Forse Madame Maxime andrà con lui. Hagrid ha sempre saputo che un giorno [[lord-voldemort|Voldemort]] sarebbe tornato. Preoccuparsi non serve, dice. Quello che deve arrivare arriverà, e allora lo affronteranno.',
    },
  },
  TRAINHEXES: {
    title: { en: 'Five spells at once', it: 'Cinque incantesimi insieme' },
    body: {
      en: 'Draco comes into [[harry-potter|Harry]]’s compartment on the train home, with Crabbe and Goyle behind him. Harry has picked the losing side, he says. He makes fun of Voldemort’s return, and of what may happen to Harry’s friends. He does not get to the end of it. Harry, [[ron-weasley|Ron]], [[hermione-granger|Hermione]] and the [[fred-weasley|Weasley]] [[george-weasley|twins]] have all used their wands at the same moment. The three are left unconscious on the floor.',
      it: 'Sul treno di ritorno Draco entra nello scompartimento di [[harry-potter|Harry]], con Tiger e Goyle alle spalle. Harry ha scelto la parte dei perdenti, dice. Scherza sul ritorno di Voldemort, e su quello che può capitare agli amici di Harry. Non riesce a finire. Harry, [[ron-weasley|Ron]], [[hermione-granger|Hermione]] e i gemelli [[fred-weasley|Fred]] e [[george-weasley|George]] hanno usato le bacchette nello stesso momento. I tre restano a terra svenuti.',
    },
  },
} satisfies Record<string, Story>

/** Fred and George share every story of this part. */
const TWINS: Timeline<Story> = [
  { ...NOT_SHOWN, chapter: 61, value: GOBLET_OPENING_SCENES.TONGUE },
  { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.WHEEZES },
  { ...NOT_SHOWN, chapter: 63, value: GOBLET_OPENING_SCENES.SORELOSERS },
  { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.WAGERS },
  { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.PAYUP },
  { ...NOT_SHOWN, chapter: 67, value: GOBLET_TOURNAMENT_SCENES.LASTWORDS },
  {
    ...NOT_SHOWN,
    chapter: 69,
    film: 4,
    value: GOBLET_TOURNAMENT_SCENES.SEVENTEEN,
  },
  {
    ...NOT_SHOWN,
    chapter: 73,
    film: 4,
    value: GOBLET_TOURNAMENT_SCENES.BEARDS,
  },
  { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.JOKEGOLD },
]

/**
 * The dated stories of the characters the fourth story files, and what it adds
 * to the earlier ones'. Each entry gives the chapter, counted on from book 1,
 * that has told all of it, and a `film` only where that film tells every
 * sentence too. The page behind each: scripts/chronicle-sources-potter-goblet.mjs.
 */
export const gobletOfFireChronicles = {
  'mrs-figg': [
    { ...NOT_SHOWN, chapter: 2, value: GOBLET_OPENING_SCENES.BROKENLEG },
    { ...NOT_SHOWN, chapter: 3, value: GOBLET_OPENING_SCENES.STALECAKE },
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.SAMESMELL },
  ],
  'giant-squid': [
    { ...NOT_SHOWN, chapter: 16, value: GOBLET_OPENING_SCENES.TICKLED },
    { ...NOT_SHOWN, chapter: 30, value: GOBLET_OPENING_SCENES.AWARDGUESS },
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.INTHELAKE },
  ],
  'frank-bryce': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      film: 4,
      value: GOBLET_OPENING_SCENES.LISTENER,
    },
    { ...NOT_SHOWN, chapter: 91, film: 4, value: GOBLET_ENDING_SCENES.SHADOWS },
  ],
  'nagini': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      film: 4,
      value: GOBLET_OPENING_SCENES.LISTENER,
    },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.CLASSNAP },
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.ALBANIA },
  ],
  'lord-voldemort': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      film: 4,
      value: GOBLET_OPENING_SCENES.LISTENER,
    },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.CLASSNAP },
    {
      ...NOT_SHOWN,
      chapter: 89,
      film: 4,
      value: GOBLET_ENDING_SCENES.CAULDRON,
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDFRIENDS,
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      film: 4,
      value: GOBLET_ENDING_SCENES.THREADOFLIGHT,
    },
  ],
  'peter-pettigrew': [
    {
      ...NOT_SHOWN,
      chapter: 58,
      film: 4,
      value: GOBLET_OPENING_SCENES.LISTENER,
    },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.CLASSNAP },
    {
      ...NOT_SHOWN,
      chapter: 89,
      film: 4,
      value: GOBLET_ENDING_SCENES.CAULDRON,
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.SILVERHAND,
    },
  ],
  'mr-riddle': [
    { ...NOT_SHOWN, chapter: 58, value: GOBLET_OPENING_SCENES.DINNERCLOTHES },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.FAMILYGRAVE,
    },
  ],
  'mrs-riddle': [
    { ...NOT_SHOWN, chapter: 58, value: GOBLET_OPENING_SCENES.DINNERCLOTHES },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.FAMILYGRAVE,
    },
  ],
  'dot': [{ ...NOT_SHOWN, chapter: 58, value: GOBLET_OPENING_SCENES.PUBTALK }],
  'bertha-jorkins': [
    { ...NOT_SHOWN, chapter: 58, value: GOBLET_OPENING_SCENES.NEVERBACK },
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.GREENHOUSE },
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.WAYSIDEINN },
    { ...NOT_SHOWN, chapter: 91, value: GOBLET_ENDING_SCENES.DONTLETGO },
    { ...NOT_SHOWN, chapter: 92, value: GOBLET_ENDING_SCENES.MEMORYCHARM },
  ],
  'harry-potter': [
    { ...NOT_SHOWN, chapter: 59, value: GOBLET_OPENING_SCENES.SCARLETTER },
    {
      ...NOT_SHOWN,
      chapter: 66,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.UNDERTHEMARK,
    },
    {
      ...NOT_SHOWN,
      chapter: 67,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.BADDREAM,
    },
    {
      ...NOT_SHOWN,
      chapter: 71,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CURSES,
    },
    { ...NOT_SHOWN, chapter: 72, value: GOBLET_TOURNAMENT_SCENES.IMPERIUS },
    {
      ...NOT_SHOWN,
      chapter: 73,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CHAMPIONS,
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.TROPHYROOM,
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CUPBOARD,
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.DRAGONS,
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.FIRSTTASK,
    },
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.CHOASKED,
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LEFTSITTING,
    },
    { ...NOT_SHOWN, chapter: 82, film: 4, value: GOBLET_SCHOOL_SCENES.BUBBLES },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LITTLESISTER,
    },
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.CAVE },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.MADNESS },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.CLASSNAP },
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.NAMES },
    {
      ...NOT_SHOWN,
      chapter: 88,
      film: 4,
      value: GOBLET_ENDING_SCENES.TOGETHER,
    },
    {
      ...NOT_SHOWN,
      chapter: 89,
      film: 4,
      value: GOBLET_ENDING_SCENES.CAULDRON,
    },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDMAGIC,
    },
    {
      ...NOT_SHOWN,
      chapter: 91,
      film: 4,
      value: GOBLET_ENDING_SCENES.THREADOFLIGHT,
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.WRONGMOODY,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.SAMEFEATHER },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.JOKEGOLD },
  ],
  'sirius-black': [
    { ...NOT_SHOWN, chapter: 59, value: GOBLET_OPENING_SCENES.SCARLETTER },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.OLDFOES,
    },
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.CAVE },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.TRUCE },
  ],
  'molly-weasley': [
    { ...NOT_SHOWN, chapter: 60, value: GOBLET_OPENING_SCENES.STAMPS },
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.WHEEZES },
    { ...NOT_SHOWN, chapter: 67, value: GOBLET_TOURNAMENT_SCENES.LASTWORDS },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.HATEMAIL },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.FAMILYDAY },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.TRUCE },
  ],
  'vernon-dursley': [
    { ...NOT_SHOWN, chapter: 60, value: GOBLET_OPENING_SCENES.STAMPS },
  ],
  'dudley-dursley': [
    { ...NOT_SHOWN, chapter: 61, value: GOBLET_OPENING_SCENES.TONGUE },
  ],
  'petunia-dursley': [
    { ...NOT_SHOWN, chapter: 61, value: GOBLET_OPENING_SCENES.TONGUE },
  ],
  'arthur-weasley': [
    { ...NOT_SHOWN, chapter: 61, value: GOBLET_OPENING_SCENES.TONGUE },
    {
      ...NOT_SHOWN,
      chapter: 63,
      film: 4,
      value: GOBLET_OPENING_SCENES.OLDBOOT,
    },
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.MATCHBOX },
    { ...NOT_SHOWN, chapter: 68, value: GOBLET_TOURNAMENT_SCENES.DUSTBINS },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.OLDDAYS },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.TELLARTHUR },
  ],
  'fred-weasley': TWINS,
  'george-weasley': TWINS,
  'pigwidgeon': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.PIGNAME },
  ],
  'ginny-weasley': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.PIGNAME },
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.ASKFLEUR,
    },
  ],
  'otto-bagman': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.LAWNMOWER },
  ],
  'ludo-bagman': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.LAWNMOWER },
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.WAGERS },
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.PAYUP },
    { ...NOT_SHOWN, chapter: 77, value: GOBLET_SCHOOL_SCENES.MARKS },
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.PUBSTORY },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.HEDGES },
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.LUDOTRIAL },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.LUDORUNS },
  ],
  'percy-weasley': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.CAULDRONS },
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.WRONGNAME },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.BROTHERSHELP },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.PERCYTROUBLE },
  ],
  'barty-crouch': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.CAULDRONS },
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.CARPETS },
    {
      ...NOT_SHOWN,
      chapter: 66,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.UNDERTHEMARK,
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.TROPHYROOM,
    },
    {
      ...NOT_SHOWN,
      chapter: 84,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.HEARTOFSTONE,
    },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.MADNESS },
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.NOSON },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.FATHERANDSON,
    },
  ],
  'bill-weasley': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.EARRING },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.BROTHERSHELP },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.TELLARTHUR },
  ],
  'charlie-weasley': [
    { ...NOT_SHOWN, chapter: 62, value: GOBLET_OPENING_SCENES.EARRING },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.BROTHERSHELP },
    { ...NOT_SHOWN, chapter: 76, value: GOBLET_TOURNAMENT_SCENES.NESTING },
  ],
  'amos-diggory': [
    {
      ...NOT_SHOWN,
      chapter: 63,
      film: 4,
      value: GOBLET_OPENING_SCENES.OLDBOOT,
    },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.DISMISSED },
    { ...NOT_SHOWN, chapter: 68, value: GOBLET_TOURNAMENT_SCENES.DUSTBINS },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.FAMILYDAY },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.HOMECOMING,
    },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.KEEPIT },
  ],
  'cedric-diggory': [
    {
      ...NOT_SHOWN,
      chapter: 63,
      film: 4,
      value: GOBLET_OPENING_SCENES.OLDBOOT,
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CHAMPIONS,
    },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: GOBLET_SCHOOL_SCENES.WARNING },
    { ...NOT_SHOWN, chapter: 80, film: 4, value: GOBLET_SCHOOL_SCENES.OPENING },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.HOSTAGES,
    },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.HEDGES },
    {
      ...NOT_SHOWN,
      chapter: 88,
      film: 4,
      value: GOBLET_ENDING_SCENES.TOGETHER,
    },
    { ...NOT_SHOWN, chapter: 89, film: 4, value: GOBLET_ENDING_SCENES.SPARE },
    { ...NOT_SHOWN, chapter: 91, film: 4, value: GOBLET_ENDING_SCENES.SHADOWS },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.HOMECOMING,
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: GOBLET_ENDING_SCENES.REMEMBER,
    },
  ],
  'basil': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.TWOFIELDS },
  ],
  'mr-payne': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.TWOFIELDS },
  ],
  'mr-roberts': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.MEMORY },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.UPINTHEAIR },
    {
      ...NOT_SHOWN,
      chapter: 67,
      value: GOBLET_TOURNAMENT_SCENES.MERRYCHRISTMAS,
    },
  ],
  'kevin': [{ ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.SLUG }],
  'archie': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.NIGHTDRESS },
  ],
  'mrs-finnigan': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.SHAMROCKS },
  ],
  'seamus-finnigan': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.SHAMROCKS },
  ],
  'dean-thomas': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.SHAMROCKS },
  ],
  'oliver-wood': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.RESERVE },
  ],
  'cuthbert-mockridge': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.PASSERSBY },
  ],
  'gilbert-wimple': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.PASSERSBY },
  ],
  'arnold-peasegood': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.PASSERSBY },
  ],
  'bode': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.PASSERSBY },
  ],
  'croaker': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.PASSERSBY },
  ],
  'roddy-pontner': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.WAGERS },
  ],
  'agatha-timms': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.WAGERS },
  ],
  'ali-bashir': [
    { ...NOT_SHOWN, chapter: 64, value: GOBLET_OPENING_SCENES.CARPETS },
  ],
  'viktor-krum': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      film: 4,
      value: GOBLET_OPENING_SCENES.RONSHERO,
    },
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.BLOODYNOSE },
    {
      ...NOT_SHOWN,
      chapter: 72,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.ARRIVAL,
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CHAMPIONS,
    },
    { ...NOT_SHOWN, chapter: 75, value: GOBLET_TOURNAMENT_SCENES.WANDS },
    { ...NOT_SHOWN, chapter: 77, value: GOBLET_SCHOOL_SCENES.TRICKS },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.KRUMDATE,
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.HOSTAGES,
    },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.MADNESS },
    {
      ...NOT_SHOWN,
      chapter: 88,
      film: 4,
      value: GOBLET_ENDING_SCENES.TOGETHER,
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.HIDDENHELP,
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: GOBLET_ENDING_SCENES.GOODBYES,
    },
  ],
  'ron-weasley': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      film: 4,
      value: GOBLET_OPENING_SCENES.RONSHERO,
    },
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.GOLDRAIN },
    {
      ...NOT_SHOWN,
      chapter: 66,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.UNDERTHEMARK,
    },
    { ...NOT_SHOWN, chapter: 67, value: GOBLET_TOURNAMENT_SCENES.LACE },
    {
      ...NOT_SHOWN,
      chapter: 74,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.NOTBELIEVED,
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.FRIENDSAGAIN,
    },
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.ASKFLEUR,
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LEFTSITTING,
    },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LITTLESISTER,
    },
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.CAVE },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.GOBLINNAMES },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: GOBLET_ENDING_SCENES.GOODBYES,
    },
  ],
  'lucius-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      film: 4,
      value: GOBLET_OPENING_SCENES.MALFOYBOX,
    },
    { ...NOT_SHOWN, chapter: 68, value: GOBLET_TOURNAMENT_SCENES.DURMSTRANG },
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDFRIENDS,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.NAMESREFUSED },
  ],
  'draco-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      film: 4,
      value: GOBLET_OPENING_SCENES.MALFOYBOX,
    },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.WARNINGWOOD },
    { ...NOT_SHOWN, chapter: 68, value: GOBLET_TOURNAMENT_SCENES.DURMSTRANG },
    {
      ...NOT_SHOWN,
      chapter: 70,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.FERRET,
    },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.DISTURBED },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.TRAINHEXES },
  ],
  'narcissa-malfoy': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.TOPBOX },
    { ...NOT_SHOWN, chapter: 68, value: GOBLET_TOURNAMENT_SCENES.DURMSTRANG },
  ],
  'winky': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.NOTDOBBY },
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.DISMISSED },
    { ...NOT_SHOWN, chapter: 78, value: GOBLET_SCHOOL_SCENES.KITCHENS },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.NOTONLY },
    { ...NOT_SHOWN, chapter: 92, value: GOBLET_ENDING_SCENES.ELFSECRET },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.COMFORT },
  ],
  'dobby': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.NOTDOBBY },
    { ...NOT_SHOWN, chapter: 78, value: GOBLET_SCHOOL_SCENES.KITCHENS },
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.SOCKS },
    { ...NOT_SHOWN, chapter: 83, value: GOBLET_SCHOOL_SCENES.GILLYWEED },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.NOTONLY },
    { ...NOT_SHOWN, chapter: 92, value: GOBLET_ENDING_SCENES.OVERHEARDPLANT },
  ],
  'bulgarian-minister': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.MIMING },
  ],
  'cornelius-fudge': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.MIMING },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.SUSPECT },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.PERCYTROUBLE },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.HOMECOMING,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.PARTING },
  ],
  'leprechauns': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.GOLDRAIN },
  ],
  'veela': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.BEWITCHED },
  ],
  'hassan-mostafa': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.BEWITCHED },
  ],
  'troy': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.FIRSTGOAL },
  ],
  'levski': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.FIRSTGOAL },
  ],
  'moran': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.FIRSTGOAL },
  ],
  'ivanova': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.ONLYGOAL },
  ],
  'ryan': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.ONLYGOAL },
  ],
  'zograf': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.ELBOWS },
  ],
  'mullet': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.ELBOWS },
  ],
  'dimitrov': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.ELBOWS },
  ],
  'aidan-lynch': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.CRASH },
  ],
  'connolly': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.CRASH },
  ],
  'quigley': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.BLOODYNOSE },
  ],
  'vulchanov': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.BEATERS },
  ],
  'volkov': [
    { ...NOT_SHOWN, chapter: 65, value: GOBLET_OPENING_SCENES.BEATERS },
  ],
  'hermione-granger': [
    {
      ...NOT_SHOWN,
      chapter: 66,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.UNDERTHEMARK,
    },
    {
      ...NOT_SHOWN,
      chapter: 67,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.BADDREAM,
    },
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.EMPTYPLATE },
    { ...NOT_SHOWN, chapter: 71, value: GOBLET_TOURNAMENT_SCENES.SPEW },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.LOVESTORY,
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.FRIENDSAGAIN,
    },
    { ...NOT_SHOWN, chapter: 78, value: GOBLET_SCHOOL_SCENES.KITCHENS },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.KRUMDATE,
    },
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.PUBSTORY },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.HOSTAGES,
    },
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.WITCHWEEKLY },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.HATEMAIL },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.DISTURBED },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: GOBLET_ENDING_SCENES.GOODBYES,
    },
  ],
  'mrs-roberts': [
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.UPINTHEAIR },
  ],
  'madame-maxime': [
    { ...NOT_SHOWN, chapter: 66, value: GOBLET_TOURNAMENT_SCENES.LOSTINWOOD },
    {
      ...NOT_SHOWN,
      chapter: 72,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.ARRIVAL,
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.TROPHYROOM,
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.DRAGONS,
    },
    { ...NOT_SHOWN, chapter: 77, value: GOBLET_SCHOOL_SCENES.MARKS },
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.BIGBONES },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.SUSPECT },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.SECRETJOB },
  ],
  'rita-skeeter': [
    { ...NOT_SHOWN, chapter: 67, value: GOBLET_TOURNAMENT_SCENES.RUMOURS },
    {
      ...NOT_SHOWN,
      chapter: 75,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CUPBOARD,
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.LOVESTORY,
    },
    { ...NOT_SHOWN, chapter: 78, value: GOBLET_SCHOOL_SCENES.SCOOTS },
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.GIANTESS },
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.WITCHWEEKLY },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.DISTURBED },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.JARREDBEETLE },
  ],
  'alastor-moody': [
    { ...NOT_SHOWN, chapter: 68, value: GOBLET_TOURNAMENT_SCENES.DUSTBINS },
    {
      ...NOT_SHOWN,
      chapter: 69,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.MADEYE,
    },
    { ...NOT_SHOWN, chapter: 74, value: GOBLET_TOURNAMENT_SCENES.CLOCK },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.OLDFOES,
    },
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: GOBLET_ENDING_SCENES.ROSIERPIECE,
    },
    { ...NOT_SHOWN, chapter: 92, film: 4, value: GOBLET_ENDING_SCENES.TRUNK },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.REALMOODY },
  ],
  'albus-dumbledore': [
    {
      ...NOT_SHOWN,
      chapter: 69,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.MADEYE,
    },
    {
      ...NOT_SHOWN,
      chapter: 73,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CHAMPIONS,
    },
    {
      ...NOT_SHOWN,
      chapter: 74,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.TROPHYROOM,
    },
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.GOAT },
    { ...NOT_SHOWN, chapter: 83, value: GOBLET_SCHOOL_SCENES.MERCHIEF },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.SPAT },
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.SUSPECT },
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.VOUCHED },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.WRONGMOODY,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.PARTING },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: GOBLET_ENDING_SCENES.REMEMBER,
    },
  ],
  'dennis-creevey': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.INTHELAKE },
    { ...NOT_SHOWN, chapter: 76, value: GOBLET_TOURNAMENT_SCENES.BADGES },
  ],
  'colin-creevey': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.INTHELAKE },
    { ...NOT_SHOWN, chapter: 76, value: GOBLET_TOURNAMENT_SCENES.BADGES },
  ],
  'stewart-ackerley': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.RAVENCLAWS },
  ],
  'orla-quirke': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.RAVENCLAWS },
  ],
  'malcolm-baddock': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.SLYTHERINS },
  ],
  'graham-pritchard': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.SLYTHERINS },
  ],
  'eleanor-branstone': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.HUFFLEPUFFS },
  ],
  'owen-cauldwell': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.HUFFLEPUFFS },
  ],
  'laura-madley': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.HUFFLEPUFFS },
  ],
  'kevin-whitby': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.HUFFLEPUFFS },
  ],
  'emma-dobbs': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.UNKNOWNHOUSE },
  ],
  'minerva-mcgonagall': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.UNKNOWNHOUSE },
    {
      ...NOT_SHOWN,
      chapter: 70,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.FERRET,
    },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.WRONGMOODY,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.SOULTAKEN },
  ],
  'sorting-hat': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.UNKNOWNHOUSE },
  ],
  'natalie-mcdonald': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.UPTOSCRATCH },
  ],
  'nearly-headless-nick': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.UPTOSCRATCH },
  ],
  'peeves': [
    { ...NOT_SHOWN, chapter: 69, value: GOBLET_TOURNAMENT_SCENES.NOTINVITED },
  ],
  'eloise-midgen': [
    { ...NOT_SHOWN, chapter: 70, value: GOBLET_TOURNAMENT_SCENES.PIMPLES },
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.UNKINDJOKE,
    },
  ],
  'hannah-abbott': [
    { ...NOT_SHOWN, chapter: 70, value: GOBLET_TOURNAMENT_SCENES.PIMPLES },
  ],
  'professor-sprout': [
    { ...NOT_SHOWN, chapter: 70, value: GOBLET_TOURNAMENT_SCENES.PIMPLES },
  ],
  'blast-ended-skrewts': [
    { ...NOT_SHOWN, chapter: 70, value: GOBLET_TOURNAMENT_SCENES.SKREWTS },
    { ...NOT_SHOWN, chapter: 78, value: GOBLET_SCHOOL_SCENES.SCOOTS },
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.LASTSKREWT },
  ],
  'rubeus-hagrid': [
    { ...NOT_SHOWN, chapter: 70, value: GOBLET_TOURNAMENT_SCENES.SKREWTS },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.DRAGONS,
    },
    { ...NOT_SHOWN, chapter: 78, value: GOBLET_SCHOOL_SCENES.SCOOTS },
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.BIGBONES },
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.GOAT },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.SPAT },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.HIDDENHELP,
    },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.SECRETJOB },
  ],
  'neville-longbottom': [
    {
      ...NOT_SHOWN,
      chapter: 71,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CURSES,
    },
    { ...NOT_SHOWN, chapter: 72, value: GOBLET_TOURNAMENT_SCENES.IMPERIUS },
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.NEVILLEPARENTS },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.HIDDENHELP,
    },
  ],
  'igor-karkaroff': [
    {
      ...NOT_SHOWN,
      chapter: 72,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.ARRIVAL,
    },
    { ...NOT_SHOWN, chapter: 73, value: GOBLET_TOURNAMENT_SCENES.WINE },
    {
      ...NOT_SHOWN,
      chapter: 74,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.TROPHYROOM,
    },
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.OLDFOES,
    },
    { ...NOT_SHOWN, chapter: 77, value: GOBLET_SCHOOL_SCENES.MARKS },
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.ROSEBUSHES },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.SPAT },
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.NAMES },
    { ...NOT_SHOWN, chapter: 92, value: GOBLET_ENDING_SCENES.RANAWAY },
  ],
  'poliakoff': [
    { ...NOT_SHOWN, chapter: 73, value: GOBLET_TOURNAMENT_SCENES.WINE },
  ],
  'summers': [
    { ...NOT_SHOWN, chapter: 73, value: GOBLET_TOURNAMENT_SCENES.BEARDWARD },
  ],
  'miss-fawcett': [
    { ...NOT_SHOWN, chapter: 73, value: GOBLET_TOURNAMENT_SCENES.BEARDWARD },
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.ROSEBUSHES },
  ],
  'madam-pomfrey': [
    { ...NOT_SHOWN, chapter: 73, value: GOBLET_TOURNAMENT_SCENES.BEARDWARD },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.COMFORT },
  ],
  'fleur-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 73,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.CHAMPIONS,
    },
    { ...NOT_SHOWN, chapter: 75, value: GOBLET_TOURNAMENT_SCENES.WANDS },
    { ...NOT_SHOWN, chapter: 77, value: GOBLET_SCHOOL_SCENES.TRICKS },
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.ASKFLEUR,
    },
    { ...NOT_SHOWN, chapter: 80, film: 4, value: GOBLET_SCHOOL_SCENES.OPENING },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LITTLESISTER,
    },
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.HEDGES },
    {
      ...NOT_SHOWN,
      chapter: 88,
      film: 4,
      value: GOBLET_ENDING_SCENES.TOGETHER,
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      film: 4,
      value: GOBLET_ENDING_SCENES.GOODBYES,
    },
  ],
  'violet': [
    { ...NOT_SHOWN, chapter: 74, value: GOBLET_TOURNAMENT_SCENES.VIOLET },
  ],
  'fat-lady': [
    { ...NOT_SHOWN, chapter: 74, value: GOBLET_TOURNAMENT_SCENES.VIOLET },
  ],
  'gregorovitch': [
    { ...NOT_SHOWN, chapter: 75, value: GOBLET_TOURNAMENT_SCENES.WANDS },
  ],
  'ollivander': [
    { ...NOT_SHOWN, chapter: 75, value: GOBLET_TOURNAMENT_SCENES.WANDS },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.SAMEFEATHER },
  ],
  'hungarian-horntail': [
    {
      ...NOT_SHOWN,
      chapter: 76,
      film: 4,
      value: GOBLET_TOURNAMENT_SCENES.DRAGONS,
    },
    {
      ...NOT_SHOWN,
      chapter: 77,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.FIRSTTASK,
    },
  ],
  'chinese-fireball': [
    { ...NOT_SHOWN, chapter: 76, value: GOBLET_TOURNAMENT_SCENES.NESTING },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: GOBLET_SCHOOL_SCENES.DRAWBAG },
  ],
  'swedish-short-snout': [
    { ...NOT_SHOWN, chapter: 76, value: GOBLET_TOURNAMENT_SCENES.NESTING },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: GOBLET_SCHOOL_SCENES.DRAWBAG },
  ],
  'common-welsh-green': [
    { ...NOT_SHOWN, chapter: 76, value: GOBLET_TOURNAMENT_SCENES.NESTING },
    { ...NOT_SHOWN, chapter: 77, film: 4, value: GOBLET_SCHOOL_SCENES.DRAWBAG },
  ],
  'joey-jenkins': [
    { ...NOT_SHOWN, chapter: 79, value: GOBLET_SCHOOL_SCENES.JENKINS },
  ],
  'cho-chang': [
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.CHOASKED,
    },
    { ...NOT_SHOWN, chapter: 80, film: 4, value: GOBLET_SCHOOL_SCENES.OPENING },
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.HOSTAGES,
    },
  ],
  'padma-patil': [
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.PARTNERS,
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LEFTSITTING,
    },
  ],
  'parvati-patil': [
    {
      ...NOT_SHOWN,
      chapter: 79,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.PARTNERS,
    },
    {
      ...NOT_SHOWN,
      chapter: 80,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LEFTSITTING,
    },
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.UNICORN },
  ],
  'roger-davies': [
    { ...NOT_SHOWN, chapter: 80, film: 4, value: GOBLET_SCHOOL_SCENES.OPENING },
  ],
  'weird-sisters': [
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.WEIRDSISTERS },
  ],
  'stebbins': [
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.ROSEBUSHES },
  ],
  'severus-snape': [
    { ...NOT_SHOWN, chapter: 80, value: GOBLET_SCHOOL_SCENES.ROSEBUSHES },
    { ...NOT_SHOWN, chapter: 82, value: GOBLET_SCHOOL_SCENES.STAIRCASE },
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.WITCHWEEKLY },
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.VOUCHED },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.WRONGMOODY,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.PARTING },
  ],
  'fridwulfa': [
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.GIANTESS },
  ],
  'professor-grubbly-plank': [
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.UNICORN },
  ],
  'bozo': [{ ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.PUBSTORY }],
  'aberforth-dumbledore': [
    { ...NOT_SHOWN, chapter: 81, value: GOBLET_SCHOOL_SCENES.GOAT },
  ],
  'moaning-myrtle': [
    { ...NOT_SHOWN, chapter: 82, film: 4, value: GOBLET_SCHOOL_SCENES.BUBBLES },
  ],
  'boris-the-bewildered': [
    { ...NOT_SHOWN, chapter: 82, value: GOBLET_SCHOOL_SCENES.BORIS },
  ],
  'filch': [
    { ...NOT_SHOWN, chapter: 82, value: GOBLET_SCHOOL_SCENES.STAIRCASE },
  ],
  'gabrielle-delacour': [
    {
      ...NOT_SHOWN,
      chapter: 83,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.LITTLESISTER,
    },
  ],
  'murcus': [
    { ...NOT_SHOWN, chapter: 83, value: GOBLET_SCHOOL_SCENES.MERCHIEF },
  ],
  'buckbeak': [{ ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.CAVE }],
  'pansy-parkinson': [
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.WITCHWEEKLY },
  ],
  'mr-crouchs-son': [
    {
      ...NOT_SHOWN,
      chapter: 84,
      film: 4,
      value: GOBLET_SCHOOL_SCENES.HEARTOFSTONE,
    },
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.NOSON },
    {
      ...NOT_SHOWN,
      chapter: 92,
      film: 4,
      value: GOBLET_ENDING_SCENES.WRONGMOODY,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.SOULTAKEN },
  ],
  'mrs-crouch': [
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.MRSCROUCH },
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.LESTRANGETRIAL },
    { ...NOT_SHOWN, chapter: 92, value: GOBLET_ENDING_SCENES.TRADEPLACES },
  ],
  'evan-rosier': [
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.GANG },
    {
      ...NOT_SHOWN,
      chapter: 87,
      film: 4,
      value: GOBLET_ENDING_SCENES.ROSIERPIECE,
    },
  ],
  'wilkes': [{ ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.GANG }],
  'avery': [
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.GANG },
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.BEGGING },
  ],
  'mrs-lestrange': [
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.GANG },
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.LESTRANGETRIAL },
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.EMPTYPLACES },
  ],
  'mr-lestrange': [
    { ...NOT_SHOWN, chapter: 84, value: GOBLET_SCHOOL_SCENES.GANG },
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.LESTRANGETRIAL },
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.EMPTYPLACES },
  ],
  'mrs-fudge': [
    { ...NOT_SHOWN, chapter: 85, value: GOBLET_SCHOOL_SCENES.CONCERT },
  ],
  'sybill-trelawney': [
    { ...NOT_SHOWN, chapter: 86, value: GOBLET_ENDING_SCENES.CLASSNAP },
    { ...NOT_SHOWN, chapter: 89, value: GOBLET_ENDING_SCENES.FORETOLD },
  ],
  'augustus-rookwood': [
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.NAMES },
  ],
  'frank-longbottom': [
    { ...NOT_SHOWN, chapter: 87, film: 4, value: GOBLET_ENDING_SCENES.NOSON },
  ],
  'antonin-dolohov': [
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.TOOLATE },
  ],
  'travers': [
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.TOOLATE },
  ],
  'mulciber': [
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.TOOLATE },
  ],
  'florence': [
    { ...NOT_SHOWN, chapter: 87, value: GOBLET_ENDING_SCENES.GREENHOUSE },
  ],
  'bodrod-the-bearded': [
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.GOBLINNAMES },
  ],
  'urg-the-unclean': [
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.GOBLINNAMES },
  ],
  'apollyon-pringle': [
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.OLDDAYS },
  ],
  'ogg': [{ ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.OLDDAYS }],
  'mrs-diggory': [
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.FAMILYDAY },
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.KEEPIT },
  ],
  'maze-sphinx': [
    { ...NOT_SHOWN, chapter: 88, value: GOBLET_ENDING_SCENES.RIDDLE },
  ],
  'tom-riddles-father': [
    {
      ...NOT_SHOWN,
      chapter: 89,
      film: 4,
      value: GOBLET_ENDING_SCENES.CAULDRON,
    },
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.ABANDONED },
  ],
  'mr-crabbe': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDFRIENDS,
    },
  ],
  'mr-goyle': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDFRIENDS,
    },
  ],
  'macnair': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDFRIENDS,
    },
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.NAMESREFUSED },
  ],
  'lily-potter': [
    {
      ...NOT_SHOWN,
      chapter: 90,
      film: 4,
      value: GOBLET_ENDING_SCENES.OLDMAGIC,
    },
    { ...NOT_SHOWN, chapter: 91, film: 4, value: GOBLET_ENDING_SCENES.SHADOWS },
  ],
  'mr-nott': [
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.BEGGING },
  ],
  'quirrell': [
    { ...NOT_SHOWN, chapter: 90, value: GOBLET_ENDING_SCENES.ALBANIA },
  ],
  'james-potter': [
    { ...NOT_SHOWN, chapter: 91, film: 4, value: GOBLET_ENDING_SCENES.SHADOWS },
  ],
  'dementors': [
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.SOULTAKEN },
  ],
  'fawkes': [
    { ...NOT_SHOWN, chapter: 93, value: GOBLET_ENDING_SCENES.SAMEFEATHER },
  ],
  'crabbe': [
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.TRAINHEXES },
  ],
  'goyle': [
    { ...NOT_SHOWN, chapter: 94, value: GOBLET_ENDING_SCENES.TRAINHEXES },
  ],
} satisfies Record<string, Timeline<Story>>
