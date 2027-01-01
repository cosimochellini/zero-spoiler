import type { Story } from '~/data/types'

/**
 * The scenes of the third story from chapter 42 to chapter 49.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const AZKABAN_SCHOOL_SCENES = {
  TADPOLE: {
    title: {
      en: 'A potion tested on a toad',
      it: 'Una pozione provata su un rospo',
    },
    body: {
      en: 'In the Potions lesson [[neville-longbottom|Neville]] gets everything wrong, and his potion turns orange instead of green. Snape says that at the end of the lesson he will try it on Trevor, Neville’s toad. If it is wrong, it may poison him. [[hermione-granger|Hermione]] whispers to Neville what to do. Trevor swallows a few drops and turns into a tadpole, which is just what should happen. Snape takes five points from Gryffindor, because Hermione has helped.',
      it: 'A lezione di Pozioni [[neville-longbottom|Neville]] sbaglia tutto, e la sua pozione diventa arancione invece che verde. Piton dice che alla fine della lezione la proverà su Oscar, il rospo di Neville. Se è sbagliata, potrebbe avvelenarlo. [[hermione-granger|Hermione]] sussurra a Neville che cosa fare. Oscar ne inghiotte qualche goccia e diventa un girino, proprio come dovrebbe succedere. Piton toglie cinque punti a Grifondoro, perché Hermione lo ha aiutato.',
    },
  },
  BOGGART: {
    title: { en: 'What scares Neville', it: 'Di che cosa ha paura Neville' },
    body: {
      en: 'Lupin has a Boggart shut in a wardrobe. It is a creature that takes the shape of whatever a person fears most, and laughter defeats it. He calls Neville to the front first. Neville is most afraid of Professor [[severus-snape|Snape]]. Lupin tells him to picture Snape in his grandmother’s clothes, and it works: the whole class laughs. But when it is [[harry-potter|Harry]]’s turn, Lupin steps in between him and the Boggart.',
      it: 'Lupin ha un Molliccio chiuso in un armadio. È una creatura che prende la forma di ciò che una persona teme di più, e si sconfigge con una risata. Il primo che chiama è Neville. Neville ha paura soprattutto del professor [[severus-snape|Piton]]. Lupin gli dice di immaginare Piton con i vestiti di sua nonna, e funziona: tutta la classe ride. Ma quando tocca a [[harry-potter|Harry]], Lupin si mette tra lui e il Molliccio.',
    },
  },
  BINKYDIES: {
    title: { en: 'A letter from home', it: 'Una lettera da casa' },
    body: {
      en: 'At the first Divination lesson [[sybill-trelawney|Trelawney]] told Lavender that something she was dreading would happen on the sixteenth of October. That day a letter comes from home: a fox has killed Binky, her rabbit. Lavender is in tears, and Parvati explains to the others what has happened. [[hermione-granger|Hermione]] points out that Lavender had no reason to fear for so young a rabbit, and that it did not die that day. That does not comfort Lavender.',
      it: 'Alla prima lezione di Divinazione la [[sybill-trelawney|Cooman]] ha detto a Lavanda che una cosa che temeva sarebbe successa il sedici ottobre. Quel giorno arriva una lettera da casa: una volpe ha ucciso Binky, il suo coniglio. Lavanda è in lacrime, e Calì spiega agli altri che cosa è successo. [[hermione-granger|Hermione]] fa notare che Lavanda non aveva motivo di temere per un coniglio così giovane, e che non è morto quel giorno. Lavanda non ne è consolata.',
    },
  },
  SLASHED: {
    title: { en: 'The portrait in shreds', it: 'Il ritratto a brandelli' },
    body: {
      en: 'The students of Gryffindor come back to their tower and cannot get in. The Fat Lady’s painting has been slashed, and she has gone. [[albus-dumbledore|Dumbledore]] has the castle’s pictures searched for her. She has run away and hidden in another painting, and she is terrified. It was Sirius Black who did it. He wanted to get into the tower. The man everyone is looking for has managed to enter Hogwarts.',
      it: 'Gli studenti di Grifondoro tornano alla loro torre e non riescono a entrare. Il quadro della Signora Grassa è stato squarciato, e lei è sparita. [[albus-dumbledore|Silente]] la fa cercare nei quadri del castello. È scappata e si è nascosta in un altro dipinto, terrorizzata. È stato Sirius Black. Voleva entrare nella torre. L’uomo che tutti cercano è riuscito a entrare a Hogwarts.',
    },
  },
  SUBSTITUTE: {
    title: {
      en: 'A lesson with another teacher',
      it: 'Lezione con un altro professore',
    },
    body: {
      en: 'Lupin cannot teach that day, and the class finds Snape in his place. He ignores what they have been studying and opens the book at a chapter they should not reach for weeks. He asks a question, and only Hermione knows the answer. When she speaks without permission, he calls her an insufferable know-it-all and takes five points from Gryffindor. Then he gives everyone an essay to write.',
      it: 'Quel giorno Lupin non può fare lezione, e la classe trova Piton al suo posto. Piton ignora il programma e fa aprire il libro a un capitolo a cui dovrebbero arrivare tra settimane. Fa una domanda, e soltanto Hermione sa la risposta. Quando lei parla senza permesso, la chiama insopportabile so-tutto-io e toglie cinque punti a Grifondoro. Poi assegna a tutti un tema.',
    },
  },
  GREATHALL: {
    title: {
      en: 'A night in the Great Hall',
      it: 'Una notte nella Sala Grande',
    },
    body: {
      en: '[[sirius-black|Sirius Black]] has got into the castle, and Dumbledore does not want anyone to sleep in the dormitories. All the students spend the night in the Great Hall while the teachers search the building. They find nobody. [[severus-snape|Snape]] suspects that someone inside the school has helped Black, and reminds Dumbledore that he had warned him. Dumbledore does not believe it. He trusts everyone who works at Hogwarts.',
      it: '[[sirius-black|Sirius Black]] è entrato nel castello, e Silente non vuole che qualcuno dorma nei dormitori. Tutti gli studenti passano la notte nella Sala Grande mentre gli insegnanti perquisiscono l’edificio. Non trovano nessuno. [[severus-snape|Piton]] sospetta che qualcuno dentro la scuola abbia aiutato Black, e ricorda a Silente che lo aveva avvertito. Silente non ci crede. Si fida di tutti quelli che lavorano a Hogwarts.',
    },
  },
  BODYGUARD: {
    title: { en: 'The Head Boy on duty', it: 'Il Caposcuola in servizio' },
    body: {
      en: 'On the night the students sleep in the Great Hall, Percy is in charge of them. He walks up and down and tells off anyone who talks. He asks [[albus-dumbledore|Dumbledore]] for news and is the first to hear that the [[fat-lady|Fat Lady]] has been found. In the days that follow he has another task. His mother has asked him to watch over [[harry-potter|Harry]], and he follows him everywhere like a guard dog.',
      it: 'La notte in cui gli studenti dormono nella Sala Grande, Percy ne è responsabile. Cammina avanti e indietro e rimprovera chi parla. Chiede notizie a [[albus-dumbledore|Silente]] ed è il primo a sapere che la [[fat-lady|Signora Grassa]] è stata trovata. Nei giorni seguenti ha un altro compito. Sua madre gli ha chiesto di tenere d’occhio [[harry-potter|Harry]], e lui lo segue dappertutto come un cane da guardia.',
    },
  },
  PASSWORDS: {
    title: {
      en: 'Nobody else wanted the job',
      it: 'Nessun altro voleva quel posto',
    },
    body: {
      en: 'The [[fat-lady|Fat Lady]] is too frightened to go back to her place, and no other portrait dares to take it. Only Sir Cadogan is willing. The Gryffindors soon regret it. He challenges them to duels when they want to go in. He also invents absurd passwords and changes them at least twice a day. The students complain, but there is nobody else to put there.',
      it: 'La [[fat-lady|Signora Grassa]] è troppo spaventata per tornare al suo posto, e nessun altro ritratto ha il coraggio di prenderlo. Solo Sir Cadogan accetta. I Grifondoro se ne pentono presto. Li sfida a duello quando vogliono entrare. Inoltre inventa parole d’ordine assurde e le cambia almeno due volte al giorno. Gli studenti protestano, ma non c’è nessun altro da mettere lì.',
    },
  },
  FAIRPLAY: {
    title: {
      en: 'The boy who asked for a rematch',
      it: 'Il ragazzo che chiese la rivincita',
    },
    body: {
      en: 'Cedric is the new captain of Hufflepuff, and its Seeker too. His team plays against Gryffindor in a terrible storm. He and [[harry-potter|Harry]] see the Snitch at the same moment and race for it. Then the [[dementors|Dementors]] arrive, and Harry falls. Cedric catches the Snitch before he realises what has happened. When he understands, he wants the match played again. [[oliver-wood|Oliver Wood]] says no: Hufflepuff won fairly.',
      it: 'Cedric è il nuovo capitano di Tassorosso, e anche il Cercatore. La sua squadra gioca contro Grifondoro in mezzo a una terribile tempesta. Lui e [[harry-potter|Harry]] vedono il Boccino nello stesso momento e si lanciano a prenderlo. Poi arrivano i [[dementors|Dissennatori]], e Harry cade. Cedric prende il Boccino prima di accorgersi dell’accaduto. Quando capisce, vuole rigiocare la partita. [[oliver-wood|Oliver Baston]] dice di no: Tassorosso ha vinto regolarmente.',
    },
  },
  FALL: {
    title: { en: 'The fall in the storm', it: 'La caduta nella tempesta' },
    body: {
      en: 'Gryffindor is playing Quidditch in wind, rain and lightning. Harry has gone up after the Snitch when the air turns icy. The Dementors have come to the pitch, where they have no right to be. Harry faints and drops from a great height. [[albus-dumbledore|Dumbledore]] slows his fall with a spell and saves his life. His broom is less lucky: the wind carries it to the Whomping Willow, which smashes it to pieces.',
      it: 'Grifondoro gioca a Quidditch tra vento, pioggia e fulmini. Harry è salito dietro al Boccino quando l’aria diventa gelida. I Dissennatori sono venuti al campo, dove non hanno il diritto di stare. Harry sviene e precipita da una grande altezza. [[albus-dumbledore|Silente]] rallenta la sua caduta con un incantesimo e gli salva la vita. Alla scopa va peggio: il vento la porta fino al Platano Picchiatore, che la fa a pezzi.',
    },
  },
  EYE: {
    title: { en: 'A game with a tree', it: 'Un gioco con un albero' },
    body: {
      en: 'After the match [[harry-potter|Harry]] talks to [[remus-lupin|Lupin]] about his broken broom. Lupin remembers when the Whomping Willow was planted, in the year he started at Hogwarts. The students made a game of it: you had to get near enough to touch the trunk. A boy called Davey Gudgeon nearly lost an eye. After that they were all forbidden to go near the tree.',
      it: 'Dopo la partita [[harry-potter|Harry]] parla con [[remus-lupin|Lupin]] della sua scopa distrutta. Lupin ricorda quando fu piantato il Platano Picchiatore, l’anno in cui lui cominciò Hogwarts. Gli studenti ne avevano fatto un gioco: bisognava avvicinarsi tanto da toccare il tronco. Un ragazzo di nome Davey Gudgeon rischiò di perdere un occhio. Da allora fu vietato a tutti avvicinarsi all’albero.',
    },
  },
  MAP: {
    title: {
      en: 'An old piece of parchment',
      it: 'Un vecchio pezzo di pergamena',
    },
    body: {
      en: '[[harry-potter|Harry]] may not go to Hogsmeade, and Fred and George feel sorry for him. They give him something they treasure: the Marauder’s Map. It looks like a blank piece of parchment. With the right words it shows the whole of Hogwarts and everyone who is in it, moving from room to room. It also shows the secret passages. One of them leads to the village, and Harry uses it.',
      it: '[[harry-potter|Harry]] non può andare a Hogsmeade, e a Fred e George dispiace per lui. Gli regalano una cosa a cui tengono molto: la Mappa del Malandrino. Sembra un pezzo di pergamena vuoto. Con le parole giuste mostra tutta Hogwarts e chiunque ci si trovi, mentre si sposta da una stanza all’altra. Mostra anche i passaggi segreti. Uno porta al villaggio, e Harry lo usa.',
    },
  },
  PARLOUR: {
    title: {
      en: 'A story told in the pub',
      it: 'Una storia raccontata al pub',
    },
    body: {
      en: 'Madam Rosmerta is angry, because the [[dementors|Dementors]] frighten away her customers. Fudge and McGonagall have come to her pub, and tell her why they are in the village. Years ago James and Lily Potter were in hiding from Voldemort, and [[sirius-black|Sirius Black]] knew where they were. According to Fudge and McGonagall he gave them away. And there is worse: Black is their son’s godfather. They do not know that [[harry-potter|Harry]] is listening.',
      it: 'Madama Rosmerta è arrabbiata, perché i [[dementors|Dissennatori]] le spaventano i clienti. Caramell e la McGranitt sono venuti nel suo pub, e le spiegano perché si trovano nel villaggio. Anni prima James e Lily Potter si nascondevano da Voldemort, e [[sirius-black|Sirius Black]] sapeva dove fossero. Secondo Caramell e la McGranitt fu lui a tradirli. E c’è di peggio: Black è il padrino del loro figlio. Non sanno che [[harry-potter|Harry]] sta ascoltando.',
    },
  },
  FINGER: {
    title: { en: 'Only a finger', it: 'Soltanto un dito' },
    body: {
      en: 'At school Peter Pettigrew was always trailing after [[james-potter|James Potter]] and [[sirius-black|Sirius Black]]. [[madam-rosmerta|Madam Rosmerta]] still remembers him. The Minister tells her how his story ended. One day, he says, Peter came face to face with Black, and Black killed him. All that was found of him was a finger.',
      it: 'A scuola Peter Minus andava sempre dietro a [[james-potter|James Potter]] e [[sirius-black|Sirius Black]]. [[madam-rosmerta|Madama Rosmerta]] se lo ricorda ancora. Il Ministro le racconta come finì la sua storia. Un giorno, dice, Peter si trovò faccia a faccia con Black, e Black lo uccise. Di lui fu trovato soltanto un dito.',
    },
  },
  OVERHEARD: {
    title: { en: 'The godfather', it: 'Il padrino' },
    body: {
      en: 'Harry has gone to Hogsmeade without permission, and he is hidden in the pub while the Minister is talking. So he hears something nobody has ever told him. Sirius Black was his parents’ friend, and is his own godfather. They say that it was Black who betrayed them. Harry is beside himself. Now he hopes that Black will find him, so that he can have his revenge.',
      it: 'Harry è andato a Hogsmeade senza permesso, ed è nascosto nel pub mentre il Ministro parla. Così sente una cosa che nessuno gli aveva mai detto. Sirius Black era amico dei suoi genitori, ed è il suo padrino. Dicono che sia stato lui a tradirli. Harry è fuori di sé. Ora spera che Black lo trovi, per potersi vendicare.',
    },
  },
  SECRETKEEPER: {
    title: {
      en: 'A secret left with a friend',
      it: 'Un segreto affidato a un amico',
    },
    body: {
      en: 'James and Lily learn that Voldemort wants to kill them. [[albus-dumbledore|Dumbledore]] advises them to hide with a special charm. It locks the secret of where they are inside one person, and nobody can find them unless that person talks. Dumbledore offers to be that person himself. James insists on his best friend, [[sirius-black|Sirius Black]]. He is certain that Sirius would die before he told. About a week later Voldemort is at their door.',
      it: 'James e Lily scoprono che Voldemort vuole ucciderli. [[albus-dumbledore|Silente]] consiglia loro di nascondersi con un incantesimo speciale. Chiude il segreto del loro nascondiglio dentro una sola persona, e nessuno può trovarli se quella persona non parla. Silente si offre di essere lui quella persona. James insiste per il suo migliore amico, [[sirius-black|Sirius Black]]. È certo che Sirius morirebbe piuttosto che parlare. Circa una settimana dopo, Voldemort è alla loro porta.',
    },
  },
  HEARING: {
    title: {
      en: 'A letter about the hippogriff',
      it: 'Una lettera sull’ippogrifo',
    },
    body: {
      en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] find Hagrid in tears in his hut. He has received a letter. He will not lose his job, but Buckbeak has to appear before a committee that deals with dangerous animals, because he wounded [[draco-malfoy|Draco]]. Hagrid does not dare to let him go. He has been in Azkaban, among the [[dementors|Dementors]], and is terrified of being sent back. The three friends promise to help him prepare a defence.',
      it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] trovano Hagrid in lacrime nella sua capanna. Ha ricevuto una lettera. Non perderà il posto, ma Fierobecco deve comparire davanti a una commissione che si occupa degli animali pericolosi, perché ha ferito [[draco-malfoy|Draco]]. Hagrid non osa liberarlo. È stato ad Azkaban, in mezzo ai [[dementors|Dissennatori]], e ha il terrore di tornarci. I tre amici promettono di aiutarlo a preparare la difesa.',
    },
  },
  NONOTE: {
    title: { en: 'A present with no card', it: 'Un regalo senza biglietto' },
    body: {
      en: 'At Christmas Harry unwraps a Firebolt, the best racing broom there is. There is no card with it. He and [[ron-weasley|Ron]] are overjoyed, but Hermione is worried and goes to Professor McGonagall. Both of them fear that it comes from [[sirius-black|Sirius Black]] and that there is a curse on it. McGonagall takes the broom away to have it checked. Harry has to give up his new broom on the very day it arrives.',
      it: 'A Natale Harry scarta una Firebolt, la migliore scopa da corsa che esista. Non c’è nessun biglietto. Lui e [[ron-weasley|Ron]] sono al settimo cielo, ma Hermione è preoccupata e va dalla professoressa McGranitt. Tutte e due temono che venga da [[sirius-black|Sirius Black]] e che sia stregata. La McGranitt porta via la scopa per farla controllare. Harry deve rinunciare alla sua nuova scopa il giorno stesso in cui è arrivata.',
    },
  },
  SAUSAGES: {
    title: { en: 'Lunch with the headmaster', it: 'A pranzo con il preside' },
    body: {
      en: 'Very few people are left at Hogwarts for Christmas. [[albus-dumbledore|Dumbledore]] has the long tables moved aside, and students and teachers have lunch together at a single one. Derek, who is in his first year, has never been so close to the headmaster. Dumbledore turns to him and asks if he has had any of the sausages. Derek had not expected him to speak to him, and he blushes deeply.',
      it: 'A Natale a Hogwarts resta pochissima gente. [[albus-dumbledore|Silente]] fa spostare i lunghi tavoli, e studenti e insegnanti pranzano insieme a uno solo. Derek, che è al primo anno, non è mai stato così vicino al preside. Silente si rivolge a lui e gli chiede se ha assaggiato le salsicce. Derek non si aspettava che gli parlasse, e diventa tutto rosso.',
    },
  },
  VAPOUR: {
    title: {
      en: 'A spell made of happiness',
      it: 'Un incantesimo fatto di felicità',
    },
    body: {
      en: 'Harry wants to be able to defend himself from the [[dementors|Dementors]], and asks Lupin to teach him. After the holidays they begin. The spell is called the Patronus Charm, and it is hard even for grown wizards. You have to fill your mind with a happy memory, the strongest you have. To practise, they use a Boggart, which turns into a Dementor in front of Harry. At first Harry fails and falls to the floor. Then he finds a better memory, and manages to hold the creature back. Lupin is proud of him.',
      it: 'Harry vuole potersi difendere dai [[dementors|Dissennatori]], e chiede a Lupin di insegnarglielo. Cominciano dopo le vacanze. L’incantesimo si chiama Incanto Patronus, ed è difficile anche per i maghi adulti. Bisogna riempirsi la mente con un ricordo felice, il più forte che si ha. Per esercitarsi usano un Molliccio, che davanti a Harry diventa un Dissennatore. All’inizio Harry non ci riesce e cade a terra. Poi trova un ricordo migliore, e riesce a tenere lontana la creatura. Lupin è fiero di lui.',
    },
  },
  TWOPLACES: {
    title: {
      en: 'A lesson Hermione cannot have had',
      it: 'Una lezione impossibile',
    },
    body: {
      en: '[[ron-weasley|Ron]] is puzzled. That morning he heard [[hermione-granger|Hermione]] talking with Professor Vector, who teaches Arithmancy. They were discussing the lesson of the day before. But at that hour Hermione was with him and [[harry-potter|Harry]] at [[rubeus-hagrid|Hagrid]]’s lesson. Her teacher spoke as if she had been in the classroom. Ron cannot explain how she keeps up with so many subjects.',
      it: '[[ron-weasley|Ron]] è perplesso. Quella mattina ha sentito [[hermione-granger|Hermione]] parlare con la professoressa Vector, che insegna Aritmanzia. Discutevano della lezione del giorno prima. Ma a quell’ora Hermione era con lui e [[harry-potter|Harry]] alla lezione di [[rubeus-hagrid|Hagrid]]. L’insegnante parlava come se lei fosse stata in aula. Ron non sa spiegarsi come faccia a seguire tante materie.',
    },
  },
  BLOODSTAIN: {
    title: { en: 'The empty bed', it: 'Il letto vuoto' },
    body: {
      en: 'Scabbers has been getting thinner and losing his fur all year. One evening Ron comes down the stairs shouting. Scabbers has vanished, and there is blood on Ron’s sheets. He is certain that [[crookshanks|Crookshanks]] has eaten him. [[hermione-granger|Hermione]] defends her cat, and says that there is no proof. They were about to make up after the quarrel over the broom. Now they stop speaking to each other again.',
      it: 'È tutto l’anno che Crosta dimagrisce e perde il pelo. Una sera Ron scende le scale gridando. Crosta è sparito, e sulle lenzuola di Ron c’è del sangue. Lui è sicuro che [[crookshanks|Grattastinchi]] lo abbia mangiato. [[hermione-granger|Hermione]] difende il suo gatto, e dice che non ci sono prove. Stavano per fare pace dopo la lite per la scopa. Ora smettono di nuovo di parlarsi.',
    },
  },
  ONLYGIRL: {
    title: { en: 'Ravenclaw’s match', it: 'La partita di Corvonero' },
    body: {
      en: 'Roger Davies captains Ravenclaw, and Cho Chang is his Seeker, the only girl on the team. They play against Gryffindor on a fine spring day. Cho is a skilful flyer. She blocks [[harry-potter|Harry]] once, and then follows him closely wherever he goes. Harry notices how pretty she is, and that does not help him. But he is flying a Firebolt, and it is he who catches the Snitch. Ravenclaw loses.',
      it: 'Roger Davies è il capitano di Corvonero, e Cho Chang è la sua Cercatrice, l’unica ragazza della squadra. Giocano contro Grifondoro in una bella giornata di primavera. Cho vola molto bene. Una volta blocca [[harry-potter|Harry]], poi lo segue da vicino dovunque vada. Harry si accorge di quanto è carina, e la cosa non lo aiuta. Ma vola su una Firebolt, ed è lui a prendere il Boccino. Corvonero perde.',
    },
  },
  DISGUISE: {
    title: { en: 'Hoods in the stands', it: 'Cappucci sugli spalti' },
    body: {
      en: 'During the match against Ravenclaw, hooded figures appear below [[harry-potter|Harry]]. He takes them for [[dementors|Dementors]], and throws his Patronus at them without slowing down. They are not Dementors. Draco, Crabbe, Goyle and Marcus Flint have dressed up to frighten him. Draco was standing on Goyle’s shoulders. Now they are in a heap on the ground, tangled in their cloaks. [[minerva-mcgonagall|McGonagall]] is furious: detention for all four, and fifty points less for Slytherin.',
      it: 'Durante la partita contro Corvonero, sotto [[harry-potter|Harry]] compaiono delle figure incappucciate. Lui le scambia per [[dementors|Dissennatori]], e lancia il suo Patronus senza rallentare. Non sono Dissennatori. Draco, Tiger, Goyle e Marcus Flitt si sono travestiti per spaventarlo. Draco era in piedi sulle spalle di Goyle. Ora sono tutti a terra in un mucchio, impigliati nei mantelli. La [[minerva-mcgonagall|McGranitt]] è furiosa: punizione per tutti e quattro, e cinquanta punti in meno a Serpeverde.',
    },
  },
  LETIN: {
    title: { en: 'The man with the list', it: 'L’uomo con la lista' },
    body: {
      en: '[[ron-weasley|Ron]] says that [[sirius-black|Sirius Black]] was in his dormitory, and [[minerva-mcgonagall|McGonagall]] thinks it was a bad dream. To settle it she asks Sir Cadogan whether he has let a man in. He certainly has, he answers proudly. The man knew the password. He had the whole week’s passwords written on a piece of paper, and read them out. McGonagall turns pale. Someone in Gryffindor had made that list and lost it.',
      it: '[[ron-weasley|Ron]] dice che [[sirius-black|Sirius Black]] era nel suo dormitorio, e la [[minerva-mcgonagall|McGranitt]] pensa a un brutto sogno. Per chiarire chiede a Sir Cadogan se ha fatto entrare un uomo. Certo che sì, risponde lui con orgoglio. L’uomo sapeva la parola d’ordine. Aveva quelle di tutta la settimana scritte su un foglio, e le ha lette. La McGranitt impallidisce. Qualcuno di Grifondoro aveva fatto quella lista e l’aveva persa.',
    },
  },
  CURTAINS: {
    title: { en: 'A knife in the dark', it: 'Un coltello nel buio' },
    body: {
      en: 'Gryffindor has won, and everyone has gone to bed late. In the middle of the night Ron wakes up and screams. Sirius Black is standing over him with a knife, and has slashed the curtains round his bed. Black runs off. The others think that Ron has been dreaming, but the curtains are really cut. It is the second time that Black has got into the castle. [[harry-potter|Harry]] sleeps in the same dormitory.',
      it: 'Grifondoro ha vinto, e tutti sono andati a letto tardi. Nel cuore della notte Ron si sveglia e urla. Sirius Black è in piedi davanti a lui con un coltello, e ha squarciato le tende del suo letto. Black scappa. Gli altri pensano che Ron abbia sognato, ma le tende sono tagliate davvero. È la seconda volta che Black entra nel castello. Nello stesso dormitorio dorme [[harry-potter|Harry]].',
    },
  },
  SHAME: {
    title: { en: 'The list he lost', it: 'La lista perduta' },
    body: {
      en: 'It was Neville who wrote down the passwords, because they changed so often that he could not remember them. Then he lost the list. [[minerva-mcgonagall|McGonagall]] gives him detention and forbids him to go to Hogsmeade again. Nobody may tell him the password, so he has to wait outside until someone lets him in. Two days later a Howler arrives from his grandmother. Her voice fills the entrance hall: he has shamed the whole family.',
      it: 'È stato Neville a scrivere le parole d’ordine, perché cambiavano così spesso che non riusciva a ricordarle. Poi ha perso la lista. La [[minerva-mcgonagall|McGranitt]] lo mette in punizione e gli vieta di tornare a Hogsmeade. Nessuno può dirgli la parola d’ordine, così deve aspettare fuori finché qualcuno non lo fa entrare. Due giorni dopo arriva una Strillettera di sua nonna. La voce riempie la sala d’ingresso: ha disonorato tutta la famiglia.',
    },
  },
  INSULTS: {
    title: {
      en: 'A parchment with bad manners',
      it: 'Una pergamena maleducata',
    },
    body: {
      en: 'Snape catches [[harry-potter|Harry]] where he should not be and makes him empty his pockets. He finds an old piece of parchment and orders it to reveal its secret. Words appear on it, and they tell Snape to keep his big nose out of other people’s business. Lupin arrives. He says that it looks like something from a joke shop, and takes it away with him. Out of Snape’s hearing, he is stern with Harry. He knows that it is a map, and he is not giving it back.',
      it: 'Piton sorprende [[harry-potter|Harry]] dove non dovrebbe essere e gli fa svuotare le tasche. Trova un vecchio pezzo di pergamena e gli ordina di rivelare il suo segreto. Compaiono delle parole, che dicono a Piton di tenere il suo grosso naso fuori dagli affari degli altri. Arriva Lupin. Dice che sembra un articolo di un negozio di scherzi, e lo porta via con sé. Lontano da Piton, è severo con Harry. Sa che è una mappa, e non gliela restituisce.',
    },
  },
  SENTENCE: {
    title: { en: 'The sentence', it: 'La condanna' },
    body: {
      en: 'Buckbeak wounded [[draco-malfoy|Draco]] at a lesson, and Draco’s father has not let the matter drop. [[lucius-malfoy|Lucius Malfoy]] is a powerful man, and he uses his influence against the hippogriff. [[rubeus-hagrid|Hagrid]] tries to defend Buckbeak, who attacked only because he had been insulted. It is no use. Buckbeak is sentenced to death. Hagrid is heartbroken, and [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are on his side.',
      it: 'Fierobecco ha ferito [[draco-malfoy|Draco]] durante una lezione, e il padre di Draco non ha lasciato perdere. [[lucius-malfoy|Lucius Malfoy]] è un uomo potente, e usa la sua influenza contro l’ippogrifo. [[rubeus-hagrid|Hagrid]] prova a difendere Fierobecco, che ha attaccato solo perché era stato insultato. Non serve a niente. Fierobecco viene condannato a morte. Hagrid ha il cuore spezzato, e [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] sono dalla sua parte.',
    },
  },
} satisfies Record<string, Story>
