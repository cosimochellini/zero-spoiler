import type { Relationship, Timeline } from '~/data/types'

import { NOT_SHOWN } from './saga'

/**
 * The cards of the people of Hogwarts the third story files.
 * A film opens everything it tells once it is finished, so a film’s entry holds
 * the last state the book and the film share, and what only the book tells
 * waits for an entry with no `film`. Facts and pinned revisions:
 * docs/content-provenance/harry-potter-relationships.json.
 */
export const azkabanHogwartsLinks = {
  // professor-kettleburn
  kettleburnHagrid: {
    character: 'rubeus-hagrid',
    type: { en: 'Man who takes his place', it: 'Uomo che prende il suo posto' },
    summary: {
      en: 'Kettleburn retires, and Hagrid becomes the new Care of Magical Creatures teacher.',
      it: 'Kettleburn va in pensione, e Hagrid diventa il nuovo insegnante di Cura delle Creature Magiche.',
    },
  },
  kettleburnDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who announces that he has left',
      it: 'Preside che annuncia il suo addio',
    },
    summary: {
      en: 'At the feast on the first evening, Dumbledore tells the school that Kettleburn has retired.',
      it: 'Al banchetto della prima sera Silente annuncia alla scuola che Kettleburn è andato in pensione.',
    },
  },
  // sir-cadogan
  cadoganHarry: {
    character: 'harry-potter',
    type: { en: 'Student he guides', it: 'Studente a cui fa da guida' },
    summary: {
      en: 'Harry, Ron and Hermione are lost. Sir Cadogan runs from painting to painting to show them the way to Divination.',
      it: 'Harry, Ron e Hermione si sono persi. Sir Cadogan corre di quadro in quadro per mostrare loro la strada per Divinazione.',
    },
  },
  cadoganFatLady: {
    character: 'fat-lady',
    type: { en: 'Portrait he stands in for', it: 'Ritratto che sostituisce' },
    summary: {
      en: 'The Fat Lady is too frightened to go back to her place. Sir Cadogan is the only one who will guard Gryffindor Tower.',
      it: 'La Signora Grassa è troppo spaventata per tornare al suo posto. Solo Sir Cadogan accetta di fare la guardia alla Torre di Grifondoro.',
    },
  },
  cadoganNeville: {
    character: 'neville-longbottom',
    type: {
      en: 'Student who writes down his passwords',
      it: 'Studente che si scrive le sue parole d’ordine',
    },
    summary: {
      en: 'While Sir Cadogan guards Gryffindor Tower, he changes the password all the time. Neville cannot remember them all, so he writes a list.',
      it: 'Mentre fa la guardia alla Torre di Grifondoro, Sir Cadogan cambia di continuo la parola d’ordine. Neville non riesce a ricordarle tutte, così ne scrive una lista.',
    },
  },
  cadoganSirius: {
    character: 'sirius-black',
    type: { en: 'Man he lets in', it: 'Uomo che fa entrare' },
    summary: {
      en: 'Sirius reads him the right password from a piece of paper, and Sir Cadogan opens Gryffindor Tower to him.',
      it: 'Sirius gli legge la parola d’ordine giusta da un foglietto, e Sir Cadogan gli apre la Torre di Grifondoro.',
    },
  },
  cadoganMcGonagall: {
    character: 'minerva-mcgonagall',
    type: {
      en: 'Teacher who questions him',
      it: 'Insegnante che lo interroga',
    },
    summary: {
      en: 'McGonagall asks Sir Cadogan if he has let a man into the tower. He says yes, quite happily.',
      it: 'La McGranitt chiede a Sir Cadogan se ha fatto entrare un uomo nella torre. Lui risponde di sì, tutto contento.',
    },
  },
  cadoganFatLadyBack: {
    character: 'fat-lady',
    type: {
      en: 'Portrait who gets her place back',
      it: 'Ritratto che riprende il suo posto',
    },
    summary: {
      en: 'Sir Cadogan loses the job because he let Sirius in. The Fat Lady goes back to guarding Gryffindor Tower.',
      it: 'Sir Cadogan perde l’incarico perché ha fatto entrare Sirius. La Signora Grassa torna a fare la guardia alla Torre di Grifondoro.',
    },
  },
  // professor-vector
  vectorHermione: {
    character: 'hermione-granger',
    type: { en: 'Student', it: 'Studentessa' },
    summary: {
      en: 'Hermione takes Arithmancy. She and Professor Vector talk about the last lesson.',
      it: 'Hermione studia Aritmanzia. Lei e la professoressa Vector parlano dell’ultima lezione.',
    },
  },
  vectorRon: {
    character: 'ron-weasley',
    type: { en: 'Boy who overhears her', it: 'Ragazzo che la sente parlare' },
    summary: {
      en: 'Ron hears Professor Vector and Hermione talking, and tells Harry about it.',
      it: 'Ron sente parlare la professoressa Vector e Hermione, e lo racconta a Harry.',
    },
  },
  vectorHermioneTime: {
    character: 'hermione-granger',
    type: {
      en: 'Student who goes back in time for her lessons',
      it: 'Studentessa che torna indietro nel tempo per le lezioni',
    },
    summary: {
      en: 'In her third year Hermione has other lessons at the same hour as Arithmancy. A Time-Turner lets her get to them all.',
      it: 'Al terzo anno Hermione ha altre lezioni alla stessa ora di Aritmanzia. Una Giratempo le permette di seguirle tutte.',
    },
  },
  // cedric-diggory
  cedricHarry: {
    character: 'harry-potter',
    type: { en: 'Seeker he beats', it: 'Cercatore che batte' },
    summary: {
      en: 'Cedric catches the Snitch just as Harry falls from his broom. When he understands what has happened, he wants to play the match again.',
      it: 'Cedric prende il Boccino proprio mentre Harry cade dalla scopa. Quando capisce che cosa è successo, vuole rigiocare la partita.',
    },
  },
  cedricWood: {
    character: 'oliver-wood',
    type: {
      en: 'Captain who turns down his offer',
      it: 'Capitano che rifiuta la sua offerta',
    },
    summary: {
      en: 'Cedric offers to replay the match. Wood says no, because Hufflepuff won fairly.',
      it: 'Cedric propone di rigiocare la partita. Baston dice di no, perché Tassorosso ha vinto lealmente.',
    },
  },
  cedricHarryBroom: {
    character: 'harry-potter',
    type: { en: 'Seeker he beats', it: 'Cercatore che batte' },
    summary: {
      en: 'Cedric wins the match when Harry falls from his broom, and offers to play it again. Later he congratulates Harry on his new broom.',
      it: 'Cedric vince la partita quando Harry cade dalla scopa, e propone di rigiocarla. Più tardi si congratula con Harry per la sua nuova scopa.',
    },
  },
  // derek
  derekDumbledore: {
    character: 'albus-dumbledore',
    type: {
      en: 'Headmaster who speaks to him',
      it: 'Preside che gli rivolge la parola',
    },
    summary: {
      en: 'At Christmas lunch Dumbledore offers Derek some sausages, and Derek blushes.',
      it: 'Al pranzo di Natale Silente offre a Derek delle salsicce, e Derek arrossisce.',
    },
  },
  // cho-chang
  choHarry: {
    character: 'harry-potter',
    type: { en: 'Seeker she plays against', it: 'Cercatore contro cui gioca' },
    summary: {
      en: 'In the match Cho stays close behind Harry, and waits for him to find the Snitch. He catches it before her.',
      it: 'In partita Cho sta alle spalle di Harry e aspetta che sia lui a trovare il Boccino. Harry lo prende prima di lei.',
    },
  },
  choDavies: {
    character: 'roger-davies',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'Cho plays for Ravenclaw, and Davies leads the team.',
      it: 'Cho gioca per Corvonero, e Davies guida la squadra.',
    },
  },
  choWood: {
    character: 'oliver-wood',
    type: {
      en: 'Captain who warns his team about her',
      it: 'Capitano che mette in guardia la squadra su di lei',
    },
    summary: {
      en: 'Before the match Wood warns his team about Cho, because she is a good Seeker.',
      it: 'Prima della partita Baston mette in guardia la sua squadra su Cho, perché è una brava Cercatrice.',
    },
  },
  choHarryLuck: {
    character: 'harry-potter',
    type: {
      en: 'Seeker she wishes luck',
      it: 'Cercatore a cui augura buona fortuna',
    },
    summary: {
      en: 'Harry catches the Snitch before Cho when their teams meet. Before his last match she wishes him luck, and he blushes.',
      it: 'Harry prende il Boccino prima di Cho quando le loro squadre si affrontano. Prima della sua ultima partita lei gli augura buona fortuna, e lui arrossisce.',
    },
  },
  // roger-davies
  daviesCho: {
    character: 'cho-chang',
    type: { en: 'Seeker on his team', it: 'Cercatrice della sua squadra' },
    summary: {
      en: 'Davies is the captain of Ravenclaw. Cho is his Seeker, and the only girl on the team.',
      it: 'Davies è il capitano di Corvonero. Cho è la sua Cercatrice, e l’unica ragazza della squadra.',
    },
  },
  daviesHarry: {
    character: 'harry-potter',
    type: {
      en: 'Seeker who beats his team',
      it: 'Cercatore che batte la sua squadra',
    },
    summary: {
      en: 'Harry catches the Snitch, and Davies’s team loses to Gryffindor.',
      it: 'Harry prende il Boccino, e la squadra di Davies perde contro Grifondoro.',
    },
  },
  // warrington
  warringtonFlint: {
    character: 'marcus-flint',
    type: { en: 'Captain who chooses him', it: 'Capitano che lo sceglie' },
    summary: {
      en: 'Flint puts Warrington in the team for the final against Gryffindor.',
      it: 'Flitt mette Warrington in squadra per la finale contro Grifondoro.',
    },
  },
  warringtonLee: {
    character: 'lee-jordan',
    type: {
      en: 'Commentator who makes fun of him',
      it: 'Commentatore che lo prende in giro',
    },
    summary: {
      en: 'Lee says that Flint has chosen big players rather than good ones.',
      it: 'Lee dice che Flitt ha scelto giocatori grossi più che bravi.',
    },
  },
  warringtonFred: {
    character: 'fred-weasley',
    type: { en: 'Beater who hits him', it: 'Battitore che lo colpisce' },
    summary: {
      en: 'In the final Fred sends a Bludger at Warrington, who drops the ball. Gryffindor scores.',
      it: 'In finale Fred gli lancia contro un Bolide, e Warrington perde la palla. Grifondoro segna.',
    },
  },
  // montague
  montagueKatie: {
    character: 'katie-bell',
    type: {
      en: 'Player he grabs by the head',
      it: 'Giocatrice che afferra per la testa',
    },
    summary: {
      en: 'Katie has the ball. Montague flies in front of her and grabs her head, and she nearly falls off her broom.',
      it: 'Katie ha la palla. Montague le vola davanti e la afferra per la testa, e lei per poco non cade dalla scopa.',
    },
  },
  montagueHooch: {
    character: 'madam-hooch',
    type: { en: 'Referee who punishes him', it: 'Arbitro che lo punisce' },
    summary: {
      en: 'Madam Hooch scolds Montague for what he does to Katie, and gives Gryffindor a penalty.',
      it: 'Madama Bumb rimprovera Montague per quello che fa a Katie, e assegna un rigore a Grifondoro.',
    },
  },
  montagueFlint: {
    character: 'marcus-flint',
    type: { en: 'Captain', it: 'Capitano' },
    summary: {
      en: 'Montague plays the final in Flint’s team.',
      it: 'Montague gioca la finale nella squadra di Flitt.',
    },
  },
  // derrick
  derrickBole: {
    character: 'bole',
    type: {
      en: 'Beater he plays the final with',
      it: 'Battitore con cui gioca la finale',
    },
    summary: {
      en: 'Derrick and Bole fly at Harry from two sides. He slips away, and they crash into each other.',
      it: 'Derrick e Bole si lanciano su Harry da due parti. Lui sguscia via, e i due si scontrano.',
    },
  },
  derrickHarry: {
    character: 'harry-potter',
    type: {
      en: 'Seeker he tries to hit',
      it: 'Cercatore che cerca di colpire',
    },
    summary: {
      en: 'In the final Derrick goes for Harry with his club raised, but Harry is too fast.',
      it: 'In finale Derrick si lancia su Harry con la mazza alzata, ma Harry è troppo veloce.',
    },
  },
  derrickWood: {
    character: 'oliver-wood',
    type: { en: 'Keeper he hits', it: 'Portiere che colpisce' },
    summary: {
      en: 'Derrick and Bole send the Bludgers at Wood when it is not allowed.',
      it: 'Derrick e Bole mandano i Bolidi contro Baston quando non è permesso.',
    },
  },
  // bole
  boleAlicia: {
    character: 'alicia-spinnet',
    type: {
      en: 'Player he hits with his club',
      it: 'Giocatrice che colpisce con la mazza',
    },
    summary: {
      en: 'Bole hits Alicia in the final, and says that he took her for a Bludger.',
      it: 'Bole colpisce Alicia in finale, e dice di averla scambiata per un Bolide.',
    },
  },
  boleGeorge: {
    character: 'george-weasley',
    type: {
      en: 'Beater who pays him back',
      it: 'Battitore che gliela fa pagare',
    },
    summary: {
      en: 'George elbows Bole in the face for what he did to Alicia.',
      it: 'George dà una gomitata in faccia a Bole per quello che ha fatto ad Alicia.',
    },
  },
  boleDerrick: {
    character: 'derrick',
    type: {
      en: 'Beater he plays the final with',
      it: 'Battitore con cui gioca la finale',
    },
    summary: {
      en: 'Bole and Derrick both fly at Harry, and end up crashing into each other.',
      it: 'Bole e Derrick si lanciano tutti e due su Harry, e finiscono per scontrarsi.',
    },
  },
  boleHarry: {
    character: 'harry-potter',
    type: {
      en: 'Seeker he tries to hit',
      it: 'Cercatore che cerca di colpire',
    },
    summary: {
      en: 'At the end of the match Bole sends a Bludger at Harry. Harry avoids it and catches the Snitch.',
      it: 'Alla fine della partita Bole lancia un Bolide contro Harry. Harry lo schiva e prende il Boccino.',
    },
  },
} satisfies Record<string, Relationship>

