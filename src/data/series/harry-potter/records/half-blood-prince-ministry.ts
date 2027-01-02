import type { PlaceDossier } from '~/data/types'

import { princeMinistryRelationships } from './half-blood-prince-ministry.relationships'
import { NOT_SHOWN, type PotterSaga, type PotterVocabulary } from './saga'

/**
 * The Ministry, the press and the shops (#2856):
 * book 6 is chapters 133 to 162, and the show has not told it. Gates and what is
 * still open: docs/content-provenance/harry-potter-sixth-story.md.
 */
export const halfBloodPrinceMinistry: Pick<PotterSaga, 'dossiers' | 'entries'> =
  {
    entries: [
      // Books: Scrimgeour speaks of him to the Prime Minister (quoted). Films: not in the sixth.
      {
        id: 'herbert-chorley',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 133,
        untold: NOT_SHOWN.untold,
        name: { en: 'Herbert Chorley', it: 'Herbert Chorley' },
        summary: {
          en: 'A Muggle politician who works for the Prime Minister.',
          it: 'Un politico babbano che lavora per il Primo Ministro.',
        },
        visual: { art: 'herbert-chorley', tint: 'yellow' },
      },
      // Books: the first chapter of the sixth takes place here. Films: not in the sixth. A plain description, not a name anyone says.
      {
        id: 'prime-ministers-office',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 133,
        untold: NOT_SHOWN.untold,
        name: {
          en: 'The Prime Minister’s office',
          it: 'Ufficio del Primo Ministro',
        },
        summary: {
          en: 'The office of the Muggle Prime Minister, in London.',
          it: 'L’ufficio del Primo Ministro babbano, a Londra.',
        },
        visual: { art: 'prime-ministers-office', tint: 'blue' },
      },
      // Books: Dumbledore says its name to Harry when they arrive (quoted). Films: the same visit in the sixth.
      {
        id: 'budleigh-babberton',
        kind: 'place',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 136,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Budleigh Babberton', it: 'Budleigh Babberton' },
        summary: {
          en: 'A small Muggle village in England.',
          it: 'Un piccolo villaggio babbano in Inghilterra.',
        },
        visual: { art: 'budleigh-babberton', tint: 'green' },
      },
      // Books: Slughorn speaks of him to Harry (quoted). Films: no naming found in the sixth.
      {
        id: 'dirk-cresswell',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 136,
        untold: NOT_SHOWN.untold,
        name: { en: 'Dirk Cresswell', it: 'Dirk Cresswell' },
        summary: {
          en: 'A Muggle-born wizard whom Horace Slughorn taught at Hogwarts, in the year after Lily Evans.',
          it: 'Un mago Nato Babbano, allievo di Horace Lumacorno a Hogwarts un anno dopo Lily Evans.',
        },
        visual: { art: 'dirk-cresswell', tint: 'orange' },
      },
      // Books: Slughorn shows his photograph to Harry. Films: in a photograph in the sixth, where nobody names him and the part has no credit.
      {
        id: 'barnabas-cuffe',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 136,
        untold: NOT_SHOWN.untold,
        name: { en: 'Barnabas Cuffe', it: 'Barnabas Cuffe' },
        summary: {
          en: 'The editor of the Daily Prophet, and a former pupil of Horace Slughorn.',
          it: 'Il direttore della Gazzetta del Profeta, ex allievo di Horace Lumacorno.',
        },
        visual: { art: 'barnabas-cuffe', tint: 'cyan' },
      },
      // Books: Slughorn speaks of him to Harry. Films: only in the script of the sixth.
      {
        id: 'ambrosius-flume',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 136,
        untold: NOT_SHOWN.untold,
        name: { en: 'Ambrosius Flume', it: 'Ambrosius Flume' },
        summary: {
          en: 'The wizard who runs Honeydukes, and a former pupil of Horace Slughorn.',
          it: 'Il mago che gestisce Mielandia, ex allievo di Horace Lumacorno.',
        },
        visual: { art: 'ambrosius-flume', tint: 'pink' },
      },
      // Books: Slughorn names him to Harry. Films: no naming found in the sixth.
      {
        id: 'ciceron-harkiss',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 136,
        untold: NOT_SHOWN.untold,
        name: { en: 'Ciceron Harkiss', it: 'Ciceron Harkiss' },
        summary: {
          en: 'The wizard who gave Ambrosius Flume his first job.',
          it: 'Il mago che ha dato ad Ambrosius Flume il primo lavoro.',
        },
        visual: { art: 'ciceron-harkiss', tint: 'sand' },
      },
      // Books: Bill speaks of him to Harry (quoted). Films: no naming found in the sixth.
      {
        id: 'arkie-philpott',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 138,
        untold: NOT_SHOWN.untold,
        name: { en: 'Arkie Philpott', it: 'Arkie Philpott' },
        summary: {
          en: 'A wizard who is a customer of Gringotts.',
          it: 'Un mago, cliente della Gringott.',
        },
        visual: { art: 'arkie-philpott', tint: 'lavender' },
      },
      // Books: Harry sees her in the shop (her words are quoted). Films: an assistant with long brown hair is seen in the sixth, with no name and no credit.
      {
        id: 'verity',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 138,
        untold: NOT_SHOWN.untold,
        name: { en: 'Verity', it: 'Verity' },
        summary: {
          en: 'A young witch with short blonde hair who works in Fred and George Weasley’s shop.',
          it: 'Una giovane strega con i capelli biondi e corti che lavora nel negozio di Fred e George Weasley.',
        },
        visual: { art: 'verity', tint: 'teal' },
      },
      // Books: Slughorn asks Marcus about him on the train. Films: the wiki says that the sixth only speaks of an uncle.
      {
        id: 'damocles',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 139,
        untold: NOT_SHOWN.untold,
        name: { en: 'Damocles', it: 'Damocles' },
        summary: {
          en: 'The wizard who invented the Wolfsbane Potion. He is Marcus Belby’s uncle.',
          it: 'Il mago che ha inventato la Pozione Antilupo. È lo zio di Marcus Belby.',
        },
        visual: { art: 'damocles', tint: 'violet' },
      },
      // Books: Slughorn asks Cormac about him on the train (quoted). Films: the wiki lists a mention in the sixth, without the words.
      {
        id: 'tiberius',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 139,
        untold: NOT_SHOWN.untold,
        name: { en: 'Tiberius', it: 'Tiberius' },
        summary: {
          en: 'Cormac McLaggen’s uncle. He knows important people at the Ministry of Magic.',
          it: 'Lo zio di Cormac McLaggen. Conosce persone importanti al Ministero della Magia.',
        },
        visual: { art: 'tiberius', tint: 'ocher' },
        // The judge Tiberius Ogden has the same first name.
        commonWord: true,
      },
      // Books: Cormac says his name on the train (quoted). Films: no naming found in the sixth.
      {
        id: 'bertie-higgs',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 139,
        untold: NOT_SHOWN.untold,
        name: { en: 'Bertie Higgs', it: 'Bertie Higgs' },
        summary: {
          en: 'A wizard who has hunted Nogtails with Rufus Scrimgeour.',
          it: 'Un mago che è andato a caccia di Nogtail con Rufus Scrimgeour.',
        },
        visual: { art: 'bertie-higgs', tint: 'red' },
      },
      // Books: Tonks says the name to Harry (quoted). Films: no naming found in the sixth.
      {
        id: 'proudfoot',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 140,
        untold: NOT_SHOWN.untold,
        name: { en: 'Proudfoot', it: 'Proudfoot' },
        summary: {
          en: 'An Auror of the Ministry of Magic.',
          it: 'Auror del Ministero della Magia.',
        },
        visual: { art: 'proudfoot', tint: 'azure' },
      },
      // Books: Tonks says the name to Harry (quoted). Films: no naming found in the sixth.
      {
        id: 'savage',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 140,
        untold: NOT_SHOWN.untold,
        name: { en: 'Savage', it: 'Savage' },
        summary: {
          en: 'An Auror of the Ministry of Magic.',
          it: 'Auror del Ministero della Magia.',
        },
        visual: { art: 'savage', tint: 'wine' },
      },
      // Books: he wrote the book Harry needs for Potions. Films: his name is printed on the book in the sixth, with no spoken naming found.
      {
        id: 'libatius-borage',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 141,
        untold: NOT_SHOWN.untold,
        name: { en: 'Libatius Borage', it: 'Libatius Borage' },
        summary: {
          en: 'The wizard who wrote Advanced Potion-Making, a school book.',
          it: 'Il mago che ha scritto Pozioni Avanzate, un libro di scuola.',
        },
        visual: { art: 'libatius-borage', tint: 'green' },
      },
      // Books: Slughorn says his name in the first Potions lesson (quoted). Films: no naming found in the sixth.
      {
        id: 'hector-dagworth-granger',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 141,
        untold: NOT_SHOWN.untold,
        name: { en: 'Hector Dagworth-Granger', it: 'Hector Dagworth-Granger' },
        summary: {
          en: 'The wizard who founded the Most Extraordinary Society of Potioneers.',
          it: 'Il mago che ha fondato la Strastraordinaria Società dei Pozionanti.',
        },
        visual: { art: 'hector-dagworth-granger', tint: 'ice' },
      },
      // Books: Draco says his name in the first Potions lesson (quoted). Films: no naming found in the sixth.
      {
        id: 'abraxas-malfoy',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 141,
        untold: NOT_SHOWN.untold,
        name: { en: 'Abraxas Malfoy', it: 'Abraxas Malfoy' },
        summary: {
          en: 'Draco Malfoy’s grandfather, who died of dragon pox.',
          it: 'Il nonno di Draco Malfoy, morto di vaiolo di drago.',
        },
        visual: { art: 'abraxas-malfoy', tint: 'lavender' },
      },
      // Books: Dumbledore says his name to Harry (quoted). Films: no naming found in the sixth.
      {
        id: 'humphrey-belcher',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 142,
        untold: NOT_SHOWN.untold,
        name: { en: 'Humphrey Belcher', it: 'Humphrey Belcher' },
        summary: {
          en: 'A wizard who thought that a cauldron made of cheese was a good idea.',
          it: 'Un mago convinto che un calderone di formaggio fosse una buona idea.',
        },
        visual: { art: 'humphrey-belcher', tint: 'yellow' },
      },
      // Books: Ginny names her in a quarrel with Ron. Films: no naming found in the sixth.
      {
        id: 'auntie-muriel',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 146,
        untold: NOT_SHOWN.untold,
        name: { en: 'Auntie Muriel', it: 'Zia Muriel' },
        summary: {
          en: 'A relative of the Weasleys.',
          it: 'Una parente dei Weasley.',
        },
        visual: { art: 'auntie-muriel', tint: 'magenta' },
      },
      // Books: Scrimgeour says his name to Harry at the Burrow (quoted). Films: no naming found in the sixth.
      {
        id: 'gawain-robards',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 148,
        untold: NOT_SHOWN.untold,
        name: { en: 'Gawain Robards', it: 'Gawain Robards' },
        summary: {
          en: 'The wizard who leads the Aurors after Rufus Scrimgeour.',
          it: 'Il mago che guida gli Auror dopo Rufus Scrimgeour.',
        },
        visual: { art: 'gawain-robards', tint: 'blue' },
      },
      // Books: he teaches the sixth years in the Great Hall (his words are quoted). Films: not in the sixth.
      {
        id: 'wilkie-twycross',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 150,
        untold: NOT_SHOWN.untold,
        name: { en: 'Wilkie Twycross', it: 'Wilkie Twycross' },
        summary: {
          en: 'A pale Ministry wizard with wispy hair who teaches students to Apparate.',
          it: 'Un mago del Ministero, pallido e con i capelli radi, che insegna agli studenti a Materializzarsi.',
        },
        visual: { art: 'wilkie-twycross', tint: 'sand' },
      },
      // Books: Hermione says his name over the newspaper (quoted). Films: no naming found in the sixth.
      {
        id: 'octavius-pepper',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 153,
        untold: NOT_SHOWN.untold,
        name: { en: 'Octavius Pepper', it: 'Octavius Pepper' },
        summary: {
          en: 'A wizard whose disappearance is in the Daily Prophet.',
          it: 'Un mago la cui scomparsa è sulla Gazzetta del Profeta.',
        },
        visual: { art: 'octavius-pepper', tint: 'orange' },
      },
      // Books: his name is in the song (quoted). Films: the same song in the sixth, where only the last verse is heard.
      {
        id: 'odo',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 154,
        revealedAtFilm: 6,
        untold: NOT_SHOWN.untold,
        name: { en: 'Odo', it: 'Odo' },
        summary: {
          en: 'The hero of a sad wizarding song.',
          it: 'L’eroe di una triste canzone dei maghi.',
        },
        visual: { art: 'odo', tint: 'teal' },
      },
      // Books: Hermione tells Harry what she has found. Films: no naming found in the sixth.
      {
        id: 'rosalind-antigone-bungs',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 162,
        untold: NOT_SHOWN.untold,
        name: { en: 'Rosalind Antigone Bungs', it: 'Rosalind Antigone Bungs' },
        summary: {
          en: 'A witch whose initials are R.A.B.',
          it: 'Una strega con le iniziali R.A.B.',
        },
        visual: { art: 'rosalind-antigone-bungs', tint: 'flamingo' },
      },
      // Books: Hermione tells Harry what she has found. Films: no naming found in the sixth.
      {
        id: 'rupert-brookstanton',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 162,
        untold: NOT_SHOWN.untold,
        name: {
          en: 'Rupert ‘Axebanger’ Brookstanton',
          it: 'Rupert Brookstanton',
        },
        summary: {
          en: 'A wizard known by the nickname Axebanger.',
          it: 'Un mago che in inglese ha il soprannome Axebanger.',
        },
        visual: { art: 'rupert-brookstanton', tint: 'cyan' },
      },
    ],
    dossiers: {
      'herbert-chorley': {
        relationships: princeMinistryRelationships['herbert-chorley'],
        role: {
          en: 'Junior minister in the Muggle government',
          it: 'Sottosegretario del governo babbano',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 133,
            value: { en: 'The Muggle government', it: 'Governo babbano' },
          },
        ],
        log: {
          en: 'He quacks like a duck in public, and Scrimgeour blames a badly done Imperius Curse for it.',
          it: 'Fa il verso della papera in pubblico, e Scrimgeour dice che la causa è una Maledizione Imperius fatta male.',
        },
        status: [{ ...NOT_SHOWN, chapter: 133, value: 'alive' }],
      },
      'dirk-cresswell': {
        relationships: princeMinistryRelationships['dirk-cresswell'],
        role: {
          en: 'Head of the Goblin Liaison Office',
          it: 'Capo dell’Ufficio delle Relazioni con i Folletti',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 136,
            value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
          },
        ],
        log: {
          en: 'Slughorn calls him a gifted student, who still tells him what goes on at Gringotts.',
          it: 'Lumacorno lo ricorda come uno studente dotato, che ancora gli racconta che cosa succede alla Gringott.',
        },
        status: [{ ...NOT_SHOWN, chapter: 136, value: 'alive' }],
      },
      'barnabas-cuffe': {
        relationships: princeMinistryRelationships['barnabas-cuffe'],
        role: {
          en: 'Editor of the Daily Prophet',
          it: 'Direttore della Gazzetta del Profeta',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 136,
            value: { en: 'The Daily Prophet', it: 'La Gazzetta del Profeta' },
          },
        ],
        log: {
          en: 'Slughorn shows Harry his photograph, and says that he is always glad to hear Slughorn’s view of the news.',
          it: 'Lumacorno mostra a Harry la sua foto, e dice che ascolta sempre volentieri la sua opinione sulle notizie.',
        },
        status: [{ ...NOT_SHOWN, chapter: 136, value: 'alive' }],
      },
      'ambrosius-flume': {
        relationships: princeMinistryRelationships['ambrosius-flume'],
        role: { en: 'Owner of Honeydukes', it: 'Proprietario di Mielandia' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 136,
            value: { en: 'Honeydukes', it: 'Mielandia' },
          },
        ],
        log: {
          en: 'He sends Slughorn a hamper every birthday, because Slughorn helped him to find his first job.',
          it: 'Manda a Lumacorno un cesto a ogni compleanno, perché lui lo ha aiutato a trovare il primo lavoro.',
        },
        status: [{ ...NOT_SHOWN, chapter: 136, value: 'alive' }],
      },
      'ciceron-harkiss': {
        relationships: princeMinistryRelationships['ciceron-harkiss'],
        role: {
          en: 'Ambrosius Flume’s first employer',
          it: 'Primo datore di lavoro di Ambrosius Flume',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 136,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Slughorn tells Harry that he introduced Flume to this man.',
          it: 'Lumacorno racconta a Harry di avergli presentato Flume.',
        },
        status: [{ ...NOT_SHOWN, chapter: 136, value: 'unknown' }],
      },
      'arkie-philpott': {
        relationships: princeMinistryRelationships['arkie-philpott'],
        role: { en: 'Customer of Gringotts', it: 'Cliente della Gringott' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 138,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Bill tells Harry how the goblins searched this man at the bank, now that security is tighter.',
          it: 'Bill racconta a Harry come i folletti lo hanno perquisito alla banca, ora che i controlli sono più severi.',
        },
        status: [{ ...NOT_SHOWN, chapter: 138, value: 'alive' }],
      },
      'verity': {
        relationships: princeMinistryRelationships.verity,
        role: {
          en: 'Assistant at Weasleys’ Wizard Wheezes',
          it: 'Commessa dei Tiri Vispi Weasley',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 138,
            value: { en: 'Weasleys’ Wizard Wheezes', it: 'Tiri Vispi Weasley' },
          },
        ],
        log: {
          en: 'She comes to tell the twins about a customer, and calls each of them Mr Weasley.',
          it: 'Viene ad avvisare i gemelli di un cliente, e chiama tutti e due signor Weasley.',
        },
        status: [{ ...NOT_SHOWN, chapter: 138, value: 'alive' }],
      },
      'damocles': {
        relationships: princeMinistryRelationships.damocles,
        role: {
          en: 'Inventor of the Wolfsbane Potion',
          it: 'Inventore della Pozione Antilupo',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 139,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Slughorn, who once taught him, asks Marcus about him. Marcus hardly ever sees him.',
          it: 'Lumacorno, che è stato suo insegnante, chiede di lui a Marcus. Marcus non lo vede quasi mai.',
        },
        status: [{ ...NOT_SHOWN, chapter: 139, value: 'alive' }],
      },
      'tiberius': {
        relationships: princeMinistryRelationships.tiberius,
        role: { en: 'Cormac McLaggen’s uncle', it: 'Zio di Cormac McLaggen' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 139,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Slughorn says that Tiberius has a picture of himself and Cormac hunting Nogtails.',
          it: 'Lumacorno dice che Tiberius ha una foto di sé e Cormac a caccia di Nogtail.',
        },
        status: [{ ...NOT_SHOWN, chapter: 139, value: 'alive' }],
      },
      'bertie-higgs': {
        relationships: princeMinistryRelationships['bertie-higgs'],
        role: {
          en: 'Hunting companion of Tiberius and Scrimgeour',
          it: 'Compagno di caccia di Tiberius e Scrimgeour',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 139,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Cormac McLaggen names him when he tells Slughorn about a hunt with his uncle.',
          it: 'Cormac McLaggen lo nomina quando racconta a Lumacorno di una caccia con lo zio.',
        },
        status: [{ ...NOT_SHOWN, chapter: 139, value: 'alive' }],
      },
      'proudfoot': {
        relationships: princeMinistryRelationships.proudfoot,
        role: {
          en: 'Auror posted in Hogsmeade',
          it: 'Auror di guardia a Hogsmeade',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 140,
            value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
          },
        ],
        log: {
          en: 'Tonks tells Harry that Proudfoot is in Hogsmeade with her, to give the school extra protection.',
          it: 'Tonks dice a Harry che Proudfoot è a Hogsmeade con lei, per proteggere meglio la scuola.',
        },
        status: [{ ...NOT_SHOWN, chapter: 140, value: 'alive' }],
      },
      'savage': {
        relationships: princeMinistryRelationships.savage,
        role: {
          en: 'Auror posted in Hogsmeade',
          it: 'Auror di guardia a Hogsmeade',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 140,
            value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
          },
        ],
        log: {
          en: 'When Harry asks Tonks who else is guarding Hogsmeade, Savage is one of the names she gives.',
          it: 'Harry chiede a Tonks chi altro è di guardia a Hogsmeade, e Savage è uno dei nomi che lei fa.',
        },
        status: [{ ...NOT_SHOWN, chapter: 140, value: 'alive' }],
      },
      'libatius-borage': {
        relationships: princeMinistryRelationships['libatius-borage'],
        role: {
          en: 'Author of Advanced Potion-Making',
          it: 'Autore di Pozioni Avanzate',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 141,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Harry needs his book for Slughorn’s lessons, and has to borrow an old copy.',
          it: 'A Harry serve il suo libro per le lezioni di Lumacorno, e deve prenderne in prestito una vecchia copia.',
        },
        status: [{ ...NOT_SHOWN, chapter: 141, value: 'unknown' }],
      },
      'hector-dagworth-granger': {
        relationships: princeMinistryRelationships['hector-dagworth-granger'],
        role: {
          en: 'Founder of a society of potion-makers',
          it: 'Fondatore di una società di pozionisti',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 141,
            value: {
              en: 'The Most Extraordinary Society of Potioneers',
              it: 'Strastraordinaria Società dei Pozionanti',
            },
          },
        ],
        log: {
          en: 'Slughorn asks Hermione whether she is related to him. She does not think so, because she is Muggle-born.',
          it: 'Lumacorno chiede a Hermione se è una sua parente. Lei non crede, perché è Nata Babbana.',
        },
        status: [{ ...NOT_SHOWN, chapter: 141, value: 'unknown' }],
      },
      'abraxas-malfoy': {
        relationships: princeMinistryRelationships['abraxas-malfoy'],
        role: { en: 'Draco Malfoy’s grandfather', it: 'Nonno di Draco Malfoy' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 141,
            value: { en: 'The Malfoy family', it: 'Famiglia Malfoy' },
          },
        ],
        log: {
          en: 'Draco names him to Slughorn to make a good impression, but it does not work.',
          it: 'Draco lo nomina a Lumacorno per fare buona impressione, ma non funziona.',
        },
        status: [{ ...NOT_SHOWN, chapter: 141, value: 'deceased' }],
      },
      'humphrey-belcher': {
        relationships: princeMinistryRelationships['humphrey-belcher'],
        role: {
          en: 'Wizard who believed in a cheese cauldron',
          it: 'Mago che credeva in un calderone di formaggio',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 142,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Dumbledore warns Harry that from now on he may be as wrong as this man was.',
          it: 'Silente avverte Harry che da qui in poi potrebbe sbagliarsi quanto lui.',
        },
        status: [{ ...NOT_SHOWN, chapter: 142, value: 'unknown' }],
      },
      'auntie-muriel': {
        relationships: princeMinistryRelationships['auntie-muriel'],
        role: {
          en: 'Relative of the Weasley family',
          it: 'Parente della famiglia Weasley',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 146,
            value: { en: 'The Weasley family', it: 'Famiglia Weasley' },
          },
        ],
        log: {
          en: 'In a quarrel, Ginny tells Ron that the best kiss he has ever had was from Auntie Muriel.',
          it: 'Durante un litigio Ginny dice a Ron che il bacio più bello che ha mai ricevuto è quello di zia Muriel.',
        },
        status: [{ ...NOT_SHOWN, chapter: 146, value: 'alive' }],
      },
      'gawain-robards': {
        relationships: princeMinistryRelationships['gawain-robards'],
        role: { en: 'Head of the Auror Office', it: 'Capo dell’Ufficio Auror' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 148,
            value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
          },
        ],
        log: {
          en: 'Scrimgeour tells Harry that he could meet him if he came to the Ministry now and then.',
          it: 'Scrimgeour dice a Harry che potrebbe incontrarlo, se ogni tanto si facesse vedere al Ministero.',
        },
        status: [{ ...NOT_SHOWN, chapter: 148, value: 'alive' }],
      },
      'wilkie-twycross': {
        relationships: princeMinistryRelationships['wilkie-twycross'],
        role: {
          en: 'Apparition instructor',
          it: 'Istruttore di Materializzazione',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 150,
            value: { en: 'The Ministry of Magic', it: 'Ministero della Magia' },
          },
        ],
        log: {
          en: 'He gives the first lesson in the Great Hall, where each student has to Apparate into a wooden hoop.',
          it: 'Tiene la prima lezione nella Sala Grande, dove ogni studente deve Materializzarsi dentro un cerchio di legno.',
        },
        status: [{ ...NOT_SHOWN, chapter: 150, value: 'alive' }],
      },
      'octavius-pepper': {
        relationships: princeMinistryRelationships['octavius-pepper'],
        role: { en: 'Missing wizard', it: 'Mago scomparso' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 153,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Hermione reads in the newspaper that he has vanished, and tells Harry and Ron.',
          it: 'Hermione legge sul giornale che è scomparso, e lo dice a Harry e Ron.',
        },
        status: [{ ...NOT_SHOWN, chapter: 153, value: 'unknown' }],
      },
      'odo': {
        relationships: princeMinistryRelationships.odo,
        role: { en: 'Hero of a song', it: 'Eroe di una canzone' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 154,
            film: 6,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Hagrid and Slughorn sing about him after Aragog’s burial.',
          it: 'Hagrid e Lumacorno cantano di lui dopo la sepoltura di Aragog.',
        },
        status: [{ ...NOT_SHOWN, chapter: 154, film: 6, value: 'deceased' }],
      },
      'rosalind-antigone-bungs': {
        relationships: princeMinistryRelationships['rosalind-antigone-bungs'],
        role: {
          en: 'Witch with the initials R.A.B.',
          it: 'Strega con le iniziali R.A.B.',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 162,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'Hermione finds her name while she looks for R.A.B., but nothing links her to Voldemort.',
          it: 'Hermione trova il suo nome mentre cerca R.A.B., ma niente la collega a Voldemort.',
        },
        status: [{ ...NOT_SHOWN, chapter: 162, value: 'unknown' }],
      },
      'rupert-brookstanton': {
        relationships: princeMinistryRelationships['rupert-brookstanton'],
        role: {
          en: 'Wizard with the initials R.A.B.',
          it: 'Mago con le iniziali R.A.B.',
        },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 162,
            value: { en: 'None known', it: 'Nessuna nota' },
          },
        ],
        log: {
          en: 'With his nickname his initials are R.A.B., but Hermione finds nothing that links him to Voldemort.',
          it: 'Con il soprannome le sue iniziali sono R.A.B., ma Hermione non trova niente che lo colleghi a Voldemort.',
        },
        status: [{ ...NOT_SHOWN, chapter: 162, value: 'unknown' }],
      },
    },
  }

