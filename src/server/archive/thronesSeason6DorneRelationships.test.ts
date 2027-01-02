import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import {
  cardOn,
  checkHeld,
  checkPins,
  type HeldRow,
  people,
  pinnedSteps,
  type RelationshipPin,
  stageSixSteps,
  typeOn,
} from '~/test/thronesRelationships'

// The sixth stage in Dorne and the Reach (#1971): one step per row, in the
// unit that tells it, and the count of the other medium that orders its
// entry. `checkPins` checks each row at its pin, one count before it, and in
// the other medium; that last check means something only for an owner both
// media tell, so the one-medium owners get their own checks below. Every
// stage-6 entry of an owner listed here has a row. Olenna's card on Ellaria
// at 60 sits in her King's Landing entry (#1963), so she has a row but no
// completeness check here.
const PINS: RelationshipPin[] = [
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'stabbed Jon to death at Castle Black',
      it: 'hanno pugnalato a morte Jon a Castello Nero',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    order: 344,
    words: {
      en: 'stabbed Jon at Castle Black',
      it: 'hanno pugnalato Jon a Castello Nero',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'olly',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'was among the brothers', it: 'è stato tra i confratelli' },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    order: 344,
    words: { en: 'left the Watch', it: 'ha lasciato i Guardiani' },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'to his family at Horn Hill',
      it: 'dalla propria famiglia, a Collina del Corno',
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'randyll-tarly',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'scorns Gilly', it: 'disprezza Gilly' },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'changes his mind', it: 'cambia idea' },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'turned away', it: 'vengono respinti' },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 50,
    words: {
      en: 'brothers of the Watch stab Jon',
      it: 'confratelli dei Guardiani pugnalano Jon',
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 53,
    order: 344,
    words: {
      en: 'to the Tarlys at Horn Hill',
      it: 'dai Tarly, a Collina del Corno',
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'asks her to hide', it: 'le chiede di nascondere' },
  },
  {
    owner: 'gilly',
    person: 'randyll-tarly',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'keep her in the kitchens', it: 'la terrebbe nelle cucine' },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'turns Gilly and the boy away',
      it: 'respinge Gilly e il piccolo',
    },
  },
  {
    owner: 'gilly',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    order: 41,
    words: { en: 'condemned Mance to burn', it: 'ha condannato Mance al rogo' },
  },
  {
    owner: 'gilly',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    order: 50,
    words: {
      en: 'brothers of the Watch stab Jon',
      it: 'confratelli dei Guardiani pugnalano Jon',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 56,
    order: 344,
    words: {
      en: 'taking Randyll’s Valyrian steel sword',
      it: 'spada d’acciaio di Valyria di Randyll',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'gilly',
    unit: 'episode',
    at: 56,
    order: 344,
    words: { en: 'work in the kitchens', it: 'lavorare nelle cucine' },
  },
  {
    owner: 'randyll-tarly',
    person: 'kevan-lannister',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'made Randyll master of laws',
      it: 'nominato Randyll maestro delle leggi',
    },
  },
  {
    owner: 'randyll-tarly',
    person: 'robert-strong',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'deep misgivings', it: 'forti dubbi' },
  },
  {
    owner: 'doran-martell',
    person: 'ellaria-sand',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'Ellaria stabs Doran', it: 'Ellaria pugnala Doran' },
  },
  {
    owner: 'doran-martell',
    person: 'trystane-martell',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'begs Ellaria to spare Trystane',
      it: 'supplica Ellaria di risparmiare Trystane',
    },
  },
  {
    owner: 'doran-martell',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'dislike of a sea voyage',
      it: 'riluttanza di Balon a viaggiare per mare',
    },
  },
  {
    owner: 'doran-martell',
    person: 'obara-sand',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'to lead Ser Balon to High Hermitage',
      it: 'a guidare ser Balon ad Alto Eremo',
    },
  },
  {
    owner: 'areo-hotah',
    person: 'doran-martell',
    unit: 'episode',
    at: 51,
    order: 344,
    words: { en: 'stabbed in the back', it: 'pugnalato alle spalle' },
  },
  {
    owner: 'areo-hotah',
    person: 'ellaria-sand',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'one of the Sand Snakes kills Areo',
      it: 'una delle Serpi delle Sabbie uccide Areo',
    },
  },
  {
    owner: 'areo-hotah',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'a harder foe than Arys', it: 'un avversario più duro' },
  },
  {
    owner: 'areo-hotah',
    person: 'obara-sand',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'pours out her wine', it: 'versa a terra il vino' },
  },
  {
    owner: 'trystane-martell',
    person: 'obara-sand',
    unit: 'episode',
    at: 51,
    order: 310,
    words: { en: 'through the back of his head', it: 'gli trafigge la nuca' },
  },
  {
    owner: 'trystane-martell',
    person: 'myrcella-baratheon',
    unit: 'episode',
    at: 51,
    order: 310,
    words: { en: 'died on the voyage', it: 'è morta durante il viaggio' },
  },
  {
    owner: 'obara-sand',
    person: 'trystane-martell',
    unit: 'episode',
    at: 51,
    order: 310,
    words: { en: 'faces the sister', it: 'affronta la sorella' },
  },
  {
    owner: 'obara-sand',
    person: 'ellaria-sand',
    unit: 'episode',
    at: 51,
    order: 310,
    words: {
      en: 'sends Obara to kill Trystane',
      it: 'manda Obara a uccidere Trystane',
    },
  },
  {
    owner: 'obara-sand',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'mocks Obara’s name and looks',
      it: 'la deride per il nome e per l’aspetto',
    },
  },
  {
    owner: 'obara-sand',
    person: 'varys',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'fire and blood', it: 'fuoco e sangue' },
  },
  {
    owner: 'obara-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'swear loyalty', it: 'giurare fedeltà' },
  },
  {
    owner: 'obara-sand',
    person: 'gerold-dayne',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'Gerold’s seat at High Hermitage', it: 'la sede di Gerold' },
  },
  {
    owner: 'nymeria-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'with Myrcella, to take Dorne’s seat',
      it: 'con Myrcella, a prendere il seggio di Dorne',
    },
  },
  {
    owner: 'nymeria-sand',
    person: 'myrcella-baratheon',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'Nym is to take back', it: 'Nym dovrà riportare' },
  },
  {
    owner: 'tyene-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'get close to the new High Septon',
      it: 'avvicinare il nuovo Alto Septon',
    },
  },
  {
    owner: 'tyene-sand',
    person: 'nymeria-sand',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'Nym is to take Dorne’s seat',
      it: 'Nym dovrà prendere il seggio di Dorne',
    },
  },
  {
    owner: 'arianne-martell',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'harder to sway', it: 'più difficile da convincere' },
  },
  {
    owner: 'arianne-martell',
    person: 'myrcella-baratheon',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'persuaded Myrcella', it: 'convinto Myrcella' },
  },
  {
    owner: 'gerold-dayne',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'whom Obara is to lead', it: 'che Obara dovrà guidare' },
  },
  {
    owner: 'gerold-dayne',
    person: 'arianne-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'freed from the Spear Tower', it: 'uscita dalla torre' },
  },
  {
    owner: 'gerold-dayne',
    person: 'balon-swann',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: {
      en: 'Balon is hunting Gerold in Dorne',
      it: 'Balon dà la caccia a Gerold a Dorne',
    },
  },
  // Trystane dies in "The Red Woman" (51): Myrcella's last page retypes him
  // (#2718, thronesOlderStaleSouth.test.ts).
  {
    owner: 'myrcella-baratheon',
    person: 'trystane-martell',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'who sailed with Myrcella',
      it: 'Trystane è salpato con Myrcella',
    },
  },
  {
    owner: 'myrcella-baratheon',
    person: 'arianne-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'persuaded Myrcella', it: 'convinto Myrcella' },
  },
  {
    owner: 'myrcella-baratheon',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'to bring Myrcella home', it: 'per riportare Myrcella' },
  },
  {
    owner: 'balon-swann',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'feasts Balon at Sunspear',
      it: 'accoglie Balon con un banchetto',
    },
  },
  {
    owner: 'balon-swann',
    person: 'gregor-clegane',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: {
      en: 'brings the Mountain’s skull to Sunspear',
      it: 'porta il teschio della Montagna a Lancia del Sole',
    },
  },
  {
    owner: 'balon-swann',
    person: 'gerold-dayne',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'Balon is hunting Gerold', it: 'Balon dà la caccia a Gerold' },
  },
  {
    owner: 'balon-swann',
    person: 'obara-sand',
    unit: 'chapter',
    at: 344,
    order: 60,
    words: { en: 'sent to lead Balon', it: 'mandato a guidare Balon' },
  },
  {
    owner: 'ellaria-sand',
    person: 'doran-martell',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'leaves him to bleed to death',
      it: 'lo lascia morire dissanguato',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'obara-sand',
    unit: 'episode',
    at: 51,
    order: 344,
    words: {
      en: 'whom Ellaria sends to kill Trystane',
      it: 'che Ellaria manda a uccidere Trystane',
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'olenna-tyrell',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'made war on them both', it: 'mosso guerra a entrambe' },
  },
  {
    owner: 'ellaria-sand',
    person: 'varys',
    unit: 'episode',
    at: 60,
    order: 344,
    words: { en: 'names its aim', it: 'ne dice lo scopo' },
  },
  {
    owner: 'ellaria-sand',
    person: 'gregor-clegane',
    unit: 'chapter',
    at: 272,
    order: 51,
    words: { en: 'has since died too', it: 'anche la Montagna è morta' },
  },
  {
    owner: 'ellaria-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'an end to vengeance', it: 'metta fine alla vendetta' },
  },
  {
    owner: 'ellaria-sand',
    person: 'obara-sand',
    unit: 'chapter',
    at: 310,
    order: 51,
    words: { en: 'a start', it: 'un inizio' },
  },
  {
    owner: 'olenna-tyrell',
    person: 'ellaria-sand',
    unit: 'episode',
    at: 60,
    order: 344,
    words: {
      en: 'Varys steps out to name its aim',
      it: 'Varys si fa avanti a dirne lo scopo',
    },
  },
]

