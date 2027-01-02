import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the people of the World Cup.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const gobletWorldCupLinks = {
  // mr-roberts
  mrRobertsArthur: {
    character: 'arthur-weasley',
    type: { en: 'Guest at his campsite', it: 'Ospite del suo campeggio' },
    summary: {
      en: 'Arthur, his family and their friends put up their tents on Mr Roberts’s campsite.',
      it: 'Arthur, la sua famiglia e gli amici montano le tende nel campeggio del signor Roberts.',
    },
  },
  mrRobertsPayne: {
    character: 'mr-payne',
    type: {
      en: 'Man with the campsite next to his',
      it: 'Uomo del campeggio accanto',
    },
    summary: {
      en: 'The World Cup guests stay on several campsites. Mr Payne’s is next to Mr Roberts’s.',
      it: 'Gli ospiti della Coppa del Mondo stanno in più campeggi. Quello del signor Payne è accanto a quello del signor Roberts.',
    },
  },
  mrRobertsWife: {
    character: 'mrs-roberts',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'Masked wizards lift Mr Roberts into the air at night, with his wife and their two children.',
      it: 'Di notte dei maghi mascherati sollevano in aria il signor Roberts, con la moglie e i due figli.',
    },
  },
  mrRobertsArthurRescue: {
    character: 'arthur-weasley',
    type: { en: 'Guest who goes to help him', it: 'Ospite che va ad aiutarlo' },
    summary: {
      en: 'Masked wizards attack Mr Roberts and his family, and Arthur goes out to stop them.',
      it: 'Dei maghi mascherati attaccano il signor Roberts e la sua famiglia, e Arthur esce per fermarli.',
    },
  },
  mrRobertsArthurChristmas: {
    character: 'arthur-weasley',
    type: { en: 'Guest he says goodbye to', it: 'Ospite che saluta' },
    summary: {
      en: 'The wizards make Mr Roberts forget the attack. Still confused, he wishes Arthur a Merry Christmas in the middle of summer.',
      it: 'I maghi fanno dimenticare l’attacco al signor Roberts. Ancora confuso, lui augura buon Natale ad Arthur in piena estate.',
    },
  },
  // mr-payne
  mrPayneAmos: {
    character: 'amos-diggory',
    type: { en: 'Guest at his campsite', it: 'Ospite del suo campeggio' },
    summary: {
      en: 'Amos and Cedric stay on Mr Payne’s campsite for the World Cup.',
      it: 'Amos e Cedric stanno nel campeggio del signor Payne per la Coppa del Mondo.',
    },
  },
  mrPayneRoberts: {
    character: 'mr-roberts',
    type: {
      en: 'Man with the campsite next to his',
      it: 'Uomo del campeggio accanto',
    },
    summary: {
      en: 'Mr Roberts runs the next campsite, where Harry and the Weasleys stay.',
      it: 'Il signor Roberts gestisce il campeggio accanto, dove stanno Harry e i Weasley.',
    },
  },
  // kevin
  kevinHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his trick',
      it: 'Ragazzo che vede il suo scherzo',
    },
    summary: {
      en: 'Harry walks past while Kevin makes a slug swell with his father’s wand.',
      it: 'Harry passa mentre Kevin fa gonfiare un lumacone con la bacchetta del padre.',
    },
  },
  // archie
  archieHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl he makes laugh', it: 'Ragazza che fa ridere' },
    summary: {
      en: 'Archie argues about trousers in a flowered nightdress. Hermione laughs so much that she has to walk away.',
      it: 'Archie discute di pantaloni in camicia da notte a fiori. Hermione ride così tanto che deve allontanarsi.',
    },
  },
  // mrs-finnigan
  mrsFinniganSeamus: {
    character: 'seamus-finnigan',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Mrs Finnigan takes Seamus to the World Cup. Both of them support Ireland.',
      it: 'La signora Finnigan porta Seamus alla Coppa del Mondo. Tutti e due tifano per l’Irlanda.',
    },
  },
  mrsFinniganDean: {
    character: 'dean-thomas',
    type: { en: 'Her son’s best friend', it: 'Migliore amico del figlio' },
    summary: {
      en: 'Dean comes to the World Cup with Seamus and his mother.',
      it: 'Dean va alla Coppa del Mondo con Seamus e sua madre.',
    },
  },
  mrsFinniganHarry: {
    character: 'harry-potter',
    type: { en: 'Her son’s classmate', it: 'Compagno di scuola del figlio' },
    summary: {
      en: 'Mrs Finnigan asks Harry, Ron and Hermione if they support Ireland, and keeps her eyes on them until they say yes.',
      it: 'La signora Finnigan chiede a Harry, Ron e Hermione se tifano per l’Irlanda, e li fissa finché non dicono di sì.',
    },
  },
  // roddy-pontner
  roddyPontnerLudo: {
    character: 'ludo-bagman',
    type: { en: 'Man he bets with', it: 'Uomo con cui scommette' },
    summary: {
      en: 'Roddy bets Ludo that Bulgaria will score first. Ludo thinks that Ireland’s Chasers are too strong.',
      it: 'Roddy scommette con Ludo che la Bulgaria segnerà per prima. Ludo pensa che i Cacciatori irlandesi siano troppo forti.',
    },
  },
  roddyPontnerTroy: {
    character: 'troy',
    type: {
      en: 'Player who makes him lose',
      it: 'Giocatore che lo fa perdere',
    },
    summary: {
      en: 'Troy scores the first goal of the final for Ireland, and Roddy loses his bet.',
      it: 'Troy segna per l’Irlanda il primo gol della finale, e Roddy perde la scommessa.',
    },
  },
  // agatha-timms
  agathaTimmsLudo: {
    character: 'ludo-bagman',
    type: { en: 'Man she bets with', it: 'Uomo con cui scommette' },
    summary: {
      en: 'Agatha bets half of her eel farm with Ludo that the final will last a week.',
      it: 'Agatha scommette con Ludo metà del suo allevamento di anguille che la finale durerà una settimana.',
    },
  },
  agathaTimmsKrum: {
    character: 'viktor-krum',
    type: {
      en: 'Player who makes her lose',
      it: 'Giocatore che la fa perdere',
    },
    summary: {
      en: 'Krum catches the Snitch on the night of the final. The match is over, and Agatha loses her bet.',
      it: 'Krum prende il Boccino la sera stessa della finale. La partita finisce, e Agatha perde la scommessa.',
    },
  },
  // narcissa-malfoy
  narcissaMalfoyDraco: {
    character: 'draco-malfoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Narcissa goes to the World Cup final with Draco, and watches it from the Top Box.',
      it: 'Narcissa va alla finale della Coppa del Mondo con Draco, e la guarda dalla tribuna d’onore.',
    },
  },
  narcissaMalfoyLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Lucius takes Narcissa and Draco to the final, as guests of the Minister.',
      it: 'Lucius porta Narcissa e Draco alla finale, come ospiti del Ministro.',
    },
  },
  narcissaMalfoyFudge: {
    character: 'cornelius-fudge',
    type: {
      en: 'Minister who invites her family',
      it: 'Ministro che invita la sua famiglia',
    },
    summary: {
      en: 'Fudge has invited the Malfoys to the Top Box, and meets Narcissa there for the first time.',
      it: 'Caramell ha invitato i Malfoy in tribuna d’onore, e lì conosce Narcissa.',
    },
  },
  narcissaMalfoyDracoSchool: {
    character: 'draco-malfoy',
    type: { en: 'Son she wants near her', it: 'Figlio che vuole vicino' },
    summary: {
      en: 'Lucius would have sent Draco to Durmstrang. Narcissa did not want him to go so far away.',
      it: 'Lucius avrebbe mandato Draco a Durmstrang. Narcissa non voleva che andasse così lontano.',
    },
  },
  narcissaMalfoyHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who insults her', it: 'Ragazzo che la insulta' },
    summary: {
      en: 'Draco insults Ron’s mother. Harry answers with an insult about the look on Narcissa’s face.',
      it: 'Draco insulta la madre di Ron. Harry risponde con un insulto sull’espressione di Narcissa.',
    },
  },
  // veela
  veelaLeprechauns: {
    character: 'leprechauns',
    type: { en: 'Mascots they fight with', it: 'Mascotte con cui litigano' },
    summary: {
      en: 'The leprechauns make fun of the Veela during the final. The Veela get angry and throw fire at them.',
      it: 'Durante la finale i lepricani prendono in giro le Veela. Loro si arrabbiano e gli lanciano addosso del fuoco.',
    },
  },
  veelaMostafa: {
    character: 'hassan-mostafa',
    type: { en: 'Referee they bewitch', it: 'Arbitro che stregano' },
    summary: {
      en: 'The Veela dance in front of the referee, and he forgets the match.',
      it: 'Le Veela ballano davanti all’arbitro, e lui si dimentica della partita.',
    },
  },
  veelaKrum: {
    character: 'viktor-krum',
    type: { en: 'Player on their team', it: 'Giocatore della loro squadra' },
    summary: {
      en: 'The Veela are the mascots of Bulgaria, and dance before Krum and his team fly in.',
      it: 'Le Veela sono le mascotte della Bulgaria, e ballano prima che Krum e la sua squadra entrino in volo.',
    },
  },
  veelaHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees them change',
      it: 'Ragazzo che le vede trasformarsi',
    },
    summary: {
      en: 'When the Veela get angry, Harry sees their beautiful faces turn into the heads of cruel birds.',
      it: 'Quando le Veela si arrabbiano, Harry vede i loro bei visi diventare teste di uccelli feroci.',
    },
  },
  veelaFleur: {
    character: 'fleur-delacour',
    type: {
      en: 'Girl with a Veela grandmother',
      it: 'Ragazza con una nonna Veela',
    },
    summary: {
      en: 'Fleur’s grandmother is a Veela. One of her hairs is inside Fleur’s wand.',
      it: 'La nonna di Fleur è una Veela. Un suo capello è dentro la bacchetta di Fleur.',
    },
  },
  // leprechauns
  leprechaunsVeela: {
    character: 'veela',
    type: { en: 'Mascots they fight with', it: 'Mascotte con cui litigano' },
    summary: {
      en: 'The leprechauns tease Bulgaria’s Veela, and the two groups end up fighting on the pitch.',
      it: 'I lepricani stuzzicano le Veela della Bulgaria, e i due gruppi finiscono per scontrarsi in campo.',
    },
  },
  leprechaunsRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who picks up their gold',
      it: 'Ragazzo che raccoglie il loro oro',
    },
    summary: {
      en: 'Ron collects the gold that the leprechauns throw, and uses it to pay Harry back.',
      it: 'Ron raccoglie l’oro lanciato dai lepricani, e lo usa per ripagare Harry.',
    },
  },
  leprechaunsRonVanish: {
    character: 'ron-weasley',
    type: { en: 'Boy their gold lets down', it: 'Ragazzo deluso dal loro oro' },
    summary: {
      en: 'Ron paid Harry with the leprechauns’ gold. Months later he learns from Hagrid that it vanishes after a few hours.',
      it: 'Ron ha ripagato Harry con l’oro dei lepricani. Mesi dopo scopre da Hagrid che svanisce dopo qualche ora.',
    },
  },
  leprechaunsHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Teacher who uses their gold',
      it: 'Insegnante che usa il loro oro',
    },
    summary: {
      en: 'Hagrid uses leprechaun gold in a lesson about creatures that look for treasure.',
      it: 'Hagrid usa l’oro dei lepricani in una lezione su creature che cercano tesori.',
    },
  },
  leprechaunsLudo: {
    character: 'ludo-bagman',
    type: {
      en: 'Man who cheats with their gold',
      it: 'Uomo che imbroglia con il loro oro',
    },
    summary: {
      en: 'Ludo pays his bets on the final with leprechaun gold, which soon vanishes.',
      it: 'Ludo paga le scommesse sulla finale con l’oro dei lepricani, che svanisce presto.',
    },
  },
  leprechaunsFred: {
    character: 'fred-weasley',
    type: {
      en: 'Boy paid with their gold',
      it: 'Ragazzo pagato con il loro oro',
    },
    summary: {
      en: 'Fred and George win their bet on the final, but Ludo Bagman pays them with leprechaun gold.',
      it: 'Fred e George vincono la scommessa sulla finale, ma Ludo Bagman li paga con l’oro dei lepricani.',
    },
  },
  // dimitrov
  dimitrovMoran: {
    character: 'moran',
    type: { en: 'Opponent he flies into', it: 'Avversaria a cui vola addosso' },
    summary: {
      en: 'Dimitrov flies straight at Moran and nearly knocks her off her broom.',
      it: 'Dimitrov vola dritto contro Moran e quasi la fa cadere dalla scopa.',
    },
  },
  dimitrovMostafa: {
    character: 'hassan-mostafa',
    type: { en: 'Referee who punishes him', it: 'Arbitro che lo punisce' },
    summary: {
      en: 'The referee sees Dimitrov’s foul on Moran, and gives Ireland a penalty.',
      it: 'L’arbitro vede il fallo di Dimitrov su Moran, e assegna un rigore all’Irlanda.',
    },
  },
  dimitrovIvanova: {
    character: 'ivanova',
    type: { en: 'Fellow Chaser', it: 'Compagna di squadra, Cacciatrice' },
    summary: {
      en: 'Dimitrov and Ivanova play the final together as Chasers for Bulgaria.',
      it: 'Dimitrov e Ivanova giocano insieme la finale come Cacciatori della Bulgaria.',
    },
  },
  dimitrovLevski: {
    character: 'levski',
    type: { en: 'Fellow Chaser', it: 'Compagno di squadra, Cacciatore' },
    summary: {
      en: 'Levski is the third Bulgarian Chaser in the final.',
      it: 'Levski è il terzo Cacciatore bulgaro della finale.',
    },
  },
  // ivanova
  ivanovaRyan: {
    character: 'ryan',
    type: { en: 'Keeper she beats', it: 'Portiere che batte' },
    summary: {
      en: 'Ivanova gets the ball past Ryan. It is Bulgaria’s only goal in the final.',
      it: 'Ivanova supera Ryan e segna. È l’unico gol della Bulgaria nella finale.',
    },
  },
  ivanovaTroy: {
    character: 'troy',
    type: { en: 'Opponent who tricks her', it: 'Avversario che la inganna' },
    summary: {
      en: 'Troy flies up as if to score, and Ivanova is fooled. He drops the ball to another player.',
      it: 'Troy vola in alto come se volesse segnare, e Ivanova ci casca. Lui lascia cadere la palla a un altro giocatore.',
    },
  },
  ivanovaDimitrov: {
    character: 'dimitrov',
    type: { en: 'Fellow Chaser', it: 'Compagno di squadra, Cacciatore' },
    summary: {
      en: 'Ivanova and Dimitrov are both Chasers on Bulgaria’s team.',
      it: 'Ivanova e Dimitrov sono entrambi Cacciatori della squadra bulgara.',
    },
  },
  ivanovaLevski: {
    character: 'levski',
    type: { en: 'Fellow Chaser', it: 'Compagno di squadra, Cacciatore' },
    summary: {
      en: 'Ivanova and Levski play the final against Ireland side by side.',
      it: 'Ivanova e Levski giocano fianco a fianco la finale contro l’Irlanda.',
    },
  },
  // levski
  levskiTroy: {
    character: 'troy',
    type: {
      en: 'Opponent who scores after his mistake',
      it: 'Avversario che segna dopo il suo errore',
    },
    summary: {
      en: 'Levski loses the ball, and Troy scores the first goal of the final.',
      it: 'Levski perde la palla, e Troy segna il primo gol della finale.',
    },
  },
  levskiDimitrov: {
    character: 'dimitrov',
    type: { en: 'Fellow Chaser', it: 'Compagno di squadra, Cacciatore' },
    summary: {
      en: 'Levski plays as a Chaser for Bulgaria together with Dimitrov.',
      it: 'Levski gioca come Cacciatore della Bulgaria insieme a Dimitrov.',
    },
  },
  levskiIvanova: {
    character: 'ivanova',
    type: { en: 'Fellow Chaser', it: 'Compagna di squadra, Cacciatrice' },
    summary: {
      en: 'Levski and Ivanova are on the same team. She is the only one of them to score in the final.',
      it: 'Levski e Ivanova sono nella stessa squadra. Nella finale è lei l’unica a segnare.',
    },
  },
  // zograf
  zografMullet: {
    character: 'mullet',
    type: { en: 'Opponent he fouls', it: 'Avversaria su cui fa fallo' },
    summary: {
      en: 'Zograf hits Mullet with his elbows to stop her, and Ireland gets a penalty.',
      it: 'Zograf colpisce Mullet con i gomiti per fermarla, e l’Irlanda ottiene un rigore.',
    },
  },
  zografTroy: {
    character: 'troy',
    type: {
      en: 'Opponent who scores against him',
      it: 'Avversario che gli segna contro',
    },
    summary: {
      en: 'Troy is the first to get a ball past Zograf in the final. Many more goals follow.',
      it: 'Troy è il primo a battere Zograf nella finale. Seguono molti altri gol.',
    },
  },
  zografKrum: {
    character: 'viktor-krum',
    type: { en: 'Seeker of his team', it: 'Cercatore della sua squadra' },
    summary: {
      en: 'Ireland keeps scoring against Zograf. Krum catches the Snitch, but it is not enough to win.',
      it: 'L’Irlanda continua a segnare contro Zograf. Krum prende il Boccino, ma non basta per vincere.',
    },
  },
  // vulchanov
  vulchanovVolkov: {
    character: 'volkov',
    type: { en: 'Fellow Beater', it: 'Compagno di squadra, Battitore' },
    summary: {
      en: 'Vulchanov and Volkov are the two Beaters of Bulgaria’s team.',
      it: 'Vulchanov e Volkov sono i due Battitori della squadra bulgara.',
    },
  },
  vulchanovKrum: {
    character: 'viktor-krum',
    type: { en: 'Seeker of his team', it: 'Cercatore della sua squadra' },
    summary: {
      en: 'Vulchanov plays the World Cup final in the same team as Krum.',
      it: 'Vulchanov gioca la finale della Coppa del Mondo nella stessa squadra di Krum.',
    },
  },
  // volkov
  volkovVulchanov: {
    character: 'vulchanov',
    type: { en: 'Fellow Beater', it: 'Compagno di squadra, Battitore' },
    summary: {
      en: 'Volkov plays as a Beater beside Vulchanov in the final against Ireland.',
      it: 'Volkov gioca come Battitore accanto a Vulchanov nella finale contro l’Irlanda.',
    },
  },
  volkovKrum: {
    character: 'viktor-krum',
    type: { en: 'Seeker of his team', it: 'Cercatore della sua squadra' },
    summary: {
      en: 'Krum is the star of Volkov’s team. He catches the Snitch, but Bulgaria loses.',
      it: 'Krum è la stella della squadra di Volkov. Prende il Boccino, ma la Bulgaria perde.',
    },
  },
  // connolly
  connollyLynch: {
    character: 'aidan-lynch',
    type: {
      en: 'Teammate he holds up',
      it: 'Compagno di squadra che sorregge',
    },
    summary: {
      en: 'Lynch is still dazed after the final. Connolly helps to hold him up while Ireland gets the cup.',
      it: 'Dopo la finale Lynch è ancora stordito. Connolly aiuta a sorreggerlo mentre l’Irlanda riceve la coppa.',
    },
  },
  connollyMoran: {
    character: 'moran',
    type: {
      en: 'Teammate who helps him',
      it: 'Compagna di squadra che lo aiuta',
    },
    summary: {
      en: 'Connolly and Moran help Lynch to stay on his feet in the Top Box.',
      it: 'Connolly e Moran aiutano Lynch a stare in piedi in tribuna d’onore.',
    },
  },
  connollyQuigley: {
    character: 'quigley',
    type: { en: 'Fellow Beater', it: 'Compagno di squadra, Battitore' },
    summary: {
      en: 'Connolly and Quigley are the two Beaters of Ireland’s team.',
      it: 'Connolly e Quigley sono i due Battitori della squadra irlandese.',
    },
  },
  // ryan
  ryanIvanova: {
    character: 'ivanova',
    type: {
      en: 'Opponent who scores against him',
      it: 'Avversaria che gli segna contro',
    },
    summary: {
      en: 'Ivanova is the only Bulgarian who gets the ball past Ryan in the final.',
      it: 'Ivanova è l’unica bulgara che riesce a segnare contro Ryan nella finale.',
    },
  },
  ryanTroy: {
    character: 'troy',
    type: { en: 'Teammate', it: 'Compagno di squadra' },
    summary: {
      en: 'Ryan guards the hoops while Troy and the other Irish Chasers score goal after goal.',
      it: 'Ryan difende gli anelli mentre Troy e gli altri Cacciatori irlandesi segnano un gol dopo l’altro.',
    },
  },
  // troy
  troyLevski: {
    character: 'levski',
    type: {
      en: 'Opponent who loses the ball',
      it: 'Avversario che perde la palla',
    },
    summary: {
      en: 'Levski loses the ball, and Troy scores the first goal of the final.',
      it: 'Levski perde la palla, e Troy segna il primo gol della finale.',
    },
  },
  troyIvanova: {
    character: 'ivanova',
    type: { en: 'Opponent he tricks', it: 'Avversaria che inganna' },
    summary: {
      en: 'Troy flies up with the ball and Ivanova believes that he will score. He drops it to another player instead.',
      it: 'Troy vola in alto con la palla e Ivanova crede che voglia segnare. Lui invece la lascia cadere a un altro giocatore.',
    },
  },
  troyQuigley: {
    character: 'quigley',
    type: {
      en: 'Teammate he lifts the cup with',
      it: 'Compagno con cui alza la coppa',
    },
    summary: {
      en: 'Ireland wins the final, and Troy and Quigley lift the cup together.',
      it: 'L’Irlanda vince la finale, e Troy e Quigley alzano insieme la coppa.',
    },
  },
  troyRoddy: {
    character: 'roddy-pontner',
    type: {
      en: 'Man who bet against him',
      it: 'Uomo che ha scommesso contro di lui',
    },
    summary: {
      en: 'Roddy bet that Bulgaria would score first. Troy’s goal makes him lose.',
      it: 'Roddy ha scommesso che la Bulgaria avrebbe segnato per prima. Il gol di Troy lo fa perdere.',
    },
  },
  // mullet
  mulletZograf: {
    character: 'zograf',
    type: { en: 'Keeper who fouls her', it: 'Portiere che le fa fallo' },
    summary: {
      en: 'Zograf uses his elbows on Mullet when she tries to score.',
      it: 'Zograf usa i gomiti contro Mullet quando lei prova a segnare.',
    },
  },
  mulletMostafa: {
    character: 'hassan-mostafa',
    type: {
      en: 'Referee who gives her team a penalty',
      it: 'Arbitro che dà un rigore alla sua squadra',
    },
    summary: {
      en: 'The referee sees the foul on Mullet, and gives Ireland a penalty.',
      it: 'L’arbitro vede il fallo su Mullet, e assegna un rigore all’Irlanda.',
    },
  },
  mulletMoran: {
    character: 'moran',
    type: { en: 'Fellow Chaser', it: 'Compagna di squadra, Cacciatrice' },
    summary: {
      en: 'Mullet and Moran pass the ball to each other very fast during the final.',
      it: 'Durante la finale Mullet e Moran si passano la palla velocissime.',
    },
  },
  mulletTroy: {
    character: 'troy',
    type: { en: 'Fellow Chaser', it: 'Compagno di squadra, Cacciatore' },
    summary: {
      en: 'Mullet and Troy are Chasers for Ireland, and win the World Cup together.',
      it: 'Mullet e Troy sono Cacciatori dell’Irlanda, e vincono insieme la Coppa del Mondo.',
    },
  },
  // moran
  moranDimitrov: {
    character: 'dimitrov',
    type: {
      en: 'Opponent who flies into her',
      it: 'Avversario che le vola addosso',
    },
    summary: {
      en: 'Dimitrov nearly knocks Moran off her broom, and Ireland gets a penalty.',
      it: 'Dimitrov quasi fa cadere Moran dalla scopa, e l’Irlanda ottiene un rigore.',
    },
  },
  moranLynch: {
    character: 'aidan-lynch',
    type: {
      en: 'Teammate she holds up',
      it: 'Compagno di squadra che sorregge',
    },
    summary: {
      en: 'After the final Moran helps Lynch, who can hardly stand.',
      it: 'Dopo la finale Moran aiuta Lynch, che si regge a stento in piedi.',
    },
  },
  moranMullet: {
    character: 'mullet',
    type: { en: 'Fellow Chaser', it: 'Compagna di squadra, Cacciatrice' },
    summary: {
      en: 'Moran and Mullet play the final together as Chasers for Ireland.',
      it: 'Moran e Mullet giocano insieme la finale come Cacciatrici dell’Irlanda.',
    },
  },
  moranTroy: {
    character: 'troy',
    type: { en: 'Fellow Chaser', it: 'Compagno di squadra, Cacciatore' },
    summary: {
      en: 'Moran, Troy and Mullet pass the ball so fast that nobody can keep up with them.',
      it: 'Moran, Troy e Mullet si passano la palla così in fretta che nessuno riesce a stargli dietro.',
    },
  },
  // quigley
  quigleyKrum: {
    character: 'viktor-krum',
    type: {
      en: 'Opponent whose nose he breaks',
      it: 'Avversario a cui rompe il naso',
    },
    summary: {
      en: 'Quigley hits a Bludger at Krum. It strikes him in the face, but Krum plays on.',
      it: 'Quigley colpisce un Bolide verso Krum. La palla lo prende in faccia, ma Krum continua a giocare.',
    },
  },
  quigleyTroy: {
    character: 'troy',
    type: {
      en: 'Teammate he lifts the cup with',
      it: 'Compagno con cui alza la coppa',
    },
    summary: {
      en: 'After the victory Quigley and Troy lift the cup in the Top Box.',
      it: 'Dopo la vittoria Quigley e Troy alzano la coppa in tribuna d’onore.',
    },
  },
  quigleyConnolly: {
    character: 'connolly',
    type: { en: 'Fellow Beater', it: 'Compagno di squadra, Battitore' },
    summary: {
      en: 'Quigley and Connolly play as Beaters for Ireland.',
      it: 'Quigley e Connolly giocano come Battitori dell’Irlanda.',
    },
  },
  // aidan-lynch
  aidanLynchKrum: {
    character: 'viktor-krum',
    type: { en: 'Seeker who tricks him', it: 'Cercatore che lo inganna' },
    summary: {
      en: 'Lynch follows Krum in a fake dive and crashes. Later Krum beats him to the Snitch.',
      it: 'Lynch segue Krum in una finta picchiata e si schianta. Più tardi Krum arriva prima di lui sul Boccino.',
    },
  },
  aidanLynchMoran: {
    character: 'moran',
    type: {
      en: 'Teammate who holds him up',
      it: 'Compagna di squadra che lo sorregge',
    },
    summary: {
      en: 'Lynch has hit the ground twice. Moran helps him to stand when Ireland receives the cup.',
      it: 'Lynch si è schiantato a terra due volte. Moran lo aiuta a stare in piedi quando l’Irlanda riceve la coppa.',
    },
  },
  aidanLynchConnolly: {
    character: 'connolly',
    type: {
      en: 'Teammate who holds him up',
      it: 'Compagno di squadra che lo sorregge',
    },
    summary: {
      en: 'Connolly supports Lynch on the other side, in the Top Box.',
      it: 'Connolly sorregge Lynch dall’altro lato, in tribuna d’onore.',
    },
  },
  // hassan-mostafa
  hassanMostafaVeela: {
    character: 'veela',
    type: {
      en: 'Dancers who distract him',
      it: 'Ballerine che lo distraggono',
    },
    summary: {
      en: 'Mostafa stops to watch the Veela during the match. When he comes to himself, he wants them off the pitch.',
      it: 'Durante la partita Mostafa si ferma a guardare le Veela. Quando torna in sé, le vuole fuori dal campo.',
    },
  },
  hassanMostafaDimitrov: {
    character: 'dimitrov',
    type: { en: 'Player he punishes', it: 'Giocatore che punisce' },
    summary: {
      en: 'Dimitrov flies straight at Moran, and Mostafa gives Ireland a penalty.',
      it: 'Dimitrov vola dritto contro Moran, e Mostafa assegna un rigore all’Irlanda.',
    },
  },
  hassanMostafaZograf: {
    character: 'zograf',
    type: { en: 'Player he punishes', it: 'Giocatore che punisce' },
    summary: {
      en: 'Zograf uses his elbows against Mullet, and Mostafa gives Ireland a penalty.',
      it: 'Zograf usa i gomiti contro Mullet, e Mostafa assegna un rigore all’Irlanda.',
    },
  },
  // mrs-roberts
  mrsRobertsHusband: {
    character: 'mr-roberts',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Mrs Roberts and her husband live at the campsite. Masked wizards attack them both, with their children.',
      it: 'La signora Roberts e il marito vivono al campeggio. Dei maghi mascherati li attaccano tutti e due, insieme ai figli.',
    },
  },
  mrsRobertsArthur: {
    character: 'arthur-weasley',
    type: { en: 'Wizard who goes to help her', it: 'Mago che va ad aiutarla' },
    summary: {
      en: 'Arthur sees the wizards torment Mrs Roberts and her family, and goes out to stop them.',
      it: 'Arthur vede i maghi tormentare la signora Roberts e la sua famiglia, ed esce per fermarli.',
    },
  },
  // joey-jenkins
  joeyJenkinsHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who reads about him', it: 'Ragazzo che legge di lui' },
    summary: {
      en: 'Harry has read his book on the Chudley Cannons many times. In one picture Joey hits a Bludger.',
      it: 'Harry ha letto molte volte il suo libro sui Cannoni di Chudley. In una figura Joey colpisce un Bolide.',
    },
  },
  joeyJenkinsRon: {
    character: 'ron-weasley',
    type: {
      en: 'Boy who gave Harry the book',
      it: 'Ragazzo che ha regalato il libro a Harry',
    },
    summary: {
      en: 'The book with Joey’s picture was a Christmas present to Harry from Ron.',
      it: 'Il libro con la figura di Joey è un regalo di Natale di Ron a Harry.',
    },
  },
} satisfies Record<string, Relationship>

