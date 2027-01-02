import { gobletOfFireHogwarts } from './goblet-of-fire-hogwarts'
import { gobletOfFireLast } from './goblet-of-fire-last'
import { gobletOfFireMinistry } from './goblet-of-fire-ministry'
import { gobletOfFireOmitted } from './goblet-of-fire-omitted'
import { gobletOfFireTournament } from './goblet-of-fire-tournament'
import { gobletOfFireWorldCup } from './goblet-of-fire-world-cup'
import { gobletOfFireChronicles } from './goblet-of-fire.chronicle'
import { gobletLeadRelationships } from './goblet-of-fire.relationships'
import { princeReturningLaterRelationships } from './half-blood-prince-returning-later.relationships'
import { phoenixReturningLaterRelationships } from './order-of-the-phoenix-returning-later.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * The fourth story: book 4 (chapters 58 to 94) and film 4. The show has not
 * told it, so each record is `NOT_SHOWN`, unless one of the show's episodes
 * already names it. A record an earlier story names is filed with that story,
 * in `philosophers-stone-overlooked.ts`: here it would open this story's
 * heading there. The points are the Harry Potter Wiki's, listed with what is
 * still open in `docs/content-provenance/harry-potter-fourth-story.md`.
 */
export const gobletOfFire: PotterSaga = {
  name: { en: 'The Goblet of Fire', it: 'Il calice di fuoco' },
  heading: {
    id: 'the-goblet-of-fire',
    summary: {
      en: 'The fourth story: the fourth book and the fourth film.',
      it: 'La quarta storia: il quarto libro e il quarto film.',
    },
    visual: { art: 'the-goblet-of-fire', tint: 'azure' },
  },
  entries: [
    // Books: the talk about the final at The Burrow. Films: the final in the fourth.
    {
      id: 'viktor-krum',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 62,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Viktor Krum', it: 'Viktor Krum' },
      summary: {
        en: 'A young Quidditch star who plays for Bulgaria.',
        it: 'Una giovane stella del Quidditch che gioca per la Bulgaria.',
      },
      visual: { art: 'viktor-krum', tint: 'wine' },
    },
    // Books: Percy talks about him at the Burrow. Films: first met in the fourth one, after the World Cup.
    {
      id: 'barty-crouch',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 62,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Barty Crouch', it: 'Barty Crouch' },
      summary: {
        en: 'An important official at the Ministry of Magic, in charge of dealings with other countries.',
        it: 'Un importante funzionario del Ministero della Magia, responsabile dei rapporti con gli altri Paesi.',
      },
      visual: { art: 'barty-crouch', tint: 'teal' },
    },
    // Books: the Weasleys read her article. Films: she introduces herself to the champions in the fourth one.
    {
      id: 'rita-skeeter',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 67,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Rita Skeeter', it: 'Rita Skeeter' },
      summary: {
        en: 'A reporter whose articles make people angry.',
        it: 'Una giornalista che con i suoi articoli fa arrabbiare la gente.',
      },
      visual: { art: 'rita-skeeter', tint: 'flamingo' },
    },
    // Books: the Weasleys talk about him at the Burrow. Films: in the Great Hall Ron says “Mad-Eye Moody”, and Hermione his full name (quoted).
    {
      id: 'alastor-moody',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 68,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Alastor Moody', it: 'Alastor Moody' },
      summary: {
        en: 'A retired Auror, known as Mad-Eye, who spent his career catching Dark wizards.',
        it: 'Un Auror in pensione, detto Malocchio, che per tutta la carriera ha dato la caccia ai maghi oscuri.',
      },
      visual: { art: 'alastor-moody', tint: 'wine' },
    },
    // Books: Dumbledore greets him when he leaves the ship; Sirius tells Harry about his past. Films: he enters the Great Hall in the fourth; Sirius tells the same.
    {
      id: 'igor-karkaroff',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 72,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Igor Karkaroff', it: 'Igor Karkaroff' },
      summary: {
        en: 'The man who brings the Durmstrang students to Hogwarts for the Triwizard Tournament.',
        it: 'L’uomo che porta a Hogwarts gli studenti di Durmstrang per il Torneo Tremaghi.',
      },
      visual: { art: 'igor-karkaroff', tint: 'ice' },
    },
    // Books: Dumbledore reads her name from the goblet. Films: the same draw in the fourth, which says nothing of her grandmother.
    {
      id: 'fleur-delacour',
      kind: 'character',
      revealedAtEpisode: NOT_SHOWN.episode,
      revealedAtChapter: 73,
      revealedAtFilm: 4,
      untold: NOT_SHOWN.untold,
      name: { en: 'Fleur Delacour', it: 'Fleur Delacour' },
      summary: {
        en: 'The student of Beauxbatons who was chosen for the Triwizard Tournament.',
        it: 'La studentessa di Beauxbatons che è stata scelta per il Torneo Tremaghi.',
      },
      visual: { art: 'fleur-delacour', tint: 'azure' },
    },
    ...gobletOfFireWorldCup.entries,
    ...gobletOfFireMinistry.entries,
    ...gobletOfFireHogwarts.entries,
    ...gobletOfFireTournament.entries,
    ...gobletOfFireLast.entries,
    ...gobletOfFireOmitted.entries,
  ],
  dossiers: {
    'viktor-krum': {
      chronicle: gobletOfFireChronicles['viktor-krum'],
      relationships: gobletLeadRelationships['viktor-krum'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          film: 4,
          value: { en: 'Seeker for Bulgaria', it: 'Cercatore della Bulgaria' },
        },
        {
          ...NOT_SHOWN,
          chapter: 72,
          film: 4,
          value: {
            en: 'Seeker for Bulgaria and Durmstrang student',
            it: 'Cercatore della Bulgaria e studente di Durmstrang',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 73,
          film: 4,
          value: {
            en: 'Seeker for Bulgaria and champion of Durmstrang',
            it: 'Cercatore della Bulgaria e campione di Durmstrang',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          film: 4,
          value: {
            en: 'Bulgaria’s national Quidditch team',
            it: 'Nazionale bulgara di Quidditch',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 72,
          film: 4,
          value: {
            en: 'Durmstrang, and Bulgaria’s national Quidditch team',
            it: 'Durmstrang e Nazionale bulgara di Quidditch',
          },
        },
      ],
      log: {
        en: 'The Weasleys talk about him before the final of the Quidditch World Cup.',
        it: 'I Weasley parlano di lui prima della finale della Coppa del Mondo di Quidditch.',
      },
      status: [{ ...NOT_SHOWN, chapter: 62, film: 4, value: 'alive' }],
    },
    'barty-crouch': {
      chronicle: gobletOfFireChronicles['barty-crouch'],
      relationships: gobletLeadRelationships['barty-crouch'],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          film: 4,
          value: {
            en: 'Head of International Magical Co-operation',
            it: 'Capo dell’Ufficio per la Cooperazione Magica Internazionale',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 84,
          value: {
            en: 'Head of International Magical Co-operation, and once of Magical Law Enforcement',
            it: 'Capo della Cooperazione Magica Internazionale, un tempo dell’Applicazione della Legge sulla Magia',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          value: {
            en: 'Ministry of Magic official who secretly got his son out of Azkaban',
            it: 'Funzionario del Ministero della Magia che fece uscire di nascosto il figlio da Azkaban',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 62,
          film: 4,
          value: { en: 'Ministry of Magic', it: 'Ministero della Magia' },
        },
      ],
      log: {
        en: 'At the Ministry Percy Weasley admires him so much that his brothers make fun of it.',
        it: 'Al Ministero Percy Weasley lo ammira tanto che i fratelli lo prendono in giro.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 62, film: 4, value: 'alive' },
        { ...NOT_SHOWN, chapter: 85, value: 'unknown' },
        { ...NOT_SHOWN, chapter: 92, film: 4, value: 'deceased' },
      ],
    },
    'rita-skeeter': {
      chronicle: [
        ...gobletOfFireChronicles['rita-skeeter'],
        ...orderOfThePhoenixChronicles['rita-skeeter'],
      ],
      relationships: [
        ...gobletLeadRelationships['rita-skeeter'],
        ...phoenixReturningLaterRelationships['rita-skeeter'],
        ...princeReturningLaterRelationships['rita-skeeter'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 67,
          film: 4,
          value: {
            en: 'Reporter for the Daily Prophet',
            it: 'Giornalista della Gazzetta del Profeta',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 94,
          value: {
            en: 'Reporter who can turn into a beetle, and kept it secret',
            it: 'Giornalista che sa trasformarsi in uno scarabeo, e lo teneva segreto',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: {
            en: 'Out-of-work reporter who can turn into a beetle',
            it: 'Giornalista senza lavoro che sa trasformarsi in uno scarabeo',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 67,
          film: 4,
          value: { en: 'The Daily Prophet', it: 'La Gazzetta del Profeta' },
        },
        {
          ...NOT_SHOWN,
          chapter: 119,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
      ],
      log: {
        en: 'Her article on the World Cup attacks the Ministry, and Arthur Weasley is annoyed to see her name.',
        it: 'Il suo articolo sulla Coppa del Mondo attacca il Ministero, e Arthur Weasley si irrita nel leggere il suo nome.',
      },
      status: [{ ...NOT_SHOWN, chapter: 67, film: 4, value: 'alive' }],
    },
    'alastor-moody': {
      chronicle: [
        ...gobletOfFireChronicles['alastor-moody'],
        ...orderOfThePhoenixChronicles['alastor-moody'],
      ],
      relationships: [
        ...gobletLeadRelationships['alastor-moody'],
        ...phoenixReturningLaterRelationships['alastor-moody'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 68,
          film: 4,
          value: { en: 'Retired Auror', it: 'Auror in pensione' },
        },
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: {
            en: 'Retired Auror, and Defence Against the Dark Arts teacher',
            it: 'Auror in pensione e insegnante di Difesa contro le Arti Oscure',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          film: 4,
          value: {
            en: 'Retired Auror, held prisoner while an impostor taught in his place',
            it: 'Auror in pensione, tenuto prigioniero mentre un impostore insegnava al suo posto',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: {
            en: 'Retired Auror, and a member of the Order of the Phoenix',
            it: 'Auror in pensione e membro dell’Ordine della Fenice',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 68,
          film: 4,
          value: { en: 'None known', it: 'Nessuna nota' },
        },
        {
          ...NOT_SHOWN,
          chapter: 69,
          value: { en: 'Hogwarts', it: 'Hogwarts' },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          film: 4,
          value: {
            en: 'None. An impostor took his place at Hogwarts',
            it: 'Nessuna. Un impostore ha preso il suo posto a Hogwarts',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          film: 5,
          value: { en: 'The Order of the Phoenix', it: 'Ordine della Fenice' },
        },
      ],
      log: {
        en: 'Half the cells in Azkaban are full thanks to him, and people say that he has grown strange.',
        it: 'Metà delle celle di Azkaban è piena grazie a lui, e si dice che sia diventato strano.',
      },
      status: [{ ...NOT_SHOWN, chapter: 68, film: 4, value: 'alive' }],
    },
    'igor-karkaroff': {
      chronicle: gobletOfFireChronicles['igor-karkaroff'],
      relationships: [
        ...gobletLeadRelationships['igor-karkaroff'],
        ...princeReturningLaterRelationships['igor-karkaroff'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 72,
          film: 4,
          value: {
            en: 'Headmaster of Durmstrang',
            it: 'Preside di Durmstrang',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 76,
          film: 4,
          value: {
            en: 'Headmaster of Durmstrang and former Death Eater',
            it: 'Preside di Durmstrang ed ex Mangiamorte',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          value: {
            en: 'Former Death Eater, on the run',
            it: 'Ex Mangiamorte in fuga',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 138,
          value: {
            en: 'Former Death Eater, killed while on the run',
            it: 'Ex Mangiamorte, ucciso durante la fuga',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 72,
          film: 4,
          value: { en: 'Durmstrang', it: 'Durmstrang' },
        },
        {
          ...NOT_SHOWN,
          chapter: 92,
          value: {
            en: 'None. He has left Durmstrang',
            it: 'Nessuna. Ha lasciato Durmstrang',
          },
        },
      ],
      log: {
        en: 'He arrives at Hogwarts with his students and greets Dumbledore.',
        it: 'Arriva a Hogwarts con i suoi studenti e saluta Silente.',
      },
      status: [
        { ...NOT_SHOWN, chapter: 72, film: 4, value: 'alive' },
        { ...NOT_SHOWN, chapter: 138, value: 'deceased' },
      ],
    },
    'fleur-delacour': {
      chronicle: [
        ...gobletOfFireChronicles['fleur-delacour'],
        ...orderOfThePhoenixChronicles['fleur-delacour'],
      ],
      relationships: [
        ...gobletLeadRelationships['fleur-delacour'],
        ...phoenixReturningLaterRelationships['fleur-delacour'],
        ...princeReturningLaterRelationships['fleur-delacour'],
      ],
      role: [
        {
          ...NOT_SHOWN,
          chapter: 73,
          film: 4,
          value: {
            en: 'Champion of Beauxbatons',
            it: 'Campionessa di Beauxbatons',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 75,
          value: {
            en: 'Champion of Beauxbatons, with a Veela for a grandmother',
            it: 'Campionessa di Beauxbatons, con una nonna Veela',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: {
            en: 'Former champion of Beauxbatons, who works for Gringotts',
            it: 'Ex campionessa di Beauxbatons, lavora per la Gringott',
          },
        },
        {
          ...NOT_SHOWN,
          chapter: 137,
          value: {
            en: 'Former champion of Beauxbatons, who will marry Bill Weasley',
            it: 'Ex campionessa di Beauxbatons, sposerà Bill Weasley',
          },
        },
      ],
      affiliation: [
        {
          ...NOT_SHOWN,
          chapter: 73,
          film: 4,
          value: { en: 'Beauxbatons', it: 'Beauxbatons' },
        },
        {
          ...NOT_SHOWN,
          chapter: 98,
          value: { en: 'Gringotts', it: 'Gringott' },
        },
      ],
      log: {
        en: 'The Goblet of Fire chooses her to compete for her school.',
        it: 'Il Calice di Fuoco la sceglie per gareggiare per la sua scuola.',
      },
      status: [{ ...NOT_SHOWN, chapter: 73, film: 4, value: 'alive' }],
    },
    ...gobletOfFireWorldCup.dossiers,
    ...gobletOfFireMinistry.dossiers,
    ...gobletOfFireHogwarts.dossiers,
    ...gobletOfFireTournament.dossiers,
    ...gobletOfFireLast.dossiers,
    ...gobletOfFireOmitted.dossiers,
  },
}
