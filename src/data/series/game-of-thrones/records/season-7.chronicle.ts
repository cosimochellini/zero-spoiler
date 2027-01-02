import type { Story, Timeline } from '~/data/types'

import { onScreen } from './media'

/**
 * Season 7: the stories of the characters the seventh stage files (#2552),
 * by id, for episodes 61 to 67 (#2763). No book tells the season, so every
 * story is the show's alone (`onScreen` in `./media`), at its episode, and
 * chapter 344, the books' last site chapter, only orders it (#852): a book
 * reader at 344 meets none. `chronicled` in `./saga` hands each list to its
 * dossier in `season-7.ts`. A returning character's season-7 stories go in
 * the module that first filed them (`season-1.chronicle.ts` to `season-6.chronicle.ts`). The sources are in
 * `scripts/chronicle-sources-got-7.mjs`.
 */
export const season7Chronicles = {
  // Winterfell and the North (#2767).
  'ned-umber': [
    onScreen(
      [61, 344, 'the-first-council'],
      { it: 'La fedeltà rinnovata', en: 'Fealty renewed' },
      {
        it: 'Ned Umber, un ragazzo, siede tra i lord al primo consiglio di [[jon-snow|Jon]] a Grande Inverno. La sua casata ha combattuto per i Bolton, e [[sansa-stark|Sansa]] chiede a Jon di dare Ultimo Focolare a una famiglia fedele, ma Jon non vuole punire un figlio per la scelta del padre. Jon chiama avanti Ned Umber insieme a una giovane Karstark, e i due ragazzi si presentano al re, spaventati. Jon chiede loro di giurare di nuovo fedeltà a Casa Stark. Il ragazzo e la ragazza si inginocchiano e giurano, e Ned Umber conserva Ultimo Focolare.',
        en: 'Ned Umber, a boy, sits among the lords at [[jon-snow|Jon]]’s first council in Winterfell. His house fought for the Boltons, and [[sansa-stark|Sansa]] asks Jon to give Last Hearth to a loyal family, but Jon will not punish a son for what his father chose. Jon calls Ned Umber forward with a young Karstark, and the two children come before the king, afraid. Jon asks them to swear fealty to House Stark again. The boy and the girl kneel and swear, and Ned Umber keeps Last Hearth.',
      },
    ),
    // Winterfell before the battle (#2771).
    onScreen(
      [68, 344],
      { it: 'Ritorno a Ultimo Focolare', en: 'Back to Last Hearth' },
      {
        it: 'Ned Umber è tra i lord del Nord quando [[daenerys-targaryen|Daenerys]] arriva a Grande Inverno, e la osserva con cautela. Nella sala grande, poiché Ultimo Focolare è il castello più vicino alla Barriera sfondata, [[sansa-stark|Sansa]] lo rimanda a casa a radunare la sua gente e a portarla a Grande Inverno. Lui chiede, impacciato, altri cavalli e carri, e se ne va dopo averli ottenuti. Più tardi [[tormund|Tormund]], [[beric-dondarrion|Beric]] e [[eddison-tollett|Edd]] lo trovano morto a Ultimo Focolare, inchiodato a un muro al centro di una spirale di membra. Ned si risveglia come non morto e si avventa su Tormund con un coltello, e Beric lo brucia con una spada in fiamme.',
        en: 'Ned Umber stands among the northern lords as [[daenerys-targaryen|Daenerys]] arrives at Winterfell, watching her warily. In the great hall, since Last Hearth lies nearest the broken Wall, [[sansa-stark|Sansa]] sends him home to gather his people and bring them to Winterfell. He asks, awkwardly, for more horses and wagons, and leaves once they are granted. Later [[tormund|Tormund]], [[beric-dondarrion|Beric]] and [[eddison-tollett|Edd]] find him dead at Last Hearth, pinned to a wall within a spiral of limbs. He wakes as a wight and lunges at Tormund with a knife, and Beric burns him with a flaming sword.',
      },
    ),
  ],
  // The war in the south (#2770).
  'dickon-tarly': [
    onScreen(
      [62, 344, 'faith-with-the-tyrells'],
      { it: 'Un nome a corte', en: 'A name at court' },
      {
        it: 'Dickon, il figlio minore di lord [[randyll-tarly|Randyll Tarly]] e fratello di [[samwell-tarly|Sam]], è con il padre tra i lord dell’Altopiano nella sala del trono di Approdo del Re. [[cersei-lannister|Cersei]] chiede loro di restare fedeli al Trono di Spade invece di seguire Casa Tyrell nel sostegno a [[daenerys-targaryen|Daenerys]]. Quando [[jaime-lannister|Jaime]] si avvicina per prendere da parte Randyll, chiama il giovane Rickard, e Dickon gli dice il suo vero nome.',
        en: 'Dickon, the younger son of Lord [[randyll-tarly|Randyll Tarly]] and the brother of [[samwell-tarly|Sam]], stands with his father among the lords of the Reach in the throne room of King’s Landing. [[cersei-lannister|Cersei]] asks them to stay loyal to the Iron Throne instead of joining House Tyrell in backing [[daenerys-targaryen|Daenerys]]. When [[jaime-lannister|Jaime]] comes over to take Randyll aside, Jaime calls the young man Rickard, and Dickon tells Jaime his real name.',
      },
    ),
    onScreen(
      [63, 344, 'against-highgarden'],
      { it: 'Al fianco del padre', en: 'At his father’s side' },
      {
        it: 'Dickon segue il padre, [[randyll-tarly|Randyll]], quando Randyll rompe con i Tyrell e passa dalla parte dei Lannister. Dickon marcia accanto a Randyll, uno dei generali dell’esercito che [[jaime-lannister|Jaime]] e [[bronn|Bronn]] guidano contro Alto Giardino. Da un balcone [[olenna-tyrell|Olenna]] vede avvicinarsi l’armata. Lo scontro è breve, i soldati dei Tyrell vengono massacrati, e il castello cade in mano ai Lannister.',
        en: 'Dickon follows his father, [[randyll-tarly|Randyll]], when Randyll breaks with the Tyrells and goes over to the Lannisters. Dickon marches beside Randyll, one of the generals of the army that [[jaime-lannister|Jaime]] and [[bronn|Bronn]] lead against Highgarden. From a balcony, [[olenna-tyrell|Olenna]] sees the host draw near. The fighting is short, the Tyrell soldiers are slaughtered, and the castle falls to the Lannisters.',
      },
    ),
    onScreen(
      [64, 344],
      { it: 'La prima battaglia', en: 'A first battle' },
      {
        it: 'Dopo il sacco di Alto Giardino, Dickon e il padre, [[randyll-tarly|Randyll]], raccolgono il grano per la capitale con l’aiuto di [[bronn|Bronn]]. Durante la marcia [[jaime-lannister|Jaime]] chiama Dickon per sbaglio Rickon e gli chiede com’è stata la sua prima battaglia. Dickon la dice gloriosa, poi ammette di aver conosciuto molti degli uomini dei Tyrell uccisi, e di essere andato a caccia con alcuni di loro. Jaime dà la colpa a [[olenna-tyrell|Olenna]]. Dickon aggiunge che il fetore era peggiore di quanto si aspettasse, e Bronn lo prende in giro. Poi i dothraki caricano e [[drogon|Drogon]] apre un varco di fuoco nelle file Lannister, e Dickon fissa inorridito gli uomini che bruciano. Nella rotta, mentre Jaime incrocia le lame con un dothraki, Dickon colpisce il guerriero alle spalle e salva Jaime.',
        en: 'After the sack of Highgarden, Dickon and his father, [[randyll-tarly|Randyll]], gather grain for the capital with [[bronn|Bronn]]’s help. On the march [[jaime-lannister|Jaime]] calls Dickon Rickon by mistake and asks how Dickon found his first battle. Dickon calls it glorious, then admits that he knew many of the Tyrell men they killed, and had hunted with some of them. Jaime puts the blame on [[olenna-tyrell|Olenna]]. Dickon adds that the stench was worse than he expected, and Bronn mocks him. Then the Dothraki charge and [[drogon|Drogon]] burns a path through the Lannister ranks, and Dickon stares in horror at the burning men. In the rout, as Jaime crosses blades with a Dothraki, Dickon stabs the warrior from behind and saves Jaime.',
      },
    ),
    onScreen(
      [65, 344, 'fire-for-the-tarlys'],
      { it: 'Accanto al padre', en: 'Beside his father' },
      {
        it: 'Dopo la battaglia Dickon e il padre, [[randyll-tarly|Randyll]], sono tra i prigionieri portati davanti a [[daenerys-targaryen|Daenerys]], con [[drogon|Drogon]] alle spalle della regina. Daenerys offre una scelta: inginocchiarsi o morire. Quasi tutti si inginocchiano quando Drogon ruggisce, ma Randyll rifiuta, e quando i dothraki vengono a prenderlo Dickon prende la parola per condividere la sorte del padre. Randyll gli ordina di tacere. [[tyrion-lannister|Tyrion]] esorta Dickon a inginocchiarsi per il bene di Casa Tarly, di cui il ragazzo è il futuro, e Randyll annuisce, ma Dickon non cede. Tyrion chiede che i due vengano tenuti in cella, ma Daenerys rifiuta. Padre e figlio si prendono per mano, e Drogon li brucia entrambi.',
        en: 'After the battle, Dickon and his father, [[randyll-tarly|Randyll]], are among the prisoners brought before [[daenerys-targaryen|Daenerys]], with [[drogon|Drogon]] behind the queen. Daenerys offers a choice: kneel or die. Most kneel when Drogon roars, but Randyll refuses, and when the Dothraki come for him, Dickon speaks up to share his father’s fate. Randyll tells him to be quiet. [[tyrion-lannister|Tyrion]] urges Dickon to kneel for the sake of House Tarly, whose future the boy is, and Randyll nods, but Dickon will not yield. Tyrion asks that the two be held in the cells instead, but Daenerys refuses. Father and son take each other’s hand, and Drogon burns them both.',
      },
    ),
  ],
} satisfies Record<string, Timeline<Story>>
