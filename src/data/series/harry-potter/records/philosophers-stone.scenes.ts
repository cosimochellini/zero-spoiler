import type { Story } from '~/data/types'

/**
 * The pig's tail, told once for Hagrid and Dudley, who are in different
 * chronicle files. A shared story links none of its owners.
 */

/** As the show has it: the spell is deflected. */
export const SPELL_ASTRAY: Story = {
  title: { en: 'A spell that goes astray', it: 'Un incantesimo deviato' },
  body: {
    en: 'Hagrid breaks down the door of the hut where the Dursleys are hiding with [[harry-potter|Harry]]. [[petunia-dursley|Petunia]] speaks with contempt of Harry’s parents, and then of [[albus-dumbledore|Dumbledore]]. Hagrid gets angry and casts a spell towards the Dursleys. It is deflected and hits Dudley, who grows a pig’s tail. Hagrid and Harry leave by boat.',
    it: 'Hagrid butta giù la porta della capanna dove i Dursley si nascondono con [[harry-potter|Harry]]. [[petunia-dursley|Petunia]] parla con disprezzo dei genitori di Harry e poi di [[albus-dumbledore|Silente]]. Hagrid si arrabbia e lancia un incantesimo verso i Dursley. Il colpo viene deviato e raggiunge Dudley, a cui spunta una coda di maiale. Hagrid e Harry se ne vanno in barca.',
  },
}

/** As the book and the film have it. */
export const UMBRELLA: Story = {
  title: { en: 'The umbrella and the tail', it: 'L’ombrello e la coda' },
  body: {
    en: '[[vernon-dursley|Vernon]] meets Hagrid with a gun, and Hagrid bends it with his hands. Vernon says that [[harry-potter|Harry]] will not go to Hogwarts, and insults [[albus-dumbledore|Dumbledore]]. Hagrid points his umbrella at Dudley, who grows a pig’s tail. Then he asks Harry not to talk about it, because he is not allowed to do magic.',
    it: '[[vernon-dursley|Vernon]] accoglie Hagrid con un fucile, e Hagrid lo piega con le mani. Vernon dice che [[harry-potter|Harry]] non andrà a Hogwarts, e insulta [[albus-dumbledore|Silente]]. Hagrid punta l’ombrello contro Dudley, a cui spunta una coda di maiale. Poi chiede a Harry di non parlarne, perché non ha il permesso di fare magie.',
  },
}
