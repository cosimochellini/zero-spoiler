import { describe, expect, it } from 'vitest'

import { type Locale, LOCALES } from '~/i18n/locales'
import type { Bookmark } from '~/lib/progress/episode'
import type { RelationshipView } from '~/lib/view/relationships'
import {
  opCharacterPage,
  opRelationshipsPage as relationshipsPage,
  withoutDrawings,
} from '~/test/archive'
import { recordIn } from '~/test/gates'
import { loadedSeries } from '~/test/series'

const { archive } = loadedSeries('one-piece')

const ep = (episode: number): Bookmark => ({ mode: 'episode', episode })
const ch = (chapter: number): Bookmark => ({ mode: 'chapter', chapter })

/** Public page projection, including covered owners and source filtering. */
function projected(
  id: string,
  bookmark: Bookmark,
  locale: Locale,
): RelationshipView[] {
  return withoutDrawings(relationshipsPage(id, bookmark, locale))
}

/** The royal family's cards by name: whom each is about, and its whole text. */
const ROYAL_CARDS = {
  lokiLuffy: {
    on: 'monkey-d-luffy',
    en: 'Man he bargains with. Loki offers Luffy information about Shanks in exchange for his freedom.',
    it: 'Uomo con cui tratta. Loki offre a Rufy informazioni su Shanks in cambio della libertà.',
  },
  lokiShanksCaptor: {
    on: 'shanks',
    en: 'Captor he resents. Loki blames Shanks for his capture and insults him in front of Luffy.',
    it: 'Carceriere che detesta. Loki attribuisce a Shanks la sua cattura e lo insulta davanti a Rufy.',
  },
  lokiHaraldDenial: {
    on: 'harald',
    en: 'Father whose death he disputes. Loki rejects Hajrudin’s account of Harald’s death and denies wanting to kill him.',
    it: 'Padre della cui morte contesta l’accusa. Loki contesta il racconto di Hajrudin sulla morte di Harald e nega di aver voluto ucciderlo.',
  },
  lokiHajrudin: {
    on: 'hajrudin',
    en: 'Hostile half-brother. Hajrudin resents Loki for the death of their father Harald.',
    it: 'Fratellastro ostile. Hajrudin nutre rancore verso Loki per la morte del loro padre Harald.',
  },
  lokiRocks: {
    on: 'rocks-d-xebec',
    en: 'Captain he wanted to follow. Loki recalls repeatedly asking Rocks to let him join his crew.',
    it: 'Capitano che voleva seguire. Loki ricorda di aver chiesto più volte a Rocks di poter entrare nella sua ciurma.',
  },
  lokiLuffyInvite: {
    on: 'monkey-d-luffy',
    en: 'Captain whose offer he rejects. Loki rejects Luffy’s invitation to join his crew.',
    it: 'Capitano di cui rifiuta l’offerta. Loki rifiuta l’invito di Rufy a unirsi alla sua ciurma.',
  },
  lokiHaraldRescue: {
    on: 'harald',
    en: 'Father who comes to his aid. Loki doubts Harald would return for him and is surprised when his father comes after hearing he is injured.',
    it: 'Padre che corre in suo aiuto. Loki dubita che Harald torni per lui e si sorprende quando suo padre arriva dopo aver saputo che è ferito.',
  },
  lokiHajrudinChild: {
    on: 'hajrudin',
    en: 'Half-brother he bullies. As a child, Loki bullies Hajrudin and mocks his defence of their father’s reforms.',
    it: 'Fratellastro che maltratta. Da bambino Loki maltratta Hajrudin e deride la sua difesa delle riforme del padre.',
  },
  lokiRocksDead: {
    on: 'rocks-d-xebec',
    en: 'Pirate whose death he mourns. News of Rocks’ death devastates Loki after years of hoping to join his crew.',
    it: 'Pirata di cui piange la morte. La notizia della morte di Rocks sconvolge Loki dopo anni passati a sperare di entrare nella sua ciurma.',
  },
  lokiHaraldPlea: {
    on: 'harald',
    en: 'Father who begs him to kill him. Losing himself to Im’s orders, Harald begs Loki to eat the royal family’s devil fruit and kill him.',
    it: 'Padre che lo supplica di ucciderlo. Mentre gli ordini di Im prendono il sopravvento, Harald supplica Loki di mangiare il frutto del diavolo della famiglia reale e di ucciderlo.',
  },
  lokiHaraldKilled: {
    on: 'harald',
    en: 'Father he is forced to kill. Harald comes to his senses for a moment and asks Loki to finish him. Loki kills him in tears.',
    it: 'Padre che è costretto a uccidere. Harald torna in sé per un momento e chiede a Loki di finirlo. Loki lo uccide in lacrime.',
  },
  lokiHajrudinFrees: {
    on: 'hajrudin',
    en: 'Half-brother who frees him. Once he knows how their father died, Hajrudin undoes Loki’s last cuff and apologises to him.',
    it: 'Fratellastro che lo libera. Quando scopre com’è morto il loro padre, Hajrudin toglie a Loki l’ultima manetta e gli chiede scusa.',
  },
  lokiHaraldCleared: {
    on: 'harald',
    en: 'Father he is cleared of murdering. Loki killed Harald at his father’s own request and let Elbaph blame him for it. Fourteen years later Jarul clears him.',
    it: 'Padre del cui omicidio viene scagionato. Loki ha ucciso Harald perché era stato suo padre a chiederglielo, e ha lasciato che Erbaf lo incolpasse. Quattordici anni dopo Jarl lo scagiona.',
  },
  haraldLoki: {
    on: 'loki',
    en: 'Son accused of killing him. The people of Elbaph blame Loki for the death of his father Harald.',
    it: 'Figlio accusato di averlo ucciso. Gli abitanti di Erbaf attribuiscono a Loki la morte di suo padre Harald.',
  },
  haraldHajrudin: {
    on: 'hajrudin',
    en: 'Son. Hajrudin and Loki are Harald’s sons by different mothers.',
    it: 'Figlio. Hajrudin e Loki sono figli di Harald e di madri diverse.',
  },
  haraldLokiRequest: {
    on: 'loki',
    en: 'Son he asks to cooperate. Before leaving Elbaph, Harald asks Loki to work with Hajrudin for their homeland.',
    it: 'Figlio a cui chiede di collaborare. Prima di lasciare Erbaf, Harald chiede a Loki di collaborare con Hajrudin per la loro patria.',
  },
  haraldHajrudinRequest: {
    on: 'hajrudin',
    en: 'Son he asks to cooperate. Before leaving Elbaph, Harald asks Hajrudin to work with Loki for their homeland.',
    it: 'Figlio a cui chiede di collaborare. Prima di lasciare Erbaf, Harald chiede a Hajrudin di collaborare con Loki per la loro patria.',
  },
  haraldRocksRegret: {
    on: 'rocks-d-xebec',
    en: 'Friend he regrets abandoning. Harald bitterly regrets abandoning Rocks to pursue an alliance with the Government.',
    it: 'Amico che rimpiange di aver abbandonato. Harald rimpiange di aver abbandonato Rocks per cercare un’alleanza con il Governo.',
  },
  haraldJarul: {
    on: 'jarul',
    en: 'Elder he consults. Jarul discusses the giants’ lost history and the obstacles to Harald’s diplomacy.',
    it: 'Anziano che consulta. Jarul discute con Harald della storia perduta dei giganti e degli ostacoli alla sua diplomazia.',
  },
  haraldSaul: {
    on: 'jaguar-d-saul',
    en: 'Teacher he recruits. Harald asks Saul to establish a school on Elbaph.',
    it: 'Insegnante che recluta. Harald chiede a Sauro di fondare una scuola su Erbaf.',
  },
  haraldLokiPlea: {
    on: 'loki',
    en: 'Son he begs to kill him. Losing himself to Im’s orders, Harald begs Loki to eat the royal family’s devil fruit and kill him.',
    it: 'Figlio che supplica di ucciderlo. Mentre gli ordini di Im prendono il sopravvento, Harald supplica Loki di mangiare il frutto del diavolo della famiglia reale e di ucciderlo.',
  },
  haraldJarulWounded: {
    on: 'jarul',
    en: 'Elder he wounds. Under Im’s control, Harald drives a sword into Jarul’s head.',
    it: 'Anziano che ferisce. Sotto il controllo di Im, Harald conficca una spada nella testa di Jarl.',
  },
  haraldLokiKiller: {
    on: 'loki',
    en: 'Son who kills him at his request. Before Im’s orders take hold of him again, Harald tells Loki he loves him. Then Loki kills him.',
    it: 'Figlio che lo uccide su sua richiesta. Prima che gli ordini di Im abbiano di nuovo la meglio, Harald dice a Loki che gli vuole bene. Poi Loki lo uccide.',
  },
  hajLuffy: {
    on: 'monkey-d-luffy',
    en: 'Captain he follows. Hajrudin pledges his giant crew to Luffy in the Straw Hat Grand Fleet.',
    it: 'Capitano che segue. Hajrudin mette la propria ciurma di giganti al seguito di Rufy nella Grande Flotta di Cappello di Paglia.',
  },
  hajHarald: {
    on: 'harald',
    en: 'Late father. Harald is Hajrudin’s father, but Hajrudin is excluded from the throne because of his mother’s origins.',
    it: 'Padre defunto. Harald è il padre di Hajrudin, ma Hajrudin è escluso dal trono per le origini di sua madre.',
  },
  hajLokiHostile: {
    on: 'loki',
    en: 'Half-brother he resents. Hajrudin confronts Loki over his cruelty and the death of their father.',
    it: 'Fratellastro verso cui prova rancore. Hajrudin affronta Loki per la sua crudeltà e per la morte del loro padre.',
  },
  hajRoad: {
    on: 'road',
    en: 'Navigator and childhood friend. Hajrudin befriends Road as a child and later makes him his crew’s navigator.',
    it: 'Navigatore e amico d’infanzia. Hajrudin stringe amicizia con Lord da bambino e in seguito ne fa il navigatore della propria ciurma.',
  },
  hajUsopp: {
    on: 'usopp',
    en: 'Liberator. Hajrudin thanks Usopp for freeing him from his toy body.',
    it: 'Liberatore. Hajrudin ringrazia Usop per averlo liberato dal corpo di giocattolo.',
  },
  hajLokiFreed: {
    on: 'loki',
    en: 'Half-brother he frees. Once he knows how their father died, Hajrudin undoes Loki’s last cuff and asks him to fight for Elbaph with him.',
    it: 'Fratellastro che libera. Quando scopre com’è morto il loro padre, Hajrudin toglie a Loki l’ultima manetta e gli chiede di combattere con lui per Erbaf.',
  },
  jarulLoki: {
    on: 'loki',
    en: 'Prince accused of attacking him. Jarul says that Loki’s attack drove a sword through his head fourteen years earlier.',
    it: 'Principe accusato di averlo aggredito. Jarl racconta che l’attacco di Loki gli ha conficcato una spada in testa quattordici anni prima.',
  },
  jarulJorulDead: {
    on: 'jorul',
    en: 'Comrade he mourns. Jarul mourns Jorul after Linlin fatally injures his companion of three hundred years.',
    it: 'Compagno che piange. Jarl piange Jorl dopo che Linlin ferisce mortalmente il suo compagno di trecento anni.',
  },
  jarulLinlin: {
    on: 'charlotte-linlin',
    en: 'Child he spares. Jarul wants revenge for Jorul but spares Linlin at Carmel’s request.',
    it: 'Bambina che risparmia. Jarl vuole vendicare Jorl ma risparmia Linlin su richiesta di Carmel.',
  },
  jarulLokiHelped: {
    on: 'loki',
    en: 'Prince he helps. Jarul sends Loki to the royal family’s devil fruit and stabs Harald to keep him from eating it.',
    it: 'Principe che aiuta. Jarl manda Loki a prendere il frutto del diavolo della famiglia reale e trafigge Harald per impedirgli di mangiarlo.',
  },
  jarulHarald: {
    on: 'harald',
    en: 'King who wounds him. Under Im’s control, Harald drives a sword into Jarul’s head. Jarul survives.',
    it: 'Re che lo ferisce. Sotto il controllo di Im, Harald conficca una spada nella testa di Jarl. Jarl sopravvive.',
  },
  jarulLokiSecret: {
    on: 'loki',
    en: 'Prince whose secret he keeps. At Loki’s request Jarul hides how Harald died, and later protects him from those who want him executed.',
    it: 'Principe di cui mantiene il segreto. Su richiesta di Loki, Jarl tiene nascosto com’è morto Harald, e in seguito lo protegge da chi vuole la sua esecuzione.',
  },
  jarulLokiCleared: {
    on: 'loki',
    en: 'Prince he clears. Jarul tells all of Elbaph that Loki did not murder Harald and chose to take the blame.',
    it: 'Principe che scagiona. Jarl dice a tutta Erbaf che Loki non ha assassinato Harald e che ha scelto di prendersi la colpa.',
  },
} satisfies Record<string, Record<'on' | Locale, string>>

