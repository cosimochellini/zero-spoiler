import type { Story } from '~/data/types'

/**
 * The scenes of the second story from the first night in the hospital wing to chapter 31.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
export const ATTACKS_SCENES = {
  PERMISSION: {
    title: {
      en: 'A book from the Restricted Section',
      it: 'Un libro del Reparto Proibito',
    },
    body: {
      en: '[[hermione-granger|Hermione]] needs a book that students may take only with a teacher’s signature. [[gilderoy-lockhart|Lockhart]] has signed the note without looking at it. Madam Pince holds it up to the light to see if it is forged. It is not, and she brings the book.',
      it: 'A [[hermione-granger|Hermione]] serve un libro che gli studenti possono prendere solo con la firma di un insegnante. [[gilderoy-lockhart|Allock]] ha firmato il permesso senza guardarlo. Madama Pince lo tiene controluce per vedere se è falso. Non lo è, e lei porta il libro.',
    },
  },
  BONES: {
    title: {
      en: 'A night in the hospital wing',
      it: 'Una notte in infermeria',
    },
    body: {
      en: 'A ball breaks [[harry-potter|Harry]]’s arm in a Quidditch match, and [[gilderoy-lockhart|Lockhart]]’s spell removes the bones. Madam Pomfrey gives Harry a potion to grow them back, and he has to stay the night. Dobby comes to his bed. It was he who closed the way to the train and bewitched the ball, to make Harry go home. He lets slip that the Chamber has been opened before.',
      it: 'Durante una partita di Quidditch una palla rompe il braccio a [[harry-potter|Harry]], e l’incantesimo di [[gilderoy-lockhart|Allock]] fa sparire le ossa. Madama Chips dà a Harry una pozione per farle ricrescere, e lui deve passare lì la notte. Dobby va al suo letto. È stato lui a chiudere il passaggio per il treno e a stregare la palla, per far tornare Harry a casa. Si lascia sfuggire che la Camera è già stata aperta in passato.',
    },
  },
  COLIN: {
    title: {
      en: 'The camera did not help',
      it: 'La macchina fotografica non è bastata',
    },
    body: {
      en: 'In the night [[minerva-mcgonagall|McGonagall]] and [[albus-dumbledore|Dumbledore]] are in the hospital wing with Colin. He is petrified, and his camera is still in front of his face. When Dumbledore opens it, the film inside has burned. He says that the Chamber of Secrets is open again.',
      it: 'Di notte la [[minerva-mcgonagall|McGranitt]] e [[albus-dumbledore|Silente]] sono in infermeria con Colin. È pietrificato, e ha ancora la macchina fotografica davanti al viso. Quando Silente la apre, vede che la pellicola dentro è bruciata. Dice che la Camera dei Segreti è stata aperta di nuovo.',
    },
  },
  DUEL: {
    title: { en: 'The Duelling Club', it: 'Il Club dei Duellanti' },
    body: {
      en: 'Lockhart starts a club to teach the students to duel, with Snape as his assistant. Snape disarms him at the first try. Then Draco and Harry have to face each other, and Draco makes a snake appear. It turns on [[justin-finch-fletchley|Justin]]. Harry speaks to it, and it stops. He did not know that he was speaking the language of snakes. Salazar Slytherin could do it too, and now the students are afraid of Harry.',
      it: 'Allock apre un club per insegnare agli studenti a duellare, con Piton come assistente. Piton lo disarma al primo colpo. Poi Draco e Harry devono affrontarsi, e Draco fa apparire un serpente. Il serpente si volta contro [[justin-finch-fletchley|Justin]]. Harry gli parla, e quello si ferma. Non sapeva di parlare la lingua dei serpenti. La parlava anche Salazar Serpeverde, e ora gli studenti hanno paura di Harry.',
    },
  },
  PAIRS: {
    title: {
      en: 'Practice that gets out of hand',
      it: 'Un’esercitazione che sfugge di mano',
    },
    body: {
      en: 'At the Duelling Club the students have to disarm each other in pairs. Most of them do something else. Millicent gets [[hermione-granger|Hermione]] in a headlock, and both wands lie forgotten on the floor. Boot ends up with a bleeding nose, and [[gilderoy-lockhart|Lockhart]] goes round telling Miss Fawcett and the others to be careful.',
      it: 'Al Club dei Duellanti gli studenti devono disarmarsi a coppie. Quasi tutti fanno altro. Millicent stringe la testa di [[hermione-granger|Hermione]] sotto il braccio, e le due bacchette restano dimenticate a terra. A Boot sanguina il naso, e [[gilderoy-lockhart|Allock]] gira tra i ragazzi e dice alla signorina Fawcett e agli altri di fare attenzione.',
    },
  },
  RUMOUR: {
    title: { en: 'Talk in the library', it: 'Discorsi in biblioteca' },
    body: {
      en: 'After the Duelling Club Ernie tells a group of Hufflepuffs that [[harry-potter|Harry]] must be Slytherin’s heir. He has told [[justin-finch-fletchley|Justin]] to hide in the dormitory. Hannah is not so sure, because Harry has always seemed nice. Harry hears everything from behind the shelves, and comes out to explain. Ernie does not believe him.',
      it: 'Dopo il Club dei Duellanti Ernie dice a un gruppo di Tassorosso che [[harry-potter|Harry]] dev’essere l’erede di Serpeverde. Ha consigliato a [[justin-finch-fletchley|Justin]] di restare nascosto in dormitorio. Hannah non ne è così sicura, perché Harry le è sempre sembrato gentile. Harry sente tutto da dietro gli scaffali, ed esce per spiegarsi. Ernie non gli crede.',
    },
  },
  DOUBLE: {
    title: { en: 'Two at once', it: 'Due in una volta' },
    body: {
      en: '[[harry-potter|Harry]] finds Justin lying petrified in a corridor. Beside him is Nick, who has turned dark and hangs still in the air. Nobody knows what can do that to a ghost. Harry is found next to them, and is taken to [[albus-dumbledore|Dumbledore]].',
      it: '[[harry-potter|Harry]] trova Justin pietrificato in un corridoio. Accanto a lui c’è Nick, che è diventato scuro ed è sospeso immobile a mezz’aria. Nessuno sa che cosa possa fare questo a un fantasma. Harry viene trovato vicino a loro, e lo portano da [[albus-dumbledore|Silente]].',
    },
  },
  SINISTRA: {
    title: { en: 'To the hospital wing', it: 'Verso l’infermeria' },
    body: {
      en: '[[justin-finch-fletchley|Justin]] has been found petrified in a corridor, and the noise brings students and teachers out of their classes. Professor Sinistra teaches Astronomy. She and [[flitwick|Flitwick]] carry Justin to the hospital wing. With them out of the way, the teachers still have to work out how to move a ghost who cannot move himself.',
      it: '[[justin-finch-fletchley|Justin]] è stato trovato pietrificato in un corridoio, e il rumore fa uscire studenti e insegnanti dalle classi. La professoressa Sinistra insegna Astronomia. Lei e [[flitwick|Vitious]] portano Justin in infermeria. Resta da capire come spostare un fantasma che non può più muoversi da solo.',
    },
  },
  ASHES: {
    title: { en: 'The bird that burns', it: 'L’uccello che prende fuoco' },
    body: {
      en: '[[harry-potter|Harry]] waits in Dumbledore’s office. An old, sick-looking bird bursts into flames in front of him. Dumbledore is not upset. Fawkes is a phoenix: he burns when it is time to die, and is born again from the ashes. Phoenixes can carry very heavy loads, and their tears heal. Dumbledore does not believe that Harry attacked anyone, and asks him if there is something he wants to tell him. Harry says no.',
      it: '[[harry-potter|Harry]] aspetta nell’ufficio di Silente. Un uccello vecchio e malandato prende fuoco davanti a lui. Silente non si agita. Fanny è una fenice: brucia quando è ora di morire, e rinasce dalle ceneri. Le fenici possono portare carichi pesantissimi, e le loro lacrime guariscono. Silente non crede che Harry abbia aggredito qualcuno, e gli chiede se c’è qualcosa che vuole dirgli. Harry risponde di no.',
    },
  },
  POLYJUICE: {
    title: { en: 'An hour as someone else', it: 'Un’ora nei panni di altri' },
    body: {
      en: 'Hermione has brewed a potion that gives a person the looks of another for an hour. Harry and Ron put Crabbe and Goyle to sleep, and take their place in the Slytherin common room. Draco talks freely. He is not the heir, and does not know who is. Hermione cannot come with them: the hair she put in her cup was a cat’s, and she has grown fur and a tail.',
      it: 'Hermione ha preparato una pozione che dà per un’ora l’aspetto di un’altra persona. Harry e Ron fanno addormentare Crabbe e Goyle e prendono il loro posto nella sala comune di Serpeverde. Draco parla liberamente. Non è lui l’erede, e non sa chi sia. Hermione non può andare con loro: il capello che ha messo nel bicchiere era un pelo di gatto, e le sono cresciuti il pelo e la coda.',
    },
  },
  VALENTINE: {
    title: { en: 'Valentine’s Day', it: 'San Valentino' },
    body: {
      en: 'Lockhart fills the Great Hall with pink flowers and sends dwarfs around the school with Valentine cards. One of them catches [[harry-potter|Harry]] in a crowded corridor and sings him a message that compares his eyes to a toad. [[draco-malfoy|Draco]] tells Ginny that Harry did not seem to like her Valentine, and she covers her face.',
      it: 'Allock riempie la Sala Grande di fiori rosa e manda dei nani in giro per la scuola con i biglietti di San Valentino. Uno di loro blocca [[harry-potter|Harry]] in un corridoio affollato e gli canta un messaggio che paragona i suoi occhi a un rospo. [[draco-malfoy|Draco]] dice a Ginny che a Harry il suo biglietto non è piaciuto molto, e lei si copre il viso.',
    },
  },
  DIARY: {
    title: { en: 'A diary that answers', it: 'Un diario che risponde' },
    body: {
      en: 'Harry finds an old diary with empty pages, which belonged to a student called Tom Riddle. He writes in it, and the diary writes back. Then it shows him a memory from fifty years before. A girl has died, and the headmaster, Professor Dippet, may have to close the school. Riddle has no other home he wants to go back to. He catches the young Hagrid hiding a creature in a box, and accuses him of having opened the Chamber.',
      it: 'Harry trova un vecchio diario dalle pagine vuote, appartenuto a uno studente di nome Tom Riddle. Ci scrive dentro, e il diario gli risponde. Poi gli mostra un ricordo di cinquant’anni prima. Una ragazza è morta, e il preside, il professor Dippet, rischia di dover chiudere la scuola. Riddle non ha un’altra casa in cui voglia tornare. Sorprende il giovane Hagrid che nasconde una creatura in una cassa, e lo accusa di aver aperto la Camera.',
    },
  },
  HERMIONE: {
    title: { en: 'Found with a mirror', it: 'Trovata con uno specchio' },
    body: {
      en: '[[minerva-mcgonagall|McGonagall]] takes [[harry-potter|Harry]] and [[ron-weasley|Ron]] to the hospital wing, and warns them that they will have a shock. Hermione is lying there petrified. She was found near the library, and had a small mirror with her. McGonagall asks the boys if they can explain it. They cannot.',
      it: 'La [[minerva-mcgonagall|McGranitt]] porta [[harry-potter|Harry]] e [[ron-weasley|Ron]] in infermeria, e li avverte che sarà un brutto colpo. Hermione è lì, pietrificata. L’hanno trovata vicino alla biblioteca, e aveva con sé uno specchietto. La McGranitt chiede ai due se sanno spiegarlo. Non lo sanno.',
    },
  },
  ARREST: {
    title: { en: 'Two men leave Hogwarts', it: 'Due uomini lasciano Hogwarts' },
    body: {
      en: 'Fudge comes to Hagrid’s hut at night to take him to Azkaban, the wizards’ prison. Hagrid was blamed the last time the Chamber was opened, and the Minister wants to be seen doing something. Then Lucius arrives with an order that removes Dumbledore as headmaster. [[harry-potter|Harry]] and [[ron-weasley|Ron]] are there under the Invisibility Cloak. Before he goes, Hagrid says that whoever wants to find out something should follow the spiders.',
      it: 'Caramell va di notte alla capanna di Hagrid per portarlo ad Azkaban, la prigione dei maghi. Hagrid era stato incolpato l’altra volta che la Camera era stata aperta, e il Ministro vuole mostrare che sta facendo qualcosa. Poi arriva Lucius con un ordine che toglie a Silente il posto di preside. [[harry-potter|Harry]] e [[ron-weasley|Ron]] sono lì sotto il Mantello dell’Invisibilità. Prima di andarsene Hagrid dice che chi vuole scoprire qualcosa deve seguire i ragni.',
    },
  },
} satisfies Record<string, Story>
