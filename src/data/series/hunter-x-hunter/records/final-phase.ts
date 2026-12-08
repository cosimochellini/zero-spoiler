import { chimeraAntPhase2Chronicles } from './chimera-ant-phase-2.chronicle'
import { electionChronicles } from './election.chronicle'
import { finalPhaseChronicles } from './final-phase.chronicle'
import { finalPhaseRelationships } from './final-phase.relationships'
import { kakinChronicles } from './kakin.chronicle'
import type { HunterSaga } from './saga'

/**
 * Named scenes of the Final Phase, episodes 19–21 and chapters 33–38.
 * Gittarackur and Illumi are separate gated identities, as One Piece's
 * disguises are, linked only once Illumi opens at 20 / 35; the disguise
 * gets no early true-name alias. The briefing's affiliations (21 / 37) date
 * the briefing, not each match; Killua gets none. Beans (manga name in
 * chapter 319; Mamen is supplemental) and the unnamed hotel get no record.
 */
export const finalPhase: HunterSaga = {
  name: { en: 'Hunter Exam', it: 'Esame Hunter' },
  entries: [
    {
      id: 'masta',
      kind: 'character',
      revealedAtEpisode: 19,
      revealedAtChapter: 33,
      name: { en: 'Masta', it: 'Masta' },
      summary: {
        en: 'The referee who introduces himself before Gon and Hanzo’s match in the Final Phase.',
        it: 'L’arbitro che si presenta prima dell’incontro tra Gon e Hanzo nella prova finale.',
      },
      visual: { art: 'masta', tint: 'blue' },
    },
    // Named by Killua once the disguise comes off; no surname is shown.
    {
      id: 'illumi',
      kind: 'character',
      revealedAtEpisode: 20,
      revealedAtChapter: 35,
      name: { en: 'Illumi', it: 'Illumi' },
      summary: {
        en: 'Killua’s older brother, who entered the Hunter Exam under the name Gittarackur.',
        it: 'Il fratello maggiore di Killua, che si è iscritto all’Esame Hunter con il nome Ghitarakur.',
      },
      visual: { art: 'illumi', tint: 'violet' },
    },
  ],
  dossiers: {
    masta: {
      relationships: finalPhaseRelationships.masta,
      chronicle: finalPhaseChronicles.masta,
      role: { en: 'Final Phase referee', it: 'Arbitro della prova finale' },
      log: {
        en: 'He introduces himself as the referee and witness for the first match. Hanzo recognizes him as the examiner who followed him during the Fourth Phase. He confirms that a candidate must make the opponent concede and that killing is forbidden.',
        it: 'Si presenta come arbitro e testimone del primo incontro. Hanzo lo riconosce come l’esaminatore che lo ha seguito durante la quarta prova. Conferma che bisogna far arrendere l’avversario e che è vietato uccidere.',
      },
      status: [{ episode: 19, chapter: 33, value: 'alive' }],
      affiliation: [
        {
          episode: 19,
          chapter: 33,
          value: {
            en: 'Hunter Exam, examiner',
            it: 'Esame Hunter, esaminatore',
          },
        },
      ],
    },
    illumi: {
      relationships: finalPhaseRelationships.illumi,
      chronicle: [
        ...finalPhaseChronicles.illumi,
        ...chimeraAntPhase2Chronicles.illumi,
        ...electionChronicles.illumi,
        ...kakinChronicles.illumi,
      ],
      role: { en: 'Killua’s older brother', it: 'Fratello maggiore di Killua' },
      log: {
        en: 'He takes the Hunter Exam as Gittarackur, an applicant with needles stuck in his face. In the Fourth Phase he hands Hisoka another applicant’s badge, then digs a hole and waits in it until the deadline. When Gon wakes up after his match with Hanzo, Satotz tells him that Killua is the only applicant who failed, and goes through the matches Gon missed. Kurapika beat Hisoka, who gave up after whispering something to him. Hanzo beat Pokkle, and Hisoka beat Bodoro. Killua forfeited against Pokkle. The Final Phase is a tournament in which a single win is enough to pass. In the seventh match Killua faced Gittarackur. When Gittarackur pulled out one of his needles, his face changed, and Killua recognized him and called him Illumi.',
        it: 'Partecipa all’Esame Hunter come Ghitarakur, un aspirante con il viso trafitto da aghi. Nella quarta prova consegna a Hisoka la targhetta di un altro aspirante, poi scava una buca e ci aspetta dentro fino alla scadenza. Quando Gon si sveglia dopo l’incontro con Hanzo, Satoshi gli dice che Killua è l’unico aspirante bocciato e gli racconta gli incontri che si è perso. Kurapika ha battuto Hisoka, che si è arreso dopo avergli sussurrato qualcosa. Hanzo ha battuto Pockul, e Hisoka ha battuto Bodoro. Killua ha rinunciato contro Pockul. La prova finale è un torneo in cui basta una sola vittoria per passare. Nel settimo incontro Killua ha affrontato Ghitarakur. Quando Ghitarakur si è tolto uno dei suoi aghi, il suo volto è cambiato, e Killua lo ha riconosciuto e lo ha chiamato Illumi.',
      },
      origin: [
        {
          episode: 22,
          chapter: 39,
          place: 'kukuroo-mountain',
          value: {
            it: 'Monte Kucruu, dimora della famiglia',
            en: 'Kukuroo Mountain, family home',
          },
        },
      ],
      status: [{ episode: 20, chapter: 35, value: 'alive' }],
      affiliation: [
        {
          episode: 20,
          chapter: 35,
          value: {
            en: 'Hunter Exam, applicant',
            it: 'Esame Hunter, aspirante',
          },
        },
        {
          episode: 21,
          chapter: 37,
          value: {
            en: 'Hunter Association, Hunter',
            it: 'Associazione Hunter, Hunter',
          },
        },
        // Chrollo hires him to kill the Ten Dons, chapter 100 and episode 53.
        {
          episode: 53,
          chapter: 100,
          value: {
            en: 'Hunter Association, Hunter; hired by Chrollo',
            it: 'Associazione Hunter, Hunter; ingaggiato da Quoll',
          },
        },
        // Chrollo has the Troupe's newest member introduce himself (377, #1136).
        {
          episode: 148,
          chapter: 377,
          source: 'chapter',
          value: {
            en: 'Hunter Association, Hunter; Phantom Troupe',
            it: 'Associazione Hunter, Hunter; Brigata Fantasma',
          },
        },
      ],
    },
  },
}