const links = azkabanHogwartsLinks

export const azkabanHogwartsRelationships = {
  'professor-kettleburn': [
    {
      ...NOT_SHOWN,
      chapter: 40,
      film: 3,
      value: [links.kettleburnHagrid, links.kettleburnDumbledore],
    },
  ],
  'sir-cadogan': [
    { ...NOT_SHOWN, chapter: 41, value: [links.cadoganHarry] },
    {
      ...NOT_SHOWN,
      chapter: 44,
      value: [links.cadoganFatLady, links.cadoganHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [links.cadoganFatLady, links.cadoganNeville, links.cadoganHarry],
    },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [
        links.cadoganSirius,
        links.cadoganFatLady,
        links.cadoganMcGonagall,
        links.cadoganNeville,
        links.cadoganHarry,
      ],
    },
    {
      ...NOT_SHOWN,
      chapter: 49,
      value: [
        links.cadoganSirius,
        links.cadoganFatLadyBack,
        links.cadoganMcGonagall,
        links.cadoganNeville,
        links.cadoganHarry,
      ],
    },
  ],
  'professor-vector': [
    {
      ...NOT_SHOWN,
      chapter: 47,
      value: [links.vectorHermione, links.vectorRon],
    },
    {
      ...NOT_SHOWN,
      chapter: 56,
      value: [links.vectorHermioneTime, links.vectorRon],
    },
  ],
  'cedric-diggory': [
    { ...NOT_SHOWN, chapter: 44, value: [links.cedricHarry, links.cedricWood] },
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [links.cedricHarryBroom, links.cedricWood],
    },
  ],
  'derek': [{ ...NOT_SHOWN, chapter: 46, value: [links.derekDumbledore] }],
  'cho-chang': [
    {
      ...NOT_SHOWN,
      chapter: 48,
      value: [links.choHarry, links.choDavies, links.choWood],
    },
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [links.choHarryLuck, links.choDavies, links.choWood],
    },
  ],
  'roger-davies': [
    { ...NOT_SHOWN, chapter: 48, value: [links.daviesCho, links.daviesHarry] },
  ],
  'warrington': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [links.warringtonFlint, links.warringtonLee, links.warringtonFred],
    },
  ],
  'montague': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [links.montagueKatie, links.montagueHooch, links.montagueFlint],
    },
  ],
  'derrick': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [links.derrickBole, links.derrickHarry, links.derrickWood],
    },
  ],
  'bole': [
    {
      ...NOT_SHOWN,
      chapter: 50,
      value: [
        links.boleAlicia,
        links.boleGeorge,
        links.boleDerrick,
        links.boleHarry,
      ],
    },
  ],
} satisfies Record<string, Timeline<Relationship[]>>