/** The owners whose every stage-6 entry the table lists. */
const OWNERS = [
  'areo-hotah',
  'arianne-martell',
  'balon-swann',
  'doran-martell',
  'ellaria-sand',
  'gerold-dayne',
  'gilly',
  'myrcella-baratheon',
  'nymeria-sand',
  'obara-sand',
  'randyll-tarly',
  'samwell-tarly',
  'trystane-martell',
  'tyene-sand',
]

/**
 * What a stage-6 snapshot changes on a card that an earlier stage left in
 * force, and keeps changed for as long as the page shows the card: the words
 * that went stale (`gone`, `goneType`) and those that replace them. Every
 * count and word comes from the scene. The old words are checked one count
 * before `at` below, so a misspelt one fails.
 */
const HELD: HeldRow[] = [
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'episode',
    at: 51,
    through: 51,
    type: { en: 'Late friend', it: 'Defunto amico' },
    gone: {
      en: ['After Sam has gone, Jon’s brothers stab Jon'],
      it: ['Dopo la partenza di Sam, i confratelli pugnalano Jon'],
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'episode',
    at: 53,
    type: { en: 'Friend', it: 'Amico' },
    words: {
      en: 'Alive again, Jon hanged the mutineers',
      it: 'Tornato in vita, Jon ha fatto impiccare gli ammutinati',
    },
    gone: {
      en: ['stabbed Jon at Castle Black'],
      it: ['hanno pugnalato Jon a Castello Nero'],
    },
  },
  {
    owner: 'samwell-tarly',
    person: 'olly',
    unit: 'episode',
    at: 51,
    type: { en: 'Mutineer', it: 'Ammutinato' },
    gone: { en: ['fears the pact'], it: ['teme il patto'] },
    goneType: { en: 'Jon’s steward', it: 'Attendente di Jon' },
  },
  {
    owner: 'samwell-tarly',
    person: 'olly',
    unit: 'episode',
    at: 53,
    words: { en: 'Jon hanged Olly', it: 'Jon ha fatto impiccare Olly' },
  },
  {
    owner: 'samwell-tarly',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 51,
    type: { en: 'Mutineer', it: 'Ammutinato' },
    goneType: { en: 'First Ranger', it: 'Primo Ranger' },
  },
  {
    owner: 'samwell-tarly',
    person: 'alliser-thorne',
    unit: 'episode',
    at: 53,
    words: { en: 'Jon hanged Alliser', it: 'Jon ha fatto impiccare Alliser' },
  },
  {
    owner: 'samwell-tarly',
    person: 'gilly',
    unit: 'episode',
    at: 53,
    gone: {
      en: ['goes to Oldtown with Sam'],
      it: ['parte per Vecchia Città con Sam'],
    },
  },
  {
    owner: 'gilly',
    person: 'samwell-tarly',
    unit: 'episode',
    at: 53,
    gone: {
      en: ['takes her and her son to Oldtown, where he will train'],
      it: ['porta lei e il bambino a Vecchia Città, dove diventerà maestro'],
    },
  },
  {
    owner: 'gilly',
    person: 'mance-rayder',
    unit: 'chapter',
    at: 282,
    // The Italian card names him Stannis's prisoner from 282 (#2719), so the
    // phrase that goes is the whole old title.
    gone: { en: ['captive wildling king'], it: ['re dei bruti prigioniero'] },
  },
  {
    owner: 'gilly',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    type: { en: 'Lord Commander', it: 'Lord Comandante' },
    words: { en: 'stab Jon', it: 'pugnalano Jon' },
  },
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'chapter',
    at: 341,
    words: { en: 'stab Jon', it: 'pugnalano Jon' },
  },
  // The betrothal ends with Myrcella's death in "Mother’s Mercy" (50), where
  // Doran's card on Trystane is reworded (#2718, thronesOlderStaleSouth.test.ts).
  {
    owner: 'doran-martell',
    person: 'trystane-martell',
    unit: 'episode',
    at: 50,
    gone: {
      en: ['The betrothal stands', 'sent to King’s Landing'],
      it: ['Il fidanzamento resta valido', 'mandato ad Approdo del Re'],
    },
  },
  {
    owner: 'doran-martell',
    person: 'myrcella-baratheon',
    unit: 'episode',
    at: 51,
    type: {
      en: 'Son’s late betrothed',
      it: 'Defunta promessa sposa del figlio',
    },
  },
  {
    owner: 'areo-hotah',
    person: 'ellaria-sand',
    unit: 'episode',
    at: 51,
    gone: {
      en: ['Ellaria kneels and swears allegiance'],
      it: ['Ellaria si inginocchia e giura fedeltà'],
    },
  },
  // The card is retyped at Myrcella's death, "Mother’s Mercy" (50), in
  // thronesOlderStaleSouth.test.ts (#2718), and keeps the type here.
  {
    owner: 'trystane-martell',
    person: 'myrcella-baratheon',
    unit: 'episode',
    at: 51,
    type: { en: 'Late betrothed', it: 'Defunta promessa sposa' },
  },
  {
    owner: 'trystane-martell',
    person: 'doran-martell',
    unit: 'episode',
    at: 51,
    gone: {
      en: ['who sends Trystane to King’s Landing'],
      it: ['che manda Trystane ad Approdo del Re'],
    },
  },
  {
    owner: 'obara-sand',
    person: 'doran-martell',
    unit: 'episode',
    at: 51,
    gone: {
      en: ['Ellaria swears Doran allegiance and is forgiven'],
      it: ['Ellaria giura fedeltà a Doran e viene perdonata'],
    },
  },
  {
    owner: 'obara-sand',
    person: 'ellaria-sand',
    unit: 'episode',
    at: 51,
    gone: {
      en: ['kisses the prince’s hand rather than die'],
      it: ['bacia la mano al principe'],
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'doran-martell',
    unit: 'episode',
    at: 51,
    type: { en: 'Prince she kills', it: 'Principe che uccide' },
    // The words of the card at 50, past tense since #2718.
    gone: {
      en: ['In the courtyard she had to swear Doran allegiance or die'],
      it: ['Nel cortile Ellaria ha dovuto giurare fedeltà a Doran o morire'],
    },
  },
  {
    owner: 'ellaria-sand',
    person: 'gregor-clegane',
    unit: 'chapter',
    at: 272,
    type: { en: 'Oberyn’s killer', it: 'Uccisore di Oberyn' },
    gone: { en: ['Cersei’s champion'], it: ['campione di Cersei'] },
  },
  {
    owner: 'obara-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['then has her locked in the Spear Tower'],
      it: ['poi la fa rinchiudere in una torre'],
    },
  },
  {
    owner: 'obara-sand',
    person: 'nymeria-sand',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['Both end in the Spear Tower'],
      it: ['Finiscono entrambe in una torre'],
    },
  },
  {
    owner: 'obara-sand',
    person: 'tyene-sand',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['locked in the Spear Tower with Obara'],
      it: ['rinchiusa in una torre con Obara'],
    },
  },
  {
    owner: 'nymeria-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['Doran has Nym locked in the Spear Tower'],
      it: ['Doran la fa rinchiudere in una torre'],
    },
  },
  {
    owner: 'nymeria-sand',
    person: 'obara-sand',
    unit: 'chapter',
    at: 310,
    words: { en: 'freed with Nym', it: 'liberata insieme a Nym' },
  },
  {
    owner: 'nymeria-sand',
    person: 'tyene-sand',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['Both end in the Spear Tower'],
      it: ['Finiscono entrambe in una torre'],
    },
  },
  {
    owner: 'tyene-sand',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['has Tyene locked in the Spear Tower'],
      it: ['fa rinchiudere Tyene in una torre'],
    },
  },
  {
    owner: 'tyene-sand',
    person: 'nymeria-sand',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['Both end in the Spear Tower'],
      it: ['Finiscono entrambe in una torre'],
    },
  },
  {
    owner: 'tyene-sand',
    person: 'myrcella-baratheon',
    unit: 'chapter',
    at: 310,
    type: { en: 'Princess', it: 'Principessa' },
    goneType: { en: 'Princess to crown', it: 'Principessa da incoronare' },
  },
  {
    owner: 'myrcella-baratheon',
    person: 'arianne-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['held in the Spear Tower for her plot'],
      it: ['rinchiusa in una torre per il piano fallito'],
    },
  },
  {
    owner: 'arianne-martell',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['keeps Arianne in the Spear Tower'],
      it: ['la tiene per settimane in una torre'],
    },
  },
  {
    owner: 'arianne-martell',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    gone: { en: ['are delaying Balon'], it: ['trattengono Balon'] },
  },
  {
    owner: 'arianne-martell',
    person: 'myrcella-baratheon',
    unit: 'chapter',
    at: 310,
    goneType: { en: 'Princess to crown', it: 'Principessa da incoronare' },
  },
  {
    owner: 'arianne-martell',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['In the tower Arianne thinks'],
      it: ['Nella torre Arianne pensa'],
    },
  },
  {
    owner: 'doran-martell',
    person: 'arianne-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['kept in the Spear Tower for weeks'],
      it: ['tenuta per settimane in una torre'],
    },
  },
  {
    owner: 'doran-martell',
    person: 'balon-swann',
    unit: 'chapter',
    at: 310,
    gone: { en: ['are delaying'], it: ['trattengono per strada'] },
  },
  {
    owner: 'gerold-dayne',
    person: 'arianne-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['now held in the Spear Tower'],
      it: ['ora rinchiusa in una torre'],
    },
  },
  {
    owner: 'areo-hotah',
    person: 'obara-sand',
    unit: 'chapter',
    at: 310,
    goneType: { en: 'Prisoner', it: 'Prigioniera' },
  },
  {
    owner: 'balon-swann',
    person: 'doran-martell',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['slow Balon on the road'],
      it: ['trattengono Balon sulla strada'],
    },
  },
  {
    owner: 'balon-swann',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['Balon has yet to learn of it'],
      it: ['Balon non lo sa ancora'],
    },
  },
  {
    owner: 'balon-swann',
    person: 'myrcella-baratheon',
    unit: 'chapter',
    at: 310,
    gone: {
      en: ['Balon has yet to learn of it'],
      it: ['Balon non lo sa ancora'],
    },
  },
  {
    owner: 'balon-swann',
    person: 'gregor-clegane',
    unit: 'chapter',
    at: 310,
    gone: { en: ['Balon is to carry'], it: ['Balon deve portare'] },
  },
  {
    owner: 'balon-swann',
    person: 'cersei-lannister',
    unit: 'chapter',
    at: 310,
    type: { en: 'Queen', it: 'Regina' },
    goneType: { en: 'Queen regent', it: 'Regina reggente' },
  },
  // Brienne V (251): Hyle has left Randyll's service.
  {
    owner: 'randyll-tarly',
    person: 'hyle-hunt',
    unit: 'chapter',
    at: 251,
    type: {
      en: 'Former knight of his host',
      it: 'Ex cavaliere del suo esercito',
    },
    words: {
      en: 'has since dismissed Hyle from his service',
      it: 'in seguito ha congedato Hyle dal proprio servizio',
    },
    gone: {
      en: ['who brings Brienne before him'],
      it: ['che porta Brienne davanti a lui'],
    },
    goneType: { en: 'Knight of his host', it: 'Cavaliere del suo esercito' },
  },
  // The cells are behind Obara at 51.
  {
    owner: 'obara-sand',
    person: 'bronn',
    unit: 'episode',
    at: 51,
    type: { en: 'Former fellow prisoner', it: 'Ex compagno di prigionia' },
    words: {
      en: 'who was released from the cells',
      it: 'liberato dalle celle mentre Obara cercava di dormire',
    },
    goneType: { en: 'Fellow prisoner', it: 'Compagno di prigionia' },
  },
  // The dead typed as dead from the snapshot that tells the death.
  {
    owner: 'obara-sand',
    person: 'areo-hotah',
    unit: 'episode',
    at: 51,
    type: { en: 'Prince’s late captain', it: 'Defunto capitano del principe' },
  },
  {
    owner: 'samwell-tarly',
    person: 'aemon',
    unit: 'episode',
    at: 47,
    type: { en: 'Late maester', it: 'Defunto maestro' },
  },
  {
    owner: 'gilly',
    person: 'aemon',
    unit: 'episode',
    at: 47,
    type: { en: 'Late maester', it: 'Defunto maestro' },
  },
  {
    owner: 'samwell-tarly',
    person: 'aemon',
    unit: 'chapter',
    at: 261,
    type: { en: 'Late maester', it: 'Defunto maestro' },
  },
  {
    owner: 'gilly',
    person: 'aemon',
    unit: 'chapter',
    at: 261,
    type: { en: 'Late maester', it: 'Defunto maestro' },
  },
  {
    owner: 'myrcella-baratheon',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 247,
    through: 309,
    type: { en: 'Late sworn shield', it: 'Defunto scudo giurato' },
  },
  // Tyene at the Water Gardens (228): the scene told, not quoted.
  {
    owner: 'tyene-sand',
    person: 'areo-hotah',
    unit: 'chapter',
    at: 228,
    words: {
      en: 'orders Tyene off the dais',
      it: 'le ordina di scendere dal palco',
    },
  },
  // Jon lives again at 52.
  {
    owner: 'samwell-tarly',
    person: 'jon-snow',
    unit: 'episode',
    at: 52,
    through: 52,
    type: { en: 'Friend', it: 'Amico' },
  },
  // Arys died at 247: typed as dead on every book page from there.
  {
    owner: 'balon-swann',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 266,
    through: 309,
    type: { en: 'Late sworn brother', it: 'Defunto confratello' },
  },
  {
    owner: 'balon-swann',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 310,
    type: { en: 'Late sworn brother', it: 'Defunto confratello' },
  },
  {
    owner: 'arianne-martell',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 247,
    through: 265,
    type: { en: 'Late lover', it: 'Defunto amante' },
  },
  {
    owner: 'arianne-martell',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 266,
    through: 309,
    type: { en: 'Late lover', it: 'Defunto amante' },
  },
  {
    owner: 'arianne-martell',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 310,
    type: { en: 'Late lover', it: 'Defunto amante' },
  },
  {
    owner: 'gerold-dayne',
    person: 'arys-oakheart',
    unit: 'chapter',
    at: 247,
    type: { en: 'Late rival knight', it: 'Defunto cavaliere rivale' },
    words: { en: 'who was wary of Gerold', it: 'che diffidava di Gerold' },
  },
]

