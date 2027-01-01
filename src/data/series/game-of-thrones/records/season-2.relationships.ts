import type { Relationship, Timeline } from '~/data/types'

/**
 * The relationships of the characters season 2 files (#1461), one cast group
 * per child, Essos and Qarth first (#1477). Chapters are the site's absolute
 * ones: A Clash of Kings' chapter N (prologue 0) is 74 + N. An entry without
 * `source` reads in both media; a fact one medium alone tells sits in an
 * entry of its own. A returning season-1 character's stage-2 snapshots stay
 * in `season-1.relationships.ts`. The pages read are in
 * docs/content-provenance/game-of-thrones-relationships.json.
 */
const essos = {
  // Kovarro (show only)
  kovDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Khaleesi', it: 'Khaleesi' },
    summary: {
      en: 'The khaleesi he rides for as a bloodrider. In the Red Waste she sends him east to look for food and shelter.',
      it: 'La khaleesi per cui cavalca come cavaliere di sangue. Nel Deserto Rosso lo manda verso est in cerca di cibo e di un riparo.',
    },
  },
  kovRakharo: {
    character: 'rakharo',
    type: { en: 'Fellow bloodrider', it: 'Altro cavaliere di sangue' },
    summary: {
      en: 'Another of the khaleesi’s bloodriders, sent out to scout in another direction at the same time.',
      it: 'Un altro cavaliere di sangue della khaleesi, mandato in esplorazione nello stesso momento in un’altra direzione.',
    },
  },
  kovRakharoDead: {
    character: 'rakharo',
    type: { en: 'Fellow bloodrider', it: 'Altro cavaliere di sangue' },
    summary: {
      en: 'Another of the khaleesi’s bloodriders, sent out to scout with him. Rakharo’s horse came back carrying only his head.',
      it: 'Un altro cavaliere di sangue della khaleesi, partito in esplorazione con lui. Il cavallo di Rakharo è tornato con la sua sola testa.',
    },
  },
  kovAggo: {
    character: 'aggo',
    type: { en: 'Fellow bloodrider', it: 'Altro cavaliere di sangue' },
    summary: {
      en: 'Another of the khaleesi’s bloodriders, sent out to scout in another direction at the same time.',
      it: 'Un altro cavaliere di sangue della khaleesi, mandato in esplorazione nello stesso momento in un’altra direzione.',
    },
  },
  kovDaenerysStatue: {
    character: 'daenerys-targaryen',
    type: { en: 'Khaleesi', it: 'Khaleesi' },
    summary: {
      en: 'The khaleesi he rides for. He found Qarth for her, and at Xaro’s feast she forbids him to steal from their host.',
      it: 'La khaleesi per cui cavalca. Ha trovato Qarth per lei, e alla festa di Xaro lei gli vieta di derubare il loro ospite.',
    },
  },
  kovMalakho: {
    character: 'malakho',
    type: { en: 'Fellow warrior', it: 'Compagno d’armi' },
    summary: {
      en: 'A Dothraki of the khalasar. At the feast they work out how to carry off a golden statue.',
      it: 'Un dothraki del khalasar. Alla festa ragionano insieme su come portarsi via una statua d’oro.',
    },
  },
  kovXaro: {
    character: 'xaro-xhoan-daxos',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The merchant prince who let the khalasar into Qarth and keeps them in his house. Kovarro eyes his treasures.',
      it: 'Il principe mercante che ha fatto entrare il khalasar a Qarth e lo ospita nella sua casa. Kovarro ne adocchia i tesori.',
    },
  },
  kovDaenerysHouse: {
    character: 'daenerys-targaryen',
    type: { en: 'Khaleesi', it: 'Khaleesi' },
    summary: {
      en: 'The khaleesi he guards. He goes with her to the House of the Undying, and stands by her when she punishes Xaro.',
      it: 'La khaleesi che protegge. La accompagna alla Casa degli Eterni, e le resta accanto quando punisce Xaro.',
    },
  },
  kovDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Late khaleesi', it: 'Khaleesi defunta' },
    summary: {
      en: 'The khaleesi he guarded. He goes with her to the House of the Undying, and stands by her when she punishes Xaro.',
      it: 'La khaleesi che proteggeva. La accompagna alla Casa degli Eterni, e le resta accanto quando punisce Xaro.',
    },
  },
  kovXaroVault: {
    character: 'xaro-xhoan-daxos',
    type: { en: 'Traitor', it: 'Traditore' },
    summary: {
      en: 'The merchant prince who had the khaleesi’s dragons stolen. She has him locked in his own empty vault, and the khalasar takes his gold.',
      it: 'Il principe mercante che ha fatto rubare i draghi della khaleesi. Lei lo fa chiudere nella sua camera blindata vuota, e il khalasar si prende il suo oro.',
    },
  },
  kovJorah: {
    character: 'jorah-mormont',
    type: { en: 'Exiled knight', it: 'Cavaliere in esilio' },
    summary: {
      en: 'The khaleesi’s knight. Both of them go with her to the House of the Undying.',
      it: 'Il cavaliere della khaleesi. Entrambi la accompagnano alla Casa degli Eterni.',
    },
  },

  // Malakho (show only)
  malDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Khaleesi', it: 'Khaleesi' },
    summary: {
      en: 'The khaleesi he follows to Qarth. She forbids him and Kovarro to steal from their host.',
      it: 'La khaleesi che ha seguito fino a Qarth. Vieta a lui e a Kovarro di derubare il loro ospite.',
    },
  },
  malKovarro: {
    character: 'kovarro',
    type: { en: 'Bloodrider', it: 'Cavaliere di sangue' },
    summary: {
      en: 'One of the khaleesi’s bloodriders. At the feast they talk of stealing a golden statue; Malakho says it is too heavy.',
      it: 'Uno dei cavalieri di sangue della khaleesi. Alla festa parlano di rubare una statua d’oro; secondo Malakho è troppo pesante.',
    },
  },
  malXaro: {
    character: 'xaro-xhoan-daxos',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The merchant prince who keeps the khalasar in his house, and owns the statue.',
      it: 'Il principe mercante che ospita il khalasar nella sua casa, e a cui appartiene la statua.',
    },
  },
  malDaenerysVault: {
    character: 'daenerys-targaryen',
    type: { en: 'Khaleesi', it: 'Khaleesi' },
    summary: {
      en: 'The khaleesi he guards. When she learns Xaro betrayed her, she has him locked in his vault.',
      it: 'La khaleesi che protegge. Quando scopre che Xaro l’ha tradita, lo fa chiudere nella sua camera blindata.',
    },
  },
  malDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Late khaleesi', it: 'Khaleesi defunta' },
    summary: {
      en: 'The khaleesi he guarded. When she learns Xaro betrayed her, she has him locked in his vault.',
      it: 'La khaleesi che proteggeva. Quando scopre che Xaro l’ha tradita, lo fa chiudere nella sua camera blindata.',
    },
  },
  malXaroVault: {
    character: 'xaro-xhoan-daxos',
    type: { en: 'Traitor', it: 'Traditore' },
    summary: {
      en: 'The merchant prince who betrayed the khaleesi. Malakho forces him into his own empty vault.',
      it: 'Il principe mercante che ha tradito la khaleesi. Malakho lo spinge dentro la sua camera blindata vuota.',
    },
  },

  // Xaro Xhoan Daxos
  xarDaenerysEpisode: {
    character: 'daenerys-targaryen',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The queen he vouched for so Qarth would let her in. He hosts her, and offers her his fortune if she marries him.',
      it: 'La regina per cui si è fatto garante perché Qarth la lasciasse entrare. La ospita, e le offre la sua fortuna se lo sposerà.',
    },
  },
  xarJorahEpisode: {
    character: 'jorah-mormont',
    type: { en: 'Her adviser', it: 'Il suo consigliere' },
    summary: {
      en: 'Daenerys’s knight, who tells her not to accept Xaro’s money.',
      it: 'Il cavaliere di Daenerys, che le consiglia di non accettare il denaro di Xaro.',
    },
  },
  xarKovarro: {
    character: 'kovarro',
    type: { en: 'Guest’s bloodrider', it: 'Cavaliere di sangue dell’ospite' },
    summary: {
      en: 'One of Daenerys’s bloodriders. At the feast he talks of stealing Xaro’s golden statue.',
      it: 'Uno dei cavalieri di sangue di Daenerys. Alla festa parla di rubare la statua d’oro di Xaro.',
    },
  },
  xarDaenerysCoup: {
    character: 'daenerys-targaryen',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The queen he swore to protect. Her dragons are stolen from his house, and he takes the crown of Qarth with the thief’s help.',
      it: 'La regina che aveva giurato di proteggere. I suoi draghi vengono rubati dalla sua casa, e lui prende la corona di Qarth con l’aiuto del ladro.',
    },
  },
  xarDaenerysVault: {
    character: 'daenerys-targaryen',
    type: { en: 'Guest he betrayed', it: 'Ospite tradita' },
    summary: {
      en: 'The queen whose dragons he had stolen. She takes his key, finds his vault empty, and has him locked inside it.',
      it: 'La regina a cui ha fatto rubare i draghi. Lei gli prende la chiave, trova vuota la sua camera blindata e ce lo fa chiudere dentro.',
    },
  },
  xarDoreah: {
    character: 'doreah',
    type: { en: 'Accomplice', it: 'Complice' },
    summary: {
      en: 'Daenerys’s handmaiden, who betrayed her to him. She is found in his bed and locked in the vault with him.',
      it: 'L’ancella di Daenerys, che l’ha tradita per lui. Viene trovata nel suo letto e chiusa con lui nella camera blindata.',
    },
  },
  xarJorahVault: {
    character: 'jorah-mormont',
    type: { en: 'Her adviser', it: 'Il suo consigliere' },
    summary: {
      en: 'Daenerys’s knight. He has the Dothraki seize Xaro’s gold and jewels.',
      it: 'Il cavaliere di Daenerys. Fa prendere ai dothraki l’oro e i gioielli di Xaro.',
    },
  },
  xarMalakho: {
    character: 'malakho',
    type: { en: 'Guest’s warrior', it: 'Guerriero dell’ospite' },
    summary: {
      en: 'One of Daenerys’s Dothraki. He forces Xaro into the empty vault.',
      it: 'Uno dei dothraki di Daenerys. Spinge Xaro dentro la camera blindata vuota.',
    },
  },
  xarDaenerysChapter: {
    character: 'daenerys-targaryen',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The queen he hosts in his palace. He asks her to marry him, she refuses, and he says he has no warships to give her.',
      it: 'La regina che ospita nel suo palazzo. Le chiede di sposarlo, lei rifiuta, e lui dice di non avere navi da guerra da darle.',
    },
  },
  xarPyatPree: {
    character: 'pyat-pree',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The warlock who came with him to find Daenerys. Xaro warns her that warlocks are not to be trusted.',
      it: 'Lo stregone venuto con lui a cercare Daenerys. Xaro la avverte che degli stregoni non ci si può fidare.',
    },
  },
  xarQuaithe: {
    character: 'quaithe',
    type: { en: 'Fellow seeker', it: 'Compagna di viaggio' },
    summary: {
      en: 'The masked woman who came with him to find Daenerys. When she tells Daenerys to go to Asshai, Xaro joins the bloodriders in telling her not to trust her.',
      it: 'La donna mascherata venuta con lui a cercare Daenerys. Quando dice a Daenerys di andare ad Asshai, Xaro si unisce ai cavalieri di sangue nel dirle di non fidarsi.',
    },
  },
  xarJorahChapter: {
    character: 'jorah-mormont',
    type: { en: 'Her adviser', it: 'Il suo consigliere' },
    summary: {
      en: 'Daenerys’s knight. He tells her Xaro means to win one of her dragons through the marriage.',
      it: 'Il cavaliere di Daenerys. Le dice che Xaro vuole ottenere uno dei suoi draghi con il matrimonio.',
    },
  },
  xarDaenerysShips: {
    character: 'daenerys-targaryen',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The queen he hosts. He warns her the warlocks are coming for her and asks again to marry her; he offers ten ships for one of her dragons.',
      it: 'La regina che ospita. La avverte che gli stregoni stanno radunando il loro potere contro di lei e le chiede ancora di sposarlo; le offre dieci navi in cambio di uno dei suoi draghi.',
    },
  },

  // Pyat Pree (books only)
  pyaDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he seeks', it: 'Regina che cerca' },
    summary: {
      en: 'The mother of dragons he crossed the Red Waste to find. He urges her to come to the House of the Undying, and Jorah tells her to ask him for help.',
      it: 'La madre dei draghi che ha attraversato il Deserto Rosso per trovare. La invita alla Casa degli Eterni, e Jorah le consiglia di chiedere aiuto a lui.',
    },
  },
  pyaXaro: {
    character: 'xaro-xhoan-daxos',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The merchant prince who came with him to find Daenerys. The two bicker in front of her, and Xaro tells her not to trust warlocks.',
      it: 'Il principe mercante venuto con lui a cercare Daenerys. I due litigano davanti a lei, e Xaro le dice di non fidarsi degli stregoni.',
    },
  },
  pyaQuaithe: {
    character: 'quaithe',
    type: { en: 'Fellow seeker', it: 'Compagna di viaggio' },
    summary: {
      en: 'The masked woman of the Shadow who came with him to find Daenerys.',
      it: 'La donna mascherata dell’Ombra venuta con lui a cercare Daenerys.',
    },
  },
  pyaDaenerysHouse: {
    character: 'daenerys-targaryen',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The queen he led into the House of the Undying. She comes out alive, with the house burning, and he goes at her with a dagger.',
      it: 'La regina che ha condotto nella Casa degli Eterni. Ne esce viva, con la casa in fiamme, e lui la aggredisce con un pugnale.',
    },
  },
  pyaJhogo: {
    character: 'jhogo',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'One of Daenerys’s bloodriders. He knocks Pyat Pree’s knife aside with his whip.',
      it: 'Uno dei cavalieri di sangue di Daenerys. Con la frusta fa volare via il pugnale di Pyat Pree.',
    },
  },
  pyaRakharo: {
    character: 'rakharo',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'One of Daenerys’s bloodriders. He knocks Pyat Pree to the ground.',
      it: 'Uno dei cavalieri di sangue di Daenerys. Butta a terra Pyat Pree con uno schiaffo.',
    },
  },
  pyaDrogon: {
    character: 'drogon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Daenerys’s black dragon. He goes for the warlock and gives her bloodriders their chance.',
      it: 'Il drago nero di Daenerys. Si avventa sullo stregone e dà ai cavalieri di sangue il tempo di intervenire.',
    },
  },

  // Quaithe (books only)
  quaDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother of dragons', it: 'Madre dei draghi' },
    summary: {
      en: 'The queen she has crossed the Red Waste to find, because she was seeking dragons.',
      it: 'La regina che ha raggiunto attraversando il Deserto Rosso, perché cercava i draghi.',
    },
  },
  quaJhogo: {
    character: 'jhogo',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'Daenerys’s bloodrider, who brings her and two other strangers from Qarth back to the ruined city.',
      it: 'Il cavaliere di sangue di Daenerys, che porta lei e altri due stranieri di Qarth nella città in rovina.',
    },
  },
  quaDaenerysWarning: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother of dragons', it: 'Madre dei draghi' },
    summary: {
      en: 'The queen she came to find. Quaithe warns her to beware of everyone, because they all want her dragons.',
      it: 'La regina che è venuta a cercare. Quaithe la avverte di guardarsi da tutti, perché tutti vogliono i suoi draghi.',
    },
  },
  quaJorah: {
    character: 'jorah-mormont',
    type: { en: 'Her knight', it: 'Il suo cavaliere' },
    summary: {
      en: 'Daenerys’s knight. He says Quaithe’s warning is right, but he does not trust her.',
      it: 'Il cavaliere di Daenerys. Dice che l’avvertimento di Quaithe è giusto, ma di lei non si fida.',
    },
  },
  quaDaenerysAsshai: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother of dragons', it: 'Madre dei draghi' },
    summary: {
      en: 'The queen she came to find. In the market she tells her to leave Qarth soon, or she will never be allowed to leave, and to seek the truth in Asshai.',
      it: 'La regina che è venuta a cercare. Al mercato le dice di lasciare presto Qarth, o non le sarà più permesso di andarsene, e di cercare la verità ad Asshai.',
    },
  },
  quaJhogoWary: {
    character: 'jhogo',
    type: { en: 'Wary bloodrider', it: 'Cavaliere di sangue diffidente' },
    summary: {
      en: 'Daenerys’s bloodrider, who brought her from the Red Waste. He calls the firemage’s fire a trick, and with the others he tells Daenerys not to trust her.',
      it: 'Il cavaliere di sangue di Daenerys, che l’ha portata dal Deserto Rosso. Chiama un trucco il fuoco del mago, e con gli altri dice a Daenerys di non fidarsi di lei.',
    },
  },
  quaXaro: {
    character: 'xaro-xhoan-daxos',
    type: { en: 'Fellow seeker', it: 'Compagno di viaggio' },
    summary: {
      en: 'The merchant prince who came with her to find Daenerys. He too tells Daenerys not to trust her.',
      it: 'Il principe mercante venuto con lei a cercare Daenerys. Anche lui dice a Daenerys di non fidarsi di lei.',
    },
  },
  quaPyatPree: {
    character: 'pyat-pree',
    type: { en: 'Fellow seeker', it: 'Compagno di viaggio' },
    summary: {
      en: 'The warlock who came with her to find Daenerys.',
      it: 'Lo stregone venuto con lei a cercare Daenerys.',
    },
  },

  // The dragons (books only in this stage: the show names them later)
  drgDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who hatched him in Drogo’s pyre. She names him for her husband, and lets him ride on her shoulder.',
      it: 'La madre dei draghi, che lo ha fatto schiudere nella pira di Drogo. Gli dà il nome del marito, e lo lascia viaggiare sulla sua spalla.',
    },
  },
  drgAggo: {
    character: 'aggo',
    type: { en: 'Bloodrider', it: 'Cavaliere di sangue' },
    summary: {
      en: 'One of Daenerys’s bloodriders. He says the black dragon is Balerion reborn.',
      it: 'Uno dei cavalieri di sangue di Daenerys. Dice che il drago nero è Balerion rinato.',
    },
  },
  drgRhaegal: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green and bronze dragon, hatched in the same pyre.',
      it: 'Il drago verde e bronzo, nato nella stessa pira.',
    },
  },
  drgViserion: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream and gold dragon, hatched in the same pyre.',
      it: 'Il drago color crema e oro, nato nella stessa pira.',
    },
  },
  drgDrogo: {
    character: 'drogo',
    type: { en: 'Namesake', it: 'Il suo omonimo' },
    summary: {
      en: 'Daenerys’s dead husband, the khal. She names the black dragon after him.',
      it: 'Il marito morto di Daenerys, il khal. Lei dà il suo nome al drago nero.',
    },
  },
  drgDaenerysHouse: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. He goes with her into the House of the Undying, and when the Undying try to consume her, he tears their heart apart.',
      it: 'La madre dei draghi. Entra con lei nella Casa degli Eterni, e quando gli Eterni tentano di divorarla, ne fa a pezzi il cuore.',
    },
  },
  drgPyatPree: {
    character: 'pyat-pree',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The warlock who attacks Daenerys with a dagger outside the burning house. Drogon flies at him.',
      it: 'Lo stregone che aggredisce Daenerys con un pugnale fuori dalla casa in fiamme. Drogon gli si avventa contro.',
    },
  },
  rhgDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who hatched him in Drogo’s pyre. In the Red Waste she names him for her brother Rhaegar.',
      it: 'La madre dei draghi, che lo ha fatto schiudere nella pira di Drogo. Nel Deserto Rosso gli dà il nome di suo fratello Rhaegar.',
    },
  },
  rhgDrogon: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black and red dragon, hatched in the same pyre.',
      it: 'Il drago nero e rosso, nato nella stessa pira.',
    },
  },
  rhgViserion: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream and gold dragon, hatched in the same pyre.',
      it: 'Il drago color crema e oro, nato nella stessa pira.',
    },
  },
  visDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who hatched him in Drogo’s pyre. In the Red Waste she names him for her brother Viserys.',
      it: 'La madre dei draghi, che lo ha fatto schiudere nella pira di Drogo. Nel Deserto Rosso gli dà il nome di suo fratello Viserys.',
    },
  },
  visDrogon: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black and red dragon, hatched in the same pyre.',
      it: 'Il drago nero e rosso, nato nella stessa pira.',
    },
  },
  visRhaegal: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green and bronze dragon, hatched in the same pyre.',
      it: 'Il drago verde e bronzo, nato nella stessa pira.',
    },
  },
  visViserys: {
    character: 'viserys-targaryen',
    type: { en: 'Namesake', it: 'Il suo omonimo' },
    summary: {
      en: 'Daenerys’s dead brother. She names the cream and gold dragon after him.',
      it: 'Il fratello morto di Daenerys. Lei dà il suo nome al drago color crema e oro.',
    },
  },

  // Strong Belwas and Arstan Whitebeard (books only)
  belDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he is sent for', it: 'Regina da riportare' },
    summary: {
      en: 'The queen Illyrio sent him to bring back to Pentos. At the port of Qarth he and his squire save her from an assassin.',
      it: 'La regina che Illyrio lo ha mandato a riportare a Pentos. Al porto di Qarth lui e il suo scudiero la salvano da un assassino.',
    },
  },
  belArstan: {
    character: 'arstan-whitebeard',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'The old man who serves as his squire. He knocks the deadly box out of Daenerys’s hands.',
      it: 'Il vecchio che gli fa da scudiero. Fa cadere dalle mani di Daenerys la scatola mortale.',
    },
  },
  belIllyrio: {
    character: 'illyrio-mopatis',
    type: { en: 'Patron', it: 'Mandante' },
    summary: {
      en: 'The magister of Pentos who sent him to Qarth to bring Daenerys and her dragons back.',
      it: 'Il magistro di Pentos che lo ha mandato a Qarth a riportare indietro Daenerys e i suoi draghi.',
    },
  },
  belJorah: {
    character: 'jorah-mormont',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'Daenerys’s knight, who saw him and the old man following her through the port.',
      it: 'Il cavaliere di Daenerys, che si è accorto che lui e il vecchio la seguivano per il porto.',
    },
  },
  arsDaenerys: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he is sent for', it: 'Regina da riportare' },
    summary: {
      en: 'The queen Illyrio sent him to bring back to Pentos. At the port of Qarth he knocks a box with a manticore out of her hands.',
      it: 'La regina che Illyrio lo ha mandato a riportare a Pentos. Al porto di Qarth le fa cadere dalle mani una scatola con dentro una manticora.',
    },
  },
  arsBelwas: {
    character: 'strong-belwas',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'The eunuch pit fighter he serves as squire.',
      it: 'L’eunuco, combattente delle arene, di cui è lo scudiero.',
    },
  },
  arsIllyrio: {
    character: 'illyrio-mopatis',
    type: { en: 'Patron', it: 'Mandante' },
    summary: {
      en: 'The magister of Pentos who sent him and Belwas to Qarth.',
      it: 'Il magistro di Pentos che ha mandato lui e Belwas a Qarth.',
    },
  },
  arsJorah: {
    character: 'jorah-mormont',
    type: { en: 'Queen’s knight', it: 'Cavaliere della regina' },
    summary: {
      en: 'Daenerys’s knight, who saw him following her through the port with his staff.',
      it: 'Il cavaliere di Daenerys, che lo ha visto seguirla per il porto con il suo bastone.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The King's Landing and Blackwater cast (#1479). The returning season-1
 * characters' stage-2 cards are in `season-1.relationships.ts`.
 */
const kingsLanding = {
  // Daisy (show only)
  daiRos: {
    character: 'ros',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'The girl who shows her round Littlefinger’s brothel on her first day and tells her how things are done there.',
      it: 'La ragazza che il primo giorno le mostra il bordello di Ditocorto e le spiega come si lavora lì.',
    },
  },
  daiPycelle: {
    character: 'pycelle',
    type: { en: 'Client', it: 'Cliente' },
    summary: {
      en: 'The Grand Maester, in her bed when Tyrion’s men burst in and arrest him.',
      it: 'Il gran maestro, nel suo letto quando gli uomini di Tyrion irrompono e lo arrestano.',
    },
  },
  daiTyrionPays: {
    character: 'tyrion-lannister',
    type: { en: 'Her payer', it: 'Chi la paga' },
    summary: {
      en: 'The Hand of the King, who has Pycelle arrested in her room and pays her for the trouble.',
      it: 'Il Primo Cavaliere del re, che fa arrestare Pycelle nella sua stanza e la ripaga del disturbo.',
    },
  },
  daiJoffrey: {
    character: 'joffrey-baratheon',
    type: { en: 'King she is sent to', it: 'Re da cui è mandata' },
    summary: {
      en: 'The king she and Ros are hired out to as a gift. He makes Ros beat her, hard enough to make her scream.',
      it: 'Il re da cui lei e Ros vengono mandate in dono. Costringe Ros a picchiarla, tanto forte da farla urlare.',
    },
  },
  daiRosBeats: {
    character: 'ros',
    type: { en: 'Fellow prostitute', it: 'Collega' },
    summary: {
      en: 'The woman Joffrey forces to hit her, and who then has to take her to Tyrion to show him what the king has done.',
      it: 'La donna che Joffrey costringe a colpirla, e che poi deve portarla da Tyrion a mostrargli che cosa ha fatto il re.',
    },
  },
  daiTyrionSent: {
    character: 'tyrion-lannister',
    type: { en: 'Her payer', it: 'Chi la paga' },
    summary: {
      en: 'The Hand of the King, who hired her and Ros out to the king. Joffrey wants him to see what was done to her.',
      it: 'Il Primo Cavaliere del re, che l’ha mandata con Ros dal re. Joffrey vuole che veda che cosa le ha fatto.',
    },
  },
  // Tywin takes over as Hand in "Valar Morghulis" (20) (#2718).
  daiTyrion20: {
    character: 'tyrion-lannister',
    type: { en: 'Her payer', it: 'Chi la paga' },
    summary: {
      en: 'Tyrion, then Hand of the King, who hired her and Ros out to the king. Joffrey wanted him to see what was done to her.',
      it: 'Tyrion, allora Primo Cavaliere del re, che l’ha mandata con Ros dal re. Joffrey voleva che Tyrion vedesse che cosa le aveva fatto.',
    },
  },

  // Jacelyn Bywater (books only)
  jacTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere' },
    summary: {
      en: 'The Hand, who names him commander of the City Watch the moment Janos Slynt is led away.',
      it: 'Il Primo Cavaliere, che lo nomina comandante della Guardia cittadina nel momento in cui Janos Slynt viene portato via.',
    },
  },
  jacJanos: {
    character: 'janos-slynt',
    type: { en: 'Predecessor', it: 'Predecessore' },
    summary: {
      en: 'The commander he replaces. They meet at the door as Janos is taken off to the Wall.',
      it: 'Il comandante che sostituisce. Si incontrano sulla porta mentre Janos viene portato verso la Barriera.',
    },
  },
  jacVarys: {
    character: 'varys',
    type: { en: 'Backer', it: 'Garante' },
    summary: {
      en: 'The master of whispers, who speaks well of him to Tyrion as a man the City Watch will follow.',
      it: 'Il maestro dei sussurri, che parla bene di lui a Tyrion come di un uomo che la Guardia cittadina seguirà.',
    },
  },
  jacTyrionTrust: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere' },
    summary: {
      en: 'The Hand he serves. Jacelyn sends for him when Cleos Frey arrives with peace terms, and his men overtake the party taking Tommen out of the city.',
      it: 'Il Primo Cavaliere che serve. Jacelyn lo manda a chiamare quando arriva Cleos Frey con le condizioni di pace, e i suoi uomini raggiungono il gruppo che porta Tommen fuori città.',
    },
  },
  jacBoros: {
    character: 'boros-blount',
    type: { en: 'Kingsguard knight', it: 'Cavaliere della Guardia reale' },
    summary: {
      en: 'The knight escorting Tommen out of the city. He gives the boy up at once when Jacelyn’s men catch up, and loses his white cloak for it.',
      it: 'Il cavaliere che scorta Tommen fuori città. Lo consegna subito quando gli uomini di Jacelyn lo raggiungono, e per questo perde il mantello bianco.',
    },
  },
  jacTommen: {
    character: 'tommen-baratheon',
    type: { en: 'Prince', it: 'Principe' },
    summary: {
      en: 'The younger prince, whom the queen sent to Rosby to hide. On Tyrion’s orders Jacelyn’s men seize the party and keep him safe there.',
      it: 'Il principe più giovane, che la regina aveva mandato a nascondere a Rosby. Per ordine di Tyrion gli uomini di Jacelyn prendono il gruppo e lo tengono al sicuro lì.',
    },
  },
  // Older stale cards (#2720): the books’ card from jacTommen.
  jacTommen216: {
    character: 'tommen-baratheon',
    type: { en: 'Former prince', it: 'Ex principe' },
    summary: {
      en: 'Tommen, then the younger prince, whom the queen sent to Rosby to hide. On Tyrion’s orders Jacelyn’s men seized the party and kept Tommen safe there.',
      it: 'Tommen, allora il principe più giovane, che la regina aveva mandato a nascondere a Rosby. Per ordine di Tyrion gli uomini di Jacelyn hanno preso il gruppo e hanno tenuto Tommen al sicuro lì.',
    },
  },

  // Hallyne (books only)
  halTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere' },
    summary: {
      en: 'The Hand, who comes down to the guild’s vaults to see the wildfire. Hallyne counts the jars for him and promises ten thousand.',
      it: 'Il Primo Cavaliere, che scende nelle cantine della gilda a vedere l’altofuoco. Hallyne gli conta le giare e gliene promette diecimila.',
    },
  },
  halJoffrey: {
    character: 'joffrey-baratheon',
    type: { en: 'King he hopes to feast', it: 'Re che spera di ospitare' },
    summary: {
      en: 'The king the guild would like to receive. Tyrion puts the feast off, and Hallyne offers a show of the guild’s secrets at the Red Keep instead.',
      it: 'Il re che la gilda vorrebbe ospitare. Tyrion rimanda il banchetto, e Hallyne propone allora una dimostrazione dei segreti della gilda alla Fortezza Rossa.',
    },
  },
  halTyrionWounded: {
    character: 'tyrion-lannister',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'The former Hand, whose plan burned Stannis’s fleet with the guild’s wildfire. Tyrion lies wounded and misses the court of rewards.',
      it: 'L’ex Primo Cavaliere, il cui piano ha bruciato la flotta di Stannis con l’altofuoco della gilda. Tyrion è ferito e non va alla cerimonia delle ricompense.',
    },
  },
  halJoffreyLord: {
    character: 'joffrey-baratheon',
    type: { en: 'King who ennobles him', it: 'Re che lo nomina lord' },
    summary: {
      en: 'The king, who names him a lord for the wildfire at the court of rewards, though he gets no lands.',
      it: 'Il re, che alla cerimonia delle ricompense lo nomina lord per l’altofuoco, anche se non riceve terre.',
    },
  },

  // Lollys Stokeworth (books only)
  lolShae: {
    character: 'shae',
    type: { en: 'Maidservant to be', it: 'Futura cameriera' },
    summary: {
      en: 'The girl Varys proposes as her maidservant. She is Tyrion’s secret, and the post gives her a way into the Tower of the Hand.',
      it: 'La ragazza che Varys propone come sua cameriera. È la segreta di Tyrion, e il posto le apre una via verso la Torre del Primo Cavaliere.',
    },
  },
  lolTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Match her mother wants', it: 'Marito voluto dalla madre' },
    summary: {
      en: 'The Hand of the King. Her mother, Lady Tanda, wants him for a husband for her and keeps inviting him to supper.',
      it: 'Il Primo Cavaliere del re. Sua madre, lady Tanda, lo vorrebbe come marito per lei e continua a invitarlo a cena.',
    },
  },

  // Osmund Kettleblack (books only)
  osmCersei: {
    character: 'cersei-lannister',
    type: { en: 'Queen who raises him', it: 'Regina che lo promuove' },
    summary: {
      en: 'The queen regent, who picks him for the Kingsguard in Boros Blount’s place.',
      it: 'La regina reggente, che lo sceglie per la Guardia reale al posto di Boros Blount.',
    },
  },
  osmJoffrey: {
    character: 'joffrey-baratheon',
    type: { en: 'King he serves', it: 'Re che serve' },
    summary: {
      en: 'The king, who gives him his white cloak in the royal sept.',
      it: 'Il re, che gli consegna il mantello bianco nel tempio reale.',
    },
  },
  osmBalon: {
    character: 'balon-swann',
    type: { en: 'New Kingsguard', it: 'Nuovo compagno della Guardia reale' },
    summary: {
      en: 'Named to the Kingsguard on the same day, in Preston Greenfield’s place.',
      it: 'Nominato nella Guardia reale lo stesso giorno, al posto di Preston Greenfield.',
    },
  },
  osmBoros: {
    character: 'boros-blount',
    type: { en: 'Knight he replaces', it: 'Cavaliere che sostituisce' },
    summary: {
      en: 'The Kingsguard knight stripped of his white cloak for giving up Tommen, whose place he takes.',
      it: 'Il cavaliere della Guardia reale spogliato del mantello bianco per aver consegnato Tommen, di cui prende il posto.',
    },
  },
  osmTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Hand who distrusts him', it: 'Primo Cavaliere che diffida' },
    summary: {
      en: 'The Hand, who does not approve of the queen’s choice of him.',
      it: 'Il Primo Cavaliere, che non approva la scelta della regina.',
    },
  },
  osmTyrionOrder: {
    character: 'tyrion-lannister',
    type: { en: 'Hand who gives orders', it: 'Primo Cavaliere che dà ordini' },
    summary: {
      en: 'The Hand, who tells the Kingsguard to keep Joffrey safe at all costs, but also among the defenders on the walls.',
      it: 'Il Primo Cavaliere, che ordina alla Guardia reale di tenere Joffrey al sicuro a ogni costo, ma anche tra i difensori sulle mura.',
    },
  },
  osmJoffreyGuard: {
    character: 'joffrey-baratheon',
    type: { en: 'King he guards', it: 'Re che protegge' },
    summary: {
      en: 'The king he is to keep alive while the fleet attacks, and to keep fighting at the walls.',
      it: 'Il re che deve tenere in vita mentre la flotta attacca, e che deve restare a combattere sulle mura.',
    },
  },

  // Alayaya (books only)
  alaCersei: {
    character: 'cersei-lannister',
    type: { en: 'Queen who seizes her', it: 'Regina che la fa prendere' },
    summary: {
      en: 'The queen, who has her beaten and brought before Tyrion, taking her for his lover.',
      it: 'La regina, che la fa picchiare e portare davanti a Tyrion, credendola la sua amante.',
    },
  },
  alaTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Client', it: 'Cliente' },
    summary: {
      en: 'The Hand of the King, who comes to her at Chataya’s brothel and then slips away down a hidden shaft. She keeps his secret when the queen has her seized.',
      it: 'Il Primo Cavaliere del re, che viene da lei al bordello di Chataya e poi sparisce lungo un cunicolo nascosto. Lei non lo tradisce quando la regina la fa prendere.',
    },
  },

  // Garlan Tyrell (books only)
  garJoffrey: {
    character: 'joffrey-baratheon',
    type: { en: 'King he petitions', it: 'Re a cui si rivolge' },
    summary: {
      en: 'The king, at the court of rewards. Garlan asks him to wed his sister Margaery.',
      it: 'Il re, alla cerimonia delle ricompense. Garlan gli chiede di sposare sua sorella Margaery.',
    },
  },
  garMargaery: {
    character: 'margaery-tyrell',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, whom he asks the king to marry.',
      it: 'Sua sorella, che chiede al re di sposare.',
    },
  },
  garLoras: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, named to the Kingsguard the same day.',
      it: 'Suo fratello, nominato quello stesso giorno nella Guardia reale.',
    },
  },
  garMace: {
    character: 'mace-tyrell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who joins the small council the same day.',
      it: 'Suo padre, che quello stesso giorno entra nel Concilio ristretto.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Wall and beyond (#1483): the great ranging, Craster's Keep, the Fist of
 * the First Men and Qhorin Halfhand's party. The season-1 cast's own stage-2
 * cards are in `season-1.relationships.ts`.
 */
const wall = {
  // Thoren Smallwood (books only)
  thoJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, who is leading the ranging himself. Thoren argues that his place is at Castle Black, and Jeor sends him away.',
      it: 'Il lord comandante, che guida di persona la spedizione. Thoren sostiene che il suo posto sia a Castello Nero, e Jeor lo congeda.',
    },
  },
  thoBenjen: {
    character: 'benjen-stark',
    type: { en: 'Missing ranger', it: 'Ranger scomparso' },
    summary: {
      en: 'The First Ranger, missing beyond the Wall. Jeor tells Thoren that Benjen keeps the post until his death is confirmed.',
      it: 'Il Primo Ranger, scomparso oltre la Barriera. Jeor ricorda a Thoren che Benjen conserva l’incarico finché la sua morte non è confermata.',
    },
  },
  thoJeorScouts: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, who agrees to send out scouts from the Fist. Thoren is to lead a party along the Milkwater.',
      it: 'Il lord comandante, che accetta di mandare esploratori dal Pugno. Thoren guiderà un gruppo lungo il Fiumelatte.',
    },
  },
  thoQhorin: {
    character: 'qhorin-halfhand',
    type: {
      en: 'Ranger of the Shadow Tower',
      it: 'Ranger della Torre delle Ombre',
    },
    summary: {
      en: 'The ranger who arrives with a hundred men. He advises sending scouts into the mountains, and will lead a party into the pass himself.',
      it: 'Il ranger arrivato con cento uomini. Consiglia di mandare esploratori sulle montagne, e guiderà lui stesso un gruppo nel passo.',
    },
  },
  thoJarman: {
    character: 'jarman-buckwell',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who leads the scouts. He is to take four men up into the mountains while Thoren probes the Milkwater.',
      it: 'Il ranger a capo degli esploratori. Salirà sulle montagne con quattro uomini mentre Thoren esplora il Fiumelatte.',
    },
  },

  // Jarman Buckwell (books only)
  jarJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, who has Jarman’s scouts ride out first from Whitetree.',
      it: 'Il lord comandante, che da Whitetree manda avanti per primi gli esploratori di Jarman.',
    },
  },
  jarThoren: {
    character: 'thoren-smallwood',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who leads the vanguard. When Thoren says there were wildlings at Whitetree a year ago, Jarman answers that much can change in a year.',
      it: 'Il ranger a capo dell’avanguardia. Quando Thoren dice che un anno fa a Whitetree c’erano dei bruti, Jarman risponde che in un anno può cambiare molto.',
    },
  },
  jarCraster: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the holdfast. Jarman asks him about Mance Rayder, and Craster says the free folk have no need of kings.',
      it: 'Il padrone del fortino. Jarman gli chiede di Mance Rayder, e Craster risponde che i bruti non hanno bisogno di re.',
    },
  },
  jarJon: {
    character: 'jon-snow',
    type: {
      en: 'Lord Commander’s steward',
      it: 'Attendente del lord comandante',
    },
    summary: {
      en: 'The young steward. At Craster’s Keep Jarman tells him to keep a good edge on his sword, since he will need it soon.',
      it: 'Il giovane attendente. Alla Fortezza di Craster Jarman gli dice di tenere bene affilata la spada, perché gli servirà presto.',
    },
  },
  jarJonB177: {
    character: 'jon-snow',
    type: {
      en: 'Former Lord Commander’s steward',
      it: 'Ex attendente del lord comandante',
    },
    summary: {
      en: 'Jon Snow, then the Lord Commander’s steward. At Craster’s Keep Jarman told him to keep a good edge on his sword, since he would need it soon.',
      it: 'Jon Snow, allora attendente del lord comandante. Alla Fortezza di Craster Jarman gli ha detto di tenere bene affilata la spada, perché gli sarebbe servita presto.',
    },
  },

  // Mallador Locke (books only)
  locJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, who puts him in charge of the baggage train.',
      it: 'Il lord comandante, che gli affida le salmerie.',
    },
  },
  locThoren: {
    character: 'thoren-smallwood',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who leads the vanguard. He wears a dead officer’s armour and says there were wildlings at Whitetree a year ago.',
      it: 'Il ranger a capo dell’avanguardia. Indossa l’armatura di un ufficiale morto e dice che un anno fa a Whitetree c’erano dei bruti.',
    },
  },
  locJarman: {
    character: 'jarman-buckwell',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who leads the scouts. When Jarman says much can change in a year, Locke answers that fewer wildlings means fewer worries.',
      it: 'Il ranger a capo degli esploratori. Quando Jarman dice che in un anno può cambiare molto, Locke risponde che meno bruti significano meno preoccupazioni.',
    },
  },

  // Eddison Tollett (the show and the books)
  eddSam: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother on the ranging. At the Fist Edd complains when Sam talks about Gilly, and Sam says nothing about Edd interests him. At the horn blasts Edd runs back without noticing Sam is left behind.',
      it: 'Un confratello della spedizione. Al Pugno Edd si lamenta quando Sam parla di Gilly, e Sam risponde che di Edd non gli interessa niente. Al suono dei corni Edd corre indietro senza accorgersi che Sam è rimasto indietro.',
    },
  },
  eddGrenn: {
    character: 'grenn',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother on the ranging. Edd explains to him why Craster does not like men talking to his daughters, and at the horn blasts they run back to the Fist.',
      it: 'Un confratello della spedizione. Edd gli spiega perché Craster non vuole che si parli con le sue figlie, e al suono dei corni tornano di corsa al Pugno.',
    },
  },
  eddJon: {
    character: 'jon-snow',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother on the ranging. At Craster’s Keep Edd tells him he was born in a place like it, before he fell on hard times.',
      it: 'Un confratello della spedizione. Alla Fortezza di Craster Edd gli dice di essere nato in un posto simile, prima di cadere in disgrazia.',
    },
  },
  eddCraster: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the holdfast. Edd tells the others that Craster marries his daughters, and that he is still there when the other wildlings are gone.',
      it: 'Il padrone del fortino. Edd dice agli altri che Craster sposa le proprie figlie, e che è ancora lì mentre gli altri bruti sono spariti.',
    },
  },
  eddJonBook: {
    character: 'jon-snow',
    type: {
      en: 'Lord Commander’s steward',
      it: 'Attendente del lord comandante',
    },
    summary: {
      en: 'The young steward. At Whitetree they are paired to search the houses, and Edd says he was born in a house like them.',
      it: 'Il giovane attendente. A Whitetree sono in coppia a perquisire le case, e Edd dice di essere nato in una casa come quelle.',
    },
  },
  eddJeorBook: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, who orders the houses searched. Edd jokes that the dead walking is bad enough, and now Jeor wants them talking.',
      it: 'Il lord comandante, che ordina di perquisire le case. Edd scherza dicendo che i morti che camminano sono già troppo, e ora Jeor li vuole anche parlanti.',
    },
  },
  eddJonCraster: {
    character: 'jon-snow',
    type: {
      en: 'Lord Commander’s steward',
      it: 'Attendente del lord comandante',
    },
    summary: {
      en: 'The young steward. Jon brings him Jeor’s orders at Craster’s Keep, and Edd answers that the axe will end up in Jeor’s skull.',
      it: 'Il giovane attendente. Alla Fortezza di Craster Jon gli porta gli ordini di Jeor, ed Edd risponde che l’ascia finirà conficcata nel cranio di Jeor.',
    },
  },
  eddJonCrasterB177: {
    character: 'jon-snow',
    type: {
      en: 'Former Lord Commander’s steward',
      it: 'Ex attendente del lord comandante',
    },
    summary: {
      en: 'Jon Snow, then the Lord Commander’s steward. Jon brought him Jeor’s orders at Craster’s Keep, and Edd answered that the axe would end up in Jeor’s skull.',
      it: 'Jon Snow, allora attendente del lord comandante. Alla Fortezza di Craster Jon gli ha portato gli ordini di Jeor, ed Edd ha risposto che l’ascia sarebbe finita conficcata nel cranio di Jeor.',
    },
  },
  eddCrasterBook: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the holdfast. Edd tells Jon that Craster is no friend: the difference between wildling friends and enemies is that friends bury you in secret graves.',
      it: 'Il padrone del fortino. Edd dice a Jon che Craster non è un amico: tra i bruti amici e nemici, gli amici ti seppelliscono in tombe segrete.',
    },
  },
  eddSamBook: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'The steward who keeps the ravens. Sam repeats to Jon what Edd told him: Craster marries his own daughters.',
      it: 'L’attendente che si occupa dei corvi. Sam ripete a Jon quello che gli ha detto Edd: Craster sposa le proprie figlie.',
    },
  },

  // Craster (the show and the books)
  craJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, whom he mocks for his vow of celibacy. Craster says he has not seen Benjen Stark, and lets the Watch stay if they leave his wives alone.',
      it: 'Il lord comandante, che prende in giro per il voto di castità. Craster dice di non aver visto Benjen Stark, e lascia restare i Guardiani se non toccano le sue mogli.',
    },
  },
  craJon: {
    character: 'jon-snow',
    type: { en: 'Brother of the Watch', it: 'Confratello' },
    summary: {
      en: 'A young brother who answers back when Craster calls them southerners. Craster tells him he is prettier than half his daughters.',
      it: 'Un giovane confratello che risponde a tono quando Craster li chiama gente del sud. Craster gli dice che è più bello di metà delle sue figlie.',
    },
  },
  craBenjen: {
    character: 'benjen-stark',
    type: { en: 'Missing ranger', it: 'Ranger scomparso' },
    summary: {
      en: 'The First Ranger the Watch is looking for. Craster tells Jeor he has not seen him.',
      it: 'Il Primo Ranger che i Guardiani cercano. Craster dice a Jeor di non averlo visto.',
    },
  },
  craGilly: {
    character: 'gilly',
    type: { en: 'Daughter and wife', it: 'Figlia e moglie' },
    summary: {
      en: 'One of his daughters, and one of his wives. He has her tell Jeor how content they are under his protection.',
      it: 'Una delle sue figlie, e una delle sue mogli. Le fa dire a Jeor quanto siano al sicuro sotto la sua protezione.',
    },
  },
  craJonBeaten: {
    character: 'jon-snow',
    type: { en: 'Brother of the Watch', it: 'Confratello' },
    summary: {
      en: 'The young brother who followed him into the woods. Craster knocks him out, beats him and drags him back to the keep.',
      it: 'Il giovane confratello che l’ha seguito nel bosco. Craster lo stende, lo picchia e lo trascina nel fortino.',
    },
  },
  craJeorOut: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander. Craster throws Jon at his feet and orders the Watch out. Jeor has always known what Craster does with his sons, and puts up with it.',
      it: 'Il lord comandante. Craster getta Jon ai suoi piedi e caccia via i Guardiani. Jeor ha sempre saputo che fine fanno i figli maschi di Craster, e lo tollera.',
    },
  },
  craJeorBook: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, who offers wine. Craster refuses an escort back to the Wall, and says any man who lays a hand on his wives loses the hand.',
      it: 'Il lord comandante, che offre del vino. Craster rifiuta una scorta fino alla Barriera, e dice che chi mette le mani sulle sue mogli perde la mano.',
    },
  },
  craJonBook: {
    character: 'jon-snow',
    type: {
      en: 'Lord Commander’s steward',
      it: 'Attendente del lord comandante',
    },
    summary: {
      en: 'The Lord Commander’s steward. At the name Snow, Craster guesses he is a bastard and tells him a man who wants a woman should marry her.',
      it: 'L’attendente del lord comandante. Sentendo il nome Snow, Craster capisce che è un bastardo e gli dice che chi vuole una donna deve sposarla.',
    },
  },
  craGillyBook: {
    character: 'gilly',
    type: { en: 'Daughter and wife', it: 'Figlia e moglie' },
    summary: {
      en: 'One of his daughters, now one of his wives, who is expecting his child. In the morning she tells Jon he gives his sons to the gods.',
      it: 'Una delle sue figlie, ora una delle sue mogli, che aspetta un suo figlio. Al mattino dice a Jon che lui dà i figli maschi agli dèi.',
    },
  },
  craBenjenBook: {
    character: 'benjen-stark',
    type: { en: 'Missing ranger', it: 'Ranger scomparso' },
    summary: {
      en: 'The First Ranger the Watch is looking for. Craster says he has not seen him in three years.',
      it: 'Il Primo Ranger che i Guardiani cercano. Craster dice di non vederlo da tre anni.',
    },
  },
  craJarman: {
    character: 'jarman-buckwell',
    type: { en: 'Ranger', it: 'Ranger' },
    summary: {
      en: 'The ranger who leads the scouts. Jarman asks about Mance Rayder, and Craster says the free folk need no king.',
      it: 'Il ranger a capo degli esploratori. Jarman chiede di Mance Rayder, e Craster risponde che i bruti non hanno bisogno di re.',
    },
  },

  // Gilly (the show and the books)
  gilCraster: {
    character: 'craster',
    type: { en: 'Father and husband', it: 'Padre e marito' },
    summary: {
      en: 'The master of the holdfast. She is afraid of what he will do if her child is a boy, and will not say why.',
      it: 'Il padrone del fortino. Ha paura di quello che farà se suo figlio sarà un maschio, e non dice perché.',
    },
  },
  gilSam: {
    character: 'samwell-tarly',
    type: { en: 'Helper', it: 'Chi l’ha aiutata' },
    summary: {
      en: 'The brother who drives Ghost away from her. He gives her his mother’s thimble and promises to come back for her.',
      it: 'Il confratello che allontana Spettro da lei. Le dà il ditale di sua madre e promette di tornare a prenderla.',
    },
  },
  gilJon: {
    character: 'jon-snow',
    type: { en: 'Brother of the Watch', it: 'Confratello' },
    summary: {
      en: 'The ranger Sam brings her to. He will not take her along, because the Lord Commander has forbidden the Watch to touch Craster’s wives.',
      it: 'Il ranger da cui la porta Sam. Non vuole portarla con sé, perché il lord comandante ha vietato ai Guardiani di avvicinare le mogli di Craster.',
    },
  },
  gilGhost: {
    character: 'ghost-direwolf',
    type: { en: 'Direwolf', it: 'Meta-lupo' },
    summary: {
      en: 'Jon’s white direwolf. He corners her when he smells the dead rabbit she carries, until Sam calls him off.',
      it: 'Il meta-lupo bianco di Jon. La mette all’angolo quando sente l’odore del coniglio morto che porta, finché Sam non lo richiama.',
    },
  },
  gilCrasterBook: {
    character: 'craster',
    type: { en: 'Father and husband', it: 'Padre e marito' },
    summary: {
      en: 'The master of the holdfast. She says he drinks too much and will sleep most of the day, and that he gives his sons to the gods.',
      it: 'Il padrone del fortino. Dice che beve troppo e dormirà per quasi tutto il giorno, e che dà i figli maschi agli dèi.',
    },
  },
  gilJonBook: {
    character: 'jon-snow',
    type: { en: 'King’s half-brother', it: 'Fratellastro del re' },
    summary: {
      en: 'The Lord Commander’s steward, who promises Ghost will not hurt her. She asks him to take her to the Wall, and he says it is for Jeor to decide.',
      it: 'L’attendente del lord comandante, che le promette che Spettro non le farà del male. Lei gli chiede di portarla alla Barriera, e lui risponde che deve decidere Jeor.',
    },
  },
  gilJonBookB177: {
    character: 'jon-snow',
    type: { en: 'King’s half-brother', it: 'Fratellastro del re' },
    summary: {
      en: 'Jon Snow, then the Lord Commander’s steward, who promised Ghost would not hurt her. She asked him to take her to the Wall, and he said it was for Jeor to decide.',
      it: 'Jon Snow, allora attendente del lord comandante, che le ha promesso che Spettro non le avrebbe fatto del male. Lei gli ha chiesto di portarla alla Barriera, e lui ha risposto che doveva decidere Jeor.',
    },
  },
  gilJonBookB195: {
    character: 'jon-snow',
    type: { en: 'Late king’s half-brother', it: 'Fratellastro del re defunto' },
    summary: {
      en: 'Jon Snow, then the Lord Commander’s steward, who promised Ghost would not hurt her. She asked him to take her to the Wall, and he said it was for Jeor to decide.',
      it: 'Jon Snow, allora attendente del lord comandante, che le ha promesso che Spettro non le avrebbe fatto del male. Lei gli ha chiesto di portarla alla Barriera, e lui ha risposto che doveva decidere Jeor.',
    },
  },
  gilSamBook: {
    character: 'samwell-tarly',
    type: { en: 'Helper', it: 'Chi l’ha aiutata' },
    summary: {
      en: 'A brother of the Watch who lends her his cloak. He wishes he could do something for her, and says they may take her when they come back.',
      it: 'Un confratello che le presta il suo mantello. Vorrebbe fare qualcosa per lei, e dice che forse potranno portarla via al ritorno.',
    },
  },
  gilGhostBook: {
    character: 'ghost-direwolf',
    type: { en: 'Direwolf', it: 'Meta-lupo' },
    summary: {
      en: 'Jon’s white direwolf. He gets into her rabbit hutch, and she cries out until Jon calls him off.',
      it: 'Il meta-lupo bianco di Jon. Entra nella sua conigliera, e lei grida finché Jon non lo richiama.',
    },
  },

  // Qhorin Halfhand (the show and the books)
  qhoJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, whom he meets at the Fist. Qhorin warns him that the wildlings are gathering, and proposes small parties to push out their lookouts in the mountains.',
      it: 'Il lord comandante, che incontra al Pugno. Qhorin lo avverte che i bruti si radunano, e propone piccoli gruppi per scacciare le loro vedette sulle montagne.',
    },
  },
  qhoJon: {
    character: 'jon-snow',
    type: { en: 'Steward', it: 'Attendente' },
    summary: {
      en: 'The Lord Commander’s steward. He asks to join Qhorin’s party, and Qhorin takes his side when Jeor objects.',
      it: 'L’attendente del lord comandante. Chiede di unirsi al gruppo di Qhorin, e Qhorin lo difende quando Jeor si oppone.',
    },
  },
  qhoJonKilled: {
    character: 'jon-snow',
    type: { en: 'Brother of the Watch', it: 'Confratello' },
    summary: {
      en: 'The young brother he turns on in front of the wildlings, so that Jon can pass for a deserter. Jon kills him, as Qhorin has told him to.',
      it: 'Il giovane confratello contro cui si scaglia davanti ai bruti, perché Jon passi per un disertore. Jon lo uccide, come Qhorin gli ha detto di fare.',
    },
  },
  qhoYgritte: {
    character: 'ygritte',
    type: { en: 'Wildling prisoner', it: 'Prigioniera dei bruti' },
    summary: {
      en: 'The wildling lookout he orders Jon to execute. She is stunned when Jon kills him.',
      it: 'La vedetta dei bruti che ordina a Jon di giustiziare. Resta senza parole quando Jon lo uccide.',
    },
  },
  qhoJonBook: {
    character: 'jon-snow',
    type: { en: 'Young ranger', it: 'Giovane ranger' },
    summary: {
      en: 'The Lord Commander’s steward. He tells Jon he knew Lord Eddard and Lord Rickard, then picks him for his party, saying the old gods are still strong beyond the Wall.',
      it: 'L’attendente del lord comandante. Gli dice di aver conosciuto lord Eddard e lord Rickard, poi lo sceglie per il suo gruppo, dicendo che gli antichi dèi sono ancora forti oltre la Barriera.',
    },
  },
  qhoJeorBook: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, whom he advises to send scouts into the mountains. Jeor agrees, and Qhorin takes a party into the pass himself.',
      it: 'Il lord comandante, a cui consiglia di mandare esploratori sulle montagne. Jeor accetta, e Qhorin guida di persona un gruppo nel passo.',
    },
  },
  qhoThoren: {
    character: 'thoren-smallwood',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger Jeor sends to probe the Milkwater, while Qhorin takes the pass.',
      it: 'Il ranger che Jeor manda a esplorare il Fiumelatte, mentre Qhorin prende il passo.',
    },
  },
  qhoJarman: {
    character: 'jarman-buckwell',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who leads the scouts. Jarman is to take four men up into the mountains.',
      it: 'Il ranger a capo degli esploratori. Jarman salirà sulle montagne con quattro uomini.',
    },
  },
  qhoJonPass: {
    character: 'jon-snow',
    type: { en: 'Young ranger', it: 'Giovane ranger' },
    summary: {
      en: 'The young ranger he leaves alone with the prisoner, to carry out her death.',
      it: 'Il giovane ranger che lascia solo con la prigioniera, perché la uccida.',
    },
  },
  qhoStonesnake: {
    character: 'stonesnake',
    type: { en: 'Ranger of his party', it: 'Ranger del suo gruppo' },
    summary: {
      en: 'The ranger who climbs with Jon to the watchers. Qhorin tells them not to let the watchers sound a horn.',
      it: 'Il ranger che sale con Jon dalle vedette. Qhorin dice loro di non lasciare che le vedette suonino il corno.',
    },
  },
  qhoYgritteBook: {
    character: 'ygritte',
    type: { en: 'Wildling prisoner', it: 'Prigioniera dei bruti' },
    summary: {
      en: 'The spearwife Jon took prisoner. She knows him as the Halfhand and says the wildlings would kill him if he yielded. He leaves Jon alone to kill her.',
      it: 'La lancera che Jon ha preso prigioniera. Lo riconosce come il Monco e dice che i bruti lo ucciderebbero se si arrendesse. Lui lascia Jon solo a ucciderla.',
    },
  },
  qhoJonYield: {
    character: 'jon-snow',
    type: { en: 'Young ranger', it: 'Giovane ranger' },
    summary: {
      en: 'The young ranger he tells to yield and go among the wildlings. When the hunters overtake them, Jon kills him with Longclaw, as he has been told to do whatever they ask.',
      it: 'Il giovane ranger a cui dice di arrendersi e di unirsi ai bruti. Quando i cacciatori li raggiungono, Jon lo uccide con Lungo Artiglio, come gli è stato detto di fare qualunque cosa chiedano.',
    },
  },
  qhoLord: {
    character: 'lord-of-bones',
    type: { en: 'Captor', it: 'Chi lo ha catturato' },
    summary: {
      en: 'The leader of the hunters who overtake them. He orders Jon to kill Qhorin to prove himself, and the hunters burn his body.',
      it: 'Il capo dei cacciatori che li raggiungono. Ordina a Jon di uccidere Qhorin per mettersi alla prova, e i cacciatori ne bruciano il corpo.',
    },
  },
  qhoEbben: {
    character: 'ebben',
    type: { en: 'Ranger of his party', it: 'Ranger del suo gruppo' },
    summary: {
      en: 'The ranger he sends east on the last garron to reach the Lord Commander. The hunters later have his head.',
      it: 'Il ranger che manda a est sull’ultimo cavallo per raggiungere il lord comandante. I cacciatori poi hanno la sua testa.',
    },
  },
  qhoStonesnakeFoot: {
    character: 'stonesnake',
    type: { en: 'Ranger of his party', it: 'Ranger del suo gruppo' },
    summary: {
      en: 'The ranger he sends on foot through the high passes, to tell the Lord Commander what Jon saw.',
      it: 'Il ranger che manda a piedi per i passi alti, a riferire al lord comandante quello che Jon ha visto.',
    },
  },

  // Stonesnake (books only)
  stoJon: {
    character: 'jon-snow',
    type: { en: 'Young ranger', it: 'Giovane ranger' },
    summary: {
      en: 'The young ranger he teaches to climb a sheer cliff to reach the watchers. When Jon takes the spearwife prisoner, Stonesnake warns him she should be killed.',
      it: 'Il giovane ranger a cui insegna ad arrampicarsi su una parete a picco per raggiungere le vedette. Quando Jon prende prigioniera la lancera, Stonesnake lo avverte che andrebbe uccisa.',
    },
  },
  stoQhorin: {
    character: 'qhorin-halfhand',
    type: { en: 'Commander of the party', it: 'Capo del gruppo' },
    summary: {
      en: 'The ranger who leads the party through the pass. Qhorin warns Stonesnake not to let the watchers sound a horn.',
      it: 'Il ranger che guida il gruppo nel passo. Qhorin gli dice di non lasciare che le vedette suonino il corno.',
    },
  },
  stoYgritte: {
    character: 'ygritte',
    type: { en: 'Wildling prisoner', it: 'Prigioniera dei bruti' },
    summary: {
      en: 'The sleeping watcher, a spearwife. She yields when he and Jon surprise her.',
      it: 'La vedetta addormentata, una lancera. Si arrende quando lui e Jon la sorprendono.',
    },
  },
  stoQhorinFoot: {
    character: 'qhorin-halfhand',
    type: { en: 'Commander of the party', it: 'Capo del gruppo' },
    summary: {
      en: 'The ranger who sends him on foot through the high passes when his mare breaks a leg, to bring word to the Fist.',
      it: 'Il ranger che lo manda a piedi per i passi alti quando la sua giumenta si rompe una zampa, a portare notizie al Pugno.',
    },
  },
  stoJeor: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander at the Fist, to whom Qhorin sends him with word of what lies ahead: giants, wargs, and trees with eyes again.',
      it: 'Il lord comandante al Pugno, da cui Qhorin lo manda con notizie di ciò che li attende: giganti, mutaforma e alberi che hanno di nuovo gli occhi.',
    },
  },
  stoJonSeen: {
    character: 'jon-snow',
    type: { en: 'Young ranger', it: 'Giovane ranger' },
    summary: {
      en: 'The young ranger who saw giants and wargs in his dream. Qhorin tells Stonesnake to report all that Jon saw.',
      it: 'Il giovane ranger che ha visto giganti e mutaforma nel suo sogno. Qhorin gli dice di riferire tutto ciò che Jon ha visto.',
    },
  },

  // Ygritte (the show and the books)
  ygJon: {
    character: 'jon-snow',
    type: { en: 'Captor', it: 'Chi l’ha catturata' },
    summary: {
      en: 'The brother who cannot bring himself to kill her. She runs, and he catches her again, and the two lose the rest of the party.',
      it: 'Il confratello che non riesce a ucciderla. Lei scappa, lui la riprende, e i due perdono di vista il resto del gruppo.',
    },
  },
  ygQhorin: {
    character: 'qhorin-halfhand',
    type: { en: 'Captor', it: 'Chi l’ha catturata' },
    summary: {
      en: 'The ranger who questions her and orders Jon to execute her.',
      it: 'Il ranger che la interroga e ordina a Jon di giustiziarla.',
    },
  },
  ygJonCompany: {
    character: 'jon-snow',
    type: { en: 'Man she brought in', it: 'L’uomo che ha portato' },
    summary: {
      en: 'The brother she brought to the wildling raiders as a present. When he kills the Halfhand she is stunned, then shows him the wildling army from the mountain crest.',
      it: 'Il confratello che ha portato ai razziatori bruti come regalo. Quando uccide il Monco resta senza parole, poi gli mostra l’esercito dei bruti dalla cima del monte.',
    },
  },
  ygQhorinDead: {
    character: 'qhorin-halfhand',
    type: { en: 'Captive ranger', it: 'Ranger prigioniero' },
    summary: {
      en: 'The captive ranger who attacks Jon in front of her band. Jon kills him, and the wildlings are stunned.',
      it: 'Il ranger prigioniero che attacca Jon davanti alla sua banda. Jon lo uccide, e i bruti restano senza parole.',
    },
  },
  ygJonBook: {
    character: 'jon-snow',
    type: { en: 'Captor', it: 'Chi l’ha catturata' },
    summary: {
      en: 'The ranger who takes her prisoner. She says Mance Rayder would take him in if he ran off with her, and Jon stops himself from beheading her and tells her to run.',
      it: 'Il ranger che la prende prigioniera. Gli dice che Mance Rayder lo accoglierebbe se scappasse con lei, e Jon si ferma prima di decapitarla e le dice di fuggire.',
    },
  },
  ygStonesnakeBook: {
    character: 'stonesnake',
    type: { en: 'Captor', it: 'Chi l’ha catturata' },
    summary: {
      en: 'The ranger who surprises her with Jon. He warns Jon she should be killed.',
      it: 'Il ranger che la sorprende insieme a Jon. Avverte Jon che andrebbe uccisa.',
    },
  },
  ygQhorinBook: {
    character: 'qhorin-halfhand',
    type: { en: 'Enemy ranger', it: 'Ranger nemico' },
    summary: {
      en: 'The ranger she recognizes as the Halfhand. She says the wildlings would kill him if he yielded.',
      it: 'Il ranger che riconosce come il Monco. Dice che i bruti lo ucciderebbero se si arrendesse.',
    },
  },
  ygJonHunt: {
    character: 'jon-snow',
    type: { en: 'Man she spared', it: 'L’uomo che l’ha risparmiata' },
    summary: {
      en: 'The ranger who let her go. After he kills Qhorin she tells him that the eagle was the man he killed in the pass, and that Mance Rayder is marching on the Wall.',
      it: 'Il ranger che l’ha lasciata andare. Dopo che Jon ha ucciso Qhorin, gli dice che l’aquila era l’uomo che ha ucciso nel passo, e che Mance Rayder marcia sulla Barriera.',
    },
  },
  ygLord: {
    character: 'lord-of-bones',
    type: { en: 'Band leader', it: 'Capo della banda' },
    summary: {
      en: 'The leader of the hunters she rides with. He has Jon kill Qhorin to prove himself.',
      it: 'Il capo dei cacciatori con cui cavalca. Fa uccidere Qhorin a Jon per metterlo alla prova.',
    },
  },
  ygQhorinHunt: {
    character: 'qhorin-halfhand',
    type: { en: 'Enemy ranger', it: 'Ranger nemico' },
    summary: {
      en: 'The ranger the hunters overtake with Jon. Jon kills him on the leader’s orders.',
      it: 'Il ranger che i cacciatori raggiungono insieme a Jon. Jon lo uccide per ordine del capo.',
    },
  },

  // Ebben (books only)
  ebbQhorin: {
    character: 'qhorin-halfhand',
    type: { en: 'Commander of the party', it: 'Capo del gruppo' },
    summary: {
      en: 'The ranger who leads the party. Qhorin tells Jon that if he had wanted the girl dead he would have had Ebben do it.',
      it: 'Il ranger che guida il gruppo. Qhorin dice a Jon che, se avesse voluto morta la ragazza, l’avrebbe fatto fare a Ebben.',
    },
  },
  ebbJon: {
    character: 'jon-snow',
    type: { en: 'Young ranger', it: 'Giovane ranger' },
    summary: {
      en: 'The young ranger who wakes shouting his wolf’s name. When Jon tells them his dream, Ebben calls him a skinchanger.',
      it: 'Il giovane ranger che si sveglia gridando il nome del suo lupo. Quando Jon racconta il sogno, Ebben lo chiama mutaforma.',
    },
  },
  ebbQhorinDead: {
    character: 'qhorin-halfhand',
    type: { en: 'Commander of the party', it: 'Capo del gruppo' },
    summary: {
      en: 'The ranger who sends him east on the last garron to reach the Lord Commander. Ebben does not get through.',
      it: 'Il ranger che lo manda a est sull’ultimo cavallo per raggiungere il lord comandante. Ebben non ci arriva.',
    },
  },
  ebbLord: {
    character: 'lord-of-bones',
    type: { en: 'Leader of the hunters', it: 'Capo dei cacciatori' },
    summary: {
      en: 'The leader of the hunters, who carry his head and order the other rangers killed.',
      it: 'Il capo dei cacciatori, che portano la sua testa e ordinano di uccidere gli altri ranger.',
    },
  },

  // Dalbridge (books only)
  dalQhorin: {
    character: 'qhorin-halfhand',
    type: { en: 'Commander of the party', it: 'Capo del gruppo' },
    summary: {
      en: 'The ranger who leads the party back through the pass. Dalbridge stays behind with all their arrows, to give the others an advantage.',
      it: 'Il ranger che guida il gruppo nel passo del ritorno. Dalbridge resta indietro con tutte le frecce, per dare un vantaggio agli altri.',
    },
  },

  // Lord of Bones (books only)
  lobJon: {
    character: 'jon-snow',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The ranger who yields to him. He orders Jon to kill Qhorin to prove himself, and accepts him despite his misgivings.',
      it: 'Il ranger che si arrende a lui. Gli ordina di uccidere Qhorin per mettersi alla prova, e lo accetta nonostante i suoi dubbi.',
    },
  },
  lobQhorin: {
    character: 'qhorin-halfhand',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The ranger his hunters overtake. He has Jon kill him, burns his body and keeps some of the charred bones.',
      it: 'Il ranger che i suoi cacciatori raggiungono. Lo fa uccidere a Jon, ne brucia il corpo e tiene per sé alcune ossa carbonizzate.',
    },
  },
  lobYgritte: {
    character: 'ygritte',
    type: { en: 'Hunter of his band', it: 'Cacciatrice della sua banda' },
    summary: {
      en: 'One of the fourteen hunters he leads. She is with the band when it overtakes the rangers.',
      it: 'Una dei quattordici cacciatori che guida. È con la banda quando raggiunge i ranger.',
    },
  },
  lobEbben: {
    character: 'ebben',
    type: { en: 'Ranger of Qhorin’s party', it: 'Ranger del gruppo di Qhorin' },
    summary: {
      en: 'A ranger of Qhorin’s party. His hunters carry Ebben’s head, and he orders the other rangers killed.',
      it: 'Un ranger del gruppo di Qhorin. I suoi cacciatori portano la testa di Ebben, e lui ordina di uccidere gli altri ranger.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Robb's war, the Riverlands and Harrenhal (#1481): the new characters' own
 * cards. Show and book cards for one person are separate where the two media
 * tell it differently: the show gives Amory's death to a dart and the Tickler's
 * to a broken neck, and gives Alton's part to Cleos Frey in the books.
 */
const riverlands = {
  // Alton Lannister (show only)
  altRobb: {
    character: 'robb-stark',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The king in the North, who holds him prisoner and sends him to King’s Landing with his peace terms.',
      it: 'Il Re del Nord, che lo tiene prigioniero e lo manda ad Approdo del Re con le sue condizioni di pace.',
    },
  },
  altJaime: {
    character: 'jaime-lannister',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, taken prisoner by the northern army with him.',
      it: 'Suo cugino, fatto prigioniero con lui dall’esercito del Nord.',
    },
  },
  altJaimeKilled: {
    character: 'jaime-lannister',
    type: { en: 'Cellmate', it: 'Compagno di cella' },
    summary: {
      en: 'His cousin, shut in the same cell. Jaime kills him to draw the guard in and break out.',
      it: 'Suo cugino, chiuso nella stessa cella. Jaime lo uccide per attirare la guardia e fuggire.',
    },
  },
  altRobbReply: {
    character: 'robb-stark',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The king who has him locked up again when he comes back with the queen’s answer.',
      it: 'Il re che lo fa rinchiudere di nuovo quando torna con la risposta della regina.',
    },
  },
  altCersei: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who rejects Robb’s terms and sends him back with her answer.',
      it: 'La regina che respinge le condizioni di Robb e lo rimanda indietro con la sua risposta.',
    },
  },
  altCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Cersei, then queen, who rejects Robb’s terms and sends him back with her answer.',
      it: 'Cersei, allora regina, che respinge le condizioni di Robb e lo rimanda indietro con la sua risposta.',
    },
  },

  // Cleos Frey (books only)
  cleRobb: {
    character: 'robb-stark',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The young king who took him prisoner in the Whispering Wood. He sends him to King’s Landing with his terms, on his word as a knight to come back.',
      it: 'Il giovane re che lo ha fatto prigioniero nel Bosco dei Sussurri. Lo manda ad Approdo del Re con le sue condizioni, sulla parola di cavaliere di tornare.',
    },
  },
  cleGreyWind: {
    character: 'grey-wind',
    type: { en: 'Direwolf', it: 'Metalupo' },
    summary: {
      en: 'Robb’s direwolf, which sniffs at him in the hall and sends him scrambling to his feet.',
      it: 'Il metalupo di Robb, che lo annusa nella sala e lo fa balzare in piedi.',
    },
  },
  cleGreatjon: {
    character: 'greatjon-umber',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'The lord who corrects him when he calls Robb “my lord” and not “Your Grace”.',
      it: 'Il lord che lo corregge quando chiama Robb “mio signore” invece di “Vostra Grazia”.',
    },
  },
  cleTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Acting Hand', it: 'Primo Cavaliere reggente' },
    summary: {
      en: 'The Hand who answers Robb’s terms with his own, and sends him back with an escort of Lannister guards.',
      it: 'Il Primo Cavaliere che risponde alle condizioni di Robb con le sue, e lo rimanda indietro con una scorta di guardie Lannister.',
    },
  },
  // Older stale cards (#2720): the books’ card from cleTyrion.
  cleTyrion141: {
    character: 'tyrion-lannister',
    type: { en: 'Former acting Hand', it: 'Ex Primo Cavaliere reggente' },
    summary: {
      en: 'Tyrion, then Hand, who answered Robb’s terms with his own, and sent Cleos back with an escort of Lannister guards.',
      it: 'Tyrion, allora Primo Cavaliere, che ha risposto alle condizioni di Robb con le sue, e ha rimandato indietro Cleos con una scorta di guardie Lannister.',
    },
  },
  clePycelle: {
    character: 'pycelle',
    type: { en: 'Grand maester', it: 'Gran maestro' },
    summary: {
      en: 'The grand maester who tells the court that Robb’s terms cannot be accepted.',
      it: 'Il gran maestro che annuncia alla corte che le condizioni di Robb non si possono accettare.',
    },
  },
  cleRobbAnswer: {
    character: 'robb-stark',
    type: { en: 'King who sent him', it: 'Re che lo ha mandato' },
    summary: {
      en: 'The king whose terms he brought, and to whom he must now carry this answer.',
      it: 'Il re di cui ha portato le condizioni, e a cui ora deve riportare questa risposta.',
    },
  },

  // Talisa Maegyr (show only)
  talRobb: {
    character: 'robb-stark',
    type: { en: 'King she tends for', it: 'Re per cui cura i feriti' },
    summary: {
      en: 'The king in the North. He helps her hold a wounded soldier down, and she tells him what she thinks of his war.',
      it: 'Il Re del Nord. La aiuta a tenere fermo un soldato ferito, e lei gli dice che cosa pensa della sua guerra.',
    },
  },
  talCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'Robb’s mother', it: 'Madre di Robb' },
    summary: {
      en: 'Robb’s mother, to whom he introduces her. Asked about her family, she says its name is Maegyr.',
      it: 'La madre di Robb, a cui lui la presenta. Quando le chiede della sua famiglia, Talisa risponde che il suo nome è Maegyr.',
    },
  },
  talRobbWed: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king in the North. They marry in secret before a septon.',
      it: 'Il Re del Nord. Si sposano in segreto davanti a un septon.',
    },
  },

  // Amory Lorch
  lorTywin: {
    character: 'tywin-lannister',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord he serves at Harrenhal, who scolds him for sending a letter to the enemy because he cannot read it properly.',
      it: 'Il lord che serve a Harrenhal, che lo rimprovera per aver mandato una lettera al nemico perché non la sa leggere bene.',
    },
  },
  // Tywin dies in "The Children" (40) (#2718).
  lorTywin40: {
    character: 'tywin-lannister',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'Tywin, the lord he served at Harrenhal, who scolded him for sending a letter to the enemy because he could not read it properly.',
      it: 'Tywin, il lord che Amory ha servito a Harrenhal. Tywin lo ha rimproverato per aver mandato una lettera al nemico perché non la sapeva leggere bene.',
    },
  },
  lorArya: {
    character: 'arya-stark',
    type: { en: 'Suspect', it: 'Sospettata' },
    summary: {
      en: 'Tywin’s cupbearer, whom he catches with a letter taken from the table. He goes to tell Tywin and never gets there.',
      it: 'La coppiera di Tywin, che sorprende con una lettera presa dal tavolo. Va a dirlo a Tywin e non arriva.',
    },
  },
  lorJaqen: {
    character: 'jaqen-hghar',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'A man-at-arms who strikes him with a poisoned dart seconds before he reaches Tywin, at Arya’s asking.',
      it: 'Un uomo d’arme che lo colpisce con un dardo avvelenato pochi istanti prima che raggiunga Tywin, su richiesta di Arya.',
    },
  },
  lorYoren: {
    character: 'yoren',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The Night’s Watch recruiter who will not open the holdfast to him. He orders his men to storm the walls.',
      it: 'Il reclutatore dei Guardiani della notte che non gli apre la fortezza. Ordina ai suoi uomini di assalire le mura.',
    },
  },
  lorTywinBook: {
    character: 'tywin-lannister',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord whose bannerman he names himself when he rides up to the holdfast, in the name of King Joffrey.',
      it: 'Il lord di cui si dichiara vassallo quando arriva alla fortezza, in nome di re Joffrey.',
    },
  },
  lorTywinCastellan: {
    character: 'tywin-lannister',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord who leaves him castellan of Harrenhal when the host marches out.',
      it: 'Il lord che lo lascia castellano di Harrenhal quando l’esercito parte.',
    },
  },
  lorJaqenHarrenhal: {
    character: 'jaqen-hghar',
    type: { en: 'One of his men', it: 'Uno dei suoi uomini' },
    summary: {
      en: 'The prisoner who rides in with his column, and stays at Harrenhal among his men.',
      it: 'Il prigioniero che arriva con la sua colonna e resta a Harrenhal tra i suoi uomini.',
    },
  },
  lorRorgeHarrenhal: {
    character: 'rorge',
    type: { en: 'One of his men', it: 'Uno dei suoi uomini' },
    summary: {
      en: 'The noseless prisoner who rides in with his column, one of his men.',
      it: 'Il prigioniero senza naso che arriva con la sua colonna, uno dei suoi uomini.',
    },
  },
  lorBiterHarrenhal: {
    character: 'biter',
    type: { en: 'One of his men', it: 'Uno dei suoi uomini' },
    summary: {
      en: 'The mute prisoner with filed teeth who rides in with his column, one of his men.',
      it: 'Il prigioniero muto dai denti limati che arriva con la sua colonna, uno dei suoi uomini.',
    },
  },
  lorVargoCastellan: {
    character: 'vargo-hoat',
    type: { en: 'Sellsword captain', it: 'Capitano mercenario' },
    summary: {
      en: 'The leader of the Brave Companions, who stay at Harrenhal to forage when the host marches out.',
      it: 'Il capo dei Bravi Camerati, che restano a Harrenhal a fare provviste quando l’esercito parte.',
    },
  },
  lorVargoBear: {
    character: 'vargo-hoat',
    type: { en: 'Betrayer', it: 'Traditore' },
    summary: {
      en: 'The sellsword captain whose Brave Companions turn on the westermen. His men parade Amory naked and feed him to a caged bear.',
      it: 'Il capitano mercenario i cui Bravi Camerati si rivoltano contro gli uomini dell’ovest. I suoi uomini fanno sfilare Amory nudo e lo danno in pasto a un orso in gabbia.',
    },
  },
  lorRobett: {
    character: 'robett-glover',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The northern lord the Brave Companions bring in as a captive. Amory has him and his men locked in a cell beneath a tower.',
      it: 'Il lord del Nord che i Bravi Camerati portano come prigioniero. Amory fa rinchiudere lui e i suoi uomini in una cella sotto una torre.',
    },
  },
  lorJaqenFree: {
    character: 'jaqen-hghar',
    type: { en: 'Turncoat', it: 'Voltagabbana' },
    summary: {
      en: 'One of his men, who helps free the northmen the night Harrenhal falls.',
      it: 'Uno dei suoi uomini, che aiuta a liberare i nordici la notte in cui Harrenhal cade.',
    },
  },
  lorRorgeFree: {
    character: 'rorge',
    type: { en: 'Turncoat', it: 'Voltagabbana' },
    summary: {
      en: 'One of his men, who unlocks the cells for the northmen the night Harrenhal falls.',
      it: 'Uno dei suoi uomini, che apre le celle ai nordici la notte in cui Harrenhal cade.',
    },
  },

  // Polliver
  polArya: {
    character: 'arya-stark',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'A captive he knocks down and robs of her sword, Needle. At Harrenhal he catches her looking at it and orders “the boy” to kneel.',
      it: 'Una prigioniera che butta a terra e a cui ruba la spada, Ago. A Harrenhal la sorprende a fissarla e ordina al “ragazzo” di inginocchiarsi.',
    },
  },
  polGregor: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The knight who runs the torture of the prisoners at Harrenhal. Polliver stands guard over the captives for him.',
      it: 'Il cavaliere che a Harrenhal dirige la tortura dei prigionieri. Polliver fa la guardia ai prigionieri per lui.',
    },
  },
  polTywin: {
    character: 'tywin-lannister',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord who walks in on the torture, and who calls him an idiot when he sees that “the boy” is a girl.',
      it: 'Il lord che arriva durante la tortura, e che gli dà dell’idiota quando vede che “il ragazzo” è una ragazza.',
    },
  },
  polGendry: {
    character: 'gendry',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'A captive chosen for torture. Polliver stands guard over him until Tywin stops it.',
      it: 'Un prigioniero scelto per la tortura. Polliver lo sorveglia finché Tywin non la ferma.',
    },
  },
  polAryaBook: {
    character: 'arya-stark',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'A captive on the march to Harrenhal. He wears her sword at his hip, and she hates him for taking it.',
      it: 'Una prigioniera sulla marcia verso Harrenhal. Porta la sua spada al fianco, e lei lo odia per averla presa.',
    },
  },
  polGregorBook: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The Mountain, whose man-at-arms he is. He leads the prisoners to Harrenhal to serve Lord Tywin.',
      it: 'La Montagna, di cui è uomo d’arme. Porta i prigionieri a Harrenhal a servire lord Tywin.',
    },
  },
  polChiswyck: {
    character: 'chiswyck',
    type: { en: 'Fellow man-at-arms', it: 'Altro uomo d’arme' },
    summary: {
      en: 'Another of the Mountain’s men on the march.',
      it: 'Un altro degli uomini della Montagna sulla marcia.',
    },
  },
  polTickler: {
    character: 'tickler',
    type: { en: 'Fellow man-at-arms', it: 'Altro uomo d’arme' },
    summary: {
      en: 'Another of the Mountain’s men, who questions the prisoners on the march.',
      it: 'Un altro degli uomini della Montagna, che interroga i prigionieri sulla marcia.',
    },
  },

  // Tickler
  tikGregor: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The knight who picks a prisoner for him each day to question to death.',
      it: 'Il cavaliere che ogni giorno sceglie per lui un prigioniero da interrogare fino alla morte.',
    },
  },
  tikGendry: {
    character: 'gendry',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'A prisoner chosen for questioning, saved when Tywin stops the killing.',
      it: 'Un prigioniero scelto per l’interrogatorio, salvato quando Tywin ferma le uccisioni.',
    },
  },
  tikArya: {
    character: 'arya-stark',
    type: { en: 'Girl who names him', it: 'Ragazza che fa il suo nome' },
    summary: {
      en: 'A young prisoner who gives his name to Jaqen first, as the death she is owed.',
      it: 'Una giovane prigioniera che per prima cosa dice il suo nome a Jaqen, come la morte che le è dovuta.',
    },
  },
  tikJaqen: {
    character: 'jaqen-hghar',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'A man-at-arms who breaks his neck in the courtyard, at Arya’s asking.',
      it: 'Un uomo d’arme che gli spezza il collo nel cortile, su richiesta di Arya.',
    },
  },
  tikGregorBook: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The Mountain, who sits by and listens to the questioning until the prisoners die.',
      it: 'La Montagna, che sta a guardare e ad ascoltare l’interrogatorio finché i prigionieri muoiono.',
    },
  },
  tikChiswyck: {
    character: 'chiswyck',
    type: { en: 'Helper', it: 'Aiutante' },
    summary: {
      en: 'An old man-at-arms who sometimes helps him with the questioning.',
      it: 'Un vecchio uomo d’arme che a volte lo aiuta negli interrogatori.',
    },
  },
  tikAryaBook: {
    character: 'arya-stark',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'A captive on the march. He frightens her too much to hate, but she whispers his name at night with the rest.',
      it: 'Una prigioniera sulla marcia. Lui la spaventa troppo per odiarlo, ma la notte sussurra il suo nome con gli altri.',
    },
  },
  tikPolliver: {
    character: 'polliver',
    type: { en: 'Fellow man-at-arms', it: 'Altro uomo d’arme' },
    summary: {
      en: 'Another of the Mountain’s men, who wears the girl’s sword.',
      it: 'Un altro degli uomini della Montagna, che porta la spada della ragazza.',
    },
  },

  // Chiswyck (books only)
  chiGregor: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The Mountain, whose man-at-arms he is.',
      it: 'La Montagna, di cui è uomo d’arme.',
    },
  },
  chiTickler: {
    character: 'tickler',
    type: { en: 'Fellow man-at-arms', it: 'Altro uomo d’arme' },
    summary: {
      en: 'The ordinary-looking man who questions the prisoners, with Chiswyck to help.',
      it: 'L’uomo dall’aspetto comune che interroga i prigionieri, con Chiswyck ad aiutarlo.',
    },
  },
  chiArya: {
    character: 'arya-stark',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'A captive he smashed in the head when they caught her. She hates him for thinking he is funny.',
      it: 'Una prigioniera a cui ha colpito la testa quando l’hanno presa. Lei lo odia perché si crede divertente.',
    },
  },
  chiHotPie: {
    character: 'hot-pie',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'A boy who does not want to go into Harrenhal. He tells him to join the ghosts or become one.',
      it: 'Un ragazzo che non vuole entrare a Harrenhal. Gli dice di scegliere tra unirsi ai fantasmi e diventarne uno.',
    },
  },
  chiAryaNamed: {
    character: 'arya-stark',
    type: { en: 'Girl who names him', it: 'Ragazza che fa il suo nome' },
    summary: {
      en: 'A servant girl who whispers his name to Jaqen. Within days he is dead, fallen from the wallwalk.',
      it: 'Una serva che sussurra il suo nome a Jaqen. Pochi giorni dopo è morto, caduto dal cammino di ronda.',
    },
  },
  chiJaqen: {
    character: 'jaqen-hghar',
    type: { en: 'Man she asks', it: 'Uomo a cui lei si rivolge' },
    summary: {
      en: 'The man in the Barracks Hall to whom Arya whispers his name. Within days he falls from the wallwalk.',
      it: 'L’uomo nella sala delle caserme a cui Arya sussurra il suo nome. Pochi giorni dopo cade dal cammino di ronda.',
    },
  },

  // Weese (books only)
  weeArya: {
    character: 'arya-stark',
    type: { en: 'Servant', it: 'Serva' },
    summary: {
      en: 'A girl in his charge whom he sends to carry messages and food. He beats her at the slightest provocation.',
      it: 'Una ragazza affidata a lui, che manda a portare messaggi e cibo. La picchia alla minima provocazione.',
    },
  },
  weeAryaBeaten: {
    character: 'arya-stark',
    type: { en: 'Servant', it: 'Serva' },
    summary: {
      en: 'The girl in his charge, who runs his errands. He slaps her for being slow and threatens to hand her over to Vargo Hoat.',
      it: 'La ragazza affidata a lui, che fa le sue commissioni. La schiaffeggia se è lenta e minaccia di consegnarla a Vargo Hoat.',
    },
  },
  weeJaqen: {
    character: 'jaqen-hghar',
    type: { en: 'Man who kills him', it: 'Uomo che lo uccide' },
    summary: {
      en: 'The man Arya names against him. He is found dead with his dog on his chest.',
      it: 'L’uomo a cui Arya fa il suo nome. Lo trovano morto con il suo cane sul petto.',
    },
  },
  weeVargo: {
    character: 'vargo-hoat',
    type: { en: 'Threat', it: 'Minaccia' },
    summary: {
      en: 'The sellsword captain he says he will give Arya to, if she runs.',
      it: 'Il capitano mercenario a cui dice che consegnerà Arya, se scappa.',
    },
  },

  // Vargo Hoat (books only)
  vagTywin: {
    character: 'tywin-lannister',
    type: { en: 'Paymaster', it: 'Datore di lavoro' },
    summary: {
      en: 'The lord in whose pay the Brave Companions ride. He hangs two of them after their first night’s brawl at Harrenhal.',
      it: 'Il lord al cui soldo cavalcano i Bravi Camerati. Dopo la rissa della loro prima notte a Harrenhal ne fa impiccare due.',
    },
  },
  vagRoose: {
    character: 'roose-bolton',
    type: { en: 'Paymaster', it: 'Datore di lavoro' },
    summary: {
      en: 'The northern lord he turns Harrenhal over to. Roose had bought his services all along.',
      it: 'Il lord del Nord a cui consegna Harrenhal. Roose aveva comprato i suoi servigi fin dall’inizio.',
    },
  },
  vagAmory: {
    character: 'amory-lorch',
    type: { en: 'Victim', it: 'Vittima' },
    summary: {
      en: 'Amory Lorch, then the Lannister castellan of Harrenhal, whom Vargo’s men parade naked and feed to a caged bear.',
      it: 'Amory Lorch, allora castellano Lannister di Harrenhal, che gli uomini di Vargo fanno sfilare nudo e danno in pasto a un orso in gabbia.',
    },
  },
  vagRobett: {
    character: 'robett-glover',
    type: { en: 'Ruse prisoner', it: 'Falso prigioniero' },
    summary: {
      en: 'The northern lord he brings into Harrenhal as a captive with a hundred men. The captives were a ruse to take the castle.',
      it: 'Il lord del Nord che porta a Harrenhal come prigioniero con un centinaio di uomini. I prigionieri erano uno stratagemma per prendere il castello.',
    },
  },
  vagRooseCastle: {
    character: 'roose-bolton',
    type: { en: 'Paymaster', it: 'Datore di lavoro' },
    summary: {
      en: 'The northern lord who means to give him Harrenhal when he goes back north.',
      it: 'Il lord del Nord che intende dargli Harrenhal quando tornerà a nord.',
    },
  },
  vagArya: {
    character: 'arya-stark',
    type: { en: 'Servant to be', it: 'Futura serva' },
    summary: {
      en: 'A cupbearer whom Roose says will stay at Harrenhal to serve him.',
      it: 'Una coppiera che, dice Roose, resterà a Harrenhal a servirlo.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 2's Stannis, Renly and stormlands cards (#1480): the cast of the
 * Dragonstone camp, Renly's camp at Bitterbridge and Storm's End, from
 * "The North Remembers" to "Valar Morghulis" and from the prologue to Sansa
 * VIII. Cards of the show alone and the books alone sit under their own
 * comment; the rest read in both.
 */
const stormlands = {
  // Stannis, the show
  staMelisandreFire: {
    character: 'melisandre',
    type: { en: 'Advisor', it: 'Consigliera' },
    summary: {
      en: 'The red priestess he lets burn the statues of the Seven for her Lord of Light. She proclaims him the Lord’s champion as he draws a burning sword from the fire.',
      it: 'La sacerdotessa rossa a cui lascia bruciare le statue dei Sette in onore del suo Signore della Luce. Lei lo proclama campione del Signore mentre lui estrae una spada fiammeggiante dal fuoco.',
    },
  },
  staDavosAlliance: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight who urges him to ally with his brother Renly. Stannis refuses, and refuses Robb Stark’s help as well.',
      it: 'Il cavaliere che lo esorta ad allearsi con il fratello Renly. Stannis rifiuta, e rifiuta anche l’alleanza con Robb Stark.',
    },
  },
  staRenlyClaim: {
    character: 'renly-baratheon',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, who claims the throne for himself. Stannis sends out a letter with his own claim and will not join him.',
      it: 'Il fratello minore, che reclama il trono per sé. Stannis manda una lettera con la sua rivendicazione e non vuole unirsi a lui.',
    },
  },
  staRenlyDeadShow: {
    character: 'renly-baratheon',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, killed in his tent by the shadow Melisandre bore. Alone, Stannis fights back tears.',
      it: 'Il fratello minore, ucciso nella sua tenda dall’ombra che Melisandre ha partorito. Rimasto solo, Stannis trattiene a stento le lacrime.',
    },
  },
  staMelisandreShadow: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess whose shadow killed Renly. Davos tells him to leave her out of the attack on King’s Landing, and he agrees.',
      it: 'La sacerdotessa rossa la cui ombra ha ucciso Renly. Davos gli dice di lasciarla fuori dall’attacco ad Approdo del Re, e lui accetta.',
    },
  },
  staDavosFleet: {
    character: 'davos-seaworth',
    type: { en: 'Fleet commander', it: 'Comandante della flotta' },
    summary: {
      en: 'The knight who challenges him over Melisandre’s magic. Stannis puts him in command of his fleet.',
      it: 'Il cavaliere che lo mette in discussione sulla magia di Melisandre. Stannis gli affida il comando della flotta.',
    },
  },
  staMelisandreDefeat: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess he blames for not foreseeing his defeat at the Blackwater. He begins to strangle her, then lets go and looks into her fire, and trusts her again.',
      it: 'La sacerdotessa rossa che accusa di non aver previsto la sconfitta alle Acque Nere. Comincia a strangolarla, poi la lascia e guarda nel suo fuoco, e torna a fidarsi di lei.',
    },
  },
  staDavosHand: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight whose ship burned in the wildfire. Before the battle Stannis told him he admired him and offered him the post of Hand.',
      it: 'Il cavaliere la cui nave è bruciata nell’altofuoco. Prima della battaglia Stannis gli ha detto di ammirarlo e gli ha offerto il posto di Primo Cavaliere.',
    },
  },
  // Stannis, the books
  staMelisandreFeast: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess his wife follows. At the feast he gives her the place of honor at his right hand.',
      it: 'La sacerdotessa rossa che la moglie segue. Al banchetto le dà il posto d’onore alla sua destra.',
    },
  },
  staSelyse: {
    character: 'selyse-baratheon',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His queen, who argues that he should not have to beg for help. He asks her whether she has an army to give him.',
      it: 'La sua regina, secondo cui non dovrebbe mendicare aiuto. Lui le chiede se ha un esercito da offrirgli.',
    },
  },
  staCressen: {
    character: 'cressen',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester who raised him. Stannis hears his advice, takes his duties from him, and Cressen dies at the feast of the poison meant for Melisandre.',
      it: 'Il vecchio maestro che lo ha cresciuto. Stannis ascolta i suoi consigli, gli toglie i suoi compiti, e Cressen muore al banchetto per il veleno destinato a Melisandre.',
    },
  },
  staRenlyThief: {
    character: 'renly-baratheon',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, crowned with the stormlords and Highgarden behind him. Stannis calls him a thieving boy who has earned nothing.',
      it: 'Il fratello minore, incoronato con i lord delle Terre della Tempesta e Alto Giardino dalla sua parte. Stannis lo chiama un ragazzo ladro che non si è guadagnato nulla.',
    },
  },
  staDavosEnvoy: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'The knight he sent to win the stormlords. Davos came back in the night with word that they have gone over to Renly.',
      it: 'Il cavaliere che ha mandato a conquistare i lord delle Terre della Tempesta. Davos è tornato nella notte con la notizia che sono passati con Renly.',
    },
  },
  staRenlyParley: {
    character: 'renly-baratheon',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, whom he meets outside Storm’s End. Renly mocks him, and Stannis gives him until dawn to yield or be destroyed.',
      it: 'Il fratello minore, che incontra davanti a Capo Tempesta. Renly lo deride, e Stannis gli dà tempo fino all’alba per cedere, altrimenti lo distruggerà.',
    },
  },
  staCatelynParley: {
    character: 'catelyn-stark',
    type: { en: 'Envoy', it: 'Inviata' },
    summary: {
      en: 'Eddard Stark’s widow, who comes to make peace between the brothers. He offers condolences and promises justice, and calls her son a traitor.',
      it: 'La vedova di Eddard Stark, venuta a far pace tra i fratelli. Le porge le condoglianze e le promette giustizia, e definisce traditore suo figlio.',
    },
  },
  staMelisandreStandard: {
    character: 'melisandre',
    type: { en: 'Standard-bearer', it: 'Alfiere' },
    summary: {
      en: 'The red priestess who carries his banner to the parley, and names its fiery heart as his sigil.',
      it: 'La sacerdotessa rossa che porta il suo stendardo al colloquio, e dice che il cuore fiammeggiante è il suo emblema.',
    },
  },
  staRenlyGrief: {
    character: 'renly-baratheon',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, now dead. Stannis tells Davos that he grieves for him, and that he did love him.',
      it: 'Il fratello minore, ormai morto. Stannis dice a Davos di soffrirne, e di avergli voluto bene.',
    },
  },
  staMelisandreNight: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who shares his pavilion and soothes his nightmares. He sends her beneath Storm’s End by night.',
      it: 'La sacerdotessa rossa che divide il suo padiglione e gli placa gli incubi. La manda di notte sotto Capo Tempesta.',
    },
  },
  staCortnay: {
    character: 'cortnay-penrose',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The castellan of Storm’s End, who will not give up the castle or Robert’s bastard son. Stannis refuses his challenge to single combat.',
      it: 'Il castellano di Capo Tempesta, che non vuole cedere il castello né il figlio bastardo di Robert. Stannis rifiuta la sua sfida a duello.',
    },
  },
  staCortnay118: {
    character: 'cortnay-penrose',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Cortnay Penrose, then castellan of Storm’s End, who would not give up the castle or Robert’s bastard son. Stannis refused his challenge to single combat.',
      it: 'Cortnay Penrose, allora castellano di Capo Tempesta, che non voleva cedere il castello né il figlio bastardo di Robert. Stannis ha rifiutato la sfida a duello di Cortnay.',
    },
  },
  staDavosBeneath: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight he trusts to row Melisandre under the walls of Storm’s End, as he once did during the siege.',
      it: 'Il cavaliere a cui affida il compito di portare in barca Melisandre sotto le mura di Capo Tempesta, come già fece durante l’assedio.',
    },
  },

  // Melisandre, the show
  melStannisFire: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she proclaims the Lord of Light’s champion. She has the Seven burned, and he draws a burning sword from the fire.',
      it: 'Il re che proclama campione del Signore della Luce. Fa bruciare i Sette, e lui estrae una spada fiammeggiante dal fuoco.',
    },
  },
  melCressenPoison: {
    character: 'cressen',
    type: { en: 'Poisoner', it: 'Avvelenatore' },
    summary: {
      en: 'The maester who shares a cup of poisoned wine with her. She knows what he is doing, drinks anyway, and is unaffected. He dies.',
      it: 'Il maestro che divide con lei una coppa di vino avvelenato. Sa cosa sta facendo, beve lo stesso e non ne risente. Lui muore.',
    },
  },
  melStannisShadow: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who fathered the shadow she bore. He agrees to leave her out of the attack on King’s Landing.',
      it: 'Il re che ha generato l’ombra da lei partorita. Accetta di lasciarla fuori dall’attacco ad Approdo del Re.',
    },
  },
  melDavosCave: {
    character: 'davos-seaworth',
    type: { en: 'Oarsman', it: 'Rematore' },
    summary: {
      en: 'The knight who rows her to the caves. He watches in horror as she gives birth to the shadow, and then tells Stannis to leave her behind.',
      it: 'Il cavaliere che la porta in barca alle grotte. Assiste con orrore alla nascita dell’ombra, e poi dice a Stannis di lasciarla indietro.',
    },
  },
  melRenlyShadow: {
    character: 'renly-baratheon',
    type: { en: 'Victim', it: 'Vittima' },
    summary: {
      en: 'The king her shadow kills in his tent.',
      it: 'Il re che la sua ombra uccide nella tenda.',
    },
  },
  melStannisDefeat: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who blames her for his defeat and begins to strangle her. She tells him he will be king, and shows him visions in her fire.',
      it: 'Il re che la accusa della sua sconfitta e comincia a strangolarla. Lei gli dice che sarà re, e gli mostra delle visioni nel suo fuoco.',
    },
  },
  // Melisandre, the books
  melCressenWine: {
    character: 'cressen',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who proposes a toast to her god over a cup of wine. The wine kills him, and she is unaffected.',
      it: 'Il maestro che le propone di brindare al suo dio con una coppa di vino. Il vino lo uccide, mentre lei non ne risente.',
    },
  },
  melStannisFeast: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king at whose right hand she sits, in the place of honor. His queen says the flames have shown her Renly dead.',
      it: 'Il re alla cui destra siede, al posto d’onore. La regina dice che le fiamme le hanno mostrato Renly morto.',
    },
  },
  melSelyseConvert: {
    character: 'selyse-baratheon',
    type: { en: 'Convert', it: 'Convertita' },
    summary: {
      en: 'The queen she has converted to the worship of R’hllor. Selyse says the Lord of Light will give Stannis an army.',
      it: 'La regina che ha convertito al culto di R’hllor. Selyse dice che il Signore della Luce darà un esercito a Stannis.',
    },
  },
  melStannisAzor: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she names Azor Ahai reborn, after he draws a burning sword from the fire. He means to find out how much power she has.',
      it: 'Il re che proclama Azor Ahai tornato, dopo che estrae una spada ardente dal fuoco. Lui vuole scoprire quanto potere abbia.',
    },
  },
  melSelyseChant: {
    character: 'selyse-baratheon',
    type: { en: 'Convert', it: 'Convertita' },
    summary: {
      en: 'The queen who answers her prayers as the statues burn.',
      it: 'La regina che risponde alle sue preghiere mentre le statue bruciano.',
    },
  },
  melStannisPavilion: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who sleeps only when she soothes him, and who lets her share his pavilion. He sends her beneath Storm’s End.',
      it: 'Il re che dorme solo quando lei lo calma, e che le fa dividere il padiglione. La manda sotto Capo Tempesta.',
    },
  },
  melDavosAccuser: {
    character: 'davos-seaworth',
    type: { en: 'Accuser', it: 'Accusatore' },
    summary: {
      en: 'The knight who rows her under Storm’s End. He calls her a liar and says she killed Cressen and Renly, then watches her give birth to a shadow.',
      it: 'Il cavaliere che la porta in barca sotto Capo Tempesta. La chiama bugiarda e dice che è stata lei a uccidere Cressen e Renly, poi la vede partorire un’ombra.',
    },
  },

  // Davos, the show
  davStannisAlliance: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he serves. He urges him to ally with Renly, and Stannis refuses.',
      it: 'Il re che serve. Lo esorta ad allearsi con Renly, ma Stannis rifiuta.',
    },
  },
  davCressenPoison: {
    character: 'cressen',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester who asks him to help turn Stannis from Melisandre. Davos sees him drop the poison in the cup and tries to stop him.',
      it: 'Il vecchio maestro che gli chiede aiuto per allontanare Stannis da Melisandre. Davos lo vede versare il veleno nella coppa e cerca di fermarlo.',
    },
  },
  davMelisandreFire: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who has Stannis’s ear. When Cressen asks him to act against her, Davos says it is not the time.',
      it: 'La sacerdotessa rossa che ha l’orecchio di Stannis. Quando Cressen gli chiede di agire contro di lei, Davos risponde che non è il momento.',
    },
  },
  davSalladhorRecruit: {
    character: 'salladhor-saan',
    type: { en: 'Pirate', it: 'Pirata' },
    summary: {
      en: 'The pirate from Lys he recruits for Stannis, with his thirty ships.',
      it: 'Il pirata di Lys che recluta per Stannis, con le sue trenta navi.',
    },
  },
  davMatthosRead: {
    character: 'matthos-seaworth',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, who urges him to learn to read so he can study the holy texts of the Lord of Light. Davos puts his faith in Stannis instead.',
      it: 'Suo figlio, che lo spinge a imparare a leggere per studiare i testi sacri del Signore della Luce. Davos preferisce avere fede in Stannis.',
    },
  },
  davMelisandreCave: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess he rows to the caves, where he watches her give birth to a shadow. He tells Stannis to leave her out of the attack.',
      it: 'La sacerdotessa rossa che porta in barca alle grotte, dove la vede partorire un’ombra. Dice a Stannis di lasciarla fuori dall’attacco.',
    },
  },
  davStannisFleet: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he challenges over Melisandre’s magic. Stannis gives him command of his fleet.',
      it: 'Il re che sfida sulla magia di Melisandre. Stannis gli affida il comando della flotta.',
    },
  },
  davMatthosDead: {
    character: 'matthos-seaworth',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, killed when the wildfire burned Stannis’s fleet.',
      it: 'Suo figlio, morto quando l’altofuoco ha incendiato la flotta di Stannis.',
    },
  },
  davStannisHand: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who offered him the Hand once he takes the throne. Davos goes overboard when the wildfire destroys his ship.',
      it: 'Il re che gli ha offerto il posto di Primo Cavaliere una volta preso il trono. Davos finisce in acqua quando l’altofuoco distrugge la sua nave.',
    },
  },
  // Davos, the books
  davStannisReport: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he came back to in the night to report that the stormlords have gone over to Renly.',
      it: 'Il re da cui è tornato nella notte per riferire che i lord delle Terre della Tempesta sono passati con Renly.',
    },
  },
  davCressenSeat: {
    character: 'cressen',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester Stannis casts aside. Davos alone offers him a seat at the feast, and tries to stop him when he poisons a cup.',
      it: 'Il vecchio maestro che Stannis mette da parte. Solo Davos gli offre un posto al banchetto, e cerca di fermarlo quando avvelena una coppa.',
    },
  },
  davMelisandreFlames: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who sits at Stannis’s right hand. Davos says she has seen victory in her flames, and that they are about fool’s business.',
      it: 'La sacerdotessa rossa seduta alla destra di Stannis. Davos dice che ha visto la vittoria nelle sue fiamme, e che stanno facendo una follia.',
    },
  },
  davStannisKnight: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who made him a knight. Davos tells him he does not know the new god, but knew the ones that were burned.',
      it: 'Il re che lo ha fatto cavaliere. Davos gli dice di non conoscere il nuovo dio, ma di conoscere quelli che sono stati bruciati.',
    },
  },
  davSalladhorInn: {
    character: 'salladhor-saan',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The pirate from Lys he finds at an inn, a partner from his smuggling days. He promises him gold from King’s Landing.',
      it: 'Il pirata di Lys che trova in una locanda, un socio dei tempi del contrabbando. Gli promette dell’oro di Approdo del Re.',
    },
  },
  davMelisandreBurning: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who burns the Seven. Davos watches, and tells Salladhor that his god is King Stannis.',
      it: 'La sacerdotessa rossa che brucia i Sette. Davos guarda, e dice a Salladhor che il suo dio è re Stannis.',
    },
  },
  davStannisRow: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who sends him to row Melisandre under Storm’s End. Davos advises him to strike at King’s Landing at once.',
      it: 'Il re che gli ordina di portare in barca Melisandre sotto Capo Tempesta. Davos gli consiglia di colpire subito Approdo del Re.',
    },
  },
  davMelisandreRow: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess he rows into the cavern under Storm’s End. He calls her a liar and watches her give birth to a shadow.',
      it: 'La sacerdotessa rossa che porta in barca nella caverna sotto Capo Tempesta. La chiama bugiarda e la vede partorire un’ombra.',
    },
  },
  davCortnay: {
    character: 'cortnay-penrose',
    type: { en: 'Respected foe', it: 'Avversario rispettato' },
    summary: {
      en: 'The castellan who kept his faith, unlike the new lords in Stannis’s army. Davos says he respects him.',
      it: 'Il castellano che ha mantenuto la sua fede, a differenza dei nuovi lord dell’esercito di Stannis. Davos dice di rispettarlo.',
    },
  },
  davMatthosBetha: {
    character: 'matthos-seaworth',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, second on the Black Betha. The wildfire destroys the ship and kills him.',
      it: 'Suo figlio, secondo a bordo della Black Betha. L’altofuoco distrugge la nave e lo uccide.',
    },
  },
  davStannisShore: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king waiting with his host on the south shore. Davos is glad he sent Melisandre back to Dragonstone.',
      it: 'Il re che aspetta con il suo esercito sulla riva sud. Davos è contento che abbia rimandato Melisandre a Roccia del Drago.',
    },
  },

  // Cressen, the show
  creMelisandrePoison: {
    character: 'melisandre',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The red priestess he feared was leading Stannis into a war he could not win. He shared a cup of poisoned wine with her, and died of it while she was unaffected.',
      it: 'La sacerdotessa rossa che temeva stesse portando Stannis in una guerra che non poteva vincere. Ha diviso con lei una coppa di vino avvelenato, ed è morto mentre lei non ne ha risentito.',
    },
  },
  creStannisShow: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he served, whom he feared Melisandre was leading into a war he could not win.',
      it: 'Il re che ha servito, e che temeva Melisandre stesse portando in una guerra che non poteva vincere.',
    },
  },
  // Stannis dies in "Mother’s Mercy" (50) (#2718).
  creStannis50: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king he served, whom he feared Melisandre was leading into a war he could not win.',
      it: 'Il re che ha servito, e che temeva Melisandre stesse portando in una guerra che non poteva vincere.',
    },
  },
  creDavosHelp: {
    character: 'davos-seaworth',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The knight he asked to help him step in. Davos said it was not the right time, then saw him poison the cup.',
      it: 'Il cavaliere a cui ha chiesto di aiutarlo a intervenire. Davos ha detto che non era il momento, poi lo ha visto avvelenare la coppa.',
    },
  },
  // Cressen, the books
  creStannisBook: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The lord he raised as a boy, now a king. Stannis refused every alliance he proposed, and gave his duties to another maester.',
      it: 'Il lord che ha cresciuto fin da ragazzo, ora re. Stannis ha rifiutato ogni alleanza da lui proposta e ha affidato i suoi compiti a un altro maestro.',
    },
  },
  creMelisandreBook: {
    character: 'melisandre',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The red priestess he means to silence. He poisoned a cup at the feast and drank it with her, and died while she was unaffected.',
      it: 'La sacerdotessa rossa che vuole mettere a tacere. Ha avvelenato una coppa al banchetto e l’ha bevuta con lei, ed è morto mentre lei non ne ha risentito.',
    },
  },
  creDavosBook: {
    character: 'davos-seaworth',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The knight who alone offered him a seat at the feast. Cressen dropped the poison into Davos’s cup, and Davos tried to stop him.',
      it: 'L’unico cavaliere che gli ha offerto un posto al banchetto. Cressen ha lasciato cadere il veleno nella coppa di Davos, e Davos ha cercato di fermarlo.',
    },
  },
  creShireen: {
    character: 'shireen-baratheon',
    type: { en: 'Charge', it: 'Protetta' },
    summary: {
      en: 'The princess he comforted, and to whom he showed the white raven. He thought her the saddest child he had known.',
      it: 'La principessa che ha consolato, e a cui ha mostrato il corvo bianco. La considerava la bambina più triste che avesse mai conosciuto.',
    },
  },
  creSelyse: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen who argued with Stannis in front of him, and who followed the red priestess’s god.',
      it: 'La regina che ha discusso con Stannis davanti a lui, e che seguiva il dio della sacerdotessa rossa.',
    },
  },

  // Matthos, the show
  matStannisLetter: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king whose letter he reads aloud, claiming the throne.',
      it: 'Il re di cui legge ad alta voce la lettera con cui rivendica il trono.',
    },
  },
  matDavosLetter: {
    character: 'davos-seaworth',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, a knight in Stannis’s service, who hears him read the king’s letter.',
      it: 'Suo padre, un cavaliere al servizio di Stannis, che lo ascolta leggere la lettera del re.',
    },
  },
  matDavosRead: {
    character: 'davos-seaworth',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, whom he urges to learn to read so he can study the holy texts of the Lord of Light.',
      it: 'Suo padre, che spinge a imparare a leggere per studiare i testi sacri del Signore della Luce.',
    },
  },
  matSalladhor: {
    character: 'salladhor-saan',
    type: { en: 'Pirate', it: 'Pirata' },
    summary: {
      en: 'The pirate from Lys whom Davos recruits with his thirty ships. The two trade barbs about what he wants from the war.',
      it: 'Il pirata di Lys che Davos recluta con le sue trenta navi. I due si scambiano frecciate su ciò che lui vuole dalla guerra.',
    },
  },
  matMelisandre: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who whispers to him that death by fire is the purest death.',
      it: 'La sacerdotessa rossa che gli sussurra che la morte nel fuoco è la più pura.',
    },
  },
  matDavosDead: {
    character: 'davos-seaworth',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, whose ship the wildfire destroys. Matthos dies in the burning of the fleet.',
      it: 'Suo padre, la cui nave viene distrutta dall’altofuoco. Matthos muore nell’incendio della flotta.',
    },
  },
  // Matthos, the books
  matDavosBetha: {
    character: 'davos-seaworth',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who captains the Black Betha. Matthos is second on the ship when the wildfire destroys it and kills him.',
      it: 'Suo padre, capitano della Black Betha. Matthos è il secondo a bordo quando l’altofuoco distrugge la nave e lo uccide.',
    },
  },

  // Salladhor, the show
  salDavosFleet: {
    character: 'davos-seaworth',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'The knight who brings him and his thirty ships into Stannis’s service.',
      it: 'Il cavaliere che porta lui e le sue trenta navi al servizio di Stannis.',
    },
  },
  salStannisFleet: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he agrees to sail for, with all thirty of his ships.',
      it: 'Il re per cui accetta di salpare, con tutte e trenta le sue navi.',
    },
  },
  salMatthos: {
    character: 'matthos-seaworth',
    type: { en: 'Critic', it: 'Critico' },
    summary: {
      en: 'Davos’s son, who tells him the war is not about what he wants. They trade insults.',
      it: 'Il figlio di Davos, che gli dice che la guerra non riguarda ciò che vuole lui. Si scambiano insulti.',
    },
  },
  // Salladhor, the books
  salDavosBook: {
    character: 'davos-seaworth',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The smuggler turned knight who brought him into Stannis’s cause. He asks which god Davos serves, and says he will remember the answer.',
      it: 'Il contrabbandiere diventato cavaliere che lo ha portato dalla parte di Stannis. Gli chiede quale dio serva, e dice che ricorderà la risposta.',
    },
  },
  salStannisBook: {
    character: 'stannis-baratheon',
    type: { en: 'Employer', it: 'Datore di lavoro' },
    summary: {
      en: 'The king who owes him gold for his fleet. He asks Davos to remind Stannis that thirty thousand more dragons are due.',
      it: 'Il re che gli deve dell’oro per la sua flotta. Chiede a Davos di ricordare a Stannis che sono dovuti altri trentamila draghi.',
    },
  },

  // Selyse, the books
  selStannis: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king her husband. She argues that he should not have to beg for help, and that the Lord of Light will give him an army.',
      it: 'Il re suo marito. Sostiene che non dovrebbe mendicare aiuto, e che il Signore della Luce gli darà un esercito.',
    },
  },
  selMelisandre: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who has converted her to the Lord of Light. Selyse says Melisandre has seen Renly dead in the flames.',
      it: 'La sacerdotessa rossa che l’ha convertita al Signore della Luce. Selyse dice che Melisandre ha visto Renly morto nelle fiamme.',
    },
  },
  selShireen: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter, who repeats that her mother says the white raven means it is not summer anymore.',
      it: 'Sua figlia, che ripete che la madre dice che il corvo bianco significa che l’estate è finita.',
    },
  },

  // Shireen, the books
  shiCressen: {
    character: 'cressen',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester who shows her the white raven, and tells her the comet will be gone soon.',
      it: 'Il vecchio maestro che le mostra il corvo bianco, e le dice che la cometa sparirà presto.',
    },
  },
  shiSelyse: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, who says the white raven means it is not summer anymore.',
      it: 'Sua madre, che dice che il corvo bianco significa che l’estate è finita.',
    },
  },
  shiMelisandre: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red woman, who tells her the comet in the sky is dragon’s breath.',
      it: 'La donna rossa, che le dice che la cometa nel cielo è il fiato del drago.',
    },
  },
  shiStannis: {
    character: 'stannis-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, now a king, which makes her a princess.',
      it: 'Suo padre, ora re, il che fa di lei una principessa.',
    },
  },

  // Brienne, the show
  briRenlyGuard: {
    character: 'renly-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who makes her one of his Kingsguard after she wins his tourney.',
      it: 'Il re che la nomina nella sua guardia reale dopo la vittoria al suo torneo.',
    },
  },
  briCatelynName: {
    character: 'catelyn-stark',
    type: { en: 'Envoy', it: 'Inviata' },
    summary: {
      en: 'Robb Stark’s envoy, whom she asks to call her just Brienne.',
      it: 'L’inviata di Robb Stark, a cui chiede di chiamarla solo Brienne.',
    },
  },
  briLorasMelee: {
    character: 'loras-tyrell',
    type: { en: 'Opponent', it: 'Avversario' },
    summary: {
      en: 'The knight she defeats in the melee, to win her place in the king’s guard.',
      it: 'Il cavaliere che sconfigge nella mischia, per conquistare il suo posto nella guardia del re.',
    },
  },
  // Renly dies in "The Ghost of Harrenhal" (15) (#2718).
  briRenlyDeadShow: {
    character: 'renly-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Renly, then the king she guards. He is killed in his tent, and she is blamed for it.',
      it: 'Renly, allora il re che Brienne protegge. Viene ucciso nella sua tenda, e la colpa ricade su di lei.',
    },
  },
  briCatelynFealty: {
    character: 'catelyn-stark',
    type: { en: 'Lady', it: 'Signora' },
    summary: {
      en: 'The lady who flees the camp with her after Renly’s death. Brienne swears her fealty.',
      it: 'La signora con cui fugge dall’accampamento dopo la morte di Renly. Brienne le giura fedeltà.',
    },
  },
  briJaime: {
    character: 'jaime-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The Kingslayer, whom Catelyn sends her to escort to King’s Landing in exchange for her daughters.',
      it: 'Lo Sterminatore di Re, che Catelyn le affida perché lo scorti ad Approdo del Re in cambio delle sue figlie.',
    },
  },
  // Brienne, the books
  briRenlyTourney: {
    character: 'renly-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who names her champion of his tourney. She asks to join his Rainbow Guard, and pledges her life to him.',
      it: 'Il re che la proclama campionessa del suo torneo. Lei chiede di entrare nella sua Guardia Arcobaleno, e gli giura la sua vita.',
    },
  },
  briCatelynKneel: {
    character: 'catelyn-stark',
    type: { en: 'Envoy', it: 'Inviata' },
    summary: {
      en: 'The envoy of the King in the North. Brienne tells her she should kneel and call Renly Your Grace.',
      it: 'L’inviata del Re del Nord. Brienne le dice che dovrebbe inginocchiarsi e chiamare Renly Vostra Grazia.',
    },
  },
  briLorasYield: {
    character: 'loras-tyrell',
    type: { en: 'Opponent', it: 'Avversario' },
    summary: {
      en: 'The knight she brings down and forces to yield, to win the tourney.',
      it: 'Il cavaliere che abbatte e costringe ad arrendersi, per vincere il torneo.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  briRenlyDeadBook: {
    character: 'renly-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Renly, then king, whom she is arming when a shadow cuts his throat. His guards think she killed him.',
      it: 'Renly, allora re, che Brienne sta armando quando un’ombra gli taglia la gola. Le guardie di Renly credono che sia stata Brienne.',
    },
  },
  briCatelynFlight: {
    character: 'catelyn-stark',
    type: { en: 'Lady', it: 'Signora' },
    summary: {
      en: 'The lady who flees the camp with her after the killing.',
      it: 'La signora con cui fugge dall’accampamento dopo l’omicidio.',
    },
  },
  briStannis: {
    character: 'stannis-baratheon',
    type: { en: 'Sworn enemy', it: 'Nemico giurato' },
    summary: {
      en: 'The king she swears to kill with Renly’s sword, though she saw nothing.',
      it: 'Il re che giura di uccidere con la spada di Renly, anche se non ha visto nulla.',
    },
  },
  briCatelynSworn: {
    character: 'catelyn-stark',
    type: { en: 'Liege lady', it: 'Signora' },
    summary: {
      en: 'The lady who takes her as her sworn sword, to keep her from doing anything foolish.',
      it: 'La signora che la prende come spada giurata, per impedirle di fare sciocchezze.',
    },
  },

  // Margaery, the show
  marRenlyBed: {
    character: 'renly-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. She tries to seduce him, and takes his refusal in stride, as long as there is an heir.',
      it: 'Il re che ha sposato. Cerca di sedurlo, e prende con calma il suo rifiuto, purché ci sia un erede.',
    },
  },
  marLorasFetch: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who goes to fetch her for Renly. She suggests including him.',
      it: 'Suo fratello, che va a chiamarla per Renly. Lei propone di includerlo.',
    },
  },
  marCatelyn: {
    character: 'catelyn-stark',
    type: { en: 'Envoy', it: 'Inviata' },
    summary: {
      en: 'Robb Stark’s envoy, to whom Renly introduces her as his new wife.',
      it: 'L’inviata di Robb Stark, a cui Renly la presenta come sua nuova moglie.',
    },
  },
  marRenlyDeadShow: {
    character: 'renly-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married, killed in his tent. Afterwards she says that if he was not a king she was not a queen, and that she wants to be the Queen.',
      it: 'Il re che ha sposato, ucciso nella sua tenda. Poi dice che se lui non era re lei non era regina, e che vuole essere la Regina.',
    },
  },
  marLorasHome: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who rides with her and the Tyrell host for Highgarden after Renly’s death.',
      it: 'Suo fratello, che dopo la morte di Renly cavalca con lei e l’esercito dei Tyrell verso Alto Giardino.',
    },
  },
  marLorasAsks: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who asks the king for her hand to unite their houses.',
      it: 'Suo fratello, che chiede la sua mano al re per unire le loro casate.',
    },
  },
  marJoffreyShow: {
    character: 'joffrey-baratheon',
    type: { en: 'Intended husband', it: 'Promesso sposo' },
    summary: {
      en: 'The king who agrees to wed her, setting aside his betrothal to Sansa Stark.',
      it: 'Il re che accetta di sposarla, mettendo da parte il fidanzamento con Sansa Stark.',
    },
  },
  // Margaery, the books
  marRenlyFeast: {
    character: 'renly-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. At the feast he feeds her choice morsels and kisses her lightly.',
      it: 'Il re che ha sposato. Al banchetto la imbocca con bocconi scelti e la bacia con leggerezza.',
    },
  },
  marCatelynCondolences: {
    character: 'catelyn-stark',
    type: { en: 'Envoy', it: 'Inviata' },
    summary: {
      en: 'The envoy of the King in the North, to whom she offers her condolences for her husband’s death.',
      it: 'L’inviata del Re del Nord, a cui porge le condoglianze per la morte del marito.',
    },
  },
  marRenlyDeadBook: {
    character: 'renly-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married, killed in his tent the night before the battle.',
      it: 'Il re che ha sposato, ucciso nella sua tenda la notte prima della battaglia.',
    },
  },
  marJoffreyBook: {
    character: 'joffrey-baratheon',
    type: { en: 'Intended husband', it: 'Promesso sposo' },
    summary: {
      en: 'The king her brother asks to marry her. The High Septon voids his betrothal to Sansa Stark, and she is to wed him instead.',
      it: 'Il re che suo fratello chiede di farle sposare. L’Alto Septon dichiara nullo il suo fidanzamento con Sansa Stark, e sarà lei a sposarlo.',
    },
  },

  // Mace, the books
  macJoffrey: {
    character: 'joffrey-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who presents him with his sons among the heroes of the Blackwater, and gives him a seat on the small council.',
      it: 'Il re che lo presenta con i suoi figli tra gli eroi delle Acque Nere, e gli dà un seggio nel concilio ristretto.',
    },
  },
  macLoras: {
    character: 'loras-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, whom the king names to the Kingsguard.',
      it: 'Suo figlio, che il re nomina nella Guardia reale.',
    },
  },

  // Cortnay, the books
  corStannisParley: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The king besieging Storm’s End. Cortnay scorns him and his new allies, refuses to yield, and challenges him to single combat.',
      it: 'Il re che assedia Capo Tempesta. Cortnay disprezza lui e i suoi nuovi alleati, rifiuta di cedere, e lo sfida a duello.',
    },
  },
  corStannisFallen: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The king who besieged Storm’s End. The castle has fallen to him, and Cortnay is dead.',
      it: 'Il re che ha assediato Capo Tempesta. Il castello è caduto in mano sua, e Cortnay è morto.',
    },
  },
} satisfies Record<string, Relationship>

/** Episode numbers on a `source: 'chapter'` entry only order it, as on the records. */
/**
 * The Winterfell and Iron Islands cast of stage 2 (#1482): the new characters'
 * own cards. Season 1's characters who return to Winterfell or Pyke have their
 * stage-2 cards in `season-1.relationships.ts`.
 */
const winterfell = {
  balTheonShow: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His youngest son, back after nine years as a ward of the Starks. Balon doubts his loyalty and refuses Robb’s offer of a crown.',
      it: 'Il figlio minore, tornato dopo nove anni da pupillo degli Stark. Balon dubita della sua lealtà e rifiuta l’offerta di una corona fatta da Robb.',
    },
  },
  balAshaShow: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, whom he greets warmly in front of Theon. He sets her above his son.',
      it: 'Sua figlia, che saluta con calore davanti a Theon. La mette al di sopra del figlio.',
    },
  },
  balTheonWar: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, who asks him to rethink the attack on the North. Balon hits him and gives him a single ship to raid the fishing villages of the coast.',
      it: 'Suo figlio, che gli chiede di ripensare all’attacco al Nord. Balon lo colpisce e gli affida una sola nave per razziare i villaggi di pescatori della costa.',
    },
  },
  balAshaWar: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, whom he puts in command of thirty ships and sends to take Deepwood Motte.',
      it: 'Sua figlia, a cui dà il comando di trenta navi e che manda a prendere Deepwood Motte.',
    },
  },
  balTheonBook: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, back after ten years as the Starks’ ward. Balon burns Robb’s letter and strikes Theon when he protests: a crown that is given can be taken away, so he will win his by conquest.',
      it: 'Suo figlio, tornato dopo dieci anni da pupillo degli Stark. Balon brucia la lettera di Robb e colpisce Theon quando protesta: una corona regalata può essere ripresa, e lui conquisterà la sua con la forza.',
    },
  },
  balAeronBook: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, the priest of the Drowned God. He meets Theon at Lordsport, on Balon’s orders to keep it quiet.',
      it: 'Suo fratello, sacerdote del Dio Abissale. Accoglie Theon a Lordsport in segreto, per ordine di Balon.',
    },
  },
  balTheonPlan: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, whom he will not hear out. He gives Theon eight ships to raid the coast, with his uncle Aeron beside him.',
      it: 'Suo figlio, che non vuole ascoltare. Gli affida otto navi per razziare la costa, con lo zio Aeron al suo fianco.',
    },
  },
  balAshaBook: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, seated at his right hand at the feast. He gives her thirty ships and picked men to take Deepwood Motte.',
      it: 'Sua figlia, seduta alla sua destra al banchetto. Le dà trenta navi e uomini scelti per prendere Deepwood Motte.',
    },
  },
  balVictarion: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, who leads the main attack. Victarion is to take Moat Cailin and shut Robb out of the North.',
      it: 'Suo fratello minore, che guida l’attacco principale. Victarion deve prendere Moat Cailin e chiudere il Nord a Robb.',
    },
  },
  balAeronPlan: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother the priest, who sits with them in the solar and goes with Theon on the raid.',
      it: 'Suo fratello, il sacerdote, che siede con loro nel solario e accompagna Theon nell’incursione.',
    },
  },
  ashBalonShow: {
    character: 'balon-greyjoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who greets her warmly in front of Theon and rates her above him.',
      it: 'Suo padre, che la saluta con calore davanti a Theon e la stima più di lui.',
    },
  },
  ashTheonShow: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, back from the Starks. She guides him to Pyke without saying who she is while he tries to seduce her.',
      it: 'Suo fratello, tornato dagli Stark. Lo guida a Pyke senza dirgli chi è, mentre lui cerca di sedurla.',
    },
  },
  ashTheonWinterfellShow: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who holds Winterfell. She tells him it is too far from the sea to keep and asks him to come home with her. He refuses.',
      it: 'Suo fratello, che tiene Grande Inverno. Gli dice che è troppo lontano dal mare per difenderlo e gli chiede di tornare a casa con lei. Lui rifiuta.',
    },
  },
  ashTheonBook: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who takes her for a stranger named Esgred and flirts with her on the ride to Pyke. She lets him, then shows him up at the feast.',
      it: 'Suo fratello, che la scambia per una certa Esgred e flirta con lei durante il viaggio fino a Pyke. Lei lo lascia fare, poi lo umilia al banchetto.',
    },
  },
  ashBalonBook: {
    character: 'balon-greyjoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who seats her at his right hand and gives her thirty ships to take Deepwood Motte.',
      it: 'Suo padre, che la fa sedere alla sua destra e le dà trenta navi per prendere Deepwood Motte.',
    },
  },
  ashVictarion: {
    character: 'victarion-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who is to lead the main attack at Moat Cailin while she takes Deepwood Motte.',
      it: 'Suo zio, che deve guidare l’attacco principale a Moat Cailin mentre lei prende Deepwood Motte.',
    },
  },
  ashAeron: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the priest of the Drowned God, who is to go on the raid with Theon.',
      it: 'Suo zio, il sacerdote del Dio Abissale, che andrà in incursione con Theon.',
    },
  },
  ashTheonWinterfellBook: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who calls himself Prince of Winterfell. She tells him the wise course was to raze the castle and take the Stark boys to Pyke, and asks him to leave with her. He will not.',
      it: 'Suo fratello, che si fa chiamare principe di Grande Inverno. Gli dice che la scelta saggia era radere al suolo il castello e portare a Pyke i ragazzi Stark, e gli chiede di andarsene con lei. Lui non vuole.',
    },
  },
  ashTheon193: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who then called himself Prince of Winterfell. She tells him the wise course was to raze the castle and take the Stark boys to Pyke, and asks him to leave with her. He will not.',
      it: 'Suo fratello, che allora si faceva chiamare principe di Grande Inverno. Gli dice che la scelta saggia era radere al suolo il castello e portare a Pyke i ragazzi Stark, e gli chiede di andarsene con lei. Lui non vuole.',
    },
  },
  ashDagmerBook: {
    character: 'dagmer',
    type: { en: 'Raider', it: 'Predone' },
    summary: {
      en: 'The ironborn captain who lost the fight at Torrhen’s Square. She knows before Theon does that he is leading the survivors back to the coast.',
      it: 'Il capitano degli uomini di ferro che ha perso lo scontro a Piazza di Torrhen. Lei sa prima di Theon che sta riportando i superstiti verso la costa.',
    },
  },
  aerTheon85: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His nephew, whom he meets at Lordsport and escorts to Pyke. He tells Theon that Balon will never hand the isles to a man the Starks raised.',
      it: 'Suo nipote, che incontra a Lordsport e accompagna a Pyke. Gli dice che Balon non consegnerà mai le isole a un uomo cresciuto dagli Stark.',
    },
  },
  aerBalon85: {
    character: 'balon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, the lord of the Iron Islands. Aeron brings Theon to his castle at sunset and leaves at once.',
      it: 'Suo fratello, il lord delle Isole di Ferro. Al tramonto porta Theon al suo castello e se ne va subito.',
    },
  },
  aerBalon98: {
    character: 'balon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, who calls him to the solar to hear the plan for the war.',
      it: 'Suo fratello, che lo convoca nel solario per ascoltare il piano di guerra.',
    },
  },
  aerVictarion: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, who sits with them in the solar and is to lead the main attack.',
      it: 'Suo fratello, che siede con loro nel solario e deve guidare l’attacco principale.',
    },
  },
  aerTheon98: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His nephew, whose new ship he is to bless. Aeron sails with Theon on the raid on the coast.',
      it: 'Suo nipote, la cui nuova nave dovrà benedire. Aeron salpa con Theon per l’incursione sulla costa.',
    },
  },
  aerAsha: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'His niece, who is to take thirty ships to Deepwood Motte.',
      it: 'Sua nipote, che deve prendere Deepwood Motte con trenta navi.',
    },
  },
  aerTheon111: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His nephew and commander. Aeron insists that the northern captive be given to the Drowned God by drowning, and Theon gives in.',
      it: 'Suo nipote e comandante. Aeron vuole che il prigioniero del Nord sia offerto al Dio Abissale per annegamento, e Theon cede.',
    },
  },
  vicBalon: {
    character: 'balon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His older brother, who lays out the war in the solar. Victarion is to lead the main attack toward Moat Cailin.',
      it: 'Suo fratello maggiore, che nel solario espone il piano di guerra. Victarion guiderà l’attacco principale verso Moat Cailin.',
    },
  },
  vicAeron: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, the priest of the Drowned God, who sits with them in the solar.',
      it: 'Suo fratello, sacerdote del Dio Abissale, che siede con loro nel solario.',
    },
  },
  vicTheon: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His nephew, who has borrowed Victarion’s steersman for his new ship.',
      it: 'Suo nipote, che ha preso in prestito il suo timoniere per la sua nuova nave.',
    },
  },
  vicAsha: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'His niece, who takes thirty ships to Deepwood Motte while he goes for Moat Cailin.',
      it: 'Sua nipote, che prende Deepwood Motte con trenta navi mentre lui va a Moat Cailin.',
    },
  },
  dagTheonShow15: {
    character: 'theon-greyjoy',
    type: { en: 'Young captain', it: 'Giovane capitano' },
    summary: {
      en: 'Balon’s son, put in command of the ship. Dagmer tells him the crew will not respect him until he proves himself, and they settle on a raid on Torrhen’s Square.',
      it: 'Il figlio di Balon, messo al comando della nave. Dagmer gli dice che la ciurma non lo rispetterà finché non si sarà messo alla prova, e scelgono un attacco a Piazza di Torrhen.',
    },
  },
  dagTheonShow16: {
    character: 'theon-greyjoy',
    type: { en: 'Young commander', it: 'Giovane comandante' },
    summary: {
      en: 'The young lord who takes Winterfell. Dagmer tells him he must put Rodrik to death or lose his crew’s respect.',
      it: 'Il giovane lord che prende Grande Inverno. Dagmer gli dice che deve far giustiziare Rodrik o perdere il rispetto dei suoi uomini.',
    },
  },
  dagRodrikShow: {
    character: 'rodrik-cassel',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The Winterfell knight taken on his way back from Torrhen’s Square. Dagmer insisted Theon execute him, and Theon needed four blows to do it.',
      it: 'Il cavaliere di Grande Inverno catturato mentre tornava da Piazza di Torrhen. Dagmer ha preteso che Theon lo giustiziasse, e a Theon sono serviti quattro colpi.',
    },
  },
  dagTheonShow20: {
    character: 'theon-greyjoy',
    type: { en: 'Young commander', it: 'Giovane comandante' },
    summary: {
      en: 'The prince whose men turn on him. Dagmer knocks him out so that the ironmen can deliver him to the Bolton army.',
      it: 'Il principe tradito dai suoi uomini. Dagmer lo stordisce perché gli uomini di ferro possano consegnarlo all’esercito dei Bolton.',
    },
  },
  dagLuwinShow: {
    character: 'luwin',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who tries to stop the ironmen from taking Theon. Dagmer stabs him with a spear.',
      it: 'Il maestro che cerca di impedire agli uomini di ferro di portare via Theon. Dagmer lo trafigge con una lancia.',
    },
  },
  dagTheonBook: {
    character: 'theon-greyjoy',
    type: { en: 'Young commander', it: 'Giovane comandante' },
    summary: {
      en: 'Balon’s son, who takes him below deck aboard Foamdrinker and tells him to march on Torrhen’s Square and build siege engines, to draw Ser Rodrik out of Winterfell.',
      it: 'Il figlio di Balon, che lo porta sottocoperta sulla Foamdrinker e gli ordina di marciare su Piazza di Torrhen e costruire macchine d’assedio, per far uscire ser Rodrik da Grande Inverno.',
    },
  },
  dagBalonBook: {
    character: 'balon-greyjoy',
    type: { en: 'Lord', it: 'Signore' },
    summary: {
      en: 'The lord whose best man he says he has always been. He tells Theon that Balon has come to rely on Asha, who has never failed him.',
      it: 'Il lord di cui dice di essere sempre stato l’uomo migliore. Dice a Theon che Balon si è abituato a contare su Asha, che non l’ha mai deluso.',
    },
  },
  dagAeronBook: {
    character: 'aeron-greyjoy',
    type: { en: 'Priest', it: 'Sacerdote' },
    summary: {
      en: 'Balon’s brother, who raids the coast under Theon. Theon means to give him six ships while Dagmer goes on to Torrhen’s Square.',
      it: 'Il fratello di Balon, che razzia la costa agli ordini di Theon. Theon vuole dargli sei navi mentre Dagmer prosegue verso Piazza di Torrhen.',
    },
  },
  dagTheonBook130: {
    character: 'theon-greyjoy',
    type: { en: 'Young commander', it: 'Giovane comandante' },
    summary: {
      en: 'The prince who sent him against Torrhen’s Square. Dagmer lost the fight there and is leading the survivors back to the coast.',
      it: 'Il principe che lo ha mandato contro Piazza di Torrhen. Dagmer ha perso lo scontro e sta riportando i superstiti verso la costa.',
    },
  },
  dagAshaBook130: {
    character: 'asha-greyjoy',
    type: { en: 'Balon’s daughter', it: 'Figlia di Balon' },
    summary: {
      en: 'Balon’s daughter, who already knows he is leading the survivors back to the coast, before Theon does.',
      it: 'La figlia di Balon, che sa già, prima di Theon, che sta riportando i superstiti verso la costa.',
    },
  },
  dagRodrikBook130: {
    character: 'rodrik-cassel',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The castellan of Winterfell, whom the siege at Torrhen’s Square drew out of the castle. Dagmer lost the fight there.',
      it: 'Il castellano di Grande Inverno, che l’assedio di Piazza di Torrhen ha attirato fuori dal castello. Dagmer ha perso lo scontro.',
    },
  },
  dagRodrikBook140: {
    character: 'rodrik-cassel',
    type: { en: 'Late castellan', it: 'Castellano defunto' },
    summary: {
      en: 'The castellan of Winterfell, whom the siege at Torrhen’s Square drew out of the castle. Dagmer lost the fight there.',
      it: 'Il castellano di Grande Inverno, che l’assedio di Piazza di Torrhen ha attirato fuori dal castello. Dagmer ha perso lo scontro.',
    },
  },
  lorTheon124: {
    character: 'theon-greyjoy',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The prince who holds Winterfell. With Urzen, Lorren shows him the guards killed at the Hunter’s Gate on the night Bran and Rickon vanish.',
      it: 'Il principe che tiene Grande Inverno. Insieme a Urzen, Lorren gli mostra le guardie uccise alla Porta del Cacciatore la notte in cui Bran e Rickon spariscono.',
    },
  },
  lorTheon140: {
    character: 'theon-greyjoy',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The prince he stays beside when the others leave. He tells Theon to put the castle folk to the sword before they turn on the ironborn.',
      it: 'Il principe a cui resta accanto quando gli altri se ne vanno. Dice a Theon di passare a fil di spada la gente del castello prima che si rivolti contro gli uomini di ferro.',
    },
  },
  lorWex140: {
    character: 'wex-pyke',
    type: { en: 'Fellow loyalist', it: 'Altro fedele' },
    summary: {
      en: 'Theon’s squire, who steps to Theon’s side first when he offers the men a choice. Lorren follows him.',
      it: 'Lo scudiero di Theon, che per primo passa dalla parte di Theon quando lui offre una scelta agli uomini. Lorren lo segue.',
    },
  },
  lorRodrik140: {
    character: 'rodrik-cassel',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The northern knight whose daughter Lorren shows on the wall, a noose round her neck, when Theon gives the signal.',
      it: 'Il cavaliere del Nord la cui figlia Lorren mostra sulle mura, con un cappio al collo, quando Theon dà il segnale.',
    },
  },
  lorTheon143: {
    character: 'theon-greyjoy',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The prince he stood by when the others left. After the sack, his body is among the dead at Winterfell.',
      it: 'Il principe a cui è rimasto accanto quando gli altri se ne sono andati. Dopo il saccheggio, il suo corpo è tra i morti di Grande Inverno.',
    },
  },
  wexTheon98: {
    character: 'theon-greyjoy',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The lord whose squire he is. When Theon learns that Esgred is his sister, Wex smirks, and Theon turns on him.',
      it: 'Il lord di cui è scudiero. Quando Theon scopre che Esgred è sua sorella, Wex ghigna, e Theon se la prende con lui.',
    },
  },
  wexTheon140: {
    character: 'theon-greyjoy',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'The lord he stands by. When Theon offers the ironborn the choice of leaving or dying beside him, Wex steps over to his side first.',
      it: 'Il lord al cui fianco resta. Quando Theon offre agli uomini di ferro la scelta tra andarsene e morire con lui, Wex è il primo a schierarsi dalla sua parte.',
    },
  },
  wexLorren140: {
    character: 'black-lorren',
    type: { en: 'Fellow loyalist', it: 'Altro fedele' },
    summary: {
      en: 'Another ironman who stays: Lorren follows him over to Theon’s side.',
      it: 'Un altro uomo di ferro che resta: Lorren lo segue dalla parte di Theon.',
    },
  },
  farTheon124: {
    character: 'theon-greyjoy',
    type: { en: 'Prince he serves', it: 'Principe che serve' },
    summary: {
      en: 'The prince who holds Winterfell. Theon asks whether the dogs could be on the wrong wolves, and Farlen says they could not.',
      it: 'Il principe che tiene Grande Inverno. Theon chiede se i cani possano seguire i lupi sbagliati, e Farlen risponde di no.',
    },
  },
  farBran: {
    character: 'bran-stark',
    type: { en: 'Young lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord of Winterfell, who once asked why the direwolves howl. Farlen told him they long for freedom.',
      it: 'Il giovane signore di Grande Inverno, che una volta gli ha chiesto perché i metalupi ululino. Farlen gli ha risposto che desiderano la libertà.',
    },
  },
  farTheon130: {
    character: 'theon-greyjoy',
    type: { en: 'Executioner', it: 'Boia' },
    summary: {
      en: 'The prince who beheaded him to blame someone for the deaths of three ironmen. It took Theon four blows.',
      it: 'Il principe che lo ha decapitato per avere un colpevole per la morte di tre uomini di ferro. A Theon sono serviti quattro colpi.',
    },
  },
  meeJojen95: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her younger brother. They kneel together to swear their father’s oath to the Starks, and he asks to see the direwolves.',
      it: 'Suo fratello minore. S’inginocchiano insieme per giurare agli Stark il giuramento del padre, e lui chiede di vedere i metalupi.',
    },
  },
  meeBran95: {
    character: 'bran-stark',
    type: { en: 'Lord she swears to', it: 'Signore a cui giura' },
    summary: {
      en: 'The boy who holds Winterfell for the King in the North. She brings him gifts of fish, frog and fowl, and he blushes when she catches him staring.',
      it: 'Il ragazzo che regge Grande Inverno per il Re del Nord. Gli porta in dono pesce, rana e volatili, e lui arrossisce quando lei lo sorprende a fissarla.',
    },
  },
  meeBran124: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord who vanishes from Winterfell the same night as she and Jojen. Theon’s trackers find their prints together.',
      it: 'Il giovane signore che sparisce da Grande Inverno la stessa notte di lei e di Jojen. Gli inseguitori di Theon trovano le loro tracce insieme.',
    },
  },
  meeJojen124: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, missing with her. Theon’s trackers find the prints of the two Reeds beside Hodor’s.',
      it: 'Suo fratello, scomparso con lei. Gli inseguitori di Theon trovano le impronte dei due Reed accanto a quelle di Hodor.',
    },
  },
  meeOsha124: {
    character: 'osha',
    type: { en: 'Fellow runaway', it: 'Altra fuggiasca' },
    summary: {
      en: 'The wildling woman who is missing with them, and whom Theon blames for freeing the wolves.',
      it: 'La donna dei bruti scomparsa con loro, che Theon ritiene responsabile della liberazione dei lupi.',
    },
  },
  meeBran143: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord she hides with in the crypts. They decide to go north together with her brother, Hodor and Summer.',
      it: 'Il giovane signore con cui si nasconde nelle cripte. Decidono di andare a nord insieme a suo fratello, a Hodor e a Estate.',
    },
  },
  meeJojen143: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who wakes Bran from three days of wolf dreams. He goes north with her.',
      it: 'Suo fratello, che sveglia Bran da tre giorni di sogni di lupo. Va a nord con lei.',
    },
  },
  meeHodor143: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who carries Bran and shifts the stone from the crypt door. He goes north with them.',
      it: 'Il gigante che porta Bran e sposta la pietra dalla porta della cripta. Va a nord con loro.',
    },
  },
  jojMeera95: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His elder sister, who speaks for them both. They swear their father’s oath to the Starks together.',
      it: 'Sua sorella maggiore, che parla per tutti e due. Insieme giurano agli Stark il giuramento del padre.',
    },
  },
  jojBran95: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord of Winterfell. Jojen asks him at once where the direwolves are.',
      it: 'Il giovane signore di Grande Inverno. Jojen gli chiede subito dove siano i metalupi.',
    },
  },
  jojSummer95: {
    character: 'summer-direwolf',
    type: { en: 'Direwolf', it: 'Metalupo' },
    summary: {
      en: 'Bran’s direwolf, which he touches in the godswood on the night of the feast. Jojen says Summer is stronger than he knows.',
      it: 'Il metalupo di Bran, che tocca nel parco degli dèi la notte del banchetto. Jojen dice che Estate è più forte di quanto creda.',
    },
  },
  jojBran102: {
    character: 'bran-stark',
    type: { en: 'Winged wolf', it: 'Lupo alato' },
    summary: {
      en: 'The boy he calls a winged wolf chained to the earth. He tells Bran a three-eyed crow is trying to free him, and that he must open his third eye.',
      it: 'Il ragazzo che chiama lupo alato incatenato alla terra. Dice a Bran che un corvo con tre occhi cerca di liberarlo, e che deve aprire il terzo occhio.',
    },
  },
  jojMeera102: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who steps between him and Summer when the wolf growls and then follows him up a tree.',
      it: 'Sua sorella, che si mette tra lui ed Estate quando il lupo ringhia e poi lo segue su un albero.',
    },
  },
  jojSummer102: {
    character: 'summer-direwolf',
    type: { en: 'Direwolf', it: 'Metalupo' },
    summary: {
      en: 'Bran’s direwolf, which growls when Jojen asks whether Bran falls every night.',
      it: 'Il metalupo di Bran, che ringhia quando Jojen chiede se Bran cada ogni notte.',
    },
  },
  jojBran143: {
    character: 'bran-stark',
    type: { en: 'Boy he warns', it: 'Ragazzo che avverte' },
    summary: {
      en: 'The boy he wakes from three days spent as Summer. He warns Bran that the wolf eats in the dreams while Bran does not, and goes north with him.',
      it: 'Il ragazzo che sveglia dopo tre giorni passati come Estate. Avverte Bran che il lupo mangia nei sogni mentre lui no, e va a nord con lui.',
    },
  },
  jojMeera143: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who goes north with him and Bran.',
      it: 'Sua sorella, che va a nord con lui e con Bran.',
    },
  },
  jojHodor143: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who moves the stone from the crypt door and goes north with them.',
      it: 'Il gigante che sposta la pietra dalla porta della cripta e va a nord con loro.',
    },
  },
  ramTheon: {
    character: 'theon-greyjoy',
    type: { en: 'Prince of Winterfell', it: 'Principe di Grande Inverno' },
    summary: {
      en: 'The prince of Winterfell. Ramsay lifts his helm and tells Theon the man he knew as Reek is dead and that he is Ramsay Snow, then punches him to the ground.',
      it: 'Il principe di Grande Inverno. Ramsay si toglie l’elmo e dice a Theon che l’uomo che conosceva come Reek è morto e che lui è Ramsay Snow, poi lo stende con un pugno.',
    },
  },
  ramTheon193: {
    character: 'theon-greyjoy',
    type: {
      en: 'Former Prince of Winterfell',
      it: 'Ex principe di Grande Inverno',
    },
    summary: {
      en: 'Theon, then prince of Winterfell. Ramsay lifts his helm and tells Theon the man he knew as Reek is dead and that he is Ramsay Snow, then punches him to the ground.',
      it: 'Theon, allora principe di Grande Inverno. Ramsay si toglie l’elmo e dice a Theon che l’uomo che conosceva come Reek è morto e che lui è Ramsay Snow, poi lo stende con un pugno.',
    },
  },
  ramRoose: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, whose Dreadfort garrison supplies the six hundred men he brings to Winterfell.',
      it: 'Suo padre, la cui guarnigione di Forte Terrore fornisce i seicento uomini che porta a Grande Inverno.',
    },
  },
  ramRodrik: {
    character: 'rodrik-cassel',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The northern knight who took the Dreadfort men for allies, until they turned on his army. Ramsay hands Theon his corpse.',
      it: 'Il cavaliere del Nord che ha scambiato gli uomini di Forte Terrore per alleati, finché non si sono voltati contro il suo esercito. Ramsay consegna a Theon il suo cadavere.',
    },
  },
  bigLittle: {
    character: 'little-walder-frey',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin and fellow ward at Winterfell. They joust at the quintains together.',
      it: 'Suo cugino e compagno di pupillato a Grande Inverno. Si esercitano insieme alla giostra contro i bersagli.',
    },
  },
  bigBran: {
    character: 'bran-stark',
    type: { en: 'Lord of the castle', it: 'Signore del castello' },
    summary: {
      en: 'The boy who holds Winterfell for Robb. When Little Walder mocks Bran’s carrier, Big Walder looks ashamed.',
      it: 'Il ragazzo che regge Grande Inverno per Robb. Quando Piccolo Walder prende in giro chi porta Bran, Grande Walder sembra vergognarsi.',
    },
  },
  bigLuwin: {
    character: 'luwin',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who scolds the wards for mocking Hodor and tells them to keep out of the godswood.',
      it: 'Il maestro che rimprovera i pupilli per aver preso in giro Hodor e dice loro di stare lontani dal parco degli dèi.',
    },
  },
  bigRickon: {
    character: 'rickon-stark',
    type: { en: 'Playmate', it: 'Compagno di giochi' },
    summary: {
      en: 'The youngest Stark, who took to the wards after Shaggydog bit Little Walder. They play monsters and maidens together.',
      it: 'Il più giovane degli Stark, che si è affezionato ai pupilli dopo che Cagnaccio ha morso Piccolo Walder. Giocano insieme ai mostri e alle fanciulle.',
    },
  },
  bigWalder: {
    character: 'walder-frey',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'Lord Walder Frey of the Twins, whose name he shares with a crowd of cousins.',
      it: 'Lord Walder Frey dei Gemelli, di cui porta il nome insieme a una folla di cugini.',
    },
  },
  // Present states (#2726), Bran VI (120): Theon takes Winterfell; the
  // Freys are still wards there.
  bwBran120: {
    character: 'bran-stark',
    type: { en: 'Robb’s brother', it: 'Fratello di Robb' },
    summary: {
      en: 'The boy who held Winterfell for Robb, until Theon Greyjoy took the castle.',
      it: 'Il ragazzo che reggeva Grande Inverno per Robb, finché Theon Greyjoy non ha preso il castello.',
    },
  },
  // Present states (#2726), Bran VII (143): Luwin dies in the godswood.
  bwLuwin143: {
    character: 'luwin',
    type: { en: 'Late maester', it: 'Defunto maestro' },
    summary: {
      en: 'The maester who scolded the wards for mocking Hodor and told them to keep out of the godswood.',
      it: 'Il maestro che rimproverava i pupilli per aver preso in giro Hodor e diceva loro di stare lontani dal parco degli dèi.',
    },
  },
  lwLuwin143: {
    character: 'luwin',
    type: { en: 'Late maester', it: 'Defunto maestro' },
    summary: {
      en: 'The maester who scolded him for mocking Hodor. Little Walder stayed haughty.',
      it: 'Il maestro che lo rimproverava per aver preso in giro Hodor. Piccolo Walder restava altezzoso.',
    },
  },
  litBig: {
    character: 'big-walder-frey',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, fifty-two days older and half a foot shorter. They joust at the quintains together.',
      it: 'Suo cugino, più vecchio di cinquantadue giorni e più basso di mezzo piede. Si esercitano insieme alla giostra contro i bersagli.',
    },
  },
  litBran: {
    character: 'bran-stark',
    type: { en: 'Lord of the castle', it: 'Signore del castello' },
    summary: {
      en: 'The boy who holds Winterfell. When Bran threatens to set Summer on him, Little Walder says he wants a wolfskin cloak.',
      it: 'Il ragazzo che regge Grande Inverno. Quando Bran minaccia di sguinzagliargli contro Estate, Piccolo Walder dice che vorrebbe un mantello di pelle di lupo.',
    },
  },
  litHodor: {
    character: 'hodor',
    type: { en: 'Servant he mocks', it: 'Servo che deride' },
    summary: {
      en: 'Bran’s carrier, whom he calls an ugly horse and bumps with his own mount.',
      it: 'Chi porta Bran, che chiama brutto cavallo e urta con il proprio destriero.',
    },
  },
  litShaggydog: {
    character: 'shaggydog',
    type: { en: 'Wolf that bit him', it: 'Lupo che l’ha morso' },
    summary: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick. The wolves are now kept in the godswood.',
      it: 'Il metalupo nero di Rickon, che lo ha morso dopo che lui ha colpito Rickon con un bastone. Ora i lupi sono tenuti nel parco degli dèi.',
    },
  },
  // Present states (#2726), Theon IV (124): the wolves are gone from the
  // godswood with Bran and Rickon.
  litShaggydog124: {
    character: 'shaggydog',
    type: { en: 'Wolf that bit him', it: 'Lupo che l’ha morso' },
    summary: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick. The wolves were then kept in the godswood.',
      it: 'Il metalupo nero di Rickon, che lo ha morso dopo che lui ha colpito Rickon con un bastone. Allora i lupi erano tenuti nel parco degli dèi.',
    },
  },
  litLuwin: {
    character: 'luwin',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who scolds him for mocking Hodor. Little Walder stays haughty.',
      it: 'Il maestro che lo rimprovera per aver preso in giro Hodor. Piccolo Walder resta altezzoso.',
    },
  },
  wymBran: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy who welcomes him from his father’s high seat. Wyman tells him no prince is ever late.',
      it: 'Il ragazzo che lo accoglie dal seggio alto di suo padre. Wyman gli dice che nessun principe è mai in ritardo.',
    },
  },
  wymRodrik: {
    character: 'rodrik-cassel',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The castellan beside Bran at the audience. Wyman argues for White Harbor as the place to mint coin and build a fleet for Robb’s kingdom.',
      it: 'Il castellano accanto a Bran all’udienza. Wyman propone Porto Bianco come luogo dove coniare moneta e costruire una flotta per il regno di Robb.',
    },
  },
  wymDonella: {
    character: 'donella-hornwood',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'His widowed cousin. He asks after her and says he would marry her himself, or give her his son.',
      it: 'Sua cugina rimasta vedova. Chiede di lei e dice che la sposerebbe lui stesso, oppure le darebbe suo figlio.',
    },
  },
  wymWendel: {
    character: 'wendel-manderly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son Ser Wendel, whom he offers as a husband for Lady Hornwood.',
      it: 'Suo figlio ser Wendel, che offre come marito a lady Hornwood.',
    },
  },
  wymDonellaDead: {
    character: 'donella-hornwood',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'His widowed cousin, whose castle he took to keep it safe. She was forced to wed Roose Bolton’s bastard, and then murdered.',
      it: 'Sua cugina rimasta vedova, di cui ha preso il castello per proteggerlo. È stata costretta a sposare il bastardo di Roose Bolton, e poi uccisa.',
    },
  },
  wymRodrik109: {
    character: 'rodrik-cassel',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The castellan who has come back from the east with a prisoner. Manderly and Bolton men are fighting in the Hornwood, and Rodrik lacks the strength to stop them.',
      it: 'Il castellano tornato da est con un prigioniero. Uomini dei Manderly e dei Bolton combattono nelle terre degli Hornwood, e Rodrik non ha la forza di fermarli.',
    },
  },
  wymRodrik140: {
    character: 'rodrik-cassel',
    type: { en: 'Late castellan', it: 'Castellano defunto' },
    summary: {
      en: 'The castellan who had come back from the east with a prisoner. Manderly and Bolton men were fighting in the Hornwood, and Rodrik lacked the strength to stop them.',
      it: 'Il castellano tornato da est con un prigioniero. Uomini dei Manderly e dei Bolton combattevano nelle terre degli Hornwood, e Rodrik non aveva la forza di fermarli.',
    },
  },
  donBran90: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord who offers her his condolences. He would give her a hundred men to guard her lands.',
      it: 'Il giovane signore che le porge le condoglianze. Le darebbe cento uomini a difesa delle sue terre.',
    },
  },
  donRodrik90: {
    character: 'rodrik-cassel',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The castellan who promises to protect her lands and look for a husband she likes. She hints that she would take him.',
      it: 'Il castellano che promette di proteggere le sue terre e di cercarle un marito di suo gusto. Lei lascia capire che prenderebbe lui.',
    },
  },
  donWyman90: {
    character: 'wyman-manderly',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Her cousin, who offers himself or his son as her husband. She turns him down.',
      it: 'Suo cugino, che si offre come marito, lui o suo figlio. Lei lo rifiuta.',
    },
  },
  donWyman102: {
    character: 'wyman-manderly',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Her cousin, who took her castle to keep it safe after she was forced to marry Roose Bolton’s bastard.',
      it: 'Suo cugino, che ha preso il suo castello per proteggerlo dopo che è stata costretta a sposare il bastardo di Roose Bolton.',
    },
  },
  donRodrik102: {
    character: 'rodrik-cassel',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The castellan who rode east to put down the uprising and see justice done after the forced marriage.',
      it: 'Il castellano che è andato a est a sedare la rivolta e a fare giustizia dopo il matrimonio forzato.',
    },
  },
  donWymanPast: {
    character: 'wyman-manderly',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'Her cousin, who held her castle to keep it safe. His men and the Boltons fight over the Hornwood after her death.',
      it: 'Suo cugino, che teneva il suo castello per proteggerlo. Dopo la sua morte i suoi uomini e quelli dei Bolton si battono per le terre degli Hornwood.',
    },
  },
  donRodrikPast: {
    character: 'rodrik-cassel',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The castellan who came back from the east with a prisoner held for her murder.',
      it: 'Il castellano tornato da est con un prigioniero accusato di averla uccisa.',
    },
  },
  donRodrik140: {
    character: 'rodrik-cassel',
    type: { en: 'Late castellan', it: 'Castellano defunto' },
    summary: {
      en: 'The castellan who came back from the east with a prisoner held for her murder.',
      it: 'Il castellano tornato da est con un prigioniero accusato di averla uccisa.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's Essos cards for the season-2 cast (#1650): season 3 and A Storm
 * of Swords through chapter 52, episodes 21 to 30 and chapters 144 to 196.
 * The new characters' own cards are in `season-3.relationships.ts`.
 */
const essos3 = {
  // Arstan Whitebeard (books only)
  arsDaenerysRhaegar: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he and Belwas came to fetch. On the ship from Qarth he tells her he served in her father’s time, and speaks to her of her brother Rhaegar.',
      it: 'La regina che lui e Belwas sono venuti a prendere. Sulla nave da Qarth le dice di aver servito ai tempi di suo padre, e le parla di suo fratello Rhaegar.',
    },
  },
  arsJorahWary: {
    character: 'jorah-mormont',
    type: { en: 'Wary knight', it: 'Cavaliere diffidente' },
    summary: {
      en: 'Daenerys’s knight, who warns her that the old squire is more than he seems.',
      it: 'Il cavaliere di Daenerys, che la avverte che il vecchio scudiero è più di quel che sembra.',
    },
  },
  arsBelwasMaster: {
    character: 'strong-belwas',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'The eunuch pit fighter he serves as squire, and leaves the queen to attend to.',
      it: 'L’eunuco, combattente delle arene, di cui è lo scudiero e per cui lascia la regina.',
    },
  },
  arsDaenerysShadow: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he serves. At Astapor he argued against a slave army; during the night attack on Yunkai he tells her that grief hung over Rhaegar all his life.',
      it: 'La regina che serve. Ad Astapor era contrario a un esercito di schiavi; durante l’attacco notturno a Yunkai le racconta che il dolore ha pesato su Rhaegar per tutta la vita.',
    },
  },
  // Drogon (books)
  drgDaenerysTrade: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. She trades him to a slaver for the Unsullied, and at the plaza, at her word, he burns his new master.',
      it: 'La madre dei draghi. Lo cede a uno schiavista in cambio degli Immacolati, e nella piazza, a un suo ordine, lui brucia il suo nuovo padrone.',
    },
  },
  drgKraznys: {
    character: 'kraznys-mo-nakloz',
    type: { en: 'Would-be master', it: 'Aspirante padrone' },
    summary: {
      en: 'The slaver who receives him in exchange for the Unsullied. Drogon will not obey him, and burns him.',
      it: 'Lo schiavista che lo riceve in cambio degli Immacolati. Drogon non gli obbedisce, e lo brucia.',
    },
  },
  drgKraznysDead: {
    character: 'kraznys-mo-nakloz',
    type: { en: 'Would-be master', it: 'Aspirante padrone' },
    summary: {
      en: 'The slaver who received him in exchange for the Unsullied. Drogon would not obey him, and burned him to death.',
      it: 'Lo schiavista che lo aveva ricevuto in cambio degli Immacolati. Drogon non gli ha obbedito, e lo ha bruciato vivo.',
    },
  },
  drgGrazdan: {
    character: 'grazdan-mo-eraz',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The Yunkish envoy who threatens Daenerys in her tent. At her word Drogon sets his tokar alight.',
      it: 'L’inviato di Yunkai che minaccia Daenerys nella sua tenda. A un ordine di lei, Drogon gli dà fuoco al tokar.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's Robb's war and Riverlands cards for the season-2 cast (#1653):
 * Talisa, in season 3 of the show. The new characters' own cards are in
 * `season-3.relationships.ts`.
 */
const riverlands3 = {
  taRobb22: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. His lords are losing faith in him, and Lord Karstark blames the turn of the war on their marriage.',
      it: 'Il re che ha sposato. I suoi lord stanno perdendo fiducia in lui, e lord Karstark dà la colpa della piega della guerra al loro matrimonio.',
    },
  },
  taCatelyn22: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s mother', it: 'Madre del marito' },
    summary: {
      en: 'Robb’s mother, grieving her father and her missing sons. Talisa offers to help with her prayer wheel, and hears from her the story of Jon and the pox.',
      it: 'La madre di Robb, in lutto per il padre e per i figli scomparsi. Talisa si offre di aiutarla con la ruota di preghiera, e da lei sente la storia di Jon e del vaiolo.',
    },
  },
  taRobb23: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married, who brings his host to Riverrun for his grandfather’s funeral.',
      it: 'Il re che ha sposato, che porta il suo esercito a Delta delle Acque per il funerale del nonno.',
    },
  },
  taCatelyn23: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s mother', it: 'Madre del marito' },
    summary: {
      en: 'Robb’s mother, beside whom she watches the funeral from the bank.',
      it: 'La madre di Robb, accanto a cui assiste al funerale dalla riva.',
    },
  },
  taWillem23: {
    character: 'willem-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'A young Lannister squire held in the cells, who watches in silence while she dresses the other boy’s hand.',
      it: 'Un giovane scudiero Lannister rinchiuso nelle celle, che osserva in silenzio mentre lei medica la mano dell’altro ragazzo.',
    },
  },
  taMartyn23: {
    character: 'martyn-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'A young Lannister prisoner whose wounded hand she dresses. When he asks if Robb eats his enemies, she teases him, then tells him he is safe.',
      it: 'Un giovane prigioniero Lannister a cui medica la mano ferita. Quando lui le chiede se Robb divori i nemici, lei lo prende in giro, poi gli dice che è al sicuro.',
    },
  },
  taRobb25: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. She warns him that executing Lord Karstark will cost him the Karstark men; afterwards he admits she was right, and they study the map together.',
      it: 'Il re che ha sposato. Lei lo avverte che giustiziare lord Karstark gli costerà gli uomini dei Karstark; dopo lui le ammette che aveva ragione, e studiano insieme la mappa.',
    },
  },
  taCatelyn25: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s mother', it: 'Madre del marito' },
    summary: {
      en: 'Robb’s mother, who joins her in warning Robb against executing Lord Karstark.',
      it: 'La madre di Robb, che si unisce a lei nell’avvertire Robb di non giustiziare lord Karstark.',
    },
  },
  taRickard25: {
    character: 'rickard-karstark',
    type: { en: 'Murderer', it: 'Assassino' },
    summary: {
      en: 'The Karstark lord who murdered the two boys she had tended. Robb beheaded him in the rain.',
      it: 'Il lord dei Karstark che ha ucciso i due ragazzi che lei aveva curato. Robb lo ha decapitato sotto la pioggia.',
    },
  },
  taWillem25: {
    character: 'willem-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The silent Lannister squire from the cells, killed there by the Karstark men.',
      it: 'Lo scudiero Lannister silenzioso delle celle, ucciso lì dagli uomini dei Karstark.',
    },
  },
  taMartyn25: {
    character: 'martyn-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The boy whose hand she dressed, stabbed in his cell by Lord Karstark.',
      it: 'Il ragazzo a cui aveva medicato la mano, pugnalato nella cella da lord Karstark.',
    },
  },
  taRobb27: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. In their tent on the road to the Twins she tells him she is carrying his child, and he is glad.',
      it: 'Il re che ha sposato. Nella tenda, sulla strada per le Torri Gemelle, gli dice che aspetta un figlio da lui, e Robb ne è felice.',
    },
  },
  taCatelyn27: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s mother', it: 'Madre del marito' },
    summary: {
      en: 'Robb’s mother, who looks at her and Robb as she says that Lord Walder wanted one of his daughters married to a king.',
      it: 'La madre di Robb, che guarda lei e Robb mentre dice che lord Walder voleva una delle sue figlie sposata a un re.',
    },
  },
  taRobb29: {
    character: 'robb-stark',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. At the wedding feast she told him that if their child was a boy they should name him Eddard. She was stabbed, and died in his arms.',
      it: 'Il re che aveva sposato. Alla festa nuziale gli aveva detto che, se il figlio fosse stato un maschio, lo avrebbero chiamato Eddard. È stata pugnalata, ed è morta fra le sue braccia.',
    },
  },
  taCatelyn29: {
    character: 'catelyn-stark',
    type: { en: 'Husband’s mother', it: 'Madre del marito' },
    summary: {
      en: 'Robb’s mother, who came to the Twins with them. She was killed in the same slaughter.',
      it: 'La madre di Robb, venuta con loro alle Torri Gemelle. È stata uccisa nello stesso massacro.',
    },
  },
  taWalder29: {
    character: 'walder-frey',
    type: { en: 'Host', it: 'Ospite che accoglie' },
    summary: {
      en: 'The lord of the Twins, who insulted her when she arrived. She was stabbed to death at his feast.',
      it: 'Il signore delle Torri Gemelle, che l’ha insultata al suo arrivo. È stata uccisa a coltellate al suo banchetto.',
    },
  },
  // Older stale cards (#2716): Walder dies in "The Winds of Winter" (60).
  taWalder60: {
    character: 'walder-frey',
    type: { en: 'Host', it: 'Ospite che accoglie' },
    summary: {
      en: 'Walder Frey, then lord of the Twins, who insulted her when she arrived. She was stabbed to death at his feast.',
      it: 'Walder Frey, allora signore delle Torri Gemelle, che ha insultato Talisa al suo arrivo. Talisa è stata uccisa a coltellate al banchetto di Walder.',
    },
  },
  taEdmure29: {
    character: 'edmure-tully',
    type: { en: 'Husband’s uncle', it: 'Zio del marito' },
    summary: {
      en: 'Robb’s uncle, whose wedding brought them to the Twins.',
      it: 'Lo zio di Robb, le cui nozze li hanno portati alle Torri Gemelle.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's King's Landing cards for the season-2 cast (#1651): season 3
 * and A Storm of Swords through chapter 52, episodes 21 to 30 and chapters
 * 144 to 196. The new characters' own cards are in
 * `season-3.relationships.ts`.
 */
const kingsLanding3 = {
  // Margaery, the show
  marJoffreyCrossbow: {
    character: 'joffrey-baratheon',
    type: { en: 'Intended husband', it: 'Promesso sposo' },
    summary: {
      en: 'The king she is to marry. When he asks about Renly, she plays the frustrated bride, then admires his crossbow until he offers to take her hunting.',
      it: 'Il re che deve sposare. Quando lui le chiede di Renly, recita la parte della sposa delusa, poi ammira la sua balestra finché lui non le propone di portarla a caccia.',
    },
  },
  marOlenna: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, with whom she questions Sansa about Joffrey.',
      it: 'Sua nonna, con cui interroga Sansa su Joffrey.',
    },
  },
  marSansa: {
    character: 'sansa-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The Stark girl she and her grandmother invite to the gardens. Sansa tells them Joffrey is a monster.',
      it: 'La ragazza Stark che lei e la nonna invitano nei giardini. Sansa dice loro che Joffrey è un mostro.',
    },
  },
  marLorasCourt: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, at court with her, who brings Sansa to the gardens.',
      it: 'Suo fratello, a corte con lei, che accompagna Sansa nei giardini.',
    },
  },
  marSansaLoras: {
    character: 'sansa-stark',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The Stark girl she finds in the godswood. She offers her a home among the Tyrells, as Loras’s wife.',
      it: 'La ragazza Stark che trova nel parco degli dei. Le offre una casa tra i Tyrell, come moglie di Loras.',
    },
  },
  marJoffreySept: {
    character: 'joffrey-baratheon',
    type: { en: 'Intended husband', it: 'Promesso sposo' },
    summary: {
      en: 'The king she is to marry, who shows her the sept where they will wed. She leads him out to greet the cheering crowd.',
      it: 'Il re che deve sposare, che le mostra il tempio dove si sposeranno. Lei lo porta fuori a salutare la folla festante.',
    },
  },
  marCerseiThreat: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'Joffrey’s mother. When Margaery calls them sisters, Cersei tells her how the Reynes ended and threatens to have her strangled.',
      it: 'La madre di Joffrey. Quando Margaery dice che saranno sorelle, Cersei le racconta come sono finiti i Reyne e minaccia di farla strangolare.',
    },
  },
  marSansaConsoles: {
    character: 'sansa-stark',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The Stark girl made to marry Tyrion. Margaery consoles her that he is far from the worst Lannister.',
      it: 'La ragazza Stark costretta a sposare Tyrion. Margaery la consola dicendole che lui è tutt’altro che il peggiore dei Lannister.',
    },
  },
  // Margaery, the books
  marSansaBook: {
    character: 'sansa-stark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The Stark girl she invites to sup with her grandmother. Together they get her to say what Joffrey is.',
      it: 'La ragazza Stark che invita a cena con la nonna. Insieme la convincono a dire che cosa sia Joffrey.',
    },
  },
  marOlennaBook: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, the Queen of Thorns, who hosts the supper with her.',
      it: 'Sua nonna, la Regina di Spine, che ospita con lei la cena.',
    },
  },
  marLorasBook: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, now of the Kingsguard, who brings Sansa to the supper.',
      it: 'Suo fratello, ora nella Guardia reale, che accompagna Sansa alla cena.',
    },
  },

  // Garlan Tyrell (books only)
  garSansa: {
    character: 'sansa-stark',
    type: { en: 'Bride he comforts', it: 'Sposa che consola' },
    summary: {
      en: 'Tyrion’s bride, whom he comforts at the wedding feast, telling her there is more to her husband than she sees.',
      it: 'La sposa di Tyrion, che consola al banchetto di nozze dicendole che in suo marito c’è più di quanto lei veda.',
    },
  },
  garTyrion: {
    character: 'tyrion-lannister',
    type: { en: 'Groom', it: 'Sposo' },
    summary: {
      en: 'The dwarf Sansa marries. Garlan speaks well of him to her.',
      it: 'Il nano che Sansa sposa. Garlan gliene parla bene.',
    },
  },

  // Daisy (show only)
  daiRosDead: {
    character: 'ros',
    type: { en: 'Fellow prostitute', it: 'Collega' },
    summary: {
      en: 'The woman Joffrey forced to hit her, and who then had to take her to Tyrion to show him what the king had done.',
      it: 'La donna che Joffrey aveva costretto a colpirla, e che poi aveva dovuto portarla da Tyrion a mostrargli che cosa aveva fatto il re.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's Dragonstone cards for the season-2 cast (#1657): season 3 and
 * A Storm of Swords through chapter 52. The show: "Valar Dohaeris" (21),
 * "Walk of Punishment" (23), "Kissed by Fire" (25), "The Climb" (26), "The
 * Bear and the Maiden Fair" (27), "Second Sons" (28) and "Mhysa" (30). The
 * books: Davos II to IV (chapters 154, 169 and 180). Axell, Alester and
 * Edric open only at Davos IV (180), so no earlier card names them. The new
 * characters' own cards are in `season-3.relationships.ts`.
 */
const dragonstone3 = {
  // Stannis, the show
  staDavosKnife21: {
    character: 'davos-seaworth',
    type: { en: 'Knight in the dungeon', it: 'Cavaliere in cella' },
    summary: {
      en: 'The knight who came back from the Blackwater and drew a knife on Melisandre in front of him. Stannis had him thrown in the dungeon.',
      it: 'Il cavaliere tornato dalle Acque Nere che ha estratto un coltello contro Melisandre davanti a lui. Stannis lo ha fatto gettare in cella.',
    },
  },
  staMelisandreAlone21: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, the only one he lets near him after the defeat. When Davos accuses her, she answers that it was his advice that kept her away from the battle.',
      it: 'La sacerdotessa rossa, l’unica che lascia avvicinare dopo la sconfitta. Quando Davos la accusa, lei risponde che è stato il suo consiglio a tenerla lontana dalla battaglia.',
    },
  },
  staMelisandreLeaves23: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who sails from Dragonstone against his wishes. She will not give him another son like the shadow, because it would kill him. What she seeks needs a king’s blood, and Robert’s bastards carry his.',
      it: 'La sacerdotessa rossa che lascia Roccia del Drago contro la sua volontà. Non gli darà un altro figlio come l’ombra, perché lo ucciderebbe. Ciò che cerca richiede sangue di re, e i bastardi di Robert hanno il suo.',
    },
  },
  staSelyseJars25: {
    character: 'selyse-baratheon',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His queen, whom he visits for the first time since the battle. He starts to confess what he did with Melisandre, but she already knows and calls it no sin. She keeps their stillborn sons in jars.',
      it: 'La sua regina, che va a trovare per la prima volta dopo la battaglia. Comincia a confessarle quello che ha fatto con Melisandre, ma lei lo sa già e dice che non è peccato. Tiene i loro figli nati morti in vasi di vetro.',
    },
  },
  staShireenDavos25: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, whom he visits against her mother’s advice. She asks after Davos, and he tells her the knight is a traitor in the dungeon and she should forget him.',
      it: 'Sua figlia, che va a trovare nonostante il parere della madre. Lei gli chiede di Davos, e Stannis le risponde che il cavaliere è un traditore chiuso in cella e che deve dimenticarlo.',
    },
  },
  staGendryLeeches28: {
    character: 'gendry',
    type: { en: 'Nephew to sacrifice', it: 'Nipote da sacrificare' },
    summary: {
      en: 'His brother Robert’s bastard, whom Melisandre brings to Dragonstone to burn. Stannis throws three leeches full of his blood into the fire, naming three rival kings.',
      it: 'Il bastardo di suo fratello Robert, che Melisandre porta a Roccia del Drago per bruciarlo. Stannis getta nel fuoco tre sanguisughe piene del suo sangue, nominando tre re rivali.',
    },
  },
  staDavosFreed28: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight he visits in his cell and frees, on his promise never again to raise a hand against Melisandre. Davos tells him Gendry has never done him any wrong.',
      it: 'Il cavaliere che va a trovare in cella e libera, dopo avergli fatto promettere di non alzare più la mano contro Melisandre. Davos gli dice che Gendry non gli ha mai fatto alcun torto.',
    },
  },
  staMelisandreLamb28: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who has Gendry fed, bathed and dressed, so that he stays calm like a lamb before the knife. At her word Stannis burns the leeches.',
      it: 'La sacerdotessa rossa che fa nutrire, lavare e vestire Gendry, perché resti tranquillo come un agnello prima del coltello. Su sua indicazione Stannis brucia le sanguisughe.',
    },
  },
  staDavosLetter30: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight who set Gendry free. Stannis sentenced him to death, but Davos showed him a letter from the Night’s Watch and told him his duty lay in the North. Stannis spared him to raise an army.',
      it: 'Il cavaliere che ha liberato Gendry. Stannis lo ha condannato a morte, ma Davos gli ha mostrato una lettera dei Guardiani della notte e gli ha detto che il suo dovere è al Nord. Stannis lo ha risparmiato perché gli trovi un esercito.',
    },
  },
  staMelisandreNorth30: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who tells him the leeches killed Robb Stark. She burns the Night’s Watch letter, says the true war is in the North, and asks him to spare Davos.',
      it: 'La sacerdotessa rossa che gli dice che sono state le sanguisughe a uccidere Robb Stark. Brucia la lettera dei Guardiani della notte, dice che la vera guerra è al Nord e gli chiede di risparmiare Davos.',
    },
  },
  staGendryFreed30: {
    character: 'gendry',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His brother Robert’s bastard, whom Melisandre meant to burn. Davos set him free in a rowboat before the sacrifice.',
      it: 'Il bastardo di suo fratello Robert, che Melisandre voleva bruciare. Davos lo ha liberato su una barca a remi prima del sacrificio.',
    },
  },
  staRobbLeech30: {
    character: 'robb-stark',
    type: { en: 'Rival king', it: 'Re rivale' },
    summary: {
      en: 'One of the three kings he named as he burned the leeches. Robb was killed at the Twins, and Melisandre told Stannis the leeches had done it.',
      it: 'Uno dei tre re che ha nominato bruciando le sanguisughe. Robb è stato ucciso alle Torri Gemelle, e Melisandre ha detto a Stannis che è stata opera delle sanguisughe.',
    },
  },
  // Stannis, the books
  staDavosHand180: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere' },
    summary: {
      en: 'The knight he has brought up from the dungeon. Davos calls Axell’s plan a folly, and Stannis makes him a lord, admiral of the narrow sea and his Hand.',
      it: 'Il cavaliere che fa portare su dalla cella. Davos definisce una follia il piano di Axell, e Stannis lo nomina lord, ammiraglio del Mare Stretto e suo Primo Cavaliere.',
    },
  },
  staAxell180: {
    character: 'axell-florent',
    type: { en: 'Castellan', it: 'Castellano' },
    summary: {
      en: 'The queen’s uncle, whom he has explain to Davos the plan to attack the island of a lord who bent the knee to Joffrey. Stannis sends him out when Davos calls it a folly.',
      it: 'Lo zio della regina, a cui fa spiegare a Davos il piano per attaccare l’isola di un lord che si è piegato a Joffrey. Stannis lo manda via quando Davos lo definisce una follia.',
    },
  },
  staAlester180: {
    character: 'alester-florent',
    type: { en: 'Traitor', it: 'Traditore' },
    summary: {
      en: 'His Hand after the Blackwater, who wrote to Tywin Lannister offering peace in his name. Stannis proclaims that Alester will die for treason.',
      it: 'Il suo Primo Cavaliere dopo le Acque Nere, che ha scritto a Tywin Lannister offrendo la pace a suo nome. Stannis proclama che Alester morirà per tradimento.',
    },
  },
  staMelisandreEdric180: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who speaks of the great battle against the cold and the endless night, and asks him to give Edric to the fire for the power in a king’s blood. He refuses.',
      it: 'La sacerdotessa rossa che parla della grande battaglia contro il freddo e la notte senza fine, e gli chiede di dare Edric alle fiamme per il potere del sangue di re. Lui rifiuta.',
    },
  },
  staEdric180: {
    character: 'edric-storm',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His brother Robert’s bastard. Stannis will not let Melisandre burn him, but throws three leeches fat with his blood into the brazier, naming three false kings.',
      it: 'Il bastardo di suo fratello Robert. Stannis non permette a Melisandre di bruciarlo, ma getta nel braciere tre sanguisughe gonfie del suo sangue, nominando tre falsi re.',
    },
  },
  // Davos, the show
  davSalladhorRescue21: {
    character: 'salladhor-saan',
    type: { en: 'Rescuer', it: 'Soccorritore' },
    summary: {
      en: 'The pirate who pulls him from the sea after the Blackwater. Salladhor has left Stannis and warns him that Melisandre burns anyone who speaks against her, but agrees to put him ashore on Dragonstone.',
      it: 'Il pirata che lo ripesca in mare dopo le Acque Nere. Salladhor ha lasciato Stannis e lo avverte che Melisandre brucia chiunque parli contro di lei, ma accetta di sbarcarlo a Roccia del Drago.',
    },
  },
  davMelisandreKnife21: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess he blames for the defeat. When she says the dead, his son among them, are on him for keeping her from the battle, he draws a knife on her and is seized.',
      it: 'La sacerdotessa rossa che accusa della sconfitta. Quando lei gli dice che i morti, suo figlio compreso, sono colpa sua perché l’ha tenuta lontana dalla battaglia, Davos estrae un coltello e viene fermato.',
    },
  },
  davStannisDungeon21: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he finds despondent on Dragonstone, alone with Melisandre. Stannis has him thrown in the dungeon.',
      it: 'Il re che trova abbattuto a Roccia del Drago, solo con Melisandre. Stannis lo fa gettare in cella.',
    },
  },
  davShireenBook25: {
    character: 'shireen-baratheon',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The king’s daughter, who sneaks down to his cell with a book about Aegon the Conqueror. When he admits he cannot read, she starts teaching him.',
      it: 'La figlia del re, che scende di nascosto nella sua cella con un libro su Aegon il Conquistatore. Quando lui ammette di non saper leggere, comincia a insegnarglielo.',
    },
  },
  davStannisFreed28: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who comes to his cell, says he is sorry about Matthos, and frees him on his promise never again to raise a hand against Melisandre. He tells Davos of the plan to sacrifice Gendry.',
      it: 'Il re che scende nella sua cella, gli dice di essere dispiaciuto per Matthos e lo libera dopo avergli fatto promettere di non alzare più la mano contro Melisandre. Gli racconta del piano di sacrificare Gendry.',
    },
  },
  davGendryLeeches28: {
    character: 'gendry',
    type: { en: 'Boy to save', it: 'Ragazzo da salvare' },
    summary: {
      en: 'King Robert’s bastard, whom Melisandre means to sacrifice. Davos tells Stannis the boy has never done him any wrong, then watches her leech him.',
      it: 'Il bastardo di re Robert, che Melisandre vuole sacrificare. Davos dice a Stannis che il ragazzo non gli ha mai fatto alcun torto, poi assiste mentre lei gli mette le sanguisughe.',
    },
  },
  davMelisandreLeeches28: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess who shows him the power in a king’s blood. She puts leeches on Gendry, and Stannis burns them.',
      it: 'La sacerdotessa rossa che gli mostra il potere del sangue di re. Mette le sanguisughe su Gendry, e Stannis le brucia.',
    },
  },
  davGendryFreed30: {
    character: 'gendry',
    type: { en: 'Boy he saved', it: 'Ragazzo che ha salvato' },
    summary: {
      en: 'The boy he frees before the sacrifice, with a rowboat and the way to King’s Landing.',
      it: 'Il ragazzo che libera prima del sacrificio, con una barca a remi e le indicazioni per Approdo del Re.',
    },
  },
  davStannisLetter30: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who sentences him to death for freeing Gendry. Davos shows him a letter from the Night’s Watch and says his duty lies in the North, and Stannis spares him.',
      it: 'Il re che lo condanna a morte per aver liberato Gendry. Davos gli mostra una lettera dei Guardiani della notte e gli dice che il suo dovere è al Nord, e Stannis lo risparmia.',
    },
  },
  davMelisandreSpared30: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess who burns the Night’s Watch letter, agrees that the true war is in the North, and tells Stannis that Davos has a part to play in it.',
      it: 'La sacerdotessa rossa che brucia la lettera dei Guardiani della notte, conviene che la vera guerra è al Nord e dice a Stannis che Davos vi avrà una parte.',
    },
  },
  davShireenLetters30: {
    character: 'shireen-baratheon',
    type: { en: 'Teacher', it: 'Maestra' },
    summary: {
      en: 'The princess who taught him to read. Now he reads the king’s letters, and turns down her offer of more stories about Aegon.',
      it: 'La principessa che gli ha insegnato a leggere. Ora lui legge le lettere del re, e rifiuta la sua proposta di leggere altre storie su Aegon.',
    },
  },
  // Davos, the books
  davSalladhorHarbour154: {
    character: 'salladhor-saan',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The old friend he meets in the harbour on his return. Salladhor offers him a ship of his own and warns him against killing Melisandre, but Davos will not leave Stannis.',
      it: 'Il vecchio amico che incontra nel porto al suo ritorno. Salladhor gli offre una nave tutta sua e lo sconsiglia di uccidere Melisandre, ma Davos non vuole lasciare Stannis.',
    },
  },
  davMelisandreDirk154: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess he means to kill with a dirk a captain gave him. He blames her for Cressen, Renly, Cortnay Penrose and his sons. Queen’s men arrest him in the castle first.',
      it: 'La sacerdotessa rossa che vuole uccidere con il pugnale che gli ha regalato un capitano. La ritiene colpevole della morte di Cressen, di Renly, di Cortnay Penrose e dei suoi figli. Gli uomini della regina lo arrestano al castello prima che possa farlo.',
    },
  },
  davStannisDrum154: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who has shut himself away since the Blackwater and sees no one but Melisandre. Davos comes back to serve him, and is arrested before he reaches him.',
      it: 'Il re che dopo le Acque Nere si è chiuso nelle sue stanze e non vede nessuno tranne Melisandre. Davos torna per servirlo, e viene arrestato prima di raggiungerlo.',
    },
  },
  davShireenGarden154: {
    character: 'shireen-baratheon',
    type: { en: 'Princess', it: 'Principessa' },
    summary: {
      en: 'The king’s daughter, whom he sees playing in the castle garden with her fool and another child while he waits to see her father.',
      it: 'La figlia del re, che vede giocare nel giardino del castello con il suo giullare e un altro bambino mentre aspetta di vedere il padre.',
    },
  },
  davMatthosSons154: {
    character: 'matthos-seaworth',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, second on the Black Betha, killed when the wildfire destroyed the ship. Back on Dragonstone Davos learns that two more of his sons died in the battle.',
      it: 'Suo figlio, secondo sulla Black Betha, ucciso quando l’altofuoco ha distrutto la nave. Tornato a Roccia del Drago, Davos scopre che nella battaglia sono morti altri due suoi figli.',
    },
  },
  davMelisandreCell169: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess who visits him in his cell. She saw in her flames that he meant to kill her, and he admits it. She tells him of her god’s war with the darkness and says he will serve the Lord of Light again.',
      it: 'La sacerdotessa rossa che va a trovarlo in cella. Ha visto nelle fiamme che voleva ucciderla, e lui lo ammette. Gli parla della guerra del suo dio contro le tenebre e gli dice che servirà di nuovo il Signore della Luce.',
    },
  },
  davStannisHand180: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who sends for him and hears him call Axell’s plan a folly. Stannis makes him a lord, admiral of the narrow sea and Hand of the King.',
      it: 'Il re che lo manda a chiamare e lo sente definire una follia il piano di Axell. Stannis lo nomina lord, ammiraglio del Mare Stretto e Primo Cavaliere.',
    },
  },
  davAxell180: {
    character: 'axell-florent',
    type: { en: 'Jailer', it: 'Carceriere' },
    summary: {
      en: 'The queen’s uncle, who arrested him on his return. He brings Davos before the king, and threatens to have him killed if he does not help Axell become Hand.',
      it: 'Lo zio della regina, che lo ha arrestato al suo ritorno. Lo porta davanti al re, e minaccia di farlo uccidere se non lo aiuta a diventare Primo Cavaliere.',
    },
  },
  davAlester180: {
    character: 'alester-florent',
    type: { en: 'Cellmate', it: 'Compagno di cella' },
    summary: {
      en: 'The Hand thrown into his cell for writing to Tywin Lannister to offer peace. Davos told him Stannis would rather die a king than bend the knee. Stannis now proclaims that Alester will die for treason.',
      it: 'Il Primo Cavaliere gettato nella sua cella per aver scritto a Tywin Lannister offrendo la pace. Davos gli ha detto che Stannis preferirebbe morire da re piuttosto che piegare il ginocchio. Ora Stannis proclama che Alester morirà per tradimento.',
    },
  },
  davMelisandreBattle180: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess who speaks of the great battle against the cold and the night that never ends, and asks Stannis to burn Edric for the power in his blood.',
      it: 'La sacerdotessa rossa che parla della grande battaglia contro il freddo e la notte che non finisce, e chiede a Stannis di bruciare Edric per il potere del suo sangue.',
    },
  },
  davEdric180: {
    character: 'edric-storm',
    type: { en: 'King Robert’s son', it: 'Figlio di re Robert' },
    summary: {
      en: 'The boy he met playing with Shireen, who told him his uncle should never have cut off Davos’s fingers. Melisandre wants him burned, and Stannis burns three leeches full of his blood instead.',
      it: 'Il ragazzo che ha incontrato mentre giocava con Shireen, e che gli ha detto che suo zio non avrebbe mai dovuto tagliargli le dita. Melisandre vuole bruciarlo, e Stannis brucia invece tre sanguisughe piene del suo sangue.',
    },
  },
  // Melisandre, the show
  melDavosKnife21: {
    character: 'davos-seaworth',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The knight who comes back calling her his enemy. She tells him it was his advice that kept her from the Blackwater and cost his son’s life. He draws a knife, and Stannis has him taken away.',
      it: 'Il cavaliere che torna chiamandola sua nemica. Lei gli dice che è stato il suo consiglio a tenerla lontana dalle Acque Nere, e a costare la vita a suo figlio. Lui estrae un coltello, e Stannis lo fa portare via.',
    },
  },
  melStannisDespair21: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who, after the defeat, lets no one near him but her.',
      it: 'Il re che, dopo la sconfitta, non lascia avvicinare nessuno tranne lei.',
    },
  },
  melStannisLeave23: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who wants her to stay. She will not make him another son, because it would kill him, and leaves to find what she needs: a king’s blood.',
      it: 'Il re che vuole che resti. Lei non gli farà un altro figlio, perché lo ucciderebbe, e parte a cercare ciò che le serve: sangue di re.',
    },
  },
  melThoros26: {
    character: 'thoros-of-myr',
    type: { en: 'Fellow priest', it: 'Confratello' },
    summary: {
      en: 'The red priest from Myr, whom she asks what became of his mission to convert King Robert. She is shaken to learn that his prayers have brought Beric back from death six times.',
      it: 'Il prete rosso di Myr, a cui chiede che fine abbia fatto la sua missione di convertire re Robert. È turbata nello scoprire che le sue preghiere hanno riportato Beric dalla morte sei volte.',
    },
  },
  melBeric26: {
    character: 'beric-dondarrion',
    type: { en: 'Man brought back', it: 'Uomo riportato in vita' },
    summary: {
      en: 'The leader of the Brotherhood, who has died six times. He tells her there is only darkness on the other side.',
      it: 'Il capo della Fratellanza, morto sei volte. Le dice che dall’altra parte c’è solo il buio.',
    },
  },
  melGendryBought26: {
    character: 'gendry',
    type: { en: 'King’s blood', it: 'Sangue di re' },
    summary: {
      en: 'The young smith she buys from the Brotherhood for two bags of gold, because the Lord of Light needs him.',
      it: 'Il giovane fabbro che compra dalla Fratellanza per due sacchi d’oro, perché serve al Signore della Luce.',
    },
  },
  melArya26: {
    character: 'arya-stark',
    type: { en: 'Girl she will meet again', it: 'Ragazza che rivedrà' },
    summary: {
      en: 'The girl who calls her a witch for taking Gendry. In Arya’s eyes Melisandre sees the eyes she will shut forever, and tells her they will meet again.',
      it: 'La ragazza che la chiama strega perché porta via Gendry. Negli occhi di Arya Melisandre vede gli occhi che lei chiuderà per sempre, e le dice che si rivedranno.',
    },
  },
  melGendryTold27: {
    character: 'gendry',
    type: { en: 'King’s blood', it: 'Sangue di re' },
    summary: {
      en: 'The young smith she takes by ship to Dragonstone. Sailing past the Red Keep, she tells him he is King Robert’s bastard son.',
      it: 'Il giovane fabbro che porta per mare a Roccia del Drago. Passando sotto la Fortezza Rossa, gli rivela che è figlio bastardo di re Robert.',
    },
  },
  melGendryLeeches28: {
    character: 'gendry',
    type: { en: 'King’s blood', it: 'Sangue di re' },
    summary: {
      en: 'Robert’s bastard, whom she has fed, bathed and dressed so that he stays calm before the sacrifice. She seduces him, ties him to the bed and puts leeches on him.',
      it: 'Il bastardo di Robert, che fa nutrire, lavare e vestire perché resti tranquillo prima del sacrificio. Lo seduce, lo lega al letto e gli mette addosso le sanguisughe.',
    },
  },
  melStannisLamb28: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who cannot see why she treats the boy so well. At her word he throws the leeches into the fire, naming three rival kings.',
      it: 'Il re che non capisce perché lei tratti così bene il ragazzo. Su sua indicazione getta le sanguisughe nel fuoco, nominando tre re rivali.',
    },
  },
  melDavosDemo28: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'The knight Stannis has freed. She leeches Gendry in front of him, to show him the power in a king’s blood.',
      it: 'Il cavaliere che Stannis ha liberato. Mette le sanguisughe a Gendry davanti a lui, per mostrargli il potere del sangue di re.',
    },
  },
  melStannisRobb30: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she convinces that the leeches killed Robb Stark. When Davos brings the Night’s Watch letter, she tells Stannis that the true war is in the North.',
      it: 'Il re che convince che sono state le sanguisughe a uccidere Robb Stark. Quando Davos porta la lettera dei Guardiani della notte, lei dice a Stannis che la vera guerra è al Nord.',
    },
  },
  melDavosSpared30: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'The knight who freed Gendry. She burns the letter he brings from the Night’s Watch, and tells Stannis not to kill him, because the Lord of Light has a part for him.',
      it: 'Il cavaliere che ha liberato Gendry. Lei brucia la lettera che lui porta dai Guardiani della notte, e dice a Stannis di non ucciderlo, perché il Signore della Luce ha un ruolo per lui.',
    },
  },
  melGendryEscaped30: {
    character: 'gendry',
    type: { en: 'King’s blood', it: 'Sangue di re' },
    summary: {
      en: 'The boy she meant to burn, set free by Davos before the sacrifice.',
      it: 'Il ragazzo che voleva bruciare, liberato da Davos prima del sacrificio.',
    },
  },
  // Melisandre, the books
  melDavosCell169: {
    character: 'davos-seaworth',
    type: { en: 'Would-be killer', it: 'Aspirante assassino' },
    summary: {
      en: 'The knight in the dungeon who meant to kill her, as she saw in her flames. She tells him of the war between her god and the Other, and that he will serve the Lord of Light again.',
      it: 'Il cavaliere in cella che voleva ucciderla, come ha visto nelle fiamme. Gli parla della guerra fra il suo dio e l’Altro, e gli dice che servirà di nuovo il Signore della Luce.',
    },
  },
  melStannisWeak169: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she believes is Azor Ahai reborn. He is too weak now for another shadow: taking more of his life would kill him.',
      it: 'Il re che crede sia Azor Ahai rinato. Ora è troppo debole per un’altra ombra: prendergli altra vita lo ucciderebbe.',
    },
  },
  melStannisLeeches180: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she urges to burn Edric. He refuses and burns three leeches full of the boy’s blood instead, and she tells him that this both will and will not work.',
      it: 'Il re che esorta a bruciare Edric. Lui rifiuta e brucia invece tre sanguisughe piene del sangue del ragazzo, e lei gli dice che funzionerà e non funzionerà.',
    },
  },
  melEdric180: {
    character: 'edric-storm',
    type: { en: 'King’s blood', it: 'Sangue di re' },
    summary: {
      en: 'Robert’s bastard, whose death she believes would wake the stone dragon. Stannis will not give him to the fire.',
      it: 'Il bastardo di Robert, la cui morte secondo lei sveglierebbe il drago di pietra. Stannis non vuole darlo alle fiamme.',
    },
  },
  melDavosHand180: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere' },
    summary: {
      en: 'The knight Stannis names his Hand. She tells them both of the great battle to come, the cold and the night that never ends.',
      it: 'Il cavaliere che Stannis nomina Primo Cavaliere. Lei parla a entrambi della grande battaglia che verrà, del freddo e della notte che non finisce.',
    },
  },
  // Selyse, the show
  selStannisJars25: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband the king, who comes to her for the first time since the battle. She tells him that what he did with Melisandre is no sin, and weeps over the sons she bore dead.',
      it: 'Suo marito, il re, che viene da lei per la prima volta dopo la battaglia. Lei gli dice che ciò che ha fatto con Melisandre non è peccato, e piange i figli nati morti.',
    },
  },
  selMelisandreShow25: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who told her what she did with Stannis. Selyse wept for joy, because Melisandre gave him a son, which she never could.',
      it: 'La sacerdotessa rossa che le ha raccontato ciò che ha fatto con Stannis. Selyse ha pianto di gioia, perché Melisandre gli ha dato un figlio, cosa che lei non è mai riuscita a fare.',
    },
  },
  selShireenShow25: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter, whom she calls a distraction Stannis should not waste his time on.',
      it: 'Sua figlia, che definisce una distrazione su cui Stannis non dovrebbe perdere tempo.',
    },
  },
  // Shireen, the show
  shiStannisShow25: {
    character: 'stannis-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who visits her after the battle he lost. When she asks for Davos, he tells her the knight is a traitor in the dungeon.',
      it: 'Suo padre, che va a trovarla dopo la battaglia che ha perso. Quando lei gli chiede di Davos, le risponde che il cavaliere è un traditore chiuso in cella.',
    },
  },
  shiDavosCell25: {
    character: 'davos-seaworth',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Her friend, who once made her a toy ship. She sneaks down to his cell with a book about Aegon the Conqueror and starts teaching him to read.',
      it: 'Il suo amico, che una volta le ha fatto una nave giocattolo. Scende di nascosto nella sua cella con un libro su Aegon il Conquistatore e comincia a insegnargli a leggere.',
    },
  },
  shiSelyseShow25: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, who tells Stannis not to waste his time on her.',
      it: 'Sua madre, che dice a Stannis di non perdere tempo con lei.',
    },
  },
  shiDavosReads30: {
    character: 'davos-seaworth',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Her friend, who can read now. She wants to read him more about Aegon, but he would rather go through her father’s letters.',
      it: 'Il suo amico, che ora sa leggere. Lei vorrebbe leggergli altre storie su Aegon, ma lui preferisce occuparsi delle lettere di suo padre.',
    },
  },
  // Shireen, the books
  shiEdric180: {
    character: 'edric-storm',
    type: { en: 'Playmate', it: 'Compagno di giochi' },
    summary: {
      en: 'King Robert’s bastard son, who plays monsters and maidens with her and her fool in the castle garden.',
      it: 'Il figlio bastardo di re Robert, che gioca a mostri e fanciulle con lei e il suo giullare nel giardino del castello.',
    },
  },
  shiCressenDead180: {
    character: 'cressen',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester who showed her the white raven and told her the comet would soon be gone. He died at the feast that night.',
      it: 'Il vecchio maestro che le ha mostrato il corvo bianco e le ha detto che la cometa sarebbe presto scomparsa. È morto quella sera stessa, alla festa.',
    },
  },
  // Salladhor, the show
  salDavosRescue21: {
    character: 'davos-seaworth',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'The friend he pulls from the sea after the Blackwater. He tries to talk Davos out of killing Melisandre, then agrees to put him ashore on Dragonstone.',
      it: 'L’amico che ripesca in mare dopo le Acque Nere. Cerca di dissuaderlo dall’uccidere Melisandre, poi accetta di sbarcarlo a Roccia del Drago.',
    },
  },
  salMelisandreShow21: {
    character: 'melisandre',
    type: { en: 'Danger', it: 'Pericolo' },
    summary: {
      en: 'The red priestess who has been burning anyone who speaks against her. Salladhor means to keep well away from her.',
      it: 'La sacerdotessa rossa che fa bruciare chiunque parli contro di lei. Salladhor vuole starle il più lontano possibile.',
    },
  },
  salMelisandre70: {
    character: 'melisandre',
    type: { en: 'Red priestess', it: 'Sacerdotessa rossa' },
    summary: {
      en: 'The red priestess, who was burning anyone who spoke against her. Salladhor meant to keep well away from her.',
      it: 'La sacerdotessa rossa, che faceva bruciare chiunque parlasse contro di lei. Salladhor voleva starle il più lontano possibile.',
    },
  },
  salStannisLeft21: {
    character: 'stannis-baratheon',
    type: { en: 'Former king', it: 'Ex re' },
    summary: {
      en: 'The king whose service he left after the Blackwater.',
      it: 'Il re di cui ha lasciato il servizio dopo le Acque Nere.',
    },
  },
  // Salladhor, the books
  salDavosHarbour154: {
    character: 'davos-seaworth',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The old friend whom one of his captains picked up after the Blackwater. He offers Davos a ship and warns him not to try to kill Melisandre, but Davos stays loyal to Stannis.',
      it: 'Il vecchio amico che uno dei suoi capitani ha raccolto dopo le Acque Nere. Gli offre una nave e lo avverte di non provare a uccidere Melisandre, ma Davos resta fedele a Stannis.',
    },
  },
  salStannisUnpaid154: {
    character: 'stannis-baratheon',
    type: { en: 'Employer', it: 'Committente' },
    summary: {
      en: 'The king who still has not paid him, and who sees no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che non vede nessuno tranne Melisandre.',
    },
  },
  // Present states (#2726), Davos IV (180): Stannis receives Davos and
  // names him Hand.
  salStannis180: {
    character: 'stannis-baratheon',
    type: { en: 'Employer', it: 'Committente' },
    summary: {
      en: 'The king who still has not paid him, and who for a time saw no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che per un periodo non ha visto nessuno tranne Melisandre.',
    },
  },
  // Present states (#2726), Davos I (281): Salladhor has left Stannis's
  // cause and sailed south.
  salStannis281: {
    character: 'stannis-baratheon',
    type: { en: 'Former employer', it: 'Ex committente' },
    summary: {
      en: 'The king who never paid him as promised. Salladhor has given up Stannis’s cause and sailed south.',
      it: 'Il re che non lo ha mai pagato come promesso. Salladhor ha abbandonato la causa di Stannis ed è salpato verso sud.',
    },
  },
  salMelisandreBook154: {
    character: 'melisandre',
    type: { en: 'Danger', it: 'Pericolo' },
    summary: {
      en: 'The red priestess who, with the queen, has burned lords as traitors. He tells Davos that trying to kill her would be his death.',
      it: 'La sacerdotessa rossa che, insieme alla regina, ha fatto bruciare dei lord come traditori. Dice a Davos che provare a ucciderla sarebbe la sua morte.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's Bran's road and Theon cards for the season-2 cast (#1658). The
 * show: "Dark Wings, Dark Words" (episode 22) to "Mhysa" (30), where Ramsay
 * is first named and Dagmer's death is told. The books: Bran I (chapter
 * 153), Bran II (168), and Balon's death, told in Catelyn V (189); every
 * living owner whose card named Balon turns it to the past tense there.
 */
const bran3 = {
  // Jojen, the show
  joBran22: {
    character: 'bran-stark',
    type: { en: 'Warg', it: 'Warg' },
    summary: {
      en: 'The Stark boy he and his sister have come to protect. Jojen reached into his dream, and tells him he is a warg.',
      it: 'Il ragazzo Stark che lui e sua sorella sono venuti a proteggere. Jojen è entrato nel suo sogno, e gli spiega che è un warg.',
    },
  },
  joMeera22: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who puts a knife to Osha’s throat when the wildling comes at him with a spear.',
      it: 'Sua sorella, che punta un coltello alla gola di Osha quando la bruta gli si avvicina con una lancia.',
    },
  },
  joOsha22: {
    character: 'osha',
    type: { en: 'Wary guide', it: 'Guida diffidente' },
    summary: {
      en: 'The wildling who comes up behind him with a sharpened stick when he walks into the camp.',
      it: 'La bruta che gli arriva alle spalle con un bastone appuntito quando lui entra nell’accampamento.',
    },
  },
  joRickon22: {
    character: 'rickon-stark',
    type: { en: 'Stark boy', it: 'Ragazzo Stark' },
    summary: {
      en: 'Bran’s little brother, the other boy the Reeds have been looking for.',
      it: 'Il fratellino di Bran, l’altro ragazzo che i Reed stavano cercando.',
    },
  },
  joSummer22: {
    character: 'summer-direwolf',
    type: { en: 'Direwolf', it: 'Meta-lupo' },
    summary: {
      en: 'Bran’s direwolf, who snarls at him, then sniffs his hand and lets him be. Jojen says Bran sees through Summer’s eyes.',
      it: 'Il meta-lupo di Bran, che gli ringhia contro, poi gli annusa la mano e lo lascia stare. Jojen dice che Bran vede con gli occhi di Estate.',
    },
  },
  joBran29: {
    character: 'bran-stark',
    type: { en: 'Warg', it: 'Warg' },
    summary: {
      en: 'The boy he is taking beyond the Wall. At the mill Jojen urges him to enter Summer and help Jon.',
      it: 'Il ragazzo che sta portando oltre la Barriera. Al mulino Jojen lo spinge a entrare in Estate per aiutare Jon.',
    },
  },
  joJon29: {
    character: 'jon-snow',
    type: { en: 'Man in his vision', it: 'Uomo della sua visione' },
    summary: {
      en: 'Bran’s half-brother. In a vision Jojen saw him surrounded by enemies. At the farm by the mill, Bran saves him through Summer.',
      it: 'Il fratellastro di Bran. In una visione Jojen lo ha visto circondato da nemici. Alla fattoria vicino al mulino, Bran lo salva attraverso Estate.',
    },
  },
  joOsha29: {
    character: 'osha',
    type: { en: 'Wary guide', it: 'Guida diffidente' },
    summary: {
      en: 'The wildling who will not go beyond the Wall. She leaves with Rickon, and orders the Reeds to look after Bran.',
      it: 'La bruta che non vuole andare oltre la Barriera. Parte con Rickon, e ordina ai Reed di badare a Bran.',
    },
  },
  joRickon29: {
    character: 'rickon-stark',
    type: { en: 'Stark boy', it: 'Ragazzo Stark' },
    summary: {
      en: 'Bran’s little brother, sent away with Osha to Last Hearth.',
      it: 'Il fratellino di Bran, mandato via con Osha a Ultimo Focolare.',
    },
  },
  joBran30: {
    character: 'bran-stark',
    type: { en: 'Warg', it: 'Warg' },
    summary: {
      en: 'The boy he is taking beyond the Wall, through the gate beneath the Nightfort, to find the three-eyed raven.',
      it: 'Il ragazzo che sta portando oltre la Barriera, attraverso il passaggio sotto il Forte della Notte, a cercare il corvo con tre occhi.',
    },
  },
  joMeera30: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who scouts the Nightfort and overpowers the man who climbs out of its well.',
      it: 'Sua sorella, che esplora il Forte della Notte e atterra l’uomo che sale dal pozzo.',
    },
  },
  joHodor30: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who carries Bran beyond the Wall with them.',
      it: 'Il gigante che porta Bran oltre la Barriera con loro.',
    },
  },
  joSam30: {
    character: 'samwell-tarly',
    type: { en: 'Guide through the Wall', it: 'Guida oltre la Barriera' },
    summary: {
      en: 'A man of the Night’s Watch who climbs out of the well at the Nightfort. He leads them through the Wall and gives them dragonglass.',
      it: 'Un uomo dei Guardiani della notte che sale dal pozzo del Forte della Notte. Li porta oltre la Barriera e dà loro del vetro di drago.',
    },
  },
  joGilly30: {
    character: 'gilly',
    type: { en: 'Sam’s companion', it: 'Compagna di Sam' },
    summary: {
      en: 'The young woman with Sam, carrying a baby.',
      it: 'La ragazza che è con Sam, con un bambino in braccio.',
    },
  },
  // Jojen, the books
  joBran153: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he is teaching. Jojen warns him not to lose himself in Summer, and says he can teach him no more: they must go beyond the Wall to find the three-eyed crow.',
      it: 'Il ragazzo a cui insegna. Jojen lo avverte di non perdersi in Estate, e gli dice che non ha più niente da insegnargli: devono andare oltre la Barriera a cercare il corvo con tre occhi.',
    },
  },
  joMeera153: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who hunts for them all. She would rather stay at the ruined tower; Jojen insists they move on.',
      it: 'Sua sorella, che caccia per tutti loro. Preferirebbe restare nella torre in rovina; Jojen insiste per ripartire.',
    },
  },
  joSummer153: {
    character: 'summer-direwolf',
    type: { en: 'Direwolf', it: 'Meta-lupo' },
    summary: {
      en: 'Bran’s direwolf. Jojen reminds Bran that he and Summer are two different beings.',
      it: 'Il meta-lupo di Bran. Jojen ricorda a Bran che lui ed Estate sono due esseri diversi.',
    },
  },
  // Meera, the show
  meJojen22: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who has seen Bran in his dreams. When Osha threatens him with a spear, Meera puts a knife to her throat.',
      it: 'Suo fratello, che ha visto Bran nei suoi sogni. Quando Osha lo minaccia con una lancia, Meera le punta un coltello alla gola.',
    },
  },
  meBran22: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The Stark boy she and her brother have come to find. The Reeds are sworn to his house.',
      it: 'Il ragazzo Stark che lei e suo fratello sono venuti a cercare. I Reed sono fedeli alla sua casa.',
    },
  },
  meOsha22: {
    character: 'osha',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The wildling travelling with the Stark boys, who goes for Jojen with a spear until Meera’s knife stops her.',
      it: 'La bruta che viaggia con i ragazzi Stark, e che punta una lancia contro Jojen finché il coltello di Meera non la ferma.',
    },
  },
  meRickon22: {
    character: 'rickon-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'Bran’s little brother, whom the Reeds have also come to protect.',
      it: 'Il fratellino di Bran, che i Reed sono venuti a proteggere.',
    },
  },
  meBran29: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she is taking beyond the Wall. Before leaving with Rickon, Osha orders her to look after him.',
      it: 'Il ragazzo che sta portando oltre la Barriera. Prima di partire con Rickon, Osha le ordina di badare a lui.',
    },
  },
  meOsha29: {
    character: 'osha',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'The wildling she keeps clashing with. Osha will not go beyond the Wall, and leaves with Rickon.',
      it: 'La bruta con cui si scontra di continuo. Osha non vuole andare oltre la Barriera, e parte con Rickon.',
    },
  },
  meRickon29: {
    character: 'rickon-stark',
    type: { en: 'Stark boy', it: 'Ragazzo Stark' },
    summary: {
      en: 'Bran’s little brother, who leaves for Last Hearth with Osha.',
      it: 'Il fratellino di Bran, che parte con Osha per Ultimo Focolare.',
    },
  },
  meHodor29: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who carries Bran. His shouting at the thunder almost gives them away to the wildlings near the mill.',
      it: 'Il gigante che porta Bran in braccio. Le sue urla per il tuono rischiano di tradirli con i bruti vicino al mulino.',
    },
  },
  meSam30: {
    character: 'samwell-tarly',
    type: { en: 'Stranger she overpowers', it: 'Sconosciuto che atterra' },
    summary: {
      en: 'The man she overpowers as he climbs out of the Nightfort’s well. He is of the Night’s Watch, and leads them through the Wall.',
      it: 'L’uomo che atterra mentre sale dal pozzo del Forte della Notte. È un Guardiano della notte, e li porta oltre la Barriera.',
    },
  },
  meGilly30: {
    character: 'gilly',
    type: { en: 'Sam’s companion', it: 'Compagna di Sam' },
    summary: {
      en: 'The young woman who comes up the well after Sam, carrying a baby.',
      it: 'La ragazza che sale dal pozzo dopo Sam, con un bambino in braccio.',
    },
  },
  meBran30: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she goes beyond the Wall with, through the gate beneath the Nightfort.',
      it: 'Il ragazzo con cui va oltre la Barriera, attraverso il passaggio sotto il Forte della Notte.',
    },
  },
  // Meera, the books
  meBran153: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord she hunts for. She has him help her clean the frogs and trout she brings back.',
      it: 'Il giovane signore per cui va a caccia. Si fa aiutare da lui a pulire le rane e le trote che porta.',
    },
  },
  meJojen153: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who insists they leave the ruined tower for the Wall. Meera would rather stay.',
      it: 'Suo fratello, che insiste per lasciare la torre in rovina e partire per la Barriera. Meera preferirebbe restare.',
    },
  },
  meBran168: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane signore' },
    summary: {
      en: 'The boy lord she travels north with. In the mountains she tells him the tale of the knight of the laughing tree, and is surprised his father never did.',
      it: 'Il giovane signore con cui viaggia verso nord. Tra le montagne gli racconta la storia del cavaliere dell’albero che ride, e si stupisce che suo padre non lo abbia mai fatto.',
    },
  },
  // Ramsay, the show
  raTheon30: {
    character: 'theon-greyjoy',
    type: { en: 'Captive', it: 'Prigioniero' },
    summary: {
      en: 'His captive. Ramsay posed as his rescuer, led him back to his cell and gelded him. Now he beats Theon until he answers to the name Reek.',
      it: 'Il suo prigioniero. Ramsay ha finto di salvarlo, lo ha ricondotto nella sua cella e lo ha evirato. Ora lo picchia finché Theon non risponde al nome di Reek.',
    },
  },
  raRoose30: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who tells Lord Walder that Ramsay took the ironborn’s surrender at Winterfell and has his own way of doing things.',
      it: 'Suo padre, che racconta a lord Walder come Ramsay abbia ottenuto la resa degli uomini di ferro a Grande Inverno, e come abbia i suoi metodi.',
    },
  },
  raBalon30: {
    character: 'balon-greyjoy',
    type: { en: 'Theon’s father', it: 'Padre di Theon' },
    summary: {
      en: 'Theon’s father. Ramsay sends him a box with a piece of his son and a letter: the ironborn must leave the North by the full moon.',
      it: 'Il padre di Theon. Ramsay gli manda una scatola con un pezzo di suo figlio e una lettera: gli uomini di ferro devono lasciare il Nord entro la luna piena.',
    },
  },
  // Balon, the show
  baTheon30: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, held by the Boltons, who send a piece of him in a box. Balon will not bargain: Theon disobeyed him, and can no longer give him heirs.',
      it: 'Suo figlio, prigioniero dei Bolton, che ne mandano un pezzo in una scatola. Balon non tratterà: Theon gli ha disobbedito, e non potrà più dargli eredi.',
    },
  },
  baAsha30: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who goes against him and sets out with her fastest ship and fifty men to free her brother.',
      it: 'Sua figlia, che va contro di lui e parte con la sua nave più veloce e cinquanta uomini per liberare il fratello.',
    },
  },
  baRamsay30: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Lord Bolton’s bastard. His letter orders the ironborn out of the North by the full moon, or he will send more of Theon and flay every ironman who stays.',
      it: 'Il bastardo di lord Bolton. La sua lettera intima agli uomini di ferro di lasciare il Nord entro la luna piena, o manderà altri pezzi di Theon e scuoierà ogni uomo di ferro che resterà.',
    },
  },
  // Balon, the books: his death, told in Catelyn V
  baTheon189: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, whom he would not hear out. He gave Theon eight ships to raid the coast, with his uncle Aeron beside him.',
      it: 'Suo figlio, che non ha voluto ascoltare. Gli ha dato otto navi per razziare la costa, con lo zio Aeron al suo fianco.',
    },
  },
  baAsha189: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, whom he seated at his right hand and sent with thirty ships to take Deepwood Motte.',
      it: 'Sua figlia, che ha fatto sedere alla sua destra e ha mandato con trenta navi a prendere Deepwood Motte.',
    },
  },
  baVictarion189: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, whom he sent at the head of the main attack to take Moat Cailin.',
      it: 'Il fratello minore, che ha messo a capo dell’attacco principale per prendere Moat Cailin.',
    },
  },
  baAeron189: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother the priest, who sat with them in the solar and sailed with Theon on the raid.',
      it: 'Suo fratello il sacerdote, che sedeva con loro nel solario ed è salpato con Theon per la razzia.',
    },
  },
  // Asha, the show
  asTheon30: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, a captive of the Boltons, who send a piece of him in a box. She sets out with her fastest ship and fifty men to free him.',
      it: 'Suo fratello, prigioniero dei Bolton, che ne mandano un pezzo in una scatola. Lei parte con la sua nave più veloce e cinquanta uomini per liberarlo.',
    },
  },
  asBalon30: {
    character: 'balon-greyjoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who refuses to bargain for his son. She goes against him.',
      it: 'Suo padre, che si rifiuta di trattare per il figlio. Lei va contro di lui.',
    },
  },
  asRamsay30: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Lord Bolton’s bastard, whose letter threatens more of Theon unless the ironborn leave the North.',
      it: 'Il bastardo di lord Bolton, la cui lettera minaccia altri pezzi di Theon se gli uomini di ferro non lasciano il Nord.',
    },
  },
  // Aeron and Victarion, the books: Balon's death
  aeBalon189: {
    character: 'balon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, the lord of the Iron Islands, who called him to the solar to hear the plan for the war. A wind blew Balon off a bridge at Pyke, and he died.',
      it: 'Suo fratello, il signore delle Isole di Ferro, che lo ha chiamato nel solario per illustrargli il piano di guerra. Il vento lo ha fatto cadere da un ponte di Pyke, e Balon è morto.',
    },
  },
  viBalon189: {
    character: 'balon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His older brother, who laid out the war in the solar and sent him against Moat Cailin. A wind blew Balon off a bridge at Pyke, and he died.',
      it: 'Il fratello maggiore, che ha esposto la guerra nel solario e lo ha mandato contro Moat Cailin. Il vento lo ha fatto cadere da un ponte di Pyke, e Balon è morto.',
    },
  },
  // Dagmer, the show: his death, told in "Mhysa"
  daTheon30: {
    character: 'theon-greyjoy',
    type: { en: 'Young commander', it: 'Giovane comandante' },
    summary: {
      en: 'The prince he served. When the ironmen turned on Theon, Dagmer knocked him out and handed him over to the Boltons.',
      it: 'Il principe che serviva. Quando gli uomini di ferro si sono rivoltati contro Theon, Dagmer lo ha tramortito e consegnato ai Bolton.',
    },
  },
  daLuwin30: {
    character: 'luwin',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who tried to stop the ironmen from taking Theon. Dagmer stabbed him with a spear.',
      it: 'Il maestro che ha cercato di impedire agli uomini di ferro di prendere Theon. Dagmer lo ha trafitto con una lancia.',
    },
  },
  daRamsay30: {
    character: 'ramsay-snow',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'Lord Bolton’s bastard, who promised the ironborn at Winterfell safe passage in exchange for Theon, then had them flayed alive.',
      it: 'Il bastardo di lord Bolton, che ha promesso agli uomini di ferro di Grande Inverno di lasciarli andare in cambio di Theon, poi li ha fatti scuoiare vivi.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's cards for the season-2 cast of the Wall and beyond (#1656):
 * season 3 and A Storm of Swords through chapter 52. The show: "Valar
 * Dohaeris" (episode 21) to "Mhysa" (30). The books: Jon I to V (chapters
 * 151, 159, 170 and 185) and Samwell I to III (162, 177 and 190). Jeor
 * Mormont and Craster die in the mutiny at Craster's Keep, episode 24 and
 * chapter 177, and Thoren Smallwood at the Fist, told in Samwell I (162);
 * from there every card that names them is in the past tense.
 */
const wall3 = {
  // Ygritte, the show
  ygJon21: {
    character: 'jon-snow',
    type: { en: 'Man she brought in', it: 'L’uomo che ha portato' },
    summary: {
      en: 'The crow she brings into Mance’s camp. She chases off the boys who throw stones at him.',
      it: 'Il corvo che conduce nell’accampamento di Mance. Scaccia i ragazzini che gli tirano sassi.',
    },
  },
  ygMance21: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, before whom she brings Jon.',
      it: 'Il Re oltre la Barriera, davanti a cui porta Jon.',
    },
  },
  ygJon25: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The crow she leads into a cave of hot springs to make him break his vow. He has never had a woman, and she wishes they could stay there forever.',
      it: 'Il corvo che porta in una grotta di sorgenti calde per fargli rompere il voto. Non è mai stato con una donna, e lei vorrebbe restare lì per sempre.',
    },
  },
  ygOrell25: {
    character: 'orell',
    type: { en: 'Warg of the band', it: 'Warg della banda' },
    summary: {
      en: 'The warg who questions Jon about the Watch’s castles while they gather firewood.',
      it: 'Il warg che interroga Jon sui castelli dei Guardiani della notte mentre loro raccolgono legna.',
    },
  },
  ygTormund25: {
    character: 'tormund',
    type: { en: 'Leader of the band', it: 'Capo della banda' },
    summary: {
      en: 'The leader of the band sent to climb the Wall.',
      it: 'Il capo della banda mandata a scalare la Barriera.',
    },
  },
  ygJon29: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who would not kill the old horse breeder, so she shot the man herself. When Tormund turned on Jon he fought his way out, killed Orell and rode off without her.',
      it: 'Il suo amante, che non ha voluto uccidere il vecchio allevatore di cavalli, così l’ha ucciso lei con una freccia. Quando Tormund si è rivoltato contro Jon, lui si è aperto la strada, ha ucciso Orell ed è fuggito a cavallo senza di lei.',
    },
  },
  ygOrell29: {
    character: 'orell',
    type: { en: 'Warg of the band', it: 'Warg della banda' },
    summary: {
      en: 'The warg who cut the rope on the climb, and told her he would be a better man for her than Jon. Jon killed him.',
      it: 'Il warg che ha tagliato la corda durante la scalata, e le ha detto che sarebbe stato per lei un uomo migliore di Jon. Jon lo ha ucciso.',
    },
  },
  ygTormund29: {
    character: 'tormund',
    type: { en: 'Leader of the band', it: 'Capo della banda' },
    summary: {
      en: 'The leader of the band, who held her back when she tried to help Jon.',
      it: 'Il capo della banda, che l’ha trattenuta quando ha cercato di aiutare Jon.',
    },
  },
  ygJon30: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who left her for the Watch. She caught up with him on the road, and though he said he loved her she shot him three times as he rode away.',
      it: 'Il suo amante, che l’ha lasciata per i Guardiani della notte. Lo ha raggiunto per strada, e anche se lui le ha detto di amarla lo ha colpito con tre frecce mentre fuggiva a cavallo.',
    },
  },
  // Ygritte, the books
  ygJon151: {
    character: 'jon-snow',
    type: { en: 'Man she spared', it: 'L’uomo che l’ha risparmiata' },
    summary: {
      en: 'The crow she guards on the way to the camp. When the Lord of Bones doubts him, she tells Mance’s people he deserted and killed Qhorin Halfhand.',
      it: 'Il corvo che sorveglia lungo la strada per l’accampamento. Quando il Lord delle Ossa dubita di lui, lei spiega alla gente di Mance che ha disertato e ha ucciso Qhorin il Monco.',
    },
  },
  ygMance151: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, to whose tent she brings Jon.',
      it: 'Il Re oltre la Barriera, nella cui tenda porta Jon.',
    },
  },
  ygMance151B282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, to whose tent she brought Jon.',
      it: 'Mance Rayder, allora Re oltre la Barriera, nella cui tenda Ygritte ha portato Jon.',
    },
  },
  ygMance151B282B303: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, to whose tent she brought Jon.',
      it: 'Mance Rayder, allora Re oltre la Barriera, nella cui tenda Ygritte ha portato Jon.',
    },
  },
  ygJon159: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The crow she sleeps beside on the march. At the Fist she saves him by telling Mance they are lovers, and that night they are, for the first time.',
      it: 'Il corvo accanto a cui dorme durante la marcia. Al Pugno lo salva dicendo a Mance che sono amanti, e quella notte lo diventano per la prima volta.',
    },
  },
  ygTormund159: {
    character: 'tormund',
    type: { en: 'Chief of her band', it: 'Capo della sua banda' },
    summary: {
      en: 'The chief whose war band she and Jon join. His men sing a song of the last of the giants that makes her cry.',
      it: 'Il capo della banda a cui lei e Jon si uniscono. I suoi uomini cantano una canzone sull’ultimo dei giganti che la fa piangere.',
    },
  },
  ygStyr159: {
    character: 'styr',
    type: { en: 'Leader of the climb', it: 'Capo della scalata' },
    summary: {
      en: 'The Magnar of Thenn, who distrusts Jon. Mance sends her and Jon with him to climb the Wall.',
      it: 'Il Magnar di Thenn, che non si fida di Jon. Mance manda lei e Jon con lui a scalare la Barriera.',
    },
  },
  ygJon170: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover. In a cave said to run under the Wall, she asks him to hide there with her forever.',
      it: 'Il suo amante. In una grotta che si dice passi sotto la Barriera, gli chiede di nascondersi lì con lei per sempre.',
    },
  },
  ygJon185: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who would not kill the old man at the village by the lake, so she slit his throat. When a direwolf fell on the Thenns Jon fled, and an arrow struck his leg.',
      it: 'Il suo amante, che non ha voluto uccidere il vecchio nel villaggio sul lago, così gli ha tagliato la gola lei. Quando un meta-lupo si è avventato sui Thenn Jon è fuggito, e una freccia lo ha colpito alla gamba.',
    },
  },
  ygStyr185: {
    character: 'styr',
    type: { en: 'Leader of the climb', it: 'Capo della scalata' },
    summary: {
      en: 'The Magnar, who ordered Jon to kill the old man.',
      it: 'Il Magnar, che ha ordinato a Jon di uccidere il vecchio.',
    },
  },

  // Gilly, the show
  giCraster23: {
    character: 'craster',
    type: { en: 'Father and husband', it: 'Padre e marito' },
    summary: {
      en: 'The master of the keep, who complains of her cries as she gives birth. The child is a boy, and she knows Craster will give him to the White Walkers.',
      it: 'Il padrone della fortezza, che si lamenta delle sue grida mentre partorisce. È un maschio, e lei sa che Craster lo darà agli Estranei.',
    },
  },
  giSam23: {
    character: 'samwell-tarly',
    type: { en: 'Helper', it: 'Chi l’ha aiutata' },
    summary: {
      en: 'The brother who sees her son born. They both know what Craster will do with a boy.',
      it: 'Il confratello che vede nascere suo figlio. Entrambi sanno cosa farà Craster di un maschio.',
    },
  },
  giCraster24: {
    character: 'craster',
    type: { en: 'Father and husband', it: 'Padre e marito' },
    summary: {
      en: 'Her father and husband, who meant to give her son to the White Walkers. He was killed at his own table by a brother of the Watch.',
      it: 'Suo padre e marito, che voleva dare suo figlio agli Estranei. È stato ucciso alla sua stessa tavola da un confratello dei Guardiani della notte.',
    },
  },
  giSam24: {
    character: 'samwell-tarly',
    type: { en: 'Helper', it: 'Chi l’ha aiutata' },
    summary: {
      en: 'The brother who asks her the baby’s name, and who runs to her hut when the mutiny begins. She leads him and her son into the woods she knows.',
      it: 'Il confratello che le chiede il nome del bambino, e che corre alla sua capanna quando scoppia l’ammutinamento. Lei guida lui e suo figlio nei boschi che conosce.',
    },
  },
  giSam28: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother taking her and her son to Castle Black. He tells her about names, and kills the White Walker that comes for her son with a dragonglass dagger.',
      it: 'Il confratello che porta lei e suo figlio a Castello Nero. Le spiega i nomi, e uccide con un pugnale di vetro di drago l’Estraneo venuto a prendere suo figlio.',
    },
  },
  giSam30: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother who brought her to Castle Black, through the Wall at the Nightfort.',
      it: 'Il confratello che l’ha portata a Castello Nero, attraverso la Barriera al Forte della Notte.',
    },
  },
  giAemon30: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester of Castle Black, who lets her stay once he hears she is Craster’s wife.',
      it: 'Il maestro di Castello Nero, che le permette di restare quando sente che è una moglie di Craster.',
    },
  },
  giBran30: {
    character: 'bran-stark',
    type: { en: 'Boy at the Nightfort', it: 'Ragazzo al Forte della Notte' },
    summary: {
      en: 'Jon’s crippled brother, whom they meet at the Nightfort. Sam leads him through the Wall to the north.',
      it: 'Il fratello storpio di Jon, che incontrano al Forte della Notte. Sam lo guida attraverso la Barriera verso nord.',
    },
  },
  // Gilly, the books
  giSam177: {
    character: 'samwell-tarly',
    type: { en: 'Helper', it: 'Chi l’ha aiutata' },
    summary: {
      en: 'The brother she asks to take her away on a horse, somewhere warm, as the mutineers turn on Craster’s wives.',
      it: 'Il confratello a cui chiede di portarla via a cavallo, in un posto caldo, mentre gli ammutinati si scagliano contro le mogli di Craster.',
    },
  },
  giCraster177: {
    character: 'craster',
    type: { en: 'Father and husband', it: 'Padre e marito' },
    summary: {
      en: 'Her father and husband, who gave his sons to the gods. She had just borne a son when Dirk slit his throat.',
      it: 'Suo padre e marito, che dava i figli maschi agli dèi. Lei aveva appena partorito un maschio quando Dirk gli ha tagliato la gola.',
    },
  },
  giSam190: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother taking her south. At Whitetree the dead kill their horse and close in on her and her son, until ravens tear them apart and a rider in black on an elk calls out to Sam.',
      it: 'Il confratello che la porta verso sud. A Whitetree i morti uccidono il loro cavallo e si stringono attorno a lei e a suo figlio, finché i corvi non li fanno a pezzi e un cavaliere in nero su un alce chiama Sam.',
    },
  },

  // Craster
  crJeor23: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, whose survivors Craster takes in only when he sees them finger their weapons. He tells Jeor his gods are the White Walkers, who will spare him.',
      it: 'Il lord comandante, i cui sopravvissuti Craster accoglie solo quando li vede toccare le armi. Dice a Jeor che i suoi dèi sono gli Estranei, che lo risparmieranno.',
    },
  },
  crSam23: {
    character: 'samwell-tarly',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The fat brother Craster suggests the others eat.',
      it: 'Il confratello grasso che Craster suggerisce agli altri di mangiare.',
    },
  },
  crGilly23: {
    character: 'gilly',
    type: { en: 'Daughter and wife', it: 'Figlia e moglie' },
    summary: {
      en: 'His daughter and wife, whose cries in labour annoy him.',
      it: 'Sua figlia e moglie, le cui grida durante il parto lo infastidiscono.',
    },
  },
  // Older stale cards (#2716): Jeor dies in "And Now His Watch Is Ended" (24).
  crJeor24: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, whom Craster told to kill his wounded or leave. Jeor held Rast back from Craster’s axe.',
      it: 'Jeor Mormont, allora lord comandante, a cui Craster aveva detto di uccidere i feriti o di andarsene. Jeor ha trattenuto Rast davanti all’ascia di Craster.',
    },
  },
  crRast24: {
    character: 'rast',
    type: { en: 'Guest who insulted him', it: 'Ospite che lo ha insultato' },
    summary: {
      en: 'A brother who demanded his hidden stores and called him a bastard. Craster threatened him with his axe.',
      it: 'Un confratello che pretendeva le sue provviste nascoste e gli ha dato del bastardo. Craster lo ha minacciato con l’ascia.',
    },
  },
  crGillySon: {
    character: 'gilly',
    type: { en: 'Daughter and wife', it: 'Figlia e moglie' },
    summary: {
      en: 'His daughter and wife, who had just borne a son.',
      it: 'Sua figlia e moglie, che aveva appena partorito un maschio.',
    },
  },
  crSam24: {
    character: 'samwell-tarly',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The fat brother he joked about eating.',
      it: 'Il confratello grasso che aveva proposto di mangiare.',
    },
  },
  crJeor177: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, who brought forty-four survivors of the Fist to Craster’s keep. Craster wanted them gone.',
      it: 'Jeor Mormont, allora lord comandante, che ha portato alla fortezza di Craster quarantaquattro sopravvissuti del Pugno. Craster li voleva fuori dai piedi.',
    },
  },
  crKarl177: {
    character: 'clubfoot-karl',
    type: { en: 'Guest he attacked', it: 'Ospite che ha aggredito' },
    summary: {
      en: 'One of the brothers who accused him of hiding food. Craster went for him, and the mutiny began.',
      it: 'Uno dei confratelli che lo accusavano di nascondere il cibo. Craster gli si è scagliato contro, e così è cominciato l’ammutinamento.',
    },
  },
  crDirk177: {
    character: 'dirk',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The brother who slit his throat.',
      it: 'Il confratello che gli ha tagliato la gola.',
    },
  },

  // Dolorous Edd
  edSam24: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother he and Grenn left behind at the Fist. On the march they would not leave him again.',
      it: 'Un confratello che lui e Grenn hanno lasciato indietro al Pugno. Durante la marcia non lo hanno più abbandonato.',
    },
  },
  // Older stale cards (#2716): Jeor dies in "And Now His Watch Is Ended" (24).
  edJeor24: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, killed by Rast in the mutiny at Craster’s Keep.',
      it: 'Jeor Mormont, allora lord comandante, ucciso da Rast nell’ammutinamento alla Fortezza di Craster.',
    },
  },
  edCraster24: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the holdfast, who mocked the survivors of the Fist. He was killed at his own table in the mutiny.',
      it: 'Il padrone del fortino, che derideva i sopravvissuti del Pugno. È stato ucciso alla sua stessa tavola durante l’ammutinamento.',
    },
  },
  edJeor177: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, stabbed by Ollo in the mutiny at Craster’s Keep. Edd got away with Grenn and a few others.',
      it: 'Jeor Mormont, allora lord comandante, pugnalato da Ollo durante l’ammutinamento alla Fortezza di Craster. Edd è riuscito a fuggire con Grenn e pochi altri.',
    },
  },
  edCraster177: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the holdfast, whom Edd called no friend. Dirk slit his throat at his own table.',
      it: 'Il padrone del fortino, che Edd non considerava un amico. Dirk gli ha tagliato la gola alla sua stessa tavola.',
    },
  },
  edGrenn177: {
    character: 'grenn',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother who fled the mutineers with him.',
      it: 'Un confratello fuggito con lui dagli ammutinati.',
    },
  },

  // Jeor, Craster and Thoren in the past tense on the pages of the officers
  jaThorenPast: {
    character: 'thoren-smallwood',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who led the vanguard. When Thoren said there had been wildlings at Whitetree a year before, Jarman answered that much can change in a year.',
      it: 'Il ranger a capo dell’avanguardia. Quando Thoren aveva detto che un anno prima a Whitetree c’erano dei bruti, Jarman aveva risposto che in un anno può cambiare molto.',
    },
  },
  jaCrasterPast: {
    character: 'craster',
    type: { en: 'Host', it: 'Padrone di casa' },
    summary: {
      en: 'The master of the holdfast. Jarman asked him about Mance Rayder, and Craster said the free folk had no need of kings.',
      it: 'Il padrone del fortino. Jarman gli aveva chiesto di Mance Rayder, e Craster aveva risposto che i bruti non avevano bisogno di re.',
    },
  },
  jaJeorPast: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, who had Jarman’s scouts ride out first from Whitetree.',
      it: 'Jeor Mormont, allora lord comandante, che da Whitetree aveva mandato avanti per primi gli esploratori di Jarman.',
    },
  },
  maThorenPast: {
    character: 'thoren-smallwood',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who led the vanguard. He wore a dead officer’s armour, and said there had been wildlings at Whitetree a year before.',
      it: 'Il ranger a capo dell’avanguardia. Indossava l’armatura di un ufficiale morto, e aveva detto che un anno prima a Whitetree c’erano dei bruti.',
    },
  },
  maJeorPast: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, who put Mallador in charge of the baggage train.',
      it: 'Jeor Mormont, allora lord comandante, che aveva affidato le salmerie a Mallador.',
    },
  },
  stJeorPast: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'The Lord Commander at the Fist, to whom Qhorin sent him with word of what lay ahead: giants, wargs, and trees with eyes again.',
      it: 'Il lord comandante al Pugno, da cui Qhorin lo aveva mandato con notizie di ciò che li attendeva: giganti, mutaforma e alberi che avevano di nuovo gli occhi.',
    },
  },

  // Thoren Smallwood, at his death
  thJeor162: {
    character: 'jeor-mormont',
    type: { en: 'Lord Commander', it: 'Lord comandante' },
    summary: {
      en: 'The Lord Commander, whom Thoren urged to give battle to Mance Rayder’s host. Jeor waited for the scouts, then chose to march.',
      it: 'Il lord comandante, che Thoren spingeva a dare battaglia all’esercito di Mance Rayder. Jeor ha aspettato gli esploratori, poi ha scelto di marciare.',
    },
  },
  thJeor162B177: {
    character: 'jeor-mormont',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'Jeor Mormont, then Lord Commander, whom Thoren urged to give battle to Mance Rayder’s host. Jeor waited for the scouts, then chose to march.',
      it: 'Jeor Mormont, allora lord comandante, che Thoren spingeva a dare battaglia all’esercito di Mance Rayder. Jeor ha aspettato gli esploratori, poi ha scelto di marciare.',
    },
  },
  thJarman162: {
    character: 'jarman-buckwell',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'The ranger who led the scouts into the mountains, and had not come back.',
      it: 'Il ranger che guidava gli esploratori sulle montagne, e non era ancora tornato.',
    },
  },
  thMallador162: {
    character: 'mallador-locke',
    type: { en: 'Fellow officer', it: 'Altro ufficiale' },
    summary: {
      en: 'An officer who wanted to fall back to the Wall rather than fight.',
      it: 'Un ufficiale che voleva ripiegare sulla Barriera piuttosto che combattere.',
    },
  },
  thQhorinPast: {
    character: 'qhorin-halfhand',
    type: {
      en: 'Ranger of the Shadow Tower',
      it: 'Ranger della Torre delle Ombre',
    },
    summary: {
      en: 'The ranger who arrived with a hundred men, and led a party into the pass himself.',
      it: 'Il ranger arrivato con cento uomini, che aveva guidato di persona un gruppo nel passo.',
    },
  },

  // The Lord of Bones
  lbJon151: {
    character: 'jon-snow',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The ranger he brings to Mance. He does not trust Jon, and Ygritte has to speak for him.',
      it: 'Il ranger che porta da Mance. Non si fida di lui, e Ygritte deve prendere le sue difese.',
    },
  },
  lbMance151: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, to whose camp on the Milkwater his band brings Jon.',
      it: 'Il Re oltre la Barriera, al cui accampamento sul Fiumelatte la sua banda porta Jon.',
    },
  },
  lbYgritte151: {
    character: 'ygritte',
    type: { en: 'Hunter of his band', it: 'Cacciatrice della sua banda' },
    summary: {
      en: 'A spearwife of his band, who guards Jon on the way and speaks for him.',
      it: 'Una lancera della sua banda, che sorveglia Jon lungo la strada e prende le sue difese.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 3's Jaime, Brienne and Harrenhal cards for the season-2 cast (#1655):
 * season 3 and A Storm of Swords through chapter 52. The show: "Dark Wings,
 * Dark Words" (episode 22) to "The Rains of Castamere" (29). The books:
 * Jaime I (chapter 145), III to VI (165, 175, 181 and 188) and Catelyn VII
 * (195). Cleos Frey dies in Jaime III (165) and Catelyn Stark at the Twins
 * (episode 29, chapter 195); from there every card that names them is in the
 * past tense. The new characters' own cards are in
 * `season-3.relationships.ts`.
 */
const harrenhal3 = {
  // Brienne of Tarth, the show
  briJaime22: {
    character: 'jaime-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The Kingslayer, whom she keeps on a leash on the way to King’s Landing. He mocks her love for Renly, then grabs her spare sword, and she beats him on a bridge. Bolton men take them both.',
      it: 'Lo Sterminatore di re, che tiene legato lungo la strada per Approdo del Re. Lui la deride per il suo amore per Renly, poi le sfila la spada di riserva, e lei lo sconfigge su un ponte. Gli uomini dei Bolton li catturano entrambi.',
    },
  },
  briJaime25: {
    character: 'jaime-lannister',
    type: { en: 'Fellow captive', it: 'Compagno di prigionia' },
    summary: {
      en: 'Taken with her. He talked their captors out of raping her and lost his sword hand to them. In the bath at Harrenhal he tells her why he killed King Aerys, and she catches him when he faints.',
      it: 'Catturato con lei. Ha convinto i loro carcerieri a non violentarla, e da loro ha perso la mano della spada. Nel bagno di Harrenhal le racconta perché ha ucciso re Aerys, e lei lo sorregge quando sviene.',
    },
  },
  briRoose26: {
    character: 'roose-bolton',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The lord holding Harrenhal. He sends Jaime to King’s Landing, but keeps her there to charge her with treason.',
      it: 'Il lord che tiene Harrenhal. Manda Jaime ad Approdo del Re, ma trattiene lei per accusarla di tradimento.',
    },
  },
  briJaime27: {
    character: 'jaime-lannister',
    type: { en: 'Man who saves her', it: 'Uomo che la salva' },
    summary: {
      en: 'She asks him to keep his word to Catelyn, and he promises. Then he comes back to Harrenhal, jumps into the bear pit where she has been thrown, and takes her away with him.',
      it: 'Gli chiede di mantenere la parola data a Catelyn, e lui promette. Poi torna a Harrenhal, salta nella fossa dell’orso dove l’hanno gettata e la porta via con sé.',
    },
  },
  briCatelyn29: {
    character: 'catelyn-stark',
    type: { en: 'Former liege lady', it: 'Ex signora' },
    summary: {
      en: 'The lady she swore her fealty to, after Renly’s death. Catelyn was killed at the Twins.',
      it: 'La lady a cui ha giurato fedeltà dopo la morte di Renly. Catelyn è stata uccisa alle Torri Gemelle.',
    },
  },
  // Brienne of Tarth, the books
  briJaime145: {
    character: 'jaime-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The Kingslayer, whom she is taking down the river to King’s Landing. When a Tully galley overtakes them she sinks it with a boulder, and tells him she does it only for her oath.',
      it: 'Lo Sterminatore di re, che porta lungo il fiume verso Approdo del Re. Quando una galea dei Tully li raggiunge la affonda con un masso, e gli dice di farlo solo per il suo giuramento.',
    },
  },
  briCatelyn145: {
    character: 'catelyn-stark',
    type: { en: 'Liege lady', it: 'Signora' },
    summary: {
      en: 'The lady she serves. Brienne has sworn to her to bring Jaime to King’s Landing, in exchange for her daughters.',
      it: 'La lady che serve. Brienne le ha giurato di portare Jaime ad Approdo del Re, in cambio delle sue figlie.',
    },
  },
  briCleos145: {
    character: 'cleos-frey',
    type: { en: 'Travelling companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'Jaime’s cousin, sent along with them.',
      it: 'Il cugino di Jaime, mandato con loro.',
    },
  },
  briJaime165: {
    character: 'jaime-lannister',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The Kingslayer. He attacks her with Cleos’s sword, still in chains, and she beats him. When the Brave Companions take them, he tells them Tarth will pay a high ransom for her.',
      it: 'Lo Sterminatore di re. La attacca con la spada di Cleos, ancora in catene, e lei lo sconfigge. Quando i Bravi Camerati li catturano, dice loro che Tarth pagherà un ricco riscatto per lei.',
    },
  },
  briVargo165: {
    character: 'vargo-hoat',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The leader of the Brave Companions, whose men take her and Jaime and cut off Jaime’s hand.',
      it: 'Il capo dei Bravi Camerati, i cui uomini catturano lei e Jaime e tagliano la mano a Jaime.',
    },
  },
  briCleos165: {
    character: 'cleos-frey',
    type: { en: 'Travelling companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'Jaime’s cousin, killed on the road by outlaws’ arrows.',
      it: 'Il cugino di Jaime, ucciso lungo la strada dalle frecce dei fuorilegge.',
    },
  },
  briJaime181: {
    character: 'jaime-lannister',
    type: { en: 'Fellow captive', it: 'Compagno di prigionia' },
    summary: {
      en: 'On the road he saved her from rape by shouting about her ransom. In the bathhouse at Harrenhal he tells her why he killed King Aerys, and she calls for help when he faints.',
      it: 'Lungo la strada l’ha salvata dallo stupro gridando del suo riscatto. Nel bagno di Harrenhal le racconta perché ha ucciso re Aerys, e lei chiama aiuto quando sviene.',
    },
  },
  briRoose181: {
    character: 'roose-bolton',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The lord holding Harrenhal. When she asks about Arya, he says the girl has been found. He sends Jaime to his father but leaves her to Vargo.',
      it: 'Il lord che tiene Harrenhal. Quando lei gli chiede di Arya, risponde che la ragazza è stata ritrovata. Manda Jaime da suo padre ma lascia lei a Vargo.',
    },
  },
  briVargo181: {
    character: 'vargo-hoat',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The sellsword who holds her for a ransom in sapphires he thinks Tarth has.',
      it: 'Il mercenario che la tiene prigioniera per un riscatto in zaffiri che crede Tarth possieda.',
    },
  },
  briJaime188: {
    character: 'jaime-lannister',
    type: { en: 'Man who saves her', it: 'Uomo che la salva' },
    summary: {
      en: 'He comes back to Harrenhal and jumps into the bear pit where she has been thrown. When she asks why, he says he dreamed of her.',
      it: 'Torna a Harrenhal e salta nella fossa dell’orso dove l’hanno gettata. Quando lei gli chiede perché, risponde di averla sognata.',
    },
  },
  briVargo188: {
    character: 'vargo-hoat',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The sellsword whose ear she bit off. He has her thrown into the bear pit with a tourney sword, and will not pull her out.',
      it: 'Il mercenario a cui ha staccato un orecchio a morsi. La fa gettare nella fossa dell’orso con una spada da torneo, e si rifiuta di tirarla fuori.',
    },
  },
  briWalton188: {
    character: 'steelshanks-walton',
    type: { en: 'Rescuer', it: 'Soccorritore' },
    summary: {
      en: 'The captain of Jaime’s escort. His men fill the bear with crossbow bolts.',
      it: 'Il capitano della scorta di Jaime. I suoi uomini crivellano l’orso di quadrelli.',
    },
  },
  briCatelyn195: {
    character: 'catelyn-stark',
    type: { en: 'Former liege lady', it: 'Ex signora' },
    summary: {
      en: 'The lady she served. Brienne swore to her to bring Jaime to King’s Landing, in exchange for her daughters. Catelyn was killed at the Twins.',
      it: 'La lady che serviva. Brienne le aveva giurato di portare Jaime ad Approdo del Re, in cambio delle sue figlie. Catelyn è stata uccisa alle Torri Gemelle.',
    },
  },
  // Vargo Hoat, the books
  vagJaime165: {
    character: 'jaime-lannister',
    type: { en: 'Captive', it: 'Prigioniero' },
    summary: {
      en: 'The Kingslayer, taken by his men. Jaime offers his father’s gold, and Vargo answers that he will send Tywin a message: Jaime’s sword hand, cut off.',
      it: 'Lo Sterminatore di re, catturato dai suoi uomini. Jaime gli offre l’oro di suo padre, e Vargo risponde che manderà a Tywin un messaggio: la mano della spada di Jaime, tagliata.',
    },
  },
  vagBrienne165: {
    character: 'brienne-of-tarth',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The woman taken with Jaime, worth a high ransom, Jaime claims.',
      it: 'La donna catturata con Jaime, che secondo Jaime vale un ricco riscatto.',
    },
  },
  vagRoose175: {
    character: 'roose-bolton',
    type: { en: 'Paymaster', it: 'Committente' },
    summary: {
      en: 'The northern lord he brings Jaime to at Harrenhal. Roose is disgusted by the lost hand.',
      it: 'Il lord del Nord a cui porta Jaime a Harrenhal. Roose è disgustato dalla mano perduta.',
    },
  },
  vagBrienne175: {
    character: 'brienne-of-tarth',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The captive his men come to rape on the road, until Jaime shouts, loud enough for Vargo to hear, that she is worth sapphires.',
      it: 'La prigioniera che i suoi uomini vogliono violentare lungo la strada, finché Jaime non grida, abbastanza forte da farsi sentire da Vargo, che vale degli zaffiri.',
    },
  },
  vagBrienne188: {
    character: 'brienne-of-tarth',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The captive who bit off his ear. He has her thrown into the bear pit, and Jaime, back with Bolton’s men, takes her away.',
      it: 'La prigioniera che gli ha staccato un orecchio a morsi. La fa gettare nella fossa dell’orso, e Jaime, tornato con gli uomini di Bolton, la porta via.',
    },
  },
  vagJaime188: {
    character: 'jaime-lannister',
    type: { en: 'Captive he lost', it: 'Prigioniero perduto' },
    summary: {
      en: 'The Kingslayer, back with two hundred Bolton men to take Brienne. Outnumbered, Vargo asks him to tell his father he was merciful, and Jaime promises him his ransom.',
      it: 'Lo Sterminatore di re, tornato con duecento uomini di Bolton per prendere Brienne. In inferiorità numerica, Vargo gli chiede di dire a suo padre che è stato misericordioso, e Jaime gli promette il riscatto.',
    },
  },
  vagRoose188: {
    character: 'roose-bolton',
    type: { en: 'Paymaster', it: 'Committente' },
    summary: {
      en: 'The northern lord who left him Harrenhal when he marched for the Twins.',
      it: 'Il lord del Nord che gli ha lasciato Harrenhal quando è partito per le Torri Gemelle.',
    },
  },
  // Cleos Frey, the books
  cleJaime145: {
    character: 'jaime-lannister',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, sent with him toward King’s Landing. Cleos shaves Jaime’s head so he will be harder to recognize.',
      it: 'Suo cugino, mandato con lui verso Approdo del Re. Cleos gli rasa la testa perché sia più difficile riconoscerlo.',
    },
  },
  cleBrienne145: {
    character: 'brienne-of-tarth',
    type: { en: 'Escort', it: 'Scorta' },
    summary: {
      en: 'The woman taking Jaime and him down the river, for Catelyn Stark.',
      it: 'La donna che porta lui e Jaime lungo il fiume, per conto di Catelyn Stark.',
    },
  },
  cleJaime165: {
    character: 'jaime-lannister',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin. On the road, outlaws’ arrows strike Cleos and his horse drags him to his death. Jaime takes his sword.',
      it: 'Suo cugino. Lungo la strada le frecce dei fuorilegge colpiscono Cleos e il suo cavallo lo trascina a morte. Jaime prende la sua spada.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 4's King's Landing cards for the season-2 cast (#1763): season 4
 * and A Storm of Swords from chapter 53, episodes 31 to 40 and chapters 197
 * to 225. The king dies at his wedding feast at 32 / 204: from there each
 * card that names him is in the past tense. A card without a medium in its
 * comment reads in both.
 */
const kingsLanding4 = {
  // Margaery, both media
  marJoffreyWidow: {
    character: 'joffrey-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The king she married. He died the same day, at their wedding feast.',
      it: 'Il re che ha sposato. È morto quello stesso giorno, al banchetto di nozze.',
    },
  },
  // Margaery, the show
  marTommenCourt: {
    character: 'tommen-baratheon',
    type: { en: 'Betrothed', it: 'Promesso sposo' },
    summary: {
      en: 'The boy king she is now to marry. Before his coronation she slipped into his chambers at night to win him over.',
      it: 'Il giovane re che ora dovrà sposare. Prima dell’incoronazione si è intrufolata di notte nelle sue stanze per conquistarlo.',
    },
  },
  marOlennaWarns: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, about to leave for Highgarden. She warns Margaery to win Tommen over before Cersei turns him against her.',
      it: 'Sua nonna, in partenza per Alto Giardino. La avverte di conquistare Tommen prima che Cersei glielo metta contro.',
    },
  },
  marCerseiPeace: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'Tommen’s mother. At the coronation Cersei makes a show of peace, and Margaery stays wary.',
      it: 'La madre di Tommen. All’incoronazione Cersei finge di cercare la pace, e Margaery resta diffidente.',
    },
  },
  // Margaery, the books
  marTommenPlan: {
    character: 'tommen-baratheon',
    type: { en: 'Intended husband', it: 'Futuro marito' },
    summary: {
      en: 'The new king, Joffrey’s brother, chosen by Lord Tywin as her next husband.',
      it: 'Il nuovo re, fratello di Joffrey, scelto da lord Tywin come suo prossimo marito.',
    },
  },

  // Mace, both media
  macTyrionJudge: {
    character: 'tyrion-lannister',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'The dwarf accused of the king’s murder, whom Mace is one of three lords to judge.',
      it: 'Il nano accusato dell’omicidio del re, che Mace è uno dei tre lord a giudicare.',
    },
  },
  macMargaeryWidow: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, widowed on her wedding day when the king died at the feast.',
      it: 'Sua figlia, rimasta vedova il giorno delle nozze, quando il re è morto al banchetto.',
    },
  },

  // Garlan (books only)
  // Older stale cards (#2720): reworded in its own book snapshot.
  garJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king his sister married. Joffrey died at the wedding feast.',
      it: 'Il re che ha sposato sua sorella. Joffrey è morto al banchetto di nozze.',
    },
  },

  // Lollys (books only)
  lolBronn: {
    character: 'bronn',
    type: { en: 'Betrothed', it: 'Promesso sposo' },
    summary: {
      en: 'The sellsword knight she is to marry.',
      it: 'Il cavaliere mercenario che deve sposare.',
    },
  },

  // Round 1 (#1795)
  macLorasSon: {
    character: 'loras-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, the Knight of Flowers.',
      it: 'Suo figlio, il Cavaliere di Fiori.',
    },
  },
  osmJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'King he guarded', it: 'Re che proteggeva' },
    summary: {
      en: 'The king he was to keep alive on the walls during the battle. He died at his wedding feast.',
      it: 'Il re che doveva tenere in vita sulle mura durante la battaglia. È morto al suo banchetto di nozze.',
    },
  },
  halJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'King who ennobled him', it: 'Re che lo ha nominato lord' },
    summary: {
      en: 'The king who named him a lord for the wildfire. He died at his wedding feast.',
      it: 'Il re che lo ha nominato lord per l’altofuoco. È morto al suo banchetto di nozze.',
    },
  },
  daiJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'King she was sent to', it: 'Re a cui è stata mandata' },
    summary: {
      en: 'The king she and Ros were hired out to as a gift. He made Ros beat her, and he died at his wedding feast.',
      it: 'Il re a cui lei e Ros sono state mandate in dono. Ha costretto Ros a picchiarla, ed è morto al suo banchetto di nozze.',
    },
  },

  // Round 2 (#1795)
  // Older stale cards (#2720): reworded in its own book snapshot.
  macJoffreyDead: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king his daughter married. Joffrey died at the wedding feast.',
      it: 'Il re che ha sposato sua figlia. Joffrey è morto al banchetto di nozze.',
    },
  },
  macTyrionCondemned: {
    character: 'tyrion-lannister',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'The dwarf he judged for the king’s murder, condemned once his champion fell.',
      it: 'Il nano che ha giudicato per l’omicidio del re, condannato dopo la caduta del suo campione.',
    },
  },
  marSansaGone: {
    character: 'sansa-stark',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The Stark girl she befriended, now Tyrion’s wife. She vanished on the night of the wedding feast.',
      it: 'La ragazza Stark di cui è diventata amica, ora moglie di Tyrion. È sparita la notte del banchetto di nozze.',
    },
  },
  daiTyrionAccused: {
    character: 'tyrion-lannister',
    type: { en: 'Her payer', it: 'Chi la pagava' },
    summary: {
      en: 'The former Hand, who hired her and Ros out to the king. He is accused of the king’s murder.',
      it: 'L’ex Primo Cavaliere, che ha mandato lei e Ros dal re. È accusato dell’omicidio del re.',
    },
  },
  osmTyrionAccused: {
    character: 'tyrion-lannister',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'The former Hand, who set the Kingsguard to guard the king on the walls. He is accused of the king’s murder.',
      it: 'L’ex Primo Cavaliere, che ha messo la Guardia reale a proteggere il re sulle mura. È accusato dell’omicidio del re.',
    },
  },
  // Present states (#2726), Tyrion XI (221): Tyrion escapes and kills
  // Tywin.
  osmTyrion221: {
    character: 'tyrion-lannister',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'The former Hand, who set the Kingsguard to guard the king on the walls. He was then accused of the king’s murder.',
      it: 'L’ex Primo Cavaliere, che ha messo la Guardia reale a proteggere il re sulle mura. Allora era accusato dell’omicidio del re.',
    },
  },
  lolTyrionAccused: {
    character: 'tyrion-lannister',
    type: { en: 'Match her mother wanted', it: 'Marito voluto dalla madre' },
    summary: {
      en: 'The dwarf her mother once wanted for her, now accused of the king’s murder.',
      it: 'Il nano che sua madre un tempo voleva per lei, ora accusato dell’omicidio del re.',
    },
  },
  // Present states (#2726), Tyrion XI (221): Tyrion escapes and kills
  // Tywin.
  lolTyrion221: {
    character: 'tyrion-lannister',
    type: { en: 'Match her mother wanted', it: 'Marito voluto dalla madre' },
    summary: {
      en: 'The dwarf her mother once wanted for her, then accused of the king’s murder.',
      it: 'Il nano che sua madre un tempo voleva per lei, allora accusato dell’omicidio del re.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Brienne, Pod and Jaime's road (#1767): Brienne's stage-4 cards. The
 * show: "Two Swords" (31), "The Lion and the Rose" (32), "Oathkeeper"
 * (34), "First of His Name" (35), "Mockingbird" (37) and "The Children"
 * (40), where she meets Arya and the Hound. The books: Jaime VII (206),
 * where Jaime has her held, and Jaime IX (216), where he sends her out; her
 * search is told in A Feast for Crows, past the stage. Joffrey dies at
 * 32 / 204. The show sends Podrick with her; the books' Podrick joins her
 * only in A Feast for Crows.
 */
const road4 = {
  // The show: "Two Swords" (31) and "The Lion and the Rose" (32).
  briJaime31: {
    character: 'jaime-lannister',
    type: { en: 'Man who saved her', it: 'Uomo che l’ha salvata' },
    summary: {
      en: 'Back in King’s Landing, she presses him in the godswood to keep his oath to Catelyn and get Sansa out of the city. He says nowhere is safer, but cannot look Brienne in the eye and say that Sansa is safe there.',
      it: 'Tornati ad Approdo del Re, nel parco degli dei Brienne gli chiede di mantenere il giuramento fatto a Catelyn e di portare Sansa fuori dalla città. Jaime risponde che non c’è posto più sicuro, ma non riesce a guardare Brienne negli occhi e dirle che lì Sansa è al sicuro.',
    },
  },
  briMargaery31: {
    character: 'margaery-tyrell',
    type: { en: 'Renly’s widow', it: 'Vedova di Renly' },
    summary: {
      en: 'Renly’s widow. Brienne tells her that a shadow with Stannis’s face killed him, and swears to avenge their king.',
      it: 'La vedova di Renly. Brienne le racconta che a uccidere Renly è stata un’ombra con il volto di Stannis, e giura di vendicare il loro re.',
    },
  },
  briCersei32: {
    character: 'cersei-lannister',
    type: { en: 'Jaime’s sister', it: 'Sorella di Jaime' },
    summary: {
      en: 'Jaime’s sister. At the wedding feast she thanks Brienne for bringing Jaime back, then asks whether she loves him. Brienne leaves without answering.',
      it: 'La sorella di Jaime. Al banchetto di nozze ringrazia Brienne per aver riportato Jaime a casa, poi le chiede se ama Jaime. Brienne se ne va senza rispondere.',
    },
  },
  // Joffrey dies in "The Lion and the Rose" (32) (#2717).
  briJoffrey32: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Defunto re' },
    summary: {
      en: 'Joffrey, then king, who takes her for Renly’s killer when she bows at his wedding. He dies at the feast, poisoned.',
      it: 'Joffrey, allora re, che quando Brienne si inchina alle sue nozze la scambia per l’assassina di Renly. Joffrey muore al banchetto, avvelenato.',
    },
  },
  // The show: "Oathkeeper" (34) and "First of His Name" (35).
  briJaime34: {
    character: 'jaime-lannister',
    type: { en: 'Man who sends her', it: 'Uomo che la manda' },
    summary: {
      en: 'He sends her to find Sansa and keep her far from Cersei, with new armour, a squire and his Valyrian steel sword, which she names Oathkeeper.',
      it: 'La manda a trovare Sansa e a tenerla lontana da Cersei, con un’armatura nuova, uno scudiero e la spada d’acciaio di Valyria di Jaime, che Brienne chiama Giuramento.',
    },
  },
  briPodrick34: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Tyrion’s former squire, whom Jaime gives her. She thinks he will slow her down, but takes him.',
      it: 'L’ex scudiero di Tyrion, che Jaime le affida. Brienne pensa che la rallenterà, ma lo porta con sé.',
    },
  },
  briSansa34: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter, who vanished from the city when the king died. Brienne swears to find her and keep her safe.',
      it: 'La figlia maggiore di Catelyn, sparita dalla città alla morte del re. Brienne giura di trovarla e di proteggerla.',
    },
  },
  briPodrick35: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, clumsy on the road. She tries to release him from his vow, but he stays; when he tells her he killed Ser Mandon Moore to save Tyrion, she lets him help with her armour.',
      it: 'Il suo scudiero, maldestro lungo la strada. Brienne cerca di scioglierlo dal giuramento, ma Pod resta; quando le racconta di aver ucciso ser Mandon Moore per salvare Tyrion, lei gli permette di aiutarla con l’armatura.',
    },
  },
  briJon35: {
    character: 'jon-snow',
    type: { en: 'Sansa’s half-brother', it: 'Fratellastro di Sansa' },
    summary: {
      en: 'Sansa’s half-brother at Castle Black, where Brienne thinks Sansa may have gone.',
      it: 'Il fratellastro di Sansa al Castello Nero, dove Brienne pensa che Sansa possa essersi rifugiata.',
    },
  },
  // The show: "Mockingbird" (37).
  briHotPie37: {
    character: 'hot-pie',
    type: { en: 'Baker', it: 'Fornaio' },
    summary: {
      en: 'The baker at an inn on her road. When she says she seeks Sansa for Catelyn, he calls the Starks traitors; then he gives her a wolf-shaped loaf and says he has seen Arya alive, with the Hound.',
      it: 'Il fornaio di una locanda lungo la strada. Quando Brienne dice di cercare Sansa per conto di Catelyn, lui chiama traditori gli Stark; poi le regala una pagnotta a forma di lupo e le dice di aver visto Arya viva, insieme al Mastino.',
    },
  },
  briArya37: {
    character: 'arya-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s younger daughter, long thought dead. Told she was seen alive with the Hound, Brienne sets out for the Eyrie, where Pod reckons the Hound will take her for a ransom.',
      it: 'La figlia minore di Catelyn, creduta morta da tempo. Saputo che è stata vista viva con il Mastino, Brienne parte per il Nido dell’Aquila, dove secondo Pod il Mastino la porterà per un riscatto.',
    },
  },
  // The show: "The Children" (40).
  briArya40: {
    character: 'arya-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s younger daughter, met with the Hound near the Bloody Gate. Brienne offers to take her to safety, but when she says Jaime gave her the sword, Arya takes her for a Lannister servant and slips away during the fight.',
      it: 'La figlia minore di Catelyn, incontrata con il Mastino vicino alla Porta Insanguinata. Brienne le offre di portarla al sicuro, ma quando dice che la spada gliel’ha data Jaime, Arya la crede al servizio dei Lannister e durante il duello si dilegua.',
    },
  },
  briSandor40: {
    character: 'sandor-clegane',
    type: { en: 'Opponent', it: 'Avversario' },
    summary: {
      en: 'The Hound. He tells her Arya’s aunt in the Eyrie is dead, refuses to give Arya up and fights her. Brienne beats him and sends him over a ledge.',
      it: 'Il Mastino. Le dice che la zia di Arya al Nido dell’Aquila è morta, si rifiuta di consegnarle Arya e si batte con lei. Brienne lo sconfigge e lo fa precipitare da una sporgenza.',
    },
  },
  briPodrick40: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, who knows the Hound on sight, then watches the fight instead of Arya.',
      it: 'Il suo scudiero, che riconosce subito il Mastino e poi guarda il duello invece di badare ad Arya.',
    },
  },
  // The books: Jaime VII (206) and IX (216).
  briJaime206: {
    character: 'jaime-lannister',
    type: { en: 'Man who saved her', it: 'Uomo che l’ha salvata' },
    summary: {
      en: 'He brings her to King’s Landing, but when Loras accuses her of Renly’s murder in the yard, Jaime has her taken to a tower cell.',
      it: 'La porta ad Approdo del Re, ma quando Loras la accusa dell’omicidio di Renly nel cortile, Jaime la fa rinchiudere in una cella della torre.',
    },
  },
  briLoras206: {
    character: 'loras-tyrell',
    type: { en: 'Accuser', it: 'Accusatore' },
    summary: {
      en: 'The knight of the Kingsguard who confronts her in the Red Keep’s yard and accuses her of killing Renly.',
      it: 'Il cavaliere della Guardia reale che la affronta nel cortile della Fortezza Rossa e la accusa di aver ucciso Renly.',
    },
  },
  briJaime216: {
    character: 'jaime-lannister',
    type: { en: 'Man who sends her', it: 'Uomo che la manda' },
    summary: {
      en: 'He has her brought from her cell and sends her to find and protect Catelyn’s daughters, as they both swore. He gives her his Valyrian sword, forged from Eddard Stark’s Ice, to be called Oathkeeper.',
      it: 'La fa portare fuori dalla cella e la manda a trovare e proteggere le figlie di Catelyn, come avevano giurato entrambi. Le dà la spada di Valyria di Jaime, forgiata da Ghiaccio, lo spadone di Eddard Stark, perché la chiami Giuramento.',
    },
  },
  briLoras216: {
    character: 'loras-tyrell',
    type: { en: 'Accuser', it: 'Accusatore' },
    summary: {
      en: 'The knight who accused her of killing Renly. After talking with her, he comes to think she may be innocent.',
      it: 'Il cavaliere che l’ha accusata di aver ucciso Renly. Dopo averle parlato, comincia a pensare che possa essere innocente.',
    },
  },
  briSansa216: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter, gone from King’s Landing since the king’s death. Jaime sends Brienne to find her.',
      it: 'La figlia maggiore di Catelyn, scomparsa da Approdo del Re dalla morte del re. Jaime manda Brienne a cercarla.',
    },
  },
  briArya216: {
    character: 'arya-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s younger daughter. Jaime tells Brienne that the girl the court is sending north under Arya’s name is not the real Arya.',
      it: 'La figlia minore di Catelyn. Jaime dice a Brienne che la ragazza che la corte manda al Nord con il nome di Arya non è la vera Arya.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 4 (#1766), Arya and the Hound: Polliver dies at the inn in both
 * media, by Arya's hand in the show ("Two Swords", 31) and by the Hound's
 * in the books (Arya XIII, 218), where the Tickler dies too. The show's
 * Tickler died in season 2.
 */
const arya4 = {
  // Polliver, the show
  polArya31: {
    character: 'arya-stark',
    type: { en: 'Girl who kills him', it: 'Ragazza che lo uccide' },
    summary: {
      en: 'The girl whose sword he took. At an inn she slashes his leg, takes Needle back and kills him with it, the way he killed her friend Lommy.',
      it: 'La ragazza a cui aveva preso la spada. In una locanda Arya lo ferisce a una gamba, si riprende Ago e lo uccide con quella spada, come lui aveva ucciso Lommy, amico di Arya.',
    },
  },
  polSandor31: {
    character: 'sandor-clegane',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The Hound, whom he asks to ride with his men. Sandor refuses, and they fight.',
      it: 'Il Mastino, a cui chiede di unirsi ai suoi uomini. Sandor rifiuta, e si battono.',
    },
  },
  polLommy31: {
    character: 'lommy',
    type: { en: 'Boy he killed', it: 'Ragazzo che ha ucciso' },
    summary: {
      en: 'The wounded recruit he killed with Needle at the holdfast. Arya kills Polliver the same way.',
      it: 'La recluta ferita che Polliver ha ucciso con Ago alla fortezza. Arya uccide Polliver nello stesso modo.',
    },
  },
  // Polliver, the books
  polArya218: {
    character: 'arya-stark',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The captive whose sword he wore. She comes to the inn at the crossroads with the Hound, and after the fight she takes Needle back.',
      it: 'La prigioniera di cui portava la spada. Arriva alla locanda all’incrocio con il Mastino, e dopo lo scontro si riprende Ago.',
    },
  },
  polSandor218: {
    character: 'sandor-clegane',
    type: { en: 'Killer', it: 'Assassino' },
    summary: {
      en: 'The Hound, who will not go back to Harrenhal. Polliver and the Tickler fight him at the inn at the crossroads, and the Hound kills Polliver.',
      it: 'Il Mastino, che non vuole tornare a Harrenhal. Polliver e Messer Sottile si battono con lui alla locanda all’incrocio, e il Mastino uccide Polliver.',
    },
  },
  polTickler218: {
    character: 'tickler',
    type: { en: 'Fellow man-at-arms', it: 'Altro uomo d’arme' },
    summary: {
      en: 'Another of the Mountain’s men at the inn, killed in the same fight.',
      it: 'Un altro degli uomini della Montagna alla locanda, ucciso nello stesso scontro.',
    },
  },
  polGregor218: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The Mountain, whose man-at-arms he was.',
      it: 'La Montagna, di cui era uomo d’arme.',
    },
  },
  // The Tickler, the books
  tikArya218: {
    character: 'arya-stark',
    type: { en: 'Girl who kills him', it: 'Ragazza che lo uccide' },
    summary: {
      en: 'A prisoner from the march to Harrenhal, then travelling with the Hound. At the inn at the crossroads she kills the Tickler, stabbing him again and again and asking him the questions he asked his prisoners.',
      it: 'Una prigioniera della marcia verso Harrenhal, allora in viaggio con il Mastino. Alla locanda all’incrocio uccide Messer Sottile a pugnalate, facendogli le domande che lui faceva ai prigionieri.',
    },
  },
  tikSandor218: {
    character: 'sandor-clegane',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The Hound. The Tickler tells him the news of the realm, and that Gregor wants him back at Harrenhal. When Sandor refuses, the Tickler throws a knife at him.',
      it: 'Il Mastino. Messer Sottile gli racconta le notizie del reame, e che Gregor lo rivuole a Harrenhal. Quando Sandor rifiuta, Messer Sottile gli lancia un coltello.',
    },
  },
  tikPolliver218: {
    character: 'polliver',
    type: { en: 'Fellow man-at-arms', it: 'Altro uomo d’arme' },
    summary: {
      en: 'Another of the Mountain’s men at the inn, killed in the same fight.',
      it: 'Un altro degli uomini della Montagna alla locanda, ucciso nello stesso scontro.',
    },
  },
  tikGregor218: {
    character: 'gregor-clegane',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'The Mountain, whom he served. Gregor wanted Sandor brought back to Harrenhal.',
      it: 'La Montagna, che serviva. Gregor voleva che Sandor tornasse a Harrenhal.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 4 (#1770), Essos and Meereen: the cards of Arstan Whitebeard, Strong
 * Belwas and Drogon. The books: Daenerys V (chapter 201), where Belwas kills
 * Meereen's champion and Arstan names himself Barristan Selmy (#1619), and
 * Daenerys VI (215), where she takes Barristan back and exiles Jorah. The
 * show: Drogon, named at "The Children" (episode 40).
 */
const essos4 = {
  // Arstan Whitebeard (books only)
  arsDaenerys201: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he served as Belwas’s squire. After he strikes Mero down with his staff, he tells her he is Ser Barristan Selmy, asks her pardon and swears her his sword. She sends him from her sight with Jorah.',
      it: 'La regina che ha servito come scudiero di Belwas. Dopo aver abbattuto Mero con il bastone, le dice di essere ser Barristan Selmy, le chiede perdono e le giura la sua spada. Lei lo allontana insieme a Jorah.',
    },
  },
  arsJorah201: {
    character: 'jorah-mormont',
    type: { en: 'Rival', it: 'Rivale' },
    summary: {
      en: 'Daenerys’s first knight, who knows him at last for Barristan the Bold. Jorah warns her that Barristan served Robert; Barristan tells her Jorah spied on her for Varys.',
      it: 'Il primo cavaliere di Daenerys, che finalmente riconosce in lui Barristan Selmy. Jorah la avverte che Barristan ha servito Robert; Barristan le rivela che Jorah la spiava per Varys.',
    },
  },
  arsBelwas201: {
    character: 'strong-belwas',
    type: { en: 'Master', it: 'Padrone' },
    summary: {
      en: 'The eunuch fighter he served as squire under a false name. Outside Meereen Belwas kills the city’s champion for Daenerys.',
      it: 'Il combattente eunuco di cui è stato scudiero sotto falso nome. Fuori Meereen Belwas uccide per Daenerys il campione della città.',
    },
  },
  arsMero201: {
    character: 'mero',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The captain of the Second Sons, who attacked Daenerys in the camps outside Meereen. The old squire struck him down with only a staff, and Mero died.',
      it: 'Il capitano dei Secondi Figli, che ha aggredito Daenerys negli accampamenti fuori Meereen. Il vecchio scudiero lo ha abbattuto con il solo bastone, e Mero è morto.',
    },
  },
  arsDaenerys215: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he came to under a false name. Once Meereen falls she forgives him, and Ser Barristan swears his sword to her, taking it from her own hand.',
      it: 'La regina da cui è arrivato sotto falso nome. Caduta Meereen, lei lo perdona, e ser Barristan le giura la sua spada, ricevendola dalle mani di lei.',
    },
  },
  arsJorah215: {
    character: 'jorah-mormont',
    type: { en: 'Exiled knight', it: 'Cavaliere esiliato' },
    summary: {
      en: 'Daenerys’s first knight, who went with him through the sewers into Meereen. Daenerys forgives Barristan; Jorah will not ask her to, and she exiles him.',
      it: 'Il primo cavaliere di Daenerys, che è entrato con lui a Meereen attraverso le fogne. Daenerys perdona Barristan; Jorah non le chiede perdono, e lei lo esilia.',
    },
  },
  // Strong Belwas (books only)
  belDaenerys201: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he has followed from Qarth. Outside Meereen she sends him against the city’s champion, and he kills Oznak zo Pahl and cuts off Oznak’s head.',
      it: 'La regina che ha seguito da Qarth. Fuori Meereen lei lo manda contro il campione della città, e Belwas uccide Oznak zo Pahl e gli taglia la testa.',
    },
  },
  belOznak201: {
    character: 'oznak-zo-pahl',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Meereen’s champion, who rode out to challenge Daenerys. Belwas let him land one cut, then killed him and cut off his head.',
      it: 'Il campione di Meereen, uscito a cavallo a sfidare Daenerys. Belwas gli ha lasciato mettere a segno un colpo, poi lo ha ucciso e gli ha tagliato la testa.',
    },
  },
  belBarristan201: {
    character: 'barristan-selmy',
    type: { en: 'Former squire', it: 'Ex scudiero' },
    summary: {
      en: 'The old man who served him as squire under the name Arstan. In the camps outside Meereen he tells Daenerys he is Ser Barristan Selmy.',
      it: 'Il vecchio che gli ha fatto da scudiero sotto il nome di Arstan. Negli accampamenti fuori Meereen dice a Daenerys di essere ser Barristan Selmy.',
    },
  },
  belIllyrio201: {
    character: 'illyrio-mopatis',
    type: { en: 'Patron', it: 'Mandante' },
    summary: {
      en: 'The magister of Pentos who sent him to Qarth to bring Daenerys back. She sailed for Slaver’s Bay instead, and Belwas went with her.',
      it: 'Il magistro di Pentos che lo ha mandato a Qarth a riportare indietro Daenerys. Lei ha fatto vela invece verso la Baia degli Schiavisti, e Belwas l’ha seguita.',
    },
  },
  // Drogon, the show
  drgDaenerys40: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. He has grown wild: he burns a goatherd’s small daughter and flies off, and she chains his two brothers in the catacombs under Meereen.',
      it: 'La madre dei draghi. Drogon è diventato selvaggio: brucia la figlioletta di un pastore di capre e vola via, e lei incatena i suoi due fratelli nelle catacombe sotto Meereen.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 4 (#1768), the Wall and beyond: Gilly, Ygritte, the Lord of Bones,
 * Edd, the Reeds, and Stannis's host on its way to the Wall. The show:
 * "Two Swords" (31) to "The Children" (40). The books: Jon VII (199), Bran
 * IV (200), Davos VI (207), Jon IX (213), Jon X (217), Samwell IV (219),
 * Jon XI (220), Samwell V (222) and Jon XII (223). Ygritte dies at Castle
 * Black in both media (39 / 199), shot by a boy of the castle in the show
 * and by an unknown crossbowman in the books; Jojen dies at the cave in the
 * show alone (40). The books' Davos sails north with the king; A Dance with
 * Dragons has him leave the Wall for White Harbor (Davos I).
 */
const wall4 = {
  // Gilly, the show
  giSam33: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother who brought her to Castle Black. Fearing for her there, Sam takes her and her son to Mole’s Town and leaves her at an inn.',
      it: 'Il confratello che l’ha portata a Castello Nero. Temendo per lei, Sam porta lei e il figlio alla Città della Talpa e la lascia in una locanda.',
    },
  },
  giYgritte38: {
    character: 'ygritte',
    type: { en: 'Raider who spares her', it: 'Predatrice che la risparmia' },
    summary: {
      en: 'A wildling raider who finds her hiding with her baby when the wildlings sack Mole’s Town, and spares them.',
      it: 'Una predatrice dei bruti che la trova nascosta con il bambino durante il saccheggio della Città della Talpa, e li risparmia.',
    },
  },
  giSam39: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother who brought her to Castle Black. She reaches the gate just before the attack; Sam hides her and her son, promises he will not die, and they kiss.',
      it: 'Il confratello che l’ha portata a Castello Nero. Gilly arriva al cancello poco prima dell’attacco; Sam nasconde lei e il figlio, le promette che non morirà, e si baciano.',
    },
  },
  giYgritte39: {
    character: 'ygritte',
    type: {
      en: 'Raider who spared her',
      it: 'Predatrice che l’ha risparmiata',
    },
    summary: {
      en: 'The wildling who spared her at Mole’s Town. Ygritte is killed in the attack on Castle Black.',
      it: 'La bruta che l’ha risparmiata alla Città della Talpa. Ygritte viene uccisa nell’attacco a Castello Nero.',
    },
  },
  giJanos39: {
    character: 'janos-slynt',
    type: {
      en: 'Brother who hides with her',
      it: 'Confratello nascosto con lei',
    },
    summary: {
      en: 'A brother of the Watch who hides from the battle in the storeroom where she is hiding with her son.',
      it: 'Un confratello dei Guardiani della notte che si nasconde dalla battaglia nel magazzino dove lei è nascosta con il figlio.',
    },
  },
  // Gilly, the books
  giSam200: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother taking her south. At the Nightfort he opens the Black Gate for Bran’s party.',
      it: 'Il confratello che la porta a sud. Al Forte della Notte apre la Porta Nera al gruppo di Bran.',
    },
  },
  giBran200: {
    character: 'bran-stark',
    type: { en: 'Boy at the Nightfort', it: 'Ragazzo al Forte della Notte' },
    summary: {
      en: 'The crippled boy they meet at the Nightfort. She asks whether Bran and his friends are the ones Coldhands was sent to find.',
      it: 'Il ragazzo storpio che incontrano al Forte della Notte. Gilly chiede se Bran e i suoi compagni sono le persone che Manifredde doveva trovare.',
    },
  },
  giColdhands200: {
    character: 'coldhands',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'The rider in black who saved her, her son and Sam from the dead and brought them to the Black Gate. She and Sam call him Coldhands.',
      it: 'Il cavaliere vestito di nero che ha salvato lei, il figlio e Sam dai morti e li ha portati alla Porta Nera. Lei e Sam lo chiamano Manifredde.',
    },
  },
  giSam219: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother who brought her to Castle Black. Sam thinks of sending her and her son to Horn Hill with a letter saying the boy is his.',
      it: 'Il confratello che l’ha portata a Castello Nero. Sam pensa di mandare lei e il bambino a Collina del Corno con una lettera in cui si dichiara padre del piccolo.',
    },
  },
  giDalla219: {
    character: 'dalla',
    type: {
      en: 'Mother of the baby she nurses',
      it: 'Madre del bambino che allatta',
    },
    summary: {
      en: 'Mance’s wife, who died giving birth. Gilly nurses Dalla’s son with her own.',
      it: 'La moglie di Mance, morta di parto. Gilly allatta il figlio di Dalla insieme al proprio.',
    },
  },
  giVal219: {
    character: 'val',
    type: { en: 'Dalla’s sister', it: 'Sorella di Dalla' },
    summary: {
      en: 'Dalla’s sister, who wants to take the baby to see Mance.',
      it: 'La sorella di Dalla, che vuole portare il bambino da Mance.',
    },
  },
  giMance219: {
    character: 'mance-rayder',
    type: {
      en: 'Father of the baby she nurses',
      it: 'Padre del bambino che allatta',
    },
    summary: {
      en: 'The captive wildling king, father of the baby she nurses.',
      it: 'Il re dei bruti prigioniero, padre del bambino che allatta.',
    },
  },
  // Ygritte, the show
  ygTormund31: {
    character: 'tormund',
    type: { en: 'Leader of the band', it: 'Capo della banda' },
    summary: {
      en: 'The leader of her band, who chides her for not finishing Jon off.',
      it: 'Il capo della sua banda, che la rimprovera per non aver finito Jon.',
    },
  },
  ygGilly38: {
    character: 'gilly',
    type: { en: 'Woman she spares', it: 'Donna che risparmia' },
    summary: {
      en: 'A woman she finds hiding with a baby when the wildlings sack Mole’s Town. Ygritte spares them.',
      it: 'Una donna che trova nascosta con un bambino durante il saccheggio della Città della Talpa. Ygritte li risparmia.',
    },
  },
  ygJon39: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, now fighting for the Watch. In the battle at Castle Black she has Jon at the end of her arrow and hesitates. A boy of the castle shoots her, and she dies in Jon’s arms.',
      it: 'Il suo amante, che ora combatte per i Guardiani della notte. Nella battaglia di Castello Nero Ygritte ha Jon sotto tiro ed esita. Un ragazzo del castello la colpisce con una freccia, e lei muore tra le braccia di Jon.',
    },
  },
  ygJon50: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, then fighting for the Watch. In the battle at Castle Black she has Jon at the end of her arrow and hesitates. A boy of the castle shoots her, and she dies in Jon’s arms.',
      it: 'Il suo amante, che allora combatteva per i Guardiani della notte. Nella battaglia di Castello Nero Ygritte ha Jon sotto tiro ed esita. Un ragazzo del castello la colpisce con una freccia, e lei muore tra le braccia di Jon.',
    },
  },
  ygPyp39: {
    character: 'pypar',
    type: { en: 'Brother she kills', it: 'Confratello che uccide' },
    summary: {
      en: 'A brother of the Watch she shoots through the neck in the battle.',
      it: 'Un confratello dei Guardiani della notte che trafigge al collo durante la battaglia.',
    },
  },
  ygTormund39: {
    character: 'tormund',
    type: { en: 'Leader of the band', it: 'Capo della banda' },
    summary: {
      en: 'The leader of the band that attacks Castle Black from the south with her.',
      it: 'Il capo della banda che con lei attacca Castello Nero da sud.',
    },
  },
  ygMance39: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, whose host attacks the Wall from the north the same night.',
      it: 'Il Re oltre la Barriera, il cui esercito attacca la Barriera da nord la stessa notte.',
    },
  },
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  ygMance41: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host attacked the Wall from the north the same night.',
      it: 'Mance Rayder, allora Re oltre la Barriera, il cui esercito ha attaccato la Barriera da nord la stessa notte.',
    },
  },
  // Ygritte, the books
  ygJon199: {
    character: 'jon-snow',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, back with the Watch. When the Thenns attack Castle Black he cannot bring himself to shoot her. After the fight he finds her shot by someone else’s crossbow, and she dies in his arms.',
      it: 'Il suo amante, tornato con i Guardiani della notte. Quando i Thenn attaccano Castello Nero, Jon non riesce a colpirla. Dopo lo scontro la trova trafitta dal dardo di balestra di qualcun altro, e Ygritte muore tra le braccia di Jon.',
    },
  },
  ygStyr199: {
    character: 'styr',
    type: { en: 'Leader of the climb', it: 'Capo della scalata' },
    summary: {
      en: 'The Magnar, who leads the attack on Castle Black. He dies when the stair falls on his men.',
      it: 'Il Magnar, che guida l’attacco a Castello Nero. Muore quando la scala crolla sui suoi uomini.',
    },
  },
  // The Lord of Bones, the books
  lbYgritte199: {
    character: 'ygritte',
    type: { en: 'Hunter of his band', it: 'Cacciatrice della sua banda' },
    summary: {
      en: 'A spearwife of his band, who guarded Jon on the way and spoke for him. She dies in the attack on Castle Black.',
      it: 'Una lancera della sua banda, che sorvegliava Jon lungo la strada e ha parlato a favore di Jon. Muore nell’attacco a Castello Nero.',
    },
  },
  lbJon213: {
    character: 'jon-snow',
    type: { en: 'Crow he accuses', it: 'Corvo che accusa' },
    summary: {
      en: 'The crow he took to Mance, now on trial at Castle Black. Brought out as a captive, the Lord of Bones bears witness that Jon killed Qhorin.',
      it: 'Il corvo che aveva portato da Mance, ora sotto accusa a Castello Nero. Portato fuori come prigioniero, il Lord delle Ossa testimonia che Jon ha ucciso Qhorin.',
    },
  },
  lbJanos213: {
    character: 'janos-slynt',
    type: { en: 'Brother who mocks him', it: 'Confratello che lo deride' },
    summary: {
      en: 'The brother who mocks him at Jon’s trial. When the Lord of Bones boasts back, a knight kicks him silent.',
      it: 'Il confratello che lo deride al processo di Jon. Quando il Lord delle Ossa ribatte vantandosi, un cavaliere lo zittisce a calci.',
    },
  },
  lbAlliser213: {
    character: 'alliser-thorne',
    type: {
      en: 'Knight who brings him out',
      it: 'Cavaliere che lo fa testimoniare',
    },
    summary: {
      en: 'The knight who brings him out as a witness against Jon.',
      it: 'Il cavaliere che lo porta a testimoniare contro Jon.',
    },
  },
  // Eddison Tollett, the show
  edGrenn33: {
    character: 'grenn',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother who escapes the mutineers at Craster’s Keep with him. They make it back to Castle Black together.',
      it: 'Un confratello che fugge con lui dagli ammutinati alla Fortezza di Craster. Insieme tornano a Castello Nero.',
    },
  },
  edJon33: {
    character: 'jon-snow',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother of the ranging, alive and back at Castle Black when Edd returns.',
      it: 'Un confratello della spedizione, vivo e di nuovo a Castello Nero quando Edd ritorna.',
    },
  },
  edJon39: {
    character: 'jon-snow',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'The brother who takes command atop the Wall, and leaves its defence to Edd when he goes down to fight.',
      it: 'Il confratello che prende il comando in cima alla Barriera, e ne lascia la difesa a Edd quando scende a combattere.',
    },
  },
  edGrenn39: {
    character: 'grenn',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother who escaped Craster’s Keep with him. Grenn dies holding the inner gate against a giant.',
      it: 'Un confratello fuggito con lui dalla Fortezza di Craster. Grenn muore tenendo il cancello interno contro un gigante.',
    },
  },
  edPyp39: {
    character: 'pypar',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'A brother who comforts Sam with him after Mole’s Town is sacked. Pyp is killed in the battle at Castle Black.',
      it: 'Un confratello che con lui consola Sam dopo il saccheggio della Città della Talpa. Pyp viene ucciso nella battaglia di Castello Nero.',
    },
  },
  // Meera Reed, the show
  meBran35: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she protects. Freed in the attack on Craster’s Keep, Bran goes on north without going to Jon.',
      it: 'Il ragazzo che protegge. Liberato durante l’attacco alla Fortezza di Craster, Bran prosegue verso nord senza raggiungere Jon.',
    },
  },
  meKarl35: {
    character: 'karl-tanner',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The leader of the mutineers who holds them at Craster’s Keep. He tries to rape her, and Jon kills him in the attack.',
      it: 'Il capo degli ammutinati che li tiene prigionieri alla Fortezza di Craster. Tenta di violentarla, e Jon lo uccide durante l’attacco.',
    },
  },
  meJojen35: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who tells Karl he will be dead before the night is out.',
      it: 'Suo fratello, che predice a Karl la morte prima della fine della notte.',
    },
  },
  meBran40: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she brought to the cave. She is bitter that Jojen died to get him there.',
      it: 'Il ragazzo che ha portato fino alla grotta. Meera soffre perché Jojen è morto per condurlo lì.',
    },
  },
  meJojen40: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, stabbed by the dead at the great heart tree. Meera cuts his throat to spare him.',
      it: 'Suo fratello, trafitto dai morti presso il grande albero del cuore. Meera gli taglia la gola per risparmiargli altro dolore.',
    },
  },
  meCrow40: {
    character: 'three-eyed-crow',
    type: { en: 'Greenseer', it: 'Veggente verde' },
    summary: {
      en: 'The old man in the roots, who tells her Jojen knew he would die bringing Bran to the cave.',
      it: 'Il vecchio tra le radici, che le dice che Jojen sapeva che sarebbe morto portando Bran fino alla grotta.',
    },
  },
  // Meera Reed, the books
  meBran200: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane lord' },
    summary: {
      en: 'The boy lord she goes north with, through the Black Gate beneath the Nightfort.',
      it: 'Il giovane lord con cui va a nord, attraverso la Porta Nera sotto il Forte della Notte.',
    },
  },
  meSam200: {
    character: 'samwell-tarly',
    type: { en: 'Stranger she overpowers', it: 'Sconosciuto che sopraffà' },
    summary: {
      en: 'A stranger climbing out of the Nightfort’s well. He is a brother of the Watch, and leads them through the Black Gate.',
      it: 'Uno sconosciuto che esce dal pozzo del Forte della Notte. È un confratello dei Guardiani della notte, e li guida attraverso la Porta Nera.',
    },
  },
  // Jojen Reed, the show
  joBran35: {
    character: 'bran-stark',
    type: { en: 'Warg', it: 'Warg' },
    summary: {
      en: 'The boy he is taking north. When Bran sees Jon at Craster’s Keep, Jojen reminds him that Jon would stop them, and they go on.',
      it: 'Il ragazzo che sta portando a nord. Quando Bran vede Jon alla Fortezza di Craster, Jojen gli ricorda che Jon li fermerebbe, e proseguono.',
    },
  },
  joKarl35: {
    character: 'karl-tanner',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The leader of the mutineers. When Karl tries to rape Meera, Jojen tells Karl he will be dead before the night is out, and Jon kills Karl in the attack.',
      it: 'Il capo degli ammutinati. Quando Karl tenta di violentare Meera, Jojen gli predice la morte prima della fine della notte, e Jon uccide Karl durante l’attacco.',
    },
  },
  joBran40: {
    character: 'bran-stark',
    type: { en: 'Warg', it: 'Warg' },
    summary: {
      en: 'The boy he led north. They reach the great heart tree, where the dead attack. Jojen always knew he would die bringing Bran there.',
      it: 'Il ragazzo che ha guidato a nord. Raggiungono il grande albero del cuore, dove i morti li attaccano. Jojen ha sempre saputo che sarebbe morto per portare Bran fin lì.',
    },
  },
  joMeera40: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister. When the dead stab him at the heart tree, Meera cuts his throat to spare him.',
      it: 'Sua sorella. Quando i morti lo trafiggono presso l’albero del cuore, Meera gli taglia la gola per risparmiargli altro dolore.',
    },
  },
  joCrow40: {
    character: 'three-eyed-crow',
    type: { en: 'Greenseer', it: 'Veggente verde' },
    summary: {
      en: 'The old man in the cave beneath the tree, to whom he was bringing Bran.',
      it: 'Il vecchio nella grotta sotto l’albero, da cui stava portando Bran.',
    },
  },
  // Jojen Reed, the books
  joBran200: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he is taking north, through the Black Gate beneath the Nightfort.',
      it: 'Il ragazzo che sta portando a nord, attraverso la Porta Nera sotto il Forte della Notte.',
    },
  },
  joSam200: {
    character: 'samwell-tarly',
    type: { en: 'Guide through the Wall', it: 'Guida attraverso la Barriera' },
    summary: {
      en: 'A brother of the Watch who climbs out of the well at the Nightfort. Jojen tells Sam that Bran is the one Coldhands seeks, and has Sam open the Black Gate.',
      it: 'Un confratello dei Guardiani della notte che esce dal pozzo al Forte della Notte. Jojen dice a Sam che è Bran la persona che Manifredde cerca, e gli fa aprire la Porta Nera.',
    },
  },
  joColdhands200: {
    character: 'coldhands',
    type: { en: 'Rider who seeks Bran', it: 'Cavaliere che cerca Bran' },
    summary: {
      en: 'The rider in black Sam and Gilly speak of. Jojen tells them Bran is the one Coldhands seeks.',
      it: 'Il cavaliere vestito di nero di cui parlano Sam e Gilly. Jojen dice loro che è Bran la persona che Manifredde cerca.',
    },
  },
  // Stannis Baratheon, the show
  staMance40: {
    character: 'mance-rayder',
    type: { en: 'King-Beyond-the-Wall', it: 'Re oltre la Barriera' },
    summary: {
      en: 'The King-Beyond-the-Wall, whose host Stannis’s riders break. Mance throws down his arms, but will not kneel.',
      it: 'Il Re oltre la Barriera, il cui esercito viene travolto dai cavalieri di Stannis. Mance getta le armi, ma non si inginocchia.',
    },
  },
  staJon40: {
    character: 'jon-snow',
    type: { en: 'Eddard Stark’s son', it: 'Figlio di Eddard Stark' },
    summary: {
      en: 'A brother of the Watch found in Mance’s camp, who tells Stannis he is Eddard Stark’s son. Stannis asks what Eddard would have done with Mance, and Jon says Eddard would have taken Mance prisoner.',
      it: 'Un confratello dei Guardiani della notte trovato nell’accampamento di Mance, che dice a Stannis di essere il figlio di Eddard Stark. Stannis chiede cosa avrebbe fatto Eddard con Mance, e Jon risponde che Eddard avrebbe preso Mance prigioniero.',
    },
  },
  staDavos40: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight who won him the Iron Bank’s gold in Braavos, and rides beside him against Mance’s host.',
      it: 'Il cavaliere che a Braavos gli ha ottenuto l’oro della Banca di Ferro, e cavalca al suo fianco contro l’esercito di Mance.',
    },
  },
  staMelisandre40: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who comes north with him to Castle Black.',
      it: 'La sacerdotessa rossa che lo accompagna a nord fino a Castello Nero.',
    },
  },
  staShireen40: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who comes north with him to Castle Black and watches the Watch burn its dead.',
      it: 'Sua figlia, che lo accompagna a nord fino a Castello Nero e assiste al rogo dei caduti dei Guardiani della notte.',
    },
  },
  // Review round 1 (#1813)
  staDavos33: {
    character: 'davos-seaworth',
    type: { en: 'Loyal knight', it: 'Cavaliere fedele' },
    summary: {
      en: 'The knight he spared. When Stannis learns that the boy king is dead, Davos thinks of asking the Iron Bank of Braavos for help.',
      it: 'Il cavaliere che ha risparmiato. Quando Stannis scopre che il re ragazzo è morto, Davos pensa di chiedere aiuto alla Banca di Ferro di Braavos.',
    },
  },
  staShireen33: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who gives Davos reading lessons.',
      it: 'Sua figlia, che dà lezioni di lettura a Davos.',
    },
  },
  lbJon217: {
    character: 'jon-snow',
    type: { en: 'Crow he accused', it: 'Corvo che ha accusato' },
    summary: {
      en: 'The crow he took to Mance, and against whom he bore witness at Castle Black. Janos sends Jon out to treat with Mance.',
      it: 'Il corvo che aveva portato da Mance e contro cui ha testimoniato a Castello Nero. Janos manda Jon a trattare con Mance.',
    },
  },
  lbMance217: {
    character: 'mance-rayder',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The King-Beyond-the-Wall, taken by Stannis’s knights during the parley.',
      it: 'Il Re oltre la Barriera, catturato dai cavalieri di Stannis durante il colloquio.',
    },
  },
  // Stannis Baratheon, the books
  staDavos207: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'His Hand, who smuggles Edric Storm off Dragonstone. When Stannis draws his sword on Davos, Davos begins to read the king the letter from the Night’s Watch.',
      it: 'Il suo Primo Cavaliere, che fa fuggire Edric Storm da Roccia del Drago. Quando Stannis sguaina la spada contro Davos, Davos comincia a leggere al re la lettera dei Guardiani della notte.',
    },
  },
  staMelisandre207: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who says Tommen will be named king and asks again for Edric. She has not seen in her flames that the boy is gone.',
      it: 'La sacerdotessa rossa, che annuncia che Tommen sarà proclamato re e chiede di nuovo Edric. Nelle sue fiamme non ha visto che il ragazzo è partito.',
    },
  },
  staEdric207: {
    character: 'edric-storm',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'His brother Robert’s bastard, whom Davos sends away by ship before Melisandre can burn him.',
      it: 'Il bastardo del fratello Robert, che Davos fa portare via per nave prima che Melisandre possa bruciarlo.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  staJoffrey207: {
    character: 'joffrey-baratheon',
    type: { en: 'Late rival king', it: 'Defunto re rivale' },
    summary: {
      en: 'The late boy king, whose death Davos brings him word of.',
      it: 'Il defunto re ragazzo, della cui morte Davos gli porta notizia.',
    },
  },
  staMance217: {
    character: 'mance-rayder',
    type: { en: 'King-Beyond-the-Wall', it: 'Re oltre la Barriera' },
    summary: {
      en: 'The King-Beyond-the-Wall. Stannis’s knights fall on his host from the east and take him.',
      it: 'Il Re oltre la Barriera. I cavalieri di Stannis piombano da est sul suo esercito e lo catturano.',
    },
  },
  staJon220: {
    character: 'jon-snow',
    type: { en: 'Eddard Stark’s son', it: 'Figlio di Eddard Stark' },
    summary: {
      en: 'Eddard Stark’s bastard, whom Stannis does not believe a traitor. Stannis offers to make Jon a Stark and Lord of Winterfell, if Jon accepts the Lord of Light and weds Val.',
      it: 'Il bastardo di Eddard Stark, che Stannis non crede un traditore. Stannis offre a Jon il nome degli Stark e Grande Inverno, se Jon accetterà il Signore della Luce e sposerà Val.',
    },
  },
  staVal220: {
    character: 'val',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'Dalla’s sister, held at Castle Black. Stannis means to wed her to Jon to seal his peace with the wildlings.',
      it: 'La sorella di Dalla, tenuta a Castello Nero. Stannis vuole darla in sposa a Jon per suggellare la pace con i bruti.',
    },
  },
  staMance220: {
    character: 'mance-rayder',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The captive King-Beyond-the-Wall. Stannis means to let the wildlings settle the Gift if they swear him fealty and take the Lord of Light.',
      it: 'Il Re oltre la Barriera, prigioniero. Stannis vuole lasciare che i bruti si stabiliscano nel Dono, se gli giureranno fedeltà e accetteranno il Signore della Luce.',
    },
  },
  staJanos222: {
    character: 'janos-slynt',
    type: { en: 'Flatterer', it: 'Adulatore' },
    summary: {
      en: 'A brother of the Watch, whose fawning Stannis sees through: he knew Janos in King’s Landing as a taker of bribes.',
      it: 'Un confratello dei Guardiani della notte, le cui lusinghe non ingannano Stannis: ad Approdo del Re Stannis lo conosceva come uno che accettava tangenti.',
    },
  },
  staSam222: {
    character: 'samwell-tarly',
    type: { en: 'Steward', it: 'Attendente' },
    summary: {
      en: 'The steward who killed an Other with dragonglass. Stannis questions Sam about it, and asks to be shown the Black Gate.',
      it: 'L’attendente che ha ucciso un Estraneo con il vetro di drago. Stannis lo interroga in proposito e chiede di vedere la Porta Nera.',
    },
  },
  staJon223: {
    character: 'jon-snow',
    type: { en: 'Eddard Stark’s son', it: 'Figlio di Eddard Stark' },
    summary: {
      en: 'Eddard Stark’s bastard, to whom Stannis offered legitimacy and Winterfell. Jon is chosen Lord Commander of the Night’s Watch instead.',
      it: 'Il bastardo di Eddard Stark, a cui Stannis aveva offerto la legittimazione e Grande Inverno. Jon viene invece scelto come Lord Comandante dei Guardiani della notte.',
    },
  },
  staVal223: {
    character: 'val',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'Dalla’s sister, held at Castle Black, whom Stannis meant to wed to Jon.',
      it: 'La sorella di Dalla, tenuta a Castello Nero, che Stannis voleva dare in sposa a Jon.',
    },
  },
  // Davos Seaworth, the show
  daStannis36: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he goes with to Braavos. Davos wins the Iron Bank over to Stannis’s cause.',
      it: 'Il re che accompagna a Braavos. Davos convince la Banca di Ferro a sostenere la causa di Stannis.',
    },
  },
  daSalladhor36: {
    character: 'salladhor-saan',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'His old friend the pirate, whom Davos hires again with the Iron Bank’s gold.',
      it: 'Il vecchio amico pirata, che Davos assolda di nuovo con l’oro della Banca di Ferro.',
    },
  },
  daStannis40: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he rides beside against Mance’s host, and then to Castle Black.',
      it: 'Il re al cui fianco cavalca contro l’esercito di Mance, e poi fino a Castello Nero.',
    },
  },
  daMance40: {
    character: 'mance-rayder',
    type: { en: 'King-Beyond-the-Wall', it: 'Re oltre la Barriera' },
    summary: {
      en: 'The King-Beyond-the-Wall, whose host Davos and Stannis ride down. Davos names Stannis to Mance as the true king.',
      it: 'Il Re oltre la Barriera, il cui esercito Davos e Stannis travolgono. Davos presenta Stannis a Mance come il vero re.',
    },
  },
  daJon40: {
    character: 'jon-snow',
    type: {
      en: 'Brother of the Watch',
      it: 'Confratello dei Guardiani della notte',
    },
    summary: {
      en: 'A brother of the Watch in Mance’s camp. Davos asks what Jon is doing there, and Jon says he came to treat with Mance.',
      it: 'Un confratello dei Guardiani della notte nell’accampamento di Mance. Davos chiede a Jon cosa ci faccia lì, e Jon risponde di essere venuto a trattare con Mance.',
    },
  },
  // Davos Seaworth, the books
  daStannis207: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who would behead him for sending Edric away. As Stannis draws his sword, Davos begins to read him the letter from the Night’s Watch.',
      it: 'Il re che vorrebbe decapitarlo per aver fatto partire Edric. Mentre Stannis sguaina la spada, Davos comincia a leggergli la lettera dei Guardiani della notte.',
    },
  },
  daEdric207: {
    character: 'edric-storm',
    type: { en: 'Boy he saves', it: 'Ragazzo che salva' },
    summary: {
      en: 'The boy he smuggles off Dragonstone by night on one of Salladhor’s ships, before Melisandre can burn him.',
      it: 'Il ragazzo che di notte fa partire da Roccia del Drago su una delle navi di Salladhor, prima che Melisandre possa bruciarlo.',
    },
  },
  daMelisandre207: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, who had not seen in her flames that Edric would be gone.',
      it: 'La sacerdotessa rossa, che nelle sue fiamme non aveva visto che Edric sarebbe partito.',
    },
  },
  daSalladhor207: {
    character: 'salladhor-saan',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The pirate whose ship carries Edric away.',
      it: 'Il pirata sulla cui nave Edric viene portato via.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  daJoffrey207: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The late boy king. Davos brings Stannis word of Joffrey’s death.',
      it: 'Il defunto re ragazzo. Davos porta a Stannis la notizia della morte di Joffrey.',
    },
  },
  // Melisandre, the show
  mlStannis40: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she follows north, whose riders break Mance’s host beneath the Wall.',
      it: 'Il re che segue a nord, i cui cavalieri travolgono l’esercito di Mance sotto la Barriera.',
    },
  },
  mlJon40: {
    character: 'jon-snow',
    type: {
      en: 'Brother of the Watch',
      it: 'Confratello dei Guardiani della notte',
    },
    summary: {
      en: 'A young brother of the Watch, whom she stares at across the funeral pyre at Castle Black.',
      it: 'Un giovane confratello dei Guardiani della notte, che fissa attraverso il rogo funebre a Castello Nero.',
    },
  },
  // Melisandre, the books
  mlStannis207: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who warns that she will pay with her life if she is wrong about Tommen. She is sure Stannis is the one the prophecy foretold.',
      it: 'Il re, che la avverte che pagherà con la vita se si sbaglia su Tommen. Melisandre è certa che Stannis sia il prescelto della profezia.',
    },
  },
  mlEdric207: {
    character: 'edric-storm',
    type: { en: 'King’s blood', it: 'Sangue di re' },
    summary: {
      en: 'Robert’s bastard, whom she asks Stannis for again. Davos has already sent the boy away, which she did not see in her flames.',
      it: 'Il bastardo di Robert, che chiede di nuovo a Stannis. Davos ha già fatto partire il ragazzo, e Melisandre non lo aveva visto nelle fiamme.',
    },
  },
  mlDavos207: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The Hand, who tells Stannis that a king must protect his people, and reads him the letter from the Night’s Watch.',
      it: 'Il Primo Cavaliere, che dice a Stannis che un re deve proteggere il suo popolo, e gli legge la lettera dei Guardiani della notte.',
    },
  },
  mlJon220: {
    character: 'jon-snow',
    type: { en: 'Bastard of Winterfell', it: 'Bastardo di Grande Inverno' },
    summary: {
      en: 'The bastard of Winterfell, whom she fetches from the yard at Castle Black and brings before Stannis.',
      it: 'Il bastardo di Grande Inverno, che va a prendere nel cortile di Castello Nero e porta davanti a Stannis.',
    },
  },
  mlAemon222: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester, who knows that the war she speaks of is the prophesied War for the Dawn.',
      it: 'Il vecchio maestro, che sa che la guerra di cui lei parla è la profetizzata Guerra per l’Alba.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * The Dreadfort (#1769): stage 4's cards for Ramsay, Yara (Asha) and Balon.
 * The show: "The Lion and the Rose" (32), "The Laws of Gods and Men" (36),
 * the raid the books do not have, and "The Mountain and the Viper" (38),
 * where Moat Cailin yields and Roose legitimises Ramsay. The books tell the
 * Dreadfort in A Dance with Dragons, past the stage (#852); inside it only
 * Jaime IX (216) reaches Ramsay, when the crown legitimises him. The girl
 * Ramsay hunts and Roose's new wife are pending (#1788), so no card names
 * them.
 */
const dreadfort4 = {
  // Ramsay, the show
  raTheon32: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Theon Greyjoy, now his servant Reek. To show Roose that Theon will never betray them, Ramsay makes Theon shave him with a razor. Reek admits that Bran and Rickon Stark are alive.',
      it: 'Theon Greyjoy, ora il suo servo Reek. Per dimostrare a Roose che Theon non li tradirà mai, Ramsay si fa radere da Theon con un rasoio. Reek ammette che Bran e Rickon Stark sono vivi.',
    },
  },
  raRoose32: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, home at the Dreadfort with a new wife. Roose is angry that Ramsay flayed a hostage worth trading, and sends Ramsay with Theon to take the ironborn’s stronghold that bars the road north. If Ramsay succeeds, Roose will consider making him a Bolton.',
      it: 'Suo padre, tornato a Forte Terrore con una nuova moglie. Roose è furioso perché Ramsay ha scuoiato un ostaggio che valeva uno scambio, e manda Ramsay con Theon a prendere la roccaforte degli uomini di ferro che sbarra la strada verso il Nord. Se Ramsay ci riesce, Roose valuterà di farne un Bolton.',
    },
  },
  raMyranda32: {
    character: 'myranda',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The young woman who shares his bed. Jealous of another girl, Myranda hunts her through the woods with Ramsay; Myranda’s arrow brings the girl down, and Ramsay sets the dogs on the girl.',
      it: 'La ragazza che divide il suo letto. Gelosa di un’altra ragazza, Myranda le dà la caccia nei boschi con Ramsay; la freccia di Myranda la abbatte, e Ramsay aizza i cani contro la fuggitiva.',
    },
  },
  raTheon36: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, who will not go when the ironborn break into the kennels to free him: Theon says his name is Reek and bites his sister’s hand. Ramsay rewards Theon with a bath, and tells Theon to pose as Theon Greyjoy to win back a castle.',
      it: 'Reek, che non se ne va quando gli uomini di ferro entrano nei canili per liberarlo: Theon dice di chiamarsi Reek e morde la mano alla sorella. Ramsay ricompensa Theon con un bagno, e gli ordina di fingersi Theon Greyjoy per riconquistare un castello.',
    },
  },
  raAsha36: {
    character: 'asha-greyjoy',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Theon’s sister, who raids the Dreadfort with her ironborn to free Theon. Ramsay’s men and hounds drive the raiders back to their boats without Theon.',
      it: 'La sorella di Theon, che assalta Forte Terrore con i suoi uomini di ferro per liberare Theon. Gli uomini e i cani di Ramsay ricacciano gli assalitori alle barche senza Theon.',
    },
  },
  raMyranda36: {
    character: 'myranda',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The young woman in Ramsay’s bed when the ironborn climb the Dreadfort’s walls.',
      it: 'La ragazza nel letto di Ramsay quando gli uomini di ferro scalano le mura di Forte Terrore.',
    },
  },
  raTheon38: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, whom Ramsay sends into Moat Cailin as Theon Greyjoy with an offer of safe passage home. The ironborn yield, and Ramsay has them all flayed.',
      it: 'Reek, che Ramsay manda a Moat Cailin come Theon Greyjoy con l’offerta di tornare a casa sani e salvi. Gli uomini di ferro si arrendono, e Ramsay li fa scuoiare tutti.',
    },
  },
  raRoose38: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, to whom Ramsay brings the Greyjoy banner from Moat Cailin. Roose hands Ramsay a decree that makes him Ramsay Bolton, and they ride for Winterfell.',
      it: 'Suo padre, a cui Ramsay porta lo stendardo dei Greyjoy preso a Moat Cailin. Roose consegna a Ramsay un decreto che fa di lui Ramsay Bolton, e partono per Grande Inverno.',
    },
  },
  // Ramsay, the books: Jaime IX (216).
  raRoose216: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, named Warden of the North. In King’s Landing the crown legitimises Ramsay, and a girl the court presents as Arya Stark is sent to the Dreadfort for Ramsay.',
      it: 'Suo padre, nominato Protettore del Nord. Ad Approdo del Re la corona legittima Ramsay, e una ragazza che la corte presenta come Arya Stark viene mandata a Forte Terrore per Ramsay.',
    },
  },
  raTommen216: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The boy king, who signs the papers that legitimise Ramsay.',
      it: 'Il re bambino, che firma i documenti con cui Ramsay viene legittimato.',
    },
  },
  // Yara (Asha), the show
  asTheon36: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, whom she finds caged in Ramsay’s kennels. Theon will not come: he says his name is Reek and bites her hand. She leaves without Theon, and tells her men her brother is dead.',
      it: 'Suo fratello, che lei trova in gabbia nei canili di Ramsay. Theon non vuole venire: dice di chiamarsi Reek e le morde la mano. Lei se ne va senza Theon, e ai suoi uomini dice che Theon è morto.',
    },
  },
  asRamsay36: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Roose Bolton’s son, whose men and hounds drive her ironborn out of the Dreadfort.',
      it: 'Il figlio di Roose Bolton, i cui uomini e cani cacciano da Forte Terrore lei e gli uomini di ferro venuti con lei.',
    },
  },
  // Balon, the show
  baAsha36: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who went against him to free her brother. Her raid on the Dreadfort fails: Theon will not leave with her, and she tells her men that Theon is dead.',
      it: 'Sua figlia, che è andata contro di lui per liberare il fratello. L’assalto della figlia a Forte Terrore fallisce: Theon non vuole andarsene con lei, e lei dice ai suoi uomini che Theon è morto.',
    },
  },
  baRamsay36: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Roose Bolton’s son, whose letter ordered the ironborn out of the North. Ramsay’s men and hounds drive Balon’s daughter out of the Dreadfort.',
      it: 'Il figlio di Roose Bolton, la cui lettera ha intimato agli uomini di ferro di lasciare il Nord. Gli uomini e i cani di Ramsay cacciano la figlia di Balon da Forte Terrore.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stale cards outside the stage-4 groups (#1825), as in
 * `season-1.relationships.ts`: Jorah banished in "The Mountain and the
 * Viper" (38) and Daenerys VI (215); Tyrion no longer Hand in Tyrion XV
 * (141); Rast killed by Ghost in "First of His Name" (35); Selyse and
 * Shireen at the Castle Black pyre in "The Children" (40).
 */
const followUp4 = {
  xarJorahBanishedShow: {
    character: 'jorah-mormont',
    type: { en: 'Her former adviser', it: 'Il suo ex consigliere' },
    summary: {
      en: 'Daenerys’s knight, who had the Dothraki seize Xaro’s gold and jewels. Daenerys later banished Jorah.',
      it: 'Il cavaliere di Daenerys, che ha fatto prendere ai dothraki l’oro e i gioielli di Xaro. Più tardi Daenerys ha bandito Jorah.',
    },
  },
  xarJorahBanishedBook: {
    character: 'jorah-mormont',
    type: { en: 'Her former adviser', it: 'Il suo ex consigliere' },
    summary: {
      en: 'Daenerys’s knight, who warned her that Xaro meant to win one of her dragons through the marriage. Daenerys later banished Jorah.',
      it: 'Il cavaliere di Daenerys, che l’ha avvertita che Xaro voleva sposarla per avere uno dei draghi. Più tardi Daenerys ha bandito Jorah.',
    },
  },
  quaJorahBanished: {
    character: 'jorah-mormont',
    type: { en: 'Her former knight', it: 'Il suo ex cavaliere' },
    summary: {
      en: 'Daenerys’s knight, who said Quaithe’s warning was right but did not trust Quaithe. Daenerys later banished Jorah.',
      it: 'Il cavaliere di Daenerys, che ha detto che l’avvertimento di Quaithe era giusto, ma non si fidava di Quaithe. Più tardi Daenerys ha bandito Jorah.',
    },
  },
  kovJorahBanished: {
    character: 'jorah-mormont',
    type: { en: 'Exiled knight', it: 'Cavaliere in esilio' },
    summary: {
      en: 'The khaleesi’s knight, who went with Kovarro and her to the House of the Undying. Daenerys later banished Jorah.',
      it: 'Il cavaliere della khaleesi, che con Kovarro l’ha accompagnata alla Casa degli Eterni. Più tardi Daenerys ha bandito Jorah.',
    },
  },
  jacTyrionFormer: {
    character: 'tyrion-lannister',
    type: { en: 'Former Hand he served', it: 'Ex Primo Cavaliere che serviva' },
    summary: {
      en: 'The former Hand, whom Jacelyn served as commander of the City Watch. Jacelyn sent for Tyrion when Cleos Frey came with peace terms, and Jacelyn’s men overtook the party taking Tommen out of the city.',
      it: 'L’ex Primo Cavaliere, che Jacelyn ha servito come comandante della Guardia cittadina. Jacelyn ha mandato a chiamare Tyrion quando è arrivato Cleos Frey con le condizioni di pace, e gli uomini di Jacelyn hanno raggiunto il gruppo che portava Tommen fuori città.',
    },
  },
  alaTyrionFormer: {
    character: 'tyrion-lannister',
    type: { en: 'Client', it: 'Cliente' },
    summary: {
      en: 'The former Hand, who came to her at Chataya’s brothel and slipped away down a hidden shaft. Alayaya kept Tyrion’s secret when the queen had her seized.',
      it: 'L’ex Primo Cavaliere, che veniva da lei al bordello di Chataya e poi spariva lungo un cunicolo nascosto. Alayaya ha mantenuto il segreto di Tyrion quando la regina l’ha fatta prendere.',
    },
  },
  osmTyrionFormer: {
    character: 'tyrion-lannister',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'The former Hand, who set the Kingsguard to guard the king on the walls. Tywin holds the office now.',
      it: 'L’ex Primo Cavaliere, che ha messo la Guardia reale a proteggere il re sulle mura. Ora la carica è di Tywin.',
    },
  },
  lolTyrionFormer: {
    character: 'tyrion-lannister',
    type: { en: 'Match her mother wanted', it: 'Marito voluto dalla madre' },
    summary: {
      en: 'The former Hand, whose father Tywin holds the office now. Lady Tanda kept asking Tyrion to supper, wanting him as a husband for Lollys.',
      it: 'L’ex Primo Cavaliere: ora la carica è del padre, Tywin. Lady Tanda continuava a invitare Tyrion a cena, perché lo voleva come marito per Lollys.',
    },
  },
  crRast35: {
    character: 'rast',
    type: { en: 'Guest who insulted him', it: 'Ospite che lo ha insultato' },
    summary: {
      en: 'A brother who demanded Craster’s hidden stores and called Craster a bastard. Craster threatened Rast with an axe. Rast later held the keep with the mutineers, and was killed by Ghost as he fled the fight there.',
      it: 'Un confratello che pretendeva le provviste nascoste di Craster e gli ha dato del bastardo. Craster ha minacciato Rast con l’ascia. In seguito Rast ha occupato la fortezza con gli ammutinati, ed è stato ucciso da Spettro mentre fuggiva dallo scontro.',
    },
  },
  selStannis40: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband the king, who breaks Mance’s host beyond the Wall. Selyse comes north with Stannis to Castle Black and watches the Watch burn its dead.',
      it: 'Suo marito, il re, che sbaraglia l’esercito di Mance oltre la Barriera. Selyse accompagna Stannis a nord fino a Castello Nero e assiste al rogo dei caduti dei Guardiani della notte.',
    },
  },
  selShireen40: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter, who also comes north to Castle Black.',
      it: 'Sua figlia, che arriva anche lei a nord fino a Castello Nero.',
    },
  },
  shiStannis40: {
    character: 'stannis-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who breaks Mance’s host beyond the Wall. Shireen comes north with Stannis to Castle Black and watches the Watch burn its dead.',
      it: 'Suo padre, che sbaraglia l’esercito di Mance oltre la Barriera. Shireen accompagna Stannis a nord fino a Castello Nero e assiste al rogo dei caduti dei Guardiani della notte.',
    },
  },
  shiDavos40: {
    character: 'davos-seaworth',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Her friend, whom she taught to read. Davos rides beside Stannis against Mance’s host.',
      it: 'Il suo amico, a cui ha insegnato a leggere. Davos cavalca al fianco di Stannis contro l’esercito di Mance.',
    },
  },
  shiSelyse40: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, who also comes north to Castle Black.',
      it: 'Sua madre, che arriva anche lei a nord fino a Castello Nero.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Winterfell (#1862), stage 5: Ramsay and Brienne through season 5
 * (episodes 41–50), the show's alone. The books bring Ramsay's wedding to
 * A Dance with Dragons, past the stage (#852), and keep Brienne in the
 * Riverlands (#1865). A show entry is ordered at a Dance chapter its
 * episode lists, as `season-5.relationships.ts` explains. Facts from the
 * Game of Thrones Wiki's season-5 episode pages.
 */
const winterfell5 = {
  ramRoose43: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who scolds him for flaying Lord Cerwyn’s family: terror alone will not hold the North. Roose means to marry him to Sansa Stark.',
      it: 'Suo padre, che lo rimprovera per aver scuoiato la famiglia di lord Cerwyn: il terrore da solo non basta a tenere il Nord. Roose vuole fargli sposare Sansa Stark.',
    },
  },
  ramSansa43: {
    character: 'sansa-stark',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'The Stark girl Petyr brings to Winterfell for Ramsay to marry.',
      it: 'La ragazza Stark che Petyr porta a Grande Inverno perché Ramsay la sposi.',
    },
  },
  ramPetyr43: {
    character: 'petyr-baelish',
    type: { en: 'Sansa’s guardian', it: 'Tutore di Sansa' },
    summary: {
      en: 'Littlefinger, who brings Sansa to Winterfell and warns Ramsay not to harm her.',
      it: 'Ditocorto, che porta Sansa a Grande Inverno e avverte Ramsay di non farle del male.',
    },
  },
  ramTheon43: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, who serves the Boltons at table at Winterfell.',
      it: 'Reek, che serve i Bolton a tavola a Grande Inverno.',
    },
  },
  ramMyranda43: {
    character: 'myranda',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The young woman in his bed, who watches Sansa arrive at Winterfell with jealousy.',
      it: 'La ragazza che divide il letto con lui, e che guarda con gelosia l’arrivo di Sansa a Grande Inverno.',
    },
  },
  ramMyranda45: {
    character: 'myranda',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'His lover, jealous of Sansa: Ramsay once promised to marry Myranda. When Myranda says she might marry too, Ramsay tells her she is his and warns her not to bore him.',
      it: 'La sua amante, gelosa di Sansa: Ramsay un tempo aveva promesso di sposare Myranda. Quando Myranda dice che potrebbe sposarsi anche lei, Ramsay le dice che gli appartiene e la avverte di non annoiarlo.',
    },
  },
  ramTheon45: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, who admits Sansa found him in the kennels. Ramsay pretends to punish him and forgives him, then makes him apologise to Sansa at dinner and has him chosen to give her away.',
      it: 'Reek, che ammette che Sansa lo ha trovato nei canili. Ramsay finge di punirlo e lo perdona, poi a cena lo costringe a chiedere scusa a Sansa e lo fa scegliere per accompagnarla all’altare.',
    },
  },
  ramWalda45: {
    character: 'walda-frey',
    type: { en: 'Father’s wife', it: 'Moglie del padre' },
    summary: {
      en: 'Roose’s wife, who announces at dinner that she is carrying a son. Ramsay fears losing the North to the child.',
      it: 'La moglie di Roose, che a cena annuncia di aspettare un maschio. Ramsay teme di perdere il Nord a causa del bambino.',
    },
  },
  ramRoose45: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who tells Ramsay how Ramsay was born, and asks for Ramsay’s help against Stannis.',
      it: 'Suo padre, che racconta a Ramsay come è nato Ramsay e gli chiede aiuto contro Stannis.',
    },
  },
  ramSansa45: {
    character: 'sansa-stark',
    type: { en: 'Betrothed', it: 'Promessa sposa' },
    summary: {
      en: 'His betrothed. At dinner he toasts their wedding and taunts her through Reek.',
      it: 'La sua promessa sposa. A cena brinda alle nozze e la tormenta servendosi di Reek.',
    },
  },
  ramSansa46: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, wed in the godswood of Winterfell. On their wedding night he rapes her and makes Reek watch.',
      it: 'Sua moglie, sposata nel parco degli dei di Grande Inverno. La prima notte di nozze la violenta e costringe Reek a guardare.',
    },
  },
  ramTheon46: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, whom Ramsay lets call himself Theon Greyjoy to give Sansa away, then makes stay and watch the wedding night.',
      it: 'Reek, a cui Ramsay permette di presentarsi come Theon Greyjoy per accompagnare Sansa all’altare, e che poi costringe a restare a guardare la prima notte di nozze.',
    },
  },
  ramSansa47: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, kept locked in her room. On the walls he shows her the flayed old woman who promised Sansa help, and tells her Reek told him everything. She reminds Ramsay of Walda’s child.',
      it: 'Sua moglie, tenuta chiusa in camera. Sulle mura le mostra il corpo scuoiato della vecchia che le aveva promesso aiuto, e le dice che Reek gli ha raccontato tutto. Lei ricorda a Ramsay il bambino di Walda.',
    },
  },
  ramTheon47: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, who brings him the candle Sansa meant as a signal for help.',
      it: 'Reek, che gli porta la candela con cui Sansa voleva chiamare aiuto.',
    },
  },
  ramRoose48: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who would wait out Stannis inside Winterfell. Ramsay asks him for twenty good men to defeat Stannis instead.',
      it: 'Suo padre, che vorrebbe aspettare Stannis dentro Grande Inverno. Ramsay gli chiede invece venti uomini validi per sconfiggere Stannis.',
    },
  },
  ramStannis49: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The claimant marching on Winterfell. Ramsay and twenty men raid Stannis’s camp by night, burning food, siege engines and horses.',
      it: 'Il pretendente in marcia su Grande Inverno. Ramsay e venti uomini assaltano di notte l’accampamento di Stannis, bruciando viveri, macchine d’assedio e cavalli.',
    },
  },
  ramStannis50: {
    character: 'stannis-baratheon',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The claimant whose host the Boltons rout before Winterfell. Ramsay finishes off the last of Stannis’s men.',
      it: 'Il pretendente il cui esercito viene travolto dai Bolton davanti a Grande Inverno. Ramsay finisce gli ultimi uomini di Stannis.',
    },
  },
  ramMyranda50: {
    character: 'myranda',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'His lover, who stops Sansa on the walls with a bow. Reek throws Myranda to her death from the walls.',
      it: 'La sua amante, che ferma Sansa sulle mura con l’arco. Reek getta Myranda dalle mura, uccidendola.',
    },
  },
  ramSansa50: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who escapes her room during the battle. As Ramsay rides back, she leaps from the walls with Reek.',
      it: 'Sua moglie, che durante la battaglia fugge dalla stanza. Mentre Ramsay torna, salta dalle mura con Reek.',
    },
  },
  ramTheon50: {
    character: 'theon-greyjoy',
    type: { en: 'Servant', it: 'Servo' },
    summary: {
      en: 'Reek, who turns on Myranda and leaps from the walls with Sansa.',
      it: 'Reek, che si rivolta contro Myranda e salta dalle mura con Sansa.',
    },
  },
  briPodrick41: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, who reminds her of her oath to Jaime. She tells Pod she wants no one following her, and that Pod is safe now to go his own way.',
      it: 'Il suo scudiero, che le ricorda il giuramento fatto a Jaime. Lei risponde a Pod che non vuole nessuno al seguito, e che ora Pod può andarsene per la sua strada.',
    },
  },
  briSansa42: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter, found at an inn with Littlefinger. Brienne swears to serve Sansa, and Sansa refuses.',
      it: 'La figlia maggiore di Catelyn, trovata in una locanda con Ditocorto. Brienne giura di servire Sansa, e Sansa rifiuta.',
    },
  },
  briPetyr45: {
    character: 'petyr-baelish',
    type: { en: 'Sansa’s guardian', it: 'Tutore di Sansa' },
    summary: {
      en: 'Littlefinger, who took Sansa north to Winterfell. He pointed out that Brienne was accused of Renly’s murder, and Petyr’s men chased Brienne from the inn.',
      it: 'Ditocorto, che ha portato Sansa a nord, a Grande Inverno. Ha fatto notare che Brienne era stata accusata dell’omicidio di Renly, e gli uomini di Petyr hanno inseguito Brienne fuori dalla locanda.',
    },
  },
  briPetyr42: {
    character: 'petyr-baelish',
    type: { en: 'Sansa’s guardian', it: 'Tutore di Sansa' },
    summary: {
      en: 'Littlefinger, who travels with Sansa. He points out that Brienne was accused of Renly’s murder, and Petyr’s men chase Brienne from the inn.',
      it: 'Ditocorto, che viaggia con Sansa. Fa notare che Brienne è stata accusata dell’omicidio di Renly, e gli uomini di Petyr inseguono Brienne fuori dalla locanda.',
    },
  },
  briPodrick42: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, thrown from his horse in the chase. They set out after Sansa together.',
      it: 'Il suo scudiero, sbalzato da cavallo durante l’inseguimento. Partono insieme sulle tracce di Sansa.',
    },
  },
  briSansa43: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter, whom Brienne follows north as Littlefinger takes Sansa past Moat Cailin.',
      it: 'La figlia maggiore di Catelyn, che Brienne segue verso nord mentre Ditocorto porta Sansa oltre Moat Cailin.',
    },
  },
  briPodrick43: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire. She tells him how Renly once danced with her, and offers to teach Pod the sword and riding.',
      it: 'Il suo scudiero. Lei gli racconta di quando Renly ballò con lei, e si offre di insegnare a Pod a usare la spada e a cavalcare.',
    },
  },
  briStannis43: {
    character: 'stannis-baratheon',
    type: { en: 'Renly’s killer', it: 'Assassino di Renly' },
    summary: {
      en: 'The king whose shadow, she believes, killed Renly. Brienne means to avenge Renly by killing Stannis.',
      it: 'Il re la cui ombra, secondo lei, ha ucciso Renly. Brienne vuole vendicare Renly uccidendo Stannis.',
    },
  },
  briSansa45: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter, held by the Boltons. Through an old servant loyal to the Starks, Brienne tells Sansa to light a candle in a tower if Sansa needs help.',
      it: 'La figlia maggiore di Catelyn, nelle mani dei Bolton. Tramite una vecchia serva fedele agli Stark, Brienne fa sapere a Sansa di accendere una candela in una torre in caso di bisogno.',
    },
  },
  briPodrick45: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire. At an inn near Winterfell he suggests Sansa may be safer there; Brienne does not trust the Boltons.',
      it: 'Il suo scudiero. In una locanda vicino a Grande Inverno suggerisce che lì Sansa potrebbe essere più al sicuro; Brienne non si fida dei Bolton.',
    },
  },
  briStannis50: {
    character: 'stannis-baratheon',
    type: { en: 'Renly’s killer', it: 'Assassino di Renly' },
    summary: {
      en: 'The king she blames for Renly’s murder. She leaves her watch when his army comes, finds Stannis wounded after the battle and swings her sword.',
      it: 'Il re che ritiene colpevole dell’omicidio di Renly. Brienne lascia il suo posto di guardia quando arriva l’esercito di Stannis, lo trova ferito dopo la battaglia e cala la spada.',
    },
  },
  briSansa50: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter, whose signal Brienne watched for near Winterfell. Brienne leaves that watch when Stannis’s army comes.',
      it: 'La figlia maggiore di Catelyn, di cui Brienne attendeva il segnale vicino a Grande Inverno. Brienne smette di attendere quando arriva l’esercito di Stannis.',
    },
  },
  briPodrick50: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, who warns her that Stannis’s army has come.',
      it: 'Il suo scudiero, che la avverte dell’arrivo dell’esercito di Stannis.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * King's Landing (#1858), stage 5: Margaery, Mace and Osmund through season 5
 * (episodes 41–50) and A Feast for Crows (chapters 226–271). Facts from the
 * Game of Thrones Wiki's season-5 episode pages and A Wiki of Ice and Fire's
 * Feast chapters 7, 12, 24, 27, 32, 36 and 43.
 */
const kingsLanding5 = {
  // Margaery, the show.
  marTommen43: {
    character: 'tommen-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The boy king, now her husband. After the wedding night she leads him to think his mother should go back to Casterly Rock.',
      it: 'Il giovane re, ora suo marito. Dopo la prima notte di nozze lo convince che la madre dovrebbe tornare a Castel Granito.',
    },
  },
  marCersei43: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother. The morning after the wedding Margaery lets Cersei see who is queen now.',
      it: 'La madre di Tommen. Il mattino dopo le nozze Margaery fa capire a Cersei chi è la regina adesso.',
    },
  },
  marOlenna43: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, gone home to Highgarden.',
      it: 'La nonna, tornata ad Alto Giardino.',
    },
  },
  marLoras44: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, arrested by the Faith Militant.',
      it: 'Il fratello, arrestato dal Credo Militante.',
    },
  },
  marTommen44: {
    character: 'tommen-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, the king. She weeps until he goes to the Great Sept to free Loras. When he turns back, she is angrier still.',
      it: 'Il marito, il re. Lei piange finché lui non va al Grande Tempio a far liberare Loras. Quando lui torna indietro, lei è ancora più furiosa.',
    },
  },
  marOlenna44: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, whom Margaery means to bring back to the capital to deal with the Faith.',
      it: 'La nonna, che Margaery vuole riportare nella capitale perché affronti la Fede.',
    },
  },
  marHighSparrow46: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who questions her at Loras’s hearing. When Olyvar contradicts her, the High Sparrow has her taken for bearing false witness.',
      it: 'L’Alto Septon, che la interroga all’udienza di Loras. Quando Olyvar la smentisce, l’Alto Passero la fa arrestare per falsa testimonianza.',
    },
  },
  marLoras46: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, sent to trial by the Faith when Olyvar testifies against Loras.',
      it: 'Il fratello, mandato a processo dalla Fede quando Olyvar testimonia contro Loras.',
    },
  },
  marTommen46: {
    character: 'tommen-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, the king, who stands still as she is dragged away calling out to him.',
      it: 'Il marito, il re, che resta immobile mentre lei viene trascinata via chiamandolo.',
    },
  },
  marOlenna46: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, back in the capital to free Loras.',
      it: 'La nonna, tornata nella capitale per far liberare Loras.',
    },
  },
  marCersei47: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, who comes to the cell with food. Margaery blames Cersei for the arrest, throws the stew at Cersei and sends Cersei out. Soon after, the Faith jails Cersei too.',
      it: 'La madre di Tommen, che va in cella con del cibo. Margaery accusa Cersei dell’arresto, getta lo stufato addosso a Cersei e caccia Cersei. Poco dopo anche Cersei viene imprigionata dalla Fede.',
    },
  },
  // Margaery, the books.
  marTommen238: {
    character: 'tommen-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The boy king, now her husband.',
      it: 'Il giovane re, ora suo marito.',
    },
  },
  marCersei238: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, the queen regent.',
      it: 'La madre di Tommen, la regina reggente.',
    },
  },
  marLoras258: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who offers to take Dragonstone for the queen regent within a fortnight. Cersei lets Loras go.',
      it: 'Il fratello, che si offre di prendere Roccia del Drago per la regina reggente entro due settimane. Cersei lascia partire Loras.',
    },
  },
  marCersei258: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, the queen regent, who will not pull the Redwyne fleet from Dragonstone to retake the Shields.',
      it: 'La madre di Tommen, la regina reggente, che non vuole ritirare la flotta dei Redwyne da Roccia del Drago per riprendere le Isole Scudo.',
    },
  },
  marLoras262: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, scalded with boiling oil in the storming of Dragonstone and said to be dying.',
      it: 'Il fratello, ustionato dall’olio bollente nell’assalto a Roccia del Drago e dato in fin di vita.',
    },
  },
  marCersei262: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, who comes in person to tell Margaery that Loras is dying. Margaery orders Cersei out.',
      it: 'La madre di Tommen, che viene di persona a dire a Margaery che Loras sta morendo. Margaery ordina a Cersei di uscire.',
    },
  },
  marHighSparrow269: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who holds her and her cousins at the Great Sept for adultery and treason. Seven judges will try her.',
      it: 'L’Alto Septon, che la tiene prigioniera con le cugine nel Grande Tempio per adulterio e tradimento. La giudicheranno in sette.',
    },
  },
  marCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, behind the charges. When Cersei visits the cell, Margaery asks for Garlan as champion and sends Cersei away. Soon after, the Faith holds Cersei too.',
      it: 'La madre di Tommen, dietro le accuse. Quando Cersei va a trovarla in cella, Margaery chiede Garlan come campione e caccia Cersei. Poco dopo anche Cersei è prigioniera della Fede.',
    },
  },
  marOsney269: {
    character: 'osney-kettleblack',
    type: { en: 'Accuser', it: 'Accusatore' },
    summary: {
      en: 'The knight who swore to the High Septon that he had bedded her. Under the scourge Osney takes it back.',
      it: 'Il cavaliere che ha giurato all’Alto Septon di essere andato a letto con lei. Sotto la frusta Osney ritratta.',
    },
  },
  // Mace, the show.
  macCersei42: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, through whom the king names him master of coin as well as master of ships.',
      it: 'La regina madre, tramite la quale il re lo nomina maestro del conio oltre che maestro delle navi.',
    },
  },
  macCersei44: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, who sends him to Braavos to treat with the Iron Bank over the Crown’s debts.',
      it: 'La regina madre, che lo manda a Braavos a trattare con la Banca di Ferro sui debiti della Corona.',
    },
  },
  macMeryn44: {
    character: 'meryn-trant',
    type: { en: 'Escort', it: 'Scorta' },
    summary: {
      en: 'A knight of the Kingsguard, sent with Mace to Braavos as Mace’s guard.',
      it: 'Un cavaliere della Guardia reale, mandato a Braavos con Mace come scorta.',
    },
  },
  macMargaery44: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, queen again as Tommen’s wife.',
      it: 'La figlia, di nuovo regina come moglie di Tommen.',
    },
  },
  macLoras44: {
    character: 'loras-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, the Knight of Flowers, seized by the Faith Militant.',
      it: 'Il figlio, il Cavaliere di Fiori, arrestato dal Credo Militante.',
    },
  },
  macMargaery46: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, Tommen’s queen, held by the Faith for bearing false witness.',
      it: 'La figlia, regina di Tommen, arrestata dalla Fede per falsa testimonianza.',
    },
  },
  macLoras46: {
    character: 'loras-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, the Knight of Flowers, sent to trial by the Faith.',
      it: 'Il figlio, il Cavaliere di Fiori, mandato a processo dalla Fede.',
    },
  },
  // Mace, the books.
  macCersei233: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who tells him the post of master of coin that Tywin meant for Garth Tyrell already belongs to Gyles Rosby.',
      it: 'La regina reggente, che gli dice che il posto di maestro del conio, destinato da Tywin a Garth Tyrell, è già di Gyles Rosby.',
    },
  },
  macMargaery233: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, Joffrey’s widow, promised to Tommen.',
      it: 'La figlia, vedova di Joffrey, promessa a Tommen.',
    },
  },
  macCersei238: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who sends him to besiege Storm’s End once Tommen is wed.',
      it: 'La regina reggente, che dopo le nozze di Tommen lo manda ad assediare Capo Tempesta.',
    },
  },
  macMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, Tommen’s queen, held by the Faith for adultery and treason. Mace marches on King’s Landing to save her.',
      it: 'La figlia, regina di Tommen, prigioniera della Fede per adulterio e tradimento. Mace marcia su Approdo del Re per salvarla.',
    },
  },
  macLoras269: {
    character: 'loras-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, the Knight of Flowers, scalded with boiling oil in the storming of Dragonstone and said to be dying.',
      it: 'Il figlio, il Cavaliere di Fiori, ustionato dall’olio bollente nell’assalto a Roccia del Drago e dato in fin di vita.',
    },
  },
  // Osmund, the books.
  osmCersei238: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent. After Tommen’s wedding Osmund stays at the queen’s side to watch the Tower of the Hand burn.',
      it: 'La regina reggente. Dopo le nozze di Tommen Osmund resta al fianco della regina a guardare bruciare la Torre del Primo Cavaliere.',
    },
  },
  osmCersei253: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, who puts him in command of the Kingsguard while Jaime is away.',
      it: 'La regina reggente, che gli affida il comando della Guardia reale mentre Jaime è lontano.',
    },
  },
  osmOsney253: {
    character: 'osney-kettleblack',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, whom Cersei has set to seduce Margaery. Osmund swears the young queen likes Osney, but they are never alone.',
      it: 'Il fratello minore, che Cersei ha incaricato di sedurre Margaery. Osmund giura che Osney piace alla giovane regina, ma i due non restano mai soli.',
    },
  },
  osmJaime253: {
    character: 'jaime-lannister',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, sent to Riverrun. Jaime dislikes leaving Osmund in command.',
      it: 'Il Lord Comandante, mandato a Delta delle Acque. A Jaime non piace lasciare il comando a Osmund.',
    },
  },
  osmOsney269: {
    character: 'osney-kettleblack',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, held and scourged by the Faith after confessing to bedding Margaery.',
      it: 'Il fratello minore, imprigionato e frustato dalla Fede dopo aver confessato di essere andato a letto con Margaery.',
    },
  },
  osmCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent, held by the Faith after Osney names her.',
      it: 'La regina reggente, imprigionata dalla Fede dopo che Osney l’ha accusata.',
    },
  },
  osmMargaery269: {
    character: 'margaery-tyrell',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The young queen, held by the Faith for adultery. As her accuser’s brother, Osmund cannot fight for her.',
      it: 'La giovane regina, prigioniera della Fede per adulterio. Come fratello dell’accusatore, Osmund non può combattere per lei.',
    },
  },
  marCersei50: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, let out of her cell to walk naked through the city to the Red Keep and await her trial there.',
      it: 'La madre di Tommen, uscita dalla cella per attraversare nuda la città fino alla Fortezza Rossa e lì attendere il processo.',
    },
  },
  macCersei47: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother who sent him to Braavos, now held in a cell of the Great Sept herself.',
      it: 'La regina madre che lo ha mandato a Braavos, ora chiusa anche lei in una cella del Grande Tempio.',
    },
  },
  macCersei50: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, back in the Red Keep after her walk of atonement through the city, to await her trial.',
      it: 'La regina madre, tornata alla Fortezza Rossa dopo la camminata dell’espiazione per la città, in attesa del processo.',
    },
  },
  macMeryn50: {
    character: 'meryn-trant',
    type: { en: 'Escort', it: 'Scorta' },
    summary: {
      en: 'A knight of the Kingsguard, sent with Mace to Braavos as Mace’s guard and killed there.',
      it: 'Un cavaliere della Guardia reale, mandato a Braavos con Mace come scorta e lì ucciso.',
    },
  },
  macCersei269: {
    character: 'cersei-lannister',
    type: { en: 'Queen regent', it: 'Regina reggente' },
    summary: {
      en: 'The queen regent who sent him to Storm’s End, now held by the Faith herself.',
      it: 'La regina reggente che lo ha mandato a Capo Tempesta, ora anche lei prigioniera della Fede.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, Dorne (#1859): Lollys Stokeworth, the books only, in Jaime II
 * (242), Cersei VII (258) and Cersei VIII (262) of A Feast for Crows, each
 * ordered by the episode that adapts it (42 and 44).
 */
const dorne5 = {
  lolBronn242: {
    character: 'bronn',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'The sellsword knight she has married. When Lollys gives birth to a son, Bronn names the boy Tyrion.',
      it: 'Il cavaliere mercenario che ha sposato. Quando Lollys dà alla luce un figlio, Bronn chiama il bambino Tyrion.',
    },
  },
  lolTyrion242: {
    character: 'tyrion-lannister',
    type: { en: 'Match her mother wanted', it: 'Marito voluto dalla madre' },
    summary: {
      en: 'The dwarf her mother once wanted for her, fled after killing Tywin. Bronn gives Lollys’s son Tyrion’s name.',
      it: 'Il nano che la madre voleva per lei, fuggito dopo aver ucciso Tywin. Bronn dà il nome di Tyrion al figlio di Lollys.',
    },
  },
  lolFalyse258: {
    character: 'falyse-stokeworth',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'Her elder sister, whose husband Balman dies fighting Bronn. Bronn drives Falyse from Stokeworth and keeps Falyse’s gowns for Lollys.',
      it: 'La sorella maggiore, il cui marito Balman muore battendosi con Bronn. Bronn caccia Falyse da Stokeworth e tiene i vestiti di Falyse per Lollys.',
    },
  },
  lolBronn262: {
    character: 'bronn',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, who calls himself Lord Stokeworth since Lady Tanda’s death made Lollys the lady of the castle.',
      it: 'Il marito, che si fa chiamare lord Stokeworth da quando la morte di lady Tanda ha reso Lollys signora del castello.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, the Wall (#1861): Jon's command, Stannis's household and the
 * march, Hardhome and the mutiny in the show (episodes 41-50); Sam's
 * voyage with Gilly and Aemon to Oldtown in the books (A Feast for Crows,
 * chapters 231-271). A show entry's chapter only orders it: the chapter its
 * episode adapts (41: 282, 42: 223, 43: 279, 44: 231, 45: 325, 47: 261,
 * 48: 341, 49: 321, 50: 341). A book entry's episode only orders it: the
 * episode that adapts its chapter (231: 42, 241: 43, 260: 48, 261: 47,
 * 271: 50; 252, which episode 42 also lists, is ordered
 * with 241 at 43). Jon's command,
 * Hardhome, Stannis's march, Shireen and the mutiny are A Dance with
 * Dragons' in the books, so no book card tells them.
 */
const wall5 = {
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  staMance41: {
    character: 'mance-rayder',
    type: { en: 'Condemned', it: 'Condannato' },
    summary: {
      en: 'Mance Rayder, then the captive wildling king, who will not kneel and fight for Stannis. Stannis has Mance burned at the stake, and Jon’s arrow kills Mance in the flames.',
      it: 'Mance Rayder, allora re dei bruti prigioniero, che non vuole inginocchiarsi e combattere per Stannis. Stannis fa bruciare Mance sul rogo, e la freccia di Jon uccide Mance tra le fiamme.',
    },
  },
  staJon41: {
    character: 'jon-snow',
    type: { en: 'Eddard Stark’s son', it: 'Figlio di Eddard Stark' },
    summary: {
      en: 'The brother Stannis sends to persuade Mance to kneel. At the burning, Jon shoots Mance with an arrow.',
      it: 'Il confratello che Stannis manda a convincere Mance a inginocchiarsi. Al rogo, Jon colpisce Mance con una freccia.',
    },
  },
  staMelisandre41: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who fetches Jon for the king and lights Mance’s pyre.',
      it: 'La sacerdotessa rossa, che va a prendere Jon per conto del re e accende il rogo di Mance.',
    },
  },
  staJon42: {
    character: 'jon-snow',
    type: { en: 'Eddard Stark’s son', it: 'Figlio di Eddard Stark' },
    summary: {
      en: 'Eddard Stark’s bastard, whom Stannis offers to make Jon Stark, Lord of Winterfell, to win the North. The Watch chooses Jon its Lord Commander instead.',
      it: 'Il bastardo di Eddard Stark, a cui Stannis offre di diventare Jon Stark, signore di Grande Inverno, per conquistare il Nord. I Guardiani della notte scelgono invece Jon come Lord Comandante.',
    },
  },
  staJon43: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The new Lord Commander, who turns down Stannis’s offer. Stannis watches Jon behead Janos and nods.',
      it: 'Il nuovo Lord Comandante, che rifiuta l’offerta di Stannis. Stannis guarda Jon decapitare Janos e approva con un cenno.',
    },
  },
  staSelyse44: {
    character: 'selyse-baratheon',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who fears Stannis would rather have Jon for a son: she gave Stannis only stillbirths. Stannis tells her it was not her fault.',
      it: 'La moglie, convinta che Stannis vorrebbe un figlio come Jon: lei gli ha dato solo figli nati morti. Stannis le dice che non è colpa di Selyse.',
    },
  },
  staShireen44: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who asks if he is ashamed of her. Stannis tells her how he fought for her life when greyscale struck her as a baby, and would not send her away.',
      it: 'La figlia, che chiede a Stannis se si vergogna di lei. Stannis le racconta di aver lottato per salvarla quando da neonata si ammalò di morbo grigio, e di essersi rifiutato di mandarla via.',
    },
  },
  staMelisandre44: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who wants to march with him on Winterfell. Stannis promises not to leave her behind, as he did at the Blackwater.',
      it: 'La sacerdotessa rossa, che vuole marciare con lui su Grande Inverno. Stannis promette di non lasciarla indietro come alle Acque Nere.',
    },
  },
  staSam45: {
    character: 'samwell-tarly',
    type: { en: 'Steward', it: 'Attendente' },
    summary: {
      en: 'Randyll Tarly’s son, who killed a White Walker with dragonglass. Stannis tells Sam to keep searching the books.',
      it: 'Il figlio di Randyll Tarly, che ha ucciso un Estraneo con il vetro di drago. Stannis dice a Sam di continuare a cercare nei libri.',
    },
  },
  staDavos45: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'His Hand, who would wait for Jon to come back with the wildlings. Stannis marches on Winterfell the next morning, taking Selyse and Shireen with him.',
      it: 'Il suo Primo Cavaliere, che vorrebbe aspettare il ritorno di Jon con i bruti. Stannis marcia su Grande Inverno il mattino dopo, portando con sé Selyse e Shireen.',
    },
  },
  staDavos47: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'His Hand, who urges him to go back to Castle Black and wait out the snow. Stannis will not be known as the king who ran.',
      it: 'Il suo Primo Cavaliere, che lo esorta a tornare a Castello Nero e ad aspettare che passi la neve. Stannis non vuole passare per il re che è fuggito.',
    },
  },
  staMelisandre47: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who says that a sacrifice of king’s blood will win Winterfell. Stannis sends her away in anger.',
      it: 'La sacerdotessa rossa, secondo cui un sacrificio di sangue reale darà loro Grande Inverno. Stannis la caccia infuriato.',
    },
  },
  staShireen49: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who says she will help him in any way she can. Stannis has her burned at the stake as an offering to the Lord of Light.',
      it: 'La figlia, che si dice pronta ad aiutarlo in ogni modo. Stannis la fa bruciare sul rogo come offerta al Signore della Luce.',
    },
  },
  staSelyse49: {
    character: 'selyse-baratheon',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who at the last begs for their daughter at the pyre. Soldiers hold Selyse back.',
      it: 'La moglie, che all’ultimo implora per la figlia davanti al rogo. I soldati trattengono Selyse.',
    },
  },
  staMelisandre49: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who burns Shireen at the stake before the army.',
      it: 'La sacerdotessa rossa, che brucia Shireen sul rogo davanti all’esercito.',
    },
  },
  staDavos49: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'His Hand, whom Stannis sends back to Castle Black to ask Jon for supplies, before the burning.',
      it: 'Il suo Primo Cavaliere, che Stannis rimanda a Castello Nero a chiedere viveri a Jon, prima del rogo.',
    },
  },
  // Stannis dies, and Davos is no longer his Hand, in "Mother’s Mercy" (50) (#2718).
  staDavos50: {
    character: 'davos-seaworth',
    type: { en: 'Former Hand', it: 'Ex Primo Cavaliere' },
    summary: {
      en: 'Davos, then his Hand, whom Stannis sent back to Castle Black to ask Jon for supplies, before the burning.',
      it: 'Davos, allora suo Primo Cavaliere, che Stannis ha rimandato a Castello Nero a chiedere viveri a Jon, prima del rogo.',
    },
  },
  staSelyse50: {
    character: 'selyse-baratheon',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, found hanged after their daughter’s burning.',
      it: 'La moglie, trovata impiccata dopo il rogo della figlia.',
    },
  },
  staMelisandre50: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who flees his camp before the battle.',
      it: 'La sacerdotessa rossa, che fugge dal campo prima della battaglia.',
    },
  },
  staBrienne50: {
    character: 'brienne-of-tarth',
    type: { en: 'Renly’s avenger', it: 'Vendicatrice di Renly' },
    summary: {
      en: 'Renly’s former guard, who finds Stannis wounded after the battle. Brienne names him Renly’s killer and swings her sword.',
      it: 'L’ex guardia di Renly, che trova Stannis ferito dopo la battaglia. Brienne lo accusa della morte di Renly e cala la spada.',
    },
  },
  selShireen42: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter, who teaches Gilly to read. Selyse sends the wildling away and warns Shireen against such company.',
      it: 'La figlia, che insegna a leggere a Gilly. Selyse manda via la bruta e mette in guardia Shireen da compagnie simili.',
    },
  },
  selGilly42: {
    character: 'gilly',
    type: { en: 'Wildling', it: 'Bruta' },
    summary: {
      en: 'A wildling woman at Castle Black, whom Shireen teaches to read. Selyse dismisses her.',
      it: 'Una bruta di Castello Nero, a cui Shireen insegna a leggere. Selyse la congeda.',
    },
  },
  selStannis44: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband the king, who she fears would rather have Jon for a son. Stannis tells her the stillbirths were not her fault.',
      it: 'Il marito, il re, che secondo Selyse vorrebbe un figlio come Jon. Stannis le dice che i figli nati morti non sono colpa di lei.',
    },
  },
  selMelisandre44: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who reminds Selyse that Shireen, scars and all, has the king’s blood.',
      it: 'La sacerdotessa rossa, che ricorda a Selyse che Shireen, cicatrici comprese, ha il sangue del re.',
    },
  },
  selShireen49: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter, burned at the stake as an offering. Selyse breaks too late and begs for Shireen, but is held back.',
      it: 'La figlia, bruciata sul rogo come offerta. Selyse cede troppo tardi e implora per Shireen, ma viene trattenuta.',
    },
  },
  selStannis49: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, who has their daughter burned for the Lord of Light.',
      it: 'Il marito, che fa bruciare la figlia per il Signore della Luce.',
    },
  },
  selMelisandre49: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who lights Shireen’s pyre.',
      it: 'La sacerdotessa rossa, che accende il rogo di Shireen.',
    },
  },
  shiGilly42: {
    character: 'gilly',
    type: { en: 'Pupil', it: 'Allieva' },
    summary: {
      en: 'A wildling woman she teaches to read in the library of Castle Black, until Selyse sends Gilly away.',
      it: 'Una bruta a cui insegna a leggere nella biblioteca di Castello Nero, finché Selyse non manda via Gilly.',
    },
  },
  shiSelyse42: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, who warns her that wildlings could use her to harm Stannis. Shireen doubts it.',
      it: 'La madre, che la avverte che i bruti potrebbero servirsi di lei per colpire Stannis. Shireen ne dubita.',
    },
  },
  shiStannis44: {
    character: 'stannis-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who tells her how he refused to send her away when she caught greyscale as a baby. Shireen hugs him.',
      it: 'Il padre, che le racconta di essersi rifiutato di mandarla via quando da neonata prese il morbo grigio. Shireen lo abbraccia.',
    },
  },
  shiDavos49: {
    character: 'davos-seaworth',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'Her friend, who gives her a wooden stag he carved before he leaves the camp. She helped him learn to read, as his son Matthos had wished.',
      it: 'L’amico che, prima di lasciare il campo, le regala un cervo di legno intagliato da lui. Lei lo ha aiutato a imparare a leggere, come voleva suo figlio Matthos.',
    },
  },
  shiStannis49: {
    character: 'stannis-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, who asks for her help and her forgiveness. Then he has her burned at the stake.',
      it: 'Il padre, che le chiede aiuto e perdono. Poi la fa bruciare sul rogo.',
    },
  },
  shiMelisandre49: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who offers Shireen’s life to the Lord of Light and lights the pyre.',
      it: 'La sacerdotessa rossa, che offre la vita di Shireen al Signore della Luce e accende il rogo.',
    },
  },
  shiSelyse49: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, who does nothing at first, then begs for her and is held back.',
      it: 'La madre, che dapprima non fa nulla, poi implora per lei e viene trattenuta.',
    },
  },
  mlJon41: {
    character: 'jon-snow',
    type: {
      en: 'Brother of the Night’s Watch',
      it: 'Confratello dei Guardiani della notte',
    },
    summary: {
      en: 'The young brother she brings to Stannis on top of the Wall. At Mance’s burning Jon ends it with an arrow.',
      it: 'Il giovane confratello che porta da Stannis in cima alla Barriera. Al rogo di Mance, Jon mette fine a tutto con una freccia.',
    },
  },
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  mlMance41: {
    character: 'mance-rayder',
    type: {
      en: 'Late King-Beyond-the-Wall',
      it: 'Defunto Re oltre la Barriera',
    },
    summary: {
      en: 'Mance Rayder, then the wildling king, who will not kneel. She lights the pyre, and Mance burns at the stake.',
      it: 'Mance Rayder, allora re dei bruti, che rifiuta di inginocchiarsi. Melisandre accende il rogo, e Mance brucia tra le fiamme.',
    },
  },
  mlStannis44: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who promises not to leave her behind when he marches on Winterfell.',
      it: 'Il re, che promette di non lasciarla indietro quando marcerà su Grande Inverno.',
    },
  },
  mlJon44: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whom she asks to help Stannis and tries to seduce. Jon refuses her.',
      it: 'Il Lord Comandante, a cui chiede di aiutare Stannis e che cerca di sedurre. Jon la respinge.',
    },
  },
  mlSelyse44: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, whom she reminds that Shireen has the king’s blood all the same.',
      it: 'La regina, a cui ricorda che Shireen ha comunque il sangue del re.',
    },
  },
  mlStannis47: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who doubts what he saw in the flames. When she says a sacrifice of king’s blood is needed, Stannis sends her away in anger.',
      it: 'Il re, che dubita di ciò che ha visto nelle fiamme. Quando lei dice che serve un sacrificio di sangue reale, Stannis la caccia infuriato.',
    },
  },
  mlShireen49: {
    character: 'shireen-baratheon',
    type: { en: 'Sacrifice', it: 'Sacrificio' },
    summary: {
      en: 'The king’s daughter, whom she burns at the stake as an offering to the Lord of Light.',
      it: 'La figlia del re, che brucia sul rogo come offerta al Signore della Luce.',
    },
  },
  mlStannis49: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who gives his daughter to Melisandre’s fire.',
      it: 'Il re, che consegna la figlia alle fiamme di Melisandre.',
    },
  },
  // Selyse dies in "Mother’s Mercy" (50) (#2718).
  mlSelyse50: {
    character: 'selyse-baratheon',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Selyse, then queen, who hangs herself after Shireen’s burning.',
      it: 'Selyse, allora regina, che si impicca dopo il rogo di Shireen.',
    },
  },
  // Stannis dies in "Mother’s Mercy" (50) (#2718).
  mlStannis50: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Stannis, then king, whose camp she flees before his battle.',
      it: 'Stannis, allora re, dal cui campo Melisandre fugge prima della battaglia.',
    },
  },
  // Stannis dies, and Davos is no longer his Hand, in "Mother’s Mercy" (50) (#2718).
  mlDavos50: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'Davos, then Stannis’s Hand, who asks her about Shireen when she comes back to Castle Black alone. Melisandre says nothing.',
      it: 'Davos, allora Primo Cavaliere di Stannis, che le chiede di Shireen quando lei torna da sola a Castello Nero. Melisandre non risponde.',
    },
  },
  mlMance231: {
    character: 'mance-rayder',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The captive wildling king, whom she means to burn for his king’s blood.',
      it: 'Il re dei bruti prigioniero, che vuole bruciare per il suo sangue di re.',
    },
  },
  mlJon231: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The new Lord Commander, who writes to King Tommen that the Watch is not sworn to Stannis.',
      it: 'Il nuovo Lord Comandante, che scrive a re Tommen che i Guardiani della notte non sono al servizio di Stannis.',
    },
  },
  mlAemon231: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester, whom Jon sends away from the Wall to Oldtown.',
      it: 'Il vecchio maestro, che Jon allontana dalla Barriera mandandolo a Vecchia Città.',
    },
  },
  mlAemon261: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester Jon sent south. Aemon dies at sea, and Gilly thinks Jon sent him away from Melisandre’s fires.',
      it: 'Il vecchio maestro che Jon ha mandato a sud. Aemon muore in mare, e Gilly pensa che Jon lo abbia allontanato dai fuochi di Melisandre.',
    },
  },
  // Older stale cards (#2716): Mance dies in "The Wars to Come" (41).
  daMance41: {
    character: 'mance-rayder',
    type: {
      en: 'Late King-Beyond-the-Wall',
      it: 'Defunto Re oltre la Barriera',
    },
    summary: {
      en: 'Mance Rayder, then King-Beyond-the-Wall, whose host Davos and Stannis rode down. Mance is burned for refusing to kneel.',
      it: 'Mance Rayder, allora Re oltre la Barriera, il cui esercito Davos e Stannis hanno travolto. Mance viene bruciato perché rifiuta di inginocchiarsi.',
    },
  },
  daJon43: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The new Lord Commander. Davos asks Jon to think on the oath’s line about the shield that guards the realms of men.',
      it: 'Il nuovo Lord Comandante. Davos invita Jon a riflettere sul verso del giuramento: lo scudo che protegge i regni degli uomini.',
    },
  },
  daStannis45: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, whom Davos urges to wait for Jon and the wildlings. Stannis marches on Winterfell the next morning.',
      it: 'Il re, che Davos esorta ad aspettare Jon e i bruti. Stannis marcia su Grande Inverno il mattino dopo.',
    },
  },
  daStannis47: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he urges to turn back to Castle Black out of the snow. Stannis will not be known as the king who ran.',
      it: 'Il re che esorta a tornare a Castello Nero per sfuggire alla neve. Stannis non vuole passare per il re che è fuggito.',
    },
  },
  daShireen49: {
    character: 'shireen-baratheon',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The king’s daughter, who taught Davos to read. Before he leaves the camp he gives her a wooden stag he carved. Once Davos is gone, Shireen is burned at the stake.',
      it: 'La figlia del re, che ha insegnato a leggere a Davos. Prima di lasciare il campo, Davos le regala un cervo di legno che ha intagliato. Dopo la partenza di Davos, Shireen viene bruciata sul rogo.',
    },
  },
  daStannis49: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who sends Davos back to Castle Black to ask Jon for supplies.',
      it: 'Il re, che rimanda Davos a Castello Nero a chiedere viveri a Jon.',
    },
  },
  // Stannis dies in "Mother’s Mercy" (50) (#2718).
  daStannis50: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Stannis, then king, whose army the Boltons rout outside Winterfell.',
      it: 'Stannis, allora re, il cui esercito viene sbaragliato dai Bolton davanti a Grande Inverno.',
    },
  },
  daJon50: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who will not ask the wildlings to fight for Stannis. That night Jon’s brothers stab him and leave him in the snow.',
      it: 'Il Lord Comandante, che non chiederà ai bruti di combattere per Stannis. Quella notte i confratelli pugnalano Jon e lo lasciano nella neve.',
    },
  },
  daMelisandre50: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, who comes back to Castle Black alone. Davos asks her about Shireen, and she does not answer.',
      it: 'La sacerdotessa rossa, che torna da sola a Castello Nero. Davos le chiede di Shireen, e lei non risponde.',
    },
  },
  giShireen42: {
    character: 'shireen-baratheon',
    type: { en: 'Teacher', it: 'Insegnante' },
    summary: {
      en: 'Stannis’s daughter, who teaches her to read. Gilly tells Shireen of the greyscale that drove two of Gilly’s sisters mad.',
      it: 'La figlia di Stannis, che le insegna a leggere. Gilly le racconta del morbo grigio che ha fatto impazzire due sorelle di Gilly.',
    },
  },
  giSelyse42: {
    character: 'selyse-baratheon',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, who sends her away from Shireen.',
      it: 'La regina, che la allontana da Shireen.',
    },
  },
  giAemon47: {
    character: 'aemon',
    type: { en: 'Late maester', it: 'Defunto maestro' },
    summary: {
      en: 'The dying maester, who holds Gilly’s son and tells her to leave the Wall with the boy before winter. She watches over Aemon until he dies.',
      it: 'Il maestro morente, che tiene in braccio il figlio di Gilly e le dice di lasciare la Barriera con il bambino prima dell’inverno. Lei veglia Aemon fino alla morte.',
    },
  },
  giSam47: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The brother who brought her to Castle Black. Sam is beaten defending her from two brothers, and she becomes his lover.',
      it: 'Il confratello che l’ha portata a Castello Nero. Sam viene picchiato per difenderla da due confratelli, e diventano amanti.',
    },
  },
  giSam50: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who takes her and her son to Oldtown, where he will train as a maester.',
      it: 'Il suo amante, che porta lei e il bambino a Vecchia Città, dove diventerà maestro.',
    },
  },
  giJon231: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who sends her away from the Wall with a baby. She begs him to find a good wet nurse for the other one.',
      it: 'Il Lord Comandante, che la allontana dalla Barriera con un bambino. Lei lo supplica di trovare una buona balia per l’altro.',
    },
  },
  giSam231: {
    character: 'samwell-tarly',
    type: { en: 'Protector', it: 'Protettore' },
    summary: {
      en: 'The brother who brought her to Castle Black, sent south with her to the Citadel.',
      it: 'Il confratello che l’ha portata a Castello Nero, mandato a sud con lei, verso la Cittadella.',
    },
  },
  giAemon231: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester, who travels south with them.',
      it: 'Il vecchio maestro, che viaggia verso sud con loro.',
    },
  },
  giJon241: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who sent her south with Mance and Dalla’s son in place of her own.',
      it: 'Il Lord Comandante, che l’ha mandata a sud con il figlio di Mance e Dalla al posto del proprio.',
    },
  },
  giMance241: {
    character: 'mance-rayder',
    type: {
      en: 'Father of the baby she nurses',
      it: 'Padre del bambino che allatta',
    },
    summary: {
      en: 'The captive wildling king, whose son she took from the Wall in place of her own.',
      it: 'Il re dei bruti prigioniero, di cui ha portato via dalla Barriera il figlio al posto del proprio.',
    },
  },
  giDareon241: {
    character: 'dareon',
    type: { en: 'Brother', it: 'Confratello' },
    summary: {
      en: 'A singer of the Watch on the ship, who has only scorn for her.',
      it: 'Un cantore dei Guardiani della notte sulla nave, che ha per lei solo disprezzo.',
    },
  },
  giDareon252: {
    character: 'dareon',
    type: { en: 'Deserter', it: 'Disertore' },
    summary: {
      en: 'The singer, who leaves them in Braavos for the brothels and gives up the black.',
      it: 'Il cantore, che a Braavos li lascia per i bordelli e abbandona il nero.',
    },
  },
  giAemon252: {
    character: 'aemon',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The old maester, wasting with fever at an inn in Braavos.',
      it: 'Il vecchio maestro, consumato dalla febbre in una locanda di Braavos.',
    },
  },
  giDareon260: {
    character: 'dareon',
    type: { en: 'Deserter', it: 'Disertore' },
    summary: {
      en: 'The singer who deserted them in Braavos. He dies there, his throat cut.',
      it: 'Il cantore che a Braavos li ha abbandonati. Lì muore, con la gola tagliata.',
    },
  },
  giAemon261: {
    character: 'aemon',
    type: { en: 'Late maester', it: 'Defunto maestro' },
    summary: {
      en: 'The old maester, who dies at sea. Gilly will name Mance’s son after Aemon, and thinks Jon sent Aemon away from Melisandre’s fires.',
      it: 'Il vecchio maestro, che muore in mare. Gilly darà il nome di Aemon al figlio di Mance, e pensa che Jon abbia allontanato Aemon dai fuochi di Melisandre.',
    },
  },
  giSam261: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'The brother sent south with her. Below decks, after Aemon’s death, they become lovers.',
      it: 'Il confratello mandato a sud con lei. Sottocoperta, dopo la morte di Aemon, diventano amanti.',
    },
  },
  giSam271: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who leaves her aboard the ship at Oldtown while he goes to the Citadel.',
      it: 'Il suo amante, che la lascia a bordo della nave a Vecchia Città mentre va alla Cittadella.',
    },
  },
  edJon45: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whose pact with the wildlings who killed Grenn and Pyp Edd will not accept.',
      it: 'Il Lord Comandante, del cui patto con i bruti che hanno ucciso Grenn e Pyp Edd non vuole sapere.',
    },
  },
  edJon48: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whom Edd follows to Hardhome. They get away together by boat when the dead overrun it.',
      it: 'Il Lord Comandante, che Edd segue ad Aspra Dimora. Si salvano insieme su una barca quando i morti la travolgono.',
    },
  },
  edTormund48: {
    character: 'tormund',
    type: { en: 'Wildling ally', it: 'Alleato bruto' },
    summary: {
      en: 'The wildling chief who brings them to Hardhome and escapes with them by boat.',
      it: 'Il capo dei bruti che li porta ad Aspra Dimora e fugge con loro su una barca.',
    },
  },
  edJon50: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander he followed to Hardhome, whom brothers of the Watch stab and leave in the snow.',
      it: 'Il Lord Comandante che ha seguito ad Aspra Dimora, e che alcuni confratelli pugnalano e lasciano nella neve.',
    },
  },
  mlJon50: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who refused her. Soon after she comes back to Castle Black, his own brothers stab Jon and leave him in the snow.',
      it: 'Il Lord Comandante, che l’ha respinta. Poco dopo il ritorno di Melisandre a Castello Nero, i confratelli pugnalano Jon e lo lasciano nella neve.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, Meereen (#1863): the three dragons in the show. Rhaegal and
 * Viserion are named in "The Wars To Come" (41), chained under the pyramid;
 * they burn a master in "Kill the Boy" (45). Drogon comes back to Daenerys
 * in "The House of Black and White" (42), carries her out of the great pit
 * in "The Dance of Dragons" (49) and lands in the Dothraki Sea in "Mother's
 * Mercy" (50). The books tell all of it in A Dance with Dragons, past the
 * stage (#852), so every entry is `source: 'episode'`, ordered by the
 * chapter its episode adapts for the scene: 274 (Daenerys I) for 41 and 42,
 * 295 (Daenerys IV) for 45, 324 (Daenerys IX) for 49 and 343 (Daenerys X)
 * for 50.
 */
const meereen5 = {
  drgDaenerys42: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. Weeks after he flew off, Drogon lands one night above her balcony, sniffs her outstretched hand and flies away again.',
      it: 'La madre dei draghi. Settimane dopo essere volato via, una notte Drogon si posa sopra il balcone di Daenerys, le annusa la mano tesa e riparte in volo.',
    },
  },
  drgRhaegal42: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green dragon, hatched in the same pyre. Daenerys keeps Rhaegal chained in the catacombs under the pyramid of Meereen.',
      it: 'Il drago verde, nato nella stessa pira. Daenerys tiene Rhaegal incatenato nelle catacombe sotto la piramide di Meereen.',
    },
  },
  drgViserion42: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream dragon, hatched in the same pyre. Daenerys keeps Viserion chained in the catacombs under the pyramid of Meereen.',
      it: 'Il drago color crema, nato nella stessa pira. Daenerys tiene Viserion incatenato nelle catacombe sotto la piramide di Meereen.',
    },
  },
  drgDaenerys49: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. When the Sons of the Harpy close in on her in the great pit, Drogon comes down and burns them. She tries to pull the spears from his hide, climbs on his back, and Drogon flies off with her.',
      it: 'La madre dei draghi. Quando i Figli dell’Arpia accerchiano Daenerys nella grande fossa, Drogon scende e li brucia. Lei cerca di strappargli le lance dal corpo, gli sale in groppa, e Drogon vola via con lei.',
    },
  },
  drgDaenerys50: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, whom Drogon carried to a hill in the Dothraki Sea. Wounded, he will neither fly back nor hunt for her. She goes to look for food, and a khalasar surrounds her.',
      it: 'La madre dei draghi, che Drogon ha portato su una collina del Mare Dothraki. Ferito, Drogon non vuole né tornare indietro in volo né cacciare per lei. Daenerys va in cerca di cibo, e un khalasar la circonda.',
    },
  },
  bothDaenerys41: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who has chained Rhaegal and Viserion in the catacombs under Meereen. When she comes down to them, the two dragons lunge at her, and she hurries out.',
      it: 'La madre dei draghi, che ha incatenato Rhaegal e Viserion nelle catacombe sotto Meereen. Quando lei scende da loro, i due draghi le si avventano contro, e lei esce in fretta.',
    },
  },
  rhgViserion41: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream dragon, chained beside Rhaegal under the pyramid.',
      it: 'Il drago color crema, incatenato accanto a Rhaegal sotto la piramide.',
    },
  },
  visRhaegal41: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green dragon, chained beside Viserion under the pyramid.',
      it: 'Il drago verde, incatenato accanto a Viserion sotto la piramide.',
    },
  },
  bothDrogon41: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black dragon, the largest of the three, who has flown away from Meereen.',
      it: 'Il drago nero, il più grande dei tre, che è volato via da Meereen.',
    },
  },
  rhgDaenerys45: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. She brings the heads of Meereen’s great families before Rhaegal and Viserion. Rhaegal sets one of the men alight, and the two dragons tear the body apart.',
      it: 'La madre dei draghi. Porta i capi delle grandi famiglie di Meereen davanti a Rhaegal e Viserion. Rhaegal dà fuoco a uno degli uomini, e i due draghi ne fanno a pezzi il corpo.',
    },
  },
  visDaenerys45: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. She brings the heads of Meereen’s great families before Viserion and Rhaegal. Rhaegal sets one of the men alight, and the two dragons tear the body apart.',
      it: 'La madre dei draghi. Porta i capi delle grandi famiglie di Meereen davanti a Viserion e Rhaegal. Rhaegal dà fuoco a uno degli uomini, e i due draghi ne fanno a pezzi il corpo.',
    },
  },
  bothHizdahr45: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Captive', it: 'Prigioniero' },
    summary: {
      en: 'A nobleman of Meereen, among the heads of the great families brought before the dragons. Daenerys spares Hizdahr.',
      it: 'Un nobile di Meereen, tra i capi delle grandi famiglie portati davanti ai draghi. Daenerys risparmia Hizdahr.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 5, the Riverlands and the Iron Islands (#1865): Brienne's search
 * for Sansa, and the kingsmoot, in A Feast for Crows. Season 5 has neither,
 * and the show tells the kingsmoot in season 6, so every entry is the
 * books' and carries `source: 'chapter'` (#852). A book entry is ordered by
 * the season-6 episode that lists its chapter, or a later one: 57 for
 * Brienne II to VI (235 to 257: "The Broken Man" lists Brienne V), 58 for
 * Brienne VII and VIII (263, 268: "No One" lists Brienne VIII), and 55,
 * "The Door", for The Prophet, The Kraken's Daughter, The Iron Captain, The
 * Drowned Man and The Reaver (227, 237, 244, 245, 255): "The Door" lists The
 * Drowned Man and The Reaver, and is Aeron's and Euron's own show gate. Brienne's show
 * snapshots of season 5 are the Winterfell group's (#1862). Facts from A
 * Wiki of Ice and Fire's Feast chapters 1, 9, 11, 14, 18, 19, 20, 25, 29,
 * 31, 37 and 42.
 */
const riverlands5 = {
  // Brienne, the books: Brienne II (235) to Brienne VIII (268).
  briPodrick235: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Tyrion’s squire, who has been trailing Brienne on an old horse. Podrick asks to ride along, hoping that finding Sansa will lead Podrick back to Tyrion.',
      it: 'Lo scudiero di Tyrion, che segue Brienne da giorni su un vecchio ronzino. Podrick chiede di poter viaggiare insieme, sperando che trovare Sansa riporti Podrick da Tyrion.',
    },
  },
  briSansa235: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter. At Duskendale Brienne learns that others have come asking after Dontos and Sansa, and a dwarf brother tells Brienne of a man in Maidenpool who boasts of fooling a fool.',
      it: 'La figlia maggiore di Catelyn. A Duskendale Brienne scopre che altri sono venuti a chiedere di Dontos e di Sansa, e un confratello nano racconta a Brienne di un uomo di Maidenpool che si vanta di aver ingannato un giullare.',
    },
  },
  briHyle240: {
    character: 'hyle-hunt',
    type: { en: 'Knight she despises', it: 'Cavaliere che disprezza' },
    summary: {
      en: 'One of the young knights who courted her at Highgarden for a wager on her maidenhead. At the Maidenpool gate Hyle stops a fight and takes Brienne to Lord Randyll Tarly. When Hyle tries to apologize, Brienne sends Hyle away.',
      it: 'Uno dei giovani cavalieri che ad Alto Giardino la corteggiavano per una scommessa sulla verginità di Brienne. Alla porta di Maidenpool Hyle ferma uno scontro e porta Brienne da lord Randyll Tarly. Quando Hyle prova a scusarsi, Brienne manda via Hyle.',
    },
  },
  briNimbleDick240: {
    character: 'nimble-dick',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'A Maidenpool man who sent a fool travelling with two girls to an old smugglers’ cove. For gold, Nimble Dick agrees to take Brienne there.',
      it: 'Un uomo di Maidenpool che ha mandato un giullare in viaggio con due ragazze a una vecchia baia dei contrabbandieri. Per dell’oro, Dick lo Svelto accetta di portarci Brienne.',
    },
  },
  briSansa240: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter. Lord Randyll Tarly tells Brienne that Sansa will not be in the Vale either, since Lysa Arryn is dead.',
      it: 'La figlia maggiore di Catelyn. Lord Randyll Tarly dice a Brienne che Sansa non sarà nemmeno nella Valle, perché Lysa Arryn è morta.',
    },
  },
  briPodrick240: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Tyrion’s squire, who now rides with her. Brienne has taken up Podrick’s training with the sword.',
      it: 'Lo scudiero di Tyrion, che ora viaggia con lei. Brienne ha ripreso l’addestramento di Podrick con la spada.',
    },
  },
  briNimbleDick246: {
    character: 'nimble-dick',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'The guide who leads her to the Whispers, caught going through her saddlebags. There the fool turns out to be one of the Brave Companions, and kills Nimble Dick. Brienne kills the fool and the fool’s two men, and leaves two gold dragons on Nimble Dick’s grave.',
      it: 'La guida che la porta ai Sussurri, sorpresa a frugare nelle bisacce di Brienne. Lì il giullare si rivela uno dei Bravi Camerati e uccide Dick lo Svelto. Brienne uccide il giullare e i due compagni del giullare, e lascia due draghi d’oro sulla tomba di Dick lo Svelto.',
    },
  },
  briHyle246: {
    character: 'hyle-hunt',
    type: { en: 'Knight she despises', it: 'Cavaliere che disprezza' },
    summary: {
      en: 'Sent by Lord Randyll Tarly to follow Brienne in case Brienne finds Sansa. Hyle laughs from the ruined wall of the Whispers once the fight is over.',
      it: 'Mandato da lord Randyll Tarly a seguire Brienne nel caso Brienne trovi Sansa. Hyle ride dal muro in rovina dei Sussurri quando lo scontro è finito.',
    },
  },
  briPodrick246: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Tyrion’s squire, who rides with her. At the Whispers Podrick stuns the fool with a thrown stone.',
      it: 'Lo scudiero di Tyrion, che viaggia con lei. Ai Sussurri Podrick stordisce il giullare con una pietra.',
    },
  },
  briSansa246: {
    character: 'sansa-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s elder daughter. The fool at the Whispers tells Brienne that a daughter of Lord Stark was last seen with Sandor Clegane.',
      it: 'La figlia maggiore di Catelyn. Il giullare dei Sussurri racconta a Brienne che una figlia di lord Stark è stata vista l’ultima volta con Sandor Clegane.',
    },
  },
  briHyle251: {
    character: 'hyle-hunt',
    type: { en: 'Travelling companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'No longer in Lord Randyll Tarly’s service, Hyle rides with her and a septon toward the Saltpans. Hyle tells Brienne that Sandor Clegane has not joined Beric Dondarrion, and that Lord Tarly spread the tale of Beric’s men raiding the Saltpans.',
      it: 'Non più al servizio di lord Randyll Tarly, Hyle viaggia con lei e con un septon verso Saltpans. Hyle dice a Brienne che Sandor Clegane non si è unito a Beric Dondarrion, e che è stato lord Tarly a mettere in giro la voce del saccheggio di Saltpans da parte degli uomini di Beric.',
    },
  },
  briSandor257: {
    character: 'sandor-clegane',
    type: { en: 'Man she hunted', it: 'Uomo a cui dava la caccia' },
    summary: {
      en: 'The man Brienne meant to kill at the Saltpans. On the Quiet Isle she is told that Sandor is dead and buried, and that another outlaw took Sandor’s helm from the grave.',
      it: 'L’uomo che Brienne voleva uccidere a Saltpans. All’Isola Silenziosa le dicono che Sandor è morto e sepolto, e che un altro fuorilegge ha preso l’elmo di Sandor dalla tomba.',
    },
  },
  briArya257: {
    character: 'arya-stark',
    type: { en: 'Girl she seeks', it: 'Ragazza che cerca' },
    summary: {
      en: 'Catelyn’s younger daughter. On the Quiet Isle Brienne learns that Sandor Clegane had taken Arya, not Sansa, so both of Catelyn’s daughters may be alive.',
      it: 'La figlia minore di Catelyn. All’Isola Silenziosa Brienne scopre che Sandor Clegane aveva preso Arya, non Sansa: entrambe le figlie di Catelyn potrebbero essere vive.',
    },
  },
  briRorge263: {
    character: 'rorge',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'One of the Brave Companions, wearing Sandor Clegane’s helm. At the Inn at the Crossroads Rorge charges her, and Brienne runs Rorge through.',
      it: 'Uno dei Bravi Camerati, con l’elmo di Sandor Clegane. Alla Locanda all’Incrocio Rorge la carica, e Brienne trafigge Rorge con la spada.',
    },
  },
  briBiter263: {
    character: 'biter',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Rorge’s companion, who knocks her down once Rorge falls, breaks the bones of her face and arm, and bites her face.',
      it: 'Il compagno di Rorge, che dopo la caduta di Rorge la getta a terra, le spezza le ossa del viso e del braccio e le morde la faccia.',
    },
  },
  briGendry263: {
    character: 'gendry',
    type: { en: 'Smith', it: 'Fabbro' },
    summary: {
      en: 'The smith at the inn, who looks so like Renly that Brienne is shaken. Brienne brings Gendry food and remarks on the likeness to King Robert.',
      it: 'Il fabbro della locanda, così simile a Renly che Brienne ne resta scossa. Brienne porta da mangiare a Gendry e nota la somiglianza con re Robert.',
    },
  },
  briCatelyn268: {
    character: 'catelyn-stark',
    type: { en: 'Judge', it: 'Giudice' },
    summary: {
      en: 'The lady Brienne served, back from the grave as Lady Stoneheart, leader of the outlaws. Shown Oathkeeper and King Tommen’s writ, Lady Stoneheart gives Brienne a choice: kill Jaime, or hang. Brienne will not choose, and Lady Stoneheart orders Brienne hanged with Podrick and Hyle.',
      it: 'La lady che Brienne serviva, tornata dalla tomba come Lady Stoneheart, a capo dei fuorilegge. Vista Giuramento e la lettera di re Tommen, Lady Stoneheart pone Brienne davanti a una scelta: uccidere Jaime o essere impiccata. Brienne non sceglie, e Lady Stoneheart ordina di impiccare Brienne insieme a Podrick e Hyle.',
    },
  },
  briThoros268: {
    character: 'thoros-of-myr',
    type: { en: 'Outlaw priest', it: 'Prete fuorilegge' },
    summary: {
      en: 'The red priest, a shadow of what he was, who tells Brienne that Lord Beric’s fire has gone out of the world. Thoros says that Beric died giving Catelyn the kiss of life.',
      it: 'Il prete rosso, l’ombra di ciò che era, che dice a Brienne che il fuoco di lord Beric si è spento. Thoros racconta che Beric è morto dando a Catelyn il bacio della vita.',
    },
  },
  briHyle268: {
    character: 'hyle-hunt',
    type: { en: 'Fellow captive', it: 'Compagno di prigionia' },
    summary: {
      en: 'Taken with her and Podrick. Hyle begs for mercy as the nooses go round the three captives’ necks.',
      it: 'Prigioniero con Brienne e Podrick. Hyle chiede pietà mentre i cappi si stringono al collo dei tre prigionieri.',
    },
  },
  briPodrick268: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Tyrion’s squire, taken with her. Podrick faces the noose without a word.',
      it: 'Lo scudiero di Tyrion, prigioniero con Brienne. Podrick affronta il cappio senza una parola.',
    },
  },
  briGendry268: {
    character: 'gendry',
    type: { en: 'Smith', it: 'Fabbro' },
    summary: {
      en: 'The smith at the inn, who killed Biter with a spear through the head.',
      it: 'Il fabbro della locanda, che ha ucciso Mordente con un colpo di lancia alla testa.',
    },
  },
  // Asha, the books: The Kraken's Daughter (237), The Iron Captain (244)
  // and The Drowned Man (245). Euron opens at 244, so no card names him
  // before.
  ashAeron237: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a priest, who has called a kingsmoot on Old Wyk to choose the next king. Few captains have come to Ten Towers for her claim.',
      it: 'Lo zio, un sacerdote, che ha indetto un’acclamazione di re a Vecchia Wyk per scegliere il nuovo re. A Dieci Torri sono venuti pochi capitani a sostenere la pretesa di lei.',
    },
  },
  ashBalon237: {
    character: 'balon-greyjoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, then king, who wanted her to follow him. Balon is dead, and she claims his throne.',
      it: 'Il padre, allora re, che la voleva come erede. Balon è morto, e lei ne reclama il trono.',
    },
  },
  ashVictarion244: {
    character: 'victarion-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who says a woman has no place ruling the ironborn. Victarion turns down her offer to drop her claim if he names her his Hand and ends the war, and tells Asha that Euron was exiled for getting Victarion’s wife with child.',
      it: 'Lo zio, per cui una donna non può regnare sugli uomini di ferro. Victarion respinge l’offerta di Asha di rinunciare alla pretesa in cambio della carica di Primo Cavaliere e della fine della guerra, e le racconta che Euron fu esiliato per aver messo incinta la moglie di Victarion.',
    },
  },
  ashEuron244: {
    character: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, back after nearly three years, whom she accuses of her father’s death. Euron denies it.',
      it: 'Lo zio, tornato dopo quasi tre anni, che Asha accusa della morte di Balon, padre di lei. Euron nega.',
    },
  },
  ashAeron244: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a priest, who called the kingsmoot to make Victarion king. Asha tells Victarion that Aeron may have misjudged how many claimants it would draw.',
      it: 'Lo zio, un sacerdote, che ha indetto l’acclamazione di re per fare re Victarion. Asha dice a Victarion che Aeron potrebbe aver sottovalutato quanti pretendenti si sarebbero fatti avanti.',
    },
  },
  ashEuron245: {
    character: 'euron-greyjoy',
    type: { en: 'Rival claimant', it: 'Pretendente rivale' },
    summary: {
      en: 'Her uncle, who answers her offer of peace with a dragon horn and the promise of the Seven Kingdoms. When Asha asks how, Euron speaks of dragons, and the captains make Euron king.',
      it: 'Lo zio, che risponde all’offerta di pace di Asha con un corno di drago e la promessa dei Sette Regni. Quando Asha chiede come, Euron parla di draghi, e i capitani acclamano re Euron.',
    },
  },
  ashVictarion245: {
    character: 'victarion-greyjoy',
    type: { en: 'Rival claimant', it: 'Pretendente rivale' },
    summary: {
      en: 'Her uncle, a claimant with Aeron’s blessing. Asha cuts across the captains’ shouts for Victarion with her own claim, and wins louder ones with an offer of peace.',
      it: 'Lo zio, pretendente con la benedizione di Aeron. Asha interrompe le grida dei capitani per Victarion con la propria pretesa, e con un’offerta di pace ne raccoglie di più forti.',
    },
  },
  ashAeron245: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a priest, who leads the kingsmoot.',
      it: 'Lo zio, un sacerdote, che guida l’acclamazione di re.',
    },
  },
  // Aeron, the books: The Prophet (227), The Iron Captain (244) and The
  // Drowned Man (245).
  aerBalon227: {
    character: 'balon-greyjoy',
    type: { en: 'Late brother', it: 'Fratello defunto' },
    summary: {
      en: 'Balon Greyjoy, then king, whose death reaches Aeron on Great Wyk. Aeron never agreed with Balon that Asha should rule the isles.',
      it: 'Balon Greyjoy, allora re, la cui morte viene annunciata ad Aeron su Grande Wyk. Aeron non è mai stato d’accordo con Balon sul fatto che Asha dovesse regnare sulle isole.',
    },
  },
  aerVictarion227: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, whom Aeron decides must be king. Aeron calls the captains to a kingsmoot on Old Wyk.',
      it: 'Il fratello che secondo Aeron deve diventare re. Aeron chiama i capitani a un’acclamazione di re a Vecchia Wyk.',
    },
  },
  aerAsha227: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, who has claimed the throne. Aeron holds that no woman may rule the ironborn.',
      it: 'La figlia di Balon, che ha reclamato il trono. Per Aeron nessuna donna può regnare sugli uomini di ferro.',
    },
  },
  aerEuron244: {
    character: 'euron-greyjoy',
    type: { en: 'Godless brother', it: 'Fratello senza dio' },
    summary: {
      en: 'The eldest of Aeron’s living brothers, back from exile. Aeron tells Euron that no godless man may rule the ironborn, and leaves the hall cowed by Euron.',
      it: 'Il maggiore dei fratelli ancora vivi, tornato dall’esilio. Aeron dice a Euron che nessun uomo senza dio può regnare sugli uomini di ferro, e lascia la sala intimidito da Euron.',
    },
  },
  aerVictarion244: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, the claimant Aeron wants. Aeron greets Victarion first on the shore of Old Wyk and sits beside Victarion at the feast.',
      it: 'Il fratello, il pretendente che Aeron vuole. Aeron è il primo ad accogliere Victarion sulla spiaggia di Vecchia Wyk e alla festa siede al fianco di Victarion.',
    },
  },
  aerEuron245: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The eldest of Aeron’s living brothers, who won the kingsmoot with a dragon horn and the promise of dragons. The captains made Euron king.',
      it: 'Il maggiore dei fratelli ancora vivi, che ha vinto l’acclamazione di re con un corno di drago e la promessa dei draghi. I capitani hanno acclamato re Euron.',
    },
  },
  aerVictarion245: {
    character: 'victarion-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His brother, whose claim Aeron blessed at the kingsmoot. The captains’ cheers for Victarion faded before Euron’s horn.',
      it: 'Il fratello, di cui Aeron ha benedetto la pretesa all’acclamazione di re. Le acclamazioni dei capitani per Victarion si sono spente davanti al corno di Euron.',
    },
  },
  aerAsha245: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, whose offer of peace won loud support, to Aeron’s dismay, until Euron’s horn sounded.',
      it: 'La figlia di Balon, la cui offerta di pace ha raccolto molti consensi, con sgomento di Aeron, finché non è suonato il corno di Euron.',
    },
  },
  // Victarion, the books: The Iron Captain (244), The Drowned Man (245)
  // and The Reaver (255).
  vicEuron244: {
    character: 'euron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His elder brother, back after nearly three years. Victarion blockades Euron’s ship and orders Euron from the feast. Euron once got Victarion’s wife with child, and Victarion killed her himself.',
      it: 'Il fratello maggiore, tornato dopo quasi tre anni. Victarion blocca la nave di Euron e caccia Euron dalla festa. Un tempo Euron aveva messo incinta la moglie di Victarion; poi Victarion l’ha uccisa con le proprie mani.',
    },
  },
  vicAeron244: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, a priest, who wants Victarion as king. Aeron greets Victarion on the shore and sits beside Victarion at the feast.',
      it: 'Il fratello minore, un sacerdote, che vuole Victarion re. Aeron accoglie Victarion sulla spiaggia e alla festa siede al fianco di Victarion.',
    },
  },
  vicAsha244: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, whom Victarion tells not to claim the throne. Asha offers to give up her claim if Victarion names her his Hand and ends the war, and Victarion refuses.',
      it: 'La figlia di Balon, a cui Victarion consiglia di non reclamare il trono. Asha si offre di rinunciare alla pretesa se Victarion la nominerà Primo Cavaliere e porrà fine alla guerra, e Victarion rifiuta.',
    },
  },
  vicEuron245: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His elder brother, whose dragon horn and promise of dragons win the kingsmoot. The captains make Euron king.',
      it: 'Il fratello maggiore, che con un corno di drago e la promessa dei draghi vince l’acclamazione di re. I capitani acclamano re Euron.',
    },
  },
  vicAsha245: {
    character: 'asha-greyjoy',
    type: { en: 'Rival claimant', it: 'Pretendente rivale' },
    summary: {
      en: 'Balon’s daughter, a rival claimant, whose offer of peace draws louder shouts than Victarion’s.',
      it: 'La figlia di Balon, pretendente rivale, la cui offerta di pace raccoglie grida più forti di quelle per Victarion.',
    },
  },
  vicAeron245: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, a priest, who blesses Victarion’s claim at the kingsmoot.',
      it: 'Il fratello minore, un sacerdote, che benedice la pretesa di Victarion all’acclamazione di re.',
    },
  },
  vicEuron255: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His elder brother, the king, cheered for the taking of the Shield Islands that Victarion’s command won. Euron sends Victarion with the Iron Fleet to Slaver’s Bay to bring Daenerys back as Euron’s bride, and promises Victarion the throne of the Iron Islands in return.',
      it: 'Il fratello maggiore, il re, acclamato per la conquista delle Isole Scudo vinta dal comando di Victarion. Euron manda Victarion con la Flotta di Ferro nella Baia degli Schiavisti a riportare Daenerys come sposa di Euron, e in cambio promette a Victarion il trono delle Isole di Ferro.',
    },
  },
  vicDaenerys255: {
    character: 'daenerys-targaryen',
    type: { en: 'Euron’s chosen bride', it: 'Sposa scelta da Euron' },
    summary: {
      en: 'The dragon queen in Slaver’s Bay, whom Euron means to marry. Victarion agrees to sail and bring Daenerys back.',
      it: 'La regina dei draghi nella Baia degli Schiavisti, che Euron vuole sposare. Victarion accetta di salpare per riportare Daenerys.',
    },
  },
  vicAsha255: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter, who has fled the Iron Islands with those loyal to her.',
      it: 'La figlia di Balon, fuggita dalle Isole di Ferro con chi le è rimasto fedele.',
    },
  },
  vicAeron255: {
    character: 'aeron-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'His younger brother, a priest, who vowed after the kingsmoot to find a way to bring Euron down.',
      it: 'Il fratello minore, un sacerdote, che dopo l’acclamazione di re ha giurato di trovare un modo per far cadere Euron.',
    },
  },
  briHyle257: {
    character: 'hyle-hunt',
    type: { en: 'Travelling companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The knight who left Lord Randyll Tarly’s service to ride with her. Hyle told Brienne that Sandor Clegane had not joined Beric Dondarrion.',
      it: 'Il cavaliere che ha lasciato il servizio di lord Randyll Tarly per viaggiare con lei. Hyle ha detto a Brienne che Sandor Clegane non si era unito a Beric Dondarrion.',
    },
  },
  // Asha, the books: The Reaver (255) tells that she has fled the Iron
  // Islands, so her kingsmoot cards turn to the past.
  ashEuron255: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'Her uncle, whom the captains made king at the kingsmoot over her claim. Asha has fled the Iron Islands with those loyal to her.',
      it: 'Lo zio, che all’acclamazione di re i capitani hanno preferito alla pretesa di lei. Asha è fuggita dalle Isole di Ferro con chi le è rimasto fedele.',
    },
  },
  ashVictarion255: {
    character: 'victarion-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a claimant at the kingsmoot with Aeron’s blessing, whom the captains passed over for Euron.',
      it: 'Lo zio, pretendente all’acclamazione di re con la benedizione di Aeron, che i capitani hanno scartato per Euron.',
    },
  },
  ashAeron255: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a priest, who led the kingsmoot.',
      it: 'Lo zio, un sacerdote, che ha guidato l’acclamazione di re.',
    },
  },
  ashBalon255: {
    character: 'balon-greyjoy',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, then king, who wanted her to follow him. After Balon’s death she claimed his throne at the kingsmoot.',
      it: 'Il padre, allora re, che la voleva come erede. Dopo la morte di Balon lei ne ha reclamato il trono all’acclamazione di re.',
    },
  },
  // Vargo Hoat, the books: Jaime III (253) tells his death at Harrenhal,
  // so the cards he keeps turn to the past.
  vagBrienne253: {
    character: 'brienne-of-tarth',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The captive who bit off his ear. He had her thrown into the bear pit, and Jaime, back with Bolton’s men, took her away.',
      it: 'La prigioniera che gli ha staccato un orecchio a morsi. La fece gettare nella fossa dell’orso, e Jaime, tornato con gli uomini di Bolton, la portò via.',
    },
  },
  vagJaime253: {
    character: 'jaime-lannister',
    type: { en: 'Captive he lost', it: 'Prigioniero perduto' },
    summary: {
      en: 'The Kingslayer, who came back with two hundred Bolton men to take Brienne. Outnumbered, Vargo asked Jaime to tell Lord Tywin that Vargo had been merciful, and Jaime promised Vargo the ransom for Jaime.',
      it: 'Lo Sterminatore di re, tornato con duecento uomini di Bolton per prendere Brienne. In inferiorità numerica, Vargo chiese a Jaime di dire a lord Tywin che Vargo era stato misericordioso, e Jaime promise a Vargo il riscatto.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, King's Landing (#1963): the stage-6 snapshots of Margaery, Mace
 * and Osmund Kettleblack, ordered as `season-6.relationships.ts` explains.
 * Facts from the Game of Thrones Wiki's season-6 episode pages and A Wiki of
 * Ice and Fire's Dance chapter 54 and epilogue.
 */
const kingsLanding6 = {
  // Margaery, the show: "The Red Woman" (51), "Book of the Stranger" (54),
  // "Blood of My Blood" (56), "The Broken Man" (57) and "The Winds of
  // Winter" (60), where she dies; the books: Cersei I (326).
  marHighSparrow51: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who visits her cell. She must confess before she may see Loras. When Margaery admits that no one is without sin, he tells her she is on the right path.',
      it: 'L’Alto Septon, che va a trovarla in cella. Prima di vedere Loras deve confessare. Quando Margaery ammette che nessuno è senza peccato, lui le dice che è sulla buona strada.',
    },
  },
  marUnella51: {
    character: 'unella',
    type: { en: 'Gaoler', it: 'Carceriera' },
    summary: {
      en: 'A septa who reads to her of sin in her cell, and moves to strike her when Margaery asks after Loras.',
      it: 'Una septa che in cella le legge passi sul peccato, e fa per colpirla quando Margaery chiede di Loras.',
    },
  },
  marLoras54: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, broken in his cell. The High Sparrow lets her see him, and Margaery tells Loras to stay strong: he is the future of House Tyrell.',
      it: 'Il fratello, distrutto nella sua cella. L’Alto Passero le permette di vederlo, e Margaery dice a Loras di resistere: è lui il futuro di Casa Tyrell.',
    },
  },
  marHighSparrow54: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who tells her how he left a life of drink and lust to serve the Faith, and lets her visit Loras.',
      it: 'L’Alto Septon, che le racconta come abbia lasciato una vita di vino e lussuria per servire la Fede, e le permette di andare da Loras.',
    },
  },
  marUnella54: {
    character: 'unella',
    type: { en: 'Gaoler', it: 'Carceriera' },
    summary: {
      en: 'The septa who guards her and reads the Book of the Stranger at her.',
      it: 'La septa che la sorveglia e le legge addosso il Libro dello Sconosciuto.',
    },
  },
  marTommen56: {
    character: 'tommen-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, the king, who visits her cell. Margaery speaks well of the High Sparrow, and stands beside Tommen on the steps of the Great Sept as he allies the Crown with the Faith.',
      it: 'Il marito, il re, che va a trovarla in cella. Margaery parla bene dell’Alto Passero e si mostra accanto a Tommen sui gradini del Grande Tempio di Baelor quando il re allea la Corona alla Fede.',
    },
  },
  marHighSparrow56: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon. He calls off her walk of atonement: by bringing the king to the Faith, Margaery has atoned.',
      it: 'L’Alto Septon. Annulla la camminata dell’espiazione di Margaery: portando il re alla Fede, Margaery ha espiato.',
    },
  },
  marOlenna56: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, who comes with the Tyrell army to free her and finds that the High Sparrow has beaten them.',
      it: 'La nonna, arrivata con l’esercito Tyrell per liberarla, che scopre di essere stata battuta dall’Alto Passero.',
    },
  },
  marOlenna57: {
    character: 'olenna-tyrell',
    type: { en: 'Grandmother', it: 'Nonna' },
    summary: {
      en: 'Her grandmother, who visits her under Septa Unella’s eye. Margaery tells Olenna to go home to Highgarden, and slips her a drawing of a rose.',
      it: 'La nonna, che va a trovarla sotto gli occhi della septa Unella. Margaery dice a Olenna di tornare ad Alto Giardino, e le passa di nascosto il disegno di una rosa.',
    },
  },
  marUnella57: {
    character: 'unella',
    type: { en: 'Septa', it: 'Septa' },
    summary: {
      en: 'The septa who sits in on her every meeting. Before Olenna, Margaery defends Unella as a true friend and teacher.',
      it: 'La septa che assiste a ogni suo incontro. Davanti a Olenna, Margaery difende Unella come una vera amica e maestra.',
    },
  },
  marHighSparrow57: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who reminds her of her duty to give the king an heir, and calls Olenna an unrepentant sinner.',
      it: 'L’Alto Septon, che le ricorda il dovere di dare un erede al re, e definisce Olenna una peccatrice impenitente.',
    },
  },
  marLoras60: {
    character: 'loras-tyrell',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who confesses at his trial and gives up his name to join the Faith. The sparrows carve the star into his brow. Both die when the Great Sept burns.',
      it: 'Il fratello, che al processo confessa e rinuncia al proprio nome per entrare nella Fede. I passeri gli incidono la stella sulla fronte. Muoiono entrambi quando il Grande Tempio di Baelor brucia.',
    },
  },
  // The High Sparrow dies in "The Winds of Winter" (60) (#2718).
  marHighSparrow60: {
    character: 'high-sparrow',
    type: { en: 'Late High Septon', it: 'Defunto Alto Septon' },
    summary: {
      en: 'The High Sparrow, then High Septon, who will not listen when Margaery warns him that Cersei’s absence is a trap. They die together when the Great Sept burns.',
      it: 'L’Alto Passero, allora Alto Septon, che non dà ascolto a Margaery quando lei lo avverte che l’assenza di Cersei è una trappola. Muoiono insieme quando il Grande Tempio di Baelor brucia.',
    },
  },
  marMace60: {
    character: 'mace-tyrell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, whom she holds back as the sparrows cut Loras’s brow. Mace dies with her in the Great Sept.',
      it: 'Il padre, che Margaery trattiene mentre i passeri incidono la fronte di Loras. Mace muore con la figlia nel Grande Tempio di Baelor.',
    },
  },
  marCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, who does not come to her trial. Margaery sees the trap too late: the Faith Militant bar the doors, and the wildfire goes up beneath the sept.',
      it: 'La madre di Tommen, che non si presenta al processo. Margaery capisce troppo tardi la trappola: il Credo Militante sbarra le porte e l’altofuoco esplode sotto il tempio.',
    },
  },
  // Tommen dies in "The Winds of Winter" (60) (#2717).
  marTommen60: {
    character: 'tommen-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband, then king, kept away from the trial. Told of Margaery’s death, Tommen steps from a window.',
      it: 'Il marito, allora re, tenuto lontano dal processo. Saputo della morte di Margaery, Tommen si getta da una finestra.',
    },
  },
  marHighSparrow326: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who will still try her, though he admits that the case against her is weak.',
      it: 'L’Alto Septon, che la processerà comunque, pur ammettendo che le accuse contro di lei sono deboli.',
    },
  },
  marCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Husband’s mother', it: 'Suocera' },
    summary: {
      en: 'Tommen’s mother, no longer regent. Cersei confesses some of her sins to the High Septon and denies bearing false witness against Margaery and her cousins. She awaits her own trial.',
      it: 'La madre di Tommen, non più reggente. Cersei confessa all’Alto Septon alcuni peccati e nega di aver testimoniato il falso contro Margaery e le cugine. Attende il proprio processo.',
    },
  },
  marMace326: {
    character: 'mace-tyrell',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father, now Hand of the King, who brought his army to King’s Landing when she was seized. Mace will not fight the king’s enemies until her case is settled.',
      it: 'Il padre, ora Primo Cavaliere del re, che ha portato il suo esercito ad Approdo del Re quando lei è stata arrestata. Mace non combatterà i nemici del re finché il caso di Margaery non sarà chiuso.',
    },
  },
  // Mace, the show: "Blood of My Blood" (56) and "The Winds of Winter" (60),
  // where he dies; the books: Cersei I (326) and the epilogue (344).
  macMargaery56: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, Tommen’s queen. Mace leads the Tyrell army to the Great Sept to spare her the walk of atonement, but she comes out beside the king and the High Sparrow.',
      it: 'La figlia, regina di Tommen. Mace guida l’esercito Tyrell al Grande Tempio di Baelor per risparmiarle la camminata dell’espiazione, ma Margaery esce accanto al re e all’Alto Passero.',
    },
  },
  // Tommen dismisses Jaime from the Kingsguard in "Blood of My Blood" (56) (#2718).
  macJaime56: {
    character: 'jaime-lannister',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Jaime, then Lord Commander, who meets Mace’s army in the streets and rides with him to the Great Sept.',
      it: 'Jaime, allora Lord Comandante, che accoglie l’esercito di Mace per le strade e cavalca con lui fino al Grande Tempio di Baelor.',
    },
  },
  macHighSparrow56: {
    character: 'high-sparrow',
    type: { en: 'High Septon', it: 'Alto Septon' },
    summary: {
      en: 'The High Septon, who wins without a fight: the king takes the side of the Faith.',
      it: 'L’Alto Septon, che vince senza combattere: il re si schiera con la Fede.',
    },
  },
  macOlenna56: {
    character: 'olenna-tyrell',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'His mother, who comes with the army and tells him that the High Sparrow has beaten them.',
      it: 'La madre, venuta con l’esercito, che gli dice che l’Alto Passero li ha battuti.',
    },
  },
  macLoras60: {
    character: 'loras-tyrell',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, who confesses at his trial and has the star carved into his brow. Mace tries to reach him, and both die when the Great Sept burns.',
      it: 'Il figlio, che al processo confessa e si fa incidere la stella sulla fronte. Mace cerca di raggiungerlo, e muoiono entrambi quando il Grande Tempio di Baelor brucia.',
    },
  },
  macMargaery60: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who holds him back from the sparrows. Both die when the Great Sept burns.',
      it: 'La figlia, che lo trattiene dal lanciarsi contro i passeri. Muoiono entrambi quando il Grande Tempio di Baelor brucia.',
    },
  },
  // The High Sparrow dies in "The Winds of Winter" (60) (#2718).
  macHighSparrow60: {
    character: 'high-sparrow',
    type: { en: 'Late High Septon', it: 'Defunto Alto Septon' },
    summary: {
      en: 'The High Sparrow, then High Septon, burned to death with the Great Sept.',
      it: 'L’Alto Passero, allora Alto Septon, morto bruciato con il Grande Tempio di Baelor.',
    },
  },
  // Cersei is crowned in "The Winds of Winter" (60) (#2718).
  macCersei60: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'Cersei, then queen mother, who does not come to her trial.',
      it: 'Cersei, allora regina madre, che non si presenta al processo.',
    },
  },
  macCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Cersei, then queen mother, who does not come to her trial.',
      it: 'Cersei, allora regina madre, che non si presenta al processo.',
    },
  },
  macMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, Tommen’s queen, awaiting her trial. Mace will not march against the king’s enemies until her case is settled.',
      it: 'La figlia, regina di Tommen, in attesa del processo. Mace non marcerà contro i nemici del re finché il caso di Margaery non sarà chiuso.',
    },
  },
  macKevan326: {
    character: 'kevan-lannister',
    type: { en: 'Lord Regent', it: 'Lord reggente' },
    summary: {
      en: 'The Lord Regent, who has Mace as his Hand.',
      it: 'Il lord reggente, che ha Mace come Primo Cavaliere.',
    },
  },
  macCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, no longer regent. She confesses some of her sins to the High Septon and awaits trial for the rest.',
      it: 'La regina madre, non più reggente. Confessa all’Alto Septon alcuni peccati e attende il processo per gli altri.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  macKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    summary: {
      en: 'Kevan, then Lord Regent, who will not spare Margaery a trial: defying the Faith, Kevan says, would drive the realm to Connington or Stannis. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che non vuole risparmiare il processo a Margaery: sfidare la Fede, dice Kevan, spingerebbe il regno verso Connington o Stannis. Quella notte Varys uccide Kevan.',
    },
  },
  macRobertStrong344: {
    character: 'robert-strong',
    type: { en: 'Cersei’s champion', it: 'Campione di Cersei' },
    summary: {
      en: 'Cersei’s champion. At the council Mace demands to know who Ser Robert is and where he comes from.',
      it: 'Il campione di Cersei. Al concilio Mace pretende di sapere chi sia ser Robert e da dove venga.',
    },
  },
  macMargaery344: {
    character: 'margaery-tyrell',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, awaiting her trial. Mace asks why Tommen cannot simply declare her innocent.',
      it: 'La figlia, in attesa del processo. Mace chiede perché Tommen non possa semplicemente dichiararla innocente.',
    },
  },
  macCersei344: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, who has chosen trial by combat. If she loses, Kevan warns, Margaery’s place as queen is in question too.',
      it: 'La regina madre, che ha scelto il processo per combattimento. Se perde, avverte Kevan, anche il posto di Margaery come regina è in discussione.',
    },
  },
  // Osmund, books only: Cersei I (326) and the epilogue (344).
  osmCersei326: {
    character: 'cersei-lannister',
    type: { en: 'Queen mother', it: 'Regina madre' },
    summary: {
      en: 'The queen mother, no longer regent, who confesses to the High Septon that she bedded Lancel and the Kettleblacks.',
      it: 'La regina madre, non più reggente, che confessa all’Alto Septon di essere andata a letto con Lancel e con i Kettleblack.',
    },
  },
  osmMargaery326: {
    character: 'margaery-tyrell',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The young queen, awaiting her trial. The High Septon admits that the case against her is weak.',
      it: 'La giovane regina, in attesa del processo. L’Alto Septon ammette che le accuse contro di lei sono deboli.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  osmKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    summary: {
      en: 'Kevan, then Lord Regent, who has the Kettleblacks still free seized for lying with the queen. If they confess they go to the Wall; if not, they face Ser Robert Strong. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che fa arrestare i Kettleblack ancora liberi per essere andati a letto con la regina. Se confessano andranno alla Barriera; altrimenti affronteranno ser Robert Strong. Quella notte Varys uccide Kevan.',
    },
  },
} satisfies Record<string, Relationship>

// Stage 6, Meereen and the Dothraki (#1968): the dragons, Yara on the show,
// and Victarion, Strong Belwas, Xaro and Quaithe in the books.
const meereen6 = {
  drgDaenerys51: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, whom Drogon carried to a hill in the Dothraki Sea. While Drogon was away, a khalasar took her.',
      it: 'La madre dei draghi, che Drogon ha portato su una collina del Mare Dothraki. Mentre Drogon era lontano, un khalasar l’ha presa.',
    },
  },
  drgRhaegal51: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green dragon, hatched in the same pyre, whom Daenerys left behind under the pyramid of Meereen.',
      it: 'Il drago verde, nato nella stessa pira, che Daenerys ha lasciato sotto la piramide di Meereen.',
    },
  },
  drgViserion51: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream dragon, hatched in the same pyre, whom Daenerys left behind under the pyramid of Meereen.',
      it: 'Il drago color crema, nato nella stessa pira, che Daenerys ha lasciato sotto la piramide di Meereen.',
    },
  },
  drgDaenerys56: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, whom Drogon found again in the Dothraki Sea. She rode him before the khalasar she now leads and asked the riders to cross the sea with her.',
      it: 'La madre dei draghi, che Drogon ha ritrovato nel Mare Dothraki. Gli è salita in groppa davanti al khalasar che ora guida e ha chiesto ai cavalieri di attraversare il mare con lei.',
    },
  },
  drgDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who rode him back to Meereen and against the masters’ fleet in the bay. Drogon burned the ships, and the masters gave up.',
      it: 'La madre dei draghi, che lo ha cavalcato fino a Meereen e contro la flotta dei padroni nella baia. Drogon ha bruciato le navi, e i padroni si sono arresi.',
    },
  },
  drgRhaegal59: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green dragon, unchained by Tyrion, who flew with Drogon against the masters’ fleet.',
      it: 'Il drago verde, liberato dalle catene da Tyrion, che ha volato con Drogon contro la flotta dei padroni.',
    },
  },
  drgViserion59: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream dragon, unchained by Tyrion, who flew with Drogon against the masters’ fleet.',
      it: 'Il drago color crema, liberato dalle catene da Tyrion, che ha volato con Drogon contro la flotta dei padroni.',
    },
  },
  drgDaenerys60: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who sails from Meereen for Westeros with her fleet, her armies and her three dragons.',
      it: 'La madre dei draghi, che salpa da Meereen per Westeros con la sua flotta, i suoi eserciti e i suoi tre draghi.',
    },
  },
  bothDaenerys52: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who left Rhaegal and Viserion chained under the pyramid when Drogon carried her out of Meereen.',
      it: 'La madre dei draghi, che ha lasciato Rhaegal e Viserion incatenati sotto la piramide quando Drogon l’ha portata via da Meereen.',
    },
  },
  bothTyrion52: {
    character: 'tyrion-lannister',
    type: { en: 'Liberator', it: 'Liberatore' },
    summary: {
      en: 'The dwarf who walked up to the chained dragons alone while the queen was gone, and took off their collars.',
      it: 'Il nano che si è avvicinato da solo ai draghi incatenati mentre la regina era lontana, e ha tolto loro i collari.',
    },
  },
  rhgViserion52: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream dragon, who was kept beside Rhaegal under the pyramid and whom Tyrion freed from his collar too.',
      it: 'Il drago color crema, che era tenuto accanto a Rhaegal sotto la piramide e che Tyrion ha liberato anche lui dal collare.',
    },
  },
  visRhaegal52: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green dragon, who was kept beside Viserion under the pyramid and whom Tyrion freed from his collar too.',
      it: 'Il drago verde, che era tenuto accanto a Viserion sotto la piramide e che Tyrion ha liberato anche lui dal collare.',
    },
  },
  bothDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who came back to Meereen on Drogon. Rhaegal and Viserion flew out from the pyramid to join them against the masters’ fleet.',
      it: 'La madre dei draghi, tornata a Meereen su Drogon. Rhaegal e Viserion sono usciti in volo dalla piramide per unirsi a loro contro la flotta dei padroni.',
    },
  },
  bothDrogon58: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black dragon, the largest of the three, who is back in Meereen with the queen on his back.',
      it: 'Il drago nero, il più grande dei tre, tornato a Meereen con la regina in groppa.',
    },
  },
  bothDrogon59: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black dragon, the largest of the three, who brought the queen back to Meereen and burned the masters’ ships.',
      it: 'Il drago nero, il più grande dei tre, che ha riportato la regina a Meereen e ha bruciato le navi dei padroni.',
    },
  },
  bothDaenerys60: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, whose fleet sails from Meereen for Westeros with her three dragons flying above it.',
      it: 'La madre dei draghi, la cui flotta salpa da Meereen per Westeros con i suoi tre draghi in volo sopra le navi.',
    },
  },
  // The books.
  drgBDaenerys283: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who had Rhaegal and Viserion chained in a pit beneath the pyramid of Meereen after a dragon killed a little girl. Drogon could not be caught, and flew north over the Dothraki Sea.',
      it: 'La madre dei draghi, che ha fatto incatenare Rhaegal e Viserion in una fossa sotto la piramide di Meereen dopo che un drago ha ucciso una bambina. Drogon non si è lasciato prendere ed è volato a nord, sul Mare Dothraki.',
    },
  },
  drgBRhaegal283: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green and bronze dragon, hatched in the same pyre, whom the queen had chained in a pit beneath the pyramid.',
      it: 'Il drago verde e bronzo, nato nella stessa pira, che la regina ha fatto incatenare in una fossa sotto la piramide.',
    },
  },
  drgBViserion283: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream and gold dragon, hatched in the same pyre, whom the queen had chained in a pit beneath the pyramid.',
      it: 'Il drago crema e oro, nato nella stessa pira, che la regina ha fatto incatenare in una fossa sotto la piramide.',
    },
  },
  drgBDaenerys324: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons. Drogon came down into the great pit of Meereen drawn by the blood, and when spearmen attacked him she climbed on his back and flew with him out of the city.',
      it: 'La madre dei draghi. Drogon è sceso nella grande fossa di Meereen attirato dal sangue, e quando i lancieri lo hanno attaccato lei gli è salita in groppa ed è volata via con lui dalla città.',
    },
  },
  drgBRhaegal340: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green and bronze dragon, hatched in the same pyre, who broke his chains in the pit beneath the pyramid and is loose over Meereen.',
      it: 'Il drago verde e bronzo, nato nella stessa pira, che ha spezzato le catene nella fossa sotto la piramide ed è libero sopra Meereen.',
    },
  },
  drgBViserion340: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream and gold dragon, hatched in the same pyre, who broke out of the pit beneath the pyramid and is loose over Meereen.',
      it: 'Il drago crema e oro, nato nella stessa pira, che è uscito dalla fossa sotto la piramide ed è libero sopra Meereen.',
    },
  },
  drgBDaenerys343: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who has stayed with Drogon at his lair in a hill of the Dothraki Sea. Sick and walking alone, she calls Drogon down, climbs on his back and shares the horse he kills, and a khal with fifty riders finds them.',
      it: 'La madre dei draghi, rimasta con Drogon nella sua tana su una collina del Mare Dothraki. Malata e sola, lo richiama a sé, gli sale in groppa e divide con lui il cavallo che ha ucciso, e un khal con cinquanta cavalieri li trova.',
    },
  },
  bothBDaenerys283: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who had Rhaegal and Viserion chained in a pit beneath the pyramid of Meereen after a dragon killed a little girl.',
      it: 'La madre dei draghi, che ha fatto incatenare Rhaegal e Viserion in una fossa sotto la piramide di Meereen dopo che un drago ha ucciso una bambina.',
    },
  },
  bothBDrogon283: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black and red dragon, hatched in the same pyre, who could not be caught and flew north over the Dothraki Sea.',
      it: 'Il drago nero e rosso, nato nella stessa pira, che non si è lasciato prendere ed è volato a nord, sul Mare Dothraki.',
    },
  },
  rhgBDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who had Rhaegal chained in a pit beneath the pyramid. She brought a Dornish prince down to see Rhaegal and Viserion.',
      it: 'La madre dei draghi, che ha fatto incatenare Rhaegal in una fossa sotto la piramide. Ha portato giù un principe dorniano a vedere Rhaegal e Viserion.',
    },
  },
  visBDaenerys322: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who had Viserion chained in a pit beneath the pyramid. She brought a Dornish prince down to see Viserion and Rhaegal.',
      it: 'La madre dei draghi, che ha fatto incatenare Viserion in una fossa sotto la piramide. Ha portato giù un principe dorniano a vedere Viserion e Rhaegal.',
    },
  },
  bothBQuentyn322: {
    character: 'quentyn-martell',
    type: { en: 'Visitor', it: 'Visitatore' },
    summary: {
      en: 'The Dornish prince whom the queen brought down into the pit to see the dragons.',
      it: 'Il principe dorniano che la regina ha portato giù nella fossa a vedere i draghi.',
    },
  },
  bothBDrogon324: {
    character: 'drogon',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The black and red dragon, hatched in the same pyre, who came down into the great pit and flew off with the queen on his back.',
      it: 'Il drago nero e rosso, nato nella stessa pira, che è sceso nella grande fossa ed è volato via con la regina in groppa.',
    },
  },
  bothBDaenerys340: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'The mother of dragons, who had Rhaegal and Viserion chained in a pit beneath the pyramid, and flew out of Meereen on Drogon.',
      it: 'La madre dei draghi, che ha fatto incatenare Rhaegal e Viserion in una fossa sotto la piramide, ed è volata via da Meereen su Drogon.',
    },
  },
  rhgBQuentyn340: {
    character: 'quentyn-martell',
    type: { en: 'Would-be tamer', it: 'Aspirante domatore' },
    summary: {
      en: 'The Dornish prince who came into the pit by night to tame the dragons. When Quentyn struck Viserion with a whip, Rhaegal set Quentyn on fire.',
      it: 'Il principe dorniano entrato di notte nella fossa per domare i draghi. Quando Quentyn ha colpito Viserion con una frusta, Rhaegal ha dato fuoco a Quentyn.',
    },
  },
  visBQuentyn340: {
    character: 'quentyn-martell',
    type: { en: 'Would-be tamer', it: 'Aspirante domatore' },
    summary: {
      en: 'The Dornish prince who came into the pit by night to tame the dragons. When Quentyn struck Viserion with a whip, Rhaegal set Quentyn on fire.',
      it: 'Il principe dorniano entrato di notte nella fossa per domare i draghi. Quando Quentyn ha colpito Viserion con una frusta, Rhaegal ha dato fuoco a Quentyn.',
    },
  },
  bothBQuentyn342: {
    character: 'quentyn-martell',
    type: { en: 'Late prince', it: 'Principe defunto' },
    summary: {
      en: 'The Dornish prince who came into the pit by night to tame the dragons. When Quentyn struck Viserion with a whip, Rhaegal burned him, and Quentyn died three days later.',
      it: 'Il principe dorniano entrato di notte nella fossa per domare i draghi. Quando Quentyn ha colpito Viserion con una frusta, Rhaegal lo ha bruciato, e Quentyn è morto tre giorni dopo.',
    },
  },

  rhgBViserion340: {
    character: 'viserion',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The cream and gold dragon, who had made a lair in the roof of the pit and broke out of it with Rhaegal.',
      it: 'Il drago crema e oro, che si era fatto una tana nella volta della fossa ed è uscito con Rhaegal.',
    },
  },
  visBRhaegal340: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green and bronze dragon, who had broken his chains in the pit and broke out of it with Viserion.',
      it: 'Il drago verde e bronzo, che aveva spezzato le catene nella fossa ed è uscito con Viserion.',
    },
  },
  // Yara on the show, from "The Broken Man" (57).
  asTheon57: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who fled the Iron Islands with her and much of the Iron Fleet when Euron was crowned. In a brothel in Volantis she told Theon to put his guilt aside because she needs him.',
      it: 'Suo fratello, fuggito con lei dalle Isole di Ferro con gran parte della Flotta di Ferro quando Euron è stato incoronato. In un bordello di Volantis lei ha detto a Theon di mettere da parte i sensi di colpa, perché ha bisogno di lui.',
    },
  },
  asEuron57: {
    character: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who admitted killing Balon and won the kingsmoot over her by promising to marry Daenerys. Yara and Theon fled the islands before Euron could kill them.',
      it: 'Suo zio, che ha ammesso di aver ucciso Balon e ha vinto contro di lei l’acclamazione di re promettendo di sposare Daenerys. Yara e Theon sono fuggiti dalle isole prima che Euron potesse ucciderli.',
    },
  },
  // Older stale cards (#2716): Balon dies in "Home" (52).
  asBalon57: {
    character: 'balon-greyjoy',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'Her father, then king, killed on a bridge at Pyke. At the kingsmoot Euron admitted the killing.',
      it: 'Suo padre, allora re, ucciso su un ponte a Pyke. All’acclamazione di re Euron ha ammesso di averlo ucciso.',
    },
  },
  asDaenerys59: {
    character: 'daenerys-targaryen',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'The dragon queen, to whom Yara brought a hundred ships in Meereen. Daenerys agreed to back Yara’s claim to the Iron Islands if the ironborn give up raiding and reaving, and the two women sealed the pact.',
      it: 'La regina dei draghi, a cui Yara ha portato cento navi a Meereen. Daenerys ha accettato di sostenere la pretesa di Yara sulle Isole di Ferro se gli uomini di ferro rinunciano a razziare, e le due donne hanno stretto il patto.',
    },
  },
  asTheon59: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who sailed with her to Meereen and told the queen that Yara should rule the Iron Islands.',
      it: 'Suo fratello, che ha navigato con lei fino a Meereen e ha detto alla regina che a governare le Isole di Ferro deve essere Yara.',
    },
  },
  // Victarion, the books.
  vicDaenerys328: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen he would wed', it: 'Regina che vuole sposare' },
    summary: {
      en: 'The dragon queen in Slaver’s Bay, whom Euron sent him to bring back as Euron’s bride. Victarion means to marry Daenerys himself, and makes for Meereen.',
      it: 'La regina dei draghi nella Baia degli Schiavisti, che Euron lo ha mandato a prendere come sposa di Euron. Victarion vuole sposare lui Daenerys, e fa rotta su Meereen.',
    },
  },
  vicMoqorro328: {
    character: 'moqorro',
    type: { en: 'Red priest', it: 'Sacerdote rosso' },
    summary: {
      en: 'A red priest pulled from the sea by one of the Iron Fleet’s ships. Moqorro healed Victarion’s festering hand with fire, and Victarion had the fleet’s maester killed.',
      it: 'Un sacerdote rosso ripescato in mare da una nave della Flotta di Ferro. Moqorro ha guarito col fuoco la mano infetta di Victarion, e Victarion ha fatto uccidere il maestro della flotta.',
    },
  },
  vicMoqorro335: {
    character: 'moqorro',
    type: { en: 'Red priest', it: 'Sacerdote rosso' },
    summary: {
      en: 'The red priest who healed Victarion’s hand with fire and sails with the Iron Fleet. Moqorro read the horn Euron gave Victarion, and says the dragons will come to the horn’s master.',
      it: 'Il sacerdote rosso che ha guarito col fuoco la mano di Victarion e naviga con la Flotta di Ferro. Moqorro ha letto il corno che Euron ha dato a Victarion, e dice che i draghi andranno dal padrone del corno.',
    },
  },
  vicEuron335: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His elder brother, the king, who sent Victarion with the Iron Fleet to bring Daenerys back as Euron’s bride and gave Victarion a dragon horn.',
      it: 'Suo fratello maggiore, il re, che ha mandato Victarion con la Flotta di Ferro a prendere Daenerys come sposa di Euron e ha dato a Victarion un corno per i draghi.',
    },
  },
  // Strong Belwas, Xaro and Quaithe, the books.
  belDaenerys324: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he has guarded since Qarth, who flew out of the great pit of Meereen on Drogon’s back.',
      it: 'La regina che protegge da Qarth, volata via dalla grande fossa di Meereen in groppa a Drogon.',
    },
  },
  belHizdahr324: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The queen’s husband, who offered her honeyed locusts in the royal box at the great pit. Belwas ate them instead and fell sick.',
      it: 'Il marito della regina, che le ha offerto locuste al miele nel palco reale della grande fossa. Le ha mangiate Belwas, che si è sentito male.',
    },
  },
  belHizdahr342: {
    character: 'hizdahr-zo-loraq',
    type: { en: 'Deposed king', it: 'Re deposto' },
    summary: {
      en: 'The queen’s husband, who offered her honeyed locusts in the royal box at the great pit. Belwas ate them and fell sick. Barristan has since shut Hizdahr in a cell.',
      it: 'Il marito della regina, che le ha offerto locuste al miele nel palco reale della grande fossa. Le ha mangiate Belwas, che si è sentito male. Poi Barristan ha chiuso Hizdahr in una cella.',
    },
  },

  xarDaenerys288: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he visited in Meereen, offering thirteen galleys if she sailed at once for Westeros. When she would not leave, Qarth sent her a bloody glove.',
      it: 'La regina che è andato a trovare a Meereen, offrendole tredici galee se salpava subito per Westeros. Quando lei ha rifiutato di partire, Qarth le ha mandato un guanto insanguinato.',
    },
  },
  quaDaenerys283: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother of dragons', it: 'Madre dei draghi' },
    summary: {
      en: 'The queen she came to find in Qarth. In Meereen Quaithe’s voice comes to the queen on her terrace at night, warning of those who are coming and telling her to trust none of them.',
      it: 'La regina che è venuta a cercare a Qarth. A Meereen la voce di Quaithe raggiunge la regina di notte sulla sua terrazza, avvertendola di quelli che stanno arrivando e dicendole di non fidarsi di nessuno di loro.',
    },
  },
  quaDaenerys324: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother of dragons', it: 'Madre dei draghi' },
    summary: {
      en: 'The queen she came to find in Qarth, whom Quaithe’s voice warned in Meereen to trust none of those coming. Daenerys has since flown out of the city on Drogon.',
      it: 'La regina che è venuta a cercare a Qarth, e che la voce di Quaithe ha avvertito a Meereen di non fidarsi di nessuno di quelli in arrivo. Poi Daenerys è volata via dalla città su Drogon.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, Winterfell and the North (#1965): the stage-6 snapshots of
 * the season-2 characters in the North group. The show: Ramsay, Wyman
 * and Brienne to "The Door" (55). The books: Ramsay, Wyman, Davos,
 * Asha, Stannis's Wall and North chapters, Big Walder and Little Walder.
 * Entries are ordered as `season-6.relationships.ts` explains. Facts
 * from the Game of Thrones Wiki's season-6 episode and character pages
 * and A Wiki of Ice and Fire's Dance chapters.
 */
const north6 = {
  // Ramsay, the show.
  raMyranda51: {
    character: 'myranda',
    type: { en: 'Late lover', it: 'Defunta amante' },
    summary: {
      en: 'His lover, dead from her fall. He tells Maester Wolkan that she was the one who did not fear him, then has her body fed to the hounds.',
      it: 'La sua amante, morta nella caduta. Ramsay dice al maestro Wolkan che lei era l’unica a non avere paura di lui, poi fa dare il corpo di lei in pasto ai cani.',
    },
  },
  raWolkan51: {
    character: 'wolkan',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The Boltons’ maester, who asks whether to bury Myranda or burn her.',
      it: 'Il maestro dei Bolton, che chiede se seppellire Myranda o bruciarla.',
    },
  },
  raRoose51: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who warns him that they need Sansa to rally the North, and that if he fails to get her back, the son Walda carries may become heir in his place.',
      it: 'Suo padre, che lo avverte che serve loro Sansa per avere il Nord dalla loro parte, e che se non la riprende il figlio che Walda porta in grembo potrebbe diventare erede al suo posto.',
    },
  },
  raSansa51: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, fled with Reek. He has sent his best men and dogs after her.',
      it: 'Sua moglie, fuggita con Reek. Ramsay le ha mandato dietro i suoi uomini migliori e i cani.',
    },
  },
  raWalda51: {
    character: 'walda-frey',
    type: { en: 'Stepmother', it: 'Matrigna' },
    summary: {
      en: 'His father’s wife, who is carrying a child.',
      it: 'La moglie di suo padre, che aspetta un figlio.',
    },
  },
  raRoose52: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who warns him to act more sensibly. When Walda gives birth to a son, Ramsay stabs Roose to death and has the maester say he was poisoned.',
      it: 'Suo padre, che lo avverte di agire con più giudizio. Quando Walda dà alla luce un figlio, Ramsay pugnala a morte Roose e fa dire al maestro che è stato avvelenato.',
    },
  },
  raWalda52: {
    character: 'walda-frey',
    type: { en: 'Stepmother', it: 'Matrigna' },
    summary: {
      en: 'His father’s widow. Ramsay feeds Walda and her newborn son to his hounds.',
      it: 'La vedova di suo padre. Ramsay dà Walda e il figlio appena nato in pasto ai suoi cani.',
    },
  },
  raWolkan52: {
    character: 'wolkan',
    type: { en: 'Maester', it: 'Maestro' },
    summary: {
      en: 'The maester who brings word of the birth and sees Ramsay kill Roose. On Ramsay’s orders he sends ravens to say that enemies poisoned Roose.',
      it: 'Il maestro che porta la notizia della nascita e vede Ramsay uccidere Roose. Per ordine di Ramsay manda i corvi ad annunciare che dei nemici hanno avvelenato Roose.',
    },
  },
  raSansa52: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, whom he would take back by storming Castle Black. Roose warns that it would turn the whole North against them.',
      it: 'Sua moglie, che Ramsay vorrebbe riprendersi assaltando Castello Nero. Roose lo avverte che metterebbe tutto il Nord contro di loro.',
    },
  },
  raSmalljon53: {
    character: 'smalljon-umber',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The lord of Last Hearth, who will not kneel to him but joins him against Jon Snow and the wildlings. As a gift the Smalljon brings Rickon and Osha, with Shaggydog’s head.',
      it: 'Il lord di Ultimo Focolare, che non si inginocchia davanti a lui ma si unisce a lui contro Jon Snow e i bruti. In dono Smalljon gli porta Rickon e Osha, con la testa di Cagnaccio.',
    },
  },
  raRickon53: {
    character: 'rickon-stark',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The youngest Stark, now in his hands. Ramsay welcomes Rickon home.',
      it: 'Il più giovane degli Stark, ora nelle sue mani. Ramsay dà a Rickon il bentornato a casa.',
    },
  },
  raHarald53: {
    character: 'harald-karstark',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The lord of Karhold, who has sworn House Karstark to the Boltons since Robb Stark beheaded his father.',
      it: 'Il lord di Karhold, che ha legato Casa Karstark ai Bolton da quando Robb Stark ha fatto decapitare suo padre.',
    },
  },
  raOsha53: {
    character: 'osha',
    type: { en: 'Prisoner', it: 'Prigioniera' },
    summary: {
      en: 'The wildling woman brought in with Rickon.',
      it: 'La bruta portata al suo cospetto insieme a Rickon.',
    },
  },
  raOsha54: {
    character: 'osha',
    type: { en: 'Wildling', it: 'Bruta' },
    summary: {
      en: 'The wildling, who disowns the Starks and climbs onto his lap, reaching for his knife. Reek has told him how she tricked Theon, and Ramsay cuts her throat.',
      it: 'La bruta, che rinnega gli Stark e gli sale in grembo, cercando di prendergli il coltello. Reek gli ha raccontato come lei abbia ingannato Theon, e Ramsay le taglia la gola.',
    },
  },
  raJon54: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Sansa’s half-brother. Ramsay writes to him that he holds Rickon, and demands Sansa back.',
      it: 'Il fratellastro di Sansa. Ramsay gli scrive di avere Rickon e pretende che Sansa gli sia restituita.',
    },
  },
  raSansa54: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who has fled to Jon. Ramsay’s letter demands her return.',
      it: 'Sua moglie, fuggita da Jon. La lettera di Ramsay ne pretende il ritorno.',
    },
  },
  raJon59: {
    character: 'jon-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Sansa’s half-brother, who meets him in battle before Winterfell. Ramsay will not fight Jon alone; once the battle is lost, Jon beats him to the ground in the courtyard.',
      it: 'Il fratellastro di Sansa, che lo affronta in battaglia davanti a Grande Inverno. Ramsay rifiuta di battersi da solo con Jon; persa la battaglia, Jon lo atterra a pugni nel cortile.',
    },
  },
  raRickon59: {
    character: 'rickon-stark',
    type: { en: 'Youngest Stark', it: 'Il più giovane degli Stark' },
    summary: {
      en: 'The boy Ramsay sends running to Jon across the field, and shoots with an arrow before Jon can reach him.',
      it: 'Il ragazzo che Ramsay manda di corsa verso Jon attraverso il campo e colpisce con una freccia prima che Jon lo raggiunga.',
    },
  },
  raSansa59: {
    character: 'sansa-stark',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'His wife, who leaves him bound in his kennels with his starving hounds.',
      it: 'Sua moglie, che lo lascia legato nei canili con i cani affamati di Ramsay.',
    },
  },
  raSmalljon59: {
    character: 'smalljon-umber',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Lord Umber, who leads the spearmen that close round Jon’s army, and is killed in the battle.',
      it: 'Lord Umber, che guida i lancieri che accerchiano l’esercito di Jon, e muore in battaglia.',
    },
  },
  raHarald59: {
    character: 'harald-karstark',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Lord Karstark, who leads the Bolton horse in the charge. Ramsay has his archers loose into the press, on his own men as well.',
      it: 'Lord Karstark, che guida la carica della cavalleria dei Bolton. Ramsay fa tirare i suoi arcieri nella mischia, anche sui propri uomini.',
    },
  },
  // Wyman, the show.
  wmJon60: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, who has avenged the Red Wedding. Wyman admits he was wrong to ignore Jon’s summons, then draws his sword and kneels to the White Wolf.',
      it: 'Jon, che ha vendicato le Nozze Rosse. Wyman ammette di aver sbagliato a ignorare la chiamata di Jon, poi sguaina la spada e si inginocchia davanti al Lupo Bianco.',
    },
  },
  wmJon68: {
    character: 'jon-snow',
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    summary: {
      en: 'Jon, who has avenged the Red Wedding. Wyman admits he was wrong to ignore Jon’s summons, then draws his sword and kneels to the White Wolf.',
      it: 'Jon, che ha vendicato le Nozze Rosse. Wyman ammette di aver sbagliato a ignorare la chiamata di Jon, poi sguaina la spada e si inginocchia davanti al Lupo Bianco.',
    },
  },
  wmLyanna60: {
    character: 'lyanna-mormont',
    type: { en: 'Accuser', it: 'Accusatrice' },
    summary: {
      en: 'The young lady of Bear Island, who shames him for ignoring the Starks’ summons though his son was murdered at the Red Wedding.',
      it: 'La giovane lady dell’Isola dell’Orso, che lo svergogna per aver ignorato la chiamata degli Stark anche se il figlio di Wyman è stato assassinato alle Nozze Rosse.',
    },
  },
  wmLyanna70: {
    character: 'lyanna-mormont',
    type: { en: 'Accuser', it: 'Accusatrice' },
    summary: {
      en: 'Lyanna Mormont, then the young lady of Bear Island. She shames Wyman for ignoring the Starks’ summons though his son was murdered at the Red Wedding.',
      it: 'Lyanna Mormont, allora giovane lady dell’Isola dell’Orso. Svergogna Wyman per aver ignorato la chiamata degli Stark anche se il figlio di Wyman è stato assassinato alle Nozze Rosse.',
    },
  },
  wmRobb60: {
    character: 'robb-stark',
    type: { en: 'Young Wolf', it: 'Giovane Lupo' },
    summary: {
      en: 'The Young Wolf, for whom Wyman’s son died at the Red Wedding.',
      it: 'Il Giovane Lupo, per il quale il figlio di Wyman è morto alle Nozze Rosse.',
    },
  },
  // Brienne, the show.
  brSansa51: {
    character: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    summary: {
      en: 'Catelyn’s daughter, whom she saves from the Bolton hunters. Brienne pledges her service, and Sansa accepts it.',
      it: 'La figlia di Catelyn, che Brienne salva dai cacciatori dei Bolton. Brienne le offre i suoi servigi, e Sansa li accetta.',
    },
  },
  brTheon51: {
    character: 'theon-greyjoy',
    type: { en: 'Sansa’s rescuer', it: 'Salvatore di Sansa' },
    summary: {
      en: 'Theon, who fled Winterfell with Sansa and killed a hunter who had Podrick down.',
      it: 'Theon, fuggito da Grande Inverno con Sansa. Theon ha ucciso un cacciatore che aveva atterrato Podrick.',
    },
  },
  brPodrick51: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, who kills one of the hunters with what she has taught him.',
      it: 'Il suo scudiero, che uccide uno dei cacciatori con ciò che Brienne gli ha insegnato.',
    },
  },
  brRamsay51: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Sansa’s husband, whose men hunt her. Brienne kills most of them.',
      it: 'Il marito di Sansa, i cui uomini danno la caccia a Sansa. Brienne ne uccide la maggior parte.',
    },
  },
  brMelisandre54: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, at Castle Black. Brienne warns her that Renly’s death is neither forgiven nor forgotten.',
      it: 'La sacerdotessa rossa, a Castello Nero. Brienne la avverte che la morte di Renly non è perdonata né dimenticata.',
    },
  },
  brDavos54: {
    character: 'davos-seaworth',
    type: { en: 'Stannis’s former Hand', it: 'Ex Primo Cavaliere di Stannis' },
    summary: {
      en: 'Stannis’s former Hand, at Castle Black. Brienne tells Davos that she executed Stannis.',
      it: 'L’ex Primo Cavaliere di Stannis, a Castello Nero. Brienne dice a Davos di aver giustiziato Stannis.',
    },
  },
  brStannis54: {
    character: 'stannis-baratheon',
    type: { en: 'Renly’s killer', it: 'Assassino di Renly' },
    summary: {
      en: 'The king who admitted to her that he killed Renly by blood magic. Brienne executed him.',
      it: 'Il re che le ha ammesso di aver ucciso Renly con la magia del sangue. Brienne lo ha giustiziato.',
    },
  },
  brJon54: {
    character: 'jon-snow',
    type: { en: 'Sansa’s half-brother', it: 'Fratellastro di Sansa' },
    summary: {
      en: 'Sansa’s half-brother, whom she brings Sansa to at Castle Black.',
      it: 'Il fratellastro di Sansa, da cui Brienne porta Sansa a Castello Nero.',
    },
  },
  brSansa55: {
    character: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    summary: {
      en: 'The lady she serves, who sends Brienne and Podrick to Riverrun to win the Blackfish’s help.',
      it: 'La lady che Brienne serve. Sansa manda Brienne e Podrick a Delta delle Acque per ottenere l’aiuto del Pesce Nero.',
    },
  },
  brPetyr55: {
    character: 'petyr-baelish',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Littlefinger, whom Sansa meets at Mole’s Town with Brienne beside her. Sansa refuses his help.',
      it: 'Ditocorto, che Sansa incontra alla Città della Talpa con Brienne al suo fianco. Sansa rifiuta l’aiuto di Petyr.',
    },
  },
  brBrynden55: {
    character: 'brynden-tully',
    type: { en: 'Blackfish', it: 'Pesce Nero' },
    summary: {
      en: 'Sansa’s great-uncle, who took back Riverrun. Sansa sends Brienne to ask for his help.',
      it: 'Il prozio di Sansa, che ha ripreso Delta delle Acque. Sansa manda Brienne a chiedergli aiuto.',
    },
  },
  // Ramsay, the books.
  raTheon272: {
    character: 'theon-greyjoy',
    type: { en: 'Betrayed ally', it: 'Alleato tradito' },
    summary: {
      en: 'The ironborn who took Winterfell and lost it to him. At Winterfell Ramsay lifted his helm, told Theon he was Ramsay Snow, and punched him to the ground.',
      it: 'L’uomo di ferro che ha preso Grande Inverno e l’ha perso per mano di Ramsay. A Grande Inverno Ramsay si è tolto l’elmo, ha detto a Theon di essere Ramsay Snow e lo ha steso con un pugno.',
    },
  },
  raRoose272: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, named Warden of the North. In King’s Landing the crown legitimises Ramsay, and a girl the court presents as Arya Stark is sent to the Dreadfort for Ramsay.',
      it: 'Suo padre, nominato Protettore del Nord. Ad Approdo del Re la corona legittima Ramsay, e una ragazza che la corte presenta come Arya Stark viene mandata a Forte Terrore per Ramsay.',
    },
  },
  raTommen272: {
    character: 'tommen-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The boy king, who signs the papers that legitimise Ramsay.',
      it: 'Il re bambino, che firma i documenti con cui Ramsay viene legittimato.',
    },
  },
  raRodrik272: {
    character: 'rodrik-cassel',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The northern knight who took the Dreadfort men for allies, until they turned on his army. Ramsay handed Theon his corpse.',
      it: 'Il cavaliere del Nord che ha scambiato gli uomini di Forte Terrore per alleati, finché non si sono voltati contro il suo esercito. Ramsay ha consegnato a Theon il cadavere di Rodrik.',
    },
  },
  raTheon284: {
    character: 'theon-greyjoy',
    type: { en: 'Reek', it: 'Reek' },
    summary: {
      en: 'Reek, brought up from the dungeons. Ramsay mocks him before his guests, then promises him a bath: Ramsay rides to war, and needs Reek to bring home his bride.',
      it: 'Reek, portato su dalle segrete. Ramsay lo deride davanti ai suoi ospiti, poi gli promette un bagno: parte per la guerra e ha bisogno di Reek per portare a casa la sua sposa.',
    },
  },
  raArnolf284: {
    character: 'arnolf-karstark',
    type: { en: 'Guest', it: 'Ospite' },
    summary: {
      en: 'The castellan of Karhold, a guest at the Dreadfort, who knows Reek for Stark’s former ward.',
      it: 'Il castellano di Karhold, ospite a Forte Terrore, che riconosce in Reek l’ex pupillo di Stark.',
    },
  },
  raBigWalder284: {
    character: 'big-walder-frey',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'A Frey boy in his service, who fetches Reek from his cell.',
      it: 'Un ragazzo Frey al suo servizio, che va a prendere Reek in cella.',
    },
  },
  raLittleWalder284: {
    character: 'little-walder-frey',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'The other Frey boy in his service, Big Walder’s cousin.',
      it: 'L’altro ragazzo Frey al suo servizio, cugino di Grande Walder.',
    },
  },
  raTheon292: {
    character: 'theon-greyjoy',
    type: { en: 'Reek', it: 'Reek' },
    summary: {
      en: 'Reek, whom he sends to Moat Cailin to talk the ironborn into yielding. Pleased, Ramsay rewards him with a place among his dogs.',
      it: 'Reek, che Ramsay manda a Moat Cailin a convincere gli uomini di ferro alla resa. Soddisfatto, Ramsay lo ricompensa con un posto tra i suoi cani.',
    },
  },
  raRoose292: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who joins him at Moat Cailin with a host of Freys and Ramsay’s bride.',
      it: 'Suo padre, che lo raggiunge a Moat Cailin con un esercito di Frey e la sposa di Ramsay.',
    },
  },
  raJeyne292: {
    character: 'jeyne-poole',
    type: { en: 'Bride', it: 'Sposa' },
    summary: {
      en: 'The girl brought north for him as Arya Stark.',
      it: 'La ragazza portata al nord per lui come Arya Stark.',
    },
  },
  raRoose304: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, who rebukes him for his reckless cruelty and for speaking of the sack of Winterfell. Roose has the wedding held at Winterfell instead, to draw Stannis there.',
      it: 'Suo padre, che lo rimprovera per la sua crudeltà sconsiderata e perché parla del sacco di Grande Inverno. Roose sposta le nozze a Grande Inverno, per attirarvi Stannis.',
    },
  },
  raBarbrey304: {
    character: 'barbrey-dustin',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The lady of Barrowton, who hates him. She holds him responsible for Domeric’s death, Roose says.',
      it: 'La lady di Città delle Tombe, che lo odia. Lo ritiene responsabile della morte di Domeric, dice Roose.',
    },
  },
  raTheon304: {
    character: 'theon-greyjoy',
    type: { en: 'Reek', it: 'Reek' },
    summary: {
      en: 'Reek, who cannot catch the severed head he throws him. When Roose takes Reek away, Ramsay tells him to report everything.',
      it: 'Reek, che non riesce a prendere la testa mozzata che Ramsay gli lancia. Quando Roose porta via Reek, Ramsay gli dice di riferirgli tutto.',
    },
  },
  raWalda304: {
    character: 'walda-frey',
    type: { en: 'Stepmother', it: 'Matrigna' },
    summary: {
      en: 'His father’s new wife. Roose expects Ramsay to kill any sons she bears him.',
      it: 'La nuova moglie di suo padre. Roose si aspetta che Ramsay uccida qualunque figlio di Roose lei metta al mondo.',
    },
  },
  raArnolf304: {
    character: 'arnolf-karstark',
    type: { en: 'Secret ally', it: 'Alleato segreto' },
    summary: {
      en: 'The castellan of Karhold, who has baited Stannis toward the Dreadfort and means to turn on him at Winterfell.',
      it: 'Il castellano di Karhold, che ha attirato Stannis verso Forte Terrore e intende tradirlo a Grande Inverno.',
    },
  },
  raJeyne309: {
    character: 'jeyne-poole',
    type: { en: 'Wife', it: 'Moglie' },
    summary: {
      en: 'The girl passed off as Arya Stark, whom he weds in Winterfell’s godswood. In his chambers he makes Reek cut her clothes off with a knife.',
      it: 'La ragazza fatta passare per Arya Stark, che Ramsay sposa nel parco degli dei di Grande Inverno. Nelle sue stanze fa tagliare a Reek i vestiti di lei con un coltello.',
    },
  },
  raTheon309: {
    character: 'theon-greyjoy',
    type: { en: 'Reek', it: 'Reek' },
    summary: {
      en: 'Reek, who gives the bride away in the godswood.',
      it: 'Reek, che consegna la sposa nel parco degli dei.',
    },
  },
  raRoose323: {
    character: 'roose-bolton',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'His father, with whom he ends the fight in the hall over Little Walder’s death.',
      it: 'Suo padre, con cui Ramsay mette fine alla rissa nella sala per la morte di Piccolo Walder.',
    },
  },
  raLittleWalder323: {
    character: 'little-walder-frey',
    type: { en: 'Dead squire', it: 'Scudiero morto' },
    summary: {
      en: 'His squire, found dead in the snow.',
      it: 'Il suo scudiero, trovato morto nella neve.',
    },
  },
  raWyman323: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'Lord Manderly, wounded by Hosteen Frey in the fight.',
      it: 'Lord Manderly, ferito da Hosteen Frey nella rissa.',
    },
  },
  // Big Walder, the books.
  bwLittleWalder272: {
    character: 'little-walder-frey',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, once a fellow ward at Winterfell, where they jousted together at the quintains.',
      it: 'Suo cugino, un tempo compagno di pupillato a Grande Inverno, dove si esercitavano insieme alla giostra contro i bersagli.',
    },
  },
  bwBran272: {
    character: 'bran-stark',
    type: { en: 'Robb’s brother', it: 'Fratello di Robb' },
    summary: {
      en: 'The boy who held Winterfell for Robb while the Freys were wards there, until Theon Greyjoy took the castle.',
      it: 'Il ragazzo che reggeva Grande Inverno per Robb quando i Frey vi erano pupilli, finché Theon Greyjoy non ha preso il castello.',
    },
  },
  bwRickon272: {
    character: 'rickon-stark',
    type: { en: 'Former playmate', it: 'Ex compagno di giochi' },
    summary: {
      en: 'The youngest Stark, who took to the wards at Winterfell after Shaggydog bit Little Walder.',
      it: 'Il più giovane degli Stark, che a Grande Inverno si era affezionato ai pupilli dopo che Cagnaccio aveva morso Piccolo Walder.',
    },
  },
  bwWalder272: {
    character: 'walder-frey',
    type: { en: 'Grandfather', it: 'Nonno' },
    summary: {
      en: 'Lord Walder Frey of the Twins, whose name he shares with a crowd of cousins.',
      it: 'Lord Walder Frey dei Gemelli, di cui Grande Walder porta il nome insieme a una folla di cugini.',
    },
  },
  bwTheon284: {
    character: 'theon-greyjoy',
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
    summary: {
      en: 'Reek, whom he and his cousin fetch from the cells.',
      it: 'Reek, che lui e suo cugino vanno a prendere nelle celle.',
    },
  },
  bwRamsay284: {
    character: 'ramsay-snow',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'Lord Ramsay, whom he and his cousin serve as squires.',
      it: 'Lord Ramsay, che lui e suo cugino servono come scudieri.',
    },
  },
  bwTheon304: {
    character: 'theon-greyjoy',
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
    summary: {
      en: 'Reek, whom he follows to the stables. Big Walder tells him the severed head was an old man’s, one who called Ramsay Lord Snow.',
      it: 'Reek, che Grande Walder segue alle stalle. Grande Walder gli dice che la testa mozzata era di un vecchio, uno che chiamava Ramsay lord Snow.',
    },
  },
  bwLittleWalder323: {
    character: 'little-walder-frey',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, found dead in the snow. Big Walder says Little Walder had gone out to collect silver he was owed.',
      it: 'Suo cugino, trovato morto nella neve. Grande Walder dice che Piccolo Walder era uscito a riscuotere dell’argento che gli spettava.',
    },
  },
  bwWyman323: {
    character: 'wyman-manderly',
    type: { en: 'Accused', it: 'Accusato' },
    summary: {
      en: 'Lord Manderly, whose men Big Walder blames for his cousin’s death.',
      it: 'Lord Manderly, i cui uomini Grande Walder accusa della morte di Piccolo Walder.',
    },
  },
  bwRamsay323: {
    character: 'ramsay-snow',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'Lord Ramsay, whom he serves as a squire. His cousin Little Walder served with him until he was found dead.',
      it: 'Lord Ramsay, che Grande Walder serve come scudiero. Suo cugino Piccolo Walder lo serviva con lui finché non è stato trovato morto.',
    },
  },
  // Little Walder, the books.
  lwBigWalder272: {
    character: 'big-walder-frey',
    type: { en: 'Cousin', it: 'Cugino' },
    summary: {
      en: 'His cousin, fifty-two days older and half a foot shorter, with whom he jousted at the quintains at Winterfell.',
      it: 'Suo cugino, più vecchio di cinquantadue giorni e più basso di mezzo piede, con cui Piccolo Walder si esercitava alla giostra contro i bersagli a Grande Inverno.',
    },
  },
  lwBran272: {
    character: 'bran-stark',
    type: { en: 'Robb’s brother', it: 'Fratello di Robb' },
    summary: {
      en: 'The boy who held Winterfell, until Theon Greyjoy took the castle. Bran once threatened to set Summer on him.',
      it: 'Il ragazzo che reggeva Grande Inverno, finché Theon Greyjoy non ha preso il castello. Una volta Bran ha minacciato di sguinzagliargli contro Estate.',
    },
  },
  lwHodor272: {
    character: 'hodor',
    type: { en: 'Servant he mocked', it: 'Servo che derideva' },
    summary: {
      en: 'Bran’s carrier, whom he mocked at Winterfell as an ugly horse.',
      it: 'Il servo che portava Bran, e che Piccolo Walder a Grande Inverno derideva come un brutto cavallo.',
    },
  },
  lwShaggydog272: {
    character: 'shaggydog',
    type: { en: 'Wolf that bit him', it: 'Lupo che l’ha morso' },
    summary: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick.',
      it: 'Il metalupo nero di Rickon, che ha morso Piccolo Walder dopo che lui aveva colpito Rickon con un bastone.',
    },
  },
  lwTheon284: {
    character: 'theon-greyjoy',
    type: { en: 'Ramsay’s servant', it: 'Servo di Ramsay' },
    summary: {
      en: 'Reek, the cowering prisoner he and Big Walder bring before Ramsay.',
      it: 'Reek, il prigioniero tremante che lui e Grande Walder portano davanti a Ramsay.',
    },
  },
  lwRamsay284: {
    character: 'ramsay-snow',
    type: { en: 'Lord he serves', it: 'Signore che serve' },
    summary: {
      en: 'Lord Ramsay, whom he and Big Walder serve as squires.',
      it: 'Lord Ramsay, che lui e Grande Walder servono come scudieri.',
    },
  },
  // Wyman, the books.
  wmRodrik272: {
    character: 'rodrik-cassel',
    type: { en: 'Former castellan', it: 'Ex castellano' },
    summary: {
      en: 'Winterfell’s former castellan, who could not stop the fighting between Manderly and Bolton men in the Hornwood. Rodrik was killed when the Dreadfort men turned on his army outside Winterfell.',
      it: 'L’ex castellano di Grande Inverno, che non è riuscito a fermare gli scontri tra uomini dei Manderly e dei Bolton nelle terre degli Hornwood. Rodrik è stato ucciso quando gli uomini di Forte Terrore si sono voltati contro il suo esercito fuori da Grande Inverno.',
    },
  },
  wmDonella272: {
    character: 'donella-hornwood',
    type: { en: 'Cousin', it: 'Cugina' },
    summary: {
      en: 'His widowed cousin, whose castle he took to keep it safe. She was forced to wed Roose Bolton’s bastard, and then murdered.',
      it: 'Sua cugina rimasta vedova, di cui Wyman ha preso il castello per proteggerlo. È stata costretta a sposare il bastardo di Roose Bolton, e poi uccisa.',
    },
  },
  wmDavos291: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'Stannis’s Hand, who asks him to side with Stannis. Before the Freys, Wyman calls for Davos’s head and has him dragged off to a cell.',
      it: 'Il Primo Cavaliere di Stannis, che gli chiede di schierarsi con Stannis. Davanti ai Frey, Wyman chiede la testa di Davos e lo fa trascinare in una cella.',
    },
  },
  wmWendel291: {
    character: 'wendel-manderly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, killed at the Twins. The Freys bring his bones home and claim that Robb, turned wolf, killed him.',
      it: 'Suo figlio, ucciso alle Torri Gemelle. I Frey riportano a casa le sue ossa e sostengono che sia stato Robb, trasformato in lupo, a ucciderlo.',
    },
  },
  wmRobb291: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Defunto re' },
    summary: {
      en: 'The late young king whose name the Freys blacken at Wyman’s court.',
      it: 'Il defunto giovane re di cui i Frey infangano il nome alla corte di Wyman.',
    },
  },
  wmDavos301: {
    character: 'davos-seaworth',
    type: { en: 'Envoy', it: 'Inviato' },
    summary: {
      en: 'Stannis’s Hand, whom he has kept alive, putting another man’s head on the gate in his place. Wyman will pledge his lands to Stannis if Davos brings home Rickon Stark.',
      it: 'Il Primo Cavaliere di Stannis, che Wyman ha tenuto in vita mettendo sulla porta la testa di un altro uomo al suo posto. Wyman giurerà le proprie terre a Stannis se Davos riporterà a casa Rickon Stark.',
    },
  },
  wmRickon301: {
    character: 'rickon-stark',
    type: { en: 'True liege', it: 'Vero signore' },
    summary: {
      en: 'Eddard Stark’s youngest son, alive, and his true liege.',
      it: 'Il figlio più giovane di Eddard Stark, vivo, e suo vero signore.',
    },
  },
  wmWex301: {
    character: 'wex-pyke',
    type: { en: 'Witness', it: 'Testimone' },
    summary: {
      en: 'Theon’s mute squire, who lived through the sack of Winterfell and shows on a map where Rickon went.',
      it: 'Lo scudiero muto di Theon, sopravvissuto al sacco di Grande Inverno, che indica su una mappa dove è andato Rickon.',
    },
  },
  wmRobett301: {
    character: 'robett-glover',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Robett Glover, who brings Davos to him in secret.',
      it: 'Robett Glover, che gli porta Davos in segreto.',
    },
  },
  wmWylla301: {
    character: 'wylla-manderly',
    type: { en: 'Granddaughter', it: 'Nipote' },
    summary: {
      en: 'His granddaughter, who spoke up for Davos and for the Starks before his court. He praises her courage to Davos.',
      it: 'Sua nipote, che davanti alla corte di Wyman ha preso le parti di Davos e degli Stark. Lui ne loda il coraggio davanti a Davos.',
    },
  },
  wmLittleWalder323: {
    character: 'little-walder-frey',
    type: { en: 'Dead Frey', it: 'Frey morto' },
    summary: {
      en: 'The Frey boy found dead at Winterfell, whom Wyman mocks before the hall along with all his house.',
      it: 'Il ragazzo Frey trovato morto a Grande Inverno, che Wyman deride davanti alla sala insieme a tutta la sua casata.',
    },
  },
  wmRoose323: {
    character: 'roose-bolton',
    type: { en: 'Warden of the North', it: 'Protettore del Nord' },
    summary: {
      en: 'Lord Bolton, who with Ramsay ends the fight in which Hosteen Frey wounds Wyman.',
      it: 'Lord Bolton, che con Ramsay mette fine alla rissa in cui Hosteen Frey ferisce Wyman.',
    },
  },
  // Davos, the books.
  dvStannis272: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His king, who would have beheaded him for sending Edric away, until Davos read him the letter from the Night’s Watch.',
      it: 'Il suo re, che voleva decapitarlo per aver fatto partire Edric, finché Davos non gli ha letto la lettera dei Guardiani della notte.',
    },
  },
  dvEdric272: {
    character: 'edric-storm',
    type: { en: 'Boy he saved', it: 'Ragazzo che ha salvato' },
    summary: {
      en: 'The boy he smuggled off Dragonstone by night on one of Salladhor’s ships, before Melisandre could burn him.',
      it: 'Il ragazzo che Davos di notte ha fatto partire da Roccia del Drago su una delle navi di Salladhor, prima che Melisandre potesse bruciarlo.',
    },
  },
  dvMelisandre272: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, who had not seen in her flames that Edric would be gone.',
      it: 'La sacerdotessa rossa, che nelle sue fiamme non aveva visto che Edric sarebbe partito.',
    },
  },
  dvSalladhor272: {
    character: 'salladhor-saan',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The pirate whose ship carried Edric away.',
      it: 'Il pirata sulla cui nave Edric è stato portato via.',
    },
  },
  dvJoffrey272: {
    character: 'joffrey-baratheon',
    type: { en: 'Late king', it: 'Defunto re' },
    summary: {
      en: 'The late boy king. Davos brought Stannis word of Joffrey’s death.',
      it: 'Il defunto re ragazzo. Davos ha portato a Stannis la notizia della morte di Joffrey.',
    },
  },
  dvStannis281: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His king, for whom he seeks Lord Manderly’s support. Salladhor Saan has given up Stannis’s cause.',
      it: 'Il suo re, per il quale Davos cerca l’appoggio di lord Manderly. Salladhor Saan ha abbandonato la causa di Stannis.',
    },
  },
  dvSalladhor281: {
    character: 'salladhor-saan',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'His old friend, who has left him on the Three Sisters and sailed south, tired of Stannis’s broken promises.',
      it: 'Il suo vecchio amico, che lo ha lasciato sulle Tre Sorelle ed è salpato verso sud, stanco delle promesse non mantenute di Stannis.',
    },
  },
  dvWyman281: {
    character: 'wyman-manderly',
    type: { en: 'Lord he seeks', it: 'Lord che cerca' },
    summary: {
      en: 'The lord of White Harbor, who has sworn to King Tommen, Lord Borrell tells him.',
      it: 'Il lord di Porto Bianco, che ha giurato fedeltà a re Tommen, come lord Borrell dice a Davos.',
    },
  },
  dvWyman287: {
    character: 'wyman-manderly',
    type: { en: 'Lord he seeks', it: 'Lord che cerca' },
    summary: {
      en: 'Lord Manderly, whom Davos hopes to win for Stannis until he sees King Tommen’s warship in the harbour. The Freys have brought the bones of Wyman’s son.',
      it: 'Lord Manderly, che Davos spera di conquistare a Stannis finché non vede nel porto la nave da guerra di re Tommen. I Frey hanno riportato le ossa del figlio di Wyman.',
    },
  },
  dvWyman291: {
    character: 'wyman-manderly',
    type: { en: 'Judge', it: 'Giudice' },
    summary: {
      en: 'Lord Manderly, who hears him out, then before the Freys calls for his head and has him dragged off to a cell.',
      it: 'Lord Manderly, che ascolta Davos, poi davanti ai Frey ne chiede la testa e lo fa trascinare in una cella.',
    },
  },
  dvRobb291: {
    character: 'robb-stark',
    type: { en: 'Late king', it: 'Defunto re' },
    summary: {
      en: 'The late young king the Freys slander at court: they say he turned into a wolf at the wedding. Davos doubts them.',
      it: 'Il defunto giovane re che i Frey calunniano a corte: dicono che si sia trasformato in lupo alle nozze. Davos dubita di loro.',
    },
  },
  dvWyman301: {
    character: 'wyman-manderly',
    type: { en: 'Secret ally', it: 'Alleato segreto' },
    summary: {
      en: 'Lord Manderly, who had another man beheaded in Davos’s place. He will give Stannis his lands if Davos brings back Rickon Stark.',
      it: 'Lord Manderly, che ha fatto decapitare un altro uomo al posto di Davos. Wyman giurerà le proprie terre a Stannis se Davos riporterà Rickon Stark.',
    },
  },
  dvRobett301: {
    character: 'robett-glover',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'Robett Glover, who leads him from his cell to Lord Wyman and tells him that Theon is being flayed by the Boltons.',
      it: 'Robett Glover, che conduce Davos dalla cella da lord Wyman e gli racconta che i Bolton stanno scuoiando Theon.',
    },
  },
  dvRickon301: {
    character: 'rickon-stark',
    type: { en: 'Boy he must find', it: 'Ragazzo da trovare' },
    summary: {
      en: 'Eddard Stark’s youngest son, whom Lord Wyman sends Davos to smuggle home.',
      it: 'Il figlio più giovane di Eddard Stark, che lord Wyman manda Davos a riportare a casa di nascosto.',
    },
  },
  dvWex301: {
    character: 'wex-pyke',
    type: { en: 'Witness', it: 'Testimone' },
    summary: {
      en: 'Theon’s mute squire, who throws a dagger at the map to show where Rickon went.',
      it: 'Lo scudiero muto di Theon, che lancia un pugnale sulla mappa per mostrare dove è andato Rickon.',
    },
  },
  // Asha, the books.
  agBalon272: {
    character: 'balon-greyjoy',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'Her father, the late king, who wanted her to follow him. After Balon’s death she claimed his throne at the kingsmoot.',
      it: 'Il padre, il defunto re, che la voleva come erede. Dopo la morte di Balon lei ne ha reclamato il trono all’acclamazione di re.',
    },
  },
  agEuron272: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'Her uncle, whom the captains made king at the kingsmoot over her claim. Asha has fled the Iron Islands with those loyal to her.',
      it: 'Lo zio, che all’acclamazione di re i capitani hanno preferito alla pretesa di lei. Asha è fuggita dalle Isole di Ferro con chi le è rimasto fedele.',
    },
  },
  agVictarion272: {
    character: 'victarion-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a claimant at the kingsmoot with Aeron’s blessing, whom the captains passed over for Euron.',
      it: 'Lo zio, pretendente all’acclamazione di re con la benedizione di Aeron, che i capitani hanno scartato per Euron.',
    },
  },
  agAeron272: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, a priest, who led the kingsmoot.',
      it: 'Lo zio, un sacerdote, che ha guidato l’acclamazione di re.',
    },
  },
  agRamsay298: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Roose Bolton’s bastard, who has taken Moat Cailin. His letter, written in ironborn blood, comes with a strip of Theon’s skin.',
      it: 'Il bastardo di Roose Bolton, che ha preso Moat Cailin. La sua lettera, scritta con il sangue degli uomini di ferro, arriva con un lembo della pelle di Theon.',
    },
  },
  agTheon298: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother. A strip of his skin comes with Ramsay’s letter.',
      it: 'Suo fratello. Un lembo della pelle di Theon arriva con la lettera di Ramsay.',
    },
  },
  agStannis298: {
    character: 'stannis-baratheon',
    type: { en: 'Claimant', it: 'Pretendente' },
    summary: {
      en: 'The king who has written to her demanding homage.',
      it: 'Il re che le ha scritto per chiederle omaggio.',
    },
  },
  agEuron298: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'Her uncle, the king, who has married her off in her absence, so she cannot go home without bowing to the husband he chose.',
      it: 'Suo zio, il re, che l’ha data in sposa in assenza di lei: Asha non può tornare a casa senza piegarsi al marito che Euron ha scelto.',
    },
  },
  agStannis314: {
    character: 'stannis-baratheon',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The king whose host took Deepwood Motte and who keeps her in chains on his march to Winterfell. Speaking of his brother Robert only angers him.',
      it: 'Il re il cui esercito ha preso Deepwood Motte e che la tiene in catene durante la marcia su Grande Inverno. Se Asha gli nomina il fratello Robert, Stannis si arrabbia soltanto.',
    },
  },
  agTheon334: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, brought to Stannis’s camp from Winterfell and so aged that she does not know him until he says who he is.',
      it: 'Suo fratello, portato al campo di Stannis da Grande Inverno e così invecchiato che lei non lo riconosce finché lui non dice chi è.',
    },
  },
  agStannis334: {
    character: 'stannis-baratheon',
    type: { en: 'Captor', it: 'Carceriere' },
    summary: {
      en: 'The king, snowbound at the crofters’ village, who lets his queen’s men burn four men caught eating the dead.',
      it: 'Il re, bloccato dalla neve nel villaggio di contadini, che lascia che gli uomini della regina brucino quattro uomini sorpresi a mangiare i morti.',
    },
  },
  agArnolf334: {
    character: 'arnolf-karstark',
    type: { en: 'Karstark', it: 'Karstark' },
    summary: {
      en: 'The castellan of Karhold, whose men have joined Stannis’s host.',
      it: 'Il castellano di Karhold, i cui uomini si sono uniti all’esercito di Stannis.',
    },
  },
  agJeyne334: {
    character: 'jeyne-poole',
    type: { en: 'Girl with Theon', it: 'Ragazza con Theon' },
    summary: {
      en: 'The girl who comes with Theon, her nose black with frostbite.',
      it: 'La ragazza che arriva con Theon, il naso nero per il congelamento.',
    },
  },
  // Stannis, the books.
  stMelisandre272: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who asked again for Edric. She had not seen in her flames that the boy was gone.',
      it: 'La sacerdotessa rossa, che ha chiesto di nuovo Edric. Nelle sue fiamme non aveva visto che il ragazzo era partito.',
    },
  },
  stJon272: {
    character: 'jon-snow',
    type: { en: 'Eddard Stark’s son', it: 'Figlio di Eddard Stark' },
    summary: {
      en: 'Eddard Stark’s bastard, to whom Stannis offered legitimacy and Winterfell. Jon was chosen Lord Commander of the Night’s Watch instead.',
      it: 'Il bastardo di Eddard Stark, a cui Stannis aveva offerto la legittimazione e Grande Inverno. Jon è stato invece scelto come Lord Comandante dei Guardiani della notte.',
    },
  },
  stJanos272: {
    character: 'janos-slynt',
    type: { en: 'Flatterer', it: 'Adulatore' },
    summary: {
      en: 'A brother of the Watch, whose fawning Stannis sees through: he knew Janos in King’s Landing as a taker of bribes.',
      it: 'Un confratello dei Guardiani della notte, le cui lusinghe non ingannano Stannis: ad Approdo del Re Stannis lo conosceva come uno che accettava tangenti.',
    },
  },
  stSam272: {
    character: 'samwell-tarly',
    type: { en: 'Steward', it: 'Attendente' },
    summary: {
      en: 'The steward who killed an Other with dragonglass. Stannis questioned Sam about it, and asked to be shown the Black Gate.',
      it: 'L’attendente che ha ucciso un Estraneo con il vetro di drago. Stannis lo ha interrogato in proposito e ha chiesto di vedere la Porta Nera.',
    },
  },
  stVal272: {
    character: 'val',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'Dalla’s sister, held at Castle Black, whom Stannis meant to wed to Jon.',
      it: 'La sorella di Dalla, tenuta a Castello Nero, che Stannis voleva dare in sposa a Jon.',
    },
  },
  stJon275: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who refuses him the Watch’s castles and offers to man the empty forts with his own officers. Stannis threatens him before letting him go.',
      it: 'Il Lord Comandante, che gli rifiuta i castelli dei Guardiani e si offre di presidiare i forti abbandonati con i propri ufficiali. Stannis lo minaccia prima di lasciarlo andare.',
    },
  },
  stMance275: {
    character: 'mance-rayder',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The King-Beyond-the-Wall, his prisoner, whom Stannis means to burn as a deserter.',
      it: 'Il Re oltre la Barriera, suo prigioniero, che Stannis intende bruciare come disertore.',
    },
  },
  stVal275: {
    character: 'val',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'Dalla’s sister, a captive at Castle Black, whom he and Jon discuss along with Mance and his son.',
      it: 'La sorella di Dalla, prigioniera a Castello Nero, di cui Stannis e Jon discutono insieme a Mance e al figlio di Mance.',
    },
  },
  stWyman275: {
    character: 'wyman-manderly',
    type: { en: 'Northern lord', it: 'Lord del Nord' },
    summary: {
      en: 'The lord of White Harbor, whom Stannis dismisses as fat and useless when Jon tells him to seek gold there.',
      it: 'Il lord di Porto Bianco, che Stannis liquida come grasso e inutile quando Jon gli suggerisce di cercare oro lì.',
    },
  },
  stMelisandre275: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, at his side at Castle Black.',
      it: 'La sacerdotessa rossa, al fianco di Stannis a Castello Nero.',
    },
  },
  stJanos279: {
    character: 'janos-slynt',
    type: { en: 'Executed brother', it: 'Confratello giustiziato' },
    summary: {
      en: 'The brother Jon beheads for refusing his command. Stannis watches from the King’s Tower and nods his approval.',
      it: 'Il confratello che Jon decapita per aver rifiutato il suo comando. Stannis guarda dalla Torre del Re e annuisce in segno di approvazione.',
    },
  },
  stJon279: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who beheads Janos Slynt with his own sword for defying him, as Stannis looks on.',
      it: 'Il Lord Comandante, che decapita Janos Slynt con la propria spada per averlo sfidato, sotto gli occhi di Stannis.',
    },
  },
  stMelisandre282: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who proclaims him Azor Ahai reborn before the wildlings as he draws Lightbringer. Most of them kneel to him.',
      it: 'La sacerdotessa rossa, che davanti ai bruti lo proclama Azor Ahai rinato mentre lui sguaina Portatrice di Luce. Quasi tutti si inginocchiano davanti a lui.',
    },
  },
  stJon289: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who warns him off the Dreadfort and counsels him to win the mountain clans and take Deepwood Motte from the ironborn. Jon refuses Winterfell again.',
      it: 'Il Lord Comandante, che lo dissuade dall’attaccare Forte Terrore e gli consiglia di conquistare i clan delle montagne e strappare Deepwood Motte agli uomini di ferro. Jon rifiuta di nuovo Grande Inverno.',
    },
  },
  stArnolf289: {
    character: 'arnolf-karstark',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The castellan of Karhold, who urges him to strike at the Dreadfort, which Arnolf says is lightly held. Stannis means to give him Winterfell.',
      it: 'Il castellano di Karhold, che lo spinge ad attaccare Forte Terrore, secondo Arnolf poco difeso. Stannis intende dargli Grande Inverno.',
    },
  },
  stMelisandre289: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who tells Jon she will stay at the Wall when Stannis marches.',
      it: 'La sacerdotessa rossa, che dice a Jon che lei resterà alla Barriera quando Stannis partirà.',
    },
  },
  stAsha314: {
    character: 'asha-greyjoy',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'The kraken’s daughter, taken at Deepwood Motte. He means to show her at Winterfell as his captive; her talk of Robert angers him.',
      it: 'La figlia del kraken, catturata a Deepwood Motte. Stannis intende mostrarla a Grande Inverno come sua prigioniera; quando lei gli parla di Robert, Stannis si arrabbia.',
    },
  },
  stRoose314: {
    character: 'roose-bolton',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Lord Bolton, who holds Winterfell, the castle Stannis marches to take.',
      it: 'Lord Bolton, che tiene Grande Inverno, il castello che Stannis vuole prendere.',
    },
  },
  stArnolf334: {
    character: 'arnolf-karstark',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The castellan of Karhold, who joins him at the crofters’ village with his men.',
      it: 'Il castellano di Karhold, che lo raggiunge al villaggio di contadini con i suoi uomini.',
    },
  },
  stAsha334: {
    character: 'asha-greyjoy',
    type: { en: 'Captive', it: 'Prigioniera' },
    summary: {
      en: 'His captive, whose brother is brought to his camp.',
      it: 'La sua prigioniera, il cui fratello viene portato al campo di Stannis.',
    },
  },
  stTheon334: {
    character: 'theon-greyjoy',
    type: { en: 'Turncloak', it: 'Voltagabbana' },
    summary: {
      en: 'Theon Greyjoy, brought to the camp from Winterfell with a girl.',
      it: 'Theon Greyjoy, portato al campo da Grande Inverno insieme a una ragazza.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6 (#1964), the Wall: Edd, Davos's show side, Melisandre, and the
 * books' Selyse, Shireen and Lord of Bones at Castle Black. Ordering
 * numbers as in `wall6` of season-1.relationships.ts. Davos's book side
 * is the Winterfell and the North group's (#1965).
 */
const wall6 = {
  // Eddison Tollett, the show.
  edJon51: {
    character: 'jon-snow',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'His friend and Lord Commander, killed by the mutineers. Edd closes Jon’s eyes, curses Alliser and wants revenge.',
      it: 'Il suo amico e Lord Comandante, ucciso dagli ammutinati. Edd gli chiude gli occhi, maledice Alliser e vuole vendetta.',
    },
  },
  edDavos51: {
    character: 'davos-seaworth',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'Stannis’s former Hand, who talks Edd out of a hopeless fight and sends him for the wildlings who owe Jon their lives.',
      it: 'L’ex Primo Cavaliere di Stannis, che dissuade Edd da uno scontro senza speranza e lo manda a chiamare i bruti che devono la vita a Jon.',
    },
  },
  edAlliser51: {
    character: 'alliser-thorne',
    type: { en: 'Mutineer', it: 'Ammutinato' },
    summary: {
      en: 'The First Ranger who led the mutiny. Most of the brothers side with Alliser.',
      it: 'Il Primo Ranger che ha guidato l’ammutinamento. Quasi tutti i confratelli si schierano con Alliser.',
    },
  },
  edTormund52: {
    character: 'tormund',
    type: { en: 'Wildling ally', it: 'Alleato bruto' },
    summary: {
      en: 'The wildling chief, whom Edd brings to Castle Black with the free folk and a giant. They take the castle almost without bloodshed.',
      it: 'Il capo dei bruti, che Edd porta a Castello Nero con il popolo libero e un gigante. Prendono il castello quasi senza spargimento di sangue.',
    },
  },
  edAlliser52: {
    character: 'alliser-thorne',
    type: { en: 'Mutineer', it: 'Ammutinato' },
    summary: {
      en: 'The First Ranger who led the mutiny, locked in the ice cells with Olly and the officers who joined him.',
      it: 'Il Primo Ranger che ha guidato l’ammutinamento, rinchiuso nelle celle di ghiaccio con Olly e gli ufficiali che lo hanno seguito.',
    },
  },
  edJon52: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'His friend and Lord Commander, whose body Edd shows to Tormund. Melisandre’s rite seems to fail, and Edd leaves the room.',
      it: 'Il suo amico e Lord Comandante, di cui Edd mostra il corpo a Tormund. Il rito di Melisandre sembra fallire, ed Edd lascia la stanza.',
    },
  },
  edJon53: {
    character: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'His friend, alive again, whom Edd embraces in the yard. After hanging the mutineers, Jon hands Edd his Lord Commander’s cloak and leaves the Watch.',
      it: 'Il suo amico, di nuovo vivo, che Edd abbraccia nel cortile. Dopo aver impiccato gli ammutinati, Jon consegna a Edd il mantello da Lord Comandante e lascia i Guardiani.',
    },
  },
  edAlliser53: {
    character: 'alliser-thorne',
    type: { en: 'Mutineer', it: 'Ammutinato' },
    summary: {
      en: 'The First Ranger who led the mutiny, hanged by Jon with Olly and two officers.',
      it: 'Il Primo Ranger che ha guidato l’ammutinamento, impiccato da Jon con Olly e due ufficiali.',
    },
  },
  edJon54: {
    character: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'His friend, packing to leave. Edd scolds Jon for breaking his oath and reminds him of the enemy they saw at Hardhome.',
      it: 'Il suo amico, che prepara le sue cose per partire. Edd lo rimprovera per aver rotto il giuramento e gli ricorda il nemico visto ad Aspra Dimora.',
    },
  },
  edJon55: {
    character: 'jon-snow',
    type: { en: 'Friend', it: 'Amico' },
    summary: {
      en: 'His friend, who rides out from Castle Black to take back Winterfell. Edd stays behind in command of the Watch.',
      it: 'Il suo amico, che parte da Castello Nero per riprendere Grande Inverno. Edd resta al comando dei Guardiani.',
    },
  },
  // Eddison Tollett, the books.
  edJon279: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander. Jon orders Edd and another brother to hang Janos, then calls for a block and beheads Janos himself.',
      it: 'Il Lord Comandante. Jon ordina a Edd e a un altro confratello di impiccare Janos, poi fa portare un ceppo e lo decapita di persona.',
    },
  },
  edJanos279: {
    character: 'janos-slynt',
    type: { en: 'Condemned', it: 'Condannato' },
    summary: {
      en: 'The brother Edd escorts to the Lord Commander, beheaded for refusing Jon’s order.',
      it: 'Il confratello che Edd scorta dal Lord Comandante, decapitato per aver rifiutato un ordine di Jon.',
    },
  },
  edJon307: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who means to send Edd as chief steward to one of the empty castles he will man with wildlings.',
      it: 'Il Lord Comandante, che intende mandare Edd come primo attendente in uno dei castelli vuoti che vuole presidiare con i bruti.',
    },
  },
  // Davos Seaworth, the show.
  daJon51: {
    character: 'jon-snow',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'The Lord Commander, killed by his own brothers. Davos finds Jon’s body and holds a room with the brothers still loyal to Jon.',
      it: 'Il Lord Comandante, ucciso dai suoi stessi confratelli. Davos trova il corpo di Jon e si barrica in una stanza con i confratelli ancora fedeli a Jon.',
    },
  },
  daAlliser51: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The mutineer, who offers Davos safe passage south if the room gives up by sundown. Davos mocks the offer by asking for mutton for the road.',
      it: 'Il capo degli ammutinati, che offre a Davos un passaggio sicuro verso sud se la stanza si arrenderà entro il tramonto. Davos si fa beffe dell’offerta chiedendo del montone per il viaggio.',
    },
  },
  daEdd51: {
    character: 'eddison-tollett',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'A brother loyal to Jon, whom Davos sends out for the wildlings who owe Jon their lives.',
      it: 'Un confratello fedele a Jon, che Davos manda a chiamare i bruti che devono la vita a Jon.',
    },
  },
  daMelisandre51: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, who says she saw Jon fighting at Winterfell in her flames. Davos does not believe her.',
      it: 'La sacerdotessa rossa, che dice di aver visto nelle fiamme Jon combattere a Grande Inverno. Davos non le crede.',
    },
  },
  daMelisandre52: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who has lost her faith. Davos asks her to try to bring Jon back, and she agrees.',
      it: 'La sacerdotessa rossa, che ha perso la fede. Davos le chiede di provare a riportare in vita Jon, e lei accetta.',
    },
  },
  daAlliser52: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The mutineer, who orders the door battered in when Davos draws Jon’s sword. The wildlings arrive and Alliser is taken.',
      it: 'Il capo degli ammutinati, che fa sfondare la porta quando Davos sguaina la spada di Jon. Arrivano i bruti, e Alliser viene catturato.',
    },
  },
  daTormund52: {
    character: 'tormund',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The wildling chief, who takes Castle Black from the mutineers.',
      it: 'Il capo dei bruti, che strappa Castello Nero agli ammutinati.',
    },
  },
  daJon52: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whose body Melisandre prayed over. Nothing seemed to happen, and Davos left the room before Jon woke.',
      it: 'Il Lord Comandante, sul cui corpo Melisandre ha pregato. Sembrava che non succedesse nulla, e Davos ha lasciato la stanza prima che Jon si risvegliasse.',
    },
  },
  // Older stale cards (#2716): Jon gives up his command in "Oathbreaker" (53).
  daJon53: {
    character: 'jon-snow',
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    summary: {
      en: 'Jon, alive again. Davos helps Jon to his feet and tells him to keep fighting, even if he fails again.',
      it: 'Jon, di nuovo vivo. Davos aiuta Jon ad alzarsi e gli dice di continuare a combattere, anche a costo di fallire ancora.',
    },
  },
  daMelisandre53: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who says the Lord of Light brought Jon back for a reason: Stannis was not the prince who was promised.',
      it: 'La sacerdotessa rossa, che dice che il Signore della Luce ha riportato indietro Jon per un motivo: Stannis non era il principe promesso.',
    },
  },
  daAlliser53: {
    character: 'alliser-thorne',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The mutineer, hanged by Jon in the yard of Castle Black.',
      it: 'Il capo degli ammutinati, impiccato da Jon nel cortile di Castello Nero.',
    },
  },
  daMelisandre54: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who tells Davos that Stannis lost his battle. She will not speak of Shireen.',
      it: 'La sacerdotessa rossa, che dice a Davos che Stannis ha perso la battaglia. Non vuole parlare di Shireen.',
    },
  },
  daBrienne54: {
    character: 'brienne-of-tarth',
    type: { en: 'Sansa’s sworn sword', it: 'Spada giurata di Sansa' },
    summary: {
      en: 'Sansa’s sworn sword, who knows Davos as one of Stannis’s men. Brienne tells him she executed Stannis for Renly’s murder.',
      it: 'La spada giurata di Sansa, che riconosce in Davos uno degli uomini di Stannis. Brienne gli dice di aver giustiziato Stannis per l’omicidio di Renly.',
    },
  },
  // Stannis dies in "Mother’s Mercy" (50) (#2718).
  daStannis54: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Stannis, then king, routed outside Winterfell. Brienne says she executed Stannis there.',
      it: 'Stannis, allora re, sconfitto fuori da Grande Inverno. Brienne dice di averlo giustiziato lì.',
    },
  },
  daLyanna57: {
    character: 'lyanna-mormont',
    type: { en: 'Lady of Bear Island', it: 'Lady dell’Isola dell’Orso' },
    summary: {
      en: 'The young lady of Bear Island, whom Davos wins over with a warning about the dead. She gives Jon sixty-two men.',
      it: 'La giovane lady dell’Isola dell’Orso, che Davos convince mettendola in guardia dai morti. Lei dà a Jon sessantadue uomini.',
    },
  },
  daJon57: {
    character: 'jon-snow',
    type: { en: 'Leader', it: 'Comandante' },
    summary: {
      en: 'Jon, gathering the North against Ramsay. Davos goes with Jon and Sansa to Bear Island.',
      it: 'Jon, che raduna il Nord contro Ramsay. Davos va con Jon e Sansa all’Isola dell’Orso.',
    },
  },
  daSansa57: {
    character: 'sansa-stark',
    type: { en: 'Jon’s sister', it: 'Sorella di Jon' },
    summary: {
      en: 'Jon’s sister, at his side on Bear Island and Deepwood Motte.',
      it: 'La sorella di Jon, al suo fianco sull’Isola dell’Orso e a Deepwood Motte.',
    },
  },
  daShireen59: {
    character: 'shireen-baratheon',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The king’s daughter. At dawn before the battle Davos finds the wooden stag he carved for her in the ashes of a pyre, and understands how she died.',
      it: 'La figlia del re. All’alba prima della battaglia Davos trova tra le ceneri di una pira il cervo di legno che aveva intagliato per lei, e capisce come è morta.',
    },
  },
  daMelisandre59: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, whom Davos stares at across Winterfell’s yard with the burned stag in his hand.',
      it: 'La sacerdotessa rossa, che Davos fissa dall’altra parte del cortile di Grande Inverno con il cervo bruciato in mano.',
    },
  },
  daTormund59: {
    character: 'tormund',
    type: { en: 'Ally', it: 'Alleato' },
    summary: {
      en: 'The wildling chief. The night before the battle, he and Davos agree they may each have served the wrong king.',
      it: 'Il capo dei bruti. La notte prima della battaglia, lui e Davos ammettono di aver forse servito il re sbagliato.',
    },
  },
  daJon59: {
    character: 'jon-snow',
    type: { en: 'Leader', it: 'Comandante' },
    summary: {
      en: 'Jon, who rides out alone when Ramsay kills Rickon. Davos sends the cavalry after Jon, and the knights of the Vale win the battle.',
      it: 'Jon, che si lancia da solo quando Ramsay uccide Rickon. Davos manda la cavalleria dietro a Jon, e i cavalieri della Valle vincono la battaglia.',
    },
  },
  daMelisandre60: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, who admits she had Shireen burned. Davos asks Jon for leave to execute her. Jon banishes her, and Davos swears to kill her if she comes back.',
      it: 'La sacerdotessa rossa, che ammette di aver fatto bruciare Shireen. Davos chiede a Jon il permesso di giustiziarla. Jon la bandisce, e Davos giura di ucciderla se tornerà.',
    },
  },
  daShireen60: {
    character: 'shireen-baratheon',
    type: { en: 'Friend', it: 'Amica' },
    summary: {
      en: 'The king’s daughter, burned at Melisandre’s word. Davos says he loved Shireen like his own daughter.',
      it: 'La figlia del re, bruciata per volere di Melisandre. Davos dice di aver amato Shireen come una figlia.',
    },
  },
  daJon60: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, whom Davos hails King in the North with the lords in Winterfell’s hall.',
      it: 'Jon, che Davos acclama Re del Nord insieme ai lord nella sala di Grande Inverno.',
    },
  },
  // Melisandre, the show.
  mlJon51: {
    character: 'jon-snow',
    type: { en: 'Late Lord Commander', it: 'Defunto Lord comandante' },
    summary: {
      en: 'The Lord Commander, killed by the mutineers. She says she saw Jon fighting at Winterfell in her flames.',
      it: 'Il Lord Comandante, ucciso dagli ammutinati. Lei dice di aver visto nelle fiamme Jon combattere a Grande Inverno.',
    },
  },
  mlDavos52: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'Stannis’s former Hand, who asks her to try to bring Jon back. She has lost her faith, but agrees.',
      it: 'L’ex Primo Cavaliere di Stannis, che le chiede di provare a riportare in vita Jon. Lei ha perso la fede, ma accetta.',
    },
  },
  mlJon52: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander. Melisandre washed his wounds, cut his hair and prayed over the body. Nothing seemed to happen, and she left before Jon woke.',
      it: 'Il Lord Comandante. Melisandre gli ha lavato le ferite, gli ha tagliato i capelli e ha pregato sul corpo. Sembrava che non succedesse nulla, e se n’è andata prima che Jon si risvegliasse.',
    },
  },
  // Older stale cards (#2716): Jon gives up his command in "Oathbreaker" (53).
  mlJon53: {
    character: 'jon-snow',
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    summary: {
      en: 'Jon, alive again after her rite. Jon says he saw nothing after death. She tells him the Lord of Light brought him back for a reason.',
      it: 'Jon, di nuovo vivo dopo il rito di Melisandre. Jon dice di non aver visto nulla dopo la morte. Lei gli dice che il Signore della Luce lo ha riportato indietro per un motivo.',
    },
  },
  mlStannis53: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The king she followed, who she now says was not the prince who was promised.',
      it: 'Il re che ha seguito, che ora lei dice non essere il principe promesso.',
    },
  },
  mlDavos54: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'Stannis’s former Hand, who asks what became of Stannis and Shireen. She says Stannis was defeated, and will not speak of Shireen.',
      it: 'L’ex Primo Cavaliere di Stannis, che le chiede che fine abbiano fatto Stannis e Shireen. Lei dice che Stannis è stato sconfitto, e non vuole parlare di Shireen.',
    },
  },
  mlBrienne54: {
    character: 'brienne-of-tarth',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'Sansa’s sworn sword, who served Renly. Brienne warns Melisandre that she does not forgive, and says she executed Stannis.',
      it: 'La spada giurata di Sansa, che ha servito Renly. Brienne avverte Melisandre che non perdona, e dice di aver giustiziato Stannis.',
    },
  },
  mlJon54: {
    character: 'jon-snow',
    type: { en: 'Prince who was promised', it: 'Principe promesso' },
    summary: {
      en: 'Jon, whom she now calls the prince who was promised. She will stay and do as he commands.',
      it: 'Jon, che ora lei chiama il principe promesso. Resterà e farà quello che lui comanda.',
    },
  },
  mlJon59: {
    character: 'jon-snow',
    type: { en: 'Prince who was promised', it: 'Principe promesso' },
    summary: {
      en: 'Jon, who orders her not to bring him back if he falls. She answers that it is for the Lord of Light to decide.',
      it: 'Jon, che le ordina di non riportarlo in vita se dovesse cadere. Lei risponde che a decidere sarà il Signore della Luce.',
    },
  },
  mlDavos59: {
    character: 'davos-seaworth',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Stannis’s former Hand, who glares at her across Winterfell’s yard with Shireen’s burned stag in his hand.',
      it: 'L’ex Primo Cavaliere di Stannis, che la fissa dall’altra parte del cortile di Grande Inverno con in mano il cervo bruciato di Shireen.',
    },
  },
  mlDavos60: {
    character: 'davos-seaworth',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Stannis’s former Hand, who throws Shireen’s burned stag at her feet. She admits she had Stannis give his daughter to the fire, and Davos asks Jon to execute her.',
      it: 'L’ex Primo Cavaliere di Stannis, che le getta ai piedi il cervo bruciato di Shireen. Lei ammette di aver convinto Stannis a dare la figlia al fuoco, e Davos chiede a Jon di giustiziarla.',
    },
  },
  mlJon60: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, who banishes her south and will hang her as a murderer if she returns.',
      it: 'Jon, che la bandisce verso sud e la impiccherà come assassina se tornerà.',
    },
  },
  mlShireen60: {
    character: 'shireen-baratheon',
    type: { en: 'Sacrifice', it: 'Sacrificio' },
    summary: {
      en: 'The king’s daughter, whom she burned. She tells Davos it had to be done, and that Shireen’s parents chose it too.',
      it: 'La figlia del re, che lei ha bruciato. Dice a Davos che andava fatto, e che lo hanno scelto anche i genitori di Shireen.',
    },
  },
  // Melisandre, the books.
  mlJon275: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whom she follows out from the king. She offers him her friendship and warns him of daggers in the dark.',
      it: 'Il Lord Comandante, che lei segue fuori dalle stanze del re. Gli offre la propria amicizia e lo mette in guardia dai pugnali nel buio.',
    },
  },
  mlMance275: {
    character: 'mance-rayder',
    type: { en: 'Prisoner', it: 'Prigioniero' },
    summary: {
      en: 'The captive wildling king, whom Stannis means to burn as a deserter.',
      it: 'Il re dei bruti prigioniero, che Stannis vuole bruciare come disertore.',
    },
  },
  mlMance282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Mance Rayder, then Stannis’s prisoner, whom she burns in a cage before the free folk, with the great horn.',
      it: 'Mance Rayder, allora prigioniero di Stannis, che Melisandre brucia in una gabbia davanti al popolo libero, insieme al grande corno.',
    },
  },
  mlJon282: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whose archers end Mance’s burning with arrows.',
      it: 'Il Lord Comandante, i cui arcieri pongono fine con le frecce al rogo di Mance.',
    },
  },
  mlStannis282: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, whom she proclaims to the free folk as Azor Ahai reborn and their true king.',
      it: 'Il re, che lei proclama davanti al popolo libero Azor Ahai rinato e loro vero re.',
    },
  },
  mlStannis289: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who plans to march south from the Wall. She means to stay behind at Castle Black.',
      it: 'Il re, che si prepara a partire dalla Barriera verso sud. Lei intende restare a Castello Nero.',
    },
  },
  mlJon289: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who warns that the mountain clans keep the old gods and would not welcome her. She tells him she will stay at the Wall.',
      it: 'Il Lord Comandante, che la avverte che i clan delle montagne seguono gli antichi dèi e non la accoglierebbero. Lei gli dice che resterà alla Barriera.',
    },
  },
  mlJon300: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander. She sees his sister fleeing on a dying horse and three of his rangers coming back dead, and offers to save the girl if he will take her hand.',
      it: 'Il Lord Comandante. Lei vede la sorella di Jon fuggire su un cavallo morente e tre dei suoi ranger tornare morti, e si offre di salvare la ragazza se lui le prenderà la mano.',
    },
  },
  mlMance303: {
    character: 'mance-rayder',
    type: { en: 'Prisoner she spared', it: 'Prigioniero risparmiato' },
    summary: {
      en: 'The former wildling king she spared from the fire, giving his face to the Lord of Bones, who burned in his place. She wants Mance to bring Jon the girl she saw in her flames.',
      it: 'L’ex re dei bruti che lei ha risparmiato dal fuoco, dando il volto di Mance al Lord delle Ossa, bruciato al suo posto. Vuole che Mance porti a Jon la ragazza vista nelle fiamme.',
    },
  },
  mlLordOfBones303: {
    character: 'lord-of-bones',
    type: { en: 'Burned in his place', it: 'Bruciato al suo posto' },
    summary: {
      en: 'The wildling raider she burned in Mance’s place, under a glamour that gave him Mance’s face.',
      it: 'Il razziatore bruto che lei ha bruciato al posto di Mance, sotto un incantesimo che gli dava il volto di Mance.',
    },
  },
  mlJon303: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, ringed by death and enemies in her flames. When three of his rangers come back as heads on spears, she shows Jon who Mance is. He does not trust her.',
      it: 'Il Lord Comandante, che nelle fiamme di lei appare circondato da morte e nemici. Quando tre dei suoi ranger tornano come teste infilzate su lance, lei mostra a Jon chi è Mance. Jon non si fida di lei.',
    },
  },
  mlStannis303: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she follows. Looking for Stannis in her fire, she sees only eyeless faces weeping blood.',
      it: 'Il re che segue. Cercando Stannis nel fuoco, lei vede solo volti senza occhi che piangono sangue.',
    },
  },
  mlDavos303: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The king’s Hand, the most loyal of Stannis’s men. She keeps Davos’s son Devan at the Wall, out of the king’s war.',
      it: 'Il Primo Cavaliere del re, il più leale tra gli uomini di Stannis. Lei tiene alla Barriera il figlio di Davos, Devan, lontano dalla guerra del re.',
    },
  },
  mlAlys321: {
    character: 'alys-karstark',
    type: { en: 'Bride', it: 'Sposa' },
    summary: {
      en: 'Rickard Karstark’s daughter, whom she weds to Sigorn at Castle Black. The two leap a burning ditch together.',
      it: 'La figlia di Rickard Karstark, che lei unisce in matrimonio a Sigorn a Castello Nero. I due saltano insieme un fossato in fiamme.',
    },
  },
  mlSigorn321: {
    character: 'sigorn',
    type: { en: 'Groom', it: 'Sposo' },
    summary: {
      en: 'The new Magnar of Thenn, whom she weds to Alys Karstark.',
      it: 'Il nuovo Magnar dei Thenn, che lei unisce in matrimonio ad Alys Karstark.',
    },
  },
  mlJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander. With the queen, she urges him to leave the free folk at Hardhome to their fate. After Ramsay’s letter Jon gives the rescue to Tormund and means to ride for Winterfell.',
      it: 'Il Lord Comandante. Con la regina, lei lo esorta ad abbandonare al loro destino quelli rimasti ad Aspra Dimora. Dopo la lettera di Ramsay, Jon affida i soccorsi a Tormund e vuole partire per Grande Inverno.',
    },
  },
  mlMance341: {
    character: 'mance-rayder',
    type: { en: 'Prisoner she spared', it: 'Prigioniero risparmiato' },
    summary: {
      en: 'The former wildling king she spared and sent south. Ramsay Bolton’s letter to Jon claims to hold Mance in a cage.',
      it: 'L’ex re dei bruti che lei ha risparmiato e mandato a sud. La lettera di Ramsay Bolton a Jon sostiene di tenere Mance in gabbia.',
    },
  },
  // Selyse Baratheon, the books.
  seJon316: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who warns her that the Nightfort is still mostly ruins and urges Eastwatch. She insists on the Nightfort.',
      it: 'Il Lord Comandante, che la avverte che il Forte della Notte è ancora quasi tutto in rovina e le consiglia Forte Orientale. Lei insiste per il Forte della Notte.',
    },
  },
  seShireen316: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'Her daughter, who comes with her to Castle Black.',
      it: 'Sua figlia, che la accompagna a Castello Nero.',
    },
  },
  seWunWun316: {
    character: 'wun-weg-wun-dar-wun',
    type: { en: 'Giant', it: 'Gigante' },
    summary: {
      en: 'The giant at Castle Black, whose laugh frightens her party.',
      it: 'Il gigante di Castello Nero, la cui risata spaventa il suo seguito.',
    },
  },
  seStannis316: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband the king, at war in the North.',
      it: 'Suo marito il re, in guerra nel Nord.',
    },
  },
  seAxell316: {
    character: 'axell-florent',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who comes with her to Castle Black.',
      it: 'Suo zio, che viene con lei a Castello Nero.',
    },
  },
  seJon325: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who brings her his bargain with Tormund. The free folk will not kneel to Stannis or take the Lord of Light, and she is angry.',
      it: 'Il Lord Comandante, che le porta il suo accordo con Tormund. Il popolo libero non si inginocchierà a Stannis né abbraccerà il Signore della Luce, e lei è furiosa.',
    },
  },
  seVal325: {
    character: 'val',
    type: { en: 'Dalla’s sister', it: 'Sorella di Dalla' },
    summary: {
      en: 'Dalla’s sister, who tells her the free folk do not kneel.',
      it: 'La sorella di Dalla, che le dice che il popolo libero non si inginocchia.',
    },
  },
  sePatrek325: {
    character: 'patrek-of-kings-mountain',
    type: { en: 'Knight', it: 'Cavaliere' },
    summary: {
      en: 'Her knight, in command of the queen’s men who guard her.',
      it: 'Il suo cavaliere, al comando degli uomini della regina che la proteggono.',
    },
  },
  seGerrick341: {
    character: 'gerrick-kingsblood',
    type: { en: 'King of the Wildlings', it: 'Re dei bruti' },
    summary: {
      en: 'A wildling of Raymun Redbeard’s line, whom she hails as King of the Wildlings and dresses in Stannis’s clothes. She betroths Gerrick’s three daughters to her knights.',
      it: 'Un bruto della stirpe di Raymun Barbarossa, che lei proclama Re dei bruti e veste con gli abiti di Stannis. Promette in sposa le tre figlie di Gerrick ai propri cavalieri.',
    },
  },
  sePatrek341: {
    character: 'patrek-of-kings-mountain',
    type: { en: 'Knight', it: 'Cavaliere' },
    summary: {
      en: 'Her knight, whom she meant to wed to Val. The giant kills Ser Patrek at Hardin’s Tower.',
      it: 'Il suo cavaliere, che lei voleva dare in sposo a Val. Il gigante uccide ser Patrek alla Torre di Hardin.',
    },
  },
  seJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whom she urges to leave the people at Hardhome to their fate. Ramsay Bolton’s letter to Jon demands her and her daughter.',
      it: 'Il Lord Comandante, che lei esorta ad abbandonare al loro destino quelli di Aspra Dimora. La lettera di Ramsay Bolton a Jon reclama lei e sua figlia.',
    },
  },
  seStannis341: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband the king, whom Ramsay Bolton’s letter claims dead after a seven-day battle.',
      it: 'Suo marito il re, che la lettera di Ramsay Bolton dice morto dopo una battaglia di sette giorni.',
    },
  },
  // Shireen Baratheon, the books.
  shSelyse316: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother, who brings her to Castle Black on the way to the Nightfort.',
      it: 'Sua madre, che la porta a Castello Nero diretta al Forte della Notte.',
    },
  },
  shWunWun316: {
    character: 'wun-weg-wun-dar-wun',
    type: { en: 'Giant', it: 'Gigante' },
    summary: {
      en: 'The giant who kneels before her and the queen at Castle Black.',
      it: 'Il gigante che si inginocchia davanti a lei e alla regina a Castello Nero.',
    },
  },
  shJon316: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander of the Night’s Watch, who receives the queen’s party at Castle Black.',
      it: 'Il Lord Comandante dei Guardiani della notte, che accoglie il seguito della regina a Castello Nero.',
    },
  },
  shStannis316: {
    character: 'stannis-baratheon',
    type: { en: 'Father', it: 'Padre' },
    summary: {
      en: 'Her father the king, at war in the North.',
      it: 'Suo padre il re, in guerra nel Nord.',
    },
  },
  shVal325: {
    character: 'val',
    type: { en: 'Dalla’s sister', it: 'Sorella di Dalla' },
    summary: {
      en: 'Dalla’s sister, who sees her greyscale and calls it death. Val wants the baby she calls Monster kept away from Shireen.',
      it: 'La sorella di Dalla, che vede il suo morbo grigio e lo chiama morte. Val vuole che il bambino che chiama Mostro sia tenuto lontano da Shireen.',
    },
  },
  // The Lord of Bones, the books: Melisandre I (303).
  lbMance303: {
    character: 'mance-rayder',
    type: { en: 'Former King-Beyond-the-Wall', it: 'Ex Re oltre la Barriera' },
    summary: {
      en: 'The former King-Beyond-the-Wall. Melisandre glamoured the two of them to look like each other, and the Lord of Bones was the man who burned in the cage.',
      it: 'L’ex Re oltre la Barriera. Melisandre ha dato a ciascuno dei due l’aspetto dell’altro con un incantesimo, e il Lord delle Ossa è l’uomo bruciato nella gabbia.',
    },
  },
  lbMelisandre303: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who burned him in Mance’s likeness.',
      it: 'La sacerdotessa rossa, che lo ha bruciato con le sembianze di Mance.',
    },
  },
  lbJon303: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, whose archers ended his burning with arrows.',
      it: 'Il Lord Comandante, i cui arcieri hanno posto fine con le frecce al suo rogo.',
    },
  },
  lbStannis303: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king who had him burned as Mance, for desertion.',
      it: 'Il re che lo ha fatto bruciare come Mance, per diserzione.',
    },
  },
  edSam279: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'The steward who kept the ravens, sent south by Jon to the Citadel with Maester Aemon and Gilly.',
      it: 'L’attendente che si occupava dei corvi, mandato da Jon a sud alla Cittadella con maestro Aemon e Gilly.',
    },
  },
  edSam307: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'The steward who kept the ravens, gone south with Maester Aemon and Gilly to train as a maester.',
      it: 'L’attendente che si occupava dei corvi, partito per il sud con maestro Aemon e Gilly per diventare maestro.',
    },
  },
  mlStannis275: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king she followed north to save the Wall. She is sure Stannis is the one the prophecy foretold.',
      it: 'Il re che ha seguito a nord per salvare la Barriera. Lei è certa che Stannis sia colui che la profezia ha annunciato.',
    },
  },
  mlDavos275: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The king’s Hand, who came north with Stannis to save the Wall.',
      it: 'Il Primo Cavaliere del re, venuto a nord con Stannis per salvare la Barriera.',
    },
  },
  mlMance321: {
    character: 'mance-rayder',
    type: { en: 'Prisoner she spared', it: 'Prigioniero risparmiato' },
    summary: {
      en: 'The former wildling king she spared from the fire. She sent him south with six spearwives to find the girl she saw in her flames.',
      it: 'L’ex re dei bruti che lei ha risparmiato dal fuoco. Lo ha mandato a sud con sei mogli di lancia a cercare la ragazza vista nelle fiamme.',
    },
  },
  shMelisandre316: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, who stayed at Castle Black when the king marched south.',
      it: 'La sacerdotessa rossa, rimasta a Castello Nero quando il re è partito verso sud.',
    },
  },
  mlDavos282: {
    character: 'davos-seaworth',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'The king’s Hand, who came north with Stannis and has since sailed from the Wall to win White Harbor for the king.',
      it: 'Il Primo Cavaliere del re, venuto a nord con Stannis e poi salpato dalla Barriera per conquistare Porto Bianco alla causa del re.',
    },
  },
  mlDavos51: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'Stannis’s former Hand, who asks her about Shireen when she comes back to Castle Black alone. Melisandre says nothing.',
      it: 'L’ex Primo Cavaliere di Stannis, che le chiede di Shireen quando lei torna da sola a Castello Nero. Melisandre non risponde.',
    },
  },
  mlDavos53: {
    character: 'davos-seaworth',
    type: { en: 'Doubter', it: 'Scettico' },
    summary: {
      en: 'Stannis’s former Hand, at whose plea she brought Jon back.',
      it: 'L’ex Primo Cavaliere di Stannis, su richiesta del quale lei ha riportato in vita Jon.',
    },
  },
  daJon54: {
    character: 'jon-snow',
    type: { en: 'Former Lord Commander', it: 'Ex Lord Comandante' },
    summary: {
      en: 'Jon, who has given up his command and left the Night’s Watch.',
      it: 'Jon, che ha rinunciato al comando e ha lasciato i Guardiani della notte.',
    },
  },
  edJon272: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The young steward who served Lord Commander Mormont, now Lord Commander himself.',
      it: 'Il giovane attendente che ha servito il Lord Comandante Mormont, ora a sua volta Lord Comandante.',
    },
  },
  edSam272: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'Jon’s friend, a fellow steward whom Jon sent to the Citadel with Maester Aemon and Gilly.',
      it: 'Amico di Jon, un attendente che Jon ha mandato alla Cittadella con maestro Aemon e Gilly.',
    },
  },
  seStannis272: {
    character: 'stannis-baratheon',
    type: { en: 'Husband', it: 'Marito' },
    summary: {
      en: 'Her husband the king, gone north to save the Wall.',
      it: 'Suo marito il re, partito verso nord per salvare la Barriera.',
    },
  },
  seMelisandre272: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess who converted her to the Lord of Light, gone north with the king.',
      it: 'La sacerdotessa rossa che l’ha convertita al Signore della Luce, partita verso nord con il re.',
    },
  },
  seShireen272: {
    character: 'shireen-baratheon',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: { en: 'Her only daughter.', it: 'La sua unica figlia.' },
  },
  shEdric272: {
    character: 'edric-storm',
    type: { en: 'Playmate', it: 'Compagno di giochi' },
    summary: {
      en: 'King Robert’s bastard son, once her playmate on Dragonstone. Davos smuggled him away before Melisandre could burn him.',
      it: 'Il figlio bastardo di re Robert, un tempo suo compagno di giochi a Roccia del Drago. Davos lo ha portato via di nascosto prima che Melisandre potesse bruciarlo.',
    },
  },
  shSelyse272: {
    character: 'selyse-baratheon',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Her mother the queen, a follower of the Lord of Light.',
      it: 'Sua madre la regina, seguace del Signore della Luce.',
    },
  },
  shMelisandre272: {
    character: 'melisandre',
    type: { en: 'Priestess', it: 'Sacerdotessa' },
    summary: {
      en: 'The red priestess, gone north with the king.',
      it: 'La sacerdotessa rossa, partita verso nord con il re.',
    },
  },
  lbJon272: {
    character: 'jon-snow',
    type: { en: 'Crow he accused', it: 'Corvo che ha accusato' },
    summary: {
      en: 'The crow he took to Mance and bore witness against. Jon is now Lord Commander.',
      it: 'Il corvo che ha portato da Mance e contro cui ha testimoniato. Ora Jon è Lord Comandante.',
    },
  },
  lbJanos272: {
    character: 'janos-slynt',
    type: { en: 'Brother who mocked him', it: 'Confratello che lo ha deriso' },
    summary: {
      en: 'The brother who mocked him at Jon’s trial.',
      it: 'Il confratello che lo ha deriso al processo di Jon.',
    },
  },
  lbAlliser272: {
    character: 'alliser-thorne',
    type: {
      en: 'Knight who brought him out',
      it: 'Cavaliere che lo ha fatto testimoniare',
    },
    summary: {
      en: 'The knight who brought him out as a witness against Jon.',
      it: 'Il cavaliere che lo ha portato a testimoniare contro Jon.',
    },
  },
  lbMance282: {
    character: 'mance-rayder',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'The King-Beyond-the-Wall, taken during the parley and burned in a cage at Castle Black.',
      it: 'Il Re oltre la Barriera, catturato durante il colloquio e bruciato in una gabbia a Castello Nero.',
    },
  },
  lbJon289: {
    character: 'jon-snow',
    type: { en: 'Keeper', it: 'Custode' },
    summary: {
      en: 'The Lord Commander, into whose keeping Stannis hands him.',
      it: 'Il Lord Comandante, alla cui custodia Stannis lo affida.',
    },
  },
  lbStannis289: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, who hands him over to Jon.',
      it: 'Il re, che lo affida a Jon.',
    },
  },
  mlStannis293: {
    character: 'stannis-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king, gone south from the Wall. She stayed behind at Castle Black.',
      it: 'Il re, partito dalla Barriera verso sud. Lei è rimasta a Castello Nero.',
    },
  },
  edJon316: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who has sent Edd from Castle Black as steward and second in command of a castle he mans with wildlings.',
      it: 'Il Lord Comandante, che ha mandato Edd via da Castello Nero come attendente e secondo in comando di un castello che presidia con i bruti.',
    },
  },
  // Stannis dies in "Mother’s Mercy" (50) (#2718).
  daStannis51: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Stannis, then king, whose army the Boltons routed outside Winterfell.',
      it: 'Stannis, allora re, il cui esercito è stato sbaragliato dai Bolton davanti a Grande Inverno.',
    },
  },
  // Stannis dies in "Mother’s Mercy" (50) (#2718).
  mlStannis51: {
    character: 'stannis-baratheon',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'Stannis, then king, whose camp she fled before his battle.',
      it: 'Stannis, allora re, dal cui campo Melisandre è fuggita prima della battaglia.',
    },
  },
  // Selyse dies in "Mother’s Mercy" (50) (#2718).
  mlSelyse51: {
    character: 'selyse-baratheon',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Selyse, then queen, who hanged herself after Shireen’s burning.',
      it: 'Selyse, allora regina, che si è impiccata dopo il rogo di Shireen.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, beyond the Wall (#1966): the stage-6 snapshots of Meera and
 * Jojen, ordered as `season-1.relationships.ts`'s `beyond6` block explains.
 * Jojen's show page keeps the cards he died with in "The Children" (40).
 * Facts from the Game of Thrones Wiki's "Home", "The Door", "Blood of My
 * Blood" and "The Winds of Winter" and its Meera Reed page, and A Wiki of Ice
 * and Fire's Dance chapters 4, 13 and 34.
 */
const beyond6 = {
  // Meera, the show.
  meBran52: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she brought to the cave. Outside it Meera tells Bran she cannot stand waiting there while the war comes, and Bran answers that nowhere outside is safe. A child of the forest tells Meera that Bran will need her.',
      it: 'Il ragazzo che ha portato fino alla grotta. Lì fuori Meera dice a Bran di non sopportare l’attesa mentre arriva la guerra, e Bran risponde che fuori non c’è più un posto sicuro. Una figlia della foresta dice a Meera che Bran avrà bisogno di lei.',
    },
  },
  meHodor52: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who carries Bran, and brings Bran out to her at the mouth of the cave.',
      it: 'Il gigante che porta Bran, e che lo accompagna da lei all’ingresso della grotta.',
    },
  },
  meBran55: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she protects. When the dead break into the cave Meera kills a White Walker with a dragonglass spear, begs Bran to slip into Hodor, and drags Bran away from the cave on a sled.',
      it: 'Il ragazzo che protegge. Quando i morti entrano nella grotta Meera uccide un Estraneo con una lancia di vetro di drago, supplica Bran di entrare in Hodor e trascina via Bran dalla grotta su una slitta.',
    },
  },
  meHodor55: {
    character: 'hodor',
    type: { en: 'Former companion', it: 'Ex compagno di viaggio' },
    summary: {
      en: 'The giant who carried Bran. Meera shouts at Hodor to keep the door shut, and the dead kill Hodor holding it while she escapes with Bran.',
      it: 'Il gigante che portava Bran. Meera grida a Hodor di tenere chiusa la porta, e i morti uccidono Hodor mentre la tiene e lei fugge con Bran.',
    },
  },
  meSummer55: {
    character: 'summer-direwolf',
    type: { en: 'Bran’s direwolf', it: 'Meta-lupo di Bran' },
    summary: {
      en: 'Bran’s direwolf, killed by the dead in the cave.',
      it: 'Il meta-lupo di Bran, ucciso dai morti nella grotta.',
    },
  },
  meNightKing55: {
    character: 'night-king',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'The leader of the White Walkers, who marks Bran in a vision and leads the dead into the cave.',
      it: 'Il capo degli Estranei, che marchia Bran in una visione e guida i morti dentro la grotta.',
    },
  },
  meBenjen56: {
    character: 'benjen-stark',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'Bran’s uncle. As the dead close in, Benjen rides up with a burning chain and carries Meera and Bran off. A White Walker stabbed Benjen, he tells them, and the children of the forest kept him from turning.',
      it: 'Lo zio di Bran. Mentre i morti li raggiungono, Benjen arriva a cavallo con una catena in fiamme e porta via Meera e Bran. Benjen racconta di essere stato trafitto da un Estraneo e che i figli della foresta gli hanno impedito di trasformarsi.',
    },
  },
  meBran56: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she protects. Meera drags Bran through the snow until she cannot go on, and says she is sorry as the dead come.',
      it: 'Il ragazzo che protegge. Meera trascina Bran nella neve finché non ce la fa più, e gli chiede scusa mentre arrivano i morti.',
    },
  },
  meBenjen60: {
    character: 'benjen-stark',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'Bran’s uncle, who leaves Bran and Meera at a weirwood near the Wall. The dead cannot pass the Wall, Benjen says, and he rides away to keep fighting for the living.',
      it: 'Lo zio di Bran, che lascia Bran e Meera a un albero-diga vicino alla Barriera. I morti non possono passare la Barriera, spiega Benjen, e se ne va a cavallo per continuare a combattere per i vivi.',
    },
  },
  meBran60: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she protects. At the weirwood near the Wall Meera asks whether Bran is ready. Bran answers that the Three-Eyed Raven has to be, and touches the tree.',
      it: 'Il ragazzo che protegge. All’albero-diga vicino alla Barriera Meera chiede a Bran se è pronto. Bran risponde che il Corvo con tre occhi deve esserlo, e tocca l’albero.',
    },
  },
  // Meera, the books.
  meBran276: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane lord' },
    summary: {
      en: 'The boy lord she goes north with, led by Coldhands. Bran says they must trust Coldhands, who saved Sam and Gilly from the dead.',
      it: 'Il giovane lord con cui va a nord, guidati da Manifredde. Bran dice che devono fidarsi di Manifredde, che ha salvato Sam e Gilly dai morti.',
    },
  },
  meColdhands276: {
    character: 'coldhands',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'The rider in black leading them north. Meera notes that Coldhands never eats, sleeps or breathes mist, and asks to see his face. He refuses.',
      it: 'Il cavaliere in nero che li guida a nord. Meera nota che Manifredde non mangia, non dorme e non ha fiato che fumi, e chiede di vederne il viso. Lui rifiuta.',
    },
  },
  meJojen276: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, growing weak. Jojen will not eat, and tells her this is not the day he dies.',
      it: 'Suo fratello, sempre più debole. Jojen non vuole mangiare e le dice che non è questo il giorno in cui morirà.',
    },
  },
  meHodor276: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who carries Bran north.',
      it: 'Il gigante che porta Bran a nord.',
    },
  },
  meJojen285: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, too weak to climb alone. Meera helps him up the hill to the cave as the dead attack.',
      it: 'Suo fratello, troppo debole per salire da solo. Meera lo aiuta a risalire la collina fino alla grotta mentre i morti attaccano.',
    },
  },
  meBran285: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane lord' },
    summary: {
      en: 'The boy lord. As the dead burst from the snow, Bran waves Meera on to the cave.',
      it: 'Il giovane lord. Quando i morti sbucano dalla neve, Bran fa cenno a Meera di correre alla grotta.',
    },
  },
  meColdhands285: {
    character: 'coldhands',
    type: { en: 'Former guide', it: 'Ex guida' },
    summary: {
      en: 'The rider in black, who leads them to the cave and fights the dead outside it. The cave’s wards keep Coldhands out.',
      it: 'Il cavaliere in nero, che li porta alla grotta e combatte i morti davanti all’ingresso. Le protezioni della grotta tengono fuori Manifredde.',
    },
  },
  meHodor285: {
    character: 'hodor',
    type: { en: 'Companion', it: 'Compagno di viaggio' },
    summary: {
      en: 'The giant who carried Bran up the hill to the cave, and carries him inside it still.',
      it: 'Il gigante che ha portato Bran su per la collina fino alla grotta, e che lì dentro lo porta ancora.',
    },
  },
  meJojen306: {
    character: 'jojen-reed',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, sad and solemn in the cave and still shaking with fits. Meera tries to keep up his spirits.',
      it: 'Suo fratello, triste e cupo nella grotta, ancora scosso da tremiti. Meera cerca di tenergli alto il morale.',
    },
  },
  meBran306: {
    character: 'bran-stark',
    type: { en: 'Boy lord', it: 'Giovane lord' },
    summary: {
      en: 'The boy lord, now learning from the last greenseer. Meera tries to keep up Bran’s spirits too.',
      it: 'Il giovane lord, ora allievo dell’ultimo veggente verde. Meera cerca di tenere alto anche il morale di Bran.',
    },
  },
  meCrow306: {
    character: 'three-eyed-crow',
    type: { en: 'Greenseer', it: 'Veggente verde' },
    summary: {
      en: 'The old man on the throne of roots, who teaches Bran.',
      it: 'Il vecchio sul trono di radici, che fa da maestro a Bran.',
    },
  },
  // Jojen, the books.
  joBran276: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he is taking north. Through Summer, Bran finds five dead men in black, and Jojen already knows they were brothers of the Night’s Watch.',
      it: 'Il ragazzo che sta portando a nord. Attraverso Estate, Bran trova cinque uomini in nero morti, e Jojen sa già che erano confratelli dei Guardiani della notte.',
    },
  },
  joMeera276: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister. Jojen will not eat, and tells Meera that this is not the day he dies.',
      it: 'Sua sorella. Jojen non vuole mangiare e dice a Meera che non è questo il giorno in cui morirà.',
    },
  },
  joColdhands276: {
    character: 'coldhands',
    type: { en: 'Guide', it: 'Guida' },
    summary: {
      en: 'The rider in black leading them north, who kills the men trailing them.',
      it: 'Il cavaliere in nero che li guida a nord, e che uccide gli uomini che li seguono.',
    },
  },
  joMeera285: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who helps him up the hill to the cave when he is too weak to climb.',
      it: 'Sua sorella, che lo aiuta a risalire la collina fino alla grotta quando lui è troppo debole per farcela.',
    },
  },
  joBran285: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he brought north, now at the cave of the last greenseer.',
      it: 'Il ragazzo che ha portato a nord, ora alla grotta dell’ultimo veggente verde.',
    },
  },
  joColdhands285: {
    character: 'coldhands',
    type: { en: 'Former guide', it: 'Ex guida' },
    summary: {
      en: 'The rider in black, who brings them to the cave and cannot enter it.',
      it: 'Il cavaliere in nero, che li porta alla grotta e non può entrarvi.',
    },
  },
  joBran306: {
    character: 'bran-stark',
    type: { en: 'Pupil', it: 'Allievo' },
    summary: {
      en: 'The boy he brought north, now learning from the last greenseer. Jojen grows sad and solemn in the cave.',
      it: 'Il ragazzo che ha portato a nord, ora allievo dell’ultimo veggente verde. Nella grotta Jojen si fa triste e cupo.',
    },
  },
  joMeera306: {
    character: 'meera-reed',
    type: { en: 'Sister', it: 'Sorella' },
    summary: {
      en: 'His sister, who tries to keep up his spirits in the cave.',
      it: 'Sua sorella, che nella grotta cerca di tenergli alto il morale.',
    },
  },
  joCrow306: {
    character: 'three-eyed-crow',
    type: { en: 'Greenseer', it: 'Veggente verde' },
    summary: {
      en: 'The old man on the throne of roots, to whom Jojen brought Bran.',
      it: 'Il vecchio sul trono di radici, da cui Jojen ha portato Bran.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 6, Dorne and the Reach (#1971): Gilly's stage-6 snapshots and
 * Randyll Tarly's cards, which #1961 left to this issue. The show: the ship
 * south in "Oathbreaker" (53), Horn Hill in "Blood of My Blood" (56) and
 * Oldtown in "The Winds of Winter" (60) (Game of Thrones Wiki, the episode
 * pages, Gilly and Randyll Tarly). The books: Gilly is in no Dance chapter,
 * but Mance's burning in Jon III (282) and Jon's stabbing in Jon XIII (341)
 * change her cards. Randyll's book side is told from his gate, Catelyn II
 * of A Clash of Kings (96), through Catelyn IV (107), Brienne III of A
 * Feast for Crows (240) and the epilogue of A Dance with Dragons (344) (A
 * Wiki of Ice and Fire, those chapters and Randyll Tarly).
 */
const dorne6 = {
  // Gilly.
  giSam53: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, sailing south with her and her son. The Citadel admits only men, so Sam will take Gilly and the boy to the Tarlys at Horn Hill.',
      it: 'Il suo amante, in viaggio per mare verso sud con lei e il bambino. La Cittadella ammette solo uomini, così Sam porterà Gilly e il piccolo dai Tarly, a Collina del Corno.',
    },
  },
  giSam56: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who brings her and her son to Horn Hill and asks her to hide that she is a wildling. Sam means to leave them there, then changes his mind and takes them with him that night.',
      it: 'Il suo amante, che porta lei e il bambino a Collina del Corno e le chiede di nascondere che è una bruta. Sam vuole lasciarli lì, poi cambia idea e quella notte li porta con sé.',
    },
  },
  giRandyll56: {
    character: 'randyll-tarly',
    type: { en: 'Sam’s father', it: 'Padre di Sam' },
    summary: {
      en: 'The lord of Horn Hill, who scorns Gilly once he hears she is a wildling. Randyll would keep her in the kitchens and raise her son as Sam’s bastard, but Sam takes them away that night.',
      it: 'Il lord di Collina del Corno, che disprezza Gilly appena scopre che è una bruta. Randyll la terrebbe nelle cucine e crescerebbe il figlio di Gilly come bastardo di Sam, ma quella notte Sam li porta via.',
    },
  },
  giSam60: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who brings her and her son to Oldtown. The Citadel lets Sam into its library but turns Gilly and the boy away.',
      it: 'Il suo amante, che porta lei e il bambino a Vecchia Città. La Cittadella ammette Sam nella biblioteca, ma respinge Gilly e il piccolo.',
    },
  },
  giMance282: {
    character: 'mance-rayder',
    type: {
      en: 'Father of the baby she nurses',
      it: 'Padre del bambino che allatta',
    },
    summary: {
      en: 'Mance Rayder, then Stannis’s prisoner, whose son she nurses in place of her own. At Castle Black, Stannis condemned Mance to burn.',
      it: 'Mance Rayder, allora prigioniero di Stannis, di cui Gilly allatta il figlio al posto del proprio. A Castello Nero, Stannis ha condannato Mance al rogo.',
    },
  },
  giJon341: {
    character: 'jon-snow',
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    summary: {
      en: 'The Lord Commander, who sent her south with Mance and Dalla’s son in place of her own. At Castle Black brothers of the Watch stab Jon.',
      it: 'Il Lord Comandante, che l’ha mandata a sud con il figlio di Mance e Dalla al posto del proprio. A Castello Nero alcuni confratelli dei Guardiani pugnalano Jon.',
    },
  },
  // Randyll, the show: "Blood of My Blood" (56), his gate.
  raSam56: {
    character: 'samwell-tarly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His eldest son, sent to the Night’s Watch, who comes home with a wildling woman and her baby. At dinner Randyll mocks Sam and tells him to leave Horn Hill for good. That night Sam goes, taking Randyll’s Valyrian steel sword.',
      it: 'Il primogenito, mandato nei Guardiani della notte, che torna a casa con una bruta e il bambino di lei. A cena Randyll deride Sam e gli ordina di lasciare Collina del Corno per sempre. Quella notte Sam se ne va, portando via la spada d’acciaio di Valyria di Randyll.',
    },
  },
  raGilly56: {
    character: 'gilly',
    type: { en: 'Wildling', it: 'Bruta' },
    summary: {
      en: 'The wildling woman Sam brings home. Randyll would let her work in the kitchens and have her son raised as Sam’s bastard, but Sam takes them both away that night.',
      it: 'La bruta che Sam porta a casa. Randyll la lascerebbe lavorare nelle cucine e farebbe crescere il figlio di Gilly come bastardo di Sam, ma quella notte Sam li porta via entrambi.',
    },
  },
  // Randyll, the books.
  raRenly96: {
    character: 'renly-baratheon',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'The king he serves. When Randyll says Robb should have come to pay homage in person, Renly warns Randyll that Lady Stark outmatches him.',
      it: 'Il re che Randyll serve. Quando Randyll dice che Robb sarebbe dovuto venire di persona a rendere omaggio, Renly avverte Randyll che Lady Stark è più forte di lui.',
    },
  },
  raCatelyn96: {
    character: 'catelyn-stark',
    type: { en: 'Robb’s mother', it: 'Madre di Robb' },
    summary: {
      en: 'Lady Stark, at Renly’s court for her son. When Randyll says Robb should have come in person, she answers that Robb is fighting a war, not playing at one.',
      it: 'Lady Stark, alla corte di Renly per conto del figlio. Quando Randyll dice che Robb sarebbe dovuto venire di persona, lei risponde che Robb combatte una guerra, non ci gioca.',
    },
  },
  raSam96: {
    character: 'samwell-tarly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His eldest son, whom Randyll made choose between the Night’s Watch and death, so that Horn Hill would go to a younger son.',
      it: 'Il primogenito, che Randyll ha costretto a scegliere tra i Guardiani della notte e la morte, perché Collina del Corno andasse a un figlio minore.',
    },
  },
  raRenly107: {
    character: 'renly-baratheon',
    type: { en: 'Late king', it: 'Defunto re' },
    summary: {
      en: 'The king he served. On the morning of the battle with Stannis, Randyll counsels attacking before dawn. After the lords leave, Renly is killed in his tent.',
      it: 'Il re che Randyll serviva. La mattina della battaglia contro Stannis, Randyll consiglia di attaccare prima dell’alba. Usciti i lord, Renly viene ucciso nella propria tenda.',
    },
  },
  raBrienne240: {
    character: 'brienne-of-tarth',
    type: { en: 'Renly’s former guard', it: 'Ex guardia di Renly' },
    summary: {
      en: 'The woman of Tarth who served in Renly’s guard, brought before him at Maidenpool. Randyll asks Brienne whether she killed Renly, and says he should send her back to Tarth.',
      it: 'La donna di Tarth che era nella guardia di Renly, portata davanti a Randyll a Maidenpool. Randyll chiede a Brienne se ha ucciso Renly, e dice che farebbe bene a rimandarla a Tarth.',
    },
  },
  raHyle240: {
    character: 'hyle-hunt',
    type: { en: 'Knight of his host', it: 'Cavaliere del suo esercito' },
    summary: {
      en: 'A knight high in Randyll’s host, who brings Brienne before him at Maidenpool.',
      it: 'Un cavaliere di rango nell’esercito di Randyll, che porta Brienne davanti a lui a Maidenpool.',
    },
  },
  raHyle251: {
    character: 'hyle-hunt',
    type: {
      en: 'Former knight of his host',
      it: 'Ex cavaliere del suo esercito',
    },
    summary: {
      en: 'A knight who brought Brienne before Randyll at Maidenpool. Randyll sent Hyle after Brienne, and has since dismissed Hyle from his service.',
      it: 'Un cavaliere che a Maidenpool ha portato Brienne davanti a Randyll. Randyll ha mandato Hyle a seguire Brienne, e in seguito ha congedato Hyle dal proprio servizio.',
    },
  },
  raMace240: {
    character: 'mace-tyrell',
    type: { en: 'Liege lord', it: 'Signore supremo' },
    summary: {
      en: 'The lord of Highgarden, whose van Randyll has led for many years.',
      it: 'Il lord di Alto Giardino, di cui Randyll guida l’avanguardia da molti anni.',
    },
  },
  // Older stale cards (#2720): reworded in its own book snapshot.
  raKevan344: {
    character: 'kevan-lannister',
    type: { en: 'Late Lord Regent', it: 'Defunto lord reggente' },
    summary: {
      en: 'Kevan, then Lord Regent, who made Randyll master of laws. At the council Kevan chides Randyll and Mace for their reluctance to march against the invaders in the stormlands. That night Varys kills Kevan.',
      it: 'Kevan, allora lord reggente, che ha nominato Randyll maestro delle leggi. Al concilio Kevan rimprovera Randyll e Mace per la riluttanza a marciare contro gli invasori nelle Terre della Tempesta. Quella notte Varys uccide Kevan.',
    },
  },
  raMace344: {
    character: 'mace-tyrell',
    type: { en: 'Liege lord', it: 'Signore supremo' },
    summary: {
      en: 'The lord of Highgarden, now Hand of the King. Both lords have brought armies to King’s Landing, and both mistrust Cersei’s new champion.',
      it: 'Il lord di Alto Giardino, ora Primo Cavaliere del re. Entrambi i lord hanno portato un esercito ad Approdo del Re, ed entrambi diffidano del nuovo campione di Cersei.',
    },
  },
  raStrong344: {
    character: 'robert-strong',
    type: { en: 'Cersei’s champion', it: 'Campione di Cersei' },
    summary: {
      en: 'The knight who will fight for Cersei at her trial. Randyll has deep misgivings about Ser Robert.',
      it: 'Il cavaliere che combatterà per Cersei al processo. Randyll nutre forti dubbi su ser Robert.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 7's Oldtown and the Citadel (#2617), the show alone, each entry at
 * chapter 344 only to order it: Gilly in Oldtown from "Dragonstone" (61),
 * the High Septon's diary and the road out of Oldtown in "Eastwatch" (65),
 * and Winterfell in "The Dragon and the Wolf" (67). Every fact is from the
 * Game of Thrones Wiki's pages of Gilly and Samwell Tarly and the episode
 * pages' "In Oldtown" and "At Winterfell" synopses.
 */
const oldtown7 = {
  // Gilly. "Dragonstone" (61): she plays with her son while Sam reads of the
  // dragonglass under Dragonstone and says he must tell Jon.
  giSam61: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who serves the maesters at the Citadel while she and her son live with him in Oldtown. As she plays with the boy, Sam reads of a mountain of dragonglass under Dragonstone, and says he must tell Jon.',
      it: 'Il suo amante, che serve i maestri della Cittadella mentre lei e il bambino vivono con lui a Vecchia Città. Mentre lei gioca con il piccolo, Sam legge di una montagna di vetro di drago sotto Roccia del Drago, e dice che deve avvertire Jon.',
    },
  },
  // "Eastwatch" (65): she reads Maynard's diary aloud; Sam, sick of the
  // maesters, leaves with her and her son, taking books from the library.
  giSam65: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover. She reads him a High Septon’s diary, which records the annulment of a “Prince Ragger”’s marriage and his wedding in Dorne, but Sam is too angry with the maesters to listen. He gives up his studies and leaves Oldtown with her and her son, taking books from the Citadel.',
      it: 'Il suo amante. Gilly gli legge il diario di un Alto Septon, che registra l’annullamento del matrimonio di un “principe Ragger” e le sue nozze a Dorne, ma Sam è troppo arrabbiato con i maestri per ascoltarla. Rinuncia agli studi e lascia Vecchia Città con lei e il bambino, portando via libri della Cittadella.',
    },
  },
  // "Eastwatch" (65): Randyll will not kneel, and Drogon burns him at
  // Daenerys's command (the episode's "In the Reach").
  giRandyll65: {
    character: 'randyll-tarly',
    type: { en: 'Sam’s father', it: 'Padre di Sam' },
    summary: {
      en: 'The lord of Horn Hill, who scorned Gilly as a wildling and would have kept her in the kitchens. Taken after the battle in the Reach, Randyll will not bend the knee, and Daenerys has Drogon burn him.',
      it: 'Il lord di Collina del Corno, che ha disprezzato Gilly perché bruta e l’avrebbe tenuta nelle cucine. Preso prigioniero dopo la battaglia nell’Altopiano, Randyll non piega il ginocchio, e Daenerys lo fa bruciare da Drogon.',
    },
  },
  // "The Dragon and the Wolf" (67): they reach Winterfell, where Sam tells
  // Bran of the annulment the diary records.
  giSam67: {
    character: 'samwell-tarly',
    type: { en: 'Lover', it: 'Amante' },
    summary: {
      en: 'Her lover, who brings her and her son to Winterfell. There Sam tells Bran of the annulment recorded in the diary she read him.',
      it: 'Il suo amante, che porta lei e il bambino a Grande Inverno. Lì Sam racconta a Bran dell’annullamento registrato nel diario che lei gli ha letto.',
    },
  },
} satisfies Record<string, Relationship>

const riverlands6 = {
  // Dagmer, the show: "The Red Woman" (51), Theon and Luwin typed for the
  // stage, the scenes as at "Mhysa" (30).
  dagTheon51: {
    character: 'theon-greyjoy',
    type: { en: 'Former commander', it: 'Ex comandante' },
    summary: {
      en: 'The prince he once served. When the ironmen turned on Theon, Dagmer knocked him out and handed him over to the Boltons.',
      it: 'Il principe che un tempo serviva. Quando gli uomini di ferro si sono rivoltati contro Theon, Dagmer lo ha tramortito e consegnato ai Bolton.',
    },
  },
  dagLuwin51: {
    character: 'luwin',
    type: { en: 'Late maester', it: 'Defunto maestro' },
    summary: {
      en: 'The late maester of Winterfell, who tried to stop the ironmen from taking Theon. Dagmer stabbed him with a spear.',
      it: 'Il defunto maestro di Grande Inverno, che ha cercato di impedire agli uomini di ferro di prendere Theon. Dagmer lo ha trafitto con una lancia.',
    },
  },
  balYara52: {
    character: 'asha-greyjoy',
    type: { en: 'Daughter', it: 'Figlia' },
    summary: {
      en: 'His daughter, who reads him the news that the Glovers have retaken Deepwood Motte and urges him to end the war. Balon tells Yara to obey him, or he will make another heir.',
      it: 'Sua figlia, che gli legge la notizia che i Glover hanno ripreso Deepwood Motte e lo esorta a porre fine alla guerra. Balon dice a Yara di obbedirgli, o si farà un altro erede.',
    },
  },
  balTheon52: {
    character: 'theon-greyjoy',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His son, whom the Boltons held and maimed. Balon would not bargain for Theon, and blames Yara’s raid to free her brother for the men it cost.',
      it: 'Suo figlio, che i Bolton hanno tenuto prigioniero e mutilato. Balon non ha voluto trattare per Theon, e rimprovera a Yara gli uomini persi nell’assalto per liberare il fratello.',
    },
  },
  // Older stale cards (#2716): Balon dies in "Home" (52).
  ashBalon52: {
    character: 'balon-greyjoy',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'Her father, then king, who would not end the war in the North and was killed on a bridge at Pyke. At the funeral Yara swears to find the killer, but the priest tells her the kingsmoot must choose the next ruler.',
      it: 'Suo padre, allora re, che non ha voluto porre fine alla guerra nel Nord ed è stato ucciso su un ponte di Pyke. Al funerale Yara giura di trovare l’assassino, ma il sacerdote le dice che il prossimo sovrano dovrà sceglierlo l’acclamazione di re.',
    },
  },
  ashTheon52: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, whom she found caged in Ramsay’s kennels. Theon would not come, so Yara left without her brother and told her men that Theon was dead.',
      it: 'Suo fratello, che lei ha trovato in gabbia nei canili di Ramsay. Theon non ha voluto venire, così Yara se ne è andata senza il fratello e ha detto ai propri uomini che Theon era morto.',
    },
  },
  ashRamsay52: {
    character: 'ramsay-snow',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Roose Bolton’s son, who sent her father a piece of Theon in a box. Ramsay’s men and hounds drove her ironborn out of the Dreadfort.',
      it: 'Il figlio di Roose Bolton, che ha mandato a Balon un pezzo di Theon in una scatola. Gli uomini e i cani di Ramsay hanno cacciato da Forte Terrore Yara e gli uomini di ferro venuti con lei.',
    },
  },
  ashTheon54: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, back at Pyke after escaping Ramsay. Yara is angry that Theon would not leave the Dreadfort with her, but Theon says he does not want the crown and will help Yara win it.',
      it: 'Suo fratello, tornato a Pyke dopo essere fuggito da Ramsay. Yara è arrabbiata perché Theon non ha voluto lasciare Forte Terrore con lei, ma Theon dice di non volere la corona e di voler aiutare Yara a ottenerla.',
    },
  },
  ashEuron55: {
    character: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who admits killing Balon and wins the kingsmoot over her by promising to marry Daenerys. Yara, Theon and their loyalists flee with much of the Iron Fleet, and Euron calls for ships to hunt them down.',
      it: 'Suo zio, che ammette di aver ucciso Balon e vince contro di lei l’acclamazione di re promettendo di sposare Daenerys. Yara, Theon e i loro fedeli fuggono con gran parte della Flotta di Ferro, ed Euron ordina di costruire navi per dar loro la caccia.',
    },
  },
  ashTheon55: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, who speaks for her claim at the kingsmoot. When the ironborn choose Euron, Theon flees with Yara and the best ships.',
      it: 'Suo fratello, che all’acclamazione di re sostiene la pretesa di Yara. Quando gli uomini di ferro scelgono Euron, Theon fugge con Yara e le navi migliori.',
    },
  },
  // Older stale cards (#2716): Balon dies in "Home" (52).
  ashBalon55: {
    character: 'balon-greyjoy',
    type: { en: 'Late father', it: 'Padre defunto' },
    summary: {
      en: 'Her father, then king, killed on a bridge at Pyke. At the kingsmoot Euron admits the killing.',
      it: 'Suo padre, allora re, ucciso su un ponte di Pyke. All’acclamazione di re Euron ammette di averlo ucciso.',
    },
  },
  ashAeron55: {
    character: 'aeron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, the priest, who told her at Balon’s funeral that the kingsmoot must choose the next ruler. Aeron takes Euron into the sea to be drowned by custom, and once Euron revives, Aeron crowns him king.',
      it: 'Suo zio, il sacerdote, che al funerale di Balon le ha detto che il prossimo sovrano doveva sceglierlo l’acclamazione di re. Aeron porta Euron in mare per annegarlo secondo l’usanza, e quando Euron torna in vita Aeron lo incorona re.',
    },
  },
  aerEuron55: {
    character: 'euron-greyjoy',
    type: { en: 'King', it: 'Re' },
    summary: {
      en: 'His brother, whom the ironborn choose over Yara at the kingsmoot. Aeron takes Euron into the sea to be drowned by custom. Once Euron revives, Aeron crowns him king.',
      it: 'Il fratello, che all’acclamazione di re gli uomini di ferro preferiscono a Yara. Aeron porta Euron in mare per annegarlo secondo l’usanza. Quando Euron torna in vita, Aeron lo incorona re.',
    },
  },
  aerEuron72: {
    character: 'euron-greyjoy',
    type: { en: 'Late king', it: 'Re defunto' },
    summary: {
      en: 'His brother, whom the ironborn choose over Yara at the kingsmoot. Aeron takes Euron into the sea to be drowned by custom. Once Euron revives, Aeron crowns him king.',
      it: 'Il fratello, che all’acclamazione di re gli uomini di ferro preferiscono a Yara. Aeron porta Euron in mare per annegarlo secondo l’usanza. Quando Euron torna in vita, Aeron lo incorona re.',
    },
  },
  aerYara55: {
    character: 'asha-greyjoy',
    type: { en: 'Niece', it: 'Nipote' },
    summary: {
      en: 'Balon’s daughter. At Balon’s funeral Aeron told Yara that the kingsmoot must choose the next ruler. She claims the throne there, and flees with Theon when Euron is chosen.',
      it: 'La figlia di Balon. Al funerale di Balon Aeron ha detto a Yara che il prossimo sovrano doveva sceglierlo l’acclamazione di re. Yara reclama lì il trono, e fugge con Theon quando viene scelto Euron.',
    },
  },
  aerTheon55: {
    character: 'theon-greyjoy',
    type: { en: 'Nephew', it: 'Nipote' },
    summary: {
      en: 'Balon’s son, who backs his sister at the kingsmoot and flees with Yara when Euron is chosen.',
      it: 'Il figlio di Balon, che all’acclamazione di re sostiene la sorella e fugge con Yara quando viene scelto Euron.',
    },
  },
  // Older stale cards (#2716): Balon dies in "Home" (52).
  aerBalon55: {
    character: 'balon-greyjoy',
    type: { en: 'Late brother', it: 'Fratello defunto' },
    summary: {
      en: 'His brother, then king, whose funeral Aeron led. At the kingsmoot Euron admits to killing Balon.',
      it: 'Il fratello, allora re, di cui Aeron ha celebrato il funerale. All’acclamazione di re Euron ammette di aver ucciso Balon.',
    },
  },
  dagTheon272: {
    character: 'theon-greyjoy',
    type: { en: 'Former commander', it: 'Ex comandante' },
    summary: {
      en: 'The prince who sent him against Torrhen’s Square, where Dagmer lost the fight and led the survivors back toward the coast.',
      it: 'Il principe che lo ha mandato contro Piazza di Torrhen, dove Dagmer ha perso lo scontro e ha riportato i superstiti verso la costa.',
    },
  },
  dagAsha272: {
    character: 'asha-greyjoy',
    type: { en: 'Balon’s daughter', it: 'Figlia di Balon' },
    summary: {
      en: 'Balon’s daughter, who learned before Theon that Dagmer was leading the survivors back to the coast.',
      it: 'La figlia di Balon, che ha saputo prima di Theon che Dagmer stava riportando i superstiti verso la costa.',
    },
  },
  dagRodrik272: {
    character: 'rodrik-cassel',
    type: { en: 'Late castellan', it: 'Castellano defunto' },
    summary: {
      en: 'The castellan of Winterfell, whom the siege at Torrhen’s Square drew out of the castle. Rodrik was later killed at Winterfell.',
      it: 'Il castellano di Grande Inverno, che l’assedio di Piazza di Torrhen ha attirato fuori dal castello. Rodrik è stato poi ucciso a Grande Inverno.',
    },
  },
  briJaime58: {
    character: 'jaime-lannister',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    summary: {
      en: 'Jaime, who leads the siege of Riverrun. He grants the Blackfish safe passage north if the castle yields by nightfall, and tells Brienne to keep Oathkeeper. As Brienne rows away from the fallen castle, Jaime waves to her.',
      it: 'Jaime, che guida l’assedio di Delta delle Acque. Concede al Pesce Nero di passare verso nord se il castello si arrende entro il tramonto, e dice a Brienne di tenere Giuramento. Mentre Brienne si allontana a remi dal castello caduto, Jaime la saluta con la mano.',
    },
  },
  briBrynden58: {
    character: 'brynden-tully',
    type: { en: 'Sansa’s late great-uncle', it: 'Prozio defunto di Sansa' },
    summary: {
      en: 'Sansa’s great-uncle, who would not give up Riverrun or ride north for Sansa. As the castle fell, Brynden put Brienne and Podrick in a boat and stayed to fight, and was killed.',
      it: 'Il prozio di Sansa, che non ha voluto cedere Delta delle Acque né andare a nord per Sansa. Alla caduta del castello Brynden ha fatto salire Brienne e Podrick su una barca ed è rimasto a combattere, finché non è stato ucciso.',
    },
  },
  briSansa58: {
    character: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    summary: {
      en: 'The lady she serves, who sent Brienne to Riverrun with a letter for the Blackfish. Brienne has Podrick send Sansa word that the Blackfish will not help.',
      it: 'La lady che serve, che ha mandato Brienne a Delta delle Acque con una lettera per il Pesce Nero. Brienne fa mandare a Sansa la notizia che il Pesce Nero non aiuterà.',
    },
  },
  briPodrick58: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, who comes with her to Riverrun and rows away with her as the castle falls.',
      it: 'Il suo scudiero, che va con lei a Delta delle Acque e si allontana con lei a remi mentre il castello cade.',
    },
  },
  briJaime320: {
    character: 'jaime-lannister',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    summary: {
      en: 'The Kingslayer, who sent her after Sansa with Oathkeeper. Her face bandaged, Brienne finds Jaime at Pennytree and says she has found Sansa. Jaime must come with her alone, Brienne says, or the Hound will kill the girl.',
      it: 'Lo Sterminatore di re, che ha mandato Brienne a cercare Sansa con Giuramento. Con il viso bendato, Brienne trova Jaime a Pennytree e dice di aver trovato Sansa. Jaime deve seguirla da solo, dice Brienne, o il Mastino ucciderà la ragazza.',
    },
  },
  briCatelyn320: {
    character: 'catelyn-stark',
    type: { en: 'Judge', it: 'Giudice' },
    summary: {
      en: 'The lady Brienne served, back from the grave as Lady Stoneheart. Lady Stoneheart told Brienne to kill Jaime or hang. When Brienne would not choose, Lady Stoneheart ordered her hanged with Podrick and Hyle.',
      it: 'La lady che Brienne serviva, tornata dalla tomba come Lady Stoneheart. Lady Stoneheart ha posto Brienne davanti a una scelta: uccidere Jaime o essere impiccata. Quando Brienne non ha scelto, Lady Stoneheart ha ordinato di impiccarla insieme a Podrick e Hyle.',
    },
  },
  briPodrick320: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Tyrion’s squire, who was taken with her and faced the noose without a word.',
      it: 'Lo scudiero di Tyrion, preso prigioniero con lei, che ha affrontato il cappio senza una parola.',
    },
  },
  briHyle320: {
    character: 'hyle-hunt',
    type: { en: 'Knight taken with her', it: 'Cavaliere preso con lei' },
    summary: {
      en: 'The knight who rode with her, taken with her and Podrick. Hyle begged for mercy as the nooses went round their necks.',
      it: 'Il cavaliere che viaggiava con lei, preso insieme a lei e a Podrick. Hyle ha chiesto pietà mentre i cappi si stringevano al collo dei tre.',
    },
  },
} satisfies Record<string, Relationship>

// Season 7 at Winterfell and in the North (#2615), the show alone: every
// snapshot is `source: 'episode'`, its chapter, 344, only ordering it
// (Game of Thrones Wiki, the synopses of episodes 61 to 67).
const north7 = {
  // Brienne, the show: Winterfell in "Dragonstone" (61), "The Spoils of
  // War" (64) and "Beyond the Wall" (66), and the Dragonpit in "The Dragon
  // and the Wolf" (67).
  briSansa61: {
    character: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    summary: {
      en: 'The lady she serves, now the Lady of Winterfell. Brienne sees Littlefinger with Sansa and walks over, then asks why he is still at Winterfell.',
      it: 'La lady che serve, ora lady di Grande Inverno. Brienne vede Ditocorto con Sansa e si avvicina, poi le chiede perché lui sia ancora a Grande Inverno.',
    },
  },
  briPodrick61: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, whom she trains with the sword in Winterfell’s yard. He struggles to keep up.',
      it: 'Il suo scudiero, che lei addestra con la spada nel cortile di Grande Inverno. Lui fatica a tenere il passo.',
    },
  },
  briPetyr61: {
    character: 'petyr-baelish',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Littlefinger, who stays on at Winterfell. When Brienne walks over to Sansa, he leaves.',
      it: 'Ditocorto, che resta a Grande Inverno. Quando Brienne si avvicina a Sansa, lui se ne va.',
    },
  },
  briArya64: {
    character: 'arya-stark',
    type: { en: 'Catelyn’s daughter', it: 'Figlia di Catelyn' },
    summary: {
      en: 'Catelyn’s younger daughter, back at Winterfell when Brienne meets her. Arya asks to spar with her, and the two fight to a draw, each with a blade at the other’s throat.',
      it: 'La figlia più piccola di Catelyn, che Brienne incontra al suo ritorno a Grande Inverno. Arya le chiede di battersi con lei, e le due finiscono alla pari, ognuna con una lama alla gola dell’altra.',
    },
  },
  briPodrick64: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire. When they see Catelyn’s three children together, he tells her Catelyn would be proud of her.',
      it: 'Il suo scudiero. Quando vedono insieme i tre figli di Catelyn, lui le dice che Catelyn sarebbe fiera di lei.',
    },
  },
  briSansa66: {
    character: 'sansa-stark',
    type: { en: 'Lady she serves', it: 'Lady che serve' },
    summary: {
      en: 'The lady she serves, who sends Brienne to King’s Landing in her place to answer a letter from Cersei. Brienne warns her about Littlefinger and offers to leave Podrick with her; Sansa says she can look after herself.',
      it: 'La lady che serve, che la manda ad Approdo del Re al posto suo per rispondere a una lettera di Cersei. Brienne la mette in guardia da Ditocorto e le offre di lasciarle Podrick; Sansa risponde che sa badare a sé stessa.',
    },
  },
  briSansa73: {
    character: 'sansa-stark',
    type: { en: 'Lady she served', it: 'Lady che serviva' },
    summary: {
      en: 'The lady she served, who sends Brienne to King’s Landing in her place to answer a letter from Cersei. Brienne warns her about Littlefinger and offers to leave Podrick with her; Sansa says she can look after herself.',
      it: 'La lady che serviva, che la manda ad Approdo del Re al posto suo per rispondere a una lettera di Cersei. Brienne la mette in guardia da Ditocorto e le offre di lasciarle Podrick; Sansa risponde che sa badare a sé stessa.',
    },
  },
  briJaime67: {
    character: 'jaime-lannister',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    summary: {
      en: 'Jaime, at the meeting in the Dragonpit. When Cersei walks out, Brienne begs him to make her see that the dead matter more than houses and thrones. He does not disagree, but walks away, not knowing what he could say to her.',
      it: 'Jaime, all’incontro alla Fossa del Drago. Quando Cersei se ne va, Brienne lo supplica di farle capire che i morti contano più delle casate e dei troni. Lui non le dà torto, ma si allontana: non sa che cosa potrebbe dire a Cersei.',
    },
  },
  briSandor67: {
    character: 'sandor-clegane',
    type: { en: 'Old opponent', it: 'Vecchio avversario' },
    summary: {
      en: 'The Hound, whom she once fought over Arya. On the way to the Dragonpit the two agree that each fought to protect her, and Brienne tells him that Arya no longer needs looking after.',
      it: 'Il Mastino, contro cui un tempo Brienne si è battuta per Arya. Mentre vanno alla Fossa del Drago, i due convengono di essersi battuti entrambi per proteggerla, e Brienne gli dice che Arya non ha più bisogno di essere protetta.',
    },
  },
  briPodrick67: {
    character: 'podrick-payne',
    type: { en: 'Squire', it: 'Scudiero' },
    summary: {
      en: 'Her squire, who comes with her to King’s Landing for the meeting at the Dragonpit.',
      it: 'Il suo scudiero, che la accompagna ad Approdo del Re per l’incontro alla Fossa del Drago.',
    },
  },
  // Meera, the show: Castle Black in "Dragonstone" (61), Winterfell in "The
  // Queen's Justice" (63), her farewell in "The Spoils of War" (64).
  meBran61: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she protects. Meera brings Bran to the gate of Castle Black, where the Night’s Watch takes them in.',
      it: 'Il ragazzo che protegge. Meera porta Bran al cancello di Castello Nero, dove i Guardiani della notte li accolgono.',
    },
  },
  meEdd61: {
    character: 'eddison-tollett',
    type: {
      en: 'Acting Lord Commander',
      it: 'Lord Comandante facente funzione',
    },
    summary: {
      en: 'The head of the Night’s Watch, who asks who they are at the gate. Meera gives their names, and Edd lets them in once Bran speaks of the battles Edd lived through.',
      it: 'Il capo dei Guardiani della notte, che al cancello chiede chi siano. Meera dice i loro nomi, ed Edd li fa entrare quando Bran parla delle battaglie a cui Edd è sopravvissuto.',
    },
  },
  meEdd70: {
    character: 'eddison-tollett',
    type: {
      en: 'Late acting Lord Commander',
      it: 'Defunto Lord Comandante facente funzione',
    },
    summary: {
      en: 'Edd, then head of the Night’s Watch, who asks who they are at the gate. Meera gives their names, and Edd lets them in once Bran speaks of the battles Edd lived through.',
      it: 'Edd, allora capo dei Guardiani della notte, che al cancello chiede chi siano. Meera dice i loro nomi, ed Edd li fa entrare quando Bran parla delle battaglie a cui Edd è sopravvissuto.',
    },
  },
  meBran63: {
    character: 'bran-stark',
    type: { en: 'Boy she protects', it: 'Ragazzo che protegge' },
    summary: {
      en: 'The boy she protects. Meera brings him home to Winterfell, where his sister Sansa is waiting.',
      it: 'Il ragazzo che protegge. Meera lo riporta a casa, a Grande Inverno, dove c’è sua sorella Sansa.',
    },
  },
  meBran64: {
    character: 'bran-stark',
    type: { en: 'Former companion', it: 'Ex compagno di viaggio' },
    summary: {
      en: 'Bran, whom she brought safe to Winterfell. Meera comes to say goodbye: she is going home to her family before the dead come. When he only thanks her, she tells him that he died in the cave, and leaves.',
      it: 'Bran, che Meera ha portato in salvo a Grande Inverno. Meera viene a salutarlo: torna dalla sua famiglia prima che arrivino i morti. Quando lui si limita a ringraziarla, lei gli dice che è morto nella grotta, e se ne va.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, the war in the south (#2618): Randyll's season-7 snapshots, the
 * show's alone. "Stormborn" (62): Cersei's court and Jaime's offer.
 * "The Queen's Justice" (63): he leads the army that takes Highgarden with
 * Jaime and Bronn. "The Spoils of War" (64): the grain, the stragglers and
 * the Dothraki charge. "Eastwatch" (65): he will not kneel to Daenerys, and
 * Drogon burns him with Dickon; he keeps these cards. Every fact is from the
 * Game of Thrones Wiki's pages of the four episodes and of Randyll Tarly,
 * read through its API; chapter 344 only orders each entry. No season-7
 * scene ties him to Sam, so his season-6 card on Sam is carried.
 */
const south7 = {
  raCersei62: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen, who calls the lords of the Reach to King’s Landing and asks them not to follow House Tyrell to Daenerys. Randyll points out that Daenerys has three dragons, and Qyburn says he is working on an answer.',
      it: 'La regina, che convoca ad Approdo del Re i lord dell’Altopiano e chiede loro di non seguire Casa Tyrell al fianco di Daenerys. Randyll le fa notare che Daenerys ha tre draghi, e Qyburn risponde che sta lavorando a una soluzione.',
    },
  },
  raJaime62: {
    character: 'jaime-lannister',
    type: { en: 'The queen’s commander', it: 'Comandante della regina' },
    summary: {
      en: 'Cersei’s brother, who sees Randyll alone and wants him as his general. Randyll is loath to break his oath to House Tyrell or to trust the Lannisters. Jaime reminds him of his oath to the Iron Throne, and promises that he will be Warden of the South.',
      it: 'Il fratello di Cersei, che parla in privato con Randyll e lo vuole come suo generale. Randyll è restio a rompere il giuramento a Casa Tyrell e a fidarsi dei Lannister. Jaime gli ricorda il giuramento al Trono di Spade, e gli promette che sarà Protettore del Sud.',
    },
  },
  raOlenna62: {
    character: 'olenna-tyrell',
    type: { en: 'Liege lady', it: 'Signora' },
    summary: {
      en: 'Olenna Tyrell, to whose house the Tarlys are sworn. She has sided with Daenerys, and Jaime reminds Randyll that she is bringing a foreign army into Westeros.',
      it: 'Olenna Tyrell, alla cui casata i Tarly hanno giurato fedeltà. Si è schierata con Daenerys, e Jaime ricorda a Randyll che sta portando a Westeros un esercito straniero.',
    },
  },
  raDickon62: {
    character: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His younger son, who stands beside him at Cersei’s court in King’s Landing.',
      it: 'Il figlio minore, al suo fianco alla corte di Cersei ad Approdo del Re.',
    },
  },
  raJaime63: {
    character: 'jaime-lannister',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'Cersei’s brother, whom Randyll has joined. With Bronn, the two lead the army that takes Highgarden from House Tyrell.',
      it: 'Il fratello di Cersei, con cui Randyll si è schierato. Con Bronn guidano l’esercito che prende Alto Giardino a Casa Tyrell.',
    },
  },
  raOlenna63: {
    character: 'olenna-tyrell',
    type: { en: 'Former liege lady', it: 'Ex signora' },
    summary: {
      en: 'Olenna Tyrell, whose bannerman Randyll was. He left her for the queen, and helped lead the army that took Highgarden.',
      it: 'Olenna Tyrell, di cui Randyll era alfiere. L’ha lasciata per la regina, e ha aiutato a guidare l’esercito che ha preso Alto Giardino.',
    },
  },
  raDickon63: {
    character: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His younger son, at his side when Jaime’s army takes Highgarden.',
      it: 'Il figlio minore, al suo fianco quando l’esercito di Jaime prende Alto Giardino.',
    },
  },
  raJaime64: {
    character: 'jaime-lannister',
    type: { en: 'Commander', it: 'Comandante' },
    summary: {
      en: 'Cersei’s brother, who leads the army back from Highgarden with its spoils. Randyll wants the grain wagons hurried over the river and the stragglers flogged; Jaime would warn them first. When the Dothraki charge, the two rally the lines.',
      it: 'Il fratello di Cersei, che riporta da Alto Giardino l’esercito con il bottino. Randyll vuole che i carri di grano attraversino in fretta il fiume e che i ritardatari siano frustati; Jaime preferisce avvertirli prima. Alla carica dei dothraki, i due serrano le file.',
    },
  },
  raDickon64: {
    character: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His younger son, who after Highgarden, his first battle, gathers the Reach’s grain with him, and fights the Dothraki when they fall on the army.',
      it: 'Il figlio minore, che dopo Alto Giardino, la sua prima battaglia, raccoglie con lui il grano dell’Altopiano, e combatte contro i dothraki quando attaccano l’esercito.',
    },
  },
  raDaenerys65: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    summary: {
      en: 'The Targaryen queen whose Dothraki and dragon broke the Lannister army. Randyll will not bend the knee to her, nor go to the Wall as Tyrion proposes, since she is not his queen. She has Drogon burn him and his son.',
      it: 'La regina Targaryen i cui dothraki e il cui drago hanno travolto l’esercito dei Lannister. Randyll non piega il ginocchio davanti a lei, né accetta la Barriera proposta da Tyrion, perché lei non è la sua regina. Daenerys fa bruciare da Drogon lui e suo figlio.',
    },
  },
  raDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen who sentenced him', it: 'Regina che lo ha condannato' },
    summary: {
      en: 'Daenerys Targaryen, whose Dothraki and dragon broke the Lannister army. Randyll will not bend the knee to her, nor go to the Wall as Tyrion proposes, since she is not his queen. She has Drogon burn him and his son.',
      it: 'Daenerys Targaryen, i cui dothraki e il cui drago hanno travolto l’esercito dei Lannister. Randyll non piega il ginocchio davanti a lei, né accetta la Barriera proposta da Tyrion, perché lei non è la sua regina. Daenerys fa bruciare da Drogon lui e suo figlio.',
    },
  },
  raTyrion65: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'Daenerys’s Hand. He reminds Randyll how recently he swore to Cersei, who destroyed House Tyrell; Randyll calls him a kinslayer who brings savages to Westeros. Tyrion asks that he be sent to the Wall, then that father and son be held in cells.',
      it: 'Il Primo Cavaliere di Daenerys. Ricorda a Randyll da quanto poco ha giurato fedeltà a Cersei, che ha distrutto Casa Tyrell; Randyll lo chiama parricida e lo accusa di portare selvaggi a Westeros. Tyrion propone di mandarlo alla Barriera, poi di tenere padre e figlio in cella.',
    },
  },
  raTyrion73: {
    character: 'tyrion-lannister',
    type: {
      en: 'Former Hand of the Queen',
      it: 'Ex Primo Cavaliere della regina',
    },
    summary: {
      en: 'Tyrion, then Daenerys’s Hand. He reminds Randyll how recently he swore to Cersei, who destroyed House Tyrell; Randyll calls him a kinslayer who brings savages to Westeros. Tyrion asks that he be sent to the Wall, then that father and son be held in cells.',
      it: 'Tyrion, allora Primo Cavaliere di Daenerys. Ricorda a Randyll da quanto poco ha giurato fedeltà a Cersei, che ha distrutto Casa Tyrell; Randyll lo chiama parricida e lo accusa di portare selvaggi a Westeros. Tyrion propone di mandarlo alla Barriera, poi di tenere padre e figlio in cella.',
    },
  },
  raDickon65: {
    character: 'dickon-tarly',
    type: { en: 'Son', it: 'Figlio' },
    summary: {
      en: 'His younger son. Dickon, like him, refuses to kneel, though Randyll tries to silence him and then nods to him to give way. Holding hands, the two are burned by Drogon.',
      it: 'Il figlio minore. Anche Dickon rifiuta di inginocchiarsi, benché Randyll cerchi di zittirlo e poi con un cenno lo inviti a cedere. Mano nella mano, i due vengono bruciati da Drogon.',
    },
  },
  raCersei65: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen he chose over House Tyrell. Before Daenerys, Randyll says that he already has a queen, and that Cersei at least is of Westeros.',
      it: 'La regina che ha scelto al posto di Casa Tyrell. Davanti a Daenerys, Randyll dice di avere già una regina, e che Cersei almeno è di Westeros.',
    },
  },
  raCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'The queen he chose over House Tyrell. Before Daenerys, Randyll says that he already has a queen, and that Cersei at least is of Westeros.',
      it: 'La regina che ha scelto al posto di Casa Tyrell. Davanti a Daenerys, Randyll dice di avere già una regina, e che Cersei almeno è di Westeros.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, Dragonstone (#2613): the season-7 snapshots of Melisandre, Davos and Yara,
 * returning characters of the Dragonstone group. The show only, from
 * "Stormborn" (62) to "The Dragon and the Wolf" (67); chapter 344, the books'
 * last, only orders each entry. Every fact is from the Game of Thrones
 * Wiki's pages of episodes 61 to 67 (their synopses); the inventory is
 * docs/content-provenance/game-of-thrones-season-7-dragonstone.md.
 */
const dragonstone7 = {
  mlDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    summary: {
      en: 'Daenerys Targaryen, to whom Melisandre comes on Dragonstone. She speaks to the queen of the prince who was promised, and tells her that she has a part to play in the war to come.',
      it: 'Daenerys Targaryen, da cui Melisandre si presenta a Roccia del Drago. Le parla del principe promesso, e le dice che avrà un ruolo nella guerra che verrà.',
    },
  },
  mlDaenerys70: {
    character: 'daenerys-targaryen',
    type: { en: 'Queen she counselled', it: 'Regina a cui ha dato consigli' },
    summary: {
      en: 'Daenerys Targaryen, to whom Melisandre comes on Dragonstone. She speaks to the queen of the prince who was promised, and tells her that she has a part to play in the war to come.',
      it: 'Daenerys Targaryen, da cui Melisandre si presenta a Roccia del Drago. Le parla del principe promesso, e le dice che avrà un ruolo nella guerra che verrà.',
    },
  },
  mlVarys62: {
    character: 'varys',
    type: { en: 'The queen’s adviser', it: 'Consigliere della regina' },
    summary: {
      en: 'The eunuch who advises the queen. He questions Melisandre about her service to Stannis.',
      it: 'L’eunuco che consiglia la regina. Interroga Melisandre sui suoi servigi a Stannis.',
    },
  },
  mlJon62: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'Jon, who banished her. On Dragonstone she tells Daenerys that he too has a part to play, and urges her to meet him.',
      it: 'Jon, che l’ha bandita. A Roccia del Drago Melisandre dice a Daenerys che anche Jon avrà un ruolo, e la esorta a incontrarlo.',
    },
  },
  mlJon68: {
    character: 'jon-snow',
    type: {
      en: 'Man she brought back',
      it: 'Uomo che lei ha riportato in vita',
    },
    summary: {
      en: 'Jon, who banished her. On Dragonstone she tells Daenerys that he too has a part to play, and urges her to meet him.',
      it: 'Jon, che l’ha bandita. A Roccia del Drago Melisandre dice a Daenerys che anche Jon avrà un ruolo, e la esorta a incontrarlo.',
    },
  },
  mlVarys63: {
    character: 'varys',
    type: { en: 'The queen’s adviser', it: 'Consigliere della regina' },
    summary: {
      en: 'The eunuch who advises the queen. As Jon and Davos arrive, she tells Varys she will keep away from them and leave for Volantis, and that she will come back to Westeros to die, as Varys will.',
      it: 'L’eunuco che consiglia la regina. Mentre arrivano Jon e Davos, gli dice che starà lontana da loro e partirà per Volantis, e che tornerà a Westeros a morire, come lui.',
    },
  },
  mlVarys70: {
    character: 'varys',
    type: { en: 'Eunuch', it: 'Eunuco' },
    summary: {
      en: 'The eunuch who advised the queen. As Jon and Davos arrive, Melisandre tells Varys she will keep away from them and leave for Volantis, and that she will come back to Westeros to die, as Varys will.',
      it: 'L’eunuco che consigliava la regina. Mentre arrivano Jon e Davos, Melisandre dice a Varys che starà lontana da loro e partirà per Volantis, e che tornerà a Westeros a morire, come Varys.',
    },
  },
  daJon63: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'His king, whom he accompanies to Dragonstone. Before Daenerys he speaks for Jon, and starts to tell of the mutiny until Jon cuts him off.',
      it: 'Il suo re, che accompagna a Roccia del Drago. Davanti a Daenerys parla in favore di Jon, e comincia a raccontare dell’ammutinamento finché Jon non lo interrompe.',
    },
  },
  daDaenerys63: {
    character: 'daenerys-targaryen',
    type: { en: 'Targaryen queen', it: 'Regina Targaryen' },
    summary: {
      en: 'Daenerys Targaryen, who asks Jon to bend the knee. Davos tells her that it matters little who kneels if they all die to the dead.',
      it: 'Daenerys Targaryen, che chiede a Jon di piegare il ginocchio. Davos le dice che importa poco chi si inginocchia, se poi muoiono tutti per mano dei morti.',
    },
  },
  daMissandei63: {
    character: 'missandei',
    type: { en: 'Queen’s interpreter', it: 'Interprete della regina' },
    summary: {
      en: 'The queen’s interpreter, who meets him and Jon on the beach. On the walk up to the castle she tells him she comes from Naath.',
      it: 'L’interprete della regina, che accoglie lui e Jon sulla spiaggia. Salendo al castello gli racconta di venire da Naath.',
    },
  },
  daJon64: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'His king. Davos tells Jon he seems taken with the queen; Jon answers that the North needs her.',
      it: 'Il suo re. Davos dice a Jon che la regina sembra piacergli; Jon risponde che il Nord ha bisogno di lei.',
    },
  },
  daMissandei64: {
    character: 'missandei',
    type: { en: 'Queen’s interpreter', it: 'Interprete della regina' },
    summary: {
      en: 'The queen’s interpreter. She tells him that slavers took her from Naath, and that she serves Daenerys by choice.',
      it: 'L’interprete della regina. Gli racconta che i mercanti di schiavi l’hanno portata via da Naath, e che serve Daenerys per scelta.',
    },
  },
  daMissandei71: {
    character: 'missandei',
    type: { en: 'Late interpreter', it: 'Interprete defunta' },
    summary: {
      en: 'Missandei, then the queen’s interpreter. She tells him that slavers took her from Naath, and that she serves Daenerys by choice.',
      it: 'Missandei, allora interprete della regina. Racconta a Davos che i mercanti di schiavi l’hanno portata via da Naath, e che serve Daenerys per scelta.',
    },
  },
  daGendry65: {
    character: 'gendry',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The smith Davos set free in a rowboat years before. Davos finds him in King’s Landing and takes him to Dragonstone; when gold cloaks stop them on the shore, Gendry kills both.',
      it: 'Il fabbro che Davos ha liberato su una barca a remi anni prima. Davos lo ritrova ad Approdo del Re e lo porta a Roccia del Drago; quando due cappe dorate li fermano sulla riva, Gendry li uccide entrambi.',
    },
  },
  daJon65: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'His king, whom he accompanies to Eastwatch. Davos stays there, saying he would be a liability beyond the Wall.',
      it: 'Il suo re, che accompagna al Forte Orientale. Davos resta lì, dicendo che oltre la Barriera sarebbe solo un peso.',
    },
  },
  daTyrion65: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the Queen', it: 'Primo Cavaliere della regina' },
    summary: {
      en: 'The queen’s Hand, whom Davos smuggles into King’s Landing to meet his brother.',
      it: 'Il Primo Cavaliere della regina, che Davos porta di nascosto ad Approdo del Re per incontrare il fratello.',
    },
  },
  daGendry66: {
    character: 'gendry',
    type: { en: 'Old friend', it: 'Vecchio amico' },
    summary: {
      en: 'The smith he brought from King’s Landing. Gendry runs back to Eastwatch from beyond the Wall and collapses at the gate; Davos has a raven sent to the queen.',
      it: 'Il fabbro che ha portato da Approdo del Re. Gendry torna di corsa al Forte Orientale da oltre la Barriera e crolla al cancello; Davos fa mandare un corvo alla regina.',
    },
  },
  daJon66: {
    character: 'jon-snow',
    type: { en: 'King in the North', it: 'Re del Nord' },
    summary: {
      en: 'His king, who comes back from beyond the Wall half frozen. Davos tends him on the ship.',
      it: 'Il suo re, che torna da oltre la Barriera mezzo congelato. Davos lo cura sulla nave.',
    },
  },
  daJon68: {
    character: 'jon-snow',
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    summary: {
      en: 'Jon, who comes back from beyond the Wall half frozen. Davos tends him on the ship.',
      it: 'Jon, che torna da oltre la Barriera mezzo congelato. Davos lo cura sulla nave.',
    },
  },
  asEuron62: {
    character: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, whose fleet ambushes hers at night. He boards her ship, beats her in a fight and takes her prisoner.',
      it: 'Suo zio, la cui flotta tende un agguato notturno alla sua. Abborda la sua nave, la sconfigge in combattimento e la fa prigioniera.',
    },
  },
  asTheon62: {
    character: 'theon-greyjoy',
    type: { en: 'Brother', it: 'Fratello' },
    summary: {
      en: 'Her brother, whom she names her adviser and guard. When Euron dares him to save her, Theon jumps overboard instead.',
      it: 'Suo fratello, che lei nomina suo consigliere e protettore. Quando Euron lo sfida a salvarla, Theon invece si getta in mare.',
    },
  },
  asEllaria62: {
    character: 'ellaria-sand',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'Ellaria Sand, sailing with Yara’s fleet home to Dorne. The two drink and flirt aboard Yara’s ship until Euron attacks, and Ellaria is taken with her.',
      it: 'Ellaria Sand, che torna a Dorne con la flotta di Yara. Le due bevono e flirtano sulla nave di Yara finché Euron non attacca, ed Ellaria viene catturata con lei.',
    },
  },
  asDaenerys62: {
    character: 'daenerys-targaryen',
    type: { en: 'Ally', it: 'Alleata' },
    summary: {
      en: 'The dragon queen, whom Yara backs with her ships. At the council on Dragonstone Yara urges an attack on King’s Landing at once; on Tyrion’s plan, Yara’s fleet is to take the Dornish home.',
      it: 'La regina dei draghi, che Yara sostiene con le sue navi. Al consiglio a Roccia del Drago Yara vuole attaccare subito Approdo del Re; secondo il piano di Tyrion, la flotta di Yara deve riportare a casa i dorniani.',
    },
  },
  asEuron63: {
    character: 'euron-greyjoy',
    type: { en: 'Uncle', it: 'Zio' },
    summary: {
      en: 'Her uncle, who parades her in chains through King’s Landing and brings her before Cersei.',
      it: 'Suo zio, che la fa sfilare in catene per Approdo del Re e la porta davanti a Cersei.',
    },
  },
  asCersei63: {
    character: 'cersei-lannister',
    type: { en: 'Queen', it: 'Regina' },
    summary: {
      en: 'The queen in King’s Landing, before whom Euron brings Yara and his other captives. She agrees to an alliance with him.',
      it: 'La regina ad Approdo del Re, davanti a cui Euron porta Yara e le altre prigioniere. Accetta un’alleanza con lui.',
    },
  },
  asCersei72: {
    character: 'cersei-lannister',
    type: { en: 'Late queen', it: 'Regina defunta' },
    summary: {
      en: 'Cersei, then queen in King’s Landing, before whom Euron brings Yara and his other captives. She agrees to an alliance with him.',
      it: 'Cersei, allora regina ad Approdo del Re, davanti a cui Euron porta Yara e le altre prigioniere. Accetta un’alleanza con lui.',
    },
  },
  asEllaria63: {
    character: 'ellaria-sand',
    type: { en: 'Fellow prisoner', it: 'Compagna di prigionia' },
    summary: {
      en: 'Ellaria Sand, taken with her and paraded through the streets of King’s Landing.',
      it: 'Ellaria Sand, catturata con lei e fatta sfilare per le strade di Approdo del Re.',
    },
  },
  asEllaria68: {
    character: 'ellaria-sand',
    type: { en: 'Captured with her', it: 'Catturata con lei' },
    summary: {
      en: 'Ellaria Sand, taken with her and paraded through the streets of King’s Landing.',
      it: 'Ellaria Sand, catturata con lei e fatta sfilare per le strade di Approdo del Re.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 7, Beyond the Wall (#2616): a past-tense card on Benjen for Meera's
 * page from his death in "Beyond the Wall" (66), where her season-6 card
 * would carry his intention to go on fighting. The show only; chapter 344
 * only orders it. From the Game of Thrones Wiki's pages of "The Winds of
 * Winter" and "Beyond the Wall (episode)"; the inventory is
 * docs/content-provenance/game-of-thrones-season-7-beyond-the-wall.md.
 */
const beyond7 = {
  meBenjen66: {
    character: 'benjen-stark',
    type: { en: 'Rescuer', it: 'Salvatore' },
    summary: {
      en: 'Bran’s uncle, who saved her and Bran from the dead and brought them to a weirwood near the Wall. Unable to pass the Wall himself, he left them there and rode away.',
      it: 'Lo zio di Bran, che ha salvato lei e Bran dai morti e li ha portati a un albero-diga vicino alla Barriera. Non potendo passare la Barriera, li ha lasciati lì e se n’è andato a cavallo.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Stage 8, Winterfell before the battle (#2642): the season-8 snapshots of
 * the group's returning characters, from "Winterfell" (68) and "A Knight of
 * the Seven Kingdoms" (69). The show only; chapter 344, the books' last, only
 * orders each entry. Every fact is from the Game of Thrones Wiki's synopses of
 * the two episodes; the inventory is
 * docs/content-provenance/game-of-thrones-season-8-winterfell.md. Each card is
 * worded to stay true through "The Iron Throne" (73).
 */
const winterfell8 = {
  briJaime69: {
    character: 'jaime-lannister',
    type: { en: 'Old companion', it: 'Vecchio compagno' },
    summary: {
      en: 'Jaime, who came to Winterfell to fight the dead. When Daenerys put him on trial, Brienne vouched for him: she would not be alive without Jaime, and he had sent her to find Sansa. He asked to serve under her command, and by the fire that night he knighted her.',
      it: 'Jaime, arrivato a Grande Inverno per combattere i morti. Quando Daenerys lo ha messo sotto processo, Brienne ha garantito per lui: senza Jaime lei non sarebbe viva, ed era stato lui a mandarla a cercare Sansa. Jaime ha chiesto di servire sotto il comando di Brienne, e quella sera, davanti al fuoco, l’ha nominata cavaliere.',
    },
  },
  giSam69: {
    character: 'samwell-tarly',
    type: { en: 'Partner', it: 'Compagno' },
    summary: {
      en: 'Sam, the man she loves, who brought her and her son to Winterfell. On the night before the battle the three of them lay in bed together.',
      it: 'Sam, l’uomo che ama, che ha portato lei e il bambino a Grande Inverno. La sera prima della battaglia i tre erano stesi a letto insieme.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 8, the Long Night (#2646): the snapshots of the returning characters
 * of the Long Night group, at "The Long Night" (70), the battle of Winterfell.
 * The show only; chapter 344, the books' last, only orders each entry. Every
 * fact is from the Game of Thrones Wiki's page for the episode (its synopsis
 * and Quotes). Each card is worded to stay true through "The Iron Throne"
 * (73), and the later season-8 snapshots of #2634 carry it.
 */
const longNight8 = {
  mlArya70: {
    character: 'arya-stark',
    type: { en: 'Girl of her prophecy', it: 'Ragazza della sua profezia' },
    summary: {
      en: 'Arya Stark, whom she met with the Brotherhood and told that they would meet again, and that Arya would shut many eyes, blue ones among them. In the great hall of Winterfell, after Beric died saving Arya, Melisandre reminded her of it and asked what one says to the god of death. Arya answered: “Not today.”',
      it: 'Arya Stark. Melisandre l’ha incontrata con la Fratellanza senza vessilli e le ha detto che si sarebbero riviste, e che Arya avrebbe chiuso molti occhi, anche azzurri. Nella sala grande di Grande Inverno, dopo che Beric era morto per salvare Arya, Melisandre le ha ricordato la profezia e le ha chiesto che cosa si dice al dio della morte. Arya ha risposto: “Non oggi”.',
    },
  },
  mlDavos70: {
    character: 'davos-seaworth',
    type: { en: 'Enemy', it: 'Nemico' },
    summary: {
      en: 'Stannis’s former Hand, who swore to kill her over Shireen. When she came to Winterfell just before the battle with the dead, Davos was about to kill her; she told him not to bother, as she would be dead before dawn. At dawn he followed her out of the gates and watched her crumble to dust.',
      it: 'L’ex Primo Cavaliere di Stannis, che aveva giurato di ucciderla per Shireen. Quando Melisandre è arrivata a Grande Inverno poco prima della battaglia contro i morti, Davos stava per ucciderla; lei gli ha detto di lasciar perdere, perché sarebbe morta prima dell’alba. All’alba Davos l’ha seguita fuori dalle porte e l’ha vista ridursi in polvere.',
    },
  },
  daMelisandre70: {
    character: 'melisandre',
    type: { en: 'Enemy', it: 'Nemica' },
    summary: {
      en: 'The red priestess, who admitted she had Shireen burned. Davos swore to kill her if she came back. She came to Winterfell just before the battle with the dead, and told him she would be dead before dawn. At dawn Davos followed her out of the gates and watched her grow old and crumble to dust.',
      it: 'La sacerdotessa rossa, che ha ammesso di aver fatto bruciare Shireen. Davos ha giurato di ucciderla se fosse tornata. Melisandre è arrivata a Grande Inverno poco prima della battaglia contro i morti, e gli ha detto che sarebbe morta prima dell’alba. All’alba Davos l’ha seguita fuori dalle porte e l’ha vista invecchiare e ridursi in polvere.',
    },
  },
  edSamwell70: {
    character: 'samwell-tarly',
    type: { en: 'Fellow brother', it: 'Confratello' },
    summary: {
      en: 'Samwell Tarly, a brother of the Night’s Watch with him at Castle Black. When the dead attacked Winterfell, Edd saved Sam’s life in the retreat, and was stabbed from behind and killed. The Night King raised Edd with the fallen.',
      it: 'Samwell Tarly, un confratello dei Guardiani della notte con lui a Castello Nero. Quando i morti hanno attaccato Grande Inverno, Edd ha salvato la vita a Sam nella ritirata, ed è stato pugnalato alle spalle e ucciso. Il Re della Notte ha poi rianimato Edd insieme agli altri caduti.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 8, the road south and the fall (#2654): the snapshots of Brienne,
 * Drogon and Rhaegal at "The Last of the Starks" (71) and "The Bells" (72).
 * The show only; chapter 344, the books' last, only orders each entry. Every
 * fact is from the Game of Thrones Wiki's synopses of the two episodes; the
 * inventory is docs/content-provenance/game-of-thrones-season-8-road-south.md.
 * Each card is worded to stay true through "The Iron Throne" (73). Rhaegal
 * dies at 71 and Daenerys at 73, so no card gives either a living title.
 */
const roadSouth8 = {
  // "The Last of the Starks" (71): Brienne and Jaime become lovers after the
  // feast; when the raven tells of the ambush, Jaime saddles a horse in the
  // night, and Brienne pleads with him in tears.
  briJaime71: {
    character: 'jaime-lannister',
    type: { en: 'Lover who left her', it: 'Amante che l’ha lasciata' },
    summary: {
      en: 'Jaime, who came to Winterfell to fight the dead. Brienne vouched for him, and he knighted her. After the battle they became lovers, but when word came of the ambush off Dragonstone, Jaime saddled a horse in the night to go back to Cersei. Brienne begged him to stay, and wept as he rode away.',
      it: 'Jaime, arrivato a Grande Inverno per combattere i morti. Brienne ha garantito per lui, e Jaime l’ha nominata cavaliere. Dopo la battaglia sono diventati amanti, ma quando è arrivata la notizia dell’agguato al largo di Roccia del Drago, Jaime ha sellato un cavallo nella notte per tornare da Cersei. Brienne lo ha supplicato di restare, e ha pianto vedendolo partire.',
    },
  },
  // "The Last of the Starks" (71), "Approaching Dragonstone".
  drgRhaegal71: {
    character: 'rhaegal',
    type: { en: 'Brood brother', it: 'Fratello di covata' },
    summary: {
      en: 'The green dragon, unchained by Tyrion, who flew with Drogon against the masters’ fleet. Off Dragonstone, as Rhaegal flew beside Drogon, bolts from Euron Greyjoy’s fleet struck him, and he plunged into the sea and drowned.',
      it: 'Il drago verde, liberato dalle catene da Tyrion, che ha volato con Drogon contro la flotta dei padroni. Al largo di Roccia del Drago, mentre Rhaegal volava accanto a Drogon, i dardi della flotta di Euron Greyjoy lo hanno colpito, e Rhaegal è precipitato in mare ed è annegato.',
    },
  },
  // "The Bells" (72): Drogon burns Varys at Daenerys's command; she rides him
  // against the Iron Fleet and the gates, and burns the city after the
  // bells.
  drgDaenerys72: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Daenerys Targaryen, who sailed from Meereen for Westeros with her three dragons. Riding Drogon, she burned Euron’s fleet in Blackwater Bay and broke through the gates of King’s Landing. When the city’s bells rang in surrender, she burned the city all the same.',
      it: 'Daenerys Targaryen, salpata da Meereen per Westeros con i suoi tre draghi. In groppa a Drogon ha bruciato la flotta di Euron nella Baia delle Acque Nere e ha sfondato le porte di Approdo del Re. Quando le campane della città hanno suonato la resa, Daenerys ha bruciato lo stesso la città.',
    },
  },
  drgVarys72: {
    character: 'varys',
    type: { en: 'Man he burned', it: 'Uomo bruciato da lui' },
    summary: {
      en: 'Varys, who had betrayed Daenerys. On the shore of Dragonstone, at her command, Drogon burned him.',
      it: 'Varys, che aveva tradito Daenerys. Sulla spiaggia di Roccia del Drago, su ordine di Daenerys, Drogon lo ha bruciato.',
    },
  },
  // "The Last of the Starks" (71): Rhaegal flies with Daenerys on Drogon
  // toward Dragonstone when the bolts strike.
  rhgDaenerys71: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Daenerys Targaryen, who hatched him and brought him to Westeros. At Winterfell she had Jon Snow ride him. Off Dragonstone, as Rhaegal flew beside her and Drogon, bolts from Euron Greyjoy’s fleet brought him down into the sea, where he drowned.',
      it: 'Daenerys Targaryen, che lo ha fatto schiudere e lo ha portato a Westeros. A Grande Inverno Daenerys ha fatto cavalcare Rhaegal a Jon Snow. Al largo di Roccia del Drago, mentre Rhaegal volava accanto a lei e a Drogon, i dardi della flotta di Euron Greyjoy hanno colpito Rhaegal, che è precipitato in mare ed è annegato.',
    },
  },
  // "The Last of the Starks" (71): bolts in the chest, the wing and the
  // throat.
  rhgEuron71: {
    character: 'euron-greyjoy',
    type: {
      en: 'Man whose fleet killed him',
      it: 'Uomo la cui flotta lo ha ucciso',
    },
    summary: {
      en: 'Euron Greyjoy, whose ships lay in wait off Dragonstone, armed with giant scorpions. Their bolts struck Rhaegal in the chest, the wing and the throat.',
      it: 'Euron Greyjoy, le cui navi aspettavano al largo di Roccia del Drago, armate di enormi scorpioni. I loro dardi hanno colpito Rhaegal al petto, a un’ala e alla gola.',
    },
  },
} satisfies Record<string, Relationship>

/**
 * Season 8, the aftermath (#2658): the snapshots of Drogon, Brienne, Davos
 * and Yara at "The Iron Throne" (73), the show's last episode. The show only;
 * chapter 344, the books' last, only orders each entry. Every fact is from
 * the Game of Thrones Wiki's synopsis of the episode (revision 742992);
 * earlier facts a card repeats come from the cards it replaces. The
 * inventory is docs/content-provenance/game-of-thrones-season-8-aftermath.md.
 * Daenerys dies here and Jaime at 72, so no card gives them a living title.
 */
const aftermath8 = {
  // "Queen of the ashes": Drogon lands with Daenerys at the gates; after Jon
  // kills her, Drogon tries to wake her, melts the Iron Throne and flies away
  // with her body. Replaces `roadSouth8.drgDaenerys72`.
  drgDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Mother', it: 'Madre' },
    summary: {
      en: 'Daenerys Targaryen. Riding Drogon, she burned Euron’s fleet and King’s Landing, and Drogon brought her to the city gates, where she addressed her army. When Jon killed Daenerys in the throne room, Drogon tried to wake her, then melted the Iron Throne with his fire and flew away with her body.',
      it: 'Daenerys Targaryen. In groppa a Drogon Daenerys ha bruciato la flotta di Euron e Approdo del Re, e Drogon l’ha portata alle porte della città, dove Daenerys ha parlato all’esercito. Quando Jon ha ucciso Daenerys nella sala del trono, Drogon ha cercato di svegliarla, poi ha fuso il Trono di Spade con il suo fuoco ed è volato via con il corpo di Daenerys.',
    },
  },
  // "Queen of the ashes": Drogon rises from the ash before Jon and goes back
  // to sleep; after Daenerys's death he roars at Jon but burns the throne
  // instead.
  drgJon73: {
    character: 'jon-snow',
    type: { en: 'Man he spared', it: 'Uomo risparmiato da lui' },
    summary: {
      en: 'Jon Snow. In the ruins of the Red Keep Drogon rose from the ash before Jon, then went back to sleep. After Jon killed Daenerys, Drogon roared at Jon but did not burn him, and turned his fire on the Iron Throne instead.',
      it: 'Jon Snow. Tra le rovine della Fortezza Rossa Drogon è emerso dalla cenere davanti a Jon, poi si è riaddormentato. Dopo che Jon ha ucciso Daenerys, Drogon ha ruggito contro Jon ma non lo ha bruciato, e ha rivolto il suo fuoco contro il Trono di Spade.',
    },
  },
  // "A dream of spring": Brienne, the first Lady Commander of Bran's
  // Kingsguard, finishes Jaime's entry in the White Book, writing that he
  // died protecting his queen. Earlier facts from `roadSouth8.briJaime71`.
  briJaime73: {
    character: 'jaime-lannister',
    type: { en: 'Late lover', it: 'Amante defunto' },
    summary: {
      en: 'Jaime Lannister, who knighted her at Winterfell and became her lover, then rode back to Cersei. As Lady Commander of King Bran’s Kingsguard, Brienne finished Jaime’s entry in the White Book, writing that Jaime had died protecting his queen.',
      it: 'Jaime Lannister, che l’ha nominata cavaliere a Grande Inverno ed è diventato il suo amante, poi è tornato da Cersei. Da Lady Comandante della Guardia reale di re Bran, Brienne ha completato la voce di Jaime nel Libro Bianco, scrivendo che Jaime era morto proteggendo la sua regina.',
    },
  },
  // "The Great Council": Brienne is among those at the Dragonpit; "A dream of
  // spring": she is the first Lady Commander of Bran's Kingsguard, and comes
  // to the small council with him.
  briBran73: {
    character: 'bran-stark',
    type: { en: 'King she guards', it: 'Re che protegge' },
    summary: {
      en: 'Bran Stark, Eddard’s son, chosen king at the Dragonpit, where Brienne was among the lords and ladies. Brienne became the first Lady Commander of King Bran’s Kingsguard, and came with him to the small council.',
      it: 'Bran Stark, figlio di Eddard, scelto come re alla Fossa del Drago, dove c’era anche Brienne. Brienne è diventata la prima Lady Comandante della Guardia reale di re Bran, ed è arrivata con lui al concilio ristretto.',
    },
  },
  // "A dream of spring": Podrick, now a knight of the Kingsguard, leaves the
  // small council with King Bran. Replaces `north7.briPodrick73`.
  briPodrick73: {
    character: 'podrick-payne',
    type: {
      en: 'Knight of the Kingsguard',
      it: 'Cavaliere della Guardia reale',
    },
    summary: {
      en: 'Podrick, once her squire, who came with her to King’s Landing for the talks with Cersei at the Dragonpit. Now he is a knight of King Bran’s Kingsguard, which Brienne commands, and he left the small council with the king.',
      it: 'Podrick, un tempo suo scudiero, venuto con lei ad Approdo del Re per l’incontro con Cersei alla Fossa del Drago. Ora Podrick è cavaliere della Guardia reale di re Bran, al comando di Brienne, ed è uscito dal concilio ristretto insieme al re.',
    },
  },
  // "Queen of the ashes": Davos walks the ashes with Jon and defuses Jon's
  // clash with Grey Worm; "The Great Council": Davos urges Grey Worm to find
  // a better way than war, with Jon a prisoner.
  daJon73: {
    character: 'jon-snow',
    type: { en: 'Former King in the North', it: 'Ex Re del Nord' },
    summary: {
      en: 'Jon Snow, whom Davos served when Jon was King in the North. Davos walked through the ash of King’s Landing with Jon, and calmed Jon’s clash with Grey Worm over the Lannister prisoners. At the Dragonpit, with Jon a prisoner of the Unsullied, Davos urged Grey Worm to find a better way than war.',
      it: 'Jon Snow, che Davos ha servito quando Jon era Re del Nord. Davos ha attraversato con Jon le ceneri di Approdo del Re, e ha placato lo scontro tra Jon e Verme Grigio sui prigionieri Lannister. Alla Fossa del Drago, con Jon prigioniero degli Immacolati, Davos ha esortato Verme Grigio a trovare una strada migliore della guerra.',
    },
  },
  // "Queen of the ashes": Davos walks the ashes with Tyrion and Jon; "A dream
  // of spring": on the small council Tyrion gives Davos the rebuilding of the
  // fleet, and Davos asks for the funds. Replaces `dragonstone7.daTyrion73`.
  daTyrion73: {
    character: 'tyrion-lannister',
    type: { en: 'Hand of the King', it: 'Primo Cavaliere del re' },
    summary: {
      en: 'Tyrion, King Bran’s Hand. Davos walked through the ash of King’s Landing with Tyrion and Jon. On King Bran’s small council Tyrion charged Davos, the master of ships, with rebuilding the fleet, and Davos asked for the funds.',
      it: 'Tyrion, Primo Cavaliere di re Bran. Davos ha attraversato le ceneri di Approdo del Re con Tyrion e Jon. Nel concilio ristretto di re Bran Tyrion ha affidato a Davos, maestro delle navi, la ricostruzione della flotta, e Davos ha chiesto i fondi.',
    },
  },
  // "The Great Council": Yara, sworn to Daenerys, sides with Grey Worm and
  // demands Jon's execution; Arya threatens to cut her throat. Replaces
  // `dragonstone7.asDaenerys73`, keeping its opening words and type.
  asDaenerys73: {
    character: 'daenerys-targaryen',
    type: { en: 'Late ally', it: 'Alleata defunta' },
    summary: {
      en: 'Daenerys Targaryen, whom Yara backed with her ships. Yara had sworn to follow her, and after Jon killed Daenerys, Yara sided with Grey Worm at the Dragonpit and demanded that the Unsullied be allowed to execute Jon. Arya threatened to cut Yara’s throat.',
      it: 'Daenerys Targaryen, che Yara sosteneva con le sue navi. Yara aveva giurato di seguirla, e dopo che Jon ha ucciso Daenerys, alla Fossa del Drago Yara si è schierata con Verme Grigio e ha chiesto che gli Immacolati potessero giustiziare Jon. Arya ha minacciato di tagliare la gola a Yara.',
    },
  },
} satisfies Record<string, Relationship>

export const season2Relationships = {
  // Dorne and the Reach (#1971). The show: "Blood of My Blood" (56), his
  // gate, ordered at 344 as Gilly's is. The books, each ordered at his
  // episode gate (56) until the epilogue (344, "The Winds of Winter"):
  // Catelyn II (96), his gate, and Catelyn IV (107) of A Clash of Kings,
  // Brienne III of A Feast for Crows (240), and the epilogue of A Dance
  // with Dragons (344). Melessa, Talla and Dickon are pending, so they have
  // no cards.
  'randyll-tarly': [
    {
      episode: 56,
      chapter: 344,
      source: 'episode',
      value: [dorne6.raSam56, dorne6.raGilly56],
    },
    {
      episode: 56,
      chapter: 96,
      source: 'chapter',
      value: [dorne6.raRenly96, dorne6.raCatelyn96, dorne6.raSam96],
    },
    {
      episode: 56,
      chapter: 107,
      source: 'chapter',
      value: [dorne6.raRenly107, dorne6.raSam96],
    },
    {
      episode: 56,
      chapter: 240,
      source: 'chapter',
      value: [
        dorne6.raBrienne240,
        dorne6.raHyle240,
        dorne6.raMace240,
        dorne6.raRenly107,
        dorne6.raSam96,
      ],
    },
    // Brienne V (251): Hyle tells Brienne he is no longer in Lord Tarly's
    // service (A Wiki of Ice and Fire, A Feast for Crows, Chapter 25).
    {
      episode: 56,
      chapter: 251,
      source: 'chapter',
      value: [
        dorne6.raBrienne240,
        dorne6.raHyle251,
        dorne6.raMace240,
        dorne6.raRenly107,
        dorne6.raSam96,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        dorne6.raKevan344,
        dorne6.raMace344,
        dorne6.raStrong344,
        dorne6.raBrienne240,
        dorne6.raSam96,
      ],
    },
    // Stage 7, the war in the south (#2618), the show: "Stormborn" (62),
    // "The Queen's Justice" (63), "The Spoils of War" (64) and "Eastwatch"
    // (65), where he dies and keeps these cards. Gilly leaves his page at 62
    // for the five-card cap; Jaime and Olenna leave it at 65, for the two
    // who judge him.
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        south7.raCersei62,
        south7.raJaime62,
        south7.raOlenna62,
        south7.raDickon62,
        dorne6.raSam56,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        south7.raJaime63,
        south7.raOlenna63,
        south7.raDickon63,
        south7.raCersei62,
        dorne6.raSam56,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        south7.raJaime64,
        south7.raDickon64,
        south7.raOlenna63,
        south7.raCersei62,
        dorne6.raSam56,
      ],
    },
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [
        south7.raDaenerys65,
        south7.raTyrion65,
        south7.raDickon65,
        south7.raCersei65,
        dorne6.raSam56,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Cersei dies in the Red Keep.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        south7.raDaenerys65,
        south7.raTyrion65,
        south7.raDickon65,
        south7.raCersei72,
        dorne6.raSam56,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Tyrion resigns as Hand of the
    // Queen, and Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        south7.raDaenerys73,
        south7.raTyrion73,
        south7.raDickon65,
        south7.raCersei72,
        dorne6.raSam56,
      ],
    },
  ],
  // Daisy, show only: shown round at her gate, in Pycelle’s bed at 13 and
  // sent to the king at 14. Her chapters only order her.
  'daisy': [
    {
      episode: 11,
      chapter: 77,
      source: 'episode',
      value: [kingsLanding.daiRos],
    },
    {
      episode: 13,
      chapter: 99,
      source: 'episode',
      value: [kingsLanding.daiPycelle, kingsLanding.daiTyrionPays],
    },
    {
      episode: 14,
      chapter: 103,
      source: 'episode',
      value: [
        kingsLanding.daiJoffrey,
        kingsLanding.daiRosBeats,
        kingsLanding.daiTyrionSent,
      ],
    },
    // Older stale cards (#2718), the show’s, "Valar Morghulis" (20): Tywin takes over as Hand.
    {
      episode: 20,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding.daiJoffrey,
        kingsLanding.daiRosBeats,
        kingsLanding.daiTyrion20,
      ],
    },
    // Stage 3 (#1651): Ros is killed in "The Climb" (26), and Daisy's card
    // on her turns to the past tense.
    {
      episode: 26,
      chapter: 175,
      source: 'episode',
      value: [
        kingsLanding.daiJoffrey,
        kingsLanding3.daiRosDead,
        kingsLanding.daiTyrion20,
      ],
    },
    // Stage 4 (#1763, round 1): the king dies at his wedding feast, "The
    // Lion and the Rose" (32).
    {
      episode: 32,
      chapter: 204,
      source: 'episode',
      value: [
        kingsLanding4.daiJoffreyDead,
        kingsLanding3.daiRosDead,
        kingsLanding4.daiTyrionAccused,
      ],
    },
  ],
  // Books only: Tyrion II (chapter 82) and Tyrion XI (123), where his men
  // overtake Tommen's escort. His death is told past the stage.
  'jacelyn-bywater': [
    {
      episode: 12,
      chapter: 82,
      source: 'chapter',
      value: [
        kingsLanding.jacTyrion,
        kingsLanding.jacJanos,
        kingsLanding.jacVarys,
      ],
    },
    {
      episode: 18,
      chapter: 123,
      source: 'chapter',
      value: [
        kingsLanding.jacTyrionTrust,
        kingsLanding.jacBoros,
        kingsLanding.jacTommen,
      ],
    },
    // Stage 4 follow-up (#1825): Tyrion XV (141), where Tyrion wakes to his
    // father as Hand.
    {
      episode: 20,
      chapter: 141,
      source: 'chapter',
      value: [
        followUp4.jacTyrionFormer,
        kingsLanding.jacBoros,
        kingsLanding.jacTommen,
      ],
    },
    // Older stale cards (#2720), Jaime IX (216): Tommen is king. Episode 35
    // only orders the entry; the page copies the one before, one card swapped.
    {
      episode: 35,
      chapter: 216,
      source: 'chapter',
      value: [
        followUp4.jacTyrionFormer,
        kingsLanding.jacBoros,
        kingsLanding.jacTommen216,
      ],
    },
  ],
  // Books only: Tyrion V (chapter 94) and the court of rewards in Sansa VIII
  // (139).
  'hallyne': [
    {
      episode: 15,
      chapter: 94,
      source: 'chapter',
      value: [kingsLanding.halTyrion, kingsLanding.halJoffrey],
    },
    {
      episode: 20,
      chapter: 139,
      source: 'chapter',
      value: [kingsLanding.halJoffreyLord, kingsLanding.halTyrionWounded],
    },
    // Stage 4 (#1763, round 1): Tyrion VIII (204), the king's death.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [kingsLanding4.halJoffreyDead, kingsLanding.halTyrionWounded],
    },
  ],
  // Books only: Tyrion X (chapter 118), where Varys offers Shae a place in
  // her household.
  'lollys-stokeworth': [
    {
      episode: 13,
      chapter: 118,
      source: 'chapter',
      value: [kingsLanding.lolShae, kingsLanding.lolTyrion],
    },
    // Stage 4 follow-up (#1825): Tyrion XV (141), where Tyrion wakes to his
    // father as Hand.
    {
      episode: 20,
      chapter: 141,
      source: 'chapter',
      value: [kingsLanding.lolShae, followUp4.lolTyrionFormer],
    },
    // Stage 4 (#1763, round 2): Tyrion's arrest, Tyrion VIII (204).
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [kingsLanding.lolShae, kingsLanding4.lolTyrionAccused],
    },
    // Stage 4 (#1763): Tyrion IX (210), where Bronn is to marry her.
    {
      episode: 37,
      chapter: 210,
      source: 'chapter',
      value: [kingsLanding4.lolBronn, kingsLanding4.lolTyrionAccused],
    },
    // Present states (#2726), Tyrion XI (221): Tyrion escapes and kills
    // Tywin. Episode 39 only orders it.
    {
      episode: 39,
      chapter: 221,
      source: 'chapter',
      value: [kingsLanding4.lolBronn, kingsLanding4.lolTyrion221],
    },
    // Stage 5 (#1859): Jaime II (242), wed with a son; Cersei VII (258),
    // Falyse driven out; Cersei VIII (262), Lady of Stokeworth.
    {
      episode: 42,
      chapter: 242,
      source: 'chapter',
      value: [dorne5.lolBronn242, dorne5.lolTyrion242],
    },
    {
      episode: 44,
      chapter: 258,
      source: 'chapter',
      value: [dorne5.lolBronn242, dorne5.lolFalyse258, dorne5.lolTyrion242],
    },
    {
      episode: 44,
      chapter: 262,
      source: 'chapter',
      value: [dorne5.lolBronn262, dorne5.lolFalyse258, dorne5.lolTyrion242],
    },
  ],
  // Books only: Tyrion XI (chapter 123), then Tyrion XIII (133), where
  // Tyrion sets the Kingsguard to guard the king on the walls.
  'osmund-kettleblack': [
    {
      episode: 18,
      chapter: 123,
      source: 'chapter',
      value: [
        kingsLanding.osmCersei,
        kingsLanding.osmJoffrey,
        kingsLanding.osmBalon,
        kingsLanding.osmBoros,
        kingsLanding.osmTyrion,
      ],
    },
    {
      episode: 19,
      chapter: 133,
      source: 'chapter',
      value: [
        kingsLanding.osmTyrionOrder,
        kingsLanding.osmJoffreyGuard,
        kingsLanding.osmCersei,
      ],
    },
    // Stage 4 follow-up (#1825): Tyrion XV (141), where Tyrion wakes to his
    // father as Hand.
    {
      episode: 20,
      chapter: 141,
      source: 'chapter',
      value: [
        followUp4.osmTyrionFormer,
        kingsLanding.osmJoffreyGuard,
        kingsLanding.osmCersei,
      ],
    },
    // Stage 4 (#1763, round 1): Tyrion VIII (204), the king's death.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding4.osmTyrionAccused,
        kingsLanding4.osmJoffreyDead,
        kingsLanding.osmCersei,
      ],
    },
    // Present states (#2726), Tyrion XI (221): Tyrion escapes and kills
    // Tywin. Episode 39 only orders it.
    {
      episode: 39,
      chapter: 221,
      source: 'chapter',
      value: [
        kingsLanding4.osmTyrion221,
        kingsLanding4.osmJoffreyDead,
        kingsLanding.osmCersei,
      ],
    },
    // Stage 5 (#1858), the books: Cersei III (238), Jaime III (253) and
    // Cersei X (269).
    {
      episode: 43,
      chapter: 238,
      source: 'chapter',
      value: [
        kingsLanding5.osmCersei238,
        kingsLanding4.osmTyrion221,
        kingsLanding4.osmJoffreyDead,
      ],
    },
    {
      episode: 42,
      chapter: 253,
      source: 'chapter',
      value: [
        kingsLanding5.osmCersei253,
        kingsLanding5.osmOsney253,
        kingsLanding5.osmJaime253,
        kingsLanding4.osmTyrion221,
        kingsLanding4.osmJoffreyDead,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding5.osmOsney269,
        kingsLanding5.osmCersei269,
        kingsLanding5.osmMargaery269,
        kingsLanding5.osmJaime253,
        kingsLanding4.osmJoffreyDead,
      ],
    },
    // Stage 6 (#1963), books only: Cersei I (326) and the epilogue (344).
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.osmCersei326,
        kingsLanding6.osmMargaery326,
        kingsLanding5.osmOsney269,
        kingsLanding4.osmJoffreyDead,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding6.osmKevan344,
        kingsLanding6.osmCersei326,
        kingsLanding6.osmMargaery326,
        kingsLanding5.osmOsney269,
      ],
    },
  ],
  // Books only: Tyrion XII (chapter 128).
  'alayaya': [
    {
      episode: 18,
      chapter: 128,
      source: 'chapter',
      value: [kingsLanding.alaCersei, kingsLanding.alaTyrion],
    },
    // Stage 4 follow-up (#1825): Tyrion XV (141), where Tyrion wakes to his
    // father as Hand.
    {
      episode: 20,
      chapter: 141,
      source: 'chapter',
      value: [kingsLanding.alaCersei, followUp4.alaTyrionFormer],
    },
  ],
  // Books only: Sansa VIII (chapter 139), the court of rewards. The show
  // has no Garlan.
  'garlan-tyrell': [
    {
      episode: 20,
      chapter: 139,
      source: 'chapter',
      value: [
        kingsLanding.garJoffrey,
        kingsLanding.garMargaery,
        kingsLanding.garLoras,
        kingsLanding.garMace,
      ],
    },
    // Stage 3 (#1651): Sansa III (172), the wedding feast.
    {
      episode: 28,
      chapter: 172,
      source: 'chapter',
      value: [
        kingsLanding3.garSansa,
        kingsLanding3.garTyrion,
        kingsLanding.garJoffrey,
        kingsLanding.garMargaery,
        kingsLanding.garLoras,
      ],
    },
    // Stage 4 (#1763): Tyrion VIII (204), the king's death at the feast.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding3.garSansa,
        kingsLanding3.garTyrion,
        kingsLanding4.garJoffreyDead,
        kingsLanding.garMargaery,
        kingsLanding.garLoras,
      ],
    },
  ],
  // Show only: out to scout at his gate, back with Qarth's welcome at 14,
  // at Xaro's feast at 15 and at the House of the Undying at 20.
  'kovarro': [
    {
      episode: 11,
      chapter: 86,
      source: 'episode',
      value: [essos.kovDaenerys, essos.kovRakharo, essos.kovAggo],
    },
    // Rakharo dies in "The Night Lands" (episode 12); Xaro and Malakho are
    // named at the feast in episode 15.
    {
      episode: 15,
      chapter: 101,
      source: 'episode',
      value: [
        essos.kovDaenerysStatue,
        essos.kovMalakho,
        essos.kovXaro,
        essos.kovRakharoDead,
        essos.kovAggo,
      ],
    },
    {
      episode: 20,
      chapter: 137,
      source: 'episode',
      value: [
        essos.kovDaenerysHouse,
        essos.kovXaroVault,
        essos.kovJorah,
        essos.kovMalakho,
        essos.kovRakharoDead,
      ],
    },
    // Stage 4 follow-up (#1825): Daenerys banishes Jorah in "The Mountain
    // and the Viper" (38) and Daenerys VI (215).
    {
      episode: 38,
      chapter: 215,
      source: 'episode',
      value: [
        essos.kovDaenerysHouse,
        essos.kovXaroVault,
        followUp4.kovJorahBanished,
        essos.kovMalakho,
        essos.kovRakharoDead,
      ],
    },
    // Season 8 (#2692), "The Iron Throne" (73): Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        essos.kovDaenerys73,
        essos.kovXaroVault,
        followUp4.kovJorahBanished,
        essos.kovMalakho,
        essos.kovRakharoDead,
      ],
    },
  ],
  'malakho': [
    {
      episode: 15,
      chapter: 101,
      source: 'episode',
      value: [essos.malDaenerys, essos.malKovarro, essos.malXaro],
    },
    {
      episode: 20,
      chapter: 137,
      source: 'episode',
      value: [essos.malDaenerysVault, essos.malXaroVault, essos.malKovarro],
    },
    // Season 8 (#2692), "The Iron Throne" (73): Daenerys dies.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [essos.malDaenerys73, essos.malXaroVault, essos.malKovarro],
    },
  ],
  // The show's Xaro steals the dragons with the warlock and dies in his
  // vault; the book's asks to marry her and lives.
  'xaro-xhoan-daxos': [
    {
      episode: 15,
      chapter: 114,
      source: 'episode',
      value: [
        essos.xarDaenerysEpisode,
        essos.xarJorahEpisode,
        essos.xarKovarro,
      ],
    },
    {
      episode: 17,
      chapter: 114,
      source: 'episode',
      value: [essos.xarDaenerysCoup, essos.xarJorahEpisode, essos.xarKovarro],
    },
    {
      episode: 20,
      chapter: 137,
      source: 'episode',
      value: [
        essos.xarDaenerysVault,
        essos.xarDoreah,
        essos.xarJorahVault,
        essos.xarMalakho,
      ],
    },
    {
      episode: 15,
      chapter: 114,
      source: 'chapter',
      value: [
        essos.xarDaenerysChapter,
        essos.xarPyatPree,
        essos.xarQuaithe,
        essos.xarJorahChapter,
      ],
    },
    // Daenerys V: after the House of the Undying.
    {
      episode: 20,
      chapter: 137,
      source: 'chapter',
      value: [
        essos.xarDaenerysShips,
        essos.xarPyatPree,
        essos.xarQuaithe,
        essos.xarJorahChapter,
      ],
    },
    // Stage 4 follow-up (#1825): Daenerys banishes Jorah in "The Mountain
    // and the Viper" (38) and Daenerys VI (215).
    {
      episode: 38,
      chapter: 215,
      source: 'episode',
      value: [
        essos.xarDaenerysVault,
        essos.xarDoreah,
        followUp4.xarJorahBanishedShow,
        essos.xarMalakho,
      ],
    },
    {
      episode: 38,
      chapter: 215,
      source: 'chapter',
      value: [
        essos.xarDaenerysShips,
        essos.xarPyatPree,
        essos.xarQuaithe,
        followUp4.xarJorahBanishedBook,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 52,
      chapter: 288,
      source: 'chapter',
      value: [
        meereen6.xarDaenerys288,
        essos.xarPyatPree,
        essos.xarQuaithe,
        followUp4.xarJorahBanishedBook,
      ],
    },
  ],
  'pyat-pree': [
    {
      episode: 14,
      chapter: 114,
      source: 'chapter',
      value: [essos.pyaDaenerys, essos.pyaXaro, essos.pyaQuaithe],
    },
    // Daenerys IV: the attack outside the House of the Undying.
    {
      episode: 18,
      chapter: 122,
      source: 'chapter',
      value: [
        essos.pyaDaenerysHouse,
        essos.pyaJhogo,
        essos.pyaRakharo,
        essos.pyaDrogon,
        essos.pyaXaro,
      ],
    },
  ],
  // Her own introduction in Daenerys I (chapter 86), her warning in
  // Daenerys II (101), the market in Daenerys III (114).
  'quaithe': [
    {
      episode: 15,
      chapter: 86,
      source: 'chapter',
      value: [essos.quaDaenerys, essos.quaJhogo],
    },
    {
      episode: 15,
      chapter: 101,
      source: 'chapter',
      value: [essos.quaDaenerysWarning, essos.quaJorah, essos.quaJhogo],
    },
    {
      episode: 15,
      chapter: 114,
      source: 'chapter',
      value: [
        essos.quaDaenerysAsshai,
        essos.quaJhogoWary,
        essos.quaXaro,
        essos.quaPyatPree,
        essos.quaJorah,
      ],
    },
    // Stage 4 follow-up (#1825): Daenerys banishes Jorah in "The Mountain
    // and the Viper" (38) and Daenerys VI (215).
    {
      episode: 38,
      chapter: 215,
      source: 'chapter',
      value: [
        essos.quaDaenerysAsshai,
        essos.quaJhogoWary,
        essos.quaXaro,
        essos.quaPyatPree,
        followUp4.quaJorahBanished,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 52,
      chapter: 283,
      source: 'chapter',
      value: [
        meereen6.quaDaenerys283,
        essos.quaJhogoWary,
        essos.quaXaro,
        essos.quaPyatPree,
        followUp4.quaJorahBanished,
      ],
    },
    {
      episode: 58,
      chapter: 324,
      source: 'chapter',
      value: [
        meereen6.quaDaenerys324,
        essos.quaJhogoWary,
        essos.quaXaro,
        essos.quaPyatPree,
        followUp4.quaJorahBanished,
      ],
    },
  ],
  // The show names the dragons only past this stage (episodes 40 and 41):
  // their cards are the books' alone, from Daenerys I (chapter 86).
  'drogon': [
    {
      episode: 40,
      chapter: 86,
      source: 'chapter',
      value: [
        essos.drgDaenerys,
        essos.drgDrogo,
        essos.drgAggo,
        essos.drgRhaegal,
        essos.drgViserion,
      ],
    },
    {
      episode: 40,
      chapter: 122,
      source: 'chapter',
      value: [
        essos.drgDaenerysHouse,
        essos.drgPyatPree,
        essos.drgDrogo,
        essos.drgRhaegal,
        essos.drgViserion,
      ],
    },
    // Stage 3 (#1650): Daenerys III, the plaza of Astapor (chapter 171),
    // and Daenerys IV, the envoy of Yunkai (186). The show still names no
    // dragon.
    {
      episode: 40,
      chapter: 171,
      source: 'chapter',
      value: [
        essos3.drgDaenerysTrade,
        essos3.drgKraznys,
        essos.drgRhaegal,
        essos.drgViserion,
      ],
    },
    {
      episode: 40,
      chapter: 186,
      source: 'chapter',
      value: [
        essos3.drgDaenerysTrade,
        essos3.drgGrazdan,
        essos3.drgKraznysDead,
        essos.drgRhaegal,
        essos.drgViserion,
      ],
    },
    // Stage 4 (#1770), the show: "The Children" (40) names him, the child
    // he burns and his flight. Rhaegal and Viserion are named only in
    // season 5, so the card names neither. Chapter 215 only orders it.
    {
      episode: 40,
      chapter: 215,
      source: 'episode',
      value: [essos4.drgDaenerys40],
    },
    // Stage 5 (#1863), the show: "The House of Black and White" (42), "The
    // Dance of Dragons" (49) and "Mother's Mercy" (50). Chapters only order
    // these entries (see `meereen5`).
    {
      episode: 42,
      chapter: 274,
      source: 'episode',
      value: [
        meereen5.drgDaenerys42,
        meereen5.drgRhaegal42,
        meereen5.drgViserion42,
      ],
    },
    {
      episode: 49,
      chapter: 324,
      source: 'episode',
      value: [
        meereen5.drgDaenerys49,
        meereen5.drgRhaegal42,
        meereen5.drgViserion42,
      ],
    },
    {
      episode: 50,
      chapter: 343,
      source: 'episode',
      value: [
        meereen5.drgDaenerys50,
        meereen5.drgRhaegal42,
        meereen5.drgViserion42,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.drgDaenerys51,
        meereen6.drgRhaegal51,
        meereen6.drgViserion51,
      ],
    },
    {
      episode: 56,
      chapter: 343,
      source: 'episode',
      value: [
        meereen6.drgDaenerys56,
        meereen6.drgRhaegal51,
        meereen6.drgViserion51,
      ],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.drgDaenerys59,
        meereen6.drgRhaegal59,
        meereen6.drgViserion59,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.drgDaenerys60,
        meereen6.drgRhaegal59,
        meereen6.drgViserion59,
      ],
    },
    // Season 8, the road south (#2654): Rhaegal dies off Dragonstone in "The
    // Last of the Starks" (71), and Drogon burns Varys and King's Landing in
    // "The Bells" (72).
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.drgDaenerys60,
        roadSouth8.drgRhaegal71,
        meereen6.drgViserion59,
      ],
    },
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        roadSouth8.drgDaenerys72,
        roadSouth8.drgRhaegal71,
        meereen6.drgViserion59,
        roadSouth8.drgVarys72,
      ],
    },
    // Season 8, the aftermath (#2658), "The Iron Throne" (73): Jon kills
    // Daenerys, and Drogon spares him, melts the throne and carries her away.
    // Built on the page at 72; it has room for Jon.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        aftermath8.drgDaenerys73,
        aftermath8.drgJon73,
        roadSouth8.drgRhaegal71,
        meereen6.drgViserion59,
        roadSouth8.drgVarys72,
      ],
    },
    {
      episode: 52,
      chapter: 283,
      source: 'chapter',
      value: [
        meereen6.drgBDaenerys283,
        meereen6.drgBRhaegal283,
        meereen6.drgBViserion283,
        essos3.drgGrazdan,
        essos3.drgKraznysDead,
      ],
    },
    {
      episode: 58,
      chapter: 324,
      source: 'chapter',
      value: [
        meereen6.drgBDaenerys324,
        meereen6.drgBRhaegal283,
        meereen6.drgBViserion283,
        essos3.drgGrazdan,
        essos3.drgKraznysDead,
      ],
    },
    {
      episode: 52,
      chapter: 340,
      source: 'chapter',
      value: [
        meereen6.drgBDaenerys324,
        meereen6.drgBRhaegal340,
        meereen6.drgBViserion340,
        essos3.drgGrazdan,
        essos3.drgKraznysDead,
      ],
    },
    {
      episode: 56,
      chapter: 343,
      source: 'chapter',
      value: [
        meereen6.drgBDaenerys343,
        meereen6.drgBRhaegal340,
        meereen6.drgBViserion340,
        essos3.drgGrazdan,
        essos3.drgKraznysDead,
      ],
    },
  ],
  'rhaegal': [
    {
      episode: 41,
      chapter: 86,
      source: 'chapter',
      value: [essos.rhgDaenerys, essos.rhgDrogon, essos.rhgViserion],
    },
    // Stage 5 (#1863), the show: "The Wars To Come" (41), which names him,
    // and "Kill the Boy" (45). Chapters only order these entries.
    {
      episode: 41,
      chapter: 274,
      source: 'episode',
      value: [
        meereen5.bothDaenerys41,
        meereen5.rhgViserion41,
        meereen5.bothDrogon41,
      ],
    },
    {
      episode: 45,
      chapter: 295,
      source: 'episode',
      value: [
        meereen5.rhgDaenerys45,
        meereen5.bothHizdahr45,
        meereen5.rhgViserion41,
        meereen5.bothDrogon41,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        meereen5.rhgDaenerys45,
        meereen5.rhgViserion41,
        meereen5.bothDrogon41,
      ],
    },
    {
      episode: 52,
      chapter: 277,
      source: 'episode',
      value: [
        meereen6.bothDaenerys52,
        meereen6.bothTyrion52,
        meereen6.rhgViserion52,
        meereen5.bothDrogon41,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.bothDaenerys52,
        meereen6.bothDrogon58,
        meereen6.bothTyrion52,
        meereen6.rhgViserion52,
      ],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.bothDaenerys59,
        meereen6.bothDrogon59,
        meereen6.bothTyrion52,
        meereen6.rhgViserion52,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.bothDaenerys60,
        meereen6.bothDrogon59,
        meereen6.bothTyrion52,
        meereen6.rhgViserion52,
      ],
    },
    // Season 8, the road south (#2654), "The Last of the Starks" (71): Euron's
    // fleet kills Rhaegal off Dragonstone; his death snapshot keeps his cards.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        roadSouth8.rhgDaenerys71,
        roadSouth8.rhgEuron71,
        meereen6.bothDrogon59,
        meereen6.bothTyrion52,
        meereen6.rhgViserion52,
      ],
    },
    {
      episode: 52,
      chapter: 283,
      source: 'chapter',
      value: [
        meereen6.bothBDaenerys283,
        meereen6.bothBDrogon283,
        essos.rhgViserion,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [
        meereen6.rhgBDaenerys322,
        meereen6.bothBQuentyn322,
        meereen6.bothBDrogon283,
        essos.rhgViserion,
      ],
    },
    {
      episode: 52,
      chapter: 340,
      source: 'chapter',
      value: [
        meereen6.bothBDaenerys340,
        meereen6.rhgBQuentyn340,
        meereen6.rhgBViserion340,
        meereen6.bothBDrogon324,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen6.bothBDaenerys340,
        meereen6.bothBQuentyn342,
        meereen6.rhgBViserion340,
        meereen6.bothBDrogon324,
      ],
    },
  ],
  'viserion': [
    {
      episode: 41,
      chapter: 86,
      source: 'chapter',
      value: [
        essos.visDaenerys,
        essos.visViserys,
        essos.visDrogon,
        essos.visRhaegal,
      ],
    },
    // Stage 5 (#1863), the show: "The Wars To Come" (41), which names him,
    // and "Kill the Boy" (45). Chapters only order these entries.
    {
      episode: 41,
      chapter: 274,
      source: 'episode',
      value: [
        meereen5.bothDaenerys41,
        meereen5.visRhaegal41,
        meereen5.bothDrogon41,
      ],
    },
    {
      episode: 45,
      chapter: 295,
      source: 'episode',
      value: [
        meereen5.visDaenerys45,
        meereen5.bothHizdahr45,
        meereen5.visRhaegal41,
        meereen5.bothDrogon41,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        meereen5.visDaenerys45,
        meereen5.visRhaegal41,
        meereen5.bothDrogon41,
      ],
    },
    {
      episode: 52,
      chapter: 277,
      source: 'episode',
      value: [
        meereen6.bothDaenerys52,
        meereen6.bothTyrion52,
        meereen6.visRhaegal52,
        meereen5.bothDrogon41,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.bothDaenerys52,
        meereen6.bothDrogon58,
        meereen6.bothTyrion52,
        meereen6.visRhaegal52,
      ],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.bothDaenerys59,
        meereen6.bothDrogon59,
        meereen6.bothTyrion52,
        meereen6.visRhaegal52,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        meereen6.bothDaenerys60,
        meereen6.bothDrogon59,
        meereen6.bothTyrion52,
        meereen6.visRhaegal52,
      ],
    },
    {
      episode: 52,
      chapter: 283,
      source: 'chapter',
      value: [
        meereen6.bothBDaenerys283,
        meereen6.bothBDrogon283,
        essos.visRhaegal,
        essos.visViserys,
      ],
    },
    {
      episode: 54,
      chapter: 322,
      source: 'chapter',
      value: [
        meereen6.visBDaenerys322,
        meereen6.bothBQuentyn322,
        meereen6.bothBDrogon283,
        essos.visRhaegal,
        essos.visViserys,
      ],
    },
    {
      episode: 52,
      chapter: 340,
      source: 'chapter',
      value: [
        meereen6.bothBDaenerys340,
        meereen6.visBQuentyn340,
        meereen6.visBRhaegal340,
        meereen6.bothBDrogon324,
        essos.visViserys,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen6.bothBDaenerys340,
        meereen6.bothBQuentyn342,
        meereen6.visBRhaegal340,
        meereen6.bothBDrogon324,
        essos.visViserys,
      ],
    },
  ],
  'strong-belwas': [
    {
      episode: 20,
      chapter: 137,
      source: 'chapter',
      value: [
        essos.belDaenerys,
        essos.belArstan,
        essos.belIllyrio,
        essos.belJorah,
      ],
    },
    // Stage 4 (#1770): Daenerys V (201), Meereen's champion and his squire's
    // true name.
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [
        essos4.belDaenerys201,
        essos4.belOznak201,
        essos4.belBarristan201,
        essos4.belIllyrio201,
      ],
    },
    // Stage 6, Meereen and the Dothraki (#1968).
    {
      episode: 58,
      chapter: 324,
      source: 'chapter',
      value: [
        meereen6.belDaenerys324,
        meereen6.belHizdahr324,
        essos4.belBarristan201,
        essos4.belIllyrio201,
        essos4.belOznak201,
      ],
    },
    {
      episode: 58,
      chapter: 342,
      source: 'chapter',
      value: [
        meereen6.belDaenerys324,
        meereen6.belHizdahr342,
        essos4.belBarristan201,
        essos4.belIllyrio201,
        essos4.belOznak201,
      ],
    },
  ],
  'arstan-whitebeard': [
    {
      episode: 20,
      chapter: 137,
      source: 'chapter',
      value: [
        essos.arsDaenerys,
        essos.arsBelwas,
        essos.arsIllyrio,
        essos.arsJorah,
      ],
    },
    // Stage 3 (#1650): Daenerys I, at sea (chapter 152), and Daenerys IV,
    // Yunkai (186).
    {
      episode: 21,
      chapter: 152,
      source: 'chapter',
      value: [
        essos3.arsDaenerysRhaegar,
        essos3.arsJorahWary,
        essos3.arsBelwasMaster,
      ],
    },
    {
      episode: 28,
      chapter: 186,
      source: 'chapter',
      value: [
        essos3.arsDaenerysShadow,
        essos3.arsJorahWary,
        essos3.arsBelwasMaster,
      ],
    },
    // Stage 4 (#1770): Daenerys V (201), where he names himself Barristan
    // Selmy, and VI (215), where she takes him back. His disguise ends at
    // 201, so Belwas is no longer the master he serves.
    {
      episode: 33,
      chapter: 201,
      source: 'chapter',
      value: [
        essos4.arsDaenerys201,
        essos4.arsJorah201,
        essos4.arsMero201,
        essos4.arsBelwas201,
      ],
    },
    {
      episode: 38,
      chapter: 215,
      source: 'chapter',
      value: [
        essos4.arsDaenerys215,
        essos4.arsJorah215,
        essos4.arsMero201,
        essos4.arsBelwas201,
      ],
    },
  ],
  // The Wall and beyond (#1483). Books only: Jon I (site chapter 80) and Jon V
  // (117).
  'thoren-smallwood': [
    {
      episode: 11,
      chapter: 80,
      source: 'chapter',
      value: [wall.thoJeor, wall.thoBenjen],
    },
    {
      episode: 15,
      chapter: 117,
      source: 'chapter',
      value: [
        wall.thoJeorScouts,
        wall.thoQhorin,
        wall.thoJarman,
        wall.thoBenjen,
      ],
    },
    // Stage 3 (#1656): his death at the Fist, told in Samwell I (162).
    {
      episode: 21,
      chapter: 162,
      source: 'chapter',
      value: [
        wall3.thJeor162,
        wall3.thJarman162,
        wall3.thMallador162,
        wall3.thQhorinPast,
      ],
    },
    // Older stale cards (#2719), Samwell II (177): Jeor dies at Craster’s Keep,
    // and Jon is no longer his steward. Episode 24 only orders the entry.
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [
        wall3.thJeor162B177,
        wall3.thJarman162,
        wall3.thMallador162,
        wall3.thQhorinPast,
      ],
    },
  ],
  // Books only: Whitetree in Jon II (chapter 87), Craster's Keep in Jon III
  // (97).
  'jarman-buckwell': [
    {
      episode: 11,
      chapter: 87,
      source: 'chapter',
      value: [wall.jarJeor, wall.jarThoren],
    },
    {
      episode: 11,
      chapter: 97,
      source: 'chapter',
      value: [wall.jarCraster, wall.jarJon, wall.jarJeor, wall.jarThoren],
    },
    // Stage 3 (#1656): Thoren in the past tense from Samwell I (162), Jeor
    // and Craster from Samwell II (177).
    {
      episode: 21,
      chapter: 162,
      source: 'chapter',
      value: [wall.jarCraster, wall.jarJon, wall.jarJeor, wall3.jaThorenPast],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [
        wall3.jaCrasterPast,
        wall.jarJonB177,
        wall3.jaJeorPast,
        wall3.jaThorenPast,
      ],
    },
  ],
  'mallador-locke': [
    {
      episode: 11,
      chapter: 87,
      source: 'chapter',
      value: [wall.locJeor, wall.locThoren, wall.locJarman],
    },
    // Stage 3 (#1656): Thoren in the past tense from Samwell I (162), Jeor
    // from Samwell II (177).
    {
      episode: 21,
      chapter: 162,
      source: 'chapter',
      value: [wall.locJeor, wall3.maThorenPast, wall.locJarman],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [wall3.maJeorPast, wall3.maThorenPast, wall.locJarman],
    },
  ],
  // The show names him at 20 only; the books' Whitetree pair at 87 and his
  // warnings about Craster at 97. Episode 20 on the books' entries only orders
  // them, as on his record.
  'eddison-tollett': [
    {
      episode: 20,
      chapter: 87,
      source: 'episode',
      value: [wall.eddSam, wall.eddGrenn, wall.eddJon, wall.eddCraster],
    },
    {
      episode: 20,
      chapter: 87,
      source: 'chapter',
      value: [wall.eddJonBook, wall.eddJeorBook],
    },
    {
      episode: 20,
      chapter: 97,
      source: 'chapter',
      value: [
        wall.eddJonCraster,
        wall.eddJeorBook,
        wall.eddCrasterBook,
        wall.eddSamBook,
      ],
    },
    // Stage 3 (#1656): the mutiny at Craster's Keep, "And Now His Watch Is
    // Ended" (24) and Samwell II (177).
    {
      episode: 24,
      chapter: 177,
      source: 'episode',
      value: [
        wall3.edSam24,
        wall3.edJeor24,
        wall3.edCraster24,
        wall.eddGrenn,
        wall.eddJon,
      ],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [
        wall3.edJeor177,
        wall3.edCraster177,
        wall3.edGrenn177,
        wall.eddJonCrasterB177,
        wall.eddSamBook,
      ],
    },
    // Stage 4 (#1768), the show: back at Castle Black (33), and the battle
    // (39), where Jon leaves him the defence of the Wall.
    {
      episode: 33,
      chapter: 219,
      source: 'episode',
      value: [
        wall4.edGrenn33,
        wall4.edJon33,
        wall3.edSam24,
        wall3.edJeor24,
        wall3.edCraster24,
      ],
    },
    {
      episode: 39,
      chapter: 219,
      source: 'episode',
      value: [
        wall4.edJon39,
        wall4.edGrenn39,
        wall4.edPyp39,
        wall3.edSam24,
        wall3.edJeor24,
      ],
    },
    // Stage 5 (#1861), the show: the pact (45), Hardhome (48) and the mutiny
    // (50).
    {
      episode: 45,
      chapter: 325,
      source: 'episode',
      value: [
        wall5.edJon45,
        wall4.edGrenn39,
        wall4.edPyp39,
        wall3.edSam24,
        wall3.edJeor24,
      ],
    },
    {
      episode: 48,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.edJon48,
        wall5.edTormund48,
        wall4.edGrenn39,
        wall4.edPyp39,
        wall3.edSam24,
      ],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.edJon50,
        wall5.edTormund48,
        wall4.edGrenn39,
        wall4.edPyp39,
        wall3.edSam24,
      ],
    },
    // Stage 6, the Wall (#1964): the show from "The Red Woman" (51) to "The
    // Door" (55); the books' Jon II (279) and Jon VII (307). See `wall6`.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.edJon51,
        wall6.edDavos51,
        wall6.edAlliser51,
        wall5.edTormund48,
        wall4.edGrenn39,
      ],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.edTormund52,
        wall6.edAlliser52,
        wall6.edJon52,
        wall6.edDavos51,
        wall4.edGrenn39,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.edJon53,
        wall6.edAlliser53,
        wall6.edTormund52,
        wall6.edDavos51,
        wall4.edGrenn39,
      ],
    },
    {
      episode: 54,
      chapter: 341,
      source: 'episode',
      value: [
        wall6.edJon54,
        wall6.edAlliser53,
        wall6.edTormund52,
        wall6.edDavos51,
        wall4.edGrenn39,
      ],
    },
    {
      episode: 55,
      chapter: 307,
      source: 'episode',
      value: [
        wall6.edJon55,
        wall6.edAlliser53,
        wall6.edTormund52,
        wall6.edDavos51,
        wall4.edGrenn39,
      ],
    },
    // Season 8, the Long Night (#2646), "The Long Night" (70): Edd dies saving
    // Sam; his death snapshot keeps his cards true through 73.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        longNight8.edSamwell70,
        wall6.edJon55,
        wall6.edTormund52,
        wall6.edDavos51,
        wall4.edGrenn39,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.edJon272,
        wall6.edSam272,
        wall3.edJeor177,
        wall3.edCraster177,
        wall3.edGrenn177,
      ],
    },
    {
      episode: 51,
      chapter: 279,
      source: 'chapter',
      value: [
        wall6.edJon279,
        wall6.edJanos279,
        wall3.edGrenn177,
        wall3.edJeor177,
        wall6.edSam279,
      ],
    },
    {
      episode: 55,
      chapter: 307,
      source: 'chapter',
      value: [
        wall6.edJon307,
        wall6.edJanos279,
        wall3.edGrenn177,
        wall3.edJeor177,
        wall6.edSam307,
      ],
    },
    // Jon IX (316): Edd has left Castle Black, and Satin is Jon’s steward.
    {
      episode: 57,
      chapter: 316,
      source: 'chapter',
      value: [
        wall6.edJon316,
        wall6.edJanos279,
        wall3.edGrenn177,
        wall3.edJeor177,
        wall6.edSam307,
      ],
    },
  ],
  // The show's Craster beats Jon and sends the Watch away in episodes 12–13;
  // those cards wait for Gilly's gate at 15, which they name her in. The
  // book's Craster has no such scene.
  'craster': [
    {
      episode: 11,
      chapter: 97,
      source: 'episode',
      value: [wall.craJeor, wall.craJon, wall.craBenjen],
    },
    {
      episode: 15,
      chapter: 97,
      source: 'episode',
      value: [wall.craGilly, wall.craJonBeaten, wall.craJeorOut],
    },
    {
      episode: 11,
      chapter: 97,
      source: 'chapter',
      value: [
        wall.craJeorBook,
        wall.craJonBook,
        wall.craGillyBook,
        wall.craBenjenBook,
        wall.craJarman,
      ],
    },
    // Stage 3 (#1656). The show: "Walk of Punishment" (23) and "And Now His
    // Watch Is Ended" (24), where he dies. The books: Samwell II (177), where
    // he dies.
    {
      episode: 23,
      chapter: 159,
      source: 'episode',
      value: [wall3.crJeor23, wall3.crSam23, wall3.crGilly23],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'episode',
      value: [wall3.crJeor24, wall3.crRast24, wall3.crGillySon, wall3.crSam24],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [
        wall3.crJeor177,
        wall3.crKarl177,
        wall3.crDirk177,
        wall3.crGillySon,
      ],
    },
    // Stage 4 follow-up (#1825): Ghost kills Rast in "First of His Name" (35).
    {
      episode: 35,
      chapter: 212,
      source: 'episode',
      value: [
        wall3.crJeor24,
        followUp4.crRast35,
        wall3.crGillySon,
        wall3.crSam24,
      ],
    },
  ],
  // The show's Sam comes to her aid at the keep and gives her a thimble; the
  // book's Jon does, and Sam lends her his cloak.
  'gilly': [
    {
      episode: 15,
      chapter: 97,
      source: 'episode',
      value: [wall.gilCraster, wall.gilSam, wall.gilJon, wall.gilGhost],
    },
    {
      episode: 15,
      chapter: 97,
      source: 'chapter',
      value: [
        wall.gilCrasterBook,
        wall.gilJonBook,
        wall.gilSamBook,
        wall.gilGhostBook,
      ],
    },
    // Stage 3 (#1656). The show: "Walk of Punishment" (23) to "Mhysa" (30).
    // The books: Samwell II (177) and III (190).
    {
      episode: 23,
      chapter: 159,
      source: 'episode',
      value: [wall3.giCraster23, wall3.giSam23, wall.gilJon, wall.gilGhost],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'episode',
      value: [wall3.giSam24, wall3.giCraster24, wall.gilJon, wall.gilGhost],
    },
    {
      episode: 28,
      chapter: 190,
      source: 'episode',
      value: [wall3.giSam28, wall3.giCraster24, wall.gilJon, wall.gilGhost],
    },
    {
      episode: 30,
      chapter: 192,
      source: 'episode',
      value: [
        wall3.giSam30,
        wall3.giAemon30,
        wall3.giBran30,
        wall3.giCraster24,
      ],
    },
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [
        wall3.giSam177,
        wall3.giCraster177,
        wall.gilJonBookB177,
        wall.gilGhostBook,
      ],
    },
    {
      episode: 28,
      chapter: 190,
      source: 'chapter',
      value: [
        wall3.giSam190,
        wall3.giCraster177,
        wall.gilJonBookB177,
        wall.gilGhostBook,
      ],
    },
    // Older stale cards (#2719), Catelyn VII (195): Robb dies at the Twins.
    // Episode 29 only orders the entry.
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        wall3.giSam190,
        wall3.giCraster177,
        wall.gilJonBookB195,
        wall.gilGhostBook,
      ],
    },
    // Stage 4 (#1768). The show: Mole's Town (33, 38) and the battle at
    // Castle Black (39). The books: Bran IV (200) and Samwell IV (219).
    {
      episode: 33,
      chapter: 200,
      source: 'episode',
      value: [
        wall4.giSam33,
        wall3.giAemon30,
        wall3.giBran30,
        wall3.giCraster24,
      ],
    },
    {
      episode: 38,
      chapter: 200,
      source: 'episode',
      value: [
        wall4.giSam33,
        wall4.giYgritte38,
        wall3.giAemon30,
        wall3.giBran30,
        wall3.giCraster24,
      ],
    },
    {
      episode: 39,
      chapter: 219,
      source: 'episode',
      value: [
        wall4.giSam39,
        wall4.giYgritte39,
        wall4.giJanos39,
        wall3.giAemon30,
        wall3.giCraster24,
      ],
    },
    {
      episode: 30,
      chapter: 200,
      source: 'chapter',
      value: [
        wall4.giSam200,
        wall4.giBran200,
        wall4.giColdhands200,
        wall3.giCraster177,
      ],
    },
    {
      episode: 40,
      chapter: 219,
      source: 'chapter',
      value: [
        wall4.giSam219,
        wall4.giDalla219,
        wall4.giVal219,
        wall4.giMance219,
        wall4.giColdhands200,
      ],
    },
    // Stage 5 (#1861). The show: Castle Black (42, 47) and Oldtown (50). The
    // books: Samwell I (231) to Samwell V (271), with Dareon's death (260).
    {
      episode: 42,
      chapter: 223,
      source: 'episode',
      value: [
        wall4.giSam39,
        wall5.giShireen42,
        wall5.giSelyse42,
        wall3.giAemon30,
        wall3.giCraster24,
      ],
    },
    {
      episode: 47,
      chapter: 261,
      source: 'episode',
      value: [wall5.giSam47, wall5.giAemon47, wall3.giCraster24],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [wall5.giSam50, wall5.giAemon47, wall3.giCraster24],
    },
    {
      episode: 42,
      chapter: 231,
      source: 'chapter',
      value: [
        wall5.giJon231,
        wall5.giSam231,
        wall5.giAemon231,
        wall4.giMance219,
        wall4.giDalla219,
      ],
    },
    {
      episode: 43,
      chapter: 241,
      source: 'chapter',
      value: [
        wall5.giSam231,
        wall5.giJon241,
        wall5.giMance241,
        wall5.giDareon241,
        wall5.giAemon231,
      ],
    },
    {
      episode: 43,
      chapter: 252,
      source: 'chapter',
      value: [
        wall5.giSam231,
        wall5.giJon241,
        wall5.giMance241,
        wall5.giDareon252,
        wall5.giAemon252,
      ],
    },
    {
      episode: 48,
      chapter: 260,
      source: 'chapter',
      value: [
        wall5.giSam231,
        wall5.giJon241,
        wall5.giMance241,
        wall5.giDareon260,
        wall5.giAemon252,
      ],
    },
    {
      episode: 47,
      chapter: 261,
      source: 'chapter',
      value: [
        wall5.giSam261,
        wall5.giAemon261,
        wall5.giJon241,
        wall5.giMance241,
        wall5.giDareon260,
      ],
    },
    {
      episode: 50,
      chapter: 271,
      source: 'chapter',
      value: [
        wall5.giSam271,
        wall5.giAemon261,
        wall5.giJon241,
        wall5.giMance241,
        wall5.giDareon260,
      ],
    },
    // Stage 6 (#1971). The show: "Oathbreaker" (53), "Blood of My Blood"
    // (56) and "The Winds of Winter" (60), none of which a Dance chapter
    // tells, so all three sit at 344. The books: Jon III (282), ordered by
    // "The Wars to Come" (41), and Jon XIII (341), by "Mother's Mercy" (50).
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [dorne6.giSam53, wall5.giAemon47, wall3.giCraster24],
    },
    {
      episode: 56,
      chapter: 344,
      source: 'episode',
      value: [
        dorne6.giSam56,
        dorne6.giRandyll56,
        wall5.giAemon47,
        wall3.giCraster24,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        dorne6.giSam60,
        dorne6.giRandyll56,
        wall5.giAemon47,
        wall3.giCraster24,
      ],
    },
    // Stage 7 (#2617), the show alone: Oldtown ("Dragonstone", 61), the
    // diary and the road out ("Eastwatch", 65) and Winterfell ("The Dragon
    // and the Wolf", 67). Randyll dies at 65.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        oldtown7.giSam61,
        dorne6.giRandyll56,
        wall5.giAemon47,
        wall3.giCraster24,
      ],
    },
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [
        oldtown7.giSam65,
        oldtown7.giRandyll65,
        wall5.giAemon47,
        wall3.giCraster24,
      ],
    },
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        oldtown7.giSam67,
        oldtown7.giRandyll65,
        wall5.giAemon47,
        wall3.giCraster24,
      ],
    },
    // Season 8 (#2642), "A Knight of the Seven Kingdoms" (69): Gilly lies with
    // Sam and her son before the battle.
    {
      episode: 69,
      chapter: 344,
      source: 'episode',
      value: [
        winterfell8.giSam69,
        oldtown7.giRandyll65,
        wall5.giAemon47,
        wall3.giCraster24,
      ],
    },
    {
      episode: 41,
      chapter: 282,
      source: 'chapter',
      value: [
        wall5.giSam271,
        wall5.giAemon261,
        wall5.giJon241,
        dorne6.giMance282,
        wall5.giDareon260,
      ],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'chapter',
      value: [
        wall5.giSam271,
        wall5.giAemon261,
        dorne6.giJon341,
        dorne6.giMance282,
        wall5.giDareon260,
      ],
    },
  ],
  // Show: the Fist at episode 15, Jon's duel at 20. Books: Jon V (117), Jon VI
  // (125) and Jon VIII (142).
  'qhorin-halfhand': [
    {
      episode: 15,
      chapter: 117,
      source: 'episode',
      value: [wall.qhoJeor, wall.qhoJon],
    },
    {
      episode: 20,
      chapter: 142,
      source: 'episode',
      value: [wall.qhoJonKilled, wall.qhoYgritte],
    },
    {
      episode: 15,
      chapter: 117,
      source: 'chapter',
      value: [
        wall.qhoJonBook,
        wall.qhoJeorBook,
        wall.qhoThoren,
        wall.qhoJarman,
      ],
    },
    {
      episode: 16,
      chapter: 125,
      source: 'chapter',
      value: [wall.qhoJonPass, wall.qhoStonesnake, wall.qhoYgritteBook],
    },
    {
      episode: 20,
      chapter: 142,
      source: 'chapter',
      value: [
        wall.qhoJonYield,
        wall.qhoLord,
        wall.qhoEbben,
        wall.qhoStonesnakeFoot,
      ],
    },
  ],
  // Books only: Jon VI (chapter 125), and Jon VIII (142) where Qhorin sends
  // him ahead on foot.
  'stonesnake': [
    {
      episode: 15,
      chapter: 125,
      source: 'chapter',
      value: [wall.stoJon, wall.stoQhorin, wall.stoYgritte],
    },
    {
      episode: 20,
      chapter: 142,
      source: 'chapter',
      value: [wall.stoQhorinFoot, wall.stoJeor, wall.stoJonSeen],
    },
    // Stage 3 (#1656): Jeor in the past tense from Samwell II (177).
    {
      episode: 24,
      chapter: 177,
      source: 'chapter',
      value: [wall.stoQhorinFoot, wall3.stJeorPast, wall.stoJonSeen],
    },
  ],
  // Show: "The Old Gods and the New" (episode 16) and "Valar Morghulis" (20).
  // Books: Jon VI (125) and Jon VIII (142).
  'ygritte': [
    {
      episode: 16,
      chapter: 125,
      source: 'episode',
      value: [wall.ygJon, wall.ygQhorin],
    },
    {
      episode: 20,
      chapter: 142,
      source: 'episode',
      value: [wall.ygJonCompany, wall.ygQhorinDead],
    },
    {
      episode: 16,
      chapter: 125,
      source: 'chapter',
      value: [wall.ygJonBook, wall.ygStonesnakeBook, wall.ygQhorinBook],
    },
    {
      episode: 20,
      chapter: 142,
      source: 'chapter',
      value: [wall.ygJonHunt, wall.ygLord, wall.ygQhorinHunt],
    },
    // Stage 3 (#1656). The show: "Valar Dohaeris" (21) to "Mhysa" (30). The
    // books: Jon I to V (151 to 185).
    {
      episode: 21,
      chapter: 151,
      source: 'episode',
      value: [wall3.ygJon21, wall3.ygMance21, wall.ygQhorinDead],
    },
    {
      episode: 25,
      chapter: 170,
      source: 'episode',
      value: [
        wall3.ygJon25,
        wall3.ygOrell25,
        wall3.ygTormund25,
        wall3.ygMance21,
      ],
    },
    {
      episode: 29,
      chapter: 185,
      source: 'episode',
      value: [
        wall3.ygJon29,
        wall3.ygOrell29,
        wall3.ygTormund29,
        wall3.ygMance21,
      ],
    },
    {
      episode: 30,
      chapter: 192,
      source: 'episode',
      value: [
        wall3.ygJon30,
        wall3.ygOrell29,
        wall3.ygTormund29,
        wall3.ygMance21,
      ],
    },
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [wall3.ygJon151, wall3.ygMance151, wall.ygLord],
    },
    {
      episode: 23,
      chapter: 159,
      source: 'chapter',
      value: [
        wall3.ygJon159,
        wall3.ygTormund159,
        wall3.ygStyr159,
        wall3.ygMance151,
      ],
    },
    {
      episode: 25,
      chapter: 170,
      source: 'chapter',
      value: [
        wall3.ygJon170,
        wall3.ygStyr159,
        wall3.ygTormund159,
        wall3.ygMance151,
      ],
    },
    {
      episode: 29,
      chapter: 185,
      source: 'chapter',
      value: [
        wall3.ygJon185,
        wall3.ygStyr185,
        wall3.ygTormund159,
        wall3.ygMance151,
      ],
    },
    // Stage 4 (#1768). The show: Tormund's band (31), Mole's Town (38) and
    // her death at Castle Black (39). The books: her death in the Thenns'
    // attack on Castle Black, Jon VII (199).
    {
      episode: 31,
      chapter: 199,
      source: 'episode',
      value: [
        wall3.ygJon30,
        wall4.ygTormund31,
        wall3.ygOrell29,
        wall3.ygMance21,
      ],
    },
    {
      episode: 38,
      chapter: 199,
      source: 'episode',
      value: [
        wall3.ygJon30,
        wall4.ygTormund31,
        wall4.ygGilly38,
        wall3.ygOrell29,
        wall3.ygMance21,
      ],
    },
    {
      episode: 39,
      chapter: 199,
      source: 'episode',
      value: [
        wall4.ygJon39,
        wall4.ygPyp39,
        wall4.ygTormund39,
        wall4.ygGilly38,
        wall4.ygMance39,
      ],
    },
    // Older stale cards (#2716), the show’s, "The Wars to Come" (41): Mance dies.
    {
      episode: 41,
      chapter: 344,
      source: 'episode',
      value: [
        wall4.ygJon39,
        wall4.ygPyp39,
        wall4.ygTormund39,
        wall4.ygGilly38,
        wall4.ygMance41,
      ],
    },
    // Present states (#2725), "Mother's Mercy" (50): Jon is killed by his
    // brothers.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        wall4.ygJon50,
        wall4.ygPyp39,
        wall4.ygTormund39,
        wall4.ygGilly38,
        wall4.ygMance41,
      ],
    },
    {
      episode: 39,
      chapter: 199,
      source: 'chapter',
      value: [
        wall4.ygJon199,
        wall4.ygStyr199,
        wall3.ygTormund159,
        wall3.ygMance151,
      ],
    },
    // Older stale cards (#2719), Jon III (282): Mance burns, as the books tell
    // it there. Episode 52 only orders the entry.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall4.ygJon199,
        wall4.ygStyr199,
        wall3.ygTormund159,
        wall3.ygMance151B282,
      ],
    },
    // Older stale cards (#2719), Melisandre I (303): Mance is alive, no longer
    // king. Episode 55 only orders the entry.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall4.ygJon199,
        wall4.ygStyr199,
        wall3.ygTormund159,
        wall3.ygMance151B282B303,
      ],
    },
  ],
  // Books only: Jon VII (chapter 127), and Jon VIII (142) where his head
  // comes back.
  'ebben': [
    {
      episode: 17,
      chapter: 127,
      source: 'chapter',
      value: [wall.ebbQhorin, wall.ebbJon],
    },
    {
      episode: 20,
      chapter: 142,
      source: 'chapter',
      value: [wall.ebbQhorinDead, wall.ebbLord],
    },
  ],
  'dalbridge': [
    { episode: 17, chapter: 127, source: 'chapter', value: [wall.dalQhorin] },
  ],
  'lord-of-bones': [
    {
      episode: 18,
      chapter: 142,
      source: 'chapter',
      value: [wall.lobJon, wall.lobQhorin, wall.lobYgritte, wall.lobEbben],
    },
    // Stage 3 (#1656): Jon brought to Mance in Jon I (151).
    {
      episode: 21,
      chapter: 151,
      source: 'chapter',
      value: [
        wall3.lbJon151,
        wall3.lbMance151,
        wall3.lbYgritte151,
        wall.lobQhorin,
      ],
    },
    // Stage 4 (#1768), books only: Ygritte's death in Jon VII (199), and
    // Jon IX (213), where he is a captive witness at Jon's trial.
    {
      episode: 39,
      chapter: 199,
      source: 'chapter',
      value: [
        wall3.lbJon151,
        wall3.lbMance151,
        wall4.lbYgritte199,
        wall.lobQhorin,
      ],
    },
    {
      episode: 39,
      chapter: 213,
      source: 'chapter',
      value: [
        wall4.lbJon213,
        wall4.lbJanos213,
        wall4.lbAlliser213,
        wall4.lbYgritte199,
        wall3.lbMance151,
      ],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'chapter',
      value: [
        wall4.lbJon217,
        wall4.lbJanos213,
        wall4.lbAlliser213,
        wall4.lbYgritte199,
        wall4.lbMance217,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.lbJon272,
        wall6.lbJanos272,
        wall6.lbAlliser272,
        wall4.lbYgritte199,
        wall4.lbMance217,
      ],
    },
    // Jon III (282): Mance burns, as the reader believes until Melisandre I.
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall6.lbJon272,
        wall6.lbJanos272,
        wall6.lbAlliser272,
        wall4.lbYgritte199,
        wall6.lbMance282,
      ],
    },
    // Jon IV (289): Stannis hands him over to Jon.
    {
      episode: 53,
      chapter: 289,
      source: 'chapter',
      value: [
        wall6.lbJon289,
        wall6.lbStannis289,
        wall6.lbMance282,
        wall6.lbJanos272,
        wall6.lbAlliser272,
      ],
    },
    // Stage 6, the Wall (#1964): Melisandre I (303), which tells that he was
    // the man burned in Mance's place. See `wall6`.
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall6.lbMance303,
        wall6.lbMelisandre303,
        wall6.lbJon303,
        wall6.lbStannis303,
        wall4.lbYgritte199,
      ],
    },
  ],
  'balon-greyjoy': [
    {
      episode: 12,
      chapter: 85,
      source: 'episode',
      value: [winterfell.balTheonShow, winterfell.balAshaShow],
    },
    {
      episode: 13,
      chapter: 98,
      source: 'episode',
      value: [winterfell.balTheonWar, winterfell.balAshaWar],
    },
    {
      episode: 12,
      chapter: 85,
      source: 'chapter',
      value: [winterfell.balTheonBook, winterfell.balAeronBook],
    },
    {
      episode: 13,
      chapter: 98,
      source: 'chapter',
      value: [
        winterfell.balTheonPlan,
        winterfell.balAshaBook,
        winterfell.balVictarion,
        winterfell.balAeronPlan,
      ],
    },
    // Stage 3 (#1658). The show: the box from the Dreadfort, "Mhysa" (30).
    // The books: his death, told in Catelyn V (189); episode 52, where the
    // show kills him, only orders that entry.
    {
      episode: 30,
      chapter: 298,
      source: 'episode',
      value: [bran3.baTheon30, bran3.baAsha30, bran3.baRamsay30],
    },
    // Stage 4 (#1769), the show alone: the raid on the Dreadfort, "The
    // Laws of Gods and Men" (36). The Wayward Bride (298) only orders it.
    {
      episode: 36,
      chapter: 298,
      source: 'episode',
      value: [bran3.baTheon30, dreadfort4.baAsha36, dreadfort4.baRamsay36],
    },
    {
      episode: 52,
      chapter: 189,
      source: 'chapter',
      value: [
        bran3.baTheon189,
        bran3.baAsha189,
        bran3.baVictarion189,
        bran3.baAeron189,
      ],
    },
    // Stage 6 (#1970), the show: "Home" (52), where he dies, ordered by The
    // Prophet (227). He keeps the cards he died with.
    {
      episode: 52,
      chapter: 227,
      source: 'episode',
      value: [
        riverlands6.balYara52,
        riverlands6.balTheon52,
        dreadfort4.baRamsay36,
      ],
    },
  ],
  'asha-greyjoy': [
    {
      episode: 12,
      chapter: 98,
      source: 'episode',
      value: [winterfell.ashBalonShow, winterfell.ashTheonShow],
    },
    {
      episode: 18,
      chapter: 130,
      source: 'episode',
      value: [winterfell.ashTheonWinterfellShow],
    },
    {
      episode: 12,
      chapter: 98,
      source: 'chapter',
      value: [
        winterfell.ashTheonBook,
        winterfell.ashBalonBook,
        winterfell.ashVictarion,
        winterfell.ashAeron,
      ],
    },
    {
      episode: 18,
      chapter: 130,
      source: 'chapter',
      value: [winterfell.ashTheonWinterfellBook, winterfell.ashDagmerBook],
    },
    // Older stale cards (#2732), Catelyn VI (193): Roose tells Robb that
    // Ramsay holds Theon. Episode 18 only orders the entry.
    {
      episode: 18,
      chapter: 193,
      source: 'chapter',
      value: [winterfell.ashTheon193, winterfell.ashDagmerBook],
    },
    // Stage 3 (#1658): the box from the Dreadfort, "Mhysa" (30). The
    // Wayward Bride of A Dance with Dragons (298), where the books give her
    // Ramsay's letter, only orders the entry. The books keep her off the
    // page in the stage, and her book cards name no one who dies in it.
    {
      episode: 30,
      chapter: 298,
      source: 'episode',
      value: [bran3.asTheon30, bran3.asBalon30, bran3.asRamsay30],
    },
    // Stage 4 (#1769), the show alone: the raid, "The Laws of Gods and
    // Men" (36). The episode's notes say the books have no equivalent; The
    // Wayward Bride (298) only orders it.
    {
      episode: 36,
      chapter: 298,
      source: 'episode',
      value: [dreadfort4.asTheon36, dreadfort4.asRamsay36, bran3.asBalon30],
    },
    // Stage 5, the books (#1865): The Kraken's Daughter (237), The Iron
    // Captain (244) and The Drowned Man (245).
    {
      episode: 55,
      chapter: 237,
      source: 'chapter',
      value: [riverlands5.ashAeron237, riverlands5.ashBalon237],
    },
    {
      episode: 55,
      chapter: 244,
      source: 'chapter',
      value: [
        riverlands5.ashVictarion244,
        riverlands5.ashEuron244,
        riverlands5.ashAeron244,
        riverlands5.ashBalon237,
      ],
    },
    {
      episode: 55,
      chapter: 245,
      source: 'chapter',
      value: [
        riverlands5.ashEuron245,
        riverlands5.ashVictarion245,
        riverlands5.ashAeron245,
        riverlands5.ashBalon237,
      ],
    },
    // The Reaver (255) tells her flight; its episode is free on her page.
    {
      episode: 55,
      chapter: 255,
      source: 'chapter',
      value: [
        riverlands5.ashEuron255,
        riverlands5.ashVictarion255,
        riverlands5.ashAeron255,
        riverlands5.ashBalon255,
      ],
    },
    // Stage 6 (#1965), the books: the stage's opening (272), The Wayward Bride
    // (298), ordered by "Home" (52), which lists it, The King's Prize (314)
    // and The Sacrifice (334). Her show side is the Iron Islands and Meereen
    // groups' (#1970, #1968). See the `north6` block.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        north6.agBalon272,
        north6.agEuron272,
        north6.agVictarion272,
        north6.agAeron272,
      ],
    },
    {
      episode: 52,
      chapter: 298,
      source: 'chapter',
      value: [
        north6.agRamsay298,
        north6.agTheon298,
        north6.agStannis298,
        north6.agEuron298,
      ],
    },
    {
      episode: 57,
      chapter: 314,
      source: 'chapter',
      value: [
        north6.agStannis314,
        north6.agTheon298,
        north6.agRamsay298,
        north6.agEuron298,
      ],
    },
    {
      episode: 54,
      chapter: 334,
      source: 'chapter',
      value: [
        north6.agTheon334,
        north6.agStannis334,
        north6.agArnolf334,
        north6.agJeyne334,
        north6.agEuron298,
      ],
    },
    // Stage 6 (#1970), the show: "Home" (52), "Book of the Stranger" (54) and
    // "The Door" (55), ordered as her roles and Theon's are. From "The Broken
    // Man" (57) she is Meereen's (#1968).
    {
      episode: 52,
      chapter: 227,
      source: 'episode',
      value: [
        riverlands6.ashBalon52,
        riverlands6.ashTheon52,
        riverlands6.ashRamsay52,
      ],
    },
    {
      episode: 54,
      chapter: 334,
      source: 'episode',
      value: [
        riverlands6.ashTheon54,
        riverlands6.ashBalon52,
        riverlands6.ashRamsay52,
      ],
    },
    {
      episode: 55,
      chapter: 298,
      source: 'episode',
      value: [
        riverlands6.ashEuron55,
        riverlands6.ashTheon55,
        riverlands6.ashBalon55,
        riverlands6.ashAeron55,
      ],
    },
    // Stage 6, the show from "The Broken Man" (#1968).
    {
      episode: 57,
      chapter: 328,
      source: 'episode',
      value: [meereen6.asTheon57, meereen6.asEuron57, meereen6.asBalon57],
    },
    {
      episode: 59,
      chapter: 342,
      source: 'episode',
      value: [
        meereen6.asDaenerys59,
        meereen6.asTheon59,
        meereen6.asEuron57,
        meereen6.asBalon57,
      ],
    },
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.asEuron62,
        dragonstone7.asTheon62,
        dragonstone7.asEllaria62,
        dragonstone7.asDaenerys62,
        meereen6.asBalon57,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.asEuron63,
        dragonstone7.asCersei63,
        dragonstone7.asEllaria63,
        dragonstone7.asTheon62,
        dragonstone7.asDaenerys62,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Theon frees Yara from Euron’s ship.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.asEuron63,
        dragonstone7.asCersei63,
        dragonstone7.asEllaria68,
        dragonstone7.asTheon62,
        dragonstone7.asDaenerys62,
      ],
    },
    // Season 8 (#2634), "The Bells" (72): Cersei dies in the Red Keep.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.asEuron63,
        dragonstone7.asCersei72,
        dragonstone7.asEllaria68,
        dragonstone7.asTheon62,
        dragonstone7.asDaenerys62,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Daenerys dies. The aftermath
    // (#2658): Yara demands Jon's death at the Dragonpit.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.asEuron63,
        dragonstone7.asCersei72,
        dragonstone7.asEllaria68,
        dragonstone7.asTheon62,
        aftermath8.asDaenerys73,
      ],
    },
  ],
  'aeron-greyjoy': [
    {
      episode: 55,
      chapter: 85,
      source: 'chapter',
      value: [winterfell.aerTheon85, winterfell.aerBalon85],
    },
    {
      episode: 55,
      chapter: 98,
      source: 'chapter',
      value: [
        winterfell.aerBalon98,
        winterfell.aerVictarion,
        winterfell.aerTheon98,
        winterfell.aerAsha,
      ],
    },
    {
      episode: 55,
      chapter: 111,
      source: 'chapter',
      value: [winterfell.aerTheon111, winterfell.aerBalon98],
    },
    // Stage 3 (#1658): Balon's death, told in Catelyn V (189).
    {
      episode: 55,
      chapter: 189,
      source: 'chapter',
      value: [winterfell.aerTheon111, bran3.aeBalon189],
    },
    // Stage 5, the books (#1865): The Prophet (227), The Iron Captain
    // (244) and The Drowned Man (245).
    {
      episode: 55,
      chapter: 227,
      source: 'chapter',
      value: [
        riverlands5.aerBalon227,
        riverlands5.aerVictarion227,
        riverlands5.aerAsha227,
      ],
    },
    {
      episode: 55,
      chapter: 244,
      source: 'chapter',
      value: [
        riverlands5.aerEuron244,
        riverlands5.aerVictarion244,
        riverlands5.aerAsha227,
        riverlands5.aerBalon227,
      ],
    },
    {
      episode: 55,
      chapter: 245,
      source: 'chapter',
      value: [
        riverlands5.aerEuron245,
        riverlands5.aerVictarion245,
        riverlands5.aerAsha245,
        riverlands5.aerBalon227,
      ],
    },
    // Stage 6 (#1970), the show: "The Door" (55), his gate, ordered by The
    // Drowned Man (245).
    {
      episode: 55,
      chapter: 245,
      source: 'episode',
      value: [
        riverlands6.aerEuron55,
        riverlands6.aerYara55,
        riverlands6.aerTheon55,
        riverlands6.aerBalon55,
      ],
    },
    // Season 8 (#2692), "The Bells" (72): Euron dies.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands6.aerEuron72,
        riverlands6.aerYara55,
        riverlands6.aerTheon55,
        riverlands6.aerBalon55,
      ],
    },
  ],
  'victarion-greyjoy': [
    {
      episode: 13,
      chapter: 98,
      source: 'chapter',
      value: [
        winterfell.vicBalon,
        winterfell.vicAeron,
        winterfell.vicTheon,
        winterfell.vicAsha,
      ],
    },
    // Stage 3 (#1658): Balon's death, told in Catelyn V (189). Episode 52,
    // where the show kills Balon, only orders the entry.
    {
      episode: 52,
      chapter: 189,
      source: 'chapter',
      value: [
        bran3.viBalon189,
        winterfell.vicAeron,
        winterfell.vicTheon,
        winterfell.vicAsha,
      ],
    },
    // Stage 5, the books (#1865): The Iron Captain (244), The Drowned
    // Man (245) and The Reaver (255).
    {
      episode: 55,
      chapter: 244,
      source: 'chapter',
      value: [
        riverlands5.vicEuron244,
        riverlands5.vicAeron244,
        riverlands5.vicAsha244,
        bran3.viBalon189,
      ],
    },
    {
      episode: 55,
      chapter: 245,
      source: 'chapter',
      value: [
        riverlands5.vicEuron245,
        riverlands5.vicAsha245,
        riverlands5.vicAeron245,
        bran3.viBalon189,
      ],
    },
    {
      episode: 55,
      chapter: 255,
      source: 'chapter',
      value: [
        riverlands5.vicEuron255,
        riverlands5.vicDaenerys255,
        riverlands5.vicAsha255,
        riverlands5.vicAeron255,
        bran3.viBalon189,
      ],
    },
    // Stage 6, the books (#1968): the Iron Fleet in Slaver’s Bay.
    {
      episode: 57,
      chapter: 328,
      source: 'chapter',
      value: [
        meereen6.vicDaenerys328,
        meereen6.vicMoqorro328,
        riverlands5.vicEuron255,
        riverlands5.vicAsha255,
        bran3.viBalon189,
      ],
    },
    {
      episode: 59,
      chapter: 335,
      source: 'chapter',
      value: [
        meereen6.vicMoqorro335,
        meereen6.vicEuron335,
        meereen6.vicDaenerys328,
        riverlands5.vicAsha255,
        bran3.viBalon189,
      ],
    },
  ],
  'dagmer': [
    {
      episode: 15,
      chapter: 111,
      source: 'episode',
      value: [winterfell.dagTheonShow15],
    },
    {
      episode: 16,
      chapter: 120,
      source: 'episode',
      value: [winterfell.dagTheonShow16, winterfell.dagRodrikShow],
    },
    {
      episode: 20,
      chapter: 143,
      source: 'episode',
      value: [winterfell.dagTheonShow20, winterfell.dagLuwinShow],
    },
    {
      episode: 15,
      chapter: 111,
      source: 'chapter',
      value: [
        winterfell.dagTheonBook,
        winterfell.dagBalonBook,
        winterfell.dagAeronBook,
      ],
    },
    {
      episode: 18,
      chapter: 130,
      source: 'chapter',
      value: [
        winterfell.dagTheonBook130,
        winterfell.dagAshaBook130,
        winterfell.dagRodrikBook130,
      ],
    },
    // Older stale cards (#2732), Theon VI (140): Rodrik is killed outside
    // Winterfell. Episode 18 only orders the entry.
    {
      episode: 18,
      chapter: 140,
      source: 'chapter',
      value: [
        winterfell.dagTheonBook130,
        winterfell.dagAshaBook130,
        winterfell.dagRodrikBook140,
      ],
    },
    // Stage 3 (#1658): his death, the show's alone, told in the letter
    // read at Pyke in "Mhysa" (30). Chapter 344 only orders it, as it does
    // his status.
    {
      episode: 30,
      chapter: 344,
      source: 'episode',
      value: [bran3.daTheon30, bran3.daLuwin30, bran3.daRamsay30],
    },
    // Stage 6 (#1970), the show: "The Red Woman" (51), ordered by the stage's
    // opening (272), which types Theon and Luwin for the stage.
    {
      episode: 51,
      chapter: 272,
      source: 'episode',
      value: [riverlands6.dagTheon51, riverlands6.dagLuwin51, bran3.daRamsay30],
    },
    // Stage 6 (#1970), the books: an opening at the prologue (272), ordered by
    // "The Red Woman" (51), that types the dead Rodrik as such and tells the
    // retreat in the past.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        riverlands6.dagTheon272,
        riverlands6.dagAsha272,
        riverlands6.dagRodrik272,
      ],
    },
  ],
  'black-lorren': [
    {
      episode: 17,
      chapter: 124,
      source: 'chapter',
      value: [winterfell.lorTheon124],
    },
    {
      episode: 17,
      chapter: 140,
      source: 'chapter',
      value: [
        winterfell.lorTheon140,
        winterfell.lorWex140,
        winterfell.lorRodrik140,
      ],
    },
    {
      episode: 17,
      chapter: 143,
      source: 'chapter',
      value: [winterfell.lorTheon143],
    },
  ],
  'wex-pyke': [
    {
      episode: 13,
      chapter: 98,
      source: 'chapter',
      value: [winterfell.wexTheon98],
    },
    {
      episode: 13,
      chapter: 140,
      source: 'chapter',
      value: [winterfell.wexTheon140, winterfell.wexLorren140],
    },
  ],
  'farlen': [
    {
      episode: 16,
      chapter: 124,
      source: 'chapter',
      value: [winterfell.farTheon124, winterfell.farBran],
    },
    {
      episode: 16,
      chapter: 130,
      source: 'chapter',
      value: [winterfell.farTheon130, winterfell.farBran],
    },
  ],
  'meera-reed': [
    {
      episode: 22,
      chapter: 95,
      source: 'chapter',
      value: [winterfell.meeJojen95, winterfell.meeBran95],
    },
    {
      episode: 22,
      chapter: 124,
      source: 'chapter',
      value: [
        winterfell.meeBran124,
        winterfell.meeJojen124,
        winterfell.meeOsha124,
      ],
    },
    {
      episode: 22,
      chapter: 143,
      source: 'chapter',
      value: [
        winterfell.meeBran143,
        winterfell.meeJojen143,
        winterfell.meeHodor143,
      ],
    },
    // Stage 3 (#1658): her first show cards, "Dark Wings, Dark Words" (22),
    // "The Rains of Castamere" (29) and "Mhysa" (30). The books: Bran I
    // (153) and Bran II (168), where she tells the tale of the knight of
    // the laughing tree; the episode only orders that entry.
    {
      episode: 22,
      chapter: 153,
      source: 'episode',
      value: [
        bran3.meJojen22,
        bran3.meBran22,
        bran3.meOsha22,
        bran3.meRickon22,
      ],
    },
    {
      episode: 29,
      chapter: 184,
      source: 'episode',
      value: [
        bran3.meBran29,
        bran3.meJojen22,
        bran3.meOsha29,
        bran3.meRickon29,
        bran3.meHodor29,
      ],
    },
    {
      episode: 30,
      chapter: 200,
      source: 'episode',
      value: [
        bran3.meSam30,
        bran3.meGilly30,
        bran3.meBran30,
        bran3.meJojen22,
        bran3.meHodor29,
      ],
    },
    {
      episode: 22,
      chapter: 153,
      source: 'chapter',
      value: [bran3.meBran153, bran3.meJojen153, winterfell.meeHodor143],
    },
    {
      episode: 24,
      chapter: 168,
      source: 'chapter',
      value: [bran3.meBran168, bran3.meJojen153, winterfell.meeHodor143],
    },
    // Stage 4 (#1768). The show: Craster's Keep (35) and the cave (40). The
    // books: Bran IV (200).
    {
      episode: 35,
      chapter: 276,
      source: 'episode',
      value: [wall4.meBran35, wall4.meKarl35, wall4.meJojen35, bran3.meHodor29],
    },
    {
      episode: 40,
      chapter: 285,
      source: 'episode',
      value: [wall4.meBran40, wall4.meJojen40, wall4.meCrow40, bran3.meHodor29],
    },
    {
      episode: 30,
      chapter: 200,
      source: 'chapter',
      value: [
        wall4.meBran200,
        wall4.meSam200,
        bran3.meJojen153,
        winterfell.meeHodor143,
      ],
    },
    // Stage 6 (#1966). The show: "Home" (52), "The Door" (55), "Blood of My
    // Blood" (56) and "The Winds of Winter" (60). The books: Bran I to III (276,
    // 285, 306).
    {
      episode: 52,
      chapter: 306,
      source: 'episode',
      value: [
        beyond6.meBran52,
        beyond6.meHodor52,
        wall4.meJojen40,
        wall4.meCrow40,
      ],
    },
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        beyond6.meBran55,
        beyond6.meHodor55,
        beyond6.meSummer55,
        beyond6.meNightKing55,
        wall4.meJojen40,
      ],
    },
    {
      episode: 56,
      chapter: 344,
      source: 'episode',
      value: [
        beyond6.meBenjen56,
        beyond6.meBran56,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        beyond6.meBenjen60,
        beyond6.meBran60,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
    {
      episode: 34,
      chapter: 276,
      source: 'chapter',
      value: [
        beyond6.meBran276,
        beyond6.meColdhands276,
        beyond6.meJojen276,
        beyond6.meHodor276,
      ],
    },
    {
      episode: 56,
      chapter: 285,
      source: 'chapter',
      value: [
        beyond6.meJojen285,
        beyond6.meBran285,
        beyond6.meColdhands285,
        beyond6.meHodor285,
      ],
    },
    {
      episode: 52,
      chapter: 306,
      source: 'chapter',
      value: [
        beyond6.meJojen306,
        beyond6.meBran306,
        beyond6.meCrow306,
        beyond6.meHodor285,
      ],
    },
    // Season 7, the show (#2615): Castle Black at 61, Winterfell at 63, her farewell
    // at 64.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        north7.meBran61,
        north7.meEdd61,
        beyond6.meBenjen60,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        north7.meBran63,
        north7.meEdd61,
        beyond6.meBenjen60,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        north7.meBran64,
        north7.meEdd61,
        beyond6.meBenjen60,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
    // Stage 7, Beyond the Wall (#2616): Benjen dies in "Beyond the Wall"
    // (66), so his card turns to the past tense. The rest is her 64 page.
    {
      episode: 66,
      chapter: 344,
      source: 'episode',
      value: [
        north7.meBran64,
        north7.meEdd61,
        beyond7.meBenjen66,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
    // Season 8 (#2634), "The Long Night" (70): Edd is killed in the battle.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        north7.meBran64,
        north7.meEdd70,
        beyond7.meBenjen66,
        beyond6.meHodor55,
        wall4.meJojen40,
      ],
    },
  ],
  'jojen-reed': [
    {
      episode: 22,
      chapter: 95,
      source: 'chapter',
      value: [
        winterfell.jojMeera95,
        winterfell.jojBran95,
        winterfell.jojSummer95,
      ],
    },
    {
      episode: 22,
      chapter: 102,
      source: 'chapter',
      value: [
        winterfell.jojBran102,
        winterfell.jojMeera102,
        winterfell.jojSummer102,
      ],
    },
    {
      episode: 22,
      chapter: 143,
      source: 'chapter',
      value: [
        winterfell.jojBran143,
        winterfell.jojMeera143,
        winterfell.jojHodor143,
      ],
    },
    // Stage 3 (#1658): his first show cards, "Dark Wings, Dark Words" (22),
    // "The Rains of Castamere" (29) and "Mhysa" (30). The books: Bran I
    // (153).
    {
      episode: 22,
      chapter: 153,
      source: 'episode',
      value: [
        bran3.joBran22,
        bran3.joMeera22,
        bran3.joOsha22,
        bran3.joRickon22,
        bran3.joSummer22,
      ],
    },
    {
      episode: 29,
      chapter: 184,
      source: 'episode',
      value: [
        bran3.joBran29,
        bran3.joJon29,
        bran3.joOsha29,
        bran3.joRickon29,
        bran3.joMeera22,
      ],
    },
    {
      episode: 30,
      chapter: 200,
      source: 'episode',
      value: [
        bran3.joBran30,
        bran3.joMeera30,
        bran3.joHodor30,
        bran3.joSam30,
        bran3.joGilly30,
      ],
    },
    {
      episode: 22,
      chapter: 153,
      source: 'chapter',
      value: [
        bran3.joBran153,
        bran3.joMeera153,
        bran3.joSummer153,
        winterfell.jojHodor143,
      ],
    },
    // Stage 4 (#1768). The show: Craster's Keep (35) and his death at the
    // cave (40). The books: Bran IV (200).
    {
      episode: 35,
      chapter: 276,
      source: 'episode',
      value: [wall4.joBran35, wall4.joKarl35, bran3.joMeera30, bran3.joHodor30],
    },
    {
      episode: 40,
      chapter: 344,
      source: 'episode',
      value: [wall4.joBran40, wall4.joMeera40, wall4.joCrow40, bran3.joHodor30],
    },
    {
      episode: 30,
      chapter: 200,
      source: 'chapter',
      value: [
        wall4.joBran200,
        wall4.joSam200,
        wall4.joColdhands200,
        bran3.joMeera153,
      ],
    },
    // Stage 6 (#1966), the books' alone: Bran I to III (276, 285, 306). His show
    // page keeps the cards he died with in "The Children" (40).
    {
      episode: 34,
      chapter: 276,
      source: 'chapter',
      value: [beyond6.joBran276, beyond6.joMeera276, beyond6.joColdhands276],
    },
    {
      episode: 56,
      chapter: 285,
      source: 'chapter',
      value: [beyond6.joMeera285, beyond6.joBran285, beyond6.joColdhands285],
    },
    {
      episode: 52,
      chapter: 306,
      source: 'chapter',
      value: [beyond6.joBran306, beyond6.joMeera306, beyond6.joCrow306],
    },
  ],
  'ramsay-snow': [
    {
      episode: 30,
      chapter: 140,
      source: 'chapter',
      value: [winterfell.ramTheon, winterfell.ramRoose, winterfell.ramRodrik],
    },
    // Older stale cards (#2732), Catelyn VI (193): Roose tells Robb that
    // Ramsay holds Theon. Episode 30 only orders the entry.
    {
      episode: 30,
      chapter: 193,
      source: 'chapter',
      value: [
        winterfell.ramTheon193,
        winterfell.ramRoose,
        winterfell.ramRodrik,
      ],
    },
    // Stage 3 (#1658): his first show cards, at his show gate, "Mhysa"
    // (30). Reek I of A Dance with Dragons (284) only orders the entry.
    {
      episode: 30,
      chapter: 284,
      source: 'episode',
      value: [bran3.raTheon30, bran3.raRoose30, bran3.raBalon30],
    },
    // Stage 4 (#1769). The show: "The Lion and the Rose" (32), "The Laws of
    // Gods and Men" (36) and "The Mountain and the Viper" (38); Reek I and
    // II of A Dance with Dragons (284 and 292), past the stage, only order
    // them. The books: Jaime IX (216), the legitimisation; episode 38 only
    // orders it.
    {
      episode: 32,
      chapter: 284,
      source: 'episode',
      value: [
        dreadfort4.raTheon32,
        dreadfort4.raRoose32,
        dreadfort4.raMyranda32,
        bran3.raBalon30,
      ],
    },
    {
      episode: 36,
      chapter: 292,
      source: 'episode',
      value: [
        dreadfort4.raTheon36,
        dreadfort4.raAsha36,
        dreadfort4.raMyranda36,
        dreadfort4.raRoose32,
        bran3.raBalon30,
      ],
    },
    {
      episode: 38,
      chapter: 292,
      source: 'episode',
      value: [
        dreadfort4.raTheon38,
        dreadfort4.raRoose38,
        dreadfort4.raAsha36,
        dreadfort4.raMyranda36,
      ],
    },
    {
      episode: 38,
      chapter: 216,
      source: 'chapter',
      value: [
        dreadfort4.raRoose216,
        dreadfort4.raTommen216,
        winterfell.ramTheon193,
        winterfell.ramRodrik,
      ],
    },
    // Stage 5 (#1862), the show alone: Winterfell, "High Sparrow" (43) to
    // "Mother's Mercy" (50).
    {
      episode: 43,
      chapter: 292,
      source: 'episode',
      value: [
        winterfell5.ramRoose43,
        winterfell5.ramSansa43,
        winterfell5.ramPetyr43,
        winterfell5.ramTheon43,
        winterfell5.ramMyranda43,
      ],
    },
    {
      episode: 45,
      chapter: 304,
      source: 'episode',
      value: [
        winterfell5.ramMyranda45,
        winterfell5.ramTheon45,
        winterfell5.ramWalda45,
        winterfell5.ramRoose45,
        winterfell5.ramSansa45,
      ],
    },
    {
      episode: 46,
      chapter: 309,
      source: 'episode',
      value: [
        winterfell5.ramSansa46,
        winterfell5.ramTheon46,
        winterfell5.ramMyranda45,
        winterfell5.ramWalda45,
        winterfell5.ramRoose45,
      ],
    },
    {
      episode: 47,
      chapter: 318,
      source: 'episode',
      value: [
        winterfell5.ramSansa47,
        winterfell5.ramTheon47,
        winterfell5.ramMyranda45,
        winterfell5.ramWalda45,
        winterfell5.ramRoose45,
      ],
    },
    {
      episode: 48,
      chapter: 330,
      source: 'episode',
      value: [
        winterfell5.ramRoose48,
        winterfell5.ramSansa47,
        winterfell5.ramTheon47,
        winterfell5.ramMyranda45,
        winterfell5.ramWalda45,
      ],
    },
    {
      episode: 49,
      chapter: 334,
      source: 'episode',
      value: [
        winterfell5.ramStannis49,
        winterfell5.ramRoose48,
        winterfell5.ramSansa47,
        winterfell5.ramTheon47,
        winterfell5.ramMyranda45,
      ],
    },
    {
      episode: 50,
      chapter: 323,
      source: 'episode',
      value: [
        winterfell5.ramStannis50,
        winterfell5.ramMyranda50,
        winterfell5.ramSansa50,
        winterfell5.ramTheon50,
        winterfell5.ramRoose48,
      ],
    },
    // Stage 6 (#1965), the show: "The Red Woman" (51) to "Battle of the
    // Bastards" (59). "The Red Woman" lists A Ghost in Winterfell (318),
    // "Oathbreaker" (53) Reek I (284) and "Book of the Stranger" (54) Jon XIII
    // (341); the rest are ordered at 344. See the `north6` block.
    {
      episode: 51,
      chapter: 318,
      source: 'episode',
      value: [
        north6.raMyranda51,
        north6.raWolkan51,
        north6.raRoose51,
        north6.raSansa51,
        north6.raWalda51,
      ],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        north6.raRoose52,
        north6.raWalda52,
        north6.raWolkan52,
        north6.raSansa52,
        north6.raMyranda51,
      ],
    },
    {
      episode: 53,
      chapter: 284,
      source: 'episode',
      value: [
        north6.raSmalljon53,
        north6.raRickon53,
        north6.raHarald53,
        north6.raOsha53,
        north6.raRoose52,
      ],
    },
    {
      episode: 54,
      chapter: 341,
      source: 'episode',
      value: [
        north6.raOsha54,
        north6.raJon54,
        north6.raSansa54,
        north6.raRickon53,
        north6.raSmalljon53,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        north6.raJon59,
        north6.raRickon59,
        north6.raSansa59,
        north6.raSmalljon59,
        north6.raHarald59,
      ],
    },
    // Stage 6 (#1965), the books: the stage's opening (272), Reek I (284),
    // Reek II (292), Reek III (304), The Prince of Winterfell (309) and Theon
    // I (323).
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        north6.raTheon272,
        north6.raRoose272,
        north6.raTommen272,
        north6.raRodrik272,
      ],
    },
    {
      episode: 53,
      chapter: 284,
      source: 'chapter',
      value: [
        north6.raTheon284,
        north6.raArnolf284,
        north6.raBigWalder284,
        north6.raLittleWalder284,
      ],
    },
    {
      episode: 53,
      chapter: 292,
      source: 'chapter',
      value: [
        north6.raTheon292,
        north6.raRoose292,
        north6.raJeyne292,
        north6.raBigWalder284,
        north6.raLittleWalder284,
      ],
    },
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [
        north6.raRoose304,
        north6.raBarbrey304,
        north6.raTheon304,
        north6.raWalda304,
        north6.raArnolf304,
      ],
    },
    {
      episode: 60,
      chapter: 309,
      source: 'chapter',
      value: [
        north6.raJeyne309,
        north6.raTheon309,
        north6.raRoose304,
        north6.raBarbrey304,
        north6.raWalda304,
      ],
    },
    {
      episode: 51,
      chapter: 323,
      source: 'chapter',
      value: [
        north6.raRoose323,
        north6.raLittleWalder323,
        north6.raWyman323,
        north6.raJeyne309,
        north6.raTheon309,
      ],
    },
  ],
  'big-walder-frey': [
    {
      episode: 13,
      chapter: 90,
      source: 'chapter',
      value: [
        winterfell.bigLittle,
        winterfell.bigBran,
        winterfell.bigLuwin,
        winterfell.bigRickon,
        winterfell.bigWalder,
      ],
    },
    // Present states (#2726), Bran VI (120): Theon takes Winterfell. Episode
    // 15 only orders it.
    {
      episode: 15,
      chapter: 120,
      source: 'chapter',
      value: [
        winterfell.bigLittle,
        winterfell.bwBran120,
        winterfell.bigLuwin,
        winterfell.bigRickon,
        winterfell.bigWalder,
      ],
    },
    // Present states (#2726), Theon IV (124): Rickon is gone. Episode 16
    // only orders it.
    {
      episode: 16,
      chapter: 124,
      source: 'chapter',
      value: [
        winterfell.bigLittle,
        winterfell.bwBran120,
        winterfell.bigLuwin,
        north6.bwRickon272,
        winterfell.bigWalder,
      ],
    },
    // Present states (#2726), Bran VII (143): Winterfell is in ashes.
    // Episode 20 only orders it.
    {
      episode: 20,
      chapter: 143,
      source: 'chapter',
      value: [
        north6.bwLittleWalder272,
        winterfell.bwBran120,
        winterfell.bwLuwin143,
        north6.bwRickon272,
        winterfell.bigWalder,
      ],
    },
    // Stage 6 (#1965), the books: the stage's opening (272), Reek I (284),
    // Reek III (304) and Theon I (323). See the `north6` block.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        north6.bwLittleWalder272,
        north6.bwBran272,
        north6.bwRickon272,
        north6.bwWalder272,
      ],
    },
    {
      episode: 53,
      chapter: 284,
      source: 'chapter',
      value: [north6.bwTheon284, north6.bwRamsay284],
    },
    {
      episode: 55,
      chapter: 304,
      source: 'chapter',
      value: [north6.bwTheon304, north6.bwRamsay284],
    },
    {
      episode: 51,
      chapter: 323,
      source: 'chapter',
      value: [north6.bwLittleWalder323, north6.bwWyman323, north6.bwRamsay323],
    },
  ],
  'little-walder-frey': [
    {
      episode: 13,
      chapter: 90,
      source: 'chapter',
      value: [
        winterfell.litBig,
        winterfell.litBran,
        winterfell.litHodor,
        winterfell.litShaggydog,
        winterfell.litLuwin,
      ],
    },
    // Present states (#2726), Bran VI (120): Theon takes Winterfell. Episode
    // 15 only orders it.
    {
      episode: 15,
      chapter: 120,
      source: 'chapter',
      value: [
        winterfell.litBig,
        north6.lwBran272,
        winterfell.litHodor,
        winterfell.litShaggydog,
        winterfell.litLuwin,
      ],
    },
    // Present states (#2726), Theon IV (124): the wolves are gone from the
    // godswood with Bran and Rickon. Episode 16 only orders it.
    {
      episode: 16,
      chapter: 124,
      source: 'chapter',
      value: [
        winterfell.litBig,
        north6.lwBran272,
        north6.lwHodor272,
        winterfell.litShaggydog124,
        winterfell.litLuwin,
      ],
    },
    // Present states (#2726), Bran VII (143): Winterfell is in ashes.
    // Episode 20 only orders it.
    {
      episode: 20,
      chapter: 143,
      source: 'chapter',
      value: [
        north6.lwBigWalder272,
        north6.lwBran272,
        north6.lwHodor272,
        winterfell.litShaggydog124,
        winterfell.lwLuwin143,
      ],
    },
    // Stage 6 (#1965), the books: the stage's opening (272) and Reek I (284).
    // He is found dead in Theon I (323) and keeps the cards he died with. See
    // the `north6` block.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        north6.lwBigWalder272,
        north6.lwBran272,
        north6.lwHodor272,
        north6.lwShaggydog272,
      ],
    },
    {
      episode: 53,
      chapter: 284,
      source: 'chapter',
      value: [north6.lwTheon284, north6.lwRamsay284],
    },
  ],
  'wyman-manderly': [
    {
      episode: 60,
      chapter: 90,
      source: 'chapter',
      value: [
        winterfell.wymBran,
        winterfell.wymRodrik,
        winterfell.wymDonella,
        winterfell.wymWendel,
      ],
    },
    {
      episode: 60,
      chapter: 109,
      source: 'chapter',
      value: [winterfell.wymDonellaDead, winterfell.wymRodrik109],
    },
    // Older stale cards (#2732), Theon VI (140): Rodrik is killed outside
    // Winterfell. Episode 60 only orders the entry.
    {
      episode: 60,
      chapter: 140,
      source: 'chapter',
      value: [winterfell.wymDonellaDead, winterfell.wymRodrik140],
    },
    // Stage 6 (#1965), the show, where he opens: "The Winds of Winter" (60),
    // ordered by Davos IV (301), which the episode lists; the books: Davos III
    // (291), Davos IV (301) and Theon I (323), at his episode gate (60). See
    // the `north6` block.
    {
      episode: 60,
      chapter: 301,
      source: 'episode',
      value: [north6.wmJon60, north6.wmLyanna60, north6.wmRobb60],
    },
    // Season 8 (#2692), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [north6.wmJon68, north6.wmLyanna60, north6.wmRobb60],
    },
    // Season 8 (#2692), "The Long Night" (70): Lyanna Mormont dies in the
    // battle.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [north6.wmJon68, north6.wmLyanna70, north6.wmRobb60],
    },
    // The books, from the stage's opening (272).
    {
      episode: 60,
      chapter: 272,
      source: 'chapter',
      value: [north6.wmRodrik272, north6.wmDonella272],
    },
    {
      episode: 60,
      chapter: 291,
      source: 'chapter',
      value: [north6.wmDavos291, north6.wmWendel291, north6.wmRobb291],
    },
    {
      episode: 60,
      chapter: 301,
      source: 'chapter',
      value: [
        north6.wmDavos301,
        north6.wmRickon301,
        north6.wmWex301,
        north6.wmRobett301,
        north6.wmWylla301,
      ],
    },
    {
      episode: 60,
      chapter: 323,
      source: 'chapter',
      value: [
        north6.wmLittleWalder323,
        north6.wmRoose323,
        north6.wmDavos301,
        north6.wmRickon301,
        north6.wmWylla301,
      ],
    },
  ],
  'donella-hornwood': [
    {
      episode: 13,
      chapter: 90,
      source: 'chapter',
      value: [
        winterfell.donBran90,
        winterfell.donRodrik90,
        winterfell.donWyman90,
      ],
    },
    {
      episode: 14,
      chapter: 102,
      source: 'chapter',
      value: [winterfell.donWyman102, winterfell.donRodrik102],
    },
    {
      episode: 15,
      chapter: 109,
      source: 'chapter',
      value: [winterfell.donWymanPast, winterfell.donRodrikPast],
    },
    // Older stale cards (#2732), Theon VI (140): Rodrik is killed outside
    // Winterfell. Episode 15 only orders the entry.
    {
      episode: 15,
      chapter: 140,
      source: 'chapter',
      value: [winterfell.donWymanPast, winterfell.donRodrik140],
    },
  ],
  // Robb's war, the Riverlands and Harrenhal (#1481). Show only: Robb sends
  // him off in episode 11, and he dies in his cell in episode 17.
  'alton-lannister': [
    {
      episode: 11,
      chapter: 81,
      source: 'episode',
      value: [riverlands.altRobb, riverlands.altJaime],
    },
    {
      episode: 17,
      chapter: 112,
      source: 'episode',
      value: [
        riverlands.altJaimeKilled,
        riverlands.altRobbReply,
        riverlands.altCersei,
      ],
    },
    // Season 8 (#2692), "The Bells" (72): Cersei dies.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands.altJaimeKilled,
        riverlands.altRobbReply,
        riverlands.altCersei72,
      ],
    },
  ],
  // Books only: the envoy of Catelyn I (81) and of Tyrion VI (99).
  'cleos-frey': [
    {
      episode: 11,
      chapter: 81,
      source: 'chapter',
      value: [
        riverlands.cleRobb,
        riverlands.cleGreyWind,
        riverlands.cleGreatjon,
      ],
    },
    {
      episode: 11,
      chapter: 99,
      source: 'chapter',
      value: [
        riverlands.cleTyrion,
        riverlands.clePycelle,
        riverlands.cleRobbAnswer,
      ],
    },
    // Older stale cards (#2720), Tyrion XV (141): Tywin has taken over as Hand.
    // Episode 20 only orders the entry; the page copies the one before, one
    // card swapped.
    {
      episode: 20,
      chapter: 141,
      source: 'chapter',
      value: [
        riverlands.cleTyrion141,
        riverlands.clePycelle,
        riverlands.cleRobbAnswer,
      ],
    },
    // Stage 3 (#1655). Books only: Jaime I (145), and Jaime III (165), where
    // he dies. Episodes 22 and 23 only order the entries.
    {
      episode: 22,
      chapter: 145,
      source: 'chapter',
      value: [harrenhal3.cleJaime145, harrenhal3.cleBrienne145],
    },
    {
      episode: 23,
      chapter: 165,
      source: 'chapter',
      value: [harrenhal3.cleJaime165, harrenhal3.cleBrienne145],
    },
  ],
  // Show only: the healer of Robb's camp, from episode 16 to the wedding.
  'talisa-maegyr': [
    {
      episode: 16,
      chapter: 100,
      source: 'episode',
      value: [riverlands.talRobb, riverlands.talCatelyn],
    },
    {
      episode: 20,
      chapter: 137,
      source: 'episode',
      value: [riverlands.talRobbWed],
    },
    // Stage 3 (#1653): "Dark Wings, Dark Words" (22) to "The Rains of
    // Castamere" (29), where she dies. Her chapters only order her.
    {
      episode: 22,
      chapter: 146,
      source: 'episode',
      value: [riverlands3.taRobb22, riverlands3.taCatelyn22],
    },
    {
      episode: 23,
      chapter: 158,
      source: 'episode',
      value: [
        riverlands3.taRobb23,
        riverlands3.taCatelyn23,
        riverlands3.taWillem23,
        riverlands3.taMartyn23,
      ],
    },
    {
      episode: 25,
      chapter: 164,
      source: 'episode',
      value: [
        riverlands3.taRobb25,
        riverlands3.taCatelyn25,
        riverlands3.taRickard25,
        riverlands3.taWillem25,
        riverlands3.taMartyn25,
      ],
    },
    {
      episode: 27,
      chapter: 189,
      source: 'episode',
      value: [riverlands3.taRobb27, riverlands3.taCatelyn27],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'episode',
      value: [
        riverlands3.taRobb29,
        riverlands3.taCatelyn29,
        riverlands3.taWalder29,
        riverlands3.taEdmure29,
      ],
    },
    // Older stale cards (#2716), the show’s, "The Winds of Winter" (60):
    // Walder dies.
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands3.taRobb29,
        riverlands3.taCatelyn29,
        riverlands3.taWalder60,
        riverlands3.taEdmure29,
      ],
    },
  ],
  // The show's Amory dies in episode 16, where his record opens; the
  // book's lives to Arya IX (121).
  'amory-lorch': [
    {
      episode: 16,
      chapter: 88,
      source: 'episode',
      value: [riverlands.lorTywin, riverlands.lorArya, riverlands.lorJaqen],
    },
    {
      episode: 16,
      chapter: 88,
      source: 'chapter',
      value: [riverlands.lorYoren, riverlands.lorTywinBook],
    },
    // Arya VIII: the host marches out and he is left castellan.
    {
      episode: 16,
      chapter: 112,
      source: 'chapter',
      value: [
        riverlands.lorTywinCastellan,
        riverlands.lorJaqenHarrenhal,
        riverlands.lorRorgeHarrenhal,
        riverlands.lorBiterHarrenhal,
        riverlands.lorVargoCastellan,
      ],
    },
    // Arya IX: the Brave Companions take Harrenhal.
    {
      episode: 16,
      chapter: 121,
      source: 'chapter',
      value: [
        riverlands.lorVargoBear,
        riverlands.lorRobett,
        riverlands.lorJaqenFree,
        riverlands.lorRorgeFree,
      ],
    },
    // Older stale cards (#2718), the show’s, "The Children" (40): Tywin dies.
    {
      episode: 40,
      chapter: 344,
      source: 'episode',
      value: [riverlands.lorTywin40, riverlands.lorArya, riverlands.lorJaqen],
    },
  ],
  // Show and books agree on the sword; each has its own men around him.
  'polliver': [
    {
      episode: 14,
      chapter: 100,
      source: 'episode',
      value: [
        riverlands.polArya,
        riverlands.polGregor,
        riverlands.polTywin,
        riverlands.polGendry,
      ],
    },
    {
      episode: 14,
      chapter: 100,
      source: 'chapter',
      value: [
        riverlands.polAryaBook,
        riverlands.polGregorBook,
        riverlands.polChiswyck,
        riverlands.polTickler,
      ],
    },
    // Chiswyck falls to his death in Arya VII (104) and leaves the
    // selection there (#1766).
    {
      episode: 15,
      chapter: 104,
      source: 'chapter',
      value: [
        riverlands.polAryaBook,
        riverlands.polGregorBook,
        riverlands.polTickler,
      ],
    },
    // Stage 4 (#1766). The show: "Two Swords" (31), his death at the inn.
    // The books: Arya XIII (218), his death at the inn at the crossroads.
    {
      episode: 31,
      chapter: 197,
      source: 'episode',
      value: [
        arya4.polArya31,
        arya4.polSandor31,
        arya4.polLommy31,
        riverlands.polGregor,
      ],
    },
    {
      episode: 40,
      chapter: 218,
      source: 'chapter',
      value: [
        arya4.polArya218,
        arya4.polSandor218,
        arya4.polTickler218,
        arya4.polGregor218,
      ],
    },
  ],
  // The show's Tickler dies in episode 15, where his record opens.
  'tickler': [
    {
      episode: 15,
      chapter: 100,
      source: 'episode',
      value: [
        riverlands.tikGregor,
        riverlands.tikGendry,
        riverlands.tikArya,
        riverlands.tikJaqen,
      ],
    },
    {
      episode: 15,
      chapter: 100,
      source: 'chapter',
      value: [
        riverlands.tikGregorBook,
        riverlands.tikChiswyck,
        riverlands.tikAryaBook,
        riverlands.tikPolliver,
      ],
    },
    // Chiswyck falls to his death in Arya VII (104) and leaves the
    // selection there (#1766).
    {
      episode: 15,
      chapter: 104,
      source: 'chapter',
      value: [
        riverlands.tikGregorBook,
        riverlands.tikAryaBook,
        riverlands.tikPolliver,
      ],
    },
    // Stage 4 (#1766). Books only: Arya XIII (218), his death at the inn at
    // the crossroads. Episode 40 only orders it.
    {
      episode: 40,
      chapter: 218,
      source: 'chapter',
      value: [
        arya4.tikArya218,
        arya4.tikSandor218,
        arya4.tikPolliver218,
        arya4.tikGregor218,
      ],
    },
  ],
  // Books only: Arya VI (100), and his fall in Arya VII (104).
  'chiswyck': [
    {
      episode: 14,
      chapter: 100,
      source: 'chapter',
      value: [
        riverlands.chiGregor,
        riverlands.chiTickler,
        riverlands.chiArya,
        riverlands.chiHotPie,
      ],
    },
    {
      episode: 14,
      chapter: 104,
      source: 'chapter',
      value: [
        riverlands.chiAryaNamed,
        riverlands.chiJaqen,
        riverlands.chiGregor,
      ],
    },
  ],
  // Books only: Arya VII (104), and his death in Arya VIII (112).
  'weese': [
    {
      episode: 14,
      chapter: 104,
      source: 'chapter',
      value: [riverlands.weeArya],
    },
    {
      episode: 14,
      chapter: 112,
      source: 'chapter',
      value: [
        riverlands.weeAryaBeaten,
        riverlands.weeJaqen,
        riverlands.weeVargo,
      ],
    },
  ],
  // Books only: Arya VII (104), Arya IX (121) and Arya X (138).
  'vargo-hoat': [
    {
      episode: 15,
      chapter: 104,
      source: 'chapter',
      value: [riverlands.vagTywin],
    },
    {
      episode: 15,
      chapter: 121,
      source: 'chapter',
      value: [riverlands.vagRoose, riverlands.vagAmory, riverlands.vagRobett],
    },
    {
      episode: 15,
      chapter: 138,
      source: 'chapter',
      value: [riverlands.vagRooseCastle, riverlands.vagArya],
    },
    // Stage 3 (#1655). Books only: Jaime III, IV and VI (165, 175 and
    // 188). The episodes only order the entries.
    {
      episode: 23,
      chapter: 165,
      source: 'chapter',
      value: [
        harrenhal3.vagJaime165,
        harrenhal3.vagBrienne165,
        riverlands.vagRooseCastle,
      ],
    },
    {
      episode: 25,
      chapter: 175,
      source: 'chapter',
      value: [
        harrenhal3.vagRoose175,
        harrenhal3.vagBrienne175,
        harrenhal3.vagJaime165,
      ],
    },
    {
      episode: 27,
      chapter: 188,
      source: 'chapter',
      value: [
        harrenhal3.vagBrienne188,
        harrenhal3.vagJaime188,
        harrenhal3.vagRoose188,
      ],
    },
    // Stage 5, the books (#1865): Jaime III (253) tells his death; his cards
    // turn to the past.
    {
      episode: 56,
      chapter: 253,
      source: 'chapter',
      value: [
        riverlands5.vagBrienne253,
        riverlands5.vagJaime253,
        harrenhal3.vagRoose188,
      ],
    },
  ],
  // Stannis, Renly and the stormlands (#1480). The show's cards open at
  // episode 11, the books' at the prologue (chapter 74).
  'stannis-baratheon': [
    // The show: Dragonstone ("The North Remembers").
    {
      episode: 11,
      chapter: 74,
      source: 'episode',
      value: [
        stormlands.staMelisandreFire,
        stormlands.staDavosAlliance,
        stormlands.staRenlyClaim,
      ],
    },
    // The shadow kills Renly in "The Ghost of Harrenhal".
    {
      episode: 15,
      chapter: 107,
      source: 'episode',
      value: [
        stormlands.staRenlyDeadShow,
        stormlands.staMelisandreShadow,
        stormlands.staDavosFleet,
      ],
    },
    // The Blackwater is lost, and Melisandre restores his faith.
    {
      episode: 20,
      chapter: 139,
      source: 'episode',
      value: [
        stormlands.staMelisandreDefeat,
        stormlands.staDavosHand,
        stormlands.staRenlyDeadShow,
      ],
    },
    // The books: the prologue's feast on Dragonstone.
    {
      episode: 11,
      chapter: 74,
      source: 'chapter',
      value: [
        stormlands.staMelisandreFeast,
        stormlands.staSelyse,
        stormlands.staDavosEnvoy,
        stormlands.staRenlyThief,
        stormlands.staCressen,
      ],
    },
    // Catelyn III: the parley outside Storm's End.
    {
      episode: 14,
      chapter: 105,
      source: 'chapter',
      value: [
        stormlands.staRenlyParley,
        stormlands.staCatelynParley,
        stormlands.staMelisandreStandard,
      ],
    },
    // Davos II: the siege of Storm's End, after Renly's death.
    {
      episode: 16,
      chapter: 116,
      source: 'chapter',
      value: [
        stormlands.staRenlyGrief,
        stormlands.staMelisandreNight,
        stormlands.staCortnay,
        stormlands.staDavosBeneath,
      ],
    },
    // Older stale cards (#2732), Tyrion X (118): Varys tells how Cortnay
    // died. Episode 16 only orders the entry.
    {
      episode: 16,
      chapter: 118,
      source: 'chapter',
      value: [
        stormlands.staRenlyGrief,
        stormlands.staMelisandreNight,
        stormlands.staCortnay118,
        stormlands.staDavosBeneath,
      ],
    },
    // Stage 3 (#1657). The show: "Valar Dohaeris" (21) to "Mhysa" (30). The
    // books: Davos IV (180), the first chapter of the stage he is in.
    {
      episode: 21,
      chapter: 154,
      source: 'episode',
      value: [
        dragonstone3.staMelisandreAlone21,
        dragonstone3.staDavosKnife21,
        stormlands.staRenlyDeadShow,
      ],
    },
    {
      episode: 23,
      chapter: 169,
      source: 'episode',
      value: [
        dragonstone3.staMelisandreLeaves23,
        dragonstone3.staDavosKnife21,
        stormlands.staRenlyDeadShow,
      ],
    },
    {
      episode: 25,
      chapter: 169,
      source: 'episode',
      value: [
        dragonstone3.staMelisandreLeaves23,
        dragonstone3.staDavosKnife21,
        dragonstone3.staSelyseJars25,
        dragonstone3.staShireenDavos25,
        stormlands.staRenlyDeadShow,
      ],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'episode',
      value: [
        dragonstone3.staGendryLeeches28,
        dragonstone3.staMelisandreLamb28,
        dragonstone3.staDavosFreed28,
        dragonstone3.staSelyseJars25,
        dragonstone3.staShireenDavos25,
      ],
    },
    {
      episode: 30,
      chapter: 196,
      source: 'episode',
      value: [
        dragonstone3.staDavosLetter30,
        dragonstone3.staMelisandreNorth30,
        dragonstone3.staGendryFreed30,
        dragonstone3.staRobbLeech30,
        dragonstone3.staShireenDavos25,
      ],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone3.staDavosHand180,
        dragonstone3.staAxell180,
        dragonstone3.staAlester180,
        dragonstone3.staMelisandreEdric180,
        dragonstone3.staEdric180,
      ],
    },
    // Stage 4 (#1768): his host where it reaches the Wall. The show: "The
    // Children" (40). The books: Davos VI (207), Jon X (217), Jon XI (220),
    // Samwell V (222) and Jon XII (223).
    {
      episode: 33,
      chapter: 207,
      source: 'episode',
      value: [
        wall4.staDavos33,
        wall4.staShireen33,
        dragonstone3.staMelisandreNorth30,
        dragonstone3.staGendryFreed30,
        dragonstone3.staRobbLeech30,
      ],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'episode',
      value: [
        wall4.staMance40,
        wall4.staJon40,
        wall4.staDavos40,
        wall4.staMelisandre40,
        wall4.staShireen40,
      ],
    },
    {
      episode: 32,
      chapter: 207,
      source: 'chapter',
      value: [
        wall4.staDavos207,
        wall4.staMelisandre207,
        wall4.staEdric207,
        wall4.staJoffrey207,
        dragonstone3.staAxell180,
      ],
    },
    {
      episode: 40,
      chapter: 217,
      source: 'chapter',
      value: [
        wall4.staMance217,
        wall4.staDavos207,
        wall4.staMelisandre207,
        wall4.staEdric207,
        wall4.staJoffrey207,
      ],
    },
    {
      episode: 40,
      chapter: 220,
      source: 'chapter',
      value: [
        wall4.staJon220,
        wall4.staVal220,
        wall4.staMance220,
        wall4.staMelisandre207,
        wall4.staDavos207,
      ],
    },
    {
      episode: 40,
      chapter: 222,
      source: 'chapter',
      value: [
        wall4.staJon220,
        wall4.staJanos222,
        wall4.staSam222,
        wall4.staVal220,
        wall4.staMelisandre207,
      ],
    },
    {
      episode: 40,
      chapter: 223,
      source: 'chapter',
      value: [
        wall4.staJon223,
        wall4.staJanos222,
        wall4.staSam222,
        wall4.staVal223,
        wall4.staMelisandre207,
      ],
    },
    // Stage 5 (#1861), the show: Castle Black (41 to 45) and the march on
    // Winterfell (47 to 50).
    {
      episode: 41,
      chapter: 282,
      source: 'episode',
      value: [
        wall5.staMance41,
        wall5.staJon41,
        wall5.staMelisandre41,
        wall4.staDavos40,
        wall4.staShireen40,
      ],
    },
    {
      episode: 42,
      chapter: 223,
      source: 'episode',
      value: [
        wall5.staJon42,
        wall5.staMance41,
        wall5.staMelisandre41,
        wall4.staDavos40,
        wall4.staShireen40,
      ],
    },
    {
      episode: 43,
      chapter: 279,
      source: 'episode',
      value: [
        wall5.staJon43,
        wall5.staMance41,
        wall5.staMelisandre41,
        wall4.staDavos40,
        wall4.staShireen40,
      ],
    },
    {
      episode: 44,
      chapter: 231,
      source: 'episode',
      value: [
        wall5.staSelyse44,
        wall5.staShireen44,
        wall5.staMelisandre44,
        wall5.staJon43,
        wall4.staDavos40,
      ],
    },
    {
      episode: 45,
      chapter: 325,
      source: 'episode',
      value: [
        wall5.staDavos45,
        wall5.staSam45,
        wall5.staSelyse44,
        wall5.staShireen44,
        wall5.staMelisandre44,
      ],
    },
    {
      episode: 47,
      chapter: 261,
      source: 'episode',
      value: [
        wall5.staDavos47,
        wall5.staMelisandre47,
        wall5.staSelyse44,
        wall5.staShireen44,
        wall5.staSam45,
      ],
    },
    {
      episode: 49,
      chapter: 321,
      source: 'episode',
      value: [
        wall5.staShireen49,
        wall5.staSelyse49,
        wall5.staMelisandre49,
        wall5.staDavos49,
        wall5.staJon43,
      ],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.staBrienne50,
        wall5.staSelyse50,
        wall5.staMelisandre50,
        wall5.staShireen49,
        wall5.staDavos50,
      ],
    },
    // Stage 6 (#1965), the books: the stage's opening (272), Jon I (275), Jon
    // II (279), Jon III (282) and Jon IV (289) at the Wall, The King's Prize
    // (314) and The Sacrifice (334), each ordered by the season-6 episode that
    // lists its chapter. See the `north6` block.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        north6.stMelisandre272,
        north6.stJon272,
        north6.stJanos272,
        north6.stSam272,
        north6.stVal272,
      ],
    },
    {
      episode: 51,
      chapter: 275,
      source: 'chapter',
      value: [
        north6.stJon275,
        north6.stMance275,
        north6.stVal275,
        north6.stWyman275,
        north6.stMelisandre275,
      ],
    },
    {
      episode: 51,
      chapter: 279,
      source: 'chapter',
      value: [
        north6.stJanos279,
        north6.stJon279,
        north6.stMance275,
        north6.stVal275,
        north6.stMelisandre275,
      ],
    },
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        north6.stMelisandre282,
        north6.stJon279,
        north6.stJanos279,
        north6.stVal275,
      ],
    },
    {
      episode: 53,
      chapter: 289,
      source: 'chapter',
      value: [
        north6.stJon289,
        north6.stArnolf289,
        north6.stMelisandre289,
        north6.stJanos279,
      ],
    },
    {
      episode: 57,
      chapter: 314,
      source: 'chapter',
      value: [
        north6.stAsha314,
        north6.stRoose314,
        north6.stJon289,
        north6.stMelisandre289,
      ],
    },
    {
      episode: 54,
      chapter: 334,
      source: 'chapter',
      value: [
        north6.stArnolf334,
        north6.stAsha334,
        north6.stTheon334,
        north6.stRoose314,
      ],
    },
  ],
  'melisandre': [
    {
      episode: 11,
      chapter: 74,
      source: 'episode',
      value: [stormlands.melStannisFire, stormlands.melCressenPoison],
    },
    // She bears the shadow before Davos in "Garden of Bones"; it kills Renly
    // in "The Ghost of Harrenhal".
    {
      episode: 15,
      chapter: 107,
      source: 'episode',
      value: [
        stormlands.melStannisShadow,
        stormlands.melDavosCave,
        stormlands.melRenlyShadow,
      ],
    },
    {
      episode: 20,
      chapter: 139,
      source: 'episode',
      value: [
        stormlands.melStannisDefeat,
        stormlands.melDavosCave,
        stormlands.melRenlyShadow,
      ],
    },
    {
      episode: 11,
      chapter: 74,
      source: 'chapter',
      value: [
        stormlands.melCressenWine,
        stormlands.melStannisFeast,
        stormlands.melSelyseConvert,
      ],
    },
    // Davos I: the burning of the Seven.
    {
      episode: 12,
      chapter: 84,
      source: 'chapter',
      value: [stormlands.melStannisAzor, stormlands.melSelyseChant],
    },
    {
      episode: 16,
      chapter: 116,
      source: 'chapter',
      value: [stormlands.melStannisPavilion, stormlands.melDavosAccuser],
    },
    // Stage 3 (#1657). The show: Dragonstone, then the Brotherhood's hollow
    // hill in "The Climb" (26), the voyage back with Gendry (27), and
    // Dragonstone again (28, 30). The books: Davos III and IV (169, 180).
    {
      episode: 21,
      chapter: 154,
      source: 'episode',
      value: [
        dragonstone3.melStannisDespair21,
        dragonstone3.melDavosKnife21,
        stormlands.melRenlyShadow,
      ],
    },
    {
      episode: 23,
      chapter: 169,
      source: 'episode',
      value: [
        dragonstone3.melStannisLeave23,
        dragonstone3.melDavosKnife21,
        stormlands.melRenlyShadow,
      ],
    },
    {
      episode: 26,
      chapter: 179,
      source: 'episode',
      value: [
        dragonstone3.melThoros26,
        dragonstone3.melBeric26,
        dragonstone3.melGendryBought26,
        dragonstone3.melArya26,
        dragonstone3.melStannisLeave23,
      ],
    },
    {
      episode: 27,
      chapter: 180,
      source: 'episode',
      value: [
        dragonstone3.melGendryTold27,
        dragonstone3.melStannisLeave23,
        dragonstone3.melThoros26,
        dragonstone3.melBeric26,
        dragonstone3.melArya26,
      ],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'episode',
      value: [
        dragonstone3.melGendryLeeches28,
        dragonstone3.melStannisLamb28,
        dragonstone3.melDavosDemo28,
      ],
    },
    {
      episode: 30,
      chapter: 196,
      source: 'episode',
      value: [
        dragonstone3.melStannisRobb30,
        dragonstone3.melDavosSpared30,
        dragonstone3.melGendryEscaped30,
      ],
    },
    {
      episode: 25,
      chapter: 169,
      source: 'chapter',
      value: [dragonstone3.melDavosCell169, dragonstone3.melStannisWeak169],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone3.melStannisLeeches180,
        dragonstone3.melEdric180,
        dragonstone3.melDavosHand180,
      ],
    },
    // Stage 4 (#1768). The show: the Wall (40). The books: Davos VI (207),
    // Jon XI (220) and Samwell V (222).
    {
      episode: 40,
      chapter: 207,
      source: 'episode',
      value: [wall4.mlStannis40, wall4.mlJon40, dragonstone3.melDavosSpared30],
    },
    {
      episode: 32,
      chapter: 207,
      source: 'chapter',
      value: [wall4.mlStannis207, wall4.mlEdric207, wall4.mlDavos207],
    },
    {
      episode: 40,
      chapter: 220,
      source: 'chapter',
      value: [
        wall4.mlStannis207,
        wall4.mlJon220,
        wall4.mlDavos207,
        wall4.mlEdric207,
      ],
    },
    {
      episode: 40,
      chapter: 222,
      source: 'chapter',
      value: [
        wall4.mlStannis207,
        wall4.mlJon220,
        wall4.mlAemon222,
        wall4.mlDavos207,
        wall4.mlEdric207,
      ],
    },
    // Stage 5 (#1861). The show: Mance's burning (41) to her return to Castle
    // Black (50). The books: Samwell I (231) and Samwell IV (261).
    {
      episode: 41,
      chapter: 282,
      source: 'episode',
      value: [
        wall4.mlStannis40,
        wall5.mlJon41,
        wall5.mlMance41,
        dragonstone3.melDavosSpared30,
      ],
    },
    {
      episode: 44,
      chapter: 231,
      source: 'episode',
      value: [
        wall5.mlStannis44,
        wall5.mlJon44,
        wall5.mlSelyse44,
        wall5.mlMance41,
        dragonstone3.melDavosSpared30,
      ],
    },
    {
      episode: 47,
      chapter: 261,
      source: 'episode',
      value: [
        wall5.mlStannis47,
        wall5.mlJon44,
        wall5.mlSelyse44,
        wall5.mlMance41,
        dragonstone3.melDavosSpared30,
      ],
    },
    {
      episode: 49,
      chapter: 321,
      source: 'episode',
      value: [
        wall5.mlShireen49,
        wall5.mlStannis49,
        wall5.mlSelyse44,
        wall5.mlJon44,
        dragonstone3.melDavosSpared30,
      ],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.mlStannis50,
        wall5.mlDavos50,
        wall5.mlShireen49,
        wall5.mlSelyse50,
        wall5.mlJon50,
      ],
    },
    {
      episode: 42,
      chapter: 231,
      source: 'chapter',
      value: [
        wall4.mlStannis207,
        wall5.mlJon231,
        wall5.mlMance231,
        wall5.mlAemon231,
        wall4.mlDavos207,
      ],
    },
    {
      episode: 47,
      chapter: 261,
      source: 'chapter',
      value: [
        wall4.mlStannis207,
        wall5.mlJon231,
        wall5.mlMance231,
        wall5.mlAemon261,
        wall4.mlDavos207,
      ],
    },
    // Stage 6, the Wall (#1964): the show from "The Red Woman" (51) to "The
    // Winds of Winter" (60); the books from Jon I (275) to Jon XIII (341),
    // with her own Melisandre I (303). See `wall6`.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.mlJon51,
        wall6.mlStannis51,
        wall6.mlDavos51,
        wall5.mlShireen49,
        wall6.mlSelyse51,
      ],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.mlDavos52,
        wall6.mlJon52,
        wall6.mlStannis51,
        wall5.mlShireen49,
        wall6.mlSelyse51,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.mlJon53,
        wall6.mlStannis53,
        wall6.mlDavos53,
        wall5.mlShireen49,
        wall6.mlSelyse51,
      ],
    },
    {
      episode: 54,
      chapter: 341,
      source: 'episode',
      value: [
        wall6.mlDavos54,
        wall6.mlBrienne54,
        wall6.mlJon54,
        wall6.mlStannis53,
        wall5.mlShireen49,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.mlJon59,
        wall6.mlDavos59,
        wall6.mlBrienne54,
        wall6.mlStannis53,
        wall5.mlShireen49,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.mlDavos60,
        wall6.mlJon60,
        wall6.mlShireen60,
        wall6.mlStannis53,
        wall6.mlBrienne54,
      ],
    },
    {
      episode: 62,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.mlDaenerys62,
        dragonstone7.mlVarys62,
        dragonstone7.mlJon62,
        wall6.mlDavos60,
        wall6.mlStannis53,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.mlVarys63,
        dragonstone7.mlDaenerys62,
        dragonstone7.mlJon62,
        wall6.mlDavos60,
        wall6.mlStannis53,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.mlVarys63,
        dragonstone7.mlDaenerys62,
        dragonstone7.mlJon68,
        wall6.mlDavos60,
        wall6.mlStannis53,
      ],
    },
    // Season 8 (#2634), "The Long Night" (70): Melisandre dies at dawn; her
    // death snapshot keeps her cards, reworded to stay true through 73.
    // The Long Night (#2646) merges in: Melisandre meets Arya again, and dies
    // before Davos.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        longNight8.mlArya70,
        longNight8.mlDavos70,
        dragonstone7.mlVarys70,
        dragonstone7.mlDaenerys70,
        dragonstone7.mlJon68,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.mlStannis275,
        wall5.mlJon231,
        wall5.mlMance231,
        wall5.mlAemon261,
        wall6.mlDavos275,
      ],
    },
    {
      episode: 51,
      chapter: 275,
      source: 'chapter',
      value: [
        wall6.mlJon275,
        wall6.mlMance275,
        wall6.mlStannis275,
        wall6.mlDavos275,
        wall5.mlAemon261,
      ],
    },
    {
      episode: 52,
      chapter: 282,
      source: 'chapter',
      value: [
        wall6.mlMance282,
        wall6.mlJon282,
        wall6.mlStannis282,
        wall6.mlDavos282,
        wall5.mlAemon261,
      ],
    },
    {
      episode: 53,
      chapter: 289,
      source: 'chapter',
      value: [
        wall6.mlStannis289,
        wall6.mlJon289,
        wall6.mlMance282,
        wall6.mlDavos282,
        wall5.mlAemon261,
      ],
    },
    // Jon V (293): Stannis has gone south, and she has stayed at Castle Black.
    {
      episode: 53,
      chapter: 293,
      source: 'chapter',
      value: [
        wall6.mlStannis293,
        wall6.mlJon289,
        wall6.mlMance282,
        wall6.mlDavos282,
        wall5.mlAemon261,
      ],
    },
    {
      episode: 54,
      chapter: 300,
      source: 'chapter',
      value: [
        wall6.mlJon300,
        wall6.mlStannis293,
        wall6.mlMance282,
        wall6.mlDavos282,
        wall5.mlAemon261,
      ],
    },
    {
      episode: 55,
      chapter: 303,
      source: 'chapter',
      value: [
        wall6.mlMance303,
        wall6.mlLordOfBones303,
        wall6.mlJon303,
        wall6.mlStannis303,
        wall6.mlDavos303,
      ],
    },
    {
      episode: 57,
      chapter: 321,
      source: 'chapter',
      value: [
        wall6.mlAlys321,
        wall6.mlSigorn321,
        wall6.mlJon303,
        wall6.mlMance321,
        wall6.mlStannis303,
      ],
    },
    {
      episode: 57,
      chapter: 341,
      source: 'chapter',
      value: [
        wall6.mlJon341,
        wall6.mlMance341,
        wall6.mlAlys321,
        wall6.mlSigorn321,
        wall6.mlStannis303,
      ],
    },
  ],
  'davos-seaworth': [
    {
      episode: 11,
      chapter: 74,
      source: 'episode',
      value: [
        stormlands.davStannisAlliance,
        stormlands.davCressenPoison,
        stormlands.davMelisandreFire,
      ],
    },
    // "The Night Lands": he wins Salladhor's ships.
    {
      episode: 12,
      chapter: 84,
      source: 'episode',
      value: [
        stormlands.davSalladhorRecruit,
        stormlands.davMatthosRead,
        stormlands.davStannisAlliance,
      ],
    },
    // "The Ghost of Harrenhal": he commands the fleet.
    {
      episode: 15,
      chapter: 107,
      source: 'episode',
      value: [
        stormlands.davStannisFleet,
        stormlands.davMelisandreCave,
        stormlands.davSalladhorRecruit,
        stormlands.davMatthosRead,
      ],
    },
    // "Blackwater": his ship burns and Matthos dies.
    {
      episode: 19,
      chapter: 132,
      source: 'episode',
      value: [stormlands.davMatthosDead, stormlands.davStannisHand],
    },
    {
      episode: 11,
      chapter: 74,
      source: 'chapter',
      value: [
        stormlands.davStannisReport,
        stormlands.davCressenSeat,
        stormlands.davMelisandreFlames,
      ],
    },
    {
      episode: 12,
      chapter: 84,
      source: 'chapter',
      value: [
        stormlands.davStannisKnight,
        stormlands.davSalladhorInn,
        stormlands.davMelisandreBurning,
      ],
    },
    {
      episode: 16,
      chapter: 116,
      source: 'chapter',
      value: [
        stormlands.davStannisRow,
        stormlands.davMelisandreRow,
        stormlands.davCortnay,
      ],
    },
    // Davos III: the Black Betha on the Blackwater.
    {
      episode: 19,
      chapter: 132,
      source: 'chapter',
      value: [stormlands.davMatthosBetha, stormlands.davStannisShore],
    },
    // Stage 3 (#1657). The show: "Valar Dohaeris" (21) to "Mhysa" (30). The
    // books: Davos II to IV (154, 169, 180). Davos I (149) has him alone on
    // a rock, and changes no card.
    {
      episode: 21,
      chapter: 154,
      source: 'episode',
      value: [
        dragonstone3.davSalladhorRescue21,
        dragonstone3.davMelisandreKnife21,
        dragonstone3.davStannisDungeon21,
        stormlands.davMatthosDead,
      ],
    },
    {
      episode: 25,
      chapter: 169,
      source: 'episode',
      value: [
        dragonstone3.davStannisDungeon21,
        dragonstone3.davMelisandreKnife21,
        dragonstone3.davSalladhorRescue21,
        stormlands.davMatthosDead,
        dragonstone3.davShireenBook25,
      ],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'episode',
      value: [
        dragonstone3.davStannisFreed28,
        dragonstone3.davGendryLeeches28,
        dragonstone3.davMelisandreLeeches28,
        dragonstone3.davShireenBook25,
        stormlands.davMatthosDead,
      ],
    },
    {
      episode: 30,
      chapter: 196,
      source: 'episode',
      value: [
        dragonstone3.davGendryFreed30,
        dragonstone3.davStannisLetter30,
        dragonstone3.davMelisandreSpared30,
        dragonstone3.davShireenLetters30,
        stormlands.davMatthosDead,
      ],
    },
    {
      episode: 21,
      chapter: 154,
      source: 'chapter',
      value: [
        dragonstone3.davMelisandreDirk154,
        dragonstone3.davSalladhorHarbour154,
        dragonstone3.davStannisDrum154,
        dragonstone3.davShireenGarden154,
        dragonstone3.davMatthosSons154,
      ],
    },
    {
      episode: 25,
      chapter: 169,
      source: 'chapter',
      value: [
        dragonstone3.davMelisandreCell169,
        dragonstone3.davStannisDrum154,
        dragonstone3.davSalladhorHarbour154,
        dragonstone3.davShireenGarden154,
        dragonstone3.davMatthosSons154,
      ],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone3.davStannisHand180,
        dragonstone3.davAxell180,
        dragonstone3.davAlester180,
        dragonstone3.davMelisandreBattle180,
        dragonstone3.davEdric180,
      ],
    },
    // Stage 4 (#1768). The show: Braavos (36) and the Wall (40). The books:
    // Davos VI (207), Edric sent away and the Night's Watch's letter.
    {
      episode: 36,
      chapter: 207,
      source: 'episode',
      value: [
        wall4.daStannis36,
        wall4.daSalladhor36,
        dragonstone3.davMelisandreSpared30,
        dragonstone3.davShireenLetters30,
        stormlands.davMatthosDead,
      ],
    },
    {
      episode: 40,
      chapter: 207,
      source: 'episode',
      value: [
        wall4.daStannis40,
        wall4.daMance40,
        wall4.daJon40,
        wall4.daSalladhor36,
        dragonstone3.davMelisandreSpared30,
      ],
    },
    {
      episode: 32,
      chapter: 207,
      source: 'chapter',
      value: [
        wall4.daStannis207,
        wall4.daEdric207,
        wall4.daMelisandre207,
        wall4.daSalladhor207,
        wall4.daJoffrey207,
      ],
    },
    // Stage 5 (#1861), the show: Mance's burning (41) to Castle Black (50).
    {
      episode: 41,
      chapter: 282,
      source: 'episode',
      value: [
        wall4.daStannis40,
        wall5.daMance41,
        wall4.daJon40,
        wall4.daSalladhor36,
        dragonstone3.davMelisandreSpared30,
      ],
    },
    {
      episode: 43,
      chapter: 279,
      source: 'episode',
      value: [
        wall4.daStannis40,
        wall5.daJon43,
        wall5.daMance41,
        wall4.daSalladhor36,
        dragonstone3.davMelisandreSpared30,
      ],
    },
    {
      episode: 45,
      chapter: 325,
      source: 'episode',
      value: [
        wall5.daStannis45,
        wall5.daJon43,
        wall5.daMance41,
        wall4.daSalladhor36,
        dragonstone3.davMelisandreSpared30,
      ],
    },
    {
      episode: 47,
      chapter: 261,
      source: 'episode',
      value: [
        wall5.daStannis47,
        wall5.daJon43,
        wall5.daMance41,
        wall4.daSalladhor36,
        dragonstone3.davMelisandreSpared30,
      ],
    },
    {
      episode: 49,
      chapter: 321,
      source: 'episode',
      value: [
        wall5.daShireen49,
        wall5.daStannis49,
        wall5.daJon43,
        wall5.daMance41,
        dragonstone3.davMelisandreSpared30,
      ],
    },
    {
      episode: 50,
      chapter: 341,
      source: 'episode',
      value: [
        wall5.daJon50,
        wall5.daMelisandre50,
        wall5.daStannis50,
        wall5.daShireen49,
        wall5.daMance41,
      ],
    },
    // Stage 6 (#1965), the books: the stage's opening (272), Davos I (281) to
    // Davos IV (301), each ordered by the season-6 episode that lists it or by
    // the stage's pace. His show side is the Wall group's (#1964). See the
    // `north6` block.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        north6.dvStannis272,
        north6.dvEdric272,
        north6.dvMelisandre272,
        north6.dvSalladhor272,
        north6.dvJoffrey272,
      ],
    },
    {
      episode: 52,
      chapter: 281,
      source: 'chapter',
      value: [north6.dvStannis281, north6.dvSalladhor281, north6.dvWyman281],
    },
    {
      episode: 53,
      chapter: 287,
      source: 'chapter',
      value: [north6.dvWyman287, north6.dvStannis281, north6.dvSalladhor281],
    },
    {
      episode: 57,
      chapter: 291,
      source: 'chapter',
      value: [north6.dvWyman291, north6.dvRobb291, north6.dvStannis281],
    },
    {
      episode: 60,
      chapter: 301,
      source: 'chapter',
      value: [
        north6.dvWyman301,
        north6.dvRobett301,
        north6.dvRickon301,
        north6.dvWex301,
        north6.dvStannis281,
      ],
    },
    // Stage 6, the Wall (#1964): the show from "The Red Woman" (51) to "The
    // Winds of Winter" (60). His book side is the North group's (#1965).
    // See `wall6`.
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.daJon51,
        wall6.daAlliser51,
        wall6.daEdd51,
        wall6.daMelisandre51,
        wall6.daStannis51,
      ],
    },
    {
      episode: 52,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.daMelisandre52,
        wall6.daAlliser52,
        wall6.daTormund52,
        wall6.daJon52,
        wall6.daEdd51,
      ],
    },
    {
      episode: 53,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.daJon53,
        wall6.daMelisandre53,
        wall6.daAlliser53,
        wall6.daTormund52,
        wall6.daEdd51,
      ],
    },
    {
      episode: 54,
      chapter: 341,
      source: 'episode',
      value: [
        wall6.daMelisandre54,
        wall6.daBrienne54,
        wall6.daStannis54,
        wall6.daJon54,
        wall5.daShireen49,
      ],
    },
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.daLyanna57,
        wall6.daJon57,
        wall6.daSansa57,
        wall6.daMelisandre54,
        wall5.daShireen49,
      ],
    },
    {
      episode: 59,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.daShireen59,
        wall6.daMelisandre59,
        wall6.daTormund59,
        wall6.daJon59,
        wall6.daLyanna57,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        wall6.daMelisandre60,
        wall6.daShireen60,
        wall6.daJon60,
        wall6.daTormund59,
        wall6.daLyanna57,
      ],
    },
    {
      episode: 63,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daJon63,
        dragonstone7.daDaenerys63,
        dragonstone7.daMissandei63,
        wall6.daMelisandre60,
        wall6.daShireen60,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daJon64,
        dragonstone7.daMissandei64,
        dragonstone7.daDaenerys63,
        wall6.daMelisandre60,
        wall6.daShireen60,
      ],
    },
    {
      episode: 65,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daGendry65,
        dragonstone7.daJon65,
        dragonstone7.daTyrion65,
        dragonstone7.daMissandei64,
        wall6.daMelisandre60,
      ],
    },
    {
      episode: 66,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daGendry66,
        dragonstone7.daJon66,
        dragonstone7.daTyrion65,
        dragonstone7.daMissandei64,
        wall6.daMelisandre60,
      ],
    },
    // Season 8 (#2634), "Winterfell" (68): Jon has given up his crown to
    // Daenerys.
    {
      episode: 68,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daGendry66,
        dragonstone7.daJon68,
        dragonstone7.daTyrion65,
        dragonstone7.daMissandei64,
        wall6.daMelisandre60,
      ],
    },
    // Season 8, the Long Night (#2646), "The Long Night" (70): Davos watches
    // Melisandre die at dawn.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daGendry66,
        dragonstone7.daJon68,
        dragonstone7.daTyrion65,
        dragonstone7.daMissandei64,
        longNight8.daMelisandre70,
      ],
    },
    // Season 8 (#2634), "The Last of the Starks" (71): Missandei is executed.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daGendry66,
        dragonstone7.daJon68,
        dragonstone7.daTyrion65,
        dragonstone7.daMissandei71,
        longNight8.daMelisandre70,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Tyrion resigns as Hand of the
    // Queen. The aftermath (#2658): Davos walks the ashes with Jon and Tyrion,
    // speaks at the Dragonpit, and sits on King Bran's small council.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone7.daGendry66,
        aftermath8.daJon73,
        aftermath8.daTyrion73,
        dragonstone7.daMissandei71,
        longNight8.daMelisandre70,
      ],
    },
  ],
  // He opens deceased in both media.
  'cressen': [
    {
      episode: 11,
      chapter: 74,
      source: 'episode',
      value: [
        stormlands.creMelisandrePoison,
        stormlands.creStannisShow,
        stormlands.creDavosHelp,
      ],
    },
    // Older stale cards (#2718), the show’s, "Mother’s Mercy" (50): Stannis dies.
    {
      episode: 50,
      chapter: 344,
      source: 'episode',
      value: [
        stormlands.creMelisandrePoison,
        stormlands.creStannis50,
        stormlands.creDavosHelp,
      ],
    },
    {
      episode: 11,
      chapter: 74,
      source: 'chapter',
      value: [
        stormlands.creStannisBook,
        stormlands.creMelisandreBook,
        stormlands.creDavosBook,
        stormlands.creShireen,
        stormlands.creSelyse,
      ],
    },
  ],
  // The show opens him at episode 11 and the books at Davos III (chapter
  // 132), where he dies.
  'matthos-seaworth': [
    {
      episode: 11,
      chapter: 132,
      source: 'episode',
      value: [stormlands.matStannisLetter, stormlands.matDavosLetter],
    },
    {
      episode: 12,
      chapter: 132,
      source: 'episode',
      value: [
        stormlands.matDavosRead,
        stormlands.matSalladhor,
        stormlands.matMelisandre,
      ],
    },
    {
      episode: 19,
      chapter: 132,
      source: 'episode',
      value: [stormlands.matDavosDead, stormlands.matMelisandre],
    },
    {
      episode: 19,
      chapter: 132,
      source: 'chapter',
      value: [stormlands.matDavosBetha],
    },
  ],
  'salladhor-saan': [
    {
      episode: 12,
      chapter: 84,
      source: 'episode',
      value: [
        stormlands.salDavosFleet,
        stormlands.salStannisFleet,
        stormlands.salMatthos,
      ],
    },
    // Davos I: the inn on Dragonstone.
    {
      episode: 12,
      chapter: 84,
      source: 'chapter',
      value: [stormlands.salDavosBook, stormlands.salStannisBook],
    },
    // Stage 3 (#1657). The show: "Valar Dohaeris" (21). The books: Davos II
    // (154).
    {
      episode: 21,
      chapter: 154,
      source: 'episode',
      value: [
        dragonstone3.salDavosRescue21,
        dragonstone3.salMelisandreShow21,
        dragonstone3.salStannisLeft21,
      ],
    },
    // Season 8 (#2692), "The Long Night" (70): Melisandre dies.
    {
      episode: 70,
      chapter: 344,
      source: 'episode',
      value: [
        dragonstone3.salDavosRescue21,
        dragonstone3.salMelisandre70,
        dragonstone3.salStannisLeft21,
      ],
    },
    {
      episode: 21,
      chapter: 154,
      source: 'chapter',
      value: [
        dragonstone3.salDavosHarbour154,
        dragonstone3.salStannisUnpaid154,
        dragonstone3.salMelisandreBook154,
      ],
    },
    // Present states (#2726), Davos IV (180): Stannis receives Davos and
    // names him Hand. Episode 25 only orders it.
    {
      episode: 25,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone3.salDavosHarbour154,
        dragonstone3.salStannis180,
        dragonstone3.salMelisandreBook154,
      ],
    },
    // Present states (#2726), Davos I (281): Salladhor has left Stannis's
    // cause and sailed south. Episode 52 only orders it.
    {
      episode: 52,
      chapter: 281,
      source: 'chapter',
      value: [
        dragonstone3.salDavosHarbour154,
        dragonstone3.salStannis281,
        dragonstone3.salMelisandreBook154,
      ],
    },
  ],
  // The show names her only in episode 25: her cards are the books' in the
  // second stage, and episode 25 orders them.
  'selyse-baratheon': [
    {
      episode: 25,
      chapter: 74,
      source: 'chapter',
      value: [
        stormlands.selStannis,
        stormlands.selMelisandre,
        stormlands.selShireen,
      ],
    },
    // Stage 3 (#1657): her first show cards, "Kissed by Fire" (25).
    {
      episode: 25,
      chapter: 169,
      source: 'episode',
      value: [
        dragonstone3.selStannisJars25,
        dragonstone3.selMelisandreShow25,
        dragonstone3.selShireenShow25,
      ],
    },
    // Stage 4 follow-up (#1825): the Castle Black pyre in "The Children"
    // (40).
    {
      episode: 40,
      chapter: 217,
      source: 'episode',
      value: [
        followUp4.selStannis40,
        dragonstone3.selMelisandreShow25,
        followUp4.selShireen40,
      ],
    },
    // Stage 5 (#1861), the show: Castle Black (42, 44) and the burning (49).
    {
      episode: 42,
      chapter: 223,
      source: 'episode',
      value: [
        followUp4.selStannis40,
        dragonstone3.selMelisandreShow25,
        wall5.selShireen42,
        wall5.selGilly42,
      ],
    },
    {
      episode: 44,
      chapter: 231,
      source: 'episode',
      value: [
        wall5.selStannis44,
        wall5.selMelisandre44,
        wall5.selShireen42,
        wall5.selGilly42,
      ],
    },
    {
      episode: 49,
      chapter: 321,
      source: 'episode',
      value: [wall5.selShireen49, wall5.selStannis49, wall5.selMelisandre49],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [wall6.seStannis272, wall6.seMelisandre272, wall6.seShireen272],
    },
    // Stage 6, the Wall (#1964): the books' Jon IX (316), Jon XI (325) and
    // Jon XIII (341), at Castle Black. See `wall6`.
    {
      episode: 57,
      chapter: 316,
      source: 'chapter',
      value: [
        wall6.seJon316,
        wall6.seShireen316,
        wall6.seWunWun316,
        wall6.seStannis316,
        wall6.seAxell316,
      ],
    },
    {
      episode: 58,
      chapter: 325,
      source: 'chapter',
      value: [
        wall6.seJon325,
        wall6.seVal325,
        wall6.sePatrek325,
        wall6.seShireen316,
        wall6.seStannis316,
      ],
    },
    {
      episode: 57,
      chapter: 341,
      source: 'chapter',
      value: [
        wall6.seGerrick341,
        wall6.sePatrek341,
        wall6.seJon341,
        wall6.seStannis341,
        wall6.seShireen316,
      ],
    },
  ],
  'shireen-baratheon': [
    {
      episode: 25,
      chapter: 74,
      source: 'chapter',
      value: [
        stormlands.shiCressen,
        stormlands.shiSelyse,
        stormlands.shiMelisandre,
        stormlands.shiStannis,
      ],
    },
    // Stage 3 (#1657). The show: "Kissed by Fire" (25), her first show
    // cards, and "Mhysa" (30). The books: Davos IV (180), where Edric, whom
    // Davos saw playing with her in Davos II (154), is named.
    {
      episode: 25,
      chapter: 169,
      source: 'episode',
      value: [
        dragonstone3.shiStannisShow25,
        dragonstone3.shiDavosCell25,
        dragonstone3.shiSelyseShow25,
      ],
    },
    {
      episode: 30,
      chapter: 196,
      source: 'episode',
      value: [
        dragonstone3.shiStannisShow25,
        dragonstone3.shiDavosReads30,
        dragonstone3.shiSelyseShow25,
      ],
    },
    {
      episode: 28,
      chapter: 180,
      source: 'chapter',
      value: [
        dragonstone3.shiEdric180,
        stormlands.shiSelyse,
        stormlands.shiMelisandre,
        stormlands.shiStannis,
        dragonstone3.shiCressenDead180,
      ],
    },
    // Stage 4 follow-up (#1825): the Castle Black pyre in "The Children"
    // (40).
    {
      episode: 40,
      chapter: 217,
      source: 'episode',
      value: [
        followUp4.shiStannis40,
        followUp4.shiDavos40,
        followUp4.shiSelyse40,
      ],
    },
    // Stage 5 (#1861), the show: Castle Black (42, 44) and the burning (49).
    {
      episode: 42,
      chapter: 223,
      source: 'episode',
      value: [
        followUp4.shiStannis40,
        followUp4.shiDavos40,
        wall5.shiSelyse42,
        wall5.shiGilly42,
      ],
    },
    {
      episode: 44,
      chapter: 231,
      source: 'episode',
      value: [
        wall5.shiStannis44,
        followUp4.shiDavos40,
        wall5.shiSelyse42,
        wall5.shiGilly42,
      ],
    },
    {
      episode: 49,
      chapter: 321,
      source: 'episode',
      value: [
        wall5.shiStannis49,
        wall5.shiMelisandre49,
        wall5.shiSelyse49,
        wall5.shiDavos49,
        wall5.shiGilly42,
      ],
    },
    // Stage 6, the Wall (#1964): the stage opens (272) with the earlier cards
    // made true for the whole stretch before the next snapshot.
    {
      episode: 51,
      chapter: 272,
      source: 'chapter',
      value: [
        wall6.shEdric272,
        wall6.shSelyse272,
        wall6.shMelisandre272,
        stormlands.shiStannis,
        dragonstone3.shiCressenDead180,
      ],
    },
    // Stage 6, the Wall (#1964): the books' Jon IX (316) and Jon XI (325).
    // See `wall6`.
    {
      episode: 57,
      chapter: 316,
      source: 'chapter',
      value: [
        wall6.shSelyse316,
        wall6.shWunWun316,
        wall6.shJon316,
        wall6.shStannis316,
        wall6.shMelisandre316,
      ],
    },
    {
      episode: 58,
      chapter: 325,
      source: 'chapter',
      value: [
        wall6.shVal325,
        wall6.shSelyse316,
        wall6.shWunWun316,
        wall6.shJon316,
        wall6.shStannis316,
      ],
    },
  ],
  'brienne-of-tarth': [
    {
      episode: 13,
      chapter: 96,
      source: 'episode',
      value: [
        stormlands.briRenlyGuard,
        stormlands.briCatelynName,
        stormlands.briLorasMelee,
      ],
    },
    {
      episode: 15,
      chapter: 107,
      source: 'episode',
      value: [stormlands.briRenlyDeadShow, stormlands.briCatelynFealty],
    },
    // "The Prince of Winterfell": Catelyn sends her with Jaime.
    {
      episode: 18,
      chapter: 118,
      source: 'episode',
      value: [
        stormlands.briJaime,
        stormlands.briCatelynFealty,
        stormlands.briRenlyDeadShow,
      ],
    },
    {
      episode: 13,
      chapter: 96,
      source: 'chapter',
      value: [
        stormlands.briRenlyTourney,
        stormlands.briCatelynKneel,
        stormlands.briLorasYield,
      ],
    },
    // Catelyn IV: Renly dies in her arms.
    {
      episode: 15,
      chapter: 107,
      source: 'chapter',
      value: [
        stormlands.briRenlyDeadBook,
        stormlands.briCatelynFlight,
        stormlands.briStannis,
      ],
    },
    // Catelyn V: Catelyn takes her as her sworn sword.
    {
      episode: 15,
      chapter: 113,
      source: 'chapter',
      value: [
        stormlands.briCatelynSworn,
        stormlands.briRenlyDeadBook,
        stormlands.briStannis,
      ],
    },
    // Stage 3 (#1655). The show: "Dark Wings, Dark Words" (22) to "The
    // Bear and the Maiden Fair" (27), and Catelyn in the past tense from
    // "The Rains of Castamere" (29). The books: Jaime I (145), III, V and
    // VI (165, 181 and 188), and Catelyn VII (195).
    {
      episode: 22,
      chapter: 165,
      source: 'episode',
      value: [
        harrenhal3.briJaime22,
        stormlands.briCatelynFealty,
        stormlands.briRenlyDeadShow,
      ],
    },
    {
      episode: 25,
      chapter: 181,
      source: 'episode',
      value: [
        harrenhal3.briJaime25,
        stormlands.briCatelynFealty,
        stormlands.briRenlyDeadShow,
      ],
    },
    {
      episode: 26,
      chapter: 181,
      source: 'episode',
      value: [
        harrenhal3.briJaime25,
        harrenhal3.briRoose26,
        stormlands.briCatelynFealty,
        stormlands.briRenlyDeadShow,
      ],
    },
    {
      episode: 27,
      chapter: 188,
      source: 'episode',
      value: [
        harrenhal3.briJaime27,
        stormlands.briCatelynFealty,
        stormlands.briRenlyDeadShow,
        harrenhal3.briRoose26,
      ],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'episode',
      value: [
        harrenhal3.briJaime27,
        harrenhal3.briCatelyn29,
        stormlands.briRenlyDeadShow,
        harrenhal3.briRoose26,
      ],
    },
    {
      episode: 22,
      chapter: 145,
      source: 'chapter',
      value: [
        harrenhal3.briJaime145,
        harrenhal3.briCatelyn145,
        harrenhal3.briCleos145,
        stormlands.briRenlyDeadBook,
      ],
    },
    {
      episode: 23,
      chapter: 165,
      source: 'chapter',
      value: [
        harrenhal3.briJaime165,
        harrenhal3.briVargo165,
        harrenhal3.briCleos165,
        harrenhal3.briCatelyn145,
        stormlands.briRenlyDeadBook,
      ],
    },
    {
      episode: 25,
      chapter: 181,
      source: 'chapter',
      value: [
        harrenhal3.briJaime181,
        harrenhal3.briRoose181,
        harrenhal3.briVargo181,
        harrenhal3.briCatelyn145,
        stormlands.briRenlyDeadBook,
      ],
    },
    {
      episode: 27,
      chapter: 188,
      source: 'chapter',
      value: [
        harrenhal3.briJaime188,
        harrenhal3.briVargo188,
        harrenhal3.briWalton188,
        harrenhal3.briCatelyn145,
        stormlands.briRenlyDeadBook,
      ],
    },
    {
      episode: 29,
      chapter: 195,
      source: 'chapter',
      value: [
        harrenhal3.briJaime188,
        harrenhal3.briVargo188,
        harrenhal3.briWalton188,
        harrenhal3.briCatelyn195,
        stormlands.briRenlyDeadBook,
      ],
    },
    // Stage 4 (#1767). The show: "Two Swords" (31) to "The Children" (40).
    // The books: Jaime VII (206), where Jaime has her held, and Jaime IX
    // (216), where he sends her to find Catelyn's daughters.
    {
      episode: 31,
      chapter: 206,
      source: 'episode',
      value: [
        road4.briJaime31,
        road4.briMargaery31,
        harrenhal3.briCatelyn29,
        stormlands.briRenlyDeadShow,
      ],
    },
    {
      episode: 32,
      chapter: 206,
      source: 'episode',
      value: [
        road4.briCersei32,
        road4.briJoffrey32,
        road4.briJaime31,
        harrenhal3.briCatelyn29,
        stormlands.briRenlyDeadShow,
      ],
    },
    {
      episode: 34,
      chapter: 216,
      source: 'episode',
      value: [
        road4.briJaime34,
        road4.briPodrick34,
        road4.briSansa34,
        road4.briJoffrey32,
        harrenhal3.briCatelyn29,
      ],
    },
    {
      episode: 35,
      chapter: 216,
      source: 'episode',
      value: [
        road4.briPodrick35,
        road4.briJon35,
        road4.briJaime34,
        road4.briSansa34,
        harrenhal3.briCatelyn29,
      ],
    },
    {
      episode: 37,
      chapter: 216,
      source: 'episode',
      value: [
        road4.briHotPie37,
        road4.briArya37,
        road4.briPodrick35,
        road4.briJaime34,
        road4.briSansa34,
      ],
    },
    {
      episode: 40,
      chapter: 216,
      source: 'episode',
      value: [
        road4.briArya40,
        road4.briSandor40,
        road4.briPodrick40,
        road4.briJaime34,
        road4.briSansa34,
      ],
    },
    {
      episode: 31,
      chapter: 206,
      source: 'chapter',
      value: [
        road4.briJaime206,
        road4.briLoras206,
        harrenhal3.briCatelyn195,
        stormlands.briRenlyDeadBook,
      ],
    },
    {
      episode: 34,
      chapter: 216,
      source: 'chapter',
      value: [
        road4.briJaime216,
        road4.briLoras216,
        road4.briSansa216,
        road4.briArya216,
        harrenhal3.briCatelyn195,
      ],
    },
    // Stage 5 (#1862), the show alone: from "The Wars To Come" (41) to the
    // watch near Winterfell and Stannis, "Mother's Mercy" (50). Her book
    // search is the Riverlands group's (#1865).
    {
      episode: 41,
      chapter: 273,
      source: 'episode',
      value: [
        winterfell5.briPodrick41,
        road4.briArya40,
        road4.briSandor40,
        road4.briJaime34,
        road4.briSansa34,
      ],
    },
    {
      episode: 42,
      chapter: 275,
      source: 'episode',
      value: [
        winterfell5.briSansa42,
        winterfell5.briPetyr42,
        winterfell5.briPodrick42,
        road4.briJaime34,
        road4.briArya40,
      ],
    },
    {
      episode: 43,
      chapter: 292,
      source: 'episode',
      value: [
        winterfell5.briSansa43,
        winterfell5.briPodrick43,
        winterfell5.briStannis43,
        winterfell5.briPetyr42,
        road4.briJaime34,
      ],
    },
    {
      episode: 45,
      chapter: 304,
      source: 'episode',
      value: [
        winterfell5.briSansa45,
        winterfell5.briPodrick45,
        winterfell5.briStannis43,
        winterfell5.briPetyr45,
        road4.briJaime34,
      ],
    },
    {
      episode: 50,
      chapter: 323,
      source: 'episode',
      value: [
        winterfell5.briStannis50,
        winterfell5.briSansa50,
        winterfell5.briPodrick50,
        winterfell5.briPetyr45,
        road4.briJaime34,
      ],
    },
    // Stage 5, the books (#1865): Brienne II (235) to Brienne VIII (268),
    // ordered at 57 and 58 (see the `riverlands5` block).
    {
      episode: 57,
      chapter: 235,
      source: 'chapter',
      value: [
        riverlands5.briPodrick235,
        riverlands5.briSansa235,
        road4.briJaime216,
        road4.briArya216,
        harrenhal3.briCatelyn195,
      ],
    },
    {
      episode: 57,
      chapter: 240,
      source: 'chapter',
      value: [
        riverlands5.briHyle240,
        riverlands5.briNimbleDick240,
        riverlands5.briSansa240,
        riverlands5.briPodrick240,
        road4.briJaime216,
      ],
    },
    {
      episode: 57,
      chapter: 246,
      source: 'chapter',
      value: [
        riverlands5.briNimbleDick246,
        riverlands5.briHyle246,
        riverlands5.briPodrick246,
        riverlands5.briSansa246,
        road4.briJaime216,
      ],
    },
    {
      episode: 57,
      chapter: 251,
      source: 'chapter',
      value: [
        riverlands5.briHyle251,
        riverlands5.briPodrick246,
        riverlands5.briSansa246,
        road4.briJaime216,
        road4.briArya216,
      ],
    },
    {
      episode: 57,
      chapter: 257,
      source: 'chapter',
      value: [
        riverlands5.briSandor257,
        riverlands5.briArya257,
        riverlands5.briSansa246,
        riverlands5.briHyle257,
        road4.briJaime216,
      ],
    },
    {
      episode: 58,
      chapter: 263,
      source: 'chapter',
      value: [
        riverlands5.briRorge263,
        riverlands5.briBiter263,
        riverlands5.briGendry263,
        riverlands5.briHyle257,
        riverlands5.briPodrick246,
      ],
    },
    {
      episode: 58,
      chapter: 268,
      source: 'chapter',
      value: [
        riverlands5.briCatelyn268,
        riverlands5.briThoros268,
        riverlands5.briHyle268,
        riverlands5.briPodrick268,
        riverlands5.briGendry268,
      ],
    },
    // Stage 6 (#1965), the show: "The Red Woman" (51), ordered by Theon I
    // (323), which the episode lists, "Book of the Stranger" (54) and "The
    // Door" (55), ordered at 344. Her show side from "The Broken Man" (57) is
    // the Riverlands group's (#1970). See the `north6` block.
    {
      episode: 51,
      chapter: 323,
      source: 'episode',
      value: [
        north6.brSansa51,
        north6.brTheon51,
        north6.brPodrick51,
        north6.brRamsay51,
      ],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        north6.brMelisandre54,
        north6.brDavos54,
        north6.brStannis54,
        north6.brJon54,
        north6.brSansa51,
      ],
    },
    {
      episode: 55,
      chapter: 344,
      source: 'episode',
      value: [
        north6.brSansa55,
        north6.brPetyr55,
        north6.brBrynden55,
        north6.brPodrick51,
        north6.brStannis54,
      ],
    },
    // Stage 6 (#1970), the show: Riverrun, "No One" (58), ordered as her role
    // is. The books: Jaime I (320), ordered by "No One" (58). Her show side to
    // 56 is the North's (#1965).
    {
      episode: 58,
      chapter: 344,
      source: 'episode',
      value: [
        riverlands6.briJaime58,
        riverlands6.briBrynden58,
        riverlands6.briSansa58,
        riverlands6.briPodrick58,
      ],
    },
    {
      episode: 58,
      chapter: 320,
      source: 'chapter',
      value: [
        riverlands6.briJaime320,
        riverlands6.briCatelyn320,
        riverlands6.briPodrick320,
        riverlands6.briHyle320,
        riverlands5.briGendry268,
      ],
    },
    // Season 7, the show (#2615): Winterfell at 61, 64 and 66, the Dragonpit
    // at 67.
    {
      episode: 61,
      chapter: 344,
      source: 'episode',
      value: [
        north7.briSansa61,
        north7.briPodrick61,
        north7.briPetyr61,
        riverlands6.briJaime58,
        riverlands6.briBrynden58,
      ],
    },
    {
      episode: 64,
      chapter: 344,
      source: 'episode',
      value: [
        north7.briArya64,
        north7.briPodrick64,
        north7.briSansa61,
        north7.briPetyr61,
        riverlands6.briJaime58,
      ],
    },
    {
      episode: 66,
      chapter: 344,
      source: 'episode',
      value: [
        north7.briSansa66,
        north7.briArya64,
        north7.briPodrick64,
        north7.briPetyr61,
        riverlands6.briJaime58,
      ],
    },
    {
      episode: 67,
      chapter: 344,
      source: 'episode',
      value: [
        north7.briJaime67,
        north7.briSandor67,
        north7.briPodrick67,
        north7.briSansa66,
        north7.briArya64,
      ],
    },
    // Season 8 (#2642), "A Knight of the Seven Kingdoms" (69): Brienne vouches
    // for Jaime, and Jaime knights her.
    {
      episode: 69,
      chapter: 344,
      source: 'episode',
      value: [
        winterfell8.briJaime69,
        north7.briSandor67,
        north7.briPodrick67,
        north7.briSansa66,
        north7.briArya64,
      ],
    },
    // Season 8, the road south (#2654), "The Last of the Starks" (71): Jaime
    // leaves her to go back to Cersei.
    {
      episode: 71,
      chapter: 344,
      source: 'episode',
      value: [
        roadSouth8.briJaime71,
        north7.briSandor67,
        north7.briPodrick67,
        north7.briSansa66,
        north7.briArya64,
      ],
    },
    // Season 8 (#2634), "The Iron Throne" (73): Brienne leads Bran’s
    // Kingsguard, and Podrick is a knight. The aftermath (#2658): Brienne
    // finishes Jaime's entry in the White Book and serves King Bran. Built on
    // the page at 71; Arya leaves it for the five-card cap.
    {
      episode: 73,
      chapter: 344,
      source: 'episode',
      value: [
        aftermath8.briJaime73,
        aftermath8.briBran73,
        aftermath8.briPodrick73,
        north7.briSansa73,
        north7.briSandor67,
      ],
    },
  ],
  'margaery-tyrell': [
    {
      episode: 13,
      chapter: 96,
      source: 'episode',
      value: [
        stormlands.marRenlyBed,
        stormlands.marLorasFetch,
        stormlands.marCatelyn,
      ],
    },
    {
      episode: 15,
      chapter: 107,
      source: 'episode',
      value: [stormlands.marRenlyDeadShow, stormlands.marLorasHome],
    },
    // "Valar Morghulis": her brother asks Joffrey for her hand.
    {
      episode: 20,
      chapter: 139,
      source: 'episode',
      value: [
        stormlands.marLorasAsks,
        stormlands.marJoffreyShow,
        stormlands.marRenlyDeadShow,
      ],
    },
    {
      episode: 13,
      chapter: 96,
      source: 'chapter',
      value: [stormlands.marRenlyFeast, stormlands.marCatelynCondolences],
    },
    {
      episode: 15,
      chapter: 107,
      source: 'chapter',
      value: [stormlands.marRenlyDeadBook],
    },
    // Sansa VIII: Garlan asks Joffrey to wed her.
    {
      episode: 20,
      chapter: 139,
      source: 'chapter',
      value: [stormlands.marJoffreyBook, stormlands.marRenlyDeadBook],
    },
    // Stage 3 (#1651). The show: "Dark Wings, Dark Words" (22, with the
    // charity of 21), "And Now His Watch Is Ended" (24) and "Second Sons"
    // (28, with the consolation of 27). The books: Sansa I (150).
    {
      episode: 22,
      chapter: 150,
      source: 'episode',
      value: [
        kingsLanding3.marJoffreyCrossbow,
        kingsLanding3.marOlenna,
        kingsLanding3.marSansa,
        kingsLanding3.marLorasCourt,
        stormlands.marRenlyDeadShow,
      ],
    },
    {
      episode: 24,
      chapter: 160,
      source: 'episode',
      value: [
        kingsLanding3.marSansaLoras,
        kingsLanding3.marJoffreySept,
        kingsLanding3.marOlenna,
        kingsLanding3.marLorasCourt,
        stormlands.marRenlyDeadShow,
      ],
    },
    {
      episode: 28,
      chapter: 172,
      source: 'episode',
      value: [
        kingsLanding3.marCerseiThreat,
        kingsLanding3.marSansaConsoles,
        kingsLanding3.marJoffreySept,
        kingsLanding3.marOlenna,
        kingsLanding3.marLorasCourt,
      ],
    },
    {
      episode: 22,
      chapter: 150,
      source: 'chapter',
      value: [
        kingsLanding3.marSansaBook,
        kingsLanding3.marOlennaBook,
        kingsLanding3.marLorasBook,
        stormlands.marJoffreyBook,
        stormlands.marRenlyDeadBook,
      ],
    },
    // Stage 4 (#1763). The royal wedding, "The Lion and the Rose" (32) and
    // Tyrion VIII (204), then the new match: "First of His Name" (35, with
    // "Oathkeeper", 34) and Jaime IX (216).
    {
      episode: 32,
      chapter: 204,
      source: 'episode',
      value: [
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marOlenna,
        kingsLanding3.marLorasCourt,
        kingsLanding3.marCerseiThreat,
        kingsLanding4.marSansaGone,
      ],
    },
    {
      episode: 35,
      chapter: 216,
      source: 'episode',
      value: [
        kingsLanding4.marTommenCourt,
        kingsLanding4.marOlennaWarns,
        kingsLanding4.marCerseiPeace,
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marLorasCourt,
      ],
    },
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marOlennaBook,
        kingsLanding3.marLorasBook,
        kingsLanding4.marSansaGone,
        stormlands.marRenlyDeadBook,
      ],
    },
    {
      episode: 35,
      chapter: 216,
      source: 'chapter',
      value: [
        kingsLanding4.marTommenPlan,
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marOlennaBook,
        kingsLanding3.marLorasBook,
        kingsLanding4.marSansaGone,
      ],
    },
    // Stage 5 (#1858). The show: the wedding (43), the arrest of Loras
    // (44), the hearing (46) and the cell (47).
    {
      episode: 43,
      chapter: 250,
      source: 'episode',
      value: [
        kingsLanding5.marTommen43,
        kingsLanding5.marCersei43,
        kingsLanding5.marOlenna43,
        kingsLanding3.marLorasCourt,
        kingsLanding4.marJoffreyWidow,
      ],
    },
    {
      episode: 44,
      chapter: 254,
      source: 'episode',
      value: [
        kingsLanding5.marLoras44,
        kingsLanding5.marTommen44,
        kingsLanding5.marOlenna44,
        kingsLanding5.marCersei43,
        kingsLanding4.marJoffreyWidow,
      ],
    },
    {
      episode: 46,
      chapter: 258,
      source: 'episode',
      value: [
        kingsLanding5.marHighSparrow46,
        kingsLanding5.marLoras46,
        kingsLanding5.marTommen46,
        kingsLanding5.marOlenna46,
        kingsLanding5.marCersei43,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'episode',
      value: [
        kingsLanding5.marCersei47,
        kingsLanding5.marHighSparrow46,
        kingsLanding5.marLoras46,
        kingsLanding5.marTommen46,
        kingsLanding5.marOlenna46,
      ],
    },
    // The books: Cersei III (238), VII (258), VIII (262) and X (269).
    {
      episode: 43,
      chapter: 238,
      source: 'chapter',
      value: [
        kingsLanding5.marTommen238,
        kingsLanding5.marCersei238,
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marOlennaBook,
        kingsLanding3.marLorasBook,
      ],
    },
    {
      episode: 44,
      chapter: 258,
      source: 'chapter',
      value: [
        kingsLanding5.marLoras258,
        kingsLanding5.marCersei258,
        kingsLanding5.marTommen238,
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marOlennaBook,
      ],
    },
    {
      episode: 44,
      chapter: 262,
      source: 'chapter',
      value: [
        kingsLanding5.marLoras262,
        kingsLanding5.marCersei262,
        kingsLanding5.marTommen238,
        kingsLanding4.marJoffreyWidow,
        kingsLanding3.marOlennaBook,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding5.marHighSparrow269,
        kingsLanding5.marCersei269,
        kingsLanding5.marOsney269,
        kingsLanding5.marLoras262,
        kingsLanding5.marTommen238,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'episode',
      value: [
        kingsLanding5.marCersei50,
        kingsLanding5.marHighSparrow46,
        kingsLanding5.marLoras46,
        kingsLanding5.marTommen46,
        kingsLanding5.marOlenna46,
      ],
    },
    // Stage 6 (#1963), the show: "The Red Woman" (51) to "The Winds of
    // Winter" (60), where she dies and keeps the cards she died with; the
    // books: Cersei I (326).
    {
      episode: 51,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.marHighSparrow51,
        kingsLanding6.marUnella51,
        kingsLanding5.marLoras46,
        kingsLanding5.marTommen46,
        kingsLanding5.marCersei50,
      ],
    },
    {
      episode: 54,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.marLoras54,
        kingsLanding6.marHighSparrow54,
        kingsLanding6.marUnella54,
        kingsLanding5.marTommen46,
        kingsLanding5.marCersei50,
      ],
    },
    {
      episode: 56,
      chapter: 326,
      source: 'episode',
      value: [
        kingsLanding6.marTommen56,
        kingsLanding6.marHighSparrow56,
        kingsLanding6.marOlenna56,
        kingsLanding6.marUnella54,
        kingsLanding6.marLoras54,
      ],
    },
    {
      episode: 57,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.marOlenna57,
        kingsLanding6.marUnella57,
        kingsLanding6.marHighSparrow57,
        kingsLanding6.marTommen56,
        kingsLanding6.marLoras54,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.marLoras60,
        kingsLanding6.marHighSparrow60,
        kingsLanding6.marMace60,
        kingsLanding6.marCersei60,
        kingsLanding6.marTommen60,
      ],
    },
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.marHighSparrow326,
        kingsLanding6.marCersei326,
        kingsLanding6.marMace326,
        kingsLanding5.marLoras262,
        kingsLanding5.marTommen238,
      ],
    },
  ],
  // The show first has him at Joffrey's wedding (episode 32): his cards are
  // the books' in this stage, from Sansa VIII.
  'mace-tyrell': [
    {
      episode: 32,
      chapter: 139,
      source: 'chapter',
      value: [stormlands.macJoffrey, stormlands.macLoras],
    },
    // Stage 4 (#1763, round 2): Tyrion VIII (204), the king's death.
    {
      episode: 32,
      chapter: 204,
      source: 'chapter',
      value: [
        kingsLanding4.macJoffreyDead,
        kingsLanding4.macMargaeryWidow,
        stormlands.macLoras,
      ],
    },
    // Stage 4 (#1763): Tyrion's judges, "The Laws of Gods and Men" (36)
    // and Tyrion IX (210). Both media tell these cards.
    {
      episode: 36,
      chapter: 210,
      value: [
        kingsLanding4.macTyrionJudge,
        kingsLanding4.macMargaeryWidow,
        kingsLanding4.macLorasSon,
      ],
    },
    // The verdict: "The Mountain and the Viper" (38) and Tyrion X (214).
    // Both media.
    {
      episode: 38,
      chapter: 214,
      value: [
        kingsLanding4.macTyrionCondemned,
        kingsLanding4.macMargaeryWidow,
        kingsLanding4.macLorasSon,
      ],
    },
    // Stage 5 (#1858). The show: the council (42), Braavos (44) and his
    // children's arrests (46).
    {
      episode: 42,
      chapter: 243,
      source: 'episode',
      value: [
        kingsLanding5.macCersei42,
        kingsLanding4.macMargaeryWidow,
        kingsLanding4.macLorasSon,
        kingsLanding4.macTyrionCondemned,
      ],
    },
    {
      episode: 44,
      chapter: 254,
      source: 'episode',
      value: [
        kingsLanding5.macCersei44,
        kingsLanding5.macMeryn44,
        kingsLanding5.macMargaery44,
        kingsLanding5.macLoras44,
      ],
    },
    {
      episode: 46,
      chapter: 258,
      source: 'episode',
      value: [
        kingsLanding5.macMargaery46,
        kingsLanding5.macLoras46,
        kingsLanding5.macCersei44,
        kingsLanding5.macMeryn44,
      ],
    },
    // The books: Cersei II (233), III (238) and X (269).
    {
      episode: 41,
      chapter: 233,
      source: 'chapter',
      value: [
        kingsLanding5.macCersei233,
        kingsLanding5.macMargaery233,
        kingsLanding4.macLorasSon,
        kingsLanding4.macTyrionCondemned,
      ],
    },
    {
      episode: 43,
      chapter: 238,
      source: 'chapter',
      value: [
        kingsLanding5.macCersei238,
        kingsLanding5.macMargaery44,
        kingsLanding4.macLorasSon,
        kingsLanding4.macTyrionCondemned,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'chapter',
      value: [
        kingsLanding5.macMargaery269,
        kingsLanding5.macLoras269,
        kingsLanding5.macCersei269,
        kingsLanding4.macTyrionCondemned,
      ],
    },
    {
      episode: 47,
      chapter: 269,
      source: 'episode',
      value: [
        kingsLanding5.macCersei47,
        kingsLanding5.macMargaery46,
        kingsLanding5.macLoras46,
        kingsLanding5.macMeryn44,
      ],
    },
    {
      episode: 50,
      chapter: 337,
      source: 'episode',
      value: [
        kingsLanding5.macMeryn50,
        kingsLanding5.macCersei50,
        kingsLanding5.macMargaery46,
        kingsLanding5.macLoras46,
      ],
    },
    // Stage 6 (#1963), the show: "Blood of My Blood" (56) and "The Winds
    // of Winter" (60), where he dies; the books: Cersei I (326) and the
    // epilogue (344).
    {
      episode: 56,
      chapter: 326,
      source: 'episode',
      value: [
        kingsLanding6.macMargaery56,
        kingsLanding6.macJaime56,
        kingsLanding6.macHighSparrow56,
        kingsLanding6.macOlenna56,
        kingsLanding5.macLoras46,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.macLoras60,
        kingsLanding6.macMargaery60,
        kingsLanding6.macHighSparrow60,
        kingsLanding6.macCersei60,
        kingsLanding6.macOlenna56,
      ],
    },
    // Season 8 (#2692), "The Bells" (72): Cersei dies.
    {
      episode: 72,
      chapter: 344,
      source: 'episode',
      value: [
        kingsLanding6.macLoras60,
        kingsLanding6.macMargaery60,
        kingsLanding6.macHighSparrow60,
        kingsLanding6.macCersei72,
        kingsLanding6.macOlenna56,
      ],
    },
    {
      episode: 48,
      chapter: 326,
      source: 'chapter',
      value: [
        kingsLanding6.macMargaery326,
        kingsLanding6.macKevan326,
        kingsLanding6.macCersei326,
        kingsLanding5.macLoras269,
        kingsLanding4.macTyrionCondemned,
      ],
    },
    {
      episode: 60,
      chapter: 344,
      source: 'chapter',
      value: [
        kingsLanding6.macKevan344,
        kingsLanding6.macRobertStrong344,
        kingsLanding6.macMargaery344,
        kingsLanding6.macCersei344,
        kingsLanding5.macLoras269,
      ],
    },
  ],
  // Books only: the siege of Storm's End.
  'cortnay-penrose': [
    {
      episode: 14,
      chapter: 116,
      source: 'chapter',
      value: [stormlands.corStannisParley],
    },
    {
      episode: 16,
      chapter: 118,
      source: 'chapter',
      value: [stormlands.corStannisFallen],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