const links = gobletWorldCupLinks

export const gobletWorldCupRelationships = {
  'mr-roberts': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [links.mrRobertsArthur, links.mrRobertsPayne],
    },
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [
        links.mrRobertsWife,
        links.mrRobertsArthurRescue,
        links.mrRobertsPayne,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 67,
      value: [
        links.mrRobertsWife,
        links.mrRobertsArthurChristmas,
        links.mrRobertsPayne,
      ],
    },
  ],
  'mr-payne': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [links.mrPayneAmos, links.mrPayneRoberts],
    },
  ],
  'kevin': [{ ...NOT_SHOWN, chapter: 64, value: [links.kevinHarry] }],
  'archie': [{ ...NOT_SHOWN, chapter: 64, value: [links.archieHermione] }],
  'mrs-finnigan': [
    {
      ...NOT_SHOWN,
      chapter: 64,
      value: [
        links.mrsFinniganSeamus,
        links.mrsFinniganDean,
        links.mrsFinniganHarry,
      ],
    },
  ],
  'roddy-pontner': [
    { ...NOT_SHOWN, chapter: 64, value: [links.roddyPontnerLudo] },
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.roddyPontnerLudo, links.roddyPontnerTroy],
    },
  ],
  'agatha-timms': [
    { ...NOT_SHOWN, chapter: 64, value: [links.agathaTimmsLudo] },
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.agathaTimmsLudo, links.agathaTimmsKrum],
    },
  ],
  'narcissa-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.narcissaMalfoyDraco,
        links.narcissaMalfoyLucius,
        links.narcissaMalfoyFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 68,
      value: [
        links.narcissaMalfoyDracoSchool,
        links.narcissaMalfoyLucius,
        links.narcissaMalfoyFudge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 70,
      value: [
        links.narcissaMalfoyDracoSchool,
        links.narcissaMalfoyLucius,
        links.narcissaMalfoyHarry,
        links.narcissaMalfoyFudge,
      ],
    },
  ],
  'veela': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.veelaLeprechauns,
        links.veelaMostafa,
        links.veelaKrum,
        links.veelaHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 75,
      value: [
        links.veelaFleur,
        links.veelaLeprechauns,
        links.veelaMostafa,
        links.veelaKrum,
        links.veelaHarry,
      ],
    },
  ],
  'leprechauns': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.leprechaunsVeela, links.leprechaunsRon],
    },
    {
      ...NOT_SHOWN,
      chapter: 85,
      value: [
        links.leprechaunsVeela,
        links.leprechaunsRonVanish,
        links.leprechaunsHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 94,
      value: [
        links.leprechaunsVeela,
        links.leprechaunsLudo,
        links.leprechaunsFred,
        links.leprechaunsRonVanish,
        links.leprechaunsHagrid,
      ],
    },
  ],
  'dimitrov': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.dimitrovMoran,
        links.dimitrovMostafa,
        links.dimitrovIvanova,
        links.dimitrovLevski,
      ],
    },
  ],
  'ivanova': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.ivanovaRyan,
        links.ivanovaTroy,
        links.ivanovaDimitrov,
        links.ivanovaLevski,
      ],
    },
  ],
  'levski': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.levskiTroy, links.levskiDimitrov, links.levskiIvanova],
    },
  ],
  'zograf': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.zografMullet, links.zografTroy, links.zografKrum],
    },
  ],
  'vulchanov': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.vulchanovVolkov, links.vulchanovKrum],
    },
  ],
  'volkov': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.volkovVulchanov, links.volkovKrum],
    },
  ],
  'connolly': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.connollyLynch, links.connollyMoran, links.connollyQuigley],
    },
  ],
  'ryan': [
    { ...NOT_SHOWN, chapter: 65, value: [links.ryanIvanova, links.ryanTroy] },
  ],
  'troy': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.troyLevski,
        links.troyIvanova,
        links.troyQuigley,
        links.troyRoddy,
      ],
    },
  ],
  'mullet': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.mulletZograf,
        links.mulletMostafa,
        links.mulletMoran,
        links.mulletTroy,
      ],
    },
  ],
  'moran': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.moranDimitrov,
        links.moranLynch,
        links.moranMullet,
        links.moranTroy,
      ],
    },
  ],
  'quigley': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [links.quigleyKrum, links.quigleyTroy, links.quigleyConnolly],
    },
  ],
  'aidan-lynch': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.aidanLynchKrum,
        links.aidanLynchMoran,
        links.aidanLynchConnolly,
      ],
    },
  ],
  'hassan-mostafa': [
    {
      ...NOT_SHOWN,
      chapter: 65,
      value: [
        links.hassanMostafaVeela,
        links.hassanMostafaDimitrov,
        links.hassanMostafaZograf,
      ],
    },
  ],
  'mrs-roberts': [
    {
      ...NOT_SHOWN,
      chapter: 66,
      value: [links.mrsRobertsHusband, links.mrsRobertsArthur],
    },
  ],
  'joey-jenkins': [
    {
      ...NOT_SHOWN,
      chapter: 79,
      value: [links.joeyJenkinsHarry, links.joeyJenkinsRon],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