type RoyalPage = (keyof typeof ROYAL_CARDS)[]

/**
 * Their whole pages past the anime (#2446): the one an episode reader keeps,
 * then each chapter step from the last before the new ones.
 */
const ROYAL_PAGES: {
  anime: RoyalPage
  owner: string
  steps: [chapter: number, page: RoyalPage][]
}[] = [
  {
    owner: 'loki',
    anime: [
      'lokiLuffy',
      'lokiShanksCaptor',
      'lokiHaraldDenial',
      'lokiHajrudin',
      'lokiRocks',
    ],
    steps: [
      [
        1166,
        [
          'lokiLuffyInvite',
          'lokiShanksCaptor',
          'lokiHaraldRescue',
          'lokiHajrudinChild',
          'lokiRocksDead',
        ],
      ],
      [
        1169,
        [
          'lokiLuffyInvite',
          'lokiShanksCaptor',
          'lokiHaraldPlea',
          'lokiHajrudinChild',
          'lokiRocksDead',
        ],
      ],
      [
        1170,
        [
          'lokiLuffyInvite',
          'lokiShanksCaptor',
          'lokiHaraldKilled',
          'lokiHajrudinChild',
          'lokiRocksDead',
        ],
      ],
      [
        1171,
        [
          'lokiLuffyInvite',
          'lokiShanksCaptor',
          'lokiHaraldKilled',
          'lokiHajrudinFrees',
          'lokiRocksDead',
        ],
      ],
      [
        1172,
        [
          'lokiLuffyInvite',
          'lokiShanksCaptor',
          'lokiHaraldCleared',
          'lokiHajrudinFrees',
          'lokiRocksDead',
        ],
      ],
    ],
  },
  {
    owner: 'harald',
    anime: ['haraldLoki', 'haraldHajrudin'],
    steps: [
      [
        1167,
        [
          'haraldLokiRequest',
          'haraldHajrudinRequest',
          'haraldRocksRegret',
          'haraldJarul',
          'haraldSaul',
        ],
      ],
      [
        1169,
        [
          'haraldLokiPlea',
          'haraldHajrudinRequest',
          'haraldRocksRegret',
          'haraldJarulWounded',
          'haraldSaul',
        ],
      ],
      [
        1170,
        [
          'haraldLokiKiller',
          'haraldHajrudinRequest',
          'haraldRocksRegret',
          'haraldJarulWounded',
          'haraldSaul',
        ],
      ],
    ],
  },
  {
    owner: 'hajrudin',
    anime: ['hajLuffy', 'hajHarald', 'hajLokiHostile', 'hajRoad', 'hajUsopp'],
    steps: [
      [
        1143,
        ['hajLuffy', 'hajHarald', 'hajLokiHostile', 'hajRoad', 'hajUsopp'],
      ],
      [1171, ['hajLuffy', 'hajHarald', 'hajLokiFreed', 'hajRoad', 'hajUsopp']],
    ],
  },
  {
    owner: 'jarul',
    anime: ['jarulLoki', 'jarulJorulDead', 'jarulLinlin'],
    steps: [
      [1137, ['jarulLoki', 'jarulJorulDead', 'jarulLinlin']],
      [
        1169,
        ['jarulLokiHelped', 'jarulHarald', 'jarulJorulDead', 'jarulLinlin'],
      ],
      [
        1171,
        ['jarulLokiSecret', 'jarulHarald', 'jarulJorulDead', 'jarulLinlin'],
      ],
      [
        1172,
        ['jarulLokiCleared', 'jarulHarald', 'jarulJorulDead', 'jarulLinlin'],
      ],
    ],
  },
]

