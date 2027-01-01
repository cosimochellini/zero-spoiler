import { phoenixOrderRelationships } from './order-of-the-phoenix-order.relationships'
import { orderOfThePhoenixChronicles } from './order-of-the-phoenix.chronicle'
import { NOT_SHOWN, type PotterSaga } from './saga'

/**
 * What the second story already names and the earlier issues left out, filed
 * with the fifth (#2810): in its module they would open its heading there. Gates
 * and what is still open: docs/content-provenance/harry-potter-fifth-story.md.
 */
export const chamberOfSecretsOmitted: Pick<PotterSaga, 'dossiers' | 'entries'> =
  {
    entries: [
      // Books: named in the second; the first speaks of Percy’s owl without a name. Films: seen in the second, never named.
      {
        id: 'hermes',
        kind: 'character',
        revealedAtEpisode: NOT_SHOWN.episode,
        revealedAtChapter: 20,
        untold: NOT_SHOWN.untold,
        name: { en: 'Hermes', it: 'Hermes' },
        summary: {
          en: 'Percy Weasley’s owl.',
          it: 'Il gufo di Percy Weasley.',
        },
        visual: { art: 'hermes', tint: 'azure' },
      },
    ],
    dossiers: {
      hermes: {
        chronicle: orderOfThePhoenixChronicles.hermes,
        relationships: phoenixOrderRelationships.hermes,
        role: { en: 'Percy’s owl', it: 'Gufo di Percy' },
        affiliation: [
          {
            ...NOT_SHOWN,
            chapter: 20,
            value: { en: 'Percy Weasley', it: 'Percy Weasley' },
          },
        ],
        log: {
          en: 'Percy got him from his father as a present for becoming a prefect.',
          it: 'Percy lo ha ricevuto in regalo dal padre quando è diventato prefetto.',
        },
        status: [{ ...NOT_SHOWN, chapter: 20, value: 'alive' }],
      },
    },
  }
