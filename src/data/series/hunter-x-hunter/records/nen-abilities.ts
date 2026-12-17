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
  nen: { 'emperor-time': 'specialist' },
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
    // staff, which stop Kanzai at the meeting, episode 138 / chapter 321.
    // Neither is named or called Nen there; the manga names both in Kakin,
    // Cross Game at chapter 343 and the staff at chapter 349.
    ability(['cross-game', 'Cross Game'], [138, 321, 'magenta'], {
      en: 'The user holds up a card to warn a colleague who is about to lash out, as a referee would.',
      it: 'Chi usa l’abilità mostra un cartellino per ammonire un collega che sta per aggredire qualcuno, come farebbe un arbitro.',
    }),
    ability(['priest-staff', 'Priest Staff'], [138, 321, 'magenta'], {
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
  ],
}
