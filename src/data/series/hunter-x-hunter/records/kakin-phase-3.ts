import {
  at,
  BENJAMIN_ARMY,
  BENJAMIN_SOLDIER,
  COMMANDER,
  filedAll,
  type Filing,
  GUARDED,
  link,
} from './kakin-phase-5'
import type { HunterSaga } from './saga'

const MOMOZE_GUARD = { it: 'Guardia di Momoze', en: 'Momoze’s guard' }
const MOMOZE_GUARDS = { it: 'Guardie di Momoze', en: 'Momoze’s guards' }
const CHA_R = { it: 'Famiglia Cha-R', en: 'Cha-R Family' }
const HEIL_LY = { it: 'Famiglia Heil-Ly', en: 'Heil-Ly Family' }
const FELLOW_GUARD = { it: 'Collega di scorta', en: 'Fellow guard' }
const FELLOW_SOLDIER = { it: 'Commilitone', en: 'Fellow soldier' }
const GUARDED_HER = { it: 'Principe che proteggeva', en: 'Prince he guarded' }
const PROTECTS = { it: 'Principe che protegge', en: 'Prince he guards' }
const CO_HOST = { it: 'Collega di conduzione', en: 'Co-host' }
const IDOL = { it: 'Idolo', en: 'Idol' }
const TROUPE_GUIDE = {
  it: 'Membro della Brigata che accompagna',
  en: 'Troupe member he guides',
}

/** The hosts' shared line: they introduce Melody's solo at the banquet. */
const HOSTED_MELODY = link(
  'melody',
  { it: 'Artista che presenta', en: 'Performer they introduce' },
  {
    it: 'Al banchetto presentano Melody come Hunter musicista prima del suo assolo di flauto.',
    en: 'At the banquet they introduce Melody as a Music Hunter before her flute solo.',
  },
)

/**
 * Chapters 371–383: the deferred names the owner found said in a balloon or
 * printed beside the character (#1143), all manga-only. The scenes are in
 * `docs/content-provenance/hunter-x-hunter-kakin-phase-3.md`.
 */
