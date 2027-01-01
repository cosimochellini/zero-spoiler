import type { Story } from '~/data/types'

/**
 * The first story told for the characters #2679 to #2682 add under its heading.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const FIRST_STORY_SCENES = {
  POTTERS: {
    title: {
      en: 'The night the Potters die',
      it: 'La notte in cui muoiono i Potter',
    },
    body: {
      en: 'Lord Voldemort kills James and Lily Potter in their home. He tries to kill their baby son [[harry-potter|Harry]] too, but the curse fails and Voldemort disappears. Harry is left with a scar on his forehead. He is taken to [[petunia-dursley|Petunia]], Lily’s sister.',
      it: 'Lord Voldemort uccide James e Lily Potter in casa loro. Cerca di uccidere anche il loro bambino, [[harry-potter|Harry]], ma la maledizione fallisce e Voldemort scompare. A Harry resta una cicatrice sulla fronte. Il bambino viene portato da [[petunia-dursley|Petunia]], la sorella di Lily.',
    },
  },
  LOVE: {
    title: { en: 'A mother’s protection', it: 'La protezione di una madre' },
    body: {
      en: '[[quirrell|Quirrell]] cannot touch [[harry-potter|Harry]] without being burned. [[albus-dumbledore|Dumbledore]] explains why. Lily died to save her son, and a love like that leaves a mark on the person who was loved. It protects him from a man who carries Voldemort in his body.',
      it: '[[quirrell|Raptor]] non può toccare [[harry-potter|Harry]] senza ustionarsi. [[albus-dumbledore|Silente]] gli spiega il perché. Lily è morta per salvare suo figlio, e un amore così lascia un segno in chi è stato amato. Lo protegge da un uomo che porta Voldemort nel proprio corpo.',
    },
  },
  BOOKLIST: {
    title: { en: 'The book of spells', it: 'Il libro degli incantesimi' },
    body: {
      en: 'With his letter from Hogwarts [[harry-potter|Harry]] finds a list of the things he has to buy. The first of the books on it is a collection of spells for beginners, by Miranda Goshawk. He buys it in Diagon Alley with the others.',
      it: 'Insieme alla lettera di Hogwarts [[harry-potter|Harry]] trova l’elenco delle cose che deve comprare per la scuola. Il primo dei libri è una raccolta di incantesimi per principianti, scritta da Miranda Goshawk. Harry lo compra a Diagon Alley insieme agli altri libri.',
    },
  },
  ROBES: {
    title: { en: 'Robes for Hogwarts', it: 'Le divise per Hogwarts' },
    body: {
      en: '[[harry-potter|Harry]] goes to Madam Malkin’s shop for his school robes. There he meets a boy who is also about to start at Hogwarts. The boy talks about the houses of the school, makes fun of [[rubeus-hagrid|Hagrid]], who is outside the window, and says that some children should not be let in at all.',
      it: '[[harry-potter|Harry]] va nel negozio di Madama McClan per le divise della scuola. Lì incontra un ragazzo che come lui sta per cominciare Hogwarts. Il ragazzo parla delle case della scuola, prende in giro [[rubeus-hagrid|Hagrid]], che è fuori dalla vetrina, e dice che certi ragazzi non dovrebbero proprio essere ammessi.',
    },
  },
  MINISTER: {
    title: { en: 'The Minister’s letters', it: 'Le lettere del Ministro' },
    body: {
      en: '[[rubeus-hagrid|Hagrid]] tells [[harry-potter|Harry]] that wizards have a government of their own, the Ministry of Magic. People wanted [[albus-dumbledore|Dumbledore]] as Minister, but he would not leave Hogwarts, so Cornelius Fudge got the post. Fudge writes to Dumbledore every morning to ask him for advice.',
      it: '[[rubeus-hagrid|Hagrid]] spiega a [[harry-potter|Harry]] che i maghi hanno un governo, il Ministero della Magia. Molti volevano [[albus-dumbledore|Silente]] come Ministro, ma lui non ha voluto lasciare Hogwarts, e il posto è andato a Cornelius Caramell. Caramell scrive a Silente ogni mattina per chiedergli consiglio.',
    },
  },
  BROTHERS_SHOW: {
    title: {
      en: 'The brothers who are not at school',
      it: 'I fratelli che non sono a scuola',
    },
    body: {
      en: '[[ron-weasley|Ron]] starts at Hogwarts, where three of his brothers already are: [[percy-weasley|Percy]], [[fred-weasley|Fred]] and [[george-weasley|George]]. He has two more older brothers, Bill and Charlie, who are not there. In the evening Percy leads Ron and the other new Gryffindors to the common room, and Ron says that it will soon feel like home.',
      it: '[[ron-weasley|Ron]] comincia Hogwarts, dove ci sono già tre dei suoi fratelli: [[percy-weasley|Percy]], [[fred-weasley|Fred]] e [[george-weasley|George]]. Ha altri due fratelli maggiori, Bill e Charlie, che non sono lì. La sera Percy accompagna Ron e gli altri nuovi Grifondoro alla sala comune, e Ron dice che presto si sentiranno a casa.',
    },
  },
  SORTING_SHOW: {
    title: { en: 'The song and the houses', it: 'La canzone e le case' },
    body: {
      en: 'The first-years come into the Great Hall, where the Sorting Hat is waiting. It sings its song, and then chooses a house for each of them. [[harry-potter|Harry]] and [[ron-weasley|Ron]] go to Gryffindor. So does [[hermione-granger|Hermione]], who is not happy about it, because she would have preferred Ravenclaw.',
      it: 'Gli studenti del primo anno entrano nella Sala Grande, dove li aspetta il Cappello Parlante. Il cappello canta la sua canzone, poi sceglie una casa per ognuno di loro. [[harry-potter|Harry]] e [[ron-weasley|Ron]] vanno a Grifondoro. Ci va anche [[hermione-granger|Hermione]], che non ne è contenta, perché avrebbe preferito Corvonero.',
    },
  },
  FATLADY_SHOW: {
    title: { en: 'What the portrait knows', it: 'Quello che sa il ritratto' },
    body: {
      en: '[[percy-weasley|Percy]] leads the new Gryffindors to their common room. The Fat Lady watches over the entrance from her portrait. She talks to [[harry-potter|Harry]], and tells him that his parents were in Gryffindor too. Then the students go in, and Harry says that he already feels at home.',
      it: '[[percy-weasley|Percy]] accompagna i nuovi Grifondoro alla loro sala comune. La Signora Grassa sorveglia l’ingresso dal suo ritratto. Parla con [[harry-potter|Harry]], e gli dice che anche i suoi genitori erano Grifondoro. Poi gli studenti entrano, e Harry dice che si sente già a casa.',
    },
  },
  BROTHERS: {
    title: {
      en: 'The brothers who have left school',
      it: 'I fratelli che hanno finito la scuola',
    },
    body: {
      en: 'On the train to Hogwarts [[ron-weasley|Ron]] tells [[harry-potter|Harry]] about his older brothers. Bill was head boy, and Charlie was captain of the Quidditch team. Both have left the school. Charlie is in Romania studying dragons, and Bill is in Africa working for Gringotts, the wizards’ bank. Ron worries that he will not do as well as they did.',
      it: 'Sul treno per Hogwarts [[ron-weasley|Ron]] parla a [[harry-potter|Harry]] dei suoi fratelli maggiori. Bill era caposcuola, e Charlie capitano della squadra di Quidditch. Hanno finito tutti e due la scuola. Charlie è in Romania a studiare i draghi, e Bill è in Africa a lavorare per la Gringott, la banca dei maghi. Ron teme di non riuscire a fare bene come loro.',
    },
  },
  RAT: {
    title: { en: 'A bite on the train', it: 'Un morso sul treno' },
    body: {
      en: '[[ron-weasley|Ron]] and [[harry-potter|Harry]] share a compartment on the train to Hogwarts, and Ron shows him his rat, Scabbers. Then [[draco-malfoy|Draco]] comes in with his two friends, and there is nearly a fight. Scabbers bites [[goyle|Goyle]] on the finger, and the three leave.',
      it: '[[ron-weasley|Ron]] e [[harry-potter|Harry]] viaggiano nello stesso scompartimento sul treno per Hogwarts, e Ron gli mostra il suo topo, Crosta. Poi entra [[draco-malfoy|Draco]] con i suoi due amici, e per poco non scoppia una rissa. Crosta morde [[goyle|Goyle]] a un dito, e i tre se ne vanno.',
    },
  },
  SPIDERBOX: {
    title: { en: 'The box on the platform', it: 'La scatola sul binario' },
    body: {
      en: 'On the platform at King’s Cross a crowd gathers around Lee Jordan. He lifts the lid of a box, and something with a long hairy leg looks out. On the train the twins [[fred-weasley|Fred]] and [[george-weasley|George]] go off to see it: Lee has brought a giant tarantula to school.',
      it: 'Sul binario a King’s Cross un gruppo di ragazzi si raccoglie intorno a Lee Jordan. Lui solleva il coperchio di una scatola, da cui spunta una lunga zampa pelosa. Sul treno i gemelli [[fred-weasley|Fred]] e [[george-weasley|George]] vanno a vederla: Lee ha portato a scuola una tarantola gigante.',
    },
  },
  SORTING: {
    title: {
      en: 'The Sorting of the new students',
      it: 'Lo Smistamento dei nuovi studenti',
    },
    body: {
      en: '[[minerva-mcgonagall|McGonagall]] calls the new students one at a time, and each puts on the Sorting Hat. Hannah Abbott is first, and goes to Hufflepuff. Susan Bones and Justin Finch-Fletchley join her there. Terry Boot goes to Ravenclaw, and Millicent Bulstrode to Slytherin. Lavender Brown is the first new Gryffindor. Over Seamus Finnigan the Hat thinks for almost a minute, then sends him to Gryffindor too.',
      it: 'La [[minerva-mcgonagall|McGranitt]] chiama i nuovi studenti uno alla volta, e ognuno si mette il Cappello Parlante. La prima è Hannah Abbott, che va a Tassorosso. Ci vanno anche Susan Bones e Justin Finch-Fletchley. Terry Boot va a Corvonero, e Millicent Bulstrode a Serpeverde. Lavanda Brown è la prima nuova Grifondoro. Su Seamus Finnigan il Cappello riflette per quasi un minuto, poi manda anche lui a Grifondoro.',
    },
  },
  GHOSTS: {
    title: { en: 'The ghosts of Hogwarts', it: 'I fantasmi di Hogwarts' },
    body: {
      en: 'The new students are waiting for the Sorting when about twenty ghosts come through the wall. The Fat Friar is saying that Peeves, the school’s poltergeist, should have a second chance. Nearly Headless Nick does not agree. At the feast Nick sits with the Gryffindors and shows them that his head was never cut off completely. The Bloody Baron, covered in blood, sits with the Slytherins. He is the only one who can keep Peeves in order.',
      it: 'I nuovi studenti aspettano lo Smistamento quando una ventina di fantasmi attraversa il muro. Il Frate Grasso dice che Pix, il poltergeist della scuola, merita una seconda possibilità. Nick-Quasi-Senza-Testa non è d’accordo. Al banchetto Nick siede con i Grifondoro e mostra loro che la sua testa non è mai stata tagliata del tutto. Il Barone Sanguinario, coperto di sangue, siede con i Serpeverde. È l’unico che riesce a tenere a bada Pix.',
    },
  },
  PASSWORD: {
    title: {
      en: 'The portrait that asks for a password',
      it: 'Il ritratto che chiede la parola d’ordine',
    },
    body: {
      en: 'After the first feast [[percy-weasley|Percy]] leads the new Gryffindors up to their common room. The way in is behind the portrait of a fat lady in a pink dress. She asks for the password at once. Percy gives it, and the portrait swings open.',
      it: 'Dopo il primo banchetto [[percy-weasley|Percy]] accompagna i nuovi Grifondoro alla loro sala comune. L’ingresso si trova dietro il ritratto di una signora grassa vestita di rosa. Lei chiede subito la parola d’ordine. Percy gliela dice, e il ritratto si apre.',
    },
  },
  LOCKEDOUT: {
    title: { en: 'Out after dark', it: 'Fuori di notte' },
    body: {
      en: '[[harry-potter|Harry]] and [[ron-weasley|Ron]] leave the common room late in the evening for a duel at midnight, and [[hermione-granger|Hermione]] follows them to stop them. When she wants to go back, the Fat Lady has left her portrait, and nobody can get in. [[neville-longbottom|Neville]] is outside too, because he has forgotten the password. Nobody comes to the duel. Instead [[filch|Filch]] arrives with Mrs Norris, whom he tells to sniff around for students, and the four have to run.',
      it: '[[harry-potter|Harry]] e [[ron-weasley|Ron]] escono dalla sala comune a tarda sera per un duello a mezzanotte, e [[hermione-granger|Hermione]] li segue per fermarli. Quando vuole tornare indietro, la Signora Grassa non è nel suo ritratto, e nessuno può entrare. È rimasto fuori anche [[neville-longbottom|Neville]], che ha dimenticato la parola d’ordine. Al duello non viene nessuno. Arriva invece [[filch|Gazza]] con Mrs Purr, a cui dice di annusare in giro in cerca di studenti, e i quattro devono scappare.',
    },
  },
  FLYING: {
    title: { en: 'The first flying lesson', it: 'La prima lezione di volo' },
    body: {
      en: 'Madam Hooch teaches the first-years to call a broom up from the ground. [[neville-longbottom|Neville]] goes up before the signal, falls and hurts his wrist. She takes him to the hospital wing, and tells the others that anyone who flies while she is away will be expelled. [[draco-malfoy|Draco]] and then [[harry-potter|Harry]] go up all the same.',
      it: 'Madama Bumb insegna agli studenti del primo anno a chiamare a sé la scopa da terra. [[neville-longbottom|Neville]] parte prima del segnale, cade e si fa male al polso. Lei lo porta in infermeria, e dice agli altri che chi vola mentre lei non c’è sarà espulso. [[draco-malfoy|Draco]], e poi [[harry-potter|Harry]], si alzano in volo lo stesso.',
    },
  },
  TAUNTS: {
    title: { en: 'Words on the grass', it: 'Parole sul prato' },
    body: {
      en: '[[neville-longbottom|Neville]] has fallen off his broom and been taken away. [[draco-malfoy|Draco]] makes fun of his face, and the other Slytherins laugh. Parvati tells him to shut up. Pansy mocks her for it, and says she is surprised that Parvati takes the side of a boy like that.',
      it: '[[neville-longbottom|Neville]] è caduto dalla scopa ed è stato portato via. [[draco-malfoy|Draco]] prende in giro la sua faccia, e gli altri Serpeverde ridono. Parvati gli dice di stare zitto. Pansy la deride, e si dice sorpresa che Parvati prenda le parti di uno così.',
    },
  },
  WRIST: {
    title: { en: 'A broken wrist', it: 'Un polso rotto' },
    body: {
      en: '[[neville-longbottom|Neville]] falls off his broom in the first flying lesson and breaks his wrist. He is taken to the hospital wing, where Madam Pomfrey looks after the students. She mends the wrist in about a minute. That same night Neville is already out in the corridors with [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]].',
      it: '[[neville-longbottom|Neville]] cade dalla scopa alla prima lezione di volo e si rompe il polso. Lo portano in infermeria, dove Madama Chips si prende cura degli studenti. Lei gli guarisce il polso in circa un minuto. Quella stessa notte Neville è già in giro per i corridoi con [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]].',
    },
  },
  NEWSEEKER: {
    title: { en: 'A Seeker for Gryffindor', it: 'Un Cercatore per Grifondoro' },
    body: {
      en: '[[minerva-mcgonagall|McGonagall]] calls Wood out of a lesson. With her is [[harry-potter|Harry]]. It is his first day of flying, and he has just caught in the air a small glass ball that [[draco-malfoy|Draco]] had thrown. She tells Wood that she has found him a Seeker.',
      it: 'La [[minerva-mcgonagall|McGranitt]] fa uscire Baston da una lezione. Con lei c’è [[harry-potter|Harry]]. È il suo primo giorno di volo, e ha appena preso in aria una piccola sfera di vetro lanciata da [[draco-malfoy|Draco]]. La McGranitt dice a Baston che gli ha trovato un Cercatore.',
    },
  },
  CRYING: {
    title: {
      en: 'Something Parvati has heard',
      it: 'Una cosa che ha saputo Parvati',
    },
    body: {
      en: 'On the way to the Hallowe’en feast Parvati tells Lavender that [[hermione-granger|Hermione]] is crying in the girls’ bathroom and wants to be left alone. [[harry-potter|Harry]] and [[ron-weasley|Ron]] hear her. When a troll gets into the school that evening, they remember it, and go to warn Hermione.',
      it: 'Andando al banchetto di Halloween Parvati dice a Lavanda che [[hermione-granger|Hermione]] sta piangendo nel bagno delle ragazze e vuole restare sola. [[harry-potter|Harry]] e [[ron-weasley|Ron]] la sentono. Quando quella sera un troll entra nella scuola, se ne ricordano e vanno ad avvertire Hermione.',
    },
  },
  MATCH: {
    title: {
      en: 'Gryffindor against Slytherin',
      it: 'Grifondoro contro Serpeverde',
    },
    body: {
      en: 'Wood leads Gryffindor out for the first match of the year, against Flint’s Slytherin team. Angelina, Alicia and Katie are the Gryffindor Chasers. Pucey plays for Slytherin. It is [[harry-potter|Harry]]’s first match as Seeker. His broom starts to throw him about, but he stays on. Then he dives and catches the Snitch in his mouth, and Gryffindor wins.',
      it: 'Baston guida Grifondoro nella prima partita dell’anno, contro la squadra di Serpeverde di Flitt. Angelina, Alicia e Katie sono le Cacciatrici di Grifondoro. Pucey gioca per Serpeverde. È la prima partita di [[harry-potter|Harry]] come Cercatore. La sua scopa comincia a sbalzarlo di qua e di là, ma lui resta in sella. Poi si getta in picchiata e prende il Boccino con la bocca, e Grifondoro vince.',
    },
  },
  COMMENTARY: {
    title: { en: 'The match from the stands', it: 'La partita dagli spalti' },
    body: {
      en: 'Lee does the commentary for the match between Gryffindor and Slytherin, with [[minerva-mcgonagall|McGonagall]] beside him to keep him fair. [[angelina-johnson|Angelina]] gets past Bletchley, the Slytherin Keeper, and scores. In the stands Dean and Seamus hold up a banner they have made for [[harry-potter|Harry]]. When [[marcus-flint|Flint]] fouls Harry, Dean shouts for a red card, and has to be told that this is not football.',
      it: 'Lee fa la cronaca della partita tra Grifondoro e Serpeverde, con la [[minerva-mcgonagall|McGranitt]] accanto perché sia imparziale. [[angelina-johnson|Angelina]] supera Bletchley, il Portiere di Serpeverde, e segna. Sugli spalti Dean e Seamus reggono uno striscione che hanno preparato per [[harry-potter|Harry]]. Quando [[marcus-flint|Flitt]] commette un fallo su Harry, Dean chiede il cartellino rosso, e devono spiegargli che questo non è calcio.',
    },
  },
  DRAGON: {
    title: { en: 'The dragon on the tower', it: 'Il drago sulla torre' },
    body: {
      en: '[[rubeus-hagrid|Hagrid]] has hatched a dragon in his hut, and it grows every day. [[ron-weasley|Ron]] writes to Charlie, who works with dragons in Romania, and Charlie agrees to take it. His friends fly to the tallest tower at midnight, where [[harry-potter|Harry]] and [[hermione-granger|Hermione]] hand them the crate.',
      it: '[[rubeus-hagrid|Hagrid]] ha fatto nascere un drago nella sua capanna, e il drago cresce ogni giorno. [[ron-weasley|Ron]] scrive a Charlie, che lavora con i draghi in Romania, e Charlie accetta di prenderlo. I suoi amici arrivano in volo a mezzanotte sulla torre più alta, dove [[harry-potter|Harry]] e [[hermione-granger|Hermione]] consegnano loro la cassa.',
    },
  },
  FOREST: {
    title: {
      en: 'A detention in the forest',
      it: 'Una punizione nella foresta',
    },
    body: {
      en: '[[harry-potter|Harry]], [[hermione-granger|Hermione]] and [[draco-malfoy|Draco]] have to go into the Forbidden Forest at night with [[rubeus-hagrid|Hagrid]], to look for a wounded unicorn. Fang goes with Harry and Draco. They find the unicorn dead, and a hooded figure drinking its blood. Draco runs away, and Fang runs with him.',
      it: '[[harry-potter|Harry]], [[hermione-granger|Hermione]] e [[draco-malfoy|Draco]] devono entrare di notte nella Foresta Proibita con [[rubeus-hagrid|Hagrid]], per cercare un unicorno ferito. Thor va con Harry e Draco. Trovano l’unicorno morto, e una figura incappucciata che ne beve il sangue. Draco scappa, e Thor con lui.',
    },
  },
} satisfies Record<string, Story>
