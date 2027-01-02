import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the people of Hogwarts the sixth story files.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
const links = {
  // gwenog-jones
  gwenogJonesSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who chose her as a favourite',
      it: 'Insegnante che l’aveva tra i preferiti',
    },
    summary: {
      en: 'At Hogwarts Gwenog was one of Slughorn’s favourites. Now he only has to ask, and she gives him tickets for her matches.',
      it: 'A Hogwarts Gwenog era tra i preferiti di Lumacorno. Ora gli basta chiedere, e lei gli regala i biglietti per le sue partite.',
    },
  },
  gwenogJonesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who hears about her',
      it: 'Ragazzo che sente parlare di lei',
    },
    summary: {
      en: 'Slughorn shows Harry the photographs of his famous students. Gwenog is one of them.',
      it: 'Lumacorno mostra a Harry le foto dei suoi studenti famosi. Tra loro c’è Gwenog.',
    },
  },
  gwenogJonesHermione: {
    character: 'hermione-granger',
    type: { en: 'Girl who meets her', it: 'Ragazza che la conosce' },
    summary: {
      en: 'Hermione is introduced to Gwenog at one of Slughorn’s evenings. She finds her a little too pleased with herself.',
      it: 'Hermione conosce Gwenog a una delle serate di Lumacorno. La trova un po’ troppo piena di sé.',
    },
  },
  gwenogJonesRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who admires her', it: 'Ragazzo che la ammira' },
    summary: {
      en: 'Ron can hardly believe that Hermione has met the captain of the Holyhead Harpies. He was not invited.',
      it: 'Ron quasi non crede che Hermione abbia conosciuto il capitano delle Holyhead Harpies. Lui non era invitato.',
    },
  },
  // blaise-zabini
  blaiseZabiniHat: {
    character: 'sorting-hat',
    type: {
      en: 'Hat that sends him to Slytherin',
      it: 'Cappello che lo manda a Serpeverde',
    },
    summary: {
      en: 'Blaise is the last of the new students to try on the Sorting Hat. It puts him in Slytherin.',
      it: 'Blaise è l’ultimo dei nuovi studenti a provare il Cappello Parlante, che lo assegna a Serpeverde.',
    },
  },
  blaiseZabiniDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy in the same house', it: 'Ragazzo della stessa casa' },
    summary: {
      en: 'Blaise and Draco start school on the same day. Both are sorted into Slytherin.',
      it: 'Blaise e Draco cominciano la scuola lo stesso giorno. Tutti e due finiscono a Serpeverde.',
    },
  },
  blaiseZabiniHarry: {
    character: 'harry-potter',
    type: { en: 'Boy in the same year', it: 'Ragazzo dello stesso anno' },
    summary: {
      en: 'Blaise and Harry are sorted on the same evening. Harry goes to another house, Gryffindor.',
      it: 'Blaise e Harry vengono smistati la stessa sera. Harry va in un’altra casa, Grifondoro.',
    },
  },
  blaiseZabiniDracoTrain: {
    character: 'draco-malfoy',
    type: { en: 'Friend who boasts to him', it: 'Amico che si vanta con lui' },
    summary: {
      en: 'Draco hints that Voldemort has a task for him. Blaise points out that he is only sixteen.',
      it: 'Draco lascia capire che Voldemort ha un compito per lui. Blaise gli fa notare che ha solo sedici anni.',
    },
  },
  blaiseZabiniLunch: {
    character: 'horace-slughorn',
    type: { en: 'Teacher who invites him', it: 'Insegnante che lo invita' },
    summary: {
      en: 'Slughorn has Blaise to lunch on the train and asks about his mother. She is beautiful, rich, and seven times a widow.',
      it: 'Lumacorno ha Blaise a pranzo sul treno e gli chiede di sua madre. È bella, ricca, e sette volte vedova.',
    },
  },
  blaiseZabiniGinny: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl who answers him back',
      it: 'Ragazza che gli risponde a tono',
    },
    summary: {
      en: 'Blaise makes it clear that he does not believe the stories about Harry. Ginny tells him that his only talent is posing.',
      it: 'Blaise fa capire che non crede alle storie su Harry. Ginny gli dice che il suo unico talento è mettersi in posa.',
    },
  },
  blaiseZabiniFollowed: {
    character: 'harry-potter',
    type: {
      en: 'Boy who follows him unseen',
      it: 'Ragazzo che lo segue di nascosto',
    },
    summary: {
      en: 'Blaise goes back to Draco’s compartment after lunch. Harry slips in behind him under the Invisibility Cloak.',
      it: 'Dopo pranzo Blaise torna nello scompartimento di Draco. Harry si infila dietro di lui sotto il Mantello dell’Invisibilità.',
    },
  },
  blaiseZabiniPansy: {
    character: 'pansy-parkinson',
    type: { en: 'Girl who teases him', it: 'Ragazza che lo stuzzica' },
    summary: {
      en: 'Pansy says that even Blaise thinks Ginny is pretty. He answers coldly that he would never touch her.',
      it: 'Pansy dice che anche Blaise trova carina Ginny. Lui risponde gelido che non la toccherebbe mai.',
    },
  },
  blaiseZabiniSupper: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who asks him to supper',
      it: 'Insegnante che lo invita a cena',
    },
    summary: {
      en: 'Slughorn gathers students he thinks will go far. Blaise is one of those he asks to supper in his rooms.',
      it: 'Lumacorno raduna gli studenti che secondo lui faranno strada. Blaise è tra quelli che invita a cena nelle sue stanze.',
    },
  },
  blaiseZabiniDracoHint: {
    character: 'draco-malfoy',
    type: { en: 'Friend he travels with', it: 'Amico con cui viaggia' },
    summary: {
      en: 'On the train to school Draco hints to Blaise that he may not be a student much longer. Blaise does not take it seriously.',
      it: 'Sul treno per la scuola Draco lascia capire a Blaise che forse non sarà studente ancora per molto. Blaise non lo prende sul serio.',
    },
  },
  blaiseZabiniHidden: {
    character: 'harry-potter',
    type: { en: 'Boy hidden above him', it: 'Ragazzo nascosto sopra di lui' },
    summary: {
      en: 'Harry lies on the luggage rack under the Invisibility Cloak. He is listening to Draco, Blaise and their friends.',
      it: 'Harry sta sul portabagagli sotto il Mantello dell’Invisibilità. Ascolta Draco, Blaise e i loro amici.',
    },
  },
  blaiseZabiniPansyTrain: {
    character: 'pansy-parkinson',
    type: { en: 'Fellow Slytherin', it: 'Compagna di Serpeverde' },
    summary: {
      en: 'Blaise and Pansy travel to school together in their sixth year. Draco sits with them.',
      it: 'Blaise e Pansy vanno a scuola insieme all’inizio del sesto anno. Con loro c’è Draco.',
    },
  },
  blaiseZabiniDracoDone: {
    character: 'draco-malfoy',
    type: { en: 'Friend he did not believe', it: 'Amico a cui non credeva' },
    summary: {
      en: 'On the train Blaise had not taken Draco’s big words seriously. In June Draco lets the Death Eaters into the school.',
      it: 'Sul treno Blaise non aveva preso sul serio le grandi parole di Draco. A giugno Draco fa entrare i Mangiamorte nella scuola.',
    },
  },
  // marcus-belby
  marcusBelbyLunch: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who questions him',
      it: 'Insegnante che gli fa domande',
    },
    summary: {
      en: 'Slughorn invites Marcus to lunch on the train to hear about his uncle. Marcus chokes on his food, and Slughorn helps him with a spell.',
      it: 'Lumacorno invita Marcus a pranzo sul treno per sentire dello zio. A Marcus va di traverso un boccone, e lui lo aiuta con un incantesimo.',
    },
  },
  marcusBelbyDamocles: {
    character: 'damocles',
    type: { en: 'Famous uncle', it: 'Zio famoso' },
    summary: {
      en: 'Marcus’s uncle invented a potion that helps werewolves. Marcus hardly knows him, because his father does not get on with him.',
      it: 'Lo zio di Marcus ha inventato una pozione che aiuta i lupi mannari. Marcus lo conosce appena, perché suo padre non ci va d’accordo.',
    },
  },
  marcusBelbyCormac: {
    character: 'cormac-mclaggen',
    type: { en: 'Guest who does better', it: 'Ospite che fa più effetto' },
    summary: {
      en: 'Slughorn soon has enough of Marcus and turns to Cormac. Cormac sees a lot of his own uncle.',
      it: 'Lumacorno si stanca presto di Marcus e passa a Cormac. Cormac, invece, suo zio lo vede spesso.',
    },
  },
  marcusBelbyHarry: {
    character: 'harry-potter',
    type: { en: 'Guest at the same lunch', it: 'Ospite allo stesso pranzo' },
    summary: {
      en: 'Marcus gives Harry a nervous smile when he comes in. Later he stares at him, like the others.',
      it: 'Marcus fa a Harry un sorriso nervoso quando entra. Più tardi lo fissa, come gli altri.',
    },
  },
  marcusBelbySupper: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who loses interest in him',
      it: 'Insegnante che perde interesse per lui',
    },
    summary: {
      en: 'Slughorn invites Marcus because of his famous uncle. He does not like what Marcus has to say, and turns to another guest.',
      it: 'Lumacorno invita Marcus per via dello zio famoso. Quello che Marcus racconta non gli piace, e lui passa a un altro ospite.',
    },
  },
  marcusBelbyHarryGuest: {
    character: 'harry-potter',
    type: {
      en: 'Another of Slughorn’s guests',
      it: 'Un altro ospite di Lumacorno',
    },
    summary: {
      en: 'Marcus and Harry sit at Slughorn’s table together. Harry is the guest who really matters.',
      it: 'Marcus e Harry siedono insieme alla tavola di Lumacorno. È Harry l’ospite che conta davvero.',
    },
  },
  marcusBelbyNeville: {
    character: 'neville-longbottom',
    type: {
      en: 'Another of Slughorn’s guests',
      it: 'Un altro ospite di Lumacorno',
    },
    summary: {
      en: 'Neville eats at Slughorn’s table with Marcus. Neither of them becomes a favourite.',
      it: 'Neville mangia alla tavola di Lumacorno con Marcus. Nessuno dei due diventa un preferito.',
    },
  },
  // demelza-robins
  demelzaRobinsHarry: {
    character: 'harry-potter',
    type: { en: 'Captain who picks her', it: 'Capitano che la sceglie' },
    summary: {
      en: 'Demelza is new to the team. Harry chooses her as a Chaser because she is so good at dodging Bludgers.',
      it: 'Demelza è nuova nella squadra. Harry la sceglie come Cacciatrice perché è bravissima a schivare i Bolidi.',
    },
  },
  demelzaRobinsGinny: {
    character: 'ginny-weasley',
    type: { en: 'Fellow Chaser', it: 'Compagna Cacciatrice' },
    summary: {
      en: 'Ginny and Demelza both win a place at the trials. Ginny scores more goals than anyone else.',
      it: 'Ginny e Demelza ottengono tutte e due un posto alle prove. Ginny segna più di tutti.',
    },
  },
  demelzaRobinsKatie: {
    character: 'katie-bell',
    type: { en: 'Fellow Chaser', it: 'Compagna Cacciatrice' },
    summary: {
      en: 'Katie has played for Gryffindor for years. Demelza and Ginny join her as the new Chasers.',
      it: 'Katie gioca per Grifondoro da anni. Demelza e Ginny la affiancano come nuove Cacciatrici.',
    },
  },
  demelzaRobinsSnape: {
    character: 'severus-snape',
    type: {
      en: 'Teacher whose note she brings',
      it: 'Insegnante di cui porta il biglietto',
    },
    summary: {
      en: 'Demelza brings Harry a message from Snape. He must come to his detention, whatever parties he is invited to.',
      it: 'Demelza porta a Harry un messaggio di Piton. Deve presentarsi in punizione, a qualunque festa sia invitato.',
    },
  },
  demelzaRobinsRon: {
    character: 'ron-weasley',
    type: { en: 'Keeper who makes her cry', it: 'Portiere che la fa piangere' },
    summary: {
      en: 'Before the first match Ron is in a terrible temper. He hits Demelza in the mouth by accident, and later shouts at her until she cries.',
      it: 'Prima della partita Ron è di pessimo umore. Colpisce Demelza alla bocca senza volerlo, e poi le urla contro fino a farla piangere.',
    },
  },
  demelzaRobinsJimmy: {
    character: 'jimmy-peakes',
    type: {
      en: 'Beater who stands up for her',
      it: 'Battitore che la difende',
    },
    summary: {
      en: 'When Ron makes Demelza cry, Jimmy Peakes tells him to shut up. He walks towards him with his bat in his hand.',
      it: 'Quando Ron fa piangere Demelza, Jimmy Peakes gli dice di stare zitto. Gli va incontro con la mazza in mano.',
    },
  },
  demelzaRobinsHealed: {
    character: 'harry-potter',
    type: {
      en: 'Captain who heals her lip',
      it: 'Capitano che le cura il labbro',
    },
    summary: {
      en: 'In training Demelza gets a split lip. Harry stops the bleeding with a spell.',
      it: 'In allenamento Demelza si ritrova con un labbro spaccato. Harry ferma il sangue con un incantesimo.',
    },
  },
  demelzaRobinsDean: {
    character: 'dean-thomas',
    type: {
      en: 'New Chaser on the team',
      it: 'Nuovo Cacciatore della squadra',
    },
    summary: {
      en: 'Katie is in hospital, so Dean plays with Demelza and Ginny against Slytherin.',
      it: 'Katie è in ospedale, così contro Serpeverde Dean gioca con Demelza e Ginny.',
    },
  },
  // jimmy-peakes
  jimmyPeakesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Captain he hits with a Bludger',
      it: 'Capitano che colpisce con un Bolide',
    },
    summary: {
      en: 'At the trials Jimmy gives Harry a lump on the head. Harry is pleased with him and takes him into the team.',
      it: 'Alle prove Jimmy fa venire a Harry un bernoccolo in testa. Harry è contento di lui e lo prende in squadra.',
    },
  },
  jimmyPeakesRitchie: {
    character: 'ritchie-coote',
    type: { en: 'Fellow Beater', it: 'Compagno Battitore' },
    summary: {
      en: 'Jimmy and Ritchie are Gryffindor’s new Beaters. They win their places at the same trials.',
      it: 'Jimmy e Ritchie sono i nuovi Battitori di Grifondoro. Ottengono il posto alle stesse prove.',
    },
  },
  jimmyPeakesFred: {
    character: 'fred-weasley',
    type: {
      en: 'Beater he is compared with',
      it: 'Battitore a cui viene paragonato',
    },
    summary: {
      en: 'Harry thinks that his new Beaters are good, but not as brilliant as Fred and George were.',
      it: 'Harry pensa che i suoi nuovi Battitori siano bravi, ma non geniali come erano Fred e George.',
    },
  },
  jimmyPeakesSloper: {
    character: 'jack-sloper',
    type: {
      en: 'Beater whose place he takes',
      it: 'Battitore di cui prende il posto',
    },
    summary: {
      en: 'Jack Sloper was one of Gryffindor’s Beaters the year before. Now Jimmy and Ritchie have the two places.',
      it: 'Jack Sloper era uno dei Battitori di Grifondoro l’anno prima. Ora i due posti sono di Jimmy e Ritchie.',
    },
  },
  jimmyPeakesDemelza: {
    character: 'demelza-robins',
    type: { en: 'Chaser he stands up for', it: 'Cacciatrice che difende' },
    summary: {
      en: 'Jimmy sees Demelza in tears because of Ron. He is much younger than Ron, but he tells him to leave her alone.',
      it: 'Jimmy vede Demelza in lacrime per colpa di Ron. È molto più giovane di lui, ma gli dice di lasciarla in pace.',
    },
  },
  jimmyPeakesRon: {
    character: 'ron-weasley',
    type: { en: 'Keeper he threatens', it: 'Portiere che minaccia' },
    summary: {
      en: 'Ron shouts at Demelza in training. Jimmy goes towards him with his bat and tells him to shut up.',
      it: 'In allenamento Ron urla contro Demelza. Jimmy gli va incontro con la mazza e gli dice di stare zitto.',
    },
  },
  jimmyPeakesCormac: {
    character: 'cormac-mclaggen',
    type: {
      en: 'Keeper who takes his bat',
      it: 'Portiere che gli prende la mazza',
    },
    summary: {
      en: 'Cormac leaves the goal to teach Jimmy his job. He grabs his bat, and hits a Bludger straight at Harry.',
      it: 'Cormac lascia la porta per insegnare a Jimmy il suo mestiere. Gli strappa la mazza, e colpisce un Bolide dritto contro Harry.',
    },
  },
  jimmyPeakesCaught: {
    character: 'harry-potter',
    type: { en: 'Captain he catches', it: 'Capitano che afferra al volo' },
    summary: {
      en: 'A Bludger knocks Harry out in the match against Hufflepuff. Jimmy and Ritchie catch him.',
      it: 'Nella partita contro Tassorosso un Bolide fa perdere i sensi a Harry. Jimmy e Ritchie lo afferrano.',
    },
  },
  // ritchie-coote
  ritchieCooteHarry: {
    character: 'harry-potter',
    type: { en: 'Captain who picks him', it: 'Capitano che lo sceglie' },
    summary: {
      en: 'Ritchie looks thin and weak, but he aims well. Harry makes him one of Gryffindor’s Beaters.',
      it: 'Ritchie sembra magro e debole, ma ha una buona mira. Harry ne fa uno dei Battitori di Grifondoro.',
    },
  },
  ritchieCooteJimmy: {
    character: 'jimmy-peakes',
    type: { en: 'Fellow Beater', it: 'Compagno Battitore' },
    summary: {
      en: 'Ritchie and Jimmy play side by side as Beaters. In training they get better and better.',
      it: 'Ritchie e Jimmy giocano fianco a fianco come Battitori. In allenamento migliorano sempre di più.',
    },
  },
  ritchieCooteGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Beater he is compared with',
      it: 'Battitore a cui viene paragonato',
    },
    summary: {
      en: 'Fred and George were brilliant Beaters. Harry does not find Ritchie quite as good, but he is pleased with him.',
      it: 'Fred e George erano Battitori geniali. Per Harry Ritchie non è altrettanto bravo, ma è contento di lui.',
    },
  },
  ritchieCooteKirke: {
    character: 'andrew-kirke',
    type: {
      en: 'Beater whose place he takes',
      it: 'Battitore di cui prende il posto',
    },
    summary: {
      en: 'Andrew Kirke was one of Gryffindor’s Beaters the year before. Now Ritchie and Jimmy have the two places.',
      it: 'Andrew Kirke era uno dei Battitori di Grifondoro l’anno prima. Ora i due posti sono di Ritchie e Jimmy.',
    },
  },
  ritchieCooteCormac: {
    character: 'cormac-mclaggen',
    type: {
      en: 'Keeper who gives him orders',
      it: 'Portiere che gli dà ordini',
    },
    summary: {
      en: 'Cormac plays only one match, but he wants to tell Ritchie and Jimmy how to fly.',
      it: 'Cormac gioca una sola partita, ma vuole spiegare a Ritchie e Jimmy come si vola.',
    },
  },
  ritchieCooteCaught: {
    character: 'harry-potter',
    type: { en: 'Captain he catches', it: 'Capitano che afferra al volo' },
    summary: {
      en: 'A Bludger knocks Harry out in the match against Hufflepuff. Ritchie and Jimmy catch him.',
      it: 'Nella partita contro Tassorosso un Bolide fa perdere i sensi a Harry. Ritchie e Jimmy lo afferrano.',
    },
  },
  // melinda-bobbin
  melindaBobbinSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who invites her to supper',
      it: 'Insegnante che la invita a cena',
    },
    summary: {
      en: 'Slughorn calls Melinda charming and wants her at his supper. Her family owns a large chain of apothecaries.',
      it: 'Lumacorno dice che Melinda è incantevole e la vuole alla sua cena. La sua famiglia possiede una grossa catena di farmacie.',
    },
  },
  melindaBobbinHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy who hears about her',
      it: 'Ragazzo che sente parlare di lei',
    },
    summary: {
      en: 'Slughorn names Melinda when he invites Harry. He is not sure that Harry knows her.',
      it: 'Lumacorno nomina Melinda quando invita Harry. Non è sicuro che lui la conosca.',
    },
  },
  melindaBobbinHermione: {
    character: 'hermione-granger',
    type: { en: 'Guest at the same supper', it: 'Ospite alla stessa cena' },
    summary: {
      en: 'Slughorn hopes that Hermione will come to supper too. She has no famous family, but she is the best in her year.',
      it: 'Lumacorno spera che alla cena venga anche Hermione. Non ha una famiglia famosa, ma è la migliore del suo anno.',
    },
  },
  melindaBobbinCormac: {
    character: 'cormac-mclaggen',
    type: { en: 'Guest at the same supper', it: 'Ospite alla stessa cena' },
    summary: {
      en: 'Cormac is on Slughorn’s list with Melinda. He has an uncle who knows important people.',
      it: 'Cormac è nell’elenco di Lumacorno insieme a Melinda. Ha uno zio che conosce persone importanti.',
    },
  },
  // leanne
  leanneKatie: {
    character: 'katie-bell',
    type: {
      en: 'Friend who is cursed',
      it: 'Amica colpita da una maledizione',
    },
    summary: {
      en: 'Leanne does not want Katie to carry a strange package to the school. While they argue it tears, and Katie is cursed.',
      it: 'Leanne non vuole che Katie porti a scuola uno strano pacchetto. Mentre litigano si strappa, e Katie viene colpita da una maledizione.',
    },
  },
  leanneHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who comes to help', it: 'Ragazzo che viene in aiuto' },
    summary: {
      en: 'Harry, Ron and Hermione are walking behind the two friends. They run up when Katie is cursed.',
      it: 'Harry, Ron e Hermione camminano dietro le due amiche. Accorrono quando Katie viene colpita.',
    },
  },
  leanneHagrid: {
    character: 'rubeus-hagrid',
    type: {
      en: 'Man who carries her friend',
      it: 'Uomo che porta in braccio la sua amica',
    },
    summary: {
      en: 'Leanne can do nothing for Katie. Hagrid picks her up and takes her to the castle.',
      it: 'Leanne non può fare niente per Katie. Hagrid la prende in braccio e la porta al castello.',
    },
  },
  leanneMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher she tells the story to',
      it: 'Insegnante a cui racconta tutto',
    },
    summary: {
      en: 'Leanne cries as she tells McGonagall what happened. McGonagall sends her to the hospital wing for the shock.',
      it: 'Leanne piange mentre racconta alla McGranitt che cosa è successo. Lei la manda in infermeria per lo spavento.',
    },
  },
  leanneKatieBack: {
    character: 'katie-bell',
    type: { en: 'Friend who comes back', it: 'Amica che torna' },
    summary: {
      en: 'Leanne had tried to stop Katie from taking the cursed package. After a long time Katie is cured and comes back to school.',
      it: 'Leanne aveva cercato di fermare Katie, che portava il pacchetto maledetto. Dopo molto tempo Katie guarisce e torna a scuola.',
    },
  },
  leanneHarryAsks: {
    character: 'harry-potter',
    type: {
      en: 'Boy who looks for the culprit',
      it: 'Ragazzo che cerca il colpevole',
    },
    summary: {
      en: 'When Katie is back, Harry asks her about the cursed necklace. He wants to know who is behind it.',
      it: 'Quando Katie torna, Harry le chiede della collana maledetta. Vuole sapere chi c’è dietro.',
    },
  },
  leanneDraco: {
    character: 'draco-malfoy',
    type: { en: 'Boy behind the curse', it: 'Ragazzo dietro la maledizione' },
    summary: {
      en: 'The cursed necklace was meant for Dumbledore. It was Draco’s plan, and Leanne’s friend nearly died of it.',
      it: 'La collana maledetta era per Silente. Era un piano di Draco, e l’amica di Leanne ha rischiato di morire.',
    },
  },
  // vaisey
  vaiseyUrquhart: {
    character: 'urquhart',
    type: { en: 'Captain of his team', it: 'Capitano della sua squadra' },
    summary: {
      en: 'Vaisey and Urquhart are both Slytherin Chasers. Urquhart has to play against Gryffindor without him.',
      it: 'Vaisey e Urquhart sono tutti e due Cacciatori di Serpeverde. Contro Grifondoro Urquhart deve giocare senza di lui.',
    },
  },
  vaiseyDraco: {
    character: 'draco-malfoy',
    type: {
      en: 'Team-mate who is missing too',
      it: 'Compagno di squadra assente anche lui',
    },
    summary: {
      en: 'Slytherin lose two players before the match. Vaisey is hurt, and Draco drops out.',
      it: 'Serpeverde perde due giocatori prima della partita. Vaisey è ferito, e Draco si tira indietro.',
    },
  },
  vaiseyHarry: {
    character: 'harry-potter',
    type: {
      en: 'Captain of the other team',
      it: 'Capitano dell’altra squadra',
    },
    summary: {
      en: 'Harry leads Gryffindor against a Slytherin team without Vaisey. Gryffindor win the match.',
      it: 'Harry guida Grifondoro contro una squadra di Serpeverde senza Vaisey. Grifondoro vince la partita.',
    },
  },
  // urquhart
  urquhartHarry: {
    character: 'harry-potter',
    type: {
      en: 'Captain of the other team',
      it: 'Capitano dell’altra squadra',
    },
    summary: {
      en: 'Urquhart and Harry shake hands before the match, and Urquhart nearly crushes Harry’s. Then Gryffindor win.',
      it: 'Urquhart e Harry si stringono la mano prima della partita, e Urquhart quasi gliela stritola. Poi vince Grifondoro.',
    },
  },
  urquhartHarper: {
    character: 'harper',
    type: {
      en: 'Seeker he has to rely on',
      it: 'Cercatore su cui deve contare',
    },
    summary: {
      en: 'Draco does not play, so Harper is Slytherin’s Seeker. He nearly catches the Snitch, but he misses it.',
      it: 'Draco non gioca, così il Cercatore di Serpeverde è Harper. Quasi prende il Boccino, ma lo manca.',
    },
  },
  urquhartVaisey: {
    character: 'vaisey',
    type: {
      en: 'Chaser he has to do without',
      it: 'Cacciatore di cui deve fare a meno',
    },
    summary: {
      en: 'Vaisey was hit on the head by a Bludger the day before the match. Urquhart’s team has to play without him.',
      it: 'Il giorno prima della partita un Bolide ha colpito Vaisey alla testa. La squadra di Urquhart deve giocare senza di lui.',
    },
  },
  urquhartMontague: {
    character: 'montague',
    type: { en: 'Captain before him', it: 'Capitano prima di lui' },
    summary: {
      en: 'Montague led the Slytherin team the year before. Now the captain is Urquhart.',
      it: 'Montague guidava la squadra di Serpeverde l’anno prima. Ora il capitano è Urquhart.',
    },
  },
  // harper
  harperHarry: {
    character: 'harry-potter',
    type: { en: 'Seeker who tricks him', it: 'Cercatore che lo inganna' },
    summary: {
      en: 'Harper is about to catch the Snitch. Harry shouts that Draco must have paid him to play, and Harper misses it.',
      it: 'Harper sta per prendere il Boccino. Harry gli grida che Draco deve averlo pagato per giocare, e Harper lo manca.',
    },
  },
  harperDraco: {
    character: 'draco-malfoy',
    type: { en: 'Seeker he replaces', it: 'Cercatore che sostituisce' },
    summary: {
      en: 'Draco drops out of the match against Gryffindor. Harper takes his place and plays roughly.',
      it: 'Draco si tira indietro prima della partita contro Grifondoro. Harper prende il suo posto e gioca in modo scorretto.',
    },
  },
  harperRon: {
    character: 'ron-weasley',
    type: { en: 'Keeper he insults', it: 'Portiere che insulta' },
    summary: {
      en: 'Ron makes one save after another. Harper calls him a blood traitor in front of Harry.',
      it: 'Ron fa una parata dopo l’altra. Harper lo chiama traditore del suo sangue davanti a Harry.',
    },
  },
  harperGinny: {
    character: 'ginny-weasley',
    type: {
      en: 'Girl who thinks he is an idiot',
      it: 'Ragazza che lo considera un idiota',
    },
    summary: {
      en: 'Harper plays in Draco’s place. Ginny has a very low opinion of him, and says so.',
      it: 'Harper gioca al posto di Draco. Ginny ha una pessima opinione di lui, e lo dice.',
    },
  },
  harperUrquhart: {
    character: 'urquhart',
    type: { en: 'Captain of his team', it: 'Capitano della sua squadra' },
    summary: {
      en: 'Urquhart leads Slytherin in the match against Gryffindor. Harper is his Seeker for the day.',
      it: 'Urquhart guida Serpeverde nella partita contro Grifondoro. Harper è il suo Cercatore per un giorno.',
    },
  },
  // eldred-worple
  eldredWorpleHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he wants to write about',
      it: 'Ragazzo su cui vuole scrivere',
    },
    summary: {
      en: 'Worple offers to write the story of Harry’s life and talks of the gold it would bring. Harry is not interested.',
      it: 'Worple si offre di scrivere la storia della vita di Harry e parla dell’oro che frutterebbe. A Harry non interessa.',
    },
  },
  eldredWorpleSanguini: {
    character: 'sanguini',
    type: { en: 'Vampire friend', it: 'Amico vampiro' },
    summary: {
      en: 'Worple has lived among vampires and written a book about it. He brings Sanguini to the party and keeps an eye on him.',
      it: 'Worple ha vissuto tra i vampiri e ci ha scritto un libro. Porta Sanguini alla festa e lo tiene d’occhio.',
    },
  },
  eldredWorpleSlughorn: {
    character: 'horace-slughorn',
    type: {
      en: 'Teacher who was fond of him',
      it: 'Insegnante che gli era affezionato',
    },
    summary: {
      en: 'Worple was one of Slughorn’s favourite students. Years later Slughorn still invites him, and introduces him to Harry.',
      it: 'Worple era tra gli studenti preferiti di Lumacorno. Dopo anni lui lo invita ancora, e lo presenta a Harry.',
    },
  },
  eldredWorpleHost: {
    character: 'horace-slughorn',
    type: { en: 'Host of the party', it: 'Padrone di casa alla festa' },
    summary: {
      en: 'Worple is one of the grown-up guests at Slughorn’s Christmas party.',
      it: 'Worple è uno degli ospiti adulti alla festa di Natale di Lumacorno.',
    },
  },
  eldredWorpleGuest: {
    character: 'harry-potter',
    type: { en: 'Guest at the same party', it: 'Ospite alla stessa festa' },
    summary: {
      en: 'Harry goes to Slughorn’s Christmas party too. He is the guest that Slughorn most likes to be seen with.',
      it: 'Anche Harry va alla festa di Natale di Lumacorno. È l’ospite con cui Lumacorno ama di più farsi vedere.',
    },
  },
  // sanguini
  sanguiniWorple: {
    character: 'eldred-worple',
    type: {
      en: 'Friend who brings him to the party',
      it: 'Amico che lo porta alla festa',
    },
    summary: {
      en: 'Sanguini looks at a group of girls a little too long. Worple tells him to stay where he is and hands him a pasty.',
      it: 'Sanguini guarda un po’ troppo a lungo un gruppo di ragazze. Worple gli dice di restare dov’è e gli dà un tortino.',
    },
  },
  sanguiniHarry: {
    character: 'harry-potter',
    type: {
      en: 'Boy he is introduced to',
      it: 'Ragazzo a cui viene presentato',
    },
    summary: {
      en: 'Slughorn introduces Harry to Worple and Sanguini together. Worple does the talking, and Sanguini looks bored.',
      it: 'Lumacorno presenta a Harry sia Worple sia Sanguini. A parlare è Worple, e Sanguini ha l’aria annoiata.',
    },
  },
  sanguiniSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Host of the party', it: 'Padrone di casa alla festa' },
    summary: {
      en: 'Slughorn likes unusual guests. At his Christmas party there is even a vampire.',
      it: 'A Lumacorno piacciono gli ospiti insoliti. Alla sua festa di Natale c’è perfino un vampiro.',
    },
  },
  // fergus
  fergusSeamus: {
    character: 'seamus-finnigan',
    type: { en: 'Cousin he annoys', it: 'Cugino che infastidisce' },
    summary: {
      en: 'Fergus can already Apparate, and he does it just to annoy Seamus. Seamus cannot wait to pay him back.',
      it: 'Fergus sa già Materializzarsi, e lo fa solo per dare fastidio a Seamus. Seamus non vede l’ora di rendergli la pariglia.',
    },
  },
  // galatea-merrythought
  galateaMerrythoughtTom: {
    character: 'tom-riddle',
    type: { en: 'Student curious about her', it: 'Studente curioso su di lei' },
    summary: {
      en: 'Young Riddle has heard that Professor Merrythought is about to retire. He wants to know if it is true.',
      it: 'Il giovane Riddle ha sentito dire che la professoressa Gaiamens sta per andare in pensione. Vuole sapere se è vero.',
    },
  },
  galateaMerrythoughtSlughorn: {
    character: 'horace-slughorn',
    type: { en: 'Colleague at Hogwarts', it: 'Collega a Hogwarts' },
    summary: {
      en: 'Riddle asks Slughorn whether Professor Merrythought is leaving. Slughorn says that he could not tell him even if he knew.',
      it: 'Riddle chiede a Lumacorno se la professoressa Gaiamens se ne va. Lui risponde che non potrebbe dirglielo neanche se lo sapesse.',
    },
  },
  galateaMerrythoughtDippet: {
    character: 'professor-dippet',
    type: { en: 'Headmaster of her time', it: 'Preside dei suoi tempi' },
    summary: {
      en: 'Professor Merrythought teaches at Hogwarts when Professor Dippet is headmaster and Riddle is a student.',
      it: 'La professoressa Gaiamens insegna a Hogwarts quando il preside è il professor Dippet e Riddle è uno studente.',
    },
  },
  galateaMerrythoughtTomPost: {
    character: 'tom-riddle',
    type: {
      en: 'Student who wants her post',
      it: 'Studente che vuole il suo posto',
    },
    summary: {
      en: 'As soon as he leaves school, Riddle asks to teach in Professor Merrythought’s place. He is told that he is too young.',
      it: 'Appena finita la scuola, Riddle chiede di insegnare al posto della professoressa Gaiamens. Gli rispondono che è troppo giovane.',
    },
  },
  galateaMerrythoughtDippetPost: {
    character: 'professor-dippet',
    type: {
      en: 'Headmaster who has to replace her',
      it: 'Preside che deve sostituirla',
    },
    summary: {
      en: 'When Professor Merrythought’s post is free, Dippet does not give it to Riddle. He tells him to try again in a few years.',
      it: 'Quando il posto della professoressa Gaiamens è libero, Dippet non lo dà a Riddle. Gli dice di riprovare tra qualche anno.',
    },
  },
  galateaMerrythoughtDumbledore: {
    character: 'albus-dumbledore',
    type: { en: 'Colleague who remembers her', it: 'Collega che la ricorda' },
    summary: {
      en: 'Dumbledore tells Harry about Professor Merrythought. She had been at Hogwarts for almost fifty years.',
      it: 'Silente racconta a Harry della professoressa Gaiamens. Era a Hogwarts da quasi cinquant’anni.',
    },
  },
  // cadwallader
  cadwalladerLuna: {
    character: 'luna-lovegood',
    type: {
      en: 'Girl who forgets his name',
      it: 'Ragazza che dimentica il suo nome',
    },
    summary: {
      en: 'Luna is the commentator of the match against Gryffindor. She sees Cadwallader with the Quaffle, but cannot remember who he is.',
      it: 'Luna fa la cronaca della partita contro Grifondoro. Vede Cadwallader con la Pluffa, ma non ricorda chi sia.',
    },
  },
  cadwalladerMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who knows his name',
      it: 'Insegnante che sa il suo nome',
    },
    summary: {
      en: 'Luna tries two wrong names for Cadwallader. McGonagall loses patience and shouts the right one.',
      it: 'Luna prova due nomi sbagliati per Cadwallader. La McGranitt perde la pazienza e grida quello giusto.',
    },
  },
  // montgomery-sisters
  montgomerySistersGreyback: {
    character: 'fenrir-greyback',
    type: {
      en: 'Werewolf who killed their brother',
      it: 'Lupo mannaro che ha ucciso il fratello',
    },
    summary: {
      en: 'Their mother refused to help the Death Eaters. Greyback attacked their little brother, who was five, and he died in hospital.',
      it: 'La madre si è rifiutata di aiutare i Mangiamorte. Greyback ha aggredito il fratellino di cinque anni, che è morto in ospedale.',
    },
  },
  montgomerySistersHermione: {
    character: 'hermione-granger',
    type: {
      en: 'Girl who tells their story',
      it: 'Ragazza che racconta la loro storia',
    },
    summary: {
      en: 'Hermione knows why the two sisters look so sad. She explains it to her friends.',
      it: 'Hermione sa perché le due sorelle sono così tristi. Lo spiega ai suoi amici.',
    },
  },
  // bertram-aubrey
  bertramAubreyJames: {
    character: 'james-potter',
    type: {
      en: 'Boy who puts a hex on him',
      it: 'Ragazzo che gli lancia una fattura',
    },
    summary: {
      en: 'James and Sirius use a forbidden hex on Bertram, and his head swells to twice its size. They get a double detention.',
      it: 'James e Sirius lanciano a Bertram una fattura proibita, e la testa gli diventa grande il doppio. Ricevono una doppia punizione.',
    },
  },
  bertramAubreySirius: {
    character: 'sirius-black',
    type: {
      en: 'Boy who puts a hex on him',
      it: 'Ragazzo che gli lancia una fattura',
    },
    summary: {
      en: 'Sirius helps James to play the trick on Bertram. Both names are on the old punishment card.',
      it: 'Sirius aiuta James a fare lo scherzo a Bertram. Sulla vecchia scheda di punizione ci sono i nomi di tutti e due.',
    },
  },
  bertramAubreyHarry: {
    character: 'harry-potter',
    type: { en: 'Boy who reads about him', it: 'Ragazzo che legge di lui' },
    summary: {
      en: 'Many years later Harry finds Bertram’s name in the school’s old files. His own father was one of the culprits.',
      it: 'Molti anni dopo Harry trova il nome di Bertram nei vecchi archivi della scuola. Uno dei colpevoli era suo padre.',
    },
  },
  bertramAubreySnape: {
    character: 'severus-snape',
    type: {
      en: 'Teacher who gives Harry the old cards',
      it: 'Insegnante che dà a Harry le vecchie schede',
    },
    summary: {
      en: 'Snape makes Harry copy out the old punishment cards in detention. Bertram’s story is on one of them.',
      it: 'In punizione Piton fa ricopiare a Harry le vecchie schede. Su una di queste c’è la storia di Bertram.',
    },
  },
} satisfies Record<string, Relationship>