/** Each chapter step with the last chapter it holds to. */
const ROYAL_STEPS = ROYAL_PAGES.flatMap(({ owner, steps }) =>
  steps.map(([chapter, page], at) => ({
    chapter,
    owner,
    page,
    until: (steps[at + 1]?.[0] ?? 1301) - 1,
  })),
)

/** All that Gunko's page sends, as one text. */
function gunkoPage(bookmark: Bookmark, locale: Locale): string {
  return JSON.stringify(opCharacterPage('gunko', bookmark, locale))
}

describe('the royal family past the anime', () => {
  it.each(ROYAL_PAGES)(
    'lists every chapter step $owner’s page takes past the anime',
    ({ owner, steps }) => {
      const [first] = steps[0] ?? [0]
      const filed = (
        archive.dossierOf(recordIn(archive, owner))?.relationships ?? []
      )
        .filter(({ source }) => source !== 'episode')
        .map(({ chapter = 0 }) => chapter)
        .filter((chapter) => chapter >= first)

      expect(filed).toStrictEqual(steps.map(([chapter]) => chapter))
    },
  )
})

describe.each(LOCALES)('Elbaf verified revelations in %s', (locale) => {
  function pair(
    owner: string,
    target: string,
    bookmark: Bookmark,
  ): RelationshipView | undefined {
    return projected(owner, bookmark, locale).find(
      ({ person }) => person.id === target,
    )
  }

  it('delays Harald and Gaban identities behind their filed endpoints', () => {
    for (const [before, at] of [
      [ep(1166), ep(1167)],
      [ch(1136), ch(1137)],
    ] as const) {
      expect(pair('loki', 'harald', before)).toBeUndefined()
      expect(pair('loki', 'harald', at)).toBeDefined()
    }
    for (const [before, at] of [
      [ep(1168), ep(1169)],
      [ch(1138), ch(1139)],
    ] as const) {
      expect(pair('colon', 'scopper-gaban', before)).toBeUndefined()
      expect(pair('ripley', 'scopper-gaban', before)).toBeUndefined()
      expect(pair('colon', 'scopper-gaban', at)?.type).toBe(
        locale === 'en' ? 'Father' : 'Padre',
      )
      expect(pair('ripley', 'scopper-gaban', at)?.type).toBe(
        locale === 'en' ? 'Partner' : 'Compagno',
      )
    }
  })

  it('keeps Gunko’s surname off her page until episode 1167', () => {
    expect(gunkoPage(ep(1166), locale)).toContain('"Gunko"')
    expect(gunkoPage(ep(1166), locale)).not.toMatch(/manmayer[^-]/iu)
    expect(gunkoPage(ep(1167), locale)).toContain('Manmayer Gunko')
    expect(gunkoPage(ch(1137), locale)).toContain('Manmayer Gunko')
  })

  it('reveals the twin relationship and sword at the reached event', () => {
    for (const [before, at] of [
      [ep(1167), ep(1168)],
      [ch(1137), ch(1138)],
    ] as const) {
      expect(pair('figarland-shamrock', 'shanks', before)).toBeUndefined()
      expect(pair('figarland-shamrock', 'cerberus', before)).toBeUndefined()
      expect(pair('figarland-shamrock', 'shanks', at)?.type).toBe(
        locale === 'en' ? 'Younger twin brother' : 'Fratello gemello minore',
      )
      expect(pair('cerberus', 'figarland-shamrock', at)?.type).toBe(
        locale === 'en' ? 'Wielder' : 'Portatore',
      )
    }
  })

  it('separates the anime-only early mission from the delayed manga endpoints', () => {
    for (const id of ['shepherd-sommers', 'rimoshifu-killingham']) {
      expect(projected(id, ep(1169), locale)).toStrictEqual([])
      expect(
        projected(id, ep(1170), locale).map(({ person }) => person.id),
      ).toStrictEqual(['figarland-shamrock', 'gunko'])
      expect(projected(id, ch(1142), locale)).toStrictEqual([])
      expect(projected(id, ch(1143), locale)).toHaveLength(3)
    }
  })

  it('keeps Shanks’ role in Loki’s capture behind the later account', () => {
    for (const [before, at] of [
      [ep(1165), ep(1166)],
      [ch(1135), ch(1136)],
    ] as const) {
      expect(pair('loki', 'shanks', before)?.type).toBe(
        locale === 'en' ? 'Pirate he insults' : 'Pirata che insulta',
      )
      expect(pair('loki', 'shanks', at)?.type).toBe(
        locale === 'en' ? 'Captor he resents' : 'Carceriere che detesta',
      )
      expect(pair('loki', 'shanks', at)?.history).toHaveLength(2)
      expect(pair('loki', 'shanks', before)?.history).toHaveLength(1)
    }
  })

  it('replaces Lola only when Loki recalls Rocks, without claiming the bond ended', () => {
    for (const [before, at] of [
      [ep(1174), ep(1175)],
      [ch(1144), ch(1145)],
    ] as const) {
      expect(pair('loki', 'lola', before)).toBeDefined()
      expect(pair('loki', 'rocks-d-xebec', before)).toBeUndefined()
      expect(pair('loki', 'lola', at)).toBeUndefined()
      expect(pair('loki', 'rocks-d-xebec', at)).toBeDefined()
      expect(pair('loki', 'lola', before)).toBeDefined()
    }
  })

  it('updates Gunko’s Brook connection and possession independently', () => {
    const fan =
      locale === 'en' ? 'Musician she admires' : 'Musicista che ammira'
    const attacker =
      locale === 'en' ?
        'Musician she tries to enslave'
      : 'Musicista che vuole rendere schiavo'
    for (const [fanAt, attackAt, before, at] of [
      [ep(1174), ep(1177), ep(1178), ep(1179)],
      [ch(1144), ch(1147), ch(1148), ch(1149)],
    ] as const) {
      expect(pair('gunko', 'brook', fanAt)?.type).toBe(fan)
      expect(pair('gunko', 'brook', attackAt)?.type).toBe(attacker)
      expect(pair('gunko', 'im', before)).toBeUndefined()
      expect(pair('gunko', 'im', at)).toBeDefined()
      expect(pair('gunko', 'brook', at)?.history).toHaveLength(3)
      expect(pair('gunko', 'im', before)).toBeUndefined()
    }
  })

  it('keeps unadapted Harald history and Shakky’s assault out of anime', () => {
    expect(pair('harald', 'rocks-d-xebec', ch(1154))).toBeUndefined()
    expect(pair('harald', 'rocks-d-xebec', ch(1155))?.type).toBe(
      locale === 'en' ?
        'Pirate he refuses to join'
      : 'Pirata a cui rifiuta di unirsi',
    )
    expect(pair('harald', 'rocks-d-xebec', ch(1166))?.type).toBe(
      locale === 'en' ?
        'Friend he regrets abandoning'
      : 'Amico che rimpiange di aver abbandonato',
    )
    expect(pair('harald', 'jaguar-d-saul', ch(1166))).toBeUndefined()
    expect(pair('harald', 'jaguar-d-saul', ch(1167))).toBeDefined()
    expect(pair('shepherd-sommers', 'shakky', ch(1158))).toBeUndefined()
    expect(pair('shepherd-sommers', 'shakky', ch(1161))?.type).toBe(
      locale === 'en' ? 'Woman he attacks' : 'Donna che aggredisce',
    )

    for (const bookmark of [ep(1180), ep(1300)]) {
      expect(pair('harald', 'rocks-d-xebec', bookmark)).toBeUndefined()
      expect(pair('harald', 'jaguar-d-saul', bookmark)).toBeUndefined()
      expect(pair('shepherd-sommers', 'shakky', bookmark)).toBeUndefined()
    }
  })

  /** A page's cards in order, each as whom it is about and its text. */
  const cardsOn = (owner: string, bookmark: Bookmark): string[] =>
    projected(owner, bookmark, locale).map(
      ({ person, summary, type }) => `${person.id}: ${type}. ${summary}`,
    )
  const written = (page: RoyalPage): string[] =>
    page.map((card) => `${ROYAL_CARDS[card].on}: ${ROYAL_CARDS[card][locale]}`)

  it.each(ROYAL_STEPS)(
    'shows $owner’s whole page from chapter $chapter to $until',
    ({ chapter, owner, page, until }) => {
      expect(cardsOn(owner, ch(chapter))).toStrictEqual(written(page))
      expect(cardsOn(owner, ch(until))).toStrictEqual(written(page))
    },
  )

  it.each(ROYAL_PAGES)(
    'shows $owner’s whole page to an episode reader at 1180, unchanged since 1175',
    ({ anime, owner }) => {
      expect(cardsOn(owner, ep(1175))).toStrictEqual(written(anime))
      expect(cardsOn(owner, ep(1180))).toStrictEqual(written(anime))
      expect(cardsOn(owner, ep(1300))).toStrictEqual(written(anime))
    },
  )

  it('keeps Ragnir’s later living identity outside the authored cutoff', () => {
    expect(projected('ragnir', ch(1140), locale)).toStrictEqual([])
    expect(
      projected('ragnir', ch(1141), locale).map(({ person }) => person.id),
    ).toStrictEqual(['loki'])
    expect(projected('ragnir', ch(1300), locale)).toStrictEqual(
      projected('ragnir', ch(1141), locale),
    )
  })
})
