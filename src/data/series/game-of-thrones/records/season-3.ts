import type {
  CharacterDossier,
  LocalizedText,
  PlaceDossier,
} from '~/data/types'

import { mutineer, type ThronesSaga, type ThronesVocabulary } from './saga'
import { season3Chronicles } from './season-3.chronicle'
import { season3Relationships } from './season-3.relationships'

/**
 * The book's three cousins of Margaery at supper with Lady Olenna (Sansa II,
 * site chapter 150; the show has none of them), who share all but their log:
 * the role, the status and House Tyrell.
 */
function margaerysCousin(
  log: LocalizedText,
): Pick<
  CharacterDossier<ThronesVocabulary>,
  'affiliation' | 'log' | 'role' | 'status'
> {
  return {
    role: {
      it: 'Cugina e compagna di Margaery Tyrell',
      en: 'Margaery Tyrell’s cousin and companion',
    },
    log,
    status: [{ episode: 22, chapter: 150, source: 'chapter', value: 'alive' }],
    affiliation: [
      {
        episode: 22,
        chapter: 150,
        source: 'chapter',
        factions: ['house-tyrell'],
        value: { it: 'Casa Tyrell', en: 'House Tyrell' },
      },
    ],
  }
}

/** The log Megga and Alla share. */
const AT_SUPPER_WITH_THE_COUSINS: LocalizedText = {
  it: 'Sansa Stark la conosce a cena con Margaery e con lady Olenna, insieme alle altre cugine.',
  en: 'Sansa Stark meets her at supper with Margaery and Lady Olenna, with the other cousins.',
}

/**
 * The affiliation of a brother at the Fist of the First Men in the book's
 * prologue (site chapter 144) who mutinies at Craster's Keep in Samwell II
 * (chapter 177): of the Night's Watch, then a mutineer (`mutineer`). Episodes
 * 21 and 24 only order them; the show has none of these brothers.
 */
function brotherOfTheFist(): CharacterDossier<ThronesVocabulary>['affiliation'] {
  return [
    {
      episode: 21,
      chapter: 144,
      source: 'chapter',
      factions: ['nights-watch'],
      value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
    },
    mutineer({ episode: 24, chapter: 177 }, 'chapter'),
  ]
}

/**
 * Season 3 of the show and the first part of *A Storm of Swords*: the third
 * stage (#1626), episodes 21 to 30 and site chapters 144 to 196 (the book's
 * prologue to Arya XI). Each cast group's filing child adds its new
 * characters here. A character an earlier season filed keeps
 * its dossier and its new dated steps in the module that filed it. Chapters
 * are site chapters: A Storm of Swords' prologue is chapter 144, so its
 * chapter N (prologue 0) is 144 + N.
 *
 * The heading opens with the season's first record in each medium, so its
 * summary names only the season and the book, as the earlier seasons' do.
 * Its `visual.art` names the season's own drawing, which the home page's
 * frame draws (#1601); it goes in `../art/seasons.ts` with the season's first
 * records, since a drawing no record uses fails the drawing tests.
 */
