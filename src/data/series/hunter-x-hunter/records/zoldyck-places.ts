import type { PlaceDossier } from '~/data/types'

import type { HunterVocabulary } from './saga'

/** The visited country and mountain; smaller estate locations stay landmarks. */
export const ZOLDYCK_PLACES: Record<string, PlaceDossier<HunterVocabulary>> = {
  'republic-of-padokea': {
    form: 'country',
    filedHere: ['coco-loo'],
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: { it: 'Il monte Kucruu', en: 'Kukuroo Mountain' },
    log: {
      it: 'Gon, Kurapika e Leorio arrivano nel paese in dirigibile per cercare Killua e proseguono in treno verso il monte dove vive. In una cittadina una negoziante capisce che vogliono vedere la tenuta degli Zoldick e consiglia loro il giro in autobus che passa ogni giorno. Sull’autobus la guida, Coco Loo, spiega che il monte è un vulcano circondato da una fitta foresta e che gli Zoldick che ci vivono sono una famiglia di assassini. L’autobus si ferma davanti a un grande muro con un enorme cancello. Due uomini del gruppo si fanno dare dalla guardia la chiave della porticina accanto, sperando in una ricompensa per le foto della famiglia. Poco dopo una mano enorme getta fuori i loro resti, e gli altri turisti scappano. Gon, Kurapika e Leorio restano.',
      en: 'Gon, Kurapika and Leorio arrive in the country by airship to look for Killua, and continue by train towards the mountain where he lives. In a small town a shopkeeper guesses that they want to see the Zoldyck estate and recommends the daily bus tour. On the bus the guide, Coco Loo, explains that the mountain is a volcano surrounded by dense forest, and that the Zoldycks who live on it are a family of assassins. The bus stops at a great wall with a huge gate. Two men on the tour take the key to the small door beside it from the guard, hoping for a reward for photos of the family. Soon a huge hand throws their remains back out, and the other tourists flee. Gon, Kurapika and Leorio stay behind.',
    },
  },
  'kukuroo-mountain': {
    form: 'mountain',
    region: 'mainland',
    arc: 'hunter-exam-arc',
    landmark: {
      it: 'Il grande cancello e il muro che circonda la foresta',
      en: 'The great gate and the wall surrounding the forest',
    },
    log: {
      it: 'La famiglia Zoldick possiede il vulcano spento e tutta la foresta attorno. Il giro turistico si ferma al muro esterno, davanti a un enorme cancello, e la guida dice che nessuno di quelli che entrano ne esce vivo. Accanto al cancello c’è una porticina di servizio, e il cane da guardia della famiglia, che obbedisce solo agli Zoldick, uccide chiunque passi da lì. Zebro, la guardia al cancello, in realtà è lì per pulire dopo il cane. Il vero ingresso è il grande cancello stesso, che mette alla prova chi vuole entrare, e il cane non attacca chi passa da lì. Per aprirlo serve una grande forza: Leorio non riesce a spostarlo, ma Zebro spalanca i primi battenti, che pesano due tonnellate. La casa della famiglia si trova più in alto sulla montagna.',
      en: 'The Zoldyck family owns the dormant volcano and all the forest around it. The tour stops at the outer wall, before a huge gate, and the guide says that no one who goes in comes out alive. Beside the gate is a small service door, and the family’s guard dog, which obeys only the Zoldycks, kills anyone who comes through it. Zebro, the guard at the gate, is really there to clean up after the dog. The real way in is the great gate itself, which tests whoever wants to enter, and the dog does not attack anyone who enters through it. Opening it takes great strength: Leorio cannot move it, but Zebro pushes open its first doors, which weigh two tons. The family house stands farther up the mountain.',
    },
    filedHere: [
      'zebro',
      'mike',
      'seaquant',
      'canary',
      'milluki',
      'zeno',
      'kalluto',
      'gotoh',
      'silva',
      'hishita',
      'alluka-zoldyck',
      'nanika',
      'mitsuba',
      'kasuga',
      'yasuha',
      'muna',
      'tsubone',
      'amane',
    ],
    visits: [
      // Killua asks for Alluka, ch 321 and episode 138.
      {
        episode: 138,
        chapter: 321,
        value: {
          it: 'Killua torna a casa e chiede a suo padre di lasciargli vedere Alluka. Vuole usare il suo potere per salvare Gon.',
          en: 'Killua comes home and asks his father to let him see Alluka. He wants to use her power to save Gon.',
        },
      },
    ],
  },
}
