import type { PlaceDossier } from '~/data/types'

import { princeHogwartsRelationships } from './half-blood-prince-hogwarts.relationships'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The students and staff of Hogwarts in the sixth story (#2857):
 * book 6 is chapters 133 to 162, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-sixth-story.md.
 */
export const halfBloodPrinceHogwarts: Pick<PotterSaga, 'dossiers' | 'entries'> =
  {
    entries: [
      // Books: Slughorn talks about her to Harry; Hermione says at 146 that she has met her (quoted). Films: only a photograph in the sixth, with no naming found.
      {
        id: 'gwenog-jones',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 136,
        untold: NOT_SHOWN.untold,
        name: { en: 'Gwenog Jones', it: 'Gwenog Jones' },
        summary: {
          en: 'A Quidditch player, captain of the Holyhead Harpies. At Hogwarts she was one of Slughorn’s favourites.',
          it: 'Una giocatrice di Quidditch, capitano delle Holyhead Harpies. A Hogwarts era tra i preferiti di Lumacorno.',
        },
        visual: { art: 'gwenog-jones', tint: 'green' },
      },
      // Books: Slughorn’s lunch on the train (quoted). Films: Slughorn says his surname at supper in the sixth (quoted).
      {
        id: 'marcus-belby',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 139,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Marcus Belby', it: 'Marcus Belby' },
        summary: {
          en: 'A Ravenclaw student whose uncle is a famous wizard.',
          it: 'Uno studente di Corvonero che ha per zio un mago famoso.',
        },
        visual: { art: 'marcus-belby', tint: 'azure' },
      },
      // Books: the Gryffindor trials (quoted). Films: on the team in the sixth, with no naming found.
      {
        id: 'demelza-robins',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 143,
        untold: NOT_SHOWN.untold,
        name: { en: 'Demelza Robins', it: 'Demelza Robins' },
        summary: {
          en: 'A Gryffindor student who plays Quidditch as a Chaser.',
          it: 'Una studentessa di Grifondoro che gioca a Quidditch come Cacciatrice.',
        },
        visual: { art: 'demelza-robins', tint: 'pink' },
      },
      // Books: the Gryffindor trials (quoted). Films: on the team in the sixth, with no naming found.
      {
        id: 'jimmy-peakes',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 143,
        untold: NOT_SHOWN.untold,
        name: { en: 'Jimmy Peakes', it: 'Jimmy Peakes' },
        summary: {
          en: 'A Gryffindor student, three years below Harry, who plays Quidditch as a Beater.',
          it: 'Uno studente di Grifondoro, tre anni più indietro di Harry, che gioca a Quidditch come Battitore.',
        },
        visual: { art: 'jimmy-peakes', tint: 'red' },
      },
      // Books: the Gryffindor trials (quoted). Films: on the team in the sixth, with no naming found.
      {
        id: 'ritchie-coote',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 143,
        untold: NOT_SHOWN.untold,
        name: { en: 'Ritchie Coote', it: 'Ritchie Coote' },
        summary: {
          en: 'A Gryffindor student who plays Quidditch as a Beater, next to Jimmy Peakes.',
          it: 'Uno studente di Grifondoro che gioca a Quidditch come Battitore, accanto a Jimmy Peakes.',
        },
        visual: { art: 'ritchie-coote', tint: 'sand' },
      },
      // Books: Slughorn talks about her to Harry (quoted). Films: no naming found in the sixth.
      {
        id: 'melinda-bobbin',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 143,
        untold: NOT_SHOWN.untold,
        name: { en: 'Melinda Bobbin', it: 'Melinda Bobbin' },
        summary: {
          en: 'A Hogwarts student whose family owns a large chain of apothecaries.',
          it: 'Una studentessa di Hogwarts la cui famiglia possiede una grossa catena di farmacie.',
        },
        visual: { art: 'melinda-bobbin', tint: 'lavender' },
      },
      // Books: Slughorn says “my rooms” when he invites Harry (quoted); Harry first goes in at 147. Films: the sixth, where Slughorn asks Dumbledore for a better office (quoted).
      {
        id: 'slughorns-office',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 143,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Slughorn’s office', it: 'Ufficio di Lumacorno' },
        summary: {
          en: 'The rooms at Hogwarts where Slughorn receives his guests.',
          it: 'Le stanze di Hogwarts dove Lumacorno riceve i suoi ospiti.',
        },
        visual: { art: 'slughorns-office', tint: 'ocher' },
      },
      // Books: Harry, Ron and Hermione walk behind the two friends (quoted). Films: in the cast of the sixth.
      {
        id: 'leanne',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 144,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Leanne', it: 'Leanne' },
        summary: {
          en: 'A Hogwarts student, and a friend of Katie Bell.',
          it: 'Una studentessa di Hogwarts, amica di Katie Bell.',
        },
        visual: { art: 'leanne', tint: 'cyan' },
      },
      // Books: the news comes just before the match. Films: he plays in the sixth, with no naming found.
      {
        id: 'vaisey',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 146,
        untold: NOT_SHOWN.untold,
        name: { en: 'Vaisey', it: 'Vaisey' },
        summary: {
          en: 'A Slytherin student who plays Quidditch as a Chaser.',
          it: 'Uno studente di Serpeverde che gioca a Quidditch come Cacciatore.',
        },
        visual: { art: 'vaisey', tint: 'ice' },
      },
      // Books: the match between Gryffindor and Slytherin. Films: he plays in the sixth, with no naming found.
      {
        id: 'urquhart',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 146,
        untold: NOT_SHOWN.untold,
        name: { en: 'Urquhart', it: 'Urquhart' },
        summary: {
          en: 'The captain of the Slytherin Quidditch team, where he plays as a Chaser.',
          it: 'Il capitano della squadra di Quidditch di Serpeverde, dove gioca come Cacciatore.',
        },
        visual: { art: 'urquhart', tint: 'vermilion' },
        // The portrait Urquhart Rackharrow has the same name.
        commonWord: true,
      },
      // Books: the match between Gryffindor and Slytherin (quoted). Films: no naming found in the sixth.
      {
        id: 'harper',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 146,
        untold: NOT_SHOWN.untold,
        name: { en: 'Harper', it: 'Harper' },
        summary: {
          en: 'A Slytherin student, one year below Harry, who plays Quidditch as a Seeker.',
          it: 'Uno studente di Serpeverde, un anno più indietro di Harry, che gioca a Quidditch come Cercatore.',
        },
        visual: { art: 'harper', tint: 'yellow' },
      },
      // Books: Slughorn introduces him to Harry at the party (quoted). Films: in the cast of the sixth, where nobody introduces him by name.
      {
        id: 'eldred-worple',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 147,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Eldred Worple', it: 'Eldred Worple' },
        summary: {
          en: 'A wizard who writes books. At Hogwarts he was one of Slughorn’s students.',
          it: 'Un mago che scrive libri. A Hogwarts è stato uno studente di Lumacorno.',
        },
        visual: { art: 'eldred-worple', tint: 'flamingo' },
      },
      // Books: Slughorn’s Christmas party (quoted). Films: only in the background of the sixth, where his scenes were cut, with no naming found.
      {
        id: 'sanguini',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 147,
        untold: NOT_SHOWN.untold,
        name: { en: 'Sanguini', it: 'Sanguini' },
        summary: {
          en: 'A tall, thin vampire, and a friend of Eldred Worple.',
          it: 'Un vampiro alto e magro, amico di Eldred Worple.',
        },
        visual: { art: 'sanguini', tint: 'violet' },
      },
      // Books: the students talk about the Apparition lessons (quoted). Films: no naming found in the sixth.
      {
        id: 'fergus',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 149,
        untold: NOT_SHOWN.untold,
        name: { en: 'Fergus', it: 'Fergus' },
        summary: {
          en: 'A cousin of Seamus Finnigan.',
          it: 'Un cugino di Seamus Finnigan.',
        },
        visual: { art: 'fergus', tint: 'green' },
      },
      // Books: only the surname in Slughorn’s memory (quoted); Dumbledore tells Harry the first name at 152 (quoted). Films: the surname twice in the sixth (quoted).
      {
        id: 'galatea-merrythought',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 149,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Merrythought', it: 'Gaiamens' },
        summary: {
          en: 'A Hogwarts teacher from the time when Tom Riddle was a student.',
          it: 'Insegnava a Hogwarts quando Tom Riddle era studente.',
        },
        visual: { art: 'galatea-merrythought', tint: 'blue' },
      },
      // Books: the match between Gryffindor and Hufflepuff (quoted). Films: no naming found in the sixth.
      {
        id: 'cadwallader',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 151,
        untold: NOT_SHOWN.untold,
        name: { en: 'Cadwallader', it: 'Cadwallader' },
        summary: {
          en: 'A large Hufflepuff student who plays Quidditch as a Chaser.',
          it: 'Uno studente di Tassorosso grande e grosso, che gioca a Quidditch come Cacciatore.',
        },
        visual: { art: 'cadwallader', tint: 'ocher' },
      },
      // Books: Hermione points them out (quoted). Films: no naming found in the sixth.
      {
        id: 'montgomery-sisters',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 154,
        untold: NOT_SHOWN.untold,
        name: { en: 'The Montgomery sisters', it: 'Le sorelle Montgomery' },
        summary: {
          en: 'Two sisters who are students at Hogwarts.',
          it: 'Due sorelle che studiano a Hogwarts.',
        },
        visual: { art: 'montgomery-sisters', tint: 'lavender' },
      },
      // Books: Harry copies old cards for Snape. Films: no naming found in the sixth.
      {
        id: 'bertram-aubrey',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 156,
        untold: NOT_SHOWN.untold,
        name: { en: 'Bertram Aubrey', it: 'Bertram Aubrey' },
        summary: {
          en: 'Someone who was at Hogwarts at the same time as James Potter and Sirius Black.',
          it: 'Uno studente di Hogwarts ai tempi di James Potter e Sirius Black.',
        },
        visual: { art: 'bertram-aubrey', tint: 'acid' },
      },
    ],
    dossiers: {
      'gwenog-jones': {
        relationships: princeHogwartsRelationships['gwenog-jones'],
        role: {
          en: 'Captain of the Holyhead Harpies',
          it: 'Capitano delle Holyhead Harpies',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 136,
            value: { en: 'Holyhead Harpies', it: 'Holyhead Harpies' },
          },
        ],
        log: {
          en: 'Slughorn tells Harry that she gives him free tickets whenever he wants them.',
          it: 'Lumacorno racconta a Harry che lei gli regala i biglietti ogni volta che vuole.',
        },
        status: [{ ...NOT_SHOWN, chapter: 136, value: 'alive' }],
      },
      'marcus-belby': {
        relationships: princeHogwartsRelationships['marcus-belby'],
        role: { en: 'Hogwarts student', it: 'Studente di Hogwarts' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 139,
            film: 6,
            value: { en: 'Ravenclaw', it: 'Corvonero' },
          },
        ],
        log: {
          en: 'Slughorn asks him about his famous uncle, but does not like the answer and turns to another guest.',
          it: 'Lumacorno gli chiede dello zio famoso, ma la risposta non gli piace e passa a un altro ospite.',
        },
        status: [{ ...NOT_SHOWN, chapter: 139, film: 6, value: 'alive' }],
      },
      'demelza-robins': {
        relationships: princeHogwartsRelationships['demelza-robins'],
        role: { en: 'Gryffindor Chaser', it: 'Cacciatrice di Grifondoro' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 143,
            value: { en: 'Gryffindor', it: 'Grifondoro' },
          },
        ],
        log: {
          en: 'Harry picks her for the team because she is very good at dodging Bludgers.',
          it: 'Harry la sceglie per la squadra perché è bravissima a schivare i Bolidi.',
        },
        status: [{ ...NOT_SHOWN, chapter: 143, value: 'alive' }],
      },
      'jimmy-peakes': {
        relationships: princeHogwartsRelationships['jimmy-peakes'],
        role: { en: 'Gryffindor Beater', it: 'Battitore di Grifondoro' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 143,
            value: { en: 'Gryffindor', it: 'Grifondoro' },
          },
        ],
        log: {
          en: 'At the trials he hits a Bludger so hard that it leaves a lump on Harry’s head.',
          it: 'Alle prove colpisce un Bolide così forte che a Harry resta un bernoccolo in testa.',
        },
        status: [{ ...NOT_SHOWN, chapter: 143, value: 'alive' }],
      },
      'ritchie-coote': {
        relationships: princeHogwartsRelationships['ritchie-coote'],
        role: { en: 'Gryffindor Beater', it: 'Battitore di Grifondoro' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 143,
            value: { en: 'Gryffindor', it: 'Grifondoro' },
          },
        ],
        log: {
          en: 'He does not look strong, but his aim is good, and Harry picks him for the team.',
          it: 'Non sembra robusto, ma ha una buona mira, e Harry lo sceglie per la squadra.',
        },
        status: [{ ...NOT_SHOWN, chapter: 143, value: 'alive' }],
      },
      'melinda-bobbin': {
        relationships: princeHogwartsRelationships['melinda-bobbin'],
        role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 143,
            value: { en: 'The Slug Club', it: 'Lumaclub' },
          },
        ],
        log: {
          en: 'Slughorn names her among his guests when he invites Harry to supper.',
          it: 'Lumacorno la nomina tra i suoi ospiti quando invita Harry a cena.',
        },
        status: [{ ...NOT_SHOWN, chapter: 143, value: 'alive' }],
      },
      'leanne': {
        relationships: princeHogwartsRelationships.leanne,
        role: { en: 'Hogwarts student', it: 'Studentessa di Hogwarts' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 144,
            film: 6,
            value: { en: 'Hogwarts', it: 'Hogwarts' },
          },
        ],
        log: {
          en: 'On the way back from Hogsmeade she argues with Katie about a package.',
          it: 'Sulla strada di ritorno da Hogsmeade litiga con Katie per un pacchetto.',
        },
        status: [{ ...NOT_SHOWN, chapter: 144, film: 6, value: 'alive' }],
      },
      'vaisey': {
        relationships: princeHogwartsRelationships.vaisey,
        role: { en: 'Slytherin Chaser', it: 'Cacciatore di Serpeverde' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 146,
            value: { en: 'Slytherin', it: 'Serpeverde' },
          },
        ],
        log: {
          en: 'He misses the match against Gryffindor, because a Bludger hit him on the head the day before.',
          it: 'Salta la partita contro Grifondoro, perché il giorno prima un Bolide lo ha colpito alla testa.',
        },
        status: [{ ...NOT_SHOWN, chapter: 146, value: 'alive' }],
      },
      'urquhart': {
        relationships: princeHogwartsRelationships.urquhart,
        role: { en: 'Slytherin captain', it: 'Capitano di Serpeverde' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 146,
            value: { en: 'Slytherin', it: 'Serpeverde' },
          },
        ],
        log: {
          en: 'Before the match he shakes Harry’s hand so hard that he almost crushes it.',
          it: 'Prima della partita stringe la mano a Harry così forte che quasi gliela stritola.',
        },
        status: [{ ...NOT_SHOWN, chapter: 146, value: 'alive' }],
      },
      'harper': {
        relationships: princeHogwartsRelationships.harper,
        role: {
          en: 'Slytherin Seeker in Draco Malfoy’s place',
          it: 'Cercatore di Serpeverde al posto di Draco Malfoy',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 146,
            value: { en: 'Slytherin', it: 'Serpeverde' },
          },
        ],
        log: {
          en: 'He sees the Snitch before Harry, but Harry distracts him and he misses it.',
          it: 'Vede il Boccino prima di Harry, ma Harry lo distrae e lui lo manca.',
        },
        status: [{ ...NOT_SHOWN, chapter: 146, value: 'alive' }],
      },
      'eldred-worple': {
        relationships: princeHogwartsRelationships['eldred-worple'],
        role: { en: 'Writer', it: 'Scrittore' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 147,
            film: 6,
            value: { en: 'The Slug Club', it: 'Lumaclub' },
          },
        ],
        log: {
          en: 'He is one of the guests at Slughorn’s Christmas party.',
          it: 'È uno degli ospiti alla festa di Natale di Lumacorno.',
        },
        status: [{ ...NOT_SHOWN, chapter: 147, film: 6, value: 'alive' }],
      },
      'sanguini': {
        relationships: princeHogwartsRelationships.sanguini,
        role: { en: 'Vampire', it: 'Vampiro' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 147,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Worple brings him to Slughorn’s Christmas party, and gives him a pasty to keep him away from the girls.',
          it: 'Worple lo porta alla festa di Natale di Lumacorno, e gli dà un tortino per tenerlo lontano dalle ragazze.',
        },
        status: [{ ...NOT_SHOWN, chapter: 147, value: 'unknown' }],
      },
      'fergus': {
        relationships: princeHogwartsRelationships.fergus,
        role: { en: 'Seamus’s cousin', it: 'Cugino di Seamus' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 149,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Seamus says that Fergus Apparates just to annoy him, and that he will soon do the same.',
          it: 'Seamus dice che Fergus si Materializza solo per dargli fastidio, e che presto farà lo stesso con lui.',
        },
        status: [{ ...NOT_SHOWN, chapter: 149, value: 'alive' }],
      },
      'galatea-merrythought': {
        relationships: princeHogwartsRelationships['galatea-merrythought'],
        role: [
          {
            ...NOT_SHOWN,
            chapter: 149,
            film: 6,
            value: {
              en: 'Hogwarts teacher in Tom Riddle’s time',
              it: 'Insegnante di Hogwarts ai tempi di Tom Riddle',
            },
          },
          {
            ...NOT_SHOWN,
            chapter: 152,
            value: {
              en: 'Defence Against the Dark Arts teacher in Tom Riddle’s time',
              it: 'Insegnante di Difesa contro le Arti Oscure ai tempi di Tom Riddle',
            },
          },
        ],
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 149,
            film: 6,
            value: { en: 'Hogwarts', it: 'Hogwarts' },
          },
        ],
        log: {
          en: 'In a memory, young Riddle asks Slughorn whether Professor Merrythought is about to retire.',
          it: 'In un ricordo, il giovane Riddle chiede a Lumacorno se Gaiamens sta per andare in pensione.',
        },
        status: [{ ...NOT_SHOWN, chapter: 149, film: 6, value: 'unknown' }],
        epithet: [
          {
            ...NOT_SHOWN,
            chapter: 152,
            value: { en: 'Galatea Merrythought', it: 'Galatea Gaiamens' },
          },
        ],
      },
      'cadwallader': {
        relationships: princeHogwartsRelationships.cadwallader,
        role: { en: 'Hufflepuff Chaser', it: 'Cacciatore di Tassorosso' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 151,
            value: { en: 'Hufflepuff', it: 'Tassorosso' },
          },
        ],
        log: {
          en: 'Luna forgets his name while she comments on the match, and Professor McGonagall has to tell her.',
          it: 'Luna dimentica il suo nome mentre commenta la partita, e deve dirglielo la professoressa McGranitt.',
        },
        status: [{ ...NOT_SHOWN, chapter: 151, value: 'alive' }],
      },
      'montgomery-sisters': {
        relationships: princeHogwartsRelationships['montgomery-sisters'],
        role: { en: 'Hogwarts students', it: 'Studentesse di Hogwarts' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 154,
            value: { en: 'Hogwarts', it: 'Hogwarts' },
          },
        ],
        log: {
          en: 'Hermione explains why they look so unhappy: their little brother died after Greyback attacked him.',
          it: 'Hermione spiega perché sono così tristi: il loro fratellino è morto dopo che Greyback lo ha aggredito.',
        },
        status: [{ ...NOT_SHOWN, chapter: 154, value: 'alive' }],
      },
      'bertram-aubrey': {
        relationships: princeHogwartsRelationships['bertram-aubrey'],
        role: {
          en: 'Hogwarts student in James Potter’s time',
          it: 'Studente di Hogwarts ai tempi di James Potter',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 156,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Harry reads on an old punishment card that James and Sirius swelled his head to twice its size.',
          it: 'Harry legge su una vecchia scheda di punizione che James e Sirius gli fecero diventare la testa grande il doppio.',
        },
        status: [{ ...NOT_SHOWN, chapter: 156, value: 'unknown' }],
      },
    },
  }

export const HALF_BLOOD_PRINCE_HOGWARTS_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'slughorns-office': {
    form: 'office',
    region: 'school-grounds',
    landmark: {
      en: 'The suppers for his favourite students',
      it: 'Le cene per gli studenti preferiti',
    },
    log: {
      en: 'Slughorn invites Harry to supper there with a few other students.',
      it: 'Lumacorno invita Harry a cena lì con pochi altri studenti.',
    },
    filedHere: ['eldred-worple', 'sanguini'],
  },
}