const FILINGS: Filing[] = [
  {
    id: 'babimyna',
    chapter: 371,
    name: { it: 'Babimyna', en: 'Babimyna' },
    summary: {
      it: 'Uno dei soldati di Benjamin, mandato a Woble al posto di Vincent. Furykov gli chiede se debba andare anche lui, e Babimyna gli dice di non intralciare la sua missione.',
      en: 'One of Benjamin’s soldiers, sent to Woble in Vincent’s place. Furykov asks him whether he should go too, and Babimyna tells him not to interfere with his mission.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('benjamin-hui-guo-rou', COMMANDER, {
        it: 'Benjamin lo manda negli alloggi di Woble al posto di Vincent.',
        en: 'Benjamin sends him to Woble’s quarters in Vincent’s place.',
      }),
      link('woble-hui-guo-rou', GUARDED, {
        it: 'Sorveglia il quattordicesimo principe e chi lo protegge.',
        en: 'He watches the Fourteenth Prince and those who guard her.',
      }),
      link('furykov', FELLOW_SOLDIER, {
        it: 'Gli dice di non intralciare la sua missione.',
        en: 'He tells him not to interfere with his mission.',
      }),
    ],
    // His En covers Woble's quarters at 367, before he is named; the row
    // opens at his gate (#2162).
    later: { nen: [{ ...at(371), value: 'unknown' }] },
  },
  {
    id: 'tuffdy',
    chapter: 372,
    name: { it: 'Tuffdy', en: 'Tuffdy' },
    summary: {
      it: 'Una delle guardie di Momoze. Hanzo lo induce a confessare di averla uccisa con un doppio creato con il Nen, poi lo uccide e simula un suicidio.',
      en: 'One of Momoze’s guards. Hanzo tricks him into confessing that he killed her with a Nen double, then kills him and stages it as a suicide.',
    },
    role: MOMOZE_GUARD,
    affiliation: MOMOZE_GUARDS,
    // Hanzo kills him in the chapter that names him (372).
    status: 'deceased',
    links: [
      link('momoze-hui-guo-rou', GUARDED_HER, {
        it: 'La uccide con il suo doppio mentre è disteso nel suo letto.',
        en: 'He kills her with his double while lying in his own bed.',
      }),
      link(
        'hanzo',
        { it: 'Collega che lo uccide', en: 'Colleague who kills him' },
        {
          it: 'Hanzo entra nella sua cella con un doppio, lo induce a confessare e gli spezza il collo.',
          en: 'Hanzo enters his cell as a double, tricks him into confessing and breaks his neck.',
        },
      ),
      link('nagmum', FELLOW_GUARD, {
        it: 'Hanzo restringe i sospettati dell’omicidio a loro due.',
        en: 'Hanzo narrows the suspects in the murder down to the two of them.',
      }),
    ],
    // The Touch, his double, smothers Momoze at 368, before he is named;
    // his row and link open at his gate (#2162).
    later: {
      ability: [{ ...at(372), value: ['the-touch'] }],
      nen: [{ ...at(372), value: 'unknown' }],
    },
  },
  {
    id: 'nagmum',
    chapter: 372,
    name: { it: 'Nagmum', en: 'Nagmum' },
    summary: {
      it: 'Una delle guardie di Momoze. Hanzo restringe a lui e a Tuffdy i sospettati dell’omicidio di Momoze, e mente a Tuffdy dicendogli che sarà Nagmum a confessare.',
      en: 'One of Momoze’s guards. Hanzo narrows the suspects in her murder down to him and Tuffdy, and tells Tuffdy, falsely, that Nagmum will confess.',
    },
    role: MOMOZE_GUARD,
    affiliation: MOMOZE_GUARDS,
    links: [
      link('momoze-hui-guo-rou', GUARDED_HER, {
        it: 'Era una delle guardie del dodicesimo principe.',
        en: 'He was one of the Twelfth Prince’s guards.',
      }),
      link('tuffdy', FELLOW_GUARD, {
        it: 'Hanzo sospetta uno dei due per l’omicidio di Momoze.',
        en: 'Hanzo suspects one of the two of Momoze’s murder.',
      }),
      link('hanzo', FELLOW_GUARD, {
        it: 'Hanzo usa il suo nome per ingannare Tuffdy.',
        en: 'Hanzo uses his name to trick Tuffdy.',
      }),
    ],
  },
  {
    id: 'giuliano',
    chapter: 372,
    name: { it: 'Giuliano', en: 'Giuliano' },
    summary: {
      it: 'Un Hunter di guardia a Tyson. Dice di aver apprezzato il suo libro senza averlo letto, e nota che Orau non ha sulla spalla la piccola creatura che hanno lui e Izunabi.',
      en: 'A Hunter guarding Tyson. He says he enjoyed her book without having read it, and notices that Orau lacks the small creature that he and Izunavi carry on their shoulders.',
    },
    role: {
      it: 'Hunter e guardia del sesto principe',
      en: 'Hunter and Sixth Prince’s guard',
    },
    affiliation: {
      it: 'Associazione Hunter; personale del sesto principe',
      en: 'Hunter Association; Sixth Prince’s staff',
    },
    factions: ['hunter-association'],
    links: [
      link('tyson-hui-guo-rou', PROTECTS, {
        it: 'Le dice di aver apprezzato il suo libro, che non ha letto.',
        en: 'He tells her he enjoyed her book, which he has not read.',
      }),
      link('izunavi', FELLOW_GUARD, {
        it: 'Discutono delle creature che hanno sulle spalle.',
        en: 'They talk about the creatures on their shoulders.',
      }),
      link('orau', FELLOW_GUARD, {
        it: 'Nota che sulla spalla di Orau non c’è nessuna creatura.',
        en: 'He notices that there is no creature on Orau’s shoulder.',
      }),
    ],
    // He sees the small Nen beasts on their shoulders (#2154).
    later: { nen: [{ ...at(372), value: 'unknown' }] },
  },
  {
    id: 'orau',
    chapter: 372,
    name: { it: 'Orau', en: 'Orau' },
    summary: {
      it: 'Uno dei soldati di Benjamin, assegnato a Tyson. Le piccole creature che stanno sulle spalle delle guardie di Tyson non si posano su di lui.',
      en: 'One of Benjamin’s soldiers, posted with Tyson. The small creatures that sit on the shoulders of Tyson’s guards leave him alone.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('benjamin-hui-guo-rou', COMMANDER, {
        it: 'Benjamin lo assegna al sesto principe come guardia e come spia.',
        en: 'Benjamin posts him with the Sixth Prince as a guard and a spy.',
      }),
      link('tyson-hui-guo-rou', GUARDED, {
        it: 'Le creature della bestia di Tyson non si interessano a lui.',
        en: 'The creatures of Tyson’s beast take no interest in him.',
      }),
    ],
  },
  {
    id: 'theta',
    later: { nen: [{ ...at(385), value: 'unknown' }] },
    chapter: 374,
    name: { it: 'Teta', en: 'Theta' },
    summary: {
      it: 'Una delle guardie del corpo di Tserriednich, che ha superato l’esame per Hunter per volere del principe. Gli insegna lei stessa il Nen, per tenere a freno la sua crescita.',
      en: 'One of Tserriednich’s bodyguards, who passed the Hunter Exam on the prince’s orders. She teaches him Nen herself, to keep his growth in check.',
    },
    role: { it: 'Guardia del quarto principe', en: 'Fourth Prince’s guard' },
    affiliation: {
      it: 'Associazione Hunter; personale del quarto principe',
      en: 'Hunter Association; Fourth Prince’s staff',
    },
    factions: ['hunter-association'],
    links: [
      link(
        'tserriednich-hui-guo-rou',
        { it: 'Principe che protegge', en: 'Prince she guards' },
        {
          it: 'Gli insegna il Nen. La bestia del principe le ha graffiato la guancia quando lui le ha chiesto se poteva fidarsi di lei.',
          en: 'She teaches him Nen. His beast scratched her cheek when he asked whether he could trust her.',
        },
      ),
    ],
  },
  {
    id: 'wolfe',
    chapter: 376,
    name: { it: 'Wolfe', en: 'Wolfe' },
    summary: {
      it: 'Una guardia della regina Unma, spostata a sorvegliare la porta di Benjamin. Camilla gli spara mentre va da Benjamin, e al processo il legale di Camilla sostiene che lei abbia sparato per difendersi.',
      en: 'One of Queen Unma’s guards, moved to Benjamin’s door. Camilla shoots him dead on her way to Benjamin, and at the trial her lawyer says she fired in self-defence.',
    },
    role: { it: 'Guardia della regina Unma', en: 'Queen Unma’s guard' },
    affiliation: { it: 'Guardie della regina Unma', en: 'Queen Unma’s guards' },
    // Camilla shot him at 373, before his name is said.
    status: 'deceased',
    links: [
      link(
        'camilla-hui-guo-rou',
        { it: 'Principe che lo uccide', en: 'Prince who kills him' },
        {
          it: 'Gli spara alla porta di Benjamin, mentre lui le punta contro la pistola.',
          en: 'She shoots him at Benjamin’s door while he points his gun at her.',
        },
      ),
      link('furykov', FELLOW_GUARD, {
        it: 'Sorvegliano insieme la porta di Benjamin, e Camilla spara a entrambi.',
        en: 'They guard Benjamin’s door together, and Camilla shoots them both.',
      }),
      link('benjamin-hui-guo-rou', GUARDED, {
        it: 'Benjamin ordina alle sue guardie di non sparare a Camilla.',
        en: 'Benjamin orders his guards not to fire at Camilla.',
      }),
    ],
  },
  {
    id: 'sun-bin',
    chapter: 377,
    name: { it: 'Sun-bin', en: 'Sun-bin' },
    summary: {
      it: 'Un membro dei Cha-R che usa il Nen. Il capo del suo gruppo gli chiede cosa pensi della Brigata Fantasma, e lui risponde che non si lascerà domare e che arriverà al primo livello.',
      en: 'A Cha-R member who uses Nen. His group’s leader asks him what he thinks of the Phantom Troupe, and he answers that they cannot be tamed and will reach Tier 1.',
    },
    role: { it: 'Membro della famiglia Cha-R', en: 'Cha-R Family member' },
    affiliation: CHA_R,
    factions: ['cha-r-family'],
    links: [
      link(
        'chrollo',
        { it: 'Capo che valuta', en: 'Leader he sizes up' },
        {
          it: 'Guarda Quoll e i Ragni andarsene e avverte che non si nascondono il Nen.',
          en: 'He watches Chrollo and the Spiders leave and warns that they do not hide their Nen.',
        },
      ),
    ],
  },
  {
    id: 'brocco-li',
    chapter: 378,
    name: { it: 'Brocco Li', en: 'Brocco Li' },
    summary: {
      it: 'Il capo dei Cha-R. Al telefono con Onior definisce i membri della Brigata Fantasma dei selvaggi, e ordina al suo vice di trovare Hisoka prima di loro.',
      en: 'The Cha-R boss. On the phone with Onior, he calls the Phantom Troupe savages, and orders his underboss to find Hisoka before they do.',
    },
    role: { it: 'Capo dei Cha-R', en: 'Cha-R boss' },
    affiliation: CHA_R,
    factions: ['cha-r-family'],
    links: [
      link(
        'onior',
        { it: 'Capo degli Xi-Yu', en: 'Xi-Yu boss' },
        {
          it: 'Decidono di scegliere loro quando gli Heil-Ly e la Brigata si scontreranno.',
          en: 'They agree to choose when the Heil-Ly and the Troupe will clash.',
        },
      ),
      link(
        'hisoka',
        { it: 'Uomo che cerca', en: 'Man he hunts for' },
        {
          it: 'Ordina al suo vice di trovarlo prima dei Ragni.',
          en: 'He orders his underboss to find him before the Spiders do.',
        },
      ),
    ],
  },
  {
    id: 'luini',
    chapter: 378,
    name: { it: 'Luini', en: 'Luini' },
    summary: {
      it: 'Un membro degli Heil-Ly con una cicatrice a mezzaluna sulla guancia sinistra. Travestito da soldato uccide venti passeggeri al terzo livello, poi spia tre membri della Brigata Fantasma da un’apertura nel soffitto di un magazzino.',
      en: 'A Heil-Ly member with a crescent scar on his left cheek. Disguised as a soldier, he kills twenty passengers on Tier 3, then spies on three Phantom Troupe members through an opening in a warehouse ceiling.',
    },
    role: { it: 'Membro della famiglia Heil-Ly', en: 'Heil-Ly Family member' },
    affiliation: HEIL_LY,
    factions: ['heil-ly-family'],
    links: [
      link(
        'morena',
        { it: 'Capa', en: 'Boss' },
        {
          it: 'Morena gli trasmette con un bacio la sua capacità, Contagion.',
          en: 'Morena passes him her ability, Contagion, with a kiss.',
        },
      ),
      link('nobunaga', IDOL, {
        it: 'Lo spia dal soffitto del magazzino.',
        en: 'He spies on him from the warehouse ceiling.',
      }),
      link('phinks', IDOL, {
        it: 'Lo spia dal soffitto del magazzino.',
        en: 'He spies on him from the warehouse ceiling.',
      }),
      link('feitan', IDOL, {
        it: 'Lo spia dal soffitto del magazzino.',
        en: 'He spies on him from the warehouse ceiling.',
      }),
    ],
    // Nobunaga kills him in the Cha-R office (393, #1144).
    later: {
      // He opens the ceiling of the warehouse with his ability to spy on
      // the Troupe, chapter 378 (#2162).
      nen: [
        { ...at(378), value: 'unknown' },
        { ...at(393), value: 'emitter' },
      ],
      status: [
        { ...at(378), value: 'alive' },
        { ...at(393), value: 'deceased' },
      ],
    },
  },
  {
    id: 'ittoku',
    chapter: 379,
    name: { it: 'Ittoku', en: 'Ittoku' },
    summary: {
      it: 'Il consigliere dei Cha-R. Interroga Franklin sulle guardie del magazzino e gli chiede se Hisoka sia l’unico motivo per cui la Brigata è salita a bordo.',
      en: 'The Cha-R consigliere. He questions Franklin about the warehouse guards and asks whether Hisoka is the only reason the Troupe boarded the ship.',
    },
    role: { it: 'Consigliere dei Cha-R', en: 'Cha-R consigliere' },
    affiliation: CHA_R,
    factions: ['cha-r-family'],
    links: [
      link(
        'franklin',
        {
          it: 'Membro della Brigata che interroga',
          en: 'Troupe member he questions',
        },
        {
          it: 'Gli chiede delle guardie del magazzino, poi spegne la sigaretta sulla sua bistecca.',
          en: 'He asks him about the warehouse guards, then puts out his cigarette on his steak.',
        },
      ),
    ],
  },
  {
    id: 'tsudonke',
    chapter: 380,
    name: { it: 'Tsudonke', en: 'Tsudonke' },
    summary: {
      it: 'Un supervisore dei Cha-R. Ken’i affida alla sua squadra tre membri della Brigata Fantasma, che lui ammira in segreto.',
      en: 'A Cha-R supervisor. Ken’i pairs his squad with three Phantom Troupe members, whom he secretly admires.',
    },
    role: { it: 'Supervisore dei Cha-R', en: 'Cha-R supervisor' },
    affiliation: CHA_R,
    factions: ['cha-r-family'],
    links: [
      link(
        'ken-i-wang',
        { it: 'Sottocapo', en: 'Underboss' },
        {
          it: 'Ken’i lo chiama e gli affida i tre Ragni.',
          en: 'Ken’i calls him over and puts the three Spiders with his squad.',
        },
      ),
      link('phinks', TROUPE_GUIDE, {
        it: 'Gli spiega quanti Cha-R sono a bordo e dove mangiare.',
        en: 'He tells him how many Cha-R are aboard and where to eat.',
      }),
      link('nobunaga', TROUPE_GUIDE, {
        it: 'Pensa a come chiedergli un autografo.',
        en: 'He wonders how to ask him for an autograph.',
      }),
      link('feitan', TROUPE_GUIDE, {
        it: 'Pensa a come chiedergli un autografo.',
        en: 'He wonders how to ask him for an autograph.',
      }),
    ],
  },
  {
    id: 'mizuri',
    chapter: 380,
    name: { it: 'Mizuri', en: 'Mizuri' },
    summary: {
      it: 'Un caporale dell’esercito di Cakin. Durante il coprifuoco trova Illumi e Carte al terzo livello e insiste per riaccompagnarli, finché Botobai e Mizaistom non garantiscono per Illumi.',
      en: 'A corporal of the Kakin army. During the curfew he finds Illumi and Kalluto on Tier 3 and insists on escorting them back, until Botobai and Mizaistom vouch for Illumi.',
    },
    role: { it: 'Caporale dell’esercito di Cakin', en: 'Kakin army corporal' },
    affiliation: { it: 'Esercito di Cakin', en: 'Kakin military' },
    links: [
      link(
        'illumi',
        { it: 'Passeggero che controlla', en: 'Passenger he checks' },
        {
          it: 'Controlla il suo biglietto VVIP e vuole riaccompagnarlo, ma Illumi rifiuta.',
          en: 'He checks his VVIP ticket and wants to escort him back, but Illumi refuses.',
        },
      ),
      link(
        'botobai-gigante',
        { it: 'Hunter che interviene', en: 'Hunter who steps in' },
        {
          it: 'Botobai gli spiega che Illumi è un Hunter, e lui smette di insistere.',
          en: 'Botobai tells him that Illumi is a Hunter, and he stops insisting.',
        },
      ),
    ],
  },
  {
    id: 'yushohi',
    chapter: 381,
    name: { it: 'Yushohi', en: 'Yushohi' },
    summary: {
      it: 'Uno dei soldati di Benjamin, assegnato a Fugetsu, con una capacità adatta agli omicidi. Rihan chiede di scambiarsi di posto con lui dopo aver eliminato la bestia di Saresare.',
      en: 'One of Benjamin’s soldiers, posted with Fugetsu, with an ability suited to assassination. Rihan asks to switch places with him once Salé-salé’s beast is gone.',
    },
    role: BENJAMIN_SOLDIER,
    affiliation: BENJAMIN_ARMY,
    links: [
      link('benjamin-hui-guo-rou', COMMANDER, {
        it: 'Gli riferisce le capacità della bestia di Fugetsu.',
        en: 'He reports to him on the abilities of Fugetsu’s beast.',
      }),
      link('rihan', FELLOW_SOLDIER, {
        it: 'Rihan chiede di scambiarsi di posto con lui.',
        en: 'Rihan asks to switch places with him.',
      }),
      link('fugetsu-hui-guo-rou', GUARDED, {
        it: 'Le attacca una Stinger Ball, ma lei si allontana teletrasportandosi.',
        en: 'He attaches a Stinger Ball to her, but she teleports away.',
      }),
    ],
    // The Stinger Ball on Fugetsu starts Stand by Me, chapter 381 (#2162).
    later: {
      ability: [{ ...at(381), value: ['stand-by-me'] }],
      nen: [{ ...at(381), value: 'unknown' }],
    },
  },
  {
    id: 'gantai',
    chapter: 383,
    name: { it: 'Gantai', en: 'Gantai' },
    summary: {
      it: 'Uno dei due presentatori del viaggio, con Tamazo. Al primo banchetto della domenica annunciano il concerto della famiglia reale e presentano ogni esibizione.',
      en: 'One of the voyage’s two hosts, with Tamazo. At the first Sunday banquet they announce the royal family’s concert and introduce each act.',
    },
    role: { it: 'Presentatore', en: 'Host' },
    affiliation: { it: 'Impero di Cakin', en: 'Kakin Empire' },
    links: [
      link('tamazo', CO_HOST, {
        it: 'Conducono insieme la cerimonia di partenza e il banchetto.',
        en: 'They host the departure ceremony and the banquet together.',
      }),
      HOSTED_MELODY,
    ],
  },
  {
    id: 'tamazo',
    chapter: 383,
    name: { it: 'Tamazo', en: 'Tamazo' },
    summary: {
      it: 'Una dei due presentatori del viaggio, con Gantai. Al primo banchetto della domenica annunciano che Saresare è malato e non potrà esibirsi.',
      en: 'One of the voyage’s two hosts, with Gantai. At the first Sunday banquet they announce that Salé-salé is ill and cannot perform.',
    },
    role: { it: 'Presentatrice', en: 'Host' },
    affiliation: { it: 'Impero di Cakin', en: 'Kakin Empire' },
    links: [
      link('gantai', CO_HOST, {
        it: 'Conducono insieme la cerimonia di partenza e il banchetto.',
        en: 'They host the departure ceremony and the banquet together.',
      }),
      HOSTED_MELODY,
    ],
  },
  {
    id: 'ridge',
    later: { nen: [{ ...at(414), value: 'unknown' }] },
    chapter: 383,
    name: { it: 'Ridge', en: 'Ridge' },
    summary: {
      it: 'Un Hunter di guardia a Loozlus. Al banchetto sfida Basho in una gara di rap freestyle.',
      en: 'A Hunter guarding Luzurus. At the banquet he faces Basho in a freestyle rap battle.',
    },
    role: {
      it: 'Hunter e guardia del settimo principe',
      en: 'Hunter and Seventh Prince’s guard',
    },
    affiliation: {
      it: 'Associazione Hunter; personale del settimo principe',
      en: 'Hunter Association; Seventh Prince’s staff',
    },
    factions: ['hunter-association'],
    links: [
      link(
        'basho',
        { it: 'Avversario nel rap', en: 'Rap opponent' },
        {
          it: 'Si sfidano in una gara di rap al banchetto; entrambi proteggono Loozlus.',
          en: 'They face each other in a rap battle at the banquet; both guard Luzurus.',
        },
      ),
      link('luzurus-hui-guo-rou', PROTECTS, {
        it: 'È uno degli Hunter assunti per proteggerlo.',
        en: 'He is one of the Hunters hired to guard him.',
      }),
    ],
  },
]

const FILED = filedAll(FILINGS)

/** Manga-only naming scenes in chapters 371–383. */
export const KAKIN_PHASE_3: Pick<HunterSaga, 'dossiers' | 'entries'> = {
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
      // Ken is a Nen technique.
      shortNames: { drop: ['Ken'] },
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
    ...FILED.entries,
  ],
  dossiers: {
    ...FILED.dossiers,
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
          factions: ['cha-r-family'],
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
          factions: ['heil-ly-family'],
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
      // His En catches someone appearing in Kacho's bed, told at 377, before
      // he is named; the row opens at his gate (#2154).
      nen: [
        { episode: 148, chapter: 381, value: 'unknown', source: 'chapter' },
      ],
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
          factions: ['hunter-association'],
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