export const HALF_BLOOD_PRINCE_MINISTRY_PLACES: Record<
  string,
  PlaceDossier<PotterVocabulary>
> = {
  'prime-ministers-office': {
    form: 'office',
    region: 'london',
    landmark: { en: 'The marble fireplace', it: 'Il camino di marmo' },
    log: {
      en: 'Cornelius Fudge, and then Rufus Scrimgeour, come out of the fireplace to talk to the Prime Minister.',
      it: 'Cornelius Caramell, e poi Rufus Scrimgeour, escono dal camino per parlare con il Primo Ministro.',
    },
    filedHere: ['herbert-chorley'],
  },
  'budleigh-babberton': {
    form: 'village',
    region: 'elsewhere',
    landmark: {
      en: 'The quiet village square',
      it: 'La tranquilla piazza del villaggio',
    },
    log: {
      en: 'Dumbledore brings Harry here to meet Horace Slughorn, who is staying in a Muggle house.',
      it: 'Silente porta qui Harry per incontrare Horace Lumacorno, che sta in una casa di Babbani.',
    },
    filedHere: [
      'horace-slughorn',
      'dirk-cresswell',
      'barnabas-cuffe',
      'ambrosius-flume',
      'ciceron-harkiss',
      'gwenog-jones',
    ],
  },
}
