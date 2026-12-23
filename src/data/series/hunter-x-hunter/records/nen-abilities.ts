import type { FiledAbilities } from '~/data/sagaArchive'
import type { Entity } from '~/data/types'

function ability(
  [id, name]: [string, string],
  [episode, chapter, tint]: [number, number, Entity['visual']['tint']],
  summary: Entity['summary'],
): Entity {
  return {
    id,
    kind: 'ability',
    name: { en: name, it: name },
    revealedAtEpisode: episode,
    revealedAtChapter: chapter,
    summary,
    visual: { art: id, tint },
  }
}

/** An ability the manga alone shows: Kakin's, at episode 148 (#2097). */
function mangaAbility(
  [id, name]: [string, string],
  [chapter, tint]: [number, Entity['visual']['tint']],
  summary: Entity['summary'],
): Entity {
  return {
    ...ability([id, name], [148, chapter, tint], summary),
    source: 'chapter',
  }
}

export const NEN_ABILITIES: FiledAbilities = {
  nen: {
    'emperor-time': 'specialist',
    'laplace-devil': 'specialist',
    'erigeron': 'enhancer',
    'bloody-mary': 'manipulator',
    'body-and-soul': 'emitter',
    'biohazard': 'conjurer',
    'fistful-of-weapons': 'conjurer',
    'sweet-home': 'emitter',
    'lsdf': 'conjurer',
    'moonlight-act': 'manipulator',
    'combo-master': 'specialist',
  },
  records: [
    ability(['battle-waltz', 'Battle Waltz'], [29, 49, 'violet'], {
      en: 'A cluster of aura-wrapped tops ricochets around the ring. Even the fighter who set them spinning cannot predict where they will strike.',
      it: 'Un gruppo di trottole avvolte dall’aura rimbalza sul ring. Nemmeno chi le ha lanciate sa dove colpiranno.',
    }),
    ability(['tornado-top', 'Tornado Top'], [30, 50, 'violet'], {
      en: 'The fighter spins on the tip of his peg leg. The turn keeps an attacker from closing in.',
      it: 'Il lottatore ruota sulla punta della gamba di legno. La rotazione impedisce all’avversario di avvicinarsi.',
    }),
    ability(['shotgun-blues', 'Shotgun Blues'], [34, 58, 'violet'], {
      en: 'Several spinning tops fly straight at the opponent in a single volley.',
      it: 'Più trottole partono insieme in una raffica diretta contro l’avversario.',
    }),
    ability(['tiger-bite-fist', 'Tiger Bite Fist'], [31, 53, 'violet'], {
      en: 'The fighter raises two clawed hands for a strike that closes like a pair of jaws.',
      it: 'Il lottatore alza le mani ad artiglio per un colpo che si chiude come un paio di mascelle.',
    }),
    ability(['aura-burst', 'Aura Burst'], [34, 59, 'violet'], {
      en: 'A blast of aura propels a wheelchair across the ring in a sudden dash.',
      it: 'Un getto d’aura spinge di colpo la sedia a rotelle attraverso il ring.',
    }),
    ability(['nen-stitches', 'Nen Stitches'], [32, 55, 'violet'], {
      en: 'Fine threads of aura draw the edges of a wound together.',
      it: 'Sottili fili d’aura accostano i lembi di una ferita.',
    }),
    ability(['bungee-gum', 'Bungee Gum'], [32, 54, 'violet'], {
      en: 'Playing cards scatter across the ring. A moment later, they fly across it again.',
      it: 'Le carte da gioco si spargono sul ring. Poco dopo lo attraversano di nuovo in volo.',
    }),
    ability(['texture-surprise', 'Texture Surprise'], [32, 54, 'violet'], {
      en: 'During the bout, the fighter covers his injured arm with a handkerchief.',
      it: 'Durante l’incontro, il lottatore copre il braccio ferito con un fazzoletto.',
    }),
    ability(
      ['eleven-black-children', 'Eleven Black Children'],
      [39, 67, 'ice'],
      {
        en: 'A group of black-clad figures moves together and opens fire.',
        it: 'Un gruppo di figure vestite di nero avanza e apre il fuoco.',
      },
    ),
    ability(['instant-lover', 'Instant Lover'], [39, 68, 'ice'], {
      en: 'A kiss puts the person who receives it under the user’s command.',
      it: 'Con un bacio chi usa l’abilità può dare ordini a chi lo riceve.',
    }),
    ability(['great-hiker', 'Great Hiker'], [40, 68, 'ice'], {
      en: 'What the user writes in verse can come true. A few lines set a chair on fire.',
      it: 'Ciò che il suo autore scrive in versi può avverarsi. Bastano poche righe per incendiare una sedia.',
    }),
    ability(['dowsing-chain', 'Dowsing Chain'], [40, 68, 'ice'], {
      en: 'A weighted chain swings like a pendulum in the user’s hand. Its movement helps him judge an answer.',
      it: 'Una catena con un peso oscilla come un pendolo. Dal suo movimento chi la regge può valutare una risposta.',
    }),
    ability(['lovely-ghostwriter', 'Lovely Ghostwriter'], [41, 71, 'ice'], {
      en: 'A pen moves across the page without its holder guiding it. It writes out fortunes.',
      it: 'La penna scorre sul foglio senza che chi la tiene la guidi. Sul foglio compaiono i responsi.',
    }),
    ability(['double-machine-gun', 'Double Machine Gun'], [43, 73, 'ice'], {
      en: 'The user fires a rapid volley of aura from the tips of his fingers.',
      it: 'Dalle punte delle dita parte una raffica di proiettili d’aura.',
    }),
    ability(['blinky', 'Blinky'], [43, 73, 'ice'], {
      en: 'A vacuum cleaner with a mouth takes in objects through its nozzle.',
      it: 'Un aspirapolvere con la bocca inghiotte gli oggetti che avvicina al tubo.',
    }),
    ability(['big-bang-impact', 'Big Bang Impact'], [44, 76, 'ice'], {
      en: 'The user gathers aura in one fist and strikes. The blow tears a crater into the ground.',
      it: 'Chi usa l’abilità concentra l’aura in un pugno. Il colpo apre un cratere nel terreno.',
    }),
    ability(['chain-jail', 'Chain Jail'], [44, 77, 'ice'], {
      en: 'A chain coils around its target and holds them in place.',
      it: 'Una catena si avvolge attorno al bersaglio e lo immobilizza.',
    }),
    ability(['fun-fun-cloth', 'Fun Fun Cloth'], [45, 77, 'ice'], {
      en: 'A cloth wraps around its target and shrinks the bundle to a size the user can carry.',
      it: 'Una stoffa avvolge il bersaglio e riduce il fagotto a una misura che si può portare a mano.',
    }),
    ability(['emperor-time', 'Emperor Time'], [47, 83, 'ice'], {
      en: 'When the user’s eyes turn scarlet, he can use every Nen category at full efficiency for the techniques he has learned.',
      it: 'Quando gli occhi diventano scarlatti, chi usa l’abilità può usare al massimo dell’efficienza ogni categoria Nen nelle tecniche che ha appreso.',
    }),
    ability(['holy-chain', 'Holy Chain'], [47, 84, 'ice'], {
      en: 'A chain tipped with a cross speeds up healing. The user lays it over a broken arm.',
      it: 'Una catena con una croce all’estremità accelera la guarigione. Chi la usa la posa su un braccio fratturato.',
    }),
    ability(['judgment-chain', 'Judgment Chain'], [47, 84, 'ice'], {
      en: 'A chain puts a blade around the target’s heart. If the target breaks the rule the user sets, the blade pierces it.',
      it: 'Una catena stringe una lama attorno al cuore del bersaglio. Se il bersaglio infrange la regola imposta, la lama lo trafigge.',
    }),
    ability(['skill-hunter', 'Skill Hunter'], [51, 97, 'ice'], {
      en: 'The user holds an open book while pale fish swim through the air in a closed room.',
      it: 'Chi usa l’abilità tiene in mano un libro aperto mentre pesci pallidi nuotano nell’aria di una stanza chiusa.',
    }),
    ability(['indoor-fish', 'Indoor Fish'], [51, 97, 'ice'], {
      en: 'Pale fish swim through the air inside a sealed room. They can feed on someone inside while the room stays closed.',
      it: 'Pesci pallidi nuotano nell’aria di una stanza chiusa. Finché la stanza resta chiusa, possono nutrirsi di chi si trova all’interno.',
    }),
    ability(['dragon-head', 'Dragon Head'], [52, 99, 'ice'], {
      en: 'Aura takes the shape of a dragon’s head, with a body that follows the user’s movements.',
      it: 'L’aura prende la forma della testa di un drago. Il corpo segue i movimenti di chi lo evoca.',
    }),
    ability(['dragon-lance', 'Dragon Lance'], [52, 99, 'ice'], {
      en: 'The aura dragon surges across the room after its target, following the user’s direction as it turns.',
      it: 'Il drago d’aura scatta attraverso la stanza all’inseguimento del bersaglio e cambia direzione sotto la guida di chi lo evoca.',
    }),
    ability(['black-voice', 'Black Voice'], [53, 98, 'ice'], {
      en: 'The user directs another person’s movements from a phone.',
      it: 'Dal telefono, chi usa l’abilità dirige i movimenti di un’altra persona.',
    }),
    ability(['gallery-fake', 'Gallery Fake'], [53, 100, 'ice'], {
      en: 'The user makes an exact copy of a porcelain vase.',
      it: 'Chi usa l’abilità produce una copia identica di un vaso di porcellana.',
    }),
    ability(['memory-bomb', 'Memory Bomb'], [56, 112, 'ice'], {
      en: 'A bullet fired from a revolver can carry a memory. The person it hits receives that memory.',
      it: 'Un proiettile sparato da una rivoltella può trasportare un ricordo. Chi viene colpito riceve quel ricordo.',
    }),
    // Greed Island (#2094): each opens where the story first shows it, and
    // none is typed by then. Rock's type is told one chapter after it opens,
    // Paper's after its first try fails.
    ability(['scissor-hands', 'Scissor Hands'], [63, 137, 'vermilion'], {
      en: 'The user cuts a lock of someone’s hair with his scissors and eats it. It tells him about that person’s body and strength.',
      it: 'Chi usa l’abilità taglia con le forbici una ciocca di capelli e la mangia. Così scopre il corpo e la forza della persona a cui appartiene.',
    }),
    ability(['little-flower', 'Little Flower'], [64, 142, 'vermilion'], {
      en: 'A hand closes on its target, and a blast bursts from the palm. A player who attacks from behind is caught by it in the face.',
      it: 'Una mano afferra il bersaglio e dal palmo parte un’esplosione. Un giocatore che attacca alle spalle ne viene colpito in pieno volto.',
    }),
    ability(['countdown-bomb', 'Countdown'], [64, 143, 'vermilion'], {
      en: 'Touching a target while saying a keyword plants a bomb on them. Once the user has explained the rules, the bombs appear on their bodies and their counters start to fall.',
      it: 'Toccando un bersaglio mentre pronuncia una parola chiave, chi usa l’abilità gli piazza addosso una bomba. Spiegate le regole, le bombe compaiono sui corpi e i loro contatori iniziano a scendere.',
    }),
    {
      ...ability(['rock', 'Rock'], [65, 145, 'vermilion'], {
        en: 'Aura gathers in a clenched fist during a short chant. The punch that follows shatters a boulder.',
        it: 'Durante una breve cantilena l’aura si raccoglie nel pugno chiuso. Il colpo che segue frantuma un masso.',
      }),
      name: { en: 'Rock', it: 'Sasso' },
      commonWord: true,
    },
    {
      ...ability(['paper', 'Paper'], [65, 145, 'vermilion'], {
        en: 'The same chant ends with an open palm meant to launch aura. On the first try, nothing comes out.',
        it: 'La stessa cantilena termina con il palmo aperto, che dovrebbe lanciare l’aura. Al primo tentativo non succede nulla.',
      }),
      name: { en: 'Paper', it: 'Carta' },
    },
    ability(['fourteen-devils', '14 Devils'], [69, 161, 'vermilion'], {
      en: 'Figures made of aura take the court as a dodgeball team. One of them acts as the referee.',
      it: 'Figure fatte di aura scendono in campo come squadra di palla avvelenata. Una di loro fa da arbitro.',
    }),
    // Chapter 178 alone: no synopsis of episode 73 shows it (#2154).
    {
      ...ability(['lightning-palm', 'Lightning Palm'], [73, 178, 'vermilion'], {
        en: 'Both palms strike the target and send an electric shock through the body. It does not knock an opponent out, but leaves them stunned for a few seconds.',
        it: 'I due palmi colpiscono il bersaglio e gli trasmettono una scossa elettrica in tutto il corpo. Non mette fuori combattimento l’avversario, ma lo lascia stordito per qualche secondo.',
      }),
      source: 'chapter',
    },
    ability(
      ['magical-esthetician', 'Magical Esthetician'],
      [72, 171, 'vermilion'],
      {
        en: 'A masseuse formed of aura, called Cookie, relieves fatigue with her massages and a lotion made of aura.',
        it: 'Una massaggiatrice fatta di aura, Cookie, allevia la fatica con i suoi massaggi e con una lozione fatta di aura.',
      },
    ),
    // Chimera Ant, chapters 186–222 (#2095): each opens where the story
    // first shows it, and none is typed by then. Hide and Seek, Deep Purple
    // and Doctor Blythe are named only in later chapters, so their
    // summaries tell what the first scene shows.
    {
      // The 2011 anime shows it in Kite's first scene, episode 76, which
      // adapts chapter 186; the manga waits until chapter 193.
      ...ability(['crazy-slots', 'Crazy Slots'], [76, 193, 'teal'], {
        en: 'A weapon made of aura appears in the user’s hands, with a clown’s face at one end. This time it is a gun.',
        it: 'Nelle mani di chi usa l’abilità compare un’arma fatta di aura, con la faccia di un clown a un’estremità. Questa volta è un’arma da fuoco.',
      }),
      unanchored: true,
    },
    ability(['red-arrow', 'Red Arrow'], [79, 190, 'teal'], {
      en: 'The user shoots an arrow made of aura from a sling of aura stretched between two fingers. It strikes an Ant in the head and kills it.',
      it: 'Chi usa l’abilità scocca una freccia fatta di aura da una fionda d’aura tesa fra due dita. La freccia colpisce una formichimera alla testa e la uccide.',
    }),
    ability(['orange-arrow', 'Orange Arrow'], [80, 190, 'teal'], {
      en: 'The fastest of the user’s arrows of aura. An Ant that can see aura catches it in flight.',
      it: 'La più veloce delle frecce d’aura di chi la scocca. Una formichimera che vede l’aura la afferra al volo.',
    }),
    ability(['thunderbolt', 'Thunderbolt'], [81, 191, 'teal'], {
      en: 'From a leap, the user brings a bolt of electricity down on his opponent. It leaves the opponent unable to move for a moment.',
      it: 'Dall’alto di un salto, chi usa l’abilità scarica un fulmine sull’avversario, che per un istante resta paralizzato.',
    }),
    {
      ...ability(['scissors', 'Scissors'], [82, 193, 'teal'], {
        en: 'A chant ends with two fingers held out, and aura forms a blade along them. The blade cuts an Ant in two.',
        it: 'Una cantilena termina con due dita tese, lungo le quali l’aura forma una lama. La lama taglia in due una formichimera.',
      }),
      name: { en: 'Scissors', it: 'Forbici' },
      commonWord: true,
    },
    ability(['silent-waltz', 'Silent Waltz'], [83, 196, 'teal'], {
      en: 'The user swings a huge scythe made of aura in a full circle. Everything around him is cut in two, Ants and trees alike.',
      it: 'Chi usa l’abilità fa compiere un giro completo a un’enorme falce fatta di aura. Tutto ciò che ha intorno viene tagliato in due, formichimere e alberi.',
    }),
    ability(['doctor-blythe', 'Doctor Blythe'], [86, 200, 'teal'], {
      en: 'An ominous aura with a face at its centre takes shape in front of the user, who means to repair a body with it.',
      it: 'Davanti a chi usa l’abilità prende forma un’aura minacciosa con un volto al centro. Chi la evoca intende riparare un corpo.',
    }),
    ability(['piano-massage', 'Piano Massage'], [86, 201, 'teal'], {
      en: 'Cookie, the masseuse made of aura, massages someone asleep. Half an hour of it gives eight hours’ rest.',
      it: 'Cookie, la massaggiatrice fatta di aura, massaggia chi dorme. Mezz’ora di massaggio dà il riposo di otto ore.',
    }),
    ability(['hide-and-seek', 'Hide and Seek'], [86, 202, 'teal'], {
      en: 'The user opens a portal in the ground and pulls a large wrapped object out of it.',
      it: 'Chi usa l’abilità apre un portale nel terreno e ne estrae un grosso oggetto avvolto in un telo.',
    }),
    ability(['deep-purple', 'Deep Purple'], [86, 202, 'teal'], {
      en: 'Smoke blown from a huge pipe takes the shape of dozens of rabbits, which set off towards the enemy.',
      it: 'Il fumo soffiato da un’enorme pipa prende la forma di decine di conigli, che partono verso il nemico.',
    }),
    ability(['hakoware', 'Hakoware'], [90, 210, 'teal'], {
      en: 'After a punch, a small winged creature clings to the target, with a number on its forehead that keeps rising. The punch does no harm: it lends the target aura, with interest every ten seconds.',
      it: 'Dopo un pugno, al bersaglio si aggrappa una piccola creatura alata con sulla fronte un numero che continua a salire. Il colpo non fa male: presta aura al bersaglio, con un interesse ogni dieci secondi.',
    }),
    ability(['hotel-rafflesia', 'Hotel Rafflesia'], [90, 212, 'teal'], {
      en: 'After a blow from the user, part of the target’s face is gone, as if swallowed by a dark hole.',
      it: 'Dopo un colpo di chi usa l’abilità, una parte del volto del bersaglio sparisce, come inghiottita da un buco scuro.',
    }),
    // Chimera Ant, chapters 223–260 (#2146): each opens where the story
    // first shows it, and none is typed by then. Living Dead Dolls is named
    // only in chapter 269, so its summary tells what the first scene shows.
    ability(['queen-shot', 'Queen Shot'], [96, 224, 'teal'], {
      en: 'A sting in the neck injects Chimera Ant genes into a captured human. He turns into a hybrid at once and swears loyalty to the user.',
      it: 'Una puntura al collo inietta i geni delle formichimere in un umano catturato. Lui si trasforma subito in un ibrido e giura fedeltà a chi usa l’abilità.',
    }),
    ability(
      ['battle-cantabile-prologue', 'Battle Cantabile: Prologue'],
      [96, 225, 'teal'],
      {
        en: 'The user dances, and music sounds from the holes pierced through his body. The melody turns into strength, and he strikes with a spear he conjures.',
        it: 'Chi usa l’abilità danza, e dai fori che gli attraversano il corpo esce musica. La melodia diventa forza, e lui colpisce con una lancia che evoca.',
      },
    ),
    ability(['ripper-cyclotron', 'Ripper Cyclotron'], [96, 226, 'teal'], {
      en: 'The user winds his arm round and round, counting the turns. The more turns, the harder the punch: at fifteen, it kills an Ant.',
      it: 'Chi usa l’abilità fa ruotare il braccio contando i giri. Più giri, più forte il pugno: a quindici uccide una formichimera.',
    }),
    ability(
      ['dance-of-the-serpents-bite', 'Dance of the Serpent’s Bite'],
      [96, 226, 'teal'],
      {
        en: 'A paper fan whips up a wind that carries confetti onto the opponent. Moved by the user’s aura, the paper cuts the opponent apart.',
        it: 'Un ventaglio di carta solleva un vento che porta coriandoli addosso all’avversario. Mossi dall’aura di chi usa l’abilità, i pezzi di carta lo fanno a pezzi.',
      },
    ),
    ability(['autopilot', 'Autopilot'], [96, 227, 'teal'], {
      en: 'The user stabs one of his own antennas into himself and switches it to autopilot from his phone. Bursting with aura, he does not remember what he does, and afterwards his body aches for days.',
      it: 'Chi usa l’abilità si pianta addosso una delle sue antenne e la mette in pilota automatico dal cellulare. Pieno di aura, non ricorda ciò che fa, e dopo il corpo gli fa male per giorni.',
    }),
    ability(
      ['battle-cantabile-jupiter', 'Battle Cantabile: Jupiter'],
      [96, 227, 'teal'],
      {
        en: 'Another piece of the same dance calls up a huge boulder that looks like the planet Jupiter. It chases the opponent, crushes them and leaves a crater.',
        it: 'Un altro brano della stessa danza evoca un enorme macigno simile al pianeta Giove, che insegue l’avversario, lo schiaccia e lascia un cratere.',
      },
    ),
    ability(['love-shower', 'Love Shower'], [97, 227, 'teal'], {
      en: 'From the ceiling, the user casts a net of silk that closes on the target from every side.',
      it: 'Dal soffitto, chi usa l’abilità lancia una rete di seta che si chiude sul bersaglio da ogni lato.',
    }),
    ability(['pain-packer', 'Pain Packer'], [97, 229, 'teal'], {
      en: 'Once he is hurt, the user’s aura surges and a suit covers him from head to toe. The pain he has taken is paid back as heat.',
      it: 'Quando viene ferito, l’aura di chi usa l’abilità cresce e una tuta lo copre dalla testa ai piedi. Il dolore subito viene restituito sotto forma di calore.',
    }),
    ability(['rising-sun', 'Rising Sun'], [97, 229, 'teal'], {
      en: 'A ball like a small sun rises over the opponent and slowly burns them to death. The more the user has been hurt, the hotter it burns.',
      it: 'Una palla simile a un piccolo sole si alza sopra l’avversario e lo brucia lentamente a morte. Più chi usa l’abilità è stato ferito, più brucia.',
    }),
    ability(['fleadom', 'Fleadom'], [100, 236, 'teal'], {
      en: 'From far away on a high cliff, a large rifle fires fleas shaped like bullets.',
      it: 'Da lontano, in cima a un’alta scogliera, un grosso fucile spara pulci a forma di proiettile.',
    }),
    ability(
      ['satellite-dragonflies', 'Satellite Dragonflies'],
      [100, 237, 'teal'],
      {
        en: 'Dragonflies fly out over the area the user watches from high above.',
        it: 'Delle libellule volano sulla zona che chi usa l’abilità sorveglia dall’alto.',
      },
    ),
    ability(['super-eye', 'Super Eye'], [100, 237, 'teal'], {
      en: 'The user sees through the eyes of his dragonflies, from many points of view at once, and gives the target’s position as coordinates on a grid.',
      it: 'Chi usa l’abilità vede attraverso gli occhi delle sue libellule, da molti punti di vista insieme, e indica la posizione del bersaglio con le coordinate di una griglia.',
    }),
    ability(['living-dead-dolls', 'Living Dead Dolls'], [101, 238, 'teal'], {
      en: 'The user hides inside a human body and moves it as if it were his own. When the body is struck down, he comes out of it.',
      it: 'Chi usa l’abilità si nasconde dentro un corpo umano e lo muove come se fosse il suo. Quando il corpo viene colpito a morte, ne esce.',
    }),
    ability(['perfect-plan', 'Perfect Plan'], [102, 242, 'teal'], {
      en: 'While the user holds his breath, nobody notices him, not even someone touching him.',
      it: 'Finché chi usa l’abilità trattiene il respiro, nessuno si accorge di lui, nemmeno chi lo sta toccando.',
    }),
    ability(['gods-accomplice', 'God’s Accomplice'], [102, 243, 'teal'], {
      en: 'While the user holds his breath, whoever he touches goes unnoticed too.',
      it: 'Finché chi usa l’abilità trattiene il respiro, anche chi lui tocca passa inosservato.',
    }),
    ability(['rental-pod', 'Rental Pod'], [104, 248, 'teal'], {
      en: 'A small device with a display holds the names of those whose abilities the user may borrow. Through it, he borrows one and uses it as his own for a while.',
      it: 'Un piccolo dispositivo con un display contiene i nomi di chi può prestare un’abilità a chi lo usa. Tramite il dispositivo, lui ne prende in prestito una e la usa come propria per un po’.',
    }),
    ability(['scream', 'Scream'], [106, 251, 'teal'], {
      en: 'The user puts his hands together and opens a portal between them. It closes round an Ant’s head and cuts it off.',
      it: 'Chi usa l’abilità congiunge le mani e apre un portale fra di esse. Il portale si chiude attorno alla testa di una formichimera e la stacca.',
    }),
    ability(['inamura', 'Inamura'], [107, 253, 'teal'], {
      en: 'On rainy days only: a small harpoon and a surfboard appear in the user’s hands, and a flood of water bursts in for him to ride.',
      it: 'Solo nei giorni di pioggia: nelle mani di chi usa l’abilità compaiono un piccolo arpione e una tavola da surf, e irrompe un’ondata d’acqua da cavalcare.',
    }),
    ability(['tornave', 'Tornave'], [107, 253, 'teal'], {
      en: 'The water turns into a whirlpool whose current holds the opponent and spins them round.',
      it: 'L’acqua forma un vortice la cui corrente trattiene l’avversario e lo fa girare su sé stesso.',
    }),
    ability(['big-wall', 'Big Wall'], [107, 254, 'teal'], {
      en: 'The water under the user swells into a giant wave that crashes down on the opponent and holds them under.',
      it: 'L’acqua sotto chi usa l’abilità si gonfia in un’onda gigantesca che si abbatte sull’avversario e lo tiene sott’acqua.',
    }),
    // Chimera Ant, chapters 261–318 (#2147): each opens where the story
    // first shows it, and none is typed by then. Godspeed is the name of
    // Whirlwind and Speed of Lightning together; the bodhisattva's hands are
    // its named strikes, as Rock and Paper are the chant's.
    ability(['dragon-dive', 'Dragon Dive'], [111, 263, 'teal'], {
      en: 'A huge dragon of aura diving on its target breaks apart into many smaller dragons, which rain down on everything below.',
      it: 'Un enorme drago d’aura in picchiata sul bersaglio si spezza in tanti draghi più piccoli, che piovono su tutto ciò che sta sotto.',
    }),
    ability(['terpsichora', 'Terpsichora'], [111, 264, 'teal'], {
      en: 'The user leaps at an enemy in the sky. From activation to attack, the ability takes a tenth of a second.',
      it: 'Chi usa l’abilità balza verso un nemico in cielo. Dall’attivazione all’attacco passa un decimo di secondo.',
    }),
    ability(
      ['hundred-type-guanyin-bodhisattva', '100-Type Guanyin Bodhisattva'],
      [111, 264, 'teal'],
      {
        en: 'The user brings his hands together as if in prayer. In less than a tenth of a second, a giant palm strikes out of an opening in the air and sends the opponent flying.',
        it: 'Chi usa l’abilità congiunge le mani come in preghiera. In meno di un decimo di secondo, un palmo gigantesco colpisce da un varco nell’aria e scaglia lontano l’avversario.',
      },
    ),
    ability(['smoky-jail', 'Smoky Jail'], [113, 270, 'teal'], {
      en: 'A wall of smoke closes round the user and his opponent. The opponent cannot fly out through it.',
      it: 'Un muro di fumo si chiude attorno a chi usa l’abilità e al suo avversario, che non riesce a uscirne in volo.',
    }),
    ability(['spiritual-message', 'Spiritual Message'], [113, 270, 'teal'], {
      en: 'Shut inside a wall of smoke, the user lands in front of his opponent and turns this ability on him.',
      it: 'Chiuso dentro un muro di fumo, chi usa l’abilità atterra davanti al suo avversario e la rivolge contro di lui.',
    }),
    ability(['missileman', 'Missileman'], [115, 276, 'teal'], {
      en: 'A launcher loaded with missiles appears on the user’s back. He uses it to find people and get information out of them.',
      it: 'Sulla schiena di chi usa l’abilità compare un lanciamissili carico. Gli serve a trovare le persone e a strappare loro informazioni.',
    }),
    ability(['whirlwind', 'Whirlwind'], [119, 281, 'teal'], {
      en: 'One of the two functions of Godspeed: electricity in the user’s aura moves his body by itself, in answer to what an opponent does, faster than he could think.',
      it: 'Una delle due funzioni di Godspeed: l’elettricità dell’aura muove da sola il corpo di chi la usa, in risposta alle mosse dell’avversario, più in fretta di quanto potrebbe pensare.',
    }),
    ability(['speed-of-lightning', 'Speed of Lightning'], [119, 281, 'teal'], {
      en: 'The other function of Godspeed: his whole body charged with electricity, the user moves faster than his limits allow. The charge runs out quickly.',
      it: 'L’altra funzione di Godspeed: con tutto il corpo carico di elettricità, chi la usa si muove più veloce di quanto i suoi limiti consentano. La carica si esaurisce presto.',
    }),
    ability(['beelzebub', 'Beelzebub'], [120, 284, 'teal'], {
      en: 'The user leaps into the air and breaks into hundreds of small copies of himself. When they are struck apart, the pieces come back together.',
      it: 'Chi usa l’abilità salta in aria e si scompone in centinaia di piccole copie di sé stesso. Quando vengono colpite, i pezzi si ricompongono.',
    }),
    ability(['first-hand', 'First Hand'], [122, 288, 'teal'], {
      en: 'After the user’s hands meet in prayer, he makes a chopping motion, and the bodhisattva strikes the opponent with the edge of a giant hand.',
      it: 'Dopo aver congiunto le mani in preghiera, chi usa l’abilità fa il gesto di un taglio, e il bodhisattva colpisce l’avversario con il taglio di una mano gigantesca.',
    }),
    ability(['third-hand', 'Third Hand'], [122, 290, 'teal'], {
      en: 'The user claps, and two of the bodhisattva’s giant hands close on the opponent from either side.',
      it: 'Chi usa l’abilità batte le mani, e due mani gigantesche del bodhisattva si chiudono sull’avversario dai due lati.',
    }),
    ability(['ninety-ninth-hand', 'Ninety-Ninth Hand'], [125, 291, 'teal'], {
      en: 'Holding his hands in a sign, the user has the bodhisattva strike with all its hands at once, again and again. The blows sink the ground under the opponent.',
      it: 'Tenendo le mani in un segno, chi usa l’abilità fa colpire il bodhisattva con tutte le sue mani insieme, ancora e ancora. I colpi sprofondano il terreno sotto l’avversario.',
    }),
    ability(['black-widow', 'Black Widow'], [124, 293, 'teal'], {
      en: 'The user’s hair grows and covers her whole body, taking the shape of a dress and a wide-brimmed hat. Wrapped in it, she charges and lands blow after blow.',
      it: 'I capelli di chi usa l’abilità crescono e le coprono tutto il corpo, prendendo la forma di un abito e di un cappello a tesa larga. Avvolta da essi, carica e colpisce senza sosta.',
    }),
    ability(['zero-hand', 'Zero Hand'], [126, 297, 'teal'], {
      en: 'The bodhisattva appears behind the opponent and holds him gently between two of its hands. Then all of the user’s aura bursts out of it in one enormous blast.',
      it: 'Il bodhisattva compare alle spalle dell’avversario e lo stringe con delicatezza fra due mani. Poi tutta l’aura di chi usa l’abilità esplode in un’unica, enorme vampata.',
    }),
    ability(['wink-blue', 'Wink Blue'], [128, 301, 'teal'], {
      en: 'The user can watch anyone she has seen with her own eye, wherever they are. It shows her an enemy coming before he arrives.',
      it: 'Chi usa l’abilità può osservare chiunque abbia visto con il proprio occhio, ovunque si trovi. Così vede arrivare un nemico prima che giunga.',
    }),
    // Election (#2096): both open where the story first shows them (#924),
    // and neither is typed by then. Needle People is named there too; Rider's
    // High is named at episode 143 / chapter 329.
    ability(['needle-people', 'Needle People'], [142, 328, 'magenta'], {
      en: 'Needles charged with aura turn ordinary people into soldiers. Each person struck obeys the user’s orders until they die.',
      it: 'Aghi carichi di aura trasformano persone comuni in soldati. Chi viene colpito obbedisce agli ordini di chi usa l’abilità fino alla morte.',
    }),
    ability(['riders-high', 'Rider’s High'], [142, 328, 'magenta'], {
      en: 'The user turns into a motorbike. The riders fuel it with their own aura.',
      it: 'Chi usa l’abilità si trasforma in una motocicletta. Chi la guida la alimenta con la propria aura.',
    }),
    // Shown in the Election (#2097): Mizaistom's warning card and Saiyu's
    // staff, which stop Kanzai at the meeting, chapter 321: episode 138 for
    // the card, 139 for the staff, since the Episode 138 page does not show
    // it and the wiki files its only screenshot under 139 (#2162). Neither
    // is named or called Nen there; the manga names both in Kakin,
    // Cross Game at chapter 343 and the staff at chapter 349.
    ability(['cross-game', 'Cross Game'], [138, 321, 'magenta'], {
      en: 'The user holds up a card to warn a colleague who is about to lash out, as a referee would.',
      it: 'Chi usa l’abilità mostra un cartellino per ammonire un collega che sta per aggredire qualcuno, come farebbe un arbitro.',
    }),
    ability(['priest-staff', 'Priest Staff'], [139, 321, 'magenta'], {
      en: 'A long staff in the user’s hands stops a colleague who is about to attack.',
      it: 'Un lungo bastone nelle mani di chi usa l’abilità ferma un collega che sta per aggredire qualcuno.',
    }),
    // Kakin, chapters 340–370 (#2097): manga-only, each where the story
    // first shows it, and none filed with a type. Bill calls Little Eye
    // Emitter work that involves Manipulation, which names no one type;
    // the others are not typed by then. Little Eye opens where
    // Kurapika takes it from Sayird and Stealth Dolphin names it, chapter
    // 361; Oito first uses it at 367.
    mangaAbility(['the-sun-and-moon', 'The Sun and Moon'], [351, 'blue'], {
      en: 'A sun on the back of one hand and a moon on the other mark whatever the user touches. When a sun and a moon meet, they explode.',
      it: 'Un sole sul dorso di una mano e una luna sull’altra marchiano ciò che chi usa l’abilità tocca. Quando un sole e una luna si incontrano, esplodono.',
    }),
    mangaAbility(['double-face', 'Double Face'], [351, 'blue'], {
      en: 'A bookmark keeps one ability of the user’s book in use even with the book closed, so both hands stay free.',
      it: 'Un segnalibro tiene attiva un’abilità del libro di chi la usa anche a libro chiuso, così entrambe le mani restano libere.',
    }),
    mangaAbility(['order-stamp', 'Order Stamp'], [352, 'blue'], {
      en: 'A stamp on the forehead of a puppet, such as a copy of a person, makes it carry out a simple spoken order.',
      it: 'Un timbro sulla fronte di un fantoccio, come la copia di una persona, gli fa eseguire un semplice ordine dato a voce.',
    }),
    mangaAbility(['convert-hands', 'Convert Hands'], [352, 'blue'], {
      en: 'A mark on each palm: one hand gives whoever it touches the user’s looks, the other gives the user theirs. Touched with both, the two swap.',
      it: 'Un segno su ciascun palmo: una mano dà a chi tocca l’aspetto di chi usa l’abilità, l’altra dà a chi la usa l’aspetto dell’altro. Con entrambe, i due si scambiano.',
    }),
    mangaAbility(['steal-chain', 'Steal Chain'], [361, 'blue'], {
      en: 'A chain that ends in a syringe pierces the target, drains their aura and takes one of their abilities.',
      it: 'Una catena che termina con una siringa trafigge il bersaglio, ne prosciuga l’aura e gli sottrae una delle sue abilità.',
    }),
    mangaAbility(['stealth-dolphin', 'Stealth Dolphin'], [361, 'blue'], {
      en: 'A small dolphin of aura holds an ability taken from someone else. It names the ability and explains how it works.',
      it: 'Un piccolo delfino d’aura custodisce un’abilità sottratta a qualcun altro. Ne dice il nome e spiega come funziona.',
    }),
    mangaAbility(['secret-window', 'Secret Window'], [366, 'blue'], {
      en: 'A small owl of aura perched on the user’s shoulder overhears a conversation through a closed door.',
      it: 'Una piccola civetta d’aura appollaiata sulla spalla di chi usa l’abilità ascolta una conversazione attraverso una porta chiusa.',
    }),
    mangaAbility(['little-eye', 'Little Eye'], [361, 'blue'], {
      en: 'A ball of aura catches a small creature, such as an insect. The user then steers it and sees and hears what it does.',
      it: 'Una sfera d’aura cattura una piccola creatura, come un insetto. Chi usa l’abilità la guida e vede e sente ciò che vede e sente lei.',
    }),
    // Kakin, chapters 371–383 (#2162): manga-only, each where the story
    // first shows it, and none filed with a type, since the story tells
    // none by 383. The Touch is shown at 368 (named 372), Magical Worm at
    // 374 (named 383), Stand by Me at 381 (named 414) and Grimmel the
    // Dissonance at 382 (named 403), so their summaries tell what the first
    // scene shows. Predator is described at 374 and first shown at 381.
    // Magical Worm and Without You are Guardian Spirit Beasts' abilities,
    // filed on the twin each beast belongs to.
    mangaAbility(['the-touch', 'The Touch'], [368, 'blue'], {
      en: 'A bodyguard smothers the Twelfth Prince in her bedroom while her guards are outside the door.',
      it: 'Una guardia del corpo soffoca il dodicesimo principe nella sua camera, mentre le sue guardie sono fuori dalla porta.',
    }),
    mangaAbility(['hanzo-skill-4', 'Hanzo Skill 4'], [372, 'blue'], {
      en: 'The user sends out a double of himself that floats and passes through walls while his body sleeps. Touching the body ends it.',
      it: 'Chi usa l’abilità manda fuori un proprio doppio, che fluttua e attraversa i muri mentre il corpo dorme. Basta toccare il corpo per farlo svanire.',
    }),
    mangaAbility(['benjamin-baton', 'Benjamin Baton'], [373, 'blue'], {
      en: 'When a sworn soldier of the user’s private army dies, his ability passes to the user. It shows as a star on the user’s right palm.',
      it: 'Quando muore un soldato che ha giurato fedeltà all’esercito privato di chi usa l’abilità, la sua abilità passa a lui. Appare come una stella sul palmo della mano destra.',
    }),
    mangaAbility(['cats-name', 'Cat’s Name'], [373, 'blue'], {
      en: 'Once the user is killed, a huge cat appears behind the killer and crushes the life out of him. A drop from its tail brings the user back.',
      it: 'Quando chi usa l’abilità viene ucciso, un gatto enorme compare alle spalle dell’assassino e gli spreme via la vita. Una goccia dalla sua coda riporta in vita chi usa l’abilità.',
    }),
    mangaAbility(['air-blow', 'Air Blow'], [373, 'blue'], {
      en: 'An ability readied in the left palm, meant to break a guard that stops bullets. Little more is known of it.',
      it: 'Un’abilità preparata nel palmo sinistro, pensata per spezzare una difesa che ferma i proiettili. Di più non si sa.',
    }),
    mangaAbility(['magical-worm', 'Magical Worm'], [374, 'blue'], {
      en: 'A small door like the one of a playground tunnel appears in the wall. Crawling through it takes the user to another room.',
      it: 'Sul muro compare una porticina come quella di un tunnel da parco giochi. Strisciandoci dentro, chi la usa arriva in un’altra stanza.',
    }),
    mangaAbility(['contagion', 'Contagion'], [378, 'blue'], {
      en: 'The user kisses each of her followers to share her ability with them. Every killing raises a follower’s level and aura.',
      it: 'Chi usa l’abilità bacia uno a uno i suoi seguaci per condividerla con loro. Ogni uccisione fa salire il livello e l’aura di un seguace.',
    }),
    mangaAbility(['predator', 'Predator'], [381, 'blue'], {
      en: 'The user studies another ability unaided until a creature that preys on it grows inside him. Breathed out, it swallows a Guardian Spirit Beast.',
      it: 'Chi usa l’abilità studia da solo un’altra abilità, finché dentro di lui cresce una creatura che se ne nutre. Una volta esalata, inghiotte una bestia guardiana.',
    }),
    mangaAbility(['stand-by-me', 'Stand by Me'], [381, 'blue'], {
      en: 'A tiny orb with four wings and a needle clings to its target. Only Nen users hear it buzz.',
      it: 'Una minuscola sfera con quattro ali e un ago si attacca al bersaglio. Solo chi usa il Nen la sente ronzare.',
    }),
    mangaAbility(['culdcept', 'Culdcept'], [382, 'blue'], {
      en: 'The user frames a rectangle between his fingers, and a card of aura forms there, darker with each step. It is meant to take another user’s ability.',
      it: 'Chi usa l’abilità incornicia un rettangolo fra le dita, e lì si forma una carta d’aura che si scurisce a ogni passaggio. Serve a prendere l’abilità di un altro.',
    }),
    mangaAbility(
      ['grimmel-the-dissonance', 'Grimmel the Dissonance'],
      [382, 'blue'],
      {
        en: 'The user’s aura forms a bow, and his followers’ aura an arrow that pierces every defence. The man it hits gets up obeying the user.',
        it: 'L’aura di chi usa l’abilità forma un arco, e quella dei suoi seguaci una freccia che trapassa ogni difesa. L’uomo colpito si rialza ai suoi ordini.',
      },
    ),
    mangaAbility(['without-you', 'Without You'], [383, 'blue'], {
      en: 'When one of two twins dies, a Guardian Spirit Beast takes her form and stays at her sister’s side.',
      it: 'Quando una di due gemelle muore, una bestia guardiana ne prende l’aspetto e resta accanto alla sorella.',
    }),
    // Kakin, chapters 384–420 (#2173).
    mangaAbility(['laplace-devil', 'Laplace Devil'], [385, 'blue'], {
      en: 'A guard sees her bullet strike the prince in the head. Moments later he stands beside her, unharmed.',
      it: 'Una guardia vede il suo proiettile colpire il principe alla testa. Poco dopo il principe è in piedi accanto a lei, illeso.',
    }),
    mangaAbility(['erigeron', 'Erigeron'], [388, 'blue'], {
      en: 'The user cups his hands around a glass of water. The water spills over the rim and a seed at the bottom sprouts.',
      it: 'Chi usa l’abilità avvicina le mani a un bicchiere d’acqua. L’acqua trabocca e un seme sul fondo germoglia.',
    }),
    mangaAbility(['bloody-mary', 'Bloody Mary'], [390, 'blue'], {
      en: 'The user controls his own blood. Once his opponent cuts him, he uses the blood to hold the man still.',
      it: 'Chi usa l’abilità controlla il proprio sangue. Quando l’avversario lo ferisce, usa il sangue per immobilizzarlo.',
    }),
    mangaAbility(['body-and-soul', 'Body and Soul'], [390, 'blue'], {
      en: 'The user asks a question and punches the person she wants an answer from. Only the two of them hear the reply.',
      it: 'Chi usa l’abilità fa una domanda e dà un pugno alla persona che interroga. Solo loro due sentono la risposta.',
    }),
    mangaAbility(['biohazard', 'Biohazard'], [390, 'blue'], {
      en: 'The user turns objects he touches into living creatures. Two soldiers find themselves holding snakes in place of their guns.',
      it: 'Chi usa l’abilità trasforma gli oggetti che tocca in esseri viventi. Due soldati si ritrovano in mano dei serpenti al posto delle pistole.',
    }),
    mangaAbility(['fistful-of-weapons', 'Fistful of Weapons'], [391, 'blue'], {
      en: 'The user turns his right hand into a weapon. A hammer takes its place at the end of his sleeve.',
      it: 'Chi usa l’abilità trasforma la mano destra in un’arma. Dalla manica spunta un martello.',
    }),
    mangaAbility(['la-vie-en-rose', 'La Vie en rose'], [392, 'blue'], {
      en: 'A dead undertaker still disposes of bodies for the Xi-Yu. She climbs onto a dead man’s back and makes him walk away.',
      it: 'Anche dopo la morte, una becchina continua a far sparire i cadaveri per gli Xi-Yu. Sale in groppa a un morto e lo fa allontanare a piedi.',
    }),
    mangaAbility(['sweet-home', 'Sweet Home'], [399, 'blue'], {
      en: 'The user takes on damage to whatever his right hand touches. His left hand can pass the damage and the weapon on to another object at the instant of impact.',
      it: 'Chi usa l’abilità subisce i danni di ciò che tocca con la destra. Se al momento del colpo tocca un altro oggetto con la sinistra, gli trasferisce sia il danno sia l’arma.',
    }),
    mangaAbility(['lsdf', 'LSDF'], [399, 'blue'], {
      en: 'Once the user tells intruders what law they have broken, puppets appear to carry out the sentence and throw them out.',
      it: 'Quando chi usa l’abilità comunica agli intrusi quale legge hanno violato, compaiono dei fantocci che eseguono la sentenza e li cacciano.',
    }),
    mangaAbility(['moonlight-act', 'Moonlight Act'], [401, 'blue'], {
      en: 'The user offers a contract written on a sheet of aura. Whoever signs it can earn a reward for keeping the terms or face a penalty for breaking them.',
      it: 'Chi usa l’abilità propone un contratto scritto su un foglio d’aura. Chi firma può ricevere un premio se rispetta i patti o subire una punizione se li viola.',
    }),
    mangaAbility(['metamorphosen', 'Metamorphosen'], [405, 'blue'], {
      en: 'A dancer takes the form of someone he has spoken to in person. How long he can keep it depends on how long he spent with that person.',
      it: 'Un ballerino assume le sembianze di una persona con cui ha parlato faccia a faccia. La durata della trasformazione dipende da quanto tempo ha passato con lei.',
    }),
    mangaAbility(['love-dial-6700', 'Love Dial 6700'], [406, 'blue'], {
      en: 'A phone appears as the user opens a book. He enters the traits he wants in a partner and calls the number on the screen to find a match.',
      it: 'Quando chi usa l’abilità apre un libro, compare un cellulare. Inserisce le caratteristiche della persona che cerca e chiama il numero sullo schermo per trovarla.',
    }),
    mangaAbility(['combo-master', 'Combo Master'], [415, 'blue'], {
      en: 'A laptop with a tree on its lid appears between the user’s hands. It helps him piece together how another person’s ability works.',
      it: 'Tra le mani di chi usa l’abilità compare un portatile con un albero sul coperchio. Gli serve a ricostruire il funzionamento dell’abilità di un’altra persona.',
    }),
  ],
}