export const princeHogwartsRelationships = {
  'gwenog-jones': [
    {
      ...NOT_SHOWN,
      chapter: 136,
      value: [links.gwenogJonesSlughorn, links.gwenogJonesHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.gwenogJonesSlughorn,
        links.gwenogJonesHermione,
        links.gwenogJonesRon,
      ],
    },
  ],
  'blaise-zabini': [
    {
      ...NOT_SHOWN,
      chapter: 7,
      value: [
        links.blaiseZabiniDraco,
        links.blaiseZabiniHat,
        links.blaiseZabiniHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.blaiseZabiniDracoTrain,
        links.blaiseZabiniLunch,
        links.blaiseZabiniGinny,
        links.blaiseZabiniFollowed,
        links.blaiseZabiniPansy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 143,
      film: 6,
      value: [
        links.blaiseZabiniDracoHint,
        links.blaiseZabiniSupper,
        links.blaiseZabiniHidden,
        links.blaiseZabiniPansyTrain,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 144,
      value: [
        links.blaiseZabiniDracoTrain,
        links.blaiseZabiniLunch,
        links.blaiseZabiniGinny,
        links.blaiseZabiniFollowed,
        links.blaiseZabiniPansy,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      value: [
        links.blaiseZabiniDracoDone,
        links.blaiseZabiniLunch,
        links.blaiseZabiniGinny,
        links.blaiseZabiniFollowed,
        links.blaiseZabiniPansy,
      ],
    },
  ],
  'marcus-belby': [
    {
      ...NOT_SHOWN,
      chapter: 139,
      value: [
        links.marcusBelbyLunch,
        links.marcusBelbyDamocles,
        links.marcusBelbyCormac,
        links.marcusBelbyHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 147,
      film: 6,
      value: [
        links.marcusBelbySupper,
        links.marcusBelbyHarryGuest,
        links.marcusBelbyNeville,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      value: [
        links.marcusBelbySupper,
        links.marcusBelbyDamocles,
        links.marcusBelbyCormac,
        links.marcusBelbyHarryGuest,
        links.marcusBelbyNeville,
      ],
    },
  ],
  'demelza-robins': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.demelzaRobinsHarry,
        links.demelzaRobinsGinny,
        links.demelzaRobinsKatie,
        links.demelzaRobinsSnape,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.demelzaRobinsRon,
        links.demelzaRobinsJimmy,
        links.demelzaRobinsHealed,
        links.demelzaRobinsGinny,
        links.demelzaRobinsDean,
      ],
    },
  ],
  'jimmy-peakes': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.jimmyPeakesHarry,
        links.jimmyPeakesRitchie,
        links.jimmyPeakesFred,
        links.jimmyPeakesSloper,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.jimmyPeakesDemelza,
        links.jimmyPeakesRon,
        links.jimmyPeakesRitchie,
        links.jimmyPeakesHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.jimmyPeakesCormac,
        links.jimmyPeakesRitchie,
        links.jimmyPeakesDemelza,
        links.jimmyPeakesRon,
        links.jimmyPeakesHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.jimmyPeakesCormac,
        links.jimmyPeakesCaught,
        links.jimmyPeakesRitchie,
        links.jimmyPeakesDemelza,
        links.jimmyPeakesRon,
      ],
    },
  ],
  'ritchie-coote': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.ritchieCooteHarry,
        links.ritchieCooteJimmy,
        links.ritchieCooteGeorge,
        links.ritchieCooteKirke,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [
        links.ritchieCooteCormac,
        links.ritchieCooteJimmy,
        links.ritchieCooteHarry,
        links.ritchieCooteGeorge,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.ritchieCooteCaught,
        links.ritchieCooteJimmy,
        links.ritchieCooteCormac,
        links.ritchieCooteGeorge,
      ],
    },
  ],
  'melinda-bobbin': [
    {
      ...NOT_SHOWN,
      chapter: 143,
      value: [
        links.melindaBobbinSlughorn,
        links.melindaBobbinHarry,
        links.melindaBobbinHermione,
        links.melindaBobbinCormac,
      ],
    },
  ],
  'leanne': [
    {
      ...NOT_SHOWN,
      chapter: 144,
      film: 6,
      value: [links.leanneKatie, links.leanneHarry, links.leanneHagrid],
    },
    {
      ...NOT_SHOWN,
      chapter: 145,
      value: [
        links.leanneKatie,
        links.leanneHarry,
        links.leanneHagrid,
        links.leanneMcGonagall,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 156,
      film: 6,
      value: [links.leanneKatieBack, links.leanneHarryAsks, links.leanneHagrid],
    },
    {
      ...NOT_SHOWN,
      chapter: 159,
      film: 6,
      value: [
        links.leanneKatieBack,
        links.leanneDraco,
        links.leanneHarryAsks,
        links.leanneHagrid,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 160,
      value: [
        links.leanneKatieBack,
        links.leanneDraco,
        links.leanneHarryAsks,
        links.leanneHagrid,
        links.leanneMcGonagall,
      ],
    },
  ],
  'vaisey': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [links.vaiseyUrquhart, links.vaiseyDraco, links.vaiseyHarry],
    },
  ],
  'urquhart': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.urquhartHarry,
        links.urquhartHarper,
        links.urquhartVaisey,
        links.urquhartMontague,
      ],
    },
  ],
  'harper': [
    {
      ...NOT_SHOWN,
      chapter: 146,
      value: [
        links.harperHarry,
        links.harperDraco,
        links.harperRon,
        links.harperGinny,
        links.harperUrquhart,
      ],
    },
  ],
  'eldred-worple': [
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.eldredWorpleHarry,
        links.eldredWorpleSanguini,
        links.eldredWorpleSlughorn,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 148,
      film: 6,
      value: [links.eldredWorpleHost, links.eldredWorpleGuest],
    },
    {
      ...NOT_SHOWN,
      chapter: 149,
      value: [
        links.eldredWorpleHarry,
        links.eldredWorpleSanguini,
        links.eldredWorpleSlughorn,
      ],
    },
  ],
  'sanguini': [
    {
      ...NOT_SHOWN,
      chapter: 147,
      value: [
        links.sanguiniWorple,
        links.sanguiniHarry,
        links.sanguiniSlughorn,
      ],
    },
  ],
  'fergus': [{ ...NOT_SHOWN, chapter: 149, value: [links.fergusSeamus] }],
  'galatea-merrythought': [
    {
      ...NOT_SHOWN,
      chapter: 149,
      film: 6,
      value: [
        links.galateaMerrythoughtTom,
        links.galateaMerrythoughtSlughorn,
        links.galateaMerrythoughtDippet,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 152,
      value: [
        links.galateaMerrythoughtTomPost,
        links.galateaMerrythoughtDumbledore,
        links.galateaMerrythoughtDippetPost,
        links.galateaMerrythoughtSlughorn,
      ],
    },
  ],
  'cadwallader': [
    {
      ...NOT_SHOWN,
      chapter: 151,
      value: [links.cadwalladerLuna, links.cadwalladerMcGonagall],
    },
  ],
  'montgomery-sisters': [
    {
      ...NOT_SHOWN,
      chapter: 154,
      value: [links.montgomerySistersGreyback, links.montgomerySistersHermione],
    },
  ],
  'bertram-aubrey': [
    {
      ...NOT_SHOWN,
      chapter: 156,
      value: [
        links.bertramAubreyJames,
        links.bertramAubreySirius,
        links.bertramAubreyHarry,
        links.bertramAubreySnape,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
