import type { Story, Timeline } from '~/data/types'

import { ATTACKS_SCENES } from './chamber-of-secrets-attacks.scenes'
import { FIRST_STORY_SCENES } from './chamber-of-secrets-first-story.scenes'
import { OPENING_SCENES } from './chamber-of-secrets-opening.scenes'
import { NOT_SHOWN } from './saga'

/**
 * The scenes of the last chapters of the second story.
 * A scene several characters share links none of them; what the film tells in
 * another way is left out of it, or waits for an entry with no `film`.
 */
const ENDING_SCENES = {
  PENELOPE: {
    title: { en: 'Percy’s secret', it: 'Il segreto di Percy' },
    body: {
      en: '[[ginny-weasley|Ginny]] tells her brothers what [[percy-weasley|Percy]] has been hiding. He has a girlfriend, Penelope Clearwater, a Ravenclaw prefect. He wrote to her all last summer, and has been meeting her in secret at school. When she was found petrified near the library with [[hermione-granger|Hermione]], he was very upset.',
      it: '[[ginny-weasley|Ginny]] racconta ai fratelli che cosa nasconde [[percy-weasley|Percy]]. Ha una ragazza, Penelope Light, prefetto di Corvonero. Le ha scritto per tutta l’estate scorsa, e a scuola la incontra di nascosto. Quando l’hanno trovata pietrificata vicino alla biblioteca insieme a [[hermione-granger|Hermione]], lui ne è rimasto sconvolto.',
    },
  },
  SPIDERS: {
    title: { en: 'Following the spiders', it: 'Seguendo i ragni' },
    body: {
      en: '[[harry-potter|Harry]], Ron and Fang follow the spiders into the Forbidden Forest. They come to Aragog, a spider as big as an elephant, whom [[rubeus-hagrid|Hagrid]] kept hidden at Hogwarts as a student. Aragog says that he is not the monster of the Chamber, and that Hagrid never opened it. The girl who died was found in a bathroom. He does not let his children harm Hagrid, but he lets them have the visitors. The flying car comes out of the trees and carries the three away.',
      it: '[[harry-potter|Harry]], Ron e Thor seguono i ragni nella Foresta Proibita. Arrivano da Aragog, un ragno grande come un elefante, che [[rubeus-hagrid|Hagrid]] da studente teneva nascosto a Hogwarts. Aragog dice di non essere il mostro della Camera, e che Hagrid non l’ha mai aperta. La ragazza morta fu trovata in un bagno. Ai suoi figli non permette di fare del male a Hagrid, ma lascia loro i visitatori. L’auto volante sbuca dagli alberi e porta via tutti e tre.',
    },
  },
  MOSAG: {
    title: { en: 'A wife for Aragog', it: 'Una moglie per Aragog' },
    body: {
      en: '[[aragog|Aragog]] tells [[harry-potter|Harry]] and [[ron-weasley|Ron]] how he came to live in the forest. [[rubeus-hagrid|Hagrid]] went on visiting him there, and even found him a wife, Mosag. Their family has grown so large that hundreds of spiders now live in the hollow around them.',
      it: '[[aragog|Aragog]] racconta a [[harry-potter|Harry]] e [[ron-weasley|Ron]] come è finito a vivere nella foresta. [[rubeus-hagrid|Hagrid]] ha continuato ad andare a trovarlo lì, e gli ha trovato perfino una moglie, Mosag. La loro famiglia è cresciuta tanto che ora centinaia di ragni vivono nella conca intorno a loro.',
    },
  },
  APOLOGY: {
    title: { en: 'Ernie says sorry', it: 'Ernie chiede scusa' },
    body: {
      en: '[[hermione-granger|Hermione]] has been petrified, and Ernie no longer believes that [[harry-potter|Harry]] is behind the attacks. He knows that Harry would never hurt her. In a Herbology lesson he holds out his hand and apologises in front of the others. Harry and [[ron-weasley|Ron]] go on working beside him.',
      it: '[[hermione-granger|Hermione]] è stata pietrificata, ed Ernie non crede più che ci sia [[harry-potter|Harry]] dietro alle aggressioni. Sa che Harry non le farebbe mai del male. Durante una lezione di Erbologia gli tende la mano e si scusa davanti agli altri. Harry e [[ron-weasley|Ron]] continuano a lavorare accanto a lui.',
    },
  },
  PAGE: {
    title: { en: 'The page in her hand', it: 'La pagina nella sua mano' },
    body: {
      en: '[[harry-potter|Harry]] and [[ron-weasley|Ron]] find a page from a library book in Hermione’s closed hand. The monster is a Basilisk, a giant snake. Whoever looks it in the eye dies. The victims only saw it reflected, or through something, and so were petrified. Harry understands snakes, and so only he could hear its voice. On the page Hermione has written one word: pipes.',
      it: '[[harry-potter|Harry]] e [[ron-weasley|Ron]] trovano nella mano chiusa di Hermione la pagina di un libro della biblioteca. Il mostro è un Basilisco, un serpente gigantesco. Chi lo guarda negli occhi muore. Le vittime l’hanno visto solo riflesso, o attraverso qualcosa, e per questo sono rimaste pietrificate. Harry capisce i serpenti, e per questo solo lui ne sentiva la voce. Sulla pagina Hermione ha scritto una parola: tubature.',
    },
  },
  MYRTLE: {
    title: { en: 'How Myrtle died', it: 'Come è morta Mirtilla' },
    body: {
      en: '[[harry-potter|Harry]] asks Myrtle how she died. She was crying in the bathroom because Olive Hornby had teased her about her glasses. She heard a boy’s voice and opened the door to tell him to go away. Then she saw two big yellow eyes, and died. She shows him the sink she saw them near. It is the way into the Chamber of Secrets.',
      it: '[[harry-potter|Harry]] chiede a Mirtilla come è morta. Stava piangendo in bagno perché Olive Hornby l’aveva presa in giro per gli occhiali. Sentì la voce di un ragazzo e aprì la porta per dirgli di andarsene. Poi vide due grandi occhi gialli, e morì. Gli mostra il lavandino vicino a cui li ha visti. È l’ingresso della Camera dei Segreti.',
    },
  },
  TAKEN: {
    title: { en: 'The second message', it: 'La seconda scritta' },
    body: {
      en: 'A new message appears on the wall, under the first one. It says that Ginny’s skeleton will lie in the Chamber of Secrets for ever. The teachers decide to send all the students home. [[ron-weasley|Ron]] and [[harry-potter|Harry]] think they know where the Chamber is, and go to look for her.',
      it: 'Sul muro compare una nuova scritta, sotto la prima. Dice che lo scheletro di Ginny giacerà per sempre nella Camera dei Segreti. Gli insegnanti decidono di mandare a casa tutti gli studenti. [[ron-weasley|Ron]] e [[harry-potter|Harry]] credono di sapere dov’è la Camera, e vanno a cercarla.',
    },
  },
  FRAUD: {
    title: { en: 'The truth about Lockhart', it: 'La verità su Allock' },
    body: {
      en: '[[harry-potter|Harry]] and [[ron-weasley|Ron]] find Lockhart packing his bags. He did none of the things in his books. Other people did them, and he took away their memories. The boys make him come down to the Chamber with them. In the tunnel he takes Ron’s broken wand to do the same to them. The spell backfires on him.',
      it: '[[harry-potter|Harry]] e [[ron-weasley|Ron]] trovano Allock che fa le valigie. Non ha fatto niente di ciò che racconta nei suoi libri. Lo hanno fatto altri, e lui ha cancellato loro la memoria. I ragazzi lo costringono a scendere con loro verso la Camera. Nella galleria Allock prende la bacchetta rotta di Ron per fare lo stesso a loro. L’incantesimo gli si ritorce contro.',
    },
  },
  HEIR: {
    title: { en: 'The boy from the diary', it: 'Il ragazzo del diario' },
    body: {
      en: '[[harry-potter|Harry]] finds Ginny unconscious in the Chamber, with Tom Riddle beside her. Riddle is a memory kept in the diary. Ginny wrote in it for months, and he took control of her: it was she who opened the Chamber, without knowing what she was doing. Now he is growing stronger as she grows weaker. He writes his full name in the air and moves the letters. Tom Riddle is Lord Voldemort.',
      it: '[[harry-potter|Harry]] trova Ginny priva di sensi nella Camera, con Tom Riddle accanto. Riddle è un ricordo conservato nel diario. Ginny ci ha scritto per mesi, e lui ha preso il controllo su di lei: è stata lei ad aprire la Camera, senza sapere che cosa faceva. Ora lui diventa più forte mentre lei si indebolisce. Scrive nell’aria il proprio nome completo e ne sposta le lettere. Tom Riddle è Lord Voldemort.',
    },
  },
  NAME: {
    title: { en: 'The names he was given', it: 'I nomi che gli furono dati' },
    body: {
      en: '[[tom-riddle|Riddle]] tells [[harry-potter|Harry]] why he changed his name. His mother, a witch, called him Tom after his father and Marvolo after his grandfather. His father was a Muggle, and left her before the boy was born, when he found out what she was. Riddle did not want to keep the name of such a man.',
      it: '[[tom-riddle|Riddle]] spiega a [[harry-potter|Harry]] perché ha cambiato nome. Sua madre, una strega, lo chiamò Tom come il padre e Orvoloson come il nonno. Il padre era un Babbano, e la lasciò prima che il bambino nascesse, quando scoprì che cosa era. Riddle non voleva tenere il nome di un uomo simile.',
    },
  },
  FANG34: {
    title: { en: 'The fight in the Chamber', it: 'Lo scontro nella Camera' },
    body: {
      en: 'Fawkes flies into the Chamber and brings Harry the Sorting Hat. [[tom-riddle|Riddle]] calls the Basilisk, and Fawkes blinds it. Harry pulls a sword out of the hat and drives it through the roof of the snake’s mouth. The Basilisk dies, but one of its teeth has gone into his arm, and the poison is deadly. Fawkes’s tears heal the wound. It is with that tooth that Harry destroys the diary. Riddle disappears, and [[ginny-weasley|Ginny]] wakes up.',
      it: 'Fanny entra in volo nella Camera e porta a Harry il Cappello Parlante. [[tom-riddle|Riddle]] chiama il Basilisco, e Fanny lo acceca. Harry estrae una spada dal cappello e la conficca nel palato del serpente. Il Basilisco muore, ma un suo dente è entrato nel braccio di Harry, e il veleno è mortale. Le lacrime di Fanny guariscono la ferita. È con quel dente che Harry distrugge il diario. Riddle scompare, e [[ginny-weasley|Ginny]] si sveglia.',
    },
  },
  FORGETS: {
    title: { en: 'Lockhart forgets', it: 'Allock dimentica' },
    body: {
      en: 'The spell that Lockhart cast with [[ron-weasley|Ron]]’s broken wand was meant to take away the boys’ memories. It has taken his own. He does not know who he is or where he is, and he asks Ron if he lives down there in the tunnel. Ron tells him that he does not.',
      it: 'L’incantesimo che Allock ha lanciato con la bacchetta rotta di [[ron-weasley|Ron]] doveva cancellare la memoria ai due ragazzi. Ha cancellato la sua. Non sa chi è né dove si trova, e chiede a Ron se abita laggiù, nella galleria. Ron gli risponde di no.',
    },
  },
  WAKES: {
    title: { en: 'Out of the Chamber', it: 'Fuori dalla Camera' },
    body: {
      en: '[[harry-potter|Harry]] has destroyed the diary, and Riddle has vanished with it. Ginny wakes up on the floor of the Chamber. She is frightened, and tells Harry that she never meant to do what she did. He takes her back to [[ron-weasley|Ron]], who is waiting in the tunnel. Then [[fawkes|Fawkes]] carries them all up to the school.',
      it: '[[harry-potter|Harry]] ha distrutto il diario, e Riddle è svanito insieme a quello. Ginny si sveglia sul pavimento della Camera. È spaventata, e dice a Harry che non voleva fare quello che ha fatto. Lui la riporta da [[ron-weasley|Ron]], che aspetta nella galleria. Poi [[fawkes|Fanny]] li riporta tutti in volo nella scuola.',
    },
  },
  SWORD: {
    title: { en: 'The name on the sword', it: 'Il nome sulla spada' },
    body: {
      en: 'Harry is afraid that he belongs in Slytherin, because he is like [[tom-riddle|Riddle]] in many ways. Dumbledore reminds him that he asked the hat not to put him there. He tells him that what people choose counts for more than what they can do. He makes Harry look at the sword. Godric Gryffindor’s name is engraved on it, and the hat gives it only to someone who belongs in his house.',
      it: 'Harry teme che il suo posto sia a Serpeverde, perché somiglia a [[tom-riddle|Riddle]] in molte cose. Silente gli ricorda che ha chiesto al cappello di non mandarlo lì. Gli dice che le scelte di una persona contano più delle sue capacità. Gli fa guardare la spada. C’è inciso il nome di Godric Grifondoro, e il cappello la dà solo a chi appartiene alla sua casa.',
    },
  },
  SOCK: {
    title: { en: 'Dobby’s sock', it: 'Il calzino di Dobby' },
    body: {
      en: 'Lucius storms in while [[harry-potter|Harry]] is with [[albus-dumbledore|Dumbledore]]. Dobby is with him, because Dobby is his servant. Harry has understood that Lucius put the diary among [[ginny-weasley|Ginny]]’s things in the bookshop. He hands the diary back to him together with one of his own socks. Without meaning to, Lucius passes the sock on to Dobby. A house-elf whose master gives him clothes is free. Lucius goes for Harry, and Dobby throws him back.',
      it: 'Lucius irrompe mentre [[harry-potter|Harry]] è con [[albus-dumbledore|Silente]]. Con lui c’è Dobby, che è il suo servo. Harry ha capito che è stato Lucius a mettere il diario tra le cose di [[ginny-weasley|Ginny]], in libreria. Glielo restituisce insieme a uno dei propri calzini. Senza volerlo, Lucius fa arrivare il calzino a Dobby. Un elfo domestico a cui il padrone dà un indumento è libero. Lucius si avventa su Harry, e Dobby lo respinge.',
    },
  },
  RETURN: {
    title: { en: 'Hagrid comes back', it: 'Hagrid ritorna' },
    body: {
      en: 'The petrified students have been cured, and the whole school is at a feast in the Great Hall. Hagrid walks in late, free again. It is known now that he never opened the Chamber of Secrets. He goes up to [[harry-potter|Harry]], [[ron-weasley|Ron]] and [[hermione-granger|Hermione]], who did the most to prove it.',
      it: 'Gli studenti pietrificati sono guariti, e tutta la scuola è a un banchetto nella Sala Grande. Hagrid arriva in ritardo, di nuovo libero. Ora si sa che non ha mai aperto la Camera dei Segreti. Va da [[harry-potter|Harry]], [[ron-weasley|Ron]] e [[hermione-granger|Hermione]], che più di tutti hanno contribuito a provarlo.',
    },
  },
} satisfies Record<string, Story>

