import type { Story, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

const DOORSTEP: Story = {
  title: { en: 'A baby on the doorstep', it: 'Un bambino davanti alla porta' },
  body: {
    en: 'Lord Voldemort has killed Harry’s parents. Dumbledore arrives at night in the street where [[petunia-dursley|Petunia]], Harry’s aunt, lives. A tabby cat is there before him, and it turns into [[minerva-mcgonagall|McGonagall]]. Then Hagrid lands on a flying motorbike, bringing Harry, who is asleep. They leave the baby outside the Dursleys’ door.',
    it: 'Lord Voldemort ha ucciso i genitori di Harry. Silente arriva di notte nella strada dove abita [[petunia-dursley|Petunia]], la zia di Harry. Un gatto soriano è già lì e si trasforma nella professoressa [[minerva-mcgonagall|McGranitt]]. Poi Hagrid atterra su una moto volante e porta Harry, che dorme. Lasciano il bambino davanti alla porta dei Dursley.',
  },
}

const SEEKER: Story = {
  title: {
    en: 'The new Gryffindor Seeker',
    it: 'Il nuovo Cercatore di Grifondoro',
  },
  body: {
    en: 'In the first flying lesson [[neville-longbottom|Neville]] gets hurt, and the teacher takes him away. [[draco-malfoy|Draco]] picks up Neville’s Remembrall and flies off with it. Harry, who has never used a broom, goes after him and catches the ball when Draco throws it. McGonagall sees him. Instead of punishing him, she takes him to Oliver Wood, the captain of the Quidditch team, and Harry becomes the Gryffindor Seeker.',
    it: 'Alla prima lezione di volo [[neville-longbottom|Neville]] si fa male e l’insegnante lo porta via. [[draco-malfoy|Draco]] raccoglie la Ricordella di Neville e vola via. Harry, che non è mai salito su una scopa, lo insegue e afferra la sfera quando Draco la lancia. La professoressa McGranitt lo vede. Invece di punirlo lo porta da Oliver Baston, il capitano della squadra di Quidditch, e Harry diventa il Cercatore di Grifondoro.',
  },
}

const MIRROR: Story = {
  title: { en: 'The Mirror of Erised', it: 'Lo Specchio delle Emarb' },
  body: {
    en: 'At Christmas Harry receives an Invisibility Cloak that belonged to his father. He uses it to walk around the school at night, and finds a mirror in which he sees his dead parents. He goes back to it, and Dumbledore finds him there. Dumbledore explains that the mirror shows what a person desires most, and that people have wasted their lives in front of it. He is having it moved, and asks Harry not to look for it.',
    it: 'A Natale Harry riceve un Mantello dell’Invisibilità che era di suo padre. Lo usa per girare di notte nella scuola e trova uno specchio in cui vede i genitori morti. Ci torna, e Silente lo trova lì. Silente spiega che lo specchio mostra ciò che una persona desidera di più, e che davanti a quello specchio c’è chi ha sprecato la vita. Lo farà spostare, e chiede a Harry di non cercarlo.',
  },
}

const TURBAN: Story = {
  title: { en: 'The face under the turban', it: 'Il volto sotto il turbante' },
  body: {
    en: 'Quirrell tells [[harry-potter|Harry]] that he serves Voldemort and wants the Philosopher’s Stone for him. He takes off his turban. Voldemort’s face is on the back of his head, and it demands the Stone. Harry refuses. Quirrell attacks him, but touching Harry burns him. Quirrell dies, and Voldemort leaves his body and escapes without the Stone.',
    it: 'Raptor rivela a [[harry-potter|Harry]] di servire Voldemort e di volere per lui la Pietra Filosofale. Si toglie il turbante. Sulla sua nuca c’è il volto di Voldemort, che pretende la Pietra. Harry rifiuta. Raptor lo aggredisce, ma toccare Harry lo ustiona. Raptor muore, e Voldemort abbandona il suo corpo e fugge senza la Pietra.',
  },
}

/**
 * The dated stories of Harry, the staff of the school, Voldemort, Ollivander
 * and Firenze in the first story. Each entry gives the chapter of book 1 and
 * the episode of the show that have told all of it, and `film: 1` only where
 * the first film tells every sentence too. `NOT_SHOWN` marks what the show has
 * not told, or tells in another way; `source: 'episode'` marks the show's own
 * telling. A story two owners share links neither of them.
 */
export const philosophersStoneChronicles = {
  'harry-potter': [
    { episode: 1, chapter: 1, film: 1, value: DOORSTEP },
    {
      episode: 1,
      chapter: 4,
      film: 1,
      value: {
        title: {
          en: 'The letter reaches Harry',
          it: 'La lettera arriva a Harry',
        },
        body: {
          en: 'Letters for Harry keep arriving, and the Dursleys take him to a hut on a rock to escape them. When he turns eleven, [[rubeus-hagrid|Hagrid]] breaks in and gives him his letter. Harry has a place at Hogwarts, because he is a wizard. It is Hagrid who tells him that [[lord-voldemort|Voldemort]] killed his parents and tried to kill him too.',
          it: 'Continuano ad arrivare lettere per Harry, e i Dursley lo portano in una capanna su uno scoglio per sfuggire a tutta quella posta. Quando Harry compie undici anni, [[rubeus-hagrid|Hagrid]] irrompe nella capanna e gli consegna la lettera. Harry è ammesso a Hogwarts, perché è un mago. È Hagrid a dirgli che [[lord-voldemort|Voldemort]] ha ucciso i suoi genitori e ha cercato di uccidere anche lui.',
        },
      },
    },
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: {
        title: { en: 'At home in Gryffindor', it: 'A casa tra i Grifondoro' },
        body: {
          en: 'The Sorting Hat puts Harry in Gryffindor, with [[ron-weasley|Ron]] and [[hermione-granger|Hermione]]. [[percy-weasley|Percy]] leads the students to their common room. At the entrance the Fat Lady tells Harry that his parents were in Gryffindor too. Ron says that the place will soon feel like home. Harry answers that it already does.',
          it: 'Il Cappello Parlante assegna Harry a Grifondoro, con [[ron-weasley|Ron]] e [[hermione-granger|Hermione]]. [[percy-weasley|Percy]] accompagna gli studenti alla sala comune. All’ingresso la Signora Grassa dice a Harry che anche i suoi genitori erano Grifondoro. Ron dice che presto si sentiranno a casa. Harry risponde che per lui è già così.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 7,
      film: 1,
      value: {
        title: { en: 'Not Slytherin', it: 'Non Serpeverde' },
        body: {
          en: 'The new students try on the Sorting Hat, which chooses a house for each of them. Harry knows that [[lord-voldemort|Voldemort]] was in Slytherin. The hat considers that house for him, and Harry begs it not to put him there. The hat puts him in Gryffindor, with [[ron-weasley|Ron]] and [[hermione-granger|Hermione]].',
          it: 'I nuovi studenti provano il Cappello Parlante, che sceglie la casa di ognuno. Harry sa che [[lord-voldemort|Voldemort]] era un Serpeverde. Il cappello pensa a quella casa anche per lui, e Harry lo supplica di non mandarlo lì. Il cappello lo assegna a Grifondoro, con [[ron-weasley|Ron]] e [[hermione-granger|Hermione]].',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 9, film: 1, value: SEEKER },
    { ...NOT_SHOWN, chapter: 12, film: 1, value: MIRROR },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: {
        title: {
          en: 'The Stone in Harry’s pocket',
          it: 'La Pietra nella tasca di Harry',
        },
        body: {
          en: 'Harry reaches the last room and finds [[quirrell|Quirrell]] there, in front of the Mirror of Erised. Quirrell makes him look into it, and the Philosopher’s Stone ends up in Harry’s pocket. Harry does not hand it over, and loses consciousness after the fight. He wakes up in the hospital wing. [[albus-dumbledore|Dumbledore]] tells him that the Stone has been destroyed. Harry’s mother died to save him, and her love protected him from Quirrell’s hands.',
          it: 'Harry arriva nell’ultima stanza e trova [[quirrell|Raptor]] davanti allo Specchio delle Emarb. Raptor lo obbliga a guardarci dentro, e la Pietra Filosofale finisce nella tasca di Harry. Harry non la consegna, e dopo lo scontro perde i sensi. Si risveglia in infermeria. [[albus-dumbledore|Silente]] gli dice che la Pietra è stata distrutta. La madre di Harry è morta per salvarlo, e il suo amore lo ha protetto dalle mani di Raptor.',
        },
      },
    },
  ],
  'albus-dumbledore': [
    { episode: 1, chapter: 1, film: 1, value: DOORSTEP },
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: {
        title: {
          en: 'The break-in at Gringotts',
          it: 'L’effrazione alla Gringott',
        },
        body: {
          en: 'Someone overpowers a goblin and breaks into Gringotts, into the same vault that [[rubeus-hagrid|Hagrid]] and [[harry-potter|Harry]] have just visited. Dumbledore investigates. He asks the goblins how the thief got in, and whether anyone on the staff was away that day. One junior employee was. He then examines the vault with a magnetic instrument, to find out who was there.',
          it: 'Qualcuno neutralizza un folletto e si introduce alla Gringott, nella stessa camera blindata dove [[rubeus-hagrid|Hagrid]] e [[harry-potter|Harry]] sono appena stati. Silente indaga. Chiede ai folletti come sia entrato il ladro e se quel giorno mancasse qualcuno del personale. Mancava una giovane impiegata. Poi esamina la camera blindata con uno strumento magnetico, per capire chi ci sia stato.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 7,
      film: 1,
      value: {
        title: {
          en: 'A corridor closed to everyone',
          it: 'Un corridoio vietato a tutti',
        },
        body: {
          en: 'On the first evening of the school year the students are all in the Great Hall, and [[harry-potter|Harry]] is among the new ones. Dumbledore speaks to them as headmaster. He tells them that this year the third-floor corridor is out of bounds. He warns them that anyone who goes there risks a very painful death.',
          it: 'La prima sera dell’anno scolastico gli studenti sono tutti nella Sala Grande, e tra i nuovi c’è [[harry-potter|Harry]]. Silente parla loro come preside. Annuncia che quest’anno il corridoio del terzo piano è vietato. Avverte che chi ci va rischia una morte molto dolorosa.',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 12, film: 1, value: MIRROR },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: {
        title: {
          en: 'The last points of the year',
          it: 'Gli ultimi punti dell’anno',
        },
        body: {
          en: 'At the end-of-year feast Slytherin is first in the race for the House Cup. Dumbledore says that recent events must count too. He gives fifty points each to [[ron-weasley|Ron]] and [[hermione-granger|Hermione]], and sixty to [[harry-potter|Harry]]. Gryffindor draws level with Slytherin. The last ten points go to [[neville-longbottom|Neville]], who stood up to his friends, and Gryffindor wins the cup.',
          it: 'Al banchetto di fine anno Serpeverde è in testa per la Coppa delle Case. Silente dice che bisogna contare anche gli ultimi avvenimenti. Assegna cinquanta punti a [[ron-weasley|Ron]], cinquanta a [[hermione-granger|Hermione]] e sessanta a [[harry-potter|Harry]]. Grifondoro raggiunge Serpeverde. Gli ultimi dieci punti vanno a [[neville-longbottom|Neville]], che ha affrontato i suoi amici, e Grifondoro vince la coppa.',
        },
      },
    },
  ],
  'minerva-mcgonagall': [
    {
      episode: 1,
      chapter: 1,
      source: 'episode',
      value: {
        title: {
          en: 'No time to celebrate',
          it: 'Nessuna voglia di festeggiare',
        },
        body: {
          en: 'McGonagall talks with [[albus-dumbledore|Dumbledore]] about the defeat of [[lord-voldemort|Voldemort]], who could not kill a one-year-old child. Dumbledore suggests that she should join the celebrations. She does not feel like it. She thinks that some of Voldemort’s followers are still at large, and that they would want revenge on [[harry-potter|Harry]].',
          it: 'La professoressa McGranitt parla con [[albus-dumbledore|Silente]] della sconfitta di [[lord-voldemort|Voldemort]], che non è riuscito a uccidere un bambino di un anno. Silente le suggerisce di unirsi ai festeggiamenti. Lei non se la sente. Pensa che alcuni seguaci di Voldemort siano ancora in libertà e che vogliano vendicarsi su [[harry-potter|Harry]].',
        },
      },
    },
    {
      episode: 1,
      chapter: 4,
      source: 'episode',
      value: {
        title: {
          en: 'A visit to two Muggle parents',
          it: 'Una visita a due genitori Babbani',
        },
        body: {
          en: 'Almost ten years after the night she left [[harry-potter|Harry]] with his relatives, McGonagall visits a couple of Muggles, people with no magic. She tells them that their daughter has been invited to Hogwarts, a school of witchcraft and wizardry. The two parents are reluctant to send her there.',
          it: 'Quasi dieci anni dopo la notte in cui ha lasciato [[harry-potter|Harry]] dai parenti, la professoressa McGranitt fa visita a una coppia di Babbani, cioè persone senza poteri magici. Annuncia che la loro figlia è invitata a Hogwarts, una scuola di magia e stregoneria. I due genitori esitano a mandarla.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 1,
      film: 1,
      value: {
        title: {
          en: 'McGonagall’s doubts about the Dursleys',
          it: 'I dubbi della McGranitt sui Dursley',
        },
        body: {
          en: 'McGonagall has spent a whole day watching the Dursleys in the shape of a cat. She does not like what she has seen. When [[albus-dumbledore|Dumbledore]] says that [[harry-potter|Harry]] will live with them, she objects that they are the wrong people for him. Dumbledore answers that they are the only family the baby has left.',
          it: 'La professoressa McGranitt ha passato un giorno intero a osservare i Dursley in forma di gatto. Quello che ha visto non le piace. Quando [[albus-dumbledore|Silente]] dice che [[harry-potter|Harry]] vivrà con loro, lei obietta che non sono le persone adatte. Silente risponde che sono l’unica famiglia rimasta al bambino.',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 9, film: 1, value: SEEKER },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: {
        title: { en: 'Fifty points each', it: 'Cinquanta punti a testa' },
        body: {
          en: '[[harry-potter|Harry]] and [[hermione-granger|Hermione]] are caught out of bed in the middle of the night. McGonagall is severe with them. She takes fifty points from Gryffindor for each of them, and gives them detention. [[draco-malfoy|Draco]], who was out of bed too, has to serve it with them. The detention is in the Forbidden Forest.',
          it: '[[harry-potter|Harry]] e [[hermione-granger|Hermione]] vengono sorpresi fuori dal letto in piena notte. La professoressa McGranitt è severa con loro. Toglie a Grifondoro cinquanta punti per ciascuno e li mette in punizione. Con loro ci sarà anche [[draco-malfoy|Draco]], fuori dal letto come loro. La punizione si svolge nella Foresta Proibita.',
        },
      },
    },
  ],
  'rubeus-hagrid': [
    { episode: 1, chapter: 1, film: 1, value: DOORSTEP },
    {
      episode: 1,
      chapter: 4,
      source: 'episode',
      value: {
        title: { en: 'A spell that goes astray', it: 'Un incantesimo deviato' },
        body: {
          en: 'Hagrid breaks down the door of the hut where the Dursleys are hiding with [[harry-potter|Harry]]. [[petunia-dursley|Petunia]] speaks with contempt of Harry’s parents, and then of [[albus-dumbledore|Dumbledore]]. Hagrid gets angry and casts a spell towards the Dursleys. It is deflected and hits [[dudley-dursley|Dudley]], who grows a pig’s tail. Hagrid and Harry leave by boat.',
          it: 'Hagrid butta giù la porta della capanna dove i Dursley si nascondono con [[harry-potter|Harry]]. [[petunia-dursley|Petunia]] parla con disprezzo dei genitori di Harry e poi di [[albus-dumbledore|Silente]]. Hagrid si arrabbia e lancia un incantesimo verso i Dursley. Il colpo viene deviato e raggiunge [[dudley-dursley|Dudley]], a cui spunta una coda di maiale. Hagrid e Harry se ne vanno in barca.',
        },
      },
    },
    {
      episode: 2,
      chapter: 5,
      value: {
        title: {
          en: 'The package in vault 713',
          it: 'Il pacchetto della camera blindata 713',
        },
        body: {
          en: 'Hagrid goes with [[harry-potter|Harry]] to buy what he needs for school. They start at Gringotts, the wizards’ bank, where Harry’s parents left him money. Hagrid has something else to do there. He goes to vault 713 and collects a package that is kept in it. Then Harry buys his robes and his wand.',
          it: 'Hagrid va con [[harry-potter|Harry]] a comprare il materiale per la scuola. Cominciano dalla Gringott, la banca dei maghi, dove i genitori di Harry gli hanno lasciato del denaro. Hagrid ha anche un’altra cosa da fare. Va alla camera blindata 713 e ritira un pacchetto custodito lì dentro. Poi Harry compra la divisa e la bacchetta.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 4,
      film: 1,
      value: {
        title: { en: 'The umbrella and the tail', it: 'L’ombrello e la coda' },
        body: {
          en: '[[vernon-dursley|Vernon]] meets Hagrid with a gun, and Hagrid bends it with his hands. Vernon says that [[harry-potter|Harry]] will not go to Hogwarts, and insults [[albus-dumbledore|Dumbledore]]. Hagrid points his umbrella at [[dudley-dursley|Dudley]], who grows a pig’s tail. Then he asks Harry not to talk about it, because he is not allowed to do magic.',
          it: '[[vernon-dursley|Vernon]] accoglie Hagrid con un fucile, e Hagrid lo piega con le mani. Vernon dice che [[harry-potter|Harry]] non andrà a Hogwarts, e insulta [[albus-dumbledore|Silente]]. Hagrid punta l’ombrello contro [[dudley-dursley|Dudley]], a cui spunta una coda di maiale. Poi chiede a Harry di non parlarne, perché non ha il permesso di fare magie.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: {
        title: { en: 'A name let slip', it: 'Un nome di troppo' },
        body: {
          en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] talk to Hagrid about the three-headed dog they have seen in the third-floor corridor. The dog is his, and it is called Fluffy. Hagrid does not want to say what it is guarding. By mistake he mentions Nicolas Flamel, a man who has to do with the secret.',
          it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] parlano a Hagrid del cane a tre teste che hanno visto nel corridoio del terzo piano. Il cane è suo e si chiama Fuffi. Hagrid non vuole dire a cosa faccia la guardia. Per sbaglio nomina Nicolas Flamel, un uomo legato a quel segreto.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 14,
      film: 1,
      value: {
        title: { en: 'A dragon in the hut', it: 'Un drago nella capanna' },
        body: {
          en: 'Hagrid is keeping a dragon’s egg in his hut. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are with him when it hatches. He calls the dragon Norbert. [[draco-malfoy|Draco]] finds out about it too. Hagrid cannot keep it at the school, and in the end Norbert is sent away to Romania.',
          it: 'Hagrid tiene un uovo di drago nella sua capanna. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] sono con lui quando si schiude. Lui chiama il drago Norberto. Anche [[draco-malfoy|Draco]] lo scopre. Hagrid non può tenerlo a scuola, e alla fine Norberto viene mandato in Romania.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      film: 1,
      value: {
        title: {
          en: 'What Hagrid told a stranger',
          it: 'Le confidenze a uno sconosciuto',
        },
        body: {
          en: 'Hagrid has talked about Fluffy, his three-headed dog, with a man he met in a pub. He told him that the dog falls asleep when it hears music. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] learn this from Hagrid himself. They understand that someone now knows how to get past Fluffy and reach the Philosopher’s Stone.',
          it: 'Hagrid ha parlato di Fuffi, il suo cane a tre teste, con un uomo incontrato in un pub. Ha raccontato che il cane si addormenta quando sente la musica. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] lo sanno da Hagrid stesso. Capiscono che ormai qualcuno sa come superare Fuffi e arrivare alla Pietra Filosofale.',
        },
      },
    },
  ],
  'lord-voldemort': [
    {
      episode: 1,
      chapter: 1,
      film: 1,
      value: {
        title: {
          en: 'The night Voldemort disappears',
          it: 'La notte in cui Voldemort scompare',
        },
        body: {
          en: 'Voldemort goes to the house where [[harry-potter|Harry]] lives with his parents, James and Lily Potter. He kills them both. Then he tries to kill Harry, who is still a baby, and fails. Harry is left with a scar on his forehead. Voldemort disappears that same night.',
          it: 'Voldemort va nella casa dove [[harry-potter|Harry]] vive con i genitori, James e Lily Potter. Li uccide entrambi. Poi cerca di uccidere anche Harry, che è ancora molto piccolo, e non ci riesce. A Harry resta una cicatrice sulla fronte. Voldemort scompare quella notte stessa.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: {
        title: { en: 'Voldemort is alive', it: 'Voldemort è vivo' },
        body: {
          en: 'A hooded figure in the Forbidden Forest is drinking the blood of a dead unicorn. [[harry-potter|Harry]] sees it during a detention, and learns that such blood keeps a dying person alive. He understands that Voldemort never died. He is weak, and he wants the Philosopher’s Stone to get his strength back.',
          it: 'Nella Foresta Proibita una figura incappucciata beve il sangue di un unicorno morto. [[harry-potter|Harry]] la vede durante una punizione, e viene a sapere che quel sangue tiene in vita chi sta per morire. Capisce che Voldemort non è mai morto. È debole, e vuole la Pietra Filosofale per recuperare le forze.',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 17, film: 1, value: TURBAN },
  ],
  'severus-snape': [
    {
      episode: 2,
      chapter: 7,
      film: 1,
      value: {
        title: {
          en: 'A look from the teachers’ table',
          it: 'Uno sguardo dal tavolo degli insegnanti',
        },
        body: {
          en: 'It is [[harry-potter|Harry]]’s first evening at Hogwarts, and he has just joined Gryffindor. During the feast Snape stares at him from the teachers’ table. When their eyes meet, the scar on Harry’s forehead starts to hurt. Harry asks who that teacher is, and is told that his name is Snape.',
          it: 'È la prima sera di [[harry-potter|Harry]] a Hogwarts, ed è appena entrato in Grifondoro. Durante il banchetto Piton lo fissa dal tavolo degli insegnanti. Quando i loro sguardi si incrociano, la cicatrice sulla fronte di Harry comincia a fare male. Harry chiede chi sia quell’insegnante, e scopre che si chiama Piton.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 8,
      value: {
        title: {
          en: 'The first Potions lesson',
          it: 'La prima lezione di Pozioni',
        },
        body: {
          en: 'In the first Potions lesson Snape calls [[harry-potter|Harry]] the school’s new celebrity. He asks him questions about ingredients, and Harry does not know the answers. Harry suggests asking [[hermione-granger|Hermione]], who does. Snape takes a point from Gryffindor for this. Harry is convinced that Snape hates him, but [[rubeus-hagrid|Hagrid]] tells him that there is no reason for it.',
          it: 'Alla prima lezione di Pozioni Piton chiama [[harry-potter|Harry]] la nuova celebrità della scuola. Gli fa domande sugli ingredienti, e Harry non sa rispondere. Harry suggerisce di chiedere a [[hermione-granger|Hermione]], che lo sa. Per questo Piton toglie un punto a Grifondoro. Harry è convinto che Piton lo odi, ma [[rubeus-hagrid|Hagrid]] gli dice che non ce n’è motivo.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 11,
      film: 1,
      value: {
        title: {
          en: 'Snape’s robes on fire',
          it: 'La veste di Piton in fiamme',
        },
        body: {
          en: 'In [[harry-potter|Harry]]’s first Quidditch match his broom goes out of control and tries to throw him off. [[hermione-granger|Hermione]] sees Snape staring at Harry and muttering. She thinks that he is cursing the broom, and sets fire to his robes. Harry regains control and catches the Snitch, and Gryffindor beats Slytherin, Snape’s house.',
          it: 'Nella prima partita di Quidditch di [[harry-potter|Harry]] la sua scopa impazzisce e cerca di disarcionarlo. [[hermione-granger|Hermione]] vede Piton che fissa Harry e mormora qualcosa. Pensa che stia stregando la scopa e gli dà fuoco alla veste. Harry riprende il controllo e cattura il Boccino, e Grifondoro batte Serpeverde, la casa di Piton.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 17,
      film: 1,
      value: {
        title: { en: 'The wrong suspect', it: 'Il sospettato sbagliato' },
        body: {
          en: '[[harry-potter|Harry]] is sure that Snape wants to steal the Philosopher’s Stone, but he finds [[quirrell|Quirrell]] in the last room. Quirrell says that he is the one who tried to kill Harry during the Quidditch match. Snape was protecting Harry that day. He suspected Quirrell and had tried to stop him.',
          it: '[[harry-potter|Harry]] è sicuro che Piton voglia rubare la Pietra Filosofale, ma nell’ultima stanza trova [[quirrell|Raptor]]. Raptor dice di essere stato lui a cercare di uccidere Harry durante la partita di Quidditch. Quel giorno Piton stava proteggendo Harry. Sospettava di Raptor e aveva cercato di fermarlo.',
        },
      },
    },
  ],
  'quirrell': [
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: {
        title: {
          en: 'A cough at the feast',
          it: 'Un colpo di tosse al banchetto',
        },
        body: {
          en: 'Quirrell first meets [[harry-potter|Harry]] in the streets of Diagon Alley, on the day Harry buys his school things. They see each other again at Hogwarts, at the feast that opens the year. While [[severus-snape|Snape]] is looking at Harry, Quirrell starts to cough and turns around. At that moment Harry’s scar begins to burn.',
          it: 'Raptor incontra [[harry-potter|Harry]] per la prima volta nelle strade di Diagon Alley, il giorno in cui Harry compra il materiale per la scuola. Si rivedono a Hogwarts, al banchetto di inizio anno. Mentre [[severus-snape|Piton]] guarda Harry, Raptor comincia a tossire e si volta. In quel momento la cicatrice di Harry inizia a bruciare.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 5,
      value: {
        title: {
          en: 'A nervous teacher in the pub',
          it: 'Un insegnante nervoso nel pub',
        },
        body: {
          en: '[[rubeus-hagrid|Hagrid]] takes [[harry-potter|Harry]] into the Leaky Cauldron, where many customers want to shake his hand. Hagrid introduces Quirrell, who will be one of his teachers at Hogwarts. Quirrell stammers as he says how pleased he is. He teaches Defence Against the Dark Arts, and says that he has come to buy a book about vampires.',
          it: '[[rubeus-hagrid|Hagrid]] porta [[harry-potter|Harry]] al Paiolo Magico, dove molti clienti vogliono stringergli la mano. Hagrid presenta Raptor, che sarà uno dei suoi insegnanti a Hogwarts. Raptor balbetta mentre dice quanto è contento di conoscerlo. Insegna Difesa contro le Arti Oscure, e dice di essere venuto a comprare un libro sui vampiri.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 10,
      film: 1,
      value: {
        title: {
          en: 'The alarm at the Hallowe’en feast',
          it: 'L’allarme al banchetto di Halloween',
        },
        body: {
          en: 'During the Hallowe’en feast Quirrell rushes into the Great Hall and says that there is a troll in the dungeons. [[albus-dumbledore|Dumbledore]] sends the students back to their common rooms and goes to look for it with the teachers. The troll is in the girls’ bathroom instead. [[harry-potter|Harry]] and [[ron-weasley|Ron]] knock it out there and save [[hermione-granger|Hermione]].',
          it: 'Durante il banchetto di Halloween Raptor si precipita nella Sala Grande e annuncia che nei sotterranei c’è un troll. [[albus-dumbledore|Silente]] rimanda gli studenti nelle sale comuni e va a cercarlo con gli insegnanti. Il troll invece è nel bagno delle ragazze. Lì [[harry-potter|Harry]] e [[ron-weasley|Ron]] lo mettono fuori combattimento e salvano [[hermione-granger|Hermione]].',
        },
      },
    },
    { ...NOT_SHOWN, chapter: 17, film: 1, value: TURBAN },
  ],
  'ollivander': [
    {
      episode: 2,
      chapter: 5,
      film: 1,
      value: {
        title: {
          en: 'Two wands with the same core',
          it: 'Due bacchette con lo stesso nucleo',
        },
        body: {
          en: '[[harry-potter|Harry]] goes to Ollivander’s shop in Diagon Alley to buy his first wand. The one that suits him is made of holly and has a phoenix feather inside. Ollivander tells him about another wand with the same core, the one that gave Harry his scar. That wand belongs to [[lord-voldemort|Voldemort]].',
          it: '[[harry-potter|Harry]] va nel negozio di Olivander a Diagon Alley per comprare la sua prima bacchetta. Quella adatta a lui è di agrifoglio e contiene una piuma di fenice. Olivander gli parla di un’altra bacchetta con lo stesso nucleo, quella che gli ha lasciato la cicatrice. Quella bacchetta appartiene a [[lord-voldemort|Voldemort]].',
        },
      },
    },
  ],
  'flitwick': [
    {
      ...NOT_SHOWN,
      chapter: 10,
      film: 1,
      value: {
        title: { en: 'The feather lesson', it: 'La lezione delle piume' },
        body: {
          en: 'Flitwick teaches the first-years to make an object fly. The students practise on feathers, with a movement of the wand and the words Wingardium Leviosa. [[ron-weasley|Ron]] gets the spell wrong, and [[hermione-granger|Hermione]] corrects him. The lesson comes before the Hallowe’en feast, on the day a troll gets into the school.',
          it: 'Vitious insegna agli studenti del primo anno a far volare un oggetto. Si esercitano con delle piume, con un movimento della bacchetta e le parole Wingardium Leviosa. [[ron-weasley|Ron]] sbaglia l’incantesimo, e [[hermione-granger|Hermione]] lo corregge. La lezione si svolge prima del banchetto di Halloween, il giorno in cui un troll entra nella scuola.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: {
        title: {
          en: 'Flitwick’s flying keys',
          it: 'Le chiavi volanti di Vitious',
        },
        body: {
          en: 'Several teachers have set obstacles to protect the Philosopher’s Stone. Flitwick’s is a room full of flying keys, and only one of them opens the door to the next room. [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] take the broomsticks they find there. Harry recognises the right key by its broken wing, and catches it.',
          it: 'Diversi insegnanti hanno preparato ostacoli per proteggere la Pietra Filosofale. Quello di Vitious è una stanza piena di chiavi volanti, e una sola apre la porta della stanza successiva. [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] prendono le scope che trovano lì. Harry riconosce la chiave giusta dall’ala spezzata e la afferra.',
        },
      },
    },
  ],
  'firenze': [
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: {
        title: { en: 'A centaur saves Harry', it: 'Un centauro salva Harry' },
        body: {
          en: 'During their detention in the Forbidden Forest, [[harry-potter|Harry]] and [[draco-malfoy|Draco]] find a dead unicorn. A hooded figure is drinking its blood. Draco runs away, and the figure moves towards Harry. Firenze arrives and drives it off. Harry goes back to [[rubeus-hagrid|Hagrid]] unharmed.',
          it: 'Durante la punizione nella Foresta Proibita, [[harry-potter|Harry]] e [[draco-malfoy|Draco]] trovano un unicorno morto. Una figura incappucciata ne beve il sangue. Draco scappa, e la figura avanza verso Harry. Arriva Fiorenzo e la mette in fuga. Harry torna da [[rubeus-hagrid|Hagrid]] sano e salvo.',
        },
      },
    },
  ],
  'filch': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      film: 1,
      value: {
        title: {
          en: 'Filch hunts for students at night',
          it: 'Gazza a caccia di studenti',
        },
        body: {
          en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are out of their dormitories after hours. Filch and his cat, Mrs Norris, are close behind them. To escape, the three hide behind a door and find themselves in the third-floor corridor, which is out of bounds. In front of them is a huge dog with three heads. Filch does not catch them.',
          it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] sono fuori dai dormitori a tarda ora. Gazza e la sua gatta, Mrs Purr, sono vicinissimi. Per sfuggire a Gazza i tre si nascondono dietro una porta e si ritrovano nel corridoio del terzo piano, che è vietato. Davanti a loro c’è un enorme cane a tre teste. Gazza non li prende.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 15,
      film: 1,
      value: {
        title: { en: 'The walk to the detention', it: 'Verso la punizione' },
        body: {
          en: '[[harry-potter|Harry]], [[hermione-granger|Hermione]] and [[draco-malfoy|Draco]] are among the students who have to serve a detention at night. Filch takes them to the edge of the Forbidden Forest. He tries to frighten them with talk of what lives there. Then he leaves them with [[rubeus-hagrid|Hagrid]], who leads them into the forest.',
          it: '[[harry-potter|Harry]], [[hermione-granger|Hermione]] e [[draco-malfoy|Draco]] sono tra gli studenti che devono scontare una punizione di notte. Gazza li accompagna al limitare della Foresta Proibita. Cerca di spaventarli parlando delle creature che ci vivono. Poi li affida a [[rubeus-hagrid|Hagrid]], che li guida nella foresta.',
        },
      },
    },
  ],
  'peeves': [
    {
      ...NOT_SHOWN,
      chapter: 9,
      value: {
        title: { en: 'Peeves raises the alarm', it: 'Pix dà l’allarme' },
        body: {
          en: 'Peeves finds [[harry-potter|Harry]], [[ron-weasley|Ron]], [[hermione-granger|Hermione]] and [[neville-longbottom|Neville]] out of bed at night, and makes fun of them. Ron takes a swipe at him. Peeves shouts at the top of his voice that there are students in the corridor. [[filch|Filch]] comes running and asks which way they went, but Peeves only teases him and does not tell him.',
          it: 'Pix trova [[harry-potter|Harry]], [[ron-weasley|Ron]], [[hermione-granger|Hermione]] e [[neville-longbottom|Neville]] fuori dal letto di notte e li prende in giro. Ron cerca di colpirlo. Pix urla a squarciagola che ci sono studenti nel corridoio. [[filch|Gazza]] accorre e chiede da che parte siano andati, ma Pix si limita a prenderlo in giro e non glielo dice.',
        },
      },
    },
    {
      ...NOT_SHOWN,
      chapter: 16,
      value: {
        title: {
          en: 'The voice of the Bloody Baron',
          it: 'La voce del Barone Sanguinario',
        },
        body: {
          en: '[[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]] are on their way to the third floor, hidden under the Invisibility Cloak, when they run into Peeves. Harry imitates the voice of the Bloody Baron, the only ghost Peeves obeys. He orders him to keep away from the third floor that night. Peeves believes him and leaves.',
          it: '[[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]] vanno verso il terzo piano, nascosti sotto il Mantello dell’Invisibilità, quando incontrano Pix. Harry imita la voce del Barone Sanguinario, l’unico fantasma a cui Pix obbedisce. Gli ordina di stare lontano dal terzo piano per quella notte. Pix ci crede e se ne va.',
        },
      },
    },
  ],
} satisfies Record<string, Timeline<Story>>
