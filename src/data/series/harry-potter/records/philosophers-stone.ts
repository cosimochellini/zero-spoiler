import type {
  Affiliation,
  LocalizedText,
  PlaceDossier,
  Timeline,
} from '~/data/types'

import { returningRelationships } from './chamber-of-secrets-returning.relationships'
import { chamberOfSecretsChronicles } from './chamber-of-secrets.chronicle'
import { gobletReturningRelationships } from './goblet-of-fire-returning.relationships'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { princeReturningRelationships } from './half-blood-prince-returning.relationships'
import { phoenixReturningRelationships } from './order-of-the-phoenix-returning.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { philosophersStoneCreatures } from './philosophers-stone-creatures'
import { philosophersStoneHogwarts } from './philosophers-stone-hogwarts'
import { philosophersStoneLater } from './philosophers-stone-later'
import { philosophersStoneOmitted } from './philosophers-stone-omitted'
import { philosophersStoneOverlooked } from './philosophers-stone-overlooked'
import { philosophersStoneStudents } from './philosophers-stone-students'
import { philosophersStoneStudentChronicles } from './philosophers-stone-students.chronicle'
import { philosophersStoneWizardingWorld } from './philosophers-stone-wizarding-world'
import { philosophersStoneChronicles } from './philosophers-stone.chronicle'
import { philosophersStoneRelationships } from './philosophers-stone.relationships'
import { azkabanReturningRelationships } from './prisoner-of-azkaban-returning.relationships'
import { prisonerOfAzkabanChronicles } from './prisoner-of-azkaban.chronicle'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/** The role of a boy in Harry's year, one step for each school year told. */
const BOY_AT_HOGWARTS: Timeline<LocalizedText> = [
  {
    episode: 2,
    chapter: 6,
    film: 1,
    value: {
      en: 'First-year at Hogwarts',
      it: 'Studente del primo anno a Hogwarts',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 22,
    film: 2,
    value: {
      en: 'Second-year at Hogwarts',
      it: 'Studente del secondo anno a Hogwarts',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 40,
    film: 3,
    value: {
      en: 'Third-year at Hogwarts',
      it: 'Studente del terzo anno a Hogwarts',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 68,
    film: 4,
    value: {
      en: 'Fourth-year at Hogwarts',
      it: 'Studente del quarto anno a Hogwarts',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 104,
    film: 5,
    value: {
      en: 'Fifth-year at Hogwarts',
      it: 'Studente del quinto anno a Hogwarts',
    },
  },
]

/** Crabbe and Goyle, whose years go the same way. */
const CRABBE_AND_GOYLE: Timeline<LocalizedText> = [
  ...BOY_AT_HOGWARTS,
  {
    ...NOT_SHOWN,
    chapter: 113,
    value: {
      en: 'Fifth-year and Slytherin Beater',
      it: 'Studente del quinto anno e Battitore di Serpeverde',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 126,
    film: 5,
    value: {
      en: 'Fifth-year and member of the Inquisitorial Squad',
      it: 'Studente del quinto anno e membro della Squadra d’Inquisizione',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 132,
    value: {
      en: 'Fifth-year and Slytherin Beater',
      it: 'Studente del quinto anno e Battitore di Serpeverde',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 139,
    film: 6,
    value: {
      en: 'Sixth-year at Hogwarts',
      it: 'Studente del sesto anno a Hogwarts',
    },
  },
]

/** Fred and George, who do everything together. */
const WEASLEY_TWINS: Affiliation<PotterVocabulary>[] = [
  {
    episode: 2,
    chapter: 6,
    film: 1,
    factions: ['gryffindor'],
    value: { en: 'Gryffindor', it: 'Grifondoro' },
  },
  {
    ...NOT_SHOWN,
    chapter: 112,
    film: 5,
    factions: ['gryffindor'],
    value: {
      en: 'Gryffindor, and Dumbledore’s Army',
      it: 'Grifondoro ed Esercito di Silente',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 123,
    film: 5,
    value: {
      en: 'None. He has left Hogwarts',
      it: 'Nessuna. Ha lasciato Hogwarts',
    },
  },
  {
    ...NOT_SHOWN,
    chapter: 124,
    value: { en: 'Weasleys’ Wizard Wheezes', it: 'Tiri Vispi Weasley' },
  },
]

/**
 * The first story: book 1 (chapters 1 to 17), film 1 and the show's episodes
 * 1 and 2. A gate is the first place where a character says the record's
 * name, in each medium; a film opens everything it tells once it is finished.
 * Where the pages read leave a point of the show unsure, the record takes
 * the later episode, or is marked as not told by the show yet (`NOT_SHOWN`).
 * No scene was viewed: the points are the Harry Potter Wiki's, listed with
 * what is still open in `docs/content-provenance/harry-potter-first-story.md`.
 */
export const philosophersStone: PotterSaga = {
  name: { en: 'The Philosopher’s Stone', it: 'La pietra filosofale' },
  heading: {
    id: 'philosophers-stone',
    summary: {
      en: 'The first story: the first book, the first film and the first season of the show.',
      it: 'La prima storia: il primo libro, il primo film e la prima stagione della serie.',
    },
    visual: { art: 'philosophers-stone', tint: 'red' },
  },
  entries: [
    // Books: McGonagall says his name in Privet Drive. Show: the same night.
    {
      id: 'albus-dumbledore',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Albus Dumbledore', it: 'Albus Silente' },
      summary: {
        en: 'The wizard who leaves the baby Harry Potter with his aunt and uncle.',
        it: 'Il mago che affida il piccolo Harry Potter agli zii.',
      },
      visual: { art: 'albus-dumbledore', tint: 'lavender' },
    },
    // Books: Dumbledore greets the cat as Professor McGonagall. Show: the same night.
    {
      id: 'minerva-mcgonagall',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Minerva McGonagall', it: 'Minerva McGranitt' },
      summary: {
        en: 'A witch who can turn into a tabby cat.',
        it: 'Una strega che sa trasformarsi in un gatto soriano.',
      },
      visual: { art: 'minerva-mcgonagall', tint: 'green' },
    },
    // Books: Dumbledore says his name as he lands. Show: the same night.
    {
      id: 'rubeus-hagrid',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Rubeus Hagrid', it: 'Rubeus Hagrid' },
      summary: {
        en: 'A very large man who brings the baby Harry Potter to his relatives on a flying motorbike.',
        it: 'Un uomo enorme che porta il piccolo Harry Potter dai parenti su una moto volante.',
      },
      visual: { art: 'rubeus-hagrid', tint: 'ocher' },
    },
    // Books: a man in the street says the Potters and their son, Harry. Show: Petunia says his name to Vernon.
    {
      id: 'harry-potter',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Harry Potter', it: 'Harry Potter' },
      summary: {
        en: 'A boy who survived the wizard who killed his parents. He grows up with his aunt and uncle.',
        it: 'Un bambino sopravvissuto al mago che ha ucciso i suoi genitori. Cresce con gli zii.',
      },
      visual: { art: 'harry-potter', tint: 'yellow' },
    },
    // Books: Dumbledore says his name. Show: McGonagall and Dumbledore talk about his fall.
    {
      id: 'lord-voldemort',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
      summary: {
        en: 'The Dark wizard who killed Harry Potter’s parents and disappeared that same night.',
        it: 'Il mago oscuro che ha ucciso i genitori di Harry Potter ed è scomparso quella stessa notte.',
      },
      visual: { art: 'lord-voldemort', tint: 'acid' },
    },
    // Books: her husband says her name when he asks about her sister. Show: the same evening.
    {
      id: 'petunia-dursley',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Petunia Dursley', it: 'Petunia Dursley' },
      summary: {
        en: 'Harry Potter’s aunt, the sister of his mother.',
        it: 'La zia di Harry Potter, sorella di sua madre.',
      },
      visual: { art: 'petunia-dursley', tint: 'pink' },
    },
    // Books: his father says his name on the first evening. Show: his parents teach him to talk.
    {
      id: 'dudley-dursley',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      revealedAtFilm: 1,
      name: { en: 'Dudley Dursley', it: 'Dudley Dursley' },
      summary: {
        en: 'Harry Potter’s cousin, the only child of the Dursleys.',
        it: 'Il cugino di Harry Potter, figlio unico dei Dursley.',
      },
      visual: { art: 'dudley-dursley', tint: 'orange' },
    },
    // Books: Petunia calls him by name when Mrs Figg breaks her leg. Show: at home with Petunia and Dudley.
    {
      id: 'vernon-dursley',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      revealedAtFilm: 1,
      name: { en: 'Vernon Dursley', it: 'Vernon Dursley' },
      summary: {
        en: 'Harry Potter’s uncle, the husband of his mother’s sister.',
        it: 'Lo zio di Harry Potter, marito della sorella di sua madre.',
      },
      visual: { art: 'vernon-dursley', tint: 'wine' },
    },
    // Books: his name is on the sign of his shop. Show: Harry buys his wand.
    {
      id: 'ollivander',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Ollivander', it: 'Olivander' },
      summary: {
        en: 'The wandmaker of Diagon Alley.',
        it: 'Il fabbricante di bacchette di Diagon Alley.',
      },
      visual: { art: 'ollivander', tint: 'ice' },
    },
    // Books: Hagrid introduces him in the Leaky Cauldron. Show: Harry meets him in Diagon Alley in episode 2, and no source read says who names him.
    {
      id: 'quirrell',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Quirrell', it: 'Raptor' },
      summary: {
        en: 'A teacher Harry meets before his first year at Hogwarts.',
        it: 'Un insegnante che Harry incontra prima del suo primo anno a Hogwarts.',
      },
      visual: { art: 'quirrell', tint: 'violet' },
    },
    // Books: he gives his name on the train. Show: he meets Harry on the train; no source read says he is named at breakfast in episode 1.
    {
      id: 'ron-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Ron Weasley', it: 'Ron Weasley' },
      summary: {
        en: 'A boy from a large family of wizards. He shares a compartment with Harry on the train to Hogwarts.',
        it: 'Un ragazzo di una numerosa famiglia di maghi. Divide lo scompartimento con Harry sul treno per Hogwarts.',
      },
      visual: { art: 'ron-weasley', tint: 'orange' },
    },
    // Books: she gives her name on the train. Show: she boards the same train; no source read says she is named in the visit to her parents in episode 1.
    {
      id: 'hermione-granger',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Hermione Granger', it: 'Hermione Granger' },
      summary: {
        en: 'A girl who loves books and starts at Hogwarts in the same year as Harry.',
        it: 'Una ragazza che ama i libri e comincia Hogwarts nello stesso anno di Harry.',
      },
      visual: { art: 'hermione-granger', tint: 'magenta' },
    },
    // Books: his grandmother says his name on the platform. Show: he looks for his toad on the train.
    {
      id: 'neville-longbottom',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Neville Longbottom', it: 'Neville Paciock' },
      summary: {
        en: 'A boy who loses his toad on the way to Hogwarts.',
        it: 'Un ragazzo che perde il rospo mentre va a Hogwarts.',
      },
      visual: { art: 'neville-longbottom', tint: 'sand' },
    },
    // Books: he gives his name on the train. Show: his father says it on the platform.
    {
      id: 'draco-malfoy',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Draco Malfoy', it: 'Draco Malfoy' },
      summary: {
        en: 'A boy from a family of wizards who looks down on Ron’s family.',
        it: 'Un ragazzo di una famiglia di maghi che disprezza la famiglia di Ron.',
      },
      visual: { art: 'draco-malfoy', tint: 'ice' },
    },
    // Books: Draco introduces him on the train. Show: with Draco on the train.
    {
      id: 'crabbe',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Crabbe', it: 'Tiger' },
      summary: {
        en: 'A big boy who follows Draco Malfoy everywhere.',
        it: 'Un ragazzo grande e grosso che segue Draco Malfoy ovunque.',
      },
      visual: { art: 'crabbe', tint: 'green' },
    },
    // Books: Draco introduces him on the train. Show: Draco calls him on the platform.
    {
      id: 'goyle',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Goyle', it: 'Goyle' },
      summary: {
        en: 'One of the two boys who follow Draco Malfoy.',
        it: 'Uno dei due ragazzi che seguono Draco Malfoy.',
      },
      visual: { art: 'goyle', tint: 'teal' },
    },
    // Books: Ron names him on the train, among his older brothers. Show: he leads the first-years in episode 2; no source read says he is named at breakfast in episode 1.
    {
      id: 'percy-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Percy Weasley', it: 'Percy Weasley' },
      summary: {
        en: 'Ron’s older brother, a prefect when Harry starts at Hogwarts.',
        it: 'Il fratello maggiore di Ron, prefetto quando Harry arriva a Hogwarts.',
      },
      visual: { art: 'percy-weasley', tint: 'ocher' },
    },
    // Books: his mother calls him at the barrier. Show: in the cast of episode 2; no source read says he is named at breakfast in episode 1.
    {
      id: 'fred-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Fred Weasley', it: 'Fred Weasley' },
      summary: {
        en: 'One of Ron’s twin brothers.',
        it: 'Uno dei fratelli gemelli di Ron.',
      },
      visual: { art: 'fred-weasley', tint: 'vermilion' },
    },
    // Books: Fred jokes at the barrier that he is George. Show: in the cast of episode 2; no source read says he is named at breakfast in episode 1.
    {
      id: 'george-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'George Weasley', it: 'George Weasley' },
      summary: {
        en: 'Fred’s twin and one of Ron’s older brothers.',
        it: 'Il gemello di Fred e uno dei fratelli maggiori di Ron.',
      },
      visual: { art: 'george-weasley', tint: 'red' },
    },
    // Books: her mother says her name on the platform. Show: with her mother at the station.
    {
      id: 'ginny-weasley',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Ginny Weasley', it: 'Ginny Weasley' },
      summary: { en: 'Ron’s younger sister.', it: 'La sorella minore di Ron.' },
      visual: { art: 'ginny-weasley', tint: 'flamingo' },
    },
    // Books: Percy names him at the feast; his first name is first found at chapter 13. Show: Ron says it at the feast.
    {
      id: 'severus-snape',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      name: { en: 'Severus Snape', it: 'Severus Piton' },
      summary: {
        en: 'A Hogwarts teacher who stares at Harry on his first evening there.',
        it: 'Un insegnante di Hogwarts che fissa Harry la sera del suo arrivo.',
      },
      visual: { art: 'severus-snape', tint: 'blue' },
    },
    // Books: Dumbledore names him at the feast. Films: the caretaker of the first film. Show: seen at the feast in episode 2, not named by any source read.
    {
      id: 'filch',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Filch', it: 'Gazza' },
      summary: {
        en: 'The caretaker of Hogwarts.',
        it: 'Il custode di Hogwarts.',
      },
      visual: { art: 'filch', tint: 'sand' },
    },
    // Books: the ghosts say his name before the Sorting. Films: cut from the first one. Show: the wiki lists a mention in episode 2, which no page read describes.
    {
      id: 'peeves',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      untold: NOT_SHOWN.untold,
      name: { en: 'Peeves', it: 'Pix' },
      summary: {
        en: 'The poltergeist of Hogwarts, who throws things at the first-years.',
        it: 'Il poltergeist di Hogwarts, che lancia oggetti agli studenti del primo anno.',
      },
      visual: { art: 'peeves', tint: 'azure' },
    },
    // Books: McGonagall says his name at his classroom door. Films: the teacher of the feather lesson. Show: seen at the feast in episode 2, not named by any source read.
    {
      id: 'flitwick',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 9,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Flitwick', it: 'Vitious' },
      summary: {
        en: 'A Hogwarts teacher, a very small wizard.',
        it: 'Un insegnante di Hogwarts, un mago molto piccolo.',
      },
      visual: { art: 'flitwick', tint: 'cyan' },
    },
    // Books: another centaur says his name. Films: Hagrid greets him. Show: not in episodes 1 and 2.
    {
      id: 'firenze',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 15,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Firenze', it: 'Fiorenzo' },
      summary: {
        en: 'A centaur who saves Harry in the Forbidden Forest.',
        it: 'Un centauro che salva Harry nella Foresta Proibita.',
      },
      visual: { art: 'firenze', tint: 'yellow' },
    },
    // Books and show: Draco names it in the robe shop.
    {
      id: 'slytherin',
      kind: 'faction',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Slytherin', it: 'Serpeverde' },
      summary: {
        en: 'One of the four houses of Hogwarts.',
        it: 'Una delle quattro case di Hogwarts.',
      },
      visual: { art: 'slytherin', tint: 'green' },
    },
    // Books and show: Draco names it in the robe shop.
    {
      id: 'hufflepuff',
      kind: 'faction',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Hufflepuff', it: 'Tassorosso' },
      summary: {
        en: 'One of the four houses of Hogwarts.',
        it: 'Una delle quattro case di Hogwarts.',
      },
      visual: { art: 'hufflepuff', tint: 'yellow' },
    },
    // Books: Ron and Hermione name it on the train. Show: Draco names it in the robe shop; the wiki lists it among episode 1’s mentions, unconfirmed, so the later one.
    {
      id: 'gryffindor',
      kind: 'faction',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Gryffindor', it: 'Grifondoro' },
      summary: {
        en: 'One of the four houses of Hogwarts.',
        it: 'Una delle quattro case di Hogwarts.',
      },
      visual: { art: 'gryffindor', tint: 'red' },
    },
    // Books: Hermione names it on the train. Show: Draco names it in the robe shop.
    {
      id: 'ravenclaw',
      kind: 'faction',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: { en: 'Ravenclaw', it: 'Corvonero' },
      summary: {
        en: 'One of the four houses of Hogwarts.',
        it: 'Una delle quattro case di Hogwarts.',
      },
      visual: { art: 'ravenclaw', tint: 'blue' },
    },
    // Books: printed on the letters. Show: the Dursleys’ address, where Harry’s letter comes.
    {
      id: 'privet-drive',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 3,
      revealedAtFilm: 1,
      name: { en: 'Privet Drive', it: 'Privet Drive' },
      summary: {
        en: 'The street of identical houses where the Dursleys live.',
        it: 'La strada di case tutte uguali dove vivono i Dursley.',
      },
      visual: { art: 'privet-drive', tint: 'sand' },
    },
    // Books: Hagrid names it in the hut. Show: Hermione’s parents are told about it, and Harry gets his letter.
    {
      id: 'hogwarts',
      kind: 'place',
      revealedAtEpisode: 1,
      revealedAtChapter: 4,
      revealedAtFilm: 1,
      name: { en: 'Hogwarts', it: 'Hogwarts' },
      summary: {
        en: 'A school of witchcraft and wizardry.',
        it: 'Una scuola di magia e stregoneria.',
      },
      visual: { art: 'hogwarts', tint: 'lavender' },
    },
    // Books: Hagrid welcomes Harry to it. Show: he reaches it at the end of episode 1; its shops are episode 2’s.
    {
      id: 'diagon-alley',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Diagon Alley', it: 'Diagon Alley' },
      summary: {
        en: 'A shopping street for wizards, hidden in London.',
        it: 'Una via di negozi per maghi, nascosta a Londra.',
      },
      visual: { art: 'diagon-alley', tint: 'orange' },
    },
    // Books: Hagrid names it at the door. Show: visited in episode 1, where no source read gives its name.
    {
      id: 'leaky-cauldron',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Leaky Cauldron', it: 'Paiolo Magico' },
      summary: {
        en: 'A wizards’ pub in London. The way to Diagon Alley is behind it.',
        it: 'Un pub per maghi a Londra. Sul retro c’è il passaggio per Diagon Alley.',
      },
      visual: { art: 'leaky-cauldron', tint: 'ocher' },
    },
    // Books: Hagrid names it in the hut, before they leave for London. Show: Harry and Hagrid visit it.
    {
      id: 'gringotts',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'Gringotts', it: 'Gringott' },
      summary: {
        en: 'The wizards’ bank, run by goblins.',
        it: 'La banca dei maghi, gestita dai folletti.',
      },
      visual: { art: 'gringotts', tint: 'ice' },
    },
    // Books: Hagrid names it when he gives Harry the ticket. Show: Vernon drives him there.
    {
      id: 'kings-cross',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 5,
      revealedAtFilm: 1,
      name: { en: 'King’s Cross', it: 'King’s Cross' },
      summary: {
        en: 'The London station where the train to Hogwarts leaves.',
        it: 'La stazione di Londra da cui parte il treno per Hogwarts.',
      },
      visual: { art: 'kings-cross', tint: 'yellow' },
    },
    // Books: it is on the ticket, and Harry tells Vernon. Show: Harry tells Vernon.
    {
      id: 'platform-nine-and-three-quarters',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 6,
      revealedAtFilm: 1,
      name: {
        en: 'Platform Nine and Three-Quarters',
        it: 'Binario Nove e Tre Quarti',
      },
      summary: {
        en: 'The hidden platform of the train to Hogwarts.',
        it: 'Il binario nascosto del treno per Hogwarts.',
      },
      visual: { art: 'platform-nine-and-three-quarters', tint: 'red' },
    },
    // Books: McGonagall names it before the Sorting. Show: the Sorting of episode 2.
    {
      id: 'great-hall',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      name: { en: 'Great Hall', it: 'Sala Grande' },
      summary: {
        en: 'The hall of Hogwarts where the houses eat, each at its own table.',
        it: 'La sala di Hogwarts in cui le case mangiano, ognuna al suo tavolo.',
      },
      visual: { art: 'great-hall', tint: 'yellow' },
    },
    // Books: Dumbledore forbids it at the feast. Films: the same speech. Show: not in episodes 1 and 2.
    {
      id: 'third-floor-corridor',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 7,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Third-floor corridor', it: 'Corridoio del terzo piano' },
      summary: {
        en: 'A corridor of Hogwarts that is closed to students in Harry’s first year.',
        it: 'Un corridoio di Hogwarts vietato agli studenti durante il primo anno di Harry.',
      },
      visual: { art: 'third-floor-corridor', tint: 'wine' },
    },
    // Books: the forest is mentioned from chapter 7, and its name is safe from its own chapter. Films: the detention. Show: not in episodes 1 and 2.
    {
      id: 'forbidden-forest',
      kind: 'place',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 15,
      revealedAtFilm: 1,
      untold: NOT_SHOWN.untold,
      name: { en: 'Forbidden Forest', it: 'Foresta Proibita' },
      summary: {
        en: 'The forest in the grounds of Hogwarts, closed to students.',
        it: 'La foresta nel parco di Hogwarts, vietata agli studenti.',
      },
      visual: { art: 'forbidden-forest', tint: 'teal' },
    },
    ...philosophersStoneWizardingWorld.entries,
    ...philosophersStoneHogwarts.entries,
    ...philosophersStoneStudents.entries,
    ...philosophersStoneCreatures.entries,
    ...philosophersStoneLater.entries,
    ...philosophersStoneOverlooked.entries,
    ...philosophersStoneOmitted.entries,
  ],
  dossiers: {
    'albus-dumbledore': {
      chronicle: [
        ...philosophersStoneChronicles['albus-dumbledore'],
        ...chamberOfSecretsChronicles['albus-dumbledore'],
        ...prisonerOfAzkabanChronicles['albus-dumbledore'],
        ...gobletOfFireChronicles['albus-dumbledore'],
        ...orderOfThePhoenixChronicles['albus-dumbledore'],
      ],
      relationships: [
        ...philosophersStoneRelationships['albus-dumbledore'],
        ...returningRelationships['albus-dumbledore'],
        ...azkabanReturningRelationships['albus-dumbledore'],
        ...gobletReturningRelationships['albus-dumbledore'],
        ...phoenixReturningRelationships['albus-dumbledore'],
        ...princeReturningRelationships['albus-dumbledore'],
      ],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'Wizard', it: 'Mago' },
        },
        {
          episode: 2,
          chapter: 4,
          film: 1,
          value: { en: 'Headmaster of Hogwarts', it: 'Preside di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 31,
          film: 2,
          value: {
            en: 'Suspended headmaster of Hogwarts',
            it: 'Preside di Hogwarts, sospeso',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: { en: 'Headmaster of Hogwarts', it: 'Preside di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: {
            en: 'Former headmaster of Hogwarts, on the run from the Ministry of Magic',
            it: 'Ex preside di Hogwarts, in fuga dal Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: { en: 'Headmaster of Hogwarts', it: 'Preside di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 159,
          film: 6,
          value: {
            en: 'Former headmaster of Hogwarts, killed by Severus Snape',
            it: 'Ex preside di Hogwarts, ucciso da Severus Piton',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 4,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: {
            en: 'Hogwarts, and the Order of the Phoenix',
            it: 'Hogwarts e Ordine della Fenice',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: {
            en: 'Hogwarts, and the Order of the Phoenix',
            it: 'Hogwarts e Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He arrives in the Dursleys’ street at night and leaves the baby on their doorstep.',
        it: 'Arriva di notte nella strada dei Dursley e lascia il bambino davanti alla loro porta.',
      },
      status: [
        { episode: 1, chapter: 1, film: 1, value: 'alive' },
        { ...NOT_SHOWN, chapter: 159, film: 6, value: 'deceased' },
      ],
    },
    'minerva-mcgonagall': {
      chronicle: [
        ...philosophersStoneChronicles['minerva-mcgonagall'],
        ...prisonerOfAzkabanChronicles['minerva-mcgonagall'],
        ...gobletOfFireChronicles['minerva-mcgonagall'],
        ...orderOfThePhoenixChronicles['minerva-mcgonagall'],
      ],
      relationships: [
        ...philosophersStoneRelationships['minerva-mcgonagall'],
        ...returningRelationships['minerva-mcgonagall'],
        ...azkabanReturningRelationships['minerva-mcgonagall'],
        ...gobletReturningRelationships['minerva-mcgonagall'],
        ...phoenixReturningRelationships['minerva-mcgonagall'],
        ...princeReturningRelationships['minerva-mcgonagall'],
      ],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'Witch', it: 'Strega' },
        },
        {
          episode: 2,
          chapter: 4,
          film: 1,
          value: {
            en: 'Deputy headmistress of Hogwarts',
            it: 'Vicepreside di Hogwarts',
          },
        },
        // Told at 32, though it starts at 31. No page read says it of film 2.
        {
          ...NOT_SHOWN,
          chapter: 32,
          value: {
            en: 'Acting headmistress of Hogwarts',
            it: 'Preside provvisoria di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          value: {
            en: 'Deputy headmistress of Hogwarts',
            it: 'Vicepreside di Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          value: {
            en: 'Acting headmistress of Hogwarts',
            it: 'Preside provvisoria di Hogwarts',
          },
        },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 4,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'She waits for Dumbledore outside the Dursleys’ house as a cat.',
        it: 'Aspetta Silente davanti alla casa dei Dursley in forma di gatto.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'alive' }],
    },
    'rubeus-hagrid': {
      chronicle: [
        ...philosophersStoneChronicles['rubeus-hagrid'],
        ...chamberOfSecretsChronicles['rubeus-hagrid'],
        ...prisonerOfAzkabanChronicles['rubeus-hagrid'],
        ...gobletOfFireChronicles['rubeus-hagrid'],
        ...orderOfThePhoenixChronicles['rubeus-hagrid'],
      ],
      relationships: [
        ...philosophersStoneRelationships['rubeus-hagrid'],
        ...returningRelationships['rubeus-hagrid'],
        ...azkabanReturningRelationships['rubeus-hagrid'],
        ...gobletReturningRelationships['rubeus-hagrid'],
        ...phoenixReturningRelationships['rubeus-hagrid'],
        ...princeReturningRelationships['rubeus-hagrid'],
      ],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: {
            en: 'Trusted by Albus Dumbledore',
            it: 'Uomo di fiducia di Albus Silente',
          },
        },
        {
          episode: 2,
          chapter: 4,
          film: 1,
          value: {
            en: 'Keeper of Keys and Grounds at Hogwarts',
            it: 'Custode delle Chiavi e dei Luoghi a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 31,
          film: 2,
          value: { en: 'Prisoner in Azkaban', it: 'Prigioniero ad Azkaban' },
        },
        {
          ...NOT_SHOWN,
          chapter: 35,
          film: 2,
          value: {
            en: 'Keeper of Keys and Grounds at Hogwarts',
            it: 'Custode delle Chiavi e dei Luoghi a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'Keeper of Keys and Grounds, and Care of Magical Creatures teacher',
            it: 'Custode delle Chiavi e dei Luoghi e insegnante di Cura delle Creature Magiche',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 80,
          value: {
            en: 'Keeper of Keys and Grounds, teacher, and a half-giant',
            it: 'Custode delle Chiavi e dei Luoghi, insegnante e mezzogigante',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 105,
          value: {
            en: 'Keeper of Keys and Grounds, away from Hogwarts, and a half-giant',
            it: 'Custode delle Chiavi e dei Luoghi, lontano da Hogwarts, e mezzogigante',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 113,
          value: {
            en: 'Keeper of Keys and Grounds, teacher, and a half-giant',
            it: 'Custode delle Chiavi e dei Luoghi, insegnante e mezzogigante',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Keeper of Keys and Grounds, teacher on probation, and a half-giant',
            it: 'Custode delle Chiavi e dei Luoghi, insegnante in verifica e mezzogigante',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 125,
          value: {
            en: 'Half-giant on the run from the Ministry of Magic',
            it: 'Mezzogigante in fuga dal Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: {
            en: 'Keeper of Keys and Grounds, teacher, and a half-giant',
            it: 'Custode delle Chiavi e dei Luoghi, insegnante e mezzogigante',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 4,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 103,
          film: 5,
          value: {
            en: 'Hogwarts, and the first Order of the Phoenix',
            it: 'Hogwarts e primo Ordine della Fenice',
          },
        },
      ],
      log: {
        en: 'He lands in the Dursleys’ street at night, with the baby asleep.',
        it: 'Atterra di notte nella strada dei Dursley, con il bambino addormentato.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'alive' }],
    },
    'harry-potter': {
      chronicle: [
        ...philosophersStoneChronicles['harry-potter'],
        ...chamberOfSecretsChronicles['harry-potter'],
        ...prisonerOfAzkabanChronicles['harry-potter'],
        ...gobletOfFireChronicles['harry-potter'],
        ...orderOfThePhoenixChronicles['harry-potter'],
      ],
      relationships: [
        ...philosophersStoneRelationships['harry-potter'],
        ...returningRelationships['harry-potter'],
        ...azkabanReturningRelationships['harry-potter'],
        ...gobletReturningRelationships['harry-potter'],
        ...phoenixReturningRelationships['harry-potter'],
        ...princeReturningRelationships['harry-potter'],
      ],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'The boy who lived', it: 'Il bambino sopravvissuto' },
        },
        {
          episode: 2,
          chapter: 7,
          film: 1,
          value: {
            en: 'First-year at Hogwarts',
            it: 'Studente del primo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          value: {
            en: 'First-year and Gryffindor Seeker',
            it: 'Studente del primo anno e Cercatore di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          value: {
            en: 'Second-year and Gryffindor Seeker',
            it: 'Studente del secondo anno e Cercatore di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'Third-year and Gryffindor Seeker',
            it: 'Studente del terzo anno e Cercatore di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 68,
          film: 4,
          value: {
            en: 'Fourth-year at Hogwarts',
            it: 'Studente del quarto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 74,
          film: 4,
          value: {
            en: 'Fourth-year and Triwizard champion',
            it: 'Studente del quarto anno e campione del Torneo Tremaghi',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          film: 5,
          value: {
            en: 'Fifth-year at Hogwarts',
            it: 'Studente del quinto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          value: {
            en: 'Fifth-year who teaches Dumbledore’s Army',
            it: 'Studente del quinto anno che insegna all’Esercito di Silente',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          film: 5,
          value: {
            en: 'Fifth-year who taught Dumbledore’s Army',
            it: 'Studente del quinto anno che ha insegnato all’Esercito di Silente',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 137,
          value: {
            en: 'Captain and Seeker for Gryffindor',
            it: 'Capitano e Cercatore di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Sixth-year and captain of Gryffindor',
            it: 'Studente del sesto anno e capitano di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 155,
          film: 6,
          value: {
            en: 'Sixth-year who looks for Horcruxes with Dumbledore',
            it: 'Studente del sesto anno che cerca gli Horcrux con Silente',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 162,
          film: 6,
          value: {
            en: 'Student who leaves Hogwarts to look for the Horcruxes',
            it: 'Studente che lascia Hogwarts per cercare gli Horcrux',
          },
        },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'The Dursley family', it: 'Famiglia Dursley' },
        },
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He is a baby when Lord Voldemort attacks his family. His parents die, and he survives.',
        it: 'È molto piccolo quando Lord Voldemort attacca la sua famiglia. I suoi genitori muoiono, e lui sopravvive.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'alive' }],
    },
    'lord-voldemort': {
      chronicle: [
        ...philosophersStoneChronicles['lord-voldemort'],
        ...chamberOfSecretsChronicles['lord-voldemort'],
        ...gobletOfFireChronicles['lord-voldemort'],
        ...orderOfThePhoenixChronicles['lord-voldemort'],
      ],
      relationships: [
        ...philosophersStoneRelationships['lord-voldemort'],
        ...returningRelationships['lord-voldemort'],
        ...azkabanReturningRelationships['lord-voldemort'],
        ...gobletReturningRelationships['lord-voldemort'],
        ...phoenixReturningRelationships['lord-voldemort'],
        ...princeReturningRelationships['lord-voldemort'],
      ],
      role: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'Dark wizard', it: 'Mago oscuro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 89,
          film: 4,
          value: {
            en: 'Dark wizard, back in a body of his own',
            it: 'Mago oscuro, di nuovo con un corpo',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 155,
          film: 6,
          value: {
            en: 'Dark wizard who hid pieces of his soul in Horcruxes',
            it: 'Mago oscuro che ha nascosto pezzi della sua anima negli Horcrux',
          },
        },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        // Hagrid tells Harry, in the second film the diary’s owner does.
        {
          ...NOT_SHOWN,
          chapter: 5,
          film: 2,
          value: {
            en: 'None known. At school he was a Slytherin',
            it: 'Nessuna nota. A scuola era un Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 66,
          film: 4,
          value: {
            en: 'The Death Eaters, his followers',
            it: 'I Mangiamorte, i suoi seguaci',
          },
        },
      ],
      log: {
        en: 'Most wizards avoid his name. He could not kill the baby Harry.',
        it: 'Quasi tutti i maghi evitano il suo nome. Non è riuscito a uccidere il piccolo Harry.',
      },
      status: [
        { episode: 1, chapter: 1, film: 1, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 15, film: 1, value: 'alive' },
      ],
    },
    'petunia-dursley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['petunia-dursley'],
        ...chamberOfSecretsChronicles['petunia-dursley'],
        ...gobletOfFireChronicles['petunia-dursley'],
        ...orderOfThePhoenixChronicles['petunia-dursley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['petunia-dursley'],
        ...azkabanReturningRelationships['petunia-dursley'],
        ...gobletReturningRelationships['petunia-dursley'],
        ...phoenixReturningRelationships['petunia-dursley'],
        ...princeReturningRelationships['petunia-dursley'],
      ],
      role: { en: 'Harry Potter’s aunt', it: 'Zia di Harry Potter' },
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'The Dursley family', it: 'Famiglia Dursley' },
        },
      ],
      log: {
        en: 'She does not like to talk about her sister.',
        it: 'Non ama parlare della sorella.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'alive' }],
    },
    'dudley-dursley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['dudley-dursley'],
        ...gobletOfFireChronicles['dudley-dursley'],
        ...orderOfThePhoenixChronicles['dudley-dursley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['dudley-dursley'],
        ...azkabanReturningRelationships['dudley-dursley'],
        ...gobletReturningRelationships['dudley-dursley'],
        ...phoenixReturningRelationships['dudley-dursley'],
        ...princeReturningRelationships['dudley-dursley'],
      ],
      role: { en: 'Harry Potter’s cousin', it: 'Cugino di Harry Potter' },
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          film: 1,
          value: { en: 'The Dursley family', it: 'Famiglia Dursley' },
        },
      ],
      log: {
        en: 'He is about the same age as Harry. His parents give him whatever he asks for.',
        it: 'Ha più o meno l’età di Harry. I genitori gli danno tutto quello che chiede.',
      },
      status: [{ episode: 1, chapter: 1, film: 1, value: 'alive' }],
    },
    'vernon-dursley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['vernon-dursley'],
        ...chamberOfSecretsChronicles['vernon-dursley'],
        ...prisonerOfAzkabanChronicles['vernon-dursley'],
        ...gobletOfFireChronicles['vernon-dursley'],
        ...orderOfThePhoenixChronicles['vernon-dursley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['vernon-dursley'],
        ...returningRelationships['vernon-dursley'],
        ...azkabanReturningRelationships['vernon-dursley'],
        ...gobletReturningRelationships['vernon-dursley'],
        ...phoenixReturningRelationships['vernon-dursley'],
        ...princeReturningRelationships['vernon-dursley'],
      ],
      role: { en: 'Harry Potter’s uncle', it: 'Zio di Harry Potter' },
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          film: 1,
          value: { en: 'The Dursley family', it: 'Famiglia Dursley' },
        },
      ],
      log: {
        en: 'He dislikes anything out of the ordinary, and his nephew most of all.',
        it: 'Non sopporta niente di insolito, e il nipote meno di tutto.',
      },
      status: [{ episode: 1, chapter: 2, film: 1, value: 'alive' }],
    },
    'ollivander': {
      chronicle: [
        ...philosophersStoneChronicles.ollivander,
        ...gobletOfFireChronicles.ollivander,
      ],
      relationships: [
        ...philosophersStoneRelationships.ollivander,
        ...gobletReturningRelationships.ollivander,
        ...princeReturningRelationships.ollivander,
      ],
      role: [
        {
          episode: 2,
          chapter: 5,
          film: 1,
          value: { en: 'Wandmaker', it: 'Fabbricante di bacchette' },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          film: 6,
          value: {
            en: 'Wandmaker who has disappeared',
            it: 'Fabbricante di bacchette scomparso',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 5,
          film: 1,
          value: {
            en: 'His shop in Diagon Alley',
            it: 'Il suo negozio a Diagon Alley',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          film: 6,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'He remembers every wand he has sold. The one that suits Harry has the same core as Voldemort’s.',
        it: 'Ricorda ogni bacchetta che ha venduto. Quella adatta a Harry ha lo stesso nucleo di quella di Voldemort.',
      },
      status: [
        { episode: 2, chapter: 5, film: 1, value: 'alive' },
        { ...NOT_SHOWN, chapter: 138, film: 6, value: 'unknown' },
      ],
    },
    'quirrell': {
      chronicle: [
        ...philosophersStoneChronicles.quirrell,
        ...gobletOfFireChronicles.quirrell,
        ...orderOfThePhoenixChronicles.quirrell,
      ],
      relationships: philosophersStoneRelationships.quirrell,
      role: [
        {
          episode: 2,
          chapter: 5,
          film: 1,
          value: { en: 'Hogwarts teacher', it: 'Insegnante di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 5,
          film: 1,
          value: {
            en: 'Defence Against the Dark Arts teacher',
            it: 'Insegnante di Difesa contro le Arti Oscure',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 17,
          film: 1,
          value: {
            en: 'Teacher who served Lord Voldemort in secret',
            it: 'Insegnante che serviva in segreto Lord Voldemort',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 5,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 17,
          film: 1,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He meets Harry on the day Harry buys his school things.',
        it: 'Incontra Harry il giorno in cui Harry compra il materiale per la scuola.',
      },
      status: [
        { episode: 2, chapter: 5, film: 1, value: 'alive' },
        { ...NOT_SHOWN, chapter: 17, film: 1, value: 'deceased' },
      ],
    },
    'ron-weasley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['ron-weasley'],
        ...chamberOfSecretsChronicles['ron-weasley'],
        ...prisonerOfAzkabanChronicles['ron-weasley'],
        ...gobletOfFireChronicles['ron-weasley'],
        ...orderOfThePhoenixChronicles['ron-weasley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['ron-weasley'],
        ...returningRelationships['ron-weasley'],
        ...azkabanReturningRelationships['ron-weasley'],
        ...gobletReturningRelationships['ron-weasley'],
        ...phoenixReturningRelationships['ron-weasley'],
        ...princeReturningRelationships['ron-weasley'],
      ],
      role: [
        ...BOY_AT_HOGWARTS,
        {
          ...NOT_SHOWN,
          chapter: 105,
          value: {
            en: 'Fifth-year and Gryffindor prefect',
            it: 'Studente del quinto anno e prefetto di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 107,
          value: {
            en: 'Fifth-year, Gryffindor prefect and Keeper',
            it: 'Studente del quinto anno, prefetto e portiere di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Sixth-year at Hogwarts',
            it: 'Studente del sesto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 140,
          value: {
            en: 'Sixth-year and Gryffindor prefect',
            it: 'Studente del sesto anno e prefetto di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          film: 6,
          value: {
            en: 'Sixth-year and Gryffindor Keeper',
            it: 'Studente del sesto anno e Portiere di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 162,
          film: 6,
          value: {
            en: 'Student who will look for the Horcruxes with Harry',
            it: 'Studente che cercherà gli Horcrux con Harry',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He travels with a rat called Scabbers.',
        it: 'Viaggia con un topo di nome Crosta.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'hermione-granger': {
      chronicle: [
        ...philosophersStoneStudentChronicles['hermione-granger'],
        ...chamberOfSecretsChronicles['hermione-granger'],
        ...prisonerOfAzkabanChronicles['hermione-granger'],
        ...gobletOfFireChronicles['hermione-granger'],
        ...orderOfThePhoenixChronicles['hermione-granger'],
      ],
      relationships: [
        ...philosophersStoneRelationships['hermione-granger'],
        ...returningRelationships['hermione-granger'],
        ...azkabanReturningRelationships['hermione-granger'],
        ...gobletReturningRelationships['hermione-granger'],
        ...phoenixReturningRelationships['hermione-granger'],
        ...princeReturningRelationships['hermione-granger'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: {
            en: 'First-year at Hogwarts',
            it: 'Studentessa del primo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          value: {
            en: 'Second-year at Hogwarts',
            it: 'Studentessa del secondo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'Third-year at Hogwarts',
            it: 'Studentessa del terzo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 68,
          film: 4,
          value: {
            en: 'Fourth-year at Hogwarts',
            it: 'Studentessa del quarto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          film: 5,
          value: {
            en: 'Fifth-year at Hogwarts',
            it: 'Studentessa del quinto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 105,
          value: {
            en: 'Fifth-year and Gryffindor prefect',
            it: 'Studentessa del quinto anno e prefetta di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Sixth-year at Hogwarts',
            it: 'Studentessa del sesto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 140,
          value: {
            en: 'Sixth-year and Gryffindor prefect',
            it: 'Studentessa del sesto anno e prefetta di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 162,
          film: 6,
          value: {
            en: 'Student who will look for the Horcruxes with Harry',
            it: 'Studentessa che cercherà gli Horcrux con Harry',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'On the train she helps a boy look for his lost toad.',
        it: 'Sul treno aiuta un ragazzo a cercare il rospo che ha perso.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'neville-longbottom': {
      chronicle: [
        ...philosophersStoneStudentChronicles['neville-longbottom'],
        ...prisonerOfAzkabanChronicles['neville-longbottom'],
        ...gobletOfFireChronicles['neville-longbottom'],
        ...orderOfThePhoenixChronicles['neville-longbottom'],
      ],
      relationships: [
        ...philosophersStoneRelationships['neville-longbottom'],
        ...azkabanReturningRelationships['neville-longbottom'],
        ...gobletReturningRelationships['neville-longbottom'],
        ...phoenixReturningRelationships['neville-longbottom'],
        ...princeReturningRelationships['neville-longbottom'],
      ],
      role: [
        ...BOY_AT_HOGWARTS,
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Sixth-year at Hogwarts',
            it: 'Studente del sesto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 161,
          value: {
            en: 'Sixth-year who was hurt fighting the Death Eaters',
            it: 'Studente del sesto anno, ferito combattendo i Mangiamorte',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'He looks for the toad all over the train, and finds it again when the journey is over.',
        it: 'Cerca il rospo per tutto il treno, e lo ritrova alla fine del viaggio.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'draco-malfoy': {
      chronicle: [
        ...philosophersStoneStudentChronicles['draco-malfoy'],
        ...chamberOfSecretsChronicles['draco-malfoy'],
        ...prisonerOfAzkabanChronicles['draco-malfoy'],
        ...gobletOfFireChronicles['draco-malfoy'],
        ...orderOfThePhoenixChronicles['draco-malfoy'],
      ],
      relationships: [
        ...philosophersStoneRelationships['draco-malfoy'],
        ...returningRelationships['draco-malfoy'],
        ...azkabanReturningRelationships['draco-malfoy'],
        ...gobletReturningRelationships['draco-malfoy'],
        ...phoenixReturningRelationships['draco-malfoy'],
        ...princeReturningRelationships['draco-malfoy'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: {
            en: 'First-year at Hogwarts',
            it: 'Studente del primo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          value: {
            en: 'Second-year at Hogwarts',
            it: 'Studente del secondo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 24,
          film: 2,
          value: {
            en: 'Second-year and Slytherin Seeker',
            it: 'Studente del secondo anno e Cercatore di Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'Third-year and Slytherin Seeker',
            it: 'Studente del terzo anno e Cercatore di Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 68,
          film: 4,
          value: {
            en: 'Fourth-year at Hogwarts',
            it: 'Studente del quarto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          value: {
            en: 'Fifth-year and Slytherin prefect',
            it: 'Studente del quinto anno e prefetto di Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 122,
          film: 5,
          value: {
            en: 'Fifth-year and member of the Inquisitorial Squad',
            it: 'Studente del quinto anno e membro della Squadra d’Inquisizione',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 132,
          value: {
            en: 'Fifth-year and Slytherin prefect',
            it: 'Studente del quinto anno e prefetto di Serpeverde',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Sixth-year at Hogwarts',
            it: 'Studente del sesto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 159,
          film: 6,
          value: {
            en: 'Student who let the Death Eaters into Hogwarts',
            it: 'Studente che ha fatto entrare i Mangiamorte a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 160,
          film: 6,
          value: {
            en: 'Former student, on the run with Snape',
            it: 'Ex studente in fuga con Piton',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 159,
          film: 6,
          value: { en: 'Lord Voldemort', it: 'Lord Voldemort' },
        },
      ],
      log: {
        en: 'He offers Harry his friendship, and Harry refuses.',
        it: 'Offre a Harry la sua amicizia, e Harry rifiuta.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'crabbe': {
      chronicle: [
        ...philosophersStoneStudentChronicles.crabbe,
        ...chamberOfSecretsChronicles.crabbe,
        ...prisonerOfAzkabanChronicles.crabbe,
        ...gobletOfFireChronicles.crabbe,
        ...orderOfThePhoenixChronicles.crabbe,
      ],
      relationships: [
        ...philosophersStoneRelationships.crabbe,
        ...returningRelationships.crabbe,
        ...azkabanReturningRelationships.crabbe,
        ...gobletReturningRelationships.crabbe,
        ...phoenixReturningRelationships.crabbe,
        ...princeReturningRelationships.crabbe,
      ],
      role: CRABBE_AND_GOYLE,
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'He stands beside Draco like a bodyguard.',
        it: 'Sta accanto a Draco come una guardia del corpo.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'goyle': {
      chronicle: [
        ...philosophersStoneStudentChronicles.goyle,
        ...chamberOfSecretsChronicles.goyle,
        ...prisonerOfAzkabanChronicles.goyle,
        ...gobletOfFireChronicles.goyle,
        ...orderOfThePhoenixChronicles.goyle,
      ],
      relationships: [
        ...philosophersStoneRelationships.goyle,
        ...returningRelationships.goyle,
        ...azkabanReturningRelationships.goyle,
        ...gobletReturningRelationships.goyle,
        ...phoenixReturningRelationships.goyle,
        ...princeReturningRelationships.goyle,
      ],
      role: CRABBE_AND_GOYLE,
      affiliation: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
      ],
      log: {
        en: 'He and Crabbe are never far from Draco.',
        it: 'Lui e Tiger non si allontanano mai da Draco.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'percy-weasley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['percy-weasley'],
        ...prisonerOfAzkabanChronicles['percy-weasley'],
        ...gobletOfFireChronicles['percy-weasley'],
        ...orderOfThePhoenixChronicles['percy-weasley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['percy-weasley'],
        ...returningRelationships['percy-weasley'],
        ...azkabanReturningRelationships['percy-weasley'],
        ...gobletReturningRelationships['percy-weasley'],
        ...phoenixReturningRelationships['percy-weasley'],
        ...princeReturningRelationships['percy-weasley'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'Gryffindor prefect', it: 'Prefetto di Grifondoro' },
        },
        // The book alone: no page read has the badge in the third film.
        {
          ...NOT_SHOWN,
          chapter: 36,
          value: { en: 'Head Boy of Hogwarts', it: 'Caposcuola di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 60,
          value: {
            en: 'Ministry of Magic official',
            it: 'Funzionario del Ministero della Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: {
            en: 'Junior Assistant to the Minister for Magic',
            it: 'Assistente junior del Ministro della Magia',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 60,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'A prefect is an older student who helps the teachers keep order.',
        it: 'Un prefetto è uno studente più grande che aiuta gli insegnanti a mantenere l’ordine.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'fred-weasley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['fred-weasley'],
        ...chamberOfSecretsChronicles['fred-weasley'],
        ...prisonerOfAzkabanChronicles['fred-weasley'],
        ...gobletOfFireChronicles['fred-weasley'],
        ...orderOfThePhoenixChronicles['fred-weasley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['fred-weasley'],
        ...returningRelationships['fred-weasley'],
        ...azkabanReturningRelationships['fred-weasley'],
        ...gobletReturningRelationships['fred-weasley'],
        ...phoenixReturningRelationships['fred-weasley'],
        ...princeReturningRelationships['fred-weasley'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 123,
          film: 5,
          value: {
            en: 'Joke-maker who left Hogwarts with George',
            it: 'Inventore di scherzi, ha lasciato Hogwarts con George',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 124,
          value: {
            en: 'Owner of a joke shop, with George',
            it: 'Proprietario di un negozio di scherzi, con George',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          film: 6,
          value: {
            en: 'Owner of a joke shop in Diagon Alley, with George',
            it: 'Proprietario di un negozio di scherzi a Diagon Alley, con George',
          },
        },
      ],
      affiliation: [
        ...WEASLEY_TWINS,
        {
          ...NOT_SHOWN,
          chapter: 138,
          film: 6,
          value: {
            en: 'Weasleys’ Wizard Wheezes, in Diagon Alley',
            it: 'Tiri Vispi Weasley, a Diagon Alley',
          },
        },
      ],
      log: {
        en: 'He and George are hard to tell apart.',
        it: 'Lui e George sono difficili da distinguere.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'george-weasley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['george-weasley'],
        ...chamberOfSecretsChronicles['george-weasley'],
        ...prisonerOfAzkabanChronicles['george-weasley'],
        ...gobletOfFireChronicles['george-weasley'],
        ...orderOfThePhoenixChronicles['george-weasley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['george-weasley'],
        ...returningRelationships['george-weasley'],
        ...azkabanReturningRelationships['george-weasley'],
        ...gobletReturningRelationships['george-weasley'],
        ...phoenixReturningRelationships['george-weasley'],
        ...princeReturningRelationships['george-weasley'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 123,
          film: 5,
          value: {
            en: 'Joke-maker who left Hogwarts with Fred',
            it: 'Inventore di scherzi, ha lasciato Hogwarts con Fred',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 124,
          value: {
            en: 'Owner of a joke shop, with Fred',
            it: 'Proprietario di un negozio di scherzi, con Fred',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          film: 6,
          value: {
            en: 'Owner of a joke shop in Diagon Alley, with Fred',
            it: 'Proprietario di un negozio di scherzi a Diagon Alley, con Fred',
          },
        },
      ],
      affiliation: [
        ...WEASLEY_TWINS,
        {
          ...NOT_SHOWN,
          chapter: 138,
          film: 6,
          value: {
            en: 'Weasleys’ Wizard Wheezes, in Diagon Alley',
            it: 'Tiri Vispi Weasley, a Diagon Alley',
          },
        },
      ],
      log: {
        en: 'He goes to Hogwarts with Fred, Percy and Ron.',
        it: 'Va a Hogwarts con Fred, Percy e Ron.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'ginny-weasley': {
      chronicle: [
        ...philosophersStoneStudentChronicles['ginny-weasley'],
        ...chamberOfSecretsChronicles['ginny-weasley'],
        ...gobletOfFireChronicles['ginny-weasley'],
        ...orderOfThePhoenixChronicles['ginny-weasley'],
      ],
      relationships: [
        ...philosophersStoneRelationships['ginny-weasley'],
        ...returningRelationships['ginny-weasley'],
        ...gobletReturningRelationships['ginny-weasley'],
        ...phoenixReturningRelationships['ginny-weasley'],
        ...princeReturningRelationships['ginny-weasley'],
      ],
      role: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'Ron’s sister', it: 'Sorella di Ron' },
        },
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          value: {
            en: 'First-year at Hogwarts',
            it: 'Studentessa del primo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 40,
          film: 3,
          value: {
            en: 'Second-year at Hogwarts',
            it: 'Studentessa del secondo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 68,
          film: 4,
          value: {
            en: 'Third-year at Hogwarts',
            it: 'Studentessa del terzo anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 104,
          film: 5,
          value: {
            en: 'Fourth-year at Hogwarts',
            it: 'Studentessa del quarto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 115,
          value: {
            en: 'Fourth-year and Gryffindor Seeker',
            it: 'Studentessa del quarto anno e Cercatrice di Grifondoro',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 139,
          film: 6,
          value: {
            en: 'Fifth-year at Hogwarts',
            it: 'Studentessa del quinto anno a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 143,
          film: 6,
          value: {
            en: 'Fifth-year and Gryffindor Chaser',
            it: 'Studentessa del quinto anno e Cacciatrice di Grifondoro',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 6,
          film: 1,
          value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
        },
        {
          ...NOT_SHOWN,
          chapter: 22,
          film: 2,
          factions: ['gryffindor'],
          value: { en: 'Gryffindor', it: 'Grifondoro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 112,
          film: 5,
          factions: ['gryffindor'],
          value: {
            en: 'Gryffindor, and Dumbledore’s Army',
            it: 'Grifondoro ed Esercito di Silente',
          },
        },
      ],
      log: {
        en: 'She goes to the station with her mother to see her brothers off.',
        it: 'Accompagna con la madre i fratelli alla stazione.',
      },
      status: [{ episode: 2, chapter: 6, film: 1, value: 'alive' }],
    },
    'severus-snape': {
      chronicle: [
        ...philosophersStoneChronicles['severus-snape'],
        ...chamberOfSecretsChronicles['severus-snape'],
        ...prisonerOfAzkabanChronicles['severus-snape'],
        ...gobletOfFireChronicles['severus-snape'],
        ...orderOfThePhoenixChronicles['severus-snape'],
      ],
      relationships: [
        ...philosophersStoneRelationships['severus-snape'],
        ...returningRelationships['severus-snape'],
        ...azkabanReturningRelationships['severus-snape'],
        ...gobletReturningRelationships['severus-snape'],
        ...phoenixReturningRelationships['severus-snape'],
        ...princeReturningRelationships['severus-snape'],
      ],
      role: [
        {
          episode: 2,
          chapter: 7,
          film: 1,
          value: { en: 'Hogwarts teacher', it: 'Insegnante di Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          value: { en: 'Potions teacher', it: 'Insegnante di Pozioni' },
        },
        {
          ...NOT_SHOWN,
          chapter: 17,
          film: 1,
          value: {
            en: 'Potions teacher, who protected Harry from Quirrell',
            it: 'Insegnante di Pozioni, che ha protetto Harry da Raptor',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 87,
          film: 4,
          value: {
            en: 'Potions teacher, once a Death Eater and then a spy against Voldemort',
            it: 'Insegnante di Pozioni, un tempo Mangiamorte e poi spia contro Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 140,
          film: 6,
          value: {
            en: 'Defence Against the Dark Arts teacher',
            it: 'Insegnante di Difesa contro le Arti Oscure',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 157,
          value: {
            en: 'Defence teacher, who told Voldemort of the prophecy',
            it: 'Insegnante di Difesa, ha riferito la profezia a Voldemort',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 159,
          film: 6,
          value: {
            en: 'Teacher who killed Dumbledore',
            it: 'Insegnante che ha ucciso Silente',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 160,
          film: 6,
          value: {
            en: 'Killer of Dumbledore, who calls himself the Half-Blood Prince',
            it: 'Assassino di Silente, dice di essere il Principe Mezzosangue',
          },
        },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 8,
          film: 1,
          factions: ['slytherin'],
          value: { en: 'Slytherin', it: 'Serpeverde' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          factions: ['slytherin'],
          value: {
            en: 'Slytherin, and the Order of the Phoenix',
            it: 'Serpeverde e Ordine della Fenice',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 160,
          film: 6,
          value: {
            en: 'None. He has left Hogwarts',
            it: 'Nessuna. Ha lasciato Hogwarts',
          },
        },
      ],
      log: {
        en: 'He stares at Harry, and Harry’s scar hurts.',
        it: 'Fissa Harry, e a Harry fa male la cicatrice.',
      },
      status: [{ episode: 2, chapter: 7, film: 1, value: 'alive' }],
    },
    'filch': {
      chronicle: [
        ...philosophersStoneChronicles.filch,
        ...chamberOfSecretsChronicles.filch,
        ...gobletOfFireChronicles.filch,
        ...orderOfThePhoenixChronicles.filch,
      ],
      relationships: [
        ...philosophersStoneRelationships.filch,
        ...returningRelationships.filch,
        ...azkabanReturningRelationships.filch,
        ...gobletReturningRelationships.filch,
        ...phoenixReturningRelationships.filch,
        ...princeReturningRelationships.filch,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          value: { en: 'Caretaker', it: 'Custode' },
        },
        // The second film leaves this out.
        {
          ...NOT_SHOWN,
          chapter: 26,
          value: {
            en: 'Caretaker, from a family of wizards but without magic',
            it: 'Custode, di famiglia magica ma senza poteri',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 7,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'On the first evening Dumbledore passes on a warning from him to the whole school.',
        it: 'La prima sera Silente riferisce a tutta la scuola un suo avvertimento.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, film: 1, value: 'alive' }],
    },
    'peeves': {
      chronicle: [
        ...philosophersStoneChronicles.peeves,
        ...chamberOfSecretsChronicles.peeves,
        ...gobletOfFireChronicles.peeves,
        ...orderOfThePhoenixChronicles.peeves,
      ],
      relationships: [
        ...philosophersStoneRelationships.peeves,
        ...returningRelationships.peeves,
        ...azkabanReturningRelationships.peeves,
        ...phoenixReturningRelationships.peeves,
        ...princeReturningRelationships.peeves,
      ],
      role: { en: 'Poltergeist', it: 'Poltergeist' },
      affiliation: [
        { ...NOT_SHOWN, chapter: 7, value: { en: 'Hogwarts', it: 'Hogwarts' } },
      ],
      log: {
        en: 'Percy tells him to leave, and he drops a bundle of walking sticks on Neville.',
        it: 'Percy gli dice di andarsene, e lui lascia cadere un fascio di bastoni su Neville.',
      },
      status: [{ ...NOT_SHOWN, chapter: 7, value: 'alive' }],
    },
    'flitwick': {
      chronicle: [
        ...philosophersStoneChronicles.flitwick,
        ...orderOfThePhoenixChronicles.flitwick,
      ],
      relationships: [
        ...philosophersStoneRelationships.flitwick,
        ...azkabanReturningRelationships.flitwick,
        ...phoenixReturningRelationships.flitwick,
        ...princeReturningRelationships.flitwick,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          value: { en: 'Hogwarts teacher', it: 'Insegnante di Hogwarts' },
        },
        // The first film shows the lesson and does not say the subject.
        {
          ...NOT_SHOWN,
          chapter: 9,
          value: { en: 'Charms teacher', it: 'Insegnante di Incantesimi' },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 9,
          film: 1,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
      ],
      log: {
        en: 'He stands on a pile of books to see over his desk.',
        it: 'Sta in piedi su una pila di libri per vedere oltre la cattedra.',
      },
      status: [{ ...NOT_SHOWN, chapter: 9, film: 1, value: 'alive' }],
    },
    'firenze': {
      chronicle: [
        ...philosophersStoneChronicles.firenze,
        ...orderOfThePhoenixChronicles.firenze,
      ],
      relationships: [
        ...philosophersStoneRelationships.firenze,
        ...phoenixReturningRelationships.firenze,
        ...princeReturningRelationships.firenze,
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 15,
          film: 1,
          value: { en: 'Centaur', it: 'Centauro' },
        },
        {
          ...NOT_SHOWN,
          chapter: 120,
          value: {
            en: 'Centaur, and Divination teacher',
            it: 'Centauro e insegnante di Divinazione',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 15,
          film: 1,
          value: {
            en: 'The centaurs of the Forbidden Forest',
            it: 'I centauri della Foresta Proibita',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 121,
          value: {
            en: 'Hogwarts. The centaurs have banished him',
            it: 'Hogwarts. I centauri lo hanno bandito',
          },
        },
      ],
      log: {
        en: 'He drives away the figure that is drinking a unicorn’s blood.',
        it: 'Mette in fuga la figura che beve il sangue di un unicorno.',
      },
      status: [{ ...NOT_SHOWN, chapter: 15, film: 1, value: 'alive' }],
    },
    ...philosophersStoneWizardingWorld.dossiers,
    ...philosophersStoneHogwarts.dossiers,
    ...philosophersStoneStudents.dossiers,
    ...philosophersStoneCreatures.dossiers,
    ...philosophersStoneLater.dossiers,
    ...philosophersStoneOverlooked.dossiers,
    ...philosophersStoneOmitted.dossiers,
  },
}

/** What each place of the first story is, and who is first met there. */
export const PHILOSOPHERS_STONE_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'privet-drive': {
    form: 'street',
    region: 'surrey',
    landmark: {
      en: 'The Dursleys’ house, number four',
      it: 'La casa dei Dursley, al numero quattro',
    },
    log: {
      en: 'Harry grows up here, and for years he sleeps in the cupboard under the stairs.',
      it: 'Harry cresce qui, e per anni dorme nel ripostiglio sotto le scale.',
    },
    filedHere: [
      'harry-potter',
      'petunia-dursley',
      'dudley-dursley',
      'vernon-dursley',
      'albus-dumbledore',
      'minerva-mcgonagall',
      'rubeus-hagrid',
    ],
  },
  'hogwarts': {
    form: 'school',
    region: 'school-grounds',
    landmark: {
      en: 'The letters that invite its students',
      it: 'Le lettere che invitano gli studenti',
    },
    log: {
      en: 'A letter tells Harry that he has a place here.',
      it: 'Una lettera annuncia a Harry che è stato ammesso.',
    },
    filedHere: ['filch', 'peeves', 'flitwick'],
  },
  'diagon-alley': {
    form: 'street',
    region: 'london',
    landmark: { en: 'The cobbled street', it: 'La strada acciottolata' },
    log: {
      en: 'Harry buys what he needs for his first year here, a wand included.',
      it: 'Harry compra qui quello che serve per il primo anno, bacchetta compresa.',
    },
    filedHere: ['ollivander'],
  },
  'leaky-cauldron': {
    form: 'pub',
    region: 'london',
    landmark: {
      en: 'The pub that Muggles walk past',
      it: 'Il pub che i babbani non notano',
    },
    log: {
      en: 'The customers recognise Harry and want to shake his hand.',
      it: 'I clienti riconoscono Harry e vogliono stringergli la mano.',
    },
    filedHere: [],
  },
  'gringotts': {
    form: 'bank',
    region: 'london',
    landmark: {
      en: 'The white building above the shops',
      it: 'L’edificio bianco che sovrasta i negozi',
    },
    log: {
      en: 'Harry finds the money his parents left him. Hagrid takes a small package from another vault.',
      it: 'Harry trova il denaro che gli hanno lasciato i genitori. Hagrid ritira un pacchetto da un’altra camera blindata.',
    },
    filedHere: [],
  },
  'kings-cross': {
    form: 'station',
    region: 'london',
    landmark: {
      en: 'The two arches and the clock',
      it: 'I due archi e l’orologio',
    },
    log: {
      en: 'Harry’s ticket to Hogwarts is for a train from here.',
      it: 'Il biglietto di Harry per Hogwarts è per un treno che parte da qui.',
    },
    filedHere: [],
  },
  'platform-nine-and-three-quarters': {
    form: 'platform',
    region: 'london',
    landmark: {
      en: 'The barrier between platforms nine and ten',
      it: 'La barriera tra i binari nove e dieci',
    },
    log: {
      en: 'To reach it, you walk straight at the barrier. Ron’s mother shows Harry how.',
      it: 'Per arrivarci bisogna camminare dritti verso la barriera. La madre di Ron spiega a Harry come fare.',
    },
    filedHere: [
      'ron-weasley',
      'hermione-granger',
      'neville-longbottom',
      'draco-malfoy',
      'crabbe',
      'goyle',
      'percy-weasley',
      'fred-weasley',
      'george-weasley',
      'ginny-weasley',
    ],
  },
  'great-hall': {
    form: 'hall',
    region: 'school-grounds',
    landmark: {
      en: 'The ceiling that looks like the sky',
      it: 'Il soffitto che sembra il cielo',
    },
    log: {
      en: 'The Sorting Hat puts each first-year in a house here.',
      it: 'Qui il Cappello Parlante assegna ogni studente del primo anno a una casa.',
    },
    filedHere: ['severus-snape'],
  },
  'third-floor-corridor': {
    form: 'corridor',
    region: 'school-grounds',
    landmark: {
      en: 'The right-hand side, forbidden that year',
      it: 'Il lato destro, vietato quell’anno',
    },
    log: {
      en: 'At the first feast of Harry’s first year, Dumbledore warns the whole school to stay away from it.',
      it: 'Al primo banchetto del primo anno di Harry, Silente avverte tutta la scuola di starne alla larga.',
    },
    filedHere: [],
  },
  'forbidden-forest': {
    form: 'forest',
    region: 'school-grounds',
    landmark: {
      en: 'The old trees around the path',
      it: 'I vecchi alberi intorno al sentiero',
    },
    log: {
      en: 'Harry, Hermione and Draco serve a detention here with Hagrid, who is looking for a wounded unicorn.',
      it: 'Harry, Hermione e Draco scontano qui una punizione con Hagrid, che cerca un unicorno ferito.',
    },
    filedHere: ['firenze', 'aragog'],
  },
}
