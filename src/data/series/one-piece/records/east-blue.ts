import { allied, inAlliance, reopened } from '~/data/series/one-piece/steps'
import type { LocalizedText } from '~/data/types'

import { eastBlueChronicles } from './east-blue.chronicle'
import { eastBlueRelationships } from './east-blue.relationships'
import type { OnePieceAffiliation, OnePieceSaga } from './saga'

/**
 * East Blue, episodes 1 to 61: the weakest sea, one crew member per island,
 * and the port the whole route is measured from.
 */

/**
 * The later steps Buggy's crew shares: the feast of his company in chapter 803
 * and episode 752, and the Cross Guild, whose table they follow him to in
 * chapter 1058 and episode 1086. The crew keeps its own tag inside both.
 */
const BUGGY_CREW_LATER: OnePieceAffiliation[] = [
  {
    episode: 752,
    chapter: 803,
    factions: ['buggy-pirates', 'buggys-delivery'],
    value: {
      it: 'Pirati di Bagy; Bagy’s Delivery',
      en: 'Buggy Pirates; Buggy’s Delivery',
    },
  },
  {
    episode: 1086,
    chapter: 1058,
    factions: ['cross-guild', 'buggy-pirates'],
    value: {
      it: 'Cross Guild, con la ciurma di Bagy',
      en: 'Cross Guild, with Buggy’s crew',
    },
  },
]

/** Told in chapter 1097 and in episode 1131, where Dragon defects. */
const DRAGON_ONCE_A_MARINE = {
  it: 'Armata Rivoluzionaria, comandante supremo; un tempo nella Marina',
  en: 'Revolutionary Army, supreme commander; once a Marine',
}

/** Arlong and his officers after chapter 492 and episode 387. */
const ARRESTED = {
  it: 'Sconfitto, in arresto dalla Marina',
  en: 'Defeated, under Marine arrest',
}

const STRAW_HATS = {
  it: 'Pirati di Cappello di Paglia',
  en: 'Straw Hat Pirates',
}

const EAST_BLUE = { it: 'East Blue', en: 'East Blue' }

const SYRUP_VILLAGE = {
  it: 'Villaggio di Shirop, East Blue',
  en: 'Syrup Village, East Blue',
}

const COCOYASI_VILLAGE = {
  it: 'Coconut Village, East Blue',
  en: 'Cocoyasi Village, East Blue',
}

const FISH_MAN_ISLAND = {
  it: 'Isola degli Uomini-Pesce',
  en: 'Fish-Man Island',
}

const MARINE_ROLE = { it: 'Soldato della Marina', en: 'Marine' }

const FORMER_LIEUTENANT_ROLE = {
  it: 'Ex tenente della Marina',
  en: 'Former Marine lieutenant',
}

const ARLONG_OFFICER = {
  it: 'Pirati di Arlong, ufficiale',
  en: 'Arlong Pirates, officer',
}

const TAKOYAKI_SELLER = {
  it: 'Venditore di takoyaki a Sabaody',
  en: 'Takoyaki seller at Sabaody',
}

/**
 * Jinbe's story, told with this line still true: Arlong and his men are in
 * Fisher Tiger's crew in chapter 620, episode 540, and part with it in
 * chapter 624, episode 544.
 */
const inTheSunPirates = (now: LocalizedText): OnePieceAffiliation[] => [
  {
    episode: 540,
    chapter: 620,
    factions: ['sun-pirates'],
    value: {
      it: `${now.it}; anni prima nei Pirati del Sole`,
      en: `${now.en}; in the Sun Pirates years before`,
    },
  },
  {
    episode: 544,
    chapter: 624,
    value: {
      it: `${now.it}; un tempo nei Pirati del Sole`,
      en: `${now.en}; once of the Sun Pirates`,
    },
  },
]

