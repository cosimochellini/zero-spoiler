import type { PlaceDossier } from '~/data/types'

import { hogwartsRelationships } from './chamber-of-secrets-hogwarts.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningLaterRelationships } from './goblet-of-fire-returning-later.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The staff, the ghosts, the founders and the rooms of Hogwarts the second
 * story brings in (#2680). Gates and what is still open:
 * docs/content-provenance/harry-potter-second-story.md.
 */
export const chamberOfSecretsHogwarts: Pick<
  PotterSaga,
  'dossiers' | 'entries'
> = {
  entries: [
    // Books: Nick reads his letter, and he comes to the party. Films: the party is not in the second one.
    {
      id: 'patrick-delaney-podmore',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Sir Patrick Delaney-Podmore',
        it: 'Sir Patrick Delaney-Podmore',
      },
      summary: {
        en: 'A ghost who leads the Headless Hunt.',
        it: 'Un fantasma che guida la Caccia dei Senzatesta.',
      },
      visual: { art: 'patrick-delaney-podmore', tint: 'ocher' },
    },
    // Books: Nick names her at the party. Films: the party is not in the second one.
    {
      id: 'wailing-widow',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      untold: NOT_SHOWN.untold,
      name: { en: 'The Wailing Widow', it: 'Vedova Velata' },
      summary: { en: 'A ghost from Kent.', it: 'Un fantasma del Kent.' },
      visual: { art: 'wailing-widow', tint: 'lavender' },
    },
    // Books: Hermione would rather not meet her at the party. Films: in her bathroom.
    {
      id: 'moaning-myrtle',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Moaning Myrtle', it: 'Mirtilla Malcontenta' },
      summary: {
        en: 'The ghost of a girl, who haunts a bathroom at Hogwarts.',
        it: 'Il fantasma di una ragazza, che infesta un bagno di Hogwarts.',
      },
      visual: { art: 'moaning-myrtle', tint: 'cyan' },
    },
    // Books: his lesson on the legend; the first one names him in narration only. Films: McGonagall gives that lesson in the second one.
    {
      id: 'professor-binns',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 26,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Binns', it: 'Professor Rüf' },
      summary: {
        en: 'The only ghost who teaches at Hogwarts.',
        it: 'L’unico fantasma che insegna a Hogwarts.',
      },
      visual: { art: 'professor-binns', tint: 'sand' },
    },
    // Books: Binns names the founders. Films: McGonagall names them. Show: no source read has the founder named in episodes 1 and 2.
    {
      id: 'godric-gryffindor',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 26,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      // The house’s name too, which is told long before its founder’s.
      shortNames: { drop: ['Gryffindor', 'Grifondoro'] },
      name: { en: 'Godric Gryffindor', it: 'Godric Grifondoro' },
      summary: {
        en: 'One of the four founders of Hogwarts.',
        it: 'Uno dei quattro fondatori di Hogwarts.',
      },
      visual: { art: 'godric-gryffindor', tint: 'red' },
    },
    // The same lesson, in each medium.
    {
      id: 'helga-hufflepuff',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 26,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      // The house’s name too, which is told long before its founder’s.
      shortNames: { drop: ['Hufflepuff', 'Tassorosso'] },
      name: { en: 'Helga Hufflepuff', it: 'Tosca Tassorosso' },
      summary: {
        en: 'One of the four founders of Hogwarts.',
        it: 'Una dei quattro fondatori di Hogwarts.',
      },
      visual: { art: 'helga-hufflepuff', tint: 'yellow' },
    },
    // The same lesson, in each medium.
    {
      id: 'rowena-ravenclaw',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 26,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      // The house’s name too, which is told long before its founder’s.
      shortNames: { drop: ['Ravenclaw', 'Corvonero'] },
      name: { en: 'Rowena Ravenclaw', it: 'Cosetta Corvonero' },
      summary: {
        en: 'One of the four founders of Hogwarts.',
        it: 'Una dei quattro fondatori di Hogwarts.',
      },
      visual: { art: 'rowena-ravenclaw', tint: 'blue' },
    },
    // The same lesson, in each medium.
    {
      id: 'salazar-slytherin',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 26,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      // The house’s name too, which is told long before its founder’s.
      shortNames: { drop: ['Slytherin', 'Serpeverde'] },
      name: { en: 'Salazar Slytherin', it: 'Salazar Serpeverde' },
      summary: {
        en: 'The founder of Hogwarts who fell out with the other three.',
        it: 'Il fondatore di Hogwarts che litigò con gli altri tre.',
      },
      visual: { art: 'salazar-slytherin', tint: 'acid' },
    },
    // Books: she hands Hermione the book of potions; the first one names her in narration only. Films: she is in the second one, which does not say who she is.
    {
      id: 'madam-pince',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 27,
      untold: NOT_SHOWN.untold,
      name: { en: 'Madam Pince', it: 'Madama Pince' },
      summary: {
        en: 'The librarian of Hogwarts.',
        it: 'La bibliotecaria di Hogwarts.',
      },
      visual: { art: 'madam-pince', tint: 'violet' },
    },
    // Books: with Flitwick after the double attack. Films: only an unnamed teacher at the table of the first one.
    {
      id: 'professor-sinistra',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 28,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Sinistra', it: 'Professoressa Sinistra' },
      summary: {
        en: 'A teacher of Astronomy at Hogwarts.',
        it: 'Un’insegnante di Astronomia a Hogwarts.',
      },
      visual: { art: 'professor-sinistra', tint: 'blue' },
    },
    // Books: Riddle says his name in the memory. Films: glimpsed in the memory, and in the cast.
    {
      id: 'professor-dippet',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 30,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Professor Dippet', it: 'Professor Dippet' },
      // Another name, held to the chapter that tells it.
      shortNames: {
        add: [
          {
            episode: NOT_SHOWN.episode,
            chapter: 152,
            name: { en: 'Armando', it: 'Armando' },
          },
        ],
      },
      summary: {
        en: 'The headmaster of Hogwarts fifty years ago.',
        it: 'Il preside di Hogwarts di cinquant’anni fa.',
      },
      visual: { art: 'professor-dippet', tint: 'teal' },
    },
    // Books: Snape says what tree the car has hit. Films: he does the same.
    {
      id: 'whomping-willow',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 22,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Whomping Willow', it: 'Platano Picchiatore' },
      summary: {
        en: 'A tree in the grounds of Hogwarts that hits whatever comes near.',
        it: 'Un albero nel parco di Hogwarts che colpisce qualunque cosa si avvicini.',
      },
      visual: { art: 'whomping-willow', tint: 'green' },
    },
    // Books: Snape brings them. Films: Filch brings them.
    {
      id: 'snapes-office',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 22,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Snape’s office', it: 'Ufficio di Piton' },
      summary: {
        en: 'The dark room where Snape works.',
        it: 'La stanza buia dove lavora Piton.',
      },
      visual: { art: 'snapes-office', tint: 'teal' },
    },
    // Books: Professor Sprout names it before the lesson. Films: the same lesson.
    {
      id: 'greenhouse-three',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 23,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Greenhouse Three', it: 'Serra numero tre' },
      summary: {
        en: 'A Hogwarts greenhouse with dangerous plants.',
        it: 'Una serra di Hogwarts con piante pericolose.',
      },
      visual: { art: 'greenhouse-three', tint: 'acid' },
    },
    // Books: Filch brings Harry in for the mud on the floor. Films: not in the second one.
    {
      id: 'filchs-office',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      untold: NOT_SHOWN.untold,
      name: { en: 'Filch’s office', it: 'Ufficio di Gazza' },
      summary: {
        en: 'The room where Filch deals with students in trouble.',
        it: 'La stanza dove Gazza si occupa degli studenti da punire.',
      },
      visual: { art: 'filchs-office', tint: 'sand' },
    },
    // Books: after Nick’s party. Films: the same night.
    {
      id: 'second-floor-corridor',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 25,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Second-floor corridor', it: 'Corridoio del secondo piano' },
      summary: {
        en: 'A Hogwarts corridor with a message written on the wall.',
        it: 'Un corridoio di Hogwarts con una scritta sul muro.',
      },
      visual: { art: 'second-floor-corridor', tint: 'wine' },
    },
    // Books: Lockhart offers it to Dumbledore after the first attack. Films: Harry’s detention.
    {
      id: 'lockharts-office',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 26,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Lockhart’s office', it: 'Ufficio di Allock' },
      summary: {
        en: 'The room where Lockhart works in Harry’s second year, full of pictures of himself.',
        it: 'La stanza dove lavora Allock durante il secondo anno di Harry, piena di sue fotografie.',
      },
      visual: { art: 'lockharts-office', tint: 'magenta' },
    },
    // Books: the three choose it for the potion. Films: the same plan.
    {
      id: 'moaning-myrtles-bathroom',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 27,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: {
        en: 'Moaning Myrtle’s bathroom',
        it: 'Bagno di Mirtilla Malcontenta',
      },
      summary: {
        en: 'A girls’ bathroom at Hogwarts that nobody wants to use.',
        it: 'Un bagno delle ragazze di Hogwarts che nessuno vuole usare.',
      },
      visual: { art: 'moaning-myrtles-bathroom', tint: 'cyan' },
    },
    // Books: after the double attack. Films: the same scene.
    {
      id: 'headmasters-office',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 29,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Dumbledore’s office', it: 'Ufficio di Silente' },
      summary: {
        en: 'The round room where the headmaster of Hogwarts works.',
        it: 'La stanza rotonda dove lavora il preside di Hogwarts.',
      },
      visual: { art: 'headmasters-office', tint: 'lavender' },
    },
    // Books: on Christmas Day. Films: the same plan.
    {
      id: 'slytherin-common-room',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 29,
      revealedAtFilm: 2,
      untold: NOT_SHOWN.untold,
      name: { en: 'Slytherin common room', it: 'Sala comune di Serpeverde' },
      summary: {
        en: 'The room under Hogwarts where the Slytherin students spend their free time.',
        it: 'La stanza sotto Hogwarts dove gli studenti di Serpeverde passano il tempo libero.',
      },
      visual: { art: 'slytherin-common-room', tint: 'teal' },
    },
    // Books: after the Chamber. Films: no source read names it in the second one.
    {
      id: 'mcgonagalls-office',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 34,
      untold: NOT_SHOWN.untold,
      name: { en: 'McGonagall’s office', it: 'Ufficio della McGranitt' },
      summary: {
        en: 'The room where McGonagall works.',
        it: 'La stanza dove lavora la McGranitt.',
      },
      visual: { art: 'mcgonagalls-office', tint: 'red' },
    },
  ],
  dossiers: {
    'patrick-delaney-podmore': {
      chronicle: chamberOfSecretsChronicles['patrick-delaney-podmore'],
      relationships: hogwartsRelationships['patrick-delaney-podmore'],
      role: {
        en: 'Leader of the Headless Hunt',
        it: 'Capo della Caccia dei Senzatesta',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 25,
          value: { en: 'The Headless Hunt', it: 'Caccia dei Senzatesta' },
        },
      ],
      log: {
        en: 'He does not let Nearly Headless Nick join, because his head is not fully cut off.',
        it: 'Non accetta Nick-Quasi-Senza-Testa, perché la sua testa non è del tutto staccata.',
      },
      status: [{ ...NOT_SHOWN, chapter: 25, value: 'deceased' }],
    },
    'wailing-widow': {
      chronicle: chamberOfSecretsChronicles['wailing-widow'],
      relationships: hogwartsRelationships['wailing-widow'],
      role: { en: 'Ghost', it: 'Fantasma' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 25,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'She comes a long way for the party of Nearly Headless Nick.',
        it: 'Viene da lontano per la festa di Nick-Quasi-Senza-Testa.',
      },
      status: [{ ...NOT_SHOWN, chapter: 25, value: 'deceased' }],
    },
    'moaning-myrtle': {
      chronicle: [
        ...chamberOfSecretsChronicles['moaning-myrtle'],
        ...gobletOfFireChronicles['moaning-myrtle'],
      ],
      relationships: [
        ...hogwartsRelationships['moaning-myrtle'],
        ...gobletReturningLaterRelationships['moaning-myrtle'],
        ...princeReturningLaterRelationships['moaning-myrtle'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 25,
          film: 2,
          value: {
            en: 'Ghost of a Hogwarts bathroom',
            it: 'Fantasma di un bagno di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 33,
          film: 2,
          value: {
            en: 'Ghost of the girl who died when the Chamber of Secrets was first opened',
            it: 'Fantasma della ragazza morta quando la Camera dei Segreti fu aperta la prima volta',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 25,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She cries a lot, and is easily hurt by what people say.',
        it: 'Piange spesso, e si offende facilmente per quello che dicono gli altri.',
      },
      status: [{ ...NOT_SHOWN, chapter: 25, film: 2, value: 'deceased' }],
    },
    'professor-binns': {
      chronicle: chamberOfSecretsChronicles['professor-binns'],
      relationships: hogwartsRelationships['professor-binns'],
      role: {
        en: 'History of Magic teacher',
        it: 'Insegnante di Storia della Magia',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 26,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Hermione makes him tell the class the legend of the Chamber of Secrets.',
        it: 'Hermione gli fa raccontare alla classe la leggenda della Camera dei Segreti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 26, value: 'deceased' }],
    },
    'godric-gryffindor': {
      chronicle: chamberOfSecretsChronicles['godric-gryffindor'],
      relationships: hogwartsRelationships['godric-gryffindor'],
      role: { en: 'Founder of Gryffindor', it: 'Fondatore di Grifondoro' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 26,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He started the school with three others, about a thousand years ago.',
        it: 'Ha creato la scuola con altri tre, circa mille anni fa.',
      },
      status: [{ ...NOT_SHOWN, chapter: 26, film: 2, value: 'deceased' }],
    },
    'helga-hufflepuff': {
      chronicle: chamberOfSecretsChronicles['helga-hufflepuff'],
      relationships: [
        ...hogwartsRelationships['helga-hufflepuff'],
        ...princeReturningLaterRelationships['helga-hufflepuff'],
      ],
      role: { en: 'Founder of Hufflepuff', it: 'Fondatrice di Tassorosso' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 26,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'One of the four houses of the school has her name.',
        it: 'Una delle quattro case della scuola porta il suo nome.',
      },
      status: [{ ...NOT_SHOWN, chapter: 26, film: 2, value: 'deceased' }],
    },
    'rowena-ravenclaw': {
      chronicle: chamberOfSecretsChronicles['rowena-ravenclaw'],
      relationships: hogwartsRelationships['rowena-ravenclaw'],
      role: { en: 'Founder of Ravenclaw', it: 'Fondatrice di Corvonero' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 26,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Her house is one of the four at the school.',
        it: 'La sua casa è una delle quattro della scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 26, film: 2, value: 'deceased' }],
    },
    'salazar-slytherin': {
      chronicle: chamberOfSecretsChronicles['salazar-slytherin'],
      relationships: [
        ...hogwartsRelationships['salazar-slytherin'],
        ...princeReturningLaterRelationships['salazar-slytherin'],
      ],
      role: { en: 'Founder of Slytherin', it: 'Fondatore di Serpeverde' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 26,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He did not want Muggle-born students in the school. The legend says that he built the Chamber of Secrets.',
        it: 'Non voleva nella scuola studenti nati babbani. La leggenda dice che costruì la Camera dei Segreti.',
      },
      status: [{ ...NOT_SHOWN, chapter: 26, film: 2, value: 'deceased' }],
    },
    'madam-pince': {
      chronicle: chamberOfSecretsChronicles['madam-pince'],
      relationships: [
        ...hogwartsRelationships['madam-pince'],
        ...princeReturningLaterRelationships['madam-pince'],
      ],
      role: { en: 'Librarian of Hogwarts', it: 'Bibliotecaria di Hogwarts' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 27,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She keeps a close eye on the books.',
        it: 'Tiene d’occhio i libri con molta attenzione.',
      },
      status: [{ ...NOT_SHOWN, chapter: 27, value: 'alive' }],
    },
    'professor-sinistra': {
      chronicle: chamberOfSecretsChronicles['professor-sinistra'],
      relationships: hogwartsRelationships['professor-sinistra'],
      role: { en: 'Astronomy teacher', it: 'Insegnante di Astronomia' },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 28,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She helps to carry a petrified student to the hospital wing.',
        it: 'Aiuta a portare in infermeria uno studente pietrificato.',
      },
      status: [{ ...NOT_SHOWN, chapter: 28, value: 'alive' }],
    },
    'professor-dippet': {
      chronicle: [
        ...chamberOfSecretsChronicles['professor-dippet'],
        ...orderOfThePhoenixChronicles['professor-dippet'],
      ],
      relationships: [
        ...hogwartsRelationships['professor-dippet'],
        ...princeReturningLaterRelationships['professor-dippet'],
      ],
      role: {
        en: 'Headmaster of Hogwarts fifty years ago',
        it: 'Preside di Hogwarts cinquant’anni fa',
      },
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 30,
          film: 2,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'Harry sees him in a memory kept in a diary.',
        it: 'Harry lo vede in un ricordo custodito in un diario.',
      },
      status: [{ ...NOT_SHOWN, chapter: 30, film: 2, value: 'unknown' }],
      epithet: [
        {
          ...NOT_SHOWN,
          chapter: 152,
          value: { en: 'Armando Dippet', it: 'Armando Dippet' },
        },
      ],
    },
  },
}

/** What each of these places is, and who is first met there. */
export const CHAMBER_OF_SECRETS_HOGWARTS_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'whomping-willow': {
    form: 'tree',
    region: 'school-grounds',
    landmark: {
      en: 'The branches that move like fists',
      it: 'I rami che si muovono come pugni',
    },
    log: {
      en: 'Ron and Harry crash a flying car into it.',
      it: 'Ron e Harry ci finiscono contro con una macchina volante.',
    },
    filedHere: [],
  },
  'snapes-office': {
    form: 'office',
    region: 'school-grounds',
    landmark: {
      en: 'The jars on the shelves',
      it: 'I barattoli sugli scaffali',
    },
    log: {
      en: 'Harry and Ron are taken here after they crash the car.',
      it: 'Harry e Ron vengono portati qui dopo l’incidente con la macchina.',
    },
    filedHere: [],
  },
  'greenhouse-three': {
    form: 'greenhouse',
    region: 'school-grounds',
    landmark: {
      en: 'The pots with the Mandrakes',
      it: 'I vasi con le mandragole',
    },
    log: {
      en: 'The second-years learn to repot Mandrakes here.',
      it: 'Gli studenti del secondo anno imparano qui a rinvasare le mandragole.',
    },
    filedHere: [],
  },
  'filchs-office': {
    form: 'office',
    region: 'school-grounds',
    landmark: {
      en: 'The drawers full of notes on badly behaved students',
      it: 'I cassetti pieni di appunti sugli studenti indisciplinati',
    },
    log: {
      en: 'Harry finds a letter here about a course in magic by post.',
      it: 'Harry trova qui una lettera su un corso di magia per corrispondenza.',
    },
    filedHere: [],
  },
  'second-floor-corridor': {
    form: 'corridor',
    region: 'school-grounds',
    landmark: { en: 'The words on the wall', it: 'Le parole sul muro' },
    log: {
      en: 'On Halloween night, the message says that the Chamber of Secrets has been opened.',
      it: 'La notte di Halloween, la scritta dice che la Camera dei Segreti è stata aperta.',
    },
    filedHere: [],
  },
  'lockharts-office': {
    form: 'office',
    region: 'school-grounds',
    landmark: {
      en: 'The portraits that smile',
      it: 'I ritratti che sorridono',
    },
    log: {
      en: 'Harry helps him here with letters from his admirers.',
      it: 'Harry lo aiuta qui con le lettere degli ammiratori.',
    },
    filedHere: [],
  },
  'moaning-myrtles-bathroom': {
    form: 'bathroom',
    region: 'school-grounds',
    landmark: {
      en: 'The large cracked mirror',
      it: 'Il grande specchio crepato',
    },
    log: {
      en: 'Harry, Ron and Hermione brew a potion here in secret.',
      it: 'Harry, Ron e Hermione preparano qui una pozione di nascosto.',
    },
    filedHere: [],
  },
  'headmasters-office': {
    form: 'office',
    region: 'school-grounds',
    landmark: {
      en: 'The statue at the entrance',
      it: 'La statua all’ingresso',
    },
    log: {
      en: 'McGonagall brings Harry here after two more victims are found.',
      it: 'La McGranitt porta qui Harry dopo che vengono trovate altre due vittime.',
    },
    filedHere: ['professor-dippet', 'fawkes'],
    // Only the book has the memory start in this room.
    filedHereIn: { 'professor-dippet': 'chapter' },
  },
  'slytherin-common-room': {
    form: 'room',
    region: 'school-grounds',
    landmark: { en: 'The green lamps', it: 'Le lampade verdi' },
    log: {
      en: 'Harry and Ron get in with the faces of Goyle and Crabbe.',
      it: 'Harry e Ron ci entrano con le facce di Goyle e Tiger.',
    },
    filedHere: [],
  },
  'mcgonagalls-office': {
    form: 'office',
    region: 'school-grounds',
    landmark: { en: 'The door', it: 'La porta' },
    log: {
      en: 'Harry comes here with Ron at the end of a long night.',
      it: 'Harry arriva qui con Ron alla fine di una lunga notte.',
    },
    filedHere: [],
  },
}
