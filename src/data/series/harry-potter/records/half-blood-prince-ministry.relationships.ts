import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the Ministry, the press and the shops.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // herbert-chorley
  herbertChorleyScrimgeour: {
    character: 'rufus-scrimgeour',
    type: {
      en: 'Minister who explains his illness',
      it: 'Ministro che spiega la sua malattia',
    },
    summary: {
      en: 'Scrimgeour tells the Prime Minister that a badly done Imperius Curse has hurt Chorley’s mind. He sends him to St Mungo’s.',
      it: 'Scrimgeour spiega al Primo Ministro che una Maledizione Imperius fatta male ha confuso la mente di Chorley. Lo fa portare al San Mungo.',
    },
  },
  herbertChorleyKingsley: {
    character: 'kingsley-shacklebolt',
    type: {
      en: 'Auror who guards his boss',
      it: 'Auror che protegge il suo capo',
    },
    summary: {
      en: 'After what happened to Chorley, the Ministry of Magic wants the Prime Minister guarded. Kingsley does it, disguised as a secretary.',
      it: 'Dopo il caso di Chorley il Ministero della Magia vuole proteggere il Primo Ministro. Se ne occupa Kingsley, che si finge un segretario.',
    },
  },
  // dirk-cresswell
  dirkCresswellSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who is proud of him', it: 'Insegnante fiero di lui' },
    summary: {
      en: 'Slughorn taught Cresswell at Hogwarts and calls him very gifted. He still gets news about Gringotts from him.',
      it: 'Lumacorno ha avuto Cresswell come allievo a Hogwarts e lo trova molto dotato. Da lui riceve ancora notizie sulla Gringott.',
    },
  },
  dirkCresswellLily: {
    character: 'lily-potter',
    type: {
      en: 'Student from the year above',
      it: 'Studentessa dell’anno prima del suo',
    },
    summary: {
      en: 'Cresswell was one year behind Lily Evans at school. Both were Muggle-born, and Slughorn was fond of both.',
      it: 'A scuola Cresswell era un anno indietro rispetto a Lily Evans. Erano tutti e due Nati Babbani, e Lumacorno era affezionato a entrambi.',
    },
  },
  // barnabas-cuffe
  barnabasCuffeSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Old teacher he listens to',
      it: 'Vecchio insegnante che ascolta',
    },
    summary: {
      en: 'Cuffe was one of Slughorn’s pupils. Slughorn says that he always wants to hear his view of the day’s news.',
      it: 'Cuffe è stato allievo di Lumacorno. Lumacorno dice che vuole sempre sentire il suo parere sulle notizie del giorno.',
    },
  },
  barnabasCuffeHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who sees his photograph',
      it: 'Ragazzo che vede la sua foto',
    },
    summary: {
      en: 'Slughorn keeps photographs of his favourite pupils. He shows Harry the one of Cuffe.',
      it: 'Lumacorno tiene le foto dei suoi allievi preferiti. A Harry mostra quella di Cuffe.',
    },
  },
  // ambrosius-flume
  ambrosiusFlumeSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who helped his career',
      it: 'Insegnante che ha aiutato la sua carriera',
    },
    summary: {
      en: 'Slughorn introduced Flume to the man who gave him his first job. Flume thanks him with a hamper every birthday.',
      it: 'Lumacorno ha presentato Flume all’uomo che gli ha dato il primo lavoro. Flume lo ringrazia con un cesto a ogni compleanno.',
    },
  },
  ambrosiusFlumeHarkiss: {
    character: 'ciceron-harkiss',
    type: {
      en: 'Man who gave him his first job',
      it: 'Uomo che gli ha dato il primo lavoro',
    },
    summary: {
      en: 'Flume got his first job from Harkiss, whom he met through Slughorn.',
      it: 'Flume ha avuto il primo lavoro da Harkiss, che ha conosciuto grazie a Lumacorno.',
    },
  },
  // ciceron-harkiss
  ciceronHarkissFlume: {
    character: 'ambrosius-flume',
    type: {
      en: 'Young man he gave a job to',
      it: 'Giovane a cui ha dato un lavoro',
    },
    summary: {
      en: 'Harkiss gave Flume his first job. Flume now runs the sweet shop Honeydukes.',
      it: 'Harkiss ha dato a Flume il primo lavoro. Ora Flume gestisce il negozio di dolci Mielandia.',
    },
  },
  ciceronHarkissSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Man who sent him Flume', it: 'Uomo che gli ha mandato Flume' },
    summary: {
      en: 'Slughorn likes to help his old pupils find work. He tells Harry that he introduced Flume to Harkiss.',
      it: 'A Lumacorno piace aiutare i suoi ex allievi a trovare lavoro. Racconta a Harry di aver presentato Flume a Harkiss.',
    },
  },
  // arkie-philpott
  arkiePhilpottBill: {
    character: 'bill-weasley',
    type: {
      en: 'Wizard who tells his story',
      it: 'Mago che racconta la sua storia',
    },
    summary: {
      en: 'Bill Weasley works for Gringotts. He tells how the goblins searched Philpott with a special probe.',
      it: 'Bill Weasley lavora per la Gringott. Racconta che i folletti hanno perquisito Philpott con uno strumento speciale.',
    },
  },
  arkiePhilpottHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy spared the same search',
      it: 'Ragazzo che evita lo stesso controllo',
    },
    summary: {
      en: 'Bill Weasley takes Harry’s money out of the bank for him. So Harry avoids a search like Philpott’s.',
      it: 'Bill Weasley ritira dalla banca i soldi di Harry al posto suo. Così Harry evita un controllo come quello di Philpott.',
    },
  },
  // verity
  verityFred: {
    character: 'fred-weasley',
    type: {
      en: 'Boss she calls Mr Weasley',
      it: 'Capo che chiama signor Weasley',
    },
    summary: {
      en: 'Verity works for Fred in the joke shop in Diagon Alley. She calls him Mr Weasley.',
      it: 'Verity lavora per Fred nel negozio di scherzi di Diagon Alley. Lo chiama signor Weasley.',
    },
  },
  verityGeorge: {
    character: 'george-weasley',
    type: { en: 'Her other boss', it: 'L’altro suo capo' },
    summary: {
      en: 'George runs the shop with Fred. When Verity speaks to both of them, she says “Mr Weasley and Mr Weasley”.',
      it: 'George gestisce il negozio con Fred. Quando parla a tutti e due, Verity dice “signor Weasley e signor Weasley”.',
    },
  },
  verityHarry: {
    character: 'harry-potter',
    type: {
      en: 'Visitor who sees her at work',
      it: 'Visitatore che la vede al lavoro',
    },
    summary: {
      en: 'Harry is in the shop with the twins when Verity comes to say that a customer wants a joke cauldron.',
      it: 'Harry è nel negozio con i gemelli quando Verity viene a dire che un cliente cerca un calderone per scherzi.',
    },
  },
  // damocles
  damoclesMarcus: {
    character: 'marcus-belby',
    type: { en: 'Nephew he hardly sees', it: 'Nipote che vede poco' },
    summary: {
      en: 'Damocles and Marcus’s father do not get on. That is why Marcus hardly knows his famous uncle.',
      it: 'Damocles e il padre di Marcus non vanno d’accordo. Per questo Marcus conosce appena il suo famoso zio.',
    },
  },
  damoclesSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who admires him', it: 'Insegnante che lo ammira' },
    summary: {
      en: 'Slughorn taught Damocles and thinks he is an outstanding wizard. He says that he deserved his Order of Merlin.',
      it: 'Lumacorno ha avuto Damocles come allievo e lo ritiene un mago eccezionale. Dice che ha meritato il suo Ordine di Merlino.',
    },
  },
  damoclesLupin: {
    character: 'remus-lupin',
    type: {
      en: 'Werewolf his potion has helped',
      it: 'Lupo mannaro aiutato dalla sua pozione',
    },
    summary: {
      en: 'Lupin took the Wolfsbane Potion while he taught at Hogwarts. Thanks to it he kept his own mind at the full moon.',
      it: 'Lupin prendeva la Pozione Antilupo quando insegnava a Hogwarts. Grazie a essa restava lucido anche con la luna piena.',
    },
  },
  damoclesSnape: {
    character: 'severus-snape',
    type: {
      en: 'Man who brewed his potion',
      it: 'Uomo che ha preparato la sua pozione',
    },
    summary: {
      en: 'The potion that Damocles invented is very hard to make. Snape brewed it for Lupin in the year they were both teachers.',
      it: 'La pozione inventata da Damocles è molto difficile. Piton la preparava per Lupin nell’anno in cui insegnavano entrambi a Hogwarts.',
    },
  },
  // tiberius
  tiberiusCormac: {
    character: 'cormac-mclaggen',
    type: { en: 'Nephew he takes hunting', it: 'Nipote che porta a caccia' },
    summary: {
      en: 'Tiberius and Cormac spend a lot of time together. They once went hunting Nogtails in Norfolk.',
      it: 'Tiberius e Cormac si vedono spesso. Una volta sono andati insieme a caccia di Nogtail nel Norfolk.',
    },
  },
  tiberiusScrimgeour: {
    character: 'rufus-scrimgeour',
    type: {
      en: 'Friend he has hunted with',
      it: 'Amico con cui è andato a caccia',
    },
    summary: {
      en: 'Scrimgeour joined Tiberius on the Nogtail hunt. That was before he became Minister for Magic.',
      it: 'Scrimgeour era con Tiberius alla caccia ai Nogtail. Non era ancora Ministro della Magia.',
    },
  },
  tiberiusSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Man who admires his photograph',
      it: 'Uomo che ammira la sua foto',
    },
    summary: {
      en: 'Slughorn has seen Tiberius’s picture of the hunt. He asks Cormac about it at lunch on the train.',
      it: 'Lumacorno ha visto la foto di Tiberius a caccia. Ne parla con Cormac durante il pranzo sul treno.',
    },
  },
  tiberiusBertie: {
    character: 'bertie-higgs',
    type: { en: 'Friend on the same hunt', it: 'Amico della stessa caccia' },
    summary: {
      en: 'Bertie Higgs was the fourth of the party when Tiberius took Cormac to hunt Nogtails.',
      it: 'Bertie Higgs era il quarto del gruppo quando Tiberius ha portato Cormac a caccia di Nogtail.',
    },
  },
  // bertie-higgs
  bertieHiggsTiberius: {
    character: 'tiberius',
    type: {
      en: 'Friend he goes hunting with',
      it: 'Amico con cui va a caccia',
    },
    summary: {
      en: 'Bertie hunted Nogtails in Norfolk with Tiberius and his nephew.',
      it: 'Bertie è andato a caccia di Nogtail nel Norfolk con Tiberius e suo nipote.',
    },
  },
  bertieHiggsScrimgeour: {
    character: 'rufus-scrimgeour',
    type: {
      en: 'Hunter in the same party',
      it: 'Cacciatore dello stesso gruppo',
    },
    summary: {
      en: 'Bertie and Scrimgeour went on the same hunt, before Scrimgeour became Minister for Magic.',
      it: 'Bertie e Scrimgeour hanno partecipato alla stessa caccia, prima che Scrimgeour diventasse Ministro della Magia.',
    },
  },
  bertieHiggsCormac: {
    character: 'cormac-mclaggen',
    type: { en: 'Boy who talks about him', it: 'Ragazzo che parla di lui' },
    summary: {
      en: 'Cormac remembers the hunt with Bertie as great fun. He tells Slughorn about it on the train.',
      it: 'Cormac ricorda la caccia con Bertie come un gran divertimento. Ne parla a Lumacorno sul treno.',
    },
  },
  // proudfoot
  proudfootTonks: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Auror on guard in the same village',
      it: 'Auror di guardia nello stesso villaggio',
    },
    summary: {
      en: 'Proudfoot and Tonks are both sent to Hogsmeade, to give Hogwarts extra protection.',
      it: 'Proudfoot e Tonks sono entrambi di guardia a Hogsmeade, per proteggere meglio Hogwarts.',
    },
  },
  proudfootSavage: {
    character: 'savage',
    type: { en: 'Auror on the same duty', it: 'Auror con lo stesso incarico' },
    summary: {
      en: 'Savage is on guard in Hogsmeade too. Tonks names the two together.',
      it: 'Anche Savage è di guardia a Hogsmeade. Tonks li nomina insieme.',
    },
  },
  proudfootDawlish: {
    character: 'dawlish',
    type: { en: 'Auror on the same duty', it: 'Auror con lo stesso incarico' },
    summary: {
      en: 'Dawlish is the third Auror whom Tonks names. He is in Hogsmeade with Proudfoot when the school year begins.',
      it: 'Dawlish è il terzo Auror nominato da Tonks. È a Hogsmeade con Proudfoot all’inizio dell’anno scolastico.',
    },
  },
  proudfootHarry: {
    character: 'harry-potter',
    type: { en: 'Student they have to protect', it: 'Studente da proteggere' },
    summary: {
      en: 'Harry asks Tonks if she is on guard alone. That is how he hears of Proudfoot.',
      it: 'Harry chiede a Tonks se è di guardia da sola. Così sente parlare di Proudfoot.',
    },
  },
  // savage
  savageTonks: {
    character: 'nymphadora-tonks',
    type: {
      en: 'Auror on guard in the same village',
      it: 'Auror di guardia nello stesso villaggio',
    },
    summary: {
      en: 'Tonks tells Harry that Savage is in Hogsmeade with her. They guard the school from there.',
      it: 'Tonks dice a Harry che Savage è a Hogsmeade con lei. Da lì sorvegliano la scuola.',
    },
  },
  savageProudfoot: {
    character: 'proudfoot',
    type: { en: 'Auror on the same duty', it: 'Auror con lo stesso incarico' },
    summary: {
      en: 'Proudfoot is posted in Hogsmeade along with Savage.',
      it: 'Proudfoot è di guardia a Hogsmeade insieme a Savage.',
    },
  },
  savageDawlish: {
    character: 'dawlish',
    type: { en: 'Auror on the same duty', it: 'Auror con lo stesso incarico' },
    summary: {
      en: 'Savage and Dawlish are sent to the same village, now that everybody knows of Voldemort’s return.',
      it: 'Savage e Dawlish vengono mandati nello stesso villaggio, quando ormai tutti sanno che Voldemort è tornato.',
    },
  },
  savageHarry: {
    character: 'harry-potter',
    type: { en: 'Student they have to protect', it: 'Studente da proteggere' },
    summary: {
      en: 'Harry hears about Savage from Tonks, on his first evening back at school.',
      it: 'Harry sente parlare di Savage da Tonks, la sera del suo ritorno a scuola.',
    },
  },
  // libatius-borage
  libatiusBorageSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who uses his book',
      it: 'Insegnante che usa il suo libro',
    },
    summary: {
      en: 'Slughorn teaches the older students Potions from Borage’s book, Advanced Potion-Making.',
      it: 'Lumacorno insegna Pozioni agli studenti più grandi con il libro di Borage, Pozioni Avanzate.',
    },
  },
  libatiusBorageHarry: {
    character: 'harry-potter',
    type: {
      en: 'Student with an old copy',
      it: 'Studente con una vecchia copia',
    },
    summary: {
      en: 'Harry has to borrow an old copy of Borage’s book. Somebody has filled it with handwritten notes.',
      it: 'Harry deve prendere in prestito una vecchia copia del libro di Borage. Qualcuno l’ha riempita di appunti a mano.',
    },
  },
  libatiusBorageSnape: {
    character: 'severus-snape',
    type: {
      en: 'Student who improved his recipes',
      it: 'Studente che ha migliorato le sue ricette',
    },
    summary: {
      en: 'The old copy that Harry uses was once Snape’s. His notes correct Borage’s recipes, and they work better.',
      it: 'La vecchia copia usata da Harry era di Piton. I suoi appunti correggono le ricette di Borage, e funzionano meglio.',
    },
  },
  libatiusBorageHarryNotes: {
    character: 'harry-potter',
    type: {
      en: 'Student who prefers the notes',
      it: 'Studente che preferisce gli appunti',
    },
    summary: {
      en: 'Harry followed the notes in his old copy instead of Borage’s own words. They made him the star of the Potions class.',
      it: 'Harry ha seguito gli appunti della sua vecchia copia invece delle parole di Borage. Così è diventato il migliore in Pozioni.',
    },
  },
  // hector-dagworth-granger
  hectorDagworthGrangerHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl with half of his surname',
      it: 'Ragazza con metà del suo cognome',
    },
    summary: {
      en: 'Hermione answers so well in class that Slughorn asks if she is related to him. She does not think so, because she is Muggle-born.',
      it: 'Hermione risponde così bene che Lumacorno le chiede se è sua parente. Lei non crede, perché è Nata Babbana.',
    },
  },
  hectorDagworthGrangerSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who admires him', it: 'Insegnante che lo ammira' },
    summary: {
      en: 'Slughorn thinks of this famous potion-maker as soon as he hears the name Granger.',
      it: 'Lumacorno pensa a questo famoso pozionista appena sente il cognome Granger.',
    },
  },
  // abraxas-malfoy
  abraxasMalfoyDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Grandson who uses his name',
      it: 'Nipote che sfrutta il suo nome',
    },
    summary: {
      en: 'Draco mentions his grandfather in the first Potions lesson. He hopes that Slughorn will take an interest in him.',
      it: 'Draco parla del nonno alla prima lezione di Pozioni. Spera che Lumacorno si interessi a lui.',
    },
  },
  abraxasMalfoySlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Man who knew him', it: 'Uomo che lo conosceva' },
    summary: {
      en: 'Slughorn is sorry that Abraxas is dead. At his age, he adds, dragon pox often ends like that.',
      it: 'A Lumacorno dispiace che Abraxas sia morto. Ma aggiunge che alla sua età il vaiolo di drago finisce spesso così.',
    },
  },
  abraxasMalfoyLucius: {
    character: 'lucius-malfoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'Lucius is Abraxas’s son and Draco’s father. He is in Azkaban when Draco tries to impress Slughorn.',
      it: 'Lucius è figlio di Abraxas e padre di Draco. È ad Azkaban quando Draco cerca di fare colpo su Lumacorno.',
    },
  },
  // humphrey-belcher
  humphreyBelcherDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Man who uses him as an example',
      it: 'Uomo che lo cita come esempio',
    },
    summary: {
      en: 'Dumbledore is about to share his guesses about Voldemort. He jokes that he may be as wrong as Belcher was.',
      it: 'Silente sta per raccontare le sue ipotesi su Voldemort. Dice per scherzo che potrebbe sbagliarsi quanto Belcher.',
    },
  },
  humphreyBelcherHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who is told about him',
      it: 'Ragazzo a cui parlano di lui',
    },
    summary: {
      en: 'Harry hears of Belcher and his cheese cauldron at the start of his private lessons with Dumbledore.',
      it: 'Harry sente parlare di Belcher e del suo calderone di formaggio all’inizio delle lezioni private con Silente.',
    },
  },
  // auntie-muriel
  auntieMurielRon: {
    character: 'ron-weasley',
    type: { en: 'Relative she once kissed', it: 'Parente che ha baciato' },
    summary: {
      en: 'Ginny teases Ron that no kiss of his was ever better than Auntie Muriel’s. Ron is furious.',
      it: 'Ginny prende in giro Ron: il bacio più bello che ha ricevuto è quello di zia Muriel. Ron va su tutte le furie.',
    },
  },
  auntieMurielGinny: {
    character: 'ginny-weasley',
    type: {
      en: 'Relative who jokes about her',
      it: 'Parente che scherza su di lei',
    },
    summary: {
      en: 'Ron scolds Ginny for kissing Dean. She uses Auntie Muriel to make fun of him in return.',
      it: 'Ron rimprovera Ginny perché bacia Dean. Per tutta risposta lei lo prende in giro con zia Muriel.',
    },
  },
  // gawain-robards
  gawainRobardsScrimgeour: {
    character: 'rufus-scrimgeour',
    type: { en: 'Man whose post he took', it: 'Uomo di cui ha preso il posto' },
    summary: {
      en: 'Scrimgeour led the Aurors before he became Minister for Magic. Robards took over from him.',
      it: 'Scrimgeour guidava gli Auror prima di diventare Ministro della Magia. Robards ha preso il suo posto.',
    },
  },
  gawainRobardsHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he is offered as a contact',
      it: 'Ragazzo a cui lo propongono',
    },
    summary: {
      en: 'Scrimgeour knows that Harry would like to be an Auror. He offers him a talk with Robards, but Harry will not help the Ministry.',
      it: 'Scrimgeour sa che Harry vorrebbe fare l’Auror. Gli propone un incontro con Robards, ma Harry non vuole aiutare il Ministero.',
    },
  },
  // wilkie-twycross
  wilkieTwycrossHarry: {
    character: 'harry-potter',
    type: { en: 'Student at his lessons', it: 'Studente alle sue lezioni' },
    summary: {
      en: 'Harry learns to Apparate from Twycross. He thinks that the man looks so light that the wind could carry him off.',
      it: 'Harry impara a Materializzarsi da Twycross. Gli sembra così leggero che il vento potrebbe portarlo via.',
    },
  },
  wilkieTwycrossRon: {
    character: 'ron-weasley',
    type: { en: 'Student at his lessons', it: 'Studente alle sue lezioni' },
    summary: {
      en: 'Ron takes the lessons in the Great Hall along with the other sixth years.',
      it: 'Ron segue le lezioni nella Sala Grande insieme agli altri studenti del sesto anno.',
    },
  },
  wilkieTwycrossHermione: {
    character: 'hermione-granger',
    type: { en: 'Student at his lessons', it: 'Studentessa alle sue lezioni' },
    summary: {
      en: 'Hermione is in the class that Twycross teaches. Everybody has to try to Apparate into a wooden hoop on the floor.',
      it: 'Hermione segue il corso di Twycross. Tutti devono provare a Materializzarsi dentro un cerchio di legno posato a terra.',
    },
  },
  wilkieTwycrossHermionePraise: {
    character: 'hermione-granger',
    type: { en: 'Student he praises', it: 'Studentessa che elogia' },
    summary: {
      en: 'Hermione Apparates perfectly in the practice at Hogsmeade. Ron says that Twycross would not stop talking about her.',
      it: 'Hermione si Materializza alla perfezione durante la prova a Hogsmeade. Ron dice che Twycross non smetteva più di parlarne.',
    },
  },
  wilkieTwycrossRonFails: {
    character: 'ron-weasley',
    type: {
      en: 'Student who fails the test',
      it: 'Studente che non passa l’esame',
    },
    summary: {
      en: 'Ron takes the Apparition test after Twycross’s lessons. He fails, because he leaves half an eyebrow behind.',
      it: 'Dopo le lezioni di Twycross, Ron fa l’esame di Materializzazione. Viene bocciato perché perde per strada mezzo sopracciglio.',
    },
  },
  // octavius-pepper
  octaviusPepperHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who reads about him', it: 'Ragazza che legge di lui' },
    summary: {
      en: 'Hermione looks through the newspaper for bad news. One day she reads that Pepper has vanished.',
      it: 'Hermione cerca le brutte notizie sul giornale. Un giorno legge che Pepper è scomparso.',
    },
  },
  octaviusPepperHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who hears the news', it: 'Ragazzo che sente la notizia' },
    summary: {
      en: 'Harry learns from Hermione that Pepper is missing. In the new war people often disappear.',
      it: 'Harry viene a sapere da Hermione che Pepper è scomparso. Nella nuova guerra le sparizioni sono frequenti.',
    },
  },
  // odo
  odoHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who sings about him', it: 'Uomo che canta di lui' },
    summary: {
      en: 'Hagrid is sad on the night Aragog is buried. He drinks and sings the song about Odo.',
      it: 'Hagrid è triste la notte in cui seppelliscono Aragog. Beve e canta la canzone su Odo.',
    },
  },
  odoSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Man who sings along', it: 'Uomo che canta con Hagrid' },
    summary: {
      en: 'Slughorn drinks with Hagrid in his hut. Together they sing how Odo was carried home and buried.',
      it: 'Lumacorno beve con Hagrid nella sua capanna. Insieme cantano di Odo, riportato a casa e sepolto.',
    },
  },
  odoHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who hears the song', it: 'Ragazzo che sente la canzone' },
    summary: {
      en: 'Harry is in the hut while the two men sing about Odo.',
      it: 'Harry è nella capanna mentre i due cantano di Odo.',
    },
  },
  // rosalind-antigone-bungs
  rosalindAntigoneBungsHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who finds her name',
      it: 'Ragazza che trova il suo nome',
    },
    summary: {
      en: 'Hermione searches for somebody with the initials R.A.B. Rosalind’s name fits, but the rest does not.',
      it: 'Hermione cerca qualcuno con le iniziali R.A.B. Il nome di Rosalind va bene, tutto il resto no.',
    },
  },
  rosalindAntigoneBungsVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard she has no known tie to',
      it: 'Mago con cui non ha legami noti',
    },
    summary: {
      en: 'R.A.B. left a note for Voldemort. Hermione finds no sign that Rosalind ever had anything to do with him.',
      it: 'R.A.B. ha lasciato un biglietto per Voldemort. Hermione non trova prove che Rosalind abbia mai avuto a che fare con lui.',
    },
  },
  rosalindAntigoneBungsHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who wants to find R.A.B.',
      it: 'Ragazzo che vuole trovare R.A.B.',
    },
    summary: {
      en: 'Harry wants to know who R.A.B. is. Hermione has to tell him that Rosalind is probably not the answer.',
      it: 'Harry vuole sapere chi è R.A.B. Hermione deve dirgli che probabilmente non è Rosalind.',
    },
  },
  // rupert-brookstanton
  rupertBrookstantonHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who reads about him', it: 'Ragazza che legge di lui' },
    summary: {
      en: 'Hermione comes across Brookstanton while she looks for R.A.B. She does not believe that he is the right one.',
      it: 'Hermione si imbatte in Brookstanton mentre cerca R.A.B. Non crede che sia lui la persona giusta.',
    },
  },
  rupertBrookstantonVoldemort: {
    character: 'lord-voldemort',
    type: {
      en: 'Wizard he has no known tie to',
      it: 'Mago con cui non ha legami noti',
    },
    summary: {
      en: 'Hermione thinks that R.A.B. knew Voldemort in person. She finds nothing of the kind about Brookstanton.',
      it: 'Hermione pensa che R.A.B. conoscesse Voldemort di persona. Su Brookstanton non trova niente del genere.',
    },
  },
  rupertBrookstantonHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who hears his name', it: 'Ragazzo che sente il suo nome' },
    summary: {
      en: 'Harry hopes that Hermione has found R.A.B. Brookstanton is one of the two names she gives him.',
      it: 'Harry spera che Hermione abbia trovato R.A.B. Brookstanton è uno dei due nomi che lei gli fa.',
    },
  },
} satisfies Record<string, Relationship>