export const eastBlue: OnePieceSaga = {
  name: { it: 'Saga del East Blue', en: 'East Blue Saga' },
  entries: [
    {
      id: 'romance-dawn',
      kind: 'arc',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Romance Dawn', en: 'Romance Dawn' },
      summary: {
        it: 'Un ragazzo di gomma prende il mare da solo su una barchetta, deciso a diventare il Re dei Pirati.',
        en: 'A rubber boy puts out to sea alone in a small boat, set on becoming King of the Pirates.',
      },
      visual: { art: 'romance-dawn', tint: 'ocher' },
    },
    {
      id: 'monkey-d-luffy',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Monkey D. Rufy', en: 'Monkey D. Luffy' },
      // The name he fights under in the colosseum.
      shortNames: {
        add: [{ episode: 633, chapter: 703, name: { it: 'Lucy', en: 'Lucy' } }],
      },
      summary: {
        it: 'Un ragazzo di gomma che salpa da solo su una barchetta, con un cappello di paglia in testa, e annuncia che diventerà il Re dei Pirati.',
        en: 'A rubber boy who sets out to sea alone in a small boat, a straw hat on his head, and declares that he will be King of the Pirates.',
      },
      visual: { art: 'monkey-d-luffy', tint: 'red' },
    },
    {
      id: 'koby',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Kobi', en: 'Koby' },
      summary: {
        it: 'Un mozzo tondo e spaventato che lucida il ponte di una nave pirata e non trova il coraggio di scappare.',
        en: 'A round, frightened cabin boy who swabs a pirate ship’s deck and cannot find the courage to run.',
      },
      visual: { art: 'koby', tint: 'pink' },
    },
    {
      id: 'alvida',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 2,
      name: { it: 'Alvida', en: 'Alvida' },
      summary: {
        it: 'La piratessa più temuta delle acque intorno, con una mazza di ferro chiodata sulla spalla e una ciurma che non la contraddice mai.',
        en: 'The most feared pirate in the waters nearby, an iron club spiked on her shoulder and a crew that never disagrees with her.',
      },
      visual: { art: 'alvida', tint: 'wine' },
    },
    {
      id: 'gold-roger',
      kind: 'character',
      revealedAtEpisode: 1,
      revealedAtChapter: 1,
      name: { it: 'Gold Roger', en: 'Gold Roger' },
      // His real name, Gol D. Roger.
      shortNames: {
        add: [
          { episode: 91, chapter: 154, name: { it: 'Gol D.', en: 'Gol D.' } },
        ],
      },
      summary: {
        it: 'L’uomo che aveva tutto e che muore sul patibolo di una piazza gremita, dicendo al mondo che il suo tesoro è là fuori per chi lo troverà.',
        en: 'The man who had everything and dies on a scaffold before a packed square, telling the world his treasure is out there for whoever finds it.',
      },
      visual: { art: 'gold-roger', tint: 'red' },
    },
    {
      id: 'roronoa-zoro',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 3,
      name: { it: 'Roronoa Zoro', en: 'Roronoa Zoro' },
      summary: {
        it: 'Un cacciatore di pirati legato a un palo nel cortile di una base della Marina per un patto con il figlio del capitano.',
        en: 'A pirate hunter tied to a post in the yard of a Marine base over a deal with the captain’s son.',
      },
      visual: { art: 'roronoa-zoro', tint: 'green' },
    },
    {
      id: 'shells-town',
      kind: 'place',
      revealedAtEpisode: 2,
      revealedAtChapter: 3,
      name: { it: 'Sheltz Town', en: 'Shells Town' },
      summary: {
        it: 'Una cittadina dell’East Blue cresciuta attorno a una base della Marina, con un cacciatore di pirati legato a un palo nel cortile.',
        en: 'An East Blue town grown up around a Marine base, with a pirate hunter tied to a post in the yard.',
      },
      visual: { art: 'shells-town', tint: 'azure' },
    },
    {
      id: 'helmeppo',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 3,
      name: { it: 'Hermeppo', en: 'Helmeppo' },
      summary: {
        it: 'Il figlio del capitano della base, che gira la città con due guardie alle spalle e schiaccia sotto il tacco il pranzo di chi lo infastidisce.',
        en: 'The base captain’s son, who walks the town with two guards behind him and grinds the lunch of anyone who annoys him under his heel.',
      },
      visual: { art: 'helmeppo', tint: 'yellow' },
    },
    {
      id: 'morgan',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 4,
      name: { it: 'Morgan', en: 'Morgan' },
      summary: {
        it: 'Il capitano della base di Sheltz Town, con un’ascia al posto della mano destra e una mascella d’acciaio, temuto dai suoi più dei pirati.',
        en: 'The captain of the Shells Town base, an axe where his right hand should be and a steel jaw, feared by his own men more than any pirate.',
      },
      visual: { art: 'morgan', tint: 'azure' },
    },
    {
      id: 'rika',
      kind: 'character',
      revealedAtEpisode: 2,
      revealedAtChapter: 4,
      name: { it: 'Rica', en: 'Rika' },
      summary: {
        it: 'Una bambina di Sheltz Town che si intrufola nella base della Marina con delle polpette di riso fatte da lei, per il cacciatore di pirati che nessun altro osa sfamare.',
        en: 'A little girl of Shells Town who slips into the Marine base with rice balls she made herself, for the pirate hunter nobody else dares to feed.',
      },
      visual: { art: 'rika', tint: 'ivory' },
    },
    {
      id: 'shanks',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 1,
      name: { it: 'Shanks', en: 'Shanks' },
      summary: {
        it: 'Il capitano dai capelli rossi che per un anno ha fatto della taverna di un villaggio la sua casa, e che ripartendo ha lasciato il suo cappello di paglia a un bambino.',
        en: 'The red-haired captain who made a village tavern his home for a year, and left his straw hat with a small boy when he sailed.',
      },
      visual: { art: 'shanks', tint: 'red' },
    },
    {
      id: 'foosha-village',
      kind: 'place',
      revealedAtEpisode: 4,
      revealedAtChapter: 1,
      name: { it: 'Villaggio di Foosha', en: 'Foosha Village' },
      summary: {
        it: 'Un villaggio di mulini a vento sull’isola da cui Rufy è salpato, con una taverna dove una ciurma pirata è stata di casa per un anno.',
        en: 'A windmill village on the island Luffy sailed from, with a tavern where a pirate crew made itself at home for a year.',
      },
      visual: { art: 'foosha-village', tint: 'green' },
    },
    {
      id: 'makino',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 1,
      name: { it: 'Makino', en: 'Makino' },
      summary: {
        it: 'La proprietaria della taverna del Villaggio di Foosha, che versa da bere ai pirati come a chiunque altro e tiene d’occhio il bambino del paese.',
        en: 'The woman who keeps the Foosha Village tavern, pouring for pirates like anyone else and keeping one eye on the village boy.',
      },
      visual: { art: 'makino', tint: 'green' },
    },
    {
      id: 'benn-beckman',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 1,
      name: { it: 'Benn Beckman', en: 'Benn Beckman' },
      summary: {
        it: 'Il secondo della ciurma del Rosso, un uomo alto con un fucile a tracolla che chiude una rissa senza sparare un colpo.',
        en: 'The Red Hair crew’s second, a tall man with a rifle over his shoulder who ends a brawl without firing a single shot.',
      },
      visual: { art: 'benn-beckman', tint: 'teal' },
    },
    {
      id: 'lucky-roux',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 1,
      name: { it: 'Lucky Lou', en: 'Lucky Roux' },
      summary: {
        it: 'Un pirata rotondo della ciurma del Rosso che non smette mai di mordere un cosciotto di carne, nemmeno mentre spara.',
        en: 'A round pirate of the Red Hair crew who never stops chewing on a joint of meat, not even while he is shooting.',
      },
      visual: { art: 'lucky-roux', tint: 'red' },
    },
    {
      id: 'yasopp',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 25,
      // Seen in the tavern at 4 and in chapter 1, where his name is only
      // written on his bandana. Luffy first says it to Usopp at 9 (chapter
      // 25), over the flashback that tells everything his texts say.
      name: { it: 'Yasop', en: 'Yasopp' },
      summary: {
        it: 'Il tiratore della ciurma del Rosso, che si vanta di poter colpire una formica a cento piedi e parla del figlio lasciato a casa.',
        en: 'The Red Hair crew’s marksman, who boasts he can hit an ant at a hundred feet and talks about the son he left at home.',
      },
      visual: { art: 'yasopp', tint: 'ocher' },
    },
    {
      id: 'higuma',
      kind: 'character',
      revealedAtEpisode: 4,
      revealedAtChapter: 1,
      name: { it: 'Higuma', en: 'Higuma' },
      summary: {
        it: 'Il capo dei banditi di montagna, con una taglia di otto milioni sulla testa, che entra in taverna e rompe una bottiglia in testa a un pirata.',
        en: 'The mountain bandit boss, eight million on his head, who walks into the tavern and breaks a bottle over a pirate’s head.',
      },
      visual: { art: 'higuma', tint: 'sand' },
    },
    {
      id: 'orange-town-arc',
      kind: 'arc',
      revealedAtEpisode: 5,
      revealedAtChapter: 8,
      name: { it: 'Villaggio di Orange', en: 'Orange Town' },
      summary: {
        it: 'Una cittadina dove alcuni uomini di una ciurma di pirati inseguono una ladra che ha appena rubato loro una mappa.',
        en: 'A town where some men of a pirate crew chase a thief who has just stolen their map.',
      },
      visual: { art: 'orange-town-arc', tint: 'orange' },
    },
    {
      id: 'buggy',
      kind: 'character',
      revealedAtEpisode: 5,
      revealedAtChapter: 9,
      name: { it: 'Bagy', en: 'Buggy' },
      summary: {
        it: 'Un capitano pirata con il naso rosso da clown, pronto a far saltare in aria chiunque lo nomini, che tiene una città svuotata sotto il tiro dei suoi cannoni.',
        en: 'A pirate captain with a red clown’s nose, ready to blow up anyone who mentions it, who keeps an emptied town under his cannons.',
      },
      visual: { art: 'buggy', tint: 'red' },
    },
    {
      id: 'nami',
      kind: 'character',
      revealedAtEpisode: 5,
      revealedAtChapter: 9,
      // Rounded up to 9, the chapter that files Buggy, whom the text names.
      name: { it: 'Nami', en: 'Nami' },
      summary: {
        it: 'Una ladra che ruba solo ai pirati, appena scappata con la carta nautica di un capitano, e che se ne intende di navigazione.',
        en: 'A thief who steals only from pirates, fresh from running off with a captain’s sea chart, and who knows how to navigate.',
      },
      visual: { art: 'nami', tint: 'orange' },
    },
    {
      id: 'orange-town',
      kind: 'place',
      revealedAtEpisode: 5,
      revealedAtChapter: 8,
      name: { it: 'Villaggio di Orange', en: 'Orange Town' },
      summary: {
        it: 'Una cittadina dell’East Blue dove una ciurma di pirati apre il fuoco su un uccello gigante.',
        en: 'An East Blue town where a pirate crew opens fire on a giant bird.',
      },
      visual: { art: 'orange-town', tint: 'orange' },
    },
    {
      id: 'mohji',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 21,
      name: { it: 'Moji', en: 'Mohji' },
      summary: {
        it: 'Il domatore dei Pirati di Bagy, che perlustra il Villaggio di Orange in groppa a un leone e comanda ogni animale che incontra.',
        en: 'The Buggy Pirates’ beast tamer, who sweeps Orange Town on the back of a lion and commands any animal he meets.',
      },
      visual: { art: 'mohji', tint: 'yellow' },
    },
    {
      id: 'chouchou',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 12,
      name: { it: 'Shushu', en: 'Chouchou' },
      summary: {
        it: 'Un piccolo cane bianco che siede giorno e notte davanti a un negozio di cibo per animali chiuso del Villaggio di Orange, coperto di ferite, e non si sposta per i pirati che tengono la città.',
        en: 'A small white dog who sits day and night outside a shut pet-food shop in Orange Town, covered in wounds, and will not move for the pirates who hold the town.',
      },
      visual: { art: 'chouchou', tint: 'sand' },
    },
    {
      id: 'richie',
      kind: 'character',
      revealedAtEpisode: 6,
      revealedAtChapter: 21,
      // Rounded up to 21, the chapter that files Mohji, whom the text names.
      name: { it: 'Richi', en: 'Richie' },
      summary: {
        it: 'Il leone dei Pirati di Bagy, abbastanza grosso da portare in groppa il suo domatore per le vie del Villaggio di Orange e abbastanza forte da spaccare una gabbia di ferro con un balzo.',
        en: 'The Buggy Pirates’ lion, big enough for his tamer to ride through Orange Town and strong enough to break open an iron cage with one pounce.',
      },
      visual: { art: 'richie', tint: 'acid' },
    },
    {
      id: 'cabaji',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 21,
      name: { it: 'Kabaji', en: 'Cabaji' },
      summary: {
        it: 'L’acrobata dei Pirati di Bagy, che combatte in equilibrio su un monociclo e sputa fuoco fra un colpo di sciabola e l’altro.',
        en: 'The Buggy Pirates’ acrobat, who fights balanced on a unicycle and breathes fire between one stroke of his sabre and the next.',
      },
      visual: { art: 'cabaji', tint: 'teal' },
    },
    {
      id: 'boodle',
      kind: 'character',
      revealedAtEpisode: 7,
      revealedAtChapter: 15,
      name: { it: 'Barboncino', en: 'Boodle' },
      summary: {
        it: 'L’anziano sindaco del Villaggio di Orange, che quarant’anni fa l’ha costruito su una terra spoglia e marcia da solo, con un’armatura di cuoio, contro il capitano pirata che lo occupa.',
        en: 'The old mayor of Orange Town, who built it out of bare ground forty years ago and marches out alone in leather armour to face the pirate captain holding it.',
      },
      visual: { art: 'boodle', tint: 'ocher' },
    },
    {
      id: 'syrup-village-arc',
      kind: 'arc',
      revealedAtEpisode: 9,
      revealedAtChapter: 22,
      name: { it: 'Villaggio di Shirop', en: 'Syrup Village' },
      summary: {
        it: 'Il prossimo approdo della rotta, per tre persone che navigano ancora l’East Blue senza una vera nave.',
        en: 'The next landfall on the route, for three people still sailing the East Blue without a proper ship.',
      },
      visual: { art: 'syrup-village-arc', tint: 'green' },
    },
    {
      id: 'usopp',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 23,
      name: { it: 'Usop', en: 'Usopp' },
      // The name he fights under in a mask, which Sanji and Franky see
      // through.
      shortNames: {
        add: [
          {
            episode: 258,
            chapter: 368,
            name: { it: 'Sogeking', en: 'Sogeking' },
          },
        ],
      },
      summary: {
        it: 'Il bugiardo del villaggio, con un naso lungo, che ogni mattina attraversa il villaggio gridando che i pirati stanno arrivando.',
        en: 'The village liar, long of nose, who runs through the village every morning shouting that pirates are coming.',
      },
      visual: { art: 'usopp', tint: 'ocher' },
    },
    {
      id: 'syrup-village',
      kind: 'place',
      revealedAtEpisode: 9,
      revealedAtChapter: 23,
      name: { it: 'Villaggio di Shirop', en: 'Syrup Village' },
      summary: {
        it: 'Un villaggio tranquillo su un’isola dell’East Blue, con una villa sulla collina e un ragazzo che ogni mattina grida che i pirati stanno arrivando.',
        en: 'A quiet village on an East Blue island, with a mansion on the hill and a boy who shouts every morning that pirates are coming.',
      },
      visual: { art: 'syrup-village', tint: 'yellow' },
    },
    {
      id: 'kaya',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 24,
      name: { it: 'Kaya', en: 'Kaya' },
      summary: {
        it: 'La ragazza malata della villa sulla collina, sola da quando i genitori sono morti, che ogni mattina ascolta le bugie di un ragazzo dal naso lungo.',
        en: 'The sick girl in the mansion on the hill, alone since her parents died, who listens every morning to a long-nosed boy’s lies.',
      },
      visual: { art: 'kaya', tint: 'lavender' },
    },
    {
      id: 'kuro',
      kind: 'character',
      revealedAtEpisode: 12,
      revealedAtChapter: 28,
      // Seen as Klahadore from 9 (chapter 23) and called Kuro at 10 (chapter
      // 26), but his texts and drawing show the bladed glove he first puts
      // on to cut Merry down, at 12 (chapter 28).
      name: { it: 'Kuro', en: 'Kuro' },
      // The name he serves Kaya under.
      shortNames: {
        add: [
          {
            episode: 9,
            chapter: 23,
            name: { it: 'Klahadore', en: 'Klahadore' },
          },
        ],
      },
      summary: {
        it: 'Il maggiordomo della villa, che di notte infila la mano in un guanto armato di lame.',
        en: 'The mansion’s butler, who at night slips a hand into a bladed glove.',
      },
      visual: { art: 'kuro', tint: 'violet' },
    },
    {
      id: 'jango',
      kind: 'character',
      revealedAtEpisode: 10,
      revealedAtChapter: 26,
      // Seen walking backwards at the end of 9 (chapter 25), first called by
      // name when he meets Klahadore below the cliff at 10 (chapter 26).
      name: { it: 'Jango', en: 'Jango' },
      summary: {
        it: 'Un ipnotizzatore con gli occhiali a forma di cuore, che fa oscillare un anello davanti agli occhi di chiunque e spesso addormenta anche sé stesso.',
        en: 'A hypnotist in heart-shaped glasses who swings a ring in front of anyone’s eyes and regularly puts himself to sleep along with them.',
      },
      visual: { art: 'jango', tint: 'magenta' },
    },
    {
      id: 'merry',
      kind: 'character',
      revealedAtEpisode: 13,
      revealedAtChapter: 31,
      // Seen unnamed at 11 and 12, first called by name when Kaya finds him cut down at 13. The manga
      // names him at 27, but his texts tell chapter 31, the one episode 13 adapts.
      name: { it: 'Merry', en: 'Merry' },
      summary: {
        it: 'Il maggiordomo della villa, con una testa a forma di pecora, che viene trovato ferito e dice alla sua giovane padrona chi è stato.',
        en: 'The mansion’s butler, with a head shaped like a sheep, who is found cut down and tells his young mistress who did it.',
      },
      visual: { art: 'merry', tint: 'ivory' },
    },
    {
      id: 'ninjin-piiman-and-tamanegi',
      kind: 'character',
      revealedAtEpisode: 9,
      revealedAtChapter: 23,
      name: {
        it: 'Carota, Peperone e Cipolla',
        en: 'Ninjin, Piiman and Tamanegi',
      },
      summary: {
        it: 'Tre ragazzini del Villaggio di Shirop, con l’aria di tre ortaggi, che formano la ciurma pirata di Usop e gli portano la notizia quando arrivano dei pirati veri.',
        en: 'Three small boys of Syrup Village with the look of three vegetables, who make up Usopp’s pirate crew and bring him the news when real pirates arrive.',
      },
      visual: { art: 'ninjin-piiman-and-tamanegi', tint: 'orange' },
    },
    {
      id: 'buchi',
      kind: 'character',
      revealedAtEpisode: 13,
      revealedAtChapter: 32,
      // Named and seen at 31; his texts tell the fight with Zoro in 32, which
      // episode 13 adapts too.
      name: { it: 'Buchi', en: 'Buchi' },
      summary: {
        it: 'Un pirata del Gatto Nero enorme e pesante, l’altra metà dei fratelli Nyaban di guardia alla nave, che salta in aria e piomba sul nemico con tanta forza da spaccare il terreno.',
        en: 'A huge, heavy Black Cat pirate, the other half of the Nyaban Brothers who guard the ship, who leaps into the air and comes down on his enemy hard enough to split the ground.',
      },
      visual: { art: 'buchi', tint: 'ocher' },
    },
    {
      id: 'sham',
      kind: 'character',
      revealedAtEpisode: 13,
      revealedAtChapter: 32,
      // Named and seen at 31; his texts tell the fight with Zoro in 32, which
      // episode 13 adapts too.
      name: { it: 'Sham', en: 'Sham' },
      summary: {
        it: 'Un pirata magro e ingobbito, con le orecchie da gatto in testa e i guanti artigliati, uno dei due fratelli Nyaban di guardia alla nave del Gatto Nero, che fa il vigliacco per avvicinarsi.',
        en: 'A thin, hunched pirate with cat ears on his head and clawed gloves, one of the two Nyaban Brothers who guard the Black Cat ship, who plays the coward to get close.',
      },
      visual: { art: 'sham', tint: 'teal' },
    },
    {
      id: 'going-merry',
      kind: 'ship',
      revealedAtEpisode: 18,
      revealedAtChapter: 41,
      name: { it: 'Going Merry', en: 'Going Merry' },
      summary: {
        it: 'Una caravella con una testa di pecora a prua, regalata a una ciurma di quattro persone che non aveva ancora una nave.',
        en: 'A caravel with a sheep’s head on the prow, given to a crew of four who did not yet have a ship.',
      },
      visual: { art: 'going-merry', tint: 'ivory' },
    },
    {
      id: 'gaimon',
      kind: 'character',
      revealedAtEpisode: 18,
      revealedAtChapter: 22,
      name: { it: 'Gaimon', en: 'Gaimon' },
      summary: {
        it: 'Un uomo incastrato da vent’anni dentro un baule del tesoro, con un cespuglio in testa, che fa la guardia a un’isola di animali impossibili.',
        en: 'A man stuck inside a treasure chest for twenty years, a shrub growing out of his head, standing guard over an island of impossible animals.',
      },
      visual: { art: 'gaimon', tint: 'green' },
    },
    {
      id: 'kuina',
      kind: 'character',
      revealedAtEpisode: 19,
      revealedAtChapter: 53,
      name: { it: 'Kuina', en: 'Kuina' },
      summary: {
        it: 'La figlia del maestro di un dojo dell’East Blue, l’unica spadaccina che un bambino testardo non riesce a battere in duemila duelli.',
        en: 'The daughter of an East Blue dojo master, the one fencer a stubborn boy cannot beat in two thousand bouts.',
      },
      visual: { art: 'kuina', tint: 'ice' },
    },
    {
      id: 'johnny',
      kind: 'character',
      revealedAtEpisode: 19,
      revealedAtChapter: 43,
      name: { it: 'Johnny', en: 'Johnny' },
      summary: {
        it: 'Un uomo magro con gli occhiali scuri, che piomba sulla nave della ciurma in cerca dei pirati che hanno sparato al suo socio, e si ferma quando tra loro riconosce un vecchio amico.',
        en: 'A thin man in dark glasses who storms onto the crew’s ship looking for the pirates who shot at his partner, and stops when he recognises an old friend among them.',
      },
      visual: { art: 'johnny', tint: 'blue' },
    },
    {
      id: 'yosaku',
      kind: 'character',
      revealedAtEpisode: 20,
      revealedAtChapter: 43,
      // Johnny asks after him by name at the end of 19; he is seen and introduces himself at 20.
      nameSaidAt: 19,
      name: { it: 'Yosaku', en: 'Yosaku' },
      summary: {
        it: 'Un cacciatore di taglie robusto con la bandana, che crolla sul ponte con i denti che si muovono e le vecchie ferite riaperte.',
        en: 'A burly bounty hunter in a bandana, who collapses on deck with his teeth loose and his old wounds opening again.',
      },
      visual: { art: 'yosaku', tint: 'acid' },
    },
    {
      id: 'baratie-arc',
      kind: 'arc',
      revealedAtEpisode: 20,
      revealedAtChapter: 43,
      name: { it: 'Baratie', en: 'Baratie' },
      summary: {
        it: 'Un ristorante che galleggia in mare aperto, con una testa di pesce per prua, dove la ciurma va a cercare un cuoco.',
        en: 'A restaurant floating on the open sea, a fish’s head for its prow, where the crew goes looking for a cook.',
      },
      visual: { art: 'baratie-arc', tint: 'ivory' },
    },
    {
      id: 'sanji',
      kind: 'character',
      revealedAtEpisode: 20,
      revealedAtChapter: 43,
      name: { it: 'Sanji', en: 'Sanji' },
      // The family he was born into. Records share it, so the scan does not
      // read it as a short name.
      shortNames: {
        add: [
          {
            episode: 763,
            chapter: 812,
            name: { it: 'Vinsmoke', en: 'Vinsmoke' },
          },
        ],
      },
      summary: {
        it: 'Il vice-cuoco di un ristorante galleggiante, con una sigaretta accesa e un sopracciglio a spirale, che non permette a nessuno di sprecare il cibo che cucina.',
        en: 'The sous-chef of a floating restaurant, a cigarette lit and one eyebrow curled, who lets nobody waste the food he cooks.',
      },
      visual: { art: 'sanji', tint: 'blue' },
    },
    {
      id: 'baratie',
      kind: 'place',
      revealedAtEpisode: 20,
      revealedAtChapter: 43,
      name: { it: 'Baratie', en: 'Baratie' },
      summary: {
        it: 'Un ristorante galleggiante a forma di pesce, in mare aperto, dove il vice-cuoco pesta un cliente che ha sprecato il cibo.',
        en: 'A floating restaurant shaped like a fish, in open sea, where the sous-chef beats up a customer who wasted his food.',
      },
      visual: { art: 'baratie', tint: 'cyan' },
    },
    {
      id: 'zeff',
      kind: 'character',
      revealedAtEpisode: 20,
      revealedAtChapter: 46,
      name: { it: 'Zef', en: 'Zeff' },
      summary: {
        it: 'Il proprietario e capocuoco del Baratie, un vecchio con una gamba di legno e un cappello altissimo.',
        en: 'The owner and head chef of the Baratie, an old man with a peg leg and a very tall hat.',
      },
      visual: { art: 'zeff', tint: 'cyan' },
    },
    {
      id: 'gin',
      kind: 'character',
      revealedAtEpisode: 21,
      revealedAtChapter: 47,
      name: { it: 'Gin', en: 'Gin' },
      summary: {
        it: 'Un naufrago che si trascina dentro il Baratie con la pistola in pugno e chiede da mangiare, e poi piange davanti al piatto.',
        en: 'A castaway who drags himself into the Baratie with a pistol drawn and asks for food, then weeps over the plate he is given.',
      },
      visual: { art: 'gin', tint: 'wine' },
    },
    {
      id: 'fullbody',
      kind: 'character',
      revealedAtEpisode: 20,
      revealedAtChapter: 43,
      name: { it: 'Fullbody', en: 'Fullbody' },
      summary: {
        it: 'Un tenente della Marina in completo gessato con un tirapugni di ferro sulla mano, che fa cannoneggiare la nave della ciurma e poi si siede a cena con una donna al Baratie.',
        en: 'A Marine lieutenant in a pinstripe suit with an iron knuckle on his fist, who has his men fire on the crew’s ship and then sits down to a dinner date at the Baratie.',
      },
      visual: { art: 'fullbody', tint: 'azure' },
    },
    {
      id: 'carne',
      kind: 'character',
      revealedAtEpisode: 21,
      revealedAtChapter: 45,
      name: { it: 'Carne', en: 'Carne' },
      summary: {
        it: 'Un cuoco del Baratie con gli occhiali scuri, più prudente del resto della cucina, che sa quanto possa essere pericolosa la ciurma dietro il pirata appena cacciato.',
        en: 'A Baratie cook in dark glasses, more cautious than the rest of the kitchen, who knows how dangerous the crew behind the pirate just thrown out can be.',
      },
      visual: { art: 'carne', tint: 'wine' },
    },
    {
      id: 'patty',
      kind: 'character',
      revealedAtEpisode: 21,
      revealedAtChapter: 45,
      name: { it: 'Paty', en: 'Patty' },
      summary: {
        it: 'Un cuoco del Baratie grosso come un armadio, che accoglie i clienti con motti di servizio imparati a memoria e butta fuori a pugni chi non può pagare.',
        en: 'A Baratie cook built like a wardrobe, who greets the customers with service mottos learned by heart and punches out anyone who cannot pay.',
      },
      visual: { art: 'patty', tint: 'orange' },
    },
    {
      id: 'don-krieg',
      kind: 'character',
      revealedAtEpisode: 22,
      revealedAtChapter: 50,
      name: { it: 'Don Creek', en: 'Don Krieg' },
      summary: {
        it: 'Il capo di una flotta di cinquanta navi, che sale sul Baratie in armatura dorata a chiedere da mangiare.',
        en: 'The head of a fifty-ship fleet, who boards the Baratie in gilded armour to beg for food.',
      },
      visual: { art: 'don-krieg', tint: 'ocher' },
    },
    {
      id: 'pearl',
      kind: 'character',
      revealedAtEpisode: 25,
      revealedAtChapter: 58,
      name: { it: 'Pearl', en: 'Pearl' },
      summary: {
        it: 'Un pirata coperto di piastre di ferro che dice di non aver mai sanguinato, e che al primo graffio prende fuoco per il panico.',
        en: 'A pirate armoured in iron plates who says he has never bled, and who bursts into flame out of panic at the first scratch.',
      },
      visual: { art: 'pearl', tint: 'pink' },
    },
    {
      id: 'dracule-mihawk',
      kind: 'character',
      revealedAtEpisode: 24,
      revealedAtChapter: 50,
      name: { it: 'Drakul Mihawk', en: 'Dracule Mihawk' },
      summary: {
        it: 'Lo spadaccino più forte del mondo, arrivato su una barca a forma di bara con una spada nera larga quanto lui, che taglia un galeone in due per passare il tempo.',
        en: 'The strongest swordsman in the world, arrived in a coffin-shaped boat with a black sword as broad as himself, who cuts a galleon in half to pass the time.',
      },
      visual: { art: 'dracule-mihawk', tint: 'ocher' },
    },
    {
      id: 'arlong-park',
      kind: 'arc',
      revealedAtEpisode: 31,
      revealedAtChapter: 69,
      name: { it: 'Arlong Park', en: 'Arlong Park' },
      summary: {
        it: 'La base cinta di mura del pirata più temuto dell’East Blue, un uomo-pesce, sulla riva di un’isola.',
        en: 'The walled base of the most feared pirate in the East Blue, a fish-man, on the shore of an island.',
      },
      visual: { art: 'arlong-park', tint: 'teal' },
    },
    {
      id: 'arlong',
      kind: 'character',
      revealedAtEpisode: 31,
      revealedAtChapter: 71,
      // Named and seen in chapter 69, but rounded up to 71: his log tells
      // Zoro's questioning, where he calls humans inferior and Nami his
      // cartographer, which episode 31 adapts from chapter 71.
      name: { it: 'Arlong', en: 'Arlong' },
      summary: {
        it: 'Un uomo-pesce squalo, il pirata più temuto dell’East Blue, con un colbacco in testa e un naso seghettato lungo come una lama.',
        en: 'A shark fish-man, the most feared pirate in the East Blue, with a fur cap on his head and a saw-edged nose as long as a blade.',
      },
      visual: { art: 'arlong', tint: 'teal' },
    },
    {
      id: 'cocoyasi-village',
      kind: 'place',
      revealedAtEpisode: 32,
      revealedAtChapter: 71,
      // Episode 32 names it in its title card. In chapter 71 Arlong says the
      // long-nosed human is probably in the village, and Usopp learns the
      // ship landed near it: the wiki's first, chapter 70, shows the village
      // without its name.
      name: { it: 'Coconut Village', en: 'Cocoyasi Village' },
      summary: {
        it: 'Un villaggio dell’East Blue che compra la propria vita da Arlong con un tributo ogni mese, con ai margini il campo di mandarini dove è cresciuta Nami.',
        en: 'An East Blue village that buys its life from Arlong with a tribute every month, with the mandarin grove at its edge where Nami grew up.',
      },
      visual: { art: 'cocoyasi-village', tint: 'orange' },
    },
    {
      id: 'hatchan',
      kind: 'character',
      revealedAtEpisode: 31,
      revealedAtChapter: 74,
      name: { it: 'Octy', en: 'Hatchan' },
      summary: {
        it: 'Un uomo-pesce polpo con sei braccia, vestito a righe, che riporta un capitano della Marina alla sua nave dentro un vaso da polpi.',
        en: 'An octopus fish-man with six arms, dressed in stripes, who takes a Marine captain back to his ship in an octopus pot.',
      },
      visual: { art: 'hatchan', tint: 'pink' },
    },
    {
      id: 'kuroobi',
      kind: 'character',
      revealedAtEpisode: 36,
      revealedAtChapter: 75,
      // Seen from 31 (ch. 69) but first named at 36, when Arlong calls him by
      // name in the flashback; the manga introduces him in a caption in ch. 75.
      name: { it: 'Kuroobi', en: 'Kuroobi' },
      summary: {
        it: 'Un uomo-pesce razza con una veste scura stretta da una cintura nera e i capelli raccolti in una coda, che sospetta Nami di lavorare contro Arlong.',
        en: 'A ray fish-man in a dark robe tied with a black belt, his hair in a ponytail, who suspects Nami of working against Arlong.',
      },
      visual: { art: 'kuroobi', tint: 'violet' },
    },
    {
      id: 'chew',
      kind: 'character',
      revealedAtEpisode: 33,
      revealedAtChapter: 75,
      // Seen from 31 (ch. 69) but first named at 33, when Arlong greets him
      // back with Usopp; the manga names him in a caption in ch. 75.
      name: { it: 'Pciù', en: 'Chew' },
      summary: {
        it: 'Un uomo-pesce dalle labbra carnose, con un gilet a righe e una collana di grani, che intercala le frasi con lo schiocco di un bacio e porta Usop prigioniero ad Arlong Park.',
        en: 'A fish-man with thick lips, a striped vest and a string of beads, who punctuates his words with a kissing sound and brings Usopp to Arlong Park as a prisoner.',
      },
      visual: { art: 'chew', tint: 'blue' },
    },
    {
      id: 'nojiko',
      kind: 'character',
      // Named at 32, when Usopp wakes up in her house: "I'm Nojiko."
      revealedAtEpisode: 32,
      revealedAtChapter: 77,
      name: { it: 'Nojiko', en: 'Nojiko' },
      summary: {
        it: 'Una coltivatrice di mandarini con i capelli azzurri e un tatuaggio sulla spalla, che stende Usop per tenerlo lontano da un uomo-pesce e gli racconta che lei e Nami sono sorelle adottive.',
        en: 'A blue-haired mandarin grower with a tattoo across her shoulder, who knocks Usopp out to keep him from a fish-man and tells him that she and Nami are adopted sisters.',
      },
      visual: { art: 'nojiko', tint: 'azure' },
    },
    {
      id: 'genzo',
      kind: 'character',
      revealedAtEpisode: 32,
      revealedAtChapter: 77,
      // First called Gen-san at 32, when Arlong comes to the village.
      name: { it: 'Genzo', en: 'Genzo' },
      summary: {
        it: 'Il poliziotto del villaggio, con una girandola infilata nel cappello, che Arlong viene a uccidere perché tiene delle armi, e che implora il villaggio di non reagire.',
        en: 'The village sheriff, a pinwheel stuck in his cap, whom Arlong comes to kill for keeping weapons, and who begs the village not to fight back.',
      },
      visual: { art: 'genzo', tint: 'yellow' },
    },
    {
      id: 'bell-mere',
      kind: 'character',
      revealedAtEpisode: 34,
      revealedAtChapter: 78,
      name: { it: 'Bellmer', en: 'Bell-mère' },
      summary: {
        it: 'La donna che ha adottato Nojiko e Nami e le ha cresciute in una casa tra i mandarini di Coconut Village.',
        en: 'The woman who adopted Nojiko and Nami and brought them up in a house among the mandarin trees of Cocoyasi.',
      },
      visual: { art: 'bell-mere', tint: 'orange' },
    },
    {
      id: 'nezumi',
      kind: 'character',
      revealedAtEpisode: 36,
      revealedAtChapter: 84,
      name: { it: 'Nezumi', en: 'Nezumi' },
      summary: {
        it: 'Un capitano della Marina con i baffi da topo, che arriva a Coconut Village per requisire per il governo il denaro che Nami ha nascosto, perché rubato.',
        en: 'A Marine captain with a rat’s whiskers, who comes to Cocoyasi to claim the money Nami has hidden for the government, as stolen goods.',
      },
      visual: { art: 'nezumi', tint: 'sand' },
    },
    {
      id: 'momoo',
      kind: 'character',
      revealedAtEpisode: 38,
      revealedAtChapter: 82,
      name: { it: 'Momu', en: 'Momoo' },
      summary: {
        it: 'Un’enorme bestia marina con la testa di mucca, portata dalla Rotta Maggiore dagli uomini-pesce, che ha raso al suolo un villaggio per loro e scappa appena rivede chi l’ha battuta.',
        en: 'A giant sea beast with a cow’s head, brought from the Grand Line by the fish-men, who flattened a village for them and flees at the sight of the pair who beat him.',
      },
      visual: { art: 'momoo', tint: 'sand' },
    },
    {
      id: 'loguetown-arc',
      kind: 'arc',
      revealedAtEpisode: 45,
      revealedAtChapter: 96,
      name: { it: 'Rogue Town', en: 'Loguetown' },
      summary: {
        it: 'La città dell’inizio e della fine, dove Gold Roger è nato e dove è stato giustiziato, ultima tappa prima della Rotta Maggiore.',
        en: 'The town of the beginning and the end, where Gold Roger was born and where he was executed, and the last stop before the Grand Line.',
      },
      visual: { art: 'loguetown-arc', tint: 'wine' },
    },
    {
      id: 'loguetown',
      kind: 'place',
      revealedAtEpisode: 45,
      revealedAtChapter: 96,
      // Named where the arc opens: in chapter 96 Nami tells the crew the
      // island ahead is Loguetown, and in episode 45 the crew choose it as
      // their stop before the Grand Line. Chapter 1 shows its square without
      // a name.
      name: { it: 'Rogue Town', en: 'Loguetown' },
      summary: {
        it: 'L’ultima città dell’East Blue prima della Rotta Maggiore, dove Gold Roger è nato e dove è stato giustiziato sul patibolo della piazza.',
        en: 'The last town in the East Blue before the Grand Line, where Gold Roger was born and where he was executed on the scaffold in its square.',
      },
      visual: { art: 'loguetown', tint: 'wine' },
    },
    {
      id: 'smoker',
      kind: 'character',
      revealedAtEpisode: 49,
      revealedAtChapter: 97,
      name: { it: 'Smoker', en: 'Smoker' },
      summary: {
        it: 'Un capitano della Marina con due sigari accesi e una giacca piena di ricambi, che non ha mai lasciato scappare un pirata dalla sua città.',
        en: 'A Marine captain with two lit cigars and a jacket full of spares, who has never let a pirate leave his town.',
      },
      visual: { art: 'smoker', tint: 'azure' },
    },
    {
      id: 'tashigi',
      kind: 'character',
      revealedAtEpisode: 49,
      revealedAtChapter: 99,
      name: { it: 'Tashigi', en: 'Tashigi' },
      summary: {
        it: 'Un sergente della Marina con gli occhiali e una katana, che inciampa ovunque e conosce a memoria ogni spada pregiata del mondo.',
        en: 'A Marine sergeant with glasses and a katana, forever tripping over things and able to name every famous blade in the world.',
      },
      visual: { art: 'tashigi', tint: 'ice' },
    },
    {
      id: 'monkey-d-dragon',
      kind: 'character',
      revealedAtEpisode: 314,
      revealedAtChapter: 432,
      name: { it: 'Monkey D. Dragon', en: 'Monkey D. Dragon' },
      summary: {
        it: 'Il rivoluzionario più pericoloso del mondo e il padre di Rufy, un nome che Garp si lascia scappare.',
        en: 'The most dangerous revolutionary in the world and Luffy’s father, a name Garp lets slip.',
      },
      visual: { art: 'monkey-d-dragon', tint: 'green' },
    },
    {
      id: 'lord-of-the-coast',
      kind: 'character',
      revealedAtEpisode: 504,
      // Chapter 1 names it, but a chapter reader would then see it open under
      // the Post-War heading (chapter 581) that shelves it: filed with the
      // chapter episode 504 adapts, which only keeps it covered longer.
      revealedAtChapter: 589,
      name: { it: 'Padrone della scogliera', en: 'Lord of the Coast' },
      // “Padrone” is the Italian word for master.
      shortNames: { drop: ['Padrone'] },
      summary: {
        it: 'Il Re del mare delle acque davanti al Villaggio di Foosha, che dieci anni prima della partenza di Rufy ha inghiottito un bandito con tutta la barca e strappato il braccio sinistro a un capitano pirata.',
        en: 'The Sea King of the waters off Foosha Village, which swallowed a bandit and his boat in one bite and took a pirate captain’s left arm ten years before Luffy sailed.',
      },
      visual: { art: 'lord-of-the-coast', tint: 'teal' },
    },
  ],

  dossiers: {
    'monkey-d-luffy': {
      chronicle: eastBlueChronicles['monkey-d-luffy'],
      relationships: eastBlueRelationships['monkey-d-luffy'],
      role: { it: 'Capitano', en: 'Captain' },
      log: {
        it: 'Un sorriso che non si spegne e nessuna nave: prende il mare da solo su una barchetta. Ha mangiato un frutto del diavolo e da allora è di gomma: i colpi non gli fanno niente. Vuole diventare il Re dei Pirati.',
        en: 'A grin that does not switch off, and no ship: he sets out to sea alone in a small boat. He ate a devil fruit and has been rubber ever since: blows do nothing to him. He means to be King of the Pirates.',
      },
      status: [
        { episode: 1, chapter: 1, value: 'alive' },
        // Episode 5 adapts chapter 9: Nami hands him over tied up and Buggy
        // puts him in a cage (#2168).
        { episode: 5, chapter: 9, value: 'captured' },
        // Episode 6 adapts chapter 12: Zoro carries him off still locked in,
        // and Mohji's lion breaks the cage.
        { episode: 6, chapter: 12, value: 'alive' },
        // Episode 106 adapts chapter 169: the casino’s VIP room is a trap,
        // and he falls into Crocodile’s seastone cage with the crew and
        // Smoker (p. 7) (#2160).
        { episode: 106, chapter: 169, value: 'captured' },
        // Episode 109 adapts chapter 176: Mr. 3 makes a wax key and the cage
        // opens.
        { episode: 109, chapter: 176, value: 'alive' },
        // Episode 346 adapts chapter 452: the General Zombies shut him in a
        // coffin (#2312).
        { episode: 346, chapter: 452, value: 'captured' },
        // Episode 353 adapts chapter 458: Usopp wakes him on the Sunny, where
        // the zombies left him without his shadow.
        { episode: 353, chapter: 458, value: 'alive' },
        // Episode 599 adapts chapter 673: six prisoners in Caesar’s cage. They
        // are tied up from 598/672; the step waits for the story (#2294).
        { episode: 599, chapter: 673, value: 'captured' },
        // Episode 603 adapts chapter 677: the six get out.
        { episode: 603, chapter: 677, value: 'alive' },
        // Episode 811 adapts chapter 846: Big Mom’s army takes him and
        // Nami prisoner outside Sweet City (#1554, #2256).
        { episode: 811, chapter: 846, value: 'captured' },
        // Episode 819 adapts chapter 852: Jinbe burns the book that holds
        // them in the Prisoner Library.
        { episode: 819, chapter: 852, value: 'alive' },
        // Episode 842 adapts chapter 871: Galette binds him, Reiju and Sanji
        // on the roof of the chateau (#1554, #2256).
        { episode: 842, chapter: 871, value: 'captured' },
        // Episode 843 adapts chapter 872: the chateau falls and they get away.
        { episode: 843, chapter: 872, value: 'alive' },
        // Episode 916 adapts chapter 924: beaten, he is locked up in Udon on
        // Kaido's order, with no sentence yet: captured (#1554).
        { episode: 916, chapter: 924, value: 'captured' },
        // Episode 918 already shows him at hard labour in the prisoner mine;
        // chapter 926 shows it from page 10.
        { episode: 918, chapter: 926, value: 'imprisoned' },
        // Episode 949 adapts chapter 949: the prisoners rise and the mine is
        // theirs.
        { episode: 949, chapter: 949, value: 'alive' },
        // Episode 1070 adapts chapter 1043: Kaido's last blow drops him on
        // the roof of the Skull Dome, and Kaido announces to the island that
        // Straw Hat Luffy is dead (p. 8–10).
        { episode: 1070, chapter: 1043, value: 'presumed-dead' },
        // Episode 1071 adapts chapter 1044: his heart beats again and he gets
        // back up, laughing (p. 3).
        { episode: 1071, chapter: 1044, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          factions: ['independent'],
          value: {
            it: 'Capitano di una ciurma che non esiste ancora',
            en: 'Captain of a crew that does not exist yet',
          },
        },
        // Zoro joins him in chapter 6, which episode 3 adapts.
        {
          episode: 3,
          chapter: 6,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        // The alliance is made on Zou: ch 820 / ep 772. He is named one of the
        // new Four Emperors at 1080 (chapter 1053).
        ...allied(
          {
            episode: 772,
            chapter: 820,
            factions: ['straw-hat-pirates'],
            value: STRAW_HATS,
          },
          {
            episode: 1080,
            chapter: 1053,
            factions: ['straw-hat-pirates', 'emperors'],
            value: {
              it: 'Pirati di Cappello di Paglia; Imperatore',
              en: 'Straw Hat Pirates; Emperor',
            },
          },
        ),
        // The bounty news names him senior captain of the Grand Fleet at 1086
        // (chapter 1058). "Capitano supremo" is an unofficial rendering of 大船長.
        {
          episode: 1086,
          chapter: 1058,
          factions: ['straw-hat-pirates', 'emperors', 'straw-hat-grand-fleet'],
          value: {
            it: 'Pirati di Cappello di Paglia; Imperatore; Grande Flotta di Cappello di Paglia, capitano supremo',
            en: 'Straw Hat Pirates; Emperor; Straw Hat Grand Fleet, senior captain',
          },
        },
      ],
      origin: [
        {
          episode: 4,
          chapter: 1,
          place: 'foosha-village',
          value: {
            it: 'Villaggio di Foosha, East Blue',
            en: 'Foosha Village, East Blue',
          },
        },
      ],
      epithet: [
        { episode: 45, value: { it: 'Cappello di Paglia', en: 'Straw Hat' } },
      ],
      devilFruit: [{ episode: 1, chapter: 1, value: ['gum-gum-fruit'] }],
      bounty: [
        { episode: 45, value: 30_000_000 },
        { episode: 128, value: 100_000_000 },
        { episode: 320, value: 300_000_000 },
        { episode: 521, value: 400_000_000 },
        { episode: 746, value: 500_000_000 },
        { episode: 879, value: 1_500_000_000 },
        { episode: 1080, value: 3_000_000_000 },
      ],
    },
    'koby': {
      chronicle: eastBlueChronicles.koby,
      relationships: eastBlueRelationships.koby,
      role: [
        { episode: 1, chapter: 2, value: { it: 'Mozzo', en: 'Cabin boy' } },
        // The Marines take him in on the last pages of chapter 7 (episode 3), as
        // his affiliation says. The role names no rank, so promotions leave it.
        { episode: 3, chapter: 7, value: MARINE_ROLE },
      ],
      log: {
        it: 'Lucida il ponte di Alvida, che lo picchia quando una risposta non le piace. Sogna di scappare e non ne trova il coraggio. Poi un ragazzo di gomma esce da una botte e gli chiede che cosa vorrebbe fare davvero: lui risponde che vorrebbe entrare nella Marina.',
        en: 'He scrubs Alvida’s deck, beaten whenever an answer displeases her. He dreams of escaping and cannot find the courage. Then a rubber boy climbs out of a barrel and asks what he actually wants: he says he wants to join the Marines.',
      },
      status: [
        { episode: 1, value: 'alive' },
        // Episode 1088 adapts chapter 1059: the papers report him taken by
        // the Blackbeard Pirates, who hold him on Hachinosu.
        { episode: 1088, chapter: 1059, value: 'captured' },
        // Episode 1122 adapts chapter 1088: he leaves Hachinosu on Garp's
        // ship with Grus and Helmeppo.
        { episode: 1122, chapter: 1088, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['alvida-pirates'],
          value: {
            it: 'Pirati di Alvida, mozzo suo malgrado',
            en: 'Alvida Pirates, unwilling cabin boy',
          },
        },
        // The Marines take him in on the last pages of chapter 7, after Luffy
        // and Zoro leave Shells Town: "After the pirates leave, Koby asks to
        // join the Marines, and is allowed in." The pin holds chapters 5 and
        // 6 below episode 3, whose other Shells Town facts close there too.
        {
          episode: 3,
          chapter: 7,
          factions: ['marines'],
          value: { it: 'Marina, recluta', en: 'Marines, recruit' },
        },
        {
          episode: 314,
          chapter: 432,
          factions: ['marines'],
          value: {
            it: 'Marina, sergente maggiore',
            en: 'Marines, sergeant major',
          },
        },
        {
          episode: 879,
          chapter: 903,
          factions: ['marines'],
          value: { it: 'Marina, capitano', en: 'Marines, captain' },
        },
        {
          episode: 1113,
          chapter: 1080,
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, capitano, membro dello SWORD',
            en: 'Marines, captain, member of SWORD',
          },
        },
      ],
      origin: [{ episode: 1, value: EAST_BLUE }],
      epithet: [
        {
          episode: 1090,
          value: { it: 'Eroe di Rocky Port', en: 'Hero of Rocky Port' },
        },
      ],
      bounty: [{ episode: 1113, value: 500_000_000 }],
    },
    'alvida': {
      chronicle: eastBlueChronicles.alvida,
      relationships: eastBlueRelationships.alvida,
      role: {
        it: 'Capitano dei Pirati di Alvida',
        en: 'Captain of the Alvida Pirates',
      },
      log: {
        it: 'Governa la sua nave con una mazza chiodata e una domanda sola, ripetuta finché qualcuno non risponde che la più bella di tutti i mari è lei. Terrorizza queste acque. Un ragazzo di gomma incassa un colpo della sua mazza senza farsi niente, e la stende con un pugno.',
        en: 'She runs her ship with a spiked club and a single question, repeated until somebody answers that the most beautiful woman on any sea is her. She terrorises these waters. A rubber boy takes a blow from her club unhurt, and knocks her out with one punch.',
      },
      status: [{ episode: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 1,
          chapter: 2,
          factions: ['alvida-pirates'],
          value: {
            it: 'Pirati di Alvida, capitano',
            en: 'Alvida Pirates, captain',
          },
        },
        {
          // Episode 47 has her with Buggy; the manga says who she is in 98.
          episode: 47,
          chapter: 98,
          factions: ['buggy-pirates'],
          value: {
            it: 'Alleata con i Pirati di Bagy',
            en: 'Allied with the Buggy Pirates',
          },
        },
        ...BUGGY_CREW_LATER,
      ],
      epithet: [
        { episode: 1, value: { it: 'Mazza di Ferro', en: 'Iron Mace' } },
      ],
      devilFruit: [{ episode: 52, chapter: 98, value: ['slip-slip-fruit'] }],
    },
    'gold-roger': {
      chronicle: eastBlueChronicles['gold-roger'],
      relationships: eastBlueRelationships['gold-roger'],
      role: { it: 'Re dei Pirati', en: 'King of the Pirates' },
      log: {
        it: 'Ha percorso tutti i mari e preso tutto quello che c’era da prendere, e viene giustiziato in piazza davanti a una folla enorme. Sul patibolo gli chiedono dove sia il suo tesoro, e lui sorride: è là fuori, e se lo prenda chi lo vuole. Quel giorno migliaia di uomini prendono il mare, e comincia la grande epoca dei pirati.',
        en: 'He sailed every sea and took everything there was to take, and he is executed in a public square before an enormous crowd. On the scaffold they ask where his treasure is and he smiles: it is out there, and whoever wants it may have it. Thousands put to sea that day, and the great age of pirates begins.',
      },
      status: [{ episode: 1, chapter: 1, value: 'deceased' }],
      affiliation: [
        {
          episode: 1,
          chapter: 1,
          value: {
            it: 'Capitano pirata; Re dei Pirati',
            en: 'Pirate captain; King of the Pirates',
          },
        },
        // His crew has its name from the record of its first mate, Rayleigh.
        {
          episode: 398,
          chapter: 504,
          factions: ['roger-pirates'],
          value: {
            it: 'Pirati di Roger, capitano; Re dei Pirati',
            en: 'Roger Pirates, captain; King of the Pirates',
          },
        },
      ],
      origin: [
        // Held to 99, where the table already opens episode 49.
        {
          episode: 49,
          chapter: 99,
          place: 'loguetown',
          value: { it: 'Rogue Town, East Blue', en: 'Loguetown, East Blue' },
        },
      ],
      epithet: [
        {
          episode: 1,
          value: { it: 'Re dei Pirati', en: 'King of the Pirates' },
        },
      ],
      bounty: [{ episode: 958, value: 5_564_800_000 }],
    },
    'roronoa-zoro': {
      chronicle: eastBlueChronicles['roronoa-zoro'],
      relationships: eastBlueRelationships['roronoa-zoro'],
      role: [
        {
          episode: 2,
          chapter: 3,
          value: {
            it: 'Spadaccino, cacciatore di pirati',
            en: 'Swordsman, pirate hunter',
          },
        },
        // He tells Luffy he will join him in chapter 6, adapted in episode 3:
        // no longer a pirate hunter.
        {
          episode: 3,
          chapter: 6,
          value: { it: 'Spadaccino', en: 'Swordsman' },
        },
      ],
      log: {
        it: 'In città la gente trasale a sentire il suo nome. È legato a un palo nel cortile della base: ha fermato il lupo di Hermeppo che aggrediva una bambina, e Hermeppo lo ha fatto legare promettendogli di lasciarlo andare se resiste un mese. Quando uno sconosciuto con un cappello di paglia gli chiede di entrare nella sua ciurma, rifiuta: non diventerà un pirata, perché ha qualcosa di suo da fare.',
        en: 'People in the town flinch at his name. He is tied to a post in the yard of the base: he stopped Helmeppo’s wolf from attacking a little girl, and Helmeppo had him tied up with a promise to let him go if he lasted a month. When a stranger in a straw hat asks him to join his crew, he refuses: he will not become a pirate, because he has something of his own to do.',
      },
      status: [
        // Tied to a post in the base yard for a month on Helmeppo’s terms,
        // serving a sentence like the other prisoners first seen held (Jinbe,
        // Hyogoro, Loki) (#2160).
        { episode: 2, chapter: 3, value: 'imprisoned' },
        // Chapter 6 and episode 3: Luffy brings back his swords and he gets
        // off the post.
        { episode: 3, chapter: 6, value: 'alive' },
        // Episode 74 adapts chapter 121, where Mr. 5 tells Luffy he has caught
        // him and Nami and they sit in Mr. 3’s wax on the candle stand (#2144).
        { episode: 74, chapter: 121, value: 'captured' },
        // Episode 76 adapts chapter 126, where the burning wax frees him.
        { episode: 76, chapter: 126, value: 'alive' },
        // Episode 106 adapts chapter 169: the casino’s VIP room is a trap,
        // and he falls into Crocodile’s seastone cage with the crew and
        // Smoker (p. 7) (#2160).
        { episode: 106, chapter: 169, value: 'captured' },
        // Episode 109 adapts chapter 176: Mr. 3 makes a wax key and the cage
        // opens.
        { episode: 109, chapter: 176, value: 'alive' },
        // Episode 347 adapts chapter 453: the giant zombie tells Franky and
        // Robin that he is captured. He is gone from the group before
        // that; the step waits for the story (#2312).
        { episode: 347, chapter: 453, value: 'captured' },
        // Episode 353 adapts chapter 458: Usopp wakes him on the Sunny, where
        // the zombies left him without his shadow.
        { episode: 353, chapter: 458, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 3,
          value: {
            it: 'Cacciatore di pirati per conto suo',
            en: 'Pirate hunter on his own account',
          },
        },
        {
          episode: 3,
          chapter: 6,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        // The alliance is made on Zou: ch 820 / ep 772 (#2008).
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        }),
      ],
      origin: [{ episode: 2, value: { it: 'East Blue', en: 'East Blue' } }],
      epithet: [
        {
          episode: 2,
          value: { it: 'Cacciatore di pirati', en: 'Pirate Hunter' },
        },
      ],
      bounty: [
        { episode: 128, value: 60_000_000 },
        { episode: 320, value: 120_000_000 },
        { episode: 746, value: 320_000_000 },
        { episode: 1086, value: 1_111_000_000 },
      ],
    },
    'helmeppo': {
      chronicle: eastBlueChronicles.helmeppo,
      relationships: eastBlueRelationships.helmeppo,
      role: [
        {
          episode: 2,
          chapter: 3,
          value: {
            it: 'Figlio del capitano della base',
            en: 'The base captain’s son',
          },
        },
        // A chore boy beside Koby from the cover of chapter 83, adapted in
        // episode 68, as his affiliation says.
        { episode: 68, chapter: 83, value: MARINE_ROLE },
      ],
      log: {
        it: 'Non ha alcun grado e nessuno glielo chiede: basta il nome di suo padre perché i marinai della base chiudano gli occhi su tutto. Ha promesso a un prigioniero legato nel cortile di liberarlo dopo un mese di digiuno, e si diverte a raccontare in giro che non ha nessuna intenzione di mantenere la parola. Chi lo contraddice viene minacciato di arresto o di morte, in nome di suo padre.',
        en: 'He holds no rank and nobody asks him to: his father’s name is enough for the Marines of the base to look the other way. He promised the prisoner tied up in the yard his freedom after a month without food, and enjoys telling people he has no intention of keeping his word. Anyone who argues is threatened with arrest or death, in his father’s name.',
      },
      status: [{ episode: 2, chapter: 3, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          chapter: 4,
          value: {
            it: 'Figlio del capitano Morgan',
            en: 'Captain Morgan’s son',
          },
        },
        // Episode 3 does not show it. He is a chore boy beside Koby from the
        // cover story of chapter 83, adapted in episode 68.
        {
          episode: 68,
          chapter: 83,
          factions: ['marines'],
          value: { it: 'Marina, tuttofare', en: 'Marines, chore boy' },
        },
        // Chief petty officer (gunsō) in his infobox (chapter 432 p. 13,
        // episode 314), one rank below Koby's sergeant major.
        {
          episode: 314,
          chapter: 432,
          factions: ['marines'],
          value: { it: 'Marina, sergente', en: 'Marines, sergeant' },
        },
        {
          episode: 879,
          chapter: 903,
          factions: ['marines'],
          value: {
            it: 'Marina, capitano di corvetta',
            en: 'Marines, lieutenant commander',
          },
        },
        // Chapter 1061 calls him a member of SWORD; episode 1090 does not, and
        // the anime waits for the landing on Hachinosu, episode 1114.
        {
          episode: 1090,
          chapter: 1061,
          source: 'chapter',
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, capitano di corvetta, membro dello SWORD',
            en: 'Marines, lieutenant commander, member of SWORD',
          },
        },
        {
          episode: 1114,
          chapter: 1080,
          source: 'episode',
          factions: ['marines', 'sword'],
          value: {
            it: 'Marina, capitano di corvetta, membro dello SWORD',
            en: 'Marines, lieutenant commander, member of SWORD',
          },
        },
      ],
      origin: [
        {
          episode: 2,
          chapter: 3,
          place: 'shells-town',
          value: { it: 'Sheltz Town, East Blue', en: 'Shells Town, East Blue' },
        },
      ],
    },
    'morgan': {
      chronicle: eastBlueChronicles.morgan,
      relationships: eastBlueRelationships.morgan,
      role: [
        {
          episode: 2,
          chapter: 4,
          value: {
            it: 'Capitano della base di Sheltz Town',
            en: 'Captain of the Shells Town base',
          },
        },
        // Arrested by his own men and dismissed in chapter 7 (episode 3), the
        // pair of his status.
        {
          episode: 3,
          chapter: 7,
          value: {
            it: 'Ex capitano della base di Sheltz Town',
            en: 'Former captain of the Shells Town base',
          },
        },
      ],
      log: {
        it: 'Ha fatto scolpire una statua di sé stesso e costringe i suoi uomini a issarla sul tetto della base, perché il grado e la gloria per lui sono la stessa cosa. Chi discute un suo ordine viene giustiziato, e chi lo esegue male anche. La città lo mantiene con tributi che non ha mai chiesto a nessuno il permesso di riscuotere.',
        en: 'He has had a statue of himself carved and makes his men haul it onto the roof of the base, because rank and glory are the same thing to him. Anyone who questions an order is executed, and so is anyone who carries it out badly. The town keeps him fed with tribute he never asked anyone’s permission to collect.',
      },
      status: [
        { episode: 2, value: 'alive' },
        // Episode 3 adapts chapter 7: once Zoro cuts him down, his own men
        // cheer, arrest him and hold him in the base he commanded.
        { episode: 3, chapter: 7, value: 'imprisoned' },
        // Episode 68 adapts the Koby-Meppo cover story: on the way to his
        // court-martial Morgan slashes Garp, takes Helmeppo hostage and
        // sails off in a lifeboat, the cover of chapter 96.
        { episode: 68, chapter: 96, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 2,
          chapter: 4,
          factions: ['marines'],
          value: {
            it: 'Marina, capitano della base di Sheltz Town',
            en: 'Marines, captain of the Shells Town base',
          },
        },
        {
          episode: 3,
          chapter: 7,
          value: {
            it: 'Radiato dalla Marina, in arresto',
            en: 'Dismissed from the Marines, under arrest',
          },
        },
      ],
      epithet: [{ episode: 2, value: { it: 'Mano d’Ascia', en: 'Axe-Hand' } }],
    },
    'rika': {
      chronicle: eastBlueChronicles.rika,
      relationships: eastBlueRelationships.rika,
      role: { it: 'Bambina di Sheltz Town', en: 'Shells Town girl' },
      log: {
        it: 'È la bambina che Zoro ha salvato quando il lupo di Hermeppo l’ha aggredita, ed è per questo che lui è finito legato nel cortile. Gli prepara delle polpette di riso, con lo zucchero al posto del sale, e gliele porta. Esulta ad alta voce quando uno sconosciuto con un cappello di paglia prende a pugni l’uomo che le ha calpestate.',
        en: 'She is the girl Zoro saved when Helmeppo’s wolf went for her, which is how he ended up tied in the yard. She makes him rice balls, with sugar instead of salt, and brings them to him. She cheers out loud when a stranger in a straw hat punches the man who trampled them.',
      },
      status: [{ episode: 2, value: 'alive' }],
      affiliation: [
        {
          episode: 2,
          value: { it: 'Abitante di Sheltz Town', en: 'Shells Town resident' },
        },
      ],
      origin: [
        {
          episode: 2,
          chapter: 4,
          place: 'shells-town',
          value: { it: 'Sheltz Town, East Blue', en: 'Shells Town, East Blue' },
        },
      ],
    },
    'shanks': {
      chronicle: eastBlueChronicles.shanks,
      relationships: eastBlueRelationships.shanks,
      role: { it: 'Capitano pirata', en: 'Pirate captain' },
      log: {
        it: 'Beve, ride e lascia che un bandito gli rompa una bottiglia in testa senza reagire, perché una rissa non vale la pena. Poi lo stesso bandito se la prende con il bambino della taverna, e la sua ciurma mette fuori combattimento la banda. Riparte con un braccio in meno, perso per salvare Rufy da un mostro marino, e senza il cappello, lasciato a Rufy insieme a una promessa.',
        en: 'He drinks, he laughs, and he lets a bandit break a bottle over his head without lifting a finger, because a brawl is not worth it. Then the same bandit lays hands on the boy from the tavern, and his crew puts the gang down. He sails on one arm lighter, lost saving Luffy from a sea monster, and without his hat, left with Luffy along with a promise.',
      },
      status: [{ episode: 4, chapter: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 1,
          factions: ['red-hair-pirates'],
          value: {
            it: 'Pirati del Rosso, capitano',
            en: 'Red Hair Pirates, captain',
          },
        },
        // Garp tells the crew he is one of the Four Emperors at 314
        // (chapter 432).
        {
          episode: 314,
          chapter: 432,
          factions: ['red-hair-pirates', 'emperors'],
          value: {
            it: 'Pirati del Rosso, capitano; Imperatore',
            en: 'Red Hair Pirates, captain; Emperor',
          },
        },
        // Rayleigh tells of his apprenticeship in chapter 506, episode 400 (#2017).
        {
          episode: 400,
          chapter: 506,
          factions: ['red-hair-pirates', 'emperors'],
          formerFactions: ['roger-pirates'],
          value: {
            it: 'Pirati del Rosso, capitano; Imperatore; un tempo apprendista dei Pirati di Roger',
            en: 'Red Hair Pirates, captain; Emperor; once an apprentice of the Roger Pirates',
          },
        },
        // The flashback has him in the crew until Roger disbands it (#2017).
        {
          episode: 964,
          chapter: 964,
          factions: ['red-hair-pirates', 'emperors', 'roger-pirates'],
          value: {
            it: 'Pirati del Rosso, capitano; Imperatore; un tempo apprendista dei Pirati di Roger',
            en: 'Red Hair Pirates, captain; Emperor; once an apprentice of the Roger Pirates',
          },
        },
        {
          episode: 969,
          chapter: 968,
          factions: ['red-hair-pirates', 'emperors'],
          value: {
            it: 'Pirati del Rosso, capitano; Imperatore; un tempo apprendista dei Pirati di Roger',
            en: 'Red Hair Pirates, captain; Emperor; once an apprentice of the Roger Pirates',
          },
        },
        // Shamrock names him as his twin. Chapter 1138 has the family's name.
        {
          episode: 1168,
          chapter: 1138,
          factions: ['red-hair-pirates', 'emperors', 'figarland-family'],
          value: {
            it: 'Pirati del Rosso, capitano; Imperatore; nato nella famiglia Figarland; un tempo apprendista dei Pirati di Roger',
            en: 'Red Hair Pirates, captain; Emperor; born into the Figarland family; once an apprentice of the Roger Pirates',
          },
        },
        // A rank below the Knights of God, which he leaves before he is one.
        {
          episode: 1180,
          chapter: 1167,
          source: 'chapter',
          factions: ['red-hair-pirates', 'emperors', 'figarland-family'],
          value: {
            it: 'Pirati del Rosso, capitano; Imperatore; nato nella famiglia Figarland; un tempo apprendista dei Pirati di Roger, poi Devota Lama Divina',
            en: 'Red Hair Pirates, captain; Emperor; born into the Figarland family; once an apprentice of the Roger Pirates, then a Devoted Blade of God',
          },
        },
      ],
      epithet: [{ episode: 4, value: { it: 'Il Rosso', en: 'Red-Haired' } }],
      bounty: [{ episode: 958, value: 4_048_900_000 }],
    },
    'makino': {
      relationships: eastBlueRelationships.makino,
      role: { it: 'Proprietaria del Partys Bar', en: 'Owner of Partys Bar' },
      log: {
        it: 'Per un anno intero una ciurma di pirati ha bevuto nel suo locale senza che lei alzasse mai la voce. Asciuga il bancone, ride alle battute e non giudica nessuno, nemmeno il bambino che urla di voler diventare un pirata. Quando i banditi di montagna se la prendono con lui, corre a chiamare il sindaco.',
        en: 'For a whole year a pirate crew has drunk in her bar without her once raising her voice. She wipes the counter, laughs at the jokes and judges nobody, not even the boy who shouts that he will be a pirate. When the mountain bandits lay hands on him, she runs to fetch the mayor.',
      },
      status: [{ episode: 4, chapter: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 1,
          value: { it: 'Partys Bar, proprietaria', en: 'Partys Bar, owner' },
        },
      ],
      origin: [
        {
          episode: 4,
          chapter: 1,
          place: 'foosha-village',
          value: {
            it: 'Villaggio di Foosha, East Blue',
            en: 'Foosha Village, East Blue',
          },
        },
      ],
    },
    'benn-beckman': {
      chronicle: eastBlueChronicles['benn-beckman'],
      relationships: eastBlueRelationships['benn-beckman'],
      role: {
        it: 'Primo ufficiale dei Pirati del Rosso',
        en: 'First mate of the Red Hair Pirates',
      },
      log: {
        it: 'Sta in disparte con la sigaretta accesa mentre gli altri bevono, e parla solo quando c’è qualcosa da dire. Quando i banditi di montagna attaccano, dice che ci pensa lui e li stende da solo, usando il fucile come una mazza. Il suo capitano lo ascolta più di chiunque altro.',
        en: 'He stands apart with a cigarette while the others drink, and speaks only when there is something to say. When the mountain bandits attack, he says he will handle it and puts them down alone, using his rifle as a club. His captain listens to him more than to anyone else.',
      },
      status: [{ episode: 4, chapter: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 1,
          factions: ['red-hair-pirates'],
          value: {
            it: 'Pirati del Rosso, primo ufficiale',
            en: 'Red Hair Pirates, first mate',
          },
        },
      ],
    },
    'lucky-roux': {
      relationships: eastBlueRelationships['lucky-roux'],
      role: {
        it: 'Membro dei Pirati del Rosso',
        en: 'Red Hair Pirates crewman',
      },
      log: {
        it: 'Ride più forte di tutti, mangia più di tutti e sembra il meno pericoloso della tavolata. Quando però un bandito di montagna punta una pistola in faccia al suo capitano, è lui a muoversi per primo, con il cosciotto ancora in una mano. Gli arriva accanto senza farsi notare e spara.',
        en: 'He laughs loudest, eats most and looks the least dangerous man at the table. But when a mountain bandit puts a pistol in his captain’s face, he is the one who moves first, the joint of meat still in one hand. He comes up on the man unnoticed, and shoots.',
      },
      status: [{ episode: 4, chapter: 1, value: 'alive' }],
      affiliation: [
        {
          episode: 4,
          chapter: 1,
          factions: ['red-hair-pirates'],
          value: { it: 'Pirati del Rosso', en: 'Red Hair Pirates' },
        },
      ],
    },
    'yasopp': {
      chronicle: eastBlueChronicles.yasopp,
      relationships: eastBlueRelationships.yasopp,
      role: { it: 'Tiratore scelto', en: 'Sniper' },
      log: {
        it: 'Ha lasciato il villaggio e un figlio piccolo per salire su una nave pirata, e parla di quel bambino a Rufy finché Rufy non si annoia. Con la pistola non sbaglia: si vanta di poter staccare con un colpo le antenne a una formica senza toccarne il resto. Alla taverna beve con gli altri.',
        en: 'He left a village and a small son to board a pirate ship, and he talks to Luffy about that boy until Luffy is bored of it. With a pistol he does not miss: he boasts he can shoot the antennae off an ant without touching the rest of it. At the tavern he drinks with the others.',
      },
      status: [{ episode: 9, value: 'alive' }],
      affiliation: [
        {
          episode: 9,
          chapter: 25,
          factions: ['red-hair-pirates'],
          value: {
            it: 'Pirati del Rosso, tiratore scelto',
            en: 'Red Hair Pirates, sniper',
          },
        },
      ],
      // The village is named at 9, when the crew sets course for it; the
      // flashback at 4 says only that he left a son behind.
      origin: [
        {
          episode: 9,
          chapter: 25,
          place: 'syrup-village',
          value: SYRUP_VILLAGE,
        },
      ],
    },
    'higuma': {
      chronicle: eastBlueChronicles.higuma,
      relationships: eastBlueRelationships.higuma,
      role: { it: 'Capo dei banditi di montagna', en: 'Mountain bandit boss' },
      log: {
        it: 'Entra in paese con i suoi uomini in cerca di alcol, e si vanta della taglia che ha sulla testa. Ha ucciso più di cinquanta persone e lo dice come un altro direbbe il proprio mestiere. Alla taverna trova un capitano pirata che non reagisce, e si convince di avere davanti dei codardi.',
        en: 'He comes into the village with his men looking for drink, and boasts of the bounty on his head. He has killed more than fifty people and says so the way another man names his trade. In the tavern he finds a pirate captain who will not fight back, and decides he is looking at cowards.',
      },
      status: [{ episode: 4, chapter: 1, value: 'deceased' }],
      affiliation: [
        {
          episode: 4,
          chapter: 1,
          value: {
            it: 'Banditi di montagna, capo',
            en: 'Mountain bandits, boss',
          },
        },
      ],
      bounty: [{ episode: 4, value: 8_000_000 }],
    },
    'buggy': {
      chronicle: eastBlueChronicles.buggy,
      relationships: eastBlueRelationships.buggy,
      role: {
        it: 'Capitano dei Pirati di Bagy',
        en: 'Captain of the Buggy Pirates',
      },
      log: {
        it: 'La sua ciurma tiene il Villaggio di Orange, e gli abitanti si sono chiusi in un rifugio fuori dalle case. Odia ogni parola che assomigli a «naso», e la sua ciurma ha imparato a non pronunciarla. Usa volentieri il cannone: si dice che una volta abbia raso al suolo un’intera città perché un bambino aveva riso del suo naso. Una ladra ha rubato alla ciurma la mappa della Rotta Maggiore. Quando lei si presenta con un ragazzo dal cappello di paglia legato con una corda, dice di aver litigato con il suo capo e gli restituisce la mappa, lui la prende nella ciurma e chiude il ragazzo in una gabbia.',
        en: 'His crew holds Orange Town, and its people are hiding in a shelter away from their houses. He hates any word that sounds like “nose”, and his crew has learned not to say it. He is quick with his cannon: they say he once levelled a whole town because a boy laughed at his nose. A thief has stolen his crew’s map of the Grand Line. When she walks in with a boy in a straw hat tied up in rope, says she quarrelled with her boss and hands the map back, he takes her into the crew and locks the boy in a cage.',
      },
      status: [
        { episode: 5, chapter: 9, value: 'alive' },
        // Episode 422 adapts chapter 525: his crew say he has been taken to
        // Impel Down.
        { episode: 422, chapter: 525, value: 'imprisoned' },
        // Episode 451 adapts chapter 548: the escapees sail out through the
        // Gates of Justice.
        { episode: 451, chapter: 548, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 5,
          chapter: 9,
          factions: ['buggy-pirates'],
          value: {
            it: 'Pirati di Bagy, capitano',
            en: 'Buggy Pirates, captain',
          },
        },
        // As Shanks: told by Rayleigh, in chapter 506 and episode 400 (#2017).
        {
          episode: 400,
          chapter: 506,
          factions: ['buggy-pirates'],
          formerFactions: ['roger-pirates'],
          value: {
            it: 'Pirati di Bagy, capitano; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; once an apprentice of the Roger Pirates',
          },
        },
        // Named in Brannew's roll of the Warlords at 629 (chapter 700).
        {
          episode: 629,
          chapter: 700,
          factions: ['buggy-pirates', 'warlords'],
          value: {
            it: 'Pirati di Bagy, capitano; Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Seven Warlords; once an apprentice of the Roger Pirates',
          },
        },
        // The feast of his company, in chapter 803 (p. 10-11) and episode 752.
        {
          episode: 752,
          chapter: 803,
          factions: ['buggy-pirates', 'warlords', 'buggys-delivery'],
          value: {
            it: 'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Buggy’s Delivery, chairman; Seven Warlords; once an apprentice of the Roger Pirates',
          },
        },
        // The Warlord system is abolished at 957 (chapter 956).
        {
          episode: 957,
          chapter: 956,
          factions: ['buggy-pirates', 'buggys-delivery'],
          value: {
            it: 'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; ex membro della Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
          },
        },
        // As Shanks: in Roger’s crew until it is disbanded (#2017).
        {
          episode: 964,
          chapter: 964,
          factions: ['buggy-pirates', 'buggys-delivery', 'roger-pirates'],
          value: {
            it: 'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; ex membro della Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
          },
        },
        {
          episode: 969,
          chapter: 968,
          factions: ['buggy-pirates', 'buggys-delivery'],
          value: {
            it: 'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; ex membro della Flotta dei Sette; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Buggy’s Delivery, chairman; former Warlord; once an apprentice of the Roger Pirates',
          },
        },
        // Named one of the new Four Emperors at 1080 (chapter 1053), and put
        // at the head of Cross Guild by Kid's poster at 1083 (chapter 1056).
        {
          episode: 1080,
          chapter: 1053,
          factions: ['buggy-pirates', 'buggys-delivery', 'emperors'],
          value: {
            it: 'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; Imperatore; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Buggy’s Delivery, chairman; Emperor; once an apprentice of the Roger Pirates',
          },
        },
        {
          episode: 1083,
          chapter: 1056,
          factions: [
            'cross-guild',
            'buggy-pirates',
            'buggys-delivery',
            'emperors',
          ],
          value: {
            it: 'Pirati di Bagy, capitano; Bagy’s Delivery, presidente; Cross Guild; Imperatore; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Buggy’s Delivery, chairman; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
          },
        },
        // The Guild takes his company for his debts, in chapter 1058 and
        // episode 1086.
        {
          episode: 1086,
          chapter: 1058,
          factions: ['cross-guild', 'buggy-pirates', 'emperors'],
          value: {
            it: 'Pirati di Bagy, capitano; Cross Guild; Imperatore; un tempo apprendista dei Pirati di Roger',
            en: 'Buggy Pirates, captain; Cross Guild; Emperor; once an apprentice of the Roger Pirates',
          },
        },
      ],
      epithet: [{ episode: 5, value: { it: 'Il Clown', en: 'the Clown' } }],
      // His power shows at chapter 9, but the fruit is named only once Zoro
      // has cut him apart, at chapter 11 (episode 5).
      devilFruit: [{ episode: 5, chapter: 11, value: ['chop-chop-fruit'] }],
      bounty: [
        { episode: 45, value: 15_000_000 },
        { episode: 1086, value: 3_189_000_000 },
      ],
    },
    'nami': {
      chronicle: eastBlueChronicles.nami,
      relationships: eastBlueRelationships.nami,
      role: { it: 'Navigatrice e ladra', en: 'Navigator and thief' },
      log: {
        it: 'È una navigatrice, e ha rubato a Bagy una mappa della Rotta Maggiore. Propone a Rufy di lavorare con lei, e cambia idea quando lui le dice di essere un pirata.',
        en: 'She is a navigator, and she stole a map of the Grand Line from Buggy. She offers to work with Luffy, and changes her mind when he tells her he is a pirate.',
      },
      status: [
        { episode: 5, chapter: 9, value: 'alive' },
        // Episode 74 adapts chapter 121, where Mr. 5 tells Luffy he has caught
        // her and Zoro and they sit in Mr. 3’s wax on the candle stand (#2144).
        { episode: 74, chapter: 121, value: 'captured' },
        // Episode 76 adapts chapter 126, where the burning wax frees her.
        { episode: 76, chapter: 126, value: 'alive' },
        // Episode 106 adapts chapter 169: the casino’s VIP room is a trap,
        // and she falls into Crocodile’s seastone cage with the crew and
        // Smoker (p. 7) (#2160).
        { episode: 106, chapter: 169, value: 'captured' },
        // Episode 109 adapts chapter 176: Mr. 3 makes a wax key and the cage
        // opens.
        { episode: 109, chapter: 176, value: 'alive' },
        // Episode 344 adapts chapter 451: struck down in the doctor’s house,
        // she lies in a coffin the zombies carry off (#2312).
        { episode: 344, chapter: 451, value: 'captured' },
        // Episode 345 adapts chapter 451: the squirrels drop the coffin.
        { episode: 345, chapter: 451, value: 'alive' },
        // Episode 351 adapts chapter 457: Absalom carries her off as she runs
        // from the freezer (#2294).
        { episode: 351, chapter: 457, value: 'captured' },
        // Episode 359 adapts chapter 464: Sanji has her back from 358/463, and
        // beats Absalom off here. She is still unconscious, but nobody’s
        // prisoner.
        { episode: 359, chapter: 464, value: 'alive' },
        // Episode 364 adapts chapter 469: Absalom, unseen, takes her again.
        { episode: 364, chapter: 469, value: 'captured' },
        // Episode 366 adapts chapter 471: she wakes at the altar and knocks
        // him out.
        { episode: 366, chapter: 471, value: 'alive' },
        // Episode 580 adapts chapter 656: men in hazmat suits gas the crew on
        // the Sunny and carry off four of them (#2294).
        { episode: 580, chapter: 656, value: 'captured' },
        // Episode 582 adapts chapter 657: Franky blasts a way out of the cell.
        { episode: 582, chapter: 657, value: 'alive' },
        // Episode 592 adapts chapter 666: Rock and Scotch take her, in
        // Franky’s body (#2294).
        { episode: 592, chapter: 666, value: 'captured' },
        // Episode 593 adapts chapter 667: Law cuts Scotch down.
        { episode: 593, chapter: 667, value: 'alive' },
        // Episode 811 adapts chapter 846: Big Mom’s army takes her and
        // Luffy prisoner outside Sweet City (#1554, #2256).
        { episode: 811, chapter: 846, value: 'captured' },
        // Episode 819 adapts chapter 852: Jinbe burns the book that holds
        // them in the Prisoner Library.
        { episode: 819, chapter: 852, value: 'alive' },
        // Episode 993 adapts chapter 985: Big Mom’s homies seize her and Carrot
        // in Kaido’s castle (#1554, #2256).
        { episode: 993, chapter: 985, value: 'captured' },
        // Episode 996 adapts chapter 987: they break free with lightning and
        // electro.
        { episode: 996, chapter: 987, value: 'alive' },
        // Episode 1177 adapts chapter 1147, where Gunko brings her to Sommers
        // bound in arrows (#1554). Only the manga has freed her yet (ch. 1173).
        { episode: 1177, chapter: 1147, value: 'captured' },
      ],
      affiliation: [
        {
          episode: 5,
          chapter: 9,
          value: { it: 'Ladra per conto suo', en: 'Thief on her own account' },
        },
        // Arlong tells Zoro that she draws his maps, in chapter 71 and episode 31.
        {
          episode: 31,
          chapter: 71,
          factions: ['arlong-pirates'],
          value: {
            it: 'Pirati di Arlong, ufficiale e cartografa',
            en: 'Arlong Pirates, officer and cartographer',
          },
        },
        // She stabs the crew’s tattoo and asks Luffy for help, in chapter 81 and
        // episode 37.
        {
          episode: 37,
          chapter: 81,
          value: {
            it: 'Per conto suo, contro Arlong',
            en: 'On her own, against Arlong',
          },
        },
        // She sails from Cocoyasi with them in chapter 95, episode 44.
        {
          episode: 44,
          chapter: 95,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        }),
      ],
      origin: [
        // Nojiko tells Usopp that Nami grew up in her house in chapter 71,
        // episode 32; held to 77 with the village's other natives, where the
        // table already opens episode 32.
        {
          episode: 32,
          chapter: 77,
          place: 'cocoyasi-village',
          value: COCOYASI_VILLAGE,
        },
      ],
      epithet: [
        { episode: 320, value: { it: 'Gatta Ladra', en: 'Cat Burglar' } },
      ],
      bounty: [
        { episode: 320, value: 16_000_000 },
        { episode: 746, value: 66_000_000 },
        { episode: 1086, value: 366_000_000 },
      ],
    },
    'mohji': {
      chronicle: eastBlueChronicles.mohji,
      relationships: eastBlueRelationships.mohji,
      role: {
        it: 'Domatore dei Pirati di Bagy',
        en: 'Beast tamer of the Buggy Pirates',
      },
      log: {
        it: 'Sostiene che nessun animale gli abbia mai disobbedito e porta in giro un leone di nome Richi come prova. Perlustra la città svuotata per conto del suo capitano, cercando chi si nasconde ancora nelle case. Il primo cane che incontra, seduto davanti a un negozio chiuso, non si sposta di un passo, e lui scopre che la sua parola non vale su tutti.',
        en: 'He claims no animal has ever disobeyed him, and carries a lion named Richie about as proof. He sweeps the emptied town for his captain, looking for whoever is still hiding in the houses. The first dog he meets, sitting outside a shut-up shop, does not move a step, and he learns that his word does not carry with everyone.',
      },
      status: [{ episode: 6, value: 'alive' }],
      affiliation: [
        {
          episode: 6,
          chapter: 21,
          factions: ['buggy-pirates'],
          value: {
            it: 'Pirati di Bagy, domatore',
            en: 'Buggy Pirates, beast tamer',
          },
        },
        ...BUGGY_CREW_LATER,
      ],
      epithet: [
        { episode: 6, value: { it: 'Il Domatore', en: 'Beast Tamer' } },
      ],
    },
    'chouchou': {
      chronicle: eastBlueChronicles.chouchou,
      relationships: eastBlueRelationships.chouchou,
      role: {
        it: 'Guardiano del negozio del suo padrone',
        en: 'Guardian of his master’s shop',
      },
      log: {
        it: 'Il suo padrone ha aperto il negozio dieci anni fa ed è entrato in ospedale tre mesi fa, senza più tornare. Il sindaco gli porta da mangiare ogni giorno e dice che il cane sa benissimo che il padrone non c’è più: sorveglia il negozio perché è ciò che gli è rimasto. Morde chi lo stuzzica, inghiotte per dispetto la chiave della gabbia di uno sconosciuto, e morde anche un domatore convinto che ogni animale gli obbedisca.',
        en: 'His master opened the shop ten years ago, went into hospital three months ago and never came back. The mayor feeds him every day and says the dog knows perfectly well his master is gone: he guards the shop because it is what he was left. He bites anyone who pokes him, swallows the key to a stranger’s cage out of spite, and bites a beast tamer who claims every animal obeys him.',
      },
      status: [{ episode: 6, chapter: 12, value: 'alive' }],
      affiliation: [
        {
          episode: 6,
          chapter: 12,
          value: {
            it: 'Il negozio del suo padrone, guardiano',
            en: 'His master’s pet-food shop, guardian',
          },
        },
      ],
    },
    'richie': {
      chronicle: eastBlueChronicles.richie,
      relationships: eastBlueRelationships.richie,
      role: { it: 'Leone di Moji', en: 'Mohji’s lion' },
      log: {
        it: 'Porta Moji in groppa per le vie svuotate del Villaggio di Orange e attacca chiunque il suo domatore gli indichi. Con un balzo spacca la gabbia di ferro in cui è chiuso un ragazzo, e con una zampata lo manda dentro il muro di una casa. Ma quello che vuole davvero è il cibo del negozio di animali, e ci si butta appena gli viene permesso.',
        en: 'He carries Mohji through the emptied streets of Orange Town and attacks whatever his tamer points him at. One pounce breaks open the iron cage a boy has been locked in, and one swipe sends the boy through the wall of a house. What he really wants, though, is the food in the pet shop, and he goes in after it the moment he is allowed.',
      },
      status: [{ episode: 6, value: 'alive' }],
      affiliation: [
        {
          episode: 6,
          chapter: 21,
          factions: ['buggy-pirates'],
          value: {
            it: 'Pirati di Bagy, leone di Moji',
            en: 'Buggy Pirates, Mohji’s lion',
          },
        },
        ...BUGGY_CREW_LATER,
      ],
    },
    'cabaji': {
      chronicle: eastBlueChronicles.cabaji,
      relationships: eastBlueRelationships.cabaji,
      role: { it: 'Acrobata e spadaccino', en: 'Acrobat and swordsman' },
      log: {
        it: 'Duella in sella a un monociclo e usa ogni trucco da circo che conosce: fuoco, trottole, polvere negli occhi. L’unica cosa che trova disonorevole è perdere. Quando un avversario ferito si rifiuta di arrendersi, lui colpisce per prime le ferite.',
        en: 'He duels from a unicycle and uses every circus trick he knows: fire, spinning tops, dust in the eyes. The only thing he finds dishonourable is losing. When a wounded opponent refuses to yield, he goes for the wounds first.',
      },
      status: [{ episode: 7, value: 'alive' }],
      affiliation: [
        {
          episode: 7,
          chapter: 21,
          factions: ['buggy-pirates'],
          value: {
            it: 'Pirati di Bagy, capo di stato maggiore',
            en: 'Buggy Pirates, chief of staff',
          },
        },
        ...BUGGY_CREW_LATER,
      ],
      epithet: [{ episode: 7, value: { it: 'L’Acrobata', en: 'the Acrobat' } }],
    },
    'boodle': {
      chronicle: eastBlueChronicles.boodle,
      relationships: eastBlueRelationships.boodle,
      role: {
        it: 'Sindaco del Villaggio di Orange',
        en: 'Mayor of Orange Town',
      },
      log: {
        it: 'È arrivato qui quarant’anni fa con gente la cui città era stata distrutta dai pirati, e con loro ha costruito questa, casa per casa. Quando sono arrivati i Pirati di Bagy è fuggito con tutti gli altri, e torna di nascosto solo per dare da mangiare al cane davanti al negozio di animali. Il giorno in cui un cane e uno sconosciuto combattono per la sua città mentre lui è scappato, una palla di cannone gli rade al suolo la casa, e lui prende una lancia e va a sfidare Bagy di persona.',
        en: 'He came here forty years ago with people whose own town pirates had destroyed, and built this one with them, house by house. When the Buggy Pirates arrived he fled with everyone else, and slips back only to feed the dog outside the pet shop. The day a dog and a stranger fight for his town while he has run for cover, a cannonball flattens his own house, and he picks up a spear and goes to challenge Buggy himself.',
      },
      status: [{ episode: 7, chapter: 15, value: 'alive' }],
      affiliation: [
        {
          episode: 7,
          chapter: 15,
          value: {
            it: 'Villaggio di Orange, sindaco',
            en: 'Orange Town, mayor',
          },
        },
      ],
    },
    'usopp': {
      chronicle: eastBlueChronicles.usopp,
      relationships: eastBlueRelationships.usopp,
      role: { it: 'Tiratore', en: 'Marksman' },
      log: {
        it: 'È il bugiardo del villaggio. Ogni mattina attraversa il villaggio gridando che arrivano i pirati, poi ammette che era una bugia, e gli abitanti lo cacciano via. Comanda una ciurma pirata per gioco di tre bambini con una bandiera tutta loro. Quando uno di loro avvista una vera nave pirata cerca una scusa per non andare, finché non sente che i pirati sono soltanto tre. Agli stranieri dice di essere il pirata più temibile del villaggio, con un esercito di seguaci, e si tradisce da solo. Mentre mangiano consiglia loro di chiedere una nave alla villa sulla collina, dove vive una ragazza malata con il patrimonio lasciato dai genitori. Il coraggio è ancora in lavorazione.',
        en: 'He is the village liar. Every morning he runs through the village shouting that pirates are coming, then admits it was a lie, and the villagers chase him off. He captains a pretend pirate crew of three children with a flag of their own. When one of them sees a real pirate ship he looks for an excuse to stay away, until he hears there are only three pirates. To the strangers he claims to be the toughest pirate in the village, with an army of followers, and gives the lie away himself. Over a meal he tells them to ask for a ship at the mansion on the hill, where a sick girl lives with the fortune her parents left her. The bravery is still a work in progress.',
      },
      status: [
        { episode: 9, chapter: 23, value: 'alive' },
        // Episode 33 adapts chapter 74: Nami stabs him in Arlong Park and he
        // is thrown into the sea to die (p. 13–15), with Johnny watching.
        { episode: 33, chapter: 74, value: 'presumed-dead' },
        // Episode 34 adapts chapter 76: he walks back into Cocoyasi soaked,
        // and she had stabbed her own hand instead (p. 10).
        { episode: 34, chapter: 76, value: 'alive' },
        // Episode 106 adapts chapter 169: the casino’s VIP room is a trap,
        // and he falls into Crocodile’s seastone cage with the crew and
        // Smoker (p. 7) (#2160).
        { episode: 106, chapter: 169, value: 'captured' },
        // Episode 109 adapts chapter 176: Mr. 3 makes a wax key and the cage
        // opens.
        { episode: 109, chapter: 176, value: 'alive' },
        // Episode 344 adapts chapter 451: struck down in the doctor’s house,
        // he lies in a coffin the zombies carry off (#2312).
        { episode: 344, chapter: 451, value: 'captured' },
        // Episode 345 adapts chapter 451: the squirrels drop the coffin.
        { episode: 345, chapter: 451, value: 'alive' },
        // Episode 1177 adapts chapter 1147: beaten on Colon's ship, he is
        // held in Gunko's arrows with Nami's group (#1554); the manga frees
        // them at chapter 1173, which no episode has adapted yet.
        { episode: 1177, chapter: 1147, value: 'captured' },
      ],
      affiliation: [
        {
          episode: 9,
          chapter: 23,
          factions: ['usopp-pirates'],
          value: {
            it: 'Pirati di Usop, capitano',
            en: 'Usopp Pirates, captain',
          },
        },
        // Ch 41 / ep 17: the crew takes him aboard the Going Merry.
        {
          episode: 17,
          chapter: 41,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        // Ch 331 p. 16–19 / ep 235: he quits the crew over the Going Merry.
        {
          episode: 235,
          chapter: 331,
          value: {
            it: 'Ha lasciato i Pirati di Cappello di Paglia',
            en: 'Left the Straw Hat Pirates',
          },
        },
        // Ch 438 p. 15–18 / ep 323: he apologises and is taken back.
        {
          episode: 323,
          chapter: 438,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        ...allied({
          episode: 772,
          chapter: 820,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        }),
      ],
      origin: [
        {
          episode: 9,
          chapter: 23,
          place: 'syrup-village',
          value: {
            it: 'Villaggio di Shirop, East Blue',
            en: 'Syrup Village, East Blue',
          },
        },
      ],
      epithet: [
        {
          episode: 258,
          chapter: 368,
          value: { it: 'Sogeking', en: 'Sogeking' },
        },
        { episode: 746, value: { it: 'Dio Usop', en: 'God Usopp' } },
      ],
      bounty: [
        { episode: 320, value: 30_000_000 },
        { episode: 746, value: 200_000_000 },
        { episode: 1086, value: 500_000_000 },
      ],
    },
    'kaya': {
      chronicle: eastBlueChronicles.kaya,
      relationships: eastBlueRelationships.kaya,
      role: { it: 'Erede della villa', en: 'Heiress of the mansion' },
      log: {
        it: 'Ha ereditato una grande casa e il patrimonio dei genitori. Il maggiordomo tiene fuori il bugiardo del villaggio e mette due guardie al cancello: dice che proteggerla è il suo dovere verso il padre di lei, che non c’è più. L’unica cosa che aspetta davvero è la voce sotto la finestra di un ragazzo che le racconta mari che non ha mai visto.',
        en: 'She has inherited a large house and her parents’ fortune. Her butler keeps the village liar out and two guards at the gate, saying he owes it to her late father to keep her safe. The only thing she truly waits for is the voice under her window, a boy telling her about seas he has never seen.',
      },
      status: [{ episode: 9, chapter: 24, value: 'alive' }],
      affiliation: [
        {
          episode: 9,
          chapter: 24,
          value: {
            it: 'Erede della villa del Villaggio di Shirop',
            en: 'Heiress of the Syrup Village mansion',
          },
        },
      ],
      origin: [
        {
          episode: 9,
          chapter: 24,
          place: 'syrup-village',
          value: SYRUP_VILLAGE,
        },
      ],
    },
    'kuro': {
      chronicle: eastBlueChronicles.kuro,
      relationships: eastBlueRelationships.kuro,
      role: {
        it: 'Capitano dei Pirati del Gatto Nero',
        en: 'Captain of the Black Cat Pirates',
      },
      log: {
        it: 'Da tre anni serve la padrona della villa sotto il nome di Klahadore. Si rimette di continuo gli occhiali sul naso. Il piano che sta eseguendo è cominciato prima che il villaggio sapesse il suo nome, e non prevede testimoni.',
        en: 'For three years he has served the mistress of the mansion under the name Klahadore. He keeps pushing his glasses back up his nose. The plan he is carrying out began before the village knew his name, and it allows for no witnesses.',
      },
      status: [{ episode: 12, value: 'alive' }],
      affiliation: [
        {
          episode: 12,
          chapter: 28,
          factions: ['black-cat-pirates'],
          value: {
            it: 'Pirati del Gatto Nero, capitano, nascosto da maggiordomo',
            en: 'Black Cat Pirates, captain, hidden as a butler',
          },
        },
        {
          episode: 17,
          chapter: 40,
          factions: ['black-cat-pirates'],
          value: {
            it: 'Pirati del Gatto Nero; sconfitto, in fuga',
            en: 'Black Cat Pirates; defeated, fled',
          },
        },
      ],
      epithet: [
        {
          episode: 15,
          chapter: 37,
          value: { it: 'Kuro dai Cento Piani', en: 'Kuro of a Hundred Plans' },
        },
      ],
    },
    'jango': {
      chronicle: eastBlueChronicles.jango,
      relationships: eastBlueRelationships.jango,
      role: { it: 'Ipnotizzatore', en: 'Hypnotist' },
      log: {
        it: 'Conta fino a uno facendo dondolare un anello, e chi lo guarda fa esattamente quello che dice, compreso lui stesso. È arrivato al villaggio camminando all’indietro in mezzo alla strada. È venuto a incontrare il suo vecchio capitano, che ora vive lì da maggiordomo.',
        en: 'He counts down to one with a swinging ring, and whoever watches does exactly what he says, himself included. He came into the village walking backwards down the middle of the road. He has come to meet his old captain, who now lives there as a butler.',
      },
      status: [{ episode: 10, value: 'alive' }],
      affiliation: [
        {
          episode: 10,
          chapter: 26,
          factions: ['black-cat-pirates'],
          value: { it: 'Pirati del Gatto Nero', en: 'Black Cat Pirates' },
        },
        // The two sources enlist him apart. The manga does it in the cover of
        // chapter 172, which no episode adapts (its episode only orders it);
        // the anime first shows him a Marine in episode 128 (its chapter only
        // orders it).
        {
          episode: 128,
          chapter: 172,
          source: 'chapter',
          factions: ['marines'],
          value: { it: 'Marina', en: 'Marines' },
        },
        {
          episode: 128,
          chapter: 214,
          source: 'episode',
          factions: ['marines'],
          value: { it: 'Marina', en: 'Marines' },
        },
      ],
    },
    'merry': {
      relationships: eastBlueRelationships.merry,
      role: { it: 'Maggiordomo della villa', en: 'Butler of the mansion' },
      log: {
        it: 'Consegna a Klahadore il regalo della sua giovane padrona per i suoi tre anni nella villa, e resta sconvolto da quello che Klahadore ne fa. Più tardi lei lo trova ferito. Le dice che è stato Klahadore, che in realtà è un pirata e che le si è avvicinato per il patrimonio di famiglia.',
        en: 'He hands Klahadore a present from his young mistress for his third year in the house, and is shocked by what Klahadore does with it. Later she finds him cut down. He tells her Klahadore did it, that Klahadore is really a pirate, and that he got close to her for the family fortune.',
      },
      status: [{ episode: 13, chapter: 31, value: 'alive' }],
      affiliation: [
        {
          episode: 13,
          chapter: 31,
          value: {
            it: 'Maggiordomo della villa del Villaggio di Shirop',
            en: 'Butler of the Syrup Village mansion',
          },
        },
      ],
      origin: [
        {
          episode: 13,
          chapter: 31,
          place: 'syrup-village',
          value: SYRUP_VILLAGE,
        },
      ],
    },
    'ninjin-piiman-and-tamanegi': {
      chronicle: eastBlueChronicles['ninjin-piiman-and-tamanegi'],
      relationships: eastBlueRelationships['ninjin-piiman-and-tamanegi'],
      role: {
        it: 'Ragazzini che giocano ai pirati',
        en: 'Children who play at pirates',
      },
      log: {
        it: 'Sono tutti i Pirati di Usop: tre ragazzini che seguono il loro capitano ovunque. Quando uno di loro avvista dei pirati, corrono alla costa per ricacciarli indietro, ma lasciano il capitano ad affrontarli da solo.',
        en: 'They are the whole of the Usopp Pirates: three boys who follow their captain everywhere. When one of them spots pirates, they rush to the coast to drive them off, but leave their captain to face them alone.',
      },
      status: [{ episode: 9, chapter: 23, value: 'alive' }],
      affiliation: [
        {
          episode: 9,
          chapter: 23,
          factions: ['usopp-pirates'],
          value: { it: 'Pirati di Usop', en: 'Usopp Pirates' },
        },
        {
          episode: 17,
          // Usopp disbands them in chapter 40.
          chapter: 40,
          value: {
            it: 'Pirati di Usop, sciolti',
            en: 'Usopp Pirates, disbanded',
          },
        },
      ],
      origin: [
        {
          episode: 9,
          chapter: 23,
          place: 'syrup-village',
          value: {
            it: 'Villaggio di Shirop, East Blue',
            en: 'Syrup Village, East Blue',
          },
        },
      ],
    },
    'buchi': {
      chronicle: eastBlueChronicles.buchi,
      relationships: eastBlueRelationships.buchi,
      role: {
        it: 'Guardia della nave del Gatto Nero',
        en: 'Guard of the Black Cat ship',
      },
      log: {
        it: 'Lui e Sham fanno la guardia alla nave dei Pirati del Gatto Nero e la lasciano solo quando Jango li chiama. Brontola che non vuole saperne di combattere, poi guarda la paura del compagno trasformarsi in un agguato. Il suo colpo è un salto e un pestone: quando Zoro si sposta in tempo, il terreno si spacca dove atterra.',
        en: 'He and Sham guard the Black Cat Pirates’ ship and leave it only when Jango calls them down. He grumbles that he wants no part of the fight, then watches his partner’s show of fear turn into an ambush. His move is a leap and a stomp: when Zoro slips out of the way, the ground splits where he lands.',
      },
      status: [{ episode: 13, value: 'alive' }],
      affiliation: [
        {
          episode: 13,
          chapter: 32,
          factions: ['black-cat-pirates'],
          value: {
            it: 'Pirati del Gatto Nero, guardia della nave',
            en: 'Black Cat Pirates, ship guard',
          },
        },
      ],
      epithet: [
        {
          episode: 13,
          value: { it: 'Fratelli Nyaban', en: 'Nyaban Brothers' },
        },
      ],
    },
    'sham': {
      chronicle: eastBlueChronicles.sham,
      relationships: eastBlueRelationships.sham,
      role: {
        it: 'Guardia della nave del Gatto Nero',
        en: 'Guard of the Black Cat ship',
      },
      log: {
        it: 'Lui e Buchi restano a bordo della nave dei Pirati del Gatto Nero e scendono solo quando Jango li chiama. Piagnucola che il nemico sembra troppo forte, corre verso Zoro come se sapesse a malapena combattere, e approfitta dell’attimo in cui lo spadaccino esita per rubargli due spade e gettarle via. Con Zoro ridotto a una lama sola, lui e il compagno lo sfiancano insieme.',
        en: 'He and Buchi stay aboard the Black Cat Pirates’ ship and come down only when Jango calls them. He whimpers that the enemy looks too strong, runs at Zoro as if he could barely fight, and uses the moment the swordsman hesitates to take two of his swords and throw them away. With Zoro down to one blade, he and his partner wear him down together.',
      },
      status: [{ episode: 13, value: 'alive' }],
      affiliation: [
        {
          episode: 13,
          chapter: 32,
          factions: ['black-cat-pirates'],
          value: {
            it: 'Pirati del Gatto Nero, guardia della nave',
            en: 'Black Cat Pirates, ship guard',
          },
        },
      ],
      epithet: [
        {
          episode: 13,
          value: { it: 'Fratelli Nyaban', en: 'Nyaban Brothers' },
        },
      ],
    },
    'gaimon': {
      relationships: eastBlueRelationships.gaimon,
      role: { it: 'Guardiano dell’isola', en: 'Keeper of the island' },
      log: {
        it: 'È arrivato sull’isola da giovane con una ciurma, è caduto da una scogliera dentro un baule vuoto e ci è rimasto incastrato, e la nave è ripartita senza di lui. Da vent’anni aspetta di aprire i forzieri che vede sulla scogliera, convinto che dentro ci sia il tesoro per cui ha perso tutto. Nel frattempo ha fatto amicizia con ogni animale dell’isola.',
        en: 'He came ashore young with a crew, fell off a cliff into an empty chest and got stuck in it, and the ship sailed without him. For twenty years he has been waiting to open the strongboxes he can see on the cliff, certain that the treasure he lost everything for is inside them. In the meantime he has befriended every animal on the island.',
      },
      status: [{ episode: 18, chapter: 22, value: 'alive' }],
      affiliation: [
        {
          episode: 18,
          chapter: 22,
          value: {
            it: 'Nessuna: custode di un’isola di animali strani',
            en: 'None: keeper of an island of strange animals',
          },
        },
      ],
    },
    'kuina': {
      relationships: eastBlueRelationships.kuina,
      role: { it: 'Spadaccina del dojo', en: 'Swordsman of the dojo' },
      log: {
        it: 'Nel dojo di suo padre nessuno le tiene testa, men che meno il ragazzo che la sfida ogni giorno con due spade di legno e perde ogni volta. Vuole diventare la più grande spadaccina del mondo e teme che il corpo, crescendo, le tolga quello che adesso ha. Dopo un duello con spade vere, i due si promettono che uno dei due ci arriverà.',
        en: 'In her father’s dojo nobody can hold her, least of all the boy who challenges her daily with two wooden swords and loses every time. She means to become the greatest swordsman in the world, and fears that growing up will take from her what she has now. After a duel with real swords, the two of them promise that one of them will get there.',
      },
      status: [{ episode: 19, value: 'deceased' }],
      affiliation: [
        {
          episode: 19,
          value: {
            it: 'Dojo del villaggio, figlia del maestro',
            en: 'Village dojo, the master’s daughter',
          },
        },
      ],
      origin: [{ episode: 19, value: EAST_BLUE }],
    },
    'johnny': {
      relationships: eastBlueRelationships.johnny,
      role: { it: 'Cacciatore di taglie', en: 'Bounty hunter' },
      log: {
        it: 'Dice di aver ucciso più pirati di quanti ne possa contare, e piomba sulla nave della ciurma gridando che un pirata senza nome ha cercato di uccidere il suo socio. Poi riconosce lo spadaccino con tre spade e lo chiama fratellone. Lo spadaccino lo chiama per nome e gli chiede dove sia Yosaku.',
        en: 'He says he has killed more pirates than he can count, and he storms the crew’s ship shouting that some nameless pirate tried to kill his partner. Then he recognises the swordsman with three swords and calls him big brother. The swordsman knows him by name and asks where Yosaku is.',
      },
      status: [{ episode: 19, chapter: 43, value: 'alive' }],
      affiliation: [
        {
          episode: 19,
          chapter: 43,
          value: {
            it: 'Cacciatore di taglie, insieme a Yosaku',
            en: 'Bounty hunter, with Yosaku',
          },
        },
      ],
    },
    'yosaku': {
      relationships: eastBlueRelationships.yosaku,
      role: { it: 'Cacciatore di taglie', en: 'Bounty hunter' },
      log: {
        it: 'Caccia pirati insieme a Johnny, e un tempo lavorava con lo spadaccino con tre spade. Diventa pallido e perde i sensi, i denti gli cadono e le vecchie ferite sanguinano di nuovo, e nessuno dei due sa perché: è scorbuto, e basta il succo di lime. Rimesso in piedi, indica alla ciurma con il socio un ristorante galleggiante dove cercare un cuoco.',
        en: 'He hunts pirates with Johnny, and once worked with the swordsman with three swords. He turns pale and passes out, his teeth falling out and his old wounds bleeding again, and neither of them knows why: it is scurvy, and lime juice is enough. Back on his feet, he and his partner point the crew to a floating restaurant where they might find a cook.',
      },
      status: [{ episode: 20, chapter: 43, value: 'alive' }],
      affiliation: [
        {
          episode: 20,
          chapter: 43,
          value: {
            it: 'Cacciatore di taglie, insieme a Johnny',
            en: 'Bounty hunter, with Johnny',
          },
        },
      ],
    },
    'sanji': {
      chronicle: eastBlueChronicles.sanji,
      relationships: eastBlueRelationships.sanji,
      role: { it: 'Cuoco', en: 'Cook' },
      log: {
        it: 'È il vice-cuoco del Baratie, un ristorante in mezzo al mare, e oltre a cucinare serve ai tavoli. Fa il galante con le donne che ci cenano. Chi spreca il cibo che ha cucinato non trova in lui nessuna pazienza.',
        en: 'He is the sous-chef of the Baratie, a restaurant in the middle of the sea, and he waits at its tables as well as cooking. He flirts with the women who dine there. Whoever wastes the food he has cooked gets no patience from him at all.',
      },
      status: [
        { episode: 20, chapter: 43, value: 'alive' },
        // Episode 347 adapts chapter 453: the giant zombie tells Franky and
        // Robin that he is captured. He is gone from the group before
        // that; the step waits for the story (#2312).
        { episode: 347, chapter: 453, value: 'captured' },
        // Episode 353 adapts chapter 458: Usopp wakes him on the Sunny, where
        // the zombies left him without his shadow.
        { episode: 353, chapter: 458, value: 'alive' },
        // Episode 580 adapts chapter 656: men in hazmat suits gas the crew on
        // the Sunny and carry off four of them (#2294).
        { episode: 580, chapter: 656, value: 'captured' },
        // Episode 582 adapts chapter 657: Franky blasts a way out of the cell.
        { episode: 582, chapter: 657, value: 'alive' },
        // Episode 640 adapts chapter 712: Violet has him in cuffs. She turns
        // on her own men in the same chapter, in episode 641 (#2294).
        { episode: 640, chapter: 712, value: 'captured' },
        { episode: 641, chapter: 712, value: 'alive' },
        // Episode 842 adapts chapter 871: Galette binds him, Reiju and Luffy
        // on the roof of the chateau (#1554, #2256).
        { episode: 842, chapter: 871, value: 'captured' },
        // Episode 843 adapts chapter 872: the chateau falls and they get away.
        { episode: 843, chapter: 872, value: 'alive' },
        // Episode 1011 adapts chapter 997: caught in Black Maria's web trap.
        { episode: 1011, chapter: 997, value: 'captured' },
        // Episode 1021 adapts chapter 1005: Brook frees him from the webs.
        { episode: 1021, chapter: 1005, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 20,
          chapter: 43,
          value: { it: 'Baratie, vice-cuoco', en: 'Baratie, sous-chef' },
        },
        // He leaves the Baratie with them in chapter 68, episode 30.
        {
          episode: 30,
          chapter: 68,
          factions: ['straw-hat-pirates'],
          value: STRAW_HATS,
        },
        // Told as the family's third son; the tie of birth closes when his
        // father cuts him off, in both media (#2420).
        {
          episode: 763,
          chapter: 812,
          factions: ['straw-hat-pirates', 'vinsmoke-family'],
          value: {
            it: 'Pirati di Cappello di Paglia; per nascita, terzo figlio della famiglia Vinsmoke',
            en: 'Straw Hat Pirates; by birth, third son of the Vinsmoke family',
          },
        },
        {
          episode: 804,
          chapter: 841,
          factions: ['straw-hat-pirates'],
          value: {
            it: 'Pirati di Cappello di Paglia; nato Vinsmoke, rinnegato dal padre',
            en: 'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
          },
        },
        // Away on Whole Cake Island when it is made: he is in its plan in
        // Wano, ch 921 / ep 911.
        inAlliance(
          {
            episode: 911,
            chapter: 921,
            factions: ['straw-hat-pirates'],
            value: STRAW_HATS,
          },
          {
            it: 'nato Vinsmoke, rinnegato dal padre',
            en: 'born a Vinsmoke, disowned by his father',
          },
        ),
        {
          episode: 1083,
          chapter: 1056,
          factions: ['straw-hat-pirates'],
          value: {
            it: 'Pirati di Cappello di Paglia; nato Vinsmoke, rinnegato dal padre',
            en: 'Straw Hat Pirates; born a Vinsmoke, disowned by his father',
          },
        },
      ],
      origin: [
        {
          episode: 20,
          chapter: 43,
          place: 'baratie',
          value: { it: 'Il Baratie, East Blue', en: 'The Baratie, East Blue' },
        },
        {
          episode: 793,
          value: {
            it: 'Regno di Germa, North Blue',
            en: 'Germa Kingdom, North Blue',
          },
        },
      ],
      epithet: [{ episode: 320, value: { it: 'Gamba Nera', en: 'Black Leg' } }],
      bounty: [
        { episode: 320, value: 77_000_000 },
        { episode: 746, value: 177_000_000 },
        { episode: 878, value: 330_000_000 },
        { episode: 1086, value: 1_032_000_000 },
      ],
    },
    'zeff': {
      chronicle: eastBlueChronicles.zeff,
      relationships: eastBlueRelationships.zeff,
      role: { it: 'Proprietario del Baratie', en: 'Owner of the Baratie' },
      log: {
        it: 'Il ristorante galleggiante è suo, e ne dirige la cucina. Ha una gamba di legno. Un ragazzo gli ha sfondato il tetto con una palla di cannone e non ha i soldi per pagare i danni: Zef lo fa lavorare come sguattero per un anno, e non accetta trattative.',
        en: 'The floating restaurant is his, and he heads its kitchen. He has a peg leg. A boy put a cannonball through his roof and has no money for the damage: Zeff makes him work it off as a chore boy for a year, and will not bargain.',
      },
      status: [{ episode: 20, chapter: 46, value: 'alive' }],
      affiliation: [
        {
          episode: 20,
          chapter: 46,
          value: {
            it: 'Baratie, proprietario e capocuoco',
            en: 'Baratie, owner and head chef',
          },
        },
        // Krieg tells his past as a pirate captain in chapter 48, episode 23.
        {
          episode: 23,
          chapter: 48,
          value: {
            it: 'Ex capitano pirata, adesso cuoco',
            en: 'Former pirate captain, now a chef',
          },
        },
      ],
      // Krieg names him on the last page of chapter 47 (p. 19); episode 23's
      // title is the first place the anime surely says it.
      epithet: [
        {
          episode: 23,
          chapter: 47,
          value: { it: 'Gamba Rossa', en: 'Red Leg' },
        },
      ],
    },
    'gin': {
      chronicle: eastBlueChronicles.gin,
      relationships: eastBlueRelationships.gin,
      role: [
        {
          episode: 21,
          chapter: 47,
          value: { it: 'Naufrago armato', en: 'Armed castaway' },
        },
        // Krieg names him his battle commander in chapter 59, episode 27.
        {
          episode: 27,
          chapter: 59,
          value: {
            it: 'Comandante in battaglia dei Pirati di Creek',
            en: 'Battle commander of the Krieg Pirates',
          },
        },
      ],
      log: {
        it: 'Fugge dalla Marina, che lo tiene da tre giorni senza mangiare, e arriva al ristorante quasi morto di fame. Al cuoco che gli chiede se può pagare offre una pallottola. Il riso che il vice-cuoco gli porta fuori lo fa piangere. Prima di andarsene consiglia al ragazzo con il cappello di paglia di non andare nella Rotta Maggiore.',
        en: 'He escapes the Marines, who have held him three days without food, and reaches the restaurant half dead of hunger. When a cook asks whether he can pay, he offers a bullet. The rice the sous-chef brings out to him makes him cry. Before he leaves he warns the boy in the straw hat to stay out of the Grand Line.',
      },
      status: [
        { episode: 21, chapter: 47, value: 'alive' },
        // Episode 29 adapts chapter 67: still poisoned by the MH5 gas, he
        // coughs up blood, says he may have only a few hours left to live
        // (p. 4), and sails off with Krieg. The story does not show him again
        // for more than a thousand chapters, so he is left for dead.
        { episode: 29, chapter: 67, value: 'presumed-dead' },
        // Episode 1150 adapts chapter 1117, where he is on Hachinosu with
        // Krieg and Pearl, listening to Vegapunk's broadcast.
        { episode: 1150, chapter: 1117, value: 'alive' },
      ],
      affiliation: [
        { episode: 21, chapter: 47, value: { it: 'Pirata', en: 'Pirate' } },
        // He walks into the Baratie holding Krieg up, in chapter 46 and episode 22;
        // held to the chapter that opens Krieg’s own record.
        {
          episode: 22,
          chapter: 50,
          factions: ['krieg-pirates'],
          value: { it: 'Pirati di Creek', en: 'Krieg Pirates' },
        },
        {
          episode: 27,
          chapter: 59,
          factions: ['krieg-pirates'],
          value: {
            it: 'Pirati di Creek, comandante in battaglia',
            en: 'Krieg Pirates, battle commander',
          },
        },
      ],
      epithet: [{ episode: 27, value: { it: 'Uomo Demone', en: 'Man-Demon' } }],
    },
    'fullbody': {
      chronicle: eastBlueChronicles.fullbody,
      relationships: eastBlueRelationships.fullbody,
      role: [
        {
          episode: 20,
          chapter: 43,
          value: { it: 'Tenente della Marina', en: 'Marine lieutenant' },
        },
        // The two sources demote him apart. The anime does it in episode 45, as
        // his affiliation says (its chapter only orders the entry); the manga in
        // the cover of chapter 168, which no episode adapts (its episode only
        // orders it). One pair would hold chapters up to 167 below episode 45.
        {
          episode: 45,
          chapter: 96,
          source: 'episode',
          value: FORMER_LIEUTENANT_ROLE,
        },
        {
          episode: 45,
          chapter: 168,
          source: 'chapter',
          value: FORMER_LIEUTENANT_ROLE,
        },
      ],
      log: {
        it: 'Fullbody Pugno di ferro è un tenente della Marina e porta un tirapugni di ferro per non smentirsi. Porta una donna a cena al ristorante galleggiante, e prima di entrare ordina ai suoi uomini di affondare la piccola nave pirata che si è accostata. A tavola infila una mosca nella zuppa per umiliare il cameriere, spacca il tavolo quando lo scherzo gli si ritorce contro, e il vice-cuoco lo pesta fino a farlo sanguinare.',
        en: 'Ironfist Fullbody is a Marine lieutenant and wears an iron knuckle on his fist to match. He brings a woman to dinner at the floating restaurant, and on the way in orders his men to sink the small pirate ship that has pulled up alongside. At the table he slips a fly into his soup to shame the waiter, smashes the table when the trick turns on him, and is beaten bloody by the sous-chef.',
      },
      status: [{ episode: 20, chapter: 43, value: 'alive' }],
      affiliation: [
        {
          episode: 20,
          chapter: 43,
          factions: ['marines'],
          value: { it: 'Marina, tenente', en: 'Marines, lieutenant' },
        },
        // Told apart in each source, as his role is: the anime in episode 45, the
        // manga in the cover of chapter 168.
        {
          episode: 45,
          chapter: 96,
          source: 'episode',
          factions: ['marines'],
          value: { it: 'Marina, degradato', en: 'Marines, demoted' },
        },
        {
          episode: 45,
          chapter: 168,
          source: 'chapter',
          factions: ['marines'],
          value: { it: 'Marina, degradato', en: 'Marines, demoted' },
        },
        {
          episode: 128,
          chapter: 217,
          factions: ['marines'],
          value: { it: 'Marina, unità di Hina', en: 'Marines, Hina’s unit' },
        },
      ],
      epithet: [
        { episode: 20, value: { it: 'Pugno di ferro', en: 'Ironfist' } },
      ],
    },
    'carne': {
      chronicle: eastBlueChronicles.carne,
      relationships: eastBlueRelationships.carne,
      role: { it: 'Cuoco del Baratie', en: 'Baratie cook' },
      log: {
        it: 'Lavora in cucina accanto a Paty e litiga con lui su tutto, e di solito è quello che pensa prima di urlare. Quando Paty butta fuori dal ristorante un pirata affamato, è tra i cuochi che ricordano a tutti che quell’uomo appartiene a una ciurma di cinquemila uomini.',
        en: 'He works the kitchen beside Patty and argues with him about everything, and he is usually the one who thinks before he shouts. When Patty throws a starving pirate out of the restaurant, he is among the cooks who warn that the man belongs to a crew of five thousand men.',
      },
      status: [{ episode: 21, chapter: 45, value: 'alive' }],
      affiliation: [
        {
          episode: 21,
          chapter: 45,
          value: { it: 'Baratie, cuoco', en: 'Baratie, cook' },
        },
      ],
    },
    'patty': {
      chronicle: eastBlueChronicles.patty,
      relationships: eastBlueRelationships.patty,
      role: { it: 'Cuoco del Baratie', en: 'Baratie cook' },
      log: {
        it: 'Ripassa in cucina i suoi motti di servizio e si inchina a ogni cliente che entra, chiamandolo con insulti che crede complimenti. Chi non può pagare, per lui, non è un cliente, e per dimostrarlo ne schianta uno a terra spaccando una sedia. Non sopporta il vice-cuoco, che dà da mangiare a chiunque abbia fame, e i due si insultano da un capo all’altro della cucina.',
        en: 'He rehearses his service mottos in the kitchen and bows to every customer who walks in, calling them names he believes are compliments. A man who cannot pay is not a customer to him, and he smashes one down through a chair to prove it. He has no patience for the sous-chef, who feeds whoever is hungry, and the two of them trade insults across the kitchen.',
      },
      status: [{ episode: 21, chapter: 45, value: 'alive' }],
      affiliation: [
        {
          episode: 21,
          chapter: 45,
          value: { it: 'Baratie, cuoco', en: 'Baratie, cook' },
        },
      ],
    },
    'don-krieg': {
      chronicle: eastBlueChronicles['don-krieg'],
      relationships: eastBlueRelationships['don-krieg'],
      role: {
        it: 'Ammiraglio della flotta di Creek',
        en: 'Admiral of the Krieg armada',
      },
      log: {
        it: 'Ha messo insieme la flotta più grande dell’East Blue issando bandiera bianca e attaccando chiunque si avvicinasse. La nave con cui arriva al Baratie è ridotta a un relitto. Appena rimesso in piedi, pretende per sé il ristorante che gli ha dato da mangiare.',
        en: 'He built the largest fleet in the East Blue by running up a white flag and attacking whoever came close. The ship he reaches the Baratie in is a wreck. The moment he is back on his feet, he claims the restaurant that fed him for himself.',
      },
      status: [{ episode: 22, chapter: 50, value: 'alive' }],
      affiliation: [
        {
          episode: 22,
          chapter: 50,
          factions: ['krieg-pirates'],
          value: {
            it: 'Pirati di Creek, ammiraglio di una flotta di cinquanta navi',
            en: 'Krieg Pirates, admiral of a fifty-ship armada',
          },
        },
        // Chapter 66 / episode 29: Gin knocks him out and the crew retreats
        // in the Baratie's boat (chapter 67).
        {
          episode: 29,
          chapter: 67,
          factions: ['krieg-pirates'],
          value: {
            it: 'Pirati di Creek, ammiraglio; sconfitto, in fuga',
            en: 'Krieg Pirates, admiral; defeated, fled',
          },
        },
      ],
      origin: [{ episode: 22, value: EAST_BLUE }],
      epithet: [
        {
          episode: 22,
          value: { it: 'Creek il Traditore', en: 'Foul Play Krieg' },
        },
      ],
      bounty: [{ episode: 45, value: 17_000_000 }],
    },
    'pearl': {
      relationships: eastBlueRelationships.pearl,
      role: {
        it: 'Scudo dei Pirati di Creek',
        en: 'Shield of the Krieg Pirates',
      },
      log: {
        it: 'Porta due grandi piastre di ferro, una sul petto e una sulla schiena, e uno scudo più piccolo su ogni pugno, e sostiene di non aver mai perso una goccia di sangue in battaglia. È il vanto dei Pirati di Creek, quello che mandano avanti quando serve un muro. Se però vede il proprio sangue perde la testa, e allora incendia tutto quello che ha intorno senza guardare chi ci sia in mezzo.',
        en: 'He wears two great iron plates, one on his chest and one on his back, and a smaller shield on each fist, and claims he has never lost a drop of blood in battle. He is the Krieg crew’s boast, the one they send forward when a wall is needed. The moment he sees his own blood, though, he loses his head and sets fire to everything around him without looking at who is in the way.',
      },
      status: [{ episode: 25, chapter: 58, value: 'alive' }],
      affiliation: [
        {
          episode: 25,
          chapter: 58,
          factions: ['krieg-pirates'],
          value: {
            it: 'Pirati di Creek, scudo imbattuto',
            en: 'Krieg Pirates, unbeaten shield',
          },
        },
      ],
      epithet: [
        { episode: 25, value: { it: 'Muro di Ferro', en: 'Iron Wall' } },
      ],
    },
    'dracule-mihawk': {
      chronicle: eastBlueChronicles['dracule-mihawk'],
      relationships: eastBlueRelationships['dracule-mihawk'],
      role: {
        it: 'Lo spadaccino più forte del mondo',
        en: 'The strongest swordsman in the world',
      },
      log: {
        it: 'Si dice che sia lo spadaccino più forte del mondo. Ha distrutto una flotta pirata di cinquanta navi nella Rotta Maggiore, poi ha seguito il suo ultimo galeone fin nell’East Blue solo per ammazzare il tempo e l’ha tagliato in due accanto al Baratie. Arriva su una piccola barca e porta un’enorme spada nera; quando uno dei pirati gli spara, con quella devia i proiettili. A uno sconosciuto con tre spade che gli chiede se è stato lui a tagliare la nave e lo sfida, risponde che un vero spadaccino vedrebbe la differenza fra loro due senza bisogno di incrociare le lame, e gli chiede se la sfida nasce dalla convinzione o dall’ignoranza.',
        en: 'He is said to be the greatest swordsman in the world. He wrecked a pirate fleet of fifty ships in the Grand Line, then followed its last galleon into the East Blue only to kill time and cut it in two beside the Baratie. He arrives in a small boat and carries a huge black sword; when one of the pirates fires at him, he turns the bullets aside with it. To a stranger with three swords who asks whether he cut the ship and challenges him, he answers that a true swordsman would see the difference between them without crossing blades, and asks whether the challenge comes from conviction or from ignorance.',
      },
      status: [{ episode: 24, chapter: 50, value: 'alive' }],
      affiliation: [
        // Yosaku names him among the Warlords at 31 (chapter 69).
        {
          episode: 31,
          chapter: 69,
          factions: ['warlords'],
          value: { it: 'Flotta dei Sette', en: 'Seven Warlords of the Sea' },
        },
        // The Warlord system is abolished at 957 (chapter 956).
        {
          episode: 957,
          chapter: 956,
          value: {
            it: 'Ex membro della Flotta dei Sette',
            en: 'Former Warlord',
          },
        },
        // Kid's poster puts him in Cross Guild at 1083 (chapter 1056).
        {
          episode: 1083,
          chapter: 1056,
          factions: ['cross-guild'],
          value: { it: 'Cross Guild', en: 'Cross Guild' },
        },
      ],
      epithet: [
        { episode: 24, value: { it: 'Occhi di Falco', en: 'Hawk-Eye' } },
      ],
      bounty: [{ episode: 1086, value: 3_590_000_000 }],
    },
    'arlong': {
      chronicle: eastBlueChronicles.arlong,
      relationships: eastBlueRelationships.arlong,
      role: {
        it: 'Capitano dei Pirati di Arlong',
        en: 'Captain of the Arlong Pirates',
      },
      log: {
        it: 'Ha costruito un parco sul mare e paga un ufficiale della Marina, che prende i soldi e riparte prima che qualcuno riconosca la sua nave. I suoi uomini hanno devastato un villaggio dell’isola. Considera gli uomini una specie inferiore e lo ripete come si ripete un dato di fatto. Tiene nella sua ciurma una ragazza umana che disegna le mappe per lui, e la chiama la sua cartografa.',
        en: 'He built a park on the water and pays a Marine officer, who takes the money and leaves before anyone recognises his ship. His men have wrecked a village on the island. He holds humans to be a lesser species and says so the way a man states a fact. He keeps a human girl in his crew who draws his maps for him, and calls her his cartographer.',
      },
      status: [
        { episode: 31, chapter: 71, value: 'alive' },
        // Episode 387 adapts chapter 492, where Hatchan says the Marines
        // arrested Arlong and the rest of the crew, and only he escaped.
        { episode: 387, chapter: 492, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 31,
          chapter: 71,
          factions: ['arlong-pirates'],
          value: {
            it: 'Pirati di Arlong, capitano',
            en: 'Arlong Pirates, captain',
          },
        },
        // The anime never shows the arrest; Hatchan first tells it at 387,
        // the same scene as the status.
        { episode: 387, chapter: 492, value: ARRESTED },
        ...inTheSunPirates(ARRESTED),
      ],
      // Told in Jinbe's flashback (ch 621, ep 540): nothing in the Arlong Park
      // arc ties him to the island.
      origin: [
        {
          episode: 540,
          chapter: 621,
          place: 'fish-man-island',
          value: FISH_MAN_ISLAND,
        },
      ],
      epithet: [
        { episode: 31, value: { it: 'Dente di Sega', en: 'Saw-Tooth' } },
      ],
      bounty: [{ episode: 31, value: 20_000_000 }],
    },
    'hatchan': {
      chronicle: eastBlueChronicles.hatchan,
      relationships: eastBlueRelationships.hatchan,
      role: [
        {
          episode: 31,
          chapter: 74,
          value: {
            it: 'Membro dei Pirati di Arlong',
            en: 'Arlong Pirates crewman',
          },
        },
        // The cover of chapter 183, as his affiliation says.
        {
          episode: 111,
          chapter: 183,
          source: 'chapter',
          value: {
            it: 'Ex membro dei Pirati di Arlong',
            en: 'Former Arlong Pirates crewman',
          },
        },
        // Camie’s friend who makes takoyaki at Sabaody. Chapter 491 tells of him
        // without saying who he is; the crew recognises him in chapter 492.
        {
          episode: 386,
          chapter: 492,
          value: { it: 'Venditore di takoyaki', en: 'Takoyaki seller' },
        },
      ],
      log: {
        it: 'Arlong lo manda a riaccompagnare alla nave un capitano della Marina, e lui gli ride in faccia perché sembra un topo. Quando Arlong gli dice di tenere a freno la lingua, chiede subito scusa.',
        en: 'Arlong sends him to see a Marine captain back to his ship, and he laughs that the captain’s face looks like a mouse’s. When Arlong tells him to watch his tongue, he apologises at once.',
      },
      status: [
        { episode: 31, value: 'alive' },
        // Caught by Macro's crew in chapter 491, but identified in 492; episode
        // 386. Freed by Zoro in chapter 493, episode 388.
        { episode: 386, chapter: 492, value: 'captured' },
        { episode: 388, chapter: 493, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 31,
          chapter: 74,
          factions: ['arlong-pirates'],
          value: { it: 'Pirati di Arlong', en: 'Arlong Pirates' },
        },
        // He calls himself one of the crew's top officers in 33. The manga
        // says so in a caption in chapter 69; pin at his record’s chapter, 74.
        {
          episode: 33,
          chapter: 74,
          factions: ['arlong-pirates'],
          value: ARLONG_OFFICER,
        },
        // The cover of chapter 183, which the anime does not adapt: he leaves his
        // pirate days behind.
        {
          episode: 111,
          chapter: 183,
          source: 'chapter',
          value: {
            it: 'Ha lasciato la vita da pirata',
            en: 'Left the pirate life',
          },
        },
        // No arrest entry: at 387 (chapter 492) he says the Marines took the
        // crew and he got away.
        { episode: 386, chapter: 492, value: TAKOYAKI_SELLER },
        ...inTheSunPirates(TAKOYAKI_SELLER),
      ],
      // He calls himself the number-two swordsman on Fish-Man Island in ch 84,
      // ep 39.
      origin: [
        {
          episode: 39,
          chapter: 84,
          place: 'fish-man-island',
          value: FISH_MAN_ISLAND,
        },
      ],
    },
    'kuroobi': {
      relationships: eastBlueRelationships.kuroobi,
      role: {
        it: 'Ufficiale dei Pirati di Arlong',
        en: 'Arlong Pirates officer',
      },
      log: {
        it: 'Quando Zoro si libera, sospetta che sia stata Nami a lasciarlo andare. Ha frugato nella sua stanza e trovato una mappa dell’isola con Coconut Village segnato, e la mostra ad Arlong. Quando una nave da guerra della Marina viene ad attaccare il parco, esce con Octy e Pciù e la affonda.',
        en: 'When Zoro gets free, he suspects Nami of letting him go. He has searched her room and found a map of the island with Cocoyasi Village marked on it, and he shows it to Arlong. When a Marine warship comes to attack the park, he goes out with Hatchan and Chew and sinks it.',
      },
      status: [
        { episode: 36, chapter: 75, value: 'alive' },
        // Episode 387 adapts chapter 492, where Hatchan says the Marines
        // arrested Arlong and the rest of the crew, and only he escaped.
        { episode: 387, chapter: 492, value: 'imprisoned' },
      ],
      // The ch. 75 caption that names him calls him an officer.
      affiliation: [
        {
          episode: 36,
          chapter: 75,
          factions: ['arlong-pirates'],
          value: ARLONG_OFFICER,
        },
        // Hatchan says that the Marines took Arlong and the rest of the crew.
        { episode: 387, chapter: 492, value: ARRESTED },
        ...inTheSunPirates(ARRESTED),
      ],
    },
    'chew': {
      relationships: eastBlueRelationships.chew,
      role: { it: 'Membro dei Pirati di Arlong', en: 'Arlong Pirates crewman' },
      log: {
        it: 'Intercala quello che dice con lo schiocco di un bacio. Dopo che Usop ha attaccato Arlong, è lui a catturarlo e a portarlo ad Arlong Park davanti al suo capitano. Quando Usop sostiene di non sapere dove sia Zoro, gli dice di smetterla con le bugie: ha attaccato Arlong, e ormai nessuno può salvarlo.',
        en: 'He punctuates what he says with a kissing sound. After Usopp attacks Arlong, he is the one who catches him and brings him into Arlong Park to his captain. When Usopp says he doesn’t know where Zoro is, he tells him to stop lying: he attacked Arlong, and nobody can save him now.',
      },
      status: [
        { episode: 33, chapter: 75, value: 'alive' },
        // Episode 387 adapts chapter 492, where Hatchan says the Marines
        // arrested Arlong and the rest of the crew, and only he escaped.
        { episode: 387, chapter: 492, value: 'imprisoned' },
      ],
      affiliation: [
        {
          episode: 33,
          chapter: 75,
          factions: ['arlong-pirates'],
          value: { it: 'Pirati di Arlong', en: 'Arlong Pirates' },
        },
        // The crew call the three of them their officers in 34, and a
        // caption in ch. 75 says so.
        {
          episode: 34,
          chapter: 75,
          factions: ['arlong-pirates'],
          value: ARLONG_OFFICER,
        },
        // Hatchan says that the Marines took Arlong and the rest of the crew.
        { episode: 387, chapter: 492, value: ARRESTED },
        ...inTheSunPirates(ARRESTED),
      ],
    },
    'nojiko': {
      chronicle: eastBlueChronicles.nojiko,
      relationships: eastBlueRelationships.nojiko,
      role: { it: 'Sorella di Nami', en: 'Nami’s sister' },
      log: {
        it: 'Coltiva mandarini nella casa dove lei e Nami sono cresciute, allevate da un genitore adottivo che ora non c’è più. Tra le rovine di Gosa stende Usop prima che si metta contro un uomo-pesce, perché chi li sfida viene ucciso. Poi gli racconta che Nami è sua sorella adottiva e una dei capi dei Pirati di Arlong, e che il villaggio compra la propria vita da Arlong pagando un tributo ogni mese.',
        en: 'She grows mandarins in the house where she and Nami grew up, brought up by a foster parent who has since died. In the ruins of Gosa she knocks Usopp out before he can take on a fish-man, because anyone who fights them is killed. Then she tells him that Nami is her adopted sister and one of the leaders of the Arlong Pirates, and that the village buys its life from Arlong with a tribute every month.',
      },
      status: [{ episode: 32, value: 'alive' }],
      affiliation: [
        {
          episode: 32,
          value: {
            it: 'Coltivatrice di mandarini; sorella di Nami',
            en: 'Mandarin grower; Nami’s sister',
          },
        },
      ],
      origin: [
        {
          episode: 32,
          chapter: 77,
          place: 'cocoyasi-village',
          value: COCOYASI_VILLAGE,
        },
      ],
    },
    'genzo': {
      chronicle: eastBlueChronicles.genzo,
      relationships: eastBlueRelationships.genzo,
      role: { it: 'Poliziotto del villaggio', en: 'Village sheriff' },
      log: {
        it: 'Tiene l’ordine in un paese che non ha più niente da difendere, e il villaggio ha appena pagato il tributo quando arrivano gli uomini-pesce. Porta una girandola sul cappello e non spiega a nessuno perché. Quando Arlong sta per ucciderlo, implora il villaggio di restare in silenzio.',
        en: 'He keeps order in a town with nothing left to defend, and the village has just paid its tribute when the fish-men come. He wears a pinwheel on his cap and explains it to nobody. When Arlong is about to kill him, he begs the villagers to stay quiet.',
      },
      status: [{ episode: 32, value: 'alive' }],
      affiliation: [
        {
          episode: 32,
          value: {
            it: 'Coconut Village, poliziotto',
            en: 'Cocoyasi Village, sheriff',
          },
        },
      ],
      origin: [
        {
          episode: 32,
          chapter: 77,
          place: 'cocoyasi-village',
          value: COCOYASI_VILLAGE,
        },
      ],
    },
    'bell-mere': {
      chronicle: eastBlueChronicles['bell-mere'],
      relationships: eastBlueRelationships['bell-mere'],
      role: {
        it: 'Madre adottiva di Nojiko e Nami',
        en: 'Nojiko’s and Nami’s foster mother',
      },
      log: {
        it: 'Nojiko e Nami sono sorelle adottive, e lei le ha cresciute nella casa tra i mandarini di Coconut Village. Nojiko racconta a Usop che chi le ha adottate è morto, e quando racconta alla ciurma il passato di Nami comincia da Bellmer.',
        en: 'Nojiko and Nami are adopted sisters, and she brought them up in the house among the mandarin trees of Cocoyasi. Nojiko tells Usopp that their foster parent is dead, and when she tells the crew about Nami’s past she starts with Bell-mère.',
      },
      status: [
        // Dead before she is met: Nojiko says their foster parent is dead at
        // 32 (chapter 71), and 34 names her as the woman who raised
        // them. Her death in 36 (chapter 78) is a flashback.
        { episode: 34, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 34,
          value: {
            it: 'Madre adottiva di Nojiko e Nami',
            en: 'Nojiko’s and Nami’s foster mother',
          },
        },
        // Genzo tells Nami she was a Marine at 35 (chapter 77, below the
        // record's own chapter, so the record's chapter gates it).
        {
          episode: 35,
          chapter: 78,
          factions: ['marines'],
          value: {
            it: 'Ex marine; coltivatrice di mandarini, madre di Nami e Nojiko',
            en: 'Former Marine; mandarin grower, Nami’s and Nojiko’s mother',
          },
        },
      ],
      origin: [
        {
          episode: 34,
          chapter: 78,
          place: 'cocoyasi-village',
          value: COCOYASI_VILLAGE,
        },
      ],
    },
    'nezumi': {
      chronicle: eastBlueChronicles.nezumi,
      relationships: eastBlueRelationships.nezumi,
      role: { it: 'Capitano della Marina', en: 'Marine captain' },
      log: {
        it: 'Comanda la sedicesima base e prende regolarmente denaro da Arlong, e la ciurma di Arlong lo chiama un ospite di riguardo. Si presenta nel frutteto di Nami con i soldati in divisa e chiama legge quello che è un saccheggio: per lui il denaro rubato ai pirati ora appartiene al governo.',
        en: 'He commands the sixteenth branch and takes regular payments from Arlong, whose crew call him a valued guest. He arrives at Nami’s orchard with uniformed men and calls a robbery the law: to him, money stolen from pirates now belongs to the government.',
      },
      status: [{ episode: 36, value: 'alive' }],
      affiliation: [
        {
          episode: 36,
          chapter: 84,
          factions: ['marines'],
          value: {
            it: 'Marina, capitano della sedicesima base',
            en: 'Marines, captain of the 16th branch',
          },
        },
      ],
    },
    'momoo': {
      chronicle: eastBlueChronicles.momoo,
      relationships: eastBlueRelationships.momoo,
      role: {
        it: 'Bestia marina dei Pirati di Arlong',
        en: 'Sea beast of the Arlong Pirates',
      },
      log: {
        it: 'Ha raso al suolo Gosa per gli uomini-pesce, lasciandovi solchi profondi. Attirato su una piccola barca dall’odore del pranzo, ha provato a mangiarsi anche il cuoco, è stato battuto due volte ed è stato legato alla prua per trainarla fino all’isola. Richiamato ad Arlong Park, vorrebbe soltanto scappare.',
        en: 'He flattened the town of Gosa for the fish-men and left deep furrows across it. Drawn to a small boat by the smell of lunch, he tried to eat the cook along with the food, was beaten twice and harnessed to tow the boat to the island. Called out again at Arlong Park, all he wants is to run.',
      },
      status: [{ episode: 38, chapter: 82, value: 'alive' }],
      affiliation: [
        {
          episode: 38,
          chapter: 82,
          factions: ['arlong-pirates'],
          value: {
            it: 'Pirati di Arlong, bestia marina',
            en: 'Arlong Pirates, sea beast',
          },
        },
        {
          episode: 524,
          // He flees in harness in chapter 604, and is freed in 605.
          chapter: 605,
          value: {
            it: 'Nessuno: sfuggito ai Pirati di Caribou',
            en: 'Nobody’s: slipped free of the Caribou Pirates',
          },
        },
      ],
      origin: [
        { episode: 38, value: { it: 'Rotta Maggiore', en: 'Grand Line' } },
      ],
    },
    'smoker': {
      chronicle: eastBlueChronicles.smoker,
      relationships: eastBlueRelationships.smoker,
      role: [
        {
          episode: 49,
          chapter: 97,
          value: { it: 'Capitano della Marina', en: 'Marine captain' },
        },
        // He refuses the promotion offered in chapter 212. The rank is first
        // shown in chapter 439 (p. 16), adapted in episode 324.
        {
          episode: 324,
          chapter: 439,
          value: { it: 'Commodoro della Marina', en: 'Marine commodore' },
        },
        {
          episode: 572,
          chapter: 652,
          value: {
            it: 'Viceammiraglio della Marina',
            en: 'Marine vice admiral',
          },
        },
      ],
      log: {
        it: 'È il capitano della Marina al comando della base di Rogue Town, la città dove il Re dei Pirati nacque e fu giustiziato e da cui ogni pirata dell’East Blue parte per la Rotta Maggiore. Nessuno dei pirati che ha inseguito è arrivato al mare aperto: per strada, due di loro si lamentano che ha arrestato il loro capitano e messo fine al loro viaggio.',
        en: 'He is the Marine captain who commands the base at Loguetown, the town where the Pirate King was born and executed and from which every East Blue pirate sets out for the Grand Line. None of the pirates he has chased has reached open water: in the street, two of them complain that he has arrested their captain and ended their voyage.',
      },
      status: [
        { episode: 49, chapter: 97, value: 'alive' },
        // Episode 106 adapts chapter 169: he chases Luffy into the casino and
        // falls into Crocodile’s seastone cage with the crew (p. 7) (#2160).
        { episode: 106, chapter: 169, value: 'captured' },
        // Episode 109 adapts chapter 176: Mr. 3’s wax key opens the cage.
        { episode: 109, chapter: 176, value: 'alive' },
        // Episode 599 adapts chapter 673: six prisoners in Caesar’s cage. They
        // are tied up from 598/672; the step waits for the story (#2294).
        { episode: 599, chapter: 673, value: 'captured' },
        // Episode 603 adapts chapter 677: the six get out.
        { episode: 603, chapter: 677, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 49,
          chapter: 97,
          factions: ['marines'],
          value: { it: 'Marina, capitano', en: 'Marines, captain' },
        },
        // Ch 439 p. 16 / ep 324, as his role: he refused the chapter 212
        // promotion, and chapter 217 still lists him as captain.
        {
          episode: 324,
          chapter: 439,
          factions: ['marines'],
          value: { it: 'Marina, commodoro', en: 'Marines, commodore' },
        },
        // Captioned at G-5 at 572 (chapter 652).
        {
          episode: 572,
          chapter: 652,
          factions: ['marines'],
          value: { it: 'Marina, viceammiraglio', en: 'Marines, vice admiral' },
        },
      ],
      epithet: [
        { episode: 49, value: { it: 'Cacciatore Bianco', en: 'White Hunter' } },
      ],
      devilFruit: [{ episode: 53, chapter: 100, value: ['smoke-smoke-fruit'] }],
    },
    'tashigi': {
      chronicle: eastBlueChronicles.tashigi,
      relationships: eastBlueRelationships.tashigi,
      role: [
        {
          episode: 49,
          chapter: 99,
          value: { it: 'Sergente della Marina', en: 'Marine sergeant' },
        },
        // Smoker refuses their promotion in chapter 212. A subordinate first
        // addresses her by her new rank, ensign, in chapter 439 (p. 16),
        // adapted in episode 324. The wiki's summary of that chapter says
        // sergeant, the English edition's word for her old rank (#2151).
        {
          episode: 324,
          chapter: 439,
          value: { it: 'Guardiamarina della Marina', en: 'Marine ensign' },
        },
        {
          episode: 572,
          chapter: 652,
          value: { it: 'Capitano della Marina', en: 'Marine captain' },
        },
      ],
      log: {
        it: 'Serve a Rogue Town agli ordini di un capitano che fuma due sigari alla volta, e lo segue con una katana al fianco. Riconosce una spada pregiata a colpo d’occhio e si è messa in testa di strapparle tutte alle mani sbagliate. Cade, perde gli occhiali e chiede scusa.',
        en: 'She serves at Loguetown under a captain who smokes two cigars at once, and follows him with a katana at her side. She knows a fine sword at a glance and has decided to take every one of them out of the wrong hands. She trips, loses her glasses and apologises.',
      },
      status: [
        { episode: 49, value: 'alive' },
        // Episode 599 adapts chapter 673: six prisoners in Caesar’s cage. They
        // are tied up from 598/672; the step waits for the story (#2294).
        { episode: 599, chapter: 673, value: 'captured' },
        // Episode 603 adapts chapter 677: the six get out.
        { episode: 603, chapter: 677, value: 'alive' },
      ],
      affiliation: [
        {
          episode: 49,
          chapter: 99,
          factions: ['marines'],
          value: {
            it: 'Marina, sergente maggiore agli ordini di Smoker',
            en: 'Marines, sergeant major under Smoker',
          },
        },
        // Ch 439 p. 16 / ep 324, as her role.
        {
          episode: 324,
          chapter: 439,
          factions: ['marines'],
          value: { it: 'Marina, guardiamarina', en: 'Marines, ensign' },
        },
        // Captioned at G-5 at 572 (chapter 652).
        {
          episode: 572,
          chapter: 652,
          factions: ['marines'],
          value: { it: 'Marina, capitano', en: 'Marines, captain' },
        },
      ],
    },
    'monkey-d-dragon': {
      chronicle: eastBlueChronicles['monkey-d-dragon'],
      relationships: eastBlueRelationships['monkey-d-dragon'],
      role: {
        it: 'Capo dell’Armata Rivoluzionaria',
        en: 'Head of the Revolutionary Army',
      },
      log: {
        it: 'Garp si lascia scappare il suo nome, davanti a un nipote che non sapeva nemmeno di avere un padre: è a capo dell’Armata Rivoluzionaria ed è l’uomo più ricercato dal Governo Mondiale. A Rogue Town, sotto la pioggia, Smoker aveva già battuto Rufy quando un incappucciato ha fermato il marine, e Rufy è riuscito a scappare. L’incappucciato era lui.',
        en: 'Garp lets his name slip, in front of a grandson who did not know he had a father at all: he leads the Revolutionary Army and is the man the World Government wants most. At Loguetown, in the rain, Smoker had already beaten Luffy when a hooded figure stopped the Marine, and Luffy got away. The figure was Dragon.',
      },
      status: [{ episode: 314, value: 'alive' }],
      affiliation: [
        {
          episode: 314,
          chapter: 432,
          factions: ['revolutionary-army'],
          value: {
            it: 'Armata Rivoluzionaria, comandante supremo',
            en: 'Revolutionary Army, supreme commander',
          },
        },
        {
          episode: 1131,
          chapter: 1097,
          factions: ['revolutionary-army'],
          formerFactions: ['marines'],
          value: DRAGON_ONCE_A_MARINE,
        },
        // A recruit in chapter 1159; he quits in chapter 1166.
        ...reopened(DRAGON_ONCE_A_MARINE, {
          group: 'marines',
          chapters: [1159, 1166],
          kept: ['revolutionary-army'],
        }),
      ],
      epithet: [
        {
          episode: 314,
          value: { it: 'Il Rivoluzionario', en: 'the Revolutionary' },
        },
      ],
    },
    'lord-of-the-coast': {
      chronicle: eastBlueChronicles['lord-of-the-coast'],
      relationships: eastBlueRelationships['lord-of-the-coast'],
      role: {
        it: 'Re del mare delle acque di Foosha',
        en: 'Sea King of the Foosha coast',
      },
      log: {
        it: 'Vive nelle acque davanti al Villaggio di Foosha e sale in superficie per qualunque cosa ci cada dentro. Dieci anni fa ha inghiottito Higuma con tutta la barca, si è lanciato sul bambino che stava annegando, si è preso invece il braccio sinistro di Shanks ed è fuggito davanti a un solo sguardo. Quando quel bambino, ormai diciassettenne, esce in barca dallo stesso porto, riemerge, e un solo pugno di gomma lo stende sull’acqua.',
        en: 'It lives in the waters off Foosha Village and rises for anything that falls into them. Ten years ago it swallowed Higuma and his rowboat whole, went for the drowning boy next, took Shanks’s left arm instead, and fled from a single look. When that boy, now seventeen, rows out of the same harbour, it rises again, and one rubber punch lays it out on the water.',
      },
      status: [{ episode: 504, value: 'alive' }],
      affiliation: [
        {
          episode: 504,
          value: {
            it: 'Nessuna: le acque del Villaggio di Foosha',
            en: 'None: the waters off Foosha Village',
          },
        },
      ],
    },
  },
}
