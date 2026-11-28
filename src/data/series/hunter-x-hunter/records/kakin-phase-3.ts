import type { HunterSaga } from './saga'

/** Manga-only naming scenes in chapters 371–383. */
export const KAKIN_PHASE_THREE: Pick<HunterSaga, 'dossiers' | 'entries'> = {
  entries: [
    {
      id: 'vergei',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 148,
      // Named at 361, when he raises Momoze's contract (#1142).
      revealedAtChapter: 361,
      name: { it: 'Vergei', en: 'Vergei' },
      summary: {
        it: 'Una delle guardie di Momoze. Sevanchi lo trasferisce a Marayam, fratello di Momoze, e lui le ricorda che il suo contratto è con Momoze.',
        en: 'One of Momoze’s guards. Sevanti moves him to Momoze’s brother Marayam, and he reminds her that his contract is with Momoze.',
      },
      visual: { art: 'vergei', tint: 'violet' },
    },
    {
      id: 'ken-i-wang',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 148,
      revealedAtChapter: 379,
      name: { it: "Ken'i Wang", en: "Ken'i Wang" },
      summary: {
        it: 'Si presenta a tre membri della Brigata e chiede se abbiano attaccato i custodi del magazzino. Propone poi una collaborazione.',
        en: 'He introduces himself to three Troupe members and asks whether they attacked the warehouse keepers. He then proposes cooperation.',
      },
      visual: { art: 'ken-i-wang', tint: 'violet' },
    },
    {
      id: 'cashew',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 148,
      revealedAtChapter: 379,
      name: { it: 'Cashew', en: 'Cashew' },
      summary: {
        it: 'Si presenta come testimone di una strage. Mescola verità e menzogne per ostacolare l’indagine.',
        en: 'She poses as a witness to a massacre. She mixes truth and lies to obstruct the investigation.',
      },
      visual: { art: 'cashew', tint: 'violet' },
    },
    {
      id: 'keeney',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 148,
      revealedAtChapter: 381,
      name: { it: 'Keeney', en: 'Keeney' },
      summary: {
        it: 'Uno degli Hunter di guardia a Kachow. Una telefonata gli affida un incarico.',
        en: 'One of Kacho’s Hunter guards. A caller puts him in charge of an assignment.',
      },
      visual: { art: 'keeney', tint: 'violet' },
    },
  ],
  dossiers: {
    'vergei': {
      role: {
        it: 'Guardia del tredicesimo principe',
        en: 'Thirteenth Prince’s guard',
      },
      log: {
        it: 'Sevanchi trasferisce la maggior parte delle guardie di Momoze a Marayam, fratello di Momoze. Vergei le ricorda che il contratto è con Momoze, ma obbedisce quando Momoze stessa gli dice di non preoccuparsi.',
        en: 'Sevanti moves most of Momoze’s guards to Momoze’s brother Marayam. Vergei reminds her that their contract is with Momoze, but complies when Momoze herself tells them not to worry.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 361,
          source: 'chapter',
          value: {
            it: 'Personale del tredicesimo principe',
            en: 'Thirteenth Prince’s staff',
          },
        },
      ],
      status: [
        { episode: 148, chapter: 361, source: 'chapter', value: 'alive' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 361,
          source: 'chapter',
          value: [
            {
              character: 'momoze-hui-guo-rou',
              type: {
                it: 'Principe del contratto',
                en: 'Prince of his contract',
              },
              summary: {
                it: 'Il suo contratto è con Momoze, che gli dice di non preoccuparsi per lei.',
                en: 'His contract is with Momoze, who tells him not to worry about her.',
              },
            },
            {
              character: 'sevanti-hui-guo-rou',
              type: {
                it: 'Regina che lo trasferisce',
                en: 'Queen who moves him',
              },
              summary: {
                it: 'Sevanchi lo manda a proteggere Marayam.',
                en: 'Sevanti sends him to guard Marayam.',
              },
            },
          ],
        },
        {
          episode: 148,
          chapter: 373,
          source: 'chapter',
          value: [
            {
              character: 'kurapika',
              type: { it: 'Hunter che interroga', en: 'Hunter he questions' },
              summary: {
                it: 'Lo contatta per chiedergli informazioni sulla situazione negli alloggi del principe.',
                en: 'He contacts him to ask about the situation in the prince’s quarters.',
              },
            },
          ],
        },
        {
          episode: 148,
          chapter: 375,
          source: 'chapter',
          value: [
            {
              character: 'biscuit-krueger',
              type: { it: 'Insegnante di Nen', en: 'Nen teacher' },
              summary: {
                it: 'Dopo aver visto il suo vero aspetto, le chiede di insegnargli il Nen.',
                en: 'After seeing her true appearance, he asks her to teach him Nen.',
              },
            },
            {
              character: 'kurapika',
              type: { it: 'Hunter che interroga', en: 'Hunter he questions' },
              summary: {
                it: 'Lo contatta per chiedergli informazioni sulla situazione negli alloggi del principe.',
                en: 'He contacts him to ask about the situation in the prince’s quarters.',
              },
            },
          ],
        },
      ],
    },
    'ken-i-wang': {
      role: {
        it: 'Sottocapo della famiglia Cha-R',
        en: 'Cha-R Family underboss',
      },
      log: {
        it: 'Si presenta a tre membri della Brigata e chiede se abbiano attaccato i custodi del magazzino. Propone poi una collaborazione.',
        en: 'He introduces himself to three Troupe members and asks whether they attacked the warehouse keepers. He then proposes cooperation.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 379,
          source: 'chapter',
          value: { it: 'Famiglia Cha-R', en: 'Cha-R Family' },
        },
      ],
      status: [
        { episode: 148, chapter: 379, source: 'chapter', value: 'alive' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 379,
          source: 'chapter',
          value: [
            {
              character: 'nobunaga',
              type: { it: 'Interlocutore', en: 'Person he negotiates with' },
              summary: {
                it: 'Chiede ai tre membri della Brigata se abbiano attaccato i custodi del suo magazzino, poi propone di collaborare.',
                en: 'He asks the three Troupe members whether they attacked his warehouse keepers, then proposes cooperation.',
              },
            },
          ],
        },
      ],
    },
    'cashew': {
      role: {
        it: 'Membro della famiglia Heil-Ly',
        en: 'Heil-Ly Family member',
      },
      log: {
        it: 'Si presenta come testimone di una strage. Mescola verità e menzogne per ostacolare l’indagine.',
        en: 'She poses as a witness to a massacre. She mixes truth and lies to obstruct the investigation.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 379,
          source: 'chapter',
          value: { it: 'Famiglia Heil-Ly', en: 'Heil-Ly Family' },
        },
      ],
      status: [
        { episode: 148, chapter: 379, source: 'chapter', value: 'alive' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 379,
          source: 'chapter',
          value: [
            {
              character: 'mizaistom-nana',
              type: {
                it: 'Investigatore che inganna',
                en: 'Investigator she deceives',
              },
              summary: {
                it: 'Gli racconta una versione alterata della strage e del modo in cui l’assassino è fuggito.',
                en: 'She gives him an altered account of the massacre and the killer’s escape.',
              },
            },
          ],
        },
      ],
    },
    'keeney': {
      role: {
        it: 'Hunter e guardia del decimo principe',
        en: 'Hunter and Tenth Prince’s guard',
      },
      log: {
        it: 'Uno degli Hunter di guardia a Kachow. Una telefonata gli affida un incarico.',
        en: 'One of Kacho’s Hunter guards. A caller puts him in charge of an assignment.',
      },
      affiliation: [
        {
          episode: 148,
          chapter: 381,
          source: 'chapter',
          value: {
            it: 'Associazione Hunter; personale del decimo principe',
            en: 'Hunter Association; Tenth Prince’s staff',
          },
        },
      ],
      status: [
        { episode: 148, chapter: 381, source: 'chapter', value: 'alive' },
        { episode: 148, chapter: 383, source: 'chapter', value: 'deceased' },
      ],
      relationships: [
        {
          episode: 148,
          chapter: 383,
          source: 'chapter',
          value: [
            {
              character: 'melody',
              type: {
                it: 'Complice nel piano di fuga',
                en: 'Accomplice in the escape plan',
              },
              summary: {
                it: 'Mentre lei suona per distrarre i presenti, accompagna i principi alla scialuppa.',
                en: 'While she plays to distract the audience, he escorts the princes to the lifeboat.',
              },
            },
          ],
        },
      ],
    },
  },
}
