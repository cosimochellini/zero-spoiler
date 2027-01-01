import { describe, expect, it } from 'vitest'

import { toldIn } from '~/data/reveal'
import type { Dated, Relationship } from '~/data/types'
import { type Locale, LOCALES } from '~/i18n/locales'
import { loadedSeries } from '~/test/series'
import { cardOn, people, typeOn } from '~/test/thronesRelationships'

// The older book cards whose present state ("now", "still") ends while the
// page still shows them (#2726, a batch of #2709). Each row is read against
// its chapter's summary on A Wiki of Ice and Fire: Bran VI (120), where Theon
// takes Winterfell; Bran VII (143), where Winterfell is in ashes; Arya IX (121), where Harrenhal falls and Amory is fed to
// the bear; Theon IV (124), where the wolves are gone from the godswood;
// Davos IV (180), where Stannis receives Davos and names him Hand; Arya XIII
// (218), where Arya leaves the Hound; Tyrion XI (221), where Tyrion escapes
// and kills Tywin; Cersei II (233), where Qyburn takes over the dying
// Mountain; Cersei IV (243), where the Mountain's head goes to Dorne; Cersei X
// (269), where the council drops Qyburn; Davos I (281), where Salladhor has
// sailed south; and Cersei I (326), where Kevan governs as Lord Regent. A new
// snapshot copies the owner's previous book snapshot with only the named
// cards swapped; an "in place" row rewords the card in the snapshot that
// already opens at its chapter. The siblings the chronicle-verifier found
// change with their rows. Every change is the books' alone, and
// docs/content-provenance/game-of-thrones-older-stale-cards.md lists each row
// ("Present states").
interface PresentPin {
  at: number
  /** The card the reader saw one chapter before, when it is the same card. */
  before?: Record<Locale, string>
  /** The episode that orders a new snapshot; none for an "in place" row. */
  order?: number
  owner: string
  person: string
  /** The last site chapter that shows the new card. */
  through: number
  /** The new type, where the card is retyped at its chapter. */
  type?: Record<Locale, string>
  words: Record<Locale, string>
}