export const princeMinistryRelationships = {
  'herbert-chorley': [
    {
      ...NOT_SHOWN,
      chapter: 133,
      value: [links.herbertChorleyScrimgeour, links.herbertChorleyKingsley],
    },
  ],
  'dirk-cresswell': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [links.dirkCresswellSlughorn, links.dirkCresswellLily],
    },
  ],
  'barnabas-cuffe': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [links.barnabasCuffeSlughorn, links.barnabasCuffeHarry],
    },
  ],
  'ambrosius-flume': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [links.ambrosiusFlumeSlughorn, links.ambrosiusFlumeHarkiss],
    },
  ],
  'ciceron-harkiss': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [links.ciceronHarkissFlume, links.ciceronHarkissSlughorn],
    },
  ],
  'arkie-philpott': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [links.arkiePhilpottBill, links.arkiePhilpottHarry],
    },
  ],
  'verity': [
    {
      ...NOT_SHOWN,
      chapter: 138,
      value: [links.verityFred, links.verityGeorge, links.verityHarry],
    },
  ],
  'damocles': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.damoclesMarcus,
        links.damoclesSlughorn,
        links.damoclesLupin,
        links.damoclesSnape,
      ],
    },
  ],
  'tiberius': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.tiberiusCormac,
        links.tiberiusScrimgeour,
        links.tiberiusBertie,
        links.tiberiusSlughorn,
      ],
    },
  ],
  'bertie-higgs': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.bertieHiggsTiberius,
        links.bertieHiggsScrimgeour,
        links.bertieHiggsCormac,
      ],
    },
  ],
  'proudfoot': [
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.proudfootTonks,
        links.proudfootSavage,
        links.proudfootDawlish,
        links.proudfootHarry,
      ],
    },
  ],
  'savage': [
    {
      ...NOT_SHOWN,
      chapter: 140,
      value: [
        links.savageTonks,
        links.savageProudfoot,
        links.savageDawlish,
        links.savageHarry,
      ],
    },
  ],
  'libatius-borage': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [links.libatiusBorageHarry, links.libatiusBorageSlughorn],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.libatiusBorageSnape,
        links.libatiusBorageHarryNotes,
        links.libatiusBorageSlughorn,
      ],
    },
  ],
  'hector-dagworth-granger': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.hectorDagworthGrangerHermione,
        links.hectorDagworthGrangerSlughorn,
      ],
    },
  ],
  'abraxas-malfoy': [
    {
      ...NOT_SHOWN,
      chapter: 141,
      value: [
        links.abraxasMalfoyDraco,
        links.abraxasMalfoyLucius,
        links.abraxasMalfoySlughorn,
      ],
    },
  ],
  'humphrey-belcher': [
    {
      ...NOT_SHOWN,
      chapter: 142,
      value: [links.humphreyBelcherDumbledore, links.humphreyBelcherHarry],
    },
  ],
  'auntie-muriel': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [links.auntieMurielRon, links.auntieMurielGinny],
    },
  ],
  'gawain-robards': [
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [links.gawainRobardsScrimgeour, links.gawainRobardsHarry],
    },
  ],
  'wilkie-twycross': [
    {
      ...NOT_SHOWN,
      chapter: 150,
      value: [
        links.wilkieTwycrossHarry,
        links.wilkieTwycrossHermione,
        links.wilkieTwycrossRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [
        links.wilkieTwycrossHermionePraise,
        links.wilkieTwycrossHarry,
        links.wilkieTwycrossRon,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 154,
      value: [
        links.wilkieTwycrossHermionePraise,
        links.wilkieTwycrossRonFails,
        links.wilkieTwycrossHarry,
      ],
    },
  ],
  'octavius-pepper': [
    {
      ...NOT_SHOWN,
      chapter: 153,
      value: [links.octaviusPepperHermione, links.octaviusPepperHarry],
    },
  ],
  'odo': [
    {
      ...NOT_SHOWN,
      chapter: 154,
      film: 6,
      value: [links.odoHagrid, links.odoSlughorn, links.odoHarry],
    },
  ],
  'rosalind-antigone-bungs': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.rosalindAntigoneBungsHermione,
        links.rosalindAntigoneBungsVoldemort,
        links.rosalindAntigoneBungsHarry,
      ],
    },
  ],
  'rupert-brookstanton': [
    {
      ...NOT_SHOWN,
      chapter: 162,
      value: [
        links.rupertBrookstantonHermione,
        links.rupertBrookstantonVoldemort,
        links.rupertBrookstantonHarry,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
