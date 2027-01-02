import type { PlaceDossier } from '~/data/types'

import { princePastRelationships } from './half-blood-prince-past.relationships'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The people and places of the memories (#2858):
 * book 6 is chapters 133 to 162, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-sixth-story.md.
 */
export const halfBloodPrincePast: Pick<PotterSaga, 'dossiers' | 'entries'> = {
  entries: [
    // Books: the two sisters visit Snape at the start of the sixth. Films: the sixth shows the street and the house.
    {
      id: 'spinners-end',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 134,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Spinner’s End', it: 'Spinner’s End' },
      summary: {
        en: 'A street of poor brick houses where Severus Snape has a house.',
        it: 'Una strada di povere case di mattoni dove Severus Piton ha una casa.',
      },
      visual: { art: 'spinners-end', tint: 'sand' },
    },
    // Books: Dumbledore says his name before he and Harry enter the memory (quoted). Films: not in the sixth.
    {
      id: 'bob-ogden',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 142,
      untold: NOT_SHOWN.untold,
      name: { en: 'Bob Ogden', it: 'Bob Ogden' },
      summary: {
        en: 'A Ministry of Magic wizard. Dumbledore shows Harry one of his memories.',
        it: 'Un mago del Ministero della Magia. Silente mostra a Harry un suo ricordo.',
      },
      visual: { art: 'bob-ogden', tint: 'teal' },
    },
    // Books: in the memory Dumbledore shows Harry in the sixth (quoted). Films: not in the sixth.
    {
      id: 'morfin-gaunt',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 142,
      untold: NOT_SHOWN.untold,
      name: { en: 'Morfin Gaunt', it: 'Orfin Gaunt' },
      summary: {
        en: 'Marvolo Gaunt’s son. He hated Muggles and could speak to snakes.',
        it: 'Il figlio di Orvoloson Gaunt. Odiava i Babbani e sapeva parlare ai serpenti.',
      },
      visual: { art: 'morfin-gaunt', tint: 'green' },
    },
    // Books: the man riding with her says her name in the memory (quoted). Films: not in the sixth.
    {
      id: 'cecilia',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 142,
      untold: NOT_SHOWN.untold,
      name: { en: 'Cecilia', it: 'Cecilia' },
      summary: {
        en: 'A young Muggle woman who went riding with Tom Riddle’s father.',
        it: 'Una giovane Babbana che andava a cavallo con il padre di Tom Riddle.',
      },
      visual: { art: 'cecilia', tint: 'pink' },
    },
    // Books: in the memory Dumbledore shows Harry in the sixth. Films: not in the sixth. A plain description, not a name anyone says.
    {
      id: 'gaunt-shack',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 142,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Gaunts’ shack', it: 'Baracca dei Gaunt' },
      summary: {
        en: 'A small, dirty house in the woods near Little Hangleton.',
        it: 'Una casa piccola e sporca nel bosco vicino a Little Hangleton.',
      },
      visual: { art: 'gaunt-shack', tint: 'ocher' },
    },
    // Books: Dumbledore names him and shows Harry his memory (quoted). Films: not in the sixth.
    {
      id: 'caractacus-burke',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      untold: NOT_SHOWN.untold,
      name: { en: 'Caractacus Burke', it: 'Caractacus Burke' },
      summary: {
        en: 'One of the founders of the shop Borgin and Burkes.',
        it: 'Uno dei fondatori del negozio Magie Sinister.',
      },
      visual: { art: 'caractacus-burke', tint: 'wine' },
    },
    // Books: the second speaks of an orphanage; Harry sees it in a memory in the sixth, without a name. Films: in a memory in the sixth, which names it Wool’s Orphanage.
    {
      id: 'orphanage',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'The orphanage', it: 'L’orfanotrofio' },
      summary: {
        en: 'The Muggle orphanage where Tom Riddle grew up.',
        it: 'L’orfanotrofio babbano dove è cresciuto Tom Riddle.',
      },
      visual: { art: 'orphanage', tint: 'ice' },
    },
    // Books: in the memory of Dumbledore’s visit in the sixth (quoted). Films: in the cast of the sixth, in the same scene.
    {
      id: 'mrs-cole',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'Mrs Cole', it: 'Signora Cole' },
      summary: {
        en: 'The woman who ran the orphanage where Tom Riddle grew up.',
        it: 'La donna che dirigeva l’orfanotrofio dove è cresciuto Tom Riddle.',
      },
      visual: { art: 'mrs-cole', tint: 'blue' },
    },
    // Books: Mrs Cole says her name in the memory. Films: no naming found in the sixth.
    {
      id: 'martha',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      untold: NOT_SHOWN.untold,
      name: { en: 'Martha', it: 'Martha' },
      summary: {
        en: 'A Muggle who worked at the orphanage where Tom Riddle grew up.',
        it: 'Una Babbana che lavorava nell’orfanotrofio dove è cresciuto Tom Riddle.',
      },
      visual: { art: 'martha', tint: 'yellow' },
    },
    // Books: Mrs Cole speaks of him in the memory. Films: no naming found in the sixth.
    {
      id: 'billy-stubbs',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      untold: NOT_SHOWN.untold,
      name: { en: 'Billy Stubbs', it: 'Billy Stubbs' },
      summary: {
        en: 'A boy who lived at the orphanage with Tom Riddle.',
        it: 'Un bambino che viveva nell’orfanotrofio con Tom Riddle.',
      },
      visual: { art: 'billy-stubbs', tint: 'orange' },
    },
    // Books: Mrs Cole says his name in the memory. Films: no naming found in the sixth.
    {
      id: 'eric-whalley',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      untold: NOT_SHOWN.untold,
      name: { en: 'Eric Whalley', it: 'Eric Whalley' },
      summary: {
        en: 'One of the children at the orphanage in Tom Riddle’s time.',
        it: 'Uno dei bambini dell’orfanotrofio ai tempi di Tom Riddle.',
      },
      visual: { art: 'eric-whalley', tint: 'cyan' },
    },
    // Books: Mrs Cole speaks of her in the memory. Films: only in a scene cut from the sixth.
    {
      id: 'amy-benson',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      untold: NOT_SHOWN.untold,
      name: { en: 'Amy Benson', it: 'Amy Benson' },
      summary: {
        en: 'A girl who lived at the orphanage with Tom Riddle.',
        it: 'Una bambina che viveva nell’orfanotrofio con Tom Riddle.',
      },
      visual: { art: 'amy-benson', tint: 'magenta' },
    },
    // Books: Mrs Cole speaks of him in the memory. Films: only in a scene cut from the sixth.
    {
      id: 'dennis-bishop',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dennis Bishop', it: 'Dennis Bishop' },
      summary: {
        en: 'A boy from the orphanage where Tom Riddle grew up.',
        it: 'Un bambino dell’orfanotrofio dove è cresciuto Tom Riddle.',
      },
      visual: { art: 'dennis-bishop', tint: 'acid' },
    },
    // Books: Mrs Cole speaks of it to Dumbledore in the memory of the sixth. Films: the sixth. A plain description, not a name anyone says.
    {
      id: 'seaside-cave',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 145,
      revealedAtFilm: 6,
      untold: NOT_SHOWN.untold,
      name: { en: 'The cave by the sea', it: 'La caverna sul mare' },
      summary: {
        en: 'A dark cave by the sea.',
        it: 'Una caverna buia in riva al mare.',
      },
      visual: { art: 'seaside-cave', tint: 'azure' },
    },
    // Books: Slughorn calls him by surname in his memory (quoted). Films: seen in the sixth, with no naming found.
    {
      id: 'lestrange-riddles-year',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 149,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Lestrange, Riddle’s schoolmate',
        it: 'Lestrange, compagno di scuola di Riddle',
      },
      summary: {
        en: 'A boy who was at Hogwarts with Tom Riddle.',
        it: 'Un ragazzo che era a Hogwarts con Tom Riddle.',
      },
      visual: { art: 'lestrange-riddles-year', tint: 'violet' },
    },
    // Books: Slughorn calls him by surname in his memory (quoted). Films: seen in the sixth, with no naming found.
    {
      id: 'avery-riddles-year',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 149,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Avery, Riddle’s schoolmate',
        it: 'Avery, compagno di scuola di Riddle',
      },
      summary: {
        en: 'One of the boys around Tom Riddle at Hogwarts.',
        it: 'Uno dei ragazzi intorno a Tom Riddle a Hogwarts.',
      },
      visual: { art: 'avery-riddles-year', tint: 'flamingo' },
    },
    // Books: Dumbledore shows Harry her memory in the sixth (quoted). Films: not in the sixth.
    {
      id: 'hokey',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 152,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hokey', it: 'Hokey' },
      summary: {
        en: 'A tiny and very old house-elf who served Hepzibah Smith.',
        it: 'Un’elfa domestica minuscola e molto vecchia, al servizio di Hepzibah Smith.',
      },
      visual: { art: 'hokey', tint: 'sand' },
    },
    // Books: in the memory of her house-elf in the sixth (quoted). Films: not in the sixth.
    {
      id: 'hepzibah-smith',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 152,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hepzibah Smith', it: 'Hepzibah Smith' },
      summary: {
        en: 'A rich old witch who collected precious objects.',
        it: 'Una strega anziana e ricca che collezionava oggetti preziosi.',
      },
      visual: { art: 'hepzibah-smith', tint: 'pink' },
    },
    // Books: in Hokey’s memory in the sixth. Films: not in the sixth. A plain description, not a name anyone says.
    {
      id: 'hepzibah-smiths-house',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 152,
      untold: NOT_SHOWN.untold,
      name: { en: 'Hepzibah Smith’s house', it: 'Casa di Hepzibah Smith' },
      summary: {
        en: 'The house of a rich collector, full of her things.',
        it: 'La casa di una ricca collezionista, piena delle sue cose.',
      },
      visual: { art: 'hepzibah-smiths-house', tint: 'yellow' },
    },
    // Books: Dumbledore says the name to Voldemort in a memory (quoted). Films: not in the sixth.
    {
      id: 'rosier-riddles-circle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 152,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Rosier, early follower of Voldemort',
        it: 'Rosier, tra i primi seguaci di Voldemort',
      },
      summary: {
        en: 'Someone who followed Lord Voldemort in the early years.',
        it: 'Una persona che seguiva Lord Voldemort nei primi anni.',
      },
      visual: { art: 'rosier-riddles-circle', tint: 'ocher' },
    },
    // Books: Dumbledore says the name to Voldemort in a memory (quoted). Films: not in the sixth.
    {
      id: 'mulciber-riddles-circle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 152,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Mulciber, early follower of Voldemort',
        it: 'Mulciber, tra i primi seguaci di Voldemort',
      },
      summary: {
        en: 'One of the people around Lord Voldemort in the early years.',
        it: 'Una delle persone intorno a Lord Voldemort nei primi anni.',
      },
      visual: { art: 'mulciber-riddles-circle', tint: 'teal' },
    },
    // Books: Hermione says her name to Harry in the sixth. Films: not in the sixth.
    {
      id: 'eileen-prince',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 157,
      untold: NOT_SHOWN.untold,
      name: { en: 'Eileen Prince', it: 'Eileen Prince' },
      summary: {
        en: 'A witch who was captain of the Hogwarts Gobstones team as a student.',
        it: 'Una strega che da studentessa era capitana della squadra di Gobbiglie di Hogwarts.',
      },
      visual: { art: 'eileen-prince', tint: 'green' },
      // The word is in many texts.
      shortNames: { drop: ['Prince'] },
    },
    // Books: Hermione says his name to Harry at the end of the sixth (quoted). Films: not in the sixth.
    {
      id: 'tobias-snape',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 162,
      untold: NOT_SHOWN.untold,
      name: { en: 'Tobias Snape', it: 'Tobias Piton' },
      summary: {
        en: 'A Muggle who married the witch Eileen Prince. Severus Snape is their son.',
        it: 'Un Babbano che sposò la strega Eileen Prince. Severus Piton è loro figlio.',
      },
      visual: { art: 'tobias-snape', tint: 'blue' },
    },
  ],
  dossiers: {
    'bob-ogden': {
      relationships: princePastRelationships['bob-ogden'],
      role: {
        en: 'Head of the Magical Law Enforcement Squad',
        it: 'Capo della Squadra Speciale Magica',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'He goes to the Gaunts’ shack to call Morfin to a hearing for attacking a Muggle.',
        it: 'Va alla baracca dei Gaunt per convocare Orfin a un’udienza: ha aggredito un Babbano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 142, value: 'deceased' }],
    },
    'morfin-gaunt': {
      relationships: princePastRelationships['morfin-gaunt'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: {
            en: 'Marvolo Gaunt’s son, sent to Azkaban for three years',
            it: 'Figlio di Orvoloson Gaunt, mandato ad Azkaban per tre anni',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 149,
          value: {
            en: 'Marvolo Gaunt’s son, blamed for murders that Tom Riddle committed',
            it: 'Figlio di Orvoloson Gaunt, incolpato di omicidi commessi da Tom Riddle',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: { en: 'The Gaunt family', it: 'Famiglia Gaunt' },
        },
      ],
      log: {
        en: 'In a memory he meets Bob Ogden outside the shack, with a wand in one hand and a knife in the other.',
        it: 'In un ricordo affronta Bob Ogden davanti alla baracca, con la bacchetta in una mano e un coltello nell’altra.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 142, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 149, value: 'deceased' },
      ],
    },
    'cecilia': {
      relationships: princePastRelationships.cecilia,
      role: {
        en: 'Companion of Tom Riddle’s father',
        it: 'Compagna del padre di Tom Riddle',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 142,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She rides past the Gaunts’ shack, and says that it is an eyesore.',
        it: 'Passa a cavallo davanti alla baracca dei Gaunt, e dice che è un pugno in un occhio.',
      },
      status: [{ ...NOT_SHOWN, chapter: 142, value: 'unknown' }],
    },
    'caractacus-burke': {
      relationships: princePastRelationships['caractacus-burke'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: {
            en: 'Co-founder of Borgin and Burkes',
            it: 'Cofondatore di Magie Sinister',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 152,
          value: {
            en: 'Co-founder of Borgin and Burkes, who gave Tom Riddle a job',
            it: 'Cofondatore di Magie Sinister, che diede un lavoro a Tom Riddle',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: { en: 'Borgin and Burkes', it: 'Magie Sinister' },
        },
      ],
      log: {
        en: 'In a memory he tells how he bought a precious locket from a poor young witch for only ten Galleons.',
        it: 'In un ricordo racconta di aver comprato un medaglione prezioso da una giovane strega povera, per soli dieci galeoni.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, value: 'unknown' }],
    },
    'mrs-cole': {
      relationships: princePastRelationships['mrs-cole'],
      role: {
        en: 'Matron of the orphanage',
        it: 'Direttrice dell’orfanotrofio',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          film: 6,
          value: { en: 'The orphanage', it: 'L’orfanotrofio' },
        },
      ],
      log: {
        en: 'She tells Dumbledore that nasty things have happened to the other children, then takes him to Tom.',
        it: 'Dice a Silente che agli altri bambini sono successe cose brutte, poi lo accompagna da Tom.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, film: 6, value: 'unknown' }],
    },
    'martha': {
      relationships: princePastRelationships.martha,
      role: { en: 'Helper at the orphanage', it: 'Aiutante dell’orfanotrofio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: { en: 'The orphanage', it: 'L’orfanotrofio' },
        },
      ],
      log: {
        en: 'She is looking after the children who have chicken pox when Dumbledore visits.',
        it: 'Quando arriva Silente, si sta occupando dei bambini che hanno la varicella.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, value: 'unknown' }],
    },
    'billy-stubbs': {
      relationships: princePastRelationships['billy-stubbs'],
      role: { en: 'Child at the orphanage', it: 'Bambino dell’orfanotrofio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: { en: 'The orphanage', it: 'L’orfanotrofio' },
        },
      ],
      log: {
        en: 'He argued with Tom, and the next day his rabbit was found hanging from the rafters.',
        it: 'Litigò con Tom, e il giorno dopo il suo coniglio fu trovato impiccato alle travi.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, value: 'unknown' }],
    },
    'eric-whalley': {
      relationships: princePastRelationships['eric-whalley'],
      role: { en: 'Child at the orphanage', it: 'Bambino dell’orfanotrofio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: { en: 'The orphanage', it: 'L’orfanotrofio' },
        },
      ],
      log: {
        en: 'He has chicken pox when Dumbledore visits.',
        it: 'Quando arriva Silente, ha la varicella.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, value: 'unknown' }],
    },
    'amy-benson': {
      relationships: princePastRelationships['amy-benson'],
      role: { en: 'Child at the orphanage', it: 'Bambina dell’orfanotrofio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: { en: 'The orphanage', it: 'L’orfanotrofio' },
        },
      ],
      log: {
        en: 'Mrs Cole says that she was never the same after she went into a cave with Tom.',
        it: 'La signora Cole dice che non fu più la stessa dopo essere entrata in una caverna con Tom.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, value: 'unknown' }],
    },
    'dennis-bishop': {
      relationships: princePastRelationships['dennis-bishop'],
      role: { en: 'Child at the orphanage', it: 'Bambino dell’orfanotrofio' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 145,
          value: { en: 'The orphanage', it: 'L’orfanotrofio' },
        },
      ],
      log: {
        en: 'On an outing to the sea he went into a cave with Tom and Amy, and would not say what happened.',
        it: 'Durante una gita al mare entrò in una caverna con Tom e Amy, e non volle dire che cosa era successo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 145, value: 'unknown' }],
    },
    'lestrange-riddles-year': {
      relationships: princePastRelationships['lestrange-riddles-year'],
      role: {
        en: 'Hogwarts student in Tom Riddle’s time',
        it: 'Studente di Hogwarts ai tempi di Tom Riddle',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 149,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'In a memory, Slughorn wants his essay by the next day, or he will give him detention.',
        it: 'In un ricordo Lumacorno vuole il suo tema entro il giorno dopo, altrimenti lo metterà in punizione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 149, value: 'unknown' }],
    },
    'avery-riddles-year': {
      relationships: princePastRelationships['avery-riddles-year'],
      role: {
        en: 'Hogwarts student in Tom Riddle’s time',
        it: 'Studente di Hogwarts ai tempi di Tom Riddle',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 149,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'In a memory, Slughorn reminds him too that his essay is late.',
        it: 'In un ricordo Lumacorno ricorda anche a lui che il suo tema è in ritardo.',
      },
      status: [{ ...NOT_SHOWN, chapter: 149, value: 'unknown' }],
    },
    'hokey': {
      relationships: princePastRelationships.hokey,
      role: {
        en: 'Hepzibah Smith’s house-elf, blamed for her death',
        it: 'Elfa domestica di Hepzibah Smith, incolpata della sua morte',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 152,
          value: { en: 'Hepzibah Smith', it: 'Hepzibah Smith' },
        },
      ],
      log: {
        en: 'She believed that she had poisoned Hepzibah by mistake, because Tom Riddle had changed her memory.',
        it: 'Credeva di aver avvelenato Hepzibah per errore, perché Tom Riddle le aveva modificato la memoria.',
      },
      status: [{ ...NOT_SHOWN, chapter: 152, value: 'deceased' }],
    },
    'hepzibah-smith': {
      relationships: princePastRelationships['hepzibah-smith'],
      role: {
        en: 'Collector, poisoned by Tom Riddle',
        it: 'Collezionista, avvelenata da Tom Riddle',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 152,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She shows Tom Riddle a cup that was Hufflepuff’s and a locket that was Slytherin’s. Two days later she is dead.',
        it: 'Mostra a Tom Riddle una coppa che era di Tassorosso e un medaglione che era di Serpeverde. Due giorni dopo è morta.',
      },
      status: [{ ...NOT_SHOWN, chapter: 152, value: 'deceased' }],
    },
    'rosier-riddles-circle': {
      relationships: princePastRelationships['rosier-riddles-circle'],
      role: {
        en: 'Early follower of Lord Voldemort',
        it: 'Tra i primi seguaci di Lord Voldemort',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 152,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Dumbledore knows that Rosier is waiting at the Hog’s Head while Voldemort asks him for a teaching post.',
        it: 'Silente sa che Rosier aspetta alla Testa di Porco mentre Voldemort gli chiede un posto da insegnante.',
      },
      status: [{ ...NOT_SHOWN, chapter: 152, value: 'unknown' }],
    },
    'mulciber-riddles-circle': {
      relationships: princePastRelationships['mulciber-riddles-circle'],
      role: {
        en: 'Early follower of Lord Voldemort',
        it: 'Tra i primi seguaci di Lord Voldemort',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 152,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'Dumbledore names Mulciber among those who came to Hogsmeade with Voldemort.',
        it: 'Silente fa il nome di Mulciber tra chi è venuto a Hogsmeade con Voldemort.',
      },
      status: [{ ...NOT_SHOWN, chapter: 152, value: 'unknown' }],
    },
    'eileen-prince': {
      relationships: princePastRelationships['eileen-prince'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 157,
          value: {
            en: 'Captain of the Hogwarts Gobstones team',
            it: 'Capitana della squadra di Gobbiglie di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 162,
          value: { en: 'Severus Snape’s mother', it: 'Madre di Severus Piton' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 157,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 162,
          value: { en: 'The Snape family', it: 'Famiglia Piton' },
        },
      ],
      log: {
        en: 'Hermione comes across her name and tells Harry about her.',
        it: 'Hermione si imbatte nel suo nome e ne parla a Harry.',
      },
      status: [{ ...NOT_SHOWN, chapter: 157, value: 'unknown' }],
    },
    'tobias-snape': {
      relationships: princePastRelationships['tobias-snape'],
      role: { en: 'Severus Snape’s father', it: 'Padre di Severus Piton' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 162,
          value: { en: 'The Snape family', it: 'Famiglia Piton' },
        },
      ],
      log: {
        en: 'Hermione finds the notice of his marriage in an old newspaper.',
        it: 'Hermione trova l’annuncio del suo matrimonio in un vecchio giornale.',
      },
      status: [{ ...NOT_SHOWN, chapter: 162, value: 'unknown' }],
    },
  },
}

export const HALF_BLOOD_PRINCE_PAST_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'spinners-end': {
    form: 'street',
    region: 'elsewhere',
    landmark: {
      en: 'The rows of brick houses',
      it: 'Le file di case di mattoni',
    },
    log: {
      en: 'Narcissa Malfoy and her sister Bellatrix come here to see Snape.',
      it: 'Narcissa Malfoy e la sorella Bellatrix vengono qui per vedere Piton.',
    },
    filedHere: [],
  },
  'gaunt-shack': {
    form: 'hut',
    region: 'elsewhere',
    landmark: {
      en: 'The snake nailed to the door',
      it: 'Il serpente inchiodato alla porta',
    },
    log: {
      en: 'Dumbledore and Harry see it in a memory, when Marvolo Gaunt lived here with his two children.',
      it: 'Silente e Harry la vedono in un ricordo, quando Orvoloson Gaunt ci viveva con i due figli.',
    },
    filedHere: ['bob-ogden', 'morfin-gaunt', 'merope-gaunt', 'cecilia'],
  },
  'orphanage': {
    form: 'building',
    region: 'london',
    landmark: { en: 'The front gate', it: 'Il cancello d’ingresso' },
    log: {
      en: 'In a memory, the young Dumbledore comes here to tell Tom Riddle about Hogwarts.',
      it: 'In un ricordo Silente, da giovane, viene qui per parlare a Tom Riddle di Hogwarts.',
    },
    filedHere: [
      'mrs-cole',
      'martha',
      'billy-stubbs',
      'eric-whalley',
      'amy-benson',
      'dennis-bishop',
    ],
  },
  'seaside-cave': {
    form: 'cave',
    region: 'elsewhere',
    landmark: { en: 'The sea outside', it: 'Il mare all’esterno' },
    log: {
      en: 'This cave is linked to Tom Riddle’s childhood at the orphanage.',
      it: 'Questa caverna è legata all’infanzia di Tom Riddle all’orfanotrofio.',
    },
    filedHere: [],
  },
  'hepzibah-smiths-house': {
    form: 'house',
    region: 'elsewhere',
    landmark: {
      en: 'The crowded sitting room',
      it: 'Il salotto pieno di oggetti',
    },
    log: {
      en: 'Tom Riddle comes here to buy things for Borgin and Burkes, and brings Hepzibah flowers.',
      it: 'Tom Riddle viene qui a fare acquisti per Magie Sinister, e porta dei fiori a Hepzibah.',
    },
    filedHere: ['hokey', 'hepzibah-smith'],
  },
}