/**
 * The dated stories of the characters the second story files, and what it adds
 * to the first story's. Each entry gives the chapter, counted on from book 1,
 * that has told all of it, and a `film` only where that film tells every
 * sentence too. The page behind each: scripts/chronicle-sources-potter-chamber.mjs.
 */
export const chamberOfSecretsChronicles = {
  'james-potter': [
    { episode: 1, chapter: 1, film: 1, value: FIRST_STORY_SCENES.POTTERS },
  ],
  'lily-potter': [
    { episode: 1, chapter: 1, film: 1, value: FIRST_STORY_SCENES.POTTERS },
    { ...NOT_SHOWN, chapter: 17, film: 1, value: FIRST_STORY_SCENES.LOVE },
  ],
  'madam-malkin': [{ episode: 2, chapter: 5, value: FIRST_STORY_SCENES.ROBES }],
  'bill-weasley': [
    {
      episode: 2,
      chapter: 6,
      source: 'episode',
      value: FIRST_STORY_SCENES.BROTHERS_SHOW,
    },
    { ...NOT_SHOWN, chapter: 6, value: FIRST_STORY_SCENES.BROTHERS },
  ],
  'charlie-weasley': [
    {
      episode: 2,
      chapter: 6,
      source: 'episode',
      value: FIRST_STORY_SCENES.BROTHERS_SHOW,
    },
    { ...NOT_SHOWN, chapter: 6, value: FIRST_STORY_SCENES.BROTHERS },
    { ...NOT_SHOWN, chapter: 14, value: FIRST_STORY_SCENES.DRAGON },
  ],
  'scabbers': [{ episode: 2, chapter: 6, value: FIRST_STORY_SCENES.RAT }],
  'sorting-hat': [
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: FIRST_STORY_SCENES.SORTING_SHOW,
    },
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
  ],
  'fat-lady': [
    {
      episode: 2,
      chapter: 7,
      source: 'episode',
      value: FIRST_STORY_SCENES.FATLADY_SHOW,
    },
    { ...NOT_SHOWN, chapter: 7, film: 1, value: FIRST_STORY_SCENES.PASSWORD },
    { ...NOT_SHOWN, chapter: 9, value: FIRST_STORY_SCENES.LOCKEDOUT },
  ],
  'hedwig': [
    {
      episode: 2,
      chapter: 20,
      source: 'episode',
      value: OPENING_SCENES.HEDWIG_SHOW,
    },
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.RESCUE },
  ],
  'mr-granger': [
    {
      episode: 2,
      chapter: 21,
      source: 'episode',
      value: OPENING_SCENES.GRANGERS_SHOW,
    },
    { ...NOT_SHOWN, chapter: 21, film: 2, value: OPENING_SCENES.BOOKSHOP },
  ],
  'mrs-granger': [
    {
      episode: 2,
      chapter: 21,
      source: 'episode',
      value: OPENING_SCENES.GRANGERS_SHOW,
    },
    { ...NOT_SHOWN, chapter: 21, film: 2, value: OPENING_SCENES.BOOKSHOP },
  ],
  'miranda-goshawk': [
    { ...NOT_SHOWN, chapter: 5, value: FIRST_STORY_SCENES.BOOKLIST },
  ],
  'cornelius-fudge': [
    { ...NOT_SHOWN, chapter: 5, value: FIRST_STORY_SCENES.MINISTER },
    { ...NOT_SHOWN, chapter: 31, film: 2, value: ATTACKS_SCENES.ARREST },
  ],
  'lee-jordan': [
    { ...NOT_SHOWN, chapter: 6, value: FIRST_STORY_SCENES.SPIDERBOX },
    { ...NOT_SHOWN, chapter: 11, value: FIRST_STORY_SCENES.COMMENTARY },
  ],
  'hannah-abbott': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
    { ...NOT_SHOWN, chapter: 28, value: ATTACKS_SCENES.RUMOUR },
  ],
  'susan-bones': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
  ],
  'terry-boot': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
    { ...NOT_SHOWN, chapter: 28, value: ATTACKS_SCENES.PAIRS },
  ],
  'lavender-brown': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
    { ...NOT_SHOWN, chapter: 10, value: FIRST_STORY_SCENES.CRYING },
  ],
  'millicent-bulstrode': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
    { ...NOT_SHOWN, chapter: 28, value: ATTACKS_SCENES.PAIRS },
  ],
  'justin-finch-fletchley': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
    { ...NOT_SHOWN, chapter: 23, value: OPENING_SCENES.HERBOLOGY },
    { ...NOT_SHOWN, chapter: 28, film: 2, value: ATTACKS_SCENES.DOUBLE },
  ],
  'seamus-finnigan': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.SORTING },
    { ...NOT_SHOWN, chapter: 11, value: FIRST_STORY_SCENES.COMMENTARY },
  ],
  'nearly-headless-nick': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.GHOSTS },
    { ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.DEATHDAY },
    { ...NOT_SHOWN, chapter: 28, film: 2, value: ATTACKS_SCENES.DOUBLE },
  ],
  'bloody-baron': [
    { ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.GHOSTS },
  ],
  'fat-friar': [{ ...NOT_SHOWN, chapter: 7, value: FIRST_STORY_SCENES.GHOSTS }],
  'mrs-norris': [
    { ...NOT_SHOWN, chapter: 9, value: FIRST_STORY_SCENES.LOCKEDOUT },
    { ...NOT_SHOWN, chapter: 25, film: 2, value: OPENING_SCENES.HALLOWEEN },
  ],
  'madam-hooch': [
    { ...NOT_SHOWN, chapter: 9, film: 1, value: FIRST_STORY_SCENES.FLYING },
  ],
  'parvati-patil': [
    { ...NOT_SHOWN, chapter: 9, value: FIRST_STORY_SCENES.TAUNTS },
    { ...NOT_SHOWN, chapter: 10, value: FIRST_STORY_SCENES.CRYING },
  ],
  'pansy-parkinson': [
    { ...NOT_SHOWN, chapter: 9, value: FIRST_STORY_SCENES.TAUNTS },
  ],
  'madam-pomfrey': [
    { ...NOT_SHOWN, chapter: 9, value: FIRST_STORY_SCENES.WRIST },
    { ...NOT_SHOWN, chapter: 27, film: 2, value: ATTACKS_SCENES.BONES },
  ],
  'oliver-wood': [
    { ...NOT_SHOWN, chapter: 9, film: 1, value: FIRST_STORY_SCENES.NEWSEEKER },
    { ...NOT_SHOWN, chapter: 11, film: 1, value: FIRST_STORY_SCENES.MATCH },
    { ...NOT_SHOWN, chapter: 24, film: 2, value: OPENING_SCENES.SLUGS },
  ],
  'angelina-johnson': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: FIRST_STORY_SCENES.MATCH },
  ],
  'alicia-spinnet': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: FIRST_STORY_SCENES.MATCH },
  ],
  'katie-bell': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: FIRST_STORY_SCENES.MATCH },
  ],
  'marcus-flint': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: FIRST_STORY_SCENES.MATCH },
    { ...NOT_SHOWN, chapter: 24, film: 2, value: OPENING_SCENES.SLUGS },
  ],
  'adrian-pucey': [
    { ...NOT_SHOWN, chapter: 11, film: 1, value: FIRST_STORY_SCENES.MATCH },
  ],
  'dean-thomas': [
    { ...NOT_SHOWN, chapter: 11, value: FIRST_STORY_SCENES.COMMENTARY },
  ],
  'bletchley': [
    { ...NOT_SHOWN, chapter: 11, value: FIRST_STORY_SCENES.COMMENTARY },
  ],
  'fang': [
    { ...NOT_SHOWN, chapter: 15, film: 1, value: FIRST_STORY_SCENES.FOREST },
    { ...NOT_SHOWN, chapter: 32, film: 2, value: ENDING_SCENES.SPIDERS },
  ],
  'dobby': [
    { ...NOT_SHOWN, chapter: 19, film: 2, value: OPENING_SCENES.WARNING },
    { ...NOT_SHOWN, chapter: 27, film: 2, value: ATTACKS_SCENES.BONES },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.SOCK },
  ],
  'harry-potter': [
    { ...NOT_SHOWN, chapter: 19, film: 2, value: OPENING_SCENES.WARNING },
    { ...NOT_SHOWN, chapter: 25, film: 2, value: OPENING_SCENES.HALLOWEEN },
    { ...NOT_SHOWN, chapter: 28, film: 2, value: ATTACKS_SCENES.DUEL },
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.POLYJUICE },
    { ...NOT_SHOWN, chapter: 30, film: 2, value: ATTACKS_SCENES.DIARY },
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.FANG34 },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.SWORD },
  ],
  'mr-mason': [
    { ...NOT_SHOWN, chapter: 19, film: 2, value: OPENING_SCENES.DINNER },
  ],
  'mrs-mason': [
    { ...NOT_SHOWN, chapter: 19, film: 2, value: OPENING_SCENES.DINNER },
  ],
  'vernon-dursley': [
    { ...NOT_SHOWN, chapter: 19, film: 2, value: OPENING_SCENES.DINNER },
  ],
  'petunia-dursley': [
    { ...NOT_SHOWN, chapter: 19, film: 2, value: OPENING_SCENES.DINNER },
  ],
  'mafalda-hopkirk': [
    { ...NOT_SHOWN, chapter: 19, value: OPENING_SCENES.NOTICE },
  ],
  'ron-weasley': [
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.RESCUE },
    { ...NOT_SHOWN, chapter: 22, film: 2, value: OPENING_SCENES.FLYINGCAR },
    { ...NOT_SHOWN, chapter: 24, film: 2, value: OPENING_SCENES.SLUGS },
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.POLYJUICE },
    { ...NOT_SHOWN, chapter: 32, film: 2, value: ENDING_SCENES.SPIDERS },
  ],
  'fred-weasley': [
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.RESCUE },
  ],
  'george-weasley': [
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.RESCUE },
  ],
  'molly-weasley': [
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.BURROW },
    { ...NOT_SHOWN, chapter: 23, film: 2, value: OPENING_SCENES.HOWLER },
  ],
  'arthur-weasley': [
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.BURROW },
    { ...NOT_SHOWN, chapter: 21, film: 2, value: OPENING_SCENES.BOOKSHOP },
  ],
  'ginny-weasley': [
    { ...NOT_SHOWN, chapter: 20, film: 2, value: OPENING_SCENES.BURROW },
    { ...NOT_SHOWN, chapter: 30, value: ATTACKS_SCENES.VALENTINE },
    { ...NOT_SHOWN, chapter: 33, film: 2, value: ENDING_SCENES.TAKEN },
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.HEIR },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.WAKES },
  ],
  'perkins': [{ ...NOT_SHOWN, chapter: 20, value: OPENING_SCENES.RAIDS }],
  'mundungus-fletcher': [
    { ...NOT_SHOWN, chapter: 20, value: OPENING_SCENES.RAIDS },
  ],
  'mortlake': [{ ...NOT_SHOWN, chapter: 20, value: OPENING_SCENES.RAIDS }],
  'celestina-warbeck': [
    { ...NOT_SHOWN, chapter: 20, value: OPENING_SCENES.RADIO },
  ],
  'errol': [
    { ...NOT_SHOWN, chapter: 20, value: OPENING_SCENES.OLDOWL },
    { ...NOT_SHOWN, chapter: 23, film: 2, value: OPENING_SCENES.HOWLER },
  ],
  'mr-borgin': [{ ...NOT_SHOWN, chapter: 21, value: OPENING_SCENES.KNOCKTURN }],
  'draco-malfoy': [
    { ...NOT_SHOWN, chapter: 21, value: OPENING_SCENES.KNOCKTURN },
    { ...NOT_SHOWN, chapter: 24, film: 2, value: OPENING_SCENES.SLUGS },
    { ...NOT_SHOWN, chapter: 28, film: 2, value: ATTACKS_SCENES.DUEL },
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.POLYJUICE },
  ],
  'gilderoy-lockhart': [
    { ...NOT_SHOWN, chapter: 21, film: 2, value: OPENING_SCENES.BOOKSHOP },
    { ...NOT_SHOWN, chapter: 23, film: 2, value: OPENING_SCENES.PIXIES },
    { ...NOT_SHOWN, chapter: 28, film: 2, value: ATTACKS_SCENES.DUEL },
    { ...NOT_SHOWN, chapter: 30, value: ATTACKS_SCENES.VALENTINE },
    { ...NOT_SHOWN, chapter: 33, film: 2, value: ENDING_SCENES.FRAUD },
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.FORGETS },
  ],
  'lucius-malfoy': [
    { ...NOT_SHOWN, chapter: 21, film: 2, value: OPENING_SCENES.BOOKSHOP },
    { ...NOT_SHOWN, chapter: 31, film: 2, value: ATTACKS_SCENES.ARREST },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.SOCK },
  ],
  'hetty-bayliss': [
    { ...NOT_SHOWN, chapter: 22, film: 2, value: OPENING_SCENES.FLYINGCAR },
  ],
  'angus-fleet': [
    { ...NOT_SHOWN, chapter: 22, film: 2, value: OPENING_SCENES.FLYINGCAR },
  ],
  'professor-sprout': [
    { ...NOT_SHOWN, chapter: 23, film: 2, value: OPENING_SCENES.MANDRAKES },
  ],
  'ogden': [{ ...NOT_SHOWN, chapter: 23, value: OPENING_SCENES.WHISKY }],
  'colin-creevey': [
    { ...NOT_SHOWN, chapter: 23, value: OPENING_SCENES.CAMERA },
    { ...NOT_SHOWN, chapter: 27, film: 2, value: ATTACKS_SCENES.COLIN },
  ],
  'hermione-granger': [
    { ...NOT_SHOWN, chapter: 24, film: 2, value: OPENING_SCENES.SLUGS },
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.POLYJUICE },
    { ...NOT_SHOWN, chapter: 31, film: 2, value: ATTACKS_SCENES.HERMIONE },
    { ...NOT_SHOWN, chapter: 33, film: 2, value: ENDING_SCENES.PAGE },
  ],
  'gladys-gudgeon': [
    { ...NOT_SHOWN, chapter: 24, value: OPENING_SCENES.FANMAIL },
  ],
  'veronica-smethley': [
    { ...NOT_SHOWN, chapter: 24, value: OPENING_SCENES.FANMAIL },
  ],
  'patrick-delaney-podmore': [
    { ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.DEATHDAY },
  ],
  'wailing-widow': [
    { ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.DEATHDAY },
  ],
  'moaning-myrtle': [
    { ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.DEATHDAY },
    { ...NOT_SHOWN, chapter: 33, film: 2, value: ENDING_SCENES.MYRTLE },
  ],
  'peeves': [{ ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.DEATHDAY }],
  'filch': [{ ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.KWIKSPELL }],
  'madam-nettles': [
    { ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.KWIKSPELL },
  ],
  'warlock-prod': [
    { ...NOT_SHOWN, chapter: 25, value: OPENING_SCENES.KWIKSPELL },
  ],
  'godric-gryffindor': [
    { ...NOT_SHOWN, chapter: 26, film: 2, value: OPENING_SCENES.LEGEND },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.SWORD },
  ],
  'salazar-slytherin': [
    { ...NOT_SHOWN, chapter: 26, film: 2, value: OPENING_SCENES.LEGEND },
  ],
  'helga-hufflepuff': [
    { ...NOT_SHOWN, chapter: 26, film: 2, value: OPENING_SCENES.LEGEND },
  ],
  'rowena-ravenclaw': [
    { ...NOT_SHOWN, chapter: 26, film: 2, value: OPENING_SCENES.LEGEND },
  ],
  'professor-binns': [
    { ...NOT_SHOWN, chapter: 26, value: OPENING_SCENES.BINNS },
  ],
  'madam-pince': [
    { ...NOT_SHOWN, chapter: 27, value: ATTACKS_SCENES.PERMISSION },
  ],
  'severus-snape': [
    { ...NOT_SHOWN, chapter: 28, film: 2, value: ATTACKS_SCENES.DUEL },
  ],
  'miss-fawcett': [{ ...NOT_SHOWN, chapter: 28, value: ATTACKS_SCENES.PAIRS }],
  'ernie-macmillan': [
    { ...NOT_SHOWN, chapter: 28, value: ATTACKS_SCENES.RUMOUR },
    { ...NOT_SHOWN, chapter: 32, value: ENDING_SCENES.APOLOGY },
  ],
  'professor-sinistra': [
    { ...NOT_SHOWN, chapter: 28, value: ATTACKS_SCENES.SINISTRA },
  ],
  'fawkes': [
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.ASHES },
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.FANG34 },
  ],
  'albus-dumbledore': [
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.ASHES },
    { ...NOT_SHOWN, chapter: 31, film: 2, value: ATTACKS_SCENES.ARREST },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.SWORD },
  ],
  'crabbe': [
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.POLYJUICE },
  ],
  'goyle': [
    { ...NOT_SHOWN, chapter: 29, film: 2, value: ATTACKS_SCENES.POLYJUICE },
  ],
  'tom-riddle': [
    { ...NOT_SHOWN, chapter: 30, film: 2, value: ATTACKS_SCENES.DIARY },
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.HEIR },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.WAKES },
  ],
  'professor-dippet': [
    { ...NOT_SHOWN, chapter: 30, film: 2, value: ATTACKS_SCENES.DIARY },
  ],
  'rubeus-hagrid': [
    { ...NOT_SHOWN, chapter: 30, film: 2, value: ATTACKS_SCENES.DIARY },
    { ...NOT_SHOWN, chapter: 31, film: 2, value: ATTACKS_SCENES.ARREST },
    { ...NOT_SHOWN, chapter: 35, film: 2, value: ENDING_SCENES.RETURN },
  ],
  'aragog': [
    { ...NOT_SHOWN, chapter: 32, film: 2, value: ENDING_SCENES.SPIDERS },
  ],
  'mosag': [{ ...NOT_SHOWN, chapter: 32, value: ENDING_SCENES.MOSAG }],
  'chamber-monster': [
    { ...NOT_SHOWN, chapter: 33, film: 2, value: ENDING_SCENES.PAGE },
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.FANG34 },
  ],
  'olive-hornby': [
    { ...NOT_SHOWN, chapter: 33, film: 2, value: ENDING_SCENES.MYRTLE },
  ],
  'lord-voldemort': [
    { ...NOT_SHOWN, chapter: 34, film: 2, value: ENDING_SCENES.HEIR },
  ],
  'tom-riddles-father': [
    { ...NOT_SHOWN, chapter: 34, value: ENDING_SCENES.NAME },
  ],
  'marvolo': [{ ...NOT_SHOWN, chapter: 34, value: ENDING_SCENES.NAME }],
  'penelope-clearwater': [
    { ...NOT_SHOWN, chapter: 35, value: ENDING_SCENES.PENELOPE },
  ],
} satisfies Record<string, Timeline<Story>>