const PINS: PresentPin[] = [
  {
    owner: 'arya-stark',
    person: 'amory-lorch',
    at: 121,
    order: 16,
    through: 137,
    before: {
      en: 'The knight who killed Yoren, now castellan of Harrenhal as the host marches out.',
      it: 'Il cavaliere che ha ucciso Yoren, ora castellano di Harrenhal mentre l’esercito parte.',
    },
    words: {
      en: 'The knight who killed Yoren, left castellan of Harrenhal when the host marched out.',
      it: 'Il cavaliere che ha ucciso Yoren, lasciato castellano di Harrenhal quando l’esercito è partito.',
    },
  },
  {
    owner: 'arya-stark',
    person: 'rorge',
    at: 121,
    order: 16,
    through: 137,
    before: {
      en: 'The noseless man from the wagon, one of Amory’s men. He tells her she is not so brave now that he is out of chains.',
      it: 'L’uomo senza naso del carro, uno degli uomini di Amory. Le dice che non è più così coraggiosa ora che lui è senza catene.',
    },
    words: {
      en: 'The noseless man from the wagon, then one of Amory’s men. Rorge tells her she is not so brave now that he is out of chains.',
      it: 'L’uomo senza naso del carro, allora uno degli uomini di Amory. Rorge le dice che non è più così coraggiosa ora che lui è senza catene.',
    },
  },
  // Sibling of rows 47 and 48 (verifier): Jaqen’s debt is paid at 121.
  {
    owner: 'arya-stark',
    person: 'jaqen-hghar',
    at: 121,
    order: 16,
    through: 156,
    type: { en: 'Helper', it: 'Alleato' },
    before: {
      en: 'The man who owes her three lives. She has given him Chiswyck, then Weese, and has one name left to give.',
      it: 'L’uomo che le deve tre vite. Gli ha dato Chiswyck, poi Weese, e le resta ancora un nome da dare.',
    },
    words: {
      en: 'The man who paid his debt by freeing the northmen from the dungeons of Harrenhal. He left her a coin and the words to find him.',
      it: 'L’uomo che ha saldato il suo debito liberando i nordici dalle segrete di Harrenhal. Le ha lasciato una moneta e le parole per ritrovarlo.',
    },
  },
  // Siblings of row 147 (verifier): the Walders’ cards on Bran, at Bran VI (120),
  // where Theon takes Winterfell. Both carry the stage-6 card from 120.
  {
    owner: 'little-walder-frey',
    person: 'bran-stark',
    at: 120,
    order: 15,
    through: 283,
    type: { en: 'Robb’s brother', it: 'Fratello di Robb' },
    before: {
      en: 'The boy who holds Winterfell. When Bran threatens to set Summer on him, Little Walder says he wants a wolfskin cloak.',
      it: 'Il ragazzo che regge Grande Inverno. Quando Bran minaccia di sguinzagliargli contro Estate, Piccolo Walder dice che vorrebbe un mantello di pelle di lupo.',
    },
    words: {
      en: 'The boy who held Winterfell, until Theon Greyjoy took the castle. Bran once threatened to set Summer on him.',
      it: 'Il ragazzo che reggeva Grande Inverno, finché Theon Greyjoy non ha preso il castello. Una volta Bran ha minacciato di sguinzagliargli contro Estate.',
    },
  },
  // Siblings of row 147 (review round 1): Hodor and Rickon are gone at 124,
  // and Winterfell is in ashes at Bran VII (143).
  {
    owner: 'little-walder-frey',
    person: 'hodor',
    at: 124,
    order: 16,
    through: 283,
    type: { en: 'Servant he mocked', it: 'Servo che derideva' },
    before: {
      en: 'Bran’s carrier, whom he calls an ugly horse and bumps with his own mount.',
      it: 'Chi porta Bran, che chiama brutto cavallo e urta con il proprio destriero.',
    },
    words: {
      en: 'Bran’s carrier, whom he mocked at Winterfell as an ugly horse.',
      it: 'Il servo che portava Bran, e che Piccolo Walder a Grande Inverno derideva come un brutto cavallo.',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'rickon-stark',
    at: 124,
    order: 16,
    through: 283,
    type: { en: 'Former playmate', it: 'Ex compagno di giochi' },
    before: {
      en: 'The youngest Stark, who took to the wards after Shaggydog bit Little Walder. They play monsters and maidens together.',
      it: 'Il più giovane degli Stark, che si è affezionato ai pupilli dopo che Cagnaccio ha morso Piccolo Walder. Giocano insieme ai mostri e alle fanciulle.',
    },
    words: {
      en: 'The youngest Stark, who took to the wards at Winterfell after Shaggydog bit Little Walder.',
      it: 'Il più giovane degli Stark, che a Grande Inverno si era affezionato ai pupilli dopo che Cagnaccio aveva morso Piccolo Walder.',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'little-walder-frey',
    at: 143,
    order: 20,
    through: 283,
    before: {
      en: 'His cousin and fellow ward at Winterfell. They joust at the quintains together.',
      it: 'Suo cugino e compagno di pupillato a Grande Inverno. Si esercitano insieme alla giostra contro i bersagli.',
    },
    words: {
      en: 'His cousin, once a fellow ward at Winterfell, where they jousted together at the quintains.',
      it: 'Suo cugino, un tempo compagno di pupillato a Grande Inverno, dove si esercitavano insieme alla giostra contro i bersagli.',
    },
  },
  {
    owner: 'little-walder-frey',
    person: 'big-walder-frey',
    at: 143,
    order: 20,
    through: 283,
    before: {
      en: 'His cousin, fifty-two days older and half a foot shorter. They joust at the quintains together.',
      it: 'Suo cugino, più vecchio di cinquantadue giorni e più basso di mezzo piede. Si esercitano insieme alla giostra contro i bersagli.',
    },
    words: {
      en: 'His cousin, fifty-two days older and half a foot shorter, with whom he jousted at the quintains at Winterfell.',
      it: 'Suo cugino, più vecchio di cinquantadue giorni e più basso di mezzo piede, con cui Piccolo Walder si esercitava alla giostra contro i bersagli a Grande Inverno.',
    },
  },
  // Siblings of row 147 (review round 2): Luwin dies at Bran VII (143).
  {
    owner: 'big-walder-frey',
    person: 'luwin',
    at: 143,
    order: 20,
    through: 271,
    type: { en: 'Late maester', it: 'Defunto maestro' },
    before: {
      en: 'The maester who scolds the wards for mocking Hodor and tells them to keep out of the godswood.',
      it: 'Il maestro che rimprovera i pupilli per aver preso in giro Hodor e dice loro di stare lontani dal parco degli dèi.',
    },
    words: {
      en: 'The maester who scolded the wards for mocking Hodor and told them to keep out of the godswood.',
      it: 'Il maestro che rimproverava i pupilli per aver preso in giro Hodor e diceva loro di stare lontani dal parco degli dèi.',
    },
  },
  {
    owner: 'little-walder-frey',
    person: 'luwin',
    at: 143,
    order: 20,
    through: 271,
    type: { en: 'Late maester', it: 'Defunto maestro' },
    before: {
      en: 'The maester who scolds him for mocking Hodor. Little Walder stays haughty.',
      it: 'Il maestro che lo rimprovera per aver preso in giro Hodor. Piccolo Walder resta altezzoso.',
    },
    words: {
      en: 'The maester who scolded him for mocking Hodor. Little Walder stayed haughty.',
      it: 'Il maestro che lo rimproverava per aver preso in giro Hodor. Piccolo Walder restava altezzoso.',
    },
  },
  // Siblings of row 147 (verifier): Shaggydog’s own page at Theon IV (124).
  {
    owner: 'shaggydog',
    person: 'rickon-stark',
    at: 124,
    order: 16,
    through: 142,
    before: {
      en: 'The boy he belongs to. Shaggydog obeyed him until Little Walder hit Rickon with a stick, and since the bite he is kept in the godswood.',
      it: 'Il ragazzo a cui appartiene. Cagnaccio gli obbediva finché Piccolo Walder non ha colpito Rickon con un bastone, e dal morso è tenuto nel parco degli dèi.',
    },
    words: {
      en: 'The boy he belongs to. Shaggydog obeyed him until Little Walder hit Rickon with a stick, and after the bite he was kept in the godswood.',
      it: 'Il ragazzo a cui appartiene. Cagnaccio gli obbediva finché Piccolo Walder non ha colpito Rickon con un bastone, e dopo il morso è stato tenuto nel parco degli dèi.',
    },
  },
  {
    owner: 'shaggydog',
    person: 'summer-direwolf',
    at: 124,
    order: 16,
    through: 142,
    before: {
      en: 'Bran’s direwolf, penned in the godswood with him.',
      it: 'Il metalupo di Bran, chiuso con lui nel parco degli dèi.',
    },
    words: {
      en: 'Bran’s direwolf, once penned in the godswood with him.',
      it: 'Il metalupo di Bran, un tempo chiuso con lui nel parco degli dèi.',
    },
  },
  {
    owner: 'big-walder-frey',
    person: 'bran-stark',
    at: 120,
    order: 15,
    through: 271,
    type: { en: 'Robb’s brother', it: 'Fratello di Robb' },
    before: {
      en: 'The boy who holds Winterfell for Robb. When Little Walder mocks Bran’s carrier, Big Walder looks ashamed.',
      it: 'Il ragazzo che regge Grande Inverno per Robb. Quando Piccolo Walder prende in giro chi porta Bran, Grande Walder sembra vergognarsi.',
    },
    words: {
      en: 'The boy who held Winterfell for Robb, until Theon Greyjoy took the castle.',
      it: 'Il ragazzo che reggeva Grande Inverno per Robb, finché Theon Greyjoy non ha preso il castello.',
    },
  },
  {
    owner: 'little-walder-frey',
    person: 'shaggydog',
    at: 124,
    order: 16,
    through: 271,
    before: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick. The wolves are now kept in the godswood.',
      it: 'Il metalupo nero di Rickon, che lo ha morso dopo che lui ha colpito Rickon con un bastone. Ora i lupi sono tenuti nel parco degli dèi.',
    },
    words: {
      en: 'Rickon’s black direwolf, which bit him after he hit Rickon with a stick. The wolves were then kept in the godswood.',
      it: 'Il metalupo nero di Rickon, che lo ha morso dopo che lui ha colpito Rickon con un bastone. Allora i lupi erano tenuti nel parco degli dèi.',
    },
  },
  {
    owner: 'salladhor-saan',
    person: 'stannis-baratheon',
    at: 180,
    order: 25,
    through: 280,
    before: {
      en: 'The king who still has not paid him, and who sees no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che non vede nessuno tranne Melisandre.',
    },
    words: {
      en: 'The king who still has not paid him, and who for a time saw no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che per un periodo non ha visto nessuno tranne Melisandre.',
    },
  },
  // Sibling of row 146 (verifier): Davos I (281), where Salladhor has left
  // Stannis’s cause and sailed south.
  {
    owner: 'salladhor-saan',
    person: 'stannis-baratheon',
    at: 281,
    order: 52,
    through: 344,
    type: { en: 'Former employer', it: 'Ex committente' },
    before: {
      en: 'The king who still has not paid him, and who for a time saw no one but Melisandre.',
      it: 'Il re che non lo ha ancora pagato, e che per un periodo non ha visto nessuno tranne Melisandre.',
    },
    words: {
      en: 'The king who never paid him as promised. Salladhor has given up Stannis’s cause and sailed south.',
      it: 'Il re che non lo ha mai pagato come promesso. Salladhor ha abbandonato la causa di Stannis ed è salpato verso sud.',
    },
  },
  // In place: the Tickler's own snapshot opens at Arya XIII (218).
  {
    owner: 'tickler',
    person: 'arya-stark',
    at: 218,
    through: 344,
    words: {
      en: 'A prisoner from the march to Harrenhal, then travelling with the Hound. At the inn at the crossroads she kills the Tickler, stabbing him again and again and asking him the questions he asked his prisoners.',
      it: 'Una prigioniera della marcia verso Harrenhal, allora in viaggio con il Mastino. Alla locanda all’incrocio uccide Messer Sottile a pugnalate, facendogli le domande che lui faceva ai prigionieri.',
    },
  },
  {
    owner: 'bronn',
    person: 'tyrion-lannister',
    at: 221,
    order: 39,
    through: 241,
    before: {
      en: 'The man he served, now accused of the king’s murder. Bronn will not stand for him against the Mountain.',
      it: 'L’uomo che ha servito, ora accusato dell’omicidio del re. Bronn non si batterà per lui contro la Montagna.',
    },
    words: {
      en: 'The man he served, then accused of the king’s murder. Bronn would not stand for him against the Mountain.',
      it: 'L’uomo che ha servito, allora accusato dell’omicidio del re. Bronn non ha voluto battersi per lui contro la Montagna.',
    },
  },
  {
    owner: 'lollys-stokeworth',
    person: 'tyrion-lannister',
    at: 221,
    order: 39,
    through: 241,
    before: {
      en: 'The dwarf her mother once wanted for her, now accused of the king’s murder.',
      it: 'Il nano che sua madre un tempo voleva per lei, ora accusato dell’omicidio del re.',
    },
    words: {
      en: 'The dwarf her mother once wanted for her, then accused of the king’s murder.',
      it: 'Il nano che sua madre un tempo voleva per lei, allora accusato dell’omicidio del re.',
    },
  },
  // Sibling of rows 109 and 162 (verifier), also swapped into Osmund’s 238
  // and 253 snapshots.
  {
    owner: 'osmund-kettleblack',
    person: 'tyrion-lannister',
    at: 221,
    order: 39,
    through: 268,
    before: {
      en: 'The former Hand, who set the Kingsguard to guard the king on the walls. He is accused of the king’s murder.',
      it: 'L’ex Primo Cavaliere, che ha messo la Guardia reale a proteggere il re sulle mura. È accusato dell’omicidio del re.',
    },
    words: {
      en: 'The former Hand, who set the Kingsguard to guard the king on the walls. He was then accused of the king’s murder.',
      it: 'L’ex Primo Cavaliere, che ha messo la Guardia reale a proteggere il re sulle mura. Allora era accusato dell’omicidio del re.',
    },
  },
  // Sibling of row 102 (verifier): Cersei II (233), where Qyburn takes over
  // the dying Mountain.
  {
    owner: 'pycelle',
    person: 'gregor-clegane',
    at: 233,
    order: 41,
    through: 242,
    before: {
      en: 'The Mountain, poisoned by Oberyn’s spear. On Tywin’s orders Pycelle tries to heal him, so that he can be executed.',
      it: 'La Montagna, avvelenata dalla lancia di Oberyn. Per ordine di Tywin, Pycelle cerca di curarlo perché possa essere giustiziato.',
    },
    words: {
      en: 'The Mountain, poisoned by Oberyn’s spear. On Tywin’s orders Pycelle tried to heal him, so that he could be executed.',
      it: 'La Montagna, avvelenata dalla lancia di Oberyn. Per ordine di Tywin, Pycelle ha cercato di curarlo perché potesse essere giustiziato.',
    },
  },
  {
    owner: 'gregor-clegane',
    person: 'oberyn-martell',
    at: 243,
    order: 42,
    through: 344,
    before: {
      en: 'The Dornish prince who fought him as Tyrion’s champion. The Mountain killed him, and now lies screaming from the wounds of Oberyn’s poisoned spear.',
      it: 'Il principe dorniano che lo ha affrontato come campione di Tyrion. La Montagna lo ha ucciso, e ora urla per le ferite della lancia avvelenata di Oberyn.',
    },
    words: {
      en: 'The Dornish prince who fought him as Tyrion’s champion. The Mountain killed him, then lay screaming from the wounds of Oberyn’s poisoned spear.',
      it: 'Il principe dorniano che lo ha affrontato come campione di Tyrion. La Montagna lo ha ucciso, poi Gregor è rimasto a urlare per le ferite della lancia avvelenata di Oberyn.',
    },
  },
  // Sibling of row 102 (verifier), in the same snapshot.
  {
    owner: 'gregor-clegane',
    person: 'pycelle',
    at: 243,
    order: 42,
    // The epilogue (344) names Pycelle as the Grand Maester he then was
    // (#2720).
    through: 343,
    before: {
      en: 'The Grand Maester, who keeps him in his solar and tends his wounds, as Tywin ordered.',
      it: 'Il Gran Maestro, che lo tiene nel suo studio e gli cura le ferite, come aveva ordinato Tywin.',
    },
    words: {
      en: 'The Grand Maester, who kept him in his solar and tended his wounds, as Tywin had ordered.',
      it: 'Il Gran Maestro, che lo teneva nel suo studio e gli curava le ferite, come aveva ordinato Tywin.',
    },
  },
  // In place: Pycelle's own snapshots open at Cersei X (269) and Cersei I
  // (326), and both carry the new card.
  {
    owner: 'pycelle',
    person: 'qyburn',
    at: 269,
    through: 343,
    before: {
      en: 'A man the Citadel stripped of a maester’s chain, now raised to lord and seated in Varys’s place. Pycelle is near apoplexy.',
      it: 'Un uomo a cui la Cittadella ha tolto la catena di maestro, ora nominato lord e seduto al posto di Varys. Pycelle è furibondo.',
    },
    words: {
      en: 'A man the Citadel stripped of a maester’s chain, then raised to lord and seated for a time in Varys’s place. Pycelle is near apoplexy.',
      it: 'Un uomo a cui la Cittadella ha tolto la catena di maestro, poi nominato lord e seduto per un periodo al posto di Varys. Pycelle è furibondo.',
    },
  },
  {
    owner: 'qyburn',
    person: 'pycelle',
    at: 326,
    order: 48,
    // The epilogue (344) names Pycelle as the Grand Maester he then was
    // (#2720).
    through: 343,
    before: {
      en: 'The Grand Maester, who governs the realm with Harys Swyft after Cersei’s fall. Their council drops Qyburn, though Qyburn still runs the whisperers for them.',
      it: 'Il Gran Maestro, che governa il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio estromette Qyburn, che però per loro dirige ancora i sussurratori.',
    },
    words: {
      en: 'The Grand Maester, who governed the realm with Harys Swyft after Cersei’s fall. Their council dropped Qyburn, though Qyburn still runs the whisperers.',
      it: 'Il Gran Maestro, che ha governato il regno con Harys Swyft dopo la caduta di Cersei. Il loro concilio ha estromesso Qyburn, che però dirige ancora i sussurratori.',
    },
  },
]

/** The new snapshots, as site chapters; an "in place" row files none. */
interface NewSnapshot {
  at: number
  order: number
  owner: string
  person: string
}

/**
 * Cards another batch swaps in one of these snapshots: #2720 names Cersei as
 * the regent she then was on Qyburn's page at Cersei I (326).
 */
const SWAPPED_ELSEWHERE: { at: number; owner: string; person: string }[] = [
  { owner: 'qyburn', person: 'cersei-lannister', at: 326 },
]

const NEW_SNAPSHOTS: NewSnapshot[] = PINS.flatMap(
  ({ owner, person, at, order }) =>
    order === undefined ? [] : { owner, person, at, order },
)

/** The books' last site chapter and the show's last episode. */
const BOOKS_END = 344
const SHOW_END = 73

const { archive } = loadedSeries('game-of-thrones')

/** An owner's relationship snapshots. */
function snapshotsOf(owner: string): Dated<Relationship[]>[] {
  const entity = archive.getCharacter(owner)
  if (entity === undefined) {
    throw new Error(`${owner} is not a character`)
  }

  return archive.datedOf(entity, 'relationships')
}

/** A card's type and words at a site chapter, as one text. */
function cardAt(pair: [string, string], count: number, locale: Locale): string {
  const type = typeOn(pair, ['chapter', count], locale) ?? ''

  return `${type} · ${cardOn(pair, ['chapter', count], locale) ?? ''}`
}

/** Every episode of the show. */
const EPISODES = Array.from({ length: SHOW_END }, (_, index) => index + 1)

describe('Game of Thrones older book cards whose present state ended', () => {
  // Each new snapshot is the books' alone, at its chapter, with an episode
  // only to order it.
  it.each(NEW_SNAPSHOTS)(
    'files $owner’s chapter-$at snapshot for the books alone, at episode $order',
    ({ owner, at, order }) => {
      const entries = snapshotsOf(owner)
        .filter((entry) => entry.chapter === at && toldIn(entry, 'chapter'))
        .map((entry) => ({
          episode: entry.episode,
          show: toldIn(entry, 'episode'),
        }))

      expect(entries).toStrictEqual([{ episode: order, show: false }])
    },
  )
})

describe.each(LOCALES)(
  'Game of Thrones older book cards whose present state ended, in %s',
  (locale) => {
    it.each(PINS)(
      'opens $owner’s new words on $person at chapter $at',
      ({ owner, person, at, words }) => {
        expect(
          cardOn([owner, person], ['chapter', at - 1], locale) ?? '',
        ).not.toBe(words[locale])
        expect(cardOn([owner, person], ['chapter', at], locale)).toBe(
          words[locale],
        )
      },
    )

    it.each(PINS.filter(({ before }) => before !== undefined))(
      'shows $owner’s old words on $person through chapter $at − 1',
      ({ owner, person, at, before }) => {
        expect(cardOn([owner, person], ['chapter', at - 1], locale)).toBe(
          before?.[locale],
        )
      },
    )

    it.each(
      PINS.filter(
        ({ before, type }) => before !== undefined && type === undefined,
      ),
    )(
      'keeps $owner’s type on $person across chapter $at',
      ({ owner, person, at }) => {
        expect(typeOn([owner, person], ['chapter', at], locale)).toBe(
          typeOn([owner, person], ['chapter', at - 1], locale),
        )
      },
    )

    it.each(PINS.filter(({ type }) => type !== undefined))(
      'retypes $owner’s card on $person at chapter $at',
      ({ owner, person, at, type }) => {
        expect(typeOn([owner, person], ['chapter', at], locale)).toBe(
          type?.[locale],
        )
        expect(typeOn([owner, person], ['chapter', at - 1], locale)).not.toBe(
          type?.[locale],
        )
      },
    )

    it.each(PINS)(
      'carries $owner’s card on $person unchanged from chapter $at to $through',
      ({ owner, person, at, through }) => {
        const opened = cardAt([owner, person], at, locale)
        for (let count = at + 1; count <= through; count += 1) {
          expect(
            cardAt([owner, person], count, locale),
            `chapter ${String(count)}`,
          ).toBe(opened)
        }
      },
    )

    it.each(PINS.filter(({ through }) => through < BOOKS_END))(
      'replaces $owner’s card on $person after chapter $through',
      ({ owner, person, at, through }) => {
        expect(
          cardOn([owner, person], ['chapter', through + 1], locale),
        ).not.toBe(cardOn([owner, person], ['chapter', at], locale))
      },
    )

    it.each(NEW_SNAPSHOTS)(
      'keeps $owner’s people, in order, at chapter $at',
      ({ owner, at }) => {
        expect(people(owner, ['chapter', at], locale)).toStrictEqual(
          people(owner, ['chapter', at - 1], locale),
        )
      },
    )

    // A new snapshot copies the one before it: every other card is the card
    // the page showed the chapter before, type and words alike. Arya's two
    // cards change together at 121.
    it.each(NEW_SNAPSHOTS)(
      'copies $owner’s other cards into the chapter-$at snapshot',
      ({ owner, at }) => {
        const swapped = new Set(
          [...PINS, ...SWAPPED_ELSEWHERE]
            .filter((pin) => pin.owner === owner && pin.at === at)
            .map(({ person }) => person),
        )
        const others = people(owner, ['chapter', at], locale).filter(
          (id) => !swapped.has(id),
        )
        const page = (count: number): string[] =>
          others.map((id) => `${id}: ${cardAt([owner, id], count, locale)}`)

        expect(page(at)).toStrictEqual(page(at - 1))
      },
    )

    // The show keeps its cards: no new words reach a show reader.
    it.each(PINS)(
      'keeps $owner’s new words on $person out of the show',
      ({ owner, person, words }) => {
        for (const episode of EPISODES) {
          expect(
            cardOn([owner, person], ['episode', episode], locale) ?? '',
            `episode ${String(episode)}`,
          ).not.toBe(words[locale])
        }
      },
    )
  },
)