/** The show's dead owners and the episode each dies in. */
const SHOW_DEAD: [string, number][] = [
  ['doran-martell', 51],
  ['areo-hotah', 51],
  ['trystane-martell', 51],
]

/**
 * The owners only the books tell. Tyene Sand's show side opens in season 7
 * (#2599): `thronesTyeneShow.test.ts` pins it.
 */
const BOOK_ONLY = [
  'arianne-martell',
  'balon-swann',
  'gerold-dayne',
  'nymeria-sand',
]

describe('Game of Thrones sixth-stage Dorne and Reach pin table', () => {
  it.each(OWNERS)('lists a row for every stage-6 entry of %s', (owner) => {
    expect(
      pinnedSteps(PINS, owner).toSorted((a, b) => a.localeCompare(b)),
    ).toStrictEqual(stageSixSteps(owner).toSorted((a, b) => a.localeCompare(b)))
  })
})

describe.each(LOCALES)(
  'Game of Thrones sixth-stage Dorne and Reach relationships in %s',
  (locale: Locale) => {
    checkPins(PINS, locale)
    checkHeld(HELD, locale)

    const staleWords = HELD.flatMap(({ owner, person, unit, at, gone }) =>
      (gone?.[locale] ?? []).map((words) => ({
        owner,
        person,
        unit,
        at,
        words,
      })),
    )
    const staleTypes = HELD.filter(
      ({ goneType }) => goneType?.[locale] !== undefined,
    ).map(({ owner, person, unit, at, goneType }) => ({
      owner,
      person,
      unit,
      at,
      type: goneType?.[locale],
    }))

    it.each(staleWords)(
      'says "$words" on $owner’s card on $person one count before $unit $at',
      ({ owner, person, unit, at, words }) => {
        expect(cardOn([owner, person], [unit, at - 1], locale)).toContain(words)
      },
    )

    it.each(staleTypes)(
      'types $person "$type" on $owner’s page one count before $unit $at',
      ({ owner, person, unit, at, type }) => {
        expect(typeOn([owner, person], [unit, at - 1], locale)).toBe(type)
      },
    )

    it.each(SHOW_DEAD)(
      'keeps the cards %s dies with in the show',
      (owner, death) => {
        expect(people(owner, ['episode', 73], locale)).toStrictEqual(
          people(owner, ['episode', death], locale),
        )
        for (const person of people(owner, ['episode', death], locale)) {
          expect(cardOn([owner, person], ['episode', 73], locale)).toBe(
            cardOn([owner, person], ['episode', death], locale),
          )
        }
      },
    )

    it.each(BOOK_ONLY)('gives %s no show page', (owner) => {
      for (const count of [51, 60, 73]) {
        expect(people(owner, ['episode', count], locale)).toStrictEqual([])
      }
    })

    it('gives Trystane no book page', () => {
      expect(
        people('trystane-martell', ['chapter', 344], locale),
      ).toStrictEqual([])
    })

    it('opens Randyll’s pages at his gates, Catelyn II and episode 56', () => {
      expect(people('randyll-tarly', ['chapter', 95], locale)).toStrictEqual([])
      expect(people('randyll-tarly', ['chapter', 96], locale)).toStrictEqual([
        'renly-baratheon',
        'catelyn-stark',
        'samwell-tarly',
      ])
      expect(people('randyll-tarly', ['episode', 55], locale)).toStrictEqual([])
      expect(people('randyll-tarly', ['episode', 56], locale)).toStrictEqual([
        'samwell-tarly',
        'gilly',
      ])
    })

    it('turns Renly to the past on Randyll’s book page at Catelyn IV', () => {
      const renly = (chapter: number): string | undefined =>
        typeOn(
          ['randyll-tarly', 'renly-baratheon'],
          ['chapter', chapter],
          locale,
        )

      expect(renly(106)).toBe(locale === 'en' ? 'King' : 'Re')
      expect(renly(107)).toBe(locale === 'en' ? 'Late king' : 'Defunto re')
      expect(renly(239)).toBe(renly(107))
      expect(people('randyll-tarly', ['chapter', 107], locale)).toStrictEqual([
        'renly-baratheon',
        'samwell-tarly',
      ])
    })

    it('brings Brienne to Randyll at Maidenpool in Brienne III', () => {
      expect(people('randyll-tarly', ['chapter', 239], locale)).not.toContain(
        'brienne-of-tarth',
      )
      expect(people('randyll-tarly', ['chapter', 240], locale)).toContain(
        'brienne-of-tarth',
      )
    })

    it('keeps the show’s coup and Horn Hill off book pages', () => {
      for (const owner of ['ellaria-sand', 'obara-sand', 'doran-martell']) {
        const shown = people(owner, ['chapter', 344], locale)

        expect(shown, owner).not.toContain('olenna-tyrell')
        expect(shown, owner).not.toContain('varys')
      }
      expect(people('samwell-tarly', ['chapter', 344], locale)).not.toContain(
        'randyll-tarly',
      )
      expect(people('gilly', ['chapter', 344], locale)).not.toContain(
        'randyll-tarly',
      )
    })
  },
)