export const season3: ThronesSaga = {
  name: { it: 'Stagione 3', en: 'Season 3' },
  heading: {
    id: 'season-3',
    summary: {
      it: 'La terza stagione della serie e la prima parte del terzo libro, A Storm of Swords.',
      en: 'The show’s third season and the first part of the third book, A Storm of Swords.',
    },
    visual: { art: 'season-3', tint: 'ocher' },
  },
  dossiers: {
    // #1639: Essos.
    // Both media tell the whole log at her gate: "Walk of Punishment" has
    // Daenerys ask her name and warn her of war, and she answers "Valar
    // morghulis" (Game of Thrones Wiki, Missandei, GOT303); Daenerys III has
    // Daenerys ask her name to free her, and she answers the fear of danger
    // and death with "valar morghulis" (A Wiki of Ice and Fire, Missandei,
    // citing Chapter 27).
    'missandei': {
      relationships: season3Relationships.missandei,
      role: [
        {
          episode: 23,
          chapter: 171,
          value: { it: 'Interprete di Daenerys', en: 'Daenerys’s interpreter' },
        },
        // #1847, show only: Daario leaves her to help run Meereen while he
        // and Jorah search for Daenerys, in "Mother's Mercy" (episode 50;
        // Game of Thrones Wiki, the episode and Missandei). The Queensguard
        // of A Dance with Dragons (site chapter 327), which the episode
        // adapts, only orders it.
        {
          episode: 50,
          chapter: 327,
          source: 'episode',
          value: {
            it: 'Interprete di Daenerys, aiuta a governare Meereen in assenza della regina',
            en: 'Daenerys’s interpreter, helping run Meereen in the queen’s absence',
          },
        },
        // #1955: the show alone. Daenerys comes back to Meereen on Drogon at
        // the end of its part of "No One" (58), and Missandei is at her side
        // again ("Battle of the Bastards", 59, the parley with the masters).
        // Ordered at The Queen's Hand (Chapter 70, site 342), which "No One"
        // lists (Game of Thrones Wiki, the two episodes).
        {
          episode: 58,
          chapter: 342,
          source: 'episode',
          value: {
            it: 'Interprete e consigliera di Daenerys',
            en: 'Daenerys’s interpreter and adviser',
          },
        },
      ],
      log: {
        it: 'Traduce per lo schiavista che vende gli Immacolati a Daenerys, e ne addolcisce gli insulti. Daenerys la ottiene dal suo padrone nell’accordo e la prende al suo servizio. Quando le chiede il nome e la avverte dei pericoli che correrà, lei risponde “Valar morghulis”.',
        en: 'She translates for the slaver who sells the Unsullied to Daenerys, and softens his insults. Daenerys gets her from her master as part of the deal and takes her into her service. When Daenerys asks her name and warns her of the dangers ahead, she answers “Valar morghulis”.',
      },
      status: [
        { episode: 23, chapter: 171, value: 'alive' },
        // Show only: the Mountain executes her at King's Landing in "The
        // Last of the Starks" (episode 71). The books leave her alive, so
        // chapter 344, their last, only orders it (#1647).
        { episode: 71, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 171,
          value: { it: 'Al servizio di Daenerys', en: 'Daenerys’s service' },
        },
      ],
      chronicle: season3Chronicles.missandei,
    },
    'kraznys-mo-nakloz': {
      relationships: season3Relationships['kraznys-mo-nakloz'],
      role: { it: 'Buon Padrone di Astapor', en: 'Good Master of Astapor' },
      log: {
        it: 'Mostra gli Immacolati a Daenerys e la insulta in valyriano tramite la sua interprete, convinto che lei non capisca. Le vende tutti gli Immacolati della città in cambio di uno dei suoi draghi. Concluso l’accordo, il drago non gli obbedisce e, a un ordine di lei, lo brucia.',
        en: 'He shows Daenerys the Unsullied and insults her in Valyrian through his interpreter, sure she does not understand. He sells her every Unsullied in the city for one of her dragons. Once the deal is done the dragon will not obey him, and at her word it burns him.',
      },
      status: [
        { episode: 24, chapter: 171, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 24,
          chapter: 171,
          source: 'chapter',
          value: { it: 'Buoni Padroni', en: 'Good Masters' },
        },
      ],
      chronicle: season3Chronicles['kraznys-mo-nakloz'],
    },
    'grey-worm': {
      relationships: season3Relationships['grey-worm'],
      role: [
        {
          episode: 25,
          chapter: 186,
          value: { it: 'Ufficiale degli Immacolati', en: 'Unsullied officer' },
        },
        // #1847, show only: with Daenerys gone on Drogon, Daario leaves him
        // to command the Unsullied and keep the peace in Meereen, in
        // "Mother's Mercy" (episode 50; Game of Thrones Wiki, the episode and
        // Grey Worm). The books give him no such charge; The Queensguard of
        // A Dance with Dragons (site chapter 327), which the episode adapts,
        // only orders it.
        {
          episode: 50,
          chapter: 327,
          source: 'episode',
          value: {
            it: 'Comandante degli Immacolati, mantiene l’ordine a Meereen in assenza della regina',
            en: 'Commander of the Unsullied, keeping order in Meereen in the queen’s absence',
          },
        },
        // #1955: the show alone. Daenerys comes back to Meereen on Drogon in
        // "No One" (58), where he has the command of the city's defence, so
        // he no longer keeps it in her absence. Ordered at The Queen's Hand
        // (Chapter 70, site 342), which the episode lists (Game of Thrones
        // Wiki, the episode).
        {
          episode: 58,
          chapter: 342,
          source: 'episode',
          value: {
            it: 'Comandante degli Immacolati della regina Daenerys',
            en: 'Commander of Queen Daenerys’s Unsullied',
          },
        },
        // #1988: the books alone. With Hizdahr held, he sits on the council
        // that rules Meereen for the queen in The Queen's Hand (site 342; A
        // Wiki of Ice and Fire, Chapter 70 and Grey Worm). "No One" (58),
        // which lists the chapter, only orders it.
        {
          episode: 58,
          chapter: 342,
          source: 'chapter',
          value: {
            it: 'Comandante degli Immacolati, nel consiglio che governa Meereen',
            en: 'Commander of the Unsullied, on the council ruling Meereen',
          },
        },
        // Stage 8 (#2633), the show's alone: after Daenerys's death he sails with
        // the Unsullied for Naath, "The Iron Throne" (episode 73). Chapter 344
        // only orders it.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Comandante degli Immacolati, salpato per Naath',
            en: 'Commander of the Unsullied, sailed for Naath',
          },
        },
      ],
      log: {
        it: 'Quando Daenerys libera gli Immacolati, loro scelgono i propri ufficiali, e lui è tra questi. Gli schiavisti davano agli Immacolati nomi da schiavi; Daenerys li lascia scegliere, e lui tiene il nome che aveva il giorno in cui lei lo ha liberato.',
        en: 'When Daenerys frees the Unsullied, they choose their own officers, and he is one of them. Their masters gave the Unsullied slave names; Daenerys lets them choose, and he keeps the name he had the day she set him free.',
      },
      status: [{ episode: 25, chapter: 186, value: 'alive' }],
      affiliation: [
        {
          episode: 25,
          chapter: 186,
          value: { it: 'Immacolati', en: 'Unsullied' },
        },
      ],
      chronicle: season3Chronicles['grey-worm'],
    },
    // Both media tell the log at his gate: in "The Bear and the Maiden
    // Fair" he says the Yunkai'i will enslave the survivors, Daenerys too,
    // and her dragons hiss him away (Game of Thrones Wiki, Razdal mo Eraz);
    // in Daenerys IV he threatens to sell her as a bedslave, and Drogon sets
    // his tokar alight (the same page, "In the books").
    'grazdan-mo-eraz': {
      relationships: season3Relationships['grazdan-mo-eraz'],
      role: {
        it: 'Inviato dei Saggi Padroni',
        en: 'Envoy of the Wise Masters',
      },
      log: {
        it: 'Arriva all’accampamento di Daenerys fuori Yunkai con dell’oro, perché lasci in pace la città, e minaccia di ridurla in schiavitù se rifiuta. I draghi di lei lo spaventano, e Daenerys lo rimanda indietro.',
        en: 'He comes to Daenerys’s camp outside Yunkai with gold to make her leave the city in peace, and threatens to enslave her if she does not. Her dragons frighten him, and she sends him back.',
      },
      status: [
        { episode: 27, chapter: 186, value: 'alive' },
        // Show only: Grey Worm kills Razdal at Meereen in "Battle of the
        // Bastards" (episode 59). The books never tell Grazdan's fate, so
        // chapter 344, their last, only orders it (#1647).
        { episode: 59, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 27,
          chapter: 186,
          value: { it: 'Saggi Padroni', en: 'Wise Masters' },
        },
      ],
      chronicle: season3Chronicles['grazdan-mo-eraz'],
    },
    'mero': {
      relationships: season3Relationships.mero,
      role: {
        it: 'Capitano dei Secondi Figli',
        en: 'Captain of the Second Sons',
      },
      log: {
        it: 'I Secondi Figli sono al soldo di Yunkai, contro Daenerys. All’accampamento di lei la deride e rifiuta la sua offerta di cambiare parte, poi riporta ai suoi uomini il vino che lei gli regala.',
        en: 'The Second Sons are paid by Yunkai to fight Daenerys. At her camp he mocks her and refuses her offer to change sides, then takes the wine she gives him back to his men.',
      },
      status: [
        { episode: 28, chapter: 186, source: 'chapter', value: 'alive' },
        // Daario Naharis kills him in "Second Sons" (episode 28), the
        // episode that first names him, so the show record opens dead. The
        // books keep him alive through the stage and kill him in Daenerys V
        // (chapter 201): Arstan Whitebeard fells him with his staff and the
        // freedmen end him (A Wiki of Ice and Fire, Chapter 57). Both media
        // kill him, each at its own point (#1238, #1647).
        { episode: 28, chapter: 201, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 28,
          chapter: 186,
          value: { it: 'Secondi Figli', en: 'Second Sons' },
        },
      ],
      chronicle: season3Chronicles.mero,
    },
    'daario-naharis': {
      relationships: season3Relationships['daario-naharis'],
      role: [
        {
          episode: 28,
          chapter: 186,
          value: { it: 'Capitano mercenario', en: 'Sellsword captain' },
        },
        // #1847, show only: he rides out of Meereen with Jorah to find
        // Daenerys, in "Mother's Mercy" (episode 50; Game of Thrones Wiki,
        // the episode and Daario Naharis). The books' Daario is a hostage of
        // the Yunkai'i in The Queensguard of A Dance with Dragons (site
        // chapter 327, A Wiki of Ice and Fire, Chapter 55), which the episode
        // adapts and which only orders it.
        {
          episode: 50,
          chapter: 327,
          source: 'episode',
          value: {
            it: 'Capitano mercenario, partito in cerca di Daenerys',
            en: 'Sellsword captain, gone in search of Daenerys',
          },
        },
        // #1955: the show alone, ordered at 344: no Dance chapter tells it.
        // In "Book of the Stranger" (54) he and Jorah reach her in Vaes
        // Dothrak and ride back to Meereen with her and the khalasars; in
        // "The Winds of Winter" (60) she leaves him in Meereen with the
        // Second Sons to keep the peace (Game of Thrones Wiki, the episodes
        // and Daario Naharis).
        {
          episode: 54,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capitano mercenario, di nuovo al fianco di Daenerys',
            en: 'Sellsword captain, back at Daenerys’s side',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capitano dei Secondi Figli, lasciato a mantenere la pace a Meereen',
            en: 'Captain of the Second Sons, left to keep the peace in Meereen',
          },
        },
        // #1988: the books alone. In Daenerys VIII of A Dance with Dragons
        // (site 322) he is one of the seven hostages given to the Yunkai'i
        // for the peace, as Jhogo is; he is still held in The Queen's Hand
        // (342) (A Wiki of Ice and Fire, Chapter 50 and Daario Naharis).
        // "Book of the Stranger" (54), which lists Chapter 50, only orders
        // it and his status.
        {
          episode: 54,
          chapter: 322,
          source: 'chapter',
          value: {
            it: 'Capitano dei Corvi della Tempesta, ostaggio degli Yunkai’i',
            en: 'Captain of the Stormcrows, a hostage of the Yunkai’i',
          },
        },
      ],
      log: {
        it: 'La sua compagnia è al soldo di Yunkai, contro Daenerys. Va al suo accampamento con gli altri capi della compagnia, poi li uccide e le porta le loro teste. Le giura fedeltà con la sua spada, e i suoi uomini con lui.',
        en: 'His company is paid by Yunkai to fight Daenerys. He comes to her camp with the company’s other leaders, then kills them and brings her their heads. He swears his sword to her, and his men with it.',
      },
      status: [
        { episode: 28, chapter: 186, value: 'alive' },
        // #1988: the books alone, as his role step.
        { episode: 54, chapter: 322, source: 'chapter', value: 'captured' },
      ],
      // The show makes him an officer of the Second Sons; the books, a
      // captain of the Stormcrows (Game of Thrones Wiki, "Second Sons").
      affiliation: [
        {
          episode: 28,
          chapter: 186,
          source: 'episode',
          value: { it: 'Secondi Figli', en: 'Second Sons' },
        },
        {
          episode: 28,
          chapter: 186,
          source: 'chapter',
          value: { it: 'Corvi della Tempesta', en: 'Stormcrows' },
        },
      ],
      chronicle: season3Chronicles['daario-naharis'],
    },
    'prendahl-na-ghezn': {
      relationships: season3Relationships['prendahl-na-ghezn'],
      role: {
        it: 'Capitano dei Corvi della Tempesta',
        en: 'Captain of the Stormcrows',
      },
      log: {
        it: 'Va all’accampamento di Daenerys fuori Yunkai con gli altri capitani dei Corvi della Tempesta e respinge la sua offerta di cambiare parte. Daario Naharis lo uccide e porta la sua testa a Daenerys.',
        en: 'He comes to Daenerys’s camp outside Yunkai with the other captains of the Stormcrows and refuses her offer to change sides. Daario Naharis kills him and brings his head to Daenerys.',
      },
      status: [
        { episode: 28, chapter: 186, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 28,
          chapter: 186,
          source: 'chapter',
          value: { it: 'Corvi della Tempesta', en: 'Stormcrows' },
        },
      ],
      chronicle: season3Chronicles['prendahl-na-ghezn'],
    },
    // #1634: King's Landing.
    'olenna-tyrell': {
      relationships: season3Relationships['olenna-tyrell'],
      role: [
        {
          episode: 22,
          chapter: 150,
          value: {
            it: 'Nonna di Margaery Tyrell',
            en: 'Margaery Tyrell’s grandmother',
          },
        },
        // Stage 6 (#1961), the show's alone, ordered at 344: no Dance
        // chapter has a scene of hers. Margaery slips her a drawn rose and
        // tells her to go home, and she tells Cersei she is leaving, "The
        // Broken Man" (episode 57). In mourning, she meets Ellaria in Dorne
        // and sides with Daenerys, whose fleet sails with ships of the
        // Reach, "The Winds of Winter" (episode 60; Game of Thrones Wiki,
        // the two episodes).
        {
          episode: 57,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Nonna di Margaery Tyrell, in partenza da Approdo del Re per Alto Giardino',
            en: 'Margaery Tyrell’s grandmother, leaving King’s Landing for Highgarden',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Lady di Casa Tyrell, alleata di Dorne e di Daenerys Targaryen',
            en: 'Lady of House Tyrell, allied with Dorne and Daenerys Targaryen',
          },
        },
      ],
      log: {
        it: 'Invita Sansa Stark a mangiare con lei e con Margaery, e la incalza perché dica la verità su re Joffrey. Sansa le confida a bassa voce che è un mostro.',
        en: 'She asks Sansa Stark to eat with her and Margaery, and presses her to tell the truth about King Joffrey. Sansa whispers that he is a monster.',
      },
      // Her death at Highgarden, "The Queen's Justice" (episode 63), is the
      // show's alone; the books leave her alive (#1642).
      status: [
        { episode: 22, chapter: 150, value: 'alive' },
        { episode: 63, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 150,
          factions: ['house-tyrell'],
          value: { it: 'Casa Tyrell', en: 'House Tyrell' },
        },
      ],
      chronicle: season3Chronicles['olenna-tyrell'],
    },
    'megga-tyrell': {
      relationships: season3Relationships['megga-tyrell'],
      ...margaerysCousin(AT_SUPPER_WITH_THE_COUSINS),
      chronicle: season3Chronicles['megga-tyrell'],
    },
    'alla-tyrell': {
      relationships: season3Relationships['alla-tyrell'],
      ...margaerysCousin(AT_SUPPER_WITH_THE_COUSINS),
      chronicle: season3Chronicles['alla-tyrell'],
    },
    'elinor-tyrell': {
      relationships: season3Relationships['elinor-tyrell'],
      ...margaerysCousin({
        it: 'Sansa Stark la conosce a cena con Margaery e con lady Olenna, insieme alle cugine più giovani.',
        en: 'Sansa Stark meets her at supper with Margaery and Lady Olenna, with the younger cousins.',
      }),
      chronicle: season3Chronicles['elinor-tyrell'],
    },
    'oberyn-martell': {
      relationships: season3Relationships['oberyn-martell'],
      role: [
        {
          episode: 31,
          chapter: 182,
          value: {
            it: 'Fratello del principe di Dorne',
            en: 'Brother of the Prince of Dorne',
          },
        },
        // Stage 4 (#1748): he sits with Tywin and Mace Tyrell in judgment of
        // Tyrion, "The Laws of Gods and Men" (episode 36) and Tyrion IX
        // (chapter 210), where Kevan names the three judges to Tyrion.
        {
          episode: 36,
          chapter: 210,
          value: {
            it: 'Giudice al processo di Tyrion Lannister',
            en: 'Judge at Tyrion Lannister’s trial',
          },
        },
        // He stands for Tyrion against the queen's champion: "Mockingbird"
        // (episode 37), where he offers himself in Tyrion's cell, and Tyrion
        // X (chapter 214), where Tyrion names him before the court. Tyrion
        // IX (210) already has him speak of it in the cell (owner check).
        {
          episode: 37,
          chapter: 214,
          value: {
            it: 'Campione di Tyrion Lannister nel processo per combattimento',
            en: 'Tyrion Lannister’s champion in the trial by combat',
          },
        },
      ],
      log: {
        it: 'Arriva ad Approdo del Re per le nozze del re, al posto del fratello Doran. Dice a Tyrion che vuole giustizia per la sorella Elia.',
        en: 'He comes to King’s Landing for the king’s wedding, in his brother Doran’s place. He tells Tyrion he wants justice for his sister Elia.',
      },
      // Killed by the Mountain as Tyrion's champion, "The Mountain and the
      // Viper" (episode 38) and Tyrion X of A Storm of Swords (site chapter
      // 214, #1642).
      status: [
        { episode: 31, chapter: 182, value: 'alive' },
        { episode: 38, chapter: 214, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 31,
          chapter: 182,
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
      ],
      chronicle: season3Chronicles['oberyn-martell'],
    },
    'ellaria-sand': {
      relationships: season3Relationships['ellaria-sand'],
      role: [
        {
          episode: 32,
          chapter: 182,
          value: {
            it: 'Amante di Oberyn Martell',
            en: 'Oberyn Martell’s paramour',
          },
        },
        // Stage 5 (#1843), show only: back in Dorne she demands war on the
        // Lannisters and Myrcella's life from Prince Doran, "The House of
        // Black and White" (episode 42). The books give that scene to Obara
        // and keep Ellaria offstage in A Feast for Crows; chapter 228, which
        // the episode adapts, only orders it.
        {
          episode: 42,
          chapter: 228,
          source: 'episode',
          value: {
            it: 'Amante di Oberyn Martell, decisa a vendicarlo',
            en: 'Oberyn Martell’s paramour, bent on avenging him',
          },
        },
        // Stage 6 (#1961), the show's alone: no book tells the coup, so
        // chapter 344 orders each. She stabs Prince Doran in "The Red Woman"
        // (episode 51). Jaime tells the small council that the same women
        // have taken control of Dorne in "Oathbreaker" (episode 53). Olenna
        // and Varys join her in "The Winds of Winter" (episode 60; Game of
        // Thrones Wiki, the three episodes and Ellaria Sand).
        {
          episode: 51,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Amante di Oberyn Martell, ha ucciso il principe Doran',
            en: 'Oberyn Martell’s paramour, who killed Prince Doran',
          },
        },
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Al potere a Dorne con le Serpi delle Sabbie',
            en: 'In control of Dorne with the Sand Snakes',
          },
        },
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Al potere a Dorne, alleata di Casa Tyrell e di Daenerys Targaryen',
            en: 'In control of Dorne, allied with House Tyrell and Daenerys Targaryen',
          },
        },
        // Stage 7 (#2550), the show's alone, with her status: Euron takes her
        // captive at sea, "Stormborn" (episode 62), and hands her to Cersei,
        // who has her chained in a cell, "The Queen's Justice" (episode 63).
        // Chapter 344 only orders them.
        {
          episode: 62,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Prigioniera di Euron Greyjoy, catturata in mare',
            en: 'Euron Greyjoy’s captive, taken at sea',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 63,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Prigioniera della regina Cersei',
            en: 'Queen Cersei’s prisoner',
          },
        },
        // Stage 8 (#2633), the show's alone: Cersei dies in the fall of King's
        // Landing, "The Bells" (episode 72), so "Queen Cersei's prisoner" no
        // longer holds. Ellaria's own fate is never told. Chapter 344 only orders
        // it.
        {
          episode: 72,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Fatta prigioniera dalla regina Cersei',
            en: 'Taken prisoner by Queen Cersei',
          },
        },
      ],
      log: {
        it: 'Segue il principe Oberyn ad Approdo del Re per le nozze del re.',
        en: 'She comes with Prince Oberyn to King’s Landing for the king’s wedding.',
      },
      status: [
        { episode: 32, chapter: 182, value: 'alive' },
        // Stage 5 (#1843), the show alone: Areo Hotah's guards arrest her
        // with the Sand Snakes, "Unbowed, Unbent, Unbroken" (episode 46), and
        // she goes free once she swears allegiance to Prince Doran, "The
        // Dance of Dragons" (episode 49). Chapter 247, which episode 46 adapts
        // for the plot, and The Watcher of A Dance with Dragons (310), where
        // her 49 story sits, only order them.
        { episode: 46, chapter: 247, source: 'episode', value: 'captured' },
        { episode: 49, chapter: 310, source: 'episode', value: 'alive' },
        // Stage 7 (#2550), the show's alone: see her role.
        { episode: 62, chapter: 344, source: 'episode', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 32,
          chapter: 182,
          factions: ['house-martell'],
          value: { it: 'Casa Martell', en: 'House Martell' },
        },
        // Stage 6 (#1961), the show's alone, with the role of the same scene:
        // Jaime tells the small council that the women have overthrown House
        // Martell, "Oathbreaker" (episode 53; Game of Thrones Wiki).
        {
          episode: 53,
          chapter: 344,
          source: 'episode',
          value: { it: 'Dorne', en: 'Dorne' },
        },
      ],
      chronicle: season3Chronicles['ellaria-sand'],
    },
    // #1635: Robb's war and the Riverlands.
    'jeyne-westerling': {
      relationships: season3Relationships['jeyne-westerling'],
      role: [
        {
          episode: 23,
          chapter: 158,
          source: 'chapter',
          value: { it: 'Moglie di Robb Stark', en: 'Robb Stark’s wife' },
        },
        // Stage 5 (#1849): a widow from Robb's death in Catelyn VII of A
        // Storm of Swords (chapter 195), which episode 29 only orders.
        {
          episode: 29,
          chapter: 195,
          source: 'chapter',
          value: { it: 'Vedova di Robb Stark', en: 'Robb Stark’s widow' },
        },
        // Jaime VII of A Feast for Crows (chapter 270): once Riverrun
        // yields, Jaime sends her west with Edmure Tully under Ser Forley
        // Prester's guard, with orders to kill her if she tries to escape
        // (A Wiki of Ice and Fire, Chapter 44). "No One" (58), which lists
        // the chapter, only orders it.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: {
            it: 'Vedova di Robb Stark, mandata a ovest sotto scorta',
            en: 'Robb Stark’s widow, sent west under guard',
          },
        },
      ],
      log: {
        it: 'Ha curato Robb Stark dalla ferita che lui ha preso espugnando il Crag, il castello della sua famiglia, e lo ha consolato la notte in cui lui ha saputo della morte dei fratelli. Robb l’ha sposata il mattino dopo, rompendo la promessa di sposare una Frey.',
        en: 'She nursed Robb Stark through the wound he took storming the Crag, her family’s castle, and comforted him the night he heard his brothers were dead. Robb married her the next morning, breaking his promise to marry a Frey.',
      },
      status: [
        { episode: 23, chapter: 158, source: 'chapter', value: 'alive' },
        // Stage 5 (#1849): held under guard on the road west, as her role
        // step at chapter 270.
        { episode: 58, chapter: 270, source: 'chapter', value: 'captured' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 158,
          source: 'chapter',
          value: { it: 'Casa Westerling', en: 'House Westerling' },
        },
      ],
      chronicle: season3Chronicles['jeyne-westerling'],
    },
    'rolph-spicer': {
      relationships: season3Relationships['rolph-spicer'],
      role: [
        {
          episode: 23,
          chapter: 158,
          source: 'chapter',
          value: {
            it: 'Zio di Jeyne Westerling',
            en: 'Jeyne Westerling’s uncle',
          },
        },
        // Stage 6's check (#1990), the books' alone: Jaime tells Lady Sybell
        // that her brother has been named Lord of Castamere, in Jaime VII of
        // A Feast for Crows (chapter 270; A Wiki of Ice and Fire, Chapter
        // 44), the pin of his drawing stage. "No One" (58) only orders it.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: {
            it: 'Lord di Castamere, zio di Jeyne Westerling',
            en: 'Lord of Castamere, Jeyne Westerling’s uncle',
          },
        },
      ],
      log: {
        it: 'Arriva a Delta delle Acque al seguito di Robb Stark, con la sorella lady Sybell e i figli di lei. Vento Grigio ringhia ogni volta che lui si avvicina, e Catelyn Stark convince Robb ad allontanarlo con un incarico.',
        en: 'He comes to Riverrun in Robb Stark’s company with his sister, Lady Sybell, and her children. Grey Wind growls whenever he comes near, and Catelyn Stark persuades Robb to send him away on an errand.',
      },
      status: [
        { episode: 23, chapter: 158, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 158,
          source: 'chapter',
          value: { it: 'Casa Spicer', en: 'House Spicer' },
        },
      ],
      chronicle: season3Chronicles['rolph-spicer'],
    },
    'raynald-westerling': {
      relationships: season3Relationships['raynald-westerling'],
      role: [
        {
          episode: 23,
          chapter: 158,
          source: 'chapter',
          value: {
            it: 'Fratello di Jeyne Westerling',
            en: 'Jeyne Westerling’s brother',
          },
        },
        // He alone of the Westerlings rides to the Twins with Robb, and
        // bears his banner there, in Catelyn VI (chapter 193).
        {
          episode: 29,
          chapter: 193,
          source: 'chapter',
          value: {
            it: 'Portastendardo di Robb Stark',
            en: 'Robb Stark’s banner-bearer',
          },
        },
      ],
      log: {
        it: 'Cavalca con Robb Stark, che ha sposato sua sorella Jeyne, e arriva con lui a Delta delle Acque insieme alla madre e alle sorelle.',
        en: 'He rides with Robb Stark, who has married his sister Jeyne, and comes with him to Riverrun with his mother and sisters.',
      },
      status: [
        { episode: 23, chapter: 158, source: 'chapter', value: 'alive' },
        // Edwyn Frey tells Jaime that he loosed Grey Wind at the Twins and
        // was never found, in Jaime VII of A Feast for Crows (site chapter
        // 270, #1643). Episode 58, where the show's Jaime takes Riverrun,
        // only orders it.
        {
          episode: 58,
          chapter: 270,
          source: 'chapter',
          value: 'presumed-dead',
        },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 158,
          source: 'chapter',
          value: { it: 'Casa Westerling', en: 'House Westerling' },
        },
      ],
      chronicle: season3Chronicles['raynald-westerling'],
    },
    'willem-lannister': {
      relationships: season3Relationships['willem-lannister'],
      role: {
        it: 'Scudiero di Casa Lannister',
        en: 'Squire of House Lannister',
      },
      log: {
        it: 'È stato fatto prigioniero in guerra e portato nelle celle di Delta delle Acque.',
        en: 'He was taken prisoner in the war and brought to the cells of Riverrun.',
      },
      status: [
        // Show only: Edmure's men took him at the fords, and he is a
        // hostage at Riverrun when his record opens. The books' record opens
        // on his body; chapter 164 only orders the entry.
        { episode: 23, chapter: 164, source: 'episode', value: 'captured' },
        // Rickard Karstark and his men kill him in his cell, in "Kissed by
        // Fire" (episode 25) and Catelyn III (chapter 164), the chapter that
        // first names him, so the books' record opens dead.
        { episode: 25, chapter: 164, value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 164,
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
      chronicle: season3Chronicles['willem-lannister'],
    },
    'martyn-lannister': {
      relationships: season3Relationships['martyn-lannister'],
      role: {
        it: 'Scudiero di Casa Lannister',
        en: 'Squire of House Lannister',
      },
      log: {
        it: 'Lui e il fratello Willem sono stati catturati quando gli uomini di Edmure Tully hanno respinto i Lannister ai guadi. Talisa gli medica la mano nella sua cella a Delta delle Acque.',
        en: 'He and his brother Willem were taken prisoner when Edmure Tully’s men drove back the Lannisters at the fords. Talisa tends his hand in his cell at Riverrun.',
      },
      status: [
        { episode: 23, chapter: 164, source: 'episode', value: 'captured' },
        // Rickard Karstark stabs him in his cell, in "Kissed by Fire"
        // (episode 25). The books' Martyn lives; chapter 164 only orders it.
        { episode: 25, chapter: 164, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 23,
          chapter: 164,
          source: 'episode',
          factions: ['house-lannister'],
          value: { it: 'Casa Lannister', en: 'House Lannister' },
        },
      ],
      chronicle: season3Chronicles['martyn-lannister'],
    },
    'lothar-frey': {
      relationships: season3Relationships['lothar-frey'],
      role: { it: 'Figlio di lord Walder Frey', en: 'Son of Lord Walder Frey' },
      log: {
        it: 'Lui e il fratellastro Walder Rivers portano a Delta delle Acque le condizioni del padre per una nuova alleanza con Robb Stark: delle scuse, e le nozze tra Edmure Tully e una delle figlie di lord Walder.',
        en: 'He and his half-brother Walder Rivers bring his father’s terms for a new alliance with Robb Stark to Riverrun: an apology, and a marriage between Edmure Tully and one of Lord Walder’s daughters.',
      },
      status: [
        { episode: 60, chapter: 179, source: 'chapter', value: 'alive' },
        // Arya kills him and bakes him into a pie, in "The Winds of Winter"
        // (episode 60), the episode that first names him, so the show record
        // opens dead. The books leave him alive; chapter 344, their last,
        // only orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 60,
          chapter: 179,
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
      chronicle: season3Chronicles['lothar-frey'],
    },
    'walder-rivers': {
      relationships: season3Relationships['walder-rivers'],
      role: { it: 'Figlio di lord Walder Frey', en: 'Son of Lord Walder Frey' },
      log: {
        it: 'Arriva a Delta delle Acque con il fratellastro Lothar per portare a Robb Stark le condizioni di lord Walder Frey, e le espone senza giri di parole.',
        en: 'He comes to Riverrun with his half-brother Lothar to carry Lord Walder Frey’s terms to Robb Stark, and states them bluntly.',
      },
      status: [
        { episode: 60, chapter: 179, source: 'chapter', value: 'alive' },
        // Arya kills him with Lothar, in "The Winds of Winter" (episode 60),
        // the episode that first names him, so the show record opens dead.
        // The books leave him alive; chapter 344 only orders it.
        { episode: 60, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 60,
          chapter: 179,
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
      chronicle: season3Chronicles['walder-rivers'],
    },
    'roslin-frey': {
      relationships: season3Relationships['roslin-frey'],
      role: [
        {
          episode: 26,
          chapter: 179,
          value: {
            it: 'Figlia di lord Walder Frey',
            en: 'Daughter of Lord Walder Frey',
          },
        },
        // She and Edmure marry at the Twins, in "The Rains of Castamere"
        // (episode 29) and before the feast of Catelyn VII (chapter 195).
        {
          episode: 29,
          chapter: 195,
          value: { it: 'Moglie di Edmure Tully', en: 'Edmure Tully’s wife' },
        },
      ],
      log: {
        it: 'Per ricucire l’alleanza con Robb Stark, lord Walder chiede che Edmure Tully la sposi. I suoi fratelli portano la richiesta a Delta delle Acque.',
        en: 'To restore his alliance with Robb Stark, Lord Walder demands that Edmure Tully marry her. Her brothers carry the demand to Riverrun.',
      },
      status: [{ episode: 26, chapter: 179, value: 'alive' }],
      affiliation: [
        {
          episode: 26,
          chapter: 179,
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
      chronicle: season3Chronicles['roslin-frey'],
    },
    'ryman-frey': {
      relationships: season3Relationships['ryman-frey'],
      role: {
        it: 'Nipote di lord Walder Frey',
        en: 'Lord Walder Frey’s grandson',
      },
      log: {
        it: 'Esce dalle Torri Gemelle con tre dei suoi figli per accogliere l’esercito di Robb Stark, che arriva per le nozze di Edmure Tully.',
        en: 'He rides out from the Twins with three of his sons to meet Robb Stark’s host as it arrives for Edmure Tully’s wedding.',
      },
      status: [
        { episode: 29, chapter: 193, source: 'chapter', value: 'alive' },
        // Outlaws hang him near Fairmarket, as Edwyn tells Jaime in Jaime
        // VII of A Feast for Crows (site chapter 270, #1643). Episode 58
        // only orders it.
        { episode: 58, chapter: 270, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 29,
          chapter: 193,
          source: 'chapter',
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
      chronicle: season3Chronicles['ryman-frey'],
    },
    'aegon-frey': {
      relationships: season3Relationships['aegon-frey'],
      role: {
        it: 'Nipote di lord Walder Frey',
        en: 'Lord Walder Frey’s grandson',
      },
      log: {
        it: 'Alle nozze di Edmure Tully, Catelyn Stark gli punta un coltello alla gola per trattare la vita di Robb. Quando Robb viene ucciso, gli taglia la gola.',
        en: 'At Edmure Tully’s wedding, Catelyn Stark holds a knife to his throat to bargain for Robb’s life. When Robb is killed, she cuts it.',
      },
      status: [
        // Killed in Catelyn VII (chapter 195), the chapter that first names
        // him, so the record opens dead.
        { episode: 29, chapter: 195, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 29,
          chapter: 195,
          source: 'chapter',
          factions: ['house-frey'],
          value: { it: 'Casa Frey', en: 'House Frey' },
        },
      ],
      chronicle: season3Chronicles['aegon-frey'],
    },
    // #1638: the Wall and beyond.
    'mance-rayder': {
      relationships: season3Relationships['mance-rayder'],
      role: [
        {
          episode: 21,
          chapter: 151,
          value: { it: 'Re oltre la Barriera', en: 'King-Beyond-the-Wall' },
        },
        // #1984, the books' alone: in Melisandre I of A Dance with Dragons
        // (site chapter 303) she lifts the glamour, and the Lord of Bones at
        // her side is Mance (A Wiki of Ice and Fire, Chapter 31), the pair of
        // his status step. No season-6 episode lists the chapter, so 55, at
        // the same point of the stage, only orders it.
        {
          episode: 55,
          chapter: 303,
          source: 'chapter',
          value: {
            it: 'Ex Re oltre la Barriera, sotto le sembianze del Lord delle Ossa',
            en: 'Former King-Beyond-the-Wall, disguised as the Lord of Bones',
          },
        },
        // #1984, the books' alone: by Jon VII (site chapter 307) he has left
        // Castle Black with six spearwives to find the girl Melisandre saw,
        // as Jon recalls (A Wiki of Ice and Fire, Chapter 35). The text says
        // only that he has gone south. 55, at the same point of the stage,
        // only orders it.
        {
          episode: 55,
          chapter: 307,
          source: 'chapter',
          value: {
            it: 'Ex Re oltre la Barriera, partito verso sud con sei mogli di lancia',
            en: 'Former King-Beyond-the-Wall, gone south with six spearwives',
          },
        },
      ],
      log: {
        it: 'Jon Snow viene portato nella sua tenda e all’inizio scambia un altro uomo per il re. Mance sa che Jon ha ucciso Qhorin il Monco, e gli chiede perché vuole lasciare i Guardiani della notte.',
        en: 'Jon Snow is brought into his tent and at first takes another man for the king. Mance knows that Jon killed Qhorin Halfhand, and asks him why he wants to leave the Night’s Watch.',
      },
      status: [
        { episode: 21, chapter: 151, value: 'alive' },
        // Stage 4 (#1752): Stannis's knights fall on his host and take him
        // in his camp. In "The Children" (episode 40) he throws down his
        // arms before Stannis; in Jon X (chapter 217) he is surrounded and
        // captured while Jon is in his camp to parley.
        { episode: 40, chapter: 217, value: 'captured' },
        // Burned at Castle Black in "The Wars to Come" (episode 41) and in
        // Jon III of A Dance with Dragons (site chapter 282), filed with his
        // drawing's stages (#1646).
        { episode: 41, chapter: 282, value: 'deceased' },
        // The books' alone: Melisandre tells Jon that the man burned was
        // Rattleshirt under a glamour, and Mance lives, in Melisandre I of A
        // Dance with Dragons (site chapter 303). Episode 41 only orders it.
        { episode: 41, chapter: 303, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        { episode: 21, chapter: 151, value: { it: 'Bruti', en: 'Wildlings' } },
      ],
      chronicle: season3Chronicles['mance-rayder'],
    },
    'tormund': {
      relationships: season3Relationships.tormund,
      role: [
        {
          episode: 23,
          chapter: 151,
          value: {
            it: 'Capo dei bruti nell’esercito di Mance Rayder',
            en: 'Wildling chief in Mance Rayder’s host',
          },
        },
        // Stage 5 (#1845), the show's alone: Mance burns in "The Wars To
        // Come" (episode 41) while Tormund is held at Castle Black, captured
        // in episode 39. Mance's death at 41 / 282 orders it.
        {
          episode: 41,
          chapter: 282,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, prigioniero a Castello Nero',
            en: 'Wildling chief, prisoner at Castle Black',
          },
        },
        // Stage 5 (#1845), the show's alone: in "Kill the Boy" (episode 45)
        // Jon unlocks his chains and sends him north to bring the wildlings
        // south of the Wall (Game of Thrones Wiki, episode synopsis). Jon XI
        // of A Dance with Dragons (chapter 325), which the episode page
        // lists for the alliance, only orders it, as it does his status.
        {
          episode: 45,
          chapter: 325,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, liberato da Jon Snow per portare i bruti a sud',
            en: 'Wildling chief, freed by Jon Snow to bring the free folk south',
          },
        },
        // Stage 6 (#1947), the show's alone: he brings the free folk to Castle
        // Black to free Jon's loyal brothers in "Home" (episode 52), and in
        // "The Door" (episode 55) sits at Jon's war council and rides out
        // with Jon to raise an army against the Boltons (Game of Thrones
        // Wiki, Tormund and "The Door"). Chapter 344 orders it.
        {
          episode: 55,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, in marcia con Jon Snow',
            en: 'Wildling chief, marching with Jon Snow',
          },
        },
        // #1984, the books' alone: in Jon XI of A Dance with Dragons (site
        // chapter 325) Jon treats with him at Castle Black, and his people
        // are let through the Wall for hostages and their valuables (A Wiki
        // of Ice and Fire, Chapter 53). No season-6 episode lists the
        // chapter, so 58, at the same point of the stage, only orders it,
        // as it does Val's step in the same scene.
        {
          episode: 58,
          chapter: 325,
          source: 'chapter',
          value: {
            it: 'Capo dei bruti, alleato di Jon Snow per portare la sua gente a sud della Barriera',
            en: 'Wildling chief, allied with Jon Snow to bring his people south of the Wall',
          },
        },
        // Stage 7 (#2550), the show's alone: Jon asks him and his people to
        // man Eastwatch, "Dragonstone" (episode 61). Chapter 344 only orders
        // it.
        {
          episode: 61,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, mandato a difendere Forte Orientale',
            en: 'Wildling chief, sent to hold Eastwatch',
          },
        },
        // Stage 7 (#2550, verifier correction), the show's alone: he leaves
        // Eastwatch with Jon Snow's party, "Eastwatch" (episode 65), and is
        // back on the Wall there with Beric, "The Dragon and the Wolf"
        // (episode 67). Chapter 344 only orders both.
        {
          episode: 65,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, partito oltre la Barriera con Jon Snow per catturare un non morto',
            en: 'Wildling chief, gone beyond the Wall with Jon Snow to capture a wight',
          },
        },
        // Stage 7 (#2550), the show's alone, as above.
        {
          episode: 67,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, di nuovo sulla Barriera a Forte Orientale',
            en: 'Wildling chief, back on the Wall at Eastwatch',
          },
        },
        // Stage 8 (#2633), the show's alone: he leads Eastwatch's survivors south
        // to Last Hearth, "Winterfell" (episode 68), and on to Winterfell, "A
        // Knight of the Seven Kingdoms" (episode 69). Chapter 344 only orders it.
        {
          episode: 68,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, sceso a sud con i superstiti di Forte Orientale',
            en: 'Wildling chief, come south with Eastwatch’s survivors',
          },
        },
        // Stage 8 (#2633), the show's alone: he leaves Winterfell to lead the free
        // folk back north, "The Last of the Starks" (episode 71), and goes beyond
        // the Wall with Jon, "The Iron Throne" (episode 73). Chapter 344 only
        // orders both.
        {
          episode: 71,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, diretto con il popolo libero verso casa, oltre la Barriera',
            en: 'Wildling chief, taking the free folk home beyond the Wall',
          },
        },
        // Stage 8 (#2633), the show's alone, as above.
        {
          episode: 73,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Capo dei bruti, andato oltre la Barriera con Jon Snow',
            en: 'Wildling chief, gone beyond the Wall with Jon Snow',
          },
        },
      ],
      log: {
        it: 'È nella tenda di Mance Rayder quando Jon Snow viene portato davanti al Re oltre la Barriera.',
        en: 'He is in Mance Rayder’s tent when Jon Snow is brought before the King-Beyond-the-Wall.',
      },
      status: [
        { episode: 23, chapter: 151, value: 'alive' },
        // Stage 4 (#1752), the show's alone: the last wildling standing in
        // Castle Black, he is brought down by Jon's crossbow bolts and
        // taken prisoner in "The Watchers on the Wall" (episode 39), and is
        // still held there in "The Children" (episode 40). In the books he
        // escapes Stannis's charge in Jon X; Jon VIII (chapter 208), the
        // battle at the Wall, only orders it.
        { episode: 39, chapter: 208, source: 'episode', value: 'captured' },
        // Stage 5 (#1845), the show's alone: Jon unlocks his chains to win
        // the wildlings' alliance in "Kill the Boy" (episode 45). Jon XI of
        // A Dance with Dragons (chapter 325), where Jon treats with
        // Tormund, which the episode page lists for the alliance, only
        // orders it.
        { episode: 45, chapter: 325, source: 'episode', value: 'alive' },
      ],
      affiliation: [
        { episode: 23, chapter: 151, value: { it: 'Bruti', en: 'Wildlings' } },
      ],
      chronicle: season3Chronicles.tormund,
    },
    'orell': {
      relationships: season3Relationships.orell,
      role: { it: 'Warg dei bruti', en: 'Wildling warg' },
      log: {
        it: 'La sua aquila esplora il terreno davanti all’esercito di Mance Rayder.',
        en: 'His eagle scouts ahead of Mance Rayder’s host.',
      },
      status: [
        // The show's alone: alive at his gate, "Dark Wings, Dark Words"
        // (episode 22). The books open on him dead, killed by Jon in the
        // Skirling Pass before they name him.
        { episode: 22, chapter: 151, source: 'episode', value: 'alive' },
        // Jon kills him at Queenscrown in "The Rains of Castamere" (episode
        // 29). In the books he is dead from his gate, chapter 151.
        { episode: 29, chapter: 151, value: 'deceased' },
      ],
      affiliation: [
        { episode: 22, chapter: 151, value: { it: 'Bruti', en: 'Wildlings' } },
      ],
      chronicle: season3Chronicles.orell,
    },
    'styr': {
      relationships: season3Relationships.styr,
      role: { it: 'Magnar di Thenn', en: 'Magnar of Thenn' },
      log: {
        it: 'È nella tenda di Mance Rayder quando vi viene portato Jon Snow, che all’inizio lo scambia per il re.',
        en: 'He is in Mance Rayder’s tent when Jon Snow is brought in, and Jon at first takes him for the king.',
      },
      status: [
        { episode: 21, chapter: 151, source: 'chapter', value: 'alive' },
        // He dies with his Thenns when the stair at Castle Black comes down
        // on them, in Jon VII (site chapter 199), filed with his drawing's
        // stage (#1646). Episode 39, the show's attack on Castle Black, only
        // orders it.
        { episode: 39, chapter: 199, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 21,
          chapter: 151,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
      chronicle: season3Chronicles.styr,
    },
    'dalla': {
      relationships: season3Relationships.dalla,
      role: { it: 'Moglie di Mance Rayder', en: 'Mance Rayder’s wife' },
      log: {
        it: 'È nella tenda di Mance Rayder, incinta, quando Jon Snow viene portato davanti al re.',
        en: 'She is in Mance Rayder’s tent, with child, when Jon Snow is brought before the king.',
      },
      status: [
        { episode: 21, chapter: 151, source: 'chapter', value: 'alive' },
        // She dies giving birth to Mance's son in the battle beneath the
        // Wall, which Samwell IV (site chapter 219) tells, filed with her
        // drawing's stage (#1646). Episode 40, the show's battle, only
        // orders it.
        { episode: 40, chapter: 219, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 21,
          chapter: 151,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
      chronicle: season3Chronicles.dalla,
    },
    'val': {
      relationships: season3Relationships.val,
      role: [
        {
          episode: 21,
          chapter: 151,
          source: 'chapter',
          value: { it: 'Sorella di Dalla', en: 'Dalla’s sister' },
        },
        // Stage 6 (#1947), books only: Jon sends her into the haunted forest
        // to find Tormund Giantsbane and offer him shelter south of the Wall
        // in Jon VIII (chapter 311), and she rides back with Tormund's terms:
        // the horn sounds for her at the end of Jon X, and in Jon XI
        // (chapter 325) she goes with Jon to Queen Selyse (A Wiki of Ice and
        // Fire, Chapters 39, 49 and 53). Their episodes, at the same point
        // of the stage, only order them.
        {
          episode: 56,
          chapter: 311,
          source: 'chapter',
          value: {
            it: 'Sorella di Dalla, mandata da Jon Snow a cercare Tormund oltre la Barriera',
            en: 'Dalla’s sister, sent by Jon Snow to find Tormund beyond the Wall',
          },
        },
        {
          episode: 58,
          chapter: 325,
          source: 'chapter',
          value: {
            it: 'Sorella di Dalla, tornata a Castello Nero con la gente di Tormund',
            en: 'Dalla’s sister, back at Castle Black with Tormund’s people',
          },
        },
      ],
      log: {
        it: 'È nella tenda di Mance Rayder con la sorella Dalla e con Jarl, il suo amante, quando Jon Snow viene portato davanti al re.',
        en: 'She is in Mance Rayder’s tent with her sister Dalla and Jarl, her lover, when Jon Snow is brought before the king.',
      },
      status: [
        { episode: 21, chapter: 151, source: 'chapter', value: 'alive' },
        // Stage 4 (#1752): she delivers Dalla's son in Mance's tent as
        // Stannis's knights break the host, in Jon X (chapter 217), and
        // the rangers take her and the baby prisoner. Samwell IV (chapter
        // 219) is the first chapter that has her held at Castle Black,
        // where she asks to bring the boy to Mance, so the safe later pin
        // is there. Episode 40 only orders it.
        { episode: 40, chapter: 219, source: 'chapter', value: 'captured' },
        // Stage 6 (#1947): Jon lets her ride out of Castle Black on her word
        // to come back, in Jon VIII (chapter 311).
        { episode: 56, chapter: 311, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 21,
          chapter: 151,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
      chronicle: season3Chronicles.val,
    },
    'jarl': {
      relationships: season3Relationships.jarl,
      role: { it: 'Razziatore dei bruti', en: 'Wildling raider' },
      log: {
        it: 'È nella tenda di Mance Rayder quando Jon Snow viene portato davanti al re, e Mance lo presenta come l’amante di Val.',
        en: 'He is in Mance Rayder’s tent when Jon Snow is brought before the king, and Mance names him as Val’s lover.',
      },
      status: [
        { episode: 21, chapter: 151, source: 'chapter', value: 'alive' },
        // He falls to his death as his band climbs the Wall, in Jon IV
        // (chapter 174). Episode 26, where the show's climb is, only
        // orders it.
        { episode: 26, chapter: 174, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 21,
          chapter: 151,
          source: 'chapter',
          value: { it: 'Bruti', en: 'Wildlings' },
        },
      ],
      chronicle: season3Chronicles.jarl,
    },
    'small-paul': {
      relationships: season3Relationships['small-paul'],
      role: {
        it: 'Confratello dei Guardiani della notte',
        en: 'Brother of the Night’s Watch',
      },
      log: {
        it: 'Va a caccia con Chett vicino al Pugno dei Primi Uomini ed è tra i confratelli che tramano con lui di disertare. Vuole per sé il corvo del lord comandante.',
        en: 'He hunts with Chett near the Fist of the First Men and is one of the brothers plotting with him to desert. He wants the Lord Commander’s raven for himself.',
      },
      status: [
        { episode: 21, chapter: 144, source: 'chapter', value: 'alive' },
        // An Other kills him in the snow as he carries Samwell Tarly, in
        // Samwell I (chapter 162). Episode 21 only orders it.
        { episode: 21, chapter: 162, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 21,
          chapter: 144,
          source: 'chapter',
          factions: ['nights-watch'],
          value: { it: 'Guardiani della notte', en: 'Night’s Watch' },
        },
      ],
      chronicle: season3Chronicles['small-paul'],
    },
    'dirk': {
      relationships: season3Relationships.dirk,
      role: [
        {
          episode: 21,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Ranger dei Guardiani della notte',
            en: 'Ranger of the Night’s Watch',
          },
        },
        // He slits Craster's throat when the mutiny breaks out, in Samwell
        // II (chapter 177). Episode 24, where the show's mutiny is, only
        // orders it.
        {
          episode: 24,
          chapter: 177,
          source: 'chapter',
          value: {
            it: 'Ammutinato alla Fortezza di Craster',
            en: 'Mutineer at Craster’s Keep',
          },
        },
      ],
      log: {
        it: 'È tra i confratelli che tramano con Chett di uccidere il lord comandante e disertare.',
        en: 'He is one of the brothers plotting with Chett to kill the Lord Commander and desert.',
      },
      status: [
        { episode: 21, chapter: 144, source: 'chapter', value: 'alive' },
      ],
      // Mutiny ends his membership (owner, 2026-12-28, #2028), at his role
      // step: he slits Craster's throat in Samwell II (chapter 177). Episode
      // 24 only orders it.
      affiliation: brotherOfTheFist(),
      chronicle: season3Chronicles.dirk,
    },
    'ollo-lophand': {
      relationships: season3Relationships['ollo-lophand'],
      role: [
        {
          episode: 21,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Confratello dei Guardiani della notte',
            en: 'Brother of the Night’s Watch',
          },
        },
        // He stabs the Lord Commander when the mutiny breaks out, in Samwell
        // II (chapter 177). Episode 24 only orders it.
        {
          episode: 24,
          chapter: 177,
          source: 'chapter',
          value: {
            it: 'Ammutinato alla Fortezza di Craster',
            en: 'Mutineer at Craster’s Keep',
          },
        },
      ],
      log: {
        it: 'È tra i confratelli che tramano con Chett di disertare durante la spedizione oltre la Barriera.',
        en: 'He is one of the brothers plotting with Chett to desert on the ranging beyond the Wall.',
      },
      status: [
        { episode: 21, chapter: 144, source: 'chapter', value: 'alive' },
        // Coldhands' ravens kill the deserters in the haunted forest, and
        // Summer finds the largest body, its hand missing and the stump bound
        // in leather, in Bran I of A Dance with Dragons (site chapter 276),
        // filed with his drawing's stage (#1646). Episode 35, where the show
        // ends the mutineers at Craster's Keep, only orders it.
        { episode: 35, chapter: 276, source: 'chapter', value: 'deceased' },
      ],
      // Mutiny ends his membership (owner, 2026-12-28, #2028), at his role
      // step: he stabs the Lord Commander in Samwell II (chapter 177).
      // Episode 24 only orders it.
      affiliation: brotherOfTheFist(),
      chronicle: season3Chronicles['ollo-lophand'],
    },
    'clubfoot-karl': {
      relationships: season3Relationships['clubfoot-karl'],
      role: [
        {
          episode: 21,
          chapter: 144,
          source: 'chapter',
          value: {
            it: 'Attendente dei Guardiani della notte',
            en: 'Steward of the Night’s Watch',
          },
        },
        // Craster goes for him first when the mutiny breaks out, in Samwell
        // II (chapter 177). Episode 24 only orders it.
        {
          episode: 24,
          chapter: 177,
          source: 'chapter',
          value: {
            it: 'Ammutinato alla Fortezza di Craster',
            en: 'Mutineer at Craster’s Keep',
          },
        },
      ],
      log: {
        it: 'Chett lo conta tra i confratelli che diserteranno con lui.',
        en: 'Chett counts him among the brothers who will desert with him.',
      },
      status: [
        { episode: 21, chapter: 144, source: 'chapter', value: 'alive' },
      ],
      // Mutiny ends his membership (owner, 2026-12-28, #2028), at his role
      // step: Craster goes for him first in Samwell II (chapter 177). Episode
      // 24 only orders it.
      affiliation: brotherOfTheFist(),
      chronicle: season3Chronicles['clubfoot-karl'],
    },
    // #1636: Arya, the Brotherhood Without Banners and the Hound.
    'anguy': {
      relationships: season3Relationships.anguy,
      role: {
        it: 'Arciere della Fratellanza senza vessilli',
        en: 'Archer of the Brotherhood Without Banners',
      },
      log: {
        it: 'Con Tom di Settecorrenti e Lem trova Arya Stark, Gendry e Frittella vicino al fiume, e i fuorilegge li portano a una locanda.',
        en: 'With Tom of Sevenstreams and Lem he comes upon Arya Stark, Gendry and Hot Pie by the river, and the outlaws take them to an inn.',
      },
      status: [
        { episode: 22, chapter: 157, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 157,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles.anguy,
    },
    'tom-of-sevenstreams': {
      relationships: season3Relationships['tom-of-sevenstreams'],
      role: {
        it: 'Cantante della Fratellanza senza vessilli',
        en: 'Singer of the Brotherhood Without Banners',
      },
      log: {
        it: 'Con Lem e Anguy trova Arya Stark, Gendry e Frittella vicino al fiume e li porta a una locanda, cantando lungo la strada. Lì dà ad Arya un foglio che promette di pagare i loro cavalli dopo la guerra.',
        en: 'With Lem and Anguy he comes upon Arya Stark, Gendry and Hot Pie by the river and takes them to an inn, singing on the way. There he gives Arya a paper that promises to pay for their horses after the war.',
      },
      status: [
        { episode: 22, chapter: 157, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 157,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles['tom-of-sevenstreams'],
    },
    'lem': {
      relationships: season3Relationships.lem,
      role: {
        it: 'Fuorilegge della Fratellanza senza vessilli',
        en: 'Outlaw of the Brotherhood Without Banners',
      },
      log: {
        it: 'Con Tom di Settecorrenti e Anguy trova Arya Stark, Gendry e Frittella vicino al fiume. Alla locanda Arya prova a scappare e lo colpisce in faccia con un boccale.',
        en: 'With Tom of Sevenstreams and Anguy he comes upon Arya Stark, Gendry and Hot Pie by the river. At the inn Arya tries to run and hits him in the face with a tankard.',
      },
      status: [
        { episode: 22, chapter: 157, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 157,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles.lem,
    },
    'jack-be-lucky': {
      relationships: season3Relationships['jack-be-lucky'],
      role: {
        it: 'Fuorilegge della Fratellanza senza vessilli',
        en: 'Outlaw of the Brotherhood Without Banners',
      },
      log: {
        it: 'Cavalca con i fuorilegge che portano Arya Stark da lord Beric. In un villaggio che sembra abbandonato suona il corno, e gli abitanti escono ad accogliere la banda.',
        en: 'He rides with the outlaws who are taking Arya Stark to Lord Beric. At a village that looks abandoned he blows his horn, and its people come out to greet the band.',
      },
      status: [
        { episode: 22, chapter: 161, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 161,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles['jack-be-lucky'],
    },
    'greenbeard': {
      relationships: season3Relationships.greenbeard,
      role: {
        it: 'Fuorilegge della Fratellanza senza vessilli',
        en: 'Outlaw of the Brotherhood Without Banners',
      },
      log: {
        it: 'Cavalca con i fuorilegge che portano Arya Stark da lord Beric. Con Tom e Lem ascolta in disparte i sogni di una vecchia nana.',
        en: 'He rides with the outlaws who are taking Arya Stark to Lord Beric. With Tom and Lem he listens in private to the dreams of an old dwarf woman.',
      },
      status: [
        { episode: 22, chapter: 166, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 22,
          chapter: 166,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles.greenbeard,
    },
    'mad-huntsman': {
      relationships: season3Relationships['mad-huntsman'],
      role: { it: 'Cacciatore', en: 'Huntsman' },
      log: {
        it: 'Cattura gli uomini del nord che hanno saccheggiato le terre intorno e li lascia morire di fame nelle gabbie. Una notte porta in città in catene un nuovo prigioniero, Sandor Clegane.',
        en: 'He catches the northmen who have plundered the lands around and leaves them to starve in cages. One night he brings a new prisoner into the town in chains: Sandor Clegane.',
      },
      status: [
        { episode: 24, chapter: 173, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        // At his gate he keeps his own cages and his own prisoner. He hands
        // Sandor over to the outlaws and stands with them at the hollow hill
        // in Arya VI (chapter 178); episode 25 only orders it.
        {
          episode: 24,
          chapter: 173,
          source: 'chapter',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
        {
          episode: 25,
          chapter: 178,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles['mad-huntsman'],
    },
    'edric-dayne': {
      relationships: season3Relationships['edric-dayne'],
      role: {
        it: 'Lord di Stelle al Tramonto, scudiero di Beric Dondarrion',
        en: 'Lord of Starfall, squire to Beric Dondarrion',
      },
      log: {
        it: 'È lo scudiero di lord Beric e lo chiamano Ned, come il padre di Arya. Le racconta di aver visto Eddard Stark al torneo del Primo Cavaliere, e che il padre di Arya amava sua zia Ashara. Harwin non lo smentisce.',
        en: 'He is Lord Beric’s squire, and he is called Ned, like Arya’s father. He tells Arya he saw Eddard Stark at the Hand’s tourney, and that her father loved his aunt Ashara. Harwin does not deny it.',
      },
      status: [
        { episode: 27, chapter: 187, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 27,
          chapter: 187,
          source: 'chapter',
          value: {
            it: 'Fratellanza senza vessilli',
            en: 'Brotherhood Without Banners',
          },
        },
      ],
      chronicle: season3Chronicles['edric-dayne'],
    },
    'ghost-of-high-heart': {
      relationships: season3Relationships['ghost-of-high-heart'],
      role: { it: 'Veggente di Cuore Alto', en: 'Seer of High Heart' },
      log: {
        it: 'Quando i fuorilegge tornano a Cuore Alto, racconta i suoi sogni a lord Beric e chiede una canzone in cambio. Caccia via Arya, poi dice loro di cercare sua madre alle Torri Gemelle, dove ci sarà un matrimonio.',
        en: 'When the outlaws come back to High Heart, she tells Lord Beric her dreams and asks for a song in payment. She sends Arya away, then tells them to seek her mother at the Twins, where there is to be a wedding.',
      },
      status: [
        { episode: 27, chapter: 187, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 27,
          chapter: 187,
          source: 'chapter',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
      ],
      chronicle: season3Chronicles['ghost-of-high-heart'],
    },
    // #1637: Jaime, Brienne and Harrenhal.
    'qyburn': {
      relationships: season3Relationships.qyburn,
      // The gate texts hold what both media tell at his gates: the show's
      // 21 has him give his name to Robb while Talisa tends his wound, the
      // books' 175 has Roose Bolton set him to clean Jaime's stump. What he
      // is comes as dated steps, by medium.
      role: [
        {
          episode: 21,
          chapter: 175,
          value: {
            it: 'Con gli uomini del Nord a Harrenhal',
            en: 'With the northmen at Harrenhal',
          },
        },
        // Books only: Roose Bolton has him cleanse and bandage Jaime's
        // stump, in Jaime IV (chapter 175), his gate. Episode 21 only orders
        // it. That he was a maester is not in the cached chapters through
        // 196, so no step tells it.
        {
          episode: 21,
          chapter: 175,
          source: 'chapter',
          value: {
            it: 'Guaritore al servizio di Roose Bolton',
            en: 'Healer in Roose Bolton’s service',
          },
        },
        // Show only: he treats Jaime's stump, and tells him the Citadel
        // stripped him of his chain for his experiments, in "Kissed by Fire"
        // (episode 25). Chapter 175 only orders it.
        {
          episode: 25,
          chapter: 175,
          source: 'episode',
          value: {
            it: 'Guaritore privato della catena di maestro',
            en: 'Healer stripped of his maester’s chain',
          },
        },
        // Stage 5 (#1842): master of whisperers on the queen's small
        // council, in Varys's place: "The House of Black and White" (episode
        // 42) and Cersei IV of A Feast for Crows (site chapter 243).
        {
          episode: 42,
          chapter: 243,
          value: { it: 'Maestro dei sussurri', en: 'Master of whisperers' },
        },
        // The council that governs after Cersei's fall drops him, though he
        // still runs Varys's whisperers for it: Qyburn tells Cersei in
        // Cersei X of A Feast for Crows (site chapter 269, Chapter 43). The
        // show keeps him at Cersei's side; episode 47 only orders it.
        {
          episode: 47,
          chapter: 269,
          source: 'chapter',
          value: {
            it: 'Fuori dal concilio ristretto, ancora a capo dei sussurratori',
            en: 'Off the small council, still running the whisperers',
          },
        },
        // Stage 6 (#1945), the show's alone: Cersei makes him her Hand after
        // the Great Sept burns, in "The Winds of Winter" (episode 60; Game of
        // Thrones Wiki, Qyburn). The books give him no such post; chapter
        // 344, the epilogue the episode adapts, only orders it.
        {
          episode: 60,
          chapter: 344,
          source: 'episode',
          value: {
            it: 'Primo Cavaliere della regina',
            en: 'Hand of the Queen',
          },
        },
      ],
      log: {
        it: 'Si trova a Harrenhal mentre il castello è in mano agli uomini del Nord.',
        en: 'He is at Harrenhal while the northmen hold the castle.',
      },
      status: [
        { episode: 21, chapter: 175, value: 'alive' },
        // The Mountain kills him in the fall of King's Landing, in "The
        // Bells" (episode 72, #1645). The show's alone: the books leave him
        // alive, so chapter 344, their last, only orders it.
        { episode: 72, chapter: 344, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        // Show only: the northmen find him alive among the prisoners Ser
        // Gregor's men put to the sword, and he gives Robb his name, in
        // "Valar Dohaeris" (episode 21).
        {
          episode: 21,
          chapter: 175,
          source: 'episode',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
        // Roose Bolton has him tend Jaime's stump, in "Kissed by Fire"
        // (episode 25; the show's Qyburn stays at Harrenhal when Robb leaves
        // Roose in command) and Jaime IV (chapter 175), the books' gate.
        {
          episode: 25,
          chapter: 175,
          value: {
            it: 'Al servizio di Roose Bolton',
            en: 'In Roose Bolton’s service',
          },
        },
        // Stage 4 (#1748): the queen sets him to save the Mountain from the
        // poisoned wounds Pycelle cannot heal, in "The Children" (episode
        // 40). The books tell the same past the stage, in Cersei II of A
        // Feast for Crows (site chapter 233), so that later pin stands
        // (#852). "Two Swords" (31) already has him fit Jaime's golden
        // hand for Cersei (owner check).
        {
          episode: 40,
          chapter: 233,
          value: {
            it: 'Al servizio della regina Cersei',
            en: 'In Queen Cersei’s service',
          },
        },
      ],
      chronicle: season3Chronicles.qyburn,
    },
    'steelshanks-walton': {
      relationships: season3Relationships['steelshanks-walton'],
      role: [
        {
          episode: 27,
          chapter: 181,
          source: 'chapter',
          value: {
            it: 'Soldato al servizio di Roose Bolton',
            en: 'Soldier in Roose Bolton’s service',
          },
        },
        // He leads the two hundred Dreadfort men who take Jaime to King's
        // Landing, and Jaime turns him back to Harrenhal for Brienne, in
        // Jaime VI (chapter 188).
        {
          episode: 27,
          chapter: 188,
          source: 'chapter',
          value: {
            it: 'Capitano della scorta di Jaime Lannister',
            en: 'Captain of Jaime Lannister’s escort',
          },
        },
        // Stage 4 (#1751): with Jaime delivered to King's Landing, he makes
        // ready to ride back north to the Dreadfort with his men and a girl
        // the court sends to Roose Bolton, in Jaime IX (chapter 216).
        // "Oathkeeper" (episode 34), which adapts Jaime IX, only orders it.
        {
          episode: 34,
          chapter: 216,
          source: 'chapter',
          value: {
            it: 'Capitano della scorta che torna a Forte Terrore',
            en: 'Captain of the escort riding back to the Dreadfort',
          },
        },
      ],
      log: {
        it: 'È un soldato di Roose Bolton a Harrenhal. Roose lo nomina a Jaime Lannister come un uomo di ferrea lealtà.',
        en: 'A soldier of Roose Bolton’s at Harrenhal. Roose names him to Jaime Lannister as a man of iron loyalty.',
      },
      status: [
        { episode: 27, chapter: 181, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 27,
          chapter: 181,
          source: 'chapter',
          factions: ['house-bolton'],
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
      ],
      chronicle: season3Chronicles['steelshanks-walton'],
    },
    // #1640: Dragonstone. The three are the books' alone, and each opens at
    // Davos IV (chapter 180), the first chapter whose synopsis has his name
    // in speech (see the entries).
    'axell-florent': {
      relationships: season3Relationships['axell-florent'],
      role: [
        {
          episode: 28,
          chapter: 180,
          source: 'chapter',
          value: {
            it: 'Castellano di Roccia del Drago',
            en: 'Castellan of Dragonstone',
          },
        },
        // Stage 6 (#1973, chronicle verifier): he uses the title of Queen's
        // Hand in Jon VIII of A Dance with Dragons (chapter 311), where
        // Cotter Pyke's letters disparage him (A Wiki of Ice and Fire, Axell
        // Florent, citing Chapter 39). Episode 56 only orders it, by the
        // Wall's step rule (#1947).
        {
          episode: 56,
          chapter: 311,
          source: 'chapter',
          value: {
            it: 'Primo Cavaliere della regina Selyse',
            en: 'Hand of Queen Selyse',
          },
        },
      ],
      log: {
        it: 'Zio della regina Selyse, è tra gli uomini della regina, i seguaci del Signore della Luce. Quando Davos Seaworth torna a Roccia del Drago lo arresta per aver tramato contro Melisandre. Vuole diventare Primo Cavaliere del re, e minaccia Davos se non lo aiuta.',
        en: 'Queen Selyse’s uncle, he is one of the queen’s men, the followers of the Lord of Light. When Davos Seaworth comes back to Dragonstone he arrests him for plotting against Melisandre. He wants to be the king’s Hand, and threatens Davos if he does not help him.',
      },
      status: [
        { episode: 28, chapter: 180, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 28,
          chapter: 180,
          source: 'chapter',
          value: { it: 'Casa Florent', en: 'House Florent' },
        },
      ],
      chronicle: season3Chronicles['axell-florent'],
    },
    'alester-florent': {
      relationships: season3Relationships['alester-florent'],
      role: {
        it: 'Ex Primo Cavaliere di re Stannis',
        en: 'Former Hand of King Stannis',
      },
      log: {
        it: 'Dopo la battaglia delle Acque Nere Stannis lo nomina suo Primo Cavaliere. Scrive a Tywin Lannister per offrire la pace a nome di Stannis, e per questo è gettato in prigione come traditore. Stannis lo condanna a morte.',
        en: 'After the battle on the Blackwater Stannis makes him his Hand. He writes to Tywin Lannister to offer peace in Stannis’s name, and is thrown in the dungeon as a traitor for it. Stannis condemns him to death.',
      },
      status: [
        { episode: 28, chapter: 180, source: 'chapter', value: 'imprisoned' },
        // Burned alive by Melisandre for a fair wind when Stannis sails
        // north, as Davos remembers in Davos I of A Dance with Dragons (site
        // chapter 281; A Wiki of Ice and Fire, Alester Florent). Episode 41,
        // when the show's Stannis is at the Wall, only orders it (#1648).
        { episode: 41, chapter: 281, source: 'chapter', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 28,
          chapter: 180,
          source: 'chapter',
          value: { it: 'Casa Florent', en: 'House Florent' },
        },
      ],
      chronicle: season3Chronicles['alester-florent'],
    },
    'edric-storm': {
      relationships: season3Relationships['edric-storm'],
      role: {
        it: 'Figlio bastardo di re Robert',
        en: 'King Robert’s bastard son',
      },
      log: {
        it: 'Vive a Roccia del Drago e gioca con la principessa Shireen e il suo giullare. Melisandre vuole bruciarlo, perché nel suo sangue c’è il potere di un re. Stannis rifiuta, ma getta nel fuoco tre sanguisughe piene del suo sangue, nominando i tre re rivali.',
        en: 'He lives on Dragonstone and plays with Princess Shireen and her fool. Melisandre wants to burn him for the power of a king’s blood in him. Stannis refuses, but throws three leeches full of his blood into the fire, naming the three rival kings.',
      },
      status: [
        { episode: 28, chapter: 180, source: 'chapter', value: 'alive' },
      ],
      affiliation: [
        {
          episode: 28,
          chapter: 180,
          source: 'chapter',
          factions: ['house-baratheon'],
          value: { it: 'Casa Baratheon', en: 'House Baratheon' },
        },
      ],
      chronicle: season3Chronicles['edric-storm'],
    },
    // #1641: Bran's road and Theon.
    // The show alone, so chapter 284 (Reek I of A Dance with Dragons, the
    // chapter the scene adapts) only orders every entry. Episode 27 shows
    // only the scene: whom she serves and her bond with Ramsay are told in
    // season 4, steps for the stage that reaches it.
    'myranda': {
      relationships: season3Relationships.myranda,
      chronicle: season3Chronicles.myranda,
      role: [
        {
          episode: 27,
          chapter: 284,
          source: 'episode',
          value: {
            it: 'Giovane donna nella prigione di Theon',
            en: 'Young woman at Theon’s prison',
          },
        },
        // Stage 4 (#1753): she shares Ramsay's bed in "The Laws of Gods and
        // Men" (episode 36), the first scene that shows them as lovers; she
        // hunts a servant girl with him in "The Lion and the Rose" (32)
        // (Game of Thrones Wiki, Myranda; #1788 review).
        {
          episode: 36,
          chapter: 284,
          source: 'episode',
          value: { it: 'Amante di Ramsay Snow', en: 'Ramsay Snow’s lover' },
        },
      ],
      log: {
        it: 'Con un’altra ragazza, Violet, libera Theon dalla croce a cui è legato, lo stende su un letto e lo seduce. Poi entra il suo carceriere, che fa tenere fermo Theon per evirarlo.',
        en: 'With another young woman, Violet, she frees Theon from the cross he is bound to, lays him on a bed and seduces him. Then his captor comes in and has Theon held down to geld him.',
      },
      status: [
        { episode: 27, chapter: 284, source: 'episode', value: 'alive' },
        // She dies at Winterfell in "Mother's Mercy" (episode 50), filed
        // with her drawing's stage (#1649). Theon I of A Dance with Dragons
        // (chapter 323), where Theon escapes the castle, orders it.
        { episode: 50, chapter: 323, source: 'episode', value: 'deceased' },
      ],
      affiliation: [
        {
          episode: 27,
          chapter: 284,
          source: 'episode',
          value: { it: 'Nessuna fedeltà', en: 'No allegiance' },
        },
        // Stage 4 (#1753): she rides out from the Dreadfort with Ramsay and
        // his dogs in "The Lion and the Rose" (episode 32); the Game of
        // Thrones Wiki files her with House Bolton.
        {
          episode: 32,
          chapter: 284,
          source: 'episode',
          factions: ['house-bolton'],
          value: { it: 'Casa Bolton', en: 'House Bolton' },
        },
      ],
    },
    // #1752, the fourth stage's Wall and beyond. His log holds what both
    // media tell at their gates: in Jon II (chapter 159) he rides into
    // Mance's camp at the head of the giants and Tormund names him to Jon;
    // in "The Children" (episode 40) Mance names him to Jon after the
    // battle, where he rode a mammoth to the gate.
    'mag-the-mighty': {
      relationships: season3Relationships['mag-the-mighty'],
      chronicle: season3Chronicles['mag-the-mighty'],
      role: {
        it: 'Gigante dell’esercito di Mance Rayder',
        en: 'Giant in Mance Rayder’s host',
      },
      log: {
        it: 'Cavalca un mammut alla testa dei giganti che seguono Mance Rayder. Jon Snow sente il suo nome da uno dei capi dei bruti.',
        en: 'He rides a mammoth at the head of the giants who follow Mance Rayder. Jon Snow hears his name from one of the wildling leaders.',
      },
      status: [
        // The books' alone: alive at his gate, Jon II (chapter 159).
        // Episode 40 only orders it.
        { episode: 40, chapter: 159, source: 'chapter', value: 'alive' },
        // He breaks into the tunnel beneath the Wall and dies there. In the
        // show he is dead from his gate: he dies fighting Grenn's men at
        // the inner gate in "The Watchers on the Wall" (episode 39), the
        // night before Mance names him. In Jon VIII (chapter 208) Jon finds
        // him dead beside Donal Noye, each killed by the other.
        { episode: 40, chapter: 208, value: 'deceased' },
      ],
      affiliation: [
        { episode: 40, chapter: 159, value: { it: 'Bruti', en: 'Wildlings' } },
      ],
    },
  },
  entries: [
    // #1639: Essos, Daenerys at Astapor and Yunkai.
    // Show: in "Walk of Punishment" (episode 23) Daenerys takes her from the
    // slaver as part of the deal and asks her name (Game of Thrones Wiki,
    // Missandei); "Valar Dohaeris" (episode 21), where she first translates
    // for him, names her in narration only. Books: Daenerys III (chapter
    // 171), Daenerys asks her name in High Valyrian to proclaim her free
    // (A Wiki of Ice and Fire, Missandei); in Daenerys II (chapter 167) she
    // is only the slave girl who translates.
    {
      id: 'missandei',
      kind: 'character',
      revealedAtEpisode: 23,
      revealedAtChapter: 171,
      name: { it: 'Missandei', en: 'Missandei' },
      summary: {
        it: 'Una giovane interprete di Astapor, presa al suo servizio da Daenerys.',
        en: 'A young interpreter from Astapor, taken into Daenerys’s service.',
      },
      visual: { art: 'missandei', tint: 'violet' },
    },
    // Books only: the slaver who sells Daenerys the Unsullied, in Daenerys
    // II and III (chapters 167 and 171). A Wiki of Ice and Fire's synopses
    // name him in narration; no quoted line seen says his name, so he takes
    // the later chapter, 171, where he strikes the bargain and dies (an
    // owner check: if Daenerys II names him in speech, 167). The show has
    // him in "Valar Dohaeris", "Walk of Punishment" and "And Now His Watch
    // Is Ended" (episodes 21, 23 and 24), but no quote on the Game of
    // Thrones Wiki has his name said ("Tell the Good Master"), so he is the
    // books' alone (an owner check). Episode 24, where the show burns him,
    // only orders him.
    {
      id: 'kraznys-mo-nakloz',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 24,
      revealedAtChapter: 171,
      name: { it: 'Kraznys mo Nakloz', en: 'Kraznys mo Nakloz' },
      summary: {
        it: 'Uno schiavista di Astapor, dei Buoni Padroni, che addestra e vende gli Immacolati.',
        en: 'A slaver of Astapor, one of the Good Masters, who trains and sells the Unsullied.',
      },
      visual: { art: 'kraznys-mo-nakloz', tint: 'yellow' },
    },
    // Show: in "Kissed by Fire" (episode 25) the Unsullied pick him as their
    // leader, and when Daenerys asks his name he introduces himself as Grey
    // Worm (quoted on the Game of Thrones Wiki). Books: Daenerys IV (chapter
    // 186), the Unsullied choose him as an officer, and he keeps his name:
    // "Grey Worm is the name this one drew the day Daenerys Stormborn set
    // him free" (quoted on A Wiki of Ice and Fire's Grey Worm page).
    {
      id: 'grey-worm',
      kind: 'character',
      revealedAtEpisode: 25,
      revealedAtChapter: 186,
      name: { it: 'Verme Grigio', en: 'Grey Worm' },
      summary: {
        it: 'Un Immacolato, scelto dai suoi compagni come ufficiale.',
        en: 'One of the Unsullied, chosen by his brothers as an officer.',
      },
      visual: { art: 'grey-worm', tint: 'ocher' },
    },
    // Show: in "The Bear and the Maiden Fair" (episode 27) Missandei
    // announces the Yunkish envoy as Razdal mo Eraz, one of the Wise
    // Masters. Books: Daenerys IV (chapter 186), the Wise Masters' envoy to
    // her camp is Grazdan mo Eraz (A Wiki of Ice and Fire's synopsis and
    // Appearing list; no quote seen). The show renamed him (Game of Thrones
    // Wiki, Razdal mo Eraz) and never says Grazdan, and the books never say
    // Razdal, so an episode reader gets the show's name (`episodeName`, past
    // the last chapter).
    {
      id: 'grazdan-mo-eraz',
      kind: 'character',
      episodeName: {
        name: { it: 'Razdal mo Eraz', en: 'Razdal mo Eraz' },
        chapter: 345,
      },
      revealedAtEpisode: 27,
      revealedAtChapter: 186,
      name: { it: 'Grazdan mo Eraz', en: 'Grazdan mo Eraz' },
      summary: {
        it: 'Uno schiavista di Yunkai, dei Saggi Padroni, mandato a trattare con Daenerys.',
        en: 'A slaver of Yunkai, one of the Wise Masters, sent to treat with Daenerys.',
      },
      visual: { art: 'grazdan-mo-eraz', tint: 'lavender' },
    },
    // Show: in "Second Sons" (episode 28) he invites Daenerys to "come sit on
    // Mero's lap" (quoted on the Game of Thrones Wiki). Books: Daenerys IV
    // (chapter 186), the captain of the Second Sons comes to her camp
    // (A Wiki of Ice and Fire's synopsis and Appearing list; no quote seen).
    {
      id: 'mero',
      kind: 'character',
      revealedAtEpisode: 28,
      revealedAtChapter: 186,
      name: { it: 'Mero', en: 'Mero' },
      summary: {
        it: 'Un mercenario, capitano dei Secondi Figli.',
        en: 'A sellsword, captain of the Second Sons.',
      },
      visual: { art: 'mero', tint: 'orange' },
    },
    // Show: in "Second Sons" (episode 28) he swears to Daenerys that "the
    // Second Sons are yours, and so is Daario Naharis" (quoted on the Game
    // of Thrones Wiki). Books: Daenerys IV (chapter 186), Jorah warns her
    // that "Daario Naharis is not one of them", the men worthy of trust
    // (quoted on A Wiki of Ice and Fire's Daario page).
    {
      id: 'daario-naharis',
      kind: 'character',
      revealedAtEpisode: 28,
      revealedAtChapter: 186,
      name: { it: 'Daario Naharis', en: 'Daario Naharis' },
      summary: {
        it: 'Un mercenario di Tyrosh, che a Yunkai passa dalla parte di Daenerys.',
        en: 'A Tyroshi sellsword who goes over to Daenerys at Yunkai.',
      },
      visual: { art: 'daario-naharis', tint: 'cyan' },
    },
    // Books only: Daenerys IV (chapter 186), one of the three captains of
    // the Stormcrows, who refuses Daenerys's offer at the parley (A Wiki of
    // Ice and Fire's synopsis and Appearing list; no quote seen). The show
    // has him in "Second Sons" (episode 28), but its synopsis names him in
    // narration and no quote has his name said, so he is the books' alone
    // (an owner check). Episode 28 only orders him.
    {
      id: 'prendahl-na-ghezn',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 28,
      revealedAtChapter: 186,
      name: { it: 'Prendahl na Ghezn', en: 'Prendahl na Ghezn' },
      summary: {
        it: 'Un mercenario ghiscariano, uno dei tre capitani dei Corvi della Tempesta.',
        en: 'A Ghiscari sellsword, one of the three captains of the Stormcrows.',
      },
      visual: { art: 'prendahl-na-ghezn', tint: 'sand' },
    },
    // #1634: King's Landing.
    //
    // Show: "Dark Wings, Dark Words" (episode 22), Loras brings Sansa to the
    // gardens and Margaery introduces their grandmother, Lady Olenna. Books:
    // Sansa I (site chapter 150), Margaery's invitation asks Sansa to sup
    // with her and her grandmother, the Lady Olenna Tyrell.
    {
      id: 'olenna-tyrell',
      kind: 'character',
      revealedAtEpisode: 22,
      revealedAtChapter: 150,
      name: { it: 'Olenna Tyrell', en: 'Olenna Tyrell' },
      shortNames: {
        add: [
          {
            episode: 46,
            chapter: 150,
            name: { it: 'Regina di Spine', en: 'Queen of Thorns' },
          },
        ],
      },
      summary: {
        it: 'La nonna di Margaery e Loras Tyrell, matriarca di Casa Tyrell.',
        en: 'The grandmother of Margaery and Loras Tyrell, matriarch of House Tyrell.',
      },
      visual: { art: 'olenna-tyrell', tint: 'green' },
    },
    // Books: Sansa I (site chapter 150), Sansa is introduced to all of
    // Margaery's cousins at the supper in the Maidenvault. The show's
    // cousins are unnamed; episode 22 only orders the three records.
    {
      id: 'megga-tyrell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 150,
      name: { it: 'Megga Tyrell', en: 'Megga Tyrell' },
      summary: {
        it: 'Una cugina di Margaery Tyrell, tra le sue compagne ad Approdo del Re.',
        en: 'A cousin of Margaery Tyrell, one of her companions in King’s Landing.',
      },
      visual: { art: 'megga-tyrell', tint: 'yellow' },
    },
    {
      id: 'alla-tyrell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 150,
      name: { it: 'Alla Tyrell', en: 'Alla Tyrell' },
      // “Alla” is an Italian preposition (“alla locanda”).
      shortNames: { drop: ['Alla'] },
      summary: {
        it: 'Una cugina di Margaery Tyrell, tra le sue compagne ad Approdo del Re.',
        en: 'A cousin of Margaery Tyrell, one of her companions in King’s Landing.',
      },
      visual: { art: 'alla-tyrell', tint: 'pink' },
    },
    {
      id: 'elinor-tyrell',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 150,
      name: { it: 'Elinor Tyrell', en: 'Elinor Tyrell' },
      summary: {
        it: 'Una cugina di Margaery Tyrell che le fa compagnia ad Approdo del Re, con le cugine più giovani.',
        en: 'A cousin of Margaery Tyrell who keeps her company in King’s Landing, with the younger cousins.',
      },
      visual: { art: 'elinor-tyrell', tint: 'teal' },
    },
    // Books: Tyrion V (site chapter 182), Tyrion rides out to greet the
    // Dornishmen and finds them led by Prince Oberyn, not Prince Doran. The
    // show meets him in season 4: in "Two Swords" (episode 31) Lord
    // Blackmont tells Tyrion that Doran's brother, Prince Oberyn, has come in
    // his place (the synopsis's paraphrase; no quote read has his name,
    // #1741).
    {
      id: 'oberyn-martell',
      kind: 'character',
      revealedAtEpisode: 31,
      revealedAtChapter: 182,
      name: { it: 'Oberyn Martell', en: 'Oberyn Martell' },
      shortNames: {
        add: [
          {
            episode: 38,
            chapter: 182,
            name: { it: 'Vipera Rossa', en: 'Red Viper' },
          },
        ],
      },
      summary: {
        it: 'Un principe di Dorne, fratello minore del principe Doran Martell.',
        en: 'A prince of Dorne, the younger brother of Prince Doran Martell.',
      },
      visual: { art: 'oberyn-martell', tint: 'orange' },
    },
    // Books: Tyrion V (site chapter 182), Oberyn tells Tyrion that "Ellaria
    // is curious". The show meets her in season 4: Oberyn introduces her to
    // Tywin and Cersei at the wedding of "The Lion and the Rose" (episode
    // 32). In "Two Swords" (31) no quote read has her name said.
    {
      id: 'ellaria-sand',
      kind: 'character',
      revealedAtEpisode: 32,
      revealedAtChapter: 182,
      name: { it: 'Ellaria Sand', en: 'Ellaria Sand' },
      summary: {
        it: 'L’amante del principe Oberyn Martell, che lo segue da Dorne.',
        en: 'Prince Oberyn Martell’s paramour, who travels with him from Dorne.',
      },
      visual: { art: 'ellaria-sand', tint: 'wine' },
    },
    // #1635: Robb's war and the Riverlands.
    //
    // Books only: Catelyn II (site chapter 158), Robb introduces her at
    // Riverrun as his lady wife. The show gives Robb Talisa instead;
    // episode 23, where he comes to Riverrun with his wife, only orders her.
    {
      id: 'jeyne-westerling',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 23,
      revealedAtChapter: 158,
      name: { it: 'Jeyne Westerling', en: 'Jeyne Westerling' },
      summary: {
        it: 'Una giovane nobile di Casa Westerling, la moglie di Robb Stark.',
        en: 'A young lady of House Westerling, Robb Stark’s wife.',
      },
      visual: { art: 'jeyne-westerling', tint: 'flamingo' },
    },
    // Books only: Catelyn II (site chapter 158), Robb introduces him to his
    // mother with Lady Sybell and her children. The show has no Westerlings;
    // episode 23 only orders him.
    {
      id: 'rolph-spicer',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 23,
      revealedAtChapter: 158,
      name: { it: 'Rolph Spicer', en: 'Rolph Spicer' },
      summary: {
        it: 'Un cavaliere di Casa Spicer, zio di Jeyne Westerling.',
        en: 'A knight of House Spicer, Jeyne Westerling’s uncle.',
      },
      visual: { art: 'rolph-spicer', tint: 'sand' },
    },
    // Books only: Catelyn II (site chapter 158), in the same introduction as
    // his sister Jeyne. Episode 23 only orders him.
    {
      id: 'raynald-westerling',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 23,
      revealedAtChapter: 158,
      name: { it: 'Raynald Westerling', en: 'Raynald Westerling' },
      summary: {
        it: 'Un cavaliere di Casa Westerling, fratello di Jeyne Westerling.',
        en: 'A knight of House Westerling, Jeyne Westerling’s brother.',
      },
      visual: { art: 'raynald-westerling', tint: 'azure' },
    },
    // Show: "Walk of Punishment" (episode 23), Edmure names the hostages he
    // took, "Willem Lannister, Martyn Lannister". Books: Catelyn III (site
    // chapter 164), his body and Tion Frey's are laid before Robb; earlier
    // books only mention him, so the books' record opens dead.
    {
      id: 'willem-lannister',
      kind: 'character',
      revealedAtEpisode: 23,
      revealedAtChapter: 164,
      name: { it: 'Willem Lannister', en: 'Willem Lannister' },
      // Yoren’s brother Willem is another man.
      shortNames: { drop: ['Willem'] },
      summary: {
        it: 'Un giovane scudiero di Casa Lannister, fatto prigioniero dalla parte di Robb Stark.',
        en: 'A young squire of House Lannister, taken prisoner by Robb Stark’s side.',
      },
      visual: { art: 'willem-lannister', tint: 'ivory' },
    },
    // Show only: "Walk of Punishment" (episode 23), in the same line as his
    // brother Willem. The books' Martyn is only mentioned, a captive at
    // Riverrun who is exchanged and never seen; chapter 164 only orders him.
    {
      id: 'martyn-lannister',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 23,
      revealedAtChapter: 164,
      name: { it: 'Martyn Lannister', en: 'Martyn Lannister' },
      // Martyn Rivers, a Frey bastard, is another man.
      shortNames: { drop: ['Martyn'] },
      summary: {
        it: 'Un giovane scudiero di Casa Lannister, prigioniero a Delta delle Acque con il fratello Willem.',
        en: 'A young squire of House Lannister, held prisoner at Riverrun with his brother Willem.',
      },
      visual: { art: 'martyn-lannister', tint: 'yellow' },
    },
    // Books: Catelyn IV (site chapter 179), he and Walder Rivers come to
    // Riverrun with Lord Walder's terms, and Robb asks him to help launch
    // Lord Hoster's funeral boat. Show: "The Winds of Winter" (episode 60),
    // Lord Walder asks where "Black Walder and Lothar" are; "The Climb"
    // (episode 26) and "The Rains of Castamere" name him only in narration
    // (owner check). He dies in episode 60, so the show record opens dead.
    {
      id: 'lothar-frey',
      kind: 'character',
      revealedAtEpisode: 60,
      revealedAtChapter: 179,
      name: { it: 'Lothar Frey', en: 'Lothar Frey' },
      summary: {
        it: 'Uno dei figli di lord Walder Frey, che parla a nome del padre nelle trattative con Robb Stark.',
        en: 'One of Lord Walder Frey’s sons, who speaks for his father in his dealings with Robb Stark.',
      },
      visual: { art: 'lothar-frey', tint: 'teal' },
    },
    // Books: Catelyn IV (site chapter 179), he comes to Riverrun with his
    // half-brother Lothar. Show: "The Winds of Winter" (episode 60), in the
    // same line, as "Black Walder", the show's name for him (it joins him
    // with the books' Black Walder Frey, a grandson of Lord Walder);
    // episodes 26 and 29 name him only in narration (owner check). He dies
    // in episode 60, so the show record opens dead.
    {
      id: 'walder-rivers',
      kind: 'character',
      revealedAtEpisode: 60,
      revealedAtChapter: 179,
      name: { it: 'Walder Rivers', en: 'Walder Rivers' },
      // Every Riverlands bastard’s name (Martyn Rivers).
      shortNames: { drop: ['Rivers'] },
      summary: {
        it: 'Uno dei figli di lord Walder Frey, mandato a Delta delle Acque con il fratellastro Lothar.',
        en: 'One of Lord Walder Frey’s sons, sent to Riverrun with his half-brother Lothar.',
      },
      visual: { art: 'walder-rivers', tint: 'violet' },
    },
    // Show: "The Climb" (episode 26), Lothar brings his father's terms,
    // "Our father requires Lord Edmure to wed one of his daughters.
    // Roslin." Books: Catelyn IV (site chapter 179), Lothar's terms are
    // that Edmure marry Roslin Frey. She is first seen at the Twins, in
    // "The Rains of Castamere" (episode 29) and Catelyn VI (193).
    {
      id: 'roslin-frey',
      kind: 'character',
      revealedAtEpisode: 26,
      revealedAtChapter: 179,
      name: { it: 'Roslin Frey', en: 'Roslin Frey' },
      summary: {
        it: 'Una figlia di lord Walder Frey, che il padre vuole dare in sposa a Edmure Tully.',
        en: 'A daughter of Lord Walder Frey, whom her father means to marry to Edmure Tully.',
      },
      visual: { art: 'roslin-frey', tint: 'lavender' },
    },
    // Books only: Catelyn VI (site chapter 193), he leads the party that
    // rides out from the Twins to meet Robb's host. A Clash of Kings only
    // mentions him. The show has no Ryman; episode 29 only orders him.
    {
      id: 'ryman-frey',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 29,
      revealedAtChapter: 193,
      name: { it: 'Ryman Frey', en: 'Ryman Frey' },
      summary: {
        it: 'Un nipote di lord Walder Frey, il figlio maggiore di ser Stevron.',
        en: 'A grandson of Lord Walder Frey, Ser Stevron’s eldest son.',
      },
      visual: { art: 'ryman-frey', tint: 'orange' },
    },
    // Books only: Catelyn VII (site chapter 195), Catelyn seizes Jinglebell
    // and bargains with his life for Robb's, and kills him, so the record
    // opens dead. Catelyn VI (193) has him in Lord Walder's hall but its
    // synopsis does not name him: the safe later pin. A Clash of Kings only
    // mentions him. The show gives his part at the wedding to Lord Walder's
    // wife; episode 29 only orders him.
    {
      id: 'aegon-frey',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 29,
      revealedAtChapter: 195,
      name: { it: 'Aegon Frey', en: 'Aegon Frey' },
      // Aegon the Conqueror and King Aegon (Egg) are other men.
      shortNames: { drop: ['Aegon'] },
      summary: {
        it: 'Un nipote di lord Walder Frey, detto Campanello, che faceva da giullare alle Torri Gemelle.',
        en: 'A grandson of Lord Walder Frey, called Jinglebell, who played the fool at the Twins.',
      },
      visual: { art: 'aegon-frey', tint: 'acid' },
    },
    // #1638: the Wall and beyond. Mance Rayder's host and its chiefs, the
    // Fist of the First Men and the mutiny at Craster's Keep.
    //
    // Show: "Valar Dohaeris" (episode 21), Jon Snow is brought into his tent
    // and Mance introduces himself. Books: Jon I (site chapter 151), the man
    // singing in the tent is the king, and he introduces his companions. The
    // show says his name from "Cripples, Bastards, and Broken Things"
    // (episode 4), where Alliser Thorne speaks of the wildlings under him.
    {
      id: 'mance-rayder',
      kind: 'character',
      revealedAtEpisode: 21,
      revealedAtChapter: 151,
      nameSaidAt: 4,
      name: { it: 'Mance Rayder', en: 'Mance Rayder' },
      summary: {
        it: 'Il Re oltre la Barriera, un disertore dei Guardiani della notte che guida i bruti.',
        en: 'The King-Beyond-the-Wall, a deserter of the Night’s Watch who leads the wildlings.',
      },
      visual: { art: 'mance-rayder', tint: 'ocher' },
    },
    // Show: "Walk of Punishment" (episode 23), Mance orders Tormund to take
    // twenty men and Jon over the Wall. Episodes 21 and 22 name him only in
    // narration (an owner check). Books: Jon I (site chapter 151), Mance
    // introduces him to Jon as Tormund Giantsbane.
    {
      id: 'tormund',
      kind: 'character',
      revealedAtEpisode: 23,
      revealedAtChapter: 151,
      name: { it: 'Tormund', en: 'Tormund' },
      summary: {
        it: 'Un capo dei bruti, uno dei condottieri di Mance Rayder.',
        en: 'A wildling chief, one of Mance Rayder’s war leaders.',
      },
      visual: { art: 'tormund', tint: 'orange' },
    },
    // Show: "Dark Wings, Dark Words" (episode 22), Mance explains to Jon that
    // Orell is a warg and asks him what he has seen, as the Game of Thrones
    // Wiki's Mance Rayder page reports it; no page read quotes the name said
    // in season 3 (an owner check). Books: Jon I (site chapter 151) names him
    // (A Wiki of Ice and Fire lists him as mentioned; the line is
    // unverified). In the books he is the watcher Jon killed in the Skirling
    // Pass (A Clash of Kings, Jon VI, chapter 125), so he opens dead there:
    // his summary and log say only what holds in both media.
    {
      id: 'orell',
      kind: 'character',
      revealedAtEpisode: 22,
      revealedAtChapter: 151,
      name: { it: 'Orell', en: 'Orell' },
      summary: {
        it: 'Un warg dei bruti, legato a un’aquila.',
        en: 'A wildling warg, bound to an eagle.',
      },
      visual: { art: 'orell', tint: 'sand' },
    },
    // Books: Jon I (site chapter 151), Mance introduces him as Styr, the
    // Magnar of Thenn, whom Jon has taken for the king. The show's Styr
    // comes in season 4, and no page read has his name said there (an owner
    // check), so the record is the books'; episode 21 only orders it.
    // Stage 4 (#1752) checked the four episodes he is in ("Two Swords",
    // "Breaker of Chains", "The Mountain and the Viper", "The Watchers on
    // the Wall"): the Game of Thrones Wiki names him in its synopses, Firsts
    // and credits ("Styr, the Magnar of Thenn"), and none of his quoted
    // lines or anyone else's says "Styr" or "Magnar". The show side stays
    // closed; if a line not read says the name, the record takes that
    // episode (31 at the earliest) and his death becomes a pair at 39.
    {
      id: 'styr',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 151,
      name: { it: 'Styr', en: 'Styr' },
      summary: {
        it: 'Il Magnar di Thenn, signore di uno dei popoli dei bruti.',
        en: 'The Magnar of Thenn, lord of one of the wildling peoples.',
      },
      visual: { art: 'styr', tint: 'ice' },
    },
    // Books: Jon I (site chapter 151), Mance introduces the pregnant Dalla.
    // The show has no Dalla: episode 21 only orders her. Her name is an
    // Italian word ("dalla", from the), so plain text is not scanned for it.
    {
      id: 'dalla',
      kind: 'character',
      source: 'chapter',
      commonWord: true,
      revealedAtEpisode: 21,
      revealedAtChapter: 151,
      name: { it: 'Dalla', en: 'Dalla' },
      summary: {
        it: 'La moglie di Mance Rayder, che aspetta un figlio da lui.',
        en: 'Mance Rayder’s wife, who is carrying his child.',
      },
      visual: { art: 'dalla', tint: 'lavender' },
    },
    // Books: Jon I (site chapter 151), Mance introduces Dalla's sister Val.
    // The show has no Val: episode 21 only orders her.
    {
      id: 'val',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 151,
      name: { it: 'Val', en: 'Val' },
      summary: {
        it: 'La sorella di Dalla, nella tenda di Mance Rayder.',
        en: 'Dalla’s sister, in Mance Rayder’s tent.',
      },
      visual: { art: 'val', tint: 'yellow' },
    },
    // Books: Jon I (site chapter 151), Mance introduces him as Val's lover.
    // The show has no Jarl: episode 21 only orders him.
    {
      id: 'jarl',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 151,
      name: { it: 'Jarl', en: 'Jarl' },
      summary: {
        it: 'Un giovane razziatore dei bruti, l’amante di Val.',
        en: 'A young wildling raider, Val’s lover.',
      },
      visual: { art: 'jarl', tint: 'teal' },
    },
    // Books: the prologue (site chapter 144), he hunts with Chett near the
    // Fist and is one of the brothers in Chett's plot. The show has no
    // Small Paul: episode 21 only orders him.
    {
      id: 'small-paul',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 144,
      name: { it: 'Piccolo Paul', en: 'Small Paul' },
      // An ordinary word (the small council).
      shortNames: { drop: ['Small'] },
      summary: {
        it: 'Un confratello enorme dei Guardiani della notte, nella spedizione oltre la Barriera.',
        en: 'A huge brother of the Night’s Watch, on the ranging beyond the Wall.',
      },
      visual: { art: 'small-paul', tint: 'azure' },
    },
    // Books: the prologue (site chapter 144), he is one of the brothers in
    // Chett's plot to desert. The show gives his deed at Craster's Keep to
    // Karl Tanner: episode 21 only orders him.
    {
      id: 'dirk',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 144,
      name: { it: 'Dirk', en: 'Dirk' },
      summary: {
        it: 'Un ranger dei Guardiani della notte, nella spedizione oltre la Barriera.',
        en: 'A ranger of the Night’s Watch, on the ranging beyond the Wall.',
      },
      visual: { art: 'dirk', tint: 'cyan' },
    },
    // Books: the prologue (site chapter 144), he is one of the brothers in
    // Chett's plot to desert. The show gives his deed at Craster's Keep to
    // Rast: episode 21 only orders him.
    {
      id: 'ollo-lophand',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 144,
      name: { it: 'Ollo Lophand', en: 'Ollo Lophand' },
      summary: {
        it: 'Un confratello dei Guardiani della notte, nella spedizione oltre la Barriera.',
        en: 'A brother of the Night’s Watch, on the ranging beyond the Wall.',
      },
      visual: { art: 'ollo-lophand', tint: 'acid' },
    },
    // Books: the prologue (site chapter 144), Chett counts him among the
    // brothers of his plot. The show's Karl Tanner is a character of its
    // own, named only in season 4: episode 21 only orders this record.
    {
      id: 'clubfoot-karl',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 21,
      revealedAtChapter: 144,
      name: { it: 'Karl Piededuro', en: 'Clubfoot Karl' },
      summary: {
        it: 'Un attendente dei Guardiani della notte con un piede deforme.',
        en: 'A steward of the Night’s Watch with a club foot.',
      },
      visual: { art: 'clubfoot-karl', tint: 'violet' },
    },
    // #1752, the fourth stage's Wall and beyond: the giants. He is filed
    // here, not in season 4, because his book gate is this stage's: in Jon
    // II (site chapter 159) Jon asks if the giant on the mammoth is their
    // king and Tormund answers, "That was Mag Mar Tun Doh Weg. Mag the
    // Mighty" (A Wiki of Ice and Fire, Mag Mar Tun Doh Weg, quotes cited to
    // Chapter 15). #1638 left him out as a bit part; stage 4 gives him the
    // gate of the castle and his death, so he is filed now. Show: "The
    // Children" (episode 40), after the battle, Mance tells Jon that the
    // giant who never came out of the tunnel was Mag the Mighty, their king
    // (Game of Thrones Wiki, synopsis; no quote of the line read, an owner
    // check). "The Watchers on the Wall" (episode 39), where he breaks the
    // outer gate and dies in the tunnel, names him only in the credits.
    {
      id: 'mag-the-mighty',
      kind: 'character',
      revealedAtEpisode: 40,
      revealedAtChapter: 159,
      name: { it: 'Mag il Possente', en: 'Mag the Mighty' },
      summary: {
        it: 'Un gigante dell’esercito di Mance Rayder, che i bruti trattano da capo dei giganti.',
        en: 'A giant of Mance Rayder’s host, whom the wildlings treat as the giants’ leader.',
      },
      visual: { art: 'mag-the-mighty', tint: 'sand' },
    },
    // #1636: Arya, the Brotherhood Without Banners and the Hound. Every
    // record here is the books' alone: the show's outlaws are Thoros, Beric
    // and Anguy, and no quote read has Anguy's name said on screen (owner
    // check). Each one's episode only orders it.
    //
    // Books: Arya II (site chapter 157), three outlaws come upon Arya,
    // Gendry and Hot Pie by the Trident, and Hot Pie gives his name while
    // the other two give false ones. Anguy wins the archery at the Hand's
    // tourney in Eddard VII of A Game of Thrones (chapter 31), where Alyn's
    // chronicle names him (`nameSaidAt`); the record opens where he is next
    // seen, later and so safe (owner check: 31). The show's Anguy rides with
    // Thoros from "Dark Wings, Dark Words" (episode 22), which orders him.
    {
      id: 'anguy',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 157,
      nameSaidAt: 5,
      name: { it: 'Anguy', en: 'Anguy' },
      summary: {
        it: 'Un arciere della Fratellanza senza vessilli, i fuorilegge che combattono in nome del defunto re Robert.',
        en: 'An archer of the Brotherhood Without Banners, outlaws who fight in the name of the late King Robert.',
      },
      visual: { art: 'anguy', tint: 'teal' },
    },
    // Books: Arya II (site chapter 157), the same scene; he sings on the
    // road to the inn and gives Arya a paper for their horses.
    {
      id: 'tom-of-sevenstreams',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 157,
      name: { it: 'Tom di Settecorrenti', en: 'Tom of Sevenstreams' },
      // Fat Tom (Tomard) is another man.
      shortNames: { drop: ['Tom'] },
      summary: {
        it: 'Un cantante, uno dei fuorilegge della Fratellanza senza vessilli.',
        en: 'A singer, one of the outlaws of the Brotherhood Without Banners.',
      },
      visual: { art: 'tom-of-sevenstreams', tint: 'ocher' },
    },
    // Books: Arya II (site chapter 157), the same scene; Arya hits him in
    // the face with a tankard at the inn. The show's Lem appears only in
    // season 6 ("The Broken Man", 57, and "No One", 58), where no line says
    // his name (checked again for #1990); episode 22 orders him.
    {
      id: 'lem',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 157,
      name: { it: 'Lem', en: 'Lem' },
      summary: {
        it: 'Un fuorilegge grande e grosso dal mantello giallo, uno della Fratellanza senza vessilli.',
        en: 'A big outlaw in a yellow cloak, one of the Brotherhood Without Banners.',
      },
      visual: { art: 'lem', tint: 'yellow' },
    },
    // Books: Arya III (site chapter 161), he blows his horn at a village
    // that looks abandoned, and its people come out to greet the outlaws.
    // Arya II (157) lists him among the men who come into the inn, with no
    // line read that names him (owner check).
    {
      id: 'jack-be-lucky',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 161,
      name: { it: 'Jack Fortunello', en: 'Jack-Be-Lucky' },
      summary: {
        it: 'Un fuorilegge della Fratellanza senza vessilli, quello che suona il corno della banda.',
        en: 'An outlaw of the Brotherhood Without Banners, the one who blows the band’s horn.',
      },
      visual: { art: 'jack-be-lucky', tint: 'sand' },
    },
    // Books: Arya IV (site chapter 166), an old dwarf woman speaks in
    // private to Lem, Tom and Greenbeard. Arya II and III (157, 161) list
    // him among the outlaws, with no line read that names him (owner
    // check).
    {
      id: 'greenbeard',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 166,
      name: { it: 'Barbaverde', en: 'Greenbeard' },
      summary: {
        it: 'Un uomo dalla barba verde, uno dei fuorilegge della Fratellanza senza vessilli.',
        en: 'A man with a green beard, one of the outlaws of the Brotherhood Without Banners.',
      },
      visual: { art: 'greenbeard', tint: 'green' },
    },
    // Books: Arya V (site chapter 173), the northmen starving in cages were
    // caught by the Mad Huntsman, and in the night he brings Sandor Clegane
    // into the town in chains. Episode 24 orders him.
    {
      id: 'mad-huntsman',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 24,
      revealedAtChapter: 173,
      name: { it: 'Cacciatore Pazzo', en: 'Mad Huntsman' },
      // Ordinary words (the Mad King, the Hunter’s Gate).
      shortNames: { drop: ['Mad', 'Cacciatore'] },
      summary: {
        it: 'Un cacciatore delle Terre dei Fiumi che dà la caccia agli uomini e li lascia nelle gabbie.',
        en: 'A huntsman of the riverlands who hunts down men and leaves them in cages.',
      },
      visual: { art: 'mad-huntsman', tint: 'orange' },
    },
    // Books: Arya VIII (site chapter 187), Arya talks with Edric Dayne,
    // called Ned, the young Lord of Starfall. Arya VI and VII (178, 183)
    // list him at the hollow hill, with no line read that gives his name
    // (owner check). Episode 27 orders him.
    {
      id: 'edric-dayne',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 27,
      revealedAtChapter: 187,
      name: { it: 'Edric Dayne', en: 'Edric Dayne' },
      summary: {
        it: 'Il giovane lord di Stelle al Tramonto, scudiero di lord Beric Dondarrion tra i fuorilegge.',
        en: 'The young Lord of Starfall, Lord Beric Dondarrion’s squire among the outlaws.',
      },
      visual: { art: 'edric-dayne', tint: 'lavender' },
    },
    // Books: Arya VIII (site chapter 187), the outlaws come back to High
    // Heart and the ghost of High Heart tells Lord Beric her dreams. Arya
    // IV (166) has her as an old dwarf woman, with no line read that calls
    // her by the name (owner check). Episode 27 orders her.
    {
      id: 'ghost-of-high-heart',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 27,
      revealedAtChapter: 187,
      name: { it: 'Fantasma di Cuore Alto', en: 'Ghost of High Heart' },
      // High Heart is the hill she lives on.
      shortNames: { drop: ['Heart', 'Cuore'] },
      summary: {
        it: 'Una minuscola vecchia che vive tra i ceppi degli alberi del cuore di Cuore Alto e sogna quello che verrà.',
        en: 'A tiny old woman who lives among the weirwood stumps of High Heart and dreams of what is to come.',
      },
      visual: { art: 'ghost-of-high-heart', tint: 'ivory' },
    },
    // #1637: Jaime, Brienne and Harrenhal.
    //
    // Show: "Valar Dohaeris" (episode 21), the northmen find him alive at
    // Harrenhal and he gives Robb his name. Books: Jaime IV (site chapter
    // 175), Roose Bolton has Qyburn clean and bind Jaime's stump.
    {
      id: 'qyburn',
      kind: 'character',
      revealedAtEpisode: 21,
      revealedAtChapter: 175,
      // Episode 21 adapts chapters up to about 167; Jaime IV (175) is
      // adapted in episode 25, so the pair vouches for no chapter table row.
      unanchored: true,
      name: { it: 'Qyburn', en: 'Qyburn' },
      summary: {
        it: 'Un uomo a Harrenhal, mentre il castello è in mano agli uomini del Nord.',
        en: 'A man at Harrenhal while the northmen hold the castle.',
      },
      visual: { art: 'qyburn', tint: 'ivory' },
    },
    // Books only: Jaime V (site chapter 181), Roose Bolton names him to
    // Jaime in speech ("Steelshanks, he is called"; A Wiki of Ice and Fire,
    // Steelshanks Walton), an explicit signal (#1667; it was Jaime VI, 188,
    // where he leads Jaime's escort out of Harrenhal). Jaime IV (175) lists
    // him in the hall without naming him in its synopsis. The show's
    // Steelshanks is named only in narration in the pages read, so episode
    // 27 only orders him, as Rorge's record does.
    {
      id: 'steelshanks-walton',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 27,
      revealedAtChapter: 181,
      name: { it: 'Walton Gambe d’Acciaio', en: 'Steelshanks Walton' },
      // An ordinary word (Strada dell’Acciaio).
      shortNames: { drop: ['Acciaio'] },
      summary: {
        it: 'Un soldato al servizio di Roose Bolton.',
        en: 'A soldier in Roose Bolton’s service.',
      },
      visual: { art: 'steelshanks-walton', tint: 'azure' },
    },
    // #1640: Dragonstone, the books' new cast. The show has none of the
    // three in season 3: its Gendry takes Edric's part, and its Axell is
    // first seen at his burning in "The Lion and the Rose" (episode 32),
    // named in narration only. "Second Sons" (episode 28), which adapts
    // Davos IV, only orders them.
    //
    // Davos II (chapter 154): Axell takes Davos into custody on his return,
    // and Davos meets Edric playing with Shireen; the synopsis names both in
    // narration only (owner checks). Davos III (chapter 169): Axell throws
    // Alester into Davos's cell, also in narration. Davos IV (chapter 180)
    // is the first chapter whose synopsis has their names in speech:
    // Stannis has Axell tell Davos his plan and proclaims that Alester will
    // die for treason, and Melisandre asks for Edric to be burned (A Wiki of
    // Ice and Fire, A Storm of Swords-Chapters 10, 25 and 36). Axell and
    // Alester are seen in A Clash of Kings too, where the second stage left
    // them out as bit parts.
    {
      id: 'axell-florent',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 28,
      revealedAtChapter: 180,
      name: { it: 'Axell Florent', en: 'Axell Florent' },
      summary: {
        it: 'Uno zio della regina Selyse, castellano di Roccia del Drago.',
        en: 'An uncle of Queen Selyse, castellan of Dragonstone.',
      },
      // Orange, not red: his drawing's mark is a torch's flame, and the
      // record is the books', where nothing of his is red (#851, #1648).
      visual: { art: 'axell-florent', tint: 'orange' },
    },
    // A Clash of Kings' Davos II (site chapter 116) has Cortnay Penrose mock
    // him at the parley, a story only the books tell, ordered at episode 14.
    {
      id: 'alester-florent',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 28,
      revealedAtChapter: 180,
      nameSaidAt: 14,
      name: { it: 'Alester Florent', en: 'Alester Florent' },
      summary: {
        it: 'Il capo di Casa Florent, zio della regina Selyse.',
        en: 'The head of House Florent, Queen Selyse’s uncle.',
      },
      visual: { art: 'alester-florent', tint: 'teal' },
    },
    {
      id: 'edric-storm',
      kind: 'character',
      source: 'chapter',
      revealedAtEpisode: 28,
      revealedAtChapter: 180,
      name: { it: 'Edric Storm', en: 'Edric Storm' },
      // Storm’s End, and a storm.
      shortNames: { drop: ['Storm'] },
      summary: {
        it: 'Un figlio bastardo di re Robert, cresciuto a Capo Tempesta.',
        en: 'A bastard son of King Robert, raised at Storm’s End.',
      },
      visual: { art: 'edric-storm', tint: 'yellow' },
    },
    // #1641: Bran's road and Theon.
    //
    // Show only: in "The Bear and the Maiden Fair" (episode 27) Violet
    // tells Theon that "Myranda knows what she's doing" (quoted on the Game
    // of Thrones Wiki). The books' only Myranda is Myranda Royce of the
    // Vale, another person; Reek I of A Dance with Dragons (chapter 284),
    // the chapter the scene adapts, only orders her.
    {
      id: 'myranda',
      kind: 'character',
      source: 'episode',
      revealedAtEpisode: 27,
      revealedAtChapter: 284,
      name: { it: 'Myranda', en: 'Myranda' },
      summary: {
        it: 'Una giovane donna che, con Violet, seduce Theon Greyjoy prigioniero.',
        en: 'A young woman who, with Violet, seduces the captive Theon Greyjoy.',
      },
      visual: { art: 'myranda', tint: 'pink' },
    },
    // #1630: the places a scene of the stage is set in, each at its first
    // scene in each medium, and the places both media name and neither
    // visits, each at its first naming in the stage, as
    // `game-of-thrones-season-3-places.md` lists them.
    // Show: "Valar Dohaeris", Daenerys's ship arrives at Astapor and Kraznys
    // shows her the Unsullied. Books: Daenerys I (site chapter 152), Jorah
    // advises sailing to Astapor to buy Unsullied; Daenerys II (167) is the
    // first chapter set in the city. A place named, then visited, opens at
    // the naming (filing-records §2).
    {
      id: 'astapor',
      kind: 'place',
      // The show names Astapor in "The Prince of Winterfell" (episode 18),
      // where Jorah finds Daenerys a ship (#1476's inventory), which
      // Daenerys's and Jorah's season-2 stories tell.
      nameSaidAt: 18,
      revealedAtEpisode: 21,
      revealedAtChapter: 152,
      name: { it: 'Astapor', en: 'Astapor' },
      summary: {
        it: 'Una città sulla costa della Baia degli Schiavisti, in Essos, dove gli schiavisti addestrano e vendono gli Immacolati.',
        en: 'A city on the coast of Slaver’s Bay, in Essos, where slavers train and sell the Unsullied.',
      },
      visual: { art: 'astapor', tint: 'vermilion' },
    },
    // Show: "The Bear and the Maiden Fair", Daenerys's army marches on Yunkai
    // and she receives its envoy before the walls. Books: Daenerys I (site
    // chapter 152), A Wiki of Ice and Fire's chapter page listing it among
    // the places mentioned with Astapor and Meereen; Daenerys IV (186) brings
    // the army to it.
    {
      id: 'yunkai',
      kind: 'place',
      revealedAtEpisode: 27,
      revealedAtChapter: 152,
      name: { it: 'Yunkai', en: 'Yunkai' },
      summary: {
        it: 'Una città di schiavisti sulla Baia degli Schiavisti, in Essos.',
        en: 'A slaver city on Slaver’s Bay, in Essos.',
      },
      visual: { art: 'yunkai', tint: 'yellow' },
    },
    // Show: "The Rains of Castamere", Sam names the castle to Gilly as the
    // way through the Wall (filing-records §2: a place named, then visited,
    // opens at the naming); "Mhysa" sets Bran's party there. Books: never visited in the
    // stage (Bran IV, site chapter 200, is the next stage's); Jon III (site
    // chapter 170) names it, A Wiki of Ice and Fire's chapter page listing it
    // among the places mentioned (#1252).
    {
      id: 'nightfort',
      kind: 'place',
      revealedAtEpisode: 29,
      revealedAtChapter: 170,
      name: { it: 'Forte della Notte', en: 'the Nightfort' },
      summary: {
        it: 'Un castello abbandonato dei Guardiani della Notte, sulla Barriera.',
        en: 'An abandoned castle of the Night’s Watch, on the Wall.',
      },
      visual: { art: 'nightfort', tint: 'lavender' },
    },
    // Books only. Jaime II (site chapter 155), Jaime, Brienne and Cleos stop
    // at the inn; Arya II (157) is set there too. The show's outlaws take
    // Arya to the Inn at the Crossroads instead ("Walk of Punishment");
    // episode 22, where Jaime and Brienne's road opens, orders it.
    {
      id: 'inn-of-the-kneeling-man',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 155,
      name: {
        it: 'Locanda dell’Uomo in Ginocchio',
        en: 'the Inn of the Kneeling Man',
      },
      summary: {
        it: 'Una locanda sulla strada lungo il fiume, nelle Terre dei Fiumi.',
        en: 'An inn on the road along the river, in the Riverlands.',
      },
      visual: { art: 'inn-of-the-kneeling-man', tint: 'ocher' },
    },
    // Books only. The prologue (site chapter 144), Chett hunts a bear near
    // the river, which Mance Rayder's host is coming down; Jon I (151) meets
    // Mance in the camp along it, a dated step. The
    // show sets Mance's camp in the Frostfangs and never names the river;
    // episode 21 orders it.
    {
      id: 'milkwater',
      kind: 'place',
      source: 'chapter',
      // A Clash of Kings names the river at the Fist (Jon IV, site chapter
      // 108); the books-only relationships of Thoren Smallwood that say it
      // order at episode 15.
      nameSaidAt: 15,
      revealedAtEpisode: 21,
      revealedAtChapter: 144,
      name: { it: 'Fiumelatte', en: 'the Milkwater' },
      summary: {
        it: 'Un fiume oltre la Barriera, che scende dalle montagne.',
        en: 'A river beyond the Wall, running down out of the mountains.',
      },
      visual: { art: 'milkwater', tint: 'cyan' },
    },
    // Books only. Jaime II (site chapter 155), the cook at the inn warns
    // against following the Trident to Maidenpool; Jaime III (165), a dated
    // step, has Brienne and Jaime find the town sacked and empty. Season 3
    // neither visits nor names it; episode 22, where Jaime and Brienne's road
    // opens, orders it.
    {
      id: 'maidenpool',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 22,
      revealedAtChapter: 155,
      name: { it: 'Maidenpool', en: 'Maidenpool' },
      summary: {
        it: 'Un borgo delle Terre dei Fiumi sulla strada per Approdo del Re.',
        en: 'A town of the Riverlands on the road to King’s Landing.',
      },
      visual: { art: 'maidenpool', tint: 'blue' },
    },
    // Books only. Arya IV (site chapter 166), the outlaws climb the hill and
    // Arya overhears the old woman's dreams. The show has no such hill;
    // episode 23, where the outlaws lead Arya on, orders it.
    {
      id: 'high-heart',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 23,
      revealedAtChapter: 166,
      name: { it: 'Cuore Alto', en: 'High Heart' },
      summary: {
        it: 'Un’alta collina nelle Terre dei Fiumi, coronata dai ceppi di antichi alberi-diga.',
        en: 'A tall hill in the Riverlands, crowned by the stumps of ancient weirwoods.',
      },
      visual: { art: 'high-heart', tint: 'sand' },
    },
    // Books only. Arya IV (site chapter 166), the outlaws stop at Lady
    // Smallwood's castle. The show names Acorn Hall in season 1 and never
    // sets a scene there; episode 23 orders it.
    {
      id: 'acorn-hall',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 23,
      revealedAtChapter: 166,
      name: { it: 'Sala delle Ghiande', en: 'Acorn Hall' },
      summary: {
        it: 'Un castello nelle Terre dei Fiumi, la sede di Casa Smallwood.',
        en: 'A castle in the Riverlands, the seat of House Smallwood.',
      },
      visual: { art: 'acorn-hall', tint: 'ocher' },
    },
    // Books only. Arya IV (site chapter 166), A Wiki of Ice and Fire's
    // chapter page listing it among the places mentioned; Arya V (173), a
    // dated step, has the outlaws spend the night in the town. The show never
    // goes there; episode 23 orders it.
    {
      id: 'stoney-sept',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 23,
      revealedAtChapter: 166,
      name: { it: 'Tempio di Pietra', en: 'Stoney Sept' },
      summary: {
        it: 'Una città nelle Terre dei Fiumi.',
        en: 'A town in the Riverlands.',
      },
      visual: { art: 'stoney-sept', tint: 'orange' },
    },
    // Books only. Arya VI (site chapter 178), Arya is brought blindfolded to
    // the brotherhood's hidden base. The show's brotherhood holds its trial
    // in a cave it never names ("And Now His Watch Is Ended"); episode 24
    // orders it.
    {
      id: 'hollow-hill',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 24,
      revealedAtChapter: 178,
      name: { it: 'la collina cava', en: 'the hollow hill' },
      summary: {
        it: 'Una collina delle Terre dei Fiumi con delle grotte sotto, il rifugio segreto della fratellanza senza vessilli.',
        en: 'A hill in the Riverlands with caves beneath it, the hidden base of the brotherhood without banners.',
      },
      visual: { art: 'hollow-hill', tint: 'flamingo' },
    },
    // Books only. Bran III (site chapter 184), Bran's party reaches the
    // village and spends the night in the tower. The show's tower in "The
    // Rains of Castamere" is never named; episode 29 orders it.
    {
      id: 'queenscrown',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 29,
      revealedAtChapter: 184,
      name: { it: 'Corona della Regina', en: 'Queenscrown' },
      summary: {
        it: 'Un villaggio abbandonato sulla riva di un lago a sud della Barriera, con una torre su un’isola.',
        en: 'An empty village on a lake south of the Wall, with a tower on an island.',
      },
      visual: { art: 'queenscrown', tint: 'yellow' },
    },
    // Books only. Catelyn V (site chapter 189), Robb's host stops at the
    // ruins on the way to the Twins. The show never goes there; episode 29
    // orders it.
    {
      id: 'oldstones',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 29,
      revealedAtChapter: 189,
      name: { it: 'Vecchie Pietre', en: 'Oldstones' },
      summary: {
        it: 'Le rovine di un antico castello su una collina, nelle Terre dei Fiumi.',
        en: 'The ruins of an old castle on a hill, in the Riverlands.',
      },
      visual: { art: 'oldstones', tint: 'violet' },
    },
    // Books only. Arya IX (site chapter 191), the Hound brings Arya to the
    // flooded town to cross the Trident. The show names the town only in
    // season 7; episode 29, where the Hound takes Arya to the Twins, orders
    // it.
    {
      id: 'lord-harroways-town',
      kind: 'place',
      source: 'chapter',
      revealedAtEpisode: 29,
      revealedAtChapter: 191,
      name: { it: 'Città di Lord Harroway', en: 'Lord Harroway’s Town' },
      summary: {
        it: 'Un borgo sul Tridente, nelle Terre dei Fiumi.',
        en: 'A town on the Trident, in the Riverlands.',
      },
      visual: { art: 'lord-harroways-town', tint: 'teal' },
    },
    // Named only. Show: "Second Sons", Mero hands out three coins, one each
    // from Volantis, Meereen and Braavos (synopsis; the line is not quoted).
    // Books: Daenerys I (site chapter 152), A Wiki of Ice and Fire's chapter
    // page listing it among the places mentioned.
    {
      id: 'meereen',
      kind: 'place',
      revealedAtEpisode: 28,
      revealedAtChapter: 152,
      name: { it: 'Meereen', en: 'Meereen' },
      summary: { it: 'Una città di Essos.', en: 'A city in Essos.' },
      visual: { art: 'meereen', tint: 'pink' },
    },
    // Named only. Show: "Kissed by Fire", Robb: "Rickard Karstark, Lord of
    // Karhold". Books: Bran I (site chapter 153), Bran thinks of castles he
    // could go to, Karhold among them.
    {
      id: 'karhold',
      kind: 'place',
      revealedAtEpisode: 25,
      revealedAtChapter: 153,
      name: { it: 'Karhold', en: 'Karhold' },
      summary: { it: 'Un castello del Nord.', en: 'A castle in the North.' },
      visual: { art: 'karhold', tint: 'ice' },
    },
    // Named only. Show: "The Climb", Theon guesses "Last Hearth?" when asked
    // where he is held. Books: Jon I (site chapter 151), A Wiki of Ice and
    // Fire's chapter page listing it among the places mentioned; Bran I
    // (153) has Bran think of it too.
    {
      id: 'last-hearth',
      kind: 'place',
      // The show names it in episode 4 (the Game of Thrones Wiki's place
      // page cites GOT104), so the Umbers' season-1 texts may name it.
      nameSaidAt: 4,
      revealedAtEpisode: 26,
      revealedAtChapter: 151,
      name: { it: 'Ultimo Focolare', en: 'Last Hearth' },
      summary: { it: 'Un castello del Nord.', en: 'A castle in the North.' },
      visual: { art: 'last-hearth', tint: 'green' },
    },
    // Named only. Show: "And Now His Watch Is Ended", the Hound points out
    // that he was not at Mummer's Ford. Books: Arya III (site chapter 161),
    // A Wiki of Ice and Fire's chapter page listing it among the places
    // mentioned.
    {
      id: 'mummers-ford',
      kind: 'place',
      revealedAtEpisode: 24,
      revealedAtChapter: 161,
      name: { it: 'Mummer’s Ford', en: 'Mummer’s Ford' },
      summary: {
        it: 'Un guado nelle Terre dei Fiumi.',
        en: 'A ford in the Riverlands.',
      },
      visual: { art: 'mummers-ford', tint: 'azure' },
    },
    // Named only. Show: "Kissed by Fire", Jon tells Orell that the Watch
    // still mans Castle Black, Eastwatch and the Shadow Tower. Books: the
    // prologue (site chapter 144), A Wiki of Ice and Fire's chapter page
    // listing it among the places mentioned.
    {
      id: 'shadow-tower',
      kind: 'place',
      // "The Ghost of Harrenhal" (episode 15) has Qhorin Halfhand lead his
      // men north from the Shadow Tower (the Game of Thrones Wiki's Qhorin
      // page cites GOT205), so season 2's texts may name it.
      nameSaidAt: 15,
      revealedAtEpisode: 25,
      revealedAtChapter: 144,
      name: { it: 'Torre delle Ombre', en: 'the Shadow Tower' },
      summary: {
        it: 'Uno dei castelli dei Guardiani della Notte sulla Barriera.',
        en: 'One of the Night’s Watch’s castles on the Wall.',
      },
      visual: { art: 'shadow-tower', tint: 'blue' },
    },
    // Named only. Show: "The Rains of Castamere", whose Appearances page
    // lists it among the places mentioned; the line is not quoted. Books:
    // Jon IV (site chapter 174), A Wiki of Ice and Fire's chapter page
    // listing it among the places mentioned.
    {
      id: 'bay-of-seals',
      kind: 'place',
      revealedAtEpisode: 29,
      revealedAtChapter: 174,
      name: { it: 'Baia delle Foche', en: 'the Bay of Seals' },
      summary: {
        it: 'Una baia sulla costa del Nord.',
        en: 'A bay on the coast of the North.',
      },
      visual: { art: 'bay-of-seals', tint: 'teal' },
    },
    // Named only. Show: "Second Sons", Cersei asks Margaery, "So you know the
    // story of House Reyne of Castamere?". Books: Tyrion III (site chapter
    // 163), A Wiki of Ice and Fire's chapter page listing it among the places
    // mentioned.
    {
      id: 'castamere',
      kind: 'place',
      revealedAtEpisode: 28,
      revealedAtChapter: 163,
      name: { it: 'Castamere', en: 'Castamere' },
      summary: {
        it: 'Un castello nelle Terre dell’Ovest.',
        en: 'A castle in the Westerlands.',
      },
      visual: { art: 'castamere', tint: 'lavender' },
    },
  ],
}

/**
 * The log entry of every season-3 place, by the place's id, in its own words
 * (`../placeWords`), as `SEASON_2_PLACES` has season 2's (#1630).
 * `filedHere` names the characters first met there, by the same rule.
 */
export const SEASON_3_PLACES: Record<
  string,
  PlaceDossier<ThronesVocabulary>
> = {
  'astapor': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Piramidi a gradoni di mattoni rossi sopra le mura sul mare',
      en: 'Stepped pyramids of red brick above the walls on the sea',
    },
    log: {
      it: 'Daenerys Targaryen fa vela verso la città in cerca di un esercito: qui si comprano gli Immacolati, soldati schiavi addestrati fin da bambini a obbedire.',
      en: 'Daenerys Targaryen sails for the city looking for an army: the Unsullied are bought here, slave soldiers trained from boyhood to obey.',
    },
    filedHere: ['missandei', 'kraznys-mo-nakloz'],
    // "And Now His Watch Is Ended" and Daenerys III (site chapter 171): the
    // deal and the sack in the same episode and chapter.
    visits: [
      {
        episode: 24,
        chapter: 171,
        value: {
          it: 'Daenerys cede uno dei suoi draghi nell’accordo per tutti gli Immacolati. Appena concluso l’accordo, ordina loro di uccidere i padroni della città, e il drago brucia lo schiavista che glieli ha venduti.',
          en: 'Daenerys gives one of her dragons in the deal for all the Unsullied. As soon as the deal is done she orders them to kill the city’s masters, and the dragon burns the slaver who sold them to her.',
        },
      },
    ],
  },
  'yunkai': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Mura e un grande portone, con una piramide alle spalle',
      en: 'Walls and a great gate, with a pyramid behind them',
    },
    log: {
      it: 'È una delle città di schiavisti della Baia degli Schiavisti.',
      en: 'It is one of the slaver cities of Slaver’s Bay.',
    },
    filedHere: [
      'grazdan-mo-eraz',
      'mero',
      'daario-naharis',
      'prendahl-na-ghezn',
    ],
    // Daenerys IV (site chapter 186) brings the army to the walls, where a
    // master offers gold ("The Bear and the Maiden Fair", the place's own
    // episode), and takes the city that night ("The Rains of Castamere").
    // The show's siege and fall run past the place's episode, so one step at
    // 29 / 186 carries both.
    visits: [
      {
        episode: 29,
        chapter: 186,
        value: {
          it: 'Daenerys porta il suo esercito sotto le mura e rifiuta l’oro che uno dei padroni le offre perché se ne vada. Poi le sue forze prendono la città con un attacco notturno.',
          en: 'Daenerys brings her army to the walls and refuses the gold one of the masters offers her to go away. Then her forces take the city in a night attack.',
        },
      },
    ],
  },
  'nightfort': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Torri in rovina ai piedi della Barriera',
      en: 'Ruined towers below the Wall',
    },
    log: {
      it: 'È uno dei castelli che i Guardiani della Notte hanno abbandonato lungo la Barriera.',
      en: 'It is one of the castles along the Wall that the Night’s Watch has abandoned.',
    },
    filedHere: [],
    // "Mhysa" (episode 30) sets Bran's party there; the books do the same in
    // Bran IV (A Storm of Swords 56, site chapter 200), past the stage (#852).
    visits: [
      {
        episode: 30,
        chapter: 200,
        value: {
          it: 'Bran Stark e i suoi compagni passano la notte tra le rovine, sulla strada per oltrepassare la Barriera, e Bran racconta la storia del Cuoco Ratto.',
          en: 'Bran Stark and his companions spend the night in the ruins on their way through the Wall, and Bran tells the tale of the Rat Cook.',
        },
      },
    ],
  },
  'inn-of-the-kneeling-man': {
    form: 'inn',
    region: 'the-riverlands',
    landmark: {
      it: 'Una locanda lungo la strada, con una stalla accanto',
      en: 'An inn by the road, with a stable at its side',
    },
    log: {
      it: 'Jaime Lannister, Brienne di Tarth e Cleos Frey si fermano qui lungo la strada per il sud, poi riprendono il viaggio.',
      en: 'Jaime Lannister, Brienne of Tarth and Cleos Frey stop here on the road south, then go on their way.',
    },
    filedHere: ['tom-of-sevenstreams', 'lem', 'jack-be-lucky', 'greenbeard'],
  },
  'milkwater': {
    form: 'river',
    region: 'beyond-the-wall',
    landmark: {
      it: 'Un fiume chiaro tra montagne innevate',
      en: 'A pale river between snowy mountains',
    },
    log: {
      it: 'Il grande esercito di bruti di Mance Rayder scende lungo il fiume. Dei confratelli dei Guardiani della Notte vanno a caccia sulle sue rive.',
      en: 'Mance Rayder’s great host of wildlings is coming down the river. Brothers of the Night’s Watch hunt along its banks.',
    },
    // Jon I (site chapter 151); episode 22 orders it, after the place's own.
    visits: [
      {
        episode: 22,
        chapter: 151,
        value: {
          it: 'Il grande accampamento dei bruti di Mance Rayder si stende lungo le sue rive. Jon Snow viene portato qui davanti a lui.',
          en: 'Mance Rayder’s great camp of wildlings stretches along its banks. Jon Snow is brought before him here.',
        },
      },
    ],
    // Mance's host (#1638): the show's camp in the Frostfangs is not filed,
    // so they are filed at the book's, Jon I (site chapter 151).
    filedHere: [
      'mance-rayder',
      'tormund',
      'styr',
      'dalla',
      'val',
      'jarl',
      'small-paul',
      'mag-the-mighty',
    ],
  },
  'maidenpool': {
    form: 'town',
    region: 'the-riverlands',
    landmark: {
      it: 'Un castello su una collina sopra le case e uno stagno',
      en: 'A castle on a hill above houses and a pool',
    },
    log: {
      it: 'Si trova seguendo il Tridente verso valle, sulla via da Delta delle Acque ad Approdo del Re.',
      en: 'It lies down the Trident, on the way from Riverrun to King’s Landing.',
    },
    filedHere: ['hyle-hunt', 'nimble-dick'],
    // Jaime III (site chapter 165); episode 23 orders it.
    visits: [
      {
        episode: 23,
        chapter: 165,
        value: {
          it: 'Jaime Lannister e Brienne di Tarth lo attraversano diretti ad Approdo del Re, e lo trovano saccheggiato e senza più nessuno.',
          en: 'Jaime Lannister and Brienne of Tarth ride through it on their way to King’s Landing, and find it sacked and empty.',
        },
      },
    ],
  },
  'high-heart': {
    form: 'hill',
    region: 'the-riverlands',
    landmark: {
      it: 'Un cerchio di ceppi bianchi in cima a una collina',
      en: 'A ring of white stumps on top of a hill',
    },
    log: {
      it: 'Era una collina sacra ai figli della foresta. I fuorilegge che tengono con sé Arya Stark vi si fermano, e una vecchia che dorme tra i ceppi racconta loro i suoi sogni.',
      en: 'The hill was sacred to the children of the forest. The outlaws who have Arya Stark with them stop there, and an old woman who sleeps among the stumps tells them her dreams.',
    },
    filedHere: ['ghost-of-high-heart'],
  },
  'acorn-hall': {
    form: 'castle',
    region: 'the-riverlands',
    landmark: {
      it: 'Una sala dietro un muro basso, accanto a una grande quercia',
      en: 'A hall behind a low wall, beside a great oak',
    },
    log: {
      it: 'I fuorilegge portano qui Arya Stark, e Lady Smallwood li accoglie. Dà ad Arya un vestito, e quando lei lo strappa le dà gli abiti di suo figlio morto.',
      en: 'The outlaws bring Arya Stark here, and Lady Smallwood takes them in. She gives Arya a gown, and when Arya tears it, the clothes of her dead son.',
    },
    filedHere: [],
  },
  'stoney-sept': {
    form: 'town',
    region: 'the-riverlands',
    landmark: {
      it: 'Mura attorno a un tempio con le sue campane',
      en: 'Walls around a sept and its bells',
    },
    log: {
      it: 'È una città delle Terre dei Fiumi.',
      en: 'It is a town in the Riverlands.',
    },
    filedHere: ['mad-huntsman'],
    // Arya V (site chapter 173); episode 24 orders it.
    visits: [
      {
        episode: 24,
        chapter: 173,
        value: {
          it: 'I fuorilegge vi passano la notte con Arya Stark, e Harwin le racconta che durante la ribellione di Robert suo padre vinse qui la Battaglia delle Campane, per le strade. Nella notte il Cacciatore Pazzo porta in città un prigioniero in catene.',
          en: 'The outlaws spend the night here with Arya Stark, and Harwin tells her that her father won the Battle of the Bells in its streets during Robert’s Rebellion. In the night the Mad Huntsman brings a prisoner into the town in chains.',
        },
      },
    ],
  },
  'hollow-hill': {
    form: 'hill',
    region: 'the-riverlands',
    landmark: {
      it: 'L’ingresso di una grotta tra le radici, con un fuoco dentro',
      en: 'A cave mouth among roots, with a fire inside',
    },
    log: {
      it: 'Arya Stark viene portata qui bendata. Nella grotta sotto la collina Beric Dondarrion e Thoros di Myr giudicano il Mastino, e Beric lo affronta in un processo per combattimento.',
      en: 'Arya Stark is brought here blindfolded. In the cave under the hill, Beric Dondarrion and Thoros of Myr judge the Hound, and Beric fights him in a trial by combat.',
    },
    filedHere: ['edric-dayne'],
  },
  'queenscrown': {
    form: 'ruin',
    region: 'the-north',
    landmark: {
      it: 'Una torre su un’isola in mezzo a un lago',
      en: 'A tower on an island in a lake',
    },
    log: {
      it: 'Si racconta che la regina Alysanne abbia dormito nella torre. Bran Stark e i suoi compagni vi si riparano durante un temporale, mentre degli uomini arrivano al villaggio sulla riva.',
      en: 'Queen Alysanne once stayed in the tower, the story goes. Bran Stark and his companions shelter in it during a storm, while men come to the village on the shore.',
    },
    filedHere: [],
  },
  'oldstones': {
    form: 'ruin',
    region: 'the-riverlands',
    landmark: {
      it: 'Muri spezzati e un arco su una collina',
      en: 'Broken walls and an arch on a hill',
    },
    log: {
      it: 'Era una sede degli antichi re dei fiumi e delle colline. Robb Stark si ferma tra le rovine diretto alle Torri Gemelle, e dice a sua madre chi intende nominare suo erede.',
      en: 'It was once a seat of the old kings of the rivers and the hills. Robb Stark stops among the ruins on his way to the Twins, and tells his mother whom he means to name as his heir.',
    },
    filedHere: [],
  },
  'lord-harroways-town': {
    form: 'town',
    region: 'the-riverlands',
    landmark: {
      it: 'Case nell’acqua di un fiume in piena, e un traghetto',
      en: 'Houses in a flooded river, and a ferry',
    },
    log: {
      it: 'Sandor Clegane porta qui Arya Stark per attraversare il Tridente, ma il borgo è allagato. Contratta con i traghettatori per farsi portare sull’altra riva.',
      en: 'Sandor Clegane brings Arya Stark here to cross the Trident, but the town is flooded. He bargains with the ferrymen to take them across.',
    },
    filedHere: [],
  },
  'meereen': {
    form: 'city',
    region: 'essos',
    landmark: {
      it: 'Mura e torri di una città lontana',
      en: 'The walls and towers of a far city',
    },
    log: { it: 'È una città di Essos.', en: 'It is a city in Essos.' },
    filedHere: [
      'oznak-zo-pahl',
      'hizdahr-zo-loraq',
      'yezzan-zo-qaggaz',
      'skahaz-mo-kandaq',
      'ben-plumm',
    ],
    // The stage's visit and taking (#1743): "Breaker of Chains" (episode
    // 33) and Daenerys V (site chapter 201) bring the army to the walls,
    // where the city's champion is killed (by Daario in the show, by
    // Belwas in the books); "Oathkeeper" (episode 34) takes the city
    // through the sewers, which Daenerys VI (site chapter 215) tells as
    // done, as the drawing stage does.
    visits: [
      {
        episode: 33,
        chapter: 201,
        value: {
          it: 'Daenerys Targaryen porta il suo esercito sotto le mura. La città manda fuori un campione a sfidarla, e il campione di lei lo uccide.',
          en: 'Daenerys Targaryen brings her army to the walls. The city sends out a champion to challenge her, and her own champion kills him.',
        },
      },
      {
        episode: 34,
        chapter: 215,
        value: {
          it: 'Gli uomini che Daenerys manda dentro attraverso le fogne le aprono la strada, e la città cade nelle sue mani.',
          en: 'The men Daenerys sends in through the sewers open the way for her, and the city falls to her.',
        },
      },
      // Stage 6 (#1988), attacked in each medium its own way. Books: in The
      // Queen's Hand (site 342) the besiegers' trebuchets fling corpses into
      // the city (A Wiki of Ice and Fire, Chapter 70). "No One" (58) lists
      // the chapter but is the show's own visit, and a visit takes an episode
      // of its own, so 57 orders this one. Show: the masters' fleet bombards
      // the city in "No One" (58; Game of Thrones Wiki, the episode), the
      // pair of the drawing stage; 344 orders it.
      {
        episode: 57,
        chapter: 342,
        source: 'chapter',
        value: {
          it: 'Gli Yunkai’i accampati fuori dalle mura cominciano a lanciare cadaveri dentro la città con i trabocchi. Ser Barristan Selmy prepara con il consiglio un attacco contro di loro.',
          en: 'The Yunkai’i camped outside the walls begin to fling corpses into the city with their trebuchets. Ser Barristan Selmy and the council are planning an attack on them.',
        },
      },
      {
        episode: 58,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Una flotta mandata da Astapor, Yunkai e Volantis bombarda la città con i trabocchi per riprendersi gli schiavi liberati. Durante l’attacco Daenerys Targaryen torna in groppa a Drogon.',
          en: 'A fleet from Astapor, Yunkai and Volantis bombards the city with trebuchets to take back the freed slaves. During the attack Daenerys Targaryen comes back on Drogon.',
        },
      },
    ],
  },
  'karhold': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Un castello sotto uno stendardo con il sole',
      en: 'A castle under a banner with a sun',
    },
    log: { it: 'È un castello del Nord.', en: 'It is a castle in the North.' },
    filedHere: [],
  },
  'last-hearth': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Una sala con le finestre accese e il fumo dal camino',
      en: 'A hall with lit windows and smoke from its chimney',
    },
    log: { it: 'È un castello del Nord.', en: 'It is a castle in the North.' },
    filedHere: [],
    // #2635: the first visit, the show's alone, "Winterfell" (episode 68;
    // Game of Thrones Wiki, the episode's "At Last Hearth" and Last Hearth's
    // season-8 history). The books never go there, so chapter 344 orders
    // it. The overrun castle is already a drawing stage at 68 in
    // `../art/places.ts` (#1667).
    visits: [
      {
        episode: 68,
        chapter: 344,
        source: 'episode',
        value: {
          it: 'Tormund, Beric Dondarrion e i superstiti di Forte Orientale hanno trovato il castello deserto e sporco di sangue, e lì hanno incontrato Eddison Tollett con gli uomini del Castello Nero. Nella sala il corpo di Ned Umber era inchiodato a un muro, al centro di una spirale di arti mozzati. Il corpo si è rialzato come uno dei morti, e Beric lo ha bruciato.',
          en: 'Tormund, Beric Dondarrion and the survivors of Eastwatch found the castle abandoned and bloodstained, and met Eddison Tollett there with the men of Castle Black. In the hall Ned Umber’s body was pinned to a wall, at the centre of a spiral of severed limbs. The body rose as one of the dead, and Beric burned it.',
        },
      },
    ],
  },
  'mummers-ford': {
    form: 'river',
    region: 'the-riverlands',
    landmark: {
      it: 'Un guado di pietre tra due rive con delle case',
      en: 'A ford of stones between two banks with houses',
    },
    log: {
      it: 'All’inizio della guerra gli uomini di Beric Dondarrion vi caddero in un’imboscata dei soldati Lannister.',
      en: 'Early in the war, Beric Dondarrion’s men were ambushed here by Lannister soldiers.',
    },
    filedHere: [],
  },
  'shadow-tower': {
    form: 'castle',
    region: 'the-north',
    landmark: {
      it: 'Un’alta torre davanti alla Barriera, tra le montagne',
      en: 'A tall tower before the Wall, among mountains',
    },
    log: {
      it: 'È uno dei tre castelli sulla Barriera che i Guardiani della Notte presidiano ancora, con il Castello Nero e il Forte Orientale.',
      en: 'It is one of the three castles on the Wall that the Night’s Watch still holds, with Castle Black and Eastwatch.',
    },
    filedHere: [],
  },
  'bay-of-seals': {
    form: 'bay',
    region: 'the-north',
    landmark: {
      it: 'Un’ampia baia tra alte scogliere',
      en: 'A wide bay between high cliffs',
    },
    log: {
      it: 'È una baia sulla costa del Nord.',
      en: 'It is a bay on the coast of the North.',
    },
    filedHere: [],
  },
  'castamere': {
    form: 'castle',
    region: 'the-westerlands',
    landmark: {
      it: 'Le torri di un castello su una collina',
      en: 'A castle’s towers on a hill',
    },
    log: {
      it: 'È un castello nelle Terre dell’Ovest.',
      en: 'It is a castle in the Westerlands.',
    },
    filedHere: [],
  },
}
